-- b-09: FY-scoped invoice numbering + khata invoice identity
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
