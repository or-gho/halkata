---
batch_id: "b-07b"
status: "DONE"
rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
scout_digest: ".agent/plan/b-07b-scout.md"
referenced_skills: [".agent/skill/pos-ui-astryx/SKILL.md", ".agent/skill/customer-settings-verify/SKILL.md"]
verify_triage: "triggered:.agent/skill/customer-settings-verify/SKILL.md"
term_bindings:
  lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
  sync: "persistence round-trip: a settings/customer write is reflected by a later get/list after reload or DB reopen; not distributed consensus"
  atomic: "single SQLite statement/transaction for one customer_add INSERT or one settings UPDATE; partial writes never visible"
  cache: "no caching layer is introduced; MockPosApi localStorage state is the mock system of record, read through normalizeState on load"
  timeout: "no timers or retries are introduced; every call resolves or returns a typed Result<_, PosApiError>"
  retry: "the UI never auto-retries a failed addCustomer/updateStoreSettings; the user may resubmit, producing a new attempt"
  valid: "input passes the §4.2 parser guard (trimmed bounds, charset, digit counts) — never 'correct' in a business sense"
assumptions:
  - "SQLite migrations run in order and ensure_columns guards legacy DBs | check/fallback: cargo test migrations_apply_with_pragmas_and_version_cap (cap=7) + legacy_db_ensure_columns_adds_invoice_prefix fail if 0007 or the guard is missing"
  - "Mock localStorage available for MockPosApi persistence | check/fallback: existing try/catch in-memory fallback retained; Playwright mock runs fail closed on seed if unavailable"
  - "Existing backup/restore envelope carries the store_settings row | check/fallback: cargo test restore suites pass unchanged; no envelope format change in b-07b"
  - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects array verified at startup of the targeted b07 run"
tasks:
  - id: T1_interface_lock
    mode: shared
    priority: primary
    depends_on: []
    allowed_paths: []
    forbidden_paths: []
    verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  - id: T2_impl_rust
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql"]
    forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/b07.spec.ts"]
    verify: "bash -c 'cd apps/pos/src-tauri && cargo test'"
  - id: T3_impl_posapi_ts
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/tests/bridge.spec.ts"]
    forbidden_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src/App.tsx", "apps/pos/tests/b07.spec.ts"]
    verify: "just check"
  - id: T4_impl_app
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T3_impl_posapi_ts]
    allowed_paths: ["apps/pos/src/App.tsx"]
    forbidden_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src/services/posApi.ts", "apps/pos/tests/b07.spec.ts"]
    verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  - id: T5_b07b_e2e_tests
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T3_impl_posapi_ts, T4_impl_app]
    allowed_paths: ["apps/pos/tests/b07.spec.ts"]
    forbidden_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx"]
    verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts'"
  - id: TN_integration_seam
    mode: shared
    priority: primary
    depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b07b_e2e_tests]
    allowed_paths: []
    forbidden_paths: []
    verify: "just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "customer_add" apps/pos/src/services/posApi.ts && grep -q "async fn customer_add" apps/pos/src-tauri/src/lib.rs && grep -q "customer_add," apps/pos/src-tauri/src/lib.rs && grep -q "invoice_prefix" apps/pos/src/services/posApi.ts && grep -q "invoice_prefix" apps/pos/src-tauri/src/lib.rs"
---

## 1. Context, Scope Fence & Fragility

**Target Module:** `apps/pos` full stack seam — Rust/Tauri backend (`src-tauri/src/lib.rs` + sqlx migrations), TS API adapters (`src/services/posApi.ts`: `TauriPosApi` + `MockPosApi`), and App UI (`src/App.tsx`). This batch closes exactly the three items b-07 deferred with a Hard-Stop.

**Allowed Dependencies:**
- Rust: `sqlx` migrations + `ensure_columns` PRAGMA guard, existing `new_id()` (Uuid v4), `fetch_store_settings`/`store_settings_get_core` merge path, `PosResult` typed errors
- TS: existing `invoke('customer_add', { input })` / `invoke('store_settings_update', ...)` wiring, `toStoreSettings`/`fromNewStoreSettings` explicit mappers, MockPosApi `save()`/`normalizeState` localStorage persistence (`hal-khata-pos-v1`)
- UI: Astryx `TextInput` in `StoreSettingsSheet`, existing checkout `+ Add` flow and customers `Add customer` form (no new primitives)

