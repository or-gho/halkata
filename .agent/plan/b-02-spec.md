# b-02 Spec — Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi

Batch ID: b-02 | Status: AWAITING_GOLDFISH | Depends on: b-01 (locked PosApi contract)
Scout digest: .agent/plan/b-02-scout.md

---

## 1. Context, Scope Fence & Local References

**Target Box:** `apps/pos/src-tauri` (Rust Tauri backend) + `apps/pos/src/services/posApi.ts` (TauriPosApi delegation only).

**Locked contract (must not drift):** `apps/pos/src/services/posApi.ts` interfaces
`Product, CartItem, HeldBill, Invoice, Customer, KhataEntry, StockInsight,
Result<T, PosApiError>` and the `PosApi` interface (19 methods), `PosApiErrorCode`,
`MAX_HELD_BILLS=3`, `MAX_CART_ITEMS=200`, `MAX_PRODUCTS=10000`, `MAX_INVOICES=1000`,
`GST_RATES_BPS=[0,500,1200,1800,2800]`, `lineGrossPaise`, `lineGstPaiseFor`.
Only `TauriPosApi` stub methods are replaced — each delegates to a `#[tauri::command]`
via `@tauri-apps/api/core` `invoke()`. UI components never import `@tauri-apps/api`.

**justfile recipes:** `check` (tsc --noEmit + cargo check), `test-e2e` (VITE_POS_MODE=mock playwright test),
`verify` (check + test-e2e + cargo test in src-tauri).

**Local references:** `.agent/plan/b-02-scout.md`, `.agent/plan/INDEX.md`,
`.agent/skill/pos-ui-astryx/SKILL.md` (out of scope), `apps/pos/AGENTS.md` (Astryx UI,
out of scope). No Scout model configured in AGENTS.md → digest gathered directly.

**Allowed dependencies to add:** `sqlx` (SQLite runtime + migrations), `uuid` (v4), `rust_decimal`
(exact money math). Keep `serde`, `tauri`, `tauri-plugin-log`, `tauri-build`.
Frontend: add `@tauri-apps/api/core` only inside `TauriPosApi`.

**Forbidden scope (deferred to b-03+):** Camera barcode scanner, Bluetooth thermal printer,
WhatsApp sharing, Google OAuth/Drive upload, Ed25519 licensing. No raw file-copy backup.

---

## 2. Locked Decisions & Invariants Table

| ID | Decision | Rationale | Enforced In |
|----|----------|-----------|-------------|
| ID-01 | Zero UI/Contract Drift: posApi.ts interfaces unchanged | Parity with b-01; UI never imports Tauri API | posApi.ts (TauriPosApi only) |
| ID-02 | TauriPosApi delegates each method to `#[tauri::command]` via `invoke()` with command names matching 1:1; struct args wrapped `{ p }` / `{ input }` | Bridge UI↔Rust backend (Tauri v2) | TauriPosApi + lib.rs commands |
| ID-03 | SQLite + sqlx; migrations live in `apps/pos/src-tauri/migrations/` | Persistence layer | Cargo.toml, migrations/ |
| ID-04 | `foreign_keys(true)` via `SqliteConnectOptions` on **every** pooled connection; `journal_mode=WAL` applied/asserted only for file-backed DBs (in-memory `:memory:` pools skip WAL — journal stays `memory`; capped at `max_connections(1)`) | Integrity + concurrency; WAL panics on `:memory:` if asserted | init_db / connection open |
| ID-05 | UUID v4 string PKs + `updated_at` / `device_id` metadata on core tables | Multi-device sync readiness | Schema migrations |
| ID-06 | `stock_ledger` append-only: purchase, sale, return, adjustment, wastage | Auditable stock history | Schema + code (no DELETE) |
| ID-07 | All money as INTEGER paise (i64); rust_decimal / exact integer arithmetic; b-01 formulas | Exact GST/paise parity | Rust handlers + tests |
| ID-08 | Mirror b-01 boundary validations; all PosApiErrorCode values; roundOffPaise signed; qty f64; enums snake_case IPC | Consistent error surface | Rust handlers + IPC |
| ID-09 | Oversell allowed; advance payment allowed; `daysLeft: Option<f64>` (None when velocity=0.0, clamp Some(0.0) when stockQty<=0.0) | b-01 behavior parity | checkout / listInsights |
| ID-10 | Checkout wrapped in ONE atomic sqlx transaction: read cart lines server-side, compute totals server-side, charge_khata only for CreditKhata | Atomicity + correct credit semantics | checkout command |
| ID-11 | `backup_database(state: &DbState, dest_path)` via SQLite `VACUUM INTO` (never raw file copy); typed error if invalid dest; integrity verified in cargo test | Safe backups + testable without Tauri runtime | backup fn + tests |
| ID-12 | Thin-wrapper pattern: core async fns take `&DbState`; `#[tauri::command]` delegates | cargo test can exercise every handler directly | lib.rs commands |
| ID-13 | Verification gate: `just verify` must pass (tests + check + test-e2e) | Quality gate | justfile / CI |
| ID-14 | Non-goals: camera scanner, Bluetooth printer, WhatsApp, Google OAuth/Drive, Ed25519 licensing | Deferred to b-03+ | — |

