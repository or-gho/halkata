# Audit Packet: b-08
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
A .agent/plan/b-09-scout.md
A .agent/roles/google-ai-search.md
M AGENTS.md
M apps/pos/src/App.tsx
M apps/pos/src/main.tsx
M apps/pos/tests/b03.spec.ts
M apps/pos/tests/b04.spec.ts
M apps/pos/tests/b05.spec.ts
M apps/pos/tests/b07.spec.ts
A apps/pos/tests/b08.spec.ts
Working copy  (@) : nmntukvl 3fff00be (no description set)
Parent commit (@-): knvzszrw b0a2648e feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
```

### diff --stat
```text
.agent/plan/INDEX.md             |    1 +
.agent/plan/b-08-audit-packet.md | 4383 ++++++++++++++++++++++++++++++++++++++++
.agent/plan/b-08-audit.md        |   19 +
.agent/plan/b-08-goldfish.md     |   15 +
.agent/plan/b-08-scout.md        |   43 +
.agent/plan/b-08-spec.md         |  210 +
.agent/plan/b-09-scout.md        |   49 +
.agent/roles/google-ai-search.md |  109 +
AGENTS.md                        |   60 +-
apps/pos/src/App.tsx             |  127 +-
apps/pos/src/main.tsx            |   29 +-
apps/pos/tests/b03.spec.ts       |    2 +
apps/pos/tests/b04.spec.ts       |    4 +
apps/pos/tests/b05.spec.ts       |    4 +
apps/pos/tests/b07.spec.ts       |    6 +
apps/pos/tests/b08.spec.ts       |  213 +
16 files changed, 5223 insertions(+), 51 deletions(-)
```

### recent log
```text
nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 08:57:10 3fff00be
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
`````text
Modified regular file .agent/plan/INDEX.md:
        1: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   1    2: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
   2    3: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
   3    4: | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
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
       11: A .agent/plan/b-08-goldfish.md
       12: A .agent/plan/b-08-scout.md
       13: A .agent/plan/b-08-spec.md
       14: A .agent/roles/google-ai-search.md
       15: M AGENTS.md
       16: M apps/pos/src/App.tsx
       17: M apps/pos/src/main.tsx
       18: M apps/pos/tests/b07.spec.ts
       19: A apps/pos/tests/b08.spec.ts
       20: Working copy  (@) : nmntukvl 2c8add65 (no description set)
       21: Parent commit (@-): knvzszrw b0a2648e feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
       22: ```
       23: 
       24: ### diff --stat
       25: ```text
       26: .agent/plan/INDEX.md             |   1 +
       27: .agent/plan/b-08-goldfish.md     |  15 ++
       28: .agent/plan/b-08-scout.md        |  43 ++++++++
       29: .agent/plan/b-08-spec.md         | 209 +++++++++++++++++++++++++++++++++++++++++
       30: .agent/roles/google-ai-search.md | 109 +++++++++++++++++++++
       31: AGENTS.md                        |  60 ++++++++++-
       32: apps/pos/src/App.tsx             | 127 ++++++++++++++----------
       33: apps/pos/src/main.tsx            |  29 ++++-
       34: apps/pos/tests/b07.spec.ts       |   6 +
       35: apps/pos/tests/b08.spec.ts       | 203 +++++++++++++++++++++++++++++++++++++++
       36: 10 files changed, 751 insertions(+), 51 deletions(-)
       37: ```
       38: 
       39: ### recent log
       40: ```text
       41: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 08:17:45 2c8add65
       42: (no description set)
       43: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
       44: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
       45: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
       46: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
       47: lwwnwnnu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:53:32 0d5edea7
       48: feat(b-07): custom SVG icons, Y2K/Stone theme toggle & frontend UX fixes
       49: xsztytqu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:24:47 21a1c6de
       50: plan(b-07): Goldfish Round 2 PASS, mark spec READY
       51: ```
       52: 
       53: ### diff
       54: ````text
       55: Modified regular file .agent/plan/INDEX.md:
       56:         1: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | SPEC | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Scout done (.agent/plan/b-08-scout.md); §§1-4 drafted; verify_triage exempt (pos-ui-astryx reused); Goldfish R2 PASS (blocking: 0, direct agy toolcall); human approve received; @mimansa §5 factored (T1-T6+TN, App.tsx slices sequential), lint-spec PASS, T1 baseline build+doctor 25/0/0; Step 6 verify pairing = pos-ui-astryx per task (§5 verify column) |
       57:    1    2: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
       58:    2    3: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
       59:    3    4: | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
       60:     ...
       61: Added regular file .agent/plan/b-08-goldfish.md:
       62:         1: # Goldfish Audit: b-08
       63:         2: Verdict: PASS
       64:         3: Static Linter: NOT CONFIGURED
       65:         4: Round: 2
       66:         5: 
       67:         6: ## Blocking Defects (Must Fix Before Worker)
       68:         7: - None
       69:         8: 
       70:         9: ## Non-Blocking Notes
       71:        10: - N1 [Section 3.2]: `interface ThemeContextValue = {` has an extraneous `=` in TypeScript syntax; write `interface ThemeContextValue {` or `type ThemeContextValue = {` when locking T1.
       72:        11: 
       73:        12: ## Seam & Proof Readiness
       74:        13: - Locked Interfaces Verified Against Scout: YES
       75:        14: - Counterexamples & Failure Absences Complete: YES
       76:        15: - Isolated Write Paths & Seam Reassembly Sound: YES
       77: Added regular file .agent/plan/b-08-scout.md:
       78:         1: # B-08 Scout Digest — Pure UI & Layout Fixes (Stage-0, explore, read-only)
       79:         2: Repo: /home/m/hal-khata | Prior b-07b DONE (`.agent/plan/INDEX.md`)
       80:         3: 
       81:         4: **App structure:** `apps/pos/src/App.tsx` ≈1980 lines (single file). Components: `App` 269–473, `Receipt` 486–573, `StoreSettingsSheet` 575–723, `BillScreen` 725–1019, `CheckoutSheet` 1021–1215, `InventoryScreen` 1223–1521, `CustomersScreen` 1580–1739, `HistoryScreen` 1757–1821, `AccountDrawer` 1823–1980. Types: `services/posApi.ts`. Themes: `astryx-themes.ts` (stone/y2k). Entry: `main.tsx` (persists theme in `localStorage['hk-theme']`). No CSS files; inline styles + Astryx tokens. Tests: `tests/*.spec.ts`. Skill: `.agent/skill/pos-ui-astryx/SKILL.md`.
       82:         5: 
       83:         6: ## #1 AccountDrawer — `App.tsx` 1823–1980
       84:         7: Collapsibles ALL `defaultIsOpen`: Google Drive Sync 1865, Offline Backup 1913, Insights 1937, Store Settings 1945, CA Reports 1961. No single-open gating. Drive status badge exists inside collapsible 1871–1874 ("Not connected" warning) but not in header. Raw Client ID `TextInput` at 1878 (shows `clientId`, needs hide/dedupe).
       85:         8: - Change: all 5 open-by-default → collapsed-by-default + only-one-open; add header Drive badge; hide/dedupe Client ID.
       86:         9: - Tests: `b07.spec.ts` 346–361 "D16 account drawer: 5 collapsible sections…" (expects sections visible; update for collapsed default).
       87:        10: - Risk: edits `AccountDrawer` only (frontend); shares `App.tsx` file with others but disjoint logic.
       88:        11: 
       89:        12: ## #2 Checkout Customer Picker — `App.tsx` 1021–1215 (`CheckoutSheet`)
       90:        13: Combobox `Selector` 1172–1179 (live filter via `customerQuery` 1170 — already present). `"+ Add new customer"` Button 1184 sits after duplicate selected-customer `Text` 1180–1182 (Selector label already shows `name — balance`).
       91:        14: - Change: move `"+ Add new customer"` above the customer Selector; remove duplicate selected-customer `Text` 1180–1182; keep inline combobox + live filtering.
       92:        15: - Tests: `b07.spec.ts` 290–312 "D13 checkout combobox search…"; `pos.spec.ts` 32–51 khata checkout uses combobox.
       93:        16: - Risk: `CheckoutSheet` shared with #5 → NOT disjoint; sequence #2 before #5 or treat as shared seam.
       94:        17: 
       95:        18: ## #5 58mm Thermal Receipt — `App.tsx` 486–573 (`Receipt`)
       96:        19: Badge always `"Paid"` variant=success at 540. Payment line shows raw `invoice.paymentMode` at 554 (would print `"credit_khata"`). No customer name shown.
       97:        20: - **SEAM CHECK `customerName`: ABSENT from DTO** (`Invoice` `posApi.ts` 189–193 has only `customerId?: string`; MockPosApi builds Invoice 1255–1259 with `customerId` only; name helper exists only in `HistoryScreen` 1769). **But addable frontend-only**: `CheckoutSheet` has `customers` prop 1022 + `selectedCustomer` 1051–1053; `HistoryScreen` has `customers` 1758 + `invoice.customerId` lookup → pass name into `Receipt`. NO PosApi/Rust/schema change → **NOT deferred to b-09**.
       98:        21: - Change: badge `"Paid"` always → `"On Khata"` badge when `credit_khata`; format `credit_khata`→`"Credit-Khata"`; show customer name.
       99:        22: - Tests: `pos.spec.ts` 15–21 receipt CGST/SGST; `b05.spec.ts` 127–140; `b07.spec.ts` 332–344 D15 history receipt.
      100:        23: - Risk: shares `CheckoutSheet`+`Receipt` with #2 → sequence.
      101:        24: 
      102:        25: ## #8 Decouple Theme (Stone/Y2K) from Color Mode (Light/Dark) — `main.tsx` 18–67, `App.tsx` 269–270/349–356, `astryx-themes.ts` 1–17
      103:        26: **No Color Mode control exists in frontend today** (grep: zero `colorMode` wiring; `main.tsx` passes no `mode` to `<Theme>` → Astryx default `'system'`). Only Theme stone/y2k, persisted `localStorage['hk-theme']` (`main.tsx` 38–59). No Rust/`store_settings` theme column (`StoreSettings` `posApi.ts` 59–76) → zero-Rust safe.
      104:        27: - Orchestrator check (post-scout): both `@astryxdesign/theme-stone` and `theme-y2k` export `colorModes: readonly ["light","dark"]`, and Astryx `<Theme>` accepts `mode='light'|'dark'|'system'` → independent Light/Dark color mode is frontend-only feasible via `mode` prop + separate persisted key.
      105:        28: - Tests: `b07.spec.ts` 69–78 D5 theme toggle persists stone/y2k.
      106:        29: - Risk: touches `main.tsx`+`App.tsx`; disjoint logic from #1.
      107:        30: 
      108:        31: ## #9 Bottom scroll padding on empty Cart — `App.tsx` 904–943 (`BillScreen`)
      109:        32: Empty-cart `Text` at 907; Held Bills heading `"Hold Bills (0/3)"` at 946. No bottom padding → held-bills row can clip at viewport bottom when cart empty.
      110:        33: - Change: add bottom scroll padding so `Hold Bills (0/3)` fully visible when cart empty.
      111:        34: - Tests: `pos.spec.ts` 97–144; `b05.spec.ts` 216–236 (clipping pattern to replicate).
      112:        35: 
      113:        36: ## #10 Stock/Inventory table — `App.tsx` 1322–1345 (mobile cards) + 1347–1367 (desktop `Table`)
      114:        37: Desktop table has no container-width constraint, headers/prices wrap, buttons fixed `size="lg"`.
      115:        38: - Change: constrain container width; nowrap headers/prices; responsive button sizing on wide screens (1280x800).
      116:        39: - Tests: `b07.spec.ts` 240–254 D11; `pos.spec.ts` 128–136.
      117:        40: 
      118:        41: ## Verify approach
      119:        42: Reuse `.agent/skill/pos-ui-astryx/SKILL.md` (Astryx primitives first, 44px tap targets, cards-mobile/tables-desktop, `npm run build && npx astryx doctor --built dist`, verify at 390x844 and 1280x800). Playwright e2e per issue (extend `b07.spec.ts`/`pos.spec.ts` patterns, new `b08.spec.ts`). Zero-Rust scope → `just check` (tsc) + Playwright, no cargo.
      120:        43: **Blockers/notes:** #2/#5 share `CheckoutSheet`+`Receipt` (sequence, not parallel); all issues touch single `App.tsx` → mimansa factoring must respect shared-file seam.
      121: Added regular file .agent/plan/b-08-spec.md:
      122:         1: ---
      123:         2: batch_id: "b-08"
      124:         3: status: "DRAFT"
      125:         4: rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
      126:         5: scout_digest: ".agent/plan/b-08-scout.md"
      127:         6: referenced_skills: [".agent/skill/pos-ui-astryx/SKILL.md"]
      128:         7: verify_triage: "exempt:pure-frontend UI/layout only — no conserved state, concurrency, hostile input, migration, auth, or numeric/totals changes; receipt badge is display-only on existing paymentMode"
      129:         8: term_bindings:
      130:         9:   theme: "Astryx visual theme slug 'stone' | 'y2k' (hk-theme); independent of color mode"
      131:        10:   color_mode: "Astryx <Theme mode> 'light' | 'dark' (hk-color-mode); orthogonal to theme — changing one never changes the other"
      132:        11:   on_khata: "receipt badge label shown iff invoice.paymentMode === 'credit_khata'; display-only, no totals/ledger change (b-09 owns ledger display)"
      133:        12:   valid: "a persisted hk-theme/hk-color-mode value exactly matching its allowed slug set ('stone'|'y2k', 'light'|'dark'); anything else fails closed to the default"
      134:        13:   lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
      135:        14:   atomic: "the T2 slice lands the App.tsx context type and main.tsx provider/<Theme mode> wiring together so no intermediate non-compiling state is dispatched; not a database transaction"
      136:        15: assumptions:
      137:        16:   - "Both installed Astryx themes export colorModes ['light','dark'] | check/fallback: @astryxdesign/theme-stone/dist + theme-y2k/dist .d.ts verified colorModes readonly ['light','dark']; if mode='dark' renders light tokens, astryx doctor + visual check fail closed at gate"
      138:        17:   - "localStorage available for hk-theme/hk-color-mode | check/fallback: existing try/catch in-memory fallback in main.tsx retained; unavailable storage -> defaults stone/light, toggle still works in-memory"
      139:        18:   - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects verified at targeted b08 run startup"
      140:        19:   - "customerName resolvable frontend-only at every Receipt call site | check/fallback: CheckoutSheet selectedCustomer (App.tsx 1051-1053) and HistoryScreen customers+customerId lookup (1758/1769) per scout; unresolved/absent -> renders 'Walk-in' (existing App.tsx 1769 wording, locked by D4)"
      141:        20: tasks:
      142:        21:   - id: T1_interface_lock
      143:        22:     mode: shared
      144:        23:     priority: primary
      145:        24:     depends_on: []
      146:        25:     allowed_paths: []
      147:        26:     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
      148:        27:     verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
      149:        28:   - id: T2_theme_wiring
      150:        29:     mode: isolated
      151:        30:     priority: primary
      152:        31:     depends_on: [T1_interface_lock]
      153:        32:     allowed_paths: ["apps/pos/src/main.tsx", "apps/pos/src/App.tsx"]
      154:        33:     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
      155:        34:     verify: "just check"
      156:        35:   - id: T3_account_drawer
      157:        36:     mode: isolated
      158:        37:     priority: primary
      159:        38:     depends_on: [T1_interface_lock, T2_theme_wiring]
      160:        39:     allowed_paths: ["apps/pos/src/App.tsx"]
      161:        40:     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
      162:        41:     verify: "just check"
      163:        42:   - id: T4_checkout_receipt
      164:        43:     mode: isolated
      165:        44:     priority: primary
      166:        45:     depends_on: [T1_interface_lock, T3_account_drawer]
      167:        46:     allowed_paths: ["apps/pos/src/App.tsx"]
      168:        47:     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
      169:        48:     verify: "just check"
      170:        49:   - id: T5_bill_inventory_layout
      171:        50:     mode: isolated
      172:        51:     priority: primary
      173:        52:     depends_on: [T1_interface_lock, T4_checkout_receipt]
      174:        53:     allowed_paths: ["apps/pos/src/App.tsx"]
      175:        54:     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
      176:        55:     verify: "just check"
      177:        56:   - id: T6_b08_e2e_tests
      178:        57:     mode: isolated
      179:        58:     priority: primary
      180:        59:     depends_on: [T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout]
      181:        60:     allowed_paths: ["apps/pos/tests/b08.spec.ts", "apps/pos/tests/b07.spec.ts"]
      182:        61:     forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/App.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
      183:        62:     verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts'"
      184:        63:   - id: TN_integration_seam
      185:        64:     mode: shared
      186:        65:     priority: primary
      187:        66:     depends_on: [T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout, T6_b08_e2e_tests]
      188:        67:     allowed_paths: []
      189:        68:     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
      190:        69:     verify: "just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q \"hk-color-mode\" apps/pos/src/main.tsx && grep -q \"mode={colorMode}\" apps/pos/src/main.tsx && grep -q \"toggleColorMode\" apps/pos/src/App.tsx && grep -q \"customerName\" apps/pos/src/App.tsx && grep -q \"On Khata\" apps/pos/src/App.tsx && ! grep -q \"customerName\" apps/pos/src/services/posApi.ts"
      191:        70: ---
      192:        71: 
      193:        72: ## 1. Context, Scope Fence & Fragility
      194:        73: 
      195:        74: **Target Module:** `apps/pos` frontend only — `src/App.tsx` (single ~1980-line file: `Receipt` 486–573, `CheckoutSheet` 1021–1215, `BillScreen` 725–1019, `InventoryScreen` 1223–1521, `AccountDrawer` 1823–1980), `src/main.tsx` (theme wiring 18–67), tests under `tests/`. Issues #1, #2, #5, #8, #9, #10 from the b-08 batch definition.
      196:        75: 
      197:        76: **Allowed Dependencies:**
      198:        77: - Astryx primitives/tokens only (`pos-ui-astryx` skill): no raw hex/px, no new CSS files, ≥44px tap targets preserved
      199:        78: - Existing frontend state: `ThemeContext` (`currentTheme`/`toggleTheme`, App.tsx 269–270), CheckoutSheet `customers`/`selectedCustomer`, HistoryScreen customer lookup
      200:        79: - Astryx `<Theme mode>` prop (`'light'|'dark'`) — both stone/y2k export `colorModes: ["light","dark"]` (verified post-scout)
      201:        80: 
      202:        81: **Forbidden Scope (Hard Fence):**
      203:        82: - ❌ ZERO Rust: no `src-tauri/**`, no migrations, no schema, no `store_settings` change
      204:        83: - ❌ ZERO PosApi contract change: no `services/posApi.ts` edits — `Invoice` DTO unchanged (no `customerName` field added)
      205:        84: - ❌ No billing math: totals, GST split, round-off, khata ledger semantics untouched (b-09 owns #3/#4/#6/#7)
      206:        85: - ❌ No new dependencies, no theme-package changes (`astryx-themes.ts` is generated — do not hand-edit)
      207:        86: 
      208:        87: **Part–Whole Fragility:**
      209:        88: - **`App.tsx` shared file (invalidate sequencing):** all six issues edit one file; #2 and #5 share `CheckoutSheet`+`Receipt`. Mimansa must sequence slices, never dispatch parallel same-file edits.
      210:        89: - **Receipt (degradable):** a badge/name display bug degrades printed/preview receipts only; checkout totals and persistence remain sound.
      211:        90: - **`main.tsx` theme wiring (degradable):** a color-mode wiring fault must fail closed to Stone/Light, never unstyled app (existing fail-closed pattern, main.tsx 38–45).
      212:        91: 
      213:        92: **Allowed File Edits:**
      214:        93: - `apps/pos/src/App.tsx` — AccountDrawer accordions+header badge (#1), CheckoutSheet picker order/dedupe (#2), Receipt badge/payment-format/customer-name display (#5), Cart bottom padding (#9), Inventory desktop table sizing (#10), theme/color-mode settings controls (#8)
      215:        94: - `apps/pos/src/main.tsx` — independent color-mode state + `<Theme mode>` wiring, persisted `hk-color-mode` (#8)
      216:        95: - `apps/pos/tests/b08.spec.ts` — new e2e file for #1/#2/#5/#8/#9/#10 witnesses
      217:        96: - `apps/pos/tests/b07.spec.ts` — minimal updates only where D16 collapsed-default contradicts old expectations (owned by the e2e slice)
      218:        97: 
      219:        98: ---
      220:        99: 
      221:       100: ## 2. Locked Decisions & Proof Contract
      222:       101: 
      223:       102: | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
      224:       103: |----|----------------------|-----------------|----------------------------|-------------|
      225:       104: | D1 | AccountDrawer: all 5 collapsibles collapsed by default; single-open (opening one closes others). Drawer header shows Drive status badge with pinned texts: connected iff `googleEmail` present → `"Drive connected"` (success variant), else `"Not connected"` (existing 1871–1874 wording, warning variant). Raw Client ID input hidden when connected (shown only in the not-connected setup state, preserving connect function) | Open drawer → all sections collapsed, header badge visible; open "Store Settings" → only it open; connect state shows no Client ID field | Any section open by default, two sections open at once, wrong badge text/variant, Client ID visible while connected, or connect flow loses its input when disconnected | Playwright b08: drawer open → sections collapsed → open two sequentially → assert only latest open; header badge exact text+variant both states; Client ID visibility both states |
      226:       105: | D2 | CheckoutSheet: `+ Add new customer` button rendered ABOVE the Customer Selector; duplicate selected-customer `Text` (1180–1182) removed (Selector label `name — balance` is the single display); live filtering via existing `customerQuery` unchanged | Checkout with customers → Add button precedes combobox in DOM/visual order; selecting a customer shows name exactly once | Add button below selector, selected customer text duplicated, or live filter broken | Playwright b08 (extends b07 D13 pattern b07.spec.ts 290–312): order assertion + type-to-filter narrows options + non-duplication: selected customer's name occurs exactly once in CheckoutSheet text after selection |
      227:       106: | D3 | Receipt: iff `invoice.paymentMode === 'credit_khata'`, badge = `"On Khata"` (non-success variant) and payment line renders `"Credit-Khata"`; otherwise badge `"Paid"` success and payment line unchanged. No totals/GST/discount values change | Credit-khata checkout → receipt badge "On Khata", payment line "Credit-Khata", no "Paid"; cash checkout → "Paid" | credit_khata receipt shows green "Paid" or raw `credit_khata`; any money value differs from pre-change | Playwright b08: khata checkout receipt assertions + cash counter-witness; existing pos.spec.ts 15–21 CGST/SGST receipt test still passes |
      228:       107: | D4 | Receipt shows customer name display-only: `Receipt` gains optional `customerName?: string` prop; resolved frontend-only at EACH Receipt call site from the already-loaded `customers` list by `invoice.customerId` — HistoryScreen via its existing lookup (1769) and the BillScreen post-checkout receipt (App.tsx ~875; BillScreen already receives `customers` prop ~747). Scout correction (T4 evidence): CheckoutSheet has NO Receipt call site, so `selectedCustomer?.name` wiring is replaced by call-site resolution — same prop/interface, same witness, no DTO change; absent/unresolved → receipt renders the line `"Walk-in"` (existing App.tsx 1769 wording — ONE locked behavior, supersedes any omit-line reading). `Invoice` DTO and PosApi unchanged | Khata checkout for "Asha Rao" → receipt shows "Asha Rao"; walk-in/unresolved receipt shows "Walk-in" and never crashes | Name required from DTO (compile error), stale name from previous bill, walk-in receipt shows blank/error, or line omitted | `just check` (tsc) + Playwright b08 khata + walk-in receipt tests asserting exact "Walk-in" text |
      229:       108: | D5 | Theme vs Color Mode decoupled: `ThemeContext` gains `colorMode: 'light'|'dark'` + `toggleColorMode`; `main.tsx` holds independent state persisted at `localStorage['hk-color-mode']` (default `'light'`, fail-closed), passes `mode={colorMode}` to `<Theme>` independent of `hk-theme`; settings surface shows two separate controls (Stone/Y2K theme, Light/Dark color mode); toggling either never alters the other | Set Dark → reload → still Dark + previous theme; switch theme → color mode unchanged; switch mode → theme unchanged | Shared key/toggle (theme switch resets mode), mode not persisted, `mode` prop unwired (DOM stays light), or corrupted slug crashes | Playwright b08: set mode dark → reload persists → switch theme → mode still dark → switch mode → theme still y2k/stone; **DOM effect asserted**: computed `--color-background-body` (or themed surface background) differs between light and dark at same theme; corrupted `hk-color-mode='bogus'` → light default rendered, `hk-theme='bogus'` → stone (other key preserved); extends b07 D5 (69–78) without breaking it |
      230:       109: | D6 | Layout: (#9) empty-Cart scroll container gains bottom padding via Astryx spacing token (`var(--spacing-*)`, no raw px) so `Hold Bills (0/3)` is fully visible at 390x844; (#10) desktop Inventory table sits in a width-constrained Astryx container (max-width from size/spacing token, table width < viewport at 1280x800), header+price cells `whiteSpace: 'nowrap'`, action buttons KEEP `size="lg"` so height comes from the theme token `--size-element-lg: 2.8rem` (=44.8px, main.tsx 18–34) — no raw px anywhere (pos-ui-astryx); only button width/flex may adapt responsively. Mobile card layout unchanged | 390x844 empty cart → Hold Bills heading fully in viewport; 1280x800 inventory → no header/price wrapping, table narrower than viewport, buttons ≥44px tall | Hold Bills clipped, wrapped prices mid-number, tap targets <44px, raw px/hex introduced, or mobile layout regresses | Playwright b08: (#9) bounding-box visibility at 390x844 (b05.spec.ts 216–236 pattern); (#10) at 1280x800 assert computed `whiteSpace === 'nowrap'` on header/price cells, table `boundingBox().width < viewport.width`, every action button `boundingBox().height >= 44`; b07 D11 (240–254) still passes; `astryx doctor` purity gate |
      231:       110: 
      232:       111: **Hard-Stop BLOCKED Rule:**
      233:       112: Any task forcing a `posApi.ts`/Rust/schema change (incl. adding `customerName` to the `Invoice` DTO instead of the display-only prop in D4), changing totals/GST/round-off math, or hand-editing `astryx-themes.ts` is **BLOCKED** — stop and report to sutra; do not improvise. This keeps b-08 frontend-only for the b-09 contract batch.
      234:       113: 
      235:       114: ---
      236:       115: 
      237:       116: ## 3. Locked Interfaces & Data Model
      238:       117: 
      239:       118: ### 3.1 Unique Identity & Tenant Scope
      240:       119: - No data-model change. Display identity only: `Invoice` DTO, `StoreSettings`, loaders all unchanged.
      241:       120: - Persistence additions are frontend-only localStorage keys: existing `hk-theme` (`'stone'|'y2k'`) + new `hk-color-mode` (`'light'|'dark'`). No server/DB copy.
      242:       121: 
      243:       122: ### 3.2 Core Invariants (Immutable)
      244:       123: ```ts
      245:       124: // App.tsx / main.tsx additions (signatures frozen by T1):
      246:       125: type ColorMode = 'light' | 'dark';                 // default 'light'
      247:       126: // SEAM (locked): main.tsx ThemedApp is the SOLE owner of both states + localStorage.
      248:       127: // App.tsx consumes ONLY via ThemeContext — it never reads hk-theme/hk-color-mode directly.
      249:       128: type ThemeContextValue = {
      250:       129:   currentTheme: PosThemeSlug; toggleTheme: () => void;       // existing (hk-theme)
      251:       130:   colorMode: ColorMode; toggleColorMode: () => void;         // NEW: flips light<->dark, persists hk-color-mode
      252:       131: };
      253:       132: // main.tsx render seam (exact wiring):
      254:       133: //   <ThemeContext.Provider value={{ currentTheme, toggleTheme, colorMode, toggleColorMode }}>
      255:       134: //     <Theme theme={currentTheme === 'y2k' ? posThemeY2k : posThemeStone} mode={colorMode}>
      256:       135: //       <App /></Theme></ThemeContext.Provider>
      257:       136: // init fns: initThemeSlug (existing) + initColorMode (NEW, same fail-closed try/catch, default 'light')
      258:       137: // Receipt props gain (display-only, optional):
      259:       138: { invoice: Invoice; products: Product[]; storeSettings: StoreSettings; customerName?: string }
      260:       139: const paymentLabel = (m: string) => m === 'credit_khata' ? 'Credit-Khata' : m; // receipt payment line only
      261:       140: ```
      262:       141: ```ts
      263:       142: // Unchanged (frozen): PosApi interface, Invoice DTO (customerId only), StoreSettings,
      264:       143: // MAX_* bounds, all error codes — grep-verifiable zero-diff in services/posApi.ts + src-tauri/
      265:       144: ```
      266:       145: 
      267:       146: ### 3.3 Swappable Adapters (the only seams that may differ)
      268:       147: | Adapter | Interface | Implementation Location |
      269:       148: |---------|-----------|------------------------|
      270:       149: | `ReceiptCustomerName` | `customerName?: string` prop → display line | Call-site resolution by `invoice.customerId` from loaded `customers`: HistoryScreen lookup (1769) + BillScreen post-checkout receipt (~875, `customers` prop ~747) — frontend resolution only |
      271:       150: | `ThemeSelection` | `hk-theme` ↔ stone/y2k | main.tsx `initThemeSlug`/`toggleTheme` (existing) |
      272:       151: | `ColorModeSelection` | `hk-color-mode` ↔ `<Theme mode>` | main.tsx new state + `mode` prop (b-08 #8) |
      273:       152: 
      274:       153: ### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
      275:       154: | Failure Mode | Where | Fail-Closed Behavior |
      276:       155: |--------------|-------|----------------------|
      277:       156: | **Uninitialized** | localStorage empty/unavailable for `hk-color-mode` | Default `'light'` (existing try/catch pattern); theme defaults Stone. Never throws, never unstyled |
      278:       157: | **Corrupted/Invalid** | `hk-color-mode` ∉ {`light`,`dark`} or `hk-theme` ∉ {`stone`,`y2k`} (tampered/legacy value) | Fail closed per-key: invalid mode → `'light'`, invalid theme → `'stone'`; the other key's valid value is preserved. Never throws, never unstyled |
      279:       158: | **Expired/Deleted** | Receipt for invoice whose `customerId` no longer resolves | `customerName` undefined → renders `"Walk-in"` (D4 locked wording); receipt still renders |
      280:       159: | **Forbidden Combinations** | (a) `credit_khata` + missing customer already blocked upstream by checkout (b-07 rule, unchanged). (b) Theme/color-mode toggles in any order. (c) AccountDrawer two sections open | (a) No b-08 change. (b) Orthogonal: each toggle writes only its own key; no combined invalid state exists. (c) Impossible by construction: single `openSection` state (D1) — opening a section replaces, never adds; asserted in D1 Enforced By |
      281:       160: 
      282:       161: ---
      283:       162: 
      284:       163: ## 4. Boundary Contracts & Limits
      285:       164: 
      286:       165: ### 4.1 Internal Seam Invariants (unchanged unless listed)
      287:       166: | Boundary | Precondition | Postcondition | Max Bound | Typed Error |
      288:       167: |----------|--------------|---------------|-----------|-------------|
      289:       168: | `Receipt` render | invoice + products (+ optional customerName) | Badge/payment-line labels per D3/D4; all money lines identical to pre-b-08 | 58mm thermal width (existing) | none new (display only) |
      290:       169: | `checkout` (display seam only) | existing rules unchanged | Receipt receives resolved name from already-loaded `customers` | — | unchanged (`empty_cart`, `not_found`, ...) |
      291:       170: | `Theme`/`ThemeContext` | `hk-theme`, `hk-color-mode` any valid/invalid/missing values | stone/y2k × light/dark compose independently (4 combos) | 2 themes × 2 modes | none (fail-closed defaults) |
      292:       171: | `AccountDrawer` collapsibles | drawer open | 0 sections open initially; ≤1 open at any time | 5 sections | none |
      293:       172: 
      294:       173: ### 4.2 Untrusted Input Bounds
      295:       174: No new user input in b-08. Existing inputs (customer search query, Client ID when shown in setup state) keep current handling/bounds. No §4.2 parser table — explicitly out of scope; any new input field is BLOCKED per Hard-Stop.
      296:       175: 
      297:       176: ### 4.3 Exact Typed Errors (additive only)
      298:       177: None. `PosApiErrorCode` union unchanged (verify: zero diff in `posApi.ts`, `src-tauri/`).
      299:       178: 
      300:       179: ### 4.4 Environment Assumptions (Each with Check/Fallback)
      301:       180: | Assumption | Check / Fallback |
      302:       181: |------------|------------------|
      303:       182: | Stone + Y2K both render dark mode via `<Theme mode>` | Post-scout `.d.ts` evidence (`colorModes: ["light","dark"]` both); runtime dark visual check at gate — if dark tokens absent, D5 BLOCKED back to sutra, not papered over |
      304:       183: | localStorage available in Playwright | existing try/catch; persistence test fails closed if unavailable |
      305:       184: | Playwright projects 390x844 + 1280x800 exist | `playwright.config.ts` verified at targeted run startup |
      306:       185: | Astryx doctor gate | `npm run build && npx astryx doctor --built dist` fails delivery closed |
      307:       186: 
      308:       187: ---
      309:       188: 
      310:       189: **Handoff:** §§1–4 drafted from b-08 scout digest. `@pramana` triage: `exempt` (reuse `pos-ui-astryx`). Goldfish Round 2 PASS (direct agy toolcall, blocking: 0) → human `approve` received → `@mimansa` factoring in §5 below. No worker before this §5 lint PASS + per-task verify pairing (Step 6).
      311:       190: 
      312:       191: ---
      313:       192: 
      314:       193: ## 5. Factored Execution Tasks
      315:       194: 
      316:       195: Factoring note (shared-file constraint): T3/T4/T5 all edit `apps/pos/src/App.tsx` and are chained `depends_on` in sequence (T2 → T3 → T4 → T5) — same-file slices NEVER dispatch in parallel. T2 spans `main.tsx`+`App.tsx` because the §3.2 seam is atomic (context type in App.tsx, provider+`<Theme mode>` in main.tsx; splitting them leaves a non-compiling intermediate). The only parallel-safe pair is T6 (tests) — and it depends on all impl slices by design (failing-test-first is satisfied inside T6 against landed behavior; impl slices are witnesses-grepped at TN). Per-task verify = the cited `pos-ui-astryx` skill Run Commands (`just check`, Playwright viewports, build+doctor at T1/TN).
      317:       196: 
      318:       197: | ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
      319:       198: |----|-------|------|------------|---------------|----------------|
      320:       199: | T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (ThemeContextValue + colorMode/toggleColorMode seam, Receipt `customerName?` prop, `paymentLabel` credit_khata mapping, hk-color-mode key); zero-diff fence on `posApi.ts` + `src-tauri/**` recorded. No file writes. | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
      321:       200: | T2_theme_wiring | #8 Theme⊥Color-Mode wiring: App.tsx ThemeContext gains `colorMode`/`toggleColorMode` (+fail-closed default `'light'`); main.tsx owns both states, persists `hk-color-mode`, passes `mode={colorMode}` to `<Theme>` per §3.2 seam; header cluster shows two independent controls (existing theme button App.tsx ~350 + NEW Light/Dark button). Invalid slugs fail closed per-key (D5). | isolated | T1_interface_lock | apps/pos/src/main.tsx, apps/pos/src/App.tsx | `just check` |
      322:       201: | T3_account_drawer | #1 AccountDrawer only: 5 collapsibles → single-open state, collapsed by default; header Drive badge (`"Drive connected"` success / `"Not connected"` warning per D1); Client ID input only in not-connected setup state. No other App regions touched. | isolated | T1_interface_lock, T2_theme_wiring | apps/pos/src/App.tsx | `just check` |
      323:       202: | T4_checkout_receipt | #2+#5 shared seam (one slice — CheckoutSheet owns both): move `+ Add new customer` above Selector, delete duplicate selected-customer Text (D2); Receipt badge `On Khata` + payment line `Credit-Khata` iff `credit_khata` else unchanged (D3); `customerName?` prop wired at HistoryScreen lookup; BillScreen post-checkout call-site wiring completes in T5 (same slice chain, BillScreen region) per D4 scout correction, unresolved renders `"Walk-in"`. DTO/PosApi untouched. | isolated | T1_interface_lock, T3_account_drawer | apps/pos/src/App.tsx | `just check` |
      324:       203: | T5_bill_inventory_layout | #9+#10 layout: BillScreen Cart bottom padding via spacing token so `Hold Bills (0/3)` visible empty-cart at 390x844 (D6#9); InventoryScreen desktop Table width-constrained container, header/price `nowrap`, buttons keep `size="lg"` (token `--size-element-lg` ≥44px, no raw px) (D6#10). Mobile cards untouched. | isolated | T1_interface_lock, T4_checkout_receipt | apps/pos/src/App.tsx | `just check` |
      325:       204: | T6_b08_e2e_tests | Playwright witnesses for D1–D6 in new `tests/b08.spec.ts` (390x844 + 1280x800 projects): drawer collapsed/single-open/badge/Client-ID, checkout order+non-duplication+live filter, receipt On-Khata/Credit-Khata/customer-name/Walk-in (+cash counter-witness), theme⊥mode persistence+DOM-mode+corrupted-slug fallback, cart padding visibility, inventory nowrap/width/height assertions. Minimal `b07.spec.ts` updates only where D16 collapsed-default aged out; b07 D5/D11/D13/D15 patterns preserved. | isolated | T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout | apps/pos/tests/b08.spec.ts, apps/pos/tests/b07.spec.ts | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts'` |
      326:       205: | TN_integration_seam | Cross-slice wiring: main.tsx `mode={colorMode}`+`hk-color-mode` ↔ App.tsx context/drawer/checkout/receipt/layout ↔ e2e compose; zero-diff fence proves `customerName` absent from `posApi.ts` (and by §1 fence, `src-tauri/**` untouched — orchestrator runs full `just verify` outside packet). Zero-write seam check. | shared | T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout, T6_b08_e2e_tests | [] | `just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "hk-color-mode" apps/pos/src/main.tsx && grep -q "mode={colorMode}" apps/pos/src/main.tsx && grep -q "toggleColorMode" apps/pos/src/App.tsx && grep -q "customerName" apps/pos/src/App.tsx && grep -q "On Khata" apps/pos/src/App.tsx && ! grep -q "customerName" apps/pos/src/services/posApi.ts` |
      327:       206: 
      328:       207: ---
      329:       208: 
      330:       209: **Status:** DRAFT — Goldfish R2 PASS + human approve received; §5 factoring above pending lint-spec PASS, then Step 6 per-task verify pairing before dispatch.
      331: Added regular file .agent/roles/google-ai-search.md:
      332:         1: # Role: google-ai-search (external free research brain)
      333:         2: 
      334:         3: Purpose: costly web-search / architecture exploration runs in Google AI Mode
      335:         4: (free, effectively unlimited on this machine). OpenCode (paid/limited tokens)
      336:         5: only *verifies* the returned evidence against this repo and turns it into a
      337:         6: spec. You paste prompts there, paste answers back here.
      338:         7: 
      339:         8: Model routing (user-defined, pick in Google AI Mode):
      340:         9: - **Hydrogen** — default: search + reasoning + architecture comparison.
      341:        10: - **Neon** — quick factual lookups only (versions, dates, one API fact).
      342:        11: - **Helium** — optional deep/long synthesis when Hydrogen's answer is thin.
      343:        12: 
      344:        13: Loop:
      345:        14: 1. OpenCode gives you a `TASK` box. Paste it verbatim into Google AI Mode.
      346:        15: 2. Paste back **only** its `PASTE-BACK` section (keep it short — that is the
      347:        16:    token saving).
      348:        17: 3. Say `verify this` here. OpenCode checks claims against repo/official docs,
      349:        18:    rejects hallucinations, and locks usable parts into `.agent/plan/`.
      350:        19: 
      351:        20: ---
      352:        21: 
      353:        22: ## 1. Paste-once role prompt (first message in a new AI Mode chat)
      354:        23: 
      355:        24: ```text
      356:        25: ROLE: google-ai-search — a research engine, not a human expert and not a coder.
      357:        26: You will receive TASK boxes about the "Hal-Khata" project: an offline-first POS
      358:        27: for Indian kirana shops. Stack: Tauri 2 + Rust (sqlx/SQLite, integer paise
      359:        28: money, append-only stock/khata ledgers) + React/Astryx frontend, Playwright
      360:        29: tests, Android APK target, UPI QR payments, ESC/POS printing, Google Drive
      361:        30: backup. No backend budget; single shop, possibly 1-2 devices.
      362:        31: 
      363:        32: RULES:
      364:        33: 1. SEARCH the web for every factual claim (current year is 2026). Prefer
      365:        34:    official docs, release notes, and primary sources over blogs/SEO.
      366:        35: 2. Cite each load-bearing claim with a source URL. No URL = mark it UNVERIFIED.
      367:        36: 3. Never invent APIs, versions, prices, limits, or quotes. If unsure, say so.
      368:        37: 4. Separate FACTS (with citations) from INFERENCE (your reasoning) explicitly.
      369:        38: 5. Give options as a comparison table: approach | cost | complexity |
      370:        39:    offline/Android fit | failure mode. End with ONE recommendation + why.
      371:        40: 6. Flag risks, licensing, privacy, and lock-in. Note what would change the
      372:        41:    recommendation.
      373:        42: 7. Output budget: total answer <= 1200 words. Put the compact PASTE-BACK
      374:        43:    block (see task) LAST, self-contained, <= 400 words.
      375:        44: 8. Do not write application code unless the task explicitly asks for a snippet.
      376:        45: ```
      377:        46: 
      378:        47: ## 2. Task templates (OpenCode fills these in)
      379:        48: 
      380:        49: Search task: `QUESTION: <one precise question> + CONSTRAINTS: <stack, budget,
      381:        50: offline, dates> + SOURCES: official docs only.`
      382:        51: 
      383:        52: Architecture task: `PROBLEM: <failure scenario> + CURRENT DESIGN: <paste the
      384:        53: relevant repo facts> + CONSTRAINTS: <scale, budget, devices> + DECIDE: <the
      385:        54: choice to lock> + compare 2-3 approaches, recommend one, list open questions.`
      386:        55: 
      387:        56: ## 3. Ready-to-run first task (paste this now)
      388:        57: 
      389:        58: ```text
      390:        59: TASK (architecture + search):
      391:        60: PROBLEM: Hal-Khata is offline-first, one SQLite database per device, backup
      392:        61: via Google Drive/manual file. If one shop later uses TWO devices (billing
      393:        62: counter + owner phone), what breaks: stock ledger, khata dues, invoice
      394:        63: numbering, settings? 
      395:        64: SEARCH (2026, official/project sources preferred): how do small offline-first
      396:        65: POS/ledger apps actually sync — append-only event ledger merge, per-entity
      397:        66: last-write-wins, CRDT libraries for SQLite, or a tiny hosted SQLite sync
      398:        67: service? Prices/limits of hosted options, Android/Tauri fit, conflict UX.
      399:        68: CONSTRAINTS: no backend budget to start, paise-integer money must never
      400:        69: diverge silently, invoice numbers must never collide, works fully offline.
      401:        70: DECIDE: the simplest safe sync design for 2 devices, and what to build FIRST
      402:        71: vs defer. List the top 3 unknowns I must verify in my own repo/codebase.
      403:        72: 
      404:        73: PASTE-BACK (<=400 words): recommendation in 3 lines; comparison table;
      405:        74: top risks; citations (title + URL per claim); OPEN QUESTIONS list.
      406:        75: ```
      407:        76: 
      408:        77: ## 4. Architect mode (replaces the old CLI architect — no agy)
      409:        78: 
      410:        79: The Architect used to be an OpenCode agent launching `agy`; it is deleted.
      411:        80: Now the architect runs here, exactly like search tasks above:
      412:        81: 
      413:        82: 1. OpenCode (or `explore`) produces the scout digest + verification recipes.
      414:        83: 2. You paste into Google AI Mode (Hydrogen): the role prompt below, then the
      415:        84:    scout digest, `AGENTS.md`, and `.agent/plan/INDEX.md` contents (AI Mode
      416:        85:    cannot read your disk — you must paste the text).
      417:        86: 3. Paste back only its `PASTE-BACK` block; say `verify this`.
      418:        87: 4. OpenCode checks it against the repo, fixes hallucinations, and only then
      419:        88:    writes `.agent/plan/<batch-id>-spec.md`. The AI Mode architect never
      420:        89:    marks a batch DONE and never writes code.
      421:        90: 
      422:        91: Paste-once architect prompt:
      423:        92: 
      424:        93: ```text
      425:        94: ROLE: architect for Hal-Khata (offline-first Tauri+Rust/SQLite POS, React
      426:        95: Astryx frontend, integer paise money). You are a contract/spec architect,
      427:        96: not a coder. From the pasted scout digest + guidelines ONLY: lock Sections
      428:        97: 1-4 of a spec — scope/forbidden scope, numbered decisions (each with a
      429:        98: verifiable acceptance check), locked interfaces verbatim, failure cases.
      430:        99: Resolve ambiguities fail-closed; separate core invariants from swappable
      431:       100: adapters; flag anything the digest does not answer as OPEN QUESTION.
      432:       101: No invented APIs/signatures. <=1200 words total.
      433:       102: PASTE-BACK (<=400 words, this is all I will forward): decisions table
      434:       103: (id | decision | acceptance check), locked interfaces, open questions.
      435:       104: ```
      436:       105: 
      437:       106: ## 5. When you paste back
      438:       107: 
      439:       108: Paste the whole `PASTE-BACK` block, nothing else. Long raw AI Mode dumps cost
      440:       109: the tokens this role exists to save.
      441: Modified regular file AGENTS.md:
      442:    1    1: # Hal-Khata — Agent Verification Recipes
      443:    2    2: 
      444:         3: ## Top-Level Pipeline Rule (mandatory order, every batch)
      445:         4: 
      446:         5: Global skills (`~/.agents/skills/<name>/SKILL.md`) are **referenced by name at
      447:         6: the stage that owns them**; every handoff/task prompt must cite the skill(s),
      448:         7: spec section, and verify skill for that stage. Roles: `worker-ant`,
      449:         8: `worker-horse`, `goldfish`, `auditor`, `doctor`, `evolver` (custom, in
      450:         9: `~/.config/opencode/opencode.jsonc`) + defaults `build`/`plan`/`explore`/
      451:        10: `general`. There is **no CLI architect and no custom scout** — architect runs
      452:        11: externally in Google AI Mode per `.agent/roles/google-ai-search.md` §4, and
      453:        12: scouting uses the default `explore` role.
      454:        13: 
      455:        14: 1. **Bootstrap** — `@sthapna-bootstrap` (once per repo / when stale, never
      456:        15:    destructive): toolchain, `just` recipes, lint-spec wiring, `.agent/` tree.
      457:        16: 2. **Spec** — `@sutra`: Stage-0 scout (`explore`, read-only, ≤80-line digest
      458:        17:    `.agent/plan/<batch>-scout.md`) → locked spec §§1–4 in `<batch>-spec.md`.
      459:        18: 3. **Verify-for-spec** — `@pramana` triage on the spec: if any trigger fires
      460:        19:    (conserved state, concurrency, hostile input, irreversible migration,
      461:        20:    auth, numeric/temporal), generate/update `.agent/skill/<domain>-verify/
      462:        21:    SKILL.md`, cite it in `referenced_skills`, set `verify_triage: triggered:…`;
      463:        22:    if none fire, `verify_triage: exempt:<reason>` and standard tests only.
      464:        23: 4. **Spec review** — `@goldfish` **always via agy CLI** (`goldfish` agent is
      465:        24:    only a cheap launcher that toolcalls `agy` plan/sandbox; the audit runs on
      466:        25:    external Gemini, never on an OpenCode model, to save rate limits — no
      467:        26:    fallback). Reads only its Handoff Box. `PASS` → human `approve`;
      468:        27:    `REVISE` → patch spec (echo each blocked decision verbatim), re-run
      469:        28:    lint-spec, repeat goldfish fresh. No worker ever starts before PASS.
      470:        29: 5. **Factoring** — `@mimansa`: split spec into T1 shared (interface/oracle
      471:        30:    locks) + isolated slices with disjoint `allowed_paths` (+ final seam task
      472:        31:    when ≥2 slices), §5 tasks, `python3 ~/.agents/scripts/lint-spec.py` PASS.
      473:        32: 6. **Verify-for-tasks** — `@pramana` **per task, before dispatch**: for each
      474:        33:    high-risk slice generate/reuse a local verify skill (existing:
      475:        34:    `customer-settings-verify`, `khata-supplier-verify`, `pos-ui-astryx`, or a
      476:        35:    new `<domain>-verify`; ≤60 lines, ≤15 rules, 5 trust laws, single Run
      477:        36:    Command). **A worker-ant handoff is always the pair {task + how to verify
      478:        37:    that task}** = spec slice + verify-skill path + exact run command.
      479:        38:    Triggered slice without a verify skill ⇒ `BLOCKED`, do not dispatch.
      480:        39:    Multiple verify skills coexist — one per domain/task, cited per task.
      481:        40: 7. **Build** — `worker-ant` executes one slice per fresh call (parallel only
      482:        41:    for disjoint slices, sequential when dependent), failing-test-first,
      483:        42:    following the cited verify skill; ant pool fallback per its profile,
      484:        43:    escalate to `worker-horse` (agy CLI) only when ant fails/is too slow or
      485:        44:    slice is large. Worker never sets `DONE`.
      486:        45: 8. **Stage 3.5 scout + packet** — default `explore` (read-only) checks the
      487:        46:    packet; the packet itself is built deterministically by
      488:        47:    `python3 ~/.agents/scripts/build-audit-packet.py --repo-root /home/m/hal-khata --batch-id <batch>`
      489:        48:    (fresh every round, never LLM-transcribed).
      490:        49: 9. **Audit** — `@audit` via `auditor` agent launching **agy CLI** read-only
      491:        50:    (packet + spec + AGENTS.md only). `PASS` (hygiene-only still passes) →
      492:        51:    step 11. `NEEDS FIXES` → step 10.
      493:        52: 10. **Fix loop** — `@nidana` via `doctor`: deterministic failing reproduction
... [truncated 5050 lines]
`````

## .agent/plan/INDEX.md
```
   1 | | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   2 | | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
   3 | | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
   4 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
   5 | |----------|-------|--------|-----------|---------------|---------------|
   6 | | b-01 | Phase 1: Core POS & Inventory UI (MockPosApi + Astryx) | DONE | .agent/plan/b-01-spec.md | .agent/plan/b-01-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (56 Playwright tests) |
   7 | | b-02 | Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi | DONE | .agent/plan/b-02-spec.md | .agent/plan/b-02-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (cargo test 24 passed, Playwright 58 passed) |
   8 | | b-03 | Phase 3: Y2K UI Refinement, Smart SKU/Batches, Dynamic UPI QR & WhatsApp PNG Receipts | DONE | .agent/plan/b-03-spec.md | .agent/plan/b-03-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (82 Playwright + 28 cargo tests) |
   9 | | b-03.1 | Phase 3.1: Real-Device Bugfixes & Mobile Billing UX | DONE | .agent/plan/b-03.1-spec.md | .agent/plan/b-03.1-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (106 Playwright + 30 cargo tests) |
  10 | | b-04 | Phase 4: Unified Counter Hardware (Camera + USB/HID Scanner + ESC/POS Printing) | DONE | .agent/plan/b-04-spec.md | .agent/plan/b-04-goldfish.md | Goldfish PASS → Worker verify PASS (121 Playwright + 39 cargo) → Reviewer PASS, ZERO DRIFT; just verify clean |
  11 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | just verify EXIT 0 — Playwright **123 passed**, cargo **44 passed**; `cargo check --target aarch64-linux-android` **exit:0**; desktop `cargo check` **0 warnings**; `npm run build && npx astryx doctor --built dist` — **pass 25 / warn 0 / fail 0**; `identifier == "com.halkhata.pos"` ✓ |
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
  39 |   type Product, type Customer, type CartItem, type HeldBill, type Invoice,
  40 |   type StockInsight, type KhataEntry, type Unit, type PosApi, type Result,
  41 |   type StoreSettings, type ProductBatch, type ImportProduct, type ImportResult,
  42 |   type PrintResult, type PrinterInfo, type StoreSettingsHardware, type ScanVariantItem,
  43 |   type RoundOffMode, type InsightsReport, type BackupArtifact, type GoogleDriveBackupInfo,
  44 | } from "./services/posApi";
  45 | 
  46 | // Bottom tab bar (b-03 D12/D13 + b-07 D1/D2): 1-word labels, custom SVG icons.
  47 | export type PosThemeSlug = "stone" | "y2k";
  48 | export type ColorMode = "light" | "dark";
  49 | export const ThemeContext = createContext<{
  50 |   currentTheme: PosThemeSlug; toggleTheme: () => void;
  51 |   colorMode: ColorMode; toggleColorMode: () => void;
  52 | }>({
  53 |   currentTheme: "stone",
  54 |   toggleTheme: () => undefined,
  55 |   colorMode: "light",
  56 |   toggleColorMode: () => undefined,
  57 | });
  58 | export function usePosTheme() {
  59 |   return useContext(ThemeContext);
  60 | }
  61 | 
  62 | export type SvgIconName =
  63 |   | "bill" | "history" | "stock" | "khata" | "scan" | "account"
  64 |   | "pause" | "qr" | "camera" | "file" | "message" | "check" | "trash"
  65 |   | "sun" | "moon" | "chevron-down" | "close";
  66 | 
  67 | const ICON_PATHS: Record<SvgIconName, ReactElement> = {
  68 |   bill: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>),
  69 |   history: (<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>),
  70 |   stock: (<><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>),
  71 |   khata: (<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>),
  72 |   scan: (<><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M7 8v8" /><path d="M11 8v8" /><path d="M15 8v8" /><path d="M18 8v8" /></>),
  73 |   account: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></>),
  74 |   pause: (<><circle cx="12" cy="12" r="10" /><line x1="10" y1="15" x2="10" y2="9" /><line x1="14" y1="15" x2="14" y2="9" /></>),
  75 |   qr: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3z" /><path d="M21 14v.01" /><path d="M14 21v.01" /><path d="M21 21v.01" /><path d="M17 17h4v4h-4z" /></>),
  76 |   camera: (<><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></>),
  77 |   file: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M10 13c-.5.5-1 1-1 2s.5 1.5 1 2" /><path d="M14 13c.5.5 1 1 1 2s-.5 1.5-1 2" /></>),
  78 |   message: (<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></>),
  79 |   check: (<polyline points="20 6 9 17 4 12" />),
  80 |   trash: (<><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></>),
  81 |   sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></>),
  82 |   moon: (<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />),
  83 |   "chevron-down": (<polyline points="6 9 12 15 18 9" />),
  84 |   close: (<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>),
  85 | };
  86 | 
  87 | export function SvgIcon({ name }: { name: SvgIconName }) {
  88 |   return (
  89 |     <svg
  90 |       viewBox="0 0 24 24"
  91 |       fill="none"
  92 |       stroke="currentColor"
  93 |       strokeWidth={2}
  94 |       strokeLinecap="round"
  95 |       strokeLinejoin="round"
  96 |       aria-hidden="true"
  97 |       focusable="false"
  98 |       style={{ width: "1.5rem", height: "1.5rem", flexShrink: 0 }}
  99 |     >
 100 |       {ICON_PATHS[name]}
 101 |     </svg>
 102 |   );
 103 | }
 104 | 
 105 | const ROUTES = [
 106 |   { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
 107 |   { path: "/history", label: "History", icon: "history" as SvgIconName },
 108 |   { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
 109 |   { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
 110 | ] as const;
 111 | type RoutePath = (typeof ROUTES)[number]["path"];
 112 | // /insights is reachable from the Account drawer (Stats moved off bottom nav).
 113 | type AnyRoute = RoutePath | "/insights";
 114 | const ALL_PATHS: readonly AnyRoute[] = [...ROUTES.map((r) => r.path), "/insights"] as AnyRoute[];
 115 | 
 116 | // Theme tokens (--size-element-*) set control height; stepper width needs
 117 | // this single minWidth override to reach a 44px tap target (Decision D2).
 118 | const TAP_WIDTH = { minWidth: "2.8rem" } as const;
 119 | 
 120 | function fmt(paise: number): string {
 121 |   return `₹${(paise / 100).toFixed(2)}`;
 122 | }
 123 | // Signed currency for round-off display (e.g. -₹0.50, ₹0.20).
 124 | function fmtSigned(paise: number): string {
 125 |   return `${paise < 0 ? "-" : ""}₹${(Math.abs(paise) / 100).toFixed(2)}`;
 126 | }
 127 | function routeFromPath(): AnyRoute {
 128 |   const p = window.location.pathname;
 129 |   return ALL_PATHS.some((r) => r === p) ? (p as AnyRoute) : "/bill";
 130 | }
 131 | function stockBadge(p: Product): { label: string; variant: "success" | "warning" | "error" } {
 132 |   if (p.stockQty <= 0) return { label: "Out", variant: "error" };
 133 |   if (p.stockQty <= p.lowThreshold) return { label: "Low", variant: "warning" };
 134 |   return { label: "OK", variant: "success" };
 135 | }
 136 | function stepFor(unit: Unit): number { return unit === "g" ? 100 : 1; }
 137 | function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }
 138 | // b-07 D10: finite positive rupees -> paise, otherwise a typed inline Error.
 139 | function parseRupeesInput(v: string): { ok: true; paise: number } | { ok: false; error: string } {
 140 |   const rupees = Number(v.trim());
 141 |   if (v.trim() === "" || !Number.isFinite(rupees) || rupees <= 0) return { ok: false, error: "Enter valid amount" };
 142 |   const paise = Math.round(rupees * 100);
 143 |   if (!Number.isSafeInteger(paise)) return { ok: false, error: "Enter valid amount" };
 144 |   return { ok: true, paise };
 145 | }
 146 | // b-07 D9/D15: ISO -> local "23 Dec 2026, 10:40 AM".
 147 | function fmtDateTime(iso: string): string {
 148 |   const d = new Date(iso);
 149 |   if (Number.isNaN(d.getTime())) return iso;
 150 |   return d
 151 |     .toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true })
 152 |     .replace(/\b(am|pm)\b/i, (m) => m.toUpperCase());
 153 | }
 154 | // b-07 D8/D13: Advance (negative balance) shown as positive rupees, never "-₹".
 155 | function fmtBalance(paise: number): string {
 156 |   if (paise < 0) return `Advance ${fmt(-paise)}`;
 157 |   if (paise > 0) return `Due ${fmt(paise)}`;
 158 |   return "Settled";
 159 | }
 160 | function customerBadge(c: Customer): { label: string; variant: "error" | "warning" | "success" } {
 161 |   if (c.creditBalancePaise > 0) return { label: `Due ${fmt(c.creditBalancePaise)}`, variant: "error" };
 162 |   if (c.creditBalancePaise < 0) return { label: `Advance ${fmt(-c.creditBalancePaise)}`, variant: "warning" };
 163 |   return { label: "Settled", variant: "success" };
 164 | }
 165 | // b-07 D7: Due (highest first) -> Advance -> Settled.
 166 | function sortCustomers(list: Customer[]): Customer[] {
 167 |   const rank = (c: Customer) => (c.creditBalancePaise > 0 ? 0 : c.creditBalancePaise < 0 ? 1 : 2);
 168 |   return [...list].sort((a, b) => {
 169 |     const r = rank(a) - rank(b);
 170 |     if (r !== 0) return r;
 171 |     if (rank(a) === 0) return b.creditBalancePaise - a.creditBalancePaise;
 172 |     if (rank(a) === 1) return a.creditBalancePaise - b.creditBalancePaise;
 173 |     return a.name.localeCompare(b.name);
 174 |   });
 175 | }
 176 | // Product image sources: data URLs (mock/web) pass through; absolute Tauri
 177 | // paths load via the assetProtocol scope ($APPDATA/product_images/**).
 178 | function productImageSrc(product: Product): string | undefined {
 179 |   const path = product.imagePath;
 180 |   if (!path) return undefined;
 181 |   if (path.startsWith("data:")) return path;
 182 |   if (path.startsWith("/")) return convertFileSrc(path);
 183 |   return undefined;
 184 | }
 185 | 
 186 | function buildUpiUri(upiId: string, shopName: string, totalPaise: number, note: string): string {
 187 |   const am = (totalPaise / 100).toFixed(2);
 188 |   return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(shopName)}&am=${am}&cu=INR&tn=${encodeURIComponent(note)}`;
 189 | }
 190 | 
 191 | function UpiQrImage({ uri }: { uri: string }) {
 192 |   const [dataUrl, setDataUrl] = useState("");
 193 |   useEffect(() => {
 194 |     let cancelled = false;
 195 |     void QRCode.toDataURL(uri, { margin: 1, width: 256 })
 196 |       .then((u) => { if (!cancelled) setDataUrl(u); })
 197 |       .catch(() => { if (!cancelled) setDataUrl(""); });
 198 |     return () => { cancelled = true; };
 199 |   }, [uri]);
 200 |   if (!dataUrl) return null;
 201 |   return (
 202 |     <VStack gap={1} align="center">
 203 |       <Thumbnail src={dataUrl} alt="UPI QR code" label="UPI QR code" style={{ width: "10rem", height: "10rem" }} />
 204 |       <Text type="code" hasTabularNumbers>{uri}</Text>
 205 |     </VStack>
 206 |   );
 207 | }
 208 | 
 209 | function buildReceiptText(invoice: Invoice, products: Product[], shopName: string): string {
 210 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 211 |   const lines = [
 212 |     shopName,
 213 |     `Invoice ${invoice.invoiceNo}`,
 214 |     ...invoice.items.map((item) => `${nameOf(item.productId)} x${item.qty} ${fmt(lineGrossPaise(item))}`),
 215 |     `Subtotal ${fmt(invoice.subtotalPaise)}`,
 216 |     `CGST ${fmt(invoice.cgstPaise)}`,
 217 |     `SGST ${fmt(invoice.sgstPaise)}`,
 218 |     `Discount ${fmt(invoice.discountPaise)}`,
 219 |     `Round-off ${fmtSigned(invoice.roundOffPaise)}`,
 220 |     `Total ${fmt(invoice.totalPaise)}`,
 221 |     `Payment ${invoice.paymentMode}`,
 222 |   ];
 223 |   return lines.join("\n");
 224 | }
 225 | 
 226 | async function renderReceiptPng(invoice: Invoice, products: Product[], shopName: string): Promise<string> {
 227 |   const text = buildReceiptText(invoice, products, shopName);
 228 |   const lines = text.split("\n");
 229 |   const canvas = document.createElement("canvas");
 230 |   canvas.width = 640;
 231 |   canvas.height = Math.max(480, 80 + lines.length * 36);
 232 |   const ctx = canvas.getContext("2d");
 233 |   if (!ctx) throw new Error("Canvas unavailable");
 234 |   ctx.fillStyle = "white";
 235 |   ctx.fillRect(0, 0, canvas.width, canvas.height);
 236 |   ctx.fillStyle = "black";
 237 |   ctx.font = "28px monospace";
 238 |   lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
 239 |   return canvas.toDataURL("image/png");
 240 | }
 241 | 
 242 | // 256x256 WebP via canvas center-crop resize (b-03 D5).
 243 | async function resizeImageToWebp(file: File): Promise<string> {
 244 |   const url = URL.createObjectURL(file);
 245 |   try {
 246 |     const img = await new Promise<HTMLImageElement>((resolve, reject) => {
 247 |       const i = new Image();
 248 |       i.onload = () => resolve(i);
 249 |       i.onerror = () => reject(new Error("Could not read image"));
 250 |       i.src = url;
 251 |     });
 252 |     const canvas = document.createElement("canvas");
 253 |     canvas.width = 256; canvas.height = 256;
 254 |     const ctx = canvas.getContext("2d");
 255 |     if (!ctx) throw new Error("Canvas unavailable");
 256 |     const scale = Math.max(256 / img.width, 256 / img.height);
 257 |     const w = img.width * scale; const h = img.height * scale;
 258 |     ctx.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
 259 |     return canvas.toDataURL("image/webp", 0.85);
 260 |   } finally {
 261 |     URL.revokeObjectURL(url);
 262 |   }
 263 | }
 264 | 
 265 | const IMPORT_AI_PROMPT = `You are given a kirana shop stock list. Reply with ONLY a JSON array (no prose) of objects with these fields:
 266 | name (string), sellingPriceRupees (number, decimal rupees), costPriceRupees (number),
 267 | stockQty (number), unit ("pcs"|"kg"|"g"|"ltr"), gstRatePercent (0|5|12|18|28), barcode (string|null).
 268 | Example: [{"name":"Tata Salt 1kg","sellingPriceRupees":28,"costPriceRupees":24,"stockQty":50,"unit":"pcs","gstRatePercent":0,"barcode":"890100100001"}]`;
 269 | 
 270 | function Feedback({ message, isError }: { message: string; isError?: boolean }) {
 271 |   if (!message) return null;
 272 |   return <Badge label={message} variant={isError ? "error" : "success"} />;
 273 | }
 274 | 
 275 | export function App() {
 276 |   const { currentTheme, toggleTheme, colorMode, toggleColorMode } = usePosTheme();
 277 |   const api = useMemo<PosApi>(() => getPosApi(), []);
 278 |   const [route, setRoute] = useState<AnyRoute>(() => routeFromPath());
 279 |   const [products, setProducts] = useState<Product[]>([]);
 280 |   const [customers, setCustomers] = useState<Customer[]>([]);
 281 |   const [cart, setCart] = useState<CartItem[]>([]);
 282 |   const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
 283 |   const [insights, setInsights] = useState<StockInsight[]>([]);
 284 |   const [insightsSummary, setInsightsSummary] = useState<InsightsReport | null>(null);
 285 |   const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
 286 |   const [globalError, setGlobalError] = useState("");
 287 |   const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
 288 |   const [checkoutOpen, setCheckoutOpen] = useState(false);
 289 |   const [settingsOpen, setSettingsOpen] = useState(false);
 290 |   const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
 291 |   const isMobile = useMediaQuery("(max-width: 47.99em)");
 292 | 
 293 |   const refresh = useCallback(async () => {
 294 |     const [p, c, cartRes, held, ins, settings, summary] = await Promise.all([
 295 |       api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
 296 |       api.getStoreSettings(), api.getInsightsSummary(),
 297 |     ]);
 298 |     if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
 299 |     if (c.ok) setCustomers(c.value);
 300 |     if (cartRes.ok) setCart(cartRes.value);
 301 |     if (held.ok) setHeldBills(held.value);
 302 |     if (ins.ok) setInsights(ins.value);
 303 |     if (summary.ok) setInsightsSummary(summary.value);
 304 |     if (settings.ok) setStoreSettings(settings.value);
 305 |   }, [api]);
 306 | 
 307 |   useEffect(() => { void refresh(); }, [refresh, route]);
 308 | 
 309 |   // Auto-print result listener hoisted to the top-level App shell (D17):
 310 |   // CheckoutSheet unmounts on close, so the listener must live here.
 311 |   useEffect(() => {
 312 |     let cancelled = false;
 313 |     let unlisten: (() => void) | undefined;
 314 |     listen<PrintResult>('printer:auto-print-result', (event) => {
 315 |       if (!event.payload.success) {
 316 |         setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
 317 |       }
 318 |     }).then((fn) => {
 319 |       if (cancelled) fn();
 320 |       else unlisten = fn;
 321 |     }).catch(() => { /* non-Tauri (mock/web) */ });
 322 |     return () => {
 323 |       cancelled = true;
 324 |       unlisten?.();
 325 |     };
 326 |   }, []);
 327 | 
 328 |   useEffect(() => {
 329 |     const onPop = () => setRoute(routeFromPath());
 330 |     window.addEventListener("popstate", onPop);
 331 |     return () => window.removeEventListener("popstate", onPop);
 332 |   }, []);
 333 | 
 334 |   const navigate = useCallback((path: AnyRoute) => (e?: { preventDefault?: () => void }) => {
 335 |     e?.preventDefault?.();
 336 |     window.history.pushState(null, "", path);
 337 |     setRoute(path);
 338 |   }, []);
 339 | 
 340 |   const totals = previewInvoiceTotals(cart, products);
 341 |   const cartCount = cart.reduce((s, i) => s + i.qty, 0);
 342 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 343 | 
 344 |   return (
 345 |     <>
 346 |       <style>{`.app-shell-main::-webkit-scrollbar,main::-webkit-scrollbar{width:8px} .app-shell-main::-webkit-scrollbar-thumb,main::-webkit-scrollbar-thumb{background:var(--color-border)}`}</style>
 347 |     <AppShell
 348 |       contentPadding={4}
 349 |       topNav={
 350 |         <TopNav
 351 |           label="Main"
 352 |           heading={<TopNavHeading heading={shopName} />}
 353 |           endContent={
 354 |             <HStack gap={1} vAlign="center">
 355 |               <Button
 356 |                 label={currentTheme === "stone" ? "Switch to Y2K theme" : "Switch to Stone theme"}
 357 |                 isIconOnly
 358 |                 size="lg"
 359 |                 variant="ghost"
 360 |                 icon={<SvgIcon name={currentTheme === "stone" ? "sun" : "moon"} />}
 361 |                 onClick={toggleTheme}
 362 |               />
 363 |               <Button
 364 |                 label={colorMode === "light" ? "Switch to dark mode" : "Switch to light mode"}
 365 |                 isIconOnly
 366 |                 size="lg"
 367 |                 variant="ghost"
 368 |                 icon={<SvgIcon name={colorMode === "light" ? "moon" : "sun"} />}
 369 |                 onClick={toggleColorMode}
 370 |               />
 371 |               <Button
 372 |                 label="Account"
 373 |                 isIconOnly
 374 |                 size="lg"
 375 |                 variant="ghost"
 376 |                 icon={<SvgIcon name="account" />}
 377 |                 onClick={() => setAccountDrawerOpen(true)}
 378 |               />
 379 |             </HStack>
 380 |           }
 381 |         />
 382 |       }
 383 |     >
 384 |       <Layout
 385 |         height="fill"
 386 |         contentWidth="26.25rem"
 387 |         footer={
 388 |           <LayoutFooter hasDivider padding={2} label="Bottom bar">
 389 |             <VStack gap={2}>
 390 |               {route === "/bill" && (
 391 |                 <HStack gap={3} vAlign="center" justify="between">
 392 |                   <Text type="large" weight="bold" hasTabularNumbers>
 393 |                     {`${fmt(totals.totalPaise)} • ${cartCount} item${cartCount === 1 ? "" : "s"}`}
 394 |                   </Text>
 395 |                   <Button label="Checkout" variant="primary" size="lg" isDisabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} />
 396 |                 </HStack>
 397 |               )}
 398 |               <nav aria-label="Primary navigation">
 399 |                 <Grid columns={4} gap={0} width="100%">
 400 |                   {ROUTES.map((r) => {
 401 |                     const isActive = route === r.path;
 402 |                     return (
 403 |                       <Button
 404 |                         key={r.path}
 405 |                         label={r.label}
 406 |                         size="lg"
 407 |                         variant="ghost"
 408 |                         width="100%"
 409 |                         onClick={() => navigate(r.path)()}
 410 |                       >
 411 |                         <VStack gap={0} align="center">
 412 |                           <span
 413 |                             style={{
 414 |                               display: "inline-flex",
 415 |                               alignItems: "center",
 416 |                               justifyContent: "center",
 417 |                               width: "3.5rem",
 418 |                               height: "2rem",
 419 |                               borderRadius: "var(--radius-full)",
 420 |                               background: isActive ? "var(--color-accent)" : "transparent",
 421 |                               color: isActive ? "var(--color-on-accent)" : "inherit",
 422 |                             }}
 423 |                           >
 424 |                             <SvgIcon name={r.icon} />
 425 |                           </span>
 426 |                           <Text type="supporting" {...(isActive ? { weight: "bold" as const } : {})}>{r.label}</Text>
 427 |                         </VStack>
 428 |                       </Button>
 429 |                     );
 430 |                   })}
 431 |                 </Grid>
 432 |               </nav>
 433 |             </VStack>
 434 |           </LayoutFooter>
 435 |         }
 436 |       >
 437 |         <LayoutContent>
 438 |           <VStack gap={4}>
 439 |             <Feedback message={globalError} isError />
 440 |             {route === "/bill" && (
 441 |               <BillScreen api={api} products={products} cart={cart} heldBills={heldBills} customers={customers}
 442 |                 refresh={refresh} lastInvoice={lastInvoice} storeSettings={storeSettings}
 443 |                 onCheckout={() => setCheckoutOpen(true)}
 444 |                 onNewBill={() => setLastInvoice(null)}
 445 |                 settingsOpen={settingsOpen || accountDrawerOpen} checkoutOpen={checkoutOpen} isMobile={isMobile} />
 446 |             )}
 447 |             {route === "/history" && (
 448 |               <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} />
 449 |             )}
 450 |             {route === "/inventory" && (
 451 |               <InventoryScreen api={api} products={products} refresh={refresh} isMobile={isMobile} />
 452 |             )}
 453 |             {route === "/insights" && (
 454 |               <InsightsScreen products={products} insights={insights} summary={insightsSummary} />
 455 |             )}
 456 |             {route === "/customers" && (
 457 |               <CustomersScreen api={api} customers={customers} refresh={refresh} isMobile={isMobile} />
 458 |             )}
 459 |           </VStack>
 460 |         </LayoutContent>
 461 |       </Layout>
 462 |       <CheckoutSheet
 463 |         api={api} products={products} cart={cart} customers={customers} storeSettings={storeSettings}
 464 |         onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
 465 |         isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
 466 |         onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
 467 |         refresh={refresh}
 468 |       />
 469 |       <StoreSettingsSheet
 470 |         api={api} settings={storeSettings}
 471 |         isOpen={settingsOpen} onOpenChange={setSettingsOpen}
 472 |         onSaved={() => void refresh()} isMobile={isMobile}
 473 |       />
 474 |       {accountDrawerOpen && (
 475 |         <AccountDrawer
 476 |           api={api} settings={storeSettings} summary={insightsSummary}
 477 |           isOpen={accountDrawerOpen}
 478 |           onOpenChange={setAccountDrawerOpen}
 479 |           onOpenSettings={() => { setAccountDrawerOpen(false); setSettingsOpen(true); }}
 480 |           onOpenInsights={() => { setAccountDrawerOpen(false); navigate("/insights")(); }}
 481 |           onSaved={() => void refresh()}
 482 |         />
 483 |       )}
 484 |     </AppShell>
 485 |     </>
 486 |   );
 487 | }
 488 | 
 489 | function useAction() {
 490 |   const [error, setError] = useState("");
 491 |   const [notice, setNotice] = useState("");
 492 |   const run = useCallback(async <T,>(action: () => Promise<Result<T>>, success?: string): Promise<Result<T> | null> => {
 493 |     const res = await action();
 494 |     if (res.ok) { setError(""); if (success) setNotice(success); return res; }
 495 |     setNotice(""); setError(res.error.message); return res;
 496 |   }, []);
 497 |   return { error, notice, setError, setNotice, run };
 498 | }
 499 | 
 500 | // Receipt payment line only (§3.2): 'credit_khata' renders "Credit-Khata"; all other modes render unchanged.
 501 | const paymentLabel = (m: string) => (m === "credit_khata" ? "Credit-Khata" : m);
 502 | 
 503 | function Receipt({ invoice, products, storeSettings, onNewBill, hideShareOnWhatsApp, customerName }: {
 504 |   invoice: Invoice; products: Product[]; storeSettings?: StoreSettings | null;
 505 |   onNewBill?: () => void;
 506 |   hideShareOnWhatsApp?: boolean;
 507 |   customerName?: string;
 508 | }) {
 509 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 510 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 511 |   const [receiptPng, setReceiptPng] = useState("");
 512 | 
 513 |   const shareOnWhatsApp = async () => {
 514 |     const pngDataUrl = await renderReceiptPng(invoice, products, shopName).catch(() => "");
 515 |     if (!pngDataUrl) return;
 516 |     setReceiptPng(pngDataUrl);
 517 |     const text = buildReceiptText(invoice, products, shopName);
 518 |     const fileName = `receipt-${invoice.invoiceNo}.png`;
 519 | 
 520 |     // 1. Write PNG bytes to a real cache file (required for sharekit on Android).
 521 |     let tempFilePath: string | null = null;
 522 |     try {
 523 |       const base64 = pngDataUrl.split(",")[1] || pngDataUrl;
 524 |       const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
 525 |       await writeFile(fileName, bytes, { baseDir: BaseDirectory.Cache });
 526 |       const cacheDir = await appCacheDir();
 527 |       tempFilePath = await join(cacheDir, fileName);
 528 |     } catch { /* fall through to wa.me */ }
 529 | 
 530 |     // 2. Native share via tauri-plugin-sharekit (real file path).
 531 |     if (tempFilePath) {
 532 |       try {
 533 |         await shareFile(`file://${tempFilePath}`, { mimeType: "image/png", title: text });
 534 |         return; // Success on device
 535 |       } catch { /* fall through to wa.me */ }
 536 |     }
 537 | 
 538 |     // 3. Fallback: wa.me via tauri-plugin-opener openUrl.
 539 |     try {
 540 |       await openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
 541 |       return;
 542 |     } catch { /* fall through to browser */ }
 543 | 
 544 |     // 4. Last resort (mock/web): download PNG + window.open wa.me.
 545 |     const a = document.createElement("a");
 546 |     a.href = pngDataUrl;
 547 |     a.download = fileName;
 548 |     document.body.appendChild(a);
 549 |     a.click();
 550 |     a.remove();
 551 |     window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
 552 |   };
 553 | 
 554 |   return (
 555 |     <Card padding={3}>
 556 |       <VStack gap={1}>
 557 |         <Heading level={3} id="receipt-heading" tabIndex={-1}>58mm Thermal Receipt</Heading>
 558 |         <Badge label={invoice.paymentMode === "credit_khata" ? "On Khata" : "Paid"}
 559 |           variant={invoice.paymentMode === "credit_khata" ? "warning" : "success"} />
 560 |         <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
 561 |         <Text type="body" display="block">{shopName}</Text>
 562 |         <Text type="body" display="block">{customerName && customerName.trim() !== "" ? customerName : "Walk-in"}</Text>
 563 |         {invoice.items.map((item) => (
 564 |           <Text key={item.productId} type="code" display="block">
 565 |             {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
 566 |           </Text>
 567 |         ))}
 568 |         <Text type="code" display="block" justify="end">{`Subtotal  ${fmt(invoice.subtotalPaise)}`}</Text>
 569 |         <Text type="code" display="block" justify="end">{`CGST  ${fmt(invoice.cgstPaise)}`}</Text>
 570 |         <Text type="code" display="block" justify="end">{`SGST  ${fmt(invoice.sgstPaise)}`}</Text>
 571 |         <Text type="code" display="block" justify="end">{`Discount  ${fmt(invoice.discountPaise)}`}</Text>
 572 |         <Text type="code" display="block" justify="end">{`Round-off  ${fmtSigned(invoice.roundOffPaise)}`}</Text>
 573 |         <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
 574 |         <Text type="code" display="block" justify="end">{`Payment  ${paymentLabel(invoice.paymentMode)}`}</Text>
 575 |         {invoice.paymentMode === "upi" && storeSettings?.upiId && (
 576 |           <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
 577 |         )}
 578 |         {receiptPng && (
 579 |           <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
 580 |         )}
 581 |         <HStack gap={2} wrap="wrap">
 582 |           {!hideShareOnWhatsApp && (
 583 |             <Button label="Share on WhatsApp" variant="secondary" size="lg"
 584 |               icon={<SvgIcon name="message" />} onClick={() => void shareOnWhatsApp()} />
 585 |           )}
 586 |           {onNewBill && (
 587 |             <Button label="New Bill" variant="primary" size="lg" icon={<SvgIcon name="check" />} onClick={onNewBill} />
 588 |           )}
 589 |         </HStack>
 590 |       </VStack>
 591 |     </Card>
 592 |   );
 593 | }
 594 | 
 595 | function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }: {
 596 |   api: PosApi; settings: StoreSettings | null;
 597 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSaved: () => void;
 598 |   isMobile: boolean;
 599 | }) {
 600 |   const [shopName, setShopName] = useState("");
 601 |   const [upiId, setUpiId] = useState("");
 602 |   const [phone, setPhone] = useState("");
 603 |   const [address, setAddress] = useState("");
 604 |   const [gstin, setGstin] = useState("");
 605 |   const [hardware, setHardware] = useState<StoreSettingsHardware>({
 606 |     printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
 607 |   });
 608 |   const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
 609 |   const [scannerTestValue, setScannerTestValue] = useState("");
 610 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
 611 |   const [invoicePrefix, setInvoicePrefix] = useState("");
 612 |   const { error, notice, setError, run } = useAction();
 613 | 
 614 |   // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
 615 |   useHidScanner({
 616 |     enabled: isOpen && !isMobile,
 617 |     onScan: (code) => setScannerTestValue(code),
 618 |   });
 619 | 
 620 |   useEffect(() => {
 621 |     if (isOpen && settings) {
 622 |       setShopName(settings.shopName);
 623 |       setUpiId(settings.upiId ?? "");
 624 |       setPhone(settings.phone ?? "");
 625 |       setAddress(settings.address ?? "");
 626 |       setGstin(settings.gstin ?? "");
 627 |       setHardware(settings.hardware);
 628 |       setRoundOffMode(settings.roundOffMode ?? "customer");
 629 |       setInvoicePrefix(settings.invoicePrefix);
 630 |       setError("");
 631 |     }
 632 |   }, [isOpen, settings, setError]);
 633 | 
 634 |   const refreshPrinters = async () => {
 635 |     const res = await api.listPrinters();
 636 |     if (res.ok) setPrinters(res.value); else setError(res.error.message);
 637 |   };
 638 | 
 639 |   const upiReady = upiId.trim() !== "";
 640 | 
 641 |   return (
 642 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
 643 |       <VStack gap={3}>
 644 |         <Heading level={2}>Store Settings</Heading>
 645 |         <Feedback message={error} isError />
 646 |         <Feedback message={notice} />
 647 |         <TextInput label="Shop name" value={shopName} onChange={(v) => setShopName(v)} />
 648 |         <TextInput label="UPI ID (VPA)" placeholder="shop@okbank" value={upiId} onChange={(v) => setUpiId(v)} />
 649 |         <Badge
 650 |           label={upiReady ? "Dynamic UPI QR active" : "UPI QR needs setup"}
 651 |           variant={upiReady ? "success" : "warning"}
 652 |         />
 653 |         <TextInput label="Phone" value={phone} onChange={(v) => setPhone(v)} />
 654 |         <TextInput label="Address" value={address} onChange={(v) => setAddress(v)} />
 655 |         <TextInput label="GSTIN" value={gstin} onChange={(v) => setGstin(v)} />
 656 |         <TextInput label="Invoice Prefix" value={invoicePrefix} onChange={setInvoicePrefix} />
 657 |         <Selector label="Rounding mode" options={[
 658 |           { value: "customer", label: "Customer-Favored" },
 659 |           { value: "shop", label: "Shop-Favored" },
 660 |           { value: "off", label: "Off / Manual" },
 661 |         ]} value={roundOffMode} onChange={(v) => setRoundOffMode((v as RoundOffMode | null) ?? "customer")} />
 662 |         {settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress && (
 663 |           <HStack gap={2} vAlign="center" wrap="wrap">
 664 |             <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
 665 |             <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
 666 |               const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
 667 |               if (res?.ok) onSaved();
 668 |             }} />
 669 |           </HStack>
 670 |         )}
 671 |         <Section>
 672 |           <VStack gap={3}>
 673 |             <Heading level={2}>Counter Hardware</Heading>
 674 |             <Selector
 675 |               label="Paper Width"
 676 |               options={[
 677 |                 { value: "58", label: "58mm (32 chars)" },
 678 |                 { value: "80", label: "80mm (48 chars)" },
 679 |               ]}
 680 |               value={String(hardware.paperWidth)}
 681 |               onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
 682 |             />
 683 |             <HStack gap={2} wrap="wrap" vAlign="center">
 684 |               <Text type="label">Printer</Text>
 685 |               <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
 686 |             </HStack>
 687 |             {printers.length === 0 && (
 688 |               <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
 689 |             )}
 690 |             <List hasDividers>
 691 |               {printers.map((p) => (
 692 |                 <ListItem key={p.id} label={p.name}
 693 |                   description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
 694 |                   endContent={
 695 |                     <Button
 696 |                       label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
 697 |                       size="lg"
 698 |                       variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
 699 |                       onClick={() => setHardware({
 700 |                         ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
 701 |                       })}
 702 |                     />
 703 |                   } />
 704 |               ))}
 705 |             </List>
 706 |             <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
 707 |               const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
 708 |               if (saved?.ok) {
 709 |                 onSaved();
 710 |                 const test = await api.printTestReceipt();
 711 |                 if (!test.ok) setError(test.error.message);
 712 |                 else if (!test.value.success) setError(test.value.message ?? "Test print failed");
 713 |                 else setError("");
 714 |               }
 715 |             }} />
 716 |             <HStack gap={2} vAlign="center" wrap="wrap">
 717 |               <Text type="label">Auto-Print on Checkout</Text>
 718 |               <Button
 719 |                 label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
 720 |                 variant={hardware.autoPrint ? 'primary' : 'ghost'}
 721 |                 size="lg"
 722 |                 onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
 723 |               />
 724 |             </HStack>
 725 |             <VStack gap={1}>
 726 |               <Text type="label">Desktop Scanner Test</Text>
 727 |               <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
 728 |               <Text type="body" color="secondary">
 729 |                 {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
 730 |               </Text>
 731 |             </VStack>
 732 |           </VStack>
 733 |         </Section>
 734 |         <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
 735 |           const res = await run(() => api.updateStoreSettings({
 736 |             shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware, roundOffMode, invoicePrefix,
 737 |           }), "Settings saved");
 738 |           if (res?.ok) { onSaved(); onOpenChange(false); }
 739 |         }} />
 740 |       </VStack>
 741 |     </BottomSheet>
 742 |   );
 743 | }
 744 | 
 745 | function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill, settingsOpen, checkoutOpen, isMobile }: {
 746 |   api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
 747 |   customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
 748 |   storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
 749 |   settingsOpen: boolean; checkoutOpen: boolean; isMobile: boolean;
 750 | }) {
 751 |   const [query, setQuery] = useState("");
 752 |   const [searchDismissed, setSearchDismissed] = useState(false);
 753 |   const [isScanning, setIsScanning] = useState(false);
 754 |   const [variantModalOpenState, setVariantModalOpen] = useState(false);
 755 |   const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
 756 |   const [fractionalItem, setFractionalItem] = useState<CartItem | null>(null);
 757 |   const [fractionalQty, setFractionalQty] = useState("");
 758 |   const { error, notice, setError, run } = useAction();
 759 |   const searchRef = useRef<HTMLInputElement | null>(null);
 760 |   const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
 761 |   const results = products.filter((p) =>
 762 |     p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
 763 |   const totals = previewInvoiceTotals(cart, products);
 764 | 
 765 |   const addAndRefocus = async (productId: string, batchId?: string | null) => {
 766 |     const res = await run(() => api.addToCart(productId, 1, batchId));
 767 |     if (res?.ok) {
 768 |       setQuery("");
 769 |       await refresh();
 770 |       searchRef.current?.focus();
 771 |     }
 772 |   };
 773 | 
 774 |   const handleScan = async (code: string) => {
 775 |     const res = await api.resolveScanCode(code);
 776 |     if (!res.ok) { setError(res.error.message); return; }
 777 |     setError("");
 778 |     switch (res.value.type) {
 779 |       case 'batch':
 780 |         await addAndRefocus(res.value.productId, res.value.batchId);
 781 |         break;
 782 |       case 'product':
 783 |         await addAndRefocus(res.value.productId);
 784 |         break;
 785 |       case 'variant':
 786 |         setVariantProducts(res.value.products);
 787 |         setVariantModalOpen(true);
 788 |         break;
 789 |       case 'not_found':
 790 |         setError(`No item found for code ${res.value.code}`);
 791 |         break;
 792 |     }
 793 |   };
 794 | 
 795 |   // HID wedge is gated OFF whenever any sheet/modal is open (D16).
 796 |   useHidScanner({
 797 |     enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen,
 798 |     minBurstChars: 4,
 799 |     maxInterKeystrokeMs: 45,
 800 |     onScan: (code) => { void handleScan(code); },
 801 |   });
 802 | 
 803 |   const startMobileScan = async () => {
 804 |     // Desktop: HID wedge is primary; the button resolves the typed code
 805 |     // (preserves the typed-search scan path). Non-Tauri (mock/web) also
 806 |     // falls back to the typed code since no camera plugin is available.
 807 |     const inTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
 808 |     if (!isMobile || !inTauri) {
 809 |       await scanCode();
 810 |       return;
 811 |     }
 812 |     setIsScanning(true);
 813 |     document.documentElement.classList.add('scanning');
 814 |     document.body.classList.add('scanning');
 815 |     try {
 816 |       const result = await scan({
 817 |         windowed: true,
 818 |         formats: [Format.QRCode, Format.EAN13, Format.EAN8, Format.Code128, Format.UPC_A],
 819 |       });
 820 |       if (result?.content) await handleScan(result.content);
 821 |     } catch (err: unknown) {
 822 |       const msg = err instanceof Error ? err.message : String(err);
 823 |       if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
 824 |     } finally {
 825 |       document.documentElement.classList.remove('scanning');
 826 |       document.body.classList.remove('scanning');
 827 |       setIsScanning(false);
 828 |     }
 829 |   };
 830 | 
 831 |   const stopMobileScan = async () => {
 832 |     try { await cancel(); }
 833 |     catch { /* already closed */ }
 834 |     finally {
 835 |       document.documentElement.classList.remove('scanning');
 836 |       document.body.classList.remove('scanning');
 837 |       setIsScanning(false);
 838 |     }
 839 |   };
 840 | 
 841 |   // Scan: resolve typed/scanned code (batch QR, factory barcode, or SKU);
 842 |   // with an empty query, simulate a scan of the first search result.
 843 |   const scanCode = async () => {
 844 |     const code = query.trim();
 845 |     if (code !== "") {
 846 |       await handleScan(code);
 847 |       return;
 848 |     }
 849 |     const first = results[0] ?? products[0];
 850 |     if (first) void addAndRefocus(first.id);
 851 |   };
 852 | 
 853 |   const nextHoldLabel = () => {
 854 |     let n = heldBills.length + 1;
 855 |     let label = `Held ${n}`;
 856 |     while (heldBills.some((b) => b.label === label)) { n += 1; label = `Held ${n}`; }
 857 |     return label;
 858 |   };
 859 | 
 860 |   const changeQty = async (item: CartItem, delta: number) => {
 861 |     const product = productById.get(item.productId);
 862 |     const step = product ? stepFor(product.unit) : 1;
 863 |     const next = Math.round((item.qty + delta * step) * 1000) / 1000;
 864 |     if (next <= 0) { await run(() => api.removeCartItem(item.productId)); }
 865 |     else { await run(() => api.updateCartItem(item.productId, next)); }
 866 |     await refresh();
 867 |   };
 868 | 
 869 |   return (
 870 |     <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
 871 |       <Heading level={1}>Billing</Heading>
 872 |       <Feedback message={error} isError />
 873 |       <Feedback message={notice} />
 874 |       {lastInvoice && (
 875 |         <Receipt invoice={lastInvoice} products={products} storeSettings={storeSettings}
 876 |           customerName={customers.find((c) => c.id === lastInvoice.customerId)?.name}
 877 |           onNewBill={() => { setQuery(""); onNewBill?.(); }} />
 878 |       )}
 879 |       <Section>
 880 |         <VStack gap={3}>
 881 |           <HStack gap={2} vAlign="center" wrap="wrap">
 882 |             <Popover
 883 |               label="Product search results"
 884 |               placement="below"
 885 |               alignment="start"
 886 |               hasLightDismiss
 887 |               hasEscapeDismiss
 888 |               hasCloseButton={false}
 889 |               hasAutoFocus={false}
 890 |               width="auto"
 891 |               padding={2}
 892 |               isOpen={query.trim() !== "" && results.length > 0 && !searchDismissed}
 893 |               onOpenChange={(o) => setSearchDismissed(!o)}
 894 |               content={
 895 |                 <VStack gap={1} width="auto">
 896 |                   <List hasDividers>
 897 |                     {results.slice(0, 4).map((p) => (
 898 |                       <ListItem key={p.id} label={p.name} data-testid="autocomplete-row"
 899 |                         description={<Text type="supporting" hasTabularNumbers>{`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}</Text>}
 900 |                         startContent={
 901 |                           <Thumbnail
 902 |                             src={productImageSrc(p)}
 903 |                             alt={`${p.name} photo`} label={p.name} style={{ width: "2.8rem", height: "2.8rem" }}
 904 |                           />
 905 |                         }
 906 |                         endContent={<Button label={`Add ${p.name}`} size="lg" variant="secondary" onClick={() => void addAndRefocus(p.id)}>+ Add</Button>} />
 907 |                     ))}
 908 |                   </List>
 909 |                   <Text type="supporting" color="secondary">{`Showing top ${Math.min(4, results.length)} of ${results.length} — type to narrow`}</Text>
 910 |                 </VStack>
 911 |               }
 912 |             >
 913 |               <HStack gap={1} vAlign="center">
 914 |                 <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
 915 |                   onChange={(v) => { setQuery(v); setSearchDismissed(false); }} ref={searchRef} />
 916 |                 <Button label="Show search results" size="lg" variant="ghost" isIconOnly
 917 |                   icon={<SvgIcon name="chevron-down" />} />
 918 |               </HStack>
 919 |             </Popover>
 920 |             <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
 921 |               icon={<SvgIcon name="scan" />} onClick={() => { void startMobileScan(); }} />
 922 |           </HStack>
 923 |         </VStack>
 924 |       </Section>
 925 |       <Section>
 926 |         <VStack gap={3}>
 927 |           <Heading level={2}>Cart</Heading>
 928 |           {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
 929 |           <List hasDividers>
 930 |             {cart.map((item) => {
 931 |               const p = productById.get(item.productId);
 932 |               const overStock = p !== undefined && item.qty > p.stockQty;
 933 |               const isFractional = p?.unit === "kg" || p?.unit === "g" || p?.unit === "ltr";
 934 |               return (
 935 |                 <ListItem key={item.productId}
 936 |                   label={p?.name ?? item.productId}
 937 |                   description={`${item.qty} ${p?.unit ?? ""} • ${fmt(lineGrossPaise(item))}`}
 938 |                   endContent={
 939 |                     <VStack gap={1} align="end">
 940 |                       {overStock && (
 941 |                         <Badge label={p.stockQty <= 0 ? "0 in stock" : `Only ${p.stockQty} left`} variant={p.stockQty <= 0 ? "error" : "warning"} />
 942 |                       )}
 943 |                       <HStack gap={1} vAlign="center">
 944 |                         <HStack gap={0} vAlign="center" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-element)" }}>
 945 |                           <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
 946 |                           {isFractional ? (
 947 |                             <Button label={`Edit quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => { setFractionalItem(item); setFractionalQty(String(item.qty)); }}>{String(item.qty)}</Button>
 948 |                           ) : (
 949 |                             <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
 950 |                           )}
 951 |                           <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
 952 |                         </HStack>
 953 |                         <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" isIconOnly
 954 |                           icon={<SvgIcon name="trash" />}
 955 |                           onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }} />
 956 |                       </HStack>
 957 |                     </VStack>
 958 |                   } />
 959 |               );
 960 |             })}
 961 |           </List>
 962 |           <Text type="large" weight="bold" hasTabularNumbers>{`Total ${fmt(totals.totalPaise)}`}</Text>
 963 |         </VStack>
 964 |       </Section>
 965 |       <Section>
 966 |         <VStack gap={3}>
 967 |           <Heading level={2}>{`Held Bills (${heldBills.length}/3)`}</Heading>
 968 |           <HStack gap={2} wrap="wrap" aria-label="Held bills">
 969 |             <Button label="Active bill" size="lg" variant="primary">Active</Button>
 970 |             {heldBills.map((b) => (
 971 |               <Button key={b.id} label={`Switch to held bill ${b.label}`} size="lg" variant="secondary"
 972 |                 icon={<SvgIcon name="pause" />}
 973 |                 onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
 974 |                 {`Held ${b.label}`}
 975 |               </Button>
 976 |             ))}
 977 |             <Button label="Hold bill" size="lg" variant="ghost" icon={<SvgIcon name="pause" />}
 978 |               onClick={async () => {
 979 |                 const res = await run(() => api.holdBill(nextHoldLabel()), "Bill held");
 980 |                 if (res?.ok) await refresh();
 981 |               }}>
 982 |               + Hold
 983 |             </Button>
 984 |           </HStack>
 985 |           <List hasDividers>
 986 |             {heldBills.map((b) => (
 987 |               <ListItem key={b.id} label={b.label}
 988 |                 description={`${b.items.length} lines • ${customers.find((c) => c.id === b.customerId)?.name ?? "Walk-in"}`}
 989 |                 endContent={
 990 |                   <HStack gap={1} vAlign="center">
 991 |                     <Badge label="Held" variant="warning" />
 992 |                     <Button label={`Recall ${b.label}`} size="lg" onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>Recall</Button>
 993 |                     <Button label={`Delete held bill ${b.label}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.deleteHeldBill(b.id)); await refresh(); }}>Delete</Button>
 994 |                   </HStack>
 995 |                 } />
 996 |             ))}
 997 |           </List>
 998 |         </VStack>
 999 |       </Section>
1000 |       {isMobile && isScanning && (
1001 |         <VStack gap={3} padding={4} width="100%" height="100%"
1002 |           style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
1003 |           <Heading level={3}>Scanning</Heading>
1004 |           <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
1005 |           <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
1006 |         </VStack>
1007 |       )}
1008 |       <BottomSheet isOpen={fractionalItem !== null} onOpenChange={(o) => { if (!o) setFractionalItem(null); }} label="Edit quantity" padding={4}>
1009 |         <VStack gap={3}>
1010 |           <Heading level={2}>Edit quantity</Heading>
1011 |           <TextInput label="Quantity" inputMode="decimal" value={fractionalQty} onChange={setFractionalQty} />
1012 |           <Text type="body" color="secondary">Fractional quantities like 0.25, 0.5, 1.25 are supported for kg/g/ltr items.</Text>
1013 |           <Button label="Save quantity" variant="primary" size="lg" onClick={async () => {
1014 |             if (!fractionalItem) return;
1015 |             const qty = Number(fractionalQty);
1016 |             const res = await run(() => api.updateCartItem(fractionalItem.productId, qty));
1017 |             if (res?.ok) { setFractionalItem(null); await refresh(); }
1018 |           }} />
1019 |         </VStack>
1020 |       </BottomSheet>
1021 |       <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
1022 |         label="Select Variant" padding={4}>
1023 |         <VStack gap={2}>
1024 |           <Heading level={2}>Select Variant</Heading>
1025 |           <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
1026 |           <List hasDividers>
1027 |             {variantProducts.map((p) => (
1028 |               <ListItem key={p.productId} label={p.productName}
1029 |                 description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
1030 |                 endContent={
1031 |                   <Button label={`Add ${p.productName}`} size="lg"
1032 |                     onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
1033 |                 } />
1034 |             ))}
1035 |           </List>
1036 |         </VStack>
1037 |       </BottomSheet>
1038 |     </VStack>
1039 |   );
1040 | }
1041 | 
1042 | function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess, refresh }: {
1043 |   api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1044 |   onOpenSettings?: () => void;
1045 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
1046 |   refresh: () => Promise<void>;
1047 | }) {
1048 |   const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
1049 |   // "__walkin__" is the explicit Walk-in sentinel; undefined = no selection yet.
1050 |   // Submitted null/Walk-in is only ever the result of that explicit choice (§3.4).
1051 |   const [customerSelection, setCustomerSelection] = useState<string | undefined>(undefined);
1052 |   const [localCustomers, setLocalCustomers] = useState<Customer[]>(customers);
1053 |   useEffect(() => { setLocalCustomers(customers); }, [customers]);
1054 |   const [showAddCustomer, setShowAddCustomer] = useState(false);
1055 |   const [newCustomerName, setNewCustomerName] = useState("");
1056 |   const [newCustomerPhone, setNewCustomerPhone] = useState("");
1057 |   const [addCustomerError, setAddCustomerError] = useState("");
1058 |   const [customerError, setCustomerError] = useState("");
1059 |   const [customerQuery, setCustomerQuery] = useState("");
1060 |   const [discountError, setDiscountError] = useState("");
1061 |   const [roundOffError, setRoundOffError] = useState("");
1062 |   const [discount, setDiscount] = useState("");
1063 |   const [roundOff, setRoundOff] = useState("");
1064 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
1065 |   const { error, setError, run } = useAction();
1066 |   useEffect(() => {
1067 |     if (isOpen) setRoundOffMode(storeSettings?.roundOffMode ?? "customer");
1068 |   }, [isOpen, storeSettings]);
1069 |   const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
1070 |   const roundOffPaise = roundOff.trim() === "" ? 0 : parseRupeesToPaise(roundOff);
1071 |   const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, Number.isSafeInteger(roundOffPaise) ? roundOffPaise : 0, roundOffMode);
1072 |   const createCustomer = async () => {
1073 |     setAddCustomerError("");
1074 |     const res = await api.addCustomer({ name: newCustomerName, phone: newCustomerPhone });
1075 |     if (!res.ok) { setAddCustomerError(res.error.message); return; }
1076 |     setLocalCustomers((prev) => [...prev, res.value]);
1077 |     setCustomerSelection(res.value.id);
1078 |     setShowAddCustomer(false);
1079 |     setNewCustomerName("");
1080 |     setNewCustomerPhone("");
1081 |     await refresh();
1082 |   };
1083 | 
1084 |   const confirm = async () => {
1085 |     setError("");
1086 |     setCustomerError("");
1087 |     setDiscountError("");
1088 |     setRoundOffError("");
1089 |     // §3.4 fail-closed: a submitted non-null customerId absent from a fresh
1090 |     // listCustomers() blocks checkout with inline not_found — never Walk-in.
1091 |     let submittedCustomerId: string | undefined;
1092 |     if (customerSelection && customerSelection !== "__walkin__") {
1093 |       const fresh = await api.listCustomers();
1094 |       const freshList = fresh.ok ? fresh.value : localCustomers;
1095 |       const found = freshList.find((c) => c.id === customerSelection);
1096 |       if (!found) {
1097 |         setCustomerError("Customer not found");
1098 |         return;
1099 |       }
1100 |       if (mode === "credit_khata" && found.creditBalancePaise < 0) {
1101 |         setCustomerError("Advance customers cannot use Khata");
1102 |         return;
1103 |       }
1104 |       submittedCustomerId = customerSelection;
1105 |     }
1106 |     if (discount.trim() !== "") {
1107 |       if (!Number.isSafeInteger(discountPaise) || discountPaise < 0) { setDiscountError("Enter valid discount"); return; }
1108 |       if (discountPaise > totals.subtotalPaise) { setDiscountError("Discount exceeds subtotal"); return; }
1109 |     }
1110 |     if (roundOffMode === "off" && roundOff.trim() !== "") {
1111 |       if (!Number.isSafeInteger(roundOffPaise) || Math.abs(roundOffPaise) > 99) { setRoundOffError("Round-off too large (roundOffPaise must be between -99 and 99)"); return; }
1112 |     }
1113 |     const res = await run(() => api.checkout({
1114 |       paymentMode: mode, discountPaise, roundOffPaise: roundOffMode === "off" ? roundOffPaise : 0, roundOffMode,
1115 |       ...(submittedCustomerId ? { customerId: submittedCustomerId } : {}),
1116 |     }));
1117 |     if (res?.ok) {
1118 |       onSuccess(res.value);
1119 |       onOpenChange(false);
1120 |       // Auto-scroll to receipt after state update (immediate confirmation).
1121 |       // Decision Option B: poll briefly (bounded: MAX_ATTEMPTS x 50ms) only
1122 |       // until the heading holds focus stably after the sheet closes, and
1123 |       // cancel IMMEDIATELY on any user pointer/key interaction so focus is
1124 |       // never stolen from e.g. Share on WhatsApp / New Bill taps within 1s.
1125 |       // #receipt-heading has tabIndex={-1} so .focus() works once mounted.
1126 |       const MAX_ATTEMPTS = 20;
1127 |       const STABLE_FOCUS_TICKS = 6;
1128 |       let attempts = 0;
1129 |       let scrolled = false;
1130 |       let stableFocusTicks = 0;
1131 |       let cancelled = false;
1132 |       let timer: ReturnType<typeof setTimeout> | null = null;
1133 |       const stopScroll = () => {
1134 |         cancelled = true;
1135 |         if (timer !== null) clearTimeout(timer);
1136 |         window.removeEventListener("pointerdown", stopScroll);
1137 |         window.removeEventListener("keydown", stopScroll);
1138 |       };
1139 |       window.addEventListener("pointerdown", stopScroll);
1140 |       window.addEventListener("keydown", stopScroll);
1141 |       const tryScroll = () => {
1142 |         if (cancelled) return;
1143 |         const el = document.getElementById("receipt-heading");
1144 |         if (el) {
1145 |           if (document.activeElement === el) {
1146 |             stableFocusTicks += 1;
1147 |             if (stableFocusTicks >= STABLE_FOCUS_TICKS) { stopScroll(); return; }
1148 |           } else {
1149 |             stableFocusTicks = 0;
1150 |           }
1151 |           if (!scrolled) {
1152 |             el.scrollIntoView({ behavior: "smooth", block: "start" });
1153 |             scrolled = true;
1154 |           }
1155 |           el.focus();
1156 |         }
1157 |         attempts += 1;
1158 |         if (attempts < MAX_ATTEMPTS) timer = setTimeout(tryScroll, 50);
1159 |         else stopScroll();
1160 |       };
1161 |       timer = setTimeout(tryScroll, 0);
1162 |     }
1163 |   };
1164 | 
1165 |   return (
1166 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Checkout" padding={4} height="tall">
1167 |       <VStack gap={3}>
1168 |         <Heading level={2}>Checkout</Heading>
1169 |         <Feedback message={error} isError />
1170 |         <HStack gap={2} wrap="wrap">
1171 |           <Button label="Cash" size="lg" variant={mode === "cash" ? "primary" : "secondary"} onClick={() => setMode("cash")} />
1172 |           <Button label="UPI" size="lg" variant={mode === "upi" ? "primary" : "secondary"} onClick={() => setMode("upi")} />
1173 |           <Button label="Credit-Khata" size="lg" variant={mode === "credit_khata" ? "primary" : "secondary"} onClick={() => setMode("credit_khata")} />
1174 |         </HStack>
1175 |         {mode === "upi" && (
1176 |           storeSettings?.upiId ? (
1177 |             <UpiQrImage uri={buildUpiUri(storeSettings.upiId, storeSettings.shopName, totals.totalPaise, "Hal-Khata bill")} />
1178 |           ) : (
1179 |             <VStack gap={2}>
1180 |               <Text type="body" color="secondary">Add your UPI ID in Store Settings to show a dynamic QR code for this bill.</Text>
1181 |               {onOpenSettings && (
1182 |                 <Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings} />
1183 |               )}
1184 |             </VStack>
1185 |           )
1186 |         )}
1187 |         <TextInput label="Search customers" placeholder="Search customers" value={customerQuery}
1188 |           onChange={(v) => setCustomerQuery(v.trim().slice(0, 64))} />
1189 |         <Button label="Add new customer" size="lg" variant="secondary" onClick={() => { setShowAddCustomer((s) => !s); setAddCustomerError(""); }}>+ Add new customer</Button>
1190 |         <Selector label="Customer" placeholder="Select customer" size="lg"
1191 |           options={[
1192 |             { value: "__walkin__", label: "Walk-in" },
1193 |             ...localCustomers
1194 |               .filter((c) => customerQuery.trim() === "" || c.name.toLowerCase().includes(customerQuery.trim().toLowerCase()))
1195 |               .map((c) => ({ value: c.id, label: `${c.name} — ${fmtBalance(c.creditBalancePaise)}` })),
1196 |           ]}
1197 |           value={customerSelection} onChange={(v) => { setCustomerSelection(v ?? undefined); setCustomerError(""); }} />
1198 |         <Feedback message={customerError} isError />
1199 |         {showAddCustomer && (
1200 |           <VStack gap={2}>
1201 |             <TextInput label="New customer name" value={newCustomerName} onChange={setNewCustomerName} />
1202 |             <TextInput label="New customer phone" value={newCustomerPhone} onChange={setNewCustomerPhone} />
1203 |             <Feedback message={addCustomerError} isError />
1204 |             <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1205 |           </VStack>
1206 |         )}
1207 |         <TextInput label="Discount (₹)" value={discount} inputMode="decimal" onChange={(v) => { setDiscount(v); setDiscountError(""); }} />
1208 |         <Feedback message={discountError} isError />
1209 |         <SegmentedControl label="Rounding mode" size="lg" value={roundOffMode} onChange={(v) => setRoundOffMode(v as RoundOffMode)}>
1210 |           <SegmentedControlItem value="customer" label="Customer-Favored" />
1211 |           <SegmentedControlItem value="shop" label="Shop-Favored" />
1212 |           <SegmentedControlItem value="off" label="Off / Manual" />
1213 |         </SegmentedControl>
1214 |         {roundOffMode === "off" && (
1215 |           <>
1216 |             <TextInput label="Round-off (₹)" value={roundOff} inputMode="decimal" onChange={(v) => { setRoundOff(v); setRoundOffError(""); }} />
1217 |             <Feedback message={roundOffError} isError />
1218 |           </>
1219 |         )}
1220 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
1221 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Incl. CGST ${fmt(totals.cgstPaise)} • Incl. SGST ${fmt(totals.sgstPaise)}`}</Text>
1222 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Discount −${fmt(totals.discountPaise)}`}</Text>
1223 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Round-off ${fmtSigned(totals.roundOffPaise)}`}</Text>
1224 |         <Text type="large" weight="bold" hasTabularNumbers display="block" justify="end">{`Total ${fmt(totals.totalPaise)}`}</Text>
1225 |         <Button label="Confirm checkout" variant="primary" size="lg" onClick={() => void confirm()} />
1226 |       </VStack>
1227 |     </BottomSheet>
1228 |   );
1229 | }
1230 | 
1231 | interface ProductFormState {
1232 |   name: string; sku: string; unit: Unit; price: string; mrp: string; cost: string;
1233 |   gst: string; stock: string; low: string; barcode: string;
1234 | }
1235 | const emptyForm: ProductFormState = { name: "", sku: "", unit: "pcs", price: "", mrp: "", cost: "", gst: "0", stock: "0", low: "0", barcode: "" };
1236 | 
1237 | function InventoryScreen({ api, products, refresh, isMobile }: {
1238 |   api: PosApi; products: Product[]; refresh: () => Promise<void>; isMobile: boolean;
1239 | }) {
1240 |   const [query, setQuery] = useState("");
1241 |   const [formOpen, setFormOpen] = useState(false);
1242 |   const [editing, setEditing] = useState<Product | null>(null);
1243 |   const [form, setForm] = useState<ProductFormState>(emptyForm);
1244 |   const [restockProduct, setRestockProduct] = useState<Product | null>(null);
1245 |   const [restockQty, setRestockQty] = useState("");
1246 |   const [photoFile, setPhotoFile] = useState<File | null>(null);
1247 |   const [photoDataUrl, setPhotoDataUrl] = useState("");
1248 |   const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
1249 |   const [detailsBatches, setDetailsBatches] = useState<ProductBatch[]>([]);
1250 |   const [qrCodeText, setQrCodeText] = useState("");
1251 |   const [qrDataUrl, setQrDataUrl] = useState("");
1252 |   const [importOpen, setImportOpen] = useState(false);
1253 |   const [importText, setImportText] = useState("");
1254 |   const [importResult, setImportResult] = useState<ImportResult | null>(null);
1255 |   const { error, notice, setError, setNotice, run } = useAction();
1256 | 
1257 |   useEffect(() => {
1258 |     if (!qrCodeText) { setQrDataUrl(""); return; }
1259 |     let cancelled = false;
1260 |     void QRCode.toDataURL(qrCodeText, { margin: 1, width: 256 })
1261 |       .then((u) => { if (!cancelled) setQrDataUrl(u); })
1262 |       .catch(() => { if (!cancelled) setQrDataUrl(""); });
1263 |     return () => { cancelled = true; };
1264 |   }, [qrCodeText]);
1265 |   const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
1266 | 
1267 |   const openAdd = () => {
1268 |     setEditing(null); setForm(emptyForm); setError("");
1269 |     setPhotoFile(null); setPhotoDataUrl("");
1270 |     setFormOpen(true);
1271 |   };
1272 |   const openEdit = (p: Product) => {
1273 |     setEditing(p); setError("");
1274 |     setPhotoFile(null);
1275 |     setPhotoDataUrl(p.imagePath && p.imagePath.startsWith("data:") ? p.imagePath : "");
1276 |     setForm({ name: p.name, sku: p.sku, unit: p.unit, price: String(p.unitPricePaise / 100), mrp: String(p.mrpPaise / 100), cost: String(p.costPaise / 100), gst: String(p.gstRateBps), stock: String(p.stockQty), low: String(p.lowThreshold), barcode: p.barcode ?? "" });
1277 |     setFormOpen(true);
1278 |   };
1279 |   const previewSku = editing ? editing.sku : generateSku(form.name.trim() || "Item", products.length + 1);
1280 |   const save = async () => {
1281 |     const payload = {
1282 |       name: form.name, sku: previewSku, unit: form.unit,
1283 |       unitPricePaise: form.price.trim() === "" ? NaN : parseRupeesToPaise(form.price),
1284 |       mrpPaise: form.mrp.trim() === "" ? NaN : parseRupeesToPaise(form.mrp),
1285 |       costPaise: form.cost.trim() === "" ? NaN : parseRupeesToPaise(form.cost),
1286 |       gstRateBps: Number(form.gst) as Product["gstRateBps"],
1287 |       stockQty: Number(form.stock), lowThreshold: Number(form.low),
1288 |       imagePath: editing?.imagePath ?? null, barcode: form.barcode.trim() === "" ? null : form.barcode.trim(),
1289 |     };
1290 |     const res = editing
1291 |       ? await run(() => api.updateProduct(editing.id, payload), "Product saved")
1292 |       : await run(() => api.addProduct(payload), "Product added");
1293 |     if (res?.ok) {
1294 |       if (photoDataUrl) {
1295 |         const imgRes = await api.saveProductImage(res.value.id, photoDataUrl);
1296 |         if (!imgRes.ok) setError(imgRes.error.message);
1297 |       }
1298 |       setFormOpen(false); await refresh();
1299 |     }
1300 |   };
1301 | 
1302 |   const openDetails = async (p: Product) => {
1303 |     setDetailsProduct(p);
1304 |     setQrCodeText("");
1305 |     setError("");
1306 |     const res = await api.listProductBatches(p.id);
1307 |     if (res.ok) setDetailsBatches(res.value); else { setDetailsBatches([]); setError(res.error.message); }
1308 |   };
1309 | 
1310 |   // Live import dry-run preview via the unified client parser (b-03.1 D7).
1311 |   const importParse = parseImportInput(importText);
1312 |   const importPreview = importParse.ok ? importParse.preview : null;
1313 |   // Valid preview entries keep their ORIGINAL row index: the backend only
1314 |   // receives the valid subset, so its error indices are relative to this
1315 |   // array and must map back via validEntries[e.index].index.
1316 |   const validEntries = importPreview
1317 |     ? importPreview.rows.filter((r) => r.valid && r.product)
1318 |     : [];
1319 |   const validImportRows: ImportProduct[] = validEntries.map((r) => r.product as ImportProduct);
1320 | 
1321 |   return (
1322 |     <VStack gap={4} style={{ paddingTop: "var(--spacing-4)" }}>
1323 |       <Heading level={1}>Inventory</Heading>
1324 |       <Feedback message={error} isError />
1325 |       <Feedback message={notice} />
1326 |       <Section>
1327 |         <VStack gap={3} padding={2}>
1328 |           <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
1329 |           <HStack gap={2} wrap="wrap">
1330 |             <Button label="Add product" variant="primary" size="lg" onClick={openAdd}>+ Add</Button>
1331 |             <Button label="Import JSON" variant="secondary" size="lg" icon={<SvgIcon name="file" />}
1332 |               onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
1333 |           </HStack>
1334 |         </VStack>
1335 |       </Section>
1336 |       {isMobile ? (
1337 |         <VStack gap={2}>
1338 |           {filtered.map((p) => {
1339 |             const b = stockBadge(p);
1340 |             return (
1341 |               <Card key={p.id} padding={3}>
1342 |                 <VStack gap={2}>
1343 |                   <HStack gap={2} justify="between" vAlign="center">
1344 |                     <VStack gap={0}>
1345 |                       <Text type="large" weight="bold" display="block">{p.name}</Text>
1346 |                       <Text type="supporting" hasTabularNumbers display="block">{`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}</Text>
1347 |                     </VStack>
1348 |                     <Badge label={b.label} variant={b.variant} />
1349 |                   </HStack>
1350 |                   <HStack gap={2} wrap="wrap">
1351 |                     <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1352 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1353 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1354 |                   </HStack>
1355 |                 </VStack>
1356 |               </Card>
1357 |             );
1358 |           })}
1359 |         </VStack>
1360 |       ) : (
1361 |         <VStack style={{ maxWidth: "calc(var(--spacing-12) * 24)", whiteSpace: "nowrap" }}>
1362 |           <Table<Product & Record<string, unknown>>
1363 |             data={filtered as Array<Product & Record<string, unknown>>}
1364 |             idKey="id"
1365 |             hasHover
1366 |             plugins={{
1367 |               nowrapHeaders: {
1368 |                 transformHeaderCell: (props) => ({
1369 |                   ...props,
1370 |                   htmlProps: { ...props.htmlProps, style: { ...props.htmlProps.style, whiteSpace: "nowrap" } },
1371 |                 }),
1372 |               },
1373 |             }}
1374 |             columns={[
1375 |               { key: "name", header: "Product", renderCell: (p: Product) => `${p.name} (${p.sku})` },
1376 |               { key: "stockQty", header: "Stock", renderCell: (p: Product) => `${p.stockQty} ${p.unit}` },
1377 |               { key: "status", header: "Status", renderCell: (p: Product) => { const b = stockBadge(p); return <Badge label={b.label} variant={b.variant} />; } },
1378 |               { key: "unitPricePaise", header: "Price", renderCell: (p: Product) => fmt(p.unitPricePaise) },
1379 |               {
1380 |                 key: "actions", header: "Actions", renderCell: (p: Product) => (
1381 |                   <HStack gap={1}>
1382 |                     <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1383 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1384 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1385 |                   </HStack>
1386 |                 ),
1387 |               },
1388 |             ]}
1389 |           />
1390 |         </VStack>
1391 |       )}
1392 |       <BottomSheet isOpen={formOpen} onOpenChange={setFormOpen} label={editing ? "Edit product" : "Add product"} padding={4} height="tall">
1393 |         <VStack gap={3}>
1394 |           <Heading level={2}>{editing ? "Edit product" : "Add product"}</Heading>
1395 |           <Feedback message={error} isError />
1396 |           <TextInput label="Product name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
1397 |           <TextInput label="SKU" value={previewSku} onChange={() => undefined} isReadOnly />
1398 |           <HStack gap={2} vAlign="center">
1399 |             <SvgIcon name="camera" />
1400 |             <FileInput label="Product photo" accept="image/*" maxSize={5242880}
1401 |               value={photoFile}
1402 |               onChange={async (files) => {
1403 |                 const f = Array.isArray(files) ? files[0] ?? null : files;
1404 |                 setPhotoFile(f);
1405 |                 if (f) {
1406 |                   try { setPhotoDataUrl(await resizeImageToWebp(f)); }
1407 |                   catch { setError("Could not read that image"); }
1408 |                 }
1409 |               }} />
1410 |           </HStack>
1411 |           {photoDataUrl && (
1412 |             <Thumbnail src={photoDataUrl} alt="Product photo preview" label="Product photo preview"
1413 |               style={{ width: "6rem", height: "6rem" }} />
1414 |           )}
1415 |           <TextInput label="Factory barcode" value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
1416 |           <Selector label="Unit" options={[{ value: "pcs", label: "pcs" }, { value: "kg", label: "kg" }, { value: "g", label: "g" }, { value: "ltr", label: "ltr" }]}
1417 |             value={form.unit} onChange={(v) => setForm({ ...form, unit: (v as Unit | null) ?? "pcs" })} />
1418 |           <TextInput label="Selling price (₹)" inputMode="decimal" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
1419 |           <TextInput label="MRP (₹)" inputMode="decimal" value={form.mrp} onChange={(v) => setForm({ ...form, mrp: v })} />
1420 |           <TextInput label="Cost (₹)" inputMode="decimal" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} />
1421 |           <Selector label="GST rate" options={[{ value: "0", label: "0%" }, { value: "500", label: "5%" }, { value: "1200", label: "12%" }, { value: "1800", label: "18%" }, { value: "2800", label: "28%" }]}
1422 |             value={form.gst} onChange={(v) => setForm({ ...form, gst: v ?? "0" })} />
1423 |           <TextInput label="Stock qty" inputMode="decimal" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
1424 |           <TextInput label="Low threshold" inputMode="decimal" value={form.low} onChange={(v) => setForm({ ...form, low: v })} />
1425 |           <HStack gap={2} wrap="wrap">
1426 |             <Button label="Save product" variant="primary" size="lg" onClick={() => void save()} />
1427 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setFormOpen(false)} />
1428 |           </HStack>
1429 |         </VStack>
1430 |       </BottomSheet>
1431 |       <BottomSheet isOpen={restockProduct !== null} onOpenChange={(o) => { if (!o) setRestockProduct(null); }} label="Stock in" padding={4}>
1432 |         <VStack gap={3}>
1433 |           <Heading level={2}>{`Stock in — ${restockProduct?.name ?? ""}`}</Heading>
1434 |           <Feedback message={error} isError />
1435 |           <TextInput label="Quantity to add" inputMode="decimal" value={restockQty} onChange={(v) => setRestockQty(v)} />
1436 |           <Button label="Stock in" variant="primary" size="lg" onClick={async () => {
1437 |             if (!restockProduct) return;
1438 |             const res = await run(() => api.stockIn(restockProduct.id, Number(restockQty)), "Stock added");
1439 |             if (res?.ok) { setRestockProduct(null); await refresh(); }
1440 |           }} />
1441 |         </VStack>
1442 |       </BottomSheet>
1443 |       <BottomSheet isOpen={detailsProduct !== null} onOpenChange={(o) => { if (!o) setDetailsProduct(null); }} label="Product details" padding={4} height="tall">
1444 |         <VStack gap={3}>
1445 |           <Heading level={2}>{detailsProduct?.name ?? "Product"}</Heading>
1446 |           <Feedback message={error} isError />
1447 |           {detailsProduct && (
1448 |             <>
1449 |               <Thumbnail
1450 |                 src={productImageSrc(detailsProduct) ?? (photoDataUrl && editing?.id === detailsProduct.id ? photoDataUrl : undefined)}
1451 |                 alt={`${detailsProduct.name} photo`} label={detailsProduct.name}
1452 |                 style={{ width: "6rem", height: "6rem" }} />
1453 |               <Badge label={detailsProduct.sku} />
1454 |               <Text type="code" hasTabularNumbers display="block">{detailsProduct.sku}</Text>
1455 |               <Button label={`QR Label ${detailsProduct.sku}`} variant="secondary" size="lg"
1456 |                 icon={<SvgIcon name="qr" />} onClick={() => setQrCodeText(detailsProduct.sku)}>QR Label</Button>
1457 |               <Collapsible trigger={<Text type="label" weight="bold">More details</Text>} defaultIsOpen={false}>
1458 |                 <VStack gap={1}>
1459 |                   <Text type="body" hasTabularNumbers display="block">{`Cost ${fmt(detailsProduct.costPaise)}`}</Text>
1460 |                   <Text type="body" hasTabularNumbers display="block">{`MRP ${fmt(detailsProduct.mrpPaise)}`}</Text>
1461 |                   <Text type="body" hasTabularNumbers display="block">{`GST ${detailsProduct.gstRateBps / 100}%`}</Text>
1462 |                   <Text type="body" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode ?? "—"}`}</Text>
1463 |                   <Text type="body" hasTabularNumbers display="block">{`Low threshold ${detailsProduct.lowThreshold}`}</Text>
1464 |                   <Text type="body" hasTabularNumbers display="block">{`Expiry ${detailsBatches.map((b) => b.expiryDate).find((d) => d !== null) ?? "—"}`}</Text>
1465 |                 </VStack>
1466 |               </Collapsible>
1467 |               <Heading level={3}>Batches</Heading>
1468 |               {detailsBatches.length === 0 && <Text type="body" color="secondary">No batches yet.</Text>}
1469 |               <List hasDividers>
1470 |                 {detailsBatches.map((b) => (
1471 |                   <ListItem key={b.id} label={b.batchCode}
1472 |                     description={<Text type="supporting" hasTabularNumbers>{`${b.qtyRemaining} / ${b.qtyReceived} remaining • Expires ${b.expiryDate ?? "—"}`}</Text>}
1473 |                     endContent={
1474 |                       <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<SvgIcon name="qr" />}
1475 |                         onClick={() => setQrCodeText(b.batchCode)} />
1476 |                     } />
1477 |                 ))}
1478 |               </List>
1479 |               {qrCodeText && qrDataUrl && (
1480 |                 <VStack gap={1} align="center">
1481 |                   <Thumbnail src={qrDataUrl} alt={`QR code for ${qrCodeText}`} label={`QR code for ${qrCodeText}`}
1482 |                     style={{ width: "10rem", height: "10rem" }} />
1483 |                   <Text type="code" hasTabularNumbers>{qrCodeText}</Text>
1484 |                 </VStack>
1485 |               )}
1486 |             </>
1487 |           )}
1488 |         </VStack>
1489 |       </BottomSheet>
1490 |       <BottomSheet isOpen={importOpen} onOpenChange={setImportOpen} label="Import JSON" padding={4} height="tall">
1491 |         <VStack gap={3}>
1492 |           <Heading level={2}>Import JSON</Heading>
1493 |           <Feedback message={error} isError />
1494 |           <Feedback message={notice} />
1495 |           <Button label="Copy AI Prompt" variant="secondary" size="lg" onClick={async () => {
1496 |             try { await navigator.clipboard.writeText(IMPORT_AI_PROMPT); setNotice("AI prompt copied"); }
1497 |             catch { setError("Clipboard unavailable"); }
1498 |           }} />
1499 |           <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg", ...}]' value={importText} onChange={(v) => { setImportText(v); setImportResult(null); setNotice(""); }} />
1500 |           {!importParse.ok && importText.trim() !== "" && (
1501 |             <Text type="body" color="secondary">{importParse.message}</Text>
1502 |           )}
1503 |           {importResult && (
1504 |             <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + importResult.errors.length} row errors`}</Text>
1505 |           )}
1506 |           {importPreview && importPreview.rows.length > 0 && (
1507 |             <VStack gap={2}>
1508 |               <List hasDividers header={<Heading level={3}>Validation</Heading>}>
1509 |                 {importPreview.rows.map((row) => {
1510 |                   // Backend error indices are validEntries-relative; map back
1511 |                   // to the original preview row index before matching.
1512 |                   const validPos = validEntries.findIndex((r) => r.index === row.index);
1513 |                   const mappedIndex = validPos >= 0 ? validEntries[validPos].index : -1;
1514 |                   const resultError = mappedIndex >= 0
1515 |                     ? importResult?.errors.find((e) => validEntries[e.index]?.index === mappedIndex)?.error
1516 |                     : undefined;
1517 |                   const msg = resultError ?? row.error ?? null;
1518 |                   return (
1519 |                     <ListItem key={row.index} label={(row.product?.name ?? "").trim() || `Row ${row.index + 1}`}
1520 |                       description={msg ? `✗ Error: ${msg}` : "✓ Valid"}
1521 |                       endContent={<Badge label={msg ? "Error" : "Valid"} variant={msg ? "error" : "success"} />} />
1522 |                   );
1523 |                 })}
1524 |               </List>
1525 |               <Text type="supporting" color="secondary" hasTabularNumbers>{`${importPreview.validCount} valid, ${importPreview.errorCount} errors`}</Text>
1526 |             </VStack>
1527 |           )}
1528 |           <HStack gap={2} wrap="wrap">
1529 |             <Button label={`Import ${validImportRows.length} Valid Items`} variant="primary" size="lg"
1530 |               isDisabled={!importParse.ok || importPreview?.validCount === 0}
1531 |               onClick={async () => {
1532 |                 const res = await run(() => api.bulkImportProducts(validImportRows), "Products imported");
1533 |                 if (res?.ok) {
1534 |                   setImportResult(res.value);
1535 |                   setNotice(`Imported ${res.value.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + res.value.errors.length} row errors`);
1536 |                   await refresh();
1537 |                 }
1538 |               }} />
1539 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setImportOpen(false)} />
1540 |           </HStack>
1541 |         </VStack>
1542 |       </BottomSheet>
1543 |     </VStack>
1544 |   );
1545 | }
1546 | 
1547 | function InsightsScreen({ products, insights, summary }: { products: Product[]; insights: StockInsight[]; summary?: InsightsReport | null }) {
1548 |   const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
1549 |   const fast = [...insights].sort((a, b) => b.revenuePaise - a.revenuePaise).slice(0, 5);
1550 |   const dead = [...products]
1551 |     .map((p) => ({ product: p, trapped: Math.max(0, p.stockQty) * p.costPaise, revenue: insights.find((i) => i.productId === p.id)?.revenuePaise ?? 0 }))
1552 |     .sort((a, b) => b.trapped - a.trapped).slice(0, 5);
1553 |   const reorder = [...insights].sort((a, b) => {
1554 |     const av = a.daysLeft === null ? Number.MAX_SAFE_INTEGER : a.daysLeft;
1555 |     const bv = b.daysLeft === null ? Number.MAX_SAFE_INTEGER : b.daysLeft;
1556 |     return av - bv;
1557 |   });
1558 |   return (
1559 |     <VStack gap={4}>
1560 |       <Heading level={1}>Insights</Heading>
1561 |       <DiscountImpactCard summary={summary ?? null} />
1562 |       <Section>
1563 |         <VStack gap={2}>
1564 |           <Heading level={2}>Fast Movers</Heading>
1565 |           <List hasDividers>
1566 |             {fast.map((i) => (
1567 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1568 |                 description={`Revenue ${fmt(i.revenuePaise)} • Margin ${fmt(i.grossMarginPaise)}`}
1569 |                 endContent={<Badge label="Fast mover" variant="success" />} />
1570 |             ))}
1571 |           </List>
1572 |         </VStack>
1573 |       </Section>
1574 |       <Section>
1575 |         <VStack gap={2}>
1576 |           <Heading level={2}>Dead / Slow Stock</Heading>
1577 |           <List hasDividers>
1578 |             {dead.map(({ product, trapped }) => (
1579 |               <ListItem key={product.id} label={product.name}
1580 |                 description={`Trapped cash ${fmt(trapped)} • Stock ${product.stockQty} ${product.unit}`}
1581 |                 endContent={<Badge label="Trapped" variant="error" />} />
1582 |             ))}
1583 |           </List>
1584 |         </VStack>
1585 |       </Section>
1586 |       <Section>
1587 |         <VStack gap={2}>
1588 |           <Heading level={2}>Reorder Alerts</Heading>
1589 |           <List hasDividers>
1590 |             {reorder.map((i) => (
1591 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1592 |                 description={`Days left: ${i.daysLeft === null ? "—" : i.daysLeft}`}
1593 |                 endContent={i.daysLeft !== null && i.daysLeft <= 7
1594 |                   ? <Badge label="Reorder" variant="warning" />
1595 |                   : <Text type="supporting">{i.daysLeft === null ? "—" : `${i.daysLeft} days`}</Text>} />
1596 |             ))}
1597 |           </List>
1598 |         </VStack>
1599 |       </Section>
1600 |     </VStack>
1601 |   );
1602 | }
1603 | 
1604 | function CustomersScreen({ api, customers, refresh, isMobile }: {
1605 |   api: PosApi; customers: Customer[]; refresh: () => Promise<void>; isMobile?: boolean;
1606 | }) {
1607 |   const [payCustomer, setPayCustomer] = useState<Customer | null>(null);
1608 |   const [amount, setAmount] = useState("");
1609 |   const [payError, setPayError] = useState("");
1610 |   const [note, setNote] = useState("");
1611 |   const [khataCustomer, setKhataCustomer] = useState<Customer | null>(null);
1612 |   const [entries, setEntries] = useState<KhataEntry[]>([]);
1613 |   const [filter, setFilter] = useState<"all" | "due" | "advance" | "settled">("all");
1614 |   const [showAdd, setShowAdd] = useState(false);
1615 |   const [newName, setNewName] = useState("");
1616 |   const [newPhone, setNewPhone] = useState("");
1617 |   const [addError, setAddError] = useState("");
1618 |   const { error, notice, setError, run } = useAction();
1619 | 
1620 |   const viewKhata = async (c: Customer) => {
1621 |     setKhataCustomer(c);
1622 |     const res = await api.listKhata(c.id);
1623 |     if (res.ok) setEntries(res.value); else setError(res.error.message);
1624 |   };
1625 | 
1626 |   const counts = {
1627 |     all: customers.length,
1628 |     due: customers.filter((c) => c.creditBalancePaise > 0).length,
1629 |     advance: customers.filter((c) => c.creditBalancePaise < 0).length,
1630 |     settled: customers.filter((c) => c.creditBalancePaise === 0).length,
1631 |   };
1632 |   const visibleCustomers = sortCustomers(customers).filter((c) =>
1633 |     filter === "all"
1634 |       ? true
1635 |       : filter === "due"
1636 |         ? c.creditBalancePaise > 0
1637 |         : filter === "advance"
1638 |           ? c.creditBalancePaise < 0
1639 |           : c.creditBalancePaise === 0,
1640 |   );
1641 |   const balanceLine = (c: Customer) =>
1642 |     c.creditBalancePaise < 0
1643 |       ? `${c.phone} • Advance ${fmt(-c.creditBalancePaise)}`
1644 |       : `${c.phone} • Balance ${fmt(c.creditBalancePaise)}`;
1645 | 
1646 |   const createCustomer = async () => {
1647 |     setAddError("");
1648 |     const res = await api.addCustomer({ name: newName, phone: newPhone });
1649 |     if (!res.ok) { setAddError(res.error.message); return; }
1650 |     setShowAdd(false);
1651 |     setNewName("");
1652 |     setNewPhone("");
1653 |     await refresh();
1654 |   };
1655 | 
1656 |   return (
1657 |     <VStack gap={4}>
1658 |       <HStack gap={2} justify="between" vAlign="center">
1659 |         <Heading level={1}>Customers — Khata</Heading>
1660 |         <Button label="Add customer" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
1661 |       </HStack>
1662 |       <Feedback message={error} isError />
1663 |       <Feedback message={notice} />
1664 |       {showAdd && (
1665 |         <Section>
1666 |           <VStack gap={2}>
1667 |             <TextInput label="New customer name" value={newName} onChange={setNewName} />
1668 |             <TextInput label="New customer phone" value={newPhone} onChange={setNewPhone} />
1669 |             <Feedback message={addError} isError />
1670 |             <HStack gap={2} wrap="wrap">
1671 |               <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1672 |               <Button label="Cancel add customer" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
1673 |             </HStack>
1674 |           </VStack>
1675 |         </Section>
1676 |       )}
1677 |       <HStack gap={2} wrap="wrap" aria-label="Customer filters">
1678 |         <Button label={`All (${counts.all})`} size="lg" variant={filter === "all" ? "primary" : "secondary"} onClick={() => setFilter("all")} />
1679 |         <Button label={`Due (${counts.due})`} size="lg" variant={filter === "due" ? "primary" : "secondary"} onClick={() => setFilter("due")} />
1680 |         <Button label={`Advance (${counts.advance})`} size="lg" variant={filter === "advance" ? "primary" : "secondary"} onClick={() => setFilter("advance")} />
1681 |         <Button label={`Settled (${counts.settled})`} size="lg" variant={filter === "settled" ? "primary" : "secondary"} onClick={() => setFilter("settled")} />
1682 |       </HStack>
1683 |       {isMobile ? (
1684 |         <VStack gap={2}>
1685 |           {visibleCustomers.map((c) => {
1686 |             const b = customerBadge(c);
1687 |             return (
1688 |               <Card key={c.id} padding={3}>
1689 |                 <VStack gap={2}>
1690 |                   <Text type="large" weight="bold" display="block">{c.name}</Text>
1691 |                   <Text type="body" hasTabularNumbers display="block">{balanceLine(c)}</Text>
1692 |                   <HStack gap={2} wrap="wrap" vAlign="center">
1693 |                     <Badge label={b.label} variant={b.variant} />
1694 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1695 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1696 |                   </HStack>
1697 |                 </VStack>
1698 |               </Card>
1699 |             );
1700 |           })}
1701 |         </VStack>
1702 |       ) : (
1703 |         <List hasDividers>
1704 |           {visibleCustomers.map((c) => {
1705 |             const b = customerBadge(c);
1706 |             return (
1707 |               <ListItem key={c.id} label={c.name}
1708 |                 description={balanceLine(c)}
1709 |                 endContent={
1710 |                   <VStack gap={1} align="end">
1711 |                     <Badge label={b.label} variant={b.variant} />
1712 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1713 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1714 |                   </VStack>
1715 |                 } />
1716 |             );
1717 |           })}
1718 |         </List>
1719 |       )}
1720 |       <BottomSheet isOpen={khataCustomer !== null} onOpenChange={(o) => { if (!o) setKhataCustomer(null); }}
1721 |         label={khataCustomer ? `Khata — ${khataCustomer.name}` : "Khata"} padding={4} height="tall">
1722 |         <VStack gap={2}>
1723 |           <HStack gap={2} justify="between" vAlign="center">
1724 |             <Heading level={2}>{`Khata — ${khataCustomer?.name ?? ""}`}</Heading>
1725 |             <Button label="Close khata" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1726 |               onClick={() => setKhataCustomer(null)} />
1727 |           </HStack>
1728 |           <List hasDividers>
1729 |             {entries.map((e) => {
1730 |               const kindLabel = e.kind === "charge" ? "Charge" : "Payment";
1731 |               const signed = e.kind === "charge" ? `+${fmt(e.amountPaise)}` : `-${fmt(e.amountPaise)}`;
1732 |               return (
1733 |                 <ListItem key={e.id}
1734 |                   label={`${fmtDateTime(e.createdAt)} • ${kindLabel}${e.note ? ` • ${e.note}` : ""}`}
1735 |                   endContent={<Text type="body" hasTabularNumbers justify="end">{signed}</Text>} />
1736 |               );
1737 |             })}
1738 |           </List>
1739 |         </VStack>
1740 |       </BottomSheet>
1741 |       <BottomSheet isOpen={payCustomer !== null} onOpenChange={(o) => { if (!o) setPayCustomer(null); }} label="Record payment" padding={4}>
1742 |         <VStack gap={3}>
1743 |           <Heading level={2}>{`Record payment — ${payCustomer?.name ?? ""}`}</Heading>
1744 |           <Feedback message={error} isError />
1745 |           <TextInput label="Amount (₹)" inputMode="decimal" value={amount} onChange={(v) => { setAmount(v); setPayError(""); }} />
1746 |           <Feedback message={payError} isError />
1747 |           <TextInput label="Note" value={note} onChange={(v) => setNote(v)} />
1748 |           <Button label="Record payment" variant="primary" size="lg" onClick={async () => {
1749 |             if (!payCustomer) return;
1750 |             setPayError("");
1751 |             // Non-numeric input fails inline under the field (D10); numeric
1752 |             // non-positive values still surface the typed api error.
1753 |             const rupees = Number(amount.trim());
1754 |             if (amount.trim() === "" || !Number.isFinite(rupees)) { setPayError("Enter valid amount"); return; }
1755 |             const paise = parseRupeesToPaise(amount);
1756 |             const res = await run(() => api.recordPayment(payCustomer.id, paise, note), "Payment recorded");
1757 |             if (res?.ok) { setPayCustomer(null); await refresh(); }
1758 |           }} />
1759 |         </VStack>
1760 |       </BottomSheet>
1761 |     </VStack>
1762 |   );
1763 | }
1764 | 
1765 | function DiscountImpactCard({ summary }: { summary: InsightsReport | null }) {
1766 |   if (!summary) return null;
1767 |   const pct = (summary.discount_rate_bps / 100).toFixed(1);
1768 |   return (
1769 |     <Section>
1770 |       <VStack gap={2}>
1771 |         <Heading level={2}>Discount Impact</Heading>
1772 |         <Text type="body" hasTabularNumbers display="block">{`Expected Revenue ${fmt(summary.expected_revenue_paise)}`}</Text>
1773 |         <Text type="body" hasTabularNumbers display="block">{`Actual Collected Revenue ${fmt(summary.collected_revenue_paise)}`}</Text>
1774 |         <Text type="body" hasTabularNumbers display="block">{`Total Discount Given -${fmt(summary.total_discount_paise)} (${pct}%)`}</Text>
1775 |         <Text type="body" hasTabularNumbers display="block">{`Net Margin After Discounts ${fmt(summary.net_margin_after_discount_paise)}`}</Text>
1776 |       </VStack>
1777 |     </Section>
1778 |   );
1779 | }
1780 | 
1781 | function HistoryScreen({ api, products, customers, storeSettings }: {
1782 |   api: PosApi; products: Product[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1783 | }) {
1784 |   const [invoices, setInvoices] = useState<Invoice[]>([]);
1785 |   const [query, setQuery] = useState("");
1786 |   const [expandedId, setExpandedId] = useState<string | null>(null);
1787 |   const { error, notice, setError, setNotice, run } = useAction();
1788 |   const load = useCallback(async () => {
1789 |     const res = await api.listInvoices();
1790 |     if (res.ok) setInvoices(res.value); else setError(res.error.message);
1791 |   }, [api, setError]);
1792 |   useEffect(() => { void load(); }, [load]);
1793 |   const customerName = (id?: string) => (id ? customers.find((c) => c.id === id)?.name ?? "Walk-in" : "Walk-in");
1794 |   const shareInvoiceOnWhatsApp = async (inv: Invoice) => {
1795 |     const text = buildReceiptText(inv, products, storeSettings?.shopName ?? "Hal-Khata");
1796 |     try {
1797 |       await shareText(text, { mimeType: "text/plain" });
1798 |       setNotice("Invoice summary shared");
1799 |       return;
1800 |     } catch { /* mock/web fallback below */ }
1801 |     try {
1802 |       await navigator.clipboard.writeText(text);
1803 |       setNotice("Invoice summary copied");
1804 |     } catch {
1805 |       setError("Share unavailable");
1806 |     }
1807 |   };
1808 |   const filtered = invoices.filter((inv) => {
1809 |     const q = query.trim().toLowerCase();
1810 |     if (q === "") return true;
1811 |     return inv.invoiceNo.toLowerCase().includes(q) || customerName(inv.customerId).toLowerCase().includes(q) || inv.id.toLowerCase().includes(q);
1812 |   });
1813 |   return (
1814 |     <VStack gap={4}>
1815 |       <Heading level={1}>History</Heading>
1816 |       <Feedback message={error} isError />
1817 |       <Feedback message={notice} />
1818 |       <TextInput label="Search history" placeholder="Invoice number or customer" value={query} onChange={setQuery} />
1819 |       {filtered.length === 0 && <Text type="body" color="secondary">No invoices yet.</Text>}
1820 |       <List hasDividers>
1821 |         {filtered.map((inv) => (
1822 |           <ListItem key={inv.id} label={`${inv.invoiceNo} • ${fmt(inv.totalPaise)}`}
1823 |             description={`${fmtDateTime(inv.createdAt)} • ${customerName(inv.customerId)} • ${inv.paymentMode}`}
1824 |             endContent={
1825 |               <HStack gap={1} wrap="wrap">
1826 |                 <Button label={`View ${inv.invoiceNo}`} size="lg" variant="secondary" onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}>View</Button>
1827 |                 <Button label={`Reprint Receipt ${inv.invoiceNo}`} size="lg" onClick={async () => { await run(() => api.printReceipt(inv.id), "Receipt sent to printer"); }}>Reprint Receipt</Button>
1828 |               </HStack>
1829 |             } />
1830 |         ))}
1831 |       </List>
1832 |       {expandedId && (() => {
1833 |         const inv = invoices.find((i) => i.id === expandedId);
1834 |         if (!inv) return null;
1835 |         return (
1836 |           <VStack gap={2}>
1837 |             <Receipt invoice={inv} products={products} storeSettings={storeSettings} hideShareOnWhatsApp customerName={customerName(inv.customerId)} />
1838 |             <Button label={`Share on WhatsApp ${inv.invoiceNo}`} size="lg" variant="secondary" icon={<SvgIcon name="message" />}
1839 |               onClick={() => void shareInvoiceOnWhatsApp(inv)}>Share on WhatsApp</Button>
1840 |           </VStack>
1841 |         );
1842 |       })()}
1843 |     </VStack>
1844 |   );
1845 | }
1846 | 
1847 | function AccountDrawer({ api, settings, summary, isOpen, onOpenChange, onOpenSettings, onOpenInsights, onSaved }: {
1848 |   api: PosApi; settings: StoreSettings | null; summary: InsightsReport | null;
1849 |   isOpen: boolean; onOpenChange: (open: boolean) => void;
1850 |   onOpenSettings: () => void; onOpenInsights: () => void; onSaved: () => void;
1851 | }) {
1852 |   const { error, notice, setError, setNotice, run } = useAction();
1853 |   const envAll = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
1854 |   const isAndroidClient = typeof navigator !== "undefined" && /android/i.test(navigator.userAgent);
1855 |   const envClientId = isAndroidClient
1856 |     ? (envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || "")
1857 |     : (envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || "");
1858 |   const [clientId, setClientId] = useState(envClientId);
1859 |   const [backupPath, setBackupPath] = useState("");
1860 |   const [lastBackup, setLastBackup] = useState<BackupArtifact | null>(null);
1861 |   const [driveBackups, setDriveBackups] = useState<readonly GoogleDriveBackupInfo[]>([]);
1862 |   const [reportMonth, setReportMonth] = useState(() => new Date().toISOString().slice(0, 7));
1863 |   const [openSection, setOpenSection] = useState<string | null>(null);
1864 |   useEffect(() => {
1865 |     if (!isOpen) return;
1866 |     if (envClientId) setClientId((cur) => cur || envClientId);
1867 |     setError(""); setNotice("");
1868 |     void api.googleDriveListBackups().then((r) => { if (r.ok) setDriveBackups(r.value); });
1869 |   }, [isOpen, api, envClientId, setError, setNotice]);
1870 |   const printerConfigured = !!settings && settings.hardware.printerType !== "none" && settings.hardware.printerAddress.trim() !== "";
1871 |   const refreshDriveList = async () => {
1872 |     const r = await api.googleDriveListBackups();
1873 |     if (r.ok) setDriveBackups(r.value); else setError(r.error.message);
1874 |   };
1875 |   const tryShareReport = async (path: string, fileName: string) => {
1876 |     if (!path.startsWith("/")) return;
1877 |     try { await shareFile(`file://${path}`, { mimeType: "text/csv", title: fileName }); } catch { /* mock/web: notice already shown */ }
1878 |   };
1879 |   return (
1880 |     <Drawer isOpen={isOpen} onOpenChange={onOpenChange} label="Account" padding={4} side="end">
1881 |       <VStack gap={4}>
1882 |         <HStack gap={2} justify="between" vAlign="center" style={{ position: "sticky", top: 0, zIndex: 1 }}>
1883 |           <HStack gap={2} vAlign="center">
1884 |             <Heading level={2}>Account</Heading>
1885 |             {settings?.googleEmail ? (
1886 |               <Badge label="Drive connected" variant="success" />
1887 |             ) : (
1888 |               <Badge label="Not connected" variant="warning" />
1889 |             )}
1890 |           </HStack>
1891 |           <Button label="Close account" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1892 |             onClick={() => onOpenChange(false)} />
1893 |         </HStack>
1894 |         <Feedback message={error} isError />
1895 |         <Feedback message={notice} />
1896 |         <CollapsibleGroup type="single" value={openSection ?? ""} onChange={(v) => setOpenSection(typeof v === "string" && v ? v : null)}>
1897 |         <Section>
1898 |           <Collapsible value="drive" trigger={<Heading level={3}>Google Drive Sync</Heading>}>
1899 |           <VStack gap={3}>
1900 |             {settings?.googleEmail ? (
1901 |               <Text type="body" display="block">{`Google Account: ${settings.googleEmail}`}</Text>
1902 |             ) : (
1903 |               <Text type="body" color="secondary">Google Drive not connected</Text>
1904 |             )}
1905 |             <Text type="body" hasTabularNumbers display="block">
1906 |               {settings?.lastDriveBackupAt ? `Last Drive backup ${settings.lastDriveBackupAt} (${settings.lastDriveBackupSizeBytes ?? 0} bytes)` : "No Drive backup yet"}
1907 |             </Text>
1908 |             {!settings?.googleEmail && (
1909 |               <TextInput label="Google Client ID" value={clientId} onChange={setClientId} placeholder="Google Desktop/Android Client ID" />
1910 |             )}
1911 |             <HStack gap={2} wrap="wrap">
1912 |               <Button label="Connect Google Drive" size="lg" variant="secondary" onClick={async () => {
1913 |                 const res = await run(() => api.googleDriveConnect(clientId), "Google Drive connected");
1914 |                 if (res?.ok) { onSaved(); await refreshDriveList(); }
1915 |               }} />
1916 |               {settings?.googleEmail && (
1917 |                 <Button label="Disconnect Google Drive" size="lg" variant="ghost" onClick={async () => {
1918 |                   const res = await run(() => api.googleDriveDisconnect(), "Google Drive disconnected");
1919 |                   if (res?.ok) onSaved();
1920 |                 }} />
1921 |               )}
1922 |             </HStack>
1923 |             <Button label="Backup to Google Drive Now" size="lg" variant="primary" onClick={async () => {
1924 |               const res = await run(() => api.googleDriveBackupNow(), "Google Drive backup created");
1925 |               if (res?.ok) { setNotice(`Google Drive backup created: ${res.value.fileName}`); onSaved(); await refreshDriveList(); }
1926 |             }} />
1927 |             <Button label="Restore from Google Drive" size="lg" variant="secondary" onClick={async () => {
1928 |               let backups = driveBackups;
1929 |               if (backups.length === 0) { const lr = await api.googleDriveListBackups(); if (lr.ok) { backups = lr.value; setDriveBackups(lr.value); } }
1930 |               const fileId = backups[0]?.fileId ?? backups[0]?.file_id ?? "";
1931 |               const res = await run(() => api.googleDriveRestore(fileId), "Restored from Google Drive");
1932 |               if (res?.ok) onSaved();
1933 |             }} />
1934 |             {driveBackups.length > 0 && (
1935 |               <List hasDividers header={<Heading level={3}>Drive Backups</Heading>}>
1936 |                 {driveBackups.map((b) => (
1937 |                   <ListItem key={b.fileId} label={b.fileName} description={`${b.createdAt} • ${b.sizeBytes} bytes`} />
1938 |                 ))}
1939 |               </List>
1940 |             )}
1941 |           </VStack>
1942 |           </Collapsible>
1943 |         </Section>
1944 |         <Section>
1945 |           <Collapsible value="backup" trigger={<Heading level={3}>Offline Backup</Heading>}>
1946 |           <VStack gap={3}>
1947 |             <TextInput label="Backup file path" value={backupPath} onChange={setBackupPath} placeholder="Export a backup first" />
1948 |             <HStack gap={2} wrap="wrap">
1949 |               <Button label="Export backup" size="lg" variant="primary" onClick={async () => {
1950 |                 const res = await run(() => api.exportBackupFile(), "Backup exported");
1951 |                 if (res?.ok) { setLastBackup(res.value); setBackupPath(res.value.path); setNotice(`Backup exported: ${res.value.path}`); }
1952 |               }} />
1953 |               <Button label="Preview backup" size="lg" variant="secondary" onClick={async () => {
1954 |                 if (!backupPath) { setError("Export a backup first"); return; }
1955 |                 const res = await run(() => api.previewBackupFile(backupPath));
1956 |                 if (res?.ok) setNotice(`Backup preview valid: ${res.value.invoiceCount} invoices, ${res.value.productCount} products`);
1957 |               }} />
1958 |               <Button label="Restore backup" size="lg" variant="secondary" onClick={async () => {
1959 |                 if (!backupPath) { setError("Export a backup first"); return; }
1960 |                 const res = await run(() => api.restoreBackupFile(backupPath), "Backup restored");
1961 |                 if (res?.ok) { setNotice(`Backup restored: ${res.value.invoiceCount} invoices`); onSaved(); }
1962 |               }} />
1963 |             </HStack>
1964 |             {lastBackup && <Text type="body" hasTabularNumbers display="block">{`SHA-256 ${lastBackup.sha256}`}</Text>}
1965 |           </VStack>
1966 |           </Collapsible>
1967 |         </Section>
1968 |         <Section>
1969 |           <Collapsible value="insights" trigger={<Heading level={3}>Insights</Heading>}>
1970 |           <VStack gap={3}>
1971 |             <DiscountImpactCard summary={summary} />
1972 |             <Button label="View Insights" size="lg" variant="secondary" onClick={onOpenInsights}>View Insights</Button>
1973 |           </VStack>
1974 |           </Collapsible>
1975 |         </Section>
1976 |         <Section>
1977 |           <Collapsible value="settings" trigger={<Heading level={3}>Store Settings</Heading>}>
1978 |           <VStack gap={3}>
1979 |             {printerConfigured && settings && (
1980 |               <HStack gap={2} vAlign="center" wrap="wrap">
1981 |                 <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
1982 |                 <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
1983 |                   const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
1984 |                   if (res?.ok) onSaved();
1985 |                 }} />
1986 |               </HStack>
1987 |             )}
1988 |             <Button label="Open Store Settings" size="lg" variant="primary" onClick={onOpenSettings}>Store Settings</Button>
1989 |           </VStack>
1990 |           </Collapsible>
1991 |         </Section>
1992 |         <Section>
1993 |           <Collapsible value="reports" trigger={<Heading level={3}>CA Reports</Heading>}>
1994 |           <VStack gap={3}>
1995 |             <TextInput label="Report month (YYYY-MM)" value={reportMonth} onChange={setReportMonth} placeholder="YYYY-MM" />
1996 |             <HStack gap={2} wrap="wrap">
1997 |               <Button label="Export GST Report" size="lg" variant="secondary" onClick={async () => {
1998 |                 const res = await run(() => api.exportGstReportCsv(reportMonth));
1999 |                 if (res?.ok) { setNotice(`GST report exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2000 |               }} />
2001 |               <Button label="Export Khata Statement" size="lg" variant="secondary" onClick={async () => {
2002 |                 const res = await run(() => api.exportKhataStatementCsv());
2003 |                 if (res?.ok) { setNotice(`Khata statement exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2004 |               }} />
2005 |             </HStack>
2006 |           </VStack>
2007 |           </Collapsible>
2008 |         </Section>
2009 |         </CollapsibleGroup>
2010 |       </VStack>
2011 |     </Drawer>
2012 |   );
2013 | }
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

## apps/pos/tests/b03.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import fc from "fast-check";
   3 | import {
   4 |   MockPosApi, generateSku, generateBatchCode,
   5 |   type ImportProduct,
   6 | } from "../src/services/posApi";
   7 | 
   8 | function freshApi() {
   9 |   const map = new Map<string, string>();
  10 |   const fake = {
  11 |     getItem: (k: string) => map.get(k) ?? null,
  12 |     setItem: (k: string, v: string) => { map.set(k, v); },
  13 |     removeItem: (k: string) => { map.delete(k); },
  14 |     clear: () => { map.clear(); },
  15 |   };
  16 |   (globalThis as Record<string, unknown>).localStorage = fake;
  17 |   return { api: new MockPosApi(), storage: fake };
  18 | }
  19 | 
  20 | // ---------- canonical SKU / batch code (spec §3.4) ----------
  21 | 
  22 | test("generateSku canonical table", () => {
  23 |   expect(generateSku("Tata Salt 1kg", 1)).toBe("TS1K-0001");
  24 |   expect(generateSku("Colgate Toothpaste", 2)).toBe("CT-0002");
  25 |   expect(generateSku("Amul Butter 500g", 3)).toBe("AB500G-0003");
  26 |   expect(generateSku("Loose Rice", 5)).toBe("LR-0005");
  27 |   expect(generateSku("Colgate", 4)).toBe("COL-0004");
  28 |   expect(generateSku("Milk", 6)).toBe("MIL-0006");
  29 |   expect(generateSku("123", 7)).toBe("HK-0007");
  30 |   expect(generateBatchCode("TS1K-0001", 1)).toBe("TS1K-0001-B01");
  31 |   expect(generateBatchCode("TS1K-0001", 2)).toBe("TS1K-0001-B02");
  32 | });
  33 | 
  34 | test("generateSku/generateBatchCode property: formats hold for arbitrary seqs", () => {
  35 |   fc.assert(fc.property(
  36 |     fc.integer({ min: 1, max: 9999 }),
  37 |     fc.integer({ min: 1, max: 99 }),
  38 |     (seq, batchNum) => {
  39 |       expect(generateSku("Tata Salt 1kg", seq)).toMatch(/^TS1K-\d{4}$/);
  40 |       expect(generateBatchCode(generateSku("Tata Salt 1kg", seq), batchNum))
  41 |         .toMatch(/^TS1K-\d{4}-B\d{2}$/);
  42 |       expect(generateSku("123", seq)).toMatch(/^HK-\d{4}$/);
  43 |     },
  44 |   ), { numRuns: 200 });
  45 | });
  46 | 
  47 | test("MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU", async () => {
  48 |   const { api } = freshApi();
  49 |   const created = await api.addProduct({
  50 |     name: "Tata Salt 1kg", sku: "", unit: "pcs", unitPricePaise: 2800, mrpPaise: 3000,
  51 |     gstRateBps: 0, stockQty: 10, lowThreshold: 1, costPaise: 2400, imagePath: null, barcode: null,
  52 |   });
  53 |   expect(created.ok).toBe(true);
  54 |   if (!created.ok) return;
  55 |   // 25 seeded products -> seq 0026.
  56 |   expect(created.value.sku).toBe("TS1K-0026");
  57 |   const batches = await api.listProductBatches(created.value.id);
  58 |   expect(batches.ok).toBe(true);
  59 |   if (batches.ok) {
  60 |     expect(batches.value).toHaveLength(1);
  61 |     expect(batches.value[0].batchCode).toBe("TS1K-0026-B01");
  62 |     expect(batches.value[0].qtyRemaining).toBe(10);
  63 |   }
  64 |   const renamed = await api.updateProduct(created.value.id, { name: "Renamed Salt", sku: "HACK-9999" });
  65 |   expect(renamed.ok).toBe(true);
  66 |   if (renamed.ok) {
  67 |     expect(renamed.value.name).toBe("Renamed Salt");
  68 |     expect(renamed.value.sku).toBe("TS1K-0026");
  69 |   }
  70 | });
  71 | 
  72 | test("MockPosApi: factory barcode FIFO deduction across batches", async () => {
  73 |   const { api } = freshApi();
  74 |   const products = await api.listProducts();
  75 |   expect(products.ok).toBe(true);
  76 |   if (!products.ok) return;
  77 |   const tata = products.value.find((p) => p.barcode === "890100100001")!;
  78 |   expect(tata).toBeTruthy();
  79 |   // B01 seeded with 120; restock creates B02 with 10.
  80 |   expect((await api.stockIn(tata.id, 10)).ok).toBe(true);
  81 |   let batches = await api.listProductBatches(tata.id);
  82 |   expect(batches.ok).toBe(true);
  83 |   if (!batches.ok) return;
  84 |   expect(batches.value.map((b) => b.batchCode)).toEqual([`${tata.sku}-B01`, `${tata.sku}-B02`]);
  85 |   // Resolve factory barcode -> product (FIFO path), batch code -> batch.
  86 |   const byBarcode = await api.resolveScanCode("890100100001");
  87 |   expect(byBarcode.ok).toBe(true);
  88 |   if (byBarcode.ok) {
  89 |     expect(byBarcode.value.type).toBe("product");
  90 |     expect(byBarcode.value.productId).toBe(tata.id);
  91 |     expect(byBarcode.value.batchId).toBeNull();
  92 |   }
  93 |   const byBatch = await api.resolveScanCode(`${tata.sku}-B02`);
  94 |   expect(byBatch.ok).toBe(true);
  95 |   if (byBatch.ok) {
  96 |     expect(byBatch.value.type).toBe("batch");
  97 |     expect(byBatch.value.batchCode).toBe(`${tata.sku}-B02`);
  98 |     expect(byBatch.value.batchId).not.toBeNull();
  99 |   }
 100 |   const missing = await api.resolveScanCode("NOPE-404");
 101 |   expect(missing.ok).toBe(true);
 102 |   if (missing.ok) expect(missing.value).toEqual({ type: "not_found", code: "NOPE-404" });
 103 | 
 104 |   // Sell 125: drains B01 (120) then 5 from B02 (FEFO/FIFO).
 105 |   expect((await api.addToCart(tata.id, 125)).ok).toBe(true);
 106 |   const inv = await api.checkout({ paymentMode: "cash" });
 107 |   expect(inv.ok).toBe(true);
 108 |   if (!inv.ok) return;
 109 |   expect(inv.value.invoiceNo).toBe("INV-0001");
 110 |   const codeOf = new Map(batches.value.map((b) => [b.id, b.batchCode]));
 111 |   expect(inv.value.items.map((i) => [i.qty, i.batchId ? codeOf.get(i.batchId) : null])).toEqual([
 112 |     [120, `${tata.sku}-B01`],
 113 |     [5, `${tata.sku}-B02`],
 114 |   ]);
 115 |   batches = await api.listProductBatches(tata.id);
 116 |   expect(batches.ok).toBe(true);
 117 |   if (batches.ok) {
 118 |     expect(batches.value.map((b) => b.qtyRemaining)).toEqual([0, 5]);
 119 |   }
 120 | });
 121 | 
 122 | test("MockPosApi: bulk import row errors, settings bounds, image bounds", async () => {
 123 |   const { api } = freshApi();
 124 |   const valid: ImportProduct = {
 125 |     name: "Imported Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
 126 |     unit: "pcs", gstRatePercent: 5, barcode: "IMP-001",
 127 |   };
 128 |   const dup: ImportProduct = { ...valid, name: "Dup Tea" };
 129 |   const badGst: ImportProduct = { ...valid, name: "Bad GST", barcode: "IMP-002", gstRatePercent: 7 as never };
 130 |   const res = await api.bulkImportProducts([valid, dup, badGst]);
 131 |   expect(res.ok).toBe(true);
 132 |   if (res.ok) {
 133 |     // b-03.1: duplicate barcodes are allowed; only the bad-GST row errors.
 134 |     expect(res.value.imported).toBe(2);
 135 |     expect(res.value.errors.map((e) => e.index)).toEqual([2]);
 136 |   }
 137 |   const products = await api.listProducts();
 138 |   expect(products.ok).toBe(true);
 139 |   if (products.ok) {
 140 |     const tea = products.value.find((p) => p.barcode === "IMP-001")!;
 141 |     expect(tea).toBeTruthy();
 142 |     expect(tea.unitPricePaise).toBe(2850);
 143 |     expect(tea.costPaise).toBe(2400);
 144 |     expect(tea.gstRateBps).toBe(500);
 145 |     const batches = await api.listProductBatches(tea.id);
 146 |     expect(batches.ok && batches.value[0].batchCode.endsWith("-B01")).toBe(true);
 147 |   }
 148 | 
 149 |   const settings = await api.getStoreSettings();
 150 |   expect(settings.ok).toBe(true);
 151 |   if (settings.ok) expect(settings.value.shopName).toBe("Hal-Khata");
 152 |   const emptyName = await api.updateStoreSettings({ shopName: "" });
 153 |   expect(emptyName.ok).toBe(false);
 154 |   if (!emptyName.ok) expect(emptyName.error.code).toBe("invalid_amount");
 155 |   const updated = await api.updateStoreSettings({ shopName: "My Kirana", upiId: "shop@okicici" });
 156 |   expect(updated.ok).toBe(true);
 157 |   if (updated.ok) {
 158 |     expect(updated.value.shopName).toBe("My Kirana");
 159 |     expect(updated.value.upiId).toBe("shop@okicici");
 160 |   }
 161 | 
 162 |   const badImage = await api.saveProductImage("p-2", "not-base64!!");
 163 |   expect(badImage.ok).toBe(false);
 164 |   if (!badImage.ok) expect(badImage.error.code).toBe("invalid_amount");
 165 |   const huge = await api.saveProductImage("p-2", "A".repeat(6990508));
 166 |   expect(huge.ok).toBe(false);
 167 |   if (!huge.ok) expect(huge.error.code).toBe("invalid_amount");
 168 |   const missingProduct = await api.saveProductImage("missing-id", "aGVsbG8=");
 169 |   expect(missingProduct.ok).toBe(false);
 170 |   if (!missingProduct.ok) expect(missingProduct.error.code).toBe("not_found");
 171 | });
 172 | 
 173 | test("bounds overflow: 101st batch and 1001 import rows return typed errors", async () => {
 174 |   const { api } = freshApi();
 175 |   const created = await api.addProduct({
 176 |     name: "Bounded Widget", sku: "BND-1", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
 177 |     gstRateBps: 0, stockQty: 0, lowThreshold: 0, costPaise: 50, imagePath: null, barcode: null,
 178 |   });
 179 |   expect(created.ok).toBe(true);
 180 |   if (!created.ok) return;
 181 |   const id = created.value.id;
 182 |   // stock_in increments batch numbering: -B01, -B02, -B03, ...
 183 |   for (let i = 0; i < 3; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
 184 |   let batches = await api.listProductBatches(id);
 185 |   expect(batches.ok).toBe(true);
 186 |   if (batches.ok) expect(batches.value.map((b) => b.batchCode)).toEqual(["BND-1-B01", "BND-1-B02", "BND-1-B03"]);
 187 |   // Fill to MAX_BATCHES_PER_PRODUCT (100), then the 101st must fail typed.
 188 |   for (let i = 3; i < 100; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
 189 |   batches = await api.listProductBatches(id);
 190 |   expect(batches.ok).toBe(true);
 191 |   if (batches.ok) {
 192 |     expect(batches.value).toHaveLength(100);
 193 |     expect(batches.value.some((b) => b.batchCode === "BND-1-B100")).toBe(true);
 194 |   }
 195 |   const over = await api.stockIn(id, 1);
 196 |   expect(over.ok).toBe(false);
 197 |   if (!over.ok) {
 198 |     expect(over.error.code).toBe("invalid_amount");
 199 |     expect(over.error.message).toMatch(/Maximum batches per product/);
 200 |   }
 201 |   // 1001 import rows -> max_products before any row is imported.
 202 |   const many: ImportProduct[] = Array.from({ length: 1001 }, (_, i) => ({
 203 |     name: `Row ${i}`, sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1,
 204 |     unit: "pcs", gstRatePercent: 0, barcode: null,
 205 |   }));
 206 |   const imp = await api.bulkImportProducts(many);
 207 |   expect(imp.ok).toBe(false);
 208 |   if (!imp.ok) expect(imp.error.code).toBe("max_products");
 209 | });
 210 | 
 211 | // ---------- UI flows ----------
 212 | 
 213 | async function resetPage(page: Page) {
 214 |   await page.goto("/");
 215 |   await page.evaluate(() => localStorage.clear());
 216 |   await page.reload();
 217 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 218 | }
 219 | 
 220 | test.beforeEach(async ({ page }) => {
 221 |   await resetPage(page);
 222 | });
 223 | 
 224 | async function addProduct(page: Page, search: string, name: string) {
 225 |   await page.getByLabel(/Search products/).fill(search);
 226 |   await page.getByRole("button", { name: `Add ${name}` }).click();
 227 | }
 228 | 
 229 | test("store settings sheet: live UPI badge, save updates top bar", async ({ page }) => {
 230 |   await page.getByRole("button", { name: "Account" }).click();
 231 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 232 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 233 |   await expect(page.getByRole("heading", { name: "Store Settings" })).toBeVisible();
 234 |   await expect(page.getByText("UPI QR needs setup")).toBeVisible();
 235 |   await page.getByLabel(/Shop name/).fill("My Kirana");
 236 |   await page.getByLabel(/UPI ID/).fill("shop@okicici");
 237 |   // Live preview badge flips before saving.
 238 |   await expect(page.getByText("Dynamic UPI QR active")).toBeVisible();
 239 |   await page.getByRole("button", { name: "Save settings" }).click();
 240 |   await expect(page.getByText("My Kirana").first()).toBeVisible();
 241 | });
 242 | 
 243 | test("UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup", async ({ page }) => {
 244 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 245 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 246 |   await page.getByRole("button", { name: "UPI", exact: true }).click();
 247 |   await expect(page.getByText(/Add your UPI ID in Store Settings/)).toBeVisible();
 248 |   await page.keyboard.press("Escape");
 249 | 
 250 |   // Configure UPI ID via Store Settings.
 251 |   await page.getByRole("button", { name: "Account" }).click();
 252 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 253 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 254 |   await page.getByLabel(/UPI ID/).fill("shop@okicici");
 255 |   await page.getByRole("button", { name: "Save settings" }).click();
 256 | 
 257 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 258 |   await page.getByRole("button", { name: "UPI", exact: true }).click();
 259 |   await expect(page.locator('[alt="UPI QR code"]')).toBeVisible();
 260 |   await expect(page.getByText(/upi:\/\/pay\?pa=shop%40okicici/)).toBeVisible();
 261 |   await expect(page.getByText(/am=28\.00/)).toBeVisible();
 262 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 263 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 264 |   await expect(page.getByText(/INV-0001/).first()).toBeVisible();
 265 | });
 266 | 
 267 | test("WhatsApp PNG receipt: download + wa.me popup, New Bill resets", async ({ page }) => {
 268 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 269 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 270 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 271 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 272 | 
 273 |   const downloadPromise = page.waitForEvent("download");
 274 |   const popupPromise = page.waitForEvent("popup");
 275 |   await page.getByRole("button", { name: "Share on WhatsApp" }).click();
 276 |   const download = await downloadPromise;
 277 |   expect(download.suggestedFilename()).toBe("receipt-INV-0001.png");
 278 |   const popup = await popupPromise;
 279 |   // wa.me redirects to api.whatsapp.com/send in the popup.
 280 |   expect(popup.url()).toMatch(/wa\.me|whatsapp\.com/);
 281 |   expect(decodeURIComponent(popup.url()).replace(/\+/g, " ")).toContain("Tata Salt 1kg");
 282 |   await expect(page.locator('[alt="Receipt PNG"]')).toBeVisible();
 283 | 
 284 |   await page.getByRole("button", { name: "New Bill" }).click();
 285 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toHaveCount(0);
 286 | });
 287 | 
 288 | test("batch QR scan via bill search adds the batch product", async ({ page }) => {
 289 |   await page.getByLabel(/Search products/).fill("SKU-002-B01");
 290 |   await page.getByRole("button", { name: "Scan barcode" }).click();
 291 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
 292 | });
 293 | 
 294 | test("stock: product photo upload via canvas, details shows batches + QR label", async ({ page }) => {
 295 |   await page.goto("/inventory");
 296 |   await page.getByRole("button", { name: "Add product" }).click();
 297 |   const png = Buffer.from(
 298 |     "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=",
 299 |     "base64",
 300 |   );
 301 |   await page.locator('input[type="file"]').first().setInputFiles({
 302 |     name: "photo.png", mimeType: "image/png", buffer: png,
 303 |   });
 304 |   await expect(page.locator('[alt="Product photo preview"]')).toBeVisible();
 305 |   await page.getByLabel(/Product name/).fill("Photo Widget");
 306 |   await page.getByLabel(/Selling price/).fill("10");
 307 |   await page.getByLabel(/MRP/).fill("12");
 308 |   await page.getByLabel(/Cost/).fill("6");
 309 |   await page.getByLabel(/Stock qty/).fill("5");
 310 |   await page.getByLabel(/Low threshold/).fill("1");
 311 |   await page.getByRole("button", { name: "Save product" }).click();
 312 |   await expect(page.getByText(/Photo Widget/).first()).toBeVisible();
 313 | 
 314 |   await page.getByRole("button", { name: "Details Photo Widget" }).click();
 315 |   await expect(page.locator('[alt="Photo Widget photo"]')).toBeVisible();
 316 |   await expect(page.getByText(/PW-0026-B01|0026-B01/).first()).toBeVisible();
 317 |   await page.getByRole("button", { name: /^QR Label/ }).click();
 318 |   await expect(page.locator('[alt^="QR code for"]')).toBeVisible();
 319 |   await page.getByRole("button", { name: /Batch QR/ }).first().click();
 320 |   await expect(page.getByText(/-B01$/).first()).toBeVisible();
 321 | });
 322 | 
 323 | test("stock: bulk JSON import with live validation and atomic row errors", async ({ page }) => {
 324 |   await page.goto("/inventory");
 325 |   await page.getByRole("button", { name: "Import JSON" }).click();
 326 |   await expect(page.getByRole("heading", { name: "Import JSON" })).toBeVisible();
 327 |   await page.getByRole("button", { name: "Copy AI Prompt" }).click();
 328 |   const payload = JSON.stringify([
 329 |     {
 330 |       name: "Imported Atta 5kg", sellingPriceRupees: 240, costPriceRupees: 200,
 331 |       stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "IMP-UI-001",
 332 |     },
 333 |     {
 334 |       name: "", sellingPriceRupees: -5, costPriceRupees: 10,
 335 |       stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null,
 336 |     },
 337 |   ]);
 338 |   await page.getByLabel(/Products JSON/).fill(payload);
 339 |   await expect(page.getByText("Valid").first()).toBeVisible();
 340 |   await expect(page.getByText(/name is required/)).toBeVisible();
 341 |   await page.getByRole("button", { name: "Import 1 Valid Items" }).click();
 342 |   await expect(page.getByText(/Imported 1 Valid Items, 1 row errors/).first()).toBeVisible();
 343 |   await page.keyboard.press("Escape");
 344 |   await page.getByLabel(/Search inventory/).fill("Imported Atta");
 345 |   await expect(page.getByText(/Imported Atta 5kg/).first()).toBeVisible();
 346 | });
```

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
 135 |   await expect(page.getByText(/INV-0001/).first()).toBeVisible();
 136 |   await page.getByRole("button", { name: /View INV-0001/ }).click();
 137 |   await expect(page.getByText(/58mm Thermal Receipt/).first()).toBeVisible();
 138 |   await page.getByRole("button", { name: /Reprint Receipt INV-0001/ }).click();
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
 195 |   await expect(page.getByLabel(/Round-off \(₹\)/)).toBeVisible();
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
 213 |   await page.getByRole("button", { name: /View INV-0001/ }).click();
 214 |   await page.getByRole("button", { name: /Share on WhatsApp INV-0001/ }).click();
 215 |   await expect(page.getByText(/Invoice summary copied/).first()).toBeVisible();
 216 |   const copied = await page.evaluate(() => (window as unknown as { __copied?: string }).__copied ?? "");
 217 |   expect(copied).toContain("INV-0001");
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
   4 | import { MockPosApi, MAX_CUSTOMERS } from "../src/services/posApi";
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
 191 |   await prefixInput.fill("RK-STORE");
 192 |   await page.getByRole("button", { name: "Save settings" }).click();
 193 |   await page.reload();
 194 |   await page.getByRole("button", { name: "Account" }).click();
 195 |   await page.getByRole("button", { name: "Store Settings", exact: true }).click();
 196 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 197 |   await expect(page.getByLabel(/Invoice Prefix/)).toHaveValue("RK-STORE");
 198 | });
 199 | 
 200 | test("D6 invoiceNo uses the saved prefix (RK-STORE-0001)", async ({ page }) => {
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
 212 |   parsed.storeSettings.invoicePrefix = "RK-STORE";
 213 |   const payload = JSON.stringify(parsed);
 214 |   await page.goto("/bill");
 215 |   await page.evaluate((json: string) => { localStorage.setItem("hal-khata-pos-v1", json); }, payload);
 216 |   await page.reload();
 217 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 218 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 219 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 220 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 221 |   await expect(page.getByText(/Invoice RK-STORE-0001/).first()).toBeVisible();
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
 342 |   await page.getByRole("button", { name: /View INV-0001/ }).click();
 343 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" }).first()).toBeVisible();
 344 |   await expect(page.getByRole("button", { name: "Share on WhatsApp", exact: true })).toHaveCount(0);
 345 |   await expect(page.getByRole("button", { name: /Share on WhatsApp INV-0001/ })).toBeVisible();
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

## Verification Commands (raw exit codes + stdout/stderr)
### task_verify_T1_interface_lock
```text
cmd: bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'
exit=1
stderr:
npm notice run build
npm notice run vite build
error during build:
  Error: Found another Vite build process for this project (PID 114501).
  Pass --bypass-lock to bypass this check.
      at scanCommandLocks (file:///home/m/hal-khata/apps/pos/node_modules/vite/dist/node/cli.js:741:9)
      at async Object.publish (file:///home/m/hal-khata/apps/pos/node_modules/vite/dist/node/cli.js:808:4)
      at async createCommandLock (file:///home/m/hal-khata/apps/pos/node_modules/vite/dist/node/cli.js:846:2)
      at async CAC.<anonymous> (file:///home/m/hal-khata/apps/pos/node_modules/vite/dist/node/cli.js:1034:28)
```

### task_verify_T2_theme_wiring
```text
cmd: just check
exit=0
stdout:
(covered by just_check below)
```

### task_verify_T3_account_drawer
```text
cmd: just check
exit=0
stdout:
(covered by just_check below)
```

### task_verify_T4_checkout_receipt
```text
cmd: just check
exit=0
stdout:
(covered by just_check below)
```

### task_verify_T5_bill_inventory_layout
```text
cmd: just check
exit=0
stdout:
(covered by just_check below)
```

### task_verify_T6_b08_e2e_tests
```text
cmd: bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts'
exit=0
stdout:
Running 56 tests using 2 workers

  ✓   2 [mobile-390x844] › tests/b07.spec.ts:22:1 › D2: no icon-library import in src or package manifest (2.7s)
  ✓   3 [mobile-390x844] › tests/b07.spec.ts:29:1 › D1+D2 bottom nav: nav landmark, 4 buttons, active pill, custom SVG attrs, no data-lucide (1.9s)
  ✓   1 [mobile-390x844] › tests/b08.spec.ts:31:1 › D1 account drawer: collapsed default, single-open, badge + Client ID visibility (4.9s)
  ✓   4 [mobile-390x844] › tests/b07.spec.ts:52:1 › D4 search Popover trigger is a button and raises no Astryx trigger warning (2.2s)
  ✓   5 [mobile-390x844] › tests/b08.spec.ts:70:1 › D2 checkout: Add button precedes Customer selector, live filter, single selected name (3.1s)
  ✓   6 [mobile-390x844] › tests/b07.spec.ts:69:1 › D5 theme toggle persists stone/y2k in localStorage and survives reload (3.0s)
  -   8 [mobile-390x844] › tests/b07.spec.ts:80:1 › D3 desktop content is centered within a 420px column
  ✓   7 [mobile-390x844] › tests/b08.spec.ts:98:1 › D3+D4 khata receipt: On Khata badge, Credit-Khata line, customer name (3.8s)
  ✓   9 [mobile-390x844] › tests/b07.spec.ts:88:1 › D6+D7+D8 customers: filter chips with counts, Due>Advance>Settled sort, Advance badge format (2.3s)
  ✓  10 [mobile-390x844] › tests/b08.spec.ts:113:1 › D3+D4 cash receipt counter-witness: Paid badge, no On Khata, Walk-in line (3.3s)
  ✓  11 [mobile-390x844] › tests/b07.spec.ts:117:1 › D6 add-customer form creates a customer; invalid input fails inline (b-07b) (3.1s)
  ✓  12 [mobile-390x844] › tests/b08.spec.ts:125:1 › D5 theme vs color mode: independent controls, persistence, DOM effect, corrupted fallback (3.4s)
  ✓  13 [mobile-390x844] › tests/b07.spec.ts:137:1 › D6 created customer persists across reload (mock localStorage) (3.5s)
  ✓  14 [mobile-390x844] › tests/b08.spec.ts:163:1 › D5 corrupted theme slug fails closed to stone; other key preserved (2.4s)
  ✓  16 [mobile-390x844] › tests/b08.spec.ts:173:1 › D6#9 empty cart: Hold Bills heading fully visible at 390x844 (2.1s)
  ✓  15 [mobile-390x844] › tests/b07.spec.ts:149:1 › D7 checkout add-customer creates and auto-selects the new customer (4.0s)
  -  17 [mobile-390x844] › tests/b08.spec.ts:184:1 › D6#10 desktop inventory: nowrap header/price cells, table narrower than viewport, buttons >=44px
  ✓  18 [mobile-390x844] › tests/b07.spec.ts:160:1 › D8 cap: mock seeded at MAX_CUSTOMERS=10000; next create fails max_customers, count unchanged (1.7s)
  ✓  19 [desktop-1280x800] › tests/b07.spec.ts:22:1 › D2: no icon-library import in src or package manifest (2.0s)
  ✓  21 [desktop-1280x800] › tests/b07.spec.ts:29:1 › D1+D2 bottom nav: nav landmark, 4 buttons, active pill, custom SVG attrs, no data-lucide (1.9s)
  ✓  22 [desktop-1280x800] › tests/b07.spec.ts:52:1 › D4 search Popover trigger is a button and raises no Astryx trigger warning (2.0s)
  ✓  20 [mobile-390x844] › tests/b07.spec.ts:184:1 › D5 store settings Invoice Prefix saves and survives reload (5.5s)
  ✓  23 [desktop-1280x800] › tests/b07.spec.ts:69:1 › D5 theme toggle persists stone/y2k in localStorage and survives reload (2.7s)
  ✓  24 [mobile-390x844] › tests/b07.spec.ts:200:1 › D6 invoiceNo uses the saved prefix (RK-STORE-0001) (3.8s)
  ✓  25 [desktop-1280x800] › tests/b07.spec.ts:80:1 › D3 desktop content is centered within a 420px column (1.8s)
  ✓  27 [desktop-1280x800] › tests/b07.spec.ts:88:1 › D6+D7+D8 customers: filter chips with counts, Due>Advance>Settled sort, Advance badge format (2.3s)
  ✓  26 [mobile-390x844] › tests/b07.spec.ts:224:1 › D9+D10 khata BottomSheet format and record-payment inline parser (3.7s)
  ✓  28 [desktop-1280x800] › tests/b07.spec.ts:117:1 › D6 add-customer form creates a customer; invalid input fails inline (b-07b) (2.8s)
  ✓  29 [mobile-390x844] › tests/b07.spec.ts:242:1 › D11 inventory: mobile 2-row cards, desktop table with 3 actions (2.6s)
  ✓  30 [desktop-1280x800] › tests/b07.spec.ts:137:1 › D6 created customer persists across reload (mock localStorage) (3.4s)
  ✓  31 [mobile-390x844] › tests/b07.spec.ts:258:1 › D12 packaged stepper steps by 1 and trash icon removes the line (2.8s)
  ✓  32 [desktop-1280x800] › tests/b07.spec.ts:149:1 › D7 checkout add-customer creates and auto-selects the new customer (3.4s)
  ✓  34 [desktop-1280x800] › tests/b07.spec.ts:160:1 › D8 cap: mock seeded at MAX_CUSTOMERS=10000; next create fails max_customers, count unchanged (1.5s)
  ✓  33 [mobile-390x844] › tests/b07.spec.ts:269:1 › D12 loose g item: editable decimal qty, + steps by 100 (250 -> 350) (5.4s)
  ✓  36 [mobile-390x844] › tests/b07.spec.ts:292:1 › D13+D14 checkout combobox search, Advance+Khata fail-closed, Walk-in, GST/discount labels (3.8s)
  ✓  35 [desktop-1280x800] › tests/b07.spec.ts:184:1 › D5 store settings Invoice Prefix saves and survives reload (4.9s)
  ✓  37 [mobile-390x844] › tests/b07.spec.ts:316:1 › D13 stale customerId fails closed at the api seam (not_found, never Walk-in) (1.8s)
  ✓  38 [desktop-1280x800] › tests/b07.spec.ts:200:1 › D6 invoiceNo uses the saved prefix (RK-STORE-0001) (3.9s)
  ✓  39 [mobile-390x844] › tests/b07.spec.ts:334:1 › D15 history: Walk-in label, local date, no duplicate WhatsApp inside expanded receipt (3.3s)
  ✓  41 [mobile-390x844] › tests/b07.spec.ts:348:1 › D16 account drawer: 5 collapsible sections, Not connected badge, no Disconnect, no Invoice Settings (2.5s)
  ✓  40 [desktop-1280x800] › tests/b07.spec.ts:224:1 › D9+D10 khata BottomSheet format and record-payment inline parser (3.8s)
  ✓  42 [desktop-1280x800] › tests/b07.spec.ts:242:1 › D11 inventory: mobile 2-row cards, desktop table with 3 actions (2.5s)
  ✓  43 [desktop-1280x800] › tests/b08.spec.ts:31:1 › D1 account drawer: collapsed default, single-open, badge + Client ID visibility (3.9s)
  ✓  44 [desktop-1280x800] › tests/b07.spec.ts:258:1 › D12 packaged stepper steps by 1 and trash icon removes the line (2.9s)
  ✓  45 [desktop-1280x800] › tests/b08.spec.ts:70:1 › D2 checkout: Add button precedes Customer selector, live filter, single selected name (3.1s)
  ✓  47 [desktop-1280x800] › tests/b08.spec.ts:98:1 › D3+D4 khata receipt: On Khata badge, Credit-Khata line, customer name (3.3s)
  ✓  46 [desktop-1280x800] › tests/b07.spec.ts:269:1 › D12 loose g item: editable decimal qty, + steps by 100 (250 -> 350) (5.5s)
  ✓  48 [desktop-1280x800] › tests/b08.spec.ts:113:1 › D3+D4 cash receipt counter-witness: Paid badge, no On Khata, Walk-in line (3.1s)
  ✓  49 [desktop-1280x800] › tests/b07.spec.ts:292:1 › D13+D14 checkout combobox search, Advance+Khata fail-closed, Walk-in, GST/discount labels (4.1s)
  ✓  51 [desktop-1280x800] › tests/b07.spec.ts:316:1 › D13 stale customerId fails closed at the api seam (not_found, never Walk-in) (1.8s)
  ✓  50 [desktop-1280x800] › tests/b08.spec.ts:125:1 › D5 theme vs color mode: independent controls, persistence, DOM effect, corrupted fallback (3.5s)
  ✓  53 [desktop-1280x800] › tests/b08.spec.ts:163:1 › D5 corrupted theme slug fails closed to stone; other key preserved (2.1s)
  ✓  52 [desktop-1280x800] › tests/b07.spec.ts:334:1 › D15 history: Walk-in label, local date, no duplicate WhatsApp inside expanded receipt (3.6s)
  -  54 [desktop-1280x800] › tests/b08.spec.ts:173:1 › D6#9 empty cart: Hold Bills heading fully visible at 390x844
  ✓  55 [desktop-1280x800] › tests/b07.spec.ts:348:1 › D16 account drawer: 5 collapsible sections, Not connected badge, no Disconnect, no Invoice Settings (2.8s)
  ✓  56 [desktop-1280x800] › tests/b08.spec.ts:184:1 › D6#10 desktop inventory: nowrap header/price cells, table narrower than viewport, buttons >=44px (3.5s)

  3 skipped
  53 passed (1.5m)
stderr:
npm notice run npx
npm notice run 'playwright' test tests/b08.spec.ts tests/b07.spec.ts
(node:114650) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:114651) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:115330) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:116022) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
```

### task_verify_TN_integration_seam
```text
cmd: just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "hk-color-mode" apps/pos/src/main.tsx && grep -q "mode={colorMode}" apps/pos/src/main.tsx && grep -q "toggleColorMode" apps/pos/src/App.tsx && grep -q "customerName" apps/pos/src/App.tsx && grep -q "On Khata" apps/pos/src/App.tsx && ! grep -q "customerName" apps/pos/src/services/posApi.ts
exit=0
stdout:
vite v8.4.2 building client environment for production...
transforming...
✓ 3087 modules transformed.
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
dist/assets/MenuBottomSheet-CcAIt8Zk.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-CqNmEjOg.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-D_patVvV.js                                     1.25 kB │ gzip:   0.69 kB
dist/assets/MenuBottomSheetActionList-BhEAJCw1.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-BGGXRGPc.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-nZYNNzGb.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-Dk8teaWe.js                                   1,391.69 kB │ gzip: 429.21 kB

✓ built in 805ms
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
        assets/index-CRSyHARN.css, assets/index-Dk8teaWe.js.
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
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.27s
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
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.28s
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
cmd: /usr/bin/python3 /home/m/.agents/scripts/lint-spec.py /home/m/hal-khata/.agent/plan/b-08-spec.md
exit=0
stdout:
/home/m/hal-khata/.agent/plan/b-08-spec.md: PASS (SPEC01-SPEC06)
```
