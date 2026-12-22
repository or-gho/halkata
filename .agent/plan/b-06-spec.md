---
batch_id: b-06
status: IN_PROGRESS
scout_digest: "migrations-0001-to-0005-inspected; paise-integer; stock_ledger-khata_ledger atomic patterns observed; suppliers/dues/debit-notes are new domain"
referenced_skills: [".agent/skill/khata-supplier-verify/SKILL.md", ".agent/skill/pos-ui-astryx/SKILL.md"]
term_bindings:
  atomic: "single SQLite transaction; all stock + dues mutations commit together or none do"
  retry: "client-generated idempotency_key makes a write safe to retry"
  valid: "input passes all boundary validation checks before any DB write"
assumptions:
  currency_precision: "integer paise only; no fractional or decimal paise anywhere in supplier dues, PO, or debit notes"
  overpayment_rejected: "supplier payment or debit note cannot exceed outstanding dues; excess returns typed insufficient_dues error"
  negative_stock_rejected: "debit note cannot deduct more than qty_remaining; over-return returns typed insufficient_stock error"
  idempotency_keys: "create_purchase_order and create_debit_note accept idempotency_key"
verify_triage: "triggered:.agent/skill/khata-supplier-verify/SKILL.md"
rule_precedence:
  - "Locked Spec Invariants (D1-D8)"
tasks:
  - id: T1_schema
    mode: shared
    depends_on: []
    allowed_paths: ["apps/pos/src-tauri/migrations/"]
    forbidden_paths: []
    verify: "just check"
  - id: T2_rust_types
    mode: isolated
    depends_on: [T1_schema]
    allowed_paths: ["apps/pos/src-tauri/src/lib.rs"]
    forbidden_paths: ["apps/pos/src-tauri/migrations/", "apps/pos/src/services/posApi.ts"]
    verify: "just check"
  - id: T3_ts_contract
    mode: isolated
    depends_on: [T1_schema]
    allowed_paths: ["apps/pos/src/services/posApi.ts"]
    forbidden_paths: ["apps/pos/src-tauri/migrations/", "apps/pos/src-tauri/src/lib.rs"]
    verify: "just check"
  - id: T4_tauri_commands
    mode: isolated
    depends_on: [T1_schema, T2_rust_types, T3_ts_contract]
    allowed_paths: ["apps/pos/src-tauri/src/lib.rs"]
    forbidden_paths: ["apps/pos/src-tauri/migrations/", "apps/pos/src/services/posApi.ts"]
    verify: "just check"
  - id: T5_integration_seam
    mode: shared
    depends_on: [T2_rust_types, T3_ts_contract, T4_tauri_commands]
    allowed_paths: []
    forbidden_paths: []
    verify: "just verify"
---

## 1. Context, Scope Fence & Fragility

- Target box: apps/pos (Tauri + React POS app; Rust/sqlx backend in apps/pos/src-tauri, TS frontend in apps/pos/src).
- Scope: Wholesale / Factory Order Book, Supplier Dues Khata, and Faulty Returns (Debit Notes) ledger for b-06.
- New tables (migration 0006): suppliers, supplier_dues_khata, purchase_orders, purchase_order_items, debit_notes, debit_note_items, idempotency_keys.
- All money: integer paise throughout (D1), matching existing customers.khata_ledger and invoices patterns.
- Atomicity: PO creation and debit note creation update stock + supplier dues in a single transaction (D2); no partial writes on crash or validation failure.
- Out of scope: UI theme/icon polish (b-07), automated expiry alerts / reorder drafts / daily cashbook (b-08), B2B GSTIN invoices / staff PIN (b-09), Android Camera Barcode Scanner.
- Fragility: "atomic" is polysemous — bound to single-transaction semantics in term_bindings; "retry" bound to idempotency_key client-generated UUID safety; "valid" bound to pre-write boundary validation.

## 2. Locked Decisions & Proof Contract

