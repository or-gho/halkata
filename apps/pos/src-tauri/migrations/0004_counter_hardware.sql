PRAGMA foreign_keys = ON;

ALTER TABLE store_settings ADD COLUMN printer_type TEXT NOT NULL DEFAULT 'none';
ALTER TABLE store_settings ADD COLUMN printer_name TEXT NOT NULL DEFAULT '';
ALTER TABLE store_settings ADD COLUMN printer_address TEXT NOT NULL DEFAULT '';
ALTER TABLE store_settings ADD COLUMN paper_width_mm INTEGER NOT NULL DEFAULT 58;
ALTER TABLE store_settings ADD COLUMN auto_print INTEGER NOT NULL DEFAULT 0;

-- CHECK constraints via triggers (SQLite has no ALTER TABLE ADD CONSTRAINT)
CREATE TRIGGER IF NOT EXISTS store_settings_paper_width_check
BEFORE UPDATE ON store_settings
FOR EACH ROW WHEN NEW.paper_width_mm NOT IN (58, 80)
BEGIN
    SELECT RAISE(ABORT, 'Invalid paper_width_mm');
END;

CREATE TRIGGER IF NOT EXISTS store_settings_printer_type_check
BEFORE UPDATE ON store_settings
FOR EACH ROW WHEN NEW.printer_type NOT IN ('none', 'bluetooth', 'usb')
BEGIN
    SELECT RAISE(ABORT, 'Invalid printer_type');
END;