---

## 3. Signatures & Concrete Usage Examples

### 3.1 TypeScript contract (locked, verbatim reference — do not edit)
`Result<T, E> = { ok: true, value: T } | { ok: false, error: E }`
`PosApiErrorCode = 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode' | 'not_found' | 'empty_cart' | 'customer_required' | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented'`
`PosApiError = { readonly code: PosApiErrorCode; readonly message: string }`
`Product { id, name, sku, unit, unitPricePaise, mrpPaise, gstRateBps, stockQty, lowThreshold, costPaise }`
`CartItem { productId, qty, unitPricePaise }`
`HeldBill { id, label, items: CartItem[], createdAt, customerId? }`
`Customer { id, name, phone, creditBalancePaise }`
`KhataEntry { id, customerId, amountPaise, kind: 'charge'|'payment', note, createdAt }`
`Invoice { id, items, subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, roundOffPaise, discountPaise, paymentMode, customerId?, createdAt }`
`StockInsight { productId, revenuePaise, grossMarginPaise, daysLeft: number|null, lastSoldAt? }`
`PosApi` interface: **19 methods** (listProducts, addProduct, updateProduct, getProduct, stockIn,
listCustomers, recordPayment, listKhata, listCart, addToCart, updateCartItem, removeCartItem,
clearCart, listHeldBills, holdBill, recallHeldBill, deleteHeldBill, checkout, listInsights).
`lineGrossPaise(item) = Math.round(unitPricePaise * qty)`
`lineGstPaiseFor(grossPaise, gstRateBps) = Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps))`

### 3.2 TauriPosApi (TS) — delegate via invoke(), command names match Rust 1:1
```ts
import { invoke } from '@tauri-apps/api/core'
// struct args wrapped to match exact Rust parameter names:
return invoke<PosResult<Product>>('product_add', { p }).then(...)
return invoke<PosResult<Invoice>>('checkout', { input }).then(...)
// primitive camelCase args bind automatically to Rust snake_case params in Tauri v2:
return invoke<PosResult<Product[]>>('product_list', {}).then(...)
return invoke<PosResult<Product>>('stock_in', { productId, qty }).then(...)
return invoke<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note }).then(...)
return invoke<PosResult<CartItem[]>>('cart_add', { productId, qty }).then(...)
return invoke<PosResult<HeldBill>>('held_bill_hold', { label, customerId }).then(...)
```
UI components call `getPosApi()` only; never `invoke` directly. Command names:
`product_list, product_add, product_update, product_get, stock_in, customer_list,
payment_record, khata_list, cart_list, cart_add, cart_update, cart_remove, cart_clear,
held_bill_list, held_bill_hold, held_bill_recall, held_bill_delete, checkout, insights_list.`

### 3.3 Rust public contract (lib.rs / commands)
```rust
use serde::{Deserialize, Serialize};
use sqlx::SqlitePool;
use std::path::PathBuf;

pub struct DbState {
    pub pool: SqlitePool,
    pub db_path: PathBuf,
}

pub const MAX_MIGRATION_VERSION: i64 = 1;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PosResult<T> {
    pub ok: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub value: Option<T>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub error: Option<PosApiError>,
}
```
`PosResult<T>` serializes directly to `{"ok": true, "value": T}` or
`{"ok": false, "error": {"code": PosApiErrorCode, "message": String}}`. Each command returns
`Result<PosResult<T>, String>`; successful command execution carries the `PosResult<T>` envelope,
so TauriPosApi resolves `Result<T, PosApiError>` without application-level JS exceptions.

