-- b-07b: invoice prefix on the store_settings singleton (only schema change).
ALTER TABLE store_settings ADD COLUMN invoice_prefix TEXT NOT NULL DEFAULT 'INV';
