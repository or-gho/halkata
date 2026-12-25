---
batch_id: "b-10"
status: "DONE"
rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
scout_digest: ".agent/plan/b-10-scout.md"
architect_verify: none
referenced_skills: [".agent/skill/pos-ui-astryx/SKILL.md", ".agent/skill/customer-settings-verify/SKILL.md", ".agent/skill/licensing-verify/SKILL.md"]
verify_triage: "triggered:.agent/skill/licensing-verify/SKILL.md"
term_bindings:
  lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
  sync: "parity between Rust/Tauri SQLite license state and MockPosApi localStorage mock on the same inputs; not distributed consensus"
  atomic: "one SQLite transaction for license key write/lease update; partial writes never visible"
  cache: "no caching layer is introduced; MockPosApi localStorage state is the mock system of record, read through normalizeState on load"
  timeout: "no timers or retries are introduced; every call resolves or returns a typed Result<_, PosApiError>"
  retry: "the UI never auto-retries a failed license check/refresh; the user may resubmit, producing a new attempt"
  valid: "an input passes the §4.2 parser guard (key base64-decodes, signature verifies against compiled-in public key); never 'correct' in a business sense"
assumptions:
  - "Ed25519 signature verification available via 'ed25519-dalek = 2' crate added to Cargo.toml | check/fallback: cargo check builds the new crate; if crate unavailable, b-10 BLOCKED back to sutra"
  - "SQLite migrations apply in order; migration 0010 adds license_keys + leases tables | check/fallback: cargo test migrations_apply_with_pragmas_and_version_cap (cap=10) + legacy guard tests"
  - "MockPosApi localStorage mirrors Rust license state for Playwright | check/fallback: persistence test fails closed if localStorage unavailable"
  - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects verified at targeted b-10 run startup"
  - "System clock is UTC-epoch based; monotonic guard compares now against last_seen | check/fallback: fixed-epoch boundary tests in Rust and TS"
tasks:
  - id: T1_interface_lock
    mode: shared
    priority: primary
    depends_on: []
    allowed_paths: []
    forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**"]
    verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  - id: T2_impl_rust
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/Cargo.toml", "apps/pos/src-tauri/Cargo.lock", "apps/pos/src-tauri/tauri.conf.json", "apps/pos/src-tauri/migrations/0010_b10_license_lease.sql"]
    forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos/src-tauri && cargo test --lib'"
  - id: T3_impl_posapi_ts
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src/services/posApi.ts"]
    forbidden_paths: ["apps/pos/src-tauri/**", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  - id: T4_impl_app
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T3_impl_posapi_ts]
    allowed_paths: ["apps/pos/src/App.tsx"]
    forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  - id: T5_b10_tests
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app]
    allowed_paths: ["apps/pos/tests/b10.spec.ts", "apps/pos/tests/b08.spec.ts", "apps/pos/tests/b09.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/b05.spec.ts", "apps/pos/tests/pos.spec.ts", "apps/pos/tests/property.spec.ts", "apps/pos/tests/b03.spec.ts", "apps/pos/tests/b031.spec.ts", "apps/pos/tests/b04.spec.ts"]
    forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**"]
    verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b10.spec.ts'"
  - id: TN_integration_seam
    mode: shared
    priority: primary
    depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b10_tests]
    allowed_paths: []
    forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
    verify: "just check && cd apps/pos && npm run build && npx astryx doctor --built dist && cd ../.. && grep -q \"license_keys\" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q \"leases\" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q \"LICENSE_PUBLIC_KEY\" apps/pos/src-tauri/src/lib.rs && grep -q \"license_check_core\" apps/pos/src-tauri/src/lib.rs && grep -q \"license_verify_core\" apps/pos/src-tauri/src/lib.rs && grep -q \"ed25519-dalek\" apps/pos/src-tauri/Cargo.toml && grep -q \"licenseCheck\" apps/pos/src/services/posApi.ts && grep -q \"licenseVerify\" apps/pos/src/services/posApi.ts && grep -q \"licenseLease\" apps/pos/src/services/posApi.ts && grep -q \"licenseRefresh\" apps/pos/src/services/posApi.ts && grep -q \"Round-off (paise)\" apps/pos/src/App.tsx && grep -q \"Incl. CGST\" apps/pos/src/App.tsx && grep -q \"MAX_HELD_BILLS\" apps/pos/src/App.tsx"
