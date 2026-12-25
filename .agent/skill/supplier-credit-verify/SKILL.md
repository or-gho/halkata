---
name: supplier-credit-verify
description: Concrete verification playbook for b-11 supplier credit allocations, migration 0011, FIFO settlement, due dates, and dashboard bounds using cargo test + Playwright mock.
---

# Supplier-Credit Verification Playbook

## Scope, Freshness & Budget
- **Applies To:** `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql`, `apps/pos/src/services/posApi.ts`, `apps/pos/src/App.tsx`, `apps/pos/tests/b11.spec.ts`
- **Invalidate When:** migration 0011 schema/triggers, allocation/FIFO/debit-note core, due-date/overdue math, or PosApi supplier signatures change.
- **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib b11_supplier_credit && cd .. && VITE_POS_MODE=mock npx playwright test tests/b11.spec.ts'`
- **Budget Cap:** deterministic cases only; timeout 300s — halt with VERIFIER_TIMEOUT if exceeded.
- **Determinism & Isolation:** ephemeral `:memory:` sqlx DB per Rust test; fixed dates `2026-01-15` / `2026-12-25`; Playwright mock clears localStorage per test; no shared state.

## Required Verification Pattern (Rung 3 — Real-Boundary Harness)
1. **Failing-Check First:** write each Rust/Playwright boundary test first and confirm it fails pre-b-11 before implementing.
2. **Fixture & Harness Setup:** `init_db`/in-memory sqlx with migrations through 0011; assert `MAX_MIGRATION_VERSION == 11`; attempt real SQL `UPDATE`/`DELETE` on `supplier_payment_allocations`; Playwright `VITE_POS_MODE=mock`.
3. **Mandatory Invariants, Weak Properties & Absences:**
   - **Schema/Append-only:** migration 0011 adds `suppliers.credit_days`, `purchase_orders.credit_days`, `purchase_orders.due_date`, `supplier_payment_allocations`; no `paid_amount` column; UPDATE and DELETE triggers abort with `supplier_payment_allocations is append-only`.
   - **Conservation:** `po_open_balance = total_paise - SUM(alloc.amount_paise)` ≥ 0; payment `sum(allocations) == amount_paise`; `supplier.credit_balance_paise` delta `-amount_paise`; voucher `previousDue - paid == remainingDue`; debit-note allocation sum equals `dn.total_paise`.
   - **FIFO/Adjust:** default FIFO allocates oldest `created_at, id` POs first; explicit bill-wise lines honored; preview writes 0 rows; confirm writes entry + allocations + balance in one transaction.
   - **Fail-closed absences:** explicit sum mismatch, duplicate `poId`, >50 lines/POs, >200 allocations on one PO → `invalid_amount`; allocation over open balance, payment over open dues, debit note `total_paise > linked po_open_balance` → `insufficient_dues`; every failure leaves 0 row delta.
   - **Dates/Bounds:** `2026-01-15` +30d → `2026-02-14`; +365d → `2027-01-15`; legacy `due_date NULL` counted in missing warning; 91 days overdue included, 90 excluded; credit_days `-1`/`366` rejected, `0`/`365` accepted; dashboard ≤4 buckets, list ≤500 suppliers, drawer ≤50 lines.
   - **UI/Receipt (Playwright b11):** no Off/Manual round-off input; single Account entry at `/account`; `/dashboard` 3 read-only cards + Account chip + missing-due-date chip + zero checkout/prices; GST breakup shown only with GSTIN (`11800 - 900 - 900 = 10000` paise); QR on UPI and Credit-Khata only when `upiId` set; desktop 1280x800 Insights/Khata full width.

## Hard Anti-Cheating Locks (Five Trust Laws)
1. **Atomicity of Check:** one invariant/failure absence per test function; never bundle unrelated assertions.
2. **No Unestablished Premises:** never mock SQLite FK/CHECK/triggers, `BEGIN IMMEDIATE`, migration application, FIFO ordering, or due-date/overdue math.
3. **Detached Oracles & No Weakening:** implementation tasks must not edit `tests/b11.spec.ts` or locked Rust oracle tests; no skip/xfail, assertion loosening, boundary shrinking, or signature changes.
4. **Counterexample Pinning:** pin every failing seed/payload (PO ids, dates, allocation lines) as a permanent regression test; on budget cap halt `VERIFIER_TIMEOUT`, never shrink bounds.
5. **Freshness & Scope Expiry:** this skill is b-11 supplier-credit specific; re-author if migration 0011 or allocation/due-date interfaces change. ≤15 rules.
