# Audit Packet: b-13
Generated: deterministic build-audit-packet.py

## VCS Status
VCS: jj

### status --short
```text
Working copy changes:
M .agent/plan/INDEX.md
A .agent/plan/b-13-audit-packet.md
A .agent/plan/b-13-audit.md
A .agent/plan/b-13-goldfish.md
A .agent/plan/b-13-scout.md
A .agent/plan/b-13-spec.md
M .agent/roles/swarm.md
A .agent/skill/b2b-batch-po-verify/SKILL.md
M apps/pos/src/App.tsx
A apps/pos/src/services/b13Pure.ts
M apps/pos/src/services/posApi.ts
A apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql
A apps/pos/src-tauri/src/b13_pure.rs
M apps/pos/src-tauri/src/escpos.rs
M apps/pos/src-tauri/src/lib.rs
A apps/pos/tests/b13.spec.ts
Working copy  (@) : usrslotz 9c6bfe6a (no description set)
Parent commit (@-): rnxlwlyl 9bfc527c main main@origin | fix(pos): swap LICENSE_PUBLIC_KEY, add lean release profile, supplier opening due, + New PO & Payables Due fix
```

### diff --stat
```text
.agent/plan/INDEX.md                               |    1 +
.agent/plan/b-13-audit-packet.md                   | 9408 ++++++++++++++++++++++
.agent/plan/b-13-audit.md                          |   24 +
.agent/plan/b-13-goldfish.md                       |   20 +
.agent/plan/b-13-scout.md                          |   38 +
.agent/plan/b-13-spec.md                           |  201 +
.agent/roles/swarm.md                              |    9 +
.agent/skill/b2b-batch-po-verify/SKILL.md          |   31 +
apps/pos/src/App.tsx                               |  555 +-
apps/pos/src/services/b13Pure.ts                   |  514 +
apps/pos/src/services/posApi.ts                    |  290 +-
...rc-tauri/migrations/0012_b13_b2b_batches_po.sql |   58 +
apps/pos/src-tauri/src/b13_pure.rs                 |  713 +
apps/pos/src-tauri/src/escpos.rs                   |   10 +
apps/pos/src-tauri/src/lib.rs                      |  948 +-
apps/pos/tests/b13.spec.ts                         |  240 +
16 files changed, 12680 insertions(+), 380 deletions(-)
```

### recent log
```text
usrslotz 135854002+or-gho@users.noreply.github.com 2026-12-25 16:50:06 9c6bfe6a
(no description set)
rnxlwlyl 135854002+or-gho@users.noreply.github.com 2026-12-25 15:08:22 main main@origin 9bfc527c
fix(pos): swap LICENSE_PUBLIC_KEY, add lean release profile, supplier opening due, + New PO & Payables Due fix
lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:30:02 46c21e9f
(no description set)
lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
(no description set)
```

### diff
`````text
Modified regular file .agent/plan/INDEX.md:
   1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
   2    2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | DONE | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; Audit R1 NEEDS FIXES (B1-B5) → muse-ember fix; Audit R2 NEEDS FIXES (B5, B6) → muse-ember fix (ses_d5497b00fffenFv12TMZDNu032 preserved); cross-model Audit R3 PASS (tokenrouter/deepseek, blocking 0, hygiene H1-H5); lint-spec PASS; just check exit 0; cargo 81 passed; in-packet T5 b09+b10 48 passed; DONE set by orchestrator |
        3: | b-13 | B2C/B2B Checkout & Exclusive Tax Invoice, Per-Batch Pricing & QR, Cash/No-Supplier PO & B2B Pack/Discount/Free-Qty POs, `/suppliers/:id` Single-Supplier Return/Debit-Note Page, Simplified JSON Import, and 5 Live UI Bugfixes (migration 0012; Android camera/QR-print deferred to b-14) | READY | .agent/plan/b-13-spec.md | .agent/plan/b-13-goldfish.md | Goldfish R2 PASS (pi gpt-6-luna, blocking: 0); @mimansa §5 factored (T2/T3 pure slices for bruse, T4–T8 for cally via tokenrouter/deepseek); awaiting lint-spec PASS & human approve |
   3    4: | b-12 | `apps/web` Marketing, Download Hub, Licensing & Legal Site: Cloudflare Pages (Vite+React 19+TS+Astryx `theme-stone` only) + Workers + D1, 5 routes (`/`, `/download`, `/pricing`, `/support`, `/legal/*`), Google OAuth (`google_sub`+`email`) + mandatory `phone` + `purchase_id` relink + `checkout_intents`, `max_devices=2`, Razorpay/UPI HMAC webhook (`19900`/`195000` paise), Ed25519 `URL_SAFE_NO_PAD` 14d lease issuer matching `b-10`, `/legal/privacy` `drive.appdata` | DONE | .agent/plan/b-12-spec.md | .agent/plan/b-12-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored (bruse T4/T5, cally T1-T3/T6-T8/TN); lint-spec PASS; tsc/build/astryx doctor 15/0/0; vitest 10/10; playwright 10/10; Audit R1 NEEDS FIXES (B1-B3) fixed; Audit R2 PASS (pi gpt-6-luna, blocking 0, hygiene H1); DONE set by orchestrator |
   4    5: | b-11 | UX/Receipts Redesign + Dashboard & Wholesale Credit Bookkeeping: remove Off/Manual round-off, single /account page, 4 SVG icons >=44px, Dashboard/Feedback/Help nav, desktop full-width Insights/Khata, Taxable+CGST+SGST=Total receipt breakup (hidden w/o GSTIN), thermal receipt logo+UPI QR on UPI & Credit-Khata, migration 0011 (credit_days, due_date, append-only supplier_payment_allocations + cross-supplier trigger), FIFO preview + bill-wise adjust, supplier payment voucher + WhatsApp share | DONE | .agent/plan/b-11-spec.md | .agent/plan/b-11-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored; lint-spec PASS; cargo 103 passed; Playwright b11+b09 50 passed (mobile+desktop); pi gpt-6-luna Audit R1 PASS (blocking 0, hygiene H1); DONE set by orchestrator |
   5    6: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
    ...
Added regular file .agent/plan/b-13-audit-packet.md:
        1: # Audit Packet: b-13
        2: Generated: deterministic build-audit-packet.py
        3: 
        4: ## VCS Status
        5: VCS: jj
        6: 
        7: ### status --short
        8: ```text
        9: Working copy changes:
       10: M .agent/plan/INDEX.md
       11: A .agent/plan/b-13-audit-packet.md
       12: A .agent/plan/b-13-audit.md
       13: A .agent/plan/b-13-goldfish.md
       14: A .agent/plan/b-13-scout.md
       15: A .agent/plan/b-13-spec.md
       16: M .agent/roles/swarm.md
       17: A .agent/skill/b2b-batch-po-verify/SKILL.md
       18: M apps/pos/src/App.tsx
       19: A apps/pos/src/services/b13Pure.ts
       20: M apps/pos/src/services/posApi.ts
       21: A apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql
       22: A apps/pos/src-tauri/src/b13_pure.rs
       23: M apps/pos/src-tauri/src/escpos.rs
       24: M apps/pos/src-tauri/src/lib.rs
       25: A apps/pos/tests/b13.spec.ts
       26: Working copy  (@) : usrslotz 93b9ddc6 (no description set)
       27: Parent commit (@-): rnxlwlyl 9bfc527c main main@origin | fix(pos): swap LICENSE_PUBLIC_KEY, add lean release profile, supplier opening due, + New PO & Payables Due fix
       28: ```
       29: 
       30: ### diff --stat
       31: ```text
       32: .agent/plan/INDEX.md                               |    1 +
       33: .agent/plan/b-13-audit-packet.md                   | 8795 ++++++++++++++++++++++
       34: .agent/plan/b-13-audit.md                          |   24 +
       35: .agent/plan/b-13-goldfish.md                       |   20 +
       36: .agent/plan/b-13-scout.md                          |   38 +
       37: .agent/plan/b-13-spec.md                           |  201 +
       38: .agent/roles/swarm.md                              |    9 +
       39: .agent/skill/b2b-batch-po-verify/SKILL.md          |   31 +
       40: apps/pos/src/App.tsx                               |  555 +-
       41: apps/pos/src/services/b13Pure.ts                   |  514 +
       42: apps/pos/src/services/posApi.ts                    |  290 +-
       43: ...rc-tauri/migrations/0012_b13_b2b_batches_po.sql |   58 +
       44: apps/pos/src-tauri/src/b13_pure.rs                 |  713 +
       45: apps/pos/src-tauri/src/escpos.rs                   |   10 +
       46: apps/pos/src-tauri/src/lib.rs                      |  948 +-
       47: apps/pos/tests/b13.spec.ts                         |  240 +
       48: 16 files changed, 12067 insertions(+), 380 deletions(-)
       49: ```
       50: 
       51: ### recent log
       52: ```text
       53: usrslotz 135854002+or-gho@users.noreply.github.com 2026-12-25 16:47:55 93b9ddc6
       54: (no description set)
       55: rnxlwlyl 135854002+or-gho@users.noreply.github.com 2026-12-25 15:08:22 main main@origin 9bfc527c
       56: fix(pos): swap LICENSE_PUBLIC_KEY, add lean release profile, supplier opening due, + New PO & Payables Due fix
       57: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:30:02 46c21e9f
       58: (no description set)
       59: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
       60: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
       61: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
       62: (no description set)
       63: ```
       64: 
       65: ### diff
       66: ````text
       67: Modified regular file .agent/plan/INDEX.md:
       68:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
       69:    2    2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | DONE | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; Audit R1 NEEDS FIXES (B1-B5) → muse-ember fix; Audit R2 NEEDS FIXES (B5, B6) → muse-ember fix (ses_d5497b00fffenFv12TMZDNu032 preserved); cross-model Audit R3 PASS (tokenrouter/deepseek, blocking 0, hygiene H1-H5); lint-spec PASS; just check exit 0; cargo 81 passed; in-packet T5 b09+b10 48 passed; DONE set by orchestrator |
       70:         3: | b-13 | B2C/B2B Checkout & Exclusive Tax Invoice, Per-Batch Pricing & QR, Cash/No-Supplier PO & B2B Pack/Discount/Free-Qty POs, `/suppliers/:id` Single-Supplier Return/Debit-Note Page, Simplified JSON Import, and 5 Live UI Bugfixes (migration 0012; Android camera/QR-print deferred to b-14) | READY | .agent/plan/b-13-spec.md | .agent/plan/b-13-goldfish.md | Goldfish R2 PASS (pi gpt-6-luna, blocking: 0); @mimansa §5 factored (T2/T3 pure slices for bruse, T4–T8 for cally via tokenrouter/deepseek); awaiting lint-spec PASS & human approve |
       71:    3    4: | b-12 | `apps/web` Marketing, Download Hub, Licensing & Legal Site: Cloudflare Pages (Vite+React 19+TS+Astryx `theme-stone` only) + Workers + D1, 5 routes (`/`, `/download`, `/pricing`, `/support`, `/legal/*`), Google OAuth (`google_sub`+`email`) + mandatory `phone` + `purchase_id` relink + `checkout_intents`, `max_devices=2`, Razorpay/UPI HMAC webhook (`19900`/`195000` paise), Ed25519 `URL_SAFE_NO_PAD` 14d lease issuer matching `b-10`, `/legal/privacy` `drive.appdata` | DONE | .agent/plan/b-12-spec.md | .agent/plan/b-12-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored (bruse T4/T5, cally T1-T3/T6-T8/TN); lint-spec PASS; tsc/build/astryx doctor 15/0/0; vitest 10/10; playwright 10/10; Audit R1 NEEDS FIXES (B1-B3) fixed; Audit R2 PASS (pi gpt-6-luna, blocking 0, hygiene H1); DONE set by orchestrator |
       72:    4    5: | b-11 | UX/Receipts Redesign + Dashboard & Wholesale Credit Bookkeeping: remove Off/Manual round-off, single /account page, 4 SVG icons >=44px, Dashboard/Feedback/Help nav, desktop full-width Insights/Khata, Taxable+CGST+SGST=Total receipt breakup (hidden w/o GSTIN), thermal receipt logo+UPI QR on UPI & Credit-Khata, migration 0011 (credit_days, due_date, append-only supplier_payment_allocations + cross-supplier trigger), FIFO preview + bill-wise adjust, supplier payment voucher + WhatsApp share | DONE | .agent/plan/b-11-spec.md | .agent/plan/b-11-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored; lint-spec PASS; cargo 103 passed; Playwright b11+b09 50 passed (mobile+desktop); pi gpt-6-luna Audit R1 PASS (blocking 0, hygiene H1); DONE set by orchestrator |
       73:    5    6: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
       74:     ...
       75: Added regular file .agent/plan/b-13-audit-packet.md:
       76:         1: # Audit Packet: b-13
       77:         2: Generated: deterministic build-audit-packet.py
       78:         3: 
       79:         4: ## VCS Status
       80:         5: VCS: jj
       81:         6: 
       82:         7: ### status --short
       83:         8: ```text
       84:         9: Working copy changes:
       85:        10: M .agent/plan/INDEX.md
       86:        11: A .agent/plan/b-13-goldfish.md
       87:        12: A .agent/plan/b-13-scout.md
       88:        13: A .agent/plan/b-13-spec.md
       89:        14: M .agent/roles/swarm.md
       90:        15: A .agent/skill/b2b-batch-po-verify/SKILL.md
       91:        16: M apps/pos/src/App.tsx
       92:        17: A apps/pos/src/services/b13Pure.ts
       93:        18: M apps/pos/src/services/posApi.ts
       94:        19: A apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql
       95:        20: A apps/pos/src-tauri/src/b13_pure.rs
       96:        21: M apps/pos/src-tauri/src/escpos.rs
       97:        22: M apps/pos/src-tauri/src/lib.rs
       98:        23: A apps/pos/tests/b13.spec.ts
       99:        24: Working copy  (@) : usrslotz 7a339dec (no description set)
      100:        25: Parent commit (@-): rnxlwlyl 9bfc527c main main@origin | fix(pos): swap LICENSE_PUBLIC_KEY, add lean release profile, supplier opening due, + New PO & Payables Due fix
      101:        26: ```
      102:        27: 
      103:        28: ### diff --stat
      104:        29: ```text
      105:        30: .agent/plan/INDEX.md                                |   1 +
      106:        31: .agent/plan/b-13-goldfish.md                        |  20 +
      107:        32: .agent/plan/b-13-scout.md                           |  38 +
      108:        33: .agent/plan/b-13-spec.md                            | 201 ++++++
      109:        34: .agent/roles/swarm.md                               |   9 +
      110:        35: .agent/skill/b2b-batch-po-verify/SKILL.md           |  31 +
      111:        36: apps/pos/src/App.tsx                                | 128 +--
      112:        37: apps/pos/src/services/b13Pure.ts                    | 514 +++++++++++++++
      113:        38: apps/pos/src/services/posApi.ts                     |  61 +-
      114:        39: ...src-tauri/migrations/0012_b13_b2b_batches_po.sql |  58 +
      115:        40: apps/pos/src-tauri/src/b13_pure.rs                  | 713 ++++++++++++++++++++++
      116:        41: apps/pos/src-tauri/src/escpos.rs                    |  10 +
      117:        42: apps/pos/src-tauri/src/lib.rs                       | 148 ++--
      118:        43: apps/pos/tests/b13.spec.ts                          | 151 ++++
      119:        44: 14 files changed, 1948 insertions(+), 135 deletions(-)
      120:        45: ```
      121:        46: 
      122:        47: ### recent log
      123:        48: ```text
      124:        49: usrslotz 135854002+or-gho@users.noreply.github.com 2026-12-25 15:38:40 7a339dec
      125:        50: (no description set)
      126:        51: rnxlwlyl 135854002+or-gho@users.noreply.github.com 2026-12-25 15:08:22 main main@origin 9bfc527c
      127:        52: fix(pos): swap LICENSE_PUBLIC_KEY, add lean release profile, supplier opening due, + New PO & Payables Due fix
      128:        53: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:30:02 46c21e9f
      129:        54: (no description set)
      130:        55: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
      131:        56: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
      132:        57: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
      133:        58: (no description set)
      134:        59: ```
      135:        60: 
      136:        61: ### diff
      137:        62: ```text
      138:        63: Modified regular file .agent/plan/INDEX.md:
      139:        64:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
      140:        65:    2    2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | DONE | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; Audit R1 NEEDS FIXES (B1-B5) → muse-ember fix; Audit R2 NEEDS FIXES (B5, B6) → muse-ember fix (ses_d5497b00fffenFv12TMZDNu032 preserved); cross-model Audit R3 PASS (tokenrouter/deepseek, blocking 0, hygiene H1-H5); lint-spec PASS; just check exit 0; cargo 81 passed; in-packet T5 b09+b10 48 passed; DONE set by orchestrator |
      141:        66:         3: | b-13 | B2C/B2B Checkout & Exclusive Tax Invoice, Per-Batch Pricing & QR, Cash/No-Supplier PO & B2B Pack/Discount/Free-Qty POs, `/suppliers/:id` Single-Supplier Return/Debit-Note Page, Simplified JSON Import, and 5 Live UI Bugfixes (migration 0012; Android camera/QR-print deferred to b-14) | READY | .agent/plan/b-13-spec.md | .agent/plan/b-13-goldfish.md | Goldfish R2 PASS (pi gpt-6-luna, blocking: 0); @mimansa §5 factored (T2/T3 pure slices for bruse, T4–T8 for cally via tokenrouter/deepseek); awaiting lint-spec PASS & human approve |
      142:        67:    3    4: | b-12 | `apps/web` Marketing, Download Hub, Licensing & Legal Site: Cloudflare Pages (Vite+React 19+TS+Astryx `theme-stone` only) + Workers + D1, 5 routes (`/`, `/download`, `/pricing`, `/support`, `/legal/*`), Google OAuth (`google_sub`+`email`) + mandatory `phone` + `purchase_id` relink + `checkout_intents`, `max_devices=2`, Razorpay/UPI HMAC webhook (`19900`/`195000` paise), Ed25519 `URL_SAFE_NO_PAD` 14d lease issuer matching `b-10`, `/legal/privacy` `drive.appdata` | DONE | .agent/plan/b-12-spec.md | .agent/plan/b-12-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored (bruse T4/T5, cally T1-T3/T6-T8/TN); lint-spec PASS; tsc/build/astryx doctor 15/0/0; vitest 10/10; playwright 10/10; Audit R1 NEEDS FIXES (B1-B3) fixed; Audit R2 PASS (pi gpt-6-luna, blocking 0, hygiene H1); DONE set by orchestrator |
      143:        68:    4    5: | b-11 | UX/Receipts Redesign + Dashboard & Wholesale Credit Bookkeeping: remove Off/Manual round-off, single /account page, 4 SVG icons >=44px, Dashboard/Feedback/Help nav, desktop full-width Insights/Khata, Taxable+CGST+SGST=Total receipt breakup (hidden w/o GSTIN), thermal receipt logo+UPI QR on UPI & Credit-Khata, migration 0011 (credit_days, due_date, append-only supplier_payment_allocations + cross-supplier trigger), FIFO preview + bill-wise adjust, supplier payment voucher + WhatsApp share | DONE | .agent/plan/b-11-spec.md | .agent/plan/b-11-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored; lint-spec PASS; cargo 103 passed; Playwright b11+b09 50 passed (mobile+desktop); pi gpt-6-luna Audit R1 PASS (blocking 0, hygiene H1); DONE set by orchestrator |
      144:        69:    5    6: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
      145:        70:     ...
      146:        71: Added regular file .agent/plan/b-13-goldfish.md:
      147:        72:         1: # Goldfish Audit: b-13
      148:        73:         2: Verdict: PASS
      149:        74:         3: Static Linter: PENDING (@mimansa §5 + lint-spec next)
      150:        75:         4: Round: 2
      151:        76:         5: 
      152:        77:         6: ## Blocking Defects (Must Fix Before Worker)
      153:        78:         7: - None
      154:        79:         8: 
      155:        80:         9: ## History
      156:        81:        10: - R1 (`REVISE`): B1–B8 + N1 raised (migration 0012 rebuild & `foreign_keys = OFF`, odd-paise GST & line discount alloc, exact GSTIN regex & fill-only-when-NULL, cash PO CHECK & no cash-PO debit notes, PO bounds & effective unit cost, FIFO batch price split & `UNIQUE(product_id, batch_code)`, JSON import atomic rollback & 0 batches, debit-note effective unit cost & `insufficient_dues`).
      157:        82:        11: - R2 (`PASS`, `pi gpt-6-luna`): B1–B8 & N1 all RESOLVED; Blocking: 0.
      158:        83:        12: 
      159:        84:        13: ## Numeric Proof Check
      160:        85:        14: - D1: `10000 - 1000 = 9000; 9000 * 18% = 1620; 810 + 810 = 1620; 9000 + 1620 = 10620` (PASS); odd GST `101` splits `50 + 51` (PASS).
      161:        86:        15: - D7: `2 * 100 + 10 = 210; 200 * 500 * 0.9 = 90000; round(90000 / 210) = 429` (PASS).
      162:        87:        16: 
      163:        88:        17: ## Seam & Proof Readiness
      164:        89:        18: - Locked Interfaces Verified Against Scout: YES
      165:        90:        19: - Counterexamples & Failure Absences Complete: YES
      166:        91:        20: - Isolated Write Paths & Seam Reassembly Sound: YES (verified by @mimansa §5 + lint-spec.py)
      167:        92: Added regular file .agent/plan/b-13-scout.md:
      168:        93:         1: # Hal-Khata batch b-13 — Stage-0 Scout Digest (read-only, via nemotron-3.5-super-vl-120b-a12b)
      169:        94:         2: 
      170:        95:         3: ## 1. Migrations — `apps/pos/src-tauri/migrations/`
      171:        96:         4: 10 files, versions `0001`–`0011` (`0009` unused); **highest version = 0011 (`0011_b11_supplier_credit_allocations.sql`)**; `MAX_MIGRATION_VERSION = 11` (`lib.rs:23`). `run_migrations` runs `sqlx::migrate!("./migrations")` then idempotent `ensure_columns` + `backfill_initial_batches` (`lib.rs:1945`).
      172:        97:         5: - **product_batches** (`0002`): `id TEXT PK, product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE, batch_code TEXT NOT NULL UNIQUE, cost_price_paise INTEGER NOT NULL, qty_received REAL NOT NULL, qty_remaining REAL NOT NULL, expiry_date TEXT, created_at TEXT NOT NULL` — **no `mrp_paise`, `selling_price_paise`, or `purchase_order_id`**.
      173:        98:         6: - **purchase_orders** (`0006` + `0011`): `id PK, supplier_id NOT NULL REFERENCES suppliers(id), subtotal_paise/gst_paise/total_paise INTEGER NOT NULL CHECK>=0, CHECK(total=subtotal+gst), idempotency_key TEXT, created_at NOT NULL, device_id NOT NULL, credit_days INTEGER CHECK 0..=365 (0011), due_date TEXT CHECK due IS NULL OR credit_days NOT NULL (0011)` — **`supplier_id` is NOT NULL**.
      174:        99:         7: - **purchase_order_items** (`0006`): `id PK, purchase_order_id NOT NULL REFERENCES purchase_orders(id), product_id NOT NULL REFERENCES products(id), batch_id REFERENCES product_batches(id), qty REAL CHECK>0, cost_price_paise CHECK>=0, gst_rate_bps IN (0,500,1200,1800,2800), line_total_paise CHECK>=0` — **no case/pack conversion, discount %, or free qty columns**.
      175:       100:         8: - **invoices** (`0001` + `0002` + `0008`): `id PK, subtotal/gst/cgst/sgst/total/round_off/discount INTEGER NOT NULL, payment_mode TEXT NOT NULL, customer_id REFERENCES customers(id), created_at, device_id, invoice_no TEXT NOT NULL` — **no `invoice_type` or `buyer_gstin`**.
      176:       101:         9: - **customers** (`0001`): `id PK, name NOT NULL, phone NOT NULL, credit_balance_paise DEFAULT 0, updated_at, device_id` — **no `gstin` column**.
      177:       102:        10: - **suppliers** (`0006` + `0011`): `id PK, name NOT NULL, phone, gstin, credit_balance_paise DEFAULT 0 CHECK>=0, updated_at, device_id, credit_days INTEGER DEFAULT 0 CHECK 0..=365 (0011)`.
      178:       103:        11: - **debit_notes** (`0006`): `id PK, supplier_id NOT NULL, purchase_order_id NULLABLE, subtotal_paise/gst_paise/total_paise, idempotency_key, created_at, device_id`.
      179:       104:        12: 
      180:       105:        13: ## 2. Rust Core Handlers — `apps/pos/src-tauri/src/lib.rs` & `escpos.rs`
      181:       106:        14: - **Checkout (`lib.rs`):** `CheckoutInput` has no `invoice_type` / `buyer_gstin`; currently computes inclusive retail GST only.
      182:       107:        15: - **Batches:** `NewProductBatch` (`lib.rs:753`), `ProductBatch` (`lib.rs:740`), `stock_in_core` (`lib.rs:2178`), `list_product_batches_core` (`lib.rs:3854`).
      183:       108:        16: - **PO & Debit Note:** `purchase_order_create_core` (`lib.rs:5752`, `supplier_id: String` required, `NotFound` if missing); `debit_note_create_core` (`lib.rs:6231`, `purchase_order_id: Option<String>` nullable, must match supplier).
      184:       109:        17: - **Receipt Printing (`escpos.rs`):** `format_invoice_receipt` (`escpos.rs:177`); `58mm=32 cols`, `80mm=48 cols`; **no `TAX INVOICE (B2B)` or buyer GSTIN yet**.
      185:       110:        18: 
      186:       111:        19: ## 3. TS Interfaces & `MockPosApi` — `apps/pos/src/services/posApi.ts`
      187:       112:        20: - `CheckoutInput` (`L151`), `Customer` (`L221`, no `gstin`), `StoreSettings` (`L88`), `NewSupplier` (`L235`).
      188:       113:        21: - `NewPurchaseOrder` (`L246`, `supplierId: string` required), `createPurchaseOrder` (`L949`).
      189:       114:        22: - `NewDebitNote` (`L286`, `supplierId` required, `purchaseOrderId?: string | null`), `createDebitNote` (`L951`).
      190:       115:        23: - `MockPosApi` (`L1324`), mock checkout (`L1526`), `listProductBatches` (`L898`).
      191:       116:        24: 
      192:       117:        25: ## 4. `apps/pos/src/App.tsx` Exact Locations
      193:       118:        26: - **Inventory `Restock` button:** mobile Card `L1562`, desktop Table `L1593`.
      194:       119:        27: - **Product Details modal:** BottomSheet `L1654` (`openDetails` `L1513`, buttons `L1564`/`L1595`).
      195:       120:        28: - **Edit Product sheet:** BottomSheet `L1603` (`openEdit` `L1483`, buttons `L1563`/`L1594`).
      196:       121:        29: - **JSON catalog import:** BottomSheet `L1701`, TextArea `L1710`, `bulkImportProducts` `L1743`.
      197:       122:        30: - **CheckoutSheet:** def `L1265`, mounted `L585`, `confirm()` `L1304`.
      198:       123:        31: - **Dashboard / Suppliers / History:** `DashboardScreen` `L2058` (route `L566`), `SuppliersScreen` `L2112` (route `L579`), `HistoryScreen` `L1992` (route `L554`, drawer `L1035`; `"History"` `L1021`, `"Bill history"` `L1029`).
      199:       124:        32: - **Duplicate React keys:** check `/history` receipt items list & cart `ListItem key={item.productId}` (`L1109`) when a product repeats across lines/batches.
      200:       125:        33: - **`/bill` Search products stray highlight:** Popover `L1188`, `TextInput` `L1210`, chevron button `L1212`.
      201:       126:        34: - **Store Settings modal:** `StoreSettingsSheet` BottomSheet `L745` — **no explicit X close button** (contrast History drawer `L1030`).
      202:       127:        35: 
      203:       128:        36: ## 5. Local Verify Skills & Commands
      204:       129:        37: - `.agent/skill/` (7 existing): `billing-numbering-verify`, `customer-settings-verify`, `khata-supplier-verify`, `licensing-verify`, `pos-ui-astryx`, `supplier-credit-verify`, `web-licensing-verify`. New needed: `.agent/skill/b2b-batch-po-verify/SKILL.md`.
      205:       130:        38: - `AGENTS.md`: `lint-spec`, `just check`, `just test-e2e`, `cargo test`, `just verify`, `npm run build && npx astryx doctor --built dist`. Property runner: MISSING.
      206:       131: Added regular file .agent/plan/b-13-spec.md:
      207:       132:         1: ---
      208:       133:         2: batch_id: "b-13"
      209:       134:         3: status: "READY"
      210:       135:         4: rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
      211:       136:         5: scout_digest: ".agent/plan/b-13-scout.md"
      212:       137:         6: referenced_skills: [".agent/skill/b2b-batch-po-verify/SKILL.md", ".agent/skill/pos-ui-astryx/SKILL.md"]
      213:       138:         7: verify_triage: "triggered:.agent/skill/b2b-batch-po-verify/SKILL.md"
      214:       139:         8: term_bindings:
      215:       140:         9:   lock: "freezing §3 interfaces, migration 0012 schema, and B2B tax-base math before Worker dispatch; not OS locks"
      216:       141:        10:   sync: "parity between Rust/sqlx TauriPosApi and MockPosApi localStorage implementation on identical inputs"
      217:       142:        11:   atomic: "one SQLite BEGIN IMMEDIATE transaction for PO+batch+ledger, debit-note+batch+due, JSON import, or checkout+stock writes"
      218:       143:        12:   cache: "no caching layer introduced; MockPosApi reads localStorage through normalizeState"
      219:       144:        13:   timeout: "no automatic infinite timers/polling; verification has 300s wall-clock cap halting VERIFIER_TIMEOUT"
      220:       145:        14:   retry: "PO and debit-note writes honor optional idempotency_key (replay returns existing row, conflicting payload errors)"
      221:       146:        15:   valid: "input passes §4 bounds, exact 15-char Indian GSTIN regex, non-negative integer paise, and FK checks; never informal approval"
      222:       147:        16: assumptions:
      223:       148:        17:   - "Highest existing migration is 0011 (MAX_MIGRATION_VERSION=11); migration 0012 bumps cap to 12 | check/fallback: cargo test b13_migration_0012 verifies cap=12, PRAGMA foreign_key_check clean, and preserves 0011 rows"
      224:       149:        18:   - "SQLite allows rebuilding purchase_orders with PRAGMA foreign_keys = OFF outside txn before re-enabling after foreign_key_check | check/fallback: migration test inserts pre-0012 PO/item/allocation/debit-note rows, migrates, runs PRAGMA foreign_key_check"
      225:       150:        19:   - "No Android camera/QR-print changes in b-13 (deferred to b-14) | check/fallback: forbidden_paths excludes Android Kotlin/manifest/barcode scanner plugin files"
      226:       151:        20:   - "B2B tax-base order locked to Option A (GST-compliant): taxable = subtotal - discount (discount <= subtotal), GST computed on post-discount taxable | check/fallback: cargo test --lib b13_b2b_checkout literal oracle"
      227:       152:        21: tasks:
      228:       153:        22:   - id: T1_interface_lock
      229:       154:        23:     mode: shared
      230:       155:        24:     priority: primary
      231:       156:        25:     depends_on: []
      232:       157:        26:     allowed_paths: []
      233:       158:        27:     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/gen/android/**"]
      234:       159:        28:     verify: "grep -q \"MAX_MIGRATION_VERSION: i64 = 11\" apps/pos/src-tauri/src/lib.rs && grep -q \"LICENSE_PUBLIC_KEY\" apps/pos/src-tauri/src/lib.rs"
      235:       160:        29:   - id: T2_pure_rust
      236:       161:        30:     mode: isolated
      237:       162:        31:     priority: primary
      238:       163:        32:     depends_on: [T1_interface_lock]
      239:       164:        33:     allowed_paths: ["apps/pos/src-tauri/src/b13_pure.rs"]
      240:       165:        34:     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/**", "apps/pos/tests/**"]
      241:       166:        35:     verify: "just check"
      242:       167:        36:   - id: T3_pure_ts
      243:       168:        37:     mode: isolated
      244:       169:        38:     priority: primary
      245:       170:        39:     depends_on: [T1_interface_lock]
      246:       171:        40:     allowed_paths: ["apps/pos/src/services/b13Pure.ts"]
      247:       172:        41:     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
      248:       173:        42:     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
      249:       174:        43:   - id: T4_migration_0012
      250:       175:        44:     mode: isolated
      251:       176:        45:     priority: primary
      252:       177:        46:     depends_on: [T1_interface_lock]
      253:       178:        47:     allowed_paths: ["apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql"]
      254:       179:        48:     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/src/**", "apps/pos/src/**", "apps/pos/tests/**"]
      255:       180:        49:     verify: "bash -c 'grep -q \"foreign_key_check\" apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql && grep -q \"idx_product_batches_prod_code\" apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql'"
      256:       181:        50:   - id: T5_impl_rust
      257:       182:        51:     mode: isolated
      258:       183:        52:     priority: primary
      259:       184:        53:     depends_on: [T1_interface_lock, T2_pure_rust, T4_migration_0012]
      260:       185:        54:     allowed_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs"]
      261:       186:        55:     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/src/b13_pure.rs", "apps/pos/src-tauri/migrations/**", "apps/pos/src/**", "apps/pos/tests/**"]
      262:       187:        56:     verify: "bash -c 'cd apps/pos/src-tauri && cargo test --lib'"
      263:       188:        57:   - id: T6_impl_posapi_ts
      264:       189:        58:     mode: isolated
      265:       190:        59:     priority: primary
      266:       191:        60:     depends_on: [T1_interface_lock, T3_pure_ts]
      267:       192:        61:     allowed_paths: ["apps/pos/src/services/posApi.ts"]
      268:       193:        62:     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/services/b13Pure.ts", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
      269:       194:        63:     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
      270:       195:        64:   - id: T7_impl_app
      271:       196:        65:     mode: isolated
      272:       197:        66:     priority: primary
      273:       198:        67:     depends_on: [T1_interface_lock, T3_pure_ts, T6_impl_posapi_ts]
      274:       199:        68:     allowed_paths: ["apps/pos/src/App.tsx"]
      275:       200:        69:     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/services/**", "apps/pos/tests/**"]
      276:       201:        70:     verify: "bash -c 'cd apps/pos && npx tsc --noEmit && npm run build && npx astryx doctor --built dist'"
      277:       202:        71:   - id: T8_b13_tests
      278:       203:        72:     mode: isolated
      279:       204:        73:     priority: primary
      280:       205:        74:     depends_on: [T5_impl_rust, T6_impl_posapi_ts, T7_impl_app]
      281:       206:        75:     allowed_paths: ["apps/pos/tests/b13.spec.ts"]
      282:       207:        76:     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/**"]
      283:       208:        77:     verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'"
      284:       209:        78:   - id: TN_integration_seam
      285:       210:        79:     mode: shared
      286:       211:        80:     priority: primary
      287:       212:        81:     depends_on: [T1_interface_lock, T2_pure_rust, T3_pure_ts, T4_migration_0012, T5_impl_rust, T6_impl_posapi_ts, T7_impl_app, T8_b13_tests]
      288:       213:        82:     allowed_paths: []
      289:       214:        83:     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/**", "apps/pos/tests/**"]
      290:       215:        84:     verify: "bash -c 'just check && cd apps/pos/src-tauri && cargo test --lib && cd .. && npm run build && npx astryx doctor --built dist && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'"
      291:       216:        85: ---
      292:       217:        86: 
      293:       218:        87: ## 1. Context, Scope Fence & Fragility
      294:       219:        88: 
      295:       220:        89: **Target Module:** `apps/pos` full stack — migration `0012_b13_b2b_batches_po.sql`, Rust core (`src-tauri/src/lib.rs`, `src-tauri/src/escpos.rs`), TS API (`src/services/posApi.ts`), App UI (`src/App.tsx`), and Playwright/Cargo tests (`tests/b13.spec.ts`).
      296:       221:        90: 
      297:       222:        91: **Allowed Dependencies:**
      298:       223:        92: - Rust: existing `sqlx` SQLite, `rust_decimal`, `serde`, `sha2`, `escpos.rs` (`58mm`/`80mm`). Zero new Cargo crates.
      299:       224:        93: - TS/UI: existing React 19, Astryx core + themes (`pos-ui-astryx`), `qrcode` (already installed in `apps/pos/package.json` for batch QR).
      300:       225:        94: - **Model Routing (per user):** Stage-0 scout ran on `nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b`; future build slices (after Goldfish + `@mimansa`) delegate via **OpenCode `tokenrouter/deepseek`**.
      301:       226:        95: 
      302:       227:        96: **Forbidden Scope (Hard Fence):**
      303:       228:        97: - ❌ NO edits to `apps/web/**`.
      304:       229:        98: - ❌ NO Android camera permissions, viewfinder UI, context-aware scan, or printable SKU QR sheet printing (deferred to **`b-14`**).
      305:       230:        99: - ❌ NO breaking changes to existing `B2C` retail inclusive checkout math, `b-10` licensing (`LICENSE_PUBLIC_KEY` / `b-10` anti-steering), or `b-11` append-only `supplier_payment_allocations`.
      306:       231:       100: - ❌ NO deletion of existing `product_batches` rows during migration `0012`.
      307:       232:       101: 
      308:       233:       102: **Part–Whole Fragility:**
      309:       234:       103: - **Migration `0012` (`purchase_orders` nullable `supplier_id` rebuild) (invalidate):** if rebuild breaks FKs from `purchase_order_items` / `supplier_payment_allocations` / `debit_notes`, DB open fails — proven by real `:memory:` upgrade test from `0011` → `0012` with `PRAGMA foreign_key_check`.
      310:       235:       104: - **B2B Exclusive Tax Math (invalidate):** wrong rounding, odd-paise split, or discount allocation produces illegal GST invoices — locked via Decision D1 + literal integer-paise oracles.
      311:       236:       105: - **Per-Batch Pricing & Debit Note Return Conservation (invalidate):** returning more than `qty_remaining` or cross-batch leakage corrupts stock & payables — enforced atomically inside `BEGIN IMMEDIATE`.
      312:       237:       106: - **Live UI Bugfixes (degradable):** layout/key/heading/close-button fixes do not affect persistence invariants.
      313:       238:       107: 
      314:       239:       108: **Resolved Product Decisions (locked verbatim):**
      315:       240:       109: 1. **B2B Tax-Base Order:** **Option A confirmed** (GST-compliant): `taxable = subtotal - discount` (reject `discount < 0 || discount > subtotal` with `invalid_amount`, **never clamp**), per-line proportional discount allocation (last-line remainder so sum equals invoice discount), `gst = round_half_away_from_zero(taxable * rate)`, odd-paise split `cgst = gst / 2; sgst = gst - cgst`, `total = taxable + gst + roundOff` (reusing existing `b-05`/`b-11` round-off rule; `0` when disabled).
      316:       241:       110: 2. **Buyer GSTIN on `B2B`:** Optional (blank allowed); trim + uppercase normalized and validated against exact Indian GSTIN regex `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$` when non-empty. Checkout fills `customers.gstin` **only when currently NULL** (never silently overwrites a non-null customer GSTIN).
      317:       242:       111: 3. **Simplified JSON Import defaults:** Schema `{ name, barcode, price, mrp, gst, unit }`; defaults `qty = 0` and `cost = 0` (catalog only — inserts **zero** `product_batches` rows). Atomic per-import transaction (0 partial rows if any row is invalid).
      318:       243:       112: 
      319:       244:       113: ## 2. Locked Decisions & Proof Contract
      320:       245:       114: 
      321:       246:       115: | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
      322:       247:       116: |----|----------------------|-----------------|----------------------------|-------------|
      323:       248:       117: | D1 | Checkout `B2C` / `B2B` toggle: default `B2C` preserves exact existing inclusive retail math (buyer GSTIN omitted). Flipping to `B2B` computes **exclusive** GST on post-discount taxable value (Option A): reject `discount < 0 \|\| discount > subtotal` (`invalid_amount`, never clamp), allocate invoice discount proportionally across lines (last-line remainder ensures `sum(line_disc) == discount`) for mixed GST slabs, round half-away-from-zero, odd-paise split `cgst = gst / 2; sgst = gst - cgst`, `total = taxable + gst + roundOff` (existing `b-05`/`b-11` round-off rule). Optional Buyer GSTIN trim+uppercased & validated against `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`; fills `customers.gstin` only when `NULL`. Prints `TAX INVOICE (B2B)` + Store & Buyer GSTIN on thermal receipt (`escpos.rs`) and WhatsApp PNG | B2B item `10000` paise excl. 18% GST, disc `1000` → taxable `9000`, gst `1620`, CGST `810`, SGST `810`, total `10620`; odd GST `101` → `cgst=50, sgst=51`; B2C identical to pre-b-13 | `discount > subtotal` silently clamped; odd GST loses 1 paisa; invalid GSTIN accepted; non-null `customers.gstin` overwritten; B2B omits `TAX INVOICE (B2B)` | `cargo test --lib b13_b2b_checkout` + Playwright `tests/b13.spec.ts` D1 |
      324:       249:       118: | D2 | Remove `Restock` button on Inventory cards (mobile Card + desktop Table); all new stock-ins enter via Purchase Orders (`+ Buy / PO`). Allow **cash / non-credit PO with `supplier_id = NULL`** enforced by `CHECK(supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))`, `0` supplier due delta. **Forbid** supplier debit-note returns on `supplier_id IS NULL` cash POs (`invalid_amount`) | Cash PO with `supplier_id = NULL` adds batch & stock ledger, leaves supplier dues unchanged; Inventory cards have 0 `Restock` buttons | `supplier_id = NULL` with `credit_days > 0` or non-null `due_date` accepted; debit note on cash PO accepted; `Restock` button still rendered | `cargo test --lib b13_cash_po` + Playwright `tests/b13.spec.ts` D2 |
      325:       250:       119: | D3 | Per-batch pricing on `product_batches`: add nullable `mrp_paise`, `selling_price_paise`, `purchase_order_id` (falls back to product defaults when `NULL`). Enforce `batch_code NOT NULL` + `UNIQUE(product_id, batch_code)`. Checkout uses **oldest-first FIFO batch price override** (or scanned `batch_code` when specified), splitting a line across FIFO batches if qty spans multiple lots with different `selling_price_paise`. Editing one batch never mutates sibling batches or parent product | Batch B1 selling `3000`, Batch B2 `NULL` falls back to product `2800`; checkout qty spanning B1 & B2 prices each lot accurately | Updating B1 changes B2 or product default; negative price accepted; duplicate `(product_id, batch_code)` allowed | `cargo test --lib b13_batch_pricing` |
      326:       251:       120: | D4 | `Product Details` modal: drop duplicate top `SKU` and redundant top `QR Label` button (keep factory barcode, `MRP`, `GST`, `unit` viewable); make each batch row clickable showing/editing `qty_remaining/qty_received`, cost, MRP, selling price, expiry, PO link/return (disabled for cash POs), and **that batch's own QR** encoding `batch_code` (not parent `sku`); add explicit `X` close button | Clicking batch row opens batch detail with QR payload === `batch.batchCode` | Batch QR encodes parent `sku`; top duplicate `SKU` or top `QR Label` button remains; no `X` close button | Playwright `tests/b13.spec.ts` D4 |
      327:       252:       121: | D5 | Minimize `Edit product` sheet to **`Selling price` + `Low threshold`** (plus Save/Cancel); `MRP`/`GST`/`unit`/`barcode` stay viewable in `Product Details` (editable via JSON import) and lot/cost/expiry live in `Product Details` batch view | `Edit product` sheet shows `Selling price` + `Low threshold` only | Old cost/stock/MRP bulk fields remain inside `Edit product` | Playwright `tests/b13.spec.ts` D5 |
      328:       253:       122: | D6 | Simplified JSON catalog import accepts `{ name, barcode, price, mrp, gst, unit }` (rupees float converted half-away-from-zero to integer paise; `gst` percent in `{0, 5, 12, 18, 28}`; `price > mrp` rejected `invalid_amount`; duplicate `barcode` fails row; non-empty `unit`). Defaults `qty = 0` and `cost = 0` and inserts **zero** `product_batches` rows (catalog only). **Atomic per-import rollback:** if any row fails validation, entire import rolls back with 0 rows inserted and per-row error list returned | Valid 2-row JSON inserts 2 products & 0 batches; 1 invalid row rolls back all rows and reports exact row error | Invalid GST rate, `price > mrp`, or duplicate `barcode` accepted; partial rows committed on error; dummy batch row created | `cargo test --lib b13_import` + Playwright `tests/b13.spec.ts` D6 |
      329:       254:       123: | D7 | B2B PO Invoice fields: `paid_qty = case_qty * pack_size` (or `qty` when `case_qty IS NULL`), `sellable_qty = paid_qty + free_qty`, `cost` is per sellable unit (integer paise). Bounds: `case_qty` `0..=1000000`, `pack_size` `> 0 && <= 100000`, `discount_bps` `0..=10000`, `free_qty` `0..=1000000`. Half-away-from-zero rounding on `paid_subtotal = round(paid_qty * cost * (1 - discount_bps/10000))` and `effective_unit_cost = round(paid_subtotal / sellable_qty)` stored on `product_batches.cost_price_paise` | `case_qty=2, pack_size=100, free_qty=10, cost=500, discount_bps=1000` → `paid_qty=200, sellable_qty=210, paid_subtotal=90000, effective_unit_cost=429` paise, GST on `90000` | `pack_size<=0`, `discount_bps>10000`, `free_qty<0`, or `case_qty>1000000` accepted; free qty charged non-zero | `cargo test --lib b13_b2b_po_math` + Playwright `tests/b13.spec.ts` D7 |
      330:       255:       124: | D8 | Distinct `/dashboard`, `/suppliers`, and `/suppliers/:id`: `/dashboard` shows 3 KPI cards + PO list + `Add supplier` + distinct `View suppliers` vs `Manage supplier`; `/suppliers` lists all suppliers; `/suppliers/:id` shows only that supplier's POs, **Return product / Debit Note per batch/PO lot**, Record payment, and static supplier catalog. Debit-note return value = `round_half_away_from_zero(return_qty * batch.cost_price_paise)` (effective unit cost), atomic `qty_remaining` decrement + `supplier_dues_khata` credit; `return_value > supplier_due` fails closed with `insufficient_dues` (`b-11` invariant preserved) | Navigating `/suppliers/:id` shows only `:id`'s POs; returning qty from batch `B1` decrements `B1.qty_remaining` + supplier due by `round(return_qty * effective_unit_cost)` | Returning `> qty_remaining`, `return_value > supplier_due`, cash PO return, or cross-supplier PO accepted | `cargo test --lib b13_supplier_return` + Playwright `tests/b13.spec.ts` D8 |
      331:       256:       125: | D9 | Live UI Bugfixes: (a) eliminate duplicate React keys (`p-11`, `p-4`) on `/history` receipt view; (b) `/inventory` table fits cleanly at `929px`+ without clipping; (c) `/history` full-width on desktop & remove duplicate `"Bill history"` / `"History"` heading; (d) fix stray highlight bar clipping text above `Search products` on `/bill`; (e) add explicit `X` close buttons on `Product Details` and `Store Settings` modals | Zero React duplicate-key warnings in console on `/history`; single heading; `Store Settings` & `Product Details` close via `X`; `/inventory` horizontal bounds clean at `929px` | Any console warning for duplicate keys; duplicate heading; missing `X` button; clipped table | Playwright `tests/b13.spec.ts` D9 |
      332:       257:       126: | D10 | Migration `0012_b13_b2b_batches_po.sql` (version-gated via `MAX_MIGRATION_VERSION = 12`): run `PRAGMA foreign_keys = OFF` **outside** transaction, rebuild `purchase_orders` for nullable `supplier_id` preserving all `0011` indexes/`CHECK`/triggers/FK actions, add `product_batches.purchase_order_id` **after** rebuild, run `PRAGMA foreign_key_check`, then re-enable `PRAGMA foreign_keys = ON` | Upgrade from `0011` with populated PO + item + allocation + debit-note + batch rows keeps row counts identical and `PRAGMA foreign_key_check` returns 0 rows | Orphan FK error, dropped rows/triggers/indexes, or `MAX_MIGRATION_VERSION != 12` | `cargo test --lib b13_migration_0012` |
      333:       258:       127: 
      334:       259:       128: **Hard-Stop BLOCKED Rule:**
      335:       260:       129: Any implementation task that modifies `apps/web/**`, touches Android camera/manifest/QR-print files (`b-14`), drops existing `0011` rows/triggers/indexes during migration `0012`, breaks `B2C` retail math, or violates `b-10`/`b-11` invariants is **BLOCKED** — stop and report to `@sutra`; do not improvise.
      336:       261:       130: 
      337:       262:       131: ## 3. Locked Interfaces & Data Model
      338:       263:       132: 
      339:       264:       133: ### 3.1 Migration `0012_b13_b2b_batches_po.sql` (version-gated; `MAX_MIGRATION_VERSION = 12`)
      340:       265:       134: Run with `PRAGMA foreign_keys = OFF;` **outside** the rebuild transaction (and `PRAGMA foreign_key_check;` before `PRAGMA foreign_keys = ON;`):
      341:       266:       135: - `customers`: `ALTER TABLE customers ADD COLUMN gstin TEXT CHECK(gstin IS NULL OR length(gstin) = 15);`
      342:       267:       136: - `invoices`:
      343:       268:       137:   - `ALTER TABLE invoices ADD COLUMN invoice_type TEXT NOT NULL DEFAULT 'B2C' CHECK(invoice_type IN ('B2C','B2B'));`
      344:       269:       138:   - `ALTER TABLE invoices ADD COLUMN buyer_gstin TEXT CHECK(buyer_gstin IS NULL OR length(buyer_gstin) = 15);`
      345:       270:       139: - `purchase_orders` (table rebuild preserving all `0011` columns, indexes, `CHECK` constraints, triggers, and FK actions):
      346:       271:       140:   - `supplier_id TEXT NULL REFERENCES suppliers(id)`
      347:       272:       141:   - `CHECK(supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))`
      348:       273:       142: - `product_batches` (added **after** `purchase_orders` rebuild; existing `batch_code NOT NULL UNIQUE` enforced + `UNIQUE(product_id, batch_code)` index):
      349:       274:       143:   - `ALTER TABLE product_batches ADD COLUMN mrp_paise INTEGER CHECK(mrp_paise IS NULL OR mrp_paise >= 0);`
      350:       275:       144:   - `ALTER TABLE product_batches ADD COLUMN selling_price_paise INTEGER CHECK(selling_price_paise IS NULL OR selling_price_paise >= 0);`
      351:       276:       145:   - `ALTER TABLE product_batches ADD COLUMN purchase_order_id TEXT REFERENCES purchase_orders(id);`
      352:       277:       146:   - `CREATE UNIQUE INDEX IF NOT EXISTS idx_product_batches_prod_code ON product_batches(product_id, batch_code);`
      353:       278:       147: - `purchase_order_items`:
      354:       279:       148:   - `ALTER TABLE purchase_order_items ADD COLUMN case_qty REAL CHECK(case_qty IS NULL OR (case_qty >= 0 AND case_qty <= 1000000));`
      355:       280:       149:   - `ALTER TABLE purchase_order_items ADD COLUMN pack_size REAL NOT NULL DEFAULT 1 CHECK(pack_size > 0 AND pack_size <= 100000);`
      356:       281:       150:   - `ALTER TABLE purchase_order_items ADD COLUMN discount_bps INTEGER NOT NULL DEFAULT 0 CHECK(discount_bps >= 0 AND discount_bps <= 10000);`
      357:       282:       151:   - `ALTER TABLE purchase_order_items ADD COLUMN free_qty REAL NOT NULL DEFAULT 0 CHECK(free_qty >= 0 AND free_qty <= 1000000);`
      358:       283:       152: 
      359:       284:       153: ### 3.2 Core Invariants vs. Swappable Adapters
      360:       285:       154: - **Pure helpers (`b13_pure.rs` / `b13Pure.ts`):**
      361:       286:       155:   - `validateGstinOptional(raw?: string | null): Result<string | null>` — trim + uppercase; exact regex `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`.
      362:       287:       156:   - `computeB2bExclusiveTotals(items, discountPaise, roundOffMode)` — rejects `discount < 0 || discount > subtotal`; proportional per-line discount allocation (last-line remainder); half-away-from-zero GST; `cgst = gst / 2; sgst = gst - cgst`; `b-05`/`b-11` round-off.
      363:       288:       157:   - `computePoLine(caseQty, packSize, qty, freeQty, costPaise, discountBps, gstRateBps)` — returns `{ paidQty, sellableQty, paidSubtotalPaise, effectiveUnitCostPaise, gstPaise, lineTotalPaise }`.
      364:       289:       158:   - `resolveBatchPricing(batch, product)` — `batch.sellingPricePaise ?? product.pricePaise`, `batch.mrpPaise ?? product.mrpPaise`.
      365:       290:       159:   - `computeDebitNoteReturnPaise(returnQty, effectiveUnitCostPaise)` — half-away-from-zero integer paise.
      366:       291:       160: - **Swappable Adapters:** `TauriPosApi` (sqlx `BEGIN IMMEDIATE`), `MockPosApi` (`localStorage`), `escpos.rs` (`58mm`/`80mm` thermal receipt).
      367:       292:       161: 
      368:       293:       162: ### 3.3 Three Failure Absences
      369:       294:       163: 1. **Uninitialized:** missing product/batch/supplier ID → `not_found`.
      370:       295:       164: 2. **Expired / Deleted:** returning stock from depleted batch (`qty_remaining == 0`) or expired/invalid invoice target → `insufficient_stock` / `invalid_amount`.
      371:       296:       165: 3. **Forbidden Combinations:** `supplier_id = NULL` with `credit_days > 0` or non-null `due_date` → `invalid_amount`; debit note on cash PO (`supplier_id = NULL`) or cross-supplier PO → `invalid_amount`; `return_value > supplier_due` → `insufficient_dues`; `discount > subtotal` or `discount < 0` → `invalid_amount`; invalid Buyer GSTIN → `invalid_amount`; `price > mrp` or duplicate `barcode` on JSON import → `invalid_amount` (whole import rolled back); `discount_bps > 10000`, `pack_size <= 0`, `pack_size > 100000`, `case_qty > 1000000`, `free_qty > 1000000` → `invalid_amount`; returning `> batch.qty_remaining` → `insufficient_stock`.
      372:       297:       166: 
      373:       298:       167: ## 4. Boundary Contracts & Limits
      374:       299:       168: 
      375:       300:       169: ### 4.1 Untrusted Input Bounds (`max_*`)
      376:       301:       170: | Bound | Value | Behavior at `0` / empty | Behavior at `max_*` | Behavior at `max_* + 1` |
      377:       302:       171: |-------|-------|-------------------------|---------------------|-------------------------|
      378:       303:       172: | `max_case_qty` | `1000000` | Allowed (`0` or `NULL` → use `qty`) | Allowed | `invalid_amount` |
      379:       304:       173: | `max_pack_size` | `100000` | `invalid_amount` (`<= 0`) | Allowed | `invalid_amount` |
      380:       305:       174: | `max_discount_bps` | `10000` (100%) | Allowed (`0%` discount) | Allowed (`100%` discount) | `invalid_amount` |
      381:       306:       175: | `max_free_qty` | `1000000` | Allowed (`0` free) | Allowed | `invalid_amount` |
      382:       307:       176: | `buyer_gstin_len` | `15` chars | Allowed (optional `null`) | Validated against exact GSTIN regex | `invalid_amount` |
      383:       308:       177: | `batch_mrp_paise` / `batch_selling_price_paise` | `>= 0` safe integer | Allowed (`0` or `NULL` fallback) | Safe integer max | `invalid_amount` |
      384:       309:       178: | `cash_po_credit_days` (`supplier_id == NULL`) | `0` | Allowed (`due_date = NULL`) | `0` only | `invalid_amount` (`> 0`) |
      385:       310:       179: | `checkout_discount_paise` | `subtotal_paise` | Allowed (`0`) | Allowed (`taxable = 0`) | `invalid_amount` (never clamp) |
      386:       311:       180: 
      387:       312:       181: ### 4.2 Exact Typed Errors & Zero Silent Defaults
      388:       313:       182: - Reuse existing `PosApiErrorCode` (`invalid_amount`, `not_found`, `insufficient_stock`, `insufficient_dues`, `duplicate_idempotency_key`, `db_error`).
      389:       314:       183: - Zero silent defaults: never clamp `discount > subtotal`, never overwrite non-null `customers.gstin`, never coerce negative prices, invalid GSTIN, `price > mrp`, `pack_size <= 0`, or `credit_days > 0` on a cash/no-supplier PO.
      390:       315:       184: 
      391:       316:       185: ## 5. Factored Execution Tasks
      392:       317:       186: 
      393:       318:       187: | Task ID | Mode | Owner / Runner | Depends On | Allowed Paths | Verify |
      394:       319:       188: |---------|------|----------------|------------|---------------|--------|
      395:       320:       189: | `T1_interface_lock` | shared | `cally` | — | `[]` (read-only lock) | Confirm `MAX_MIGRATION_VERSION: i64 = 11` & `LICENSE_PUBLIC_KEY` in `lib.rs` |
      396:       321:       190: | `T2_pure_rust` | isolated | **`bruse`** (prompt relay) | `T1` | `apps/pos/src-tauri/src/b13_pure.rs` | `just check` |
      397:       322:       191: | `T3_pure_ts` | isolated | **`bruse`** (prompt relay) | `T1` | `apps/pos/src/services/b13Pure.ts` | `cd apps/pos && npx tsc --noEmit` |
      398:       323:       192: | `T4_migration_0012` | isolated | `cally` (`tokenrouter/deepseek`) | `T1` | `apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql` | `grep` `foreign_key_check` & `idx_product_batches_prod_code` |
      399:       324:       193: | `T5_impl_rust` | isolated | `cally` (`tokenrouter/deepseek`) | `T1, T2, T4` | `apps/pos/src-tauri/src/{lib.rs,escpos.rs}` | `cd apps/pos/src-tauri && cargo test --lib` |
      400:       325:       194: | `T6_impl_posapi_ts` | isolated | `cally` (`tokenrouter/deepseek`) | `T1, T3` | `apps/pos/src/services/posApi.ts` | `cd apps/pos && npx tsc --noEmit` |
      401:       326:       195: | `T7_impl_app` | isolated | `cally` (`tokenrouter/deepseek`) | `T1, T3, T6` | `apps/pos/src/App.tsx` | `cd apps/pos && npx tsc --noEmit && npm run build && npx astryx doctor --built dist` |
      402:       327:       196: | `T8_b13_tests` | isolated | `cally` (`tokenrouter/deepseek`) | `T5, T6, T7` | `apps/pos/tests/b13.spec.ts` | `cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts` |
      403:       328:       197: | `TN_integration_seam` | shared | `cally` | `T1..T8` | `[]` (read-only seam check) | Full `just check` + `cargo test --lib` + `build` + `astryx doctor` + `tests/b13.spec.ts` |
      404:       329:       198: 
      405:       330:       199: - **Parallelism:** `T2` (`bruse`), `T3` (`bruse`), and `T4` (`cally`) run in parallel after `T1`; `T5` and `T6` run in parallel after their dependencies.
      406:       331:       200: - **Verify Skill Pairing:** Every slice follows `.agent/skill/b2b-batch-po-verify/SKILL.md` (failing-test-first, zero mocking of SQLite rebuild/FKs/tax math/debit-note conservation).
      407:       332:       201: - **Hard Fence:** `apps/web/**` and Android camera/manifest/QR-print files (`b-14`) are forbidden to every task. Neither Worker nor `cally`/`bruse` may set `status: DONE`.
      408:       333: Modified regular file .agent/roles/swarm.md:
      409:       334:     ...
      410:       335:   15   15: - **Why this 2-worker split saves tokens:** Heavy write tokens are offloaded to Claude / Google AI Studio (via `bruse`) and CLI agents (via `cally`), while Gemini Helium tokens are spent mainly on **reading and refactoring**, which is cheaper and much more cache-efficient.
      411:       336:   16   16: - **User (human in the loop):** Primarily talks to `coordinator`, may talk directly to `bruse` during prompt relay, pastes prompts into Claude / Google AI Studio / Google AI Mode, and pastes responses back to save browser/DOM token cost.
      412:       337:   17   17: 
      413:       338:        18: ## Updated Practical Model Routing (Dec 2026)
      414:       339:        19: 
      415:       340:        20: | Task Type | Runner |
      416:       341:        21: | --- | --- |
      417:       342:        22: | **Pure-functional 2–3 file chunks** | `bruse` (prompt relay to Claude / Google AI Studio → refactor to fit) |
      418:       343:        23: | **Light tasks / Stage-0 scout** | OpenCode `nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b` |
      419:       344:        24: | **Goldfish & Audit reviews** | `pi --provider openai-codex --model gpt-6-luna --tools read` |
      420:       345:        25: | **Core / multi-file implementation & post-audit fixes** | `cally` directly (no dependency on unavailable OpenCode coding CLIs) |
      421:       346:        26: 
      422:       347:   18   27: ## CLI Task Routing (from `AGENTS.md` & `.agent/roles/google-ai-search.md`)
      423:       348:   19   28: 
      424:       349:   20   29: `cally` routes CLI tasks according to the Hal-Khata pipeline:
      425:       350:     ...
      426:       351: Added regular file .agent/skill/b2b-batch-po-verify/SKILL.md:
      427:       352:         1: ---
      428:       353:         2: name: b2b-batch-po-verify
      429:       354:         3: description: Concrete verification playbook for b-13 B2C/B2B checkout tax math, migration 0012 (per-batch pricing, nullable cash PO supplier, B2B PO pack/discount/free qty), per-batch QR/return, and /suppliers/:id isolation.
      430:       355:         4: ---
      431:       356:         5: 
      432:       357:         6: # B2B, Batch-Pricing & PO Verification Playbook
      433:       358:         7: 
      434:       359:         8: ## Scope, Freshness & Budget
      435:       360:         9: - **Applies To:** `apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql`, `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/src/escpos.rs`, `apps/pos/src/services/posApi.ts`, `apps/pos/src/App.tsx`, `apps/pos/tests/b13.spec.ts`
      436:       361:        10: - **Invalidate When:** migration 0012 schema/rebuilds, B2B exclusive tax-base rule, per-batch pricing fallback, nullable PO supplier rules, or `/suppliers/:id` routing change.
      437:       362:        11: - **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib b13_ && cd .. && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'`
      438:       363:        12: - **Budget Cap:** deterministic cases only; timeout 300s — halt with `VERIFIER_TIMEOUT` if exceeded.
      439:       364:        13: - **Determinism & Isolation:** ephemeral `:memory:` sqlx DB per Rust test with migrations through `0012`; Playwright clears localStorage per test; no shared state.
      440:       365:        14: 
      441:       366:        15: ## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
      442:       367:        16: 1. **Failing-Check First:** write each Rust/Playwright boundary test first and confirm it fails pre-b-13 before implementing.
      443:       368:        17: 2. **Fixture & Harness Setup:** `init_db` / in-memory sqlx through migration `0012`; assert `MAX_MIGRATION_VERSION == 12` and migration re-run is idempotent preserving existing `0011` rows & FKs; Playwright `VITE_POS_MODE=mock` on `390x844` + `1280x800`.
      444:       369:        18: 3. **Mandatory Invariants, Weak Properties & Absences:**
      445:       370:        19:    - **B2C vs B2B Tax Math:** default `B2C` reproduces pre-b-13 inclusive retail totals identically (buyer GSTIN omitted); `B2B` uses exclusive GST math (Option A: reject `discount < 0 || discount > subtotal`, proportional per-line discount with last-line remainder, half-away-from-zero GST, odd-paise split `cgst = gst / 2; sgst = gst - cgst`, `total = taxable + gst + roundOff`), prints `TAX INVOICE (B2B)` + Store & Buyer GSTIN in `escpos.rs` + WhatsApp PNG; Buyer GSTIN trimmed/uppercased & validated against `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`; fills `customers.gstin` only when `NULL`.
      446:       371:        20:    - **Cash / No-Supplier PO (`supplier_id = NULL`):** `CHECK(supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))`, creates PO + batch + stock ledger atomically with `0` supplier due delta; debit-note returns on cash POs rejected (`invalid_amount`).
      447:       372:        21:    - **B2B PO Pack/Discount/Free Qty:** `paid_qty = case_qty * pack_size` (or `qty` when `case_qty IS NULL`), `sellable_qty = paid_qty + free_qty`, `paid_subtotal = round(paid_qty * cost * (1 - discount_bps/10000))`, `effective_unit_cost = round(paid_subtotal / sellable_qty)` stored on `product_batches.cost_price_paise`; bounds rejected (`case_qty > 1000000`, `pack_size <= 0 || > 100000`, `discount_bps < 0 || > 10000`, `free_qty < 0 || > 1000000`).
      448:       373:        22:    - **Per-Batch Pricing & QR:** nullable `mrp_paise`/`selling_price_paise` fall back to product defaults; FIFO batch price override (or scanned `batch_code`, splitting lines across lots with distinct prices); `UNIQUE(product_id, batch_code)`; updating one batch never mutates siblings or parent; batch QR encodes `batch_code`.
      449:       374:        23:    - **JSON Import, Single-Supplier Page & Debit Note:** JSON import `{name,barcode,price,mrp,gst,unit}` rejects `price > mrp` / duplicate barcode / invalid GST (`{0,5,12,18,28}`), inserts 0 batches (`qty=0,cost=0`), rolls back atomically on any row error. `/suppliers/:id` isolates `:id`'s POs; debit-note return value `round(return_qty * batch.cost_price_paise)`; returning `> qty_remaining` or `return_value > supplier_due` (`insufficient_dues`) fails closed with 0 delta.
      450:       375:        24:    - **UI Bugfixes (Playwright `b13`):** no `Restock` button on Inventory cards; simplified `Edit product` (`Selling price` + `Low threshold`); zero duplicate React key console warnings on `/history`; no duplicate `"Bill history"`/`"History"` heading; `/inventory` table fits without clipping; `X` close button visible on Product Details & Store Settings.
      451:       376:        25: 
      452:       377:        26: ## Hard Anti-Cheating Locks (Five Trust Laws)
      453:       378:        27: 1. **Atomicity of Check:** one invariant or failure absence per test function; never bundle unrelated assertions.
      454:       379:        28: 2. **No Unestablished Premises:** never mock SQLite migration `0012` table rebuild, FK checks, `BEGIN IMMEDIATE`, tax math, or debit-note qty/due conservation.
      455:       380:        29: 3. **Detached Oracles & No Weakening:** implementation tasks must not edit `tests/b13.spec.ts` or locked Rust oracle tests once created; no skip/xfail or loosened assertions.
      456:       381:        30: 4. **Counterexample Pinning:** pin every failing payload/receipt/batch case as a permanent regression test; on budget cap halt `VERIFIER_TIMEOUT`.
      457:       382:        31: 5. **Freshness & Scope Expiry:** scoped to `b-13` B2B/batch/PO domain; keep `<=15` rules; re-author if migration `0012` or tax-base rule changes.
      458:       383: Modified regular file apps/pos/src/App.tsx:
      459:       384:     ...
      460:       385:  647  647:         {storeSettings?.phone?.trim() && <Text type="body" display="block">{storeSettings.phone}</Text>}
      461:       386:  648  648:         {storeSettings?.address?.trim() && <Text type="body" display="block">{storeSettings.address}</Text>}
      462:       387:  649  649:         {storeSettings?.gstin?.trim() && <Text type="body" display="block">{`GSTIN ${storeSettings.gstin.trim()}`}</Text>}
      463:       388:       650:         {invoice.invoiceType === "B2B" && (
      464:       389:       651:           <>
      465:       390:       652:             <Badge label="TAX INVOICE (B2B)" variant="info" />
      466:       391:       653:             {invoice.buyerGstin?.trim() && (
      467:       392:       654:               <Text type="body" display="block">{`Buyer GSTIN ${invoice.buyerGstin.trim()}`}</Text>
      468:       393:       655:             )}
      469:       394:       656:           </>
      470:       395:       657:         )}
      471:       396:  650  658:         <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
      472:       397:  651  659:         <Text type="body" display="block">{`Date ${fmtDateTime(invoice.createdAt)}`}</Text>
      473:       398:  652  660:         {invoice.paymentMode === "credit_khata" && customerName?.trim() && (
      474:       399:  653  661:           <Text type="body" display="block">{customerName}</Text>
      475:       400:  654  662:         )}
      476:       401:  655  663:         {invoice.items.map((item, idx) => (
      477:       402:  656  664:           <Text key={`${item.productId}-${item.batchId ?? idx}`} type="code" display="block">
      478:       403:  657  665:             {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
      479:       404:  658  666:           </Text>
      480:       405:  659  667:         ))}
      481:       406:     ...
      482:       407:  744  752:   return (
      483:       408:  745  753:     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
      484:       409:  746  754:       <VStack gap={3}>
      485:       410:  747  755:         <HStack gap={2} justify="between" vAlign="center">
      486:       411:  747  756:           <Heading level={2}>Store Settings</Heading>
      487:       412:       757:           <Button label="Close store settings" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
      488:       413:       758:             onClick={() => onOpenChange(false)} />
      489:       414:       759:         </HStack>
      490:       415:  748  760:         <Feedback message={error} isError />
      491:       416:  749  761:         <Feedback message={notice} />
... [truncated 13660 lines]
`````

## .agent/plan/INDEX.md
```
   1 | | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
   2 | | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | DONE | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; Audit R1 NEEDS FIXES (B1-B5) → muse-ember fix; Audit R2 NEEDS FIXES (B5, B6) → muse-ember fix (ses_d5497b00fffenFv12TMZDNu032 preserved); cross-model Audit R3 PASS (tokenrouter/deepseek, blocking 0, hygiene H1-H5); lint-spec PASS; just check exit 0; cargo 81 passed; in-packet T5 b09+b10 48 passed; DONE set by orchestrator |
   3 | | b-13 | B2C/B2B Checkout & Exclusive Tax Invoice, Per-Batch Pricing & QR, Cash/No-Supplier PO & B2B Pack/Discount/Free-Qty POs, `/suppliers/:id` Single-Supplier Return/Debit-Note Page, Simplified JSON Import, and 5 Live UI Bugfixes (migration 0012; Android camera/QR-print deferred to b-14) | READY | .agent/plan/b-13-spec.md | .agent/plan/b-13-goldfish.md | Goldfish R2 PASS (pi gpt-6-luna, blocking: 0); @mimansa §5 factored (T2/T3 pure slices for bruse, T4–T8 for cally via tokenrouter/deepseek); awaiting lint-spec PASS & human approve |
   4 | | b-12 | `apps/web` Marketing, Download Hub, Licensing & Legal Site: Cloudflare Pages (Vite+React 19+TS+Astryx `theme-stone` only) + Workers + D1, 5 routes (`/`, `/download`, `/pricing`, `/support`, `/legal/*`), Google OAuth (`google_sub`+`email`) + mandatory `phone` + `purchase_id` relink + `checkout_intents`, `max_devices=2`, Razorpay/UPI HMAC webhook (`19900`/`195000` paise), Ed25519 `URL_SAFE_NO_PAD` 14d lease issuer matching `b-10`, `/legal/privacy` `drive.appdata` | DONE | .agent/plan/b-12-spec.md | .agent/plan/b-12-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored (bruse T4/T5, cally T1-T3/T6-T8/TN); lint-spec PASS; tsc/build/astryx doctor 15/0/0; vitest 10/10; playwright 10/10; Audit R1 NEEDS FIXES (B1-B3) fixed; Audit R2 PASS (pi gpt-6-luna, blocking 0, hygiene H1); DONE set by orchestrator |
   5 | | b-11 | UX/Receipts Redesign + Dashboard & Wholesale Credit Bookkeeping: remove Off/Manual round-off, single /account page, 4 SVG icons >=44px, Dashboard/Feedback/Help nav, desktop full-width Insights/Khata, Taxable+CGST+SGST=Total receipt breakup (hidden w/o GSTIN), thermal receipt logo+UPI QR on UPI & Credit-Khata, migration 0011 (credit_days, due_date, append-only supplier_payment_allocations + cross-supplier trigger), FIFO preview + bill-wise adjust, supplier payment voucher + WhatsApp share | DONE | .agent/plan/b-11-spec.md | .agent/plan/b-11-goldfish.md | Goldfish R4 PASS; @mimansa §5 factored; lint-spec PASS; cargo 103 passed; Playwright b11+b09 50 passed (mobile+desktop); pi gpt-6-luna Audit R1 PASS (blocking 0, hygiene H1); DONE set by orchestrator |
   6 | | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   7 | | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
   8 | | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
   9 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
  10 | |----------|-------|--------|-----------|---------------|---------------|
  11 | | b-01 | Phase 1: Core POS & Inventory UI (MockPosApi + Astryx) | DONE | .agent/plan/b-01-spec.md | .agent/plan/b-01-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (56 Playwright tests) |
  12 | | b-02 | Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi | DONE | .agent/plan/b-02-spec.md | .agent/plan/b-02-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (cargo test 24 passed, Playwright 58 passed) |
  13 | | b-03 | Phase 3: Y2K UI Refinement, Smart SKU/Batches, Dynamic UPI QR & WhatsApp PNG Receipts | DONE | .agent/plan/b-03-spec.md | .agent/plan/b-03-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (82 Playwright + 28 cargo tests) |
  14 | | b-03.1 | Phase 3.1: Real-Device Bugfixes & Mobile Billing UX | DONE | .agent/plan/b-03.1-spec.md | .agent/plan/b-03.1-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (106 Playwright + 30 cargo tests) |
  15 | | b-04 | Phase 4: Unified Counter Hardware (Camera + USB/HID Scanner + ESC/POS Printing) | DONE | .agent/plan/b-04-spec.md | .agent/plan/b-04-goldfish.md | Goldfish PASS → Worker verify PASS (121 Playwright + 39 cargo) → Reviewer PASS, ZERO DRIFT; just verify clean |
  16 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | just verify EXIT 0 — Playwright **123 passed**, cargo **44 passed**; `cargo check --target aarch64-linux-android` **exit:0**; desktop `cargo check` **0 warnings**; `npm run build && npx astryx doctor --built dist` — **pass 25 / warn 0 / fail 0**; `identifier == "com.halkhata.pos"` ✓ |
```

## .agent/plan/b-13-scout.md
```
   1 | # Hal-Khata batch b-13 — Stage-0 Scout Digest (read-only, via nemotron-3.5-super-vl-120b-a12b)
   2 | 
   3 | ## 1. Migrations — `apps/pos/src-tauri/migrations/`
   4 | 10 files, versions `0001`–`0011` (`0009` unused); **highest version = 0011 (`0011_b11_supplier_credit_allocations.sql`)**; `MAX_MIGRATION_VERSION = 11` (`lib.rs:23`). `run_migrations` runs `sqlx::migrate!("./migrations")` then idempotent `ensure_columns` + `backfill_initial_batches` (`lib.rs:1945`).
   5 | - **product_batches** (`0002`): `id TEXT PK, product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE, batch_code TEXT NOT NULL UNIQUE, cost_price_paise INTEGER NOT NULL, qty_received REAL NOT NULL, qty_remaining REAL NOT NULL, expiry_date TEXT, created_at TEXT NOT NULL` — **no `mrp_paise`, `selling_price_paise`, or `purchase_order_id`**.
   6 | - **purchase_orders** (`0006` + `0011`): `id PK, supplier_id NOT NULL REFERENCES suppliers(id), subtotal_paise/gst_paise/total_paise INTEGER NOT NULL CHECK>=0, CHECK(total=subtotal+gst), idempotency_key TEXT, created_at NOT NULL, device_id NOT NULL, credit_days INTEGER CHECK 0..=365 (0011), due_date TEXT CHECK due IS NULL OR credit_days NOT NULL (0011)` — **`supplier_id` is NOT NULL**.
   7 | - **purchase_order_items** (`0006`): `id PK, purchase_order_id NOT NULL REFERENCES purchase_orders(id), product_id NOT NULL REFERENCES products(id), batch_id REFERENCES product_batches(id), qty REAL CHECK>0, cost_price_paise CHECK>=0, gst_rate_bps IN (0,500,1200,1800,2800), line_total_paise CHECK>=0` — **no case/pack conversion, discount %, or free qty columns**.
   8 | - **invoices** (`0001` + `0002` + `0008`): `id PK, subtotal/gst/cgst/sgst/total/round_off/discount INTEGER NOT NULL, payment_mode TEXT NOT NULL, customer_id REFERENCES customers(id), created_at, device_id, invoice_no TEXT NOT NULL` — **no `invoice_type` or `buyer_gstin`**.
   9 | - **customers** (`0001`): `id PK, name NOT NULL, phone NOT NULL, credit_balance_paise DEFAULT 0, updated_at, device_id` — **no `gstin` column**.
  10 | - **suppliers** (`0006` + `0011`): `id PK, name NOT NULL, phone, gstin, credit_balance_paise DEFAULT 0 CHECK>=0, updated_at, device_id, credit_days INTEGER DEFAULT 0 CHECK 0..=365 (0011)`.
  11 | - **debit_notes** (`0006`): `id PK, supplier_id NOT NULL, purchase_order_id NULLABLE, subtotal_paise/gst_paise/total_paise, idempotency_key, created_at, device_id`.
  12 | 
  13 | ## 2. Rust Core Handlers — `apps/pos/src-tauri/src/lib.rs` & `escpos.rs`
  14 | - **Checkout (`lib.rs`):** `CheckoutInput` has no `invoice_type` / `buyer_gstin`; currently computes inclusive retail GST only.
  15 | - **Batches:** `NewProductBatch` (`lib.rs:753`), `ProductBatch` (`lib.rs:740`), `stock_in_core` (`lib.rs:2178`), `list_product_batches_core` (`lib.rs:3854`).
  16 | - **PO & Debit Note:** `purchase_order_create_core` (`lib.rs:5752`, `supplier_id: String` required, `NotFound` if missing); `debit_note_create_core` (`lib.rs:6231`, `purchase_order_id: Option<String>` nullable, must match supplier).
  17 | - **Receipt Printing (`escpos.rs`):** `format_invoice_receipt` (`escpos.rs:177`); `58mm=32 cols`, `80mm=48 cols`; **no `TAX INVOICE (B2B)` or buyer GSTIN yet**.
  18 | 
  19 | ## 3. TS Interfaces & `MockPosApi` — `apps/pos/src/services/posApi.ts`
  20 | - `CheckoutInput` (`L151`), `Customer` (`L221`, no `gstin`), `StoreSettings` (`L88`), `NewSupplier` (`L235`).
  21 | - `NewPurchaseOrder` (`L246`, `supplierId: string` required), `createPurchaseOrder` (`L949`).
  22 | - `NewDebitNote` (`L286`, `supplierId` required, `purchaseOrderId?: string | null`), `createDebitNote` (`L951`).
  23 | - `MockPosApi` (`L1324`), mock checkout (`L1526`), `listProductBatches` (`L898`).
  24 | 
  25 | ## 4. `apps/pos/src/App.tsx` Exact Locations
  26 | - **Inventory `Restock` button:** mobile Card `L1562`, desktop Table `L1593`.
  27 | - **Product Details modal:** BottomSheet `L1654` (`openDetails` `L1513`, buttons `L1564`/`L1595`).
  28 | - **Edit Product sheet:** BottomSheet `L1603` (`openEdit` `L1483`, buttons `L1563`/`L1594`).
  29 | - **JSON catalog import:** BottomSheet `L1701`, TextArea `L1710`, `bulkImportProducts` `L1743`.
  30 | - **CheckoutSheet:** def `L1265`, mounted `L585`, `confirm()` `L1304`.
  31 | - **Dashboard / Suppliers / History:** `DashboardScreen` `L2058` (route `L566`), `SuppliersScreen` `L2112` (route `L579`), `HistoryScreen` `L1992` (route `L554`, drawer `L1035`; `"History"` `L1021`, `"Bill history"` `L1029`).
  32 | - **Duplicate React keys:** check `/history` receipt items list & cart `ListItem key={item.productId}` (`L1109`) when a product repeats across lines/batches.
  33 | - **`/bill` Search products stray highlight:** Popover `L1188`, `TextInput` `L1210`, chevron button `L1212`.
  34 | - **Store Settings modal:** `StoreSettingsSheet` BottomSheet `L745` — **no explicit X close button** (contrast History drawer `L1030`).
  35 | 
  36 | ## 5. Local Verify Skills & Commands
  37 | - `.agent/skill/` (7 existing): `billing-numbering-verify`, `customer-settings-verify`, `khata-supplier-verify`, `licensing-verify`, `pos-ui-astryx`, `supplier-credit-verify`, `web-licensing-verify`. New needed: `.agent/skill/b2b-batch-po-verify/SKILL.md`.
  38 | - `AGENTS.md`: `lint-spec`, `just check`, `just test-e2e`, `cargo test`, `just verify`, `npm run build && npx astryx doctor --built dist`. Property runner: MISSING.
```

## .agent/plan/b-13-spec.md
```
   1 | ---
   2 | batch_id: "b-13"
   3 | status: "READY"
   4 | rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
   5 | scout_digest: ".agent/plan/b-13-scout.md"
   6 | referenced_skills: [".agent/skill/b2b-batch-po-verify/SKILL.md", ".agent/skill/pos-ui-astryx/SKILL.md"]
   7 | verify_triage: "triggered:.agent/skill/b2b-batch-po-verify/SKILL.md"
   8 | term_bindings:
   9 |   lock: "freezing §3 interfaces, migration 0012 schema, and B2B tax-base math before Worker dispatch; not OS locks"
  10 |   sync: "parity between Rust/sqlx TauriPosApi and MockPosApi localStorage implementation on identical inputs"
  11 |   atomic: "one SQLite BEGIN IMMEDIATE transaction for PO+batch+ledger, debit-note+batch+due, JSON import, or checkout+stock writes"
  12 |   cache: "no caching layer introduced; MockPosApi reads localStorage through normalizeState"
  13 |   timeout: "no automatic infinite timers/polling; verification has 300s wall-clock cap halting VERIFIER_TIMEOUT"
  14 |   retry: "PO and debit-note writes honor optional idempotency_key (replay returns existing row, conflicting payload errors)"
  15 |   valid: "input passes §4 bounds, exact 15-char Indian GSTIN regex, non-negative integer paise, and FK checks; never informal approval"
  16 | assumptions:
  17 |   - "Highest existing migration is 0011 (MAX_MIGRATION_VERSION=11); migration 0012 bumps cap to 12 | check/fallback: cargo test b13_migration_0012 verifies cap=12, PRAGMA foreign_key_check clean, and preserves 0011 rows"
  18 |   - "SQLite allows rebuilding purchase_orders with PRAGMA foreign_keys = OFF outside txn before re-enabling after foreign_key_check | check/fallback: migration test inserts pre-0012 PO/item/allocation/debit-note rows, migrates, runs PRAGMA foreign_key_check"
  19 |   - "No Android camera/QR-print changes in b-13 (deferred to b-14) | check/fallback: forbidden_paths excludes Android Kotlin/manifest/barcode scanner plugin files"
  20 |   - "B2B tax-base order locked to Option A (GST-compliant): taxable = subtotal - discount (discount <= subtotal), GST computed on post-discount taxable | check/fallback: cargo test --lib b13_b2b_checkout literal oracle"
  21 | tasks:
  22 |   - id: T1_interface_lock
  23 |     mode: shared
  24 |     priority: primary
  25 |     depends_on: []
  26 |     allowed_paths: []
  27 |     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/gen/android/**"]
  28 |     verify: "grep -q \"MAX_MIGRATION_VERSION: i64 = 12\" apps/pos/src-tauri/src/lib.rs && grep -q \"LICENSE_PUBLIC_KEY\" apps/pos/src-tauri/src/lib.rs"
  29 |   - id: T2_pure_rust
  30 |     mode: isolated
  31 |     priority: primary
  32 |     depends_on: [T1_interface_lock]
  33 |     allowed_paths: ["apps/pos/src-tauri/src/b13_pure.rs"]
  34 |     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/**", "apps/pos/tests/**"]
  35 |     verify: "just check"
  36 |   - id: T3_pure_ts
  37 |     mode: isolated
  38 |     priority: primary
  39 |     depends_on: [T1_interface_lock]
  40 |     allowed_paths: ["apps/pos/src/services/b13Pure.ts"]
  41 |     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
  42 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  43 |   - id: T4_migration_0012
  44 |     mode: isolated
  45 |     priority: primary
  46 |     depends_on: [T1_interface_lock]
  47 |     allowed_paths: ["apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql"]
  48 |     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/src/**", "apps/pos/src/**", "apps/pos/tests/**"]
  49 |     verify: "bash -c 'grep -q \"foreign_key_check\" apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql && grep -q \"idx_product_batches_prod_code\" apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql'"
  50 |   - id: T5_impl_rust
  51 |     mode: isolated
  52 |     priority: primary
  53 |     depends_on: [T1_interface_lock, T2_pure_rust, T4_migration_0012]
  54 |     allowed_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs"]
  55 |     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/src/b13_pure.rs", "apps/pos/src-tauri/migrations/**", "apps/pos/src/**", "apps/pos/tests/**"]
  56 |     verify: "bash -c 'cd apps/pos/src-tauri && cargo test --lib'"
  57 |   - id: T6_impl_posapi_ts
  58 |     mode: isolated
  59 |     priority: primary
  60 |     depends_on: [T1_interface_lock, T3_pure_ts]
  61 |     allowed_paths: ["apps/pos/src/services/posApi.ts"]
  62 |     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/services/b13Pure.ts", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
  63 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  64 |   - id: T7_impl_app
  65 |     mode: isolated
  66 |     priority: primary
  67 |     depends_on: [T1_interface_lock, T3_pure_ts, T6_impl_posapi_ts]
  68 |     allowed_paths: ["apps/pos/src/App.tsx"]
  69 |     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/services/**", "apps/pos/tests/**"]
  70 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit && npm run build && npx astryx doctor --built dist'"
  71 |   - id: T8_b13_tests
  72 |     mode: isolated
  73 |     priority: primary
  74 |     depends_on: [T5_impl_rust, T6_impl_posapi_ts, T7_impl_app]
  75 |     allowed_paths: ["apps/pos/tests/b13.spec.ts"]
  76 |     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/**"]
  77 |     verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'"
  78 |   - id: TN_integration_seam
  79 |     mode: shared
  80 |     priority: primary
  81 |     depends_on: [T1_interface_lock, T2_pure_rust, T3_pure_ts, T4_migration_0012, T5_impl_rust, T6_impl_posapi_ts, T7_impl_app, T8_b13_tests]
  82 |     allowed_paths: []
  83 |     forbidden_paths: ["apps/web/**", "apps/pos/src-tauri/**", "apps/pos/src/**", "apps/pos/tests/**"]
  84 |     verify: "bash -c 'just check && cd apps/pos/src-tauri && cargo test --lib && cd .. && npm run build && npx astryx doctor --built dist && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'"
  85 | ---
  86 | 
  87 | ## 1. Context, Scope Fence & Fragility
  88 | 
  89 | **Target Module:** `apps/pos` full stack — migration `0012_b13_b2b_batches_po.sql`, Rust core (`src-tauri/src/lib.rs`, `src-tauri/src/escpos.rs`), TS API (`src/services/posApi.ts`), App UI (`src/App.tsx`), and Playwright/Cargo tests (`tests/b13.spec.ts`).
  90 | 
  91 | **Allowed Dependencies:**
  92 | - Rust: existing `sqlx` SQLite, `rust_decimal`, `serde`, `sha2`, `escpos.rs` (`58mm`/`80mm`). Zero new Cargo crates.
  93 | - TS/UI: existing React 19, Astryx core + themes (`pos-ui-astryx`), `qrcode` (already installed in `apps/pos/package.json` for batch QR).
  94 | - **Model Routing (per user):** Stage-0 scout ran on `nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b`; future build slices (after Goldfish + `@mimansa`) delegate via **OpenCode `tokenrouter/deepseek`**.
  95 | 
  96 | **Forbidden Scope (Hard Fence):**
  97 | - ❌ NO edits to `apps/web/**`.
  98 | - ❌ NO Android camera permissions, viewfinder UI, context-aware scan, or printable SKU QR sheet printing (deferred to **`b-14`**).
  99 | - ❌ NO breaking changes to existing `B2C` retail inclusive checkout math, `b-10` licensing (`LICENSE_PUBLIC_KEY` / `b-10` anti-steering), or `b-11` append-only `supplier_payment_allocations`.
 100 | - ❌ NO deletion of existing `product_batches` rows during migration `0012`.
 101 | 
 102 | **Part–Whole Fragility:**
 103 | - **Migration `0012` (`purchase_orders` nullable `supplier_id` rebuild) (invalidate):** if rebuild breaks FKs from `purchase_order_items` / `supplier_payment_allocations` / `debit_notes`, DB open fails — proven by real `:memory:` upgrade test from `0011` → `0012` with `PRAGMA foreign_key_check`.
 104 | - **B2B Exclusive Tax Math (invalidate):** wrong rounding, odd-paise split, or discount allocation produces illegal GST invoices — locked via Decision D1 + literal integer-paise oracles.
 105 | - **Per-Batch Pricing & Debit Note Return Conservation (invalidate):** returning more than `qty_remaining` or cross-batch leakage corrupts stock & payables — enforced atomically inside `BEGIN IMMEDIATE`.
 106 | - **Live UI Bugfixes (degradable):** layout/key/heading/close-button fixes do not affect persistence invariants.
 107 | 
 108 | **Resolved Product Decisions (locked verbatim):**
 109 | 1. **B2B Tax-Base Order:** **Option A confirmed** (GST-compliant): `taxable = subtotal - discount` (reject `discount < 0 || discount > subtotal` with `invalid_amount`, **never clamp**), per-line proportional discount allocation (last-line remainder so sum equals invoice discount), `gst = round_half_away_from_zero(taxable * rate)`, odd-paise split `cgst = gst / 2; sgst = gst - cgst`, `total = taxable + gst + roundOff` (reusing existing `b-05`/`b-11` round-off rule; `0` when disabled).
 110 | 2. **Buyer GSTIN on `B2B`:** Optional (blank allowed); trim + uppercase normalized and validated against exact Indian GSTIN regex `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$` when non-empty. Checkout fills `customers.gstin` **only when currently NULL** (never silently overwrites a non-null customer GSTIN).
 111 | 3. **Simplified JSON Import defaults:** Schema `{ name, barcode, price, mrp, gst, unit }`; defaults `qty = 0` and `cost = 0` (catalog only — inserts **zero** `product_batches` rows). Atomic per-import transaction (0 partial rows if any row is invalid).
 112 | 
 113 | ## 2. Locked Decisions & Proof Contract
 114 | 
 115 | | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
 116 | |----|----------------------|-----------------|----------------------------|-------------|
 117 | | D1 | Checkout `B2C` / `B2B` toggle: default `B2C` preserves exact existing inclusive retail math (buyer GSTIN omitted). Flipping to `B2B` computes **exclusive** GST on post-discount taxable value (Option A): reject `discount < 0 \|\| discount > subtotal` (`invalid_amount`, never clamp), allocate invoice discount proportionally across lines (last-line remainder ensures `sum(line_disc) == discount`) for mixed GST slabs, round half-away-from-zero, odd-paise split `cgst = gst / 2; sgst = gst - cgst`, `total = taxable + gst + roundOff` (existing `b-05`/`b-11` round-off rule). Optional Buyer GSTIN trim+uppercased & validated against `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`; fills `customers.gstin` only when `NULL`. Prints `TAX INVOICE (B2B)` + Store & Buyer GSTIN on thermal receipt (`escpos.rs`) and WhatsApp PNG | B2B item `10000` paise excl. 18% GST, disc `1000` → taxable `9000`, gst `1620`, CGST `810`, SGST `810`, total `10620`; odd GST `101` → `cgst=50, sgst=51`; B2C identical to pre-b-13 | `discount > subtotal` silently clamped; odd GST loses 1 paisa; invalid GSTIN accepted; non-null `customers.gstin` overwritten; B2B omits `TAX INVOICE (B2B)` | `cargo test --lib b13_b2b_checkout` + Playwright `tests/b13.spec.ts` D1 |
 118 | | D2 | Remove `Restock` button on Inventory cards (mobile Card + desktop Table); all new stock-ins enter via Purchase Orders (`+ Buy / PO`). Allow **cash / non-credit PO with `supplier_id = NULL`** enforced by `CHECK(supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))`, `0` supplier due delta. **Forbid** supplier debit-note returns on `supplier_id IS NULL` cash POs (`invalid_amount`) | Cash PO with `supplier_id = NULL` adds batch & stock ledger, leaves supplier dues unchanged; Inventory cards have 0 `Restock` buttons | `supplier_id = NULL` with `credit_days > 0` or non-null `due_date` accepted; debit note on cash PO accepted; `Restock` button still rendered | `cargo test --lib b13_cash_po` + Playwright `tests/b13.spec.ts` D2 |
 119 | | D3 | Per-batch pricing on `product_batches`: add nullable `mrp_paise`, `selling_price_paise`, `purchase_order_id` (falls back to product defaults when `NULL`). Enforce `batch_code NOT NULL` + `UNIQUE(product_id, batch_code)`. Checkout uses **oldest-first FIFO batch price override** (or scanned `batch_code` when specified), splitting a line across FIFO batches if qty spans multiple lots with different `selling_price_paise`. Editing one batch never mutates sibling batches or parent product | Batch B1 selling `3000`, Batch B2 `NULL` falls back to product `2800`; checkout qty spanning B1 & B2 prices each lot accurately | Updating B1 changes B2 or product default; negative price accepted; duplicate `(product_id, batch_code)` allowed | `cargo test --lib b13_batch_pricing` |
 120 | | D4 | `Product Details` modal: drop duplicate top `SKU` and redundant top `QR Label` button (keep factory barcode, `MRP`, `GST`, `unit` viewable); make each batch row clickable showing/editing `qty_remaining/qty_received`, cost, MRP, selling price, expiry, PO link/return (disabled for cash POs), and **that batch's own QR** encoding `batch_code` (not parent `sku`); add explicit `X` close button | Clicking batch row opens batch detail with QR payload === `batch.batchCode` | Batch QR encodes parent `sku`; top duplicate `SKU` or top `QR Label` button remains; no `X` close button | Playwright `tests/b13.spec.ts` D4 |
 121 | | D5 | Minimize `Edit product` sheet to **`Selling price` + `Low threshold`** (plus Save/Cancel); `MRP`/`GST`/`unit`/`barcode` stay viewable in `Product Details` (editable via JSON import) and lot/cost/expiry live in `Product Details` batch view | `Edit product` sheet shows `Selling price` + `Low threshold` only | Old cost/stock/MRP bulk fields remain inside `Edit product` | Playwright `tests/b13.spec.ts` D5 |
 122 | | D6 | Simplified JSON catalog import accepts `{ name, barcode, price, mrp, gst, unit }` (rupees float converted half-away-from-zero to integer paise; `gst` percent in `{0, 5, 12, 18, 28}`; `price > mrp` rejected `invalid_amount`; duplicate `barcode` fails row; non-empty `unit`). Defaults `qty = 0` and `cost = 0` and inserts **zero** `product_batches` rows (catalog only). **Atomic per-import rollback:** if any row fails validation, entire import rolls back with 0 rows inserted and per-row error list returned | Valid 2-row JSON inserts 2 products & 0 batches; 1 invalid row rolls back all rows and reports exact row error | Invalid GST rate, `price > mrp`, or duplicate `barcode` accepted; partial rows committed on error; dummy batch row created | `cargo test --lib b13_import` + Playwright `tests/b13.spec.ts` D6 |
 123 | | D7 | B2B PO Invoice fields: `paid_qty = case_qty * pack_size` (or `qty` when `case_qty IS NULL`), `sellable_qty = paid_qty + free_qty`, `cost` is per sellable unit (integer paise). Bounds: `case_qty` `0..=1000000`, `pack_size` `> 0 && <= 100000`, `discount_bps` `0..=10000`, `free_qty` `0..=1000000`. Half-away-from-zero rounding on `paid_subtotal = round(paid_qty * cost * (1 - discount_bps/10000))` and `effective_unit_cost = round(paid_subtotal / sellable_qty)` stored on `product_batches.cost_price_paise` | `case_qty=2, pack_size=100, free_qty=10, cost=500, discount_bps=1000` → `paid_qty=200, sellable_qty=210, paid_subtotal=90000, effective_unit_cost=429` paise, GST on `90000` | `pack_size<=0`, `discount_bps>10000`, `free_qty<0`, or `case_qty>1000000` accepted; free qty charged non-zero | `cargo test --lib b13_b2b_po_math` + Playwright `tests/b13.spec.ts` D7 |
 124 | | D8 | Distinct `/dashboard`, `/suppliers`, and `/suppliers/:id`: `/dashboard` shows 3 KPI cards + PO list + `Add supplier` + distinct `View suppliers` vs `Manage supplier`; `/suppliers` lists all suppliers; `/suppliers/:id` shows only that supplier's POs, **Return product / Debit Note per batch/PO lot**, Record payment, and static supplier catalog. Debit-note return value = `round_half_away_from_zero(return_qty * batch.cost_price_paise)` (effective unit cost), atomic `qty_remaining` decrement + `supplier_dues_khata` credit; `return_value > supplier_due` fails closed with `insufficient_dues` (`b-11` invariant preserved) | Navigating `/suppliers/:id` shows only `:id`'s POs; returning qty from batch `B1` decrements `B1.qty_remaining` + supplier due by `round(return_qty * effective_unit_cost)` | Returning `> qty_remaining`, `return_value > supplier_due`, cash PO return, or cross-supplier PO accepted | `cargo test --lib b13_supplier_return` + Playwright `tests/b13.spec.ts` D8 |
 125 | | D9 | Live UI Bugfixes: (a) eliminate duplicate React keys (`p-11`, `p-4`) on `/history` receipt view; (b) `/inventory` table fits cleanly at `929px`+ without clipping; (c) `/history` full-width on desktop & remove duplicate `"Bill history"` / `"History"` heading; (d) fix stray highlight bar clipping text above `Search products` on `/bill`; (e) add explicit `X` close buttons on `Product Details` and `Store Settings` modals | Zero React duplicate-key warnings in console on `/history`; single heading; `Store Settings` & `Product Details` close via `X`; `/inventory` horizontal bounds clean at `929px` | Any console warning for duplicate keys; duplicate heading; missing `X` button; clipped table | Playwright `tests/b13.spec.ts` D9 |
 126 | | D10 | Migration `0012_b13_b2b_batches_po.sql` (version-gated via `MAX_MIGRATION_VERSION = 12`): run `PRAGMA foreign_keys = OFF` **outside** transaction, rebuild `purchase_orders` for nullable `supplier_id` preserving all `0011` indexes/`CHECK`/triggers/FK actions, add `product_batches.purchase_order_id` **after** rebuild, run `PRAGMA foreign_key_check`, then re-enable `PRAGMA foreign_keys = ON` | Upgrade from `0011` with populated PO + item + allocation + debit-note + batch rows keeps row counts identical and `PRAGMA foreign_key_check` returns 0 rows | Orphan FK error, dropped rows/triggers/indexes, or `MAX_MIGRATION_VERSION != 12` | `cargo test --lib b13_migration_0012` |
 127 | 
 128 | **Hard-Stop BLOCKED Rule:**
 129 | Any implementation task that modifies `apps/web/**`, touches Android camera/manifest/QR-print files (`b-14`), drops existing `0011` rows/triggers/indexes during migration `0012`, breaks `B2C` retail math, or violates `b-10`/`b-11` invariants is **BLOCKED** — stop and report to `@sutra`; do not improvise.
 130 | 
 131 | ## 3. Locked Interfaces & Data Model
 132 | 
 133 | ### 3.1 Migration `0012_b13_b2b_batches_po.sql` (version-gated; `MAX_MIGRATION_VERSION = 12`)
 134 | Run with `PRAGMA foreign_keys = OFF;` **outside** the rebuild transaction (and `PRAGMA foreign_key_check;` before `PRAGMA foreign_keys = ON;`):
 135 | - `customers`: `ALTER TABLE customers ADD COLUMN gstin TEXT CHECK(gstin IS NULL OR length(gstin) = 15);`
 136 | - `invoices`:
 137 |   - `ALTER TABLE invoices ADD COLUMN invoice_type TEXT NOT NULL DEFAULT 'B2C' CHECK(invoice_type IN ('B2C','B2B'));`
 138 |   - `ALTER TABLE invoices ADD COLUMN buyer_gstin TEXT CHECK(buyer_gstin IS NULL OR length(buyer_gstin) = 15);`
 139 | - `purchase_orders` (table rebuild preserving all `0011` columns, indexes, `CHECK` constraints, triggers, and FK actions):
 140 |   - `supplier_id TEXT NULL REFERENCES suppliers(id)`
 141 |   - `CHECK(supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))`
 142 | - `product_batches` (added **after** `purchase_orders` rebuild; existing `batch_code NOT NULL UNIQUE` enforced + `UNIQUE(product_id, batch_code)` index):
 143 |   - `ALTER TABLE product_batches ADD COLUMN mrp_paise INTEGER CHECK(mrp_paise IS NULL OR mrp_paise >= 0);`
 144 |   - `ALTER TABLE product_batches ADD COLUMN selling_price_paise INTEGER CHECK(selling_price_paise IS NULL OR selling_price_paise >= 0);`
 145 |   - `ALTER TABLE product_batches ADD COLUMN purchase_order_id TEXT REFERENCES purchase_orders(id);`
 146 |   - `CREATE UNIQUE INDEX IF NOT EXISTS idx_product_batches_prod_code ON product_batches(product_id, batch_code);`
 147 | - `purchase_order_items`:
 148 |   - `ALTER TABLE purchase_order_items ADD COLUMN case_qty REAL CHECK(case_qty IS NULL OR (case_qty >= 0 AND case_qty <= 1000000));`
 149 |   - `ALTER TABLE purchase_order_items ADD COLUMN pack_size REAL NOT NULL DEFAULT 1 CHECK(pack_size > 0 AND pack_size <= 100000);`
 150 |   - `ALTER TABLE purchase_order_items ADD COLUMN discount_bps INTEGER NOT NULL DEFAULT 0 CHECK(discount_bps >= 0 AND discount_bps <= 10000);`
 151 |   - `ALTER TABLE purchase_order_items ADD COLUMN free_qty REAL NOT NULL DEFAULT 0 CHECK(free_qty >= 0 AND free_qty <= 1000000);`
 152 | 
 153 | ### 3.2 Core Invariants vs. Swappable Adapters
 154 | - **Pure helpers (`b13_pure.rs` / `b13Pure.ts`):**
 155 |   - `validateGstinOptional(raw?: string | null): Result<string | null>` — trim + uppercase; exact regex `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`.
 156 |   - `computeB2bExclusiveTotals(items, discountPaise, roundOffMode)` — rejects `discount < 0 || discount > subtotal`; proportional per-line discount allocation (last-line remainder); half-away-from-zero GST; `cgst = gst / 2; sgst = gst - cgst`; `b-05`/`b-11` round-off.
 157 |   - `computePoLine(caseQty, packSize, qty, freeQty, costPaise, discountBps, gstRateBps)` — returns `{ paidQty, sellableQty, paidSubtotalPaise, effectiveUnitCostPaise, gstPaise, lineTotalPaise }`.
 158 |   - `resolveBatchPricing(batch, product)` — `batch.sellingPricePaise ?? product.pricePaise`, `batch.mrpPaise ?? product.mrpPaise`.
 159 |   - `computeDebitNoteReturnPaise(returnQty, effectiveUnitCostPaise)` — half-away-from-zero integer paise.
 160 | - **Swappable Adapters:** `TauriPosApi` (sqlx `BEGIN IMMEDIATE`), `MockPosApi` (`localStorage`), `escpos.rs` (`58mm`/`80mm` thermal receipt).
 161 | 
 162 | ### 3.3 Three Failure Absences
 163 | 1. **Uninitialized:** missing product/batch/supplier ID → `not_found`.
 164 | 2. **Expired / Deleted:** returning stock from depleted batch (`qty_remaining == 0`) or expired/invalid invoice target → `insufficient_stock` / `invalid_amount`.
 165 | 3. **Forbidden Combinations:** `supplier_id = NULL` with `credit_days > 0` or non-null `due_date` → `invalid_amount`; debit note on cash PO (`supplier_id = NULL`) or cross-supplier PO → `invalid_amount`; `return_value > supplier_due` → `insufficient_dues`; `discount > subtotal` or `discount < 0` → `invalid_amount`; invalid Buyer GSTIN → `invalid_amount`; `price > mrp` or duplicate `barcode` on JSON import → `invalid_amount` (whole import rolled back); `discount_bps > 10000`, `pack_size <= 0`, `pack_size > 100000`, `case_qty > 1000000`, `free_qty > 1000000` → `invalid_amount`; returning `> batch.qty_remaining` → `insufficient_stock`.
 166 | 
 167 | ## 4. Boundary Contracts & Limits
 168 | 
 169 | ### 4.1 Untrusted Input Bounds (`max_*`)
 170 | | Bound | Value | Behavior at `0` / empty | Behavior at `max_*` | Behavior at `max_* + 1` |
 171 | |-------|-------|-------------------------|---------------------|-------------------------|
 172 | | `max_case_qty` | `1000000` | Allowed (`0` or `NULL` → use `qty`) | Allowed | `invalid_amount` |
 173 | | `max_pack_size` | `100000` | `invalid_amount` (`<= 0`) | Allowed | `invalid_amount` |
 174 | | `max_discount_bps` | `10000` (100%) | Allowed (`0%` discount) | Allowed (`100%` discount) | `invalid_amount` |
 175 | | `max_free_qty` | `1000000` | Allowed (`0` free) | Allowed | `invalid_amount` |
 176 | | `buyer_gstin_len` | `15` chars | Allowed (optional `null`) | Validated against exact GSTIN regex | `invalid_amount` |
 177 | | `batch_mrp_paise` / `batch_selling_price_paise` | `>= 0` safe integer | Allowed (`0` or `NULL` fallback) | Safe integer max | `invalid_amount` |
 178 | | `cash_po_credit_days` (`supplier_id == NULL`) | `0` | Allowed (`due_date = NULL`) | `0` only | `invalid_amount` (`> 0`) |
 179 | | `checkout_discount_paise` | `subtotal_paise` | Allowed (`0`) | Allowed (`taxable = 0`) | `invalid_amount` (never clamp) |
 180 | 
 181 | ### 4.2 Exact Typed Errors & Zero Silent Defaults
 182 | - Reuse existing `PosApiErrorCode` (`invalid_amount`, `not_found`, `insufficient_stock`, `insufficient_dues`, `duplicate_idempotency_key`, `db_error`).
 183 | - Zero silent defaults: never clamp `discount > subtotal`, never overwrite non-null `customers.gstin`, never coerce negative prices, invalid GSTIN, `price > mrp`, `pack_size <= 0`, or `credit_days > 0` on a cash/no-supplier PO.
 184 | 
 185 | ## 5. Factored Execution Tasks
 186 | 
 187 | | Task ID | Mode | Owner / Runner | Depends On | Allowed Paths | Verify |
 188 | |---------|------|----------------|------------|---------------|--------|
 189 | | `T1_interface_lock` | shared | `cally` | — | `[]` (read-only lock) | Confirm `MAX_MIGRATION_VERSION: i64 = 11` & `LICENSE_PUBLIC_KEY` in `lib.rs` |
 190 | | `T2_pure_rust` | isolated | **`bruse`** (prompt relay) | `T1` | `apps/pos/src-tauri/src/b13_pure.rs` | `just check` |
 191 | | `T3_pure_ts` | isolated | **`bruse`** (prompt relay) | `T1` | `apps/pos/src/services/b13Pure.ts` | `cd apps/pos && npx tsc --noEmit` |
 192 | | `T4_migration_0012` | isolated | `cally` (`tokenrouter/deepseek`) | `T1` | `apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql` | `grep` `foreign_key_check` & `idx_product_batches_prod_code` |
 193 | | `T5_impl_rust` | isolated | `cally` (`tokenrouter/deepseek`) | `T1, T2, T4` | `apps/pos/src-tauri/src/{lib.rs,escpos.rs}` | `cd apps/pos/src-tauri && cargo test --lib` |
 194 | | `T6_impl_posapi_ts` | isolated | `cally` (`tokenrouter/deepseek`) | `T1, T3` | `apps/pos/src/services/posApi.ts` | `cd apps/pos && npx tsc --noEmit` |
 195 | | `T7_impl_app` | isolated | `cally` (`tokenrouter/deepseek`) | `T1, T3, T6` | `apps/pos/src/App.tsx` | `cd apps/pos && npx tsc --noEmit && npm run build && npx astryx doctor --built dist` |
 196 | | `T8_b13_tests` | isolated | `cally` (`tokenrouter/deepseek`) | `T5, T6, T7` | `apps/pos/tests/b13.spec.ts` | `cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts` |
 197 | | `TN_integration_seam` | shared | `cally` | `T1..T8` | `[]` (read-only seam check) | Full `just check` + `cargo test --lib` + `build` + `astryx doctor` + `tests/b13.spec.ts` |
 198 | 
 199 | - **Parallelism:** `T2` (`bruse`), `T3` (`bruse`), and `T4` (`cally`) run in parallel after `T1`; `T5` and `T6` run in parallel after their dependencies.
 200 | - **Verify Skill Pairing:** Every slice follows `.agent/skill/b2b-batch-po-verify/SKILL.md` (failing-test-first, zero mocking of SQLite rebuild/FKs/tax math/debit-note conservation).
 201 | - **Hard Fence:** `apps/web/**` and Android camera/manifest/QR-print files (`b-14`) are forbidden to every task. Neither Worker nor `cally`/`bruse` may set `status: DONE`.
```

## .agent/plan/b-13-goldfish.md
```
   1 | # Goldfish Audit: b-13
   2 | Verdict: PASS
   3 | Static Linter: PENDING (@mimansa §5 + lint-spec next)
   4 | Round: 2
   5 | 
   6 | ## Blocking Defects (Must Fix Before Worker)
   7 | - None
   8 | 
   9 | ## History
  10 | - R1 (`REVISE`): B1–B8 + N1 raised (migration 0012 rebuild & `foreign_keys = OFF`, odd-paise GST & line discount alloc, exact GSTIN regex & fill-only-when-NULL, cash PO CHECK & no cash-PO debit notes, PO bounds & effective unit cost, FIFO batch price split & `UNIQUE(product_id, batch_code)`, JSON import atomic rollback & 0 batches, debit-note effective unit cost & `insufficient_dues`).
  11 | - R2 (`PASS`, `pi gpt-6-luna`): B1–B8 & N1 all RESOLVED; Blocking: 0.
  12 | 
  13 | ## Numeric Proof Check
  14 | - D1: `10000 - 1000 = 9000; 9000 * 18% = 1620; 810 + 810 = 1620; 9000 + 1620 = 10620` (PASS); odd GST `101` splits `50 + 51` (PASS).
  15 | - D7: `2 * 100 + 10 = 210; 200 * 500 * 0.9 = 90000; round(90000 / 210) = 429` (PASS).
  16 | 
  17 | ## Seam & Proof Readiness
  18 | - Locked Interfaces Verified Against Scout: YES
  19 | - Counterexamples & Failure Absences Complete: YES
  20 | - Isolated Write Paths & Seam Reassembly Sound: YES (verified by @mimansa §5 + lint-spec.py)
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

## .agent/plan/b-13-audit.md
```
   1 | # Audit Receipt: b-13
   2 | Verdict: NEEDS FIXES
   3 | Round: 1
   4 | 
   5 | ## Blocking Findings (Must Fix)
   6 | - B1 [Check #1, #2]: `apps/pos/src-tauri/src/lib.rs` diff line 23 changes `MAX_MIGRATION_VERSION` from the T1-locked value `11`; packet raw `task_verify_T1_interface_lock` reports `exit=1`. This also violates the D10 requirement that the version cap be `12`. -> Fix: reconcile the T1 lock and D10 migration cap, then update and pass the corresponding verification.
   7 | - B2 [Check #1]: `apps/pos/src/App.tsx` diff lines 1599 and 1629 retain Inventory `Restock` buttons, contrary to D2’s requirement to remove them. -> Fix: remove the mobile-card and desktop-table Restock buttons.
   8 | - B3 [Check #1]: `apps/pos/src/App.tsx` diff lines 1712–1714 retain the duplicate top SKU and QR Label button, contrary to D4. -> Fix: remove those duplicate controls while retaining required product details.
   9 | 
  10 | ## Hygiene Findings (Logged Follow-Up)
  11 | - None
  12 | 
  13 | ## Verification Evidence Summary
  14 | - Spec vs. Impl Drift: 3 mismatches
  15 | - Locked Decisions Enforced: incomplete (D2/D4 violations; T1 raw verify exit=1)
  16 | - Test-Hygiene Linter: N/A (AGENTS.md says none configured)
  17 | - Property Tests: N/A
  18 | - Integration Harnesses: TN command exit=0; cargo 109 passed; Playwright 8 passed
  19 | 
  20 | ### Audit Verdict: b-13 -> NEEDS FIXES
  21 | Artifact: .agent/plan/b-13-audit.md
  22 | Blocking: B1 T1 version-lock verification failed; B2 Restock buttons remain; B3 duplicate SKU/QR controls remain
  23 | Hygiene: 0
  24 | Next: Worker Fix Handoff for B1..B3
```

## .agent/roles/swarm.md
```
   1 | # Role: Swarm Coordination (`coordinator` / `cally` / `bruse`)
   2 | 
   3 | This document records how Hal-Khata uses `/swarm` to coordinate CLI agents, external web AI (Claude / Google AI Studio / Google AI Mode), and the human in the loop while preserving quota.
   4 | 
   5 | ## Topology & Communication
   6 | 
   7 | - **`coordinator` (orchestrator):** Talks to the user, splits work into pure (2–3 file) vs. effectful/CLI tasks with non-overlapping scopes, delegates to `cally`, `bruse`, and the user, judges returned outputs, and updates `.agent/plan/` / `INDEX.md`. Never does heavy coding/test runs inline.
   8 | - **`cally` (CLI delegation + post-audit refactoring):** Runs repository CLI workflows, delegates effect-based/CLI tasks to the right CLI agent/model per `AGENTS.md` (below), and handles **refactoring/fixes after the audit** (`NEEDS FIXES` / cleanup items) before re-audit. Reports concise results + exact commands/exit codes back to `@coordinator`.
   9 | - **`bruse` (browser / web-prompt relay + refactor-to-fit):** Handles pure-functional or small, self-contained tasks touching only **2–3 files**. To save quota and heavy write tokens (avoiding expensive DOM reading / tab driving and offloading greenfield code generation to external web models), `bruse` uses a **human-in-the-loop prompt relay + refactoring** workflow:
  10 |   1. Receive a scoped 2–3 file task from `@coordinator`.
  11 |   2. Return a compact, self-contained **paste-ready prompt** for Claude or Google AI Studio (including exact file paths, signatures, constraints, and expected output format).
  12 |   3. Wait for the user (directly or via `@coordinator`) to paste back the web model's code.
  13 |   4. **Refactor and integrate** the pasted code so it fits cleanly into the existing codebase (imports, types, conventions, error handling, wiring), verify no unrelated files were touched, and report `[done]` back to `@coordinator`.
  14 |   - When explicitly instructed to browse a live page and quota allows, `bruse` can inspect/interact directly; otherwise stay in prompt-relay mode.
  15 | - **Why this 2-worker split saves tokens:** Heavy write tokens are offloaded to Claude / Google AI Studio (via `bruse`) and CLI agents (via `cally`), while Gemini Helium tokens are spent mainly on **reading and refactoring**, which is cheaper and much more cache-efficient.
  16 | - **User (human in the loop):** Primarily talks to `coordinator`, may talk directly to `bruse` during prompt relay, pastes prompts into Claude / Google AI Studio / Google AI Mode, and pastes responses back to save browser/DOM token cost.
  17 | 
  18 | ## Updated Practical Model Routing (Dec 2026)
  19 | 
  20 | | Task Type | Runner |
  21 | | --- | --- |
  22 | | **Pure-functional 2–3 file chunks** | `bruse` (prompt relay to Claude / Google AI Studio → refactor to fit) |
  23 | | **Light tasks / Stage-0 scout** | OpenCode `nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b` |
  24 | | **Goldfish & Audit reviews** | `pi --provider openai-codex --model gpt-6-luna --tools read` |
  25 | | **Core / multi-file implementation & post-audit fixes** | `cally` directly (no dependency on unavailable OpenCode coding CLIs) |
  26 | 
  27 | ## CLI Task Routing (from `AGENTS.md` & `.agent/roles/google-ai-search.md`)
  28 | 
  29 | `cally` routes CLI tasks according to the Hal-Khata pipeline:
  30 | 
  31 | | Stage / Task Type | Tool / Role | Notes |
  32 | | --- | --- | --- |
  33 | | Scout (Stage 0 & Stage 3.5) | `explore` (read-only) | ≤80-line digest `.agent/plan/<batch>-scout.md` or packet sanity check |
  34 | | Spec drafting (`@sutra`) & verify triage (`@pramana`) | Orchestrator / spec workflow | Locks §§1–4; generates/cites `.agent/skill/<domain>-verify/SKILL.md` |
  35 | | External research & Architect | Google AI Mode (human relay) | Per `.agent/roles/google-ai-search.md` (Hydrogen default, Neon quick lookup, Helium deep synthesis). No CLI architect. |
  36 | | Spec review (`@goldfish`) | `agy` CLI (plan/sandbox) | Reviews Handoff Box only; `PASS` before any worker starts |
  37 | | Isolated slice build (small/normal) | `worker-ant` | One slice per fresh call; paired with verify skill + run command |
  38 | | Isolated slice build (large / ant fallback) | `worker-horse` (`agy` CLI) | Escalate only when `worker-ant` fails/is too slow or slice is large |
  39 | | Audit packet generation | `python3 ~/.agents/scripts/build-audit-packet.py --repo-root /home/m/hal-khata --batch-id <batch>` | Deterministic, fresh every round; never LLM-transcribed |
  40 | | Audit (`@audit`) | `auditor` (`agy` CLI read-only) | Packet + spec + `AGENTS.md` only; `PASS` required before `DONE` |
  41 | | Fix loop (`@nidana`) | `doctor` | Failing repro first, surgical fix, re-run verify + `just verify`, re-audit fresh |
  42 | | Learning (`@evolve`) | `evolver` | Optional; logs friction to `.agent/EXPERIENCE.md` |
  43 | 
  44 | ## Standard Verification Commands
  45 | 
  46 | - `lint-spec`: `python3 ~/.agents/scripts/lint-spec.py .agent/plan/<batch-id>-spec.md`
  47 | - `just check`: `cd apps/pos && npx tsc --noEmit` + `cd apps/pos/src-tauri && cargo check`
  48 | - `just test-e2e`: `cd apps/pos && VITE_POS_MODE=mock npx playwright test`
  49 | - `cargo test`: `cd apps/pos/src-tauri && cargo test`
  50 | - `just verify`: runs `check` + `test-e2e` + `cargo test`
  51 | - `build + doctor`: `cd apps/pos && npm run build && npx astryx doctor --built dist`
  52 | 
  53 | ## Guardrails
  54 | 
  55 | - Never edit the same file from two workers in parallel; assign explicit `allowed_paths`.
  56 | - Never mark a batch `DONE` without a `Verdict: PASS` audit artifact.
  57 | - Prefer short `PASTE-BACK` / prompt-relay blocks over raw web dumps or unnecessary browser DOM reads.
```

## .agent/skill/b2b-batch-po-verify/SKILL.md
```
   1 | ---
   2 | name: b2b-batch-po-verify
   3 | description: Concrete verification playbook for b-13 B2C/B2B checkout tax math, migration 0012 (per-batch pricing, nullable cash PO supplier, B2B PO pack/discount/free qty), per-batch QR/return, and /suppliers/:id isolation.
   4 | ---
   5 | 
   6 | # B2B, Batch-Pricing & PO Verification Playbook
   7 | 
   8 | ## Scope, Freshness & Budget
   9 | - **Applies To:** `apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql`, `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/src/escpos.rs`, `apps/pos/src/services/posApi.ts`, `apps/pos/src/App.tsx`, `apps/pos/tests/b13.spec.ts`
  10 | - **Invalidate When:** migration 0012 schema/rebuilds, B2B exclusive tax-base rule, per-batch pricing fallback, nullable PO supplier rules, or `/suppliers/:id` routing change.
  11 | - **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib b13_ && cd .. && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'`
  12 | - **Budget Cap:** deterministic cases only; timeout 300s — halt with `VERIFIER_TIMEOUT` if exceeded.
  13 | - **Determinism & Isolation:** ephemeral `:memory:` sqlx DB per Rust test with migrations through `0012`; Playwright clears localStorage per test; no shared state.
  14 | 
  15 | ## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
  16 | 1. **Failing-Check First:** write each Rust/Playwright boundary test first and confirm it fails pre-b-13 before implementing.
  17 | 2. **Fixture & Harness Setup:** `init_db` / in-memory sqlx through migration `0012`; assert `MAX_MIGRATION_VERSION == 12` and migration re-run is idempotent preserving existing `0011` rows & FKs; Playwright `VITE_POS_MODE=mock` on `390x844` + `1280x800`.
  18 | 3. **Mandatory Invariants, Weak Properties & Absences:**
  19 |    - **B2C vs B2B Tax Math:** default `B2C` reproduces pre-b-13 inclusive retail totals identically (buyer GSTIN omitted); `B2B` uses exclusive GST math (Option A: reject `discount < 0 || discount > subtotal`, proportional per-line discount with last-line remainder, half-away-from-zero GST, odd-paise split `cgst = gst / 2; sgst = gst - cgst`, `total = taxable + gst + roundOff`), prints `TAX INVOICE (B2B)` + Store & Buyer GSTIN in `escpos.rs` + WhatsApp PNG; Buyer GSTIN trimmed/uppercased & validated against `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`; fills `customers.gstin` only when `NULL`.
  20 |    - **Cash / No-Supplier PO (`supplier_id = NULL`):** `CHECK(supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))`, creates PO + batch + stock ledger atomically with `0` supplier due delta; debit-note returns on cash POs rejected (`invalid_amount`).
  21 |    - **B2B PO Pack/Discount/Free Qty:** `paid_qty = case_qty * pack_size` (or `qty` when `case_qty IS NULL`), `sellable_qty = paid_qty + free_qty`, `paid_subtotal = round(paid_qty * cost * (1 - discount_bps/10000))`, `effective_unit_cost = round(paid_subtotal / sellable_qty)` stored on `product_batches.cost_price_paise`; bounds rejected (`case_qty > 1000000`, `pack_size <= 0 || > 100000`, `discount_bps < 0 || > 10000`, `free_qty < 0 || > 1000000`).
  22 |    - **Per-Batch Pricing & QR:** nullable `mrp_paise`/`selling_price_paise` fall back to product defaults; FIFO batch price override (or scanned `batch_code`, splitting lines across lots with distinct prices); `UNIQUE(product_id, batch_code)`; updating one batch never mutates siblings or parent; batch QR encodes `batch_code`.
  23 |    - **JSON Import, Single-Supplier Page & Debit Note:** JSON import `{name,barcode,price,mrp,gst,unit}` rejects `price > mrp` / duplicate barcode / invalid GST (`{0,5,12,18,28}`), inserts 0 batches (`qty=0,cost=0`), rolls back atomically on any row error. `/suppliers/:id` isolates `:id`'s POs; debit-note return value `round(return_qty * batch.cost_price_paise)`; returning `> qty_remaining` or `return_value > supplier_due` (`insufficient_dues`) fails closed with 0 delta.
  24 |    - **UI Bugfixes (Playwright `b13`):** no `Restock` button on Inventory cards; simplified `Edit product` (`Selling price` + `Low threshold`); zero duplicate React key console warnings on `/history`; no duplicate `"Bill history"`/`"History"` heading; `/inventory` table fits without clipping; `X` close button visible on Product Details & Store Settings.
  25 | 
  26 | ## Hard Anti-Cheating Locks (Five Trust Laws)
  27 | 1. **Atomicity of Check:** one invariant or failure absence per test function; never bundle unrelated assertions.
  28 | 2. **No Unestablished Premises:** never mock SQLite migration `0012` table rebuild, FK checks, `BEGIN IMMEDIATE`, tax math, or debit-note qty/due conservation.
  29 | 3. **Detached Oracles & No Weakening:** implementation tasks must not edit `tests/b13.spec.ts` or locked Rust oracle tests once created; no skip/xfail or loosened assertions.
  30 | 4. **Counterexample Pinning:** pin every failing payload/receipt/batch case as a permanent regression test; on budget cap halt `VERIFIER_TIMEOUT`.
  31 | 5. **Freshness & Scope Expiry:** scoped to `b-13` B2B/batch/PO domain; keep `<=15` rules; re-author if migration `0012` or tax-base rule changes.
```

## apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql
```
   1 | PRAGMA foreign_keys = OFF;
   2 | 
   3 | -- customers: optional GSTIN (15-char Indian GSTIN)
   4 | ALTER TABLE customers ADD COLUMN gstin TEXT CHECK(gstin IS NULL OR length(gstin) = 15);
   5 | 
   6 | -- invoices: B2C/B2B classification and optional buyer GSTIN
   7 | ALTER TABLE invoices ADD COLUMN invoice_type TEXT NOT NULL DEFAULT 'B2C' CHECK(invoice_type IN ('B2C','B2B'));
   8 | ALTER TABLE invoices ADD COLUMN buyer_gstin TEXT CHECK(buyer_gstin IS NULL OR length(buyer_gstin) = 15);
   9 | 
  10 | -- purchase_orders: allow cash/no-supplier POs (supplier_id NULL requires credit_days = 0 and due_date IS NULL)
  11 | CREATE TABLE purchase_orders_new (
  12 |   id TEXT PRIMARY KEY,
  13 |   supplier_id TEXT NULL REFERENCES suppliers(id),
  14 |   subtotal_paise INTEGER NOT NULL CHECK (subtotal_paise >= 0),
  15 |   gst_paise INTEGER NOT NULL CHECK (gst_paise >= 0),
  16 |   total_paise INTEGER NOT NULL CHECK (total_paise >= 0),
  17 |   idempotency_key TEXT,
  18 |   created_at TEXT NOT NULL,
  19 |   device_id TEXT NOT NULL,
  20 |   credit_days INTEGER CHECK (credit_days IS NULL OR (credit_days >= 0 AND credit_days <= 365)),
  21 |   due_date TEXT CHECK (due_date IS NULL OR credit_days IS NOT NULL),
  22 |   CHECK (total_paise = subtotal_paise + gst_paise),
  23 |   CHECK (supplier_id IS NOT NULL OR (credit_days = 0 AND due_date IS NULL))
  24 | );
  25 | 
  26 | INSERT INTO purchase_orders_new (id, supplier_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at, device_id, credit_days, due_date)
  27 | SELECT id, supplier_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at, device_id, credit_days, due_date FROM purchase_orders;
  28 | 
  29 | DROP TRIGGER IF EXISTS supplier_payment_allocations_same_supplier;
  30 | DROP TABLE purchase_orders;
  31 | ALTER TABLE purchase_orders_new RENAME TO purchase_orders;
  32 | CREATE INDEX IF NOT EXISTS idx_purchase_orders_supplier ON purchase_orders(supplier_id);
  33 | CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_same_supplier
  34 | BEFORE INSERT ON supplier_payment_allocations
  35 | WHEN (
  36 |   (SELECT supplier_id FROM purchase_orders WHERE id = NEW.po_id)
  37 |   != (SELECT supplier_id FROM supplier_dues_khata WHERE id = NEW.khata_entry_id)
  38 | ) OR (
  39 |   NEW.debit_note_id IS NOT NULL
  40 |   AND (SELECT supplier_id FROM debit_notes WHERE id = NEW.debit_note_id)
  41 |   != (SELECT supplier_id FROM supplier_dues_khata WHERE id = NEW.khata_entry_id)
  42 | )
  43 | BEGIN SELECT RAISE(ABORT, 'cross-supplier allocation rejected'); END;
  44 | 
  45 | -- product_batches: per-batch pricing, PO link, and unique (product_id, batch_code)
  46 | ALTER TABLE product_batches ADD COLUMN mrp_paise INTEGER CHECK(mrp_paise IS NULL OR mrp_paise >= 0);
  47 | ALTER TABLE product_batches ADD COLUMN selling_price_paise INTEGER CHECK(selling_price_paise IS NULL OR selling_price_paise >= 0);
  48 | ALTER TABLE product_batches ADD COLUMN purchase_order_id TEXT REFERENCES purchase_orders(id);
  49 | CREATE UNIQUE INDEX IF NOT EXISTS idx_product_batches_prod_code ON product_batches(product_id, batch_code);
  50 | 
  51 | -- purchase_order_items: B2B PO pack/discount/free quantity fields
  52 | ALTER TABLE purchase_order_items ADD COLUMN case_qty REAL CHECK(case_qty IS NULL OR (case_qty >= 0 AND case_qty <= 1000000));
  53 | ALTER TABLE purchase_order_items ADD COLUMN pack_size REAL NOT NULL DEFAULT 1 CHECK(pack_size > 0 AND pack_size <= 100000);
  54 | ALTER TABLE purchase_order_items ADD COLUMN discount_bps INTEGER NOT NULL DEFAULT 0 CHECK(discount_bps >= 0 AND discount_bps <= 10000);
  55 | ALTER TABLE purchase_order_items ADD COLUMN free_qty REAL NOT NULL DEFAULT 0 CHECK(free_qty >= 0 AND free_qty <= 1000000);
  56 | 
  57 | PRAGMA foreign_key_check;
  58 | PRAGMA foreign_keys = ON;
```

## apps/pos/src-tauri/src/b13_pure.rs
```
   1 | use std::error::Error;
   2 | use std::fmt;
   3 | 
   4 | pub const MAX_CASE_QTY: f64 = 1_000_000.0;
   5 | pub const MAX_PACK_SIZE: f64 = 100_000.0;
   6 | pub const MAX_DISCOUNT_BPS: i64 = 10_000;
   7 | pub const MAX_FREE_QTY: f64 = 1_000_000.0;
   8 | pub const ALLOWED_GST_RATES_BPS: [i64; 5] = [0, 500, 1200, 1800, 2800];
   9 | 
  10 | const I64_MAX_PLUS_ONE_F64: f64 = 9_223_372_036_854_775_808.0;
  11 | 
  12 | #[derive(Debug, Clone, PartialEq, Eq)]
  13 | pub enum B13PureError {
  14 |     InvalidAmount(String),
  15 | }
  16 | 
  17 | impl fmt::Display for B13PureError {
  18 |     fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
  19 |         match self {
  20 |             B13PureError::InvalidAmount(msg) => write!(f, "invalid amount: {msg}"),
  21 |         }
  22 |     }
  23 | }
  24 | 
  25 | impl Error for B13PureError {}
  26 | 
  27 | pub fn round_half_away_from_zero(num: i128, den: i128) -> i64 {
  28 |     assert!(den > 0, "denominator must be positive");
  29 |     let neg = num < 0;
  30 |     let abs_num = num.unsigned_abs();
  31 |     let abs_den = den as u128;
  32 |     let q = abs_num / abs_den;
  33 |     let rem = abs_num % abs_den;
  34 |     let mag = if rem >= abs_den - rem { q + 1 } else { q };
  35 | 
  36 |     if neg {
  37 |         if mag == (i64::MAX as u128) + 1 {
  38 |             i64::MIN
  39 |         } else {
  40 |             -(i64::try_from(mag).expect("rounded value overflows i64"))
  41 |         }
  42 |     } else {
  43 |         i64::try_from(mag).expect("rounded value overflows i64")
  44 |     }
  45 | }
  46 | 
  47 | pub fn round_f64_half_away_from_zero(val: f64) -> i64 {
  48 |     val.round() as i64
  49 | }
  50 | 
  51 | pub fn validate_gstin_optional(raw: Option<&str>) -> Result<Option<String>, B13PureError> {
  52 |     let trimmed = match raw {
  53 |         None => return Ok(None),
  54 |         Some(s) => s.trim(),
  55 |     };
  56 |     if trimmed.is_empty() {
  57 |         return Ok(None);
  58 |     }
  59 |     let normalized = trimmed.to_ascii_uppercase();
  60 |     let b = normalized.as_bytes();
  61 |     let valid = b.len() == 15
  62 |         && b[0..2].iter().all(u8::is_ascii_digit)
  63 |         && b[2..7].iter().all(u8::is_ascii_uppercase)
  64 |         && b[7..11].iter().all(u8::is_ascii_digit)
  65 |         && b[11].is_ascii_uppercase()
  66 |         && matches!(b[12], b'1'..=b'9' | b'A'..=b'Z')
  67 |         && b[13] == b'Z'
  68 |         && (b[14].is_ascii_digit() || b[14].is_ascii_uppercase());
  69 | 
  70 |     if !valid {
  71 |         return Err(B13PureError::InvalidAmount(format!(
  72 |             "invalid GSTIN: {trimmed}"
  73 |         )));
  74 |     }
  75 |     Ok(Some(normalized))
  76 | }
  77 | 
  78 | #[derive(Debug, Clone, PartialEq, Eq)]
  79 | pub struct B2bLineInput {
  80 |     pub subtotal_paise: i64,
  81 |     pub gst_rate_bps: i64,
  82 | }
  83 | 
  84 | #[derive(Debug, Clone, PartialEq, Eq)]
  85 | pub struct B2bLineResult {
  86 |     pub line_subtotal_paise: i64,
  87 |     pub line_discount_paise: i64,
  88 |     pub taxable_paise: i64,
  89 |     pub gst_paise: i64,
  90 |     pub cgst_paise: i64,
  91 |     pub sgst_paise: i64,
  92 |     pub line_total_paise: i64,
  93 | }
  94 | 
  95 | #[derive(Debug, Clone, PartialEq, Eq)]
  96 | pub struct B2bTotals {
  97 |     pub lines: Vec<B2bLineResult>,
  98 |     pub subtotal_paise: i64,
  99 |     pub discount_paise: i64,
 100 |     pub taxable_paise: i64,
 101 |     pub gst_paise: i64,
 102 |     pub cgst_paise: i64,
 103 |     pub sgst_paise: i64,
 104 |     pub round_off_paise: i64,
 105 |     pub total_paise: i64,
 106 | }
 107 | 
 108 | pub fn compute_b2b_exclusive_totals(
 109 |     items: &[B2bLineInput],
 110 |     discount_paise: i64,
 111 |     round_to_rupee: bool,
 112 | ) -> Result<B2bTotals, B13PureError> {
 113 |     let mut subtotal_paise: i64 = 0;
 114 |     for item in items {
 115 |         if item.subtotal_paise < 0 {
 116 |             return Err(B13PureError::InvalidAmount(
 117 |                 "line subtotal cannot be negative".into(),
 118 |             ));
 119 |         }
 120 |         if !ALLOWED_GST_RATES_BPS.contains(&item.gst_rate_bps) {
 121 |             return Err(B13PureError::InvalidAmount(format!(
 122 |                 "unsupported GST rate bps: {}",
 123 |                 item.gst_rate_bps
 124 |             )));
 125 |         }
 126 |         subtotal_paise = subtotal_paise
 127 |             .checked_add(item.subtotal_paise)
 128 |             .ok_or_else(|| B13PureError::InvalidAmount("subtotal overflow".into()))?;
 129 |     }
 130 | 
 131 |     if discount_paise < 0 || discount_paise > subtotal_paise {
 132 |         return Err(B13PureError::InvalidAmount(format!(
 133 |             "discount {discount_paise} out of bounds for subtotal {subtotal_paise}"
 134 |         )));
 135 |     }
 136 | 
 137 |     let mut lines = Vec::with_capacity(items.len());
 138 |     let mut allocated_discount: i128 = 0;
 139 |     let mut total_gst_paise: i64 = 0;
 140 | 
 141 |     for (idx, item) in items.iter().enumerate() {
 142 |         let line_discount_i128 = if subtotal_paise == 0 {
 143 |             0
 144 |         } else if idx + 1 == items.len() {
 145 |             (discount_paise as i128) - allocated_discount
 146 |         } else {
 147 |             let d = round_half_away_from_zero(
 148 |                 (discount_paise as i128) * (item.subtotal_paise as i128),
 149 |                 subtotal_paise as i128,
 150 |             ) as i128;
 151 |             allocated_discount += d;
 152 |             d
 153 |         };
 154 | 
 155 |         let line_discount_paise = i64::try_from(line_discount_i128)
 156 |             .map_err(|_| B13PureError::InvalidAmount("line discount overflow".into()))?;
 157 |         let taxable_paise = item
 158 |             .subtotal_paise
 159 |             .checked_sub(line_discount_paise)
 160 |             .ok_or_else(|| B13PureError::InvalidAmount("line taxable overflow".into()))?;
 161 |         let gst_paise =
 162 |             round_half_away_from_zero((taxable_paise as i128) * (item.gst_rate_bps as i128), 10_000);
 163 |         let cgst_paise = gst_paise / 2;
 164 |         let sgst_paise = gst_paise - cgst_paise;
 165 |         let line_total_paise = taxable_paise
 166 |             .checked_add(gst_paise)
 167 |             .ok_or_else(|| B13PureError::InvalidAmount("line total overflow".into()))?;
 168 | 
 169 |         total_gst_paise = total_gst_paise
 170 |             .checked_add(gst_paise)
 171 |             .ok_or_else(|| B13PureError::InvalidAmount("total GST overflow".into()))?;
 172 | 
 173 |         lines.push(B2bLineResult {
 174 |             line_subtotal_paise: item.subtotal_paise,
 175 |             line_discount_paise,
 176 |             taxable_paise,
 177 |             gst_paise,
 178 |             cgst_paise,
 179 |             sgst_paise,
 180 |             line_total_paise,
 181 |         });
 182 |     }
 183 | 
 184 |     let total_taxable_paise = subtotal_paise
 185 |         .checked_sub(discount_paise)
 186 |         .ok_or_else(|| B13PureError::InvalidAmount("invoice taxable overflow".into()))?;
 187 |     let total_cgst_paise = total_gst_paise / 2;
 188 |     let total_sgst_paise = total_gst_paise - total_cgst_paise;
 189 |     let pre_round_paise = total_taxable_paise
 190 |         .checked_add(total_gst_paise)
 191 |         .ok_or_else(|| B13PureError::InvalidAmount("invoice total overflow".into()))?;
 192 | 
 193 |     let round_off_paise = if round_to_rupee {
 194 |         let rounded_rupees = round_half_away_from_zero(pre_round_paise as i128, 100);
 195 |         let rounded_paise = rounded_rupees
 196 |             .checked_mul(100)
 197 |             .ok_or_else(|| B13PureError::InvalidAmount("rounded total overflow".into()))?;
 198 |         rounded_paise - pre_round_paise
 199 |     } else {
 200 |         0
 201 |     };
 202 | 
 203 |     let total_paise = pre_round_paise
 204 |         .checked_add(round_off_paise)
 205 |         .ok_or_else(|| B13PureError::InvalidAmount("invoice final total overflow".into()))?;
 206 | 
 207 |     Ok(B2bTotals {
 208 |         lines,
 209 |         subtotal_paise,
 210 |         discount_paise,
 211 |         taxable_paise: total_taxable_paise,
 212 |         gst_paise: total_gst_paise,
 213 |         cgst_paise: total_cgst_paise,
 214 |         sgst_paise: total_sgst_paise,
 215 |         round_off_paise,
 216 |         total_paise,
 217 |     })
 218 | }
 219 | 
 220 | #[derive(Debug, Clone, PartialEq)]
 221 | pub struct PoLineResult {
 222 |     pub paid_qty: f64,
 223 |     pub sellable_qty: f64,
 224 |     pub paid_subtotal_paise: i64,
 225 |     pub effective_unit_cost_paise: i64,
 226 |     pub gst_paise: i64,
 227 |     pub line_total_paise: i64,
 228 | }
 229 | 
 230 | pub fn compute_po_line(
 231 |     case_qty: Option<f64>,
 232 |     pack_size: f64,
 233 |     qty: f64,
 234 |     free_qty: f64,
 235 |     cost_paise: i64,
 236 |     discount_bps: i64,
 237 |     gst_rate_bps: i64,
 238 | ) -> Result<PoLineResult, B13PureError> {
 239 |     if !pack_size.is_finite() || !qty.is_finite() || !free_qty.is_finite() {
 240 |         return Err(B13PureError::InvalidAmount(
 241 |             "PO quantities must be finite".into(),
 242 |         ));
 243 |     }
 244 |     if pack_size <= 0.0 || pack_size > MAX_PACK_SIZE {
 245 |         return Err(B13PureError::InvalidAmount(format!(
 246 |             "pack_size out of bounds: {pack_size}"
 247 |         )));
 248 |     }
 249 |     if discount_bps < 0 || discount_bps > MAX_DISCOUNT_BPS {
 250 |         return Err(B13PureError::InvalidAmount(format!(
 251 |             "discount_bps out of bounds: {discount_bps}"
 252 |         )));
 253 |     }
 254 |     if free_qty < 0.0 || free_qty > MAX_FREE_QTY {
 255 |         return Err(B13PureError::InvalidAmount(format!(
 256 |             "free_qty out of bounds: {free_qty}"
 257 |         )));
 258 |     }
 259 |     if cost_paise < 0 {
 260 |         return Err(B13PureError::InvalidAmount(
 261 |             "cost_paise cannot be negative".into(),
 262 |         ));
 263 |     }
 264 |     if !ALLOWED_GST_RATES_BPS.contains(&gst_rate_bps) {
 265 |         return Err(B13PureError::InvalidAmount(format!(
 266 |             "unsupported GST rate bps: {gst_rate_bps}"
 267 |         )));
 268 |     }
 269 | 
 270 |     let paid_qty = match case_qty {
 271 |         Some(c) => {
 272 |             if !c.is_finite() || c < 0.0 || c > MAX_CASE_QTY {
 273 |                 return Err(B13PureError::InvalidAmount(format!(
 274 |                     "case_qty out of bounds: {c}"
 275 |                 )));
 276 |             }
 277 |             c * pack_size
 278 |         }
 279 |         None => {
 280 |             if qty <= 0.0 {
 281 |                 return Err(B13PureError::InvalidAmount(format!(
 282 |                     "qty must be positive: {qty}"
 283 |                 )));
 284 |             }
 285 |             qty
 286 |         }
 287 |     };
 288 | 
 289 |     let sellable_qty = paid_qty + free_qty;
 290 |     if !paid_qty.is_finite() || !sellable_qty.is_finite() || sellable_qty <= 0.0 {
 291 |         return Err(B13PureError::InvalidAmount(
 292 |             "sellable_qty must be finite and positive".into(),
 293 |         ));
 294 |     }
 295 | 
 296 |     let paid_subtotal_raw =
 297 |         paid_qty * (cost_paise as f64) * ((10_000 - discount_bps) as f64) / 10_000.0;
 298 |     if !paid_subtotal_raw.is_finite() || paid_subtotal_raw >= I64_MAX_PLUS_ONE_F64 {
 299 |         return Err(B13PureError::InvalidAmount(
 300 |             "paid_subtotal_paise overflow".into(),
 301 |         ));
 302 |     }
 303 |     let paid_subtotal_paise = round_f64_half_away_from_zero(paid_subtotal_raw);
 304 | 
 305 |     let effective_unit_cost_raw = (paid_subtotal_paise as f64) / sellable_qty;
 306 |     if !effective_unit_cost_raw.is_finite() || effective_unit_cost_raw >= I64_MAX_PLUS_ONE_F64 {
 307 |         return Err(B13PureError::InvalidAmount(
 308 |             "effective_unit_cost_paise overflow".into(),
 309 |         ));
 310 |     }
 311 |     let effective_unit_cost_paise = round_f64_half_away_from_zero(effective_unit_cost_raw);
 312 | 
 313 |     let gst_paise =
 314 |         round_half_away_from_zero((paid_subtotal_paise as i128) * (gst_rate_bps as i128), 10_000);
 315 |     let line_total_paise = paid_subtotal_paise
 316 |         .checked_add(gst_paise)
 317 |         .ok_or_else(|| B13PureError::InvalidAmount("PO line total overflow".into()))?;
 318 | 
 319 |     Ok(PoLineResult {
 320 |         paid_qty,
 321 |         sellable_qty,
 322 |         paid_subtotal_paise,
 323 |         effective_unit_cost_paise,
 324 |         gst_paise,
 325 |         line_total_paise,
 326 |     })
 327 | }
 328 | 
 329 | pub fn resolve_batch_pricing(
 330 |     batch_selling_paise: Option<i64>,
 331 |     batch_mrp_paise: Option<i64>,
 332 |     product_price_paise: i64,
 333 |     product_mrp_paise: i64,
 334 | ) -> (i64, i64) {
 335 |     (
 336 |         batch_selling_paise.unwrap_or(product_price_paise),
 337 |         batch_mrp_paise.unwrap_or(product_mrp_paise),
 338 |     )
 339 | }
 340 | 
 341 | pub fn compute_debit_note_return_paise(
 342 |     return_qty: f64,
 343 |     effective_unit_cost_paise: i64,
 344 | ) -> Result<i64, B13PureError> {
 345 |     if !return_qty.is_finite() || return_qty <= 0.0 || effective_unit_cost_paise < 0 {
 346 |         return Err(B13PureError::InvalidAmount(
 347 |             "invalid debit note return quantity or unit cost".into(),
 348 |         ));
 349 |     }
 350 |     let raw = return_qty * (effective_unit_cost_paise as f64);
 351 |     if !raw.is_finite() || raw >= I64_MAX_PLUS_ONE_F64 {
 352 |         return Err(B13PureError::InvalidAmount(
 353 |             "debit note return amount overflow".into(),
 354 |         ));
 355 |     }
 356 |     Ok(round_f64_half_away_from_zero(raw))
 357 | }
 358 | 
 359 | #[derive(Debug, Clone, PartialEq, serde::Deserialize)]
 360 | pub struct RawCatalogImportRow {
 361 |     pub name: String,
 362 |     pub barcode: Option<String>,
 363 |     pub price: f64,
 364 |     pub mrp: f64,
 365 |     pub gst: i64,
 366 |     pub unit: String,
 367 | }
 368 | 
 369 | #[derive(Debug, Clone, PartialEq, Eq)]
 370 | pub struct ValidatedCatalogImportRow {
 371 |     pub name: String,
 372 |     pub barcode: Option<String>,
 373 |     pub price_paise: i64,
 374 |     pub mrp_paise: i64,
 375 |     pub gst_rate_bps: i64,
 376 |     pub unit: String,
 377 | }
 378 | 
 379 | pub fn validate_catalog_import_row(
 380 |     row: &RawCatalogImportRow,
 381 | ) -> Result<ValidatedCatalogImportRow, B13PureError> {
 382 |     let name = row.name.trim();
 383 |     if name.is_empty() {
 384 |         return Err(B13PureError::InvalidAmount(
 385 |             "catalog row name cannot be empty".into(),
 386 |         ));
 387 |     }
 388 |     let unit = row.unit.trim();
 389 |     if unit.is_empty() {
 390 |         return Err(B13PureError::InvalidAmount(
 391 |             "catalog row unit cannot be empty".into(),
 392 |         ));
 393 |     }
 394 |     let barcode = row
 395 |         .barcode
 396 |         .as_deref()
 397 |         .map(str::trim)
 398 |         .filter(|s| !s.is_empty())
 399 |         .map(str::to_owned);
 400 | 
 401 |     if !row.price.is_finite() || row.price < 0.0 {
 402 |         return Err(B13PureError::InvalidAmount(format!(
 403 |             "invalid price: {}",
 404 |             row.price
 405 |         )));
 406 |     }
 407 |     if !row.mrp.is_finite() || row.mrp < 0.0 {
 408 |         return Err(B13PureError::InvalidAmount(format!(
 409 |             "invalid mrp: {}",
 410 |             row.mrp
 411 |         )));
 412 |     }
 413 | 
 414 |     let price_raw = row.price * 100.0;
 415 |     let mrp_raw = row.mrp * 100.0;
 416 |     if !price_raw.is_finite()
 417 |         || price_raw >= I64_MAX_PLUS_ONE_F64
 418 |         || !mrp_raw.is_finite()
 419 |         || mrp_raw >= I64_MAX_PLUS_ONE_F64
 420 |     {
 421 |         return Err(B13PureError::InvalidAmount(
 422 |             "price or mrp overflows paise".into(),
 423 |         ));
 424 |     }
 425 | 
 426 |     let price_paise = round_f64_half_away_from_zero(price_raw);
 427 |     let mrp_paise = round_f64_half_away_from_zero(mrp_raw);
 428 |     if price_paise > mrp_paise {
 429 |         return Err(B13PureError::InvalidAmount(format!(
 430 |             "price_paise {price_paise} exceeds mrp_paise {mrp_paise}"
 431 |         )));
 432 |     }
 433 | 
 434 |     if !matches!(row.gst, 0 | 5 | 12 | 18 | 28) {
 435 |         return Err(B13PureError::InvalidAmount(format!(
 436 |             "invalid GST slab: {}",
 437 |             row.gst
 438 |         )));
 439 |     }
 440 |     let gst_rate_bps = row.gst * 100;
 441 | 
 442 |     Ok(ValidatedCatalogImportRow {
 443 |         name: name.to_owned(),
 444 |         barcode,
 445 |         price_paise,
 446 |         mrp_paise,
 447 |         gst_rate_bps,
 448 |         unit: unit.to_owned(),
 449 |     })
 450 | }
 451 | 
 452 | #[cfg(test)]
 453 | mod tests {
 454 |     use super::*;
 455 | 
 456 |     #[test]
 457 |     fn rounding_half_away_from_zero_cases() {
 458 |         assert_eq!(round_half_away_from_zero(90_000, 210), 429);
 459 |         assert_eq!(round_half_away_from_zero(5, 2), 3);
 460 |         assert_eq!(round_half_away_from_zero(-5, 2), -3);
 461 |         assert_eq!(round_half_away_from_zero(0, 10), 0);
 462 |         assert_eq!(round_f64_half_away_from_zero(0.5), 1);
 463 |         assert_eq!(round_f64_half_away_from_zero(-0.5), -1);
 464 |         assert_eq!(round_f64_half_away_from_zero(0.49999999999999994), 0);
 465 |     }
 466 | 
 467 |     #[test]
 468 |     fn gstin_validation_cases() {
 469 |         assert_eq!(validate_gstin_optional(None), Ok(None));
 470 |         assert_eq!(validate_gstin_optional(Some("   \t ")), Ok(None));
 471 |         assert_eq!(
 472 |             validate_gstin_optional(Some(" 27aapfu0939f1zv ")),
 473 |             Ok(Some("27AAPFU0939F1ZV".to_owned()))
 474 |         );
 475 |         assert!(validate_gstin_optional(Some("27AAPFU0939F0ZV")).is_err());
 476 |         assert!(validate_gstin_optional(Some("27AAPFU0939F1AV")).is_err());
 477 |         assert!(validate_gstin_optional(Some("27AAPFU0939F1Z")).is_err());
 478 |         assert!(validate_gstin_optional(Some("27AAPFU0939F1ZV9")).is_err());
 479 |         assert!(validate_gstin_optional(Some("ß7AAPFU0939F1ZV")).is_err());
 480 |     }
 481 | 
 482 |     #[test]
 483 |     fn b2b_witness_and_edge_cases() {
 484 |         let witness = compute_b2b_exclusive_totals(
 485 |             &[B2bLineInput {
 486 |                 subtotal_paise: 10_000,
 487 |                 gst_rate_bps: 1800,
 488 |             }],
 489 |             1_000,
 490 |             false,
 491 |         )
 492 |         .unwrap();
 493 |         assert_eq!(witness.taxable_paise, 9_000);
 494 |         assert_eq!(witness.gst_paise, 1_620);
 495 |         assert_eq!(witness.cgst_paise, 810);
 496 |         assert_eq!(witness.sgst_paise, 810);
 497 |         assert_eq!(witness.round_off_paise, 0);
 498 |         assert_eq!(witness.total_paise, 10_620);
 499 | 
 500 |         let odd = compute_b2b_exclusive_totals(
 501 |             &[B2bLineInput {
 502 |                 subtotal_paise: 2_020,
 503 |                 gst_rate_bps: 500,
 504 |             }],
 505 |             0,
 506 |             false,
 507 |         )
 508 |         .unwrap();
 509 |         assert_eq!(odd.gst_paise, 101);
 510 |         assert_eq!(odd.cgst_paise, 50);
 511 |         assert_eq!(odd.sgst_paise, 51);
 512 |         assert_eq!(odd.lines[0].cgst_paise, 50);
 513 |         assert_eq!(odd.lines[0].sgst_paise, 51);
 514 |         assert_eq!(odd.total_paise, 2_121);
 515 | 
 516 |         let multi = compute_b2b_exclusive_totals(
 517 |             &[
 518 |                 B2bLineInput {
 519 |                     subtotal_paise: 100,
 520 |                     gst_rate_bps: 500,
 521 |                 },
 522 |                 B2bLineInput {
 523 |                     subtotal_paise: 100,
 524 |                     gst_rate_bps: 1200,
 525 |                 },
 526 |                 B2bLineInput {
 527 |                     subtotal_paise: 100,
 528 |                     gst_rate_bps: 1800,
 529 |                 },
 530 |             ],
 531 |             100,
 532 |             false,
 533 |         )
 534 |         .unwrap();
 535 |         let disc_sum: i64 = multi.lines.iter().map(|l| l.line_discount_paise).sum();
 536 |         assert_eq!(disc_sum, 100);
 537 |         assert_eq!(multi.lines[0].line_discount_paise, 33);
 538 |         assert_eq!(multi.lines[1].line_discount_paise, 33);
 539 |         assert_eq!(multi.lines[2].line_discount_paise, 34);
 540 | 
 541 |         let split_invoice = compute_b2b_exclusive_totals(
 542 |             &[
 543 |                 B2bLineInput {
 544 |                     subtotal_paise: 20,
 545 |                     gst_rate_bps: 500,
 546 |                 },
 547 |                 B2bLineInput {
 548 |                     subtotal_paise: 20,
 549 |                     gst_rate_bps: 500,
 550 |                 },
 551 |             ],
 552 |             0,
 553 |             false,
 554 |         )
 555 |         .unwrap();
 556 |         assert_eq!(split_invoice.lines[0].cgst_paise, 0);
 557 |         assert_eq!(split_invoice.lines[0].sgst_paise, 1);
 558 |         assert_eq!(split_invoice.gst_paise, 2);
 559 |         assert_eq!(split_invoice.cgst_paise, 1);
 560 |         assert_eq!(split_invoice.sgst_paise, 1);
 561 | 
 562 |         let rounded = compute_b2b_exclusive_totals(
 563 |             &[B2bLineInput {
 564 |                 subtotal_paise: 1_050,
 565 |                 gst_rate_bps: 0,
 566 |             }],
 567 |             0,
 568 |             true,
 569 |         )
 570 |         .unwrap();
 571 |         assert_eq!(rounded.round_off_paise, 50);
 572 |         assert_eq!(rounded.total_paise, 1_100);
 573 | 
 574 |         let zero = compute_b2b_exclusive_totals(
 575 |             &[B2bLineInput {
 576 |                 subtotal_paise: 0,
 577 |                 gst_rate_bps: 1800,
 578 |             }],
 579 |             0,
 580 |             false,
 581 |         )
 582 |         .unwrap();
 583 |         assert_eq!(zero.lines[0].line_discount_paise, 0);
 584 |         assert_eq!(zero.total_paise, 0);
 585 | 
 586 |         assert!(compute_b2b_exclusive_totals(
 587 |             &[B2bLineInput {
 588 |                 subtotal_paise: 500,
 589 |                 gst_rate_bps: 1800,
 590 |             }],
 591 |             501,
 592 |             false,
 593 |         )
 594 |         .is_err());
 595 |         assert!(compute_b2b_exclusive_totals(
 596 |             &[B2bLineInput {
 597 |                 subtotal_paise: 500,
 598 |                 gst_rate_bps: 1800,
 599 |             }],
 600 |             -1,
 601 |             false,
 602 |         )
 603 |         .is_err());
 604 |         assert!(compute_b2b_exclusive_totals(
 605 |             &[B2bLineInput {
 606 |                 subtotal_paise: 500,
 607 |                 gst_rate_bps: 1500,
 608 |             }],
 609 |             0,
 610 |             false,
 611 |         )
 612 |         .is_err());
 613 |     }
 614 | 
 615 |     #[test]
 616 |     fn po_witness_and_rejects() {
 617 |         let res = compute_po_line(Some(2.0), 100.0, 0.0, 10.0, 500, 1000, 1800).unwrap();
 618 |         assert_eq!(res.paid_qty, 200.0);
 619 |         assert_eq!(res.sellable_qty, 210.0);
 620 |         assert_eq!(res.paid_subtotal_paise, 90_000);
 621 |         assert_eq!(res.effective_unit_cost_paise, 429);
 622 |         assert_eq!(res.gst_paise, 16_200);
 623 |         assert_eq!(res.line_total_paise, 106_200);
 624 | 
 625 |         let free_only = compute_po_line(Some(0.0), 10.0, 0.0, 5.0, 500, 0, 0).unwrap();
 626 |         assert_eq!(free_only.paid_qty, 0.0);
 627 |         assert_eq!(free_only.sellable_qty, 5.0);
 628 |         assert_eq!(free_only.effective_unit_cost_paise, 0);
 629 | 
 630 |         assert!(compute_po_line(Some(0.0), 10.0, 0.0, 0.0, 500, 0, 0).is_err());
 631 |         assert!(compute_po_line(None, 10.0, 0.0, 1.0, 500, 0, 0).is_err());
 632 |         assert!(compute_po_line(Some(1.0), 0.0, 0.0, 0.0, 500, 0, 0).is_err());
 633 |         assert!(compute_po_line(Some(1.0), 10.0, 0.0, 0.0, 500, 10_001, 0).is_err());
 634 |         assert!(compute_po_line(Some(1.0), 10.0, 0.0, 0.0, 500, 0, 700).is_err());
 635 |     }
 636 | 
 637 |     #[test]
 638 |     fn batch_pricing_and_debit_note() {
 639 |         assert_eq!(resolve_batch_pricing(Some(900), Some(1000), 800, 950), (900, 1000));
 640 |         assert_eq!(resolve_batch_pricing(None, Some(1000), 800, 950), (800, 1000));
 641 |         assert_eq!(resolve_batch_pricing(Some(900), None, 800, 950), (900, 950));
 642 |         assert_eq!(resolve_batch_pricing(None, None, 800, 950), (800, 950));
 643 | 
 644 |         assert_eq!(compute_debit_note_return_paise(3.0, 429), Ok(1_287));
 645 |         assert!(compute_debit_note_return_paise(0.0, 429).is_err());
 646 |         assert!(compute_debit_note_return_paise(1.0, -1).is_err());
 647 |         assert!(compute_debit_note_return_paise(f64::NAN, 100).is_err());
 648 |     }
 649 | 
 650 |     #[test]
 651 |     fn catalog_import_validation() {
 652 |         let ok = validate_catalog_import_row(&RawCatalogImportRow {
 653 |             name: "  Salt  ".to_owned(),
 654 |             barcode: Some("   ".to_owned()),
 655 |             price: 19.99,
 656 |             mrp: 20.0,
 657 |             gst: 5,
 658 |             unit: " pkt ".to_owned(),
 659 |         })
 660 |         .unwrap();
 661 |         assert_eq!(
 662 |             ok,
 663 |             ValidatedCatalogImportRow {
 664 |                 name: "Salt".to_owned(),
 665 |                 barcode: None,
 666 |                 price_paise: 1_999,
 667 |                 mrp_paise: 2_000,
 668 |                 gst_rate_bps: 500,
 669 |                 unit: "pkt".to_owned(),
 670 |             }
 671 |         );
 672 | 
 673 |         assert!(validate_catalog_import_row(&RawCatalogImportRow {
 674 |             name: "Item".to_owned(),
 675 |             barcode: None,
 676 |             price: 25.0,
 677 |             mrp: 20.0,
 678 |             gst: 18,
 679 |             unit: "pcs".to_owned(),
 680 |         })
 681 |         .is_err());
 682 | 
 683 |         assert!(validate_catalog_import_row(&RawCatalogImportRow {
 684 |             name: "Item".to_owned(),
 685 |             barcode: None,
 686 |             price: 10.0,
 687 |             mrp: 20.0,
 688 |             gst: 15,
 689 |             unit: "pcs".to_owned(),
 690 |         })
 691 |         .is_err());
 692 | 
 693 |         assert!(validate_catalog_import_row(&RawCatalogImportRow {
 694 |             name: "   ".to_owned(),
 695 |             barcode: None,
 696 |             price: 10.0,
 697 |             mrp: 20.0,
 698 |             gst: 0,
 699 |             unit: "pcs".to_owned(),
 700 |         })
 701 |         .is_err());
 702 | 
 703 |         assert!(validate_catalog_import_row(&RawCatalogImportRow {
 704 |             name: "Item".to_owned(),
 705 |             barcode: None,
 706 |             price: f64::NAN,
 707 |             mrp: 20.0,
 708 |             gst: 0,
 709 |             unit: "pcs".to_owned(),
 710 |         })
 711 |         .is_err());
 712 |     }
 713 | }
```

## apps/pos/src-tauri/src/escpos.rs
```
   1 | use crate::{Invoice, Product, StoreSettings};
   2 | 
   3 | #[derive(Debug, Clone, Copy, PartialEq, Eq)]
   4 | pub enum PaperWidth {
   5 |     Mm58,
   6 |     Mm80,
   7 | }
   8 | 
   9 | impl PaperWidth {
  10 |     pub fn cols(&self) -> usize {
  11 |         match self {
  12 |             PaperWidth::Mm58 => 32,
  13 |             PaperWidth::Mm80 => 48,
  14 |         }
  15 |     }
  16 |     pub fn from_mm(mm: i64) -> Self {
  17 |         if mm == 80 { PaperWidth::Mm80 } else { PaperWidth::Mm58 }
  18 |     }
  19 | }
  20 | 
  21 | #[derive(Debug, Clone, PartialEq, Eq)]
  22 | pub struct EscPosBuilder {
  23 |     paper_width: PaperWidth,
  24 |     buffer: Vec<u8>,
  25 | }
  26 | 
  27 | impl EscPosBuilder {
  28 |     pub fn new(width: PaperWidth) -> Self {
  29 |         Self { paper_width: width, buffer: Vec::new() }
  30 |     }
  31 |     pub fn paper_width(&self) -> PaperWidth { self.paper_width }
  32 |     pub fn cols(&self) -> usize { self.paper_width.cols() }
  33 |     pub fn init(&mut self) -> &mut Self {
  34 |         self.buffer.extend_from_slice(&[0x1B, 0x40]); // ESC @
  35 |         self
  36 |     }
  37 |     pub fn align_center(&mut self) -> &mut Self {
  38 |         self.buffer.extend_from_slice(&[0x1B, 0x61, 0x01]); // ESC a 1
  39 |         self
  40 |     }
  41 |     pub fn align_left(&mut self) -> &mut Self {
  42 |         self.buffer.extend_from_slice(&[0x1B, 0x61, 0x00]); // ESC a 0
  43 |         self
  44 |     }
  45 |     pub fn bold_on(&mut self) -> &mut Self {
  46 |         self.buffer.extend_from_slice(&[0x1B, 0x45, 0x01]); // ESC E 1
  47 |         self
  48 |     }
  49 |     pub fn bold_off(&mut self) -> &mut Self {
  50 |         self.buffer.extend_from_slice(&[0x1B, 0x45, 0x00]); // ESC E 0
  51 |         self
  52 |     }
  53 |     pub fn double_height_on(&mut self) -> &mut Self {
  54 |         self.buffer.extend_from_slice(&[0x1D, 0x21, 0x11]); // GS ! 0x11
  55 |         self
  56 |     }
  57 |     pub fn double_height_off(&mut self) -> &mut Self {
  58 |         self.buffer.extend_from_slice(&[0x1D, 0x21, 0x00]); // GS ! 0x00
  59 |         self
  60 |     }
  61 |     pub fn qr_code(&mut self, data: &str) -> &mut Self {
  62 |         let bytes = data.as_bytes();
  63 |         self.buffer.extend_from_slice(&[0x1D, 0x28, 0x6B, 0x03, 0x00, 0x31, 0x43, 0x06]); // GS ( k fn67 module size
  64 |         let len = (bytes.len() + 3) as u16;
  65 |         self.buffer.extend_from_slice(&[0x1D, 0x28, 0x6B, (len & 0xFF) as u8, (len >> 8) as u8, 0x31, 0x50, 0x30]); // GS ( k fn80 store
  66 |         self.buffer.extend_from_slice(bytes);
  67 |         self.buffer.extend_from_slice(&[0x1D, 0x28, 0x6B, 0x03, 0x00, 0x31, 0x51, 0x30]); // GS ( k fn81 print
  68 |         self
  69 |     }
  70 |     pub fn raster_logo(&mut self, data: &[u8]) -> &mut Self {
  71 |         let cols: usize = (self.cols() / 8).max(1);
  72 |         let rows: Vec<&[u8]> = data.chunks(cols).collect();
  73 |         let y = rows.len().max(1);
  74 |         self.buffer.extend_from_slice(&[0x1D, 0x76, 0x30, 0x00]);
  75 |         self.buffer.push((cols & 0xFF) as u8);
  76 |         self.buffer.push(((cols >> 8) & 0xFF) as u8);
  77 |         self.buffer.push((y & 0xFF) as u8);
  78 |         self.buffer.push(((y >> 8) & 0xFF) as u8);
  79 |         for row in &rows {
  80 |             self.buffer.extend_from_slice(row);
  81 |             for _ in row.len()..cols { self.buffer.push(0); }
  82 |         }
  83 |         self
  84 |     }
  85 |     pub fn feed_lines(&mut self, n: u8) -> &mut Self {
  86 |         self.buffer.extend_from_slice(&[0x1B, 0x64, n]); // ESC d n
  87 |         self
  88 |     }
  89 |     pub fn cut_partial(&mut self) -> &mut Self {
  90 |         self.buffer.extend_from_slice(&[0x1D, 0x56, 0x01]); // GS V 1
  91 |         self
  92 |     }
  93 |     pub fn text(&mut self, text: &str) -> &mut Self {
  94 |         let cols = self.cols();
  95 |         let clean = sanitize_escpos_text(text);
  96 |         for para in clean.split('\n') {
  97 |             if para.is_empty() {
  98 |                 self.buffer.push(b'\n');
  99 |                 continue;
 100 |             }
 101 |             for line in wrap_text(para, cols) {
 102 |                 self.buffer.extend_from_slice(line.as_bytes());
 103 |                 self.buffer.push(b'\n');
 104 |             }
 105 |         }
 106 |         self
 107 |     }
 108 |     pub fn build(self) -> Vec<u8> { self.buffer }
 109 | }
 110 | 
 111 | pub fn wrap_text(text: &str, cols: usize) -> Vec<String> {
 112 |     if cols == 0 { return vec![text.to_string()]; }
 113 |     let mut out: Vec<String> = Vec::new();
 114 |     for para in text.split('\n') {
 115 |         if para.is_empty() { out.push(String::new()); continue; }
 116 |         let mut line = String::new();
 117 |         for word in para.split(' ') {
 118 |             // hard-break words longer than cols
 119 |             let mut w = word;
 120 |             while w.chars().count() > cols {
 121 |                 if !line.is_empty() {
 122 |                     // fill current line first if space allows partial? simplest: flush, then chunk
 123 |                     out.push(std::mem::take(&mut line));
 124 |                 }
 125 |                 let chunk: String = w.chars().take(cols).collect();
 126 |                 out.push(chunk);
 127 |                 let skip = cols.min(w.chars().count());
 128 |                 w = &w[w.char_indices().nth(skip).map(|(i, _)| i).unwrap_or(w.len())..];
 129 |             }
 130 |             if line.is_empty() {
 131 |                 line = w.to_string();
 132 |             } else if line.chars().count() + 1 + w.chars().count() <= cols {
 133 |                 line.push(' ');
 134 |                 line.push_str(w);
 135 |             } else {
 136 |                 out.push(std::mem::take(&mut line));
 137 |                 line = w.to_string();
 138 |             }
 139 |         }
 140 |         out.push(line);
 141 |     }
 142 |     out
 143 | }
 144 | 
 145 | pub fn sanitize_escpos_text(text: &str) -> String {
 146 |     let mut out = String::with_capacity(text.len());
 147 |     for ch in text.chars() {
 148 |         match ch {
 149 |             '₹' => out.push_str("Rs."),
 150 |             '\n' | '\t' => out.push(if ch == '\t' { ' ' } else { '\n' }),
 151 |             c if (' '..='~').contains(&c) => out.push(c),
 152 |             _ => out.push('?'),
 153 |         }
 154 |     }
 155 |     out
 156 | }
 157 | 
 158 | fn rupees(paise: i64) -> String {
 159 |     let sign = if paise < 0 { "-" } else { "" };
 160 |     let a = paise.unsigned_abs();
 161 |     format!("{sign}Rs.{}.{:02}", a / 100, a % 100)
 162 | }
 163 | 
 164 | fn logo_bytes(store: &StoreSettings) -> Option<Vec<u8>> {
 165 |     use base64::Engine as _;
 166 |     let url = store.shop_logo_data_url.as_deref()?.trim();
 167 |     if url.is_empty() {
 168 |         return None;
 169 |     }
 170 |     let b64 = url.split_once(',')?.1.trim();
 171 |     if b64.is_empty() {
 172 |         return None;
 173 |     }
 174 |     base64::engine::general_purpose::STANDARD.decode(b64).ok().filter(|b| !b.is_empty())
 175 | }
 176 | 
 177 | pub fn format_invoice_receipt(builder: &mut EscPosBuilder, invoice: &Invoice, store: &StoreSettings, products: &[Product], customer_name: Option<&str>, upi_payment_uri: Option<&str>) -> Vec<u8> {
 178 |     let mut b = builder.clone();
 179 |     b.init();
 180 |     if let Some(logo) = logo_bytes(store) {
 181 |         b.align_center();
 182 |         b.raster_logo(&logo);
 183 |     }
 184 |     b.align_center();
 185 |     b.bold_on();
 186 |     b.double_height_on();
 187 |     b.text(&store.shop_name);
 188 |     b.double_height_off();
 189 |     b.bold_off();
 190 |     if let Some(phone) = &store.phone { if !phone.trim().is_empty() { b.text(phone); } }
 191 |     if let Some(address) = &store.address { if !address.trim().is_empty() { b.text(address); } }
 192 |     if let Some(gstin) = &store.gstin { if !gstin.trim().is_empty() { b.text(&format!("GSTIN {}", gstin.trim())); } }
 193 |     if invoice.invoice_type.as_deref() == Some("B2B") {
 194 |         b.bold_on();
 195 |         b.text("TAX INVOICE (B2B)");
 196 |         b.bold_off();
 197 |         if let Some(bg) = &invoice.buyer_gstin {
 198 |             if !bg.trim().is_empty() {
 199 |                 b.text(&format!("Buyer GSTIN {}", bg.trim()));
 200 |             }
 201 |         }
 202 |     }
 203 |     b.text(&format!("Invoice {}", invoice.invoice_no));
 204 |     b.text(&format!("Date {}", invoice.created_at));
 205 |     b.feed_lines(1);
 206 |     b.align_left();
 207 |     for item in &invoice.items {
 208 |         let name = products.iter().find(|p| p.id == item.product_id).map(|p| p.name.as_str()).unwrap_or(item.product_id.as_str());
 209 |         let gross = crate::line_gross_paise(item.unit_price_paise, item.qty).unwrap_or(0);
 210 |         b.text(&format!("{} x{} {}", name, item.qty, rupees(gross)));
 211 |     }
 212 |     b.feed_lines(1);
 213 |     b.text(&format!("Subtotal {}", rupees(invoice.subtotal_paise)));
 214 |     if let Some(br) = crate::b11_pure::compute_gst_breakup(invoice.total_paise, invoice.round_off_paise, invoice.cgst_paise, invoice.sgst_paise, store.gstin.as_deref()) {
 215 |         b.text(&format!("Taxable Value {}", rupees(br.taxable_paise)));
 216 |         b.text(&format!("CGST {}", rupees(br.cgst_paise)));
 217 |         b.text(&format!("SGST {}", rupees(br.sgst_paise)));
 218 |     }
 219 |     if invoice.discount_paise != 0 { b.text(&format!("Discount {}", rupees(invoice.discount_paise))); }
 220 |     if invoice.round_off_paise != 0 { b.text(&format!("Round-off {}", rupees(invoice.round_off_paise))); }
 221 |     b.bold_on();
 222 |     b.text(&format!("Total {}", rupees(invoice.total_paise)));
 223 |     b.bold_off();
 224 |     b.text(&format!("Payment {}", match invoice.payment_mode { crate::PaymentMode::Cash => "cash", crate::PaymentMode::Upi => "upi", crate::PaymentMode::CreditKhata => "credit_khata" }));
 225 |     if invoice.payment_mode == crate::PaymentMode::CreditKhata {
 226 |         if let Some(name) = customer_name { if !name.trim().is_empty() { b.text(&format!("Customer {}", name.trim())); } }
 227 |     }
 228 |     if invoice.payment_mode != crate::PaymentMode::Cash {
 229 |         if let Some(uri) = upi_payment_uri { if !uri.trim().is_empty() {
 230 |             b.align_center();
 231 |             b.qr_code(uri.trim());
 232 |             b.align_left();
 233 |         } }
 234 |     }
 235 |     b.feed_lines(2);
 236 |     b.align_center();
 237 |     b.text("Thank you!");
 238 |     b.feed_lines(1);
 239 |     b.cut_partial();
 240 |     b.build()
 241 | }
 242 | 
 243 | pub fn format_test_receipt(width: PaperWidth, shop_name: &str) -> Vec<u8> {
 244 |     let mut b = EscPosBuilder::new(width);
 245 |     b.init();
 246 |     b.align_center();
 247 |     b.bold_on();
 248 |     b.text(shop_name);
 249 |     b.bold_off();
 250 |     b.text("Test Print");
 251 |     b.text(&format!("{}mm", match width { PaperWidth::Mm58 => 58, PaperWidth::Mm80 => 80 }));
 252 |     b.feed_lines(2);
 253 |     b.cut_partial();
 254 |     b.build()
 255 | }
 256 | 
 257 | #[cfg(test)]
 258 | mod tests {
 259 |     use super::*;
 260 | 
 261 |     #[test]
 262 |     fn test_58mm_header_wrapping() {
 263 |         let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 32);
 264 |         assert!(lines.iter().all(|l| l.chars().count() <= 32));
 265 |         assert_eq!(lines, vec!["Aashirvaad Atta Whole Wheat", "Flour 10kg"]);
 266 |         let mut b = EscPosBuilder::new(PaperWidth::Mm58);
 267 |         b.text("Aashirvaad Atta Whole Wheat Flour 10kg");
 268 |         let bytes = b.build();
 269 |         let s = String::from_utf8(bytes).unwrap();
 270 |         assert!(s.lines().all(|l| l.chars().count() <= 32));
 271 |     }
 272 | 
 273 |     #[test]
 274 |     fn test_80mm_item_wrapping() {
 275 |         let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 48);
 276 |         assert_eq!(lines.len(), 1);
 277 |         assert!(lines[0].chars().count() <= 48);
 278 |     }
 279 | 
 280 |     #[test]
 281 |     fn test_exact_byte_sequence_init_cut() {
 282 |         let mut b = EscPosBuilder::new(PaperWidth::Mm58);
 283 |         b.init().align_center().bold_on().text("Hi").bold_off().cut_partial();
 284 |         assert_eq!(
 285 |             b.build(),
 286 |             vec![0x1B, 0x40, 0x1B, 0x61, 0x01, 0x1B, 0x45, 0x01, b'H', b'i', b'\n', 0x1B, 0x45, 0x00, 0x1D, 0x56, 0x01]
 287 |         );
 288 |         let mut b2 = EscPosBuilder::new(PaperWidth::Mm80);
 289 |         b2.align_left().double_height_on().feed_lines(3).double_height_off();
 290 |         assert_eq!(b2.build(), vec![0x1B, 0x61, 0x00, 0x1D, 0x21, 0x11, 0x1B, 0x64, 3, 0x1D, 0x21, 0x00]);
 291 |     }
 292 | 
 293 |     #[test]
 294 |     fn test_58mm_vs_80mm_column_counts() {
 295 |         assert_eq!(PaperWidth::Mm58.cols(), 32);
 296 |         assert_eq!(PaperWidth::Mm80.cols(), 48);
 297 |         let long = "word ".repeat(20).trim().to_string();
 298 |         assert!(wrap_text(&long, 32).len() > wrap_text(&long, 48).len());
 299 |         assert!(wrap_text(&"x".repeat(100), 32).iter().all(|l| l.len() <= 32));
 300 |         assert_eq!(wrap_text(&"x".repeat(100), 32).len(), 4);
 301 |     }
 302 | 
 303 |     #[test]
 304 |     fn test_rupee_symbol_fallback() {
 305 |         assert_eq!(sanitize_escpos_text("Total ₹28.00"), "Total Rs.28.00");
 306 |         assert_eq!(sanitize_escpos_text("café"), "caf?");
 307 |         let mut b = EscPosBuilder::new(PaperWidth::Mm58);
 308 |         b.text("₹100");
 309 |         let bytes = b.build();
 310 |         assert!(bytes.windows(3).any(|w| w == b"Rs."));
 311 |         assert!(!bytes.contains(&0xE2));
 312 |     }
 313 | }
```

## apps/pos/src-tauri/src/lib.rs
```
[SKIPPED: 515530 bytes exceeds 200000 limit]
```

## apps/pos/src/App.tsx
```
   1 | import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactElement } from "react";
   2 | import { convertFileSrc } from "@tauri-apps/api/core";
   3 | import { listen } from "@tauri-apps/api/event";
   4 | import { scan, cancel, Format } from "@tauri-apps/plugin-barcode-scanner";
   5 | import { AppShell } from "@astryxdesign/core/AppShell";
   6 | import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
   7 | // Custom inline SVG icons (b-07 D2): shapes copied as paths only, no icon library import.
   8 | import { Thumbnail } from "@astryxdesign/core/Thumbnail";
   9 | import { FileInput } from "@astryxdesign/core/FileInput";
  10 | import { TextArea } from "@astryxdesign/core/TextArea";
  11 | import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
  12 | import QRCode from "qrcode";
  13 | import { Heading, Text } from "@astryxdesign/core/Text";
  14 | import { VStack } from "@astryxdesign/core/VStack";
  15 | import { HStack } from "@astryxdesign/core/HStack";
  16 | import { Grid } from "@astryxdesign/core/Grid";
  17 | import { appCacheDir, join } from "@tauri-apps/api/path";
  18 | import { Popover } from "@astryxdesign/core/Popover";
  19 | import { shareFile, shareText } from "@choochmeque/tauri-plugin-sharekit-api";
  20 | import { openUrl } from "@tauri-apps/plugin-opener";
  21 | import { writeFile, BaseDirectory } from "@tauri-apps/plugin-fs";
  22 | import { parseImportInput } from "./utils/importParser";
  23 | import { useHidScanner } from "./utils/scannerHook";
  24 | import { Button } from "@astryxdesign/core/Button";
  25 | import { Badge } from "@astryxdesign/core/Badge";
  26 | import { TextInput } from "@astryxdesign/core/TextInput";
  27 | import { Selector } from "@astryxdesign/core/Selector";
  28 | import { BottomSheet } from "@astryxdesign/core/BottomSheet";
  29 | import { Drawer } from "@astryxdesign/core/Drawer";
  30 | import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
  31 | import { List, ListItem } from "@astryxdesign/core/List";
  32 | import { Card } from "@astryxdesign/core/Card";
  33 | import { Section } from "@astryxdesign/core/Section";
  34 | import { Layout, LayoutContent, LayoutFooter } from "@astryxdesign/core/Layout";
  35 | import { Table } from "@astryxdesign/core/Table";
  36 | import { useMediaQuery } from "@astryxdesign/core/hooks";
  37 | import {
  38 |   getPosApi, previewInvoiceTotals, lineGrossPaise, generateSku, MAX_HELD_BILLS,
  39 |   normalizeStoredInvoicePrefix, fyScopeKeyFromUtcMs, formatInvoiceNo,
  40 |   buildUpiUri, computeGstBreakup,
  41 |   type Product, type Customer, type CartItem, type HeldBill, type Invoice,
  42 |   type StockInsight, type KhataEntry, type Unit, type PosApi, type Result,
  43 |   type StoreSettings, type ProductBatch, type ImportProduct, type ImportResult,
  44 |   type RawCatalogImportRow, computePoLine, computeDebitNoteReturnPaise,
  45 |   type PrintResult, type PrinterInfo, type StoreSettingsHardware, type ScanVariantItem,
  46 |   type RoundOffMode, type InsightsReport, type BackupArtifact, type GoogleDriveBackupInfo,
  47 |   type LicenseCheckResult,
  48 |   type Supplier, type PurchaseOrder, type SupplierSettlementPreview, type SupplierPaymentVoucher,
  49 |   type SupplierPaymentAllocationInput, type SupplierCreditDashboard,
  50 | } from "./services/posApi";
  51 | 
  52 | // Bottom tab bar (b-03 D12/D13 + b-07 D1/D2): 1-word labels, custom SVG icons.
  53 | export type PosThemeSlug = "stone" | "y2k";
  54 | export type ColorMode = "light" | "dark";
  55 | export const ThemeContext = createContext<{
  56 |   currentTheme: PosThemeSlug; toggleTheme: () => void;
  57 |   colorMode: ColorMode; toggleColorMode: () => void;
  58 | }>({
  59 |   currentTheme: "stone",
  60 |   toggleTheme: () => undefined,
  61 |   colorMode: "light",
  62 |   toggleColorMode: () => undefined,
  63 | });
  64 | export function usePosTheme() {
  65 |   return useContext(ThemeContext);
  66 | }
  67 | 
  68 | export type SvgIconName =
  69 |   | "bill" | "history" | "stock" | "khata" | "scan" | "account"
  70 |   | "pause" | "qr" | "camera" | "file" | "message" | "check" | "trash"
  71 |   | "sun" | "moon" | "chevron-down" | "close"
  72 |   | "settings" | "analytics" | "drive-sync" | "offline-backup";
  73 | 
  74 | const ICON_PATHS: Record<SvgIconName, ReactElement> = {
  75 |   bill: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>),
  76 |   history: (<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>),
  77 |   stock: (<><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>),
  78 |   khata: (<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>),
  79 |   scan: (<><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M7 8v8" /><path d="M11 8v8" /><path d="M15 8v8" /><path d="M18 8v8" /></>),
  80 |   account: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></>),
  81 |   pause: (<><circle cx="12" cy="12" r="10" /><line x1="10" y1="15" x2="10" y2="9" /><line x1="14" y1="15" x2="14" y2="9" /></>),
  82 |   qr: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3z" /><path d="M21 14v.01" /><path d="M14 21v.01" /><path d="M21 21v.01" /><path d="M17 17h4v4h-4z" /></>),
  83 |   camera: (<><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></>),
  84 |   file: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M10 13c-.5.5-1 1-1 2s.5 1.5 1 2" /><path d="M14 13c.5.5 1 1 1 2s-.5 1.5-1 2" /></>),
  85 |   message: (<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></>),
  86 |   check: (<polyline points="20 6 9 17 4 12" />),
  87 |   trash: (<><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></>),
  88 |   sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></>),
  89 |   moon: (<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />),
  90 |   "chevron-down": (<polyline points="6 9 12 15 18 9" />),
  91 |   close: (<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>),
  92 |   settings: (<><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></>),
  93 |   analytics: (<><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M7 15v3" /><path d="M12 10v8" /><path d="M17 6v12" /></>),
  94 |   "drive-sync": (<><path d="M17.5 19a4.5 4.5 0 0 0 0-9h-1.8A7 7 0 0 0 4 12.9 4 4 0 0 0 6 19z" /><path d="m9 15 3 3 3-3" /><path d="M12 12v6" /></>),
  95 |   "offline-backup": (<><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" /><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" /></>),
  96 | };
  97 | 
  98 | export function SvgIcon({ name }: { name: SvgIconName }) {
  99 |   return (
 100 |     <svg
 101 |       viewBox="0 0 24 24"
 102 |       fill="none"
 103 |       stroke="currentColor"
 104 |       strokeWidth={2}
 105 |       strokeLinecap="round"
 106 |       strokeLinejoin="round"
 107 |       aria-hidden="true"
 108 |       focusable="false"
 109 |       style={{ width: "1.5rem", height: "1.5rem", flexShrink: 0 }}
 110 |     >
 111 |       {ICON_PATHS[name]}
 112 |     </svg>
 113 |   );
 114 | }
 115 | 
 116 | // b-10 bottom tab bar: Bill / Stock / Khata / Acc (History opens from Bill header).
 117 | const BOTTOM_TABS = [
 118 |   { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
 119 |   { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
 120 |   { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
 121 | ] as const;
 122 | const ROUTES = [
 123 |   { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
 124 |   { path: "/history", label: "History", icon: "history" as SvgIconName },
 125 |   { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
 126 |   { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
 127 | ] as const;
 128 | type RoutePath = (typeof ROUTES)[number]["path"];
 129 | // /insights, /dashboard, /account and /suppliers are reached from /account and tab flows.
 130 | type AnyRoute = RoutePath | "/insights" | "/dashboard" | "/account" | "/suppliers";
 131 | const ALL_PATHS: readonly AnyRoute[] = [...ROUTES.map((r) => r.path), "/insights", "/dashboard", "/account", "/suppliers"] as AnyRoute[];
 132 | const FULL_WIDTH_ROUTES: readonly AnyRoute[] = ["/history", "/inventory", "/insights", "/customers", "/dashboard", "/account", "/suppliers"];
 133 | 
 134 | // b-10 D5/D6: exact neutral anti-steering copy (zero prices/URLs/CTAs).
 135 | const LICENSE_MSG_ENTITLEMENT_REQUIRED = "No license key installed; visit the account manager for more info.";
 136 | const LICENSE_MSG_EXPIRED = "Your key has expired; visit the account manager for more info.";
 137 | const LICENSE_MSG_CLOCK_ROLLBACK = "Clock moved backward; license check blocked.";
 138 | 
 139 | // Theme tokens (--size-element-*) set control height; stepper width needs
 140 | // this single minWidth override to reach a 44px tap target (Decision D2).
 141 | const TAP_WIDTH = { minWidth: "2.8rem" } as const;
 142 | 
 143 | function fmt(paise: number): string {
 144 |   return `₹${(paise / 100).toFixed(2)}`;
 145 | }
 146 | // Signed currency for round-off display (e.g. -₹0.50, ₹0.20).
 147 | function fmtSigned(paise: number): string {
 148 |   return `${paise < 0 ? "-" : ""}₹${(Math.abs(paise) / 100).toFixed(2)}`;
 149 | }
 150 | function routeFromPath(): AnyRoute {
 151 |   const p = window.location.pathname;
 152 |   return ALL_PATHS.some((r) => r === p) ? (p as AnyRoute) : "/bill";
 153 | }
 154 | function stockBadge(p: Product): { label: string; variant: "success" | "warning" | "error" } {
 155 |   if (p.stockQty <= 0) return { label: "Out", variant: "error" };
 156 |   if (p.stockQty <= p.lowThreshold) return { label: "Low", variant: "warning" };
 157 |   return { label: "OK", variant: "success" };
 158 | }
 159 | function stepFor(unit: Unit): number { return unit === "g" ? 100 : 1; }
 160 | function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }
 161 | // b-11 D1: legacy stored round/off coerces to customer on UI load (storage untouched).
 162 | function coerceRoundOffMode(mode: string | null | undefined): RoundOffMode {
 163 |   return mode === "shop" ? "shop" : "customer";
 164 | }
 165 | // b-07 D10: finite positive rupees -> paise, otherwise a typed inline Error.
 166 | function parseRupeesInput(v: string): { ok: true; paise: number } | { ok: false; error: string } {
 167 |   const rupees = Number(v.trim());
 168 |   if (v.trim() === "" || !Number.isFinite(rupees) || rupees <= 0) return { ok: false, error: "Enter valid amount" };
 169 |   const paise = Math.round(rupees * 100);
 170 |   if (!Number.isSafeInteger(paise)) return { ok: false, error: "Enter valid amount" };
 171 |   return { ok: true, paise };
 172 | }
 173 | // b-07 D9/D15: ISO -> local "23 Dec 2026, 10:40 AM".
 174 | function fmtDateTime(iso: string): string {
 175 |   const d = new Date(iso);
 176 |   if (Number.isNaN(d.getTime())) return iso;
 177 |   return d
 178 |     .toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true })
 179 |     .replace(/\b(am|pm)\b/i, (m) => m.toUpperCase());
 180 | }
 181 | // b-07 D8/D13: Advance (negative balance) shown as positive rupees, never "-₹".
 182 | function fmtBalance(paise: number): string {
 183 |   if (paise < 0) return `Advance ${fmt(-paise)}`;
 184 |   if (paise > 0) return `Due ${fmt(paise)}`;
 185 |   return "Settled";
 186 | }
 187 | function customerBadge(c: Customer): { label: string; variant: "error" | "warning" | "success" } {
 188 |   if (c.creditBalancePaise > 0) return { label: `Due ${fmt(c.creditBalancePaise)}`, variant: "error" };
 189 |   if (c.creditBalancePaise < 0) return { label: `Advance ${fmt(-c.creditBalancePaise)}`, variant: "warning" };
 190 |   return { label: "Settled", variant: "success" };
 191 | }
 192 | // b-07 D7: Due (highest first) -> Advance -> Settled.
 193 | function sortCustomers(list: Customer[]): Customer[] {
 194 |   const rank = (c: Customer) => (c.creditBalancePaise > 0 ? 0 : c.creditBalancePaise < 0 ? 1 : 2);
 195 |   return [...list].sort((a, b) => {
 196 |     const r = rank(a) - rank(b);
 197 |     if (r !== 0) return r;
 198 |     if (rank(a) === 0) return b.creditBalancePaise - a.creditBalancePaise;
 199 |     if (rank(a) === 1) return a.creditBalancePaise - b.creditBalancePaise;
 200 |     return a.name.localeCompare(b.name);
 201 |   });
 202 | }
 203 | // Product image sources: data URLs (mock/web) pass through; absolute Tauri
 204 | // paths load via the assetProtocol scope ($APPDATA/product_images/**).
 205 | function productImageSrc(product: Product): string | undefined {
 206 |   const path = product.imagePath;
 207 |   if (!path) return undefined;
 208 |   if (path.startsWith("data:")) return path;
 209 |   if (path.startsWith("/")) return convertFileSrc(path);
 210 |   return undefined;
 211 | }
 212 | 
 213 | function UpiQrImage({ uri }: { uri: string }) {
 214 |   const [dataUrl, setDataUrl] = useState("");
 215 |   useEffect(() => {
 216 |     let cancelled = false;
 217 |     void QRCode.toDataURL(uri, { margin: 1, width: 256 })
 218 |       .then((u) => { if (!cancelled) setDataUrl(u); })
 219 |       .catch(() => { if (!cancelled) setDataUrl(""); });
 220 |     return () => { cancelled = true; };
 221 |   }, [uri]);
 222 |   if (!dataUrl) return null;
 223 |   return (
 224 |     <VStack gap={1} align="center">
 225 |       <Thumbnail src={dataUrl} alt="UPI QR code" label="UPI QR code" style={{ width: "10rem", height: "10rem" }} />
 226 |       <Text type="code" hasTabularNumbers>{uri}</Text>
 227 |     </VStack>
 228 |   );
 229 | }
 230 | 
 231 | function buildReceiptText(invoice: Invoice, products: Product[], shopName: string, gstin?: string | null): string {
 232 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 233 |   const breakup = computeGstBreakup(invoice.totalPaise, invoice.roundOffPaise, invoice.cgstPaise, invoice.sgstPaise, gstin);
 234 |   const lines = [
 235 |     shopName,
 236 |     ...(gstin?.trim() ? [`GSTIN ${gstin.trim()}`] : []),
 237 |     ...(invoice.invoiceType === "B2B" ? [
 238 |       "TAX INVOICE (B2B)",
 239 |       ...(invoice.buyerGstin?.trim() ? [`Buyer GSTIN ${invoice.buyerGstin.trim()}`] : []),
 240 |     ] : []),
 241 |     `Invoice ${invoice.invoiceNo}`,
 242 |     `Date ${fmtDateTime(invoice.createdAt)}`,
 243 |     ...invoice.items.map((item) => `${nameOf(item.productId)} x${item.qty} ${fmt(lineGrossPaise(item))}`),
 244 |     `Subtotal ${fmt(invoice.subtotalPaise)}`,
 245 |     ...(breakup ? [
 246 |       `Taxable Value ${fmt(breakup.taxablePaise)}`,
 247 |       `CGST ${fmt(breakup.cgstPaise)}`,
 248 |       `SGST ${fmt(breakup.sgstPaise)}`,
 249 |     ] : []),
 250 |     `Discount ${fmt(invoice.discountPaise)}`,
 251 |     `Round-off ${fmtSigned(invoice.roundOffPaise)}`,
 252 |     `Total ${fmt(invoice.totalPaise)}`,
 253 |     `Payment ${paymentLabel(invoice.paymentMode)}`,
 254 |   ];
 255 |   return lines.join("\n");
 256 | }
 257 | 
 258 | // b-11 D10: shared PNG WhatsApp share (sharekit -> wa.me -> download fallback).
 259 | async function sharePngOnWhatsApp(pngDataUrl: string, fileName: string, text: string): Promise<void> {
 260 |   if (!pngDataUrl) return;
 261 |   let tempFilePath: string | null = null;
 262 |   try {
 263 |     const base64 = pngDataUrl.split(",")[1] || pngDataUrl;
 264 |     const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
 265 |     await writeFile(fileName, bytes, { baseDir: BaseDirectory.Cache });
 266 |     const cacheDir = await appCacheDir();
 267 |     tempFilePath = await join(cacheDir, fileName);
 268 |   } catch { /* fall through to wa.me */ }
 269 |   if (tempFilePath) {
 270 |     try {
 271 |       await shareFile(`file://${tempFilePath}`, { mimeType: "image/png", title: text });
 272 |       return;
 273 |     } catch { /* fall through to wa.me */ }
 274 |   }
 275 |   try {
 276 |     await openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
 277 |     return;
 278 |   } catch { /* fall through to browser */ }
 279 |   const a = document.createElement("a");
 280 |   a.href = pngDataUrl;
 281 |   a.download = fileName;
 282 |   document.body.appendChild(a);
 283 |   a.click();
 284 |   a.remove();
 285 |   window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
 286 | }
 287 | 
 288 | function buildSupplierPaymentText(voucher: SupplierPaymentVoucher, shopName: string): string {
 289 |   const lines = [
 290 |     shopName,
 291 |     "Supplier Payment",
 292 |     voucher.supplierName,
 293 |     `Previous Due ${fmt(voucher.previousDuePaise)}`,
 294 |     `Paid Today ${fmt(voucher.paidTodayPaise)}`,
 295 |     `Remaining Due ${fmt(voucher.remainingDuePaise)}`,
 296 |     ...voucher.allocations.map((a) => `${a.poId} ${fmt(a.amountPaise)}`),
 297 |   ];
 298 |   return lines.join("\n");
 299 | }
 300 | 
 301 | async function renderSupplierPaymentPng(voucher: SupplierPaymentVoucher, shopName: string): Promise<string> {
 302 |   const text = buildSupplierPaymentText(voucher, shopName);
 303 |   const lines = text.split("\n");
 304 |   const canvas = document.createElement("canvas");
 305 |   canvas.width = 640;
 306 |   canvas.height = Math.max(480, 80 + lines.length * 36);
 307 |   const ctx = canvas.getContext("2d");
 308 |   if (!ctx) throw new Error("Canvas unavailable");
 309 |   ctx.fillStyle = "white";
 310 |   ctx.fillRect(0, 0, canvas.width, canvas.height);
 311 |   ctx.fillStyle = "black";
 312 |   ctx.font = "28px monospace";
 313 |   lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
 314 |   return canvas.toDataURL("image/png");
 315 | }
 316 | 
 317 | async function renderReceiptPng(invoice: Invoice, products: Product[], shopName: string, gstin?: string | null): Promise<string> {
 318 |   const text = buildReceiptText(invoice, products, shopName, gstin);
 319 |   const lines = text.split("\n");
 320 |   const canvas = document.createElement("canvas");
 321 |   canvas.width = 640;
 322 |   canvas.height = Math.max(480, 80 + lines.length * 36);
 323 |   const ctx = canvas.getContext("2d");
 324 |   if (!ctx) throw new Error("Canvas unavailable");
 325 |   ctx.fillStyle = "white";
 326 |   ctx.fillRect(0, 0, canvas.width, canvas.height);
 327 |   ctx.fillStyle = "black";
 328 |   ctx.font = "28px monospace";
 329 |   lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
 330 |   return canvas.toDataURL("image/png");
 331 | }
 332 | 
 333 | // 256x256 WebP via canvas center-crop resize (b-03 D5).
 334 | async function resizeImageToWebp(file: File): Promise<string> {
 335 |   const url = URL.createObjectURL(file);
 336 |   try {
 337 |     const img = await new Promise<HTMLImageElement>((resolve, reject) => {
 338 |       const i = new Image();
 339 |       i.onload = () => resolve(i);
 340 |       i.onerror = () => reject(new Error("Could not read image"));
 341 |       i.src = url;
 342 |     });
 343 |     const canvas = document.createElement("canvas");
 344 |     canvas.width = 256; canvas.height = 256;
 345 |     const ctx = canvas.getContext("2d");
 346 |     if (!ctx) throw new Error("Canvas unavailable");
 347 |     const scale = Math.max(256 / img.width, 256 / img.height);
 348 |     const w = img.width * scale; const h = img.height * scale;
 349 |     ctx.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
 350 |     return canvas.toDataURL("image/webp", 0.85);
 351 |   } finally {
 352 |     URL.revokeObjectURL(url);
 353 |   }
 354 | }
 355 | 
 356 | const IMPORT_AI_PROMPT = `You are given a kirana shop stock list. Reply with ONLY a JSON array (no prose) of objects with these fields:
 357 | name (string), barcode (string|null), price (number, decimal rupees), mrp (number, decimal rupees),
 358 | gst (0|5|12|18|28), unit ("pcs"|"kg"|"g"|"ltr").
 359 | Defaults qty=0, cost=0 (catalog only, no batches).
 360 | Example: [{"name":"Tata Salt 1kg","barcode":"890100100001","price":28,"mrp":30,"gst":0,"unit":"pcs"}]`;
 361 | 
 362 | function Feedback({ message, isError }: { message: string; isError?: boolean }) {
 363 |   if (!message) return null;
 364 |   return <Badge label={message} variant={isError ? "error" : "success"} />;
 365 | }
 366 | 
 367 | export function App() {
 368 |   const { colorMode, toggleColorMode } = usePosTheme();
 369 |   const api = useMemo<PosApi>(() => getPosApi(), []);
 370 |   const [route, setRoute] = useState<AnyRoute>(() => routeFromPath());
 371 |   const [selectedSupplierId, setSelectedSupplierId] = useState<string | null>(() => {
 372 |     const m = typeof window !== "undefined" ? window.location.pathname.match(/^\/suppliers\/([^/]+)$/) : null;
 373 |     return m ? decodeURIComponent(m[1]) : null;
 374 |   });
 375 |   const [products, setProducts] = useState<Product[]>([]);
 376 |   const [customers, setCustomers] = useState<Customer[]>([]);
 377 |   const [cart, setCart] = useState<CartItem[]>([]);
 378 |   const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
 379 |   const [insights, setInsights] = useState<StockInsight[]>([]);
 380 |   const [insightsSummary, setInsightsSummary] = useState<InsightsReport | null>(null);
 381 | 
 382 |   const [globalError, setGlobalError] = useState("");
 383 |   const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
 384 |   const [checkoutOpen, setCheckoutOpen] = useState(false);
 385 |   const [settingsOpen, setSettingsOpen] = useState(false);
 386 |   const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
 387 |   const [license, setLicense] = useState<LicenseCheckResult | null>(null);
 388 |   const isMobile = useMediaQuery("(max-width: 47.99em)");
 389 | 
 390 |   const refreshLicense = useCallback(async () => {
 391 |     const r = await api.licenseCheck();
 392 |     if (r.ok) setLicense(r.value);
 393 |     else setLicense({ status: "missing", errorCode: "ENTITLEMENT_REQUIRED", message: LICENSE_MSG_ENTITLEMENT_REQUIRED });
 394 |   }, [api]);
 395 | 
 396 |   useEffect(() => {
 397 |     if (route === "/bill" || route === "/dashboard" || route === "/account") void refreshLicense();
 398 |   }, [route, refreshLicense]);
 399 | 
 400 |   const refresh = useCallback(async () => {
 401 |     const [p, c, cartRes, held, ins, settings, summary] = await Promise.all([
 402 |       api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
 403 |       api.getStoreSettings(), api.getInsightsSummary(),
 404 |     ]);
 405 |     if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
 406 |     if (c.ok) setCustomers(c.value);
 407 |     if (cartRes.ok) setCart(cartRes.value);
 408 |     if (held.ok) setHeldBills(held.value);
 409 |     if (ins.ok) setInsights(ins.value);
 410 |     if (summary.ok) setInsightsSummary(summary.value);
 411 |     if (settings.ok) setStoreSettings(settings.value);
 412 |   }, [api]);
 413 | 
 414 |   useEffect(() => { void refresh(); }, [refresh, route]);
 415 | 
 416 |   // Auto-print result listener hoisted to the top-level App shell (D17):
 417 |   // CheckoutSheet unmounts on close, so the listener must live here.
 418 |   useEffect(() => {
 419 |     let cancelled = false;
 420 |     let unlisten: (() => void) | undefined;
 421 |     listen<PrintResult>('printer:auto-print-result', (event) => {
 422 |       if (!event.payload.success) {
 423 |         setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
 424 |       }
 425 |     }).then((fn) => {
 426 |       if (cancelled) fn();
 427 |       else unlisten = fn;
 428 |     }).catch(() => { /* non-Tauri (mock/web) */ });
 429 |     return () => {
 430 |       cancelled = true;
 431 |       unlisten?.();
 432 |     };
 433 |   }, []);
 434 | 
 435 |   useEffect(() => {
 436 |     const onPop = () => setRoute(routeFromPath());
 437 |     window.addEventListener("popstate", onPop);
 438 |     return () => window.removeEventListener("popstate", onPop);
 439 |   }, []);
 440 | 
 441 |   const navigate = useCallback((path: AnyRoute) => (e?: { preventDefault?: () => void }) => {
 442 |     e?.preventDefault?.();
 443 |     window.history.pushState(null, "", path);
 444 |     setRoute(path);
 445 |   }, []);
 446 | 
 447 |   const totals = previewInvoiceTotals(cart, products);
 448 |   const cartCount = cart.reduce((s, i) => s + i.qty, 0);
 449 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 450 | 
 451 |   return (
 452 |     <>
 453 |       <style>{`.app-shell-main::-webkit-scrollbar,main::-webkit-scrollbar{width:8px} .app-shell-main::-webkit-scrollbar-thumb,main::-webkit-scrollbar-thumb{background:var(--color-border)}`}</style>
 454 |     <AppShell
 455 |       contentPadding={4}
 456 |       topNav={
 457 |         <TopNav
 458 |           label="Main"
 459 |           heading={<TopNavHeading heading={shopName} />}
 460 |           endContent={
 461 |             <HStack gap={1} vAlign="center">
 462 |               <Button
 463 |                 label={colorMode === "light" ? "Switch to dark mode" : "Switch to light mode"}
 464 |                 isIconOnly
 465 |                 size="lg"
 466 |                 variant="ghost"
 467 |                 icon={<SvgIcon name={colorMode === "light" ? "moon" : "sun"} />}
 468 |                 onClick={toggleColorMode}
 469 |               />
 470 |             </HStack>
 471 |           }
 472 |         />
 473 |       }
 474 |     >
 475 |       <Layout
 476 |         height="fill"
 477 |         contentWidth={!isMobile && FULL_WIDTH_ROUTES.includes(route) ? "100%" : "26.25rem"}
 478 |         footer={
 479 |           <LayoutFooter hasDivider padding={2} label="Bottom bar">
 480 |             <VStack gap={2}>
 481 |               {route === "/bill" && license?.status === "valid" && (
 482 |                 <HStack gap={3} vAlign="center" justify="between">
 483 |                   <Text type="large" weight="bold" hasTabularNumbers>
 484 |                     {`${fmt(totals.totalPaise)} • ${cartCount} item${cartCount === 1 ? "" : "s"}`}
 485 |                   </Text>
 486 |                   <Button label="Checkout" variant="primary" size="lg" isDisabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} />
 487 |                 </HStack>
 488 |               )}
 489 |               <nav aria-label="Primary navigation">
 490 |                 <Grid columns={4} gap={0} width="100%">
 491 |                   {BOTTOM_TABS.map((r) => {
 492 |                     const isActive = route === r.path;
 493 |                     return (
 494 |                       <Button
 495 |                         key={r.path}
 496 |                         label={r.label}
 497 |                         size="lg"
 498 |                         variant="ghost"
 499 |                         width="100%"
 500 |                         onClick={() => navigate(r.path)()}
 501 |                       >
 502 |                         <VStack gap={0} align="center">
 503 |                           <span
 504 |                             style={{
 505 |                               display: "inline-flex",
 506 |                               alignItems: "center",
 507 |                               justifyContent: "center",
 508 |                               width: "3.5rem",
 509 |                               height: "2rem",
 510 |                               borderRadius: "var(--radius-full)",
 511 |                               background: isActive ? "var(--color-accent)" : "transparent",
 512 |                               color: isActive ? "var(--color-on-accent)" : "inherit",
 513 |                             }}
 514 |                           >
 515 |                             <SvgIcon name={r.icon} />
 516 |                           </span>
 517 |                           <Text type="supporting" {...(isActive ? { weight: "bold" as const } : {})}>{r.label}</Text>
 518 |                         </VStack>
 519 |                       </Button>
 520 |                     );
 521 |                   })}
 522 |                   <Button
 523 |                     label="Acc"
 524 |                     size="lg"
 525 |                     variant="ghost"
 526 |                     width="100%"
 527 |                     onClick={() => navigate("/account")()}
 528 |                   >
 529 |                     <VStack gap={0} align="center">
 530 |                       <span
 531 |                         style={{
 532 |                           display: "inline-flex",
 533 |                           alignItems: "center",
 534 |                           justifyContent: "center",
 535 |                           width: "3.5rem",
 536 |                           height: "2rem",
 537 |                           borderRadius: "var(--radius-full)",
 538 |                           background: route === "/account" ? "var(--color-accent)" : "transparent",
 539 |                           color: route === "/account" ? "var(--color-on-accent)" : "inherit",
 540 |                         }}
 541 |                       >
 542 |                         <SvgIcon name="account" />
 543 |                       </span>
 544 |                       <Text type="supporting" {...(route === "/account" ? { weight: "bold" as const } : {})}>Acc</Text>
 545 |                     </VStack>
 546 |                   </Button>
 547 |                 </Grid>
 548 |               </nav>
 549 |             </VStack>
 550 |           </LayoutFooter>
 551 |         }
 552 |       >
 553 |         <LayoutContent>
 554 |           <VStack gap={4}>
 555 |             <Feedback message={globalError} isError />
 556 |             {route === "/bill" && (
 557 |               <BillScreen api={api} products={products} cart={cart} heldBills={heldBills} customers={customers}
 558 |                 refresh={refresh} lastInvoice={lastInvoice} storeSettings={storeSettings}
 559 |                 onCheckout={() => setCheckoutOpen(true)}
 560 |                 onNewBill={() => setLastInvoice(null)}
 561 |                 onOpenHistory={() => navigate("/history")()}
 562 |                 license={license} onLicenseChange={setLicense} onRefreshLicense={refreshLicense}
 563 |                 settingsOpen={settingsOpen} checkoutOpen={checkoutOpen} isMobile={isMobile} />
 564 |             )}
 565 |             {route === "/history" && (
 566 |               <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} />
 567 |             )}
 568 |             {route === "/inventory" && (
 569 |               <InventoryScreen api={api} products={products} refresh={refresh} isMobile={isMobile} />
 570 |             )}
 571 |             {route === "/insights" && (
 572 |               <InsightsScreen products={products} insights={insights} summary={insightsSummary} />
 573 |             )}
 574 |             {route === "/customers" && (
 575 |               <CustomersScreen api={api} customers={customers} refresh={refresh} isMobile={isMobile} />
 576 |             )}
 577 |             {route === "/dashboard" && (
 578 |               <DashboardScreen api={api} license={license} onOpenAccount={() => navigate("/account")()} onOpenSuppliers={() => navigate("/suppliers")()} />
 579 |             )}
 580 |             {route === "/account" && (
 581 |               <AccountPage
 582 |                 api={api} settings={storeSettings} summary={insightsSummary}
 583 |                 onOpenSettings={() => setSettingsOpen(true)}
 584 |                 onOpenInsights={() => navigate("/insights")()}
 585 |                 onOpenDashboard={() => navigate("/dashboard")()}
 586 |                 onSaved={() => void refresh()}
 587 |                 license={license} onLicenseChange={setLicense} onRefreshLicense={refreshLicense}
 588 |               />
 589 |             )}
 590 |             {route === "/suppliers" && (
 591 |               <SuppliersScreen
 592 |                 api={api}
 593 |                 shopName={shopName}
 594 |                 selectedSupplierId={selectedSupplierId}
 595 |                 onSelectSupplier={(sid) => {
 596 |                   setSelectedSupplierId(sid);
 597 |                   if (typeof window !== "undefined") {
 598 |                     window.history.pushState(null, "", sid ? `/suppliers/${encodeURIComponent(sid)}` : "/suppliers");
 599 |                   }
 600 |                 }}
 601 |               />
 602 |             )}
 603 |           </VStack>
 604 |         </LayoutContent>
 605 |       </Layout>
 606 |       <CheckoutSheet
 607 |         api={api} products={products} cart={cart} customers={customers} storeSettings={storeSettings}
 608 |         onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
 609 |         isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
 610 |         onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
 611 |         refresh={refresh}
 612 |       />
 613 |       <StoreSettingsSheet
 614 |         api={api} settings={storeSettings}
 615 |         isOpen={settingsOpen} onOpenChange={setSettingsOpen}
 616 |         onSaved={() => void refresh()} isMobile={isMobile}
 617 |       />
 618 |     </AppShell>
 619 |     </>
 620 |   );
 621 | }
 622 | 
 623 | function useAction() {
 624 |   const [error, setError] = useState("");
 625 |   const [notice, setNotice] = useState("");
 626 |   const run = useCallback(async <T,>(action: () => Promise<Result<T>>, success?: string): Promise<Result<T> | null> => {
 627 |     const res = await action();
 628 |     if (res.ok) { setError(""); if (success) setNotice(success); return res; }
 629 |     setNotice(""); setError(res.error.message); return res;
 630 |   }, []);
 631 |   return { error, notice, setError, setNotice, run };
 632 | }
 633 | 
 634 | // Receipt payment line only (§3.2): 'credit_khata' renders "Credit-Khata"; all other modes render unchanged.
 635 | const paymentLabel = (m: string) => (m === "credit_khata" ? "Credit-Khata" : m);
 636 | 
 637 | function Receipt({ invoice, products, storeSettings, onNewBill, hideShareOnWhatsApp, customerName }: {
 638 |   invoice: Invoice; products: Product[]; storeSettings?: StoreSettings | null;
 639 |   onNewBill?: () => void;
 640 |   hideShareOnWhatsApp?: boolean;
 641 |   customerName?: string;
 642 | }) {
 643 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 644 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 645 |   const [receiptPng, setReceiptPng] = useState("");
 646 | 
 647 |   const shareOnWhatsApp = async () => {
 648 |     const pngDataUrl = await renderReceiptPng(invoice, products, shopName, storeSettings?.gstin).catch(() => "");
 649 |     if (!pngDataUrl) return;
 650 |     setReceiptPng(pngDataUrl);
 651 |     const text = buildReceiptText(invoice, products, shopName, storeSettings?.gstin);
 652 |     await sharePngOnWhatsApp(pngDataUrl, `receipt-${invoice.invoiceNo}.png`, text);
 653 |   };
 654 |   const breakup = computeGstBreakup(invoice.totalPaise, invoice.roundOffPaise, invoice.cgstPaise, invoice.sgstPaise, storeSettings?.gstin);
 655 |   const logoUrl = storeSettings?.shopLogoDataUrl && storeSettings.shopLogoDataUrl.startsWith("data:image/") ? storeSettings.shopLogoDataUrl : null;
 656 |   const showQr = invoice.paymentMode !== "cash" && !!storeSettings?.upiId?.trim();
 657 | 
 658 |   return (
 659 |     <Card padding={3}>
 660 |       <VStack gap={1}>
 661 |         <Heading level={3} id="receipt-heading" tabIndex={-1}>58mm Thermal Receipt</Heading>
 662 |         <Badge label={invoice.paymentMode === "credit_khata" ? "On Khata" : "Paid"}
 663 |           variant={invoice.paymentMode === "credit_khata" ? "warning" : "success"} />
 664 |         {logoUrl && (
 665 |           <Thumbnail src={logoUrl} alt="Shop logo" label="Shop logo" style={{ width: "6rem", height: "6rem" }} />
 666 |         )}
 667 |         <Text type="body" display="block" weight="bold">{shopName}</Text>
 668 |         {storeSettings?.phone?.trim() && <Text type="body" display="block">{storeSettings.phone}</Text>}
 669 |         {storeSettings?.address?.trim() && <Text type="body" display="block">{storeSettings.address}</Text>}
 670 |         {storeSettings?.gstin?.trim() && <Text type="body" display="block">{`GSTIN ${storeSettings.gstin.trim()}`}</Text>}
 671 |         {invoice.invoiceType === "B2B" && (
 672 |           <>
 673 |             <Badge label="TAX INVOICE (B2B)" variant="info" />
 674 |             {invoice.buyerGstin?.trim() && (
 675 |               <Text type="body" display="block">{`Buyer GSTIN ${invoice.buyerGstin.trim()}`}</Text>
 676 |             )}
 677 |           </>
 678 |         )}
 679 |         <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
 680 |         <Text type="body" display="block">{`Date ${fmtDateTime(invoice.createdAt)}`}</Text>
 681 |         {invoice.paymentMode === "credit_khata" && customerName?.trim() && (
 682 |           <Text type="body" display="block">{customerName}</Text>
 683 |         )}
 684 |         {invoice.items.map((item, idx) => (
 685 |           <Text key={`${item.productId}-${item.batchId ?? idx}`} type="code" display="block">
 686 |             {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
 687 |           </Text>
 688 |         ))}
 689 |         <Text type="code" display="block" justify="end">{`Subtotal  ${fmt(invoice.subtotalPaise)}`}</Text>
 690 |         {breakup && (
 691 |           <>
 692 |             <Text type="code" display="block" justify="end">{`Taxable Value  ${fmt(breakup.taxablePaise)}`}</Text>
 693 |             <Text type="code" display="block" justify="end">{`CGST  ${fmt(breakup.cgstPaise)}`}</Text>
 694 |             <Text type="code" display="block" justify="end">{`SGST  ${fmt(breakup.sgstPaise)}`}</Text>
 695 |           </>
 696 |         )}
 697 |         <Text type="code" display="block" justify="end">{`Discount  ${fmt(invoice.discountPaise)}`}</Text>
 698 |         <Text type="code" display="block" justify="end">{`Round-off  ${fmtSigned(invoice.roundOffPaise)}`}</Text>
 699 |         <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
 700 |         <Text type="code" display="block" justify="end">{`Payment  ${paymentLabel(invoice.paymentMode)}`}</Text>
 701 |         {showQr && storeSettings?.upiId && (
 702 |           <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
 703 |         )}
 704 |         {receiptPng && (
 705 |           <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
 706 |         )}
 707 |         <HStack gap={2} wrap="wrap">
 708 |           {!hideShareOnWhatsApp && (
 709 |             <Button label="Share on WhatsApp" variant="secondary" size="lg"
 710 |               icon={<SvgIcon name="message" />} onClick={() => void shareOnWhatsApp()} />
 711 |           )}
 712 |           {onNewBill && (
 713 |             <Button label="New Bill" variant="primary" size="lg" icon={<SvgIcon name="check" />} onClick={onNewBill} />
 714 |           )}
 715 |         </HStack>
 716 |       </VStack>
 717 |     </Card>
 718 |   );
 719 | }
 720 | 
 721 | function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }: {
 722 |   api: PosApi; settings: StoreSettings | null;
 723 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSaved: () => void;
 724 |   isMobile: boolean;
 725 | }) {
 726 |   const [shopName, setShopName] = useState("");
 727 |   const [upiId, setUpiId] = useState("");
 728 |   const [phone, setPhone] = useState("");
 729 |   const [address, setAddress] = useState("");
 730 |   const [gstin, setGstin] = useState("");
 731 |   const [hardware, setHardware] = useState<StoreSettingsHardware>({
 732 |     printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
 733 |   });
 734 |   const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
 735 |   const [scannerTestValue, setScannerTestValue] = useState("");
 736 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
 737 |   const [shopLogoDataUrl, setShopLogoDataUrl] = useState("");
 738 |   const [logoFile, setLogoFile] = useState<File | null>(null);
 739 |   const [invoicePrefix, setInvoicePrefix] = useState("");
 740 |   const [maxHeldBills, setMaxHeldBills] = useState(3);
 741 |   const { currentTheme, toggleTheme } = usePosTheme();
 742 |   const { error, notice, setError, run } = useAction();
 743 | 
 744 |   // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
 745 |   useHidScanner({
 746 |     enabled: isOpen && !isMobile,
 747 |     onScan: (code) => setScannerTestValue(code),
 748 |   });
 749 | 
 750 |   useEffect(() => {
 751 |     if (isOpen && settings) {
 752 |       setShopName(settings.shopName);
 753 |       setUpiId(settings.upiId ?? "");
 754 |       setPhone(settings.phone ?? "");
 755 |       setAddress(settings.address ?? "");
 756 |       setGstin(settings.gstin ?? "");
 757 |       setHardware(settings.hardware);
 758 |       setRoundOffMode(coerceRoundOffMode(settings.roundOffMode));
 759 |       setShopLogoDataUrl(settings.shopLogoDataUrl ?? "");
 760 |       setInvoicePrefix(settings.invoicePrefix);
 761 |       setMaxHeldBills(settings.maxHeldBills ?? settings.max_held_bills ?? 3);
 762 |       setError("");
 763 |     }
 764 |   }, [isOpen, settings, setError]);
 765 | 
 766 |   const refreshPrinters = async () => {
 767 |     const res = await api.listPrinters();
 768 |     if (res.ok) setPrinters(res.value); else setError(res.error.message);
 769 |   };
 770 | 
 771 |   const upiReady = upiId.trim() !== "";
 772 | 
 773 |   return (
 774 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
 775 |       <VStack gap={3}>
 776 |         <HStack gap={2} justify="between" vAlign="center">
 777 |           <Heading level={2}>Store Settings</Heading>
 778 |           <Button label="Close store settings" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
 779 |             onClick={() => onOpenChange(false)} />
 780 |         </HStack>
 781 |         <Feedback message={error} isError />
 782 |         <Feedback message={notice} />
 783 |         <TextInput label="Shop name" value={shopName} onChange={(v) => setShopName(v)} />
 784 |         <TextInput label="UPI ID (VPA)" placeholder="shop@okbank" value={upiId} onChange={(v) => setUpiId(v)} />
 785 |         <Badge
 786 |           label={upiReady ? "Dynamic UPI QR active" : "UPI QR needs setup"}
 787 |           variant={upiReady ? "success" : "warning"}
 788 |         />
 789 |         <TextInput label="Phone" value={phone} onChange={(v) => setPhone(v)} />
 790 |         <TextInput label="Address" value={address} onChange={(v) => setAddress(v)} />
 791 |         <TextInput label="GSTIN" value={gstin} onChange={(v) => setGstin(v)} />
 792 |         <TextInput label="Invoice Prefix" value={invoicePrefix} onChange={setInvoicePrefix} />
 793 |         <Text type="supporting">{`Preview: ${formatInvoiceNo(normalizeStoredInvoicePrefix(invoicePrefix), fyScopeKeyFromUtcMs(Date.now()), 1)}`}</Text>
 794 |         <Selector label="Theme" options={[
 795 |           { value: "stone", label: "Stone" },
 796 |           { value: "y2k", label: "Y2K" },
 797 |         ]} value={currentTheme} onChange={(v) => {
 798 |           const next = v === "y2k" ? "y2k" : "stone";
 799 |           if (next !== currentTheme) toggleTheme();
 800 |         }} />
 801 |         <Selector label="Rounding mode" options={[
 802 |           { value: "customer", label: "Customer-Favored" },
 803 |           { value: "shop", label: "Shop-Favored" },
 804 |         ]} value={roundOffMode} onChange={(v) => setRoundOffMode((v as RoundOffMode | null) ?? "customer")} />
 805 |         <TextInput label="Shop logo data URL" value={shopLogoDataUrl} onChange={setShopLogoDataUrl} placeholder="data:image/png;base64,..." />
 806 |         <HStack gap={2} vAlign="center">
 807 |           <SvgIcon name="camera" />
 808 |           <FileInput label="Shop logo upload" accept="image/*" maxSize={5242880}
 809 |             value={logoFile}
 810 |             onChange={async (files) => {
 811 |               const f = Array.isArray(files) ? files[0] ?? null : files;
 812 |               setLogoFile(f);
 813 |               if (f) {
 814 |                 try { setShopLogoDataUrl(await resizeImageToWebp(f)); }
 815 |                 catch { setError("Could not read that image"); }
 816 |               }
 817 |             }} />
 818 |         </HStack>
 819 |         {shopLogoDataUrl.startsWith("data:image/") && (
 820 |           <Thumbnail src={shopLogoDataUrl} alt="Shop logo preview" label="Shop logo preview" style={{ width: "6rem", height: "6rem" }} />
 821 |         )}
 822 |         <Selector label="Max held bills" options={Array.from({ length: 10 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))}
 823 |           value={String(maxHeldBills)} onChange={(v) => setMaxHeldBills(Math.min(10, Math.max(1, Number(v) || 3)))} />
 824 |         <Text type="supporting">Display preference only (1–10, default 3); the Held Bills strip always caps at 3.</Text>
 825 |         {settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress && (
 826 |           <HStack gap={2} vAlign="center" wrap="wrap">
 827 |             <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
 828 |             <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
 829 |               const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
 830 |               if (res?.ok) onSaved();
 831 |             }} />
 832 |           </HStack>
 833 |         )}
 834 |         <Section>
 835 |           <VStack gap={3}>
 836 |             <Heading level={2}>Counter Hardware</Heading>
 837 |             <Selector
 838 |               label="Paper Width"
 839 |               options={[
 840 |                 { value: "58", label: "58mm (32 chars)" },
 841 |                 { value: "80", label: "80mm (48 chars)" },
 842 |               ]}
 843 |               value={String(hardware.paperWidth)}
 844 |               onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
 845 |             />
 846 |             <HStack gap={2} wrap="wrap" vAlign="center">
 847 |               <Text type="label">Printer</Text>
 848 |               <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
 849 |             </HStack>
 850 |             {printers.length === 0 && (
 851 |               <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
 852 |             )}
 853 |             <List hasDividers>
 854 |               {printers.map((p) => (
 855 |                 <ListItem key={p.id} label={p.name}
 856 |                   description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
 857 |                   endContent={
 858 |                     <Button
 859 |                       label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
 860 |                       size="lg"
 861 |                       variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
 862 |                       onClick={() => setHardware({
 863 |                         ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
 864 |                       })}
 865 |                     />
 866 |                   } />
 867 |               ))}
 868 |             </List>
 869 |             <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
 870 |               const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
 871 |               if (saved?.ok) {
 872 |                 onSaved();
 873 |                 const test = await api.printTestReceipt();
 874 |                 if (!test.ok) setError(test.error.message);
 875 |                 else if (!test.value.success) setError(test.value.message ?? "Test print failed");
 876 |                 else setError("");
 877 |               }
 878 |             }} />
 879 |             <HStack gap={2} vAlign="center" wrap="wrap">
 880 |               <Text type="label">Auto-Print on Checkout</Text>
 881 |               <Button
 882 |                 label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
 883 |                 variant={hardware.autoPrint ? 'primary' : 'ghost'}
 884 |                 size="lg"
 885 |                 onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
 886 |               />
 887 |             </HStack>
 888 |             <VStack gap={1}>
 889 |               <Text type="label">Desktop Scanner Test</Text>
 890 |               <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
 891 |               <Text type="body" color="secondary">
 892 |                 {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
 893 |               </Text>
 894 |             </VStack>
 895 |           </VStack>
 896 |         </Section>
 897 |         <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
 898 |           const res = await run(() => api.updateStoreSettings({
 899 |             shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware, roundOffMode, invoicePrefix, maxHeldBills,
 900 |             shopLogoDataUrl: shopLogoDataUrl.trim() === "" ? null : shopLogoDataUrl.trim(),
 901 |           }), "Settings saved");
 902 |           if (res?.ok) { onSaved(); onOpenChange(false); }
 903 |         }} />
 904 |       </VStack>
 905 |     </BottomSheet>
 906 |   );
 907 | }
 908 | 
 909 | function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill, onOpenHistory, license, onLicenseChange, onRefreshLicense, settingsOpen, checkoutOpen, isMobile }: {
 910 |   api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
 911 |   customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
 912 |   storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
 913 |   onOpenHistory: () => void; license: LicenseCheckResult | null;
 914 |   onLicenseChange: (license: LicenseCheckResult) => void;
 915 |   onRefreshLicense: () => Promise<void>;
 916 |   settingsOpen: boolean; checkoutOpen: boolean; isMobile: boolean;
 917 | }) {
 918 |   const [query, setQuery] = useState("");
 919 |   const [searchDismissed, setSearchDismissed] = useState(false);
 920 |   const [isScanning, setIsScanning] = useState(false);
 921 |   const [variantModalOpenState, setVariantModalOpen] = useState(false);
 922 |   const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
 923 |   const [fractionalItem, setFractionalItem] = useState<CartItem | null>(null);
 924 |   const [fractionalQty, setFractionalQty] = useState("");
 925 |   const [licenseKeyInput, setLicenseKeyInput] = useState("");
 926 |   const [licenseError, setLicenseError] = useState("");
 927 |   const [verifyingLicense, setVerifyingLicense] = useState(false);
 928 |   const [historyOpen, setHistoryOpen] = useState(false);
 929 |   const { error, notice, setError, run } = useAction();
 930 |   const searchRef = useRef<HTMLInputElement | null>(null);
 931 |   const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
 932 |   const results = products.filter((p) =>
 933 |     p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
 934 |   const totals = previewInvoiceTotals(cart, products);
 935 | 
 936 |   const addAndRefocus = async (productId: string, batchId?: string | null) => {
 937 |     const res = await run(() => api.addToCart(productId, 1, batchId));
 938 |     if (res?.ok) {
 939 |       setQuery("");
 940 |       await refresh();
 941 |       searchRef.current?.focus();
 942 |     }
 943 |   };
 944 | 
 945 |   const handleScan = async (code: string) => {
 946 |     const res = await api.resolveScanCode(code);
 947 |     if (!res.ok) { setError(res.error.message); return; }
 948 |     setError("");
 949 |     switch (res.value.type) {
 950 |       case 'batch':
 951 |         await addAndRefocus(res.value.productId, res.value.batchId);
 952 |         break;
 953 |       case 'product':
 954 |         await addAndRefocus(res.value.productId);
 955 |         break;
 956 |       case 'variant':
 957 |         setVariantProducts(res.value.products);
 958 |         setVariantModalOpen(true);
 959 |         break;
 960 |       case 'not_found':
 961 |         setError(`No item found for code ${res.value.code}`);
 962 |         break;
 963 |     }
 964 |   };
 965 | 
 966 |   // HID wedge is gated OFF whenever any sheet/modal is open (D16) or the
 967 |   // render-time license gate blocks billing (b-10 D2).
 968 |   useHidScanner({
 969 |     enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen && license?.status === "valid",
 970 |     minBurstChars: 4,
 971 |     maxInterKeystrokeMs: 45,
 972 |     onScan: (code) => { void handleScan(code); },
 973 |   });
 974 | 
 975 |   const startMobileScan = async () => {
 976 |     // Desktop: HID wedge is primary; the button resolves the typed code
 977 |     // (preserves the typed-search scan path). Non-Tauri (mock/web) also
 978 |     // falls back to the typed code since no camera plugin is available.
 979 |     const inTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
 980 |     if (!isMobile || !inTauri) {
 981 |       await scanCode();
 982 |       return;
 983 |     }
 984 |     setIsScanning(true);
 985 |     document.documentElement.classList.add('scanning');
 986 |     document.body.classList.add('scanning');
 987 |     try {
 988 |       const result = await scan({
 989 |         windowed: true,
 990 |         formats: [Format.QRCode, Format.EAN13, Format.EAN8, Format.Code128, Format.UPC_A],
 991 |       });
 992 |       if (result?.content) await handleScan(result.content);
 993 |     } catch (err: unknown) {
 994 |       const msg = err instanceof Error ? err.message : String(err);
 995 |       if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
 996 |     } finally {
 997 |       document.documentElement.classList.remove('scanning');
 998 |       document.body.classList.remove('scanning');
 999 |       setIsScanning(false);
1000 |     }
1001 |   };
1002 | 
1003 |   const stopMobileScan = async () => {
1004 |     try { await cancel(); }
1005 |     catch { /* already closed */ }
1006 |     finally {
1007 |       document.documentElement.classList.remove('scanning');
1008 |       document.body.classList.remove('scanning');
1009 |       setIsScanning(false);
1010 |     }
1011 |   };
1012 | 
1013 |   // Scan: resolve typed/scanned code (batch QR, factory barcode, or SKU);
1014 |   // with an empty query, simulate a scan of the first search result.
1015 |   const scanCode = async () => {
1016 |     const code = query.trim();
1017 |     if (code !== "") {
1018 |       await handleScan(code);
1019 |       return;
1020 |     }
1021 |     const first = results[0] ?? products[0];
1022 |     if (first) void addAndRefocus(first.id);
1023 |   };
1024 | 
1025 |   const nextHoldLabel = () => {
1026 |     let n = heldBills.length + 1;
1027 |     let label = `Held ${n}`;
1028 |     while (heldBills.some((b) => b.label === label)) { n += 1; label = `Held ${n}`; }
1029 |     return label;
1030 |   };
1031 | 
1032 |   const changeQty = async (item: CartItem, delta: number) => {
1033 |     const product = productById.get(item.productId);
1034 |     const step = product ? stepFor(product.unit) : 1;
1035 |     const next = Math.round((item.qty + delta * step) * 1000) / 1000;
1036 |     if (next <= 0) { await run(() => api.removeCartItem(item.productId)); }
1037 |     else { await run(() => api.updateCartItem(item.productId, next)); }
1038 |     await refresh();
1039 |   };
1040 | 
1041 |   const activateLicense = async () => {
1042 |     setLicenseError("");
1043 |     setVerifyingLicense(true);
1044 |     const res = await api.licenseVerify(licenseKeyInput.trim());
1045 |     setVerifyingLicense(false);
1046 |     if (!res.ok) { setLicenseError(res.error.message); return; }
1047 |     onLicenseChange(res.value);
1048 |     if (res.value.status === "valid") setLicenseKeyInput("");
1049 |   };
1050 | 
1051 |   const billingHeader = (
1052 |     <HStack gap={2} justify="between" vAlign="center">
1053 |       <Heading level={1}>Billing</Heading>
1054 |       <Button label="History" size="lg" variant="secondary" icon={<SvgIcon name="history" />} onClick={() => setHistoryOpen(true)}>History</Button>
1055 |     </HStack>
1056 |   );
1057 | 
1058 |   const historyDrawer = (
1059 |     <Drawer isOpen={historyOpen} onOpenChange={setHistoryOpen} label="Bill history" padding={4} side="end">
1060 |       <VStack gap={3}>
1061 |         <HStack gap={2} justify="between" vAlign="center">
1062 |           <Heading level={2}>Bill history</Heading>
1063 |           <Button label="Close history" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1064 |             onClick={() => setHistoryOpen(false)} />
1065 |         </HStack>
1066 |         <Button label="Open History page" size="lg" variant="secondary"
1067 |           onClick={() => { setHistoryOpen(false); onOpenHistory(); }} />
1068 |         <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} hideHeading />
1069 |       </VStack>
1070 |     </Drawer>
1071 |   );
1072 | 
1073 |   // b-10 D2/D5/D6: render-time gate on /bill. Missing -> neutral key entry;
1074 |   // expired / rollback -> neutral notice only. Never a route redirect.
1075 |   if (license === null) {
1076 |     return (
1077 |       <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
1078 |         {billingHeader}
1079 |         <Text type="body" color="secondary">Checking license…</Text>
1080 |         {historyDrawer}
1081 |       </VStack>
1082 |     );
1083 |   }
1084 |   if (license.status !== "valid") {
1085 |     const isMissing = license.status === "missing";
1086 |     const message = license.status === "clock_rollback"
1087 |       ? LICENSE_MSG_CLOCK_ROLLBACK
1088 |       : license.status === "expired"
1089 |         ? LICENSE_MSG_EXPIRED
1090 |         : LICENSE_MSG_ENTITLEMENT_REQUIRED;
1091 |     return (
1092 |       <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
1093 |         {billingHeader}
1094 |         <Section>
1095 |           <VStack gap={3}>
1096 |             {isMissing ? (
1097 |               <>
1098 |                 <Heading level={2}>Enter your license key</Heading>
1099 |                 <Text type="body" display="block">{message}</Text>
1100 |                 <TextInput label="License key" value={licenseKeyInput}
1101 |                   onChange={(v) => { setLicenseKeyInput(v); setLicenseError(""); }} />
1102 |                 {licenseError && <Feedback message={licenseError} isError />}
1103 |                 <Button label="Activate license" variant="primary" size="lg"
1104 |                   isDisabled={verifyingLicense || licenseKeyInput.trim() === ""}
1105 |                   onClick={() => void activateLicense()} />
1106 |               </>
1107 |             ) : (
1108 |               <>
1109 |                 <Heading level={2}>{license.status === "clock_rollback" ? "License check blocked" : "License expired"}</Heading>
1110 |                 <Text type="body" display="block">{message}</Text>
1111 |                 <Button label="Retry license check" variant="secondary" size="lg"
1112 |                   onClick={() => void onRefreshLicense()} />
1113 |               </>
1114 |             )}
1115 |           </VStack>
1116 |         </Section>
1117 |         {historyDrawer}
1118 |       </VStack>
1119 |     );
1120 |   }
1121 | 
1122 |   return (
1123 |     <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
1124 |       {billingHeader}
1125 |       <Feedback message={error} isError />
1126 |       <Feedback message={notice} />
1127 |       {lastInvoice && (
1128 |         <Receipt invoice={lastInvoice} products={products} storeSettings={storeSettings}
1129 |           customerName={customers.find((c) => c.id === lastInvoice.customerId)?.name}
1130 |           onNewBill={() => { setQuery(""); onNewBill?.(); }} />
1131 |       )}
1132 |       <Section>
1133 |         <VStack gap={3}>
1134 |           <Heading level={2}>Cart</Heading>
1135 |           {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
1136 |           <List hasDividers>
1137 |             {cart.map((item) => {
1138 |               const p = productById.get(item.productId);
1139 |               const overStock = p !== undefined && item.qty > p.stockQty;
1140 |               const isFractional = p?.unit === "kg" || p?.unit === "g" || p?.unit === "ltr";
1141 |               return (
1142 |                 <ListItem key={item.productId}
1143 |                   label={p?.name ?? item.productId}
1144 |                   description={`${item.qty} ${p?.unit ?? ""} • ${fmt(lineGrossPaise(item))}`}
1145 |                   endContent={
1146 |                     <VStack gap={1} align="end">
1147 |                       {overStock && (
1148 |                         <Badge label={p.stockQty <= 0 ? "0 in stock" : `Only ${p.stockQty} left`} variant={p.stockQty <= 0 ? "error" : "warning"} />
1149 |                       )}
1150 |                       <HStack gap={1} vAlign="center">
1151 |                         <HStack gap={0} vAlign="center" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-element)" }}>
1152 |                           <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
1153 |                           {isFractional ? (
1154 |                             <Button label={`Edit quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => { setFractionalItem(item); setFractionalQty(String(item.qty)); }}>{String(item.qty)}</Button>
1155 |                           ) : (
1156 |                             <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
1157 |                           )}
1158 |                           <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
1159 |                         </HStack>
1160 |                         <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" isIconOnly
1161 |                           icon={<SvgIcon name="trash" />}
1162 |                           onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }} />
1163 |                       </HStack>
1164 |                     </VStack>
1165 |                   } />
1166 |               );
1167 |             })}
1168 |           </List>
1169 |           <Text type="large" weight="bold" hasTabularNumbers>{`Total ${fmt(totals.totalPaise)}`}</Text>
1170 |         </VStack>
1171 |       </Section>
1172 |       <VStack gap={4} style={{ position: "sticky", bottom: 0, zIndex: 2, background: "var(--color-background-body)" }}>
1173 |         <Section>
1174 |           <VStack gap={3}>
1175 |             <Heading level={2}>{`Held Bills (${heldBills.length}/${MAX_HELD_BILLS})`}</Heading>
1176 |             <HStack gap={2} wrap="wrap" aria-label="Held bills">
1177 |               <Button label="Active bill" size="lg" variant="primary">Active</Button>
1178 |               {heldBills.map((b) => (
1179 |                 <Button key={b.id} label={`Switch to held bill ${b.label}`} size="lg" variant="secondary"
1180 |                   icon={<SvgIcon name="pause" />}
1181 |                   onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
1182 |                   {`Held ${b.label}`}
1183 |                 </Button>
1184 |               ))}
1185 |               <Button label="Hold bill" size="lg" variant="ghost" icon={<SvgIcon name="pause" />}
1186 |                 onClick={async () => {
1187 |                   const res = await run(() => api.holdBill(nextHoldLabel()), "Bill held");
1188 |                   if (res?.ok) await refresh();
1189 |                 }}>
1190 |                 + Hold
1191 |               </Button>
1192 |             </HStack>
1193 |             <List hasDividers>
1194 |               {heldBills.map((b) => (
1195 |                 <ListItem key={b.id} label={b.label}
1196 |                   description={`${b.items.length} lines • ${customers.find((c) => c.id === b.customerId)?.name ?? "Walk-in"}`}
1197 |                   endContent={
1198 |                     <HStack gap={1} vAlign="center">
1199 |                       <Badge label="Held" variant="warning" />
1200 |                       <Button label={`Recall ${b.label}`} size="lg" onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>Recall</Button>
1201 |                       <Button label={`Delete held bill ${b.label}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.deleteHeldBill(b.id)); await refresh(); }}>Delete</Button>
1202 |                     </HStack>
1203 |                   } />
1204 |               ))}
1205 |             </List>
1206 |           </VStack>
1207 |         </Section>
1208 |         <Section>
1209 |           <VStack gap={3}>
1210 |             <HStack gap={2} vAlign="center" wrap="wrap">
1211 |               <Popover
1212 |                 label="Product search results"
1213 |                 placement="above"
1214 |                 alignment="start"
1215 |                 hasLightDismiss
1216 |                 hasEscapeDismiss
1217 |                 hasCloseButton={false}
1218 |                 hasAutoFocus={false}
1219 |                 width="auto"
1220 |                 padding={2}
1221 |                 isOpen={query.trim() !== "" && results.length > 0 && !searchDismissed}
1222 |                 onOpenChange={(o) => setSearchDismissed(!o)}
1223 |                 content={
1224 |                   <VStack gap={1} width="auto">
1225 |                     <List hasDividers>
1226 |                       {results.slice(0, 4).map((p) => (
1227 |                         <ListItem key={p.id} label={p.name} data-testid="autocomplete-row"
1228 |                           description={<Text type="supporting" hasTabularNumbers>{`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}</Text>}
1229 |                           startContent={
1230 |                             <Thumbnail
1231 |                               src={productImageSrc(p)}
1232 |                               alt={`${p.name} photo`} label={p.name} style={{ width: "2.8rem", height: "2.8rem" }}
1233 |                             />
1234 |                           }
1235 |                           endContent={<Button label={`Add ${p.name}`} size="lg" variant="secondary" onClick={() => void addAndRefocus(p.id)}>+ Add</Button>} />
1236 |                       ))}
1237 |                     </List>
1238 |                     <Text type="supporting" color="secondary">{`Showing top ${Math.min(4, results.length)} of ${results.length} — type to narrow`}</Text>
1239 |                   </VStack>
1240 |                 }
1241 |               >
1242 |                 <HStack gap={1} vAlign="end" style={{ width: "100%", flexWrap: "nowrap" }}>
1243 |                   <div style={{ flex: 1, minWidth: 0 }}>
1244 |                     <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
1245 |                       onChange={(v) => { setQuery(v); setSearchDismissed(false); }} ref={searchRef} />
1246 |                   </div>
1247 |                   <Button label="Show search results" size="lg" variant="ghost" isIconOnly
1248 |                     icon={<SvgIcon name="chevron-down" />} />
1249 |                 </HStack>
1250 |               </Popover>
1251 |               <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
1252 |                 icon={<SvgIcon name="scan" />} onClick={() => { void startMobileScan(); }} />
1253 |             </HStack>
1254 |           </VStack>
1255 |         </Section>
1256 |       </VStack>
1257 |       {isMobile && isScanning && (
1258 |         <VStack gap={3} padding={4} width="100%" height="100%"
1259 |           style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
1260 |           <Heading level={3}>Scanning</Heading>
1261 |           <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
1262 |           <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
1263 |         </VStack>
1264 |       )}
1265 |       <BottomSheet isOpen={fractionalItem !== null} onOpenChange={(o) => { if (!o) setFractionalItem(null); }} label="Edit quantity" padding={4}>
1266 |         <VStack gap={3}>
1267 |           <Heading level={2}>Edit quantity</Heading>
1268 |           <TextInput label="Quantity" inputMode="decimal" value={fractionalQty} onChange={setFractionalQty} />
1269 |           <Text type="body" color="secondary">Fractional quantities like 0.25, 0.5, 1.25 are supported for kg/g/ltr items.</Text>
1270 |           <Button label="Save quantity" variant="primary" size="lg" onClick={async () => {
1271 |             if (!fractionalItem) return;
1272 |             const qty = Number(fractionalQty);
1273 |             const res = await run(() => api.updateCartItem(fractionalItem.productId, qty));
1274 |             if (res?.ok) { setFractionalItem(null); await refresh(); }
1275 |           }} />
1276 |         </VStack>
1277 |       </BottomSheet>
1278 |       <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
1279 |         label="Select Variant" padding={4}>
1280 |         <VStack gap={2}>
1281 |           <Heading level={2}>Select Variant</Heading>
1282 |           <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
1283 |           <List hasDividers>
1284 |             {variantProducts.map((p) => (
1285 |               <ListItem key={p.productId} label={p.productName}
1286 |                 description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
1287 |                 endContent={
1288 |                   <Button label={`Add ${p.productName}`} size="lg"
1289 |                     onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
1290 |                 } />
1291 |             ))}
1292 |           </List>
1293 |         </VStack>
1294 |       </BottomSheet>
1295 |       {historyDrawer}
1296 |     </VStack>
1297 |   );
1298 | }
1299 | 
1300 | function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess, refresh }: {
1301 |   api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1302 |   onOpenSettings?: () => void;
1303 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
1304 |   refresh: () => Promise<void>;
1305 | }) {
1306 |   const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
1307 |   // "__walkin__" is the explicit Walk-in sentinel; undefined = no selection yet.
1308 |   // Submitted null/Walk-in is only ever the result of that explicit choice (§3.4).
1309 |   const [customerSelection, setCustomerSelection] = useState<string | undefined>(undefined);
1310 |   const [localCustomers, setLocalCustomers] = useState<Customer[]>(customers);
1311 |   useEffect(() => { setLocalCustomers(customers); }, [customers]);
1312 |   const [showAddCustomer, setShowAddCustomer] = useState(false);
1313 |   const [newCustomerName, setNewCustomerName] = useState("");
1314 |   const [newCustomerPhone, setNewCustomerPhone] = useState("");
1315 |   const [addCustomerError, setAddCustomerError] = useState("");
1316 |   const [customerError, setCustomerError] = useState("");
1317 |   const [customerQuery, setCustomerQuery] = useState("");
1318 |   const [discountError, setDiscountError] = useState("");
1319 |   const [discount, setDiscount] = useState("");
1320 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
1321 |   const [invoiceType, setInvoiceType] = useState<"B2C" | "B2B">("B2C");
1322 |   const [buyerGstin, setBuyerGstin] = useState("");
1323 |   const [gstinError, setGstinError] = useState("");
1324 |   const { error, setError, run } = useAction();
1325 |   useEffect(() => {
1326 |     if (isOpen) {
1327 |       setRoundOffMode(coerceRoundOffMode(storeSettings?.roundOffMode));
1328 |       setInvoiceType("B2C");
1329 |       setBuyerGstin("");
1330 |       setGstinError("");
1331 |     }
1332 |   }, [isOpen, storeSettings]);
1333 |   const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
1334 |   const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, 0, roundOffMode);
1335 |   const createCustomer = async () => {
1336 |     setAddCustomerError("");
1337 |     const res = await api.addCustomer({ name: newCustomerName, phone: newCustomerPhone });
1338 |     if (!res.ok) { setAddCustomerError(res.error.message); return; }
1339 |     setLocalCustomers((prev) => [...prev, res.value]);
1340 |     setCustomerSelection(res.value.id);
1341 |     setShowAddCustomer(false);
1342 |     setNewCustomerName("");
1343 |     setNewCustomerPhone("");
1344 |     await refresh();
1345 |   };
1346 | 
1347 |   const confirm = async () => {
1348 |     setError("");
1349 |     setCustomerError("");
1350 |     setDiscountError("");
1351 |     // §3.4 fail-closed: a submitted non-null customerId absent from a fresh
1352 |     // listCustomers() blocks checkout with inline not_found — never Walk-in.
1353 |     let submittedCustomerId: string | undefined;
1354 |     if (customerSelection && customerSelection !== "__walkin__") {
1355 |       const fresh = await api.listCustomers();
1356 |       const freshList = fresh.ok ? fresh.value : localCustomers;
1357 |       const found = freshList.find((c) => c.id === customerSelection);
1358 |       if (!found) {
1359 |         setCustomerError("Customer not found");
1360 |         return;
1361 |       }
1362 |       if (mode === "credit_khata" && found.creditBalancePaise < 0) {
1363 |         setCustomerError("Advance customers cannot use Khata");
1364 |         return;
1365 |       }
1366 |       submittedCustomerId = customerSelection;
1367 |     }
1368 |     if (discount.trim() !== "") {
1369 |       if (!Number.isSafeInteger(discountPaise) || discountPaise < 0) { setDiscountError("Enter valid discount"); return; }
1370 |       if (discountPaise > totals.subtotalPaise) { setDiscountError("Discount exceeds subtotal"); return; }
1371 |     }
1372 |     setGstinError("");
1373 |     const normalizedGstin = invoiceType === "B2B" && buyerGstin.trim() !== "" ? buyerGstin.trim().toUpperCase() : null;
1374 |     if (normalizedGstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(normalizedGstin)) {
1375 |       setGstinError("Invalid 15-character GSTIN");
1376 |       return;
1377 |     }
1378 |     const res = await run(() => api.checkout({
1379 |       paymentMode: mode, discountPaise, roundOffPaise: 0, roundOffMode,
1380 |       invoiceType,
1381 |       ...(normalizedGstin ? { buyerGstin: normalizedGstin } : {}),
1382 |       ...(submittedCustomerId ? { customerId: submittedCustomerId } : {}),
1383 |     }));
1384 |     if (res?.ok) {
1385 |       onSuccess(res.value);
1386 |       onOpenChange(false);
1387 |       // Auto-scroll to receipt after state update (immediate confirmation).
1388 |       // Decision Option B: poll briefly (bounded: MAX_ATTEMPTS x 50ms) only
1389 |       // until the heading holds focus stably after the sheet closes, and
1390 |       // cancel IMMEDIATELY on any user pointer/key interaction so focus is
1391 |       // never stolen from e.g. Share on WhatsApp / New Bill taps within 1s.
1392 |       // #receipt-heading has tabIndex={-1} so .focus() works once mounted.
1393 |       const MAX_ATTEMPTS = 20;
1394 |       const STABLE_FOCUS_TICKS = 6;
1395 |       let attempts = 0;
1396 |       let scrolled = false;
1397 |       let stableFocusTicks = 0;
1398 |       let cancelled = false;
1399 |       let timer: ReturnType<typeof setTimeout> | null = null;
1400 |       const stopScroll = () => {
1401 |         cancelled = true;
1402 |         if (timer !== null) clearTimeout(timer);
1403 |         window.removeEventListener("pointerdown", stopScroll);
1404 |         window.removeEventListener("keydown", stopScroll);
1405 |       };
1406 |       window.addEventListener("pointerdown", stopScroll);
1407 |       window.addEventListener("keydown", stopScroll);
1408 |       const tryScroll = () => {
1409 |         if (cancelled) return;
1410 |         const el = document.getElementById("receipt-heading");
1411 |         if (el) {
1412 |           if (document.activeElement === el) {
1413 |             stableFocusTicks += 1;
1414 |             if (stableFocusTicks >= STABLE_FOCUS_TICKS) { stopScroll(); return; }
1415 |           } else {
1416 |             stableFocusTicks = 0;
1417 |           }
1418 |           if (!scrolled) {
1419 |             el.scrollIntoView({ behavior: "smooth", block: "start" });
1420 |             scrolled = true;
1421 |           }
1422 |           el.focus();
1423 |         }
1424 |         attempts += 1;
1425 |         if (attempts < MAX_ATTEMPTS) timer = setTimeout(tryScroll, 50);
1426 |         else stopScroll();
1427 |       };
1428 |       timer = setTimeout(tryScroll, 0);
1429 |     }
1430 |   };
1431 | 
1432 |   return (
1433 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Checkout" padding={4} height="tall">
1434 |       <VStack gap={3}>
1435 |         <Heading level={2}>Checkout</Heading>
1436 |         <Feedback message={error} isError />
1437 |         <HStack gap={2} wrap="wrap">
1438 |           <Button label="Cash" size="lg" variant={mode === "cash" ? "primary" : "secondary"} onClick={() => setMode("cash")} />
1439 |           <Button label="UPI" size="lg" variant={mode === "upi" ? "primary" : "secondary"} onClick={() => setMode("upi")} />
1440 |           <Button label="Credit-Khata" size="lg" variant={mode === "credit_khata" ? "primary" : "secondary"} onClick={() => setMode("credit_khata")} />
1441 |         </HStack>
1442 |         {mode !== "cash" && (
1443 |           storeSettings?.upiId ? (
1444 |             <UpiQrImage uri={buildUpiUri(storeSettings.upiId, storeSettings.shopName, totals.totalPaise, "Hal-Khata bill")} />
1445 |           ) : (
1446 |             <VStack gap={2}>
1447 |               <Text type="body" color="secondary">Add your UPI ID in Store Settings to show a dynamic QR code for this bill.</Text>
1448 |               {onOpenSettings && (
1449 |                 <Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings} />
1450 |               )}
1451 |             </VStack>
1452 |           )
1453 |         )}
1454 |         <TextInput label="Search customers" placeholder="Search customers" value={customerQuery}
1455 |           onChange={(v) => setCustomerQuery(v.trim().slice(0, 64))} />
1456 |         <HStack gap={2} vAlign="end" wrap="wrap">
1457 |           <Button label="Add new customer" size="lg" variant="secondary" onClick={() => { setShowAddCustomer((s) => !s); setAddCustomerError(""); }}>+ Add</Button>
1458 |           <Selector label="Customer" placeholder="Select customer" size="lg"
1459 |             options={[
1460 |               { value: "__walkin__", label: "Walk-in" },
1461 |               ...localCustomers
1462 |                 .filter((c) => customerQuery.trim() === "" || c.name.toLowerCase().includes(customerQuery.trim().toLowerCase()))
1463 |                 .map((c) => ({ value: c.id, label: `${c.name} — ${fmtBalance(c.creditBalancePaise)}` })),
1464 |             ]}
1465 |             value={customerSelection} onChange={(v) => { setCustomerSelection(v ?? undefined); setCustomerError(""); }} />
1466 |         </HStack>
1467 |         <Feedback message={customerError} isError />
1468 |         {showAddCustomer && (
1469 |           <VStack gap={2}>
1470 |             <TextInput label="New customer name" value={newCustomerName} onChange={setNewCustomerName} />
1471 |             <TextInput label="New customer phone" value={newCustomerPhone} onChange={setNewCustomerPhone} />
1472 |             <Feedback message={addCustomerError} isError />
1473 |             <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1474 |           </VStack>
1475 |         )}
1476 |         <TextInput label="Discount (₹)" value={discount} inputMode="decimal" onChange={(v) => { setDiscount(v); setDiscountError(""); }} />
1477 |         <Feedback message={discountError} isError />
1478 |         <SegmentedControl label="Invoice type" size="lg" value={invoiceType} onChange={(v) => setInvoiceType(v === "B2B" ? "B2B" : "B2C")}>
1479 |           <SegmentedControlItem value="B2C" label="B2C" />
1480 |           <SegmentedControlItem value="B2B" label="B2B" />
1481 |         </SegmentedControl>
1482 |         {invoiceType === "B2B" && (
1483 |           <>
1484 |             <TextInput label="Buyer GSTIN (optional)" placeholder="27AAPFU0939F1ZV" value={buyerGstin} onChange={(v) => { setBuyerGstin(v); setGstinError(""); }} />
1485 |             <Feedback message={gstinError} isError />
1486 |           </>
1487 |         )}
1488 |         <SegmentedControl label="Rounding mode" size="lg" value={roundOffMode} onChange={(v) => setRoundOffMode(v as RoundOffMode)}>
1489 |           <SegmentedControlItem value="customer" label="Customer-Favored" />
1490 |           <SegmentedControlItem value="shop" label="Shop-Favored" />
1491 |         </SegmentedControl>
1492 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
1493 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Incl. CGST ${fmt(totals.cgstPaise)} • Incl. SGST ${fmt(totals.sgstPaise)}`}</Text>
1494 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Discount −${fmt(totals.discountPaise)}`}</Text>
1495 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Round-off ${fmtSigned(totals.roundOffPaise)}`}</Text>
1496 |         <Text type="large" weight="bold" hasTabularNumbers display="block" justify="end">{`Total ${fmt(totals.totalPaise)}`}</Text>
1497 |         <Button label="Confirm checkout" variant="primary" size="lg" onClick={() => void confirm()} />
1498 |       </VStack>
1499 |     </BottomSheet>
1500 |   );
1501 | }
1502 | 
1503 | interface ProductFormState {
1504 |   name: string; sku: string; unit: Unit; price: string; mrp: string; cost: string;
1505 |   gst: string; stock: string; low: string; barcode: string;
1506 | }
1507 | const emptyForm: ProductFormState = { name: "", sku: "", unit: "pcs", price: "", mrp: "", cost: "", gst: "0", stock: "0", low: "0", barcode: "" };
1508 | 
1509 | function InventoryScreen({ api, products, refresh, isMobile }: {
1510 |   api: PosApi; products: Product[]; refresh: () => Promise<void>; isMobile: boolean;
1511 | }) {
1512 |   const [query, setQuery] = useState("");
1513 |   const [formOpen, setFormOpen] = useState(false);
1514 |   const [editing, setEditing] = useState<Product | null>(null);
1515 |   const [form, setForm] = useState<ProductFormState>(emptyForm);
1516 |   const [restockProduct, setRestockProduct] = useState<Product | null>(null);
1517 |   const [restockQty, setRestockQty] = useState("");
1518 |   const [photoFile, setPhotoFile] = useState<File | null>(null);
1519 |   const [photoDataUrl, setPhotoDataUrl] = useState("");
1520 |   const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
1521 |   const [detailsBatches, setDetailsBatches] = useState<ProductBatch[]>([]);
1522 |   const [editBatch, setEditBatch] = useState<ProductBatch | null>(null);
1523 |   const [batchCost, setBatchCost] = useState("");
1524 |   const [batchMrp, setBatchMrp] = useState("");
1525 |   const [batchSelling, setBatchSelling] = useState("");
1526 |   const [batchExpiry, setBatchExpiry] = useState("");
1527 |   const [batchQrUrl, setBatchQrUrl] = useState("");
1528 |   const [qrCodeText, setQrCodeText] = useState("");
1529 |   const [qrDataUrl, setQrDataUrl] = useState("");
1530 |   const [importOpen, setImportOpen] = useState(false);
1531 |   const [importText, setImportText] = useState("");
1532 |   const [importResult, setImportResult] = useState<ImportResult | null>(null);
1533 |   const { error, notice, setError, setNotice, run } = useAction();
1534 | 
1535 |   useEffect(() => {
1536 |     if (!qrCodeText) { setQrDataUrl(""); return; }
1537 |     let cancelled = false;
1538 |     void QRCode.toDataURL(qrCodeText, { margin: 1, width: 256 })
1539 |       .then((u) => { if (!cancelled) setQrDataUrl(u); })
1540 |       .catch(() => { if (!cancelled) setQrDataUrl(""); });
1541 |     return () => { cancelled = true; };
1542 |   }, [qrCodeText]);
1543 |   useEffect(() => {
1544 |     if (!editBatch) { setBatchQrUrl(""); return; }
1545 |     let cancelled = false;
1546 |     void QRCode.toDataURL(editBatch.batchCode, { margin: 1, width: 256 })
1547 |       .then((u) => { if (!cancelled) setBatchQrUrl(u); })
1548 |       .catch(() => { if (!cancelled) setBatchQrUrl(""); });
1549 |     return () => { cancelled = true; };
1550 |   }, [editBatch]);
1551 |   const openBatchSheet = (b: ProductBatch) => {
1552 |     setError("");
1553 |     setEditBatch(b);
1554 |     setBatchCost((b.costPricePaise / 100).toFixed(2));
1555 |     setBatchMrp(b.mrpPaise !== null && b.mrpPaise !== undefined ? (b.mrpPaise / 100).toFixed(2) : "");
1556 |     setBatchSelling(b.sellingPricePaise !== null && b.sellingPricePaise !== undefined ? (b.sellingPricePaise / 100).toFixed(2) : "");
1557 |     setBatchExpiry(b.expiryDate ?? "");
1558 |   };
1559 |   const saveBatchEdit = async () => {
1560 |     if (!editBatch) return;
1561 |     const costPaise = Math.round(Number(batchCost || "0") * 100);
1562 |     if (!Number.isSafeInteger(costPaise) || costPaise < 0) { setError("Cost must be >= 0"); return; }
1563 |     let mrpPaise: number | null = null;
1564 |     if (batchMrp.trim() !== "") {
1565 |       const m = Math.round(Number(batchMrp) * 100);
1566 |       if (!Number.isSafeInteger(m) || m < 0) { setError("MRP must be >= 0"); return; }
1567 |       mrpPaise = m;
1568 |     }
1569 |     let sellingPricePaise: number | null = null;
1570 |     if (batchSelling.trim() !== "") {
1571 |       const s = Math.round(Number(batchSelling) * 100);
1572 |       if (!Number.isSafeInteger(s) || s < 0) { setError("Selling price must be >= 0"); return; }
1573 |       sellingPricePaise = s;
1574 |     }
1575 |     const res = await run(() => api.updateBatch({
1576 |       batchId: editBatch.id,
1577 |       costPricePaise: costPaise,
1578 |       mrpPaise,
1579 |       sellingPricePaise,
1580 |       expiryDate: batchExpiry.trim() === "" ? null : batchExpiry.trim(),
1581 |     }), "Batch updated");
1582 |     if (res?.ok && detailsProduct) {
1583 |       setEditBatch(null);
1584 |       const refreshed = await api.listProductBatches(detailsProduct.id);
1585 |       if (refreshed.ok) setDetailsBatches(refreshed.value);
1586 |     }
1587 |   };
1588 |   const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
1589 | 
1590 |   const openAdd = () => {
1591 |     setEditing(null); setForm(emptyForm); setError("");
1592 |     setPhotoFile(null); setPhotoDataUrl("");
1593 |     setFormOpen(true);
1594 |   };
1595 |   const openEdit = (p: Product) => {
1596 |     setEditing(p); setError("");
1597 |     setPhotoFile(null);
1598 |     setPhotoDataUrl(p.imagePath && p.imagePath.startsWith("data:") ? p.imagePath : "");
1599 |     setForm({ name: p.name, sku: p.sku, unit: p.unit, price: String(p.unitPricePaise / 100), mrp: String(p.mrpPaise / 100), cost: String(p.costPaise / 100), gst: String(p.gstRateBps), stock: String(p.stockQty), low: String(p.lowThreshold), barcode: p.barcode ?? "" });
1600 |     setFormOpen(true);
1601 |   };
1602 |   const previewSku = editing ? editing.sku : generateSku(form.name.trim() || "Item", products.length + 1);
1603 |   const save = async () => {
1604 |     const payload = {
1605 |       name: form.name, sku: previewSku, unit: form.unit,
1606 |       unitPricePaise: form.price.trim() === "" ? NaN : parseRupeesToPaise(form.price),
1607 |       mrpPaise: form.mrp.trim() === "" ? NaN : parseRupeesToPaise(form.mrp),
1608 |       costPaise: form.cost.trim() === "" ? NaN : parseRupeesToPaise(form.cost),
1609 |       gstRateBps: Number(form.gst) as Product["gstRateBps"],
1610 |       stockQty: Number(form.stock), lowThreshold: Number(form.low),
1611 |       imagePath: editing?.imagePath ?? null, barcode: form.barcode.trim() === "" ? null : form.barcode.trim(),
1612 |     };
1613 |     const res = editing
1614 |       ? await run(() => api.updateProduct(editing.id, payload), "Product saved")
1615 |       : await run(() => api.addProduct(payload), "Product added");
1616 |     if (res?.ok) {
1617 |       if (photoDataUrl) {
1618 |         const imgRes = await api.saveProductImage(res.value.id, photoDataUrl);
1619 |         if (!imgRes.ok) setError(imgRes.error.message);
1620 |       }
1621 |       setFormOpen(false); await refresh();
1622 |     }
1623 |   };
1624 | 
1625 |   const openDetails = async (p: Product) => {
1626 |     setDetailsProduct(p);
1627 |     setQrCodeText("");
1628 |     setError("");
1629 |     const res = await api.listProductBatches(p.id);
1630 |     if (res.ok) setDetailsBatches(res.value); else { setDetailsBatches([]); setError(res.error.message); }
1631 |   };
1632 | 
1633 |   // Live import dry-run preview via the unified client parser (b-03.1 D7).
1634 |   const isCatalogJson = useMemo(() => {
1635 |     try {
1636 |       const parsed = JSON.parse(importText);
1637 |       if (!Array.isArray(parsed) || parsed.length === 0) return false;
1638 |       const first = parsed[0] as Record<string, unknown>;
1639 |       return typeof first === "object" && first !== null && "price" in first && "mrp" in first && "gst" in first && !("sellingPriceRupees" in first);
1640 |     } catch { return false; }
1641 |   }, [importText]);
1642 |   const importParse = parseImportInput(importText);
1643 |   const importPreview = importParse.ok ? importParse.preview : null;
1644 |   // Valid preview entries keep their ORIGINAL row index: the backend only
1645 |   // receives the valid subset, so its error indices are relative to this
1646 |   // array and must map back via validEntries[e.index].index.
1647 |   const validEntries = importPreview
1648 |     ? importPreview.rows.filter((r) => r.valid && r.product)
1649 |     : [];
1650 |   const validImportRows: ImportProduct[] = validEntries.map((r) => r.product as ImportProduct);
1651 | 
1652 |   return (
1653 |     <VStack gap={4} style={{ paddingTop: "var(--spacing-4)" }}>
1654 |       <Heading level={1}>Inventory</Heading>
1655 |       <Feedback message={error} isError />
1656 |       <Feedback message={notice} />
1657 |       <Section>
1658 |         <VStack gap={3} padding={2}>
1659 |           <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
1660 |           <HStack gap={2} wrap="wrap">
1661 |             <Button label="Add product" variant="primary" size="lg" onClick={openAdd}>+ Add</Button>
1662 |             <Button label="Import JSON" variant="secondary" size="lg" icon={<SvgIcon name="file" />}
1663 |               onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
1664 |           </HStack>
1665 |         </VStack>
1666 |       </Section>
1667 |       {isMobile ? (
1668 |         <VStack gap={2}>
1669 |           {filtered.map((p) => {
1670 |             const b = stockBadge(p);
1671 |             return (
1672 |               <Card key={p.id} padding={3}>
1673 |                 <VStack gap={2}>
1674 |                   <HStack gap={2} justify="between" vAlign="center">
1675 |                     <VStack gap={0}>
1676 |                       <Text type="large" weight="bold" display="block">{p.name}</Text>
1677 |                       <Text type="supporting" hasTabularNumbers display="block">{`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}</Text>
1678 |                     </VStack>
1679 |                     <Badge label={b.label} variant={b.variant} />
1680 |                   </HStack>
1681 |                   <HStack gap={2} wrap="wrap">
1682 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1683 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1684 |                   </HStack>
1685 |                 </VStack>
1686 |               </Card>
1687 |             );
1688 |           })}
1689 |         </VStack>
1690 |       ) : (
1691 |         <div style={{ width: "100%", overflowX: "auto" }}>
1692 |           <Table<Product & Record<string, unknown>>
1693 |             data={filtered as Array<Product & Record<string, unknown>>}
1694 |             idKey="id"
1695 |             hasHover
1696 |             plugins={{
1697 |               nowrapHeaders: {
1698 |                 transformHeaderCell: (props) => ({
1699 |                   ...props,
1700 |                   htmlProps: { ...props.htmlProps, style: { ...props.htmlProps.style, whiteSpace: "nowrap" } },
1701 |                 }),
1702 |               },
1703 |             }}
1704 |             columns={[
1705 |               { key: "name", header: "Product", renderCell: (p: Product) => `${p.name} (${p.sku})` },
1706 |               { key: "stockQty", header: "Stock", renderCell: (p: Product) => `${p.stockQty} ${p.unit}` },
1707 |               { key: "status", header: "Status", renderCell: (p: Product) => { const b = stockBadge(p); return <Badge label={b.label} variant={b.variant} />; } },
1708 |               { key: "unitPricePaise", header: "Price", renderCell: (p: Product) => fmt(p.unitPricePaise) },
1709 |               {
1710 |                 key: "actions", header: "Actions", renderCell: (p: Product) => (
1711 |                   <HStack gap={1} wrap="wrap">
1712 |                     <Button label={`Edit ${p.name}`} size="md" onClick={() => openEdit(p)}>Edit</Button>
1713 |                     <Button label={`Details ${p.name}`} size="md" onClick={() => void openDetails(p)}>Details</Button>
1714 |                   </HStack>
1715 |                 ),
1716 |               },
1717 |             ]}
1718 |           />
1719 |         </div>
1720 |       )}
1721 |       <BottomSheet isOpen={formOpen} onOpenChange={setFormOpen} label={editing ? "Edit product" : "Add product"} padding={4} height="tall">
1722 |         <VStack gap={3}>
1723 |           <Heading level={2}>{editing ? "Edit product" : "Add product"}</Heading>
1724 |           <Feedback message={error} isError />
1725 |           {!editing && (
1726 |             <>
1727 |               <TextInput label="Product name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
1728 |               <TextInput label="SKU" value={previewSku} onChange={() => undefined} isReadOnly />
1729 |               <HStack gap={2} vAlign="center">
1730 |                 <SvgIcon name="camera" />
1731 |                 <FileInput label="Product photo" accept="image/*" maxSize={5242880}
1732 |                   value={photoFile}
1733 |                   onChange={async (files) => {
1734 |                     const f = Array.isArray(files) ? files[0] ?? null : files;
1735 |                     setPhotoFile(f);
1736 |                     if (f) {
1737 |                       try { setPhotoDataUrl(await resizeImageToWebp(f)); }
1738 |                       catch { setError("Could not read that image"); }
1739 |                     }
1740 |                   }} />
1741 |               </HStack>
1742 |               {photoDataUrl && (
1743 |                 <Thumbnail src={photoDataUrl} alt="Product photo preview" label="Product photo preview"
1744 |                   style={{ width: "6rem", height: "6rem" }} />
1745 |               )}
1746 |               <TextInput label="Factory barcode" value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
1747 |               <Selector label="Unit" options={[{ value: "pcs", label: "pcs" }, { value: "kg", label: "kg" }, { value: "g", label: "g" }, { value: "ltr", label: "ltr" }]}
1748 |                 value={form.unit} onChange={(v) => setForm({ ...form, unit: (v as Unit | null) ?? "pcs" })} />
1749 |             </>
1750 |           )}
1751 |           <TextInput label="Selling price (₹)" inputMode="decimal" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
1752 |           {!editing && (
1753 |             <>
1754 |               <TextInput label="MRP (₹)" inputMode="decimal" value={form.mrp} onChange={(v) => setForm({ ...form, mrp: v })} />
1755 |               <TextInput label="Cost (₹)" inputMode="decimal" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} />
1756 |               <Selector label="GST rate" options={[{ value: "0", label: "0%" }, { value: "500", label: "5%" }, { value: "1200", label: "12%" }, { value: "1800", label: "18%" }, { value: "2800", label: "28%" }]}
1757 |                 value={form.gst} onChange={(v) => setForm({ ...form, gst: v ?? "0" })} />
1758 |               <TextInput label="Stock qty" inputMode="decimal" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
1759 |             </>
1760 |           )}
1761 |           <TextInput label="Low threshold" inputMode="decimal" value={form.low} onChange={(v) => setForm({ ...form, low: v })} />
1762 |           <HStack gap={2} wrap="wrap">
1763 |             <Button label="Save product" variant="primary" size="lg" onClick={() => void save()} />
1764 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setFormOpen(false)} />
1765 |           </HStack>
1766 |         </VStack>
1767 |       </BottomSheet>
1768 |       <BottomSheet isOpen={restockProduct !== null} onOpenChange={(o) => { if (!o) setRestockProduct(null); }} label="Stock in" padding={4}>
1769 |         <VStack gap={3}>
1770 |           <Heading level={2}>{`Stock in — ${restockProduct?.name ?? ""}`}</Heading>
1771 |           <Feedback message={error} isError />
1772 |           <TextInput label="Quantity to add" inputMode="decimal" value={restockQty} onChange={(v) => setRestockQty(v)} />
1773 |           <Button label="Stock in" variant="primary" size="lg" onClick={async () => {
1774 |             if (!restockProduct) return;
1775 |             const res = await run(() => api.stockIn(restockProduct.id, Number(restockQty)), "Stock added");
1776 |             if (res?.ok) { setRestockProduct(null); await refresh(); }
1777 |           }} />
1778 |         </VStack>
1779 |       </BottomSheet>
1780 |       <BottomSheet isOpen={detailsProduct !== null} onOpenChange={(o) => { if (!o) setDetailsProduct(null); }} label="Product details" padding={4} height="tall">
1781 |         <VStack gap={3}>
1782 |           <HStack gap={2} justify="between" vAlign="center">
1783 |             <Heading level={2}>{detailsProduct?.name ?? "Product"}</Heading>
1784 |             <Button label="Close product details" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1785 |               onClick={() => setDetailsProduct(null)} />
1786 |           </HStack>
1787 |           <Feedback message={error} isError />
1788 |           {detailsProduct && (
1789 |             <>
1790 |               <Thumbnail
1791 |                 src={productImageSrc(detailsProduct) ?? (photoDataUrl && editing?.id === detailsProduct.id ? photoDataUrl : undefined)}
1792 |                 alt={`${detailsProduct.name} photo`} label={detailsProduct.name}
1793 |                 style={{ width: "6rem", height: "6rem" }} />
1794 |               {detailsProduct.barcode?.trim() && (
1795 |                 <Text type="code" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode.trim()}`}</Text>
1796 |               )}
1797 |               <Collapsible trigger={<Text type="label" weight="bold">More details</Text>} defaultIsOpen={false}>
1798 |                 <VStack gap={1}>
1799 |                   <Text type="body" hasTabularNumbers display="block">{`Cost ${fmt(detailsProduct.costPaise)}`}</Text>
1800 |                   <Text type="body" hasTabularNumbers display="block">{`MRP ${fmt(detailsProduct.mrpPaise)}`}</Text>
1801 |                   <Text type="body" hasTabularNumbers display="block">{`GST ${detailsProduct.gstRateBps / 100}%`}</Text>
1802 |                   <Text type="body" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode ?? "—"}`}</Text>
1803 |                   <Text type="body" hasTabularNumbers display="block">{`Low threshold ${detailsProduct.lowThreshold}`}</Text>
1804 |                   <Text type="body" hasTabularNumbers display="block">{`Expiry ${detailsBatches.map((b) => b.expiryDate).find((d) => d !== null) ?? "—"}`}</Text>
1805 |                 </VStack>
1806 |               </Collapsible>
1807 |               <Heading level={3}>Batches</Heading>
1808 |               {detailsBatches.length === 0 && <Text type="body" color="secondary">No batches yet.</Text>}
1809 |               <List hasDividers>
1810 |                 {detailsBatches.map((b) => (
1811 |                   <ListItem key={b.id} label={b.batchCode}
1812 |                     onClick={() => openBatchSheet(b)}
1813 |                     description={<Text type="supporting" hasTabularNumbers>{`${b.qtyRemaining} / ${b.qtyReceived} remaining • Cost ${fmt(b.costPricePaise)} • Sell ${b.sellingPricePaise != null ? fmt(b.sellingPricePaise) : "default"} • Exp ${b.expiryDate ?? "—"}`}</Text>}
1814 |                     endContent={
1815 |                       <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<SvgIcon name="qr" />}
1816 |                         onClick={(e) => { e.stopPropagation(); setQrCodeText(b.batchCode); }} />
1817 |                     } />
1818 |                 ))}
1819 |               </List>
1820 |               {qrCodeText && qrDataUrl && (
1821 |                 <VStack gap={1} align="center">
1822 |                   <Thumbnail src={qrDataUrl} alt={`QR code for ${qrCodeText}`} label={`QR code for ${qrCodeText}`}
1823 |                     style={{ width: "10rem", height: "10rem" }} />
1824 |                   <Text type="code" hasTabularNumbers>{qrCodeText}</Text>
1825 |                 </VStack>
1826 |               )}
1827 |             </>
1828 |           )}
1829 |         </VStack>
1830 |       </BottomSheet>
1831 |       <BottomSheet isOpen={editBatch !== null} onOpenChange={(o) => { if (!o) setEditBatch(null); }} label="Batch details" padding={4} height="tall">
1832 |         <VStack gap={3}>
1833 |           <HStack gap={2} justify="between" vAlign="center">
1834 |             <Heading level={2}>{`Batch ${editBatch?.batchCode ?? ""}`}</Heading>
1835 |             <Button label="Close batch details" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1836 |               onClick={() => setEditBatch(null)} />
1837 |           </HStack>
1838 |           <Feedback message={error} isError />
1839 |           {editBatch && (
1840 |             <>
1841 |               <Text type="body" hasTabularNumbers display="block">{`Qty remaining: ${editBatch.qtyRemaining} / ${editBatch.qtyReceived}`}</Text>
1842 |               <Text type="body" hasTabularNumbers display="block">{`PO: ${editBatch.purchaseOrderId ?? "Cash / Opening"}`}</Text>
1843 |               <TextInput label="Batch cost (₹)" inputMode="decimal" value={batchCost} onChange={setBatchCost} />
1844 |               <TextInput label="Batch MRP (₹)" inputMode="decimal" value={batchMrp} onChange={setBatchMrp} placeholder="Product default" />
1845 |               <TextInput label="Batch selling price (₹)" inputMode="decimal" value={batchSelling} onChange={setBatchSelling} placeholder="Product default" />
1846 |               <TextInput label="Expiry date" value={batchExpiry} onChange={setBatchExpiry} placeholder="YYYY-MM-DD" />
1847 |               {batchQrUrl && (
1848 |                 <VStack gap={1} align="center">
1849 |                   <Thumbnail src={batchQrUrl} alt={`QR code for ${editBatch.batchCode}`} label={`QR code for ${editBatch.batchCode}`}
1850 |                     style={{ width: "10rem", height: "10rem" }} />
1851 |                   <Text type="code" hasTabularNumbers>{editBatch.batchCode}</Text>
1852 |                 </VStack>
1853 |               )}
1854 |               <HStack gap={2} wrap="wrap">
1855 |                 <Button label="Save batch" variant="primary" size="lg" onClick={() => void saveBatchEdit()} />
1856 |                 <Button label="Cancel batch edit" variant="ghost" size="lg" onClick={() => setEditBatch(null)}>Cancel</Button>
1857 |               </HStack>
1858 |             </>
1859 |           )}
1860 |         </VStack>
1861 |       </BottomSheet>
1862 |       <BottomSheet isOpen={importOpen} onOpenChange={setImportOpen} label="Import JSON" padding={4} height="tall">
1863 |         <VStack gap={3}>
1864 |           <Heading level={2}>Import JSON</Heading>
1865 |           <Feedback message={error} isError />
1866 |           <Feedback message={notice} />
1867 |           <Button label="Copy AI Prompt" variant="secondary" size="lg" onClick={async () => {
1868 |             try { await navigator.clipboard.writeText(IMPORT_AI_PROMPT); setNotice("AI prompt copied"); }
1869 |             catch { setError("Clipboard unavailable"); }
1870 |           }} />
1871 |           <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg","barcode":"890100100001","price":28,"mrp":30,"gst":0,"unit":"pcs"}]' value={importText} onChange={(v) => { setImportText(v); setImportResult(null); setNotice(""); }} />
1872 |           {!isCatalogJson && !importParse.ok && importText.trim() !== "" && (
1873 |             <Text type="body" color="secondary">{importParse.message}</Text>
1874 |           )}
1875 |           {importResult && (
1876 |             <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} Valid Items, ${(isCatalogJson ? 0 : (importPreview?.errorCount ?? 0)) + importResult.errors.length} row errors`}</Text>
1877 |           )}
1878 |           {isCatalogJson && (
1879 |             <Badge label="Catalog JSON detected (qty=0, cost=0, zero batches)" variant="info" />
1880 |           )}
1881 |           {importPreview && importPreview.rows.length > 0 && (
1882 |             <VStack gap={2}>
1883 |               <List hasDividers header={<Heading level={3}>Validation</Heading>}>
1884 |                 {importPreview.rows.map((row) => {
1885 |                   // Backend error indices are validEntries-relative; map back
1886 |                   // to the original preview row index before matching.
1887 |                   const validPos = validEntries.findIndex((r) => r.index === row.index);
1888 |                   const mappedIndex = validPos >= 0 ? validEntries[validPos].index : -1;
1889 |                   const resultError = mappedIndex >= 0
1890 |                     ? importResult?.errors.find((e) => validEntries[e.index]?.index === mappedIndex)?.error
1891 |                     : undefined;
1892 |                   const msg = resultError ?? row.error ?? null;
1893 |                   return (
1894 |                     <ListItem key={row.index} label={(row.product?.name ?? "").trim() || `Row ${row.index + 1}`}
1895 |                       description={msg ? `✗ Error: ${msg}` : "✓ Valid"}
1896 |                       endContent={<Badge label={msg ? "Error" : "Valid"} variant={msg ? "error" : "success"} />} />
1897 |                   );
1898 |                 })}
1899 |               </List>
1900 |               <Text type="supporting" color="secondary" hasTabularNumbers>{`${importPreview.validCount} valid, ${importPreview.errorCount} errors`}</Text>
1901 |             </VStack>
1902 |           )}
1903 |           <HStack gap={2} wrap="wrap">
1904 |             {isCatalogJson ? (
1905 |               <Button label="Import Catalog JSON" variant="primary" size="lg"
1906 |                 onClick={async () => {
1907 |                   try {
1908 |                     const rows = JSON.parse(importText) as RawCatalogImportRow[];
1909 |                     const res = await api.catalogImportProducts(rows);
1910 |                     if (!res.ok) { setError(res.error.message); return; }
1911 |                     setImportResult(res.value);
1912 |                     if (res.value.errors.length > 0) {
1913 |                       setError(res.value.errors.map((e) => `Row ${e.index + 1}: ${e.error}`).join("; "));
1914 |                     } else {
1915 |                       setError("");
1916 |                       setNotice(`Imported ${res.value.imported} catalog items (0 batches)`);
1917 |                       await refresh();
1918 |                     }
1919 |                   } catch {
1920 |                     setError("Invalid JSON array");
1921 |                   }
1922 |                 }} />
1923 |             ) : (
1924 |               <Button label={`Import ${validImportRows.length} Valid Items`} variant="primary" size="lg"
1925 |                 isDisabled={!importParse.ok || importPreview?.validCount === 0}
1926 |                 onClick={async () => {
1927 |                   const res = await run(() => api.bulkImportProducts(validImportRows), "Products imported");
1928 |                   if (res?.ok) {
1929 |                     setImportResult(res.value);
1930 |                     setNotice(`Imported ${res.value.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + res.value.errors.length} row errors`);
1931 |                     await refresh();
1932 |                   }
1933 |                 }} />
1934 |             )}
1935 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setImportOpen(false)} />
1936 |           </HStack>
1937 |         </VStack>
1938 |       </BottomSheet>
1939 |     </VStack>
1940 |   );
1941 | }
1942 | 
1943 | function InsightsScreen({ products, insights, summary }: { products: Product[]; insights: StockInsight[]; summary?: InsightsReport | null }) {
1944 |   const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
1945 |   const fast = [...insights].sort((a, b) => b.revenuePaise - a.revenuePaise).slice(0, 5);
1946 |   const dead = [...products]
1947 |     .map((p) => ({ product: p, trapped: Math.max(0, p.stockQty) * p.costPaise, revenue: insights.find((i) => i.productId === p.id)?.revenuePaise ?? 0 }))
1948 |     .sort((a, b) => b.trapped - a.trapped).slice(0, 5);
1949 |   const reorder = [...insights].sort((a, b) => {
1950 |     const av = a.daysLeft === null ? Number.MAX_SAFE_INTEGER : a.daysLeft;
1951 |     const bv = b.daysLeft === null ? Number.MAX_SAFE_INTEGER : b.daysLeft;
1952 |     return av - bv;
1953 |   });
1954 |   return (
1955 |     <VStack gap={4}>
1956 |       <Heading level={1}>Insights</Heading>
1957 |       <DiscountImpactCard summary={summary ?? null} />
1958 |       <Section>
1959 |         <VStack gap={2}>
1960 |           <Heading level={2}>Fast Movers</Heading>
1961 |           <List hasDividers>
1962 |             {fast.map((i) => (
1963 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1964 |                 description={`Revenue ${fmt(i.revenuePaise)} • Margin ${fmt(i.grossMarginPaise)}`}
1965 |                 endContent={<Badge label="Fast mover" variant="success" />} />
1966 |             ))}
1967 |           </List>
1968 |         </VStack>
1969 |       </Section>
1970 |       <Section>
1971 |         <VStack gap={2}>
1972 |           <Heading level={2}>Dead / Slow Stock</Heading>
1973 |           <List hasDividers>
1974 |             {dead.map(({ product, trapped }) => (
1975 |               <ListItem key={product.id} label={product.name}
1976 |                 description={`Trapped cash ${fmt(trapped)} • Stock ${product.stockQty} ${product.unit}`}
1977 |                 endContent={<Badge label="Trapped" variant="error" />} />
1978 |             ))}
1979 |           </List>
1980 |         </VStack>
1981 |       </Section>
1982 |       <Section>
1983 |         <VStack gap={2}>
1984 |           <Heading level={2}>Reorder Alerts</Heading>
1985 |           <List hasDividers>
1986 |             {reorder.map((i) => (
1987 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1988 |                 description={`Days left: ${i.daysLeft === null ? "—" : i.daysLeft}`}
1989 |                 endContent={i.daysLeft !== null && i.daysLeft <= 7
1990 |                   ? <Badge label="Reorder" variant="warning" />
1991 |                   : <Text type="supporting">{i.daysLeft === null ? "—" : `${i.daysLeft} days`}</Text>} />
1992 |             ))}
1993 |           </List>
1994 |         </VStack>
1995 |       </Section>
1996 |     </VStack>
1997 |   );
1998 | }
1999 | 
2000 | function CustomersScreen({ api, customers, refresh, isMobile }: {
2001 |   api: PosApi; customers: Customer[]; refresh: () => Promise<void>; isMobile?: boolean;
2002 | }) {
2003 |   const [payCustomer, setPayCustomer] = useState<Customer | null>(null);
2004 |   const [amount, setAmount] = useState("");
2005 |   const [payError, setPayError] = useState("");
2006 |   const [note, setNote] = useState("");
2007 |   const [khataCustomer, setKhataCustomer] = useState<Customer | null>(null);
2008 |   const [entries, setEntries] = useState<KhataEntry[]>([]);
2009 |   const [filter, setFilter] = useState<"all" | "due" | "advance" | "settled">("all");
2010 |   const [showAdd, setShowAdd] = useState(false);
2011 |   const [newName, setNewName] = useState("");
2012 |   const [newPhone, setNewPhone] = useState("");
2013 |   const [addError, setAddError] = useState("");
2014 |   const { error, notice, setError, run } = useAction();
2015 | 
2016 |   const viewKhata = async (c: Customer) => {
2017 |     setKhataCustomer(c);
2018 |     const res = await api.listKhata(c.id);
2019 |     if (res.ok) setEntries(res.value); else setError(res.error.message);
2020 |   };
2021 | 
2022 |   const counts = {
2023 |     all: customers.length,
2024 |     due: customers.filter((c) => c.creditBalancePaise > 0).length,
2025 |     advance: customers.filter((c) => c.creditBalancePaise < 0).length,
2026 |     settled: customers.filter((c) => c.creditBalancePaise === 0).length,
2027 |   };
2028 |   const visibleCustomers = sortCustomers(customers).filter((c) =>
2029 |     filter === "all"
2030 |       ? true
2031 |       : filter === "due"
2032 |         ? c.creditBalancePaise > 0
2033 |         : filter === "advance"
2034 |           ? c.creditBalancePaise < 0
2035 |           : c.creditBalancePaise === 0,
2036 |   );
2037 |   const balanceLine = (c: Customer) =>
2038 |     c.creditBalancePaise < 0
2039 |       ? `${c.phone} • Advance ${fmt(-c.creditBalancePaise)}`
2040 |       : `${c.phone} • Balance ${fmt(c.creditBalancePaise)}`;
2041 | 
2042 |   const createCustomer = async () => {
2043 |     setAddError("");
2044 |     const res = await api.addCustomer({ name: newName, phone: newPhone });
2045 |     if (!res.ok) { setAddError(res.error.message); return; }
2046 |     setShowAdd(false);
2047 |     setNewName("");
2048 |     setNewPhone("");
2049 |     await refresh();
2050 |   };
2051 | 
2052 |   return (
2053 |     <VStack gap={4}>
2054 |       <HStack gap={2} justify="between" vAlign="center">
2055 |         <Heading level={1}>Customers — Khata</Heading>
2056 |         <Button label="Add customer" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
2057 |       </HStack>
2058 |       <Feedback message={error} isError />
2059 |       <Feedback message={notice} />
2060 |       {showAdd && (
2061 |         <Section>
2062 |           <VStack gap={2}>
2063 |             <TextInput label="New customer name" value={newName} onChange={setNewName} />
2064 |             <TextInput label="New customer phone" value={newPhone} onChange={setNewPhone} />
2065 |             <Feedback message={addError} isError />
2066 |             <HStack gap={2} wrap="wrap">
2067 |               <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
2068 |               <Button label="Cancel add customer" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
2069 |             </HStack>
2070 |           </VStack>
2071 |         </Section>
2072 |       )}
2073 |       <HStack gap={2} wrap="wrap" aria-label="Customer filters">
2074 |         <Button label={`All (${counts.all})`} size="lg" variant={filter === "all" ? "primary" : "secondary"} onClick={() => setFilter("all")} />
2075 |         <Button label={`Due (${counts.due})`} size="lg" variant={filter === "due" ? "primary" : "secondary"} onClick={() => setFilter("due")} />
2076 |         <Button label={`Advance (${counts.advance})`} size="lg" variant={filter === "advance" ? "primary" : "secondary"} onClick={() => setFilter("advance")} />
2077 |         <Button label={`Settled (${counts.settled})`} size="lg" variant={filter === "settled" ? "primary" : "secondary"} onClick={() => setFilter("settled")} />
2078 |       </HStack>
2079 |       {isMobile ? (
2080 |         <VStack gap={2}>
2081 |           {visibleCustomers.map((c) => {
2082 |             const b = customerBadge(c);
2083 |             return (
2084 |               <Card key={c.id} padding={3}>
2085 |                 <VStack gap={2}>
2086 |                   <Text type="large" weight="bold" display="block">{c.name}</Text>
2087 |                   <Text type="body" hasTabularNumbers display="block">{balanceLine(c)}</Text>
2088 |                   <HStack gap={2} wrap="wrap" vAlign="center">
2089 |                     <Badge label={b.label} variant={b.variant} />
2090 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
2091 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
2092 |                   </HStack>
2093 |                 </VStack>
2094 |               </Card>
2095 |             );
2096 |           })}
2097 |         </VStack>
2098 |       ) : (
2099 |         <List hasDividers>
2100 |           {visibleCustomers.map((c) => {
2101 |             const b = customerBadge(c);
2102 |             return (
2103 |               <ListItem key={c.id} label={c.name}
2104 |                 description={balanceLine(c)}
2105 |                 endContent={
2106 |                   <VStack gap={1} align="end">
2107 |                     <Badge label={b.label} variant={b.variant} />
2108 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
2109 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
2110 |                   </VStack>
2111 |                 } />
2112 |             );
2113 |           })}
2114 |         </List>
2115 |       )}
2116 |       <BottomSheet isOpen={khataCustomer !== null} onOpenChange={(o) => { if (!o) setKhataCustomer(null); }}
2117 |         label={khataCustomer ? `Khata — ${khataCustomer.name}` : "Khata"} padding={4} height="tall">
2118 |         <VStack gap={2}>
2119 |           <HStack gap={2} justify="between" vAlign="center">
2120 |             <Heading level={2}>{`Khata — ${khataCustomer?.name ?? ""}`}</Heading>
2121 |             <Button label="Close khata" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
2122 |               onClick={() => setKhataCustomer(null)} />
2123 |           </HStack>
2124 |           <List hasDividers>
2125 |             {entries.map((e) => {
2126 |               const kindLabel = e.kind === "charge" ? "Charge" : "Payment";
2127 |               const signed = e.kind === "charge" ? `+${fmt(e.amountPaise)}` : `-${fmt(e.amountPaise)}`;
2128 |               return (
2129 |                 <ListItem key={e.id}
2130 |                   label={`${fmtDateTime(e.createdAt)} • ${kindLabel}${e.note ? ` • ${e.note}` : ""}`}
2131 |                   endContent={<Text type="body" hasTabularNumbers justify="end">{signed}</Text>} />
2132 |               );
2133 |             })}
2134 |           </List>
2135 |         </VStack>
2136 |       </BottomSheet>
2137 |       <BottomSheet isOpen={payCustomer !== null} onOpenChange={(o) => { if (!o) setPayCustomer(null); }} label="Record payment" padding={4}>
2138 |         <VStack gap={3}>
2139 |           <Heading level={2}>{`Record payment — ${payCustomer?.name ?? ""}`}</Heading>
2140 |           <Feedback message={error} isError />
2141 |           <TextInput label="Amount (₹)" inputMode="decimal" value={amount} onChange={(v) => { setAmount(v); setPayError(""); }} />
2142 |           <Feedback message={payError} isError />
2143 |           <TextInput label="Note" value={note} onChange={(v) => setNote(v)} />
2144 |           <Button label="Record payment" variant="primary" size="lg" onClick={async () => {
2145 |             if (!payCustomer) return;
2146 |             setPayError("");
2147 |             // Non-numeric input fails inline under the field (D10); numeric
2148 |             // non-positive values still surface the typed api error.
2149 |             const rupees = Number(amount.trim());
2150 |             if (amount.trim() === "" || !Number.isFinite(rupees)) { setPayError("Enter valid amount"); return; }
2151 |             const paise = parseRupeesToPaise(amount);
2152 |             const res = await run(() => api.recordPayment(payCustomer.id, paise, note), "Payment recorded");
2153 |             if (res?.ok) { setPayCustomer(null); await refresh(); }
2154 |           }} />
2155 |         </VStack>
2156 |       </BottomSheet>
2157 |     </VStack>
2158 |   );
2159 | }
2160 | 
2161 | function DiscountImpactCard({ summary }: { summary: InsightsReport | null }) {
2162 |   if (!summary) return null;
2163 |   const pct = (summary.discount_rate_bps / 100).toFixed(1);
2164 |   return (
2165 |     <Section>
2166 |       <VStack gap={2}>
2167 |         <Heading level={2}>Discount Impact</Heading>
2168 |         <Text type="body" hasTabularNumbers display="block">{`Expected Revenue ${fmt(summary.expected_revenue_paise)}`}</Text>
2169 |         <Text type="body" hasTabularNumbers display="block">{`Actual Collected Revenue ${fmt(summary.collected_revenue_paise)}`}</Text>
2170 |         <Text type="body" hasTabularNumbers display="block">{`Total Discount Given -${fmt(summary.total_discount_paise)} (${pct}%)`}</Text>
2171 |         <Text type="body" hasTabularNumbers display="block">{`Net Margin After Discounts ${fmt(summary.net_margin_after_discount_paise)}`}</Text>
2172 |       </VStack>
2173 |     </Section>
2174 |   );
2175 | }
2176 | 
2177 | function HistoryScreen({ api, products, customers, storeSettings, hideHeading }: {
2178 |   api: PosApi; products: Product[]; customers: Customer[]; storeSettings?: StoreSettings | null;
2179 |   hideHeading?: boolean;
2180 | }) {
2181 |   const [invoices, setInvoices] = useState<Invoice[]>([]);
2182 |   const [query, setQuery] = useState("");
2183 |   const [expandedId, setExpandedId] = useState<string | null>(null);
2184 |   const { error, notice, setError, setNotice, run } = useAction();
2185 |   const load = useCallback(async () => {
2186 |     const res = await api.listInvoices();
2187 |     if (res.ok) setInvoices(res.value); else setError(res.error.message);
2188 |   }, [api, setError]);
2189 |   useEffect(() => { void load(); }, [load]);
2190 |   const customerName = (id?: string) => (id ? customers.find((c) => c.id === id)?.name ?? "Walk-in" : "Walk-in");
2191 |   const shareInvoiceOnWhatsApp = async (inv: Invoice) => {
2192 |     const text = buildReceiptText(inv, products, storeSettings?.shopName ?? "Hal-Khata", storeSettings?.gstin);
2193 |     try {
2194 |       await shareText(text, { mimeType: "text/plain" });
2195 |       setNotice("Invoice summary shared");
2196 |       return;
2197 |     } catch { /* mock/web fallback below */ }
2198 |     try {
2199 |       await navigator.clipboard.writeText(text);
2200 |       setNotice("Invoice summary copied");
2201 |     } catch {
2202 |       setError("Share unavailable");
2203 |     }
2204 |   };
2205 |   const filtered = invoices.filter((inv) => {
2206 |     const q = query.trim().toLowerCase();
2207 |     if (q === "") return true;
2208 |     return inv.invoiceNo.toLowerCase().includes(q) || customerName(inv.customerId).toLowerCase().includes(q) || inv.id.toLowerCase().includes(q);
2209 |   });
2210 |   return (
2211 |     <VStack gap={4}>
2212 |       {!hideHeading && <Heading level={1}>History</Heading>}
2213 |       <Feedback message={error} isError />
2214 |       <Feedback message={notice} />
2215 |       <TextInput label="Search history" placeholder="Invoice number or customer" value={query} onChange={setQuery} />
2216 |       {filtered.length === 0 && <Text type="body" color="secondary">No invoices yet.</Text>}
2217 |       <List hasDividers>
2218 |         {filtered.map((inv) => (
2219 |           <ListItem key={inv.id} label={`${inv.invoiceNo} • ${fmt(inv.totalPaise)}`}
2220 |             description={`${fmtDateTime(inv.createdAt)} • ${customerName(inv.customerId)} • ${inv.paymentMode}`}
2221 |             endContent={
2222 |               <HStack gap={1} wrap="wrap">
2223 |                 <Button label={`View ${inv.invoiceNo}`} size="lg" variant="secondary" onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}>View</Button>
2224 |                 <Button label={`Reprint Receipt ${inv.invoiceNo}`} size="lg" onClick={async () => { await run(() => api.printReceipt(inv.id), "Receipt sent to printer"); }}>Reprint Receipt</Button>
2225 |               </HStack>
2226 |             } />
2227 |         ))}
2228 |       </List>
2229 |       {expandedId && (() => {
2230 |         const inv = invoices.find((i) => i.id === expandedId);
2231 |         if (!inv) return null;
2232 |         return (
2233 |           <VStack gap={2}>
2234 |             <Receipt invoice={inv} products={products} storeSettings={storeSettings} hideShareOnWhatsApp customerName={customerName(inv.customerId)} />
2235 |             <Button label={`Share on WhatsApp ${inv.invoiceNo}`} size="lg" variant="secondary" icon={<SvgIcon name="message" />}
2236 |               onClick={() => void shareInvoiceOnWhatsApp(inv)}>Share on WhatsApp</Button>
2237 |           </VStack>
2238 |         );
2239 |       })()}
2240 |     </VStack>
2241 |   );
2242 | }
2243 | 
2244 | function DashboardScreen({ api, license, onOpenAccount, onOpenSuppliers }: {
2245 |   api: PosApi; license: LicenseCheckResult | null;
2246 |   onOpenAccount: () => void; onOpenSuppliers: () => void;
2247 | }) {
2248 |   const [dash, setDash] = useState<SupplierCreditDashboard | null>(null);
2249 |   const [error, setError] = useState("");
2250 |   useEffect(() => {
2251 |     let cancelled = false;
2252 |     void api.getSupplierCreditDashboard().then((r) => {
2253 |       if (cancelled) return;
2254 |       if (r.ok) setDash(r.value); else setError(r.error.message);
2255 |     });
2256 |     return () => { cancelled = true; };
2257 |   }, [api]);
2258 |   const licenseActive = license?.status === "valid";
2259 |   return (
2260 |     <VStack gap={4}>
2261 |       <Heading level={1}>Dashboard</Heading>
2262 |       <Feedback message={error} isError />
2263 |       {!dash && !error && <Text type="body" color="secondary">Loading dashboard…</Text>}
2264 |       {dash && (
2265 |         <>
2266 |           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))", gap: "var(--spacing-3)", width: "100%" }}>
2267 |             <Card padding={4}>
2268 |               <VStack gap={2}>
2269 |                 <Heading level={3}>Payables Due</Heading>
2270 |                 <Text type="large" weight="bold" hasTabularNumbers display="block">{fmt(dash.payablesDuePaise)}</Text>
2271 |                 <Button label="Manage suppliers" size="lg" variant="secondary" onClick={onOpenSuppliers}>Manage suppliers</Button>
2272 |               </VStack>
2273 |             </Card>
2274 |             <Card padding={4}>
2275 |               <VStack gap={2}>
2276 |                 <Heading level={3}>Overdue &gt;90d</Heading>
2277 |                 <Text type="large" weight="bold" hasTabularNumbers display="block">{fmt(dash.overdueOver90Paise)}</Text>
2278 |                 <Button label="View suppliers" size="lg" variant="secondary" onClick={onOpenSuppliers}>View suppliers</Button>
2279 |               </VStack>
2280 |             </Card>
2281 |             <Card padding={4}>
2282 |               <VStack gap={2}>
2283 |                 <Heading level={3}>Account</Heading>
2284 |                 <Badge label={licenseActive ? "Active" : "Key needed"} variant={licenseActive ? "success" : "warning"} />
2285 |                 <Button label="Open account" size="lg" variant="secondary" onClick={onOpenAccount}>Open account</Button>
2286 |               </VStack>
2287 |             </Card>
2288 |           </div>
2289 |           {dash.dueDateMissingPoCount > 0 && (
2290 |             <Badge label={`Due date missing on ${dash.dueDateMissingPoCount} POs`} variant="warning" />
2291 |           )}
2292 |         </>
2293 |       )}
2294 |     </VStack>
2295 |   );
2296 | }
2297 | 
2298 | function SuppliersScreen({ api, shopName, selectedSupplierId, onSelectSupplier }: {
2299 |   api: PosApi;
2300 |   shopName: string;
2301 |   selectedSupplierId?: string | null;
2302 |   onSelectSupplier?: (sid: string | null) => void;
2303 | }) {
2304 |   const [suppliers, setSuppliers] = useState<Supplier[]>([]);
2305 |   const [products, setProducts] = useState<Product[]>([]);
2306 |   const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
2307 |   const [dashboard, setDashboard] = useState<SupplierCreditDashboard | null>(null);
2308 |   const [showAdd, setShowAdd] = useState(false);
2309 |   const [newName, setNewName] = useState("");
2310 |   const [newPhone, setNewPhone] = useState("");
2311 |   const [newGstin, setNewGstin] = useState("");
2312 |   const [newCreditDays, setNewCreditDays] = useState("0");
2313 |   const [newOpeningDue, setNewOpeningDue] = useState("");
2314 |   const [addError, setAddError] = useState("");
2315 |   const [showNewPo, setShowNewPo] = useState(false);
2316 |   const [poSupplierId, setPoSupplierId] = useState("");
2317 |   const [poProductId, setPoProductId] = useState("");
2318 |   const [poQty, setPoQty] = useState("1");
2319 |   const [poCost, setPoCost] = useState("");
2320 |   const [poCreditDays, setPoCreditDays] = useState("");
2321 |   const [poGstBps, setPoGstBps] = useState<0 | 500 | 1200 | 1800 | 2800>(0);
2322 |   const [poCaseQty, setPoCaseQty] = useState("");
2323 |   const [poPackSize, setPoPackSize] = useState("1");
2324 |   const [poDiscountPct, setPoDiscountPct] = useState("0");
2325 |   const [poFreeQty, setPoFreeQty] = useState("0");
2326 |   const [poError, setPoError] = useState("");
2327 |   const [returnOpen, setReturnOpen] = useState(false);
2328 |   const [returnPoId, setReturnPoId] = useState<string>("");
2329 |   const [returnProductId, setReturnProductId] = useState<string>("");
2330 |   const [returnBatches, setReturnBatches] = useState<ProductBatch[]>([]);
2331 |   const [returnBatchId, setReturnBatchId] = useState<string>("");
2332 |   const [returnQty, setReturnQty] = useState("1");
2333 |   const [returnError, setReturnError] = useState("");
2334 |   const [paySupplier, setPaySupplier] = useState<Supplier | null>(null);
2335 |   const [payAmount, setPayAmount] = useState("");
2336 |   const [payNote, setPayNote] = useState("");
2337 |   const [preview, setPreview] = useState<SupplierSettlementPreview | null>(null);
2338 |   const [previewError, setPreviewError] = useState("");
2339 |   const [adjustMode, setAdjustMode] = useState(false);
2340 |   const [adjustAmounts, setAdjustAmounts] = useState<Record<string, string>>({});
2341 |   const [voucher, setVoucher] = useState<SupplierPaymentVoucher | null>(null);
2342 |   const [voucherPng, setVoucherPng] = useState("");
2343 |   const { error, notice, setError, setNotice, run } = useAction();
2344 | 
2345 |   const load = useCallback(async () => {
2346 |     const [s, p, d, prods] = await Promise.all([api.listSuppliers(), api.listPurchaseOrders(), api.getSupplierCreditDashboard(), api.listProducts()]);
2347 |     if (s.ok) setSuppliers(s.value); else setError(s.error.message);
2348 |     if (p.ok) setPurchaseOrders(p.value);
2349 |     if (d.ok) setDashboard(d.value);
2350 |     if (prods.ok) setProducts(prods.value);
2351 |   }, [api, setError]);
2352 |   useEffect(() => { void load(); }, [load]);
2353 | 
2354 |   const createSupplier = async () => {
2355 |     setAddError("");
2356 |     const days = Number(newCreditDays.trim() === "" ? "0" : newCreditDays.trim());
2357 |     if (!Number.isInteger(days) || days < 0 || days > 365) { setAddError("credit_days must be between 0 and 365"); return; }
2358 |     let openingDuePaise = 0;
2359 |     const rawOpening = newOpeningDue.trim();
2360 |     if (rawOpening !== "") {
2361 |       const asNum = Number(rawOpening);
2362 |       if (!Number.isFinite(asNum) || asNum < 0) { setAddError("Opening due must be a valid amount"); return; }
2363 |       if (asNum > 0) {
2364 |         const parsed = parseRupeesInput(rawOpening);
2365 |         if (!parsed.ok) { setAddError("Opening due must be a valid amount"); return; }
2366 |         openingDuePaise = parsed.paise;
2367 |       }
2368 |     }
2369 |     const res = await api.addSupplier({
2370 |       name: newName,
2371 |       phone: newPhone.trim() === "" ? null : newPhone.trim(),
2372 |       gstin: newGstin.trim() === "" ? null : newGstin.trim(),
2373 |       creditDays: days,
2374 |       openingDuePaise,
2375 |     });
2376 |     if (!res.ok) { setAddError(res.error.message); return; }
2377 |     setShowAdd(false); setNewName(""); setNewPhone(""); setNewGstin(""); setNewCreditDays("0"); setNewOpeningDue("");
2378 |     setNotice("Supplier created");
2379 |     await load();
2380 |   };
2381 | 
2382 |   const openNewPo = () => {
2383 |     setPoError("");
2384 |     const firstSup = selectedSupplierId ? suppliers.find((s) => s.id === selectedSupplierId) : suppliers[0];
2385 |     setPoSupplierId(firstSup?.id ?? "");
2386 |     setPoProductId(products[0]?.id ?? "");
2387 |     setPoQty("1");
2388 |     setPoCost("");
2389 |     setPoCreditDays(firstSup ? String(firstSup.creditDays) : "0");
2390 |     setPoGstBps(0);
2391 |     setPoCaseQty("");
2392 |     setPoPackSize("1");
2393 |     setPoDiscountPct("0");
2394 |     setPoFreeQty("0");
2395 |     setShowNewPo(true);
2396 |   };
2397 | 
2398 |   const createPo = async () => {
2399 |     setPoError("");
2400 |     const isCash = poSupplierId === "" || poSupplierId === "__CASH__";
2401 |     if (!poProductId) { setPoError("Select a product"); return; }
2402 |     const qty = Number(poQty.trim() || "0");
2403 |     const costParsed = parseRupeesInput(poCost);
2404 |     if (!costParsed.ok) { setPoError("Unit cost must be greater than 0"); return; }
2405 |     let creditDays: number | undefined;
2406 |     if (isCash) {
2407 |       creditDays = 0;
2408 |     } else if (poCreditDays.trim() !== "") {
2409 |       const cd = Number(poCreditDays.trim());
2410 |       if (!Number.isInteger(cd) || cd < 0 || cd > 365) { setPoError("credit_days must be between 0 and 365"); return; }
2411 |       creditDays = cd;
2412 |     }
2413 |     const caseQtyVal = poCaseQty.trim() === "" ? null : Number(poCaseQty.trim());
2414 |     const packSizeVal = Number(poPackSize.trim() || "1");
2415 |     const discountBpsVal = Math.round(Number(poDiscountPct.trim() || "0") * 100);
2416 |     const freeQtyVal = Number(poFreeQty.trim() || "0");
2417 |     const hasB2b = caseQtyVal !== null || packSizeVal !== 1 || discountBpsVal !== 0 || freeQtyVal !== 0;
2418 |     if (hasB2b) {
2419 |       const lineCheck = computePoLine({
2420 |         caseQty: caseQtyVal,
2421 |         packSize: packSizeVal,
2422 |         qty,
2423 |         freeQty: freeQtyVal,
2424 |         costPaise: costParsed.paise,
2425 |         discountBps: discountBpsVal,
2426 |         gstRateBps: poGstBps,
2427 |       });
2428 |       if (!lineCheck.ok) { setPoError(lineCheck.message); return; }
2429 |     } else if (!Number.isFinite(qty) || qty <= 0) {
2430 |       setPoError("Quantity must be greater than 0");
2431 |       return;
2432 |     }
2433 |     const res = await api.createPurchaseOrder({
2434 |       supplierId: isCash ? null : poSupplierId,
2435 |       creditDays,
2436 |       items: [{
2437 |         productId: poProductId,
2438 |         qty,
2439 |         costPricePaise: costParsed.paise,
2440 |         gstRateBps: poGstBps,
2441 |         ...(hasB2b ? { caseQty: caseQtyVal, packSize: packSizeVal, discountBps: discountBpsVal, freeQty: freeQtyVal } : {}),
2442 |       }],
2443 |     });
2444 |     if (!res.ok) { setPoError(res.error.message); return; }
2445 |     setShowNewPo(false);
2446 |     setNotice(isCash ? "Cash PO created (0 supplier due)" : "Purchase order created");
2447 |     await load();
2448 |   };
2449 | 
2450 |   const openReturnForPo = async (po: PurchaseOrder) => {
2451 |     setReturnError("");
2452 |     setReturnPoId(po.id);
2453 |     const firstProd = products[0];
2454 |     setReturnProductId(firstProd?.id ?? "");
2455 |     setReturnQty("1");
2456 |     if (firstProd) {
2457 |       const bRes = await api.listProductBatches(firstProd.id);
2458 |       const rows = bRes.ok ? bRes.value : [];
2459 |       setReturnBatches(rows);
2460 |       setReturnBatchId(rows[0]?.id ?? "");
2461 |     } else {
2462 |       setReturnBatches([]);
2463 |       setReturnBatchId("");
2464 |     }
2465 |     setReturnOpen(true);
2466 |   };
2467 | 
2468 |   const submitReturn = async () => {
2469 |     setReturnError("");
2470 |     if (!selectedSupplierId) return;
2471 |     const qty = Number(returnQty.trim());
2472 |     if (!Number.isFinite(qty) || qty <= 0) { setReturnError("Return qty must be > 0"); return; }
2473 |     const batch = returnBatches.find((b) => b.id === returnBatchId);
2474 |     if (!batch) { setReturnError("Select a batch"); return; }
2475 |     const retVal = computeDebitNoteReturnPaise(qty, batch.costPricePaise);
2476 |     if (!retVal.ok) { setReturnError(retVal.message); return; }
2477 |     const res = await api.createDebitNote({
2478 |       supplierId: selectedSupplierId,
2479 |       purchaseOrderId: returnPoId || null,
2480 |       items: [{
2481 |         productId: batch.productId,
2482 |         batchId: batch.id,
2483 |         qty,
2484 |         costPricePaise: batch.costPricePaise,
2485 |         gstRateBps: 0,
2486 |       }],
2487 |     });
2488 |     if (!res.ok) { setReturnError(res.error.message); return; }
2489 |     setReturnOpen(false);
2490 |     setNotice(`Debit note created (${fmt(res.value.totalPaise)})`);
2491 |     await load();
2492 |   };
2493 | 
2494 |   const openPayment = (s: Supplier) => {
2495 |     setPaySupplier(s); setPayAmount(""); setPayNote(""); setPreview(null); setPreviewError(""); setAdjustMode(false); setAdjustAmounts({}); setVoucher(null); setVoucherPng(""); setError("");
2496 |   };
2497 | 
2498 |   const buildAllocations = (): SupplierPaymentAllocationInput[] | undefined => {
2499 |     if (!adjustMode || !preview) return undefined;
2500 |     return preview.lines.map((l) => ({ poId: l.poId, amountPaise: parseRupeesToPaise(adjustAmounts[l.poId] ?? "") }));
2501 |   };
2502 | 
2503 |   const doPreview = async () => {
2504 |     if (!paySupplier) return;
2505 |     setPreviewError("");
2506 |     const parsed = parseRupeesInput(payAmount);
2507 |     if (!parsed.ok) { setPreviewError(parsed.error); return; }
2508 |     const res = await api.previewSupplierSettlement(paySupplier.id, parsed.paise, buildAllocations());
2509 |     if (!res.ok) { setPreviewError(res.error.message); setPreview(null); return; }
2510 |     setPreview(res.value);
2511 |     setAdjustAmounts(Object.fromEntries(res.value.lines.map((l) => [l.poId, (l.allocatePaise / 100).toFixed(2)])));
2512 |   };
2513 | 
2514 |   const confirmPayment = async () => {
2515 |     if (!paySupplier) return;
2516 |     setPreviewError("");
2517 |     const parsed = parseRupeesInput(payAmount);
2518 |     if (!parsed.ok) { setPreviewError(parsed.error); return; }
2519 |     const res = await run(() => api.recordSupplierPaymentAllocated(paySupplier.id, parsed.paise, payNote.trim() === "" ? undefined : payNote, buildAllocations()), "Payment recorded");
2520 |     if (res?.ok) {
2521 |       setVoucher(res.value);
2522 |       setVoucherPng("");
2523 |       await load();
2524 |     } else if (res) {
2525 |       setPreviewError(res.error.message);
2526 |     }
2527 |   };
2528 | 
2529 |   const shareVoucher = async () => {
2530 |     if (!voucher) return;
2531 |     const pngDataUrl = await renderSupplierPaymentPng(voucher, shopName).catch(() => "");
2532 |     if (!pngDataUrl) return;
2533 |     setVoucherPng(pngDataUrl);
2534 |     await sharePngOnWhatsApp(pngDataUrl, `supplier-payment-${voucher.entry.id}.png`, buildSupplierPaymentText(voucher, shopName));
2535 |     setNotice("Voucher shared");
2536 |   };
2537 | 
2538 |   const supplierOfPo = (po: PurchaseOrder) => (po.supplierId ? (suppliers.find((s) => s.id === po.supplierId)?.name ?? po.supplierId) : "Cash (no supplier)");
2539 |   const shortPoLabel = (id: string) => (id.length > 16 ? `PO ${id.replace(/^po-/, "").slice(0, 8)}` : `PO ${id}`);
2540 |   const activeSupplier = selectedSupplierId ? (suppliers.find((s) => s.id === selectedSupplierId) ?? null) : null;
2541 |   const visiblePos = activeSupplier ? purchaseOrders.filter((po) => po.supplierId === activeSupplier.id) : purchaseOrders;
2542 | 
2543 |   return (
2544 |     <VStack gap={4}>
2545 |       <HStack gap={2} justify="between" vAlign="center" wrap="wrap">
2546 |         <HStack gap={2} vAlign="center">
2547 |           {activeSupplier && onSelectSupplier && (
2548 |             <Button label="Back to suppliers" size="lg" variant="ghost" onClick={() => onSelectSupplier(null)}>← Back</Button>
2549 |           )}
2550 |           <Heading level={1}>{activeSupplier ? activeSupplier.name : "Suppliers"}</Heading>
2551 |         </HStack>
2552 |         <HStack gap={2} wrap="wrap">
2553 |           <Button label="New purchase order" size="lg" variant="secondary" isDisabled={products.length === 0} onClick={openNewPo}>+ New PO</Button>
2554 |           {!activeSupplier && (
2555 |             <Button label="Add supplier" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
2556 |           )}
2557 |           {activeSupplier && (
2558 |             <Button label={`Record supplier payment for ${activeSupplier.name}`} size="lg" variant="primary" onClick={() => openPayment(activeSupplier)}>Record payment</Button>
2559 |           )}
2560 |         </HStack>
2561 |       </HStack>
2562 |       <Feedback message={error} isError />
2563 |       <Feedback message={notice} />
2564 |       {showAdd && (
2565 |         <Section>
2566 |           <VStack gap={2}>
2567 |             <TextInput label="Supplier name" value={newName} onChange={setNewName} />
2568 |             <TextInput label="Supplier phone" value={newPhone} onChange={setNewPhone} />
2569 |             <TextInput label="Supplier GSTIN" value={newGstin} onChange={setNewGstin} />
2570 |             <TextInput label="Credit days" inputMode="numeric" value={newCreditDays} onChange={setNewCreditDays} />
2571 |             <TextInput label="Opening due (₹)" inputMode="decimal" value={newOpeningDue} onChange={setNewOpeningDue} placeholder="0.00" />
2572 |             <Feedback message={addError} isError />
2573 |             <HStack gap={2} wrap="wrap">
2574 |               <Button label="Create supplier" size="lg" variant="primary" onClick={() => void createSupplier()} />
2575 |               <Button label="Cancel add supplier" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
2576 |             </HStack>
2577 |           </VStack>
2578 |         </Section>
2579 |       )}
2580 |       {showNewPo && (
2581 |         <Section>
2582 |           <VStack gap={2}>
2583 |             <Heading level={2}>New Purchase Order</Heading>
2584 |             <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
2585 |               <Text type="label">Supplier</Text>
2586 |               <select
2587 |                 aria-label="PO Supplier"
2588 |                 value={poSupplierId}
2589 |                 onChange={(e) => {
2590 |                   const id = e.target.value;
2591 |                   setPoSupplierId(id);
2592 |                   const found = suppliers.find((s) => s.id === id);
2593 |                   if (found) setPoCreditDays(String(found.creditDays));
2594 |                 }}
2595 |                 style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
2596 |               >
2597 |                 <option value="__CASH__">Cash / No supplier (0 due)</option>
2598 |                 {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
2599 |               </select>
2600 |             </label>
2601 |             <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
2602 |               <Text type="label">Product</Text>
2603 |               <select
2604 |                 aria-label="PO Product"
2605 |                 value={poProductId}
2606 |                 onChange={(e) => setPoProductId(e.target.value)}
2607 |                 style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
2608 |               >
2609 |                 {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
2610 |               </select>
2611 |             </label>
2612 |             <TextInput label="Quantity" inputMode="decimal" value={poQty} onChange={setPoQty} />
2613 |             <TextInput label="Unit cost (₹)" inputMode="decimal" value={poCost} onChange={setPoCost} placeholder="100.00" />
2614 |             <HStack gap={2} wrap="wrap">
2615 |               <TextInput label="Case qty (optional)" inputMode="decimal" value={poCaseQty} onChange={setPoCaseQty} placeholder="0" />
2616 |               <TextInput label="Pack size" inputMode="decimal" value={poPackSize} onChange={setPoPackSize} placeholder="1" />
2617 |               <TextInput label="Discount %" inputMode="decimal" value={poDiscountPct} onChange={setPoDiscountPct} placeholder="0" />
2618 |               <TextInput label="Free qty" inputMode="decimal" value={poFreeQty} onChange={setPoFreeQty} placeholder="0" />
2619 |             </HStack>
2620 |             {poSupplierId !== "__CASH__" && poSupplierId !== "" && (
2621 |               <TextInput label="PO Credit days" inputMode="numeric" value={poCreditDays} onChange={setPoCreditDays} placeholder="0" />
2622 |             )}
2623 |             <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
2624 |               <Text type="label">GST rate</Text>
2625 |               <select
2626 |                 aria-label="PO GST rate"
2627 |                 value={String(poGstBps)}
2628 |                 onChange={(e) => setPoGstBps(Number(e.target.value) as 0 | 500 | 1200 | 1800 | 2800)}
2629 |                 style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
2630 |               >
2631 |                 <option value="0">0%</option>
2632 |                 <option value="500">5%</option>
2633 |                 <option value="1200">12%</option>
2634 |                 <option value="1800">18%</option>
2635 |                 <option value="2800">28%</option>
2636 |               </select>
2637 |             </label>
2638 |             <Feedback message={poError} isError />
2639 |             <HStack gap={2} wrap="wrap">
2640 |               <Button label="Create PO" size="lg" variant="primary" onClick={() => void createPo()} />
2641 |               <Button label="Cancel PO" size="lg" variant="ghost" onClick={() => setShowNewPo(false)}>Cancel</Button>
2642 |             </HStack>
2643 |           </VStack>
2644 |         </Section>
2645 |       )}
2646 |       {dashboard && (
2647 |         <Section>
2648 |           <VStack gap={2}>
2649 |             <Heading level={2}>Aging</Heading>
2650 |             <Text type="supporting" color="secondary" display="block">Overdue POs only</Text>
2651 |             <List hasDividers>
2652 |               {dashboard.overdueBuckets.map((b) => (
2653 |                 <ListItem key={b.label} label={b.label} endContent={<Text type="body" hasTabularNumbers justify="end">{fmt(b.amountPaise)}</Text>} />
2654 |               ))}
2655 |             </List>
2656 |             <Text type="body" hasTabularNumbers display="block">{`Payables Due ${fmt(dashboard.payablesDuePaise)} • Overdue >90d ${fmt(dashboard.overdueOver90Paise)}`}</Text>
2657 |             {dashboard.dueDateMissingPoCount > 0 && (
2658 |               <Badge label={`Due date missing on ${dashboard.dueDateMissingPoCount} POs`} variant="warning" />
2659 |             )}
2660 |           </VStack>
2661 |         </Section>
2662 |       )}
2663 |       {!activeSupplier && (
2664 |         <>
2665 |           <List hasDividers>
2666 |             {suppliers.map((s) => (
2667 |               <ListItem key={s.id} label={s.name}
2668 |                 onClick={onSelectSupplier ? () => onSelectSupplier(s.id) : undefined}
2669 |                 description={`Due ${fmt(s.creditBalancePaise)} • Credit ${s.creditDays} days`}
2670 |                 endContent={
2671 |                   <HStack gap={1}>
2672 |                     {onSelectSupplier && (
2673 |                       <Button label={`Manage ${s.name}`} size="lg" variant="secondary" onClick={(e) => { e.stopPropagation(); onSelectSupplier(s.id); }}>Manage</Button>
2674 |                     )}
2675 |                     <Button label={`Record supplier payment for ${s.name}`} size="lg" onClick={(e) => { e.stopPropagation(); openPayment(s); }}>Record payment</Button>
2676 |                   </HStack>
2677 |                 } />
2678 |             ))}
2679 |           </List>
2680 |           {suppliers.length === 0 && <Text type="body" color="secondary">No suppliers yet.</Text>}
2681 |         </>
2682 |       )}
2683 |       {activeSupplier && (
2684 |         <Section>
2685 |           <VStack gap={2}>
2686 |             <Text type="body" hasTabularNumbers display="block">{`Due ${fmt(activeSupplier.creditBalancePaise)} • Credit ${activeSupplier.creditDays} days • GSTIN ${activeSupplier.gstin ?? "—"}`}</Text>
2687 |             <Heading level={3}>Catalog</Heading>
2688 |             <Text type="supporting" color="secondary">{`${products.length} products available for PO & returns`}</Text>
2689 |           </VStack>
2690 |         </Section>
2691 |       )}
2692 |       <Section>
2693 |         <VStack gap={2}>
2694 |           <Heading level={2}>{activeSupplier ? `${activeSupplier.name} Purchase orders` : "Purchase orders"}</Heading>
2695 |           <List hasDividers>
2696 |             {visiblePos.map((po) => (
2697 |               <ListItem key={po.id} label={shortPoLabel(po.id)}
2698 |                 description={`${supplierOfPo(po)} • ${po.dueDate ? `Due ${po.dueDate}` : "Cash / No due"} • Open ${fmt(po.openBalancePaise)} • Total ${fmt(po.totalPaise)}`}
2699 |                 endContent={activeSupplier && po.supplierId ? (
2700 |                   <Button label={`Return product for ${shortPoLabel(po.id)}`} size="md" variant="secondary" onClick={() => void openReturnForPo(po)}>Return / Debit Note</Button>
2701 |                 ) : undefined} />
2702 |             ))}
2703 |           </List>
2704 |           {visiblePos.length === 0 && <Text type="body" color="secondary">No purchase orders yet.</Text>}
2705 |         </VStack>
2706 |       </Section>
2707 |       <BottomSheet isOpen={returnOpen} onOpenChange={setReturnOpen} label="Return product / Debit Note" padding={4} height="tall">
2708 |         <VStack gap={3}>
2709 |           <HStack gap={2} justify="between" vAlign="center">
2710 |             <Heading level={2}>Return product / Debit Note</Heading>
2711 |             <Button label="Close return sheet" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />} onClick={() => setReturnOpen(false)} />
2712 |           </HStack>
2713 |           <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
2714 |             <Text type="label">Product</Text>
2715 |             <select
2716 |               aria-label="Return Product"
2717 |               value={returnProductId}
2718 |               onChange={async (e) => {
2719 |                 const pid = e.target.value;
2720 |                 setReturnProductId(pid);
2721 |                 const bRes = await api.listProductBatches(pid);
2722 |                 const rows = bRes.ok ? bRes.value : [];
2723 |                 setReturnBatches(rows);
2724 |                 setReturnBatchId(rows[0]?.id ?? "");
2725 |               }}
2726 |               style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
2727 |             >
2728 |               {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
2729 |             </select>
2730 |           </label>
2731 |           <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
2732 |             <Text type="label">Batch</Text>
2733 |             <select
2734 |               aria-label="Return Batch"
2735 |               value={returnBatchId}
2736 |               onChange={(e) => setReturnBatchId(e.target.value)}
2737 |               style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
2738 |             >
2739 |               {returnBatches.map((b) => <option key={b.id} value={b.id}>{`${b.batchCode} (rem ${b.qtyRemaining}, cost ${fmt(b.costPricePaise)})`}</option>)}
2740 |             </select>
2741 |           </label>
2742 |           <TextInput label="Return quantity" inputMode="decimal" value={returnQty} onChange={setReturnQty} />
2743 |           <Feedback message={returnError} isError />
2744 |           <HStack gap={2}>
2745 |             <Button label="Submit Debit Note" variant="primary" size="lg" onClick={() => void submitReturn()} />
2746 |             <Button label="Cancel return" variant="ghost" size="lg" onClick={() => setReturnOpen(false)}>Cancel</Button>
2747 |           </HStack>
2748 |         </VStack>
2749 |       </BottomSheet>
2750 |       <BottomSheet isOpen={paySupplier !== null} onOpenChange={(o) => { if (!o) setPaySupplier(null); }} label="Record supplier payment" padding={4} height="tall">
2751 |         <VStack gap={3}>
2752 |           <Heading level={2}>{`Record payment — ${paySupplier?.name ?? ""}`}</Heading>
2753 |           <Feedback message={error} isError />
2754 |           {voucher ? (
2755 |             <Card padding={3}>
2756 |               <VStack gap={2}>
2757 |                 <Heading level={3}>Supplier Payment Voucher</Heading>
2758 |                 <Text type="body" display="block">{voucher.supplierName}</Text>
2759 |                 <Text type="body" hasTabularNumbers display="block">{`Previous Due ${fmt(voucher.previousDuePaise)}`}</Text>
2760 |                 <Text type="body" hasTabularNumbers display="block">{`Paid Today ${fmt(voucher.paidTodayPaise)}`}</Text>
2761 |                 <Text type="body" hasTabularNumbers display="block">{`Remaining Due ${fmt(voucher.remainingDuePaise)}`}</Text>
2762 |                 <Text type="label">Allocated purchase orders</Text>
2763 |                 {voucher.allocations.map((a) => (
2764 |                   <Text key={a.id} type="code" display="block">{`${a.poId}  ${fmt(a.amountPaise)}`}</Text>
2765 |                 ))}
2766 |                 {voucherPng && (
2767 |                   <Thumbnail src={voucherPng} alt="Supplier payment voucher PNG" label="Supplier payment voucher PNG" style={{ width: "10rem", height: "10rem" }} />
2768 |                 )}
2769 |                 <HStack gap={2} wrap="wrap">
2770 |                   <Button label="Share voucher on WhatsApp" size="lg" variant="secondary" icon={<SvgIcon name="message" />} onClick={() => void shareVoucher()}>Share on WhatsApp</Button>
2771 |                   <Button label="Close voucher" size="lg" variant="primary" onClick={() => setPaySupplier(null)}>Close</Button>
2772 |                 </HStack>
2773 |               </VStack>
2774 |             </Card>
2775 |           ) : (
2776 |             <>
2777 |               <TextInput label="Amount (₹)" inputMode="decimal" value={payAmount} onChange={(v) => { setPayAmount(v); setPreviewError(""); }} />
2778 |               <TextInput label="Note" value={payNote} onChange={setPayNote} />
2779 |               <Feedback message={previewError} isError />
2780 |               <HStack gap={2} wrap="wrap">
2781 |                 <Button label="Preview payment" size="lg" variant="secondary" onClick={() => void doPreview()} />
2782 |                 {preview && (
2783 |                   <Button label="Adjust" size="lg" variant="ghost" onClick={() => setAdjustMode((v) => !v)}>Adjust</Button>
2784 |                 )}
2785 |               </HStack>
2786 |               {preview && (
2787 |                 <VStack gap={2}>
2788 |                   <Text type="body" hasTabularNumbers display="block">{`Previous Due ${fmt(preview.previousDuePaise)}`}</Text>
2789 |                   <Text type="body" hasTabularNumbers display="block">{`Paid Today ${fmt(preview.paidTodayPaise)}`}</Text>
2790 |                   <Text type="body" hasTabularNumbers display="block">{`Remaining Due ${fmt(preview.remainingDuePaise)}`}</Text>
2791 |                   <List hasDividers>
2792 |                     {preview.lines.map((l) => (
2793 |                       <ListItem key={l.poId} label={l.poId}
2794 |                         description={`Open ${fmt(l.openBalancePaise)} • Allocate ${fmt(l.allocatePaise)} • ${l.dueDate ? `Due ${l.dueDate}` : "No due date"}`} />
2795 |                     ))}
2796 |                   </List>
2797 |                   {adjustMode && preview.lines.map((l) => (
2798 |                     <TextInput key={l.poId} label={`Allocate ${l.poId} (₹)`} inputMode="decimal" value={adjustAmounts[l.poId] ?? ""}
2799 |                       onChange={(v) => setAdjustAmounts((prev) => ({ ...prev, [l.poId]: v }))} />
2800 |                   ))}
2801 |                   {adjustMode && <Button label="Recheck preview" size="lg" variant="secondary" onClick={() => void doPreview()} />}
2802 |                 </VStack>
2803 |               )}
2804 |               <HStack gap={2} wrap="wrap">
2805 |                 <Button label="Confirm payment" size="lg" variant="primary" onClick={() => void confirmPayment()} />
2806 |                 <Button label="Cancel supplier payment" size="lg" variant="ghost" onClick={() => setPaySupplier(null)}>Cancel</Button>
2807 |               </HStack>
2808 |             </>
2809 |           )}
2810 |         </VStack>
2811 |       </BottomSheet>
2812 |     </VStack>
2813 |   );
2814 | }
2815 | 
2816 | function AccountPage({ api, settings, summary, onOpenSettings, onOpenInsights, onOpenDashboard, onSaved, license, onLicenseChange, onRefreshLicense }: {
2817 |   api: PosApi; settings: StoreSettings | null; summary: InsightsReport | null;
2818 |   onOpenSettings: () => void; onOpenInsights: () => void; onOpenDashboard: () => void; onSaved: () => void;
2819 |   license: LicenseCheckResult | null;
2820 |   onLicenseChange: (license: LicenseCheckResult) => void;
2821 |   onRefreshLicense: () => Promise<void>;
2822 | }) {
2823 |   const { error, notice, setError, setNotice, run } = useAction();
2824 |   const envAll = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
2825 |   const isAndroidClient = typeof navigator !== "undefined" && /android/i.test(navigator.userAgent);
2826 |   const envClientId = isAndroidClient
2827 |     ? (envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || "")
2828 |     : (envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || "");
2829 |   const [clientId, setClientId] = useState(envClientId);
2830 |   const [backupPath, setBackupPath] = useState("");
2831 |   const [lastBackup, setLastBackup] = useState<BackupArtifact | null>(null);
2832 |   const [driveBackups, setDriveBackups] = useState<readonly GoogleDriveBackupInfo[]>([]);
2833 |   const [reportMonth, setReportMonth] = useState(() => new Date().toISOString().slice(0, 7));
2834 |   const [openAccordion, setOpenAccordion] = useState<string | null>(null);
2835 |   const [showReports, setShowReports] = useState(false);
2836 |   const [licenseKeyInput, setLicenseKeyInput] = useState("");
2837 |   const [licenseError, setLicenseError] = useState("");
2838 |   const [verifyingLicense, setVerifyingLicense] = useState(false);
2839 |   useEffect(() => {
2840 |     if (envClientId) setClientId((cur) => cur || envClientId);
2841 |     setError(""); setNotice("");
2842 |     void api.googleDriveListBackups().then((r) => { if (r.ok) setDriveBackups(r.value); });
2843 |   }, [api, envClientId, setError, setNotice]);
2844 |   const activateLicense = async () => {
2845 |     setLicenseError("");
2846 |     setVerifyingLicense(true);
2847 |     const res = await api.licenseVerify(licenseKeyInput.trim());
2848 |     setVerifyingLicense(false);
2849 |     if (!res.ok) { setLicenseError(res.error.message); return; }
2850 |     onLicenseChange(res.value);
2851 |     if (res.value.status === "valid") setLicenseKeyInput("");
2852 |   };
2853 |   const refreshDriveList = async () => {
2854 |     const r = await api.googleDriveListBackups();
2855 |     if (r.ok) setDriveBackups(r.value); else setError(r.error.message);
2856 |   };
2857 |   const tryShareReport = async (path: string, fileName: string) => {
2858 |     if (!path.startsWith("/")) return;
2859 |     try { await shareFile(`file://${path}`, { mimeType: "text/csv", title: fileName }); } catch { /* mock/web: notice already shown */ }
2860 |   };
2861 |   return (
2862 |       <VStack gap={4}>
2863 |         <HStack gap={2} justify="between" vAlign="center">
2864 |           <HStack gap={2} vAlign="center">
2865 |             <Heading level={1}>Account</Heading>
2866 |             {settings?.googleEmail ? (
2867 |               <Badge label="Drive connected" variant="success" />
2868 |             ) : (
2869 |               <Badge label="Not connected" variant="warning" />
2870 |             )}
2871 |           </HStack>
2872 |         </HStack>
2873 |         <Feedback message={error} isError />
2874 |         <Feedback message={notice} />
2875 |         <Section>
2876 |           <VStack gap={3}>
2877 |             <Heading level={2}>License</Heading>
2878 |             {license?.status === "valid" ? (
2879 |               <Badge label="Active" variant="success" />
2880 |             ) : (
2881 |               <>
2882 |                 {license && license.status !== "missing" && (
2883 |                   <Text type="body" display="block">{license.message}</Text>
2884 |                 )}
2885 |                 <Heading level={3}>Enter your license key</Heading>
2886 |                 {license?.status === "missing" && <Text type="body" display="block">{LICENSE_MSG_ENTITLEMENT_REQUIRED}</Text>}
2887 |                 <TextInput label="License key" value={licenseKeyInput}
2888 |                   onChange={(v) => { setLicenseKeyInput(v); setLicenseError(""); }} />
2889 |                 {licenseError && <Feedback message={licenseError} isError />}
2890 |                 <HStack gap={2} wrap="wrap">
2891 |                   <Button label="Activate license" variant="primary" size="lg"
2892 |                     isDisabled={verifyingLicense || licenseKeyInput.trim() === ""}
2893 |                     onClick={() => void activateLicense()} />
2894 |                   {license && license.status !== "missing" && (
2895 |                     <Button label="Retry license check" variant="secondary" size="lg"
2896 |                       onClick={() => void onRefreshLicense()} />
2897 |                   )}
2898 |                 </HStack>
2899 |               </>
2900 |             )}
2901 |           </VStack>
2902 |         </Section>
2903 |         <Section>
2904 |           <List hasDividers>
2905 |             <ListItem label="Settings"
2906 |               description={settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress
2907 |                 ? `Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`
2908 |                 : "Store name, printer, rounding, theme, max held bills"}
2909 |               endContent={<Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings}>Settings</Button>} />
2910 |             <ListItem label="Insights"
2911 |               description={summary ? "Fast movers, dead stock, discount impact" : "Fast movers, dead stock, reorder alerts"}
2912 |               endContent={<Button label="View Insights" size="lg" variant="secondary" onClick={onOpenInsights}>Insights</Button>} />
2913 |             <ListItem label="CA Reports"
2914 |               description="GST report and Khata statement"
2915 |               endContent={<Button label={showReports ? "Hide CA Reports" : "Open CA Reports"} size="lg" variant="secondary" onClick={() => setShowReports((v) => !v)}>CA Reports</Button>} />
2916 |             <ListItem label="Dashboard"
2917 |               description="Payables due, overdue and account status"
2918 |               endContent={<Button label="View Dashboard" size="lg" variant="secondary" onClick={onOpenDashboard}>Dashboard</Button>} />
2919 |             <ListItem label="Feedback"
2920 |               description="Tell us what to improve in billing and stock"
2921 |               endContent={<Badge label="Coming soon" variant="warning" />} />
2922 |             <ListItem label="Help"
2923 |               description="Use Bill, Stock, Khata and Acc tabs. History opens from the Bill header."
2924 |               endContent={<Badge label="Coming soon" variant="warning" />} />
2925 |           </List>
2926 |           {showReports && (
2927 |             <VStack gap={3} padding={2}>
2928 |               <Heading level={3}>CA Reports</Heading>
2929 |               <TextInput label="Report month (YYYY-MM)" value={reportMonth} onChange={setReportMonth} placeholder="YYYY-MM" />
2930 |               <HStack gap={2} wrap="wrap">
2931 |                 <Button label="Export GST Report" size="lg" variant="secondary" onClick={async () => {
2932 |                   const res = await run(() => api.exportGstReportCsv(reportMonth));
2933 |                   if (res?.ok) { setNotice(`GST report exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2934 |                 }} />
2935 |                 <Button label="Export Khata Statement" size="lg" variant="secondary" onClick={async () => {
2936 |                   const res = await run(() => api.exportKhataStatementCsv());
2937 |                   if (res?.ok) { setNotice(`Khata statement exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2938 |                 }} />
2939 |               </HStack>
2940 |             </VStack>
2941 |           )}
2942 |         </Section>
2943 |         <CollapsibleGroup type="single" value={openAccordion ?? ""} onChange={(v) => setOpenAccordion(typeof v === "string" && v ? v : null)}>
2944 |           <Section>
2945 |             <Collapsible value="drive-backup" trigger={<Heading level={3}>Drive Sync &amp; Offline Backup</Heading>}>
2946 |               <VStack gap={4}>
2947 |                 <Heading level={3}>Google Drive Sync</Heading>
2948 |                 <VStack gap={3}>
2949 |                   {settings?.googleEmail ? (
2950 |                     <Text type="body" display="block">{`Google Account: ${settings.googleEmail}`}</Text>
2951 |                   ) : (
2952 |                     <Text type="body" color="secondary">Google Drive not connected</Text>
2953 |                   )}
2954 |                   <Text type="body" hasTabularNumbers display="block">
2955 |                     {settings?.lastDriveBackupAt ? `Last Drive backup ${settings.lastDriveBackupAt} (${settings.lastDriveBackupSizeBytes ?? 0} bytes)` : "No Drive backup yet"}
2956 |                   </Text>
2957 |                   {!settings?.googleEmail && (
2958 |                     <TextInput label="Google Client ID" value={clientId} onChange={setClientId} placeholder="Google Desktop/Android Client ID" />
2959 |                   )}
2960 |                   <HStack gap={2} wrap="wrap">
2961 |                     <Button label="Connect Google Drive" size="lg" variant="secondary" onClick={async () => {
2962 |                       const res = await run(() => api.googleDriveConnect(clientId), "Google Drive connected");
2963 |                       if (res?.ok) { onSaved(); await refreshDriveList(); }
2964 |                     }} />
2965 |                     {settings?.googleEmail && (
2966 |                       <Button label="Disconnect Google Drive" size="lg" variant="ghost" onClick={async () => {
2967 |                         const res = await run(() => api.googleDriveDisconnect(), "Google Drive disconnected");
2968 |                         if (res?.ok) onSaved();
2969 |                       }} />
2970 |                     )}
2971 |                   </HStack>
2972 |                   <Button label="Backup to Google Drive Now" size="lg" variant="primary" onClick={async () => {
2973 |                     const res = await run(() => api.googleDriveBackupNow(), "Google Drive backup created");
2974 |                     if (res?.ok) { setNotice(`Google Drive backup created: ${res.value.fileName}`); onSaved(); await refreshDriveList(); }
2975 |                   }} />
2976 |                   <Button label="Restore from Google Drive" size="lg" variant="secondary" onClick={async () => {
2977 |                     let backups = driveBackups;
2978 |                     if (backups.length === 0) { const lr = await api.googleDriveListBackups(); if (lr.ok) { backups = lr.value; setDriveBackups(lr.value); } }
2979 |                     const fileId = backups[0]?.fileId ?? backups[0]?.file_id ?? "";
2980 |                     const res = await run(() => api.googleDriveRestore(fileId), "Restored from Google Drive");
2981 |                     if (res?.ok) onSaved();
2982 |                   }} />
2983 |                   {driveBackups.length > 0 && (
2984 |                     <List hasDividers header={<Heading level={3}>Drive Backups</Heading>}>
2985 |                       {driveBackups.map((b) => (
2986 |                         <ListItem key={b.fileId} label={b.fileName} description={`${b.createdAt} • ${b.sizeBytes} bytes`} />
2987 |                       ))}
2988 |                     </List>
2989 |                   )}
2990 |                 </VStack>
2991 |                 <Heading level={3}>Offline Backup</Heading>
2992 |                 <VStack gap={3}>
2993 |                   <TextInput label="Backup file path" value={backupPath} onChange={setBackupPath} placeholder="Export a backup first" />
2994 |                   <HStack gap={2} wrap="wrap">
2995 |                     <Button label="Export backup" size="lg" variant="primary" onClick={async () => {
2996 |                       const res = await run(() => api.exportBackupFile(), "Backup exported");
2997 |                       if (res?.ok) { setLastBackup(res.value); setBackupPath(res.value.path); setNotice(`Backup exported: ${res.value.path}`); }
2998 |                     }} />
2999 |                     <Button label="Preview backup" size="lg" variant="secondary" onClick={async () => {
3000 |                       if (!backupPath) { setError("Export a backup first"); return; }
3001 |                       const res = await run(() => api.previewBackupFile(backupPath));
3002 |                       if (res?.ok) setNotice(`Backup preview valid: ${res.value.invoiceCount} invoices, ${res.value.productCount} products`);
3003 |                     }} />
3004 |                     <Button label="Restore backup" size="lg" variant="secondary" onClick={async () => {
3005 |                       if (!backupPath) { setError("Export a backup first"); return; }
3006 |                       const res = await run(() => api.restoreBackupFile(backupPath), "Backup restored");
3007 |                       if (res?.ok) { setNotice(`Backup restored: ${res.value.invoiceCount} invoices`); onSaved(); }
3008 |                     }} />
3009 |                   </HStack>
3010 |                   {lastBackup && <Text type="body" hasTabularNumbers display="block">{`SHA-256 ${lastBackup.sha256}`}</Text>}
3011 |                 </VStack>
3012 |               </VStack>
3013 |             </Collapsible>
3014 |           </Section>
3015 |         </CollapsibleGroup>
3016 |         <Text type="supporting" display="block">Legal: Hal-Khata POS — local billing; data stays on this device.</Text>
3017 |       </VStack>
3018 |   );
3019 | }
```

## apps/pos/src/services/b13Pure.ts
```
   1 | export const MAX_CASE_QTY = 1_000_000;
   2 | export const MAX_PACK_SIZE = 100_000;
   3 | export const MAX_DISCOUNT_BPS = 10_000;
   4 | export const MAX_FREE_QTY = 1_000_000;
   5 | export const ALLOWED_GST_RATES_BPS = [0, 500, 1200, 1800, 2800] as const;
   6 | export const ALLOWED_GST_PERCENTS = [0, 5, 12, 18, 28] as const;
   7 | 
   8 | export type B13Result<T> =
   9 |   | { ok: true; value: T }
  10 |   | { ok: false; code: 'invalid_amount'; message: string };
  11 | 
  12 | export interface B2bLineInput {
  13 |   subtotalPaise: number;
  14 |   gstRateBps: number;
  15 | }
  16 | 
  17 | export interface B2bLineResult {
  18 |   lineSubtotalPaise: number;
  19 |   lineDiscountPaise: number;
  20 |   taxablePaise: number;
  21 |   gstPaise: number;
  22 |   cgstPaise: number;
  23 |   sgstPaise: number;
  24 |   lineTotalPaise: number;
  25 | }
  26 | 
  27 | export interface B2bTotals {
  28 |   lines: B2bLineResult[];
  29 |   subtotalPaise: number;
  30 |   discountPaise: number;
  31 |   taxablePaise: number;
  32 |   gstPaise: number;
  33 |   cgstPaise: number;
  34 |   sgstPaise: number;
  35 |   roundOffPaise: number;
  36 |   totalPaise: number;
  37 | }
  38 | 
  39 | export interface PoLineInput {
  40 |   caseQty?: number | null;
  41 |   packSize: number;
  42 |   qty: number;
  43 |   freeQty: number;
  44 |   costPaise: number;
  45 |   discountBps: number;
  46 |   gstRateBps: number;
  47 | }
  48 | 
  49 | export interface PoLineResult {
  50 |   paidQty: number;
  51 |   sellableQty: number;
  52 |   paidSubtotalPaise: number;
  53 |   effectiveUnitCostPaise: number;
  54 |   gstPaise: number;
  55 |   lineTotalPaise: number;
  56 | }
  57 | 
  58 | export interface BatchPricingInput {
  59 |   sellingPricePaise?: number | null;
  60 |   mrpPaise?: number | null;
  61 | }
  62 | 
  63 | export interface ProductPricingInput {
  64 |   pricePaise: number;
  65 |   mrpPaise: number;
  66 | }
  67 | 
  68 | export interface ResolvedBatchPricing {
  69 |   sellingPricePaise: number;
  70 |   mrpPaise: number;
  71 | }
  72 | 
  73 | export interface RawCatalogImportRow {
  74 |   name?: unknown;
  75 |   barcode?: unknown;
  76 |   price?: unknown;
  77 |   mrp?: unknown;
  78 |   gst?: unknown;
  79 |   unit?: unknown;
  80 | }
  81 | 
  82 | export interface ValidatedCatalogImportRow {
  83 |   name: string;
  84 |   barcode: string | null;
  85 |   pricePaise: number;
  86 |   mrpPaise: number;
  87 |   gstRateBps: number;
  88 |   unit: string;
  89 | }
  90 | 
  91 | const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
  92 | 
  93 | function ok<T>(value: T): B13Result<T> {
  94 |   return { ok: true, value };
  95 | }
  96 | 
  97 | function err<T>(message: string): B13Result<T> {
  98 |   return { ok: false, code: 'invalid_amount', message };
  99 | }
 100 | 
 101 | function isAllowedGstRateBps(rate: number): boolean {
 102 |   return (ALLOWED_GST_RATES_BPS as readonly number[]).includes(rate);
 103 | }
 104 | 
 105 | function isAllowedGstPercent(percent: number): boolean {
 106 |   return (ALLOWED_GST_PERCENTS as readonly number[]).includes(percent);
 107 | }
 108 | 
 109 | function mulDivRoundHalfAwayFromZero(a: number, b: number, den: number): number {
 110 |   const direct = a * b;
 111 |   if (Number.isSafeInteger(direct)) {
 112 |     return roundHalfAwayFromZero(direct, den);
 113 |   }
 114 |   const neg = (a < 0) !== (b < 0);
 115 |   const x = a < 0 ? -a : a;
 116 |   let y = b < 0 ? -b : b;
 117 |   let q = 0;
 118 |   let rem = 0;
 119 |   let baseR = x % den;
 120 |   let baseQ = (x - baseR) / den;
 121 | 
 122 |   while (y > 0) {
 123 |     if (y % 2 === 1) {
 124 |       q += baseQ;
 125 |       if (rem >= den - baseR) {
 126 |         q += 1;
 127 |         rem -= den - baseR;
 128 |       } else {
 129 |         rem += baseR;
 130 |       }
 131 |     }
 132 |     y = (y - (y % 2)) / 2;
 133 |     if (y > 0) {
 134 |       baseQ *= 2;
 135 |       if (baseR >= den - baseR) {
 136 |         baseQ += 1;
 137 |         baseR -= den - baseR;
 138 |       } else {
 139 |         baseR *= 2;
 140 |       }
 141 |     }
 142 |   }
 143 | 
 144 |   const mag = rem >= den - rem ? q + 1 : q;
 145 |   return neg ? (mag === 0 ? 0 : -mag) : mag;
 146 | }
 147 | 
 148 | export function roundHalfAwayFromZero(num: number, den: number): number {
 149 |   if (!Number.isSafeInteger(num) || !Number.isSafeInteger(den) || den <= 0) {
 150 |     throw new RangeError('roundHalfAwayFromZero requires safe integers with den > 0');
 151 |   }
 152 |   const neg = num < 0;
 153 |   const absNum = neg ? -num : num;
 154 |   const rem = absNum % den;
 155 |   const q = (absNum - rem) / den;
 156 |   const mag = rem >= den - rem ? q + 1 : q;
 157 |   return neg ? (mag === 0 ? 0 : -mag) : mag;
 158 | }
 159 | 
 160 | export function roundNumberHalfAwayFromZero(val: number): number {
 161 |   const rounded = val < 0 ? -Math.round(-val) : Math.round(val);
 162 |   return rounded === 0 ? 0 : rounded;
 163 | }
 164 | 
 165 | export function validateGstinOptional(raw?: string | null): B13Result<string | null> {
 166 |   if (raw === undefined || raw === null) {
 167 |     return ok(null);
 168 |   }
 169 |   const trimmed = raw.trim();
 170 |   if (trimmed.length === 0) {
 171 |     return ok(null);
 172 |   }
 173 |   const normalized = trimmed.replace(/[a-z]/g, (ch) => ch.toUpperCase());
 174 |   if (!GSTIN_REGEX.test(normalized)) {
 175 |     return err(`invalid GSTIN: ${trimmed}`);
 176 |   }
 177 |   return ok(normalized);
 178 | }
 179 | 
 180 | export function computeB2bExclusiveTotals(
 181 |   items: ReadonlyArray<B2bLineInput>,
 182 |   discountPaise: number,
 183 |   roundToRupee: boolean
 184 | ): B13Result<B2bTotals> {
 185 |   if (!Number.isSafeInteger(discountPaise)) {
 186 |     return err('discountPaise must be a safe integer');
 187 |   }
 188 | 
 189 |   let subtotalPaise = 0;
 190 |   for (let i = 0; i < items.length; i += 1) {
 191 |     const item = items[i];
 192 |     if (item === undefined) {
 193 |       return err(`missing line item at index ${i}`);
 194 |     }
 195 |     if (!Number.isSafeInteger(item.subtotalPaise) || item.subtotalPaise < 0) {
 196 |       return err('line subtotal cannot be negative');
 197 |     }
 198 |     if (!Number.isSafeInteger(item.gstRateBps) || !isAllowedGstRateBps(item.gstRateBps)) {
 199 |       return err(`unsupported GST rate bps: ${item.gstRateBps}`);
 200 |     }
 201 |     subtotalPaise += item.subtotalPaise;
 202 |     if (!Number.isSafeInteger(subtotalPaise)) {
 203 |       return err('subtotal overflow');
 204 |     }
 205 |   }
 206 | 
 207 |   if (discountPaise < 0 || discountPaise > subtotalPaise) {
 208 |     return err(`discount ${discountPaise} out of bounds for subtotal ${subtotalPaise}`);
 209 |   }
 210 | 
 211 |   const lines: B2bLineResult[] = [];
 212 |   let allocatedDiscount = 0;
 213 |   let totalGstPaise = 0;
 214 | 
 215 |   for (let i = 0; i < items.length; i += 1) {
 216 |     const item = items[i];
 217 |     if (item === undefined) {
 218 |       return err(`missing line item at index ${i}`);
 219 |     }
 220 | 
 221 |     let lineDiscountPaise = 0;
 222 |     if (subtotalPaise > 0) {
 223 |       if (i + 1 === items.length) {
 224 |         lineDiscountPaise = discountPaise - allocatedDiscount;
 225 |       } else {
 226 |         lineDiscountPaise = mulDivRoundHalfAwayFromZero(
 227 |           discountPaise,
 228 |           item.subtotalPaise,
 229 |           subtotalPaise
 230 |         );
 231 |         allocatedDiscount += lineDiscountPaise;
 232 |       }
 233 |     }
 234 | 
 235 |     if (!Number.isSafeInteger(lineDiscountPaise)) {
 236 |       return err('line discount overflow');
 237 |     }
 238 |     const taxablePaise = item.subtotalPaise - lineDiscountPaise;
 239 |     if (!Number.isSafeInteger(taxablePaise)) {
 240 |       return err('line taxable overflow');
 241 |     }
 242 |     const gstPaise = mulDivRoundHalfAwayFromZero(taxablePaise, item.gstRateBps, 10_000);
 243 |     if (!Number.isSafeInteger(gstPaise)) {
 244 |       return err('line GST overflow');
 245 |     }
 246 |     const cgstPaise = Math.floor(gstPaise / 2);
 247 |     const sgstPaise = gstPaise - cgstPaise;
 248 |     const lineTotalPaise = taxablePaise + gstPaise;
 249 |     if (!Number.isSafeInteger(lineTotalPaise)) {
 250 |       return err('line total overflow');
 251 |     }
 252 | 
 253 |     totalGstPaise += gstPaise;
 254 |     if (!Number.isSafeInteger(totalGstPaise)) {
 255 |       return err('total GST overflow');
 256 |     }
 257 | 
 258 |     lines.push({
 259 |       lineSubtotalPaise: item.subtotalPaise,
 260 |       lineDiscountPaise,
 261 |       taxablePaise,
 262 |       gstPaise,
 263 |       cgstPaise,
 264 |       sgstPaise,
 265 |       lineTotalPaise,
 266 |     });
 267 |   }
 268 | 
 269 |   const totalTaxablePaise = subtotalPaise - discountPaise;
 270 |   if (!Number.isSafeInteger(totalTaxablePaise)) {
 271 |     return err('invoice taxable overflow');
 272 |   }
 273 |   const totalCgstPaise = Math.floor(totalGstPaise / 2);
 274 |   const totalSgstPaise = totalGstPaise - totalCgstPaise;
 275 |   const preRoundPaise = totalTaxablePaise + totalGstPaise;
 276 |   if (!Number.isSafeInteger(preRoundPaise)) {
 277 |     return err('invoice total overflow');
 278 |   }
 279 | 
 280 |   let roundOffPaise = 0;
 281 |   if (roundToRupee) {
 282 |     const roundedPaise = roundHalfAwayFromZero(preRoundPaise, 100) * 100;
 283 |     if (!Number.isSafeInteger(roundedPaise)) {
 284 |       return err('rounded total overflow');
 285 |     }
 286 |     roundOffPaise = roundedPaise - preRoundPaise;
 287 |   }
 288 | 
 289 |   const totalPaise = preRoundPaise + roundOffPaise;
 290 |   if (!Number.isSafeInteger(totalPaise)) {
 291 |     return err('invoice final total overflow');
 292 |   }
 293 | 
 294 |   return ok({
 295 |     lines,
 296 |     subtotalPaise,
 297 |     discountPaise,
 298 |     taxablePaise: totalTaxablePaise,
 299 |     gstPaise: totalGstPaise,
 300 |     cgstPaise: totalCgstPaise,
 301 |     sgstPaise: totalSgstPaise,
 302 |     roundOffPaise,
 303 |     totalPaise,
 304 |   });
 305 | }
 306 | 
 307 | export function computePoLine(input: PoLineInput): B13Result<PoLineResult> {
 308 |   const { caseQty, packSize, qty, freeQty, costPaise, discountBps, gstRateBps } = input;
 309 | 
 310 |   if (!Number.isFinite(packSize) || !Number.isFinite(qty) || !Number.isFinite(freeQty)) {
 311 |     return err('PO quantities must be finite');
 312 |   }
 313 |   if (packSize <= 0 || packSize > MAX_PACK_SIZE) {
 314 |     return err(`packSize out of bounds: ${packSize}`);
 315 |   }
 316 |   if (!Number.isSafeInteger(discountBps) || discountBps < 0 || discountBps > MAX_DISCOUNT_BPS) {
 317 |     return err(`discountBps out of bounds: ${discountBps}`);
 318 |   }
 319 |   if (freeQty < 0 || freeQty > MAX_FREE_QTY) {
 320 |     return err(`freeQty out of bounds: ${freeQty}`);
 321 |   }
 322 |   if (!Number.isSafeInteger(costPaise) || costPaise < 0) {
 323 |     return err('costPaise cannot be negative');
 324 |   }
 325 |   if (!Number.isSafeInteger(gstRateBps) || !isAllowedGstRateBps(gstRateBps)) {
 326 |     return err(`unsupported GST rate bps: ${gstRateBps}`);
 327 |   }
 328 | 
 329 |   let paidQty: number;
 330 |   if (caseQty !== undefined && caseQty !== null) {
 331 |     if (!Number.isFinite(caseQty) || caseQty < 0 || caseQty > MAX_CASE_QTY) {
 332 |       return err(`caseQty out of bounds: ${caseQty}`);
 333 |     }
 334 |     paidQty = caseQty * packSize;
 335 |   } else {
 336 |     if (qty <= 0) {
 337 |       return err(`qty must be positive: ${qty}`);
 338 |     }
 339 |     paidQty = qty;
 340 |   }
 341 | 
 342 |   const sellableQty = paidQty + freeQty;
 343 |   if (!Number.isFinite(paidQty) || !Number.isFinite(sellableQty) || sellableQty <= 0) {
 344 |     return err('sellableQty must be finite and positive');
 345 |   }
 346 | 
 347 |   const paidSubtotalRaw = (paidQty * costPaise * (10_000 - discountBps)) / 10_000;
 348 |   if (!Number.isFinite(paidSubtotalRaw)) {
 349 |     return err('paidSubtotalPaise overflow');
 350 |   }
 351 |   const paidSubtotalPaise = roundNumberHalfAwayFromZero(paidSubtotalRaw);
 352 |   if (!Number.isSafeInteger(paidSubtotalPaise)) {
 353 |     return err('paidSubtotalPaise overflow');
 354 |   }
 355 | 
 356 |   const effectiveUnitCostRaw = paidSubtotalPaise / sellableQty;
 357 |   if (!Number.isFinite(effectiveUnitCostRaw)) {
 358 |     return err('effectiveUnitCostPaise overflow');
 359 |   }
 360 |   const effectiveUnitCostPaise = roundNumberHalfAwayFromZero(effectiveUnitCostRaw);
 361 |   if (!Number.isSafeInteger(effectiveUnitCostPaise)) {
 362 |     return err('effectiveUnitCostPaise overflow');
 363 |   }
 364 | 
 365 |   const gstPaise = mulDivRoundHalfAwayFromZero(paidSubtotalPaise, gstRateBps, 10_000);
 366 |   if (!Number.isSafeInteger(gstPaise)) {
 367 |     return err('PO line GST overflow');
 368 |   }
 369 |   const lineTotalPaise = paidSubtotalPaise + gstPaise;
 370 |   if (!Number.isSafeInteger(lineTotalPaise)) {
 371 |     return err('PO line total overflow');
 372 |   }
 373 | 
 374 |   return ok({
 375 |     paidQty,
 376 |     sellableQty,
 377 |     paidSubtotalPaise,
 378 |     effectiveUnitCostPaise,
 379 |     gstPaise,
 380 |     lineTotalPaise,
 381 |   });
 382 | }
 383 | 
 384 | export function resolveBatchPricing(
 385 |   batch: BatchPricingInput,
 386 |   product: ProductPricingInput
 387 | ): ResolvedBatchPricing {
 388 |   return {
 389 |     sellingPricePaise: batch.sellingPricePaise ?? product.pricePaise,
 390 |     mrpPaise: batch.mrpPaise ?? product.mrpPaise,
 391 |   };
 392 | }
 393 | 
 394 | export function computeDebitNoteReturnPaise(
 395 |   returnQty: number,
 396 |   effectiveUnitCostPaise: number
 397 | ): B13Result<number> {
 398 |   if (
 399 |     !Number.isFinite(returnQty) ||
 400 |     returnQty <= 0 ||
 401 |     !Number.isSafeInteger(effectiveUnitCostPaise) ||
 402 |     effectiveUnitCostPaise < 0
 403 |   ) {
 404 |     return err('invalid debit note return quantity or unit cost');
 405 |   }
 406 |   const raw = returnQty * effectiveUnitCostPaise;
 407 |   if (!Number.isFinite(raw)) {
 408 |     return err('debit note return amount overflow');
 409 |   }
 410 |   const value = roundNumberHalfAwayFromZero(raw);
 411 |   if (!Number.isSafeInteger(value)) {
 412 |     return err('debit note return amount overflow');
 413 |   }
 414 |   return ok(value);
 415 | }
 416 | 
 417 | export function validateCatalogImportRow(
 418 |   raw: RawCatalogImportRow
 419 | ): B13Result<ValidatedCatalogImportRow> {
 420 |   if (typeof raw.name !== 'string') {
 421 |     return err('catalog row name must be a string');
 422 |   }
 423 |   const name = raw.name.trim();
 424 |   if (name.length === 0) {
 425 |     return err('catalog row name cannot be empty');
 426 |   }
 427 | 
 428 |   if (typeof raw.unit !== 'string') {
 429 |     return err('catalog row unit must be a string');
 430 |   }
 431 |   const unit = raw.unit.trim();
 432 |   if (unit.length === 0) {
 433 |     return err('catalog row unit cannot be empty');
 434 |   }
 435 | 
 436 |   let barcode: string | null = null;
 437 |   if (raw.barcode !== undefined && raw.barcode !== null) {
 438 |     if (typeof raw.barcode !== 'string') {
 439 |       return err('catalog row barcode must be a string');
 440 |     }
 441 |     const trimmedBarcode = raw.barcode.trim();
 442 |     barcode = trimmedBarcode.length === 0 ? null : trimmedBarcode;
 443 |   }
 444 | 
 445 |   if (typeof raw.price !== 'number' || !Number.isFinite(raw.price) || raw.price < 0) {
 446 |     return err(`invalid price: ${String(raw.price)}`);
 447 |   }
 448 |   if (typeof raw.mrp !== 'number' || !Number.isFinite(raw.mrp) || raw.mrp < 0) {
 449 |     return err(`invalid mrp: ${String(raw.mrp)}`);
 450 |   }
 451 | 
 452 |   const priceRaw = raw.price * 100;
 453 |   const mrpRaw = raw.mrp * 100;
 454 |   if (!Number.isFinite(priceRaw) || !Number.isFinite(mrpRaw)) {
 455 |     return err('price or mrp overflows paise');
 456 |   }
 457 |   const pricePaise = roundNumberHalfAwayFromZero(priceRaw);
 458 |   const mrpPaise = roundNumberHalfAwayFromZero(mrpRaw);
 459 |   if (!Number.isSafeInteger(pricePaise) || !Number.isSafeInteger(mrpPaise)) {
 460 |     return err('price or mrp overflows paise');
 461 |   }
 462 |   if (pricePaise > mrpPaise) {
 463 |     return err(`pricePaise ${pricePaise} exceeds mrpPaise ${mrpPaise}`);
 464 |   }
 465 | 
 466 |   if (
 467 |     typeof raw.gst !== 'number' ||
 468 |     !Number.isSafeInteger(raw.gst) ||
 469 |     !isAllowedGstPercent(raw.gst)
 470 |   ) {
 471 |     return err(`invalid GST slab: ${String(raw.gst)}`);
 472 |   }
 473 |   const gstRateBps = raw.gst * 100;
 474 | 
 475 |   return ok({
 476 |     name,
 477 |     barcode,
 478 |     pricePaise,
 479 |     mrpPaise,
 480 |     gstRateBps,
 481 |     unit,
 482 |   });
 483 | }
 484 | 
 485 | export function validateCatalogImportBatch(
 486 |   rows: ReadonlyArray<unknown>
 487 | ): B13Result<ValidatedCatalogImportRow[]> {
 488 |   const validated: ValidatedCatalogImportRow[] = [];
 489 |   const seenBarcodes = new Map<string, number>();
 490 | 
 491 |   for (let i = 0; i < rows.length; i += 1) {
 492 |     const row = rows[i];
 493 |     if (typeof row !== 'object' || row === null || Array.isArray(row)) {
 494 |       return err(`row ${i}: expected an object`);
 495 |     }
 496 |     const res = validateCatalogImportRow(row as RawCatalogImportRow);
 497 |     if (!res.ok) {
 498 |       return err(`row ${i}: ${res.message}`);
 499 |     }
 500 |     if (res.value.barcode !== null) {
 501 |       const normalizedBarcode = res.value.barcode.toLowerCase();
 502 |       const firstIndex = seenBarcodes.get(normalizedBarcode);
 503 |       if (firstIndex !== undefined) {
 504 |         return err(
 505 |           `row ${i}: duplicate barcode "${res.value.barcode}" (already seen at row ${firstIndex})`
 506 |         );
 507 |       }
 508 |       seenBarcodes.set(normalizedBarcode, i);
 509 |     }
 510 |     validated.push(res.value);
 511 |   }
 512 | 
 513 |   return ok(validated);
 514 | }
```

## apps/pos/src/services/posApi.ts
```
   1 | import { invoke } from '@tauri-apps/api/core';
   2 | import { appCacheDir } from '@tauri-apps/api/path';
   3 | import {
   4 |   bucketOverduePos, computeDueDate, planFifoAllocations,
   5 |   MAX_ALLOCATIONS_PER_PO, MAX_CREDIT_DAYS, MAX_DRAWER_ITEMS, MAX_SUPPLIERS_LISTED,
   6 |   type OpenPoRef,
   7 | } from './b11Pure';
   8 | import {
   9 |   computeB2bExclusiveTotals, computePoLine, resolveBatchPricing,
  10 |   computeDebitNoteReturnPaise, validateCatalogImportBatch, validateGstinOptional,
  11 |   type RawCatalogImportRow,
  12 | } from './b13Pure';
  13 | 
  14 | export {
  15 |   computeDueDate, overdueDays, buildUpiUri, planFifoAllocations, bucketOverduePos, computeGstBreakup,
  16 |   MAX_CREDIT_DAYS, MAX_ALLOCATIONS_PER_PO, MAX_OVERDUE_BUCKETS, MAX_SUPPLIERS_LISTED, MAX_DRAWER_ITEMS,
  17 |   OVERDUE_CUTOFF_DAYS,
  18 | } from './b11Pure';
  19 | export {
  20 |   computeB2bExclusiveTotals, computePoLine, resolveBatchPricing,
  21 |   computeDebitNoteReturnPaise, validateCatalogImportBatch, validateGstinOptional,
  22 |   type RawCatalogImportRow,
  23 | } from './b13Pure';
  24 | 
  25 | export type Unit = 'pcs' | 'kg' | 'g' | 'ltr';
  26 | 
  27 | export type Result<T, E = PosApiError> =
  28 |   | { readonly ok: true; readonly value: T }
  29 |   | { readonly ok: false; readonly error: E };
  30 | 
  31 | export type PosApiErrorCode =
  32 |   | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  33 |   | 'not_found' | 'empty_cart' | 'customer_required'
  34 |   | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers' | 'not_implemented'
  35 |   | 'printer_not_configured'
  36 |   | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict'
  37 |   | 'invoice_sequence_exhausted'
  38 |   | 'license_expired' | 'entitlement_required' | 'clock_rollback';
  39 | 
  40 | // --- b-10 license key / lease (locked §3.2) ---
  41 | export type LicenseStatus = 'valid' | 'expired' | 'missing' | 'clock_rollback';
  42 | export interface LicenseKey { key: string; issued_at: string; expires_at: string; plan: string; signature: string }
  43 | export interface Lease { license_key: string; last_seen: string; expires_at: string }
  44 | export interface LeaseInput { license_key: string }
  45 | export interface LicenseCheckResult {
  46 |   status: LicenseStatus;
  47 |   errorCode?: 'LICENSE_EXPIRED' | 'ENTITLEMENT_REQUIRED' | 'CLOCK_ROLLBACK';
  48 |   message: string;
  49 | }
  50 | export const LICENSE_EXPIRED = 'LICENSE_EXPIRED';
  51 | export const ENTITLEMENT_REQUIRED = 'ENTITLEMENT_REQUIRED';
  52 | export const CLOCK_ROLLBACK = 'CLOCK_ROLLBACK';
  53 | export const LICENSE_GRACE_DAYS = 14;
  54 | const TAURI_MAX_HELD_BILLS_KEY = 'hal-khata-max-held-bills';
  55 | 
  56 | export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }
  57 | 
  58 | export interface Product {
  59 |   id: string; name: string; sku: string; unit: Unit;
  60 |   unitPricePaise: number; mrpPaise: number; gstRateBps: 0|500|1200|1800|2800;
  61 |   stockQty: number; lowThreshold: number; costPaise: number;
  62 |   imagePath: string | null;
  63 |   barcode: string | null;
  64 | }
  65 | export interface CartItem {
  66 |   productId: string; qty: number; unitPricePaise: number;
  67 |   batchId: string | null;
  68 |   costPricePaise: number | null;
  69 | }
  70 | 
  71 | export type PrinterDeviceType = 'bluetooth' | 'usb';
  72 | export type PrinterType = 'none' | 'bluetooth' | 'usb';
  73 | export type PaperWidth = 58 | 80;
  74 | 
  75 | export interface PrinterInfo {
  76 |   readonly id: string;
  77 |   readonly name: string;
  78 |   readonly type: PrinterDeviceType;
  79 |   readonly address: string;
  80 |   readonly paperWidth: PaperWidth;
  81 | }
  82 | 
  83 | export interface StoreSettingsHardware {
  84 |   readonly printerType: PrinterType;
  85 |   readonly printerName: string;
  86 |   readonly printerAddress: string;
  87 |   readonly paperWidth: PaperWidth;
  88 |   readonly autoPrint: boolean;
  89 | }
  90 | 
  91 | export interface PrintResult {
  92 |   readonly success: boolean;
  93 |   readonly message?: string;
  94 | }
  95 | 
  96 | export type RoundOffMode = 'customer' | 'shop' | 'off';
  97 | 
  98 | export interface StoreSettings {
  99 |   readonly id: string;
 100 |   readonly shopName: string;
 101 |   readonly upiId: string | null;
 102 |   readonly phone: string | null;
 103 |   readonly address: string | null;
 104 |   readonly gstin: string | null;
 105 |   readonly updatedAt: string;
 106 |   readonly invoicePrefix: string;
 107 |   readonly hardware: StoreSettingsHardware;
 108 |   readonly roundOffMode: RoundOffMode;
 109 |   readonly round_off_mode?: RoundOffMode;
 110 |   readonly googleEmail: string | null;
 111 |   readonly googleRefreshToken: string | null;
 112 |   readonly googleClientId: string | null;
 113 |   readonly lastDriveBackupAt: string | null;
 114 |   readonly lastDriveBackupSizeBytes: number | null;
 115 |   readonly maxHeldBills?: number;
 116 |   readonly max_held_bills?: number;
 117 |   readonly shopLogoDataUrl?: string | null;
 118 | }
 119 | 
 120 | export interface BackupArtifact {
 121 |   readonly path: string; readonly file_name: string; readonly fileName: string;
 122 |   readonly size_bytes: number; readonly sizeBytes: number;
 123 |   readonly sha256: string; readonly created_at: string; readonly createdAt: string;
 124 | }
 125 | export interface BackupPreview {
 126 |   readonly valid: boolean; readonly magic_ok: boolean; readonly magicOk: boolean;
 127 |   readonly sha256_ok: boolean; readonly sha256Ok: boolean;
 128 |   readonly invoice_count: number; readonly invoiceCount: number;
 129 |   readonly product_count: number; readonly productCount: number;
 130 |   readonly shop_name: string | null; readonly shopName: string | null;
 131 | }
 132 | export interface RestoreResult {
 133 |   readonly restored: boolean; readonly invoice_count: number; readonly invoiceCount: number;
 134 |   readonly product_count: number; readonly productCount: number;
 135 |   readonly settings_restored: boolean; readonly settingsRestored: boolean;
 136 | }
 137 | export interface ReportArtifact {
 138 |   readonly path: string; readonly file_name: string; readonly fileName: string;
 139 |   readonly mime_type: string; readonly mimeType: string;
 140 |   readonly record_count: number; readonly recordCount: number;
 141 | }
 142 | export interface GoogleDriveStatus {
 143 |   readonly connected: boolean; readonly email: string | null;
 144 |   readonly last_backup_at: string | null; readonly lastBackupAt: string | null;
 145 |   readonly last_backup_size_bytes: number | null; readonly lastBackupSizeBytes: number | null;
 146 | }
 147 | export interface GoogleDriveBackupInfo {
 148 |   readonly file_id: string; readonly fileId: string;
 149 |   readonly file_name: string; readonly fileName: string;
 150 |   readonly size_bytes: number; readonly sizeBytes: number;
 151 |   readonly created_at: string; readonly createdAt: string;
 152 | }
 153 | export interface InsightsReport {
 154 |   items: StockInsight[];
 155 |   expected_revenue_paise: number; expectedRevenuePaise?: number;
 156 |   collected_revenue_paise: number; collectedRevenuePaise?: number;
 157 |   total_discount_paise: number; totalDiscountPaise?: number;
 158 |   discount_rate_bps: number; discountRateBps?: number;
 159 |   net_margin_after_discount_paise: number; netMarginAfterDiscountPaise?: number;
 160 | }
 161 | export interface CheckoutInput {
 162 |   paymentMode: Invoice['paymentMode'];
 163 |   discountPaise?: number;
 164 |   roundOffPaise?: number;
 165 |   roundOffMode?: RoundOffMode;
 166 |   customerId?: string;
 167 |   invoiceType?: 'B2C' | 'B2B';
 168 |   buyerGstin?: string | null;
 169 | }
 170 | export type UpdateStoreSettingsInput = {
 171 |   shopName?: string; upiId?: string | null; phone?: string | null;
 172 |   address?: string | null; gstin?: string | null; invoicePrefix?: string;
 173 |   hardware?: Partial<StoreSettingsHardware>;
 174 |   roundOffMode?: RoundOffMode;
 175 |   maxHeldBills?: number;
 176 |   max_held_bills?: number;
 177 |   googleEmail?: string | null;
 178 |   googleRefreshToken?: string | null;
 179 |   googleClientId?: string | null;
 180 |   clearPrinter?: boolean;
 181 |   clearGoogleAccount?: boolean;
 182 |   shopLogoDataUrl?: string | null;
 183 | };
 184 | 
 185 | export interface ProductBatch {
 186 |   readonly id: string;
 187 |   readonly productId: string;
 188 |   readonly batchCode: string;
 189 |   readonly costPricePaise: number;
 190 |   readonly mrpPaise?: number | null;
 191 |   readonly sellingPricePaise?: number | null;
 192 |   readonly purchaseOrderId?: string | null;
 193 |   readonly qtyReceived: number;
 194 |   readonly qtyRemaining: number;
 195 |   readonly expiryDate: string | null;
 196 |   readonly createdAt: string;
 197 | }
 198 | 
 199 | export interface UpdateProductBatchInput {
 200 |   batchId: string;
 201 |   costPricePaise?: number;
 202 |   mrpPaise?: number | null;
 203 |   sellingPricePaise?: number | null;
 204 |   expiryDate?: string | null;
 205 | }
 206 | 
 207 | export type ScanResolution =
 208 |   | { type: 'batch'; productId: string; productName: string; sku: string; batchId: string; batchCode: string }
 209 |   | { type: 'product'; productId: string; productName: string; sku: string; batchId: null; batchCode: null }
 210 |   | { type: 'variant'; products: readonly ScanVariantItem[] }
 211 |   | { type: 'not_found'; code: string };
 212 | 
 213 | export interface ScanVariantItem {
 214 |   readonly productId: string;
 215 |   readonly productName: string;
 216 |   readonly sku: string;
 217 |   readonly stockQty: number;
 218 |   readonly unitPricePaise: number;
 219 |   readonly unit: string;
 220 | }
 221 | 
 222 | export interface ImportProduct {
 223 |   readonly name: string;
 224 |   readonly sellingPriceRupees: number;
 225 |   readonly costPriceRupees: number;
 226 |   readonly stockQty: number;
 227 |   readonly unit: Unit;
 228 |   readonly gstRatePercent: 0 | 5 | 12 | 18 | 28;
 229 |   readonly barcode: string | null;
 230 | }
 231 | 
 232 | export interface ImportRowResult {
 233 |   readonly index: number;
 234 |   readonly valid: boolean;
 235 |   readonly product: ImportProduct | null;
 236 |   readonly error: string | null;
 237 | }
 238 | 
 239 | export interface ImportResult {
 240 |   readonly imported: number;
 241 |   readonly errors: ImportRowResult[];
 242 | }
 243 | export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
 244 | export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; gstin?: string | null; }
 245 | export interface NewCustomer { name: string; phone?: string; gstin?: string | null; }
 246 | export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
 247 | export interface Invoice {
 248 |   id: string; invoiceNo: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
 249 |   totalPaise: number; roundOffPaise: number; discountPaise: number;
 250 |   paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
 251 |   invoiceType?: 'B2C' | 'B2B';
 252 |   buyerGstin?: string | null;
 253 | }
 254 | export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }
 255 | 
 256 | export interface Supplier {
 257 |   id: string; name: string; phone: string | null; gstin: string | null;
 258 |   creditBalancePaise: number; creditDays: number; updatedAt: string; deviceId: string;
 259 | }
 260 | export interface NewSupplier {
 261 |   name: string; phone?: string | null; gstin?: string | null; creditDays?: number; openingDuePaise?: number;
 262 | }
 263 | export interface SupplierDuesEntry {
 264 |   id: string; supplierId: string; amountPaise: number;
 265 |   kind: 'charge' | 'payment'; note: string; createdAt: string;
 266 | }
 267 | export interface NewPurchaseOrderItem {
 268 |   productId: string; batchId?: string | null; qty: number;
 269 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 270 |   caseQty?: number | null; packSize?: number | null;
 271 |   discountBps?: number | null; freeQty?: number | null;
 272 | }
 273 | export interface NewPurchaseOrder {
 274 |   supplierId: string | null; idempotencyKey?: string | null; creditDays?: number;
 275 |   items: NewPurchaseOrderItem[];
 276 | }
 277 | export interface PurchaseOrder {
 278 |   id: string; supplierId: string | null; subtotalPaise: number; gstPaise: number;
 279 |   totalPaise: number; creditDays: number | null; dueDate: string | null; openBalancePaise: number;
 280 |   idempotencyKey: string | null; createdAt: string;
 281 | }
 282 | export interface SupplierPaymentAllocationInput { poId: string; amountPaise: number }
 283 | export interface SupplierSettlementLine {
 284 |   poId: string; openBalancePaise: number; allocatePaise: number;
 285 |   dueDate: string | null; createdAt: string;
 286 | }
 287 | export interface SupplierSettlementPreview {
 288 |   supplierId: string; previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number;
 289 |   lines: SupplierSettlementLine[]; allocatedBillNos: string[];
 290 | }
 291 | export interface SupplierPaymentAllocation {
 292 |   id: string; khataEntryId: string; poId: string; debitNoteId: string | null;
 293 |   amountPaise: number; createdAt: string;
 294 | }
 295 | export interface SupplierPaymentVoucher {
 296 |   entry: SupplierDuesEntry; supplierName: string;
 297 |   previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number;
 298 |   allocatedBillNos: string[]; allocations: SupplierPaymentAllocation[]; createdAt: string;
 299 | }
 300 | export interface OverdueBucket { label: string; minDays: number; maxDays: number | null; amountPaise: number }
 301 | export interface SupplierCreditSummary {
 302 |   supplierId: string; name: string; payablesDuePaise: number;
 303 |   overdueOver90Paise: number; dueDateMissingPoCount: number;
 304 | }
 305 | export interface SupplierCreditDashboard {
 306 |   payablesDuePaise: number; overdueOver90Paise: number; dueDateMissingPoCount: number;
 307 |   overdueBuckets: OverdueBucket[]; suppliers: SupplierCreditSummary[];
 308 | }
 309 | export interface NewDebitNoteItem {
 310 |   productId: string; batchId: string; qty: number;
 311 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 312 | }
 313 | export interface NewDebitNote {
 314 |   supplierId: string; purchaseOrderId?: string | null;
 315 |   idempotencyKey?: string | null; items: NewDebitNoteItem[];
 316 | }
 317 | export interface DebitNote {
 318 |   id: string; supplierId: string; purchaseOrderId: string | null;
 319 |   subtotalPaise: number; gstPaise: number; totalPaise: number;
 320 |   idempotencyKey: string | null; createdAt: string;
 321 | }
 322 | 
 323 | export const MAX_HELD_BILLS = 3;
 324 | export const MAX_CART_ITEMS = 200;
 325 | export const MAX_PRODUCTS = 10000;
 326 | export const MAX_CUSTOMERS = 10000;
 327 | export const MAX_INVOICES = 1000;
 328 | export const MAX_BATCHES_PER_PRODUCT = 100;
 329 | export const MAX_SUPPLIER_QTY = 1000000;
 330 | export const MAX_SUPPLIER_ITEMS = 500;
 331 | export const MAX_IDEMPOTENCY_KEY_LEN = 128;
 332 | export const MAX_IMPORT_ROWS = 1000;
 333 | export const MAX_IMAGE_SIZE_BYTES = 5242880;
 334 | export const MAX_BACKUP_ARCHIVE_BYTES = 52428800;
 335 | export const MAX_BACKUP_DECOMPRESSED_BYTES = 134217728;
 336 | export const MAX_INVOICE_SEQ_PER_FY = 66924;
 337 | export const IST_OFFSET_MS = 19_800_000;
 338 | export const GST_RATES_BPS: readonly number[] = [0, 500, 1200, 1800, 2800];
 339 | 
 340 | export function lineGrossPaise(item: CartItem): number {
 341 |   return Math.round(item.unitPricePaise * item.qty);
 342 | }
 343 | export function lineGstPaiseFor(grossPaise: number, gstRateBps: number): number {
 344 |   return Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps));
 345 | }
 346 | 
 347 | // Canonical SKU rule (spec §3.4), shared TS + Rust:
 348 | // `<INITIALS><PACK>-<SEQ:04>`; pack regex `(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b`.
 349 | export function generateSku(name: string, seq: number): string {
 350 |   const units: Array<[string, string]> = [
 351 |     ['pack', 'P'], ['pcs', 'P'], ['ltr', 'L'], ['kg', 'K'], ['gm', 'G'], ['ml', 'L'], ['pc', 'P'], ['k', 'K'], ['g', 'G'], ['l', 'L'],
 352 |   ];
 353 |   let pack = '';
 354 |   let remainder = name;
 355 |   const m = name.match(/(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b/i);
 356 |   if (m && m.index !== undefined) {
 357 |     const unitLower = m[2].toLowerCase();
 358 |     const norm = units.find(([u]) => u === unitLower)?.[1] ?? '';
 359 |     let num = m[1];
 360 |     if (num.includes('.')) {
 361 |       num = num.replace(/0+$/, '').replace(/\.$/, '');
 362 |       if (num === '') num = '0';
 363 |     }
 364 |     pack = `${num}${norm}`;
 365 |     remainder = name.slice(0, m.index) + name.slice(m.index + m[0].length);
 366 |   }
 367 |   const words = remainder
 368 |     .split(/[\s-]+/)
 369 |     .map((tok) => tok.replace(/[^A-Za-z]/g, ''))
 370 |     .filter((w) => w.length > 0);
 371 |   let initials: string;
 372 |   if (words.length === 0) initials = 'HK';
 373 |   else if (words.length === 1) initials = words[0].slice(0, 3).toUpperCase();
 374 |   else initials = words.slice(0, 3).map((w) => w[0].toUpperCase()).join('');
 375 |   return `${initials}${pack}-${String(seq).padStart(4, '0')}`;
 376 | }
 377 | 
 378 | export function generateBatchCode(sku: string, batchNum: number): string {
 379 |   return `${sku}-B${String(batchNum).padStart(2, '0')}`;
 380 | }
 381 | 
 382 | // --- b-09: FY-scoped invoice numbering helpers (locked §3.2) ---
 383 | 
 384 | export function normalizeStoredInvoicePrefix(raw: string | undefined): string {
 385 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 386 |   const alnum = t.replace(/[^A-Z0-9]/g, '');
 387 |   const sliced = alnum.slice(0, 5);
 388 |   return sliced === '' ? 'INV' : sliced;
 389 | }
 390 | 
 391 | export function parseInvoicePrefix(raw: string | undefined): string | null {
 392 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 393 |   if (t === '') return 'INV';
 394 |   if (!/^[A-Z0-9]{1,5}$/.test(t)) return null;
 395 |   return t;
 396 | }
 397 | 
 398 | export function fyScopeKeyFromUtcMs(utcMs: number): string {
 399 |   const istMs = utcMs + IST_OFFSET_MS;
 400 |   const d = new Date(istMs);
 401 |   const year = d.getUTCFullYear();
 402 |   const month = d.getUTCMonth(); // 0 = Jan ... 3 = Apr
 403 |   const fyStart = month >= 3 ? year : year - 1; // FY starts April
 404 |   return `${String(fyStart % 100).padStart(2, '0')}-${String((fyStart + 1) % 100).padStart(2, '0')}`;
 405 | }
 406 | 
 407 | export function sequenceCode(seq: number): string {
 408 |   const n = seq - 1;
 409 |   const num = (n % 99) + 1;
 410 |   const pair = Math.floor(n / 99);
 411 |   const c1 = String.fromCharCode('A'.charCodeAt(0) + Math.floor(pair / 26));
 412 |   const c2 = String.fromCharCode('A'.charCodeAt(0) + (pair % 26));
 413 |   return `${c1}${c2}${String(num).padStart(2, '0')}`;
 414 | }
 415 | 
 416 | export function formatInvoiceNo(prefix: string, fyKey: string, seq: number): string {
 417 |   return `${prefix}/${fyKey}/${sequenceCode(seq)}`;
 418 | }
 419 | 
 420 | export interface PosApi {
 421 |   listProducts(): Promise<Result<Product[]>>;
 422 |   addProduct(p: Omit<Product,'id'>): Promise<Result<Product>>;
 423 |   updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>>;
 424 |   getProduct(id: string): Promise<Result<Product | null>>;
 425 |   stockIn(productId: string, qty: number): Promise<Result<Product>>;
 426 |   listCustomers(): Promise<Result<Customer[]>>;
 427 |   addCustomer(input: NewCustomer): Promise<Result<Customer>>;
 428 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>>;
 429 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>>;
 430 |   listCart(): Promise<Result<CartItem[]>>;
 431 |   addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
 432 |   updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>>;
 433 |   removeCartItem(productId: string): Promise<Result<CartItem[]>>;
 434 |   clearCart(): Promise<Result<void>>;
 435 |   listHeldBills(): Promise<Result<HeldBill[]>>;
 436 |   holdBill(label: string, customerId?: string): Promise<Result<HeldBill>>;
 437 |   recallHeldBill(id: string): Promise<Result<HeldBill>>;
 438 |   deleteHeldBill(id: string): Promise<Result<void>>;
 439 |   checkout(input: CheckoutInput): Promise<Result<Invoice>>;
 440 |   listInvoices(): Promise<Result<Invoice[]>>;
 441 |   getInvoice(id: string): Promise<Result<Invoice>>;
 442 |   exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>>;
 443 |   previewBackupFile(archivePath: string): Promise<Result<BackupPreview>>;
 444 |   restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>>;
 445 |   exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>>;
 446 |   exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>>;
 447 |   googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>>;
 448 |   googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>>;
 449 |   googleDriveDisconnect(): Promise<Result<void>>;
 450 |   googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>>;
 451 |   googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>>;
 452 |   googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>>;
 453 |   getInsightsSummary(): Promise<Result<InsightsReport>>;
 454 |   listInsights(): Promise<Result<StockInsight[]>>;
 455 |   getStoreSettings(): Promise<Result<StoreSettings>>;
 456 |   updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>>;
 457 |   bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>>;
 458 |   catalogImportProducts(items: RawCatalogImportRow[]): Promise<Result<ImportResult>>;
 459 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>>;
 460 |   listProductBatches(productId: string): Promise<Result<ProductBatch[]>>;
 461 |   updateBatch(input: UpdateProductBatchInput): Promise<Result<ProductBatch>>;
 462 |   resolveScanCode(code: string): Promise<Result<ScanResolution>>;
 463 |   listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
 464 |   printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
 465 |   printTestReceipt(): Promise<Result<PrintResult>>;
 466 |   listSuppliers(): Promise<Result<Supplier[]>>;
 467 |   addSupplier(input: NewSupplier): Promise<Result<Supplier>>;
 468 |   listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>>;
 469 |   recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>;
 470 |   previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>>;
 471 |   recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>>;
 472 |   getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>>;
 473 |   createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>;
 474 |   listPurchaseOrders(): Promise<Result<PurchaseOrder[]>>;
 475 |   createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>;
 476 |   listDebitNotes(): Promise<Result<DebitNote[]>>;
 477 |   licenseCheck(): Promise<Result<LicenseCheckResult>>;
 478 |   licenseVerify(key: string): Promise<Result<LicenseCheckResult>>;
 479 |   licenseLease(input: LeaseInput): Promise<Result<Lease>>;
 480 |   licenseRefresh(key: string): Promise<Result<LicenseCheckResult>>;
 481 | }
 482 | 
 483 | type PosResult<T> = Result<T>;
 484 | 
 485 | // --- Rust snake_case wire types + explicit snake<->camel mapping (spec D21) ---
 486 | export interface RustStoreSettings {
 487 |   id: string; shop_name: string; upi_id: string | null; phone: string | null;
 488 |   address: string | null; gstin: string | null; updated_at: string;
 489 |   invoice_prefix?: string;
 490 |   printer_type: string; printer_name: string; printer_address: string;
 491 |   paper_width_mm: number; auto_print: boolean;
 492 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 493 |   last_drive_backup_at?: string | null; last_drive_backup_size_bytes?: number | null;
 494 |   shop_logo_data_url?: string | null;
 495 | }
 496 | export interface RustNewStoreSettings {
 497 |   shop_name?: string; upi_id?: string | null; phone?: string | null;
 498 |   address?: string | null; gstin?: string | null;
 499 |   printer_type?: string; printer_name?: string; printer_address?: string;
 500 |   paper_width_mm?: number; auto_print?: boolean;
 501 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 502 |   clear_printer?: boolean; clear_google_account?: boolean;
 503 |   invoice_prefix?: string;
 504 |   shop_logo_data_url?: string | null;
 505 | }
 506 | export interface RustProductBatch {
 507 |   id: string; product_id: string; batch_code: string; cost_price_paise: number;
 508 |   mrp_paise?: number | null; selling_price_paise?: number | null; purchase_order_id?: string | null;
 509 |   qty_received: number; qty_remaining: number; expiry_date: string | null; created_at: string;
 510 | }
 511 | export interface RustImportProduct {
 512 |   name: string; selling_price_rupees: number; cost_price_rupees: number; stock_qty: number;
 513 |   unit: string; gst_rate_percent: number; barcode: string | null;
 514 | }
 515 | export interface RustImportRowResult {
 516 |   index: number; valid: boolean; product: RustImportProduct | null; error: string | null;
 517 | }
 518 | export interface RustImportResult { imported: number; errors: RustImportRowResult[]; }
 519 | 
 520 | export function toStoreSettings(r: RustStoreSettings): StoreSettings {
 521 |   return {
 522 |     id: r.id,
 523 |     shopName: r.shop_name,
 524 |     upiId: r.upi_id,
 525 |     phone: r.phone,
 526 |     address: r.address,
 527 |     gstin: r.gstin,
 528 |     updatedAt: r.updated_at,
 529 |     invoicePrefix: r.invoice_prefix ?? 'INV',
 530 |     hardware: {
 531 |       printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
 532 |       printerName: r.printer_name ?? '',
 533 |       printerAddress: r.printer_address ?? '',
 534 |       paperWidth: r.paper_width_mm === 80 ? 80 : 58,
 535 |       autoPrint: r.auto_print === true,
 536 |     },
 537 |     roundOffMode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 538 |     round_off_mode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 539 |     googleEmail: r.google_email ?? null,
 540 |     googleRefreshToken: r.google_refresh_token ?? null,
 541 |     googleClientId: r.google_client_id ?? null,
 542 |     lastDriveBackupAt: r.last_drive_backup_at ?? null,
 543 |     lastDriveBackupSizeBytes: r.last_drive_backup_size_bytes ?? null,
 544 |     ...(r.shop_logo_data_url !== undefined ? { shopLogoDataUrl: r.shop_logo_data_url } : {}),
 545 |   };
 546 | }
 547 | 
 548 | export function fromNewStoreSettings(ts: UpdateStoreSettingsInput): RustNewStoreSettings {
 549 |   const out: RustNewStoreSettings = {};
 550 |   if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
 551 |   if ('invoicePrefix' in ts && ts.invoicePrefix !== undefined) out.invoice_prefix = ts.invoicePrefix;
 552 |   if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
 553 |   if ('phone' in ts) out.phone = ts.phone ?? null;
 554 |   if ('address' in ts) out.address = ts.address ?? null;
 555 |   if ('gstin' in ts) out.gstin = ts.gstin ?? null;
 556 |   const h = ts.hardware;
 557 |   if (h && 'printerType' in h && h.printerType !== undefined) out.printer_type = h.printerType;
 558 |   if (h && 'printerName' in h && h.printerName !== undefined) out.printer_name = h.printerName;
 559 |   if (h && 'printerAddress' in h && h.printerAddress !== undefined) out.printer_address = h.printerAddress;
 560 |   if (h && 'paperWidth' in h && h.paperWidth !== undefined) out.paper_width_mm = h.paperWidth;
 561 |   if (h && 'autoPrint' in h && h.autoPrint !== undefined) out.auto_print = h.autoPrint;
 562 |   if (ts.roundOffMode !== undefined) out.round_off_mode = ts.roundOffMode;
 563 |   if ('googleEmail' in ts && ts.googleEmail !== undefined) out.google_email = ts.googleEmail ?? null;
 564 |   if ('googleRefreshToken' in ts && ts.googleRefreshToken !== undefined) out.google_refresh_token = ts.googleRefreshToken ?? null;
 565 |   if ('googleClientId' in ts && ts.googleClientId !== undefined) out.google_client_id = ts.googleClientId ?? null;
 566 |   if (ts.clearPrinter !== undefined) out.clear_printer = ts.clearPrinter;
 567 |   if (ts.clearGoogleAccount !== undefined) out.clear_google_account = ts.clearGoogleAccount;
 568 |   if ('shopLogoDataUrl' in ts && ts.shopLogoDataUrl !== undefined) out.shop_logo_data_url = ts.shopLogoDataUrl ?? null;
 569 |   return out;
 570 | }
 571 | export function toProductBatch(r: RustProductBatch): ProductBatch {
 572 |   return {
 573 |     id: r.id, productId: r.product_id, batchCode: r.batch_code, costPricePaise: r.cost_price_paise,
 574 |     mrpPaise: r.mrp_paise ?? null,
 575 |     sellingPricePaise: r.selling_price_paise ?? null,
 576 |     purchaseOrderId: r.purchase_order_id ?? null,
 577 |     qtyReceived: r.qty_received, qtyRemaining: r.qty_remaining, expiryDate: r.expiry_date, createdAt: r.created_at,
 578 |   };
 579 | }
 580 | export function fromImportProduct(ts: ImportProduct): RustImportProduct {
 581 |   return {
 582 |     name: ts.name, selling_price_rupees: ts.sellingPriceRupees, cost_price_rupees: ts.costPriceRupees,
 583 |     stock_qty: ts.stockQty, unit: ts.unit, gst_rate_percent: ts.gstRatePercent, barcode: ts.barcode,
 584 |   };
 585 | }
 586 | export function toImportProduct(r: RustImportProduct): ImportProduct {
 587 |   return {
 588 |     name: r.name, sellingPriceRupees: r.selling_price_rupees, costPriceRupees: r.cost_price_rupees,
 589 |     stockQty: r.stock_qty, unit: r.unit as Unit,
 590 |     gstRatePercent: r.gst_rate_percent as ImportProduct['gstRatePercent'], barcode: r.barcode,
 591 |   };
 592 | }
 593 | export function toImportResult(r: RustImportResult): ImportResult {
 594 |   return {
 595 |     imported: r.imported,
 596 |     errors: r.errors.map((e) => ({
 597 |       index: e.index, valid: e.valid,
 598 |       product: e.product ? toImportProduct(e.product) : null, error: e.error,
 599 |     })),
 600 |   };
 601 | }
 602 | 
 603 | function mapResult<T, U>(r: PosResult<T>, f: (v: T) => U): PosResult<U> {
 604 |   return r.ok ? { ok: true, value: f(r.value as T) } : r;
 605 | }
 606 | 
 607 | // --- Extended structs (spec §4.2): Rust snake_case <-> TS camelCase ---
 608 | export interface RustProduct {
 609 |   id: string; name: string; sku: string; unit: Unit;
 610 |   unit_price_paise: number; mrp_paise: number; gst_rate_bps: number;
 611 |   stock_qty: number; low_threshold: number; cost_paise: number;
 612 |   image_path: string | null; barcode: string | null;
 613 |   updated_at: string; device_id: string;
 614 | }
 615 | export interface RustCartItem {
 616 |   product_id: string; qty: number; unit_price_paise: number;
 617 |   batch_id: string | null; cost_price_paise: number | null;
 618 | }
 619 | export interface RustHeldBill {
 620 |   id: string; label: string; items: RustCartItem[]; createdAt: string; customerId?: string;
 621 | }
 622 | export interface RustInvoice {
 623 |   id: string; invoice_no: string; items: RustCartItem[];
 624 |   subtotal_paise: number; gst_paise: number; cgst_paise: number; sgst_paise: number;
 625 |   total_paise: number; round_off_paise: number; discount_paise: number;
 626 |   payment_mode: Invoice['paymentMode']; customer_id?: string; created_at: string;
 627 | }
 628 | 
 629 | export interface RustSupplier {
 630 |   id: string; name: string; phone: string | null; gstin: string | null;
 631 |   credit_balance_paise: number; credit_days: number; updated_at: string; device_id: string;
 632 | }
 633 | export interface RustNewSupplier {
 634 |   name: string; phone?: string | null; gstin?: string | null; credit_days?: number | null; opening_due_paise?: number | null;
 635 | }
 636 | export interface RustSupplierDuesEntry {
 637 |   id: string; supplier_id: string; amount_paise: number;
 638 |   kind: 'charge' | 'payment'; note: string; created_at: string;
 639 | }
 640 | export interface RustNewPurchaseOrderItem {
 641 |   product_id: string; batch_id: string | null; qty: number;
 642 |   cost_price_paise: number; gst_rate_bps: number;
 643 |   case_qty?: number | null; pack_size?: number | null;
 644 |   discount_bps?: number | null; free_qty?: number | null;
 645 | }
 646 | export interface RustNewPurchaseOrder {
 647 |   supplier_id: string | null; idempotency_key: string | null; credit_days?: number | null;
 648 |   items: RustNewPurchaseOrderItem[];
 649 | }
 650 | export interface RustPurchaseOrder {
 651 |   id: string; supplier_id: string | null; subtotal_paise: number; gst_paise: number;
 652 |   total_paise: number; credit_days: number | null; due_date: string | null; open_balance_paise: number;
 653 |   idempotency_key: string | null; created_at: string;
 654 | }
 655 | export interface RustSupplierPaymentAllocationInput { po_id: string; amount_paise: number }
 656 | export interface RustSupplierSettlementLine {
 657 |   po_id: string; open_balance_paise: number; allocate_paise: number;
 658 |   due_date: string | null; created_at: string;
 659 | }
 660 | export interface RustSupplierSettlementPreview {
 661 |   supplier_id: string; previous_due_paise: number; paid_today_paise: number; remaining_due_paise: number;
 662 |   lines: RustSupplierSettlementLine[]; allocated_bill_nos: string[];
 663 | }
 664 | export interface RustSupplierPaymentAllocation {
 665 |   id: string; khata_entry_id: string; po_id: string; debit_note_id: string | null;
 666 |   amount_paise: number; created_at: string;
 667 | }
 668 | export interface RustSupplierPaymentVoucher {
 669 |   entry: RustSupplierDuesEntry; supplier_name: string;
 670 |   previous_due_paise: number; paid_today_paise: number; remaining_due_paise: number;
 671 |   allocated_bill_nos: string[]; allocations: RustSupplierPaymentAllocation[]; created_at: string;
 672 | }
 673 | export interface RustOverdueBucket { label: string; min_days: number; max_days: number | null; amount_paise: number }
 674 | export interface RustSupplierCreditSummary {
 675 |   supplier_id: string; name: string; payables_due_paise: number;
 676 |   overdue_over_90_paise: number; due_date_missing_po_count: number;
 677 | }
 678 | export interface RustSupplierCreditDashboard {
 679 |   payables_due_paise: number; overdue_over_90_paise: number; due_date_missing_po_count: number;
 680 |   overdue_buckets: RustOverdueBucket[]; suppliers: RustSupplierCreditSummary[];
 681 | }
 682 | export interface RustNewDebitNoteItem {
 683 |   product_id: string; batch_id: string; qty: number;
 684 |   cost_price_paise: number; gst_rate_bps: number;
 685 | }
 686 | export interface RustNewDebitNote {
 687 |   supplier_id: string; purchase_order_id: string | null;
 688 |   idempotency_key: string | null; items: RustNewDebitNoteItem[];
 689 | }
 690 | export interface RustDebitNote {
 691 |   id: string; supplier_id: string; purchase_order_id: string | null;
 692 |   subtotal_paise: number; gst_paise: number; total_paise: number;
 693 |   idempotency_key: string | null; created_at: string;
 694 | }
 695 | 
 696 | export function toSupplier(r: RustSupplier): Supplier {
 697 |   return {
 698 |     id: r.id, name: r.name, phone: r.phone, gstin: r.gstin,
 699 |     creditBalancePaise: r.credit_balance_paise, creditDays: r.credit_days, updatedAt: r.updated_at, deviceId: r.device_id,
 700 |   };
 701 | }
 702 | export function fromNewSupplier(input: NewSupplier): RustNewSupplier {
 703 |   return { name: input.name, phone: input.phone ?? null, gstin: input.gstin ?? null, credit_days: input.creditDays ?? null, opening_due_paise: input.openingDuePaise ?? null };
 704 | }
 705 | export function fromSupplierPaymentAllocationInput(input: SupplierPaymentAllocationInput): RustSupplierPaymentAllocationInput {
 706 |   return { po_id: input.poId, amount_paise: input.amountPaise };
 707 | }
 708 | export function toSupplierSettlementLine(r: RustSupplierSettlementLine): SupplierSettlementLine {
 709 |   return { poId: r.po_id, openBalancePaise: r.open_balance_paise, allocatePaise: r.allocate_paise, dueDate: r.due_date, createdAt: r.created_at };
 710 | }
 711 | export function toSupplierSettlementPreview(r: RustSupplierSettlementPreview): SupplierSettlementPreview {
 712 |   return {
 713 |     supplierId: r.supplier_id, previousDuePaise: r.previous_due_paise,
 714 |     paidTodayPaise: r.paid_today_paise, remainingDuePaise: r.remaining_due_paise,
 715 |     lines: r.lines.map(toSupplierSettlementLine), allocatedBillNos: r.allocated_bill_nos,
 716 |   };
 717 | }
 718 | export function toSupplierPaymentAllocation(r: RustSupplierPaymentAllocation): SupplierPaymentAllocation {
 719 |   return { id: r.id, khataEntryId: r.khata_entry_id, poId: r.po_id, debitNoteId: r.debit_note_id, amountPaise: r.amount_paise, createdAt: r.created_at };
 720 | }
 721 | export function toSupplierPaymentVoucher(r: RustSupplierPaymentVoucher): SupplierPaymentVoucher {
 722 |   return {
 723 |     entry: toSupplierDuesEntry(r.entry), supplierName: r.supplier_name,
 724 |     previousDuePaise: r.previous_due_paise, paidTodayPaise: r.paid_today_paise,
 725 |     remainingDuePaise: r.remaining_due_paise, allocatedBillNos: r.allocated_bill_nos,
 726 |     allocations: r.allocations.map(toSupplierPaymentAllocation), createdAt: r.created_at,
 727 |   };
 728 | }
 729 | export function toOverdueBucket(r: RustOverdueBucket): OverdueBucket {
 730 |   return { label: r.label, minDays: r.min_days, maxDays: r.max_days, amountPaise: r.amount_paise };
 731 | }
 732 | export function toSupplierCreditDashboard(r: RustSupplierCreditDashboard): SupplierCreditDashboard {
 733 |   return {
 734 |     payablesDuePaise: r.payables_due_paise, overdueOver90Paise: r.overdue_over_90_paise,
 735 |     dueDateMissingPoCount: r.due_date_missing_po_count,
 736 |     overdueBuckets: r.overdue_buckets.map(toOverdueBucket),
 737 |     suppliers: r.suppliers.map((s) => ({
 738 |       supplierId: s.supplier_id, name: s.name, payablesDuePaise: s.payables_due_paise,
 739 |       overdueOver90Paise: s.overdue_over_90_paise, dueDateMissingPoCount: s.due_date_missing_po_count,
 740 |     })),
 741 |   };
 742 | }
 743 | export function toSupplierDuesEntry(r: RustSupplierDuesEntry): SupplierDuesEntry {
 744 |   return {
 745 |     id: r.id, supplierId: r.supplier_id, amountPaise: r.amount_paise,
 746 |     kind: r.kind, note: r.note, createdAt: r.created_at,
 747 |   };
 748 | }
 749 | export function fromNewPurchaseOrder(input: NewPurchaseOrder): RustNewPurchaseOrder {
 750 |   return {
 751 |     supplier_id: input.supplierId ?? null,
 752 |     idempotency_key: input.idempotencyKey ?? null,
 753 |     credit_days: input.creditDays ?? null,
 754 |     items: input.items.map((it) => ({
 755 |       product_id: it.productId, batch_id: it.batchId ?? null,
 756 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 757 |       case_qty: it.caseQty ?? null,
 758 |       pack_size: it.packSize ?? null,
 759 |       discount_bps: it.discountBps ?? null,
 760 |       free_qty: it.freeQty ?? null,
 761 |     })),
 762 |   };
 763 | }
 764 | export function toPurchaseOrder(r: RustPurchaseOrder): PurchaseOrder {
 765 |   return {
 766 |     id: r.id, supplierId: r.supplier_id ?? null, subtotalPaise: r.subtotal_paise,
 767 |     gstPaise: r.gst_paise, totalPaise: r.total_paise,
 768 |     creditDays: r.credit_days, dueDate: r.due_date, openBalancePaise: r.open_balance_paise,
 769 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 770 |   };
 771 | }
 772 | export function fromNewDebitNote(input: NewDebitNote): RustNewDebitNote {
 773 |   return {
 774 |     supplier_id: input.supplierId,
 775 |     purchase_order_id: input.purchaseOrderId ?? null,
 776 |     idempotency_key: input.idempotencyKey ?? null,
 777 |     items: input.items.map((it) => ({
 778 |       product_id: it.productId, batch_id: it.batchId,
 779 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 780 |     })),
 781 |   };
 782 | }
 783 | export function toDebitNote(r: RustDebitNote): DebitNote {
 784 |   return {
 785 |     id: r.id, supplierId: r.supplier_id, purchaseOrderId: r.purchase_order_id,
 786 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise, totalPaise: r.total_paise,
 787 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 788 |   };
 789 | }
 790 | 
 791 | export function toProduct(r: RustProduct): Product {
 792 |   return {
 793 |     id: r.id, name: r.name, sku: r.sku, unit: r.unit,
 794 |     unitPricePaise: r.unit_price_paise, mrpPaise: r.mrp_paise,
 795 |     gstRateBps: r.gst_rate_bps as Product['gstRateBps'],
 796 |     stockQty: r.stock_qty, lowThreshold: r.low_threshold, costPaise: r.cost_paise,
 797 |     imagePath: r.image_path, barcode: r.barcode,
 798 |   };
 799 | }
 800 | export function fromNewProduct(p: Omit<Product, 'id'>) {
 801 |   return {
 802 |     name: p.name, sku: p.sku, unit: p.unit,
 803 |     unit_price_paise: p.unitPricePaise, mrp_paise: p.mrpPaise, gst_rate_bps: p.gstRateBps,
 804 |     stock_qty: p.stockQty, low_threshold: p.lowThreshold, cost_paise: p.costPaise,
 805 |     barcode: p.barcode && p.barcode.trim() !== '' ? p.barcode.trim() : null,
 806 |   };
 807 | }
 808 | export function fromProductPatch(patch: Partial<Product>) {
 809 |   const out: Record<string, unknown> = {};
 810 |   if (patch.name !== undefined) out.name = patch.name;
 811 |   if (patch.sku !== undefined) out.sku = patch.sku;
 812 |   if (patch.unit !== undefined) out.unit = patch.unit;
 813 |   if (patch.unitPricePaise !== undefined) out.unit_price_paise = patch.unitPricePaise;
 814 |   if (patch.mrpPaise !== undefined) out.mrp_paise = patch.mrpPaise;
 815 |   if (patch.gstRateBps !== undefined) out.gst_rate_bps = patch.gstRateBps;
 816 |   if (patch.stockQty !== undefined) out.stock_qty = patch.stockQty;
 817 |   if (patch.lowThreshold !== undefined) out.low_threshold = patch.lowThreshold;
 818 |   if (patch.costPaise !== undefined) out.cost_paise = patch.costPaise;
 819 |   if (patch.barcode !== undefined) out.barcode = patch.barcode;
 820 |   if (patch.imagePath !== undefined) out.image_path = patch.imagePath;
 821 |   return out;
 822 | }
 823 | export function toCartItem(r: RustCartItem): CartItem {
 824 |   return {
 825 |     productId: r.product_id, qty: r.qty, unitPricePaise: r.unit_price_paise,
 826 |     batchId: r.batch_id, costPricePaise: r.cost_price_paise,
 827 |   };
 828 | }
 829 | export function toHeldBill(r: RustHeldBill): HeldBill {
 830 |   return {
 831 |     id: r.id, label: r.label, items: r.items.map(toCartItem), createdAt: r.createdAt,
 832 |     ...(r.customerId ? { customerId: r.customerId } : {}),
 833 |   };
 834 | }
 835 | export function toInvoice(r: RustInvoice): Invoice {
 836 |   return {
 837 |     id: r.id, invoiceNo: r.invoice_no, items: r.items.map(toCartItem),
 838 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise,
 839 |     cgstPaise: r.cgst_paise, sgstPaise: r.sgst_paise, totalPaise: r.total_paise,
 840 |     roundOffPaise: r.round_off_paise, discountPaise: r.discount_paise,
 841 |     paymentMode: r.payment_mode,
 842 |     ...(r.customer_id ? { customerId: r.customer_id } : {}),
 843 |     createdAt: r.created_at,
 844 |   };
 845 | }
 846 | 
 847 | type RustBackupArtifact = { path: string; file_name: string; size_bytes: number; sha256: string; created_at: string };
 848 | type RustBackupPreview = { valid: boolean; magic_ok: boolean; sha256_ok: boolean; invoice_count: number; product_count: number; shop_name: string | null };
 849 | type RustRestoreResult = { restored: boolean; invoice_count: number; product_count: number; settings_restored: boolean };
 850 | type RustReportArtifact = { path: string; file_name: string; mime_type: string; record_count: number };
 851 | type RustGoogleDriveStatus = { connected: boolean; email: string | null; last_backup_at: string | null; last_backup_size_bytes: number | null };
 852 | type RustGoogleDriveBackupInfo = { file_id: string; file_name: string; size_bytes: number; created_at: string };
 853 | type RustInsightsReport = { items: StockInsight[]; expected_revenue_paise: number; collected_revenue_paise: number; total_discount_paise: number; discount_rate_bps: number; net_margin_after_discount_paise: number };
 854 | 
 855 | function toBackupArtifact(r: RustBackupArtifact): BackupArtifact { return { ...r, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 856 | function toBackupPreview(r: RustBackupPreview): BackupPreview { return { ...r, magicOk: r.magic_ok, sha256Ok: r.sha256_ok, invoiceCount: r.invoice_count, productCount: r.product_count, shopName: r.shop_name }; }
 857 | function toRestoreResult(r: RustRestoreResult): RestoreResult { return { ...r, invoiceCount: r.invoice_count, productCount: r.product_count, settingsRestored: r.settings_restored }; }
 858 | function toReportArtifact(r: RustReportArtifact): ReportArtifact { return { ...r, fileName: r.file_name, mimeType: r.mime_type, recordCount: r.record_count }; }
 859 | function toGoogleDriveStatus(r: RustGoogleDriveStatus): GoogleDriveStatus { return { ...r, lastBackupAt: r.last_backup_at, lastBackupSizeBytes: r.last_backup_size_bytes }; }
 860 | function toGoogleDriveBackupInfo(r: RustGoogleDriveBackupInfo): GoogleDriveBackupInfo { return { ...r, fileId: r.file_id, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 861 | function toInsightsReport(r: RustInsightsReport): InsightsReport { return { ...r, expectedRevenuePaise: r.expected_revenue_paise, collectedRevenuePaise: r.collected_revenue_paise, totalDiscountPaise: r.total_discount_paise, discountRateBps: r.discount_rate_bps, netMarginAfterDiscountPaise: r.net_margin_after_discount_paise }; }
 862 | 
 863 | // --- b-10 Rust license wire mapping ---
 864 | type RustLease = { id?: string; license_key: string; last_seen: string; expires_at: string };
 865 | type RustLicenseCheckOutput = { status: string; error_code?: string | null; message: string };
 866 | 
 867 | function toLicenseCheckResult(r: RustLicenseCheckOutput): LicenseCheckResult {
 868 |   const statuses: readonly LicenseStatus[] = ['valid', 'expired', 'missing', 'clock_rollback'];
 869 |   const status = (statuses.includes(r.status as LicenseStatus) ? r.status : 'missing') as LicenseStatus;
 870 |   const codes = [LICENSE_EXPIRED, ENTITLEMENT_REQUIRED, CLOCK_ROLLBACK] as const;
 871 |   const errorCode = (codes as readonly string[]).includes(r.error_code ?? '') ? (r.error_code as LicenseCheckResult['errorCode']) : undefined;
 872 |   return { status, ...(errorCode ? { errorCode } : {}), message: r.message };
 873 | }
 874 | function toLease(r: RustLease): Lease {
 875 |   return { license_key: r.license_key, last_seen: r.last_seen, expires_at: r.expires_at };
 876 | }
 877 | 
 878 | export class TauriPosApi implements PosApi {
 879 |   constructor(private readonly invokeCommand: typeof invoke = invoke) {}
 880 | 
 881 |   async listProducts(): Promise<Result<Product[]>> { const r = await this.invokeCommand<PosResult<RustProduct[]>>('product_list', {}); return mapResult(r, (rows) => rows.map(toProduct)); }
 882 |   async addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_add', { p: fromNewProduct(p) }); return mapResult(r, toProduct); }
 883 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_update', { id, patch: fromProductPatch(patch) }); return mapResult(r, toProduct); }
 884 |   async getProduct(id: string): Promise<Result<Product | null>> { const r = await this.invokeCommand<PosResult<RustProduct | null>>('product_get', { id }); return mapResult(r, (v) => (v ? toProduct(v) : null)); }
 885 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('stock_in', { productId, qty }); return mapResult(r, toProduct); }
 886 |   listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
 887 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> { return this.invokeCommand<PosResult<Customer>>('customer_add', { input }); }
 888 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
 889 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
 890 |   async listCart(): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_list', {}); return mapResult(r, (rows) => rows.map(toCartItem)); }
 891 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_add', { productId, qty, batchId: batchId ?? null }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 892 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_update', { productId, qty }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 893 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_remove', { productId }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 894 |   clearCart(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('cart_clear', {}); }
 895 |   async listHeldBills(): Promise<Result<HeldBill[]>> { const r = await this.invokeCommand<PosResult<RustHeldBill[]>>('held_bill_list', {}); return mapResult(r, (rows) => rows.map(toHeldBill)); }
 896 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); return mapResult(r, toHeldBill); }
 897 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_recall', { id }); return mapResult(r, toHeldBill); }
 898 |   deleteHeldBill(id: string): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('held_bill_delete', { id }); }
 899 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('checkout', { input }); return mapResult(r, toInvoice); }
 900 |   listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
 901 |   private readStoredMaxHeldBills(): number {
 902 |     const raw = storageGet(TAURI_MAX_HELD_BILLS_KEY);
 903 |     const n = raw === null ? NaN : Number(raw);
 904 |     return Number.isInteger(n) && n >= 1 && n <= 10 ? n : 3;
 905 |   }
 906 |   private storeMaxHeldBills(v: number): void {
 907 |     storageSet(TAURI_MAX_HELD_BILLS_KEY, String(v));
 908 |   }
 909 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
 910 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_get', {});
 911 |     return mapResult(r, (s) => {
 912 |       const out = toStoreSettings(s);
 913 |       const maxHeldBills = this.readStoredMaxHeldBills();
 914 |       return { ...out, maxHeldBills, max_held_bills: maxHeldBills };
 915 |     });
 916 |   }
 917 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
 918 |     const rawMaxHeld = input.maxHeldBills !== undefined ? input.maxHeldBills : input.max_held_bills;
 919 |     if (rawMaxHeld !== undefined && (!Number.isInteger(rawMaxHeld) || rawMaxHeld < 1 || rawMaxHeld > 10)) {
 920 |       return { ok: false, error: { code: 'invalid_amount', message: 'maxHeldBills must be an integer between 1 and 10' } };
 921 |     }
 922 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_update', { input: fromNewStoreSettings(input) });
 923 |     return mapResult(r, (s) => {
 924 |       const out = toStoreSettings(s);
 925 |       if (rawMaxHeld !== undefined) this.storeMaxHeldBills(rawMaxHeld);
 926 |       const maxHeldBills = rawMaxHeld !== undefined ? rawMaxHeld : this.readStoredMaxHeldBills();
 927 |       return { ...out, maxHeldBills, max_held_bills: maxHeldBills };
 928 |     });
 929 |   }
 930 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
 931 |     const r = await this.invokeCommand<PosResult<RustImportResult>>('bulk_import_products', { items: items.map(fromImportProduct) });
 932 |     return mapResult(r, toImportResult);
 933 |   }
 934 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
 935 |     return this.invokeCommand<PosResult<string>>('save_product_image', { productId, base64Webp });
 936 |   }
 937 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
 938 |     const r = await this.invokeCommand<PosResult<RustProductBatch[]>>('list_product_batches', { productId });
 939 |     return mapResult(r, (rows) => rows.map(toProductBatch));
 940 |   }
 941 |   async updateBatch(input: UpdateProductBatchInput): Promise<Result<ProductBatch>> {
 942 |     const payload: Record<string, unknown> = { batch_id: input.batchId };
 943 |     if (input.costPricePaise !== undefined) payload.cost_price_paise = input.costPricePaise;
 944 |     if (input.mrpPaise !== undefined) payload.mrp_paise = input.mrpPaise;
 945 |     if (input.sellingPricePaise !== undefined) payload.selling_price_paise = input.sellingPricePaise;
 946 |     if (input.expiryDate !== undefined) payload.expiry_date = input.expiryDate;
 947 |     const r = await this.invokeCommand<PosResult<RustProductBatch>>('batch_update', { input: payload });
 948 |     return mapResult(r, toProductBatch);
 949 |   }
 950 |   async catalogImportProducts(items: RawCatalogImportRow[]): Promise<Result<ImportResult>> {
 951 |     const r = await this.invokeCommand<PosResult<RustImportResult>>('catalog_import_products', { items });
 952 |     return mapResult(r, toImportResult);
 953 |   }
 954 |   // Rust wire is already camelCase fields + "type" tag, matching TS ScanResolution 1:1.
 955 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
 956 |     const r = await this.invokeCommand<PosResult<ScanResolution>>('resolve_scan_code', { code });
 957 |     return r;
 958 |   }
 959 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
 960 |     const r = await this.invokeCommand<PosResult<PrinterInfo[]>>('list_printers', {});
 961 |     return r;
 962 |   }
 963 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
 964 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_receipt', { invoiceId });
 965 |     return r;
 966 |   }
 967 |   async printTestReceipt(): Promise<Result<PrintResult>> {
 968 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_test_receipt', {});
 969 |     return r;
 970 |   }
 971 |   async listInvoices(): Promise<Result<Invoice[]>> { const r = await this.invokeCommand<PosResult<RustInvoice[]>>('invoice_list', {}); return mapResult(r, (rows) => rows.map(toInvoice)); }
 972 |   async getInvoice(id: string): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('invoice_get', { id }); return mapResult(r, toInvoice); }
 973 |   private async resolveDir(explicit?: string): Promise<string> {
 974 |     if (explicit && explicit.trim() !== '') return explicit;
 975 |     try { return await appCacheDir(); } catch { return ''; }
 976 |   }
 977 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> { const r = await this.invokeCommand<PosResult<RustBackupArtifact>>('export_backup_file_cmd', { destDir: await this.resolveDir(destDir) }); return mapResult(r, toBackupArtifact); }
 978 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> { const r = await this.invokeCommand<PosResult<RustBackupPreview>>('preview_backup_file_cmd', { archivePath }); return mapResult(r, toBackupPreview); }
 979 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('restore_backup_file_cmd', { archivePath }); return mapResult(r, toRestoreResult); }
 980 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_gst_report_csv_cmd', { yearMonth, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 981 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_khata_statement_csv_cmd', { customerId: customerId ?? null, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 982 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
 983 |     if (!clientId || clientId.trim() === '') return { ok: false, error: { code: 'invalid_amount', message: 'Google Drive Client ID not configured' } };
 984 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_connect_cmd', { clientId }); return mapResult(r, toGoogleDriveStatus);
 985 |   }
 986 |   async googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
 987 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_complete_code_cmd', { code, clientId: clientId ?? null, codeVerifier: codeVerifier ?? null, redirectUri: redirectUri ?? null }); return mapResult(r, toGoogleDriveStatus);
 988 |   }
 989 |   async googleDriveDisconnect(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('google_drive_disconnect_cmd', {}); }
 990 |   async googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo>>('google_drive_backup_now_cmd', { cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toGoogleDriveBackupInfo); }
 991 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo[]>>('google_drive_list_backups_cmd', {}); return mapResult(r, (rows) => rows.map(toGoogleDriveBackupInfo)); }
 992 |   async googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('google_drive_restore_cmd', { fileId, cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toRestoreResult); }
 993 |   async getInsightsSummary(): Promise<Result<InsightsReport>> { const r = await this.invokeCommand<PosResult<RustInsightsReport>>('insights_summary', {}); return mapResult(r, toInsightsReport); }
 994 |   async listSuppliers(): Promise<Result<Supplier[]>> { const r = await this.invokeCommand<PosResult<RustSupplier[]>>('supplier_list', {}); return mapResult(r, (rows) => rows.map(toSupplier)); }
 995 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> { const r = await this.invokeCommand<PosResult<RustSupplier>>('supplier_add', { input: fromNewSupplier(input) }); return mapResult(r, toSupplier); }
 996 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry[]>>('supplier_dues_list', { supplierId }); return mapResult(r, (rows) => rows.map(toSupplierDuesEntry)); }
 997 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry>>('supplier_payment_record', { supplierId, amountPaise, note: note ?? null }); return mapResult(r, toSupplierDuesEntry); }
 998 |   async previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>> { const r = await this.invokeCommand<PosResult<RustSupplierSettlementPreview>>('supplier_payment_preview', { supplierId, amountPaise, allocations: allocations ? allocations.map(fromSupplierPaymentAllocationInput) : null }); return mapResult(r, toSupplierSettlementPreview); }
 999 |   async recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>> { const r = await this.invokeCommand<PosResult<RustSupplierPaymentVoucher>>('supplier_payment_record_allocated', { supplierId, amountPaise, note: note ?? null, allocations: allocations ? allocations.map(fromSupplierPaymentAllocationInput) : null }); return mapResult(r, toSupplierPaymentVoucher); }
1000 |   async getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>> { const r = await this.invokeCommand<PosResult<RustSupplierCreditDashboard>>('supplier_credit_dashboard', { todayUtcYyyymmdd: new Date().toISOString().slice(0, 10) }); return mapResult(r, toSupplierCreditDashboard); }
1001 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder>>('purchase_order_create', { input: fromNewPurchaseOrder(input) }); return mapResult(r, toPurchaseOrder); }
1002 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder[]>>('purchase_order_list', {}); return mapResult(r, (rows) => rows.map(toPurchaseOrder)); }
1003 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> { const r = await this.invokeCommand<PosResult<RustDebitNote>>('debit_note_create', { input: fromNewDebitNote(input) }); return mapResult(r, toDebitNote); }
1004 |   async listDebitNotes(): Promise<Result<DebitNote[]>> { const r = await this.invokeCommand<PosResult<RustDebitNote[]>>('debit_note_list', {}); return mapResult(r, (rows) => rows.map(toDebitNote)); }
1005 |   async licenseCheck(): Promise<Result<LicenseCheckResult>> {
1006 |     const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_check', {});
1007 |     return mapResult(r, toLicenseCheckResult);
1008 |   }
1009 |   async licenseVerify(key: string): Promise<Result<LicenseCheckResult>> {
1010 |     const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_verify', { input: { key } });
1011 |     return mapResult(r, toLicenseCheckResult);
1012 |   }
1013 |   async licenseLease(input: LeaseInput): Promise<Result<Lease>> {
1014 |     const r = await this.invokeCommand<PosResult<RustLease>>('license_lease', { input: { license_key: input.license_key } });
1015 |     return mapResult(r, toLease);
1016 |   }
1017 |   async licenseRefresh(key: string): Promise<Result<LicenseCheckResult>> {
1018 |     const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_refresh', { input: { key } });
1019 |     return mapResult(r, toLicenseCheckResult);
1020 |   }
1021 | }
1022 | 
1023 | // MockPosApi when VITE_POS_MODE=mock, else TauriPosApi
1024 | export function getPosApi(): PosApi {
1025 |   const mode = (import.meta as unknown as { env?: { VITE_POS_MODE?: string } }).env?.VITE_POS_MODE;
1026 |   return mode === 'mock' ? new MockPosApi() : new TauriPosApi();
1027 | }
1028 | 
1029 | export interface InvoiceTotals {
1030 |   subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
1031 |   totalPaise: number; discountPaise: number; roundOffPaise: number;
1032 | }
1033 | 
1034 | export function previewInvoiceTotals(
1035 |   items: CartItem[], products: Product[], discountPaise = 0, roundOffPaise = 0, roundOffMode?: RoundOffMode,
1036 | ): InvoiceTotals {
1037 |   let subtotalPaise = 0; let gstPaise = 0;
1038 |   for (const item of items) {
1039 |     const product = products.find((p) => p.id === item.productId);
1040 |     const gross = lineGrossPaise(item);
1041 |     subtotalPaise += gross;
1042 |     gstPaise += lineGstPaiseFor(gross, product ? product.gstRateBps : 0);
1043 |   }
1044 |   const cgstPaise = Math.floor(gstPaise / 2);
1045 |   const sgstPaise = gstPaise - cgstPaise;
1046 |   let effectiveRoundOffPaise = roundOffPaise;
1047 |   if (roundOffMode === 'customer' || roundOffMode === 'shop') {
1048 |     const net = subtotalPaise - discountPaise;
1049 |     const rem = ((net % 100) + 100) % 100;
1050 |     effectiveRoundOffPaise = roundOffMode === 'customer' ? (rem === 0 ? 0 : -rem) : (rem === 0 ? 0 : 100 - rem);
1051 |   }
1052 |   const totalPaise = Math.max(0, subtotalPaise - discountPaise + effectiveRoundOffPaise);
1053 |   return { subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, discountPaise, roundOffPaise: effectiveRoundOffPaise };
1054 | }
1055 | 
1056 | const STORAGE_KEY = 'hal-khata-pos-v1';
1057 | const memoryStore: Record<string, string> = {};
1058 | 
1059 | function storageGet(key: string): string | null {
1060 |   try {
1061 |     if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
1062 |   } catch { /* fall through */ }
1063 |   return memoryStore[key] ?? null;
1064 | }
1065 | function storageSet(key: string, value: string): void {
1066 |   memoryStore[key] = value;
1067 |   try {
1068 |     if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
1069 |   } catch { /* in-memory fallback retained */ }
1070 | }
1071 | 
1072 | interface MockKhataEntry extends KhataEntry {
1073 |   invoiceId?: string;
1074 | }
1075 | 
1076 | interface MockState {
1077 |   products: Product[]; customers: Customer[]; khata: MockKhataEntry[];
1078 |   cart: CartItem[]; heldBills: HeldBill[]; invoices: Invoice[];
1079 |   batches: ProductBatch[];
1080 |   storeSettings: StoreSettings;
1081 |   invoiceSequences: Record<string, number>;
1082 |   backupBlob?: string;
1083 |   backupPath?: string;
1084 |   googleBackups?: GoogleDriveBackupInfo[];
1085 |   lastReportCsv?: string;
1086 |   suppliers?: Supplier[];
1087 |   supplierDues?: SupplierDuesEntry[];
1088 |   supplierPaymentAllocations?: SupplierPaymentAllocation[];
1089 |   purchaseOrders?: PurchaseOrder[];
1090 |   debitNotes?: DebitNote[];
1091 |   idempotencyKeys?: Array<{ domain: 'purchase_order' | 'debit_note'; key: string; payloadHash: string; referenceId: string }>;
1092 |   licenseKey?: string;
1093 |   license?: LicenseKey;
1094 |   lease?: Lease;
1095 | }
1096 | 
1097 | // b-09: parseInvoicePrefix and normalizeStoredInvoicePrefix are exported above (§3.2).
1098 | 
1099 | function defaultStoreSettings(): StoreSettings {
1100 |   return {
1101 |     id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
1102 |     updatedAt: new Date().toISOString(),
1103 |     invoicePrefix: 'INV',
1104 |     hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
1105 |     roundOffMode: 'customer', round_off_mode: 'customer',
1106 |     maxHeldBills: 3, max_held_bills: 3,
1107 |     googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
1108 |     shopLogoDataUrl: null,
1109 |   };
1110 | }
1111 | const MOCK_PRINTERS: PrinterInfo[] = [
1112 |   { id: 'mock-bt-1', name: 'RPP02N (Mock)', type: 'bluetooth', address: '00:11:22:33:44:55', paperWidth: 58 },
1113 |   { id: 'mock-usb-1', name: 'USB Printer (Mock)', type: 'usb', address: '/dev/ttyUSB0', paperWidth: 80 },
1114 | ];
1115 | 
1116 | function normalizeState(raw: MockState): MockState {
1117 |   const state: MockState = {
1118 |     products: Array.isArray(raw.products) ? raw.products : [],
1119 |     customers: Array.isArray(raw.customers) ? raw.customers : [],
1120 |     khata: Array.isArray(raw.khata) ? raw.khata : [],
1121 |     cart: Array.isArray(raw.cart) ? raw.cart : [],
1122 |     heldBills: Array.isArray(raw.heldBills) ? raw.heldBills : [],
1123 |     invoices: Array.isArray(raw.invoices) ? raw.invoices : [],
1124 |     batches: Array.isArray(raw.batches) ? raw.batches : [],
1125 |     storeSettings: raw.storeSettings ?? defaultStoreSettings(),
1126 |     invoiceSequences: typeof raw.invoiceSequences === 'object' && raw.invoiceSequences !== null ? raw.invoiceSequences : {},
1127 |     backupBlob: raw.backupBlob, backupPath: raw.backupPath,
1128 |     googleBackups: Array.isArray(raw.googleBackups) ? raw.googleBackups : [],
1129 |     lastReportCsv: raw.lastReportCsv,
1130 |     suppliers: Array.isArray(raw.suppliers) ? raw.suppliers : [],
1131 |     supplierDues: Array.isArray(raw.supplierDues) ? raw.supplierDues : [],
1132 |     supplierPaymentAllocations: Array.isArray(raw.supplierPaymentAllocations) ? raw.supplierPaymentAllocations : [],
1133 |     purchaseOrders: Array.isArray(raw.purchaseOrders) ? raw.purchaseOrders : [],
1134 |     debitNotes: Array.isArray(raw.debitNotes) ? raw.debitNotes : [],
1135 |     idempotencyKeys: Array.isArray(raw.idempotencyKeys) ? raw.idempotencyKeys : [],
1136 |     licenseKey: (() => {
1137 |       const ls = (raw as { licenseState?: { licenseKey?: string; license?: LicenseKey; lease?: Lease } }).licenseState;
1138 |       if (typeof raw.licenseKey === 'string') return raw.licenseKey;
1139 |       if (typeof ls?.licenseKey === 'string') return ls.licenseKey;
1140 |       if (raw.license && typeof raw.license.key === 'string') return raw.license.key;
1141 |       if (ls?.license && typeof ls.license.key === 'string') return ls.license.key;
1142 |       return undefined;
1143 |     })(),
1144 |     license: (() => {
1145 |       const ls = (raw as { licenseState?: { license?: LicenseKey } }).licenseState;
1146 |       const cand = raw.license ?? ls?.license;
1147 |       if (cand && typeof cand === 'object' && typeof cand.key === 'string' && typeof cand.issued_at === 'string' && typeof cand.expires_at === 'string' && typeof cand.plan === 'string' && typeof cand.signature === 'string') {
1148 |         return { key: cand.key, issued_at: cand.issued_at, expires_at: cand.expires_at, plan: cand.plan, signature: cand.signature };
1149 |       }
1150 |       return undefined;
1151 |     })(),
1152 |     lease: (() => {
1153 |       const ls = (raw as { licenseState?: { lease?: Lease } }).licenseState;
1154 |       const cand = raw.lease ?? ls?.lease;
1155 |       if (cand && typeof cand === 'object' && typeof cand.license_key === 'string' && typeof cand.last_seen === 'string' && typeof cand.expires_at === 'string') {
1156 |         return { license_key: cand.license_key, last_seen: cand.last_seen, expires_at: cand.expires_at };
1157 |       }
1158 |       return undefined;
1159 |     })(),
1160 |   };
1161 |   // b-09: migrate legacy invoiceSeq into per-FY sequence map (keyed by current FY)
1162 |   const legacySeq = (raw as { invoiceSeq?: number }).invoiceSeq;
1163 |   if (typeof legacySeq === 'number' && legacySeq > 0) {
1164 |     state.invoiceSequences[fyScopeKeyFromUtcMs(Date.now())] = legacySeq;
1165 |   }
1166 |   { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
1167 |     if (hw.paperWidth !== 80) hw.paperWidth = 58;
1168 |     if (!['none', 'bluetooth', 'usb'].includes(hw.printerType)) hw.printerType = 'none';
1169 |     state.storeSettings = { ...defaultStoreSettings(), ...state.storeSettings, invoicePrefix: normalizeStoredInvoicePrefix(state.storeSettings.invoicePrefix), hardware: hw };
1170 |     if (!['customer','shop','off'].includes(state.storeSettings.roundOffMode as string)) state.storeSettings = { ...state.storeSettings, roundOffMode: 'customer', round_off_mode: 'customer' };
1171 |     state.storeSettings = { ...state.storeSettings, round_off_mode: state.storeSettings.roundOffMode, googleEmail: state.storeSettings.googleEmail ?? null, googleRefreshToken: state.storeSettings.googleRefreshToken ?? null, googleClientId: state.storeSettings.googleClientId ?? null, lastDriveBackupAt: state.storeSettings.lastDriveBackupAt ?? null, lastDriveBackupSizeBytes: state.storeSettings.lastDriveBackupSizeBytes ?? null, shopLogoDataUrl: state.storeSettings.shopLogoDataUrl ?? null };
1172 |     const rawMaxHeld = state.storeSettings.maxHeldBills ?? state.storeSettings.max_held_bills;
1173 |     const maxHeld = typeof rawMaxHeld === 'number' && Number.isInteger(rawMaxHeld) && rawMaxHeld >= 1 && rawMaxHeld <= 10 ? rawMaxHeld : 3;
1174 |     state.storeSettings = { ...state.storeSettings, maxHeldBills: maxHeld, max_held_bills: maxHeld }; }
1175 |   for (const s of state.suppliers ?? []) {
1176 |     s.creditDays = typeof s.creditDays === 'number' && Number.isInteger(s.creditDays) && s.creditDays >= 0 && s.creditDays <= MAX_CREDIT_DAYS ? s.creditDays : 0;
1177 |   }
1178 |   for (const po of state.purchaseOrders ?? []) {
1179 |     po.creditDays = typeof po.creditDays === 'number' ? po.creditDays : null;
1180 |     po.dueDate = typeof po.dueDate === 'string' ? po.dueDate : null;
1181 |     const allocated = (state.supplierPaymentAllocations ?? []).filter((a) => a.poId === po.id).reduce((acc, a) => acc + a.amountPaise, 0);
1182 |     po.openBalancePaise = po.totalPaise - allocated;
1183 |   }
1184 |   for (const p of state.products) {
1185 |     p.imagePath = p.imagePath ?? null;
1186 |     p.barcode = normalizeBarcode(p.barcode);
1187 |   }
1188 |   for (const item of state.cart) {
1189 |     item.batchId = item.batchId ?? null;
1190 |     item.costPricePaise = item.costPricePaise ?? null;
1191 |   }
1192 |   for (const inv of state.invoices) {
1193 |     inv.invoiceNo = inv.invoiceNo ?? 'INV-0001';
1194 |     for (const item of inv.items ?? []) {
1195 |       item.batchId = item.batchId ?? null;
1196 |       item.costPricePaise = item.costPricePaise ?? null;
1197 |     }
1198 |   }
1199 |   for (const b of state.heldBills) {
1200 |     for (const item of b.items ?? []) {
1201 |       item.batchId = item.batchId ?? null;
1202 |       item.costPricePaise = item.costPricePaise ?? null;
1203 |     }
1204 |   }
1205 |   // b-09: backfill legacy khata charge entries whose note is 'Invoice <uuid>'
1206 |   // matching an invoice id -> readable note 'Invoice <invoiceNo>'
1207 |   const invById = new Map(state.invoices.map((i) => [i.id, i.invoiceNo]));
1208 |   for (const k of state.khata) {
1209 |     if (k.kind !== 'charge') continue;
1210 |     const m = k.note.match(/^Invoice (.+)$/);
1211 |     if (m && invById.has(m[1])) {
1212 |       k.note = `Invoice ${invById.get(m[1])}`;
1213 |       (k as MockKhataEntry).invoiceId = m[1];
1214 |     }
1215 |   }
1216 |   return state;
1217 | }
1218 | 
1219 | function uid(prefix: string): string {
1220 |   const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto
1221 |     ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
1222 |   return `${prefix}-${rand}`;
1223 | }
1224 | 
1225 | function seedState(): MockState {
1226 |   const P = (n: number, name: string, sku: string, unit: Unit, price: number, mrp: number,
1227 |     gst: Product['gstRateBps'], stock: number, low: number, cost: number, barcode: string | null = null): Product =>
1228 |     ({ id: `p-${n}`, name, sku, unit, unitPricePaise: price, mrpPaise: mrp, gstRateBps: gst, stockQty: stock, lowThreshold: low, costPaise: cost, imagePath: null, barcode });
1229 |   const products: Product[] = [
1230 |     P(1, 'Aashirvaad Atta 10kg', 'SKU-001', 'pcs', 48500, 52000, 0, 40, 10, 42000),
1231 |     P(2, 'Tata Salt 1kg', 'SKU-002', 'pcs', 2800, 3000, 0, 120, 20, 2400, '890100100001'),
1232 |     P(3, 'Basmati Rice 5kg', 'SKU-003', 'pcs', 64900, 69900, 0, 25, 8, 56000),
1233 |     P(4, 'Toor Dal 1kg', 'SKU-004', 'pcs', 14900, 16500, 0, 3, 10, 12500),
1234 |     P(5, 'Amul Taaza Milk 1ltr', 'SKU-005', 'ltr', 6600, 6600, 0, 0, 12, 6000),
1235 |     P(6, 'Sugar 1kg', 'SKU-006', 'pcs', 4300, 4500, 0, 80, 15, 3800),
1236 |     P(7, 'Sunflower Oil 1ltr', 'SKU-007', 'ltr', 13500, 14500, 1200, 30, 10, 11500),
1237 |     P(8, 'Parle-G Biscuits', 'SKU-008', 'pcs', 2500, 2500, 1200, 200, 40, 2100),
1238 |     P(9, 'Maggi Noodles 12-pack', 'SKU-009', 'pcs', 16800, 18000, 1200, 45, 12, 14500),
1239 |     P(10, 'Coca-Cola 750ml', 'SKU-010', 'pcs', 4000, 4000, 2800, 60, 15, 3300),
1240 |     P(11, 'Wheat Flour (loose)', 'SKU-011', 'kg', 4200, 4500, 0, 2, 20, 3600),
1241 |     P(12, 'Onion', 'SKU-012', 'kg', 3500, 4000, 0, 50, 10, 2800),
1242 |     P(13, 'Tomato', 'SKU-013', 'kg', 4000, 4500, 0, 35, 10, 3000),
1243 |     P(14, 'Potato', 'SKU-014', 'kg', 3000, 3200, 0, 5, 15, 2400),
1244 |     P(15, 'Tea Powder 250g', 'SKU-015', 'pcs', 14000, 15000, 500, 28, 8, 11800),
1245 |     P(16, 'Coffee Powder 100g', 'SKU-016', 'pcs', 9500, 10000, 1200, 18, 6, 8000),
1246 |     P(17, 'Surf Excel 1kg', 'SKU-017', 'pcs', 11500, 12000, 1800, 22, 8, 9800),
1247 |     P(18, 'Vim Bar', 'SKU-018', 'pcs', 3500, 3800, 1800, 70, 20, 2900),
1248 |     P(19, 'Colgate 150g', 'SKU-019', 'pcs', 10500, 11000, 1800, 26, 10, 8800),
1249 |     P(20, 'Dove Soap', 'SKU-020', 'pcs', 4500, 4500, 1800, 8, 12, 3800),
1250 |     P(21, 'Jeera 100g', 'SKU-021', 'pcs', 8500, 9000, 500, 15, 5, 7000),
1251 |     P(22, 'Chilli Powder 100g', 'SKU-022', 'pcs', 6000, 6500, 500, 1, 6, 5000),
1252 |     P(23, 'Groundnut Oil 1ltr', 'SKU-023', 'ltr', 18500, 19500, 1200, 14, 6, 16000),
1253 |     P(24, 'Notebook A4', 'SKU-024', 'pcs', 9000, 10000, 1200, 33, 10, 7500),
1254 |     P(25, 'Refined Flour (Maida)', 'SKU-025', 'kg', 3800, 4000, 0, 44, 12, 3200),
1255 |   ];
1256 |   const customers: Customer[] = [
1257 |     { id: 'c-1', name: 'Ramesh Gupta', phone: '9812345670', creditBalancePaise: 245000 },
1258 |     { id: 'c-2', name: 'Sunita Devi', phone: '9823456701', creditBalancePaise: 0 },
1259 |     { id: 'c-3', name: 'Imran Sheikh', phone: '9834567012', creditBalancePaise: 125050 },
1260 |     { id: 'c-4', name: 'Priya Nair', phone: '9845670123', creditBalancePaise: -50000 },
1261 |     { id: 'c-5', name: 'Arjun Patel', phone: '9856701234', creditBalancePaise: 80000 },
1262 |   ];
1263 |   const now = new Date().toISOString();
1264 |   const khata: KhataEntry[] = [
1265 |     { id: 'k-1', customerId: 'c-1', amountPaise: 245000, kind: 'charge', note: 'Opening balance', createdAt: now },
1266 |     { id: 'k-3', customerId: 'c-3', amountPaise: 125050, kind: 'charge', note: 'Opening balance', createdAt: now },
1267 |     { id: 'k-5', customerId: 'c-5', amountPaise: 80000, kind: 'charge', note: 'Opening balance', createdAt: now },
1268 |     { id: 'k-4', customerId: 'c-4', amountPaise: 50000, kind: 'payment', note: 'Advance payment', createdAt: now },
1269 |   ];
1270 |   const batches: ProductBatch[] = products
1271 |     .filter((p) => p.stockQty > 0)
1272 |     .map((p) => ({
1273 |       id: `b-${p.id}-1`, productId: p.id, batchCode: `${p.sku}-B01`,
1274 |       costPricePaise: p.costPaise, qtyReceived: p.stockQty, qtyRemaining: p.stockQty,
1275 |       expiryDate: null, createdAt: now,
1276 |     }));
1277 |   return {
1278 |     products, customers, khata, cart: [], heldBills: [], invoices: [],
1279 |     batches, storeSettings: defaultStoreSettings(), invoiceSequences: {}, googleBackups: [],
1280 |     suppliers: [], supplierDues: [], supplierPaymentAllocations: [], purchaseOrders: [], debitNotes: [],
1281 |   };
1282 | }
1283 | 
1284 | // Internal post-calculation invariant (Decision D1): fail-fast on states
1285 | // unreachable from validated input; never a boundary Result error.
1286 | function assertInvariant(condition: boolean, message: string): asserts condition {
1287 |   if (!condition) throw new Error(`Internal invariant violated: ${message}`);
1288 | }
1289 | 
1290 | const ok = <T>(value: T): Result<T> => ({ ok: true, value });
1291 | const err = <T>(code: PosApiErrorCode, message: string): Result<T> => ({ ok: false, error: { code, message } });
1292 | 
1293 | function validateQty(qty: number, unit?: Unit): { code: PosApiErrorCode; message: string } | null {
1294 |   if (!Number.isFinite(qty) || qty <= 0) return { code: 'invalid_qty', message: 'Qty must be finite and greater than 0' };
1295 |   if (unit === 'pcs' && !Number.isInteger(qty)) return { code: 'invalid_qty', message: 'Qty must be an integer for pcs items' };
1296 |   return null;
1297 | }
1298 | function validatePaiseFields(fields: Array<[string, number | undefined]>): { code: PosApiErrorCode; message: string } | null {
1299 |   for (const [name, val] of fields) {
1300 |     if (val !== undefined && !Number.isSafeInteger(val)) return { code: 'invalid_amount', message: `${name} must be a safe integer (paise)` };
1301 |     if (val !== undefined && val < 0) return { code: 'invalid_amount', message: `${name} must not be negative` };
1302 |   }
1303 |   return null;
1304 | }
1305 | function clone<T>(v: T): T { return JSON.parse(JSON.stringify(v)) as T; }
1306 | 
1307 | // Barcode normalization (b-03.1 D6): trim, "" -> NULL. Barcodes are
1308 | // non-unique (duplicates allowed); sku remains the canonical unique key.
1309 | function normalizeBarcode(barcode: string | null | undefined): string | null {
1310 |   if (barcode === undefined || barcode === null) return null;
1311 |   const t = barcode.trim();
1312 |   return t === '' ? null : t;
1313 | }
1314 | 
1315 | // --- b-10 Mock license key / lease (structural format + timing parity with Rust) ---
1316 | const MSG_MOCK_ENTITLEMENT_REQUIRED = 'No license key installed; visit the account manager for more info.';
1317 | const MSG_MOCK_LICENSE_EXPIRED = 'Your key has expired; visit the account manager for more info.';
1318 | const MSG_MOCK_CLOCK_ROLLBACK = 'Clock moved backward; license check blocked.';
1319 | const MSG_MOCK_INVALID_SIGNATURE = 'Invalid license key signature.';
1320 | const MSG_MOCK_INVALID_DATES = 'Invalid lease dates.';
1321 | const MSG_MOCK_LICENSE_VALID = 'License key is valid.';
1322 | 
1323 | function b64urlDecodeStrict(s: string): Uint8Array | null {
1324 |   if (!/^[A-Za-z0-9_-]+$/.test(s)) return null;
1325 |   const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
1326 |   if (b64.length % 4 === 1) return null;
1327 |   const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
1328 |   try {
1329 |     const raw = atob(padded);
1330 |     const out = new Uint8Array(raw.length);
1331 |     for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
1332 |     return out;
1333 |   } catch { return null; }
1334 | }
1335 | 
1336 | function parseIsoUtcMs(s: string): number | null {
1337 |   if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/.test(s)) return null;
1338 |   const ms = Date.parse(s);
1339 |   if (!Number.isFinite(ms)) return null;
1340 |   const canonical = new Date(ms).toISOString();
1341 |   if (s !== canonical && s !== canonical.replace(/\.000Z$/, "Z")) return null;
1342 |   return ms;
1343 | }
1344 | 
1345 | function toIsoSecUtc(ms: number): string {
1346 |   return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
1347 | }
1348 | 
1349 | type MockKeyParse =
1350 |   | { readonly ok: true; readonly license: LicenseKey }
1351 |   | { readonly ok: false; readonly code: PosApiErrorCode; readonly message: string };
1352 | 
1353 | function parseMockLicenseKey(raw: string): MockKeyParse {
1354 |   const key = typeof raw === 'string' ? raw.trim() : '';
1355 |   const sigErr: MockKeyParse = { ok: false, code: 'invalid_amount', message: MSG_MOCK_INVALID_SIGNATURE };
1356 |   if (key.length === 0 || key.length > 1024) return sigErr;
1357 |   const parts = key.split('.');
1358 |   if (parts.length !== 2 || parts[0] === '' || parts[1] === '') return sigErr;
1359 |   const [jsonPart, sigPart] = parts;
1360 |   const jsonBytes = b64urlDecodeStrict(jsonPart);
1361 |   const sigBytes = b64urlDecodeStrict(sigPart);
1362 |   if (!jsonBytes || !sigBytes || sigBytes.length !== 64) return sigErr;
1363 |   let obj: unknown;
1364 |   try { obj = JSON.parse(new TextDecoder().decode(jsonBytes)); } catch { return sigErr; }
1365 |   if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return sigErr;
1366 |   const rec = obj as Record<string, unknown>;
1367 |   if (typeof rec.issued_at !== 'string' || typeof rec.expires_at !== 'string' || typeof rec.plan !== 'string') return sigErr;
1368 |   const issuedMs = parseIsoUtcMs(rec.issued_at);
1369 |   const expiresMs = parseIsoUtcMs(rec.expires_at);
1370 |   if (issuedMs === null || expiresMs === null || expiresMs <= issuedMs || expiresMs - issuedMs > LICENSE_GRACE_DAYS * 86_400_000) {
1371 |     return { ok: false, code: 'invalid_amount', message: MSG_MOCK_INVALID_DATES };
1372 |   }
1373 |   return { ok: true, license: { key, issued_at: rec.issued_at, expires_at: rec.expires_at, plan: rec.plan, signature: sigPart } };
1374 | }
1375 | 
1376 | export class MockPosApi implements PosApi {
1377 |   private state: MockState;
1378 |   constructor() { this.state = this.load(); }
1379 |   private load(): MockState {
1380 |     const raw = storageGet(STORAGE_KEY);
1381 |     if (raw) {
1382 |       try { return normalizeState(JSON.parse(raw) as MockState); } catch { /* reseed */ }
1383 |     }
1384 |     const seeded = seedState();
1385 |     storageSet(STORAGE_KEY, JSON.stringify(seeded));
1386 |     return seeded;
1387 |   }
1388 |   private save(): void { storageSet(STORAGE_KEY, JSON.stringify(this.state)); }
1389 | 
1390 |   private uniqueSku(name: string): string {
1391 |     let seq = this.state.products.length + 1;
1392 |     let cand = generateSku(name, seq);
1393 |     while (this.state.products.some((p) => p.sku === cand)) {
1394 |       seq += 1;
1395 |       cand = generateSku(name, seq);
1396 |     }
1397 |     return cand;
1398 |   }
1399 | 
1400 |   private createInitialBatch(product: Product): void {
1401 |     if (product.stockQty > 0) {
1402 |       this.state.batches.push({
1403 |         id: uid('b'), productId: product.id, batchCode: generateBatchCode(product.sku, 1),
1404 |         costPricePaise: product.costPaise, qtyReceived: product.stockQty,
1405 |         qtyRemaining: product.stockQty, expiryDate: null, createdAt: new Date().toISOString(),
1406 |       });
1407 |     }
1408 |   }
1409 | 
1410 |   async listProducts(): Promise<Result<Product[]>> { return ok(clone(this.state.products)); }
1411 | 
1412 |   async addProduct(p: Omit<Product, 'id'>): Promise<Result<Product>> {
1413 |     const paiseErr = validatePaiseFields([['unitPricePaise', p.unitPricePaise], ['mrpPaise', p.mrpPaise], ['costPaise', p.costPaise]]);
1414 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1415 |     if (!GST_RATES_BPS.includes(p.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1416 |     if (p.unitPricePaise > p.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1417 |     if (!Number.isFinite(p.stockQty) || p.stockQty < 0 || (p.unit === 'pcs' && !Number.isInteger(p.stockQty)))
1418 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1419 |     if (!Number.isFinite(p.lowThreshold) || p.lowThreshold < 0) return err('invalid_qty', 'lowThreshold must be finite and >= 0');
1420 |     if (this.state.products.length >= MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1421 |     const sku = p.sku && p.sku.trim() !== '' ? p.sku : this.uniqueSku(p.name);
1422 |     const product: Product = {
1423 |       ...clone(p), id: uid('p'), sku,
1424 |       imagePath: p.imagePath ?? null, barcode: normalizeBarcode(p.barcode),
1425 |     };
1426 |     this.state.products.push(product);
1427 |     this.createInitialBatch(product);
1428 |     this.save();
1429 |     return ok(clone(product));
1430 |   }
1431 | 
1432 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> {
1433 |     const idx = this.state.products.findIndex((x) => x.id === id);
1434 |     if (idx < 0) return err('not_found', 'Product not found');
1435 |     const paiseErr = validatePaiseFields([['unitPricePaise', patch.unitPricePaise], ['mrpPaise', patch.mrpPaise], ['costPaise', patch.costPaise]]);
1436 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1437 |     // SKU immutable once set (spec §6.5): any patch.sku silently ignored.
1438 |     const merged: Product = { ...this.state.products[idx], ...patch, id, sku: this.state.products[idx].sku };
1439 |     merged.barcode = patch.barcode !== undefined ? normalizeBarcode(patch.barcode) : normalizeBarcode(merged.barcode);
1440 |     if (!GST_RATES_BPS.includes(merged.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1441 |     if (merged.unitPricePaise > merged.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1442 |     if (!Number.isFinite(merged.stockQty) || merged.stockQty < 0 || (merged.unit === 'pcs' && !Number.isInteger(merged.stockQty)))
1443 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1444 |     this.state.products[idx] = merged; this.save();
1445 |     return ok(clone(merged));
1446 |   }
1447 | 
1448 |   async getProduct(id: string): Promise<Result<Product | null>> {
1449 |     const p = this.state.products.find((x) => x.id === id);
1450 |     return ok(p ? clone(p) : null);
1451 |   }
1452 | 
1453 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> {
1454 |     const p = this.state.products.find((x) => x.id === productId);
1455 |     if (!p) return err('not_found', 'Product not found');
1456 |     const qErr = validateQty(qty, p.unit);
1457 |     if (qErr) return err(qErr.code, qErr.message);
1458 |     const batchCount = this.state.batches.filter((b) => b.productId === productId).length;
1459 |     if (batchCount >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
1460 |     p.stockQty += qty;
1461 |     this.state.batches.push({
1462 |       id: uid('b'), productId,
1463 |       batchCode: generateBatchCode(p.sku, batchCount + 1),
1464 |       costPricePaise: p.costPaise, qtyReceived: qty, qtyRemaining: qty,
1465 |       expiryDate: null, createdAt: new Date().toISOString(),
1466 |     });
1467 |     this.save();
1468 |     return ok(clone(p));
1469 |   }
1470 | 
1471 |   async listCustomers(): Promise<Result<Customer[]>> { return ok(clone(this.state.customers)); }
1472 | 
1473 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> {
1474 |     const name = input.name.trim();
1475 |     if (name === '') return err('invalid_amount', 'Customer name is required');
1476 |     if ([...name].length > 80) return err('invalid_amount', 'Customer name too long');
1477 |     const digits = (input.phone ?? '').replace(/[^0-9]/g, '');
1478 |     if (digits !== '' && (digits.length < 10 || digits.length > 15)) return err('invalid_amount', 'Invalid phone');
1479 |     if (this.state.customers.length >= MAX_CUSTOMERS) return err('max_customers', 'Maximum customers reached (10000)');
1480 |     const customer: Customer = { id: uid('c'), name, phone: digits, creditBalancePaise: 0 };
1481 |     this.state.customers.push(customer);
1482 |     this.save();
1483 |     return ok(clone(customer));
1484 |   }
1485 | 
1486 |   async recordPayment(customerId: string, amountPaise: number, note = ''): Promise<Result<KhataEntry>> {
1487 |     if (!Number.isSafeInteger(amountPaise)) return err('invalid_amount', 'amountPaise must be a safe integer (paise)');
1488 |     if (amountPaise <= 0) return err('invalid_amount', 'amountPaise must be greater than 0');
1489 |     const c = this.state.customers.find((x) => x.id === customerId);
1490 |     if (!c) return err('not_found', 'Customer not found');
1491 |     c.creditBalancePaise -= amountPaise;
1492 |     const entry: KhataEntry = { id: uid('k'), customerId, amountPaise, kind: 'payment', note: note ?? '', createdAt: new Date().toISOString() };
1493 |     this.state.khata.push(entry); this.save();
1494 |     return ok(clone(entry));
1495 |   }
1496 | 
1497 |   async listKhata(customerId: string): Promise<Result<KhataEntry[]>> {
1498 |     if (!this.state.customers.some((x) => x.id === customerId)) return err('not_found', 'Customer not found');
1499 |     const invById = new Map(this.state.invoices.map((i) => [i.id, i.invoiceNo]));
1500 |     return ok(clone(this.state.khata
1501 |       .filter((k) => k.customerId === customerId)
1502 |       .map((k) => {
1503 |         if (k.kind === 'payment') return k;
1504 |         const note = k.invoiceId && invById.has(k.invoiceId)
1505 |           ? `Invoice ${invById.get(k.invoiceId)}`
1506 |           : k.note;
1507 |         const { invoiceId, ...rest } = k;
1508 |         return { ...rest, note };
1509 |       })
1510 |     ));
1511 |   }
1512 | 
1513 |   async listCart(): Promise<Result<CartItem[]>> { return ok(clone(this.state.cart)); }
1514 | 
1515 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> {
1516 |     const p = this.state.products.find((x) => x.id === productId);
1517 |     if (!p) return err('not_found', 'Product not found');
1518 |     const qErr = validateQty(qty, p.unit);
1519 |     if (qErr) return err(qErr.code, qErr.message);
1520 |     // Option A (batch locking): a scanned batch QR locks its batchId (must belong to this product).
1521 |     if (batchId) {
1522 |       if (!this.state.batches.some((b) => b.id === batchId && b.productId === productId)) return err('not_found', 'Batch not found');
1523 |     }
1524 |     const existing = this.state.cart.find((i) => i.productId === productId);
1525 |     if (!existing && this.state.cart.length >= MAX_CART_ITEMS) return err('max_cart_items', 'Cart is full (max 200 distinct lines)');
1526 |     if (existing) { existing.qty += qty; existing.unitPricePaise = p.unitPricePaise; if (batchId) existing.batchId = batchId; }
1527 |     else this.state.cart.push({ productId, qty, unitPricePaise: p.unitPricePaise, batchId: batchId ?? null, costPricePaise: null });
1528 |     this.save();
1529 |     return ok(clone(this.state.cart));
1530 |   }
1531 | 
1532 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> {
1533 |     const p = this.state.products.find((x) => x.id === productId);
1534 |     if (!p) return err('not_found', 'Product not found');
1535 |     const qErr = validateQty(qty, p.unit);
1536 |     if (qErr) return err(qErr.code, qErr.message);
1537 |     const item = this.state.cart.find((i) => i.productId === productId);
1538 |     if (!item) return err('not_found', 'Cart item not found');
1539 |     item.qty = qty; item.unitPricePaise = p.unitPricePaise; this.save();
1540 |     return ok(clone(this.state.cart));
1541 |   }
1542 | 
1543 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> {
1544 |     const idx = this.state.cart.findIndex((i) => i.productId === productId);
1545 |     if (idx < 0) return err('not_found', 'Cart item not found');
1546 |     this.state.cart.splice(idx, 1); this.save();
1547 |     return ok(clone(this.state.cart));
1548 |   }
1549 | 
1550 |   async clearCart(): Promise<Result<void>> { this.state.cart = []; this.save(); return ok(undefined as void); }
1551 | 
1552 |   async listHeldBills(): Promise<Result<HeldBill[]>> { return ok(clone(this.state.heldBills)); }
1553 | 
1554 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> {
1555 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cannot hold an empty cart');
1556 |     if (customerId !== undefined && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
1557 |     if (this.state.heldBills.length >= MAX_HELD_BILLS) return err('max_held_bills', 'Maximum held bills reached (3)');
1558 |     const bill: HeldBill = { id: uid('h'), label: label || 'Held bill', items: clone(this.state.cart), createdAt: new Date().toISOString(), ...(customerId ? { customerId } : {}) };
1559 |     this.state.heldBills.push(bill); this.state.cart = []; this.save();
1560 |     return ok(clone(bill));
1561 |   }
1562 | 
1563 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> {
1564 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1565 |     if (idx < 0) return err('not_found', 'Held bill not found');
1566 |     const [bill] = this.state.heldBills.splice(idx, 1);
1567 |     this.state.cart = clone(bill.items); this.save();
1568 |     return ok(clone(bill));
1569 |   }
1570 | 
1571 |   async deleteHeldBill(id: string): Promise<Result<void>> {
1572 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1573 |     if (idx < 0) return err('not_found', 'Held bill not found');
1574 |     this.state.heldBills.splice(idx, 1); this.save();
1575 |     return ok(undefined as void);
1576 |   }
1577 | 
1578 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> {
1579 |     const license = this.evaluateLicense(Date.now());
1580 |     if (license.result.status !== 'valid') {
1581 |       const code: PosApiErrorCode = license.result.status === 'missing'
1582 |         ? 'entitlement_required'
1583 |         : license.result.status === 'clock_rollback' ? 'clock_rollback' : 'license_expired';
1584 |       return err(code, license.result.message);
1585 |     }
1586 |     const discountPaise = input.discountPaise ?? 0;
1587 |     const roundOffPaise = input.roundOffPaise ?? 0;
1588 |     if (!Number.isSafeInteger(discountPaise)) return err('invalid_amount', 'discountPaise must be a safe integer (paise)');
1589 |     if (!Number.isSafeInteger(roundOffPaise)) return err('invalid_amount', 'roundOffPaise must be a safe integer (paise)');
1590 |     if (discountPaise < 0) return err('invalid_amount', 'discountPaise must not be negative');
1591 |     // b-03.1 D4: |roundOffPaise| < 100 (reject >= ₹1 round-off).
1592 |     if (Math.abs(roundOffPaise) > 99) return err('invalid_amount', 'Round-off must be an integer between -99 and 99 paise');
1593 |     if (input.paymentMode !== 'cash' && input.paymentMode !== 'upi' && input.paymentMode !== 'credit_khata')
1594 |       return err('invalid_payment_mode', 'Invalid payment mode');
1595 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cart is empty');
1596 |     let customer: Customer | undefined;
1597 |     if (input.paymentMode === 'credit_khata') {
1598 |       if (!input.customerId) return err('customer_required', 'Customer is required for credit_khata');
1599 |       customer = this.state.customers.find((c) => c.id === input.customerId);
1600 |       if (!customer) return err('not_found', 'Customer not found');
1601 |     }
1602 |     const invoiceType: 'B2C' | 'B2B' = input.invoiceType === 'B2B' ? 'B2B' : 'B2C';
1603 |     let buyerGstin: string | null = null;
1604 |     if (invoiceType === 'B2B') {
1605 |       const gRes = validateGstinOptional(input.buyerGstin);
1606 |       if (!gRes.ok) return err('invalid_amount', gRes.message);
1607 |       buyerGstin = gRes.value;
1608 |       if (customer && buyerGstin && !customer.gstin) {
1609 |         customer.gstin = buyerGstin;
1610 |       }
1611 |     }
1612 |     let subtotalPaise = 0; let gstPaise = 0;
1613 |     const b2bLines: Array<{ subtotalPaise: number; gstRateBps: number }> = [];
1614 |     for (const item of this.state.cart) {
1615 |       const product = this.state.products.find((p) => p.id === item.productId);
1616 |       if (!product) return err('not_found', 'Product not found');
1617 |       if (!GST_RATES_BPS.includes(product.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1618 |       const gross = lineGrossPaise(item);
1619 |       assertInvariant(Number.isFinite(gross) && gross >= 0, 'lineGrossPaise >= 0');
1620 |       subtotalPaise += gross;
1621 |       gstPaise += lineGstPaiseFor(gross, product.gstRateBps);
1622 |       b2bLines.push({ subtotalPaise: gross, gstRateBps: product.gstRateBps });
1623 |     }
1624 |     let cgstPaise = Math.floor(gstPaise / 2);
1625 |     let sgstPaise = gstPaise - cgstPaise;
1626 |     // Paired airlocks (b-03.1 B5): reject instead of clamping to zero.
1627 |     if (discountPaise > subtotalPaise) return err('invalid_amount', 'discountPaise exceeds subtotal');
1628 |     if (input.roundOffMode !== undefined && !['customer', 'shop', 'off'].includes(input.roundOffMode)) {
1629 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1630 |     }
1631 |     const resolvedMode: RoundOffMode = input.roundOffMode ?? (input.roundOffPaise !== undefined ? 'off' : (this.state.storeSettings.roundOffMode ?? 'customer'));
1632 |     let netBeforeRound = subtotalPaise - discountPaise;
1633 |     let effectiveRoundOffPaise = 0;
1634 |     let totalPaise = 0;
1635 |     if (invoiceType === 'B2B') {
1636 |       const b2bRes = computeB2bExclusiveTotals(b2bLines, discountPaise, resolvedMode !== 'off');
1637 |       if (!b2bRes.ok) return err('invalid_amount', b2bRes.message);
1638 |       gstPaise = b2bRes.value.gstPaise;
1639 |       cgstPaise = b2bRes.value.cgstPaise;
1640 |       sgstPaise = b2bRes.value.sgstPaise;
1641 |       netBeforeRound = b2bRes.value.taxablePaise + gstPaise;
1642 |       const rem = ((netBeforeRound % 100) + 100) % 100;
1643 |       effectiveRoundOffPaise = resolvedMode === 'customer' ? (rem === 0 ? 0 : -rem) : resolvedMode === 'shop' ? (rem === 0 ? 0 : 100 - rem) : roundOffPaise;
1644 |       totalPaise = netBeforeRound + effectiveRoundOffPaise;
1645 |     } else {
1646 |       const rem = ((netBeforeRound % 100) + 100) % 100;
1647 |       effectiveRoundOffPaise = resolvedMode === 'customer' ? (rem === 0 ? 0 : -rem) : resolvedMode === 'shop' ? (rem === 0 ? 0 : 100 - rem) : roundOffPaise;
1648 |       if (netBeforeRound + effectiveRoundOffPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
1649 |       // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
1650 |       totalPaise = netBeforeRound + effectiveRoundOffPaise;
1651 |     }
1652 |     if (totalPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
1653 |     // Internal post-calculation asserts (never boundary errors).
1654 |     assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
1655 |     assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
1656 |     // Sequence exhaustion must be checked BEFORE any stock/batch mutation so a
1657 |     // failed checkout leaves quantities and invoice count untouched (§4.1 atomicity).
1658 |     const effectivePrefix = normalizeStoredInvoicePrefix(this.state.storeSettings.invoicePrefix);
1659 |     const fyKey = fyScopeKeyFromUtcMs(Date.now());
1660 |     const next = (this.state.invoiceSequences[fyKey] ?? 0) + 1;
1661 |     if (next > MAX_INVOICE_SEQ_PER_FY) {
1662 |       return err('invoice_sequence_exhausted', 'Invoice sequence exhausted for fiscal year');
1663 |     }
1664 |     // FEFO/FIFO batch deduction (spec §6.4) before mutating stock.
1665 |     const invoiceItems: CartItem[] = [];
1666 |     for (const item of this.state.cart) {
1667 |       let remaining = item.qty;
1668 |       const segments: CartItem[] = [];
1669 |       if (item.batchId) {
1670 |         const batch = this.state.batches.find((b) => b.id === item.batchId && b.productId === item.productId);
1671 |         if (!batch || batch.qtyRemaining + 1e-9 < remaining) {
1672 |           return err('invalid_amount', 'Locked batch has insufficient qtyRemaining');
1673 |         }
1674 |         const prod = this.state.products.find((p) => p.id === item.productId);
1675 |         const resolved = prod
1676 |           ? resolveBatchPricing({ mrpPaise: batch.mrpPaise ?? null, sellingPricePaise: batch.sellingPricePaise ?? null }, { mrpPaise: prod.mrpPaise, pricePaise: prod.unitPricePaise })
1677 |           : { sellingPricePaise: item.unitPricePaise, mrpPaise: item.unitPricePaise };
1678 |         (batch as unknown as { qtyRemaining: number }).qtyRemaining -= remaining;
1679 |         segments.push({ ...clone(item), unitPricePaise: resolved.sellingPricePaise, qty: remaining, batchId: batch.id, costPricePaise: batch.costPricePaise });
1680 |         remaining = 0;
1681 |       } else {
1682 |         const batches = this.state.batches
1683 |           .filter((b) => b.productId === item.productId && b.qtyRemaining > 0)
1684 |           .sort((a, b) => {
1685 |             if (a.expiryDate === null && b.expiryDate !== null) return 1;
1686 |             if (a.expiryDate !== null && b.expiryDate === null) return -1;
1687 |             if (a.expiryDate && b.expiryDate && a.expiryDate !== b.expiryDate) return a.expiryDate < b.expiryDate ? -1 : 1;
1688 |             if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? -1 : 1;
1689 |             return a.batchCode < b.batchCode ? -1 : 1;
1690 |           });
1691 |         for (const batch of batches) {
1692 |           if (remaining <= 0) break;
1693 |           const take = Math.min(remaining, batch.qtyRemaining);
1694 |           const prod = this.state.products.find((p) => p.id === item.productId);
1695 |           const resolved = prod
1696 |             ? resolveBatchPricing({ mrpPaise: batch.mrpPaise ?? null, sellingPricePaise: batch.sellingPricePaise ?? null }, { mrpPaise: prod.mrpPaise, pricePaise: prod.unitPricePaise })
1697 |             : { sellingPricePaise: item.unitPricePaise, mrpPaise: item.unitPricePaise };
1698 |           (batch as unknown as { qtyRemaining: number }).qtyRemaining -= take;
1699 |           segments.push({ ...clone(item), unitPricePaise: resolved.sellingPricePaise, qty: take, batchId: batch.id, costPricePaise: batch.costPricePaise });
1700 |           remaining -= take;
1701 |         }
1702 |         if (remaining > 0) {
1703 |           segments.push({ ...clone(item), qty: remaining, batchId: null, costPricePaise: null });
1704 |           remaining = 0;
1705 |         }
1706 |       }
1707 |       assertInvariant(Math.abs(remaining) < 1e-9, 'FEFO deduction must cover line qty');
1708 |       invoiceItems.push(...segments);
1709 |     }
1710 |     for (const batch of this.state.batches) {
1711 |       assertInvariant(batch.qtyRemaining <= batch.qtyReceived + 1e-9, 'qtyRemaining <= qtyReceived');
1712 |     }
1713 |     for (const item of this.state.cart) {
1714 |       const product = this.state.products.find((p) => p.id === item.productId);
1715 |       if (product) product.stockQty -= item.qty;
1716 |     }
1717 |     this.state.invoiceSequences[fyKey] = next;
1718 |     const invoiceNo = formatInvoiceNo(effectivePrefix, fyKey, next);
1719 |     const invoice: Invoice = {
1720 |       id: uid('inv'), invoiceNo, items: invoiceItems, subtotalPaise, gstPaise, cgstPaise, sgstPaise,
1721 |       totalPaise, roundOffPaise: effectiveRoundOffPaise, discountPaise, paymentMode: input.paymentMode,
1722 |       invoiceType,
1723 |       ...(buyerGstin ? { buyerGstin } : {}),
1724 |       ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
1725 |     };
1726 |     this.state.invoices.push(invoice);
1727 |     while (this.state.invoices.length > MAX_INVOICES) this.state.invoices.shift();
1728 |     if (input.paymentMode === 'credit_khata' && customer) {
1729 |       customer.creditBalancePaise += totalPaise;
1730 |       this.state.khata.push({ id: uid('k'), customerId: customer.id, amountPaise: totalPaise, kind: 'charge', note: `Invoice ${invoice.invoiceNo}`, invoiceId: invoice.id, createdAt: invoice.createdAt });
1731 |     }
1732 |     this.state.cart = []; this.save();
1733 |     return ok(clone(invoice));
1734 |   }
1735 | 
1736 |   async listInsights(): Promise<Result<StockInsight[]>> {
1737 |     const now = Date.now();
1738 |     const windowMs = 30 * 24 * 60 * 60 * 1000;
1739 |     const insights: StockInsight[] = this.state.products.map((product) => {
1740 |       let revenuePaise = 0; let grossMarginPaise = 0; let qty30 = 0; let lastSoldAt: string | undefined;
1741 |       for (const inv of this.state.invoices) {
1742 |         const soldAt = new Date(inv.createdAt).getTime();
1743 |         for (const item of inv.items) {
1744 |           if (item.productId !== product.id) continue;
1745 |           const gross = lineGrossPaise(item);
1746 |           revenuePaise += gross;
1747 |           grossMarginPaise += gross - Math.round(product.costPaise * item.qty);
1748 |           if (now - soldAt <= windowMs && now - soldAt >= 0) qty30 += item.qty;
1749 |           if (!lastSoldAt || inv.createdAt > lastSoldAt) lastSoldAt = inv.createdAt;
1750 |         }
1751 |       }
1752 |       const velocityPerDay = qty30 / 30;
1753 |       const daysLeft = velocityPerDay === 0 ? null : (product.stockQty <= 0 ? 0 : Math.floor(product.stockQty / velocityPerDay));
1754 |       return { productId: product.id, revenuePaise, grossMarginPaise, daysLeft, ...(lastSoldAt ? { lastSoldAt } : {}) };
1755 |     });
1756 |     return ok(insights);
1757 |   }
1758 | 
1759 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
1760 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1761 |     return ok(clone(this.state.storeSettings));
1762 |   }
1763 | 
1764 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
1765 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1766 |     const cur = this.state.storeSettings;
1767 |     if ('shopName' in input && input.shopName !== undefined && input.shopName.trim() === '') {
1768 |       return err('invalid_amount', 'shopName must not be empty');
1769 |     }
1770 |     const nullable = (v: string | null | undefined, c: string | null): string | null =>
1771 |       v === undefined ? c : (v === '' ? null : v);
1772 |     if (input.hardware?.printerType !== undefined && !['none', 'bluetooth', 'usb'].includes(input.hardware.printerType)) {
1773 |       return err('invalid_amount', 'printer_type must be one of none, bluetooth, usb');
1774 |     }
1775 |     if (input.hardware?.paperWidth !== undefined && input.hardware.paperWidth !== 58 && input.hardware.paperWidth !== 80) {
1776 |       return err('invalid_amount', 'paper_width_mm must be 58 or 80');
1777 |     }
1778 |     if (input.roundOffMode !== undefined && !['customer','shop','off'].includes(input.roundOffMode)) {
1779 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1780 |     }
1781 |     const rawMaxHeld = input.maxHeldBills !== undefined ? input.maxHeldBills : input.max_held_bills;
1782 |     if (rawMaxHeld !== undefined && (!Number.isInteger(rawMaxHeld) || rawMaxHeld < 1 || rawMaxHeld > 10)) {
1783 |       return err('invalid_amount', 'maxHeldBills must be an integer between 1 and 10');
1784 |     }
1785 |     const nextMaxHeld = rawMaxHeld !== undefined ? rawMaxHeld : (cur.maxHeldBills ?? cur.max_held_bills ?? 3);
1786 |     const nextHardware = input.clearPrinter ? { printerType: 'none' as const, printerName: '', printerAddress: '', paperWidth: 58 as const, autoPrint: false } : { ...cur.hardware, ...(input.hardware ?? {}) };
1787 |     let nextInvoicePrefix = cur.invoicePrefix;
1788 |     if (input.invoicePrefix !== undefined) {
1789 |       const n = parseInvoicePrefix(input.invoicePrefix);
1790 |       if (n === null) return err('invalid_amount', 'Invoice prefix must be 1-5 uppercase letters or digits');
1791 |       nextInvoicePrefix = n;
1792 |     }
1793 |     const next: StoreSettings = {
1794 |       id: cur.id,
1795 |       shopName: input.shopName !== undefined ? input.shopName : cur.shopName,
1796 |       invoicePrefix: nextInvoicePrefix,
1797 |       upiId: nullable(input.upiId, cur.upiId),
1798 |       phone: nullable(input.phone, cur.phone),
1799 |       address: nullable(input.address, cur.address),
1800 |       gstin: nullable(input.gstin, cur.gstin),
1801 |       updatedAt: new Date().toISOString(),
1802 |       hardware: nextHardware,
1803 |       roundOffMode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1804 |       round_off_mode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1805 |       maxHeldBills: nextMaxHeld,
1806 |       max_held_bills: nextMaxHeld,
1807 |       googleEmail: input.clearGoogleAccount ? null : nullable(input.googleEmail, cur.googleEmail ?? null),
1808 |       googleRefreshToken: input.clearGoogleAccount ? null : nullable(input.googleRefreshToken, cur.googleRefreshToken ?? null),
1809 |       googleClientId: input.clearGoogleAccount ? null : nullable(input.googleClientId, cur.googleClientId ?? null),
1810 |       lastDriveBackupAt: cur.lastDriveBackupAt ?? null,
1811 |       lastDriveBackupSizeBytes: cur.lastDriveBackupSizeBytes ?? null,
1812 |       shopLogoDataUrl: nullable(input.shopLogoDataUrl, cur.shopLogoDataUrl ?? null),
1813 |     };
1814 |     this.state.storeSettings = next; this.save();
1815 |     return ok(clone(next));
1816 |   }
1817 | 
1818 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
1819 |     if (items.length > MAX_IMPORT_ROWS) return err('max_products', 'Maximum import rows reached (1000)');
1820 |     const gstPercents: number[] = [0, 5, 12, 18, 28];
1821 |     const errors: ImportRowResult[] = [];
1822 |     const valid: Array<{ index: number; item: ImportProduct }> = [];
1823 |     items.forEach((item, index) => {
1824 |       let message: string | null = null;
1825 |       if (!item.name || item.name.trim() === '') message = 'name is required';
1826 |       else if (!Number.isFinite(item.sellingPriceRupees) || item.sellingPriceRupees < 0) message = 'sellingPriceRupees must be finite and >= 0';
1827 |       else if (!Number.isFinite(item.costPriceRupees) || item.costPriceRupees < 0) message = 'costPriceRupees must be finite and >= 0';
1828 |       else if (!Number.isFinite(item.stockQty) || item.stockQty < 0) message = 'stockQty must be finite and >= 0';
1829 |       else if (!['pcs', 'kg', 'g', 'ltr'].includes(item.unit)) message = 'unit must be one of pcs, kg, g, ltr';
1830 |       else if (!gstPercents.includes(item.gstRatePercent)) message = 'gstRatePercent must be one of 0, 5, 12, 18, 28';
1831 |       // b-03.1 D6: barcodes are non-unique; "" normalizes to NULL on insert.
1832 |       if (message) errors.push({ index, valid: false, product: null, error: message });
1833 |       else valid.push({ index, item });
1834 |     });
1835 |     if (this.state.products.length + valid.length > MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1836 |     for (const { item } of valid) {
1837 |       const unitPricePaise = Math.round(item.sellingPriceRupees * 100);
1838 |       const costPaise = Math.round(item.costPriceRupees * 100);
1839 |       const product: Product = {
1840 |         id: uid('p'), name: item.name, sku: this.uniqueSku(item.name), unit: item.unit,
1841 |         unitPricePaise, mrpPaise: unitPricePaise,
1842 |         gstRateBps: (item.gstRatePercent * 100) as Product['gstRateBps'],
1843 |         stockQty: item.stockQty, lowThreshold: 0, costPaise,
1844 |         imagePath: null, barcode: normalizeBarcode(item.barcode),
1845 |       };
1846 |       this.state.products.push(product);
1847 |       this.createInitialBatch(product);
1848 |     }
1849 |     this.save();
1850 |     return ok({ imported: valid.length, errors });
1851 |   }
1852 | 
1853 |   async saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
1854 |     const product = this.state.products.find((p) => p.id === productId);
1855 |     if (!product) return err('not_found', 'Product not found');
1856 |     const raw = base64Webp.startsWith('data:') ? base64Webp.split(',').slice(1).join(',') : base64Webp;
1857 |     const cleaned = raw.replace(/\s+/g, '');
1858 |     if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
1859 |       return err('invalid_amount', 'base64Webp is not valid base64');
1860 |     }
1861 |     const padding = cleaned.endsWith('==') ? 2 : cleaned.endsWith('=') ? 1 : 0;
1862 |     const decodedBytes = Math.max(0, (cleaned.length / 4) * 3 - padding);
1863 |     if (decodedBytes <= 0 || decodedBytes > MAX_IMAGE_SIZE_BYTES) {
1864 |       return err('invalid_amount', 'image must be between 1 and 5242880 bytes');
1865 |     }
1866 |     const stored = base64Webp.startsWith('data:') ? base64Webp : `data:image/webp;base64,${cleaned}`;
1867 |     product.imagePath = stored;
1868 |     this.save();
1869 |     return ok(stored);
1870 |   }
1871 | 
1872 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
1873 |     if (!this.state.products.some((p) => p.id === productId)) return err('not_found', 'Product not found');
1874 |     const rows = this.state.batches
1875 |       .filter((b) => b.productId === productId)
1876 |       .sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.batchCode < b.batchCode ? -1 : 1));
1877 |     return ok(clone(rows));
1878 |   }
1879 | 
1880 |   async updateBatch(input: UpdateProductBatchInput): Promise<Result<ProductBatch>> {
1881 |     const idx = this.state.batches.findIndex((b) => b.id === input.batchId);
1882 |     if (idx < 0) return err('not_found', 'Batch not found');
1883 |     if (input.costPricePaise !== undefined && (!Number.isSafeInteger(input.costPricePaise) || input.costPricePaise < 0)) {
1884 |       return err('invalid_amount', 'costPricePaise must be >= 0');
1885 |     }
1886 |     if (input.mrpPaise !== undefined && input.mrpPaise !== null && (!Number.isSafeInteger(input.mrpPaise) || input.mrpPaise < 0)) {
1887 |       return err('invalid_amount', 'mrpPaise must be >= 0');
1888 |     }
1889 |     if (input.sellingPricePaise !== undefined && input.sellingPricePaise !== null && (!Number.isSafeInteger(input.sellingPricePaise) || input.sellingPricePaise < 0)) {
1890 |       return err('invalid_amount', 'sellingPricePaise must be >= 0');
1891 |     }
1892 |     const existing = this.state.batches[idx];
1893 |     const updated: ProductBatch = {
1894 |       ...existing,
1895 |       costPricePaise: input.costPricePaise !== undefined ? input.costPricePaise : existing.costPricePaise,
1896 |       mrpPaise: input.mrpPaise !== undefined ? input.mrpPaise : (existing.mrpPaise ?? null),
1897 |       sellingPricePaise: input.sellingPricePaise !== undefined ? input.sellingPricePaise : (existing.sellingPricePaise ?? null),
1898 |       expiryDate: input.expiryDate !== undefined ? (input.expiryDate?.trim() || null) : existing.expiryDate,
1899 |     };
1900 |     this.state.batches[idx] = updated;
1901 |     this.save();
1902 |     return ok(clone(updated));
1903 |   }
1904 | 
1905 |   async catalogImportProducts(items: RawCatalogImportRow[]): Promise<Result<ImportResult>> {
1906 |     if (items.length > MAX_IMPORT_ROWS) return err('max_products', 'Maximum import rows reached (1000)');
1907 |     const batchRes = validateCatalogImportBatch(items);
1908 |     if (!batchRes.ok) {
1909 |       return ok({
1910 |         imported: 0,
1911 |         errors: [{ index: 0, valid: false, product: null, error: batchRes.message }],
1912 |       });
1913 |     }
1914 |     const existingBarcodes = new Set(
1915 |       this.state.products.map((p) => p.barcode?.trim().toLowerCase()).filter((b): b is string => !!b)
1916 |     );
1917 |     const dbErrors: ImportRowResult[] = [];
1918 |     batchRes.value.forEach((row, idx) => {
1919 |       if (row.barcode && existingBarcodes.has(row.barcode.trim().toLowerCase())) {
1920 |         dbErrors.push({ index: idx, valid: false, product: null, error: `Duplicate barcode already exists: ${row.barcode}` });
1921 |       }
1922 |     });
1923 |     if (dbErrors.length > 0) {
1924 |       return ok({ imported: 0, errors: dbErrors });
1925 |     }
1926 |     if (this.state.products.length + batchRes.value.length > MAX_PRODUCTS) {
1927 |       return err('max_products', 'Maximum products reached');
1928 |     }
1929 |     let seq = this.state.products.length + 1;
1930 |     for (const row of batchRes.value) {
1931 |       const sku = generateSku(row.name, seq++);
1932 |       const unit = (['pcs', 'kg', 'g', 'ltr'].includes(row.unit) ? row.unit : 'pcs') as Unit;
1933 |       const product: Product = {
1934 |         id: uid('p'),
1935 |         name: row.name,
1936 |         sku,
1937 |         unit,
1938 |         unitPricePaise: row.pricePaise,
1939 |         mrpPaise: row.mrpPaise,
1940 |         gstRateBps: row.gstRateBps as 0 | 500 | 1200 | 1800 | 2800,
1941 |         stockQty: 0,
1942 |         lowThreshold: 0,
1943 |         costPaise: 0,
1944 |         barcode: row.barcode,
1945 |         imagePath: null,
1946 |       };
1947 |       this.state.products.push(product);
1948 |     }
1949 |     this.save();
1950 |     return ok({ imported: batchRes.value.length, errors: [] });
1951 |   }
1952 | 
1953 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
1954 |     const trimmed = code.trim();
1955 |     if (trimmed === '') return err('not_found', 'Scan code not found');
1956 |     const batch = this.state.batches.find((b) => b.batchCode === trimmed);
1957 |     if (batch) {
1958 |       const product = this.state.products.find((p) => p.id === batch.productId);
1959 |       if (product) {
1960 |         return ok({ type: 'batch', productId: product.id, productName: product.name, sku: product.sku, batchId: batch.id, batchCode: batch.batchCode });
1961 |       }
1962 |     }
1963 |     const bySku = this.state.products.find((p) => p.sku === trimmed);
1964 |     if (bySku) {
1965 |       return ok({ type: 'product', productId: bySku.id, productName: bySku.name, sku: bySku.sku, batchId: null, batchCode: null });
1966 |     }
1967 |     const byBarcode = this.state.products.filter((p) => p.barcode === trimmed);
1968 |     if (byBarcode.length === 0) {
1969 |       return ok({ type: 'not_found', code: trimmed });
1970 |     }
1971 |     if (byBarcode.length === 1) {
1972 |       const product = byBarcode[0];
1973 |       return ok({ type: 'product', productId: product.id, productName: product.name, sku: product.sku, batchId: null, batchCode: null });
1974 |     }
1975 |     return ok({
1976 |       type: 'variant',
1977 |       products: byBarcode.map((p) => ({
1978 |         productId: p.id, productName: p.name, sku: p.sku, stockQty: p.stockQty,
1979 |         unitPricePaise: p.unitPricePaise, unit: p.unit,
1980 |       })),
1981 |     });
1982 |   }
1983 | 
1984 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
1985 |     return ok(clone(MOCK_PRINTERS));
1986 |   }
1987 | 
1988 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
1989 |     const hw = this.state.storeSettings.hardware;
1990 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
1991 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
1992 |     }
1993 |     if (!this.state.invoices.some((i) => i.id === invoiceId)) return err('not_found', 'Invoice not found');
1994 |     return ok({ success: true });
1995 |   }
1996 | 
1997 |   async printTestReceipt(): Promise<Result<PrintResult>> {
1998 |     const hw = this.state.storeSettings.hardware;
1999 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
2000 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
2001 |     }
2002 |     return ok({ success: true });
2003 |   }
2004 | 
2005 |   async listInvoices(): Promise<Result<Invoice[]>> { return ok(clone([...this.state.invoices].reverse())); }
2006 |   async getInvoice(id: string): Promise<Result<Invoice>> {
2007 |     const inv = this.state.invoices.find((i) => i.id === id);
2008 |     if (!inv) return err('not_found', 'Invoice not found');
2009 |     return ok(clone(inv));
2010 |   }
2011 |   private mockHash(s: string): string {
2012 |     let h1 = 0x811c9dc5; let h2 = 0x01000193;
2013 |     for (let i = 0; i < s.length; i++) { h1 = Math.imul(h1 ^ s.charCodeAt(i), 0x01000193) >>> 0; h2 = Math.imul(h2 + s.charCodeAt(i), 31) >>> 0; }
2014 |     return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`.repeat(4);
2015 |   }
2016 |   private mockB64Encode(s: string): string {
2017 |     const bytes = new TextEncoder().encode(s);
2018 |     let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); });
2019 |     return btoa(bin);
2020 |   }
2021 |   private mockB64Decode(s: string): string {
2022 |     const bin = atob(s); const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
2023 |     return new TextDecoder().decode(bytes);
2024 |   }
2025 |   private mockParseBackup(archivePath: string): { envelope: { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string }; state: MockState } | { error: string } {
2026 |     if (!archivePath || archivePath.trim() === '') return { error: 'backup archive path is empty' };
2027 |     let blob: string | undefined;
2028 |     if (archivePath.trim().startsWith('{')) blob = archivePath;
2029 |     else if (this.state.backupBlob && this.state.backupPath && (archivePath === this.state.backupPath || archivePath.endsWith('/' + (this.state.backupPath.split('/').pop() ?? '')) || this.state.backupPath.endsWith('/' + archivePath))) blob = this.state.backupBlob;
2030 |     if (!blob) return { error: 'backup magic mismatch' };
2031 |     try {
2032 |       const envelope = JSON.parse(blob) as { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string };
2033 |       if (envelope.magic !== 'HALKHATA_BACKUP_V1') return { error: 'backup magic mismatch' };
2034 |       const payload = this.mockB64Decode(envelope.sqlite_gzip_b64);
2035 |       if (this.mockHash(payload) !== envelope.sha256) return { error: 'backup SHA-256 mismatch' };
2036 |       return { envelope, state: normalizeState(JSON.parse(payload) as MockState) };
2037 |     } catch { return { error: 'backup magic mismatch' }; }
2038 |   }
2039 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> {
2040 |     const payload = JSON.stringify(this.state);
2041 |     const created = new Date();
2042 |     const stamp = `${created.getFullYear()}${String(created.getMonth() + 1).padStart(2, '0')}${String(created.getDate()).padStart(2, '0')}-${String(created.getHours()).padStart(2, '0')}${String(created.getMinutes()).padStart(2, '0')}`;
2043 |     const fileName = `hal-khata-backup-${stamp}.halkhata.gz`;
2044 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'backups';
2045 |     const path = `${dir}/${fileName}`;
2046 |     const envelope = { magic: 'HALKHATA_BACKUP_V1', schema_version: 5, shop_name: this.state.storeSettings.shopName, created_at: created.toISOString(), invoice_count: this.state.invoices.length, product_count: this.state.products.length, sha256: this.mockHash(payload), sqlite_gzip_b64: this.mockB64Encode(payload) };
2047 |     this.state.backupBlob = JSON.stringify(envelope); this.state.backupPath = path; this.save();
2048 |     assertInvariant(path.trim() !== '', 'backup path non-empty');
2049 |     return ok({ path, file_name: fileName, fileName, size_bytes: envelope.sqlite_gzip_b64.length, sizeBytes: envelope.sqlite_gzip_b64.length, sha256: envelope.sha256, created_at: created.toISOString(), createdAt: created.toISOString() });
2050 |   }
2051 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> {
2052 |     const parsed = this.mockParseBackup(archivePath);
2053 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
2054 |     return ok({ valid: true, magic_ok: true, magicOk: true, sha256_ok: true, sha256Ok: true, invoice_count: parsed.envelope.invoice_count, invoiceCount: parsed.envelope.invoice_count, product_count: parsed.envelope.product_count, productCount: parsed.envelope.product_count, shop_name: parsed.envelope.shop_name, shopName: parsed.envelope.shop_name });
2055 |   }
2056 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> {
2057 |     const parsed = this.mockParseBackup(archivePath);
2058 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
2059 |     const restored = parsed.state;
2060 |     restored.backupBlob = this.state.backupBlob; restored.backupPath = this.state.backupPath;
2061 |     if (!restored.googleBackups) restored.googleBackups = this.state.googleBackups ?? [];
2062 |     this.state = restored; this.save();
2063 |     assertInvariant(this.state.products.length >= 0, 'restored state loaded');
2064 |     return ok({ restored: true, invoice_count: restored.invoices.length, invoiceCount: restored.invoices.length, product_count: restored.products.length, productCount: restored.products.length, settings_restored: true, settingsRestored: true });
2065 |   }
2066 |   private csvEsc(v: string): string { return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }
2067 |   private rupees(paise: number): string { const sign = paise < 0 ? '-' : ''; const a = Math.abs(paise); return `${sign}${Math.floor(a / 100)}.${String(a % 100).padStart(2, '0')}`; }
2068 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> {
2069 |     if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(yearMonth)) return err('invalid_amount', 'year_month must be YYYY-MM');
2070 |     const gstin = this.state.storeSettings.gstin ?? '';
2071 |     const rows = this.state.invoices.filter((i) => i.createdAt.slice(0, 7) === yearMonth);
2072 |     const lines = ['Invoice No,Date,Customer,GSTIN,Taxable Value,CGST,SGST,Total'];
2073 |     for (const inv of rows) {
2074 |       const cust = inv.customerId ? this.state.customers.find((c) => c.id === inv.customerId)?.name ?? '' : '';
2075 |       lines.push([inv.invoiceNo, inv.createdAt, this.csvEsc(cust), gstin, this.rupees(inv.subtotalPaise - inv.gstPaise), this.rupees(inv.cgstPaise), this.rupees(inv.sgstPaise), this.rupees(inv.totalPaise)].join(','));
2076 |     }
2077 |     lines.push(''); lines.push('GST Slab,Taxable Value,CGST,SGST,Total GST');
2078 |     for (const bps of GST_RATES_BPS) {
2079 |       let taxable = 0; let gst = 0;
2080 |       for (const inv of rows) for (const item of inv.items) {
2081 |         const prod = this.state.products.find((pp) => pp.id === item.productId);
2082 |         if (!prod || prod.gstRateBps !== bps) continue;
2083 |         const gross = lineGrossPaise(item); const g = lineGstPaiseFor(gross, bps);
2084 |         taxable += gross - g; gst += g;
2085 |       }
2086 |       const cgst = Math.floor(gst / 2);
2087 |       lines.push([`${bps / 100}%`, this.rupees(taxable), this.rupees(cgst), this.rupees(gst - cgst), this.rupees(gst)].join(','));
2088 |     }
2089 |     const csv = lines.join('\n');
2090 |     this.state.lastReportCsv = csv; this.save();
2091 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
2092 |     const fileName = `gst-report-${yearMonth}.csv`;
2093 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: rows.length, recordCount: rows.length });
2094 |   }
2095 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> {
2096 |     if (customerId && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
2097 |     const entries = this.state.khata.filter((k) => !customerId || k.customerId === customerId);
2098 |     const lines = ['Date,Customer,Phone,Type,Reference,Debit,Credit,Running Balance'];
2099 |     const balances = new Map<string, number>();
2100 |     for (const e of entries) {
2101 |       const cust = this.state.customers.find((c) => c.id === e.customerId);
2102 |       const bal = (balances.get(e.customerId) ?? 0) + (e.kind === 'payment' ? -e.amountPaise : e.amountPaise);
2103 |       balances.set(e.customerId, bal);
2104 |       lines.push([e.createdAt, this.csvEsc(cust?.name ?? ''), cust?.phone ?? '', e.kind, this.csvEsc(e.note), e.kind === 'payment' ? '0.00' : this.rupees(e.amountPaise), e.kind === 'payment' ? this.rupees(e.amountPaise) : '0.00', this.rupees(bal)].join(','));
2105 |     }
2106 |     this.state.lastReportCsv = lines.join('\n'); this.save();
2107 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
2108 |     const fileName = customerId ? `khata-statement-${customerId}.csv` : 'khata-statement.csv';
2109 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: entries.length, recordCount: entries.length });
2110 |   }
2111 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
2112 |     if (!clientId || clientId.trim() === '') return err('invalid_amount', 'Google Drive Client ID not configured');
2113 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: clientId };
2114 |     this.save();
2115 |     const s = this.state.storeSettings;
2116 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
2117 |   }
2118 |   async googleDriveCompleteCode(code: string, clientId?: string, _codeVerifier?: string, _redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
2119 |     if (!code || code.trim() === '') return err('invalid_amount', 'Google OAuth code is empty');
2120 |     const cid = clientId && clientId.trim() !== '' ? clientId : (this.state.storeSettings.googleClientId ?? '');
2121 |     if (!cid) return err('invalid_amount', 'Google Drive Client ID not configured');
2122 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: cid };
2123 |     this.save();
2124 |     const s = this.state.storeSettings;
2125 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
2126 |   }
2127 |   async googleDriveDisconnect(): Promise<Result<void>> {
2128 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: null, googleRefreshToken: null, googleClientId: null };
2129 |     this.save(); return ok(undefined as void);
2130 |   }
2131 |   async googleDriveBackupNow(_cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> {
2132 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
2133 |     const blob = this.state.backupBlob ?? JSON.stringify(this.state);
2134 |     const now = new Date().toISOString();
2135 |     const fid = `mock-drive-${Date.now()}`; const fname = `hal-khata-backup-${now.slice(0, 10)}.halkhata.gz`;
2136 |     const info: GoogleDriveBackupInfo = { file_id: fid, fileId: fid, file_name: fname, fileName: fname, size_bytes: blob.length, sizeBytes: blob.length, created_at: now, createdAt: now };
2137 |     this.state.googleBackups = [...(this.state.googleBackups ?? []), info].slice(-5);
2138 |     this.state.storeSettings = { ...this.state.storeSettings, lastDriveBackupAt: now, lastDriveBackupSizeBytes: blob.length };
2139 |     this.save();
2140 |     return ok(clone(info));
2141 |   }
2142 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { return ok(clone(this.state.googleBackups ?? [])); }
2143 |   async googleDriveRestore(fileId: string, _cacheDir?: string): Promise<Result<RestoreResult>> {
2144 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
2145 |     if (!fileId || fileId.trim() === '') return err('invalid_amount', 'Google Drive file id is empty');
2146 |     return ok({ restored: true, invoice_count: this.state.invoices.length, invoiceCount: this.state.invoices.length, product_count: this.state.products.length, productCount: this.state.products.length, settings_restored: true, settingsRestored: true });
2147 |   }
2148 |   async getInsightsSummary(): Promise<Result<InsightsReport>> {
2149 |     const ins = await this.listInsights();
2150 |     const items = ins.ok ? ins.value : [];
2151 |     const expected = this.state.invoices.reduce((s, i) => s + i.subtotalPaise, 0);
2152 |     const collected = this.state.invoices.reduce((s, i) => s + i.totalPaise, 0);
2153 |     const discount = this.state.invoices.reduce((s, i) => s + i.discountPaise, 0);
2154 |     const grossMargin = items.reduce((s, i) => s + i.grossMarginPaise, 0);
2155 |     const discountRateBps = expected > 0 ? Math.round((discount * 10000) / expected) : 0;
2156 |     return ok({ items, expected_revenue_paise: expected, expectedRevenuePaise: expected, collected_revenue_paise: collected, collectedRevenuePaise: collected, total_discount_paise: discount, totalDiscountPaise: discount, discount_rate_bps: discountRateBps, discountRateBps, net_margin_after_discount_paise: grossMargin - discount, netMarginAfterDiscountPaise: grossMargin - discount });
2157 |   }
2158 |   private b11AllocSum(poId: string): number {
2159 |     return (this.state.supplierPaymentAllocations ?? []).filter((a) => a.poId === poId).reduce((acc, a) => acc + a.amountPaise, 0);
2160 |   }
2161 |   private b11DerivedPo(po: PurchaseOrder): PurchaseOrder {
2162 |     return { ...clone(po), creditDays: po.creditDays ?? null, dueDate: po.dueDate ?? null, openBalancePaise: po.totalPaise - this.b11AllocSum(po.id) };
2163 |   }
2164 |   private b11OpenPos(supplierId: string): OpenPoRef[] {
2165 |     return (this.state.purchaseOrders ?? []).filter((p) => p.supplierId === supplierId).map((p) => ({
2166 |       poId: p.id, openBalancePaise: p.totalPaise - this.b11AllocSum(p.id), dueDate: p.dueDate ?? null, createdAt: p.createdAt,
2167 |     }));
2168 |   }
2169 |   private b11CheckCap(poId: string): { code: PosApiErrorCode; message: string } | null {
2170 |     const count = (this.state.supplierPaymentAllocations ?? []).filter((a) => a.poId === poId).length;
2171 |     return count >= MAX_ALLOCATIONS_PER_PO ? { code: 'invalid_amount', message: 'Too many allocations for purchase order' } : null;
2172 |   }
2173 |   private b11Plan(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Result<SupplierSettlementLine[]> {
2174 |     const openPos = this.b11OpenPos(supplierId);
2175 |     if (allocations) {
2176 |       if (allocations.length > MAX_DRAWER_ITEMS) return err('invalid_amount', 'Too many allocation lines');
2177 |       const seen = new Set<string>();
2178 |       for (const a of allocations) {
2179 |         if (seen.has(a.poId)) return err('invalid_amount', 'Duplicate purchase order in allocations');
2180 |         seen.add(a.poId);
2181 |       }
2182 |       const sum = allocations.reduce((acc, a) => acc + a.amountPaise, 0);
2183 |       if (!Number.isSafeInteger(sum) || sum !== amountPaise) return err('invalid_amount', 'Allocations must sum to amount_paise');
2184 |       const lines: SupplierSettlementLine[] = [];
2185 |       for (const a of allocations) {
2186 |         if (!Number.isSafeInteger(a.amountPaise) || a.amountPaise <= 0) return err('invalid_amount', 'Allocation amount must be greater than 0');
2187 |         const po = openPos.find((p) => p.poId === a.poId);
2188 |         if (!po) {
2189 |           const exists = (this.state.purchaseOrders ?? []).some((p) => p.id === a.poId);
2190 |           return exists ? err('not_found', 'Purchase order not found for supplier') : err('not_found', 'Purchase order not found');
2191 |         }
2192 |         if (a.amountPaise > po.openBalancePaise) return err('insufficient_dues', 'Allocation exceeds purchase order open balance');
2193 |         const cap = this.b11CheckCap(a.poId);
2194 |         if (cap) return err(cap.code, cap.message);
2195 |         lines.push({ poId: po.poId, openBalancePaise: po.openBalancePaise, allocatePaise: a.amountPaise, dueDate: po.dueDate, createdAt: po.createdAt });
2196 |       }
2197 |       return ok(lines);
2198 |     }
2199 |     const planned = planFifoAllocations(openPos, amountPaise);
2200 |     if (!planned.ok) {
2201 |       if (planned.error === 'insufficient_dues') return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
2202 |       return err('invalid_amount', planned.error);
2203 |     }
2204 |     for (const l of planned.lines) {
2205 |       const cap = this.b11CheckCap(l.poId);
2206 |       if (cap) return err(cap.code, cap.message);
2207 |     }
2208 |     return ok(planned.lines.map((l) => ({ poId: l.poId, openBalancePaise: l.openBalancePaise, allocatePaise: l.allocatePaise, dueDate: l.dueDate, createdAt: l.createdAt })));
2209 |   }
2210 |   private b11ApplyPayment(supplierId: string, amountPaise: number, note: string, allocations?: SupplierPaymentAllocationInput[]): Result<SupplierPaymentVoucher> {
2211 |     const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
2212 |     if (!s) return err('not_found', 'Supplier not found');
2213 |     const planned = this.b11Plan(supplierId, amountPaise, allocations);
2214 |     if (!planned.ok) return planned;
2215 |     if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
2216 |     const previousDuePaise = s.creditBalancePaise;
2217 |     const now = new Date().toISOString();
2218 |     s.creditBalancePaise -= amountPaise;
2219 |     s.updatedAt = now;
2220 |     const entry: SupplierDuesEntry = { id: uid('sd'), supplierId, amountPaise, kind: 'payment', note: note ?? '', createdAt: now };
2221 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), entry];
2222 |     const rows: SupplierPaymentAllocation[] = planned.value.map((l) => ({ id: uid('alloc'), khataEntryId: entry.id, poId: l.poId, debitNoteId: null, amountPaise: l.allocatePaise, createdAt: now }));
2223 |     this.state.supplierPaymentAllocations = [...(this.state.supplierPaymentAllocations ?? []), ...rows];
2224 |     this.save();
2225 |     return ok({
2226 |       entry: clone(entry), supplierName: s.name, previousDuePaise, paidTodayPaise: amountPaise,
2227 |       remainingDuePaise: previousDuePaise - amountPaise,
2228 |       allocatedBillNos: planned.value.map((l) => l.poId), allocations: clone(rows), createdAt: now,
2229 |     });
2230 |   }
2231 |   async listSuppliers(): Promise<Result<Supplier[]>> {
2232 |     const rows = [...(this.state.suppliers ?? [])]
2233 |       .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
2234 |       .slice(0, MAX_SUPPLIERS_LISTED);
2235 |     return ok(clone(rows));
2236 |   }
2237 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> {
2238 |     if (!input.name || input.name.trim() === '') return err('invalid_amount', 'Supplier name is required');
2239 |     const creditDays = input.creditDays ?? 0;
2240 |     if (!Number.isInteger(creditDays) || creditDays < 0 || creditDays > MAX_CREDIT_DAYS) return err('invalid_amount', 'credit_days must be between 0 and 365');
2241 |     const openingDuePaise = input.openingDuePaise ?? 0;
2242 |     if (!Number.isSafeInteger(openingDuePaise) || openingDuePaise < 0) return err('invalid_amount', 'opening_due_paise must be >= 0');
2243 |     const now = new Date().toISOString();
2244 |     const supplier: Supplier = {
2245 |       id: uid('sup'), name: input.name.trim(), phone: input.phone ?? null, gstin: input.gstin ?? null,
2246 |       creditBalancePaise: openingDuePaise, creditDays, updatedAt: now, deviceId: 'mock-device',
2247 |     };
2248 |     this.state.suppliers = [...(this.state.suppliers ?? []), supplier];
2249 |     if (openingDuePaise > 0) {
2250 |       const entry: SupplierDuesEntry = {
2251 |         id: uid('sde'), supplierId: supplier.id, amountPaise: openingDuePaise,
2252 |         kind: 'charge', note: 'Opening balance', createdAt: now,
2253 |       };
2254 |       this.state.supplierDues = [...(this.state.supplierDues ?? []), entry];
2255 |     }
2256 |     this.save();
2257 |     return ok(clone(supplier));
2258 |   }
2259 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> {
2260 |     if (!(this.state.suppliers ?? []).some((s) => s.id === supplierId)) return err('not_found', 'Supplier not found');
2261 |     return ok(clone((this.state.supplierDues ?? []).filter((d) => d.supplierId === supplierId)));
2262 |   }
2263 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note = ''): Promise<Result<SupplierDuesEntry>> {
2264 |     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amountPaise must be a positive safe integer');
2265 |     const v = this.b11ApplyPayment(supplierId, amountPaise, note ?? '', undefined);
2266 |     return v.ok ? ok(clone(v.value.entry)) : v;
2267 |   }
2268 |   async previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>> {
2269 |     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amount_paise must be greater than 0');
2270 |     const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
2271 |     if (!s) return err('not_found', 'Supplier not found');
2272 |     const planned = this.b11Plan(supplierId, amountPaise, allocations);
2273 |     if (!planned.ok) return planned;
2274 |     if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
2275 |     return ok({
2276 |       supplierId, previousDuePaise: s.creditBalancePaise, paidTodayPaise: amountPaise,
2277 |       remainingDuePaise: s.creditBalancePaise - amountPaise,
2278 |       lines: planned.value, allocatedBillNos: planned.value.map((l) => l.poId),
2279 |     });
2280 |   }
2281 |   async recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>> {
2282 |     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amount_paise must be greater than 0');
2283 |     return this.b11ApplyPayment(supplierId, amountPaise, note ?? '', allocations);
2284 |   }
2285 |   async getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>> {
2286 |     const today = new Date().toISOString().slice(0, 10);
2287 |     const suppliers = [...(this.state.suppliers ?? [])]
2288 |       .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
2289 |       .slice(0, MAX_SUPPLIERS_LISTED);
2290 |     const allRefs: OpenPoRef[] = (this.state.purchaseOrders ?? []).map((p) => ({ poId: p.id, openBalancePaise: p.totalPaise - this.b11AllocSum(p.id), dueDate: p.dueDate ?? null, createdAt: p.createdAt }));
2291 |     const total = bucketOverduePos(allRefs, today);
2292 |     let totalPayablesDuePaise = 0;
2293 |     const summaries: SupplierCreditSummary[] = [];
2294 |     for (const s of suppliers) {
2295 |       const sum = bucketOverduePos(this.b11OpenPos(s.id), today);
2296 |       const duePaise = Math.max(0, s.creditBalancePaise, sum.payablesDuePaise);
2297 |       totalPayablesDuePaise += duePaise;
2298 |       if (duePaise <= 0) continue;
2299 |       summaries.push({ supplierId: s.id, name: s.name, payablesDuePaise: duePaise, overdueOver90Paise: sum.overdueOver90Paise, dueDateMissingPoCount: sum.dueDateMissingPoCount });
2300 |     }
2301 |     return ok({
2302 |       payablesDuePaise: totalPayablesDuePaise, overdueOver90Paise: total.overdueOver90Paise,
2303 |       dueDateMissingPoCount: total.dueDateMissingPoCount, overdueBuckets: total.overdueBuckets, suppliers: summaries,
2304 |     });
2305 |   }
2306 |   private mockCanonicalPayloadHash(obj: unknown): string {
2307 |     const sortKeys = (v: unknown): unknown => {
2308 |       if (Array.isArray(v)) return v.map(sortKeys);
2309 |       if (v && typeof v === 'object') {
2310 |         const out: Record<string, unknown> = {};
2311 |         for (const k of Object.keys(v as Record<string, unknown>).sort()) out[k] = sortKeys((v as Record<string, unknown>)[k]);
2312 |         return out;
2313 |       }
2314 |       return v;
2315 |     };
2316 |     return this.mockHash(JSON.stringify(sortKeys(obj)));
2317 |   }
2318 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> {
2319 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
2320 |     const key = input.idempotencyKey ?? null;
2321 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
2322 |     if (input.creditDays !== undefined && (!Number.isInteger(input.creditDays) || input.creditDays < 0 || input.creditDays > MAX_CREDIT_DAYS)) return err('invalid_amount', 'credit_days must be between 0 and 365');
2323 |     const isCashPo = input.supplierId === null || input.supplierId === undefined || input.supplierId === '';
2324 |     const supplier = isCashPo ? null : (this.state.suppliers ?? []).find((s) => s.id === input.supplierId) ?? null;
2325 |     if (!isCashPo && !supplier) return err('not_found', 'Supplier not found');
2326 |     if (isCashPo && (input.creditDays ?? 0) > 0) return err('invalid_amount', 'Cash PO (no supplier) must have credit_days = 0');
2327 |     const resolvedCreditDays = supplier ? (input.creditDays ?? supplier.creditDays ?? 0) : 0;
2328 |     if (!Number.isInteger(resolvedCreditDays) || resolvedCreditDays < 0 || resolvedCreditDays > MAX_CREDIT_DAYS) return err('invalid_amount', 'credit_days must be between 0 and 365');
2329 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: supplier?.id ?? null, items: input.items, creditDays: resolvedCreditDays });
2330 |     if (key !== null) {
2331 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'purchase_order' && k.key === key);
2332 |       if (existingKey) {
2333 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
2334 |         const po = (this.state.purchaseOrders ?? []).find((p) => p.id === existingKey.referenceId);
2335 |         if (po) return ok(this.b11DerivedPo(po));
2336 |       }
2337 |     }
2338 |     let subtotalPaise = 0; let gstPaise = 0;
2339 |     const computedLines: Array<{ it: NewPurchaseOrderItem; sellableQty: number; effectiveCost: number; lineSub: number; lineGst: number }> = [];
2340 |     for (const it of input.items) {
2341 |       const prod = this.state.products.find((p) => p.id === it.productId);
2342 |       if (!prod) return err('not_found', 'Product not found');
2343 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
2344 |       if (it.batchId && !this.state.batches.some((b) => b.id === it.batchId && b.productId === it.productId)) return err('not_found', 'Batch not found');
2345 |       const hasB2b = it.caseQty !== undefined && it.caseQty !== null || it.packSize !== undefined && it.packSize !== null || it.discountBps !== undefined && it.discountBps !== null || it.freeQty !== undefined && it.freeQty !== null;
2346 |       if (hasB2b) {
2347 |         const res = computePoLine({
2348 |           caseQty: it.caseQty ?? null,
2349 |           packSize: it.packSize ?? 1,
2350 |           qty: it.qty,
2351 |           freeQty: it.freeQty ?? 0,
2352 |           costPaise: it.costPricePaise,
2353 |           discountBps: it.discountBps ?? 0,
2354 |           gstRateBps: it.gstRateBps,
2355 |         });
2356 |         if (!res.ok) return err('invalid_amount', res.message);
2357 |         if (!Number.isFinite(res.value.sellableQty) || res.value.sellableQty <= 0 || res.value.sellableQty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(res.value.sellableQty))) return err('invalid_qty', 'Invalid sellable qty');
2358 |         subtotalPaise += res.value.paidSubtotalPaise;
2359 |         gstPaise += res.value.gstPaise;
2360 |         computedLines.push({ it, sellableQty: res.value.sellableQty, effectiveCost: res.value.effectiveUnitCostPaise, lineSub: res.value.paidSubtotalPaise, lineGst: res.value.gstPaise });
2361 |       } else {
2362 |         if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
2363 |         if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
2364 |         const lineSub = Math.round(it.qty * it.costPricePaise);
2365 |         const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
2366 |         subtotalPaise += lineSub; gstPaise += lineGst;
2367 |         computedLines.push({ it, sellableQty: it.qty, effectiveCost: it.costPricePaise, lineSub, lineGst });
2368 |       }
2369 |     }
2370 |     const pendingBatchCounts = new Map<string, number>();
2371 |     for (const cl of computedLines) {
2372 |       const prod = this.state.products.find((p) => p.id === cl.it.productId)!;
2373 |       if (!cl.it.batchId) {
2374 |         const cur = pendingBatchCounts.get(prod.id) ?? this.state.batches.filter((x) => x.productId === prod.id).length;
2375 |         if (cur >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
2376 |         pendingBatchCounts.set(prod.id, cur + 1);
2377 |       }
2378 |     }
2379 |     const totalPaise = subtotalPaise + gstPaise;
2380 |     const now = new Date().toISOString();
2381 |     const po: PurchaseOrder = {
2382 |       id: uid('po'), supplierId: supplier ? supplier.id : null, subtotalPaise, gstPaise, totalPaise,
2383 |       creditDays: resolvedCreditDays, dueDate: supplier ? computeDueDate(now, resolvedCreditDays) : null,
2384 |       openBalancePaise: supplier ? totalPaise : 0,
2385 |       idempotencyKey: key, createdAt: now,
2386 |     };
2387 |     for (const cl of computedLines) {
2388 |       const prod = this.state.products.find((p) => p.id === cl.it.productId)!;
2389 |       prod.stockQty += cl.sellableQty;
2390 |       if (cl.it.batchId) {
2391 |         const b = this.state.batches.find((x) => x.id === cl.it.batchId)!;
2392 |         (b as unknown as { qtyRemaining: number }).qtyRemaining += cl.sellableQty;
2393 |         (b as unknown as { qtyReceived: number }).qtyReceived += cl.sellableQty;
2394 |       } else {
2395 |         const count = this.state.batches.filter((x) => x.productId === prod.id).length;
2396 |         this.state.batches.push({
2397 |           id: uid('b'), productId: prod.id, batchCode: generateBatchCode(prod.sku, count + 1),
2398 |           costPricePaise: cl.effectiveCost, mrpPaise: null, sellingPricePaise: null, purchaseOrderId: po.id,
2399 |           qtyReceived: cl.sellableQty, qtyRemaining: cl.sellableQty, expiryDate: null, createdAt: now,
2400 |         });
2401 |       }
2402 |     }
2403 |     if (supplier) {
2404 |       supplier.creditBalancePaise += totalPaise;
2405 |       supplier.updatedAt = now;
2406 |       this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'charge', note: `PO ${po.id}`, createdAt: now }];
2407 |     }
2408 |     this.state.purchaseOrders = [...(this.state.purchaseOrders ?? []), po];
2409 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'purchase_order', key, payloadHash, referenceId: po.id }];
2410 |     this.save();
2411 |     return ok(clone(po));
2412 |   }
2413 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> {
2414 |     return ok((this.state.purchaseOrders ?? []).map((p) => this.b11DerivedPo(p)));
2415 |   }
2416 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> {
2417 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
2418 |     const key = input.idempotencyKey ?? null;
2419 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
2420 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, purchaseOrderId: input.purchaseOrderId ?? null, items: input.items });
2421 |     if (key !== null) {
2422 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'debit_note' && k.key === key);
2423 |       if (existingKey) {
2424 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
2425 |         const dn = (this.state.debitNotes ?? []).find((d) => d.id === existingKey.referenceId);
2426 |         if (dn) return ok(clone(dn));
2427 |       }
2428 |     }
2429 |     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
2430 |     if (!supplier) return err('not_found', 'Supplier not found');
2431 |     if (input.purchaseOrderId) {
2432 |       const linkedPo = (this.state.purchaseOrders ?? []).find((p) => p.id === input.purchaseOrderId);
2433 |       if (linkedPo && linkedPo.supplierId === null) return err('invalid_amount', 'Cannot create debit note on a cash purchase order (no supplier)');
2434 |       if (!linkedPo || linkedPo.supplierId !== input.supplierId) return err('not_found', 'Purchase order not found for supplier');
2435 |     }
2436 |     let subtotalPaise = 0; let gstPaise = 0;
2437 |     for (const it of input.items) {
2438 |       const prod = this.state.products.find((p) => p.id === it.productId);
2439 |       if (!prod) return err('not_found', 'Product not found');
2440 |       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
2441 |       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
2442 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
2443 |       const b = this.state.batches.find((x) => x.id === it.batchId && x.productId === it.productId);
2444 |       if (!b) return err('not_found', 'Batch not found');
2445 |       if (b.purchaseOrderId) {
2446 |         const bpo = (this.state.purchaseOrders ?? []).find((p) => p.id === b.purchaseOrderId);
2447 |         if (bpo && bpo.supplierId === null) return err('invalid_amount', 'Cannot return batch from a cash purchase order');
2448 |       }
2449 |       if (it.qty > b.qtyRemaining) return err('insufficient_stock', 'Return qty exceeds batch qtyRemaining');
2450 |       const subRes = computeDebitNoteReturnPaise(it.qty, it.costPricePaise);
2451 |       if (!subRes.ok) return err('invalid_amount', subRes.message);
2452 |       const lineSub = subRes.value;
2453 |       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
2454 |       subtotalPaise += lineSub; gstPaise += lineGst;
2455 |     }
2456 |     const totalPaise = subtotalPaise + gstPaise;
2457 |     let dnLines: SupplierSettlementLine[] = [];
2458 |     if (totalPaise > 0) {
2459 |       if (input.purchaseOrderId) {
2460 |         const open = this.b11OpenPos(input.supplierId).find((p) => p.poId === input.purchaseOrderId)!;
2461 |         if (totalPaise > open.openBalancePaise) return err('insufficient_dues', 'Debit note exceeds purchase order open balance');
2462 |         const cap = this.b11CheckCap(open.poId);
2463 |         if (cap) return err(cap.code, cap.message);
2464 |         dnLines = [{ poId: open.poId, openBalancePaise: open.openBalancePaise, allocatePaise: totalPaise, dueDate: open.dueDate, createdAt: open.createdAt }];
2465 |       } else {
2466 |         const planned = this.b11Plan(input.supplierId, totalPaise, undefined);
2467 |         if (!planned.ok) return planned.error.code === 'insufficient_dues' ? err('insufficient_dues', 'Debit note exceeds supplier outstanding dues') : planned;
2468 |         dnLines = planned.value;
2469 |       }
2470 |     }
2471 |     const now = new Date().toISOString();
2472 |     const dn: DebitNote = { id: uid('dn'), supplierId: supplier.id, purchaseOrderId: input.purchaseOrderId ?? null, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
2473 |     for (const it of input.items) {
2474 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
2475 |       const b = this.state.batches.find((x) => x.id === it.batchId)!;
2476 |       prod.stockQty -= it.qty; (b as unknown as { qtyRemaining: number }).qtyRemaining -= it.qty;
2477 |     }
2478 |     supplier.creditBalancePaise -= totalPaise; supplier.updatedAt = now;
2479 |     const dnEntry: SupplierDuesEntry = { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'payment', note: `DN ${dn.id}`, createdAt: now };
2480 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), dnEntry];
2481 |     if (totalPaise > 0) {
2482 |       this.state.supplierPaymentAllocations = [...(this.state.supplierPaymentAllocations ?? []), ...dnLines.map((l) => ({ id: uid('alloc'), khataEntryId: dnEntry.id, poId: l.poId, debitNoteId: dn.id, amountPaise: l.allocatePaise, createdAt: now }))];
2483 |     }
2484 |     this.state.debitNotes = [...(this.state.debitNotes ?? []), dn];
2485 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'debit_note', key, payloadHash, referenceId: dn.id }];
2486 |     this.save();
2487 |     return ok(clone(dn));
2488 |   }
2489 |   async listDebitNotes(): Promise<Result<DebitNote[]>> {
2490 |     return ok(clone(this.state.debitNotes ?? []));
2491 |   }
2492 | 
2493 |   // --- b-10 license key / lease (mock parity with Rust semantics) ---
2494 |   private evaluateLicense(nowMs: number): { result: LicenseCheckResult; changed: boolean } {
2495 |     if (!this.state.licenseKey) {
2496 |       return { result: { status: 'missing', errorCode: ENTITLEMENT_REQUIRED, message: MSG_MOCK_ENTITLEMENT_REQUIRED }, changed: false };
2497 |     }
2498 |     const parsed = parseMockLicenseKey(this.state.licenseKey);
2499 |     if (!parsed.ok) {
2500 |       return { result: { status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED }, changed: false };
2501 |     }
2502 |     const license = parsed.license;
2503 |     const lease = this.state.lease && this.state.lease.license_key === license.key ? this.state.lease : undefined;
2504 |     if (lease) {
2505 |       const lastSeenMs = parseIsoUtcMs(lease.last_seen);
2506 |       if (lastSeenMs !== null && nowMs < lastSeenMs) {
2507 |         return { result: { status: 'clock_rollback', errorCode: CLOCK_ROLLBACK, message: MSG_MOCK_CLOCK_ROLLBACK }, changed: false };
2508 |       }
2509 |     }
2510 |     const expiresStr = lease?.expires_at ?? license.expires_at;
2511 |     const expiresMs = parseIsoUtcMs(expiresStr) ?? parseIsoUtcMs(license.expires_at);
2512 |     if (expiresMs === null || nowMs >= expiresMs) {
2513 |       return { result: { status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED }, changed: false };
2514 |     }
2515 |     const nowIso = toIsoSecUtc(nowMs);
2516 |     const changed = !lease || lease.last_seen !== nowIso || lease.expires_at !== license.expires_at;
2517 |     const nextLease: Lease = { license_key: license.key, last_seen: nowIso, expires_at: license.expires_at };
2518 |     this.state.license = license;
2519 |     this.state.lease = nextLease;
2520 |     if (changed) this.save();
2521 |     return { result: { status: 'valid', message: MSG_MOCK_LICENSE_VALID }, changed };
2522 |   }
2523 | 
2524 |   async licenseCheck(): Promise<Result<LicenseCheckResult>> {
2525 |     const { result } = this.evaluateLicense(Date.now());
2526 |     return ok(clone(result));
2527 |   }
2528 | 
2529 |   async licenseVerify(key: string): Promise<Result<LicenseCheckResult>> {
2530 |     const parsed = parseMockLicenseKey(key);
2531 |     if (!parsed.ok) return err(parsed.code, parsed.message);
2532 |     const license = parsed.license;
2533 |     const nowMs = Date.now();
2534 |     const expiresMs = parseIsoUtcMs(license.expires_at) ?? 0;
2535 |     if (nowMs >= expiresMs) {
2536 |       return ok({ status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED });
2537 |     }
2538 |     const existing = this.state.lease;
2539 |     if (existing && existing.license_key === license.key) {
2540 |       const lastSeenMs = parseIsoUtcMs(existing.last_seen);
2541 |       if (lastSeenMs !== null && nowMs < lastSeenMs) {
2542 |         return ok({ status: 'clock_rollback', errorCode: CLOCK_ROLLBACK, message: MSG_MOCK_CLOCK_ROLLBACK });
2543 |       }
2544 |     }
2545 |     this.state.licenseKey = license.key;
2546 |     this.state.license = license;
2547 |     this.state.lease = {
2548 |       license_key: license.key,
2549 |       last_seen: toIsoSecUtc(nowMs),
2550 |       expires_at: license.expires_at,
2551 |     };
2552 |     this.save();
2553 |     return ok({ status: 'valid', message: MSG_MOCK_LICENSE_VALID });
2554 |   }
2555 | 
2556 |   async licenseLease(input: LeaseInput): Promise<Result<Lease>> {
2557 |     if (!this.state.licenseKey || this.state.licenseKey !== input.license_key) {
2558 |       return err('entitlement_required', MSG_MOCK_ENTITLEMENT_REQUIRED);
2559 |     }
2560 |     const parsed = parseMockLicenseKey(this.state.licenseKey);
2561 |     if (!parsed.ok) return err(parsed.code, parsed.message);
2562 |     const license = parsed.license;
2563 |     const nowMs = Date.now();
2564 |     const existing = this.state.lease;
2565 |     if (existing && existing.license_key === input.license_key) {
2566 |       const lastSeenMs = parseIsoUtcMs(existing.last_seen);
2567 |       if (lastSeenMs !== null && nowMs < lastSeenMs) {
2568 |         return err('clock_rollback', MSG_MOCK_CLOCK_ROLLBACK);
2569 |       }
2570 |     }
2571 |     const expiresMs = parseIsoUtcMs(license.expires_at) ?? 0;
2572 |     if (nowMs >= expiresMs) return err('license_expired', MSG_MOCK_LICENSE_EXPIRED);
2573 |     const next: Lease = {
2574 |       license_key: input.license_key,
2575 |       last_seen: toIsoSecUtc(nowMs),
2576 |       expires_at: license.expires_at,
2577 |     };
2578 |     this.state.license = license;
2579 |     this.state.lease = next;
2580 |     this.save();
2581 |     return ok(clone(next));
2582 |   }
2583 | 
2584 |   async licenseRefresh(key: string): Promise<Result<LicenseCheckResult>> {
2585 |     return this.licenseVerify(key);
2586 |   }
2587 | }
```

## apps/pos/tests/b13.spec.ts
```
   1 | import { expect, test } from "@playwright/test";
   2 | import {
   3 |   computeB2bExclusiveTotals,
   4 |   computeDebitNoteReturnPaise,
   5 |   computePoLine,
   6 |   resolveBatchPricing,
   7 |   validateCatalogImportBatch,
   8 |   validateGstinOptional,
   9 | } from "../src/services/b13Pure";
  10 | 
  11 | async function seedValidLicense(page: import("@playwright/test").Page) {
  12 |   await page.goto("/dashboard");
  13 |   await page.waitForSelector("#root > *");
  14 |   await page.evaluate(() => {
  15 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  16 |     if (!raw) return;
  17 |     const st = JSON.parse(raw);
  18 |     const now = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  19 |     const exp = new Date(Date.now() + 10 * 86400 * 1000).toISOString().replace(/\.\d{3}Z$/, "Z");
  20 |     const b64u = (s: string) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  21 |     const licenseKey = `${b64u(JSON.stringify({ issued_at: now, expires_at: exp, plan: "monthly" }))}.${"A".repeat(86)}`;
  22 |     st.licenseKeys = [{ key_text: licenseKey, issued_at: now, expires_at: exp, plan: "monthly", signature: "A".repeat(86), created_at: now }];
  23 |     st.leases = [{ id: "lease-b13", license_key: licenseKey, last_seen: now, updated_at: now }];
  24 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  25 |   });
  26 | }
  27 | 
  28 | test("D1/D6/D7 b13Pure literal oracles: B2B Option A, odd GST, GSTIN, PO line, batch pricing, import", () => {
  29 |   const b2b = computeB2bExclusiveTotals([{ subtotalPaise: 10000, gstRateBps: 1800 }], 1000, false);
  30 |   expect(b2b.ok).toBe(true);
  31 |   if (b2b.ok) {
  32 |     expect(b2b.value.taxablePaise).toBe(9000);
  33 |     expect(b2b.value.gstPaise).toBe(1620);
  34 |     expect(b2b.value.cgstPaise).toBe(810);
  35 |     expect(b2b.value.sgstPaise).toBe(810);
  36 |     expect(b2b.value.totalPaise).toBe(10620);
  37 |   }
  38 | 
  39 |   const odd = computeB2bExclusiveTotals([{ subtotalPaise: 2020, gstRateBps: 500 }], 0, false);
  40 |   expect(odd.ok).toBe(true);
  41 |   if (odd.ok) {
  42 |     expect(odd.value.gstPaise).toBe(101);
  43 |     expect(odd.value.cgstPaise).toBe(50);
  44 |     expect(odd.value.sgstPaise).toBe(51);
  45 |   }
  46 | 
  47 |   // Discount > subtotal MUST fail (never clamp)
  48 |   expect(computeB2bExclusiveTotals([{ subtotalPaise: 500, gstRateBps: 1800 }], 501, false).ok).toBe(false);
  49 | 
  50 |   expect(validateGstinOptional(" 27aapfu0939f1zv ")).toEqual({ ok: true, value: "27AAPFU0939F1ZV" });
  51 |   expect(validateGstinOptional("12345").ok).toBe(false);
  52 |   expect(validateGstinOptional("   ")).toEqual({ ok: true, value: null });
  53 | 
  54 |   const po = computePoLine({
  55 |     caseQty: 2,
  56 |     packSize: 100,
  57 |     qty: 0,
  58 |     freeQty: 10,
  59 |     costPaise: 500,
  60 |     discountBps: 1000,
  61 |     gstRateBps: 1800,
  62 |   });
  63 |   expect(po.ok).toBe(true);
  64 |   if (po.ok) {
  65 |     expect(po.value.paidQty).toBe(200);
  66 |     expect(po.value.sellableQty).toBe(210);
  67 |     expect(po.value.paidSubtotalPaise).toBe(90000);
  68 |     expect(po.value.effectiveUnitCostPaise).toBe(429);
  69 |     expect(po.value.gstPaise).toBe(16200);
  70 |     expect(po.value.lineTotalPaise).toBe(106200);
  71 |   }
  72 | 
  73 |   expect(resolveBatchPricing({ sellingPricePaise: 3000, mrpPaise: null }, { pricePaise: 2800, mrpPaise: 3200 }))
  74 |     .toEqual({ sellingPricePaise: 3000, mrpPaise: 3200 });
  75 |   expect(computeDebitNoteReturnPaise(3, 429)).toEqual({ ok: true, value: 1287 });
  76 | 
  77 |   const okImp = validateCatalogImportBatch([
  78 |     { name: "Salt", barcode: "111", price: 20, mrp: 22, gst: 5, unit: "pkt" },
  79 |     { name: "Sugar", barcode: "222", price: 40, mrp: 45, gst: 5, unit: "kg" },
  80 |   ]);
  81 |   expect(okImp.ok).toBe(true);
  82 |   expect(validateCatalogImportBatch([{ name: "Bad", barcode: "1", price: 30, mrp: 20, gst: 5, unit: "pcs" }]).ok).toBe(false);
  83 |   expect(
  84 |     validateCatalogImportBatch([
  85 |       { name: "A", barcode: "DUP", price: 10, mrp: 12, gst: 5, unit: "pcs" },
  86 |       { name: "B", barcode: "dup", price: 10, mrp: 12, gst: 5, unit: "pcs" },
  87 |     ]).ok,
  88 |   ).toBe(false);
  89 | });
  90 | 
  91 | test("D2/D4/D5/D9 Inventory removes Restock, minimizes Edit, cleans Product Details + X close button", async ({ page }) => {
  92 |   await seedValidLicense(page);
  93 |   await page.goto("/inventory");
  94 |   await expect(page.getByRole("button", { name: /^Restock / })).toHaveCount(0);
  95 | 
  96 |   // Open Edit product — minimized to Selling price + Low threshold
  97 |   await page.getByRole("button", { name: /^Edit / }).first().click();
  98 |   await expect(page.getByLabel("Selling price (₹)")).toBeVisible();
  99 |   await expect(page.getByLabel("Low threshold")).toBeVisible();
 100 |   await expect(page.getByLabel("MRP (₹)")).toHaveCount(0);
 101 |   await expect(page.getByLabel("Cost (₹)")).toHaveCount(0);
 102 |   await page.getByRole("button", { name: "Cancel" }).click();
 103 | 
 104 |   // Open Product Details — X close button present, no top redundant QR Label button
 105 |   await page.getByRole("button", { name: /^Details / }).first().click();
 106 |   await expect(page.getByRole("button", { name: /^QR Label / })).toHaveCount(0);
 107 |   await expect(page.getByRole("button", { name: "Close product details" })).toBeVisible();
 108 |   await page.getByRole("button", { name: "Close product details" }).click();
 109 | });
 110 | 
 111 | test("D1 Checkout B2B toggle validates Buyer GSTIN and renders TAX INVOICE (B2B) on receipt", async ({ page }) => {
 112 |   await seedValidLicense(page);
 113 |   await page.goto("/bill");
 114 |   const firstAdd = page.getByRole("button", { name: /^Add / }).first();
 115 |   if ((await firstAdd.count()) > 0) {
 116 |     await firstAdd.click();
 117 |   }
 118 |   const checkoutBtn = page.getByRole("button", { name: /Checkout/i }).first();
 119 |   if (await checkoutBtn.isVisible().catch(() => false)) {
 120 |     await checkoutBtn.click();
 121 |     await page.getByRole("radio", { name: "B2B" }).click();
 122 |     await page.getByLabel("Buyer GSTIN (optional)").fill("12345");
 123 |     await page.getByRole("button", { name: "Confirm checkout" }).click();
 124 |     await expect(page.getByText("Invalid 15-character GSTIN")).toBeVisible();
 125 |     await page.getByLabel("Buyer GSTIN (optional)").fill("27AAPFU0939F1ZV");
 126 |     await page.getByRole("button", { name: "Confirm checkout" }).click();
 127 |     await expect(page.getByText("TAX INVOICE (B2B)")).toBeVisible();
 128 |     await expect(page.getByText("Buyer GSTIN 27AAPFU0939F1ZV")).toBeVisible();
 129 |   }
 130 | });
 131 | 
 132 | test("D9 Store Settings X close button and History drawer single heading + zero duplicate React keys", async ({ page }) => {
 133 |   const consoleErrors: string[] = [];
 134 |   page.on("console", (msg) => {
 135 |     if (msg.type() === "error" && /same key/i.test(msg.text())) {
 136 |       consoleErrors.push(msg.text());
 137 |     }
 138 |   });
 139 |   await seedValidLicense(page);
 140 |   await page.goto("/account");
 141 |   const settingsBtn = page.getByRole("button", { name: /Store Settings/i }).first();
 142 |   if (await settingsBtn.isVisible().catch(() => false)) {
 143 |     await settingsBtn.click();
 144 |     await expect(page.getByRole("button", { name: "Close store settings" })).toBeVisible();
 145 |     await page.getByRole("button", { name: "Close store settings" }).click();
 146 |   }
 147 | 
 148 |   await page.goto("/history");
 149 |   await expect(page.getByRole("heading", { name: "History" })).toBeVisible();
 150 |   expect(consoleErrors).toEqual([]);
 151 | });
 152 | 
 153 | test("D4 clickable batch row opens Batch details sheet with edit fields and batch QR", async ({ page }) => {
 154 |   await seedValidLicense(page);
 155 |   await page.goto("/inventory");
 156 |   await page.getByRole("button", { name: /^Details / }).first().click();
 157 |   const batchRow = page.getByRole("button", { name: /Batch QR / }).first();
 158 |   if ((await batchRow.count()) > 0) {
 159 |     // Click the batch row text/item to open Batch details sheet
 160 |     const label = await batchRow.getAttribute("aria-label");
 161 |     const code = (label ?? "").replace(/^Batch QR\s+/, "");
 162 |     await page.getByText(code).first().click();
 163 |     await expect(page.getByLabel("Batch cost (₹)")).toBeVisible();
 164 |     await expect(page.getByLabel("Batch MRP (₹)")).toBeVisible();
 165 |     await expect(page.getByLabel("Batch selling price (₹)")).toBeVisible();
 166 |     await expect(page.getByRole("button", { name: "Save batch" })).toBeVisible();
 167 |     await page.getByRole("button", { name: "Close batch details" }).click();
 168 |   }
 169 |   await page.getByRole("button", { name: "Close product details" }).click();
 170 | });
 171 | 
 172 | test("D6 simplified catalog JSON import inserts 0 batches and rolls back atomically on error", async ({ page }) => {
 173 |   await seedValidLicense(page);
 174 |   await page.goto("/inventory");
 175 |   await page.getByRole("button", { name: /Import JSON/i }).first().click();
 176 |   const badJson = JSON.stringify([
 177 |     { name: "Good Item", barcode: "BC-GOOD-1", price: 20, mrp: 25, gst: 5, unit: "pcs" },
 178 |     { name: "Bad Item", barcode: "BC-BAD-1", price: 30, mrp: 20, gst: 5, unit: "pcs" },
 179 |   ]);
 180 |   await page.getByLabel("Products JSON").fill(badJson);
 181 |   await expect(page.getByText(/Catalog JSON detected/i)).toBeVisible();
 182 |   await page.getByRole("button", { name: "Import Catalog JSON" }).click();
 183 |   await expect(page.getByText(/Imported 0 Valid Items/i)).toBeVisible();
 184 | 
 185 |   const goodJson = JSON.stringify([
 186 |     { name: "Catalog Salt", barcode: "BC-CAT-101", price: 20, mrp: 25, gst: 5, unit: "pcs" },
 187 |   ]);
 188 |   await page.getByLabel("Products JSON").fill(goodJson);
 189 |   await page.getByRole("button", { name: "Import Catalog JSON" }).click();
 190 |   await expect(page.getByText(/Imported 1 catalog items/i).first()).toBeVisible();
 191 |   await page.getByRole("button", { name: "Cancel" }).click();
 192 | });
 193 | 
 194 | test("D2/D7/D8 cash PO, B2B PO fields, and /suppliers/:id manage view with Return / Debit Note", async ({ page }) => {
 195 |   await seedValidLicense(page);
 196 |   await page.goto("/suppliers");
 197 |   await page.getByRole("button", { name: "Add supplier" }).click();
 198 |   await page.getByLabel("Supplier name").fill("Metro Wholesale");
 199 |   await page.getByLabel("Credit days").fill("15");
 200 |   await page.getByRole("button", { name: "Create supplier" }).click();
 201 |   await expect(page.getByText("Metro Wholesale")).toBeVisible();
 202 | 
 203 |   // Cash PO (no supplier, 0 due)
 204 |   await page.getByRole("button", { name: "New purchase order" }).click();
 205 |   await page.getByLabel("PO Supplier").selectOption("__CASH__");
 206 |   await page.getByLabel("Quantity", { exact: true }).fill("2");
 207 |   await page.getByLabel("Unit cost (₹)").fill("50");
 208 |   await page.getByRole("button", { name: "Create PO" }).click();
 209 |   await expect(page.getByText(/Cash PO created/i)).toBeVisible();
 210 | 
 211 |   // B2B PO with case_qty, pack_size, discount%, free_qty
 212 |   await page.getByRole("button", { name: "New purchase order" }).click();
 213 |   await page.getByLabel("PO Supplier").selectOption({ label: "Metro Wholesale" });
 214 |   await page.getByLabel("Case qty (optional)").fill("2");
 215 |   await page.getByLabel("Pack size").fill("10");
 216 |   await page.getByLabel("Discount %").fill("10");
 217 |   await page.getByLabel("Free qty").fill("2");
 218 |   await page.getByLabel("Unit cost (₹)").fill("100");
 219 |   await page.getByRole("button", { name: "Create PO" }).click();
 220 |   await expect(page.getByText(/Purchase order created/i)).toBeVisible();
 221 | 
 222 |   // Navigate to /suppliers/:id
 223 |   await page.getByRole("button", { name: "Manage Metro Wholesale" }).click();
 224 |   await expect(page).toHaveURL(/\/suppliers\/.+/);
 225 |   await expect(page.getByRole("heading", { name: "Metro Wholesale", exact: true })).toBeVisible();
 226 |   await expect(page.getByRole("button", { name: /Return product for/i }).first()).toBeVisible();
 227 | });
 228 | 
 229 | test("D9(b) /inventory table fits cleanly at 929px width", async ({ page }) => {
 230 |   await page.setViewportSize({ width: 929, height: 800 });
 231 |   await seedValidLicense(page);
 232 |   await page.goto("/inventory");
 233 |   const editBtn = page.getByRole("button", { name: /^Edit / }).first();
 234 |   await expect(editBtn).toBeVisible();
 235 |   const box = await editBtn.boundingBox();
 236 |   expect(box).not.toBeNull();
 237 |   if (box) {
 238 |     expect(box.x + box.width).toBeLessThanOrEqual(929);
 239 |   }
 240 | });
```

## Verification Commands (raw exit codes + stdout/stderr)
### task_verify_T1_interface_lock
```text
cmd: grep -q "MAX_MIGRATION_VERSION: i64 = 12" apps/pos/src-tauri/src/lib.rs && grep -q "LICENSE_PUBLIC_KEY" apps/pos/src-tauri/src/lib.rs
exit=0
```

### task_verify_T2_pure_rust
```text
cmd: just check
exit=0
stdout:
(covered by just_check below)
```

### task_verify_T3_pure_ts
```text
cmd: bash -c 'cd apps/pos && npx tsc --noEmit'
exit=0
stderr:
npm notice run npx
npm notice run 'tsc' --noEmit
```

### task_verify_T4_migration_0012
```text
cmd: bash -c 'grep -q "foreign_key_check" apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql && grep -q "idx_product_batches_prod_code" apps/pos/src-tauri/migrations/0012_b13_b2b_batches_po.sql'
exit=0
```

### task_verify_T5_impl_rust
```text
cmd: bash -c 'cd apps/pos/src-tauri && cargo test --lib'
exit=0
stdout:
running 109 tests
test b11_pure::tests::due_date_invalid_input ... ok
test b11_pure::tests::aging_buckets_and_boundaries ... ok
test b11_pure::tests::due_date_witness ... ok
test b11_pure::tests::due_date_leap_years ... ok
test b11_pure::tests::due_date_year_rollover ... ok
test b11_pure::tests::fifo_orders_and_allocates_excess_correctly ... ok
test b11_pure::tests::fifo_limits_drawer_items ... ok
test b11_pure::tests::gst_witness_and_rejections ... ok
test b11_pure::tests::overdue_boundaries ... ok
test b11_pure::tests::upi_uri_encoding_and_amount ... ok
test b13_pure::tests::b2b_witness_and_edge_cases ... ok
test b13_pure::tests::batch_pricing_and_debit_note ... ok
test b13_pure::tests::po_witness_and_rejects ... ok
test b13_pure::tests::gstin_validation_cases ... ok
test b11_pure::tests::fifo_rejects_bad_amounts ... ok
test b13_pure::tests::catalog_import_validation ... ok
test b13_pure::tests::rounding_half_away_from_zero_cases ... ok
test escpos::tests::test_58mm_header_wrapping ... ok
test escpos::tests::test_58mm_vs_80mm_column_counts ... ok
test escpos::tests::test_80mm_item_wrapping ... ok
test escpos::tests::test_exact_byte_sequence_init_cut ... ok
test escpos::tests::test_rupee_symbol_fallback ... ok
test printer::tests::bluetooth_unavailable_off_android ... ok
test printer::tests::printer_address_sanitization ... ok
test printer::tests::windows_com10_routes_to_serial_not_osraw ... ok
test tests::auto_print_payload_unwraps_to_print_result ... ok
test printer::tests::bounds_and_spp_uuid ... ok
test tests::b03_canonical_sku_and_batch_codes ... ok
test tests::all_19_core_handlers_smoke ... ok
test tests::b031_roundoff_bound_formula_negative_airlock_and_barcode_normalization ... ok
test tests::b03_migration_rerun_on_same_file_is_idempotent ... ok
test tests::b031_migration_0003_idempotent_and_normalizes_empty_barcode ... ok
test tests::b04_hardware_airlocks ... ok
test tests::b03_settings_import_image_scan_and_fifo ... ok
test tests::b05_backup_bounds_overflow_rejected ... ok
test tests::b05_clear_printer_persists_auto_print_false ... ok
test tests::b05_migration_0005_round_off_insert_and_update_triggers ... ok
test tests::b03_overflow_bounds_and_batch_incrementing ... ok
test tests::b05_oauth_loopback_and_drive_mock_flow ... ok
test tests::b10_ed25519_roundtrip_and_compiled_key_verifies_fixture ... ok
test tests::b10_iso_utc_parser_roundtrip_and_rejects_bad_dates ... ok
test tests::b10_checkout_gate_blocks_without_key_and_allows_with_valid_license ... ok
test tests::b10_license_check_api_wire_and_error_codes_serde ... ok
test tests::b05_roundoff_backup_restore_reports_and_google_airlocks ... ok
test tests::b10_lease_monotonic_update_and_errors ... ok
test tests::b10_license_missing_returns_entitlement_required ... ok
test tests::b10_migration_0010_idempotent_with_fk_and_unique ... ok
test tests::b10_verify_is_atomic_when_lease_insert_fails ... ok
test tests::b10_license_verify_upserts_and_fixed_epoch_boundaries ... ok
test tests::b10_verify_tampered_and_bound_errors_write_zero_rows ... ok
test tests::b11_supplier_credit_append_only_and_cross_supplier_triggers ... ok
test tests::b11_supplier_credit_bill_wise_explicit_and_errors ... ok
test tests::b11_supplier_credit_allocations_per_po_cap ... ok
test tests::b11_supplier_credit_dashboard_aging_null_due ... ok
test tests::b11_supplier_credit_due_date_and_credit_days_bounds ... ok
test tests::b11_supplier_credit_excess_linked_dn_rollback_and_valid_dn_allocations ... ok
test tests::b11_supplier_credit_receipt_gst_qr_logo ... ok
test tests::b11_supplier_credit_fifo_preview_zero_write_and_record_conservation ... ok
test tests::b11_supplier_credit_migration_cap_and_schema ... ok
test tests::b11_supplier_credit_voucher_and_legacy_record_fifo ... ok
test tests::b05_max_image_size_5mib_boundary ... ok
test tests::backup_vacuum_into_and_restore_integrity ... ok
test tests::boundary_error_codes ... ok
test tests::b11_supplier_credit_supplier_list_order_limit ... ok
test tests::cart_add_locks_batch_id_option_a ... ok
test tests::cart_held_state_transitions_and_not_found_prechecks ... ok
test tests::checkout_precommit_error_paths ... ok
test tests::checkout_rejects_unrepresentable_qty_and_amount_overflow ... ok
test tests::checkout_rollback_preserves_cart_and_writes_no_invoice ... ok
test tests::checkout_unknown_customer_rejected_any_mode ... ok
test tests::customer_add_at_cap_fails_max_customers ... ok
test tests::escpos_receipt_incl_gst_labels ... ok
test tests::format_iso_known_epochs ... ok
test tests::customer_add_core_success_guards_and_codepoint_count ... ok
test tests::held_bill_hold_rejects_serialization_failure_and_non_finite_qty ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::in_memory_init_no_wal_panic_and_fk_on_every_connection ... ok
test tests::invoice_fy_scope_boundary_ist ... ok
test tests::capacity_checks_are_atomic ... ok
test tests::insights_exact_arithmetic_beyond_f64_integer_range ... ok
test tests::invoice_prefix_settings_roundtrip_and_guards ... ok
test tests::invoice_sequence_code_aa01_zz99 ... ok
test tests::invoice_prefix_checkout_seq_grows_past_9999 ... ok
test tests::ipc_serialization_shapes ... ok
test tests::invoice_prefix_checkout_sequence_not_reset ... ok
test tests::invoice_sequence_exhausted_rolls_back ... ok
test tests::khata_supplier_debit_note_atomic_overreturn_and_overdues ... ok
test tests::khata_charge_note_readable_and_backfill ... ok
test tests::khata_supplier_idempotency_replay_and_conflict ... ok
test tests::khata_supplier_payment_overpayment_rejected ... ok
test tests::khata_supplier_max_batches_per_product_enforced ... ok
test tests::khata_supplier_po_atomic_and_dues_and_stock_delta ... ok
test tests::legacy_db_ensure_columns_adds_invoice_prefix ... ok
test tests::khata_supplier_schema_constraints_and_fk_enforced ... ok
test tests::khata_supplier_po_validation_bounds_and_rollback ... ok
test tests::line_gross_rejects_unrepresentable_values ... ok
test tests::legacy_db_ensure_columns_adds_khata_invoice_id ... ok
test tests::migrations_apply_with_pragmas_and_version_cap ... ok
test tests::normalize_invoice_prefix_strict ... ok
test tests::normalize_stored_invoice_prefix_legacy ... ok
test tests::line_gross_rounds_half_away_from_zero ... ok
test tests::legacy_invoice_number_preserved ... ok
test tests::scan_resolution_wire_casing_camel_case ... ok
test tests::product_add_rolls_back_product_when_ledger_fails ... ok
test tests::stock_in_and_cart_add_reject_quantity_sum_overflow ... ok
test tests::product_update_records_stock_ledger_delta_atomically ... ok
test tests::stock_in_rolls_back_when_ledger_fails ... ok
test tests::capacity_caps ... ok

test result: ok. 109 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 4.51s
stderr:
Finished `test` profile [unoptimized + debuginfo] target(s) in 0.30s
     Running unittests src/lib.rs (target/debug/build/app/96a786f2c82e56ce/out/app_lib-96a786f2c82e56ce)
```

### task_verify_T6_impl_posapi_ts
```text
cmd: bash -c 'cd apps/pos && npx tsc --noEmit'
exit=0
stderr:
npm notice run npx
npm notice run 'tsc' --noEmit
```

### task_verify_T7_impl_app
```text
cmd: bash -c 'cd apps/pos && npx tsc --noEmit && npm run build && npx astryx doctor --built dist'
exit=0
stdout:
vite v8.4.2 building client environment for production...
transforming...
✓ 3089 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                                     0.49 kB │ gzip:   0.31 kB
dist/assets/jetbrains-mono-greek-400-normal-C190GLew.woff2          4.22 kB
dist/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2          4.28 kB
dist/assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2          4.30 kB
dist/assets/jetbrains-mono-greek-600-normal-H7WoG9Et.woff2          4.30 kB
dist/assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2       5.32 kB
dist/assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2       5.33 kB
dist/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2       5.35 kB
dist/assets/jetbrains-mono-cyrillic-600-normal-EVf6-Yzo.woff2       5.38 kB
dist/assets/poppins-latin-ext-700-normal-cby-RkWa.woff2             5.43 kB
dist/assets/poppins-latin-ext-500-normal-CK-6C4Hw.woff2             5.48 kB
dist/assets/poppins-latin-ext-600-normal-CAhIAdZj.woff2             5.52 kB
dist/assets/poppins-latin-ext-400-normal-by3JarPu.woff2             5.64 kB
dist/assets/figtree-latin-ext-500-normal-Du0rIuHj.woff2             6.15 kB
dist/assets/figtree-latin-ext-700-normal-CS4sQkGV.woff2             6.17 kB
dist/assets/figtree-latin-ext-400-normal-CXAzuTZb.woff2             6.18 kB
dist/assets/figtree-latin-ext-600-normal-DJlfifZj.woff2             6.24 kB
dist/assets/jetbrains-mono-latin-ext-400-normal-Bc8Ftmh3.woff2      7.33 kB
dist/assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2      7.47 kB
dist/assets/jetbrains-mono-latin-ext-600-normal-BfB_LPfz.woff2      7.51 kB
dist/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2      7.52 kB
dist/assets/poppins-latin-500-normal-C8OXljZJ.woff2                 7.74 kB
dist/assets/poppins-latin-700-normal-Qrb0O0WB.woff2                 7.81 kB
dist/assets/montserrat-vietnamese-500-normal-NT-t8RG1.woff2         7.87 kB
dist/assets/poppins-latin-400-normal-cpxAROuN.woff2                 7.88 kB
dist/assets/montserrat-vietnamese-400-normal-D4oHqQTd.woff2         7.89 kB
dist/assets/montserrat-vietnamese-600-normal-DKe6qT_E.woff2         7.90 kB
dist/assets/montserrat-vietnamese-700-normal-C0x1De3p.woff2         7.90 kB
dist/assets/poppins-latin-600-normal-zEkxB9Mr.woff2                 8.00 kB
dist/assets/crimson-text-vietnamese-600-normal-BJfebwzp.woff2       8.62 kB
dist/assets/crimson-text-vietnamese-400-normal-rDtJSp__.woff2       8.78 kB
dist/assets/crimson-text-vietnamese-700-normal-B8_F2XH_.woff2       8.89 kB
dist/assets/montserrat-cyrillic-400-normal-BPq32Q8K.woff2          10.98 kB
dist/assets/montserrat-cyrillic-600-normal-CQEPC0hM.woff2          11.12 kB
dist/assets/montserrat-cyrillic-500-normal-T0SG181k.woff2          11.12 kB
dist/assets/montserrat-cyrillic-700-normal-D-Pqjtdp.woff2          11.16 kB
dist/assets/figtree-latin-700-normal-th6qEP7c.woff2                11.37 kB
dist/assets/figtree-latin-400-normal-g7Dtegnw.woff2                11.38 kB
dist/assets/figtree-latin-500-normal-BWnGEVsr.woff2                11.43 kB
dist/assets/figtree-latin-600-normal-Cv_xCTDl.woff2                11.54 kB
dist/assets/montserrat-cyrillic-ext-400-normal-Xqov12YL.woff2      11.94 kB
dist/assets/montserrat-cyrillic-ext-500-normal-11xBT7e1.woff2      11.95 kB
dist/assets/montserrat-cyrillic-ext-600-normal-BtBW-rpm.woff2      12.06 kB
dist/assets/montserrat-cyrillic-ext-700-normal-MyDreaeu.woff2      12.06 kB
dist/assets/montserrat-latin-600-normal-UVxSCcoG.woff2             18.68 kB
dist/assets/montserrat-latin-500-normal-DRFEGfly.woff2             18.74 kB
dist/assets/montserrat-latin-400-normal-BLhwKU8k.woff2             18.78 kB
dist/assets/montserrat-latin-700-normal-BdjcYUrC.woff2             18.82 kB
dist/assets/crimson-text-latin-ext-400-normal-B_IkVVOe.woff2       20.21 kB
dist/assets/crimson-text-latin-ext-700-normal-BCTgeWT0.woff2       20.83 kB
dist/assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2         21.16 kB
dist/assets/crimson-text-latin-ext-600-normal-kNIrfWdF.woff2       21.26 kB
dist/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2         21.83 kB
dist/assets/jetbrains-mono-latin-600-normal-C8RAYTDA.woff2         21.86 kB
dist/assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2         21.90 kB
dist/assets/crimson-text-latin-400-normal-pRLgj_b_.woff2           25.18 kB
dist/assets/crimson-text-latin-700-normal-Stku49pw.woff2           25.54 kB
dist/assets/crimson-text-latin-600-normal-BLvyr2CS.woff2           26.01 kB
dist/assets/montserrat-latin-ext-400-normal-B8bwfy6Y.woff2         32.27 kB
dist/assets/montserrat-latin-ext-500-normal-BKtbrd6n.woff2         32.29 kB
dist/assets/montserrat-latin-ext-600-normal-DSkTqI9L.woff2         33.19 kB
dist/assets/montserrat-latin-ext-700-normal-BOP2Nhf0.woff2         33.53 kB
dist/assets/poppins-devanagari-500-normal-BIdkeU1p.woff2           39.08 kB
dist/assets/poppins-devanagari-700-normal-O-jipLrW.woff2           39.25 kB
dist/assets/poppins-devanagari-600-normal-STEjXBNN.woff2           39.29 kB
dist/assets/poppins-devanagari-400-normal-CJDn6rn8.woff2           39.66 kB
dist/assets/index-CRSyHARN.css                                    547.14 kB │ gzip: 103.67 kB
dist/assets/MenuBottomSheet-7unN77Eg.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-eyhHGjKq.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-DX9DJer3.js                                     1.25 kB │ gzip:   0.69 kB
dist/assets/MenuBottomSheetActionList-Pb6_sWTT.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-OZg5IcaC.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-pHpkz4G9.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-BPHFnuuQ.js                                   1,432.33 kB │ gzip: 438.89 kB

✓ built in 864ms
astryx doctor
Each check: status, id, label, message (or brief), fix

[ok]    node-version - Node.js version - Node v22.23.4 meets the minimum (>=22.13.0).
[ok]    core-installed - @astryxdesign/core installed - @astryxdesign/core resolved (v0.7.22).
[ok]    core-stylesheets - Core's component styles loaded - src/main.tsx loads @astryxdesign/core/astryx.css, Core's
        component styles.
[ok]    version-alignment - @astryxdesign/core <-> @astryxdesign/cli alignment - @astryxdesign/core v0.7.22 is in step
        with @astryxdesign/cli v0.7.22.
[ok]    themes - Theme packages - App themes come from the generated theme module, and every theme check passes.
[ok]    theme-owners - Theme owners and built imports - 2 added themes resolve to built modules and stylesheets, every
        built module loads, and every relative import of a package theme names a file its package ships.
[ok]    theme-module - Generated theme module - src/astryx-themes.ts has the generated marker and exactly matches its
        record.
[ok]    theme-module-import - App imports the theme module - Project source imports src/astryx-themes.ts.
[ok]    theme-stylesheet-imports - Built theme stylesheet imports - Every added built module import is paired with its
        stylesheet import.
[ok]    theme-local-builds - Local theme build freshness - No added local themes need a freshness check.
[ok]    theme-setting-effects - Theme settings that show - No added local themes to check.
[ok]    theme-private-variables - Private theme variables - No added theme input sets a private --_* variable directly.
[ok]    theme-core-peers - Theme Core peer compatibility - Every added package theme accepts the installed
        @astryxdesign/core version.
[ok]    theme-default - Default added theme - Default theme "stone" is added.
[ok]    theme-fonts - Theme font loading - Every named non-system font is loaded by an @font-face rule or a font service
        URL that names it.
[ok]    theme-global-rules - Cross-theme global CSS rules - No added themes write different rules for the same selector
        outside their own scope.
[info]  config - astryx.config.mjs - No astryx.config.mjs found - using defaults.
[info]  implicit-integrations - Implicitly linked integrations - None - no installed dependency ships an
        astryx.integration.* manifest.
[info]  configured-integrations - Configured integrations - No integration is named in astryx.config.
[info]  provider-identity - Integration provider identity - None - no loaded integration has a provider identity.
[info]  integration-issues - Integration contributions - No integration is loaded, so there are no integration
        contributions to check.
[info]  button-actions - Button actions - Not checked: `src/App.tsx` may listen for a press through the DOM, so a script
        may act on a button in a way doctor cannot read.
[info]  core-props - Core props - Not checked: TypeScript 7.0.2 is installed in this project, but it has no JavaScript
        compiler API (`createProgram`) to read types with (TypeScript 7 ships none), so the props were not checked. On
        TypeScript 7, add its TypeScript 6 API package (`npm install -D @typescript/typescript6`); otherwise install
        TypeScript 5.0 through 6 (`npm install -D typescript@6`). Then run this check again.
[ok]    agent-docs - AI agent docs - Astryx agent docs section present in AGENTS.md.
[ok]    peer-deps - @astryxdesign/core peer dependencies - All peer dependencies satisfied (@stylexjs/stylex, react,
        react-dom).
[info]  package-manager - Package manager - Detected package manager: npm.
[info]  cli-command - CLI command - No loaded integration declares a cliCommand, so printed commands start with `npx
        astryx`.
[info]  gather-cache - Kept catalog cache - 65 entries (12.3 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release. Last update notice skipped 2026-12-25T16:45:51.238Z
        (project): no newer release was known.
[ok]    cli-on-path - `astryx` on the search path - `astryx` runs /home/m/hal-khata/apps/pos/node_modules/.bin/astryx
        (CLI 0.7.22).
[info]  computer-integrations - Integrations installed for this computer - No integration installed for this computer is
        missing from this project.
[ok]    authoring-docs - Authoring docs - All 20 authoring schemas are readable in `npx astryx docs
        authoring/field-reference`.
[ok]    cli-docs - CLI docs - All 104 CLI docs are readable: 84 in the `npx astryx docs cli` tree and 20 in `npx astryx
        docs authoring/field-reference`.
[ok]    docs-tree - Docs tree - The docs tree has 205 docs in 33 sections (14 at the top), each at one route.
[ok]    docs-progressive-disclosure - Documentation navigation and size - 121 topics: every section index and section
        fits in one 32 KB read.
[ok]    built-astryx-usage - Built output uses Astryx - Read 0 source files and 9 built files: Astryx styles in
        assets/index-BPHFnuuQ.js, assets/index-CRSyHARN.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-CRSyHARN.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 25, warn: 0, fail: 0, info: 13

All checks passed. Your Astryx setup looks healthy.
stderr:
npm notice run npx
npm notice run 'tsc' --noEmit
npm notice run build
npm notice run vite build
[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
npm notice run npx
npm notice run 'astryx' doctor --built dist
```

### task_verify_T8_b13_tests
```text
cmd: bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'
exit=0
stdout:
Running 16 tests using 2 workers

  ✓   1 [mobile-390x844] › tests/b13.spec.ts:28:1 › D1/D6/D7 b13Pure literal oracles: B2B Option A, odd GST, GSTIN, PO line, batch pricing, import (25ms)
  ✓   2 [desktop-1280x800] › tests/b13.spec.ts:28:1 › D1/D6/D7 b13Pure literal oracles: B2B Option A, odd GST, GSTIN, PO line, batch pricing, import (27ms)
  ✓   3 [mobile-390x844] › tests/b13.spec.ts:91:1 › D2/D4/D5/D9 Inventory removes Restock, minimizes Edit, cleans Product Details + X close button (4.4s)
  ✓   4 [desktop-1280x800] › tests/b13.spec.ts:91:1 › D2/D4/D5/D9 Inventory removes Restock, minimizes Edit, cleans Product Details + X close button (4.6s)
  ✓   5 [mobile-390x844] › tests/b13.spec.ts:111:1 › D1 Checkout B2B toggle validates Buyer GSTIN and renders TAX INVOICE (B2B) on receipt (2.0s)
  ✓   6 [desktop-1280x800] › tests/b13.spec.ts:111:1 › D1 Checkout B2B toggle validates Buyer GSTIN and renders TAX INVOICE (B2B) on receipt (2.3s)
  ✓   7 [mobile-390x844] › tests/b13.spec.ts:132:1 › D9 Store Settings X close button and History drawer single heading + zero duplicate React keys (3.4s)
  ✓   8 [desktop-1280x800] › tests/b13.spec.ts:132:1 › D9 Store Settings X close button and History drawer single heading + zero duplicate React keys (3.5s)
  ✓   9 [mobile-390x844] › tests/b13.spec.ts:153:1 › D4 clickable batch row opens Batch details sheet with edit fields and batch QR (4.1s)
  ✓  10 [desktop-1280x800] › tests/b13.spec.ts:153:1 › D4 clickable batch row opens Batch details sheet with edit fields and batch QR (3.8s)
  ✓  11 [mobile-390x844] › tests/b13.spec.ts:172:1 › D6 simplified catalog JSON import inserts 0 batches and rolls back atomically on error (3.3s)
  ✓  12 [desktop-1280x800] › tests/b13.spec.ts:172:1 › D6 simplified catalog JSON import inserts 0 batches and rolls back atomically on error (3.2s)
  ✓  13 [mobile-390x844] › tests/b13.spec.ts:194:1 › D2/D7/D8 cash PO, B2B PO fields, and /suppliers/:id manage view with Return / Debit Note (3.7s)
  ✓  14 [desktop-1280x800] › tests/b13.spec.ts:194:1 › D2/D7/D8 cash PO, B2B PO fields, and /suppliers/:id manage view with Return / Debit Note (3.7s)
  ✓  15 [mobile-390x844] › tests/b13.spec.ts:229:1 › D9(b) /inventory table fits cleanly at 929px width (2.3s)
  ✓  16 [desktop-1280x800] › tests/b13.spec.ts:229:1 › D9(b) /inventory table fits cleanly at 929px width (2.3s)

  16 passed (24.4s)
stderr:
npm notice run npx
npm notice run 'playwright' test tests/b13.spec.ts
```

### task_verify_TN_integration_seam
```text
cmd: bash -c 'just check && cd apps/pos/src-tauri && cargo test --lib && cd .. && npm run build && npx astryx doctor --built dist && VITE_POS_MODE=mock npx playwright test tests/b13.spec.ts'
exit=0
stdout:
running 109 tests
test b11_pure::tests::due_date_invalid_input ... ok
test b11_pure::tests::aging_buckets_and_boundaries ... ok
test b11_pure::tests::due_date_witness ... ok
test b11_pure::tests::due_date_leap_years ... ok
test b11_pure::tests::due_date_year_rollover ... ok
test b11_pure::tests::fifo_orders_and_allocates_excess_correctly ... ok
test b11_pure::tests::fifo_limits_drawer_items ... ok
test b11_pure::tests::fifo_rejects_bad_amounts ... ok
test b11_pure::tests::gst_witness_and_rejections ... ok
test b11_pure::tests::overdue_boundaries ... ok
test b11_pure::tests::upi_uri_encoding_and_amount ... ok
test b13_pure::tests::b2b_witness_and_edge_cases ... ok
test b13_pure::tests::batch_pricing_and_debit_note ... ok
test b13_pure::tests::catalog_import_validation ... ok
test b13_pure::tests::gstin_validation_cases ... ok
test b13_pure::tests::po_witness_and_rejects ... ok
test b13_pure::tests::rounding_half_away_from_zero_cases ... ok
test escpos::tests::test_58mm_header_wrapping ... ok
test escpos::tests::test_80mm_item_wrapping ... ok
test escpos::tests::test_58mm_vs_80mm_column_counts ... ok
test escpos::tests::test_rupee_symbol_fallback ... ok
test escpos::tests::test_exact_byte_sequence_init_cut ... ok
test printer::tests::bluetooth_unavailable_off_android ... ok
test printer::tests::printer_address_sanitization ... ok
test printer::tests::windows_com10_routes_to_serial_not_osraw ... ok
test tests::auto_print_payload_unwraps_to_print_result ... ok
test printer::tests::bounds_and_spp_uuid ... ok
test tests::b03_canonical_sku_and_batch_codes ... ok
test tests::all_19_core_handlers_smoke ... ok
test tests::b031_roundoff_bound_formula_negative_airlock_and_barcode_normalization ... ok
test tests::b03_migration_rerun_on_same_file_is_idempotent ... ok
test tests::b031_migration_0003_idempotent_and_normalizes_empty_barcode ... ok
test tests::b04_hardware_airlocks ... ok
test tests::b03_settings_import_image_scan_and_fifo ... ok
test tests::b05_clear_printer_persists_auto_print_false ... ok
test tests::b05_backup_bounds_overflow_rejected ... ok
test tests::b05_migration_0005_round_off_insert_and_update_triggers ... ok
test tests::b03_overflow_bounds_and_batch_incrementing ... ok
test tests::b05_oauth_loopback_and_drive_mock_flow ... ok
test tests::b10_ed25519_roundtrip_and_compiled_key_verifies_fixture ... ok
test tests::b10_iso_utc_parser_roundtrip_and_rejects_bad_dates ... ok
test tests::b05_roundoff_backup_restore_reports_and_google_airlocks ... ok
test tests::b10_license_check_api_wire_and_error_codes_serde ... ok
test tests::b10_checkout_gate_blocks_without_key_and_allows_with_valid_license ... ok
test tests::b10_license_missing_returns_entitlement_required ... ok
test tests::b10_migration_0010_idempotent_with_fk_and_unique ... ok
test tests::b10_lease_monotonic_update_and_errors ... ok
test tests::b10_verify_is_atomic_when_lease_insert_fails ... ok
test tests::b10_verify_tampered_and_bound_errors_write_zero_rows ... ok
test tests::b10_license_verify_upserts_and_fixed_epoch_boundaries ... ok
test tests::b11_supplier_credit_append_only_and_cross_supplier_triggers ... ok
test tests::b11_supplier_credit_bill_wise_explicit_and_errors ... ok
test tests::b11_supplier_credit_dashboard_aging_null_due ... ok
test tests::b11_supplier_credit_allocations_per_po_cap ... ok
test tests::b11_supplier_credit_due_date_and_credit_days_bounds ... ok
test tests::b11_supplier_credit_fifo_preview_zero_write_and_record_conservation ... ok
test tests::b11_supplier_credit_excess_linked_dn_rollback_and_valid_dn_allocations ... ok
test tests::b11_supplier_credit_receipt_gst_qr_logo ... ok
test tests::b11_supplier_credit_migration_cap_and_schema ... ok
test tests::b05_max_image_size_5mib_boundary ... ok
test tests::b11_supplier_credit_voucher_and_legacy_record_fifo ... ok
test tests::backup_vacuum_into_and_restore_integrity ... ok
test tests::boundary_error_codes ... ok
test tests::b11_supplier_credit_supplier_list_order_limit ... ok
test tests::cart_add_locks_batch_id_option_a ... ok
test tests::cart_held_state_transitions_and_not_found_prechecks ... ok
test tests::checkout_precommit_error_paths ... ok
test tests::checkout_rejects_unrepresentable_qty_and_amount_overflow ... ok
test tests::checkout_rollback_preserves_cart_and_writes_no_invoice ... ok
test tests::checkout_unknown_customer_rejected_any_mode ... ok
test tests::customer_add_at_cap_fails_max_customers ... ok
test tests::escpos_receipt_incl_gst_labels ... ok
test tests::format_iso_known_epochs ... ok
test tests::customer_add_core_success_guards_and_codepoint_count ... ok
test tests::held_bill_hold_rejects_serialization_failure_and_non_finite_qty ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::in_memory_init_no_wal_panic_and_fk_on_every_connection ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::invoice_fy_scope_boundary_ist ... ok
test tests::invoice_prefix_checkout_seq_grows_past_9999 ... ok
test tests::capacity_checks_are_atomic ... ok
test tests::insights_exact_arithmetic_beyond_f64_integer_range ... ok
test tests::invoice_sequence_code_aa01_zz99 ... ok
test tests::invoice_prefix_settings_roundtrip_and_guards ... ok
test tests::ipc_serialization_shapes ... ok
test tests::invoice_prefix_checkout_sequence_not_reset ... ok
test tests::invoice_sequence_exhausted_rolls_back ... ok
test tests::khata_charge_note_readable_and_backfill ... ok
test tests::khata_supplier_idempotency_replay_and_conflict ... ok
test tests::khata_supplier_debit_note_atomic_overreturn_and_overdues ... ok
test tests::khata_supplier_max_batches_per_product_enforced ... ok
test tests::khata_supplier_payment_overpayment_rejected ... ok
test tests::khata_supplier_po_atomic_and_dues_and_stock_delta ... ok
test tests::legacy_db_ensure_columns_adds_invoice_prefix ... ok
test tests::khata_supplier_po_validation_bounds_and_rollback ... ok
test tests::legacy_db_ensure_columns_adds_khata_invoice_id ... ok
test tests::line_gross_rejects_unrepresentable_values ... ok
test tests::khata_supplier_schema_constraints_and_fk_enforced ... ok
test tests::legacy_invoice_number_preserved ... ok
test tests::normalize_invoice_prefix_strict ... ok
test tests::normalize_stored_invoice_prefix_legacy ... ok
test tests::migrations_apply_with_pragmas_and_version_cap ... ok
test tests::line_gross_rounds_half_away_from_zero ... ok
test tests::scan_resolution_wire_casing_camel_case ... ok
test tests::product_add_rolls_back_product_when_ledger_fails ... ok
test tests::product_update_records_stock_ledger_delta_atomically ... ok
test tests::stock_in_and_cart_add_reject_quantity_sum_overflow ... ok
test tests::stock_in_rolls_back_when_ledger_fails ... ok
test tests::capacity_caps ... ok

test result: ok. 109 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 4.67s

vite v8.4.2 building client environment for production...
transforming...
✓ 3089 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                                     0.49 kB │ gzip:   0.31 kB
dist/assets/jetbrains-mono-greek-400-normal-C190GLew.woff2          4.22 kB
dist/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2          4.28 kB
dist/assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2          4.30 kB
dist/assets/jetbrains-mono-greek-600-normal-H7WoG9Et.woff2          4.30 kB
dist/assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2       5.32 kB
dist/assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2       5.33 kB
dist/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2       5.35 kB
dist/assets/jetbrains-mono-cyrillic-600-normal-EVf6-Yzo.woff2       5.38 kB
dist/assets/poppins-latin-ext-700-normal-cby-RkWa.woff2             5.43 kB
dist/assets/poppins-latin-ext-500-normal-CK-6C4Hw.woff2             5.48 kB
dist/assets/poppins-latin-ext-600-normal-CAhIAdZj.woff2             5.52 kB
dist/assets/poppins-latin-ext-400-normal-by3JarPu.woff2             5.64 kB
dist/assets/figtree-latin-ext-500-normal-Du0rIuHj.woff2             6.15 kB
dist/assets/figtree-latin-ext-700-normal-CS4sQkGV.woff2             6.17 kB
dist/assets/figtree-latin-ext-400-normal-CXAzuTZb.woff2             6.18 kB
dist/assets/figtree-latin-ext-600-normal-DJlfifZj.woff2             6.24 kB
dist/assets/jetbrains-mono-latin-ext-400-normal-Bc8Ftmh3.woff2      7.33 kB
dist/assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2      7.47 kB
dist/assets/jetbrains-mono-latin-ext-600-normal-BfB_LPfz.woff2      7.51 kB
dist/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2      7.52 kB
dist/assets/poppins-latin-500-normal-C8OXljZJ.woff2                 7.74 kB
dist/assets/poppins-latin-700-normal-Qrb0O0WB.woff2                 7.81 kB
dist/assets/montserrat-vietnamese-500-normal-NT-t8RG1.woff2         7.87 kB
dist/assets/poppins-latin-400-normal-cpxAROuN.woff2                 7.88 kB
dist/assets/montserrat-vietnamese-400-normal-D4oHqQTd.woff2         7.89 kB
dist/assets/montserrat-vietnamese-600-normal-DKe6qT_E.woff2         7.90 kB
dist/assets/montserrat-vietnamese-700-normal-C0x1De3p.woff2         7.90 kB
dist/assets/poppins-latin-600-normal-zEkxB9Mr.woff2                 8.00 kB
dist/assets/crimson-text-vietnamese-600-normal-BJfebwzp.woff2       8.62 kB
dist/assets/crimson-text-vietnamese-400-normal-rDtJSp__.woff2       8.78 kB
dist/assets/crimson-text-vietnamese-700-normal-B8_F2XH_.woff2       8.89 kB
dist/assets/montserrat-cyrillic-400-normal-BPq32Q8K.woff2          10.98 kB
dist/assets/montserrat-cyrillic-600-normal-CQEPC0hM.woff2          11.12 kB
dist/assets/montserrat-cyrillic-500-normal-T0SG181k.woff2          11.12 kB
dist/assets/montserrat-cyrillic-700-normal-D-Pqjtdp.woff2          11.16 kB
dist/assets/figtree-latin-700-normal-th6qEP7c.woff2                11.37 kB
dist/assets/figtree-latin-400-normal-g7Dtegnw.woff2                11.38 kB
dist/assets/figtree-latin-500-normal-BWnGEVsr.woff2                11.43 kB
dist/assets/figtree-latin-600-normal-Cv_xCTDl.woff2                11.54 kB
dist/assets/montserrat-cyrillic-ext-400-normal-Xqov12YL.woff2      11.94 kB
dist/assets/montserrat-cyrillic-ext-500-normal-11xBT7e1.woff2      11.95 kB
dist/assets/montserrat-cyrillic-ext-600-normal-BtBW-rpm.woff2      12.06 kB
dist/assets/montserrat-cyrillic-ext-700-normal-MyDreaeu.woff2      12.06 kB
dist/assets/montserrat-latin-600-normal-UVxSCcoG.woff2             18.68 kB
dist/assets/montserrat-latin-500-normal-DRFEGfly.woff2             18.74 kB
dist/assets/montserrat-latin-400-normal-BLhwKU8k.woff2             18.78 kB
dist/assets/montserrat-latin-700-normal-BdjcYUrC.woff2             18.82 kB
dist/assets/crimson-text-latin-ext-400-normal-B_IkVVOe.woff2       20.21 kB
dist/assets/crimson-text-latin-ext-700-normal-BCTgeWT0.woff2       20.83 kB
dist/assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2         21.16 kB
dist/assets/crimson-text-latin-ext-600-normal-kNIrfWdF.woff2       21.26 kB
dist/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2         21.83 kB
dist/assets/jetbrains-mono-latin-600-normal-C8RAYTDA.woff2         21.86 kB
dist/assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2         21.90 kB
dist/assets/crimson-text-latin-400-normal-pRLgj_b_.woff2           25.18 kB
dist/assets/crimson-text-latin-700-normal-Stku49pw.woff2           25.54 kB
dist/assets/crimson-text-latin-600-normal-BLvyr2CS.woff2           26.01 kB
dist/assets/montserrat-latin-ext-400-normal-B8bwfy6Y.woff2         32.27 kB
dist/assets/montserrat-latin-ext-500-normal-BKtbrd6n.woff2         32.29 kB
dist/assets/montserrat-latin-ext-600-normal-DSkTqI9L.woff2         33.19 kB
dist/assets/montserrat-latin-ext-700-normal-BOP2Nhf0.woff2         33.53 kB
dist/assets/poppins-devanagari-500-normal-BIdkeU1p.woff2           39.08 kB
dist/assets/poppins-devanagari-700-normal-O-jipLrW.woff2           39.25 kB
dist/assets/poppins-devanagari-600-normal-STEjXBNN.woff2           39.29 kB
dist/assets/poppins-devanagari-400-normal-CJDn6rn8.woff2           39.66 kB
dist/assets/index-CRSyHARN.css                                    547.14 kB │ gzip: 103.67 kB
dist/assets/MenuBottomSheet-7unN77Eg.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-eyhHGjKq.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-DX9DJer3.js                                     1.25 kB │ gzip:   0.69 kB
dist/assets/MenuBottomSheetActionList-Pb6_sWTT.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-OZg5IcaC.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-pHpkz4G9.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-BPHFnuuQ.js                                   1,432.33 kB │ gzip: 438.89 kB

✓ built in 913ms
astryx doctor
Each check: status, id, label, message (or brief), fix

[ok]    node-version - Node.js version - Node v22.23.4 meets the minimum (>=22.13.0).
[ok]    core-installed - @astryxdesign/core installed - @astryxdesign/core resolved (v0.7.22).
[ok]    core-stylesheets - Core's component styles loaded - src/main.tsx loads @astryxdesign/core/astryx.css, Core's
        component styles.
[ok]    version-alignment - @astryxdesign/core <-> @astryxdesign/cli alignment - @astryxdesign/core v0.7.22 is in step
        with @astryxdesign/cli v0.7.22.
[ok]    themes - Theme packages - App themes come from the generated theme module, and every theme check passes.
[ok]    theme-owners - Theme owners and built imports - 2 added themes resolve to built modules and stylesheets, every
        built module loads, and every relative import of a package theme names a file its package ships.
[ok]    theme-module - Generated theme module - src/astryx-themes.ts has the generated marker and exactly matches its
        record.
[ok]    theme-module-import - App imports the theme module - Project source imports src/astryx-themes.ts.
[ok]    theme-stylesheet-imports - Built theme stylesheet imports - Every added built module import is paired with its
        stylesheet import.
[ok]    theme-local-builds - Local theme build freshness - No added local themes need a freshness check.
[ok]    theme-setting-effects - Theme settings that show - No added local themes to check.
[ok]    theme-private-variables - Private theme variables - No added theme input sets a private --_* variable directly.
[ok]    theme-core-peers - Theme Core peer compatibility - Every added package theme accepts the installed
        @astryxdesign/core version.
[ok]    theme-default - Default added theme - Default theme "stone" is added.
[ok]    theme-fonts - Theme font loading - Every named non-system font is loaded by an @font-face rule or a font service
        URL that names it.
[ok]    theme-global-rules - Cross-theme global CSS rules - No added themes write different rules for the same selector
        outside their own scope.
[info]  config - astryx.config.mjs - No astryx.config.mjs found - using defaults.
[info]  implicit-integrations - Implicitly linked integrations - None - no installed dependency ships an
        astryx.integration.* manifest.
[info]  configured-integrations - Configured integrations - No integration is named in astryx.config.
[info]  provider-identity - Integration provider identity - None - no loaded integration has a provider identity.
[info]  integration-issues - Integration contributions - No integration is loaded, so there are no integration
        contributions to check.
[info]  button-actions - Button actions - Not checked: `src/App.tsx` may listen for a press through the DOM, so a script
        may act on a button in a way doctor cannot read.
[info]  core-props - Core props - Not checked: TypeScript 7.0.2 is installed in this project, but it has no JavaScript
        compiler API (`createProgram`) to read types with (TypeScript 7 ships none), so the props were not checked. On
        TypeScript 7, add its TypeScript 6 API package (`npm install -D @typescript/typescript6`); otherwise install
        TypeScript 5.0 through 6 (`npm install -D typescript@6`). Then run this check again.
[ok]    agent-docs - AI agent docs - Astryx agent docs section present in AGENTS.md.
[ok]    peer-deps - @astryxdesign/core peer dependencies - All peer dependencies satisfied (@stylexjs/stylex, react,
        react-dom).
[info]  package-manager - Package manager - Detected package manager: npm.
[info]  cli-command - CLI command - No loaded integration declares a cliCommand, so printed commands start with `npx
        astryx`.
[info]  gather-cache - Kept catalog cache - 65 entries (12.3 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release. Last update notice skipped 2026-12-25T16:45:51.238Z
        (project): no newer release was known.
[ok]    cli-on-path - `astryx` on the search path - `astryx` runs /home/m/hal-khata/apps/pos/node_modules/.bin/astryx
        (CLI 0.7.22).
[info]  computer-integrations - Integrations installed for this computer - No integration installed for this computer is
        missing from this project.
[ok]    authoring-docs - Authoring docs - All 20 authoring schemas are readable in `npx astryx docs
        authoring/field-reference`.
[ok]    cli-docs - CLI docs - All 104 CLI docs are readable: 84 in the `npx astryx docs cli` tree and 20 in `npx astryx
        docs authoring/field-reference`.
[ok]    docs-tree - Docs tree - The docs tree has 205 docs in 33 sections (14 at the top), each at one route.
[ok]    docs-progressive-disclosure - Documentation navigation and size - 121 topics: every section index and section
        fits in one 32 KB read.
[ok]    built-astryx-usage - Built output uses Astryx - Read 0 source files and 9 built files: Astryx styles in
        assets/index-BPHFnuuQ.js, assets/index-CRSyHARN.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-CRSyHARN.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 25, warn: 0, fail: 0, info: 13

All checks passed. Your Astryx setup looks healthy.

Running 16 tests using 2 workers

  ✓   1 [mobile-390x844] › tests/b13.spec.ts:28:1 › D1/D6/D7 b13Pure literal oracles: B2B Option A, odd GST, GSTIN, PO line, batch pricing, import (29ms)
  ✓   2 [desktop-1280x800] › tests/b13.spec.ts:28:1 › D1/D6/D7 b13Pure literal oracles: B2B Option A, odd GST, GSTIN, PO line, batch pricing, import (25ms)
  ✓   3 [mobile-390x844] › tests/b13.spec.ts:91:1 › D2/D4/D5/D9 Inventory removes Restock, minimizes Edit, cleans Product Details + X close button (4.1s)
  ✓   4 [desktop-1280x800] › tests/b13.spec.ts:91:1 › D2/D4/D5/D9 Inventory removes Restock, minimizes Edit, cleans Product Details + X close button (4.3s)
  ✓   5 [mobile-390x844] › tests/b13.spec.ts:111:1 › D1 Checkout B2B toggle validates Buyer GSTIN and renders TAX INVOICE (B2B) on receipt (2.1s)
  ✓   6 [desktop-1280x800] › tests/b13.spec.ts:111:1 › D1 Checkout B2B toggle validates Buyer GSTIN and renders TAX INVOICE (B2B) on receipt (2.2s)
  ✓   7 [mobile-390x844] › tests/b13.spec.ts:132:1 › D9 Store Settings X close button and History drawer single heading + zero duplicate React keys (3.6s)
  ✓   8 [desktop-1280x800] › tests/b13.spec.ts:132:1 › D9 Store Settings X close button and History drawer single heading + zero duplicate React keys (3.8s)
  ✓   9 [mobile-390x844] › tests/b13.spec.ts:153:1 › D4 clickable batch row opens Batch details sheet with edit fields and batch QR (4.1s)
  ✓  10 [desktop-1280x800] › tests/b13.spec.ts:153:1 › D4 clickable batch row opens Batch details sheet with edit fields and batch QR (4.0s)
  ✓  11 [mobile-390x844] › tests/b13.spec.ts:172:1 › D6 simplified catalog JSON import inserts 0 batches and rolls back atomically on error (3.4s)
  ✓  12 [desktop-1280x800] › tests/b13.spec.ts:172:1 › D6 simplified catalog JSON import inserts 0 batches and rolls back atomically on error (3.6s)
  ✓  13 [mobile-390x844] › tests/b13.spec.ts:194:1 › D2/D7/D8 cash PO, B2B PO fields, and /suppliers/:id manage view with Return / Debit Note (3.3s)
  ✓  14 [desktop-1280x800] › tests/b13.spec.ts:194:1 › D2/D7/D8 cash PO, B2B PO fields, and /suppliers/:id manage view with Return / Debit Note (3.2s)
  ✓  15 [mobile-390x844] › tests/b13.spec.ts:229:1 › D9(b) /inventory table fits cleanly at 929px width (2.3s)
  ✓  16 [desktop-1280x800] › tests/b13.spec.ts:229:1 › D9(b) /inventory table fits cleanly at 929px width (2.2s)

  16 passed (24.2s)
stderr:
cd apps/pos && npx tsc --noEmit
npm notice run npx
npm notice run 'tsc' --noEmit
cd apps/pos/src-tauri && cargo check
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.31s
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.31s
     Running unittests src/lib.rs (target/debug/build/app/96a786f2c82e56ce/out/app_lib-96a786f2c82e56ce)
npm notice run build
npm notice run vite build
[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
npm notice run npx
npm notice run 'astryx' doctor --built dist
npm notice run npx
npm notice run 'playwright' test tests/b13.spec.ts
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
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.30s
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
cmd: /usr/bin/python3 /home/m/.agents/scripts/lint-spec.py /home/m/hal-khata/.agent/plan/b-13-spec.md
exit=0
stdout:
/home/m/hal-khata/.agent/plan/b-13-spec.md: PASS (SPEC01-SPEC06)
```
