import {
  defaultGoogleJwksFetcher,
  importEd25519PrivateKey,
  readRawBodyWithLimit,
  sha256Hex,
  verifyGoogleIdToken,
  verifyWebhookHmacHex,
  type JwksFetcher,
} from './auth';
import { makeError } from './pure';
import {
  activateDevice,
  createCheckoutIntent,
  deactivateDevice,
  getMeWithOptionalRefresh,
  isPaymentStatus,
  isPlanId,
  processRazorpayWebhook,
  relinkAccount,
  type RazorpayWebhookPayload,
} from './store';
import { MAX_WEBHOOK_BODY_BYTES, type WebError } from './types';

export interface Env {
  DB: D1Database;
  GOOGLE_CLIENT_ID?: string;
  LICENSE_PRIVATE_KEY?: string;
  RAZORPAY_WEBHOOK_SECRET?: string;
  ALLOWED_ORIGINS?: string;
  RAZORPAY_PLAN_MONTHLY_ID?: string;
  RAZORPAY_PLAN_YEARLY_ID?: string;
}

export interface WorkerDeps {
  nowSec?: () => number;
  jwksFetcher?: JwksFetcher;
  makeOrderId?: () => string;
  privateKey?: CryptoKey | null;
}

function getCorsOrigin(request: Request, env: Env): string | null {
  const origin = request.headers.get('origin');
  if (!origin) {
    return null;
  }
  const allowed = (env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return allowed.includes(origin) ? origin : null;
}

function baseHeaders(corsOrigin: string | null): Headers {
  const h = new Headers();
  h.set('content-type', 'application/json; charset=utf-8');
  // Locked contract (D10 / N1): ALL /v1/** responses set Cache-Control: no-store
  h.set('cache-control', 'no-store');
  h.set('vary', 'Origin');
  if (corsOrigin) {
    h.set('access-control-allow-origin', corsOrigin);
    h.set('access-control-allow-headers', 'Authorization, Content-Type, X-Razorpay-Signature');
    h.set('access-control-allow-methods', 'GET, POST, OPTIONS');
  }
  return h;
}

function jsonOk(data: unknown, corsOrigin: string | null, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: baseHeaders(corsOrigin),
  });
}

function jsonErr(error: WebError, corsOrigin: string | null): Response {
  return new Response(
    JSON.stringify({
      ok: false,
      error: {
        code: error.code,
        message: error.message,
      },
    }),
    {
      status: error.status,
      headers: baseHeaders(corsOrigin),
    },
  );
}

async function resolvePrivateKey(env: Env, deps: WorkerDeps): Promise<CryptoKey | null> {
  if (deps.privateKey !== undefined) {
    return deps.privateKey;
  }
  if (!env.LICENSE_PRIVATE_KEY) {
    return null;
  }
  const imported = await importEd25519PrivateKey(env.LICENSE_PRIVATE_KEY);
  return imported.ok ? imported.value : null;
}

async function parseJsonBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const parsed = (await request.json()) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}

