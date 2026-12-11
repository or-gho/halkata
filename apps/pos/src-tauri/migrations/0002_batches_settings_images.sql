PRAGMA foreign_keys = ON;

-- store_settings singleton (id = 1, TEXT to match TS string / Rust String)
CREATE TABLE IF NOT EXISTS store_settings (
  id TEXT PRIMARY KEY DEFAULT '1',
  shop_name TEXT NOT NULL DEFAULT 'Hal-Khata',
  upi_id TEXT,
  phone TEXT,
  address TEXT,
  gstin TEXT,
  updated_at TEXT NOT NULL
);

INSERT INTO store_settings (id, shop_name, updated_at)
SELECT '1', 'Hal-Khata', datetime('now')
WHERE NOT EXISTS (SELECT 1 FROM store_settings WHERE id = '1');

-- product_batches table
CREATE TABLE IF NOT EXISTS product_batches (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  batch_code TEXT NOT NULL UNIQUE,
  cost_price_paise INTEGER NOT NULL,
  qty_received REAL NOT NULL,
  qty_remaining REAL NOT NULL,
  expiry_date TEXT,
  created_at TEXT NOT NULL
);

-- Extend products with image_path and barcode (guarded by PRAGMA table_info in Rust)
ALTER TABLE products ADD COLUMN image_path TEXT;
ALTER TABLE products ADD COLUMN barcode TEXT;

-- Extend invoices with invoice_no
ALTER TABLE invoices ADD COLUMN invoice_no TEXT NOT NULL DEFAULT 'INV-0001';

-- Extend invoice_items with batch_id and cost_price_paise
ALTER TABLE invoice_items ADD COLUMN batch_id TEXT REFERENCES product_batches(id);
ALTER TABLE invoice_items ADD COLUMN cost_price_paise INTEGER;

CREATE INDEX IF NOT EXISTS idx_product_batches_batch_code ON product_batches(batch_code);
CREATE INDEX IF NOT EXISTS idx_product_batches_product_id ON product_batches(product_id);
CREATE INDEX IF NOT EXISTS idx_invoice_items_batch_id ON invoice_items(batch_id);
