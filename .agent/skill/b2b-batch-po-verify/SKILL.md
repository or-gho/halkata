---
name: b2b-batch-po-verify
description: Concrete verification playbook for b-13 B2C/B2B checkout tax math, migration 0012 (per-batch pricing, nullable cash PO supplier, B2B PO pack/discount/free qty), per-batch QR/return, and /suppliers/:id isolation.
---

# B2B, Batch-Pricing & PO Verification Playbook

## Scope, Freshness & Budget
- **Applies To:** `apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql`, `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/src/escpos.rs`, `apps/pos/src/services/posApi.ts`, `apps/pos/src/App.tsx`, `apps/pos/tests/b13.spec.ts`
- **Invalidate When:** migration 0012 schema/rebuilds, B2B exclusive tax-base rule, per-batch pricing fallback, nullable PO supplier rules, or `/suppliers/:id` routing change.
- **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib b13_ && cd .. && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'`
- **Budget Cap:** deterministic cases only; timeout 300s — halt with `VERIFIER_TIMEOUT` if exceeded.
- **Determinism & Isolation:** ephemeral `:memory:` sqlx DB per Rust test with migrations through `0012`; Playwright clears localStorage per test; no shared state.

## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
1. **Failing-Check First:** write each Rust/Playwright boundary test first and confirm it fails pre-b-13 before implementing.
2. **Fixture & Harness Setup:** `init_db` / in-memory sqlx through migration `0012`; assert `MAX_MIGRATION_VERSION == 12` and migration re-run is idempotent preserving existing `0011` rows & FKs; Playwright `VITE_POS_MODE=mock` on `390x844` + `1280x800`.
3. **Mandatory Invariants, Weak Properties & Absences:**
   - **B2C vs B2B Tax Math:** default `B2C` reproduces pre-b-13 inclusive retail totals identically (buyer GSTIN omitted); `B2B` uses exclusive GST math (Option A: reject `discount < 0 || discount > subtotal`, proportional per-line discount with last-line remainder, half-away-from-zero GST, odd-paise split `cgst = gst / 2; sgst = gst - cgst`, `total = taxable + gst + roundOff`), prints `TAX INVOICE (B2B)` + Store & Buyer GSTIN in `escpos.rs` + WhatsApp PNG; Buyer GSTIN trimmed/uppercased & validated against `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`; fills `customers.gstin` only when `NULL`.
   - **Cash / No-Supplier PO (`supplier_id = NULL`):** `CHECK(supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))`, creates PO + batch + stock ledger atomically with `0` supplier due delta; debit-note returns on cash POs rejected (`invalid_amount`).
   - **B2B PO Pack/Discount/Free Qty:** `paid_qty = case_qty * pack_size` (or `qty` when `case_qty IS NULL`), `sellable_qty = paid_qty + free_qty`, `paid_subtotal = round(paid_qty * cost * (1 - discount_bps/10000))`, `effective_unit_cost = round(paid_subtotal / sellable_qty)` stored on `product_batches.cost_price_paise`; bounds rejected (`case_qty > 1000000`, `pack_size <= 0 || > 100000`, `discount_bps < 0 || > 10000`, `free_qty < 0 || > 1000000`).
   - **Per-Batch Pricing & QR:** nullable `mrp_paise`/`selling_price_paise` fall back to product defaults; FIFO batch price override (or scanned `batch_code`, splitting lines across lots with distinct prices); `UNIQUE(product_id, batch_code)`; updating one batch never mutates siblings or parent; batch QR encodes `batch_code`.
   - **JSON Import, Single-Supplier Page & Debit Note:** JSON import `{name,barcode,price,mrp,gst,unit}` rejects `price > mrp` / duplicate barcode / invalid GST (`{0,5,12,18,28}`), inserts 0 batches (`qty=0,cost=0`), rolls back atomically on any row error. `/suppliers/:id` isolates `:id`'s POs; debit-note return value `round(return_qty * batch.cost_price_paise)`; returning `> qty_remaining` or `return_value > supplier_due` (`insufficient_dues`) fails closed with 0 delta.
   - **UI Bugfixes (Playwright `b13`):** no `Restock` button on Inventory cards; simplified `Edit product` (`Selling price` + `Low threshold`); zero duplicate React key console warnings on `/history`; no duplicate `"Bill history"`/`"History"` heading; `/inventory` table fits without clipping; `X` close button visible on Product Details & Store Settings.

## Hard Anti-Cheating Locks (Five Trust Laws)
1. **Atomicity of Check:** one invariant or failure absence per test function; never bundle unrelated assertions.
2. **No Unestablished Premises:** never mock SQLite migration `0012` table rebuild, FK checks, `BEGIN IMMEDIATE`, tax math, or debit-note qty/due conservation.
3. **Detached Oracles & No Weakening:** implementation tasks must not edit `tests/b13.spec.ts` or locked Rust oracle tests once created; no skip/xfail or loosened assertions.
4. **Counterexample Pinning:** pin every failing payload/receipt/batch case as a permanent regression test; on budget cap halt `VERIFIER_TIMEOUT`.
5. **Freshness & Scope Expiry:** scoped to `b-13` B2B/batch/PO domain; keep `<=15` rules; re-author if migration `0012` or tax-base rule changes.
