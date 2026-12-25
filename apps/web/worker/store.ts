import {
  computeLeaseExpiryIso,
  makeError,
  normalizePhone,
  toUtcSecondIso,
} from './pure';
import { signLicenseToken } from './auth';
import {
  MAX_DEVICE_ID_LEN,
  MAX_DEVICE_LABEL_LEN,
  MAX_PURCHASE_ID_LEN,
  PLANS,
  RELINK_RATE_LIMIT,
  RELINK_WINDOW_SECONDS,
  type DeviceStatus,
  type LicenseStatus,
  type PaymentStatus,
  type PlanId,
  type Result,
} from './types';

export interface ShopRow {
  shop_id: string;
  phone: string;
  purchase_id: string;
  google_sub: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface LicenseRow {
  license_id: string;
  shop_id: string;
  plan: PlanId;
  issued_at: string;
  subscription_expires_at: string;
  lease_expires_at: string;
  token_text: string;
  status: LicenseStatus;
  created_at: string;
}

export interface DeviceRow {
  shop_id: string;
  device_id: string;
  label: string | null;
  status: DeviceStatus;
  activated_at: string;
  last_seen_at: string;
}

export interface CheckoutIntentRow {
  intent_id: string;
  order_id: string;
  shop_id: string;
  purchase_id: string;
  google_sub: string;
  email: string;
  phone: string;
  plan: PlanId;
  amount_paise: number;
  currency: string;
  status: 'created' | 'captured' | 'expired';
  created_at: string;
}

export interface MeResponse {
  shop_id: string;
  phone: string;
  purchase_id: string;
  email: string;
  license: {
    token_text: string | null;
    plan: PlanId;
    issued_at: string;
    lease_expires_at: string;
    subscription_expires_at: string;
    status: 'active' | 'revoked' | 'expired';
  } | null;
  devices: DeviceRow[];
}

export interface CheckoutInitResponse {
  shop_id: string;
  purchase_id: string;
  order_id: string;
  plan: PlanId;
  amount_paise: number;
  currency: 'INR';
  notes: {
    shop_id: string;
    purchase_id: string;
    plan: PlanId;
  };
}

export interface RazorpayWebhookPayload {
  event_id: string;
  provider_payment_id: string;
  order_id?: string;
  amount_paise: number;
  currency: string;
  status: PaymentStatus;
  shop_id?: string;
  purchase_id?: string;
  plan: PlanId;
}

const SECONDS_PER_DAY = 86400;

function parseIsoSec(iso: string): number {
  return Math.floor(Date.parse(iso) / 1000);
}

function makePurchaseId(): string {
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  const alphabet = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  let body = '';
  for (const b of bytes) {
    body += alphabet[b % alphabet.length];
  }
  return `HK-${body}`;
}

export function isPlanId(v: unknown): v is PlanId {
  return v === 'monthly' || v === 'yearly';
}

export function isPaymentStatus(v: unknown): v is PaymentStatus {
  return v === 'captured' || v === 'refunded' || v === 'failed';
}

function validateDeviceId(raw: unknown): Result<string> {
  if (typeof raw !== 'string') {
    return { ok: false, error: makeError('INVALID_INPUT', 'device_id must be a string') };
  }
  const trimmed = raw.trim();
  if (trimmed.length === 0 || trimmed.length > MAX_DEVICE_ID_LEN) {
    return { ok: false, error: makeError('INVALID_INPUT', 'Invalid device_id length') };
  }
  return { ok: true, value: trimmed };
}

function validateDeviceLabel(raw: unknown): Result<string | null> {
  if (raw === undefined || raw === null) {
    return { ok: true, value: null };
  }
  if (typeof raw !== 'string') {
    return { ok: false, error: makeError('INVALID_INPUT', 'label must be a string') };
  }
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: true, value: null };
  }
  if (trimmed.length > MAX_DEVICE_LABEL_LEN) {
    return { ok: false, error: makeError('INVALID_INPUT', 'Invalid label length') };
  }
  return { ok: true, value: trimmed };
}

