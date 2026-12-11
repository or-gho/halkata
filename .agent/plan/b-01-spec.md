# b-01: Core POS & Inventory UI (MockPosApi + Meta Astryx UI) — SPEC

Ref: .agent/plan/b-01-scout.md

## 1. Context, Scope Fence & Local References
- Target box: apps/pos (Frontend React 19 + Meta Astryx UI; Tauri shell unchanged in b-01).
- Repo root AGENTS.md absent; apps/pos/AGENTS.md governs Astryx usage (no raw divs/hex/px; components/tokens first).
- Referenced Skills: `.agent/skill/pos-ui-astryx/SKILL.md` (POS Astryx UI rules, semantic tokens, 4 UX laws, verification gate).
- justfile recipes: `just check` (tsc --noEmit + cargo check), `just test-e2e` (VITE_POS_MODE=mock playwright test), `just verify` (check + test-e2e + cargo test).
- Allowed deps: react 19, @astryxdesign/core, @astryxdesign/theme-neutral, vite, typescript, playwright, oxlint, fast-check (dev, property-based tests). NO @stylexjs/stylex direct usage in app code. sqlx/rust_decimal NOT used in b-01.
- Forbidden: any .ts/.tsx/.rs/.toml edits outside this batch's scope beyond the frontend services + screens + tests described here; UI must never import @tauri-apps/api; no Tauri persistence in b-01; no auth/multi-store.
- Must pass `npm run build && npx astryx doctor --built dist` before delivery.

## 2. Locked Decisions & Invariants Table
| ID | Decision | Rationale | Enforced In |
|----|----------|-----------|-------------|
| D1 | Monetary values stored & passed as integer paise | Avoid float drift | PosApi types; receipt math |
| D2 | Unit: 'pcs'\|'kg'\|'g'\|'ltr'; qty rounded via Math.round(unitPricePaise * qty) | Clean math across units | posApi math helpers |
| D3 | unitPricePaise is the actual tax-inclusive selling price; mrpPaise is printed package MRP with unitPricePaise <= mrpPaise; gstRateBps in {0,500,1200,1800,2800} | Receipt preview accuracy | Invoice builder |
| D4 | VITE_POS_MODE=mock selects MockPosApi backed by localStorage; seeds 25 kirana/retail SKUs + 5 customers | Browser-only demo/test seam | posApi.ts factory |
| D5 | 4 screens (/bill, /inventory, /insights, /customers) | Phase 1 MVP | App router |
| D6 | Bounds: max_held_bills=3, max_cart_items=200, max_products=10000, max_invoices=1000 (FIFO eviction) | Capacity safety | posApi + UI |
| D7 | 390x844 primary viewport, 1280x800 responsive | Mobile-first | Playwright projects |

Exact integer-paise formulas (locked):
- lineGrossPaise = Math.round(item.unitPricePaise * item.qty)
- lineGstPaise = Math.round((lineGrossPaise * gstRateBps) / (10000 + gstRateBps))
- subtotalPaise = sum of lineGrossPaise across all cart lines (tax-inclusive gross subtotal).
- gstPaise = sum of lineGstPaise across all cart lines.
- cgstPaise = Math.floor(gstPaise / 2); sgstPaise = gstPaise - cgstPaise (cgstPaise + sgstPaise === gstPaise always).
- totalPaise = Math.max(0, subtotalPaise - discountPaise + roundOffPaise).

## 3. TypeScript Contract (apps/pos/src/services/posApi.ts) — immutable
Zero-dependency Result; no exceptions across the PosApi boundary.

```ts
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

export function getPosApi(): PosApi; // MockPosApi when VITE_POS_MODE=mock, else TauriPosApi

export class TauriPosApi implements PosApi {
  // Each method returns Promise.resolve({ ok: false, error: { code: 'not_implemented', message: 'Tauri backend wired in b-02' } });
}
```

Invoice construction (internal MockPosApi): computes lineGross/lineGst/subtotal/gst per formulas above; requires gstRateBps in allowed set. For credit_khata, requires customerId present and valid (returns `customer_required` or `not_found` otherwise); increments customer.creditBalancePaise += totalPaise and appends a 'charge' KhataEntry.

