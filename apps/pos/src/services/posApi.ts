import { invoke } from '@tauri-apps/api/core';

export type Unit = 'pcs' | 'kg' | 'g' | 'ltr';

export type Result<T, E = PosApiError> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export type PosApiErrorCode =
  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  | 'not_found' | 'empty_cart' | 'customer_required'
  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented'
  | 'printer_not_configured';

export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }

export interface Product {
  id: string; name: string; sku: string; unit: Unit;
  unitPricePaise: number; mrpPaise: number; gstRateBps: 0|500|1200|1800|2800;
  stockQty: number; lowThreshold: number; costPaise: number;
  imagePath: string | null;
  barcode: string | null;
}
export interface CartItem {
  productId: string; qty: number; unitPricePaise: number;
  batchId: string | null;
  costPricePaise: number | null;
}

export type PrinterDeviceType = 'bluetooth' | 'usb';
export type PrinterType = 'none' | 'bluetooth' | 'usb';
export type PaperWidth = 58 | 80;

export interface PrinterInfo {
  readonly id: string;
  readonly name: string;
  readonly type: PrinterDeviceType;
  readonly address: string;
  readonly paperWidth: PaperWidth;
}

export interface StoreSettingsHardware {
  readonly printerType: PrinterType;
  readonly printerName: string;
  readonly printerAddress: string;
  readonly paperWidth: PaperWidth;
  readonly autoPrint: boolean;
}

export interface PrintResult {
  readonly success: boolean;
  readonly message?: string;
}

export interface StoreSettings {
  readonly id: string;
  readonly shopName: string;
  readonly upiId: string | null;
  readonly phone: string | null;
  readonly address: string | null;
  readonly gstin: string | null;
  readonly updatedAt: string;
  readonly hardware: StoreSettingsHardware;
}

export interface ProductBatch {
  readonly id: string;
  readonly productId: string;
  readonly batchCode: string;
  readonly costPricePaise: number;
  readonly qtyReceived: number;
  readonly qtyRemaining: number;
  readonly expiryDate: string | null;
  readonly createdAt: string;
}

export type ScanResolution =
  | { type: 'batch'; productId: string; productName: string; sku: string; batchId: string; batchCode: string }
  | { type: 'product'; productId: string; productName: string; sku: string; batchId: null; batchCode: null }
  | { type: 'variant'; products: readonly ScanVariantItem[] }
  | { type: 'not_found'; code: string };

export interface ScanVariantItem {
  readonly productId: string;
  readonly productName: string;
  readonly sku: string;
  readonly stockQty: number;
  readonly unitPricePaise: number;
  readonly unit: string;
}

export interface ImportProduct {
  readonly name: string;
  readonly sellingPriceRupees: number;
  readonly costPriceRupees: number;
  readonly stockQty: number;
  readonly unit: Unit;
  readonly gstRatePercent: 0 | 5 | 12 | 18 | 28;
  readonly barcode: string | null;
}

export interface ImportRowResult {
  readonly index: number;
  readonly valid: boolean;
  readonly product: ImportProduct | null;
  readonly error: string | null;
}

export interface ImportResult {
  readonly imported: number;
  readonly errors: ImportRowResult[];
}
export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; }
export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
export interface Invoice {
  id: string; invoiceNo: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
  totalPaise: number; roundOffPaise: number; discountPaise: number;
  paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
}
export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }

export const MAX_HELD_BILLS = 3;
export const MAX_CART_ITEMS = 200;
export const MAX_PRODUCTS = 10000;
export const MAX_INVOICES = 1000;
export const MAX_BATCHES_PER_PRODUCT = 100;
export const MAX_IMPORT_ROWS = 1000;
export const MAX_IMAGE_SIZE_BYTES = 500000;
export const GST_RATES_BPS: readonly number[] = [0, 500, 1200, 1800, 2800];

export function lineGrossPaise(item: CartItem): number {
  return Math.round(item.unitPricePaise * item.qty);
}
export function lineGstPaiseFor(grossPaise: number, gstRateBps: number): number {
  return Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps));
}

