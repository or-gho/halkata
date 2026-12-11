import { invoke } from '@tauri-apps/api/core';

export type Unit = 'pcs' | 'kg' | 'g' | 'ltr';

export type Result<T, E = PosApiError> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export type PosApiErrorCode =
  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  | 'not_found' | 'empty_cart' | 'customer_required'
  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented';

export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }

export interface Product {
  id: string; name: string; sku: string; unit: Unit;
  unitPricePaise: number; mrpPaise: number; gstRateBps: 0|500|1200|1800|2800;
  stockQty: number; lowThreshold: number; costPaise: number;
}
export interface CartItem { productId: string; qty: number; unitPricePaise: number; }
export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; }
export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
export interface Invoice {
  id: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
  totalPaise: number; roundOffPaise: number; discountPaise: number;
  paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
}
export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }

export const MAX_HELD_BILLS = 3;
export const MAX_CART_ITEMS = 200;
export const MAX_PRODUCTS = 10000;
export const MAX_INVOICES = 1000;
export const GST_RATES_BPS: readonly number[] = [0, 500, 1200, 1800, 2800];

export function lineGrossPaise(item: CartItem): number {
  return Math.round(item.unitPricePaise * item.qty);
}
export function lineGstPaiseFor(grossPaise: number, gstRateBps: number): number {
  return Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps));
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
  addToCart(productId: string, qty: number): Promise<Result<CartItem[]>>;
  updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>>;
  removeCartItem(productId: string): Promise<Result<CartItem[]>>;
  clearCart(): Promise<Result<void>>;
  listHeldBills(): Promise<Result<HeldBill[]>>;
  holdBill(label: string, customerId?: string): Promise<Result<HeldBill>>;
  recallHeldBill(id: string): Promise<Result<HeldBill>>;
  deleteHeldBill(id: string): Promise<Result<void>>;
  checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>>;
  listInsights(): Promise<Result<StockInsight[]>>;
}

type PosResult<T> = Result<T>;

export class TauriPosApi implements PosApi {
  constructor(private readonly invokeCommand: typeof invoke = invoke) {}

  listProducts(): Promise<Result<Product[]>> { return this.invokeCommand<PosResult<Product[]>>('product_list', {}); }
  addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { return this.invokeCommand<PosResult<Product>>('product_add', { p }); }
  updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { return this.invokeCommand<PosResult<Product>>('product_update', { id, patch }); }
  getProduct(id: string): Promise<Result<Product | null>> { return this.invokeCommand<PosResult<Product | null>>('product_get', { id }); }
  stockIn(productId: string, qty: number): Promise<Result<Product>> { return this.invokeCommand<PosResult<Product>>('stock_in', { productId, qty }); }
  listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
  recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
  listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
  listCart(): Promise<Result<CartItem[]>> { return this.invokeCommand<PosResult<CartItem[]>>('cart_list', {}); }
  addToCart(productId: string, qty: number): Promise<Result<CartItem[]>> { return this.invokeCommand<PosResult<CartItem[]>>('cart_add', { productId, qty }); }
  updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { return this.invokeCommand<PosResult<CartItem[]>>('cart_update', { productId, qty }); }
  removeCartItem(productId: string): Promise<Result<CartItem[]>> { return this.invokeCommand<PosResult<CartItem[]>>('cart_remove', { productId }); }
  clearCart(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('cart_clear', {}); }
  listHeldBills(): Promise<Result<HeldBill[]>> { return this.invokeCommand<PosResult<HeldBill[]>>('held_bill_list', {}); }
  holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { return this.invokeCommand<PosResult<HeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); }
  recallHeldBill(id: string): Promise<Result<HeldBill>> { return this.invokeCommand<PosResult<HeldBill>>('held_bill_recall', { id }); }
  deleteHeldBill(id: string): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('held_bill_delete', { id }); }
  checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>> { return this.invokeCommand<PosResult<Invoice>>('checkout', { input }); }
  listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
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
}

function uid(prefix: string): string {
  const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
  return `${prefix}-${rand}`;
}

function seedState(): MockState {
  const P = (n: number, name: string, sku: string, unit: Unit, price: number, mrp: number,
    gst: Product['gstRateBps'], stock: number, low: number, cost: number): Product =>
    ({ id: `p-${n}`, name, sku, unit, unitPricePaise: price, mrpPaise: mrp, gstRateBps: gst, stockQty: stock, lowThreshold: low, costPaise: cost });
  const products: Product[] = [
    P(1, 'Aashirvaad Atta 10kg', 'SKU-001', 'pcs', 48500, 52000, 0, 40, 10, 42000),
    P(2, 'Tata Salt 1kg', 'SKU-002', 'pcs', 2800, 3000, 0, 120, 20, 2400),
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
  return { products, customers, khata, cart: [], heldBills: [], invoices: [] };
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

export class MockPosApi implements PosApi {
  private state: MockState;
  constructor() { this.state = this.load(); }
  private load(): MockState {
    const raw = storageGet(STORAGE_KEY);
    if (raw) {
      try { return JSON.parse(raw) as MockState; } catch { /* reseed */ }
    }
    const seeded = seedState();
    storageSet(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
  private save(): void { storageSet(STORAGE_KEY, JSON.stringify(this.state)); }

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
    const product: Product = { ...clone(p), id: uid('p') };
    this.state.products.push(product); this.save();
    return ok(clone(product));
  }

  async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> {
    const idx = this.state.products.findIndex((x) => x.id === id);
    if (idx < 0) return err('not_found', 'Product not found');
    const paiseErr = validatePaiseFields([['unitPricePaise', patch.unitPricePaise], ['mrpPaise', patch.mrpPaise], ['costPaise', patch.costPaise]]);
    if (paiseErr) return err(paiseErr.code, paiseErr.message);
    const merged: Product = { ...this.state.products[idx], ...patch, id };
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
    p.stockQty += qty; this.save();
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

  async addToCart(productId: string, qty: number): Promise<Result<CartItem[]>> {
    const p = this.state.products.find((x) => x.id === productId);
    if (!p) return err('not_found', 'Product not found');
    const qErr = validateQty(qty, p.unit);
    if (qErr) return err(qErr.code, qErr.message);
    const existing = this.state.cart.find((i) => i.productId === productId);
    if (!existing && this.state.cart.length >= MAX_CART_ITEMS) return err('max_cart_items', 'Cart is full (max 200 distinct lines)');
    if (existing) { existing.qty += qty; existing.unitPricePaise = p.unitPricePaise; }
    else this.state.cart.push({ productId, qty, unitPricePaise: p.unitPricePaise });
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
    const totalPaise = Math.max(0, subtotalPaise - discountPaise + roundOffPaise);
    // Internal post-calculation asserts (never boundary errors).
    assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
    assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
    for (const item of this.state.cart) {
      const product = this.state.products.find((p) => p.id === item.productId);
      if (product) product.stockQty -= item.qty;
    }
    const invoice: Invoice = {
      id: uid('inv'), items: clone(this.state.cart), subtotalPaise, gstPaise, cgstPaise, sgstPaise,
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
}
