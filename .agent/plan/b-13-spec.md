---
batch_id: "b-13"
status: "DONE"
rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
scout_digest: ".agent/plan/b-13-scout.md"
referenced_skills: [".agent/skill/b2b-batch-po-verify/SKILL.md", ".agent/skill/pos-ui-astryx/SKILL.md"]
verify_triage: "triggered:.agent/skill/b2b-batch-po-verify/SKILL.md"
term_bindings:
  lock: "freezing §3 interfaces, migration 0012 schema, and B2B tax-base math before Worker dispatch; not OS locks"
  sync: "parity between Rust/sqlx TauriPosApi and MockPosApi localStorage implementation on identical inputs"
  atomic: "one SQLite BEGIN IMMEDIATE transaction for PO+batch+ledger, debit-note+batch+due, JSON import, or checkout+stock writes"
  cache: "no caching layer introduced; MockPosApi reads localStorage through normalizeState"
  timeout: "no automatic infinite timers/polling; verification has 300s wall-clock cap halting VERIFIER_TIMEOUT"
  retry: "PO and debit-note writes honor optional idempotency_key (replay returns existing row, conflicting payload errors)"
  valid: "input passes §4 bounds, exact 15-char Indian GSTIN regex, non-negative integer paise, and FK checks; never informal approval"
assumptions:
  - "Highest existing migration is 0011 (MAX_MIGRATION_VERSION=11); migration 0012 bumps cap to 12 | check/fallback: cargo test b13_migration_0012 verifies cap=12, PRAGMA foreign_key_check clean, and preserves 0011 rows"
  - "SQLite allows rebuilding purchase_orders with PRAGMA foreign_keys = OFF outside txn before re-enabling after foreign_key_check | check/fallback: migration test inserts pre-0012 PO/item/allocation/debit-note rows, migrates, runs PRAGMA foreign_key_check"
  - "No Android camera/QR-print changes in b-13 (deferred to b-14) | check/fallback: forbidden_paths excludes Android Kotlin/manifest/barcode scanner plugin files"
  - "B2B tax-base order locked to Option A (GST-compliant): taxable = subtotal - discount (discount <= subtotal), GST computed on post-discount taxable | check/fallback: cargo test --lib b13_b2b_checkout literal oracle"
