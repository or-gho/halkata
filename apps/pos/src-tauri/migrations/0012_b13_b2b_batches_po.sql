PRAGMA foreign_keys = OFF;

-- customers: optional GSTIN (15-char Indian GSTIN)
ALTER TABLE customers ADD COLUMN gstin TEXT CHECK(gstin IS NULL OR length(gstin) = 15);

-- invoices: B2C/B2B classification and optional buyer GSTIN
ALTER TABLE invoices ADD COLUMN invoice_type TEXT NOT NULL DEFAULT 'B2C' CHECK(invoice_type IN ('B2C','B2B'));
ALTER TABLE invoices ADD COLUMN buyer_gstin TEXT CHECK(buyer_gstin IS NULL OR length(buyer_gstin) = 15);

-- purchase_orders: allow cash/no-supplier POs (supplier_id NULL requires credit_days = 0 and due_date IS NULL)
CREATE TABLE purchase_orders_new (
  id TEXT PRIMARY KEY,
  supplier_id TEXT NULL REFERENCES suppliers(id),
  subtotal_paise INTEGER NOT NULL CHECK (subtotal_paise >= 0),
  gst_paise INTEGER NOT NULL CHECK (gst_paise >= 0),
  total_paise INTEGER NOT NULL CHECK (total_paise >= 0),
  idempotency_key TEXT,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL,
  credit_days INTEGER CHECK (credit_days IS NULL OR (credit_days >= 0 AND credit_days <= 365)),
  due_date TEXT CHECK (due_date IS NULL OR credit_days IS NOT NULL),
  CHECK (total_paise = subtotal_paise + gst_paise),
  CHECK (supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))
);

INSERT INTO purchase_orders_new (id, supplier_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at, device_id, credit_days, due_date)
SELECT id, supplier_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at, device_id, credit_days, due_date FROM purchase_orders;

DROP TRIGGER IF EXISTS supplier_payment_allocations_same_supplier;
DROP TABLE purchase_orders;
ALTER TABLE purchase_orders_new RENAME TO purchase_orders;
CREATE INDEX IF NOT EXISTS idx_purchase_orders_supplier ON purchase_orders(supplier_id);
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

-- product_batches: per-batch pricing, PO link, and unique (product_id, batch_code)
ALTER TABLE product_batches ADD COLUMN mrp_paise INTEGER CHECK(mrp_paise IS NULL OR mrp_paise >= 0);
ALTER TABLE product_batches ADD COLUMN selling_price_paise INTEGER CHECK(selling_price_paise IS NULL OR selling_price_paise >= 0);
ALTER TABLE product_batches ADD COLUMN purchase_order_id TEXT REFERENCES purchase_orders(id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_product_batches_prod_code ON product_batches(product_id, batch_code);

-- purchase_order_items: B2B PO pack/discount/free quantity fields
ALTER TABLE purchase_order_items ADD COLUMN case_qty REAL CHECK(case_qty IS NULL OR (case_qty >= 0 AND case_qty <= 1000000));
ALTER TABLE purchase_order_items ADD COLUMN pack_size REAL NOT NULL DEFAULT 1 CHECK(pack_size > 0 AND pack_size <= 100000);
ALTER TABLE purchase_order_items ADD COLUMN discount_bps INTEGER NOT NULL DEFAULT 0 CHECK(discount_bps >= 0 AND discount_bps <= 10000);
ALTER TABLE purchase_order_items ADD COLUMN free_qty REAL NOT NULL DEFAULT 0 CHECK(free_qty >= 0 AND free_qty <= 1000000);

PRAGMA foreign_key_check;
PRAGMA foreign_keys = ON;