export async function getMeWithOptionalRefresh(
  db: D1Database,
  googleSub: string,
  nowSec: number,
  privateKey: CryptoKey | null,
): Promise<Result<MeResponse>> {
  const shop = await db
    .prepare('SELECT * FROM shops WHERE google_sub = ?')
    .bind(googleSub)
    .first<ShopRow>();

  if (!shop) {
    return { ok: false, error: makeError('SHOP_NOT_FOUND', 'Shop not found for account') };
  }

  let license = await db
    .prepare(
      'SELECT * FROM licenses WHERE shop_id = ? ORDER BY created_at DESC, rowid DESC LIMIT 1',
    )
    .bind(shop.shop_id)
    .first<LicenseRow>();

  const devicesRes = await db
    .prepare('SELECT * FROM devices WHERE shop_id = ? ORDER BY activated_at ASC, device_id ASC')
    .bind(shop.shop_id)
    .all<DeviceRow>();
  const devices = devicesRes.results ?? [];

  if (!license) {
    return {
      ok: true,
      value: {
        shop_id: shop.shop_id,
        phone: shop.phone,
        purchase_id: shop.purchase_id,
        email: shop.email,
        license: null,
        devices,
      },
    };
  }

  const subExpSec = parseIsoSec(license.subscription_expires_at);
  const leaseExpSec = parseIsoSec(license.lease_expires_at);

  if (license.status === 'revoked') {
    return {
      ok: true,
      value: {
        shop_id: shop.shop_id,
        phone: shop.phone,
        purchase_id: shop.purchase_id,
        email: shop.email,
        license: {
          token_text: null,
          plan: license.plan,
          issued_at: license.issued_at,
          lease_expires_at: license.lease_expires_at,
          subscription_expires_at: license.subscription_expires_at,
          status: 'revoked',
        },
        devices,
      },
    };
  }

  if (nowSec >= subExpSec) {
    return {
      ok: true,
      value: {
        shop_id: shop.shop_id,
        phone: shop.phone,
        purchase_id: shop.purchase_id,
        email: shop.email,
        license: {
          token_text: license.token_text,
          plan: license.plan,
          issued_at: license.issued_at,
          lease_expires_at: license.lease_expires_at,
          subscription_expires_at: license.subscription_expires_at,
          status: 'expired',
        },
        devices,
      },
    };
  }

  // Whole-second UTC guard (R2-3): only re-sign and update when now_sec + 1 < subscription_expires_sec
  if (nowSec >= leaseExpSec && privateKey) {
    const windowRes = computeLeaseExpiryIso(nowSec, subExpSec);
    if (windowRes.ok && windowRes.value.can_refresh) {
      const signed = await signLicenseToken(
        {
          issued_at: windowRes.value.issued_at,
          expires_at: windowRes.value.lease_expires_at,
          plan: license.plan,
        },
        privateKey,
      );
      if (signed.ok) {
        await db
          .prepare(
            "UPDATE licenses SET issued_at = ?, lease_expires_at = ?, token_text = ? WHERE license_id = ? AND status = 'active'",
          )
          .bind(
            windowRes.value.issued_at,
            windowRes.value.lease_expires_at,
            signed.value,
            license.license_id,
          )
          .run();
        license = {
          ...license,
          issued_at: windowRes.value.issued_at,
          lease_expires_at: windowRes.value.lease_expires_at,
          token_text: signed.value,
        };
      }
    }
  }

  return {
    ok: true,
    value: {
      shop_id: shop.shop_id,
      phone: shop.phone,
      purchase_id: shop.purchase_id,
      email: shop.email,
      license: {
        token_text: license.token_text,
        plan: license.plan,
        issued_at: license.issued_at,
        lease_expires_at: license.lease_expires_at,
        subscription_expires_at: license.subscription_expires_at,
        status: 'active',
      },
      devices,
    },
  };
}