export async function handleRequest(
  request: Request,
  env: Env,
  deps: WorkerDeps = {},
): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  const corsOrigin = getCorsOrigin(request, env);
  const nowSec = deps.nowSec ? deps.nowSec() : Math.floor(Date.now() / 1000);
  const jwksFetcher = deps.jwksFetcher ?? defaultGoogleJwksFetcher;

  if (!path.startsWith('/v1/')) {
    return jsonErr(makeError('INVALID_INPUT', 'Not found'), corsOrigin);
  }

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: baseHeaders(corsOrigin) });
  }

  if (path === '/v1/support/chat' && request.method === 'POST') {
    return jsonErr(makeError('FEATURE_COMING_SOON', 'AI support chat is coming soon'), corsOrigin);
  }

  if (path === '/v1/webhooks/razorpay' && request.method === 'POST') {
    const bodyRes = await readRawBodyWithLimit(request, MAX_WEBHOOK_BODY_BYTES);
    if (!bodyRes.ok) {
      return jsonErr(bodyRes.error, corsOrigin);
    }
    const hmacRes = await verifyWebhookHmacHex(
      bodyRes.value,
      request.headers.get('x-razorpay-signature'),
      env.RAZORPAY_WEBHOOK_SECRET,
    );
    if (!hmacRes.ok) {
      return jsonErr(hmacRes.error, corsOrigin);
    }
    const rawSha256 = await sha256Hex(bodyRes.value);

    let parsed: Record<string, unknown>;
    try {
      const json = JSON.parse(new TextDecoder().decode(bodyRes.value)) as unknown;
      if (!json || typeof json !== 'object' || Array.isArray(json)) {
        return jsonErr(makeError('INVALID_INPUT', 'Malformed webhook JSON'), corsOrigin);
      }
      parsed = json as Record<string, unknown>;
    } catch {
      return jsonErr(makeError('INVALID_INPUT', 'Malformed webhook JSON'), corsOrigin);
    }

    const eventId = typeof parsed.event_id === 'string' ? parsed.event_id : '';
    const paymentObj = (parsed.payload as { payment?: { entity?: Record<string, unknown> } } | undefined)
      ?.payment?.entity;
    const notes = (paymentObj?.notes as Record<string, unknown> | undefined) ?? {};
    const rawStatus = typeof paymentObj?.status === 'string' ? paymentObj.status : '';
    const rawPlan = notes.plan;

    if (!eventId || !paymentObj || !isPaymentStatus(rawStatus) || !isPlanId(rawPlan)) {
      return jsonErr(makeError('INVALID_INPUT', 'Missing required webhook fields'), corsOrigin);
    }

    const webhookPayload: RazorpayWebhookPayload = {
      event_id: eventId,
      provider_payment_id: typeof paymentObj.id === 'string' ? paymentObj.id : '',
      order_id: typeof paymentObj.order_id === 'string' ? paymentObj.order_id : undefined,
      amount_paise: typeof paymentObj.amount === 'number' ? paymentObj.amount : -1,
      currency: typeof paymentObj.currency === 'string' ? paymentObj.currency : '',
      status: rawStatus,
      shop_id: typeof notes.shop_id === 'string' ? notes.shop_id : undefined,
      purchase_id: typeof notes.purchase_id === 'string' ? notes.purchase_id : undefined,
      plan: rawPlan,
    };

    const privKey = await resolvePrivateKey(env, deps);
    const res = await processRazorpayWebhook(env.DB, webhookPayload, rawSha256, nowSec, privKey);
    return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
  }

  // All remaining /v1/** endpoints require verified Google OIDC ID token
  const authRes = await verifyGoogleIdToken(
    request.headers.get('authorization'),
    env.GOOGLE_CLIENT_ID,
    nowSec,
    jwksFetcher,
  );
  if (!authRes.ok) {
    return jsonErr(authRes.error, corsOrigin);
  }

  if (path === '/v1/me' && request.method === 'GET') {
    const privKey = await resolvePrivateKey(env, deps);
    const res = await getMeWithOptionalRefresh(env.DB, authRes.value.sub, nowSec, privKey);
    return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
  }

  if (path === '/v1/checkout/init' && request.method === 'POST') {
    const body = await parseJsonBody(request);
    if (!body) {
      return jsonErr(makeError('INVALID_INPUT', 'Invalid JSON body'), corsOrigin);
    }
    const res = await createCheckoutIntent(
      env.DB,
      authRes.value.sub,
      authRes.value.email,
      body.plan,
      body.phone,
      nowSec,
      deps.makeOrderId,
    );
    return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
  }

  if (path === '/v1/devices/activate' && request.method === 'POST') {
    const body = await parseJsonBody(request);
    if (!body) {
      return jsonErr(makeError('INVALID_INPUT', 'Invalid JSON body'), corsOrigin);
    }
    const res = await activateDevice(
      env.DB,
      authRes.value.sub,
      body.device_id,
      body.label,
      nowSec,
    );
    return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
  }

  if (path === '/v1/devices/deactivate' && request.method === 'POST') {
    const body = await parseJsonBody(request);
    if (!body) {
      return jsonErr(makeError('INVALID_INPUT', 'Invalid JSON body'), corsOrigin);
    }
    const res = await deactivateDevice(env.DB, authRes.value.sub, body.device_id, nowSec);
    return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
  }

  if (path === '/v1/account/relink' && request.method === 'POST') {
    const body = await parseJsonBody(request);
    if (!body) {
      return jsonErr(makeError('INVALID_INPUT', 'Invalid JSON body'), corsOrigin);
    }
    const clientIp =
      request.headers.get('cf-connecting-ip') ??
      request.headers.get('x-forwarded-for') ??
      'unknown';
    const ipSha256 = await sha256Hex(new TextEncoder().encode(clientIp));
    const res = await relinkAccount(
      env.DB,
      authRes.value.sub,
      authRes.value.email,
      body.purchase_id,
      body.phone,
      ipSha256,
      nowSec,
    );
    return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
  }

  return jsonErr(makeError('INVALID_INPUT', 'Route not found'), corsOrigin);
}

export default {
  fetch(request: Request, env: Env): Promise<Response> {
    return handleRequest(request, env);
  },
};
