---
batch_id: "b-11"
status: "DONE"
scout_digest: ".agent/plan/b-11-scout.md"
referenced_skills: [".agent/skill/supplier-credit-verify/SKILL.md", ".agent/skill/pos-ui-astryx/SKILL.md", ".agent/skill/khata-supplier-verify/SKILL.md", ".agent/skill/billing-numbering-verify/SKILL.md"]
verify_triage: "triggered:.agent/skill/supplier-credit-verify/SKILL.md"
term_bindings:
  lock: "zero-write shared interface freeze of Section 3 signatures; not a mutex, file lock, or SQLite write transaction"
  sync: "parity between Rust SQLite state and MockPosApi localStorage state on the same inputs; not distributed replication"
  atomic: "one SQLite BEGIN IMMEDIATE transaction per mutating operation so partial writes are never visible"
  cache: "no caching layer is added; SQLite and MockPosApi localStorage remain the read-through system of record"
  timeout: "no new timers; verification has a 300s wall-clock cap and halts with VERIFIER_TIMEOUT"
  retry: "caller-initiated resubmission; purchase-order and debit-note idempotency_key replay is supported, no automatic network retry"
  valid: "passes the Section 4 integer, range, ownership, and distribution guards; not business approval or fiscal correctness"
assumptions:
  - "sqlx::migrate! applies migration 0011 and MAX_MIGRATION_VERSION becomes 11 | check/fallback: cargo test --lib b11_supplier_credit_migration; failure is BLOCKED"
  - "Bundled SQLite supports ALTER TABLE ADD COLUMN CHECK and BEFORE UPDATE/DELETE triggers | check/fallback: append-only trigger cargo test aborts UPDATE/DELETE; unsupported SQLite is BLOCKED"
  - "No new crate is required; due-date and overdue math are pure Rust/TS helpers | check/fallback: crate-free cargo test --lib b11_supplier_credit_due; new dependency requires BLOCKED review"
  - "Playwright projects mobile-390x844 and desktop-1280x800 exist | check/fallback: playwright.config.ts projects are checked by the b11 run; missing project fails"
  - "Optional logo and WhatsApp share are degradable adapters | check/fallback: missing/unreadable logo omits logo only; share failure falls back to wa.me/download, never blocks payment"
rule_precedence:
  - "Locked Spec Invariants (b-11-spec.md §§1-4)"
  - "Compiler / Type Signatures (Rust cargo check + TypeScript tsc --noEmit)"
  - "Local Domain Skills (supplier-credit-verify > pos-ui-astryx > khata-supplier-verify > billing-numbering-verify)"
  - "Global AGENTS.md"
tasks:
  - id: T1_interface_lock
    mode: shared
    priority: primary
    depends_on: []
    allowed_paths: []
    forbidden_paths: []
    verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  - id: T2_pure_core
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts"]
    forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/b11.spec.ts"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  - id: T3_impl_rust
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_pure_core]
    allowed_paths: ["apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs"]
    forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/b11.spec.ts"]
    verify: "bash -c 'cd apps/pos/src-tauri && cargo test --lib'"
  - id: T4_impl_posapi_ts
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_pure_core]
    allowed_paths: ["apps/pos/src/services/posApi.ts"]
    forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/App.tsx", "apps/pos/tests/b11.spec.ts"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  - id: T5_impl_app
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T4_impl_posapi_ts]
    allowed_paths: ["apps/pos/src/App.tsx"]
    forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/services/posApi.ts", "apps/pos/tests/b11.spec.ts"]
    verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  - id: T6_b11_tests
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_pure_core, T3_impl_rust, T4_impl_posapi_ts, T5_impl_app]
    allowed_paths: ["apps/pos/tests/b11.spec.ts", "apps/pos/tests/b09.spec.ts", "apps/pos/tests/b031.spec.ts", "apps/pos/tests/b05.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/b10.spec.ts"]
    forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx"]
    verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b11.spec.ts tests/b09.spec.ts'"
  - id: TN_integration_seam
    mode: shared
    priority: primary
    depends_on: [T1_interface_lock, T2_pure_core, T3_impl_rust, T4_impl_posapi_ts, T5_impl_app, T6_b11_tests]
    allowed_paths: []
    forbidden_paths: []
    verify: "bash -c 'just check && cd apps/pos && npm run build && npx astryx doctor --built dist && grep -q \"MAX_MIGRATION_VERSION: i64 = 11\" src-tauri/src/lib.rs && grep -q \"supplier_payment_allocations_same_supplier\" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q \"Taxable Value\" src/App.tsx && grep -q \"build_upi_uri\" src-tauri/src/b11_pure.rs && grep -q \"sharePngOnWhatsApp\" src/App.tsx && grep -q \"due_date\" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q \"credit_days\" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql'"
---

## 1. Context, Scope Fence & Fragility

**Target Module:** `apps/pos` full stack — `apps/pos/src/App.tsx`, `apps/pos/src/services/posApi.ts`, `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/src/escpos.rs`, new `apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql`, new `apps/pos/tests/b11.spec.ts` plus minimal updates to existing Playwright tests asserting old behavior. Batch b-11 closes: checkout round-off cleanup, single Account entry and dedicated `/account` page, SVG icons and tap-target sizing, working nav items, desktop full-width Insights/Khata, GST-breakup receipts, thermal receipt redesign, `/dashboard` + supplier credit allocations/migration 0011, and supplier payment vouchers with WhatsApp share.

