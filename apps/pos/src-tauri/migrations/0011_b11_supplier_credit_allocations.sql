PRAGMA foreign_keys = ON;
ALTER TABLE suppliers ADD COLUMN credit_days INTEGER NOT NULL DEFAULT 0
  CHECK (credit_days >= 0 AND credit_days <= 365);
ALTER TABLE purchase_orders ADD COLUMN credit_days INTEGER
  CHECK (credit_days IS NULL OR (credit_days >= 0 AND credit_days <= 365));
ALTER TABLE purchase_orders ADD COLUMN due_date TEXT
  CHECK (due_date IS NULL OR credit_days IS NOT NULL);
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
