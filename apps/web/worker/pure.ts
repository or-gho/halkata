import {
  LICENSE_GRACE_DAYS,
  MAX_DEVICES,
  MAX_PHONE_DIGITS,
  MAX_TOKEN_LEN,
  MIN_PHONE_DIGITS,
  PLANS,
  type LicensePayload,
  type Result,
  type WebError,
  type WebErrorCode,
} from './types';

const ERROR_STATUS: Record<WebErrorCode, number> = {
  UNAUTHENTICATED: 401,
  INVALID_SIGNATURE: 401,
  PHONE_MISMATCH: 403,
  DEVICE_LIMIT_EXCEEDED: 403,
  LICENSE_REVOKED: 403,
  SHOP_NOT_FOUND: 404,
  PURCHASE_NOT_FOUND: 404,
  DEVICE_NOT_FOUND: 404,
  ACCOUNT_ALREADY_BOUND: 409,
  EVENT_CONFLICT: 409,
  INVALID_INPUT: 400,
  INVALID_PHONE: 400,
  PAYLOAD_TOO_LARGE: 413,
  RATE_LIMITED: 429,
  CONFIG_ERROR: 500,
  TOKEN_TOO_LARGE: 500,
  FEATURE_COMING_SOON: 501,
};

const UTC_SECOND_ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
const E164_RE = /^\+[1-9]\d{9,14}$/;
const BASE64URL_NOPAD_RE = /^[A-Za-z0-9_-]*$/;
const HEX64_LOWER_RE = /^[0-9a-f]{64}$/;
const SECONDS_PER_DAY = 86400;

function ok<T>(value: T): Result<T> {
  return { ok: true, value };
}

function err<T = never>(error: WebError): Result<T> {
  return { ok: false, error };
}

function parseUtcSecondIso(iso: string): number | null {
  if (!UTC_SECOND_ISO_RE.test(iso)) {
    return null;
  }
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) {
    return null;
  }
  const normalized = new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z');
  if (normalized !== iso) {
    return null;
  }
  return Math.floor(ms / 1000);
}

export function makeError(code: WebErrorCode, message: string): WebError {
  return {
    code,
    status: ERROR_STATUS[code],
    message,
  };
}

export function normalizePhone(raw: string): Result<string> {
  const stripped = raw.replace(/[\s-]+/g, '');
  const hasPlus = stripped.startsWith('+');
  const digits = hasPlus ? stripped.slice(1) : stripped;

  if (
    !/^\d+$/.test(digits) ||
    digits.length < MIN_PHONE_DIGITS ||
    digits.length > MAX_PHONE_DIGITS
  ) {
    return err(makeError('INVALID_PHONE', 'Invalid phone number'));
  }

  const canonical =
    !hasPlus && digits.length === MIN_PHONE_DIGITS ? `+91${digits}` : `+${digits}`;

  if (!E164_RE.test(canonical)) {
    return err(makeError('INVALID_PHONE', 'Invalid phone number'));
  }

  return ok(canonical);
}

export function base64UrlEncodeNoPad(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function base64UrlDecodeNoPad(b64u: string): Result<Uint8Array> {
  if (!BASE64URL_NOPAD_RE.test(b64u) || b64u.length % 4 === 1) {
    return err(makeError('INVALID_INPUT', 'Invalid base64url encoding'));
  }
  if (b64u.length === 0) {
    return ok(new Uint8Array(0));
  }

  const padLen = (4 - (b64u.length % 4)) % 4;
  const padded = b64u.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);

  let binary: string;
  try {
    binary = atob(padded);
  } catch {
    return err(makeError('INVALID_INPUT', 'Invalid base64url encoding'));
  }

  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return ok(out);
}

export function hexToBytesStrictLower(hex: string): Result<Uint8Array> {
  if (!HEX64_LOWER_RE.test(hex)) {
    return err(makeError('INVALID_SIGNATURE', 'Invalid hex signature'));
  }
  const out = new Uint8Array(32);
  for (let i = 0; i < 32; i++) {
    out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return ok(out);
}

export function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }
  return diff === 0;
}

