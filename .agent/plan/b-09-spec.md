---
batch_id: "b-09"
status: "DONE"
rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
scout_digest: ".agent/plan/b-09-scout.md"
architect_verify: ".agent/plan/b-09-architect-verify.md"
referenced_skills: [".agent/skill/billing-numbering-verify/SKILL.md", ".agent/skill/customer-settings-verify/SKILL.md", ".agent/skill/pos-ui-astryx/SKILL.md"]
verify_triage: "triggered:.agent/skill/billing-numbering-verify/SKILL.md"
term_bindings:
  lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
  sync: "parity between Rust/Tauri SQLite and MockPosApi adapters on the same inputs (same invoiceNo, same khata note, same error codes); not distributed consensus"
  atomic: "one SQLite transaction for checkout: sequence increment + invoice insert (+ khata charge) commit together or roll back together; not lock-free CAS"
  cache: "no caching layer is introduced; MockPosApi localStorage state is the mock system of record, read through normalizeState on load"
  timeout: "no timers or retries are introduced; every call resolves or returns a typed Result<_, PosApiError>"
  retry: "the UI never auto-retries a failed checkout/updateStoreSettings; the user may resubmit, producing a new attempt"
  valid: "an input passes the §4.2 parser guard: exact bounds/charset defined there, never business correctness; persisted legacy prefixes normalize per §4.2"
assumptions:
  - "sqlx::migrate! embeds all ./migrations files at compile time, and migration 0008 applies on fresh + legacy-v7 DBs | check/fallback: cargo test migrations_apply_with_pragmas_and_version_cap (asserts MAX_MIGRATION_VERSION==8) + legacy_db_ensure_columns_adds_khata_invoice_id fail closed if 0008/guard missing"
  - "SQLite (bundled by sqlx) supports INSERT ... ON CONFLICT(fy_scope_key) DO UPDATE and CHECK constraints | check/fallback: cargo checkout tests on in-memory sqlx fail closed if UPSERT/CHECK unavailable"
  - "System clock is UTC-epoch based; Indian FY = Apr 1 00:00 IST = Mar 31 18:30 UTC; no DST in IST | check/fallback: pure boundary tests fixed epochs 2026-03-31T18:29:59Z -> 25-26 and 2026-03-31T18:30:00Z -> 26-27 in both Rust and TS"
  - "Mock localStorage available in Playwright | check/fallback: existing try/catch in-memory fallback retained; reload-persistence test fails closed if unavailable"
  - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects verified at targeted b09 run startup"
  - "No chrono/time crate is added to Cargo.toml; date math reuses the existing civil_from_days pattern in format_iso (lib.rs:854-885) | check/fallback: cargo check fails if a new dependency is introduced; fixed epoch boundary tests guard the arithmetic"
tasks:
  - id: T1_interface_lock
    mode: shared
    priority: primary
    depends_on: []
    allowed_paths: []
    forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  - id: T2_impl_rust
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql"]
    forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/src/main.tsx", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos/src-tauri && cargo test --lib'"
  - id: T3_impl_posapi_ts
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src/services/posApi.ts"]
    forbidden_paths: ["apps/pos/src-tauri/**", "apps/pos/src/App.tsx", "apps/pos/src/main.tsx", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  - id: T4_impl_app
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T3_impl_posapi_ts]
    allowed_paths: ["apps/pos/src/App.tsx"]
    forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src/main.tsx", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  - id: T5_b09_tests
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app]
    allowed_paths: ["apps/pos/tests/b09.spec.ts", "apps/pos/tests/b031.spec.ts", "apps/pos/tests/b03.spec.ts", "apps/pos/tests/b05.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/pos.spec.ts", "apps/pos/tests/property.spec.ts", "apps/pos/tests/bridge.spec.ts", "apps/pos/src/services/posApi.ts"]
    forbidden_paths: ["apps/pos/src-tauri/**", "apps/pos/src/App.tsx", "apps/pos/src/main.tsx"]
    verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b031.spec.ts'"
  - id: TN_integration_seam
    mode: shared
    priority: primary
    depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b09_tests]
    allowed_paths: []
    forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
    verify: "just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q \"invoice_sequences\" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q \"khata_ledger ADD COLUMN invoice_id\" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q \"MAX_MIGRATION_VERSION: i64 = 8\" apps/pos/src-tauri/src/lib.rs && grep -q \"InvoiceSequenceExhausted\" apps/pos/src-tauri/src/lib.rs && grep -q \"fy_scope_key_from_utc_secs\" apps/pos/src-tauri/src/lib.rs && grep -q \"format_invoice_no\" apps/pos/src-tauri/src/lib.rs && grep -q \"Incl. CGST\" apps/pos/src-tauri/src/escpos.rs && grep -q \"invoice_sequence_exhausted\" apps/pos/src/services/posApi.ts && grep -q \"fyScopeKeyFromUtcMs\" apps/pos/src/services/posApi.ts && grep -q \"formatInvoiceNo\" apps/pos/src/services/posApi.ts && grep -q \"normalizeStoredInvoicePrefix\" apps/pos/src/services/posApi.ts && grep -q \"Round-off (paise)\" apps/pos/src/App.tsx && grep -q \"Incl. CGST\" apps/pos/src/App.tsx"
