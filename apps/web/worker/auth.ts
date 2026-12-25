import {
  base64UrlDecodeNoPad,
  buildLicensePayloadBytes,
  constantTimeEqualBytes,
  formatTokenText,
  hexToBytesStrictLower,
  makeError,
} from './pure';
import {
  MAX_WEBHOOK_BODY_BYTES,
  type LicensePayload,
  type Result,
} from './types';

export interface VerifiedGoogleIdentity {
  sub: string;
  email: string;
}

export interface JwkKey extends JsonWebKey {
  kid?: string;
  alg?: string;
  kty: string;
  n?: string;
  e?: string;
}

export interface JwksResponse {
  keys: JwkKey[];
}

export type JwksFetcher = () => Promise<JwksResponse>;

const GOOGLE_JWKS_URL = 'https://www.googleapis.com/oauth2/v3/certs';
const VALID_ISSUERS = new Set([
  'https://accounts.google.com',
  'accounts.google.com',
]);

export async function defaultGoogleJwksFetcher(): Promise<JwksResponse> {
  const res = await fetch(GOOGLE_JWKS_URL);
  if (!res.ok) {
    throw new Error(`JWKS fetch failed: ${res.status}`);
  }
  return (await res.json()) as JwksResponse;
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
}

function parseBearerToken(authHeader: string | null): Result<string> {
  if (!authHeader) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Missing Authorization header') };
  }
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  const token = match?.[1]?.trim();
  if (!token) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Invalid Bearer token') };
  }
  return { ok: true, value: token };
}

function decodeJwtJsonPart<T>(part: string): Result<T> {
  const decoded = base64UrlDecodeNoPad(part);
  if (!decoded.ok) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Malformed JWT encoding') };
  }
  try {
    const text = new TextDecoder().decode(decoded.value);
    return { ok: true, value: JSON.parse(text) as T };
  } catch {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Malformed JWT JSON') };
  }
}

export async function verifyGoogleIdToken(
  authHeader: string | null,
  clientId: string | undefined,
  nowSec: number,
  jwksFetcher: JwksFetcher = defaultGoogleJwksFetcher,
): Promise<Result<VerifiedGoogleIdentity>> {
  if (!clientId || clientId.trim().length === 0) {
    return { ok: false, error: makeError('CONFIG_ERROR', 'GOOGLE_CLIENT_ID is not configured') };
  }

  const bearer = parseBearerToken(authHeader);
  if (!bearer.ok) {
    return bearer;
  }

  const parts = bearer.value.split('.');
  if (parts.length !== 3) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Malformed JWT structure') };
  }
  const [headerPart, payloadPart, sigPart] = parts as [string, string, string];
  if (!headerPart || !payloadPart || !sigPart) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Empty JWT segment') };
  }

  const headerRes = decodeJwtJsonPart<{ alg?: unknown; kid?: unknown }>(headerPart);
  if (!headerRes.ok) {
    return headerRes;
  }
  if (headerRes.value.alg !== 'RS256') {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Unsupported JWT algorithm') };
  }
  const kid = typeof headerRes.value.kid === 'string' ? headerRes.value.kid : null;
  if (!kid) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Missing JWT kid') };
  }

  const payloadRes = decodeJwtJsonPart<{
    iss?: unknown;
    aud?: unknown;
    exp?: unknown;
    sub?: unknown;
    email?: unknown;
    email_verified?: unknown;
  }>(payloadPart);
  if (!payloadRes.ok) {
    return payloadRes;
  }

  const p = payloadRes.value;
  if (typeof p.iss !== 'string' || !VALID_ISSUERS.has(p.iss)) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Invalid token issuer') };
  }
  if (p.aud !== clientId) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Invalid token audience') };
  }
  if (typeof p.exp !== 'number' || !Number.isFinite(p.exp) || p.exp <= nowSec) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Token expired') };
  }
  if (p.email_verified !== true) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Email is not verified') };
  }
  if (typeof p.sub !== 'string' || p.sub.trim().length === 0) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Missing token sub') };
  }
  if (typeof p.email !== 'string' || p.email.trim().length === 0) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Missing token email') };
  }

  const sigBytesRes = base64UrlDecodeNoPad(sigPart);
  if (!sigBytesRes.ok) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Malformed JWT signature') };
  }

  let jwks: JwksResponse;
  try {
    jwks = await jwksFetcher();
  } catch {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Unable to fetch JWKS') };
  }

  const jwk = jwks.keys.find((k) => k.kid === kid && k.kty === 'RSA');
  if (!jwk) {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'Signing key not found') };
  }

  try {
    const key = await crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify'],
    );
    const signingInput = new TextEncoder().encode(`${headerPart}.${payloadPart}`);
    const valid = await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5',
      key,
      toArrayBuffer(sigBytesRes.value),
      toArrayBuffer(signingInput),
    );
    if (!valid) {
      return { ok: false, error: makeError('UNAUTHENTICATED', 'Invalid JWT signature') };
    }
  } catch {
    return { ok: false, error: makeError('UNAUTHENTICATED', 'JWT signature verification failed') };
  }

  return {
    ok: true,
    value: {
      sub: p.sub,
      email: p.email,
    },
  };
}

