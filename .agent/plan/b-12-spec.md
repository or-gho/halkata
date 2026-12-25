---
batch_id: "b-12"
status: "DONE"
rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
scout_digest: ".agent/plan/b-12-scout.md"
referenced_skills: [".agent/skill/web-licensing-verify/SKILL.md"]
verify_triage: "triggered:.agent/skill/web-licensing-verify/SKILL.md"
term_bindings:
  lock: "freezing §3 public interfaces, D1 schema, and API contracts before Worker/UI coding; not OS/file locks"
  sync: "wire-format parity between apps/web Worker Ed25519 issuer and apps/pos/src-tauri/src/lib.rs LICENSE_PUBLIC_KEY verifier (URL_SAFE_NO_PAD, 14-day lease clamp); not background sync"
  atomic: "one D1.batch() transaction / conditional SQL statement with triggers covering payment+license+audit or device slot checks; partial state never visible"
  cache: "static CDN caching on Cloudflare Pages assets only; ALL /v1/** responses (including 4xx/5xx/501) set Cache-Control: no-store"
  timeout: "no automatic infinite polling; Worker/test verification enforces 300s cap and halts with VERIFIER_TIMEOUT"
  retry: "Razorpay webhooks may redeliver the same event_id (idempotent no-op); UI never auto-retries payment capture"
  valid: "input passes §4 bounds, lowercase-hex HMAC-SHA256, full Google OIDC JWT checks, Ed25519 URL_SAFE_NO_PAD verification, and E.164 phone normalization; never informal approval"
assumptions:
  - "Node v22.23.4 + npm 12.2.2 available; wrangler is MISSING globally | check/fallback: install wrangler + vitest as devDependencies in apps/web before T2/T3; halt BLOCKED if registry unreachable"
  - "apps/pos/src-tauri/src/lib.rs:24-30,1126-1163 pins LICENSE_PUBLIC_KEY, URL_SAFE_NO_PAD, MAX_LICENSE_KEY_LEN=1024, and LICENSE_GRACE_DAYS=14; matching private key lives ONLY in Worker secret LICENSE_PRIVATE_KEY | check/fallback: test suite uses ephemeral Ed25519 keypair; never commit private key"
  - "Razorpay test-mode webhook secret supplied via Worker secret RAZORPAY_WEBHOOK_SECRET | check/fallback: missing secret fails closed with 500 CONFIG_ERROR on webhook handler"
  - "Google OAuth Client ID supplied via env VITE_GOOGLE_CLIENT_ID / Worker GOOGLE_CLIENT_ID | check/fallback: custom domain required before Google OAuth verification & Play Store launch; free subdomain used for staging"
  - "Astryx UI v0.7.22 theme locked to @astryxdesign/theme-stone ONLY (drop theme-neutral and theme-y2k) | check/fallback: npm run build + astryx doctor verifies theme-stone only"
  - "Support contact literals (SUPPORT_EMAIL, WHATSAPP_NUMBER) and Razorpay plan/account IDs sourced from single config/env file (placeholder/test values in v1) | check/fallback: swap via env/config without code edits before production launch"