All IPC structs (`Product, NewProduct, ProductPatch, CartItem, HeldBill, Customer, KhataEntry,
Invoice, CheckoutInput, StockInsight, PosApiError`) carry `#[serde(rename_all = "camelCase")]`.
All IPC **enums** (`PosApiErrorCode, PaymentMode, Unit, KhataKind`) carry
`#[serde(rename_all = "snake_case")]` so variants serialize identically to TypeScript
(`"credit_khata"`, `"invalid_qty"`, `"pcs"`, `"charge"`, etc.).

**Exact IPC schemas (locked, B3):**

```rust
pub enum PosApiErrorCode {  // snake_case wire values
    InvalidQty,        // "invalid_qty"
    InvalidAmount,     // "invalid_amount"
    InvalidGstRate,    // "invalid_gst_rate"
    InvalidPaymentMode,// "invalid_payment_mode"
    NotFound,          // "not_found"
    EmptyCart,         // "empty_cart"
    CustomerRequired,  // "customer_required"
    MaxCartItems,      // "max_cart_items"
    MaxHeldBills,      // "max_held_bills"
    MaxProducts,       // "max_products"
    NotImplemented,    // "not_implemented"
}
pub enum Unit { Pcs, Kg, G, Ltr }              // "pcs" | "kg" | "g" | "ltr"
pub enum PaymentMode { Cash, Upi, CreditKhata } // "cash" | "upi" | "credit_khata"
pub enum KhataKind { Charge, Payment }          // "charge" | "payment"

#[serde(rename_all = "camelCase")]
pub struct NewProduct {           // addProduct arg `p` (all required)
    pub name: String, pub sku: String, pub unit: Unit,
    pub unit_price_paise: i64, pub mrp_paise: i64, pub gst_rate_bps: i64,
    pub stock_qty: f64, pub low_threshold: f64, pub cost_paise: i64,
}
#[serde(rename_all = "camelCase", default)] // updateProduct arg `patch` (all optional; absent = keep current)
pub struct ProductPatch {
    pub name: Option<String>, pub sku: Option<String>, pub unit: Option<Unit>,
    pub unit_price_paise: Option<i64>, pub mrp_paise: Option<i64>, pub gst_rate_bps: Option<i64>,
    pub stock_qty: Option<f64>, pub low_threshold: Option<f64>, pub cost_paise: Option<i64>,
}
#[serde(rename_all = "camelCase")]
pub struct CheckoutInput {        // checkout arg `input`
    pub payment_mode: String,     // raw string, validated in core -> invalid_payment_mode (enum parse would reject at IPC layer)
    #[serde(default)] pub discount_paise: Option<i64>,  // default 0; <0 -> invalid_amount
    #[serde(default)] pub round_off_paise: Option<i64>, // default 0; signed, any sign accepted
    #[serde(default)] pub customer_id: Option<String>,  // required iff payment_mode == "credit_khata"
}
```

**Cart/HeldBill state transitions + FK pre-checks (locked, B2):**
- `cart_add` (product pre-check `not_found` before any write): new distinct line inserts `(product_id, qty, current unit_price_paise)`; **existing line increments** `qty += qty` and refreshes `unit_price_paise` to the product's current price. At 200 distinct lines a *new* line → `max_cart_items`; incrementing an *existing* line at cap is allowed.
- `cart_update`: product pre-check `not_found`, then cart-line existence `not_found`; **sets** (replaces) qty + refreshes price. `cart_remove`: missing line → `not_found`.
- `stock_in` / `payment_record`: entity pre-check (`not_found` for product/customer) **before** any ledger/stock/balance write — never surface a raw SQLite FK error.
- `checkout`: credit customer existence (`customer_required`/`not_found`) checked inside the tx **before any writes**; rollback leaves cart intact and writes no invoice/ledger rows. `cash`/`upi` ignore `customer_id` for charging.
- `holdBill`: empty cart → `empty_cart`; `customer_id: Some(_)` unknown → `not_found`; ≥3 held → `max_held_bills`. On success: held row inserted with a snapshot of cart items, then **all `cart_items` rows are DELETED (active cart cleared)** — atomically.
- `recallHeldBill`: missing id → `not_found`. On success, atomically: **DELETE all `cart_items`, INSERT the held bill's items (active cart is replaced, never merged), DELETE the held_bills row** (a recalled bill exists exactly once, in the cart).

