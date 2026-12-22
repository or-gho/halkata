---
name: khata-supplier-verify
description: Concrete verification playbook for SQLite + Rust (sqlx) wholesale PO, supplier dues, and debit-note ledger using cargo test + real-boundary SQL checks.
---

# Khata-Supplier Verification Playbook

## Scope, Freshness & Budget
- **Applies To:** `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/migrations/0006_b06_suppliers_dues_debit_notes.sql`
- **Invalidate When:** migration 0006 schema, `BEGIN IMMEDIATE` transaction boundaries, or idempotency_keys table change.
- **Run Command:** `cd apps/pos/src-tauri && cargo test --lib khata_supplier_ -- --nocapture`
- **Budget Cap:** max_examples: 200, timeout: 60s — halt with VERIFIER_TIMEOUT if exceeded.
- **Determinism & Isolation:** ephemeral in-memory SQLite DB per test; fixed PRNG seed; no shared state across tests.

## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
1. **Failing-Check First:** Write each boundary test first; confirm it fails against stub/unimplemented state before implementing.
2. **Fixture & Harness Setup:** Ephemeral `:memory:` sqlx pool per test with migration 0006 applied; `BEGIN IMMEDIATE` transactions for PO and debit-note creation.
3. **Mandatory Invariants, Weak Properties & Absences:**
   - **Strong Invariant:** `Δcredit_balance_paise == +po.total_paise` (PO) or `-dn.total_paise` (debit note); `Δqty_remaining == sum(stock_ledger.qty_delta)` per affected batch; `0` delta across all tables (`suppliers`, `supplier_dues_khata`, `purchase_orders`, `purchase_order_items`, `debit_notes`, `debit_note_items`, `product_batches`, `stock_ledger`, `idempotency_keys`) on mid-tx rollback.
   - **Weak Properties:** credit_balance_paise >= 0 after every supplier_payment_record and debit_note_create; qty_remaining <= qty_received after every PO/debit-note; never panics.
   - **Absences & Bounds:** `0` qty → `invalid_qty`; over-payment (> outstanding dues) → `insufficient_dues`; debit note exceeding supplier `credit_balance_paise` → `insufficient_dues`; over-return (`qty > qty_remaining`) → `insufficient_stock`; empty `items` / exceeding `max_items` / exceeding `max_qty` / exceeding `max_idempotency_key_len` rejected; duplicate `(domain, idempotency_key)` with matching `payload_hash` → replay existing record; duplicate `(domain, idempotency_key)` with mismatched `payload_hash` → `idempotency_conflict`.

## Hard Anti-Cheating Locks (Checked by Goldfish & Audit)
- **FORBIDDEN Mocks:** Never mock SQLite UNIQUE/CHECK constraints, `BEGIN IMMEDIATE` lock, or idempotency_keys replay logic.
- **FORBIDDEN Weakening:** Never edit locked oracle files (`tests/detached/**`), shrink property ranges, drop edge-case inputs, loosen error assertions, or delete regression seeds.
- **Literal Oracles Only:** Assert exact expected values, typed error codes, and concrete DB row deltas — never tautological self-checks or `is_ok()`-only assertions.
- **Proof Artifact:** Record the exact test command output (pass/fail counts and any pinned regression seeds) in the verification artifact before marking the task done.
- **Counterexample Pinning:** Any failing seed/trace discovered during testing must be pinned as a permanent deterministic regression test case.