---

## 1. Context, Scope Fence & Fragility

**Target Module:** `apps/pos` full stack — Rust/Tauri backend (`src-tauri/src/lib.rs`, `src-tauri/src/escpos.rs`, new migration `migrations/0008_b09_invoice_fy_khata.sql`), TS API adapters (`src/services/posApi.ts`: `TauriPosApi` + `MockPosApi`), and App UI (`src/App.tsx`). Closes batch b-09 issues: **#3** manual round-off unit mismatch, **#4** GST Option A inclusive receipt labels, **#6** readable invoice number in khata ledger, **#7** FY-scoped invoice numbering `{PREFIX}/{YY}-{YY}/{SEQ}` + prefix preview.

**Allowed Dependencies:**
- Rust: `sqlx` migrations + `ensure_columns` PRAGMA guard, existing checkout transaction, `fetch_store_settings`, `PosResult` typed errors, manual civil-date helper (`format_iso`)
- TS: existing `MockPosApi.save()`/`normalizeState`, `TauriPosApi` invoke wiring, `toStoreSettings` mappers, existing `StoreSettingsSheet` + `CheckoutSheet` + `Receipt` UI
- UI: Astryx primitives/tokens only (`pos-ui-astryx` skill)

**Forbidden Scope (Hard Fence):**
- ❌ No GST-Exclusive toggle, no GST rate/calculation change: GST remains inclusive with the exact same `lineGstPaiseFor` / `previewInvoiceTotals` / Rust gst/cgst/sgst math (display labels only)
- ❌ No change to discount parsing/bounds, totals formula, FEFO, invoices schema columns, or existing invoice numbers (`INV-0001` legacy rows stay untouched)
- ❌ No new dependencies (no chrono/time crate; no new npm packages), no new PosApi methods or changes to existing error codes except the additive `invoice_sequence_exhausted`
- ❌ No changes to b-08 UI issues (#1,#2,#5,#8,#9,#10; theme/color mode, AccountDrawer, Checkout customer picker, receipt On-Khata/customer name)
- ❌ No changes to GST report CSV headers (`CGST,SGST` stay for accountant exports; only receipt/share/thermal labels gain `Incl.`)
- ❌ Schema additions limited to: new `invoice_sequences` table + `khata_ledger.invoice_id TEXT` (migration 0008); no other table/column changes
- ❌ No b-10 licensing/auth work

**Part–Whole Fragility:**
- **Migration 0008 + ensure_columns (invalidate):** if migration or the legacy `invoice_id` guard is missing, DB open/checkout fails for the whole app — highest priority; proven by migration-cap + legacy-guard cargo tests.
- **invoice_sequences atomic increment (invalidate):** a lost/duplicated increment corrupts invoice identity; increment + insert + khata charge must be in the same SQLite transaction; exhaustion must roll back.
- **FY boundary + prefix normalization (invalidate for numbering):** wrong IST boundary, wrong sequence mapping, or failing to normalize legacy stored prefix makes invoices mis-numbered or blocks checkout; fixed-epoch tests + legacy-prefix test required.
- **Khata backfill/join (degradable):** if join/backfill is wrong only khata display degrades; checkout and balances remain sound.
- **Round-off UI parse (degradable):** affects manual-off rounding entry only; auto modes and totals math keep working.
- **Receipt GST labels (degradable):** display-only; money values unchanged.

**Allowed File Edits:**
- `apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql` — new migration (invoice_sequences table, khata_ledger.invoice_id + backfill + index)
- `apps/pos/src-tauri/src/lib.rs` — MAX_MIGRATION_VERSION 8, ensure_columns guard, prefix validation/normalization, FY/sequence/format helpers, checkout numbering via sequence table, khata charge insert (invoice_id + readable note) + khata read/export join, round-off message, error variant, cargo tests
- `apps/pos/src-tauri/src/escpos.rs` — thermal receipt `Incl. CGST`/`Incl. SGST` labels
- `apps/pos/src/services/posApi.ts` — exported FY/sequence/format/prefix helpers, error code, mock numbering via per-FY sequence map, mock khata invoiceId/readable note + normalizeState migration, round-off validation message, types
- `apps/pos/src/App.tsx` — round-off input label/parse/error (paise), GST Incl. labels in Receipt UI + WhatsApp share text, StoreSettings Invoice Prefix live preview line
- `apps/pos/tests/b09.spec.ts` (new) + minimal updates to existing tests asserting old behavior: `b031.spec.ts` (round-off entries/messages), `b05.spec.ts` (round-off label, old INV-0001 text), `b07.spec.ts` (prefix `RK-STORE` → `RKSTO`, new invoiceNo format), `b03.spec.ts` (old `INV-0001`/receipt filename assertions), maybe `bridge.spec.ts`/`pos.spec.ts` fixtures only if new format required

---

## 2. Locked Decisions & Proof Contract

| ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
|----|----------------------|-----------------|----------------------------|-------------|
| D1 | #3 Round-off manual input is **paise**: label `"Round-off (paise)"`, integer-only string `^-?\d{1,2}$` parsed directly as integer paise (NO `parseRupeesToPaise`, NO ×100), empty → 0, bounds `-99..=99`; display elsewhere stays ₹ (`fmtSigned`/`rupees`); totals formula unchanged (`total = subtotal - discount + roundOff`). Exact error message in UI + Mock + Rust: `"Round-off must be an integer between -99 and 99 paise"`; code `invalid_amount` | Manual off: enter `50` → preview `Round-off ₹0.50`, total `100000+50`; enter `-50` → `Round-off -₹0.50`; receipt shows `₹0.50`; enter `100` or `0.5` or `abc` → exact error, checkout blocked | Value `50` treated as ₹50 (5000 paise) or rejected; decimals accepted; error text still says `roundOffPaise must be between -99 and 99`; totals change | updated `b031.spec.ts` (fill `50`/`-50`/`100`/`0.5`) + new b09 Playwright + mock property test + cargo round-off bound/message test; `just check` |
| D2 | #4 GST Option A labels: receipt/share/thermal display strings become `Incl. CGST <amt>` / `Incl. SGST <amt>` in `App.tsx` share text (216-217), Receipt UI (569-570), and `escpos.rs` (161-162); Checkout preview (App.tsx:1221) unchanged; GST report CSV headers unchanged (`CGST,SGST`); all gst/cgst/sgst/total values and inclusive math unchanged (`cgst+sgst==gst`) | Cash checkout → Receipt UI + copied WhatsApp text + escpos print contain `Incl. CGST`/`Incl. SGST` with same amounts; GST CSV still `Invoice No,...,CGST,SGST,Total`; total matches pre-b-09 | Any receipt surface still shows bare `CGST`/`SGST`; any tax/total value differs; Exclusive toggle or CSV header change appears | Playwright b09 receipt+share assertions (modify pos.spec test description/assertion if needed) + escpos unit test asserting output strings + existing cargo GST CSV test (lib.rs:8334) still passes |
| D3 | #6 Khata invoice identity: migration 0008 adds `khata_ledger.invoice_id TEXT`, backfills `invoice_id = substr(note,9)` for `kind='charge' AND note LIKE 'Invoice %' AND EXISTS(invoices.id = substr(note,9))`, creates index `idx_khata_ledger_invoice_id`; ensure_columns gains guarded `("khata_ledger","invoice_id","ALTER TABLE khata_ledger ADD COLUMN invoice_id TEXT")`; new credit-khata charge INSERTs both `invoice_id` and `note = 'Invoice '` + invoice_no (SQLite string concatenation, double-pipe operator, see §3.2 SQL); Rust `khata_list_core` + `export_khata_statement_csv` read note as `CASE WHEN i.invoice_no IS NOT NULL THEN 'Invoice '` concatenated (same double-pipe operator) `i.invoice_no ELSE k.note END` via LEFT JOIN invoices on k.invoice_id; Mock stores internal `invoiceId` + readable `note` on new charge, normalizeState backfills legacy UUID notes via invoices map, `listKhata` resolves via invoiceId join/fallback; public `KhataEntry` wire fields unchanged | New credit-khata invoice `INV/26-27/AA01` → khata entry note `Invoice INV/26-27/AA01` (no UUID); legacy row `note='Invoice <existing uuid>'` → after migration/list shows readable invoiceNo; legacy note whose invoice missing → original note preserved; payment note unchanged | Raw UUID appears for a new charge or backfilled legacy row; payment notes rewritten; charge insert writes no invoice_id; khata list note diverges from export CSV | cargo tests: `khata_balance_charge_note_readable` (new), legacy backfill migration test, existing khata_list_core tests updated; Playwright b09 khata drawer shows readable invoice number; `legacy_db_ensure_columns_adds_khata_invoice_id` |
| D4 | #7 Invoice numbering: format `{PREFIX}/{YY}-{YY}/{SEQ}`. FY key computed from UTC epoch in **IST = UTC+05:30** (`+19_800_000 ms`): derive IST year/month, `fy_start = month >= 4 ? year : year - 1`, key `format!("{:02}-{:02}", fy_start % 100, (fy_start + 1) % 100)`. SEQ from 1-based `seq` in `1..=66924`: `n=seq-1; num=(n%99)+1; pair=floor(n/99); c1='A'+floor(pair/26); c2='A'+(pair%26); code=c1+c2+num:02` (1→AA01, 99→AA99, 100→AB01, 66924→ZZ99). Sequence table `invoice_sequences(fy_scope_key TEXT PRIMARY KEY, last_seq INTEGER NOT NULL DEFAULT 0 CHECK(last_seq>=0))`; inside the existing checkout transaction upsert key by `fy_scope_key` (keyed ONLY by FY, not prefix), read new last_seq; if `last_seq > 66924` roll back and return `invoice_sequence_exhausted` with message `"Invoice sequence exhausted for fiscal year"` (TS union + Rust `PosApiErrorCode::InvoiceSequenceExhausted`), 0 invoice/khata rows written; legacy `INV-0001` rows untouched. Mock: persisted `invoiceSequences: Record<string, number>` per FY (migrate old `invoiceSeq` into current FY key on normalize), same format/limit/error | `2026-03-31T18:29:59Z` → key `25-26`; `2026-03-31T18:30:00Z` → `26-27`; DEFAULT prefix + seq 1 → `INV/26-27/AA01`; prefix change `INV`→`STORE` after 2 invoices → `STORE/26-27/AA03`; seq 66924 → `.../ZZ99`; next checkout → `invoice_sequence_exhausted`, invoice count unchanged, DB last_seq stays 66924 | `COUNT(*)+1` still used; prefix change resets to `AA01`; IST boundary off by day (UTC Apr 1 00:00); seq 66925 wraps; error code uppercase or wrong; invoice inserted on exhaustion | cargo tests: `invoice_fy_scope_boundary_ist`, `invoice_sequence_code_aa01_zz99`, `invoice_numbering_prefix_change_continues_seq`, `invoice_sequence_exhausted_rolls_back`, `migrations_apply_with_pragmas_and_version_cap` (cap 8); Playwright b09 mock checkout invoiceNo format + per-FY behavior via seeded clock/localStorage |
| D5 | #7 Prefix: strict save validator = trim→uppercase; empty→`INV`; else `^[A-Z0-9]{1,5}$`; invalid → `invalid_amount` message `"Invoice prefix must be 1-5 uppercase letters or digits"` (Rust `normalize_invoice_prefix` + TS `parseInvoicePrefix` identical); legacy stored normalization `normalizeStoredInvoicePrefix`: trim→uppercase→keep ASCII alnum→take first 5→empty→`INV` applied on settings read (Rust `fetch_store_settings`/`store_settings_get_core` return normalized; mock `normalizeState`) and checkout prefix resolution; next settings save persists normalized value. UI reuses existing Invoice Prefix TextInput (`App.tsx:656`) and adds live preview line showing `{effectivePrefix}/{currentFyKey}/AA01` (updates as input changes; effectivePrefix = normalizeStoredInvoicePrefix of input) | Legacy stored `RK-STORE` → read returns `RKSTO`; invoice `RKSTO/26-27/AA01`; typing `rkst` → preview `RKST/26-27/AA01`; save `"abcdef"` or `"BAD_PREFIX!"` → exact error, settings unchanged; default settings preview `INV/26-27/AA01` | Legacy stored prefix still renders `RK-STORE/...` or rejects checkout; 6-char prefix accepted; preview stale/absent; save writes raw lowercase/invalid prefix; old `RK-STORE-0001` format persists | cargo `invoice_prefix_settings_roundtrip_and_guards` updated (valid `RKSTO`, invalid 6-char/bad charset), legacy-prefix-read test; Playwright b09 settings preview + save/reload with `RKSTO`; existing b07 D5/D6 updated to `RKSTO` and new format |
| D6 | Error/code + adapters parity: add only `invoice_sequence_exhausted` (TS union + Rust `PosApiErrorCode::InvoiceSequenceExhausted` snake_case serialization); messages exact per D1/D4/D5; Rust and Mock produce identical invoiceNo, FY key, khata note, and error codes for the same seeded inputs; no other error codes or PosApi signatures change | `serde_json::to_string(InvoiceSequenceExhausted) == "\"invoice_sequence_exhausted\""`; same mock/Rust helper vectors (FY boundary, sequence codes) | Code differs in casing/name; mock uses rupees for round-off while Rust paise; adapters diverge on FY boundary | cargo tests + `just check` + Playwright mock + bridge parity grep in TN |
| D7 | Existing tests updated only to new contract: `b031.spec.ts` round-off uses paise values (`50`, `-50`, `100`, `0.5`) + new error text; `b05.spec.ts` label `/Round-off \(paise\)/`; `b07.spec.ts` prefix `RK-STORE`→`RKSTO` + invoiceNo regex/derived current FY; `b03.spec.ts`/`b05.spec.ts`/`b07.spec.ts` old `INV-0001` assertions updated to new format derived from current clock (not hard-coded FY); GST report body assertions unchanged; new `tests/b09.spec.ts` covers D1–D5 | full `just verify` exit 0; b09 witnesses pass on 390x844 and 1280x800; old tests still assert their original invariants (only format/label values adapted) | Any old assertion deleted/weakened; test hard-codes a year-dependent FY that breaks on Apr 1; GST CSV header assertion changed | targeted Playwright run `tests/b09.spec.ts` + updated suites, then orchestrator full `just verify` |

**Hard-Stop BLOCKED Rule:**
Any task that adds a GST-Exclusive toggle or changes GST/totals math, changes schema beyond `invoice_sequences` + `khata_ledger.invoice_id`, adds a `chrono`/time crate or npm dependency, renames/removes existing error codes or PosApi methods, or touches b-08 UI issues is **BLOCKED** — stop and report to sutra; do not improvise.

---

## 3. Locked Interfaces & Data Model

### 3.1 Unique Identity & Tenant Scope
- **Invoice identity:** `invoices.id` PK unchanged; `invoices.invoice_no` display identity unique in practice per FY sequence; legacy `INV-0001`.. rows remain as-is and coexist. Single shop (no tenant dimension); `fy_scope_key` is the only scope key for sequence reset.
- **Khata charge identity:** new `khata_ledger.invoice_id` references `invoices(id)` by value (no FK constraint added, nullable; payment rows NULL); readable note derived via join.
- **Settings identity:** singleton `store_settings.id='1'`; `invoice_prefix` remains there; effective prefix is always normalized per D5.

### 3.2 Core Invariants (Immutable)
```ts
// posApi.ts (signatures frozen by T1):
export const MAX_INVOICE_SEQ_PER_FY = 66924;
export const IST_OFFSET_MS = 19_800_000;
export function normalizeStoredInvoicePrefix(raw: string | undefined): string; // trim|upper|alnum|slice(0,5)|empty->INV
export function parseInvoicePrefix(raw: string | undefined): string | null;    // strict D5: empty->'INV', else ^[A-Z0-9]{1,5}$ or null
export function fyScopeKeyFromUtcMs(utcMs: number): string;                    // e.g. '26-27'
export function sequenceCode(seq: number): string;                             // 1..=66924 -> 'AA01'..'ZZ99'
export function formatInvoiceNo(prefix: string, fyKey: string, seq: number): string; // `${prefix}/${fyKey}/${sequenceCode(seq)}`
// PosApiErrorCode gains: 'invoice_sequence_exhausted'
// KhataEntry public wire fields unchanged: { id; customerId; amountPaise; kind; note; createdAt }
// Mock internal state may carry invoiceId?: string on khata entries (not required on wire);
// MockState.invoiceSeq is replaced by invoiceSequences: Record<string, number> (normalizeState migrates legacy invoiceSeq)
```
```rust
// lib.rs (signatures frozen by T1):
pub const MAX_MIGRATION_VERSION: i64 = 8; // was 7
pub const MAX_INVOICE_SEQ_PER_FY: i64 = 66924;
pub const IST_OFFSET_SECS: i64 = 19_800;
pub fn normalize_stored_invoice_prefix(raw: &str) -> String;
fn normalize_invoice_prefix(raw: &str) -> Result<String, PosApiError>; // strict D5
pub fn fy_scope_key_from_utc_secs(secs: i64) -> String;
pub fn sequence_code(seq: i64) -> Result<String, PosApiError>; // 1..=66924 else InvoiceSequenceExhausted
pub fn format_invoice_no(prefix: &str, fy_key: &str, seq: i64) -> String;
// PosApiErrorCode gains InvoiceSequenceExhausted (serde snake_case -> "invoice_sequence_exhausted")
```
```sql
-- migrations/0008_b09_invoice_fy_khata.sql (exact schema additions)
CREATE TABLE IF NOT EXISTS invoice_sequences (
  fy_scope_key TEXT PRIMARY KEY,
  last_seq INTEGER NOT NULL DEFAULT 0 CHECK (last_seq >= 0)
);
ALTER TABLE khata_ledger ADD COLUMN invoice_id TEXT;
UPDATE khata_ledger
SET invoice_id = substr(note, 9)
WHERE kind = 'charge' AND note LIKE 'Invoice %'
  AND EXISTS (SELECT 1 FROM invoices WHERE id = substr(note, 9));
CREATE INDEX IF NOT EXISTS idx_khata_ledger_invoice_id ON khata_ledger(invoice_id);
```
```rust
// ensure_columns gains 16th entry:
("khata_ledger", "invoice_id", "ALTER TABLE khata_ledger ADD COLUMN invoice_id TEXT")
```
Round-off rules unchanged from b-03.1 D4: `round_off_paise < -99 || > 99` or non-safe-integer rejected `invalid_amount`; total formula `subtotal - discount + roundOff` unchanged.

### 3.3 Swappable Adapters (the only seams that may differ)
| Adapter | Interface | Implementation Location |
|---------|-----------|------------------------|
| `InvoiceNumbering` | `formatInvoiceNo(prefix, fyKey, seq)` + per-FY sequence increment inside checkout tx | Rust `checkout_core` using `invoice_sequences` upsert/select; Mock `MockPosApi.checkout` using `invoiceSequences` map |
| `KhataInvoiceNote` | khata charge stores invoice_id + readable note; reads join/resolve invoiceNo | Rust `khata_ledger.invoice_id` insert + LEFT JOIN in `khata_list_core`/`export_khata_statement_csv`; Mock internal invoiceId + `listKhata` resolution |
| `ReceiptLabels` | receipt/share/thermal label strings `Incl. CGST`/`Incl. SGST` | `App.tsx` share + Receipt UI; `escpos.rs`; totals unchanged |
| `RoundOffInput` | UI paise integer input → checkout `roundOffPaise` | `App.tsx` CheckoutSheet (manual off); mock/Rust validation & error messages |

### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
| Failure Mode | Where | Typed Error / Fail-Closed Behavior |
|--------------|-------|-----------------------------------|
| **Uninitialized** | No `invoice_sequences` row for the current FY (fresh DB or new FY on Apr 1) | Upsert inserts `last_seq = 1` in the same tx; first invoice seq 1 → `AA01`. Mock missing key → next = 1. Settings row absent → prefix `INV` (existing) |
| **Expired/Deleted** | Khata legacy note references invoice id absent from invoices; or legacy stored prefix no longer matches strict rule | Display falls back to stored `note` (no crash, no rewrite); stored legacy prefix normalizes via `normalize_stored_invoice_prefix` (`RK-STORE`→`RKSTO`) instead of blocking checkout |
| **Forbidden Combinations** | (a) seq would exceed 66924; (b) invalid settings prefix save (`BAD_PREFIX!`, `ABCDEF`, non-ASCII); (c) fractional/out-of-range/unsafe manual round-off; (d) GST report headers vs receipt labels | (a) rollback tx, `invoice_sequence_exhausted` "Invoice sequence exhausted for fiscal year", 0 rows written; (b) `invalid_amount` "Invoice prefix must be 1-5 uppercase letters or digits", settings unchanged; (c) `invalid_amount` "Round-off must be an integer between -99 and 99 paise", checkout blocked; (d) report CSV remains `CGST,SGST` while receipt surfaces use `Incl.`; neither changes math |

---

## 4. Boundary Contracts & Limits

### 4.1 Internal Seam Invariants (unchanged unless listed)
| Boundary | Precondition | Postcondition | Max Bound | Typed Error |
|----------|--------------|---------------|-----------|-------------|
| `checkout` (numbering) | Valid cart, payment, round-off; existing checks unchanged | In one tx: `invoice_sequences[fy_scope_key]` incremented; `invoice_no = {prefix}/{fy}/{seqCode}`; invoice inserted; khata charge (if credit_khata) includes invoice_id + readable note; totals/math unchanged | 66924 invoices/FY; invoice_no ≤ 16 chars (prefix≤5 + 1 + 5 + 1 + 4) | `invoice_sequence_exhausted`, plus existing errors unchanged |
| `khata_list` / khata export | Rows exist | `note` = `Invoice <invoice_no>` when invoice_id joins; else stored note; payment notes unchanged; wire fields unchanged | same row count | existing (`not_found`, ...) |
| `store_settings_update` (prefix) | Prefix strict-valid or empty→INV; None keeps stored | Persisted prefix normalized/strict; other settings merge unchanged; read always returns canonical prefix | 5 chars `[A-Z0-9]` | `invalid_amount` |
| Receipt/share/thermal render | invoice data | `Incl. CGST`/`Incl. SGST` labels; amounts identical to pre-b-09 | unchanged 58mm layout | none (display) |
| Manual round-off input | integer string -99..99; empty=0 | integer paise passed to preview/checkout; display in ₹; totals unchanged formula | 99 | `invalid_amount` |

### 4.2 Untrusted Input Bounds
| Input | Parser / Guard | Max Bound | Error Path |
|-------|----------------|-----------|------------|
| Manual round-off UI | trim; empty→0; must match `^-?\d{1,2}$`; integer -99..=99; decimal/letters/unsafe rejected | 99 paise | `invalid_amount` "Round-off must be an integer between -99 and 99 paise" (UI inline; mock/Rust same message) |
| Manual round-off API/checkout | safe integer, -99..=99 (existing b-03.1 D4 bound unchanged) | 99 paise | `invalid_amount` same message |
| Invoice prefix (new save) | trim→uppercase; empty→"INV"; else `^[A-Z0-9]{1,5}$` | 5 chars | `invalid_amount` "Invoice prefix must be 1-5 uppercase letters or digits" |
| Legacy stored prefix | `normalize_stored_invoice_prefix`: trim→uppercase→ASCII alnum only→take first 5→empty→"INV" | output 1..=5 chars | never errors (fail-closed canonicalization) |
| FY scope key | derived from clock only (UTC ms/secs + 19_800_000/19_800), format `^\d{2}-\d{2}$` | 5 chars | deterministic helper; no user input |
| Sequence number | 1..=66924; next > 66924 rejected before invoice insert | 66924 | `invoice_sequence_exhausted` "Invoice sequence exhausted for fiscal year" |
| Khata charge note | generated `'Invoice ' + invoice_no` (≤ 24 chars); legacy backfill only matches 36-char invoice id after `Invoice ` prefix | generated ≤24 | no error; fallback stored note |

### 4.3 Exact Typed Errors (additive only)
```ts
export type PosApiErrorCode =
  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  | 'not_found' | 'empty_cart' | 'customer_required'
  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers'
  | 'not_implemented' | 'printer_not_configured'
  | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict'
  | 'invoice_sequence_exhausted';   // NEW in b-09
```
Rust mirror: `PosApiErrorCode::InvoiceSequenceExhausted` (serde snake_case → `invoice_sequence_exhausted`). No other code changes. Exact messages locked above; UI surfaces inline, never toast.

### 4.4 Environment Assumptions (Each with Check/Fallback)
| Assumption | Check / Fallback |
|------------|------------------|
| Migration 0008 applies fresh + v7; MAX_MIGRATION_VERSION 8; cap test updated | `cargo test migrations_apply_with_pragmas_and_version_cap` + `legacy_db_ensure_columns_adds_khata_invoice_id` fail closed |
| SQLite UPSERT/CHECK supported | cargo checkout tests on in-memory sqlx; failure blocks delivery |
| IST fixed +05:30, no DST; boundary epochs correct | fixed-epoch tests Rust + TS (`25-26` at 18:29:59Z, `26-27` at 18:30:00Z) |
| Existing legacy invoice numbers preserved; new format only for new invoices | cargo legacy test seeds `INV-0001` row, checks unchanged and new invoice uses new format |
| No new dependencies (chrono/time/npm) | cargo check / lockfile diff empty; blocked otherwise |
| Astryx build+doctor + Playwright at both viewports | `npm run build && npx astryx doctor --built dist` + targeted/full Playwright fail closed |

---

**Handoff:** §§1–4 drafted from b-09 scout + verified architect paste-back (user decisions: #3 paise input, #7 5-char alnum prefix + legacy normalization, #6 legacy backfill+join). `@pramana` produced `.agent/skill/billing-numbering-verify/SKILL.md` (verify_triage triggered) → Goldfish R1 PASS (direct agy) → human `approve` received → `@mimansa` factoring in §5 below. No worker before Goldfish PASS + approve (satisfied).

---

## 5. Factored Execution Tasks

Factoring note (shared-file constraint): T2 (Rust) and T3 (TS API) are disjoint and may run in parallel after T1; T4 (App UI) depends on T3's exported helpers and is chained after T3; T5 (tests) depends on all implementation slices; TN is the zero-write seam check. Per-task verify pair = the task's Run Command in the YAML/table + `.agent/skill/billing-numbering-verify/SKILL.md` (T2/T3/T5), plus `.agent/skill/pos-ui-astryx/SKILL.md` for T4 UI styling. Existing test suites are oracle-locked: forbidden to T2–T4, editable only by T5 (`allowed_paths` includes pos.spec.ts/property.spec.ts/bridge.spec.ts per Goldfish N2). The verify skill's full Run Command (`cargo test --lib` + `tests/b09.spec.ts`) is the final composite; slice verify columns are the cheap per-slice subsets (T2 cargo, T3/T4 tsc, T5 targeted Playwright, TN build+doctor+seam greps).

Packet timeout note (B1 resolution): `build-audit-packet.py` enforces a 120s per-command ceiling, while the full 5-suite Playwright T5 command (`tests/b09.spec.ts tests/b031.spec.ts tests/b03.spec.ts tests/b05.spec.ts tests/b07.spec.ts`) takes ~233s. The packet gate command for T5 is therefore the fast deterministic subset `tests/b09.spec.ts tests/b031.spec.ts`; the full 5-suite command was run by the orchestrator outside the packet: **125 passed, 1 skipped, exit 0 (233s)**, and full `just verify` is run by the orchestrator outside the packet (exit 0 recorded at close).

| ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
|----|-------|------|------------|---------------|----------------|
| T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (`fyScopeKeyFromUtcMs`, `sequenceCode`, `formatInvoiceNo`, `normalizeStoredInvoicePrefix`, Rust mirrors, error `invoice_sequence_exhausted`, schema 0008 DDL, `invoice_sequences` key-only-by-FY rule); test oracles locked; no file writes | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
| T2_impl_rust | Rust backend: migration 0008 (invoice_sequences table, khata_ledger invoice_id + backfill + index); MAX_MIGRATION_VERSION 8 + ensure_columns guard; FY/sequence/format/prefix helpers; checkout numbering via invoice_sequences in same tx + `invoice_sequence_exhausted`; khata charge insert + list/export join; round-off message; escpos Incl. CGST/SGST labels; cargo tests D1/D2/D3/D4/D5/D6 incl. fixed-epoch boundary, seq vectors, exhaustion rollback, migration cap 8, legacy guard + backfill | isolated | T1_interface_lock | apps/pos/src-tauri/src/lib.rs, apps/pos/src-tauri/src/escpos.rs, apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql | `bash -c 'cd apps/pos/src-tauri && cargo test --lib'` |
| T3_impl_posapi_ts | TS API/mock layer: exported helpers (`normalizeStoredInvoicePrefix`, strict `parseInvoicePrefix` 1-5 alnum, `fyScopeKeyFromUtcMs`, `sequenceCode`, `formatInvoiceNo`, `MAX_INVOICE_SEQ_PER_FY`), `invoice_sequence_exhausted` code, MockPosApi per-FY `invoiceSequences` map + legacy `invoiceSeq` migration, mock khata invoiceId readable note/normalize resolve, round-off validation message, settings prefix normalize/read | isolated | T1_interface_lock | apps/pos/src/services/posApi.ts | `bash -c 'cd apps/pos && npx tsc --noEmit'` |
| T4_impl_app | App UI: CheckoutSheet manual round-off input relabel `Round-off (paise)` integer parse + exact error; GST Incl. labels in Receipt UI + WhatsApp share text (D2 sites); StoreSettings Invoice Prefix reuse existing input + live preview line `{effectivePrefix}/{currentFyKey}/AA01`; no other components | isolated | T1_interface_lock, T3_impl_posapi_ts | apps/pos/src/App.tsx | `bash -c 'cd apps/pos && npx tsc --noEmit'` |
| T5_b09_tests | Playwright mock witnesses: new `tests/b09.spec.ts` for D1 (paise input/error/receipt), D2 (Incl. labels UI+share), D3 (khata readable invoiceNo), D4 (invoiceNo format/FY/prefix change), D5 (settings preview/save/reload RKSTO); minimal updates b031/b05/b07/b03/pos/property/bridge where old round-off entries, label, prefix `RK-STORE`, or `INV-0001` expectations contradict new contract; keep all original invariants. T5 also landed one T3 persistence correction in `posApi.ts` (`normalizeState` restores `invoiceSequences` instead of `{}`), recorded in allowed_paths because T5 depends on T3 | isolated | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app | apps/pos/tests/b09.spec.ts, apps/pos/tests/b031.spec.ts, apps/pos/tests/b03.spec.ts, apps/pos/tests/b05.spec.ts, apps/pos/tests/b07.spec.ts, apps/pos/tests/pos.spec.ts, apps/pos/tests/property.spec.ts, apps/pos/tests/bridge.spec.ts, apps/pos/src/services/posApi.ts | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b031.spec.ts'` |
| TN_integration_seam | Cross-slice seam (zero-write): just check + build/doctor + deterministic greps for schema 0008, cap 8, error code, helper names in Rust/TS, Incl. labels, Round-off (paise); full `just verify` run by orchestrator outside packet | shared | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b09_tests | [] | `just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "invoice_sequences" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q "khata_ledger ADD COLUMN invoice_id" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q "MAX_MIGRATION_VERSION: i64 = 8" apps/pos/src-tauri/src/lib.rs && grep -q "InvoiceSequenceExhausted" apps/pos/src-tauri/src/lib.rs && grep -q "fy_scope_key_from_utc_secs" apps/pos/src-tauri/src/lib.rs && grep -q "format_invoice_no" apps/pos/src-tauri/src/lib.rs && grep -q "Incl. CGST" apps/pos/src-tauri/src/escpos.rs && grep -q "invoice_sequence_exhausted" apps/pos/src/services/posApi.ts && grep -q "fyScopeKeyFromUtcMs" apps/pos/src/services/posApi.ts && grep -q "formatInvoiceNo" apps/pos/src/services/posApi.ts && grep -q "normalizeStoredInvoicePrefix" apps/pos/src/services/posApi.ts && grep -q "Round-off (paise)" apps/pos/src/App.tsx && grep -q "Incl. CGST" apps/pos/src/App.tsx` |

---

**Status:** DONE — Goldfish R1 PASS + human approve; §5 factored, lint-spec PASS; T2–T5+TN; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 mock stock-order, H3 share test) all fixed → full `just verify` exit 0; fresh direct-agy audit R2 PASS (blocking 0); DONE set by orchestrator.