// Canonical SKU rule (spec §3.4), shared TS + Rust:
// `<INITIALS><PACK>-<SEQ:04>`; pack regex `(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b`.
export function generateSku(name: string, seq: number): string {
  const units: Array<[string, string]> = [
    ['pack', 'P'], ['pcs', 'P'], ['ltr', 'L'], ['kg', 'K'], ['gm', 'G'], ['ml', 'L'], ['pc', 'P'], ['k', 'K'], ['g', 'G'], ['l', 'L'],
  ];
  let pack = '';
  let remainder = name;
  const m = name.match(/(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b/i);
  if (m && m.index !== undefined) {
    const unitLower = m[2].toLowerCase();
    const norm = units.find(([u]) => u === unitLower)?.[1] ?? '';
    let num = m[1];
    if (num.includes('.')) {
      num = num.replace(/0+$/, '').replace(/\.$/, '');
      if (num === '') num = '0';
    }
    pack = `${num}${norm}`;
    remainder = name.slice(0, m.index) + name.slice(m.index + m[0].length);
  }
  const words = remainder
    .split(/[\s-]+/)
    .map((tok) => tok.replace(/[^A-Za-z]/g, ''))
    .filter((w) => w.length > 0);
  let initials: string;
  if (words.length === 0) initials = 'HK';
  else if (words.length === 1) initials = words[0].slice(0, 3).toUpperCase();
  else initials = words.slice(0, 3).map((w) => w[0].toUpperCase()).join('');
  return `${initials}${pack}-${String(seq).padStart(4, '0')}`;
}

export function generateBatchCode(sku: string, batchNum: number): string {
  return `${sku}-B${String(batchNum).padStart(2, '0')}`;
}

export interface PosApi {
  listProducts(): Promise<Result<Product[]>>;
  addProduct(p: Omit<Product,'id'>): Promise<Result<Product>>;
  updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>>;
  getProduct(id: string): Promise<Result<Product | null>>;
  stockIn(productId: string, qty: number): Promise<Result<Product>>;
  listCustomers(): Promise<Result<Customer[]>>;
  recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>>;
  listKhata(customerId: string): Promise<Result<KhataEntry[]>>;
  listCart(): Promise<Result<CartItem[]>>;
  addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
  updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>>;
  removeCartItem(productId: string): Promise<Result<CartItem[]>>;
  clearCart(): Promise<Result<void>>;
  listHeldBills(): Promise<Result<HeldBill[]>>;
  holdBill(label: string, customerId?: string): Promise<Result<HeldBill>>;
  recallHeldBill(id: string): Promise<Result<HeldBill>>;
  deleteHeldBill(id: string): Promise<Result<void>>;
  checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>>;
  listInsights(): Promise<Result<StockInsight[]>>;
  getStoreSettings(): Promise<Result<StoreSettings>>;
  updateStoreSettings(input: {
    shopName?: string; upiId?: string | null; phone?: string | null;
    address?: string | null; gstin?: string | null;
    hardware?: Partial<StoreSettingsHardware>;
  }): Promise<Result<StoreSettings>>;
  bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>>;
  saveProductImage(productId: string, base64Webp: string): Promise<Result<string>>;
  listProductBatches(productId: string): Promise<Result<ProductBatch[]>>;
  resolveScanCode(code: string): Promise<Result<ScanResolution>>;
  listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
  printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
  printTestReceipt(): Promise<Result<PrintResult>>;
}

type PosResult<T> = Result<T>;

// --- Rust snake_case wire types + explicit snake<->camel mapping (spec D21) ---
export interface RustStoreSettings {
  id: string; shop_name: string; upi_id: string | null; phone: string | null;
  address: string | null; gstin: string | null; updated_at: string;
  printer_type: string; printer_name: string; printer_address: string;
  paper_width_mm: number; auto_print: boolean;
}
export interface RustNewStoreSettings {
  shop_name?: string; upi_id?: string | null; phone?: string | null;
  address?: string | null; gstin?: string | null;
  printer_type?: string; printer_name?: string; printer_address?: string;
  paper_width_mm?: number; auto_print?: boolean;
}
export interface RustProductBatch {
  id: string; product_id: string; batch_code: string; cost_price_paise: number;
  qty_received: number; qty_remaining: number; expiry_date: string | null; created_at: string;
}
export interface RustImportProduct {
  name: string; selling_price_rupees: number; cost_price_rupees: number; stock_qty: number;
  unit: string; gst_rate_percent: number; barcode: string | null;
}
export interface RustImportRowResult {
  index: number; valid: boolean; product: RustImportProduct | null; error: string | null;
}
export interface RustImportResult { imported: number; errors: RustImportRowResult[]; }

export function toStoreSettings(r: RustStoreSettings): StoreSettings {
  return {
    id: r.id,
    shopName: r.shop_name,
    upiId: r.upi_id,
    phone: r.phone,
    address: r.address,
    gstin: r.gstin,
    updatedAt: r.updated_at,
    hardware: {
      printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
      printerName: r.printer_name ?? '',
      printerAddress: r.printer_address ?? '',
      paperWidth: r.paper_width_mm === 80 ? 80 : 58,
      autoPrint: r.auto_print === true,
    },
  };
}

export function fromNewStoreSettings(ts: {
  shopName?: string; upiId?: string | null; phone?: string | null;
  address?: string | null; gstin?: string | null;
  hardware?: Partial<StoreSettingsHardware>;
}): RustNewStoreSettings {
  const out: RustNewStoreSettings = {};
  if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
  if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
  if ('phone' in ts) out.phone = ts.phone ?? null;
  if ('address' in ts) out.address = ts.address ?? null;
  if ('gstin' in ts) out.gstin = ts.gstin ?? null;
  const h = ts.hardware;
  if (h && 'printerType' in h && h.printerType !== undefined) out.printer_type = h.printerType;
  if (h && 'printerName' in h && h.printerName !== undefined) out.printer_name = h.printerName;
  if (h && 'printerAddress' in h && h.printerAddress !== undefined) out.printer_address = h.printerAddress;
  if (h && 'paperWidth' in h && h.paperWidth !== undefined) out.paper_width_mm = h.paperWidth;
  if (h && 'autoPrint' in h && h.autoPrint !== undefined) out.auto_print = h.autoPrint;
  return out;
}
export function toProductBatch(r: RustProductBatch): ProductBatch {
  return {
    id: r.id, productId: r.product_id, batchCode: r.batch_code, costPricePaise: r.cost_price_paise,
    qtyReceived: r.qty_received, qtyRemaining: r.qty_remaining, expiryDate: r.expiry_date, createdAt: r.created_at,
  };
}
export function fromImportProduct(ts: ImportProduct): RustImportProduct {
  return {
    name: ts.name, selling_price_rupees: ts.sellingPriceRupees, cost_price_rupees: ts.costPriceRupees,
    stock_qty: ts.stockQty, unit: ts.unit, gst_rate_percent: ts.gstRatePercent, barcode: ts.barcode,
  };
}
export function toImportProduct(r: RustImportProduct): ImportProduct {
  return {
    name: r.name, sellingPriceRupees: r.selling_price_rupees, costPriceRupees: r.cost_price_rupees,
    stockQty: r.stock_qty, unit: r.unit as Unit,
    gstRatePercent: r.gst_rate_percent as ImportProduct['gstRatePercent'], barcode: r.barcode,
  };
}
export function toImportResult(r: RustImportResult): ImportResult {
  return {
    imported: r.imported,
    errors: r.errors.map((e) => ({
      index: e.index, valid: e.valid,
      product: e.product ? toImportProduct(e.product) : null, error: e.error,
    })),
  };
}

function mapResult<T, U>(r: PosResult<T>, f: (v: T) => U): PosResult<U> {
  return r.ok ? { ok: true, value: f(r.value as T) } : r;
}

// --- Extended structs (spec §4.2): Rust snake_case <-> TS camelCase ---
export interface RustProduct {
  id: string; name: string; sku: string; unit: Unit;
  unit_price_paise: number; mrp_paise: number; gst_rate_bps: number;
  stock_qty: number; low_threshold: number; cost_paise: number;
  image_path: string | null; barcode: string | null;
  updated_at: string; device_id: string;
}
export interface RustCartItem {
  product_id: string; qty: number; unit_price_paise: number;
  batch_id: string | null; cost_price_paise: number | null;
}
export interface RustHeldBill {
  id: string; label: string; items: RustCartItem[]; createdAt: string; customerId?: string;
}
export interface RustInvoice {
  id: string; invoice_no: string; items: RustCartItem[];
  subtotal_paise: number; gst_paise: number; cgst_paise: number; sgst_paise: number;
  total_paise: number; round_off_paise: number; discount_paise: number;
  payment_mode: Invoice['paymentMode']; customer_id?: string; created_at: string;
}

export function toProduct(r: RustProduct): Product {
  return {
    id: r.id, name: r.name, sku: r.sku, unit: r.unit,
    unitPricePaise: r.unit_price_paise, mrpPaise: r.mrp_paise,
    gstRateBps: r.gst_rate_bps as Product['gstRateBps'],
    stockQty: r.stock_qty, lowThreshold: r.low_threshold, costPaise: r.cost_paise,
    imagePath: r.image_path, barcode: r.barcode,
  };
}
export function fromNewProduct(p: Omit<Product, 'id'>) {
  return {
    name: p.name, sku: p.sku, unit: p.unit,
    unit_price_paise: p.unitPricePaise, mrp_paise: p.mrpPaise, gst_rate_bps: p.gstRateBps,
    stock_qty: p.stockQty, low_threshold: p.lowThreshold, cost_paise: p.costPaise,
    barcode: p.barcode && p.barcode.trim() !== '' ? p.barcode.trim() : null,
  };
}
export function fromProductPatch(patch: Partial<Product>) {
  const out: Record<string, unknown> = {};
  if (patch.name !== undefined) out.name = patch.name;
  if (patch.sku !== undefined) out.sku = patch.sku;
  if (patch.unit !== undefined) out.unit = patch.unit;
  if (patch.unitPricePaise !== undefined) out.unit_price_paise = patch.unitPricePaise;
  if (patch.mrpPaise !== undefined) out.mrp_paise = patch.mrpPaise;
  if (patch.gstRateBps !== undefined) out.gst_rate_bps = patch.gstRateBps;
  if (patch.stockQty !== undefined) out.stock_qty = patch.stockQty;
  if (patch.lowThreshold !== undefined) out.low_threshold = patch.lowThreshold;
  if (patch.costPaise !== undefined) out.cost_paise = patch.costPaise;
  if (patch.barcode !== undefined) out.barcode = patch.barcode;
  if (patch.imagePath !== undefined) out.image_path = patch.imagePath;
  return out;
}
export function toCartItem(r: RustCartItem): CartItem {
  return {
    productId: r.product_id, qty: r.qty, unitPricePaise: r.unit_price_paise,
    batchId: r.batch_id, costPricePaise: r.cost_price_paise,
  };
}
export function toHeldBill(r: RustHeldBill): HeldBill {
  return {
    id: r.id, label: r.label, items: r.items.map(toCartItem), createdAt: r.createdAt,
    ...(r.customerId ? { customerId: r.customerId } : {}),
  };
}
export function toInvoice(r: RustInvoice): Invoice {
  return {
    id: r.id, invoiceNo: r.invoice_no, items: r.items.map(toCartItem),
    subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise,
    cgstPaise: r.cgst_paise, sgstPaise: r.sgst_paise, totalPaise: r.total_paise,
    roundOffPaise: r.round_off_paise, discountPaise: r.discount_paise,
    paymentMode: r.payment_mode,
    ...(r.customer_id ? { customerId: r.customer_id } : {}),
    createdAt: r.created_at,
  };
}

export class TauriPosApi implements PosApi {
  constructor(private readonly invokeCommand: typeof invoke = invoke) {}

  async listProducts(): Promise<Result<Product[]>> { const r = await this.invokeCommand<PosResult<RustProduct[]>>('product_list', {}); return mapResult(r, (rows) => rows.map(toProduct)); }
  async addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_add', { p: fromNewProduct(p) }); return mapResult(r, toProduct); }
  async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_update', { id, patch: fromProductPatch(patch) }); return mapResult(r, toProduct); }
  async getProduct(id: string): Promise<Result<Product | null>> { const r = await this.invokeCommand<PosResult<RustProduct | null>>('product_get', { id }); return mapResult(r, (v) => (v ? toProduct(v) : null)); }
  async stockIn(productId: string, qty: number): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('stock_in', { productId, qty }); return mapResult(r, toProduct); }
  listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
  recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
  listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
  async listCart(): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_list', {}); return mapResult(r, (rows) => rows.map(toCartItem)); }
  async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_add', { productId, qty, batchId: batchId ?? null }); return mapResult(r, (rows) => rows.map(toCartItem)); }
  async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_update', { productId, qty }); return mapResult(r, (rows) => rows.map(toCartItem)); }
  async removeCartItem(productId: string): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_remove', { productId }); return mapResult(r, (rows) => rows.map(toCartItem)); }
  clearCart(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('cart_clear', {}); }
  async listHeldBills(): Promise<Result<HeldBill[]>> { const r = await this.invokeCommand<PosResult<RustHeldBill[]>>('held_bill_list', {}); return mapResult(r, (rows) => rows.map(toHeldBill)); }
  async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); return mapResult(r, toHeldBill); }
  async recallHeldBill(id: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_recall', { id }); return mapResult(r, toHeldBill); }
  deleteHeldBill(id: string): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('held_bill_delete', { id }); }
  async checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('checkout', { input }); return mapResult(r, toInvoice); }
  listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
  async getStoreSettings(): Promise<Result<StoreSettings>> {
    const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_get', {});
    return mapResult(r, toStoreSettings);
  }
  async updateStoreSettings(input: {
    shopName?: string; upiId?: string | null; phone?: string | null;
    address?: string | null; gstin?: string | null;
    hardware?: Partial<StoreSettingsHardware>;
  }): Promise<Result<StoreSettings>> {
    const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_update', { input: fromNewStoreSettings(input) });
    return mapResult(r, toStoreSettings);
  }
  async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
    const r = await this.invokeCommand<PosResult<RustImportResult>>('bulk_import_products', { items: items.map(fromImportProduct) });
    return mapResult(r, toImportResult);
  }
  saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
    return this.invokeCommand<PosResult<string>>('save_product_image', { productId, base64Webp });
  }
  async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
    const r = await this.invokeCommand<PosResult<RustProductBatch[]>>('list_product_batches', { productId });
    return mapResult(r, (rows) => rows.map(toProductBatch));
  }
  // Rust wire is already camelCase fields + "type" tag, matching TS ScanResolution 1:1.
  async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
    const r = await this.invokeCommand<PosResult<ScanResolution>>('resolve_scan_code', { code });
    return r;
  }
  async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
    const r = await this.invokeCommand<PosResult<PrinterInfo[]>>('list_printers', {});
    return r;
  }
  async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
    const r = await this.invokeCommand<PosResult<PrintResult>>('print_receipt', { invoiceId });
    return r;
  }
  async printTestReceipt(): Promise<Result<PrintResult>> {
    const r = await this.invokeCommand<PosResult<PrintResult>>('print_test_receipt', {});
    return r;
  }
}