**Forbidden Scope (Hard Fence):**
- ❌ No schema changes beyond adding `store_settings.invoice_prefix` (migration 0007 + ensure_columns guard); `customers` table shape is unchanged (phone already `TEXT NOT NULL`, no UNIQUE added — duplicate phones remain allowed)
- ❌ No new payment modes, GST rates, `Refund/Give` backend entries, or supplier/PO changes (b-06 semantics untouched)
- ❌ No backup envelope format change; the prefix rides the existing `store_settings` row in backup/restore
- ❌ No changes to checkout totals, FEFO, held bills, or the count-based sequence rule beyond substituting the prefix segment
- ❌ No new `PosApi` methods beyond `addCustomer`; no removal/rename of existing methods or error codes (one additive code, `max_customers`, per D8)

**Part–Whole Fragility:**
- **Migration 0007 / ensure_columns (invalidate):** if the column guard fails, DB open fails and the whole app is invalid — highest obligation priority; proven by the migration-cap cargo test.
- **Settings singleton merge (invalidate for settings+numbering):** `store_settings_update_core` merges partial input over the stored row; a prefix merge bug silently resets numbering/shops settings — must be atomic in one UPDATE.
- **addCustomer (degradable):** if creation fails, only the `+ Add` creation path degrades (inline typed error); existing customers, Walk-in (`customerId` absent), and khata flows remain sound.
- **Invoice numbering (invalidate):** a duplicated or reset sequence corrupts invoice identity — prefix changes must never reset the global sequence (D6).

**Allowed File Edits:**
- `apps/pos/src-tauri/src/lib.rs` — `customer_add` core/wrapper/handler, prefix in settings structs/fetch/merge/UPDATE + checkout-core prefix read, `MAX_CUSTOMERS`, `MaxCustomers` error variant, migration cap 6→7, cargo tests
- `apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql` — new migration (only the prefix column)
- `apps/pos/src/services/posApi.ts` — `NewCustomer` + `PosApi.addCustomer`, `TauriPosApi` invoke, `MockPosApi.addCustomer`, `StoreSettings.invoicePrefix` end-to-end (types, wire mappers, defaults/normalize, checkout numbering), `MAX_CUSTOMERS` + `'max_customers'`
- `apps/pos/tests/bridge.spec.ts` — 3-line parity-oracle fixture/expected update for the new `invoice_prefix`/`invoicePrefix` wire field (owned by T3, not T5)
- `apps/pos/src/App.tsx` — remove the tryAddCustomer cast/stub and call typed `api.addCustomer`; add Invoice Prefix field to `StoreSettingsSheet`
- `apps/pos/tests/b07.spec.ts` — rewrite the line-117 stub test into creation+auto-select; add settings-save/reload and prefixed-invoice-number tests

---

## 2. Locked Decisions & Proof Contract

| ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
|----|----------------------|-----------------|----------------------------|-------------|
| D1 | Rust `customer_add`: `customer_add_core(state, NewCustomer) -> PosResult<Customer>` + `#[tauri::command] customer_add` wrapper registered in `generate_handler!`; id=`new_id()` (Uuid v4), `credit_balance_paise=0`, `updated_at=now_iso()`, `device_id=DEVICE_ID`; single INSERT, returns the created row | `customer_add_core({name:"Asha Rao", phone:Some("9999999999")})` → ok Customer{creditBalancePaise:0}; txn DB shows exactly 1 new row | Name blank/whitespace, name >80 chars, phone non-empty with <10 or >15 digits → `invalid_amount`, 0 rows written | `cargo test` customer_add core tests (in-memory sqlx, row-count delta assertions) |
| D2 | TS contract: `interface NewCustomer { name: string; phone?: string }`; `PosApi.addCustomer(input: NewCustomer): Promise<Result<Customer>>` on Tauri AND Mock; Tauri invokes `'customer_add'` with `{ input }` and passes `Customer` camelCase wire through unchanged | `tauri.addCustomer({name:"Asha Rao", phone:"9999999999"})` resolves `Customer` with generated id | Mock/Tauri signature drift or snake_case leak (`credit_balance_paise` in TS value) | `just check` (tsc over both implementers) + mock Playwright D6/D13 flow + TN parity gate grep (mock cannot prove the Tauri invoke string/`{input}` shape) |
| D3 | `MockPosApi.addCustomer` applies the identical §4.2 guards, appends with `uid('c')` + `creditBalancePaise:0`, calls `save()`; the created customer survives `normalizeState` reload (new MockPosApi over same localStorage) | Create in mock → reload page → customer still in `listCustomers()` with balance 0 | Create returns ok but row absent after reload, or in-memory-only | Playwright b07 creation test across `page.reload()` + unit-level normalize round-trip in test |
| D4 | Prefix persistence (Rust): migration `0007` adds `store_settings.invoice_prefix TEXT NOT NULL DEFAULT 'INV'`; `ensure_columns` gains the same guarded ALTER for legacy DBs; `MAX_MIGRATION_VERSION` 6→7 (assert tests updated in same task); `StoreSettings.invoice_prefix: String` and `StoreSettingsRow.invoice_prefix: String`, but `NewStoreSettings.invoice_prefix: Option<String>` (partial merge requires Option; a plain `String` would break prefix-less updates); `fetch_store_settings` SELECT/`store_settings_update_core` merge+UPDATE carry the field (merge rule: `None` keeps stored, `Some("")`/whitespace → `'INV'`, else normalized per §4.2) | Legacy DB at v6 → init_db → column exists default `'INV'`; update `{invoice_prefix:Some("RK-STORE")}` → get returns `"RK-STORE"` after reopen | Fresh migration without guard (or guard without migration) fails cap test; prefixed value lost on get-after-update | `cargo test migrations_apply_with_pragmas_and_version_cap` + settings round-trip core test + named legacy-guard test `legacy_db_ensure_columns_adds_invoice_prefix` (builds pre-0007 DB: settings row present, no column; runs init; asserts column exists with preserved `'INV'` default and existing row intact) |
| D5 | Prefix in TS settings contract: `StoreSettings.invoicePrefix: string` (non-null), `UpdateStoreSettingsInput.invoicePrefix?: string`, `RustStoreSettings.invoice_prefix?`/`RustNewStoreSettings.invoice_prefix?` (optional on wire for pre-0007 payloads), `toStoreSettings` defaults missing → `'INV'`, `fromNewStoreSettings` maps only when key present; Mock `defaultStoreSettings()` + `normalizeState` + `updateStoreSettings` carry it with the same empty→`'INV'` rule | `updateStoreSettings({invoicePrefix:" bill "})` → stored/returned `"BILL"`; `getStoreSettings()` after reload in mock still `"BILL"` | Wire mapper drops the field (always `'INV'` on Tauri path) or mock-only persistence | `just check` + Playwright settings save → reload → reopen sheet shows saved prefix (mock); cargo round-trip (D4) for Tauri |
| D6 | Sequential numbering with prefix: sequence source is unchanged — Rust `COUNT(*)+1` inside the checkout transaction, Mock persisted `invoiceSeq+1` — only the rendering changes to `{PREFIX}-{SEQ:04}` (min-width 4, grows past 9999); changing the prefix does NOT reset the sequence; prefix is read from persisted settings inside the same checkout (Rust: transaction-local `fetch_store_settings`; Mock: `state.storeSettings`) | Settings prefix `RK-STORE`, 2 prior invoices → next checkout invoiceNo `"RK-STORE-0003"`; then prefix→`INV` → next is `"INV-0004"` | Prefix change resets seq to 1 (duplicate numbers), or mock and Rust diverge on format | `cargo test --lib invoice_prefix` checkout-prefix test (playbook Run Command) + Playwright: set prefix, complete a mock checkout, History/receipt shows `{PREFIX}-0001` |
| D7 | App wiring: `tryAddCustomer` cast/stub deleted; a typed helper calls `api.addCustomer({name, phone})` directly, surfaces `res.error.message` inline, and on `ok` refreshes customers and auto-selects the new customer in checkout combobox (and shows it in Customers list); `StoreSettingsSheet` gains an "Invoice Prefix" `TextInput` bound to `settings.invoicePrefix`, saved via the existing `updateStoreSettings` payload; "Settings saved" notice only on `ok` | Checkout: type new name → `+ Add` → fill Name/Phone → Create → combobox shows the new customer selected; settings: set prefix `BILL`, Save, reopen sheet → `BILL` | Stub message "Customer creation is not available yet" still reachable, or save-failure shows success notice | Playwright b07 rewritten D6/D13 test (create+select assertions) + settings prefix reload test |
| D8 | Bounds & typed failures (both adapters, identical codes): name/phone/prefix guards per §4.2; `MAX_CUSTOMERS = 10000` (TS + Rust consts) — at cap, `addCustomer` fails `{code:'max_customers'}` with 0 rows written; new code added to TS `PosApiErrorCode` union and Rust `PosApiErrorCode::MaxCustomers` (serde `max_customers`); validation failures reuse `invalid_amount` (existing settings-validation precedent) | 10001st addCustomer (mock seeded near cap via fixture state) → `max_customers`; blank name → `invalid_amount` | Cap check after INSERT, cap in only one adapter, or UI truncating silently instead of surfacing the typed error | `cargo test` cap/bounds tests + mock Playwright invalid-input inline-error assertions + T5 cap case (mock state seeded at `MAX_CUSTOMERS` → next create fails `max_customers` inline, customer count unchanged — catches a missing/off-by-one mock cap) |