| ID | Decision | Rationale | Enforced By |
|----|----------|-----------|-------------|
| D1 | All supplier dues, PO, and debit note money fields are integer paise | Match existing customers.khata_ledger and invoices patterns; avoid float drift | T1_schema migration column types (INTEGER NOT NULL); T2/T4 Rust validation; T3 TS types |
| D2 | PO creation and debit note creation are atomic: stock + supplier dues update in one transaction | Prevent partial writes on crash or validation failure | T4_tauri_commands `BEGIN IMMEDIATE` transaction wrapping all mutations |
| D3 | Supplier payment cannot exceed outstanding dues (credit_balance_paise >= 0 enforced) | Prevent overpayment / negative supplier balance | T4 `record_supplier_payment` validation; tested in T5 |
| D4 | Debit note cannot deduct more than batch qty_remaining (stock cannot go negative) | Prevent over-return / negative stock | T4 `create_debit_note` validation; tested in T5 |
| D5 | create_purchase_order and create_debit_note accept idempotency_key (UUID) | Safe retries without duplicate PO/debit-note creation | T4 idempotency_keys table check + insert; T3 TS type |
| D6 | GST rate bps restricted to {0, 500, 1200, 1800, 2800} | Match existing GST_RATES_BPS; tax compliance | T1 migration CHECK constraint; T2/T4 validation |
| D7 | product_batches.qty_remaining cannot go below 0 | Stock integrity | T4 batch deduction logic with remaining > 0 check |
| D8 | Supplier and batch FK references must exist before PO/debit-note creation | Referential integrity | sqlx FK constraints + explicit existence checks in T4 |

rule_precedence: Locked Spec Invariants (D1-D8) > Compiler/Type Signatures > Local .agent/skill/ > Repo AGENTS.md

invariants (D1-D8): All D1-D8 decisions are enforced by cited Rust validation, TS types, SQL CHECK constraints, and transaction boundaries in §4–§5.

## 3. Locked Interfaces & Data Model

### SQL Migration (0006_b06_suppliers_dues_debit_notes.sql)

```sql
PRAGMA foreign_keys = ON;

-- Suppliers master
CREATE TABLE IF NOT EXISTS suppliers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT,
  gstin TEXT,
  credit_balance_paise INTEGER NOT NULL DEFAULT 0 CHECK (credit_balance_paise >= 0),
  updated_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

-- Supplier dues ledger (charge = PO created, payment = supplier paid)
CREATE TABLE IF NOT EXISTS supplier_dues_khata (
  id TEXT PRIMARY KEY,
  supplier_id TEXT NOT NULL REFERENCES suppliers(id),
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  kind TEXT NOT NULL CHECK (kind IN ('charge','payment')),
  note TEXT NOT NULL,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

-- Factory Purchase Orders
CREATE TABLE IF NOT EXISTS purchase_orders (
  id TEXT PRIMARY KEY,
  supplier_id TEXT NOT NULL REFERENCES suppliers(id),
  subtotal_paise INTEGER NOT NULL CHECK (subtotal_paise >= 0),
  gst_paise INTEGER NOT NULL CHECK (gst_paise >= 0),
  total_paise INTEGER NOT NULL CHECK (total_paise >= 0),
  idempotency_key TEXT,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL,
  CHECK (total_paise = subtotal_paise + gst_paise)
);

CREATE TABLE IF NOT EXISTS purchase_order_items (
  id TEXT PRIMARY KEY,
  purchase_order_id TEXT NOT NULL REFERENCES purchase_orders(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  batch_id TEXT REFERENCES product_batches(id),
  qty REAL NOT NULL CHECK (qty > 0),
  cost_price_paise INTEGER NOT NULL CHECK (cost_price_paise >= 0),
  gst_rate_bps INTEGER NOT NULL CHECK (gst_rate_bps IN (0,500,1200,1800,2800)),
  line_total_paise INTEGER NOT NULL CHECK (line_total_paise >= 0)
);

-- Faulty / Damaged Returns (Debit Notes)
CREATE TABLE IF NOT EXISTS debit_notes (
  id TEXT PRIMARY KEY,
  supplier_id TEXT NOT NULL REFERENCES suppliers(id),
  purchase_order_id TEXT REFERENCES purchase_orders(id),
  subtotal_paise INTEGER NOT NULL CHECK (subtotal_paise >= 0),
  gst_paise INTEGER NOT NULL CHECK (gst_paise >= 0),
  total_paise INTEGER NOT NULL CHECK (total_paise >= 0),
  idempotency_key TEXT,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL,
  CHECK (total_paise = subtotal_paise + gst_paise)
);

CREATE TABLE IF NOT EXISTS debit_note_items (
  id TEXT PRIMARY KEY,
  debit_note_id TEXT NOT NULL REFERENCES debit_notes(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  batch_id TEXT NOT NULL REFERENCES product_batches(id),
  qty REAL NOT NULL CHECK (qty > 0),
  cost_price_paise INTEGER NOT NULL CHECK (cost_price_paise >= 0),
  gst_rate_bps INTEGER NOT NULL CHECK (gst_rate_bps IN (0,500,1200,1800,2800)),
  line_total_paise INTEGER NOT NULL CHECK (line_total_paise >= 0)
);

-- Idempotency key store for safe retries (uniqueness scoped per (domain, key))
CREATE TABLE IF NOT EXISTS idempotency_keys (
  domain TEXT NOT NULL CHECK (domain IN ('purchase_order','debit_note')),
  key TEXT NOT NULL,
  payload_hash TEXT NOT NULL,
  reference_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (domain, key)
);

CREATE INDEX IF NOT EXISTS idx_suppliers_credit_balance ON suppliers(credit_balance_paise);
CREATE INDEX IF NOT EXISTS idx_supplier_dues_khata_supplier ON supplier_dues_khata(supplier_id);
CREATE INDEX IF NOT EXISTS idx_purchase_orders_supplier ON purchase_orders(supplier_id);
CREATE INDEX IF NOT EXISTS idx_debit_notes_supplier ON debit_notes(supplier_id);
CREATE INDEX IF NOT EXISTS idx_idempotency_keys_domain ON idempotency_keys(domain);
```