**Allowed Dependencies:** existing React/Astryx primitives (`pos-ui-astryx`), existing Tauri commands and `PosResult` error mapping, sqlx SQLite `BEGIN IMMEDIATE`, existing `idempotency_keys` and `supplier_dues_khata`, existing QRCode/UpiQrImage helpers, existing `sharekit`/`opener`/`writeFile` WhatsApp flow. No new Cargo or npm dependency.

**Verified File:Line Anchors (re-checked on disk; scout corrections applied):**
- `apps/pos/src/App.tsx:64-104` SvgIconName/ICON_PATHS/SvgIcon (`1.5rem` at line 99); `108-122` BOTTOM_TABS/ROUTES/ALL_PATHS; `396-403` top-nav Account button; `456-480` bottom-bar Acc button (actual duplicate pair, not a sidebar); `409-411` Layout `contentWidth`; `720-724` Store Settings Rounding mode includes Off/Manual; `1222-1276,1373-1388` CheckoutSheet round-off state/validation/segmented control/input; `606-644` Receipt UI (QR UPI-only at 627-629); `231-245` buildReceiptText; `208-225` buildUpiUri/UpiQrImage; `565-604` shareOnWhatsApp; `975-1022` b-10 neutral key gate; `1711-1765` InsightsScreen; `1766-1885` CustomersScreen; `2011-2171` AccountDrawer (dashboard/feedback/help flat rows 2073-2075).
- `apps/pos/src/services/posApi.ts:225-253` supplier/PO/DN types; `396-403` PosApi supplier methods (`recordSupplierPayment` line 399, `createPurchaseOrder` line 400, `createDebitNote` line 402); `829` TauriPosApi recordSupplierPayment; `1864-2012` MockPosApi supplier flows; `863-883` previewInvoiceTotals (MRP-inclusive, unchanged); `75` RoundOffMode; `255-269` MAX_* constants.
- `apps/pos/src-tauri/src/lib.rs:22` `MAX_MIGRATION_VERSION = 10`; `32-34` supplier bounds; `132-223` Supplier/NewSupplier/SupplierDuesEntry/NewPurchaseOrder/PurchaseOrder/NewDebitNote/DebitNote structs; `483-511` StoreSettings; `2754-2913` checkout math/round-off; `3911-3975` print_receipt_core; `5069-5174` supplier list/add/dues; `5175-5260` supplier_payment_record_core; `5262-5682` purchase_order_create_core; `5684-5711` PO list; `5712-6090` debit_note_create_core (excess check 5933-5939); `6122-6178` commands; `6515-6571` generate_handler; `6668-6687` migration cap test.
- `apps/pos/src-tauri/src/escpos.rs:134-138` rupees; `140-175` format_invoice_receipt (header 143-152, Incl. CGST/SGST 161-162, payment line 168); `177-190` test receipt.
- `apps/pos/src-tauri/migrations/0006_b06_suppliers_dues_debit_notes.sql:3-77` suppliers, supplier_dues_khata, purchase_orders, purchase_order_items, debit_notes, debit_note_items, idempotency_keys, indexes.
- `apps/pos/tests/b09.spec.ts:47-84` asserts old Off/Manual input (must be updated); `86-95` asserts old Incl. CGST/SGST labels; no supplier_payment_record assertion exists in b09.spec.ts. Also update old Off/Manual tests in `b031.spec.ts:175-200`, `b05.spec.ts:224-232`.

**Forbidden Scope (Hard Fence):**
- No change to MRP-inclusive selling prices, discount, GST extraction, or stored invoice totals math; receipt GST breakup is display-only.
- No `paid_amount` (or any mutable per-PO paid balance) column or field anywhere; open balance is derived from append-only `supplier_payment_allocations`.
- No destructive migration, table drop, server OAuth, Google account/license coupling, prices, payment links, or web-checkout CTAs in the APK.
- No new bottom-nav tab, no second Account entry point, no `Off / Manual` round-off option or manual round-off input in Checkout.
- No new Cargo/npm dependency; no task factoring in this DRAFT (`tasks: []`, `b-11` is factored by `/mimansa`).

**Part–Whole Fragility:**
- **Migration 0011 + append-only triggers (invalidate):** missing columns/table/triggers breaks supplier bookkeeping and migration-cap invariant; proven by migration + trigger cargo tests.
- **Allocation conservation (invalidate):** any unallocated or over-allocated payment/debit note corrupts open balances; proven by sum/rollback cargo tests.
- **Due-date/overdue math (invalidate for KPIs):** off-by-one or locale drift misstates overdue >90d; proven by fixed-date pure helper tests.
- **Receipt GST/QR/logo (degradable):** logo decode failure omits logo only; missing upiId omits QR; totals stay exact.
- **UI layout/icons/nav (degradable):** layout regressions are visual-only; proven by Playwright mobile + desktop and Astryx doctor.
- **WhatsApp share (degradable):** native share failure falls back to wa.me/download; payment voucher remains visible.

## 2. Locked Decisions & Proof Contract

| ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
|----|----------------------|-----------------|----------------------------|-------------|
| D1 | Remove Off / Manual round-off option and manual input from Checkout and Store Settings selector; keep only Customer-Favored and Shop-Favored; legacy stored `off` coerces to `customer` on UI load; receipt round-off math unchanged | Checkout shows two options only and no Round-off (paise) input; stored `off` opens as Customer-Favored | Off / Manual radio or Round-off (paise) input visible; manual 50 paise submit reachable; `off` remains selectable | Playwright tests/b11.spec.ts D1 plus updated b09.spec.ts:47-84, b031.spec.ts:175-200, b05.spec.ts:224-232; `just check` |
| D2 | Exactly one Account entry point: remove top-nav Account icon; bottom-bar Acc tab navigates to `/account`; no Account drawer/sidebar duplicate | One Acc tab opens `/account`; top-nav has theme toggle only | Two Account controls render; Acc opens a drawer instead of `/account` | Playwright tests/b11.spec.ts D2 nav assertions |
| D3 | Dedicated `/account` page (not drawer/sidebar) hosts Store Settings entry, Insights link, CA Reports, Google Drive backup/restore, Offline Backup, and neutral key-only license activation per b-10; zero prices/links/CTAs | `/account` renders full page; Google Drive backup works with no license key; empty key shows neutral copy + Activate license input | `/account` falls back to `/bill`; Drive backup requires license; price/URL shown; account only opens as drawer | Playwright tests/b11.spec.ts D3 plus adapted b10/b07/b05 account tests |
| D4 | Add four SVG icons (`settings`, `analytics`, `drive-sync`, `offline-backup`) through SvgIcon map; compact icon button sizing while every control keeps >=44px tap target per pos-ui-astryx | All four icon names render non-empty SVG; buttons measure >=44px at 390x844 and 1280x800 | Unknown icon name or blank icon; any control below 44px | `just check`; Playwright b11 icon/tap assertions; `npm run build && npx astryx doctor --built dist` |
| D5 | Unresponsive nav items handled: Dashboard routes to `/dashboard`; Feedback and Help are clearly marked `Coming soon` placeholders or route to explicit placeholder views (no dead clickable rows) | Dashboard click renders `/dashboard`; Feedback/Help show Coming soon badge or placeholder view | Dashboard click does nothing; Feedback/Help look active with no route or view | Playwright tests/b11.spec.ts D5 nav test |
| D6 | Desktop 1280x800: Insights/Analytics (`/insights`), Khata (`/customers`), `/dashboard`, `/account`, `/suppliers` use full-width `100%` layout; mobile 390x844 stays constrained/stacked | Desktop content width spans viewport minus padding; mobile remains 26.25rem-style column | Insights or Khata stays locked near 26.25rem at 1280x800 | Playwright b11 desktop-1280x800 and mobile-390x844 bounding-box tests |
| D7 | Receipt GST breakup: when store GSTIN is non-empty show `Taxable Value`, `CGST`, `SGST` using `taxablePaise = totalPaise - roundOffPaise - cgstPaise - sgstPaise` (matches `previewInvoiceTotals` at `posApi.ts:863-883` where `totalPaise = subtotalPaise - discountPaise + roundOffPaise`, so `Taxable + CGST + SGST = Total` when `roundOffPaise == 0` and `Taxable + CGST + SGST + Round-off = Total` otherwise); if `taxablePaise < 0`, fail-closed by hiding the GST breakup (never render negative taxable value) with clean display fallback; hide all GST breakup lines when GSTIN is null/empty/whitespace; MRP-inclusive selling prices and checkout math unchanged | GSTIN set, total 11800, roundOff 0, cgst 900, sgst 900 gives Taxable 10000 + CGST 900 + SGST 900 = Total 11800; GSTIN empty or `taxablePaise < 0` shows no GST labels | GST lines rendered with empty GSTIN or negative taxable value; sum differs from total; stored prices/totals or previewInvoiceTotals change | cargo test --lib b11_supplier_credit_receipt_gst; Playwright tests/b11.spec.ts D7 (mobile-390x844 + desktop-1280x800) plus updated b09.spec.ts:86-95 |
| D8 | Thermal receipt redesign in escpos.rs and App.tsx: optional shop logo (store_settings.shop_logo_data_url nullable, skipped if absent/unreadable), shop header (name/phone/address/GSTIN), invoice no/date/payment mode, customer name only on Credit-Khata, new GST breakup, and UPI QR on both UPI and Credit-Khata bills when upiId is set (no QR for cash or empty upiId); escpos emits native QR command for same URI | UPI and Credit-Khata receipt with upiId show QR; cash shows none; Credit-Khata shows customer name; undecodable logo still prints receipt | QR missing on Credit-Khata with upiId; QR shown for cash; customer name on cash; logo failure blocks print; date or mode omitted | cargo test --lib b11_supplier_credit_receipt; Playwright b11 receipt/QR tests; escpos unit tests |
| D9 | `/dashboard` is thin read-only with exactly 3 KPI cards: Payables Due (sum of derived PO open balances, incl. legacy `due_date IS NULL` POs), Overdue >90d (open balance where `overdue_days(due_date, today_utc) > 90`, fixed UTC `YYYY-MM-DD` cutoff; legacy `due_date IS NULL` POs excluded from all 4 aging buckets and counted only in `due_date_missing_po_count` and `payables_due_paise`), Account/License status chip linking `/account` locked strictly to fixed enum `"Active"` \| `"Key needed"` with zero prices, URLs, or checkout CTAs, and a `Due date missing on N POs` warning chip when N>0. Migration 0011 sets MAX_MIGRATION_VERSION=11 and adds suppliers.credit_days (default 0, 0..365, set once per supplier at add), purchase_orders.credit_days (nullable legacy, editable per PO), purchase_orders.due_date (computed at PO write as UTC date + credit_days, nullable on legacy), append-only supplier_payment_allocations(id, khata_entry_id, po_id, debit_note_id NULL, amount_paise, created_at) with BEFORE UPDATE/DELETE append-only triggers AND BEFORE INSERT cross-supplier integrity trigger, never paid_amount; settlement preview is FIFO default (oldest created_at/id first) with bill-wise Adjust link and explicit confirm; allocations conserve payment amount; excess debit note amount_paise > po_open_balance rejected fail-closed; bounds max_credit_days=365, max_allocations_per_po=200, max_overdue_buckets=4, max_suppliers_listed=500, max_drawer_items=50 | Fresh DB PO 2026-01-15 credit_days 30 gives due_date 2026-02-14; two POs paid FIFO oldest first; preview writes 0 rows; confirm writes entry+allocations+balance atomically; 91-day UTC overdue included, 90-day excluded; NULL-due legacy PO excluded from all 4 buckets and counted only in `due_date_missing_po_count` + `payables_due_paise`; linked debit note over po_open_balance yields insufficient_dues and 0 delta; cross-supplier allocation INSERT aborts | paid_amount column exists; UPDATE/DELETE or cross-supplier INSERT on allocations succeeds; preview writes rows; over-allocation or excess DN commits partial row; dashboard has checkout CTA/price/URL or chip text outside `"Active"` \| `"Key needed"`; new PO due_date NULL; NULL-due PO appears in an aging bucket; 90-day cutoff off-by-one; >365 credit days or >200 allocations accepted | Run Command of .agent/skill/supplier-credit-verify/SKILL.md (cargo test --lib b11_supplier_credit plus Playwright tests/b11.spec.ts D9 on mobile-390x844 + desktop-1280x800) |
| D10 | Supplier payment generates a payment voucher with Previous Due, Paid Today, Remaining Due (= Previous - Paid Today) and allocated PO bill nos; UI shows voucher and WhatsApp share reuses existing PNG/text/share flow (shared helper extracted from shareOnWhatsApp with sharekit/wa.me/download fallback) | Previous 100000, paid 40000 gives Remaining 60000 and voucher lists allocated PO ids; WhatsApp share creates PNG + voucher text and falls back to wa.me | Remaining != Previous - Paid; bill nos omitted; payment commits without allocations; share path bypasses PNG or fallback | cargo test --lib b11_supplier_credit_voucher; Playwright b11 voucher/share tests |