export async function createCheckoutIntent(
  db: D1Database,
  googleSub: string,
  email: string,
  rawPlan: unknown,
  rawPhone: unknown,
  nowSec: number,
  makeOrderId: () => string = () => `order_test_${crypto.randomUUID()}`,
): Promise<Result<CheckoutInitResponse>> {
  if (!isPlanId(rawPlan)) {
    return { ok: false, error: makeError('INVALID_INPUT', 'Invalid plan') };
  }
  if (typeof rawPhone !== 'string') {
    return { ok: false, error: makeError('INVALID_PHONE', 'Invalid phone number') };
  }
  const phoneRes = normalizePhone(rawPhone);
  if (!phoneRes.ok) {
    return phoneRes;
  }
  const phone = phoneRes.value;

  const existingBySub = await db
    .prepare('SELECT * FROM shops WHERE google_sub = ?')
    .bind(googleSub)
    .first<ShopRow>();

  if (existingBySub && existingBySub.phone !== phone) {
    return { ok: false, error: makeError('PHONE_MISMATCH', 'Phone does not match existing shop') };
  }

  const existingByPhone = await db
    .prepare('SELECT * FROM shops WHERE phone = ?')
    .bind(phone)
    .first<ShopRow>();

  if (existingByPhone && existingByPhone.google_sub !== googleSub) {
    return {
      ok: false,
      error: makeError('ACCOUNT_ALREADY_BOUND', 'Phone is already bound to another account'),
    };
  }

  const shopId = existingBySub?.shop_id ?? crypto.randomUUID();
  const purchaseId = existingBySub?.purchase_id ?? makePurchaseId();
  const intentId = crypto.randomUUID();
  const orderId = makeOrderId();
  const amountPaise = PLANS[rawPlan].amount_paise;
  const createdAt = toUtcSecondIso(nowSec);

  // Writes ONLY to checkout_intents — never creates an unpaid shops row (R2-2).
  await db
    .prepare(
      `INSERT INTO checkout_intents (
        intent_id, order_id, shop_id, purchase_id, google_sub, email, phone,
        plan, amount_paise, currency, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'INR', 'created', ?)`,
    )
    .bind(
      intentId,
      orderId,
      shopId,
      purchaseId,
      googleSub,
      email,
      phone,
      rawPlan,
      amountPaise,
      createdAt,
    )
    .run();

  return {
    ok: true,
    value: {
      shop_id: shopId,
      purchase_id: purchaseId,
      order_id: orderId,
      plan: rawPlan,
      amount_paise: amountPaise,
      currency: 'INR',
      notes: {
        shop_id: shopId,
        purchase_id: purchaseId,
        plan: rawPlan,
      },
    },
  };
}

export async function activateDevice(
  db: D1Database,
  googleSub: string,
  rawDeviceId: unknown,
  rawLabel: unknown,
  nowSec: number,
): Promise<Result<{ device_id: string; status: 'active'; active_count: number }>> {
  const idRes = validateDeviceId(rawDeviceId);
  if (!idRes.ok) {
    return idRes;
  }
  const labelRes = validateDeviceLabel(rawLabel);
  if (!labelRes.ok) {
    return labelRes;
  }

  const shop = await db
    .prepare('SELECT * FROM shops WHERE google_sub = ?')
    .bind(googleSub)
    .first<ShopRow>();
  if (!shop) {
    return { ok: false, error: makeError('SHOP_NOT_FOUND', 'Shop not found for account') };
  }

  const activeLicense = await db
    .prepare("SELECT * FROM licenses WHERE shop_id = ? AND status = 'active' LIMIT 1")
    .bind(shop.shop_id)
    .first<LicenseRow>();

  if (!activeLicense || nowSec >= parseIsoSec(activeLicense.subscription_expires_at)) {
    return { ok: false, error: makeError('LICENSE_REVOKED', 'No active valid license') };
  }

  const nowIso = toUtcSecondIso(nowSec);
  // Single atomic conditional SQL write + D1.batch() (Audit R1 B1):
  // - If device is already 'active', update last_seen_at/label idempotently (no slot consumed).
  // - If device is 'revoked', reactivate ONLY if active count < 2.
  // - If device is new, insert ONLY if active count < 2.
  // SQLite BEFORE INSERT / BEFORE UPDATE triggers remain the hard DB-level backstop.
  try {
    const [, activeCheck] = await db.batch([
      db
        .prepare(
          `UPDATE devices
           SET status = 'active',
               label = COALESCE(?, label),
               activated_at = CASE WHEN status = 'revoked' THEN ? ELSE activated_at END,
               last_seen_at = ?
           WHERE shop_id = ?
             AND device_id = ?
             AND (
               status = 'active'
               OR (SELECT COUNT(*) FROM devices WHERE shop_id = ? AND status = 'active') < 2
             )`,
        )
        .bind(labelRes.value, nowIso, nowIso, shop.shop_id, idRes.value, shop.shop_id),
      db
        .prepare(
          `INSERT INTO devices (shop_id, device_id, label, status, activated_at, last_seen_at)
           SELECT ?, ?, ?, 'active', ?, ?
           WHERE NOT EXISTS (SELECT 1 FROM devices WHERE shop_id = ? AND device_id = ?)
             AND (SELECT COUNT(*) FROM devices WHERE shop_id = ? AND status = 'active') < 2`,
        )
        .bind(
          shop.shop_id,
          idRes.value,
          labelRes.value,
          nowIso,
          nowIso,
          shop.shop_id,
          idRes.value,
          shop.shop_id,
        ),
    ]);
    void activeCheck;
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (msg.includes('DEVICE_LIMIT_EXCEEDED')) {
      return { ok: false, error: makeError('DEVICE_LIMIT_EXCEEDED', 'Maximum 2 active devices allowed') };
    }
    throw e;
  }

  const verifiedRow = await db
    .prepare("SELECT status FROM devices WHERE shop_id = ? AND device_id = ?")
    .bind(shop.shop_id, idRes.value)
    .first<{ status: DeviceStatus }>();
  if (!verifiedRow || verifiedRow.status !== 'active') {
    return { ok: false, error: makeError('DEVICE_LIMIT_EXCEEDED', 'Maximum 2 active devices allowed') };
  }

  const countRow = await db
    .prepare("SELECT COUNT(*) AS cnt FROM devices WHERE shop_id = ? AND status = 'active'")
    .bind(shop.shop_id)
    .first<{ cnt: number }>();

  return {
    ok: true,
    value: {
      device_id: idRes.value,
      status: 'active',
      active_count: Number(countRow?.cnt ?? 1),
    },
  };
}

