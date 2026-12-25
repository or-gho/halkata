import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { beforeAll, describe, expect, it } from "vitest";
import { handleRequest, type Env } from "../worker/index";
import type { JwksResponse } from "../worker/auth";
import {
  base64UrlDecodeNoPad,
  base64UrlEncodeNoPad,
  computeLeaseExpiryIso,
  computeYearlySavings,
  formatTokenText,
  hexToBytesStrictLower,
  normalizePhone,
} from "../worker/pure";

const MIGRATION_SQL = readFileSync(
  resolve(__dirname, "../migrations/0001_web_licensing.sql"),
  "utf8",
);

const GOOGLE_CLIENT_ID = "test-google-client-id.apps.googleusercontent.com";
const WEBHOOK_SECRET = "test_razorpay_webhook_secret";
const NOW_SEC = 1_766_659_200; // 2025-12-25T10:40:00Z

function makeRealSqliteD1(): D1Database {
  const db = new DatabaseSync(":memory:");
  db.exec(MIGRATION_SQL);

  function makeStmt(sql: string, params: unknown[] = []) {
    const stmt = {
      sql,
      params,
      bind(...nextParams: unknown[]) {
        return makeStmt(sql, nextParams);
      },
      async first<T = Record<string, unknown>>() {
        const row = db.prepare(sql).get(...(params as (string | number | null)[]));
        return (row as T | undefined) ?? null;
      },
      async all<T = Record<string, unknown>>() {
        const rows = db.prepare(sql).all(...(params as (string | number | null)[]));
        return { results: rows as T[], success: true, meta: {} };
      },
      async run() {
        const res = db.prepare(sql).run(...(params as (string | number | null)[]));
        return { success: true, meta: { changes: Number(res.changes ?? 0) } };
      },
    };
    return stmt;
  }

  return {
    prepare(sql: string) {
      return makeStmt(sql);
    },
    async batch(statements: Array<{ sql: string; params: unknown[] }>) {
      db.exec("BEGIN IMMEDIATE");
      try {
        const out = [];
        for (const s of statements) {
          const res = db.prepare(s.sql).run(...(s.params as (string | number | null)[]));
          out.push({ success: true, meta: { changes: Number(res.changes ?? 0) } });
        }
        db.exec("COMMIT");
        return out;
      } catch (e) {
        db.exec("ROLLBACK");
        throw e;
      }
    },
  } as unknown as D1Database;
}

let rsaPair: CryptoKeyPair;
let jwks: JwksResponse;
let edPair: CryptoKeyPair;

