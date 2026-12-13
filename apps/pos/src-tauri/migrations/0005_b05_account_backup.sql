PRAGMA foreign_keys = ON;

ALTER TABLE store_settings ADD COLUMN round_off_mode TEXT NOT NULL DEFAULT 'customer';
ALTER TABLE store_settings ADD COLUMN google_email TEXT;
ALTER TABLE store_settings ADD COLUMN google_client_id TEXT;
ALTER TABLE store_settings ADD COLUMN google_refresh_token TEXT;
ALTER TABLE store_settings ADD COLUMN last_drive_backup_at TEXT;
ALTER TABLE store_settings ADD COLUMN last_drive_backup_size_bytes INTEGER;

CREATE TRIGGER IF NOT EXISTS store_settings_round_off_mode_check
BEFORE UPDATE ON store_settings
FOR EACH ROW WHEN NEW.round_off_mode NOT IN ('customer', 'shop', 'off')
BEGIN
    SELECT RAISE(ABORT, 'Invalid round_off_mode');
END;

CREATE TRIGGER IF NOT EXISTS store_settings_round_off_mode_insert_check
BEFORE INSERT ON store_settings
FOR EACH ROW WHEN NEW.round_off_mode NOT IN ('customer', 'shop', 'off')
BEGIN
    SELECT RAISE(ABORT, 'Invalid round_off_mode');
END;