// MockPosApi when VITE_POS_MODE=mock, else TauriPosApi
export function getPosApi(): PosApi {
  const mode = (import.meta as unknown as { env?: { VITE_POS_MODE?: string } }).env?.VITE_POS_MODE;
  return mode === 'mock' ? new MockPosApi() : new TauriPosApi();
}

export interface InvoiceTotals {
  subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
  totalPaise: number; discountPaise: number; roundOffPaise: number;
}

export function previewInvoiceTotals(
  items: CartItem[], products: Product[], discountPaise = 0, roundOffPaise = 0,
): InvoiceTotals {
  let subtotalPaise = 0; let gstPaise = 0;
  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    const gross = lineGrossPaise(item);
    subtotalPaise += gross;
    gstPaise += lineGstPaiseFor(gross, product ? product.gstRateBps : 0);
  }
  const cgstPaise = Math.floor(gstPaise / 2);
  const sgstPaise = gstPaise - cgstPaise;
  const totalPaise = Math.max(0, subtotalPaise - discountPaise + roundOffPaise);
  return { subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, discountPaise, roundOffPaise };
}

const STORAGE_KEY = 'hal-khata-pos-v1';
const memoryStore: Record<string, string> = {};

function storageGet(key: string): string | null {
  try {
    if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
  } catch { /* fall through */ }
  return memoryStore[key] ?? null;
}
function storageSet(key: string, value: string): void {
  memoryStore[key] = value;
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  } catch { /* in-memory fallback retained */ }
}

