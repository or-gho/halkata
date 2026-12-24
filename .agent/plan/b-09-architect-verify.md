# b-09 Architect Paste-Back — Repo Verification (orchestrator, 2026-12-24)

Source: google-ai-search PASTE-BACK (b-09). Checked against /home/m/hal-khata repo state after b-08 DONE.

## A. #3 Round-off — REJECTED premise; recommendation conflicts with locked b-03.1 D4

- Gemini claim: "No parseRupeesToPaise exists — input is used raw as paise." **FALSE.**
  - `apps/pos/src/App.tsx:137` `function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }`
  - `apps/pos/src/App.tsx:1070` `const roundOffPaise = roundOff.trim() === "" ? 0 : parseRupeesToPaise(roundOff);`
  - Input label `App.tsx:1216` "Round-off (₹)" + `inputMode="decimal"`.
  - Existing tests `apps/pos/tests/b031.spec.ts:138-163`: fill "1" → rejected; fill "0.50" → accepted, receipt Total ₹28.50; negative -0.50 accepted.
  - `tests/property.spec.ts:204-238` asserts |roundOffPaise| <= 99 accepted.
  - Locked decision `.agent/plan/b-03.1-spec.md` D4: |round_off_paise| < 100 (reject ≥ ₹1); formula total = subtotal - discount + roundOff.
- Therefore Gemini's recommended Option 1 ("Round-off (paise)", integer-only input) **regresses locked b-03.1 D4 + UX + tests**; Option 2 (₹ input parsed to paise ±0.99) is ALREADY implemented.
- Real mismatch = error/validation text speaks paise while UI asks ₹:
  - `App.tsx:1111` "Round-off too large (roundOffPaise must be between -99 and 99)"
  - `posApi.ts:1171` "roundOffPaise must be between -99 and 99"
  - `lib.rs:2195` same string.
- Recommended lock: keep ₹ decimal input + parseRupeesToPaise + ±99 paise bound; fix error text to ₹ range in all 3 layers; optional tighten >2 decimal rejection. Needs user confirm.

## B. #6 Khata invoice identity — ACCEPTED with implementation notes

- Verified: `migrations/0001_init.sql:37-45` khata_ledger has no invoice_id/FK; note TEXT.
- Raw UUID writes: `posApi.ts:1264` `note: \`Invoice ${invoice.id}\``; `lib.rs:2533-2534` `format!("Invoice {invoice_id}")`.
- UI displays note verbatim `App.tsx:1734`.
- Proposed Option 3 (nullable `invoice_id TEXT` + `note = "Invoice " + invoice_no` + read join) is implementable.
  - Migration 0008 must CREATE invoice_sequences + ALTER khata_ledger ADD invoice_id; ensure_columns guard adds legacy col (pattern lib.rs:1306-1335).
  - Rust reads: `khata_list_core` lib.rs:1820 / KhataRow lib.rs:792-810; report `export_khata_statement_csv` lib.rs:3826-3865 also reads note — must use join there too for readable numbers.
  - Mock: KhataEntry state/listKhata posApi.ts:1083-1096 + normalizeState.
  - Open: legacy rows backfill (`UPDATE khata_ledger SET invoice_id = substr(note,9) WHERE note LIKE 'Invoice %' AND EXISTS (SELECT 1 FROM invoices WHERE id = substr(note,9))`) so legacy UUID notes also display readable via join; otherwise legacy rows keep raw UUIDs.

## C. #7 Numbering + FY scope — ACCEPTED sequence/FY design, CONFLICTS on prefix validation

- Verified current: mock `posApi.ts:1254-1256` `${invoicePrefix}-${padStart(4,'0')}`; Rust `lib.rs:2352-2354` COUNT(*)+1, `lib.rs:2372` `{prefix}-{:04}`; prefix parse `posApi.ts:802-806` regex `^[A-Z0-9][A-Z0-9-]{0,15}$` (b-07b §4.2); migration 0007; `MAX_MIGRATION_VERSION = 7` lib.rs:19; migration test asserts 7 lib.rs:6018; ensure_columns 15 cols lib.rs:1306-1335; no sequence table/FY columns.
- No migration 0008 yet; must bump MAX_MIGRATION_VERSION → 8 and update cap test.
- `AA01..ZZ99` math verified: 26*26*99 = 66924; seq=66924 → n=66923, num=(66923%99)+1=99, pair=675 → 'Z','Z' → ZZ99. Regex given matches 01..99. Acceptable.
- Error code naming CONFLICT: Gemini says `INVOICE_SEQUENCE_EXHAUSTED`; repo codes are snake_case lowercase (`PosApiErrorCode` `#[serde(rename_all="snake_case")]` lib.rs:47-67; TS union posApi.ts:10-15 e.g. `invalid_amount`, `max_customers`). Lock as `invoice_sequence_exhausted` / Rust `InvoiceSequenceExhausted`.
- Prefix validation CONFLICT: Gemini recommends `^[A-Z0-9]{1,5}$` + clamp legacy on save. Existing locked b-07b §4.2 regex allows hyphens & 16 chars; b07 tests use "RK-STORE" (`tests/b07.spec.ts:191,197,212,221` expecting `RK-STORE-0001`). Need decision:
  - (A) Adopt `^[A-Z0-9]{1,5}$` (invoice no ≤16 chars: 5 + "/" + "26-27" + "/" + 4 = 16), normalize stored legacy prefixes on load/save (strip non-alnum, uppercase, truncate 5, empty→INV), update b07 tests to ≤5-char prefix e.g. RKSTO; or
  - (B) Keep existing prefix regex `^[A-Z0-9][A-Z0-9-]{0,15}$`, allow invoice numbers >16 chars; b07 tests keep RK-STORE; or
  - (C) Other user rule.
- GST Rule 46 (max 16 chars) not repo-verified here (no web/tvly available); treat as external constraint motivating (A).
- Time: `now_iso()` lib.rs:895-897 = UTC seconds via SystemTime; mock `new Date().toISOString()` UTC. Fixed IST=UTC+05:30 (+19_800_000 ms) consistent for both; define pure helper `fy_scope_key_from_utc_ms` + `sequence_code` in Rust & TS; boundary test: 2026-03-31T18:29:59Z → FY 25-26; 2026-03-31T18:30:00Z → FY 26-27.
- Legacy invoice rows (`INV-0001`) untouched; tests asserting `INV-0001` in b03/b05/b07/pos etc must update to new format (date-sensitive: default prefix INV, FY from current clock e.g. `INV/26-27/AA01`; tests should derive FY or regex).
- Mock state: `invoiceSeq` (posApi.ts:788,838,938) must become per-FY map (`invoiceSequences`) or equivalent persisted in localStorage; normalizeState must migrate/handle absence.

## D. GST (#4) — stale open question
- b-08 did NOT add Incl. labels; they remain to do in b-09 Option A: App.tsx share text 216-217, Receipt UI 569-570, escpos.rs 161-162 bare CGST/SGST; Checkout preview App.tsx:1221 already "Incl. CGST ... Incl. SGST"; GST report CSV headers posApi.ts:1525 + lib.rs:3783 bare `CGST,SGST` (decide include Incl. there too). GST calc already inclusive: posApi.ts:251-252, 748-764; lib.rs:2280-2287; invariants posApi.ts:1206, lib.rs:2347.
- customerName on 58mm receipt already done in b-08 (App.tsx Receipt prop + BillScreen/HistoryScreen call sites); no b-09 work.
