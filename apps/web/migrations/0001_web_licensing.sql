-- Batch b-12: apps/web Cloudflare D1 (SQLite) licensing schema
-- Mirrors locked contract in .agent/plan/b-12-spec.md §3.1 (Goldfish R4 PASS).

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS shops (
  shop_id TEXT PRIMARY KEY,
  phone TEXT NOT NULL UNIQUE,
  purchase_id TEXT NOT NULL UNIQUE,
  google_sub TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS checkout_intents (
  intent_id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL UNIQUE,
  shop_id TEXT NOT NULL,
  purchase_id TEXT NOT NULL,
  google_sub TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  plan TEXT NOT NULL CHECK(plan IN ('monthly', 'yearly')),
  amount_paise INTEGER NOT NULL CHECK(
    (plan = 'monthly' AND amount_paise = 19900) OR
    (plan = 'yearly' AND amount_paise = 195000)
  ),
  currency TEXT NOT NULL CHECK(currency = 'INR'),
  status TEXT NOT NULL CHECK(status IN ('created', 'captured', 'expired')),
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS licenses (
  license_id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(shop_id),
  plan TEXT NOT NULL CHECK(plan IN ('monthly', 'yearly')),
  issued_at TEXT NOT NULL,
  subscription_expires_at TEXT NOT NULL CHECK(subscription_expires_at > issued_at),
  lease_expires_at TEXT NOT NULL CHECK(
    lease_expires_at > issued_at AND
    lease_expires_at <= subscription_expires_at
  ),
  token_text TEXT NOT NULL UNIQUE CHECK(length(token_text) <= 1024),
  status TEXT NOT NULL CHECK(status IN ('active', 'revoked')),
  created_at TEXT NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_licenses_one_active
  ON licenses(shop_id)
  WHERE status = 'active';

CREATE TABLE IF NOT EXISTS devices (
  shop_id TEXT NOT NULL REFERENCES shops(shop_id),
  device_id TEXT NOT NULL CHECK(length(device_id) >= 1 AND length(device_id) <= 128),
  label TEXT CHECK(label IS NULL OR length(label) <= 64),
  status TEXT NOT NULL CHECK(status IN ('active', 'revoked')),
  activated_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  PRIMARY KEY(shop_id, device_id)
);

CREATE TRIGGER IF NOT EXISTS trg_devices_max2_insert
BEFORE INSERT ON devices
WHEN NEW.status = 'active'
  AND (
    SELECT COUNT(*)
    FROM devices
    WHERE shop_id = NEW.shop_id AND status = 'active'
  ) >= 2
BEGIN
  SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED');
END;

CREATE TRIGGER IF NOT EXISTS trg_devices_max2_update
BEFORE UPDATE OF status ON devices
WHEN NEW.status = 'active'
  AND OLD.status != 'active'
  AND (
    SELECT COUNT(*)
    FROM devices
    WHERE shop_id = NEW.shop_id AND status = 'active'
  ) >= 2
BEGIN
  SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED');
END;

CREATE TABLE IF NOT EXISTS payment_events (
  event_id TEXT PRIMARY KEY,
  provider_payment_id TEXT NOT NULL,
  shop_id TEXT NULL REFERENCES shops(shop_id),
  intent_id TEXT NULL REFERENCES checkout_intents(intent_id),
  plan TEXT NOT NULL CHECK(plan IN ('monthly', 'yearly')),
  amount_paise INTEGER NOT NULL CHECK(
    (plan = 'monthly' AND amount_paise = 19900) OR
    (plan = 'yearly' AND amount_paise = 195000)
  ),
  currency TEXT NOT NULL CHECK(currency = 'INR'),
  status TEXT NOT NULL CHECK(status IN ('captured', 'refunded', 'failed')),
  raw_sha256 TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE(provider_payment_id, status)
);

CREATE TABLE IF NOT EXISTS relink_audit (
  id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(shop_id),
  old_google_sub TEXT NOT NULL,
  new_google_sub TEXT NOT NULL,
  old_email TEXT NOT NULL,
  new_email TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS relink_attempts (
  id TEXT PRIMARY KEY,
  purchase_id TEXT NOT NULL,
  ip_sha256 TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_relink_attempts_purchase_time
  ON relink_attempts(purchase_id, created_at);

CREATE INDEX IF NOT EXISTS idx_relink_attempts_ip_time
  ON relink_attempts(ip_sha256, created_at);
