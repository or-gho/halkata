# Audit Packet: b-09
Generated: deterministic build-audit-packet.py

## VCS Status
VCS: jj

### status --short
```text
Working copy changes:
M .agent/plan/INDEX.md
A .agent/plan/b-08-audit-packet.md
A .agent/plan/b-08-audit.md
A .agent/plan/b-08-goldfish.md
A .agent/plan/b-08-scout.md
A .agent/plan/b-08-spec.md
A .agent/plan/b-09-architect-verify.md
A .agent/plan/b-09-audit-packet.md
A .agent/plan/b-09-audit.md
A .agent/plan/b-09-goldfish.md
A .agent/plan/b-09-scout.md
A .agent/plan/b-09-spec.md
A .agent/roles/google-ai-search.md
A .agent/skill/billing-numbering-verify/SKILL.md
M .agent/skill/customer-settings-verify/SKILL.md
A .codegraph/.gitignore
M AGENTS.md
M apps/pos/src/App.tsx
M apps/pos/src/main.tsx
M apps/pos/src/services/posApi.ts
A apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql
M apps/pos/src-tauri/src/escpos.rs
M apps/pos/src-tauri/src/lib.rs
M apps/pos/tests/b03.spec.ts
M apps/pos/tests/b031.spec.ts
M apps/pos/tests/b04.spec.ts
M apps/pos/tests/b05.spec.ts
M apps/pos/tests/b07.spec.ts
A apps/pos/tests/b08.spec.ts
A apps/pos/tests/b09.spec.ts
M apps/pos/tests/pos.spec.ts
Working copy  (@) : nmntukvl 6f8b3788 (no description set)
Parent commit (@-): knvzszrw b0a2648e feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
```

### diff --stat
```text
.agent/plan/INDEX.md                               |    2 +
.agent/plan/b-08-audit-packet.md                   | 5174 ++++++++++++
.agent/plan/b-08-audit.md                          |   19 +
.agent/plan/b-08-goldfish.md                       |   15 +
.agent/plan/b-08-scout.md                          |   43 +
.agent/plan/b-08-spec.md                           |  210 +
.agent/plan/b-09-architect-verify.md               |   49 +
.agent/plan/b-09-audit-packet.md                   | 9285 ++++++++++++++++++++++
.agent/plan/b-09-audit.md                          |   21 +
.agent/plan/b-09-goldfish.md                       |   16 +
.agent/plan/b-09-scout.md                          |   49 +
.agent/plan/b-09-spec.md                           |  259 +
.agent/roles/google-ai-search.md                   |  109 +
.agent/skill/billing-numbering-verify/SKILL.md     |   31 +
.agent/skill/customer-settings-verify/SKILL.md     |    2 +
.codegraph/.gitignore                              |    5 +
AGENTS.md                                          |   60 +-
apps/pos/src/App.tsx                               |  156 +-
apps/pos/src/main.tsx                              |   29 +-
apps/pos/src/services/posApi.ts                    |  119 +-
...-tauri/migrations/0008_b09_invoice_fy_khata.sql |   11 +
apps/pos/src-tauri/src/escpos.rs                   |    4 +-
apps/pos/src-tauri/src/lib.rs                      |  469 +-
apps/pos/tests/b03.spec.ts                         |    9 +-
apps/pos/tests/b031.spec.ts                        |   20 +-
apps/pos/tests/b04.spec.ts                         |    4 +
apps/pos/tests/b05.spec.ts                         |   20 +-
apps/pos/tests/b07.spec.ts                         |   22 +-
apps/pos/tests/b08.spec.ts                         |  213 +
apps/pos/tests/b09.spec.ts                         |  220 +
apps/pos/tests/pos.spec.ts                         |    2 +-
31 files changed, 16474 insertions(+), 173 deletions(-)
```

### recent log
```text
nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:44:19 6f8b3788
(no description set)
knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
lwwnwnnu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:53:32 0d5edea7
feat(b-07): custom SVG icons, Y2K/Stone theme toggle & frontend UX fixes
xsztytqu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:24:47 21a1c6de
plan(b-07): Goldfish Round 2 PASS, mark spec READY
```

### diff
``````text
Modified regular file .agent/plan/INDEX.md:
        1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | SPEC | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Scout + architect paste-back verified (.agent/plan/b-09-architect-verify.md); user decisions locked (#3 paise, #7 5-char alnum prefix+legacy normalize, #6 backfill+join); verify_triage triggered (.agent/skill/billing-numbering-verify); Goldfish R1 PASS (blocking: 0, direct agy); human approve received; @mimansa §5 factored (T1-T5+TN; T2/T3 parallel-disjoint, T4 after T3, T5 after all), lint-spec PASS, T1 baseline build+doctor 25/0/0; Step 6 per-task pairing = billing-numbering-verify + pos-ui-astryx (T4) |
        2: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   1    3: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
   2    4: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
   3    5: | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
    ...
Added regular file .agent/plan/b-08-audit-packet.md:
        1: # Audit Packet: b-08
        2: Generated: deterministic build-audit-packet.py
        3: 
        4: ## VCS Status
        5: VCS: jj
        6: 
        7: ### status --short
        8: ```text
        9: Working copy changes:
       10: M .agent/plan/INDEX.md
       11: A .agent/plan/b-08-audit-packet.md
       12: A .agent/plan/b-08-audit.md
       13: A .agent/plan/b-08-goldfish.md
       14: A .agent/plan/b-08-scout.md
       15: A .agent/plan/b-08-spec.md
       16: A .agent/plan/b-09-scout.md
       17: A .agent/roles/google-ai-search.md
       18: M AGENTS.md
       19: M apps/pos/src/App.tsx
       20: M apps/pos/src/main.tsx
       21: M apps/pos/tests/b03.spec.ts
       22: M apps/pos/tests/b04.spec.ts
       23: M apps/pos/tests/b05.spec.ts
       24: M apps/pos/tests/b07.spec.ts
       25: A apps/pos/tests/b08.spec.ts
       26: Working copy  (@) : nmntukvl 3fff00be (no description set)
       27: Parent commit (@-): knvzszrw b0a2648e feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
       28: ```
       29: 
       30: ### diff --stat
       31: ```text
       32: .agent/plan/INDEX.md             |    1 +
       33: .agent/plan/b-08-audit-packet.md | 4383 ++++++++++++++++++++++++++++++++++++++++
       34: .agent/plan/b-08-audit.md        |   19 +
       35: .agent/plan/b-08-goldfish.md     |   15 +
       36: .agent/plan/b-08-scout.md        |   43 +
       37: .agent/plan/b-08-spec.md         |  210 +
       38: .agent/plan/b-09-scout.md        |   49 +
       39: .agent/roles/google-ai-search.md |  109 +
       40: AGENTS.md                        |   60 +-
       41: apps/pos/src/App.tsx             |  127 +-
       42: apps/pos/src/main.tsx            |   29 +-
       43: apps/pos/tests/b03.spec.ts       |    2 +
       44: apps/pos/tests/b04.spec.ts       |    4 +
       45: apps/pos/tests/b05.spec.ts       |    4 +
       46: apps/pos/tests/b07.spec.ts       |    6 +
       47: apps/pos/tests/b08.spec.ts       |  213 +
       48: 16 files changed, 5223 insertions(+), 51 deletions(-)
       49: ```
       50: 
       51: ### recent log
       52: ```text
       53: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 08:57:10 3fff00be
       54: (no description set)
       55: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
       56: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
       57: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
       58: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
       59: lwwnwnnu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:53:32 0d5edea7
       60: feat(b-07): custom SVG icons, Y2K/Stone theme toggle & frontend UX fixes
       61: xsztytqu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:24:47 21a1c6de
       62: plan(b-07): Goldfish Round 2 PASS, mark spec READY
       63: ```
       64: 
       65: ### diff
       66: `````text
       67: Modified regular file .agent/plan/INDEX.md:
       68:         1: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
       69:    1    2: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
       70:    2    3: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
       71:    3    4: | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
       72:     ...
       73: Added regular file .agent/plan/b-08-audit-packet.md:
       74:         1: # Audit Packet: b-08
       75:         2: Generated: deterministic build-audit-packet.py
       76:         3: 
       77:         4: ## VCS Status
       78:         5: VCS: jj
       79:         6: 
       80:         7: ### status --short
       81:         8: ```text
       82:         9: Working copy changes:
       83:        10: M .agent/plan/INDEX.md
       84:        11: A .agent/plan/b-08-goldfish.md
       85:        12: A .agent/plan/b-08-scout.md
       86:        13: A .agent/plan/b-08-spec.md
       87:        14: A .agent/roles/google-ai-search.md
       88:        15: M AGENTS.md
       89:        16: M apps/pos/src/App.tsx
       90:        17: M apps/pos/src/main.tsx
       91:        18: M apps/pos/tests/b07.spec.ts
       92:        19: A apps/pos/tests/b08.spec.ts
       93:        20: Working copy  (@) : nmntukvl 2c8add65 (no description set)
       94:        21: Parent commit (@-): knvzszrw b0a2648e feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
       95:        22: ```
       96:        23: 
       97:        24: ### diff --stat
       98:        25: ```text
       99:        26: .agent/plan/INDEX.md             |   1 +
      100:        27: .agent/plan/b-08-goldfish.md     |  15 ++
      101:        28: .agent/plan/b-08-scout.md        |  43 ++++++++
      102:        29: .agent/plan/b-08-spec.md         | 209 +++++++++++++++++++++++++++++++++++++++++
      103:        30: .agent/roles/google-ai-search.md | 109 +++++++++++++++++++++
      104:        31: AGENTS.md                        |  60 ++++++++++-
      105:        32: apps/pos/src/App.tsx             | 127 ++++++++++++++----------
      106:        33: apps/pos/src/main.tsx            |  29 ++++-
      107:        34: apps/pos/tests/b07.spec.ts       |   6 +
      108:        35: apps/pos/tests/b08.spec.ts       | 203 +++++++++++++++++++++++++++++++++++++++
      109:        36: 10 files changed, 751 insertions(+), 51 deletions(-)
      110:        37: ```
      111:        38: 
      112:        39: ### recent log
      113:        40: ```text
      114:        41: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 08:17:45 2c8add65
      115:        42: (no description set)
      116:        43: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
      117:        44: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
      118:        45: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
      119:        46: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
      120:        47: lwwnwnnu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:53:32 0d5edea7
      121:        48: feat(b-07): custom SVG icons, Y2K/Stone theme toggle & frontend UX fixes
      122:        49: xsztytqu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:24:47 21a1c6de
      123:        50: plan(b-07): Goldfish Round 2 PASS, mark spec READY
      124:        51: ```
      125:        52: 
      126:        53: ### diff
      127:        54: ````text
      128:        55: Modified regular file .agent/plan/INDEX.md:
      129:        56:         1: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | SPEC | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Scout done (.agent/plan/b-08-scout.md); §§1-4 drafted; verify_triage exempt (pos-ui-astryx reused); Goldfish R2 PASS (blocking: 0, direct agy toolcall); human approve received; @mimansa §5 factored (T1-T6+TN, App.tsx slices sequential), lint-spec PASS, T1 baseline build+doctor 25/0/0; Step 6 verify pairing = pos-ui-astryx per task (§5 verify column) |
      130:        57:    1    2: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
      131:        58:    2    3: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
      132:        59:    3    4: | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
      133:        60:     ...
      134:        61: Added regular file .agent/plan/b-08-goldfish.md:
      135:        62:         1: # Goldfish Audit: b-08
      136:        63:         2: Verdict: PASS
      137:        64:         3: Static Linter: NOT CONFIGURED
      138:        65:         4: Round: 2
      139:        66:         5: 
      140:        67:         6: ## Blocking Defects (Must Fix Before Worker)
      141:        68:         7: - None
      142:        69:         8: 
      143:        70:         9: ## Non-Blocking Notes
      144:        71:        10: - N1 [Section 3.2]: `interface ThemeContextValue = {` has an extraneous `=` in TypeScript syntax; write `interface ThemeContextValue {` or `type ThemeContextValue = {` when locking T1.
      145:        72:        11: 
      146:        73:        12: ## Seam & Proof Readiness
      147:        74:        13: - Locked Interfaces Verified Against Scout: YES
      148:        75:        14: - Counterexamples & Failure Absences Complete: YES
      149:        76:        15: - Isolated Write Paths & Seam Reassembly Sound: YES
      150:        77: Added regular file .agent/plan/b-08-scout.md:
      151:        78:         1: # B-08 Scout Digest — Pure UI & Layout Fixes (Stage-0, explore, read-only)
      152:        79:         2: Repo: /home/m/hal-khata | Prior b-07b DONE (`.agent/plan/INDEX.md`)
      153:        80:         3: 
      154:        81:         4: **App structure:** `apps/pos/src/App.tsx` ≈1980 lines (single file). Components: `App` 269–473, `Receipt` 486–573, `StoreSettingsSheet` 575–723, `BillScreen` 725–1019, `CheckoutSheet` 1021–1215, `InventoryScreen` 1223–1521, `CustomersScreen` 1580–1739, `HistoryScreen` 1757–1821, `AccountDrawer` 1823–1980. Types: `services/posApi.ts`. Themes: `astryx-themes.ts` (stone/y2k). Entry: `main.tsx` (persists theme in `localStorage['hk-theme']`). No CSS files; inline styles + Astryx tokens. Tests: `tests/*.spec.ts`. Skill: `.agent/skill/pos-ui-astryx/SKILL.md`.
      155:        82:         5: 
      156:        83:         6: ## #1 AccountDrawer — `App.tsx` 1823–1980
      157:        84:         7: Collapsibles ALL `defaultIsOpen`: Google Drive Sync 1865, Offline Backup 1913, Insights 1937, Store Settings 1945, CA Reports 1961. No single-open gating. Drive status badge exists inside collapsible 1871–1874 ("Not connected" warning) but not in header. Raw Client ID `TextInput` at 1878 (shows `clientId`, needs hide/dedupe).
      158:        85:         8: - Change: all 5 open-by-default → collapsed-by-default + only-one-open; add header Drive badge; hide/dedupe Client ID.
      159:        86:         9: - Tests: `b07.spec.ts` 346–361 "D16 account drawer: 5 collapsible sections…" (expects sections visible; update for collapsed default).
      160:        87:        10: - Risk: edits `AccountDrawer` only (frontend); shares `App.tsx` file with others but disjoint logic.
      161:        88:        11: 
      162:        89:        12: ## #2 Checkout Customer Picker — `App.tsx` 1021–1215 (`CheckoutSheet`)
      163:        90:        13: Combobox `Selector` 1172–1179 (live filter via `customerQuery` 1170 — already present). `"+ Add new customer"` Button 1184 sits after duplicate selected-customer `Text` 1180–1182 (Selector label already shows `name — balance`).
      164:        91:        14: - Change: move `"+ Add new customer"` above the customer Selector; remove duplicate selected-customer `Text` 1180–1182; keep inline combobox + live filtering.
      165:        92:        15: - Tests: `b07.spec.ts` 290–312 "D13 checkout combobox search…"; `pos.spec.ts` 32–51 khata checkout uses combobox.
      166:        93:        16: - Risk: `CheckoutSheet` shared with #5 → NOT disjoint; sequence #2 before #5 or treat as shared seam.
      167:        94:        17: 
      168:        95:        18: ## #5 58mm Thermal Receipt — `App.tsx` 486–573 (`Receipt`)
      169:        96:        19: Badge always `"Paid"` variant=success at 540. Payment line shows raw `invoice.paymentMode` at 554 (would print `"credit_khata"`). No customer name shown.
      170:        97:        20: - **SEAM CHECK `customerName`: ABSENT from DTO** (`Invoice` `posApi.ts` 189–193 has only `customerId?: string`; MockPosApi builds Invoice 1255–1259 with `customerId` only; name helper exists only in `HistoryScreen` 1769). **But addable frontend-only**: `CheckoutSheet` has `customers` prop 1022 + `selectedCustomer` 1051–1053; `HistoryScreen` has `customers` 1758 + `invoice.customerId` lookup → pass name into `Receipt`. NO PosApi/Rust/schema change → **NOT deferred to b-09**.
      171:        98:        21: - Change: badge `"Paid"` always → `"On Khata"` badge when `credit_khata`; format `credit_khata`→`"Credit-Khata"`; show customer name.
      172:        99:        22: - Tests: `pos.spec.ts` 15–21 receipt CGST/SGST; `b05.spec.ts` 127–140; `b07.spec.ts` 332–344 D15 history receipt.
      173:       100:        23: - Risk: shares `CheckoutSheet`+`Receipt` with #2 → sequence.
      174:       101:        24: 
      175:       102:        25: ## #8 Decouple Theme (Stone/Y2K) from Color Mode (Light/Dark) — `main.tsx` 18–67, `App.tsx` 269–270/349–356, `astryx-themes.ts` 1–17
      176:       103:        26: **No Color Mode control exists in frontend today** (grep: zero `colorMode` wiring; `main.tsx` passes no `mode` to `<Theme>` → Astryx default `'system'`). Only Theme stone/y2k, persisted `localStorage['hk-theme']` (`main.tsx` 38–59). No Rust/`store_settings` theme column (`StoreSettings` `posApi.ts` 59–76) → zero-Rust safe.
      177:       104:        27: - Orchestrator check (post-scout): both `@astryxdesign/theme-stone` and `theme-y2k` export `colorModes: readonly ["light","dark"]`, and Astryx `<Theme>` accepts `mode='light'|'dark'|'system'` → independent Light/Dark color mode is frontend-only feasible via `mode` prop + separate persisted key.
      178:       105:        28: - Tests: `b07.spec.ts` 69–78 D5 theme toggle persists stone/y2k.
      179:       106:        29: - Risk: touches `main.tsx`+`App.tsx`; disjoint logic from #1.
      180:       107:        30: 
      181:       108:        31: ## #9 Bottom scroll padding on empty Cart — `App.tsx` 904–943 (`BillScreen`)
      182:       109:        32: Empty-cart `Text` at 907; Held Bills heading `"Hold Bills (0/3)"` at 946. No bottom padding → held-bills row can clip at viewport bottom when cart empty.
      183:       110:        33: - Change: add bottom scroll padding so `Hold Bills (0/3)` fully visible when cart empty.
      184:       111:        34: - Tests: `pos.spec.ts` 97–144; `b05.spec.ts` 216–236 (clipping pattern to replicate).
      185:       112:        35: 
      186:       113:        36: ## #10 Stock/Inventory table — `App.tsx` 1322–1345 (mobile cards) + 1347–1367 (desktop `Table`)
      187:       114:        37: Desktop table has no container-width constraint, headers/prices wrap, buttons fixed `size="lg"`.
      188:       115:        38: - Change: constrain container width; nowrap headers/prices; responsive button sizing on wide screens (1280x800).
      189:       116:        39: - Tests: `b07.spec.ts` 240–254 D11; `pos.spec.ts` 128–136.
      190:       117:        40: 
      191:       118:        41: ## Verify approach
      192:       119:        42: Reuse `.agent/skill/pos-ui-astryx/SKILL.md` (Astryx primitives first, 44px tap targets, cards-mobile/tables-desktop, `npm run build && npx astryx doctor --built dist`, verify at 390x844 and 1280x800). Playwright e2e per issue (extend `b07.spec.ts`/`pos.spec.ts` patterns, new `b08.spec.ts`). Zero-Rust scope → `just check` (tsc) + Playwright, no cargo.
      193:       120:        43: **Blockers/notes:** #2/#5 share `CheckoutSheet`+`Receipt` (sequence, not parallel); all issues touch single `App.tsx` → mimansa factoring must respect shared-file seam.
      194:       121: Added regular file .agent/plan/b-08-spec.md:
      195:       122:         1: ---
      196:       123:         2: batch_id: "b-08"
      197:       124:         3: status: "DRAFT"
      198:       125:         4: rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
      199:       126:         5: scout_digest: ".agent/plan/b-08-scout.md"
      200:       127:         6: referenced_skills: [".agent/skill/pos-ui-astryx/SKILL.md"]
      201:       128:         7: verify_triage: "exempt:pure-frontend UI/layout only — no conserved state, concurrency, hostile input, migration, auth, or numeric/totals changes; receipt badge is display-only on existing paymentMode"
      202:       129:         8: term_bindings:
      203:       130:         9:   theme: "Astryx visual theme slug 'stone' | 'y2k' (hk-theme); independent of color mode"
      204:       131:        10:   color_mode: "Astryx <Theme mode> 'light' | 'dark' (hk-color-mode); orthogonal to theme — changing one never changes the other"
      205:       132:        11:   on_khata: "receipt badge label shown iff invoice.paymentMode === 'credit_khata'; display-only, no totals/ledger change (b-09 owns ledger display)"
      206:       133:        12:   valid: "a persisted hk-theme/hk-color-mode value exactly matching its allowed slug set ('stone'|'y2k', 'light'|'dark'); anything else fails closed to the default"
      207:       134:        13:   lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
      208:       135:        14:   atomic: "the T2 slice lands the App.tsx context type and main.tsx provider/<Theme mode> wiring together so no intermediate non-compiling state is dispatched; not a database transaction"
      209:       136:        15: assumptions:
      210:       137:        16:   - "Both installed Astryx themes export colorModes ['light','dark'] | check/fallback: @astryxdesign/theme-stone/dist + theme-y2k/dist .d.ts verified colorModes readonly ['light','dark']; if mode='dark' renders light tokens, astryx doctor + visual check fail closed at gate"
      211:       138:        17:   - "localStorage available for hk-theme/hk-color-mode | check/fallback: existing try/catch in-memory fallback in main.tsx retained; unavailable storage -> defaults stone/light, toggle still works in-memory"
      212:       139:        18:   - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects verified at targeted b08 run startup"
      213:       140:        19:   - "customerName resolvable frontend-only at every Receipt call site | check/fallback: CheckoutSheet selectedCustomer (App.tsx 1051-1053) and HistoryScreen customers+customerId lookup (1758/1769) per scout; unresolved/absent -> renders 'Walk-in' (existing App.tsx 1769 wording, locked by D4)"
      214:       141:        20: tasks:
      215:       142:        21:   - id: T1_interface_lock
      216:       143:        22:     mode: shared
      217:       144:        23:     priority: primary
      218:       145:        24:     depends_on: []
      219:       146:        25:     allowed_paths: []
      220:       147:        26:     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
      221:       148:        27:     verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
      222:       149:        28:   - id: T2_theme_wiring
      223:       150:        29:     mode: isolated
      224:       151:        30:     priority: primary
      225:       152:        31:     depends_on: [T1_interface_lock]
      226:       153:        32:     allowed_paths: ["apps/pos/src/main.tsx", "apps/pos/src/App.tsx"]
      227:       154:        33:     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
      228:       155:        34:     verify: "just check"
      229:       156:        35:   - id: T3_account_drawer
      230:       157:        36:     mode: isolated
      231:       158:        37:     priority: primary
      232:       159:        38:     depends_on: [T1_interface_lock, T2_theme_wiring]
      233:       160:        39:     allowed_paths: ["apps/pos/src/App.tsx"]
      234:       161:        40:     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
      235:       162:        41:     verify: "just check"
      236:       163:        42:   - id: T4_checkout_receipt
      237:       164:        43:     mode: isolated
      238:       165:        44:     priority: primary
      239:       166:        45:     depends_on: [T1_interface_lock, T3_account_drawer]
      240:       167:        46:     allowed_paths: ["apps/pos/src/App.tsx"]
      241:       168:        47:     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
      242:       169:        48:     verify: "just check"
      243:       170:        49:   - id: T5_bill_inventory_layout
      244:       171:        50:     mode: isolated
      245:       172:        51:     priority: primary
      246:       173:        52:     depends_on: [T1_interface_lock, T4_checkout_receipt]
      247:       174:        53:     allowed_paths: ["apps/pos/src/App.tsx"]
      248:       175:        54:     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
      249:       176:        55:     verify: "just check"
      250:       177:        56:   - id: T6_b08_e2e_tests
      251:       178:        57:     mode: isolated
      252:       179:        58:     priority: primary
      253:       180:        59:     depends_on: [T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout]
      254:       181:        60:     allowed_paths: ["apps/pos/tests/b08.spec.ts", "apps/pos/tests/b07.spec.ts"]
      255:       182:        61:     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/App.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
      256:       183:        62:     verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts'"
      257:       184:        63:   - id: TN_integration_seam
      258:       185:        64:     mode: shared
      259:       186:        65:     priority: primary
      260:       187:        66:     depends_on: [T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout, T6_b08_e2e_tests]
      261:       188:        67:     allowed_paths: []
      262:       189:        68:     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
      263:       190:        69:     verify: "just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q \"hk-color-mode\" apps/pos/src/main.tsx && grep -q \"mode={colorMode}\" apps/pos/src/main.tsx && grep -q \"toggleColorMode\" apps/pos/src/App.tsx && grep -q \"customerName\" apps/pos/src/App.tsx && grep -q \"On Khata\" apps/pos/src/App.tsx && ! grep -q \"customerName\" apps/pos/src/services/posApi.ts"
      264:       191:        70: ---
      265:       192:        71: 
      266:       193:        72: ## 1. Context, Scope Fence & Fragility
      267:       194:        73: 
      268:       195:        74: **Target Module:** `apps/pos` frontend only — `src/App.tsx` (single ~1980-line file: `Receipt` 486–573, `CheckoutSheet` 1021–1215, `BillScreen` 725–1019, `InventoryScreen` 1223–1521, `AccountDrawer` 1823–1980), `src/main.tsx` (theme wiring 18–67), tests under `tests/`. Issues #1, #2, #5, #8, #9, #10 from the b-08 batch definition.
      269:       196:        75: 
      270:       197:        76: **Allowed Dependencies:**
      271:       198:        77: - Astryx primitives/tokens only (`pos-ui-astryx` skill): no raw hex/px, no new CSS files, ≥44px tap targets preserved
      272:       199:        78: - Existing frontend state: `ThemeContext` (`currentTheme`/`toggleTheme`, App.tsx 269–270), CheckoutSheet `customers`/`selectedCustomer`, HistoryScreen customer lookup
      273:       200:        79: - Astryx `<Theme mode>` prop (`'light'|'dark'`) — both stone/y2k export `colorModes: ["light","dark"]` (verified post-scout)
      274:       201:        80: 
      275:       202:        81: **Forbidden Scope (Hard Fence):**
      276:       203:        82: - ❌ ZERO Rust: no `src-tauri/**`, no migrations, no schema, no `store_settings` change
      277:       204:        83: - ❌ ZERO PosApi contract change: no `services/posApi.ts` edits — `Invoice` DTO unchanged (no `customerName` field added)
      278:       205:        84: - ❌ No billing math: totals, GST split, round-off, khata ledger semantics untouched (b-09 owns #3/#4/#6/#7)
      279:       206:        85: - ❌ No new dependencies, no theme-package changes (`astryx-themes.ts` is generated — do not hand-edit)
      280:       207:        86: 
      281:       208:        87: **Part–Whole Fragility:**
      282:       209:        88: - **`App.tsx` shared file (invalidate sequencing):** all six issues edit one file; #2 and #5 share `CheckoutSheet`+`Receipt`. Mimansa must sequence slices, never dispatch parallel same-file edits.
      283:       210:        89: - **Receipt (degradable):** a badge/name display bug degrades printed/preview receipts only; checkout totals and persistence remain sound.
      284:       211:        90: - **`main.tsx` theme wiring (degradable):** a color-mode wiring fault must fail closed to Stone/Light, never unstyled app (existing fail-closed pattern, main.tsx 38–45).
      285:       212:        91: 
      286:       213:        92: **Allowed File Edits:**
      287:       214:        93: - `apps/pos/src/App.tsx` — AccountDrawer accordions+header badge (#1), CheckoutSheet picker order/dedupe (#2), Receipt badge/payment-format/customer-name display (#5), Cart bottom padding (#9), Inventory desktop table sizing (#10), theme/color-mode settings controls (#8)
      288:       215:        94: - `apps/pos/src/main.tsx` — independent color-mode state + `<Theme mode>` wiring, persisted `hk-color-mode` (#8)
      289:       216:        95: - `apps/pos/tests/b08.spec.ts` — new e2e file for #1/#2/#5/#8/#9/#10 witnesses
      290:       217:        96: - `apps/pos/tests/b07.spec.ts` — minimal updates only where D16 collapsed-default contradicts old expectations (owned by the e2e slice)
      291:       218:        97: 
      292:       219:        98: ---
      293:       220:        99: 
      294:       221:       100: ## 2. Locked Decisions & Proof Contract
      295:       222:       101: 
      296:       223:       102: | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
      297:       224:       103: |----|----------------------|-----------------|----------------------------|-------------|
      298:       225:       104: | D1 | AccountDrawer: all 5 collapsibles collapsed by default; single-open (opening one closes others). Drawer header shows Drive status badge with pinned texts: connected iff `googleEmail` present → `"Drive connected"` (success variant), else `"Not connected"` (existing 1871–1874 wording, warning variant). Raw Client ID input hidden when connected (shown only in the not-connected setup state, preserving connect function) | Open drawer → all sections collapsed, header badge visible; open "Store Settings" → only it open; connect state shows no Client ID field | Any section open by default, two sections open at once, wrong badge text/variant, Client ID visible while connected, or connect flow loses its input when disconnected | Playwright b08: drawer open → sections collapsed → open two sequentially → assert only latest open; header badge exact text+variant both states; Client ID visibility both states |
      299:       226:       105: | D2 | CheckoutSheet: `+ Add new customer` button rendered ABOVE the Customer Selector; duplicate selected-customer `Text` (1180–1182) removed (Selector label `name — balance` is the single display); live filtering via existing `customerQuery` unchanged | Checkout with customers → Add button precedes combobox in DOM/visual order; selecting a customer shows name exactly once | Add button below selector, selected customer text duplicated, or live filter broken | Playwright b08 (extends b07 D13 pattern b07.spec.ts 290–312): order assertion + type-to-filter narrows options + non-duplication: selected customer's name occurs exactly once in CheckoutSheet text after selection |
      300:       227:       106: | D3 | Receipt: iff `invoice.paymentMode === 'credit_khata'`, badge = `"On Khata"` (non-success variant) and payment line renders `"Credit-Khata"`; otherwise badge `"Paid"` success and payment line unchanged. No totals/GST/discount values change | Credit-khata checkout → receipt badge "On Khata", payment line "Credit-Khata", no "Paid"; cash checkout → "Paid" | credit_khata receipt shows green "Paid" or raw `credit_khata`; any money value differs from pre-change | Playwright b08: khata checkout receipt assertions + cash counter-witness; existing pos.spec.ts 15–21 CGST/SGST receipt test still passes |
      301:       228:       107: | D4 | Receipt shows customer name display-only: `Receipt` gains optional `customerName?: string` prop; resolved frontend-only at EACH Receipt call site from the already-loaded `customers` list by `invoice.customerId` — HistoryScreen via its existing lookup (1769) and the BillScreen post-checkout receipt (App.tsx ~875; BillScreen already receives `customers` prop ~747). Scout correction (T4 evidence): CheckoutSheet has NO Receipt call site, so `selectedCustomer?.name` wiring is replaced by call-site resolution — same prop/interface, same witness, no DTO change; absent/unresolved → receipt renders the line `"Walk-in"` (existing App.tsx 1769 wording — ONE locked behavior, supersedes any omit-line reading). `Invoice` DTO and PosApi unchanged | Khata checkout for "Asha Rao" → receipt shows "Asha Rao"; walk-in/unresolved receipt shows "Walk-in" and never crashes | Name required from DTO (compile error), stale name from previous bill, walk-in receipt shows blank/error, or line omitted | `just check` (tsc) + Playwright b08 khata + walk-in receipt tests asserting exact "Walk-in" text |
      302:       229:       108: | D5 | Theme vs Color Mode decoupled: `ThemeContext` gains `colorMode: 'light'|'dark'` + `toggleColorMode`; `main.tsx` holds independent state persisted at `localStorage['hk-color-mode']` (default `'light'`, fail-closed), passes `mode={colorMode}` to `<Theme>` independent of `hk-theme`; settings surface shows two separate controls (Stone/Y2K theme, Light/Dark color mode); toggling either never alters the other | Set Dark → reload → still Dark + previous theme; switch theme → color mode unchanged; switch mode → theme unchanged | Shared key/toggle (theme switch resets mode), mode not persisted, `mode` prop unwired (DOM stays light), or corrupted slug crashes | Playwright b08: set mode dark → reload persists → switch theme → mode still dark → switch mode → theme still y2k/stone; **DOM effect asserted**: computed `--color-background-body` (or themed surface background) differs between light and dark at same theme; corrupted `hk-color-mode='bogus'` → light default rendered, `hk-theme='bogus'` → stone (other key preserved); extends b07 D5 (69–78) without breaking it |
      303:       230:       109: | D6 | Layout: (#9) empty-Cart scroll container gains bottom padding via Astryx spacing token (`var(--spacing-*)`, no raw px) so `Hold Bills (0/3)` is fully visible at 390x844; (#10) desktop Inventory table sits in a width-constrained Astryx container (max-width from size/spacing token, table width < viewport at 1280x800), header+price cells `whiteSpace: 'nowrap'`, action buttons KEEP `size="lg"` so height comes from the theme token `--size-element-lg: 2.8rem` (=44.8px, main.tsx 18–34) — no raw px anywhere (pos-ui-astryx); only button width/flex may adapt responsively. Mobile card layout unchanged | 390x844 empty cart → Hold Bills heading fully in viewport; 1280x800 inventory → no header/price wrapping, table narrower than viewport, buttons ≥44px tall | Hold Bills clipped, wrapped prices mid-number, tap targets <44px, raw px/hex introduced, or mobile layout regresses | Playwright b08: (#9) bounding-box visibility at 390x844 (b05.spec.ts 216–236 pattern); (#10) at 1280x800 assert computed `whiteSpace === 'nowrap'` on header/price cells, table `boundingBox().width < viewport.width`, every action button `boundingBox().height >= 44`; b07 D11 (240–254) still passes; `astryx doctor` purity gate |
      304:       231:       110: 
      305:       232:       111: **Hard-Stop BLOCKED Rule:**
      306:       233:       112: Any task forcing a `posApi.ts`/Rust/schema change (incl. adding `customerName` to the `Invoice` DTO instead of the display-only prop in D4), changing totals/GST/round-off math, or hand-editing `astryx-themes.ts` is **BLOCKED** — stop and report to sutra; do not improvise. This keeps b-08 frontend-only for the b-09 contract batch.
      307:       234:       113: 
      308:       235:       114: ---
      309:       236:       115: 
      310:       237:       116: ## 3. Locked Interfaces & Data Model
      311:       238:       117: 
      312:       239:       118: ### 3.1 Unique Identity & Tenant Scope
      313:       240:       119: - No data-model change. Display identity only: `Invoice` DTO, `StoreSettings`, loaders all unchanged.
      314:       241:       120: - Persistence additions are frontend-only localStorage keys: existing `hk-theme` (`'stone'|'y2k'`) + new `hk-color-mode` (`'light'|'dark'`). No server/DB copy.
      315:       242:       121: 
      316:       243:       122: ### 3.2 Core Invariants (Immutable)
      317:       244:       123: ```ts
      318:       245:       124: // App.tsx / main.tsx additions (signatures frozen by T1):
      319:       246:       125: type ColorMode = 'light' | 'dark';                 // default 'light'
      320:       247:       126: // SEAM (locked): main.tsx ThemedApp is the SOLE owner of both states + localStorage.
      321:       248:       127: // App.tsx consumes ONLY via ThemeContext — it never reads hk-theme/hk-color-mode directly.
      322:       249:       128: type ThemeContextValue = {
      323:       250:       129:   currentTheme: PosThemeSlug; toggleTheme: () => void;       // existing (hk-theme)
      324:       251:       130:   colorMode: ColorMode; toggleColorMode: () => void;         // NEW: flips light<->dark, persists hk-color-mode
      325:       252:       131: };
      326:       253:       132: // main.tsx render seam (exact wiring):
      327:       254:       133: //   <ThemeContext.Provider value={{ currentTheme, toggleTheme, colorMode, toggleColorMode }}>
      328:       255:       134: //     <Theme theme={currentTheme === 'y2k' ? posThemeY2k : posThemeStone} mode={colorMode}>
      329:       256:       135: //       <App /></Theme></ThemeContext.Provider>
      330:       257:       136: // init fns: initThemeSlug (existing) + initColorMode (NEW, same fail-closed try/catch, default 'light')
      331:       258:       137: // Receipt props gain (display-only, optional):
      332:       259:       138: { invoice: Invoice; products: Product[]; storeSettings: StoreSettings; customerName?: string }
      333:       260:       139: const paymentLabel = (m: string) => m === 'credit_khata' ? 'Credit-Khata' : m; // receipt payment line only
      334:       261:       140: ```
      335:       262:       141: ```ts
      336:       263:       142: // Unchanged (frozen): PosApi interface, Invoice DTO (customerId only), StoreSettings,
      337:       264:       143: // MAX_* bounds, all error codes — grep-verifiable zero-diff in services/posApi.ts + src-tauri/
      338:       265:       144: ```
      339:       266:       145: 
      340:       267:       146: ### 3.3 Swappable Adapters (the only seams that may differ)
      341:       268:       147: | Adapter | Interface | Implementation Location |
      342:       269:       148: |---------|-----------|------------------------|
      343:       270:       149: | `ReceiptCustomerName` | `customerName?: string` prop → display line | Call-site resolution by `invoice.customerId` from loaded `customers`: HistoryScreen lookup (1769) + BillScreen post-checkout receipt (~875, `customers` prop ~747) — frontend resolution only |
      344:       271:       150: | `ThemeSelection` | `hk-theme` ↔ stone/y2k | main.tsx `initThemeSlug`/`toggleTheme` (existing) |
      345:       272:       151: | `ColorModeSelection` | `hk-color-mode` ↔ `<Theme mode>` | main.tsx new state + `mode` prop (b-08 #8) |
      346:       273:       152: 
      347:       274:       153: ### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
      348:       275:       154: | Failure Mode | Where | Fail-Closed Behavior |
      349:       276:       155: |--------------|-------|----------------------|
      350:       277:       156: | **Uninitialized** | localStorage empty/unavailable for `hk-color-mode` | Default `'light'` (existing try/catch pattern); theme defaults Stone. Never throws, never unstyled |
      351:       278:       157: | **Corrupted/Invalid** | `hk-color-mode` ∉ {`light`,`dark`} or `hk-theme` ∉ {`stone`,`y2k`} (tampered/legacy value) | Fail closed per-key: invalid mode → `'light'`, invalid theme → `'stone'`; the other key's valid value is preserved. Never throws, never unstyled |
      352:       279:       158: | **Expired/Deleted** | Receipt for invoice whose `customerId` no longer resolves | `customerName` undefined → renders `"Walk-in"` (D4 locked wording); receipt still renders |
      353:       280:       159: | **Forbidden Combinations** | (a) `credit_khata` + missing customer already blocked upstream by checkout (b-07 rule, unchanged). (b) Theme/color-mode toggles in any order. (c) AccountDrawer two sections open | (a) No b-08 change. (b) Orthogonal: each toggle writes only its own key; no combined invalid state exists. (c) Impossible by construction: single `openSection` state (D1) — opening a section replaces, never adds; asserted in D1 Enforced By |
      354:       281:       160: 
      355:       282:       161: ---
      356:       283:       162: 
      357:       284:       163: ## 4. Boundary Contracts & Limits
      358:       285:       164: 
      359:       286:       165: ### 4.1 Internal Seam Invariants (unchanged unless listed)
      360:       287:       166: | Boundary | Precondition | Postcondition | Max Bound | Typed Error |
      361:       288:       167: |----------|--------------|---------------|-----------|-------------|
      362:       289:       168: | `Receipt` render | invoice + products (+ optional customerName) | Badge/payment-line labels per D3/D4; all money lines identical to pre-b-08 | 58mm thermal width (existing) | none new (display only) |
      363:       290:       169: | `checkout` (display seam only) | existing rules unchanged | Receipt receives resolved name from already-loaded `customers` | — | unchanged (`empty_cart`, `not_found`, ...) |
      364:       291:       170: | `Theme`/`ThemeContext` | `hk-theme`, `hk-color-mode` any valid/invalid/missing values | stone/y2k × light/dark compose independently (4 combos) | 2 themes × 2 modes | none (fail-closed defaults) |
      365:       292:       171: | `AccountDrawer` collapsibles | drawer open | 0 sections open initially; ≤1 open at any time | 5 sections | none |
      366:       293:       172: 
      367:       294:       173: ### 4.2 Untrusted Input Bounds
      368:       295:       174: No new user input in b-08. Existing inputs (customer search query, Client ID when shown in setup state) keep current handling/bounds. No §4.2 parser table — explicitly out of scope; any new input field is BLOCKED per Hard-Stop.
      369:       296:       175: 
      370:       297:       176: ### 4.3 Exact Typed Errors (additive only)
      371:       298:       177: None. `PosApiErrorCode` union unchanged (verify: zero diff in `posApi.ts`, `src-tauri/`).
      372:       299:       178: 
      373:       300:       179: ### 4.4 Environment Assumptions (Each with Check/Fallback)
      374:       301:       180: | Assumption | Check / Fallback |
      375:       302:       181: |------------|------------------|
      376:       303:       182: | Stone + Y2K both render dark mode via `<Theme mode>` | Post-scout `.d.ts` evidence (`colorModes: ["light","dark"]` both); runtime dark visual check at gate — if dark tokens absent, D5 BLOCKED back to sutra, not papered over |
      377:       304:       183: | localStorage available in Playwright | existing try/catch; persistence test fails closed if unavailable |
      378:       305:       184: | Playwright projects 390x844 + 1280x800 exist | `playwright.config.ts` verified at targeted run startup |
      379:       306:       185: | Astryx doctor gate | `npm run build && npx astryx doctor --built dist` fails delivery closed |
      380:       307:       186: 
      381:       308:       187: ---
      382:       309:       188: 
      383:       310:       189: **Handoff:** §§1–4 drafted from b-08 scout digest. `@pramana` triage: `exempt` (reuse `pos-ui-astryx`). Goldfish Round 2 PASS (direct agy toolcall, blocking: 0) → human `approve` received → `@mimansa` factoring in §5 below. No worker before this §5 lint PASS + per-task verify pairing (Step 6).
      384:       311:       190: 
      385:       312:       191: ---
      386:       313:       192: 
      387:       314:       193: ## 5. Factored Execution Tasks
      388:       315:       194: 
      389:       316:       195: Factoring note (shared-file constraint): T3/T4/T5 all edit `apps/pos/src/App.tsx` and are chained `depends_on` in sequence (T2 → T3 → T4 → T5) — same-file slices NEVER dispatch in parallel. T2 spans `main.tsx`+`App.tsx` because the §3.2 seam is atomic (context type in App.tsx, provider+`<Theme mode>` in main.tsx; splitting them leaves a non-compiling intermediate). The only parallel-safe pair is T6 (tests) — and it depends on all impl slices by design (failing-test-first is satisfied inside T6 against landed behavior; impl slices are witnesses-grepped at TN). Per-task verify = the cited `pos-ui-astryx` skill Run Commands (`just check`, Playwright viewports, build+doctor at T1/TN).
      390:       317:       196: 
      391:       318:       197: | ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
      392:       319:       198: |----|-------|------|------------|---------------|----------------|
      393:       320:       199: | T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (ThemeContextValue + colorMode/toggleColorMode seam, Receipt `customerName?` prop, `paymentLabel` credit_khata mapping, hk-color-mode key); zero-diff fence on `posApi.ts` + `src-tauri/**` recorded. No file writes. | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
      394:       321:       200: | T2_theme_wiring | #8 Theme⊥Color-Mode wiring: App.tsx ThemeContext gains `colorMode`/`toggleColorMode` (+fail-closed default `'light'`); main.tsx owns both states, persists `hk-color-mode`, passes `mode={colorMode}` to `<Theme>` per §3.2 seam; header cluster shows two independent controls (existing theme button App.tsx ~350 + NEW Light/Dark button). Invalid slugs fail closed per-key (D5). | isolated | T1_interface_lock | apps/pos/src/main.tsx, apps/pos/src/App.tsx | `just check` |
      395:       322:       201: | T3_account_drawer | #1 AccountDrawer only: 5 collapsibles → single-open state, collapsed by default; header Drive badge (`"Drive connected"` success / `"Not connected"` warning per D1); Client ID input only in not-connected setup state. No other App regions touched. | isolated | T1_interface_lock, T2_theme_wiring | apps/pos/src/App.tsx | `just check` |
      396:       323:       202: | T4_checkout_receipt | #2+#5 shared seam (one slice — CheckoutSheet owns both): move `+ Add new customer` above Selector, delete duplicate selected-customer Text (D2); Receipt badge `On Khata` + payment line `Credit-Khata` iff `credit_khata` else unchanged (D3); `customerName?` prop wired at HistoryScreen lookup; BillScreen post-checkout call-site wiring completes in T5 (same slice chain, BillScreen region) per D4 scout correction, unresolved renders `"Walk-in"`. DTO/PosApi untouched. | isolated | T1_interface_lock, T3_account_drawer | apps/pos/src/App.tsx | `just check` |
      397:       324:       203: | T5_bill_inventory_layout | #9+#10 layout: BillScreen Cart bottom padding via spacing token so `Hold Bills (0/3)` visible empty-cart at 390x844 (D6#9); InventoryScreen desktop Table width-constrained container, header/price `nowrap`, buttons keep `size="lg"` (token `--size-element-lg` ≥44px, no raw px) (D6#10). Mobile cards untouched. | isolated | T1_interface_lock, T4_checkout_receipt | apps/pos/src/App.tsx | `just check` |
      398:       325:       204: | T6_b08_e2e_tests | Playwright witnesses for D1–D6 in new `tests/b08.spec.ts` (390x844 + 1280x800 projects): drawer collapsed/single-open/badge/Client-ID, checkout order+non-duplication+live filter, receipt On-Khata/Credit-Khata/customer-name/Walk-in (+cash counter-witness), theme⊥mode persistence+DOM-mode+corrupted-slug fallback, cart padding visibility, inventory nowrap/width/height assertions. Minimal `b07.spec.ts` updates only where D16 collapsed-default aged out; b07 D5/D11/D13/D15 patterns preserved. | isolated | T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout | apps/pos/tests/b08.spec.ts, apps/pos/tests/b07.spec.ts | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts'` |
      399:       326:       205: | TN_integration_seam | Cross-slice wiring: main.tsx `mode={colorMode}`+`hk-color-mode` ↔ App.tsx context/drawer/checkout/receipt/layout ↔ e2e compose; zero-diff fence proves `customerName` absent from `posApi.ts` (and by §1 fence, `src-tauri/**` untouched — orchestrator runs full `just verify` outside packet). Zero-write seam check. | shared | T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout, T6_b08_e2e_tests | [] | `just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "hk-color-mode" apps/pos/src/main.tsx && grep -q "mode={colorMode}" apps/pos/src/main.tsx && grep -q "toggleColorMode" apps/pos/src/App.tsx && grep -q "customerName" apps/pos/src/App.tsx && grep -q "On Khata" apps/pos/src/App.tsx && ! grep -q "customerName" apps/pos/src/services/posApi.ts` |
      400:       327:       206: 
      401:       328:       207: ---
      402:       329:       208: 
      403:       330:       209: **Status:** DRAFT — Goldfish R2 PASS + human approve received; §5 factoring above pending lint-spec PASS, then Step 6 per-task verify pairing before dispatch.
      404:       331: Added regular file .agent/roles/google-ai-search.md:
      405:       332:         1: # Role: google-ai-search (external free research brain)
      406:       333:         2: 
      407:       334:         3: Purpose: costly web-search / architecture exploration runs in Google AI Mode
      408:       335:         4: (free, effectively unlimited on this machine). OpenCode (paid/limited tokens)
      409:       336:         5: only *verifies* the returned evidence against this repo and turns it into a
      410:       337:         6: spec. You paste prompts there, paste answers back here.
      411:       338:         7: 
      412:       339:         8: Model routing (user-defined, pick in Google AI Mode):
      413:       340:         9: - **Hydrogen** — default: search + reasoning + architecture comparison.
      414:       341:        10: - **Neon** — quick factual lookups only (versions, dates, one API fact).
      415:       342:        11: - **Helium** — optional deep/long synthesis when Hydrogen's answer is thin.
      416:       343:        12: 
      417:       344:        13: Loop:
      418:       345:        14: 1. OpenCode gives you a `TASK` box. Paste it verbatim into Google AI Mode.
      419:       346:        15: 2. Paste back **only** its `PASTE-BACK` section (keep it short — that is the
      420:       347:        16:    token saving).
      421:       348:        17: 3. Say `verify this` here. OpenCode checks claims against repo/official docs,
      422:       349:        18:    rejects hallucinations, and locks usable parts into `.agent/plan/`.
      423:       350:        19: 
      424:       351:        20: ---
      425:       352:        21: 
      426:       353:        22: ## 1. Paste-once role prompt (first message in a new AI Mode chat)
      427:       354:        23: 
      428:       355:        24: ```text
      429:       356:        25: ROLE: google-ai-search — a research engine, not a human expert and not a coder.
      430:       357:        26: You will receive TASK boxes about the "Hal-Khata" project: an offline-first POS
      431:       358:        27: for Indian kirana shops. Stack: Tauri 2 + Rust (sqlx/SQLite, integer paise
      432:       359:        28: money, append-only stock/khata ledgers) + React/Astryx frontend, Playwright
      433:       360:        29: tests, Android APK target, UPI QR payments, ESC/POS printing, Google Drive
      434:       361:        30: backup. No backend budget; single shop, possibly 1-2 devices.
      435:       362:        31: 
      436:       363:        32: RULES:
      437:       364:        33: 1. SEARCH the web for every factual claim (current year is 2026). Prefer
      438:       365:        34:    official docs, release notes, and primary sources over blogs/SEO.
      439:       366:        35: 2. Cite each load-bearing claim with a source URL. No URL = mark it UNVERIFIED.
      440:       367:        36: 3. Never invent APIs, versions, prices, limits, or quotes. If unsure, say so.
      441:       368:        37: 4. Separate FACTS (with citations) from INFERENCE (your reasoning) explicitly.
      442:       369:        38: 5. Give options as a comparison table: approach | cost | complexity |
      443:       370:        39:    offline/Android fit | failure mode. End with ONE recommendation + why.
      444:       371:        40: 6. Flag risks, licensing, privacy, and lock-in. Note what would change the
      445:       372:        41:    recommendation.
      446:       373:        42: 7. Output budget: total answer <= 1200 words. Put the compact PASTE-BACK
      447:       374:        43:    block (see task) LAST, self-contained, <= 400 words.
      448:       375:        44: 8. Do not write application code unless the task explicitly asks for a snippet.
      449:       376:        45: ```
      450:       377:        46: 
      451:       378:        47: ## 2. Task templates (OpenCode fills these in)
      452:       379:        48: 
      453:       380:        49: Search task: `QUESTION: <one precise question> + CONSTRAINTS: <stack, budget,
      454:       381:        50: offline, dates> + SOURCES: official docs only.`
      455:       382:        51: 
      456:       383:        52: Architecture task: `PROBLEM: <failure scenario> + CURRENT DESIGN: <paste the
      457:       384:        53: relevant repo facts> + CONSTRAINTS: <scale, budget, devices> + DECIDE: <the
      458:       385:        54: choice to lock> + compare 2-3 approaches, recommend one, list open questions.`
      459:       386:        55: 
      460:       387:        56: ## 3. Ready-to-run first task (paste this now)
      461:       388:        57: 
      462:       389:        58: ```text
      463:       390:        59: TASK (architecture + search):
      464:       391:        60: PROBLEM: Hal-Khata is offline-first, one SQLite database per device, backup
      465:       392:        61: via Google Drive/manual file. If one shop later uses TWO devices (billing
      466:       393:        62: counter + owner phone), what breaks: stock ledger, khata dues, invoice
      467:       394:        63: numbering, settings? 
      468:       395:        64: SEARCH (2026, official/project sources preferred): how do small offline-first
      469:       396:        65: POS/ledger apps actually sync — append-only event ledger merge, per-entity
      470:       397:        66: last-write-wins, CRDT libraries for SQLite, or a tiny hosted SQLite sync
      471:       398:        67: service? Prices/limits of hosted options, Android/Tauri fit, conflict UX.
      472:       399:        68: CONSTRAINTS: no backend budget to start, paise-integer money must never
      473:       400:        69: diverge silently, invoice numbers must never collide, works fully offline.
      474:       401:        70: DECIDE: the simplest safe sync design for 2 devices, and what to build FIRST
      475:       402:        71: vs defer. List the top 3 unknowns I must verify in my own repo/codebase.
      476:       403:        72: 
      477:       404:        73: PASTE-BACK (<=400 words): recommendation in 3 lines; comparison table;
      478:       405:        74: top risks; citations (title + URL per claim); OPEN QUESTIONS list.
      479:       406:        75: ```
      480:       407:        76: 
      481:       408:        77: ## 4. Architect mode (replaces the old CLI architect — no agy)
      482:       409:        78: 
      483:       410:        79: The Architect used to be an OpenCode agent launching `agy`; it is deleted.
      484:       411:        80: Now the architect runs here, exactly like search tasks above:
      485:       412:        81: 
      486:       413:        82: 1. OpenCode (or `explore`) produces the scout digest + verification recipes.
      487:       414:        83: 2. You paste into Google AI Mode (Hydrogen): the role prompt below, then the
      488:       415:        84:    scout digest, `AGENTS.md`, and `.agent/plan/INDEX.md` contents (AI Mode
      489:       416:        85:    cannot read your disk — you must paste the text).
      490:       417:        86: 3. Paste back only its `PASTE-BACK` block; say `verify this`.
      491:       418:        87: 4. OpenCode checks it against the repo, fixes hallucinations, and only then
      492:       419:        88:    writes `.agent/plan/<batch-id>-spec.md`. The AI Mode architect never
... [truncated 16852 lines]
``````

## .agent/plan/INDEX.md
```
   1 | | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | SPEC | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Scout + architect paste-back verified (.agent/plan/b-09-architect-verify.md); user decisions locked (#3 paise, #7 5-char alnum prefix+legacy normalize, #6 backfill+join); verify_triage triggered (.agent/skill/billing-numbering-verify); Goldfish R1 PASS (blocking: 0, direct agy); human approve received; @mimansa §5 factored (T1-T5+TN; T2/T3 parallel-disjoint, T4 after T3, T5 after all), lint-spec PASS, T1 baseline build+doctor 25/0/0; Step 6 per-task pairing = billing-numbering-verify + pos-ui-astryx (T4) |
   2 | | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   3 | | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
   4 | | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
   5 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
   6 | |----------|-------|--------|-----------|---------------|---------------|
   7 | | b-01 | Phase 1: Core POS & Inventory UI (MockPosApi + Astryx) | DONE | .agent/plan/b-01-spec.md | .agent/plan/b-01-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (56 Playwright tests) |
   8 | | b-02 | Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi | DONE | .agent/plan/b-02-spec.md | .agent/plan/b-02-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (cargo test 24 passed, Playwright 58 passed) |
   9 | | b-03 | Phase 3: Y2K UI Refinement, Smart SKU/Batches, Dynamic UPI QR & WhatsApp PNG Receipts | DONE | .agent/plan/b-03-spec.md | .agent/plan/b-03-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (82 Playwright + 28 cargo tests) |
  10 | | b-03.1 | Phase 3.1: Real-Device Bugfixes & Mobile Billing UX | DONE | .agent/plan/b-03.1-spec.md | .agent/plan/b-03.1-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (106 Playwright + 30 cargo tests) |
  11 | | b-04 | Phase 4: Unified Counter Hardware (Camera + USB/HID Scanner + ESC/POS Printing) | DONE | .agent/plan/b-04-spec.md | .agent/plan/b-04-goldfish.md | Goldfish PASS → Worker verify PASS (121 Playwright + 39 cargo) → Reviewer PASS, ZERO DRIFT; just verify clean |
  12 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | just verify EXIT 0 — Playwright **123 passed**, cargo **44 passed**; `cargo check --target aarch64-linux-android` **exit:0**; desktop `cargo check` **0 warnings**; `npm run build && npx astryx doctor --built dist` — **pass 25 / warn 0 / fail 0**; `identifier == "com.halkhata.pos"` ✓ |
```

## .agent/plan/b-09-scout.md
```
   1 | # B-09 Scout Digest — Billing Math, Khata Display & Invoice Numbering (Stage-0, explore, read-only; orchestrator-corrected: `.agent/skill/pos-ui-astryx/SKILL.md` EXISTS, 19 lines)
   2 | Repo: /home/m/hal-khata | Prior b-07b DONE (invoice numbering `{PREFIX}-{SEQ:04}`, migration 0007, cap=7)
   3 | 
   4 | ## #3 Manual round-off unit mismatch (paise -99..99 vs ₹)
   5 | Mismatch: UI labels input "Round-off (₹)" (App.tsx:1216, inputMode decimal) but all layers treat value as paise with bound ±99 (±₹0.99). No parseRupeesToPaise exists — value used raw as paise.
   6 | - UI validation App.tsx:1111 `Math.abs(roundOffPaise) > 99` → error "Round-off too large (roundOffPaise must be between -99 and 99)"
   7 | - Mock posApi.ts:1170-1171 `Math.abs(roundOffPaise) > 99`; comment "|roundOffPaise| < 100 (reject >= ₹1 round-off)"
   8 | - Rust lib.rs:2190-2195 `round_off_paise < -99 || round_off_paise > 99`, same error string
   9 | - Receipt print escpos.rs:164 `Round-off {rupees(...)}`; share text App.tsx:219 `fmtSigned`
  10 | - previewInvoiceTotals posApi.ts:746-764
  11 | - Tests: b031.spec.ts:138-163 (₹0.50 accepted, ₹1.00 rejected); b05.spec.ts:195; property.spec.ts:204-238 (|roundOffPaise| ≤ 99 accepted); pos.spec.ts:146-152.
  12 | - Fix type: UI label vs bounds change vs rupee→paise conversion → architect decision.
  13 | 
  14 | ## #4 GST labels — LOCKED Option A (Inclusive only; no Exclusive toggle)
  15 | GST already inclusive: posApi.ts:251-252 `lineGstPaiseFor` = `Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps))`; posApi.ts:748-764 preview totals (subtotal tax-inclusive); lib.rs:2280-2287 gst per line → cgst=gst/2, sgst=gst-cgst; posApi.ts:1206 + lib.rs:2347 cgst+sgst==gst.
  16 | Bare "CGST"/"SGST" sites needing "Incl." prefix:
  17 | - Share text (WhatsApp) App.tsx:216-217
  18 | - 58mm Receipt UI App.tsx:569-570
  19 | - Thermal receipt (Rust) escpos.rs:161-162
  20 | - Checkout preview App.tsx:1221 ALREADY "Incl. CGST ... Incl. SGST"
  21 | - GST report CSV TS posApi.ts:1525 headers `CGST,SGST`; Rust lib.rs:3783 headers `CGST,SGST` (consider Incl.)
  22 | Tests: pos.spec.ts:15; b07.spec.ts:309 (`/Incl\. CGST ₹\d+\.\d{2} • Incl\. SGST/`).
  23 | 
  24 | ## #6 Khata ledger readable invoice number instead of raw UUID
  25 | Schema khata_ledger (migrations/0001_init.sql:37-45): id, customer_id, amount_paise, kind, note, created_at, device_id. NO invoice_id column/FK; identity is in note TEXT.
  26 | - Mock note `Invoice ${invoice.id}` posApi.ts:1264 (invoice.id = Uuid v4)
  27 | - Rust note `format!("Invoice {invoice_id}")` lib.rs:2533-2534 (invoice_id = Uuid v4)
  28 | - UI displays e.note App.tsx:1734 (`${kindLabel}${e.note ? " • " + e.note : ""}`)
  29 | Options: store invoice_no in note; add invoice_id/invoice_no column + join; display-time rewrite. invoice_no available at khata-charge time (same tx).
  30 | Tests: b07.spec.ts:224-230; lib.rs:6855-6891 khata_list_core tests; lib.rs:6438.
  31 | 
  32 | ## #7 Invoice numbering `{PREFIX}/{YY}-{YY}/{SEQ}` + FY scope reset
  33 | Current: mock posApi.ts:1256 `${invoicePrefix}-${String(invoiceSeq).padStart(4,'0')}` (seq++ 1254); Rust lib.rs:2352-2354 `COUNT(*) FROM invoices`, lib.rs:2372 `format!("{}-{:04}", invoice_prefix, invoice_count + 1)`; prefix from mock storeSettings.invoicePrefix (1253, parseInvoicePrefix ?? 'INV') / Rust fetch_store_settings in tx (2364-2371); UI input App.tsx:656; migration 0007 `invoice_prefix TEXT NOT NULL DEFAULT 'INV'`, ensure_columns lib.rs:1322, MAX_MIGRATION_VERSION=7 (lib.rs:19).
  34 | Schema: invoices id, invoice_no, created_at (0001_init.sql:47-60 + 0002:35); store_settings 0002:4-12; NO sequence table / fy_scope_key / FY reset exists. now_iso() lib.rs:895-897 = UTC SystemTime; mock new Date().toISOString() = UTC.
  35 | Prefix regex (b-07b §4.2): `^[A-Z0-9][A-Z0-9-]{0,15}$` (no slash/year allowed). "AA01–ZZ99" meaning ambiguous (seq base-26? prefix pattern? range?).
  36 | Tests: b07.spec.ts:184-221 (prefix save/reload `RK-STORE-0001`); lib.rs:6228 (`INV-0001`); lib.rs:9167 (`INV-10000`); lib.rs:9172 legacy_db_ensure_columns_adds_invoice_prefix; lib.rs:6015 migrations_apply_with_pragmas_and_version_cap (cap=7).
  37 | 
  38 | ## Patterns / shared-file constraints
  39 | Migration test pattern: cap assert + legacy ensure_columns guarded ALTER (lib.rs:1306-1335). just verify = check + playwright + cargo test.
  40 | Shared files: lib.rs (#3,#6,#7), posApi.ts (#3,#4,#6,#7), App.tsx (#3,#4,#6,#7), escpos.rs (#4, #3 text), migrations (#7), tests. → slices sequential on shared files.
  41 | Verify skills: customer-settings-verify directly relevant (#7); khata-supplier-verify tangential (#6 customer khata); pos-ui-astryx EXISTS (19 lines, UI). Step 3 triage TRIGGERED (numeric + migration + temporal).
  42 | 
  43 | ## Open questions for external architect (max 6)
  44 | 1. #3 fix: label to paise, bounds ±99 rupees (±9900 paise), or rupee→paise conversion? Max round-off?
  45 | 2. #6 invoice identity: invoice_no in note vs invoice_id column + join — preferred for queryability/report?
  46 | 3. #7 fy_scope_key composition: shop + FY year-pair? FY string format?
  47 | 4. #7 FY reset boundary: UTC vs IST; April 1 mid-day rule?
  48 | 5. #7 format & AA01–ZZ99: SEQ numeric or base-26? prefix char constraints? slashes in invoice_no?
  49 | 6. #7 legacy invoice numbers coexist? migration needed for existing invoices?
```

## .agent/plan/b-09-spec.md
````
   1 | ---
   2 | batch_id: "b-09"
   3 | status: "DRAFT"
   4 | rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
   5 | scout_digest: ".agent/plan/b-09-scout.md"
   6 | architect_verify: ".agent/plan/b-09-architect-verify.md"
   7 | referenced_skills: [".agent/skill/billing-numbering-verify/SKILL.md", ".agent/skill/customer-settings-verify/SKILL.md", ".agent/skill/pos-ui-astryx/SKILL.md"]
   8 | verify_triage: "triggered:.agent/skill/billing-numbering-verify/SKILL.md"
   9 | term_bindings:
  10 |   lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
  11 |   sync: "parity between Rust/Tauri SQLite and MockPosApi adapters on the same inputs (same invoiceNo, same khata note, same error codes); not distributed consensus"
  12 |   atomic: "one SQLite transaction for checkout: sequence increment + invoice insert (+ khata charge) commit together or roll back together; not lock-free CAS"
  13 |   cache: "no caching layer is introduced; MockPosApi localStorage state is the mock system of record, read through normalizeState on load"
  14 |   timeout: "no timers or retries are introduced; every call resolves or returns a typed Result<_, PosApiError>"
  15 |   retry: "the UI never auto-retries a failed checkout/updateStoreSettings; the user may resubmit, producing a new attempt"
  16 |   valid: "an input passes the §4.2 parser guard: exact bounds/charset defined there, never business correctness; persisted legacy prefixes normalize per §4.2"
  17 | assumptions:
  18 |   - "sqlx::migrate! embeds all ./migrations files at compile time, and migration 0008 applies on fresh + legacy-v7 DBs | check/fallback: cargo test migrations_apply_with_pragmas_and_version_cap (asserts MAX_MIGRATION_VERSION==8) + legacy_db_ensure_columns_adds_khata_invoice_id fail closed if 0008/guard missing"
  19 |   - "SQLite (bundled by sqlx) supports INSERT ... ON CONFLICT(fy_scope_key) DO UPDATE and CHECK constraints | check/fallback: cargo checkout tests on in-memory sqlx fail closed if UPSERT/CHECK unavailable"
  20 |   - "System clock is UTC-epoch based; Indian FY = Apr 1 00:00 IST = Mar 31 18:30 UTC; no DST in IST | check/fallback: pure boundary tests fixed epochs 2026-03-31T18:29:59Z -> 25-26 and 2026-03-31T18:30:00Z -> 26-27 in both Rust and TS"
  21 |   - "Mock localStorage available in Playwright | check/fallback: existing try/catch in-memory fallback retained; reload-persistence test fails closed if unavailable"
  22 |   - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects verified at targeted b09 run startup"
  23 |   - "No chrono/time crate is added to Cargo.toml; date math reuses the existing civil_from_days pattern in format_iso (lib.rs:854-885) | check/fallback: cargo check fails if a new dependency is introduced; fixed epoch boundary tests guard the arithmetic"
  24 | tasks:
  25 |   - id: T1_interface_lock
  26 |     mode: shared
  27 |     priority: primary
  28 |     depends_on: []
  29 |     allowed_paths: []
  30 |     forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
  31 |     verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  32 |   - id: T2_impl_rust
  33 |     mode: isolated
  34 |     priority: primary
  35 |     depends_on: [T1_interface_lock]
  36 |     allowed_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql"]
  37 |     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/src/main.tsx", "apps/pos/tests/**"]
  38 |     verify: "bash -c 'cd apps/pos/src-tauri && cargo test --lib'"
  39 |   - id: T3_impl_posapi_ts
  40 |     mode: isolated
  41 |     priority: primary
  42 |     depends_on: [T1_interface_lock]
  43 |     allowed_paths: ["apps/pos/src/services/posApi.ts"]
  44 |     forbidden_paths: ["apps/pos/src-tauri/**", "apps/pos/src/App.tsx", "apps/pos/src/main.tsx", "apps/pos/tests/**"]
  45 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  46 |   - id: T4_impl_app
  47 |     mode: isolated
  48 |     priority: primary
  49 |     depends_on: [T1_interface_lock, T3_impl_posapi_ts]
  50 |     allowed_paths: ["apps/pos/src/App.tsx"]
  51 |     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src/main.tsx", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
  52 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  53 |   - id: T5_b09_tests
  54 |     mode: isolated
  55 |     priority: primary
  56 |     depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app]
  57 |     allowed_paths: ["apps/pos/tests/b09.spec.ts", "apps/pos/tests/b031.spec.ts", "apps/pos/tests/b03.spec.ts", "apps/pos/tests/b05.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/pos.spec.ts", "apps/pos/tests/property.spec.ts", "apps/pos/tests/bridge.spec.ts", "apps/pos/src/services/posApi.ts"]
  58 |     forbidden_paths: ["apps/pos/src-tauri/**", "apps/pos/src/App.tsx", "apps/pos/src/main.tsx"]
  59 |     verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b031.spec.ts'"
  60 |   - id: TN_integration_seam
  61 |     mode: shared
  62 |     priority: primary
  63 |     depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b09_tests]
  64 |     allowed_paths: []
  65 |     forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
  66 |     verify: "just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q \"invoice_sequences\" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q \"khata_ledger ADD COLUMN invoice_id\" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q \"MAX_MIGRATION_VERSION: i64 = 8\" apps/pos/src-tauri/src/lib.rs && grep -q \"InvoiceSequenceExhausted\" apps/pos/src-tauri/src/lib.rs && grep -q \"fy_scope_key_from_utc_secs\" apps/pos/src-tauri/src/lib.rs && grep -q \"format_invoice_no\" apps/pos/src-tauri/src/lib.rs && grep -q \"Incl. CGST\" apps/pos/src-tauri/src/escpos.rs && grep -q \"invoice_sequence_exhausted\" apps/pos/src/services/posApi.ts && grep -q \"fyScopeKeyFromUtcMs\" apps/pos/src/services/posApi.ts && grep -q \"formatInvoiceNo\" apps/pos/src/services/posApi.ts && grep -q \"normalizeStoredInvoicePrefix\" apps/pos/src/services/posApi.ts && grep -q \"Round-off (paise)\" apps/pos/src/App.tsx && grep -q \"Incl. CGST\" apps/pos/src/App.tsx"
  67 | ---
  68 | 
  69 | ## 1. Context, Scope Fence & Fragility
  70 | 
  71 | **Target Module:** `apps/pos` full stack — Rust/Tauri backend (`src-tauri/src/lib.rs`, `src-tauri/src/escpos.rs`, new migration `migrations/0008_b09_invoice_fy_khata.sql`), TS API adapters (`src/services/posApi.ts`: `TauriPosApi` + `MockPosApi`), and App UI (`src/App.tsx`). Closes batch b-09 issues: **#3** manual round-off unit mismatch, **#4** GST Option A inclusive receipt labels, **#6** readable invoice number in khata ledger, **#7** FY-scoped invoice numbering `{PREFIX}/{YY}-{YY}/{SEQ}` + prefix preview.
  72 | 
  73 | **Allowed Dependencies:**
  74 | - Rust: `sqlx` migrations + `ensure_columns` PRAGMA guard, existing checkout transaction, `fetch_store_settings`, `PosResult` typed errors, manual civil-date helper (`format_iso`)
  75 | - TS: existing `MockPosApi.save()`/`normalizeState`, `TauriPosApi` invoke wiring, `toStoreSettings` mappers, existing `StoreSettingsSheet` + `CheckoutSheet` + `Receipt` UI
  76 | - UI: Astryx primitives/tokens only (`pos-ui-astryx` skill)
  77 | 
  78 | **Forbidden Scope (Hard Fence):**
  79 | - ❌ No GST-Exclusive toggle, no GST rate/calculation change: GST remains inclusive with the exact same `lineGstPaiseFor` / `previewInvoiceTotals` / Rust gst/cgst/sgst math (display labels only)
  80 | - ❌ No change to discount parsing/bounds, totals formula, FEFO, invoices schema columns, or existing invoice numbers (`INV-0001` legacy rows stay untouched)
  81 | - ❌ No new dependencies (no chrono/time crate; no new npm packages), no new PosApi methods or changes to existing error codes except the additive `invoice_sequence_exhausted`
  82 | - ❌ No changes to b-08 UI issues (#1,#2,#5,#8,#9,#10; theme/color mode, AccountDrawer, Checkout customer picker, receipt On-Khata/customer name)
  83 | - ❌ No changes to GST report CSV headers (`CGST,SGST` stay for accountant exports; only receipt/share/thermal labels gain `Incl.`)
  84 | - ❌ Schema additions limited to: new `invoice_sequences` table + `khata_ledger.invoice_id TEXT` (migration 0008); no other table/column changes
  85 | - ❌ No b-10 licensing/auth work
  86 | 
  87 | **Part–Whole Fragility:**
  88 | - **Migration 0008 + ensure_columns (invalidate):** if migration or the legacy `invoice_id` guard is missing, DB open/checkout fails for the whole app — highest priority; proven by migration-cap + legacy-guard cargo tests.
  89 | - **invoice_sequences atomic increment (invalidate):** a lost/duplicated increment corrupts invoice identity; increment + insert + khata charge must be in the same SQLite transaction; exhaustion must roll back.
  90 | - **FY boundary + prefix normalization (invalidate for numbering):** wrong IST boundary, wrong sequence mapping, or failing to normalize legacy stored prefix makes invoices mis-numbered or blocks checkout; fixed-epoch tests + legacy-prefix test required.
  91 | - **Khata backfill/join (degradable):** if join/backfill is wrong only khata display degrades; checkout and balances remain sound.
  92 | - **Round-off UI parse (degradable):** affects manual-off rounding entry only; auto modes and totals math keep working.
  93 | - **Receipt GST labels (degradable):** display-only; money values unchanged.
  94 | 
  95 | **Allowed File Edits:**
  96 | - `apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql` — new migration (invoice_sequences table, khata_ledger.invoice_id + backfill + index)
  97 | - `apps/pos/src-tauri/src/lib.rs` — MAX_MIGRATION_VERSION 8, ensure_columns guard, prefix validation/normalization, FY/sequence/format helpers, checkout numbering via sequence table, khata charge insert (invoice_id + readable note) + khata read/export join, round-off message, error variant, cargo tests
  98 | - `apps/pos/src-tauri/src/escpos.rs` — thermal receipt `Incl. CGST`/`Incl. SGST` labels
  99 | - `apps/pos/src/services/posApi.ts` — exported FY/sequence/format/prefix helpers, error code, mock numbering via per-FY sequence map, mock khata invoiceId/readable note + normalizeState migration, round-off validation message, types
 100 | - `apps/pos/src/App.tsx` — round-off input label/parse/error (paise), GST Incl. labels in Receipt UI + WhatsApp share text, StoreSettings Invoice Prefix live preview line
 101 | - `apps/pos/tests/b09.spec.ts` (new) + minimal updates to existing tests asserting old behavior: `b031.spec.ts` (round-off entries/messages), `b05.spec.ts` (round-off label, old INV-0001 text), `b07.spec.ts` (prefix `RK-STORE` → `RKSTO`, new invoiceNo format), `b03.spec.ts` (old `INV-0001`/receipt filename assertions), maybe `bridge.spec.ts`/`pos.spec.ts` fixtures only if new format required
 102 | 
 103 | ---
 104 | 
 105 | ## 2. Locked Decisions & Proof Contract
 106 | 
 107 | | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
 108 | |----|----------------------|-----------------|----------------------------|-------------|
 109 | | D1 | #3 Round-off manual input is **paise**: label `"Round-off (paise)"`, integer-only string `^-?\d{1,2}$` parsed directly as integer paise (NO `parseRupeesToPaise`, NO ×100), empty → 0, bounds `-99..=99`; display elsewhere stays ₹ (`fmtSigned`/`rupees`); totals formula unchanged (`total = subtotal - discount + roundOff`). Exact error message in UI + Mock + Rust: `"Round-off must be an integer between -99 and 99 paise"`; code `invalid_amount` | Manual off: enter `50` → preview `Round-off ₹0.50`, total `100000+50`; enter `-50` → `Round-off -₹0.50`; receipt shows `₹0.50`; enter `100` or `0.5` or `abc` → exact error, checkout blocked | Value `50` treated as ₹50 (5000 paise) or rejected; decimals accepted; error text still says `roundOffPaise must be between -99 and 99`; totals change | updated `b031.spec.ts` (fill `50`/`-50`/`100`/`0.5`) + new b09 Playwright + mock property test + cargo round-off bound/message test; `just check` |
 110 | | D2 | #4 GST Option A labels: receipt/share/thermal display strings become `Incl. CGST <amt>` / `Incl. SGST <amt>` in `App.tsx` share text (216-217), Receipt UI (569-570), and `escpos.rs` (161-162); Checkout preview (App.tsx:1221) unchanged; GST report CSV headers unchanged (`CGST,SGST`); all gst/cgst/sgst/total values and inclusive math unchanged (`cgst+sgst==gst`) | Cash checkout → Receipt UI + copied WhatsApp text + escpos print contain `Incl. CGST`/`Incl. SGST` with same amounts; GST CSV still `Invoice No,...,CGST,SGST,Total`; total matches pre-b-09 | Any receipt surface still shows bare `CGST`/`SGST`; any tax/total value differs; Exclusive toggle or CSV header change appears | Playwright b09 receipt+share assertions (modify pos.spec test description/assertion if needed) + escpos unit test asserting output strings + existing cargo GST CSV test (lib.rs:8334) still passes |
 111 | | D3 | #6 Khata invoice identity: migration 0008 adds `khata_ledger.invoice_id TEXT`, backfills `invoice_id = substr(note,9)` for `kind='charge' AND note LIKE 'Invoice %' AND EXISTS(invoices.id = substr(note,9))`, creates index `idx_khata_ledger_invoice_id`; ensure_columns gains guarded `("khata_ledger","invoice_id","ALTER TABLE khata_ledger ADD COLUMN invoice_id TEXT")`; new credit-khata charge INSERTs both `invoice_id` and `note = 'Invoice '` + invoice_no (SQLite string concatenation, double-pipe operator, see §3.2 SQL); Rust `khata_list_core` + `export_khata_statement_csv` read note as `CASE WHEN i.invoice_no IS NOT NULL THEN 'Invoice '` concatenated (same double-pipe operator) `i.invoice_no ELSE k.note END` via LEFT JOIN invoices on k.invoice_id; Mock stores internal `invoiceId` + readable `note` on new charge, normalizeState backfills legacy UUID notes via invoices map, `listKhata` resolves via invoiceId join/fallback; public `KhataEntry` wire fields unchanged | New credit-khata invoice `INV/26-27/AA01` → khata entry note `Invoice INV/26-27/AA01` (no UUID); legacy row `note='Invoice <existing uuid>'` → after migration/list shows readable invoiceNo; legacy note whose invoice missing → original note preserved; payment note unchanged | Raw UUID appears for a new charge or backfilled legacy row; payment notes rewritten; charge insert writes no invoice_id; khata list note diverges from export CSV | cargo tests: `khata_balance_charge_note_readable` (new), legacy backfill migration test, existing khata_list_core tests updated; Playwright b09 khata drawer shows readable invoice number; `legacy_db_ensure_columns_adds_khata_invoice_id` |
 112 | | D4 | #7 Invoice numbering: format `{PREFIX}/{YY}-{YY}/{SEQ}`. FY key computed from UTC epoch in **IST = UTC+05:30** (`+19_800_000 ms`): derive IST year/month, `fy_start = month >= 4 ? year : year - 1`, key `format!("{:02}-{:02}", fy_start % 100, (fy_start + 1) % 100)`. SEQ from 1-based `seq` in `1..=66924`: `n=seq-1; num=(n%99)+1; pair=floor(n/99); c1='A'+floor(pair/26); c2='A'+(pair%26); code=c1+c2+num:02` (1→AA01, 99→AA99, 100→AB01, 66924→ZZ99). Sequence table `invoice_sequences(fy_scope_key TEXT PRIMARY KEY, last_seq INTEGER NOT NULL DEFAULT 0 CHECK(last_seq>=0))`; inside the existing checkout transaction upsert key by `fy_scope_key` (keyed ONLY by FY, not prefix), read new last_seq; if `last_seq > 66924` roll back and return `invoice_sequence_exhausted` with message `"Invoice sequence exhausted for fiscal year"` (TS union + Rust `PosApiErrorCode::InvoiceSequenceExhausted`), 0 invoice/khata rows written; legacy `INV-0001` rows untouched. Mock: persisted `invoiceSequences: Record<string, number>` per FY (migrate old `invoiceSeq` into current FY key on normalize), same format/limit/error | `2026-03-31T18:29:59Z` → key `25-26`; `2026-03-31T18:30:00Z` → `26-27`; DEFAULT prefix + seq 1 → `INV/26-27/AA01`; prefix change `INV`→`STORE` after 2 invoices → `STORE/26-27/AA03`; seq 66924 → `.../ZZ99`; next checkout → `invoice_sequence_exhausted`, invoice count unchanged, DB last_seq stays 66924 | `COUNT(*)+1` still used; prefix change resets to `AA01`; IST boundary off by day (UTC Apr 1 00:00); seq 66925 wraps; error code uppercase or wrong; invoice inserted on exhaustion | cargo tests: `invoice_fy_scope_boundary_ist`, `invoice_sequence_code_aa01_zz99`, `invoice_numbering_prefix_change_continues_seq`, `invoice_sequence_exhausted_rolls_back`, `migrations_apply_with_pragmas_and_version_cap` (cap 8); Playwright b09 mock checkout invoiceNo format + per-FY behavior via seeded clock/localStorage |
 113 | | D5 | #7 Prefix: strict save validator = trim→uppercase; empty→`INV`; else `^[A-Z0-9]{1,5}$`; invalid → `invalid_amount` message `"Invoice prefix must be 1-5 uppercase letters or digits"` (Rust `normalize_invoice_prefix` + TS `parseInvoicePrefix` identical); legacy stored normalization `normalizeStoredInvoicePrefix`: trim→uppercase→keep ASCII alnum→take first 5→empty→`INV` applied on settings read (Rust `fetch_store_settings`/`store_settings_get_core` return normalized; mock `normalizeState`) and checkout prefix resolution; next settings save persists normalized value. UI reuses existing Invoice Prefix TextInput (`App.tsx:656`) and adds live preview line showing `{effectivePrefix}/{currentFyKey}/AA01` (updates as input changes; effectivePrefix = normalizeStoredInvoicePrefix of input) | Legacy stored `RK-STORE` → read returns `RKSTO`; invoice `RKSTO/26-27/AA01`; typing `rkst` → preview `RKST/26-27/AA01`; save `"abcdef"` or `"BAD_PREFIX!"` → exact error, settings unchanged; default settings preview `INV/26-27/AA01` | Legacy stored prefix still renders `RK-STORE/...` or rejects checkout; 6-char prefix accepted; preview stale/absent; save writes raw lowercase/invalid prefix; old `RK-STORE-0001` format persists | cargo `invoice_prefix_settings_roundtrip_and_guards` updated (valid `RKSTO`, invalid 6-char/bad charset), legacy-prefix-read test; Playwright b09 settings preview + save/reload with `RKSTO`; existing b07 D5/D6 updated to `RKSTO` and new format |
 114 | | D6 | Error/code + adapters parity: add only `invoice_sequence_exhausted` (TS union + Rust `PosApiErrorCode::InvoiceSequenceExhausted` snake_case serialization); messages exact per D1/D4/D5; Rust and Mock produce identical invoiceNo, FY key, khata note, and error codes for the same seeded inputs; no other error codes or PosApi signatures change | `serde_json::to_string(InvoiceSequenceExhausted) == "\"invoice_sequence_exhausted\""`; same mock/Rust helper vectors (FY boundary, sequence codes) | Code differs in casing/name; mock uses rupees for round-off while Rust paise; adapters diverge on FY boundary | cargo tests + `just check` + Playwright mock + bridge parity grep in TN |
 115 | | D7 | Existing tests updated only to new contract: `b031.spec.ts` round-off uses paise values (`50`, `-50`, `100`, `0.5`) + new error text; `b05.spec.ts` label `/Round-off \(paise\)/`; `b07.spec.ts` prefix `RK-STORE`→`RKSTO` + invoiceNo regex/derived current FY; `b03.spec.ts`/`b05.spec.ts`/`b07.spec.ts` old `INV-0001` assertions updated to new format derived from current clock (not hard-coded FY); GST report body assertions unchanged; new `tests/b09.spec.ts` covers D1–D5 | full `just verify` exit 0; b09 witnesses pass on 390x844 and 1280x800; old tests still assert their original invariants (only format/label values adapted) | Any old assertion deleted/weakened; test hard-codes a year-dependent FY that breaks on Apr 1; GST CSV header assertion changed | targeted Playwright run `tests/b09.spec.ts` + updated suites, then orchestrator full `just verify` |
 116 | 
 117 | **Hard-Stop BLOCKED Rule:**
 118 | Any task that adds a GST-Exclusive toggle or changes GST/totals math, changes schema beyond `invoice_sequences` + `khata_ledger.invoice_id`, adds a `chrono`/time crate or npm dependency, renames/removes existing error codes or PosApi methods, or touches b-08 UI issues is **BLOCKED** — stop and report to sutra; do not improvise.
 119 | 
 120 | ---
 121 | 
 122 | ## 3. Locked Interfaces & Data Model
 123 | 
 124 | ### 3.1 Unique Identity & Tenant Scope
 125 | - **Invoice identity:** `invoices.id` PK unchanged; `invoices.invoice_no` display identity unique in practice per FY sequence; legacy `INV-0001`.. rows remain as-is and coexist. Single shop (no tenant dimension); `fy_scope_key` is the only scope key for sequence reset.
 126 | - **Khata charge identity:** new `khata_ledger.invoice_id` references `invoices(id)` by value (no FK constraint added, nullable; payment rows NULL); readable note derived via join.
 127 | - **Settings identity:** singleton `store_settings.id='1'`; `invoice_prefix` remains there; effective prefix is always normalized per D5.
 128 | 
 129 | ### 3.2 Core Invariants (Immutable)
 130 | ```ts
 131 | // posApi.ts (signatures frozen by T1):
 132 | export const MAX_INVOICE_SEQ_PER_FY = 66924;
 133 | export const IST_OFFSET_MS = 19_800_000;
 134 | export function normalizeStoredInvoicePrefix(raw: string | undefined): string; // trim|upper|alnum|slice(0,5)|empty->INV
 135 | export function parseInvoicePrefix(raw: string | undefined): string | null;    // strict D5: empty->'INV', else ^[A-Z0-9]{1,5}$ or null
 136 | export function fyScopeKeyFromUtcMs(utcMs: number): string;                    // e.g. '26-27'
 137 | export function sequenceCode(seq: number): string;                             // 1..=66924 -> 'AA01'..'ZZ99'
 138 | export function formatInvoiceNo(prefix: string, fyKey: string, seq: number): string; // `${prefix}/${fyKey}/${sequenceCode(seq)}`
 139 | // PosApiErrorCode gains: 'invoice_sequence_exhausted'
 140 | // KhataEntry public wire fields unchanged: { id; customerId; amountPaise; kind; note; createdAt }
 141 | // Mock internal state may carry invoiceId?: string on khata entries (not required on wire);
 142 | // MockState.invoiceSeq is replaced by invoiceSequences: Record<string, number> (normalizeState migrates legacy invoiceSeq)
 143 | ```
 144 | ```rust
 145 | // lib.rs (signatures frozen by T1):
 146 | pub const MAX_MIGRATION_VERSION: i64 = 8; // was 7
 147 | pub const MAX_INVOICE_SEQ_PER_FY: i64 = 66924;
 148 | pub const IST_OFFSET_SECS: i64 = 19_800;
 149 | pub fn normalize_stored_invoice_prefix(raw: &str) -> String;
 150 | fn normalize_invoice_prefix(raw: &str) -> Result<String, PosApiError>; // strict D5
 151 | pub fn fy_scope_key_from_utc_secs(secs: i64) -> String;
 152 | pub fn sequence_code(seq: i64) -> Result<String, PosApiError>; // 1..=66924 else InvoiceSequenceExhausted
 153 | pub fn format_invoice_no(prefix: &str, fy_key: &str, seq: i64) -> String;
 154 | // PosApiErrorCode gains InvoiceSequenceExhausted (serde snake_case -> "invoice_sequence_exhausted")
 155 | ```
 156 | ```sql
 157 | -- migrations/0008_b09_invoice_fy_khata.sql (exact schema additions)
 158 | CREATE TABLE IF NOT EXISTS invoice_sequences (
 159 |   fy_scope_key TEXT PRIMARY KEY,
 160 |   last_seq INTEGER NOT NULL DEFAULT 0 CHECK (last_seq >= 0)
 161 | );
 162 | ALTER TABLE khata_ledger ADD COLUMN invoice_id TEXT;
 163 | UPDATE khata_ledger
 164 | SET invoice_id = substr(note, 9)
 165 | WHERE kind = 'charge' AND note LIKE 'Invoice %'
 166 |   AND EXISTS (SELECT 1 FROM invoices WHERE id = substr(note, 9));
 167 | CREATE INDEX IF NOT EXISTS idx_khata_ledger_invoice_id ON khata_ledger(invoice_id);
 168 | ```
 169 | ```rust
 170 | // ensure_columns gains 16th entry:
 171 | ("khata_ledger", "invoice_id", "ALTER TABLE khata_ledger ADD COLUMN invoice_id TEXT")
 172 | ```
 173 | Round-off rules unchanged from b-03.1 D4: `round_off_paise < -99 || > 99` or non-safe-integer rejected `invalid_amount`; total formula `subtotal - discount + roundOff` unchanged.
 174 | 
 175 | ### 3.3 Swappable Adapters (the only seams that may differ)
 176 | | Adapter | Interface | Implementation Location |
 177 | |---------|-----------|------------------------|
 178 | | `InvoiceNumbering` | `formatInvoiceNo(prefix, fyKey, seq)` + per-FY sequence increment inside checkout tx | Rust `checkout_core` using `invoice_sequences` upsert/select; Mock `MockPosApi.checkout` using `invoiceSequences` map |
 179 | | `KhataInvoiceNote` | khata charge stores invoice_id + readable note; reads join/resolve invoiceNo | Rust `khata_ledger.invoice_id` insert + LEFT JOIN in `khata_list_core`/`export_khata_statement_csv`; Mock internal invoiceId + `listKhata` resolution |
 180 | | `ReceiptLabels` | receipt/share/thermal label strings `Incl. CGST`/`Incl. SGST` | `App.tsx` share + Receipt UI; `escpos.rs`; totals unchanged |
 181 | | `RoundOffInput` | UI paise integer input → checkout `roundOffPaise` | `App.tsx` CheckoutSheet (manual off); mock/Rust validation & error messages |
 182 | 
 183 | ### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
 184 | | Failure Mode | Where | Typed Error / Fail-Closed Behavior |
 185 | |--------------|-------|-----------------------------------|
 186 | | **Uninitialized** | No `invoice_sequences` row for the current FY (fresh DB or new FY on Apr 1) | Upsert inserts `last_seq = 1` in the same tx; first invoice seq 1 → `AA01`. Mock missing key → next = 1. Settings row absent → prefix `INV` (existing) |
 187 | | **Expired/Deleted** | Khata legacy note references invoice id absent from invoices; or legacy stored prefix no longer matches strict rule | Display falls back to stored `note` (no crash, no rewrite); stored legacy prefix normalizes via `normalize_stored_invoice_prefix` (`RK-STORE`→`RKSTO`) instead of blocking checkout |
 188 | | **Forbidden Combinations** | (a) seq would exceed 66924; (b) invalid settings prefix save (`BAD_PREFIX!`, `ABCDEF`, non-ASCII); (c) fractional/out-of-range/unsafe manual round-off; (d) GST report headers vs receipt labels | (a) rollback tx, `invoice_sequence_exhausted` "Invoice sequence exhausted for fiscal year", 0 rows written; (b) `invalid_amount` "Invoice prefix must be 1-5 uppercase letters or digits", settings unchanged; (c) `invalid_amount` "Round-off must be an integer between -99 and 99 paise", checkout blocked; (d) report CSV remains `CGST,SGST` while receipt surfaces use `Incl.`; neither changes math |
 189 | 
 190 | ---
 191 | 
 192 | ## 4. Boundary Contracts & Limits
 193 | 
 194 | ### 4.1 Internal Seam Invariants (unchanged unless listed)
 195 | | Boundary | Precondition | Postcondition | Max Bound | Typed Error |
 196 | |----------|--------------|---------------|-----------|-------------|
 197 | | `checkout` (numbering) | Valid cart, payment, round-off; existing checks unchanged | In one tx: `invoice_sequences[fy_scope_key]` incremented; `invoice_no = {prefix}/{fy}/{seqCode}`; invoice inserted; khata charge (if credit_khata) includes invoice_id + readable note; totals/math unchanged | 66924 invoices/FY; invoice_no ≤ 16 chars (prefix≤5 + 1 + 5 + 1 + 4) | `invoice_sequence_exhausted`, plus existing errors unchanged |
 198 | | `khata_list` / khata export | Rows exist | `note` = `Invoice <invoice_no>` when invoice_id joins; else stored note; payment notes unchanged; wire fields unchanged | same row count | existing (`not_found`, ...) |
 199 | | `store_settings_update` (prefix) | Prefix strict-valid or empty→INV; None keeps stored | Persisted prefix normalized/strict; other settings merge unchanged; read always returns canonical prefix | 5 chars `[A-Z0-9]` | `invalid_amount` |
 200 | | Receipt/share/thermal render | invoice data | `Incl. CGST`/`Incl. SGST` labels; amounts identical to pre-b-09 | unchanged 58mm layout | none (display) |
 201 | | Manual round-off input | integer string -99..99; empty=0 | integer paise passed to preview/checkout; display in ₹; totals unchanged formula | 99 | `invalid_amount` |
 202 | 
 203 | ### 4.2 Untrusted Input Bounds
 204 | | Input | Parser / Guard | Max Bound | Error Path |
 205 | |-------|----------------|-----------|------------|
 206 | | Manual round-off UI | trim; empty→0; must match `^-?\d{1,2}$`; integer -99..=99; decimal/letters/unsafe rejected | 99 paise | `invalid_amount` "Round-off must be an integer between -99 and 99 paise" (UI inline; mock/Rust same message) |
 207 | | Manual round-off API/checkout | safe integer, -99..=99 (existing b-03.1 D4 bound unchanged) | 99 paise | `invalid_amount` same message |
 208 | | Invoice prefix (new save) | trim→uppercase; empty→"INV"; else `^[A-Z0-9]{1,5}$` | 5 chars | `invalid_amount` "Invoice prefix must be 1-5 uppercase letters or digits" |
 209 | | Legacy stored prefix | `normalize_stored_invoice_prefix`: trim→uppercase→ASCII alnum only→take first 5→empty→"INV" | output 1..=5 chars | never errors (fail-closed canonicalization) |
 210 | | FY scope key | derived from clock only (UTC ms/secs + 19_800_000/19_800), format `^\d{2}-\d{2}$` | 5 chars | deterministic helper; no user input |
 211 | | Sequence number | 1..=66924; next > 66924 rejected before invoice insert | 66924 | `invoice_sequence_exhausted` "Invoice sequence exhausted for fiscal year" |
 212 | | Khata charge note | generated `'Invoice ' + invoice_no` (≤ 24 chars); legacy backfill only matches 36-char invoice id after `Invoice ` prefix | generated ≤24 | no error; fallback stored note |
 213 | 
 214 | ### 4.3 Exact Typed Errors (additive only)
 215 | ```ts
 216 | export type PosApiErrorCode =
 217 |   | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
 218 |   | 'not_found' | 'empty_cart' | 'customer_required'
 219 |   | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers'
 220 |   | 'not_implemented' | 'printer_not_configured'
 221 |   | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict'
 222 |   | 'invoice_sequence_exhausted';   // NEW in b-09
 223 | ```
 224 | Rust mirror: `PosApiErrorCode::InvoiceSequenceExhausted` (serde snake_case → `invoice_sequence_exhausted`). No other code changes. Exact messages locked above; UI surfaces inline, never toast.
 225 | 
 226 | ### 4.4 Environment Assumptions (Each with Check/Fallback)
 227 | | Assumption | Check / Fallback |
 228 | |------------|------------------|
 229 | | Migration 0008 applies fresh + v7; MAX_MIGRATION_VERSION 8; cap test updated | `cargo test migrations_apply_with_pragmas_and_version_cap` + `legacy_db_ensure_columns_adds_khata_invoice_id` fail closed |
 230 | | SQLite UPSERT/CHECK supported | cargo checkout tests on in-memory sqlx; failure blocks delivery |
 231 | | IST fixed +05:30, no DST; boundary epochs correct | fixed-epoch tests Rust + TS (`25-26` at 18:29:59Z, `26-27` at 18:30:00Z) |
 232 | | Existing legacy invoice numbers preserved; new format only for new invoices | cargo legacy test seeds `INV-0001` row, checks unchanged and new invoice uses new format |
 233 | | No new dependencies (chrono/time/npm) | cargo check / lockfile diff empty; blocked otherwise |
 234 | | Astryx build+doctor + Playwright at both viewports | `npm run build && npx astryx doctor --built dist` + targeted/full Playwright fail closed |
 235 | 
 236 | ---
 237 | 
 238 | **Handoff:** §§1–4 drafted from b-09 scout + verified architect paste-back (user decisions: #3 paise input, #7 5-char alnum prefix + legacy normalization, #6 legacy backfill+join). `@pramana` produced `.agent/skill/billing-numbering-verify/SKILL.md` (verify_triage triggered) → Goldfish R1 PASS (direct agy) → human `approve` received → `@mimansa` factoring in §5 below. No worker before Goldfish PASS + approve (satisfied).
 239 | 
 240 | ---
 241 | 
 242 | ## 5. Factored Execution Tasks
 243 | 
 244 | Factoring note (shared-file constraint): T2 (Rust) and T3 (TS API) are disjoint and may run in parallel after T1; T4 (App UI) depends on T3's exported helpers and is chained after T3; T5 (tests) depends on all implementation slices; TN is the zero-write seam check. Per-task verify pair = the task's Run Command in the YAML/table + `.agent/skill/billing-numbering-verify/SKILL.md` (T2/T3/T5), plus `.agent/skill/pos-ui-astryx/SKILL.md` for T4 UI styling. Existing test suites are oracle-locked: forbidden to T2–T4, editable only by T5 (`allowed_paths` includes pos.spec.ts/property.spec.ts/bridge.spec.ts per Goldfish N2). The verify skill's full Run Command (`cargo test --lib` + `tests/b09.spec.ts`) is the final composite; slice verify columns are the cheap per-slice subsets (T2 cargo, T3/T4 tsc, T5 targeted Playwright, TN build+doctor+seam greps).
 245 | 
 246 | Packet timeout note (B1 resolution): `build-audit-packet.py` enforces a 120s per-command ceiling, while the full 5-suite Playwright T5 command (`tests/b09.spec.ts tests/b031.spec.ts tests/b03.spec.ts tests/b05.spec.ts tests/b07.spec.ts`) takes ~233s. The packet gate command for T5 is therefore the fast deterministic subset `tests/b09.spec.ts tests/b031.spec.ts`; the full 5-suite command was run by the orchestrator outside the packet: **125 passed, 1 skipped, exit 0 (233s)**, and full `just verify` is run by the orchestrator outside the packet (exit 0 recorded at close).
 247 | 
 248 | | ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
 249 | |----|-------|------|------------|---------------|----------------|
 250 | | T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (`fyScopeKeyFromUtcMs`, `sequenceCode`, `formatInvoiceNo`, `normalizeStoredInvoicePrefix`, Rust mirrors, error `invoice_sequence_exhausted`, schema 0008 DDL, `invoice_sequences` key-only-by-FY rule); test oracles locked; no file writes | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
 251 | | T2_impl_rust | Rust backend: migration 0008 (invoice_sequences table, khata_ledger invoice_id + backfill + index); MAX_MIGRATION_VERSION 8 + ensure_columns guard; FY/sequence/format/prefix helpers; checkout numbering via invoice_sequences in same tx + `invoice_sequence_exhausted`; khata charge insert + list/export join; round-off message; escpos Incl. CGST/SGST labels; cargo tests D1/D2/D3/D4/D5/D6 incl. fixed-epoch boundary, seq vectors, exhaustion rollback, migration cap 8, legacy guard + backfill | isolated | T1_interface_lock | apps/pos/src-tauri/src/lib.rs, apps/pos/src-tauri/src/escpos.rs, apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql | `bash -c 'cd apps/pos/src-tauri && cargo test --lib'` |
 252 | | T3_impl_posapi_ts | TS API/mock layer: exported helpers (`normalizeStoredInvoicePrefix`, strict `parseInvoicePrefix` 1-5 alnum, `fyScopeKeyFromUtcMs`, `sequenceCode`, `formatInvoiceNo`, `MAX_INVOICE_SEQ_PER_FY`), `invoice_sequence_exhausted` code, MockPosApi per-FY `invoiceSequences` map + legacy `invoiceSeq` migration, mock khata invoiceId readable note/normalize resolve, round-off validation message, settings prefix normalize/read | isolated | T1_interface_lock | apps/pos/src/services/posApi.ts | `bash -c 'cd apps/pos && npx tsc --noEmit'` |
 253 | | T4_impl_app | App UI: CheckoutSheet manual round-off input relabel `Round-off (paise)` integer parse + exact error; GST Incl. labels in Receipt UI + WhatsApp share text (D2 sites); StoreSettings Invoice Prefix reuse existing input + live preview line `{effectivePrefix}/{currentFyKey}/AA01`; no other components | isolated | T1_interface_lock, T3_impl_posapi_ts | apps/pos/src/App.tsx | `bash -c 'cd apps/pos && npx tsc --noEmit'` |
 254 | | T5_b09_tests | Playwright mock witnesses: new `tests/b09.spec.ts` for D1 (paise input/error/receipt), D2 (Incl. labels UI+share), D3 (khata readable invoiceNo), D4 (invoiceNo format/FY/prefix change), D5 (settings preview/save/reload RKSTO); minimal updates b031/b05/b07/b03/pos/property/bridge where old round-off entries, label, prefix `RK-STORE`, or `INV-0001` expectations contradict new contract; keep all original invariants. T5 also landed one T3 persistence correction in `posApi.ts` (`normalizeState` restores `invoiceSequences` instead of `{}`), recorded in allowed_paths because T5 depends on T3 | isolated | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app | apps/pos/tests/b09.spec.ts, apps/pos/tests/b031.spec.ts, apps/pos/tests/b03.spec.ts, apps/pos/tests/b05.spec.ts, apps/pos/tests/b07.spec.ts, apps/pos/tests/pos.spec.ts, apps/pos/tests/property.spec.ts, apps/pos/tests/bridge.spec.ts, apps/pos/src/services/posApi.ts | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b031.spec.ts'` |
 255 | | TN_integration_seam | Cross-slice seam (zero-write): just check + build/doctor + deterministic greps for schema 0008, cap 8, error code, helper names in Rust/TS, Incl. labels, Round-off (paise); full `just verify` run by orchestrator outside packet | shared | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b09_tests | [] | `just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "invoice_sequences" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q "khata_ledger ADD COLUMN invoice_id" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q "MAX_MIGRATION_VERSION: i64 = 8" apps/pos/src-tauri/src/lib.rs && grep -q "InvoiceSequenceExhausted" apps/pos/src-tauri/src/lib.rs && grep -q "fy_scope_key_from_utc_secs" apps/pos/src-tauri/src/lib.rs && grep -q "format_invoice_no" apps/pos/src-tauri/src/lib.rs && grep -q "Incl. CGST" apps/pos/src-tauri/src/escpos.rs && grep -q "invoice_sequence_exhausted" apps/pos/src/services/posApi.ts && grep -q "fyScopeKeyFromUtcMs" apps/pos/src/services/posApi.ts && grep -q "formatInvoiceNo" apps/pos/src/services/posApi.ts && grep -q "normalizeStoredInvoicePrefix" apps/pos/src/services/posApi.ts && grep -q "Round-off (paise)" apps/pos/src/App.tsx && grep -q "Incl. CGST" apps/pos/src/App.tsx` |
 256 | 
 257 | ---
 258 | 
 259 | **Status:** SPEC (Goldfish R1 PASS + human approve; §5 factored, lint-spec PASS; T2–T5+TN implemented; full Playwright suite 125 passed/1 skipped exit 0; full `just verify` exit 0; audit R1 NEEDS FIXES — B2 pos.spec paise fixed, B1 timeout resolved via fast packet gate + full run evidence, H2 mock stock-order bug fixed with regression test, H3 share-text test added; fresh audit R2 pending).
````

## .agent/plan/b-09-goldfish.md
```
   1 | # Goldfish Audit: b-09
   2 | Verdict: PASS
   3 | Static Linter: NOT CONFIGURED
   4 | Round: 1
   5 | 
   6 | ## Blocking Defects (Must Fix Before Worker)
   7 | - None
   8 | 
   9 | ## Non-Blocking Notes
  10 | - N1 [Check 1 | D3]: D3 prose writes `'Invoice ' + i.invoice_no` inside `CASE WHEN ...`; SQLite `+` is arithmetic (`0`), so implementation must use `'Invoice ' || i.invoice_no` (or Rust `format!`).
  11 | - N2 [Check 5/6 | §1/§5 & Verify Skill]: `billing-numbering-verify/SKILL.md` passes (31 lines, ≤15 rules, 5 trust laws, single Run Command); §5 factoring is pending `@mimansa`—when factoring, keep `pos.spec.ts` (#3/#4/#7) and `property.spec.ts` (if asserting round-off text) in the test slice `allowed_paths`, and keep a final `just verify` seam check.
  12 | 
  13 | ## Seam & Proof Readiness
  14 | - Locked Interfaces Verified Against Scout: YES
  15 | - Counterexamples & Failure Absences Complete: YES
  16 | - Isolated Write Paths & Seam Reassembly Sound: YES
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

## .agent/plan/b-08-audit-packet.md
```
[SKIPPED: 348023 bytes exceeds 200000 limit]
```

## .agent/plan/b-08-audit.md
```
   1 | # Audit Receipt: b-08
   2 | Verdict: PASS
   3 | Round: 1
   4 | 
   5 | ## Blocking Findings (Must Fix)
   6 | - None
   7 | 
   8 | ## Hygiene Findings (Logged Follow-Up)
   9 | - H1 [Check #2]: `apps/pos/tests/b08.spec.ts:155-160` verifies `hk-color-mode='bogus'` fallback preserving `hk-theme`, but omits the reverse `hk-theme='bogus'` test case (`apps/pos/src/main.tsx:41` enforces it).
  10 | - H2 [Check #2]: `tests/pos.spec.ts` (cited in D3 Enforced By) and full `just verify` are not in the packet (explicitly deferred to orchestrator outside packet per spec §5 `TN_integration_seam`).
  11 | 
  12 | ## Verification Evidence Summary
  13 | - Spec vs. Impl Drift: ZERO
  14 | - Locked Decisions Enforced: 6/6 (all §5 tasks T1–T6 + TN exit=0)
  15 | - Test-Hygiene Linter: NOT CONFIGURED (manual packet check PASS: 0 shadowed dups, 0 empty passes, 0 sleeps)
  16 | - Property Tests: N/A
  17 | - Integration Harnesses: `just check` (exit=0), `npm run build && npx astryx doctor --built dist` (25 pass/0 warn/0 fail, exit=0), `VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts` (51 passed/3 viewport-skipped, exit=0)
  18 | 
  19 | Verdict: PASS
```

## .agent/plan/b-08-goldfish.md
```
   1 | # Goldfish Audit: b-08
   2 | Verdict: PASS
   3 | Static Linter: NOT CONFIGURED
   4 | Round: 2
   5 | 
   6 | ## Blocking Defects (Must Fix Before Worker)
   7 | - None
   8 | 
   9 | ## Non-Blocking Notes
  10 | - N1 [Section 3.2]: `interface ThemeContextValue = {` has an extraneous `=` in TypeScript syntax; write `interface ThemeContextValue {` or `type ThemeContextValue = {` when locking T1.
  11 | 
  12 | ## Seam & Proof Readiness
  13 | - Locked Interfaces Verified Against Scout: YES
  14 | - Counterexamples & Failure Absences Complete: YES
  15 | - Isolated Write Paths & Seam Reassembly Sound: YES
```

## .agent/plan/b-08-scout.md
```
   1 | # B-08 Scout Digest — Pure UI & Layout Fixes (Stage-0, explore, read-only)
   2 | Repo: /home/m/hal-khata | Prior b-07b DONE (`.agent/plan/INDEX.md`)
   3 | 
   4 | **App structure:** `apps/pos/src/App.tsx` ≈1980 lines (single file). Components: `App` 269–473, `Receipt` 486–573, `StoreSettingsSheet` 575–723, `BillScreen` 725–1019, `CheckoutSheet` 1021–1215, `InventoryScreen` 1223–1521, `CustomersScreen` 1580–1739, `HistoryScreen` 1757–1821, `AccountDrawer` 1823–1980. Types: `services/posApi.ts`. Themes: `astryx-themes.ts` (stone/y2k). Entry: `main.tsx` (persists theme in `localStorage['hk-theme']`). No CSS files; inline styles + Astryx tokens. Tests: `tests/*.spec.ts`. Skill: `.agent/skill/pos-ui-astryx/SKILL.md`.
   5 | 
   6 | ## #1 AccountDrawer — `App.tsx` 1823–1980
   7 | Collapsibles ALL `defaultIsOpen`: Google Drive Sync 1865, Offline Backup 1913, Insights 1937, Store Settings 1945, CA Reports 1961. No single-open gating. Drive status badge exists inside collapsible 1871–1874 ("Not connected" warning) but not in header. Raw Client ID `TextInput` at 1878 (shows `clientId`, needs hide/dedupe).
   8 | - Change: all 5 open-by-default → collapsed-by-default + only-one-open; add header Drive badge; hide/dedupe Client ID.
   9 | - Tests: `b07.spec.ts` 346–361 "D16 account drawer: 5 collapsible sections…" (expects sections visible; update for collapsed default).
  10 | - Risk: edits `AccountDrawer` only (frontend); shares `App.tsx` file with others but disjoint logic.
  11 | 
  12 | ## #2 Checkout Customer Picker — `App.tsx` 1021–1215 (`CheckoutSheet`)
  13 | Combobox `Selector` 1172–1179 (live filter via `customerQuery` 1170 — already present). `"+ Add new customer"` Button 1184 sits after duplicate selected-customer `Text` 1180–1182 (Selector label already shows `name — balance`).
  14 | - Change: move `"+ Add new customer"` above the customer Selector; remove duplicate selected-customer `Text` 1180–1182; keep inline combobox + live filtering.
  15 | - Tests: `b07.spec.ts` 290–312 "D13 checkout combobox search…"; `pos.spec.ts` 32–51 khata checkout uses combobox.
  16 | - Risk: `CheckoutSheet` shared with #5 → NOT disjoint; sequence #2 before #5 or treat as shared seam.
  17 | 
  18 | ## #5 58mm Thermal Receipt — `App.tsx` 486–573 (`Receipt`)
  19 | Badge always `"Paid"` variant=success at 540. Payment line shows raw `invoice.paymentMode` at 554 (would print `"credit_khata"`). No customer name shown.
  20 | - **SEAM CHECK `customerName`: ABSENT from DTO** (`Invoice` `posApi.ts` 189–193 has only `customerId?: string`; MockPosApi builds Invoice 1255–1259 with `customerId` only; name helper exists only in `HistoryScreen` 1769). **But addable frontend-only**: `CheckoutSheet` has `customers` prop 1022 + `selectedCustomer` 1051–1053; `HistoryScreen` has `customers` 1758 + `invoice.customerId` lookup → pass name into `Receipt`. NO PosApi/Rust/schema change → **NOT deferred to b-09**.
  21 | - Change: badge `"Paid"` always → `"On Khata"` badge when `credit_khata`; format `credit_khata`→`"Credit-Khata"`; show customer name.
  22 | - Tests: `pos.spec.ts` 15–21 receipt CGST/SGST; `b05.spec.ts` 127–140; `b07.spec.ts` 332–344 D15 history receipt.
  23 | - Risk: shares `CheckoutSheet`+`Receipt` with #2 → sequence.
  24 | 
  25 | ## #8 Decouple Theme (Stone/Y2K) from Color Mode (Light/Dark) — `main.tsx` 18–67, `App.tsx` 269–270/349–356, `astryx-themes.ts` 1–17
  26 | **No Color Mode control exists in frontend today** (grep: zero `colorMode` wiring; `main.tsx` passes no `mode` to `<Theme>` → Astryx default `'system'`). Only Theme stone/y2k, persisted `localStorage['hk-theme']` (`main.tsx` 38–59). No Rust/`store_settings` theme column (`StoreSettings` `posApi.ts` 59–76) → zero-Rust safe.
  27 | - Orchestrator check (post-scout): both `@astryxdesign/theme-stone` and `theme-y2k` export `colorModes: readonly ["light","dark"]`, and Astryx `<Theme>` accepts `mode='light'|'dark'|'system'` → independent Light/Dark color mode is frontend-only feasible via `mode` prop + separate persisted key.
  28 | - Tests: `b07.spec.ts` 69–78 D5 theme toggle persists stone/y2k.
  29 | - Risk: touches `main.tsx`+`App.tsx`; disjoint logic from #1.
  30 | 
  31 | ## #9 Bottom scroll padding on empty Cart — `App.tsx` 904–943 (`BillScreen`)
  32 | Empty-cart `Text` at 907; Held Bills heading `"Hold Bills (0/3)"` at 946. No bottom padding → held-bills row can clip at viewport bottom when cart empty.
  33 | - Change: add bottom scroll padding so `Hold Bills (0/3)` fully visible when cart empty.
  34 | - Tests: `pos.spec.ts` 97–144; `b05.spec.ts` 216–236 (clipping pattern to replicate).
  35 | 
  36 | ## #10 Stock/Inventory table — `App.tsx` 1322–1345 (mobile cards) + 1347–1367 (desktop `Table`)
  37 | Desktop table has no container-width constraint, headers/prices wrap, buttons fixed `size="lg"`.
  38 | - Change: constrain container width; nowrap headers/prices; responsive button sizing on wide screens (1280x800).
  39 | - Tests: `b07.spec.ts` 240–254 D11; `pos.spec.ts` 128–136.
  40 | 
  41 | ## Verify approach
  42 | Reuse `.agent/skill/pos-ui-astryx/SKILL.md` (Astryx primitives first, 44px tap targets, cards-mobile/tables-desktop, `npm run build && npx astryx doctor --built dist`, verify at 390x844 and 1280x800). Playwright e2e per issue (extend `b07.spec.ts`/`pos.spec.ts` patterns, new `b08.spec.ts`). Zero-Rust scope → `just check` (tsc) + Playwright, no cargo.
  43 | **Blockers/notes:** #2/#5 share `CheckoutSheet`+`Receipt` (sequence, not parallel); all issues touch single `App.tsx` → mimansa factoring must respect shared-file seam.
```

## .agent/plan/b-08-spec.md
````
   1 | ---
   2 | batch_id: "b-08"
   3 | status: "DONE"
   4 | rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
   5 | scout_digest: ".agent/plan/b-08-scout.md"
   6 | referenced_skills: [".agent/skill/pos-ui-astryx/SKILL.md"]
   7 | verify_triage: "exempt:pure-frontend UI/layout only — no conserved state, concurrency, hostile input, migration, auth, or numeric/totals changes; receipt badge is display-only on existing paymentMode"
   8 | term_bindings:
   9 |   theme: "Astryx visual theme slug 'stone' | 'y2k' (hk-theme); independent of color mode"
  10 |   color_mode: "Astryx <Theme mode> 'light' | 'dark' (hk-color-mode); orthogonal to theme — changing one never changes the other"
  11 |   on_khata: "receipt badge label shown iff invoice.paymentMode === 'credit_khata'; display-only, no totals/ledger change (b-09 owns ledger display)"
  12 |   valid: "a persisted hk-theme/hk-color-mode value exactly matching its allowed slug set ('stone'|'y2k', 'light'|'dark'); anything else fails closed to the default"
  13 |   lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
  14 |   atomic: "the T2 slice lands the App.tsx context type and main.tsx provider/<Theme mode> wiring together so no intermediate non-compiling state is dispatched; not a database transaction"
  15 | assumptions:
  16 |   - "Both installed Astryx themes export colorModes ['light','dark'] | check/fallback: @astryxdesign/theme-stone/dist + theme-y2k/dist .d.ts verified colorModes readonly ['light','dark']; if mode='dark' renders light tokens, astryx doctor + visual check fail closed at gate"
  17 |   - "localStorage available for hk-theme/hk-color-mode | check/fallback: existing try/catch in-memory fallback in main.tsx retained; unavailable storage -> defaults stone/light, toggle still works in-memory"
  18 |   - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects verified at targeted b08 run startup"
  19 |   - "customerName resolvable frontend-only at every Receipt call site | check/fallback: CheckoutSheet selectedCustomer (App.tsx 1051-1053) and HistoryScreen customers+customerId lookup (1758/1769) per scout; unresolved/absent -> renders 'Walk-in' (existing App.tsx 1769 wording, locked by D4)"
  20 | tasks:
  21 |   - id: T1_interface_lock
  22 |     mode: shared
  23 |     priority: primary
  24 |     depends_on: []
  25 |     allowed_paths: []
  26 |     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
  27 |     verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  28 |   - id: T2_theme_wiring
  29 |     mode: isolated
  30 |     priority: primary
  31 |     depends_on: [T1_interface_lock]
  32 |     allowed_paths: ["apps/pos/src/main.tsx", "apps/pos/src/App.tsx"]
  33 |     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
  34 |     verify: "just check"
  35 |   - id: T3_account_drawer
  36 |     mode: isolated
  37 |     priority: primary
  38 |     depends_on: [T1_interface_lock, T2_theme_wiring]
  39 |     allowed_paths: ["apps/pos/src/App.tsx"]
  40 |     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
  41 |     verify: "just check"
  42 |   - id: T4_checkout_receipt
  43 |     mode: isolated
  44 |     priority: primary
  45 |     depends_on: [T1_interface_lock, T3_account_drawer]
  46 |     allowed_paths: ["apps/pos/src/App.tsx"]
  47 |     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
  48 |     verify: "just check"
  49 |   - id: T5_bill_inventory_layout
  50 |     mode: isolated
  51 |     priority: primary
  52 |     depends_on: [T1_interface_lock, T4_checkout_receipt]
  53 |     allowed_paths: ["apps/pos/src/App.tsx"]
  54 |     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
  55 |     verify: "just check"
  56 |   - id: T6_b08_e2e_tests
  57 |     mode: isolated
  58 |     priority: primary
  59 |     depends_on: [T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout]
  60 |     allowed_paths: ["apps/pos/tests/b08.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/b03.spec.ts", "apps/pos/tests/b04.spec.ts", "apps/pos/tests/b05.spec.ts"]
  61 |     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/App.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
  62 |     verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts'"
  63 |   - id: TN_integration_seam
  64 |     mode: shared
  65 |     priority: primary
  66 |     depends_on: [T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout, T6_b08_e2e_tests]
  67 |     allowed_paths: []
  68 |     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
  69 |     verify: "just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q \"hk-color-mode\" apps/pos/src/main.tsx && grep -q \"mode={colorMode}\" apps/pos/src/main.tsx && grep -q \"toggleColorMode\" apps/pos/src/App.tsx && grep -q \"customerName\" apps/pos/src/App.tsx && grep -q \"On Khata\" apps/pos/src/App.tsx && ! grep -q \"customerName\" apps/pos/src/services/posApi.ts"
  70 | ---
  71 | 
  72 | ## 1. Context, Scope Fence & Fragility
  73 | 
  74 | **Target Module:** `apps/pos` frontend only — `src/App.tsx` (single ~1980-line file: `Receipt` 486–573, `CheckoutSheet` 1021–1215, `BillScreen` 725–1019, `InventoryScreen` 1223–1521, `AccountDrawer` 1823–1980), `src/main.tsx` (theme wiring 18–67), tests under `tests/`. Issues #1, #2, #5, #8, #9, #10 from the b-08 batch definition.
  75 | 
  76 | **Allowed Dependencies:**
  77 | - Astryx primitives/tokens only (`pos-ui-astryx` skill): no raw hex/px, no new CSS files, ≥44px tap targets preserved
  78 | - Existing frontend state: `ThemeContext` (`currentTheme`/`toggleTheme`, App.tsx 269–270), CheckoutSheet `customers`/`selectedCustomer`, HistoryScreen customer lookup
  79 | - Astryx `<Theme mode>` prop (`'light'|'dark'`) — both stone/y2k export `colorModes: ["light","dark"]` (verified post-scout)
  80 | 
  81 | **Forbidden Scope (Hard Fence):**
  82 | - ❌ ZERO Rust: no `src-tauri/**`, no migrations, no schema, no `store_settings` change
  83 | - ❌ ZERO PosApi contract change: no `services/posApi.ts` edits — `Invoice` DTO unchanged (no `customerName` field added)
  84 | - ❌ No billing math: totals, GST split, round-off, khata ledger semantics untouched (b-09 owns #3/#4/#6/#7)
  85 | - ❌ No new dependencies, no theme-package changes (`astryx-themes.ts` is generated — do not hand-edit)
  86 | 
  87 | **Part–Whole Fragility:**
  88 | - **`App.tsx` shared file (invalidate sequencing):** all six issues edit one file; #2 and #5 share `CheckoutSheet`+`Receipt`. Mimansa must sequence slices, never dispatch parallel same-file edits.
  89 | - **Receipt (degradable):** a badge/name display bug degrades printed/preview receipts only; checkout totals and persistence remain sound.
  90 | - **`main.tsx` theme wiring (degradable):** a color-mode wiring fault must fail closed to Stone/Light, never unstyled app (existing fail-closed pattern, main.tsx 38–45).
  91 | 
  92 | **Allowed File Edits:**
  93 | - `apps/pos/src/App.tsx` — AccountDrawer accordions+header badge (#1), CheckoutSheet picker order/dedupe (#2), Receipt badge/payment-format/customer-name display (#5), Cart bottom padding (#9), Inventory desktop table sizing (#10), theme/color-mode settings controls (#8)
  94 | - `apps/pos/src/main.tsx` — independent color-mode state + `<Theme mode>` wiring, persisted `hk-color-mode` (#8)
  95 | - `apps/pos/tests/b08.spec.ts` — new e2e file for #1/#2/#5/#8/#9/#10 witnesses
  96 | - `apps/pos/tests/b07.spec.ts` — minimal updates only where D16 collapsed-default contradicts old expectations (owned by the e2e slice)
  97 | - `apps/pos/tests/b03.spec.ts`, `apps/pos/tests/b04.spec.ts`, `apps/pos/tests/b05.spec.ts` — minimal expand-before-interact updates ONLY where the D1 collapsed-default (or D5 header controls) changed visibility paths (added post-audit: orchestrator full `just verify` gate found 12 such failures in these suites; test-only adaptation, zero prod change)
  98 | 
  99 | ---
 100 | 
 101 | ## 2. Locked Decisions & Proof Contract
 102 | 
 103 | | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
 104 | |----|----------------------|-----------------|----------------------------|-------------|
 105 | | D1 | AccountDrawer: all 5 collapsibles collapsed by default; single-open (opening one closes others). Drawer header shows Drive status badge with pinned texts: connected iff `googleEmail` present → `"Drive connected"` (success variant), else `"Not connected"` (existing 1871–1874 wording, warning variant). Raw Client ID input hidden when connected (shown only in the not-connected setup state, preserving connect function) | Open drawer → all sections collapsed, header badge visible; open "Store Settings" → only it open; connect state shows no Client ID field | Any section open by default, two sections open at once, wrong badge text/variant, Client ID visible while connected, or connect flow loses its input when disconnected | Playwright b08: drawer open → sections collapsed → open two sequentially → assert only latest open; header badge exact text+variant both states; Client ID visibility both states |
 106 | | D2 | CheckoutSheet: `+ Add new customer` button rendered ABOVE the Customer Selector; duplicate selected-customer `Text` (1180–1182) removed (Selector label `name — balance` is the single display); live filtering via existing `customerQuery` unchanged | Checkout with customers → Add button precedes combobox in DOM/visual order; selecting a customer shows name exactly once | Add button below selector, selected customer text duplicated, or live filter broken | Playwright b08 (extends b07 D13 pattern b07.spec.ts 290–312): order assertion + type-to-filter narrows options + non-duplication: selected customer's name occurs exactly once in CheckoutSheet text after selection |
 107 | | D3 | Receipt: iff `invoice.paymentMode === 'credit_khata'`, badge = `"On Khata"` (non-success variant) and payment line renders `"Credit-Khata"`; otherwise badge `"Paid"` success and payment line unchanged. No totals/GST/discount values change | Credit-khata checkout → receipt badge "On Khata", payment line "Credit-Khata", no "Paid"; cash checkout → "Paid" | credit_khata receipt shows green "Paid" or raw `credit_khata`; any money value differs from pre-change | Playwright b08: khata checkout receipt assertions + cash counter-witness; existing pos.spec.ts 15–21 CGST/SGST receipt test still passes |
 108 | | D4 | Receipt shows customer name display-only: `Receipt` gains optional `customerName?: string` prop; resolved frontend-only at EACH Receipt call site from the already-loaded `customers` list by `invoice.customerId` — HistoryScreen via its existing lookup (1769) and the BillScreen post-checkout receipt (App.tsx ~875; BillScreen already receives `customers` prop ~747). Scout correction (T4 evidence): CheckoutSheet has NO Receipt call site, so `selectedCustomer?.name` wiring is replaced by call-site resolution — same prop/interface, same witness, no DTO change; absent/unresolved → receipt renders the line `"Walk-in"` (existing App.tsx 1769 wording — ONE locked behavior, supersedes any omit-line reading). `Invoice` DTO and PosApi unchanged | Khata checkout for "Asha Rao" → receipt shows "Asha Rao"; walk-in/unresolved receipt shows "Walk-in" and never crashes | Name required from DTO (compile error), stale name from previous bill, walk-in receipt shows blank/error, or line omitted | `just check` (tsc) + Playwright b08 khata + walk-in receipt tests asserting exact "Walk-in" text |
 109 | | D5 | Theme vs Color Mode decoupled: `ThemeContext` gains `colorMode: 'light'|'dark'` + `toggleColorMode`; `main.tsx` holds independent state persisted at `localStorage['hk-color-mode']` (default `'light'`, fail-closed), passes `mode={colorMode}` to `<Theme>` independent of `hk-theme`; settings surface shows two separate controls (Stone/Y2K theme, Light/Dark color mode); toggling either never alters the other | Set Dark → reload → still Dark + previous theme; switch theme → color mode unchanged; switch mode → theme unchanged | Shared key/toggle (theme switch resets mode), mode not persisted, `mode` prop unwired (DOM stays light), or corrupted slug crashes | Playwright b08: set mode dark → reload persists → switch theme → mode still dark → switch mode → theme still y2k/stone; **DOM effect asserted**: computed `--color-background-body` (or themed surface background) differs between light and dark at same theme; corrupted `hk-color-mode='bogus'` → light default rendered, `hk-theme='bogus'` → stone (other key preserved); extends b07 D5 (69–78) without breaking it |
 110 | | D6 | Layout: (#9) empty-Cart scroll container gains bottom padding via Astryx spacing token (`var(--spacing-*)`, no raw px) so `Hold Bills (0/3)` is fully visible at 390x844; (#10) desktop Inventory table sits in a width-constrained Astryx container (max-width from size/spacing token, table width < viewport at 1280x800), header+price cells `whiteSpace: 'nowrap'`, action buttons KEEP `size="lg"` so height comes from the theme token `--size-element-lg: 2.8rem` (=44.8px, main.tsx 18–34) — no raw px anywhere (pos-ui-astryx); only button width/flex may adapt responsively. Mobile card layout unchanged | 390x844 empty cart → Hold Bills heading fully in viewport; 1280x800 inventory → no header/price wrapping, table narrower than viewport, buttons ≥44px tall | Hold Bills clipped, wrapped prices mid-number, tap targets <44px, raw px/hex introduced, or mobile layout regresses | Playwright b08: (#9) bounding-box visibility at 390x844 (b05.spec.ts 216–236 pattern); (#10) at 1280x800 assert computed `whiteSpace === 'nowrap'` on header/price cells, table `boundingBox().width < viewport.width`, every action button `boundingBox().height >= 44`; b07 D11 (240–254) still passes; `astryx doctor` purity gate |
 111 | 
 112 | **Hard-Stop BLOCKED Rule:**
 113 | Any task forcing a `posApi.ts`/Rust/schema change (incl. adding `customerName` to the `Invoice` DTO instead of the display-only prop in D4), changing totals/GST/round-off math, or hand-editing `astryx-themes.ts` is **BLOCKED** — stop and report to sutra; do not improvise. This keeps b-08 frontend-only for the b-09 contract batch.
 114 | 
 115 | ---
 116 | 
 117 | ## 3. Locked Interfaces & Data Model
 118 | 
 119 | ### 3.1 Unique Identity & Tenant Scope
 120 | - No data-model change. Display identity only: `Invoice` DTO, `StoreSettings`, loaders all unchanged.
 121 | - Persistence additions are frontend-only localStorage keys: existing `hk-theme` (`'stone'|'y2k'`) + new `hk-color-mode` (`'light'|'dark'`). No server/DB copy.
 122 | 
 123 | ### 3.2 Core Invariants (Immutable)
 124 | ```ts
 125 | // App.tsx / main.tsx additions (signatures frozen by T1):
 126 | type ColorMode = 'light' | 'dark';                 // default 'light'
 127 | // SEAM (locked): main.tsx ThemedApp is the SOLE owner of both states + localStorage.
 128 | // App.tsx consumes ONLY via ThemeContext — it never reads hk-theme/hk-color-mode directly.
 129 | type ThemeContextValue = {
 130 |   currentTheme: PosThemeSlug; toggleTheme: () => void;       // existing (hk-theme)
 131 |   colorMode: ColorMode; toggleColorMode: () => void;         // NEW: flips light<->dark, persists hk-color-mode
 132 | };
 133 | // main.tsx render seam (exact wiring):
 134 | //   <ThemeContext.Provider value={{ currentTheme, toggleTheme, colorMode, toggleColorMode }}>
 135 | //     <Theme theme={currentTheme === 'y2k' ? posThemeY2k : posThemeStone} mode={colorMode}>
 136 | //       <App /></Theme></ThemeContext.Provider>
 137 | // init fns: initThemeSlug (existing) + initColorMode (NEW, same fail-closed try/catch, default 'light')
 138 | // Receipt props gain (display-only, optional):
 139 | { invoice: Invoice; products: Product[]; storeSettings: StoreSettings; customerName?: string }
 140 | const paymentLabel = (m: string) => m === 'credit_khata' ? 'Credit-Khata' : m; // receipt payment line only
 141 | ```
 142 | ```ts
 143 | // Unchanged (frozen): PosApi interface, Invoice DTO (customerId only), StoreSettings,
 144 | // MAX_* bounds, all error codes — grep-verifiable zero-diff in services/posApi.ts + src-tauri/
 145 | ```
 146 | 
 147 | ### 3.3 Swappable Adapters (the only seams that may differ)
 148 | | Adapter | Interface | Implementation Location |
 149 | |---------|-----------|------------------------|
 150 | | `ReceiptCustomerName` | `customerName?: string` prop → display line | Call-site resolution by `invoice.customerId` from loaded `customers`: HistoryScreen lookup (1769) + BillScreen post-checkout receipt (~875, `customers` prop ~747) — frontend resolution only |
 151 | | `ThemeSelection` | `hk-theme` ↔ stone/y2k | main.tsx `initThemeSlug`/`toggleTheme` (existing) |
 152 | | `ColorModeSelection` | `hk-color-mode` ↔ `<Theme mode>` | main.tsx new state + `mode` prop (b-08 #8) |
 153 | 
 154 | ### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
 155 | | Failure Mode | Where | Fail-Closed Behavior |
 156 | |--------------|-------|----------------------|
 157 | | **Uninitialized** | localStorage empty/unavailable for `hk-color-mode` | Default `'light'` (existing try/catch pattern); theme defaults Stone. Never throws, never unstyled |
 158 | | **Corrupted/Invalid** | `hk-color-mode` ∉ {`light`,`dark`} or `hk-theme` ∉ {`stone`,`y2k`} (tampered/legacy value) | Fail closed per-key: invalid mode → `'light'`, invalid theme → `'stone'`; the other key's valid value is preserved. Never throws, never unstyled |
 159 | | **Expired/Deleted** | Receipt for invoice whose `customerId` no longer resolves | `customerName` undefined → renders `"Walk-in"` (D4 locked wording); receipt still renders |
 160 | | **Forbidden Combinations** | (a) `credit_khata` + missing customer already blocked upstream by checkout (b-07 rule, unchanged). (b) Theme/color-mode toggles in any order. (c) AccountDrawer two sections open | (a) No b-08 change. (b) Orthogonal: each toggle writes only its own key; no combined invalid state exists. (c) Impossible by construction: single `openSection` state (D1) — opening a section replaces, never adds; asserted in D1 Enforced By |
 161 | 
 162 | ---
 163 | 
 164 | ## 4. Boundary Contracts & Limits
 165 | 
 166 | ### 4.1 Internal Seam Invariants (unchanged unless listed)
 167 | | Boundary | Precondition | Postcondition | Max Bound | Typed Error |
 168 | |----------|--------------|---------------|-----------|-------------|
 169 | | `Receipt` render | invoice + products (+ optional customerName) | Badge/payment-line labels per D3/D4; all money lines identical to pre-b-08 | 58mm thermal width (existing) | none new (display only) |
 170 | | `checkout` (display seam only) | existing rules unchanged | Receipt receives resolved name from already-loaded `customers` | — | unchanged (`empty_cart`, `not_found`, ...) |
 171 | | `Theme`/`ThemeContext` | `hk-theme`, `hk-color-mode` any valid/invalid/missing values | stone/y2k × light/dark compose independently (4 combos) | 2 themes × 2 modes | none (fail-closed defaults) |
 172 | | `AccountDrawer` collapsibles | drawer open | 0 sections open initially; ≤1 open at any time | 5 sections | none |
 173 | 
 174 | ### 4.2 Untrusted Input Bounds
 175 | No new user input in b-08. Existing inputs (customer search query, Client ID when shown in setup state) keep current handling/bounds. No §4.2 parser table — explicitly out of scope; any new input field is BLOCKED per Hard-Stop.
 176 | 
 177 | ### 4.3 Exact Typed Errors (additive only)
 178 | None. `PosApiErrorCode` union unchanged (verify: zero diff in `posApi.ts`, `src-tauri/`).
 179 | 
 180 | ### 4.4 Environment Assumptions (Each with Check/Fallback)
 181 | | Assumption | Check / Fallback |
 182 | |------------|------------------|
 183 | | Stone + Y2K both render dark mode via `<Theme mode>` | Post-scout `.d.ts` evidence (`colorModes: ["light","dark"]` both); runtime dark visual check at gate — if dark tokens absent, D5 BLOCKED back to sutra, not papered over |
 184 | | localStorage available in Playwright | existing try/catch; persistence test fails closed if unavailable |
 185 | | Playwright projects 390x844 + 1280x800 exist | `playwright.config.ts` verified at targeted run startup |
 186 | | Astryx doctor gate | `npm run build && npx astryx doctor --built dist` fails delivery closed |
 187 | 
 188 | ---
 189 | 
 190 | **Handoff:** §§1–4 drafted from b-08 scout digest. `@pramana` triage: `exempt` (reuse `pos-ui-astryx`). Goldfish Round 2 PASS (direct agy toolcall, blocking: 0) → human `approve` received → `@mimansa` factoring in §5 below. No worker before this §5 lint PASS + per-task verify pairing (Step 6).
 191 | 
 192 | ---
 193 | 
 194 | ## 5. Factored Execution Tasks
 195 | 
 196 | Factoring note (shared-file constraint): T3/T4/T5 all edit `apps/pos/src/App.tsx` and are chained `depends_on` in sequence (T2 → T3 → T4 → T5) — same-file slices NEVER dispatch in parallel. T2 spans `main.tsx`+`App.tsx` because the §3.2 seam is atomic (context type in App.tsx, provider+`<Theme mode>` in main.tsx; splitting them leaves a non-compiling intermediate). The only parallel-safe pair is T6 (tests) — and it depends on all impl slices by design (failing-test-first is satisfied inside T6 against landed behavior; impl slices are witnesses-grepped at TN). Per-task verify = the cited `pos-ui-astryx` skill Run Commands (`just check`, Playwright viewports, build+doctor at T1/TN).
 197 | 
 198 | | ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
 199 | |----|-------|------|------------|---------------|----------------|
 200 | | T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (ThemeContextValue + colorMode/toggleColorMode seam, Receipt `customerName?` prop, `paymentLabel` credit_khata mapping, hk-color-mode key); zero-diff fence on `posApi.ts` + `src-tauri/**` recorded. No file writes. | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
 201 | | T2_theme_wiring | #8 Theme⊥Color-Mode wiring: App.tsx ThemeContext gains `colorMode`/`toggleColorMode` (+fail-closed default `'light'`); main.tsx owns both states, persists `hk-color-mode`, passes `mode={colorMode}` to `<Theme>` per §3.2 seam; header cluster shows two independent controls (existing theme button App.tsx ~350 + NEW Light/Dark button). Invalid slugs fail closed per-key (D5). | isolated | T1_interface_lock | apps/pos/src/main.tsx, apps/pos/src/App.tsx | `just check` |
 202 | | T3_account_drawer | #1 AccountDrawer only: 5 collapsibles → single-open state, collapsed by default; header Drive badge (`"Drive connected"` success / `"Not connected"` warning per D1); Client ID input only in not-connected setup state. No other App regions touched. | isolated | T1_interface_lock, T2_theme_wiring | apps/pos/src/App.tsx | `just check` |
 203 | | T4_checkout_receipt | #2+#5 shared seam (one slice — CheckoutSheet owns both): move `+ Add new customer` above Selector, delete duplicate selected-customer Text (D2); Receipt badge `On Khata` + payment line `Credit-Khata` iff `credit_khata` else unchanged (D3); `customerName?` prop wired at HistoryScreen lookup; BillScreen post-checkout call-site wiring completes in T5 (same slice chain, BillScreen region) per D4 scout correction, unresolved renders `"Walk-in"`. DTO/PosApi untouched. | isolated | T1_interface_lock, T3_account_drawer | apps/pos/src/App.tsx | `just check` |
 204 | | T5_bill_inventory_layout | #9+#10 layout: BillScreen Cart bottom padding via spacing token so `Hold Bills (0/3)` visible empty-cart at 390x844 (D6#9); InventoryScreen desktop Table width-constrained container, header/price `nowrap`, buttons keep `size="lg"` (token `--size-element-lg` ≥44px, no raw px) (D6#10). Mobile cards untouched. | isolated | T1_interface_lock, T4_checkout_receipt | apps/pos/src/App.tsx | `just check` |
 205 | | T6_b08_e2e_tests | Playwright witnesses for D1–D6 in new `tests/b08.spec.ts` (390x844 + 1280x800 projects): drawer collapsed/single-open/badge/Client-ID, checkout order+non-duplication+live filter, receipt On-Khata/Credit-Khata/customer-name/Walk-in (+cash counter-witness), theme⊥mode persistence+DOM-mode+corrupted-slug fallback, cart padding visibility, inventory nowrap/width/height assertions. Minimal `b07.spec.ts` updates only where D16 collapsed-default aged out; b07 D5/D11/D13/D15 patterns preserved. | isolated | T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout | apps/pos/tests/b08.spec.ts, apps/pos/tests/b07.spec.ts | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts'` |
 206 | | TN_integration_seam | Cross-slice wiring: main.tsx `mode={colorMode}`+`hk-color-mode` ↔ App.tsx context/drawer/checkout/receipt/layout ↔ e2e compose; zero-diff fence proves `customerName` absent from `posApi.ts` (and by §1 fence, `src-tauri/**` untouched — orchestrator runs full `just verify` outside packet). Zero-write seam check. | shared | T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout, T6_b08_e2e_tests | [] | `just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "hk-color-mode" apps/pos/src/main.tsx && grep -q "mode={colorMode}" apps/pos/src/main.tsx && grep -q "toggleColorMode" apps/pos/src/App.tsx && grep -q "customerName" apps/pos/src/App.tsx && grep -q "On Khata" apps/pos/src/App.tsx && ! grep -q "customerName" apps/pos/src/services/posApi.ts` |
 207 | 
 208 | ---
 209 | 
 210 | **Status:** DONE — Goldfish R2 PASS + human approve; §5 factored (T1-T6+TN, App.tsx slices sequential; T5 follow-up corrected by T6 audit: header nowrap via Astryx plugin hook); `lint-spec` PASS; full `just verify` exit 0; b-08 audit PASS (direct agy).
````

## .agent/plan/b-09-architect-verify.md
```
   1 | # b-09 Architect Paste-Back — Repo Verification (orchestrator, 2026-12-24)
   2 | 
   3 | Source: google-ai-search PASTE-BACK (b-09). Checked against /home/m/hal-khata repo state after b-08 DONE.
   4 | 
   5 | ## A. #3 Round-off — REJECTED premise; recommendation conflicts with locked b-03.1 D4
   6 | 
   7 | - Gemini claim: "No parseRupeesToPaise exists — input is used raw as paise." **FALSE.**
   8 |   - `apps/pos/src/App.tsx:137` `function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }`
   9 |   - `apps/pos/src/App.tsx:1070` `const roundOffPaise = roundOff.trim() === "" ? 0 : parseRupeesToPaise(roundOff);`
  10 |   - Input label `App.tsx:1216` "Round-off (₹)" + `inputMode="decimal"`.
  11 |   - Existing tests `apps/pos/tests/b031.spec.ts:138-163`: fill "1" → rejected; fill "0.50" → accepted, receipt Total ₹28.50; negative -0.50 accepted.
  12 |   - `tests/property.spec.ts:204-238` asserts |roundOffPaise| <= 99 accepted.
  13 |   - Locked decision `.agent/plan/b-03.1-spec.md` D4: |round_off_paise| < 100 (reject ≥ ₹1); formula total = subtotal - discount + roundOff.
  14 | - Therefore Gemini's recommended Option 1 ("Round-off (paise)", integer-only input) **regresses locked b-03.1 D4 + UX + tests**; Option 2 (₹ input parsed to paise ±0.99) is ALREADY implemented.
  15 | - Real mismatch = error/validation text speaks paise while UI asks ₹:
  16 |   - `App.tsx:1111` "Round-off too large (roundOffPaise must be between -99 and 99)"
  17 |   - `posApi.ts:1171` "roundOffPaise must be between -99 and 99"
  18 |   - `lib.rs:2195` same string.
  19 | - Recommended lock: keep ₹ decimal input + parseRupeesToPaise + ±99 paise bound; fix error text to ₹ range in all 3 layers; optional tighten >2 decimal rejection. Needs user confirm.
  20 | 
  21 | ## B. #6 Khata invoice identity — ACCEPTED with implementation notes
  22 | 
  23 | - Verified: `migrations/0001_init.sql:37-45` khata_ledger has no invoice_id/FK; note TEXT.
  24 | - Raw UUID writes: `posApi.ts:1264` `note: \`Invoice ${invoice.id}\``; `lib.rs:2533-2534` `format!("Invoice {invoice_id}")`.
  25 | - UI displays note verbatim `App.tsx:1734`.
  26 | - Proposed Option 3 (nullable `invoice_id TEXT` + `note = "Invoice " + invoice_no` + read join) is implementable.
  27 |   - Migration 0008 must CREATE invoice_sequences + ALTER khata_ledger ADD invoice_id; ensure_columns guard adds legacy col (pattern lib.rs:1306-1335).
  28 |   - Rust reads: `khata_list_core` lib.rs:1820 / KhataRow lib.rs:792-810; report `export_khata_statement_csv` lib.rs:3826-3865 also reads note — must use join there too for readable numbers.
  29 |   - Mock: KhataEntry state/listKhata posApi.ts:1083-1096 + normalizeState.
  30 |   - Open: legacy rows backfill (`UPDATE khata_ledger SET invoice_id = substr(note,9) WHERE note LIKE 'Invoice %' AND EXISTS (SELECT 1 FROM invoices WHERE id = substr(note,9))`) so legacy UUID notes also display readable via join; otherwise legacy rows keep raw UUIDs.
  31 | 
  32 | ## C. #7 Numbering + FY scope — ACCEPTED sequence/FY design, CONFLICTS on prefix validation
  33 | 
  34 | - Verified current: mock `posApi.ts:1254-1256` `${invoicePrefix}-${padStart(4,'0')}`; Rust `lib.rs:2352-2354` COUNT(*)+1, `lib.rs:2372` `{prefix}-{:04}`; prefix parse `posApi.ts:802-806` regex `^[A-Z0-9][A-Z0-9-]{0,15}$` (b-07b §4.2); migration 0007; `MAX_MIGRATION_VERSION = 7` lib.rs:19; migration test asserts 7 lib.rs:6018; ensure_columns 15 cols lib.rs:1306-1335; no sequence table/FY columns.
  35 | - No migration 0008 yet; must bump MAX_MIGRATION_VERSION → 8 and update cap test.
  36 | - `AA01..ZZ99` math verified: 26*26*99 = 66924; seq=66924 → n=66923, num=(66923%99)+1=99, pair=675 → 'Z','Z' → ZZ99. Regex given matches 01..99. Acceptable.
  37 | - Error code naming CONFLICT: Gemini says `INVOICE_SEQUENCE_EXHAUSTED`; repo codes are snake_case lowercase (`PosApiErrorCode` `#[serde(rename_all="snake_case")]` lib.rs:47-67; TS union posApi.ts:10-15 e.g. `invalid_amount`, `max_customers`). Lock as `invoice_sequence_exhausted` / Rust `InvoiceSequenceExhausted`.
  38 | - Prefix validation CONFLICT: Gemini recommends `^[A-Z0-9]{1,5}$` + clamp legacy on save. Existing locked b-07b §4.2 regex allows hyphens & 16 chars; b07 tests use "RK-STORE" (`tests/b07.spec.ts:191,197,212,221` expecting `RK-STORE-0001`). Need decision:
  39 |   - (A) Adopt `^[A-Z0-9]{1,5}$` (invoice no ≤16 chars: 5 + "/" + "26-27" + "/" + 4 = 16), normalize stored legacy prefixes on load/save (strip non-alnum, uppercase, truncate 5, empty→INV), update b07 tests to ≤5-char prefix e.g. RKSTO; or
  40 |   - (B) Keep existing prefix regex `^[A-Z0-9][A-Z0-9-]{0,15}$`, allow invoice numbers >16 chars; b07 tests keep RK-STORE; or
  41 |   - (C) Other user rule.
  42 | - GST Rule 46 (max 16 chars) not repo-verified here (no web/tvly available); treat as external constraint motivating (A).
  43 | - Time: `now_iso()` lib.rs:895-897 = UTC seconds via SystemTime; mock `new Date().toISOString()` UTC. Fixed IST=UTC+05:30 (+19_800_000 ms) consistent for both; define pure helper `fy_scope_key_from_utc_ms` + `sequence_code` in Rust & TS; boundary test: 2026-03-31T18:29:59Z → FY 25-26; 2026-03-31T18:30:00Z → FY 26-27.
  44 | - Legacy invoice rows (`INV-0001`) untouched; tests asserting `INV-0001` in b03/b05/b07/pos etc must update to new format (date-sensitive: default prefix INV, FY from current clock e.g. `INV/26-27/AA01`; tests should derive FY or regex).
  45 | - Mock state: `invoiceSeq` (posApi.ts:788,838,938) must become per-FY map (`invoiceSequences`) or equivalent persisted in localStorage; normalizeState must migrate/handle absence.
  46 | 
  47 | ## D. GST (#4) — stale open question
  48 | - b-08 did NOT add Incl. labels; they remain to do in b-09 Option A: App.tsx share text 216-217, Receipt UI 569-570, escpos.rs 161-162 bare CGST/SGST; Checkout preview App.tsx:1221 already "Incl. CGST ... Incl. SGST"; GST report CSV headers posApi.ts:1525 + lib.rs:3783 bare `CGST,SGST` (decide include Incl. there too). GST calc already inclusive: posApi.ts:251-252, 748-764; lib.rs:2280-2287; invariants posApi.ts:1206, lib.rs:2347.
  49 | - customerName on 58mm receipt already done in b-08 (App.tsx Receipt prop + BillScreen/HistoryScreen call sites); no b-09 work.
```

## .agent/plan/b-09-audit.md
```
   1 | # Audit Receipt: b-09
   2 | Verdict: NEEDS FIXES
   3 | Round: 1
   4 | 
   5 | ## Blocking Findings (Must Fix)
   6 | - B1 [Check #2]: Missing/failing Playwright verification evidence — `b-09-spec.md` §5 `T5_b09_tests` and §2 D1–D5, D7 require passing Playwright tests, but `b-09-audit-packet.md:8894-8900` (`task_verify_T5_b09_tests`) failed with `exit=-1` (`TIMEOUT after 120s`). -> Fix: Resolve the Playwright timeout and re-run `tests/b09.spec.ts tests/b031.spec.ts tests/b03.spec.ts tests/b05.spec.ts tests/b07.spec.ts` plus `just verify` to `exit=0`.
   7 | - B2 [Check #1/#2]: Stale round-off contract in existing test — `b-09-spec.md` §2 D1/D7 and §5 `T5_b09_tests` require updating `pos.spec.ts` for paise round-off input, but `b-09-audit-packet.md:8178` (`apps/pos/tests/pos.spec.ts:152`) still fills `"0.50"` into `Round-off` and expects `Total ₹25.50` (`b-09-audit-packet.md:8181`), which fails against `apps/pos/src/App.tsx:1121-1127,1231` (`b-09-audit-packet.md:3100-3105,3210`). -> Fix: Update `apps/pos/tests/pos.spec.ts:152` to integer paise `"50"`.
   8 | 
   9 | ## Hygiene Findings (Logged Follow-Up)
  10 | - H1 [Check #1]: `apps/pos/src-tauri/src/lib.rs` source and diff were omitted from the packet (`b-09-audit-packet.md:790` diff truncated after uncommitted b-08 packet; `b-09-audit-packet.md:2395` `[SKIPPED: 404497 bytes exceeds 200000 limit]`), though `cargo test --lib` (71 passed) and `TN_integration_seam` greps exited 0.
  11 | - H2 [Check #1/#4]: `MockPosApi.checkout` (`apps/pos/src/services/posApi.ts:1270-1320`, `b-09-audit-packet.md:5380-5431`) mutates in-memory `batches[].qtyRemaining` and `products[].stockQty` before checking `next > MAX_INVOICE_SEQ_PER_FY` (unpersisted since `this.save()` is skipped, but leaves in-memory mock stock decremented on exhaustion).
  12 | - H3 [Check #2]: `apps/pos/tests/b09.spec.ts:63-70` (`b-09-audit-packet.md:7718-7725`) verifies Receipt UI `Incl. CGST`/`Incl. SGST` labels but omits a WhatsApp share text assertion (`buildReceiptText`, `App.tsx:226-227`) cited in D2 `Enforced By`.
  13 | 
  14 | ## Verification Evidence Summary
  15 | - Spec vs. Impl Drift: 1 blocking mismatch in visible scope (`pos.spec.ts:152`); `lib.rs` diff/source omitted from packet
  16 | - Locked Decisions Enforced: Rust/TS-compile 7/7 (`cargo test --lib` 71/71 exit=0, `just check` exit=0); Playwright 0/7 (`T5_b09_tests` exit=-1 TIMEOUT)
  17 | - Test-Hygiene Linter: NOT CONFIGURED (`AGENTS.md:84`; manual check of visible packet tests: 0 shadowed dups, 0 empty passes, 0 sleeps)
  18 | - Property Tests: N/A (not run in packet)
  19 | - Integration Harnesses: `cargo test --lib` (exit=0, 71 passed), `just check` (exit=0), `npm run build && npx astryx doctor --built dist` (exit=0, 25 pass/0 warn/0 fail), `TN_integration_seam` (exit=0), `T5_b09_tests` (exit=-1 TIMEOUT)
  20 | 
  21 | Verdict: NEEDS FIXES
```

## .agent/roles/google-ai-search.md
````
   1 | # Role: google-ai-search (external free research brain)
   2 | 
   3 | Purpose: costly web-search / architecture exploration runs in Google AI Mode
   4 | (free, effectively unlimited on this machine). OpenCode (paid/limited tokens)
   5 | only *verifies* the returned evidence against this repo and turns it into a
   6 | spec. You paste prompts there, paste answers back here.
   7 | 
   8 | Model routing (user-defined, pick in Google AI Mode):
   9 | - **Hydrogen** — default: search + reasoning + architecture comparison.
  10 | - **Neon** — quick factual lookups only (versions, dates, one API fact).
  11 | - **Helium** — optional deep/long synthesis when Hydrogen's answer is thin.
  12 | 
  13 | Loop:
  14 | 1. OpenCode gives you a `TASK` box. Paste it verbatim into Google AI Mode.
  15 | 2. Paste back **only** its `PASTE-BACK` section (keep it short — that is the
  16 |    token saving).
  17 | 3. Say `verify this` here. OpenCode checks claims against repo/official docs,
  18 |    rejects hallucinations, and locks usable parts into `.agent/plan/`.
  19 | 
  20 | ---
  21 | 
  22 | ## 1. Paste-once role prompt (first message in a new AI Mode chat)
  23 | 
  24 | ```text
  25 | ROLE: google-ai-search — a research engine, not a human expert and not a coder.
  26 | You will receive TASK boxes about the "Hal-Khata" project: an offline-first POS
  27 | for Indian kirana shops. Stack: Tauri 2 + Rust (sqlx/SQLite, integer paise
  28 | money, append-only stock/khata ledgers) + React/Astryx frontend, Playwright
  29 | tests, Android APK target, UPI QR payments, ESC/POS printing, Google Drive
  30 | backup. No backend budget; single shop, possibly 1-2 devices.
  31 | 
  32 | RULES:
  33 | 1. SEARCH the web for every factual claim (current year is 2026). Prefer
  34 |    official docs, release notes, and primary sources over blogs/SEO.
  35 | 2. Cite each load-bearing claim with a source URL. No URL = mark it UNVERIFIED.
  36 | 3. Never invent APIs, versions, prices, limits, or quotes. If unsure, say so.
  37 | 4. Separate FACTS (with citations) from INFERENCE (your reasoning) explicitly.
  38 | 5. Give options as a comparison table: approach | cost | complexity |
  39 |    offline/Android fit | failure mode. End with ONE recommendation + why.
  40 | 6. Flag risks, licensing, privacy, and lock-in. Note what would change the
  41 |    recommendation.
  42 | 7. Output budget: total answer <= 1200 words. Put the compact PASTE-BACK
  43 |    block (see task) LAST, self-contained, <= 400 words.
  44 | 8. Do not write application code unless the task explicitly asks for a snippet.
  45 | ```
  46 | 
  47 | ## 2. Task templates (OpenCode fills these in)
  48 | 
  49 | Search task: `QUESTION: <one precise question> + CONSTRAINTS: <stack, budget,
  50 | offline, dates> + SOURCES: official docs only.`
  51 | 
  52 | Architecture task: `PROBLEM: <failure scenario> + CURRENT DESIGN: <paste the
  53 | relevant repo facts> + CONSTRAINTS: <scale, budget, devices> + DECIDE: <the
  54 | choice to lock> + compare 2-3 approaches, recommend one, list open questions.`
  55 | 
  56 | ## 3. Ready-to-run first task (paste this now)
  57 | 
  58 | ```text
  59 | TASK (architecture + search):
  60 | PROBLEM: Hal-Khata is offline-first, one SQLite database per device, backup
  61 | via Google Drive/manual file. If one shop later uses TWO devices (billing
  62 | counter + owner phone), what breaks: stock ledger, khata dues, invoice
  63 | numbering, settings? 
  64 | SEARCH (2026, official/project sources preferred): how do small offline-first
  65 | POS/ledger apps actually sync — append-only event ledger merge, per-entity
  66 | last-write-wins, CRDT libraries for SQLite, or a tiny hosted SQLite sync
  67 | service? Prices/limits of hosted options, Android/Tauri fit, conflict UX.
  68 | CONSTRAINTS: no backend budget to start, paise-integer money must never
  69 | diverge silently, invoice numbers must never collide, works fully offline.
  70 | DECIDE: the simplest safe sync design for 2 devices, and what to build FIRST
  71 | vs defer. List the top 3 unknowns I must verify in my own repo/codebase.
  72 | 
  73 | PASTE-BACK (<=400 words): recommendation in 3 lines; comparison table;
  74 | top risks; citations (title + URL per claim); OPEN QUESTIONS list.
  75 | ```
  76 | 
  77 | ## 4. Architect mode (replaces the old CLI architect — no agy)
  78 | 
  79 | The Architect used to be an OpenCode agent launching `agy`; it is deleted.
  80 | Now the architect runs here, exactly like search tasks above:
  81 | 
  82 | 1. OpenCode (or `explore`) produces the scout digest + verification recipes.
  83 | 2. You paste into Google AI Mode (Hydrogen): the role prompt below, then the
  84 |    scout digest, `AGENTS.md`, and `.agent/plan/INDEX.md` contents (AI Mode
  85 |    cannot read your disk — you must paste the text).
  86 | 3. Paste back only its `PASTE-BACK` block; say `verify this`.
  87 | 4. OpenCode checks it against the repo, fixes hallucinations, and only then
  88 |    writes `.agent/plan/<batch-id>-spec.md`. The AI Mode architect never
  89 |    marks a batch DONE and never writes code.
  90 | 
  91 | Paste-once architect prompt:
  92 | 
  93 | ```text
  94 | ROLE: architect for Hal-Khata (offline-first Tauri+Rust/SQLite POS, React
  95 | Astryx frontend, integer paise money). You are a contract/spec architect,
  96 | not a coder. From the pasted scout digest + guidelines ONLY: lock Sections
  97 | 1-4 of a spec — scope/forbidden scope, numbered decisions (each with a
  98 | verifiable acceptance check), locked interfaces verbatim, failure cases.
  99 | Resolve ambiguities fail-closed; separate core invariants from swappable
 100 | adapters; flag anything the digest does not answer as OPEN QUESTION.
 101 | No invented APIs/signatures. <=1200 words total.
 102 | PASTE-BACK (<=400 words, this is all I will forward): decisions table
 103 | (id | decision | acceptance check), locked interfaces, open questions.
 104 | ```
 105 | 
 106 | ## 5. When you paste back
 107 | 
 108 | Paste the whole `PASTE-BACK` block, nothing else. Long raw AI Mode dumps cost
 109 | the tokens this role exists to save.
````

## .agent/skill/billing-numbering-verify/SKILL.md
```
   1 | ---
   2 | name: billing-numbering-verify
   3 | description: Concrete verification playbook for b-09 round-off paise input, inclusive GST receipt labels, khata invoice number identity, and FY-scoped invoice numbering (Rust sqlx + Mock parity).
   4 | ---
   5 | 
   6 | # Billing-Numbering Verification Playbook
   7 | 
   8 | ## Scope, Freshness & Budget
   9 | - **Applies To:** `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/src/escpos.rs`, `apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql`, `apps/pos/src/services/posApi.ts`, `apps/pos/src/App.tsx`, `apps/pos/tests/b09.spec.ts` (b-09 spec D1–D7)
  10 | - **Invalidate When:** migration 0008, `ensure_columns`, `invoice_sequences` upsert, FY/sequence helpers, prefix normalization, khata charge/read query, or receipt label strings change
  11 | - **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib && cd .. && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts'`
  12 | - **Budget Cap:** deterministic cases only; timeout 300s — halt with VERIFIER_TIMEOUT if exceeded
  13 | - **Determinism & Isolation:** in-memory/temp SQLite per test via existing helpers; fixed UTC epochs (2026-03-31T18:29:59Z / 18:30:00Z), fixed prefix `INV`/`RKSTO`; Playwright mock clears localStorage per test
  14 | 
  15 | ## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
  16 | 1. **Failing-Check First:** write each boundary/Playwright test first and confirm it fails against pre-b-09 code before implementing.
  17 | 2. **Fixture & Harness Setup:** existing in-memory sqlx + `run_migrations` helpers; fixed epoch injection via pure helpers `fy_scope_key_from_utc_secs`/`fyScopeKeyFromUtcMs` (no chrono dependency); Playwright mock `VITE_POS_MODE=mock`.
  18 | 3. **Mandatory Invariants, Weak Properties & Absences:**
  19 |    - **Round-off (D1):** manual off input `50` → 50 paise, `100`/`0.5`/`abc` rejected `invalid_amount` with exact message "Round-off must be an integer between -99 and 99 paise" in UI+Mock+Rust; totals formula unchanged.
  20 |    - **GST labels (D2):** Receipt UI, WhatsApp share text, and escpos output contain `Incl. CGST`/`Incl. SGST`; gst/cgst/sgst/total values unchanged; GST CSV headers remain `CGST,SGST`.
  21 |    - **Khata identity (D3):** new credit-khata charge stores `invoice_id` + readable `note = 'Invoice ' + invoiceNo`; legacy `Invoice <uuid>` row backfills and reads readable via join/fallback; payment notes unchanged.
  22 |    - **FY/numbering (D4):** fixed epochs give `25-26`/`26-27`; seq vectors 1→`AA01`, 99→`AA99`, 100→`AB01`, 66924→`ZZ99`, 66925→`invoice_sequence_exhausted`; prefix change mid-FY continues sequence; legacy `INV-0001` unchanged; exhaustion transaction writes 0 invoice rows and no khata charge.
  23 |    - **Prefix (D5):** strict save `^[A-Z0-9]{1,5}$` (empty→`INV`) else exact error; legacy stored `RK-STORE` normalizes to `RKSTO`; preview line shows `{effectivePrefix}/{currentFy}/AA01`; Mock/Rust parity.
  24 |    - **Migration/guards:** `migrations_apply_with_pragmas_and_version_cap` asserts cap 8; `legacy_db_ensure_columns_adds_khata_invoice_id` builds pre-0008 DB, asserts column added + row preserved; migration backfill test seeds legacy khata row.
  25 | 
  26 | ## Hard Anti-Cheating Locks (Five Trust Laws — Checked by Goldfish & Audit)
  27 | 1. **FORBIDDEN Mocks:** never stub SQLite constraints, migrations, `ensure_columns`, transactions, upsert sequencing, or parser guards — a mock of the invariant proves nothing.
  28 | 2. **FORBIDDEN Weakening:** never drop/skip boundary cases (99/100 paise, 5/6 chars, seq 66924/66925, epoch boundaries), loosen error assertions, or delete regressions.
  29 | 3. **Literal Oracles Only & Detached Lock:** assert exact strings/codes/numbers and concrete DB row deltas (0 rows on rollback), never `is_ok()`-only or tautological self-checks. Oracle tests (`lib.rs` cargo test module + `tests/*.spec.ts` incl. b09/b031/b03/b05/b07/pos/property/bridge) are read-only in implementation slices T2–T4 (`forbidden_paths`) and locked in T1; only the test slice T5 edits tests.
  30 | 4. **Fresh Deterministic Fixtures:** fixed epochs, fixed prefixes, ephemeral SQLite; no shared mutable state across tests.
  31 | 5. **Proof Artifact & Counterexample Pinning:** record exact test output counts; any failing seed/trace becomes a permanent named regression test before the fix; on timeout/contradiction halt `BLOCKED`/`VERIFIER_TIMEOUT` — never shrink bounds.
```

## .agent/skill/customer-settings-verify/SKILL.md
```
   1 | ---
   2 | name: customer-settings-verify
   3 | description: Concrete verification playbook for b-07b customer creation, store_settings invoice prefix, and sequential invoice numbering using cargo sqlx boundary tests + mock Playwright.
   4 | ---
   5 | 
   6 | # Customer-Settings Verification Playbook
   7 | 
   8 | > **Superseded for b-09 invoice numbering/prefix** (new `{PREFIX}/{YY}-{YY}/{SEQ}` format, FY scope, 1-5 char prefix): use `.agent/skill/billing-numbering-verify/SKILL.md`. This playbook remains valid only for `customer_add` guards and the general settings-merge pattern as a historical b-07b artifact; do not apply its `RK-STORE`/`{PREFIX}-{SEQ:04}` examples to b-09.
   9 | 
  10 | ## Scope, Freshness & Budget
  11 | - **Applies To:** `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql`, `apps/pos/src/services/posApi.ts`, `apps/pos/tests/b07.spec.ts` (b-07b spec D1–D8)
  12 | - **Invalidate When:** migration 0007 schema, `ensure_columns` guard, `store_settings` singleton merge, or checkout sequence source changes
  13 | - **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib customer_ -- --nocapture && cargo test --lib invoice_prefix -- --nocapture && cargo test --lib legacy_db -- --nocapture'`
  14 | - **Budget Cap:** deterministic boundary cases only (no random generation); timeout 180s — halt with VERIFIER_TIMEOUT if exceeded
  15 | - **Determinism & Isolation:** ephemeral in-memory/temp SQLite per test via existing test helpers; fixed names/phones/prefixes; no shared state, no clock injection needed
  16 | 
  17 | ## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
  18 | Repo has no property runner (hypothesis/fast-check/proptest absent), so Rung 3 over the real sqlx/SQLite boundary is the cheapest sound rung; Rung 1 (`just check` tsc+cargo check, esp. `Option<String>` vs `String` prefix) is the compile-time floor.
  19 | 1. **Failing-Check First:** Write each core test first, confirm it fails against the pre-b-07b stub/absent column, then implement.
  20 | 2. **Fixture & Harness Setup:** in-memory sqlx pool with migrations applied (existing `init_db`/test helpers); oracle files are the cargo test module (T2 only) and `tests/b07.spec.ts` (T5 only — already in T2/T3/T4 `forbidden_paths`).
  21 | 3. **Mandatory Invariants, Weak Properties & Absences:** one invariant per test function (never bundle).
  22 |    - **Strong Invariant (create):** successful `customer_add_core` ⇒ exactly +1 `customers` row, `credit_balance_paise=0`, returned row equals stored row; any guard failure ⇒ +0 rows.
  23 |    - **Strong Invariant (prefix/sequence):** settings update→get round-trips the normalized prefix across DB reopen; checkout renders `{PREFIX}-{COUNT+1:04}` (verified: prefix `RK-STORE`, seq 3 → `RK-STORE-0003`; seq 10000 → `INV-10000`); prefix change never resets seq (2 prior invoices → next `INV-0004`).
  24 |    - **Weak Properties:** never panics; `get_store_settings` on empty DB returns seeded prefix `INV`; stored prefix always matches `^[A-Z0-9][A-Z0-9-]{0,15}$` or is `INV`.
  25 |    - **Absences & Bounds:** blank name, 81-code-point name, 9-digit and 16-digit phones, count==10000 (`MAX_CUSTOMERS`), 17-char/bad-charset prefix ⇒ exact typed errors (`invalid_amount` / `max_customers`), 0 rows written / settings unchanged; unknown `customerId` at checkout ⇒ `not_found`; legacy pre-0007 DB ⇒ `legacy_db_ensure_columns_adds_invoice_prefix` passes (column added, `INV` default, row preserved).
  26 |    - **Counting-unit witness:** `"😀"×80` is valid (80 code points) despite 160 UTF-16 units — TS must count `[...name].length`, Rust `chars().count()`.
  27 |    - **Mock side (T5 Playwright):** `VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts` — create+auto-select, reload persistence, cap-at-10000 inline `max_customers`, settings save→reload prefix, prefixed invoiceNo.
  28 | 
  29 | ## Hard Anti-Cheating Locks (Checked by Goldfish & Audit)
  30 | - **FORBIDDEN Mocks:** Never mock/stub SQLite constraints, migrations, `ensure_columns`, the settings merge, `COUNT(*)` sequencing, or the parser guards — a mock of the invariant under test proves nothing. Mock-mode Playwright may not be cited as Tauri-seam proof (TN parity greps cover the invoke string/wire keys).
  31 | - **FORBIDDEN Weakening:** Never drop/skip boundary cases (0, 80/81, 9/10/15/16 digits, 9999/10000/10001, 16/17-char prefix), loosen typed-error assertions, edit the T5 oracle from T2/T3/T4, or narrow any bound without an approved Decision plus a pinned counterexample seed.
  32 | - **Counterexample Pinning:** Any failing case (e.g. emoji-name miscount, seq reset on prefix change) becomes a permanent named regression test before the fix.
  33 | - **Budget Discipline:** On verifier timeout or a spec-contradicting counterexample, halt `BLOCKED`/`VERIFIER_TIMEOUT` — never shrink bounds or blur assertions to go green.
```

## .codegraph/.gitignore
```
   1 | # CodeGraph data files — local to each machine, not for committing.
   2 | # Ignore everything in .codegraph/ except this file itself, so transient
   3 | # files (the database, daemon.pid, sockets, logs) never show up in git.
   4 | *
   5 | !.gitignore
```

## apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql
```
   1 | -- b-09: FY-scoped invoice numbering + khata invoice identity
   2 | CREATE TABLE IF NOT EXISTS invoice_sequences (
   3 |   fy_scope_key TEXT PRIMARY KEY,
   4 |   last_seq INTEGER NOT NULL DEFAULT 0 CHECK (last_seq >= 0)
   5 | );
   6 | ALTER TABLE khata_ledger ADD COLUMN invoice_id TEXT;
   7 | UPDATE khata_ledger
   8 | SET invoice_id = substr(note, 9)
   9 | WHERE kind = 'charge' AND note LIKE 'Invoice %'
  10 |   AND EXISTS (SELECT 1 FROM invoices WHERE id = substr(note, 9));
  11 | CREATE INDEX IF NOT EXISTS idx_khata_ledger_invoice_id ON khata_ledger(invoice_id);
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
  61 |     pub fn feed_lines(&mut self, n: u8) -> &mut Self {
  62 |         self.buffer.extend_from_slice(&[0x1B, 0x64, n]); // ESC d n
  63 |         self
  64 |     }
  65 |     pub fn cut_partial(&mut self) -> &mut Self {
  66 |         self.buffer.extend_from_slice(&[0x1D, 0x56, 0x01]); // GS V 1
  67 |         self
  68 |     }
  69 |     pub fn text(&mut self, text: &str) -> &mut Self {
  70 |         let cols = self.cols();
  71 |         let clean = sanitize_escpos_text(text);
  72 |         for para in clean.split('\n') {
  73 |             if para.is_empty() {
  74 |                 self.buffer.push(b'\n');
  75 |                 continue;
  76 |             }
  77 |             for line in wrap_text(para, cols) {
  78 |                 self.buffer.extend_from_slice(line.as_bytes());
  79 |                 self.buffer.push(b'\n');
  80 |             }
  81 |         }
  82 |         self
  83 |     }
  84 |     pub fn build(self) -> Vec<u8> { self.buffer }
  85 | }
  86 | 
  87 | pub fn wrap_text(text: &str, cols: usize) -> Vec<String> {
  88 |     if cols == 0 { return vec![text.to_string()]; }
  89 |     let mut out: Vec<String> = Vec::new();
  90 |     for para in text.split('\n') {
  91 |         if para.is_empty() { out.push(String::new()); continue; }
  92 |         let mut line = String::new();
  93 |         for word in para.split(' ') {
  94 |             // hard-break words longer than cols
  95 |             let mut w = word;
  96 |             while w.chars().count() > cols {
  97 |                 if !line.is_empty() {
  98 |                     // fill current line first if space allows partial? simplest: flush, then chunk
  99 |                     out.push(std::mem::take(&mut line));
 100 |                 }
 101 |                 let chunk: String = w.chars().take(cols).collect();
 102 |                 out.push(chunk);
 103 |                 let skip = cols.min(w.chars().count());
 104 |                 w = &w[w.char_indices().nth(skip).map(|(i, _)| i).unwrap_or(w.len())..];
 105 |             }
 106 |             if line.is_empty() {
 107 |                 line = w.to_string();
 108 |             } else if line.chars().count() + 1 + w.chars().count() <= cols {
 109 |                 line.push(' ');
 110 |                 line.push_str(w);
 111 |             } else {
 112 |                 out.push(std::mem::take(&mut line));
 113 |                 line = w.to_string();
 114 |             }
 115 |         }
 116 |         out.push(line);
 117 |     }
 118 |     out
 119 | }
 120 | 
 121 | pub fn sanitize_escpos_text(text: &str) -> String {
 122 |     let mut out = String::with_capacity(text.len());
 123 |     for ch in text.chars() {
 124 |         match ch {
 125 |             '₹' => out.push_str("Rs."),
 126 |             '\n' | '\t' => out.push(if ch == '\t' { ' ' } else { '\n' }),
 127 |             c if (' '..='~').contains(&c) => out.push(c),
 128 |             _ => out.push('?'),
 129 |         }
 130 |     }
 131 |     out
 132 | }
 133 | 
 134 | fn rupees(paise: i64) -> String {
 135 |     let sign = if paise < 0 { "-" } else { "" };
 136 |     let a = paise.unsigned_abs();
 137 |     format!("{sign}Rs.{}.{:02}", a / 100, a % 100)
 138 | }
 139 | 
 140 | pub fn format_invoice_receipt(builder: &mut EscPosBuilder, invoice: &Invoice, store: &StoreSettings, products: &[Product]) -> Vec<u8> {
 141 |     let mut b = builder.clone();
 142 |     b.init();
 143 |     b.align_center();
 144 |     b.bold_on();
 145 |     b.double_height_on();
 146 |     b.text(&store.shop_name);
 147 |     b.double_height_off();
 148 |     b.bold_off();
 149 |     b.text(&format!("Invoice {}", invoice.invoice_no));
 150 |     if let Some(phone) = &store.phone { if !phone.is_empty() { b.text(phone); } }
 151 |     if let Some(gstin) = &store.gstin { if !gstin.is_empty() { b.text(&format!("GSTIN {}", gstin)); } }
 152 |     b.feed_lines(1);
 153 |     b.align_left();
 154 |     for item in &invoice.items {
 155 |         let name = products.iter().find(|p| p.id == item.product_id).map(|p| p.name.as_str()).unwrap_or(item.product_id.as_str());
 156 |         let gross = crate::line_gross_paise(item.unit_price_paise, item.qty).unwrap_or(0);
 157 |         b.text(&format!("{} x{} {}", name, item.qty, rupees(gross)));
 158 |     }
 159 |     b.feed_lines(1);
 160 |     b.text(&format!("Subtotal {}", rupees(invoice.subtotal_paise)));
 161 |     b.text(&format!("Incl. CGST {}", rupees(invoice.cgst_paise)));
 162 |     b.text(&format!("Incl. SGST {}", rupees(invoice.sgst_paise)));
 163 |     if invoice.discount_paise != 0 { b.text(&format!("Discount {}", rupees(invoice.discount_paise))); }
 164 |     if invoice.round_off_paise != 0 { b.text(&format!("Round-off {}", rupees(invoice.round_off_paise))); }
 165 |     b.bold_on();
 166 |     b.text(&format!("Total {}", rupees(invoice.total_paise)));
 167 |     b.bold_off();
 168 |     b.text(&format!("Payment {}", match invoice.payment_mode { crate::PaymentMode::Cash => "cash", crate::PaymentMode::Upi => "upi", crate::PaymentMode::CreditKhata => "credit_khata" }));
 169 |     b.feed_lines(2);
 170 |     b.align_center();
 171 |     b.text("Thank you!");
 172 |     b.feed_lines(1);
 173 |     b.cut_partial();
 174 |     b.build()
 175 | }
 176 | 
 177 | pub fn format_test_receipt(width: PaperWidth, shop_name: &str) -> Vec<u8> {
 178 |     let mut b = EscPosBuilder::new(width);
 179 |     b.init();
 180 |     b.align_center();
 181 |     b.bold_on();
 182 |     b.text(shop_name);
 183 |     b.bold_off();
 184 |     b.text("Test Print");
 185 |     b.text(&format!("{}mm", match width { PaperWidth::Mm58 => 58, PaperWidth::Mm80 => 80 }));
 186 |     b.feed_lines(2);
 187 |     b.cut_partial();
 188 |     b.build()
 189 | }
 190 | 
 191 | #[cfg(test)]
 192 | mod tests {
 193 |     use super::*;
 194 | 
 195 |     #[test]
 196 |     fn test_58mm_header_wrapping() {
 197 |         let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 32);
 198 |         assert!(lines.iter().all(|l| l.chars().count() <= 32));
 199 |         assert_eq!(lines, vec!["Aashirvaad Atta Whole Wheat", "Flour 10kg"]);
 200 |         let mut b = EscPosBuilder::new(PaperWidth::Mm58);
 201 |         b.text("Aashirvaad Atta Whole Wheat Flour 10kg");
 202 |         let bytes = b.build();
 203 |         let s = String::from_utf8(bytes).unwrap();
 204 |         assert!(s.lines().all(|l| l.chars().count() <= 32));
 205 |     }
 206 | 
 207 |     #[test]
 208 |     fn test_80mm_item_wrapping() {
 209 |         let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 48);
 210 |         assert_eq!(lines.len(), 1);
 211 |         assert!(lines[0].chars().count() <= 48);
 212 |     }
 213 | 
 214 |     #[test]
 215 |     fn test_exact_byte_sequence_init_cut() {
 216 |         let mut b = EscPosBuilder::new(PaperWidth::Mm58);
 217 |         b.init().align_center().bold_on().text("Hi").bold_off().cut_partial();
 218 |         assert_eq!(
 219 |             b.build(),
 220 |             vec![0x1B, 0x40, 0x1B, 0x61, 0x01, 0x1B, 0x45, 0x01, b'H', b'i', b'\n', 0x1B, 0x45, 0x00, 0x1D, 0x56, 0x01]
 221 |         );
 222 |         let mut b2 = EscPosBuilder::new(PaperWidth::Mm80);
 223 |         b2.align_left().double_height_on().feed_lines(3).double_height_off();
 224 |         assert_eq!(b2.build(), vec![0x1B, 0x61, 0x00, 0x1D, 0x21, 0x11, 0x1B, 0x64, 3, 0x1D, 0x21, 0x00]);
 225 |     }
 226 | 
 227 |     #[test]
 228 |     fn test_58mm_vs_80mm_column_counts() {
 229 |         assert_eq!(PaperWidth::Mm58.cols(), 32);
 230 |         assert_eq!(PaperWidth::Mm80.cols(), 48);
 231 |         let long = "word ".repeat(20).trim().to_string();
 232 |         assert!(wrap_text(&long, 32).len() > wrap_text(&long, 48).len());
 233 |         assert!(wrap_text(&"x".repeat(100), 32).iter().all(|l| l.len() <= 32));
 234 |         assert_eq!(wrap_text(&"x".repeat(100), 32).len(), 4);
 235 |     }
 236 | 
 237 |     #[test]
 238 |     fn test_rupee_symbol_fallback() {
 239 |         assert_eq!(sanitize_escpos_text("Total ₹28.00"), "Total Rs.28.00");
 240 |         assert_eq!(sanitize_escpos_text("café"), "caf?");
 241 |         let mut b = EscPosBuilder::new(PaperWidth::Mm58);
 242 |         b.text("₹100");
 243 |         let bytes = b.build();
 244 |         assert!(bytes.windows(3).any(|w| w == b"Rs."));
 245 |         assert!(!bytes.contains(&0xE2));
 246 |     }
 247 | }
```

## apps/pos/src-tauri/src/lib.rs
```
[SKIPPED: 404497 bytes exceeds 200000 limit]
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
  38 |   getPosApi, previewInvoiceTotals, lineGrossPaise, generateSku,
  39 |   normalizeStoredInvoicePrefix, fyScopeKeyFromUtcMs, formatInvoiceNo,
  40 |   type Product, type Customer, type CartItem, type HeldBill, type Invoice,
  41 |   type StockInsight, type KhataEntry, type Unit, type PosApi, type Result,
  42 |   type StoreSettings, type ProductBatch, type ImportProduct, type ImportResult,
  43 |   type PrintResult, type PrinterInfo, type StoreSettingsHardware, type ScanVariantItem,
  44 |   type RoundOffMode, type InsightsReport, type BackupArtifact, type GoogleDriveBackupInfo,
  45 | } from "./services/posApi";
  46 | 
  47 | // Bottom tab bar (b-03 D12/D13 + b-07 D1/D2): 1-word labels, custom SVG icons.
  48 | export type PosThemeSlug = "stone" | "y2k";
  49 | export type ColorMode = "light" | "dark";
  50 | export const ThemeContext = createContext<{
  51 |   currentTheme: PosThemeSlug; toggleTheme: () => void;
  52 |   colorMode: ColorMode; toggleColorMode: () => void;
  53 | }>({
  54 |   currentTheme: "stone",
  55 |   toggleTheme: () => undefined,
  56 |   colorMode: "light",
  57 |   toggleColorMode: () => undefined,
  58 | });
  59 | export function usePosTheme() {
  60 |   return useContext(ThemeContext);
  61 | }
  62 | 
  63 | export type SvgIconName =
  64 |   | "bill" | "history" | "stock" | "khata" | "scan" | "account"
  65 |   | "pause" | "qr" | "camera" | "file" | "message" | "check" | "trash"
  66 |   | "sun" | "moon" | "chevron-down" | "close";
  67 | 
  68 | const ICON_PATHS: Record<SvgIconName, ReactElement> = {
  69 |   bill: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>),
  70 |   history: (<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>),
  71 |   stock: (<><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>),
  72 |   khata: (<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>),
  73 |   scan: (<><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M7 8v8" /><path d="M11 8v8" /><path d="M15 8v8" /><path d="M18 8v8" /></>),
  74 |   account: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></>),
  75 |   pause: (<><circle cx="12" cy="12" r="10" /><line x1="10" y1="15" x2="10" y2="9" /><line x1="14" y1="15" x2="14" y2="9" /></>),
  76 |   qr: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3z" /><path d="M21 14v.01" /><path d="M14 21v.01" /><path d="M21 21v.01" /><path d="M17 17h4v4h-4z" /></>),
  77 |   camera: (<><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></>),
  78 |   file: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M10 13c-.5.5-1 1-1 2s.5 1.5 1 2" /><path d="M14 13c.5.5 1 1 1 2s-.5 1.5-1 2" /></>),
  79 |   message: (<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></>),
  80 |   check: (<polyline points="20 6 9 17 4 12" />),
  81 |   trash: (<><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></>),
  82 |   sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></>),
  83 |   moon: (<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />),
  84 |   "chevron-down": (<polyline points="6 9 12 15 18 9" />),
  85 |   close: (<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>),
  86 | };
  87 | 
  88 | export function SvgIcon({ name }: { name: SvgIconName }) {
  89 |   return (
  90 |     <svg
  91 |       viewBox="0 0 24 24"
  92 |       fill="none"
  93 |       stroke="currentColor"
  94 |       strokeWidth={2}
  95 |       strokeLinecap="round"
  96 |       strokeLinejoin="round"
  97 |       aria-hidden="true"
  98 |       focusable="false"
  99 |       style={{ width: "1.5rem", height: "1.5rem", flexShrink: 0 }}
 100 |     >
 101 |       {ICON_PATHS[name]}
 102 |     </svg>
 103 |   );
 104 | }
 105 | 
 106 | const ROUTES = [
 107 |   { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
 108 |   { path: "/history", label: "History", icon: "history" as SvgIconName },
 109 |   { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
 110 |   { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
 111 | ] as const;
 112 | type RoutePath = (typeof ROUTES)[number]["path"];
 113 | // /insights is reachable from the Account drawer (Stats moved off bottom nav).
 114 | type AnyRoute = RoutePath | "/insights";
 115 | const ALL_PATHS: readonly AnyRoute[] = [...ROUTES.map((r) => r.path), "/insights"] as AnyRoute[];
 116 | 
 117 | // Theme tokens (--size-element-*) set control height; stepper width needs
 118 | // this single minWidth override to reach a 44px tap target (Decision D2).
 119 | const TAP_WIDTH = { minWidth: "2.8rem" } as const;
 120 | 
 121 | function fmt(paise: number): string {
 122 |   return `₹${(paise / 100).toFixed(2)}`;
 123 | }
 124 | // Signed currency for round-off display (e.g. -₹0.50, ₹0.20).
 125 | function fmtSigned(paise: number): string {
 126 |   return `${paise < 0 ? "-" : ""}₹${(Math.abs(paise) / 100).toFixed(2)}`;
 127 | }
 128 | function routeFromPath(): AnyRoute {
 129 |   const p = window.location.pathname;
 130 |   return ALL_PATHS.some((r) => r === p) ? (p as AnyRoute) : "/bill";
 131 | }
 132 | function stockBadge(p: Product): { label: string; variant: "success" | "warning" | "error" } {
 133 |   if (p.stockQty <= 0) return { label: "Out", variant: "error" };
 134 |   if (p.stockQty <= p.lowThreshold) return { label: "Low", variant: "warning" };
 135 |   return { label: "OK", variant: "success" };
 136 | }
 137 | function stepFor(unit: Unit): number { return unit === "g" ? 100 : 1; }
 138 | function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }
 139 | // b-09 D1: round-off manual input is integer paise directly (no rupees ×100).
 140 | function parseRoundOffPaise(v: string): number {
 141 |   const t = v.trim();
 142 |   if (t === "") return 0;
 143 |   if (!/^-?\d{1,2}$/.test(t)) return 0;
 144 |   const n = Number(t);
 145 |   if (n < -99 || n > 99) return 0;
 146 |   return n;
 147 | }
 148 | // b-07 D10: finite positive rupees -> paise, otherwise a typed inline Error.
 149 | function parseRupeesInput(v: string): { ok: true; paise: number } | { ok: false; error: string } {
 150 |   const rupees = Number(v.trim());
 151 |   if (v.trim() === "" || !Number.isFinite(rupees) || rupees <= 0) return { ok: false, error: "Enter valid amount" };
 152 |   const paise = Math.round(rupees * 100);
 153 |   if (!Number.isSafeInteger(paise)) return { ok: false, error: "Enter valid amount" };
 154 |   return { ok: true, paise };
 155 | }
 156 | // b-07 D9/D15: ISO -> local "23 Dec 2026, 10:40 AM".
 157 | function fmtDateTime(iso: string): string {
 158 |   const d = new Date(iso);
 159 |   if (Number.isNaN(d.getTime())) return iso;
 160 |   return d
 161 |     .toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true })
 162 |     .replace(/\b(am|pm)\b/i, (m) => m.toUpperCase());
 163 | }
 164 | // b-07 D8/D13: Advance (negative balance) shown as positive rupees, never "-₹".
 165 | function fmtBalance(paise: number): string {
 166 |   if (paise < 0) return `Advance ${fmt(-paise)}`;
 167 |   if (paise > 0) return `Due ${fmt(paise)}`;
 168 |   return "Settled";
 169 | }
 170 | function customerBadge(c: Customer): { label: string; variant: "error" | "warning" | "success" } {
 171 |   if (c.creditBalancePaise > 0) return { label: `Due ${fmt(c.creditBalancePaise)}`, variant: "error" };
 172 |   if (c.creditBalancePaise < 0) return { label: `Advance ${fmt(-c.creditBalancePaise)}`, variant: "warning" };
 173 |   return { label: "Settled", variant: "success" };
 174 | }
 175 | // b-07 D7: Due (highest first) -> Advance -> Settled.
 176 | function sortCustomers(list: Customer[]): Customer[] {
 177 |   const rank = (c: Customer) => (c.creditBalancePaise > 0 ? 0 : c.creditBalancePaise < 0 ? 1 : 2);
 178 |   return [...list].sort((a, b) => {
 179 |     const r = rank(a) - rank(b);
 180 |     if (r !== 0) return r;
 181 |     if (rank(a) === 0) return b.creditBalancePaise - a.creditBalancePaise;
 182 |     if (rank(a) === 1) return a.creditBalancePaise - b.creditBalancePaise;
 183 |     return a.name.localeCompare(b.name);
 184 |   });
 185 | }
 186 | // Product image sources: data URLs (mock/web) pass through; absolute Tauri
 187 | // paths load via the assetProtocol scope ($APPDATA/product_images/**).
 188 | function productImageSrc(product: Product): string | undefined {
 189 |   const path = product.imagePath;
 190 |   if (!path) return undefined;
 191 |   if (path.startsWith("data:")) return path;
 192 |   if (path.startsWith("/")) return convertFileSrc(path);
 193 |   return undefined;
 194 | }
 195 | 
 196 | function buildUpiUri(upiId: string, shopName: string, totalPaise: number, note: string): string {
 197 |   const am = (totalPaise / 100).toFixed(2);
 198 |   return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(shopName)}&am=${am}&cu=INR&tn=${encodeURIComponent(note)}`;
 199 | }
 200 | 
 201 | function UpiQrImage({ uri }: { uri: string }) {
 202 |   const [dataUrl, setDataUrl] = useState("");
 203 |   useEffect(() => {
 204 |     let cancelled = false;
 205 |     void QRCode.toDataURL(uri, { margin: 1, width: 256 })
 206 |       .then((u) => { if (!cancelled) setDataUrl(u); })
 207 |       .catch(() => { if (!cancelled) setDataUrl(""); });
 208 |     return () => { cancelled = true; };
 209 |   }, [uri]);
 210 |   if (!dataUrl) return null;
 211 |   return (
 212 |     <VStack gap={1} align="center">
 213 |       <Thumbnail src={dataUrl} alt="UPI QR code" label="UPI QR code" style={{ width: "10rem", height: "10rem" }} />
 214 |       <Text type="code" hasTabularNumbers>{uri}</Text>
 215 |     </VStack>
 216 |   );
 217 | }
 218 | 
 219 | function buildReceiptText(invoice: Invoice, products: Product[], shopName: string): string {
 220 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 221 |   const lines = [
 222 |     shopName,
 223 |     `Invoice ${invoice.invoiceNo}`,
 224 |     ...invoice.items.map((item) => `${nameOf(item.productId)} x${item.qty} ${fmt(lineGrossPaise(item))}`),
 225 |     `Subtotal ${fmt(invoice.subtotalPaise)}`,
 226 |     `Incl. CGST ${fmt(invoice.cgstPaise)}`,
 227 |     `Incl. SGST ${fmt(invoice.sgstPaise)}`,
 228 |     `Discount ${fmt(invoice.discountPaise)}`,
 229 |     `Round-off ${fmtSigned(invoice.roundOffPaise)}`,
 230 |     `Total ${fmt(invoice.totalPaise)}`,
 231 |     `Payment ${invoice.paymentMode}`,
 232 |   ];
 233 |   return lines.join("\n");
 234 | }
 235 | 
 236 | async function renderReceiptPng(invoice: Invoice, products: Product[], shopName: string): Promise<string> {
 237 |   const text = buildReceiptText(invoice, products, shopName);
 238 |   const lines = text.split("\n");
 239 |   const canvas = document.createElement("canvas");
 240 |   canvas.width = 640;
 241 |   canvas.height = Math.max(480, 80 + lines.length * 36);
 242 |   const ctx = canvas.getContext("2d");
 243 |   if (!ctx) throw new Error("Canvas unavailable");
 244 |   ctx.fillStyle = "white";
 245 |   ctx.fillRect(0, 0, canvas.width, canvas.height);
 246 |   ctx.fillStyle = "black";
 247 |   ctx.font = "28px monospace";
 248 |   lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
 249 |   return canvas.toDataURL("image/png");
 250 | }
 251 | 
 252 | // 256x256 WebP via canvas center-crop resize (b-03 D5).
 253 | async function resizeImageToWebp(file: File): Promise<string> {
 254 |   const url = URL.createObjectURL(file);
 255 |   try {
 256 |     const img = await new Promise<HTMLImageElement>((resolve, reject) => {
 257 |       const i = new Image();
 258 |       i.onload = () => resolve(i);
 259 |       i.onerror = () => reject(new Error("Could not read image"));
 260 |       i.src = url;
 261 |     });
 262 |     const canvas = document.createElement("canvas");
 263 |     canvas.width = 256; canvas.height = 256;
 264 |     const ctx = canvas.getContext("2d");
 265 |     if (!ctx) throw new Error("Canvas unavailable");
 266 |     const scale = Math.max(256 / img.width, 256 / img.height);
 267 |     const w = img.width * scale; const h = img.height * scale;
 268 |     ctx.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
 269 |     return canvas.toDataURL("image/webp", 0.85);
 270 |   } finally {
 271 |     URL.revokeObjectURL(url);
 272 |   }
 273 | }
 274 | 
 275 | const IMPORT_AI_PROMPT = `You are given a kirana shop stock list. Reply with ONLY a JSON array (no prose) of objects with these fields:
 276 | name (string), sellingPriceRupees (number, decimal rupees), costPriceRupees (number),
 277 | stockQty (number), unit ("pcs"|"kg"|"g"|"ltr"), gstRatePercent (0|5|12|18|28), barcode (string|null).
 278 | Example: [{"name":"Tata Salt 1kg","sellingPriceRupees":28,"costPriceRupees":24,"stockQty":50,"unit":"pcs","gstRatePercent":0,"barcode":"890100100001"}]`;
 279 | 
 280 | function Feedback({ message, isError }: { message: string; isError?: boolean }) {
 281 |   if (!message) return null;
 282 |   return <Badge label={message} variant={isError ? "error" : "success"} />;
 283 | }
 284 | 
 285 | export function App() {
 286 |   const { currentTheme, toggleTheme, colorMode, toggleColorMode } = usePosTheme();
 287 |   const api = useMemo<PosApi>(() => getPosApi(), []);
 288 |   const [route, setRoute] = useState<AnyRoute>(() => routeFromPath());
 289 |   const [products, setProducts] = useState<Product[]>([]);
 290 |   const [customers, setCustomers] = useState<Customer[]>([]);
 291 |   const [cart, setCart] = useState<CartItem[]>([]);
 292 |   const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
 293 |   const [insights, setInsights] = useState<StockInsight[]>([]);
 294 |   const [insightsSummary, setInsightsSummary] = useState<InsightsReport | null>(null);
 295 |   const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
 296 |   const [globalError, setGlobalError] = useState("");
 297 |   const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
 298 |   const [checkoutOpen, setCheckoutOpen] = useState(false);
 299 |   const [settingsOpen, setSettingsOpen] = useState(false);
 300 |   const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
 301 |   const isMobile = useMediaQuery("(max-width: 47.99em)");
 302 | 
 303 |   const refresh = useCallback(async () => {
 304 |     const [p, c, cartRes, held, ins, settings, summary] = await Promise.all([
 305 |       api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
 306 |       api.getStoreSettings(), api.getInsightsSummary(),
 307 |     ]);
 308 |     if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
 309 |     if (c.ok) setCustomers(c.value);
 310 |     if (cartRes.ok) setCart(cartRes.value);
 311 |     if (held.ok) setHeldBills(held.value);
 312 |     if (ins.ok) setInsights(ins.value);
 313 |     if (summary.ok) setInsightsSummary(summary.value);
 314 |     if (settings.ok) setStoreSettings(settings.value);
 315 |   }, [api]);
 316 | 
 317 |   useEffect(() => { void refresh(); }, [refresh, route]);
 318 | 
 319 |   // Auto-print result listener hoisted to the top-level App shell (D17):
 320 |   // CheckoutSheet unmounts on close, so the listener must live here.
 321 |   useEffect(() => {
 322 |     let cancelled = false;
 323 |     let unlisten: (() => void) | undefined;
 324 |     listen<PrintResult>('printer:auto-print-result', (event) => {
 325 |       if (!event.payload.success) {
 326 |         setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
 327 |       }
 328 |     }).then((fn) => {
 329 |       if (cancelled) fn();
 330 |       else unlisten = fn;
 331 |     }).catch(() => { /* non-Tauri (mock/web) */ });
 332 |     return () => {
 333 |       cancelled = true;
 334 |       unlisten?.();
 335 |     };
 336 |   }, []);
 337 | 
 338 |   useEffect(() => {
 339 |     const onPop = () => setRoute(routeFromPath());
 340 |     window.addEventListener("popstate", onPop);
 341 |     return () => window.removeEventListener("popstate", onPop);
 342 |   }, []);
 343 | 
 344 |   const navigate = useCallback((path: AnyRoute) => (e?: { preventDefault?: () => void }) => {
 345 |     e?.preventDefault?.();
 346 |     window.history.pushState(null, "", path);
 347 |     setRoute(path);
 348 |   }, []);
 349 | 
 350 |   const totals = previewInvoiceTotals(cart, products);
 351 |   const cartCount = cart.reduce((s, i) => s + i.qty, 0);
 352 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 353 | 
 354 |   return (
 355 |     <>
 356 |       <style>{`.app-shell-main::-webkit-scrollbar,main::-webkit-scrollbar{width:8px} .app-shell-main::-webkit-scrollbar-thumb,main::-webkit-scrollbar-thumb{background:var(--color-border)}`}</style>
 357 |     <AppShell
 358 |       contentPadding={4}
 359 |       topNav={
 360 |         <TopNav
 361 |           label="Main"
 362 |           heading={<TopNavHeading heading={shopName} />}
 363 |           endContent={
 364 |             <HStack gap={1} vAlign="center">
 365 |               <Button
 366 |                 label={currentTheme === "stone" ? "Switch to Y2K theme" : "Switch to Stone theme"}
 367 |                 isIconOnly
 368 |                 size="lg"
 369 |                 variant="ghost"
 370 |                 icon={<SvgIcon name={currentTheme === "stone" ? "sun" : "moon"} />}
 371 |                 onClick={toggleTheme}
 372 |               />
 373 |               <Button
 374 |                 label={colorMode === "light" ? "Switch to dark mode" : "Switch to light mode"}
 375 |                 isIconOnly
 376 |                 size="lg"
 377 |                 variant="ghost"
 378 |                 icon={<SvgIcon name={colorMode === "light" ? "moon" : "sun"} />}
 379 |                 onClick={toggleColorMode}
 380 |               />
 381 |               <Button
 382 |                 label="Account"
 383 |                 isIconOnly
 384 |                 size="lg"
 385 |                 variant="ghost"
 386 |                 icon={<SvgIcon name="account" />}
 387 |                 onClick={() => setAccountDrawerOpen(true)}
 388 |               />
 389 |             </HStack>
 390 |           }
 391 |         />
 392 |       }
 393 |     >
 394 |       <Layout
 395 |         height="fill"
 396 |         contentWidth="26.25rem"
 397 |         footer={
 398 |           <LayoutFooter hasDivider padding={2} label="Bottom bar">
 399 |             <VStack gap={2}>
 400 |               {route === "/bill" && (
 401 |                 <HStack gap={3} vAlign="center" justify="between">
 402 |                   <Text type="large" weight="bold" hasTabularNumbers>
 403 |                     {`${fmt(totals.totalPaise)} • ${cartCount} item${cartCount === 1 ? "" : "s"}`}
 404 |                   </Text>
 405 |                   <Button label="Checkout" variant="primary" size="lg" isDisabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} />
 406 |                 </HStack>
 407 |               )}
 408 |               <nav aria-label="Primary navigation">
 409 |                 <Grid columns={4} gap={0} width="100%">
 410 |                   {ROUTES.map((r) => {
 411 |                     const isActive = route === r.path;
 412 |                     return (
 413 |                       <Button
 414 |                         key={r.path}
 415 |                         label={r.label}
 416 |                         size="lg"
 417 |                         variant="ghost"
 418 |                         width="100%"
 419 |                         onClick={() => navigate(r.path)()}
 420 |                       >
 421 |                         <VStack gap={0} align="center">
 422 |                           <span
 423 |                             style={{
 424 |                               display: "inline-flex",
 425 |                               alignItems: "center",
 426 |                               justifyContent: "center",
 427 |                               width: "3.5rem",
 428 |                               height: "2rem",
 429 |                               borderRadius: "var(--radius-full)",
 430 |                               background: isActive ? "var(--color-accent)" : "transparent",
 431 |                               color: isActive ? "var(--color-on-accent)" : "inherit",
 432 |                             }}
 433 |                           >
 434 |                             <SvgIcon name={r.icon} />
 435 |                           </span>
 436 |                           <Text type="supporting" {...(isActive ? { weight: "bold" as const } : {})}>{r.label}</Text>
 437 |                         </VStack>
 438 |                       </Button>
 439 |                     );
 440 |                   })}
 441 |                 </Grid>
 442 |               </nav>
 443 |             </VStack>
 444 |           </LayoutFooter>
 445 |         }
 446 |       >
 447 |         <LayoutContent>
 448 |           <VStack gap={4}>
 449 |             <Feedback message={globalError} isError />
 450 |             {route === "/bill" && (
 451 |               <BillScreen api={api} products={products} cart={cart} heldBills={heldBills} customers={customers}
 452 |                 refresh={refresh} lastInvoice={lastInvoice} storeSettings={storeSettings}
 453 |                 onCheckout={() => setCheckoutOpen(true)}
 454 |                 onNewBill={() => setLastInvoice(null)}
 455 |                 settingsOpen={settingsOpen || accountDrawerOpen} checkoutOpen={checkoutOpen} isMobile={isMobile} />
 456 |             )}
 457 |             {route === "/history" && (
 458 |               <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} />
 459 |             )}
 460 |             {route === "/inventory" && (
 461 |               <InventoryScreen api={api} products={products} refresh={refresh} isMobile={isMobile} />
 462 |             )}
 463 |             {route === "/insights" && (
 464 |               <InsightsScreen products={products} insights={insights} summary={insightsSummary} />
 465 |             )}
 466 |             {route === "/customers" && (
 467 |               <CustomersScreen api={api} customers={customers} refresh={refresh} isMobile={isMobile} />
 468 |             )}
 469 |           </VStack>
 470 |         </LayoutContent>
 471 |       </Layout>
 472 |       <CheckoutSheet
 473 |         api={api} products={products} cart={cart} customers={customers} storeSettings={storeSettings}
 474 |         onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
 475 |         isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
 476 |         onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
 477 |         refresh={refresh}
 478 |       />
 479 |       <StoreSettingsSheet
 480 |         api={api} settings={storeSettings}
 481 |         isOpen={settingsOpen} onOpenChange={setSettingsOpen}
 482 |         onSaved={() => void refresh()} isMobile={isMobile}
 483 |       />
 484 |       {accountDrawerOpen && (
 485 |         <AccountDrawer
 486 |           api={api} settings={storeSettings} summary={insightsSummary}
 487 |           isOpen={accountDrawerOpen}
 488 |           onOpenChange={setAccountDrawerOpen}
 489 |           onOpenSettings={() => { setAccountDrawerOpen(false); setSettingsOpen(true); }}
 490 |           onOpenInsights={() => { setAccountDrawerOpen(false); navigate("/insights")(); }}
 491 |           onSaved={() => void refresh()}
 492 |         />
 493 |       )}
 494 |     </AppShell>
 495 |     </>
 496 |   );
 497 | }
 498 | 
 499 | function useAction() {
 500 |   const [error, setError] = useState("");
 501 |   const [notice, setNotice] = useState("");
 502 |   const run = useCallback(async <T,>(action: () => Promise<Result<T>>, success?: string): Promise<Result<T> | null> => {
 503 |     const res = await action();
 504 |     if (res.ok) { setError(""); if (success) setNotice(success); return res; }
 505 |     setNotice(""); setError(res.error.message); return res;
 506 |   }, []);
 507 |   return { error, notice, setError, setNotice, run };
 508 | }
 509 | 
 510 | // Receipt payment line only (§3.2): 'credit_khata' renders "Credit-Khata"; all other modes render unchanged.
 511 | const paymentLabel = (m: string) => (m === "credit_khata" ? "Credit-Khata" : m);
 512 | 
 513 | function Receipt({ invoice, products, storeSettings, onNewBill, hideShareOnWhatsApp, customerName }: {
 514 |   invoice: Invoice; products: Product[]; storeSettings?: StoreSettings | null;
 515 |   onNewBill?: () => void;
 516 |   hideShareOnWhatsApp?: boolean;
 517 |   customerName?: string;
 518 | }) {
 519 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 520 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 521 |   const [receiptPng, setReceiptPng] = useState("");
 522 | 
 523 |   const shareOnWhatsApp = async () => {
 524 |     const pngDataUrl = await renderReceiptPng(invoice, products, shopName).catch(() => "");
 525 |     if (!pngDataUrl) return;
 526 |     setReceiptPng(pngDataUrl);
 527 |     const text = buildReceiptText(invoice, products, shopName);
 528 |     const fileName = `receipt-${invoice.invoiceNo}.png`;
 529 | 
 530 |     // 1. Write PNG bytes to a real cache file (required for sharekit on Android).
 531 |     let tempFilePath: string | null = null;
 532 |     try {
 533 |       const base64 = pngDataUrl.split(",")[1] || pngDataUrl;
 534 |       const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
 535 |       await writeFile(fileName, bytes, { baseDir: BaseDirectory.Cache });
 536 |       const cacheDir = await appCacheDir();
 537 |       tempFilePath = await join(cacheDir, fileName);
 538 |     } catch { /* fall through to wa.me */ }
 539 | 
 540 |     // 2. Native share via tauri-plugin-sharekit (real file path).
 541 |     if (tempFilePath) {
 542 |       try {
 543 |         await shareFile(`file://${tempFilePath}`, { mimeType: "image/png", title: text });
 544 |         return; // Success on device
 545 |       } catch { /* fall through to wa.me */ }
 546 |     }
 547 | 
 548 |     // 3. Fallback: wa.me via tauri-plugin-opener openUrl.
 549 |     try {
 550 |       await openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
 551 |       return;
 552 |     } catch { /* fall through to browser */ }
 553 | 
 554 |     // 4. Last resort (mock/web): download PNG + window.open wa.me.
 555 |     const a = document.createElement("a");
 556 |     a.href = pngDataUrl;
 557 |     a.download = fileName;
 558 |     document.body.appendChild(a);
 559 |     a.click();
 560 |     a.remove();
 561 |     window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
 562 |   };
 563 | 
 564 |   return (
 565 |     <Card padding={3}>
 566 |       <VStack gap={1}>
 567 |         <Heading level={3} id="receipt-heading" tabIndex={-1}>58mm Thermal Receipt</Heading>
 568 |         <Badge label={invoice.paymentMode === "credit_khata" ? "On Khata" : "Paid"}
 569 |           variant={invoice.paymentMode === "credit_khata" ? "warning" : "success"} />
 570 |         <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
 571 |         <Text type="body" display="block">{shopName}</Text>
 572 |         <Text type="body" display="block">{customerName && customerName.trim() !== "" ? customerName : "Walk-in"}</Text>
 573 |         {invoice.items.map((item) => (
 574 |           <Text key={item.productId} type="code" display="block">
 575 |             {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
 576 |           </Text>
 577 |         ))}
 578 |         <Text type="code" display="block" justify="end">{`Subtotal  ${fmt(invoice.subtotalPaise)}`}</Text>
 579 |         <Text type="code" display="block" justify="end">{`Incl. CGST  ${fmt(invoice.cgstPaise)}`}</Text>
 580 |         <Text type="code" display="block" justify="end">{`Incl. SGST  ${fmt(invoice.sgstPaise)}`}</Text>
 581 |         <Text type="code" display="block" justify="end">{`Discount  ${fmt(invoice.discountPaise)}`}</Text>
 582 |         <Text type="code" display="block" justify="end">{`Round-off  ${fmtSigned(invoice.roundOffPaise)}`}</Text>
 583 |         <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
 584 |         <Text type="code" display="block" justify="end">{`Payment  ${paymentLabel(invoice.paymentMode)}`}</Text>
 585 |         {invoice.paymentMode === "upi" && storeSettings?.upiId && (
 586 |           <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
 587 |         )}
 588 |         {receiptPng && (
 589 |           <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
 590 |         )}
 591 |         <HStack gap={2} wrap="wrap">
 592 |           {!hideShareOnWhatsApp && (
 593 |             <Button label="Share on WhatsApp" variant="secondary" size="lg"
 594 |               icon={<SvgIcon name="message" />} onClick={() => void shareOnWhatsApp()} />
 595 |           )}
 596 |           {onNewBill && (
 597 |             <Button label="New Bill" variant="primary" size="lg" icon={<SvgIcon name="check" />} onClick={onNewBill} />
 598 |           )}
 599 |         </HStack>
 600 |       </VStack>
 601 |     </Card>
 602 |   );
 603 | }
 604 | 
 605 | function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }: {
 606 |   api: PosApi; settings: StoreSettings | null;
 607 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSaved: () => void;
 608 |   isMobile: boolean;
 609 | }) {
 610 |   const [shopName, setShopName] = useState("");
 611 |   const [upiId, setUpiId] = useState("");
 612 |   const [phone, setPhone] = useState("");
 613 |   const [address, setAddress] = useState("");
 614 |   const [gstin, setGstin] = useState("");
 615 |   const [hardware, setHardware] = useState<StoreSettingsHardware>({
 616 |     printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
 617 |   });
 618 |   const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
 619 |   const [scannerTestValue, setScannerTestValue] = useState("");
 620 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
 621 |   const [invoicePrefix, setInvoicePrefix] = useState("");
 622 |   const { error, notice, setError, run } = useAction();
 623 | 
 624 |   // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
 625 |   useHidScanner({
 626 |     enabled: isOpen && !isMobile,
 627 |     onScan: (code) => setScannerTestValue(code),
 628 |   });
 629 | 
 630 |   useEffect(() => {
 631 |     if (isOpen && settings) {
 632 |       setShopName(settings.shopName);
 633 |       setUpiId(settings.upiId ?? "");
 634 |       setPhone(settings.phone ?? "");
 635 |       setAddress(settings.address ?? "");
 636 |       setGstin(settings.gstin ?? "");
 637 |       setHardware(settings.hardware);
 638 |       setRoundOffMode(settings.roundOffMode ?? "customer");
 639 |       setInvoicePrefix(settings.invoicePrefix);
 640 |       setError("");
 641 |     }
 642 |   }, [isOpen, settings, setError]);
 643 | 
 644 |   const refreshPrinters = async () => {
 645 |     const res = await api.listPrinters();
 646 |     if (res.ok) setPrinters(res.value); else setError(res.error.message);
 647 |   };
 648 | 
 649 |   const upiReady = upiId.trim() !== "";
 650 | 
 651 |   return (
 652 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
 653 |       <VStack gap={3}>
 654 |         <Heading level={2}>Store Settings</Heading>
 655 |         <Feedback message={error} isError />
 656 |         <Feedback message={notice} />
 657 |         <TextInput label="Shop name" value={shopName} onChange={(v) => setShopName(v)} />
 658 |         <TextInput label="UPI ID (VPA)" placeholder="shop@okbank" value={upiId} onChange={(v) => setUpiId(v)} />
 659 |         <Badge
 660 |           label={upiReady ? "Dynamic UPI QR active" : "UPI QR needs setup"}
 661 |           variant={upiReady ? "success" : "warning"}
 662 |         />
 663 |         <TextInput label="Phone" value={phone} onChange={(v) => setPhone(v)} />
 664 |         <TextInput label="Address" value={address} onChange={(v) => setAddress(v)} />
 665 |         <TextInput label="GSTIN" value={gstin} onChange={(v) => setGstin(v)} />
 666 |         <TextInput label="Invoice Prefix" value={invoicePrefix} onChange={setInvoicePrefix} />
 667 |         <Text type="supporting">{`Preview: ${formatInvoiceNo(normalizeStoredInvoicePrefix(invoicePrefix), fyScopeKeyFromUtcMs(Date.now()), 1)}`}</Text>
 668 |         <Selector label="Rounding mode" options={[
 669 |           { value: "customer", label: "Customer-Favored" },
 670 |           { value: "shop", label: "Shop-Favored" },
 671 |           { value: "off", label: "Off / Manual" },
 672 |         ]} value={roundOffMode} onChange={(v) => setRoundOffMode((v as RoundOffMode | null) ?? "customer")} />
 673 |         {settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress && (
 674 |           <HStack gap={2} vAlign="center" wrap="wrap">
 675 |             <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
 676 |             <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
 677 |               const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
 678 |               if (res?.ok) onSaved();
 679 |             }} />
 680 |           </HStack>
 681 |         )}
 682 |         <Section>
 683 |           <VStack gap={3}>
 684 |             <Heading level={2}>Counter Hardware</Heading>
 685 |             <Selector
 686 |               label="Paper Width"
 687 |               options={[
 688 |                 { value: "58", label: "58mm (32 chars)" },
 689 |                 { value: "80", label: "80mm (48 chars)" },
 690 |               ]}
 691 |               value={String(hardware.paperWidth)}
 692 |               onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
 693 |             />
 694 |             <HStack gap={2} wrap="wrap" vAlign="center">
 695 |               <Text type="label">Printer</Text>
 696 |               <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
 697 |             </HStack>
 698 |             {printers.length === 0 && (
 699 |               <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
 700 |             )}
 701 |             <List hasDividers>
 702 |               {printers.map((p) => (
 703 |                 <ListItem key={p.id} label={p.name}
 704 |                   description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
 705 |                   endContent={
 706 |                     <Button
 707 |                       label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
 708 |                       size="lg"
 709 |                       variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
 710 |                       onClick={() => setHardware({
 711 |                         ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
 712 |                       })}
 713 |                     />
 714 |                   } />
 715 |               ))}
 716 |             </List>
 717 |             <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
 718 |               const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
 719 |               if (saved?.ok) {
 720 |                 onSaved();
 721 |                 const test = await api.printTestReceipt();
 722 |                 if (!test.ok) setError(test.error.message);
 723 |                 else if (!test.value.success) setError(test.value.message ?? "Test print failed");
 724 |                 else setError("");
 725 |               }
 726 |             }} />
 727 |             <HStack gap={2} vAlign="center" wrap="wrap">
 728 |               <Text type="label">Auto-Print on Checkout</Text>
 729 |               <Button
 730 |                 label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
 731 |                 variant={hardware.autoPrint ? 'primary' : 'ghost'}
 732 |                 size="lg"
 733 |                 onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
 734 |               />
 735 |             </HStack>
 736 |             <VStack gap={1}>
 737 |               <Text type="label">Desktop Scanner Test</Text>
 738 |               <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
 739 |               <Text type="body" color="secondary">
 740 |                 {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
 741 |               </Text>
 742 |             </VStack>
 743 |           </VStack>
 744 |         </Section>
 745 |         <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
 746 |           const res = await run(() => api.updateStoreSettings({
 747 |             shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware, roundOffMode, invoicePrefix,
 748 |           }), "Settings saved");
 749 |           if (res?.ok) { onSaved(); onOpenChange(false); }
 750 |         }} />
 751 |       </VStack>
 752 |     </BottomSheet>
 753 |   );
 754 | }
 755 | 
 756 | function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill, settingsOpen, checkoutOpen, isMobile }: {
 757 |   api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
 758 |   customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
 759 |   storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
 760 |   settingsOpen: boolean; checkoutOpen: boolean; isMobile: boolean;
 761 | }) {
 762 |   const [query, setQuery] = useState("");
 763 |   const [searchDismissed, setSearchDismissed] = useState(false);
 764 |   const [isScanning, setIsScanning] = useState(false);
 765 |   const [variantModalOpenState, setVariantModalOpen] = useState(false);
 766 |   const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
 767 |   const [fractionalItem, setFractionalItem] = useState<CartItem | null>(null);
 768 |   const [fractionalQty, setFractionalQty] = useState("");
 769 |   const { error, notice, setError, run } = useAction();
 770 |   const searchRef = useRef<HTMLInputElement | null>(null);
 771 |   const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
 772 |   const results = products.filter((p) =>
 773 |     p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
 774 |   const totals = previewInvoiceTotals(cart, products);
 775 | 
 776 |   const addAndRefocus = async (productId: string, batchId?: string | null) => {
 777 |     const res = await run(() => api.addToCart(productId, 1, batchId));
 778 |     if (res?.ok) {
 779 |       setQuery("");
 780 |       await refresh();
 781 |       searchRef.current?.focus();
 782 |     }
 783 |   };
 784 | 
 785 |   const handleScan = async (code: string) => {
 786 |     const res = await api.resolveScanCode(code);
 787 |     if (!res.ok) { setError(res.error.message); return; }
 788 |     setError("");
 789 |     switch (res.value.type) {
 790 |       case 'batch':
 791 |         await addAndRefocus(res.value.productId, res.value.batchId);
 792 |         break;
 793 |       case 'product':
 794 |         await addAndRefocus(res.value.productId);
 795 |         break;
 796 |       case 'variant':
 797 |         setVariantProducts(res.value.products);
 798 |         setVariantModalOpen(true);
 799 |         break;
 800 |       case 'not_found':
 801 |         setError(`No item found for code ${res.value.code}`);
 802 |         break;
 803 |     }
 804 |   };
 805 | 
 806 |   // HID wedge is gated OFF whenever any sheet/modal is open (D16).
 807 |   useHidScanner({
 808 |     enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen,
 809 |     minBurstChars: 4,
 810 |     maxInterKeystrokeMs: 45,
 811 |     onScan: (code) => { void handleScan(code); },
 812 |   });
 813 | 
 814 |   const startMobileScan = async () => {
 815 |     // Desktop: HID wedge is primary; the button resolves the typed code
 816 |     // (preserves the typed-search scan path). Non-Tauri (mock/web) also
 817 |     // falls back to the typed code since no camera plugin is available.
 818 |     const inTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
 819 |     if (!isMobile || !inTauri) {
 820 |       await scanCode();
 821 |       return;
 822 |     }
 823 |     setIsScanning(true);
 824 |     document.documentElement.classList.add('scanning');
 825 |     document.body.classList.add('scanning');
 826 |     try {
 827 |       const result = await scan({
 828 |         windowed: true,
 829 |         formats: [Format.QRCode, Format.EAN13, Format.EAN8, Format.Code128, Format.UPC_A],
 830 |       });
 831 |       if (result?.content) await handleScan(result.content);
 832 |     } catch (err: unknown) {
 833 |       const msg = err instanceof Error ? err.message : String(err);
 834 |       if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
 835 |     } finally {
 836 |       document.documentElement.classList.remove('scanning');
 837 |       document.body.classList.remove('scanning');
 838 |       setIsScanning(false);
 839 |     }
 840 |   };
 841 | 
 842 |   const stopMobileScan = async () => {
 843 |     try { await cancel(); }
 844 |     catch { /* already closed */ }
 845 |     finally {
 846 |       document.documentElement.classList.remove('scanning');
 847 |       document.body.classList.remove('scanning');
 848 |       setIsScanning(false);
 849 |     }
 850 |   };
 851 | 
 852 |   // Scan: resolve typed/scanned code (batch QR, factory barcode, or SKU);
 853 |   // with an empty query, simulate a scan of the first search result.
 854 |   const scanCode = async () => {
 855 |     const code = query.trim();
 856 |     if (code !== "") {
 857 |       await handleScan(code);
 858 |       return;
 859 |     }
 860 |     const first = results[0] ?? products[0];
 861 |     if (first) void addAndRefocus(first.id);
 862 |   };
 863 | 
 864 |   const nextHoldLabel = () => {
 865 |     let n = heldBills.length + 1;
 866 |     let label = `Held ${n}`;
 867 |     while (heldBills.some((b) => b.label === label)) { n += 1; label = `Held ${n}`; }
 868 |     return label;
 869 |   };
 870 | 
 871 |   const changeQty = async (item: CartItem, delta: number) => {
 872 |     const product = productById.get(item.productId);
 873 |     const step = product ? stepFor(product.unit) : 1;
 874 |     const next = Math.round((item.qty + delta * step) * 1000) / 1000;
 875 |     if (next <= 0) { await run(() => api.removeCartItem(item.productId)); }
 876 |     else { await run(() => api.updateCartItem(item.productId, next)); }
 877 |     await refresh();
 878 |   };
 879 | 
 880 |   return (
 881 |     <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
 882 |       <Heading level={1}>Billing</Heading>
 883 |       <Feedback message={error} isError />
 884 |       <Feedback message={notice} />
 885 |       {lastInvoice && (
 886 |         <Receipt invoice={lastInvoice} products={products} storeSettings={storeSettings}
 887 |           customerName={customers.find((c) => c.id === lastInvoice.customerId)?.name}
 888 |           onNewBill={() => { setQuery(""); onNewBill?.(); }} />
 889 |       )}
 890 |       <Section>
 891 |         <VStack gap={3}>
 892 |           <HStack gap={2} vAlign="center" wrap="wrap">
 893 |             <Popover
 894 |               label="Product search results"
 895 |               placement="below"
 896 |               alignment="start"
 897 |               hasLightDismiss
 898 |               hasEscapeDismiss
 899 |               hasCloseButton={false}
 900 |               hasAutoFocus={false}
 901 |               width="auto"
 902 |               padding={2}
 903 |               isOpen={query.trim() !== "" && results.length > 0 && !searchDismissed}
 904 |               onOpenChange={(o) => setSearchDismissed(!o)}
 905 |               content={
 906 |                 <VStack gap={1} width="auto">
 907 |                   <List hasDividers>
 908 |                     {results.slice(0, 4).map((p) => (
 909 |                       <ListItem key={p.id} label={p.name} data-testid="autocomplete-row"
 910 |                         description={<Text type="supporting" hasTabularNumbers>{`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}</Text>}
 911 |                         startContent={
 912 |                           <Thumbnail
 913 |                             src={productImageSrc(p)}
 914 |                             alt={`${p.name} photo`} label={p.name} style={{ width: "2.8rem", height: "2.8rem" }}
 915 |                           />
 916 |                         }
 917 |                         endContent={<Button label={`Add ${p.name}`} size="lg" variant="secondary" onClick={() => void addAndRefocus(p.id)}>+ Add</Button>} />
 918 |                     ))}
 919 |                   </List>
 920 |                   <Text type="supporting" color="secondary">{`Showing top ${Math.min(4, results.length)} of ${results.length} — type to narrow`}</Text>
 921 |                 </VStack>
 922 |               }
 923 |             >
 924 |               <HStack gap={1} vAlign="center">
 925 |                 <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
 926 |                   onChange={(v) => { setQuery(v); setSearchDismissed(false); }} ref={searchRef} />
 927 |                 <Button label="Show search results" size="lg" variant="ghost" isIconOnly
 928 |                   icon={<SvgIcon name="chevron-down" />} />
 929 |               </HStack>
 930 |             </Popover>
 931 |             <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
 932 |               icon={<SvgIcon name="scan" />} onClick={() => { void startMobileScan(); }} />
 933 |           </HStack>
 934 |         </VStack>
 935 |       </Section>
 936 |       <Section>
 937 |         <VStack gap={3}>
 938 |           <Heading level={2}>Cart</Heading>
 939 |           {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
 940 |           <List hasDividers>
 941 |             {cart.map((item) => {
 942 |               const p = productById.get(item.productId);
 943 |               const overStock = p !== undefined && item.qty > p.stockQty;
 944 |               const isFractional = p?.unit === "kg" || p?.unit === "g" || p?.unit === "ltr";
 945 |               return (
 946 |                 <ListItem key={item.productId}
 947 |                   label={p?.name ?? item.productId}
 948 |                   description={`${item.qty} ${p?.unit ?? ""} • ${fmt(lineGrossPaise(item))}`}
 949 |                   endContent={
 950 |                     <VStack gap={1} align="end">
 951 |                       {overStock && (
 952 |                         <Badge label={p.stockQty <= 0 ? "0 in stock" : `Only ${p.stockQty} left`} variant={p.stockQty <= 0 ? "error" : "warning"} />
 953 |                       )}
 954 |                       <HStack gap={1} vAlign="center">
 955 |                         <HStack gap={0} vAlign="center" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-element)" }}>
 956 |                           <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
 957 |                           {isFractional ? (
 958 |                             <Button label={`Edit quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => { setFractionalItem(item); setFractionalQty(String(item.qty)); }}>{String(item.qty)}</Button>
 959 |                           ) : (
 960 |                             <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
 961 |                           )}
 962 |                           <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
 963 |                         </HStack>
 964 |                         <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" isIconOnly
 965 |                           icon={<SvgIcon name="trash" />}
 966 |                           onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }} />
 967 |                       </HStack>
 968 |                     </VStack>
 969 |                   } />
 970 |               );
 971 |             })}
 972 |           </List>
 973 |           <Text type="large" weight="bold" hasTabularNumbers>{`Total ${fmt(totals.totalPaise)}`}</Text>
 974 |         </VStack>
 975 |       </Section>
 976 |       <Section>
 977 |         <VStack gap={3}>
 978 |           <Heading level={2}>{`Held Bills (${heldBills.length}/3)`}</Heading>
 979 |           <HStack gap={2} wrap="wrap" aria-label="Held bills">
 980 |             <Button label="Active bill" size="lg" variant="primary">Active</Button>
 981 |             {heldBills.map((b) => (
 982 |               <Button key={b.id} label={`Switch to held bill ${b.label}`} size="lg" variant="secondary"
 983 |                 icon={<SvgIcon name="pause" />}
 984 |                 onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
 985 |                 {`Held ${b.label}`}
 986 |               </Button>
 987 |             ))}
 988 |             <Button label="Hold bill" size="lg" variant="ghost" icon={<SvgIcon name="pause" />}
 989 |               onClick={async () => {
 990 |                 const res = await run(() => api.holdBill(nextHoldLabel()), "Bill held");
 991 |                 if (res?.ok) await refresh();
 992 |               }}>
 993 |               + Hold
 994 |             </Button>
 995 |           </HStack>
 996 |           <List hasDividers>
 997 |             {heldBills.map((b) => (
 998 |               <ListItem key={b.id} label={b.label}
 999 |                 description={`${b.items.length} lines • ${customers.find((c) => c.id === b.customerId)?.name ?? "Walk-in"}`}
1000 |                 endContent={
1001 |                   <HStack gap={1} vAlign="center">
1002 |                     <Badge label="Held" variant="warning" />
1003 |                     <Button label={`Recall ${b.label}`} size="lg" onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>Recall</Button>
1004 |                     <Button label={`Delete held bill ${b.label}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.deleteHeldBill(b.id)); await refresh(); }}>Delete</Button>
1005 |                   </HStack>
1006 |                 } />
1007 |             ))}
1008 |           </List>
1009 |         </VStack>
1010 |       </Section>
1011 |       {isMobile && isScanning && (
1012 |         <VStack gap={3} padding={4} width="100%" height="100%"
1013 |           style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
1014 |           <Heading level={3}>Scanning</Heading>
1015 |           <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
1016 |           <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
1017 |         </VStack>
1018 |       )}
1019 |       <BottomSheet isOpen={fractionalItem !== null} onOpenChange={(o) => { if (!o) setFractionalItem(null); }} label="Edit quantity" padding={4}>
1020 |         <VStack gap={3}>
1021 |           <Heading level={2}>Edit quantity</Heading>
1022 |           <TextInput label="Quantity" inputMode="decimal" value={fractionalQty} onChange={setFractionalQty} />
1023 |           <Text type="body" color="secondary">Fractional quantities like 0.25, 0.5, 1.25 are supported for kg/g/ltr items.</Text>
1024 |           <Button label="Save quantity" variant="primary" size="lg" onClick={async () => {
1025 |             if (!fractionalItem) return;
1026 |             const qty = Number(fractionalQty);
1027 |             const res = await run(() => api.updateCartItem(fractionalItem.productId, qty));
1028 |             if (res?.ok) { setFractionalItem(null); await refresh(); }
1029 |           }} />
1030 |         </VStack>
1031 |       </BottomSheet>
1032 |       <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
1033 |         label="Select Variant" padding={4}>
1034 |         <VStack gap={2}>
1035 |           <Heading level={2}>Select Variant</Heading>
1036 |           <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
1037 |           <List hasDividers>
1038 |             {variantProducts.map((p) => (
1039 |               <ListItem key={p.productId} label={p.productName}
1040 |                 description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
1041 |                 endContent={
1042 |                   <Button label={`Add ${p.productName}`} size="lg"
1043 |                     onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
1044 |                 } />
1045 |             ))}
1046 |           </List>
1047 |         </VStack>
1048 |       </BottomSheet>
1049 |     </VStack>
1050 |   );
1051 | }
1052 | 
1053 | function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess, refresh }: {
1054 |   api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1055 |   onOpenSettings?: () => void;
1056 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
1057 |   refresh: () => Promise<void>;
1058 | }) {
1059 |   const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
1060 |   // "__walkin__" is the explicit Walk-in sentinel; undefined = no selection yet.
1061 |   // Submitted null/Walk-in is only ever the result of that explicit choice (§3.4).
1062 |   const [customerSelection, setCustomerSelection] = useState<string | undefined>(undefined);
1063 |   const [localCustomers, setLocalCustomers] = useState<Customer[]>(customers);
1064 |   useEffect(() => { setLocalCustomers(customers); }, [customers]);
1065 |   const [showAddCustomer, setShowAddCustomer] = useState(false);
1066 |   const [newCustomerName, setNewCustomerName] = useState("");
1067 |   const [newCustomerPhone, setNewCustomerPhone] = useState("");
1068 |   const [addCustomerError, setAddCustomerError] = useState("");
1069 |   const [customerError, setCustomerError] = useState("");
1070 |   const [customerQuery, setCustomerQuery] = useState("");
1071 |   const [discountError, setDiscountError] = useState("");
1072 |   const [roundOffError, setRoundOffError] = useState("");
1073 |   const [discount, setDiscount] = useState("");
1074 |   const [roundOff, setRoundOff] = useState("");
1075 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
1076 |   const { error, setError, run } = useAction();
1077 |   useEffect(() => {
1078 |     if (isOpen) setRoundOffMode(storeSettings?.roundOffMode ?? "customer");
1079 |   }, [isOpen, storeSettings]);
1080 |   const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
1081 |   const roundOffPaise = roundOff.trim() === "" ? 0 : parseRoundOffPaise(roundOff);
1082 |   const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, Number.isSafeInteger(roundOffPaise) ? roundOffPaise : 0, roundOffMode);
1083 |   const createCustomer = async () => {
1084 |     setAddCustomerError("");
1085 |     const res = await api.addCustomer({ name: newCustomerName, phone: newCustomerPhone });
1086 |     if (!res.ok) { setAddCustomerError(res.error.message); return; }
1087 |     setLocalCustomers((prev) => [...prev, res.value]);
1088 |     setCustomerSelection(res.value.id);
1089 |     setShowAddCustomer(false);
1090 |     setNewCustomerName("");
1091 |     setNewCustomerPhone("");
1092 |     await refresh();
1093 |   };
1094 | 
1095 |   const confirm = async () => {
1096 |     setError("");
1097 |     setCustomerError("");
1098 |     setDiscountError("");
1099 |     setRoundOffError("");
1100 |     // §3.4 fail-closed: a submitted non-null customerId absent from a fresh
1101 |     // listCustomers() blocks checkout with inline not_found — never Walk-in.
1102 |     let submittedCustomerId: string | undefined;
1103 |     if (customerSelection && customerSelection !== "__walkin__") {
1104 |       const fresh = await api.listCustomers();
1105 |       const freshList = fresh.ok ? fresh.value : localCustomers;
1106 |       const found = freshList.find((c) => c.id === customerSelection);
1107 |       if (!found) {
1108 |         setCustomerError("Customer not found");
1109 |         return;
1110 |       }
1111 |       if (mode === "credit_khata" && found.creditBalancePaise < 0) {
1112 |         setCustomerError("Advance customers cannot use Khata");
1113 |         return;
1114 |       }
1115 |       submittedCustomerId = customerSelection;
1116 |     }
1117 |     if (discount.trim() !== "") {
1118 |       if (!Number.isSafeInteger(discountPaise) || discountPaise < 0) { setDiscountError("Enter valid discount"); return; }
1119 |       if (discountPaise > totals.subtotalPaise) { setDiscountError("Discount exceeds subtotal"); return; }
1120 |     }
1121 |     if (roundOffMode === "off" && roundOff.trim() !== "") {
1122 |       const t = roundOff.trim();
1123 |       if (!/^-?\d{1,2}$/.test(t) || Number(t) < -99 || Number(t) > 99) {
1124 |         setRoundOffError("Round-off must be an integer between -99 and 99 paise");
1125 |         return;
1126 |       }
1127 |     }
1128 |     const res = await run(() => api.checkout({
1129 |       paymentMode: mode, discountPaise, roundOffPaise: roundOffMode === "off" ? roundOffPaise : 0, roundOffMode,
1130 |       ...(submittedCustomerId ? { customerId: submittedCustomerId } : {}),
1131 |     }));
1132 |     if (res?.ok) {
1133 |       onSuccess(res.value);
1134 |       onOpenChange(false);
1135 |       // Auto-scroll to receipt after state update (immediate confirmation).
1136 |       // Decision Option B: poll briefly (bounded: MAX_ATTEMPTS x 50ms) only
1137 |       // until the heading holds focus stably after the sheet closes, and
1138 |       // cancel IMMEDIATELY on any user pointer/key interaction so focus is
1139 |       // never stolen from e.g. Share on WhatsApp / New Bill taps within 1s.
1140 |       // #receipt-heading has tabIndex={-1} so .focus() works once mounted.
1141 |       const MAX_ATTEMPTS = 20;
1142 |       const STABLE_FOCUS_TICKS = 6;
1143 |       let attempts = 0;
1144 |       let scrolled = false;
1145 |       let stableFocusTicks = 0;
1146 |       let cancelled = false;
1147 |       let timer: ReturnType<typeof setTimeout> | null = null;
1148 |       const stopScroll = () => {
1149 |         cancelled = true;
1150 |         if (timer !== null) clearTimeout(timer);
1151 |         window.removeEventListener("pointerdown", stopScroll);
1152 |         window.removeEventListener("keydown", stopScroll);
1153 |       };
1154 |       window.addEventListener("pointerdown", stopScroll);
1155 |       window.addEventListener("keydown", stopScroll);
1156 |       const tryScroll = () => {
1157 |         if (cancelled) return;
1158 |         const el = document.getElementById("receipt-heading");
1159 |         if (el) {
1160 |           if (document.activeElement === el) {
1161 |             stableFocusTicks += 1;
1162 |             if (stableFocusTicks >= STABLE_FOCUS_TICKS) { stopScroll(); return; }
1163 |           } else {
1164 |             stableFocusTicks = 0;
1165 |           }
1166 |           if (!scrolled) {
1167 |             el.scrollIntoView({ behavior: "smooth", block: "start" });
1168 |             scrolled = true;
1169 |           }
1170 |           el.focus();
1171 |         }
1172 |         attempts += 1;
1173 |         if (attempts < MAX_ATTEMPTS) timer = setTimeout(tryScroll, 50);
1174 |         else stopScroll();
1175 |       };
1176 |       timer = setTimeout(tryScroll, 0);
1177 |     }
1178 |   };
1179 | 
1180 |   return (
1181 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Checkout" padding={4} height="tall">
1182 |       <VStack gap={3}>
1183 |         <Heading level={2}>Checkout</Heading>
1184 |         <Feedback message={error} isError />
1185 |         <HStack gap={2} wrap="wrap">
1186 |           <Button label="Cash" size="lg" variant={mode === "cash" ? "primary" : "secondary"} onClick={() => setMode("cash")} />
1187 |           <Button label="UPI" size="lg" variant={mode === "upi" ? "primary" : "secondary"} onClick={() => setMode("upi")} />
1188 |           <Button label="Credit-Khata" size="lg" variant={mode === "credit_khata" ? "primary" : "secondary"} onClick={() => setMode("credit_khata")} />
1189 |         </HStack>
1190 |         {mode === "upi" && (
1191 |           storeSettings?.upiId ? (
1192 |             <UpiQrImage uri={buildUpiUri(storeSettings.upiId, storeSettings.shopName, totals.totalPaise, "Hal-Khata bill")} />
1193 |           ) : (
1194 |             <VStack gap={2}>
1195 |               <Text type="body" color="secondary">Add your UPI ID in Store Settings to show a dynamic QR code for this bill.</Text>
1196 |               {onOpenSettings && (
1197 |                 <Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings} />
1198 |               )}
1199 |             </VStack>
1200 |           )
1201 |         )}
1202 |         <TextInput label="Search customers" placeholder="Search customers" value={customerQuery}
1203 |           onChange={(v) => setCustomerQuery(v.trim().slice(0, 64))} />
1204 |         <Button label="Add new customer" size="lg" variant="secondary" onClick={() => { setShowAddCustomer((s) => !s); setAddCustomerError(""); }}>+ Add new customer</Button>
1205 |         <Selector label="Customer" placeholder="Select customer" size="lg"
1206 |           options={[
1207 |             { value: "__walkin__", label: "Walk-in" },
1208 |             ...localCustomers
1209 |               .filter((c) => customerQuery.trim() === "" || c.name.toLowerCase().includes(customerQuery.trim().toLowerCase()))
1210 |               .map((c) => ({ value: c.id, label: `${c.name} — ${fmtBalance(c.creditBalancePaise)}` })),
1211 |           ]}
1212 |           value={customerSelection} onChange={(v) => { setCustomerSelection(v ?? undefined); setCustomerError(""); }} />
1213 |         <Feedback message={customerError} isError />
1214 |         {showAddCustomer && (
1215 |           <VStack gap={2}>
1216 |             <TextInput label="New customer name" value={newCustomerName} onChange={setNewCustomerName} />
1217 |             <TextInput label="New customer phone" value={newCustomerPhone} onChange={setNewCustomerPhone} />
1218 |             <Feedback message={addCustomerError} isError />
1219 |             <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1220 |           </VStack>
1221 |         )}
1222 |         <TextInput label="Discount (₹)" value={discount} inputMode="decimal" onChange={(v) => { setDiscount(v); setDiscountError(""); }} />
1223 |         <Feedback message={discountError} isError />
1224 |         <SegmentedControl label="Rounding mode" size="lg" value={roundOffMode} onChange={(v) => setRoundOffMode(v as RoundOffMode)}>
1225 |           <SegmentedControlItem value="customer" label="Customer-Favored" />
1226 |           <SegmentedControlItem value="shop" label="Shop-Favored" />
1227 |           <SegmentedControlItem value="off" label="Off / Manual" />
1228 |         </SegmentedControl>
1229 |         {roundOffMode === "off" && (
1230 |           <>
1231 |             <TextInput label="Round-off (paise)" value={roundOff} inputMode="numeric" onChange={(v) => { setRoundOff(v); setRoundOffError(""); }} />
1232 |             <Feedback message={roundOffError} isError />
1233 |           </>
1234 |         )}
1235 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
1236 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Incl. CGST ${fmt(totals.cgstPaise)} • Incl. SGST ${fmt(totals.sgstPaise)}`}</Text>
1237 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Discount −${fmt(totals.discountPaise)}`}</Text>
1238 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Round-off ${fmtSigned(totals.roundOffPaise)}`}</Text>
1239 |         <Text type="large" weight="bold" hasTabularNumbers display="block" justify="end">{`Total ${fmt(totals.totalPaise)}`}</Text>
1240 |         <Button label="Confirm checkout" variant="primary" size="lg" onClick={() => void confirm()} />
1241 |       </VStack>
1242 |     </BottomSheet>
1243 |   );
1244 | }
1245 | 
1246 | interface ProductFormState {
1247 |   name: string; sku: string; unit: Unit; price: string; mrp: string; cost: string;
1248 |   gst: string; stock: string; low: string; barcode: string;
1249 | }
1250 | const emptyForm: ProductFormState = { name: "", sku: "", unit: "pcs", price: "", mrp: "", cost: "", gst: "0", stock: "0", low: "0", barcode: "" };
1251 | 
1252 | function InventoryScreen({ api, products, refresh, isMobile }: {
1253 |   api: PosApi; products: Product[]; refresh: () => Promise<void>; isMobile: boolean;
1254 | }) {
1255 |   const [query, setQuery] = useState("");
1256 |   const [formOpen, setFormOpen] = useState(false);
1257 |   const [editing, setEditing] = useState<Product | null>(null);
1258 |   const [form, setForm] = useState<ProductFormState>(emptyForm);
1259 |   const [restockProduct, setRestockProduct] = useState<Product | null>(null);
1260 |   const [restockQty, setRestockQty] = useState("");
1261 |   const [photoFile, setPhotoFile] = useState<File | null>(null);
1262 |   const [photoDataUrl, setPhotoDataUrl] = useState("");
1263 |   const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
1264 |   const [detailsBatches, setDetailsBatches] = useState<ProductBatch[]>([]);
1265 |   const [qrCodeText, setQrCodeText] = useState("");
1266 |   const [qrDataUrl, setQrDataUrl] = useState("");
1267 |   const [importOpen, setImportOpen] = useState(false);
1268 |   const [importText, setImportText] = useState("");
1269 |   const [importResult, setImportResult] = useState<ImportResult | null>(null);
1270 |   const { error, notice, setError, setNotice, run } = useAction();
1271 | 
1272 |   useEffect(() => {
1273 |     if (!qrCodeText) { setQrDataUrl(""); return; }
1274 |     let cancelled = false;
1275 |     void QRCode.toDataURL(qrCodeText, { margin: 1, width: 256 })
1276 |       .then((u) => { if (!cancelled) setQrDataUrl(u); })
1277 |       .catch(() => { if (!cancelled) setQrDataUrl(""); });
1278 |     return () => { cancelled = true; };
1279 |   }, [qrCodeText]);
1280 |   const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
1281 | 
1282 |   const openAdd = () => {
1283 |     setEditing(null); setForm(emptyForm); setError("");
1284 |     setPhotoFile(null); setPhotoDataUrl("");
1285 |     setFormOpen(true);
1286 |   };
1287 |   const openEdit = (p: Product) => {
1288 |     setEditing(p); setError("");
1289 |     setPhotoFile(null);
1290 |     setPhotoDataUrl(p.imagePath && p.imagePath.startsWith("data:") ? p.imagePath : "");
1291 |     setForm({ name: p.name, sku: p.sku, unit: p.unit, price: String(p.unitPricePaise / 100), mrp: String(p.mrpPaise / 100), cost: String(p.costPaise / 100), gst: String(p.gstRateBps), stock: String(p.stockQty), low: String(p.lowThreshold), barcode: p.barcode ?? "" });
1292 |     setFormOpen(true);
1293 |   };
1294 |   const previewSku = editing ? editing.sku : generateSku(form.name.trim() || "Item", products.length + 1);
1295 |   const save = async () => {
1296 |     const payload = {
1297 |       name: form.name, sku: previewSku, unit: form.unit,
1298 |       unitPricePaise: form.price.trim() === "" ? NaN : parseRupeesToPaise(form.price),
1299 |       mrpPaise: form.mrp.trim() === "" ? NaN : parseRupeesToPaise(form.mrp),
1300 |       costPaise: form.cost.trim() === "" ? NaN : parseRupeesToPaise(form.cost),
1301 |       gstRateBps: Number(form.gst) as Product["gstRateBps"],
1302 |       stockQty: Number(form.stock), lowThreshold: Number(form.low),
1303 |       imagePath: editing?.imagePath ?? null, barcode: form.barcode.trim() === "" ? null : form.barcode.trim(),
1304 |     };
1305 |     const res = editing
1306 |       ? await run(() => api.updateProduct(editing.id, payload), "Product saved")
1307 |       : await run(() => api.addProduct(payload), "Product added");
1308 |     if (res?.ok) {
1309 |       if (photoDataUrl) {
1310 |         const imgRes = await api.saveProductImage(res.value.id, photoDataUrl);
1311 |         if (!imgRes.ok) setError(imgRes.error.message);
1312 |       }
1313 |       setFormOpen(false); await refresh();
1314 |     }
1315 |   };
1316 | 
1317 |   const openDetails = async (p: Product) => {
1318 |     setDetailsProduct(p);
1319 |     setQrCodeText("");
1320 |     setError("");
1321 |     const res = await api.listProductBatches(p.id);
1322 |     if (res.ok) setDetailsBatches(res.value); else { setDetailsBatches([]); setError(res.error.message); }
1323 |   };
1324 | 
1325 |   // Live import dry-run preview via the unified client parser (b-03.1 D7).
1326 |   const importParse = parseImportInput(importText);
1327 |   const importPreview = importParse.ok ? importParse.preview : null;
1328 |   // Valid preview entries keep their ORIGINAL row index: the backend only
1329 |   // receives the valid subset, so its error indices are relative to this
1330 |   // array and must map back via validEntries[e.index].index.
1331 |   const validEntries = importPreview
1332 |     ? importPreview.rows.filter((r) => r.valid && r.product)
1333 |     : [];
1334 |   const validImportRows: ImportProduct[] = validEntries.map((r) => r.product as ImportProduct);
1335 | 
1336 |   return (
1337 |     <VStack gap={4} style={{ paddingTop: "var(--spacing-4)" }}>
1338 |       <Heading level={1}>Inventory</Heading>
1339 |       <Feedback message={error} isError />
1340 |       <Feedback message={notice} />
1341 |       <Section>
1342 |         <VStack gap={3} padding={2}>
1343 |           <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
1344 |           <HStack gap={2} wrap="wrap">
1345 |             <Button label="Add product" variant="primary" size="lg" onClick={openAdd}>+ Add</Button>
1346 |             <Button label="Import JSON" variant="secondary" size="lg" icon={<SvgIcon name="file" />}
1347 |               onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
1348 |           </HStack>
1349 |         </VStack>
1350 |       </Section>
1351 |       {isMobile ? (
1352 |         <VStack gap={2}>
1353 |           {filtered.map((p) => {
1354 |             const b = stockBadge(p);
1355 |             return (
1356 |               <Card key={p.id} padding={3}>
1357 |                 <VStack gap={2}>
1358 |                   <HStack gap={2} justify="between" vAlign="center">
1359 |                     <VStack gap={0}>
1360 |                       <Text type="large" weight="bold" display="block">{p.name}</Text>
1361 |                       <Text type="supporting" hasTabularNumbers display="block">{`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}</Text>
1362 |                     </VStack>
1363 |                     <Badge label={b.label} variant={b.variant} />
1364 |                   </HStack>
1365 |                   <HStack gap={2} wrap="wrap">
1366 |                     <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1367 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1368 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1369 |                   </HStack>
1370 |                 </VStack>
1371 |               </Card>
1372 |             );
1373 |           })}
1374 |         </VStack>
1375 |       ) : (
1376 |         <VStack style={{ maxWidth: "calc(var(--spacing-12) * 24)", whiteSpace: "nowrap" }}>
1377 |           <Table<Product & Record<string, unknown>>
1378 |             data={filtered as Array<Product & Record<string, unknown>>}
1379 |             idKey="id"
1380 |             hasHover
1381 |             plugins={{
1382 |               nowrapHeaders: {
1383 |                 transformHeaderCell: (props) => ({
1384 |                   ...props,
1385 |                   htmlProps: { ...props.htmlProps, style: { ...props.htmlProps.style, whiteSpace: "nowrap" } },
1386 |                 }),
1387 |               },
1388 |             }}
1389 |             columns={[
1390 |               { key: "name", header: "Product", renderCell: (p: Product) => `${p.name} (${p.sku})` },
1391 |               { key: "stockQty", header: "Stock", renderCell: (p: Product) => `${p.stockQty} ${p.unit}` },
1392 |               { key: "status", header: "Status", renderCell: (p: Product) => { const b = stockBadge(p); return <Badge label={b.label} variant={b.variant} />; } },
1393 |               { key: "unitPricePaise", header: "Price", renderCell: (p: Product) => fmt(p.unitPricePaise) },
1394 |               {
1395 |                 key: "actions", header: "Actions", renderCell: (p: Product) => (
1396 |                   <HStack gap={1}>
1397 |                     <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1398 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1399 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1400 |                   </HStack>
1401 |                 ),
1402 |               },
1403 |             ]}
1404 |           />
1405 |         </VStack>
1406 |       )}
1407 |       <BottomSheet isOpen={formOpen} onOpenChange={setFormOpen} label={editing ? "Edit product" : "Add product"} padding={4} height="tall">
1408 |         <VStack gap={3}>
1409 |           <Heading level={2}>{editing ? "Edit product" : "Add product"}</Heading>
1410 |           <Feedback message={error} isError />
1411 |           <TextInput label="Product name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
1412 |           <TextInput label="SKU" value={previewSku} onChange={() => undefined} isReadOnly />
1413 |           <HStack gap={2} vAlign="center">
1414 |             <SvgIcon name="camera" />
1415 |             <FileInput label="Product photo" accept="image/*" maxSize={5242880}
1416 |               value={photoFile}
1417 |               onChange={async (files) => {
1418 |                 const f = Array.isArray(files) ? files[0] ?? null : files;
1419 |                 setPhotoFile(f);
1420 |                 if (f) {
1421 |                   try { setPhotoDataUrl(await resizeImageToWebp(f)); }
1422 |                   catch { setError("Could not read that image"); }
1423 |                 }
1424 |               }} />
1425 |           </HStack>
1426 |           {photoDataUrl && (
1427 |             <Thumbnail src={photoDataUrl} alt="Product photo preview" label="Product photo preview"
1428 |               style={{ width: "6rem", height: "6rem" }} />
1429 |           )}
1430 |           <TextInput label="Factory barcode" value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
1431 |           <Selector label="Unit" options={[{ value: "pcs", label: "pcs" }, { value: "kg", label: "kg" }, { value: "g", label: "g" }, { value: "ltr", label: "ltr" }]}
1432 |             value={form.unit} onChange={(v) => setForm({ ...form, unit: (v as Unit | null) ?? "pcs" })} />
1433 |           <TextInput label="Selling price (₹)" inputMode="decimal" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
1434 |           <TextInput label="MRP (₹)" inputMode="decimal" value={form.mrp} onChange={(v) => setForm({ ...form, mrp: v })} />
1435 |           <TextInput label="Cost (₹)" inputMode="decimal" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} />
1436 |           <Selector label="GST rate" options={[{ value: "0", label: "0%" }, { value: "500", label: "5%" }, { value: "1200", label: "12%" }, { value: "1800", label: "18%" }, { value: "2800", label: "28%" }]}
1437 |             value={form.gst} onChange={(v) => setForm({ ...form, gst: v ?? "0" })} />
1438 |           <TextInput label="Stock qty" inputMode="decimal" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
1439 |           <TextInput label="Low threshold" inputMode="decimal" value={form.low} onChange={(v) => setForm({ ...form, low: v })} />
1440 |           <HStack gap={2} wrap="wrap">
1441 |             <Button label="Save product" variant="primary" size="lg" onClick={() => void save()} />
1442 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setFormOpen(false)} />
1443 |           </HStack>
1444 |         </VStack>
1445 |       </BottomSheet>
1446 |       <BottomSheet isOpen={restockProduct !== null} onOpenChange={(o) => { if (!o) setRestockProduct(null); }} label="Stock in" padding={4}>
1447 |         <VStack gap={3}>
1448 |           <Heading level={2}>{`Stock in — ${restockProduct?.name ?? ""}`}</Heading>
1449 |           <Feedback message={error} isError />
1450 |           <TextInput label="Quantity to add" inputMode="decimal" value={restockQty} onChange={(v) => setRestockQty(v)} />
1451 |           <Button label="Stock in" variant="primary" size="lg" onClick={async () => {
1452 |             if (!restockProduct) return;
1453 |             const res = await run(() => api.stockIn(restockProduct.id, Number(restockQty)), "Stock added");
1454 |             if (res?.ok) { setRestockProduct(null); await refresh(); }
1455 |           }} />
1456 |         </VStack>
1457 |       </BottomSheet>
1458 |       <BottomSheet isOpen={detailsProduct !== null} onOpenChange={(o) => { if (!o) setDetailsProduct(null); }} label="Product details" padding={4} height="tall">
1459 |         <VStack gap={3}>
1460 |           <Heading level={2}>{detailsProduct?.name ?? "Product"}</Heading>
1461 |           <Feedback message={error} isError />
1462 |           {detailsProduct && (
1463 |             <>
1464 |               <Thumbnail
1465 |                 src={productImageSrc(detailsProduct) ?? (photoDataUrl && editing?.id === detailsProduct.id ? photoDataUrl : undefined)}
1466 |                 alt={`${detailsProduct.name} photo`} label={detailsProduct.name}
1467 |                 style={{ width: "6rem", height: "6rem" }} />
1468 |               <Badge label={detailsProduct.sku} />
1469 |               <Text type="code" hasTabularNumbers display="block">{detailsProduct.sku}</Text>
1470 |               <Button label={`QR Label ${detailsProduct.sku}`} variant="secondary" size="lg"
1471 |                 icon={<SvgIcon name="qr" />} onClick={() => setQrCodeText(detailsProduct.sku)}>QR Label</Button>
1472 |               <Collapsible trigger={<Text type="label" weight="bold">More details</Text>} defaultIsOpen={false}>
1473 |                 <VStack gap={1}>
1474 |                   <Text type="body" hasTabularNumbers display="block">{`Cost ${fmt(detailsProduct.costPaise)}`}</Text>
1475 |                   <Text type="body" hasTabularNumbers display="block">{`MRP ${fmt(detailsProduct.mrpPaise)}`}</Text>
1476 |                   <Text type="body" hasTabularNumbers display="block">{`GST ${detailsProduct.gstRateBps / 100}%`}</Text>
1477 |                   <Text type="body" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode ?? "—"}`}</Text>
1478 |                   <Text type="body" hasTabularNumbers display="block">{`Low threshold ${detailsProduct.lowThreshold}`}</Text>
1479 |                   <Text type="body" hasTabularNumbers display="block">{`Expiry ${detailsBatches.map((b) => b.expiryDate).find((d) => d !== null) ?? "—"}`}</Text>
1480 |                 </VStack>
1481 |               </Collapsible>
1482 |               <Heading level={3}>Batches</Heading>
1483 |               {detailsBatches.length === 0 && <Text type="body" color="secondary">No batches yet.</Text>}
1484 |               <List hasDividers>
1485 |                 {detailsBatches.map((b) => (
1486 |                   <ListItem key={b.id} label={b.batchCode}
1487 |                     description={<Text type="supporting" hasTabularNumbers>{`${b.qtyRemaining} / ${b.qtyReceived} remaining • Expires ${b.expiryDate ?? "—"}`}</Text>}
1488 |                     endContent={
1489 |                       <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<SvgIcon name="qr" />}
1490 |                         onClick={() => setQrCodeText(b.batchCode)} />
1491 |                     } />
1492 |                 ))}
1493 |               </List>
1494 |               {qrCodeText && qrDataUrl && (
1495 |                 <VStack gap={1} align="center">
1496 |                   <Thumbnail src={qrDataUrl} alt={`QR code for ${qrCodeText}`} label={`QR code for ${qrCodeText}`}
1497 |                     style={{ width: "10rem", height: "10rem" }} />
1498 |                   <Text type="code" hasTabularNumbers>{qrCodeText}</Text>
1499 |                 </VStack>
1500 |               )}
1501 |             </>
1502 |           )}
1503 |         </VStack>
1504 |       </BottomSheet>
1505 |       <BottomSheet isOpen={importOpen} onOpenChange={setImportOpen} label="Import JSON" padding={4} height="tall">
1506 |         <VStack gap={3}>
1507 |           <Heading level={2}>Import JSON</Heading>
1508 |           <Feedback message={error} isError />
1509 |           <Feedback message={notice} />
1510 |           <Button label="Copy AI Prompt" variant="secondary" size="lg" onClick={async () => {
1511 |             try { await navigator.clipboard.writeText(IMPORT_AI_PROMPT); setNotice("AI prompt copied"); }
1512 |             catch { setError("Clipboard unavailable"); }
1513 |           }} />
1514 |           <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg", ...}]' value={importText} onChange={(v) => { setImportText(v); setImportResult(null); setNotice(""); }} />
1515 |           {!importParse.ok && importText.trim() !== "" && (
1516 |             <Text type="body" color="secondary">{importParse.message}</Text>
1517 |           )}
1518 |           {importResult && (
1519 |             <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + importResult.errors.length} row errors`}</Text>
1520 |           )}
1521 |           {importPreview && importPreview.rows.length > 0 && (
1522 |             <VStack gap={2}>
1523 |               <List hasDividers header={<Heading level={3}>Validation</Heading>}>
1524 |                 {importPreview.rows.map((row) => {
1525 |                   // Backend error indices are validEntries-relative; map back
1526 |                   // to the original preview row index before matching.
1527 |                   const validPos = validEntries.findIndex((r) => r.index === row.index);
1528 |                   const mappedIndex = validPos >= 0 ? validEntries[validPos].index : -1;
1529 |                   const resultError = mappedIndex >= 0
1530 |                     ? importResult?.errors.find((e) => validEntries[e.index]?.index === mappedIndex)?.error
1531 |                     : undefined;
1532 |                   const msg = resultError ?? row.error ?? null;
1533 |                   return (
1534 |                     <ListItem key={row.index} label={(row.product?.name ?? "").trim() || `Row ${row.index + 1}`}
1535 |                       description={msg ? `✗ Error: ${msg}` : "✓ Valid"}
1536 |                       endContent={<Badge label={msg ? "Error" : "Valid"} variant={msg ? "error" : "success"} />} />
1537 |                   );
1538 |                 })}
1539 |               </List>
1540 |               <Text type="supporting" color="secondary" hasTabularNumbers>{`${importPreview.validCount} valid, ${importPreview.errorCount} errors`}</Text>
1541 |             </VStack>
1542 |           )}
1543 |           <HStack gap={2} wrap="wrap">
1544 |             <Button label={`Import ${validImportRows.length} Valid Items`} variant="primary" size="lg"
1545 |               isDisabled={!importParse.ok || importPreview?.validCount === 0}
1546 |               onClick={async () => {
1547 |                 const res = await run(() => api.bulkImportProducts(validImportRows), "Products imported");
1548 |                 if (res?.ok) {
1549 |                   setImportResult(res.value);
1550 |                   setNotice(`Imported ${res.value.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + res.value.errors.length} row errors`);
1551 |                   await refresh();
1552 |                 }
1553 |               }} />
1554 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setImportOpen(false)} />
1555 |           </HStack>
1556 |         </VStack>
1557 |       </BottomSheet>
1558 |     </VStack>
1559 |   );
1560 | }
1561 | 
1562 | function InsightsScreen({ products, insights, summary }: { products: Product[]; insights: StockInsight[]; summary?: InsightsReport | null }) {
1563 |   const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
1564 |   const fast = [...insights].sort((a, b) => b.revenuePaise - a.revenuePaise).slice(0, 5);
1565 |   const dead = [...products]
1566 |     .map((p) => ({ product: p, trapped: Math.max(0, p.stockQty) * p.costPaise, revenue: insights.find((i) => i.productId === p.id)?.revenuePaise ?? 0 }))
1567 |     .sort((a, b) => b.trapped - a.trapped).slice(0, 5);
1568 |   const reorder = [...insights].sort((a, b) => {
1569 |     const av = a.daysLeft === null ? Number.MAX_SAFE_INTEGER : a.daysLeft;
1570 |     const bv = b.daysLeft === null ? Number.MAX_SAFE_INTEGER : b.daysLeft;
1571 |     return av - bv;
1572 |   });
1573 |   return (
1574 |     <VStack gap={4}>
1575 |       <Heading level={1}>Insights</Heading>
1576 |       <DiscountImpactCard summary={summary ?? null} />
1577 |       <Section>
1578 |         <VStack gap={2}>
1579 |           <Heading level={2}>Fast Movers</Heading>
1580 |           <List hasDividers>
1581 |             {fast.map((i) => (
1582 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1583 |                 description={`Revenue ${fmt(i.revenuePaise)} • Margin ${fmt(i.grossMarginPaise)}`}
1584 |                 endContent={<Badge label="Fast mover" variant="success" />} />
1585 |             ))}
1586 |           </List>
1587 |         </VStack>
1588 |       </Section>
1589 |       <Section>
1590 |         <VStack gap={2}>
1591 |           <Heading level={2}>Dead / Slow Stock</Heading>
1592 |           <List hasDividers>
1593 |             {dead.map(({ product, trapped }) => (
1594 |               <ListItem key={product.id} label={product.name}
1595 |                 description={`Trapped cash ${fmt(trapped)} • Stock ${product.stockQty} ${product.unit}`}
1596 |                 endContent={<Badge label="Trapped" variant="error" />} />
1597 |             ))}
1598 |           </List>
1599 |         </VStack>
1600 |       </Section>
1601 |       <Section>
1602 |         <VStack gap={2}>
1603 |           <Heading level={2}>Reorder Alerts</Heading>
1604 |           <List hasDividers>
1605 |             {reorder.map((i) => (
1606 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1607 |                 description={`Days left: ${i.daysLeft === null ? "—" : i.daysLeft}`}
1608 |                 endContent={i.daysLeft !== null && i.daysLeft <= 7
1609 |                   ? <Badge label="Reorder" variant="warning" />
1610 |                   : <Text type="supporting">{i.daysLeft === null ? "—" : `${i.daysLeft} days`}</Text>} />
1611 |             ))}
1612 |           </List>
1613 |         </VStack>
1614 |       </Section>
1615 |     </VStack>
1616 |   );
1617 | }
1618 | 
1619 | function CustomersScreen({ api, customers, refresh, isMobile }: {
1620 |   api: PosApi; customers: Customer[]; refresh: () => Promise<void>; isMobile?: boolean;
1621 | }) {
1622 |   const [payCustomer, setPayCustomer] = useState<Customer | null>(null);
1623 |   const [amount, setAmount] = useState("");
1624 |   const [payError, setPayError] = useState("");
1625 |   const [note, setNote] = useState("");
1626 |   const [khataCustomer, setKhataCustomer] = useState<Customer | null>(null);
1627 |   const [entries, setEntries] = useState<KhataEntry[]>([]);
1628 |   const [filter, setFilter] = useState<"all" | "due" | "advance" | "settled">("all");
1629 |   const [showAdd, setShowAdd] = useState(false);
1630 |   const [newName, setNewName] = useState("");
1631 |   const [newPhone, setNewPhone] = useState("");
1632 |   const [addError, setAddError] = useState("");
1633 |   const { error, notice, setError, run } = useAction();
1634 | 
1635 |   const viewKhata = async (c: Customer) => {
1636 |     setKhataCustomer(c);
1637 |     const res = await api.listKhata(c.id);
1638 |     if (res.ok) setEntries(res.value); else setError(res.error.message);
1639 |   };
1640 | 
1641 |   const counts = {
1642 |     all: customers.length,
1643 |     due: customers.filter((c) => c.creditBalancePaise > 0).length,
1644 |     advance: customers.filter((c) => c.creditBalancePaise < 0).length,
1645 |     settled: customers.filter((c) => c.creditBalancePaise === 0).length,
1646 |   };
1647 |   const visibleCustomers = sortCustomers(customers).filter((c) =>
1648 |     filter === "all"
1649 |       ? true
1650 |       : filter === "due"
1651 |         ? c.creditBalancePaise > 0
1652 |         : filter === "advance"
1653 |           ? c.creditBalancePaise < 0
1654 |           : c.creditBalancePaise === 0,
1655 |   );
1656 |   const balanceLine = (c: Customer) =>
1657 |     c.creditBalancePaise < 0
1658 |       ? `${c.phone} • Advance ${fmt(-c.creditBalancePaise)}`
1659 |       : `${c.phone} • Balance ${fmt(c.creditBalancePaise)}`;
1660 | 
1661 |   const createCustomer = async () => {
1662 |     setAddError("");
1663 |     const res = await api.addCustomer({ name: newName, phone: newPhone });
1664 |     if (!res.ok) { setAddError(res.error.message); return; }
1665 |     setShowAdd(false);
1666 |     setNewName("");
1667 |     setNewPhone("");
1668 |     await refresh();
1669 |   };
1670 | 
1671 |   return (
1672 |     <VStack gap={4}>
1673 |       <HStack gap={2} justify="between" vAlign="center">
1674 |         <Heading level={1}>Customers — Khata</Heading>
1675 |         <Button label="Add customer" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
1676 |       </HStack>
1677 |       <Feedback message={error} isError />
1678 |       <Feedback message={notice} />
1679 |       {showAdd && (
1680 |         <Section>
1681 |           <VStack gap={2}>
1682 |             <TextInput label="New customer name" value={newName} onChange={setNewName} />
1683 |             <TextInput label="New customer phone" value={newPhone} onChange={setNewPhone} />
1684 |             <Feedback message={addError} isError />
1685 |             <HStack gap={2} wrap="wrap">
1686 |               <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1687 |               <Button label="Cancel add customer" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
1688 |             </HStack>
1689 |           </VStack>
1690 |         </Section>
1691 |       )}
1692 |       <HStack gap={2} wrap="wrap" aria-label="Customer filters">
1693 |         <Button label={`All (${counts.all})`} size="lg" variant={filter === "all" ? "primary" : "secondary"} onClick={() => setFilter("all")} />
1694 |         <Button label={`Due (${counts.due})`} size="lg" variant={filter === "due" ? "primary" : "secondary"} onClick={() => setFilter("due")} />
1695 |         <Button label={`Advance (${counts.advance})`} size="lg" variant={filter === "advance" ? "primary" : "secondary"} onClick={() => setFilter("advance")} />
1696 |         <Button label={`Settled (${counts.settled})`} size="lg" variant={filter === "settled" ? "primary" : "secondary"} onClick={() => setFilter("settled")} />
1697 |       </HStack>
1698 |       {isMobile ? (
1699 |         <VStack gap={2}>
1700 |           {visibleCustomers.map((c) => {
1701 |             const b = customerBadge(c);
1702 |             return (
1703 |               <Card key={c.id} padding={3}>
1704 |                 <VStack gap={2}>
1705 |                   <Text type="large" weight="bold" display="block">{c.name}</Text>
1706 |                   <Text type="body" hasTabularNumbers display="block">{balanceLine(c)}</Text>
1707 |                   <HStack gap={2} wrap="wrap" vAlign="center">
1708 |                     <Badge label={b.label} variant={b.variant} />
1709 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1710 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1711 |                   </HStack>
1712 |                 </VStack>
1713 |               </Card>
1714 |             );
1715 |           })}
1716 |         </VStack>
1717 |       ) : (
1718 |         <List hasDividers>
1719 |           {visibleCustomers.map((c) => {
1720 |             const b = customerBadge(c);
1721 |             return (
1722 |               <ListItem key={c.id} label={c.name}
1723 |                 description={balanceLine(c)}
1724 |                 endContent={
1725 |                   <VStack gap={1} align="end">
1726 |                     <Badge label={b.label} variant={b.variant} />
1727 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1728 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1729 |                   </VStack>
1730 |                 } />
1731 |             );
1732 |           })}
1733 |         </List>
1734 |       )}
1735 |       <BottomSheet isOpen={khataCustomer !== null} onOpenChange={(o) => { if (!o) setKhataCustomer(null); }}
1736 |         label={khataCustomer ? `Khata — ${khataCustomer.name}` : "Khata"} padding={4} height="tall">
1737 |         <VStack gap={2}>
1738 |           <HStack gap={2} justify="between" vAlign="center">
1739 |             <Heading level={2}>{`Khata — ${khataCustomer?.name ?? ""}`}</Heading>
1740 |             <Button label="Close khata" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1741 |               onClick={() => setKhataCustomer(null)} />
1742 |           </HStack>
1743 |           <List hasDividers>
1744 |             {entries.map((e) => {
1745 |               const kindLabel = e.kind === "charge" ? "Charge" : "Payment";
1746 |               const signed = e.kind === "charge" ? `+${fmt(e.amountPaise)}` : `-${fmt(e.amountPaise)}`;
1747 |               return (
1748 |                 <ListItem key={e.id}
1749 |                   label={`${fmtDateTime(e.createdAt)} • ${kindLabel}${e.note ? ` • ${e.note}` : ""}`}
1750 |                   endContent={<Text type="body" hasTabularNumbers justify="end">{signed}</Text>} />
1751 |               );
1752 |             })}
1753 |           </List>
1754 |         </VStack>
1755 |       </BottomSheet>
1756 |       <BottomSheet isOpen={payCustomer !== null} onOpenChange={(o) => { if (!o) setPayCustomer(null); }} label="Record payment" padding={4}>
1757 |         <VStack gap={3}>
1758 |           <Heading level={2}>{`Record payment — ${payCustomer?.name ?? ""}`}</Heading>
1759 |           <Feedback message={error} isError />
1760 |           <TextInput label="Amount (₹)" inputMode="decimal" value={amount} onChange={(v) => { setAmount(v); setPayError(""); }} />
1761 |           <Feedback message={payError} isError />
1762 |           <TextInput label="Note" value={note} onChange={(v) => setNote(v)} />
1763 |           <Button label="Record payment" variant="primary" size="lg" onClick={async () => {
1764 |             if (!payCustomer) return;
1765 |             setPayError("");
1766 |             // Non-numeric input fails inline under the field (D10); numeric
1767 |             // non-positive values still surface the typed api error.
1768 |             const rupees = Number(amount.trim());
1769 |             if (amount.trim() === "" || !Number.isFinite(rupees)) { setPayError("Enter valid amount"); return; }
1770 |             const paise = parseRupeesToPaise(amount);
1771 |             const res = await run(() => api.recordPayment(payCustomer.id, paise, note), "Payment recorded");
1772 |             if (res?.ok) { setPayCustomer(null); await refresh(); }
1773 |           }} />
1774 |         </VStack>
1775 |       </BottomSheet>
1776 |     </VStack>
1777 |   );
1778 | }
1779 | 
1780 | function DiscountImpactCard({ summary }: { summary: InsightsReport | null }) {
1781 |   if (!summary) return null;
1782 |   const pct = (summary.discount_rate_bps / 100).toFixed(1);
1783 |   return (
1784 |     <Section>
1785 |       <VStack gap={2}>
1786 |         <Heading level={2}>Discount Impact</Heading>
1787 |         <Text type="body" hasTabularNumbers display="block">{`Expected Revenue ${fmt(summary.expected_revenue_paise)}`}</Text>
1788 |         <Text type="body" hasTabularNumbers display="block">{`Actual Collected Revenue ${fmt(summary.collected_revenue_paise)}`}</Text>
1789 |         <Text type="body" hasTabularNumbers display="block">{`Total Discount Given -${fmt(summary.total_discount_paise)} (${pct}%)`}</Text>
1790 |         <Text type="body" hasTabularNumbers display="block">{`Net Margin After Discounts ${fmt(summary.net_margin_after_discount_paise)}`}</Text>
1791 |       </VStack>
1792 |     </Section>
1793 |   );
1794 | }
1795 | 
1796 | function HistoryScreen({ api, products, customers, storeSettings }: {
1797 |   api: PosApi; products: Product[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1798 | }) {
1799 |   const [invoices, setInvoices] = useState<Invoice[]>([]);
1800 |   const [query, setQuery] = useState("");
1801 |   const [expandedId, setExpandedId] = useState<string | null>(null);
1802 |   const { error, notice, setError, setNotice, run } = useAction();
1803 |   const load = useCallback(async () => {
1804 |     const res = await api.listInvoices();
1805 |     if (res.ok) setInvoices(res.value); else setError(res.error.message);
1806 |   }, [api, setError]);
1807 |   useEffect(() => { void load(); }, [load]);
1808 |   const customerName = (id?: string) => (id ? customers.find((c) => c.id === id)?.name ?? "Walk-in" : "Walk-in");
1809 |   const shareInvoiceOnWhatsApp = async (inv: Invoice) => {
1810 |     const text = buildReceiptText(inv, products, storeSettings?.shopName ?? "Hal-Khata");
1811 |     try {
1812 |       await shareText(text, { mimeType: "text/plain" });
1813 |       setNotice("Invoice summary shared");
1814 |       return;
1815 |     } catch { /* mock/web fallback below */ }
1816 |     try {
1817 |       await navigator.clipboard.writeText(text);
1818 |       setNotice("Invoice summary copied");
1819 |     } catch {
1820 |       setError("Share unavailable");
1821 |     }
1822 |   };
1823 |   const filtered = invoices.filter((inv) => {
1824 |     const q = query.trim().toLowerCase();
1825 |     if (q === "") return true;
1826 |     return inv.invoiceNo.toLowerCase().includes(q) || customerName(inv.customerId).toLowerCase().includes(q) || inv.id.toLowerCase().includes(q);
1827 |   });
1828 |   return (
1829 |     <VStack gap={4}>
1830 |       <Heading level={1}>History</Heading>
1831 |       <Feedback message={error} isError />
1832 |       <Feedback message={notice} />
1833 |       <TextInput label="Search history" placeholder="Invoice number or customer" value={query} onChange={setQuery} />
1834 |       {filtered.length === 0 && <Text type="body" color="secondary">No invoices yet.</Text>}
1835 |       <List hasDividers>
1836 |         {filtered.map((inv) => (
1837 |           <ListItem key={inv.id} label={`${inv.invoiceNo} • ${fmt(inv.totalPaise)}`}
1838 |             description={`${fmtDateTime(inv.createdAt)} • ${customerName(inv.customerId)} • ${inv.paymentMode}`}
1839 |             endContent={
1840 |               <HStack gap={1} wrap="wrap">
1841 |                 <Button label={`View ${inv.invoiceNo}`} size="lg" variant="secondary" onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}>View</Button>
1842 |                 <Button label={`Reprint Receipt ${inv.invoiceNo}`} size="lg" onClick={async () => { await run(() => api.printReceipt(inv.id), "Receipt sent to printer"); }}>Reprint Receipt</Button>
1843 |               </HStack>
1844 |             } />
1845 |         ))}
1846 |       </List>
1847 |       {expandedId && (() => {
1848 |         const inv = invoices.find((i) => i.id === expandedId);
1849 |         if (!inv) return null;
1850 |         return (
1851 |           <VStack gap={2}>
1852 |             <Receipt invoice={inv} products={products} storeSettings={storeSettings} hideShareOnWhatsApp customerName={customerName(inv.customerId)} />
1853 |             <Button label={`Share on WhatsApp ${inv.invoiceNo}`} size="lg" variant="secondary" icon={<SvgIcon name="message" />}
1854 |               onClick={() => void shareInvoiceOnWhatsApp(inv)}>Share on WhatsApp</Button>
1855 |           </VStack>
1856 |         );
1857 |       })()}
1858 |     </VStack>
1859 |   );
1860 | }
1861 | 
1862 | function AccountDrawer({ api, settings, summary, isOpen, onOpenChange, onOpenSettings, onOpenInsights, onSaved }: {
1863 |   api: PosApi; settings: StoreSettings | null; summary: InsightsReport | null;
1864 |   isOpen: boolean; onOpenChange: (open: boolean) => void;
1865 |   onOpenSettings: () => void; onOpenInsights: () => void; onSaved: () => void;
1866 | }) {
1867 |   const { error, notice, setError, setNotice, run } = useAction();
1868 |   const envAll = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
1869 |   const isAndroidClient = typeof navigator !== "undefined" && /android/i.test(navigator.userAgent);
1870 |   const envClientId = isAndroidClient
1871 |     ? (envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || "")
1872 |     : (envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || "");
1873 |   const [clientId, setClientId] = useState(envClientId);
1874 |   const [backupPath, setBackupPath] = useState("");
1875 |   const [lastBackup, setLastBackup] = useState<BackupArtifact | null>(null);
1876 |   const [driveBackups, setDriveBackups] = useState<readonly GoogleDriveBackupInfo[]>([]);
1877 |   const [reportMonth, setReportMonth] = useState(() => new Date().toISOString().slice(0, 7));
1878 |   const [openSection, setOpenSection] = useState<string | null>(null);
1879 |   useEffect(() => {
1880 |     if (!isOpen) return;
1881 |     if (envClientId) setClientId((cur) => cur || envClientId);
1882 |     setError(""); setNotice("");
1883 |     void api.googleDriveListBackups().then((r) => { if (r.ok) setDriveBackups(r.value); });
1884 |   }, [isOpen, api, envClientId, setError, setNotice]);
1885 |   const printerConfigured = !!settings && settings.hardware.printerType !== "none" && settings.hardware.printerAddress.trim() !== "";
1886 |   const refreshDriveList = async () => {
1887 |     const r = await api.googleDriveListBackups();
1888 |     if (r.ok) setDriveBackups(r.value); else setError(r.error.message);
1889 |   };
1890 |   const tryShareReport = async (path: string, fileName: string) => {
1891 |     if (!path.startsWith("/")) return;
1892 |     try { await shareFile(`file://${path}`, { mimeType: "text/csv", title: fileName }); } catch { /* mock/web: notice already shown */ }
1893 |   };
1894 |   return (
1895 |     <Drawer isOpen={isOpen} onOpenChange={onOpenChange} label="Account" padding={4} side="end">
1896 |       <VStack gap={4}>
1897 |         <HStack gap={2} justify="between" vAlign="center" style={{ position: "sticky", top: 0, zIndex: 1 }}>
1898 |           <HStack gap={2} vAlign="center">
1899 |             <Heading level={2}>Account</Heading>
1900 |             {settings?.googleEmail ? (
1901 |               <Badge label="Drive connected" variant="success" />
1902 |             ) : (
1903 |               <Badge label="Not connected" variant="warning" />
1904 |             )}
1905 |           </HStack>
1906 |           <Button label="Close account" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1907 |             onClick={() => onOpenChange(false)} />
1908 |         </HStack>
1909 |         <Feedback message={error} isError />
1910 |         <Feedback message={notice} />
1911 |         <CollapsibleGroup type="single" value={openSection ?? ""} onChange={(v) => setOpenSection(typeof v === "string" && v ? v : null)}>
1912 |         <Section>
1913 |           <Collapsible value="drive" trigger={<Heading level={3}>Google Drive Sync</Heading>}>
1914 |           <VStack gap={3}>
1915 |             {settings?.googleEmail ? (
1916 |               <Text type="body" display="block">{`Google Account: ${settings.googleEmail}`}</Text>
1917 |             ) : (
1918 |               <Text type="body" color="secondary">Google Drive not connected</Text>
1919 |             )}
1920 |             <Text type="body" hasTabularNumbers display="block">
1921 |               {settings?.lastDriveBackupAt ? `Last Drive backup ${settings.lastDriveBackupAt} (${settings.lastDriveBackupSizeBytes ?? 0} bytes)` : "No Drive backup yet"}
1922 |             </Text>
1923 |             {!settings?.googleEmail && (
1924 |               <TextInput label="Google Client ID" value={clientId} onChange={setClientId} placeholder="Google Desktop/Android Client ID" />
1925 |             )}
1926 |             <HStack gap={2} wrap="wrap">
1927 |               <Button label="Connect Google Drive" size="lg" variant="secondary" onClick={async () => {
1928 |                 const res = await run(() => api.googleDriveConnect(clientId), "Google Drive connected");
1929 |                 if (res?.ok) { onSaved(); await refreshDriveList(); }
1930 |               }} />
1931 |               {settings?.googleEmail && (
1932 |                 <Button label="Disconnect Google Drive" size="lg" variant="ghost" onClick={async () => {
1933 |                   const res = await run(() => api.googleDriveDisconnect(), "Google Drive disconnected");
1934 |                   if (res?.ok) onSaved();
1935 |                 }} />
1936 |               )}
1937 |             </HStack>
1938 |             <Button label="Backup to Google Drive Now" size="lg" variant="primary" onClick={async () => {
1939 |               const res = await run(() => api.googleDriveBackupNow(), "Google Drive backup created");
1940 |               if (res?.ok) { setNotice(`Google Drive backup created: ${res.value.fileName}`); onSaved(); await refreshDriveList(); }
1941 |             }} />
1942 |             <Button label="Restore from Google Drive" size="lg" variant="secondary" onClick={async () => {
1943 |               let backups = driveBackups;
1944 |               if (backups.length === 0) { const lr = await api.googleDriveListBackups(); if (lr.ok) { backups = lr.value; setDriveBackups(lr.value); } }
1945 |               const fileId = backups[0]?.fileId ?? backups[0]?.file_id ?? "";
1946 |               const res = await run(() => api.googleDriveRestore(fileId), "Restored from Google Drive");
1947 |               if (res?.ok) onSaved();
1948 |             }} />
1949 |             {driveBackups.length > 0 && (
1950 |               <List hasDividers header={<Heading level={3}>Drive Backups</Heading>}>
1951 |                 {driveBackups.map((b) => (
1952 |                   <ListItem key={b.fileId} label={b.fileName} description={`${b.createdAt} • ${b.sizeBytes} bytes`} />
1953 |                 ))}
1954 |               </List>
1955 |             )}
1956 |           </VStack>
1957 |           </Collapsible>
1958 |         </Section>
1959 |         <Section>
1960 |           <Collapsible value="backup" trigger={<Heading level={3}>Offline Backup</Heading>}>
1961 |           <VStack gap={3}>
1962 |             <TextInput label="Backup file path" value={backupPath} onChange={setBackupPath} placeholder="Export a backup first" />
1963 |             <HStack gap={2} wrap="wrap">
1964 |               <Button label="Export backup" size="lg" variant="primary" onClick={async () => {
1965 |                 const res = await run(() => api.exportBackupFile(), "Backup exported");
1966 |                 if (res?.ok) { setLastBackup(res.value); setBackupPath(res.value.path); setNotice(`Backup exported: ${res.value.path}`); }
1967 |               }} />
1968 |               <Button label="Preview backup" size="lg" variant="secondary" onClick={async () => {
1969 |                 if (!backupPath) { setError("Export a backup first"); return; }
1970 |                 const res = await run(() => api.previewBackupFile(backupPath));
1971 |                 if (res?.ok) setNotice(`Backup preview valid: ${res.value.invoiceCount} invoices, ${res.value.productCount} products`);
1972 |               }} />
1973 |               <Button label="Restore backup" size="lg" variant="secondary" onClick={async () => {
1974 |                 if (!backupPath) { setError("Export a backup first"); return; }
1975 |                 const res = await run(() => api.restoreBackupFile(backupPath), "Backup restored");
1976 |                 if (res?.ok) { setNotice(`Backup restored: ${res.value.invoiceCount} invoices`); onSaved(); }
1977 |               }} />
1978 |             </HStack>
1979 |             {lastBackup && <Text type="body" hasTabularNumbers display="block">{`SHA-256 ${lastBackup.sha256}`}</Text>}
1980 |           </VStack>
1981 |           </Collapsible>
1982 |         </Section>
1983 |         <Section>
1984 |           <Collapsible value="insights" trigger={<Heading level={3}>Insights</Heading>}>
1985 |           <VStack gap={3}>
1986 |             <DiscountImpactCard summary={summary} />
1987 |             <Button label="View Insights" size="lg" variant="secondary" onClick={onOpenInsights}>View Insights</Button>
1988 |           </VStack>
1989 |           </Collapsible>
1990 |         </Section>
1991 |         <Section>
1992 |           <Collapsible value="settings" trigger={<Heading level={3}>Store Settings</Heading>}>
1993 |           <VStack gap={3}>
1994 |             {printerConfigured && settings && (
1995 |               <HStack gap={2} vAlign="center" wrap="wrap">
1996 |                 <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
1997 |                 <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
1998 |                   const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
1999 |                   if (res?.ok) onSaved();
2000 |                 }} />
2001 |               </HStack>
2002 |             )}
2003 |             <Button label="Open Store Settings" size="lg" variant="primary" onClick={onOpenSettings}>Store Settings</Button>
2004 |           </VStack>
2005 |           </Collapsible>
2006 |         </Section>
2007 |         <Section>
2008 |           <Collapsible value="reports" trigger={<Heading level={3}>CA Reports</Heading>}>
2009 |           <VStack gap={3}>
2010 |             <TextInput label="Report month (YYYY-MM)" value={reportMonth} onChange={setReportMonth} placeholder="YYYY-MM" />
2011 |             <HStack gap={2} wrap="wrap">
2012 |               <Button label="Export GST Report" size="lg" variant="secondary" onClick={async () => {
2013 |                 const res = await run(() => api.exportGstReportCsv(reportMonth));
2014 |                 if (res?.ok) { setNotice(`GST report exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2015 |               }} />
2016 |               <Button label="Export Khata Statement" size="lg" variant="secondary" onClick={async () => {
2017 |                 const res = await run(() => api.exportKhataStatementCsv());
2018 |                 if (res?.ok) { setNotice(`Khata statement exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2019 |               }} />
2020 |             </HStack>
2021 |           </VStack>
2022 |           </Collapsible>
2023 |         </Section>
2024 |         </CollapsibleGroup>
2025 |       </VStack>
2026 |     </Drawer>
2027 |   );
2028 | }
```

## apps/pos/src/main.tsx
```
   1 | import "@astryxdesign/core/reset.css";
   2 | import "@astryxdesign/core/astryx.css";
   3 | import { StrictMode, useCallback, useState } from "react";
   4 | import { createRoot } from "react-dom/client";
   5 | import { Theme, defineTheme } from "@astryxdesign/core/theme";
   6 | import { App, ThemeContext, type PosThemeSlug, type ColorMode } from "./App";
   7 | import { themes, defaultThemeSlug, type ThemeSlug } from "./astryx-themes";
   8 | 
   9 | // Theme: @astryxdesign/theme-stone (default) + @astryxdesign/theme-y2k (b-07 D5).
  10 | // This Astryx version has no `density` prop on <Theme>; theme-stone itself ships
  11 | // the comfortable density preset (spacing base + element size tokens), which
  12 | // is the density="comfortable" equivalent required by b-03 D1.
  13 | // Decision D2: >=44px tap targets via theme tokens. Extended here (not in the
  14 | // generated astryx-themes.ts, whose exact module shape astryx doctor checks)
  15 | // from the generated themes: md/lg element heights become 2.8rem, so
  16 | // quantity steppers, held-bill tabs, payment-mode selectors, and the sticky
  17 | // checkout CTA meet the >=44px rule through size="lg" controls.
  18 | const posThemeStone = defineTheme({
  19 |   name: "hal-khata-pos-stone",
  20 |   extends: themes[defaultThemeSlug],
  21 |   tokens: {
  22 |     "--size-element-md": "2.8rem",
  23 |     "--size-element-lg": "2.8rem",
  24 |   },
  25 | });
  26 | 
  27 | const posThemeY2k = defineTheme({
  28 |   name: "hal-khata-pos-y2k",
  29 |   extends: themes["y2k" as ThemeSlug],
  30 |   tokens: {
  31 |     "--size-element-md": "2.8rem",
  32 |     "--size-element-lg": "2.8rem",
  33 |   },
  34 | });
  35 | 
  36 | // b-07 D5/§4.4: persisted theme in localStorage['hk-theme']; default Stone,
  37 | // fail closed to Stone when storage is unavailable or the value is invalid.
  38 | function initThemeSlug(): PosThemeSlug {
  39 |   try {
  40 |     const saved = localStorage.getItem("hk-theme");
  41 |     return saved === "y2k" ? "y2k" : "stone";
  42 |   } catch {
  43 |     return "stone";
  44 |   }
  45 | }
  46 | 
  47 | // b-08 #8: persisted color mode in localStorage['hk-color-mode']; default Light,
  48 | // fail closed to Light when storage is unavailable or the value is invalid.
  49 | function initColorMode(): ColorMode {
  50 |   try {
  51 |     const saved = localStorage.getItem("hk-color-mode");
  52 |     return saved === "dark" ? "dark" : "light";
  53 |   } catch {
  54 |     return "light";
  55 |   }
  56 | }
  57 | 
  58 | function ThemedApp() {
  59 |   const [currentTheme, setCurrentTheme] = useState<PosThemeSlug>(() => initThemeSlug());
  60 |   const [colorMode, setColorMode] = useState<ColorMode>(() => initColorMode());
  61 |   const toggleTheme = useCallback(() => {
  62 |     setCurrentTheme((prev) => {
  63 |       const next: PosThemeSlug = prev === "stone" ? "y2k" : "stone";
  64 |       try {
  65 |         localStorage.setItem("hk-theme", next);
  66 |       } catch {
  67 |         /* in-memory fallback only (spec assumption §4.4) */
  68 |       }
  69 |       return next;
  70 |     });
  71 |   }, []);
  72 |   const toggleColorMode = useCallback(() => {
  73 |     setColorMode((prev) => {
  74 |       const next: ColorMode = prev === "light" ? "dark" : "light";
  75 |       try {
  76 |         localStorage.setItem("hk-color-mode", next);
  77 |       } catch {
  78 |         /* in-memory fallback only (spec assumption §4.4) */
  79 |       }
  80 |       return next;
  81 |     });
  82 |   }, []);
  83 |   return (
  84 |     <ThemeContext.Provider value={{ currentTheme, toggleTheme, colorMode, toggleColorMode }}>
  85 |       <Theme theme={currentTheme === "y2k" ? posThemeY2k : posThemeStone} mode={colorMode}>
  86 |         <App />
  87 |       </Theme>
  88 |     </ThemeContext.Provider>
  89 |   );
  90 | }
  91 | 
  92 | createRoot(document.getElementById("root")!).render(
  93 |   <StrictMode>
  94 |     <ThemedApp />
  95 |   </StrictMode>
  96 | );
```

## apps/pos/src/services/posApi.ts
```
   1 | import { invoke } from '@tauri-apps/api/core';
   2 | import { appCacheDir } from '@tauri-apps/api/path';
   3 | 
   4 | export type Unit = 'pcs' | 'kg' | 'g' | 'ltr';
   5 | 
   6 | export type Result<T, E = PosApiError> =
   7 |   | { readonly ok: true; readonly value: T }
   8 |   | { readonly ok: false; readonly error: E };
   9 | 
  10 | export type PosApiErrorCode =
  11 |   | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  12 |   | 'not_found' | 'empty_cart' | 'customer_required'
  13 |   | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers' | 'not_implemented'
  14 |   | 'printer_not_configured'
  15 |   | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict'
  16 |   | 'invoice_sequence_exhausted';
  17 | 
  18 | export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }
  19 | 
  20 | export interface Product {
  21 |   id: string; name: string; sku: string; unit: Unit;
  22 |   unitPricePaise: number; mrpPaise: number; gstRateBps: 0|500|1200|1800|2800;
  23 |   stockQty: number; lowThreshold: number; costPaise: number;
  24 |   imagePath: string | null;
  25 |   barcode: string | null;
  26 | }
  27 | export interface CartItem {
  28 |   productId: string; qty: number; unitPricePaise: number;
  29 |   batchId: string | null;
  30 |   costPricePaise: number | null;
  31 | }
  32 | 
  33 | export type PrinterDeviceType = 'bluetooth' | 'usb';
  34 | export type PrinterType = 'none' | 'bluetooth' | 'usb';
  35 | export type PaperWidth = 58 | 80;
  36 | 
  37 | export interface PrinterInfo {
  38 |   readonly id: string;
  39 |   readonly name: string;
  40 |   readonly type: PrinterDeviceType;
  41 |   readonly address: string;
  42 |   readonly paperWidth: PaperWidth;
  43 | }
  44 | 
  45 | export interface StoreSettingsHardware {
  46 |   readonly printerType: PrinterType;
  47 |   readonly printerName: string;
  48 |   readonly printerAddress: string;
  49 |   readonly paperWidth: PaperWidth;
  50 |   readonly autoPrint: boolean;
  51 | }
  52 | 
  53 | export interface PrintResult {
  54 |   readonly success: boolean;
  55 |   readonly message?: string;
  56 | }
  57 | 
  58 | export type RoundOffMode = 'customer' | 'shop' | 'off';
  59 | 
  60 | export interface StoreSettings {
  61 |   readonly id: string;
  62 |   readonly shopName: string;
  63 |   readonly upiId: string | null;
  64 |   readonly phone: string | null;
  65 |   readonly address: string | null;
  66 |   readonly gstin: string | null;
  67 |   readonly updatedAt: string;
  68 |   readonly invoicePrefix: string;
  69 |   readonly hardware: StoreSettingsHardware;
  70 |   readonly roundOffMode: RoundOffMode;
  71 |   readonly round_off_mode?: RoundOffMode;
  72 |   readonly googleEmail: string | null;
  73 |   readonly googleRefreshToken: string | null;
  74 |   readonly googleClientId: string | null;
  75 |   readonly lastDriveBackupAt: string | null;
  76 |   readonly lastDriveBackupSizeBytes: number | null;
  77 | }
  78 | 
  79 | export interface BackupArtifact {
  80 |   readonly path: string; readonly file_name: string; readonly fileName: string;
  81 |   readonly size_bytes: number; readonly sizeBytes: number;
  82 |   readonly sha256: string; readonly created_at: string; readonly createdAt: string;
  83 | }
  84 | export interface BackupPreview {
  85 |   readonly valid: boolean; readonly magic_ok: boolean; readonly magicOk: boolean;
  86 |   readonly sha256_ok: boolean; readonly sha256Ok: boolean;
  87 |   readonly invoice_count: number; readonly invoiceCount: number;
  88 |   readonly product_count: number; readonly productCount: number;
  89 |   readonly shop_name: string | null; readonly shopName: string | null;
  90 | }
  91 | export interface RestoreResult {
  92 |   readonly restored: boolean; readonly invoice_count: number; readonly invoiceCount: number;
  93 |   readonly product_count: number; readonly productCount: number;
  94 |   readonly settings_restored: boolean; readonly settingsRestored: boolean;
  95 | }
  96 | export interface ReportArtifact {
  97 |   readonly path: string; readonly file_name: string; readonly fileName: string;
  98 |   readonly mime_type: string; readonly mimeType: string;
  99 |   readonly record_count: number; readonly recordCount: number;
 100 | }
 101 | export interface GoogleDriveStatus {
 102 |   readonly connected: boolean; readonly email: string | null;
 103 |   readonly last_backup_at: string | null; readonly lastBackupAt: string | null;
 104 |   readonly last_backup_size_bytes: number | null; readonly lastBackupSizeBytes: number | null;
 105 | }
 106 | export interface GoogleDriveBackupInfo {
 107 |   readonly file_id: string; readonly fileId: string;
 108 |   readonly file_name: string; readonly fileName: string;
 109 |   readonly size_bytes: number; readonly sizeBytes: number;
 110 |   readonly created_at: string; readonly createdAt: string;
 111 | }
 112 | export interface InsightsReport {
 113 |   items: StockInsight[];
 114 |   expected_revenue_paise: number; expectedRevenuePaise?: number;
 115 |   collected_revenue_paise: number; collectedRevenuePaise?: number;
 116 |   total_discount_paise: number; totalDiscountPaise?: number;
 117 |   discount_rate_bps: number; discountRateBps?: number;
 118 |   net_margin_after_discount_paise: number; netMarginAfterDiscountPaise?: number;
 119 | }
 120 | export interface CheckoutInput {
 121 |   paymentMode: Invoice['paymentMode'];
 122 |   discountPaise?: number;
 123 |   roundOffPaise?: number;
 124 |   roundOffMode?: RoundOffMode;
 125 |   customerId?: string;
 126 | }
 127 | export type UpdateStoreSettingsInput = {
 128 |   shopName?: string; upiId?: string | null; phone?: string | null;
 129 |   address?: string | null; gstin?: string | null; invoicePrefix?: string;
 130 |   hardware?: Partial<StoreSettingsHardware>;
 131 |   roundOffMode?: RoundOffMode;
 132 |   googleEmail?: string | null;
 133 |   googleRefreshToken?: string | null;
 134 |   googleClientId?: string | null;
 135 |   clearPrinter?: boolean;
 136 |   clearGoogleAccount?: boolean;
 137 | };
 138 | 
 139 | export interface ProductBatch {
 140 |   readonly id: string;
 141 |   readonly productId: string;
 142 |   readonly batchCode: string;
 143 |   readonly costPricePaise: number;
 144 |   readonly qtyReceived: number;
 145 |   readonly qtyRemaining: number;
 146 |   readonly expiryDate: string | null;
 147 |   readonly createdAt: string;
 148 | }
 149 | 
 150 | export type ScanResolution =
 151 |   | { type: 'batch'; productId: string; productName: string; sku: string; batchId: string; batchCode: string }
 152 |   | { type: 'product'; productId: string; productName: string; sku: string; batchId: null; batchCode: null }
 153 |   | { type: 'variant'; products: readonly ScanVariantItem[] }
 154 |   | { type: 'not_found'; code: string };
 155 | 
 156 | export interface ScanVariantItem {
 157 |   readonly productId: string;
 158 |   readonly productName: string;
 159 |   readonly sku: string;
 160 |   readonly stockQty: number;
 161 |   readonly unitPricePaise: number;
 162 |   readonly unit: string;
 163 | }
 164 | 
 165 | export interface ImportProduct {
 166 |   readonly name: string;
 167 |   readonly sellingPriceRupees: number;
 168 |   readonly costPriceRupees: number;
 169 |   readonly stockQty: number;
 170 |   readonly unit: Unit;
 171 |   readonly gstRatePercent: 0 | 5 | 12 | 18 | 28;
 172 |   readonly barcode: string | null;
 173 | }
 174 | 
 175 | export interface ImportRowResult {
 176 |   readonly index: number;
 177 |   readonly valid: boolean;
 178 |   readonly product: ImportProduct | null;
 179 |   readonly error: string | null;
 180 | }
 181 | 
 182 | export interface ImportResult {
 183 |   readonly imported: number;
 184 |   readonly errors: ImportRowResult[];
 185 | }
 186 | export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
 187 | export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; }
 188 | export interface NewCustomer { name: string; phone?: string; }
 189 | export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
 190 | export interface Invoice {
 191 |   id: string; invoiceNo: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
 192 |   totalPaise: number; roundOffPaise: number; discountPaise: number;
 193 |   paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
 194 | }
 195 | export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }
 196 | 
 197 | export interface Supplier {
 198 |   id: string; name: string; phone: string | null; gstin: string | null;
 199 |   creditBalancePaise: number; updatedAt: string; deviceId: string;
 200 | }
 201 | export interface NewSupplier {
 202 |   name: string; phone?: string | null; gstin?: string | null;
 203 | }
 204 | export interface SupplierDuesEntry {
 205 |   id: string; supplierId: string; amountPaise: number;
 206 |   kind: 'charge' | 'payment'; note: string; createdAt: string;
 207 | }
 208 | export interface NewPurchaseOrderItem {
 209 |   productId: string; batchId?: string | null; qty: number;
 210 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 211 | }
 212 | export interface NewPurchaseOrder {
 213 |   supplierId: string; idempotencyKey?: string | null;
 214 |   items: NewPurchaseOrderItem[];
 215 | }
 216 | export interface PurchaseOrder {
 217 |   id: string; supplierId: string; subtotalPaise: number; gstPaise: number;
 218 |   totalPaise: number; idempotencyKey: string | null; createdAt: string;
 219 | }
 220 | export interface NewDebitNoteItem {
 221 |   productId: string; batchId: string; qty: number;
 222 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 223 | }
 224 | export interface NewDebitNote {
 225 |   supplierId: string; purchaseOrderId?: string | null;
 226 |   idempotencyKey?: string | null; items: NewDebitNoteItem[];
 227 | }
 228 | export interface DebitNote {
 229 |   id: string; supplierId: string; purchaseOrderId: string | null;
 230 |   subtotalPaise: number; gstPaise: number; totalPaise: number;
 231 |   idempotencyKey: string | null; createdAt: string;
 232 | }
 233 | 
 234 | export const MAX_HELD_BILLS = 3;
 235 | export const MAX_CART_ITEMS = 200;
 236 | export const MAX_PRODUCTS = 10000;
 237 | export const MAX_CUSTOMERS = 10000;
 238 | export const MAX_INVOICES = 1000;
 239 | export const MAX_BATCHES_PER_PRODUCT = 100;
 240 | export const MAX_SUPPLIER_QTY = 1000000;
 241 | export const MAX_SUPPLIER_ITEMS = 500;
 242 | export const MAX_IDEMPOTENCY_KEY_LEN = 128;
 243 | export const MAX_IMPORT_ROWS = 1000;
 244 | export const MAX_IMAGE_SIZE_BYTES = 5242880;
 245 | export const MAX_BACKUP_ARCHIVE_BYTES = 52428800;
 246 | export const MAX_BACKUP_DECOMPRESSED_BYTES = 134217728;
 247 | export const MAX_INVOICE_SEQ_PER_FY = 66924;
 248 | export const IST_OFFSET_MS = 19_800_000;
 249 | export const GST_RATES_BPS: readonly number[] = [0, 500, 1200, 1800, 2800];
 250 | 
 251 | export function lineGrossPaise(item: CartItem): number {
 252 |   return Math.round(item.unitPricePaise * item.qty);
 253 | }
 254 | export function lineGstPaiseFor(grossPaise: number, gstRateBps: number): number {
 255 |   return Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps));
 256 | }
 257 | 
 258 | // Canonical SKU rule (spec §3.4), shared TS + Rust:
 259 | // `<INITIALS><PACK>-<SEQ:04>`; pack regex `(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b`.
 260 | export function generateSku(name: string, seq: number): string {
 261 |   const units: Array<[string, string]> = [
 262 |     ['pack', 'P'], ['pcs', 'P'], ['ltr', 'L'], ['kg', 'K'], ['gm', 'G'], ['ml', 'L'], ['pc', 'P'], ['k', 'K'], ['g', 'G'], ['l', 'L'],
 263 |   ];
 264 |   let pack = '';
 265 |   let remainder = name;
 266 |   const m = name.match(/(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b/i);
 267 |   if (m && m.index !== undefined) {
 268 |     const unitLower = m[2].toLowerCase();
 269 |     const norm = units.find(([u]) => u === unitLower)?.[1] ?? '';
 270 |     let num = m[1];
 271 |     if (num.includes('.')) {
 272 |       num = num.replace(/0+$/, '').replace(/\.$/, '');
 273 |       if (num === '') num = '0';
 274 |     }
 275 |     pack = `${num}${norm}`;
 276 |     remainder = name.slice(0, m.index) + name.slice(m.index + m[0].length);
 277 |   }
 278 |   const words = remainder
 279 |     .split(/[\s-]+/)
 280 |     .map((tok) => tok.replace(/[^A-Za-z]/g, ''))
 281 |     .filter((w) => w.length > 0);
 282 |   let initials: string;
 283 |   if (words.length === 0) initials = 'HK';
 284 |   else if (words.length === 1) initials = words[0].slice(0, 3).toUpperCase();
 285 |   else initials = words.slice(0, 3).map((w) => w[0].toUpperCase()).join('');
 286 |   return `${initials}${pack}-${String(seq).padStart(4, '0')}`;
 287 | }
 288 | 
 289 | export function generateBatchCode(sku: string, batchNum: number): string {
 290 |   return `${sku}-B${String(batchNum).padStart(2, '0')}`;
 291 | }
 292 | 
 293 | // --- b-09: FY-scoped invoice numbering helpers (locked §3.2) ---
 294 | 
 295 | export function normalizeStoredInvoicePrefix(raw: string | undefined): string {
 296 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 297 |   const alnum = t.replace(/[^A-Z0-9]/g, '');
 298 |   const sliced = alnum.slice(0, 5);
 299 |   return sliced === '' ? 'INV' : sliced;
 300 | }
 301 | 
 302 | export function parseInvoicePrefix(raw: string | undefined): string | null {
 303 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 304 |   if (t === '') return 'INV';
 305 |   if (!/^[A-Z0-9]{1,5}$/.test(t)) return null;
 306 |   return t;
 307 | }
 308 | 
 309 | export function fyScopeKeyFromUtcMs(utcMs: number): string {
 310 |   const istMs = utcMs + IST_OFFSET_MS;
 311 |   const d = new Date(istMs);
 312 |   const year = d.getUTCFullYear();
 313 |   const month = d.getUTCMonth(); // 0 = Jan ... 3 = Apr
 314 |   const fyStart = month >= 3 ? year : year - 1; // FY starts April
 315 |   return `${String(fyStart % 100).padStart(2, '0')}-${String((fyStart + 1) % 100).padStart(2, '0')}`;
 316 | }
 317 | 
 318 | export function sequenceCode(seq: number): string {
 319 |   const n = seq - 1;
 320 |   const num = (n % 99) + 1;
 321 |   const pair = Math.floor(n / 99);
 322 |   const c1 = String.fromCharCode('A'.charCodeAt(0) + Math.floor(pair / 26));
 323 |   const c2 = String.fromCharCode('A'.charCodeAt(0) + (pair % 26));
 324 |   return `${c1}${c2}${String(num).padStart(2, '0')}`;
 325 | }
 326 | 
 327 | export function formatInvoiceNo(prefix: string, fyKey: string, seq: number): string {
 328 |   return `${prefix}/${fyKey}/${sequenceCode(seq)}`;
 329 | }
 330 | 
 331 | export interface PosApi {
 332 |   listProducts(): Promise<Result<Product[]>>;
 333 |   addProduct(p: Omit<Product,'id'>): Promise<Result<Product>>;
 334 |   updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>>;
 335 |   getProduct(id: string): Promise<Result<Product | null>>;
 336 |   stockIn(productId: string, qty: number): Promise<Result<Product>>;
 337 |   listCustomers(): Promise<Result<Customer[]>>;
 338 |   addCustomer(input: NewCustomer): Promise<Result<Customer>>;
 339 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>>;
 340 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>>;
 341 |   listCart(): Promise<Result<CartItem[]>>;
 342 |   addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
 343 |   updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>>;
 344 |   removeCartItem(productId: string): Promise<Result<CartItem[]>>;
 345 |   clearCart(): Promise<Result<void>>;
 346 |   listHeldBills(): Promise<Result<HeldBill[]>>;
 347 |   holdBill(label: string, customerId?: string): Promise<Result<HeldBill>>;
 348 |   recallHeldBill(id: string): Promise<Result<HeldBill>>;
 349 |   deleteHeldBill(id: string): Promise<Result<void>>;
 350 |   checkout(input: CheckoutInput): Promise<Result<Invoice>>;
 351 |   listInvoices(): Promise<Result<Invoice[]>>;
 352 |   getInvoice(id: string): Promise<Result<Invoice>>;
 353 |   exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>>;
 354 |   previewBackupFile(archivePath: string): Promise<Result<BackupPreview>>;
 355 |   restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>>;
 356 |   exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>>;
 357 |   exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>>;
 358 |   googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>>;
 359 |   googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>>;
 360 |   googleDriveDisconnect(): Promise<Result<void>>;
 361 |   googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>>;
 362 |   googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>>;
 363 |   googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>>;
 364 |   getInsightsSummary(): Promise<Result<InsightsReport>>;
 365 |   listInsights(): Promise<Result<StockInsight[]>>;
 366 |   getStoreSettings(): Promise<Result<StoreSettings>>;
 367 |   updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>>;
 368 |   bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>>;
 369 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>>;
 370 |   listProductBatches(productId: string): Promise<Result<ProductBatch[]>>;
 371 |   resolveScanCode(code: string): Promise<Result<ScanResolution>>;
 372 |   listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
 373 |   printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
 374 |   printTestReceipt(): Promise<Result<PrintResult>>;
 375 |   listSuppliers(): Promise<Result<Supplier[]>>;
 376 |   addSupplier(input: NewSupplier): Promise<Result<Supplier>>;
 377 |   listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>>;
 378 |   recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>;
 379 |   createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>;
 380 |   listPurchaseOrders(): Promise<Result<PurchaseOrder[]>>;
 381 |   createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>;
 382 |   listDebitNotes(): Promise<Result<DebitNote[]>>;
 383 | }
 384 | 
 385 | type PosResult<T> = Result<T>;
 386 | 
 387 | // --- Rust snake_case wire types + explicit snake<->camel mapping (spec D21) ---
 388 | export interface RustStoreSettings {
 389 |   id: string; shop_name: string; upi_id: string | null; phone: string | null;
 390 |   address: string | null; gstin: string | null; updated_at: string;
 391 |   invoice_prefix?: string;
 392 |   printer_type: string; printer_name: string; printer_address: string;
 393 |   paper_width_mm: number; auto_print: boolean;
 394 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 395 |   last_drive_backup_at?: string | null; last_drive_backup_size_bytes?: number | null;
 396 | }
 397 | export interface RustNewStoreSettings {
 398 |   shop_name?: string; upi_id?: string | null; phone?: string | null;
 399 |   address?: string | null; gstin?: string | null;
 400 |   printer_type?: string; printer_name?: string; printer_address?: string;
 401 |   paper_width_mm?: number; auto_print?: boolean;
 402 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 403 |   clear_printer?: boolean; clear_google_account?: boolean;
 404 |   invoice_prefix?: string;
 405 | }
 406 | export interface RustProductBatch {
 407 |   id: string; product_id: string; batch_code: string; cost_price_paise: number;
 408 |   qty_received: number; qty_remaining: number; expiry_date: string | null; created_at: string;
 409 | }
 410 | export interface RustImportProduct {
 411 |   name: string; selling_price_rupees: number; cost_price_rupees: number; stock_qty: number;
 412 |   unit: string; gst_rate_percent: number; barcode: string | null;
 413 | }
 414 | export interface RustImportRowResult {
 415 |   index: number; valid: boolean; product: RustImportProduct | null; error: string | null;
 416 | }
 417 | export interface RustImportResult { imported: number; errors: RustImportRowResult[]; }
 418 | 
 419 | export function toStoreSettings(r: RustStoreSettings): StoreSettings {
 420 |   return {
 421 |     id: r.id,
 422 |     shopName: r.shop_name,
 423 |     upiId: r.upi_id,
 424 |     phone: r.phone,
 425 |     address: r.address,
 426 |     gstin: r.gstin,
 427 |     updatedAt: r.updated_at,
 428 |     invoicePrefix: r.invoice_prefix ?? 'INV',
 429 |     hardware: {
 430 |       printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
 431 |       printerName: r.printer_name ?? '',
 432 |       printerAddress: r.printer_address ?? '',
 433 |       paperWidth: r.paper_width_mm === 80 ? 80 : 58,
 434 |       autoPrint: r.auto_print === true,
 435 |     },
 436 |     roundOffMode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 437 |     round_off_mode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 438 |     googleEmail: r.google_email ?? null,
 439 |     googleRefreshToken: r.google_refresh_token ?? null,
 440 |     googleClientId: r.google_client_id ?? null,
 441 |     lastDriveBackupAt: r.last_drive_backup_at ?? null,
 442 |     lastDriveBackupSizeBytes: r.last_drive_backup_size_bytes ?? null,
 443 |   };
 444 | }
 445 | 
 446 | export function fromNewStoreSettings(ts: UpdateStoreSettingsInput): RustNewStoreSettings {
 447 |   const out: RustNewStoreSettings = {};
 448 |   if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
 449 |   if ('invoicePrefix' in ts && ts.invoicePrefix !== undefined) out.invoice_prefix = ts.invoicePrefix;
 450 |   if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
 451 |   if ('phone' in ts) out.phone = ts.phone ?? null;
 452 |   if ('address' in ts) out.address = ts.address ?? null;
 453 |   if ('gstin' in ts) out.gstin = ts.gstin ?? null;
 454 |   const h = ts.hardware;
 455 |   if (h && 'printerType' in h && h.printerType !== undefined) out.printer_type = h.printerType;
 456 |   if (h && 'printerName' in h && h.printerName !== undefined) out.printer_name = h.printerName;
 457 |   if (h && 'printerAddress' in h && h.printerAddress !== undefined) out.printer_address = h.printerAddress;
 458 |   if (h && 'paperWidth' in h && h.paperWidth !== undefined) out.paper_width_mm = h.paperWidth;
 459 |   if (h && 'autoPrint' in h && h.autoPrint !== undefined) out.auto_print = h.autoPrint;
 460 |   if (ts.roundOffMode !== undefined) out.round_off_mode = ts.roundOffMode;
 461 |   if ('googleEmail' in ts && ts.googleEmail !== undefined) out.google_email = ts.googleEmail ?? null;
 462 |   if ('googleRefreshToken' in ts && ts.googleRefreshToken !== undefined) out.google_refresh_token = ts.googleRefreshToken ?? null;
 463 |   if ('googleClientId' in ts && ts.googleClientId !== undefined) out.google_client_id = ts.googleClientId ?? null;
 464 |   if (ts.clearPrinter !== undefined) out.clear_printer = ts.clearPrinter;
 465 |   if (ts.clearGoogleAccount !== undefined) out.clear_google_account = ts.clearGoogleAccount;
 466 |   return out;
 467 | }
 468 | export function toProductBatch(r: RustProductBatch): ProductBatch {
 469 |   return {
 470 |     id: r.id, productId: r.product_id, batchCode: r.batch_code, costPricePaise: r.cost_price_paise,
 471 |     qtyReceived: r.qty_received, qtyRemaining: r.qty_remaining, expiryDate: r.expiry_date, createdAt: r.created_at,
 472 |   };
 473 | }
 474 | export function fromImportProduct(ts: ImportProduct): RustImportProduct {
 475 |   return {
 476 |     name: ts.name, selling_price_rupees: ts.sellingPriceRupees, cost_price_rupees: ts.costPriceRupees,
 477 |     stock_qty: ts.stockQty, unit: ts.unit, gst_rate_percent: ts.gstRatePercent, barcode: ts.barcode,
 478 |   };
 479 | }
 480 | export function toImportProduct(r: RustImportProduct): ImportProduct {
 481 |   return {
 482 |     name: r.name, sellingPriceRupees: r.selling_price_rupees, costPriceRupees: r.cost_price_rupees,
 483 |     stockQty: r.stock_qty, unit: r.unit as Unit,
 484 |     gstRatePercent: r.gst_rate_percent as ImportProduct['gstRatePercent'], barcode: r.barcode,
 485 |   };
 486 | }
 487 | export function toImportResult(r: RustImportResult): ImportResult {
 488 |   return {
 489 |     imported: r.imported,
 490 |     errors: r.errors.map((e) => ({
 491 |       index: e.index, valid: e.valid,
 492 |       product: e.product ? toImportProduct(e.product) : null, error: e.error,
 493 |     })),
 494 |   };
 495 | }
 496 | 
 497 | function mapResult<T, U>(r: PosResult<T>, f: (v: T) => U): PosResult<U> {
 498 |   return r.ok ? { ok: true, value: f(r.value as T) } : r;
 499 | }
 500 | 
 501 | // --- Extended structs (spec §4.2): Rust snake_case <-> TS camelCase ---
 502 | export interface RustProduct {
 503 |   id: string; name: string; sku: string; unit: Unit;
 504 |   unit_price_paise: number; mrp_paise: number; gst_rate_bps: number;
 505 |   stock_qty: number; low_threshold: number; cost_paise: number;
 506 |   image_path: string | null; barcode: string | null;
 507 |   updated_at: string; device_id: string;
 508 | }
 509 | export interface RustCartItem {
 510 |   product_id: string; qty: number; unit_price_paise: number;
 511 |   batch_id: string | null; cost_price_paise: number | null;
 512 | }
 513 | export interface RustHeldBill {
 514 |   id: string; label: string; items: RustCartItem[]; createdAt: string; customerId?: string;
 515 | }
 516 | export interface RustInvoice {
 517 |   id: string; invoice_no: string; items: RustCartItem[];
 518 |   subtotal_paise: number; gst_paise: number; cgst_paise: number; sgst_paise: number;
 519 |   total_paise: number; round_off_paise: number; discount_paise: number;
 520 |   payment_mode: Invoice['paymentMode']; customer_id?: string; created_at: string;
 521 | }
 522 | 
 523 | export interface RustSupplier {
 524 |   id: string; name: string; phone: string | null; gstin: string | null;
 525 |   credit_balance_paise: number; updated_at: string; device_id: string;
 526 | }
 527 | export interface RustNewSupplier {
 528 |   name: string; phone?: string | null; gstin?: string | null;
 529 | }
 530 | export interface RustSupplierDuesEntry {
 531 |   id: string; supplier_id: string; amount_paise: number;
 532 |   kind: 'charge' | 'payment'; note: string; created_at: string;
 533 | }
 534 | export interface RustNewPurchaseOrderItem {
 535 |   product_id: string; batch_id: string | null; qty: number;
 536 |   cost_price_paise: number; gst_rate_bps: number;
 537 | }
 538 | export interface RustNewPurchaseOrder {
 539 |   supplier_id: string; idempotency_key: string | null;
 540 |   items: RustNewPurchaseOrderItem[];
 541 | }
 542 | export interface RustPurchaseOrder {
 543 |   id: string; supplier_id: string; subtotal_paise: number; gst_paise: number;
 544 |   total_paise: number; idempotency_key: string | null; created_at: string;
 545 | }
 546 | export interface RustNewDebitNoteItem {
 547 |   product_id: string; batch_id: string; qty: number;
 548 |   cost_price_paise: number; gst_rate_bps: number;
 549 | }
 550 | export interface RustNewDebitNote {
 551 |   supplier_id: string; purchase_order_id: string | null;
 552 |   idempotency_key: string | null; items: RustNewDebitNoteItem[];
 553 | }
 554 | export interface RustDebitNote {
 555 |   id: string; supplier_id: string; purchase_order_id: string | null;
 556 |   subtotal_paise: number; gst_paise: number; total_paise: number;
 557 |   idempotency_key: string | null; created_at: string;
 558 | }
 559 | 
 560 | export function toSupplier(r: RustSupplier): Supplier {
 561 |   return {
 562 |     id: r.id, name: r.name, phone: r.phone, gstin: r.gstin,
 563 |     creditBalancePaise: r.credit_balance_paise, updatedAt: r.updated_at, deviceId: r.device_id,
 564 |   };
 565 | }
 566 | export function fromNewSupplier(input: NewSupplier): RustNewSupplier {
 567 |   return { name: input.name, phone: input.phone ?? null, gstin: input.gstin ?? null };
 568 | }
 569 | export function toSupplierDuesEntry(r: RustSupplierDuesEntry): SupplierDuesEntry {
 570 |   return {
 571 |     id: r.id, supplierId: r.supplier_id, amountPaise: r.amount_paise,
 572 |     kind: r.kind, note: r.note, createdAt: r.created_at,
 573 |   };
 574 | }
 575 | export function fromNewPurchaseOrder(input: NewPurchaseOrder): RustNewPurchaseOrder {
 576 |   return {
 577 |     supplier_id: input.supplierId,
 578 |     idempotency_key: input.idempotencyKey ?? null,
 579 |     items: input.items.map((it) => ({
 580 |       product_id: it.productId, batch_id: it.batchId ?? null,
 581 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 582 |     })),
 583 |   };
 584 | }
 585 | export function toPurchaseOrder(r: RustPurchaseOrder): PurchaseOrder {
 586 |   return {
 587 |     id: r.id, supplierId: r.supplier_id, subtotalPaise: r.subtotal_paise,
 588 |     gstPaise: r.gst_paise, totalPaise: r.total_paise,
 589 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 590 |   };
 591 | }
 592 | export function fromNewDebitNote(input: NewDebitNote): RustNewDebitNote {
 593 |   return {
 594 |     supplier_id: input.supplierId,
 595 |     purchase_order_id: input.purchaseOrderId ?? null,
 596 |     idempotency_key: input.idempotencyKey ?? null,
 597 |     items: input.items.map((it) => ({
 598 |       product_id: it.productId, batch_id: it.batchId,
 599 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 600 |     })),
 601 |   };
 602 | }
 603 | export function toDebitNote(r: RustDebitNote): DebitNote {
 604 |   return {
 605 |     id: r.id, supplierId: r.supplier_id, purchaseOrderId: r.purchase_order_id,
 606 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise, totalPaise: r.total_paise,
 607 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 608 |   };
 609 | }
 610 | 
 611 | export function toProduct(r: RustProduct): Product {
 612 |   return {
 613 |     id: r.id, name: r.name, sku: r.sku, unit: r.unit,
 614 |     unitPricePaise: r.unit_price_paise, mrpPaise: r.mrp_paise,
 615 |     gstRateBps: r.gst_rate_bps as Product['gstRateBps'],
 616 |     stockQty: r.stock_qty, lowThreshold: r.low_threshold, costPaise: r.cost_paise,
 617 |     imagePath: r.image_path, barcode: r.barcode,
 618 |   };
 619 | }
 620 | export function fromNewProduct(p: Omit<Product, 'id'>) {
 621 |   return {
 622 |     name: p.name, sku: p.sku, unit: p.unit,
 623 |     unit_price_paise: p.unitPricePaise, mrp_paise: p.mrpPaise, gst_rate_bps: p.gstRateBps,
 624 |     stock_qty: p.stockQty, low_threshold: p.lowThreshold, cost_paise: p.costPaise,
 625 |     barcode: p.barcode && p.barcode.trim() !== '' ? p.barcode.trim() : null,
 626 |   };
 627 | }
 628 | export function fromProductPatch(patch: Partial<Product>) {
 629 |   const out: Record<string, unknown> = {};
 630 |   if (patch.name !== undefined) out.name = patch.name;
 631 |   if (patch.sku !== undefined) out.sku = patch.sku;
 632 |   if (patch.unit !== undefined) out.unit = patch.unit;
 633 |   if (patch.unitPricePaise !== undefined) out.unit_price_paise = patch.unitPricePaise;
 634 |   if (patch.mrpPaise !== undefined) out.mrp_paise = patch.mrpPaise;
 635 |   if (patch.gstRateBps !== undefined) out.gst_rate_bps = patch.gstRateBps;
 636 |   if (patch.stockQty !== undefined) out.stock_qty = patch.stockQty;
 637 |   if (patch.lowThreshold !== undefined) out.low_threshold = patch.lowThreshold;
 638 |   if (patch.costPaise !== undefined) out.cost_paise = patch.costPaise;
 639 |   if (patch.barcode !== undefined) out.barcode = patch.barcode;
 640 |   if (patch.imagePath !== undefined) out.image_path = patch.imagePath;
 641 |   return out;
 642 | }
 643 | export function toCartItem(r: RustCartItem): CartItem {
 644 |   return {
 645 |     productId: r.product_id, qty: r.qty, unitPricePaise: r.unit_price_paise,
 646 |     batchId: r.batch_id, costPricePaise: r.cost_price_paise,
 647 |   };
 648 | }
 649 | export function toHeldBill(r: RustHeldBill): HeldBill {
 650 |   return {
 651 |     id: r.id, label: r.label, items: r.items.map(toCartItem), createdAt: r.createdAt,
 652 |     ...(r.customerId ? { customerId: r.customerId } : {}),
 653 |   };
 654 | }
 655 | export function toInvoice(r: RustInvoice): Invoice {
 656 |   return {
 657 |     id: r.id, invoiceNo: r.invoice_no, items: r.items.map(toCartItem),
 658 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise,
 659 |     cgstPaise: r.cgst_paise, sgstPaise: r.sgst_paise, totalPaise: r.total_paise,
 660 |     roundOffPaise: r.round_off_paise, discountPaise: r.discount_paise,
 661 |     paymentMode: r.payment_mode,
 662 |     ...(r.customer_id ? { customerId: r.customer_id } : {}),
 663 |     createdAt: r.created_at,
 664 |   };
 665 | }
 666 | 
 667 | type RustBackupArtifact = { path: string; file_name: string; size_bytes: number; sha256: string; created_at: string };
 668 | type RustBackupPreview = { valid: boolean; magic_ok: boolean; sha256_ok: boolean; invoice_count: number; product_count: number; shop_name: string | null };
 669 | type RustRestoreResult = { restored: boolean; invoice_count: number; product_count: number; settings_restored: boolean };
 670 | type RustReportArtifact = { path: string; file_name: string; mime_type: string; record_count: number };
 671 | type RustGoogleDriveStatus = { connected: boolean; email: string | null; last_backup_at: string | null; last_backup_size_bytes: number | null };
 672 | type RustGoogleDriveBackupInfo = { file_id: string; file_name: string; size_bytes: number; created_at: string };
 673 | type RustInsightsReport = { items: StockInsight[]; expected_revenue_paise: number; collected_revenue_paise: number; total_discount_paise: number; discount_rate_bps: number; net_margin_after_discount_paise: number };
 674 | 
 675 | function toBackupArtifact(r: RustBackupArtifact): BackupArtifact { return { ...r, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 676 | function toBackupPreview(r: RustBackupPreview): BackupPreview { return { ...r, magicOk: r.magic_ok, sha256Ok: r.sha256_ok, invoiceCount: r.invoice_count, productCount: r.product_count, shopName: r.shop_name }; }
 677 | function toRestoreResult(r: RustRestoreResult): RestoreResult { return { ...r, invoiceCount: r.invoice_count, productCount: r.product_count, settingsRestored: r.settings_restored }; }
 678 | function toReportArtifact(r: RustReportArtifact): ReportArtifact { return { ...r, fileName: r.file_name, mimeType: r.mime_type, recordCount: r.record_count }; }
 679 | function toGoogleDriveStatus(r: RustGoogleDriveStatus): GoogleDriveStatus { return { ...r, lastBackupAt: r.last_backup_at, lastBackupSizeBytes: r.last_backup_size_bytes }; }
 680 | function toGoogleDriveBackupInfo(r: RustGoogleDriveBackupInfo): GoogleDriveBackupInfo { return { ...r, fileId: r.file_id, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 681 | function toInsightsReport(r: RustInsightsReport): InsightsReport { return { ...r, expectedRevenuePaise: r.expected_revenue_paise, collectedRevenuePaise: r.collected_revenue_paise, totalDiscountPaise: r.total_discount_paise, discountRateBps: r.discount_rate_bps, netMarginAfterDiscountPaise: r.net_margin_after_discount_paise }; }
 682 | 
 683 | export class TauriPosApi implements PosApi {
 684 |   constructor(private readonly invokeCommand: typeof invoke = invoke) {}
 685 | 
 686 |   async listProducts(): Promise<Result<Product[]>> { const r = await this.invokeCommand<PosResult<RustProduct[]>>('product_list', {}); return mapResult(r, (rows) => rows.map(toProduct)); }
 687 |   async addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_add', { p: fromNewProduct(p) }); return mapResult(r, toProduct); }
 688 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_update', { id, patch: fromProductPatch(patch) }); return mapResult(r, toProduct); }
 689 |   async getProduct(id: string): Promise<Result<Product | null>> { const r = await this.invokeCommand<PosResult<RustProduct | null>>('product_get', { id }); return mapResult(r, (v) => (v ? toProduct(v) : null)); }
 690 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('stock_in', { productId, qty }); return mapResult(r, toProduct); }
 691 |   listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
 692 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> { return this.invokeCommand<PosResult<Customer>>('customer_add', { input }); }
 693 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
 694 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
 695 |   async listCart(): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_list', {}); return mapResult(r, (rows) => rows.map(toCartItem)); }
 696 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_add', { productId, qty, batchId: batchId ?? null }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 697 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_update', { productId, qty }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 698 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_remove', { productId }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 699 |   clearCart(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('cart_clear', {}); }
 700 |   async listHeldBills(): Promise<Result<HeldBill[]>> { const r = await this.invokeCommand<PosResult<RustHeldBill[]>>('held_bill_list', {}); return mapResult(r, (rows) => rows.map(toHeldBill)); }
 701 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); return mapResult(r, toHeldBill); }
 702 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_recall', { id }); return mapResult(r, toHeldBill); }
 703 |   deleteHeldBill(id: string): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('held_bill_delete', { id }); }
 704 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('checkout', { input }); return mapResult(r, toInvoice); }
 705 |   listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
 706 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
 707 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_get', {});
 708 |     return mapResult(r, toStoreSettings);
 709 |   }
 710 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
 711 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_update', { input: fromNewStoreSettings(input) });
 712 |     return mapResult(r, toStoreSettings);
 713 |   }
 714 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
 715 |     const r = await this.invokeCommand<PosResult<RustImportResult>>('bulk_import_products', { items: items.map(fromImportProduct) });
 716 |     return mapResult(r, toImportResult);
 717 |   }
 718 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
 719 |     return this.invokeCommand<PosResult<string>>('save_product_image', { productId, base64Webp });
 720 |   }
 721 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
 722 |     const r = await this.invokeCommand<PosResult<RustProductBatch[]>>('list_product_batches', { productId });
 723 |     return mapResult(r, (rows) => rows.map(toProductBatch));
 724 |   }
 725 |   // Rust wire is already camelCase fields + "type" tag, matching TS ScanResolution 1:1.
 726 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
 727 |     const r = await this.invokeCommand<PosResult<ScanResolution>>('resolve_scan_code', { code });
 728 |     return r;
 729 |   }
 730 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
 731 |     const r = await this.invokeCommand<PosResult<PrinterInfo[]>>('list_printers', {});
 732 |     return r;
 733 |   }
 734 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
 735 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_receipt', { invoiceId });
 736 |     return r;
 737 |   }
 738 |   async printTestReceipt(): Promise<Result<PrintResult>> {
 739 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_test_receipt', {});
 740 |     return r;
 741 |   }
 742 |   async listInvoices(): Promise<Result<Invoice[]>> { const r = await this.invokeCommand<PosResult<RustInvoice[]>>('invoice_list', {}); return mapResult(r, (rows) => rows.map(toInvoice)); }
 743 |   async getInvoice(id: string): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('invoice_get', { id }); return mapResult(r, toInvoice); }
 744 |   private async resolveDir(explicit?: string): Promise<string> {
 745 |     if (explicit && explicit.trim() !== '') return explicit;
 746 |     try { return await appCacheDir(); } catch { return ''; }
 747 |   }
 748 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> { const r = await this.invokeCommand<PosResult<RustBackupArtifact>>('export_backup_file_cmd', { destDir: await this.resolveDir(destDir) }); return mapResult(r, toBackupArtifact); }
 749 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> { const r = await this.invokeCommand<PosResult<RustBackupPreview>>('preview_backup_file_cmd', { archivePath }); return mapResult(r, toBackupPreview); }
 750 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('restore_backup_file_cmd', { archivePath }); return mapResult(r, toRestoreResult); }
 751 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_gst_report_csv_cmd', { yearMonth, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 752 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_khata_statement_csv_cmd', { customerId: customerId ?? null, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 753 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
 754 |     if (!clientId || clientId.trim() === '') return { ok: false, error: { code: 'invalid_amount', message: 'Google Drive Client ID not configured' } };
 755 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_connect_cmd', { clientId }); return mapResult(r, toGoogleDriveStatus);
 756 |   }
 757 |   async googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
 758 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_complete_code_cmd', { code, clientId: clientId ?? null, codeVerifier: codeVerifier ?? null, redirectUri: redirectUri ?? null }); return mapResult(r, toGoogleDriveStatus);
 759 |   }
 760 |   async googleDriveDisconnect(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('google_drive_disconnect_cmd', {}); }
 761 |   async googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo>>('google_drive_backup_now_cmd', { cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toGoogleDriveBackupInfo); }
 762 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo[]>>('google_drive_list_backups_cmd', {}); return mapResult(r, (rows) => rows.map(toGoogleDriveBackupInfo)); }
 763 |   async googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('google_drive_restore_cmd', { fileId, cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toRestoreResult); }
 764 |   async getInsightsSummary(): Promise<Result<InsightsReport>> { const r = await this.invokeCommand<PosResult<RustInsightsReport>>('insights_summary', {}); return mapResult(r, toInsightsReport); }
 765 |   async listSuppliers(): Promise<Result<Supplier[]>> { const r = await this.invokeCommand<PosResult<RustSupplier[]>>('supplier_list', {}); return mapResult(r, (rows) => rows.map(toSupplier)); }
 766 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> { const r = await this.invokeCommand<PosResult<RustSupplier>>('supplier_add', { input: fromNewSupplier(input) }); return mapResult(r, toSupplier); }
 767 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry[]>>('supplier_dues_list', { supplierId }); return mapResult(r, (rows) => rows.map(toSupplierDuesEntry)); }
 768 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry>>('supplier_payment_record', { supplierId, amountPaise, note: note ?? null }); return mapResult(r, toSupplierDuesEntry); }
 769 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder>>('purchase_order_create', { input: fromNewPurchaseOrder(input) }); return mapResult(r, toPurchaseOrder); }
 770 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder[]>>('purchase_order_list', {}); return mapResult(r, (rows) => rows.map(toPurchaseOrder)); }
 771 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> { const r = await this.invokeCommand<PosResult<RustDebitNote>>('debit_note_create', { input: fromNewDebitNote(input) }); return mapResult(r, toDebitNote); }
 772 |   async listDebitNotes(): Promise<Result<DebitNote[]>> { const r = await this.invokeCommand<PosResult<RustDebitNote[]>>('debit_note_list', {}); return mapResult(r, (rows) => rows.map(toDebitNote)); }
 773 | }
 774 | 
 775 | // MockPosApi when VITE_POS_MODE=mock, else TauriPosApi
 776 | export function getPosApi(): PosApi {
 777 |   const mode = (import.meta as unknown as { env?: { VITE_POS_MODE?: string } }).env?.VITE_POS_MODE;
 778 |   return mode === 'mock' ? new MockPosApi() : new TauriPosApi();
 779 | }
 780 | 
 781 | export interface InvoiceTotals {
 782 |   subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
 783 |   totalPaise: number; discountPaise: number; roundOffPaise: number;
 784 | }
 785 | 
 786 | export function previewInvoiceTotals(
 787 |   items: CartItem[], products: Product[], discountPaise = 0, roundOffPaise = 0, roundOffMode?: RoundOffMode,
 788 | ): InvoiceTotals {
 789 |   let subtotalPaise = 0; let gstPaise = 0;
 790 |   for (const item of items) {
 791 |     const product = products.find((p) => p.id === item.productId);
 792 |     const gross = lineGrossPaise(item);
 793 |     subtotalPaise += gross;
 794 |     gstPaise += lineGstPaiseFor(gross, product ? product.gstRateBps : 0);
 795 |   }
 796 |   const cgstPaise = Math.floor(gstPaise / 2);
 797 |   const sgstPaise = gstPaise - cgstPaise;
 798 |   let effectiveRoundOffPaise = roundOffPaise;
 799 |   if (roundOffMode === 'customer' || roundOffMode === 'shop') {
 800 |     const net = subtotalPaise - discountPaise;
 801 |     const rem = ((net % 100) + 100) % 100;
 802 |     effectiveRoundOffPaise = roundOffMode === 'customer' ? (rem === 0 ? 0 : -rem) : (rem === 0 ? 0 : 100 - rem);
 803 |   }
 804 |   const totalPaise = Math.max(0, subtotalPaise - discountPaise + effectiveRoundOffPaise);
 805 |   return { subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, discountPaise, roundOffPaise: effectiveRoundOffPaise };
 806 | }
 807 | 
 808 | const STORAGE_KEY = 'hal-khata-pos-v1';
 809 | const memoryStore: Record<string, string> = {};
 810 | 
 811 | function storageGet(key: string): string | null {
 812 |   try {
 813 |     if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
 814 |   } catch { /* fall through */ }
 815 |   return memoryStore[key] ?? null;
 816 | }
 817 | function storageSet(key: string, value: string): void {
 818 |   memoryStore[key] = value;
 819 |   try {
 820 |     if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
 821 |   } catch { /* in-memory fallback retained */ }
 822 | }
 823 | 
 824 | interface MockKhataEntry extends KhataEntry {
 825 |   invoiceId?: string;
 826 | }
 827 | 
 828 | interface MockState {
 829 |   products: Product[]; customers: Customer[]; khata: MockKhataEntry[];
 830 |   cart: CartItem[]; heldBills: HeldBill[]; invoices: Invoice[];
 831 |   batches: ProductBatch[];
 832 |   storeSettings: StoreSettings;
 833 |   invoiceSequences: Record<string, number>;
 834 |   backupBlob?: string;
 835 |   backupPath?: string;
 836 |   googleBackups?: GoogleDriveBackupInfo[];
 837 |   lastReportCsv?: string;
 838 |   suppliers?: Supplier[];
 839 |   supplierDues?: SupplierDuesEntry[];
 840 |   purchaseOrders?: PurchaseOrder[];
 841 |   debitNotes?: DebitNote[];
 842 |   idempotencyKeys?: Array<{ domain: 'purchase_order' | 'debit_note'; key: string; payloadHash: string; referenceId: string }>;
 843 | }
 844 | 
 845 | // b-09: parseInvoicePrefix and normalizeStoredInvoicePrefix are exported above (§3.2).
 846 | 
 847 | function defaultStoreSettings(): StoreSettings {
 848 |   return {
 849 |     id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
 850 |     updatedAt: new Date().toISOString(),
 851 |     invoicePrefix: 'INV',
 852 |     hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
 853 |     roundOffMode: 'customer', round_off_mode: 'customer',
 854 |     googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
 855 |   };
 856 | }
 857 | const MOCK_PRINTERS: PrinterInfo[] = [
 858 |   { id: 'mock-bt-1', name: 'RPP02N (Mock)', type: 'bluetooth', address: '00:11:22:33:44:55', paperWidth: 58 },
 859 |   { id: 'mock-usb-1', name: 'USB Printer (Mock)', type: 'usb', address: '/dev/ttyUSB0', paperWidth: 80 },
 860 | ];
 861 | 
 862 | function normalizeState(raw: MockState): MockState {
 863 |   const state: MockState = {
 864 |     products: Array.isArray(raw.products) ? raw.products : [],
 865 |     customers: Array.isArray(raw.customers) ? raw.customers : [],
 866 |     khata: Array.isArray(raw.khata) ? raw.khata : [],
 867 |     cart: Array.isArray(raw.cart) ? raw.cart : [],
 868 |     heldBills: Array.isArray(raw.heldBills) ? raw.heldBills : [],
 869 |     invoices: Array.isArray(raw.invoices) ? raw.invoices : [],
 870 |     batches: Array.isArray(raw.batches) ? raw.batches : [],
 871 |     storeSettings: raw.storeSettings ?? defaultStoreSettings(),
 872 |     invoiceSequences: typeof raw.invoiceSequences === 'object' && raw.invoiceSequences !== null ? raw.invoiceSequences : {},
 873 |     backupBlob: raw.backupBlob, backupPath: raw.backupPath,
 874 |     googleBackups: Array.isArray(raw.googleBackups) ? raw.googleBackups : [],
 875 |     lastReportCsv: raw.lastReportCsv,
 876 |     suppliers: Array.isArray(raw.suppliers) ? raw.suppliers : [],
 877 |     supplierDues: Array.isArray(raw.supplierDues) ? raw.supplierDues : [],
 878 |     purchaseOrders: Array.isArray(raw.purchaseOrders) ? raw.purchaseOrders : [],
 879 |     debitNotes: Array.isArray(raw.debitNotes) ? raw.debitNotes : [],
 880 |     idempotencyKeys: Array.isArray(raw.idempotencyKeys) ? raw.idempotencyKeys : [],
 881 |   };
 882 |   // b-09: migrate legacy invoiceSeq into per-FY sequence map (keyed by current FY)
 883 |   const legacySeq = (raw as { invoiceSeq?: number }).invoiceSeq;
 884 |   if (typeof legacySeq === 'number' && legacySeq > 0) {
 885 |     state.invoiceSequences[fyScopeKeyFromUtcMs(Date.now())] = legacySeq;
 886 |   }
 887 |   { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
 888 |     if (hw.paperWidth !== 80) hw.paperWidth = 58;
 889 |     if (!['none', 'bluetooth', 'usb'].includes(hw.printerType)) hw.printerType = 'none';
 890 |     state.storeSettings = { ...defaultStoreSettings(), ...state.storeSettings, invoicePrefix: normalizeStoredInvoicePrefix(state.storeSettings.invoicePrefix), hardware: hw };
 891 |     if (!['customer','shop','off'].includes(state.storeSettings.roundOffMode as string)) state.storeSettings = { ...state.storeSettings, roundOffMode: 'customer', round_off_mode: 'customer' };
 892 |     state.storeSettings = { ...state.storeSettings, round_off_mode: state.storeSettings.roundOffMode, googleEmail: state.storeSettings.googleEmail ?? null, googleRefreshToken: state.storeSettings.googleRefreshToken ?? null, googleClientId: state.storeSettings.googleClientId ?? null, lastDriveBackupAt: state.storeSettings.lastDriveBackupAt ?? null, lastDriveBackupSizeBytes: state.storeSettings.lastDriveBackupSizeBytes ?? null }; }
 893 |   for (const p of state.products) {
 894 |     p.imagePath = p.imagePath ?? null;
 895 |     p.barcode = normalizeBarcode(p.barcode);
 896 |   }
 897 |   for (const item of state.cart) {
 898 |     item.batchId = item.batchId ?? null;
 899 |     item.costPricePaise = item.costPricePaise ?? null;
 900 |   }
 901 |   for (const inv of state.invoices) {
 902 |     inv.invoiceNo = inv.invoiceNo ?? 'INV-0001';
 903 |     for (const item of inv.items ?? []) {
 904 |       item.batchId = item.batchId ?? null;
 905 |       item.costPricePaise = item.costPricePaise ?? null;
 906 |     }
 907 |   }
 908 |   for (const b of state.heldBills) {
 909 |     for (const item of b.items ?? []) {
 910 |       item.batchId = item.batchId ?? null;
 911 |       item.costPricePaise = item.costPricePaise ?? null;
 912 |     }
 913 |   }
 914 |   // b-09: backfill legacy khata charge entries whose note is 'Invoice <uuid>'
 915 |   // matching an invoice id -> readable note 'Invoice <invoiceNo>'
 916 |   const invById = new Map(state.invoices.map((i) => [i.id, i.invoiceNo]));
 917 |   for (const k of state.khata) {
 918 |     if (k.kind !== 'charge') continue;
 919 |     const m = k.note.match(/^Invoice (.+)$/);
 920 |     if (m && invById.has(m[1])) {
 921 |       k.note = `Invoice ${invById.get(m[1])}`;
 922 |       (k as MockKhataEntry).invoiceId = m[1];
 923 |     }
 924 |   }
 925 |   return state;
 926 | }
 927 | 
 928 | function uid(prefix: string): string {
 929 |   const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto
 930 |     ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
 931 |   return `${prefix}-${rand}`;
 932 | }
 933 | 
 934 | function seedState(): MockState {
 935 |   const P = (n: number, name: string, sku: string, unit: Unit, price: number, mrp: number,
 936 |     gst: Product['gstRateBps'], stock: number, low: number, cost: number, barcode: string | null = null): Product =>
 937 |     ({ id: `p-${n}`, name, sku, unit, unitPricePaise: price, mrpPaise: mrp, gstRateBps: gst, stockQty: stock, lowThreshold: low, costPaise: cost, imagePath: null, barcode });
 938 |   const products: Product[] = [
 939 |     P(1, 'Aashirvaad Atta 10kg', 'SKU-001', 'pcs', 48500, 52000, 0, 40, 10, 42000),
 940 |     P(2, 'Tata Salt 1kg', 'SKU-002', 'pcs', 2800, 3000, 0, 120, 20, 2400, '890100100001'),
 941 |     P(3, 'Basmati Rice 5kg', 'SKU-003', 'pcs', 64900, 69900, 0, 25, 8, 56000),
 942 |     P(4, 'Toor Dal 1kg', 'SKU-004', 'pcs', 14900, 16500, 0, 3, 10, 12500),
 943 |     P(5, 'Amul Taaza Milk 1ltr', 'SKU-005', 'ltr', 6600, 6600, 0, 0, 12, 6000),
 944 |     P(6, 'Sugar 1kg', 'SKU-006', 'pcs', 4300, 4500, 0, 80, 15, 3800),
 945 |     P(7, 'Sunflower Oil 1ltr', 'SKU-007', 'ltr', 13500, 14500, 1200, 30, 10, 11500),
 946 |     P(8, 'Parle-G Biscuits', 'SKU-008', 'pcs', 2500, 2500, 1200, 200, 40, 2100),
 947 |     P(9, 'Maggi Noodles 12-pack', 'SKU-009', 'pcs', 16800, 18000, 1200, 45, 12, 14500),
 948 |     P(10, 'Coca-Cola 750ml', 'SKU-010', 'pcs', 4000, 4000, 2800, 60, 15, 3300),
 949 |     P(11, 'Wheat Flour (loose)', 'SKU-011', 'kg', 4200, 4500, 0, 2, 20, 3600),
 950 |     P(12, 'Onion', 'SKU-012', 'kg', 3500, 4000, 0, 50, 10, 2800),
 951 |     P(13, 'Tomato', 'SKU-013', 'kg', 4000, 4500, 0, 35, 10, 3000),
 952 |     P(14, 'Potato', 'SKU-014', 'kg', 3000, 3200, 0, 5, 15, 2400),
 953 |     P(15, 'Tea Powder 250g', 'SKU-015', 'pcs', 14000, 15000, 500, 28, 8, 11800),
 954 |     P(16, 'Coffee Powder 100g', 'SKU-016', 'pcs', 9500, 10000, 1200, 18, 6, 8000),
 955 |     P(17, 'Surf Excel 1kg', 'SKU-017', 'pcs', 11500, 12000, 1800, 22, 8, 9800),
 956 |     P(18, 'Vim Bar', 'SKU-018', 'pcs', 3500, 3800, 1800, 70, 20, 2900),
 957 |     P(19, 'Colgate 150g', 'SKU-019', 'pcs', 10500, 11000, 1800, 26, 10, 8800),
 958 |     P(20, 'Dove Soap', 'SKU-020', 'pcs', 4500, 4500, 1800, 8, 12, 3800),
 959 |     P(21, 'Jeera 100g', 'SKU-021', 'pcs', 8500, 9000, 500, 15, 5, 7000),
 960 |     P(22, 'Chilli Powder 100g', 'SKU-022', 'pcs', 6000, 6500, 500, 1, 6, 5000),
 961 |     P(23, 'Groundnut Oil 1ltr', 'SKU-023', 'ltr', 18500, 19500, 1200, 14, 6, 16000),
 962 |     P(24, 'Notebook A4', 'SKU-024', 'pcs', 9000, 10000, 1200, 33, 10, 7500),
 963 |     P(25, 'Refined Flour (Maida)', 'SKU-025', 'kg', 3800, 4000, 0, 44, 12, 3200),
 964 |   ];
 965 |   const customers: Customer[] = [
 966 |     { id: 'c-1', name: 'Ramesh Gupta', phone: '9812345670', creditBalancePaise: 245000 },
 967 |     { id: 'c-2', name: 'Sunita Devi', phone: '9823456701', creditBalancePaise: 0 },
 968 |     { id: 'c-3', name: 'Imran Sheikh', phone: '9834567012', creditBalancePaise: 125050 },
 969 |     { id: 'c-4', name: 'Priya Nair', phone: '9845670123', creditBalancePaise: -50000 },
 970 |     { id: 'c-5', name: 'Arjun Patel', phone: '9856701234', creditBalancePaise: 80000 },
 971 |   ];
 972 |   const now = new Date().toISOString();
 973 |   const khata: KhataEntry[] = [
 974 |     { id: 'k-1', customerId: 'c-1', amountPaise: 245000, kind: 'charge', note: 'Opening balance', createdAt: now },
 975 |     { id: 'k-3', customerId: 'c-3', amountPaise: 125050, kind: 'charge', note: 'Opening balance', createdAt: now },
 976 |     { id: 'k-5', customerId: 'c-5', amountPaise: 80000, kind: 'charge', note: 'Opening balance', createdAt: now },
 977 |     { id: 'k-4', customerId: 'c-4', amountPaise: 50000, kind: 'payment', note: 'Advance payment', createdAt: now },
 978 |   ];
 979 |   const batches: ProductBatch[] = products
 980 |     .filter((p) => p.stockQty > 0)
 981 |     .map((p) => ({
 982 |       id: `b-${p.id}-1`, productId: p.id, batchCode: `${p.sku}-B01`,
 983 |       costPricePaise: p.costPaise, qtyReceived: p.stockQty, qtyRemaining: p.stockQty,
 984 |       expiryDate: null, createdAt: now,
 985 |     }));
 986 |   return {
 987 |     products, customers, khata, cart: [], heldBills: [], invoices: [],
 988 |     batches, storeSettings: defaultStoreSettings(), invoiceSequences: {}, googleBackups: [],
 989 |   };
 990 | }
 991 | 
 992 | // Internal post-calculation invariant (Decision D1): fail-fast on states
 993 | // unreachable from validated input; never a boundary Result error.
 994 | function assertInvariant(condition: boolean, message: string): asserts condition {
 995 |   if (!condition) throw new Error(`Internal invariant violated: ${message}`);
 996 | }
 997 | 
 998 | const ok = <T>(value: T): Result<T> => ({ ok: true, value });
 999 | const err = <T>(code: PosApiErrorCode, message: string): Result<T> => ({ ok: false, error: { code, message } });
1000 | 
1001 | function validateQty(qty: number, unit?: Unit): { code: PosApiErrorCode; message: string } | null {
1002 |   if (!Number.isFinite(qty) || qty <= 0) return { code: 'invalid_qty', message: 'Qty must be finite and greater than 0' };
1003 |   if (unit === 'pcs' && !Number.isInteger(qty)) return { code: 'invalid_qty', message: 'Qty must be an integer for pcs items' };
1004 |   return null;
1005 | }
1006 | function validatePaiseFields(fields: Array<[string, number | undefined]>): { code: PosApiErrorCode; message: string } | null {
1007 |   for (const [name, val] of fields) {
1008 |     if (val !== undefined && !Number.isSafeInteger(val)) return { code: 'invalid_amount', message: `${name} must be a safe integer (paise)` };
1009 |     if (val !== undefined && val < 0) return { code: 'invalid_amount', message: `${name} must not be negative` };
1010 |   }
1011 |   return null;
1012 | }
1013 | function clone<T>(v: T): T { return JSON.parse(JSON.stringify(v)) as T; }
1014 | 
1015 | // Barcode normalization (b-03.1 D6): trim, "" -> NULL. Barcodes are
1016 | // non-unique (duplicates allowed); sku remains the canonical unique key.
1017 | function normalizeBarcode(barcode: string | null | undefined): string | null {
1018 |   if (barcode === undefined || barcode === null) return null;
1019 |   const t = barcode.trim();
1020 |   return t === '' ? null : t;
1021 | }
1022 | 
1023 | export class MockPosApi implements PosApi {
1024 |   private state: MockState;
1025 |   constructor() { this.state = this.load(); }
1026 |   private load(): MockState {
1027 |     const raw = storageGet(STORAGE_KEY);
1028 |     if (raw) {
1029 |       try { return normalizeState(JSON.parse(raw) as MockState); } catch { /* reseed */ }
1030 |     }
1031 |     const seeded = seedState();
1032 |     storageSet(STORAGE_KEY, JSON.stringify(seeded));
1033 |     return seeded;
1034 |   }
1035 |   private save(): void { storageSet(STORAGE_KEY, JSON.stringify(this.state)); }
1036 | 
1037 |   private uniqueSku(name: string): string {
1038 |     let seq = this.state.products.length + 1;
1039 |     let cand = generateSku(name, seq);
1040 |     while (this.state.products.some((p) => p.sku === cand)) {
1041 |       seq += 1;
1042 |       cand = generateSku(name, seq);
1043 |     }
1044 |     return cand;
1045 |   }
1046 | 
1047 |   private createInitialBatch(product: Product): void {
1048 |     if (product.stockQty > 0) {
1049 |       this.state.batches.push({
1050 |         id: uid('b'), productId: product.id, batchCode: generateBatchCode(product.sku, 1),
1051 |         costPricePaise: product.costPaise, qtyReceived: product.stockQty,
1052 |         qtyRemaining: product.stockQty, expiryDate: null, createdAt: new Date().toISOString(),
1053 |       });
1054 |     }
1055 |   }
1056 | 
1057 |   async listProducts(): Promise<Result<Product[]>> { return ok(clone(this.state.products)); }
1058 | 
1059 |   async addProduct(p: Omit<Product, 'id'>): Promise<Result<Product>> {
1060 |     const paiseErr = validatePaiseFields([['unitPricePaise', p.unitPricePaise], ['mrpPaise', p.mrpPaise], ['costPaise', p.costPaise]]);
1061 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1062 |     if (!GST_RATES_BPS.includes(p.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1063 |     if (p.unitPricePaise > p.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1064 |     if (!Number.isFinite(p.stockQty) || p.stockQty < 0 || (p.unit === 'pcs' && !Number.isInteger(p.stockQty)))
1065 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1066 |     if (!Number.isFinite(p.lowThreshold) || p.lowThreshold < 0) return err('invalid_qty', 'lowThreshold must be finite and >= 0');
1067 |     if (this.state.products.length >= MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1068 |     const sku = p.sku && p.sku.trim() !== '' ? p.sku : this.uniqueSku(p.name);
1069 |     const product: Product = {
1070 |       ...clone(p), id: uid('p'), sku,
1071 |       imagePath: p.imagePath ?? null, barcode: normalizeBarcode(p.barcode),
1072 |     };
1073 |     this.state.products.push(product);
1074 |     this.createInitialBatch(product);
1075 |     this.save();
1076 |     return ok(clone(product));
1077 |   }
1078 | 
1079 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> {
1080 |     const idx = this.state.products.findIndex((x) => x.id === id);
1081 |     if (idx < 0) return err('not_found', 'Product not found');
1082 |     const paiseErr = validatePaiseFields([['unitPricePaise', patch.unitPricePaise], ['mrpPaise', patch.mrpPaise], ['costPaise', patch.costPaise]]);
1083 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1084 |     // SKU immutable once set (spec §6.5): any patch.sku silently ignored.
1085 |     const merged: Product = { ...this.state.products[idx], ...patch, id, sku: this.state.products[idx].sku };
1086 |     merged.barcode = patch.barcode !== undefined ? normalizeBarcode(patch.barcode) : normalizeBarcode(merged.barcode);
1087 |     if (!GST_RATES_BPS.includes(merged.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1088 |     if (merged.unitPricePaise > merged.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1089 |     if (!Number.isFinite(merged.stockQty) || merged.stockQty < 0 || (merged.unit === 'pcs' && !Number.isInteger(merged.stockQty)))
1090 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1091 |     this.state.products[idx] = merged; this.save();
1092 |     return ok(clone(merged));
1093 |   }
1094 | 
1095 |   async getProduct(id: string): Promise<Result<Product | null>> {
1096 |     const p = this.state.products.find((x) => x.id === id);
1097 |     return ok(p ? clone(p) : null);
1098 |   }
1099 | 
1100 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> {
1101 |     const p = this.state.products.find((x) => x.id === productId);
1102 |     if (!p) return err('not_found', 'Product not found');
1103 |     const qErr = validateQty(qty, p.unit);
1104 |     if (qErr) return err(qErr.code, qErr.message);
1105 |     const batchCount = this.state.batches.filter((b) => b.productId === productId).length;
1106 |     if (batchCount >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
1107 |     p.stockQty += qty;
1108 |     this.state.batches.push({
1109 |       id: uid('b'), productId,
1110 |       batchCode: generateBatchCode(p.sku, batchCount + 1),
1111 |       costPricePaise: p.costPaise, qtyReceived: qty, qtyRemaining: qty,
1112 |       expiryDate: null, createdAt: new Date().toISOString(),
1113 |     });
1114 |     this.save();
1115 |     return ok(clone(p));
1116 |   }
1117 | 
1118 |   async listCustomers(): Promise<Result<Customer[]>> { return ok(clone(this.state.customers)); }
1119 | 
1120 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> {
1121 |     const name = input.name.trim();
1122 |     if (name === '') return err('invalid_amount', 'Customer name is required');
1123 |     if ([...name].length > 80) return err('invalid_amount', 'Customer name too long');
1124 |     const digits = (input.phone ?? '').replace(/[^0-9]/g, '');
1125 |     if (digits !== '' && (digits.length < 10 || digits.length > 15)) return err('invalid_amount', 'Invalid phone');
1126 |     if (this.state.customers.length >= MAX_CUSTOMERS) return err('max_customers', 'Maximum customers reached (10000)');
1127 |     const customer: Customer = { id: uid('c'), name, phone: digits, creditBalancePaise: 0 };
1128 |     this.state.customers.push(customer);
1129 |     this.save();
1130 |     return ok(clone(customer));
1131 |   }
1132 | 
1133 |   async recordPayment(customerId: string, amountPaise: number, note = ''): Promise<Result<KhataEntry>> {
1134 |     if (!Number.isSafeInteger(amountPaise)) return err('invalid_amount', 'amountPaise must be a safe integer (paise)');
1135 |     if (amountPaise <= 0) return err('invalid_amount', 'amountPaise must be greater than 0');
1136 |     const c = this.state.customers.find((x) => x.id === customerId);
1137 |     if (!c) return err('not_found', 'Customer not found');
1138 |     c.creditBalancePaise -= amountPaise;
1139 |     const entry: KhataEntry = { id: uid('k'), customerId, amountPaise, kind: 'payment', note: note ?? '', createdAt: new Date().toISOString() };
1140 |     this.state.khata.push(entry); this.save();
1141 |     return ok(clone(entry));
1142 |   }
1143 | 
1144 |   async listKhata(customerId: string): Promise<Result<KhataEntry[]>> {
1145 |     if (!this.state.customers.some((x) => x.id === customerId)) return err('not_found', 'Customer not found');
1146 |     const invById = new Map(this.state.invoices.map((i) => [i.id, i.invoiceNo]));
1147 |     return ok(clone(this.state.khata
1148 |       .filter((k) => k.customerId === customerId)
1149 |       .map((k) => {
1150 |         if (k.kind === 'payment') return k;
1151 |         const note = k.invoiceId && invById.has(k.invoiceId)
1152 |           ? `Invoice ${invById.get(k.invoiceId)}`
1153 |           : k.note;
1154 |         const { invoiceId, ...rest } = k;
1155 |         return { ...rest, note };
1156 |       })
1157 |     ));
1158 |   }
1159 | 
1160 |   async listCart(): Promise<Result<CartItem[]>> { return ok(clone(this.state.cart)); }
1161 | 
1162 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> {
1163 |     const p = this.state.products.find((x) => x.id === productId);
1164 |     if (!p) return err('not_found', 'Product not found');
1165 |     const qErr = validateQty(qty, p.unit);
1166 |     if (qErr) return err(qErr.code, qErr.message);
1167 |     // Option A (batch locking): a scanned batch QR locks its batchId (must belong to this product).
1168 |     if (batchId) {
1169 |       if (!this.state.batches.some((b) => b.id === batchId && b.productId === productId)) return err('not_found', 'Batch not found');
1170 |     }
1171 |     const existing = this.state.cart.find((i) => i.productId === productId);
1172 |     if (!existing && this.state.cart.length >= MAX_CART_ITEMS) return err('max_cart_items', 'Cart is full (max 200 distinct lines)');
1173 |     if (existing) { existing.qty += qty; existing.unitPricePaise = p.unitPricePaise; if (batchId) existing.batchId = batchId; }
1174 |     else this.state.cart.push({ productId, qty, unitPricePaise: p.unitPricePaise, batchId: batchId ?? null, costPricePaise: null });
1175 |     this.save();
1176 |     return ok(clone(this.state.cart));
1177 |   }
1178 | 
1179 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> {
1180 |     const p = this.state.products.find((x) => x.id === productId);
1181 |     if (!p) return err('not_found', 'Product not found');
1182 |     const qErr = validateQty(qty, p.unit);
1183 |     if (qErr) return err(qErr.code, qErr.message);
1184 |     const item = this.state.cart.find((i) => i.productId === productId);
1185 |     if (!item) return err('not_found', 'Cart item not found');
1186 |     item.qty = qty; item.unitPricePaise = p.unitPricePaise; this.save();
1187 |     return ok(clone(this.state.cart));
1188 |   }
1189 | 
1190 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> {
1191 |     const idx = this.state.cart.findIndex((i) => i.productId === productId);
1192 |     if (idx < 0) return err('not_found', 'Cart item not found');
1193 |     this.state.cart.splice(idx, 1); this.save();
1194 |     return ok(clone(this.state.cart));
1195 |   }
1196 | 
1197 |   async clearCart(): Promise<Result<void>> { this.state.cart = []; this.save(); return ok(undefined as void); }
1198 | 
1199 |   async listHeldBills(): Promise<Result<HeldBill[]>> { return ok(clone(this.state.heldBills)); }
1200 | 
1201 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> {
1202 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cannot hold an empty cart');
1203 |     if (customerId !== undefined && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
1204 |     if (this.state.heldBills.length >= MAX_HELD_BILLS) return err('max_held_bills', 'Maximum held bills reached (3)');
1205 |     const bill: HeldBill = { id: uid('h'), label: label || 'Held bill', items: clone(this.state.cart), createdAt: new Date().toISOString(), ...(customerId ? { customerId } : {}) };
1206 |     this.state.heldBills.push(bill); this.state.cart = []; this.save();
1207 |     return ok(clone(bill));
1208 |   }
1209 | 
1210 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> {
1211 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1212 |     if (idx < 0) return err('not_found', 'Held bill not found');
1213 |     const [bill] = this.state.heldBills.splice(idx, 1);
1214 |     this.state.cart = clone(bill.items); this.save();
1215 |     return ok(clone(bill));
1216 |   }
1217 | 
1218 |   async deleteHeldBill(id: string): Promise<Result<void>> {
1219 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1220 |     if (idx < 0) return err('not_found', 'Held bill not found');
1221 |     this.state.heldBills.splice(idx, 1); this.save();
1222 |     return ok(undefined as void);
1223 |   }
1224 | 
1225 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> {
1226 |     const discountPaise = input.discountPaise ?? 0;
1227 |     const roundOffPaise = input.roundOffPaise ?? 0;
1228 |     if (!Number.isSafeInteger(discountPaise)) return err('invalid_amount', 'discountPaise must be a safe integer (paise)');
1229 |     if (!Number.isSafeInteger(roundOffPaise)) return err('invalid_amount', 'roundOffPaise must be a safe integer (paise)');
1230 |     if (discountPaise < 0) return err('invalid_amount', 'discountPaise must not be negative');
1231 |     // b-03.1 D4: |roundOffPaise| < 100 (reject >= ₹1 round-off).
1232 |     if (Math.abs(roundOffPaise) > 99) return err('invalid_amount', 'Round-off must be an integer between -99 and 99 paise');
1233 |     if (input.paymentMode !== 'cash' && input.paymentMode !== 'upi' && input.paymentMode !== 'credit_khata')
1234 |       return err('invalid_payment_mode', 'Invalid payment mode');
1235 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cart is empty');
1236 |     let customer: Customer | undefined;
1237 |     if (input.paymentMode === 'credit_khata') {
1238 |       if (!input.customerId) return err('customer_required', 'Customer is required for credit_khata');
1239 |       customer = this.state.customers.find((c) => c.id === input.customerId);
1240 |       if (!customer) return err('not_found', 'Customer not found');
1241 |     }
1242 |     let subtotalPaise = 0; let gstPaise = 0;
1243 |     for (const item of this.state.cart) {
1244 |       const product = this.state.products.find((p) => p.id === item.productId);
1245 |       if (!product) return err('not_found', 'Product not found');
1246 |       if (!GST_RATES_BPS.includes(product.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1247 |       const gross = lineGrossPaise(item);
1248 |       assertInvariant(Number.isFinite(gross) && gross >= 0, 'lineGrossPaise >= 0');
1249 |       subtotalPaise += gross;
1250 |       gstPaise += lineGstPaiseFor(gross, product.gstRateBps);
1251 |     }
1252 |     const cgstPaise = Math.floor(gstPaise / 2);
1253 |     const sgstPaise = gstPaise - cgstPaise;
1254 |     // Paired airlocks (b-03.1 B5): reject instead of clamping to zero.
1255 |     if (discountPaise > subtotalPaise) return err('invalid_amount', 'discountPaise exceeds subtotal');
1256 |     if (input.roundOffMode !== undefined && !['customer', 'shop', 'off'].includes(input.roundOffMode)) {
1257 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1258 |     }
1259 |     const resolvedMode: RoundOffMode = input.roundOffMode ?? (input.roundOffPaise !== undefined ? 'off' : (this.state.storeSettings.roundOffMode ?? 'customer'));
1260 |     const netBeforeRound = subtotalPaise - discountPaise;
1261 |     const rem = ((netBeforeRound % 100) + 100) % 100;
1262 |     const effectiveRoundOffPaise = resolvedMode === 'customer' ? (rem === 0 ? 0 : -rem) : resolvedMode === 'shop' ? (rem === 0 ? 0 : 100 - rem) : roundOffPaise;
1263 |     if (netBeforeRound + effectiveRoundOffPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
1264 |     // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
1265 |     const totalPaise = netBeforeRound + effectiveRoundOffPaise;
1266 |     // Internal post-calculation asserts (never boundary errors).
1267 |     assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
1268 |     assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
1269 |     // Sequence exhaustion must be checked BEFORE any stock/batch mutation so a
1270 |     // failed checkout leaves quantities and invoice count untouched (§4.1 atomicity).
1271 |     const effectivePrefix = normalizeStoredInvoicePrefix(this.state.storeSettings.invoicePrefix);
1272 |     const fyKey = fyScopeKeyFromUtcMs(Date.now());
1273 |     const next = (this.state.invoiceSequences[fyKey] ?? 0) + 1;
1274 |     if (next > MAX_INVOICE_SEQ_PER_FY) {
1275 |       return err('invoice_sequence_exhausted', 'Invoice sequence exhausted for fiscal year');
1276 |     }
1277 |     // FEFO/FIFO batch deduction (spec §6.4) before mutating stock.
1278 |     const invoiceItems: CartItem[] = [];
1279 |     for (const item of this.state.cart) {
1280 |       let remaining = item.qty;
1281 |       const segments: CartItem[] = [];
1282 |       if (item.batchId) {
1283 |         const batch = this.state.batches.find((b) => b.id === item.batchId && b.productId === item.productId);
1284 |         if (!batch || batch.qtyRemaining + 1e-9 < remaining) {
1285 |           return err('invalid_amount', 'Locked batch has insufficient qtyRemaining');
1286 |         }
1287 |         (batch as unknown as { qtyRemaining: number }).qtyRemaining -= remaining;
1288 |         segments.push({ ...clone(item), qty: remaining, batchId: batch.id, costPricePaise: batch.costPricePaise });
1289 |         remaining = 0;
1290 |       } else {
1291 |         const batches = this.state.batches
1292 |           .filter((b) => b.productId === item.productId && b.qtyRemaining > 0)
1293 |           .sort((a, b) => {
1294 |             if (a.expiryDate === null && b.expiryDate !== null) return 1;
1295 |             if (a.expiryDate !== null && b.expiryDate === null) return -1;
1296 |             if (a.expiryDate && b.expiryDate && a.expiryDate !== b.expiryDate) return a.expiryDate < b.expiryDate ? -1 : 1;
1297 |             if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? -1 : 1;
1298 |             return a.batchCode < b.batchCode ? -1 : 1;
1299 |           });
1300 |         for (const batch of batches) {
1301 |           if (remaining <= 0) break;
1302 |           const take = Math.min(remaining, batch.qtyRemaining);
1303 |           (batch as unknown as { qtyRemaining: number }).qtyRemaining -= take;
1304 |           segments.push({ ...clone(item), qty: take, batchId: batch.id, costPricePaise: batch.costPricePaise });
1305 |           remaining -= take;
1306 |         }
1307 |         if (remaining > 0) {
1308 |           segments.push({ ...clone(item), qty: remaining, batchId: null, costPricePaise: null });
1309 |           remaining = 0;
1310 |         }
1311 |       }
1312 |       assertInvariant(Math.abs(remaining) < 1e-9, 'FEFO deduction must cover line qty');
1313 |       invoiceItems.push(...segments);
1314 |     }
1315 |     for (const batch of this.state.batches) {
1316 |       assertInvariant(batch.qtyRemaining <= batch.qtyReceived + 1e-9, 'qtyRemaining <= qtyReceived');
1317 |     }
1318 |     for (const item of this.state.cart) {
1319 |       const product = this.state.products.find((p) => p.id === item.productId);
1320 |       if (product) product.stockQty -= item.qty;
1321 |     }
1322 |     this.state.invoiceSequences[fyKey] = next;
1323 |     const invoiceNo = formatInvoiceNo(effectivePrefix, fyKey, next);
1324 |     const invoice: Invoice = {
1325 |       id: uid('inv'), invoiceNo, items: invoiceItems, subtotalPaise, gstPaise, cgstPaise, sgstPaise,
1326 |       totalPaise, roundOffPaise: effectiveRoundOffPaise, discountPaise, paymentMode: input.paymentMode,
1327 |       ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
1328 |     };
1329 |     this.state.invoices.push(invoice);
1330 |     while (this.state.invoices.length > MAX_INVOICES) this.state.invoices.shift();
1331 |     if (input.paymentMode === 'credit_khata' && customer) {
1332 |       customer.creditBalancePaise += totalPaise;
1333 |       this.state.khata.push({ id: uid('k'), customerId: customer.id, amountPaise: totalPaise, kind: 'charge', note: `Invoice ${invoice.invoiceNo}`, invoiceId: invoice.id, createdAt: invoice.createdAt });
1334 |     }
1335 |     this.state.cart = []; this.save();
1336 |     return ok(clone(invoice));
1337 |   }
1338 | 
1339 |   async listInsights(): Promise<Result<StockInsight[]>> {
1340 |     const now = Date.now();
1341 |     const windowMs = 30 * 24 * 60 * 60 * 1000;
1342 |     const insights: StockInsight[] = this.state.products.map((product) => {
1343 |       let revenuePaise = 0; let grossMarginPaise = 0; let qty30 = 0; let lastSoldAt: string | undefined;
1344 |       for (const inv of this.state.invoices) {
1345 |         const soldAt = new Date(inv.createdAt).getTime();
1346 |         for (const item of inv.items) {
1347 |           if (item.productId !== product.id) continue;
1348 |           const gross = lineGrossPaise(item);
1349 |           revenuePaise += gross;
1350 |           grossMarginPaise += gross - Math.round(product.costPaise * item.qty);
1351 |           if (now - soldAt <= windowMs && now - soldAt >= 0) qty30 += item.qty;
1352 |           if (!lastSoldAt || inv.createdAt > lastSoldAt) lastSoldAt = inv.createdAt;
1353 |         }
1354 |       }
1355 |       const velocityPerDay = qty30 / 30;
1356 |       const daysLeft = velocityPerDay === 0 ? null : (product.stockQty <= 0 ? 0 : Math.floor(product.stockQty / velocityPerDay));
1357 |       return { productId: product.id, revenuePaise, grossMarginPaise, daysLeft, ...(lastSoldAt ? { lastSoldAt } : {}) };
1358 |     });
1359 |     return ok(insights);
1360 |   }
1361 | 
1362 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
1363 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1364 |     return ok(clone(this.state.storeSettings));
1365 |   }
1366 | 
1367 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
1368 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1369 |     const cur = this.state.storeSettings;
1370 |     if ('shopName' in input && input.shopName !== undefined && input.shopName.trim() === '') {
1371 |       return err('invalid_amount', 'shopName must not be empty');
1372 |     }
1373 |     const nullable = (v: string | null | undefined, c: string | null): string | null =>
1374 |       v === undefined ? c : (v === '' ? null : v);
1375 |     if (input.hardware?.printerType !== undefined && !['none', 'bluetooth', 'usb'].includes(input.hardware.printerType)) {
1376 |       return err('invalid_amount', 'printer_type must be one of none, bluetooth, usb');
1377 |     }
1378 |     if (input.hardware?.paperWidth !== undefined && input.hardware.paperWidth !== 58 && input.hardware.paperWidth !== 80) {
1379 |       return err('invalid_amount', 'paper_width_mm must be 58 or 80');
1380 |     }
1381 |     if (input.roundOffMode !== undefined && !['customer','shop','off'].includes(input.roundOffMode)) {
1382 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1383 |     }
1384 |     const nextHardware = input.clearPrinter ? { printerType: 'none' as const, printerName: '', printerAddress: '', paperWidth: 58 as const, autoPrint: false } : { ...cur.hardware, ...(input.hardware ?? {}) };
1385 |     let nextInvoicePrefix = cur.invoicePrefix;
1386 |     if (input.invoicePrefix !== undefined) {
1387 |       const n = parseInvoicePrefix(input.invoicePrefix);
1388 |       if (n === null) return err('invalid_amount', 'Invoice prefix must be 1-5 uppercase letters or digits');
1389 |       nextInvoicePrefix = n;
1390 |     }
1391 |     const next: StoreSettings = {
1392 |       id: cur.id,
1393 |       shopName: input.shopName !== undefined ? input.shopName : cur.shopName,
1394 |       invoicePrefix: nextInvoicePrefix,
1395 |       upiId: nullable(input.upiId, cur.upiId),
1396 |       phone: nullable(input.phone, cur.phone),
1397 |       address: nullable(input.address, cur.address),
1398 |       gstin: nullable(input.gstin, cur.gstin),
1399 |       updatedAt: new Date().toISOString(),
1400 |       hardware: nextHardware,
1401 |       roundOffMode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1402 |       round_off_mode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1403 |       googleEmail: input.clearGoogleAccount ? null : nullable(input.googleEmail, cur.googleEmail ?? null),
1404 |       googleRefreshToken: input.clearGoogleAccount ? null : nullable(input.googleRefreshToken, cur.googleRefreshToken ?? null),
1405 |       googleClientId: input.clearGoogleAccount ? null : nullable(input.googleClientId, cur.googleClientId ?? null),
1406 |       lastDriveBackupAt: cur.lastDriveBackupAt ?? null,
1407 |       lastDriveBackupSizeBytes: cur.lastDriveBackupSizeBytes ?? null,
1408 |     };
1409 |     this.state.storeSettings = next; this.save();
1410 |     return ok(clone(next));
1411 |   }
1412 | 
1413 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
1414 |     if (items.length > MAX_IMPORT_ROWS) return err('max_products', 'Maximum import rows reached (1000)');
1415 |     const gstPercents: number[] = [0, 5, 12, 18, 28];
1416 |     const errors: ImportRowResult[] = [];
1417 |     const valid: Array<{ index: number; item: ImportProduct }> = [];
1418 |     items.forEach((item, index) => {
1419 |       let message: string | null = null;
1420 |       if (!item.name || item.name.trim() === '') message = 'name is required';
1421 |       else if (!Number.isFinite(item.sellingPriceRupees) || item.sellingPriceRupees < 0) message = 'sellingPriceRupees must be finite and >= 0';
1422 |       else if (!Number.isFinite(item.costPriceRupees) || item.costPriceRupees < 0) message = 'costPriceRupees must be finite and >= 0';
1423 |       else if (!Number.isFinite(item.stockQty) || item.stockQty < 0) message = 'stockQty must be finite and >= 0';
1424 |       else if (!['pcs', 'kg', 'g', 'ltr'].includes(item.unit)) message = 'unit must be one of pcs, kg, g, ltr';
1425 |       else if (!gstPercents.includes(item.gstRatePercent)) message = 'gstRatePercent must be one of 0, 5, 12, 18, 28';
1426 |       // b-03.1 D6: barcodes are non-unique; "" normalizes to NULL on insert.
1427 |       if (message) errors.push({ index, valid: false, product: null, error: message });
1428 |       else valid.push({ index, item });
1429 |     });
1430 |     if (this.state.products.length + valid.length > MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1431 |     for (const { item } of valid) {
1432 |       const unitPricePaise = Math.round(item.sellingPriceRupees * 100);
1433 |       const costPaise = Math.round(item.costPriceRupees * 100);
1434 |       const product: Product = {
1435 |         id: uid('p'), name: item.name, sku: this.uniqueSku(item.name), unit: item.unit,
1436 |         unitPricePaise, mrpPaise: unitPricePaise,
1437 |         gstRateBps: (item.gstRatePercent * 100) as Product['gstRateBps'],
1438 |         stockQty: item.stockQty, lowThreshold: 0, costPaise,
1439 |         imagePath: null, barcode: normalizeBarcode(item.barcode),
1440 |       };
1441 |       this.state.products.push(product);
1442 |       this.createInitialBatch(product);
1443 |     }
1444 |     this.save();
1445 |     return ok({ imported: valid.length, errors });
1446 |   }
1447 | 
1448 |   async saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
1449 |     const product = this.state.products.find((p) => p.id === productId);
1450 |     if (!product) return err('not_found', 'Product not found');
1451 |     const raw = base64Webp.startsWith('data:') ? base64Webp.split(',').slice(1).join(',') : base64Webp;
1452 |     const cleaned = raw.replace(/\s+/g, '');
1453 |     if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
1454 |       return err('invalid_amount', 'base64Webp is not valid base64');
1455 |     }
1456 |     const padding = cleaned.endsWith('==') ? 2 : cleaned.endsWith('=') ? 1 : 0;
1457 |     const decodedBytes = Math.max(0, (cleaned.length / 4) * 3 - padding);
1458 |     if (decodedBytes <= 0 || decodedBytes > MAX_IMAGE_SIZE_BYTES) {
1459 |       return err('invalid_amount', 'image must be between 1 and 5242880 bytes');
1460 |     }
1461 |     const stored = base64Webp.startsWith('data:') ? base64Webp : `data:image/webp;base64,${cleaned}`;
1462 |     product.imagePath = stored;
1463 |     this.save();
1464 |     return ok(stored);
1465 |   }
1466 | 
1467 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
1468 |     if (!this.state.products.some((p) => p.id === productId)) return err('not_found', 'Product not found');
1469 |     const rows = this.state.batches
1470 |       .filter((b) => b.productId === productId)
1471 |       .sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.batchCode < b.batchCode ? -1 : 1));
1472 |     return ok(clone(rows));
1473 |   }
1474 | 
1475 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
1476 |     const trimmed = code.trim();
1477 |     if (trimmed === '') return err('not_found', 'Scan code not found');
1478 |     const batch = this.state.batches.find((b) => b.batchCode === trimmed);
1479 |     if (batch) {
1480 |       const product = this.state.products.find((p) => p.id === batch.productId);
1481 |       if (product) {
1482 |         return ok({ type: 'batch', productId: product.id, productName: product.name, sku: product.sku, batchId: batch.id, batchCode: batch.batchCode });
1483 |       }
1484 |     }
1485 |     const bySku = this.state.products.find((p) => p.sku === trimmed);
1486 |     if (bySku) {
1487 |       return ok({ type: 'product', productId: bySku.id, productName: bySku.name, sku: bySku.sku, batchId: null, batchCode: null });
1488 |     }
1489 |     const byBarcode = this.state.products.filter((p) => p.barcode === trimmed);
1490 |     if (byBarcode.length === 0) {
1491 |       return ok({ type: 'not_found', code: trimmed });
1492 |     }
1493 |     if (byBarcode.length === 1) {
1494 |       const product = byBarcode[0];
1495 |       return ok({ type: 'product', productId: product.id, productName: product.name, sku: product.sku, batchId: null, batchCode: null });
1496 |     }
1497 |     return ok({
1498 |       type: 'variant',
1499 |       products: byBarcode.map((p) => ({
1500 |         productId: p.id, productName: p.name, sku: p.sku, stockQty: p.stockQty,
1501 |         unitPricePaise: p.unitPricePaise, unit: p.unit,
1502 |       })),
1503 |     });
1504 |   }
1505 | 
1506 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
1507 |     return ok(clone(MOCK_PRINTERS));
1508 |   }
1509 | 
1510 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
1511 |     const hw = this.state.storeSettings.hardware;
1512 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
1513 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
1514 |     }
1515 |     if (!this.state.invoices.some((i) => i.id === invoiceId)) return err('not_found', 'Invoice not found');
1516 |     return ok({ success: true });
1517 |   }
1518 | 
1519 |   async printTestReceipt(): Promise<Result<PrintResult>> {
1520 |     const hw = this.state.storeSettings.hardware;
1521 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
1522 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
1523 |     }
1524 |     return ok({ success: true });
1525 |   }
1526 | 
1527 |   async listInvoices(): Promise<Result<Invoice[]>> { return ok(clone([...this.state.invoices].reverse())); }
1528 |   async getInvoice(id: string): Promise<Result<Invoice>> {
1529 |     const inv = this.state.invoices.find((i) => i.id === id);
1530 |     if (!inv) return err('not_found', 'Invoice not found');
1531 |     return ok(clone(inv));
1532 |   }
1533 |   private mockHash(s: string): string {
1534 |     let h1 = 0x811c9dc5; let h2 = 0x01000193;
1535 |     for (let i = 0; i < s.length; i++) { h1 = Math.imul(h1 ^ s.charCodeAt(i), 0x01000193) >>> 0; h2 = Math.imul(h2 + s.charCodeAt(i), 31) >>> 0; }
1536 |     return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`.repeat(4);
1537 |   }
1538 |   private mockB64Encode(s: string): string {
1539 |     const bytes = new TextEncoder().encode(s);
1540 |     let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); });
1541 |     return btoa(bin);
1542 |   }
1543 |   private mockB64Decode(s: string): string {
1544 |     const bin = atob(s); const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
1545 |     return new TextDecoder().decode(bytes);
1546 |   }
1547 |   private mockParseBackup(archivePath: string): { envelope: { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string }; state: MockState } | { error: string } {
1548 |     if (!archivePath || archivePath.trim() === '') return { error: 'backup archive path is empty' };
1549 |     let blob: string | undefined;
1550 |     if (archivePath.trim().startsWith('{')) blob = archivePath;
1551 |     else if (this.state.backupBlob && this.state.backupPath && (archivePath === this.state.backupPath || archivePath.endsWith('/' + (this.state.backupPath.split('/').pop() ?? '')) || this.state.backupPath.endsWith('/' + archivePath))) blob = this.state.backupBlob;
1552 |     if (!blob) return { error: 'backup magic mismatch' };
1553 |     try {
1554 |       const envelope = JSON.parse(blob) as { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string };
1555 |       if (envelope.magic !== 'HALKHATA_BACKUP_V1') return { error: 'backup magic mismatch' };
1556 |       const payload = this.mockB64Decode(envelope.sqlite_gzip_b64);
1557 |       if (this.mockHash(payload) !== envelope.sha256) return { error: 'backup SHA-256 mismatch' };
1558 |       return { envelope, state: normalizeState(JSON.parse(payload) as MockState) };
1559 |     } catch { return { error: 'backup magic mismatch' }; }
1560 |   }
1561 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> {
1562 |     const payload = JSON.stringify(this.state);
1563 |     const created = new Date();
1564 |     const stamp = `${created.getFullYear()}${String(created.getMonth() + 1).padStart(2, '0')}${String(created.getDate()).padStart(2, '0')}-${String(created.getHours()).padStart(2, '0')}${String(created.getMinutes()).padStart(2, '0')}`;
1565 |     const fileName = `hal-khata-backup-${stamp}.halkhata.gz`;
1566 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'backups';
1567 |     const path = `${dir}/${fileName}`;
1568 |     const envelope = { magic: 'HALKHATA_BACKUP_V1', schema_version: 5, shop_name: this.state.storeSettings.shopName, created_at: created.toISOString(), invoice_count: this.state.invoices.length, product_count: this.state.products.length, sha256: this.mockHash(payload), sqlite_gzip_b64: this.mockB64Encode(payload) };
1569 |     this.state.backupBlob = JSON.stringify(envelope); this.state.backupPath = path; this.save();
1570 |     assertInvariant(path.trim() !== '', 'backup path non-empty');
1571 |     return ok({ path, file_name: fileName, fileName, size_bytes: envelope.sqlite_gzip_b64.length, sizeBytes: envelope.sqlite_gzip_b64.length, sha256: envelope.sha256, created_at: created.toISOString(), createdAt: created.toISOString() });
1572 |   }
1573 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> {
1574 |     const parsed = this.mockParseBackup(archivePath);
1575 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
1576 |     return ok({ valid: true, magic_ok: true, magicOk: true, sha256_ok: true, sha256Ok: true, invoice_count: parsed.envelope.invoice_count, invoiceCount: parsed.envelope.invoice_count, product_count: parsed.envelope.product_count, productCount: parsed.envelope.product_count, shop_name: parsed.envelope.shop_name, shopName: parsed.envelope.shop_name });
1577 |   }
1578 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> {
1579 |     const parsed = this.mockParseBackup(archivePath);
1580 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
1581 |     const restored = parsed.state;
1582 |     restored.backupBlob = this.state.backupBlob; restored.backupPath = this.state.backupPath;
1583 |     if (!restored.googleBackups) restored.googleBackups = this.state.googleBackups ?? [];
1584 |     this.state = restored; this.save();
1585 |     assertInvariant(this.state.products.length >= 0, 'restored state loaded');
1586 |     return ok({ restored: true, invoice_count: restored.invoices.length, invoiceCount: restored.invoices.length, product_count: restored.products.length, productCount: restored.products.length, settings_restored: true, settingsRestored: true });
1587 |   }
1588 |   private csvEsc(v: string): string { return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }
1589 |   private rupees(paise: number): string { const sign = paise < 0 ? '-' : ''; const a = Math.abs(paise); return `${sign}${Math.floor(a / 100)}.${String(a % 100).padStart(2, '0')}`; }
1590 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> {
1591 |     if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(yearMonth)) return err('invalid_amount', 'year_month must be YYYY-MM');
1592 |     const gstin = this.state.storeSettings.gstin ?? '';
1593 |     const rows = this.state.invoices.filter((i) => i.createdAt.slice(0, 7) === yearMonth);
1594 |     const lines = ['Invoice No,Date,Customer,GSTIN,Taxable Value,CGST,SGST,Total'];
1595 |     for (const inv of rows) {
1596 |       const cust = inv.customerId ? this.state.customers.find((c) => c.id === inv.customerId)?.name ?? '' : '';
1597 |       lines.push([inv.invoiceNo, inv.createdAt, this.csvEsc(cust), gstin, this.rupees(inv.subtotalPaise - inv.gstPaise), this.rupees(inv.cgstPaise), this.rupees(inv.sgstPaise), this.rupees(inv.totalPaise)].join(','));
1598 |     }
1599 |     lines.push(''); lines.push('GST Slab,Taxable Value,CGST,SGST,Total GST');
1600 |     for (const bps of GST_RATES_BPS) {
1601 |       let taxable = 0; let gst = 0;
1602 |       for (const inv of rows) for (const item of inv.items) {
1603 |         const prod = this.state.products.find((pp) => pp.id === item.productId);
1604 |         if (!prod || prod.gstRateBps !== bps) continue;
1605 |         const gross = lineGrossPaise(item); const g = lineGstPaiseFor(gross, bps);
1606 |         taxable += gross - g; gst += g;
1607 |       }
1608 |       const cgst = Math.floor(gst / 2);
1609 |       lines.push([`${bps / 100}%`, this.rupees(taxable), this.rupees(cgst), this.rupees(gst - cgst), this.rupees(gst)].join(','));
1610 |     }
1611 |     const csv = lines.join('\n');
1612 |     this.state.lastReportCsv = csv; this.save();
1613 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
1614 |     const fileName = `gst-report-${yearMonth}.csv`;
1615 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: rows.length, recordCount: rows.length });
1616 |   }
1617 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> {
1618 |     if (customerId && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
1619 |     const entries = this.state.khata.filter((k) => !customerId || k.customerId === customerId);
1620 |     const lines = ['Date,Customer,Phone,Type,Reference,Debit,Credit,Running Balance'];
1621 |     const balances = new Map<string, number>();
1622 |     for (const e of entries) {
1623 |       const cust = this.state.customers.find((c) => c.id === e.customerId);
1624 |       const bal = (balances.get(e.customerId) ?? 0) + (e.kind === 'payment' ? -e.amountPaise : e.amountPaise);
1625 |       balances.set(e.customerId, bal);
1626 |       lines.push([e.createdAt, this.csvEsc(cust?.name ?? ''), cust?.phone ?? '', e.kind, this.csvEsc(e.note), e.kind === 'payment' ? '0.00' : this.rupees(e.amountPaise), e.kind === 'payment' ? this.rupees(e.amountPaise) : '0.00', this.rupees(bal)].join(','));
1627 |     }
1628 |     this.state.lastReportCsv = lines.join('\n'); this.save();
1629 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
1630 |     const fileName = customerId ? `khata-statement-${customerId}.csv` : 'khata-statement.csv';
1631 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: entries.length, recordCount: entries.length });
1632 |   }
1633 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
1634 |     if (!clientId || clientId.trim() === '') return err('invalid_amount', 'Google Drive Client ID not configured');
1635 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: clientId };
1636 |     this.save();
1637 |     const s = this.state.storeSettings;
1638 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
1639 |   }
1640 |   async googleDriveCompleteCode(code: string, clientId?: string, _codeVerifier?: string, _redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
1641 |     if (!code || code.trim() === '') return err('invalid_amount', 'Google OAuth code is empty');
1642 |     const cid = clientId && clientId.trim() !== '' ? clientId : (this.state.storeSettings.googleClientId ?? '');
1643 |     if (!cid) return err('invalid_amount', 'Google Drive Client ID not configured');
1644 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: cid };
1645 |     this.save();
1646 |     const s = this.state.storeSettings;
1647 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
1648 |   }
1649 |   async googleDriveDisconnect(): Promise<Result<void>> {
1650 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: null, googleRefreshToken: null, googleClientId: null };
1651 |     this.save(); return ok(undefined as void);
1652 |   }
1653 |   async googleDriveBackupNow(_cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> {
1654 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
1655 |     const blob = this.state.backupBlob ?? JSON.stringify(this.state);
1656 |     const now = new Date().toISOString();
1657 |     const fid = `mock-drive-${Date.now()}`; const fname = `hal-khata-backup-${now.slice(0, 10)}.halkhata.gz`;
1658 |     const info: GoogleDriveBackupInfo = { file_id: fid, fileId: fid, file_name: fname, fileName: fname, size_bytes: blob.length, sizeBytes: blob.length, created_at: now, createdAt: now };
1659 |     this.state.googleBackups = [...(this.state.googleBackups ?? []), info].slice(-5);
1660 |     this.state.storeSettings = { ...this.state.storeSettings, lastDriveBackupAt: now, lastDriveBackupSizeBytes: blob.length };
1661 |     this.save();
1662 |     return ok(clone(info));
1663 |   }
1664 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { return ok(clone(this.state.googleBackups ?? [])); }
1665 |   async googleDriveRestore(fileId: string, _cacheDir?: string): Promise<Result<RestoreResult>> {
1666 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
1667 |     if (!fileId || fileId.trim() === '') return err('invalid_amount', 'Google Drive file id is empty');
1668 |     return ok({ restored: true, invoice_count: this.state.invoices.length, invoiceCount: this.state.invoices.length, product_count: this.state.products.length, productCount: this.state.products.length, settings_restored: true, settingsRestored: true });
1669 |   }
1670 |   async getInsightsSummary(): Promise<Result<InsightsReport>> {
1671 |     const ins = await this.listInsights();
1672 |     const items = ins.ok ? ins.value : [];
1673 |     const expected = this.state.invoices.reduce((s, i) => s + i.subtotalPaise, 0);
1674 |     const collected = this.state.invoices.reduce((s, i) => s + i.totalPaise, 0);
1675 |     const discount = this.state.invoices.reduce((s, i) => s + i.discountPaise, 0);
1676 |     const grossMargin = items.reduce((s, i) => s + i.grossMarginPaise, 0);
1677 |     const discountRateBps = expected > 0 ? Math.round((discount * 10000) / expected) : 0;
1678 |     return ok({ items, expected_revenue_paise: expected, expectedRevenuePaise: expected, collected_revenue_paise: collected, collectedRevenuePaise: collected, total_discount_paise: discount, totalDiscountPaise: discount, discount_rate_bps: discountRateBps, discountRateBps, net_margin_after_discount_paise: grossMargin - discount, netMarginAfterDiscountPaise: grossMargin - discount });
1679 |   }
1680 |   async listSuppliers(): Promise<Result<Supplier[]>> {
1681 |     return ok(clone(this.state.suppliers ?? []));
1682 |   }
1683 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> {
1684 |     if (!input.name || input.name.trim() === '') return err('invalid_amount', 'Supplier name is required');
1685 |     const supplier: Supplier = {
1686 |       id: uid('sup'), name: input.name.trim(), phone: input.phone ?? null, gstin: input.gstin ?? null,
1687 |       creditBalancePaise: 0, updatedAt: new Date().toISOString(), deviceId: 'mock-device',
1688 |     };
1689 |     this.state.suppliers = [...(this.state.suppliers ?? []), supplier];
1690 |     this.save();
1691 |     return ok(clone(supplier));
1692 |   }
1693 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> {
1694 |     if (!(this.state.suppliers ?? []).some((s) => s.id === supplierId)) return err('not_found', 'Supplier not found');
1695 |     return ok(clone((this.state.supplierDues ?? []).filter((d) => d.supplierId === supplierId)));
1696 |   }
1697 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note = ''): Promise<Result<SupplierDuesEntry>> {
1698 |     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amountPaise must be a positive safe integer');
1699 |     const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
1700 |     if (!s) return err('not_found', 'Supplier not found');
1701 |     if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
1702 |     s.creditBalancePaise -= amountPaise;
1703 |     s.updatedAt = new Date().toISOString();
1704 |     const entry: SupplierDuesEntry = {
1705 |       id: uid('sd'), supplierId, amountPaise, kind: 'payment', note: note ?? '', createdAt: s.updatedAt,
1706 |     };
1707 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), entry];
1708 |     this.save();
1709 |     return ok(clone(entry));
1710 |   }
1711 |   private mockCanonicalPayloadHash(obj: unknown): string {
1712 |     const sortKeys = (v: unknown): unknown => {
1713 |       if (Array.isArray(v)) return v.map(sortKeys);
1714 |       if (v && typeof v === 'object') {
1715 |         const out: Record<string, unknown> = {};
1716 |         for (const k of Object.keys(v as Record<string, unknown>).sort()) out[k] = sortKeys((v as Record<string, unknown>)[k]);
1717 |         return out;
1718 |       }
1719 |       return v;
1720 |     };
1721 |     return this.mockHash(JSON.stringify(sortKeys(obj)));
1722 |   }
1723 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> {
1724 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
1725 |     const key = input.idempotencyKey ?? null;
1726 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
1727 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, items: input.items });
1728 |     if (key !== null) {
1729 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'purchase_order' && k.key === key);
1730 |       if (existingKey) {
1731 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
1732 |         const po = (this.state.purchaseOrders ?? []).find((p) => p.id === existingKey.referenceId);
1733 |         if (po) return ok(clone(po));
1734 |       }
1735 |     }
1736 |     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
1737 |     if (!supplier) return err('not_found', 'Supplier not found');
1738 |     let subtotalPaise = 0; let gstPaise = 0;
1739 |     for (const it of input.items) {
1740 |       const prod = this.state.products.find((p) => p.id === it.productId);
1741 |       if (!prod) return err('not_found', 'Product not found');
1742 |       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
1743 |       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
1744 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
1745 |       if (it.batchId && !this.state.batches.some((b) => b.id === it.batchId && b.productId === it.productId)) return err('not_found', 'Batch not found');
1746 |       const lineSub = Math.round(it.qty * it.costPricePaise);
1747 |       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
1748 |       subtotalPaise += lineSub; gstPaise += lineGst;
1749 |     }
1750 |     const pendingBatchCounts = new Map<string, number>();
1751 |     for (const it of input.items) {
1752 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
1753 |       if (!it.batchId) {
1754 |         const cur = pendingBatchCounts.get(prod.id) ?? this.state.batches.filter((x) => x.productId === prod.id).length;
1755 |         if (cur >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
1756 |         pendingBatchCounts.set(prod.id, cur + 1);
1757 |       }
1758 |     }
1759 |     const totalPaise = subtotalPaise + gstPaise;
1760 |     const now = new Date().toISOString();
1761 |     const po: PurchaseOrder = { id: uid('po'), supplierId: supplier.id, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
1762 |     for (const it of input.items) {
1763 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
1764 |       prod.stockQty += it.qty;
1765 |       if (it.batchId) {
1766 |         const b = this.state.batches.find((x) => x.id === it.batchId)!;
1767 |         (b as unknown as { qtyRemaining: number }).qtyRemaining += it.qty;
1768 |       } else {
1769 |         const count = this.state.batches.filter((x) => x.productId === prod.id).length;
1770 |         this.state.batches.push({ id: uid('b'), productId: prod.id, batchCode: generateBatchCode(prod.sku, count + 1), costPricePaise: it.costPricePaise, qtyReceived: it.qty, qtyRemaining: it.qty, expiryDate: null, createdAt: now });
1771 |       }
1772 |     }
1773 |     supplier.creditBalancePaise += totalPaise;
1774 |     supplier.updatedAt = now;
1775 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'charge', note: `PO ${po.id}`, createdAt: now }];
1776 |     this.state.purchaseOrders = [...(this.state.purchaseOrders ?? []), po];
1777 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'purchase_order', key, payloadHash, referenceId: po.id }];
1778 |     this.save();
1779 |     return ok(clone(po));
1780 |   }
1781 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> {
1782 |     return ok(clone(this.state.purchaseOrders ?? []));
1783 |   }
1784 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> {
1785 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
1786 |     const key = input.idempotencyKey ?? null;
1787 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
1788 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, purchaseOrderId: input.purchaseOrderId ?? null, items: input.items });
1789 |     if (key !== null) {
1790 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'debit_note' && k.key === key);
1791 |       if (existingKey) {
1792 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
1793 |         const dn = (this.state.debitNotes ?? []).find((d) => d.id === existingKey.referenceId);
1794 |         if (dn) return ok(clone(dn));
1795 |       }
1796 |     }
1797 |     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
1798 |     if (!supplier) return err('not_found', 'Supplier not found');
1799 |     if (input.purchaseOrderId && !(this.state.purchaseOrders ?? []).some((p) => p.id === input.purchaseOrderId && p.supplierId === input.supplierId)) {
1800 |       return err('not_found', 'Purchase order not found for supplier');
1801 |     }
1802 |     let subtotalPaise = 0; let gstPaise = 0;
1803 |     for (const it of input.items) {
1804 |       const prod = this.state.products.find((p) => p.id === it.productId);
1805 |       if (!prod) return err('not_found', 'Product not found');
1806 |       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
1807 |       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
1808 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
1809 |       const b = this.state.batches.find((x) => x.id === it.batchId && x.productId === it.productId);
1810 |       if (!b) return err('not_found', 'Batch not found');
1811 |       if (it.qty > b.qtyRemaining) return err('insufficient_stock', 'Return qty exceeds batch qtyRemaining');
1812 |       const lineSub = Math.round(it.qty * it.costPricePaise);
1813 |       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
1814 |       subtotalPaise += lineSub; gstPaise += lineGst;
1815 |     }
1816 |     const totalPaise = subtotalPaise + gstPaise;
1817 |     if (totalPaise > supplier.creditBalancePaise) return err('insufficient_dues', 'Debit note exceeds supplier outstanding dues');
1818 |     const now = new Date().toISOString();
1819 |     const dn: DebitNote = { id: uid('dn'), supplierId: supplier.id, purchaseOrderId: input.purchaseOrderId ?? null, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
1820 |     for (const it of input.items) {
1821 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
1822 |       const b = this.state.batches.find((x) => x.id === it.batchId)!;
1823 |       prod.stockQty -= it.qty; (b as unknown as { qtyRemaining: number }).qtyRemaining -= it.qty;
1824 |     }
1825 |     supplier.creditBalancePaise -= totalPaise; supplier.updatedAt = now;
1826 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'payment', note: `DN ${dn.id}`, createdAt: now }];
1827 |     this.state.debitNotes = [...(this.state.debitNotes ?? []), dn];
1828 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'debit_note', key, payloadHash, referenceId: dn.id }];
1829 |     this.save();
1830 |     return ok(clone(dn));
1831 |   }
1832 |   async listDebitNotes(): Promise<Result<DebitNote[]>> {
1833 |     return ok(clone(this.state.debitNotes ?? []));
1834 |   }
1835 | }
```

## apps/pos/tests/b03.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import fc from "fast-check";
   3 | import {
   4 |   MockPosApi, generateSku, generateBatchCode,
   5 |   fyScopeKeyFromUtcMs, formatInvoiceNo,
   6 |   type ImportProduct,
   7 | } from "../src/services/posApi";
   8 | 
   9 | function freshApi() {
  10 |   const map = new Map<string, string>();
  11 |   const fake = {
  12 |     getItem: (k: string) => map.get(k) ?? null,
  13 |     setItem: (k: string, v: string) => { map.set(k, v); },
  14 |     removeItem: (k: string) => { map.delete(k); },
  15 |     clear: () => { map.clear(); },
  16 |   };
  17 |   (globalThis as Record<string, unknown>).localStorage = fake;
  18 |   return { api: new MockPosApi(), storage: fake };
  19 | }
  20 | 
  21 | // ---------- canonical SKU / batch code (spec §3.4) ----------
  22 | 
  23 | test("generateSku canonical table", () => {
  24 |   expect(generateSku("Tata Salt 1kg", 1)).toBe("TS1K-0001");
  25 |   expect(generateSku("Colgate Toothpaste", 2)).toBe("CT-0002");
  26 |   expect(generateSku("Amul Butter 500g", 3)).toBe("AB500G-0003");
  27 |   expect(generateSku("Loose Rice", 5)).toBe("LR-0005");
  28 |   expect(generateSku("Colgate", 4)).toBe("COL-0004");
  29 |   expect(generateSku("Milk", 6)).toBe("MIL-0006");
  30 |   expect(generateSku("123", 7)).toBe("HK-0007");
  31 |   expect(generateBatchCode("TS1K-0001", 1)).toBe("TS1K-0001-B01");
  32 |   expect(generateBatchCode("TS1K-0001", 2)).toBe("TS1K-0001-B02");
  33 | });
  34 | 
  35 | test("generateSku/generateBatchCode property: formats hold for arbitrary seqs", () => {
  36 |   fc.assert(fc.property(
  37 |     fc.integer({ min: 1, max: 9999 }),
  38 |     fc.integer({ min: 1, max: 99 }),
  39 |     (seq, batchNum) => {
  40 |       expect(generateSku("Tata Salt 1kg", seq)).toMatch(/^TS1K-\d{4}$/);
  41 |       expect(generateBatchCode(generateSku("Tata Salt 1kg", seq), batchNum))
  42 |         .toMatch(/^TS1K-\d{4}-B\d{2}$/);
  43 |       expect(generateSku("123", seq)).toMatch(/^HK-\d{4}$/);
  44 |     },
  45 |   ), { numRuns: 200 });
  46 | });
  47 | 
  48 | test("MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU", async () => {
  49 |   const { api } = freshApi();
  50 |   const created = await api.addProduct({
  51 |     name: "Tata Salt 1kg", sku: "", unit: "pcs", unitPricePaise: 2800, mrpPaise: 3000,
  52 |     gstRateBps: 0, stockQty: 10, lowThreshold: 1, costPaise: 2400, imagePath: null, barcode: null,
  53 |   });
  54 |   expect(created.ok).toBe(true);
  55 |   if (!created.ok) return;
  56 |   // 25 seeded products -> seq 0026.
  57 |   expect(created.value.sku).toBe("TS1K-0026");
  58 |   const batches = await api.listProductBatches(created.value.id);
  59 |   expect(batches.ok).toBe(true);
  60 |   if (batches.ok) {
  61 |     expect(batches.value).toHaveLength(1);
  62 |     expect(batches.value[0].batchCode).toBe("TS1K-0026-B01");
  63 |     expect(batches.value[0].qtyRemaining).toBe(10);
  64 |   }
  65 |   const renamed = await api.updateProduct(created.value.id, { name: "Renamed Salt", sku: "HACK-9999" });
  66 |   expect(renamed.ok).toBe(true);
  67 |   if (renamed.ok) {
  68 |     expect(renamed.value.name).toBe("Renamed Salt");
  69 |     expect(renamed.value.sku).toBe("TS1K-0026");
  70 |   }
  71 | });
  72 | 
  73 | test("MockPosApi: factory barcode FIFO deduction across batches", async () => {
  74 |   const { api } = freshApi();
  75 |   const products = await api.listProducts();
  76 |   expect(products.ok).toBe(true);
  77 |   if (!products.ok) return;
  78 |   const tata = products.value.find((p) => p.barcode === "890100100001")!;
  79 |   expect(tata).toBeTruthy();
  80 |   // B01 seeded with 120; restock creates B02 with 10.
  81 |   expect((await api.stockIn(tata.id, 10)).ok).toBe(true);
  82 |   let batches = await api.listProductBatches(tata.id);
  83 |   expect(batches.ok).toBe(true);
  84 |   if (!batches.ok) return;
  85 |   expect(batches.value.map((b) => b.batchCode)).toEqual([`${tata.sku}-B01`, `${tata.sku}-B02`]);
  86 |   // Resolve factory barcode -> product (FIFO path), batch code -> batch.
  87 |   const byBarcode = await api.resolveScanCode("890100100001");
  88 |   expect(byBarcode.ok).toBe(true);
  89 |   if (byBarcode.ok) {
  90 |     expect(byBarcode.value.type).toBe("product");
  91 |     expect(byBarcode.value.productId).toBe(tata.id);
  92 |     expect(byBarcode.value.batchId).toBeNull();
  93 |   }
  94 |   const byBatch = await api.resolveScanCode(`${tata.sku}-B02`);
  95 |   expect(byBatch.ok).toBe(true);
  96 |   if (byBatch.ok) {
  97 |     expect(byBatch.value.type).toBe("batch");
  98 |     expect(byBatch.value.batchCode).toBe(`${tata.sku}-B02`);
  99 |     expect(byBatch.value.batchId).not.toBeNull();
 100 |   }
 101 |   const missing = await api.resolveScanCode("NOPE-404");
 102 |   expect(missing.ok).toBe(true);
 103 |   if (missing.ok) expect(missing.value).toEqual({ type: "not_found", code: "NOPE-404" });
 104 | 
 105 |   // Sell 125: drains B01 (120) then 5 from B02 (FEFO/FIFO).
 106 |   expect((await api.addToCart(tata.id, 125)).ok).toBe(true);
 107 |   const inv = await api.checkout({ paymentMode: "cash" });
 108 |   expect(inv.ok).toBe(true);
 109 |   if (!inv.ok) return;
 110 |   expect(inv.value.invoiceNo).toBe(formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1));
 111 |   const codeOf = new Map(batches.value.map((b) => [b.id, b.batchCode]));
 112 |   expect(inv.value.items.map((i) => [i.qty, i.batchId ? codeOf.get(i.batchId) : null])).toEqual([
 113 |     [120, `${tata.sku}-B01`],
 114 |     [5, `${tata.sku}-B02`],
 115 |   ]);
 116 |   batches = await api.listProductBatches(tata.id);
 117 |   expect(batches.ok).toBe(true);
 118 |   if (batches.ok) {
 119 |     expect(batches.value.map((b) => b.qtyRemaining)).toEqual([0, 5]);
 120 |   }
 121 | });
 122 | 
 123 | test("MockPosApi: bulk import row errors, settings bounds, image bounds", async () => {
 124 |   const { api } = freshApi();
 125 |   const valid: ImportProduct = {
 126 |     name: "Imported Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
 127 |     unit: "pcs", gstRatePercent: 5, barcode: "IMP-001",
 128 |   };
 129 |   const dup: ImportProduct = { ...valid, name: "Dup Tea" };
 130 |   const badGst: ImportProduct = { ...valid, name: "Bad GST", barcode: "IMP-002", gstRatePercent: 7 as never };
 131 |   const res = await api.bulkImportProducts([valid, dup, badGst]);
 132 |   expect(res.ok).toBe(true);
 133 |   if (res.ok) {
 134 |     // b-03.1: duplicate barcodes are allowed; only the bad-GST row errors.
 135 |     expect(res.value.imported).toBe(2);
 136 |     expect(res.value.errors.map((e) => e.index)).toEqual([2]);
 137 |   }
 138 |   const products = await api.listProducts();
 139 |   expect(products.ok).toBe(true);
 140 |   if (products.ok) {
 141 |     const tea = products.value.find((p) => p.barcode === "IMP-001")!;
 142 |     expect(tea).toBeTruthy();
 143 |     expect(tea.unitPricePaise).toBe(2850);
 144 |     expect(tea.costPaise).toBe(2400);
 145 |     expect(tea.gstRateBps).toBe(500);
 146 |     const batches = await api.listProductBatches(tea.id);
 147 |     expect(batches.ok && batches.value[0].batchCode.endsWith("-B01")).toBe(true);
 148 |   }
 149 | 
 150 |   const settings = await api.getStoreSettings();
 151 |   expect(settings.ok).toBe(true);
 152 |   if (settings.ok) expect(settings.value.shopName).toBe("Hal-Khata");
 153 |   const emptyName = await api.updateStoreSettings({ shopName: "" });
 154 |   expect(emptyName.ok).toBe(false);
 155 |   if (!emptyName.ok) expect(emptyName.error.code).toBe("invalid_amount");
 156 |   const updated = await api.updateStoreSettings({ shopName: "My Kirana", upiId: "shop@okicici" });
 157 |   expect(updated.ok).toBe(true);
 158 |   if (updated.ok) {
 159 |     expect(updated.value.shopName).toBe("My Kirana");
 160 |     expect(updated.value.upiId).toBe("shop@okicici");
 161 |   }
 162 | 
 163 |   const badImage = await api.saveProductImage("p-2", "not-base64!!");
 164 |   expect(badImage.ok).toBe(false);
 165 |   if (!badImage.ok) expect(badImage.error.code).toBe("invalid_amount");
 166 |   const huge = await api.saveProductImage("p-2", "A".repeat(6990508));
 167 |   expect(huge.ok).toBe(false);
 168 |   if (!huge.ok) expect(huge.error.code).toBe("invalid_amount");
 169 |   const missingProduct = await api.saveProductImage("missing-id", "aGVsbG8=");
 170 |   expect(missingProduct.ok).toBe(false);
 171 |   if (!missingProduct.ok) expect(missingProduct.error.code).toBe("not_found");
 172 | });
 173 | 
 174 | test("bounds overflow: 101st batch and 1001 import rows return typed errors", async () => {
 175 |   const { api } = freshApi();
 176 |   const created = await api.addProduct({
 177 |     name: "Bounded Widget", sku: "BND-1", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
 178 |     gstRateBps: 0, stockQty: 0, lowThreshold: 0, costPaise: 50, imagePath: null, barcode: null,
 179 |   });
 180 |   expect(created.ok).toBe(true);
 181 |   if (!created.ok) return;
 182 |   const id = created.value.id;
 183 |   // stock_in increments batch numbering: -B01, -B02, -B03, ...
 184 |   for (let i = 0; i < 3; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
 185 |   let batches = await api.listProductBatches(id);
 186 |   expect(batches.ok).toBe(true);
 187 |   if (batches.ok) expect(batches.value.map((b) => b.batchCode)).toEqual(["BND-1-B01", "BND-1-B02", "BND-1-B03"]);
 188 |   // Fill to MAX_BATCHES_PER_PRODUCT (100), then the 101st must fail typed.
 189 |   for (let i = 3; i < 100; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
 190 |   batches = await api.listProductBatches(id);
 191 |   expect(batches.ok).toBe(true);
 192 |   if (batches.ok) {
 193 |     expect(batches.value).toHaveLength(100);
 194 |     expect(batches.value.some((b) => b.batchCode === "BND-1-B100")).toBe(true);
 195 |   }
 196 |   const over = await api.stockIn(id, 1);
 197 |   expect(over.ok).toBe(false);
 198 |   if (!over.ok) {
 199 |     expect(over.error.code).toBe("invalid_amount");
 200 |     expect(over.error.message).toMatch(/Maximum batches per product/);
 201 |   }
 202 |   // 1001 import rows -> max_products before any row is imported.
 203 |   const many: ImportProduct[] = Array.from({ length: 1001 }, (_, i) => ({
 204 |     name: `Row ${i}`, sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1,
 205 |     unit: "pcs", gstRatePercent: 0, barcode: null,
 206 |   }));
 207 |   const imp = await api.bulkImportProducts(many);
 208 |   expect(imp.ok).toBe(false);
 209 |   if (!imp.ok) expect(imp.error.code).toBe("max_products");
 210 | });
 211 | 
 212 | // ---------- UI flows ----------
 213 | 
 214 | async function resetPage(page: Page) {
 215 |   await page.goto("/");
 216 |   await page.evaluate(() => localStorage.clear());
 217 |   await page.reload();
 218 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 219 | }
 220 | 
 221 | test.beforeEach(async ({ page }) => {
 222 |   await resetPage(page);
 223 | });
 224 | 
 225 | async function addProduct(page: Page, search: string, name: string) {
 226 |   await page.getByLabel(/Search products/).fill(search);
 227 |   await page.getByRole("button", { name: `Add ${name}` }).click();
 228 | }
 229 | 
 230 | test("store settings sheet: live UPI badge, save updates top bar", async ({ page }) => {
 231 |   await page.getByRole("button", { name: "Account" }).click();
 232 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 233 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 234 |   await expect(page.getByRole("heading", { name: "Store Settings" })).toBeVisible();
 235 |   await expect(page.getByText("UPI QR needs setup")).toBeVisible();
 236 |   await page.getByLabel(/Shop name/).fill("My Kirana");
 237 |   await page.getByLabel(/UPI ID/).fill("shop@okicici");
 238 |   // Live preview badge flips before saving.
 239 |   await expect(page.getByText("Dynamic UPI QR active")).toBeVisible();
 240 |   await page.getByRole("button", { name: "Save settings" }).click();
 241 |   await expect(page.getByText("My Kirana").first()).toBeVisible();
 242 | });
 243 | 
 244 | test("UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup", async ({ page }) => {
 245 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 246 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 247 |   await page.getByRole("button", { name: "UPI", exact: true }).click();
 248 |   await expect(page.getByText(/Add your UPI ID in Store Settings/)).toBeVisible();
 249 |   await page.keyboard.press("Escape");
 250 | 
 251 |   // Configure UPI ID via Store Settings.
 252 |   await page.getByRole("button", { name: "Account" }).click();
 253 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 254 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 255 |   await page.getByLabel(/UPI ID/).fill("shop@okicici");
 256 |   await page.getByRole("button", { name: "Save settings" }).click();
 257 | 
 258 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 259 |   await page.getByRole("button", { name: "UPI", exact: true }).click();
 260 |   await expect(page.locator('[alt="UPI QR code"]')).toBeVisible();
 261 |   await expect(page.getByText(/upi:\/\/pay\?pa=shop%40okicici/)).toBeVisible();
 262 |   await expect(page.getByText(/am=28\.00/)).toBeVisible();
 263 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 264 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 265 |   await expect(page.getByText(new RegExp(`Invoice ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`))).toBeVisible();
 266 | });
 267 | 
 268 | test("WhatsApp PNG receipt: download + wa.me popup, New Bill resets", async ({ page }) => {
 269 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 270 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 271 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 272 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 273 | 
 274 |   const downloadPromise = page.waitForEvent("download");
 275 |   const popupPromise = page.waitForEvent("popup");
 276 |   await page.getByRole("button", { name: "Share on WhatsApp" }).click();
 277 |   const download = await downloadPromise;
 278 |   expect(download.suggestedFilename()).toBe(`receipt-${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1).replace(/\//g, "_")}.png`);
 279 |   const popup = await popupPromise;
 280 |   // wa.me redirects to api.whatsapp.com/send in the popup.
 281 |   expect(popup.url()).toMatch(/wa\.me|whatsapp\.com/);
 282 |   expect(decodeURIComponent(popup.url()).replace(/\+/g, " ")).toContain("Tata Salt 1kg");
 283 |   await expect(page.locator('[alt="Receipt PNG"]')).toBeVisible();
 284 | 
 285 |   await page.getByRole("button", { name: "New Bill" }).click();
 286 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toHaveCount(0);
 287 | });
 288 | 
 289 | test("batch QR scan via bill search adds the batch product", async ({ page }) => {
 290 |   await page.getByLabel(/Search products/).fill("SKU-002-B01");
 291 |   await page.getByRole("button", { name: "Scan barcode" }).click();
 292 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
 293 | });
 294 | 
 295 | test("stock: product photo upload via canvas, details shows batches + QR label", async ({ page }) => {
 296 |   await page.goto("/inventory");
 297 |   await page.getByRole("button", { name: "Add product" }).click();
 298 |   const png = Buffer.from(
 299 |     "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=",
 300 |     "base64",
 301 |   );
 302 |   await page.locator('input[type="file"]').first().setInputFiles({
 303 |     name: "photo.png", mimeType: "image/png", buffer: png,
 304 |   });
 305 |   await expect(page.locator('[alt="Product photo preview"]')).toBeVisible();
 306 |   await page.getByLabel(/Product name/).fill("Photo Widget");
 307 |   await page.getByLabel(/Selling price/).fill("10");
 308 |   await page.getByLabel(/MRP/).fill("12");
 309 |   await page.getByLabel(/Cost/).fill("6");
 310 |   await page.getByLabel(/Stock qty/).fill("5");
 311 |   await page.getByLabel(/Low threshold/).fill("1");
 312 |   await page.getByRole("button", { name: "Save product" }).click();
 313 |   await expect(page.getByText(/Photo Widget/).first()).toBeVisible();
 314 | 
 315 |   await page.getByRole("button", { name: "Details Photo Widget" }).click();
 316 |   await expect(page.locator('[alt="Photo Widget photo"]')).toBeVisible();
 317 |   await expect(page.getByText(/PW-0026-B01|0026-B01/).first()).toBeVisible();
 318 |   await page.getByRole("button", { name: /^QR Label/ }).click();
 319 |   await expect(page.locator('[alt^="QR code for"]')).toBeVisible();
 320 |   await page.getByRole("button", { name: /Batch QR/ }).first().click();
 321 |   await expect(page.getByText(/-B01$/).first()).toBeVisible();
 322 | });
 323 | 
 324 | test("stock: bulk JSON import with live validation and atomic row errors", async ({ page }) => {
 325 |   await page.goto("/inventory");
 326 |   await page.getByRole("button", { name: "Import JSON" }).click();
 327 |   await expect(page.getByRole("heading", { name: "Import JSON" })).toBeVisible();
 328 |   await page.getByRole("button", { name: "Copy AI Prompt" }).click();
 329 |   const payload = JSON.stringify([
 330 |     {
 331 |       name: "Imported Atta 5kg", sellingPriceRupees: 240, costPriceRupees: 200,
 332 |       stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "IMP-UI-001",
 333 |     },
 334 |     {
 335 |       name: "", sellingPriceRupees: -5, costPriceRupees: 10,
 336 |       stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null,
 337 |     },
 338 |   ]);
 339 |   await page.getByLabel(/Products JSON/).fill(payload);
 340 |   await expect(page.getByText("Valid").first()).toBeVisible();
 341 |   await expect(page.getByText(/name is required/)).toBeVisible();
 342 |   await page.getByRole("button", { name: "Import 1 Valid Items" }).click();
 343 |   await expect(page.getByText(/Imported 1 Valid Items, 1 row errors/).first()).toBeVisible();
 344 |   await page.keyboard.press("Escape");
 345 |   await page.getByLabel(/Search inventory/).fill("Imported Atta");
 346 |   await expect(page.getByText(/Imported Atta 5kg/).first()).toBeVisible();
 347 | });
```

## apps/pos/tests/b031.spec.ts
````
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import { MockPosApi } from "../src/services/posApi";
   3 | import { parseImportInput } from "../src/utils/importParser";
   4 | 
   5 | function freshApi() {
   6 |   const map = new Map<string, string>();
   7 |   const fake = {
   8 |     getItem: (k: string) => map.get(k) ?? null,
   9 |     setItem: (k: string, v: string) => { map.set(k, v); },
  10 |     removeItem: (k: string) => { map.delete(k); },
  11 |     clear: () => { map.clear(); },
  12 |   };
  13 |   (globalThis as Record<string, unknown>).localStorage = fake;
  14 |   return new MockPosApi();
  15 | }
  16 | 
  17 | // ---------- import parser (unit) ----------
  18 | 
  19 | test("parseImportInput: fences, prose, trailing commas, string numbers", () => {
  20 |   const fenced = "Here is your stock:\n```json\n[{\"name\":\"Tata Salt 1kg\",\"sellingPriceRupees\":\"28.50\",\"costPriceRupees\":24,\"stockQty\":\"10\",\"unit\":\"pcs\",\"gstRatePercent\":0,\"barcode\":\"\"},]\n```";
  21 |   const res = parseImportInput(fenced);
  22 |   expect(res.ok).toBe(true);
  23 |   if (!res.ok) return;
  24 |   expect(res.preview.validCount).toBe(1);
  25 |   expect(res.preview.errorCount).toBe(0);
  26 |   expect(res.preview.rows[0].product?.sellingPriceRupees).toBe(28.5);
  27 |   expect(res.preview.rows[0].product?.barcode).toBeNull();
  28 | });
  29 | 
  30 | test("parseImportInput: empty price is NaN-invalid (CSV Milk,,10,5 and JSON price \"\")", () => {
  31 |   const csv = parseImportInput("name,price,stock,gst\nMilk,,10,5");
  32 |   expect(csv.ok).toBe(true);
  33 |   if (csv.ok) {
  34 |     expect(csv.preview.validCount).toBe(0);
  35 |     expect(csv.preview.rows[0].error).toMatch(/sellingPriceRupees/);
  36 |   }
  37 |   const json = parseImportInput('[{"name":"Milk","sellingPriceRupees":"","costPriceRupees":10,"stockQty":5,"unit":"pcs","gstRatePercent":5,"barcode":null}]');
  38 |   expect(json.ok).toBe(true);
  39 |   if (json.ok) {
  40 |     expect(json.preview.validCount).toBe(0);
  41 |     expect(json.preview.rows[0].error).toMatch(/sellingPriceRupees/);
  42 |   }
  43 | });
  44 | 
  45 | test("parseImportInput: >1000 rows and >500k chars rejected as invalid_amount", () => {
  46 |   const many = JSON.stringify(Array.from({ length: 1001 }, (_, i) => ({
  47 |     name: `Row ${i}`, sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1,
  48 |     unit: "pcs", gstRatePercent: 0, barcode: null,
  49 |   })));
  50 |   const res = parseImportInput(many);
  51 |   expect(res.ok).toBe(false);
  52 |   if (!res.ok) {
  53 |     expect(res.code).toBe("invalid_amount");
  54 |     expect(res.message).toMatch(/1000 rows limit/);
  55 |   }
  56 |   const huge = parseImportInput("x".repeat(500_001));
  57 |   expect(huge.ok).toBe(false);
  58 |   if (!huge.ok) expect(huge.message).toMatch(/1000 rows limit/);
  59 | });
  60 | 
  61 | test("parseImportInput: CSV fallback + empty/unparseable are invalid_amount", () => {
  62 |   const csv = parseImportInput("name,price,stock,gst\nRice 5kg,649,25,0\nBad,10,1,7");
  63 |   expect(csv.ok).toBe(true);
  64 |   if (csv.ok) {
  65 |     expect(csv.preview.validCount).toBe(1);
  66 |     expect(csv.preview.errorCount).toBe(1);
  67 |     expect(csv.preview.rows[1].error).toMatch(/gstRatePercent/);
  68 |   }
  69 |   const empty = parseImportInput("   ");
  70 |   expect(empty.ok).toBe(false);
  71 |   if (!empty.ok) expect(empty.code).toBe("invalid_amount");
  72 |   const junk = parseImportInput("not json at all");
  73 |   expect(junk.ok).toBe(false);
  74 |   if (!junk.ok) expect(junk.code).toBe("invalid_amount");
  75 | });
  76 | 
  77 | test("MockPosApi: barcode normalization + duplicate barcodes + roundOff bound", async () => {
  78 |   const api = freshApi();
  79 |   const created = await api.addProduct({
  80 |     name: "Barcode Item", sku: "BC-1", unit: "pcs", unitPricePaise: 1000, mrpPaise: 1000,
  81 |     gstRateBps: 0, stockQty: 10, lowThreshold: 0, costPaise: 500, imagePath: null,
  82 |     barcode: "  " as unknown as string,
  83 |   });
  84 |   expect(created.ok).toBe(true);
  85 |   if (created.ok) expect(created.value.barcode).toBeNull();
  86 | 
  87 |   const imp = await api.bulkImportProducts([
  88 |     { name: "Dup A", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: "DUP-X" },
  89 |     { name: "Dup B", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: "DUP-X" },
  90 |     { name: "Empty BC", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: "" as unknown as null },
  91 |   ]);
  92 |   expect(imp.ok).toBe(true);
  93 |   if (imp.ok) {
  94 |     expect(imp.value.imported).toBe(3);
  95 |     expect(imp.value.errors).toHaveLength(0);
  96 |   }
  97 | 
  98 |   expect((await api.addToCart(created.ok ? created.value.id : "", 1)).ok).toBe(true);
  99 |   const bad = await api.checkout({ paymentMode: "cash", roundOffPaise: 100 });
 100 |   expect(bad.ok).toBe(false);
 101 |   if (!bad.ok) expect(bad.error.code).toBe("invalid_amount");
 102 |   const good = await api.checkout({ paymentMode: "cash", roundOffPaise: 50 });
 103 |   expect(good.ok).toBe(true);
 104 |   if (good.ok) expect(good.value.totalPaise).toBe(1050);
 105 | });
 106 | 
 107 | // ---------- UI flows ----------
 108 | 
 109 | async function resetPage(page: Page) {
 110 |   await page.goto("/");
 111 |   await page.evaluate(() => localStorage.clear());
 112 |   await page.reload();
 113 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 114 | }
 115 | 
 116 | test.beforeEach(async ({ page }) => {
 117 |   await resetPage(page);
 118 | });
 119 | 
 120 | test("autocomplete: no Results heading, max 4 rows, footer, Escape dismisses", async ({ page }) => {
 121 |   await page.getByLabel(/Search products/).fill("a");
 122 |   await expect(page.getByRole("heading", { name: "Results" })).toHaveCount(0);
 123 |   const rows = page.getByTestId("autocomplete-row");
 124 |   await expect(rows.first()).toBeVisible();
 125 |   expect(await rows.count()).toBeLessThanOrEqual(4);
 126 |   await expect(page.getByText(/Showing top \d+ of \d+ — type to narrow/)).toBeVisible();
 127 |   await page.keyboard.press("Escape");
 128 |   await expect(rows.first()).toBeHidden();
 129 | });
 130 | 
 131 | test("autocomplete add is 1-tap and clears search for the next item", async ({ page }) => {
 132 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 133 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 134 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
 135 |   await expect(page.getByLabel(/Search products/)).toHaveValue("");
 136 | });
 137 | 
 138 | test("roundOff: paise input 50 accepted signed, 100/0.5 rejected", async ({ page }) => {
 139 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 140 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 141 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 142 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
 143 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toBeVisible();
 144 |   await page.getByLabel(/Round-off \(paise\)/).fill("100");
 145 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 146 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
 147 |   await page.getByLabel(/Round-off \(paise\)/).fill("0.5");
 148 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 149 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
 150 |   await page.getByLabel(/Round-off \(paise\)/).fill("50");
 151 |   await expect(page.getByText(/Round-off ₹0\.50/)).toBeVisible();
 152 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 153 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 154 |   await expect(page.getByText(/Round-off\s+₹0\.50/).first()).toBeVisible();
 155 |   await expect(page.getByText(/Total\s+₹28\.50/).first()).toBeVisible();
 156 | });
 157 | 
 158 | test("negative round-off -50 paise shows signed Round-off -₹0.50 in sheet and receipt", async ({ page }) => {
 159 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 160 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 161 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 162 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
 163 |   await page.getByLabel(/Round-off \(paise\)/).fill("-50");
 164 |   await expect(page.getByText(/Round-off -₹0\.50/)).toBeVisible();
 165 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 166 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 167 |   await expect(page.getByText(/Round-off\s+-₹0\.50/).first()).toBeVisible();
 168 |   await expect(page.getByText(/Total\s+₹27\.50/).first()).toBeVisible();
 169 | });
 170 | 
 171 | test("backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0)", () => {
 172 |   // Client preview: rows 0,1 invalid; row 2 valid. validEntries = [row 2].
 173 |   const parsed = parseImportInput(JSON.stringify([
 174 |     { name: "", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null },
 175 |     { name: "Bad GST", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 7, barcode: null },
 176 |     { name: "Good Row", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null },
 177 |   ]));
 178 |   expect(parsed.ok).toBe(true);
 179 |   if (!parsed.ok) return;
 180 |   const importPreview = parsed.preview;
 181 |   const validEntries = importPreview.rows.filter((r) => r.valid && r.product);
 182 |   expect(validEntries).toHaveLength(1);
 183 |   expect(validEntries[0].index).toBe(2);
 184 | 
 185 |   // Simulate a backend rejection of the first (only) submitted valid row:
 186 |   // backend error index 0 is validEntries-relative and must map back to
 187 |   // original preview row 2 via validEntries[e.index]?.index.
 188 |   const backendErrors = [{ index: 0, valid: false, product: null, error: "duplicate sku" }];
 189 |   const mappedRowIndex = validEntries[backendErrors[0].index]?.index;
 190 |   expect(mappedRowIndex).toBe(2);
 191 | 
 192 |   // Total error count adds backend errors instead of hiding them behind a
 193 |   // preview errorCount of 0: (preview.errorCount ?? 0) + errors.length.
 194 |   expect((importPreview.errorCount ?? 0) + backendErrors.length).toBe(3);
 195 |   const zeroPreview = { errorCount: 0 } as { errorCount?: number };
 196 |   expect((zeroPreview.errorCount ?? 0) + backendErrors.length).toBe(1);
 197 |   expect((undefined ?? 0) + backendErrors.length).toBe(1);
 198 | });
 199 | 
 200 | test("checkout success auto-scrolls and focuses receipt heading", async ({ page }) => {
 201 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 202 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 203 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 204 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 205 |   await expect(page.locator("#receipt-heading")).toBeVisible();
 206 |   expect(await page.locator("#receipt-heading").getAttribute("tabindex")).toBe("-1");
 207 |   await expect(page.locator("#receipt-heading")).toBeFocused();
 208 | });
 209 | 
 210 | test("import result resets when import text is edited after a successful import", async ({ page }) => {
 211 |   await page.goto("/inventory");
 212 |   await page.getByRole("button", { name: "Import JSON" }).click();
 213 |   const payload = JSON.stringify([{
 214 |     name: "Reset Check Atta", sellingPriceRupees: 100, costPriceRupees: 80,
 215 |     stockQty: 5, unit: "pcs", gstRatePercent: 0, barcode: "RESET-001",
 216 |   }]);
 217 |   await page.getByLabel(/Products JSON/).fill(payload);
 218 |   await page.getByRole("button", { name: "Import 1 Valid Items" }).click();
 219 |   await expect(page.getByText(/Imported 1 Valid Items, 0 row errors/).first()).toBeVisible();
 220 |   // Editing the input clears the stale importResult banner.
 221 |   await page.getByLabel(/Products JSON/).fill(payload.replace("Reset Check Atta", "Reset Check Atta 2"));
 222 |   await expect(page.getByText(/Imported 1 Valid Items, 0 row errors/)).toHaveCount(0);
 223 | });
 224 | 
 225 | test("Cancel buttons on Add Product and Bulk Import sheets", async ({ page }) => {
 226 |   await page.goto("/inventory");
 227 |   await page.getByRole("button", { name: "Add product" }).click();
 228 |   await expect(page.getByRole("button", { name: "Cancel", exact: true })).toBeVisible();
 229 |   await page.getByRole("button", { name: "Cancel", exact: true }).click();
 230 |   await expect(page.getByRole("button", { name: "Save product" })).toBeHidden();
 231 | 
 232 |   await page.getByRole("button", { name: "Import JSON" }).click();
 233 |   await expect(page.getByRole("button", { name: "Cancel", exact: true })).toBeVisible();
 234 |   await page.getByRole("button", { name: "Cancel", exact: true }).click();
 235 |   await expect(page.getByRole("button", { name: /^Import \d+ Valid Items/ })).toBeHidden();
 236 | });
 237 | 
 238 | test("bottom nav: 4 tabs equal flex widths, labels never truncated", async ({ page }) => {
 239 |   const labels = ["Bill", "History", "Stock", "Khata"];
 240 |   const boxes = [];
 241 |   for (const label of labels) {
 242 |     const btn = page.getByRole("button", { name: label, exact: true });
 243 |     await expect(btn).toBeVisible();
 244 |     const box = await btn.boundingBox();
 245 |     expect(box, `${label} box`).not.toBeNull();
 246 |     boxes.push(box!);
 247 |     expect(box!.height).toBeGreaterThanOrEqual(44);
 248 |   }
 249 |   const widths = boxes.map((b) => b.width);
 250 |   expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(2);
 251 | 
 252 |   // Still equal (and untruncated) at 360px wide.
 253 |   await page.setViewportSize({ width: 360, height: 740 });
 254 |   const widths360 = [];
 255 |   for (const label of labels) {
 256 |     const box = await page.getByRole("button", { name: label, exact: true }).boundingBox();
 257 |     expect(box, `${label} box @360`).not.toBeNull();
 258 |     widths360.push(box!.width);
 259 |   }
 260 |   expect(Math.max(...widths360) - Math.min(...widths360)).toBeLessThanOrEqual(2);
 261 | });
````

## apps/pos/tests/b04.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import { MockPosApi } from "../src/services/posApi";
   3 | 
   4 | function freshApi() {
   5 |   const map = new Map<string, string>();
   6 |   const fake = {
   7 |     getItem: (k: string) => map.get(k) ?? null,
   8 |     setItem: (k: string, v: string) => { map.set(k, v); },
   9 |     removeItem: (k: string) => { map.delete(k); },
  10 |     clear: () => { map.clear(); },
  11 |   };
  12 |   (globalThis as Record<string, unknown>).localStorage = fake;
  13 |   return new MockPosApi();
  14 | }
  15 | 
  16 | test("b04 Mock: hardware defaults, validation, printer_not_configured, mock printers", async () => {
  17 |   const api = freshApi();
  18 |   const settings = await api.getStoreSettings();
  19 |   expect(settings.ok).toBe(true);
  20 |   if (settings.ok) {
  21 |     expect(settings.value.hardware).toEqual({
  22 |       printerType: "none", printerName: "", printerAddress: "", paperWidth: 58, autoPrint: false,
  23 |     });
  24 |   }
  25 |   const noPrinter = await api.printTestReceipt();
  26 |   expect(noPrinter.ok).toBe(false);
  27 |   if (!noPrinter.ok) expect(noPrinter.error.code).toBe("printer_not_configured");
  28 | 
  29 |   const badWidth = await api.updateStoreSettings({ hardware: { paperWidth: 99 as never } });
  30 |   expect(badWidth.ok).toBe(false);
  31 |   if (!badWidth.ok) expect(badWidth.error.code).toBe("invalid_amount");
  32 |   const badType = await api.updateStoreSettings({ hardware: { printerType: "wifi" as never } });
  33 |   expect(badType.ok).toBe(false);
  34 |   if (!badType.ok) expect(badType.error.code).toBe("invalid_amount");
  35 | 
  36 |   const printers = await api.listPrinters();
  37 |   expect(printers.ok).toBe(true);
  38 |   if (printers.ok) {
  39 |     expect(printers.value.length).toBe(2);
  40 |     expect(printers.value[0].type).toBe("bluetooth");
  41 |     expect(printers.value[1].paperWidth).toBe(80);
  42 |   }
  43 |   const saved = await api.updateStoreSettings({
  44 |     hardware: { printerType: "bluetooth", printerName: "RPP02N (Mock)", printerAddress: "00:11:22:33:44:55", paperWidth: 58, autoPrint: true },
  45 |   });
  46 |   expect(saved.ok).toBe(true);
  47 |   if (saved.ok) expect(saved.value.hardware.autoPrint).toBe(true);
  48 |   const testPrint = await api.printTestReceipt();
  49 |   expect(testPrint.ok).toBe(true);
  50 |   if (testPrint.ok) expect(testPrint.value.success).toBe(true);
  51 | });
  52 | 
  53 | test("b04 Mock: resolveScanCode duplicate barcode -> variant with unit; empty -> not_found error", async () => {
  54 |   const api = freshApi();
  55 |   const base = {
  56 |     sku: "", unit: "pcs" as const, unitPricePaise: 1000, mrpPaise: 1000, gstRateBps: 0 as const,
  57 |     stockQty: 5, lowThreshold: 1, costPaise: 500, imagePath: null, barcode: "DUP-B04-1",
  58 |   };
  59 |   const a = await api.addProduct({ ...base, name: "Dup Cola 250ml" });
  60 |   const b = await api.addProduct({ ...base, name: "Dup Cola 750ml", unitPricePaise: 2500, mrpPaise: 2500 });
  61 |   expect(a.ok && b.ok).toBe(true);
  62 |   const res = await api.resolveScanCode("DUP-B04-1");
  63 |   expect(res.ok).toBe(true);
  64 |   if (res.ok && res.value.type === "variant") {
  65 |     expect(res.value.products).toHaveLength(2);
  66 |     expect(res.value.products[0].unit).toBe("pcs");
  67 |     expect(res.value.products[0].productName).toBe("Dup Cola 250ml");
  68 |     expect(res.value.products[1].unitPricePaise).toBe(2500);
  69 |   } else {
  70 |     throw new Error(`expected variant, got ${JSON.stringify(res)}`);
  71 |   }
  72 |   const missing = await api.resolveScanCode("NOPE-B04");
  73 |   expect(missing.ok && missing.value).toEqual({ type: "not_found", code: "NOPE-B04" });
  74 |   const empty = await api.resolveScanCode("   ");
  75 |   expect(empty.ok).toBe(false);
  76 |   if (!empty.ok) expect(empty.error.code).toBe("not_found");
  77 | });
  78 | 
  79 | async function resetPage(page: Page) {
  80 |   await page.goto("/");
  81 |   await page.evaluate(() => localStorage.clear());
  82 |   await page.reload();
  83 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  84 | }
  85 | test.beforeEach(async ({ page }) => { await resetPage(page); });
  86 | 
  87 | test("settings: Counter Hardware card, printer list, Save & Test Print, auto-print toggle", async ({ page }) => {
  88 |   await page.getByRole("button", { name: "Account" }).click();
  89 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
  90 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
  91 |   await expect(page.getByRole("heading", { name: "Counter Hardware" })).toBeVisible();
  92 |   await page.getByRole("button", { name: "Scan / Refresh Printers" }).click();
  93 |   await expect(page.getByText(/RPP02N \(Mock\)/).first()).toBeVisible();
  94 |   await page.getByRole("button", { name: /Select USB Printer \(Mock\)/ }).click();
  95 |   await page.getByRole("button", { name: "Auto-Print OFF" }).click();
  96 |   await expect(page.getByRole("button", { name: "Auto-Print ON" })).toBeVisible();
  97 |   await page.getByRole("button", { name: "Save & Test Print" }).click();
  98 |   await expect(page.getByText(/Settings saved/).first()).toBeVisible();
  99 | });
 100 | 
 101 | test("settings: desktop HID scanner test captures rapid burst (desktop only)", async ({ page }) => {
 102 |   const width = page.viewportSize()?.width ?? 1280;
 103 |   await page.getByRole("button", { name: "Account" }).click();
 104 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 105 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 106 |   await expect(page.getByText(/Desktop Scanner Test/)).toBeVisible();
 107 |   if (width > 600) {
 108 |     await page.evaluate(() => {
 109 |       const fire = (key: string) =>
 110 |         window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
 111 |       for (const ch of "8901234") fire(ch);
 112 |       fire("Enter");
 113 |     });
 114 |     await expect(page.getByText(/Last scan OK: 8901234/)).toBeVisible();
 115 |   } else {
 116 |     await expect(page.getByText(/Waiting for scan/)).toBeVisible();
 117 |   }
 118 | });
 119 | 
 120 | test("settings: HID burst over 128 chars is discarded (bounded buffer)", async ({ page }) => {
 121 |   const width = page.viewportSize()?.width ?? 1280;
 122 |   test.skip(width <= 600, "desktop HID only");
 123 |   await page.getByRole("button", { name: "Account" }).click();
 124 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 125 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 126 |   await expect(page.getByText(/Desktop Scanner Test/)).toBeVisible();
 127 |   await page.evaluate(() => {
 128 |     const fire = (key: string) =>
 129 |       window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
 130 |     for (let i = 0; i < 200; i++) fire("a");
 131 |     fire("Enter");
 132 |   });
 133 |   await expect(page.getByText(/Last scan OK: a+/)).toHaveCount(0);
 134 |   // A subsequent well-formed burst still scans (bound does not wedge the hook).
 135 |   await page.evaluate(() => {
 136 |     const fire = (key: string) =>
 137 |       window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
 138 |     for (const ch of "8901234") fire(ch);
 139 |     fire("Enter");
 140 |   });
 141 |   await expect(page.getByText(/Last scan OK: 8901234/)).toBeVisible();
 142 | });
 143 | 
 144 | test("variant sheet: duplicate barcode scan offers variants with unit, tap adds to cart", async ({ page }) => {
 145 |   await page.goto("/inventory");
 146 |   await page.getByRole("button", { name: "Import JSON" }).click();
 147 |   const payload = JSON.stringify([
 148 |     { name: "Variant Cola 250ml", sellingPriceRupees: 10, costPriceRupees: 8, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "VAR-B04-1" },
 149 |     { name: "Variant Cola 750ml", sellingPriceRupees: 25, costPriceRupees: 20, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "VAR-B04-1" },
 150 |   ]);
 151 |   await page.getByLabel(/Products JSON/).fill(payload);
 152 |   await page.getByRole("button", { name: "Import 2 Valid Items" }).click();
 153 |   await expect(page.getByText(/Imported 2 Valid Items/).first()).toBeVisible();
 154 |   await page.keyboard.press("Escape");
 155 |   await page.goto("/bill");
 156 |   await page.getByLabel(/Search products/).fill("VAR-B04-1");
 157 |   await page.getByRole("button", { name: "Scan barcode" }).click();
 158 |   await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
 159 |   await expect(page.getByText(/Variant Cola 250ml/).first()).toBeVisible();
 160 |   await expect(page.getByText(/Stock 20 pcs/).first()).toBeVisible();
 161 |   await page.getByRole("button", { name: /Add Variant Cola 750ml/ }).last().click();
 162 |   await expect(page.getByText(/Variant Cola 750ml/).first()).toBeVisible();
 163 |   await expect(page.getByText(/1 pcs • ₹25\.00/)).toBeVisible();
 164 | });
 165 | 
 166 | async function fireBurst(page: Page, code: string) {
 167 |   await page.evaluate((c: string) => {
 168 |     (document.activeElement as HTMLElement | null)?.blur?.();
 169 |     const fire = (key: string) =>
 170 |       window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
 171 |     for (const ch of c) fire(ch);
 172 |     fire("Enter");
 173 |   }, code);
 174 | }
 175 | 
 176 | test("desktop HID burst on BillScreen adds to cart; ignored while Settings/Checkout open", async ({ page }) => {
 177 |   const width = page.viewportSize()?.width ?? 1280;
 178 |   test.skip(width <= 600, "desktop HID only");
 179 |   // Valid burst on BillScreen (no sheet open) scans Tata Salt via its barcode.
 180 |   await fireBurst(page, "890100100001");
 181 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
 182 |   // Settings open: BillScreen HID gated off; Settings' own scanner test captures instead.
 183 |   await page.getByRole("button", { name: "Account" }).click();
 184 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 185 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 186 |   await expect(page.getByRole("heading", { name: "Counter Hardware" })).toBeVisible();
 187 |   await fireBurst(page, "SKU-001");
 188 |   await expect(page.getByText(/Last scan OK: SKU-001/)).toBeVisible();
 189 |   await page.keyboard.press("Escape");
 190 |   await expect(page.getByText(/1 pcs • ₹485\.00/)).toHaveCount(0);
 191 |   // Checkout open: burst ignored.
 192 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 193 |   await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
 194 |   await fireBurst(page, "SKU-001");
 195 |   await page.keyboard.press("Escape");
 196 |   await expect(page.getByText(/1 pcs • ₹485\.00/)).toHaveCount(0);
 197 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
 198 | });
 199 | 
 200 | test("desktop HID burst ignored while Variant sheet open", async ({ page }) => {
 201 |   const width = page.viewportSize()?.width ?? 1280;
 202 |   test.skip(width <= 600, "desktop HID only");
 203 |   await page.goto("/inventory");
 204 |   await page.getByRole("button", { name: "Import JSON" }).click();
 205 |   const payload = JSON.stringify([
 206 |     { name: "Gate Cola 250ml", sellingPriceRupees: 10, costPriceRupees: 8, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "GATE-B04-1" },
 207 |     { name: "Gate Cola 750ml", sellingPriceRupees: 25, costPriceRupees: 20, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "GATE-B04-1" },
 208 |   ]);
 209 |   await page.getByLabel(/Products JSON/).fill(payload);
 210 |   await page.getByRole("button", { name: "Import 2 Valid Items" }).click();
 211 |   await expect(page.getByText(/Imported 2 Valid Items/).first()).toBeVisible();
 212 |   await page.keyboard.press("Escape");
 213 |   await page.goto("/bill");
 214 |   await page.getByLabel(/Search products/).fill("GATE-B04-1");
 215 |   await page.getByRole("button", { name: "Scan barcode" }).click();
 216 |   await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
 217 |   // Burst while variant sheet open must NOT add Tata Salt.
 218 |   await fireBurst(page, "890100100001");
 219 |   await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
 220 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toHaveCount(0);
 221 |   // Picking a variant still works and adds only that variant.
 222 |   await page.getByRole("button", { name: /Add Gate Cola 750ml/ }).last().click();
 223 |   await expect(page.getByText(/1 pcs • ₹25\.00/)).toBeVisible();
 224 | });
```

## apps/pos/tests/b05.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import { MockPosApi, fyScopeKeyFromUtcMs, formatInvoiceNo } from "../src/services/posApi";
   3 | 
   4 | function freshApi() {
   5 |   const map = new Map<string, string>();
   6 |   const fake = {
   7 |     getItem: (k: string) => map.get(k) ?? null,
   8 |     setItem: (k: string, v: string) => { map.set(k, v); },
   9 |     removeItem: (k: string) => { map.delete(k); },
  10 |     clear: () => { map.clear(); },
  11 |   };
  12 |   (globalThis as Record<string, unknown>).localStorage = fake;
  13 |   return new MockPosApi();
  14 | }
  15 | 
  16 | async function priced(api: MockPosApi, price = 1050) {
  17 |   const r = await api.addProduct({
  18 |     name: "B05 Widget 100g", sku: "", unit: "pcs", unitPricePaise: price, mrpPaise: price,
  19 |     gstRateBps: 0, stockQty: 100, lowThreshold: 1, costPaise: 500, imagePath: null, barcode: null,
  20 |   });
  21 |   if (!r.ok) throw new Error(r.error.message);
  22 |   return r.value;
  23 | }
  24 | 
  25 | test("b05 Mock: round-off modes customer/shop/off + settings persistence + invalid mode", async () => {
  26 |   const api = freshApi();
  27 |   const settings0 = await api.getStoreSettings();
  28 |   expect(settings0.ok && settings0.value.roundOffMode).toBe("customer");
  29 |   const p = await priced(api);
  30 | 
  31 |   await api.addToCart(p.id, 1);
  32 |   const cust = await api.checkout({ paymentMode: "cash", roundOffMode: "customer" });
  33 |   expect(cust.ok && cust.value.totalPaise).toBe(1000);
  34 |   expect(cust.ok && cust.value.roundOffPaise).toBe(-50);
  35 | 
  36 |   await api.addToCart(p.id, 1);
  37 |   const shop = await api.checkout({ paymentMode: "cash", roundOffMode: "shop" });
  38 |   expect(shop.ok && shop.value.totalPaise).toBe(1100);
  39 | 
  40 |   await api.addToCart(p.id, 1);
  41 |   const off = await api.checkout({ paymentMode: "cash", roundOffMode: "off", roundOffPaise: 20 });
  42 |   expect(off.ok && off.value.totalPaise).toBe(1070);
  43 | 
  44 |   const upd = await api.updateStoreSettings({ roundOffMode: "shop" });
  45 |   expect(upd.ok && upd.value.roundOffMode).toBe("shop");
  46 |   await api.addToCart(p.id, 1);
  47 |   const persisted = await api.checkout({ paymentMode: "cash" });
  48 |   expect(persisted.ok && persisted.value.totalPaise).toBe(1100);
  49 | 
  50 |   const bad = await api.updateStoreSettings({ roundOffMode: "bogus" as never });
  51 |   expect(bad.ok).toBe(false);
  52 |   if (!bad.ok) expect(bad.error.code).toBe("invalid_amount");
  53 | });
  54 | 
  55 | test("b05 Mock: backup/preview/restore, GST+Khata reports, insights summary, Google Drive", async () => {
  56 |   const api = freshApi();
  57 |   const p = await priced(api, 2800);
  58 |   await api.addToCart(p.id, 1);
  59 |   const inv = await api.checkout({ paymentMode: "cash", discountPaise: 300, roundOffMode: "off", roundOffPaise: 0 });
  60 |   expect(inv.ok).toBe(true);
  61 | 
  62 |   const summary = await api.getInsightsSummary();
  63 |   expect(summary.ok).toBe(true);
  64 |   if (summary.ok) {
  65 |     expect(summary.value.expected_revenue_paise).toBe(2800);
  66 |     expect(summary.value.collected_revenue_paise).toBe(2500);
  67 |     expect(summary.value.total_discount_paise).toBe(300);
  68 |     expect(summary.value.net_margin_after_discount_paise).toBeGreaterThan(0);
  69 |   }
  70 | 
  71 |   const backup = await api.exportBackupFile();
  72 |   expect(backup.ok).toBe(true);
  73 |   if (!backup.ok) return;
  74 |   expect(backup.value.fileName).toContain("hal-khata-backup-");
  75 |   expect(backup.value.sha256.length).toBeGreaterThan(0);
  76 |   const preview = await api.previewBackupFile(backup.value.path);
  77 |   expect(preview.ok && preview.value.valid && preview.value.invoice_count).toBe(1);
  78 |   const badPreview = await api.previewBackupFile("/nope/corrupt.halkhata.gz");
  79 |   expect(badPreview.ok).toBe(false);
  80 |   await priced(api, 9900);
  81 |   const restored = await api.restoreBackupFile(backup.value.path);
  82 |   expect(restored.ok && restored.value.restored).toBe(true);
  83 |   const products = await api.listProducts();
  84 |   expect(products.ok && products.value.some((x) => x.unitPricePaise === 9900)).toBe(false);
  85 | 
  86 |   const badMonth = await api.exportGstReportCsv("2026-13");
  87 |   expect(badMonth.ok).toBe(false);
  88 |   const ym = new Date().toISOString().slice(0, 7);
  89 |   const gst = await api.exportGstReportCsv(ym);
  90 |   expect(gst.ok && gst.value.record_count).toBe(1);
  91 |   const ghost = await api.exportKhataStatementCsv("ghost-b05");
  92 |   expect(ghost.ok).toBe(false);
  93 |   if (!ghost.ok) expect(ghost.error.code).toBe("not_found");
  94 |   const khata = await api.exportKhataStatementCsv();
  95 |   expect(khata.ok && khata.value.mimeType).toBe("text/csv");
  96 | 
  97 |   const noClient = await api.googleDriveConnect("  ");
  98 |   expect(noClient.ok).toBe(false);
  99 |   if (!noClient.ok) {
 100 |     expect(noClient.error.code).toBe("invalid_amount");
 101 |     expect(noClient.error.message).toBe("Google Drive Client ID not configured");
 102 |   }
 103 |   const notConnected = await api.googleDriveBackupNow();
 104 |   expect(notConnected.ok).toBe(false);
 105 |   const connected = await api.googleDriveConnect("test-client-id");
 106 |   expect(connected.ok && connected.value.connected).toBe(true);
 107 |   const driveBackup = await api.googleDriveBackupNow();
 108 |   expect(driveBackup.ok).toBe(true);
 109 |   const list = await api.googleDriveListBackups();
 110 |   expect(list.ok && list.value.length).toBe(1);
 111 |   if (driveBackup.ok && list.ok) {
 112 |     const restoredDrive = await api.googleDriveRestore(list.value[0].fileId);
 113 |     expect(restoredDrive.ok && restoredDrive.value.restored).toBe(true);
 114 |   }
 115 |   const invoices = await api.listInvoices();
 116 |   expect(invoices.ok && invoices.value.length).toBe(1);
 117 | });
 118 | 
 119 | async function resetPage(page: Page) {
 120 |   await page.goto("/");
 121 |   await page.evaluate(() => localStorage.clear());
 122 |   await page.reload();
 123 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 124 | }
 125 | test.beforeEach(async ({ page }) => { await resetPage(page); });
 126 | 
 127 | test("b05 UI: History nav, checkout invoice in history, reprint feedback", async ({ page }) => {
 128 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 129 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 130 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 131 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 132 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 133 |   await page.getByRole("button", { name: "History", exact: true }).click();
 134 |   await expect(page.getByRole("heading", { name: "History" })).toBeVisible();
 135 |   await expect(page.getByText(new RegExp(formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1))).first()).toBeVisible();
 136 |   await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 137 |   await expect(page.getByText(/58mm Thermal Receipt/).first()).toBeVisible();
 138 |   await page.getByRole("button", { name: new RegExp(`Reprint Receipt ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 139 |   await expect(page.getByText(/Printer not configured/).first()).toBeVisible();
 140 | });
 141 | 
 142 | test("b05 UI: cart stock warning badge is non-blocking; fractional kg qty edit", async ({ page }) => {
 143 |   // Amul Milk seeded stock 0 (ltr) -> badge, checkout still possible.
 144 |   await page.getByLabel(/Search products/).fill("Amul Taaza");
 145 |   await page.getByRole("button", { name: "Add Amul Taaza Milk 1ltr" }).click();
 146 |   await expect(page.getByText("0 in stock")).toBeVisible();
 147 |   await page.goto("/bill");
 148 |   // Wheat Flour loose is kg seeded stock 2.
 149 |   await page.getByLabel(/Search products/).fill("Wheat Flour");
 150 |   await page.getByRole("button", { name: "Add Wheat Flour (loose)" }).click();
 151 |   await expect(page.getByText(/1 kg •/).first()).toBeVisible();
 152 |   await page.getByRole("button", { name: "Edit quantity of Wheat Flour (loose)" }).click();
 153 |   await page.getByLabel(/Quantity/).fill("0.25");
 154 |   await page.getByRole("button", { name: "Save quantity" }).click();
 155 |   await expect(page.getByText(/0\.25 kg •/).first()).toBeVisible();
 156 | });
 157 | 
 158 | test("b05 UI: Account drawer sections, Drive connect, backup, reports, insights discount card", async ({ page }) => {
 159 |   await page.getByRole("button", { name: "Account" }).click();
 160 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 161 |   await expect(page.getByText("Google Drive Sync")).toBeVisible();
 162 |   await expect(page.getByText("Offline Backup")).toBeVisible();
 163 |   await expect(page.getByText("CA Reports")).toBeVisible();
 164 |   await page.getByRole("button", { name: "Google Drive Sync", exact: true }).click();
 165 |   await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
 166 |   await expect(page.getByText(/Google Drive not connected/).first()).toBeVisible();
 167 |   await page.getByLabel(/Google Client ID/).fill("test-client");
 168 |   await page.getByRole("button", { name: "Connect Google Drive", exact: true }).click();
 169 |   await expect(page.getByText(/Google Account:/)).toBeVisible();
 170 |   await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
 171 |   await expect(page.getByText(/Google Drive backup created/).first()).toBeVisible();
 172 |   await page.getByRole("button", { name: "Offline Backup", exact: true }).click();
 173 |   await page.getByRole("button", { name: "Export backup" }).click();
 174 |   await expect(page.getByText(/Backup exported:/).first()).toBeVisible();
 175 |   await page.getByRole("button", { name: "Restore backup" }).click();
 176 |   await expect(page.getByText(/Backup restored/).first()).toBeVisible();
 177 |   await page.getByRole("button", { name: "CA Reports", exact: true }).click();
 178 |   await page.getByRole("button", { name: "Export GST Report" }).click();
 179 |   await expect(page.getByText(/GST report exported:/).first()).toBeVisible();
 180 |   await page.getByRole("button", { name: "Insights", exact: true }).click();
 181 |   await page.getByRole("button", { name: "View Insights" }).click();
 182 |   await expect(page.getByRole("heading", { name: "Insights" }).first()).toBeVisible();
 183 |   await expect(page.getByText(/Discount Impact/).first()).toBeVisible();
 184 |   await expect(page.getByText(/Expected Revenue/).first()).toBeVisible();
 185 |   await expect(page.getByText(/Net Margin After Discounts/).first()).toBeVisible();
 186 | });
 187 | 
 188 | test("b05 UI: checkout round-off pill switches Customer-Favored default", async ({ page }) => {
 189 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 190 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 191 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 192 |   await expect(page.getByRole("radio", { name: "Customer-Favored" })).toBeVisible();
 193 |   await expect(page.getByRole("radio", { name: "Shop-Favored" })).toBeVisible();
 194 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
 195 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toBeVisible();
 196 | });
 197 | 
 198 | test("b05 UI: History Share on WhatsApp copies invoice summary (mock fallback)", async ({ page }) => {
 199 |   await page.evaluate(() => {
 200 |     const w = window as unknown as { __copied?: string };
 201 |     w.__copied = "";
 202 |     Object.defineProperty(navigator, "clipboard", {
 203 |       configurable: true,
 204 |       value: { writeText: async (t: string) => { w.__copied = t; } },
 205 |     });
 206 |   });
 207 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 208 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 209 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 210 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 211 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 212 |   await page.getByRole("button", { name: "History", exact: true }).click();
 213 |   await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 214 |   await page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 215 |   await expect(page.getByText(/Invoice summary copied/).first()).toBeVisible();
 216 |   const copied = await page.evaluate(() => (window as unknown as { __copied?: string }).__copied ?? "");
 217 |   expect(copied).toContain(formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1));
 218 | });
 219 | 
 220 | test("b05 UI: Inventory header and Add/Import buttons not clipped at 360x800", async ({ page }) => {
 221 |   await page.setViewportSize({ width: 360, height: 800 });
 222 |   await page.goto("/inventory");
 223 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 224 |   const nav = page.getByRole("navigation", { name: "Main" });
 225 |   const navBox = await nav.boundingBox();
 226 |   expect(navBox).not.toBeNull();
 227 |   for (const name of [/Add product/, /Import JSON/]) {
 228 |     const btn = page.getByRole("button", { name }).first();
 229 |     await expect(btn).toBeVisible();
 230 |     const box = await btn.boundingBox();
 231 |     expect(box).not.toBeNull();
 232 |     expect(box!.y).toBeGreaterThanOrEqual(navBox!.y + navBox!.height - 1);
 233 |     expect(box!.y + box!.height).toBeLessThanOrEqual(800);
 234 |     expect(box!.x).toBeGreaterThanOrEqual(0);
 235 |     expect(box!.x + box!.width).toBeLessThanOrEqual(360);
 236 |   }
 237 |   const headingBox = await page.getByRole("heading", { name: "Inventory" }).boundingBox();
 238 |   expect(headingBox).not.toBeNull();
 239 |   expect(headingBox!.y).toBeGreaterThanOrEqual(navBox!.y + navBox!.height - 1);
 240 | });
 241 | 
 242 | test("b05 UI: Khata customer names not truncated at 360x800", async ({ page }) => {
 243 |   await page.setViewportSize({ width: 360, height: 800 });
 244 |   await page.goto("/customers");
 245 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 246 |   const untruncated = await page.evaluate(() => {
 247 |     const results: Array<{ text: string; scrollWidth: number; clientWidth: number }> = [];
 248 |     const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 249 |     let node: Node | null;
 250 |     while ((node = walker.nextNode())) {
 251 |       const text = (node.textContent ?? "").trim();
 252 |       if (["Ramesh Gupta", "Sunita Devi", "Imran Sheikh", "Priya Nair", "Arjun Patel"].includes(text)) {
 253 |         const el = node.parentElement as HTMLElement;
 254 |         results.push({ text, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth });
 255 |       }
 256 |     }
 257 |     return results;
 258 |   });
 259 |   expect(untruncated.length).toBeGreaterThanOrEqual(3);
 260 |   for (const r of untruncated) {
 261 |     expect(r.scrollWidth, `${r.text} scrollWidth<=clientWidth`).toBeLessThanOrEqual(Math.max(r.clientWidth, 1) + 1);
 262 |   }
 263 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toBeVisible();
 264 |   await expect(page.getByRole("button", { name: "View khata for Ramesh Gupta" })).toBeVisible();
 265 | });
```

## apps/pos/tests/b07.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import { readFileSync } from "fs";
   3 | import { join } from "path";
   4 | import { MockPosApi, MAX_CUSTOMERS, fyScopeKeyFromUtcMs, formatInvoiceNo } from "../src/services/posApi";
   5 | 
   6 | async function resetPage(page: Page) {
   7 |   await page.goto("/");
   8 |   await page.evaluate(() => localStorage.clear());
   9 |   await page.reload();
  10 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  11 | }
  12 | 
  13 | async function addProduct(page: Page, search: string, name: string) {
  14 |   await page.getByLabel(/Search products/).fill(search);
  15 |   await page.getByRole("button", { name: `Add ${name}` }).click();
  16 | }
  17 | 
  18 | test.beforeEach(async ({ page }) => {
  19 |   await resetPage(page);
  20 | });
  21 | 
  22 | test("D2: no icon-library import in src or package manifest", async () => {
  23 |   const src = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
  24 |   const pkg = readFileSync(join(process.cwd(), "package.json"), "utf8");
  25 |   expect(src).not.toContain("lucide-react");
  26 |   expect(pkg).not.toContain("lucide-react");
  27 | });
  28 | 
  29 | test("D1+D2 bottom nav: nav landmark, 4 buttons, active pill, custom SVG attrs, no data-lucide", async ({ page }) => {
  30 |   const nav = page.locator('nav[aria-label="Primary navigation"]');
  31 |   await expect(nav).toBeVisible();
  32 |   await expect(nav.getByRole("button")).toHaveCount(4);
  33 |   for (const label of ["Bill", "History", "Stock", "Khata"]) {
  34 |     await expect(nav.getByRole("button", { name: label, exact: true })).toBeVisible();
  35 |   }
  36 |   const billBtn = nav.getByRole("button", { name: "Bill", exact: true });
  37 |   const svg = billBtn.locator("svg").first();
  38 |   await expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
  39 |   await expect(svg).toHaveAttribute("fill", "none");
  40 |   await expect(svg).toHaveAttribute("stroke", "currentColor");
  41 |   await expect(svg).toHaveAttribute("stroke-width", "2");
  42 |   await expect(svg).toHaveAttribute("stroke-linecap", "round");
  43 |   await expect(svg).toHaveAttribute("stroke-linejoin", "round");
  44 |   // Active pill: non-transparent background on the pill span around the icon.
  45 |   const pillBgs = await billBtn.locator("span").evaluateAll((els) =>
  46 |     els.map((el) => getComputedStyle(el).backgroundColor),
  47 |   );
  48 |   expect(pillBgs.some((bg) => bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent")).toBe(true);
  49 |   await expect(nav.locator("[data-lucide]")).toHaveCount(0);
  50 | });
  51 | 
  52 | test("D4 search Popover trigger is a button and raises no Astryx trigger warning", async ({ page }) => {
  53 |   const warnings: string[] = [];
  54 |   page.on("console", (msg) => {
  55 |     if (/children must contain a <button>/.test(msg.text()) || /Popover.*must reference a <button>/.test(msg.text())) {
  56 |       warnings.push(msg.text());
  57 |     }
  58 |   });
  59 |   await page.getByLabel(/Search products/).fill("Tata Salt");
  60 |   await expect(page.getByTestId("autocomplete-row").first()).toBeVisible();
  61 |   const trigger = page.getByRole("button", { name: "Show search results" });
  62 |   await expect(trigger).toBeVisible();
  63 |   await expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
  64 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  65 |   await expect(page.getByText(/1 pcs • ₹28\.00/).first()).toBeVisible();
  66 |   expect(warnings).toEqual([]);
  67 | });
  68 | 
  69 | test("D5 theme toggle persists stone/y2k in localStorage and survives reload", async ({ page }) => {
  70 |   await page.getByRole("button", { name: /Switch to Y2K theme/ }).click();
  71 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
  72 |   await expect(page.getByRole("button", { name: /Switch to Stone theme/ })).toBeVisible();
  73 |   await page.reload();
  74 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  75 |   await expect(page.getByRole("button", { name: /Switch to Stone theme/ })).toBeVisible();
  76 |   await page.getByRole("button", { name: /Switch to Stone theme/ }).click();
  77 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("stone");
  78 | });
  79 | 
  80 | test("D3 desktop content is centered within a 420px column", async ({ page }) => {
  81 |   test.skip((page.viewportSize()?.width ?? 0) < 1024, "desktop only");
  82 |   const box = await page.getByRole("heading", { name: "Billing" }).boundingBox();
  83 |   expect(box).not.toBeNull();
  84 |   expect(box!.width).toBeLessThanOrEqual(420);
  85 |   expect(box!.x).toBeGreaterThanOrEqual((1280 - 420) / 2 - 2);
  86 | });
  87 | 
  88 | test("D6+D7+D8 customers: filter chips with counts, Due>Advance>Settled sort, Advance badge format", async ({ page }) => {
  89 |   await page.goto("/customers");
  90 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
  91 |   for (const chip of ["All (5)", "Due (3)", "Advance (1)", "Settled (1)"]) {
  92 |     await expect(page.getByRole("button", { name: chip, exact: true })).toBeVisible();
  93 |   }
  94 |   const order = await page.evaluate(() => {
  95 |     const names = ["Ramesh Gupta", "Sunita Devi", "Imran Sheikh", "Priya Nair", "Arjun Patel"];
  96 |     const seen: string[] = [];
  97 |     const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  98 |     let node: Node | null;
  99 |     while ((node = walker.nextNode())) {
 100 |       const text = (node.nodeValue ?? "").trim();
 101 |       if (names.includes(text) && !seen.includes(text)) seen.push(text);
 102 |     }
 103 |     return seen;
 104 |   });
 105 |   expect(order.slice(0, 3)).toEqual(["Ramesh Gupta", "Imran Sheikh", "Arjun Patel"]);
 106 |   expect(order).toContain("Priya Nair");
 107 |   expect(order[order.length - 1]).toBe("Sunita Devi");
 108 |   await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
 109 |   await expect(page.getByText(/Settled/).first()).toBeVisible();
 110 |   await page.getByRole("button", { name: "Advance (1)", exact: true }).click();
 111 |   await expect(page.getByRole("button", { name: "Record payment for Priya Nair" })).toBeVisible();
 112 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toHaveCount(0);
 113 |   await page.getByRole("button", { name: "All (5)", exact: true }).click();
 114 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toBeVisible();
 115 | });
 116 | 
 117 | test("D6 add-customer form creates a customer; invalid input fails inline (b-07b)", async ({ page }) => {
 118 |   await page.goto("/customers");
 119 |   await page.getByRole("button", { name: "Add customer" }).click();
 120 |   await page.getByLabel(/New customer name/).fill("B07 New Person");
 121 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 122 |   await page.getByRole("button", { name: "Create customer" }).click();
 123 |   await expect(page.getByText("B07 New Person").first()).toBeVisible();
 124 |   // Blank name -> typed inline error, no row.
 125 |   await page.getByRole("button", { name: "Add customer" }).click();
 126 |   await page.getByLabel(/New customer name/).fill("   ");
 127 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 128 |   await page.getByRole("button", { name: "Create customer" }).click();
 129 |   await expect(page.getByText("Customer name is required").first()).toBeVisible();
 130 |   // Bad phone digits -> typed inline error.
 131 |   await page.getByLabel(/New customer name/).fill("Bad Phone");
 132 |   await page.getByLabel(/New customer phone/).fill("123");
 133 |   await page.getByRole("button", { name: "Create customer" }).click();
 134 |   await expect(page.getByText("Invalid phone").first()).toBeVisible();
 135 | });
 136 | 
 137 | test("D6 created customer persists across reload (mock localStorage)", async ({ page }) => {
 138 |   await page.goto("/customers");
 139 |   await page.getByRole("button", { name: "Add customer" }).click();
 140 |   await page.getByLabel(/New customer name/).fill("B07 Persist Person");
 141 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 142 |   await page.getByRole("button", { name: "Create customer" }).click();
 143 |   await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
 144 |   await page.reload();
 145 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 146 |   await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
 147 | });
 148 | 
 149 | test("D7 checkout add-customer creates and auto-selects the new customer", async ({ page }) => {
 150 |   await page.goto("/bill");
 151 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 152 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 153 |   await page.getByRole("button", { name: /Add new customer/ }).click();
 154 |   await page.getByLabel(/New customer name/).fill("B07 Checkout Person");
 155 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 156 |   await page.getByRole("button", { name: "Create customer" }).click();
 157 |   await expect(page.getByText(/B07 Checkout Person — Settled/).first()).toBeVisible();
 158 | });
 159 | 
 160 | test("D8 cap: mock seeded at MAX_CUSTOMERS=10000; next create fails max_customers, count unchanged", async () => {
 161 |   const map = new Map<string, string>();
 162 |   (globalThis as Record<string, unknown>).localStorage = {
 163 |     getItem: (k: string) => map.get(k) ?? null,
 164 |     setItem: (k: string, v: string) => { map.set(k, v); },
 165 |     removeItem: (k: string) => { map.delete(k); },
 166 |     clear: () => { map.clear(); },
 167 |   };
 168 |   const api = new MockPosApi();
 169 |   const raw = map.get("hal-khata-pos-v1");
 170 |   expect(raw).not.toBeNull();
 171 |   const parsed = JSON.parse(raw!) as { customers: unknown[] };
 172 |   parsed.customers = Array.from({ length: MAX_CUSTOMERS }, (_, i) => ({ id: `c-cap-${i}`, name: `Cap ${i}`, phone: "", creditBalancePaise: 0 }));
 173 |   const payload = JSON.stringify(parsed);
 174 |   map.set("hal-khata-pos-v1", payload);
 175 |   // API seam: addCustomer at cap -> max_customers; count unchanged.
 176 |   const apiCapped = new MockPosApi();
 177 |   const over = await apiCapped.addCustomer({ name: "Too Many", phone: "9999999999" });
 178 |   expect(over.ok).toBe(false);
 179 |   if (!over.ok) expect(over.error.code).toBe("max_customers");
 180 |   const list = await apiCapped.listCustomers();
 181 |   expect(list.ok && list.value.length).toBe(MAX_CUSTOMERS);
 182 | });
 183 | 
 184 | test("D5 store settings Invoice Prefix saves and survives reload", async ({ page }) => {
 185 |   await page.goto("/");
 186 |   await page.getByRole("button", { name: "Account" }).click();
 187 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 188 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 189 |   const prefixInput = page.getByLabel(/Invoice Prefix/);
 190 |   await expect(prefixInput).toHaveValue("INV");
 191 |   await prefixInput.fill("RKSTO");
 192 |   await page.getByRole("button", { name: "Save settings" }).click();
 193 |   await page.reload();
 194 |   await page.getByRole("button", { name: "Account" }).click();
 195 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 196 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 197 |   await expect(page.getByLabel(/Invoice Prefix/)).toHaveValue("RKSTO");
 198 | });
 199 | 
 200 | test("D6 invoiceNo uses the saved prefix (RKSTO/<fy>/AA01)", async ({ page }) => {
 201 |   const map = new Map<string, string>();
 202 |   (globalThis as Record<string, unknown>).localStorage = {
 203 |     getItem: (k: string) => map.get(k) ?? null,
 204 |     setItem: (k: string, v: string) => { map.set(k, v); },
 205 |     removeItem: (k: string) => { map.delete(k); },
 206 |     clear: () => { map.clear(); },
 207 |   };
 208 |   const api = new MockPosApi();
 209 |   const raw = map.get("hal-khata-pos-v1");
 210 |   expect(raw).not.toBeNull();
 211 |   const parsed = JSON.parse(raw!) as { storeSettings: { invoicePrefix?: string } };
 212 |   parsed.storeSettings.invoicePrefix = "RKSTO";
 213 |   const payload = JSON.stringify(parsed);
 214 |   await page.goto("/bill");
 215 |   await page.evaluate((json: string) => { localStorage.setItem("hal-khata-pos-v1", json); }, payload);
 216 |   await page.reload();
 217 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 218 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 219 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 220 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 221 |   await expect(page.getByText(new RegExp(`Invoice ${formatInvoiceNo("RKSTO", fyScopeKeyFromUtcMs(Date.now()), 1)}`))).toBeVisible();
 222 | });
 223 | 
 224 | test("D9+D10 khata BottomSheet format and record-payment inline parser", async ({ page }) => {
 225 |   await page.goto("/customers");
 226 |   await page.getByRole("button", { name: "View khata for Ramesh Gupta" }).click();
 227 |   await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toBeVisible();
 228 |   await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Charge/).first()).toBeVisible();
 229 |   await expect(page.getByText(/\+₹2450\.00/).first()).toBeVisible();
 230 |   await page.getByRole("button", { name: "Close khata" }).click();
 231 |   await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toHaveCount(0);
 232 | 
 233 |   await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
 234 |   await page.getByLabel(/Amount/).fill("abc");
 235 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
 236 |   await expect(page.getByText(/Enter valid amount/).first()).toBeVisible();
 237 |   await page.getByLabel(/Amount/).fill("100");
 238 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
 239 |   await expect(page.getByText(/Balance ₹2350\.00/).first()).toBeVisible();
 240 | });
 241 | 
 242 | test("D11 inventory: mobile 2-row cards, desktop table with 3 actions", async ({ page }) => {
 243 |   await page.goto("/inventory");
 244 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 245 |   const width = page.viewportSize()?.width ?? 1280;
 246 |   if (width < 768) {
 247 |     await expect(page.locator("table")).toHaveCount(0);
 248 |     await expect(page.getByText("Tata Salt 1kg").first()).toBeVisible();
 249 |     await expect(page.getByText("OK").first()).toBeVisible();
 250 |   } else {
 251 |     await expect(page.locator("table").first()).toBeVisible();
 252 |   }
 253 |   for (const action of ["Restock Tata Salt 1kg", "Edit Tata Salt 1kg", "Details Tata Salt 1kg"]) {
 254 |     await expect(page.getByRole("button", { name: action }).first()).toBeVisible();
 255 |   }
 256 | });
 257 | 
 258 | test("D12 packaged stepper steps by 1 and trash icon removes the line", async ({ page }) => {
 259 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 260 |   await expect(page.getByText(/1 pcs • ₹28\.00/).first()).toBeVisible();
 261 |   await page.getByRole("button", { name: /Increase quantity of Tata Salt/ }).click();
 262 |   await expect(page.getByText(/2 pcs •/).first()).toBeVisible();
 263 |   await page.getByRole("button", { name: /Decrease quantity of Tata Salt/ }).click();
 264 |   await expect(page.getByText(/1 pcs •/).first()).toBeVisible();
 265 |   await page.getByRole("button", { name: /Remove Tata Salt/ }).click();
 266 |   await expect(page.getByText(/Cart is empty/).first()).toBeVisible();
 267 | });
 268 | 
 269 | test("D12 loose g item: editable decimal qty, + steps by 100 (250 -> 350)", async ({ page }) => {
 270 |   await page.goto("/inventory");
 271 |   await page.getByRole("button", { name: "Add product" }).click();
 272 |   await page.getByLabel(/Product name/).fill("B07 Jeera Loose");
 273 |   await page.getByLabel(/Selling price/).fill("10");
 274 |   await page.getByLabel(/MRP/).fill("12");
 275 |   await page.getByLabel(/Cost/).fill("6");
 276 |   await page.getByLabel(/Stock qty/).fill("1000");
 277 |   await page.getByRole("combobox", { name: "Unit" }).click();
 278 |   await page.getByRole("option", { name: "g", exact: true }).click();
 279 |   await page.getByRole("button", { name: "Save product" }).click();
 280 |   await expect(page.getByText(/B07 Jeera Loose/).first()).toBeVisible();
 281 | 
 282 |   await page.goto("/bill");
 283 |   await addProduct(page, "B07 Jeera", "B07 Jeera Loose");
 284 |   await page.getByRole("button", { name: /Edit quantity of B07 Jeera Loose/ }).click();
 285 |   await page.getByLabel(/Quantity/).fill("250");
 286 |   await page.getByRole("button", { name: "Save quantity" }).click();
 287 |   await expect(page.getByText(/250 g •/).first()).toBeVisible();
 288 |   await page.getByRole("button", { name: /Increase quantity of B07 Jeera Loose/ }).click();
 289 |   await expect(page.getByText(/350 g •/).first()).toBeVisible();
 290 | });
 291 | 
 292 | test("D13+D14 checkout combobox search, Advance+Khata fail-closed, Walk-in, GST/discount labels", async ({ page }) => {
 293 |   await addProduct(page, "Parle-G", "Parle-G Biscuits");
 294 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 295 |   await page.getByLabel(/Search customers/).fill("Priya");
 296 |   await page.getByRole("combobox", { name: "Customer" }).click();
 297 |   await expect(page.getByRole("option", { name: /Priya Nair/ })).toBeVisible();
 298 |   await expect(page.getByRole("option", { name: /Ramesh Gupta/ })).toHaveCount(0);
 299 |   await page.getByRole("option", { name: /Priya Nair/ }).click();
 300 |   await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
 301 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 302 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 303 |   await expect(page.getByText(/Advance customers cannot use Khata/).first()).toBeVisible();
 304 |   await expect(page.getByRole("button", { name: "Confirm checkout" })).toBeVisible();
 305 | 
 306 |   await page.getByRole("combobox", { name: "Customer" }).click();
 307 |   await page.getByRole("option", { name: "Walk-in", exact: true }).click();
 308 |   await page.getByRole("button", { name: "Cash", exact: true }).click();
 309 |   await expect(page.getByText(/Incl\. CGST ₹\d+\.\d{2} • Incl\. SGST ₹\d+\.\d{2}/).first()).toBeVisible();
 310 |   await page.getByLabel(/Discount/).fill("10");
 311 |   await expect(page.getByText(/Discount\s*−₹10\.00/).first()).toBeVisible();
 312 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 313 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 314 | });
 315 | 
 316 | test("D13 stale customerId fails closed at the api seam (not_found, never Walk-in)", async () => {
 317 |   const map = new Map<string, string>();
 318 |   (globalThis as Record<string, unknown>).localStorage = {
 319 |     getItem: (k: string) => map.get(k) ?? null,
 320 |     setItem: (k: string, v: string) => { map.set(k, v); },
 321 |     removeItem: (k: string) => { map.delete(k); },
 322 |     clear: () => { map.clear(); },
 323 |   };
 324 |   const api = new MockPosApi();
 325 |   await api.addToCart("p-2", 1);
 326 |   const stale = await api.checkout({ paymentMode: "credit_khata", customerId: "ghost-customer" });
 327 |   expect(stale.ok).toBe(false);
 328 |   if (!stale.ok) expect(stale.error.code).toBe("not_found");
 329 |   // Explicit Walk-in (no customerId) is the only null path and still succeeds.
 330 |   const walkin = await api.checkout({ paymentMode: "cash" });
 331 |   expect(walkin.ok).toBe(true);
 332 | });
 333 | 
 334 | test("D15 history: Walk-in label, local date, no duplicate WhatsApp inside expanded receipt", async ({ page }) => {
 335 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 336 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 337 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 338 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 339 |   await page.getByRole("button", { name: "History", exact: true }).click();
 340 |   await expect(page.getByText(/Walk-in/).first()).toBeVisible();
 341 |   await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Walk-in • cash/).first()).toBeVisible();
 342 |   await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 343 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" }).first()).toBeVisible();
 344 |   await expect(page.getByRole("button", { name: "Share on WhatsApp", exact: true })).toHaveCount(0);
 345 |   await expect(page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) })).toBeVisible();
 346 | });
 347 | 
 348 | test("D16 account drawer: 5 collapsible sections, Not connected badge, no Disconnect, no Invoice Settings", async ({ page }) => {
 349 |   await page.getByRole("button", { name: "Account" }).click();
 350 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 351 |   for (const section of ["Google Drive Sync", "Offline Backup", "Insights", "Store Settings", "CA Reports"]) {
 352 |     await expect(page.getByRole("button", { name: section, exact: true })).toBeVisible();
 353 |   }
 354 |   await expect(page.getByText(/Invoice Settings/)).toHaveCount(0);
 355 |   await expect(page.getByText("Not connected").first()).toBeVisible();
 356 |   await expect(page.getByRole("button", { name: /Disconnect Google Drive/ })).toHaveCount(0);
 357 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
 358 |   await page.getByRole("button", { name: "Offline Backup", exact: true }).click();
 359 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeVisible();
 360 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 361 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
 362 |   await expect(page.getByRole("button", { name: "Open Store Settings" })).toBeVisible();
 363 |   await page.getByRole("button", { name: "Offline Backup", exact: true }).click();
 364 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeVisible();
 365 |   await page.getByRole("button", { name: "Close account" }).click();
 366 |   await expect(page.getByRole("heading", { name: "Account" })).toHaveCount(0);
 367 | });
```

## apps/pos/tests/b08.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | 
   3 | async function resetPage(page: Page) {
   4 |   await page.goto("/");
   5 |   await page.evaluate(() => localStorage.clear());
   6 |   await page.reload();
   7 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
   8 | }
   9 | 
  10 | async function addProduct(page: Page, search: string, name: string) {
  11 |   await page.getByLabel(/Search products/).fill(search);
  12 |   await page.getByRole("button", { name: `Add ${name}` }).click();
  13 | }
  14 | 
  15 | async function patchState(page: Page, patch: (state: Record<string, unknown>) => void) {
  16 |   await page.evaluate((fnBody: string) => {
  17 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  18 |     if (!raw) throw new Error("mock state missing");
  19 |     const state = JSON.parse(raw) as Record<string, unknown>;
  20 |     new Function("state", fnBody)(state);
  21 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(state));
  22 |   }, `(${patch.toString()})(state);`);
  23 |   await page.reload();
  24 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  25 | }
  26 | 
  27 | test.beforeEach(async ({ page }) => {
  28 |   await resetPage(page);
  29 | });
  30 | 
  31 | test("D1 account drawer: collapsed default, single-open, badge + Client ID visibility", async ({ page }) => {
  32 |   await page.getByRole("button", { name: "Account" }).click();
  33 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  34 |   for (const section of ["Google Drive Sync", "Offline Backup", "Insights", "Store Settings", "CA Reports"]) {
  35 |     await expect(page.getByRole("button", { name: section, exact: true })).toBeVisible();
  36 |   }
  37 |   // Collapsed by default: contents of every section hidden.
  38 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
  39 |   await expect(page.getByRole("button", { name: "View Insights" })).toBeHidden();
  40 |   await expect(page.getByRole("button", { name: "Open Store Settings" })).toBeHidden();
  41 |   await expect(page.getByRole("button", { name: "Export GST Report" })).toBeHidden();
  42 |   await expect(page.getByLabel(/Google Client ID/)).toBeHidden();
  43 | 
  44 |   // Default seed: not connected -> warning badge; Client ID input present when Drive section opened.
  45 |   const notConnected = page.locator('[data-variant="warning"]', { hasText: "Not connected" });
  46 |   await expect(notConnected).toBeVisible();
  47 |   await page.getByRole("button", { name: "Google Drive Sync", exact: true }).click();
  48 |   await expect(page.getByLabel(/Google Client ID/)).toBeVisible();
  49 | 
  50 |   // Single-open: opening Store Settings closes Google Drive Sync.
  51 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
  52 |   await expect(page.getByRole("button", { name: "Open Store Settings" })).toBeVisible();
  53 |   await expect(page.getByLabel(/Google Client ID/)).toBeHidden();
  54 |   await expect(page.locator('[data-variant="warning"]', { hasText: "Not connected" })).toBeVisible();
  55 | 
  56 |   // Connected state: success badge, no Client ID field.
  57 |   await patchState(page, (state) => {
  58 |     const s = state as { storeSettings: Record<string, unknown> };
  59 |     s.storeSettings.googleEmail = "owner@example.com";
  60 |   });
  61 |   await page.getByRole("button", { name: "Account" }).click();
  62 |   await expect(page.locator('[data-variant="success"]', { hasText: "Drive connected" })).toBeVisible();
  63 |   await expect(page.getByText("Not connected", { exact: true })).toHaveCount(0);
  64 |   await page.getByRole("button", { name: "Google Drive Sync", exact: true }).click();
  65 |   await expect(page.getByText(/Google Account: owner@example\.com/)).toBeVisible();
  66 |   await expect(page.getByLabel(/Google Client ID/)).toHaveCount(0);
  67 |   await expect(page.getByRole("button", { name: /Disconnect Google Drive/ })).toBeVisible();
  68 | });
  69 | 
  70 | test("D2 checkout: Add button precedes Customer selector, live filter, single selected name", async ({ page }) => {
  71 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  72 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  73 |   const sheet = page.locator('dialog[aria-label="Checkout"]');
  74 |   await expect(sheet).toBeVisible();
  75 | 
  76 |   const addBtn = sheet.getByRole("button", { name: /Add new customer/ });
  77 |   const combo = sheet.getByRole("combobox", { name: "Customer" });
  78 |   const comboHandle = await combo.elementHandle();
  79 |   const addBefore = await addBtn.evaluate(
  80 |     (el, other) => Boolean(el.compareDocumentPosition(other as Node) & Node.DOCUMENT_POSITION_FOLLOWING),
  81 |     comboHandle,
  82 |   );
  83 |   expect(addBefore).toBe(true);
  84 | 
  85 |   // Type-to-filter narrows options.
  86 |   await sheet.getByLabel(/Search customers/).fill("Ramesh");
  87 |   await combo.click();
  88 |   await expect(page.getByRole("option", { name: /Ramesh Gupta/ })).toBeVisible();
  89 |   await expect(page.getByRole("option", { name: /Priya Nair/ })).toHaveCount(0);
  90 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
  91 | 
  92 |   // Selected customer name occurs exactly once in the sheet.
  93 |   const text = await sheet.innerText();
  94 |   const occurrences = text.split("Ramesh Gupta").length - 1;
  95 |   expect(occurrences).toBe(1);
  96 | });
  97 | 
  98 | test("D3+D4 khata receipt: On Khata badge, Credit-Khata line, customer name", async ({ page }) => {
  99 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 100 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 101 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 102 |   await page.getByRole("combobox", { name: "Customer" }).click();
 103 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
 104 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 105 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 106 |   const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
 107 |   await expect(receipt.locator('[data-variant="warning"]', { hasText: "On Khata" })).toBeVisible();
 108 |   await expect(receipt.getByText("Paid", { exact: true })).toHaveCount(0);
 109 |   await expect(receipt.getByText(/Payment\s+Credit-Khata/)).toBeVisible();
 110 |   await expect(receipt.getByText("Ramesh Gupta", { exact: true })).toBeVisible();
 111 | });
 112 | 
 113 | test("D3+D4 cash receipt counter-witness: Paid badge, no On Khata, Walk-in line", async ({ page }) => {
 114 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 115 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 116 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 117 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 118 |   const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
 119 |   await expect(receipt.locator('[data-variant="success"]', { hasText: "Paid" })).toBeVisible();
 120 |   await expect(receipt.getByText("On Khata", { exact: true })).toHaveCount(0);
 121 |   await expect(receipt.getByText(/Payment\s+cash/)).toBeVisible();
 122 |   await expect(receipt.getByText("Walk-in", { exact: true })).toBeVisible();
 123 | });
 124 | 
 125 | test("D5 theme vs color mode: independent controls, persistence, DOM effect, corrupted fallback", async ({ page }) => {
 126 |   const bodyBg = () => page.evaluate(() => {
 127 |     const el = document.querySelector(".astryx-app-shell") ?? document.body;
 128 |     return getComputedStyle(el).backgroundColor;
 129 |   });
 130 |   const lightBg = await bodyBg();
 131 | 
 132 |   await page.getByRole("button", { name: "Switch to dark mode" }).click();
 133 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-color-mode"))).toBe("dark");
 134 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
 135 |   const darkBg = await bodyBg();
 136 |   expect(darkBg).not.toBe(lightBg);
 137 | 
 138 |   await page.reload();
 139 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 140 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
 141 |   expect(await bodyBg()).toBe(darkBg);
 142 | 
 143 |   // Switching theme leaves color mode unchanged.
 144 |   await page.getByRole("button", { name: /Switch to Y2K theme/ }).click();
 145 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
 146 |   expect(await page.evaluate(() => localStorage.getItem("hk-color-mode"))).toBe("dark");
 147 |   expect(await page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
 148 | 
 149 |   // Switching mode leaves theme unchanged.
 150 |   await page.getByRole("button", { name: "Switch to light mode" }).click();
 151 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-color-mode"))).toBe("light");
 152 |   expect(await page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
 153 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("light");
 154 | 
 155 |   // Corrupted mode slug fails closed to light; other key (theme) preserved.
 156 |   await page.evaluate(() => { localStorage.setItem("hk-color-mode", "bogus"); });
 157 |   await page.reload();
 158 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 159 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("light");
 160 |   await expect(page.getByRole("button", { name: /Switch to Stone theme/ })).toBeVisible();
 161 | });
 162 | 
 163 | test("D5 corrupted theme slug fails closed to stone; other key preserved", async ({ page }) => {
 164 |   await page.evaluate(() => { localStorage.setItem("hk-color-mode", "dark"); localStorage.setItem("hk-theme", "bogus"); });
 165 |   await page.reload();
 166 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 167 |   // theme falls back to stone
 168 |   await expect(page.getByRole("button", { name: /Switch to Y2K theme/ })).toBeVisible();
 169 |   // mode 'dark' is still applied (other key preserved)
 170 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
 171 | });
 172 | 
 173 | test("D6#9 empty cart: Hold Bills heading fully visible at 390x844", async ({ page }) => {
 174 |   test.skip((page.viewportSize()?.width ?? 0) >= 1024, "mobile viewport witness");
 175 |   const heading = page.getByRole("heading", { name: "Held Bills (0/3)" });
 176 |   await expect(heading).toBeVisible();
 177 |   await heading.scrollIntoViewIfNeeded();
 178 |   const box = await heading.boundingBox();
 179 |   expect(box).not.toBeNull();
 180 |   expect(box!.y).toBeGreaterThanOrEqual(0);
 181 |   expect(box!.y + box!.height).toBeLessThanOrEqual(844);
 182 | });
 183 | 
 184 | test("D6#10 desktop inventory: nowrap header/price cells, table narrower than viewport, buttons >=44px", async ({ page }) => {
 185 |   test.skip((page.viewportSize()?.width ?? 0) < 1024, "desktop viewport witness");
 186 |   await page.goto("/inventory");
 187 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 188 |   const table = page.locator("table").first();
 189 |   await expect(table).toBeVisible();
 190 | 
 191 |   const headerWs = await table.locator("th").evaluateAll((els) => els.map((e) => getComputedStyle(e).whiteSpace));
 192 |   expect(headerWs.length).toBeGreaterThan(0);
 193 |   for (const ws of headerWs) expect(ws).toBe("nowrap");
 194 | 
 195 |   const priceWs = await table.locator("tbody tr td:nth-child(4)").evaluateAll((els) => els.map((e) => getComputedStyle(e).whiteSpace));
 196 |   expect(priceWs.length).toBeGreaterThan(0);
 197 |   for (const ws of priceWs) expect(ws).toBe("nowrap");
 198 | 
 199 |   const tableBox = await table.boundingBox();
 200 |   expect(tableBox).not.toBeNull();
 201 |   expect(tableBox!.width).toBeLessThan(1280);
 202 | 
 203 |   const buttons = table.getByRole("button", { name: /^(Restock|Edit|Details) / });
 204 |   const count = await buttons.count();
 205 |   expect(count).toBeGreaterThan(0);
 206 |   for (let i = 0; i < count; i += 1) {
 207 |     const btn = buttons.nth(i);
 208 |     await expect(btn).toBeVisible();
 209 |     const box = await btn.boundingBox();
 210 |     expect(box).not.toBeNull();
 211 |     expect(box!.height).toBeGreaterThanOrEqual(44);
 212 |   }
 213 | });
```

## apps/pos/tests/b09.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import {
   3 |   fyScopeKeyFromUtcMs, formatInvoiceNo, normalizeStoredInvoicePrefix,
   4 |   MockPosApi, MAX_INVOICE_SEQ_PER_FY,
   5 | } from "../src/services/posApi";
   6 | 
   7 | const fy = () => fyScopeKeyFromUtcMs(Date.now());
   8 | const invNo = (prefix = "INV", seq = 1) => formatInvoiceNo(prefix, fy(), seq);
   9 | 
  10 | async function resetPage(page: Page) {
  11 |   await page.goto("/");
  12 |   await page.evaluate(() => localStorage.clear());
  13 |   await page.reload();
  14 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  15 | }
  16 | 
  17 | test.beforeEach(async ({ page }) => { await resetPage(page); });
  18 | 
  19 | async function addTataSalt(page: Page) {
  20 |   await page.getByLabel(/Search products/).fill("Tata Salt");
  21 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  22 | }
  23 | 
  24 | // ---------- D1 round-off paise input ----------
  25 | 
  26 | test("D1 round-off manual paise: label + valid 50 / -50 / blocked 100 / 0.5 / abc", async ({ page }) => {
  27 |   await addTataSalt(page);
  28 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  29 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
  30 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toBeVisible();
  31 | 
  32 |   await page.getByLabel(/Round-off \(paise\)/).fill("50");
  33 |   await expect(page.getByText(/Round-off ₹0\.50/)).toBeVisible();
  34 | 
  35 |   await page.getByLabel(/Round-off \(paise\)/).fill("-50");
  36 |   await expect(page.getByText(/Round-off -₹0\.50/)).toBeVisible();
  37 | 
  38 |   await page.getByLabel(/Round-off \(paise\)/).fill("100");
  39 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  40 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
  41 | 
  42 |   await page.getByLabel(/Round-off \(paise\)/).fill("0.5");
  43 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  44 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
  45 | 
  46 |   await page.getByLabel(/Round-off \(paise\)/).fill("abc");
  47 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  48 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
  49 | });
  50 | 
  51 | test("D1 round-off 50 paise completes checkout, receipt shows ₹0.50 + Total ₹28.50", async ({ page }) => {
  52 |   await addTataSalt(page);
  53 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  54 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
  55 |   await page.getByLabel(/Round-off \(paise\)/).fill("50");
  56 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  57 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  58 |   await expect(page.getByText(/Round-off\s+₹0\.50/).first()).toBeVisible();
  59 |   await expect(page.getByText(/Total\s+₹28\.50/).first()).toBeVisible();
  60 | });
  61 | 
  62 | // ---------- D2 GST Incl. labels ----------
  63 | 
  64 | test("D2 receipt shows Incl. CGST / Incl. SGST labels", async ({ page }) => {
  65 |   await addTataSalt(page);
  66 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  67 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  68 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  69 |   await expect(page.getByText(/Incl\. CGST/).first()).toBeVisible();
  70 |   await expect(page.getByText(/Incl\. SGST/).first()).toBeVisible();
  71 | });
  72 | 
  73 | // ---------- D3 khata readable invoice number ----------
  74 | 
  75 | test("D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID", async ({ page }) => {
  76 |   await addTataSalt(page);
  77 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  78 |   await page.getByRole("combobox", { name: "Customer" }).click();
  79 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
  80 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
  81 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  82 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  83 |   await expect(page.getByText(/Invoice INV\/\d{2}-\d{2}\/AA01/)).toBeVisible();
  84 |   await page.getByRole("button", { name: "Khata", exact: true }).click();
  85 |   await page.getByRole("button", { name: /View khata for Ramesh Gupta/ }).click();
  86 |   await expect(page.getByText(/Invoice INV\/\d{2}-\d{2}\/AA01/)).toBeVisible();
  87 |   await expect(page.getByText(/Invoice [0-9a-f-]{36}/)).toHaveCount(0);
  88 | });
  89 | 
  90 | // ---------- D4 FY-scoped invoice numbering ----------
  91 | 
  92 | test("D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq", async ({ page }) => {
  93 |   await addTataSalt(page);
  94 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  95 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  96 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  97 |   await expect(page.getByText(new RegExp(`Invoice ${invNo()}`))).toBeVisible();
  98 |   await page.keyboard.press("Escape");
  99 |   await page.getByRole("button", { name: "New Bill" }).click();
 100 | 
 101 |   await addTataSalt(page);
 102 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 103 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 104 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 105 |   await expect(page.getByText(new RegExp(`Invoice ${invNo("INV", 2)}`))).toBeVisible();
 106 |   await page.keyboard.press("Escape");
 107 | 
 108 |   // Change prefix via localStorage + reload (avoids flaky Account drawer)
 109 |   await page.evaluate(() => {
 110 |     const raw = localStorage.getItem("hal-khata-pos-v1");
 111 |     const parsed = JSON.parse(raw);
 112 |     parsed.storeSettings.invoicePrefix = "RKSTO";
 113 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(parsed));
 114 |   });
 115 |   await page.reload();
 116 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 117 | 
 118 |   await addTataSalt(page);
 119 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 120 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 121 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 122 |   await expect(page.getByText(new RegExp(`Invoice ${invNo("RKSTO", 3)}`))).toBeVisible();
 123 | });
 124 | 
 125 | // ---------- D5 settings prefix live preview + save/reload ----------
 126 | 
 127 | test("D5 settings prefix preview INV/RKST/RKSTO + invalid rejected", async ({ page }) => {
 128 |   await page.getByRole("button", { name: "Account" }).click();
 129 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 130 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 131 |   const prefix = page.getByLabel(/Invoice Prefix/);
 132 |   await expect(prefix).toHaveValue("INV");
 133 |   await expect(page.getByText(new RegExp(`Preview: ${invNo("INV", 1)}`))).toBeVisible();
 134 | 
 135 |   await prefix.fill("rkst");
 136 |   await expect(page.getByText(new RegExp(`Preview: ${invNo("RKST", 1)}`))).toBeVisible();
 137 | 
 138 |   await prefix.fill("RKSTO");
 139 |   await page.getByRole("button", { name: "Save settings" }).click();
 140 |   await page.keyboard.press("Escape");
 141 | 
 142 |   await page.getByRole("button", { name: "Account" }).click();
 143 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 144 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 145 |   await expect(prefix).toHaveValue("RKSTO");
 146 |   await expect(page.getByText(new RegExp(`Preview: ${invNo("RKSTO", 1)}`))).toBeVisible();
 147 |   await page.keyboard.press("Escape");
 148 | 
 149 |   await page.getByRole("button", { name: "Account" }).click();
 150 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 151 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 152 |   await prefix.fill("BAD_PREFIX!");
 153 |   await page.getByRole("button", { name: "Save settings" }).click();
 154 |   await expect(page.getByText(/Invoice prefix must be 1-5 uppercase letters or digits/)).toBeVisible();
 155 | });
 156 | 
 157 | // ---------- H2: exhaustion must not mutate stock ----------
 158 | test("H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged", async () => {
 159 |   const map = new Map<string, string>();
 160 |   (globalThis as Record<string, unknown>).localStorage = {
 161 |     getItem: (k: string) => map.get(k) ?? null,
 162 |     setItem: (k: string, v: string) => { map.set(k, v); },
 163 |     removeItem: (k: string) => { map.delete(k); },
 164 |     clear: () => { map.clear(); },
 165 |   };
 166 |   try {
 167 |   const fyKey = fyScopeKeyFromUtcMs(Date.now());
 168 |   map.set("hal-khata-pos-v1", JSON.stringify({
 169 |     storeSettings: { invoicePrefix: "INV" },
 170 |     invoiceSequences: { [fyKey]: MAX_INVOICE_SEQ_PER_FY },
 171 |   }));
 172 |   const api = new MockPosApi();
 173 |   const created = await api.addProduct({
 174 |     name: "H2 Widget", sku: "H2-1", unit: "pcs", unitPricePaise: 1000, mrpPaise: 1000,
 175 |     gstRateBps: 0, stockQty: 5, lowThreshold: 0, costPaise: 500, imagePath: null, barcode: null,
 176 |   });
 177 |   expect(created.ok).toBe(true);
 178 |   await api.addToCart(created.ok ? created.value.id : "", 1);
 179 |   const res = await api.checkout({ paymentMode: "cash" });
 180 |   expect(res.ok).toBe(false);
 181 |   if (!res.ok) {
 182 |     expect(res.error.code).toBe("invoice_sequence_exhausted");
 183 |     expect(res.error.message).toBe("Invoice sequence exhausted for fiscal year");
 184 |   }
 185 |   const products = await api.listProducts();
 186 |   expect(products.ok && products.value[0].stockQty).toBe(5);
 187 |   const batches = await api.listProductBatches(created.ok ? created.value.id : "");
 188 |   expect(batches.ok && batches.value[0].qtyRemaining).toBe(5);
 189 |   const invoices = await api.listInvoices();
 190 |   expect(invoices.ok && invoices.value.length).toBe(0);
 191 |   } finally {
 192 |     map.clear();
 193 |   }
 194 | });
 195 | 
 196 | // ---------- D2 GST Incl. labels in WhatsApp share text ----------
 197 | 
 198 | test("D2 WhatsApp share text contains Incl. CGST / Incl. SGST", async ({ page }) => {
 199 |   await page.evaluate(() => {
 200 |     const w = window as unknown as { __copied?: string };
 201 |     w.__copied = "";
 202 |     Object.defineProperty(navigator, "clipboard", {
 203 |       configurable: true,
 204 |       value: { writeText: async (t: string) => { w.__copied = t; } },
 205 |     });
 206 |   });
 207 |   await addTataSalt(page);
 208 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 209 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 210 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 211 |   const invoiceText = await page.locator('text=/Invoice [A-Z0-9/]+/').first().textContent();
 212 |   const invoiceNo = invoiceText!.replace("Invoice ", "").trim();
 213 |   await page.getByRole("button", { name: "History", exact: true }).click();
 214 |   await page.getByRole("button", { name: new RegExp(`View ${invoiceNo}`) }).click();
 215 |   await page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${invoiceNo}`) }).click();
 216 |   await expect(page.getByText(/Invoice summary copied/).first()).toBeVisible();
 217 |   const copied = await page.evaluate(() => (window as unknown as { __copied?: string }).__copied ?? "");
 218 |   expect(copied).toContain("Incl. CGST");
 219 |   expect(copied).toContain("Incl. SGST");
 220 | });
```

## apps/pos/tests/bridge.spec.ts
```
   1 | import { expect, test } from "@playwright/test";
   2 | import { TauriPosApi } from "../src/services/posApi";
   3 | 
   4 | test("TauriPosApi maps all PosApi methods to command names and IPC payloads", async () => {
   5 |   const calls: Array<{ command: string; args: Record<string, unknown> }> = [];
   6 |   const snakeSettings = {
   7 |     id: "1", shop_name: "Hal-Khata", upi_id: "shop@okicici", phone: null,
   8 |     address: null, gstin: null, updated_at: "2026-01-01T00:00:00Z",
   9 |     invoice_prefix: "INV",
  10 |     printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
  11 |     paper_width_mm: 80, auto_print: true,
  12 |   };
  13 |   const snakeBatch = {
  14 |     id: "b1", product_id: "p1", batch_code: "TS1K-0001-B01", cost_price_paise: 2400,
  15 |     qty_received: 10, qty_remaining: 8, expiry_date: null, created_at: "2026-01-01T00:00:00Z",
  16 |   };
  17 |   // Rust extended structs are snake_case (b-03 spec §4.2).
  18 |   const snakeProduct = {
  19 |     id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
  20 |     unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
  21 |     stock_qty: 4, low_threshold: 1, cost_paise: 80,
  22 |     image_path: "product_images/p1.webp", barcode: "890111",
  23 |     updated_at: "2026-01-01T00:00:00Z", device_id: "local-device",
  24 |   };
  25 |   const snakeCartItem = {
  26 |     product_id: "p1", qty: 2, unit_price_paise: 100, batch_id: "b1", cost_price_paise: 80,
  27 |   };
  28 |   const snakeHeldBill = {
  29 |     id: "h1", label: "Table 1", items: [snakeCartItem], createdAt: "2026-01-01T00:00:00Z",
  30 |   };
  31 |   const snakeInvoice = {
  32 |     id: "inv1", invoice_no: "INV-0001", items: [snakeCartItem],
  33 |     subtotal_paise: 200, gst_paise: 10, cgst_paise: 5, sgst_paise: 5,
  34 |     total_paise: 210, round_off_paise: 0, discount_paise: 0,
  35 |     payment_mode: "cash", created_at: "2026-01-01T00:00:00Z",
  36 |   };
  37 |   const okVal = (value: unknown) => ({ ok: true, value });
  38 |   const invokeStub = async <T>(
  39 |     command: string,
  40 |     args?: Record<string, unknown>,
  41 |   ): Promise<T> => {
  42 |     calls.push({ command, args: args ?? {} });
  43 |     switch (command) {
  44 |       case "store_settings_get":
  45 |       case "store_settings_update":
  46 |         return okVal(snakeSettings) as T;
  47 |       case "bulk_import_products":
  48 |         return okVal({ imported: 1, errors: [] }) as T;
  49 |       case "save_product_image":
  50 |         return okVal("product_images/p1.webp") as T;
  51 |       case "list_product_batches":
  52 |         return okVal([snakeBatch]) as T;
  53 |       case "resolve_scan_code":
  54 |         return okVal({
  55 |           type: "batch", productId: "p1", productName: "Tata Salt 1kg",
  56 |           sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
  57 |         }) as T;
  58 |       case "product_list":
  59 |         return okVal([snakeProduct]) as T;
  60 |       case "product_add":
  61 |       case "product_update":
  62 |       case "product_get":
  63 |       case "stock_in":
  64 |         return okVal(
  65 |           command === "product_get" ? snakeProduct : snakeProduct,
  66 |         ) as T;
  67 |       case "cart_list":
  68 |       case "cart_add":
  69 |       case "cart_update":
  70 |       case "cart_remove":
  71 |         return okVal([snakeCartItem]) as T;
  72 |       case "held_bill_list":
  73 |         return okVal([snakeHeldBill]) as T;
  74 |       case "held_bill_hold":
  75 |       case "held_bill_recall":
  76 |         return okVal(snakeHeldBill) as T;
  77 |       case "checkout":
  78 |         return okVal(snakeInvoice) as T;
  79 |       case "list_printers":
  80 |         return okVal([{
  81 |           id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
  82 |           address: "00:11:22:33:44:55", paperWidth: 58,
  83 |         }]) as T;
  84 |       case "print_receipt":
  85 |       case "print_test_receipt":
  86 |         return okVal({ success: true, message: null }) as T;
  87 |       default:
  88 |         return okVal(undefined) as T;
  89 |     }
  90 |   };
  91 |   const api = new TauriPosApi(invokeStub);
  92 |   const product = {
  93 |     name: "Tea",
  94 |     sku: "tea",
  95 |     unit: "pcs" as const,
  96 |     unitPricePaise: 100,
  97 |     mrpPaise: 120,
  98 |     gstRateBps: 500 as const,
  99 |     stockQty: 4,
 100 |     lowThreshold: 1,
 101 |     costPaise: 80,
 102 |     imagePath: "product_images/p1.webp",
 103 |     barcode: "890111",
 104 |   };
 105 |   const patch = { unitPricePaise: 90, barcode: "890222" };
 106 |   const input = { paymentMode: "cash" as const, roundOffPaise: -1 };
 107 | 
 108 |   const importItem = {
 109 |     name: "Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
 110 |     unit: "pcs" as const, gstRatePercent: 5 as const, barcode: "IMP-1",
 111 |   };
 112 |   const results = await Promise.all([
 113 |     api.listProducts(),
 114 |     api.addProduct(product),
 115 |     api.updateProduct("p1", patch),
 116 |     api.getProduct("p1"),
 117 |     api.stockIn("p1", 2),
 118 |     api.listCustomers(),
 119 |     api.recordPayment("c1", 100, "note"),
 120 |     api.listKhata("c1"),
 121 |     api.listCart(),
 122 |     api.addToCart("p1", 2),
 123 |     api.updateCartItem("p1", 3),
 124 |     api.removeCartItem("p1"),
 125 |     api.clearCart(),
 126 |     api.listHeldBills(),
 127 |     api.holdBill("Table 1"),
 128 |     api.recallHeldBill("h1"),
 129 |     api.deleteHeldBill("h1"),
 130 |     api.checkout(input),
 131 |     api.listInsights(),
 132 |     api.getStoreSettings(),
 133 |     api.updateStoreSettings({ shopName: "Hal-Khata", upiId: "shop@okicici" }),
 134 |     api.bulkImportProducts([importItem]),
 135 |     api.saveProductImage("p1", "aGVsbG8="),
 136 |     api.listProductBatches("p1"),
 137 |     api.resolveScanCode("TS1K-0001-B01"),
 138 |     api.listPrinters(),
 139 |     api.printReceipt("inv1"),
 140 |     api.printTestReceipt(),
 141 |     api.updateStoreSettings({ hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true } }),
 142 |     api.addToCart("p1", 1, "b1"),
 143 |   ]);
 144 | 
 145 |   // Extended-struct mappers: snake_case (Rust) -> camelCase (TS), §4.2 fields.
 146 |   const camelProduct = {
 147 |     id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
 148 |     unitPricePaise: 100, mrpPaise: 120, gstRateBps: 500,
 149 |     stockQty: 4, lowThreshold: 1, costPaise: 80,
 150 |     imagePath: "product_images/p1.webp", barcode: "890111",
 151 |   };
 152 |   const listRes = results[0];
 153 |   expect(listRes.ok && listRes.value).toEqual([camelProduct]);
 154 |   const addRes = results[1];
 155 |   expect(addRes.ok && addRes.value).toEqual(camelProduct);
 156 |   const cartRes = results[8];
 157 |   expect(cartRes.ok && cartRes.value).toEqual([
 158 |     { productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 },
 159 |   ]);
 160 |   const heldRes = results[13];
 161 |   expect(heldRes.ok && heldRes.value).toEqual([{
 162 |     id: "h1", label: "Table 1",
 163 |     items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
 164 |     createdAt: "2026-01-01T00:00:00Z",
 165 |   }]);
 166 |   const invRes = results[17];
 167 |   expect(invRes.ok && invRes.value).toEqual({
 168 |     id: "inv1", invoiceNo: "INV-0001",
 169 |     items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
 170 |     subtotalPaise: 200, gstPaise: 10, cgstPaise: 5, sgstPaise: 5,
 171 |     totalPaise: 210, roundOffPaise: 0, discountPaise: 0,
 172 |     paymentMode: "cash", createdAt: "2026-01-01T00:00:00Z",
 173 |   });
 174 | 
 175 |   // snake_case (Rust) -> camelCase (TS) mapping for the 6 new methods.
 176 |   const settingsRes = results[19];
 177 |   expect(settingsRes.ok && settingsRes.value).toEqual({
 178 |     id: "1", shopName: "Hal-Khata", upiId: "shop@okicici", phone: null,
 179 |     address: null, gstin: null, updatedAt: "2026-01-01T00:00:00Z", invoicePrefix: "INV",
 180 |     hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true },
 181 |     roundOffMode: "customer", round_off_mode: "customer",
 182 |     googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
 183 |   });
 184 |   const importRes = results[21];
 185 |   expect(importRes.ok && importRes.value).toEqual({ imported: 1, errors: [] });
 186 |   const batchesRes = results[23];
 187 |   expect(batchesRes.ok && batchesRes.value).toEqual([{
 188 |     id: "b1", productId: "p1", batchCode: "TS1K-0001-B01", costPricePaise: 2400,
 189 |     qtyReceived: 10, qtyRemaining: 8, expiryDate: null, createdAt: "2026-01-01T00:00:00Z",
 190 |   }]);
 191 |   // b-04 printer IPC: camelCase wire passes through 1:1.
 192 |   const printersRes = results[25];
 193 |   expect(printersRes.ok && printersRes.value).toEqual([{
 194 |     id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
 195 |     address: "00:11:22:33:44:55", paperWidth: 58,
 196 |   }]);
 197 |   const printRes = results[26];
 198 |   expect(printRes.ok && printRes.value).toEqual({ success: true, message: null });
 199 |   const testPrintRes = results[27];
 200 |   expect(testPrintRes.ok && testPrintRes.value).toEqual({ success: true, message: null });
 201 |   const hwSettingsRes = results[28];
 202 |   expect(hwSettingsRes.ok && hwSettingsRes.value.hardware).toEqual({
 203 |     printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true,
 204 |   });
 205 |   const scanRes = results[24];
 206 |   expect(scanRes.ok && scanRes.value).toEqual({
 207 |     type: "batch", productId: "p1", productName: "Tata Salt 1kg",
 208 |     sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
 209 |   });
 210 | 
 211 |   expect(calls).toEqual([
 212 |     { command: "product_list", args: {} },
 213 |     {
 214 |       command: "product_add",
 215 |       args: {
 216 |         p: {
 217 |           name: "Tea", sku: "tea", unit: "pcs",
 218 |           unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
 219 |           stock_qty: 4, low_threshold: 1, cost_paise: 80, barcode: "890111",
 220 |         },
 221 |       },
 222 |     },
 223 |     {
 224 |       command: "product_update",
 225 |       args: { id: "p1", patch: { unit_price_paise: 90, barcode: "890222" } },
 226 |     },
 227 |     { command: "product_get", args: { id: "p1" } },
 228 |     { command: "stock_in", args: { productId: "p1", qty: 2 } },
 229 |     { command: "customer_list", args: {} },
 230 |     { command: "payment_record", args: { customerId: "c1", amountPaise: 100, note: "note" } },
 231 |     { command: "khata_list", args: { customerId: "c1" } },
 232 |     { command: "cart_list", args: {} },
 233 |     { command: "cart_add", args: { productId: "p1", qty: 2, batchId: null } },
 234 |     { command: "cart_update", args: { productId: "p1", qty: 3 } },
 235 |     { command: "cart_remove", args: { productId: "p1" } },
 236 |     { command: "cart_clear", args: {} },
 237 |     { command: "held_bill_list", args: {} },
 238 |     { command: "held_bill_hold", args: { label: "Table 1", customerId: null } },
 239 |     { command: "held_bill_recall", args: { id: "h1" } },
 240 |     { command: "held_bill_delete", args: { id: "h1" } },
 241 |     { command: "checkout", args: { input } },
 242 |     { command: "insights_list", args: {} },
 243 |     { command: "store_settings_get", args: {} },
 244 |     { command: "store_settings_update", args: { input: { shop_name: "Hal-Khata", upi_id: "shop@okicici" } } },
 245 |     {
 246 |       command: "bulk_import_products",
 247 |       args: {
 248 |         items: [{
 249 |           name: "Tea 250g", selling_price_rupees: 28.5, cost_price_rupees: 24, stock_qty: 40,
 250 |           unit: "pcs", gst_rate_percent: 5, barcode: "IMP-1",
 251 |         }],
 252 |       },
 253 |     },
 254 |     { command: "save_product_image", args: { productId: "p1", base64Webp: "aGVsbG8=" } },
 255 |     { command: "list_product_batches", args: { productId: "p1" } },
 256 |     { command: "resolve_scan_code", args: { code: "TS1K-0001-B01" } },
 257 |     { command: "list_printers", args: {} },
 258 |     { command: "print_receipt", args: { invoiceId: "inv1" } },
 259 |     { command: "print_test_receipt", args: {} },
 260 |     {
 261 |       command: "store_settings_update",
 262 |       args: {
 263 |         input: {
 264 |           printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
 265 |           paper_width_mm: 80, auto_print: true,
 266 |         },
 267 |       },
 268 |     },
 269 |     { command: "cart_add", args: { productId: "p1", qty: 1, batchId: "b1" } },
 270 |   ]);
 271 | });
```

## apps/pos/tests/pos.spec.ts
```
   1 | import { test, expect } from "@playwright/test";
   2 | 
   3 | test.beforeEach(async ({ page }) => {
   4 |   await page.goto("/");
   5 |   await page.evaluate(() => localStorage.clear());
   6 |   await page.reload();
   7 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
   8 | });
   9 | 
  10 | async function addProduct(page: import("@playwright/test").Page, search: string, name: string) {
  11 |   await page.getByLabel(/Search products/).fill(search);
  12 |   await page.getByRole("button", { name: `Add ${name}` }).click();
  13 | }
  14 | 
  15 | test("checkout cash shows 58mm receipt with CGST/SGST", async ({ page }) => {
  16 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  17 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  18 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  19 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  20 |   await expect(page.getByText(/Total\s+₹28\.00/)).toBeVisible();
  21 | });
  22 | 
  23 | test("held-bill switching: hold then recall restores cart", async ({ page }) => {
  24 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  25 |   await page.getByRole("button", { name: "Hold bill" }).click();
  26 |   await expect(page.getByRole("button", { name: "Recall Held 1" })).toBeVisible();
  27 |   await addProduct(page, "Sugar", "Sugar 1kg");
  28 |   await page.getByRole("button", { name: "Recall Held 1" }).click();
  29 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
  30 | });
  31 | 
  32 | test("khata credit checkout then partial repayment reduces balance", async ({ page }) => {
  33 |   await page.goto("/customers");
  34 |   await expect(page.getByText(/Balance ₹2450\.00/)).toBeVisible();
  35 | 
  36 |   await page.goto("/bill");
  37 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  38 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  39 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
  40 |   await page.getByRole("combobox", { name: "Customer" }).click();
  41 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
  42 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  43 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  44 | 
  45 |   await page.goto("/customers");
  46 |   await expect(page.getByText(/Balance ₹2478\.00/)).toBeVisible();
  47 |   await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
  48 |   await page.getByLabel(/Amount/).fill("100");
  49 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
  50 |   await expect(page.getByText(/Balance ₹2378\.00/)).toBeVisible();
  51 | });
  52 | 
  53 | test("restock updates inventory and insights reflect a sale", async ({ page }) => {
  54 |   await page.goto("/inventory");
  55 |   await page.getByRole("button", { name: "Restock Tata Salt 1kg" }).click();
  56 |   await page.getByLabel(/Quantity to add/).fill("10");
  57 |   await page.getByRole("button", { name: "Stock in", exact: true }).click();
  58 |   await expect(page.getByText(/130 pcs/).first()).toBeVisible();
  59 | 
  60 |   await page.goto("/bill");
  61 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  62 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  63 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  64 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  65 | 
  66 |   await page.goto("/insights");
  67 |   await expect(page.getByRole("heading", { name: "Fast Movers" })).toBeVisible();
  68 |   await expect(page.getByText(/Revenue ₹28\.00/).first()).toBeVisible();
  69 |   await expect(page.getByRole("heading", { name: "Reorder Alerts" })).toBeVisible();
  70 | });
  71 | 
  72 | test("insights renders — for a zero-velocity (daysLeft null) product", async ({ page }) => {
  73 |   await page.goto("/insights");
  74 |   await expect(page.getByRole("heading", { name: "Reorder Alerts" })).toBeVisible();
  75 |   await expect(page.getByText(/Days left: —/).first()).toBeVisible();
  76 | });
  77 | 
  78 | test("UI shows inline feedback when recordPayment returns invalid_amount", async ({ page }) => {
  79 |   await page.goto("/customers");
  80 |   await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
  81 |   await page.getByLabel(/Amount/).fill("0");
  82 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
  83 |   await expect(page.getByText(/amountPaise must be greater than 0/).first()).toBeVisible();
  84 | });
  85 | 
  86 | test("UI shows inline feedback when holdBill returns max_held_bills", async ({ page }) => {
  87 |   for (let i = 0; i < 3; i++) {
  88 |     await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  89 |     await page.getByRole("button", { name: "Hold bill" }).click();
  90 |     await expect(page.getByRole("button", { name: `Recall Held ${i + 1}` })).toBeVisible();
  91 |   }
  92 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  93 |   await page.getByRole("button", { name: "Hold bill" }).click();
  94 |   await expect(page.getByText(/Maximum held bills reached \(3\)/)).toBeVisible();
  95 | });
  96 | 
  97 | test("tap targets >=44px, sticky checkout bar, and responsive layout across screens", async ({ page }) => {
  98 |   const viewport = page.viewportSize();
  99 |   const isMobile = (viewport?.width ?? 1280) < 768;
 100 |   const viewportHeight = viewport?.height ?? 800;
 101 |   async function expectMin44(locator: import("@playwright/test").Locator, label: string) {
 102 |     await expect(locator, label).toBeVisible();
 103 |     const box = await locator.boundingBox();
 104 |     expect(box, `${label} boundingBox`).not.toBeNull();
 105 |     expect(box!.width, `${label} width`).toBeGreaterThanOrEqual(44);
 106 |     expect(box!.height, `${label} height`).toBeGreaterThanOrEqual(44);
 107 |     return box!;
 108 |   }
 109 | 
 110 |   // /bill: quantity steppers, sticky bottom checkout bar, held-bill tab, payment selectors.
 111 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 112 |   await expectMin44(page.getByRole("button", { name: /Increase quantity of Tata Salt/ }), "increase stepper");
 113 |   await expectMin44(page.getByRole("button", { name: /Decrease quantity of Tata Salt/ }), "decrease stepper");
 114 |   await expect(page.getByText(/₹28\.00 • 1 item/)).toBeVisible();
 115 |   const checkoutBox = await expectMin44(page.getByRole("button", { name: "Checkout", exact: true }), "checkout CTA");
 116 |   expect(checkoutBox.y + checkoutBox.height).toBeLessThanOrEqual(viewportHeight);
 117 | 
 118 |   await page.getByRole("button", { name: "Hold bill" }).click();
 119 |   await expectMin44(page.getByRole("button", { name: "Recall Held 1" }), "held bill tab");
 120 |   await page.getByRole("button", { name: "Recall Held 1" }).click();
 121 | 
 122 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 123 |   await expectMin44(page.getByRole("button", { name: "Cash", exact: true }), "Cash selector");
 124 |   await expectMin44(page.getByRole("button", { name: "UPI", exact: true }), "UPI selector");
 125 |   await expectMin44(page.getByRole("button", { name: "Credit-Khata", exact: true }), "Khata selector");
 126 |   await page.keyboard.press("Escape");
 127 | 
 128 |   // /inventory: mobile stacked rows (no table) vs desktop table.
 129 |   await page.goto("/inventory");
 130 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 131 |   if (isMobile) {
 132 |     await expect(page.locator("table")).toHaveCount(0);
 133 |     await expectMin44(page.getByRole("button", { name: "Restock Tata Salt 1kg" }), "restock button");
 134 |   } else {
 135 |     await expect(page.locator("table").first()).toBeVisible();
 136 |   }
 137 | 
 138 |   // /insights and /customers headings + primary control tap target.
 139 |   await page.goto("/insights");
 140 |   await expect(page.getByRole("heading", { name: "Insights" })).toBeVisible();
 141 |   await page.goto("/customers");
 142 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 143 |   await expectMin44(page.getByRole("button", { name: "Record payment for Ramesh Gupta" }), "record payment button");
 144 | });
 145 | 
 146 | test("UPI checkout with discount and round-off shows adjusted receipt total", async ({ page }) => {
 147 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 148 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 149 |   await page.getByRole("button", { name: "UPI", exact: true }).click();
 150 |   await page.getByLabel(/Discount/).fill("3");
 151 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
 152 |   await page.getByLabel(/Round-off/).fill("50");
 153 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 154 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 155 |   await expect(page.getByText(/Total\s+₹25\.50/)).toBeVisible();
 156 |   await expect(page.getByText(/Payment\s+upi/)).toBeVisible();
 157 | });
 158 | 
 159 | test("Add/Edit Product UI flows create and rename a product", async ({ page }) => {
 160 |   await page.goto("/inventory");
 161 |   await page.getByRole("button", { name: "Add product" }).click();
 162 |   await page.getByLabel(/Product name/).fill("UI Added Widget");
 163 |   await page.getByLabel(/Selling price/).fill("10");
 164 |   await page.getByLabel(/MRP/).fill("12");
 165 |   await page.getByLabel(/Cost/).fill("6");
 166 |   await page.getByLabel(/Stock qty/).fill("5");
 167 |   await page.getByLabel(/Low threshold/).fill("1");
 168 |   await page.getByRole("button", { name: "Save product" }).click();
 169 |   await expect(page.getByText(/UI Added Widget/).first()).toBeVisible();
 170 | 
 171 |   await page.getByRole("button", { name: "Edit UI Added Widget" }).click();
 172 |   await page.getByLabel(/Product name/).fill("UI Edited Widget");
 173 |   await page.getByRole("button", { name: "Save product" }).click();
 174 |   await expect(page.getByText(/UI Edited Widget/).first()).toBeVisible();
 175 |   await expect(page.getByText(/UI Added Widget/)).toHaveCount(0);
 176 | });
```

## apps/pos/tests/property.spec.ts
```
   1 | import { test, expect } from "@playwright/test";
   2 | import fc from "fast-check";
   3 | import {
   4 |   MockPosApi, previewInvoiceTotals, lineGrossPaise, lineGstPaiseFor,
   5 |   type Product, type CartItem,
   6 | } from "../src/services/posApi";
   7 | 
   8 | const GST = [0, 500, 1200, 1800, 2800] as const;
   9 | 
  10 | // Fresh isolated MockPosApi state per test via the localStorage seam
  11 | // (storageGet prefers localStorage when present, so a fresh fake reseeds).
  12 | function freshApi() {
  13 |   const map = new Map<string, string>();
  14 |   const fake = {
  15 |     getItem: (k: string) => map.get(k) ?? null,
  16 |     setItem: (k: string, v: string) => { map.set(k, v); },
  17 |     removeItem: (k: string) => { map.delete(k); },
  18 |     clear: () => { map.clear(); },
  19 |   };
  20 |   (globalThis as Record<string, unknown>).localStorage = fake;
  21 |   return { api: new MockPosApi(), storage: fake, map };
  22 | }
  23 | 
  24 | const fractionalQty = fc.float({ min: Math.fround(0.25), max: 50, noNaN: true }).filter((v) => !Number.isInteger(v));
  25 | const productArb: fc.Arbitrary<Product> = fc.record({
  26 |   id: fc.integer({ min: 0, max: 1_000_000 }).map((n) => `prop-${n}`),
  27 |   name: fc.string({ minLength: 1, maxLength: 20 }),
  28 |   sku: fc.string({ minLength: 1, maxLength: 10 }),
  29 |   unit: fc.constantFrom("pcs" as const, "kg" as const, "g" as const, "ltr" as const),
  30 |   unitPricePaise: fc.integer({ min: 0, max: 1_000_000 }),
  31 |   gstRateBps: fc.constantFrom(...GST),
  32 |   stockQty: fc.integer({ min: 0, max: 1000 }),
  33 |   lowThreshold: fc.integer({ min: 0, max: 100 }),
  34 |   costPaise: fc.integer({ min: 0, max: 1_000_000 }),
  35 | }).map((p) => ({ ...p, mrpPaise: p.unitPricePaise + 100 }));
  36 | 
  37 | test("locked paise formulas hold for arbitrary carts", async () => {
  38 |   fc.assert(fc.property(
  39 |     fc.array(productArb, { maxLength: 8 }),
  40 |     fc.array(fc.record({
  41 |       qty: fc.float({ min: Math.fround(0.01), max: 100, noNaN: true }),
  42 |       discountPaise: fc.integer({ min: 0, max: 500000 }),
  43 |       roundOffPaise: fc.integer({ min: -1000, max: 1000 }),
  44 |     }), { maxLength: 8 }),
  45 |     (products, lines) => {
  46 |       const seen = new Set<string>();
  47 |       const items: CartItem[] = [];
  48 |       for (const [i, line] of lines.entries()) {
  49 |         const p = products[i % Math.max(1, products.length)];
  50 |         if (!p || seen.has(p.id)) continue;
  51 |         seen.add(p.id);
  52 |         items.push({ productId: p.id, qty: line.qty, unitPricePaise: p.unitPricePaise });
  53 |       }
  54 |       const discountPaise = lines[0]?.discountPaise ?? 0;
  55 |       const roundOffPaise = lines[0]?.roundOffPaise ?? 0;
  56 |       const t = previewInvoiceTotals(items, products, discountPaise, roundOffPaise);
  57 |       let subtotal = 0; let gst = 0;
  58 |       for (const item of items) {
  59 |         const p = products.find((x) => x.id === item.productId)!;
  60 |         const gross = Math.round(item.unitPricePaise * item.qty);
  61 |         expect(lineGrossPaise(item)).toBe(gross);
  62 |         expect(lineGstPaiseFor(gross, p.gstRateBps)).toBe(Math.round((gross * p.gstRateBps) / (10000 + p.gstRateBps)));
  63 |         subtotal += gross;
  64 |         gst += lineGstPaiseFor(gross, p.gstRateBps);
  65 |       }
  66 |       expect(t.subtotalPaise).toBe(subtotal);
  67 |       expect(t.gstPaise).toBe(gst);
  68 |       expect(t.cgstPaise + t.sgstPaise).toBe(t.gstPaise);
  69 |       expect(t.cgstPaise).toBe(Math.floor(t.gstPaise / 2));
  70 |       expect(t.totalPaise).toBe(Math.max(0, subtotal - discountPaise + roundOffPaise));
  71 |       expect(t.totalPaise).toBeGreaterThanOrEqual(0);
  72 |     },
  73 |   ), { numRuns: 200 });
  74 | });
  75 | 
  76 | test("MockPosApi checkout invariants hold for arbitrary valid sales", async () => {
  77 |   const api = new MockPosApi();
  78 |   await fc.assert(fc.asyncProperty(
  79 |     fc.record({
  80 |       price: fc.integer({ min: 1, max: 100000 }),
  81 |       gstRateBps: fc.constantFrom(...GST),
  82 |       qty: fc.integer({ min: 1, max: 20 }),
  83 |       discountPaise: fc.integer({ min: 0, max: 5000 }),
  84 |       roundOffPaise: fc.integer({ min: -99, max: 99 }),
  85 |     }),
  86 |     async (sale) => {
  87 |       const created = await api.addProduct({
  88 |         name: "Prop Item", sku: `PROP-${sale.price}-${sale.qty}-${sale.gstRateBps}`,
  89 |         unit: "pcs", unitPricePaise: sale.price, mrpPaise: sale.price,
  90 |         gstRateBps: sale.gstRateBps, stockQty: 1000, lowThreshold: 1,
  91 |         costPaise: Math.min(sale.price, 1000),
  92 |       });
  93 |       expect(created.ok).toBe(true);
  94 |       if (!created.ok) return;
  95 |       const added = await api.addToCart(created.value.id, sale.qty);
  96 |       expect(added.ok).toBe(true);
  97 |       const inv = await api.checkout({ paymentMode: "cash", discountPaise: sale.discountPaise, roundOffPaise: sale.roundOffPaise });
  98 |       const gross = Math.round(sale.price * sale.qty);
  99 |       // b-03.1 airlocks: discount > subtotal or negative total -> invalid_amount.
 100 |       if (sale.discountPaise > gross || gross - sale.discountPaise + sale.roundOffPaise < 0) {
 101 |         expect(inv.ok).toBe(false);
 102 |         if (!inv.ok) expect(inv.error.code).toBe("invalid_amount");
 103 |         await api.clearCart();
 104 |         return;
 105 |       }
 106 |       expect(inv.ok).toBe(true);
 107 |       if (!inv.ok) return;
 108 |       const gst = Math.round((gross * sale.gstRateBps) / (10000 + sale.gstRateBps));
 109 |       expect(inv.value.subtotalPaise).toBe(gross);
 110 |       expect(inv.value.gstPaise).toBe(gst);
 111 |       expect(inv.value.cgstPaise + inv.value.sgstPaise).toBe(inv.value.gstPaise);
 112 |       expect(inv.value.totalPaise).toBe(gross - sale.discountPaise + sale.roundOffPaise);
 113 |     },
 114 |   ), { numRuns: 50 });
 115 | });
 116 | 
 117 | test("MockPosApi rejects invalid paise and empty-cart checkout without throwing", async () => {
 118 |   const api = new MockPosApi();
 119 |   const bad = await api.recordPayment("c-1", 10.5);
 120 |   expect(bad.ok).toBe(false);
 121 |   if (!bad.ok) expect(bad.error.code).toBe("invalid_amount");
 122 |   const empty = await api.checkout({ paymentMode: "cash" });
 123 |   expect(empty.ok).toBe(false);
 124 |   if (!empty.ok) expect(empty.error.code).toBe("empty_cart");
 125 |   const hold = await api.holdBill("Empty");
 126 |   expect(hold.ok).toBe(false);
 127 |   if (!hold.ok) expect(hold.error.code).toBe("empty_cart");
 128 | });
 129 | 
 130 | test("qty rules: pcs rejects fractional, kg/g/ltr accept fractional (fast-check)", async () => {
 131 |   await fc.assert(fc.asyncProperty(
 132 |     fc.constantFrom("kg" as const, "g" as const, "ltr" as const),
 133 |     fractionalQty,
 134 |     async (unit, qty) => {
 135 |       const { api } = freshApi();
 136 |       const seeded = await api.listProducts();
 137 |       expect(seeded.ok).toBe(true);
 138 |       if (!seeded.ok) return;
 139 |       let product = seeded.value.find((p) => p.unit === unit);
 140 |       if (!product) {
 141 |         const created = await api.addProduct({
 142 |           name: `Qty ${unit}`, sku: `QTY-${unit}`, unit, unitPricePaise: 1000, mrpPaise: 1000,
 143 |           gstRateBps: 0, stockQty: 10000, lowThreshold: 0, costPaise: 500,
 144 |         });
 145 |         expect(created.ok).toBe(true);
 146 |         if (!created.ok) return;
 147 |         product = created.value;
 148 |       }
 149 |       const added = await api.addToCart(product.id, qty);
 150 |       expect(added.ok).toBe(true);
 151 |       const stocked = await api.stockIn(product.id, qty);
 152 |       expect(stocked.ok).toBe(true);
 153 |       // pcs rejects fractional qty on cart add, cart update, and stock-in.
 154 |       const pcs = seeded.value.find((p) => p.unit === "pcs")!;
 155 |       expect((await api.addToCart(pcs.id, qty)).ok).toBe(false);
 156 |       const badAdd = await api.addToCart(pcs.id, qty);
 157 |       if (!badAdd.ok) expect(badAdd.error.code).toBe("invalid_qty");
 158 |       await api.addToCart(pcs.id, 1);
 159 |       const badUpdate = await api.updateCartItem(pcs.id, qty);
 160 |       expect(badUpdate.ok).toBe(false);
 161 |       if (!badUpdate.ok) expect(badUpdate.error.code).toBe("invalid_qty");
 162 |       const badStock = await api.stockIn(pcs.id, qty);
 163 |       expect(badStock.ok).toBe(false);
 164 |       if (!badStock.ok) expect(badStock.error.code).toBe("invalid_qty");
 165 |     },
 166 |   ), { numRuns: 30 });
 167 | });
 168 | 
 169 | test("unitPricePaise > mrpPaise rejected on addProduct and updateProduct (fast-check)", async () => {
 170 |   const { api } = freshApi();
 171 |   await fc.assert(fc.asyncProperty(
 172 |     fc.integer({ min: 1, max: 500000 }),
 173 |     fc.integer({ min: 1, max: 500000 }),
 174 |     async (price, over) => {
 175 |       const badAdd = await api.addProduct({
 176 |         name: "Over MRP", sku: "OVER-MRP", unit: "pcs",
 177 |         unitPricePaise: price + over, mrpPaise: price, gstRateBps: 1200,
 178 |         stockQty: 1, lowThreshold: 0, costPaise: 1,
 179 |       });
 180 |       expect(badAdd.ok).toBe(false);
 181 |       if (!badAdd.ok) expect(badAdd.error.code).toBe("invalid_amount");
 182 |     },
 183 |   ), { numRuns: 30 });
 184 |   const created = await api.addProduct({
 185 |     name: "Patch Me", sku: "PATCH-ME", unit: "pcs",
 186 |     unitPricePaise: 10000, mrpPaise: 12000, gstRateBps: 0, stockQty: 5, lowThreshold: 1, costPaise: 5000,
 187 |   });
 188 |   expect(created.ok).toBe(true);
 189 |   if (!created.ok) return;
 190 |   await fc.assert(fc.asyncProperty(
 191 |     fc.integer({ min: 1, max: 500000 }),
 192 |     async (over) => {
 193 |       const badPrice = await api.updateProduct(created.value.id, { unitPricePaise: 12000 + over });
 194 |       expect(badPrice.ok).toBe(false);
 195 |       if (!badPrice.ok) expect(badPrice.error.code).toBe("invalid_amount");
 196 |       const badMrp = await api.updateProduct(created.value.id, { mrpPaise: 10000 - 1 });
 197 |       expect(badMrp.ok).toBe(false);
 198 |       if (!badMrp.ok) expect(badMrp.error.code).toBe("invalid_amount");
 199 |       void over;
 200 |     },
 201 |   ), { numRuns: 20 });
 202 | });
 203 | 
 204 | test("signed roundOffPaise accepted (negative/zero/positive), discountPaise < 0 rejected (fast-check)", async () => {
 205 |   const { api } = freshApi();
 206 |   const created = await api.addProduct({
 207 |     name: "RoundOff Item", sku: "RO-1", unit: "pcs",
 208 |     unitPricePaise: 100000, mrpPaise: 100000, gstRateBps: 0, stockQty: 100, lowThreshold: 0, costPaise: 1,
 209 |   });
 210 |   expect(created.ok).toBe(true);
 211 |   if (!created.ok) return;
 212 |   const id = created.value.id;
 213 |   await fc.assert(fc.asyncProperty(
 214 |     fc.record({
 215 |       roundOffPaise: fc.integer({ min: -100000, max: 100000 }),
 216 |       negDiscount: fc.integer({ min: -100000, max: -1 }),
 217 |     }),
 218 |     async ({ roundOffPaise, negDiscount }) => {
 219 |       expect((await api.addToCart(id, 1)).ok).toBe(true);
 220 |       const badDiscount = await api.checkout({ paymentMode: "cash", discountPaise: negDiscount });
 221 |       expect(badDiscount.ok).toBe(false);
 222 |       if (!badDiscount.ok) expect(badDiscount.error.code).toBe("invalid_amount");
 223 |       const nonSafe = await api.checkout({ paymentMode: "cash", roundOffPaise: Number.MAX_SAFE_INTEGER + 1 });
 224 |       expect(nonSafe.ok).toBe(false);
 225 |       if (!nonSafe.ok) expect(nonSafe.error.code).toBe("invalid_amount");
 226 |       const fractional = await api.checkout({ paymentMode: "cash", roundOffPaise: 1.5 });
 227 |       expect(fractional.ok).toBe(false);
 228 |       if (!fractional.ok) expect(fractional.error.code).toBe("invalid_amount");
 229 |       const inv = await api.checkout({ paymentMode: "cash", roundOffPaise });
 230 |       // b-03.1 D4: only |roundOffPaise| <= 99 is accepted.
 231 |       if (Math.abs(roundOffPaise) <= 99) {
 232 |         expect(inv.ok).toBe(true);
 233 |         if (inv.ok) expect(inv.value.totalPaise).toBe(100000 + roundOffPaise);
 234 |       } else {
 235 |         expect(inv.ok).toBe(false);
 236 |         if (!inv.ok) expect(inv.error.code).toBe("invalid_amount");
 237 |         await api.clearCart();
 238 |       }
 239 |     },
 240 |   ), { numRuns: 30 });
 241 |   // Explicit zero round-off.
 242 |   expect((await api.addToCart(id, 1)).ok).toBe(true);
 243 |   const zero = await api.checkout({ paymentMode: "cash", roundOffPaise: 0 });
 244 |   expect(zero.ok).toBe(true);
 245 |   if (zero.ok) expect(zero.value.totalPaise).toBe(100000);
 246 | });
 247 | 
 248 | test("max_held_bills = 3: 4th hold returns max_held_bills", async () => {
 249 |   const { api } = freshApi();
 250 |   const products = await api.listProducts();
 251 |   expect(products.ok).toBe(true);
 252 |   if (!products.ok) return;
 253 |   const product = products.value.find((p) => p.unit === "pcs")!;
 254 |   for (let i = 0; i < 3; i++) {
 255 |     expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 256 |     const held = await api.holdBill(`Held ${i}`);
 257 |     expect(held.ok).toBe(true);
 258 |   }
 259 |   expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 260 |   const fourth = await api.holdBill("Held 4th");
 261 |   expect(fourth.ok).toBe(false);
 262 |   if (!fourth.ok) expect(fourth.error.code).toBe("max_held_bills");
 263 |   const held = await api.listHeldBills();
 264 |   expect(held.ok).toBe(true);
 265 |   if (held.ok) expect(held.value).toHaveLength(3);
 266 | });
 267 | 
 268 | test("max_cart_items = 200: 201st distinct line returns max_cart_items", async () => {
 269 |   const { api } = freshApi();
 270 |   const seeded = await api.listProducts();
 271 |   expect(seeded.ok).toBe(true);
 272 |   if (!seeded.ok) return;
 273 |   const ids = seeded.value.map((p) => p.id);
 274 |   let n = 0;
 275 |   while (ids.length < 201) {
 276 |     const created = await api.addProduct({
 277 |       name: `CartCap ${n}`, sku: `CAP-${n}`, unit: "pcs",
 278 |       unitPricePaise: 100, mrpPaise: 100, gstRateBps: 0, stockQty: 10, lowThreshold: 0, costPaise: 50,
 279 |     });
 280 |     expect(created.ok).toBe(true);
 281 |     if (!created.ok) return;
 282 |     ids.push(created.value.id); n++;
 283 |   }
 284 |   for (let i = 0; i < 200; i++) {
 285 |     expect((await api.addToCart(ids[i], 1)).ok).toBe(true);
 286 |   }
 287 |   const over = await api.addToCart(ids[200], 1);
 288 |   expect(over.ok).toBe(false);
 289 |   if (!over.ok) expect(over.error.code).toBe("max_cart_items");
 290 |   const cart = await api.listCart();
 291 |   expect(cart.ok).toBe(true);
 292 |   if (cart.ok) expect(cart.value).toHaveLength(200);
 293 | });
 294 | 
 295 | test("max_invoices = 1000: FIFO evicts oldest, counter billing never blocks", async () => {
 296 |   test.setTimeout(300000);
 297 |   const { api } = freshApi();
 298 |   const mk = async (name: string, price: number) => {
 299 |     const created = await api.addProduct({
 300 |       name, sku: name, unit: "pcs", unitPricePaise: price, mrpPaise: price,
 301 |       gstRateBps: 0, stockQty: 100000, lowThreshold: 0, costPaise: 1,
 302 |     });
 303 |     expect(created.ok).toBe(true);
 304 |     return created.ok ? created.value.id : "";
 305 |   };
 306 |   const aId = await mk("FIFO-A", 1000);
 307 |   const bId = await mk("FIFO-B", 2000);
 308 |   expect((await api.addToCart(aId, 1)).ok).toBe(true);
 309 |   const first = await api.checkout({ paymentMode: "cash" });
 310 |   expect(first.ok).toBe(true);
 311 |   for (let i = 0; i < 1000; i++) {
 312 |     expect((await api.addToCart(bId, 1)).ok).toBe(true);
 313 |     const inv = await api.checkout({ paymentMode: "cash" });
 314 |     expect(inv.ok).toBe(true);
 315 |   }
 316 |   const insights = await api.listInsights();
 317 |   expect(insights.ok).toBe(true);
 318 |   if (!insights.ok) return;
 319 |   const a = insights.value.find((i) => i.productId === aId)!;
 320 |   const b = insights.value.find((i) => i.productId === bId)!;
 321 |   expect(a.revenuePaise).toBe(0);
 322 |   expect(b.revenuePaise).toBe(1000 * 2000);
 323 | });
 324 | 
 325 | test("max_products = 10000: addProduct at cap returns max_products", async () => {
 326 |   test.setTimeout(300000);
 327 |   const { api, storage } = freshApi();
 328 |   // Seed the persistence seam at 9999 products, then reach the cap via addProduct.
 329 |   const products = Array.from({ length: 9999 }, (_, i) => ({
 330 |     id: `seed-${i}`, name: `Seed ${i}`, sku: `SEED-${i}`, unit: "pcs",
 331 |     unitPricePaise: 100, mrpPaise: 100, gstRateBps: 0, stockQty: 1, lowThreshold: 0, costPaise: 50,
 332 |   }));
 333 |   storage.setItem("hal-khata-pos-v1", JSON.stringify({
 334 |     products, customers: [], khata: [], cart: [], heldBills: [], invoices: [],
 335 |   }));
 336 |   const capped = new MockPosApi();
 337 |   const atCap = await capped.addProduct({
 338 |     name: "Cap", sku: "CAP-10000", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
 339 |     gstRateBps: 0, stockQty: 1, lowThreshold: 0, costPaise: 50,
 340 |   });
 341 |   expect(atCap.ok).toBe(true);
 342 |   const over = await capped.addProduct({
 343 |     name: "Over", sku: "CAP-10001", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
 344 |     gstRateBps: 0, stockQty: 1, lowThreshold: 0, costPaise: 50,
 345 |   });
 346 |   expect(over.ok).toBe(false);
 347 |   if (!over.ok) expect(over.error.code).toBe("max_products");
 348 |   const list = await capped.listProducts();
 349 |   expect(list.ok).toBe(true);
 350 |   if (list.ok) expect(list.value).toHaveLength(10000);
 351 |   void api;
 352 | });
 353 | 
 354 | const invalidGst = fc.constantFrom(-500, -1, 1, 100, 499, 501, 1199, 1201, 1799, 2799, 9999, 100000);
 355 | const invalidPaise = fc.constantFrom(NaN, Infinity, -Infinity, 1.5, -2.5, 0.1);
 356 | const missingId = fc.integer({ min: 0, max: 1_000_000 }).map((n) => `missing-${n}`);
 357 | const validProduct = (over: Partial<Product> = {}): Omit<Product, "id"> => ({
 358 |   name: "Boundary Item", sku: "BOUNDARY-1", unit: "pcs",
 359 |   unitPricePaise: 1000, mrpPaise: 1000, gstRateBps: 0,
 360 |   stockQty: 100, lowThreshold: 1, costPaise: 500, ...over,
 361 | });
 362 | 
 363 | test("invalid_gst_rate on addProduct and updateProduct (bounded fast-check)", async () => {
 364 |   const { api } = freshApi();
 365 |   await fc.assert(fc.asyncProperty(invalidGst, async (gst) => {
 366 |     const bad = await api.addProduct(validProduct({ gstRateBps: gst as Product["gstRateBps"] }));
 367 |     expect(bad.ok).toBe(false);
 368 |     if (!bad.ok) expect(bad.error.code).toBe("invalid_gst_rate");
 369 |   }), { numRuns: 40 });
 370 |   const created = await api.addProduct(validProduct());
 371 |   expect(created.ok).toBe(true);
 372 |   if (!created.ok) return;
 373 |   await fc.assert(fc.asyncProperty(invalidGst, async (gst) => {
 374 |     const bad = await api.updateProduct(created.value.id, { gstRateBps: gst as Product["gstRateBps"] });
 375 |     expect(bad.ok).toBe(false);
 376 |     if (!bad.ok) expect(bad.error.code).toBe("invalid_gst_rate");
 377 |   }), { numRuns: 40 });
 378 |   for (const gst of GST) {
 379 |     expect((await api.updateProduct(created.value.id, { gstRateBps: gst })).ok).toBe(true);
 380 |   }
 381 | });
 382 | 
 383 | test("invalid_payment_mode, customer_required, and credit not_found at checkout", async () => {
 384 |   const { api } = freshApi();
 385 |   const products = await api.listProducts();
 386 |   expect(products.ok).toBe(true);
 387 |   if (!products.ok) return;
 388 |   const product = products.value.find((p) => p.unit === "pcs")!;
 389 |   await fc.assert(fc.asyncProperty(
 390 |     fc.constantFrom("card", "cheque", "", "CASH", "credit"),
 391 |     async (mode) => {
 392 |       expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 393 |       const bad = await api.checkout({ paymentMode: mode as Product["gstRateBps"] as never });
 394 |       expect(bad.ok).toBe(false);
 395 |       if (!bad.ok) expect(bad.error.code).toBe("invalid_payment_mode");
 396 |       // Failed checkout leaves the cart intact; clear for the next run.
 397 |       expect((await api.clearCart()).ok).toBe(true);
 398 |     },
 399 |   ), { numRuns: 20 });
 400 |   expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 401 |   const noCustomer = await api.checkout({ paymentMode: "credit_khata" });
 402 |   expect(noCustomer.ok).toBe(false);
 403 |   if (!noCustomer.ok) expect(noCustomer.error.code).toBe("customer_required");
 404 |   await fc.assert(fc.asyncProperty(missingId, async (id) => {
 405 |     const badCust = await api.checkout({ paymentMode: "credit_khata", customerId: id });
 406 |     expect(badCust.ok).toBe(false);
 407 |     if (!badCust.ok) expect(badCust.error.code).toBe("not_found");
 408 |   }), { numRuns: 20 });
 409 | });
 410 | 
 411 | test("not_found for unknown productId/customerId across the API (bounded fast-check)", async () => {
 412 |   const { api } = freshApi();
 413 |   await fc.assert(fc.asyncProperty(missingId, async (id) => {
 414 |     const cases = [
 415 |       await api.addToCart(id, 1),
 416 |       await api.updateCartItem(id, 1),
 417 |       await api.removeCartItem(id),
 418 |       await api.stockIn(id, 1),
 419 |       await api.updateProduct(id, { name: "Nope" }),
 420 |       await api.recordPayment(id, 100),
 421 |       await api.listKhata(id),
 422 |       await api.recallHeldBill(id),
 423 |       await api.deleteHeldBill(id),
 424 |     ];
 425 |     for (const res of cases) {
 426 |       expect(res.ok).toBe(false);
 427 |       if (!res.ok) expect(res.error.code).toBe("not_found");
 428 |     }
 429 |     const missing = await api.getProduct(id);
 430 |     expect(missing.ok).toBe(true);
 431 |     if (missing.ok) expect(missing.value).toBeNull();
 432 |   }), { numRuns: 20 });
 433 | });
 434 | 
 435 | test("holdBill on an empty cart returns empty_cart", async () => {
 436 |   const { api } = freshApi();
 437 |   const res = await api.holdBill("Nothing");
 438 |   expect(res.ok).toBe(false);
 439 |   if (!res.ok) expect(res.error.code).toBe("empty_cart");
 440 | });
 441 | 
 442 | test("oversell: checkout with qty > stockQty succeeds, stock may go negative (fast-check)", async () => {
 443 |   await fc.assert(fc.asyncProperty(
 444 |     fc.integer({ min: 0, max: 5 }),
 445 |     fc.integer({ min: 1, max: 50 }),
 446 |     async (stock, extra) => {
 447 |       const { api } = freshApi();
 448 |       const created = await api.addProduct(validProduct({ stockQty: stock }));
 449 |       expect(created.ok).toBe(true);
 450 |       if (!created.ok) return;
 451 |       const qty = stock + extra;
 452 |       expect((await api.addToCart(created.value.id, qty)).ok).toBe(true);
 453 |       const inv = await api.checkout({ paymentMode: "cash" });
 454 |       expect(inv.ok).toBe(true);
 455 |       const after = await api.getProduct(created.value.id);
 456 |       expect(after.ok).toBe(true);
 457 |       if (after.ok) expect(after.value?.stockQty).toBe(stock - qty);
 458 |     },
 459 |   ), { numRuns: 30 });
 460 | });
 461 | 
 462 | test("recordPayment above credit balance leaves advance credit (negative balance) (fast-check)", async () => {
 463 |   await fc.assert(fc.asyncProperty(
 464 |     fc.integer({ min: 1, max: 500000 }),
 465 |     async (over) => {
 466 |       const { api } = freshApi();
 467 |       const before = await api.listCustomers();
 468 |       expect(before.ok).toBe(true);
 469 |       if (!before.ok) return;
 470 |       const customer = before.value.find((c) => c.id === "c-1")!;
 471 |       const res = await api.recordPayment(customer.id, customer.creditBalancePaise + over);
 472 |       expect(res.ok).toBe(true);
 473 |       const after = await api.listCustomers();
 474 |       expect(after.ok).toBe(true);
 475 |       if (after.ok) expect(after.value.find((x) => x.id === customer.id)?.creditBalancePaise).toBe(-over);
 476 |     },
 477 |   ), { numRuns: 30 });
 478 | });
 479 | 
 480 | test("paise rejection: NaN, Infinity, and non-integer floats are not safe integers", async () => {
 481 |   const { api } = freshApi();
 482 |   const products = await api.listProducts();
 483 |   expect(products.ok).toBe(true);
 484 |   if (!products.ok) return;
 485 |   const product = products.value.find((p) => p.unit === "pcs")!;
 486 |   await fc.assert(fc.asyncProperty(invalidPaise, async (bad) => {
 487 |     const pay = await api.recordPayment("c-1", bad);
 488 |     expect(pay.ok).toBe(false);
 489 |     if (!pay.ok) expect(pay.error.code).toBe("invalid_amount");
 490 |     for (const field of ["unitPricePaise", "mrpPaise", "costPaise"] as const) {
 491 |       const res = await api.addProduct(validProduct({ [field]: bad }));
 492 |       expect(res.ok).toBe(false);
 493 |       if (!res.ok) expect(res.error.code).toBe("invalid_amount");
 494 |     }
 495 |     expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 496 |     const badDiscount = await api.checkout({ paymentMode: "cash", discountPaise: bad });
 497 |     expect(badDiscount.ok).toBe(false);
 498 |     if (!badDiscount.ok) expect(badDiscount.error.code).toBe("invalid_amount");
 499 |     const badRoundOff = await api.checkout({ paymentMode: "cash", roundOffPaise: bad });
 500 |     expect(badRoundOff.ok).toBe(false);
 501 |     if (!badRoundOff.ok) expect(badRoundOff.error.code).toBe("invalid_amount");
 502 |     expect((await api.clearCart()).ok).toBe(true);
 503 |   }), { numRuns: 30 });
 504 | });
```

## Verification Commands (raw exit codes + stdout/stderr)
### task_verify_T1_interface_lock
```text
cmd: bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'
exit=0
stdout:
vite v8.4.2 building client environment for production...
transforming...
✓ 3087 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                                     0.49 kB │ gzip:   0.32 kB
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
dist/assets/MenuBottomSheet-DsjT0t3T.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-smrPuC64.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-BdAiTd5d.js                                     1.25 kB │ gzip:   0.70 kB
dist/assets/MenuBottomSheetActionList-BuppMStK.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-t-blFTtI.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-CN46XpwH.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-BlVSYc5Y.js                                   1,392.45 kB │ gzip: 429.52 kB

✓ built in 1.02s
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
[info]  gather-cache - Kept catalog cache - 58 entries (9.9 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release.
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
        assets/index-BlVSYc5Y.js, assets/index-CRSyHARN.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-CRSyHARN.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 25, warn: 0, fail: 0, info: 13

All checks passed. Your Astryx setup looks healthy.
stderr:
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

### task_verify_T2_impl_rust
```text
cmd: bash -c 'cd apps/pos/src-tauri && cargo test --lib'
exit=0
stdout:
running 71 tests
test escpos::tests::test_58mm_header_wrapping ... ok
test escpos::tests::test_58mm_vs_80mm_column_counts ... ok
test escpos::tests::test_exact_byte_sequence_init_cut ... ok
test escpos::tests::test_rupee_symbol_fallback ... ok
test escpos::tests::test_80mm_item_wrapping ... ok
test printer::tests::bluetooth_unavailable_off_android ... ok
test printer::tests::printer_address_sanitization ... ok
test printer::tests::windows_com10_routes_to_serial_not_osraw ... ok
test tests::auto_print_payload_unwraps_to_print_result ... ok
test printer::tests::bounds_and_spp_uuid ... ok
test tests::b03_canonical_sku_and_batch_codes ... ok
test tests::b031_roundoff_bound_formula_negative_airlock_and_barcode_normalization ... ok
test tests::all_19_core_handlers_smoke ... ok
test tests::b03_migration_rerun_on_same_file_is_idempotent ... ok
test tests::b04_hardware_airlocks ... ok
test tests::b031_migration_0003_idempotent_and_normalizes_empty_barcode ... ok
test tests::b03_settings_import_image_scan_and_fifo ... ok
test tests::b05_clear_printer_persists_auto_print_false ... ok
test tests::b05_backup_bounds_overflow_rejected ... ok
test tests::b05_migration_0005_round_off_insert_and_update_triggers ... ok
test tests::b03_overflow_bounds_and_batch_incrementing ... ok
test tests::b05_roundoff_backup_restore_reports_and_google_airlocks ... ok
test tests::b05_oauth_loopback_and_drive_mock_flow ... ok
test tests::backup_vacuum_into_and_restore_integrity ... ok
test tests::boundary_error_codes ... ok
test tests::cart_add_locks_batch_id_option_a ... ok
test tests::cart_held_state_transitions_and_not_found_prechecks ... ok
test tests::checkout_precommit_error_paths ... ok
test tests::b05_max_image_size_5mib_boundary ... ok
test tests::checkout_rollback_preserves_cart_and_writes_no_invoice ... ok
test tests::checkout_rejects_unrepresentable_qty_and_amount_overflow ... ok
test tests::customer_add_at_cap_fails_max_customers ... ok
test tests::customer_add_core_success_guards_and_codepoint_count ... ok
test tests::escpos_receipt_incl_gst_labels ... ok
test tests::format_iso_known_epochs ... ok
test tests::checkout_unknown_customer_rejected_any_mode ... ok
test tests::held_bill_hold_rejects_serialization_failure_and_non_finite_qty ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::in_memory_init_no_wal_panic_and_fk_on_every_connection ... ok
test tests::invoice_fy_scope_boundary_ist ... ok
test tests::capacity_checks_are_atomic ... ok
test tests::insights_exact_arithmetic_beyond_f64_integer_range ... ok
test tests::invoice_prefix_checkout_seq_grows_past_9999 ... ok
test tests::invoice_sequence_code_aa01_zz99 ... ok
test tests::invoice_prefix_settings_roundtrip_and_guards ... ok
test tests::ipc_serialization_shapes ... ok
test tests::invoice_prefix_checkout_sequence_not_reset ... ok
test tests::invoice_sequence_exhausted_rolls_back ... ok
test tests::khata_supplier_debit_note_atomic_overreturn_and_overdues ... ok
test tests::khata_supplier_idempotency_replay_and_conflict ... ok
test tests::khata_charge_note_readable_and_backfill ... ok
test tests::khata_supplier_payment_overpayment_rejected ... ok
test tests::khata_supplier_po_atomic_and_dues_and_stock_delta ... ok
test tests::khata_supplier_schema_constraints_and_fk_enforced ... ok
test tests::khata_supplier_max_batches_per_product_enforced ... ok
test tests::khata_supplier_po_validation_bounds_and_rollback ... ok
test tests::legacy_db_ensure_columns_adds_khata_invoice_id ... ok
test tests::line_gross_rejects_unrepresentable_values ... ok
test tests::legacy_db_ensure_columns_adds_invoice_prefix ... ok
test tests::legacy_invoice_number_preserved ... ok
test tests::normalize_invoice_prefix_strict ... ok
test tests::normalize_stored_invoice_prefix_legacy ... ok
test tests::migrations_apply_with_pragmas_and_version_cap ... ok
test tests::line_gross_rounds_half_away_from_zero ... ok
test tests::scan_resolution_wire_casing_camel_case ... ok
test tests::product_add_rolls_back_product_when_ledger_fails ... ok
test tests::stock_in_and_cart_add_reject_quantity_sum_overflow ... ok
test tests::product_update_records_stock_ledger_delta_atomically ... ok
test tests::stock_in_rolls_back_when_ledger_fails ... ok
test tests::capacity_caps ... ok

test result: ok. 71 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 3.14s
stderr:
Finished `test` profile [unoptimized + debuginfo] target(s) in 0.26s
     Running unittests src/lib.rs (target/debug/build/app/a6feda2480854e7b/out/app_lib-a6feda2480854e7b)
```

### task_verify_T3_impl_posapi_ts
```text
cmd: bash -c 'cd apps/pos && npx tsc --noEmit'
exit=0
stderr:
npm notice run npx
npm notice run 'tsc' --noEmit
```

### task_verify_T4_impl_app
```text
cmd: bash -c 'cd apps/pos && npx tsc --noEmit'
exit=0
stderr:
npm notice run npx
npm notice run 'tsc' --noEmit
```

### task_verify_T5_b09_tests
```text
cmd: bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b031.spec.ts'
exit=0
stdout:
Running 44 tests using 2 workers

  ✓   2 [mobile-390x844] › tests/b031.spec.ts:19:1 › parseImportInput: fences, prose, trailing commas, string numbers (26.0s)
  ✓   1 [mobile-390x844] › tests/b09.spec.ts:26:1 › D1 round-off manual paise: label + valid 50 / -50 / blocked 100 / 0.5 / abc (27.7s)
  ✓   3 [mobile-390x844] › tests/b031.spec.ts:30:1 › parseImportInput: empty price is NaN-invalid (CSV Milk,,10,5 and JSON price "") (1.7s)
  ✓   5 [mobile-390x844] › tests/b031.spec.ts:45:1 › parseImportInput: >1000 rows and >500k chars rejected as invalid_amount (1.9s)
  ✓   4 [mobile-390x844] › tests/b09.spec.ts:51:1 › D1 round-off 50 paise completes checkout, receipt shows ₹0.50 + Total ₹28.50 (3.4s)
  ✓   6 [mobile-390x844] › tests/b031.spec.ts:61:1 › parseImportInput: CSV fallback + empty/unparseable are invalid_amount (1.7s)
  ✓   8 [mobile-390x844] › tests/b031.spec.ts:77:1 › MockPosApi: barcode normalization + duplicate barcodes + roundOff bound (1.7s)
  ✓   7 [mobile-390x844] › tests/b09.spec.ts:64:1 › D2 receipt shows Incl. CGST / Incl. SGST labels (3.2s)
  ✓   9 [mobile-390x844] › tests/b031.spec.ts:120:1 › autocomplete: no Results heading, max 4 rows, footer, Escape dismisses (1.9s)
  ✓  11 [mobile-390x844] › tests/b031.spec.ts:131:1 › autocomplete add is 1-tap and clears search for the next item (2.2s)
  ✓  10 [mobile-390x844] › tests/b09.spec.ts:75:1 › D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID (4.2s)
  ✓  12 [mobile-390x844] › tests/b031.spec.ts:138:1 › roundOff: paise input 50 accepted signed, 100/0.5 rejected (3.3s)
  ✓  14 [mobile-390x844] › tests/b031.spec.ts:158:1 › negative round-off -50 paise shows signed Round-off -₹0.50 in sheet and receipt (2.9s)
  ✓  13 [mobile-390x844] › tests/b09.spec.ts:92:1 › D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq (6.3s)
  ✓  15 [mobile-390x844] › tests/b031.spec.ts:171:1 › backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0) (2.0s)
  ✓  17 [mobile-390x844] › tests/b031.spec.ts:200:1 › checkout success auto-scrolls and focuses receipt heading (3.2s)
  ✓  16 [mobile-390x844] › tests/b09.spec.ts:127:1 › D5 settings prefix preview INV/RKST/RKSTO + invalid rejected (5.6s)
  ✓  18 [mobile-390x844] › tests/b031.spec.ts:210:1 › import result resets when import text is edited after a successful import (3.0s)
  ✓  19 [mobile-390x844] › tests/b09.spec.ts:158:1 › H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged (1.7s)
  ✓  21 [mobile-390x844] › tests/b09.spec.ts:198:1 › D2 WhatsApp share text contains Incl. CGST / Incl. SGST (3.5s)
  ✓  20 [mobile-390x844] › tests/b031.spec.ts:225:1 › Cancel buttons on Add Product and Bulk Import sheets (3.9s)
  ✓  22 [mobile-390x844] › tests/b031.spec.ts:238:1 › bottom nav: 4 tabs equal flex widths, labels never truncated (2.0s)
  ✓  23 [desktop-1280x800] › tests/b031.spec.ts:19:1 › parseImportInput: fences, prose, trailing commas, string numbers (1.8s)
  ✓  24 [desktop-1280x800] › tests/b031.spec.ts:30:1 › parseImportInput: empty price is NaN-invalid (CSV Milk,,10,5 and JSON price "") (1.9s)
  ✓  26 [desktop-1280x800] › tests/b031.spec.ts:45:1 › parseImportInput: >1000 rows and >500k chars rejected as invalid_amount (1.8s)
  ✓  25 [desktop-1280x800] › tests/b09.spec.ts:26:1 › D1 round-off manual paise: label + valid 50 / -50 / blocked 100 / 0.5 / abc (4.0s)
  ✓  27 [desktop-1280x800] › tests/b031.spec.ts:61:1 › parseImportInput: CSV fallback + empty/unparseable are invalid_amount (2.1s)
  ✓  29 [desktop-1280x800] › tests/b031.spec.ts:77:1 › MockPosApi: barcode normalization + duplicate barcodes + roundOff bound (1.6s)
  ✓  28 [desktop-1280x800] › tests/b09.spec.ts:51:1 › D1 round-off 50 paise completes checkout, receipt shows ₹0.50 + Total ₹28.50 (3.4s)
  ✓  30 [desktop-1280x800] › tests/b031.spec.ts:120:1 › autocomplete: no Results heading, max 4 rows, footer, Escape dismisses (2.1s)
  ✓  31 [desktop-1280x800] › tests/b09.spec.ts:64:1 › D2 receipt shows Incl. CGST / Incl. SGST labels (3.1s)
  ✓  32 [desktop-1280x800] › tests/b031.spec.ts:131:1 › autocomplete add is 1-tap and clears search for the next item (2.1s)
  ✓  33 [desktop-1280x800] › tests/b09.spec.ts:75:1 › D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID (3.9s)
  ✓  34 [desktop-1280x800] › tests/b031.spec.ts:138:1 › roundOff: paise input 50 accepted signed, 100/0.5 rejected (3.1s)
  ✓  36 [desktop-1280x800] › tests/b031.spec.ts:158:1 › negative round-off -50 paise shows signed Round-off -₹0.50 in sheet and receipt (3.1s)
  ✓  37 [desktop-1280x800] › tests/b031.spec.ts:171:1 › backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0) (1.5s)
  ✓  35 [desktop-1280x800] › tests/b09.spec.ts:92:1 › D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq (6.5s)
  ✓  38 [desktop-1280x800] › tests/b031.spec.ts:200:1 › checkout success auto-scrolls and focuses receipt heading (3.5s)
  ✓  40 [desktop-1280x800] › tests/b031.spec.ts:210:1 › import result resets when import text is edited after a successful import (3.3s)
  ✓  39 [desktop-1280x800] › tests/b09.spec.ts:127:1 › D5 settings prefix preview INV/RKST/RKSTO + invalid rejected (5.2s)
  ✓  42 [desktop-1280x800] › tests/b09.spec.ts:158:1 › H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged (1.7s)
  ✓  41 [desktop-1280x800] › tests/b031.spec.ts:225:1 › Cancel buttons on Add Product and Bulk Import sheets (4.2s)
  ✓  43 [desktop-1280x800] › tests/b09.spec.ts:198:1 › D2 WhatsApp share text contains Incl. CGST / Incl. SGST (3.3s)
  ✓  44 [desktop-1280x800] › tests/b031.spec.ts:238:1 › bottom nav: 4 tabs equal flex widths, labels never truncated (1.8s)

  44 passed (1.6m)
stderr:
npm notice run npx
npm notice run 'playwright' test tests/b09.spec.ts tests/b031.spec.ts
[WebServer] npm notice run dev
[WebServer] npm notice run vite --port 1420 --strictPort
[WebServer] (node:218971) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
(node:218996) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:218997) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] 11:45:05 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:05 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:08 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:09 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:09 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:12 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:12 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:14 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:15 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:15 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:17 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:18 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:19 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:19 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:20 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:21 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:22 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:23 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:25 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:25 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:26 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:32 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:33 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:33 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:34 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:34 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:34 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
(node:219689) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] 11:45:40 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:42 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
(node:219805) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] 11:45:43 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:43 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:43 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:44 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:47 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:47 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:47 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:48 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:48 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:49 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:51 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:51 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:52 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:54 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:54 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:45:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:00 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:01 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:01 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:09 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:09 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:17 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 11:46:17 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
```

### task_verify_TN_integration_seam
```text
cmd: just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "invoice_sequences" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q "khata_ledger ADD COLUMN invoice_id" apps/pos/src-tauri/migrations/0008_b09_invoice_fy_khata.sql && grep -q "MAX_MIGRATION_VERSION: i64 = 8" apps/pos/src-tauri/src/lib.rs && grep -q "InvoiceSequenceExhausted" apps/pos/src-tauri/src/lib.rs && grep -q "fy_scope_key_from_utc_secs" apps/pos/src-tauri/src/lib.rs && grep -q "format_invoice_no" apps/pos/src-tauri/src/lib.rs && grep -q "Incl. CGST" apps/pos/src-tauri/src/escpos.rs && grep -q "invoice_sequence_exhausted" apps/pos/src/services/posApi.ts && grep -q "fyScopeKeyFromUtcMs" apps/pos/src/services/posApi.ts && grep -q "formatInvoiceNo" apps/pos/src/services/posApi.ts && grep -q "normalizeStoredInvoicePrefix" apps/pos/src/services/posApi.ts && grep -q "Round-off (paise)" apps/pos/src/App.tsx && grep -q "Incl. CGST" apps/pos/src/App.tsx
exit=0
stdout:
vite v8.4.2 building client environment for production...
transforming...
✓ 3087 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                                     0.49 kB │ gzip:   0.32 kB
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
dist/assets/MenuBottomSheet-DsjT0t3T.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-smrPuC64.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-BdAiTd5d.js                                     1.25 kB │ gzip:   0.70 kB
dist/assets/MenuBottomSheetActionList-BuppMStK.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-t-blFTtI.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-CN46XpwH.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-BlVSYc5Y.js                                   1,392.45 kB │ gzip: 429.52 kB

✓ built in 718ms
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
[info]  gather-cache - Kept catalog cache - 58 entries (9.9 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release.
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
        assets/index-BlVSYc5Y.js, assets/index-CRSyHARN.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-CRSyHARN.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 25, warn: 0, fail: 0, info: 13

All checks passed. Your Astryx setup looks healthy.
stderr:
cd apps/pos && npx tsc --noEmit
npm notice run npx
npm notice run 'tsc' --noEmit
cd apps/pos/src-tauri && cargo check
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.26s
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
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.26s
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
cmd: /usr/bin/python3 /home/m/.agents/scripts/lint-spec.py /home/m/hal-khata/.agent/plan/b-09-spec.md
exit=0
stdout:
/home/m/hal-khata/.agent/plan/b-09-spec.md: PASS (SPEC01-SPEC06)
```