**Hard-Stop BLOCKED Rule:** Any task that adds `paid_amount`, performs a destructive migration, changes MRP/GST/totals math, adds server OAuth/prices/CTAs, adds a dependency failing `cargo check`, alters the locked interfaces in Section 3, or mocks an invariant under test is **BLOCKED** — stop and report to sutra; do not improvise.

## 3. Locked Interfaces & Data Model

### 3.1 Unique Identity, Tenant Scope & Core Invariants
- Single-shop local SQLite tenant; no tenant column. Allocation identity is `supplier_payment_allocations.id` UUID; `khata_entry_id` references the payment or debit-note `supplier_dues_khata` entry, `po_id` references `purchase_orders.id`, `debit_note_id` is NULL for payment allocation rows and non-NULL for debit-note allocation rows.
- `suppliers.credit_days` is the supplier default (0..365, default 0) persisted at supplier add; `purchase_orders.credit_days` snapshots the editable per-PO value; `purchase_orders.due_date` is `YYYY-MM-DD` UTC computed at PO write; legacy rows keep NULL.
- Append-only invariant: no UPDATE/DELETE on `supplier_payment_allocations`; no `paid_amount` column/field. Derived `po_open_balance_paise = po.total_paise - COALESCE(SUM(alloc.amount_paise WHERE alloc.po_id = po.id), 0)` and must be >= 0.
- Conservation: every payment `amount_paise` equals sum of its allocation rows; supplier `credit_balance_paise` decreases by exactly `amount_paise`; every debit note `total_paise` equals sum of its allocation rows; supplier balance decreases by exactly `total_paise`.
- Core invariants live in Rust core functions; TS/MockPosApi mirrors the same outputs; UI, Tauri IPC, and storage are swappable adapters.

### 3.2 Migration 0011 (`0011_b11_supplier_credit_allocations.sql`)
```sql
PRAGMA foreign_keys = ON;
ALTER TABLE suppliers ADD COLUMN credit_days INTEGER NOT NULL DEFAULT 0
  CHECK (credit_days >= 0 AND credit_days <= 365);
ALTER TABLE purchase_orders ADD COLUMN credit_days INTEGER
  CHECK (credit_days IS NULL OR (credit_days >= 0 AND credit_days <= 365));
ALTER TABLE purchase_orders ADD COLUMN due_date TEXT
  CHECK (due_date IS NULL OR credit_days IS NOT NULL); -- legacy rows intentionally stay NULL (no backfill); due_date is set only on INSERT of post-0011 POs
ALTER TABLE store_settings ADD COLUMN shop_logo_data_url TEXT;
CREATE TABLE IF NOT EXISTS supplier_payment_allocations (
  id TEXT PRIMARY KEY,
  khata_entry_id TEXT NOT NULL REFERENCES supplier_dues_khata(id),
  po_id TEXT NOT NULL REFERENCES purchase_orders(id),
  debit_note_id TEXT REFERENCES debit_notes(id),
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_supplier_alloc_khata ON supplier_payment_allocations(khata_entry_id);
CREATE INDEX IF NOT EXISTS idx_supplier_alloc_po ON supplier_payment_allocations(po_id);
CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_no_update
BEFORE UPDATE ON supplier_payment_allocations
BEGIN SELECT RAISE(ABORT, 'supplier_payment_allocations is append-only'); END;
CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_no_delete
BEFORE DELETE ON supplier_payment_allocations
BEGIN SELECT RAISE(ABORT, 'supplier_payment_allocations is append-only'); END;
CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_same_supplier
BEFORE INSERT ON supplier_payment_allocations
WHEN (
  (SELECT supplier_id FROM purchase_orders WHERE id = NEW.po_id)
  != (SELECT supplier_id FROM supplier_dues_khata WHERE id = NEW.khata_entry_id)
) OR (
  NEW.debit_note_id IS NOT NULL
  AND (SELECT supplier_id FROM debit_notes WHERE id = NEW.debit_note_id)
  != (SELECT supplier_id FROM supplier_dues_khata WHERE id = NEW.khata_entry_id)
)
BEGIN SELECT RAISE(ABORT, 'cross-supplier allocation rejected'); END;
```
`MAX_MIGRATION_VERSION = 11` in `lib.rs`; migration stays idempotent per sqlx versioning and additive for legacy DBs.

