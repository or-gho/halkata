PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  unit TEXT NOT NULL,
  unit_price_paise INTEGER NOT NULL,
  mrp_paise INTEGER NOT NULL,
  gst_rate_bps INTEGER NOT NULL,
  stock_qty REAL NOT NULL DEFAULT 0,
  low_threshold REAL NOT NULL DEFAULT 0,
  cost_paise INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS stock_ledger (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id),
  delta_qty REAL NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('purchase','sale','return','adjustment','wastage')),
  ref_id TEXT,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  credit_balance_paise INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS khata_ledger (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers(id),
  amount_paise INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('charge','payment')),
  note TEXT NOT NULL,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS invoices (
  id TEXT PRIMARY KEY,
  subtotal_paise INTEGER NOT NULL,
  gst_paise INTEGER NOT NULL,
  cgst_paise INTEGER NOT NULL,
  sgst_paise INTEGER NOT NULL,
  total_paise INTEGER NOT NULL,
  round_off_paise INTEGER NOT NULL,
  discount_paise INTEGER NOT NULL,
  payment_mode TEXT NOT NULL,
  customer_id TEXT REFERENCES customers(id),
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS invoice_items (
  id TEXT PRIMARY KEY,
  invoice_id TEXT NOT NULL REFERENCES invoices(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  qty REAL NOT NULL,
  unit_price_paise INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS cart_items (
  product_id TEXT PRIMARY KEY REFERENCES products(id),
  qty REAL NOT NULL,
  unit_price_paise INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS held_bills (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  items_json TEXT NOT NULL,
  customer_id TEXT REFERENCES customers(id),
  created_at TEXT NOT NULL
);