beforeAll(async () => {
  rsaPair = (await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  const pubJwk = (await crypto.subtle.exportKey("jwk", rsaPair.publicKey)) as JsonWebKey;
  jwks = {
    keys: [{ ...pubJwk, kty: "RSA", alg: "RS256", kid: "test-kid-1", use: "sig" }],
  };

  edPair = (await crypto.subtle.generateKey(
    { name: "Ed25519" },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
});

async function makeGoogleJwt(overrides: Record<string, unknown> = {}): Promise<string> {
  const header = base64UrlEncodeNoPad(
    new TextEncoder().encode(JSON.stringify({ alg: "RS256", kid: "test-kid-1", typ: "JWT" })),
  );
  const payload = base64UrlEncodeNoPad(
    new TextEncoder().encode(
      JSON.stringify({
        iss: "https://accounts.google.com",
        aud: GOOGLE_CLIENT_ID,
        exp: NOW_SEC + 3600,
        sub: "google-sub-1",
        email: "owner1@example.com",
        email_verified: true,
        ...overrides,
      }),
    ),
  );
  const signingInput = new TextEncoder().encode(`${header}.${payload}`);
  const sig = new Uint8Array(
    await crypto.subtle.sign("RSASSA-PKCS1-v1_5", rsaPair.privateKey, signingInput),
  );
  return `${header}.${payload}.${base64UrlEncodeNoPad(sig)}`;
}

async function signWebhook(bodyText: string, secret = WEBHOOK_SECRET): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(bodyText)),
  );
  return Array.from(mac)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function makeEnv(db: D1Database): Env {
  return {
    DB: db,
    GOOGLE_CLIENT_ID,
    RAZORPAY_WEBHOOK_SECRET: WEBHOOK_SECRET,
    ALLOWED_ORIGINS: "http://localhost:1421,https://hal-khata-web.pages.dev",
  };
}

async function callApi(
  env: Env,
  path: string,
  init: RequestInit = {},
  nowSec = NOW_SEC,
): Promise<Response> {
  return handleRequest(new Request(`https://api.example.com${path}`, init), env, {
    nowSec: () => nowSec,
    jwksFetcher: async () => jwks,
    privateKey: edPair.privateKey,
  });
}

describe("Pure licensing helpers (T4)", () => {
  it("normalizes Indian mobile & rejects invalid phones", () => {
    expect(normalizePhone("98765 43210")).toEqual({ ok: true, value: "+919876543210" });
    expect(normalizePhone("+91-9876543210")).toEqual({ ok: true, value: "+919876543210" });
    expect(normalizePhone("12345").ok).toBe(false);
    expect(normalizePhone("1234567890123456").ok).toBe(false);
  });

  it("computes yearly savings exactly", () => {
    expect(computeYearlySavings()).toEqual({
      monthlyTotalPaise: 238800,
      yearlyPaise: 195000,
      savingsPaise: 43800,
      discountPercent: 18.34,
    });
  });

  it("strictly validates lowercase 64-char hex HMAC signature", () => {
    const valid = "a".repeat(64);
    const res = hexToBytesStrictLower(valid);
    expect(res.ok && res.value.length).toBe(32);
    expect(hexToBytesStrictLower("A".repeat(64)).ok).toBe(false);
    expect(hexToBytesStrictLower("a".repeat(62)).ok).toBe(false);
  });

  it("enforces whole-second lease refresh guard (R2-3)", () => {
    const subExp = NOW_SEC + 1;
    const blocked = computeLeaseExpiryIso(NOW_SEC, subExp);
    expect(blocked.ok && blocked.value.can_refresh).toBe(false);
    const allowed = computeLeaseExpiryIso(NOW_SEC, NOW_SEC + 30 * 86400);
    expect(allowed.ok && allowed.value.can_refresh).toBe(true);
  });
});

describe("Worker API + real SQLite D1 invariants (T7/T8)", () => {
  it("D4 rejects missing, expired, wrong-aud, or unverified-email Google JWTs", async () => {
    const env = makeEnv(makeRealSqliteD1());
    const rMissing = await callApi(env, "/v1/me");
    expect(rMissing.status).toBe(401);
    expect(rMissing.headers.get("cache-control")).toBe("no-store");

    const rExp = await callApi(env, "/v1/me", {
      headers: { Authorization: `Bearer ${await makeGoogleJwt({ exp: NOW_SEC - 10 })}` },
    });
    expect(rExp.status).toBe(401);

    const rAud = await callApi(env, "/v1/me", {
      headers: { Authorization: `Bearer ${await makeGoogleJwt({ aud: "other-app" })}` },
    });
    expect(rAud.status).toBe(401);

    const rUnverified = await callApi(env, "/v1/me", {
      headers: { Authorization: `Bearer ${await makeGoogleJwt({ email_verified: false })}` },
    });
    expect(rUnverified.status).toBe(401);
  });

  it("D7 checkout/init writes checkout_intents only, handles failed/captured/refunded/conflict, D8 URL_SAFE_NO_PAD Ed25519 parity", async () => {
    const db = makeRealSqliteD1();
    const env = makeEnv(db);
    const jwt1 = await makeGoogleJwt({ sub: "sub-1", email: "s1@example.com" });

    // Checkout init
    const initRes = await callApi(env, "/v1/checkout/init", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
      body: JSON.stringify({ plan: "yearly", phone: "9876543210" }),
    });
    expect(initRes.status).toBe(200);
    const initData = (await initRes.json()) as {
      shop_id: string;
      purchase_id: string;
      order_id: string;
      amount_paise: number;
    };
    expect(initData.amount_paise).toBe(195000);

    // Unpaid checkout/init must leave shops empty (R2-2)
    const meBefore = await callApi(env, "/v1/me", {
      headers: { Authorization: `Bearer ${jwt1}` },
    });
    expect(meBefore.status).toBe(404);

    // First-time buyer 'failed' webhook succeeds with shop_id=NULL + intent_id (R3-1)
    const failBody = JSON.stringify({
      event_id: "evt_fail_1",
      payload: {
        payment: {
          entity: {
            id: "pay_fail_1",
            order_id: initData.order_id,
            amount: 195000,
            currency: "INR",
            status: "failed",
            notes: { shop_id: initData.shop_id, purchase_id: initData.purchase_id, plan: "yearly" },
          },
        },
      },
    });
    const failRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": await signWebhook(failBody) },
      body: failBody,
    });
    expect(failRes.status).toBe(200);

    // Invalid HMAC rejected pre-parse with 401
    const badHmacRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": "0".repeat(64) },
      body: failBody,
    });
    expect(badHmacRes.status).toBe(401);

    // Oversized webhook rejected with 413
    const bigBody = JSON.stringify({ pad: "x".repeat(66000) });
    const bigRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": "0".repeat(64) },
      body: bigBody,
    });
    expect(bigRes.status).toBe(413);

    // Captured webhook creates shop + issues Ed25519 URL_SAFE_NO_PAD token (<=14d lease)
    const capBody = JSON.stringify({
      event_id: "evt_cap_1",
      payload: {
        payment: {
          entity: {
            id: "pay_1",
            order_id: initData.order_id,
            amount: 195000,
            currency: "INR",
            status: "captured",
            notes: { shop_id: initData.shop_id, purchase_id: initData.purchase_id, plan: "yearly" },
          },
        },
      },
    });
    const capSig = await signWebhook(capBody);
    const capRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": capSig },
      body: capBody,
    });
    expect(capRes.status).toBe(200);

    // Replayed event_id is idempotent 200
    const replayRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": capSig },
      body: capBody,
    });
    expect(replayRes.status).toBe(200);
    expect(((await replayRes.json()) as { idempotent: boolean }).idempotent).toBe(true);

    // Distinct event_id reusing (pay_1, captured) returns 409 EVENT_CONFLICT
    const dupCapBody = capBody.replace("evt_cap_1", "evt_cap_2");
    const dupCapRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": await signWebhook(dupCapBody) },
      body: dupCapBody,
    });
    expect(dupCapRes.status).toBe(409);

    // Verify GET /v1/me token with Ed25519 public key (URL_SAFE_NO_PAD, <=14d)
    const meRes = await callApi(env, "/v1/me", {
      headers: { Authorization: `Bearer ${jwt1}` },
    });
    expect(meRes.status).toBe(200);
    const me = (await meRes.json()) as {
      license: { token_text: string; issued_at: string; lease_expires_at: string; status: string };
    };
    expect(me.license.status).toBe("active");
    expect(me.license.token_text.length).toBeLessThanOrEqual(1024);
    const [jsonPart, sigPart] = me.license.token_text.split(".");
    const jsonBytes = base64UrlDecodeNoPad(jsonPart ?? "");
    const sigBytes = base64UrlDecodeNoPad(sigPart ?? "");
    expect(jsonBytes.ok && sigBytes.ok).toBe(true);
    if (jsonBytes.ok && sigBytes.ok) {
      const okSig = await crypto.subtle.verify(
        "Ed25519",
        edPair.publicKey,
        sigBytes.value as unknown as BufferSource,
        jsonBytes.value as unknown as BufferSource,
      );
      expect(okSig).toBe(true);
      const parsed = JSON.parse(new TextDecoder().decode(jsonBytes.value)) as {
        issued_at: string;
        expires_at: string;
        plan: string;
      };
      expect(parsed.plan).toBe("yearly");
      const delta = (Date.parse(parsed.expires_at) - Date.parse(parsed.issued_at)) / 1000;
      expect(delta).toBeLessThanOrEqual(14 * 86400);
    }

    // D6 max_devices = 2 + revoked reactivation check
    const a1 = await callApi(env, "/v1/devices/activate", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
      body: JSON.stringify({ device_id: "dev-1", label: "Counter" }),
    });
    const a2 = await callApi(env, "/v1/devices/activate", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
      body: JSON.stringify({ device_id: "dev-2" }),
    });
    const a3 = await callApi(env, "/v1/devices/activate", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
      body: JSON.stringify({ device_id: "dev-3" }),
    });
    expect(a1.status).toBe(200);
    expect(a2.status).toBe(200);
    expect(a3.status).toBe(403);

    const d1 = await callApi(env, "/v1/devices/deactivate", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
      body: JSON.stringify({ device_id: "dev-1" }),
    });
    expect(d1.status).toBe(200);
    const a3After = await callApi(env, "/v1/devices/activate", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
      body: JSON.stringify({ device_id: "dev-3" }),
    });
    expect(a3After.status).toBe(200);
    const reactivateRevoked = await callApi(env, "/v1/devices/activate", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
      body: JSON.stringify({ device_id: "dev-1" }),
    });
    expect(reactivateRevoked.status).toBe(403);

    // D7 phone-squat rejected on checkout/init
    const jwt2 = await makeGoogleJwt({ sub: "sub-2", email: "s2@example.com" });
    const squatRes = await callApi(env, "/v1/checkout/init", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt2}`, "Content-Type": "application/json" },
      body: JSON.stringify({ plan: "monthly", phone: "9876543210" }),
    });
    expect(squatRes.status).toBe(409);

    // D5 relink same-sub no-op -> swap to sub-2 -> old sub gets 404
    const relinkSame = await callApi(env, "/v1/account/relink", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
      body: JSON.stringify({ purchase_id: initData.purchase_id, phone: "9876543210" }),
    });
    expect(relinkSame.status).toBe(200);
    expect(((await relinkSame.json()) as { relinked: boolean }).relinked).toBe(false);

    const relinkSwap = await callApi(env, "/v1/account/relink", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt2}`, "Content-Type": "application/json" },
      body: JSON.stringify({ purchase_id: initData.purchase_id, phone: "9876543210" }),
    });
    expect(relinkSwap.status).toBe(200);
    expect(((await relinkSwap.json()) as { relinked: boolean }).relinked).toBe(true);

    const oldMe = await callApi(env, "/v1/me", {
      headers: { Authorization: `Bearer ${jwt1}` },
    });
    expect(oldMe.status).toBe(404);

    // Refund transitions cleanly on same provider_payment_id & revokes active license (R2-1)
    const refBody = JSON.stringify({
      event_id: "evt_ref_1",
      payload: {
        payment: {
          entity: {
            id: "pay_1",
            order_id: initData.order_id,
            amount: 195000,
            currency: "INR",
            status: "refunded",
            notes: { shop_id: initData.shop_id, purchase_id: initData.purchase_id, plan: "yearly" },
          },
        },
      },
    });
    const refRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": await signWebhook(refBody) },
      body: refBody,
    });
    expect(refRes.status).toBe(200);

    const meAfterRefund = await callApi(env, "/v1/me", {
      headers: { Authorization: `Bearer ${jwt2}` },
    });
    expect(((await meAfterRefund.json()) as { license: { status: string; token_text: string | null } }).license.status).toBe("revoked");

    const actAfterRefund = await callApi(env, "/v1/devices/activate", {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt2}`, "Content-Type": "application/json" },
      body: JSON.stringify({ device_id: "dev-9" }),
    });
    expect(actAfterRefund.status).toBe(403);
  });

  it("D5 relink rate limit returns 429 after 5 attempts/hr", async () => {
    const env = makeEnv(makeRealSqliteD1());
    const jwt = await makeGoogleJwt({ sub: "sub-rl", email: "rl@example.com" });
    for (let i = 0; i < 5; i++) {
      const r = await callApi(env, "/v1/account/relink", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${jwt}`,
          "Content-Type": "application/json",
          "cf-connecting-ip": "203.0.113.10",
        },
        body: JSON.stringify({ purchase_id: "HK-MISSING", phone: "9876543210" }),
      });
      expect(r.status).toBe(404);
    }
    const r6 = await callApi(env, "/v1/account/relink", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
        "cf-connecting-ip": "203.0.113.10",
      },
      body: JSON.stringify({ purchase_id: "HK-MISSING", phone: "9876543210" }),
    });
    expect(r6.status).toBe(429);
    expect(r6.headers.get("cache-control")).toBe("no-store");
  });

  it("D10 support chat stub returns 501 FEATURE_COMING_SOON with no-store & CORS allowlist", async () => {
    const env = makeEnv(makeRealSqliteD1());
    const rAllowed = await callApi(env, "/v1/support/chat", {
      method: "POST",
      headers: { Origin: "http://localhost:1421" },
    });
    expect(rAllowed.status).toBe(501);
    expect(rAllowed.headers.get("cache-control")).toBe("no-store");
    expect(rAllowed.headers.get("access-control-allow-origin")).toBe("http://localhost:1421");

    const rDisallowed = await callApi(env, "/v1/support/chat", {
      method: "POST",
      headers: { Origin: "https://evil.example" },
    });
    expect(rDisallowed.status).toBe(501);
    expect(rDisallowed.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("B2 rejects tampered RS256 Google JWT signature, tampered Ed25519 token, tampered webhook body, and non-lowercase-hex HMAC", async () => {
    const env = makeEnv(makeRealSqliteD1());

    // (a) Tampered RS256 JWT (flip 1 char in payload while keeping original signature)
    const goodJwt = await makeGoogleJwt({ sub: "sub-b2", email: "b2@example.com" });
    const [hdr, pay, sig] = goodJwt.split(".");
    const tamperedPayload = base64UrlEncodeNoPad(
      new TextEncoder().encode(
        JSON.stringify({
          iss: "https://accounts.google.com",
          aud: GOOGLE_CLIENT_ID,
          exp: NOW_SEC + 3600,
          sub: "sub-evil",
          email: "b2@example.com",
          email_verified: true,
        }),
      ),
    );
    const badJwtRes = await callApi(env, "/v1/me", {
      headers: { Authorization: `Bearer ${hdr}.${tamperedPayload}.${sig}` },
    });
    expect(badJwtRes.status).toBe(401);
    expect(pay).not.toBe(tamperedPayload);

    // (b) Tampered Ed25519 1-byte token signature fails Web Crypto verify
    const jsonBytes = new TextEncoder().encode(
      JSON.stringify({
        issued_at: "2025-12-25T10:40:00Z",
        expires_at: "2026-01-08T10:40:00Z",
        plan: "yearly",
      }),
    );
    const rawSig = new Uint8Array(await crypto.subtle.sign("Ed25519", edPair.privateKey, jsonBytes));
    expect(await crypto.subtle.verify("Ed25519", edPair.publicKey, rawSig, jsonBytes)).toBe(true);
    const flippedSig = new Uint8Array(rawSig);
    flippedSig[0] = (flippedSig[0] ?? 0) ^ 0xff;
    expect(await crypto.subtle.verify("Ed25519", edPair.publicKey, flippedSig, jsonBytes)).toBe(false);

    // (c) HMAC-SHA256 1-byte raw-body tamper rejected pre-parse with 401
    const rawBody = JSON.stringify({ event_id: "evt_b2_hmac", payload: {} });
    const validMac = await signWebhook(rawBody);
    const tamperedBody = rawBody.replace("evt_b2_hmac", "evt_b2_hmad");
    const tamperedMacRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": validMac },
      body: tamperedBody,
    });
    expect(tamperedMacRes.status).toBe(401);

    // (d) Uppercase & non-64-char HMAC rejected pre-parse with 401
    const upperRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": validMac.toUpperCase() },
      body: "not-json{{{",
    });
    expect(upperRes.status).toBe(401);
    const shortRes = await callApi(env, "/v1/webhooks/razorpay", {
      method: "POST",
      headers: { "X-Razorpay-Signature": validMac.slice(0, 62) },
      body: "not-json{{{",
    });
    expect(shortRes.status).toBe(401);
  });

  it("B3 verifies all §4.1 bounds at 0/max/max+1 and all Three Failure Absences", async () => {
    const db = makeRealSqliteD1();
    const env = makeEnv(db);
    const jwt1 = await makeGoogleJwt({ sub: "sub-b3-1", email: "b3_1@example.com" });
    const jwt2 = await makeGoogleJwt({ sub: "sub-b3-2", email: "b3_2@example.com" });

    // Setup paid shop 1
    const init1 = (await (
      await callApi(env, "/v1/checkout/init", {
        method: "POST",
        headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "monthly", phone: "9876543211" }),
      })
    ).json()) as { shop_id: string; purchase_id: string; order_id: string };
    const cap1 = JSON.stringify({
      event_id: "evt_b3_cap_1",
      payload: {
        payment: {
          entity: {
            id: "pay_b3_1",
            order_id: init1.order_id,
            amount: 19900,
            currency: "INR",
            status: "captured",
            notes: { shop_id: init1.shop_id, purchase_id: init1.purchase_id, plan: "monthly" },
          },
        },
      },
    });
    const cap1Mac = await signWebhook(cap1);
    expect(
      (
        await callApi(env, "/v1/webhooks/razorpay", {
          method: "POST",
          headers: { "X-Razorpay-Signature": cap1Mac },
          body: cap1,
        })
      ).status,
    ).toBe(200);

    // Same event_id with DIFFERENT raw_sha256 -> 409 EVENT_CONFLICT
    const cap1Mut = cap1.replace("19900", "19900 ");
    expect(
      (
        await callApi(env, "/v1/webhooks/razorpay", {
          method: "POST",
          headers: { "X-Razorpay-Signature": await signWebhook(cap1Mut) },
          body: cap1Mut,
        })
      ).status,
    ).toBe(409);

    // device_id bounds: 0 -> 400, 128 -> 200, 129 -> 400
    expect(
      (
        await callApi(env, "/v1/devices/activate", {
          method: "POST",
          headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
          body: JSON.stringify({ device_id: "" }),
        })
      ).status,
    ).toBe(400);
    expect(
      (
        await callApi(env, "/v1/devices/activate", {
          method: "POST",
          headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
          body: JSON.stringify({ device_id: "d".repeat(128), label: "L".repeat(64) }),
        })
      ).status,
    ).toBe(200);
    expect(
      (
        await callApi(env, "/v1/devices/activate", {
          method: "POST",
          headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
          body: JSON.stringify({ device_id: "d".repeat(129) }),
        })
      ).status,
    ).toBe(400);

    // label bound: 65 -> 400
    expect(
      (
        await callApi(env, "/v1/devices/activate", {
          method: "POST",
          headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
          body: JSON.stringify({ device_id: "dev-lbl", label: "L".repeat(65) }),
        })
      ).status,
    ).toBe(400);

    // purchase_id bounds: 0 -> 400, 64 -> 404 (valid length), 65 -> 400
    for (const [pid, expected] of [
      ["", 400],
      ["P".repeat(64), 404],
      ["P".repeat(65), 400],
    ] as const) {
      expect(
        (
          await callApi(env, "/v1/account/relink", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${jwt1}`,
              "Content-Type": "application/json",
              "cf-connecting-ip": `198.51.100.${pid.length + 1}`,
            },
            body: JSON.stringify({ purchase_id: pid, phone: "9876543211" }),
          })
        ).status,
      ).toBe(expected);
    }

    // webhook body bounds: exact 65536 accepted by stream guard (fails 401 HMAC, not 413), 65537 -> 413
    const exact64k = "a".repeat(65536);
    expect(
      (
        await callApi(env, "/v1/webhooks/razorpay", {
          method: "POST",
          headers: { "X-Razorpay-Signature": "0".repeat(64) },
          body: exact64k,
        })
      ).status,
    ).toBe(401);
    expect(
      (
        await callApi(env, "/v1/webhooks/razorpay", {
          method: "POST",
          headers: { "X-Razorpay-Signature": "0".repeat(64) },
          body: "a".repeat(65537),
        })
      ).status,
    ).toBe(413);

    // phone bounds: 9 -> INVALID_PHONE, 10 -> OK, 15 -> OK, 16 -> INVALID_PHONE
    expect(normalizePhone("123456789").ok).toBe(false);
    expect(normalizePhone("9876543210").ok).toBe(true);
    expect(normalizePhone("+123456789012345").ok).toBe(true);
    expect(normalizePhone("+1234567890123456").ok).toBe(false);

    // token_text bound: >1024 -> TOKEN_TOO_LARGE
    expect(formatTokenText(new Uint8Array(800), new Uint8Array(64)).ok).toBe(false);

    // Failure Absence 1: Uninitialized missing secrets -> 500 CONFIG_ERROR
    expect(
      (
        await callApi({ DB: db }, "/v1/webhooks/razorpay", {
          method: "POST",
          headers: { "X-Razorpay-Signature": "0".repeat(64) },
          body: "{}",
        })
      ).status,
    ).toBe(500);
    expect((await callApi({ DB: db }, "/v1/me")).status).toBe(500);

    // Failure Absence 2: Deactivating missing/already-revoked device -> 404 DEVICE_NOT_FOUND
    expect(
      (
        await callApi(env, "/v1/devices/deactivate", {
          method: "POST",
          headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
          body: JSON.stringify({ device_id: "never-existed" }),
        })
      ).status,
    ).toBe(404);

    // Failure Absence 3: Relink PHONE_MISMATCH (403) & ACCOUNT_ALREADY_BOUND (409)
    expect(
      (
        await callApi(env, "/v1/account/relink", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${jwt2}`,
            "Content-Type": "application/json",
            "cf-connecting-ip": "198.51.100.200",
          },
          body: JSON.stringify({ purchase_id: init1.purchase_id, phone: "9000000000" }),
        })
      ).status,
    ).toBe(403);

    // Setup paid shop 2 so relinking shop 1 to jwt2 returns 409 ACCOUNT_ALREADY_BOUND
    const init2 = (await (
      await callApi(env, "/v1/checkout/init", {
        method: "POST",
        headers: { Authorization: `Bearer ${jwt2}`, "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "monthly", phone: "9876543212" }),
      })
    ).json()) as { shop_id: string; purchase_id: string; order_id: string };
    const cap2 = JSON.stringify({
      event_id: "evt_b3_cap_2",
      payload: {
        payment: {
          entity: {
            id: "pay_b3_2",
            order_id: init2.order_id,
            amount: 19900,
            currency: "INR",
            status: "captured",
            notes: { shop_id: init2.shop_id, purchase_id: init2.purchase_id, plan: "monthly" },
          },
        },
      },
    });
    expect(
      (
        await callApi(
          env,
          "/v1/webhooks/razorpay",
          {
            method: "POST",
            headers: { "X-Razorpay-Signature": await signWebhook(cap2) },
            body: cap2,
          },
          NOW_SEC + 1,
        )
      ).status,
    ).toBe(200);
    expect(
      (
        await callApi(env, "/v1/account/relink", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${jwt2}`,
            "Content-Type": "application/json",
            "cf-connecting-ip": "198.51.100.201",
          },
          body: JSON.stringify({ purchase_id: init1.purchase_id, phone: "9876543211" }),
        })
      ).status,
    ).toBe(409);
  });
});