### 3.3 Rust Interfaces (`lib.rs`, `escpos.rs`)
```rust
pub const MAX_MIGRATION_VERSION: i64 = 11;
pub const MAX_CREDIT_DAYS: i64 = 365;
pub const MAX_ALLOCATIONS_PER_PO: i64 = 200;
pub const MAX_OVERDUE_BUCKETS: usize = 4;
pub const MAX_SUPPLIERS_LISTED: usize = 500;
pub const MAX_DRAWER_ITEMS: usize = 50;
pub const OVERDUE_CUTOFF_DAYS: i64 = 90;

pub struct Supplier { /* existing fields */ pub credit_days: i64 }
pub struct NewSupplier { /* existing */ #[serde(default)] pub credit_days: Option<i64> }
pub struct NewPurchaseOrder { /* existing */ #[serde(default)] pub credit_days: Option<i64> }
pub struct PurchaseOrder { /* existing */ pub credit_days: Option<i64>, pub due_date: Option<String>, pub open_balance_paise: i64 }
pub struct SupplierPaymentAllocationInput { pub po_id: String, pub amount_paise: i64 }
pub struct SupplierSettlementLine { pub po_id: String, pub open_balance_paise: i64, pub allocate_paise: i64, pub due_date: Option<String>, pub created_at: String }
pub struct SupplierSettlementPreview { pub supplier_id: String, pub previous_due_paise: i64, pub paid_today_paise: i64, pub remaining_due_paise: i64, pub lines: Vec<SupplierSettlementLine>, pub allocated_bill_nos: Vec<String> }
pub struct SupplierPaymentAllocation { pub id: String, pub khata_entry_id: String, pub po_id: String, pub debit_note_id: Option<String>, pub amount_paise: i64, pub created_at: String }
pub struct SupplierPaymentVoucher { pub entry: SupplierDuesEntry, pub supplier_name: String, pub previous_due_paise: i64, pub paid_today_paise: i64, pub remaining_due_paise: i64, pub allocated_bill_nos: Vec<String>, pub allocations: Vec<SupplierPaymentAllocation>, pub created_at: String }
pub struct OverdueBucket { pub label: String, pub min_days: i64, pub max_days: Option<i64>, pub amount_paise: i64 }
pub struct SupplierCreditSummary { pub supplier_id: String, pub name: String, pub payables_due_paise: i64, pub overdue_over_90_paise: i64, pub due_date_missing_po_count: i64 }
pub struct SupplierCreditDashboard { pub payables_due_paise: i64, pub overdue_over_90_paise: i64, pub due_date_missing_po_count: i64, pub overdue_buckets: Vec<OverdueBucket>, pub suppliers: Vec<SupplierCreditSummary> }

pub fn compute_due_date(created_at_iso: &str, credit_days: i64) -> String; // UTC YYYY-MM-DD + credit_days
pub fn overdue_days(due_date: &str, today_utc_yyyymmdd: &str) -> i64; // UTC today_utc - due_date in days
pub fn build_upi_uri(upi_id: &str, shop_name: &str, total_paise: i64, note: &str) -> String; // mirrors TS buildUpiUri
pub async fn supplier_payment_preview_core(state: &DbState, supplier_id: String, amount_paise: i64, allocations: Option<Vec<SupplierPaymentAllocationInput>>) -> PosResult<SupplierSettlementPreview>;
pub async fn supplier_payment_record_allocated_core(state: &DbState, supplier_id: String, amount_paise: i64, note: Option<String>, allocations: Option<Vec<SupplierPaymentAllocationInput>>) -> PosResult<SupplierPaymentVoucher>;
pub async fn supplier_payment_record_core(state: &DbState, supplier_id: String, amount_paise: i64, note: Option<String>) -> PosResult<SupplierDuesEntry>; // backward-compat: return type unchanged PosResult<SupplierDuesEntry>; delegates FIFO to write allocation rows (pre-0011 khata entries remain untouched historical rows)
pub async fn supplier_credit_dashboard_core(state: &DbState, today_utc_yyyymmdd: &str) -> PosResult<SupplierCreditDashboard>; // today_utc is UTC YYYY-MM-DD; legacy due_date IS NULL POs excluded from all 4 aging buckets, counted only in due_date_missing_po_count + payables_due_paise; suppliers ordered ORDER BY name ASC, id ASC
// Extended behaviors: supplier_add_core persists credit_days; purchase_order_create_core writes credit_days + due_date and includes credit_days in idempotency payload; debit_note_create_core writes allocations and rejects over-open DN; purchase_order_list_core returns open_balance_paise/due_date/credit_days.
// New commands: supplier_payment_preview, supplier_payment_record_allocated, supplier_credit_dashboard. Existing supplier_payment_record keeps args and returns SupplierDuesEntry.
// escpos.rs: format_invoice_receipt(builder, invoice, store, products, customer_name: Option<&str>, upi_payment_uri: Option<&str>) -> Vec<u8>; emits optional logo, address, date, mode, credit-khata customer name, GST breakup when GSTIN set, native ESC/POS QR command when uri is Some.
```