export async function deactivateDevice(
  db: D1Database,
  googleSub: string,
  rawDeviceId: unknown,
  nowSec: number,
): Promise<Result<{ device_id: string; status: 'revoked'; active_count: number }>> {
  const idRes = validateDeviceId(rawDeviceId);
  if (!idRes.ok) {
    return idRes;
  }

  const shop = await db
    .prepare('SELECT * FROM shops WHERE google_sub = ?')
    .bind(googleSub)
    .first<ShopRow>();
  if (!shop) {
    return { ok: false, error: makeError('SHOP_NOT_FOUND', 'Shop not found for account') };
  }

  const existing = await db
    .prepare("SELECT device_id FROM devices WHERE shop_id = ? AND device_id = ? AND status = 'active'")
    .bind(shop.shop_id, idRes.value)
    .first<{ device_id: string }>();

  if (!existing) {
    return { ok: false, error: makeError('DEVICE_NOT_FOUND', 'Active device not found') };
  }

  const nowIso = toUtcSecondIso(nowSec);
  await db
    .prepare(
      "UPDATE devices SET status = 'revoked', last_seen_at = ? WHERE shop_id = ? AND device_id = ? AND status = 'active'",
    )
    .bind(nowIso, shop.shop_id, idRes.value)
    .run();

  const countRow = await db
    .prepare("SELECT COUNT(*) AS cnt FROM devices WHERE shop_id = ? AND status = 'active'")
    .bind(shop.shop_id)
    .first<{ cnt: number }>();

  return {
    ok: true,
    value: {
      device_id: idRes.value,
      status: 'revoked',
      active_count: Number(countRow?.cnt ?? 0),
    },
  };
}

