import { invoke } from '@tauri-apps/api/core';
import { appCacheDir } from '@tauri-apps/api/path';
import {
  bucketOverduePos, computeDueDate, planFifoAllocations,
  MAX_ALLOCATIONS_PER_PO, MAX_CREDIT_DAYS, MAX_DRAWER_ITEMS, MAX_SUPPLIERS_LISTED,
  type OpenPoRef,
} from './b11Pure';
import {
  computeB2bExclusiveTotals, computePoLine, resolveBatchPricing,
  computeDebitNoteReturnPaise, validateCatalogImportBatch, validateGstinOptional,
  type RawCatalogImportRow,
} from './b13Pure';

export {
  computeDueDate, overdueDays, buildUpiUri, planFifoAllocations, bucketOverduePos, computeGstBreakup,
  MAX_CREDIT_DAYS, MAX_ALLOCATIONS_PER_PO, MAX_OVERDUE_BUCKETS, MAX_SUPPLIERS_LISTED, MAX_DRAWER_ITEMS,
  OVERDUE_CUTOFF_DAYS,
} from './b11Pure';
export {
  computeB2bExclusiveTotals, computePoLine, resolveBatchPricing,
  computeDebitNoteReturnPaise, validateCatalogImportBatch, validateGstinOptional,
  type RawCatalogImportRow,
} from './b13Pure';

export type Unit = 'pcs' | 'kg' | 'g' | 'ltr';

export type Result<T, E = PosApiError> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export type PosApiErrorCode =
  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  | 'not_found' | 'empty_cart' | 'customer_required'
  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers' | 'not_implemented'
  | 'printer_not_configured'
  | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict'
  | 'invoice_sequence_exhausted'
  | 'license_expired' | 'entitlement_required' | 'clock_rollback';

// --- b-10 license key / lease (locked §3.2) ---
export type LicenseStatus = 'valid' | 'expired' | 'missing' | 'clock_rollback';
export interface LicenseKey { key: string; issued_at: string; expires_at: string; plan: string; signature: string }
export interface Lease { license_key: string; last_seen: string; expires_at: string }
export interface LeaseInput { license_key: string }
export interface LicenseCheckResult {
  status: LicenseStatus;
  errorCode?: 'LICENSE_EXPIRED' | 'ENTITLEMENT_REQUIRED' | 'CLOCK_ROLLBACK';
  message: string;
}
export const LICENSE_EXPIRED = 'LICENSE_EXPIRED';
export const ENTITLEMENT_REQUIRED = 'ENTITLEMENT_REQUIRED';
export const CLOCK_ROLLBACK = 'CLOCK_ROLLBACK';
export const LICENSE_GRACE_DAYS = 14;
const TAURI_MAX_HELD_BILLS_KEY = 'hal-khata-max-held-bills';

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

export type RoundOffMode = 'customer' | 'shop' | 'off';

export interface StoreSettings {
  readonly id: string;
  readonly shopName: string;
  readonly upiId: string | null;
  readonly phone: string | null;
  readonly address: string | null;
  readonly gstin: string | null;
  readonly updatedAt: string;
  readonly invoicePrefix: string;
  readonly hardware: StoreSettingsHardware;
  readonly roundOffMode: RoundOffMode;
  readonly round_off_mode?: RoundOffMode;
  readonly googleEmail: string | null;
  readonly googleRefreshToken: string | null;
  readonly googleClientId: string | null;
  readonly lastDriveBackupAt: string | null;
  readonly lastDriveBackupSizeBytes: number | null;
  readonly maxHeldBills?: number;
  readonly max_held_bills?: number;
  readonly shopLogoDataUrl?: string | null;
}

export interface BackupArtifact {
  readonly path: string; readonly file_name: string; readonly fileName: string;
  readonly size_bytes: number; readonly sizeBytes: number;
  readonly sha256: string; readonly created_at: string; readonly createdAt: string;
}
export interface BackupPreview {
  readonly valid: boolean; readonly magic_ok: boolean; readonly magicOk: boolean;
  readonly sha256_ok: boolean; readonly sha256Ok: boolean;
  readonly invoice_count: number; readonly invoiceCount: number;
  readonly product_count: number; readonly productCount: number;
  readonly shop_name: string | null; readonly shopName: string | null;
}
export interface RestoreResult {
  readonly restored: boolean; readonly invoice_count: number; readonly invoiceCount: number;
  readonly product_count: number; readonly productCount: number;
  readonly settings_restored: boolean; readonly settingsRestored: boolean;
}
export interface ReportArtifact {
  readonly path: string; readonly file_name: string; readonly fileName: string;
  readonly mime_type: string; readonly mimeType: string;
  readonly record_count: number; readonly recordCount: number;
}
export interface GoogleDriveStatus {
  readonly connected: boolean; readonly email: string | null;
  readonly last_backup_at: string | null; readonly lastBackupAt: string | null;
  readonly last_backup_size_bytes: number | null; readonly lastBackupSizeBytes: number | null;
}
export interface GoogleDriveBackupInfo {
  readonly file_id: string; readonly fileId: string;
  readonly file_name: string; readonly fileName: string;
  readonly size_bytes: number; readonly sizeBytes: number;
  readonly created_at: string; readonly createdAt: string;
}
export interface InsightsReport {
  items: StockInsight[];
  expected_revenue_paise: number; expectedRevenuePaise?: number;
  collected_revenue_paise: number; collectedRevenuePaise?: number;
  total_discount_paise: number; totalDiscountPaise?: number;
  discount_rate_bps: number; discountRateBps?: number;
  net_margin_after_discount_paise: number; netMarginAfterDiscountPaise?: number;
}
export interface CheckoutInput {
  paymentMode: Invoice['paymentMode'];
  discountPaise?: number;
  roundOffPaise?: number;
  roundOffMode?: RoundOffMode;
  customerId?: string;
  invoiceType?: 'B2C' | 'B2B';
  buyerGstin?: string | null;
}
export type UpdateStoreSettingsInput = {
  shopName?: string; upiId?: string | null; phone?: string | null;
  address?: string | null; gstin?: string | null; invoicePrefix?: string;
  hardware?: Partial<StoreSettingsHardware>;
  roundOffMode?: RoundOffMode;
  maxHeldBills?: number;
  max_held_bills?: number;
  googleEmail?: string | null;
  googleRefreshToken?: string | null;
  googleClientId?: string | null;
  clearPrinter?: boolean;
  clearGoogleAccount?: boolean;
  shopLogoDataUrl?: string | null;
};

export interface ProductBatch {
  readonly id: string;
  readonly productId: string;
  readonly batchCode: string;
  readonly costPricePaise: number;
  readonly mrpPaise?: number | null;
  readonly sellingPricePaise?: number | null;
  readonly purchaseOrderId?: string | null;
  readonly qtyReceived: number;
  readonly qtyRemaining: number;
  readonly expiryDate: string | null;
  readonly createdAt: string;
}

export interface UpdateProductBatchInput {
  batchId: string;
  costPricePaise?: number;
  mrpPaise?: number | null;
  sellingPricePaise?: number | null;
  expiryDate?: string | null;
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
export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; gstin?: string | null; }
export interface NewCustomer { name: string; phone?: string; gstin?: string | null; }
export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
export interface Invoice {
  id: string; invoiceNo: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
  totalPaise: number; roundOffPaise: number; discountPaise: number;
  paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
  invoiceType?: 'B2C' | 'B2B';
  buyerGstin?: string | null;
}
export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }

export interface Supplier {
  id: string; name: string; phone: string | null; gstin: string | null;
  creditBalancePaise: number; creditDays: number; updatedAt: string; deviceId: string;
}
export interface NewSupplier {
  name: string; phone?: string | null; gstin?: string | null; creditDays?: number; openingDuePaise?: number;
}
export interface SupplierDuesEntry {
  id: string; supplierId: string; amountPaise: number;
  kind: 'charge' | 'payment'; note: string; createdAt: string;
}
export interface NewPurchaseOrderItem {
  productId: string; batchId?: string | null; qty: number;
  costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
  caseQty?: number | null; packSize?: number | null;
  discountBps?: number | null; freeQty?: number | null;
}
export interface NewPurchaseOrder {
  supplierId: string | null; idempotencyKey?: string | null; creditDays?: number;
  items: NewPurchaseOrderItem[];
}
export interface PurchaseOrder {
  id: string; supplierId: string | null; subtotalPaise: number; gstPaise: number;
  totalPaise: number; creditDays: number | null; dueDate: string | null; openBalancePaise: number;
  idempotencyKey: string | null; createdAt: string;
}
export interface SupplierPaymentAllocationInput { poId: string; amountPaise: number }
export interface SupplierSettlementLine {
  poId: string; openBalancePaise: number; allocatePaise: number;
  dueDate: string | null; createdAt: string;
}
export interface SupplierSettlementPreview {
  supplierId: string; previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number;
  lines: SupplierSettlementLine[]; allocatedBillNos: string[];
}
export interface SupplierPaymentAllocation {
  id: string; khataEntryId: string; poId: string; debitNoteId: string | null;
  amountPaise: number; createdAt: string;
}
export interface SupplierPaymentVoucher {
  entry: SupplierDuesEntry; supplierName: string;
  previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number;
  allocatedBillNos: string[]; allocations: SupplierPaymentAllocation[]; createdAt: string;
}
export interface OverdueBucket { label: string; minDays: number; maxDays: number | null; amountPaise: number }
export interface SupplierCreditSummary {
  supplierId: string; name: string; payablesDuePaise: number;
  overdueOver90Paise: number; dueDateMissingPoCount: number;
}
export interface SupplierCreditDashboard {
  payablesDuePaise: number; overdueOver90Paise: number; dueDateMissingPoCount: number;
  overdueBuckets: OverdueBucket[]; suppliers: SupplierCreditSummary[];
}
export interface NewDebitNoteItem {
  productId: string; batchId: string; qty: number;
  costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
}
export interface NewDebitNote {
  supplierId: string; purchaseOrderId?: string | null;
  idempotencyKey?: string | null; items: NewDebitNoteItem[];
}
export interface DebitNote {
  id: string; supplierId: string; purchaseOrderId: string | null;
  subtotalPaise: number; gstPaise: number; totalPaise: number;
  idempotencyKey: string | null; createdAt: string;
}

export const MAX_HELD_BILLS = 3;
export const MAX_CART_ITEMS = 200;
export const MAX_PRODUCTS = 10000;
export const MAX_CUSTOMERS = 10000;
export const MAX_INVOICES = 1000;
export const MAX_BATCHES_PER_PRODUCT = 100;
export const MAX_SUPPLIER_QTY = 1000000;
export const MAX_SUPPLIER_ITEMS = 500;
export const MAX_IDEMPOTENCY_KEY_LEN = 128;
export const MAX_IMPORT_ROWS = 1000;
export const MAX_IMAGE_SIZE_BYTES = 5242880;
export const MAX_BACKUP_ARCHIVE_BYTES = 52428800;
export const MAX_BACKUP_DECOMPRESSED_BYTES = 134217728;
export const MAX_INVOICE_SEQ_PER_FY = 66924;
export const IST_OFFSET_MS = 19_800_000;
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

// --- b-09: FY-scoped invoice numbering helpers (locked §3.2) ---

export function normalizeStoredInvoicePrefix(raw: string | undefined): string {
  const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  const alnum = t.replace(/[^A-Z0-9]/g, '');
  const sliced = alnum.slice(0, 5);
  return sliced === '' ? 'INV' : sliced;
}

export function parseInvoicePrefix(raw: string | undefined): string | null {
  const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  if (t === '') return 'INV';
  if (!/^[A-Z0-9]{1,5}$/.test(t)) return null;
  return t;
}

export function fyScopeKeyFromUtcMs(utcMs: number): string {
  const istMs = utcMs + IST_OFFSET_MS;
  const d = new Date(istMs);
  const year = d.getUTCFullYear();
  const month = d.getUTCMonth(); // 0 = Jan ... 3 = Apr
  const fyStart = month >= 3 ? year : year - 1; // FY starts April
  return `${String(fyStart % 100).padStart(2, '0')}-${String((fyStart + 1) % 100).padStart(2, '0')}`;
}

export function sequenceCode(seq: number): string {
  const n = seq - 1;
  const num = (n % 99) + 1;
  const pair = Math.floor(n / 99);
  const c1 = String.fromCharCode('A'.charCodeAt(0) + Math.floor(pair / 26));
  const c2 = String.fromCharCode('A'.charCodeAt(0) + (pair % 26));
  return `${c1}${c2}${String(num).padStart(2, '0')}`;
}