### 3.4 TypeScript Interfaces (`posApi.ts`, `App.tsx`)
```ts
export interface Supplier { /* existing */ creditDays: number }
export interface NewSupplier { /* existing */ creditDays?: number }
export interface NewPurchaseOrder { /* existing */ creditDays?: number }
export interface PurchaseOrder { /* existing */ creditDays: number | null; dueDate: string | null; openBalancePaise: number }
export interface SupplierPaymentAllocationInput { poId: string; amountPaise: number }
export interface SupplierSettlementLine { poId: string; openBalancePaise: number; allocatePaise: number; dueDate: string | null; createdAt: string }
export interface SupplierSettlementPreview { supplierId: string; previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number; lines: SupplierSettlementLine[]; allocatedBillNos: string[] }
export interface SupplierPaymentAllocation { id: string; khataEntryId: string; poId: string; debitNoteId: string | null; amountPaise: number; createdAt: string }
export interface SupplierPaymentVoucher { entry: SupplierDuesEntry; supplierName: string; previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number; allocatedBillNos: string[]; allocations: SupplierPaymentAllocation[]; createdAt: string }
export interface OverdueBucket { label: string; minDays: number; maxDays: number | null; amountPaise: number }
export interface SupplierCreditSummary { supplierId: string; name: string; payablesDuePaise: number; overdueOver90Paise: number; dueDateMissingPoCount: number }
export interface SupplierCreditDashboard { payablesDuePaise: number; overdueOver90Paise: number; dueDateMissingPoCount: number; overdueBuckets: OverdueBucket[]; suppliers: SupplierCreditSummary[] }
export const MAX_CREDIT_DAYS = 365;
export const MAX_ALLOCATIONS_PER_PO = 200;
export const MAX_OVERDUE_BUCKETS = 4;
export const MAX_SUPPLIERS_LISTED = 500;
export const MAX_DRAWER_ITEMS = 50;
// PosApi additions:
previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>>;
recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>>;
getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>>;
// Existing recordSupplierPayment(supplierId, amountPaise, note?) keeps signature, performs FIFO allocation, returns SupplierDuesEntry.
// MockPosApi state adds supplierPaymentAllocations?: SupplierPaymentAllocation[] with normalizeState default [] and Rust-parity FIFO/due-date/dashboard logic.
// App.tsx helpers: SupplierReceipt/voucher card uses buildSupplierPaymentText(voucher, shopName) and renderSupplierPaymentPng(voucher, shopName); shareSupplierPaymentOnWhatsApp reuses one extracted sharePngOnWhatsApp helper shared with invoice shareOnWhatsApp.
// Routes: BOTTOM_TABS stays Bill/Stock/Khata/Acc; ALL_PATHS includes /dashboard, /account, /insights, /suppliers; /account replaces AccountDrawer; store_settings.shopLogoDataUrl nullable mirrored in StoreSettings.
```

### 3.5 Three Failure Absences
- **Uninitialized:** missing supplier, PO, debit note, or khata entry -> typed `not_found`, zero row delta. Missing migration 0011 or version mismatch fails DB init/migration-cap test closed.
- **Expired / Deleted:** UPDATE/DELETE allocation rows are rejected by triggers with `supplier_payment_allocations is append-only`; cross-supplier INSERT on `supplier_payment_allocations` is rejected by `supplier_payment_allocations_same_supplier` trigger with `cross-supplier allocation rejected` (mapped strictly to `invalid_amount`); legacy `due_date IS NULL` and `credit_days IS NULL` are accepted only for pre-existing POs, **excluded from all 4 aging buckets**, and counted **only** in `due_date_missing_po_count` (warning chip) and `payables_due_paise`; legacy `round_off_mode='off'` coerces to `customer` in UI load.
- **Forbidden combinations:** duplicate `poId` in allocations, allocation sum != payment amount, >50 preview lines/POs, >200 allocation rows per PO, credit_days outside 0..365 -> `invalid_amount`; allocation > po_open_balance, payment > total open payables, linked debit note total > po_open_balance, unlinked debit note > total open payables -> `insufficient_dues`; any `paid_amount` column, GST lines without GSTIN, QR on cash, or duplicate Account entries are forbidden.

## 4. Boundary Contracts & Limits

