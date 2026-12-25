---
name: web-licensing-verify
description: Concrete verification playbook for apps/web Cloudflare Worker/D1 licensing, Google OAuth + purchase_id relink, max_devices=2 enforcement, Razorpay/UPI webhook idempotency, and Ed25519 token issuance.
---

# Web-Licensing Verification Playbook

## Scope, Freshness & Budget
- **Applies To:** `apps/web/worker/**`, `apps/web/migrations/**`, `apps/web/src/**`, `apps/web/tests/**`
- **Invalidate When:** D1 schema migrations, `LICENSE_PUBLIC_KEY` parity with `apps/pos/src-tauri/src/lib.rs:27-30`, Razorpay webhook HMAC scheme, `purchase_id` relink rules, or `max_devices` bound change.
- **Run Command:** `bash -c 'cd apps/web && npx vitest run tests/worker-licensing.test.ts && npx tsc --noEmit && npx playwright test tests/web.spec.ts'`
- **Budget Cap:** deterministic cases only; timeout 300s — halt with `VERIFIER_TIMEOUT` if exceeded.
- **Determinism & Isolation:** ephemeral local D1/SQLite (`miniflare` / `wrangler` local D1 or in-memory SQLite with migrations applied); fixed Ed25519 test keypair (never production secret); fixed UTC clock helper; Playwright clears storage per test.

## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
1. **Failing-Check First:** write each boundary/security test first and confirm it fails before implementing handler/UI logic.
2. **Fixture & Harness Setup:** apply real D1 SQL migrations with `UNIQUE`/`CHECK`/`FOREIGN KEY` pragmas enabled; inject fixed clock + test Ed25519 keypair + test Razorpay webhook secret; verify issued token parses identically under `apps/pos`'s `<payload_b64>.<sig_b64>` contract.
3. **Mandatory Invariants, Weak Properties & Absences:**
   - **Webhook Idempotency & HMAC:** valid lowercase-hex HMAC-SHA256 over raw body (`<=64KB` streamed pre-parse) + new `event_id` records payment and issues 1 token atomically (`'captured'` updates `checkout_intents`, upserts/resolves `shops.shop_id`, rejects concurrent phone capture by another `google_sub` with `409 ACCOUNT_ALREADY_BOUND`, revokes prior active license); `'refunded'` on same `provider_payment_id` succeeds (`UNIQUE(provider_payment_id, status)`) and revokes active license; `'failed'` records event with `shop_id=NULL` + `intent_id` for first-time buyers (0 `shops`/`licenses` rows); replayed `event_id` is a no-op; conflicting `raw_sha256` or duplicate `(provider_payment_id, status)` → `409 EVENT_CONFLICT`; invalid HMAC or oversized body fails closed (`401`/`413`, 0 delta).
   - **Ed25519 Token Parity:** issued token uses `URL_SAFE_NO_PAD` (`<payload_b64url>.<sig_b64url>`, signing raw `json_bytes`, len `<=1024`, lease clamped to `min(now+14d, subscription_expires_at)`) matching `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163`; `GET /v1/me` re-signs only when `now_sec + 1 < subscription_expires_sec`; tampering 1 byte fails verification; private key never appears in `dist` or git.
   - **Auth, Relink & Rate Limit:** full Google OIDC JWT verification (`iss`, `aud`, `exp`, `email_verified=true`, RS256 JWKS) → `401 UNAUTHENTICATED` on failure; relink requires valid `purchase_id` + canonical E.164 `phone` + verified new Google token, rate-limited `5/hr` (`429 RATE_LIMITED`), atomically updates `(google_sub, email)` + audit row (`new_sub === old_sub` is idempotent `200`).
   - **Device Limit (`max_devices = 2`):** enforced in Worker atomic SQL + SQLite `BEFORE INSERT`/`BEFORE UPDATE` triggers; 1st/2nd active succeed; 3rd distinct active or re-activating revoked when 2 active → `403 DEVICE_LIMIT_EXCEEDED` (0 new row); deactivate frees slot atomically.
   - **Bounds & Input Validation:** phone format invalid/empty, `device_id` empty or `>128` chars, `purchase_id` malformed, webhook body `>64KB` → typed `400`/`413` error with 0 DB writes.
   - **Web Routes & Legal (Playwright):** `/`, `/download`, `/pricing`, `/support`, `/legal/privacy` (mentions `drive.appdata`), `/legal/terms`, `/legal/refund` render without console errors at `390x844` and `1280x800`; APK/Windows/WhatsApp links valid.

## Hard Anti-Cheating Locks (Five Trust Laws)
1. **Atomicity of Check:** one invariant or failure absence per test function; never bundle unrelated assertions.
2. **No Unestablished Premises:** never mock D1 `UNIQUE`/FK constraints, Razorpay HMAC-SHA256 verification, Ed25519 signing/verification, or `max_devices` transaction checks.
3. **Detached Oracles & No Weakening:** implementation tasks must not edit `tests/worker-licensing.test.ts` or `tests/web.spec.ts` once locked; no skip/xfail, weakened assertions, or widened bounds.
4. **Counterexample Pinning:** pin every failing webhook payload, relink attempt, or device race sequence as a permanent regression test; on timeout halt `VERIFIER_TIMEOUT`.
5. **Freshness & Scope Expiry:** scoped to `apps/web` licensing/auth/payments; keep `<=15` rules; re-author if D1 schema or token wire format changes.