---

## 1. Context, Scope Fence & Fragility

**Target Module:** `apps/pos` full stack — Rust/Tauri backend (`src-tauri/src/lib.rs`, `migrations/0010_b10_license_lease.sql`), TS API adapters (`src/services/posApi.ts`: `TauriPosApi` + `MockPosApi`), App UI (`src/App.tsx`). Closes batch b-10: Google Account = backup only (decoupled from licensing), key-only billing gate on `/bill`, Ed25519-signed license key/lease local verification, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Unblocked vs Gated matrix, UI/layout changes.

**Allowed Dependencies:**
- Rust: `sqlx` SQLite, `ed25519-dalek = "2"` + `base64 = "0.22"` crates added to Cargo.toml (pinned), existing checkout transaction, `PosResult` typed errors, `generate_handler!` IPC pattern
- TS: existing `MockPosApi.save()`/`normalizeState`, `TauriPosApi` invoke wiring, `toStoreSettings` mappers, existing StoreSettingsSheet + BillScreen + CheckoutSheet + Receipt UI
- UI: Astryx primitives/tokens only (`pos-ui-astryx` skill)

**Forbidden Scope (Hard Fence):**
- ❌ NO server-side OAuth, NO `google_sub` ↔ license binding, NO `/v1/license/refresh` sync per-bill check (Cloudflare Worker is optional, async-only)
- ❌ NO prices, payment links, or web-checkout CTAs inside the APK (anti-steering: neutral copy only)
- ❌ NO change to GST math/totals/round-off from b-09; receipt keeps GST-inclusive `Incl. CGST`/`Incl. SGST` + adds `Due`/`On Khata` + `Credit-Khata` for credit_khata
- ❌ NO change to Google Drive Sync behavior (stays backup-only, works without license)
- ❌ Schema additions limited to: `license_keys` table + `leases` table (migration 0010); no other table/column changes
- ❌ NO b-11+ work; b-10 is the licensing/auth boundary batch

**Part–Whole Fragility:**
- **Migration 0010 + license schema (invalidate):** if license tables/migrations missing, DB open/checkout fails — highest priority; proven by migration-cap + guard cargo tests.
- **Ed25519 verification (invalidate):** wrong public key / crate mismatch breaks all license verification — proven by signature round-trip cargo test.
- **License gate (degradable):** if gate misbehaves only `/bill` new-bill creation degrades; History/Stock/Khata/Drive/Offline Backup remain sound.
- **Clock-rollback guard (invalidate for temporal):** wrong monotonic comparison allows replay/rollback abuse — proven by fixed-epoch boundary tests.
- **UI layout (degradable):** layout regressions don't break billing logic; visual-only.

**Allowed File Edits:**
- `apps/pos/src-tauri/migrations/0010_b10_license_lease.sql` — new migration (license_keys, leases tables)
- `apps/pos/src-tauri/Cargo.toml` + `apps/pos/src-tauri/Cargo.lock` — add `ed25519-dalek = "2"` and `base64 = "0.22"` crates (exact, pinned; lockfile auto-updated by cargo)
- `apps/pos/src-tauri/src/lib.rs` — `ed25519-dalek` verify, license key verify/lease/refresh commands, lease store/retrieve/update, clock-rollback guard, checkout gate integration, cargo tests
- `apps/pos/src-tauri/tauri.conf.json` — capabilities for Cloudflare refresh server HTTP (optional, async-only, never sync per-bill)
- `apps/pos/src/services/posApi.ts` — `licenseCheck`/`licenseLease`/`licenseRefresh` PosApi methods, `402`/`403` codes (`LICENSE_EXPIRED`, `ENTITLEMENT_REQUIRED`, `CLOCK_ROLLBACK`), MockPosApi license state + normalizeState, settings max_held_bills UI field
- `apps/pos/src/App.tsx` — single top-bar Light↔Dark toggle (Stone/Y2K moved to Account→Settings), 4-tab bottom bar Bill/Stock/Khata/Acc, bill history drawer from Bill header, Account page flat rows + default-closed Account accordion (Drive Sync + Offline Backup), Insights overlap fix, Held Bills strip keeps hardcoded `MAX_HELD_BILLS=3`; Settings UI shows display-only 1–10 selector, pinned Search products + barcode composer, checkout `+ Add new customer` before Selector, inventory `26.25rem` clamp override >768px, `/bill` render-time gate + key-entry UI, neutral anti-steering copy
- `apps/pos/tests/b10.spec.ts` (new; created by T5, forbidden to T2–T4) + minimal updates to existing tests asserting old behavior