export function toUtcSecondIso(epochSec: number): string {
  const sec = Math.floor(epochSec);
  return new Date(sec * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

export function computeLeaseExpiryIso(
  nowSec: number,
  subscriptionExpiresSec: number,
): Result<{ issued_at: string; lease_expires_at: string; can_refresh: boolean }> {
  if (
    !Number.isFinite(nowSec) ||
    !Number.isFinite(subscriptionExpiresSec) ||
    nowSec < 0 ||
    subscriptionExpiresSec < 0
  ) {
    return err(makeError('INVALID_INPUT', 'Invalid epoch timestamp'));
  }

  const now = Math.floor(nowSec);
  const subExp = Math.floor(subscriptionExpiresSec);

  if (now + 1 >= subExp) {
    return ok({
      issued_at: toUtcSecondIso(now),
      lease_expires_at: toUtcSecondIso(subExp),
      can_refresh: false,
    });
  }

  const leaseSec = Math.min(now + LICENSE_GRACE_DAYS * SECONDS_PER_DAY, subExp);
  return ok({
    issued_at: toUtcSecondIso(now),
    lease_expires_at: toUtcSecondIso(leaseSec),
    can_refresh: true,
  });
}

export function buildLicensePayloadBytes(payload: LicensePayload): Result<Uint8Array> {
  if (payload.plan !== 'monthly' && payload.plan !== 'yearly') {
    return err(makeError('INVALID_INPUT', 'Invalid license plan'));
  }

  const issuedSec = parseUtcSecondIso(payload.issued_at);
  const expiresSec = parseUtcSecondIso(payload.expires_at);
  if (issuedSec === null || expiresSec === null) {
    return err(makeError('INVALID_INPUT', 'Invalid license timestamp format'));
  }

  if (expiresSec <= issuedSec) {
    return err(makeError('INVALID_INPUT', 'License expires_at must be after issued_at'));
  }

  if (expiresSec - issuedSec > LICENSE_GRACE_DAYS * SECONDS_PER_DAY) {
    return err(makeError('INVALID_INPUT', 'License lease exceeds grace window'));
  }

  const canonical: LicensePayload = {
    issued_at: payload.issued_at,
    expires_at: payload.expires_at,
    plan: payload.plan,
  };

  return ok(new TextEncoder().encode(JSON.stringify(canonical)));
}

export function formatTokenText(jsonBytes: Uint8Array, sigBytes: Uint8Array): Result<string> {
  if (sigBytes.length !== 64) {
    return err(makeError('INVALID_INPUT', 'Signature must be 64 bytes'));
  }

  const token = `${base64UrlEncodeNoPad(jsonBytes)}.${base64UrlEncodeNoPad(sigBytes)}`;
  if (token.length > MAX_TOKEN_LEN) {
    return err(makeError('TOKEN_TOO_LARGE', 'License token exceeds maximum length'));
  }

  return ok(token);
}

export function computeYearlySavings(): {
  monthlyTotalPaise: number;
  yearlyPaise: number;
  savingsPaise: number;
  discountPercent: number;
} {
  const monthlyTotalPaise = PLANS.monthly.amount_paise * 12;
  const yearlyPaise = PLANS.yearly.amount_paise;
  const savingsPaise = monthlyTotalPaise - yearlyPaise;
  const discountPercent = Math.round((savingsPaise / monthlyTotalPaise) * 10000) / 100;

  return {
    monthlyTotalPaise,
    yearlyPaise,
    savingsPaise,
    discountPercent,
  };
}

export function checkDeviceSlot(
  activeIds: readonly string[],
  requestedId: string,
  requestedStatus: 'new' | 'active' | 'revoked',
): 'allow_existing' | 'allow_new' | 'deny_limit' {
  if (requestedStatus === 'active') {
    return 'allow_existing';
  }
  if (requestedStatus === 'new' && activeIds.includes(requestedId)) {
    return 'allow_existing';
  }
  if (activeIds.length >= MAX_DEVICES) {
    return 'deny_limit';
  }
  return 'allow_new';
}