```rust
pub async fn init_db(db_path: &Path) -> Result<DbState, String>      // opens SQLite (foreign_keys(true) per-connection; WAL only if file-backed), runs migrations
pub async fn run_migrations(pool: &SqlitePool) -> Result<(), String> // applies migrations/0001_init.sql
pub async fn backup_database(state: &DbState, dest_path: &str) -> Result<(), PosApiError> // VACUUM INTO

// ---- thin-wrapper pattern: core fn takes &DbState; #[tauri::command] delegates ----
// Tauri v2 async commands that inject State<'_> require a Result return type.
// Use AppHandle injection to retain the direct PosResult<T> envelope while still
// returning Result<PosResult<T>, String> from each command.
async fn product_list_core(state: &DbState) -> PosResult<Vec<Product>>
#[tauri::command]
async fn product_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Product>>, String> {
    let state = app.state::<DbState>();
    Ok(product_list_core(&state).await)
}
async fn product_add_core(state: &DbState, p: NewProduct) -> PosResult<Product>
#[tauri::command]
async fn product_add(app: tauri::AppHandle, p: NewProduct) -> Result<PosResult<Product>, String> {
    let state = app.state::<DbState>();
    Ok(product_add_core(&state, p).await)
}
async fn product_update_core(state: &DbState, id: String, patch: ProductPatch) -> PosResult<Product>
#[tauri::command]
async fn product_update(app: tauri::AppHandle, id: String, patch: ProductPatch) -> Result<PosResult<Product>, String> {
    let state = app.state::<DbState>();
    Ok(product_update_core(&state, id, patch).await)
}
async fn product_get_core(state: &DbState, id: String) -> PosResult<Option<Product>>
#[tauri::command]
async fn product_get(app: tauri::AppHandle, id: String) -> Result<PosResult<Option<Product>>, String> {
    let state = app.state::<DbState>();
    Ok(product_get_core(&state, id).await)
}
async fn stock_in_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Product>
#[tauri::command]
async fn stock_in(app: tauri::AppHandle, product_id: String, qty: f64) -> Result<PosResult<Product>, String> {
    let state = app.state::<DbState>();
    Ok(stock_in_core(&state, product_id, qty).await)
}
async fn customer_list_core(state: &DbState) -> PosResult<Vec<Customer>>
#[tauri::command]
async fn customer_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Customer>>, String> {
    let state = app.state::<DbState>();
    Ok(customer_list_core(&state).await)
}
async fn payment_record_core(state: &DbState, customer_id: String, amount_paise: i64, note: Option<String>) -> PosResult<KhataEntry>
#[tauri::command]
async fn payment_record(app: tauri::AppHandle, customer_id: String, amount_paise: i64, note: Option<String>) -> Result<PosResult<KhataEntry>, String> {
    let state = app.state::<DbState>();
    Ok(payment_record_core(&state, customer_id, amount_paise, note).await)
}
async fn khata_list_core(state: &DbState, customer_id: String) -> PosResult<Vec<KhataEntry>>
#[tauri::command]
async fn khata_list(app: tauri::AppHandle, customer_id: String) -> Result<PosResult<Vec<KhataEntry>>, String> {
    let state = app.state::<DbState>();
    Ok(khata_list_core(&state, customer_id).await)
}
async fn cart_list_core(state: &DbState) -> PosResult<Vec<CartItem>>
#[tauri::command]
async fn cart_list(app: tauri::AppHandle) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_list_core(&state).await)
}
async fn cart_add_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Vec<CartItem>>
#[tauri::command]
async fn cart_add(app: tauri::AppHandle, product_id: String, qty: f64) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_add_core(&state, product_id, qty).await)
}
async fn cart_update_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Vec<CartItem>>
#[tauri::command]
async fn cart_update(app: tauri::AppHandle, product_id: String, qty: f64) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_update_core(&state, product_id, qty).await)
}
async fn cart_remove_core(state: &DbState, product_id: String) -> PosResult<Vec<CartItem>>
#[tauri::command]
async fn cart_remove(app: tauri::AppHandle, product_id: String) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_remove_core(&state, product_id).await)
}
async fn cart_clear_core(state: &DbState) -> PosResult<()>
#[tauri::command]
async fn cart_clear(app: tauri::AppHandle) -> Result<PosResult<()>, String> {
    let state = app.state::<DbState>();
    Ok(cart_clear_core(&state).await)
}
async fn held_bill_list_core(state: &DbState) -> PosResult<Vec<HeldBill>>
#[tauri::command]
async fn held_bill_list(app: tauri::AppHandle) -> Result<PosResult<Vec<HeldBill>>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_list_core(&state).await)
}
async fn held_bill_hold_core(state: &DbState, label: String, customer_id: Option<String>) -> PosResult<HeldBill>
#[tauri::command]
async fn held_bill_hold(app: tauri::AppHandle, label: String, customer_id: Option<String>) -> Result<PosResult<HeldBill>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_hold_core(&state, label, customer_id).await)
}
async fn held_bill_recall_core(state: &DbState, id: String) -> PosResult<HeldBill>
#[tauri::command]
async fn held_bill_recall(app: tauri::AppHandle, id: String) -> Result<PosResult<HeldBill>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_recall_core(&state, id).await)
}
async fn held_bill_delete_core(state: &DbState, id: String) -> PosResult<()>
#[tauri::command]
async fn held_bill_delete(app: tauri::AppHandle, id: String) -> Result<PosResult<()>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_delete_core(&state, id).await)
}
async fn checkout_core(state: &DbState, input: CheckoutInput) -> PosResult<Invoice>
#[tauri::command]
async fn checkout(app: tauri::AppHandle, input: CheckoutInput) -> Result<PosResult<Invoice>, String> {
    let state = app.state::<DbState>();
    Ok(checkout_core(&state, input).await)
}
async fn insights_list_core(state: &DbState) -> PosResult<Vec<StockInsight>>
#[tauri::command]
async fn insights_list(app: tauri::AppHandle) -> Result<PosResult<Vec<StockInsight>>, String> {
    let state = app.state::<DbState>();
    Ok(insights_list_core(&state).await)
}
```