interface MockState {
  products: Product[]; customers: Customer[]; khata: KhataEntry[];
  cart: CartItem[]; heldBills: HeldBill[]; invoices: Invoice[];
  batches: ProductBatch[];
  storeSettings: StoreSettings;
  invoiceSeq: number;
}

function defaultStoreSettings(): StoreSettings {
  return {
    id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
    updatedAt: new Date().toISOString(),
    hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
  };
}
const MOCK_PRINTERS: PrinterInfo[] = [
  { id: 'mock-bt-1', name: 'RPP02N (Mock)', type: 'bluetooth', address: '00:11:22:33:44:55', paperWidth: 58 },
  { id: 'mock-usb-1', name: 'USB Printer (Mock)', type: 'usb', address: '/dev/ttyUSB0', paperWidth: 80 },
];

function normalizeState(raw: MockState): MockState {
  const state: MockState = {
    products: Array.isArray(raw.products) ? raw.products : [],
    customers: Array.isArray(raw.customers) ? raw.customers : [],
    khata: Array.isArray(raw.khata) ? raw.khata : [],
    cart: Array.isArray(raw.cart) ? raw.cart : [],
    heldBills: Array.isArray(raw.heldBills) ? raw.heldBills : [],
    invoices: Array.isArray(raw.invoices) ? raw.invoices : [],
    batches: Array.isArray(raw.batches) ? raw.batches : [],
    storeSettings: raw.storeSettings ?? defaultStoreSettings(),
    invoiceSeq: typeof raw.invoiceSeq === 'number' ? raw.invoiceSeq : (raw.invoices?.length ?? 0),
  };
  { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
    if (hw.paperWidth !== 80) hw.paperWidth = 58;
    if (!['none', 'bluetooth', 'usb'].includes(hw.printerType)) hw.printerType = 'none';
    state.storeSettings = { ...defaultStoreSettings(), ...state.storeSettings, hardware: hw }; }
  for (const p of state.products) {
    p.imagePath = p.imagePath ?? null;
    p.barcode = normalizeBarcode(p.barcode);
  }
  for (const item of state.cart) {
    item.batchId = item.batchId ?? null;
    item.costPricePaise = item.costPricePaise ?? null;
  }
  for (const inv of state.invoices) {
    inv.invoiceNo = inv.invoiceNo ?? 'INV-0001';
    for (const item of inv.items ?? []) {
      item.batchId = item.batchId ?? null;
      item.costPricePaise = item.costPricePaise ?? null;
    }
  }
  for (const b of state.heldBills) {
    for (const item of b.items ?? []) {
      item.batchId = item.batchId ?? null;
      item.costPricePaise = item.costPricePaise ?? null;
    }
  }
  return state;
}

function uid(prefix: string): string {
  const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
  return `${prefix}-${rand}`;
}

function seedState(): MockState {
  const P = (n: number, name: string, sku: string, unit: Unit, price: number, mrp: number,
    gst: Product['gstRateBps'], stock: number, low: number, cost: number, barcode: string | null = null): Product =>
    ({ id: `p-${n}`, name, sku, unit, unitPricePaise: price, mrpPaise: mrp, gstRateBps: gst, stockQty: stock, lowThreshold: low, costPaise: cost, imagePath: null, barcode });
  const products: Product[] = [
    P(1, 'Aashirvaad Atta 10kg', 'SKU-001', 'pcs', 48500, 52000, 0, 40, 10, 42000),
    P(2, 'Tata Salt 1kg', 'SKU-002', 'pcs', 2800, 3000, 0, 120, 20, 2400, '890100100001'),
    P(3, 'Basmati Rice 5kg', 'SKU-003', 'pcs', 64900, 69900, 0, 25, 8, 56000),
    P(4, 'Toor Dal 1kg', 'SKU-004', 'pcs', 14900, 16500, 0, 3, 10, 12500),
    P(5, 'Amul Taaza Milk 1ltr', 'SKU-005', 'ltr', 6600, 6600, 0, 0, 12, 6000),
    P(6, 'Sugar 1kg', 'SKU-006', 'pcs', 4300, 4500, 0, 80, 15, 3800),
    P(7, 'Sunflower Oil 1ltr', 'SKU-007', 'ltr', 13500, 14500, 1200, 30, 10, 11500),
    P(8, 'Parle-G Biscuits', 'SKU-008', 'pcs', 2500, 2500, 1200, 200, 40, 2100),
    P(9, 'Maggi Noodles 12-pack', 'SKU-009', 'pcs', 16800, 18000, 1200, 45, 12, 14500),
    P(10, 'Coca-Cola 750ml', 'SKU-010', 'pcs', 4000, 4000, 2800, 60, 15, 3300),
    P(11, 'Wheat Flour (loose)', 'SKU-011', 'kg', 4200, 4500, 0, 2, 20, 3600),
    P(12, 'Onion', 'SKU-012', 'kg', 3500, 4000, 0, 50, 10, 2800),
    P(13, 'Tomato', 'SKU-013', 'kg', 4000, 4500, 0, 35, 10, 3000),
    P(14, 'Potato', 'SKU-014', 'kg', 3000, 3200, 0, 5, 15, 2400),
    P(15, 'Tea Powder 250g', 'SKU-015', 'pcs', 14000, 15000, 500, 28, 8, 11800),
    P(16, 'Coffee Powder 100g', 'SKU-016', 'pcs', 9500, 10000, 1200, 18, 6, 8000),
    P(17, 'Surf Excel 1kg', 'SKU-017', 'pcs', 11500, 12000, 1800, 22, 8, 9800),
    P(18, 'Vim Bar', 'SKU-018', 'pcs', 3500, 3800, 1800, 70, 20, 2900),
    P(19, 'Colgate 150g', 'SKU-019', 'pcs', 10500, 11000, 1800, 26, 10, 8800),
    P(20, 'Dove Soap', 'SKU-020', 'pcs', 4500, 4500, 1800, 8, 12, 3800),
    P(21, 'Jeera 100g', 'SKU-021', 'pcs', 8500, 9000, 500, 15, 5, 7000),
    P(22, 'Chilli Powder 100g', 'SKU-022', 'pcs', 6000, 6500, 500, 1, 6, 5000),
    P(23, 'Groundnut Oil 1ltr', 'SKU-023', 'ltr', 18500, 19500, 1200, 14, 6, 16000),
    P(24, 'Notebook A4', 'SKU-024', 'pcs', 9000, 10000, 1200, 33, 10, 7500),
    P(25, 'Refined Flour (Maida)', 'SKU-025', 'kg', 3800, 4000, 0, 44, 12, 3200),
  ];
  const customers: Customer[] = [
    { id: 'c-1', name: 'Ramesh Gupta', phone: '9812345670', creditBalancePaise: 245000 },
    { id: 'c-2', name: 'Sunita Devi', phone: '9823456701', creditBalancePaise: 0 },
    { id: 'c-3', name: 'Imran Sheikh', phone: '9834567012', creditBalancePaise: 125050 },
    { id: 'c-4', name: 'Priya Nair', phone: '9845670123', creditBalancePaise: -50000 },
    { id: 'c-5', name: 'Arjun Patel', phone: '9856701234', creditBalancePaise: 80000 },
  ];
  const now = new Date().toISOString();
  const khata: KhataEntry[] = [
    { id: 'k-1', customerId: 'c-1', amountPaise: 245000, kind: 'charge', note: 'Opening balance', createdAt: now },
    { id: 'k-3', customerId: 'c-3', amountPaise: 125050, kind: 'charge', note: 'Opening balance', createdAt: now },
    { id: 'k-5', customerId: 'c-5', amountPaise: 80000, kind: 'charge', note: 'Opening balance', createdAt: now },
    { id: 'k-4', customerId: 'c-4', amountPaise: 50000, kind: 'payment', note: 'Advance payment', createdAt: now },
  ];
  const batches: ProductBatch[] = products
    .filter((p) => p.stockQty > 0)
    .map((p) => ({
      id: `b-${p.id}-1`, productId: p.id, batchCode: `${p.sku}-B01`,
      costPricePaise: p.costPaise, qtyReceived: p.stockQty, qtyRemaining: p.stockQty,
      expiryDate: null, createdAt: now,
    }));
  return {
    products, customers, khata, cart: [], heldBills: [], invoices: [],
    batches, storeSettings: defaultStoreSettings(), invoiceSeq: 0,
  };
}