---

## 2. Locked Decisions & Proof Contract

| ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
|----|----------------------|-----------------|----------------------------|-------------|
| D1 | Google Account = backup only: existing Google Sign-In stays for drive.appdata; zero server-side OAuth; no `google_sub` ↔ license binding; Drive Sync works without any license key | Google Drive backup/restore works with no license key installed | Any license check before Drive backup; any server OAuth flow; google_sub stored/checked | Playwright b-10: backup with no license; `just check` (no OAuth code) |
| D2 | Key-only billing gate on `/bill`: creating a new bill requires a valid Ed25519-signed license key/lease; missing/expired/rolled-back → neutral key-entry or expired notice in BillScreen render-time (not route redirect) | BillScreen shows "Enter your license key" when no key; valid key → bill creation works; expired key → neutral notice | Bill creation allowed without key; gate crashes app; route redirect instead of inline notice | Playwright b-10: gate on /bill render; cargo license-verify test |
| D3 | Ed25519-signed license key/lease verified locally in Rust (compiled-in public key); 14-day offline lease; signed JSON lease `{issued_at, expires_at, plan}` decoded after signature verify | Valid signed lease → bill creation allowed; tampered lease → `invalid_amount` signature verify fails; 14-day expired → `LICENSE_EXPIRED` | Unsigned/modified lease accepted; key verified against wrong public key | cargo signature round-trip test; Playwright tampered-key rejection |
| D4 | Monotonic/clock-rollback guard (`CLOCK_ROLLBACK`): lease stores `last_seen`; rejects if system clock moves backward from last_seen; 14-day expiry compared against now | Clock set back after lease start → `CLOCK_ROLLBACK` error, bill blocked; normal forward time → works | Clock rollback accepted; lease expiry ignored | cargo fixed-epoch boundary test (25-26/26-27 style epochs) |
| D5 | Typed errors `402`/`403`: `LICENSE_EXPIRED`, `ENTITLEMENT_REQUIRED`, `CLOCK_ROLLBACK` as PosApiErrorCode codes (TS union + Rust snake_case serde); messages exact per §4.3; UI surfaces inline, never toast | Expired key → `402 LICENSE_EXPIRED` + neutral copy; missing key → `403 ENTITLEMENT_REQUIRED`; rollback → `CLOCK_ROLLBACK` | Wrong code mapping; generic error; toast instead of inline | cargo error-code tests; Playwright inline-error assertions |
| D6 | Neutral anti-steering UI: copy *"Your key has expired; visit the account manager for more info."* (neutral, no steering); ZERO prices/payment links/web-checkout CTAs inside APK; optional `Ultra` badge reserved for future AI (`Coming soon`); no `Free` badge | Expired notice shows neutral copy only; no `wa.me`/checkout URL rendered | Any price/URL/CTA in license notice; `Free` badge shown | Playwright text assertions; grep for `http`/`wa.me` in license UI |
| D7 | Free/Unblocked vs Gated matrix: History/Stock/Khata/SQLite reads/migrations/Drive Sync/Offline Backup always open (no license); only new-bill creation on `/bill` gated | Khata/Stock/History accessible with no license; Drive backup works without key; new bill blocked without key | Stock/Khata blocked without license; Drive Sync requires license | Playwright matrix tests; cargo gate tests |
| D8 | max_held_bills: keep hardcoded `MAX_HELD_BILLS=3` (no DB column change); settings UI shows configurable range 1–10 (frontend-only default 3) but the held-bills strip always uses hardcoded 3 — UI setting is display/preference only | Settings UI shows range 1–10 default 3; held-bills strip shows max 3 regardless of UI selection | Held-bills strip uses UI setting value; new DB column added; strip ignores MAX_HELD_BILLS | `just check`; Playwright settings UI; held-bills count ≤3 always |
| D9 | Receipt labels: `Due`/`On Khata` badge + `Credit-Khata` payment label for `credit_khata` (b-08 work preserved); GST-inclusive `Incl. CGST`/`Incl. SGST` math unchanged from b-09 | credit_khata receipt → `On Khata` badge + `Credit-Khata` line + `Incl. CGST`/`Incl. SGST` | `Paid` green badge for khata; bare `CGST`/`SGST`; totals change | Playwright receipt test; b-09 receipt test still passes |

