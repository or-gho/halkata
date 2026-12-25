# Audit Packet: b-12
Generated: deterministic build-audit-packet.py

## VCS Status
VCS: jj

### status --short
```text
Working copy changes:
M .agent/plan/INDEX.md
A .agent/plan/b-12-audit-packet.md
A .agent/plan/b-12-audit.md
A .agent/plan/b-12-goldfish.md
A .agent/plan/b-12-scout.md
A .agent/plan/b-12-spec.md
A .agent/skill/web-licensing-verify/SKILL.md
A apps/web/index.html
A apps/web/migrations/0001_web_licensing.sql
A apps/web/package-lock.json
A apps/web/package.json
A apps/web/playwright.config.ts
A apps/web/public/screenshots/desktop-home.png
A apps/web/public/screenshots/mobile-home.png
A apps/web/src/App.tsx
A apps/web/src/config.ts
A apps/web/src/i18n.ts
A apps/web/src/main.tsx
A apps/web/src/pages.tsx
A apps/web/tests/web.spec.ts
A apps/web/tests/worker-licensing.test.ts
A apps/web/tsconfig.json
A apps/web/vite.config.ts
A apps/web/worker/auth.ts
A apps/web/worker/index.ts
A apps/web/worker/pure.ts
A apps/web/worker/store.ts
A apps/web/worker/types.ts
A apps/web/wrangler.toml
Working copy  (@) : vsmzlxur 2e826d34 (no description set)
Parent commit (@-): punpyulz 1f1ab932 main main@origin | feat(b-11): UX/receipts redesign, dashboard & supplier credit allocations + swarm role doc
```

### diff --stat
```text
.agent/plan/INDEX.md                         |    1 +
.agent/plan/b-12-audit-packet.md             | 5140 +++++++++++++++++++++
.agent/plan/b-12-audit.md                    |   24 +
.agent/plan/b-12-goldfish.md                 |   24 +
.agent/plan/b-12-scout.md                    |   35 +
.agent/plan/b-12-spec.md                     |  290 +
.agent/skill/web-licensing-verify/SKILL.md   |   31 +
apps/web/index.html                          |   12 +
apps/web/migrations/0001_web_licensing.sql   |  126 +
apps/web/package-lock.json                   | 6712 ++++++++++++++++++++++++++++
apps/web/package.json                        |   38 +
apps/web/playwright.config.ts                |   27 +
apps/web/public/screenshots/desktop-home.png | (binary) +27414 bytes
apps/web/public/screenshots/mobile-home.png  | (binary) +24076 bytes
apps/web/src/App.tsx                         |  235 +
apps/web/src/config.ts                       |   41 +
apps/web/src/i18n.ts                         |  133 +
apps/web/src/main.tsx                        |   15 +
apps/web/src/pages.tsx                       |  358 +
apps/web/tests/web.spec.ts                   |   74 +
apps/web/tests/worker-licensing.test.ts      |  809 +++
apps/web/tsconfig.json                       |   14 +
apps/web/vite.config.ts                      |   15 +
apps/web/worker/auth.ts                      |  315 +
apps/web/worker/index.ts                     |  277 +
apps/web/worker/pure.ts                      |  261 +
apps/web/worker/store.ts                     |  952 +++
apps/web/worker/types.ts                     |   69 +
apps/web/wrangler.toml                       |   21 +
29 files changed, 16049 insertions(+), 0 deletions(-)
```

### recent log
```text
vsmzlxur 135854002+or-gho@users.noreply.github.com 2026-12-25 10:59:23 2e826d34
(no description set)
punpyulz 135854002+or-gho@users.noreply.github.com 2026-12-25 08:54:54 main main@origin 1f1ab932
feat(b-11): UX/receipts redesign, dashboard & supplier credit allocations + swarm role doc
lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:30:02 46c21e9f
(no description set)
lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
(no description set)
```

### diff
````text
Modified regular file .agent/plan/INDEX.md:
   1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
   2    2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | DONE | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; Audit R1 NEEDS FIXES (B1-B5) → muse-ember fix; Audit R2 NEEDS FIXES (B5, B6) → muse-ember fix (ses_d5497b00fffenFv12TMZDNu032 preserved); cross-model Audit R3 PASS (tokenrouter/deepseek, blocking 0, hygiene H1-H5); lint-spec PASS; just check exit 0; cargo 81 passed; in-packet T5 b09+b10 48 passed; DONE set by orchestrator |
        3: | b-12 | `apps/web` Marketing, Download Hub, Licensing & Legal Site: Cloudflare Pages (Vite+React 19+TS+Astryx `theme-stone` only) + Workers + D1, 5 routes (`/`, `/download`, `/pricing`, `/support`, `/legal/*`), Google OAuth (`google_sub`+`email`) + mandatory `phone` + `purchase_id` relink + `checkout_intents`, `max_devices=2`, Razorpay/UPI HMAC webhook (`19900`/`195000` paise), Ed25519 `URL_SAFE_NO_PAD` 14d lease issuer matching `b-10`, `/legal/privacy` `drive.appdata` | READY | .agent/plan/b-12-spec.md | .agent/plan/b-12-goldfish.md | Goldfish R4 PASS (blocking: 0); @mimansa §5 factored (T1–T8 + TN; T4/T5 pure slices for bruse, rest for cally); awaiting lint-spec PASS & human approve |
   3    4: | b-11 | UX/Receipts Redesign + Dashboard & Wholesale Credit Bookkeeping: remove Off/Manual round-off, single /account page, 4 SVG icons >=44px, Dashboard/Feedback/Help nav, desktop full-width Insights/Khata, Taxable+CGST+SGST=Total receipt breakup (hidden w/o GSTIN), thermal receipt logo+UPI QR on UPI & Credit-Khata, migration 0011 (credit_days, due_date, append-only supplier_payment_allocations + cross-supplier trigger), FIFO preview + bill-wise adjust, supplier payment voucher + WhatsApp share | DONE | .agent/plan/b-11-spec.md | .agent/plan/b-11-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored; lint-spec PASS; cargo 103 passed; Playwright b11+b09 50 passed (mobile+desktop); pi gpt-6-luna Audit R1 PASS (blocking 0, hygiene H1); DONE set by orchestrator |
   4    5: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   5    6: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
    ...
Added regular file .agent/plan/b-12-audit-packet.md:
        1: # Audit Packet: b-12
        2: Generated: deterministic build-audit-packet.py
        3: 
        4: ## VCS Status
        5: VCS: jj
        6: 
        7: ### status --short
        8: ```text
        9: Working copy changes:
       10: M .agent/plan/INDEX.md
       11: A .agent/plan/b-12-goldfish.md
       12: A .agent/plan/b-12-scout.md
       13: A .agent/plan/b-12-spec.md
       14: A .agent/skill/web-licensing-verify/SKILL.md
       15: A apps/web/index.html
       16: A apps/web/migrations/0001_web_licensing.sql
       17: A apps/web/package-lock.json
       18: A apps/web/package.json
       19: A apps/web/playwright.config.ts
       20: A apps/web/public/screenshots/desktop-home.png
       21: A apps/web/public/screenshots/mobile-home.png
       22: A apps/web/src/App.tsx
       23: A apps/web/src/config.ts
       24: A apps/web/src/i18n.ts
       25: A apps/web/src/main.tsx
       26: A apps/web/src/pages.tsx
       27: A apps/web/tests/web.spec.ts
       28: A apps/web/tests/worker-licensing.test.ts
       29: A apps/web/tsconfig.json
       30: A apps/web/vite.config.ts
       31: A apps/web/worker/auth.ts
       32: A apps/web/worker/index.ts
       33: A apps/web/worker/pure.ts
       34: A apps/web/worker/store.ts
       35: A apps/web/worker/types.ts
       36: A apps/web/wrangler.toml
       37: Working copy  (@) : vsmzlxur 40df7a5b (no description set)
       38: Parent commit (@-): punpyulz 1f1ab932 main main@origin | feat(b-11): UX/receipts redesign, dashboard & supplier credit allocations + swarm role doc
       39: ```
       40: 
       41: ### diff --stat
       42: ```text
       43: .agent/plan/INDEX.md                         |    1 +
       44: .agent/plan/b-12-goldfish.md                 |   24 +
       45: .agent/plan/b-12-scout.md                    |   35 +
       46: .agent/plan/b-12-spec.md                     |  290 +
       47: .agent/skill/web-licensing-verify/SKILL.md   |   31 +
       48: apps/web/index.html                          |   12 +
       49: apps/web/migrations/0001_web_licensing.sql   |  126 +
       50: apps/web/package-lock.json                   | 6712 ++++++++++++++++++++++++++++
       51: apps/web/package.json                        |   38 +
       52: apps/web/playwright.config.ts                |   27 +
       53: apps/web/public/screenshots/desktop-home.png | (binary) +27414 bytes
       54: apps/web/public/screenshots/mobile-home.png  | (binary) +24076 bytes
       55: apps/web/src/App.tsx                         |  235 +
       56: apps/web/src/config.ts                       |   41 +
       57: apps/web/src/i18n.ts                         |  133 +
       58: apps/web/src/main.tsx                        |   15 +
       59: apps/web/src/pages.tsx                       |  358 +
       60: apps/web/tests/web.spec.ts                   |   74 +
       61: apps/web/tests/worker-licensing.test.ts      |  511 ++
       62: apps/web/tsconfig.json                       |   14 +
       63: apps/web/vite.config.ts                      |   15 +
       64: apps/web/worker/auth.ts                      |  315 +
       65: apps/web/worker/index.ts                     |  277 +
       66: apps/web/worker/pure.ts                      |  261 +
       67: apps/web/worker/store.ts                     |  947 +++
       68: apps/web/worker/types.ts                     |   69 +
       69: apps/web/wrangler.toml                       |   21 +
       70: 27 files changed, 10582 insertions(+), 0 deletions(-)
       71: ```
       72: 
       73: ### recent log
       74: ```text
       75: vsmzlxur 135854002+or-gho@users.noreply.github.com 2026-12-25 10:56:22 40df7a5b
       76: (no description set)
       77: punpyulz 135854002+or-gho@users.noreply.github.com 2026-12-25 08:54:54 main main@origin 1f1ab932
       78: feat(b-11): UX/receipts redesign, dashboard & supplier credit allocations + swarm role doc
       79: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:30:02 46c21e9f
       80: (no description set)
       81: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
       82: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
       83: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
       84: (no description set)
       85: ```
       86: 
       87: ### diff
       88: ```text
       89: Modified regular file .agent/plan/INDEX.md:
       90:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
       91:    2    2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | DONE | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; Audit R1 NEEDS FIXES (B1-B5) → muse-ember fix; Audit R2 NEEDS FIXES (B5, B6) → muse-ember fix (ses_d5497b00fffenFv12TMZDNu032 preserved); cross-model Audit R3 PASS (tokenrouter/deepseek, blocking 0, hygiene H1-H5); lint-spec PASS; just check exit 0; cargo 81 passed; in-packet T5 b09+b10 48 passed; DONE set by orchestrator |
       92:         3: | b-12 | `apps/web` Marketing, Download Hub, Licensing & Legal Site: Cloudflare Pages (Vite+React 19+TS+Astryx `theme-stone` only) + Workers + D1, 5 routes (`/`, `/download`, `/pricing`, `/support`, `/legal/*`), Google OAuth (`google_sub`+`email`) + mandatory `phone` + `purchase_id` relink + `checkout_intents`, `max_devices=2`, Razorpay/UPI HMAC webhook (`19900`/`195000` paise), Ed25519 `URL_SAFE_NO_PAD` 14d lease issuer matching `b-10`, `/legal/privacy` `drive.appdata` | READY | .agent/plan/b-12-spec.md | .agent/plan/b-12-goldfish.md | Goldfish R4 PASS (blocking: 0); @mimansa §5 factored (T1–T8 + TN; T4/T5 pure slices for bruse, rest for cally); awaiting lint-spec PASS & human approve |
       93:    3    4: | b-11 | UX/Receipts Redesign + Dashboard & Wholesale Credit Bookkeeping: remove Off/Manual round-off, single /account page, 4 SVG icons >=44px, Dashboard/Feedback/Help nav, desktop full-width Insights/Khata, Taxable+CGST+SGST=Total receipt breakup (hidden w/o GSTIN), thermal receipt logo+UPI QR on UPI & Credit-Khata, migration 0011 (credit_days, due_date, append-only supplier_payment_allocations + cross-supplier trigger), FIFO preview + bill-wise adjust, supplier payment voucher + WhatsApp share | DONE | .agent/plan/b-11-spec.md | .agent/plan/b-11-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored; lint-spec PASS; cargo 103 passed; Playwright b11+b09 50 passed (mobile+desktop); pi gpt-6-luna Audit R1 PASS (blocking 0, hygiene H1); DONE set by orchestrator |
       94:    4    5: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
       95:    5    6: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
       96:     ...
       97: Added regular file .agent/plan/b-12-goldfish.md:
       98:         1: # Goldfish Audit: b-12
       99:         2: Verdict: PASS
      100:         3: Static Linter: PENDING (factoring §5 via @mimansa next)
      101:         4: Round: 4
      102:         5: 
      103:         6: ## Blocking Defects (Must Fix Before Worker)
      104:         7: - None
      105:         8: 
      106:         9: ## History (R1–R4)
      107:        10: - R1 (`REVISE`): B1–B6 + N1–N2 raised (checkout binding, 7 bounds, SQLite constraints/triggers, D1 concurrency, `lib.rs` `URL_SAFE_NO_PAD` + `14d` lease parity, relink rate limit + HMAC hex, `no-store` + CORS).
      108:        11: - R2 (`REVISE`): B2–B6 & N1–N2 resolved; R2-1 (`UNIQUE(provider_payment_id, status)`), R2-2 (`checkout_intents` + paid-only `shops` upsert), R2-3 (`now_sec + 1 < subscription_expires_sec` + explicit CHECKs).
      109:        12: - R3 (`REVISE`): R2-1..R2-3 resolved; R3-1 (nullable `payment_events.shop_id` + `intent_id` FK + `'captured'` conflict resolution).
      110:        13: - R4 (`PASS`): R3-1 RESOLVED; New Blocking Defects: None.
      111:        14: 
      112:        15: ## Numeric Proof Check
      113:        16: - `12 * 19900 = 238800` (PASS)
      114:        17: - `238800 - 195000 = 43800` savings (PASS)
      115:        18: - `43800 / 238800 ≈ 18.34%` off (PASS)
      116:        19: - `lease_expires_at - issued_at <= 14 * 86400` (PASS)
      117:        20: 
      118:        21: ## Seam & Proof Readiness
      119:        22: - Locked Interfaces Verified Against Scout: YES
      120:        23: - Counterexamples & Failure Absences Complete: YES
      121:        24: - Isolated Write Paths & Seam Reassembly Sound: YES (verified by @mimansa §5 + lint-spec.py)
      122: Added regular file .agent/plan/b-12-scout.md:
      123:         1: # Stage-0 Scout Digest: b-12 (`apps/web`)
      124:         2: 
      125:         3: ## Repo & Toolchain Snapshot
      126:         4: - **VCS:** `.jj` primary (`punpyulz 1f1ab932 main | feat(b-11)...`), `.git` co-located. Working copy clean.
      127:         5: - **Monorepo Layout:** `apps/` contains only `apps/pos` (`apps/web` does not exist yet). No root `package.json`.
      128:         6: - **Runtime Tools:** Node `v22.23.4`, npm `12.2.2`, Python `3.12.3`, `just` (`/home/m/.nix-profile/bin/just`).
      129:         7: - **Cloudflare CLI:** `wrangler` is **MISSING** (not on PATH; install as devDep in `apps/web` for Worker/D1 local tests).
      130:         8: - **Spec Linter:** `python3 ~/.agents/scripts/lint-spec.py --self-test` → `13/13 fixtures matched`.
      131:         9: - **Test-Hygiene Linter:** repo-wide linter none configured; `apps/pos` includes `oxlint@^1.97.0` + `typescript@^7.0.2`.
      132:        10: - **Property Runner:** `fast-check@^4.11.0` present in `apps/pos` only; not yet in `apps/web`.
      133:        11: - **justfile:** `/home/m/hal-khata/justfile` pins `app_dir := "apps/pos"` (recipes: `install`, `dev-web`, `dev-desktop`, `dev-android`, `check`, `test-e2e`, `verify`, `build-apk`). No `web-*` or `lint-spec` recipes yet.
      134:        12: 
      135:        13: ## Upstream `apps/pos` Stack & Design Tokens
      136:        14: - **Frontend (`apps/pos/package.json`):** React `^19.3.1`, React DOM `^19.3.1`, Vite `^8.4.2`, TypeScript `^7.0.2`, `@vitejs/plugin-react@^6.3.1`, `@stylexjs/stylex@^0.19.2`, `@playwright/test@^1.66.0`.
      137:        15: - **Astryx UI:** `@astryxdesign/core@^0.7.22`, `@astryxdesign/cli@^0.7.22`, `@astryxdesign/theme-stone@^0.7.22`, `@astryxdesign/theme-y2k@^0.7.22`.
      138:        16: - **Theme Open Decision:** `apps/web` spec must lock `@astryxdesign/theme-neutral` (clean marketing/docs look) vs reusing `apps/pos`'s `@astryxdesign/theme-stone` + `@astryxdesign/theme-y2k` (brand consistency).
      139:        17: - **Reusable Astryx Blocks (per user req):** `centered-hero`, `gallery-hero`, `ai-chat-landing`, `documentation`, `RadioListPricingTier`, `LayoutFooterActions`.
      140:        18: 
      141:        19: ## Upstream `b-10` Licensing Wire Contract (Read-Only Reference)
      142:        20: - **Public Key:** `apps/pos/src-tauri/src/lib.rs:27-30` defines `pub const LICENSE_PUBLIC_KEY: [u8; 32]` (must remain unchanged; `apps/web` Workers issuer signs with the matching private key stored only in Cloudflare Worker secret).
      143:        21: - **Token Format:** `lib.rs:1254-1275` splits `key_text` on last `.` (`<payload_b64>.<sig_b64>`). Payload JSON carries `{issued_at, expires_at, plan}` (`apps/pos/src/services/posApi.ts:32`).
      144:        22: - **Consumer Seam:** `apps/pos/src/services/posApi.ts:448-451` exposes `licenseCheck()`, `licenseVerify(key)`, `licenseLease(input)`, `licenseRefresh(key)`.
      145:        23: - **Anti-Steering Rule:** `b-10` spec D6 forbids prices, payment URLs, and checkout CTAs inside `apps/pos`; `apps/web` owns all pricing, payment, license issuance, and OAuth/relink flows.
      146:        24: - **Google Drive Scope:** `apps/pos` uses `drive.appdata` for backup only; `/legal/privacy` on `apps/web` must explicitly disclose `drive.appdata`.
      147:        25: 
      148:        26: ## Existing Local Verify Skills (`.agent/skill/`)
      149:        27: - `billing-numbering-verify`, `customer-settings-verify`, `khata-supplier-verify`, `licensing-verify`, `pos-ui-astryx`, `supplier-credit-verify`.
      150:        28: - None cover Cloudflare Workers / D1 / Razorpay webhooks / `purchase_id` relink / `max_devices = 2` → create `.agent/skill/web-licensing-verify/SKILL.md`.
      151:        29: 
      152:        30: ## Product / Asset Inputs
      153:        31: - **Product Name:** `Hal-Khata`
      154:        32: - **Repository / Releases:** `https://github.com/or-gho/halkata` (Android APK + Windows installer links).
      155:        33: - **Routes Required:** `/`, `/download`, `/pricing`, `/support`, `/legal/*` (`/legal/privacy`, `/legal/terms`, `/legal/refund`).
      156:        34: - **Screenshots:** Reuse/capture real `390x844` mobile and `1280x800` desktop screenshots from `apps/pos` Playwright.
      157:        35: - **Deployment Targets:** Cloudflare Pages (static `apps/web/dist`) + Cloudflare Workers (webhooks, Ed25519 issuer, future AI chat proxy) + Cloudflare D1 (SQLite).
      158: Added regular file .agent/plan/b-12-spec.md:
      159:         1: ---
      160:         2: batch_id: "b-12"
      161:         3: status: "READY"
      162:         4: rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
      163:         5: scout_digest: ".agent/plan/b-12-scout.md"
      164:         6: referenced_skills: [".agent/skill/web-licensing-verify/SKILL.md"]
      165:         7: verify_triage: "triggered:.agent/skill/web-licensing-verify/SKILL.md"
      166:         8: term_bindings:
      167:         9:   lock: "freezing §3 public interfaces, D1 schema, and API contracts before Worker/UI coding; not OS/file locks"
      168:        10:   sync: "wire-format parity between apps/web Worker Ed25519 issuer and apps/pos/src-tauri/src/lib.rs LICENSE_PUBLIC_KEY verifier (URL_SAFE_NO_PAD, 14-day lease clamp); not background sync"
      169:        11:   atomic: "one D1.batch() transaction / conditional SQL statement with triggers covering payment+license+audit or device slot checks; partial state never visible"
      170:        12:   cache: "static CDN caching on Cloudflare Pages assets only; ALL /v1/** responses (including 4xx/5xx/501) set Cache-Control: no-store"
      171:        13:   timeout: "no automatic infinite polling; Worker/test verification enforces 300s cap and halts with VERIFIER_TIMEOUT"
      172:        14:   retry: "Razorpay webhooks may redeliver the same event_id (idempotent no-op); UI never auto-retries payment capture"
      173:        15:   valid: "input passes §4 bounds, lowercase-hex HMAC-SHA256, full Google OIDC JWT checks, Ed25519 URL_SAFE_NO_PAD verification, and E.164 phone normalization; never informal approval"
      174:        16: assumptions:
      175:        17:   - "Node v22.23.4 + npm 12.2.2 available; wrangler is MISSING globally | check/fallback: install wrangler + vitest as devDependencies in apps/web before T2/T3; halt BLOCKED if registry unreachable"
      176:        18:   - "apps/pos/src-tauri/src/lib.rs:24-30,1126-1163 pins LICENSE_PUBLIC_KEY, URL_SAFE_NO_PAD, MAX_LICENSE_KEY_LEN=1024, and LICENSE_GRACE_DAYS=14; matching private key lives ONLY in Worker secret LICENSE_PRIVATE_KEY | check/fallback: test suite uses ephemeral Ed25519 keypair; never commit private key"
      177:        19:   - "Razorpay test-mode webhook secret supplied via Worker secret RAZORPAY_WEBHOOK_SECRET | check/fallback: missing secret fails closed with 500 CONFIG_ERROR on webhook handler"
      178:        20:   - "Google OAuth Client ID supplied via env VITE_GOOGLE_CLIENT_ID / Worker GOOGLE_CLIENT_ID | check/fallback: custom domain required before Google OAuth verification & Play Store launch; free subdomain used for staging"
      179:        21:   - "Astryx UI v0.7.22 theme locked to @astryxdesign/theme-stone ONLY (drop theme-neutral and theme-y2k) | check/fallback: npm run build + astryx doctor verifies theme-stone only"
      180:        22:   - "Support contact literals (SUPPORT_EMAIL, WHATSAPP_NUMBER) and Razorpay plan/account IDs sourced from single config/env file (placeholder/test values in v1) | check/fallback: swap via env/config without code edits before production launch"
      181:        23: tasks:
      182:        24:   - id: T1_interface_lock
      183:        25:     mode: shared
      184:        26:     priority: primary
      185:        27:     depends_on: []
      186:        28:     allowed_paths: []
      187:        29:     forbidden_paths: ["apps/pos/**"]
      188:        30:     verify: "grep -q \"LICENSE_GRACE_DAYS: i64 = 14\" apps/pos/src-tauri/src/lib.rs && grep -q \"URL_SAFE_NO_PAD\" apps/pos/src-tauri/src/lib.rs"
      189:        31:   - id: T2_scaffold_web
      190:        32:     mode: isolated
      191:        33:     priority: primary
      192:        34:     depends_on: [T1_interface_lock]
      193:        35:     allowed_paths: ["apps/web/package.json", "apps/web/package-lock.json", "apps/web/vite.config.ts", "apps/web/tsconfig.json", "apps/web/wrangler.toml", "apps/web/index.html"]
      194:        36:     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
      195:        37:     verify: "bash -c 'cd apps/web && npm ls @astryxdesign/theme-stone && npx tsc --noEmit'"
      196:        38:   - id: T3_d1_schema
      197:        39:     mode: isolated
      198:        40:     priority: primary
      199:        41:     depends_on: [T1_interface_lock]
      200:        42:     allowed_paths: ["apps/web/migrations/0001_web_licensing.sql"]
      201:        43:     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/tests/**"]
      202:        44:     verify: "bash -c 'grep -q \"idx_licenses_one_active\" apps/web/migrations/0001_web_licensing.sql && grep -q \"trg_devices_max2_insert\" apps/web/migrations/0001_web_licensing.sql && grep -q \"UNIQUE(provider_payment_id, status)\" apps/web/migrations/0001_web_licensing.sql && grep -q \"checkout_intents\" apps/web/migrations/0001_web_licensing.sql'"
      203:        45:   - id: T4_pure_licensing
      204:        46:     mode: isolated
      205:        47:     priority: primary
      206:        48:     depends_on: [T1_interface_lock, T2_scaffold_web]
      207:        49:     allowed_paths: ["apps/web/worker/pure.ts", "apps/web/worker/types.ts"]
      208:        50:     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/migrations/**", "apps/web/worker/index.ts", "apps/web/tests/**"]
      209:        51:     verify: "bash -c 'cd apps/web && npx tsc --noEmit'"
      210:        52:   - id: T5_pure_ui_config_and_pages
      211:        53:     mode: isolated
      212:        54:     priority: primary
      213:        55:     depends_on: [T1_interface_lock, T2_scaffold_web]
      214:        56:     allowed_paths: ["apps/web/src/config.ts", "apps/web/src/i18n.ts", "apps/web/src/pages.tsx"]
      215:        57:     forbidden_paths: ["apps/pos/**", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
      216:        58:     verify: "bash -c 'cd apps/web && npx tsc --noEmit'"
      217:        59:   - id: T6_app_shell_and_assets
      218:        60:     mode: isolated
      219:        61:     priority: primary
      220:        62:     depends_on: [T2_scaffold_web, T5_pure_ui_config_and_pages]
      221:        63:     allowed_paths: ["apps/web/src/main.tsx", "apps/web/src/App.tsx", "apps/web/public/screenshots/**"]
      222:        64:     forbidden_paths: ["apps/pos/**", "apps/web/src/config.ts", "apps/web/src/i18n.ts", "apps/web/src/pages.tsx", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
      223:        65:     verify: "bash -c 'cd apps/web && npm run build && npx astryx doctor --built dist'"
      224:        66:   - id: T7_worker_api
      225:        67:     mode: isolated
      226:        68:     priority: primary
      227:        69:     depends_on: [T1_interface_lock, T2_scaffold_web, T3_d1_schema, T4_pure_licensing]
      228:        70:     allowed_paths: ["apps/web/worker/index.ts", "apps/web/worker/auth.ts", "apps/web/worker/store.ts"]
      229:        71:     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/pure.ts", "apps/web/worker/types.ts", "apps/web/migrations/**", "apps/web/tests/**"]
      230:        72:     verify: "bash -c 'cd apps/web && npx tsc --noEmit'"
      231:        73:   - id: T8_tests_worker_and_e2e
      232:        74:     mode: isolated
      233:        75:     priority: primary
      234:        76:     depends_on: [T3_d1_schema, T4_pure_licensing, T5_pure_ui_config_and_pages, T6_app_shell_and_assets, T7_worker_api]
      235:        77:     allowed_paths: ["apps/web/tests/worker-licensing.test.ts", "apps/web/tests/web.spec.ts", "apps/web/playwright.config.ts"]
      236:        78:     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/migrations/**"]
      237:        79:     verify: "bash -c 'cd apps/web && npx vitest run tests/worker-licensing.test.ts && npx tsc --noEmit && npx playwright test tests/web.spec.ts'"
      238:        80:   - id: TN_integration_seam
      239:        81:     mode: shared
      240:        82:     priority: primary
      241:        83:     depends_on: [T1_interface_lock, T2_scaffold_web, T3_d1_schema, T4_pure_licensing, T5_pure_ui_config_and_pages, T6_app_shell_and_assets, T7_worker_api, T8_tests_worker_and_e2e]
      242:        84:     allowed_paths: []
      243:        85:     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
      244:        86:     verify: "bash -c 'cd apps/web && npx tsc --noEmit && npm run build && npx astryx doctor --built dist && npx vitest run tests/worker-licensing.test.ts && npx playwright test tests/web.spec.ts && ! grep -rqE \"LICENSE_PRIVATE_KEY|RAZORPAY_WEBHOOK_SECRET\" dist && grep -q \"theme-stone\" package.json && ! grep -qE \"theme-neutral|theme-y2k\" package.json'"
      245:        87: ---
      246:        88: 
      247:        89: ## 1. Context, Scope Fence & Fragility
      248:        90: 
      249:        91: **Target Module:** New monorepo package `apps/web` — static frontend deployed on **Cloudflare Pages** (Vite + React 19 + TypeScript + Meta Astryx UI + StyleX) plus **Cloudflare Workers** backend API (checkout init, Razorpay/UPI webhooks, Google OAuth verification, `purchase_id` relink, Ed25519 license issuer, future AI chat proxy) backed by **Cloudflare D1** (SQLite).
      250:        92: 
      251:        93: **Allowed Dependencies:**
      252:        94: - Frontend: `react@^19`, `react-dom@^19`, `vite@^8`, `typescript@^7`, `@stylexjs/stylex@^0.19`, `@astryxdesign/core@^0.7.22`, `@astryxdesign/cli@^0.7.22`, **`@astryxdesign/theme-stone@^0.7.22` ONLY** (no `@astryxdesign/theme-neutral`, no `@astryxdesign/theme-y2k`). Reuses Astryx blocks: `centered-hero`, `gallery-hero`, `ai-chat-landing`, `documentation`, `RadioListPricingTier`, `LayoutFooterActions`.
      253:        95: - Worker & Testing: `wrangler` (devDep), `vitest` (devDep), `@playwright/test`, `oxlint`, Web Crypto API (`Ed25519`, `HMAC-SHA256`, `RS256` JWKS verification — zero Node-only crypto assumptions).
      254:        96: - Upstream Read-Only Reference: `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163` (`LICENSE_PUBLIC_KEY`, `LICENSE_GRACE_DAYS=14`, `MAX_LICENSE_KEY_LEN=1024`, `URL_SAFE_NO_PAD`), `apps/pos/src/services/posApi.ts:32` (`LicenseKey`), `apps/pos/tests/*` screenshots (`390x844` mobile + `1280x800` desktop).
      255:        97: 
      256:        98: **Forbidden Scope (Hard Fence):**
      257:        99: - ❌ NO changes to `apps/pos/**` (zero edits to Rust verifier, `LICENSE_PUBLIC_KEY`, migrations, or APK UI).
      258:       100: - ❌ NO prices, payment URLs, or checkout CTAs pushed back into `apps/pos` (`b-10` anti-steering contract).
      259:       101: - ❌ NO production Ed25519 private key, Razorpay live secret, or OAuth client secret committed to git or bundled into `apps/web/dist`.
      260:       102: - ❌ NO non-English UI strings in v1 (keep copy behind an i18n-ready key map for future Hindi/Bengali).
      261:       103: - ❌ NO unauthenticated license issuance, NO relink by email alone, NO bypassing `max_devices = 2`.
      262:       104: - ❌ NO live AI chat backend implementation in v1 (`/support` uses `ai-chat-landing` placeholder + WhatsApp/email links; Worker route returns `501 FEATURE_COMING_SOON`).
      263:       105: 
      264:       106: **Part–Whole Fragility:**
      265:       107: - **Ed25519 Issuer & `b-10` Wire Parity (invalidate):** if encoding (`URL_SAFE_NO_PAD`), payload shape, or `14`-day lease window diverges from `apps/pos/src-tauri/src/lib.rs:1126-1163`, purchased licenses fail inside the APK — highest priority.
      266:       108: - **Checkout-to-Webhook Binding, HMAC & Idempotency (invalidate):** missing/weak HMAC or unbound webhook allows forged/orphaned licenses; non-idempotent inserts double-issue.
      267:       109: - **Auth, `purchase_id` Relink, Rate Limit & `max_devices = 2` (invalidate):** broken relink locks shops out or allows takeover; missing rate limit enables brute-force; broken device limit allows unbounded sharing.
      268:       110: - **Marketing/Legal Pages (degradable):** copy or screenshot glitches do not compromise licensing security, except `/legal/privacy` missing `drive.appdata` blocks Google OAuth verification.
      269:       111: 
      270:       112: **Resolved Product Decisions (locked verbatim):**
      271:       113: 1. **Astryx Theme:** **`@astryxdesign/theme-stone` ONLY** (drop `@astryxdesign/theme-neutral` and `@astryxdesign/theme-y2k` from `apps/web`).
      272:       114: 2. **Support Contact Literals:** v1 config placeholders sourced from a single constants/env file (`SUPPORT_EMAIL = "support@halkhata.example"`, `WHATSAPP_NUMBER = "0000000000"` → `https://wa.me/0000000000`) so real values swap in without code changes.
      273:       115: 3. **Plan Catalog & Pricing (INR integer paise; Razorpay plan/account IDs from Worker env vars, test/mock IDs in v1):**
      274:       116:    - `monthly`: `19900` paise (`₹199` / month, 30-day subscription term)
      275:       117:    - `yearly`: `195000` paise (`₹1,950` / year, 365-day subscription term) — discounted/recommended plan (`12 × 19900 = 238800`, saving `43800` paise / `₹438`, `~18.34%` off).
      276:       118: 4. **Repo Slug Confirmation:** `https://github.com/or-gho/halkata` (Releases host Android APK + Windows installer).
      277:       119: 
      278:       120: ## 2. Locked Decisions & Proof Contract
      279:       121: 
      280:       122: | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
      281:       123: |----|----------------------|-----------------|----------------------------|-------------|
      282:       124: | D1 | 5-route static SPA on Cloudflare Pages: `/`, `/download`, `/pricing`, `/support`, `/legal/*` (`/legal/privacy`, `/legal/terms`, `/legal/refund`); English-only v1 copy via i18n-ready key map | Navigating to all 7 paths renders HTTP 200 with zero console errors at `390x844` and `1280x800` | Any route 404s or renders blank; hardcoded non-English copy in v1 | Playwright `tests/web.spec.ts` D1 |
      283:       125: | D2 | Primary CTAs on `/` and `/download`: direct Android APK download + Windows desktop installer from `https://github.com/or-gho/halkata` Releases (public, unauthenticated); secondary CTA: WhatsApp `wa.me/...` link; Play Store badge marked `Coming soon` | Download links point to `github.com/or-gho/halkata/releases` (no auth required); WhatsApp link uses `https://wa.me/` | Broken/placeholder `#` download link; login wall on public APK/Windows download; fake Play Store URL | Playwright `tests/web.spec.ts` D2 |
      284:       126: | D3 | Real screenshots (`390x844` mobile & `1280x800` desktop) captured from `apps/pos` Playwright are bundled under `apps/web/public/screenshots/` and rendered in Astryx hero/gallery blocks | Gallery `<img>` tags load with `naturalWidth > 0` on both viewports | Broken image path or stock placeholder SVG used as app screenshot | Playwright `tests/web.spec.ts` D3 |
      285:       127: | D4 | Google OIDC ID token (`google_sub` + `email`) is always the primary verifier for **license token retrieval** (`GET /v1/me`), checkout init, device management, and relink (NOT public GitHub Releases downloads in D2). Worker verifies RS256 signature via Google JWKS (Web Crypto) plus `iss` in `{https://accounts.google.com, accounts.google.com}`, `aud === GOOGLE_CLIENT_ID`, `exp > now`, and `email_verified === true`. Any failure returns `401 UNAUTHENTICATED` | Valid Google ID token resolves matching `shop_id` and returns owned license token + active devices | Expired JWT, wrong `aud`/`iss`, `email_verified=false`, or invalid RS256 sig returns shop data | Vitest `tests/worker-licensing.test.ts` D4 |
      286:       128: | D5 | Shop identity stores mandatory canonical E.164 `phone` (`normalizePhone`: 10-digit Indian mobile prefixed `+91`, rejects invalid), UUID `shop_id`, and unique `purchase_id`. Relinking a new Google account onto an existing `shop_id` via `POST /v1/account/relink` requires verified **new** Google ID token + valid `purchase_id` + matching canonical `phone`, rate-limited to **5 attempts/hour** per `purchase_id` and per IP (`429 RATE_LIMITED`). `new_google_sub === old_google_sub` returns `200` idempotent no-op (no audit row). Valid relink atomically (`D1.batch()`) updates `(google_sub, email)` and inserts `relink_audit`; unlinked `old_google_sub` subsequently gets `404 SHOP_NOT_FOUND` on `GET /v1/me` | Valid `purchase_id` + matching `phone` + new Google token updates `shop_id` atomically + writes `relink_audit`; old `google_sub` gets `404 SHOP_NOT_FOUND`; 6th attempt in 1h returns `429 RATE_LIMITED` | Wrong `phone`, unknown `purchase_id`, unverified email, or `>5` attempts/h succeeds or leaks shop info; duplicate `new_google_sub` bound to another shop overwrites it (`409 ACCOUNT_ALREADY_BOUND`) | Vitest `tests/worker-licensing.test.ts` D5 |
      287:       129: | D6 | Enforce `max_devices = 2` via active `device_id` rows per `shop_id` in **both** Worker atomic SQL (`D1.batch()` conditional write) and SQLite `BEFORE INSERT` / `BEFORE UPDATE` triggers aborting when active count `>= 2`. Re-registering an already-`'active'` `device_id` is idempotent. Re-activating a `'revoked'` `device_id` checks the 2-slot cap atomically (cannot bypass it). 3rd distinct active `device_id` fails closed with `403 DEVICE_LIMIT_EXCEEDED`. Deactivating an active device frees its slot atomically | `dev-1`, `dev-2` activate OK; `dev-1` re-activate OK; `dev-3` returns `403 DEVICE_LIMIT_EXCEEDED` (active count=2); deactivate `dev-1`, then `dev-3` OK; re-activating revoked `dev-1` while `dev-2`,`dev-3` active returns `403 DEVICE_LIMIT_EXCEEDED` | Direct SQL or concurrent activation inserts 3rd active row; re-activating revoked device bypasses cap | Vitest `tests/worker-licensing.test.ts` D6 |
      288:       130: | D7 | Checkout-to-webhook binding & Razorpay/UPI state machine: authenticated `POST /v1/checkout/init` writes **ONLY** to `checkout_intents` (never creating an unpaid `shops` row, preventing phone-squatting DoS). It rejects with `409 ACCOUNT_ALREADY_BOUND` if `phone` is already in paid `shops` under a different `google_sub`, or `403 PHONE_MISMATCH` if renewing an existing `shops` row with a different `phone`. It returns a Razorpay order bound with `notes: { shop_id, purchase_id, plan }`. Webhook `POST /v1/webhooks/razorpay` streams raw body enforcing `max_webhook_body_bytes = 65536` (`413 PAYLOAD_TOO_LARGE` pre-parse), decodes lowercase-hex `X-Razorpay-Signature` to raw bytes, verifies HMAC-SHA256 via fixed-length constant-time compare over raw bytes **before** JSON parsing (`401 INVALID_SIGNATURE` on mismatch), and deduplicates by `event_id` PK and `UNIQUE(provider_payment_id, status)` in `D1.batch()`. Status branch: `'captured'` → marks `checkout_intents.status='captured'`, upserts `shops` (if `shops.google_sub`/`phone` conflicts with an existing row, resolve the persisted `shops.shop_id` before inserting `licenses`/`payment_events`; if `phone` was captured concurrently by a different `google_sub`, abort with `409 ACCOUNT_ALREADY_BOUND` and 0 license mutation), marks any prior active license `'revoked'`, and inserts new `'active'` license atomically; `'refunded'` → same `provider_payment_id` transitions cleanly from `'captured'` to `'refunded'` and marks active license `'revoked'`; `'failed'` → inserts `payment_events` row with nullable `shop_id` (`NULL` for first-time buyers who only have `intent_id` in `checkout_intents`) and no `shops`/`licenses` mutation. Same `event_id` + same `raw_sha256` → `200` idempotent no-op; same `event_id` + different hash OR duplicate `(provider_payment_id, status)` with distinct `event_id` → `409 EVENT_CONFLICT` with 0 license mutation | Unpaid `checkout/init` leaves `shops` empty; first-time buyer `'failed'` webhook inserts `payment_events` with `shop_id=NULL, intent_id=<id>` (HTTP 200, 0 `shops` rows); squatting another paid shop's phone returns `409 ACCOUNT_ALREADY_BOUND`; valid `'captured'` upserts `shops` + issues 1 active license; concurrent `'captured'` with same `phone` & different `google_sub` returns `409 ACCOUNT_ALREADY_BOUND`; replay returns `200` with count=1; renewal reuses persisted `shop_id`, revokes old active license & inserts new active license; `'refunded'` on same `provider_payment_id` succeeds & revokes active license; duplicate `(provider_payment_id, status)` on distinct `event_id` returns `409 EVENT_CONFLICT` | Unpaid `checkout/init` inserts into `shops`; first-time `'failed'` webhook fails FK (`500`); forged HMAC issues license; `>64KB` parsed before reject; refund collides on `provider_payment_id`; duplicate `(provider_payment_id, status)` creates duplicate row | Vitest `tests/worker-licensing.test.ts` D7 |
      289:       131: | D8 | Ed25519 issuer matches `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163` **byte-for-byte**: `token_text = <URL_SAFE_NO_PAD(json_bytes)>.<URL_SAFE_NO_PAD(ed25519_sig_64b)>` where signature signs raw `json_bytes` (`{issued_at, expires_at, plan}`, whole-second UTC ISO-8601), `token_text.len() <= 1024` (`max_token_len` applies strictly to issued `token_text`, NOT incoming Google JWTs). **14-day lease clamp & safe refresh:** because `lib.rs:24,1159` rejects `expires_at - issued_at > 14 * 86_400`, D1 `licenses.subscription_expires_at` stores the full 30-day (`monthly`) / 365-day (`yearly`) term while each issued offline lease token sets `lease_expires_at = min(now + 14d, subscription_expires_at)`. On `GET /v1/me`, refresh **re-signs** `(issued_at, lease_expires_at, token_text)` atomically ONLY when `now_sec + 1 < subscription_expires_sec` (whole-second UTC guard); within the final second, return the existing token without updating `licenses` (never violating `CHECK(lease_expires_at > issued_at)`). `LICENSE_PRIVATE_KEY` lives only in Worker secrets | Issued token decodes with `URL_SAFE_NO_PAD`, verifies 64-byte Ed25519 sig over raw `json_bytes`, satisfies `expires_at - issued_at <= 14d` and `len <= 1024`; refresh at `now_sec = subscription_expires_sec - 1` returns existing token without DB update; 1-byte tamper fails; `grep` over `apps/web/dist` finds zero private key markers | Standard padded base64 used; 30d/365d token exceeds `LICENSE_GRACE_DAYS=14`; final-second refresh crashes `CHECK(lease_expires_at > issued_at)`; private key leaked to `dist` | Vitest `tests/worker-licensing.test.ts` D8 + build grep |
      290:       132: | D9 | Legal & OAuth readiness: `/legal/privacy` explicitly discloses Google Drive `drive.appdata` backup-only scope (no reading user Drive files, decoupled from billing), `/legal/terms`, `/legal/refund`, and dedicated support email are rendered. Anti-steering preserved (`apps/pos` untouched) | `/legal/privacy` text includes `drive.appdata`; `/legal/terms` and `/legal/refund` non-empty; support email rendered | Privacy page omits `drive.appdata`; any edit inside `apps/pos/` | Playwright `tests/web.spec.ts` D9 |
      291:       133: | D10 | Hosting boundary, cache & CORS: `apps/web` builds static assets to `apps/web/dist` (Cloudflare Pages) with zero secret env vars; **ALL** `/v1/**` Worker responses (including `4xx`/`5xx`/`501`) set `Cache-Control: no-store`; explicit CORS allowlist restricts browser origins to configured staging/prod frontend origin(s) (`ALLOWED_ORIGINS` env, no `*` with credentials) | `npm run build` produces clean `apps/web/dist`; `/v1/me`, error responses, and `/v1/support/chat` all carry `Cache-Control: no-store` and reject disallowed `Origin` | Worker secret embedded in `VITE_*`; any `/v1/**` response lacks `Cache-Control: no-store`; wildcard CORS | Vitest `tests/worker-licensing.test.ts` D10 + build check |
      292:       134: | D11 | Theme & Pricing catalog lock: `apps/web` uses `@astryxdesign/theme-stone` ONLY (no `theme-neutral`, no `theme-y2k`). `/pricing` and Worker webhook validate exact INR integer-paise plan catalog: `monthly` = `19900` paise (`₹199`, 30-day term) and `yearly` = `195000` paise (`₹1,950`, 365-day term, recommended/discounted, saving `43800` paise / `₹438` vs `12 × 19900 = 238800`). Razorpay account/plan IDs come from Worker env vars (test/mock IDs in v1); support email/WhatsApp come from a single config/env file (`support@halkhata.example`, `0000000000`) | Webhook with `plan="monthly"` + `amount_paise=19900` stores 30-day `subscription_expires_at` & issues `<=14d` lease token; `plan="yearly"` + `amount_paise=195000` stores 365-day `subscription_expires_at` & issues `<=14d` lease token; `apps/web/package.json` depends only on `@astryxdesign/theme-stone` | Webhook accepts mismatched `amount_paise` (e.g. `100` for `yearly`) or unknown plan; `theme-neutral` or `theme-y2k` imported; hardcoded contact literals scattered outside config | Vitest `tests/worker-licensing.test.ts` D11 + Playwright `tests/web.spec.ts` D11 |
      293:       135: 
      294:       136: **Hard-Stop BLOCKED Rule:**
      295:       137: Any implementation task that modifies `apps/pos/**`, commits a private/webhook secret, skips HMAC or Google OIDC JWT verification, allows relink without `purchase_id` + `phone` + verified new Google token + rate limit, permits `> 2` active devices, emits a non-`URL_SAFE_NO_PAD` or `>14d` token incompatible with `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163`, or omits `drive.appdata` from `/legal/privacy` is **BLOCKED** — stop and report to `@sutra`; do not improvise.
      296:       138: 
      297:       139: ## 3. Locked Interfaces & Data Model
      298:       140: 
      299:       141: ### 3.1 Unique Identity & D1 SQLite Schema (`apps/web/migrations/0001_web_licensing.sql`)
      300:       142: - `shops`:
      301:       143:   - `shop_id TEXT PRIMARY KEY` (internal UUID v4)
      302:       144:   - `phone TEXT NOT NULL UNIQUE` (canonical E.164, e.g. `+919876543210`)
      303:       145:   - `purchase_id TEXT NOT NULL UNIQUE` (high-entropy opaque ID issued on shop creation, e.g. `HK-<crockford-base32>`)
      304:       146:   - `google_sub TEXT NOT NULL UNIQUE` (primary verifier)
      305:       147:   - `email TEXT NOT NULL` (display/audit email synced from verified Google token)
      306:       148:   - `created_at TEXT NOT NULL`, `updated_at TEXT NOT NULL`
      307:       149: - `checkout_intents` (pre-payment binding; prevents unpaid phone-squatting in `shops`):
      308:       150:   - `intent_id TEXT PRIMARY KEY`
      309:       151:   - `order_id TEXT NOT NULL UNIQUE`
      310:       152:   - `shop_id TEXT NOT NULL`
      311:       153:   - `purchase_id TEXT NOT NULL`
      312:       154:   - `google_sub TEXT NOT NULL`
      313:       155:   - `email TEXT NOT NULL`
      314:       156:   - `phone TEXT NOT NULL` (canonical E.164)
      315:       157:   - `plan TEXT NOT NULL CHECK(plan IN ('monthly','yearly'))`
      316:       158:   - `amount_paise INTEGER NOT NULL CHECK((plan = 'monthly' AND amount_paise = 19900) OR (plan = 'yearly' AND amount_paise = 195000))`
      317:       159:   - `currency TEXT NOT NULL CHECK(currency = 'INR')`
      318:       160:   - `status TEXT NOT NULL CHECK(status IN ('created','captured','expired'))`
      319:       161:   - `created_at TEXT NOT NULL`
      320:       162: - `licenses`:
      321:       163:   - `license_id TEXT PRIMARY KEY`
      322:       164:   - `shop_id TEXT NOT NULL REFERENCES shops(shop_id)`
      323:       165:   - `plan TEXT NOT NULL CHECK(plan IN ('monthly','yearly'))`
      324:       166:   - `issued_at TEXT NOT NULL` (whole-second UTC ISO-8601)
      325:       167:   - `subscription_expires_at TEXT NOT NULL CHECK(subscription_expires_at > issued_at)` — full 30d/365d term
      326:       168:   - `lease_expires_at TEXT NOT NULL CHECK(lease_expires_at > issued_at AND lease_expires_at <= subscription_expires_at)` — clamped `min(now + 14d, subscription_expires_at)`
      327:       169:   - `token_text TEXT NOT NULL UNIQUE` (`<URL_SAFE_NO_PAD(json)>.<URL_SAFE_NO_PAD(sig)>`, len `<= 1024`)
      328:       170:   - `status TEXT NOT NULL CHECK(status IN ('active','revoked'))`
      329:       171:   - `created_at TEXT NOT NULL`
      330:       172:   - Partial unique index: `CREATE UNIQUE INDEX idx_licenses_one_active ON licenses(shop_id) WHERE status = 'active';`
      331:       173: - `devices`:
      332:       174:   - `shop_id TEXT NOT NULL REFERENCES shops(shop_id)`
      333:       175:   - `device_id TEXT NOT NULL` (len `1..128`)
      334:       176:   - `label TEXT` (optional, len `<= 64`)
      335:       177:   - `status TEXT NOT NULL CHECK (status IN ('active','revoked'))`
      336:       178:   - `activated_at TEXT NOT NULL`, `last_seen_at TEXT NOT NULL`
      337:       179:   - `PRIMARY KEY (shop_id, device_id)`
      338:       180:   - Triggers enforcing `max_devices = 2` in SQL:
      339:       181:     - `trg_devices_max2_insert`: `BEFORE INSERT ON devices WHEN NEW.status = 'active' AND (SELECT COUNT(*) FROM devices WHERE shop_id = NEW.shop_id AND status = 'active') >= 2 BEGIN SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED'); END;`
      340:       182:     - `trg_devices_max2_update`: `BEFORE UPDATE OF status ON devices WHEN NEW.status = 'active' AND OLD.status != 'active' AND (SELECT COUNT(*) FROM devices WHERE shop_id = NEW.shop_id AND status = 'active') >= 2 BEGIN SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED'); END;`
      341:       183: - `payment_events`:
      342:       184:   - `event_id TEXT PRIMARY KEY` (Razorpay webhook event id — primary idempotency key)
      343:       185:   - `provider_payment_id TEXT NOT NULL`
      344:       186:   - `shop_id TEXT NULL REFERENCES shops(shop_id)` (nullable so first-time buyer `'failed'` webhooks record without creating an unpaid `shops` row; non-null on `'captured'` / `'refunded'` after resolving persisted `shops.shop_id`)
      345:       187:   - `intent_id TEXT REFERENCES checkout_intents(intent_id)` (links pre-capture `'failed'` events and `'captured'` events back to the originating `checkout_intents` row)
      346:       188:   - `plan TEXT NOT NULL CHECK(plan IN ('monthly','yearly'))`
      347:       189:   - `amount_paise INTEGER NOT NULL CHECK((plan = 'monthly' AND amount_paise = 19900) OR (plan = 'yearly' AND amount_paise = 195000))`
      348:       190:   - `currency TEXT NOT NULL CHECK(currency = 'INR')`
      349:       191:   - `status TEXT NOT NULL CHECK(status IN ('captured','refunded','failed'))`
      350:       192:   - `raw_sha256 TEXT NOT NULL`
      351:       193:   - `created_at TEXT NOT NULL`
      352:       194:   - Composite constraint: `UNIQUE(provider_payment_id, status)` (allows `'captured'` → `'refunded'` on same `provider_payment_id`; rejects duplicate `(provider_payment_id, status)` across distinct `event_id`s with `409 EVENT_CONFLICT`)
      353:       195: - `relink_audit`:
      354:       196:   - `id TEXT PRIMARY KEY`
      355:       197:   - `shop_id TEXT NOT NULL REFERENCES shops(shop_id)`
      356:       198:   - `old_google_sub TEXT NOT NULL`, `new_google_sub TEXT NOT NULL`
      357:       199:   - `old_email TEXT NOT NULL`, `new_email TEXT NOT NULL`
      358:       200:   - `created_at TEXT NOT NULL`
      359:       201: - `relink_attempts` (sliding-window rate limit storage, 5/hr per `purchase_id` and per `ip_sha256`):
      360:       202:   - `id TEXT PRIMARY KEY`
      361:       203:   - `purchase_id TEXT NOT NULL`
      362:       204:   - `ip_sha256 TEXT NOT NULL`
      363:       205:   - `created_at TEXT NOT NULL`
      364:       206: 
      365:       207: ### 3.2 Core Invariants vs. Swappable Adapters
      366:       208: - **Core Invariants (pure / deterministic):**
      367:       209:   - `normalizePhone(raw: string): Result<string, WebError>` — strips whitespace/hyphens; 10-digit Indian mobile prefixed `+91`; validates `10..15` digits (E.164 `^\+[1-9]\d{9,14}$`).
      368:       210:   - `toBase64UrlNoPad(bytes: Uint8Array): string` — RFC 4648 `URL_SAFE_NO_PAD` (exact match to `apps/pos/src-tauri/src/lib.rs:1139,1142`).
      369:       211:   - `signLicenseToken(payload: { issued_at: string; expires_at: string; plan: string }, privKey: CryptoKey): Promise<string>` — signs raw UTF-8 `json_bytes`, enforces `expires_at - issued_at <= 14 * 86_400` and `len <= 1024`.
      370:       212:   - `computeLeaseExpiry(nowIso: string, subExpiresIso: string): string` — returns `min(now + 14d, subscription_expires_at)`.
      371:       213:   - `verifyWebhookHmacHex(rawBody: Uint8Array, sigHeader: string, secret: string): Promise<boolean>` — rejects non-64-char lowercase hex, decodes to 32 bytes, performs fixed-length constant-time XOR compare over raw bytes **before** JSON parsing.
      372:       214:   - `checkDeviceSlot(activeIds: string[], requestedId: string, requestedStatus: 'new' | 'active' | 'revoked', maxDevices: 2): 'allow_existing' | 'allow_new' | 'deny_limit'`
      373:       215: - **Swappable Adapters (I/O boundaries):**
      374:       216:   - D1 repository (`D1ShopStore`) implementing atomic transactions via `db.batch([...])` + SQLite triggers/partial indexes.
      375:       217:   - Google OIDC verifier (`verifyGoogleIdToken(jwt, clientId, jwksFetcher, nowSec)`) checking `iss`, `aud`, `exp`, `email_verified === true`, and RS256 JWKS sig.
      376:       218:   - Razorpay order creator (`createRazorpayOrder(...)`, test/mock adapter in v1).
      377:       219:   - Clock injector (`nowIso(): string`) for deterministic tests.
      378:       220:   - Future AI chat proxy stub (`POST /v1/support/chat` → `501 FEATURE_COMING_SOON`).
      379:       221: 
      380:       222: ### 3.3 Worker HTTP API (`/v1/**`, `Cache-Control: no-store` on ALL responses incl. `4xx`/`5xx`/`501`, CORS `ALLOWED_ORIGINS`)
      381:       223: - `GET /v1/me` (Auth: Google ID token)
      382:       224:   - Response `200`: `{ shop_id, phone, purchase_id, email, license: { token_text, plan, issued_at, lease_expires_at, subscription_expires_at, status } | null, devices: DeviceRow[] }`
      383:       225:   - Note: If `license.status === 'active'` and `now_sec + 1 < subscription_expires_sec` (whole-second UTC ISO-8601) and `now_sec >= lease_expires_sec` (or approaching expiry), Worker refreshes `(issued_at, lease_expires_at, token_text)` by **re-signing** the Ed25519 token and atomically updating the `licenses` row. Within the final second (`now_sec + 1 >= subscription_expires_sec`), Worker returns the existing token without updating `licenses` (avoids violating `CHECK(lease_expires_at > issued_at)`). If `license.status === 'revoked'`, `GET /v1/me` still returns `200` with `status: 'revoked'` (and `token_text: null`); if `now_sec >= subscription_expires_sec`, returns `200` with `status: 'expired'`.
      384:       226: - `POST /v1/checkout/init` (Auth: Google ID token)
      385:       227:   - Request: `{ plan: 'monthly' | 'yearly', phone: string }`
      386:       228:   - Writes **ONLY** to `checkout_intents` (never inserts unpaid rows into `shops`). Rejects `409 ACCOUNT_ALREADY_BOUND` if normalized `phone` already exists in `shops` under a different `google_sub`, or `403 PHONE_MISMATCH` if renewing an existing `shops` row with a different `phone`.
      387:       229:   - Response `200`: `{ shop_id, purchase_id, order_id, plan, amount_paise, currency: 'INR', notes: { shop_id, purchase_id, plan } }`.
      388:       230: - `POST /v1/devices/activate` (Auth: Google ID token)
      389:       231:   - Request: `{ device_id: string, label?: string }`
      390:       232:   - Errors: `404 SHOP_NOT_FOUND`, `403 LICENSE_REVOKED` (if no active license or license revoked/expired past `subscription_expires_at`), `403 DEVICE_LIMIT_EXCEEDED` (3rd distinct active or re-activating revoked when 2 active).
      391:       233:   - Response `200`: `{ device_id, status: 'active', active_count: 1 | 2 }`
      392:       234: - `POST /v1/devices/deactivate` (Auth: Google ID token)
      393:       235:   - Request: `{ device_id: string }`
      394:       236:   - Errors: `404 SHOP_NOT_FOUND`, `404 DEVICE_NOT_FOUND` (missing or already revoked).
      395:       237:   - Response `200`: `{ device_id, status: 'revoked', active_count: 0 | 1 }`
      396:       238: - `POST /v1/account/relink` (Auth: **new** Google ID token; rate limit `5/hr` per `purchase_id` and per `ip_sha256` → `429 RATE_LIMITED`)
      397:       239:   - Request: `{ purchase_id: string, phone: string }`
      398:       240:   - Response `200`: `{ shop_id, email, google_sub, relinked: boolean }` (`relinked: false` idempotent no-op when `new_google_sub === old_google_sub`; `relinked: true` when atomically swapped + `relink_audit` inserted).
      399:       241:   - Errors: `404 PURCHASE_NOT_FOUND`, `403 PHONE_MISMATCH`, `409 ACCOUNT_ALREADY_BOUND` (new `google_sub` belongs to a different `shop_id`), `429 RATE_LIMITED`.
      400:       242: - `POST /v1/webhooks/razorpay` (Auth: lowercase-hex `X-Razorpay-Signature` HMAC-SHA256 over raw body `<= 65536` bytes)
      401:       243:   - Request: Razorpay event JSON containing `event_id`, `payload.payment.entity.{id, amount, currency, status, notes: { shop_id, purchase_id, plan }}`.
      402:       244:   - Response `200`: `{ ok: true, idempotent: boolean, status: 'captured' | 'refunded' | 'failed', license_id?: string }`.
      403:       245:   - Note: On `'captured'` webhook, if `shops` already has a row matching `google_sub` or `phone`, Worker resolves the persisted `shops.shop_id` before inserting `licenses`/`payment_events` (returning `409 ACCOUNT_ALREADY_BOUND` with 0 license mutation if `phone` was captured concurrently by a different `google_sub`).
      404:       246:   - Errors: `413 PAYLOAD_TOO_LARGE` (pre-parse stream cap), `401 INVALID_SIGNATURE`, `400 INVALID_INPUT`, `404 SHOP_NOT_FOUND`, `409 ACCOUNT_ALREADY_BOUND`, `409 EVENT_CONFLICT`, `500 CONFIG_ERROR`.
      405:       247: - `POST /v1/support/chat` → `501 { ok: false, error: { code: 'FEATURE_COMING_SOON', message: '...' } }`
      406:       248: 
      407:       249: ### 3.4 Three Failure Absences
      408:       250: 1. **Uninitialized (missing row/config/secret):** missing `LICENSE_PRIVATE_KEY` / `RAZORPAY_WEBHOOK_SECRET` / `GOOGLE_CLIENT_ID` → `500 CONFIG_ERROR`; authenticated user with no shop → `404 SHOP_NOT_FOUND`; unknown `purchase_id` → `404 PURCHASE_NOT_FOUND`.
      409:       251: 2. **Expired / Deleted / Revoked:** expired/invalid Google ID token or `email_verified=false` → `401 UNAUTHENTICATED`; revoked or expired license on `POST /v1/devices/activate` → `403 LICENSE_REVOKED`; deactivating missing/already-revoked device → `404 DEVICE_NOT_FOUND`.
      410:       252: 3. **Forbidden Combinations:** 3rd distinct active `device_id` (or re-activating revoked when 2 active) → `403 DEVICE_LIMIT_EXCEEDED`; relink with mismatched `phone` or renewal with mismatched `phone` → `403 PHONE_MISMATCH`; relink to `google_sub` bound to another `shop_id` or `checkout/init` squatting another paid shop's `phone` → `409 ACCOUNT_ALREADY_BOUND`; duplicate `event_id` with different `raw_sha256` or duplicate `(provider_payment_id, status)` on distinct `event_id` → `409 EVENT_CONFLICT`; `>5` relink attempts/hr → `429 RATE_LIMITED`.
      411:       253: 
      412:       254: ## 4. Boundary Contracts & Limits
      413:       255: 
      414:       256: ### 4.1 Untrusted Input Bounds (`max_*` — all 7 explicit)
      415:       257: | Bound | Value | Behavior at `0` / empty | Behavior at `max_*` | Behavior at `max_* + 1` |
      416:       258: |-------|-------|-------------------------|---------------------|-------------------------|
      417:       259: | `max_devices` | `2` | Allowed (`active_count = 0`) | 2nd distinct active device allowed | `403 DEVICE_LIMIT_EXCEEDED` (Worker + SQL trigger), 0 row delta |
      418:       260: | `max_device_id_len` | `128` chars | `400 INVALID_INPUT` | Allowed | `400 INVALID_INPUT` |
      419:       261: | `max_device_label_len` | `64` chars | Optional (`null`) | Allowed | `400 INVALID_INPUT` |
      420:       262: | `max_purchase_id_len` | `64` chars | `400 INVALID_INPUT` | Allowed | `400 INVALID_INPUT` |
      421:       263: | `max_webhook_body_bytes` | `65536` (64 KB, streamed pre-parse) | `400 INVALID_INPUT` | Allowed (if valid HMAC/JSON) | `413 PAYLOAD_TOO_LARGE`, 0 row delta |
      422:       264: | `min_phone_digits` / `max_phone_digits` | `10` / `15` (canonical E.164; 10d Indian → `+91...`) | `400 INVALID_PHONE` | Allowed (`10` and `15` digits) | `400 INVALID_PHONE` (`<10` or `>15`) |
      423:       265: | `max_token_len` | `1024` chars (**issued Ed25519 `token_text` only**, NOT Google OAuth JWT) | Never emitted | Allowed | Issuer fails closed `500 TOKEN_TOO_LARGE` |
      424:       266: | `relink_rate_limit` | `5` attempts / `3600s` (per `purchase_id` & per `ip_sha256`) | Allowed | 5th attempt evaluated | `429 RATE_LIMITED`, 0 shop mutation |
      425:       267: 
      426:       268: ### 4.2 Exact Typed Error Envelope & Internal Seam Invariants
      427:       269: - All Worker errors return JSON `{ ok: false, error: { code: WebErrorCode, message: string } }` with `Cache-Control: no-store`.
      428:       270: - `WebErrorCode`: `UNAUTHENTICATED` (401), `INVALID_SIGNATURE` (401), `PHONE_MISMATCH` (403), `DEVICE_LIMIT_EXCEEDED` (403), `LICENSE_REVOKED` (403), `SHOP_NOT_FOUND` (404), `PURCHASE_NOT_FOUND` (404), `DEVICE_NOT_FOUND` (404), `ACCOUNT_ALREADY_BOUND` (409), `EVENT_CONFLICT` (409), `INVALID_INPUT` (400), `INVALID_PHONE` (400), `PAYLOAD_TOO_LARGE` (413), `RATE_LIMITED` (429), `CONFIG_ERROR` (500), `TOKEN_TOO_LARGE` (500), `FEATURE_COMING_SOON` (501).
      429:       271: - Zero silent defaults: never coerce missing `phone`, missing `purchase_id`, invalid HMAC, or missing secret to fallback values.
      430:       272: - Zero secret leakage: Worker never returns `LICENSE_PRIVATE_KEY`, `RAZORPAY_WEBHOOK_SECRET`, or full `raw_sha256` internals to unauthenticated callers.
      431:       273: 
      432:       274: ## 5. Factored Execution Tasks
      433:       275: 
      434:       276: | Task ID | Mode | Owner | Depends On | Allowed Paths | Verify |
      435:       277: |---------|------|-------|------------|---------------|--------|
      436:       278: | `T1_interface_lock` | shared | `cally` | — | `[]` (read-only lock) | Confirm `LICENSE_GRACE_DAYS: i64 = 14` & `URL_SAFE_NO_PAD` in `apps/pos/src-tauri/src/lib.rs` |
      437:       279: | `T2_scaffold_web` | isolated | `cally` | `T1` | `apps/web/{package.json,package-lock.json,vite.config.ts,tsconfig.json,wrangler.toml,index.html}` | `cd apps/web && npm ls @astryxdesign/theme-stone && npx tsc --noEmit` |
      438:       280: | `T3_d1_schema` | isolated | `cally` | `T1` | `apps/web/migrations/0001_web_licensing.sql` | `grep` invariants (`idx_licenses_one_active`, `trg_devices_max2_insert`, `UNIQUE(provider_payment_id, status)`, `checkout_intents`) |
      439:       281: | `T4_pure_licensing` | isolated | `bruse` | `T1, T2` | `apps/web/worker/{pure.ts,types.ts}` | `cd apps/web && npx tsc --noEmit` |
      440:       282: | `T5_pure_ui_config_and_pages` | isolated | `bruse` | `T1, T2` | `apps/web/src/{config.ts,i18n.ts,pages.tsx}` | `cd apps/web && npx tsc --noEmit` |
      441:       283: | `T6_app_shell_and_assets` | isolated | `cally` | `T2, T5` | `apps/web/src/{main.tsx,App.tsx}`, `apps/web/public/screenshots/**` | `cd apps/web && npm run build && npx astryx doctor --built dist` |
      442:       284: | `T7_worker_api` | isolated | `cally` | `T1, T2, T3, T4` | `apps/web/worker/{index.ts,auth.ts,store.ts}` | `cd apps/web && npx tsc --noEmit` |
      443:       285: | `T8_tests_worker_and_e2e` | isolated | `cally` | `T3, T4, T5, T6, T7` | `apps/web/tests/{worker-licensing.test.ts,web.spec.ts}`, `apps/web/playwright.config.ts` | `.agent/skill/web-licensing-verify/SKILL.md` Run Command |
      444:       286: | `TN_integration_seam` | shared | `cally` | `T1..T8` | `[]` (read-only seam check) | Full `tsc` + `build` + `astryx doctor` + `vitest` + `playwright` + secret/theme greps |
      445:       287: 
      446:       288: - **Parallelism:** `T2` and `T3` run in parallel after `T1`; **`T4` (`bruse`) and `T5` (`bruse`)** run in parallel after `T2`; `T6` and `T7` run in parallel after their dependencies.
      447:       289: - **Verify Skill Pairing:** Every task follows `.agent/skill/web-licensing-verify/SKILL.md` (failing-test-first in `T8`, zero mocking of D1 constraints / HMAC / Ed25519 / `max_devices=2`).
      448:       290: - **Hard Fence:** `apps/pos/**` is in `forbidden_paths` for every task. Neither Worker nor `cally`/`bruse` may set `status: DONE`.
      449: Added regular file .agent/skill/web-licensing-verify/SKILL.md:
      450:         1: ---
      451:         2: name: web-licensing-verify
      452:         3: description: Concrete verification playbook for apps/web Cloudflare Worker/D1 licensing, Google OAuth + purchase_id relink, max_devices=2 enforcement, Razorpay/UPI webhook idempotency, and Ed25519 token issuance.
      453:         4: ---
      454:         5: 
      455:         6: # Web-Licensing Verification Playbook
      456:         7: 
      457:         8: ## Scope, Freshness & Budget
      458:         9: - **Applies To:** `apps/web/worker/**`, `apps/web/migrations/**`, `apps/web/src/**`, `apps/web/tests/**`
      459:        10: - **Invalidate When:** D1 schema migrations, `LICENSE_PUBLIC_KEY` parity with `apps/pos/src-tauri/src/lib.rs:27-30`, Razorpay webhook HMAC scheme, `purchase_id` relink rules, or `max_devices` bound change.
      460:        11: - **Run Command:** `bash -c 'cd apps/web && npx vitest run tests/worker-licensing.test.ts && npx tsc --noEmit && npx playwright test tests/web.spec.ts'`
      461:        12: - **Budget Cap:** deterministic cases only; timeout 300s — halt with `VERIFIER_TIMEOUT` if exceeded.
      462:        13: - **Determinism & Isolation:** ephemeral local D1/SQLite (`miniflare` / `wrangler` local D1 or in-memory SQLite with migrations applied); fixed Ed25519 test keypair (never production secret); fixed UTC clock helper; Playwright clears storage per test.
      463:        14: 
      464:        15: ## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
      465:        16: 1. **Failing-Check First:** write each boundary/security test first and confirm it fails before implementing handler/UI logic.
      466:        17: 2. **Fixture & Harness Setup:** apply real D1 SQL migrations with `UNIQUE`/`CHECK`/`FOREIGN KEY` pragmas enabled; inject fixed clock + test Ed25519 keypair + test Razorpay webhook secret; verify issued token parses identically under `apps/pos`'s `<payload_b64>.<sig_b64>` contract.
      467:        18: 3. **Mandatory Invariants, Weak Properties & Absences:**
      468:        19:    - **Webhook Idempotency & HMAC:** valid lowercase-hex HMAC-SHA256 over raw body (`<=64KB` streamed pre-parse) + new `event_id` records payment and issues 1 token atomically (`'captured'` updates `checkout_intents`, upserts/resolves `shops.shop_id`, rejects concurrent phone capture by another `google_sub` with `409 ACCOUNT_ALREADY_BOUND`, revokes prior active license); `'refunded'` on same `provider_payment_id` succeeds (`UNIQUE(provider_payment_id, status)`) and revokes active license; `'failed'` records event with `shop_id=NULL` + `intent_id` for first-time buyers (0 `shops`/`licenses` rows); replayed `event_id` is a no-op; conflicting `raw_sha256` or duplicate `(provider_payment_id, status)` → `409 EVENT_CONFLICT`; invalid HMAC or oversized body fails closed (`401`/`413`, 0 delta).
      469:        20:    - **Ed25519 Token Parity:** issued token uses `URL_SAFE_NO_PAD` (`<payload_b64url>.<sig_b64url>`, signing raw `json_bytes`, len `<=1024`, lease clamped to `min(now+14d, subscription_expires_at)`) matching `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163`; `GET /v1/me` re-signs only when `now_sec + 1 < subscription_expires_sec`; tampering 1 byte fails verification; private key never appears in `dist` or git.
      470:        21:    - **Auth, Relink & Rate Limit:** full Google OIDC JWT verification (`iss`, `aud`, `exp`, `email_verified=true`, RS256 JWKS) → `401 UNAUTHENTICATED` on failure; relink requires valid `purchase_id` + canonical E.164 `phone` + verified new Google token, rate-limited `5/hr` (`429 RATE_LIMITED`), atomically updates `(google_sub, email)` + audit row (`new_sub === old_sub` is idempotent `200`).
      471:        22:    - **Device Limit (`max_devices = 2`):** enforced in Worker atomic SQL + SQLite `BEFORE INSERT`/`BEFORE UPDATE` triggers; 1st/2nd active succeed; 3rd distinct active or re-activating revoked when 2 active → `403 DEVICE_LIMIT_EXCEEDED` (0 new row); deactivate frees slot atomically.
      472:        23:    - **Bounds & Input Validation:** phone format invalid/empty, `device_id` empty or `>128` chars, `purchase_id` malformed, webhook body `>64KB` → typed `400`/`413` error with 0 DB writes.
      473:        24:    - **Web Routes & Legal (Playwright):** `/`, `/download`, `/pricing`, `/support`, `/legal/privacy` (mentions `drive.appdata`), `/legal/terms`, `/legal/refund` render without console errors at `390x844` and `1280x800`; APK/Windows/WhatsApp links valid.
      474:        25: 
      475:        26: ## Hard Anti-Cheating Locks (Five Trust Laws)
      476:        27: 1. **Atomicity of Check:** one invariant or failure absence per test function; never bundle unrelated assertions.
      477:        28: 2. **No Unestablished Premises:** never mock D1 `UNIQUE`/FK constraints, Razorpay HMAC-SHA256 verification, Ed25519 signing/verification, or `max_devices` transaction checks.
      478:        29: 3. **Detached Oracles & No Weakening:** implementation tasks must not edit `tests/worker-licensing.test.ts` or `tests/web.spec.ts` once locked; no skip/xfail, weakened assertions, or widened bounds.
      479:        30: 4. **Counterexample Pinning:** pin every failing webhook payload, relink attempt, or device race sequence as a permanent regression test; on timeout halt `VERIFIER_TIMEOUT`.
      480:        31: 5. **Freshness & Scope Expiry:** scoped to `apps/web` licensing/auth/payments; keep `<=15` rules; re-author if D1 schema or token wire format changes.
      481: Added regular file apps/web/index.html:
      482:         1: <!doctype html>
      483:         2: <html lang="en">
      484:         3:   <head>
      485:         4:     <meta charset="UTF-8" />
      486:         5:     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      487:         6:     <title>Hal-Khata — Simple POS &amp; Khata for Indian Shops</title>
      488:         7:   </head>
      489:         8:   <body>
      490:         9:     <div id="root"></div>
      491:        10:     <script type="module" src="/src/main.tsx"></script>
... [truncated 15586 lines]
````

## .agent/plan/INDEX.md
```
   1 | | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
   2 | | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | DONE | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; Audit R1 NEEDS FIXES (B1-B5) → muse-ember fix; Audit R2 NEEDS FIXES (B5, B6) → muse-ember fix (ses_d5497b00fffenFv12TMZDNu032 preserved); cross-model Audit R3 PASS (tokenrouter/deepseek, blocking 0, hygiene H1-H5); lint-spec PASS; just check exit 0; cargo 81 passed; in-packet T5 b09+b10 48 passed; DONE set by orchestrator |
   3 | | b-12 | `apps/web` Marketing, Download Hub, Licensing & Legal Site: Cloudflare Pages (Vite+React 19+TS+Astryx `theme-stone` only) + Workers + D1, 5 routes (`/`, `/download`, `/pricing`, `/support`, `/legal/*`), Google OAuth (`google_sub`+`email`) + mandatory `phone` + `purchase_id` relink + `checkout_intents`, `max_devices=2`, Razorpay/UPI HMAC webhook (`19900`/`195000` paise), Ed25519 `URL_SAFE_NO_PAD` 14d lease issuer matching `b-10`, `/legal/privacy` `drive.appdata` | READY | .agent/plan/b-12-spec.md | .agent/plan/b-12-goldfish.md | Goldfish R4 PASS (blocking: 0); @mimansa §5 factored (T1–T8 + TN; T4/T5 pure slices for bruse, rest for cally); awaiting lint-spec PASS & human approve |
   4 | | b-11 | UX/Receipts Redesign + Dashboard & Wholesale Credit Bookkeeping: remove Off/Manual round-off, single /account page, 4 SVG icons >=44px, Dashboard/Feedback/Help nav, desktop full-width Insights/Khata, Taxable+CGST+SGST=Total receipt breakup (hidden w/o GSTIN), thermal receipt logo+UPI QR on UPI & Credit-Khata, migration 0011 (credit_days, due_date, append-only supplier_payment_allocations + cross-supplier trigger), FIFO preview + bill-wise adjust, supplier payment voucher + WhatsApp share | DONE | .agent/plan/b-11-spec.md | .agent/plan/b-11-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored; lint-spec PASS; cargo 103 passed; Playwright b11+b09 50 passed (mobile+desktop); pi gpt-6-luna Audit R1 PASS (blocking 0, hygiene H1); DONE set by orchestrator |
   5 | | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   6 | | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
   7 | | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
   8 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
   9 | |----------|-------|--------|-----------|---------------|---------------|
  10 | | b-01 | Phase 1: Core POS & Inventory UI (MockPosApi + Astryx) | DONE | .agent/plan/b-01-spec.md | .agent/plan/b-01-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (56 Playwright tests) |
  11 | | b-02 | Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi | DONE | .agent/plan/b-02-spec.md | .agent/plan/b-02-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (cargo test 24 passed, Playwright 58 passed) |
  12 | | b-03 | Phase 3: Y2K UI Refinement, Smart SKU/Batches, Dynamic UPI QR & WhatsApp PNG Receipts | DONE | .agent/plan/b-03-spec.md | .agent/plan/b-03-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (82 Playwright + 28 cargo tests) |
  13 | | b-03.1 | Phase 3.1: Real-Device Bugfixes & Mobile Billing UX | DONE | .agent/plan/b-03.1-spec.md | .agent/plan/b-03.1-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (106 Playwright + 30 cargo tests) |
  14 | | b-04 | Phase 4: Unified Counter Hardware (Camera + USB/HID Scanner + ESC/POS Printing) | DONE | .agent/plan/b-04-spec.md | .agent/plan/b-04-goldfish.md | Goldfish PASS → Worker verify PASS (121 Playwright + 39 cargo) → Reviewer PASS, ZERO DRIFT; just verify clean |
  15 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | just verify EXIT 0 — Playwright **123 passed**, cargo **44 passed**; `cargo check --target aarch64-linux-android` **exit:0**; desktop `cargo check` **0 warnings**; `npm run build && npx astryx doctor --built dist` — **pass 25 / warn 0 / fail 0**; `identifier == "com.halkhata.pos"` ✓ |
```

## .agent/plan/b-12-scout.md
```
   1 | # Stage-0 Scout Digest: b-12 (`apps/web`)
   2 | 
   3 | ## Repo & Toolchain Snapshot
   4 | - **VCS:** `.jj` primary (`punpyulz 1f1ab932 main | feat(b-11)...`), `.git` co-located. Working copy clean.
   5 | - **Monorepo Layout:** `apps/` contains only `apps/pos` (`apps/web` does not exist yet). No root `package.json`.
   6 | - **Runtime Tools:** Node `v22.23.4`, npm `12.2.2`, Python `3.12.3`, `just` (`/home/m/.nix-profile/bin/just`).
   7 | - **Cloudflare CLI:** `wrangler` is **MISSING** (not on PATH; install as devDep in `apps/web` for Worker/D1 local tests).
   8 | - **Spec Linter:** `python3 ~/.agents/scripts/lint-spec.py --self-test` → `13/13 fixtures matched`.
   9 | - **Test-Hygiene Linter:** repo-wide linter none configured; `apps/pos` includes `oxlint@^1.97.0` + `typescript@^7.0.2`.
  10 | - **Property Runner:** `fast-check@^4.11.0` present in `apps/pos` only; not yet in `apps/web`.
  11 | - **justfile:** `/home/m/hal-khata/justfile` pins `app_dir := "apps/pos"` (recipes: `install`, `dev-web`, `dev-desktop`, `dev-android`, `check`, `test-e2e`, `verify`, `build-apk`). No `web-*` or `lint-spec` recipes yet.
  12 | 
  13 | ## Upstream `apps/pos` Stack & Design Tokens
  14 | - **Frontend (`apps/pos/package.json`):** React `^19.3.1`, React DOM `^19.3.1`, Vite `^8.4.2`, TypeScript `^7.0.2`, `@vitejs/plugin-react@^6.3.1`, `@stylexjs/stylex@^0.19.2`, `@playwright/test@^1.66.0`.
  15 | - **Astryx UI:** `@astryxdesign/core@^0.7.22`, `@astryxdesign/cli@^0.7.22`, `@astryxdesign/theme-stone@^0.7.22`, `@astryxdesign/theme-y2k@^0.7.22`.
  16 | - **Theme Open Decision:** `apps/web` spec must lock `@astryxdesign/theme-neutral` (clean marketing/docs look) vs reusing `apps/pos`'s `@astryxdesign/theme-stone` + `@astryxdesign/theme-y2k` (brand consistency).
  17 | - **Reusable Astryx Blocks (per user req):** `centered-hero`, `gallery-hero`, `ai-chat-landing`, `documentation`, `RadioListPricingTier`, `LayoutFooterActions`.
  18 | 
  19 | ## Upstream `b-10` Licensing Wire Contract (Read-Only Reference)
  20 | - **Public Key:** `apps/pos/src-tauri/src/lib.rs:27-30` defines `pub const LICENSE_PUBLIC_KEY: [u8; 32]` (must remain unchanged; `apps/web` Workers issuer signs with the matching private key stored only in Cloudflare Worker secret).
  21 | - **Token Format:** `lib.rs:1254-1275` splits `key_text` on last `.` (`<payload_b64>.<sig_b64>`). Payload JSON carries `{issued_at, expires_at, plan}` (`apps/pos/src/services/posApi.ts:32`).
  22 | - **Consumer Seam:** `apps/pos/src/services/posApi.ts:448-451` exposes `licenseCheck()`, `licenseVerify(key)`, `licenseLease(input)`, `licenseRefresh(key)`.
  23 | - **Anti-Steering Rule:** `b-10` spec D6 forbids prices, payment URLs, and checkout CTAs inside `apps/pos`; `apps/web` owns all pricing, payment, license issuance, and OAuth/relink flows.
  24 | - **Google Drive Scope:** `apps/pos` uses `drive.appdata` for backup only; `/legal/privacy` on `apps/web` must explicitly disclose `drive.appdata`.
  25 | 
  26 | ## Existing Local Verify Skills (`.agent/skill/`)
  27 | - `billing-numbering-verify`, `customer-settings-verify`, `khata-supplier-verify`, `licensing-verify`, `pos-ui-astryx`, `supplier-credit-verify`.
  28 | - None cover Cloudflare Workers / D1 / Razorpay webhooks / `purchase_id` relink / `max_devices = 2` → create `.agent/skill/web-licensing-verify/SKILL.md`.
  29 | 
  30 | ## Product / Asset Inputs
  31 | - **Product Name:** `Hal-Khata`
  32 | - **Repository / Releases:** `https://github.com/or-gho/halkata` (Android APK + Windows installer links).
  33 | - **Routes Required:** `/`, `/download`, `/pricing`, `/support`, `/legal/*` (`/legal/privacy`, `/legal/terms`, `/legal/refund`).
  34 | - **Screenshots:** Reuse/capture real `390x844` mobile and `1280x800` desktop screenshots from `apps/pos` Playwright.
  35 | - **Deployment Targets:** Cloudflare Pages (static `apps/web/dist`) + Cloudflare Workers (webhooks, Ed25519 issuer, future AI chat proxy) + Cloudflare D1 (SQLite).
```

## .agent/plan/b-12-spec.md
```
   1 | ---
   2 | batch_id: "b-12"
   3 | status: "READY"
   4 | rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
   5 | scout_digest: ".agent/plan/b-12-scout.md"
   6 | referenced_skills: [".agent/skill/web-licensing-verify/SKILL.md"]
   7 | verify_triage: "triggered:.agent/skill/web-licensing-verify/SKILL.md"
   8 | term_bindings:
   9 |   lock: "freezing §3 public interfaces, D1 schema, and API contracts before Worker/UI coding; not OS/file locks"
  10 |   sync: "wire-format parity between apps/web Worker Ed25519 issuer and apps/pos/src-tauri/src/lib.rs LICENSE_PUBLIC_KEY verifier (URL_SAFE_NO_PAD, 14-day lease clamp); not background sync"
  11 |   atomic: "one D1.batch() transaction / conditional SQL statement with triggers covering payment+license+audit or device slot checks; partial state never visible"
  12 |   cache: "static CDN caching on Cloudflare Pages assets only; ALL /v1/** responses (including 4xx/5xx/501) set Cache-Control: no-store"
  13 |   timeout: "no automatic infinite polling; Worker/test verification enforces 300s cap and halts with VERIFIER_TIMEOUT"
  14 |   retry: "Razorpay webhooks may redeliver the same event_id (idempotent no-op); UI never auto-retries payment capture"
  15 |   valid: "input passes §4 bounds, lowercase-hex HMAC-SHA256, full Google OIDC JWT checks, Ed25519 URL_SAFE_NO_PAD verification, and E.164 phone normalization; never informal approval"
  16 | assumptions:
  17 |   - "Node v22.23.4 + npm 12.2.2 available; wrangler is MISSING globally | check/fallback: install wrangler + vitest as devDependencies in apps/web before T2/T3; halt BLOCKED if registry unreachable"
  18 |   - "apps/pos/src-tauri/src/lib.rs:24-30,1126-1163 pins LICENSE_PUBLIC_KEY, URL_SAFE_NO_PAD, MAX_LICENSE_KEY_LEN=1024, and LICENSE_GRACE_DAYS=14; matching private key lives ONLY in Worker secret LICENSE_PRIVATE_KEY | check/fallback: test suite uses ephemeral Ed25519 keypair; never commit private key"
  19 |   - "Razorpay test-mode webhook secret supplied via Worker secret RAZORPAY_WEBHOOK_SECRET | check/fallback: missing secret fails closed with 500 CONFIG_ERROR on webhook handler"
  20 |   - "Google OAuth Client ID supplied via env VITE_GOOGLE_CLIENT_ID / Worker GOOGLE_CLIENT_ID | check/fallback: custom domain required before Google OAuth verification & Play Store launch; free subdomain used for staging"
  21 |   - "Astryx UI v0.7.22 theme locked to @astryxdesign/theme-stone ONLY (drop theme-neutral and theme-y2k) | check/fallback: npm run build + astryx doctor verifies theme-stone only"
  22 |   - "Support contact literals (SUPPORT_EMAIL, WHATSAPP_NUMBER) and Razorpay plan/account IDs sourced from single config/env file (placeholder/test values in v1) | check/fallback: swap via env/config without code edits before production launch"
  23 | tasks:
  24 |   - id: T1_interface_lock
  25 |     mode: shared
  26 |     priority: primary
  27 |     depends_on: []
  28 |     allowed_paths: []
  29 |     forbidden_paths: ["apps/pos/**"]
  30 |     verify: "grep -q \"LICENSE_GRACE_DAYS: i64 = 14\" apps/pos/src-tauri/src/lib.rs && grep -q \"URL_SAFE_NO_PAD\" apps/pos/src-tauri/src/lib.rs"
  31 |   - id: T2_scaffold_web
  32 |     mode: isolated
  33 |     priority: primary
  34 |     depends_on: [T1_interface_lock]
  35 |     allowed_paths: ["apps/web/package.json", "apps/web/package-lock.json", "apps/web/vite.config.ts", "apps/web/tsconfig.json", "apps/web/wrangler.toml", "apps/web/index.html"]
  36 |     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
  37 |     verify: "bash -c 'cd apps/web && npm ls @astryxdesign/theme-stone && npx tsc --noEmit'"
  38 |   - id: T3_d1_schema
  39 |     mode: isolated
  40 |     priority: primary
  41 |     depends_on: [T1_interface_lock]
  42 |     allowed_paths: ["apps/web/migrations/0001_web_licensing.sql"]
  43 |     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/tests/**"]
  44 |     verify: "bash -c 'grep -q \"idx_licenses_one_active\" apps/web/migrations/0001_web_licensing.sql && grep -q \"trg_devices_max2_insert\" apps/web/migrations/0001_web_licensing.sql && grep -q \"UNIQUE(provider_payment_id, status)\" apps/web/migrations/0001_web_licensing.sql && grep -q \"checkout_intents\" apps/web/migrations/0001_web_licensing.sql'"
  45 |   - id: T4_pure_licensing
  46 |     mode: isolated
  47 |     priority: primary
  48 |     depends_on: [T1_interface_lock, T2_scaffold_web]
  49 |     allowed_paths: ["apps/web/worker/pure.ts", "apps/web/worker/types.ts"]
  50 |     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/migrations/**", "apps/web/worker/index.ts", "apps/web/tests/**"]
  51 |     verify: "bash -c 'cd apps/web && npx tsc --noEmit'"
  52 |   - id: T5_pure_ui_config_and_pages
  53 |     mode: isolated
  54 |     priority: primary
  55 |     depends_on: [T1_interface_lock, T2_scaffold_web]
  56 |     allowed_paths: ["apps/web/src/config.ts", "apps/web/src/i18n.ts", "apps/web/src/pages.tsx"]
  57 |     forbidden_paths: ["apps/pos/**", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
  58 |     verify: "bash -c 'cd apps/web && npx tsc --noEmit'"
  59 |   - id: T6_app_shell_and_assets
  60 |     mode: isolated
  61 |     priority: primary
  62 |     depends_on: [T2_scaffold_web, T5_pure_ui_config_and_pages]
  63 |     allowed_paths: ["apps/web/src/main.tsx", "apps/web/src/App.tsx", "apps/web/public/screenshots/**"]
  64 |     forbidden_paths: ["apps/pos/**", "apps/web/src/config.ts", "apps/web/src/i18n.ts", "apps/web/src/pages.tsx", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
  65 |     verify: "bash -c 'cd apps/web && npm run build && npx astryx doctor --built dist'"
  66 |   - id: T7_worker_api
  67 |     mode: isolated
  68 |     priority: primary
  69 |     depends_on: [T1_interface_lock, T2_scaffold_web, T3_d1_schema, T4_pure_licensing]
  70 |     allowed_paths: ["apps/web/worker/index.ts", "apps/web/worker/auth.ts", "apps/web/worker/store.ts"]
  71 |     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/pure.ts", "apps/web/worker/types.ts", "apps/web/migrations/**", "apps/web/tests/**"]
  72 |     verify: "bash -c 'cd apps/web && npx tsc --noEmit'"
  73 |   - id: T8_tests_worker_and_e2e
  74 |     mode: isolated
  75 |     priority: primary
  76 |     depends_on: [T3_d1_schema, T4_pure_licensing, T5_pure_ui_config_and_pages, T6_app_shell_and_assets, T7_worker_api]
  77 |     allowed_paths: ["apps/web/tests/worker-licensing.test.ts", "apps/web/tests/web.spec.ts", "apps/web/playwright.config.ts"]
  78 |     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/migrations/**"]
  79 |     verify: "bash -c 'cd apps/web && npx vitest run tests/worker-licensing.test.ts && npx tsc --noEmit && npx playwright test tests/web.spec.ts'"
  80 |   - id: TN_integration_seam
  81 |     mode: shared
  82 |     priority: primary
  83 |     depends_on: [T1_interface_lock, T2_scaffold_web, T3_d1_schema, T4_pure_licensing, T5_pure_ui_config_and_pages, T6_app_shell_and_assets, T7_worker_api, T8_tests_worker_and_e2e]
  84 |     allowed_paths: []
  85 |     forbidden_paths: ["apps/pos/**", "apps/web/src/**", "apps/web/worker/**", "apps/web/migrations/**", "apps/web/tests/**"]
  86 |     verify: "bash -c 'cd apps/web && npx tsc --noEmit && npm run build && npx astryx doctor --built dist && npx vitest run tests/worker-licensing.test.ts && npx playwright test tests/web.spec.ts && ! grep -rqE \"LICENSE_PRIVATE_KEY|RAZORPAY_WEBHOOK_SECRET\" dist && grep -q \"theme-stone\" package.json && ! grep -qE \"theme-neutral|theme-y2k\" package.json'"
  87 | ---
  88 | 
  89 | ## 1. Context, Scope Fence & Fragility
  90 | 
  91 | **Target Module:** New monorepo package `apps/web` — static frontend deployed on **Cloudflare Pages** (Vite + React 19 + TypeScript + Meta Astryx UI + StyleX) plus **Cloudflare Workers** backend API (checkout init, Razorpay/UPI webhooks, Google OAuth verification, `purchase_id` relink, Ed25519 license issuer, future AI chat proxy) backed by **Cloudflare D1** (SQLite).
  92 | 
  93 | **Allowed Dependencies:**
  94 | - Frontend: `react@^19`, `react-dom@^19`, `vite@^8`, `typescript@^7`, `@stylexjs/stylex@^0.19`, `@astryxdesign/core@^0.7.22`, `@astryxdesign/cli@^0.7.22`, **`@astryxdesign/theme-stone@^0.7.22` ONLY** (no `@astryxdesign/theme-neutral`, no `@astryxdesign/theme-y2k`). Reuses Astryx blocks: `centered-hero`, `gallery-hero`, `ai-chat-landing`, `documentation`, `RadioListPricingTier`, `LayoutFooterActions`.
  95 | - Worker & Testing: `wrangler` (devDep), `vitest` (devDep), `@playwright/test`, `oxlint`, Web Crypto API (`Ed25519`, `HMAC-SHA256`, `RS256` JWKS verification — zero Node-only crypto assumptions).
  96 | - Upstream Read-Only Reference: `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163` (`LICENSE_PUBLIC_KEY`, `LICENSE_GRACE_DAYS=14`, `MAX_LICENSE_KEY_LEN=1024`, `URL_SAFE_NO_PAD`), `apps/pos/src/services/posApi.ts:32` (`LicenseKey`), `apps/pos/tests/*` screenshots (`390x844` mobile + `1280x800` desktop).
  97 | 
  98 | **Forbidden Scope (Hard Fence):**
  99 | - ❌ NO changes to `apps/pos/**` (zero edits to Rust verifier, `LICENSE_PUBLIC_KEY`, migrations, or APK UI).
 100 | - ❌ NO prices, payment URLs, or checkout CTAs pushed back into `apps/pos` (`b-10` anti-steering contract).
 101 | - ❌ NO production Ed25519 private key, Razorpay live secret, or OAuth client secret committed to git or bundled into `apps/web/dist`.
 102 | - ❌ NO non-English UI strings in v1 (keep copy behind an i18n-ready key map for future Hindi/Bengali).
 103 | - ❌ NO unauthenticated license issuance, NO relink by email alone, NO bypassing `max_devices = 2`.
 104 | - ❌ NO live AI chat backend implementation in v1 (`/support` uses `ai-chat-landing` placeholder + WhatsApp/email links; Worker route returns `501 FEATURE_COMING_SOON`).
 105 | 
 106 | **Part–Whole Fragility:**
 107 | - **Ed25519 Issuer & `b-10` Wire Parity (invalidate):** if encoding (`URL_SAFE_NO_PAD`), payload shape, or `14`-day lease window diverges from `apps/pos/src-tauri/src/lib.rs:1126-1163`, purchased licenses fail inside the APK — highest priority.
 108 | - **Checkout-to-Webhook Binding, HMAC & Idempotency (invalidate):** missing/weak HMAC or unbound webhook allows forged/orphaned licenses; non-idempotent inserts double-issue.
 109 | - **Auth, `purchase_id` Relink, Rate Limit & `max_devices = 2` (invalidate):** broken relink locks shops out or allows takeover; missing rate limit enables brute-force; broken device limit allows unbounded sharing.
 110 | - **Marketing/Legal Pages (degradable):** copy or screenshot glitches do not compromise licensing security, except `/legal/privacy` missing `drive.appdata` blocks Google OAuth verification.
 111 | 
 112 | **Resolved Product Decisions (locked verbatim):**
 113 | 1. **Astryx Theme:** **`@astryxdesign/theme-stone` ONLY** (drop `@astryxdesign/theme-neutral` and `@astryxdesign/theme-y2k` from `apps/web`).
 114 | 2. **Support Contact Literals:** v1 config placeholders sourced from a single constants/env file (`SUPPORT_EMAIL = "support@halkhata.example"`, `WHATSAPP_NUMBER = "0000000000"` → `https://wa.me/0000000000`) so real values swap in without code changes.
 115 | 3. **Plan Catalog & Pricing (INR integer paise; Razorpay plan/account IDs from Worker env vars, test/mock IDs in v1):**
 116 |    - `monthly`: `19900` paise (`₹199` / month, 30-day subscription term)
 117 |    - `yearly`: `195000` paise (`₹1,950` / year, 365-day subscription term) — discounted/recommended plan (`12 × 19900 = 238800`, saving `43800` paise / `₹438`, `~18.34%` off).
 118 | 4. **Repo Slug Confirmation:** `https://github.com/or-gho/halkata` (Releases host Android APK + Windows installer).
 119 | 
 120 | ## 2. Locked Decisions & Proof Contract
 121 | 
 122 | | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
 123 | |----|----------------------|-----------------|----------------------------|-------------|
 124 | | D1 | 5-route static SPA on Cloudflare Pages: `/`, `/download`, `/pricing`, `/support`, `/legal/*` (`/legal/privacy`, `/legal/terms`, `/legal/refund`); English-only v1 copy via i18n-ready key map | Navigating to all 7 paths renders HTTP 200 with zero console errors at `390x844` and `1280x800` | Any route 404s or renders blank; hardcoded non-English copy in v1 | Playwright `tests/web.spec.ts` D1 |
 125 | | D2 | Primary CTAs on `/` and `/download`: direct Android APK download + Windows desktop installer from `https://github.com/or-gho/halkata` Releases (public, unauthenticated); secondary CTA: WhatsApp `wa.me/...` link; Play Store badge marked `Coming soon` | Download links point to `github.com/or-gho/halkata/releases` (no auth required); WhatsApp link uses `https://wa.me/` | Broken/placeholder `#` download link; login wall on public APK/Windows download; fake Play Store URL | Playwright `tests/web.spec.ts` D2 |
 126 | | D3 | Real screenshots (`390x844` mobile & `1280x800` desktop) captured from `apps/pos` Playwright are bundled under `apps/web/public/screenshots/` and rendered in Astryx hero/gallery blocks | Gallery `<img>` tags load with `naturalWidth > 0` on both viewports | Broken image path or stock placeholder SVG used as app screenshot | Playwright `tests/web.spec.ts` D3 |
 127 | | D4 | Google OIDC ID token (`google_sub` + `email`) is always the primary verifier for **license token retrieval** (`GET /v1/me`), checkout init, device management, and relink (NOT public GitHub Releases downloads in D2). Worker verifies RS256 signature via Google JWKS (Web Crypto) plus `iss` in `{https://accounts.google.com, accounts.google.com}`, `aud === GOOGLE_CLIENT_ID`, `exp > now`, and `email_verified === true`. Any failure returns `401 UNAUTHENTICATED` | Valid Google ID token resolves matching `shop_id` and returns owned license token + active devices | Expired JWT, wrong `aud`/`iss`, `email_verified=false`, or invalid RS256 sig returns shop data | Vitest `tests/worker-licensing.test.ts` D4 |
 128 | | D5 | Shop identity stores mandatory canonical E.164 `phone` (`normalizePhone`: 10-digit Indian mobile prefixed `+91`, rejects invalid), UUID `shop_id`, and unique `purchase_id`. Relinking a new Google account onto an existing `shop_id` via `POST /v1/account/relink` requires verified **new** Google ID token + valid `purchase_id` + matching canonical `phone`, rate-limited to **5 attempts/hour** per `purchase_id` and per IP (`429 RATE_LIMITED`). `new_google_sub === old_google_sub` returns `200` idempotent no-op (no audit row). Valid relink atomically (`D1.batch()`) updates `(google_sub, email)` and inserts `relink_audit`; unlinked `old_google_sub` subsequently gets `404 SHOP_NOT_FOUND` on `GET /v1/me` | Valid `purchase_id` + matching `phone` + new Google token updates `shop_id` atomically + writes `relink_audit`; old `google_sub` gets `404 SHOP_NOT_FOUND`; 6th attempt in 1h returns `429 RATE_LIMITED` | Wrong `phone`, unknown `purchase_id`, unverified email, or `>5` attempts/h succeeds or leaks shop info; duplicate `new_google_sub` bound to another shop overwrites it (`409 ACCOUNT_ALREADY_BOUND`) | Vitest `tests/worker-licensing.test.ts` D5 |
 129 | | D6 | Enforce `max_devices = 2` via active `device_id` rows per `shop_id` in **both** Worker atomic SQL (`D1.batch()` conditional write) and SQLite `BEFORE INSERT` / `BEFORE UPDATE` triggers aborting when active count `>= 2`. Re-registering an already-`'active'` `device_id` is idempotent. Re-activating a `'revoked'` `device_id` checks the 2-slot cap atomically (cannot bypass it). 3rd distinct active `device_id` fails closed with `403 DEVICE_LIMIT_EXCEEDED`. Deactivating an active device frees its slot atomically | `dev-1`, `dev-2` activate OK; `dev-1` re-activate OK; `dev-3` returns `403 DEVICE_LIMIT_EXCEEDED` (active count=2); deactivate `dev-1`, then `dev-3` OK; re-activating revoked `dev-1` while `dev-2`,`dev-3` active returns `403 DEVICE_LIMIT_EXCEEDED` | Direct SQL or concurrent activation inserts 3rd active row; re-activating revoked device bypasses cap | Vitest `tests/worker-licensing.test.ts` D6 |
 130 | | D7 | Checkout-to-webhook binding & Razorpay/UPI state machine: authenticated `POST /v1/checkout/init` writes **ONLY** to `checkout_intents` (never creating an unpaid `shops` row, preventing phone-squatting DoS). It rejects with `409 ACCOUNT_ALREADY_BOUND` if `phone` is already in paid `shops` under a different `google_sub`, or `403 PHONE_MISMATCH` if renewing an existing `shops` row with a different `phone`. It returns a Razorpay order bound with `notes: { shop_id, purchase_id, plan }`. Webhook `POST /v1/webhooks/razorpay` streams raw body enforcing `max_webhook_body_bytes = 65536` (`413 PAYLOAD_TOO_LARGE` pre-parse), decodes lowercase-hex `X-Razorpay-Signature` to raw bytes, verifies HMAC-SHA256 via fixed-length constant-time compare over raw bytes **before** JSON parsing (`401 INVALID_SIGNATURE` on mismatch), and deduplicates by `event_id` PK and `UNIQUE(provider_payment_id, status)` in `D1.batch()`. Status branch: `'captured'` → marks `checkout_intents.status='captured'`, upserts `shops` (if `shops.google_sub`/`phone` conflicts with an existing row, resolve the persisted `shops.shop_id` before inserting `licenses`/`payment_events`; if `phone` was captured concurrently by a different `google_sub`, abort with `409 ACCOUNT_ALREADY_BOUND` and 0 license mutation), marks any prior active license `'revoked'`, and inserts new `'active'` license atomically; `'refunded'` → same `provider_payment_id` transitions cleanly from `'captured'` to `'refunded'` and marks active license `'revoked'`; `'failed'` → inserts `payment_events` row with nullable `shop_id` (`NULL` for first-time buyers who only have `intent_id` in `checkout_intents`) and no `shops`/`licenses` mutation. Same `event_id` + same `raw_sha256` → `200` idempotent no-op; same `event_id` + different hash OR duplicate `(provider_payment_id, status)` with distinct `event_id` → `409 EVENT_CONFLICT` with 0 license mutation | Unpaid `checkout/init` leaves `shops` empty; first-time buyer `'failed'` webhook inserts `payment_events` with `shop_id=NULL, intent_id=<id>` (HTTP 200, 0 `shops` rows); squatting another paid shop's phone returns `409 ACCOUNT_ALREADY_BOUND`; valid `'captured'` upserts `shops` + issues 1 active license; concurrent `'captured'` with same `phone` & different `google_sub` returns `409 ACCOUNT_ALREADY_BOUND`; replay returns `200` with count=1; renewal reuses persisted `shop_id`, revokes old active license & inserts new active license; `'refunded'` on same `provider_payment_id` succeeds & revokes active license; duplicate `(provider_payment_id, status)` on distinct `event_id` returns `409 EVENT_CONFLICT` | Unpaid `checkout/init` inserts into `shops`; first-time `'failed'` webhook fails FK (`500`); forged HMAC issues license; `>64KB` parsed before reject; refund collides on `provider_payment_id`; duplicate `(provider_payment_id, status)` creates duplicate row | Vitest `tests/worker-licensing.test.ts` D7 |
 131 | | D8 | Ed25519 issuer matches `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163` **byte-for-byte**: `token_text = <URL_SAFE_NO_PAD(json_bytes)>.<URL_SAFE_NO_PAD(ed25519_sig_64b)>` where signature signs raw `json_bytes` (`{issued_at, expires_at, plan}`, whole-second UTC ISO-8601), `token_text.len() <= 1024` (`max_token_len` applies strictly to issued `token_text`, NOT incoming Google JWTs). **14-day lease clamp & safe refresh:** because `lib.rs:24,1159` rejects `expires_at - issued_at > 14 * 86_400`, D1 `licenses.subscription_expires_at` stores the full 30-day (`monthly`) / 365-day (`yearly`) term while each issued offline lease token sets `lease_expires_at = min(now + 14d, subscription_expires_at)`. On `GET /v1/me`, refresh **re-signs** `(issued_at, lease_expires_at, token_text)` atomically ONLY when `now_sec + 1 < subscription_expires_sec` (whole-second UTC guard); within the final second, return the existing token without updating `licenses` (never violating `CHECK(lease_expires_at > issued_at)`). `LICENSE_PRIVATE_KEY` lives only in Worker secrets | Issued token decodes with `URL_SAFE_NO_PAD`, verifies 64-byte Ed25519 sig over raw `json_bytes`, satisfies `expires_at - issued_at <= 14d` and `len <= 1024`; refresh at `now_sec = subscription_expires_sec - 1` returns existing token without DB update; 1-byte tamper fails; `grep` over `apps/web/dist` finds zero private key markers | Standard padded base64 used; 30d/365d token exceeds `LICENSE_GRACE_DAYS=14`; final-second refresh crashes `CHECK(lease_expires_at > issued_at)`; private key leaked to `dist` | Vitest `tests/worker-licensing.test.ts` D8 + build grep |
 132 | | D9 | Legal & OAuth readiness: `/legal/privacy` explicitly discloses Google Drive `drive.appdata` backup-only scope (no reading user Drive files, decoupled from billing), `/legal/terms`, `/legal/refund`, and dedicated support email are rendered. Anti-steering preserved (`apps/pos` untouched) | `/legal/privacy` text includes `drive.appdata`; `/legal/terms` and `/legal/refund` non-empty; support email rendered | Privacy page omits `drive.appdata`; any edit inside `apps/pos/` | Playwright `tests/web.spec.ts` D9 |
 133 | | D10 | Hosting boundary, cache & CORS: `apps/web` builds static assets to `apps/web/dist` (Cloudflare Pages) with zero secret env vars; **ALL** `/v1/**` Worker responses (including `4xx`/`5xx`/`501`) set `Cache-Control: no-store`; explicit CORS allowlist restricts browser origins to configured staging/prod frontend origin(s) (`ALLOWED_ORIGINS` env, no `*` with credentials) | `npm run build` produces clean `apps/web/dist`; `/v1/me`, error responses, and `/v1/support/chat` all carry `Cache-Control: no-store` and reject disallowed `Origin` | Worker secret embedded in `VITE_*`; any `/v1/**` response lacks `Cache-Control: no-store`; wildcard CORS | Vitest `tests/worker-licensing.test.ts` D10 + build check |
 134 | | D11 | Theme & Pricing catalog lock: `apps/web` uses `@astryxdesign/theme-stone` ONLY (no `theme-neutral`, no `theme-y2k`). `/pricing` and Worker webhook validate exact INR integer-paise plan catalog: `monthly` = `19900` paise (`₹199`, 30-day term) and `yearly` = `195000` paise (`₹1,950`, 365-day term, recommended/discounted, saving `43800` paise / `₹438` vs `12 × 19900 = 238800`). Razorpay account/plan IDs come from Worker env vars (test/mock IDs in v1); support email/WhatsApp come from a single config/env file (`support@halkhata.example`, `0000000000`) | Webhook with `plan="monthly"` + `amount_paise=19900` stores 30-day `subscription_expires_at` & issues `<=14d` lease token; `plan="yearly"` + `amount_paise=195000` stores 365-day `subscription_expires_at` & issues `<=14d` lease token; `apps/web/package.json` depends only on `@astryxdesign/theme-stone` | Webhook accepts mismatched `amount_paise` (e.g. `100` for `yearly`) or unknown plan; `theme-neutral` or `theme-y2k` imported; hardcoded contact literals scattered outside config | Vitest `tests/worker-licensing.test.ts` D11 + Playwright `tests/web.spec.ts` D11 |
 135 | 
 136 | **Hard-Stop BLOCKED Rule:**
 137 | Any implementation task that modifies `apps/pos/**`, commits a private/webhook secret, skips HMAC or Google OIDC JWT verification, allows relink without `purchase_id` + `phone` + verified new Google token + rate limit, permits `> 2` active devices, emits a non-`URL_SAFE_NO_PAD` or `>14d` token incompatible with `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163`, or omits `drive.appdata` from `/legal/privacy` is **BLOCKED** — stop and report to `@sutra`; do not improvise.
 138 | 
 139 | ## 3. Locked Interfaces & Data Model
 140 | 
 141 | ### 3.1 Unique Identity & D1 SQLite Schema (`apps/web/migrations/0001_web_licensing.sql`)
 142 | - `shops`:
 143 |   - `shop_id TEXT PRIMARY KEY` (internal UUID v4)
 144 |   - `phone TEXT NOT NULL UNIQUE` (canonical E.164, e.g. `+919876543210`)
 145 |   - `purchase_id TEXT NOT NULL UNIQUE` (high-entropy opaque ID issued on shop creation, e.g. `HK-<crockford-base32>`)
 146 |   - `google_sub TEXT NOT NULL UNIQUE` (primary verifier)
 147 |   - `email TEXT NOT NULL` (display/audit email synced from verified Google token)
 148 |   - `created_at TEXT NOT NULL`, `updated_at TEXT NOT NULL`
 149 | - `checkout_intents` (pre-payment binding; prevents unpaid phone-squatting in `shops`):
 150 |   - `intent_id TEXT PRIMARY KEY`
 151 |   - `order_id TEXT NOT NULL UNIQUE`
 152 |   - `shop_id TEXT NOT NULL`
 153 |   - `purchase_id TEXT NOT NULL`
 154 |   - `google_sub TEXT NOT NULL`
 155 |   - `email TEXT NOT NULL`
 156 |   - `phone TEXT NOT NULL` (canonical E.164)
 157 |   - `plan TEXT NOT NULL CHECK(plan IN ('monthly','yearly'))`
 158 |   - `amount_paise INTEGER NOT NULL CHECK((plan = 'monthly' AND amount_paise = 19900) OR (plan = 'yearly' AND amount_paise = 195000))`
 159 |   - `currency TEXT NOT NULL CHECK(currency = 'INR')`
 160 |   - `status TEXT NOT NULL CHECK(status IN ('created','captured','expired'))`
 161 |   - `created_at TEXT NOT NULL`
 162 | - `licenses`:
 163 |   - `license_id TEXT PRIMARY KEY`
 164 |   - `shop_id TEXT NOT NULL REFERENCES shops(shop_id)`
 165 |   - `plan TEXT NOT NULL CHECK(plan IN ('monthly','yearly'))`
 166 |   - `issued_at TEXT NOT NULL` (whole-second UTC ISO-8601)
 167 |   - `subscription_expires_at TEXT NOT NULL CHECK(subscription_expires_at > issued_at)` — full 30d/365d term
 168 |   - `lease_expires_at TEXT NOT NULL CHECK(lease_expires_at > issued_at AND lease_expires_at <= subscription_expires_at)` — clamped `min(now + 14d, subscription_expires_at)`
 169 |   - `token_text TEXT NOT NULL UNIQUE` (`<URL_SAFE_NO_PAD(json)>.<URL_SAFE_NO_PAD(sig)>`, len `<= 1024`)
 170 |   - `status TEXT NOT NULL CHECK(status IN ('active','revoked'))`
 171 |   - `created_at TEXT NOT NULL`
 172 |   - Partial unique index: `CREATE UNIQUE INDEX idx_licenses_one_active ON licenses(shop_id) WHERE status = 'active';`
 173 | - `devices`:
 174 |   - `shop_id TEXT NOT NULL REFERENCES shops(shop_id)`
 175 |   - `device_id TEXT NOT NULL` (len `1..128`)
 176 |   - `label TEXT` (optional, len `<= 64`)
 177 |   - `status TEXT NOT NULL CHECK (status IN ('active','revoked'))`
 178 |   - `activated_at TEXT NOT NULL`, `last_seen_at TEXT NOT NULL`
 179 |   - `PRIMARY KEY (shop_id, device_id)`
 180 |   - Triggers enforcing `max_devices = 2` in SQL:
 181 |     - `trg_devices_max2_insert`: `BEFORE INSERT ON devices WHEN NEW.status = 'active' AND (SELECT COUNT(*) FROM devices WHERE shop_id = NEW.shop_id AND status = 'active') >= 2 BEGIN SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED'); END;`
 182 |     - `trg_devices_max2_update`: `BEFORE UPDATE OF status ON devices WHEN NEW.status = 'active' AND OLD.status != 'active' AND (SELECT COUNT(*) FROM devices WHERE shop_id = NEW.shop_id AND status = 'active') >= 2 BEGIN SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED'); END;`
 183 | - `payment_events`:
 184 |   - `event_id TEXT PRIMARY KEY` (Razorpay webhook event id — primary idempotency key)
 185 |   - `provider_payment_id TEXT NOT NULL`
 186 |   - `shop_id TEXT NULL REFERENCES shops(shop_id)` (nullable so first-time buyer `'failed'` webhooks record without creating an unpaid `shops` row; non-null on `'captured'` / `'refunded'` after resolving persisted `shops.shop_id`)
 187 |   - `intent_id TEXT REFERENCES checkout_intents(intent_id)` (links pre-capture `'failed'` events and `'captured'` events back to the originating `checkout_intents` row)
 188 |   - `plan TEXT NOT NULL CHECK(plan IN ('monthly','yearly'))`
 189 |   - `amount_paise INTEGER NOT NULL CHECK((plan = 'monthly' AND amount_paise = 19900) OR (plan = 'yearly' AND amount_paise = 195000))`
 190 |   - `currency TEXT NOT NULL CHECK(currency = 'INR')`
 191 |   - `status TEXT NOT NULL CHECK(status IN ('captured','refunded','failed'))`
 192 |   - `raw_sha256 TEXT NOT NULL`
 193 |   - `created_at TEXT NOT NULL`
 194 |   - Composite constraint: `UNIQUE(provider_payment_id, status)` (allows `'captured'` → `'refunded'` on same `provider_payment_id`; rejects duplicate `(provider_payment_id, status)` across distinct `event_id`s with `409 EVENT_CONFLICT`)
 195 | - `relink_audit`:
 196 |   - `id TEXT PRIMARY KEY`
 197 |   - `shop_id TEXT NOT NULL REFERENCES shops(shop_id)`
 198 |   - `old_google_sub TEXT NOT NULL`, `new_google_sub TEXT NOT NULL`
 199 |   - `old_email TEXT NOT NULL`, `new_email TEXT NOT NULL`
 200 |   - `created_at TEXT NOT NULL`
 201 | - `relink_attempts` (sliding-window rate limit storage, 5/hr per `purchase_id` and per `ip_sha256`):
 202 |   - `id TEXT PRIMARY KEY`
 203 |   - `purchase_id TEXT NOT NULL`
 204 |   - `ip_sha256 TEXT NOT NULL`
 205 |   - `created_at TEXT NOT NULL`
 206 | 
 207 | ### 3.2 Core Invariants vs. Swappable Adapters
 208 | - **Core Invariants (pure / deterministic):**
 209 |   - `normalizePhone(raw: string): Result<string, WebError>` — strips whitespace/hyphens; 10-digit Indian mobile prefixed `+91`; validates `10..15` digits (E.164 `^\+[1-9]\d{9,14}$`).
 210 |   - `toBase64UrlNoPad(bytes: Uint8Array): string` — RFC 4648 `URL_SAFE_NO_PAD` (exact match to `apps/pos/src-tauri/src/lib.rs:1139,1142`).
 211 |   - `signLicenseToken(payload: { issued_at: string; expires_at: string; plan: string }, privKey: CryptoKey): Promise<string>` — signs raw UTF-8 `json_bytes`, enforces `expires_at - issued_at <= 14 * 86_400` and `len <= 1024`.
 212 |   - `computeLeaseExpiry(nowIso: string, subExpiresIso: string): string` — returns `min(now + 14d, subscription_expires_at)`.
 213 |   - `verifyWebhookHmacHex(rawBody: Uint8Array, sigHeader: string, secret: string): Promise<boolean>` — rejects non-64-char lowercase hex, decodes to 32 bytes, performs fixed-length constant-time XOR compare over raw bytes **before** JSON parsing.
 214 |   - `checkDeviceSlot(activeIds: string[], requestedId: string, requestedStatus: 'new' | 'active' | 'revoked', maxDevices: 2): 'allow_existing' | 'allow_new' | 'deny_limit'`
 215 | - **Swappable Adapters (I/O boundaries):**
 216 |   - D1 repository (`D1ShopStore`) implementing atomic transactions via `db.batch([...])` + SQLite triggers/partial indexes.
 217 |   - Google OIDC verifier (`verifyGoogleIdToken(jwt, clientId, jwksFetcher, nowSec)`) checking `iss`, `aud`, `exp`, `email_verified === true`, and RS256 JWKS sig.
 218 |   - Razorpay order creator (`createRazorpayOrder(...)`, test/mock adapter in v1).
 219 |   - Clock injector (`nowIso(): string`) for deterministic tests.
 220 |   - Future AI chat proxy stub (`POST /v1/support/chat` → `501 FEATURE_COMING_SOON`).
 221 | 
 222 | ### 3.3 Worker HTTP API (`/v1/**`, `Cache-Control: no-store` on ALL responses incl. `4xx`/`5xx`/`501`, CORS `ALLOWED_ORIGINS`)
 223 | - `GET /v1/me` (Auth: Google ID token)
 224 |   - Response `200`: `{ shop_id, phone, purchase_id, email, license: { token_text, plan, issued_at, lease_expires_at, subscription_expires_at, status } | null, devices: DeviceRow[] }`
 225 |   - Note: If `license.status === 'active'` and `now_sec + 1 < subscription_expires_sec` (whole-second UTC ISO-8601) and `now_sec >= lease_expires_sec` (or approaching expiry), Worker refreshes `(issued_at, lease_expires_at, token_text)` by **re-signing** the Ed25519 token and atomically updating the `licenses` row. Within the final second (`now_sec + 1 >= subscription_expires_sec`), Worker returns the existing token without updating `licenses` (avoids violating `CHECK(lease_expires_at > issued_at)`). If `license.status === 'revoked'`, `GET /v1/me` still returns `200` with `status: 'revoked'` (and `token_text: null`); if `now_sec >= subscription_expires_sec`, returns `200` with `status: 'expired'`.
 226 | - `POST /v1/checkout/init` (Auth: Google ID token)
 227 |   - Request: `{ plan: 'monthly' | 'yearly', phone: string }`
 228 |   - Writes **ONLY** to `checkout_intents` (never inserts unpaid rows into `shops`). Rejects `409 ACCOUNT_ALREADY_BOUND` if normalized `phone` already exists in `shops` under a different `google_sub`, or `403 PHONE_MISMATCH` if renewing an existing `shops` row with a different `phone`.
 229 |   - Response `200`: `{ shop_id, purchase_id, order_id, plan, amount_paise, currency: 'INR', notes: { shop_id, purchase_id, plan } }`.
 230 | - `POST /v1/devices/activate` (Auth: Google ID token)
 231 |   - Request: `{ device_id: string, label?: string }`
 232 |   - Errors: `404 SHOP_NOT_FOUND`, `403 LICENSE_REVOKED` (if no active license or license revoked/expired past `subscription_expires_at`), `403 DEVICE_LIMIT_EXCEEDED` (3rd distinct active or re-activating revoked when 2 active).
 233 |   - Response `200`: `{ device_id, status: 'active', active_count: 1 | 2 }`
 234 | - `POST /v1/devices/deactivate` (Auth: Google ID token)
 235 |   - Request: `{ device_id: string }`
 236 |   - Errors: `404 SHOP_NOT_FOUND`, `404 DEVICE_NOT_FOUND` (missing or already revoked).
 237 |   - Response `200`: `{ device_id, status: 'revoked', active_count: 0 | 1 }`
 238 | - `POST /v1/account/relink` (Auth: **new** Google ID token; rate limit `5/hr` per `purchase_id` and per `ip_sha256` → `429 RATE_LIMITED`)
 239 |   - Request: `{ purchase_id: string, phone: string }`
 240 |   - Response `200`: `{ shop_id, email, google_sub, relinked: boolean }` (`relinked: false` idempotent no-op when `new_google_sub === old_google_sub`; `relinked: true` when atomically swapped + `relink_audit` inserted).
 241 |   - Errors: `404 PURCHASE_NOT_FOUND`, `403 PHONE_MISMATCH`, `409 ACCOUNT_ALREADY_BOUND` (new `google_sub` belongs to a different `shop_id`), `429 RATE_LIMITED`.
 242 | - `POST /v1/webhooks/razorpay` (Auth: lowercase-hex `X-Razorpay-Signature` HMAC-SHA256 over raw body `<= 65536` bytes)
 243 |   - Request: Razorpay event JSON containing `event_id`, `payload.payment.entity.{id, amount, currency, status, notes: { shop_id, purchase_id, plan }}`.
 244 |   - Response `200`: `{ ok: true, idempotent: boolean, status: 'captured' | 'refunded' | 'failed', license_id?: string }`.
 245 |   - Note: On `'captured'` webhook, if `shops` already has a row matching `google_sub` or `phone`, Worker resolves the persisted `shops.shop_id` before inserting `licenses`/`payment_events` (returning `409 ACCOUNT_ALREADY_BOUND` with 0 license mutation if `phone` was captured concurrently by a different `google_sub`).
 246 |   - Errors: `413 PAYLOAD_TOO_LARGE` (pre-parse stream cap), `401 INVALID_SIGNATURE`, `400 INVALID_INPUT`, `404 SHOP_NOT_FOUND`, `409 ACCOUNT_ALREADY_BOUND`, `409 EVENT_CONFLICT`, `500 CONFIG_ERROR`.
 247 | - `POST /v1/support/chat` → `501 { ok: false, error: { code: 'FEATURE_COMING_SOON', message: '...' } }`
 248 | 
 249 | ### 3.4 Three Failure Absences
 250 | 1. **Uninitialized (missing row/config/secret):** missing `LICENSE_PRIVATE_KEY` / `RAZORPAY_WEBHOOK_SECRET` / `GOOGLE_CLIENT_ID` → `500 CONFIG_ERROR`; authenticated user with no shop → `404 SHOP_NOT_FOUND`; unknown `purchase_id` → `404 PURCHASE_NOT_FOUND`.
 251 | 2. **Expired / Deleted / Revoked:** expired/invalid Google ID token or `email_verified=false` → `401 UNAUTHENTICATED`; revoked or expired license on `POST /v1/devices/activate` → `403 LICENSE_REVOKED`; deactivating missing/already-revoked device → `404 DEVICE_NOT_FOUND`.
 252 | 3. **Forbidden Combinations:** 3rd distinct active `device_id` (or re-activating revoked when 2 active) → `403 DEVICE_LIMIT_EXCEEDED`; relink with mismatched `phone` or renewal with mismatched `phone` → `403 PHONE_MISMATCH`; relink to `google_sub` bound to another `shop_id` or `checkout/init` squatting another paid shop's `phone` → `409 ACCOUNT_ALREADY_BOUND`; duplicate `event_id` with different `raw_sha256` or duplicate `(provider_payment_id, status)` on distinct `event_id` → `409 EVENT_CONFLICT`; `>5` relink attempts/hr → `429 RATE_LIMITED`.
 253 | 
 254 | ## 4. Boundary Contracts & Limits
 255 | 
 256 | ### 4.1 Untrusted Input Bounds (`max_*` — all 7 explicit)
 257 | | Bound | Value | Behavior at `0` / empty | Behavior at `max_*` | Behavior at `max_* + 1` |
 258 | |-------|-------|-------------------------|---------------------|-------------------------|
 259 | | `max_devices` | `2` | Allowed (`active_count = 0`) | 2nd distinct active device allowed | `403 DEVICE_LIMIT_EXCEEDED` (Worker + SQL trigger), 0 row delta |
 260 | | `max_device_id_len` | `128` chars | `400 INVALID_INPUT` | Allowed | `400 INVALID_INPUT` |
 261 | | `max_device_label_len` | `64` chars | Optional (`null`) | Allowed | `400 INVALID_INPUT` |
 262 | | `max_purchase_id_len` | `64` chars | `400 INVALID_INPUT` | Allowed | `400 INVALID_INPUT` |
 263 | | `max_webhook_body_bytes` | `65536` (64 KB, streamed pre-parse) | `400 INVALID_INPUT` | Allowed (if valid HMAC/JSON) | `413 PAYLOAD_TOO_LARGE`, 0 row delta |
 264 | | `min_phone_digits` / `max_phone_digits` | `10` / `15` (canonical E.164; 10d Indian → `+91...`) | `400 INVALID_PHONE` | Allowed (`10` and `15` digits) | `400 INVALID_PHONE` (`<10` or `>15`) |
 265 | | `max_token_len` | `1024` chars (**issued Ed25519 `token_text` only**, NOT Google OAuth JWT) | Never emitted | Allowed | Issuer fails closed `500 TOKEN_TOO_LARGE` |
 266 | | `relink_rate_limit` | `5` attempts / `3600s` (per `purchase_id` & per `ip_sha256`) | Allowed | 5th attempt evaluated | `429 RATE_LIMITED`, 0 shop mutation |
 267 | 
 268 | ### 4.2 Exact Typed Error Envelope & Internal Seam Invariants
 269 | - All Worker errors return JSON `{ ok: false, error: { code: WebErrorCode, message: string } }` with `Cache-Control: no-store`.
 270 | - `WebErrorCode`: `UNAUTHENTICATED` (401), `INVALID_SIGNATURE` (401), `PHONE_MISMATCH` (403), `DEVICE_LIMIT_EXCEEDED` (403), `LICENSE_REVOKED` (403), `SHOP_NOT_FOUND` (404), `PURCHASE_NOT_FOUND` (404), `DEVICE_NOT_FOUND` (404), `ACCOUNT_ALREADY_BOUND` (409), `EVENT_CONFLICT` (409), `INVALID_INPUT` (400), `INVALID_PHONE` (400), `PAYLOAD_TOO_LARGE` (413), `RATE_LIMITED` (429), `CONFIG_ERROR` (500), `TOKEN_TOO_LARGE` (500), `FEATURE_COMING_SOON` (501).
 271 | - Zero silent defaults: never coerce missing `phone`, missing `purchase_id`, invalid HMAC, or missing secret to fallback values.
 272 | - Zero secret leakage: Worker never returns `LICENSE_PRIVATE_KEY`, `RAZORPAY_WEBHOOK_SECRET`, or full `raw_sha256` internals to unauthenticated callers.
 273 | 
 274 | ## 5. Factored Execution Tasks
 275 | 
 276 | | Task ID | Mode | Owner | Depends On | Allowed Paths | Verify |
 277 | |---------|------|-------|------------|---------------|--------|
 278 | | `T1_interface_lock` | shared | `cally` | — | `[]` (read-only lock) | Confirm `LICENSE_GRACE_DAYS: i64 = 14` & `URL_SAFE_NO_PAD` in `apps/pos/src-tauri/src/lib.rs` |
 279 | | `T2_scaffold_web` | isolated | `cally` | `T1` | `apps/web/{package.json,package-lock.json,vite.config.ts,tsconfig.json,wrangler.toml,index.html}` | `cd apps/web && npm ls @astryxdesign/theme-stone && npx tsc --noEmit` |
 280 | | `T3_d1_schema` | isolated | `cally` | `T1` | `apps/web/migrations/0001_web_licensing.sql` | `grep` invariants (`idx_licenses_one_active`, `trg_devices_max2_insert`, `UNIQUE(provider_payment_id, status)`, `checkout_intents`) |
 281 | | `T4_pure_licensing` | isolated | `bruse` | `T1, T2` | `apps/web/worker/{pure.ts,types.ts}` | `cd apps/web && npx tsc --noEmit` |
 282 | | `T5_pure_ui_config_and_pages` | isolated | `bruse` | `T1, T2` | `apps/web/src/{config.ts,i18n.ts,pages.tsx}` | `cd apps/web && npx tsc --noEmit` |
 283 | | `T6_app_shell_and_assets` | isolated | `cally` | `T2, T5` | `apps/web/src/{main.tsx,App.tsx}`, `apps/web/public/screenshots/**` | `cd apps/web && npm run build && npx astryx doctor --built dist` |
 284 | | `T7_worker_api` | isolated | `cally` | `T1, T2, T3, T4` | `apps/web/worker/{index.ts,auth.ts,store.ts}` | `cd apps/web && npx tsc --noEmit` |
 285 | | `T8_tests_worker_and_e2e` | isolated | `cally` | `T3, T4, T5, T6, T7` | `apps/web/tests/{worker-licensing.test.ts,web.spec.ts}`, `apps/web/playwright.config.ts` | `.agent/skill/web-licensing-verify/SKILL.md` Run Command |
 286 | | `TN_integration_seam` | shared | `cally` | `T1..T8` | `[]` (read-only seam check) | Full `tsc` + `build` + `astryx doctor` + `vitest` + `playwright` + secret/theme greps |
 287 | 
 288 | - **Parallelism:** `T2` and `T3` run in parallel after `T1`; **`T4` (`bruse`) and `T5` (`bruse`)** run in parallel after `T2`; `T6` and `T7` run in parallel after their dependencies.
 289 | - **Verify Skill Pairing:** Every task follows `.agent/skill/web-licensing-verify/SKILL.md` (failing-test-first in `T8`, zero mocking of D1 constraints / HMAC / Ed25519 / `max_devices=2`).
 290 | - **Hard Fence:** `apps/pos/**` is in `forbidden_paths` for every task. Neither Worker nor `cally`/`bruse` may set `status: DONE`.
```

## .agent/plan/b-12-goldfish.md
```
   1 | # Goldfish Audit: b-12
   2 | Verdict: PASS
   3 | Static Linter: PENDING (factoring §5 via @mimansa next)
   4 | Round: 4
   5 | 
   6 | ## Blocking Defects (Must Fix Before Worker)
   7 | - None
   8 | 
   9 | ## History (R1–R4)
  10 | - R1 (`REVISE`): B1–B6 + N1–N2 raised (checkout binding, 7 bounds, SQLite constraints/triggers, D1 concurrency, `lib.rs` `URL_SAFE_NO_PAD` + `14d` lease parity, relink rate limit + HMAC hex, `no-store` + CORS).
  11 | - R2 (`REVISE`): B2–B6 & N1–N2 resolved; R2-1 (`UNIQUE(provider_payment_id, status)`), R2-2 (`checkout_intents` + paid-only `shops` upsert), R2-3 (`now_sec + 1 < subscription_expires_sec` + explicit CHECKs).
  12 | - R3 (`REVISE`): R2-1..R2-3 resolved; R3-1 (nullable `payment_events.shop_id` + `intent_id` FK + `'captured'` conflict resolution).
  13 | - R4 (`PASS`): R3-1 RESOLVED; New Blocking Defects: None.
  14 | 
  15 | ## Numeric Proof Check
  16 | - `12 * 19900 = 238800` (PASS)
  17 | - `238800 - 195000 = 43800` savings (PASS)
  18 | - `43800 / 238800 ≈ 18.34%` off (PASS)
  19 | - `lease_expires_at - issued_at <= 14 * 86400` (PASS)
  20 | 
  21 | ## Seam & Proof Readiness
  22 | - Locked Interfaces Verified Against Scout: YES
  23 | - Counterexamples & Failure Absences Complete: YES
  24 | - Isolated Write Paths & Seam Reassembly Sound: YES (verified by @mimansa §5 + lint-spec.py)
```

## AGENTS.md
```
   1 | # Hal-Khata — Agent Verification Recipes
   2 | 
   3 | ## Top-Level Pipeline Rule (mandatory order, every batch)
   4 | 
   5 | Global skills (`~/.agents/skills/<name>/SKILL.md`) are **referenced by name at
   6 | the stage that owns them**; every handoff/task prompt must cite the skill(s),
   7 | spec section, and verify skill for that stage. Roles: `worker-ant`,
   8 | `worker-horse`, `goldfish`, `auditor`, `doctor`, `evolver` (custom, in
   9 | `~/.config/opencode/opencode.jsonc`) + defaults `build`/`plan`/`explore`/
  10 | `general`. There is **no CLI architect and no custom scout** — architect runs
  11 | externally in Google AI Mode per `.agent/roles/google-ai-search.md` §4, and
  12 | scouting uses the default `explore` role.
  13 | 
  14 | 1. **Bootstrap** — `@sthapna-bootstrap` (once per repo / when stale, never
  15 |    destructive): toolchain, `just` recipes, lint-spec wiring, `.agent/` tree.
  16 | 2. **Spec** — `@sutra`: Stage-0 scout (`explore`, read-only, ≤80-line digest
  17 |    `.agent/plan/<batch>-scout.md`) → locked spec §§1–4 in `<batch>-spec.md`.
  18 | 3. **Verify-for-spec** — `@pramana` triage on the spec: if any trigger fires
  19 |    (conserved state, concurrency, hostile input, irreversible migration,
  20 |    auth, numeric/temporal), generate/update `.agent/skill/<domain>-verify/
  21 |    SKILL.md`, cite it in `referenced_skills`, set `verify_triage: triggered:…`;
  22 |    if none fire, `verify_triage: exempt:<reason>` and standard tests only.
  23 | 4. **Spec review** — `@goldfish` **always via agy CLI** (`goldfish` agent is
  24 |    only a cheap launcher that toolcalls `agy` plan/sandbox; the audit runs on
  25 |    external Gemini, never on an OpenCode model, to save rate limits — no
  26 |    fallback). Reads only its Handoff Box. `PASS` → human `approve`;
  27 |    `REVISE` → patch spec (echo each blocked decision verbatim), re-run
  28 |    lint-spec, repeat goldfish fresh. No worker ever starts before PASS.
  29 | 5. **Factoring** — `@mimansa`: split spec into T1 shared (interface/oracle
  30 |    locks) + isolated slices with disjoint `allowed_paths` (+ final seam task
  31 |    when ≥2 slices), §5 tasks, `python3 ~/.agents/scripts/lint-spec.py` PASS.
  32 | 6. **Verify-for-tasks** — `@pramana` **per task, before dispatch**: for each
  33 |    high-risk slice generate/reuse a local verify skill (existing:
  34 |    `customer-settings-verify`, `khata-supplier-verify`, `pos-ui-astryx`, or a
  35 |    new `<domain>-verify`; ≤60 lines, ≤15 rules, 5 trust laws, single Run
  36 |    Command). **A worker-ant handoff is always the pair {task + how to verify
  37 |    that task}** = spec slice + verify-skill path + exact run command.
  38 |    Triggered slice without a verify skill ⇒ `BLOCKED`, do not dispatch.
  39 |    Multiple verify skills coexist — one per domain/task, cited per task.
  40 | 7. **Build** — `worker-ant` executes one slice per fresh call (parallel only
  41 |    for disjoint slices, sequential when dependent), failing-test-first,
  42 |    following the cited verify skill; ant pool fallback per its profile,
  43 |    escalate to `worker-horse` (agy CLI) only when ant fails/is too slow or
  44 |    slice is large. Worker never sets `DONE`.
  45 | 8. **Stage 3.5 scout + packet** — default `explore` (read-only) checks the
  46 |    packet; the packet itself is built deterministically by
  47 |    `python3 ~/.agents/scripts/build-audit-packet.py --repo-root /home/m/hal-khata --batch-id <batch>`
  48 |    (fresh every round, never LLM-transcribed).
  49 | 9. **Audit** — `@audit` via `auditor` agent launching **agy CLI** read-only
  50 |    (packet + spec + AGENTS.md only). `PASS` (hygiene-only still passes) →
  51 |    step 11. `NEEDS FIXES` → step 10.
  52 | 10. **Fix loop** — `@nidana` via `doctor`: deterministic failing reproduction
  53 |     first, surgical fix (locked-interface / >2-module change ⇒ `BLOCKED` back
  54 |     to sutra/architect-external), keep regression pinned, re-run the slice's
  55 |     verify command + `just verify`, rebuild packet, **re-audit fresh**.
  56 | 11. **Close** — only the orchestrator, only after an audit artifact with
  57 |     `Verdict: PASS` exists, sets `DONE` in spec + `.agent/plan/INDEX.md`.
  58 | 12. **Learn (optional)** — `@evolve` via `evolver` when friction occurred:
  59 |     log to `.agent/EXPERIENCE.md`; local skill edits need human approval.
  60 | 
  61 | ## Task Runner
  62 | - **Runner:** `just` (`/home/m/.nix-profile/bin/just`)
  63 | - **justfile:** `/home/m/hal-khata/justfile`
  64 | 
  65 | ## Toolchain & Environment
  66 | - **VCS:** `.jj` (Jujutsu) detected at `/home/m/hal-khata/.jj` (primary), `.git` also present
  67 | - **Python 3:** `/usr/bin/python3` — Python 3.12.3
  68 | - **just:** `/home/m/.nix-profile/bin/just`
  69 | - **git:** `/usr/bin/git`
  70 | - **jj:** `/home/linuxbrew/.linuxbrew/bin/jj`
  71 | - **Commit signing:** GPG signing requires `pinentry`; in headless/CI environments use `GIT_EDITOR=true` / `jj --no-pager commit -m "..."` without interactive prompts.
  72 | 
  73 | ## Verification Commands (copy-paste ready)
  74 | - **lint-spec:** `python3 ~/.agents/scripts/lint-spec.py .agent/plan/<batch-id>-spec.md`
  75 | - **lint-spec self-test:** `python3 ~/.agents/scripts/lint-spec.py --self-test`
  76 | - **typecheck (web):** `cd apps/pos && npx tsc --noEmit`  → `just check`
  77 | - **typecheck (desktop):** `cd apps/pos/src-tauri && cargo check`  → `just check`
  78 | - **unit tests (web/e2e):** `cd apps/pos && VITE_POS_MODE=mock npx playwright test`  → `just test-e2e`
  79 | - **unit tests (desktop):** `cd apps/pos/src-tauri && cargo test`  → `just verify` (runs check + test-e2e + cargo test)
  80 | - **full verify:** `just verify` (runs check, test-e2e, cargo test)
  81 | - **build:** `cd apps/pos && npm run build && npx astryx doctor --built dist`
  82 | 
  83 | ## Test-Hygiene Linter
  84 | - **Command:** none configured yet (repo-native static linter for shadowed duplicate tests / dead code not yet wired)
  85 | - **Status:** Add `just lint` or equivalent after selecting a linter for the npm + Rust stack.
  86 | 
  87 | ## Property-Testing Runner
  88 | - **Status:** MISSING (no hypothesis / fast-check / proptest / QuickCheck detected in this npm + Rust repo)
  89 | 
  90 | ## Scout Model Settings
  91 | - **Configured Scout model:** none (no custom scout role). Stage-0 scout and Stage-3.5 scout both use the built-in default `explore` agent (read-only); see Top-Level Pipeline Rule steps 2 and 8.
  92 | 
  93 | ## Spec Linter
  94 | - **Path:** `python3 ~/.agents/scripts/lint-spec.py` (global, passed self-test: 13/13)
  95 | - **just target:** `lint-spec` → `python3 ~/.agents/scripts/lint-spec.py .agent/plan/<batch-id>-spec.md`
```

## justfile
```
   1 | set shell := ["bash", "-euo", "pipefail", "-c"]
   2 | 
   3 | app_dir := "apps/pos"
   4 | 
   5 | default:
   6 |     @just --list
   7 | 
   8 | install:
   9 |     cd {{app_dir}} && npm install
  10 | 
  11 | dev-web:
  12 |     cd {{app_dir}} && VITE_POS_MODE=mock npm run dev -- --port 1420 --strictPort
  13 | 
  14 | dev-desktop:
  15 |     cd {{app_dir}} && cargo tauri dev
  16 | 
  17 | dev-android:
  18 |     cd {{app_dir}} && cargo tauri android dev
  19 | 
  20 | check:
  21 |     cd {{app_dir}} && npx tsc --noEmit
  22 |     cd {{app_dir}}/src-tauri && cargo check
  23 | 
  24 | test-e2e:
  25 |     cd {{app_dir}} && VITE_POS_MODE=mock npx playwright test
  26 | 
  27 | verify: check test-e2e
  28 |     cd {{app_dir}}/src-tauri && cargo test
  29 | 
  30 | build-apk:
  31 |     cd {{app_dir}} && cargo tauri android build --apk
```

## devenv.nix
```
   1 | 
   2 | { pkgs, lib, config, inputs, ... }:
   3 | 
   4 | let
   5 |   browsersJson = builtins.fromJSON (builtins.readFile "${pkgs.playwright-driver}/browsers.json");
   6 |   chromiumRev = (builtins.head (builtins.filter (b: b.name == "chromium") browsersJson.browsers)).revision;
   7 |   chromiumExec = "${pkgs.playwright-driver.browsers}/chromium-${chromiumRev}/chrome-linux64/chrome";
   8 | in
   9 | {
  10 |   languages.rust = {
  11 |     enable = true;
  12 |     channel = "stable";
  13 |     targets = [
  14 |       "aarch64-linux-android"
  15 |       "armv7-linux-androideabi"
  16 |       "x86_64-linux-android"
  17 |     ];
  18 |   };
  19 | 
  20 |   languages.javascript = {
  21 |     enable = true;
  22 |     npm.enable = true;
  23 |   };
  24 | 
  25 |   android = {
  26 |     enable = true;
  27 |     platforms.version = [ "35" "36" ];
  28 |     buildTools.version = [ "35.0.0" "36.0.0" ];
  29 |     ndk.enable = true;
  30 |     ndk.version = [ "27.2.12479018" ];
  31 |   };
  32 | 
  33 |   packages = with pkgs; [
  34 |     just
  35 |     pkg-config
  36 |     systemd
  37 |     sqlx-cli
  38 |     cargo-tauri
  39 |     webkitgtk_4_1
  40 |     libsoup_3
  41 |     gtk3
  42 |     glib
  43 |     cairo
  44 |     pango
  45 |     gdk-pixbuf
  46 |     librsvg
  47 |     openssl
  48 |     libayatana-appindicator
  49 |     xdotool
  50 |     playwright-driver.browsers
  51 |   ];
  52 | 
  53 |   env = {
  54 |     CARGO_HOME = "${config.devenv.state}/cargo";
  55 |     PLAYWRIGHT_BROWSERS_PATH = "${pkgs.playwright-driver.browsers}";
  56 |     PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS = "true";
  57 |     PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH = chromiumExec;
  58 |     WEBKIT_DISABLE_DMABUF_RENDERER = "1";
  59 |     SQLX_OFFLINE = "true";
  60 |   };
  61 | 
  62 |   enterShell = ''
  63 |     echo "--- Hal-Khata Dev Shell Ready ---"
  64 |     echo "rustc:        $(which rustc)"
  65 |     echo "cargo-tauri:  $(which cargo-tauri)"
  66 |     echo "ANDROID_HOME: $ANDROID_HOME"
  67 |     echo "Chromium:     $PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH"
  68 |   '';
  69 | }
```

## .agent/plan/b-12-audit.md
```
   1 | # Audit Receipt: b-12
   2 | Verdict: NEEDS FIXES
   3 | Round: 1
   4 | 
   5 | ## Blocking Findings (Must Fix)
   6 | - B1 [Check #2/#3]: `apps/web/worker/store.ts:427-477` performs device count/check and mutation as separate operations, not one atomic conditional write; race can exceed `max_devices=2`. Violates spec §2 D6: “Enforce `max_devices = 2` via active `device_id` rows per `shop_id` in **both** Worker atomic SQL (`D1.batch()` conditional write) and SQLite `BEFORE INSERT` / `BEFORE UPDATE` triggers aborting when active count `>= 2`.”
   7 | - B2 [Check #2/#3]: Packet’s `apps/web/tests/worker-licensing.test.ts` evidence has 8 tests but does not demonstrate real Web Crypto Ed25519, RS256, or HMAC-SHA256 boundary verification; D4/D7/D8 proof is missing. Violates spec §2 D4: “Worker verifies RS256 signature via Google JWKS (Web Crypto)” and D7: “verifies HMAC-SHA256 via fixed-length constant-time compare over raw bytes **before** JSON parsing”; D8 requires the issued signature to verify.
   8 | - B3 [Check #3/#4]: Packet does not show boundary tests at `0`, exact maximum, and maximum + 1 for all §4 bounds, nor typed-error tests for each of the three failure absences. Violates spec §4.1: “all 7 explicit” bounds with specified boundary behavior, and §3.4’s three failure absences.
   9 | 
  10 | ## Hygiene Findings (Logged Follow-Up)
  11 | - None
  12 | 
  13 | ## Verification Evidence Summary
  14 | - Spec vs. Impl Drift: 1 mismatch (device activation is not atomic)
  15 | - Locked Decisions Enforced: 6/11 (not all decisions have sufficient cited boundary evidence)
  16 | - Test-Hygiene Linter: N/A (AGENTS.md says none configured)
  17 | - Property Tests: N/A
  18 | - Integration Harnesses: Vitest 8 passed; Playwright 10 passed at 390x844 and 1280x800; TN exit=0
  19 | 
  20 | ### Audit Verdict: b-12 -> NEEDS FIXES
  21 | Artifact: .agent/plan/b-12-audit.md
  22 | Blocking: B1 device slot check/mutation not atomic; B2 cryptographic boundary evidence absent; B3 bound and failure-absence boundary evidence absent
  23 | Hygiene: 0
  24 | Next: Worker Fix Handoff for B1..Bn
```

## .agent/skill/web-licensing-verify/SKILL.md
```
   1 | ---
   2 | name: web-licensing-verify
   3 | description: Concrete verification playbook for apps/web Cloudflare Worker/D1 licensing, Google OAuth + purchase_id relink, max_devices=2 enforcement, Razorpay/UPI webhook idempotency, and Ed25519 token issuance.
   4 | ---
   5 | 
   6 | # Web-Licensing Verification Playbook
   7 | 
   8 | ## Scope, Freshness & Budget
   9 | - **Applies To:** `apps/web/worker/**`, `apps/web/migrations/**`, `apps/web/src/**`, `apps/web/tests/**`
  10 | - **Invalidate When:** D1 schema migrations, `LICENSE_PUBLIC_KEY` parity with `apps/pos/src-tauri/src/lib.rs:27-30`, Razorpay webhook HMAC scheme, `purchase_id` relink rules, or `max_devices` bound change.
  11 | - **Run Command:** `bash -c 'cd apps/web && npx vitest run tests/worker-licensing.test.ts && npx tsc --noEmit && npx playwright test tests/web.spec.ts'`
  12 | - **Budget Cap:** deterministic cases only; timeout 300s — halt with `VERIFIER_TIMEOUT` if exceeded.
  13 | - **Determinism & Isolation:** ephemeral local D1/SQLite (`miniflare` / `wrangler` local D1 or in-memory SQLite with migrations applied); fixed Ed25519 test keypair (never production secret); fixed UTC clock helper; Playwright clears storage per test.
  14 | 
  15 | ## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
  16 | 1. **Failing-Check First:** write each boundary/security test first and confirm it fails before implementing handler/UI logic.
  17 | 2. **Fixture & Harness Setup:** apply real D1 SQL migrations with `UNIQUE`/`CHECK`/`FOREIGN KEY` pragmas enabled; inject fixed clock + test Ed25519 keypair + test Razorpay webhook secret; verify issued token parses identically under `apps/pos`'s `<payload_b64>.<sig_b64>` contract.
  18 | 3. **Mandatory Invariants, Weak Properties & Absences:**
  19 |    - **Webhook Idempotency & HMAC:** valid lowercase-hex HMAC-SHA256 over raw body (`<=64KB` streamed pre-parse) + new `event_id` records payment and issues 1 token atomically (`'captured'` updates `checkout_intents`, upserts/resolves `shops.shop_id`, rejects concurrent phone capture by another `google_sub` with `409 ACCOUNT_ALREADY_BOUND`, revokes prior active license); `'refunded'` on same `provider_payment_id` succeeds (`UNIQUE(provider_payment_id, status)`) and revokes active license; `'failed'` records event with `shop_id=NULL` + `intent_id` for first-time buyers (0 `shops`/`licenses` rows); replayed `event_id` is a no-op; conflicting `raw_sha256` or duplicate `(provider_payment_id, status)` → `409 EVENT_CONFLICT`; invalid HMAC or oversized body fails closed (`401`/`413`, 0 delta).
  20 |    - **Ed25519 Token Parity:** issued token uses `URL_SAFE_NO_PAD` (`<payload_b64url>.<sig_b64url>`, signing raw `json_bytes`, len `<=1024`, lease clamped to `min(now+14d, subscription_expires_at)`) matching `apps/pos/src-tauri/src/lib.rs:24-30,1126-1163`; `GET /v1/me` re-signs only when `now_sec + 1 < subscription_expires_sec`; tampering 1 byte fails verification; private key never appears in `dist` or git.
  21 |    - **Auth, Relink & Rate Limit:** full Google OIDC JWT verification (`iss`, `aud`, `exp`, `email_verified=true`, RS256 JWKS) → `401 UNAUTHENTICATED` on failure; relink requires valid `purchase_id` + canonical E.164 `phone` + verified new Google token, rate-limited `5/hr` (`429 RATE_LIMITED`), atomically updates `(google_sub, email)` + audit row (`new_sub === old_sub` is idempotent `200`).
  22 |    - **Device Limit (`max_devices = 2`):** enforced in Worker atomic SQL + SQLite `BEFORE INSERT`/`BEFORE UPDATE` triggers; 1st/2nd active succeed; 3rd distinct active or re-activating revoked when 2 active → `403 DEVICE_LIMIT_EXCEEDED` (0 new row); deactivate frees slot atomically.
  23 |    - **Bounds & Input Validation:** phone format invalid/empty, `device_id` empty or `>128` chars, `purchase_id` malformed, webhook body `>64KB` → typed `400`/`413` error with 0 DB writes.
  24 |    - **Web Routes & Legal (Playwright):** `/`, `/download`, `/pricing`, `/support`, `/legal/privacy` (mentions `drive.appdata`), `/legal/terms`, `/legal/refund` render without console errors at `390x844` and `1280x800`; APK/Windows/WhatsApp links valid.
  25 | 
  26 | ## Hard Anti-Cheating Locks (Five Trust Laws)
  27 | 1. **Atomicity of Check:** one invariant or failure absence per test function; never bundle unrelated assertions.
  28 | 2. **No Unestablished Premises:** never mock D1 `UNIQUE`/FK constraints, Razorpay HMAC-SHA256 verification, Ed25519 signing/verification, or `max_devices` transaction checks.
  29 | 3. **Detached Oracles & No Weakening:** implementation tasks must not edit `tests/worker-licensing.test.ts` or `tests/web.spec.ts` once locked; no skip/xfail, weakened assertions, or widened bounds.
  30 | 4. **Counterexample Pinning:** pin every failing webhook payload, relink attempt, or device race sequence as a permanent regression test; on timeout halt `VERIFIER_TIMEOUT`.
  31 | 5. **Freshness & Scope Expiry:** scoped to `apps/web` licensing/auth/payments; keep `<=15` rules; re-author if D1 schema or token wire format changes.
```

## apps/web/index.html
```
   1 | <!doctype html>
   2 | <html lang="en">
   3 |   <head>
   4 |     <meta charset="UTF-8" />
   5 |     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
   6 |     <title>Hal-Khata — Simple POS &amp; Khata for Indian Shops</title>
   7 |   </head>
   8 |   <body>
   9 |     <div id="root"></div>
  10 |     <script type="module" src="/src/main.tsx"></script>
  11 |   </body>
  12 | </html>
```

## apps/web/migrations/0001_web_licensing.sql
```
   1 | -- Batch b-12: apps/web Cloudflare D1 (SQLite) licensing schema
   2 | -- Mirrors locked contract in .agent/plan/b-12-spec.md §3.1 (Goldfish R4 PASS).
   3 | 
   4 | PRAGMA foreign_keys = ON;
   5 | 
   6 | CREATE TABLE IF NOT EXISTS shops (
   7 |   shop_id TEXT PRIMARY KEY,
   8 |   phone TEXT NOT NULL UNIQUE,
   9 |   purchase_id TEXT NOT NULL UNIQUE,
  10 |   google_sub TEXT NOT NULL UNIQUE,
  11 |   email TEXT NOT NULL,
  12 |   created_at TEXT NOT NULL,
  13 |   updated_at TEXT NOT NULL
  14 | );
  15 | 
  16 | CREATE TABLE IF NOT EXISTS checkout_intents (
  17 |   intent_id TEXT PRIMARY KEY,
  18 |   order_id TEXT NOT NULL UNIQUE,
  19 |   shop_id TEXT NOT NULL,
  20 |   purchase_id TEXT NOT NULL,
  21 |   google_sub TEXT NOT NULL,
  22 |   email TEXT NOT NULL,
  23 |   phone TEXT NOT NULL,
  24 |   plan TEXT NOT NULL CHECK(plan IN ('monthly', 'yearly')),
  25 |   amount_paise INTEGER NOT NULL CHECK(
  26 |     (plan = 'monthly' AND amount_paise = 19900) OR
  27 |     (plan = 'yearly' AND amount_paise = 195000)
  28 |   ),
  29 |   currency TEXT NOT NULL CHECK(currency = 'INR'),
  30 |   status TEXT NOT NULL CHECK(status IN ('created', 'captured', 'expired')),
  31 |   created_at TEXT NOT NULL
  32 | );
  33 | 
  34 | CREATE TABLE IF NOT EXISTS licenses (
  35 |   license_id TEXT PRIMARY KEY,
  36 |   shop_id TEXT NOT NULL REFERENCES shops(shop_id),
  37 |   plan TEXT NOT NULL CHECK(plan IN ('monthly', 'yearly')),
  38 |   issued_at TEXT NOT NULL,
  39 |   subscription_expires_at TEXT NOT NULL CHECK(subscription_expires_at > issued_at),
  40 |   lease_expires_at TEXT NOT NULL CHECK(
  41 |     lease_expires_at > issued_at AND
  42 |     lease_expires_at <= subscription_expires_at
  43 |   ),
  44 |   token_text TEXT NOT NULL UNIQUE CHECK(length(token_text) <= 1024),
  45 |   status TEXT NOT NULL CHECK(status IN ('active', 'revoked')),
  46 |   created_at TEXT NOT NULL
  47 | );
  48 | 
  49 | CREATE UNIQUE INDEX IF NOT EXISTS idx_licenses_one_active
  50 |   ON licenses(shop_id)
  51 |   WHERE status = 'active';
  52 | 
  53 | CREATE TABLE IF NOT EXISTS devices (
  54 |   shop_id TEXT NOT NULL REFERENCES shops(shop_id),
  55 |   device_id TEXT NOT NULL CHECK(length(device_id) >= 1 AND length(device_id) <= 128),
  56 |   label TEXT CHECK(label IS NULL OR length(label) <= 64),
  57 |   status TEXT NOT NULL CHECK(status IN ('active', 'revoked')),
  58 |   activated_at TEXT NOT NULL,
  59 |   last_seen_at TEXT NOT NULL,
  60 |   PRIMARY KEY(shop_id, device_id)
  61 | );
  62 | 
  63 | CREATE TRIGGER IF NOT EXISTS trg_devices_max2_insert
  64 | BEFORE INSERT ON devices
  65 | WHEN NEW.status = 'active'
  66 |   AND (
  67 |     SELECT COUNT(*)
  68 |     FROM devices
  69 |     WHERE shop_id = NEW.shop_id AND status = 'active'
  70 |   ) >= 2
  71 | BEGIN
  72 |   SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED');
  73 | END;
  74 | 
  75 | CREATE TRIGGER IF NOT EXISTS trg_devices_max2_update
  76 | BEFORE UPDATE OF status ON devices
  77 | WHEN NEW.status = 'active'
  78 |   AND OLD.status != 'active'
  79 |   AND (
  80 |     SELECT COUNT(*)
  81 |     FROM devices
  82 |     WHERE shop_id = NEW.shop_id AND status = 'active'
  83 |   ) >= 2
  84 | BEGIN
  85 |   SELECT RAISE(ABORT, 'DEVICE_LIMIT_EXCEEDED');
  86 | END;
  87 | 
  88 | CREATE TABLE IF NOT EXISTS payment_events (
  89 |   event_id TEXT PRIMARY KEY,
  90 |   provider_payment_id TEXT NOT NULL,
  91 |   shop_id TEXT NULL REFERENCES shops(shop_id),
  92 |   intent_id TEXT NULL REFERENCES checkout_intents(intent_id),
  93 |   plan TEXT NOT NULL CHECK(plan IN ('monthly', 'yearly')),
  94 |   amount_paise INTEGER NOT NULL CHECK(
  95 |     (plan = 'monthly' AND amount_paise = 19900) OR
  96 |     (plan = 'yearly' AND amount_paise = 195000)
  97 |   ),
  98 |   currency TEXT NOT NULL CHECK(currency = 'INR'),
  99 |   status TEXT NOT NULL CHECK(status IN ('captured', 'refunded', 'failed')),
 100 |   raw_sha256 TEXT NOT NULL,
 101 |   created_at TEXT NOT NULL,
 102 |   UNIQUE(provider_payment_id, status)
 103 | );
 104 | 
 105 | CREATE TABLE IF NOT EXISTS relink_audit (
 106 |   id TEXT PRIMARY KEY,
 107 |   shop_id TEXT NOT NULL REFERENCES shops(shop_id),
 108 |   old_google_sub TEXT NOT NULL,
 109 |   new_google_sub TEXT NOT NULL,
 110 |   old_email TEXT NOT NULL,
 111 |   new_email TEXT NOT NULL,
 112 |   created_at TEXT NOT NULL
 113 | );
 114 | 
 115 | CREATE TABLE IF NOT EXISTS relink_attempts (
 116 |   id TEXT PRIMARY KEY,
 117 |   purchase_id TEXT NOT NULL,
 118 |   ip_sha256 TEXT NOT NULL,
 119 |   created_at TEXT NOT NULL
 120 | );
 121 | 
 122 | CREATE INDEX IF NOT EXISTS idx_relink_attempts_purchase_time
 123 |   ON relink_attempts(purchase_id, created_at);
 124 | 
 125 | CREATE INDEX IF NOT EXISTS idx_relink_attempts_ip_time
 126 |   ON relink_attempts(ip_sha256, created_at);
```

## apps/web/package-lock.json
```
[SKIPPED: 223551 bytes exceeds 200000 limit]
```

## apps/web/package.json
```
   1 | {
   2 |   "name": "@hal-khata/web",
   3 |   "private": true,
   4 |   "version": "0.1.0",
   5 |   "type": "module",
   6 |   "scripts": {
   7 |     "dev": "vite",
   8 |     "build": "vite build",
   9 |     "preview": "vite preview",
  10 |     "typecheck": "tsc --noEmit",
  11 |     "test:worker": "vitest run tests/worker-licensing.test.ts",
  12 |     "test:e2e": "playwright test tests/web.spec.ts"
  13 |   },
  14 |   "dependencies": {
  15 |     "@astryxdesign/core": "^0.7.22",
  16 |     "@astryxdesign/theme-stone": "^0.7.22",
  17 |     "@stylexjs/stylex": "^0.19.2",
  18 |     "react": "^19.3.1",
  19 |     "react-dom": "^19.3.1"
  20 |   },
  21 |   "devDependencies": {
  22 |     "@astryxdesign/cli": "^0.7.22",
  23 |     "@cloudflare/workers-types": "^4.20260401.0",
  24 |     "@playwright/test": "^1.66.0",
  25 |     "@types/react": "^19.3.3",
  26 |     "@types/react-dom": "^19.3.0",
  27 |     "@vitejs/plugin-react": "^6.3.1",
  28 |     "oxlint": "^1.97.0",
  29 |     "typescript": "^7.0.2",
  30 |     "vite": "^8.4.2",
  31 |     "vitest": "^3.2.4",
  32 |     "wrangler": "^4.20.0"
  33 |   },
  34 |   "allowScripts": {
  35 |     "@astryxdesign/core@0.7.22": true,
  36 |     "@astryxdesign/cli@0.7.22": true
  37 |   }
  38 | }
```

## apps/web/playwright.config.ts
```
   1 | import { defineConfig } from "@playwright/test";
   2 | 
   3 | export default defineConfig({
   4 |   testDir: "./tests",
   5 |   testMatch: "*.spec.ts",
   6 |   use: {
   7 |     baseURL: "http://localhost:1421",
   8 |     launchOptions: {
   9 |       executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  10 |     },
  11 |   },
  12 |   projects: [
  13 |     {
  14 |       name: "mobile-390x844",
  15 |       use: { viewport: { width: 390, height: 844 } },
  16 |     },
  17 |     {
  18 |       name: "desktop-1280x800",
  19 |       use: { viewport: { width: 1280, height: 800 } },
  20 |     },
  21 |   ],
  22 |   webServer: {
  23 |     command: "npm run dev -- --port 1421 --strictPort",
  24 |     url: "http://localhost:1421",
  25 |     reuseExistingServer: !process.env.CI,
  26 |   },
  27 | });
```

## apps/web/src/App.tsx
```
   1 | import { useCallback, useEffect, useState, type CSSProperties, type MouseEvent } from "react";
   2 | import { APP_NAME, GITHUB_REPO_URL, ROUTES, SUPPORT_EMAIL } from "./config";
   3 | import { COPY } from "./i18n";
   4 | import {
   5 |   DownloadPage,
   6 |   HomePage,
   7 |   PricingPage,
   8 |   PrivacyPage,
   9 |   RefundPage,
  10 |   SupportPage,
  11 |   TermsPage,
  12 |   type RoutePath,
  13 | } from "./pages";
  14 | 
  15 | const KNOWN_ROUTES: readonly RoutePath[] = [
  16 |   ROUTES.home,
  17 |   ROUTES.download,
  18 |   ROUTES.pricing,
  19 |   ROUTES.support,
  20 |   ROUTES.privacy,
  21 |   ROUTES.terms,
  22 |   ROUTES.refund,
  23 | ];
  24 | 
  25 | function normalizeRoute(pathname: string): RoutePath {
  26 |   const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  27 |   return KNOWN_ROUTES.includes(clean as RoutePath) ? (clean as RoutePath) : ROUTES.home;
  28 | }
  29 | 
  30 | const shellStyle: CSSProperties = {
  31 |   minBlockSize: "100dvh",
  32 |   display: "flex",
  33 |   flexDirection: "column",
  34 |   background: "var(--color-background-surface)",
  35 |   color: "var(--color-text-primary)",
  36 |   fontFamily: "var(--font-family-body)",
  37 | };
  38 | 
  39 | const headerStyle: CSSProperties = {
  40 |   borderBlockEnd: "thin solid var(--color-border)",
  41 |   background: "var(--color-background-card)",
  42 | };
  43 | 
  44 | const headerInnerStyle: CSSProperties = {
  45 |   boxSizing: "border-box",
  46 |   inlineSize: "100%",
  47 |   maxInlineSize: "64rem",
  48 |   marginInline: "auto",
  49 |   paddingInline: "var(--spacing-4)",
  50 |   paddingBlock: "var(--spacing-3)",
  51 |   display: "flex",
  52 |   flexWrap: "wrap",
  53 |   alignItems: "center",
  54 |   justifyContent: "space-between",
  55 |   gap: "var(--spacing-3)",
  56 | };
  57 | 
  58 | const brandStyle: CSSProperties = {
  59 |   fontFamily: "var(--font-family-heading)",
  60 |   fontWeight: "var(--font-weight-semibold)",
  61 |   fontSize: "var(--text-heading-2-size)",
  62 |   color: "var(--color-text-primary)",
  63 |   textDecoration: "none",
  64 | };
  65 | 
  66 | const navStyle: CSSProperties = {
  67 |   display: "flex",
  68 |   flexWrap: "wrap",
  69 |   alignItems: "center",
  70 |   gap: "var(--spacing-4)",
  71 | };
  72 | 
  73 | const navLinkStyle: CSSProperties = {
  74 |   display: "inline-flex",
  75 |   alignItems: "center",
  76 |   minBlockSize: "2.75rem",
  77 |   color: "var(--color-text-secondary)",
  78 |   textDecoration: "none",
  79 |   fontWeight: "var(--font-weight-medium)",
  80 | };
  81 | 
  82 | const activeNavLinkStyle: CSSProperties = {
  83 |   ...navLinkStyle,
  84 |   color: "var(--color-text-accent)",
  85 |   textDecoration: "underline",
  86 |   textUnderlineOffset: "0.25rem",
  87 | };
  88 | 
  89 | const mainStyle: CSSProperties = {
  90 |   flex: "1 0 auto",
  91 | };
  92 | 
  93 | const footerStyle: CSSProperties = {
  94 |   borderBlockStart: "thin solid var(--color-border)",
  95 |   background: "var(--color-background-card)",
  96 | };
  97 | 
  98 | const footerInnerStyle: CSSProperties = {
  99 |   boxSizing: "border-box",
 100 |   inlineSize: "100%",
 101 |   maxInlineSize: "64rem",
 102 |   marginInline: "auto",
 103 |   paddingInline: "var(--spacing-4)",
 104 |   paddingBlock: "var(--spacing-6)",
 105 |   display: "flex",
 106 |   flexWrap: "wrap",
 107 |   alignItems: "center",
 108 |   justifyContent: "space-between",
 109 |   gap: "var(--spacing-3)",
 110 |   color: "var(--color-text-secondary)",
 111 | };
 112 | 
 113 | const footerLinkStyle: CSSProperties = {
 114 |   color: "var(--color-text-secondary)",
 115 |   textDecoration: "none",
 116 | };
 117 | 
 118 | export function App() {
 119 |   const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));
 120 | 
 121 |   useEffect(() => {
 122 |     const onPopState = () => setRoute(normalizeRoute(window.location.pathname));
 123 |     window.addEventListener("popstate", onPopState);
 124 |     return () => window.removeEventListener("popstate", onPopState);
 125 |   }, []);
 126 | 
 127 |   const onNavigate = useCallback((path: string) => {
 128 |     const next = normalizeRoute(path);
 129 |     if (window.location.pathname !== next) {
 130 |       window.history.pushState(null, "", next);
 131 |     }
 132 |     setRoute(next);
 133 |     window.scrollTo(0, 0);
 134 |   }, []);
 135 | 
 136 |   const handleLink = (path: RoutePath) => (e: MouseEvent<HTMLAnchorElement>) => {
 137 |     if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
 138 |       return;
 139 |     }
 140 |     e.preventDefault();
 141 |     onNavigate(path);
 142 |   };
 143 | 
 144 |   let content = <HomePage onNavigate={onNavigate} />;
 145 |   switch (route) {
 146 |     case ROUTES.download:
 147 |       content = <DownloadPage />;
 148 |       break;
 149 |     case ROUTES.pricing:
 150 |       content = <PricingPage />;
 151 |       break;
 152 |     case ROUTES.support:
 153 |       content = <SupportPage />;
 154 |       break;
 155 |     case ROUTES.privacy:
 156 |       content = <PrivacyPage />;
 157 |       break;
 158 |     case ROUTES.terms:
 159 |       content = <TermsPage />;
 160 |       break;
 161 |     case ROUTES.refund:
 162 |       content = <RefundPage />;
 163 |       break;
 164 |     case ROUTES.home:
 165 |     default:
 166 |       content = <HomePage onNavigate={onNavigate} />;
 167 |       break;
 168 |   }
 169 | 
 170 |   return (
 171 |     <div style={shellStyle}>
 172 |       <header style={headerStyle}>
 173 |         <div style={headerInnerStyle}>
 174 |           <a href={ROUTES.home} onClick={handleLink(ROUTES.home)} style={brandStyle}>
 175 |             {APP_NAME}
 176 |           </a>
 177 |           <nav aria-label="Primary navigation" style={navStyle}>
 178 |             <a
 179 |               href={ROUTES.home}
 180 |               onClick={handleLink(ROUTES.home)}
 181 |               style={route === ROUTES.home ? activeNavLinkStyle : navLinkStyle}
 182 |             >
 183 |               {COPY.nav.home}
 184 |             </a>
 185 |             <a
 186 |               href={ROUTES.download}
 187 |               onClick={handleLink(ROUTES.download)}
 188 |               style={route === ROUTES.download ? activeNavLinkStyle : navLinkStyle}
 189 |             >
 190 |               {COPY.nav.download}
 191 |             </a>
 192 |             <a
 193 |               href={ROUTES.pricing}
 194 |               onClick={handleLink(ROUTES.pricing)}
 195 |               style={route === ROUTES.pricing ? activeNavLinkStyle : navLinkStyle}
 196 |             >
 197 |               {COPY.nav.pricing}
 198 |             </a>
 199 |             <a
 200 |               href={ROUTES.support}
 201 |               onClick={handleLink(ROUTES.support)}
 202 |               style={route === ROUTES.support ? activeNavLinkStyle : navLinkStyle}
 203 |             >
 204 |               {COPY.nav.support}
 205 |             </a>
 206 |           </nav>
 207 |         </div>
 208 |       </header>
 209 | 
 210 |       <div style={mainStyle}>{content}</div>
 211 | 
 212 |       <footer style={footerStyle}>
 213 |         <div style={footerInnerStyle}>
 214 |           <span>
 215 |             {APP_NAME} · <a href={`mailto:${SUPPORT_EMAIL}`} style={footerLinkStyle}>{SUPPORT_EMAIL}</a>
 216 |           </span>
 217 |           <div style={navStyle}>
 218 |             <a href={ROUTES.privacy} onClick={handleLink(ROUTES.privacy)} style={footerLinkStyle}>
 219 |               {COPY.nav.privacy}
 220 |             </a>
 221 |             <a href={ROUTES.terms} onClick={handleLink(ROUTES.terms)} style={footerLinkStyle}>
 222 |               {COPY.nav.terms}
 223 |             </a>
 224 |             <a href={ROUTES.refund} onClick={handleLink(ROUTES.refund)} style={footerLinkStyle}>
 225 |               {COPY.nav.refund}
 226 |             </a>
 227 |             <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer" style={footerLinkStyle}>
 228 |               GitHub
 229 |             </a>
 230 |           </div>
 231 |         </div>
 232 |       </footer>
 233 |     </div>
 234 |   );
 235 | }
```

## apps/web/src/config.ts
```
   1 | export const APP_NAME = 'Hal-Khata';
   2 | export const SUPPORT_EMAIL = 'support@halkhata.example';
   3 | export const WHATSAPP_NUMBER = '0000000000';
   4 | export const WHATSAPP_URL = 'https://wa.me/' + WHATSAPP_NUMBER;
   5 | export const GITHUB_REPO_URL = 'https://github.com/or-gho/halkata';
   6 | export const GITHUB_RELEASES_URL = 'https://github.com/or-gho/halkata/releases';
   7 | 
   8 | export const MAX_DEVICES = 2;
   9 | export const OFFLINE_LEASE_DAYS = 14;
  10 | 
  11 | export const PLANS = {
  12 |   monthly: {
  13 |     id: 'monthly',
  14 |     label: 'Monthly',
  15 |     amountPaise: 19900,
  16 |     displayPrice: '₹199',
  17 |     period: '/month',
  18 |     days: 30,
  19 |     recommended: false,
  20 |   },
  21 |   yearly: {
  22 |     id: 'yearly',
  23 |     label: 'Yearly',
  24 |     amountPaise: 195000,
  25 |     displayPrice: '₹1,950',
  26 |     period: '/year',
  27 |     days: 365,
  28 |     recommended: true,
  29 |     savingsDisplay: 'Save ₹438 (~18% off)',
  30 |   },
  31 | } as const;
  32 | 
  33 | export const ROUTES = {
  34 |   home: '/',
  35 |   download: '/download',
  36 |   pricing: '/pricing',
  37 |   support: '/support',
  38 |   privacy: '/legal/privacy',
  39 |   terms: '/legal/terms',
  40 |   refund: '/legal/refund',
  41 | } as const;
```

## apps/web/src/i18n.ts
```
   1 | import { APP_NAME, MAX_DEVICES, OFFLINE_LEASE_DAYS, PLANS } from './config';
   2 | 
   3 | // English-only v1. Add Hindi and Bengali dictionaries with the same keys.
   4 | // Legal text is a draft: have it reviewed before launch.
   5 | export const COPY = {
   6 |   nav: {
   7 |     label: 'Explore',
   8 |     home: 'Home',
   9 |     download: 'Download',
  10 |     pricing: 'Pricing',
  11 |     support: 'Support',
  12 |     privacy: 'Privacy Policy',
  13 |     terms: 'Terms of Use',
  14 |     refund: 'Refund Policy',
  15 |   },
  16 |   hero: {
  17 |     title: `${APP_NAME}: your shop's khata, made simple`,
  18 |     subtitle: 'A ledger app for shop owners, on Android and Windows.',
  19 |     screenshotAlt: `${APP_NAME} home screen`,
  20 |   },
  21 |   features: {
  22 |     title: `Why ${APP_NAME}`,
  23 |     items: [
  24 |       {
  25 |         title: 'Phone and computer',
  26 |         body: `Use it on Android and Windows, with up to ${MAX_DEVICES} active devices per shop.`,
  27 |       },
  28 |       {
  29 |         title: 'Works offline',
  30 |         body: `Sign in with Google to refresh your license at least once every ${OFFLINE_LEASE_DAYS} days.`,
  31 |       },
  32 |       {
  33 |         title: 'Private backup',
  34 |         body: 'Backups go to the app data folder in your own Google Drive.',
  35 |       },
  36 |     ],
  37 |   },
  38 |   download: {
  39 |     title: `Download ${APP_NAME}`,
  40 |     intro: 'Get the latest build from our GitHub releases page.',
  41 |     android: 'Download Android APK',
  42 |     windows: 'Download Windows installer',
  43 |     playStore: 'Google Play Store',
  44 |     comingSoon: 'Coming soon',
  45 |     releaseNotesLead: 'See what changed in each version:',
  46 |     releaseNotes: 'Release notes',
  47 |   },
  48 |   pricing: {
  49 |     title: 'Pricing',
  50 |     intro: 'One license per shop. Choose monthly or yearly.',
  51 |     recommended: 'Recommended',
  52 |     validity: {
  53 |       monthly: `Valid for ${PLANS.monthly.days} days`,
  54 |       yearly: `Valid for ${PLANS.yearly.days} days`,
  55 |     },
  56 |     notesTitle: 'Before you buy',
  57 |     deviceLimit: `Up to ${MAX_DEVICES} active devices per shop.`,
  58 |     signIn: 'You need to sign in with Google.',
  59 |     relink: 'A phone number is mandatory. Keep your purchase_id: you need it with your phone number to relink your license.',
  60 |     checkout: 'Online checkout through Razorpay (including UPI) is not live yet. This page takes no payments.',
  61 |   },
  62 |   support: {
  63 |     title: 'Support',
  64 |     aiTitle: 'AI chat helper',
  65 |     aiPreview: 'Ask questions about using the app and get guided answers.',
  66 |     aiNotice: 'Coming soon. Chat is not available yet.',
  67 |     contactTitle: 'Talk to us',
  68 |     whatsapp: 'Chat on WhatsApp',
  69 |     emailLead: 'Email us at',
  70 |   },
  71 |   footer: {
  72 |     tagline: `${APP_NAME}: ledger app for shop owners.`,
  73 |     github: 'GitHub',
  74 |   },
  75 |   legal: {
  76 |     contactLead: 'Questions? Email us at',
  77 |     privacy: {
  78 |       title: 'Privacy Policy',
  79 |       sections: [
  80 |         {
  81 |           heading: 'Google Drive: backup only',
  82 |           body: `${APP_NAME} requests the drive.appdata scope only to back up and restore your app data. This scope is limited to a hidden folder that belongs to ${APP_NAME}.`,
  83 |         },
  84 |         {
  85 |           heading: 'Your other files',
  86 |           body: `${APP_NAME} never reads, changes or lists your other Google Drive files.`,
  87 |         },
  88 |         {
  89 |           heading: 'Separate from billing',
  90 |           body: 'Drive backup is decoupled from billing. Your backup data is not used to process payments or to check your license.',
  91 |         },
  92 |         {
  93 |           heading: 'Account and purchase details',
  94 |           body: 'We use your Google sign-in, phone number and purchase_id to manage your license, its active devices and relinking.',
  95 |         },
  96 |       ],
  97 |     },
  98 |     terms: {
  99 |       title: 'Terms of Use',
 100 |       sections: [
 101 |         {
 102 |           heading: 'License',
 103 |           body: `A paid plan licenses ${APP_NAME} for one shop for the plan period: ${PLANS.monthly.days} days (monthly) or ${PLANS.yearly.days} days (yearly).`,
 104 |         },
 105 |         {
 106 |           heading: 'Device limit',
 107 |           body: `Up to ${MAX_DEVICES} active devices per shop.`,
 108 |         },
 109 |         {
 110 |           heading: 'Offline use',
 111 |           body: `The app holds an offline license lease for ${OFFLINE_LEASE_DAYS} days. Go online and sign in with Google to refresh it before it expires.`,
 112 |         },
 113 |         {
 114 |           heading: 'Relinking',
 115 |           body: 'To move or recover a license, sign in with Google and provide your registered phone number and purchase_id.',
 116 |         },
 117 |       ],
 118 |     },
 119 |     refund: {
 120 |       title: 'Refund Policy',
 121 |       sections: [
 122 |         {
 123 |           heading: 'Requesting a refund',
 124 |           body: 'Email us with your registered phone number and purchase_id. We will review your request and reply by email.',
 125 |         },
 126 |         {
 127 |           heading: 'License revocation',
 128 |           body: 'When a payment is refunded, the license bought with it is revoked and stops working on your devices. A device that is offline loses access when its lease is next checked or expires.',
 129 |         },
 130 |       ],
 131 |     },
 132 |   },
 133 | } as const;
```

## apps/web/src/main.tsx
```
   1 | import "@astryxdesign/core/reset.css";
   2 | import "@astryxdesign/core/astryx.css";
   3 | import { StrictMode } from "react";
   4 | import { createRoot } from "react-dom/client";
   5 | import { Theme } from "@astryxdesign/core/theme";
   6 | import { stoneTheme } from "@astryxdesign/theme-stone";
   7 | import { App } from "./App";
   8 | 
   9 | createRoot(document.getElementById("root")!).render(
  10 |   <StrictMode>
  11 |     <Theme theme={stoneTheme} mode="light">
  12 |       <App />
  13 |     </Theme>
  14 |   </StrictMode>
  15 | );
```

## apps/web/src/pages.tsx
```
   1 | import type { CSSProperties, MouseEvent, ReactNode } from 'react';
   2 | import {
   3 |   GITHUB_RELEASES_URL,
   4 |   PLANS,
   5 |   ROUTES,
   6 |   SUPPORT_EMAIL,
   7 |   WHATSAPP_URL,
   8 | } from './config';
   9 | import { COPY } from './i18n';
  10 | 
  11 | export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
  12 | 
  13 | interface NavigationProps {
  14 |   onNavigate: (path: string) => void;
  15 | }
  16 | 
  17 | interface LegalSection {
  18 |   readonly heading: string;
  19 |   readonly body: string;
  20 | }
  21 | 
  22 | const pageStyle: CSSProperties = {
  23 |   boxSizing: 'border-box',
  24 |   inlineSize: '100%',
  25 |   maxInlineSize: '64rem',
  26 |   marginInline: 'auto',
  27 |   paddingInline: 'var(--spacing-4)',
  28 |   paddingBlock: 'var(--spacing-8)',
  29 |   display: 'flex',
  30 |   flexDirection: 'column',
  31 |   gap: 'var(--spacing-8)',
  32 |   color: 'var(--color-text-primary)',
  33 |   fontFamily: 'var(--font-family-body)',
  34 |   fontSize: 'var(--text-body-size)',
  35 |   lineHeight: 1.6,
  36 |   overflowWrap: 'anywhere',
  37 | };
  38 | 
  39 | const stackStyle: CSSProperties = {
  40 |   display: 'flex',
  41 |   flexDirection: 'column',
  42 |   gap: 'var(--spacing-3)',
  43 | };
  44 | 
  45 | const rowStyle: CSSProperties = {
  46 |   display: 'flex',
  47 |   flexWrap: 'wrap',
  48 |   alignItems: 'center',
  49 |   gap: 'var(--spacing-3)',
  50 | };
  51 | 
  52 | const gridStyle: CSSProperties = {
  53 |   display: 'grid',
  54 |   gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 16rem), 1fr))',
  55 |   gap: 'var(--spacing-4)',
  56 | };
  57 | 
  58 | const cardStyle: CSSProperties = {
  59 |   ...stackStyle,
  60 |   padding: 'var(--spacing-6)',
  61 |   background: 'var(--color-background-card)',
  62 |   border: 'thin solid var(--color-border)',
  63 |   borderRadius: 'var(--radius-container)',
  64 | };
  65 | 
  66 | const featuredCardStyle: CSSProperties = {
  67 |   ...cardStyle,
  68 |   border: 'medium solid var(--color-accent)',
  69 | };
  70 | 
  71 | const titleStyle: CSSProperties = {
  72 |   margin: 0,
  73 |   fontFamily: 'var(--font-family-heading)',
  74 |   fontSize: 'var(--text-display-3-size)',
  75 |   lineHeight: 1.2,
  76 | };
  77 | 
  78 | const headingStyle: CSSProperties = {
  79 |   margin: 0,
  80 |   fontFamily: 'var(--font-family-heading)',
  81 |   fontSize: 'var(--text-heading-2-size)',
  82 |   lineHeight: 1.3,
  83 | };
  84 | 
  85 | const textStyle: CSSProperties = { margin: 0 };
  86 | 
  87 | const mutedStyle: CSSProperties = {
  88 |   margin: 0,
  89 |   color: 'var(--color-text-secondary)',
  90 | };
  91 | 
  92 | const linkStyle: CSSProperties = { color: 'var(--color-text-accent)' };
  93 | 
  94 | const buttonStyle: CSSProperties = {
  95 |   display: 'inline-flex',
  96 |   alignItems: 'center',
  97 |   justifyContent: 'center',
  98 |   minBlockSize: '2.75rem',
  99 |   paddingInline: 'var(--spacing-5)',
 100 |   borderRadius: 'var(--radius-element)',
 101 |   border: 'thin solid var(--color-accent)',
 102 |   background: 'var(--color-accent)',
 103 |   color: 'var(--color-on-accent)',
 104 |   fontWeight: 'var(--font-weight-semibold)',
 105 |   textDecoration: 'none',
 106 | };
 107 | 
 108 | const secondaryButtonStyle: CSSProperties = {
 109 |   ...buttonStyle,
 110 |   border: 'thin solid var(--color-border-emphasized)',
 111 |   background: 'transparent',
 112 |   color: 'var(--color-text-primary)',
 113 | };
 114 | 
 115 | const badgeStyle: CSSProperties = {
 116 |   alignSelf: 'flex-start',
 117 |   paddingInline: 'var(--spacing-3)',
 118 |   borderRadius: 'var(--radius-full)',
 119 |   background: 'var(--color-background-muted)',
 120 |   color: 'var(--color-text-primary)',
 121 |   fontSize: 'var(--text-supporting-size)',
 122 |   fontWeight: 'var(--font-weight-semibold)',
 123 | };
 124 | 
 125 | const priceStyle: CSSProperties = {
 126 |   margin: 0,
 127 |   fontSize: 'var(--text-display-3-size)',
 128 |   fontWeight: 'var(--font-weight-bold)',
 129 |   lineHeight: 1.2,
 130 | };
 131 | 
 132 | const screenshotStyle: CSSProperties = {
 133 |   display: 'block',
 134 |   inlineSize: 'auto',
 135 |   blockSize: 'auto',
 136 |   maxInlineSize: '100%',
 137 |   maxBlockSize: '70vh',
 138 |   marginInline: 'auto',
 139 |   border: 'thin solid var(--color-border)',
 140 |   borderRadius: 'var(--radius-container)',
 141 | };
 142 | 
 143 | function InternalLink({
 144 |   href,
 145 |   onNavigate,
 146 |   children,
 147 | }: NavigationProps & { href: RoutePath; children: ReactNode }) {
 148 |   const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
 149 |     // Let the browser handle new-tab and new-window clicks.
 150 |     if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
 151 |       return;
 152 |     }
 153 |     event.preventDefault();
 154 |     onNavigate(href);
 155 |   };
 156 | 
 157 |   return (
 158 |     <a href={href} onClick={handleClick} style={linkStyle}>
 159 |       {children}
 160 |     </a>
 161 |   );
 162 | }
 163 | 
 164 | function ExternalLink({
 165 |   href,
 166 |   style,
 167 |   children,
 168 | }: {
 169 |   href: string;
 170 |   style: CSSProperties;
 171 |   children: ReactNode;
 172 | }) {
 173 |   return (
 174 |     <a href={href} style={style} target="_blank" rel="noopener noreferrer">
 175 |       {children}
 176 |     </a>
 177 |   );
 178 | }
 179 | 
 180 | function EmailLink() {
 181 |   return (
 182 |     <a href={'mailto:' + SUPPORT_EMAIL} style={linkStyle}>
 183 |       {SUPPORT_EMAIL}
 184 |     </a>
 185 |   );
 186 | }
 187 | 
 188 | function DownloadButtons() {
 189 |   return (
 190 |     <>
 191 |       <ExternalLink href={GITHUB_RELEASES_URL} style={buttonStyle}>
 192 |         {COPY.download.android}
 193 |       </ExternalLink>
 194 |       <ExternalLink href={GITHUB_RELEASES_URL} style={buttonStyle}>
 195 |         {COPY.download.windows}
 196 |       </ExternalLink>
 197 |     </>
 198 |   );
 199 | }
 200 | 
 201 | export function HomePage({ onNavigate }: NavigationProps) {
 202 |   return (
 203 |     <main style={pageStyle}>
 204 |       <section style={stackStyle}>
 205 |         <h1 style={titleStyle}>{COPY.hero.title}</h1>
 206 |         <p style={mutedStyle}>{COPY.hero.subtitle}</p>
 207 |         <div style={rowStyle}>
 208 |           <DownloadButtons />
 209 |           <ExternalLink href={WHATSAPP_URL} style={secondaryButtonStyle}>
 210 |             {COPY.support.whatsapp}
 211 |           </ExternalLink>
 212 |         </div>
 213 |       </section>
 214 | 
 215 |       <picture>
 216 |         <source media="(min-width: 48rem)" srcSet="/screenshots/desktop-home.png" />
 217 |         <img src="/screenshots/mobile-home.png" alt={COPY.hero.screenshotAlt} style={screenshotStyle} />
 218 |       </picture>
 219 | 
 220 |       <section style={stackStyle}>
 221 |         <h2 style={headingStyle}>{COPY.features.title}</h2>
 222 |         <div style={gridStyle}>
 223 |           {COPY.features.items.map((feature) => (
 224 |             <article key={feature.title} style={cardStyle}>
 225 |               <h3 style={textStyle}>{feature.title}</h3>
 226 |               <p style={mutedStyle}>{feature.body}</p>
 227 |             </article>
 228 |           ))}
 229 |         </div>
 230 |       </section>
 231 | 
 232 |       <nav aria-label={COPY.nav.label} style={rowStyle}>
 233 |         <InternalLink href={ROUTES.download} onNavigate={onNavigate}>{COPY.nav.download}</InternalLink>
 234 |         <InternalLink href={ROUTES.pricing} onNavigate={onNavigate}>{COPY.nav.pricing}</InternalLink>
 235 |         <InternalLink href={ROUTES.support} onNavigate={onNavigate}>{COPY.nav.support}</InternalLink>
 236 |         <InternalLink href={ROUTES.privacy} onNavigate={onNavigate}>{COPY.nav.privacy}</InternalLink>
 237 |         <InternalLink href={ROUTES.terms} onNavigate={onNavigate}>{COPY.nav.terms}</InternalLink>
 238 |         <InternalLink href={ROUTES.refund} onNavigate={onNavigate}>{COPY.nav.refund}</InternalLink>
 239 |       </nav>
 240 |     </main>
 241 |   );
 242 | }
 243 | 
 244 | export function DownloadPage() {
 245 |   return (
 246 |     <main style={pageStyle}>
 247 |       <section style={stackStyle}>
 248 |         <h1 style={titleStyle}>{COPY.download.title}</h1>
 249 |         <p style={mutedStyle}>{COPY.download.intro}</p>
 250 |         <div style={rowStyle}>
 251 |           <DownloadButtons />
 252 |         </div>
 253 |       </section>
 254 | 
 255 |       <section style={cardStyle}>
 256 |         <h2 style={headingStyle}>{COPY.download.playStore}</h2>
 257 |         <span style={badgeStyle}>{COPY.download.comingSoon}</span>
 258 |       </section>
 259 | 
 260 |       <p style={textStyle}>
 261 |         {COPY.download.releaseNotesLead}{' '}
 262 |         <ExternalLink href={GITHUB_RELEASES_URL} style={linkStyle}>
 263 |           {COPY.download.releaseNotes}
 264 |         </ExternalLink>
 265 |       </p>
 266 |     </main>
 267 |   );
 268 | }
 269 | 
 270 | export function PricingPage() {
 271 |   return (
 272 |     <main style={pageStyle}>
 273 |       <section style={stackStyle}>
 274 |         <h1 style={titleStyle}>{COPY.pricing.title}</h1>
 275 |         <p style={mutedStyle}>{COPY.pricing.intro}</p>
 276 |       </section>
 277 | 
 278 |       <div style={gridStyle}>
 279 |         {[PLANS.monthly, PLANS.yearly].map((plan) => (
 280 |           <article key={plan.id} style={plan.recommended ? featuredCardStyle : cardStyle}>
 281 |             <h2 style={headingStyle}>{plan.label}</h2>
 282 |             {plan.recommended && <span style={badgeStyle}>{COPY.pricing.recommended}</span>}
 283 |             <p style={priceStyle}>
 284 |               {plan.displayPrice}
 285 |               <span style={{ fontSize: 'var(--text-body-size)' }}>{plan.period}</span>
 286 |             </p>
 287 |             <p style={mutedStyle}>{COPY.pricing.validity[plan.id]}</p>
 288 |             {'savingsDisplay' in plan && <p style={textStyle}>{plan.savingsDisplay}</p>}
 289 |           </article>
 290 |         ))}
 291 |       </div>
 292 | 
 293 |       <section style={stackStyle}>
 294 |         <h2 style={headingStyle}>{COPY.pricing.notesTitle}</h2>
 295 |         <ul style={textStyle}>
 296 |           <li>{COPY.pricing.signIn}</li>
 297 |           <li>{COPY.pricing.relink}</li>
 298 |           <li>{COPY.pricing.deviceLimit}</li>
 299 |           <li>{COPY.pricing.checkout}</li>
 300 |         </ul>
 301 |       </section>
 302 |     </main>
 303 |   );
 304 | }
 305 | 
 306 | export function SupportPage() {
 307 |   return (
 308 |     <main style={pageStyle}>
 309 |       <h1 style={titleStyle}>{COPY.support.title}</h1>
 310 |       <div style={gridStyle}>
 311 |         <section style={cardStyle}>
 312 |           <h2 style={headingStyle}>{COPY.support.aiTitle}</h2>
 313 |           <span style={badgeStyle}>{COPY.download.comingSoon}</span>
 314 |           <p style={textStyle}>{COPY.support.aiPreview}</p>
 315 |           <p style={mutedStyle}>{COPY.support.aiNotice}</p>
 316 |         </section>
 317 |         <section style={cardStyle}>
 318 |           <h2 style={headingStyle}>{COPY.support.contactTitle}</h2>
 319 |           <ExternalLink href={WHATSAPP_URL} style={buttonStyle}>
 320 |             {COPY.support.whatsapp}
 321 |           </ExternalLink>
 322 |           <p style={textStyle}>
 323 |             {COPY.support.emailLead} <EmailLink />
 324 |           </p>
 325 |         </section>
 326 |       </div>
 327 |     </main>
 328 |   );
 329 | }
 330 | 
 331 | function LegalPage({ title, sections }: { title: string; sections: readonly LegalSection[] }) {
 332 |   return (
 333 |     <main style={{ ...pageStyle, maxInlineSize: '45rem' }}>
 334 |       <h1 style={titleStyle}>{title}</h1>
 335 |       {sections.map((section) => (
 336 |         <section key={section.heading} style={stackStyle}>
 337 |           <h2 style={headingStyle}>{section.heading}</h2>
 338 |           <p style={textStyle}>{section.body}</p>
 339 |         </section>
 340 |       ))}
 341 |       <p style={mutedStyle}>
 342 |         {COPY.legal.contactLead} <EmailLink />
 343 |       </p>
 344 |     </main>
 345 |   );
 346 | }
 347 | 
 348 | export function PrivacyPage() {
 349 |   return <LegalPage title={COPY.legal.privacy.title} sections={COPY.legal.privacy.sections} />;
 350 | }
 351 | 
 352 | export function TermsPage() {
 353 |   return <LegalPage title={COPY.legal.terms.title} sections={COPY.legal.terms.sections} />;
 354 | }
 355 | 
 356 | export function RefundPage() {
 357 |   return <LegalPage title={COPY.legal.refund.title} sections={COPY.legal.refund.sections} />;
 358 | }
```

## apps/web/tests/web.spec.ts
```
   1 | import { expect, test } from "@playwright/test";
   2 | 
   3 | const ROUTES = [
   4 |   "/",
   5 |   "/download",
   6 |   "/pricing",
   7 |   "/support",
   8 |   "/legal/privacy",
   9 |   "/legal/terms",
  10 |   "/legal/refund",
  11 | ];
  12 | 
  13 | test("D1 all 7 SPA routes render with HTTP 200 and zero console errors", async ({ page }) => {
  14 |   const consoleErrors: string[] = [];
  15 |   const pageErrors: string[] = [];
  16 |   page.on("console", (msg) => {
  17 |     if (msg.type() === "error") consoleErrors.push(msg.text());
  18 |   });
  19 |   page.on("pageerror", (err) => pageErrors.push(String(err)));
  20 | 
  21 |   for (const route of ROUTES) {
  22 |     const res = await page.goto(route, { waitUntil: "networkidle" });
  23 |     expect(res?.status(), `HTTP status for ${route}`).toBe(200);
  24 |     const bodyText = await page.locator("main").innerText();
  25 |     expect(bodyText.trim().length, `non-empty main on ${route}`).toBeGreaterThan(20);
  26 |   }
  27 | 
  28 |   expect(consoleErrors).toEqual([]);
  29 |   expect(pageErrors).toEqual([]);
  30 | });
  31 | 
  32 | test("D2 public GitHub Releases APK/Windows CTAs, WhatsApp link, Play Store Coming soon", async ({ page }) => {
  33 |   await page.goto("/download", { waitUntil: "networkidle" });
  34 |   const releaseLinks = page.locator('a[href^="https://github.com/or-gho/halkata/releases"]');
  35 |   expect(await releaseLinks.count()).toBeGreaterThanOrEqual(2);
  36 |   await expect(page.getByText(/Coming soon/i).first()).toBeVisible();
  37 | 
  38 |   await page.goto("/", { waitUntil: "networkidle" });
  39 |   await expect(page.locator('a[href^="https://wa.me/"]').first()).toBeVisible();
  40 | });
  41 | 
  42 | test("D3 real screenshots render with naturalWidth > 0", async ({ page }) => {
  43 |   await page.goto("/", { waitUntil: "networkidle" });
  44 |   const imgs = page.locator('img[src^="/screenshots/"]');
  45 |   const count = await imgs.count();
  46 |   expect(count).toBeGreaterThan(0);
  47 |   for (let i = 0; i < count; i++) {
  48 |     const img = imgs.nth(i);
  49 |     await img.scrollIntoViewIfNeeded();
  50 |     const width = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
  51 |     expect(width, `screenshot ${i} naturalWidth`).toBeGreaterThan(0);
  52 |   }
  53 | });
  54 | 
  55 | test("D9 legal privacy explicitly discloses drive.appdata and support email", async ({ page }) => {
  56 |   await page.goto("/legal/privacy", { waitUntil: "networkidle" });
  57 |   await expect(page.locator("main")).toContainText("drive.appdata");
  58 |   await expect(page.locator("main")).toContainText("support@halkhata.example");
  59 | 
  60 |   await page.goto("/legal/terms", { waitUntil: "networkidle" });
  61 |   await expect(page.locator("main")).toContainText(/2/);
  62 | 
  63 |   await page.goto("/legal/refund", { waitUntil: "networkidle" });
  64 |   await expect(page.locator("main")).toContainText("support@halkhata.example");
  65 | });
  66 | 
  67 | test("D11 pricing page shows Monthly ₹199 and Yearly ₹1,950 saving ₹438", async ({ page }) => {
  68 |   await page.goto("/pricing", { waitUntil: "networkidle" });
  69 |   const main = page.locator("main");
  70 |   await expect(main).toContainText("₹199");
  71 |   await expect(main).toContainText("₹1,950");
  72 |   await expect(main).toContainText("₹438");
  73 |   await expect(main).toContainText(/18%/);
  74 | });
```

## apps/web/tests/worker-licensing.test.ts
```
   1 | import { readFileSync } from "node:fs";
   2 | import { resolve } from "node:path";
   3 | import { DatabaseSync } from "node:sqlite";
   4 | import { beforeAll, describe, expect, it } from "vitest";
   5 | import { handleRequest, type Env } from "../worker/index";
   6 | import type { JwksResponse } from "../worker/auth";
   7 | import {
   8 |   base64UrlDecodeNoPad,
   9 |   base64UrlEncodeNoPad,
  10 |   computeLeaseExpiryIso,
  11 |   computeYearlySavings,
  12 |   formatTokenText,
  13 |   hexToBytesStrictLower,
  14 |   normalizePhone,
  15 | } from "../worker/pure";
  16 | 
  17 | const MIGRATION_SQL = readFileSync(
  18 |   resolve(__dirname, "../migrations/0001_web_licensing.sql"),
  19 |   "utf8",
  20 | );
  21 | 
  22 | const GOOGLE_CLIENT_ID = "test-google-client-id.apps.googleusercontent.com";
  23 | const WEBHOOK_SECRET = "test_razorpay_webhook_secret";
  24 | const NOW_SEC = 1_766_659_200; // 2025-12-25T10:40:00Z
  25 | 
  26 | function makeRealSqliteD1(): D1Database {
  27 |   const db = new DatabaseSync(":memory:");
  28 |   db.exec(MIGRATION_SQL);
  29 | 
  30 |   function makeStmt(sql: string, params: unknown[] = []) {
  31 |     const stmt = {
  32 |       sql,
  33 |       params,
  34 |       bind(...nextParams: unknown[]) {
  35 |         return makeStmt(sql, nextParams);
  36 |       },
  37 |       async first<T = Record<string, unknown>>() {
  38 |         const row = db.prepare(sql).get(...(params as (string | number | null)[]));
  39 |         return (row as T | undefined) ?? null;
  40 |       },
  41 |       async all<T = Record<string, unknown>>() {
  42 |         const rows = db.prepare(sql).all(...(params as (string | number | null)[]));
  43 |         return { results: rows as T[], success: true, meta: {} };
  44 |       },
  45 |       async run() {
  46 |         const res = db.prepare(sql).run(...(params as (string | number | null)[]));
  47 |         return { success: true, meta: { changes: Number(res.changes ?? 0) } };
  48 |       },
  49 |     };
  50 |     return stmt;
  51 |   }
  52 | 
  53 |   return {
  54 |     prepare(sql: string) {
  55 |       return makeStmt(sql);
  56 |     },
  57 |     async batch(statements: Array<{ sql: string; params: unknown[] }>) {
  58 |       db.exec("BEGIN IMMEDIATE");
  59 |       try {
  60 |         const out = [];
  61 |         for (const s of statements) {
  62 |           const res = db.prepare(s.sql).run(...(s.params as (string | number | null)[]));
  63 |           out.push({ success: true, meta: { changes: Number(res.changes ?? 0) } });
  64 |         }
  65 |         db.exec("COMMIT");
  66 |         return out;
  67 |       } catch (e) {
  68 |         db.exec("ROLLBACK");
  69 |         throw e;
  70 |       }
  71 |     },
  72 |   } as unknown as D1Database;
  73 | }
  74 | 
  75 | let rsaPair: CryptoKeyPair;
  76 | let jwks: JwksResponse;
  77 | let edPair: CryptoKeyPair;
  78 | 
  79 | beforeAll(async () => {
  80 |   rsaPair = (await crypto.subtle.generateKey(
  81 |     {
  82 |       name: "RSASSA-PKCS1-v1_5",
  83 |       modulusLength: 2048,
  84 |       publicExponent: new Uint8Array([1, 0, 1]),
  85 |       hash: "SHA-256",
  86 |     },
  87 |     true,
  88 |     ["sign", "verify"],
  89 |   )) as CryptoKeyPair;
  90 |   const pubJwk = (await crypto.subtle.exportKey("jwk", rsaPair.publicKey)) as JsonWebKey;
  91 |   jwks = {
  92 |     keys: [{ ...pubJwk, kty: "RSA", alg: "RS256", kid: "test-kid-1", use: "sig" }],
  93 |   };
  94 | 
  95 |   edPair = (await crypto.subtle.generateKey(
  96 |     { name: "Ed25519" },
  97 |     true,
  98 |     ["sign", "verify"],
  99 |   )) as CryptoKeyPair;
 100 | });
 101 | 
 102 | async function makeGoogleJwt(overrides: Record<string, unknown> = {}): Promise<string> {
 103 |   const header = base64UrlEncodeNoPad(
 104 |     new TextEncoder().encode(JSON.stringify({ alg: "RS256", kid: "test-kid-1", typ: "JWT" })),
 105 |   );
 106 |   const payload = base64UrlEncodeNoPad(
 107 |     new TextEncoder().encode(
 108 |       JSON.stringify({
 109 |         iss: "https://accounts.google.com",
 110 |         aud: GOOGLE_CLIENT_ID,
 111 |         exp: NOW_SEC + 3600,
 112 |         sub: "google-sub-1",
 113 |         email: "owner1@example.com",
 114 |         email_verified: true,
 115 |         ...overrides,
 116 |       }),
 117 |     ),
 118 |   );
 119 |   const signingInput = new TextEncoder().encode(`${header}.${payload}`);
 120 |   const sig = new Uint8Array(
 121 |     await crypto.subtle.sign("RSASSA-PKCS1-v1_5", rsaPair.privateKey, signingInput),
 122 |   );
 123 |   return `${header}.${payload}.${base64UrlEncodeNoPad(sig)}`;
 124 | }
 125 | 
 126 | async function signWebhook(bodyText: string, secret = WEBHOOK_SECRET): Promise<string> {
 127 |   const key = await crypto.subtle.importKey(
 128 |     "raw",
 129 |     new TextEncoder().encode(secret),
 130 |     { name: "HMAC", hash: "SHA-256" },
 131 |     false,
 132 |     ["sign"],
 133 |   );
 134 |   const mac = new Uint8Array(
 135 |     await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(bodyText)),
 136 |   );
 137 |   return Array.from(mac)
 138 |     .map((b) => b.toString(16).padStart(2, "0"))
 139 |     .join("");
 140 | }
 141 | 
 142 | function makeEnv(db: D1Database): Env {
 143 |   return {
 144 |     DB: db,
 145 |     GOOGLE_CLIENT_ID,
 146 |     RAZORPAY_WEBHOOK_SECRET: WEBHOOK_SECRET,
 147 |     ALLOWED_ORIGINS: "http://localhost:1421,https://hal-khata-web.pages.dev",
 148 |   };
 149 | }
 150 | 
 151 | async function callApi(
 152 |   env: Env,
 153 |   path: string,
 154 |   init: RequestInit = {},
 155 |   nowSec = NOW_SEC,
 156 | ): Promise<Response> {
 157 |   return handleRequest(new Request(`https://api.example.com${path}`, init), env, {
 158 |     nowSec: () => nowSec,
 159 |     jwksFetcher: async () => jwks,
 160 |     privateKey: edPair.privateKey,
 161 |   });
 162 | }
 163 | 
 164 | describe("Pure licensing helpers (T4)", () => {
 165 |   it("normalizes Indian mobile & rejects invalid phones", () => {
 166 |     expect(normalizePhone("98765 43210")).toEqual({ ok: true, value: "+919876543210" });
 167 |     expect(normalizePhone("+91-9876543210")).toEqual({ ok: true, value: "+919876543210" });
 168 |     expect(normalizePhone("12345").ok).toBe(false);
 169 |     expect(normalizePhone("1234567890123456").ok).toBe(false);
 170 |   });
 171 | 
 172 |   it("computes yearly savings exactly", () => {
 173 |     expect(computeYearlySavings()).toEqual({
 174 |       monthlyTotalPaise: 238800,
 175 |       yearlyPaise: 195000,
 176 |       savingsPaise: 43800,
 177 |       discountPercent: 18.34,
 178 |     });
 179 |   });
 180 | 
 181 |   it("strictly validates lowercase 64-char hex HMAC signature", () => {
 182 |     const valid = "a".repeat(64);
 183 |     const res = hexToBytesStrictLower(valid);
 184 |     expect(res.ok && res.value.length).toBe(32);
 185 |     expect(hexToBytesStrictLower("A".repeat(64)).ok).toBe(false);
 186 |     expect(hexToBytesStrictLower("a".repeat(62)).ok).toBe(false);
 187 |   });
 188 | 
 189 |   it("enforces whole-second lease refresh guard (R2-3)", () => {
 190 |     const subExp = NOW_SEC + 1;
 191 |     const blocked = computeLeaseExpiryIso(NOW_SEC, subExp);
 192 |     expect(blocked.ok && blocked.value.can_refresh).toBe(false);
 193 |     const allowed = computeLeaseExpiryIso(NOW_SEC, NOW_SEC + 30 * 86400);
 194 |     expect(allowed.ok && allowed.value.can_refresh).toBe(true);
 195 |   });
 196 | });
 197 | 
 198 | describe("Worker API + real SQLite D1 invariants (T7/T8)", () => {
 199 |   it("D4 rejects missing, expired, wrong-aud, or unverified-email Google JWTs", async () => {
 200 |     const env = makeEnv(makeRealSqliteD1());
 201 |     const rMissing = await callApi(env, "/v1/me");
 202 |     expect(rMissing.status).toBe(401);
 203 |     expect(rMissing.headers.get("cache-control")).toBe("no-store");
 204 | 
 205 |     const rExp = await callApi(env, "/v1/me", {
 206 |       headers: { Authorization: `Bearer ${await makeGoogleJwt({ exp: NOW_SEC - 10 })}` },
 207 |     });
 208 |     expect(rExp.status).toBe(401);
 209 | 
 210 |     const rAud = await callApi(env, "/v1/me", {
 211 |       headers: { Authorization: `Bearer ${await makeGoogleJwt({ aud: "other-app" })}` },
 212 |     });
 213 |     expect(rAud.status).toBe(401);
 214 | 
 215 |     const rUnverified = await callApi(env, "/v1/me", {
 216 |       headers: { Authorization: `Bearer ${await makeGoogleJwt({ email_verified: false })}` },
 217 |     });
 218 |     expect(rUnverified.status).toBe(401);
 219 |   });
 220 | 
 221 |   it("D7 checkout/init writes checkout_intents only, handles failed/captured/refunded/conflict, D8 URL_SAFE_NO_PAD Ed25519 parity", async () => {
 222 |     const db = makeRealSqliteD1();
 223 |     const env = makeEnv(db);
 224 |     const jwt1 = await makeGoogleJwt({ sub: "sub-1", email: "s1@example.com" });
 225 | 
 226 |     // Checkout init
 227 |     const initRes = await callApi(env, "/v1/checkout/init", {
 228 |       method: "POST",
 229 |       headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 230 |       body: JSON.stringify({ plan: "yearly", phone: "9876543210" }),
 231 |     });
 232 |     expect(initRes.status).toBe(200);
 233 |     const initData = (await initRes.json()) as {
 234 |       shop_id: string;
 235 |       purchase_id: string;
 236 |       order_id: string;
 237 |       amount_paise: number;
 238 |     };
 239 |     expect(initData.amount_paise).toBe(195000);
 240 | 
 241 |     // Unpaid checkout/init must leave shops empty (R2-2)
 242 |     const meBefore = await callApi(env, "/v1/me", {
 243 |       headers: { Authorization: `Bearer ${jwt1}` },
 244 |     });
 245 |     expect(meBefore.status).toBe(404);
 246 | 
 247 |     // First-time buyer 'failed' webhook succeeds with shop_id=NULL + intent_id (R3-1)
 248 |     const failBody = JSON.stringify({
 249 |       event_id: "evt_fail_1",
 250 |       payload: {
 251 |         payment: {
 252 |           entity: {
 253 |             id: "pay_fail_1",
 254 |             order_id: initData.order_id,
 255 |             amount: 195000,
 256 |             currency: "INR",
 257 |             status: "failed",
 258 |             notes: { shop_id: initData.shop_id, purchase_id: initData.purchase_id, plan: "yearly" },
 259 |           },
 260 |         },
 261 |       },
 262 |     });
 263 |     const failRes = await callApi(env, "/v1/webhooks/razorpay", {
 264 |       method: "POST",
 265 |       headers: { "X-Razorpay-Signature": await signWebhook(failBody) },
 266 |       body: failBody,
 267 |     });
 268 |     expect(failRes.status).toBe(200);
 269 | 
 270 |     // Invalid HMAC rejected pre-parse with 401
 271 |     const badHmacRes = await callApi(env, "/v1/webhooks/razorpay", {
 272 |       method: "POST",
 273 |       headers: { "X-Razorpay-Signature": "0".repeat(64) },
 274 |       body: failBody,
 275 |     });
 276 |     expect(badHmacRes.status).toBe(401);
 277 | 
 278 |     // Oversized webhook rejected with 413
 279 |     const bigBody = JSON.stringify({ pad: "x".repeat(66000) });
 280 |     const bigRes = await callApi(env, "/v1/webhooks/razorpay", {
 281 |       method: "POST",
 282 |       headers: { "X-Razorpay-Signature": "0".repeat(64) },
 283 |       body: bigBody,
 284 |     });
 285 |     expect(bigRes.status).toBe(413);
 286 | 
 287 |     // Captured webhook creates shop + issues Ed25519 URL_SAFE_NO_PAD token (<=14d lease)
 288 |     const capBody = JSON.stringify({
 289 |       event_id: "evt_cap_1",
 290 |       payload: {
 291 |         payment: {
 292 |           entity: {
 293 |             id: "pay_1",
 294 |             order_id: initData.order_id,
 295 |             amount: 195000,
 296 |             currency: "INR",
 297 |             status: "captured",
 298 |             notes: { shop_id: initData.shop_id, purchase_id: initData.purchase_id, plan: "yearly" },
 299 |           },
 300 |         },
 301 |       },
 302 |     });
 303 |     const capSig = await signWebhook(capBody);
 304 |     const capRes = await callApi(env, "/v1/webhooks/razorpay", {
 305 |       method: "POST",
 306 |       headers: { "X-Razorpay-Signature": capSig },
 307 |       body: capBody,
 308 |     });
 309 |     expect(capRes.status).toBe(200);
 310 | 
 311 |     // Replayed event_id is idempotent 200
 312 |     const replayRes = await callApi(env, "/v1/webhooks/razorpay", {
 313 |       method: "POST",
 314 |       headers: { "X-Razorpay-Signature": capSig },
 315 |       body: capBody,
 316 |     });
 317 |     expect(replayRes.status).toBe(200);
 318 |     expect(((await replayRes.json()) as { idempotent: boolean }).idempotent).toBe(true);
 319 | 
 320 |     // Distinct event_id reusing (pay_1, captured) returns 409 EVENT_CONFLICT
 321 |     const dupCapBody = capBody.replace("evt_cap_1", "evt_cap_2");
 322 |     const dupCapRes = await callApi(env, "/v1/webhooks/razorpay", {
 323 |       method: "POST",
 324 |       headers: { "X-Razorpay-Signature": await signWebhook(dupCapBody) },
 325 |       body: dupCapBody,
 326 |     });
 327 |     expect(dupCapRes.status).toBe(409);
 328 | 
 329 |     // Verify GET /v1/me token with Ed25519 public key (URL_SAFE_NO_PAD, <=14d)
 330 |     const meRes = await callApi(env, "/v1/me", {
 331 |       headers: { Authorization: `Bearer ${jwt1}` },
 332 |     });
 333 |     expect(meRes.status).toBe(200);
 334 |     const me = (await meRes.json()) as {
 335 |       license: { token_text: string; issued_at: string; lease_expires_at: string; status: string };
 336 |     };
 337 |     expect(me.license.status).toBe("active");
 338 |     expect(me.license.token_text.length).toBeLessThanOrEqual(1024);
 339 |     const [jsonPart, sigPart] = me.license.token_text.split(".");
 340 |     const jsonBytes = base64UrlDecodeNoPad(jsonPart ?? "");
 341 |     const sigBytes = base64UrlDecodeNoPad(sigPart ?? "");
 342 |     expect(jsonBytes.ok && sigBytes.ok).toBe(true);
 343 |     if (jsonBytes.ok && sigBytes.ok) {
 344 |       const okSig = await crypto.subtle.verify(
 345 |         "Ed25519",
 346 |         edPair.publicKey,
 347 |         sigBytes.value as unknown as BufferSource,
 348 |         jsonBytes.value as unknown as BufferSource,
 349 |       );
 350 |       expect(okSig).toBe(true);
 351 |       const parsed = JSON.parse(new TextDecoder().decode(jsonBytes.value)) as {
 352 |         issued_at: string;
 353 |         expires_at: string;
 354 |         plan: string;
 355 |       };
 356 |       expect(parsed.plan).toBe("yearly");
 357 |       const delta = (Date.parse(parsed.expires_at) - Date.parse(parsed.issued_at)) / 1000;
 358 |       expect(delta).toBeLessThanOrEqual(14 * 86400);
 359 |     }
 360 | 
 361 |     // D6 max_devices = 2 + revoked reactivation check
 362 |     const a1 = await callApi(env, "/v1/devices/activate", {
 363 |       method: "POST",
 364 |       headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 365 |       body: JSON.stringify({ device_id: "dev-1", label: "Counter" }),
 366 |     });
 367 |     const a2 = await callApi(env, "/v1/devices/activate", {
 368 |       method: "POST",
 369 |       headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 370 |       body: JSON.stringify({ device_id: "dev-2" }),
 371 |     });
 372 |     const a3 = await callApi(env, "/v1/devices/activate", {
 373 |       method: "POST",
 374 |       headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 375 |       body: JSON.stringify({ device_id: "dev-3" }),
 376 |     });
 377 |     expect(a1.status).toBe(200);
 378 |     expect(a2.status).toBe(200);
 379 |     expect(a3.status).toBe(403);
 380 | 
 381 |     const d1 = await callApi(env, "/v1/devices/deactivate", {
 382 |       method: "POST",
 383 |       headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 384 |       body: JSON.stringify({ device_id: "dev-1" }),
 385 |     });
 386 |     expect(d1.status).toBe(200);
 387 |     const a3After = await callApi(env, "/v1/devices/activate", {
 388 |       method: "POST",
 389 |       headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 390 |       body: JSON.stringify({ device_id: "dev-3" }),
 391 |     });
 392 |     expect(a3After.status).toBe(200);
 393 |     const reactivateRevoked = await callApi(env, "/v1/devices/activate", {
 394 |       method: "POST",
 395 |       headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 396 |       body: JSON.stringify({ device_id: "dev-1" }),
 397 |     });
 398 |     expect(reactivateRevoked.status).toBe(403);
 399 | 
 400 |     // D7 phone-squat rejected on checkout/init
 401 |     const jwt2 = await makeGoogleJwt({ sub: "sub-2", email: "s2@example.com" });
 402 |     const squatRes = await callApi(env, "/v1/checkout/init", {
 403 |       method: "POST",
 404 |       headers: { Authorization: `Bearer ${jwt2}`, "Content-Type": "application/json" },
 405 |       body: JSON.stringify({ plan: "monthly", phone: "9876543210" }),
 406 |     });
 407 |     expect(squatRes.status).toBe(409);
 408 | 
 409 |     // D5 relink same-sub no-op -> swap to sub-2 -> old sub gets 404
 410 |     const relinkSame = await callApi(env, "/v1/account/relink", {
 411 |       method: "POST",
 412 |       headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 413 |       body: JSON.stringify({ purchase_id: initData.purchase_id, phone: "9876543210" }),
 414 |     });
 415 |     expect(relinkSame.status).toBe(200);
 416 |     expect(((await relinkSame.json()) as { relinked: boolean }).relinked).toBe(false);
 417 | 
 418 |     const relinkSwap = await callApi(env, "/v1/account/relink", {
 419 |       method: "POST",
 420 |       headers: { Authorization: `Bearer ${jwt2}`, "Content-Type": "application/json" },
 421 |       body: JSON.stringify({ purchase_id: initData.purchase_id, phone: "9876543210" }),
 422 |     });
 423 |     expect(relinkSwap.status).toBe(200);
 424 |     expect(((await relinkSwap.json()) as { relinked: boolean }).relinked).toBe(true);
 425 | 
 426 |     const oldMe = await callApi(env, "/v1/me", {
 427 |       headers: { Authorization: `Bearer ${jwt1}` },
 428 |     });
 429 |     expect(oldMe.status).toBe(404);
 430 | 
 431 |     // Refund transitions cleanly on same provider_payment_id & revokes active license (R2-1)
 432 |     const refBody = JSON.stringify({
 433 |       event_id: "evt_ref_1",
 434 |       payload: {
 435 |         payment: {
 436 |           entity: {
 437 |             id: "pay_1",
 438 |             order_id: initData.order_id,
 439 |             amount: 195000,
 440 |             currency: "INR",
 441 |             status: "refunded",
 442 |             notes: { shop_id: initData.shop_id, purchase_id: initData.purchase_id, plan: "yearly" },
 443 |           },
 444 |         },
 445 |       },
 446 |     });
 447 |     const refRes = await callApi(env, "/v1/webhooks/razorpay", {
 448 |       method: "POST",
 449 |       headers: { "X-Razorpay-Signature": await signWebhook(refBody) },
 450 |       body: refBody,
 451 |     });
 452 |     expect(refRes.status).toBe(200);
 453 | 
 454 |     const meAfterRefund = await callApi(env, "/v1/me", {
 455 |       headers: { Authorization: `Bearer ${jwt2}` },
 456 |     });
 457 |     expect(((await meAfterRefund.json()) as { license: { status: string; token_text: string | null } }).license.status).toBe("revoked");
 458 | 
 459 |     const actAfterRefund = await callApi(env, "/v1/devices/activate", {
 460 |       method: "POST",
 461 |       headers: { Authorization: `Bearer ${jwt2}`, "Content-Type": "application/json" },
 462 |       body: JSON.stringify({ device_id: "dev-9" }),
 463 |     });
 464 |     expect(actAfterRefund.status).toBe(403);
 465 |   });
 466 | 
 467 |   it("D5 relink rate limit returns 429 after 5 attempts/hr", async () => {
 468 |     const env = makeEnv(makeRealSqliteD1());
 469 |     const jwt = await makeGoogleJwt({ sub: "sub-rl", email: "rl@example.com" });
 470 |     for (let i = 0; i < 5; i++) {
 471 |       const r = await callApi(env, "/v1/account/relink", {
 472 |         method: "POST",
 473 |         headers: {
 474 |           Authorization: `Bearer ${jwt}`,
 475 |           "Content-Type": "application/json",
 476 |           "cf-connecting-ip": "203.0.113.10",
 477 |         },
 478 |         body: JSON.stringify({ purchase_id: "HK-MISSING", phone: "9876543210" }),
 479 |       });
 480 |       expect(r.status).toBe(404);
 481 |     }
 482 |     const r6 = await callApi(env, "/v1/account/relink", {
 483 |       method: "POST",
 484 |       headers: {
 485 |         Authorization: `Bearer ${jwt}`,
 486 |         "Content-Type": "application/json",
 487 |         "cf-connecting-ip": "203.0.113.10",
 488 |       },
 489 |       body: JSON.stringify({ purchase_id: "HK-MISSING", phone: "9876543210" }),
 490 |     });
 491 |     expect(r6.status).toBe(429);
 492 |     expect(r6.headers.get("cache-control")).toBe("no-store");
 493 |   });
 494 | 
 495 |   it("D10 support chat stub returns 501 FEATURE_COMING_SOON with no-store & CORS allowlist", async () => {
 496 |     const env = makeEnv(makeRealSqliteD1());
 497 |     const rAllowed = await callApi(env, "/v1/support/chat", {
 498 |       method: "POST",
 499 |       headers: { Origin: "http://localhost:1421" },
 500 |     });
 501 |     expect(rAllowed.status).toBe(501);
 502 |     expect(rAllowed.headers.get("cache-control")).toBe("no-store");
 503 |     expect(rAllowed.headers.get("access-control-allow-origin")).toBe("http://localhost:1421");
 504 | 
 505 |     const rDisallowed = await callApi(env, "/v1/support/chat", {
 506 |       method: "POST",
 507 |       headers: { Origin: "https://evil.example" },
 508 |     });
 509 |     expect(rDisallowed.status).toBe(501);
 510 |     expect(rDisallowed.headers.get("access-control-allow-origin")).toBeNull();
 511 |   });
 512 | 
 513 |   it("B2 rejects tampered RS256 Google JWT signature, tampered Ed25519 token, tampered webhook body, and non-lowercase-hex HMAC", async () => {
 514 |     const env = makeEnv(makeRealSqliteD1());
 515 | 
 516 |     // (a) Tampered RS256 JWT (flip 1 char in payload while keeping original signature)
 517 |     const goodJwt = await makeGoogleJwt({ sub: "sub-b2", email: "b2@example.com" });
 518 |     const [hdr, pay, sig] = goodJwt.split(".");
 519 |     const tamperedPayload = base64UrlEncodeNoPad(
 520 |       new TextEncoder().encode(
 521 |         JSON.stringify({
 522 |           iss: "https://accounts.google.com",
 523 |           aud: GOOGLE_CLIENT_ID,
 524 |           exp: NOW_SEC + 3600,
 525 |           sub: "sub-evil",
 526 |           email: "b2@example.com",
 527 |           email_verified: true,
 528 |         }),
 529 |       ),
 530 |     );
 531 |     const badJwtRes = await callApi(env, "/v1/me", {
 532 |       headers: { Authorization: `Bearer ${hdr}.${tamperedPayload}.${sig}` },
 533 |     });
 534 |     expect(badJwtRes.status).toBe(401);
 535 |     expect(pay).not.toBe(tamperedPayload);
 536 | 
 537 |     // (b) Tampered Ed25519 1-byte token signature fails Web Crypto verify
 538 |     const jsonBytes = new TextEncoder().encode(
 539 |       JSON.stringify({
 540 |         issued_at: "2025-12-25T10:40:00Z",
 541 |         expires_at: "2026-01-08T10:40:00Z",
 542 |         plan: "yearly",
 543 |       }),
 544 |     );
 545 |     const rawSig = new Uint8Array(await crypto.subtle.sign("Ed25519", edPair.privateKey, jsonBytes));
 546 |     expect(await crypto.subtle.verify("Ed25519", edPair.publicKey, rawSig, jsonBytes)).toBe(true);
 547 |     const flippedSig = new Uint8Array(rawSig);
 548 |     flippedSig[0] = (flippedSig[0] ?? 0) ^ 0xff;
 549 |     expect(await crypto.subtle.verify("Ed25519", edPair.publicKey, flippedSig, jsonBytes)).toBe(false);
 550 | 
 551 |     // (c) HMAC-SHA256 1-byte raw-body tamper rejected pre-parse with 401
 552 |     const rawBody = JSON.stringify({ event_id: "evt_b2_hmac", payload: {} });
 553 |     const validMac = await signWebhook(rawBody);
 554 |     const tamperedBody = rawBody.replace("evt_b2_hmac", "evt_b2_hmad");
 555 |     const tamperedMacRes = await callApi(env, "/v1/webhooks/razorpay", {
 556 |       method: "POST",
 557 |       headers: { "X-Razorpay-Signature": validMac },
 558 |       body: tamperedBody,
 559 |     });
 560 |     expect(tamperedMacRes.status).toBe(401);
 561 | 
 562 |     // (d) Uppercase & non-64-char HMAC rejected pre-parse with 401
 563 |     const upperRes = await callApi(env, "/v1/webhooks/razorpay", {
 564 |       method: "POST",
 565 |       headers: { "X-Razorpay-Signature": validMac.toUpperCase() },
 566 |       body: "not-json{{{",
 567 |     });
 568 |     expect(upperRes.status).toBe(401);
 569 |     const shortRes = await callApi(env, "/v1/webhooks/razorpay", {
 570 |       method: "POST",
 571 |       headers: { "X-Razorpay-Signature": validMac.slice(0, 62) },
 572 |       body: "not-json{{{",
 573 |     });
 574 |     expect(shortRes.status).toBe(401);
 575 |   });
 576 | 
 577 |   it("B3 verifies all §4.1 bounds at 0/max/max+1 and all Three Failure Absences", async () => {
 578 |     const db = makeRealSqliteD1();
 579 |     const env = makeEnv(db);
 580 |     const jwt1 = await makeGoogleJwt({ sub: "sub-b3-1", email: "b3_1@example.com" });
 581 |     const jwt2 = await makeGoogleJwt({ sub: "sub-b3-2", email: "b3_2@example.com" });
 582 | 
 583 |     // Setup paid shop 1
 584 |     const init1 = (await (
 585 |       await callApi(env, "/v1/checkout/init", {
 586 |         method: "POST",
 587 |         headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 588 |         body: JSON.stringify({ plan: "monthly", phone: "9876543211" }),
 589 |       })
 590 |     ).json()) as { shop_id: string; purchase_id: string; order_id: string };
 591 |     const cap1 = JSON.stringify({
 592 |       event_id: "evt_b3_cap_1",
 593 |       payload: {
 594 |         payment: {
 595 |           entity: {
 596 |             id: "pay_b3_1",
 597 |             order_id: init1.order_id,
 598 |             amount: 19900,
 599 |             currency: "INR",
 600 |             status: "captured",
 601 |             notes: { shop_id: init1.shop_id, purchase_id: init1.purchase_id, plan: "monthly" },
 602 |           },
 603 |         },
 604 |       },
 605 |     });
 606 |     const cap1Mac = await signWebhook(cap1);
 607 |     expect(
 608 |       (
 609 |         await callApi(env, "/v1/webhooks/razorpay", {
 610 |           method: "POST",
 611 |           headers: { "X-Razorpay-Signature": cap1Mac },
 612 |           body: cap1,
 613 |         })
 614 |       ).status,
 615 |     ).toBe(200);
 616 | 
 617 |     // Same event_id with DIFFERENT raw_sha256 -> 409 EVENT_CONFLICT
 618 |     const cap1Mut = cap1.replace("19900", "19900 ");
 619 |     expect(
 620 |       (
 621 |         await callApi(env, "/v1/webhooks/razorpay", {
 622 |           method: "POST",
 623 |           headers: { "X-Razorpay-Signature": await signWebhook(cap1Mut) },
 624 |           body: cap1Mut,
 625 |         })
 626 |       ).status,
 627 |     ).toBe(409);
 628 | 
 629 |     // device_id bounds: 0 -> 400, 128 -> 200, 129 -> 400
 630 |     expect(
 631 |       (
 632 |         await callApi(env, "/v1/devices/activate", {
 633 |           method: "POST",
 634 |           headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 635 |           body: JSON.stringify({ device_id: "" }),
 636 |         })
 637 |       ).status,
 638 |     ).toBe(400);
 639 |     expect(
 640 |       (
 641 |         await callApi(env, "/v1/devices/activate", {
 642 |           method: "POST",
 643 |           headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 644 |           body: JSON.stringify({ device_id: "d".repeat(128), label: "L".repeat(64) }),
 645 |         })
 646 |       ).status,
 647 |     ).toBe(200);
 648 |     expect(
 649 |       (
 650 |         await callApi(env, "/v1/devices/activate", {
 651 |           method: "POST",
 652 |           headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 653 |           body: JSON.stringify({ device_id: "d".repeat(129) }),
 654 |         })
 655 |       ).status,
 656 |     ).toBe(400);
 657 | 
 658 |     // label bound: 65 -> 400
 659 |     expect(
 660 |       (
 661 |         await callApi(env, "/v1/devices/activate", {
 662 |           method: "POST",
 663 |           headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 664 |           body: JSON.stringify({ device_id: "dev-lbl", label: "L".repeat(65) }),
 665 |         })
 666 |       ).status,
 667 |     ).toBe(400);
 668 | 
 669 |     // purchase_id bounds: 0 -> 400, 64 -> 404 (valid length), 65 -> 400
 670 |     for (const [pid, expected] of [
 671 |       ["", 400],
 672 |       ["P".repeat(64), 404],
 673 |       ["P".repeat(65), 400],
 674 |     ] as const) {
 675 |       expect(
 676 |         (
 677 |           await callApi(env, "/v1/account/relink", {
 678 |             method: "POST",
 679 |             headers: {
 680 |               Authorization: `Bearer ${jwt1}`,
 681 |               "Content-Type": "application/json",
 682 |               "cf-connecting-ip": `198.51.100.${pid.length + 1}`,
 683 |             },
 684 |             body: JSON.stringify({ purchase_id: pid, phone: "9876543211" }),
 685 |           })
 686 |         ).status,
 687 |       ).toBe(expected);
 688 |     }
 689 | 
 690 |     // webhook body bounds: exact 65536 accepted by stream guard (fails 401 HMAC, not 413), 65537 -> 413
 691 |     const exact64k = "a".repeat(65536);
 692 |     expect(
 693 |       (
 694 |         await callApi(env, "/v1/webhooks/razorpay", {
 695 |           method: "POST",
 696 |           headers: { "X-Razorpay-Signature": "0".repeat(64) },
 697 |           body: exact64k,
 698 |         })
 699 |       ).status,
 700 |     ).toBe(401);
 701 |     expect(
 702 |       (
 703 |         await callApi(env, "/v1/webhooks/razorpay", {
 704 |           method: "POST",
 705 |           headers: { "X-Razorpay-Signature": "0".repeat(64) },
 706 |           body: "a".repeat(65537),
 707 |         })
 708 |       ).status,
 709 |     ).toBe(413);
 710 | 
 711 |     // phone bounds: 9 -> INVALID_PHONE, 10 -> OK, 15 -> OK, 16 -> INVALID_PHONE
 712 |     expect(normalizePhone("123456789").ok).toBe(false);
 713 |     expect(normalizePhone("9876543210").ok).toBe(true);
 714 |     expect(normalizePhone("+123456789012345").ok).toBe(true);
 715 |     expect(normalizePhone("+1234567890123456").ok).toBe(false);
 716 | 
 717 |     // token_text bound: >1024 -> TOKEN_TOO_LARGE
 718 |     expect(formatTokenText(new Uint8Array(800), new Uint8Array(64)).ok).toBe(false);
 719 | 
 720 |     // Failure Absence 1: Uninitialized missing secrets -> 500 CONFIG_ERROR
 721 |     expect(
 722 |       (
 723 |         await callApi({ DB: db }, "/v1/webhooks/razorpay", {
 724 |           method: "POST",
 725 |           headers: { "X-Razorpay-Signature": "0".repeat(64) },
 726 |           body: "{}",
 727 |         })
 728 |       ).status,
 729 |     ).toBe(500);
 730 |     expect((await callApi({ DB: db }, "/v1/me")).status).toBe(500);
 731 | 
 732 |     // Failure Absence 2: Deactivating missing/already-revoked device -> 404 DEVICE_NOT_FOUND
 733 |     expect(
 734 |       (
 735 |         await callApi(env, "/v1/devices/deactivate", {
 736 |           method: "POST",
 737 |           headers: { Authorization: `Bearer ${jwt1}`, "Content-Type": "application/json" },
 738 |           body: JSON.stringify({ device_id: "never-existed" }),
 739 |         })
 740 |       ).status,
 741 |     ).toBe(404);
 742 | 
 743 |     // Failure Absence 3: Relink PHONE_MISMATCH (403) & ACCOUNT_ALREADY_BOUND (409)
 744 |     expect(
 745 |       (
 746 |         await callApi(env, "/v1/account/relink", {
 747 |           method: "POST",
 748 |           headers: {
 749 |             Authorization: `Bearer ${jwt2}`,
 750 |             "Content-Type": "application/json",
 751 |             "cf-connecting-ip": "198.51.100.200",
 752 |           },
 753 |           body: JSON.stringify({ purchase_id: init1.purchase_id, phone: "9000000000" }),
 754 |         })
 755 |       ).status,
 756 |     ).toBe(403);
 757 | 
 758 |     // Setup paid shop 2 so relinking shop 1 to jwt2 returns 409 ACCOUNT_ALREADY_BOUND
 759 |     const init2 = (await (
 760 |       await callApi(env, "/v1/checkout/init", {
 761 |         method: "POST",
 762 |         headers: { Authorization: `Bearer ${jwt2}`, "Content-Type": "application/json" },
 763 |         body: JSON.stringify({ plan: "monthly", phone: "9876543212" }),
 764 |       })
 765 |     ).json()) as { shop_id: string; purchase_id: string; order_id: string };
 766 |     const cap2 = JSON.stringify({
 767 |       event_id: "evt_b3_cap_2",
 768 |       payload: {
 769 |         payment: {
 770 |           entity: {
 771 |             id: "pay_b3_2",
 772 |             order_id: init2.order_id,
 773 |             amount: 19900,
 774 |             currency: "INR",
 775 |             status: "captured",
 776 |             notes: { shop_id: init2.shop_id, purchase_id: init2.purchase_id, plan: "monthly" },
 777 |           },
 778 |         },
 779 |       },
 780 |     });
 781 |     expect(
 782 |       (
 783 |         await callApi(
 784 |           env,
 785 |           "/v1/webhooks/razorpay",
 786 |           {
 787 |             method: "POST",
 788 |             headers: { "X-Razorpay-Signature": await signWebhook(cap2) },
 789 |             body: cap2,
 790 |           },
 791 |           NOW_SEC + 1,
 792 |         )
 793 |       ).status,
 794 |     ).toBe(200);
 795 |     expect(
 796 |       (
 797 |         await callApi(env, "/v1/account/relink", {
 798 |           method: "POST",
 799 |           headers: {
 800 |             Authorization: `Bearer ${jwt2}`,
 801 |             "Content-Type": "application/json",
 802 |             "cf-connecting-ip": "198.51.100.201",
 803 |           },
 804 |           body: JSON.stringify({ purchase_id: init1.purchase_id, phone: "9876543211" }),
 805 |         })
 806 |       ).status,
 807 |     ).toBe(409);
 808 |   });
 809 | });
```

## apps/web/tsconfig.json
```
   1 | {
   2 |   "compilerOptions": {
   3 |     "target": "ES2022",
   4 |     "lib": ["ES2022", "DOM", "DOM.Iterable"],
   5 |     "module": "ESNext",
   6 |     "moduleResolution": "bundler",
   7 |     "jsx": "react-jsx",
   8 |     "strict": true,
   9 |     "noEmit": true,
  10 |     "skipLibCheck": true,
  11 |     "types": ["@cloudflare/workers-types"]
  12 |   },
  13 |   "include": ["src", "worker", "tests"]
  14 | }
```

## apps/web/vite.config.ts
```
   1 | import { defineConfig } from "vite";
   2 | import react from "@vitejs/plugin-react";
   3 | 
   4 | export default defineConfig({
   5 |   plugins: [react()],
   6 |   clearScreen: false,
   7 |   server: {
   8 |     port: 1421,
   9 |     strictPort: true,
  10 |   },
  11 |   build: {
  12 |     outDir: "dist",
  13 |     emptyOutDir: true,
  14 |   },
  15 | });
```

## apps/web/worker/auth.ts
```
   1 | import {
   2 |   base64UrlDecodeNoPad,
   3 |   buildLicensePayloadBytes,
   4 |   constantTimeEqualBytes,
   5 |   formatTokenText,
   6 |   hexToBytesStrictLower,
   7 |   makeError,
   8 | } from './pure';
   9 | import {
  10 |   MAX_WEBHOOK_BODY_BYTES,
  11 |   type LicensePayload,
  12 |   type Result,
  13 | } from './types';
  14 | 
  15 | export interface VerifiedGoogleIdentity {
  16 |   sub: string;
  17 |   email: string;
  18 | }
  19 | 
  20 | export interface JwkKey extends JsonWebKey {
  21 |   kid?: string;
  22 |   alg?: string;
  23 |   kty: string;
  24 |   n?: string;
  25 |   e?: string;
  26 | }
  27 | 
  28 | export interface JwksResponse {
  29 |   keys: JwkKey[];
  30 | }
  31 | 
  32 | export type JwksFetcher = () => Promise<JwksResponse>;
  33 | 
  34 | const GOOGLE_JWKS_URL = 'https://www.googleapis.com/oauth2/v3/certs';
  35 | const VALID_ISSUERS = new Set([
  36 |   'https://accounts.google.com',
  37 |   'accounts.google.com',
  38 | ]);
  39 | 
  40 | export async function defaultGoogleJwksFetcher(): Promise<JwksResponse> {
  41 |   const res = await fetch(GOOGLE_JWKS_URL);
  42 |   if (!res.ok) {
  43 |     throw new Error(`JWKS fetch failed: ${res.status}`);
  44 |   }
  45 |   return (await res.json()) as JwksResponse;
  46 | }
  47 | 
  48 | function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  49 |   const copy = new Uint8Array(bytes.byteLength);
  50 |   copy.set(bytes);
  51 |   return copy.buffer;
  52 | }
  53 | 
  54 | function parseBearerToken(authHeader: string | null): Result<string> {
  55 |   if (!authHeader) {
  56 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Missing Authorization header') };
  57 |   }
  58 |   const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  59 |   const token = match?.[1]?.trim();
  60 |   if (!token) {
  61 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Invalid Bearer token') };
  62 |   }
  63 |   return { ok: true, value: token };
  64 | }
  65 | 
  66 | function decodeJwtJsonPart<T>(part: string): Result<T> {
  67 |   const decoded = base64UrlDecodeNoPad(part);
  68 |   if (!decoded.ok) {
  69 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Malformed JWT encoding') };
  70 |   }
  71 |   try {
  72 |     const text = new TextDecoder().decode(decoded.value);
  73 |     return { ok: true, value: JSON.parse(text) as T };
  74 |   } catch {
  75 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Malformed JWT JSON') };
  76 |   }
  77 | }
  78 | 
  79 | export async function verifyGoogleIdToken(
  80 |   authHeader: string | null,
  81 |   clientId: string | undefined,
  82 |   nowSec: number,
  83 |   jwksFetcher: JwksFetcher = defaultGoogleJwksFetcher,
  84 | ): Promise<Result<VerifiedGoogleIdentity>> {
  85 |   if (!clientId || clientId.trim().length === 0) {
  86 |     return { ok: false, error: makeError('CONFIG_ERROR', 'GOOGLE_CLIENT_ID is not configured') };
  87 |   }
  88 | 
  89 |   const bearer = parseBearerToken(authHeader);
  90 |   if (!bearer.ok) {
  91 |     return bearer;
  92 |   }
  93 | 
  94 |   const parts = bearer.value.split('.');
  95 |   if (parts.length !== 3) {
  96 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Malformed JWT structure') };
  97 |   }
  98 |   const [headerPart, payloadPart, sigPart] = parts as [string, string, string];
  99 |   if (!headerPart || !payloadPart || !sigPart) {
 100 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Empty JWT segment') };
 101 |   }
 102 | 
 103 |   const headerRes = decodeJwtJsonPart<{ alg?: unknown; kid?: unknown }>(headerPart);
 104 |   if (!headerRes.ok) {
 105 |     return headerRes;
 106 |   }
 107 |   if (headerRes.value.alg !== 'RS256') {
 108 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Unsupported JWT algorithm') };
 109 |   }
 110 |   const kid = typeof headerRes.value.kid === 'string' ? headerRes.value.kid : null;
 111 |   if (!kid) {
 112 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Missing JWT kid') };
 113 |   }
 114 | 
 115 |   const payloadRes = decodeJwtJsonPart<{
 116 |     iss?: unknown;
 117 |     aud?: unknown;
 118 |     exp?: unknown;
 119 |     sub?: unknown;
 120 |     email?: unknown;
 121 |     email_verified?: unknown;
 122 |   }>(payloadPart);
 123 |   if (!payloadRes.ok) {
 124 |     return payloadRes;
 125 |   }
 126 | 
 127 |   const p = payloadRes.value;
 128 |   if (typeof p.iss !== 'string' || !VALID_ISSUERS.has(p.iss)) {
 129 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Invalid token issuer') };
 130 |   }
 131 |   if (p.aud !== clientId) {
 132 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Invalid token audience') };
 133 |   }
 134 |   if (typeof p.exp !== 'number' || !Number.isFinite(p.exp) || p.exp <= nowSec) {
 135 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Token expired') };
 136 |   }
 137 |   if (p.email_verified !== true) {
 138 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Email is not verified') };
 139 |   }
 140 |   if (typeof p.sub !== 'string' || p.sub.trim().length === 0) {
 141 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Missing token sub') };
 142 |   }
 143 |   if (typeof p.email !== 'string' || p.email.trim().length === 0) {
 144 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Missing token email') };
 145 |   }
 146 | 
 147 |   const sigBytesRes = base64UrlDecodeNoPad(sigPart);
 148 |   if (!sigBytesRes.ok) {
 149 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Malformed JWT signature') };
 150 |   }
 151 | 
 152 |   let jwks: JwksResponse;
 153 |   try {
 154 |     jwks = await jwksFetcher();
 155 |   } catch {
 156 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Unable to fetch JWKS') };
 157 |   }
 158 | 
 159 |   const jwk = jwks.keys.find((k) => k.kid === kid && k.kty === 'RSA');
 160 |   if (!jwk) {
 161 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'Signing key not found') };
 162 |   }
 163 | 
 164 |   try {
 165 |     const key = await crypto.subtle.importKey(
 166 |       'jwk',
 167 |       jwk,
 168 |       { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
 169 |       false,
 170 |       ['verify'],
 171 |     );
 172 |     const signingInput = new TextEncoder().encode(`${headerPart}.${payloadPart}`);
 173 |     const valid = await crypto.subtle.verify(
 174 |       'RSASSA-PKCS1-v1_5',
 175 |       key,
 176 |       toArrayBuffer(sigBytesRes.value),
 177 |       toArrayBuffer(signingInput),
 178 |     );
 179 |     if (!valid) {
 180 |       return { ok: false, error: makeError('UNAUTHENTICATED', 'Invalid JWT signature') };
 181 |     }
 182 |   } catch {
 183 |     return { ok: false, error: makeError('UNAUTHENTICATED', 'JWT signature verification failed') };
 184 |   }
 185 | 
 186 |   return {
 187 |     ok: true,
 188 |     value: {
 189 |       sub: p.sub,
 190 |       email: p.email,
 191 |     },
 192 |   };
 193 | }
 194 | 
 195 | export async function importEd25519PrivateKey(pkcs8Base64Url: string): Promise<Result<CryptoKey>> {
 196 |   const raw = base64UrlDecodeNoPad(pkcs8Base64Url.trim());
 197 |   if (!raw.ok || raw.value.length === 0) {
 198 |     return { ok: false, error: makeError('CONFIG_ERROR', 'Invalid LICENSE_PRIVATE_KEY') };
 199 |   }
 200 |   try {
 201 |     const key = await crypto.subtle.importKey(
 202 |       'pkcs8',
 203 |       toArrayBuffer(raw.value),
 204 |       { name: 'Ed25519' },
 205 |       false,
 206 |       ['sign'],
 207 |     );
 208 |     return { ok: true, value: key };
 209 |   } catch {
 210 |     return { ok: false, error: makeError('CONFIG_ERROR', 'Failed to import LICENSE_PRIVATE_KEY') };
 211 |   }
 212 | }
 213 | 
 214 | export async function signLicenseToken(
 215 |   payload: LicensePayload,
 216 |   privateKey: CryptoKey,
 217 | ): Promise<Result<string>> {
 218 |   const bytesRes = buildLicensePayloadBytes(payload);
 219 |   if (!bytesRes.ok) {
 220 |     return bytesRes;
 221 |   }
 222 |   const sigBuf = await crypto.subtle.sign('Ed25519', privateKey, toArrayBuffer(bytesRes.value));
 223 |   return formatTokenText(bytesRes.value, new Uint8Array(sigBuf));
 224 | }
 225 | 
 226 | export async function readRawBodyWithLimit(
 227 |   request: Request,
 228 |   maxBytes: number = MAX_WEBHOOK_BODY_BYTES,
 229 | ): Promise<Result<Uint8Array>> {
 230 |   const contentLength = request.headers.get('content-length');
 231 |   if (contentLength) {
 232 |     const parsed = Number.parseInt(contentLength, 10);
 233 |     if (Number.isFinite(parsed) && parsed > maxBytes) {
 234 |       return { ok: false, error: makeError('PAYLOAD_TOO_LARGE', 'Webhook payload exceeds 64KB') };
 235 |     }
 236 |   }
 237 | 
 238 |   if (!request.body) {
 239 |     return { ok: true, value: new Uint8Array(0) };
 240 |   }
 241 | 
 242 |   const reader = request.body.getReader();
 243 |   const chunks: Uint8Array[] = [];
 244 |   let total = 0;
 245 | 
 246 |   while (true) {
 247 |     const { done, value } = await reader.read();
 248 |     if (done) {
 249 |       break;
 250 |     }
 251 |     if (!value) {
 252 |       continue;
 253 |     }
 254 |     total += value.byteLength;
 255 |     if (total > maxBytes) {
 256 |       try {
 257 |         await reader.cancel();
 258 |       } catch {
 259 |         // ignore cancel error after rejecting oversized stream
 260 |       }
 261 |       return { ok: false, error: makeError('PAYLOAD_TOO_LARGE', 'Webhook payload exceeds 64KB') };
 262 |     }
 263 |     chunks.push(value);
 264 |   }
 265 | 
 266 |   const merged = new Uint8Array(total);
 267 |   let offset = 0;
 268 |   for (const chunk of chunks) {
 269 |     merged.set(chunk, offset);
 270 |     offset += chunk.byteLength;
 271 |   }
 272 |   return { ok: true, value: merged };
 273 | }
 274 | 
 275 | export async function verifyWebhookHmacHex(
 276 |   rawBody: Uint8Array,
 277 |   sigHeader: string | null,
 278 |   secret: string | undefined,
 279 | ): Promise<Result<true>> {
 280 |   if (!secret || secret.length === 0) {
 281 |     return { ok: false, error: makeError('CONFIG_ERROR', 'RAZORPAY_WEBHOOK_SECRET is not configured') };
 282 |   }
 283 |   if (!sigHeader) {
 284 |     return { ok: false, error: makeError('INVALID_SIGNATURE', 'Missing webhook signature') };
 285 |   }
 286 |   const providedBytes = hexToBytesStrictLower(sigHeader);
 287 |   if (!providedBytes.ok) {
 288 |     return providedBytes;
 289 |   }
 290 | 
 291 |   const key = await crypto.subtle.importKey(
 292 |     'raw',
 293 |     new TextEncoder().encode(secret),
 294 |     { name: 'HMAC', hash: 'SHA-256' },
 295 |     false,
 296 |     ['sign'],
 297 |   );
 298 |   const expectedBuf = await crypto.subtle.sign('HMAC', key, toArrayBuffer(rawBody));
 299 |   const expectedBytes = new Uint8Array(expectedBuf);
 300 | 
 301 |   if (!constantTimeEqualBytes(expectedBytes, providedBytes.value)) {
 302 |     return { ok: false, error: makeError('INVALID_SIGNATURE', 'Invalid webhook signature') };
 303 |   }
 304 | 
 305 |   return { ok: true, value: true };
 306 | }
 307 | 
 308 | export async function sha256Hex(bytes: Uint8Array): Promise<string> {
 309 |   const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', toArrayBuffer(bytes)));
 310 |   let out = '';
 311 |   for (const b of digest) {
 312 |     out += b.toString(16).padStart(2, '0');
 313 |   }
 314 |   return out;
 315 | }
```

## apps/web/worker/index.ts
```
   1 | import {
   2 |   defaultGoogleJwksFetcher,
   3 |   importEd25519PrivateKey,
   4 |   readRawBodyWithLimit,
   5 |   sha256Hex,
   6 |   verifyGoogleIdToken,
   7 |   verifyWebhookHmacHex,
   8 |   type JwksFetcher,
   9 | } from './auth';
  10 | import { makeError } from './pure';
  11 | import {
  12 |   activateDevice,
  13 |   createCheckoutIntent,
  14 |   deactivateDevice,
  15 |   getMeWithOptionalRefresh,
  16 |   isPaymentStatus,
  17 |   isPlanId,
  18 |   processRazorpayWebhook,
  19 |   relinkAccount,
  20 |   type RazorpayWebhookPayload,
  21 | } from './store';
  22 | import { MAX_WEBHOOK_BODY_BYTES, type WebError } from './types';
  23 | 
  24 | export interface Env {
  25 |   DB: D1Database;
  26 |   GOOGLE_CLIENT_ID?: string;
  27 |   LICENSE_PRIVATE_KEY?: string;
  28 |   RAZORPAY_WEBHOOK_SECRET?: string;
  29 |   ALLOWED_ORIGINS?: string;
  30 |   RAZORPAY_PLAN_MONTHLY_ID?: string;
  31 |   RAZORPAY_PLAN_YEARLY_ID?: string;
  32 | }
  33 | 
  34 | export interface WorkerDeps {
  35 |   nowSec?: () => number;
  36 |   jwksFetcher?: JwksFetcher;
  37 |   makeOrderId?: () => string;
  38 |   privateKey?: CryptoKey | null;
  39 | }
  40 | 
  41 | function getCorsOrigin(request: Request, env: Env): string | null {
  42 |   const origin = request.headers.get('origin');
  43 |   if (!origin) {
  44 |     return null;
  45 |   }
  46 |   const allowed = (env.ALLOWED_ORIGINS ?? '')
  47 |     .split(',')
  48 |     .map((s) => s.trim())
  49 |     .filter(Boolean);
  50 |   return allowed.includes(origin) ? origin : null;
  51 | }
  52 | 
  53 | function baseHeaders(corsOrigin: string | null): Headers {
  54 |   const h = new Headers();
  55 |   h.set('content-type', 'application/json; charset=utf-8');
  56 |   // Locked contract (D10 / N1): ALL /v1/** responses set Cache-Control: no-store
  57 |   h.set('cache-control', 'no-store');
  58 |   h.set('vary', 'Origin');
  59 |   if (corsOrigin) {
  60 |     h.set('access-control-allow-origin', corsOrigin);
  61 |     h.set('access-control-allow-headers', 'Authorization, Content-Type, X-Razorpay-Signature');
  62 |     h.set('access-control-allow-methods', 'GET, POST, OPTIONS');
  63 |   }
  64 |   return h;
  65 | }
  66 | 
  67 | function jsonOk(data: unknown, corsOrigin: string | null, status = 200): Response {
  68 |   return new Response(JSON.stringify(data), {
  69 |     status,
  70 |     headers: baseHeaders(corsOrigin),
  71 |   });
  72 | }
  73 | 
  74 | function jsonErr(error: WebError, corsOrigin: string | null): Response {
  75 |   return new Response(
  76 |     JSON.stringify({
  77 |       ok: false,
  78 |       error: {
  79 |         code: error.code,
  80 |         message: error.message,
  81 |       },
  82 |     }),
  83 |     {
  84 |       status: error.status,
  85 |       headers: baseHeaders(corsOrigin),
  86 |     },
  87 |   );
  88 | }
  89 | 
  90 | async function resolvePrivateKey(env: Env, deps: WorkerDeps): Promise<CryptoKey | null> {
  91 |   if (deps.privateKey !== undefined) {
  92 |     return deps.privateKey;
  93 |   }
  94 |   if (!env.LICENSE_PRIVATE_KEY) {
  95 |     return null;
  96 |   }
  97 |   const imported = await importEd25519PrivateKey(env.LICENSE_PRIVATE_KEY);
  98 |   return imported.ok ? imported.value : null;
  99 | }
 100 | 
 101 | async function parseJsonBody(request: Request): Promise<Record<string, unknown> | null> {
 102 |   try {
 103 |     const parsed = (await request.json()) as unknown;
 104 |     if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
 105 |       return parsed as Record<string, unknown>;
 106 |     }
 107 |     return null;
 108 |   } catch {
 109 |     return null;
 110 |   }
 111 | }
 112 | 
 113 | export async function handleRequest(
 114 |   request: Request,
 115 |   env: Env,
 116 |   deps: WorkerDeps = {},
 117 | ): Promise<Response> {
 118 |   const url = new URL(request.url);
 119 |   const path = url.pathname;
 120 |   const corsOrigin = getCorsOrigin(request, env);
 121 |   const nowSec = deps.nowSec ? deps.nowSec() : Math.floor(Date.now() / 1000);
 122 |   const jwksFetcher = deps.jwksFetcher ?? defaultGoogleJwksFetcher;
 123 | 
 124 |   if (!path.startsWith('/v1/')) {
 125 |     return jsonErr(makeError('INVALID_INPUT', 'Not found'), corsOrigin);
 126 |   }
 127 | 
 128 |   if (request.method === 'OPTIONS') {
 129 |     return new Response(null, { status: 204, headers: baseHeaders(corsOrigin) });
 130 |   }
 131 | 
 132 |   if (path === '/v1/support/chat' && request.method === 'POST') {
 133 |     return jsonErr(makeError('FEATURE_COMING_SOON', 'AI support chat is coming soon'), corsOrigin);
 134 |   }
 135 | 
 136 |   if (path === '/v1/webhooks/razorpay' && request.method === 'POST') {
 137 |     const bodyRes = await readRawBodyWithLimit(request, MAX_WEBHOOK_BODY_BYTES);
 138 |     if (!bodyRes.ok) {
 139 |       return jsonErr(bodyRes.error, corsOrigin);
 140 |     }
 141 |     const hmacRes = await verifyWebhookHmacHex(
 142 |       bodyRes.value,
 143 |       request.headers.get('x-razorpay-signature'),
 144 |       env.RAZORPAY_WEBHOOK_SECRET,
 145 |     );
 146 |     if (!hmacRes.ok) {
 147 |       return jsonErr(hmacRes.error, corsOrigin);
 148 |     }
 149 |     const rawSha256 = await sha256Hex(bodyRes.value);
 150 | 
 151 |     let parsed: Record<string, unknown>;
 152 |     try {
 153 |       const json = JSON.parse(new TextDecoder().decode(bodyRes.value)) as unknown;
 154 |       if (!json || typeof json !== 'object' || Array.isArray(json)) {
 155 |         return jsonErr(makeError('INVALID_INPUT', 'Malformed webhook JSON'), corsOrigin);
 156 |       }
 157 |       parsed = json as Record<string, unknown>;
 158 |     } catch {
 159 |       return jsonErr(makeError('INVALID_INPUT', 'Malformed webhook JSON'), corsOrigin);
 160 |     }
 161 | 
 162 |     const eventId = typeof parsed.event_id === 'string' ? parsed.event_id : '';
 163 |     const paymentObj = (parsed.payload as { payment?: { entity?: Record<string, unknown> } } | undefined)
 164 |       ?.payment?.entity;
 165 |     const notes = (paymentObj?.notes as Record<string, unknown> | undefined) ?? {};
 166 |     const rawStatus = typeof paymentObj?.status === 'string' ? paymentObj.status : '';
 167 |     const rawPlan = notes.plan;
 168 | 
 169 |     if (!eventId || !paymentObj || !isPaymentStatus(rawStatus) || !isPlanId(rawPlan)) {
 170 |       return jsonErr(makeError('INVALID_INPUT', 'Missing required webhook fields'), corsOrigin);
 171 |     }
 172 | 
 173 |     const webhookPayload: RazorpayWebhookPayload = {
 174 |       event_id: eventId,
 175 |       provider_payment_id: typeof paymentObj.id === 'string' ? paymentObj.id : '',
 176 |       order_id: typeof paymentObj.order_id === 'string' ? paymentObj.order_id : undefined,
 177 |       amount_paise: typeof paymentObj.amount === 'number' ? paymentObj.amount : -1,
 178 |       currency: typeof paymentObj.currency === 'string' ? paymentObj.currency : '',
 179 |       status: rawStatus,
 180 |       shop_id: typeof notes.shop_id === 'string' ? notes.shop_id : undefined,
 181 |       purchase_id: typeof notes.purchase_id === 'string' ? notes.purchase_id : undefined,
 182 |       plan: rawPlan,
 183 |     };
 184 | 
 185 |     const privKey = await resolvePrivateKey(env, deps);
 186 |     const res = await processRazorpayWebhook(env.DB, webhookPayload, rawSha256, nowSec, privKey);
 187 |     return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
 188 |   }
 189 | 
 190 |   // All remaining /v1/** endpoints require verified Google OIDC ID token
 191 |   const authRes = await verifyGoogleIdToken(
 192 |     request.headers.get('authorization'),
 193 |     env.GOOGLE_CLIENT_ID,
 194 |     nowSec,
 195 |     jwksFetcher,
 196 |   );
 197 |   if (!authRes.ok) {
 198 |     return jsonErr(authRes.error, corsOrigin);
 199 |   }
 200 | 
 201 |   if (path === '/v1/me' && request.method === 'GET') {
 202 |     const privKey = await resolvePrivateKey(env, deps);
 203 |     const res = await getMeWithOptionalRefresh(env.DB, authRes.value.sub, nowSec, privKey);
 204 |     return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
 205 |   }
 206 | 
 207 |   if (path === '/v1/checkout/init' && request.method === 'POST') {
 208 |     const body = await parseJsonBody(request);
 209 |     if (!body) {
 210 |       return jsonErr(makeError('INVALID_INPUT', 'Invalid JSON body'), corsOrigin);
 211 |     }
 212 |     const res = await createCheckoutIntent(
 213 |       env.DB,
 214 |       authRes.value.sub,
 215 |       authRes.value.email,
 216 |       body.plan,
 217 |       body.phone,
 218 |       nowSec,
 219 |       deps.makeOrderId,
 220 |     );
 221 |     return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
 222 |   }
 223 | 
 224 |   if (path === '/v1/devices/activate' && request.method === 'POST') {
 225 |     const body = await parseJsonBody(request);
 226 |     if (!body) {
 227 |       return jsonErr(makeError('INVALID_INPUT', 'Invalid JSON body'), corsOrigin);
 228 |     }
 229 |     const res = await activateDevice(
 230 |       env.DB,
 231 |       authRes.value.sub,
 232 |       body.device_id,
 233 |       body.label,
 234 |       nowSec,
 235 |     );
 236 |     return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
 237 |   }
 238 | 
 239 |   if (path === '/v1/devices/deactivate' && request.method === 'POST') {
 240 |     const body = await parseJsonBody(request);
 241 |     if (!body) {
 242 |       return jsonErr(makeError('INVALID_INPUT', 'Invalid JSON body'), corsOrigin);
 243 |     }
 244 |     const res = await deactivateDevice(env.DB, authRes.value.sub, body.device_id, nowSec);
 245 |     return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
 246 |   }
 247 | 
 248 |   if (path === '/v1/account/relink' && request.method === 'POST') {
 249 |     const body = await parseJsonBody(request);
 250 |     if (!body) {
 251 |       return jsonErr(makeError('INVALID_INPUT', 'Invalid JSON body'), corsOrigin);
 252 |     }
 253 |     const clientIp =
 254 |       request.headers.get('cf-connecting-ip') ??
 255 |       request.headers.get('x-forwarded-for') ??
 256 |       'unknown';
 257 |     const ipSha256 = await sha256Hex(new TextEncoder().encode(clientIp));
 258 |     const res = await relinkAccount(
 259 |       env.DB,
 260 |       authRes.value.sub,
 261 |       authRes.value.email,
 262 |       body.purchase_id,
 263 |       body.phone,
 264 |       ipSha256,
 265 |       nowSec,
 266 |     );
 267 |     return res.ok ? jsonOk(res.value, corsOrigin) : jsonErr(res.error, corsOrigin);
 268 |   }
 269 | 
 270 |   return jsonErr(makeError('INVALID_INPUT', 'Route not found'), corsOrigin);
 271 | }
 272 | 
 273 | export default {
 274 |   fetch(request: Request, env: Env): Promise<Response> {
 275 |     return handleRequest(request, env);
 276 |   },
 277 | };
```

## apps/web/worker/pure.ts
```
   1 | import {
   2 |   LICENSE_GRACE_DAYS,
   3 |   MAX_DEVICES,
   4 |   MAX_PHONE_DIGITS,
   5 |   MAX_TOKEN_LEN,
   6 |   MIN_PHONE_DIGITS,
   7 |   PLANS,
   8 |   type LicensePayload,
   9 |   type Result,
  10 |   type WebError,
  11 |   type WebErrorCode,
  12 | } from './types';
  13 | 
  14 | const ERROR_STATUS: Record<WebErrorCode, number> = {
  15 |   UNAUTHENTICATED: 401,
  16 |   INVALID_SIGNATURE: 401,
  17 |   PHONE_MISMATCH: 403,
  18 |   DEVICE_LIMIT_EXCEEDED: 403,
  19 |   LICENSE_REVOKED: 403,
  20 |   SHOP_NOT_FOUND: 404,
  21 |   PURCHASE_NOT_FOUND: 404,
  22 |   DEVICE_NOT_FOUND: 404,
  23 |   ACCOUNT_ALREADY_BOUND: 409,
  24 |   EVENT_CONFLICT: 409,
  25 |   INVALID_INPUT: 400,
  26 |   INVALID_PHONE: 400,
  27 |   PAYLOAD_TOO_LARGE: 413,
  28 |   RATE_LIMITED: 429,
  29 |   CONFIG_ERROR: 500,
  30 |   TOKEN_TOO_LARGE: 500,
  31 |   FEATURE_COMING_SOON: 501,
  32 | };
  33 | 
  34 | const UTC_SECOND_ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
  35 | const E164_RE = /^\+[1-9]\d{9,14}$/;
  36 | const BASE64URL_NOPAD_RE = /^[A-Za-z0-9_-]*$/;
  37 | const HEX64_LOWER_RE = /^[0-9a-f]{64}$/;
  38 | const SECONDS_PER_DAY = 86400;
  39 | 
  40 | function ok<T>(value: T): Result<T> {
  41 |   return { ok: true, value };
  42 | }
  43 | 
  44 | function err<T = never>(error: WebError): Result<T> {
  45 |   return { ok: false, error };
  46 | }
  47 | 
  48 | function parseUtcSecondIso(iso: string): number | null {
  49 |   if (!UTC_SECOND_ISO_RE.test(iso)) {
  50 |     return null;
  51 |   }
  52 |   const ms = Date.parse(iso);
  53 |   if (!Number.isFinite(ms)) {
  54 |     return null;
  55 |   }
  56 |   const normalized = new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z');
  57 |   if (normalized !== iso) {
  58 |     return null;
  59 |   }
  60 |   return Math.floor(ms / 1000);
  61 | }
  62 | 
  63 | export function makeError(code: WebErrorCode, message: string): WebError {
  64 |   return {
  65 |     code,
  66 |     status: ERROR_STATUS[code],
  67 |     message,
  68 |   };
  69 | }
  70 | 
  71 | export function normalizePhone(raw: string): Result<string> {
  72 |   const stripped = raw.replace(/[\s-]+/g, '');
  73 |   const hasPlus = stripped.startsWith('+');
  74 |   const digits = hasPlus ? stripped.slice(1) : stripped;
  75 | 
  76 |   if (
  77 |     !/^\d+$/.test(digits) ||
  78 |     digits.length < MIN_PHONE_DIGITS ||
  79 |     digits.length > MAX_PHONE_DIGITS
  80 |   ) {
  81 |     return err(makeError('INVALID_PHONE', 'Invalid phone number'));
  82 |   }
  83 | 
  84 |   const canonical =
  85 |     !hasPlus && digits.length === MIN_PHONE_DIGITS ? `+91${digits}` : `+${digits}`;
  86 | 
  87 |   if (!E164_RE.test(canonical)) {
  88 |     return err(makeError('INVALID_PHONE', 'Invalid phone number'));
  89 |   }
  90 | 
  91 |   return ok(canonical);
  92 | }
  93 | 
  94 | export function base64UrlEncodeNoPad(bytes: Uint8Array): string {
  95 |   let binary = '';
  96 |   for (const byte of bytes) {
  97 |     binary += String.fromCharCode(byte);
  98 |   }
  99 |   return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
 100 | }
 101 | 
 102 | export function base64UrlDecodeNoPad(b64u: string): Result<Uint8Array> {
 103 |   if (!BASE64URL_NOPAD_RE.test(b64u) || b64u.length % 4 === 1) {
 104 |     return err(makeError('INVALID_INPUT', 'Invalid base64url encoding'));
 105 |   }
 106 |   if (b64u.length === 0) {
 107 |     return ok(new Uint8Array(0));
 108 |   }
 109 | 
 110 |   const padLen = (4 - (b64u.length % 4)) % 4;
 111 |   const padded = b64u.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
 112 | 
 113 |   let binary: string;
 114 |   try {
 115 |     binary = atob(padded);
 116 |   } catch {
 117 |     return err(makeError('INVALID_INPUT', 'Invalid base64url encoding'));
 118 |   }
 119 | 
 120 |   const out = new Uint8Array(binary.length);
 121 |   for (let i = 0; i < binary.length; i++) {
 122 |     out[i] = binary.charCodeAt(i);
 123 |   }
 124 |   return ok(out);
 125 | }
 126 | 
 127 | export function hexToBytesStrictLower(hex: string): Result<Uint8Array> {
 128 |   if (!HEX64_LOWER_RE.test(hex)) {
 129 |     return err(makeError('INVALID_SIGNATURE', 'Invalid hex signature'));
 130 |   }
 131 |   const out = new Uint8Array(32);
 132 |   for (let i = 0; i < 32; i++) {
 133 |     out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
 134 |   }
 135 |   return ok(out);
 136 | }
 137 | 
 138 | export function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
 139 |   if (a.length !== b.length) {
 140 |     return false;
 141 |   }
 142 |   let diff = 0;
 143 |   for (let i = 0; i < a.length; i++) {
 144 |     diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
 145 |   }
 146 |   return diff === 0;
 147 | }
 148 | 
 149 | export function toUtcSecondIso(epochSec: number): string {
 150 |   const sec = Math.floor(epochSec);
 151 |   return new Date(sec * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z');
 152 | }
 153 | 
 154 | export function computeLeaseExpiryIso(
 155 |   nowSec: number,
 156 |   subscriptionExpiresSec: number,
 157 | ): Result<{ issued_at: string; lease_expires_at: string; can_refresh: boolean }> {
 158 |   if (
 159 |     !Number.isFinite(nowSec) ||
 160 |     !Number.isFinite(subscriptionExpiresSec) ||
 161 |     nowSec < 0 ||
 162 |     subscriptionExpiresSec < 0
 163 |   ) {
 164 |     return err(makeError('INVALID_INPUT', 'Invalid epoch timestamp'));
 165 |   }
 166 | 
 167 |   const now = Math.floor(nowSec);
 168 |   const subExp = Math.floor(subscriptionExpiresSec);
 169 | 
 170 |   if (now + 1 >= subExp) {
 171 |     return ok({
 172 |       issued_at: toUtcSecondIso(now),
 173 |       lease_expires_at: toUtcSecondIso(subExp),
 174 |       can_refresh: false,
 175 |     });
 176 |   }
 177 | 
 178 |   const leaseSec = Math.min(now + LICENSE_GRACE_DAYS * SECONDS_PER_DAY, subExp);
 179 |   return ok({
 180 |     issued_at: toUtcSecondIso(now),
 181 |     lease_expires_at: toUtcSecondIso(leaseSec),
 182 |     can_refresh: true,
 183 |   });
 184 | }
 185 | 
 186 | export function buildLicensePayloadBytes(payload: LicensePayload): Result<Uint8Array> {
 187 |   if (payload.plan !== 'monthly' && payload.plan !== 'yearly') {
 188 |     return err(makeError('INVALID_INPUT', 'Invalid license plan'));
 189 |   }
 190 | 
 191 |   const issuedSec = parseUtcSecondIso(payload.issued_at);
 192 |   const expiresSec = parseUtcSecondIso(payload.expires_at);
 193 |   if (issuedSec === null || expiresSec === null) {
 194 |     return err(makeError('INVALID_INPUT', 'Invalid license timestamp format'));
 195 |   }
 196 | 
 197 |   if (expiresSec <= issuedSec) {
 198 |     return err(makeError('INVALID_INPUT', 'License expires_at must be after issued_at'));
 199 |   }
 200 | 
 201 |   if (expiresSec - issuedSec > LICENSE_GRACE_DAYS * SECONDS_PER_DAY) {
 202 |     return err(makeError('INVALID_INPUT', 'License lease exceeds grace window'));
 203 |   }
 204 | 
 205 |   const canonical: LicensePayload = {
 206 |     issued_at: payload.issued_at,
 207 |     expires_at: payload.expires_at,
 208 |     plan: payload.plan,
 209 |   };
 210 | 
 211 |   return ok(new TextEncoder().encode(JSON.stringify(canonical)));
 212 | }
 213 | 
 214 | export function formatTokenText(jsonBytes: Uint8Array, sigBytes: Uint8Array): Result<string> {
 215 |   if (sigBytes.length !== 64) {
 216 |     return err(makeError('INVALID_INPUT', 'Signature must be 64 bytes'));
 217 |   }
 218 | 
 219 |   const token = `${base64UrlEncodeNoPad(jsonBytes)}.${base64UrlEncodeNoPad(sigBytes)}`;
 220 |   if (token.length > MAX_TOKEN_LEN) {
 221 |     return err(makeError('TOKEN_TOO_LARGE', 'License token exceeds maximum length'));
 222 |   }
 223 | 
 224 |   return ok(token);
 225 | }
 226 | 
 227 | export function computeYearlySavings(): {
 228 |   monthlyTotalPaise: number;
 229 |   yearlyPaise: number;
 230 |   savingsPaise: number;
 231 |   discountPercent: number;
 232 | } {
 233 |   const monthlyTotalPaise = PLANS.monthly.amount_paise * 12;
 234 |   const yearlyPaise = PLANS.yearly.amount_paise;
 235 |   const savingsPaise = monthlyTotalPaise - yearlyPaise;
 236 |   const discountPercent = Math.round((savingsPaise / monthlyTotalPaise) * 10000) / 100;
 237 | 
 238 |   return {
 239 |     monthlyTotalPaise,
 240 |     yearlyPaise,
 241 |     savingsPaise,
 242 |     discountPercent,
 243 |   };
 244 | }
 245 | 
 246 | export function checkDeviceSlot(
 247 |   activeIds: readonly string[],
 248 |   requestedId: string,
 249 |   requestedStatus: 'new' | 'active' | 'revoked',
 250 | ): 'allow_existing' | 'allow_new' | 'deny_limit' {
 251 |   if (requestedStatus === 'active') {
 252 |     return 'allow_existing';
 253 |   }
 254 |   if (requestedStatus === 'new' && activeIds.includes(requestedId)) {
 255 |     return 'allow_existing';
 256 |   }
 257 |   if (activeIds.length >= MAX_DEVICES) {
 258 |     return 'deny_limit';
 259 |   }
 260 |   return 'allow_new';
 261 | }
```

## apps/web/worker/store.ts
```
   1 | import {
   2 |   computeLeaseExpiryIso,
   3 |   makeError,
   4 |   normalizePhone,
   5 |   toUtcSecondIso,
   6 | } from './pure';
   7 | import { signLicenseToken } from './auth';
   8 | import {
   9 |   MAX_DEVICE_ID_LEN,
  10 |   MAX_DEVICE_LABEL_LEN,
  11 |   MAX_PURCHASE_ID_LEN,
  12 |   PLANS,
  13 |   RELINK_RATE_LIMIT,
  14 |   RELINK_WINDOW_SECONDS,
  15 |   type DeviceStatus,
  16 |   type LicenseStatus,
  17 |   type PaymentStatus,
  18 |   type PlanId,
  19 |   type Result,
  20 | } from './types';
  21 | 
  22 | export interface ShopRow {
  23 |   shop_id: string;
  24 |   phone: string;
  25 |   purchase_id: string;
  26 |   google_sub: string;
  27 |   email: string;
  28 |   created_at: string;
  29 |   updated_at: string;
  30 | }
  31 | 
  32 | export interface LicenseRow {
  33 |   license_id: string;
  34 |   shop_id: string;
  35 |   plan: PlanId;
  36 |   issued_at: string;
  37 |   subscription_expires_at: string;
  38 |   lease_expires_at: string;
  39 |   token_text: string;
  40 |   status: LicenseStatus;
  41 |   created_at: string;
  42 | }
  43 | 
  44 | export interface DeviceRow {
  45 |   shop_id: string;
  46 |   device_id: string;
  47 |   label: string | null;
  48 |   status: DeviceStatus;
  49 |   activated_at: string;
  50 |   last_seen_at: string;
  51 | }
  52 | 
  53 | export interface CheckoutIntentRow {
  54 |   intent_id: string;
  55 |   order_id: string;
  56 |   shop_id: string;
  57 |   purchase_id: string;
  58 |   google_sub: string;
  59 |   email: string;
  60 |   phone: string;
  61 |   plan: PlanId;
  62 |   amount_paise: number;
  63 |   currency: string;
  64 |   status: 'created' | 'captured' | 'expired';
  65 |   created_at: string;
  66 | }
  67 | 
  68 | export interface MeResponse {
  69 |   shop_id: string;
  70 |   phone: string;
  71 |   purchase_id: string;
  72 |   email: string;
  73 |   license: {
  74 |     token_text: string | null;
  75 |     plan: PlanId;
  76 |     issued_at: string;
  77 |     lease_expires_at: string;
  78 |     subscription_expires_at: string;
  79 |     status: 'active' | 'revoked' | 'expired';
  80 |   } | null;
  81 |   devices: DeviceRow[];
  82 | }
  83 | 
  84 | export interface CheckoutInitResponse {
  85 |   shop_id: string;
  86 |   purchase_id: string;
  87 |   order_id: string;
  88 |   plan: PlanId;
  89 |   amount_paise: number;
  90 |   currency: 'INR';
  91 |   notes: {
  92 |     shop_id: string;
  93 |     purchase_id: string;
  94 |     plan: PlanId;
  95 |   };
  96 | }
  97 | 
  98 | export interface RazorpayWebhookPayload {
  99 |   event_id: string;
 100 |   provider_payment_id: string;
 101 |   order_id?: string;
 102 |   amount_paise: number;
 103 |   currency: string;
 104 |   status: PaymentStatus;
 105 |   shop_id?: string;
 106 |   purchase_id?: string;
 107 |   plan: PlanId;
 108 | }
 109 | 
 110 | const SECONDS_PER_DAY = 86400;
 111 | 
 112 | function parseIsoSec(iso: string): number {
 113 |   return Math.floor(Date.parse(iso) / 1000);
 114 | }
 115 | 
 116 | function makePurchaseId(): string {
 117 |   const bytes = new Uint8Array(10);
 118 |   crypto.getRandomValues(bytes);
 119 |   const alphabet = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
 120 |   let body = '';
 121 |   for (const b of bytes) {
 122 |     body += alphabet[b % alphabet.length];
 123 |   }
 124 |   return `HK-${body}`;
 125 | }
 126 | 
 127 | export function isPlanId(v: unknown): v is PlanId {
 128 |   return v === 'monthly' || v === 'yearly';
 129 | }
 130 | 
 131 | export function isPaymentStatus(v: unknown): v is PaymentStatus {
 132 |   return v === 'captured' || v === 'refunded' || v === 'failed';
 133 | }
 134 | 
 135 | function validateDeviceId(raw: unknown): Result<string> {
 136 |   if (typeof raw !== 'string') {
 137 |     return { ok: false, error: makeError('INVALID_INPUT', 'device_id must be a string') };
 138 |   }
 139 |   const trimmed = raw.trim();
 140 |   if (trimmed.length === 0 || trimmed.length > MAX_DEVICE_ID_LEN) {
 141 |     return { ok: false, error: makeError('INVALID_INPUT', 'Invalid device_id length') };
 142 |   }
 143 |   return { ok: true, value: trimmed };
 144 | }
 145 | 
 146 | function validateDeviceLabel(raw: unknown): Result<string | null> {
 147 |   if (raw === undefined || raw === null) {
 148 |     return { ok: true, value: null };
 149 |   }
 150 |   if (typeof raw !== 'string') {
 151 |     return { ok: false, error: makeError('INVALID_INPUT', 'label must be a string') };
 152 |   }
 153 |   const trimmed = raw.trim();
 154 |   if (trimmed.length === 0) {
 155 |     return { ok: true, value: null };
 156 |   }
 157 |   if (trimmed.length > MAX_DEVICE_LABEL_LEN) {
 158 |     return { ok: false, error: makeError('INVALID_INPUT', 'Invalid label length') };
 159 |   }
 160 |   return { ok: true, value: trimmed };
 161 | }
 162 | 
 163 | export async function getMeWithOptionalRefresh(
 164 |   db: D1Database,
 165 |   googleSub: string,
 166 |   nowSec: number,
 167 |   privateKey: CryptoKey | null,
 168 | ): Promise<Result<MeResponse>> {
 169 |   const shop = await db
 170 |     .prepare('SELECT * FROM shops WHERE google_sub = ?')
 171 |     .bind(googleSub)
 172 |     .first<ShopRow>();
 173 | 
 174 |   if (!shop) {
 175 |     return { ok: false, error: makeError('SHOP_NOT_FOUND', 'Shop not found for account') };
 176 |   }
 177 | 
 178 |   let license = await db
 179 |     .prepare(
 180 |       'SELECT * FROM licenses WHERE shop_id = ? ORDER BY created_at DESC, rowid DESC LIMIT 1',
 181 |     )
 182 |     .bind(shop.shop_id)
 183 |     .first<LicenseRow>();
 184 | 
 185 |   const devicesRes = await db
 186 |     .prepare('SELECT * FROM devices WHERE shop_id = ? ORDER BY activated_at ASC, device_id ASC')
 187 |     .bind(shop.shop_id)
 188 |     .all<DeviceRow>();
 189 |   const devices = devicesRes.results ?? [];
 190 | 
 191 |   if (!license) {
 192 |     return {
 193 |       ok: true,
 194 |       value: {
 195 |         shop_id: shop.shop_id,
 196 |         phone: shop.phone,
 197 |         purchase_id: shop.purchase_id,
 198 |         email: shop.email,
 199 |         license: null,
 200 |         devices,
 201 |       },
 202 |     };
 203 |   }
 204 | 
 205 |   const subExpSec = parseIsoSec(license.subscription_expires_at);
 206 |   const leaseExpSec = parseIsoSec(license.lease_expires_at);
 207 | 
 208 |   if (license.status === 'revoked') {
 209 |     return {
 210 |       ok: true,
 211 |       value: {
 212 |         shop_id: shop.shop_id,
 213 |         phone: shop.phone,
 214 |         purchase_id: shop.purchase_id,
 215 |         email: shop.email,
 216 |         license: {
 217 |           token_text: null,
 218 |           plan: license.plan,
 219 |           issued_at: license.issued_at,
 220 |           lease_expires_at: license.lease_expires_at,
 221 |           subscription_expires_at: license.subscription_expires_at,
 222 |           status: 'revoked',
 223 |         },
 224 |         devices,
 225 |       },
 226 |     };
 227 |   }
 228 | 
 229 |   if (nowSec >= subExpSec) {
 230 |     return {
 231 |       ok: true,
 232 |       value: {
 233 |         shop_id: shop.shop_id,
 234 |         phone: shop.phone,
 235 |         purchase_id: shop.purchase_id,
 236 |         email: shop.email,
 237 |         license: {
 238 |           token_text: license.token_text,
 239 |           plan: license.plan,
 240 |           issued_at: license.issued_at,
 241 |           lease_expires_at: license.lease_expires_at,
 242 |           subscription_expires_at: license.subscription_expires_at,
 243 |           status: 'expired',
 244 |         },
 245 |         devices,
 246 |       },
 247 |     };
 248 |   }
 249 | 
 250 |   // Whole-second UTC guard (R2-3): only re-sign and update when now_sec + 1 < subscription_expires_sec
 251 |   if (nowSec >= leaseExpSec && privateKey) {
 252 |     const windowRes = computeLeaseExpiryIso(nowSec, subExpSec);
 253 |     if (windowRes.ok && windowRes.value.can_refresh) {
 254 |       const signed = await signLicenseToken(
 255 |         {
 256 |           issued_at: windowRes.value.issued_at,
 257 |           expires_at: windowRes.value.lease_expires_at,
 258 |           plan: license.plan,
 259 |         },
 260 |         privateKey,
 261 |       );
 262 |       if (signed.ok) {
 263 |         await db
 264 |           .prepare(
 265 |             "UPDATE licenses SET issued_at = ?, lease_expires_at = ?, token_text = ? WHERE license_id = ? AND status = 'active'",
 266 |           )
 267 |           .bind(
 268 |             windowRes.value.issued_at,
 269 |             windowRes.value.lease_expires_at,
 270 |             signed.value,
 271 |             license.license_id,
 272 |           )
 273 |           .run();
 274 |         license = {
 275 |           ...license,
 276 |           issued_at: windowRes.value.issued_at,
 277 |           lease_expires_at: windowRes.value.lease_expires_at,
 278 |           token_text: signed.value,
 279 |         };
 280 |       }
 281 |     }
 282 |   }
 283 | 
 284 |   return {
 285 |     ok: true,
 286 |     value: {
 287 |       shop_id: shop.shop_id,
 288 |       phone: shop.phone,
 289 |       purchase_id: shop.purchase_id,
 290 |       email: shop.email,
 291 |       license: {
 292 |         token_text: license.token_text,
 293 |         plan: license.plan,
 294 |         issued_at: license.issued_at,
 295 |         lease_expires_at: license.lease_expires_at,
 296 |         subscription_expires_at: license.subscription_expires_at,
 297 |         status: 'active',
 298 |       },
 299 |       devices,
 300 |     },
 301 |   };
 302 | }
 303 | 
 304 | export async function createCheckoutIntent(
 305 |   db: D1Database,
 306 |   googleSub: string,
 307 |   email: string,
 308 |   rawPlan: unknown,
 309 |   rawPhone: unknown,
 310 |   nowSec: number,
 311 |   makeOrderId: () => string = () => `order_test_${crypto.randomUUID()}`,
 312 | ): Promise<Result<CheckoutInitResponse>> {
 313 |   if (!isPlanId(rawPlan)) {
 314 |     return { ok: false, error: makeError('INVALID_INPUT', 'Invalid plan') };
 315 |   }
 316 |   if (typeof rawPhone !== 'string') {
 317 |     return { ok: false, error: makeError('INVALID_PHONE', 'Invalid phone number') };
 318 |   }
 319 |   const phoneRes = normalizePhone(rawPhone);
 320 |   if (!phoneRes.ok) {
 321 |     return phoneRes;
 322 |   }
 323 |   const phone = phoneRes.value;
 324 | 
 325 |   const existingBySub = await db
 326 |     .prepare('SELECT * FROM shops WHERE google_sub = ?')
 327 |     .bind(googleSub)
 328 |     .first<ShopRow>();
 329 | 
 330 |   if (existingBySub && existingBySub.phone !== phone) {
 331 |     return { ok: false, error: makeError('PHONE_MISMATCH', 'Phone does not match existing shop') };
 332 |   }
 333 | 
 334 |   const existingByPhone = await db
 335 |     .prepare('SELECT * FROM shops WHERE phone = ?')
 336 |     .bind(phone)
 337 |     .first<ShopRow>();
 338 | 
 339 |   if (existingByPhone && existingByPhone.google_sub !== googleSub) {
 340 |     return {
 341 |       ok: false,
 342 |       error: makeError('ACCOUNT_ALREADY_BOUND', 'Phone is already bound to another account'),
 343 |     };
 344 |   }
 345 | 
 346 |   const shopId = existingBySub?.shop_id ?? crypto.randomUUID();
 347 |   const purchaseId = existingBySub?.purchase_id ?? makePurchaseId();
 348 |   const intentId = crypto.randomUUID();
 349 |   const orderId = makeOrderId();
 350 |   const amountPaise = PLANS[rawPlan].amount_paise;
 351 |   const createdAt = toUtcSecondIso(nowSec);
 352 | 
 353 |   // Writes ONLY to checkout_intents — never creates an unpaid shops row (R2-2).
 354 |   await db
 355 |     .prepare(
 356 |       `INSERT INTO checkout_intents (
 357 |         intent_id, order_id, shop_id, purchase_id, google_sub, email, phone,
 358 |         plan, amount_paise, currency, status, created_at
 359 |       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'INR', 'created', ?)`,
 360 |     )
 361 |     .bind(
 362 |       intentId,
 363 |       orderId,
 364 |       shopId,
 365 |       purchaseId,
 366 |       googleSub,
 367 |       email,
 368 |       phone,
 369 |       rawPlan,
 370 |       amountPaise,
 371 |       createdAt,
 372 |     )
 373 |     .run();
 374 | 
 375 |   return {
 376 |     ok: true,
 377 |     value: {
 378 |       shop_id: shopId,
 379 |       purchase_id: purchaseId,
 380 |       order_id: orderId,
 381 |       plan: rawPlan,
 382 |       amount_paise: amountPaise,
 383 |       currency: 'INR',
 384 |       notes: {
 385 |         shop_id: shopId,
 386 |         purchase_id: purchaseId,
 387 |         plan: rawPlan,
 388 |       },
 389 |     },
 390 |   };
 391 | }
 392 | 
 393 | export async function activateDevice(
 394 |   db: D1Database,
 395 |   googleSub: string,
 396 |   rawDeviceId: unknown,
 397 |   rawLabel: unknown,
 398 |   nowSec: number,
 399 | ): Promise<Result<{ device_id: string; status: 'active'; active_count: number }>> {
 400 |   const idRes = validateDeviceId(rawDeviceId);
 401 |   if (!idRes.ok) {
 402 |     return idRes;
 403 |   }
 404 |   const labelRes = validateDeviceLabel(rawLabel);
 405 |   if (!labelRes.ok) {
 406 |     return labelRes;
 407 |   }
 408 | 
 409 |   const shop = await db
 410 |     .prepare('SELECT * FROM shops WHERE google_sub = ?')
 411 |     .bind(googleSub)
 412 |     .first<ShopRow>();
 413 |   if (!shop) {
 414 |     return { ok: false, error: makeError('SHOP_NOT_FOUND', 'Shop not found for account') };
 415 |   }
 416 | 
 417 |   const activeLicense = await db
 418 |     .prepare("SELECT * FROM licenses WHERE shop_id = ? AND status = 'active' LIMIT 1")
 419 |     .bind(shop.shop_id)
 420 |     .first<LicenseRow>();
 421 | 
 422 |   if (!activeLicense || nowSec >= parseIsoSec(activeLicense.subscription_expires_at)) {
 423 |     return { ok: false, error: makeError('LICENSE_REVOKED', 'No active valid license') };
 424 |   }
 425 | 
 426 |   const nowIso = toUtcSecondIso(nowSec);
 427 |   // Single atomic conditional SQL write + D1.batch() (Audit R1 B1):
 428 |   // - If device is already 'active', update last_seen_at/label idempotently (no slot consumed).
 429 |   // - If device is 'revoked', reactivate ONLY if active count < 2.
 430 |   // - If device is new, insert ONLY if active count < 2.
 431 |   // SQLite BEFORE INSERT / BEFORE UPDATE triggers remain the hard DB-level backstop.
 432 |   try {
 433 |     const [, activeCheck] = await db.batch([
 434 |       db
 435 |         .prepare(
 436 |           `UPDATE devices
 437 |            SET status = 'active',
 438 |                label = COALESCE(?, label),
 439 |                activated_at = CASE WHEN status = 'revoked' THEN ? ELSE activated_at END,
 440 |                last_seen_at = ?
 441 |            WHERE shop_id = ?
 442 |              AND device_id = ?
 443 |              AND (
 444 |                status = 'active'
 445 |                OR (SELECT COUNT(*) FROM devices WHERE shop_id = ? AND status = 'active') < 2
 446 |              )`,
 447 |         )
 448 |         .bind(labelRes.value, nowIso, nowIso, shop.shop_id, idRes.value, shop.shop_id),
 449 |       db
 450 |         .prepare(
 451 |           `INSERT INTO devices (shop_id, device_id, label, status, activated_at, last_seen_at)
 452 |            SELECT ?, ?, ?, 'active', ?, ?
 453 |            WHERE NOT EXISTS (SELECT 1 FROM devices WHERE shop_id = ? AND device_id = ?)
 454 |              AND (SELECT COUNT(*) FROM devices WHERE shop_id = ? AND status = 'active') < 2`,
 455 |         )
 456 |         .bind(
 457 |           shop.shop_id,
 458 |           idRes.value,
 459 |           labelRes.value,
 460 |           nowIso,
 461 |           nowIso,
 462 |           shop.shop_id,
 463 |           idRes.value,
 464 |           shop.shop_id,
 465 |         ),
 466 |     ]);
 467 |     void activeCheck;
 468 |   } catch (e) {
 469 |     const msg = e instanceof Error ? e.message : String(e);
 470 |     if (msg.includes('DEVICE_LIMIT_EXCEEDED')) {
 471 |       return { ok: false, error: makeError('DEVICE_LIMIT_EXCEEDED', 'Maximum 2 active devices allowed') };
 472 |     }
 473 |     throw e;
 474 |   }
 475 | 
 476 |   const verifiedRow = await db
 477 |     .prepare("SELECT status FROM devices WHERE shop_id = ? AND device_id = ?")
 478 |     .bind(shop.shop_id, idRes.value)
 479 |     .first<{ status: DeviceStatus }>();
 480 |   if (!verifiedRow || verifiedRow.status !== 'active') {
 481 |     return { ok: false, error: makeError('DEVICE_LIMIT_EXCEEDED', 'Maximum 2 active devices allowed') };
 482 |   }
 483 | 
 484 |   const countRow = await db
 485 |     .prepare("SELECT COUNT(*) AS cnt FROM devices WHERE shop_id = ? AND status = 'active'")
 486 |     .bind(shop.shop_id)
 487 |     .first<{ cnt: number }>();
 488 | 
 489 |   return {
 490 |     ok: true,
 491 |     value: {
 492 |       device_id: idRes.value,
 493 |       status: 'active',
 494 |       active_count: Number(countRow?.cnt ?? 1),
 495 |     },
 496 |   };
 497 | }
 498 | 
 499 | export async function deactivateDevice(
 500 |   db: D1Database,
 501 |   googleSub: string,
 502 |   rawDeviceId: unknown,
 503 |   nowSec: number,
 504 | ): Promise<Result<{ device_id: string; status: 'revoked'; active_count: number }>> {
 505 |   const idRes = validateDeviceId(rawDeviceId);
 506 |   if (!idRes.ok) {
 507 |     return idRes;
 508 |   }
 509 | 
 510 |   const shop = await db
 511 |     .prepare('SELECT * FROM shops WHERE google_sub = ?')
 512 |     .bind(googleSub)
 513 |     .first<ShopRow>();
 514 |   if (!shop) {
 515 |     return { ok: false, error: makeError('SHOP_NOT_FOUND', 'Shop not found for account') };
 516 |   }
 517 | 
 518 |   const existing = await db
 519 |     .prepare("SELECT device_id FROM devices WHERE shop_id = ? AND device_id = ? AND status = 'active'")
 520 |     .bind(shop.shop_id, idRes.value)
 521 |     .first<{ device_id: string }>();
 522 | 
 523 |   if (!existing) {
 524 |     return { ok: false, error: makeError('DEVICE_NOT_FOUND', 'Active device not found') };
 525 |   }
 526 | 
 527 |   const nowIso = toUtcSecondIso(nowSec);
 528 |   await db
 529 |     .prepare(
 530 |       "UPDATE devices SET status = 'revoked', last_seen_at = ? WHERE shop_id = ? AND device_id = ? AND status = 'active'",
 531 |     )
 532 |     .bind(nowIso, shop.shop_id, idRes.value)
 533 |     .run();
 534 | 
 535 |   const countRow = await db
 536 |     .prepare("SELECT COUNT(*) AS cnt FROM devices WHERE shop_id = ? AND status = 'active'")
 537 |     .bind(shop.shop_id)
 538 |     .first<{ cnt: number }>();
 539 | 
 540 |   return {
 541 |     ok: true,
 542 |     value: {
 543 |       device_id: idRes.value,
 544 |       status: 'revoked',
 545 |       active_count: Number(countRow?.cnt ?? 0),
 546 |     },
 547 |   };
 548 | }
 549 | 
 550 | export async function relinkAccount(
 551 |   db: D1Database,
 552 |   newGoogleSub: string,
 553 |   newEmail: string,
 554 |   rawPurchaseId: unknown,
 555 |   rawPhone: unknown,
 556 |   ipSha256: string,
 557 |   nowSec: number,
 558 | ): Promise<Result<{ shop_id: string; email: string; google_sub: string; relinked: boolean }>> {
 559 |   if (
 560 |     typeof rawPurchaseId !== 'string' ||
 561 |     rawPurchaseId.trim().length === 0 ||
 562 |     rawPurchaseId.trim().length > MAX_PURCHASE_ID_LEN
 563 |   ) {
 564 |     return { ok: false, error: makeError('INVALID_INPUT', 'Invalid purchase_id') };
 565 |   }
 566 |   const purchaseId = rawPurchaseId.trim();
 567 | 
 568 |   if (typeof rawPhone !== 'string') {
 569 |     return { ok: false, error: makeError('INVALID_PHONE', 'Invalid phone number') };
 570 |   }
 571 |   const phoneRes = normalizePhone(rawPhone);
 572 |   if (!phoneRes.ok) {
 573 |     return phoneRes;
 574 |   }
 575 |   const phone = phoneRes.value;
 576 | 
 577 |   const cutoffIso = toUtcSecondIso(nowSec - RELINK_WINDOW_SECONDS);
 578 |   const nowIso = toUtcSecondIso(nowSec);
 579 | 
 580 |   const byPurchase = await db
 581 |     .prepare(
 582 |       'SELECT COUNT(*) AS cnt FROM relink_attempts WHERE purchase_id = ? AND created_at > ?',
 583 |     )
 584 |     .bind(purchaseId, cutoffIso)
 585 |     .first<{ cnt: number }>();
 586 |   const byIp = await db
 587 |     .prepare(
 588 |       'SELECT COUNT(*) AS cnt FROM relink_attempts WHERE ip_sha256 = ? AND created_at > ?',
 589 |     )
 590 |     .bind(ipSha256, cutoffIso)
 591 |     .first<{ cnt: number }>();
 592 | 
 593 |   if (
 594 |     Number(byPurchase?.cnt ?? 0) >= RELINK_RATE_LIMIT ||
 595 |     Number(byIp?.cnt ?? 0) >= RELINK_RATE_LIMIT
 596 |   ) {
 597 |     return { ok: false, error: makeError('RATE_LIMITED', 'Too many relink attempts; try later') };
 598 |   }
 599 | 
 600 |   await db
 601 |     .prepare(
 602 |       'INSERT INTO relink_attempts (id, purchase_id, ip_sha256, created_at) VALUES (?, ?, ?, ?)',
 603 |     )
 604 |     .bind(crypto.randomUUID(), purchaseId, ipSha256, nowIso)
 605 |     .run();
 606 | 
 607 |   const shop = await db
 608 |     .prepare('SELECT * FROM shops WHERE purchase_id = ?')
 609 |     .bind(purchaseId)
 610 |     .first<ShopRow>();
 611 | 
 612 |   if (!shop) {
 613 |     return { ok: false, error: makeError('PURCHASE_NOT_FOUND', 'Purchase ID not found') };
 614 |   }
 615 |   if (shop.phone !== phone) {
 616 |     return { ok: false, error: makeError('PHONE_MISMATCH', 'Phone does not match purchase') };
 617 |   }
 618 |   if (shop.google_sub === newGoogleSub) {
 619 |     return {
 620 |       ok: true,
 621 |       value: {
 622 |         shop_id: shop.shop_id,
 623 |         email: shop.email,
 624 |         google_sub: shop.google_sub,
 625 |         relinked: false,
 626 |       },
 627 |     };
 628 |   }
 629 | 
 630 |   const conflicting = await db
 631 |     .prepare('SELECT shop_id FROM shops WHERE google_sub = ?')
 632 |     .bind(newGoogleSub)
 633 |     .first<{ shop_id: string }>();
 634 | 
 635 |   if (conflicting && conflicting.shop_id !== shop.shop_id) {
 636 |     return {
 637 |       ok: false,
 638 |       error: makeError('ACCOUNT_ALREADY_BOUND', 'Google account is already linked to another shop'),
 639 |     };
 640 |   }
 641 | 
 642 |   await db.batch([
 643 |     db
 644 |       .prepare('UPDATE shops SET google_sub = ?, email = ?, updated_at = ? WHERE shop_id = ?')
 645 |       .bind(newGoogleSub, newEmail, nowIso, shop.shop_id),
 646 |     db
 647 |       .prepare(
 648 |         'INSERT INTO relink_audit (id, shop_id, old_google_sub, new_google_sub, old_email, new_email, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
 649 |       )
 650 |       .bind(
 651 |         crypto.randomUUID(),
 652 |         shop.shop_id,
 653 |         shop.google_sub,
 654 |         newGoogleSub,
 655 |         shop.email,
 656 |         newEmail,
 657 |         nowIso,
 658 |       ),
 659 |   ]);
 660 | 
 661 |   return {
 662 |     ok: true,
 663 |     value: {
 664 |       shop_id: shop.shop_id,
 665 |       email: newEmail,
 666 |       google_sub: newGoogleSub,
 667 |       relinked: true,
 668 |     },
 669 |   };
 670 | }
 671 | 
 672 | export async function processRazorpayWebhook(
 673 |   db: D1Database,
 674 |   payload: RazorpayWebhookPayload,
 675 |   rawSha256: string,
 676 |   nowSec: number,
 677 |   privateKey: CryptoKey | null,
 678 | ): Promise<
 679 |   Result<{ ok: true; idempotent: boolean; status: PaymentStatus; license_id?: string }>
 680 | > {
 681 |   if (!payload.event_id || !payload.provider_payment_id) {
 682 |     return { ok: false, error: makeError('INVALID_INPUT', 'Missing event_id or payment id') };
 683 |   }
 684 |   if (!isPlanId(payload.plan) || !isPaymentStatus(payload.status)) {
 685 |     return { ok: false, error: makeError('INVALID_INPUT', 'Invalid plan or payment status') };
 686 |   }
 687 |   if (payload.currency !== 'INR') {
 688 |     return { ok: false, error: makeError('INVALID_INPUT', 'Unsupported currency') };
 689 |   }
 690 |   if (payload.amount_paise !== PLANS[payload.plan].amount_paise) {
 691 |     return { ok: false, error: makeError('INVALID_INPUT', 'Amount does not match plan catalog') };
 692 |   }
 693 | 
 694 |   // 1. Check event_id idempotency first
 695 |   const existingEvent = await db
 696 |     .prepare('SELECT event_id, raw_sha256, status FROM payment_events WHERE event_id = ?')
 697 |     .bind(payload.event_id)
 698 |     .first<{ event_id: string; raw_sha256: string; status: PaymentStatus }>();
 699 | 
 700 |   if (existingEvent) {
 701 |     if (existingEvent.raw_sha256 === rawSha256) {
 702 |       return {
 703 |         ok: true,
 704 |         value: { ok: true, idempotent: true, status: existingEvent.status },
 705 |       };
 706 |     }
 707 |     return {
 708 |       ok: false,
 709 |       error: makeError('EVENT_CONFLICT', 'event_id already recorded with different payload'),
 710 |     };
 711 |   }
 712 | 
 713 |   // 2. Check UNIQUE(provider_payment_id, status) conflict across distinct event_ids (R2-1)
 714 |   const existingPaymentStatus = await db
 715 |     .prepare(
 716 |       'SELECT event_id FROM payment_events WHERE provider_payment_id = ? AND status = ?',
 717 |     )
 718 |     .bind(payload.provider_payment_id, payload.status)
 719 |     .first<{ event_id: string }>();
 720 | 
 721 |   if (existingPaymentStatus) {
 722 |     return {
 723 |       ok: false,
 724 |       error: makeError('EVENT_CONFLICT', 'Duplicate provider_payment_id for status'),
 725 |     };
 726 |   }
 727 | 
 728 |   // 3. Resolve originating checkout_intent (if present)
 729 |   let intent: CheckoutIntentRow | null = null;
 730 |   if (payload.order_id) {
 731 |     intent = await db
 732 |       .prepare('SELECT * FROM checkout_intents WHERE order_id = ?')
 733 |       .bind(payload.order_id)
 734 |       .first<CheckoutIntentRow>();
 735 |   } else if (payload.shop_id) {
 736 |     intent = await db
 737 |       .prepare(
 738 |         'SELECT * FROM checkout_intents WHERE shop_id = ? AND plan = ? ORDER BY created_at DESC LIMIT 1',
 739 |       )
 740 |       .bind(payload.shop_id, payload.plan)
 741 |       .first<CheckoutIntentRow>();
 742 |   }
 743 | 
 744 |   const nowIso = toUtcSecondIso(nowSec);
 745 | 
 746 |   // Branch A: failed — nullable shop_id + intent_id (R3-1: no unpaid shops row)
 747 |   if (payload.status === 'failed') {
 748 |     const existingShopId = intent
 749 |       ? (
 750 |           await db
 751 |             .prepare('SELECT shop_id FROM shops WHERE shop_id = ?')
 752 |             .bind(intent.shop_id)
 753 |             .first<{ shop_id: string }>()
 754 |         )?.shop_id ?? null
 755 |       : payload.shop_id
 756 |         ? (
 757 |             await db
 758 |               .prepare('SELECT shop_id FROM shops WHERE shop_id = ?')
 759 |               .bind(payload.shop_id)
 760 |               .first<{ shop_id: string }>()
 761 |           )?.shop_id ?? null
 762 |         : null;
 763 | 
 764 |     await db
 765 |       .prepare(
 766 |         `INSERT INTO payment_events (
 767 |           event_id, provider_payment_id, shop_id, intent_id, plan, amount_paise, currency, status, raw_sha256, created_at
 768 |         ) VALUES (?, ?, ?, ?, ?, ?, 'INR', 'failed', ?, ?)`,
 769 |       )
 770 |       .bind(
 771 |         payload.event_id,
 772 |         payload.provider_payment_id,
 773 |         existingShopId,
 774 |         intent?.intent_id ?? null,
 775 |         payload.plan,
 776 |         payload.amount_paise,
 777 |         rawSha256,
 778 |         nowIso,
 779 |       )
 780 |       .run();
 781 | 
 782 |     return { ok: true, value: { ok: true, idempotent: false, status: 'failed' } };
 783 |   }
 784 | 
 785 |   // Branch B: refunded — transition on same provider_payment_id & revoke active license
 786 |   if (payload.status === 'refunded') {
 787 |     const capturedEvent = await db
 788 |       .prepare(
 789 |         "SELECT shop_id, intent_id FROM payment_events WHERE provider_payment_id = ? AND status = 'captured' LIMIT 1",
 790 |       )
 791 |       .bind(payload.provider_payment_id)
 792 |       .first<{ shop_id: string | null; intent_id: string | null }>();
 793 | 
 794 |     const targetShopId = capturedEvent?.shop_id ?? payload.shop_id ?? intent?.shop_id ?? null;
 795 |     if (!targetShopId) {
 796 |       return { ok: false, error: makeError('SHOP_NOT_FOUND', 'Shop not found for refund') };
 797 |     }
 798 | 
 799 |     await db.batch([
 800 |       db
 801 |         .prepare(
 802 |           `INSERT INTO payment_events (
 803 |             event_id, provider_payment_id, shop_id, intent_id, plan, amount_paise, currency, status, raw_sha256, created_at
 804 |           ) VALUES (?, ?, ?, ?, ?, ?, 'INR', 'refunded', ?, ?)`,
 805 |         )
 806 |         .bind(
 807 |           payload.event_id,
 808 |           payload.provider_payment_id,
 809 |           targetShopId,
 810 |           capturedEvent?.intent_id ?? intent?.intent_id ?? null,
 811 |           payload.plan,
 812 |           payload.amount_paise,
 813 |           rawSha256,
 814 |           nowIso,
 815 |         ),
 816 |       db
 817 |         .prepare("UPDATE licenses SET status = 'revoked' WHERE shop_id = ? AND status = 'active'")
 818 |         .bind(targetShopId),
 819 |     ]);
 820 | 
 821 |     return { ok: true, value: { ok: true, idempotent: false, status: 'refunded' } };
 822 |   }
 823 | 
 824 |   // Branch C: captured — requires privateKey & bound intent/shop
 825 |   if (!privateKey) {
 826 |     return {
 827 |       ok: false,
 828 |       error: makeError('CONFIG_ERROR', 'LICENSE_PRIVATE_KEY is not configured'),
 829 |     };
 830 |   }
 831 |   if (!intent) {
 832 |     return {
 833 |       ok: false,
 834 |       error: makeError('SHOP_NOT_FOUND', 'Originating checkout_intent not found'),
 835 |     };
 836 |   }
 837 | 
 838 |   // Resolve existing shop conflict (R3-1): check google_sub and phone before inserting
 839 |   const shopBySub = await db
 840 |     .prepare('SELECT * FROM shops WHERE google_sub = ?')
 841 |     .bind(intent.google_sub)
 842 |     .first<ShopRow>();
 843 |   const shopByPhone = await db
 844 |     .prepare('SELECT * FROM shops WHERE phone = ?')
 845 |     .bind(intent.phone)
 846 |     .first<ShopRow>();
 847 | 
 848 |   if (shopByPhone && shopByPhone.google_sub !== intent.google_sub) {
 849 |     return {
 850 |       ok: false,
 851 |       error: makeError(
 852 |         'ACCOUNT_ALREADY_BOUND',
 853 |         'Phone was captured concurrently by another Google account',
 854 |       ),
 855 |     };
 856 |   }
 857 | 
 858 |   const resolvedShopId = shopBySub?.shop_id ?? shopByPhone?.shop_id ?? intent.shop_id;
 859 |   const subExpSec = nowSec + PLANS[payload.plan].days * SECONDS_PER_DAY;
 860 |   const leaseWindow = computeLeaseExpiryIso(nowSec, subExpSec);
 861 |   if (!leaseWindow.ok || !leaseWindow.value.can_refresh) {
 862 |     return { ok: false, error: makeError('INVALID_INPUT', 'Invalid license lease window') };
 863 |   }
 864 | 
 865 |   const tokenRes = await signLicenseToken(
 866 |     {
 867 |       issued_at: leaseWindow.value.issued_at,
 868 |       expires_at: leaseWindow.value.lease_expires_at,
 869 |       plan: payload.plan,
 870 |     },
 871 |     privateKey,
 872 |   );
 873 |   if (!tokenRes.ok) {
 874 |     return tokenRes;
 875 |   }
 876 | 
 877 |   const licenseId = crypto.randomUUID();
 878 |   const subExpIso = toUtcSecondIso(subExpSec);
 879 |   const stmts: D1PreparedStatement[] = [];
 880 | 
 881 |   if (shopBySub || shopByPhone) {
 882 |     stmts.push(
 883 |       db
 884 |         .prepare('UPDATE shops SET email = ?, updated_at = ? WHERE shop_id = ?')
 885 |         .bind(intent.email, nowIso, resolvedShopId),
 886 |     );
 887 |   } else {
 888 |     stmts.push(
 889 |       db
 890 |         .prepare(
 891 |           'INSERT INTO shops (shop_id, phone, purchase_id, google_sub, email, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
 892 |         )
 893 |         .bind(
 894 |           resolvedShopId,
 895 |           intent.phone,
 896 |           intent.purchase_id,
 897 |           intent.google_sub,
 898 |           intent.email,
 899 |           nowIso,
 900 |           nowIso,
 901 |         ),
 902 |     );
 903 |   }
 904 | 
 905 |   stmts.push(
 906 |     db
 907 |       .prepare("UPDATE checkout_intents SET status = 'captured' WHERE intent_id = ?")
 908 |       .bind(intent.intent_id),
 909 |     db
 910 |       .prepare(
 911 |         `INSERT INTO payment_events (
 912 |           event_id, provider_payment_id, shop_id, intent_id, plan, amount_paise, currency, status, raw_sha256, created_at
 913 |         ) VALUES (?, ?, ?, ?, ?, ?, 'INR', 'captured', ?, ?)`,
 914 |       )
 915 |       .bind(
 916 |         payload.event_id,
 917 |         payload.provider_payment_id,
 918 |         resolvedShopId,
 919 |         intent.intent_id,
 920 |         payload.plan,
 921 |         payload.amount_paise,
 922 |         rawSha256,
 923 |         nowIso,
 924 |       ),
 925 |     db
 926 |       .prepare("UPDATE licenses SET status = 'revoked' WHERE shop_id = ? AND status = 'active'")
 927 |       .bind(resolvedShopId),
 928 |     db
 929 |       .prepare(
 930 |         `INSERT INTO licenses (
 931 |           license_id, shop_id, plan, issued_at, subscription_expires_at, lease_expires_at, token_text, status, created_at
 932 |         ) VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?)`,
 933 |       )
 934 |       .bind(
 935 |         licenseId,
 936 |         resolvedShopId,
 937 |         payload.plan,
 938 |         leaseWindow.value.issued_at,
 939 |         subExpIso,
 940 |         leaseWindow.value.lease_expires_at,
 941 |         tokenRes.value,
 942 |         nowIso,
 943 |       ),
 944 |   );
 945 | 
 946 |   await db.batch(stmts);
 947 | 
 948 |   return {
 949 |     ok: true,
 950 |     value: { ok: true, idempotent: false, status: 'captured', license_id: licenseId },
 951 |   };
 952 | }
```

## apps/web/worker/types.ts
```
   1 | export type PlanId = 'monthly' | 'yearly';
   2 | 
   3 | export type LicenseStatus = 'active' | 'revoked';
   4 | 
   5 | export type DeviceStatus = 'active' | 'revoked';
   6 | 
   7 | export type PaymentStatus = 'captured' | 'refunded' | 'failed';
   8 | 
   9 | export type CheckoutIntentStatus = 'created' | 'captured' | 'expired';
  10 | 
  11 | export type WebErrorCode =
  12 |   | 'UNAUTHENTICATED'
  13 |   | 'INVALID_SIGNATURE'
  14 |   | 'PHONE_MISMATCH'
  15 |   | 'DEVICE_LIMIT_EXCEEDED'
  16 |   | 'LICENSE_REVOKED'
  17 |   | 'SHOP_NOT_FOUND'
  18 |   | 'PURCHASE_NOT_FOUND'
  19 |   | 'DEVICE_NOT_FOUND'
  20 |   | 'ACCOUNT_ALREADY_BOUND'
  21 |   | 'EVENT_CONFLICT'
  22 |   | 'INVALID_INPUT'
  23 |   | 'INVALID_PHONE'
  24 |   | 'PAYLOAD_TOO_LARGE'
  25 |   | 'RATE_LIMITED'
  26 |   | 'CONFIG_ERROR'
  27 |   | 'TOKEN_TOO_LARGE'
  28 |   | 'FEATURE_COMING_SOON';
  29 | 
  30 | export interface WebError {
  31 |   code: WebErrorCode;
  32 |   status: number;
  33 |   message: string;
  34 | }
  35 | 
  36 | export type Result<T, E = WebError> =
  37 |   | { ok: true; value: T }
  38 |   | { ok: false; error: E };
  39 | 
  40 | export interface ErrorEnvelope {
  41 |   ok: false;
  42 |   error: {
  43 |     code: WebErrorCode;
  44 |     message: string;
  45 |   };
  46 | }
  47 | 
  48 | export interface LicensePayload {
  49 |   issued_at: string;
  50 |   expires_at: string;
  51 |   plan: PlanId;
  52 | }
  53 | 
  54 | export const PLANS = {
  55 |   monthly: { amount_paise: 19900, days: 30 },
  56 |   yearly: { amount_paise: 195000, days: 365 },
  57 | } as const;
  58 | 
  59 | export const LICENSE_GRACE_DAYS = 14 as const;
  60 | export const MAX_DEVICES = 2 as const;
  61 | export const MAX_DEVICE_ID_LEN = 128 as const;
  62 | export const MAX_DEVICE_LABEL_LEN = 64 as const;
  63 | export const MAX_PURCHASE_ID_LEN = 64 as const;
  64 | export const MAX_WEBHOOK_BODY_BYTES = 65536 as const;
  65 | export const MIN_PHONE_DIGITS = 10 as const;
  66 | export const MAX_PHONE_DIGITS = 15 as const;
  67 | export const MAX_TOKEN_LEN = 1024 as const;
  68 | export const RELINK_RATE_LIMIT = 5 as const;
  69 | export const RELINK_WINDOW_SECONDS = 3600 as const;
```

## apps/web/wrangler.toml
```
   1 | name = "hal-khata-web-api"
   2 | main = "worker/index.ts"
   3 | compatibility_date = "2026-12-01"
   4 | compatibility_flags = ["nodejs_compat"]
   5 | 
   6 | # Local dev / staging bindings. Production secrets MUST be set via `wrangler secret put`:
   7 | # - LICENSE_PRIVATE_KEY (base64url Ed25519 PKCS#8 private key matching apps/pos LICENSE_PUBLIC_KEY)
   8 | # - RAZORPAY_WEBHOOK_SECRET (HMAC-SHA256 webhook secret)
   9 | # - RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET (order creation)
  10 | # - GOOGLE_CLIENT_ID (OIDC audience)
  11 | 
  12 | [[d1_databases]]
  13 | binding = "DB"
  14 | database_name = "hal-khata-licensing"
  15 | database_id = "00000000-0000-0000-0000-000000000000"
  16 | migrations_dir = "migrations"
  17 | 
  18 | [vars]
  19 | ALLOWED_ORIGINS = "http://localhost:1421,https://hal-khata-web.pages.dev"
  20 | RAZORPAY_PLAN_MONTHLY_ID = "plan_test_monthly_199"
  21 | RAZORPAY_PLAN_YEARLY_ID = "plan_test_yearly_1950"
```

## Verification Commands (raw exit codes + stdout/stderr)
### task_verify_T1_interface_lock
```text
cmd: grep -q "LICENSE_GRACE_DAYS: i64 = 14" apps/pos/src-tauri/src/lib.rs && grep -q "URL_SAFE_NO_PAD" apps/pos/src-tauri/src/lib.rs
exit=0
```

### task_verify_T2_scaffold_web
```text
cmd: bash -c 'cd apps/web && npm ls @astryxdesign/theme-stone && npx tsc --noEmit'
exit=0
stdout:
@hal-khata/web@0.1.0 /home/m/hal-khata/apps/web
└── @astryxdesign/theme-stone@0.7.35
stderr:
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'tsc' --noEmit
```

### task_verify_T3_d1_schema
```text
cmd: bash -c 'grep -q "idx_licenses_one_active" apps/web/migrations/0001_web_licensing.sql && grep -q "trg_devices_max2_insert" apps/web/migrations/0001_web_licensing.sql && grep -q "UNIQUE(provider_payment_id, status)" apps/web/migrations/0001_web_licensing.sql && grep -q "checkout_intents" apps/web/migrations/0001_web_licensing.sql'
exit=0
```

### task_verify_T4_pure_licensing
```text
cmd: bash -c 'cd apps/web && npx tsc --noEmit'
exit=0
stderr:
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'tsc' --noEmit
```

### task_verify_T5_pure_ui_config_and_pages
```text
cmd: bash -c 'cd apps/web && npx tsc --noEmit'
exit=0
stderr:
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'tsc' --noEmit
```

### task_verify_T6_app_shell_and_assets
```text
cmd: bash -c 'cd apps/web && npm run build && npx astryx doctor --built dist'
exit=0
stdout:
vite v8.4.6 building client environment for production...
transforming...
✓ 2313 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.43 kB │ gzip:   0.30 kB
dist/assets/index-C-pyB3Bz.css  336.67 kB │ gzip:  52.63 kB
dist/assets/index-BeoDiSRh.js   366.05 kB │ gzip: 115.01 kB

✓ built in 398ms
astryx doctor
Each check: status, id, label, message (or brief), fix

[ok]    node-version - Node.js version - Node v22.23.4 meets the minimum (>=22.13.0).
[ok]    core-installed - @astryxdesign/core installed - @astryxdesign/core resolved (v0.7.35).
[ok]    core-stylesheets - Core's component styles loaded - src/main.tsx loads @astryxdesign/core/astryx.css, Core's
        component styles.
[ok]    page-color-scheme - Page color scheme matches the app's colors - src/main.tsx sets the page's scheme in its
        markup.
[ok]    version-alignment - @astryxdesign/core <-> @astryxdesign/cli alignment - @astryxdesign/core v0.7.35 is in step
        with @astryxdesign/cli v0.7.35.
[ok]    themes - Theme packages - Theme package(s) installed (@astryxdesign/theme-stone); wired by import: stone
        (src/main.tsx).
[info]  theme-management - CLI-managed app themes - The CLI manages no themes because this project has no generated
        theme module. - fix: Start managing app themes with `npx astryx theme add <slug>`.
[info]  config - astryx.config.mjs - No astryx.config.mjs found - using defaults.
[info]  implicit-integrations - Implicitly linked integrations - None - no installed dependency ships an
        astryx.integration.* manifest.
[info]  configured-integrations - Configured integrations - No integration is named in astryx.config.
[info]  provider-identity - Integration provider identity - None - no loaded integration has a provider identity.
[info]  integration-issues - Integration contributions - No integration is loaded, so there are no integration
        contributions to check.
[ok]    button-actions - Button actions - No Astryx button that does nothing when pressed (12 source files read).
[info]  core-props - Core props - Not checked: TypeScript 7.1.2 is installed in this project, but it has no JavaScript
        compiler API (`createProgram`) to read types with (TypeScript 7 ships none), so the props were not checked. On
        TypeScript 7, add its TypeScript 6 API package (`npm install -D @typescript/typescript6`); otherwise install
        TypeScript 5.0 through 6 (`npm install -D typescript@6`). Then run this check again.
[info]  agent-docs - AI agent docs - No agent docs found: looked for AGENTS.md, CLAUDE.md, .claude/CLAUDE.md, GEMINI.md,
        .cursorrules, .hermes.md, HERMES.md in .. - fix: Generate agent docs with `npx astryx init --features agents`.
[ok]    peer-deps - @astryxdesign/core peer dependencies - All peer dependencies satisfied (@stylexjs/stylex, react,
        react-dom).
[info]  package-manager - Package manager - Detected package manager: npm.
[info]  cli-command - CLI command - No loaded integration declares a cliCommand, so printed commands start with `npx
        astryx`.
[info]  gather-cache - Kept catalog cache - 65 entries (11.1 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release. Last update notice skipped 2026-12-25T10:54:40.117Z
        (project): no newer release was known.
[ok]    cli-on-path - `astryx` on the search path - `astryx` runs /home/m/hal-khata/apps/web/node_modules/.bin/astryx
        (CLI 0.7.35).
[info]  computer-integrations - Integrations installed for this computer - No integration installed for this computer is
        missing from this project.
[ok]    authoring-docs - Authoring docs - All 20 authoring schemas are readable in `npx astryx docs
        authoring/field-reference`.
[ok]    cli-docs - CLI docs - All 104 CLI docs are readable: 84 in the `npx astryx docs cli` tree and 20 in `npx astryx
        docs authoring/field-reference`.
[ok]    docs-tree - Docs tree - The docs tree has 205 docs in 33 sections (14 at the top), each at one route.
[ok]    docs-progressive-disclosure - Documentation navigation and size - 121 topics: every section index and section
        fits in one 32 KB read.
[ok]    built-astryx-usage - Built output uses Astryx - Read 0 source files and 3 built files: Astryx styles in
        assets/index-BeoDiSRh.js, assets/index-C-pyB3Bz.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-C-pyB3Bz.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 15, warn: 0, fail: 0, info: 14

All checks passed. Your Astryx setup looks healthy.
stderr:
npm notice run @hal-khata/web@0.1.0 build
npm notice run vite build
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'astryx' doctor --built dist
```

### task_verify_T7_worker_api
```text
cmd: bash -c 'cd apps/web && npx tsc --noEmit'
exit=0
stderr:
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'tsc' --noEmit
```

### task_verify_T8_tests_worker_and_e2e
```text
cmd: bash -c 'cd apps/web && npx vitest run tests/worker-licensing.test.ts && npx tsc --noEmit && npx playwright test tests/web.spec.ts'
exit=0
stdout:
RUN  v3.2.7 /home/m/hal-khata/apps/web

 ✓ tests/worker-licensing.test.ts (10 tests) 139ms

 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  10:59:29
   Duration  551ms (transform 142ms, setup 0ms, collect 165ms, tests 139ms, environment 0ms, prepare 71ms)


Running 10 tests using 2 workers

  ✓   1 [mobile-390x844] › tests/web.spec.ts:13:1 › D1 all 7 SPA routes render with HTTP 200 and zero console errors (4.4s)
  ✓   2 [desktop-1280x800] › tests/web.spec.ts:13:1 › D1 all 7 SPA routes render with HTTP 200 and zero console errors (4.5s)
  ✓   3 [mobile-390x844] › tests/web.spec.ts:32:1 › D2 public GitHub Releases APK/Windows CTAs, WhatsApp link, Play Store Coming soon (1.4s)
  ✓   4 [desktop-1280x800] › tests/web.spec.ts:32:1 › D2 public GitHub Releases APK/Windows CTAs, WhatsApp link, Play Store Coming soon (1.4s)
  ✓   5 [mobile-390x844] › tests/web.spec.ts:42:1 › D3 real screenshots render with naturalWidth > 0 (926ms)
  ✓   6 [desktop-1280x800] › tests/web.spec.ts:42:1 › D3 real screenshots render with naturalWidth > 0 (953ms)
  ✓   7 [mobile-390x844] › tests/web.spec.ts:55:1 › D9 legal privacy explicitly discloses drive.appdata and support email (1.8s)
  ✓   8 [desktop-1280x800] › tests/web.spec.ts:55:1 › D9 legal privacy explicitly discloses drive.appdata and support email (1.8s)
  ✓   9 [mobile-390x844] › tests/web.spec.ts:67:1 › D11 pricing page shows Monthly ₹199 and Yearly ₹1,950 saving ₹438 (718ms)
  ✓  10 [desktop-1280x800] › tests/web.spec.ts:67:1 › D11 pricing page shows Monthly ₹199 and Yearly ₹1,950 saving ₹438 (721ms)

  10 passed (10.6s)
stderr:
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'vitest' run tests/worker-licensing.test.ts
(node:106843) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'tsc' --noEmit
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'playwright' test tests/web.spec.ts
[WebServer] npm notice run @hal-khata/web@0.1.0 dev
[WebServer] npm notice run vite --port 1421 --strictPort
```

### task_verify_TN_integration_seam
```text
cmd: bash -c 'cd apps/web && npx tsc --noEmit && npm run build && npx astryx doctor --built dist && npx vitest run tests/worker-licensing.test.ts && npx playwright test tests/web.spec.ts && ! grep -rqE "LICENSE_PRIVATE_KEY|RAZORPAY_WEBHOOK_SECRET" dist && grep -q "theme-stone" package.json && ! grep -qE "theme-neutral|theme-y2k" package.json'
exit=0
stdout:
vite v8.4.6 building client environment for production...
transforming...
✓ 2313 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.43 kB │ gzip:   0.30 kB
dist/assets/index-C-pyB3Bz.css  336.67 kB │ gzip:  52.63 kB
dist/assets/index-BeoDiSRh.js   366.05 kB │ gzip: 115.01 kB

✓ built in 339ms
astryx doctor
Each check: status, id, label, message (or brief), fix

[ok]    node-version - Node.js version - Node v22.23.4 meets the minimum (>=22.13.0).
[ok]    core-installed - @astryxdesign/core installed - @astryxdesign/core resolved (v0.7.35).
[ok]    core-stylesheets - Core's component styles loaded - src/main.tsx loads @astryxdesign/core/astryx.css, Core's
        component styles.
[ok]    page-color-scheme - Page color scheme matches the app's colors - src/main.tsx sets the page's scheme in its
        markup.
[ok]    version-alignment - @astryxdesign/core <-> @astryxdesign/cli alignment - @astryxdesign/core v0.7.35 is in step
        with @astryxdesign/cli v0.7.35.
[ok]    themes - Theme packages - Theme package(s) installed (@astryxdesign/theme-stone); wired by import: stone
        (src/main.tsx).
[info]  theme-management - CLI-managed app themes - The CLI manages no themes because this project has no generated
        theme module. - fix: Start managing app themes with `npx astryx theme add <slug>`.
[info]  config - astryx.config.mjs - No astryx.config.mjs found - using defaults.
[info]  implicit-integrations - Implicitly linked integrations - None - no installed dependency ships an
        astryx.integration.* manifest.
[info]  configured-integrations - Configured integrations - No integration is named in astryx.config.
[info]  provider-identity - Integration provider identity - None - no loaded integration has a provider identity.
[info]  integration-issues - Integration contributions - No integration is loaded, so there are no integration
        contributions to check.
[ok]    button-actions - Button actions - No Astryx button that does nothing when pressed (12 source files read).
[info]  core-props - Core props - Not checked: TypeScript 7.1.2 is installed in this project, but it has no JavaScript
        compiler API (`createProgram`) to read types with (TypeScript 7 ships none), so the props were not checked. On
        TypeScript 7, add its TypeScript 6 API package (`npm install -D @typescript/typescript6`); otherwise install
        TypeScript 5.0 through 6 (`npm install -D typescript@6`). Then run this check again.
[info]  agent-docs - AI agent docs - No agent docs found: looked for AGENTS.md, CLAUDE.md, .claude/CLAUDE.md, GEMINI.md,
        .cursorrules, .hermes.md, HERMES.md in .. - fix: Generate agent docs with `npx astryx init --features agents`.
[ok]    peer-deps - @astryxdesign/core peer dependencies - All peer dependencies satisfied (@stylexjs/stylex, react,
        react-dom).
[info]  package-manager - Package manager - Detected package manager: npm.
[info]  cli-command - CLI command - No loaded integration declares a cliCommand, so printed commands start with `npx
        astryx`.
[info]  gather-cache - Kept catalog cache - 65 entries (11.1 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release. Last update notice skipped 2026-12-25T10:54:40.117Z
        (project): no newer release was known.
[ok]    cli-on-path - `astryx` on the search path - `astryx` runs /home/m/hal-khata/apps/web/node_modules/.bin/astryx
        (CLI 0.7.35).
[info]  computer-integrations - Integrations installed for this computer - No integration installed for this computer is
        missing from this project.
[ok]    authoring-docs - Authoring docs - All 20 authoring schemas are readable in `npx astryx docs
        authoring/field-reference`.
[ok]    cli-docs - CLI docs - All 104 CLI docs are readable: 84 in the `npx astryx docs cli` tree and 20 in `npx astryx
        docs authoring/field-reference`.
[ok]    docs-tree - Docs tree - The docs tree has 205 docs in 33 sections (14 at the top), each at one route.
[ok]    docs-progressive-disclosure - Documentation navigation and size - 121 topics: every section index and section
        fits in one 32 KB read.
[ok]    built-astryx-usage - Built output uses Astryx - Read 0 source files and 3 built files: Astryx styles in
        assets/index-BeoDiSRh.js, assets/index-C-pyB3Bz.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-C-pyB3Bz.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 15, warn: 0, fail: 0, info: 14

All checks passed. Your Astryx setup looks healthy.

 RUN  v3.2.7 /home/m/hal-khata/apps/web

 ✓ tests/worker-licensing.test.ts (10 tests) 106ms

 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  10:59:45
   Duration  501ms (transform 135ms, setup 0ms, collect 154ms, tests 106ms, environment 0ms, prepare 63ms)


Running 10 tests using 2 workers

  ✓   1 [mobile-390x844] › tests/web.spec.ts:13:1 › D1 all 7 SPA routes render with HTTP 200 and zero console errors (4.4s)
  ✓   2 [desktop-1280x800] › tests/web.spec.ts:13:1 › D1 all 7 SPA routes render with HTTP 200 and zero console errors (4.5s)
  ✓   3 [mobile-390x844] › tests/web.spec.ts:32:1 › D2 public GitHub Releases APK/Windows CTAs, WhatsApp link, Play Store Coming soon (1.4s)
  ✓   4 [desktop-1280x800] › tests/web.spec.ts:32:1 › D2 public GitHub Releases APK/Windows CTAs, WhatsApp link, Play Store Coming soon (1.4s)
  ✓   5 [mobile-390x844] › tests/web.spec.ts:42:1 › D3 real screenshots render with naturalWidth > 0 (946ms)
  ✓   6 [desktop-1280x800] › tests/web.spec.ts:42:1 › D3 real screenshots render with naturalWidth > 0 (955ms)
  ✓   7 [mobile-390x844] › tests/web.spec.ts:55:1 › D9 legal privacy explicitly discloses drive.appdata and support email (1.8s)
  ✓   8 [desktop-1280x800] › tests/web.spec.ts:55:1 › D9 legal privacy explicitly discloses drive.appdata and support email (1.9s)
  ✓   9 [mobile-390x844] › tests/web.spec.ts:67:1 › D11 pricing page shows Monthly ₹199 and Yearly ₹1,950 saving ₹438 (702ms)
  ✓  10 [desktop-1280x800] › tests/web.spec.ts:67:1 › D11 pricing page shows Monthly ₹199 and Yearly ₹1,950 saving ₹438 (714ms)

  10 passed (10.7s)
stderr:
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'tsc' --noEmit
npm notice run @hal-khata/web@0.1.0 build
npm notice run vite build
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'astryx' doctor --built dist
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'vitest' run tests/worker-licensing.test.ts
(node:107469) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
npm notice run @hal-khata/web@0.1.0 npx
npm notice run 'playwright' test tests/web.spec.ts
[WebServer] npm notice run @hal-khata/web@0.1.0 dev
[WebServer] npm notice run vite --port 1421 --strictPort
```

### which_just
```text
cmd: command -v just
exit=0
stdout:
/home/m/.nix-profile/bin/just
```

### just_check
```text
cmd: just check
exit=0
stderr:
cd apps/pos && npx tsc --noEmit
npm notice run npx
npm notice run 'tsc' --noEmit
cd apps/pos/src-tauri && cargo check
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.37s
```

### type_ignore_grep
```text
cmd: grep -rn --exclude-dir=.devenv --exclude-dir=.direnv --exclude-dir=.git --exclude-dir=.jj --exclude-dir=.mypy_cache --exclude-dir=.pytest_cache --exclude-dir=.ruff_cache --exclude-dir=.venv --exclude-dir=__pycache__ --exclude-dir=_build --exclude-dir=node_modules --exclude-dir=target --exclude-dir=venv --include=*.py type: ignore .
exit=1
stdout:
(no matches — grep exit=1 means zero hits)
```

### global_lint_spec_self_test
```text
cmd: /usr/bin/python3 /home/m/.agents/scripts/lint-spec.py --self-test
exit=0
stdout:
[PASS] pass_valid
[PASS] fail_spec01_missing_heading
[PASS] fail_spec02_cycle
[PASS] fail_spec03_overlap
[PASS] fail_spec04_unbound_polysemy
[PASS] fail_spec05_missing_skill
[PASS] fail_spec06_unverified_invariant
[PASS] fail_spec01_malformed_frontmatter
[PASS] fail_spec01_status_mismatch
[PASS] fail_spec05_bare_python3_with_venv
[PASS] fail_spec06_decision_count_mismatch
[PASS] pass_verify_triage_triggered
[PASS] fail_spec05_verify_triage_not_cited
Self-test: 13/13 fixtures matched
```

### global_lint_spec
```text
cmd: /usr/bin/python3 /home/m/.agents/scripts/lint-spec.py /home/m/hal-khata/.agent/plan/b-12-spec.md
exit=0
stdout:
/home/m/hal-khata/.agent/plan/b-12-spec.md: PASS (SPEC01-SPEC06)
```