**Internal Seam Invariants (must hold in real SQLite, never mocked):**
- All supplier mutations use one `BEGIN IMMEDIATE` transaction; payment inserts supplier_dues_khata entry, allocation rows, supplier balance update, and commit together; any failure rolls back to zero delta across `suppliers`, `supplier_dues_khata`, `purchase_orders`, `purchase_order_items`, `debit_notes`, `debit_note_items`, `supplier_payment_allocations`, `product_batches`, `stock_ledger`, `idempotency_keys`.
- `supplier_payment_preview_core` is read-only (zero writes). FIFO order is deterministic: eligible POs for supplier with open balance > 0 ordered `created_at ASC, id ASC`; explicit bill-wise lines preserve input order and must cover exact amount.
- `purchase_order_create_core` validates `credit_days` (input override else supplier default) in 0..365, computes `due_date = compute_due_date(created_at, credit_days)` in UTC, stores both; idempotency payload hash includes resolved `credit_days` and replay returns same PO/due_date/open balance.
- `debit_note_create_core`: linked PO must belong to supplier and `dn.total_paise <= po_open_balance`; unlinked DN allocates FIFO across supplier POs with each row <= that PO's open balance; allocation sum equals `dn.total_paise`; violation rolls back all stock/dues/stock-ledger/debit-note rows with `insufficient_dues`.
- Dashboard is read-only: Payables Due = sum derived open balances (incl. legacy `due_date IS NULL` POs); Overdue >90d = sum open balances where `overdue_days(due_date, today_utc) > 90` (`today_utc` is UTC `YYYY-MM-DD`); legacy `due_date IS NULL` POs are **excluded from all 4 aging buckets** and counted **only** in `due_date_missing_po_count` (warning chip) and `payables_due_paise`; overdue buckets fixed max 4 (`0-30`, `31-60`, `61-90`, `>90`); supplier summaries ordered deterministically `ORDER BY name ASC, id ASC` and capped at 500. `/dashboard` renders Account/License status chip strictly as fixed enum `"Active"` | `"Key needed"` with zero checkout CTAs, zero prices, and zero URLs.
- Receipt display invariants: `taxablePaise = totalPaise - roundOffPaise - cgstPaise - sgstPaise` (matching `previewInvoiceTotals` at `posApi.ts:863-883`); if `taxablePaise < 0`, fail-closed by hiding the GST breakup (never render negative taxable value) with clean display fallback; GST lines only when `gstin.trim()` non-empty; `buildUpiUri` note = invoiceNo; QR only when `upiId.trim()` non-empty and mode is `upi` or `credit_khata`; App receipt and escpos show identical mode/date/breakup/QR eligibility; logo decode failure omits logo only.
- UI contract: exactly one Account entry (bottom-bar Acc -> `/account` full page); Dashboard row -> `/dashboard`; Feedback/Help marked `Coming soon` or placeholder; SvgIcon supports `settings`, `analytics`, `drive-sync`, `offline-backup`; all interactive controls >=44px tap targets; desktop 1280x800 full width for `/insights`, `/customers`, `/dashboard`, `/account`, `/suppliers`; mobile remains constrained.

**Untrusted Input Bounds & Exact Typed Errors (PosApiErrorCode, snake_case):**
| Input / Case | Bound / Rule | Typed Error / Message |
|---|---|---|
| `credit_days` supplier or PO | integer 0..365 inclusive; negative, >365, non-integer, or non-safe number rejected | `invalid_amount`: `credit_days must be between 0 and 365` |
| payment/debit amount | integer paise > 0; safe integer; overflow checked | `invalid_amount`: existing positivity/overflow message |
| explicit allocations | `1..=50` lines; `sum(amount_paise) == amount_paise`; unique `po_id` | `invalid_amount`: `Allocations must sum to amount_paise` / `Duplicate purchase order in allocations` / `Too many allocation lines` |
| FIFO preview/payment | spans at most 50 POs (`max_drawer_items`); each PO belongs to supplier; each allocation > 0 and <= open balance | `invalid_amount` for >50 POs; `not_found` for wrong supplier/PO; `insufficient_dues`: `Allocation exceeds purchase order open balance` |
| overpayment | amount > total open payables or supplier credit balance | `insufficient_dues`: `Payment exceeds outstanding supplier dues` |
| per-PO allocations | count per PO <= 200 (`max_allocations_per_po`); 201st rejected before insert | `invalid_amount`: `Too many allocations for purchase order` |
| linked debit note | `dn.total_paise <= po_open_balance` fail-closed; over -> zero rows written | `insufficient_dues`: `Debit note exceeds purchase order open balance` |
| unlinked debit note | FIFO across open POs; total > total open payables | `insufficient_dues`: `Debit note exceeds supplier outstanding dues` |
| append-only / cross-supplier allocations | any UPDATE/DELETE or mismatched `supplier_id` between `purchase_orders`/`debit_notes` and `supplier_dues_khata` | SQLite abort `supplier_payment_allocations is append-only` / `cross-supplier allocation rejected` (mapped strictly to `invalid_amount` at API boundary; missing `supplier_id`/`po_id`/`debit_note_id`/`khata_entry_id` rows are verified pre-insert and return `not_found` before the FK or trigger ever runs) |
| supplier list | ordered `ORDER BY name ASC, id ASC`, LIMIT 500 (`max_suppliers_listed`); request cap >500 clamped/rejected | list truncates at 500; invalid limit -> `invalid_amount` |
| overdue buckets | at most 4 (`max_overdue_buckets`), fixed 90+ strict `days_overdue > 90`; 90 exactly not overdue | clamped to 4 buckets; no fifth bucket |
| receipt/logo/QR | GSTIN whitespace/empty -> hide GST lines; logo absent/unreadable -> omit logo; upiId empty -> no QR; cash -> no QR | never fails receipt; hides/omits optional element |
| Account/nav/UI | no Off/Manual; no manual round-off input; one Account entry; `/dashboard` zero prices/CTAs; tap target >=44px | Playwright assertion failure, not a runtime API error |

**Verification Triage:** Triggers #1 (conserved state: supplier balances, allocation sums, append-only ledger), #3 (hostile input bounds: 0, max_*, max_*+1, duplicate lines, overflow/excess debit note), and #4 (irreversible migration 0011 + append-only triggers) fire. Local verify skill: `.agent/skill/supplier-credit-verify/SKILL.md` (cited in `referenced_skills`, `verify_triage: triggered`). No task is DONE; `tasks: []` remains for `/mimansa`.

## 5. Factored Execution Tasks

- **`T1_interface_lock`** (`mode: shared`, `depends_on: []`, `allowed_paths: []`) — Zero-write baseline interface/oracle lock and Astryx doctor baseline.
  - Verify: `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'`