**Hard-Stop BLOCKED Rule:**
Any task that adds server-side OAuth, `google_sub`↔license binding, sync per-bill license check, prices/payment links/CTAs in APK, GST/totals/round-off math change, schema beyond `license_keys`+`leases`, or new Cargo crate that fails `cargo check` is **BLOCKED** — stop and report to sutra; do not improvise.

---

## 3. Locked Interfaces & Data Model

### 3.1 Unique Identity & Tenant Scope
- **License identity:** `license_keys.id` PK, Ed25519-signed JSON lease `{issued_at, expires_at, plan}` stored as text; single shop (no tenant); `leases.id` PK references license key by value.
- **Settings identity:** singleton `store_settings.id = '1'`; no license fields added to StoreSettings (license state separate table).
- **Key source:** compiled-in Ed25519 public key constant in Rust lib.rs (D3).

### 3.2 Core Invariants (Immutable)
```ts
// posApi.ts (signatures frozen by T1):
export type LicenseStatus = 'valid' | 'expired' | 'missing' | 'clock_rollback';
export interface LicenseKey { key: string; issued_at: string; expires_at: string; plan: string; signature: string }
export interface Lease { license_key: string; last_seen: string; expires_at: string }
export interface LeaseInput { license_key: string } // last_seen derived from injected now; expires_at from verified JSON lease
export interface LicenseCheckResult { status: LicenseStatus; errorCode?: 'LICENSE_EXPIRED' | 'ENTITLEMENT_REQUIRED' | 'CLOCK_ROLLBACK'; message: string }
export const LICENSE_EXPIRED = 'LICENSE_EXPIRED';
export const ENTITLEMENT_REQUIRED = 'ENTITLEMENT_REQUIRED';
export const CLOCK_ROLLBACK = 'CLOCK_ROLLBACK';
export const LICENSE_GRACE_DAYS = 14;
// PosApiErrorCode gains: 'license_expired', 'entitlement_required', 'clock_rollback'
// MockPosApi gains: licenseKey?: string; lease?: Lease; licenseState in normalizeState
// PosApi methods: licenseCheck(): Promise<LicenseCheckResult> (0-arg, reads stored license_keys+leases, ENTITLEMENT_REQUIRED when empty); licenseVerify(key: string) -> Promise<LicenseCheckResult> (Ed25519 verify + upsert license_keys+initial leases); licenseLease(input: LeaseInput) -> Promise<Lease>; licenseRefresh(key: string) -> Promise<LicenseCheckResult>
// Wire error codes are UPPER_SNAKE ('LICENSE_EXPIRED' etc.); internal Rust serde + TS PosApiErrorCode union use snake_case
// HTTP mapping: ENTITLEMENT_REQUIRED=403, LICENSE_EXPIRED=402, CLOCK_ROLLBACK=403
```
```
```rust
// lib.rs (signatures frozen by T1):
pub struct LicenseKeyInput { pub key: String } // snake_case wire; raw key text, NOT base64
pub struct Lease { pub id: String; pub license_key: String; pub last_seen: String; pub expires_at: String } // ISO-8601 UTC TEXT, matches SQL
pub struct LeaseInput { pub license_key: String } // last_seen derived from injected now, expires_at from verified JSON lease
pub struct LicenseCheckOutput { pub status: String; pub error_code: Option<String>; pub message: String } // error_code: UPPER_SNAKE wire code ('LICENSE_EXPIRED' etc.)
pub const LICENSE_GRACE_DAYS: i64 = 14;
// Compiled-in Ed25519 public key: LICENSE_PUBLIC_KEY: [u8; 32] (raw ed25519 public key bytes)
// License key wire encoding: `<b64url_json>.<b64url_sig>` — base64url(JSON lease) dot base64url(64-byte Ed25519 signature over raw JSON bytes)
// Test seam: `verify_with_key(pub_key: &[u8; 32], msg: &[u8], sig: &[u8; 64]) -> bool` injectable for cargo test round-trip signing
// `now: i64` injected into *_core for D4 fixed-epoch tests (t0+14d, t0+14d+1s, last_seen-1s)
// CLOCK_ROLLBACK rule: both license_check_core and license_lease_core fail closed when now < stored last_seen; advance last_seen on forward progress
async fn license_check_core(state: &DbState, now: i64) -> PosResult<LicenseCheckOutput>
async fn license_verify_core(state: &DbState, input: LicenseKeyInput, now: i64) -> PosResult<LicenseCheckOutput> // atomically upserts license_keys + initial leases row
async fn license_lease_core(state: &DbState, input: LeaseInput, now: i64) -> PosResult<Lease>
async fn license_refresh_core(state: &DbState, input: LicenseKeyInput, now: i64) -> PosResult<LicenseCheckOutput>
// Tauri commands: license_check, license_verify, license_lease, license_refresh (snake_case, 1:1 with PosApi.invoke)
// PosApiErrorCode gains: LicenseExpired, EntitlementRequired, ClockRollback (serde snake_case -> license_expired, entitlement_required, clock_rollback)
```
```sql
-- migrations/0010_b10_license_lease.sql (exact schema additions)
CREATE TABLE IF NOT EXISTS license_keys (
  id TEXT PRIMARY KEY,
  key_text TEXT NOT NULL UNIQUE,
  issued_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  plan TEXT NOT NULL,
  signature TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS leases (
  id TEXT PRIMARY KEY,
  license_key TEXT NOT NULL REFERENCES license_keys(key_text),
  last_seen TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_leases_license_key ON leases(license_key);
```

### 3.3 Swappable Adapters (the only seams that may differ)
| Adapter | Interface | Implementation Location |
|---------|-----------|------------------------|
| `LicenseCheck` | `licenseCheck() -> LicenseCheckResult` (0-arg, reads stored license_keys+leases, ENTITLEMENT_REQUIRED when empty) | Rust `license_check_core`+IPC `license_check` (Tauri) / `MockPosApi.licenseCheck` (mock) |
| `LicenseVerify` | `licenseVerify(key: string) -> LicenseCheckResult` (Ed25519 verify + upsert license_keys+initial leases) | Rust `license_verify_core`+IPC `license_verify` (Tauri) / `MockPosApi.licenseVerify` (mock) |
| `LicenseLease` | `licenseLease(input: LeaseInput) -> Lease` (now-driven monotonic last_seen) | Rust `license_lease_core`+IPC `license_lease` (Tauri) / `MockPosApi.licenseLease` (mock) |
| `LicenseRefresh` | `licenseRefresh(key: string) -> LicenseCheckResult` (optional Cloudflare HTTP from Rust) | Rust `license_refresh_core`+IPC `license_refresh` (Tauri) / `MockPosApi.licenseRefresh` (mock) |
| `BillingGate` | render-time check on `/bill` new-bill creation via 0-arg `api.licenseCheck()` | BillScreen calls `api.licenseCheck()`; shows key-entry/neutral notice inline |

### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
| Failure Mode | Where | Typed Error / Fail-Closed Behavior |
|--------------|-------|-----------------------------------|
| **Uninitialized** | No `license_keys` row (fresh DB) | `license_check` returns `ENTITLEMENT_REQUIRED` "No license key installed; visit the account manager for more info."; BillScreen shows key-entry UI; no crash |
| **Expired/Deleted** | `now >= expires_at`; or license key deleted | `LICENSE_EXPIRED` "Your key has expired; visit the account manager for more info."; BillScreen shows neutral expired notice; bill creation blocked |
| **Forbidden Combinations** | (a) `now < stored_last_seen` → `CLOCK_ROLLBACK`; (b) `credit_khata` without license → same gate as any new bill; (c) valid key + future expires → works | (a) `CLOCK_ROLLBACK` "Clock moved backward; license check blocked." error, bill blocked; (b) blocked by gate (D7); (c) works normally |
| **(d) Tampered/invalid signature** | `licenseVerify(key)` with bad signature | `invalid_amount` "Invalid license key signature."; 0 rows written; key-entry UI shown |

---

## 4. Boundary Contracts & Limits

### 4.1 Internal Seam Invariants (unchanged unless listed)
| Boundary | Precondition | Postcondition | Max Bound | Typed Error |
|----------|--------------|---------------|-----------|-------------|
| `license_verify` | Key string non-empty; base64-decodes; signature verifies against compiled-in public key | Returns `valid` + parsed lease `{issued_at, expires_at, plan}` or exact typed error | key ≤ 1024 chars | `invalid_amount` (bad signature), `LICENSE_EXPIRED` |
| `license_lease` | license_key exists; last_seen >= stored last_seen (monotonic) | Updates `last_seen`/`expires_at`; returns lease | lease expires_at within 14 days of issued_at | `CLOCK_ROLLBACK`, `ENTITLEMENT_REQUIRED` |
| `checkout` (gate seam) | Valid cart; license check passes | Bill created; invoice numbering per b-09; khata charge if credit_khata | existing MAX_* bounds | `ENTITLEMENT_REQUIRED`, `LICENSE_EXPIRED`, `CLOCK_ROLLBACK` |
| `store_settings_update` (max_held_bills UI only) | max_held_bills UI range 1–10; no DB write | Frontend-only setting; persisted localStorage | 1–10 | none (UI validation) |
| `license_refresh` | optional; key valid | calls Cloudflare Worker HTTP (Rust side); returns refreshed check | never called per-bill | network errors → cached lease still valid |

### 4.2 Untrusted Input Bounds
| Input | Parser / Guard | Max Bound | Error Path |
|-------|----------------|-----------|------------|
| License key string | base64-decode; Ed25519 signature verify against compiled-in public key | 1024 chars | `invalid_amount` "Invalid license key signature" |
| Lease `issued_at`/`expires_at` | ISO-8601 UTC; `expires_at` > `issued_at`; `expires_at` - `issued_at` ≤ 14 days | 14 days | `invalid_amount` "Invalid lease dates" |
| `last_seen` | >= stored `last_seen` (monotonic) | now | `CLOCK_ROLLBACK` "Clock moved backward; license check blocked" |
| max_held_bills UI | integer 1..=10 | 10 | UI validation error (frontend-only) |

### 4.3 Exact Typed Errors (additive only)
Wire/display codes are UPPER_SNAKE (`LICENSE_EXPIRED`, `ENTITLEMENT_REQUIRED`, `CLOCK_ROLLBACK`); internal Rust serde + TS union use snake_case (`license_expired`, `entitlement_required`, `clock_rollback`) per existing convention.

```ts
export type PosApiErrorCode =
  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  | 'not_found' | 'empty_cart' | 'customer_required'
  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers'
  | 'not_implemented' | 'printer_not_configured'
  | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict'
  | 'license_expired' | 'entitlement_required' | 'clock_rollback';   // NEW in b-10
```

| Code | HTTP | Message (neutral anti-steering copy) | When |
|------|------|--------------------------------------|------|
| `ENTITLEMENT_REQUIRED` (`entitlement_required`) | 403 | "No license key installed; visit the account manager for more info." | No `license_keys` row; `license_check` called |
| `LICENSE_EXPIRED` (`license_expired`) | 402 | "Your key has expired; visit the account manager for more info." | `now >= expires_at` |
| `CLOCK_ROLLBACK` (`clock_rollback`) | 403 | "Clock moved backward; license check blocked." | `last_seen` < stored `last_seen` |
| `invalid_amount` | 400 | "Invalid license key signature." | Bad base64 / signature fails verify |
| `invalid_amount` | 400 | "Invalid lease dates." | `expires_at` ≤ `issued_at` or >14 days |

Rust mirror: `PosApiErrorCode::LicenseExpired` (`license_expired`), `::EntitlementRequired` (`entitlement_required`), `::ClockRollback` (`clock_rollback`). No other code changes.

### 4.4 Environment Assumptions (Each with Check/Fallback)
| Assumption | Check / Fallback |
|------------|------------------|
| Ed25519 crate builds + signature round-trip | `cargo check` fails if crate missing; round-trip cargo test signs/verifies known payload |
| Migration 0010 applies fresh + v9 | `cargo test migrations_apply_with_pragmas_and_version_cap` (cap=10) |
| Fixed epochs for clock boundary | Rust+TS tests: `t0` → valid; `t0+14d` → `LICENSE_EXPIRED`; `t0+14d+1s` → `LICENSE_EXPIRED`; `last_seen-1s` → `CLOCK_ROLLBACK`; normal forward time → works |
| Mock localStorage available | existing try/catch; persistence test fails closed |
| No new npm dependencies | `npm` package.json unchanged; `npm run build` gate |
| Playwright 390x844 + 1280x800 | verified at targeted run startup |
| Astryx doctor | `npm run build && npx astryx doctor --built dist` fails delivery closed |

---

**Handoff:** §§1–4 drafted from b-10 scout digest + 7 locked user decisions. `@pramana` triage `triggered` (.agent/skill/licensing-verify/SKILL.md authored, 30 lines, ≤15 rules, 5 trust laws, single Run Command). Goldfish Round 6 PASS (direct agy, blocking 0) → @mimansa §5 factored (T1-T5+TN; YAML tasks complete) → lint-spec PASS. **Awaiting human `approve` before dispatching worker.**

---

## 5. Factored Execution Tasks

Factoring note (shared-file constraint): T2 (Rust: lib.rs+Cargo.toml+tauri.conf.json+migration) and T3 (TS: posApi.ts) are disjoint and may run in parallel after T1; T4 (App.tsx UI) depends on T3's exported helpers and is chained after T3; T5 (tests) depends on all implementation slices; TN is the zero-write seam check. Per-task verify pair = the task's Run Command in the YAML/table + `.agent/skill/licensing-verify/SKILL.md` (T2/T3/T5), plus `.agent/skill/pos-ui-astryx/SKILL.md` for T4 UI styling. Existing test suites are oracle-locked: forbidden to T2–T4, editable only by T5. Every slice is failing-test-first: write the targeted failing test first (A1: T2 cargo tests; A2: T5 Playwright witness; A3: T4 UI gate tests owned by T5), confirm red, then implement to green before reporting.

| ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
|----|-------|------|------------|---------------|----------------|
| T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (licenseCheck()/licenseVerify()/licenseLease()/licenseRefresh(), LicenseCheckOutput, LicenseKeyInput, LICENSE_PUBLIC_KEY [u8;32], error codes license_expired/entitlement_required/clock_rollback, schema 0010 DDL, license_keys+leases tables, `now: i64` clock seam); no file writes; T5 creates tests/b10.spec.ts (forbidden to T2–T4) | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
| T2_impl_rust | Rust backend: migration 0010 (license_keys, leases tables + FK license_keys(key_text)); Cargo.toml/Cargo.lock add `ed25519-dalek = "2"` + `base64 = "0.22"`; tauri.conf.json capabilities for Cloudflare refresh HTTP; lib.rs: LICENSE_PUBLIC_KEY [u8;32], license_check_core/license_verify_core/license_lease_core/license_refresh_core with `now: i64` seam, Ed25519 verify + signed-JSON decode `<b64url_json>.<b64url_sig>`, clock-rollback guard (`now < last_seen` → CLOCK_ROLLBACK), checkout gate integration, license_verify upserts license_keys+initial leases, cargo tests (signature round-trip, fixed-epoch boundary, exhaustion rollback, migration cap 10, legacy guard) | isolated | T1_interface_lock | ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/Cargo.toml", "apps/pos/src-tauri/tauri.conf.json", "apps/pos/src-tauri/migrations/0010_b10_license_lease.sql"] | `bash -c 'cd apps/pos/src-tauri && cargo test --lib'` |
| T3_impl_posapi_ts | TS API/mock layer: `licenseCheck()`/`licenseVerify()`/`licenseLease()`/`licenseRefresh()` PosApi methods, error codes license_expired/entitlement_required/clock_rollback, MockPosApi licenseKey/lease/licenseState + normalizeState, settings max_held_bills UI field (range 1–10, frontend-only, hardcoded 3 used by strip) | isolated | T1_interface_lock | ["apps/pos/src/services/posApi.ts"] | `bash -c 'cd apps/pos && npx tsc --noEmit'` |
| T4_impl_app | App UI: single top-bar Light↔Dark toggle (Stone/Y2K moved to Account→Settings), 4-tab bottom bar Bill/Stock/Khata/Acc, bill history collapsible drawer from Bill header, Account page flat rows + default-closed Account accordion (Drive Sync + Offline Backup), Insights overlap fix, Held Bills strip hardcoded MAX_HELD_BILLS=3 with Settings UI display-only 1–10 selector, pinned Search products + barcode composer, checkout `+ Add new customer` before Selector, inventory `26.25rem` clamp override >768px, `/bill` render-time gate + key-entry UI, neutral anti-steering copy | isolated | T1_interface_lock, T3_impl_posapi_ts | ["apps/pos/src/App.tsx"] | `bash -c 'cd apps/pos && npx tsc --noEmit'` |
| T5_b10_tests | Playwright mock witnesses: new `tests/b10.spec.ts` for D1 (Google Drive without license), D2 (gate on /bill render), D3 (valid/tampered/expired key), D4 (clock-rollback boundary), D5 (typed errors 402/403 inline), D6 (neutral copy, zero prices/URLs/CTA), D7 (Free/Gated matrix), D8 (settings UI 1–10 selector), D9 (receipt Due/On Khata + Credit-Khata + Incl. CGST/SGST); minimal updates to existing tests b08/b09/b07/b05/pos/property | isolated | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app | ["apps/pos/tests/b10.spec.ts", "apps/pos/tests/b08.spec.ts", "apps/pos/tests/b09.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/b05.spec.ts", "apps/pos/tests/pos.spec.ts", "apps/pos/tests/property.spec.ts", "apps/pos/tests/b03.spec.ts", "apps/pos/tests/b031.spec.ts", "apps/pos/tests/b04.spec.ts"] | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b10.spec.ts'` |
| TN_integration_seam | Cross-slice seam (zero-write): `just check` + build/doctor + deterministic greps for schema 0010, error codes, helper names in Rust/TS, Round-off (paise), license key verify; full `just verify` run by orchestrator outside packet | shared | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b10_tests | [] | `just check && cd apps/pos && npm run build && npx astryx doctor --built dist && cd ../.. && grep -q "license_keys" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q "leases" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q "LICENSE_PUBLIC_KEY" apps/pos/src-tauri/src/lib.rs && grep -q "license_check_core" apps/pos/src-tauri/src/lib.rs && grep -q "license_verify_core" apps/pos/src-tauri/src/lib.rs && grep -q "ed25519-dalek" apps/pos/src-tauri/Cargo.toml && grep -q "licenseCheck" apps/pos/src/services/posApi.ts && grep -q "licenseVerify" apps/pos/src/services/posApi.ts && grep -q "licenseLease" apps/pos/src/services/posApi.ts && grep -q "licenseRefresh" apps/pos/src/services/posApi.ts && grep -q "Round-off (paise)" apps/pos/src/App.tsx && grep -q "Incl. CGST" apps/pos/src/App.tsx && grep -q "MAX_HELD_BILLS" apps/pos/src/App.tsx` |

---

**Status:** IN_PROGRESS — Goldfish R6 PASS; human approve received; T2–T5 + TN landed and verified (cargo 81 passed; b10 22 passed; legacy suites 65 passed; TN all PASS); audit packet/audit pending.
