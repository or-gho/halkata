# Stage-0 Scout Digest: b-12 (`apps/web`)

## Repo & Toolchain Snapshot
- **VCS:** `.jj` primary (`punpyulz 1f1ab932 main | feat(b-11)...`), `.git` co-located. Working copy clean.
- **Monorepo Layout:** `apps/` contains only `apps/pos` (`apps/web` does not exist yet). No root `package.json`.
- **Runtime Tools:** Node `v22.23.4`, npm `12.2.2`, Python `3.12.3`, `just` (`/home/m/.nix-profile/bin/just`).
- **Cloudflare CLI:** `wrangler` is **MISSING** (not on PATH; install as devDep in `apps/web` for Worker/D1 local tests).
- **Spec Linter:** `python3 ~/.agents/scripts/lint-spec.py --self-test` → `13/13 fixtures matched`.
- **Test-Hygiene Linter:** repo-wide linter none configured; `apps/pos` includes `oxlint@^1.97.0` + `typescript@^7.0.2`.
- **Property Runner:** `fast-check@^4.11.0` present in `apps/pos` only; not yet in `apps/web`.
- **justfile:** `/home/m/hal-khata/justfile` pins `app_dir := "apps/pos"` (recipes: `install`, `dev-web`, `dev-desktop`, `dev-android`, `check`, `test-e2e`, `verify`, `build-apk`). No `web-*` or `lint-spec` recipes yet.

## Upstream `apps/pos` Stack & Design Tokens
- **Frontend (`apps/pos/package.json`):** React `^19.3.1`, React DOM `^19.3.1`, Vite `^8.4.2`, TypeScript `^7.0.2`, `@vitejs/plugin-react@^6.3.1`, `@stylexjs/stylex@^0.19.2`, `@playwright/test@^1.66.0`.
- **Astryx UI:** `@astryxdesign/core@^0.7.22`, `@astryxdesign/cli@^0.7.22`, `@astryxdesign/theme-stone@^0.7.22`, `@astryxdesign/theme-y2k@^0.7.22`.
- **Theme Open Decision:** `apps/web` spec must lock `@astryxdesign/theme-neutral` (clean marketing/docs look) vs reusing `apps/pos`'s `@astryxdesign/theme-stone` + `@astryxdesign/theme-y2k` (brand consistency).
- **Reusable Astryx Blocks (per user req):** `centered-hero`, `gallery-hero`, `ai-chat-landing`, `documentation`, `RadioListPricingTier`, `LayoutFooterActions`.

## Upstream `b-10` Licensing Wire Contract (Read-Only Reference)
- **Public Key:** `apps/pos/src-tauri/src/lib.rs:27-30` defines `pub const LICENSE_PUBLIC_KEY: [u8; 32]` (must remain unchanged; `apps/web` Workers issuer signs with the matching private key stored only in Cloudflare Worker secret).
- **Token Format:** `lib.rs:1254-1275` splits `key_text` on last `.` (`<payload_b64>.<sig_b64>`). Payload JSON carries `{issued_at, expires_at, plan}` (`apps/pos/src/services/posApi.ts:32`).
- **Consumer Seam:** `apps/pos/src/services/posApi.ts:448-451` exposes `licenseCheck()`, `licenseVerify(key)`, `licenseLease(input)`, `licenseRefresh(key)`.
- **Anti-Steering Rule:** `b-10` spec D6 forbids prices, payment URLs, and checkout CTAs inside `apps/pos`; `apps/web` owns all pricing, payment, license issuance, and OAuth/relink flows.
- **Google Drive Scope:** `apps/pos` uses `drive.appdata` for backup only; `/legal/privacy` on `apps/web` must explicitly disclose `drive.appdata`.

## Existing Local Verify Skills (`.agent/skill/`)
- `billing-numbering-verify`, `customer-settings-verify`, `khata-supplier-verify`, `licensing-verify`, `pos-ui-astryx`, `supplier-credit-verify`.
- None cover Cloudflare Workers / D1 / Razorpay webhooks / `purchase_id` relink / `max_devices = 2` → create `.agent/skill/web-licensing-verify/SKILL.md`.

## Product / Asset Inputs
- **Product Name:** `Hal-Khata`
- **Repository / Releases:** `https://github.com/or-gho/halkata` (Android APK + Windows installer links).
- **Routes Required:** `/`, `/download`, `/pricing`, `/support`, `/legal/*` (`/legal/privacy`, `/legal/terms`, `/legal/refund`).
- **Screenshots:** Reuse/capture real `390x844` mobile and `1280x800` desktop screenshots from `apps/pos` Playwright.
- **Deployment Targets:** Cloudflare Pages (static `apps/web/dist`) + Cloudflare Workers (webhooks, Ed25519 issuer, future AI chat proxy) + Cloudflare D1 (SQLite).