### 3.4 Concrete SQLite migration DDL — `apps/pos/src-tauri/migrations/0001_init.sql`
```sql
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  unit TEXT NOT NULL,
  unit_price_paise INTEGER NOT NULL,
  mrp_paise INTEGER NOT NULL,
  gst_rate_bps INTEGER NOT NULL,
  stock_qty REAL NOT NULL DEFAULT 0,
  low_threshold REAL NOT NULL DEFAULT 0,
  cost_paise INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS stock_ledger (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id),
  delta_qty REAL NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('purchase','sale','return','adjustment','wastage')),
  ref_id TEXT,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  credit_balance_paise INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS khata_ledger (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers(id),
  amount_paise INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('charge','payment')),
  note TEXT NOT NULL,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS invoices (
  id TEXT PRIMARY KEY,
  subtotal_paise INTEGER NOT NULL,
  gst_paise INTEGER NOT NULL,
  cgst_paise INTEGER NOT NULL,
  sgst_paise INTEGER NOT NULL,
  total_paise INTEGER NOT NULL,
  round_off_paise INTEGER NOT NULL,
  discount_paise INTEGER NOT NULL,
  payment_mode TEXT NOT NULL,
  customer_id TEXT REFERENCES customers(id),
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS invoice_items (
  id TEXT PRIMARY KEY,
  invoice_id TEXT NOT NULL REFERENCES invoices(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  qty REAL NOT NULL,
  unit_price_paise INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS cart_items (
  product_id TEXT PRIMARY KEY REFERENCES products(id),
  qty REAL NOT NULL,
  unit_price_paise INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS held_bills (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  items_json TEXT NOT NULL,
  customer_id TEXT REFERENCES customers(id),
  created_at TEXT NOT NULL
);
```