**Hard-Stop BLOCKED Rule:**
Any task that adds `PosApi` methods beyond `addCustomer`, changes existing error codes, touches GST rates/totals math, or alters tables other than the `invoice_prefix` column is **BLOCKED** — stop and report; do not improvise.

---

## 3. Locked Interfaces & Data Model

### 3.1 Unique Identity & Tenant Scope
- **Customer identity:** `customers.id` TEXT PK, Uuid v4 (`new_id()` Rust / `uid('c')` Mock — mock ids keep the existing prefix convention). No tenant/namespace (single-store POS, unchanged). Phone is NOT unique: duplicate `(name, phone)` creates a second row with a distinct id.
- **Settings identity:** singleton row `store_settings.id = '1'` (both adapters); `invoicePrefix` lives only there — no per-user/per-invoice override.
- **Invoice identity:** `id` PK unchanged; `invoiceNo = {invoicePrefix}-{seq:04}` is display identity, sequence is global across prefixes (see D6).

### 3.2 Core Invariants (Immutable)
```ts
// Monetary/customer semantics unchanged from b-07 §3.2; additions:
export interface NewCustomer { name: string; phone?: string }
export const MAX_CUSTOMERS = 10000;
// StoreSettings gains: readonly invoicePrefix: string;  // non-null, default "INV"
// UpdateStoreSettingsInput gains: invoicePrefix?: string;
// PosApi gains: addCustomer(input: NewCustomer): Promise<Result<Customer>>;
// PosApiErrorCode gains: 'max_customers'
```
```rust
// lib.rs additions (signatures frozen by T1):
pub struct NewCustomer { pub name: String, pub phone: Option<String> } // snake_case wire
async fn customer_add_core(state: &DbState, input: NewCustomer) -> PosResult<Customer>
pub const MAX_CUSTOMERS: i64 = 10000;
pub const MAX_MIGRATION_VERSION: i64 = 7; // was 6
// StoreSettings.invoice_prefix: String (non-null); StoreSettingsRow.invoice_prefix: String;
// NewStoreSettings.invoice_prefix: Option<String> (None = keep stored value, partial-merge rule of D4)
```

### 3.3 Swappable Adapters (the only seams that may differ)
| Adapter | Interface | Implementation Location |
|---------|-----------|------------------------|
| `CustomerCreate` | `addCustomer(input: NewCustomer) -> Result<Customer>` | Rust `customer_add_core`+IPC `customer_add` (Tauri) / `MockPosApi.addCustomer` (mock); App calls the one `PosApi` method |
| `SettingsPrefix` | `getStoreSettings`/`updateStoreSettings` carry `invoicePrefix` | SQLite singleton (Tauri) / MockState.storeSettings in localStorage (mock) |
| `InvoiceNumbering` | `checkout` renders `invoiceNo` from persisted settings + unchanged sequence source | Rust checkout tx (`COUNT(*)+1`) / Mock `invoiceSeq+1` |

### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
| Failure Mode | Where | Typed Error / Fail-Closed Behavior |
|--------------|-------|-----------------------------------|
| **Uninitialized** | No `store_settings` row id='1' (fresh/legacy DB or cleared mock state) | `store_settings_get_core` seeds the singleton with `invoice_prefix='INV'` (existing behavior extended); Mock `normalizeState` defaults `invoicePrefix:'INV'`. Never a throw, never an empty prefix |
| **Expired/Deleted** | `checkout`/`recordPayment`/`listKhata` with a non-null `customerId` absent from customers (pre-existing b-07 rule) | Fail closed `{code:'not_found', message:'Customer not found'}`, inline error, no invoice/khata row; `addCustomer` never resurrects or overwrites an existing id (server-generated ids only) |
| **Forbidden Combinations** | (a) Invalid create: blank/>80-char name or bad phone digits → `invalid_amount`, 0 rows. (b) At `MAX_CUSTOMERS` → `max_customers`, 0 rows. (c) Invalid prefix (charset/length after normalize) → `invalid_amount`, settings row unchanged. (d) Pre-existing: Advance (`creditBalancePaise < 0`) + `credit_khata` → `invalid_payment_mode`, checkout blocked | All return `Result` errors (never panic/throw); UI shows the message inline and keeps the form open |

---

## 4. Boundary Contracts & Limits

### 4.1 Internal Seam Invariants (unchanged unless listed)
| Boundary | Precondition | Postcondition | Max Bound | Typed Error |
|----------|--------------|---------------|-----------|-------------|
| `customer_add` (new) | NewCustomer passes §4.2 guards; `COUNT(customers) < MAX_CUSTOMERS` | Exactly 1 new `customers` row, balance 0, returned row == stored row | `MAX_CUSTOMERS=10000` | `invalid_amount`, `max_customers` |
| `store_settings_update` (extended) | Prefix, if present, normalizes per §4.2 (empty→`'INV'`) | Singleton row updated atomically; all other fields preserved per existing partial-merge rules | prefix ≤16 chars | `invalid_amount` |
| `checkout` (numbering only) | Cart valid; existing customer/payment-mode rules unchanged | `invoiceNo = {prefix}-{seq:04}` with seq from the pre-existing source; totals/FEFO untouched | seq grows unbounded (min-width 4) | unchanged (`empty_cart`, `not_found`, `invalid_payment_mode`, ...) |
| `recordPayment` / `listKhata` | `customerId` exists | unchanged | — | `invalid_amount`, `not_found` |

### 4.2 Untrusted Input Bounds (identical in Rust and Mock)
| Input | Parser / Guard | Max Bound | Error Path |
|-------|----------------|-----------|------------|
| New customer name | `trim()`; must be 1..=80 Unicode code points (`chars().count()` Rust / `[...name].length` TS — NOT JS UTF-16 `.length`) | 80 code points | `invalid_amount` "Customer name is required" / "Customer name too long" |
| New customer phone | strip non-digits; empty → stored `""`; else 10..=15 digits | 15 digits | `invalid_amount` "Invalid phone" |
| Customer count | `COUNT(customers) >= MAX_CUSTOMERS` checked before INSERT, inside the same operation | 10000 | `max_customers` "Maximum customers reached (10000)" |
| Invoice prefix | `trim()` → uppercase; empty → `"INV"`; else regex `^[A-Z0-9][A-Z0-9-]{0,15}$` | 16 chars | `invalid_amount` "Invalid invoice prefix" |
| Shop name (existing) | unchanged guards | — | `invalid_amount` (existing) |

### 4.3 Exact Typed Errors (additive only)
```ts
export type PosApiErrorCode =
  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  | 'not_found' | 'empty_cart' | 'customer_required'
  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers'   // NEW in b-07b
  | 'not_implemented' | 'printer_not_configured'
  | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict';
```
Rust mirror: `PosApiErrorCode::MaxCustomers` (serde snake_case → `max_customers`). No other code changes. UI surfaces create/settings errors inline (never global toast), matching b-07 D10.

### 4.4 Environment Assumptions (Each with Check/Fallback)
| Assumption | Check / Fallback |
|------------|------------------|
| Migrations apply in order 0001→0007 on fresh and upgraded DBs | `cargo test migrations_apply_with_pragmas_and_version_cap` (version==7) + `ensure_columns` guard for pre-0007 legacy DBs |
| Mock localStorage available in Playwright | existing storage try/catch; if unavailable, mock falls back to in-memory and reload-persistence test fails closed (test asserts reload visibility, never silently passes) |
| Existing 5-seed customer counts in b07 D6/D7/D8 test unaffected | creation test uses its own fresh page/context flow; chip-count assertions run before any creation in that test file's flow |
| Astryx doctor/build gate | `npm run build && npx astryx doctor --built dist` in T1/T4/TN verify; failure blocks delivery |