tasks:
  - id: T1_interface_lock
    mode: shared
    priority: primary
    depends_on: []
    allowed_paths: []
    forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/gen/android/**"]
    verify: "grep -q \"MAX_MIGRATION_VERSION: i64 = 12\" apps/pos/src-tauri/src/lib.rs && grep -q \"LICENSE_PUBLIC_KEY\" apps/pos/src-tauri/src/lib.rs"
  - id: T2_pure_rust
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src-tauri/src/b13_pure.rs"]
    forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/**", "apps/pos/tests/**"]
    verify: "just check"
  - id: T3_pure_ts
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src/services/b13Pure.ts"]
    forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  - id: T4_migration_0012
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql"]
    forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/src/**", "apps/pos/src/**", "apps/pos/tests/**"]
    verify: "bash -c 'grep -q \"foreign_key_check\" apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql && grep -q \"idx_product_batches_prod_code\" apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql'"
  - id: T5_impl_rust
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_pure_rust, T4_migration_0012]
    allowed_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs"]
    forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/src/b13_pure.rs", "apps/pos/src-tauri/migrations/**", "apps/pos/src/**", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos/src-tauri && cargo test --lib'"
  - id: T6_impl_posapi_ts
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T3_pure_ts]
    allowed_paths: ["apps/pos/src/services/posApi.ts"]
    forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/services/b13Pure.ts", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  - id: T7_impl_app
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T3_pure_ts, T6_impl_posapi_ts]
    allowed_paths: ["apps/pos/src/App.tsx"]
    forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/services/**", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit && npm run build && npx astryx doctor --built dist'"
  - id: T8_b13_tests
    mode: isolated
    priority: primary
    depends_on: [T5_impl_rust, T6_impl_posapi_ts, T7_impl_app]
    allowed_paths: ["apps/pos/tests/b13.spec.ts"]
    forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/**"]
    verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'"
  - id: TN_integration_seam
    mode: shared
    priority: primary
    depends_on: [T1_interface_lock, T2_pure_rust, T3_pure_ts, T4_migration_0012, T5_impl_rust, T6_impl_posapi_ts, T7_impl_app, T8_b13_tests]
    allowed_paths: []
    forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/**", "apps/pos/tests/**"]
    verify: "bash -c 'just check && cd apps/pos/src-tauri && cargo test --lib && cd .. && npm run build && npx astryx doctor --built dist && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'"
---

## 1. Context, Scope Fence & Fragility

**Target Module:** `apps/pos` full stack — migration `0012_b13_b2b_batches_po.sql`, Rust core (`src-tauri/src/lib.rs`, `src-tauri/src/escpos.rs`), TS API (`src/services/posApi.ts`), App UI (`src/App.tsx`), and Playwright/Cargo tests (`tests/b13.spec.ts`).

**Allowed Dependencies:**
- Rust: existing `sqlx` SQLite, `rust_decimal`, `serde`, `sha2`, `escpos.rs` (`58mm`/`80mm`). Zero new Cargo crates.
- TS/UI: existing React 19, Astryx core + themes (`pos-ui-astryx`), `qrcode` (already installed in `apps/pos/package.json` for batch QR).
- **Model Routing (per user):** Stage-0 scout ran on `nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b`; future build slices (after Goldfish + `@mimansa`) delegate via **OpenCode `tokenrouter/deepseek`**.

**Forbidden Scope (Hard Fence):**
- ❌ NO edits to `apps/web/**`.
- ❌ NO Android camera permissions, viewfinder UI, context-aware scan, or printable SKU QR sheet printing (deferred to **`b-14`**).
- ❌ NO breaking changes to existing `B2C` retail inclusive checkout math, `b-10` licensing (`LICENSE_PUBLIC_KEY` / `b-10` anti-steering), or `b-11` append-only `supplier_payment_allocations`.
- ❌ NO deletion of existing `product_batches` rows during migration `0012`.

**Part–Whole Fragility:**
- **Migration `0012` (`purchase_orders` nullable `supplier_id` rebuild) (invalidate):** if rebuild breaks FKs from `purchase_order_items` / `supplier_payment_allocations` / `debit_notes`, DB open fails — proven by real `:memory:` upgrade test from `0011` → `0012` with `PRAGMA foreign_key_check`.
- **B2B Exclusive Tax Math (invalidate):** wrong rounding, odd-paise split, or discount allocation produces illegal GST invoices — locked via Decision D1 + literal integer-paise oracles.
- **Per-Batch Pricing & Debit Note Return Conservation (invalidate):** returning more than `qty_remaining` or cross-batch leakage corrupts stock & payables — enforced atomically inside `BEGIN IMMEDIATE`.
- **Live UI Bugfixes (degradable):** layout/key/heading/close-button fixes do not affect persistence invariants.

**Resolved Product Decisions (locked verbatim):**
1. **B2B Tax-Base Order:** **Option A confirmed** (GST-compliant): `taxable = subtotal - discount` (reject `discount < 0 || discount > subtotal` with `invalid_amount`, **never clamp**), per-line proportional discount allocation (last-line remainder so sum equals invoice discount), `gst = round_half_away_from_zero(taxable * rate)`, odd-paise split `cgst = gst / 2; sgst = gst - cgst`, `total = taxable + gst + roundOff` (reusing existing `b-05`/`b-11` round-off rule; `0` when disabled).
2. **Buyer GSTIN on `B2B`:** Optional (blank allowed); trim + uppercase normalized and validated against exact Indian GSTIN regex `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$` when non-empty. Checkout fills `customers.gstin` **only when currently NULL** (never silently overwrites a non-null customer GSTIN).
3. **Simplified JSON Import defaults:** Schema `{ name, barcode, price, mrp, gst, unit }`; defaults `qty = 0` and `cost = 0` (catalog only — inserts **zero** `product_batches` rows). Atomic per-import transaction (0 partial rows if any row is invalid).

## 2. Locked Decisions & Proof Contract

| ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
|----|----------------------|-----------------|----------------------------|-------------|
| D1 | Checkout `B2C` / `B2B` toggle: default `B2C` preserves exact existing inclusive retail math (buyer GSTIN omitted). Flipping to `B2B` computes **exclusive** GST on post-discount taxable value (Option A): reject `discount < 0 \|\| discount > subtotal` (`invalid_amount`, never clamp), allocate invoice discount proportionally across lines (last-line remainder ensures `sum(line_disc) == discount`) for mixed GST slabs, round half-away-from-zero, odd-paise split `cgst = gst / 2; sgst = gst - cgst`, `total = taxable + gst + roundOff` (existing `b-05`/`b-11` round-off rule). Optional Buyer GSTIN trim+uppercased & validated against `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`; fills `customers.gstin` only when `NULL`. Prints `TAX INVOICE (B2B)` + Store & Buyer GSTIN on thermal receipt (`escpos.rs`) and WhatsApp PNG | B2B item `10000` paise excl. 18% GST, disc `1000` → taxable `9000`, gst `1620`, CGST `810`, SGST `810`, total `10620`; odd GST `101` → `cgst=50, sgst=51`; B2C identical to pre-b-13 | `discount > subtotal` silently clamped; odd GST loses 1 paisa; invalid GSTIN accepted; non-null `customers.gstin` overwritten; B2B omits `TAX INVOICE (B2B)` | `cargo test --lib b13_b2b_checkout` + Playwright `tests/b13.spec.ts` D1 |
| D2 | Remove `Restock` button on Inventory cards (mobile Card + desktop Table); all new stock-ins enter via Purchase Orders (`+ Buy / PO`). Allow **cash / non-credit PO with `supplier_id = NULL`** enforced by `CHECK(supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))`, `0` supplier due delta. **Forbid** supplier debit-note returns on `supplier_id IS NULL` cash POs (`invalid_amount`) | Cash PO with `supplier_id = NULL` adds batch & stock ledger, leaves supplier dues unchanged; Inventory cards have 0 `Restock` buttons | `supplier_id = NULL` with `credit_days > 0` or non-null `due_date` accepted; debit note on cash PO accepted; `Restock` button still rendered | `cargo test --lib b13_cash_po` + Playwright `tests/b13.spec.ts` D2 |
| D3 | Per-batch pricing on `product_batches`: add nullable `mrp_paise`, `selling_price_paise`, `purchase_order_id` (falls back to product defaults when `NULL`). Enforce `batch_code NOT NULL` + `UNIQUE(product_id, batch_code)`. Checkout uses **oldest-first FIFO batch price override** (or scanned `batch_code` when specified), splitting a line across FIFO batches if qty spans multiple lots with different `selling_price_paise`. Editing one batch never mutates sibling batches or parent product | Batch B1 selling `3000`, Batch B2 `NULL` falls back to product `2800`; checkout qty spanning B1 & B2 prices each lot accurately | Updating B1 changes B2 or product default; negative price accepted; duplicate `(product_id, batch_code)` allowed | `cargo test --lib b13_batch_pricing` |
| D4 | `Product Details` modal: drop duplicate top `SKU` and redundant top `QR Label` button (keep factory barcode, `MRP`, `GST`, `unit` viewable); make each batch row clickable showing/editing `qty_remaining/qty_received`, cost, MRP, selling price, expiry, PO link/return (disabled for cash POs), and **that batch's own QR** encoding `batch_code` (not parent `sku`); add explicit `X` close button | Clicking batch row opens batch detail with QR payload === `batch.batchCode` | Batch QR encodes parent `sku`; top duplicate `SKU` or top `QR Label` button remains; no `X` close button | Playwright `tests/b13.spec.ts` D4 |
| D5 | Minimize `Edit product` sheet to **`Selling price` + `Low threshold`** (plus Save/Cancel); `MRP`/`GST`/`unit`/`barcode` stay viewable in `Product Details` (editable via JSON import) and lot/cost/expiry live in `Product Details` batch view | `Edit product` sheet shows `Selling price` + `Low threshold` only | Old cost/stock/MRP bulk fields remain inside `Edit product` | Playwright `tests/b13.spec.ts` D5 |
| D6 | Simplified JSON catalog import accepts `{ name, barcode, price, mrp, gst, unit }` (rupees float converted half-away-from-zero to integer paise; `gst` percent in `{0, 5, 12, 18, 28}`; `price > mrp` rejected `invalid_amount`; duplicate `barcode` fails row; non-empty `unit`). Defaults `qty = 0` and `cost = 0` and inserts **zero** `product_batches` rows (catalog only). **Atomic per-import rollback:** if any row fails validation, entire import rolls back with 0 rows inserted and per-row error list returned | Valid 2-row JSON inserts 2 products & 0 batches; 1 invalid row rolls back all rows and reports exact row error | Invalid GST rate, `price > mrp`, or duplicate `barcode` accepted; partial rows committed on error; dummy batch row created | `cargo test --lib b13_import` + Playwright `tests/b13.spec.ts` D6 |
| D7 | B2B PO Invoice fields: `paid_qty = case_qty * pack_size` (or `qty` when `case_qty IS NULL`), `sellable_qty = paid_qty + free_qty`, `cost` is per sellable unit (integer paise). Bounds: `case_qty` `0..=1000000`, `pack_size` `> 0 && <= 100000`, `discount_bps` `0..=10000`, `free_qty` `0..=1000000`. Half-away-from-zero rounding on `paid_subtotal = round(paid_qty * cost * (1 - discount_bps/10000))` and `effective_unit_cost = round(paid_subtotal / sellable_qty)` stored on `product_batches.cost_price_paise` | `case_qty=2, pack_size=100, free_qty=10, cost=500, discount_bps=1000` → `paid_qty=200, sellable_qty=210, paid_subtotal=90000, effective_unit_cost=429` paise, GST on `90000` | `pack_size<=0`, `discount_bps>10000`, `free_qty<0`, or `case_qty>1000000` accepted; free qty charged non-zero | `cargo test --lib b13_b2b_po_math` + Playwright `tests/b13.spec.ts` D7 |
| D8 | Distinct `/dashboard`, `/suppliers`, and `/suppliers/:id`: `/dashboard` shows 3 KPI cards + PO list + `Add supplier` + distinct `View suppliers` vs `Manage supplier`; `/suppliers` lists all suppliers; `/suppliers/:id` shows only that supplier's POs, **Return product / Debit Note per batch/PO lot**, Record payment, and static supplier catalog. Debit-note return value = `round_half_away_from_zero(return_qty * batch.cost_price_paise)` (effective unit cost), atomic `qty_remaining` decrement + `supplier_dues_khata` credit; `return_value > supplier_due` fails closed with `insufficient_dues` (`b-11` invariant preserved) | Navigating `/suppliers/:id` shows only `:id`'s POs; returning qty from batch `B1` decrements `B1.qty_remaining` + supplier due by `round(return_qty * effective_unit_cost)` | Returning `> qty_remaining`, `return_value > supplier_due`, cash PO return, or cross-supplier PO accepted | `cargo test --lib b13_supplier_return` + Playwright `tests/b13.spec.ts` D8 |
| D9 | Live UI Bugfixes: (a) eliminate duplicate React keys (`p-11`, `p-4`) on `/history` receipt view; (b) `/inventory` table fits cleanly at `929px`+ without clipping; (c) `/history` full-width on desktop & remove duplicate `"Bill history"` / `"History"` heading; (d) fix stray highlight bar clipping text above `Search products` on `/bill`; (e) add explicit `X` close buttons on `Product Details` and `Store Settings` modals | Zero React duplicate-key warnings in console on `/history`; single heading; `Store Settings` & `Product Details` close via `X`; `/inventory` horizontal bounds clean at `929px` | Any console warning for duplicate keys; duplicate heading; missing `X` button; clipped table | Playwright `tests/b13.spec.ts` D9 |
| D10 | Migration `0012_b13_b2b_batches_po.sql` (version-gated via `MAX_MIGRATION_VERSION = 12`): run `PRAGMA foreign_keys = OFF` **outside** transaction, rebuild `purchase_orders` for nullable `supplier_id` preserving all `0011` indexes/`CHECK`/triggers/FK actions, add `product_batches.purchase_order_id` **after** rebuild, run `PRAGMA foreign_key_check`, then re-enable `PRAGMA foreign_keys = ON` | Upgrade from `0011` with populated PO + item + allocation + debit-note + batch rows keeps row counts identical and `PRAGMA foreign_key_check` returns 0 rows | Orphan FK error, dropped rows/triggers/indexes, or `MAX_MIGRATION_VERSION != 12` | `cargo test --lib b13_migration_0012` |

**Hard-Stop BLOCKED Rule:**
Any implementation task that modifies `apps/web/**`, touches Android camera/manifest/QR-print files (`b-14`), drops existing `0011` rows/triggers/indexes during migration `0012`, breaks `B2C` retail math, or violates `b-10`/`b-11` invariants is **BLOCKED** — stop and report to `@sutra`; do not improvise.

## 3. Locked Interfaces & Data Model

### 3.1 Migration `0012_b13_b2b_batches_po.sql` (version-gated; `MAX_MIGRATION_VERSION = 12`)
Run with `PRAGMA foreign_keys = OFF;` **outside** the rebuild transaction (and `PRAGMA foreign_key_check;` before `PRAGMA foreign_keys = ON;`):
- `customers`: `ALTER TABLE customers ADD COLUMN gstin TEXT CHECK(gstin IS NULL OR length(gstin) = 15);`
- `invoices`:
  - `ALTER TABLE invoices ADD COLUMN invoice_type TEXT NOT NULL DEFAULT 'B2C' CHECK(invoice_type IN ('B2C','B2B'));`
  - `ALTER TABLE invoices ADD COLUMN buyer_gstin TEXT CHECK(buyer_gstin IS NULL OR length(buyer_gstin) = 15);`
- `purchase_orders` (table rebuild preserving all `0011` columns, indexes, `CHECK` constraints, triggers, and FK actions):
  - `supplier_id TEXT NULL REFERENCES suppliers(id)`
  - `CHECK(supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))`
- `product_batches` (added **after** `purchase_orders` rebuild; existing `batch_code NOT NULL UNIQUE` enforced + `UNIQUE(product_id, batch_code)` index):
  - `ALTER TABLE product_batches ADD COLUMN mrp_paise INTEGER CHECK(mrp_paise IS NULL OR mrp_paise >= 0);`
  - `ALTER TABLE product_batches ADD COLUMN selling_price_paise INTEGER CHECK(selling_price_paise IS NULL OR selling_price_paise >= 0);`
  - `ALTER TABLE product_batches ADD COLUMN purchase_order_id TEXT REFERENCES purchase_orders(id);`
  - `CREATE UNIQUE INDEX IF NOT EXISTS idx_product_batches_prod_code ON product_batches(product_id, batch_code);`
- `purchase_order_items`:
  - `ALTER TABLE purchase_order_items ADD COLUMN case_qty REAL CHECK(case_qty IS NULL OR (case_qty >= 0 AND case_qty <= 1000000));`
  - `ALTER TABLE purchase_order_items ADD COLUMN pack_size REAL NOT NULL DEFAULT 1 CHECK(pack_size > 0 AND pack_size <= 100000);`
  - `ALTER TABLE purchase_order_items ADD COLUMN discount_bps INTEGER NOT NULL DEFAULT 0 CHECK(discount_bps >= 0 AND discount_bps <= 10000);`
  - `ALTER TABLE purchase_order_items ADD COLUMN free_qty REAL NOT NULL DEFAULT 0 CHECK(free_qty >= 0 AND free_qty <= 1000000);`

### 3.2 Core Invariants vs. Swappable Adapters
- **Pure helpers (`b13_pure.rs` / `b13Pure.ts`):**
  - `validateGstinOptional(raw?: string | null): Result<string | null>` — trim + uppercase; exact regex `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`.
  - `computeB2bExclusiveTotals(items, discountPaise, roundOffMode)` — rejects `discount < 0 || discount > subtotal`; proportional per-line discount allocation (last-line remainder); half-away-from-zero GST; `cgst = gst / 2; sgst = gst - cgst`; `b-05`/`b-11` round-off.
  - `computePoLine(caseQty, packSize, qty, freeQty, costPaise, discountBps, gstRateBps)` — returns `{ paidQty, sellableQty, paidSubtotalPaise, effectiveUnitCostPaise, gstPaise, lineTotalPaise }`.
  - `resolveBatchPricing(batch, product)` — `batch.sellingPricePaise ?? product.pricePaise`, `batch.mrpPaise ?? product.mrpPaise`.
  - `computeDebitNoteReturnPaise(returnQty, effectiveUnitCostPaise)` — half-away-from-zero integer paise.
- **Swappable Adapters:** `TauriPosApi` (sqlx `BEGIN IMMEDIATE`), `MockPosApi` (`localStorage`), `escpos.rs` (`58mm`/`80mm` thermal receipt).

### 3.3 Three Failure Absences
1. **Uninitialized:** missing product/batch/supplier ID → `not_found`.
2. **Expired / Deleted:** returning stock from depleted batch (`qty_remaining == 0`) or expired/invalid invoice target → `insufficient_stock` / `invalid_amount`.
3. **Forbidden Combinations:** `supplier_id = NULL` with `credit_days > 0` or non-null `due_date` → `invalid_amount`; debit note on cash PO (`supplier_id = NULL`) or cross-supplier PO → `invalid_amount`; `return_value > supplier_due` → `insufficient_dues`; `discount > subtotal` or `discount < 0` → `invalid_amount`; invalid Buyer GSTIN → `invalid_amount`; `price > mrp` or duplicate `barcode` on JSON import → `invalid_amount` (whole import rolled back); `discount_bps > 10000`, `pack_size <= 0`, `pack_size > 100000`, `case_qty > 1000000`, `free_qty > 1000000` → `invalid_amount`; returning `> batch.qty_remaining` → `insufficient_stock`.

## 4. Boundary Contracts & Limits

### 4.1 Untrusted Input Bounds (`max_*`)
| Bound | Value | Behavior at `0` / empty | Behavior at `max_*` | Behavior at `max_* + 1` |
|-------|-------|-------------------------|---------------------|-------------------------|
| `max_case_qty` | `1000000` | Allowed (`0` or `NULL` → use `qty`) | Allowed | `invalid_amount` |
| `max_pack_size` | `100000` | `invalid_amount` (`<= 0`) | Allowed | `invalid_amount` |
| `max_discount_bps` | `10000` (100%) | Allowed (`0%` discount) | Allowed (`100%` discount) | `invalid_amount` |
| `max_free_qty` | `1000000` | Allowed (`0` free) | Allowed | `invalid_amount` |
| `buyer_gstin_len` | `15` chars | Allowed (optional `null`) | Validated against exact GSTIN regex | `invalid_amount` |
| `batch_mrp_paise` / `batch_selling_price_paise` | `>= 0` safe integer | Allowed (`0` or `NULL` fallback) | Safe integer max | `invalid_amount` |
| `cash_po_credit_days` (`supplier_id == NULL`) | `0` | Allowed (`due_date = NULL`) | `0` only | `invalid_amount` (`> 0`) |
| `checkout_discount_paise` | `subtotal_paise` | Allowed (`0`) | Allowed (`taxable = 0`) | `invalid_amount` (never clamp) |

### 4.2 Exact Typed Errors & Zero Silent Defaults
- Reuse existing `PosApiErrorCode` (`invalid_amount`, `not_found`, `insufficient_stock`, `insufficient_dues`, `duplicate_idempotency_key`, `db_error`).
- Zero silent defaults: never clamp `discount > subtotal`, never overwrite non-null `customers.gstin`, never coerce negative prices, invalid GSTIN, `price > mrp`, `pack_size <= 0`, or `credit_days > 0` on a cash/no-supplier PO.

## 5. Factored Execution Tasks

| Task ID | Mode | Owner / Runner | Depends On | Allowed Paths | Verify |
|---------|------|----------------|------------|---------------|--------|
| `T1_interface_lock` | shared | `cally` | — | `[]` (read-only lock) | Confirm `MAX_MIGRATION_VERSION: i64 = 11` & `LICENSE_PUBLIC_KEY` in `lib.rs` |
| `T2_pure_rust` | isolated | **`bruse`** (prompt relay) | `T1` | `apps/pos/src-tauri/src/b13_pure.rs` | `just check` |
| `T3_pure_ts` | isolated | **`bruse`** (prompt relay) | `T1` | `apps/pos/src/services/b13Pure.ts` | `cd apps/pos && npx tsc --noEmit` |
| `T4_migration_0012` | isolated | `cally` (`tokenrouter/deepseek`) | `T1` | `apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql` | `grep` `foreign_key_check` & `idx_product_batches_prod_code` |
| `T5_impl_rust` | isolated | `cally` (`tokenrouter/deepseek`) | `T1, T2, T4` | `apps/pos/src-tauri/src/{lib.rs,escpos.rs}` | `cd apps/pos/src-tauri && cargo test --lib` |
| `T6_impl_posapi_ts` | isolated | `cally` (`tokenrouter/deepseek`) | `T1, T3` | `apps/pos/src/services/posApi.ts` | `cd apps/pos && npx tsc --noEmit` |
| `T7_impl_app` | isolated | `cally` (`tokenrouter/deepseek`) | `T1, T3, T6` | `apps/pos/src/App.tsx` | `cd apps/pos && npx tsc --noEmit && npm run build && npx astryx doctor --built dist` |
| `T8_b13_tests` | isolated | `cally` (`tokenrouter/deepseek`) | `T5, T6, T7` | `apps/pos/tests/b13.spec.ts` | `cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts` |
| `TN_integration_seam` | shared | `cally` | `T1..T8` | `[]` (read-only seam check) | Full `just check` + `cargo test --lib` + `build` + `astryx doctor` + `tests/b13.spec.ts` |

- **Parallelism:** `T2` (`bruse`), `T3` (`bruse`), and `T4` (`cally`) run in parallel after `T1`; `T5` and `T6` run in parallel after their dependencies.
- **Verify Skill Pairing:** Every slice follows `.agent/skill/b2b-batch-po-verify/SKILL.md` (failing-test-first, zero mocking of SQLite rebuild/FKs/tax math/debit-note conservation).
- **Hard Fence:** `apps/web/**` and Android camera/manifest/QR-print files (`b-14`) are forbidden to every task. Neither Worker nor `cally`/`bruse` may set `status: DONE`.