### 3.5 Concrete usage (checkout atomic transaction)
```rust
let mut tx = pool.begin().await?;
// 1. Read active lines from cart_items joined with products inside the tx.
let lines = sqlx::query_as(/* cart_items JOIN products */).fetch_all(&mut tx).await?;
if lines.is_empty() { tx.rollback().await?; return empty_cart error; }

// 2. Compute totals server-side using locked b-01 formulas.
let mut subtotal_paise: i64 = 0;
let mut gst_paise: i64 = 0;
for line in &lines {
    let gross = line_gross_paise(line);              // round(unit_price_paise * qty)
    let gst = line_gst_paise(gross, product.gst_rate_bps); // round(gross * bps / (10000 + bps))
    subtotal_paise += gross;
    gst_paise += gst;
    insert_invoice_item(&mut tx, invoice_id, line)?;
    insert_stock_ledger(&mut tx, line.product_id, -line.qty, 'sale', invoice_id, ...)?;
    decrement_stock_qty(&mut tx, line.product_id, line.qty)?;
}
let cgst_paise = (gst_paise as f64 / 2.0).floor() as i64;  // cgst = floor(gst/2)
let sgst_paise = gst_paise - cgst_paise;                   // sgst = gst - cgst
let total_paise = (subtotal_paise - input.discount_paise + input.round_off_paise).max(0); // total = max(0, subtotal - discount + roundOff)

// 3. Insert invoice with computed totals.

// 4. charge_khata ONLY when payment_mode == CreditKhata:
if input.payment_mode == PaymentMode::CreditKhata {
    insert_khata_ledger(&mut tx, customer_id, total_paise, 'charge', ...)?;
    increment_customer_credit(&mut tx, customer_id, total_paise)?;
}
// never on Cash or Upi even if customer_id is Some(_).

clear_cart(&mut tx)?;
tx.commit().await?;   // single atomic commit; any error → rollback
```

### 3.6 stock_ledger write rules
- `addProduct` with `stockQty > 0` records an `'adjustment'` entry (`delta_qty = +stockQty`).
- `stock_in` records a `'purchase'` entry (`delta_qty = +qty`) and updates `products.stock_qty`.
- `checkout` records a `'sale'` entry (`delta_qty = -qty`, `ref_id = invoice.id`) per line and decrements
  `products.stock_qty` inside the atomic transaction.

---

## 4. Paired Assertion Airlocks & Bounded Error Cases

**Internal seam asserts (programming errors, never for untrusted input):**
- `assert!(migration_version <= MAX_MIGRATION_VERSION)` post-migration
- `assert!(tx.in_transaction())` before checkout commit
- Paired pre/post: `assert!(foreign_keys_on)` after connect (via `SqliteConnectOptions::foreign_keys(true)`, every pooled connection); `assert!(journal_mode_wal)` only for file-backed DBs — in-memory (`:memory:`) pools skip WAL and assert journal == `memory` instead (B1)
- `MAX_MIGRATION_VERSION: i64 = 1` (const, Section 3)

**Bounded untrusted inputs → typed `Error PosApiErrorCode` (never assert):**

| Bound | Error code | Condition |
|-------|-----------|-----------|
| `max_cart_items` (200) | `max_cart_items` | cart would exceed 200 distinct lines |
| `max_held_bills` (3) | `max_held_bills` | held bills would exceed 3 |
| `max_products` (10000) | `max_products` | product catalog would exceed 10000 |
| qty <= 0 or !qty.is_finite() | `invalid_qty` | stock_in / cart_add / cart_update qty <= 0 or non-finite |
| qty.fract() != 0.0 when unit == "pcs" | `invalid_qty` | fractional qty for piece-unit product |
| amount <= 0 | `invalid_amount` | recordPayment amount_paise <= 0 (overpayment allowed → negative advance balance) |
| discountPaise < 0 | `invalid_amount` | checkout discount_paise < 0 |
| roundOffPaise | — | signed i64 (negative/zero/positive allowed) |
| unitPrice/mrp/cost < 0 or unitPrice > mrp | `invalid_amount` | addProduct/updateProduct price validation |
| gstRateBps not in {0,500,1200,1800,2800} | `invalid_gst_rate` | add/update product |
| paymentMode not in {cash,upi,credit_khata} | `invalid_payment_mode` | checkout |
| missing entity | `not_found` (except `getProduct`, which returns `Ok(null)`) | getCustomer/recall/delete held bill / holdBill missing customerId; `getProduct` missing → `Result<Product \| null>` with `value: null` (Option A, locked b-01 contract — getProduct is the sole nullable lookup; all other missing-entity paths return `not_found`) |
| empty cart at checkout | `empty_cart` | checkout with no cart items (read from cart_items inside tx); holdBill with empty cart |
| credit checkout without customer | `customer_required` | checkout paymentMode=credit_khata without customerId |