## 4. Seam Assertions vs. Bounded Error Cases
- Boundary (all return `{ ok: false, error }`; never throw). Before any internal math or assert, return `{ ok: false, error: { code: 'invalid_amount', message: '...' } }` whenever a paise input (`discountPaise`, `roundOffPaise`, `amountPaise`, `unitPricePaise`, `mrpPaise`, `costPaise`) is not a finite safe integer (`!Number.isSafeInteger(val)`).
  - `recordPayment`: `amountPaise <= 0` → `invalid_amount`; amounts above the current credit balance are allowed (negative balance represents customer advance credit).
  - `checkout`: `discountPaise < 0` → `invalid_amount`; `roundOffPaise` may be negative, zero, or positive if it is a safe integer.
  - `addProduct` / `updateProduct`: any of `unitPricePaise`, `mrpPaise`, or `costPaise < 0` → `invalid_amount`; resulting `unitPricePaise > mrpPaise` → `invalid_amount` (enforcing D3).
  - qty must be finite and > 0 (integer-only when unit === 'pcs'; fractional allowed for 'kg'|'g'|'ltr').
  - productId not found → `not_found`. Empty cart → `empty_cart`; in particular, `holdBill` on an empty cart returns `{ ok: false, error: { code: 'empty_cart', message: '...' } }`. Missing customerId for credit_khata → `customer_required`.
  - gstRateBps outside {0,500,1200,1800,2800} → 'invalid_gst_rate'. paymentMode invalid → 'invalid_payment_mode'.

  - Capacity overflows: addToCart (> 200 distinct lines) → 'max_cart_items'; holdBill (>= 3 held bills) → 'max_held_bills'; addProduct (>= 10000 products) → 'max_products'; checkout (>= 1000 invoices) → evict oldest invoice FIFO (no blocking).
- Internal post-calculation asserts (MockPosApi only, never boundary): cgstPaise + sgstPaise === gstPaise; totalPaise >= 0; lineGrossPaise >= 0.
- recallHeldBill(id) replaces active cart with recalled bill items and deletes that bill from heldBills (returns 'not_found' if missing).
- StockInsight.daysLeft: number | null; return null (UI renders "—") when trailing 30-day sales velocity is 0.
- checkout allows qty > stockQty (stockQty may go negative).

UI: components check res.ok exhaustively and render inline/toast feedback on !res.ok.

## 5. Sequential Atomic Tasks
- Task 1: Lock posApi.ts (interfaces + factory + types file) verbatim; run `just check`.
- Task 2: Implement MockPosApi (seed 25 SKUs + 5 customers; localStorage) + 4 Astryx screens + Verify (`just check`; `npm run build && npx astryx doctor --built dist`; NO direct stylex imports — components/tokens only).
  **4-Screen Layout Checklist:**
  - **App Shell & Nav:** Mobile bottom nav (390x844) and desktop sidebar (1280x800) across /bill, /inventory, /insights, /customers.
  - **/bill (Billing):** Search + simulated barcode scan button, cart list with +/-/remove steppers, Held Bills switcher (up to 3), **Sticky Bottom Checkout Bar** (running total + Checkout CTA), Checkout Bottom Sheet (Cash / UPI / Credit-Khata + discount & round-off), and 58mm Thermal Receipt Preview (with CGST/SGST breakdown).
  - **/inventory (Inventory):** Searchable catalog with OK/Low/Out Badges, Add/Edit Product Bottom Sheet, and Stock-In (Restock) Bottom Sheet.
  - **/insights (Insights):** Fast Movers (revenue & gross margin), Dead/Slow Stock (trapped shelf cash), Reorder Alerts (daysLeft or "—").
  - **/customers (Khata):** Customer list with credit balances and Record Payment Bottom Sheet.
- Task 3: Playwright E2E (checkout, held-bill switching, khata credit + partial repayment, restock/insights updates) on 390x844 + 1280x800. Run fast-check property-based tests for the integer-paise formulas inside Playwright's test runner; add fast-check to `apps/pos/package.json` devDependencies. `just verify` must execute these tests automatically via `playwright test`; no separate vitest setup or root justfile edits. Run `just verify`.