---

**Handoff:** Spec is `DONE`. Worker verified (just verify exit 0) and Final Reviewer (agy) Audit Round 2 PASS, blocking: 0.

## 5. Factored Execution Tasks

| ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
|----|-------|------|------------|---------------|----------------|
| T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (NewCustomer, addCustomer, invoicePrefix wire, MAX_CUSTOMERS/max_customers, migration 0007 naming); no file writes — downstream isolated tasks implement within these signatures and must not change them. | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
| T2_impl_rust | Rust backend: `customer_add_core`+wrapper+handler registration; `invoice_prefix` column via migration 0007 + ensure_columns guard + cap 7 (incl. assert-test updates); prefix through settings structs/fetch/merge/UPDATE; checkout-core prefix rendering; `MAX_CUSTOMERS`/`MaxCustomers`; cargo tests for D1/D4/D6/D8 incl. named `legacy_db_ensure_columns_adds_invoice_prefix` (failing-test-first, real in-memory sqlx). | isolated | T1_interface_lock | apps/pos/src-tauri/src/lib.rs, apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql | `bash -c 'cd apps/pos/src-tauri && cargo test'` |
| T3_impl_posapi_ts | TS API layer (incl. bridge parity oracle fixture): `NewCustomer`, `PosApi.addCustomer`, `'max_customers'` + `MAX_CUSTOMERS`; `TauriPosApi` `customer_add` invoke; `MockPosApi.addCustomer` (identical §4.2 guards, `save()`); `invoicePrefix` through StoreSettings/Update/Rust wire types + to/from mappers + defaults/normalize/update + checkout numbering. | isolated | T1_interface_lock | apps/pos/src/services/posApi.ts, apps/pos/tests/bridge.spec.ts | `just check` |
| T4_impl_app | App UI: delete tryAddCustomer cast/stub, typed `api.addCustomer` helper with inline error + auto-select on success (checkout and Customers); `StoreSettingsSheet` Invoice Prefix TextInput persisted via existing save payload, shown only on ok. | isolated | T1_interface_lock, T3_impl_posapi_ts | apps/pos/src/App.tsx | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
| T5_b07b_e2e_tests | Playwright (mock): rewrite b07.spec.ts:117 stub test → create customer via checkout +Add (and/or Customers form) asserting creation + auto-select + reload persistence; invalid name/phone inline errors; cap case seeding mock localStorage at MAX_CUSTOMERS=10000 asserting next create fails `max_customers` inline with count unchanged; settings: save Invoice Prefix → reload → reopen shows it; checkout invoiceNo uses saved prefix. Keep D6/D7/D8 seed-count test intact. | isolated | T1_interface_lock, T3_impl_posapi_ts, T4_impl_app | apps/pos/tests/b07.spec.ts | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts'` |
| TN_integration_seam | Cross-slice wiring: Rust customer_add/prefix ↔ TS adapters ↔ App ↔ mock e2e compose without drift (incl. migration cap and the deterministic parity gate in Verify: `customer_add` invoke in posApi.ts + `async fn customer_add`, `customer_add,` registration and `invoice_prefix` in lib.rs + `invoice_prefix` wire key in posApi.ts). The full `just verify` suite is run by the orchestrator outside the packet (packet commands cap at 120s); this seam verify stays fast and deterministic. Zero-write seam check. | shared | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b07b_e2e_tests | [] | `just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "customer_add" apps/pos/src/services/posApi.ts && grep -q "async fn customer_add" apps/pos/src-tauri/src/lib.rs && grep -q "customer_add," apps/pos/src-tauri/src/lib.rs && grep -q "invoice_prefix" apps/pos/src/services/posApi.ts && grep -q "invoice_prefix" apps/pos/src-tauri/src/lib.rs` |

---

**Status:** DONE — Worker verification passed; Audit Round 2 PASS (blocking: 0). Hygiene follow-ups H1–H4 logged in b-07b-audit.md.
