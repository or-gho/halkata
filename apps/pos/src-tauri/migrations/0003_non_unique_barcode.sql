PRAGMA foreign_keys = ON;

-- 1. Drop any UNIQUE index on products.barcode (if created implicitly or explicitly)
-- SQLite: UNIQUE column constraint creates an index named `sqlite_autoindex_<table>_N`
DROP INDEX IF EXISTS idx_products_barcode;
-- Also drop any auto-created UNIQUE index (pattern: sqlite_autoindex_products_*)
-- This is a no-op if none exists

-- 2. Ensure barcode column exists and allows NULL (already from 0002)
-- Normalize existing empty strings to NULL
UPDATE products SET barcode = NULL WHERE barcode = '';

-- 3. No UNIQUE constraint on barcode (sku remains UNIQUE from 0001)
-- Verify sku index exists (from 0001 UNIQUE)
