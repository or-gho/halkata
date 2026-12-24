---
name: customer-settings-verify
description: Concrete verification playbook for b-07b customer creation, store_settings invoice prefix, and sequential invoice numbering using cargo sqlx boundary tests + mock Playwright.
---

# Customer-Settings Verification Playbook

> **Superseded for b-09 invoice numbering/prefix** (new `{PREFIX}/{YY}-{YY}/{SEQ}` format, FY scope, 1-5 char prefix): use `.agent/skill/billing-numbering-verify/SKILL.md`. This playbook remains valid only for `customer_add` guards and the general settings-merge pattern as a historical b-07b artifact; do not apply its `RK-STORE`/`{PREFIX}-{SEQ:04}` examples to b-09.

## Scope, Freshness & Budget
- **Applies To:** `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql`, `apps/pos/src/services/posApi.ts`, `apps/pos/tests/b07.spec.ts` (b-07b spec D1–D8)
- **Invalidate When:** migration 0007 schema, `ensure_columns` guard, `store_settings` singleton merge, or checkout sequence source changes
- **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib customer_ -- --nocapture && cargo test --lib invoice_prefix -- --nocapture && cargo test --lib legacy_db -- --nocapture'`
- **Budget Cap:** deterministic boundary cases only (no random generation); timeout 180s — halt with VERIFIER_TIMEOUT if exceeded
- **Determinism & Isolation:** ephemeral in-memory/temp SQLite per test via existing test helpers; fixed names/phones/prefixes; no shared state, no clock injection needed

## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
Repo has no property runner (hypothesis/fast-check/proptest absent), so Rung 3 over the real sqlx/SQLite boundary is the cheapest sound rung; Rung 1 (`just check` tsc+cargo check, esp. `Option<String>` vs `String` prefix) is the compile-time floor.
1. **Failing-Check First:** Write each core test first, confirm it fails against the pre-b-07b stub/absent column, then implement.
2. **Fixture & Harness Setup:** in-memory sqlx pool with migrations applied (existing `init_db`/test helpers); oracle files are the cargo test module (T2 only) and `tests/b07.spec.ts` (T5 only — already in T2/T3/T4 `forbidden_paths`).
3. **Mandatory Invariants, Weak Properties & Absences:** one invariant per test function (never bundle).
   - **Strong Invariant (create):** successful `customer_add_core` ⇒ exactly +1 `customers` row, `credit_balance_paise=0`, returned row equals stored row; any guard failure ⇒ +0 rows.
   - **Strong Invariant (prefix/sequence):** settings update→get round-trips the normalized prefix across DB reopen; checkout renders `{PREFIX}-{COUNT+1:04}` (verified: prefix `RK-STORE`, seq 3 → `RK-STORE-0003`; seq 10000 → `INV-10000`); prefix change never resets seq (2 prior invoices → next `INV-0004`).
   - **Weak Properties:** never panics; `get_store_settings` on empty DB returns seeded prefix `INV`; stored prefix always matches `^[A-Z0-9][A-Z0-9-]{0,15}$` or is `INV`.
   - **Absences & Bounds:** blank name, 81-code-point name, 9-digit and 16-digit phones, count==10000 (`MAX_CUSTOMERS`), 17-char/bad-charset prefix ⇒ exact typed errors (`invalid_amount` / `max_customers`), 0 rows written / settings unchanged; unknown `customerId` at checkout ⇒ `not_found`; legacy pre-0007 DB ⇒ `legacy_db_ensure_columns_adds_invoice_prefix` passes (column added, `INV` default, row preserved).
   - **Counting-unit witness:** `"😀"×80` is valid (80 code points) despite 160 UTF-16 units — TS must count `[...name].length`, Rust `chars().count()`.
   - **Mock side (T5 Playwright):** `VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts` — create+auto-select, reload persistence, cap-at-10000 inline `max_customers`, settings save→reload prefix, prefixed invoiceNo.

## Hard Anti-Cheating Locks (Checked by Goldfish & Audit)
- **FORBIDDEN Mocks:** Never mock/stub SQLite constraints, migrations, `ensure_columns`, the settings merge, `COUNT(*)` sequencing, or the parser guards — a mock of the invariant under test proves nothing. Mock-mode Playwright may not be cited as Tauri-seam proof (TN parity greps cover the invoke string/wire keys).
- **FORBIDDEN Weakening:** Never drop/skip boundary cases (0, 80/81, 9/10/15/16 digits, 9999/10000/10001, 16/17-char prefix), loosen typed-error assertions, edit the T5 oracle from T2/T3/T4, or narrow any bound without an approved Decision plus a pinned counterexample seed.
- **Counterexample Pinning:** Any failing case (e.g. emoji-name miscount, seq reset on prefix change) becomes a permanent named regression test before the fix.
- **Budget Discipline:** On verifier timeout or a spec-contradicting counterexample, halt `BLOCKED`/`VERIFIER_TIMEOUT` — never shrink bounds or blur assertions to go green.
