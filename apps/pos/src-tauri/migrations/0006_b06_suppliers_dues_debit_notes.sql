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