// Internal post-calculation invariant (Decision D1): fail-fast on states
// unreachable from validated input; never a boundary Result error.
function assertInvariant(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(`Internal invariant violated: ${message}`);
}

const ok = <T>(value: T): Result<T> => ({ ok: true, value });
const err = <T>(code: PosApiErrorCode, message: string): Result<T> => ({ ok: false, error: { code, message } });

function validateQty(qty: number, unit?: Unit): { code: PosApiErrorCode; message: string } | null {
  if (!Number.isFinite(qty) || qty <= 0) return { code: 'invalid_qty', message: 'Qty must be finite and greater than 0' };
  if (unit === 'pcs' && !Number.isInteger(qty)) return { code: 'invalid_qty', message: 'Qty must be an integer for pcs items' };
  return null;
}
function validatePaiseFields(fields: Array<[string, number | undefined]>): { code: PosApiErrorCode; message: string } | null {
  for (const [name, val] of fields) {
    if (val !== undefined && !Number.isSafeInteger(val)) return { code: 'invalid_amount', message: `${name} must be a safe integer (paise)` };
    if (val !== undefined && val < 0) return { code: 'invalid_amount', message: `${name} must not be negative` };
  }
  return null;
}
function clone<T>(v: T): T { return JSON.parse(JSON.stringify(v)) as T; }

// Barcode normalization (b-03.1 D6): trim, "" -> NULL. Barcodes are
// non-unique (duplicates allowed); sku remains the canonical unique key.
function normalizeBarcode(barcode: string | null | undefined): string | null {
  if (barcode === undefined || barcode === null) return null;
  const t = barcode.trim();
  return t === '' ? null : t;
}