export function formatInvoiceNo(prefix: string, fyKey: string, seq: number): string {
  return `${prefix}/${fyKey}/${sequenceCode(seq)}`;
}

export interface PosApi {
  listProducts(): Promise<Result<Product[]>>;
  addProduct(p: Omit<Product,'id'>): Promise<Result<Product>>;
  updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>>;
  getProduct(id: string): Promise<Result<Product | null>>;
  stockIn(productId: string, qty: number): Promise<Result<Product>>;
  listCustomers(): Promise<Result<Customer[]>>;
  addCustomer(input: NewCustomer): Promise<Result<Customer>>;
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
  checkout(input: CheckoutInput): Promise<Result<Invoice>>;
  listInvoices(): Promise<Result<Invoice[]>>;
  getInvoice(id: string): Promise<Result<Invoice>>;
  exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>>;
  previewBackupFile(archivePath: string): Promise<Result<BackupPreview>>;
  restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>>;
  exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>>;
  exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>>;
  googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>>;
  googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>>;
  googleDriveDisconnect(): Promise<Result<void>>;
  googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>>;
  googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>>;
  googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>>;
  getInsightsSummary(): Promise<Result<InsightsReport>>;
  listInsights(): Promise<Result<StockInsight[]>>;
  getStoreSettings(): Promise<Result<StoreSettings>>;
  updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>>;
  bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>>;
  catalogImportProducts(items: RawCatalogImportRow[]): Promise<Result<ImportResult>>;
  saveProductImage(productId: string, base64Webp: string): Promise<Result<string>>;
  listProductBatches(productId: string): Promise<Result<ProductBatch[]>>;
  updateBatch(input: UpdateProductBatchInput): Promise<Result<ProductBatch>>;
  resolveScanCode(code: string): Promise<Result<ScanResolution>>;
  listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
  printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
  printTestReceipt(): Promise<Result<PrintResult>>;
  listSuppliers(): Promise<Result<Supplier[]>>;
  addSupplier(input: NewSupplier): Promise<Result<Supplier>>;
  listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>>;
  recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>;
  previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>>;
  recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>>;
  getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>>;
  createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>;
  listPurchaseOrders(): Promise<Result<PurchaseOrder[]>>;
  createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>;
  listDebitNotes(): Promise<Result<DebitNote[]>>;
  licenseCheck(): Promise<Result<LicenseCheckResult>>;
  licenseVerify(key: string): Promise<Result<LicenseCheckResult>>;
  licenseLease(input: LeaseInput): Promise<Result<Lease>>;
  licenseRefresh(key: string): Promise<Result<LicenseCheckResult>>;
}

type PosResult<T> = Result<T>;

// --- Rust snake_case wire types + explicit snake<->camel mapping (spec D21) ---
export interface RustStoreSettings {
  id: string; shop_name: string; upi_id: string | null; phone: string | null;
  address: string | null; gstin: string | null; updated_at: string;
  invoice_prefix?: string;
  printer_type: string; printer_name: string; printer_address: string;
  paper_width_mm: number; auto_print: boolean;
  round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
  last_drive_backup_at?: string | null; last_drive_backup_size_bytes?: number | null;
  shop_logo_data_url?: string | null;
}
export interface RustNewStoreSettings {
  shop_name?: string; upi_id?: string | null; phone?: string | null;
  address?: string | null; gstin?: string | null;
  printer_type?: string; printer_name?: string; printer_address?: string;
  paper_width_mm?: number; auto_print?: boolean;
  round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
  clear_printer?: boolean; clear_google_account?: boolean;
  invoice_prefix?: string;
  shop_logo_data_url?: string | null;
}
export interface RustProductBatch {
  id: string; product_id: string; batch_code: string; cost_price_paise: number;
  mrp_paise?: number | null; selling_price_paise?: number | null; purchase_order_id?: string | null;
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
    invoicePrefix: r.invoice_prefix ?? 'INV',
    hardware: {
      printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
      printerName: r.printer_name ?? '',
      printerAddress: r.printer_address ?? '',
      paperWidth: r.paper_width_mm === 80 ? 80 : 58,
      autoPrint: r.auto_print === true,
    },
    roundOffMode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
    round_off_mode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
    googleEmail: r.google_email ?? null,
    googleRefreshToken: r.google_refresh_token ?? null,
    googleClientId: r.google_client_id ?? null,
    lastDriveBackupAt: r.last_drive_backup_at ?? null,
    lastDriveBackupSizeBytes: r.last_drive_backup_size_bytes ?? null,
    ...(r.shop_logo_data_url !== undefined ? { shopLogoDataUrl: r.shop_logo_data_url } : {}),
  };
}