`MAX_INVOICES = 1000` clarification: SQLite retains full invoice history (never deletes real accounting
records). `MAX_INVOICES = 1000` applies **only** to MockPosApi's localStorage ring buffer, not to SQLite.

`daysLeft` (listInsights): `None` when trailing 30-day sales velocity is `0.0`; `Some(0.0)` when
`stockQty <= 0.0` (never negative); otherwise `stockQty / velocityPerDay`.

**backup_database:** validate `dest_path` (non-empty and not equal to `db_path`) and return a typed
error if invalid; then execute `sqlx::query("VACUUM INTO ?").bind(dest_path)`. No raw file copy,
no `assert!(backup_dest != source_path)`. Takes `state: &DbState` (Section 3.3) so cargo test can invoke it directly.

---

## 5. Sequential Atomic Execution Tasks

**Task 1: Lock contracts + verify (`just check`)**
- Add `sqlx`, `uuid`, `rust_decimal` to `apps/pos/src-tauri/Cargo.toml`.
- Keep `posApi.ts` interfaces untouched; replace `TauriPosApi` stubs with `invoke()` delegation using
  command names matching Rust `#[tauri::command]` names 1:1; wrap struct args `{ p }` / `{ input }`.
- Run `just check` → `tsc --noEmit` green + `cargo check` green.

**Task 2: Implement + airlocks + verify (`cargo check` + `cargo test`)**
- Create `apps/pos/src-tauri/migrations/0001_init.sql` with exact DDL (Section 3.4).
- `init_db()`: open SQLite, `PRAGMA foreign_keys = ON;`, `PRAGMA journal_mode = WAL;`, run migrations.
- Define `DbState`, `MAX_MIGRATION_VERSION`, `PosResult<T>`, camelCase structs + snake_case enums.
- Implement all 19 core async fns taking `&DbState`; each `#[tauri::command]` thin-wraps its core fn.
- `stock_in`/`cart_add`/`cart_update`: `qty: f64`, validate `is_finite() && > 0.0`, `fract()==0.0` for pcs.
- `checkout`: single atomic sqlx transaction (read cart lines inside tx; compute totals server-side;
  stock_ledger sale entries; khata_ledger charge **only** for CreditKhata; clear cart).
- `backup_database(state: &DbState, dest_path)`: validate dest_path, `VACUUM INTO ?`, never raw file copy.
- Run `cargo check`.

**Task 3: Verification suite (`just verify`)**
- Rust unit + integration tests against in-memory/temp SQLite:
  - migrations apply cleanly (PRAGMAs on, `MAX_MIGRATION_VERSION == 1`)
  - atomic rollback on checkout error (cart preserved, no partial invoice)
  - all `PosApiErrorCode` boundaries (max_* bounds, invalid qty/amount/gst/payment mode,
    not_found, empty_cart, customer_required; f64 qty validation; pcs fract rule)
  - integer GST/CGST/SGST parity: cgst = floor(gst/2), sgst = gst - cgst,
    total = max(0, subtotal - discount + roundOff); roundOffPaise signed
  - `list_insights` SQL analytics; `daysLeft` None when velocity=0.0, Some(0.0) when stockQty<=0.0
  - `VACUUM INTO` backup + restore integrity verified **against the bundled SQLite version** in cargo test;
    invalid dest_path returns typed error
  - every one of the 19 handlers invoked directly via core fns taking `&DbState` (no Tauri runtime)
- `just check`, `just test-e2e` (MockPosApi Playwright green), `just verify` all pass.