tasks:
  - id: T1_interface_lock
    mode: shared
    priority: primary
    depends_on: []
    allowed_paths: []
    forbidden_paths: ["apps/pos/**"]
    verify: "grep -q \"LICENSE_GRACE_DAYS: i64 = 14\" apps/pos/src-tauri/src/lib.rs && grep -q \"URL_SAFE_NO_PAD\" apps/pos/src-tauri/src/lib.rs"
  - id: T2_scaffold_web
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/web/package.json", "apps/web/package-lock.json", "apps/web/vite.config.ts", "apps/web/tsconfig.json", "apps/web/wrangler.toml", "apps/web/index.html"]
    forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
    verify: "bash -c 'cd apps/web && npm ls @astryxdesign/theme-stone && npx tsc --noEmit'"
  - id: T3_d1_schema
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/web/migrations/0001_web_licensing.sql"]
    forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/tests/**"]
    verify: "bash -c 'grep -q \"idx_licenses_one_active\" apps/web/migrations/0001_web_licensing.sql && grep -q \"trg_devices_max2_insert\" apps/web/migrations/0001_web_licensing.sql && grep -q \"UNIQUE(provider_payment_id, status)\" apps/web/migrations/0001_web_licensing.sql && grep -q \"checkout_intents\" apps/web/migrations/0001_web_licensing.sql'"
  - id: T4_pure_licensing
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_scaffold_web]
    allowed_paths: ["apps/web/worker/pure.ts", "apps/web/worker/types.ts"]
    forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/migrations/**", "apps/web/worker/index.ts", "apps/web/tests/**"]
    verify: "bash -c 'cd apps/web && npx tsc --noEmit'"
  - id: T5_pure_ui_config_and_pages
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_scaffold_web]
    allowed_paths: ["apps/web/src/config.ts", "apps/web/src/i18n.ts", "apps/web/src/pages.tsx"]
    forbidden_paths: ["apps/pos/**", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
    verify: "bash -c 'cd apps/web && npx tsc --noEmit'"
  - id: T6_app_shell_and_assets
    mode: isolated
    priority: primary
    depends_on: [T2_scaffold_web, T5_pure_ui_config_and_pages]
    allowed_paths: ["apps/web/src/main.tsx", "apps/web/src/App.tsx", "apps/web/public/screenshots/**"]
    forbidden_paths: ["apps/pos/**", "apps/web/src/config.ts", "apps/web/src/i18n.ts", "apps/web/src/pages.tsx", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
    verify: "bash -c 'cd apps/web && npm run build && npx astryx doctor --built dist'"
  - id: T7_worker_api
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_scaffold_web, T3_d1_schema, T4_pure_licensing]
    allowed_paths: ["apps/web/worker/index.ts", "apps/web/worker/auth.ts", "apps/web/worker/store.ts"]
    forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/pure.ts", "apps/web/worker/types.ts", "apps/web/migrations/**", "apps/web/tests/**"]
    verify: "bash -c 'cd apps/web && npx tsc --noEmit'"
  - id: T8_tests_worker_and_e2e
    mode: isolated
    priority: primary
    depends_on: [T3_d1_schema, T4_pure_licensing, T5_pure_ui_config_and_pages, T6_app_shell_and_assets, T7_worker_api]
    allowed_paths: ["apps/web/tests/worker-licensing.test.ts", "apps/web/tests/web.spec.ts", "apps/web/playwright.config.ts"]
    forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/migrations/**"]
    verify: "bash -c 'cd apps/web && npx vitest run tests/worker-licensing.test.ts && npx tsc --noEmit && npx playwright test tests/web.spec.ts'"
  - id: TN_integration_seam
    mode: shared
    priority: primary
    depends_on: [T1_interface_lock, T2_scaffold_web, T3_d1_schema, T4_pure_licensing, T5_pure_ui_config_and_pages, T6_app_shell_and_assets, T7_worker_api, T8_tests_worker_and_e2e]
    allowed_paths: []
    forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
    verify: "bash -c 'cd apps/web && npx tsc --noEmit && npm run build && npx astryx doctor --built dist && npx vitest run tests/worker-licensing.test.ts && npx playwright test tests/web.spec.ts && ! grep -rqE \"LICENSE_PRIVATE_KEY|RAZORPAY_WEBHOOK_SECRET\" dist && grep -q \"theme-stone\" package.json && ! grep -qE \"theme-neutral|theme-y2k\" package.json'"
---

## 1. Context, Scope Fence & Fragility

**Target Module:** New monorepo package `apps/web` — static frontend deployed on **Cloudflare Pages** (Vite + React 19 + TypeScript + Meta Astryx UI + StyleX) plus **Cloudflare Workers** backend API (checkout init, Razorpay/UPI webhooks, Google OAuth verification, `purchase_id` relink, Ed25519 license issuer, future AI chat proxy) backed by **Cloudflare D1** (SQLite).

**Allowed Dependencies:**
- Frontend: `react@^19`, `react-dom@^19`, `vite@^8`, `typescript@^7`, `@stylexjs/stylex@^0.19`, `@astryxdesign/core@^0.7.22`, `@astryxdesign/cli@^0.7.22`, **`@astryxdesign/theme-stone@^0.7.22` ONLY** (no `@astryxdesign/theme-neutral`, no `@astryxdesign/theme-y2k`). Reuses Astryx blocks: `centered-hero`, `gallery-hero`, `ai-chat-landing`, `documentation`, `RadioListPricingTier`, `LayoutFooterActions`.
- Worker & Testing: `wrangler` (devDep), `vitest` (devDep), `@playwright/test`, `oxlint`, Web Crypto API (`Ed25519`, `HMAC-SHA256`, `RS256` JWKS verification — zero Node-only crypto assumptions).
- Upstream Read-Only Reference: `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163` (`LICENSE_PUBLIC_KEY`, `LICENSE_GRACE_DAYS=14`, `MAX_LICENSE_KEY_LEN=1024`, `URL_SAFE_NO_PAD`), `apps/pos/src/services/posApi.ts:32` (`LicenseKey`), `apps/pos/tests/*` screenshots (`390x844` mobile + `1280x800` desktop).

**Forbidden Scope (Hard Fence):**
- ❌ NO changes to `apps/pos/**` (zero edits to Rust verifier, `LICENSE_PUBLIC_KEY`, migrations, or APK UI).
- ❌ NO prices, payment URLs, or checkout CTAs pushed back into `apps/pos` (`b-10` anti-steering contract).
- ❌ NO production Ed25519 private key, Razorpay live secret, or OAuth client secret committed to git or bundled into `apps/web/dist`.
- ❌ NO non-English UI strings in v1 (keep copy behind an i18n-ready key map for future Hindi/Bengali).
- ❌ NO unauthenticated license issuance, NO relink by email alone, NO bypassing `max_devices = 2`.
- ❌ NO live AI chat backend implementation in v1 (`/support` uses `ai-chat-landing` placeholder + WhatsApp/email links; Worker route returns `501 FEATURE_COMING_SOON`).

**Part–Whole Fragility:**
- **Ed25519 Issuer & `b-10` Wire Parity (invalidate):** if encoding (`URL_SAFE_NO_PAD`), payload shape, or `14`-day lease window diverges from `apps/pos/src-tauri/src/lib.rs:1126-1163`, purchased licenses fail inside the APK — highest priority.
- **Checkout-to-Webhook Binding, HMAC & Idempotency (invalidate):** missing/weak HMAC or unbound webhook allows forged/orphaned licenses; non-idempotent inserts double-issue.
- **Auth, `purchase_id` Relink, Rate Limit & `max_devices = 2` (invalidate):** broken relink locks shops out or allows takeover; missing rate limit enables brute-force; broken device limit allows unbounded sharing.
- **Marketing/Legal Pages (degradable):** copy or screenshot glitches do not compromise licensing security, except `/legal/privacy` missing `drive.appdata` blocks Google OAuth verification.

**Resolved Product Decisions (locked verbatim):**
1. **Astryx Theme:** **`@astryxdesign/theme-stone` ONLY** (drop `@astryxdesign/theme-neutral` and `@astryxdesign/theme-y2k` from `apps/web`).
2. **Support Contact Literals:** v1 config placeholders sourced from a single constants/env file (`SUPPORT_EMAIL = "support@halkhata.example"`, `WHATSAPP_NUMBER = "0000000000"` → `https://wa.me/0000000000`) so real values swap in without code changes.
3. **Plan Catalog & Pricing (INR integer paise; Razorpay plan/account IDs from Worker env vars, test/mock IDs in v1):**
   - `monthly`: `19900` paise (`₹199` / month, 30-day subscription term)
   - `yearly`: `195000` paise (`₹1,950` / year, 365-day subscription term) — discounted/recommended plan (`12 × 19900 = 238800`, saving `43800` paise / `₹438`, `~18.34%` off).
4. **Repo Slug Confirmation:** `https://github.com/or-gho/halkata` (Releases host Android APK + Windows installer).

## 2. Locked Decisions & Proof Contract

| ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
|----|----------------------|-----------------|----------------------------|-------------|
| D1 | 5-route static SPA on Cloudflare Pages: `/`, `/download`, `/pricing`, `/support`, `/legal/*` (`/legal/privacy`, `/legal/terms`, `/legal/refund`); English-only v1 copy via i18n-ready key map | Navigating to all 7 paths renders HTTP 200 with zero console errors at `390x844` and `1280x800` | Any route 404s or renders blank; hardcoded non-English copy in v1 | Playwright `tests/web.spec.ts` D1 |
| D2 | Primary CTAs on `/` and `/download`: direct Android APK download + Windows desktop installer from `https://github.com/or-gho/halkata` Releases (public, unauthenticated); secondary CTA: WhatsApp `wa.me/...` link; Play Store badge marked `Coming soon` | Download links point to `github.com/or-gho/halkata/releases` (no auth required); WhatsApp link uses `https://wa.me/` | Broken/placeholder `#` download link; login wall on public APK/Windows download; fake Play Store URL | Playwright `tests/web.spec.ts` D2 |
| D3 | Real screenshots (`390x844` mobile & `1280x800` desktop) captured from `apps/pos` Playwright are bundled under `apps/web/public/screenshots/` and rendered in Astryx hero/gallery blocks | Gallery `<img>` tags load with `naturalWidth > 0` on both viewports | Broken image path or stock placeholder SVG used as app screenshot | Playwright `tests/web.spec.ts` D3 |
| D4 | Google OIDC ID token (`google_sub` + `email`) is always the primary verifier for **license token retrieval** (`GET /v1/me`), checkout init, device management, and relink (NOT public GitHub Releases downloads in D2). Worker verifies RS256 signature via Google JWKS (Web Crypto) plus `iss` in `{https://accounts.google.com, accounts.google.com}`, `aud === GOOGLE_CLIENT_ID`, `exp > now`, and `email_verified === true`. Any failure returns `401 UNAUTHENTICATED` | Valid Google ID token resolves matching `shop_id` and returns owned license token + active devices | Expired JWT, wrong `aud`/`iss`, `email_verified=false`, or invalid RS256 sig returns shop data | Vitest `tests/worker-licensing.test.ts` D4 |
| D5 | Shop identity stores mandatory canonical E.164 `phone` (`normalizePhone`: 10-digit Indian mobile prefixed `+91`, rejects invalid), UUID `shop_id`, and unique `purchase_id`. Relinking a new Google account onto an existing `shop_id` via `POST /v1/account/relink` requires verified **new** Google ID token + valid `purchase_id` + matching canonical `phone`, rate-limited to **5 attempts/hour** per `purchase_id` and per IP (`429 RATE_LIMITED`). `new_google_sub === old_google_sub` returns `200` idempotent no-op (no audit row). Valid relink atomically (`D1.batch()`) updates `(google_sub, email)` and inserts `relink_audit`; unlinked `old_google_sub` subsequently gets `404 SHOP_NOT_FOUND` on `GET /v1/me` | Valid `purchase_id` + matching `phone` + new Google token updates `shop_id` atomically + writes `relink_audit`; old `google_sub` gets `404 SHOP_NOT_FOUND`; 6th attempt in 1h returns `429 RATE_LIMITED` | Wrong `phone`, unknown `purchase_id`, unverified email, or `>5` attempts/h succeeds or leaks shop info; duplicate `new_google_sub` bound to another shop overwrites it (`409 ACCOUNT_ALREADY_BOUND`) | Vitest `tests/worker-licensing.test.ts` D5 |
| D6 | Enforce `max_devices = 2` via active `device_id` rows per `shop_id` in **both** Worker atomic SQL (`D1.batch()` conditional write) and SQLite `BEFORE INSERT` / `BEFORE UPDATE` triggers aborting when active count `>= 2`. Re-registering an already-`'active'` `device_id` is idempotent. Re-activating a `'revoked'` `device_id` checks the 2-slot cap atomically (cannot bypass it). 3rd distinct active `device_id` fails closed with `403 DEVICE_LIMIT_EXCEEDED`. Deactivating an active device frees its slot atomically | `dev-1`, `dev-2` activate OK; `dev-1` re-activate OK; `dev-3` returns `403 DEVICE_LIMIT_EXCEEDED` (active count=2); deactivate `dev-1`, then `dev-3` OK; re-activating revoked `dev-1` while `dev-2`,`dev-3` active returns `403 DEVICE_LIMIT_EXCEEDED` | Direct SQL or concurrent activation inserts 3rd active row; re-activating revoked device bypasses cap | Vitest `tests/worker-licensing.test.ts` D6 |
| D7 | Checkout-to-webhook binding & Razorpay/UPI state machine: authenticated `POST /v1/checkout/init` writes **ONLY** to `checkout_intents` (never creating an unpaid `shops` row, preventing phone-squatting DoS). It rejects with `409 ACCOUNT_ALREADY_BOUND` if `phone` is already in paid `shops` under a different `google_sub`, or `403 PHONE_MISMATCH` if renewing an existing `shops` row with a different `phone`. It returns a Razorpay order bound with `notes: { shop_id, purchase_id, plan }`. Webhook `POST /v1/webhooks/razorpay` streams raw body enforcing `max_webhook_body_bytes = 65536` (`413 PAYLOAD_TOO_LARGE` pre-parse), decodes lowercase-hex `X-Razorpay-Signature` to raw bytes, verifies HMAC-SHA256 via fixed-length constant-time compare over raw bytes **before** JSON parsing (`401 INVALID_SIGNATURE` on mismatch), and deduplicates by `event_id` PK and `UNIQUE(provider_payment_id, status)` in `D1.batch()`. Status branch: `'captured'` → marks `checkout_intents.status='captured'`, upserts `shops` (if `shops.google_sub`/`phone` conflicts with an existing row, resolve the persisted `shops.shop_id` before inserting `licenses`/`payment_events`; if `phone` was captured concurrently by a different `google_sub`, abort with `409 ACCOUNT_ALREADY_BOUND` and 0 license mutation), marks any prior active license `'revoked'`, and inserts new `'active'` license atomically; `'refunded'` → same `provider_payment_id` transitions cleanly from `'captured'` to `'refunded'` and marks active license `'revoked'`; `'failed'` → inserts `payment_events` row with nullable `shop_id` (`NULL` for first-time buyers who only have `intent_id` in `checkout_intents`) and no `shops`/`licenses` mutation. Same `event_id` + same `raw_sha256` → `200` idempotent no-op; same `event_id` + different hash OR duplicate `(provider_payment_id, status)` with distinct `event_id` → `409 EVENT_CONFLICT` with 0 license mutation | Unpaid `checkout/init` leaves `shops` empty; first-time buyer `'failed'` webhook inserts `payment_events` with `shop_id=NULL, intent_id=<id>` (HTTP 200, 0 `shops` rows); squatting another paid shop's phone returns `409 ACCOUNT_ALREADY_BOUND`; valid `'captured'` upserts `shops` + issues 1 active license; concurrent `'captured'` with same `phone` & different `google_sub` returns `409 ACCOUNT_ALREADY_BOUND`; replay returns `200` with count=1; renewal reuses persisted `shop_id`, revokes old active license & inserts new active license; `'refunded'` on same `provider_payment_id` succeeds & revokes active license; duplicate `(provider_payment_id, status)` on distinct `event_id` returns `409 EVENT_CONFLICT` | Unpaid `checkout/init` inserts into `shops`; first-time `'failed'` webhook fails FK (`500`); forged HMAC issues license; `>64KB` parsed before reject; refund collides on `provider_payment_id`; duplicate `(provider_payment_id, status)` creates duplicate row | Vitest `tests/worker-licensing.test.ts` D7 |
| D8 | Ed25519 issuer matches `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163` **byte-for-byte**: `token_text = <URL_SAFE_NO_PAD(json_bytes)>.<URL_SAFE_NO_PAD(ed25519_sig_64b)>` where signature signs raw `json_bytes` (`{issued_at, expires_at, plan}`, whole-second UTC ISO-8601), `token_text.len() <= 1024` (`max_token_len` applies strictly to issued `token_text`, NOT incoming Google JWTs). **14-day lease clamp & safe refresh:** because `lib.rs:24,1159` rejects `expires_at - issued_at > 14 * 86_400`, D1 `licenses.subscription_expires_at` stores the full 30-day (`monthly`) / 365-day (`yearly`) term while each issued offline lease token sets `lease_expires_at = min(now + 14d, subscription_expires_at)`. On `GET /v1/me`, refresh **re-signs** `(issued_at, lease_expires_at, token_text)` atomically ONLY when `now_sec + 1 < subscription_expires_sec` (whole-second UTC guard); within the final second, return the existing token without updating `licenses` (never violating `CHECK(lease_expires_at > issued_at)`). `LICENSE_PRIVATE_KEY` lives only in Worker secrets | Issued token decodes with `URL_SAFE_NO_PAD`, verifies 64-byte Ed25519 sig over raw `json_bytes`, satisfies `expires_at - issued_at <= 14d` and `len <= 1024`; refresh at `now_sec = subscription_expires_sec - 1` returns existing token without DB update; 1-byte tamper fails; `grep` over `apps/web/dist` finds zero private key markers | Standard padded base64 used; 30d/365d token exceeds `LICENSE_GRACE_DAYS=14`; final-second refresh crashes `CHECK(lease_expires_at > issued_at)`; private key leaked to `dist` | Vitest `tests/worker-licensing.test.ts` D8 + build grep |
| D9 | Legal & OAuth readiness: `/legal/privacy` explicitly discloses Google Drive `drive.appdata` backup-only scope (no reading user Drive files, decoupled from billing), `/legal/terms`, `/legal/refund`, and dedicated support email are rendered. Anti-steering preserved (`apps/pos` untouched) | `/legal/privacy` text includes `drive.appdata`; `/legal/terms` and `/legal/refund` non-empty; support email rendered | Privacy page omits `drive.appdata`; any edit inside `apps/pos/` | Playwright `tests/web.spec.ts` D9 |
| D10 | Hosting boundary, cache & CORS: `apps/web` builds static assets to `apps/web/dist` (Cloudflare Pages) with zero secret env vars; **ALL** `/v1/**` Worker responses (including `4xx`/`5xx`/`501`) set `Cache-Control: no-store`; explicit CORS allowlist restricts browser origins to configured staging/prod frontend origin(s) (`ALLOWED_ORIGINS` env, no `*` with credentials) | `npm run build` produces clean `apps/web/dist`; `/v1/me`, error responses, and `/v1/support/chat` all carry `Cache-Control: no-store` and reject disallowed `Origin` | Worker secret embedded in `VITE_*`; any `/v1/**` response lacks `Cache-Control: no-store`; wildcard CORS | Vitest `tests/worker-licensing.test.ts` D10 + build check |
| D11 | Theme & Pricing catalog lock: `apps/web` uses `@astryxdesign/theme-stone` ONLY (no `theme-neutral`, no `theme-y2k`). `/pricing` and Worker webhook validate exact INR integer-paise plan catalog: `monthly` = `19900` paise (`₹199`, 30-day term) and `yearly` = `195000` paise (`₹1,950`, 365-day term, recommended/discounted, saving `43800` paise / `₹438` vs `12 × 19900 = 238800`). Razorpay account/plan IDs come from Worker env vars (test/mock IDs in v1); support email/WhatsApp come from a single config/env file (`support@halkhata.example`, `0000000000`) | Webhook with `plan="monthly"` + `amount_paise=19900` stores 30-day `subscription_expires_at` & issues `<=14d` lease token; `plan="yearly"` + `amount_paise=195000` stores 365-day `subscription_expires_at` & issues `<=14d` lease token; `apps/web/package.json` depends only on `@astryxdesign/theme-stone` | Webhook accepts mismatched `amount_paise` (e.g. `100` for `yearly`) or unknown plan; `theme-neutral` or `theme-y2k` imported; hardcoded contact literals scattered outside config | Vitest `tests/worker-licensing.test.ts` D11 + Playwright `tests/web.spec.ts` D11 |

**Hard-Stop BLOCKED Rule:**
Any implementation task that modifies `apps/pos/**`, commits a private/webhook secret, skips HMAC or Google OIDC JWT verification, allows relink without `purchase_id` + `phone` + verified new Google token + rate limit, permits `> 2` active devices, emits a non-`URL_SAFE_NO_PAD` or `>14d` token incompatible with `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163`, or omits `drive.appdata` from `/legal/privacy` is **BLOCKED** — stop and report to `@sutra`; do not improvise.

## 3. Locked Interfaces & Data Model

### 3.1 Unique Identity & D1 SQLite Schema (`apps/web/migrations/0001_web_licensing.sql`)
- `shops`:
  - `shop_id TEXT PRIMARY KEY` (internal UUID v4)
  - `phone TEXT NOT NULL UNIQUE` (canonical E.164, e.g. `+919876543210`)
  - `purchase_id TEXT NOT NULL UNIQUE` (high-entropy opaque ID issued on shop creation, e.g. `HK-<crockford-base32>`)
  - `google_sub TEXT NOT NULL UNIQUE` (primary verifier)
  - `email TEXT NOT NULL` (display/audit email synced from verified Google token)
  - `created_at TEXT NOT NULL`, `updated_at TEXT NOT NULL`
- `checkout_intents` (pre-payment binding; prevents unpaid phone-squatting in `shops`):
  - `intent_id TEXT PRIMARY KEY`
  - `order_id TEXT NOT NULL UNIQUE`
  - `shop_id TEXT NOT NULL`
  - `purchase_id TEXT NOT NULL`
  - `google_sub TEXT NOT NULL`
  - `email TEXT NOT NULL`
  - `phone TEXT NOT NULL` (canonical E.164)
  - `plan TEXT NOT NULL CHECK(plan IN ('monthly','yearly'))`
  - `amount_paise INTEGER NOT NULL CHECK((plan = 'monthly' AND amount_paise = 19900) OR (plan = 'yearly' AND amount_paise = 195000))`
  - `currency TEXT NOT NULL CHECK(currency = 'INR')`
  - `status TEXT NOT NULL CHECK(status IN ('created','captured','expired'))`
  - `created_at TEXT NOT NULL`
- `licenses`:
  - `license_id TEXT PRIMARY KEY`
  - `shop_id TEXT NOT NULL REFERENCES shops(shop_id)`
  - `plan TEXT NOT NULL CHECK(plan IN ('monthly','yearly'))`
  - `issued_at TEXT NOT NULL` (whole-second UTC ISO-8601)
  - `subscription_expires_at TEXT NOT NULL CHECK(subscription_expires_at > issued_at)` — full 30d/365d term
  - `lease_expires_at TEXT NOT NULL CHECK(lease_expires_at > issued_at AND lease_expires_at <= subscription_expires_at)` — clamped `min(now + 14d, subscription_expires_at)`
  - `token_text TEXT NOT NULL UNIQUE` (`<URL_SAFE_NO_PAD(json)>.<URL_SAFE_NO_PAD(sig)>`, len `<= 1024`)
  - `status TEXT NOT NULL CHECK(status IN ('active','revoked'))`
  - `created_at TEXT NOT NULL`
  - Partial unique index: `CREATE UNIQUE INDEX idx_licenses_one_active ON licenses(shop_id) WHERE status = 'active';`
- `devices`:
  - `shop_id TEXT NOT NULL REFERENCES shops(shop_id)`
  - `device_id TEXT NOT NULL` (len `1..128`)
  - `label TEXT` (optional, len `<= 64`)
  - `status TEXT NOT NULL CHECK (status IN ('active','revoked'))`
  - `activated_at TEXT NOT NULL`, `last_seen_at TEXT NOT NULL`
  - `PRIMARY KEY (shop_id, device_id)`
  - Triggers enforcing `max_devices = 2` in SQL:
    - `trg_devices_max2_insert`: `BEFORE INSERT ON devices WHEN NEW.status = 'active' AND (SELECT COUNT(*) FROM devices WHERE shop_id = NEW.shop_id AND status = 'active') >= 2 BEGIN SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED'); END;`
    - `trg_devices_max2_update`: `BEFORE UPDATE OF status ON devices WHEN NEW.status = 'active' AND OLD.status != 'active' AND (SELECT COUNT(*) FROM devices WHERE shop_id = NEW.shop_id AND status = 'active') >= 2 BEGIN SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED'); END;`
- `payment_events`:
  - `event_id TEXT PRIMARY KEY` (Razorpay webhook event id — primary idempotency key)
  - `provider_payment_id TEXT NOT NULL`
  - `shop_id TEXT NULL REFERENCES shops(shop_id)` (nullable so first-time buyer `'failed'` webhooks record without creating an unpaid `shops` row; non-null on `'captured'` / `'refunded'` after resolving persisted `shops.shop_id`)
  - `intent_id TEXT REFERENCES checkout_intents(intent_id)` (links pre-capture `'failed'` events and `'captured'` events back to the originating `checkout_intents` row)
  - `plan TEXT NOT NULL CHECK(plan IN ('monthly','yearly'))`
  - `amount_paise INTEGER NOT NULL CHECK((plan = 'monthly' AND amount_paise = 19900) OR (plan = 'yearly' AND amount_paise = 195000))`
  - `currency TEXT NOT NULL CHECK(currency = 'INR')`
  - `status TEXT NOT NULL CHECK(status IN ('captured','refunded','failed'))`
  - `raw_sha256 TEXT NOT NULL`
  - `created_at TEXT NOT NULL`
  - Composite constraint: `UNIQUE(provider_payment_id, status)` (allows `'captured'` → `'refunded'` on same `provider_payment_id`; rejects duplicate `(provider_payment_id, status)` across distinct `event_id`s with `409 EVENT_CONFLICT`)
- `relink_audit`:
  - `id TEXT PRIMARY KEY`
  - `shop_id TEXT NOT NULL REFERENCES shops(shop_id)`
  - `old_google_sub TEXT NOT NULL`, `new_google_sub TEXT NOT NULL`
  - `old_email TEXT NOT NULL`, `new_email TEXT NOT NULL`
  - `created_at TEXT NOT NULL`
- `relink_attempts` (sliding-window rate limit storage, 5/hr per `purchase_id` and per `ip_sha256`):
  - `id TEXT PRIMARY KEY`
  - `purchase_id TEXT NOT NULL`
  - `ip_sha256 TEXT NOT NULL`
  - `created_at TEXT NOT NULL`

### 3.2 Core Invariants vs. Swappable Adapters
- **Core Invariants (pure / deterministic):**
  - `normalizePhone(raw: string): Result<string, WebError>` — strips whitespace/hyphens; 10-digit Indian mobile prefixed `+91`; validates `10..15` digits (E.164 `^\+[1-9]\d{9,14}$`).
  - `toBase64UrlNoPad(bytes: Uint8Array): string` — RFC 4648 `URL_SAFE_NO_PAD` (exact match to `apps/pos/src-tauri/src/lib.rs:1139,1142`).
  - `signLicenseToken(payload: { issued_at: string; expires_at: string; plan: string }, privKey: CryptoKey): Promise<string>` — signs raw UTF-8 `json_bytes`, enforces `expires_at - issued_at <= 14 * 86_400` and `len <= 1024`.
  - `computeLeaseExpiry(nowIso: string, subExpiresIso: string): string` — returns `min(now + 14d, subscription_expires_at)`.
  - `verifyWebhookHmacHex(rawBody: Uint8Array, sigHeader: string, secret: string): Promise<boolean>` — rejects non-64-char lowercase hex, decodes to 32 bytes, performs fixed-length constant-time XOR compare over raw bytes **before** JSON parsing.
  - `checkDeviceSlot(activeIds: string[], requestedId: string, requestedStatus: 'new' | 'active' | 'revoked', maxDevices: 2): 'allow_existing' | 'allow_new' | 'deny_limit'`
- **Swappable Adapters (I/O boundaries):**
  - D1 repository (`D1ShopStore`) implementing atomic transactions via `db.batch([...])` + SQLite triggers/partial indexes.
  - Google OIDC verifier (`verifyGoogleIdToken(jwt, clientId, jwksFetcher, nowSec)`) checking `iss`, `aud`, `exp`, `email_verified === true`, and RS256 JWKS sig.
  - Razorpay order creator (`createRazorpayOrder(...)`, test/mock adapter in v1).
  - Clock injector (`nowIso(): string`) for deterministic tests.
  - Future AI chat proxy stub (`POST /v1/support/chat` → `501 FEATURE_COMING_SOON`).

### 3.3 Worker HTTP API (`/v1/**`, `Cache-Control: no-store` on ALL responses incl. `4xx`/`5xx`/`501`, CORS `ALLOWED_ORIGINS`)
- `GET /v1/me` (Auth: Google ID token)
  - Response `200`: `{ shop_id, phone, purchase_id, email, license: { token_text, plan, issued_at, lease_expires_at, subscription_expires_at, status } | null, devices: DeviceRow[] }`
  - Note: If `license.status === 'active'` and `now_sec + 1 < subscription_expires_sec` (whole-second UTC ISO-8601) and `now_sec >= lease_expires_sec` (or approaching expiry), Worker refreshes `(issued_at, lease_expires_at, token_text)` by **re-signing** the Ed25519 token and atomically updating the `licenses` row. Within the final second (`now_sec + 1 >= subscription_expires_sec`), Worker returns the existing token without updating `licenses` (avoids violating `CHECK(lease_expires_at > issued_at)`). If `license.status === 'revoked'`, `GET /v1/me` still returns `200` with `status: 'revoked'` (and `token_text: null`); if `now_sec >= subscription_expires_sec`, returns `200` with `status: 'expired'`.
- `POST /v1/checkout/init` (Auth: Google ID token)
  - Request: `{ plan: 'monthly' | 'yearly', phone: string }`
  - Writes **ONLY** to `checkout_intents` (never inserts unpaid rows into `shops`). Rejects `409 ACCOUNT_ALREADY_BOUND` if normalized `phone` already exists in `shops` under a different `google_sub`, or `403 PHONE_MISMATCH` if renewing an existing `shops` row with a different `phone`.
  - Response `200`: `{ shop_id, purchase_id, order_id, plan, amount_paise, currency: 'INR', notes: { shop_id, purchase_id, plan } }`.
- `POST /v1/devices/activate` (Auth: Google ID token)
  - Request: `{ device_id: string, label?: string }`
  - Errors: `404 SHOP_NOT_FOUND`, `403 LICENSE_REVOKED` (if no active license or license revoked/expired past `subscription_expires_at`), `403 DEVICE_LIMIT_EXCEEDED` (3rd distinct active or re-activating revoked when 2 active).
  - Response `200`: `{ device_id, status: 'active', active_count: 1 | 2 }`
- `POST /v1/devices/deactivate` (Auth: Google ID token)
  - Request: `{ device_id: string }`
  - Errors: `404 SHOP_NOT_FOUND`, `404 DEVICE_NOT_FOUND` (missing or already revoked).
  - Response `200`: `{ device_id, status: 'revoked', active_count: 0 | 1 }`
- `POST /v1/account/relink` (Auth: **new** Google ID token; rate limit `5/hr` per `purchase_id` and per `ip_sha256` → `429 RATE_LIMITED`)
  - Request: `{ purchase_id: string, phone: string }`
  - Response `200`: `{ shop_id, email, google_sub, relinked: boolean }` (`relinked: false` idempotent no-op when `new_google_sub === old_google_sub`; `relinked: true` when atomically swapped + `relink_audit` inserted).
  - Errors: `404 PURCHASE_NOT_FOUND`, `403 PHONE_MISMATCH`, `409 ACCOUNT_ALREADY_BOUND` (new `google_sub` belongs to a different `shop_id`), `429 RATE_LIMITED`.
- `POST /v1/webhooks/razorpay` (Auth: lowercase-hex `X-Razorpay-Signature` HMAC-SHA256 over raw body `<= 65536` bytes)
  - Request: Razorpay event JSON containing `event_id`, `payload.payment.entity.{id, amount, currency, status, notes: { shop_id, purchase_id, plan }}`.
  - Response `200`: `{ ok: true, idempotent: boolean, status: 'captured' | 'refunded' | 'failed', license_id?: string }`.
  - Note: On `'captured'` webhook, if `shops` already has a row matching `google_sub` or `phone`, Worker resolves the persisted `shops.shop_id` before inserting `licenses`/`payment_events` (returning `409 ACCOUNT_ALREADY_BOUND` with 0 license mutation if `phone` was captured concurrently by a different `google_sub`).
  - Errors: `413 PAYLOAD_TOO_LARGE` (pre-parse stream cap), `401 INVALID_SIGNATURE`, `400 INVALID_INPUT`, `404 SHOP_NOT_FOUND`, `409 ACCOUNT_ALREADY_BOUND`, `409 EVENT_CONFLICT`, `500 CONFIG_ERROR`.
- `POST /v1/support/chat` → `501 { ok: false, error: { code: 'FEATURE_COMING_SOON', message: '...' } }`

### 3.4 Three Failure Absences
1. **Uninitialized (missing row/config/secret):** missing `LICENSE_PRIVATE_KEY` / `RAZORPAY_WEBHOOK_SECRET` / `GOOGLE_CLIENT_ID` → `500 CONFIG_ERROR`; authenticated user with no shop → `404 SHOP_NOT_FOUND`; unknown `purchase_id` → `404 PURCHASE_NOT_FOUND`.
2. **Expired / Deleted / Revoked:** expired/invalid Google ID token or `email_verified=false` → `401 UNAUTHENTICATED`; revoked or expired license on `POST /v1/devices/activate` → `403 LICENSE_REVOKED`; deactivating missing/already-revoked device → `404 DEVICE_NOT_FOUND`.
3. **Forbidden Combinations:** 3rd distinct active `device_id` (or re-activating revoked when 2 active) → `403 DEVICE_LIMIT_EXCEEDED`; relink with mismatched `phone` or renewal with mismatched `phone` → `403 PHONE_MISMATCH`; relink to `google_sub` bound to another `shop_id` or `checkout/init` squatting another paid shop's `phone` → `409 ACCOUNT_ALREADY_BOUND`; duplicate `event_id` with different `raw_sha256` or duplicate `(provider_payment_id, status)` on distinct `event_id` → `409 EVENT_CONFLICT`; `>5` relink attempts/hr → `429 RATE_LIMITED`.

## 4. Boundary Contracts & Limits

### 4.1 Untrusted Input Bounds (`max_*` — all 7 explicit)
| Bound | Value | Behavior at `0` / empty | Behavior at `max_*` | Behavior at `max_* + 1` |
|-------|-------|-------------------------|---------------------|-------------------------|
| `max_devices` | `2` | Allowed (`active_count = 0`) | 2nd distinct active device allowed | `403 DEVICE_LIMIT_EXCEEDED` (Worker + SQL trigger), 0 row delta |
| `max_device_id_len` | `128` chars | `400 INVALID_INPUT` | Allowed | `400 INVALID_INPUT` |
| `max_device_label_len` | `64` chars | Optional (`null`) | Allowed | `400 INVALID_INPUT` |
| `max_purchase_id_len` | `64` chars | `400 INVALID_INPUT` | Allowed | `400 INVALID_INPUT` |
| `max_webhook_body_bytes` | `65536` (64 KB, streamed pre-parse) | `400 INVALID_INPUT` | Allowed (if valid HMAC/JSON) | `413 PAYLOAD_TOO_LARGE`, 0 row delta |
| `min_phone_digits` / `max_phone_digits` | `10` / `15` (canonical E.164; 10d Indian → `+91...`) | `400 INVALID_PHONE` | Allowed (`10` and `15` digits) | `400 INVALID_PHONE` (`<10` or `>15`) |
| `max_token_len` | `1024` chars (**issued Ed25519 `token_text` only**, NOT Google OAuth JWT) | Never emitted | Allowed | Issuer fails closed `500 TOKEN_TOO_LARGE` |
| `relink_rate_limit` | `5` attempts / `3600s` (per `purchase_id` & per `ip_sha256`) | Allowed | 5th attempt evaluated | `429 RATE_LIMITED`, 0 shop mutation |

### 4.2 Exact Typed Error Envelope & Internal Seam Invariants
- All Worker errors return JSON `{ ok: false, error: { code: WebErrorCode, message: string } }` with `Cache-Control: no-store`.
- `WebErrorCode`: `UNAUTHENTICATED` (401), `INVALID_SIGNATURE` (401), `PHONE_MISMATCH` (403), `DEVICE_LIMIT_EXCEEDED` (403), `LICENSE_REVOKED` (403), `SHOP_NOT_FOUND` (404), `PURCHASE_NOT_FOUND` (404), `DEVICE_NOT_FOUND` (404), `ACCOUNT_ALREADY_BOUND` (409), `EVENT_CONFLICT` (409), `INVALID_INPUT` (400), `INVALID_PHONE` (400), `PAYLOAD_TOO_LARGE` (413), `RATE_LIMITED` (429), `CONFIG_ERROR` (500), `TOKEN_TOO_LARGE` (500), `FEATURE_COMING_SOON` (501).
- Zero silent defaults: never coerce missing `phone`, missing `purchase_id`, invalid HMAC, or missing secret to fallback values.
- Zero secret leakage: Worker never returns `LICENSE_PRIVATE_KEY`, `RAZORPAY_WEBHOOK_SECRET`, or full `raw_sha256` internals to unauthenticated callers.

## 5. Factored Execution Tasks

| Task ID | Mode | Owner | Depends On | Allowed Paths | Verify |
|---------|------|-------|------------|---------------|--------|
| `T1_interface_lock` | shared | `cally` | — | `[]` (read-only lock) | Confirm `LICENSE_GRACE_DAYS: i64 = 14` & `URL_SAFE_NO_PAD` in `apps/pos/src-tauri/src/lib.rs` |
| `T2_scaffold_web` | isolated | `cally` | `T1` | `apps/web/{package.json,package-lock.json,vite.config.ts,tsconfig.json,wrangler.toml,index.html}` | `cd apps/web && npm ls @astryxdesign/theme-stone && npx tsc --noEmit` |
| `T3_d1_schema` | isolated | `cally` | `T1` | `apps/web/migrations/0001_web_licensing.sql` | `grep` invariants (`idx_licenses_one_active`, `trg_devices_max2_insert`, `UNIQUE(provider_payment_id, status)`, `checkout_intents`) |
| `T4_pure_licensing` | isolated | `bruse` | `T1, T2` | `apps/web/worker/{pure.ts,types.ts}` | `cd apps/web && npx tsc --noEmit` |
| `T5_pure_ui_config_and_pages` | isolated | `bruse` | `T1, T2` | `apps/web/src/{config.ts,i18n.ts,pages.tsx}` | `cd apps/web && npx tsc --noEmit` |
| `T6_app_shell_and_assets` | isolated | `cally` | `T2, T5` | `apps/web/src/{main.tsx,App.tsx}`, `apps/web/public/screenshots/**` | `cd apps/web && npm run build && npx astryx doctor --built dist` |
| `T7_worker_api` | isolated | `cally` | `T1, T2, T3, T4` | `apps/web/worker/{index.ts,auth.ts,store.ts}` | `cd apps/web && npx tsc --noEmit` |
| `T8_tests_worker_and_e2e` | isolated | `cally` | `T3, T4, T5, T6, T7` | `apps/web/tests/{worker-licensing.test.ts,web.spec.ts}`, `apps/web/playwright.config.ts` | `.agent/skill/web-licensing-verify/SKILL.md` Run Command |
| `TN_integration_seam` | shared | `cally` | `T1..T8` | `[]` (read-only seam check) | Full `tsc` + `build` + `astryx doctor` + `vitest` + `playwright` + secret/theme greps |

- **Parallelism:** `T2` and `T3` run in parallel after `T1`; **`T4` (`bruse`) and `T5` (`bruse`)** run in parallel after `T2`; `T6` and `T7` run in parallel after their dependencies.
- **Verify Skill Pairing:** Every task follows `.agent/skill/web-licensing-verify/SKILL.md` (failing-test-first in `T8`, zero mocking of D1 constraints / HMAC / Ed25519 / `max_devices=2`).
- **Hard Fence:** `apps/pos/**` is in `forbidden_paths` for every task. Neither Worker nor `cally`/`bruse` may set `status: DONE`.