- **`T2_pure_core`** (`mode: isolated`, `depends_on: [T1_interface_lock]`, `allowed_paths: [apps/pos/src-tauri/src/b11_pure.rs, apps/pos/src/services/b11Pure.ts]`) — Pure functional core (no DB/IO/clock; zero external crates). Implements `compute_due_date`, `overdue_days`, `build_upi_uri`, `plan_fifo_allocations`, `bucket_overdue_pos`, `compute_gst_breakup` + parity TS exports and constants (`MAX_CREDIT_DAYS=365`, `MAX_ALLOCATIONS_PER_PO=200`, `MAX_OVERDUE_BUCKETS=4`, `MAX_SUPPLIERS_LISTED=500`, `MAX_DRAWER_ITEMS=50`, `OVERDUE_CUTOFF_DAYS=90`). Write unit tests first.
  - Verify: `bash -c 'cd apps/pos && npx tsc --noEmit'`
- **`T3_impl_rust`** (`mode: isolated`, `depends_on: [T1_interface_lock, T2_pure_core]`, `allowed_paths: [apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql, apps/pos/src-tauri/src/lib.rs, apps/pos/src-tauri/src/escpos.rs]`) — Wire `mod b11_pure;`, migration `0011` (`MAX_MIGRATION_VERSION = 11`, append-only + cross-supplier `BEFORE INSERT` triggers, `suppliers.credit_days`, `purchase_orders.credit_days`, `purchase_orders.due_date`, `store_settings.shop_logo_data_url`), supplier core commands (backward-compat `supplier_payment_record_core` returning `PosResult<SupplierDuesEntry>` with FIFO allocations), `escpos.rs` thermal receipt redesign + native QR on UPI & Credit-Khata. Failing tests first. Follow `.agent/skill/supplier-credit-verify/SKILL.md`.
  - Verify: `bash -c 'cd apps/pos/src-tauri && cargo test --lib'`
- **`T4_impl_posapi_ts`** (`mode: isolated`, `depends_on: [T1_interface_lock, T2_pure_core]`, `allowed_paths: [apps/pos/src/services/posApi.ts]`) — Import `b11Pure.ts`, add `SupplierPaymentAllocationInput`/`SupplierSettlementPreview`/`SupplierPaymentVoucher`/`SupplierCreditDashboard` types and `previewSupplierSettlement`, `recordSupplierPaymentAllocated`, `getSupplierCreditDashboard` on `TauriPosApi` + `MockPosApi` (`supplierPaymentAllocations` default `[]` in `normalizeState`, deterministic `name ASC, id ASC`). Failing tests first.
  - Verify: `bash -c 'cd apps/pos && npx tsc --noEmit'`
- **`T5_impl_app`** (`mode: isolated`, `depends_on: [T1_interface_lock, T4_impl_posapi_ts]`, `allowed_paths: [apps/pos/src/App.tsx]`) — Remove Off/Manual round-off (Checkout + Store Settings, coerce legacy `off`→`customer`); remove duplicate top-nav Account button; dedicated `/account` page; 4 SVG icons (`settings`, `analytics`, `drive-sync`, `offline-backup`) w/ ≥44px tap targets; `/dashboard` (3 KPI cards, fixed `"Active" | "Key needed"` chip, zero CTAs/prices, `"Due date missing on N POs"` warning chip); Feedback/Help `Coming soon` placeholders; desktop `1280x800` full-width Insights/Khata/Dashboard/Account/Suppliers; receipt GST breakup (`Taxable Value + CGST + SGST`, hidden w/o GSTIN or `<0`) + UPI QR on UPI & Credit-Khata + logo; supplier payment voucher + shared `sharePngOnWhatsApp`. Follow `.agent/skill/pos-ui-astryx/SKILL.md`.
  - Verify: `bash -c 'cd apps/pos && npx tsc --noEmit'`
- **`T6_b11_tests`** (`mode: isolated`, `depends_on: [T1_interface_lock, T2_pure_core, T3_impl_rust, T4_impl_posapi_ts, T5_impl_app]`, `allowed_paths: [apps/pos/tests/b11.spec.ts, apps/pos/tests/b09.spec.ts, apps/pos/tests/b031.spec.ts, apps/pos/tests/b05.spec.ts, apps/pos/tests/b07.spec.ts, apps/pos/tests/b10.spec.ts]`) — Add `tests/b11.spec.ts` covering D1–D10 on `mobile-390x844` and `desktop-1280x800`; adapt `b09.spec.ts`, `b031.spec.ts`, `b05.spec.ts` (and `b07`/`b10` only if `/account` route needs it) with zero weakened assertions.
  - Verify: `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b11.spec.ts tests/b09.spec.ts'`
- **`TN_integration_seam`** (`mode: shared`, `depends_on: [T1_interface_lock, T2_pure_core, T3_impl_rust, T4_impl_posapi_ts, T5_impl_app, T6_b11_tests]`, `allowed_paths: []`) — Zero-write integration seam check: `just check`, build + `astryx doctor`, and deterministic greps for migration `0011`, `MAX_MIGRATION_VERSION = 11`, cross-supplier trigger, `Taxable Value`, `due_date`, `credit_days`, `build_upi_uri`, `sharePngOnWhatsApp`.
  - Verify: `bash -c 'just check && cd apps/pos && npm run build && npx astryx doctor --built dist && grep -q "MAX_MIGRATION_VERSION: i64 = 11" src-tauri/src/lib.rs && grep -q "supplier_payment_allocations_same_supplier" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q "Taxable Value" src/App.tsx && grep -q "build_upi_uri" src-tauri/src/b11_pure.rs && grep -q "sharePngOnWhatsApp" src/App.tsx && grep -q "due_date" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q "credit_days" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql'`