export async function relinkAccount(
  db: D1Database,
  newGoogleSub: string,
  newEmail: string,
  rawPurchaseId: unknown,
  rawPhone: unknown,
  ipSha256: string,
  nowSec: number,
): Promise<Result<{ shop_id: string; email: string; google_sub: string; relinked: boolean }>> {
  if (
    typeof rawPurchaseId !== 'string' ||
    rawPurchaseId.trim().length === 0 ||
    rawPurchaseId.trim().length > MAX_PURCHASE_ID_LEN
  ) {
    return { ok: false, error: makeError('INVALID_INPUT', 'Invalid purchase_id') };
  }
  const purchaseId = rawPurchaseId.trim();

  if (typeof rawPhone !== 'string') {
    return { ok: false, error: makeError('INVALID_PHONE', 'Invalid phone number') };
  }
  const phoneRes = normalizePhone(rawPhone);
  if (!phoneRes.ok) {
    return phoneRes;
  }
  const phone = phoneRes.value;

  const cutoffIso = toUtcSecondIso(nowSec - RELINK_WINDOW_SECONDS);
  const nowIso = toUtcSecondIso(nowSec);

  const byPurchase = await db
    .prepare(
      'SELECT COUNT(*) AS cnt FROM relink_attempts WHERE purchase_id = ? AND created_at > ?',
    )
    .bind(purchaseId, cutoffIso)
    .first<{ cnt: number }>();
  const byIp = await db
    .prepare(
      'SELECT COUNT(*) AS cnt FROM relink_attempts WHERE ip_sha256 = ? AND created_at > ?',
    )
    .bind(ipSha256, cutoffIso)
    .first<{ cnt: number }>();

  if (
    Number(byPurchase?.cnt ?? 0) >= RELINK_RATE_LIMIT ||
    Number(byIp?.cnt ?? 0) >= RELINK_RATE_LIMIT
  ) {
    return { ok: false, error: makeError('RATE_LIMITED', 'Too many relink attempts; try later') };
  }

  await db
    .prepare(
      'INSERT INTO relink_attempts (id, purchase_id, ip_sha256, created_at) VALUES (?, ?, ?, ?)',
    )
    .bind(crypto.randomUUID(), purchaseId, ipSha256, nowIso)
    .run();

  const shop = await db
    .prepare('SELECT * FROM shops WHERE purchase_id = ?')
    .bind(purchaseId)
    .first<ShopRow>();

  if (!shop) {
    return { ok: false, error: makeError('PURCHASE_NOT_FOUND', 'Purchase ID not found') };
  }
  if (shop.phone !== phone) {
    return { ok: false, error: makeError('PHONE_MISMATCH', 'Phone does not match purchase') };
  }
  if (shop.google_sub === newGoogleSub) {
    return {
      ok: true,
      value: {
        shop_id: shop.shop_id,
        email: shop.email,
        google_sub: shop.google_sub,
        relinked: false,
      },
    };
  }

  const conflicting = await db
    .prepare('SELECT shop_id FROM shops WHERE google_sub = ?')
    .bind(newGoogleSub)
    .first<{ shop_id: string }>();

  if (conflicting && conflicting.shop_id !== shop.shop_id) {
    return {
      ok: false,
      error: makeError('ACCOUNT_ALREADY_BOUND', 'Google account is already linked to another shop'),
    };
  }

  await db.batch([
    db
      .prepare('UPDATE shops SET google_sub = ?, email = ?, updated_at = ? WHERE shop_id = ?')
      .bind(newGoogleSub, newEmail, nowIso, shop.shop_id),
    db
      .prepare(
        'INSERT INTO relink_audit (id, shop_id, old_google_sub, new_google_sub, old_email, new_email, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      )
      .bind(
        crypto.randomUUID(),
        shop.shop_id,
        shop.google_sub,
        newGoogleSub,
        shop.email,
        newEmail,
        nowIso,
      ),
  ]);

  return {
    ok: true,
    value: {
      shop_id: shop.shop_id,
      email: newEmail,
      google_sub: newGoogleSub,
      relinked: true,
    },
  };
}

export async function processRazorpayWebhook(
  db: D1Database,
  payload: RazorpayWebhookPayload,
  rawSha256: string,
  nowSec: number,
  privateKey: CryptoKey | null,
): Promise<
  Result<{ ok: true; idempotent: boolean; status: PaymentStatus; license_id?: string }>
> {
  if (!payload.event_id || !payload.provider_payment_id) {
    return { ok: false, error: makeError('INVALID_INPUT', 'Missing event_id or payment id') };
  }
  if (!isPlanId(payload.plan) || !isPaymentStatus(payload.status)) {
    return { ok: false, error: makeError('INVALID_INPUT', 'Invalid plan or payment status') };
  }
  if (payload.currency !== 'INR') {
    return { ok: false, error: makeError('INVALID_INPUT', 'Unsupported currency') };
  }
  if (payload.amount_paise !== PLANS[payload.plan].amount_paise) {
    return { ok: false, error: makeError('INVALID_INPUT', 'Amount does not match plan catalog') };
  }

  // 1. Check event_id idempotency first
  const existingEvent = await db
    .prepare('SELECT event_id, raw_sha256, status FROM payment_events WHERE event_id = ?')
    .bind(payload.event_id)
    .first<{ event_id: string; raw_sha256: string; status: PaymentStatus }>();

  if (existingEvent) {
    if (existingEvent.raw_sha256 === rawSha256) {
      return {
        ok: true,
        value: { ok: true, idempotent: true, status: existingEvent.status },
      };
    }
    return {
      ok: false,
      error: makeError('EVENT_CONFLICT', 'event_id already recorded with different payload'),
    };
  }

  // 2. Check UNIQUE(provider_payment_id, status) conflict across distinct event_ids (R2-1)
  const existingPaymentStatus = await db
    .prepare(
      'SELECT event_id FROM payment_events WHERE provider_payment_id = ? AND status = ?',
    )
    .bind(payload.provider_payment_id, payload.status)
    .first<{ event_id: string }>();

  if (existingPaymentStatus) {
    return {
      ok: false,
      error: makeError('EVENT_CONFLICT', 'Duplicate provider_payment_id for status'),
    };
  }

  // 3. Resolve originating checkout_intent (if present)
  let intent: CheckoutIntentRow | null = null;
  if (payload.order_id) {
    intent = await db
      .prepare('SELECT * FROM checkout_intents WHERE order_id = ?')
      .bind(payload.order_id)
      .first<CheckoutIntentRow>();
  } else if (payload.shop_id) {
    intent = await db
      .prepare(
        'SELECT * FROM checkout_intents WHERE shop_id = ? AND plan = ? ORDER BY created_at DESC LIMIT 1',
      )
      .bind(payload.shop_id, payload.plan)
      .first<CheckoutIntentRow>();
  }

  const nowIso = toUtcSecondIso(nowSec);

  // Branch A: failed — nullable shop_id + intent_id (R3-1: no unpaid shops row)
  if (payload.status === 'failed') {
    const existingShopId = intent
      ? (
          await db
            .prepare('SELECT shop_id FROM shops WHERE shop_id = ?')
            .bind(intent.shop_id)
            .first<{ shop_id: string }>()
        )?.shop_id ?? null
      : payload.shop_id
        ? (
            await db
              .prepare('SELECT shop_id FROM shops WHERE shop_id = ?')
              .bind(payload.shop_id)
              .first<{ shop_id: string }>()
          )?.shop_id ?? null
        : null;

    await db
      .prepare(
        `INSERT INTO payment_events (
          event_id, provider_payment_id, shop_id, intent_id, plan, amount_paise, currency, status, raw_sha256, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, 'INR', 'failed', ?, ?)`,
      )
      .bind(
        payload.event_id,
        payload.provider_payment_id,
        existingShopId,
        intent?.intent_id ?? null,
        payload.plan,
        payload.amount_paise,
        rawSha256,
        nowIso,
      )
      .run();

    return { ok: true, value: { ok: true, idempotent: false, status: 'failed' } };
  }

  // Branch B: refunded — transition on same provider_payment_id & revoke active license
  if (payload.status === 'refunded') {
    const capturedEvent = await db
      .prepare(
        "SELECT shop_id, intent_id FROM payment_events WHERE provider_payment_id = ? AND status = 'captured' LIMIT 1",
      )
      .bind(payload.provider_payment_id)
      .first<{ shop_id: string | null; intent_id: string | null }>();

    const targetShopId = capturedEvent?.shop_id ?? payload.shop_id ?? intent?.shop_id ?? null;
    if (!targetShopId) {
      return { ok: false, error: makeError('SHOP_NOT_FOUND', 'Shop not found for refund') };
    }

    await db.batch([
      db
        .prepare(
          `INSERT INTO payment_events (
            event_id, provider_payment_id, shop_id, intent_id, plan, amount_paise, currency, status, raw_sha256, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, 'INR', 'refunded', ?, ?)`,
        )
        .bind(
          payload.event_id,
          payload.provider_payment_id,
          targetShopId,
          capturedEvent?.intent_id ?? intent?.intent_id ?? null,
          payload.plan,
          payload.amount_paise,
          rawSha256,
          nowIso,
        ),
      db
        .prepare("UPDATE licenses SET status = 'revoked' WHERE shop_id = ? AND status = 'active'")
        .bind(targetShopId),
    ]);

    return { ok: true, value: { ok: true, idempotent: false, status: 'refunded' } };
  }

  // Branch C: captured — requires privateKey & bound intent/shop
  if (!privateKey) {
    return {
      ok: false,
      error: makeError('CONFIG_ERROR', 'LICENSE_PRIVATE_KEY is not configured'),
    };
  }
  if (!intent) {
    return {
      ok: false,
      error: makeError('SHOP_NOT_FOUND', 'Originating checkout_intent not found'),
    };
  }

  // Resolve existing shop conflict (R3-1): check google_sub and phone before inserting
  const shopBySub = await db
    .prepare('SELECT * FROM shops WHERE google_sub = ?')
    .bind(intent.google_sub)
    .first<ShopRow>();
  const shopByPhone = await db
    .prepare('SELECT * FROM shops WHERE phone = ?')
    .bind(intent.phone)
    .first<ShopRow>();

  if (shopByPhone && shopByPhone.google_sub !== intent.google_sub) {
    return {
      ok: false,
      error: makeError(
        'ACCOUNT_ALREADY_BOUND',
        'Phone was captured concurrently by another Google account',
      ),
    };
  }

  const resolvedShopId = shopBySub?.shop_id ?? shopByPhone?.shop_id ?? intent.shop_id;
  const subExpSec = nowSec + PLANS[payload.plan].days * SECONDS_PER_DAY;
  const leaseWindow = computeLeaseExpiryIso(nowSec, subExpSec);
  if (!leaseWindow.ok || !leaseWindow.value.can_refresh) {
    return { ok: false, error: makeError('INVALID_INPUT', 'Invalid license lease window') };
  }

  const tokenRes = await signLicenseToken(
    {
      issued_at: leaseWindow.value.issued_at,
      expires_at: leaseWindow.value.lease_expires_at,
      plan: payload.plan,
    },
    privateKey,
  );
  if (!tokenRes.ok) {
    return tokenRes;
  }

  const licenseId = crypto.randomUUID();
  const subExpIso = toUtcSecondIso(subExpSec);
  const stmts: D1PreparedStatement[] = [];

  if (shopBySub || shopByPhone) {
    stmts.push(
      db
        .prepare('UPDATE shops SET email = ?, updated_at = ? WHERE shop_id = ?')
        .bind(intent.email, nowIso, resolvedShopId),
    );
  } else {
    stmts.push(
      db
        .prepare(
          'INSERT INTO shops (shop_id, phone, purchase_id, google_sub, email, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        )
        .bind(
          resolvedShopId,
          intent.phone,
          intent.purchase_id,
          intent.google_sub,
          intent.email,
          nowIso,
          nowIso,
        ),
    );
  }

  stmts.push(
    db
      .prepare("UPDATE checkout_intents SET status = 'captured' WHERE intent_id = ?")
      .bind(intent.intent_id),
    db
      .prepare(
        `INSERT INTO payment_events (
          event_id, provider_payment_id, shop_id, intent_id, plan, amount_paise, currency, status, raw_sha256, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, 'INR', 'captured', ?, ?)`,
      )
      .bind(
        payload.event_id,
        payload.provider_payment_id,
        resolvedShopId,
        intent.intent_id,
        payload.plan,
        payload.amount_paise,
        rawSha256,
        nowIso,
      ),
    db
      .prepare("UPDATE licenses SET status = 'revoked' WHERE shop_id = ? AND status = 'active'")
      .bind(resolvedShopId),
    db
      .prepare(
        `INSERT INTO licenses (
          license_id, shop_id, plan, issued_at, subscription_expires_at, lease_expires_at, token_text, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?)`,
      )
      .bind(
        licenseId,
        resolvedShopId,
        payload.plan,
        leaseWindow.value.issued_at,
        subExpIso,
        leaseWindow.value.lease_expires_at,
        tokenRes.value,
        nowIso,
      ),
  );

  await db.batch(stmts);

  return {
    ok: true,
    value: { ok: true, idempotent: false, status: 'captured', license_id: licenseId },
  };
}