export function fromNewStoreSettings(ts: UpdateStoreSettingsInput): RustNewStoreSettings {
  const out: RustNewStoreSettings = {};
  if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
  if ('invoicePrefix' in ts && ts.invoicePrefix !== undefined) out.invoice_prefix = ts.invoicePrefix;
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
  if (ts.roundOffMode !== undefined) out.round_off_mode = ts.roundOffMode;
  if ('googleEmail' in ts && ts.googleEmail !== undefined) out.google_email = ts.googleEmail ?? null;
  if ('googleRefreshToken' in ts && ts.googleRefreshToken !== undefined) out.google_refresh_token = ts.googleRefreshToken ?? null;
  if ('googleClientId' in ts && ts.googleClientId !== undefined) out.google_client_id = ts.googleClientId ?? null;
  if (ts.clearPrinter !== undefined) out.clear_printer = ts.clearPrinter;
  if (ts.clearGoogleAccount !== undefined) out.clear_google_account = ts.clearGoogleAccount;
  if ('shopLogoDataUrl' in ts && ts.shopLogoDataUrl !== undefined) out.shop_logo_data_url = ts.shopLogoDataUrl ?? null;
  return out;
}
export function toProductBatch(r: RustProductBatch): ProductBatch {
  return {
    id: r.id, productId: r.product_id, batchCode: r.batch_code, costPricePaise: r.cost_price_paise,
    mrpPaise: r.mrp_paise ?? null,
    sellingPricePaise: r.selling_price_paise ?? null,
    purchaseOrderId: r.purchase_order_id ?? null,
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

export interface RustSupplier {
  id: string; name: string; phone: string | null; gstin: string | null;
  credit_balance_paise: number; credit_days: number; updated_at: string; device_id: string;
}
export interface RustNewSupplier {
  name: string; phone?: string | null; gstin?: string | null; credit_days?: number | null; opening_due_paise?: number | null;
}
export interface RustSupplierDuesEntry {
  id: string; supplier_id: string; amount_paise: number;
  kind: 'charge' | 'payment'; note: string; created_at: string;
}
export interface RustNewPurchaseOrderItem {
  product_id: string; batch_id: string | null; qty: number;
  cost_price_paise: number; gst_rate_bps: number;
  case_qty?: number | null; pack_size?: number | null;
  discount_bps?: number | null; free_qty?: number | null;
}
export interface RustNewPurchaseOrder {
  supplier_id: string | null; idempotency_key: string | null; credit_days?: number | null;
  items: RustNewPurchaseOrderItem[];
}
export interface RustPurchaseOrder {
  id: string; supplier_id: string | null; subtotal_paise: number; gst_paise: number;
  total_paise: number; credit_days: number | null; due_date: string | null; open_balance_paise: number;
  idempotency_key: string | null; created_at: string;
}
export interface RustSupplierPaymentAllocationInput { po_id: string; amount_paise: number }
export interface RustSupplierSettlementLine {
  po_id: string; open_balance_paise: number; allocate_paise: number;
  due_date: string | null; created_at: string;
}
export interface RustSupplierSettlementPreview {
  supplier_id: string; previous_due_paise: number; paid_today_paise: number; remaining_due_paise: number;
  lines: RustSupplierSettlementLine[]; allocated_bill_nos: string[];
}
export interface RustSupplierPaymentAllocation {
  id: string; khata_entry_id: string; po_id: string; debit_note_id: string | null;
  amount_paise: number; created_at: string;
}
export interface RustSupplierPaymentVoucher {
  entry: RustSupplierDuesEntry; supplier_name: string;
  previous_due_paise: number; paid_today_paise: number; remaining_due_paise: number;
  allocated_bill_nos: string[]; allocations: RustSupplierPaymentAllocation[]; created_at: string;
}
export interface RustOverdueBucket { label: string; min_days: number; max_days: number | null; amount_paise: number }
export interface RustSupplierCreditSummary {
  supplier_id: string; name: string; payables_due_paise: number;
  overdue_over_90_paise: number; due_date_missing_po_count: number;
}
export interface RustSupplierCreditDashboard {
  payables_due_paise: number; overdue_over_90_paise: number; due_date_missing_po_count: number;
  overdue_buckets: RustOverdueBucket[]; suppliers: RustSupplierCreditSummary[];
}
export interface RustNewDebitNoteItem {
  product_id: string; batch_id: string; qty: number;
  cost_price_paise: number; gst_rate_bps: number;
}
export interface RustNewDebitNote {
  supplier_id: string; purchase_order_id: string | null;
  idempotency_key: string | null; items: RustNewDebitNoteItem[];
}
export interface RustDebitNote {
  id: string; supplier_id: string; purchase_order_id: string | null;
  subtotal_paise: number; gst_paise: number; total_paise: number;
  idempotency_key: string | null; created_at: string;
}

export function toSupplier(r: RustSupplier): Supplier {
  return {
    id: r.id, name: r.name, phone: r.phone, gstin: r.gstin,
    creditBalancePaise: r.credit_balance_paise, creditDays: r.credit_days, updatedAt: r.updated_at, deviceId: r.device_id,
  };
}
export function fromNewSupplier(input: NewSupplier): RustNewSupplier {
  return { name: input.name, phone: input.phone ?? null, gstin: input.gstin ?? null, credit_days: input.creditDays ?? null, opening_due_paise: input.openingDuePaise ?? null };
}
export function fromSupplierPaymentAllocationInput(input: SupplierPaymentAllocationInput): RustSupplierPaymentAllocationInput {
  return { po_id: input.poId, amount_paise: input.amountPaise };
}
export function toSupplierSettlementLine(r: RustSupplierSettlementLine): SupplierSettlementLine {
  return { poId: r.po_id, openBalancePaise: r.open_balance_paise, allocatePaise: r.allocate_paise, dueDate: r.due_date, createdAt: r.created_at };
}
export function toSupplierSettlementPreview(r: RustSupplierSettlementPreview): SupplierSettlementPreview {
  return {
    supplierId: r.supplier_id, previousDuePaise: r.previous_due_paise,
    paidTodayPaise: r.paid_today_paise, remainingDuePaise: r.remaining_due_paise,
    lines: r.lines.map(toSupplierSettlementLine), allocatedBillNos: r.allocated_bill_nos,
  };
}
export function toSupplierPaymentAllocation(r: RustSupplierPaymentAllocation): SupplierPaymentAllocation {
  return { id: r.id, khataEntryId: r.khata_entry_id, poId: r.po_id, debitNoteId: r.debit_note_id, amountPaise: r.amount_paise, createdAt: r.created_at };
}
export function toSupplierPaymentVoucher(r: RustSupplierPaymentVoucher): SupplierPaymentVoucher {
  return {
    entry: toSupplierDuesEntry(r.entry), supplierName: r.supplier_name,
    previousDuePaise: r.previous_due_paise, paidTodayPaise: r.paid_today_paise,
    remainingDuePaise: r.remaining_due_paise, allocatedBillNos: r.allocated_bill_nos,
    allocations: r.allocations.map(toSupplierPaymentAllocation), createdAt: r.created_at,
  };
}
export function toOverdueBucket(r: RustOverdueBucket): OverdueBucket {
  return { label: r.label, minDays: r.min_days, maxDays: r.max_days, amountPaise: r.amount_paise };
}
export function toSupplierCreditDashboard(r: RustSupplierCreditDashboard): SupplierCreditDashboard {
  return {
    payablesDuePaise: r.payables_due_paise, overdueOver90Paise: r.overdue_over_90_paise,
    dueDateMissingPoCount: r.due_date_missing_po_count,
    overdueBuckets: r.overdue_buckets.map(toOverdueBucket),
    suppliers: r.suppliers.map((s) => ({
      supplierId: s.supplier_id, name: s.name, payablesDuePaise: s.payables_due_paise,
      overdueOver90Paise: s.overdue_over_90_paise, dueDateMissingPoCount: s.due_date_missing_po_count,
    })),
  };
}
export function toSupplierDuesEntry(r: RustSupplierDuesEntry): SupplierDuesEntry {
  return {
    id: r.id, supplierId: r.supplier_id, amountPaise: r.amount_paise,
    kind: r.kind, note: r.note, createdAt: r.created_at,
  };
}
export function fromNewPurchaseOrder(input: NewPurchaseOrder): RustNewPurchaseOrder {
  return {
    supplier_id: input.supplierId ?? null,
    idempotency_key: input.idempotencyKey ?? null,
    credit_days: input.creditDays ?? null,
    items: input.items.map((it) => ({
      product_id: it.productId, batch_id: it.batchId ?? null,
      qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
      case_qty: it.caseQty ?? null,
      pack_size: it.packSize ?? null,
      discount_bps: it.discountBps ?? null,
      free_qty: it.freeQty ?? null,
    })),
  };
}
export function toPurchaseOrder(r: RustPurchaseOrder): PurchaseOrder {
  return {
    id: r.id, supplierId: r.supplier_id ?? null, subtotalPaise: r.subtotal_paise,
    gstPaise: r.gst_paise, totalPaise: r.total_paise,
    creditDays: r.credit_days, dueDate: r.due_date, openBalancePaise: r.open_balance_paise,
    idempotencyKey: r.idempotency_key, createdAt: r.created_at,
  };
}
export function fromNewDebitNote(input: NewDebitNote): RustNewDebitNote {
  return {
    supplier_id: input.supplierId,
    purchase_order_id: input.purchaseOrderId ?? null,
    idempotency_key: input.idempotencyKey ?? null,
    items: input.items.map((it) => ({
      product_id: it.productId, batch_id: it.batchId,
      qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
    })),
  };
}
export function toDebitNote(r: RustDebitNote): DebitNote {
  return {
    id: r.id, supplierId: r.supplier_id, purchaseOrderId: r.purchase_order_id,
    subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise, totalPaise: r.total_paise,
    idempotencyKey: r.idempotency_key, createdAt: r.created_at,
  };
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

type RustBackupArtifact = { path: string; file_name: string; size_bytes: number; sha256: string; created_at: string };
type RustBackupPreview = { valid: boolean; magic_ok: boolean; sha256_ok: boolean; invoice_count: number; product_count: number; shop_name: string | null };
type RustRestoreResult = { restored: boolean; invoice_count: number; product_count: number; settings_restored: boolean };
type RustReportArtifact = { path: string; file_name: string; mime_type: string; record_count: number };
type RustGoogleDriveStatus = { connected: boolean; email: string | null; last_backup_at: string | null; last_backup_size_bytes: number | null };
type RustGoogleDriveBackupInfo = { file_id: string; file_name: string; size_bytes: number; created_at: string };
type RustInsightsReport = { items: StockInsight[]; expected_revenue_paise: number; collected_revenue_paise: number; total_discount_paise: number; discount_rate_bps: number; net_margin_after_discount_paise: number };

function toBackupArtifact(r: RustBackupArtifact): BackupArtifact { return { ...r, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
function toBackupPreview(r: RustBackupPreview): BackupPreview { return { ...r, magicOk: r.magic_ok, sha256Ok: r.sha256_ok, invoiceCount: r.invoice_count, productCount: r.product_count, shopName: r.shop_name }; }
function toRestoreResult(r: RustRestoreResult): RestoreResult { return { ...r, invoiceCount: r.invoice_count, productCount: r.product_count, settingsRestored: r.settings_restored }; }
function toReportArtifact(r: RustReportArtifact): ReportArtifact { return { ...r, fileName: r.file_name, mimeType: r.mime_type, recordCount: r.record_count }; }
function toGoogleDriveStatus(r: RustGoogleDriveStatus): GoogleDriveStatus { return { ...r, lastBackupAt: r.last_backup_at, lastBackupSizeBytes: r.last_backup_size_bytes }; }
function toGoogleDriveBackupInfo(r: RustGoogleDriveBackupInfo): GoogleDriveBackupInfo { return { ...r, fileId: r.file_id, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
function toInsightsReport(r: RustInsightsReport): InsightsReport { return { ...r, expectedRevenuePaise: r.expected_revenue_paise, collectedRevenuePaise: r.collected_revenue_paise, totalDiscountPaise: r.total_discount_paise, discountRateBps: r.discount_rate_bps, netMarginAfterDiscountPaise: r.net_margin_after_discount_paise }; }

// --- b-10 Rust license wire mapping ---
type RustLease = { id?: string; license_key: string; last_seen: string; expires_at: string };
type RustLicenseCheckOutput = { status: string; error_code?: string | null; message: string };

function toLicenseCheckResult(r: RustLicenseCheckOutput): LicenseCheckResult {
  const statuses: readonly LicenseStatus[] = ['valid', 'expired', 'missing', 'clock_rollback'];
  const status = (statuses.includes(r.status as LicenseStatus) ? r.status : 'missing') as LicenseStatus;
  const codes = [LICENSE_EXPIRED, ENTITLEMENT_REQUIRED, CLOCK_ROLLBACK] as const;
  const errorCode = (codes as readonly string[]).includes(r.error_code ?? '') ? (r.error_code as LicenseCheckResult['errorCode']) : undefined;
  return { status, ...(errorCode ? { errorCode } : {}), message: r.message };
}
function toLease(r: RustLease): Lease {
  return { license_key: r.license_key, last_seen: r.last_seen, expires_at: r.expires_at };
}

export class TauriPosApi implements PosApi {
  constructor(private readonly invokeCommand: typeof invoke = invoke) {}

  async listProducts(): Promise<Result<Product[]>> { const r = await this.invokeCommand<PosResult<RustProduct[]>>('product_list', {}); return mapResult(r, (rows) => rows.map(toProduct)); }
  async addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_add', { p: fromNewProduct(p) }); return mapResult(r, toProduct); }
  async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_update', { id, patch: fromProductPatch(patch) }); return mapResult(r, toProduct); }
  async getProduct(id: string): Promise<Result<Product | null>> { const r = await this.invokeCommand<PosResult<RustProduct | null>>('product_get', { id }); return mapResult(r, (v) => (v ? toProduct(v) : null)); }
  async stockIn(productId: string, qty: number): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('stock_in', { productId, qty }); return mapResult(r, toProduct); }
  listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
  async addCustomer(input: NewCustomer): Promise<Result<Customer>> { return this.invokeCommand<PosResult<Customer>>('customer_add', { input }); }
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
  async checkout(input: CheckoutInput): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('checkout', { input }); return mapResult(r, toInvoice); }
  listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
  private readStoredMaxHeldBills(): number {
    const raw = storageGet(TAURI_MAX_HELD_BILLS_KEY);
    const n = raw === null ? NaN : Number(raw);
    return Number.isInteger(n) && n >= 1 && n <= 10 ? n : 3;
  }
  private storeMaxHeldBills(v: number): void {
    storageSet(TAURI_MAX_HELD_BILLS_KEY, String(v));
  }
  async getStoreSettings(): Promise<Result<StoreSettings>> {
    const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_get', {});
    return mapResult(r, (s) => {
      const out = toStoreSettings(s);
      const maxHeldBills = this.readStoredMaxHeldBills();
      return { ...out, maxHeldBills, max_held_bills: maxHeldBills };
    });
  }
  async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
    const rawMaxHeld = input.maxHeldBills !== undefined ? input.maxHeldBills : input.max_held_bills;
    if (rawMaxHeld !== undefined && (!Number.isInteger(rawMaxHeld) || rawMaxHeld < 1 || rawMaxHeld > 10)) {
      return { ok: false, error: { code: 'invalid_amount', message: 'maxHeldBills must be an integer between 1 and 10' } };
    }
    const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_update', { input: fromNewStoreSettings(input) });
    return mapResult(r, (s) => {
      const out = toStoreSettings(s);
      if (rawMaxHeld !== undefined) this.storeMaxHeldBills(rawMaxHeld);
      const maxHeldBills = rawMaxHeld !== undefined ? rawMaxHeld : this.readStoredMaxHeldBills();
      return { ...out, maxHeldBills, max_held_bills: maxHeldBills };
    });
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
  async updateBatch(input: UpdateProductBatchInput): Promise<Result<ProductBatch>> {
    const payload: Record<string, unknown> = { batch_id: input.batchId };
    if (input.costPricePaise !== undefined) payload.cost_price_paise = input.costPricePaise;
    if (input.mrpPaise !== undefined) payload.mrp_paise = input.mrpPaise;
    if (input.sellingPricePaise !== undefined) payload.selling_price_paise = input.sellingPricePaise;
    if (input.expiryDate !== undefined) payload.expiry_date = input.expiryDate;
    const r = await this.invokeCommand<PosResult<RustProductBatch>>('batch_update', { input: payload });
    return mapResult(r, toProductBatch);
  }
  async catalogImportProducts(items: RawCatalogImportRow[]): Promise<Result<ImportResult>> {
    const r = await this.invokeCommand<PosResult<RustImportResult>>('catalog_import_products', { items });
    return mapResult(r, toImportResult);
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
  async listInvoices(): Promise<Result<Invoice[]>> { const r = await this.invokeCommand<PosResult<RustInvoice[]>>('invoice_list', {}); return mapResult(r, (rows) => rows.map(toInvoice)); }
  async getInvoice(id: string): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('invoice_get', { id }); return mapResult(r, toInvoice); }
  private async resolveDir(explicit?: string): Promise<string> {
    if (explicit && explicit.trim() !== '') return explicit;
    try { return await appCacheDir(); } catch { return ''; }
  }
  async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> { const r = await this.invokeCommand<PosResult<RustBackupArtifact>>('export_backup_file_cmd', { destDir: await this.resolveDir(destDir) }); return mapResult(r, toBackupArtifact); }
  async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> { const r = await this.invokeCommand<PosResult<RustBackupPreview>>('preview_backup_file_cmd', { archivePath }); return mapResult(r, toBackupPreview); }
  async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('restore_backup_file_cmd', { archivePath }); return mapResult(r, toRestoreResult); }
  async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_gst_report_csv_cmd', { yearMonth, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
  async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_khata_statement_csv_cmd', { customerId: customerId ?? null, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
  async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
    if (!clientId || clientId.trim() === '') return { ok: false, error: { code: 'invalid_amount', message: 'Google Drive Client ID not configured' } };
    const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_connect_cmd', { clientId }); return mapResult(r, toGoogleDriveStatus);
  }
  async googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
    const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_complete_code_cmd', { code, clientId: clientId ?? null, codeVerifier: codeVerifier ?? null, redirectUri: redirectUri ?? null }); return mapResult(r, toGoogleDriveStatus);
  }
  async googleDriveDisconnect(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('google_drive_disconnect_cmd', {}); }
  async googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo>>('google_drive_backup_now_cmd', { cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toGoogleDriveBackupInfo); }
  async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo[]>>('google_drive_list_backups_cmd', {}); return mapResult(r, (rows) => rows.map(toGoogleDriveBackupInfo)); }
  async googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('google_drive_restore_cmd', { fileId, cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toRestoreResult); }
  async getInsightsSummary(): Promise<Result<InsightsReport>> { const r = await this.invokeCommand<PosResult<RustInsightsReport>>('insights_summary', {}); return mapResult(r, toInsightsReport); }
  async listSuppliers(): Promise<Result<Supplier[]>> { const r = await this.invokeCommand<PosResult<RustSupplier[]>>('supplier_list', {}); return mapResult(r, (rows) => rows.map(toSupplier)); }
  async addSupplier(input: NewSupplier): Promise<Result<Supplier>> { const r = await this.invokeCommand<PosResult<RustSupplier>>('supplier_add', { input: fromNewSupplier(input) }); return mapResult(r, toSupplier); }
  async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry[]>>('supplier_dues_list', { supplierId }); return mapResult(r, (rows) => rows.map(toSupplierDuesEntry)); }
  async recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry>>('supplier_payment_record', { supplierId, amountPaise, note: note ?? null }); return mapResult(r, toSupplierDuesEntry); }
  async previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>> { const r = await this.invokeCommand<PosResult<RustSupplierSettlementPreview>>('supplier_payment_preview', { supplierId, amountPaise, allocations: allocations ? allocations.map(fromSupplierPaymentAllocationInput) : null }); return mapResult(r, toSupplierSettlementPreview); }
  async recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>> { const r = await this.invokeCommand<PosResult<RustSupplierPaymentVoucher>>('supplier_payment_record_allocated', { supplierId, amountPaise, note: note ?? null, allocations: allocations ? allocations.map(fromSupplierPaymentAllocationInput) : null }); return mapResult(r, toSupplierPaymentVoucher); }
  async getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>> { const r = await this.invokeCommand<PosResult<RustSupplierCreditDashboard>>('supplier_credit_dashboard', { todayUtcYyyymmdd: new Date().toISOString().slice(0, 10) }); return mapResult(r, toSupplierCreditDashboard); }
  async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder>>('purchase_order_create', { input: fromNewPurchaseOrder(input) }); return mapResult(r, toPurchaseOrder); }
  async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder[]>>('purchase_order_list', {}); return mapResult(r, (rows) => rows.map(toPurchaseOrder)); }
  async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> { const r = await this.invokeCommand<PosResult<RustDebitNote>>('debit_note_create', { input: fromNewDebitNote(input) }); return mapResult(r, toDebitNote); }
  async listDebitNotes(): Promise<Result<DebitNote[]>> { const r = await this.invokeCommand<PosResult<RustDebitNote[]>>('debit_note_list', {}); return mapResult(r, (rows) => rows.map(toDebitNote)); }
  async licenseCheck(): Promise<Result<LicenseCheckResult>> {
    const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_check', {});
    return mapResult(r, toLicenseCheckResult);
  }
  async licenseVerify(key: string): Promise<Result<LicenseCheckResult>> {
    const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_verify', { input: { key } });
    return mapResult(r, toLicenseCheckResult);
  }
  async licenseLease(input: LeaseInput): Promise<Result<Lease>> {
    const r = await this.invokeCommand<PosResult<RustLease>>('license_lease', { input: { license_key: input.license_key } });
    return mapResult(r, toLease);
  }
  async licenseRefresh(key: string): Promise<Result<LicenseCheckResult>> {
    const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_refresh', { input: { key } });
    return mapResult(r, toLicenseCheckResult);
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
  items: CartItem[], products: Product[], discountPaise = 0, roundOffPaise = 0, roundOffMode?: RoundOffMode,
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
  let effectiveRoundOffPaise = roundOffPaise;
  if (roundOffMode === 'customer' || roundOffMode === 'shop') {
    const net = subtotalPaise - discountPaise;
    const rem = ((net % 100) + 100) % 100;
    effectiveRoundOffPaise = roundOffMode === 'customer' ? (rem === 0 ? 0 : -rem) : (rem === 0 ? 0 : 100 - rem);
  }
  const totalPaise = Math.max(0, subtotalPaise - discountPaise + effectiveRoundOffPaise);
  return { subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, discountPaise, roundOffPaise: effectiveRoundOffPaise };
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

interface MockKhataEntry extends KhataEntry {
  invoiceId?: string;
}

interface MockState {
  products: Product[]; customers: Customer[]; khata: MockKhataEntry[];
  cart: CartItem[]; heldBills: HeldBill[]; invoices: Invoice[];
  batches: ProductBatch[];
  storeSettings: StoreSettings;
  invoiceSequences: Record<string, number>;
  backupBlob?: string;
  backupPath?: string;
  googleBackups?: GoogleDriveBackupInfo[];
  lastReportCsv?: string;
  suppliers?: Supplier[];
  supplierDues?: SupplierDuesEntry[];
  supplierPaymentAllocations?: SupplierPaymentAllocation[];
  purchaseOrders?: PurchaseOrder[];
  debitNotes?: DebitNote[];
  idempotencyKeys?: Array<{ domain: 'purchase_order' | 'debit_note'; key: string; payloadHash: string; referenceId: string }>;
  licenseKey?: string;
  license?: LicenseKey;
  lease?: Lease;
}

// b-09: parseInvoicePrefix and normalizeStoredInvoicePrefix are exported above (§3.2).

function defaultStoreSettings(): StoreSettings {
  return {
    id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
    updatedAt: new Date().toISOString(),
    invoicePrefix: 'INV',
    hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
    roundOffMode: 'customer', round_off_mode: 'customer',
    maxHeldBills: 3, max_held_bills: 3,
    googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
    shopLogoDataUrl: null,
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
    invoiceSequences: typeof raw.invoiceSequences === 'object' && raw.invoiceSequences !== null ? raw.invoiceSequences : {},
    backupBlob: raw.backupBlob, backupPath: raw.backupPath,
    googleBackups: Array.isArray(raw.googleBackups) ? raw.googleBackups : [],
    lastReportCsv: raw.lastReportCsv,
    suppliers: Array.isArray(raw.suppliers) ? raw.suppliers : [],
    supplierDues: Array.isArray(raw.supplierDues) ? raw.supplierDues : [],
    supplierPaymentAllocations: Array.isArray(raw.supplierPaymentAllocations) ? raw.supplierPaymentAllocations : [],
    purchaseOrders: Array.isArray(raw.purchaseOrders) ? raw.purchaseOrders : [],
    debitNotes: Array.isArray(raw.debitNotes) ? raw.debitNotes : [],
    idempotencyKeys: Array.isArray(raw.idempotencyKeys) ? raw.idempotencyKeys : [],
    licenseKey: (() => {
      const ls = (raw as { licenseState?: { licenseKey?: string; license?: LicenseKey; lease?: Lease } }).licenseState;
      if (typeof raw.licenseKey === 'string') return raw.licenseKey;
      if (typeof ls?.licenseKey === 'string') return ls.licenseKey;
      if (raw.license && typeof raw.license.key === 'string') return raw.license.key;
      if (ls?.license && typeof ls.license.key === 'string') return ls.license.key;
      return undefined;
    })(),
    license: (() => {
      const ls = (raw as { licenseState?: { license?: LicenseKey } }).licenseState;
      const cand = raw.license ?? ls?.license;
      if (cand && typeof cand === 'object' && typeof cand.key === 'string' && typeof cand.issued_at === 'string' && typeof cand.expires_at === 'string' && typeof cand.plan === 'string' && typeof cand.signature === 'string') {
        return { key: cand.key, issued_at: cand.issued_at, expires_at: cand.expires_at, plan: cand.plan, signature: cand.signature };
      }
      return undefined;
    })(),
    lease: (() => {
      const ls = (raw as { licenseState?: { lease?: Lease } }).licenseState;
      const cand = raw.lease ?? ls?.lease;
      if (cand && typeof cand === 'object' && typeof cand.license_key === 'string' && typeof cand.last_seen === 'string' && typeof cand.expires_at === 'string') {
        return { license_key: cand.license_key, last_seen: cand.last_seen, expires_at: cand.expires_at };
      }
      return undefined;
    })(),
  };
  // b-09: migrate legacy invoiceSeq into per-FY sequence map (keyed by current FY)
  const legacySeq = (raw as { invoiceSeq?: number }).invoiceSeq;
  if (typeof legacySeq === 'number' && legacySeq > 0) {
    state.invoiceSequences[fyScopeKeyFromUtcMs(Date.now())] = legacySeq;
  }
  { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
    if (hw.paperWidth !== 80) hw.paperWidth = 58;
    if (!['none', 'bluetooth', 'usb'].includes(hw.printerType)) hw.printerType = 'none';
    state.storeSettings = { ...defaultStoreSettings(), ...state.storeSettings, invoicePrefix: normalizeStoredInvoicePrefix(state.storeSettings.invoicePrefix), hardware: hw };
    if (!['customer','shop','off'].includes(state.storeSettings.roundOffMode as string)) state.storeSettings = { ...state.storeSettings, roundOffMode: 'customer', round_off_mode: 'customer' };
    state.storeSettings = { ...state.storeSettings, round_off_mode: state.storeSettings.roundOffMode, googleEmail: state.storeSettings.googleEmail ?? null, googleRefreshToken: state.storeSettings.googleRefreshToken ?? null, googleClientId: state.storeSettings.googleClientId ?? null, lastDriveBackupAt: state.storeSettings.lastDriveBackupAt ?? null, lastDriveBackupSizeBytes: state.storeSettings.lastDriveBackupSizeBytes ?? null, shopLogoDataUrl: state.storeSettings.shopLogoDataUrl ?? null };
    const rawMaxHeld = state.storeSettings.maxHeldBills ?? state.storeSettings.max_held_bills;
    const maxHeld = typeof rawMaxHeld === 'number' && Number.isInteger(rawMaxHeld) && rawMaxHeld >= 1 && rawMaxHeld <= 10 ? rawMaxHeld : 3;
    state.storeSettings = { ...state.storeSettings, maxHeldBills: maxHeld, max_held_bills: maxHeld }; }
  for (const s of state.suppliers ?? []) {
    s.creditDays = typeof s.creditDays === 'number' && Number.isInteger(s.creditDays) && s.creditDays >= 0 && s.creditDays <= MAX_CREDIT_DAYS ? s.creditDays : 0;
  }
  for (const po of state.purchaseOrders ?? []) {
    po.creditDays = typeof po.creditDays === 'number' ? po.creditDays : null;
    po.dueDate = typeof po.dueDate === 'string' ? po.dueDate : null;
    const allocated = (state.supplierPaymentAllocations ?? []).filter((a) => a.poId === po.id).reduce((acc, a) => acc + a.amountPaise, 0);
    po.openBalancePaise = po.totalPaise - allocated;
  }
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
  // b-09: backfill legacy khata charge entries whose note is 'Invoice <uuid>'
  // matching an invoice id -> readable note 'Invoice <invoiceNo>'
  const invById = new Map(state.invoices.map((i) => [i.id, i.invoiceNo]));
  for (const k of state.khata) {
    if (k.kind !== 'charge') continue;
    const m = k.note.match(/^Invoice (.+)$/);
    if (m && invById.has(m[1])) {
      k.note = `Invoice ${invById.get(m[1])}`;
      (k as MockKhataEntry).invoiceId = m[1];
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
    batches, storeSettings: defaultStoreSettings(), invoiceSequences: {}, googleBackups: [],
    suppliers: [], supplierDues: [], supplierPaymentAllocations: [], purchaseOrders: [], debitNotes: [],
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

// --- b-10 Mock license key / lease (structural format + timing parity with Rust) ---
const MSG_MOCK_ENTITLEMENT_REQUIRED = 'No license key installed; visit the account manager for more info.';
const MSG_MOCK_LICENSE_EXPIRED = 'Your key has expired; visit the account manager for more info.';
const MSG_MOCK_CLOCK_ROLLBACK = 'Clock moved backward; license check blocked.';
const MSG_MOCK_INVALID_SIGNATURE = 'Invalid license key signature.';
const MSG_MOCK_INVALID_DATES = 'Invalid lease dates.';
const MSG_MOCK_LICENSE_VALID = 'License key is valid.';

function b64urlDecodeStrict(s: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(s)) return null;
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
  if (b64.length % 4 === 1) return null;
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  try {
    const raw = atob(padded);
    const out = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
    return out;
  } catch { return null; }
}

function parseIsoUtcMs(s: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/.test(s)) return null;
  const ms = Date.parse(s);
  if (!Number.isFinite(ms)) return null;
  const canonical = new Date(ms).toISOString();
  if (s !== canonical && s !== canonical.replace(/\.000Z$/, "Z")) return null;
  return ms;
}

function toIsoSecUtc(ms: number): string {
  return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
}

type MockKeyParse =
  | { readonly ok: true; readonly license: LicenseKey }
  | { readonly ok: false; readonly code: PosApiErrorCode; readonly message: string };

function parseMockLicenseKey(raw: string): MockKeyParse {
  const key = typeof raw === 'string' ? raw.trim() : '';
  const sigErr: MockKeyParse = { ok: false, code: 'invalid_amount', message: MSG_MOCK_INVALID_SIGNATURE };
  if (key.length === 0 || key.length > 1024) return sigErr;
  const parts = key.split('.');
  if (parts.length !== 2 || parts[0] === '' || parts[1] === '') return sigErr;
  const [jsonPart, sigPart] = parts;
  const jsonBytes = b64urlDecodeStrict(jsonPart);
  const sigBytes = b64urlDecodeStrict(sigPart);
  if (!jsonBytes || !sigBytes || sigBytes.length !== 64) return sigErr;
  let obj: unknown;
  try { obj = JSON.parse(new TextDecoder().decode(jsonBytes)); } catch { return sigErr; }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return sigErr;
  const rec = obj as Record<string, unknown>;
  if (typeof rec.issued_at !== 'string' || typeof rec.expires_at !== 'string' || typeof rec.plan !== 'string') return sigErr;
  const issuedMs = parseIsoUtcMs(rec.issued_at);
  const expiresMs = parseIsoUtcMs(rec.expires_at);
  if (issuedMs === null || expiresMs === null || expiresMs <= issuedMs || expiresMs - issuedMs > LICENSE_GRACE_DAYS * 86_400_000) {
    return { ok: false, code: 'invalid_amount', message: MSG_MOCK_INVALID_DATES };
  }
  return { ok: true, license: { key, issued_at: rec.issued_at, expires_at: rec.expires_at, plan: rec.plan, signature: sigPart } };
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

  async addCustomer(input: NewCustomer): Promise<Result<Customer>> {
    const name = input.name.trim();
    if (name === '') return err('invalid_amount', 'Customer name is required');
    if ([...name].length > 80) return err('invalid_amount', 'Customer name too long');
    const digits = (input.phone ?? '').replace(/[^0-9]/g, '');
    if (digits !== '' && (digits.length < 10 || digits.length > 15)) return err('invalid_amount', 'Invalid phone');
    if (this.state.customers.length >= MAX_CUSTOMERS) return err('max_customers', 'Maximum customers reached (10000)');
    const customer: Customer = { id: uid('c'), name, phone: digits, creditBalancePaise: 0 };
    this.state.customers.push(customer);
    this.save();
    return ok(clone(customer));
  }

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
    const invById = new Map(this.state.invoices.map((i) => [i.id, i.invoiceNo]));
    return ok(clone(this.state.khata
      .filter((k) => k.customerId === customerId)
      .map((k) => {
        if (k.kind === 'payment') return k;
        const note = k.invoiceId && invById.has(k.invoiceId)
          ? `Invoice ${invById.get(k.invoiceId)}`
          : k.note;
        const { invoiceId, ...rest } = k;
        return { ...rest, note };
      })
    ));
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

  async checkout(input: CheckoutInput): Promise<Result<Invoice>> {
    const license = this.evaluateLicense(Date.now());
    if (license.result.status !== 'valid') {
      const code: PosApiErrorCode = license.result.status === 'missing'
        ? 'entitlement_required'
        : license.result.status === 'clock_rollback' ? 'clock_rollback' : 'license_expired';
      return err(code, license.result.message);
    }
    const discountPaise = input.discountPaise ?? 0;
    const roundOffPaise = input.roundOffPaise ?? 0;
    if (!Number.isSafeInteger(discountPaise)) return err('invalid_amount', 'discountPaise must be a safe integer (paise)');
    if (!Number.isSafeInteger(roundOffPaise)) return err('invalid_amount', 'roundOffPaise must be a safe integer (paise)');
    if (discountPaise < 0) return err('invalid_amount', 'discountPaise must not be negative');
    // b-03.1 D4: |roundOffPaise| < 100 (reject >= ₹1 round-off).
    if (Math.abs(roundOffPaise) > 99) return err('invalid_amount', 'Round-off must be an integer between -99 and 99 paise');
    if (input.paymentMode !== 'cash' && input.paymentMode !== 'upi' && input.paymentMode !== 'credit_khata')
      return err('invalid_payment_mode', 'Invalid payment mode');
    if (this.state.cart.length === 0) return err('empty_cart', 'Cart is empty');
    let customer: Customer | undefined;
    if (input.paymentMode === 'credit_khata') {
      if (!input.customerId) return err('customer_required', 'Customer is required for credit_khata');
      customer = this.state.customers.find((c) => c.id === input.customerId);
      if (!customer) return err('not_found', 'Customer not found');
    }
    const invoiceType: 'B2C' | 'B2B' = input.invoiceType === 'B2B' ? 'B2B' : 'B2C';
    let buyerGstin: string | null = null;
    if (invoiceType === 'B2B') {
      const gRes = validateGstinOptional(input.buyerGstin);
      if (!gRes.ok) return err('invalid_amount', gRes.message);
      buyerGstin = gRes.value;
      if (customer && buyerGstin && !customer.gstin) {
        customer.gstin = buyerGstin;
      }
    }
    let subtotalPaise = 0; let gstPaise = 0;
    const b2bLines: Array<{ subtotalPaise: number; gstRateBps: number }> = [];
    for (const item of this.state.cart) {
      const product = this.state.products.find((p) => p.id === item.productId);
      if (!product) return err('not_found', 'Product not found');
      if (!GST_RATES_BPS.includes(product.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
      const gross = lineGrossPaise(item);
      assertInvariant(Number.isFinite(gross) && gross >= 0, 'lineGrossPaise >= 0');
      subtotalPaise += gross;
      gstPaise += lineGstPaiseFor(gross, product.gstRateBps);
      b2bLines.push({ subtotalPaise: gross, gstRateBps: product.gstRateBps });
    }
    let cgstPaise = Math.floor(gstPaise / 2);
    let sgstPaise = gstPaise - cgstPaise;
    // Paired airlocks (b-03.1 B5): reject instead of clamping to zero.
    if (discountPaise > subtotalPaise) return err('invalid_amount', 'discountPaise exceeds subtotal');
    if (input.roundOffMode !== undefined && !['customer', 'shop', 'off'].includes(input.roundOffMode)) {
      return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
    }
    const resolvedMode: RoundOffMode = input.roundOffMode ?? (input.roundOffPaise !== undefined ? 'off' : (this.state.storeSettings.roundOffMode ?? 'customer'));
    let netBeforeRound = subtotalPaise - discountPaise;
    let effectiveRoundOffPaise = 0;
    let totalPaise = 0;
    if (invoiceType === 'B2B') {
      const b2bRes = computeB2bExclusiveTotals(b2bLines, discountPaise, resolvedMode !== 'off');
      if (!b2bRes.ok) return err('invalid_amount', b2bRes.message);
      gstPaise = b2bRes.value.gstPaise;
      cgstPaise = b2bRes.value.cgstPaise;
      sgstPaise = b2bRes.value.sgstPaise;
      netBeforeRound = b2bRes.value.taxablePaise + gstPaise;
      const rem = ((netBeforeRound % 100) + 100) % 100;
      effectiveRoundOffPaise = resolvedMode === 'customer' ? (rem === 0 ? 0 : -rem) : resolvedMode === 'shop' ? (rem === 0 ? 0 : 100 - rem) : roundOffPaise;
      totalPaise = netBeforeRound + effectiveRoundOffPaise;
    } else {
      const rem = ((netBeforeRound % 100) + 100) % 100;
      effectiveRoundOffPaise = resolvedMode === 'customer' ? (rem === 0 ? 0 : -rem) : resolvedMode === 'shop' ? (rem === 0 ? 0 : 100 - rem) : roundOffPaise;
      if (netBeforeRound + effectiveRoundOffPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
      // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
      totalPaise = netBeforeRound + effectiveRoundOffPaise;
    }
    if (totalPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
    // Internal post-calculation asserts (never boundary errors).
    assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
    assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
    // Sequence exhaustion must be checked BEFORE any stock/batch mutation so a
    // failed checkout leaves quantities and invoice count untouched (§4.1 atomicity).
    const effectivePrefix = normalizeStoredInvoicePrefix(this.state.storeSettings.invoicePrefix);
    const fyKey = fyScopeKeyFromUtcMs(Date.now());
    const next = (this.state.invoiceSequences[fyKey] ?? 0) + 1;
    if (next > MAX_INVOICE_SEQ_PER_FY) {
      return err('invoice_sequence_exhausted', 'Invoice sequence exhausted for fiscal year');
    }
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
        const prod = this.state.products.find((p) => p.id === item.productId);
        const resolved = prod
          ? resolveBatchPricing({ mrpPaise: batch.mrpPaise ?? null, sellingPricePaise: batch.sellingPricePaise ?? null }, { mrpPaise: prod.mrpPaise, pricePaise: prod.unitPricePaise })
          : { sellingPricePaise: item.unitPricePaise, mrpPaise: item.unitPricePaise };
        (batch as unknown as { qtyRemaining: number }).qtyRemaining -= remaining;
        segments.push({ ...clone(item), unitPricePaise: resolved.sellingPricePaise, qty: remaining, batchId: batch.id, costPricePaise: batch.costPricePaise });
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
          const prod = this.state.products.find((p) => p.id === item.productId);
          const resolved = prod
            ? resolveBatchPricing({ mrpPaise: batch.mrpPaise ?? null, sellingPricePaise: batch.sellingPricePaise ?? null }, { mrpPaise: prod.mrpPaise, pricePaise: prod.unitPricePaise })
            : { sellingPricePaise: item.unitPricePaise, mrpPaise: item.unitPricePaise };
          (batch as unknown as { qtyRemaining: number }).qtyRemaining -= take;
          segments.push({ ...clone(item), unitPricePaise: resolved.sellingPricePaise, qty: take, batchId: batch.id, costPricePaise: batch.costPricePaise });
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
    this.state.invoiceSequences[fyKey] = next;
    const invoiceNo = formatInvoiceNo(effectivePrefix, fyKey, next);
    const invoice: Invoice = {
      id: uid('inv'), invoiceNo, items: invoiceItems, subtotalPaise, gstPaise, cgstPaise, sgstPaise,
      totalPaise, roundOffPaise: effectiveRoundOffPaise, discountPaise, paymentMode: input.paymentMode,
      invoiceType,
      ...(buyerGstin ? { buyerGstin } : {}),
      ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
    };
    this.state.invoices.push(invoice);
    while (this.state.invoices.length > MAX_INVOICES) this.state.invoices.shift();
    if (input.paymentMode === 'credit_khata' && customer) {
      customer.creditBalancePaise += totalPaise;
      this.state.khata.push({ id: uid('k'), customerId: customer.id, amountPaise: totalPaise, kind: 'charge', note: `Invoice ${invoice.invoiceNo}`, invoiceId: invoice.id, createdAt: invoice.createdAt });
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

  async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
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
    if (input.roundOffMode !== undefined && !['customer','shop','off'].includes(input.roundOffMode)) {
      return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
    }
    const rawMaxHeld = input.maxHeldBills !== undefined ? input.maxHeldBills : input.max_held_bills;
    if (rawMaxHeld !== undefined && (!Number.isInteger(rawMaxHeld) || rawMaxHeld < 1 || rawMaxHeld > 10)) {
      return err('invalid_amount', 'maxHeldBills must be an integer between 1 and 10');
    }
    const nextMaxHeld = rawMaxHeld !== undefined ? rawMaxHeld : (cur.maxHeldBills ?? cur.max_held_bills ?? 3);
    const nextHardware = input.clearPrinter ? { printerType: 'none' as const, printerName: '', printerAddress: '', paperWidth: 58 as const, autoPrint: false } : { ...cur.hardware, ...(input.hardware ?? {}) };
    let nextInvoicePrefix = cur.invoicePrefix;
    if (input.invoicePrefix !== undefined) {
      const n = parseInvoicePrefix(input.invoicePrefix);
      if (n === null) return err('invalid_amount', 'Invoice prefix must be 1-5 uppercase letters or digits');
      nextInvoicePrefix = n;
    }
    const next: StoreSettings = {
      id: cur.id,
      shopName: input.shopName !== undefined ? input.shopName : cur.shopName,
      invoicePrefix: nextInvoicePrefix,
      upiId: nullable(input.upiId, cur.upiId),
      phone: nullable(input.phone, cur.phone),
      address: nullable(input.address, cur.address),
      gstin: nullable(input.gstin, cur.gstin),
      updatedAt: new Date().toISOString(),
      hardware: nextHardware,
      roundOffMode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
      round_off_mode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
      maxHeldBills: nextMaxHeld,
      max_held_bills: nextMaxHeld,
      googleEmail: input.clearGoogleAccount ? null : nullable(input.googleEmail, cur.googleEmail ?? null),
      googleRefreshToken: input.clearGoogleAccount ? null : nullable(input.googleRefreshToken, cur.googleRefreshToken ?? null),
      googleClientId: input.clearGoogleAccount ? null : nullable(input.googleClientId, cur.googleClientId ?? null),
      lastDriveBackupAt: cur.lastDriveBackupAt ?? null,
      lastDriveBackupSizeBytes: cur.lastDriveBackupSizeBytes ?? null,
      shopLogoDataUrl: nullable(input.shopLogoDataUrl, cur.shopLogoDataUrl ?? null),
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
      return err('invalid_amount', 'image must be between 1 and 5242880 bytes');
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

  async updateBatch(input: UpdateProductBatchInput): Promise<Result<ProductBatch>> {
    const idx = this.state.batches.findIndex((b) => b.id === input.batchId);
    if (idx < 0) return err('not_found', 'Batch not found');
    if (input.costPricePaise !== undefined && (!Number.isSafeInteger(input.costPricePaise) || input.costPricePaise < 0)) {
      return err('invalid_amount', 'costPricePaise must be >= 0');
    }
    if (input.mrpPaise !== undefined && input.mrpPaise !== null && (!Number.isSafeInteger(input.mrpPaise) || input.mrpPaise < 0)) {
      return err('invalid_amount', 'mrpPaise must be >= 0');
    }
    if (input.sellingPricePaise !== undefined && input.sellingPricePaise !== null && (!Number.isSafeInteger(input.sellingPricePaise) || input.sellingPricePaise < 0)) {
      return err('invalid_amount', 'sellingPricePaise must be >= 0');
    }
    const existing = this.state.batches[idx];
    const updated: ProductBatch = {
      ...existing,
      costPricePaise: input.costPricePaise !== undefined ? input.costPricePaise : existing.costPricePaise,
      mrpPaise: input.mrpPaise !== undefined ? input.mrpPaise : (existing.mrpPaise ?? null),
      sellingPricePaise: input.sellingPricePaise !== undefined ? input.sellingPricePaise : (existing.sellingPricePaise ?? null),
      expiryDate: input.expiryDate !== undefined ? (input.expiryDate?.trim() || null) : existing.expiryDate,
    };
    this.state.batches[idx] = updated;
    this.save();
    return ok(clone(updated));
  }

  async catalogImportProducts(items: RawCatalogImportRow[]): Promise<Result<ImportResult>> {
    if (items.length > MAX_IMPORT_ROWS) return err('max_products', 'Maximum import rows reached (1000)');
    const batchRes = validateCatalogImportBatch(items);
    if (!batchRes.ok) {
      return ok({
        imported: 0,
        errors: [{ index: 0, valid: false, product: null, error: batchRes.message }],
      });
    }
    const existingBarcodes = new Set(
      this.state.products.map((p) => p.barcode?.trim().toLowerCase()).filter((b): b is string => !!b)
    );
    const dbErrors: ImportRowResult[] = [];
    batchRes.value.forEach((row, idx) => {
      if (row.barcode && existingBarcodes.has(row.barcode.trim().toLowerCase())) {
        dbErrors.push({ index: idx, valid: false, product: null, error: `Duplicate barcode already exists: ${row.barcode}` });
      }
    });
    if (dbErrors.length > 0) {
      return ok({ imported: 0, errors: dbErrors });
    }
    if (this.state.products.length + batchRes.value.length > MAX_PRODUCTS) {
      return err('max_products', 'Maximum products reached');
    }
    let seq = this.state.products.length + 1;
    for (const row of batchRes.value) {
      const sku = generateSku(row.name, seq++);
      const unit = (['pcs', 'kg', 'g', 'ltr'].includes(row.unit) ? row.unit : 'pcs') as Unit;
      const product: Product = {
        id: uid('p'),
        name: row.name,
        sku,
        unit,
        unitPricePaise: row.pricePaise,
        mrpPaise: row.mrpPaise,
        gstRateBps: row.gstRateBps as 0 | 500 | 1200 | 1800 | 2800,
        stockQty: 0,
        lowThreshold: 0,
        costPaise: 0,
        barcode: row.barcode,
        imagePath: null,
      };
      this.state.products.push(product);
    }
    this.save();
    return ok({ imported: batchRes.value.length, errors: [] });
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

  async listInvoices(): Promise<Result<Invoice[]>> { return ok(clone([...this.state.invoices].reverse())); }
  async getInvoice(id: string): Promise<Result<Invoice>> {
    const inv = this.state.invoices.find((i) => i.id === id);
    if (!inv) return err('not_found', 'Invoice not found');
    return ok(clone(inv));
  }
  private mockHash(s: string): string {
    let h1 = 0x811c9dc5; let h2 = 0x01000193;
    for (let i = 0; i < s.length; i++) { h1 = Math.imul(h1 ^ s.charCodeAt(i), 0x01000193) >>> 0; h2 = Math.imul(h2 + s.charCodeAt(i), 31) >>> 0; }
    return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`.repeat(4);
  }
  private mockB64Encode(s: string): string {
    const bytes = new TextEncoder().encode(s);
    let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin);
  }
  private mockB64Decode(s: string): string {
    const bin = atob(s); const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  private mockParseBackup(archivePath: string): { envelope: { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string }; state: MockState } | { error: string } {
    if (!archivePath || archivePath.trim() === '') return { error: 'backup archive path is empty' };
    let blob: string | undefined;
    if (archivePath.trim().startsWith('{')) blob = archivePath;
    else if (this.state.backupBlob && this.state.backupPath && (archivePath === this.state.backupPath || archivePath.endsWith('/' + (this.state.backupPath.split('/').pop() ?? '')) || this.state.backupPath.endsWith('/' + archivePath))) blob = this.state.backupBlob;
    if (!blob) return { error: 'backup magic mismatch' };
    try {
      const envelope = JSON.parse(blob) as { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string };
      if (envelope.magic !== 'HALKHATA_BACKUP_V1') return { error: 'backup magic mismatch' };
      const payload = this.mockB64Decode(envelope.sqlite_gzip_b64);
      if (this.mockHash(payload) !== envelope.sha256) return { error: 'backup SHA-256 mismatch' };
      return { envelope, state: normalizeState(JSON.parse(payload) as MockState) };
    } catch { return { error: 'backup magic mismatch' }; }
  }
  async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> {
    const payload = JSON.stringify(this.state);
    const created = new Date();
    const stamp = `${created.getFullYear()}${String(created.getMonth() + 1).padStart(2, '0')}${String(created.getDate()).padStart(2, '0')}-${String(created.getHours()).padStart(2, '0')}${String(created.getMinutes()).padStart(2, '0')}`;
    const fileName = `hal-khata-backup-${stamp}.halkhata.gz`;
    const dir = destDir && destDir.trim() !== '' ? destDir : 'backups';
    const path = `${dir}/${fileName}`;
    const envelope = { magic: 'HALKHATA_BACKUP_V1', schema_version: 5, shop_name: this.state.storeSettings.shopName, created_at: created.toISOString(), invoice_count: this.state.invoices.length, product_count: this.state.products.length, sha256: this.mockHash(payload), sqlite_gzip_b64: this.mockB64Encode(payload) };
    this.state.backupBlob = JSON.stringify(envelope); this.state.backupPath = path; this.save();
    assertInvariant(path.trim() !== '', 'backup path non-empty');
    return ok({ path, file_name: fileName, fileName, size_bytes: envelope.sqlite_gzip_b64.length, sizeBytes: envelope.sqlite_gzip_b64.length, sha256: envelope.sha256, created_at: created.toISOString(), createdAt: created.toISOString() });
  }
  async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> {
    const parsed = this.mockParseBackup(archivePath);
    if ('error' in parsed) return err('invalid_amount', parsed.error);
    return ok({ valid: true, magic_ok: true, magicOk: true, sha256_ok: true, sha256Ok: true, invoice_count: parsed.envelope.invoice_count, invoiceCount: parsed.envelope.invoice_count, product_count: parsed.envelope.product_count, productCount: parsed.envelope.product_count, shop_name: parsed.envelope.shop_name, shopName: parsed.envelope.shop_name });
  }
  async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> {
    const parsed = this.mockParseBackup(archivePath);
    if ('error' in parsed) return err('invalid_amount', parsed.error);
    const restored = parsed.state;
    restored.backupBlob = this.state.backupBlob; restored.backupPath = this.state.backupPath;
    if (!restored.googleBackups) restored.googleBackups = this.state.googleBackups ?? [];
    this.state = restored; this.save();
    assertInvariant(this.state.products.length >= 0, 'restored state loaded');
    return ok({ restored: true, invoice_count: restored.invoices.length, invoiceCount: restored.invoices.length, product_count: restored.products.length, productCount: restored.products.length, settings_restored: true, settingsRestored: true });
  }
  private csvEsc(v: string): string { return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }
  private rupees(paise: number): string { const sign = paise < 0 ? '-' : ''; const a = Math.abs(paise); return `${sign}${Math.floor(a / 100)}.${String(a % 100).padStart(2, '0')}`; }
  async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(yearMonth)) return err('invalid_amount', 'year_month must be YYYY-MM');
    const gstin = this.state.storeSettings.gstin ?? '';
    const rows = this.state.invoices.filter((i) => i.createdAt.slice(0, 7) === yearMonth);
    const lines = ['Invoice No,Date,Customer,GSTIN,Taxable Value,CGST,SGST,Total'];
    for (const inv of rows) {
      const cust = inv.customerId ? this.state.customers.find((c) => c.id === inv.customerId)?.name ?? '' : '';
      lines.push([inv.invoiceNo, inv.createdAt, this.csvEsc(cust), gstin, this.rupees(inv.subtotalPaise - inv.gstPaise), this.rupees(inv.cgstPaise), this.rupees(inv.sgstPaise), this.rupees(inv.totalPaise)].join(','));
    }
    lines.push(''); lines.push('GST Slab,Taxable Value,CGST,SGST,Total GST');
    for (const bps of GST_RATES_BPS) {
      let taxable = 0; let gst = 0;
      for (const inv of rows) for (const item of inv.items) {
        const prod = this.state.products.find((pp) => pp.id === item.productId);
        if (!prod || prod.gstRateBps !== bps) continue;
        const gross = lineGrossPaise(item); const g = lineGstPaiseFor(gross, bps);
        taxable += gross - g; gst += g;
      }
      const cgst = Math.floor(gst / 2);
      lines.push([`${bps / 100}%`, this.rupees(taxable), this.rupees(cgst), this.rupees(gst - cgst), this.rupees(gst)].join(','));
    }
    const csv = lines.join('\n');
    this.state.lastReportCsv = csv; this.save();
    const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
    const fileName = `gst-report-${yearMonth}.csv`;
    return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: rows.length, recordCount: rows.length });
  }
  async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> {
    if (customerId && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
    const entries = this.state.khata.filter((k) => !customerId || k.customerId === customerId);
    const lines = ['Date,Customer,Phone,Type,Reference,Debit,Credit,Running Balance'];
    const balances = new Map<string, number>();
    for (const e of entries) {
      const cust = this.state.customers.find((c) => c.id === e.customerId);
      const bal = (balances.get(e.customerId) ?? 0) + (e.kind === 'payment' ? -e.amountPaise : e.amountPaise);
      balances.set(e.customerId, bal);
      lines.push([e.createdAt, this.csvEsc(cust?.name ?? ''), cust?.phone ?? '', e.kind, this.csvEsc(e.note), e.kind === 'payment' ? '0.00' : this.rupees(e.amountPaise), e.kind === 'payment' ? this.rupees(e.amountPaise) : '0.00', this.rupees(bal)].join(','));
    }
    this.state.lastReportCsv = lines.join('\n'); this.save();
    const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
    const fileName = customerId ? `khata-statement-${customerId}.csv` : 'khata-statement.csv';
    return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: entries.length, recordCount: entries.length });
  }
  async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
    if (!clientId || clientId.trim() === '') return err('invalid_amount', 'Google Drive Client ID not configured');
    this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: clientId };
    this.save();
    const s = this.state.storeSettings;
    return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
  }
  async googleDriveCompleteCode(code: string, clientId?: string, _codeVerifier?: string, _redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
    if (!code || code.trim() === '') return err('invalid_amount', 'Google OAuth code is empty');
    const cid = clientId && clientId.trim() !== '' ? clientId : (this.state.storeSettings.googleClientId ?? '');
    if (!cid) return err('invalid_amount', 'Google Drive Client ID not configured');
    this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: cid };
    this.save();
    const s = this.state.storeSettings;
    return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
  }
  async googleDriveDisconnect(): Promise<Result<void>> {
    this.state.storeSettings = { ...this.state.storeSettings, googleEmail: null, googleRefreshToken: null, googleClientId: null };
    this.save(); return ok(undefined as void);
  }
  async googleDriveBackupNow(_cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> {
    if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
    const blob = this.state.backupBlob ?? JSON.stringify(this.state);
    const now = new Date().toISOString();
    const fid = `mock-drive-${Date.now()}`; const fname = `hal-khata-backup-${now.slice(0, 10)}.halkhata.gz`;
    const info: GoogleDriveBackupInfo = { file_id: fid, fileId: fid, file_name: fname, fileName: fname, size_bytes: blob.length, sizeBytes: blob.length, created_at: now, createdAt: now };
    this.state.googleBackups = [...(this.state.googleBackups ?? []), info].slice(-5);
    this.state.storeSettings = { ...this.state.storeSettings, lastDriveBackupAt: now, lastDriveBackupSizeBytes: blob.length };
    this.save();
    return ok(clone(info));
  }
  async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { return ok(clone(this.state.googleBackups ?? [])); }
  async googleDriveRestore(fileId: string, _cacheDir?: string): Promise<Result<RestoreResult>> {
    if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
    if (!fileId || fileId.trim() === '') return err('invalid_amount', 'Google Drive file id is empty');
    return ok({ restored: true, invoice_count: this.state.invoices.length, invoiceCount: this.state.invoices.length, product_count: this.state.products.length, productCount: this.state.products.length, settings_restored: true, settingsRestored: true });
  }
  async getInsightsSummary(): Promise<Result<InsightsReport>> {
    const ins = await this.listInsights();
    const items = ins.ok ? ins.value : [];
    const expected = this.state.invoices.reduce((s, i) => s + i.subtotalPaise, 0);
    const collected = this.state.invoices.reduce((s, i) => s + i.totalPaise, 0);
    const discount = this.state.invoices.reduce((s, i) => s + i.discountPaise, 0);
    const grossMargin = items.reduce((s, i) => s + i.grossMarginPaise, 0);
    const discountRateBps = expected > 0 ? Math.round((discount * 10000) / expected) : 0;
    return ok({ items, expected_revenue_paise: expected, expectedRevenuePaise: expected, collected_revenue_paise: collected, collectedRevenuePaise: collected, total_discount_paise: discount, totalDiscountPaise: discount, discount_rate_bps: discountRateBps, discountRateBps, net_margin_after_discount_paise: grossMargin - discount, netMarginAfterDiscountPaise: grossMargin - discount });
  }
  private b11AllocSum(poId: string): number {
    return (this.state.supplierPaymentAllocations ?? []).filter((a) => a.poId === poId).reduce((acc, a) => acc + a.amountPaise, 0);
  }
  private b11DerivedPo(po: PurchaseOrder): PurchaseOrder {
    return { ...clone(po), creditDays: po.creditDays ?? null, dueDate: po.dueDate ?? null, openBalancePaise: po.totalPaise - this.b11AllocSum(po.id) };
  }
  private b11OpenPos(supplierId: string): OpenPoRef[] {
    return (this.state.purchaseOrders ?? []).filter((p) => p.supplierId === supplierId).map((p) => ({
      poId: p.id, openBalancePaise: p.totalPaise - this.b11AllocSum(p.id), dueDate: p.dueDate ?? null, createdAt: p.createdAt,
    }));
  }
  private b11CheckCap(poId: string): { code: PosApiErrorCode; message: string } | null {
    const count = (this.state.supplierPaymentAllocations ?? []).filter((a) => a.poId === poId).length;
    return count >= MAX_ALLOCATIONS_PER_PO ? { code: 'invalid_amount', message: 'Too many allocations for purchase order' } : null;
  }
  private b11Plan(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Result<SupplierSettlementLine[]> {
    const openPos = this.b11OpenPos(supplierId);
    if (allocations) {
      if (allocations.length > MAX_DRAWER_ITEMS) return err('invalid_amount', 'Too many allocation lines');
      const seen = new Set<string>();
      for (const a of allocations) {
        if (seen.has(a.poId)) return err('invalid_amount', 'Duplicate purchase order in allocations');
        seen.add(a.poId);
      }
      const sum = allocations.reduce((acc, a) => acc + a.amountPaise, 0);
      if (!Number.isSafeInteger(sum) || sum !== amountPaise) return err('invalid_amount', 'Allocations must sum to amount_paise');
      const lines: SupplierSettlementLine[] = [];
      for (const a of allocations) {
        if (!Number.isSafeInteger(a.amountPaise) || a.amountPaise <= 0) return err('invalid_amount', 'Allocation amount must be greater than 0');
        const po = openPos.find((p) => p.poId === a.poId);
        if (!po) {
          const exists = (this.state.purchaseOrders ?? []).some((p) => p.id === a.poId);
          return exists ? err('not_found', 'Purchase order not found for supplier') : err('not_found', 'Purchase order not found');
        }
        if (a.amountPaise > po.openBalancePaise) return err('insufficient_dues', 'Allocation exceeds purchase order open balance');
        const cap = this.b11CheckCap(a.poId);
        if (cap) return err(cap.code, cap.message);
        lines.push({ poId: po.poId, openBalancePaise: po.openBalancePaise, allocatePaise: a.amountPaise, dueDate: po.dueDate, createdAt: po.createdAt });
      }
      return ok(lines);
    }
    const planned = planFifoAllocations(openPos, amountPaise);
    if (!planned.ok) {
      if (planned.error === 'insufficient_dues') return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
      return err('invalid_amount', planned.error);
    }
    for (const l of planned.lines) {
      const cap = this.b11CheckCap(l.poId);
      if (cap) return err(cap.code, cap.message);
    }
    return ok(planned.lines.map((l) => ({ poId: l.poId, openBalancePaise: l.openBalancePaise, allocatePaise: l.allocatePaise, dueDate: l.dueDate, createdAt: l.createdAt })));
  }
  private b11ApplyPayment(supplierId: string, amountPaise: number, note: string, allocations?: SupplierPaymentAllocationInput[]): Result<SupplierPaymentVoucher> {
    const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
    if (!s) return err('not_found', 'Supplier not found');
    const planned = this.b11Plan(supplierId, amountPaise, allocations);
    if (!planned.ok) return planned;
    if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
    const previousDuePaise = s.creditBalancePaise;
    const now = new Date().toISOString();
    s.creditBalancePaise -= amountPaise;
    s.updatedAt = now;
    const entry: SupplierDuesEntry = { id: uid('sd'), supplierId, amountPaise, kind: 'payment', note: note ?? '', createdAt: now };
    this.state.supplierDues = [...(this.state.supplierDues ?? []), entry];
    const rows: SupplierPaymentAllocation[] = planned.value.map((l) => ({ id: uid('alloc'), khataEntryId: entry.id, poId: l.poId, debitNoteId: null, amountPaise: l.allocatePaise, createdAt: now }));
    this.state.supplierPaymentAllocations = [...(this.state.supplierPaymentAllocations ?? []), ...rows];
    this.save();
    return ok({
      entry: clone(entry), supplierName: s.name, previousDuePaise, paidTodayPaise: amountPaise,
      remainingDuePaise: previousDuePaise - amountPaise,
      allocatedBillNos: planned.value.map((l) => l.poId), allocations: clone(rows), createdAt: now,
    });
  }
  async listSuppliers(): Promise<Result<Supplier[]>> {
    const rows = [...(this.state.suppliers ?? [])]
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
      .slice(0, MAX_SUPPLIERS_LISTED);
    return ok(clone(rows));
  }
  async addSupplier(input: NewSupplier): Promise<Result<Supplier>> {
    if (!input.name || input.name.trim() === '') return err('invalid_amount', 'Supplier name is required');
    const creditDays = input.creditDays ?? 0;
    if (!Number.isInteger(creditDays) || creditDays < 0 || creditDays > MAX_CREDIT_DAYS) return err('invalid_amount', 'credit_days must be between 0 and 365');
    const openingDuePaise = input.openingDuePaise ?? 0;
    if (!Number.isSafeInteger(openingDuePaise) || openingDuePaise < 0) return err('invalid_amount', 'opening_due_paise must be >= 0');
    const now = new Date().toISOString();
    const supplier: Supplier = {
      id: uid('sup'), name: input.name.trim(), phone: input.phone ?? null, gstin: input.gstin ?? null,
      creditBalancePaise: openingDuePaise, creditDays, updatedAt: now, deviceId: 'mock-device',
    };
    this.state.suppliers = [...(this.state.suppliers ?? []), supplier];
    if (openingDuePaise > 0) {
      const entry: SupplierDuesEntry = {
        id: uid('sde'), supplierId: supplier.id, amountPaise: openingDuePaise,
        kind: 'charge', note: 'Opening balance', createdAt: now,
      };
      this.state.supplierDues = [...(this.state.supplierDues ?? []), entry];
    }
    this.save();
    return ok(clone(supplier));
  }
  async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> {
    if (!(this.state.suppliers ?? []).some((s) => s.id === supplierId)) return err('not_found', 'Supplier not found');
    return ok(clone((this.state.supplierDues ?? []).filter((d) => d.supplierId === supplierId)));
  }
  async recordSupplierPayment(supplierId: string, amountPaise: number, note = ''): Promise<Result<SupplierDuesEntry>> {
    if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amountPaise must be a positive safe integer');
    const v = this.b11ApplyPayment(supplierId, amountPaise, note ?? '', undefined);
    return v.ok ? ok(clone(v.value.entry)) : v;
  }
  async previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>> {
    if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amount_paise must be greater than 0');
    const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
    if (!s) return err('not_found', 'Supplier not found');
    const planned = this.b11Plan(supplierId, amountPaise, allocations);
    if (!planned.ok) return planned;
    if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
    return ok({
      supplierId, previousDuePaise: s.creditBalancePaise, paidTodayPaise: amountPaise,
      remainingDuePaise: s.creditBalancePaise - amountPaise,
      lines: planned.value, allocatedBillNos: planned.value.map((l) => l.poId),
    });
  }
  async recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>> {
    if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amount_paise must be greater than 0');
    return this.b11ApplyPayment(supplierId, amountPaise, note ?? '', allocations);
  }
  async getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>> {
    const today = new Date().toISOString().slice(0, 10);
    const suppliers = [...(this.state.suppliers ?? [])]
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
      .slice(0, MAX_SUPPLIERS_LISTED);
    const allRefs: OpenPoRef[] = (this.state.purchaseOrders ?? []).map((p) => ({ poId: p.id, openBalancePaise: p.totalPaise - this.b11AllocSum(p.id), dueDate: p.dueDate ?? null, createdAt: p.createdAt }));
    const total = bucketOverduePos(allRefs, today);
    let totalPayablesDuePaise = 0;
    const summaries: SupplierCreditSummary[] = [];
    for (const s of suppliers) {
      const sum = bucketOverduePos(this.b11OpenPos(s.id), today);
      const duePaise = Math.max(0, s.creditBalancePaise, sum.payablesDuePaise);
      totalPayablesDuePaise += duePaise;
      if (duePaise <= 0) continue;
      summaries.push({ supplierId: s.id, name: s.name, payablesDuePaise: duePaise, overdueOver90Paise: sum.overdueOver90Paise, dueDateMissingPoCount: sum.dueDateMissingPoCount });
    }
    return ok({
      payablesDuePaise: totalPayablesDuePaise, overdueOver90Paise: total.overdueOver90Paise,
      dueDateMissingPoCount: total.dueDateMissingPoCount, overdueBuckets: total.overdueBuckets, suppliers: summaries,
    });
  }
  private mockCanonicalPayloadHash(obj: unknown): string {
    const sortKeys = (v: unknown): unknown => {
      if (Array.isArray(v)) return v.map(sortKeys);
      if (v && typeof v === 'object') {
        const out: Record<string, unknown> = {};
        for (const k of Object.keys(v as Record<string, unknown>).sort()) out[k] = sortKeys((v as Record<string, unknown>)[k]);
        return out;
      }
      return v;
    };
    return this.mockHash(JSON.stringify(sortKeys(obj)));
  }
  async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> {
    if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
    const key = input.idempotencyKey ?? null;
    if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
    if (input.creditDays !== undefined && (!Number.isInteger(input.creditDays) || input.creditDays < 0 || input.creditDays > MAX_CREDIT_DAYS)) return err('invalid_amount', 'credit_days must be between 0 and 365');
    const isCashPo = input.supplierId === null || input.supplierId === undefined || input.supplierId === '';
    const supplier = isCashPo ? null : (this.state.suppliers ?? []).find((s) => s.id === input.supplierId) ?? null;
    if (!isCashPo && !supplier) return err('not_found', 'Supplier not found');
    if (isCashPo && (input.creditDays ?? 0) > 0) return err('invalid_amount', 'Cash PO (no supplier) must have credit_days = 0');
    const resolvedCreditDays = supplier ? (input.creditDays ?? supplier.creditDays ?? 0) : 0;
    if (!Number.isInteger(resolvedCreditDays) || resolvedCreditDays < 0 || resolvedCreditDays > MAX_CREDIT_DAYS) return err('invalid_amount', 'credit_days must be between 0 and 365');
    const payloadHash = this.mockCanonicalPayloadHash({ supplierId: supplier?.id ?? null, items: input.items, creditDays: resolvedCreditDays });
    if (key !== null) {
      const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'purchase_order' && k.key === key);
      if (existingKey) {
        if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
        const po = (this.state.purchaseOrders ?? []).find((p) => p.id === existingKey.referenceId);
        if (po) return ok(this.b11DerivedPo(po));
      }
    }
    let subtotalPaise = 0; let gstPaise = 0;
    const computedLines: Array<{ it: NewPurchaseOrderItem; sellableQty: number; effectiveCost: number; lineSub: number; lineGst: number }> = [];
    for (const it of input.items) {
      const prod = this.state.products.find((p) => p.id === it.productId);
      if (!prod) return err('not_found', 'Product not found');
      if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
      if (it.batchId && !this.state.batches.some((b) => b.id === it.batchId && b.productId === it.productId)) return err('not_found', 'Batch not found');
      const hasB2b = it.caseQty !== undefined && it.caseQty !== null || it.packSize !== undefined && it.packSize !== null || it.discountBps !== undefined && it.discountBps !== null || it.freeQty !== undefined && it.freeQty !== null;
      if (hasB2b) {
        const res = computePoLine({
          caseQty: it.caseQty ?? null,
          packSize: it.packSize ?? 1,
          qty: it.qty,
          freeQty: it.freeQty ?? 0,
          costPaise: it.costPricePaise,
          discountBps: it.discountBps ?? 0,
          gstRateBps: it.gstRateBps,
        });
        if (!res.ok) return err('invalid_amount', res.message);
        if (!Number.isFinite(res.value.sellableQty) || res.value.sellableQty <= 0 || res.value.sellableQty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(res.value.sellableQty))) return err('invalid_qty', 'Invalid sellable qty');
        subtotalPaise += res.value.paidSubtotalPaise;
        gstPaise += res.value.gstPaise;
        computedLines.push({ it, sellableQty: res.value.sellableQty, effectiveCost: res.value.effectiveUnitCostPaise, lineSub: res.value.paidSubtotalPaise, lineGst: res.value.gstPaise });
      } else {
        if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
        if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
        const lineSub = Math.round(it.qty * it.costPricePaise);
        const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
        subtotalPaise += lineSub; gstPaise += lineGst;
        computedLines.push({ it, sellableQty: it.qty, effectiveCost: it.costPricePaise, lineSub, lineGst });
      }
    }
    const pendingBatchCounts = new Map<string, number>();
    for (const cl of computedLines) {
      const prod = this.state.products.find((p) => p.id === cl.it.productId)!;
      if (!cl.it.batchId) {
        const cur = pendingBatchCounts.get(prod.id) ?? this.state.batches.filter((x) => x.productId === prod.id).length;
        if (cur >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
        pendingBatchCounts.set(prod.id, cur + 1);
      }
    }
    const totalPaise = subtotalPaise + gstPaise;
    const now = new Date().toISOString();
    const po: PurchaseOrder = {
      id: uid('po'), supplierId: supplier ? supplier.id : null, subtotalPaise, gstPaise, totalPaise,
      creditDays: resolvedCreditDays, dueDate: supplier ? computeDueDate(now, resolvedCreditDays) : null,
      openBalancePaise: supplier ? totalPaise : 0,
      idempotencyKey: key, createdAt: now,
    };
    for (const cl of computedLines) {
      const prod = this.state.products.find((p) => p.id === cl.it.productId)!;
      prod.stockQty += cl.sellableQty;
      if (cl.it.batchId) {
        const b = this.state.batches.find((x) => x.id === cl.it.batchId)!;
        (b as unknown as { qtyRemaining: number }).qtyRemaining += cl.sellableQty;
        (b as unknown as { qtyReceived: number }).qtyReceived += cl.sellableQty;
      } else {
        const count = this.state.batches.filter((x) => x.productId === prod.id).length;
        this.state.batches.push({
          id: uid('b'), productId: prod.id, batchCode: generateBatchCode(prod.sku, count + 1),
          costPricePaise: cl.effectiveCost, mrpPaise: null, sellingPricePaise: null, purchaseOrderId: po.id,
          qtyReceived: cl.sellableQty, qtyRemaining: cl.sellableQty, expiryDate: null, createdAt: now,
        });
      }
    }
    if (supplier) {
      supplier.creditBalancePaise += totalPaise;
      supplier.updatedAt = now;
      this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'charge', note: `PO ${po.id}`, createdAt: now }];
    }
    this.state.purchaseOrders = [...(this.state.purchaseOrders ?? []), po];
    if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'purchase_order', key, payloadHash, referenceId: po.id }];
    this.save();
    return ok(clone(po));
  }
  async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> {
    return ok((this.state.purchaseOrders ?? []).map((p) => this.b11DerivedPo(p)));
  }
  async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> {
    if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
    const key = input.idempotencyKey ?? null;
    if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
    const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, purchaseOrderId: input.purchaseOrderId ?? null, items: input.items });
    if (key !== null) {
      const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'debit_note' && k.key === key);
      if (existingKey) {
        if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
        const dn = (this.state.debitNotes ?? []).find((d) => d.id === existingKey.referenceId);
        if (dn) return ok(clone(dn));
      }
    }
    const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
    if (!supplier) return err('not_found', 'Supplier not found');
    if (input.purchaseOrderId) {
      const linkedPo = (this.state.purchaseOrders ?? []).find((p) => p.id === input.purchaseOrderId);
      if (linkedPo && linkedPo.supplierId === null) return err('invalid_amount', 'Cannot create debit note on a cash purchase order (no supplier)');
      if (!linkedPo || linkedPo.supplierId !== input.supplierId) return err('not_found', 'Purchase order not found for supplier');
    }
    let subtotalPaise = 0; let gstPaise = 0;
    for (const it of input.items) {
      const prod = this.state.products.find((p) => p.id === it.productId);
      if (!prod) return err('not_found', 'Product not found');
      if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
      if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
      if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
      const b = this.state.batches.find((x) => x.id === it.batchId && x.productId === it.productId);
      if (!b) return err('not_found', 'Batch not found');
      if (b.purchaseOrderId) {
        const bpo = (this.state.purchaseOrders ?? []).find((p) => p.id === b.purchaseOrderId);
        if (bpo && bpo.supplierId === null) return err('invalid_amount', 'Cannot return batch from a cash purchase order');
      }
      if (it.qty > b.qtyRemaining) return err('insufficient_stock', 'Return qty exceeds batch qtyRemaining');
      const subRes = computeDebitNoteReturnPaise(it.qty, it.costPricePaise);
      if (!subRes.ok) return err('invalid_amount', subRes.message);
      const lineSub = subRes.value;
      const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
      subtotalPaise += lineSub; gstPaise += lineGst;
    }
    const totalPaise = subtotalPaise + gstPaise;
    let dnLines: SupplierSettlementLine[] = [];
    if (totalPaise > 0) {
      if (input.purchaseOrderId) {
        const open = this.b11OpenPos(input.supplierId).find((p) => p.poId === input.purchaseOrderId)!;
        if (totalPaise > open.openBalancePaise) return err('insufficient_dues', 'Debit note exceeds purchase order open balance');
        const cap = this.b11CheckCap(open.poId);
        if (cap) return err(cap.code, cap.message);
        dnLines = [{ poId: open.poId, openBalancePaise: open.openBalancePaise, allocatePaise: totalPaise, dueDate: open.dueDate, createdAt: open.createdAt }];
      } else {
        const planned = this.b11Plan(input.supplierId, totalPaise, undefined);
        if (!planned.ok) return planned.error.code === 'insufficient_dues' ? err('insufficient_dues', 'Debit note exceeds supplier outstanding dues') : planned;
        dnLines = planned.value;
      }
    }
    const now = new Date().toISOString();
    const dn: DebitNote = { id: uid('dn'), supplierId: supplier.id, purchaseOrderId: input.purchaseOrderId ?? null, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
    for (const it of input.items) {
      const prod = this.state.products.find((p) => p.id === it.productId)!;
      const b = this.state.batches.find((x) => x.id === it.batchId)!;
      prod.stockQty -= it.qty; (b as unknown as { qtyRemaining: number }).qtyRemaining -= it.qty;
    }
    supplier.creditBalancePaise -= totalPaise; supplier.updatedAt = now;
    const dnEntry: SupplierDuesEntry = { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'payment', note: `DN ${dn.id}`, createdAt: now };
    this.state.supplierDues = [...(this.state.supplierDues ?? []), dnEntry];
    if (totalPaise > 0) {
      this.state.supplierPaymentAllocations = [...(this.state.supplierPaymentAllocations ?? []), ...dnLines.map((l) => ({ id: uid('alloc'), khataEntryId: dnEntry.id, poId: l.poId, debitNoteId: dn.id, amountPaise: l.allocatePaise, createdAt: now }))];
    }
    this.state.debitNotes = [...(this.state.debitNotes ?? []), dn];
    if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'debit_note', key, payloadHash, referenceId: dn.id }];
    this.save();
    return ok(clone(dn));
  }
  async listDebitNotes(): Promise<Result<DebitNote[]>> {
    return ok(clone(this.state.debitNotes ?? []));
  }

  // --- b-10 license key / lease (mock parity with Rust semantics) ---
  private evaluateLicense(nowMs: number): { result: LicenseCheckResult; changed: boolean } {
    if (!this.state.licenseKey) {
      return { result: { status: 'missing', errorCode: ENTITLEMENT_REQUIRED, message: MSG_MOCK_ENTITLEMENT_REQUIRED }, changed: false };
    }
    const parsed = parseMockLicenseKey(this.state.licenseKey);
    if (!parsed.ok) {
      return { result: { status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED }, changed: false };
    }
    const license = parsed.license;
    const lease = this.state.lease && this.state.lease.license_key === license.key ? this.state.lease : undefined;
    if (lease) {
      const lastSeenMs = parseIsoUtcMs(lease.last_seen);
      if (lastSeenMs !== null && nowMs < lastSeenMs) {
        return { result: { status: 'clock_rollback', errorCode: CLOCK_ROLLBACK, message: MSG_MOCK_CLOCK_ROLLBACK }, changed: false };
      }
    }
    const expiresStr = lease?.expires_at ?? license.expires_at;
    const expiresMs = parseIsoUtcMs(expiresStr) ?? parseIsoUtcMs(license.expires_at);
    if (expiresMs === null || nowMs >= expiresMs) {
      return { result: { status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED }, changed: false };
    }
    const nowIso = toIsoSecUtc(nowMs);
    const changed = !lease || lease.last_seen !== nowIso || lease.expires_at !== license.expires_at;
    const nextLease: Lease = { license_key: license.key, last_seen: nowIso, expires_at: license.expires_at };
    this.state.license = license;
    this.state.lease = nextLease;
    if (changed) this.save();
    return { result: { status: 'valid', message: MSG_MOCK_LICENSE_VALID }, changed };
  }

  async licenseCheck(): Promise<Result<LicenseCheckResult>> {
    const { result } = this.evaluateLicense(Date.now());
    return ok(clone(result));
  }

  async licenseVerify(key: string): Promise<Result<LicenseCheckResult>> {
    const parsed = parseMockLicenseKey(key);
    if (!parsed.ok) return err(parsed.code, parsed.message);
    const license = parsed.license;
    const nowMs = Date.now();
    const expiresMs = parseIsoUtcMs(license.expires_at) ?? 0;
    if (nowMs >= expiresMs) {
      return ok({ status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED });
    }
    const existing = this.state.lease;
    if (existing && existing.license_key === license.key) {
      const lastSeenMs = parseIsoUtcMs(existing.last_seen);
      if (lastSeenMs !== null && nowMs < lastSeenMs) {
        return ok({ status: 'clock_rollback', errorCode: CLOCK_ROLLBACK, message: MSG_MOCK_CLOCK_ROLLBACK });
      }
    }
    this.state.licenseKey = license.key;
    this.state.license = license;
    this.state.lease = {
      license_key: license.key,
      last_seen: toIsoSecUtc(nowMs),
      expires_at: license.expires_at,
    };
    this.save();
    return ok({ status: 'valid', message: MSG_MOCK_LICENSE_VALID });
  }

  async licenseLease(input: LeaseInput): Promise<Result<Lease>> {
    if (!this.state.licenseKey || this.state.licenseKey !== input.license_key) {
      return err('entitlement_required', MSG_MOCK_ENTITLEMENT_REQUIRED);
    }
    const parsed = parseMockLicenseKey(this.state.licenseKey);
    if (!parsed.ok) return err(parsed.code, parsed.message);
    const license = parsed.license;
    const nowMs = Date.now();
    const existing = this.state.lease;
    if (existing && existing.license_key === input.license_key) {
      const lastSeenMs = parseIsoUtcMs(existing.last_seen);
      if (lastSeenMs !== null && nowMs < lastSeenMs) {
        return err('clock_rollback', MSG_MOCK_CLOCK_ROLLBACK);
      }
    }
    const expiresMs = parseIsoUtcMs(license.expires_at) ?? 0;
    if (nowMs >= expiresMs) return err('license_expired', MSG_MOCK_LICENSE_EXPIRED);
    const next: Lease = {
      license_key: input.license_key,
      last_seen: toIsoSecUtc(nowMs),
      expires_at: license.expires_at,
    };
    this.state.license = license;
    this.state.lease = next;
    this.save();
    return ok(clone(next));
  }

  async licenseRefresh(key: string): Promise<Result<LicenseCheckResult>> {
    return this.licenseVerify(key);
  }
}