### Rust Domain Types (lib.rs)

```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum SupplierErrorCode {
    InvalidQty,
    InvalidAmount,
    InvalidGstRate,
    NotFound,
    InsufficientDues,
    InsufficientStock,
    IdempotencyConflict,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct Supplier {
    pub id: String,
    pub name: String,
    pub phone: Option<String>,
    pub gstin: Option<String>,
    pub credit_balance_paise: i64,
    pub updated_at: String,
    pub device_id: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewSupplier {
    pub name: String,
    #[serde(default)]
    pub phone: Option<String>,
    #[serde(default)]
    pub gstin: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct SupplierDuesEntry {
    pub id: String,
    pub supplier_id: String,
    pub amount_paise: i64,
    pub kind: String, // 'charge' | 'payment'
    pub note: String,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewPurchaseOrder {
    pub supplier_id: String,
    pub idempotency_key: Option<String>,
    pub items: Vec<NewPurchaseOrderItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewPurchaseOrderItem {
    pub product_id: String,
    pub batch_id: Option<String>,
    pub qty: f64,
    pub cost_price_paise: i64,
    pub gst_rate_bps: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct PurchaseOrder {
    pub id: String,
    pub supplier_id: String,
    pub subtotal_paise: i64,
    pub gst_paise: i64,
    pub total_paise: i64,
    pub idempotency_key: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewDebitNote {
    pub supplier_id: String,
    pub purchase_order_id: Option<String>,
    pub idempotency_key: Option<String>,
    pub items: Vec<NewDebitNoteItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewDebitNoteItem {
    pub product_id: String,
    pub batch_id: String,
    pub qty: f64,
    pub cost_price_paise: i64,
    pub gst_rate_bps: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct DebitNote {
    pub id: String,
    pub supplier_id: String,
    pub purchase_order_id: Option<String>,
    pub subtotal_paise: i64,
    pub gst_paise: i64,
    pub total_paise: i64,
    pub idempotency_key: Option<String>,
    pub created_at: String,
}
```

### Tauri Commands