export class MockPosApi implements PosApi {
  private state: MockState;
  constructor() { this.state = this.load(); }
  private load(): MockState {
    const raw = storageGet(STORAGE_KEY);
    if (raw) {
      try { return normalizeState(JSON.parse(raw) as MockState); } catch { /* reseed */ }
    }
    const seeded = seedState();
    storageSet(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
  private save(): void { storageSet(STORAGE_KEY, JSON.stringify(this.state)); }

  private uniqueSku(name: string): string {
    let seq = this.state.products.length + 1;
    let cand = generateSku(name, seq);
    while (this.state.products.some((p) => p.sku === cand)) {
      seq += 1;
      cand = generateSku(name, seq);
    }
    return cand;
  }

  private createInitialBatch(product: Product): void {
    if (product.stockQty > 0) {
      this.state.batches.push({
        id: uid('b'), productId: product.id, batchCode: generateBatchCode(product.sku, 1),
        costPricePaise: product.costPaise, qtyReceived: product.stockQty,
        qtyRemaining: product.stockQty, expiryDate: null, createdAt: new Date().toISOString(),
      });
    }
  }

  async listProducts(): Promise<Result<Product[]>> { return ok(clone(this.state.products)); }

  async addProduct(p: Omit<Product, 'id'>): Promise<Result<Product>> {
    const paiseErr = validatePaiseFields([['unitPricePaise', p.unitPricePaise], ['mrpPaise', p.mrpPaise], ['costPaise', p.costPaise]]);
    if (paiseErr) return err(paiseErr.code, paiseErr.message);
    if (!GST_RATES_BPS.includes(p.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
    if (p.unitPricePaise > p.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
    if (!Number.isFinite(p.stockQty) || p.stockQty < 0 || (p.unit === 'pcs' && !Number.isInteger(p.stockQty)))
      return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
    if (!Number.isFinite(p.lowThreshold) || p.lowThreshold < 0) return err('invalid_qty', 'lowThreshold must be finite and >= 0');
    if (this.state.products.length >= MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
    const sku = p.sku && p.sku.trim() !== '' ? p.sku : this.uniqueSku(p.name);
    const product: Product = {
      ...clone(p), id: uid('p'), sku,
      imagePath: p.imagePath ?? null, barcode: normalizeBarcode(p.barcode),
    };
    this.state.products.push(product);
    this.createInitialBatch(product);
    this.save();
    return ok(clone(product));
  }

  async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> {
    const idx = this.state.products.findIndex((x) => x.id === id);
    if (idx < 0) return err('not_found', 'Product not found');
    const paiseErr = validatePaiseFields([['unitPricePaise', patch.unitPricePaise], ['mrpPaise', patch.mrpPaise], ['costPaise', patch.costPaise]]);
    if (paiseErr) return err(paiseErr.code, paiseErr.message);
    // SKU immutable once set (spec §6.5): any patch.sku silently ignored.
    const merged: Product = { ...this.state.products[idx], ...patch, id, sku: this.state.products[idx].sku };
    merged.barcode = patch.barcode !== undefined ? normalizeBarcode(patch.barcode) : normalizeBarcode(merged.barcode);
    if (!GST_RATES_BPS.includes(merged.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
    if (merged.unitPricePaise > merged.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
    if (!Number.isFinite(merged.stockQty) || merged.stockQty < 0 || (merged.unit === 'pcs' && !Number.isInteger(merged.stockQty)))
      return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
    this.state.products[idx] = merged; this.save();
    return ok(clone(merged));
  }

  async getProduct(id: string): Promise<Result<Product | null>> {
    const p = this.state.products.find((x) => x.id === id);
    return ok(p ? clone(p) : null);
  }

  async stockIn(productId: string, qty: number): Promise<Result<Product>> {
    const p = this.state.products.find((x) => x.id === productId);
    if (!p) return err('not_found', 'Product not found');
    const qErr = validateQty(qty, p.unit);
    if (qErr) return err(qErr.code, qErr.message);
    const batchCount = this.state.batches.filter((b) => b.productId === productId).length;
    if (batchCount >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
    p.stockQty += qty;
    this.state.batches.push({
      id: uid('b'), productId,
      batchCode: generateBatchCode(p.sku, batchCount + 1),
      costPricePaise: p.costPaise, qtyReceived: qty, qtyRemaining: qty,
      expiryDate: null, createdAt: new Date().toISOString(),
    });
    this.save();
    return ok(clone(p));
  }

  async listCustomers(): Promise<Result<Customer[]>> { return ok(clone(this.state.customers)); }

  async recordPayment(customerId: string, amountPaise: number, note = ''): Promise<Result<KhataEntry>> {
    if (!Number.isSafeInteger(amountPaise)) return err('invalid_amount', 'amountPaise must be a safe integer (paise)');
    if (amountPaise <= 0) return err('invalid_amount', 'amountPaise must be greater than 0');
    const c = this.state.customers.find((x) => x.id === customerId);
    if (!c) return err('not_found', 'Customer not found');
    c.creditBalancePaise -= amountPaise;
    const entry: KhataEntry = { id: uid('k'), customerId, amountPaise, kind: 'payment', note: note ?? '', createdAt: new Date().toISOString() };
    this.state.khata.push(entry); this.save();
    return ok(clone(entry));
  }

  async listKhata(customerId: string): Promise<Result<KhataEntry[]>> {
    if (!this.state.customers.some((x) => x.id === customerId)) return err('not_found', 'Customer not found');
    return ok(clone(this.state.khata.filter((k) => k.customerId === customerId)));
  }

  async listCart(): Promise<Result<CartItem[]>> { return ok(clone(this.state.cart)); }

  async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> {
    const p = this.state.products.find((x) => x.id === productId);
    if (!p) return err('not_found', 'Product not found');
    const qErr = validateQty(qty, p.unit);
    if (qErr) return err(qErr.code, qErr.message);
    // Option A (batch locking): a scanned batch QR locks its batchId (must belong to this product).
    if (batchId) {
      if (!this.state.batches.some((b) => b.id === batchId && b.productId === productId)) return err('not_found', 'Batch not found');
    }
    const existing = this.state.cart.find((i) => i.productId === productId);
    if (!existing && this.state.cart.length >= MAX_CART_ITEMS) return err('max_cart_items', 'Cart is full (max 200 distinct lines)');
    if (existing) { existing.qty += qty; existing.unitPricePaise = p.unitPricePaise; if (batchId) existing.batchId = batchId; }
    else this.state.cart.push({ productId, qty, unitPricePaise: p.unitPricePaise, batchId: batchId ?? null, costPricePaise: null });
    this.save();
    return ok(clone(this.state.cart));
  }

  async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> {
    const p = this.state.products.find((x) => x.id === productId);
    if (!p) return err('not_found', 'Product not found');
    const qErr = validateQty(qty, p.unit);
    if (qErr) return err(qErr.code, qErr.message);
    const item = this.state.cart.find((i) => i.productId === productId);
    if (!item) return err('not_found', 'Cart item not found');
    item.qty = qty; item.unitPricePaise = p.unitPricePaise; this.save();
    return ok(clone(this.state.cart));
  }

  async removeCartItem(productId: string): Promise<Result<CartItem[]>> {
    const idx = this.state.cart.findIndex((i) => i.productId === productId);
    if (idx < 0) return err('not_found', 'Cart item not found');
    this.state.cart.splice(idx, 1); this.save();
    return ok(clone(this.state.cart));
  }

  async clearCart(): Promise<Result<void>> { this.state.cart = []; this.save(); return ok(undefined as void); }

  async listHeldBills(): Promise<Result<HeldBill[]>> { return ok(clone(this.state.heldBills)); }

  async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> {
    if (this.state.cart.length === 0) return err('empty_cart', 'Cannot hold an empty cart');
    if (customerId !== undefined && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
    if (this.state.heldBills.length >= MAX_HELD_BILLS) return err('max_held_bills', 'Maximum held bills reached (3)');
    const bill: HeldBill = { id: uid('h'), label: label || 'Held bill', items: clone(this.state.cart), createdAt: new Date().toISOString(), ...(customerId ? { customerId } : {}) };
    this.state.heldBills.push(bill); this.state.cart = []; this.save();
    return ok(clone(bill));
  }

  async recallHeldBill(id: string): Promise<Result<HeldBill>> {
    const idx = this.state.heldBills.findIndex((b) => b.id === id);
    if (idx < 0) return err('not_found', 'Held bill not found');
    const [bill] = this.state.heldBills.splice(idx, 1);
    this.state.cart = clone(bill.items); this.save();
    return ok(clone(bill));
  }

  async deleteHeldBill(id: string): Promise<Result<void>> {
    const idx = this.state.heldBills.findIndex((b) => b.id === id);
    if (idx < 0) return err('not_found', 'Held bill not found');
    this.state.heldBills.splice(idx, 1); this.save();
    return ok(undefined as void);
  }

  async checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>> {
    const discountPaise = input.discountPaise ?? 0;
    const roundOffPaise = input.roundOffPaise ?? 0;
    if (!Number.isSafeInteger(discountPaise)) return err('invalid_amount', 'discountPaise must be a safe integer (paise)');
    if (!Number.isSafeInteger(roundOffPaise)) return err('invalid_amount', 'roundOffPaise must be a safe integer (paise)');
    if (discountPaise < 0) return err('invalid_amount', 'discountPaise must not be negative');
    // b-03.1 D4: |roundOffPaise| < 100 (reject >= ₹1 round-off).
    if (Math.abs(roundOffPaise) > 99) return err('invalid_amount', 'roundOffPaise must be between -99 and 99');
    if (input.paymentMode !== 'cash' && input.paymentMode !== 'upi' && input.paymentMode !== 'credit_khata')
      return err('invalid_payment_mode', 'Invalid payment mode');
    if (this.state.cart.length === 0) return err('empty_cart', 'Cart is empty');
    let customer: Customer | undefined;
    if (input.paymentMode === 'credit_khata') {
      if (!input.customerId) return err('customer_required', 'Customer is required for credit_khata');
      customer = this.state.customers.find((c) => c.id === input.customerId);
      if (!customer) return err('not_found', 'Customer not found');
    }
    let subtotalPaise = 0; let gstPaise = 0;
    for (const item of this.state.cart) {
      const product = this.state.products.find((p) => p.id === item.productId);
      if (!product) return err('not_found', 'Product not found');
      if (!GST_RATES_BPS.includes(product.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
      const gross = lineGrossPaise(item);
      assertInvariant(Number.isFinite(gross) && gross >= 0, 'lineGrossPaise >= 0');
      subtotalPaise += gross;
      gstPaise += lineGstPaiseFor(gross, product.gstRateBps);
    }
    const cgstPaise = Math.floor(gstPaise / 2);
    const sgstPaise = gstPaise - cgstPaise;
    // Paired airlocks (b-03.1 B5): reject instead of clamping to zero.
    if (discountPaise > subtotalPaise) return err('invalid_amount', 'discountPaise exceeds subtotal');
    if (subtotalPaise - discountPaise + roundOffPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
    // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
    const totalPaise = subtotalPaise - discountPaise + roundOffPaise;
    // Internal post-calculation asserts (never boundary errors).
    assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
    assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
    // FEFO/FIFO batch deduction (spec §6.4) before mutating stock.
    const invoiceItems: CartItem[] = [];
    for (const item of this.state.cart) {
      let remaining = item.qty;
      const segments: CartItem[] = [];
      if (item.batchId) {
        const batch = this.state.batches.find((b) => b.id === item.batchId && b.productId === item.productId);
        if (!batch || batch.qtyRemaining + 1e-9 < remaining) {
          return err('invalid_amount', 'Locked batch has insufficient qtyRemaining');
        }
        (batch as unknown as { qtyRemaining: number }).qtyRemaining -= remaining;
        segments.push({ ...clone(item), qty: remaining, batchId: batch.id, costPricePaise: batch.costPricePaise });
        remaining = 0;
      } else {
        const batches = this.state.batches
          .filter((b) => b.productId === item.productId && b.qtyRemaining > 0)
          .sort((a, b) => {
            if (a.expiryDate === null && b.expiryDate !== null) return 1;
            if (a.expiryDate !== null && b.expiryDate === null) return -1;
            if (a.expiryDate && b.expiryDate && a.expiryDate !== b.expiryDate) return a.expiryDate < b.expiryDate ? -1 : 1;
            if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? -1 : 1;
            return a.batchCode < b.batchCode ? -1 : 1;
          });
        for (const batch of batches) {
          if (remaining <= 0) break;
          const take = Math.min(remaining, batch.qtyRemaining);
          (batch as unknown as { qtyRemaining: number }).qtyRemaining -= take;
          segments.push({ ...clone(item), qty: take, batchId: batch.id, costPricePaise: batch.costPricePaise });
          remaining -= take;
        }
        if (remaining > 0) {
          segments.push({ ...clone(item), qty: remaining, batchId: null, costPricePaise: null });
          remaining = 0;
        }
      }
      assertInvariant(Math.abs(remaining) < 1e-9, 'FEFO deduction must cover line qty');
      invoiceItems.push(...segments);
    }
    for (const batch of this.state.batches) {
      assertInvariant(batch.qtyRemaining <= batch.qtyReceived + 1e-9, 'qtyRemaining <= qtyReceived');
    }
    for (const item of this.state.cart) {
      const product = this.state.products.find((p) => p.id === item.productId);
      if (product) product.stockQty -= item.qty;
    }
    this.state.invoiceSeq += 1;
    const invoice: Invoice = {
      id: uid('inv'), invoiceNo: `INV-${String(this.state.invoiceSeq).padStart(4, '0')}`, items: invoiceItems, subtotalPaise, gstPaise, cgstPaise, sgstPaise,
      totalPaise, roundOffPaise, discountPaise, paymentMode: input.paymentMode,
      ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
    };
    this.state.invoices.push(invoice);
    while (this.state.invoices.length > MAX_INVOICES) this.state.invoices.shift();
    if (input.paymentMode === 'credit_khata' && customer) {
      customer.creditBalancePaise += totalPaise;
      this.state.khata.push({ id: uid('k'), customerId: customer.id, amountPaise: totalPaise, kind: 'charge', note: `Invoice ${invoice.id}`, createdAt: invoice.createdAt });
    }
    this.state.cart = []; this.save();
    return ok(clone(invoice));
  }

  async listInsights(): Promise<Result<StockInsight[]>> {
    const now = Date.now();
    const windowMs = 30 * 24 * 60 * 60 * 1000;
    const insights: StockInsight[] = this.state.products.map((product) => {
      let revenuePaise = 0; let grossMarginPaise = 0; let qty30 = 0; let lastSoldAt: string | undefined;
      for (const inv of this.state.invoices) {
        const soldAt = new Date(inv.createdAt).getTime();
        for (const item of inv.items) {
          if (item.productId !== product.id) continue;
          const gross = lineGrossPaise(item);
          revenuePaise += gross;
          grossMarginPaise += gross - Math.round(product.costPaise * item.qty);
          if (now - soldAt <= windowMs && now - soldAt >= 0) qty30 += item.qty;
          if (!lastSoldAt || inv.createdAt > lastSoldAt) lastSoldAt = inv.createdAt;
        }
      }
      const velocityPerDay = qty30 / 30;
      const daysLeft = velocityPerDay === 0 ? null : (product.stockQty <= 0 ? 0 : Math.floor(product.stockQty / velocityPerDay));
      return { productId: product.id, revenuePaise, grossMarginPaise, daysLeft, ...(lastSoldAt ? { lastSoldAt } : {}) };
    });
    return ok(insights);
  }

  async getStoreSettings(): Promise<Result<StoreSettings>> {
    if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
    return ok(clone(this.state.storeSettings));
  }

  async updateStoreSettings(input: {
    shopName?: string; upiId?: string | null; phone?: string | null;
    address?: string | null; gstin?: string | null;
    hardware?: Partial<StoreSettingsHardware>;
  }): Promise<Result<StoreSettings>> {
    if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
    const cur = this.state.storeSettings;
    if ('shopName' in input && input.shopName !== undefined && input.shopName.trim() === '') {
      return err('invalid_amount', 'shopName must not be empty');
    }
    const nullable = (v: string | null | undefined, c: string | null): string | null =>
      v === undefined ? c : (v === '' ? null : v);
    if (input.hardware?.printerType !== undefined && !['none', 'bluetooth', 'usb'].includes(input.hardware.printerType)) {
      return err('invalid_amount', 'printer_type must be one of none, bluetooth, usb');
    }
    if (input.hardware?.paperWidth !== undefined && input.hardware.paperWidth !== 58 && input.hardware.paperWidth !== 80) {
      return err('invalid_amount', 'paper_width_mm must be 58 or 80');
    }
    const next: StoreSettings = {
      id: cur.id,
      shopName: input.shopName !== undefined ? input.shopName : cur.shopName,
      upiId: nullable(input.upiId, cur.upiId),
      phone: nullable(input.phone, cur.phone),
      address: nullable(input.address, cur.address),
      gstin: nullable(input.gstin, cur.gstin),
      updatedAt: new Date().toISOString(),
      hardware: { ...cur.hardware, ...(input.hardware ?? {}) },
    };
    this.state.storeSettings = next; this.save();
    return ok(clone(next));
  }

  async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
    if (items.length > MAX_IMPORT_ROWS) return err('max_products', 'Maximum import rows reached (1000)');
    const gstPercents: number[] = [0, 5, 12, 18, 28];
    const errors: ImportRowResult[] = [];
    const valid: Array<{ index: number; item: ImportProduct }> = [];
    items.forEach((item, index) => {
      let message: string | null = null;
      if (!item.name || item.name.trim() === '') message = 'name is required';
      else if (!Number.isFinite(item.sellingPriceRupees) || item.sellingPriceRupees < 0) message = 'sellingPriceRupees must be finite and >= 0';
      else if (!Number.isFinite(item.costPriceRupees) || item.costPriceRupees < 0) message = 'costPriceRupees must be finite and >= 0';
      else if (!Number.isFinite(item.stockQty) || item.stockQty < 0) message = 'stockQty must be finite and >= 0';
      else if (!['pcs', 'kg', 'g', 'ltr'].includes(item.unit)) message = 'unit must be one of pcs, kg, g, ltr';
      else if (!gstPercents.includes(item.gstRatePercent)) message = 'gstRatePercent must be one of 0, 5, 12, 18, 28';
      // b-03.1 D6: barcodes are non-unique; "" normalizes to NULL on insert.
      if (message) errors.push({ index, valid: false, product: null, error: message });
      else valid.push({ index, item });
    });
    if (this.state.products.length + valid.length > MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
    for (const { item } of valid) {
      const unitPricePaise = Math.round(item.sellingPriceRupees * 100);
      const costPaise = Math.round(item.costPriceRupees * 100);
      const product: Product = {
        id: uid('p'), name: item.name, sku: this.uniqueSku(item.name), unit: item.unit,
        unitPricePaise, mrpPaise: unitPricePaise,
        gstRateBps: (item.gstRatePercent * 100) as Product['gstRateBps'],
        stockQty: item.stockQty, lowThreshold: 0, costPaise,
        imagePath: null, barcode: normalizeBarcode(item.barcode),
      };
      this.state.products.push(product);
      this.createInitialBatch(product);
    }
    this.save();
    return ok({ imported: valid.length, errors });
  }

  async saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
    const product = this.state.products.find((p) => p.id === productId);
    if (!product) return err('not_found', 'Product not found');
    const raw = base64Webp.startsWith('data:') ? base64Webp.split(',').slice(1).join(',') : base64Webp;
    const cleaned = raw.replace(/\s+/g, '');
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
      return err('invalid_amount', 'base64Webp is not valid base64');
    }
    const padding = cleaned.endsWith('==') ? 2 : cleaned.endsWith('=') ? 1 : 0;
    const decodedBytes = Math.max(0, (cleaned.length / 4) * 3 - padding);
    if (decodedBytes <= 0 || decodedBytes > MAX_IMAGE_SIZE_BYTES) {
      return err('invalid_amount', 'image must be between 1 and 500000 bytes');
    }
    const stored = base64Webp.startsWith('data:') ? base64Webp : `data:image/webp;base64,${cleaned}`;
    product.imagePath = stored;
    this.save();
    return ok(stored);
  }

  async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
    if (!this.state.products.some((p) => p.id === productId)) return err('not_found', 'Product not found');
    const rows = this.state.batches
      .filter((b) => b.productId === productId)
      .sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.batchCode < b.batchCode ? -1 : 1));
    return ok(clone(rows));
  }

  async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
    const trimmed = code.trim();
    if (trimmed === '') return err('not_found', 'Scan code not found');
    const batch = this.state.batches.find((b) => b.batchCode === trimmed);
    if (batch) {
      const product = this.state.products.find((p) => p.id === batch.productId);
      if (product) {
        return ok({ type: 'batch', productId: product.id, productName: product.name, sku: product.sku, batchId: batch.id, batchCode: batch.batchCode });
      }
    }
    const bySku = this.state.products.find((p) => p.sku === trimmed);
    if (bySku) {
      return ok({ type: 'product', productId: bySku.id, productName: bySku.name, sku: bySku.sku, batchId: null, batchCode: null });
    }
    const byBarcode = this.state.products.filter((p) => p.barcode === trimmed);
    if (byBarcode.length === 0) {
      return ok({ type: 'not_found', code: trimmed });
    }
    if (byBarcode.length === 1) {
      const product = byBarcode[0];
      return ok({ type: 'product', productId: product.id, productName: product.name, sku: product.sku, batchId: null, batchCode: null });
    }
    return ok({
      type: 'variant',
      products: byBarcode.map((p) => ({
        productId: p.id, productName: p.name, sku: p.sku, stockQty: p.stockQty,
        unitPricePaise: p.unitPricePaise, unit: p.unit,
      })),
    });
  }

  async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
    return ok(clone(MOCK_PRINTERS));
  }

  async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
    const hw = this.state.storeSettings.hardware;
    if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
      return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
    }
    if (!this.state.invoices.some((i) => i.id === invoiceId)) return err('not_found', 'Invoice not found');
    return ok({ success: true });
  }

  async printTestReceipt(): Promise<Result<PrintResult>> {
    const hw = this.state.storeSettings.hardware;
    if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
      return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
    }
    return ok({ success: true });
  }
}
