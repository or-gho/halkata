---
name: billing-numbering-verify
description: Concrete verification playbook for b-09 round-off paise input, inclusive GST receipt labels, khata invoice number identity, and FY-scoped invoice numbering (Rust sqlx + Mock parity).
---

# Billing-Numbering Verification Playbook

## Scope, Freshness & Budget
- **Applies To:** `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/src/escpos.rs`, `apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql`, `apps/pos/src/services/posApi.ts`, `apps/pos/src/App.tsx`, `apps/pos/tests/b09.spec.ts` (b-09 spec D1–D7)
- **Invalidate When:** migration 0008, `ensure_columns`, `invoice_sequences` upsert, FY/sequence helpers, prefix normalization, khata charge/read query, or receipt label strings change
- **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib && cd .. && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts'`
- **Budget Cap:** deterministic cases only; timeout 300s — halt with VERIFIER_TIMEOUT if exceeded
- **Determinism & Isolation:** in-memory/temp SQLite per test via existing helpers; fixed UTC epochs (2026-03-31T18:29:59Z / 18:30:00Z), fixed prefix `INV`/`RKSTO`; Playwright mock clears localStorage per test

## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
1. **Failing-Check First:** write each boundary/Playwright test first and confirm it fails against pre-b-09 code before implementing.
2. **Fixture & Harness Setup:** existing in-memory sqlx + `run_migrations` helpers; fixed epoch injection via pure helpers `fy_scope_key_from_utc_secs`/`fyScopeKeyFromUtcMs` (no chrono dependency); Playwright mock `VITE_POS_MODE=mock`.
3. **Mandatory Invariants, Weak Properties & Absences:**
   - **Round-off (D1):** manual off input `50` → 50 paise, `100`/`0.5`/`abc` rejected `invalid_amount` with exact message "Round-off must be an integer between -99 and 99 paise" in UI+Mock+Rust; totals formula unchanged.
   - **GST labels (D2):** Receipt UI, WhatsApp share text, and escpos output contain `Incl. CGST`/`Incl. SGST`; gst/cgst/sgst/total values unchanged; GST CSV headers remain `CGST,SGST`.
   - **Khata identity (D3):** new credit-khata charge stores `invoice_id` + readable `note = 'Invoice ' + invoiceNo`; legacy `Invoice <uuid>` row backfills and reads readable via join/fallback; payment notes unchanged.
   - **FY/numbering (D4):** fixed epochs give `25-26`/`26-27`; seq vectors 1→`AA01`, 99→`AA99`, 100→`AB01`, 66924→`ZZ99`, 66925→`invoice_sequence_exhausted`; prefix change mid-FY continues sequence; legacy `INV-0001` unchanged; exhaustion transaction writes 0 invoice rows and no khata charge.
   - **Prefix (D5):** strict save `^[A-Z0-9]{1,5}$` (empty→`INV`) else exact error; legacy stored `RK-STORE` normalizes to `RKSTO`; preview line shows `{effectivePrefix}/{currentFy}/AA01`; Mock/Rust parity.
   - **Migration/guards:** `migrations_apply_with_pragmas_and_version_cap` asserts cap 8; `legacy_db_ensure_columns_adds_khata_invoice_id` builds pre-0008 DB, asserts column added + row preserved; migration backfill test seeds legacy khata row.

## Hard Anti-Cheating Locks (Five Trust Laws — Checked by Goldfish & Audit)
1. **FORBIDDEN Mocks:** never stub SQLite constraints, migrations, `ensure_columns`, transactions, upsert sequencing, or parser guards — a mock of the invariant proves nothing.
2. **FORBIDDEN Weakening:** never drop/skip boundary cases (99/100 paise, 5/6 chars, seq 66924/66925, epoch boundaries), loosen error assertions, or delete regressions.
3. **Literal Oracles Only & Detached Lock:** assert exact strings/codes/numbers and concrete DB row deltas (0 rows on rollback), never `is_ok()`-only or tautological self-checks. Oracle tests (`lib.rs` cargo test module + `tests/*.spec.ts` incl. b09/b031/b03/b05/b07/pos/property/bridge) are read-only in implementation slices T2–T4 (`forbidden_paths`) and locked in T1; only the test slice T5 edits tests.
4. **Fresh Deterministic Fixtures:** fixed epochs, fixed prefixes, ephemeral SQLite; no shared mutable state across tests.
5. **Proof Artifact & Counterexample Pinning:** record exact test output counts; any failing seed/trace becomes a permanent named regression test before the fix; on timeout/contradiction halt `BLOCKED`/`VERIFIER_TIMEOUT` — never shrink bounds.