export async function importEd25519PrivateKey(pkcs8Base64Url: string): Promise<Result<CryptoKey>> {
  const raw = base64UrlDecodeNoPad(pkcs8Base64Url.trim());
  if (!raw.ok || raw.value.length === 0) {
    return { ok: false, error: makeError('CONFIG_ERROR', 'Invalid LICENSE_PRIVATE_KEY') };
  }
  try {
    const key = await crypto.subtle.importKey(
      'pkcs8',
      toArrayBuffer(raw.value),
      { name: 'Ed25519' },
      false,
      ['sign'],
    );
    return { ok: true, value: key };
  } catch {
    return { ok: false, error: makeError('CONFIG_ERROR', 'Failed to import LICENSE_PRIVATE_KEY') };
  }
}

export async function signLicenseToken(
  payload: LicensePayload,
  privateKey: CryptoKey,
): Promise<Result<string>> {
  const bytesRes = buildLicensePayloadBytes(payload);
  if (!bytesRes.ok) {
    return bytesRes;
  }
  const sigBuf = await crypto.subtle.sign('Ed25519', privateKey, toArrayBuffer(bytesRes.value));
  return formatTokenText(bytesRes.value, new Uint8Array(sigBuf));
}

export async function readRawBodyWithLimit(
  request: Request,
  maxBytes: number = MAX_WEBHOOK_BODY_BYTES,
): Promise<Result<Uint8Array>> {
  const contentLength = request.headers.get('content-length');
  if (contentLength) {
    const parsed = Number.parseInt(contentLength, 10);
    if (Number.isFinite(parsed) && parsed > maxBytes) {
      return { ok: false, error: makeError('PAYLOAD_TOO_LARGE', 'Webhook payload exceeds 64KB') };
    }
  }

  if (!request.body) {
    return { ok: true, value: new Uint8Array(0) };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    if (!value) {
      continue;
    }
    total += value.byteLength;
    if (total > maxBytes) {
      try {
        await reader.cancel();
      } catch {
        // ignore cancel error after rejecting oversized stream
      }
      return { ok: false, error: makeError('PAYLOAD_TOO_LARGE', 'Webhook payload exceeds 64KB') };
    }
    chunks.push(value);
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true, value: merged };
}

export async function verifyWebhookHmacHex(
  rawBody: Uint8Array,
  sigHeader: string | null,
  secret: string | undefined,
): Promise<Result<true>> {
  if (!secret || secret.length === 0) {
    return { ok: false, error: makeError('CONFIG_ERROR', 'RAZORPAY_WEBHOOK_SECRET is not configured') };
  }
  if (!sigHeader) {
    return { ok: false, error: makeError('INVALID_SIGNATURE', 'Missing webhook signature') };
  }
  const providedBytes = hexToBytesStrictLower(sigHeader);
  if (!providedBytes.ok) {
    return providedBytes;
  }

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const expectedBuf = await crypto.subtle.sign('HMAC', key, toArrayBuffer(rawBody));
  const expectedBytes = new Uint8Array(expectedBuf);

  if (!constantTimeEqualBytes(expectedBytes, providedBytes.value)) {
    return { ok: false, error: makeError('INVALID_SIGNATURE', 'Invalid webhook signature') };
  }

  return { ok: true, value: true };
}

export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', toArrayBuffer(bytes)));
  let out = '';
  for (const b of digest) {
    out += b.toString(16).padStart(2, '0');
  }
  return out;
}