- `supplier_list` → `Result<Vec<Supplier>>`
- `supplier_add(input: NewSupplier)` → `Result<Supplier>`
- `supplier_dues_list(supplier_id)` → `Result<Vec<SupplierDuesEntry>>`
- `supplier_payment_record(supplier_id, amount_paise, note?)` → `Result<SupplierDuesEntry>`
- `purchase_order_create(input: NewPurchaseOrder)` → `Result<PurchaseOrder>`
- `purchase_order_list()` → `Result<Vec<PurchaseOrder>>`
- `debit_note_create(input: NewDebitNote)` → `Result<DebitNote>`
- `debit_note_list()` → `Result<Vec<DebitNote>>`

### TS Contract (posApi.ts)

Add to `PosApi` interface:
- `listSuppliers(): Promise<Result<Supplier[]>>`
- `addSupplier(input: NewSupplier): Promise<Result<Supplier>>`
- `listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>>`
- `recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>`
- `createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>`
- `listPurchaseOrders(): Promise<Result<PurchaseOrder[]>>`
- `createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>`
- `listDebitNotes(): Promise<Result<DebitNote[]>>`

New TS types mirror Rust structs with camelCase fields (snake_case wire types + explicit mapping, per existing D21 pattern).

## 4. Boundary Contracts & Limits

- All paise inputs must be finite safe integers ≥ 0; `cost_price_paise`, `line_total_paise`, `subtotal_paise`, `gst_paise`, `total_paise` validated before any DB write; otherwise `invalid_amount`.
- `qty` must be finite, `> 0`, and `<= max_qty` (`max_qty = 1_000_000`); integer-only for `pcs` unit, fractional allowed for `kg|g|ltr`; otherwise `invalid_qty`.
- `items` must be non-empty and `items.len() <= max_items` (`max_items = 500`); otherwise `invalid_amount`.
- `gst_rate_bps` must be in {0, 500, 1200, 1800, 2800}; otherwise `invalid_gst_rate`.
- `supplier_id` must reference an existing supplier; otherwise `not_found`.
- `batch_id` (when provided) must belong to the product; otherwise `not_found`.
- `debit_note.purchase_order_id` (when provided) must reference an existing `purchase_orders` row belonging to `debit_note.supplier_id`; otherwise `not_found`.
- `recordSupplierPayment`: `amount_paise > 0` required; `amount_paise > outstanding_dues` → `insufficient_dues` (D3: no overpayment).
- `createDebitNote`: `debit_note.total_paise > supplier.credit_balance_paise` → `insufficient_dues` (D3: `credit_balance_paise >= 0`).
- `createDebitNote`: per-item `qty <= batch.qty_remaining` required; over-return → `insufficient_stock` (D4: no negative stock).
- `idempotency_key` (when provided) must have length `1..=max_idempotency_key_len` (`max_idempotency_key_len = 128`) and is unique per `(domain, key)` in `idempotency_keys` (no table-level `UNIQUE` on `purchase_orders.idempotency_key` or `debit_notes.idempotency_key`). Canonical request hash (`payload_hash`) is the SHA-256 hex digest of canonical JSON (sorted keys, no whitespace, excluding `idempotency_key`). Duplicate `(domain, key)` with matching `payload_hash` replays the existing record (`reference_id`); mismatched `payload_hash` returns `idempotency_conflict` (D5).
- PO creation: supplier credit_balance_paise += total_paise (charge entry), stock_ledger gets `purchase` entries, product_batches.qty_remaining incremented — all in one `BEGIN IMMEDIATE` transaction (D2).
- Debit note creation: supplier credit_balance_paise -= total_paise (payment entry), stock_ledger gets `return` entries, product_batches.qty_remaining decremented — all in one transaction (D2).
- `MAX_BATCHES_PER_PRODUCT = 100` still applies to new batches created via PO.
- All handlers return `{ ok: false, error }`; never throw.

## 5. Factored Execution Tasks

T1_schema → (T2_rust_types || T3_ts_contract) → T4_tauri_commands → T5_integration_seam

status: IN_PROGRESS
