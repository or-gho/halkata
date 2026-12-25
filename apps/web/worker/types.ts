export type PlanId = 'monthly' | 'yearly';

export type LicenseStatus = 'active' | 'revoked';

export type DeviceStatus = 'active' | 'revoked';

export type PaymentStatus = 'captured' | 'refunded' | 'failed';

export type CheckoutIntentStatus = 'created' | 'captured' | 'expired';

export type WebErrorCode =
  | 'UNAUTHENTICATED'
  | 'INVALID_SIGNATURE'
  | 'PHONE_MISMATCH'
  | 'DEVICE_LIMIT_EXCEEDED'
  | 'LICENSE_REVOKED'
  | 'SHOP_NOT_FOUND'
  | 'PURCHASE_NOT_FOUND'
  | 'DEVICE_NOT_FOUND'
  | 'ACCOUNT_ALREADY_BOUND'
  | 'EVENT_CONFLICT'
  | 'INVALID_INPUT'
  | 'INVALID_PHONE'
  | 'PAYLOAD_TOO_LARGE'
  | 'RATE_LIMITED'
  | 'CONFIG_ERROR'
  | 'TOKEN_TOO_LARGE'
  | 'FEATURE_COMING_SOON';

export interface WebError {
  code: WebErrorCode;
  status: number;
  message: string;
}

export type Result<T, E = WebError> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export interface ErrorEnvelope {
  ok: false;
  error: {
    code: WebErrorCode;
    message: string;
  };
}

export interface LicensePayload {
  issued_at: string;
  expires_at: string;
  plan: PlanId;
}

export const PLANS = {
  monthly: { amount_paise: 19900, days: 30 },
  yearly: { amount_paise: 195000, days: 365 },
} as const;

export const LICENSE_GRACE_DAYS = 14 as const;
export const MAX_DEVICES = 2 as const;
export const MAX_DEVICE_ID_LEN = 128 as const;
export const MAX_DEVICE_LABEL_LEN = 64 as const;
export const MAX_PURCHASE_ID_LEN = 64 as const;
export const MAX_WEBHOOK_BODY_BYTES = 65536 as const;
export const MIN_PHONE_DIGITS = 10 as const;
export const MAX_PHONE_DIGITS = 15 as const;
export const MAX_TOKEN_LEN = 1024 as const;
export const RELINK_RATE_LIMIT = 5 as const;
export const RELINK_WINDOW_SECONDS = 3600 as const;
