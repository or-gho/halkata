# Audit Packet: b-11
Generated: deterministic build-audit-packet.py

## VCS Status
VCS: jj

### status --short
```text
Working copy changes:
M .agent/plan/INDEX.md
M .agent/plan/b-10-audit-packet.md
A .agent/plan/b-10-audit.md
M .agent/plan/b-10-spec.md
A .agent/plan/b-11-audit-packet.md
A .agent/plan/b-11-goldfish.md
A .agent/plan/b-11-scout.md
A .agent/plan/b-11-spec.md
A .agent/skill/supplier-credit-verify/SKILL.md
M apps/pos/src/App.tsx
A apps/pos/src/services/b11Pure.ts
M apps/pos/src/services/posApi.ts
A apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql
A apps/pos/src-tauri/src/b11_pure.rs
M apps/pos/src-tauri/src/escpos.rs
M apps/pos/src-tauri/src/lib.rs
D apps/pos/test-results/.last-run.json
M apps/pos/tests/b03.spec.ts
M apps/pos/tests/b031.spec.ts
M apps/pos/tests/b05.spec.ts
M apps/pos/tests/b07.spec.ts
M apps/pos/tests/b09.spec.ts
M apps/pos/tests/b10.spec.ts
A apps/pos/tests/b11.spec.ts
M apps/pos/tests/bridge.spec.ts
M apps/pos/tests/property.spec.ts
Working copy  (@) : punpyulz b90b9bfc (no description set)
Parent commit (@-): rnxsoskx 866b1ccc feat(b-10): key-based licensing gate, neutral anti-steering UI & account/bill layout
```

### diff --stat
```text
.agent/plan/INDEX.md                              |     3 +-
.agent/plan/b-10-audit-packet.md                  |  9970 +++++++++---------
.agent/plan/b-10-audit.md                         |    21 +
.agent/plan/b-10-spec.md                          |     6 +-
.agent/plan/b-11-audit-packet.md                  | 11648 ++++++++++++++++++++++
.agent/plan/b-11-goldfish.md                      |    23 +
.agent/plan/b-11-scout.md                         |    76 +
.agent/plan/b-11-spec.md                          |   287 +
.agent/skill/supplier-credit-verify/SKILL.md      |    31 +
apps/pos/src/App.tsx                              |   617 +-
apps/pos/src/services/b11Pure.ts                  |   198 +
apps/pos/src/services/posApi.ts                   |   360 +-
...tions/0011_b11_supplier_credit_allocations.sql |    35 +
apps/pos/src-tauri/src/b11_pure.rs                |   364 +
apps/pos/src-tauri/src/escpos.rs                  |    66 +-
apps/pos/src-tauri/src/lib.rs                     |  1146 +-
apps/pos/test-results/.last-run.json              |     4 -
apps/pos/tests/b03.spec.ts                        |    19 +
apps/pos/tests/b031.spec.ts                       |    57 +-
apps/pos/tests/b05.spec.ts                        |    15 +-
apps/pos/tests/b07.spec.ts                        |    18 +-
apps/pos/tests/b09.spec.ts                        |    88 +-
apps/pos/tests/b10.spec.ts                        |   275 +-
apps/pos/tests/b11.spec.ts                        |   590 +
apps/pos/tests/bridge.spec.ts                     |     8 +
apps/pos/tests/property.spec.ts                   |    23 +-
26 files changed, 21031 insertions(+), 4917 deletions(-)
```

### recent log
```text
punpyulz 135854002+or-gho@users.noreply.github.com 2026-12-25 07:41:19 b90b9bfc
(no description set)
rnxsoskx 135854002+or-gho@users.noreply.github.com 2026-12-24 19:34:57 866b1ccc
feat(b-10): key-based licensing gate, neutral anti-steering UI & account/bill layout
lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:30:02 46c21e9f
(no description set)
lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
(no description set)
```

### diff
`````````````text
Modified regular file .agent/plan/INDEX.md:
   1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
   2     : | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
        2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | DONE | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; Audit R1 NEEDS FIXES (B1-B5) → muse-ember fix; Audit R2 NEEDS FIXES (B5, B6) → muse-ember fix (ses_d5497b00fffenFv12TMZDNu032 preserved); cross-model Audit R3 PASS (tokenrouter/deepseek, blocking 0, hygiene H1-H5); lint-spec PASS; just check exit 0; cargo 81 passed; in-packet T5 b09+b10 48 passed; DONE set by orchestrator |
        3: | b-11 | UX/Receipts Redesign + Dashboard & Wholesale Credit Bookkeeping: remove Off/Manual round-off, single /account page, 4 SVG icons >=44px, Dashboard/Feedback/Help nav, desktop full-width Insights/Khata, Taxable+CGST+SGST=Total receipt breakup (hidden w/o GSTIN), thermal receipt logo+UPI QR on UPI & Credit-Khata, migration 0011 (credit_days, due_date, append-only supplier_payment_allocations + cross-supplier trigger), FIFO preview + bill-wise adjust, supplier payment voucher + WhatsApp share | READY | .agent/plan/b-11-spec.md | .agent/plan/b-11-goldfish.md | Scout done (76L, nemotron-3.5-lightning); sutra spec §§1-4 drafted (tokenrouter/deepseek); pramana verify skill (.agent/skill/supplier-credit-verify/SKILL.md); Claude web Goldfish R4 PASS (blocking: 0, all 5 numeric proofs PASS); human approved; @mimansa §5 factored (T1-T6+TN, pure core T2_pure_core disjoint); lint-spec PASS |
   3    4: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   4    5: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
   5    6: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
    ...
Modified regular file .agent/plan/b-10-audit-packet.md:
    ...
   7    7: ### status --short
   8    8: ```text
   9    9: Working copy changes:
  10     : M .agent/plan/INDEX.md
  11     : A .agent/plan/b-10-audit-packet.md
  12     : A .agent/plan/b-10-goldfish.md
  13     : A .agent/plan/b-10-scout.md
  14     : A .agent/plan/b-10-spec.md
  15     : A .agent/skill/licensing-verify/SKILL.md
  16     : M apps/pos/src/App.tsx
       10: M .agent/plan/b-10-audit-packet.md
       11: A .agent/plan/b-10-audit.md
       12: M .agent/plan/b-10-spec.md
  17   13: M apps/pos/src/services/posApi.ts
  18     : M apps/pos/src-tauri/Cargo.lock
  19     : M apps/pos/src-tauri/Cargo.toml
  20     : A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
  21     : M apps/pos/src-tauri/src/lib.rs
       14: M apps/pos/test-results/.last-run.json
  22   15: M apps/pos/tests/b03.spec.ts
  23   16: M apps/pos/tests/b031.spec.ts
  24     : M apps/pos/tests/b04.spec.ts
  25   17: M apps/pos/tests/b05.spec.ts
  26   18: M apps/pos/tests/b07.spec.ts
  27     : M apps/pos/tests/b08.spec.ts
  28   19: M apps/pos/tests/b09.spec.ts
  29     : A apps/pos/tests/b10.spec.ts
  30     : M apps/pos/tests/pos.spec.ts
  31     : Working copy  (@) : lpskostm 46c21e9f (no description set)
  32     : Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
       20: M apps/pos/tests/b10.spec.ts
       21: M apps/pos/tests/bridge.spec.ts
       22: M apps/pos/tests/property.spec.ts
       23: Working copy  (@) : punpyulz 6ced9223 (no description set)
       24: Parent commit (@-): rnxsoskx 866b1ccc feat(b-10): key-based licensing gate, neutral anti-steering UI & account/bill layout
  33   25: ```
  34   26: 
  35   27: ### diff --stat
  36   28: ```text
  37     : .agent/plan/INDEX.md                              |     1 +
  38     : .agent/plan/b-10-audit-packet.md                  | 15684 ++++++++++++++++++++++
  39     : .agent/plan/b-10-goldfish.md                      |    16 +
  40     : .agent/plan/b-10-scout.md                         |    72 +
  41     : .agent/plan/b-10-spec.md                          |   281 +
  42     : .agent/skill/licensing-verify/SKILL.md            |    30 +
  43     : apps/pos/src/App.tsx                              |   581 +-
  44     : apps/pos/src/services/posApi.ts                   |   257 +-
  45     : apps/pos/src-tauri/Cargo.lock                     |    89 +-
  46     : apps/pos/src-tauri/Cargo.toml                     |     2 +
  47     : ...rc-tauri/migrations/0010_b10_license_lease.sql |    17 +
  48     : apps/pos/src-tauri/src/lib.rs                     |  1054 +-
  49     : apps/pos/tests/b03.spec.ts                        |    30 +-
  50     : apps/pos/tests/b031.spec.ts                       |    26 +-
  51     : apps/pos/tests/b04.spec.ts                        |    36 +-
  52     : apps/pos/tests/b05.spec.ts                        |    52 +-
  53     : apps/pos/tests/b07.spec.ts                        |    73 +-
  54     : apps/pos/tests/b08.spec.ts                        |    81 +-
  55     : apps/pos/tests/b09.spec.ts                        |    33 +-
  56     : apps/pos/tests/b10.spec.ts                        |   362 +
  57     : apps/pos/tests/pos.spec.ts                        |    25 +-
  58     : 21 files changed, 18445 insertions(+), 357 deletions(-)
       29: .agent/plan/b-10-audit-packet.md     | 9719 +++++++++++++++++++-----------------
       30: .agent/plan/b-10-audit.md            |   21 +
       31: .agent/plan/b-10-spec.md             |    4 +-
       32: apps/pos/src/services/posApi.ts      |   41 +-
       33: apps/pos/test-results/.last-run.json |    6 +-
       34: apps/pos/tests/b03.spec.ts           |   19 +
       35: apps/pos/tests/b031.spec.ts          |    9 +
       36: apps/pos/tests/b05.spec.ts           |    9 +
       37: apps/pos/tests/b07.spec.ts           |    1 +
       38: apps/pos/tests/b09.spec.ts           |    2 +
       39: apps/pos/tests/b10.spec.ts           |  250 +-
       40: apps/pos/tests/bridge.spec.ts        |    8 +
       41: apps/pos/tests/property.spec.ts      |   23 +-
       42: 13 files changed, 5687 insertions(+), 4425 deletions(-)
  59   43: ```
  60   44: 
  61   45: ### recent log
  62   46: ```text
       47: punpyulz 135854002+or-gho@users.noreply.github.com 2026-12-25 04:43:43 6ced9223
       48: (no description set)
       49: rnxsoskx 135854002+or-gho@users.noreply.github.com 2026-12-24 19:34:57 866b1ccc
       50: feat(b-10): key-based licensing gate, neutral anti-steering UI & account/bill layout
  63   51: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:30:02 46c21e9f
  64   52: (no description set)
  65   53: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
  66   54: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
  67   55: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
  68   56: (no description set)
  69     : knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
  70     : feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
  71     : ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
  72     : plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
  73   57: ```
  74   58: 
  75   59: ### diff
  76   60: ````````````text
  77   61: Modified regular file .agent/plan/INDEX.md:
  78     :    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
  79     :         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
  80     :    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
  81     :    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
  82   61:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |b-10-audit-packet.md:
  83   62:     ...
  84     : Added regular file .agent/plan/b-10-audit-packet.md:
  85     :         1: # Audit Packet: b-10
  86     :         2: Generated: deterministic build-audit-packet.py
  87     :         3: 
  88     :         4: ## VCS Status
  89     :         5: VCS: jj
  90     :         6: 
  91     :         7: ### status --short
  92     :         8: ```text
  93     :         9: Working copy changes:
  94     :        10: M .agent/plan/INDEX.md
  95     :        11: A .agent/plan/b-10-audit-packet.md
  96     :        12: A .agent/plan/b-10-goldfish.md
  97     :        13: A .agent/plan/b-10-scout.md
  98     :        14: A .agent/plan/b-10-spec.md
  99     :        15: A .agent/skill/licensing-verify/SKILL.md
 100     :        16: M apps/pos/src/App.tsx
 101     :        17: M apps/pos/src/services/posApi.ts
 102     :        18: M apps/pos/src-tauri/Cargo.lock
 103     :        19: M apps/pos/src-tauri/Cargo.toml
 104     :        20: A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
 105     :        21: M apps/pos/src-tauri/src/lib.rs
 106     :        22: M apps/pos/tests/b03.spec.ts
 107     :        23: M apps/pos/tests/b031.spec.ts
 108     :        24: M apps/pos/tests/b04.spec.ts
 109     :        25: M apps/pos/tests/b05.spec.ts
 110     :        26: M apps/pos/tests/b07.spec.ts
 111     :        27: M apps/pos/tests/b08.spec.ts
 112     :        28: M apps/pos/tests/b09.spec.ts
 113     :        29: A apps/pos/tests/b10.spec.ts
 114     :        30: M apps/pos/tests/pos.spec.ts
 115     :        31: Working copy  (@) : lpskostm 61ae513c (no description set)
 116     :        32: Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 117     :        33: ```
 118     :        34: 
 119     :        35: ### diff --stat
 120     :        36: ```text
 121     :        37: .agent/plan/INDEX.md                              |     1 +
 122     :        38: .agent/plan/b-10-audit-packet.md                  | 15684 ++++++++++++++++++++++
 123     :        39: .agent/plan/b-10-goldfish.md                      |    16 +
 124     :        40: .agent/plan/b-10-scout.md                         |    72 +
 125     :        41: .agent/plan/b-10-spec.md                          |   281 +
 126     :        42: .agent/skill/licensing-verify/SKILL.md            |    30 +
 127     :        43: apps/pos/src/App.tsx                              |   581 +-
 128     :        44: apps/pos/src/services/posApi.ts                   |   257 +-
 129     :        45: apps/pos/src-tauri/Cargo.lock                     |    89 +-
 130     :        46: apps/pos/src-tauri/Cargo.toml                     |     2 +
 131     :        47: ...rc-tauri/migrations/0010_b10_license_lease.sql |    17 +
 132     :        48: apps/pos/src-tauri/src/lib.rs                     |  1054 +-
 133     :        49: apps/pos/tests/b03.spec.ts                        |    30 +-
 134     :        50: apps/pos/tests/b031.spec.ts                       |    26 +-
 135     :        51: apps/pos/tests/b04.spec.ts                        |    36 +-
 136     :        52: apps/pos/tests/b05.spec.ts                        |    52 +-
 137     :        53: apps/pos/tests/b07.spec.ts                        |    73 +-
 138     :        54: apps/pos/tests/b08.spec.ts                        |    81 +-
 139     :        55: apps/pos/tests/b09.spec.ts                        |    33 +-
 140     :        56: apps/pos/tests/b10.spec.ts                        |   362 +
 141     :        57: apps/pos/tests/pos.spec.ts                        |    25 +-
 142     :        58: 21 files changed, 18445 insertions(+), 357 deletions(-)
 143     :        59: ```
 144     :        60: 
 145     :        61: ### recent log
 146     :        62: ```text
 147     :        63: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:27:37 61ae513c
 148     :        64: (no description set)
 149     :        65: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
 150     :        66: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 151     :        67: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
 152     :        68: (no description set)
 153     :        69: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
 154     :        70: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
 155     :        71: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
 156     :        72: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
 157     :        73: ```
 158     :        74: 
 159     :        75: ### diff
 160     :        76: ```````text
 161     :        77: Modified regular file .agent/plan/INDEX.md:
 162     :        78:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
 163     :        79:         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
 164     :        80:    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
 165     :        81:    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
 166     :        82:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
 167     :        83:     ...
 168     :        84: Added regular file .agent/plan/b-10-audit-packet.md:
 169     :        85:         1: # Audit Packet: b-10
 170     :        86:         2: Generated: deterministic build-audit-packet.py
 171     :        87:         3: 
 172     :        88:         4: ## VCS Status
 173     :        89:         5: VCS: jj
 174     :        90:         6: 
 175     :        91:         7: ### status --short
 176     :        92:         8: ```text
 177     :        93:         9: Working copy changes:
 178     :        94:        10: M .agent/plan/INDEX.md
 179     :        95:        11: A .agent/plan/b-10-audit-packet.md
 180     :        96:        12: A .agent/plan/b-10-goldfish.md
 181     :        97:        13: A .agent/plan/b-10-scout.md
 182     :        98:        14: A .agent/plan/b-10-spec.md
 183     :        99:        15: A .agent/skill/licensing-verify/SKILL.md
 184     :       100:        16: M apps/pos/src/App.tsx
 185     :       101:        17: M apps/pos/src/services/posApi.ts
 186     :       102:        18: M apps/pos/src-tauri/Cargo.lock
 187     :       103:        19: M apps/pos/src-tauri/Cargo.toml
 188     :       104:        20: A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
 189     :       105:        21: M apps/pos/src-tauri/src/lib.rs
 190     :       106:        22: M apps/pos/tests/b03.spec.ts
 191     :       107:        23: M apps/pos/tests/b031.spec.ts
 192     :       108:        24: M apps/pos/tests/b04.spec.ts
 193     :       109:        25: M apps/pos/tests/b05.spec.ts
 194     :       110:        26: M apps/pos/tests/b07.spec.ts
 195     :       111:        27: M apps/pos/tests/b08.spec.ts
 196     :       112:        28: M apps/pos/tests/b09.spec.ts
 197     :       113:        29: A apps/pos/tests/b10.spec.ts
 198     :       114:        30: M apps/pos/tests/pos.spec.ts
 199     :       115:        31: Working copy  (@) : lpskostm cd62cb30 (no description set)
 200     :       116:        32: Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 201     :       117:        33: ```
 202     :       118:        34: 
 203     :       119:        35: ### diff --stat
 204     :       120:        36: ```text
 205     :       121:        37: .agent/plan/INDEX.md                              |     1 +
 206     :       122:        38: .agent/plan/b-10-audit-packet.md                  | 15684 ++++++++++++++++++++++
 207     :       123:        39: .agent/plan/b-10-goldfish.md                      |    16 +
 208     :       124:        40: .agent/plan/b-10-scout.md                         |    72 +
 209     :       125:        41: .agent/plan/b-10-spec.md                          |   281 +
 210     :       126:        42: .agent/skill/licensing-verify/SKILL.md            |    30 +
 211     :       127:        43: apps/pos/src/App.tsx                              |   581 +-
 212     :       128:        44: apps/pos/src/services/posApi.ts                   |   257 +-
 213     :       129:        45: apps/pos/src-tauri/Cargo.lock                     |    89 +-
 214     :       130:        46: apps/pos/src-tauri/Cargo.toml                     |     2 +
 215     :       131:        47: ...rc-tauri/migrations/0010_b10_license_lease.sql |    17 +
 216     :       132:        48: apps/pos/src-tauri/src/lib.rs                     |  1054 +-
 217     :       133:        49: apps/pos/tests/b03.spec.ts                        |    30 +-
 218     :       134:        50: apps/pos/tests/b031.spec.ts                       |    26 +-
 219     :       135:        51: apps/pos/tests/b04.spec.ts                        |    36 +-
 220     :       136:        52: apps/pos/tests/b05.spec.ts                        |    52 +-
 221     :       137:        53: apps/pos/tests/b07.spec.ts                        |    73 +-
 222     :       138:        54: apps/pos/tests/b08.spec.ts                        |    81 +-
 223     :       139:        55: apps/pos/tests/b09.spec.ts                        |    33 +-
 224     :       140:        56: apps/pos/tests/b10.spec.ts                        |   362 +
 225     :       141:        57: apps/pos/tests/pos.spec.ts                        |    25 +-
 226     :       142:        58: 21 files changed, 18445 insertions(+), 357 deletions(-)
 227     :       143:        59: ```
 228     :       144:        60: 
 229     :       145:        61: ### recent log
 230     :       146:        62: ```text
 231     :       147:        63: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:25:33 cd62cb30
 232     :       148:        64: (no description set)
 233     :       149:        65: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
 234     :       150:        66: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 235     :       151:        67: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
 236     :       152:        68: (no description set)
 237     :       153:        69: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
 238     :       154:        70: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
 239     :       155:        71: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
 240     :       156:        72: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
 241     :       157:        73: ```
 242     :       158:        74: 
 243     :       159:        75: ### diff
 244     :       160:        76: ``````text
 245     :       161:        77: Modified regular file .agent/plan/INDEX.md:
 246     :       162:        78:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
 247     :       163:        79:         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
 248     :       164:        80:    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
 249     :       165:        81:    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
 250     :       166:        82:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
 251     :       167:        83:     ...
 252     :       168:        84: Added regular file .agent/plan/b-10-audit-packet.md:
 253     :       169:        85:         1: # Audit Packet: b-10
 254     :       170:        86:         2: Generated: deterministic build-audit-packet.py
 255     :       171:        87:         3: 
 256     :       172:        88:         4: ## VCS Status
 257     :       173:        89:         5: VCS: jj
 258     :       174:        90:         6: 
 259     :       175:        91:         7: ### status --short
 260     :       176:        92:         8: ```text
 261     :       177:        93:         9: Working copy changes:
 262     :       178:        94:        10: M .agent/plan/INDEX.md
 263     :       179:        95:        11: A .agent/plan/b-10-audit-packet.md
 264     :       180:        96:        12: A .agent/plan/b-10-goldfish.md
 265     :       181:        97:        13: A .agent/plan/b-10-scout.md
 266     :       182:        98:        14: A .agent/plan/b-10-spec.md
 267     :       183:        99:        15: A .agent/skill/licensing-verify/SKILL.md
 268     :       184:       100:        16: M apps/pos/src/App.tsx
 269     :       185:       101:        17: M apps/pos/src/services/posApi.ts
 270     :       186:       102:        18: M apps/pos/src-tauri/Cargo.lock
 271     :       187:       103:        19: M apps/pos/src-tauri/Cargo.toml
 272     :       188:       104:        20: A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
 273     :       189:       105:        21: M apps/pos/src-tauri/src/lib.rs
 274     :       190:       106:        22: M apps/pos/tests/b03.spec.ts
 275     :       191:       107:        23: M apps/pos/tests/b031.spec.ts
 276     :       192:       108:        24: M apps/pos/tests/b04.spec.ts
 277     :       193:       109:        25: M apps/pos/tests/b05.spec.ts
 278     :       194:       110:        26: M apps/pos/tests/b07.spec.ts
 279     :       195:       111:        27: M apps/pos/tests/b08.spec.ts
 280     :       196:       112:        28: M apps/pos/tests/b09.spec.ts
 281     :       197:       113:        29: A apps/pos/tests/b10.spec.ts
 282     :       198:       114:        30: M apps/pos/tests/pos.spec.ts
 283     :       199:       115:        31: Working copy  (@) : lpskostm 2790c98f (no description set)
 284     :       200:       116:        32: Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 285     :       201:       117:        33: ```
 286     :       202:       118:        34: 
 287     :       203:       119:        35: ### diff --stat
 288     :       204:       120:        36: ```text
 289     :       205:       121:        37: .agent/plan/INDEX.md                              |     1 +
 290     :       206:       122:        38: .agent/plan/b-10-audit-packet.md                  | 15744 ++++++++++++++++++++++
 291     :       207:       123:        39: .agent/plan/b-10-goldfish.md                      |    16 +
 292     :       208:       124:        40: .agent/plan/b-10-scout.md                         |    72 +
 293     :       209:       125:        41: .agent/plan/b-10-spec.md                          |   281 +
 294     :       210:       126:        42: .agent/skill/licensing-verify/SKILL.md            |    30 +
 295     :       211:       127:        43: apps/pos/src/App.tsx                              |   581 +-
 296     :       212:       128:        44: apps/pos/src/services/posApi.ts                   |   257 +-
 297     :       213:       129:        45: apps/pos/src-tauri/Cargo.lock                     |    89 +-
 298     :       214:       130:        46: apps/pos/src-tauri/Cargo.toml                     |     2 +
 299     :       215:       131:        47: ...rc-tauri/migrations/0010_b10_license_lease.sql |    17 +
 300     :       216:       132:        48: apps/pos/src-tauri/src/lib.rs                     |  1054 +-
 301     :       217:       133:        49: apps/pos/tests/b03.spec.ts                        |    30 +-
 302     :       218:       134:        50: apps/pos/tests/b031.spec.ts                       |    26 +-
 303     :       219:       135:        51: apps/pos/tests/b04.spec.ts                        |    36 +-
 304     :       220:       136:        52: apps/pos/tests/b05.spec.ts                        |    52 +-
 305     :       221:       137:        53: apps/pos/tests/b07.spec.ts                        |    73 +-
 306     :       222:       138:        54: apps/pos/tests/b08.spec.ts                        |    81 +-
 307     :       223:       139:        55: apps/pos/tests/b09.spec.ts                        |    33 +-
 308     :       224:       140:        56: apps/pos/tests/b10.spec.ts                        |   362 +
 309     :       225:       141:        57: apps/pos/tests/pos.spec.ts                        |    25 +-
 310     :       226:       142:        58: 21 files changed, 18505 insertions(+), 357 deletions(-)
 311     :       227:       143:        59: ```
 312     :       228:       144:        60: 
 313     :       229:       145:        61: ### recent log
 314     :       230:       146:        62: ```text
 315     :       231:       147:        63: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:23:22 2790c98f
 316     :       232:       148:        64: (no description set)
 317     :       233:       149:        65: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
 318     :       234:       150:        66: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 319     :       235:       151:        67: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
 320     :       236:       152:        68: (no description set)
 321     :       237:       153:        69: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
 322     :       238:       154:        70: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
 323     :       239:       155:        71: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
 324     :       240:       156:        72: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
 325     :       241:       157:        73: ```
 326     :       242:       158:        74: 
 327     :       243:       159:        75: ### diff
 328     :       244:       160:        76: `````text
 329     :       245:       161:        77: Modified regular file .agent/plan/INDEX.md:
 330     :       246:       162:        78:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
 331     :       247:       163:        79:         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
 332     :       248:       164:        80:    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
 333     :       249:       165:        81:    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
 334     :       250:       166:        82:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
 335     :       251:       167:        83:     ...
 336     :       252:       168:        84: Added regular file .agent/plan/b-10-audit-packet.md:
 337     :       253:       169:        85:         1: # Audit Packet: b-10
 338     :       254:       170:        86:         2: Generated: deterministic build-audit-packet.py
 339     :       255:       171:        87:         3: 
 340     :       256:       172:        88:         4: ## VCS Status
 341     :       257:       173:        89:         5: VCS: jj
 342     :       258:       174:        90:         6: 
 343     :       259:       175:        91:         7: ### status --short
 344     :       260:       176:        92:         8: ```text
 345     :       261:       177:        93:         9: Working copy changes:
 346     :       262:       178:        94:        10: M .agent/plan/INDEX.md
 347     :       263:       179:        95:        11: A .agent/plan/b-10-goldfish.md
 348     :       264:       180:        96:        12: A .agent/plan/b-10-scout.md
 349     :       265:       181:        97:        13: A .agent/plan/b-10-spec.md
 350     :       266:       182:        98:        14: A .agent/skill/licensing-verify/SKILL.md
 351     :       267:       183:        99:        15: M apps/pos/src/App.tsx
 352     :       268:       184:       100:        16: M apps/pos/src/services/posApi.ts
 353     :       269:       185:       101:        17: M apps/pos/src-tauri/Cargo.lock
 354     :       270:       186:       102:        18: M apps/pos/src-tauri/Cargo.toml
 355     :       271:       187:       103:        19: A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
 356     :       272:       188:       104:        20: M apps/pos/src-tauri/src/lib.rs
 357     :       273:       189:       105:        21: M apps/pos/tests/b03.spec.ts
 358     :       274:       190:       106:        22: M apps/pos/tests/b031.spec.ts
 359     :       275:       191:       107:        23: M apps/pos/tests/b04.spec.ts
 360     :       276:       192:       108:        24: M apps/pos/tests/b05.spec.ts
 361     :       277:       193:       109:        25: M apps/pos/tests/b07.spec.ts
 362     :       278:       194:       110:        26: M apps/pos/tests/b08.spec.ts
 363     :       279:       195:       111:        27: M apps/pos/tests/b09.spec.ts
 364     :       280:       196:       112:        28: A apps/pos/tests/b10.spec.ts
 365     :       281:       197:       113:        29: M apps/pos/tests/pos.spec.ts
 366     :       282:       198:       114:        30: Working copy  (@) : lpskostm bc5a2f52 (no description set)
 367     :       283:       199:       115:        31: Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 368     :       284:       200:       116:        32: ```
 369     :       285:       201:       117:        33: 
 370     :       286:       202:       118:        34: ### diff --stat
 371     :       287:       203:       119:        35: ```text
 372     :       288:       204:       120:        36: .agent/plan/INDEX.md                               |    1 +
 373     :       289:       205:       121:        37: .agent/plan/b-10-goldfish.md                       |   16 +
 374     :       290:       206:       122:        38: .agent/plan/b-10-scout.md                          |   72 +
 375     :       291:       207:       123:        39: .agent/plan/b-10-spec.md                           |  281 +++++
 376     :       292:       208:       124:        40: .agent/skill/licensing-verify/SKILL.md             |   30 +
 377     :       293:       209:       125:        41: apps/pos/src/App.tsx                               |  581 +++++++-----
 378     :       294:       210:       126:        42: apps/pos/src/services/posApi.ts                    |  257 ++++-
 379     :       295:       211:       127:        43: apps/pos/src-tauri/Cargo.lock                      |   89 +-
 380     :       296:       212:       128:        44: apps/pos/src-tauri/Cargo.toml                      |    2 +
 381     :       297:       213:       129:        45: ...src-tauri/migrations/0010_b10_license_lease.sql |   17 +
 382     :       298:       214:       130:        46: apps/pos/src-tauri/src/lib.rs                      | 1054 +++++++++++++++++++++-
 383     :       299:       215:       131:        47: apps/pos/tests/b03.spec.ts                         |   30 +-
 384     :       300:       216:       132:        48: apps/pos/tests/b031.spec.ts                        |   26 +-
 385     :       301:       217:       133:        49: apps/pos/tests/b04.spec.ts                         |   36 +-
 386     :       302:       218:       134:        50: apps/pos/tests/b05.spec.ts                         |   52 +-
 387     :       303:       219:       135:        51: apps/pos/tests/b07.spec.ts                         |   73 +-
 388     :       304:       220:       136:        52: apps/pos/tests/b08.spec.ts                         |   81 +-
 389     :       305:       221:       137:        53: apps/pos/tests/b09.spec.ts                         |   33 +-
 390     :       306:       222:       138:        54: apps/pos/tests/b10.spec.ts                         |  361 +++++++
 391     :       307:       223:       139:        55: apps/pos/tests/pos.spec.ts                         |   25 +-
 392     :       308:       224:       140:        56: 20 files changed, 2760 insertions(+), 357 deletions(-)
 393     :       309:       225:       141:        57: ```
 394     :       310:       226:       142:        58: 
 395     :       311:       227:       143:        59: ### recent log
 396     :       312:       228:       144:        60: ```text
 397     :       313:       229:       145:        61: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:19:38 bc5a2f52
 398     :       314:       230:       146:        62: (no description set)
 399     :       315:       231:       147:        63: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
 400     :       316:       232:       148:        64: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 401     :       317:       233:       149:        65: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
 402     :       318:       234:       150:        66: (no description set)
 403     :       319:       235:       151:        67: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
 404     :       320:       236:       152:        68: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
 405     :       321:       237:       153:        69: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
 406     :       322:       238:       154:        70: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
 407     :       323:       239:       155:        71: ```
 408     :       324:       240:       156:        72: 
 409     :       325:       241:       157:        73: ### diff
 410     :       326:       242:       158:        74: ````text
 411     :       327:       243:       159:        75: Modified regular file .agent/plan/INDEX.md:
 412     :       328:       244:       160:        76:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
 413     :       329:       245:       161:        77:         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
 414     :       330:       246:       162:        78:    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
 415     :       331:       247:       163:        79:    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
 416     :       332:       248:       164:        80:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
 417     :       333:       249:       165:        81:     ...
 418     :       334:       250:       166:        82: Added regular file .agent/plan/b-10-goldfish.md:
 419     :       335:       251:       167:        83:         1: # Goldfish Audit: b-10
 420     :       336:       252:       168:        84:         2: Verdict: PASS
 421     :       337:       253:       169:        85:         3: Static Linter: NOT CONFIGURED
 422     :       338:       254:       170:        86:         4: Round: 6
 423     :       339:       255:       171:        87:         5: 
 424     :       340:       256:       172:        88:         6: ## Blocking Defects (Must Fix Before Worker)
 425     :       341:       257:       173:        89:         7: - None
 426     :       342:       258:       174:        90:         8: 
 427     :       343:       259:       175:        91:         9: ## Non-Blocking Notes
 428     :       344:       260:       176:        92:        10: - N1 [licensing-verify/SKILL.md]: Run Command uses `cd ../..` after `cd apps/pos/src-tauri`; change to `cd ..` so `playwright test tests/b10.spec.ts` runs in `apps/pos/` before Step 6 dispatch.
 429     :       345:       261:       177:        93:        11: - N2 [§3.2]: Ensure `TauriPosApi` maps Rust `LicenseCheckOutput.error_code` to TS `LicenseCheckResult.errorCode` (or add `#[serde(rename_all = "camelCase")]` on `LicenseCheckOutput`).
 430     :       346:       262:       178:        94:        12: 
 431     :       347:       263:       179:        95:        13: ## Seam & Proof Readiness
 432     :       348:       264:       180:        96:        14: - Locked Interfaces Verified Against Scout: YES
 433     :       349:       265:       181:        97:        15: - Counterexamples & Failure Absences Complete: YES
 434     :       350:       266:       182:        98:        16: - Isolated Write Paths & Seam Reassembly Sound: YES
 435     :       351:       267:       183:        99: Added regular file .agent/plan/b-10-scout.md:
 436     :       352:       268:       184:       100:         1: # B-10 Scout Digest — Simplified Auth & Billing Gate (Stage-0, explore, read-only)
 437     :       353:       269:       185:       101:         2: Repo: /home/m/hal-khata | Prior b-08+b-09 DONE @ commit `71b13039` (2026-12-24)
 438     :       354:       270:       186:       102:         3: 
 439     :       355:       271:       187:       103:         4: ## 1. CURRENT AUTH STUBS — none exist for licensing
 440     :       356:       272:       188:       104:         5: - No license key storage, no Ed25519/crypto crates, no /bill gating, no 402/403 errors anywhere.
 441     :       357:       273:       189:       105:         6: - Google Sign-In exists ONLY for Drive Sync (drive.appdata). No server-side OAuth, no google_sub↔license binding.
 442     :       358:       274:       190:       106:         7: - posApi.ts: StoreSettings has googleEmail/googleRefreshToken/googleClientId (lines 72–74, 132–134). Google Drive IPC: google_drive_connect/complete_code/disconnect/backup_now/list_backups/restore_cmd (lib.rs 5920–5940). PosApi methods googleDriveConnect…Restore (posApi.ts 358–363). MockPosApi googleDriveConnect sets googleEmail='mock.user@gmail.com' (posApi.ts 1633–1638).
 443     :       359:       275:       191:       107:         8: - Cargo.toml deps: sha2 "0.10" only (line 36). NO ed25519/ring/nacl/cryptoxide. Cargo.toml lines 20–41.
 444     :       360:       276:       192:       108:         9: - PosApi interface lines 331–383. PosApiErrorCode union lines 10–16 (no license/entitlement codes). StoreSettings interface lines 60–77 (no license fields).
 445     :       361:       277:       193:       109:        10: 
 446     :       362:       278:       194:       110:        11: ## 2. ACCOUNT DRAWER / ACCOUNT PAGE
 447     :       363:       279:       195:       111:        12: - AccountDrawer: App.tsx 1862–2028. 5 collapsibles via CollapsibleGroup type="single" (line 1911): Google Drive Sync (1913), Offline Backup (1960), Insights (1984), Store Settings (1992), CA Reports (2008). All default-collapsed (openSection null, line 1878).
 448     :       364:       280:       196:       112:        13: - Header badge: "Drive connected" success / "Not connected" warning (lines 1900–1904). Client ID input only when not connected (1923–1925).
 449     :       365:       281:       197:       113:        14: - Store Settings opened via "Open Store Settings" button (line 2003) → StoreSettingsSheet BottomSheet (lines 605–754). Invoice Prefix input line 666, preview line 667.
 450     :       366:       282:       198:       114:        15: - Google Drive Sync + Offline Backup live in AccountDrawer collapsibles. Insights section at 1984 (overlap bug flagged in b-10 scope).
 451     :       367:       283:       199:       115:        16: - Top bar currently has BOTH theme toggle (Stone/Y2K, lines 365–372) AND color-mode toggle (Light/Dark, lines 373–380). b-10 wants single Light↔Dark toggle, Stone/Y2K moved to Account→Settings.
 452     :       368:       284:       200:       116:        17: 
 453     :       369:       285:       201:       117:        18: ## 3. /BILL AND /INVENTORY LAYOUT
 454     :       370:       286:       202:       118:        19: - ROUTES: /bill /history /inventory /customers (lines 106–111). Bottom bar 4 tabs Bill/Stock/Khata/Acc (lines 408–442). Default route /bill (line 130).
 455     :       371:       287:       203:       119:        20: - BillScreen: lines 756–1050. CheckoutSheet: 1053–1244. Cart section: 936–975. Held Bills: 976–1004 with hardcoded "/3" at line 978 ("Held Bills (${heldBills.length}/3)").
 456     :       372:       288:       204:       120:        21: - Product search + barcode composer: lines 904–933 (search input 925–926, scan button 931–932).
 457     :       373:       289:       205:       121:        22: - InventoryScreen: lines 1252–1520+. Desktop table at 1375–1405 with `maxWidth: "calc(var(--spacing-12) * 24)"`, `whiteSpace: "nowrap"` (already has nowrap headers/price cells, size="lg" buttons). contentWidth="26.25rem" Astryx clamp at line 396 (Layout prop).
 458     :       374:       290:       206:       122:        23: - Customer combobox in checkout: lines 1205–1212. "Add new customer" button at line 1204 is AFTER the Selector (b-10 wants it before, inline +Add).
 459     :       375:       291:       207:       123:        24: - max_held_bills constant: MAX_HELD_BILLS=3 in posApi.ts line 234 AND lib.rs line 15. Hardcoded "/3" in App.tsx line 978. No Store Settings field for it yet.
 460     :       376:       292:       208:       124:        25: 
 461     :       377:       293:       209:       125:        26: ## 4. RECEIPT LABELS STATE — b-08/b-09 work confirmed landed
 462     :       378:       294:       210:       126:        27: - Receipt: lines 513–585+. Badge "On Khata" warning / "Paid" success (568–569). Customer name line `customerName ? customerName : "Walk-in"` (572). Payment line `Payment ${paymentLabel(...)}` with credit_khata→"Credit-Khata" (511, 584). CGST/SGST "Incl. CGST"/"Incl. SGST" (579–580, b-09).
 463     :       379:       295:       211:       127:        28: - WhatsApp receipt text buildReceiptText lines 219–233, CGST/SGST at 226–227 (b-09).
 464     :       380:       296:       212:       128:        29: - b08.spec.ts witnesses: D3/D4 khata receipt (98–111), cash Walk-in counter-witness (113–123).
 465     :       381:       297:       213:       129:        30: 
 466     :       382:       298:       214:       130:        31: ## 5. STORE SETTINGS SCHEMA
 467     :       383:       299:       215:       131:        32: - StoreSettings: posApi.ts 60–77. Fields: id, shopName, upiId, phone, address, gstin, updatedAt, invoicePrefix, hardware, roundOffMode, round_off_mode, googleEmail, googleRefreshToken, googleClientId, lastDriveBackupAt, lastDriveBackupSizeBytes. NO license/lease/max_held_bills fields.
 468     :       384:       300:       216:       132:        33: - MAX_HELD_BILLS=3 at posApi.ts 234, lib.rs line 15.
... [truncated 27016 lines]
`````````````

## .agent/plan/INDEX.md
```
   1 | | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
   2 | | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | DONE | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; Audit R1 NEEDS FIXES (B1-B5) → muse-ember fix; Audit R2 NEEDS FIXES (B5, B6) → muse-ember fix (ses_d5497b00fffenFv12TMZDNu032 preserved); cross-model Audit R3 PASS (tokenrouter/deepseek, blocking 0, hygiene H1-H5); lint-spec PASS; just check exit 0; cargo 81 passed; in-packet T5 b09+b10 48 passed; DONE set by orchestrator |
   3 | | b-11 | UX/Receipts Redesign + Dashboard & Wholesale Credit Bookkeeping: remove Off/Manual round-off, single /account page, 4 SVG icons >=44px, Dashboard/Feedback/Help nav, desktop full-width Insights/Khata, Taxable+CGST+SGST=Total receipt breakup (hidden w/o GSTIN), thermal receipt logo+UPI QR on UPI & Credit-Khata, migration 0011 (credit_days, due_date, append-only supplier_payment_allocations + cross-supplier trigger), FIFO preview + bill-wise adjust, supplier payment voucher + WhatsApp share | READY | .agent/plan/b-11-spec.md | .agent/plan/b-11-goldfish.md | Scout done (76L, nemotron-3.5-lightning); sutra spec §§1-4 drafted (tokenrouter/deepseek); pramana verify skill (.agent/skill/supplier-credit-verify/SKILL.md); Claude web Goldfish R4 PASS (blocking: 0, all 5 numeric proofs PASS); human approved; @mimansa §5 factored (T1-T6+TN, pure core T2_pure_core disjoint); lint-spec PASS |
   4 | | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   5 | | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
   6 | | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
   7 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
   8 | |----------|-------|--------|-----------|---------------|---------------|
   9 | | b-01 | Phase 1: Core POS & Inventory UI (MockPosApi + Astryx) | DONE | .agent/plan/b-01-spec.md | .agent/plan/b-01-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (56 Playwright tests) |
  10 | | b-02 | Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi | DONE | .agent/plan/b-02-spec.md | .agent/plan/b-02-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (cargo test 24 passed, Playwright 58 passed) |
  11 | | b-03 | Phase 3: Y2K UI Refinement, Smart SKU/Batches, Dynamic UPI QR & WhatsApp PNG Receipts | DONE | .agent/plan/b-03-spec.md | .agent/plan/b-03-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (82 Playwright + 28 cargo tests) |
  12 | | b-03.1 | Phase 3.1: Real-Device Bugfixes & Mobile Billing UX | DONE | .agent/plan/b-03.1-spec.md | .agent/plan/b-03.1-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (106 Playwright + 30 cargo tests) |
  13 | | b-04 | Phase 4: Unified Counter Hardware (Camera + USB/HID Scanner + ESC/POS Printing) | DONE | .agent/plan/b-04-spec.md | .agent/plan/b-04-goldfish.md | Goldfish PASS → Worker verify PASS (121 Playwright + 39 cargo) → Reviewer PASS, ZERO DRIFT; just verify clean |
  14 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | just verify EXIT 0 — Playwright **123 passed**, cargo **44 passed**; `cargo check --target aarch64-linux-android` **exit:0**; desktop `cargo check` **0 warnings**; `npm run build && npx astryx doctor --built dist` — **pass 25 / warn 0 / fail 0**; `identifier == "com.halkhata.pos"` ✓ |
```

## .agent/plan/b-11-scout.md
```
   1 | # b-11 Stage-0 Scout Digest
   2 | 
   3 | ## 1. Checkout Round-Off
   4 | - App.tsx:1373-1377 — `<SegmentedControl label="Rounding mode" size="lg" value={roundOffMode}>` with items: Customer-Favored, Shop-Favored, **Off / Manual**
   5 | - App.tsx:1376 — `value="off"` is the Off/Manual toggle
   6 | - posApi.ts:829 — `async recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>`
   7 | - lib.rs:5175 — `supplier_payment_record_core` validates amount_paise > 0 and ≤ credit_balance_paise
   8 | - Rule: Round-off is integer paise in [-99, 99] (parseRoundOffPaise regex `^-?\d{1,2}$`)
   9 | 
  10 | ## 2. Duplicate Account Button & Nav Structure
  11 | - **Bottom bar**: BOTTOM_TABS (App.tsx:108) = Bill / Stock / Khata — **no Account icon** on bottom nav
  12 | - **Sidebar**: SvgIcon "account" used at App.tsx:401 (settings sheet close),:639 (history),:2055 (close account)
  13 | - **Nav structure**: ROUTES (App.tsx:117) = Bill/History/Inventory/Customers; ALL_PATHS (App.tsx:122) = ROUTES + "/insights"
  14 | - **Account**: Drawer-only (setAccountDrawerOpen), no dedicated `/account` page
  15 | 
  16 | ## 3. Account View/Drawer vs Dedicated Page
  17 | - Account is a modal drawer (App.tsx:311: `const [settingsOpen, setSettingsOpen] = useState(false)`)
  18 | - Opened from bottom settings button (App.tsx:516: `onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}`)
  19 | - Also from account header (App.tsx:531: `onOpenSettings={() => { setAccountDrawerOpen(false); setSettingsOpen(true); }}`)
  20 | - No standalone `/account` route; Khata = `/customers` route
  21 | 
  22 | ## 4. Missing SVG Icons & SvgIcon Map + Button Sizes
  23 | - **Current SvgIconName types** (App.tsx:64-82): bill|history|stock|khata|scan|account|pause|qr|camera|file|message|check|trash|sun|moon|chevron-down|close (16 icons)
  24 | - **Missing**: Settings, Analytics, Drive Sync, Offline Backup
  25 | - **Button size**: `style={{ width: "1.5rem", height: "1.5rem" }}` in SvgIcon component (App.tsx:89)
  26 | - **ICON_PATHS** (App.tsx:69) maps each SvgIconName to a React <path> element
  27 | 
  28 | ## 5. Unresponsive Nav/Menu Items
  29 | - **Dashboard**: Mapped to "/insights" (App.tsx:120) but only reachable from Account drawer (App.tsx:532: `onOpenInsights={() => { setAccountDrawerOpen(false); navigate("/insights")(); }}`)
  30 | - **Feedback**: Component defined (App.tsx:292) but no nav/route item
  31 | - **Help**: No component or nav item found
  32 | 
  33 | ## 6. Desktop Layout Constraints on Insights/Analytics & Khata
  34 | - InsightsScreen (App.tsx:1711): Uses VStack gap={4}, Heading level={1}, Section, List — same constrained VStack as mobile
  35 | - No full-width/full-screen layout; products grid uses ListItem with description wrapping
  36 | - CustomersScreen similarly uses VStack-constrained layout with no desktop-exclusive expansion
  37 | 
  38 | ## 7. GST Receipt Math/Labels
  39 | - App.tsx: `fmt(paise)` = `₹{paise/100.toFixed(2)}` (App.tsx:133)
  40 | - `fmtSigned(paise)` = `{−}₹{abs(paise)/100.toFixed(2)}` (App.tsx:137)
  41 | - escpos.rs:format_invoice_receipt includes "Incl. CGST {rupees}" and "Incl. SGST {rupees}" (escpos.rs: refunds)
  42 | - shareReceiptText (App.tsx:585) builds text: shopName, items, subtotal CGST/SGST discount round-off total payment
  43 | - gstin displayed in StoreSettingsSheet (App.tsx:680) and escpos.rs:format_invoice_receipt when store.gstin set
  44 | 
  45 | ## 8. Thermal Receipt & UPI QR Rendering
  46 | - App.tsx:627 — `<UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo) />`
  47 | - buildUpiUri (App.tsx:208): `upi://pay?pa={upiId}&pn={shopName}&am={totalPaise/100}&cu=INR&tn={note}`
  48 | - UpiQrImage uses QRCode.toDataURL with margin:1, width:256
  49 | - escpos.rs:format_invoice_receipt renders payment mode (cash/upi/credit_khata), rupees rupee formatting via `rupees(paise)`
  50 | - Logo: shop_name from StoreSettings displayed in receipt header (escpos.rs:b.text(&store.shop_name))
  51 | - Settings fields used: shopName, phone, gstin, hardware (printerType, printerAddress, printerName)
  52 | 
  53 | ## 9. Existing b-06 Supplier/PO/Debit-Note Schema
  54 | - **MAX_MIGRATION_VERSION** = 10 (lib.rs:22)
  55 | - Migration 0006 (0006_b06_suppliers_dues_debit_notes.sql): creates suppliers, supplier_dues_khata, purchase_orders, purchase_order_items, debit_notes, debit_note_items, idempotency_keys
  56 | - **posApi.ts signatures**:
  57 |   - `createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>` (posApi.ts:401)
  58 |   - `createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>` (posApi.ts:403)
  59 |   - `recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>` (posApi.ts:829)
  60 | - **lib.rs signatures**:
  61 |   - `supplier_payment_record_core(state, supplier_id, amount_paise, note)` (lib.rs:5175)
  62 |   - `purchase_order_create_core(state, input: NewPurchaseOrder)` (lib.rs:5262)
  63 |   - `debit_note_create_core(state, input: NewDebitNote)` (lib.rs:5712)
  64 | - Idempotency: checked via idempotency_keys table with (domain, key) uniqueness
  65 | 
  66 | ## 10. Existing WhatsApp Share Flow Reuse for Supplier Payment Receipts
  67 | - shareOnWhatsApp (App.tsx:585): renders PNG via renderReceiptPng, builds text via buildReceiptText, shares via sharekit/wa.me fallback
  68 | - buildReceiptText (App.tsx:235): formats `shopName` + items + `Subtotal {fmt}` + `Incl. CGST {fmt}` + `Incl. SGST {fmt}` + `Discount {fmt}` + `Round-off {fmtSigned}` + `Total {fmt}` + `Payment {paymentLabel}`
  69 | - PNG export via renderReceiptPng uses EscPosBuilder thermal formatting
  70 | - **Reusable for supplier payments**: Same text format can show `Previous Due + Paid Today → Remaining Due` by substituting invoice totals with supplier dues: `Previous Due ₹{outstanding} Paid Today ₹{paid} Remaining Due ₹{remaining}`
  71 | - wa.me fallback: `https://wa.me/?text={encodedReceiptText}`
  72 | 
  73 | ---
  74 | 
  75 | ## Recommendation: Split b-11 into b-11a (UI/Receipts) + b-11b (Dashboard/Bookkeeping)
  76 | **Yes, split cleaner.** b-11a isolates UI round-off, receipt label, and thermal/UPI changes with seams in App.tsx + escpos.rs; verify via `just check` + `npx astryx doctor --built dist`. b-11b touches nav structure, supplier PO/debit-note schema migrations, and dashboard layout — seams in lib.rs + 0006_*.sql + posApi.ts; verify via `cd apps/pos/src-tauri && cargo test --lib khata_supplier_`. Splitting prevents UI/Receipt changes from blocking bookkeeping/schema work and keeps verify-skill domains disjoint.
```

## .agent/plan/b-11-spec.md
````
   1 | ---
   2 | batch_id: "b-11"
   3 | status: "READY"
   4 | scout_digest: ".agent/plan/b-11-scout.md"
   5 | referenced_skills: [".agent/skill/supplier-credit-verify/SKILL.md", ".agent/skill/pos-ui-astryx/SKILL.md", ".agent/skill/khata-supplier-verify/SKILL.md", ".agent/skill/billing-numbering-verify/SKILL.md"]
   6 | verify_triage: "triggered:.agent/skill/supplier-credit-verify/SKILL.md"
   7 | term_bindings:
   8 |   lock: "zero-write shared interface freeze of Section 3 signatures; not a mutex, file lock, or SQLite write transaction"
   9 |   sync: "parity between Rust SQLite state and MockPosApi localStorage state on the same inputs; not distributed replication"
  10 |   atomic: "one SQLite BEGIN IMMEDIATE transaction per mutating operation so partial writes are never visible"
  11 |   cache: "no caching layer is added; SQLite and MockPosApi localStorage remain the read-through system of record"
  12 |   timeout: "no new timers; verification has a 300s wall-clock cap and halts with VERIFIER_TIMEOUT"
  13 |   retry: "caller-initiated resubmission; purchase-order and debit-note idempotency_key replay is supported, no automatic network retry"
  14 |   valid: "passes the Section 4 integer, range, ownership, and distribution guards; not business approval or fiscal correctness"
  15 | assumptions:
  16 |   - "sqlx::migrate! applies migration 0011 and MAX_MIGRATION_VERSION becomes 11 | check/fallback: cargo test --lib b11_supplier_credit_migration; failure is BLOCKED"
  17 |   - "Bundled SQLite supports ALTER TABLE ADD COLUMN CHECK and BEFORE UPDATE/DELETE triggers | check/fallback: append-only trigger cargo test aborts UPDATE/DELETE; unsupported SQLite is BLOCKED"
  18 |   - "No new crate is required; due-date and overdue math are pure Rust/TS helpers | check/fallback: crate-free cargo test --lib b11_supplier_credit_due; new dependency requires BLOCKED review"
  19 |   - "Playwright projects mobile-390x844 and desktop-1280x800 exist | check/fallback: playwright.config.ts projects are checked by the b11 run; missing project fails"
  20 |   - "Optional logo and WhatsApp share are degradable adapters | check/fallback: missing/unreadable logo omits logo only; share failure falls back to wa.me/download, never blocks payment"
  21 | rule_precedence:
  22 |   - "Locked Spec Invariants (b-11-spec.md §§1-4)"
  23 |   - "Compiler / Type Signatures (Rust cargo check + TypeScript tsc --noEmit)"
  24 |   - "Local Domain Skills (supplier-credit-verify > pos-ui-astryx > khata-supplier-verify > billing-numbering-verify)"
  25 |   - "Global AGENTS.md"
  26 | tasks:
  27 |   - id: T1_interface_lock
  28 |     mode: shared
  29 |     priority: primary
  30 |     depends_on: []
  31 |     allowed_paths: []
  32 |     forbidden_paths: []
  33 |     verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  34 |   - id: T2_pure_core
  35 |     mode: isolated
  36 |     priority: primary
  37 |     depends_on: [T1_interface_lock]
  38 |     allowed_paths: ["apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts"]
  39 |     forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/b11.spec.ts"]
  40 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  41 |   - id: T3_impl_rust
  42 |     mode: isolated
  43 |     priority: primary
  44 |     depends_on: [T1_interface_lock, T2_pure_core]
  45 |     allowed_paths: ["apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs"]
  46 |     forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/b11.spec.ts"]
  47 |     verify: "bash -c 'cd apps/pos/src-tauri && cargo test --lib'"
  48 |   - id: T4_impl_posapi_ts
  49 |     mode: isolated
  50 |     priority: primary
  51 |     depends_on: [T1_interface_lock, T2_pure_core]
  52 |     allowed_paths: ["apps/pos/src/services/posApi.ts"]
  53 |     forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/App.tsx", "apps/pos/tests/b11.spec.ts"]
  54 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  55 |   - id: T5_impl_app
  56 |     mode: isolated
  57 |     priority: primary
  58 |     depends_on: [T1_interface_lock, T4_impl_posapi_ts]
  59 |     allowed_paths: ["apps/pos/src/App.tsx"]
  60 |     forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/services/posApi.ts", "apps/pos/tests/b11.spec.ts"]
  61 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  62 |   - id: T6_b11_tests
  63 |     mode: isolated
  64 |     priority: primary
  65 |     depends_on: [T1_interface_lock, T2_pure_core, T3_impl_rust, T4_impl_posapi_ts, T5_impl_app]
  66 |     allowed_paths: ["apps/pos/tests/b11.spec.ts", "apps/pos/tests/b09.spec.ts", "apps/pos/tests/b031.spec.ts", "apps/pos/tests/b05.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/b10.spec.ts"]
  67 |     forbidden_paths: [".agent/plan/b-11-spec.md", "apps/pos/src-tauri/src/b11_pure.rs", "apps/pos/src/services/b11Pure.ts", "apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/src/escpos.rs", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx"]
  68 |     verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b11.spec.ts tests/b09.spec.ts'"
  69 |   - id: TN_integration_seam
  70 |     mode: shared
  71 |     priority: primary
  72 |     depends_on: [T1_interface_lock, T2_pure_core, T3_impl_rust, T4_impl_posapi_ts, T5_impl_app, T6_b11_tests]
  73 |     allowed_paths: []
  74 |     forbidden_paths: []
  75 |     verify: "bash -c 'just check && cd apps/pos && npm run build && npx astryx doctor --built dist && grep -q \"MAX_MIGRATION_VERSION: i64 = 11\" src-tauri/src/lib.rs && grep -q \"supplier_payment_allocations_same_supplier\" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q \"Taxable Value\" src/App.tsx && grep -q \"build_upi_uri\" src-tauri/src/b11_pure.rs && grep -q \"sharePngOnWhatsApp\" src/App.tsx && grep -q \"due_date\" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q \"credit_days\" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql'"
  76 | ---
  77 | 
  78 | ## 1. Context, Scope Fence & Fragility
  79 | 
  80 | **Target Module:** `apps/pos` full stack — `apps/pos/src/App.tsx`, `apps/pos/src/services/posApi.ts`, `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/src/escpos.rs`, new `apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql`, new `apps/pos/tests/b11.spec.ts` plus minimal updates to existing Playwright tests asserting old behavior. Batch b-11 closes: checkout round-off cleanup, single Account entry and dedicated `/account` page, SVG icons and tap-target sizing, working nav items, desktop full-width Insights/Khata, GST-breakup receipts, thermal receipt redesign, `/dashboard` + supplier credit allocations/migration 0011, and supplier payment vouchers with WhatsApp share.
  81 | 
  82 | **Allowed Dependencies:** existing React/Astryx primitives (`pos-ui-astryx`), existing Tauri commands and `PosResult` error mapping, sqlx SQLite `BEGIN IMMEDIATE`, existing `idempotency_keys` and `supplier_dues_khata`, existing QRCode/UpiQrImage helpers, existing `sharekit`/`opener`/`writeFile` WhatsApp flow. No new Cargo or npm dependency.
  83 | 
  84 | **Verified File:Line Anchors (re-checked on disk; scout corrections applied):**
  85 | - `apps/pos/src/App.tsx:64-104` SvgIconName/ICON_PATHS/SvgIcon (`1.5rem` at line 99); `108-122` BOTTOM_TABS/ROUTES/ALL_PATHS; `396-403` top-nav Account button; `456-480` bottom-bar Acc button (actual duplicate pair, not a sidebar); `409-411` Layout `contentWidth`; `720-724` Store Settings Rounding mode includes Off/Manual; `1222-1276,1373-1388` CheckoutSheet round-off state/validation/segmented control/input; `606-644` Receipt UI (QR UPI-only at 627-629); `231-245` buildReceiptText; `208-225` buildUpiUri/UpiQrImage; `565-604` shareOnWhatsApp; `975-1022` b-10 neutral key gate; `1711-1765` InsightsScreen; `1766-1885` CustomersScreen; `2011-2171` AccountDrawer (dashboard/feedback/help flat rows 2073-2075).
  86 | - `apps/pos/src/services/posApi.ts:225-253` supplier/PO/DN types; `396-403` PosApi supplier methods (`recordSupplierPayment` line 399, `createPurchaseOrder` line 400, `createDebitNote` line 402); `829` TauriPosApi recordSupplierPayment; `1864-2012` MockPosApi supplier flows; `863-883` previewInvoiceTotals (MRP-inclusive, unchanged); `75` RoundOffMode; `255-269` MAX_* constants.
  87 | - `apps/pos/src-tauri/src/lib.rs:22` `MAX_MIGRATION_VERSION = 10`; `32-34` supplier bounds; `132-223` Supplier/NewSupplier/SupplierDuesEntry/NewPurchaseOrder/PurchaseOrder/NewDebitNote/DebitNote structs; `483-511` StoreSettings; `2754-2913` checkout math/round-off; `3911-3975` print_receipt_core; `5069-5174` supplier list/add/dues; `5175-5260` supplier_payment_record_core; `5262-5682` purchase_order_create_core; `5684-5711` PO list; `5712-6090` debit_note_create_core (excess check 5933-5939); `6122-6178` commands; `6515-6571` generate_handler; `6668-6687` migration cap test.
  88 | - `apps/pos/src-tauri/src/escpos.rs:134-138` rupees; `140-175` format_invoice_receipt (header 143-152, Incl. CGST/SGST 161-162, payment line 168); `177-190` test receipt.
  89 | - `apps/pos/src-tauri/migrations/0006_b06_suppliers_dues_debit_notes.sql:3-77` suppliers, supplier_dues_khata, purchase_orders, purchase_order_items, debit_notes, debit_note_items, idempotency_keys, indexes.
  90 | - `apps/pos/tests/b09.spec.ts:47-84` asserts old Off/Manual input (must be updated); `86-95` asserts old Incl. CGST/SGST labels; no supplier_payment_record assertion exists in b09.spec.ts. Also update old Off/Manual tests in `b031.spec.ts:175-200`, `b05.spec.ts:224-232`.
  91 | 
  92 | **Forbidden Scope (Hard Fence):**
  93 | - No change to MRP-inclusive selling prices, discount, GST extraction, or stored invoice totals math; receipt GST breakup is display-only.
  94 | - No `paid_amount` (or any mutable per-PO paid balance) column or field anywhere; open balance is derived from append-only `supplier_payment_allocations`.
  95 | - No destructive migration, table drop, server OAuth, Google account/license coupling, prices, payment links, or web-checkout CTAs in the APK.
  96 | - No new bottom-nav tab, no second Account entry point, no `Off / Manual` round-off option or manual round-off input in Checkout.
  97 | - No new Cargo/npm dependency; no task factoring in this DRAFT (`tasks: []`, `b-11` is factored by `/mimansa`).
  98 | 
  99 | **Part–Whole Fragility:**
 100 | - **Migration 0011 + append-only triggers (invalidate):** missing columns/table/triggers breaks supplier bookkeeping and migration-cap invariant; proven by migration + trigger cargo tests.
 101 | - **Allocation conservation (invalidate):** any unallocated or over-allocated payment/debit note corrupts open balances; proven by sum/rollback cargo tests.
 102 | - **Due-date/overdue math (invalidate for KPIs):** off-by-one or locale drift misstates overdue >90d; proven by fixed-date pure helper tests.
 103 | - **Receipt GST/QR/logo (degradable):** logo decode failure omits logo only; missing upiId omits QR; totals stay exact.
 104 | - **UI layout/icons/nav (degradable):** layout regressions are visual-only; proven by Playwright mobile + desktop and Astryx doctor.
 105 | - **WhatsApp share (degradable):** native share failure falls back to wa.me/download; payment voucher remains visible.
 106 | 
 107 | ## 2. Locked Decisions & Proof Contract
 108 | 
 109 | | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
 110 | |----|----------------------|-----------------|----------------------------|-------------|
 111 | | D1 | Remove Off / Manual round-off option and manual input from Checkout and Store Settings selector; keep only Customer-Favored and Shop-Favored; legacy stored `off` coerces to `customer` on UI load; receipt round-off math unchanged | Checkout shows two options only and no Round-off (paise) input; stored `off` opens as Customer-Favored | Off / Manual radio or Round-off (paise) input visible; manual 50 paise submit reachable; `off` remains selectable | Playwright tests/b11.spec.ts D1 plus updated b09.spec.ts:47-84, b031.spec.ts:175-200, b05.spec.ts:224-232; `just check` |
 112 | | D2 | Exactly one Account entry point: remove top-nav Account icon; bottom-bar Acc tab navigates to `/account`; no Account drawer/sidebar duplicate | One Acc tab opens `/account`; top-nav has theme toggle only | Two Account controls render; Acc opens a drawer instead of `/account` | Playwright tests/b11.spec.ts D2 nav assertions |
 113 | | D3 | Dedicated `/account` page (not drawer/sidebar) hosts Store Settings entry, Insights link, CA Reports, Google Drive backup/restore, Offline Backup, and neutral key-only license activation per b-10; zero prices/links/CTAs | `/account` renders full page; Google Drive backup works with no license key; empty key shows neutral copy + Activate license input | `/account` falls back to `/bill`; Drive backup requires license; price/URL shown; account only opens as drawer | Playwright tests/b11.spec.ts D3 plus adapted b10/b07/b05 account tests |
 114 | | D4 | Add four SVG icons (`settings`, `analytics`, `drive-sync`, `offline-backup`) through SvgIcon map; compact icon button sizing while every control keeps >=44px tap target per pos-ui-astryx | All four icon names render non-empty SVG; buttons measure >=44px at 390x844 and 1280x800 | Unknown icon name or blank icon; any control below 44px | `just check`; Playwright b11 icon/tap assertions; `npm run build && npx astryx doctor --built dist` |
 115 | | D5 | Unresponsive nav items handled: Dashboard routes to `/dashboard`; Feedback and Help are clearly marked `Coming soon` placeholders or route to explicit placeholder views (no dead clickable rows) | Dashboard click renders `/dashboard`; Feedback/Help show Coming soon badge or placeholder view | Dashboard click does nothing; Feedback/Help look active with no route or view | Playwright tests/b11.spec.ts D5 nav test |
 116 | | D6 | Desktop 1280x800: Insights/Analytics (`/insights`), Khata (`/customers`), `/dashboard`, `/account`, `/suppliers` use full-width `100%` layout; mobile 390x844 stays constrained/stacked | Desktop content width spans viewport minus padding; mobile remains 26.25rem-style column | Insights or Khata stays locked near 26.25rem at 1280x800 | Playwright b11 desktop-1280x800 and mobile-390x844 bounding-box tests |
 117 | | D7 | Receipt GST breakup: when store GSTIN is non-empty show `Taxable Value`, `CGST`, `SGST` using `taxablePaise = totalPaise - roundOffPaise - cgstPaise - sgstPaise` (matches `previewInvoiceTotals` at `posApi.ts:863-883` where `totalPaise = subtotalPaise - discountPaise + roundOffPaise`, so `Taxable + CGST + SGST = Total` when `roundOffPaise == 0` and `Taxable + CGST + SGST + Round-off = Total` otherwise); if `taxablePaise < 0`, fail-closed by hiding the GST breakup (never render negative taxable value) with clean display fallback; hide all GST breakup lines when GSTIN is null/empty/whitespace; MRP-inclusive selling prices and checkout math unchanged | GSTIN set, total 11800, roundOff 0, cgst 900, sgst 900 gives Taxable 10000 + CGST 900 + SGST 900 = Total 11800; GSTIN empty or `taxablePaise < 0` shows no GST labels | GST lines rendered with empty GSTIN or negative taxable value; sum differs from total; stored prices/totals or previewInvoiceTotals change | cargo test --lib b11_supplier_credit_receipt_gst; Playwright tests/b11.spec.ts D7 (mobile-390x844 + desktop-1280x800) plus updated b09.spec.ts:86-95 |
 118 | | D8 | Thermal receipt redesign in escpos.rs and App.tsx: optional shop logo (store_settings.shop_logo_data_url nullable, skipped if absent/unreadable), shop header (name/phone/address/GSTIN), invoice no/date/payment mode, customer name only on Credit-Khata, new GST breakup, and UPI QR on both UPI and Credit-Khata bills when upiId is set (no QR for cash or empty upiId); escpos emits native QR command for same URI | UPI and Credit-Khata receipt with upiId show QR; cash shows none; Credit-Khata shows customer name; undecodable logo still prints receipt | QR missing on Credit-Khata with upiId; QR shown for cash; customer name on cash; logo failure blocks print; date or mode omitted | cargo test --lib b11_supplier_credit_receipt; Playwright b11 receipt/QR tests; escpos unit tests |
 119 | | D9 | `/dashboard` is thin read-only with exactly 3 KPI cards: Payables Due (sum of derived PO open balances, incl. legacy `due_date IS NULL` POs), Overdue >90d (open balance where `overdue_days(due_date, today_utc) > 90`, fixed UTC `YYYY-MM-DD` cutoff; legacy `due_date IS NULL` POs excluded from all 4 aging buckets and counted only in `due_date_missing_po_count` and `payables_due_paise`), Account/License status chip linking `/account` locked strictly to fixed enum `"Active"` \| `"Key needed"` with zero prices, URLs, or checkout CTAs, and a `Due date missing on N POs` warning chip when N>0. Migration 0011 sets MAX_MIGRATION_VERSION=11 and adds suppliers.credit_days (default 0, 0..365, set once per supplier at add), purchase_orders.credit_days (nullable legacy, editable per PO), purchase_orders.due_date (computed at PO write as UTC date + credit_days, nullable on legacy), append-only supplier_payment_allocations(id, khata_entry_id, po_id, debit_note_id NULL, amount_paise, created_at) with BEFORE UPDATE/DELETE append-only triggers AND BEFORE INSERT cross-supplier integrity trigger, never paid_amount; settlement preview is FIFO default (oldest created_at/id first) with bill-wise Adjust link and explicit confirm; allocations conserve payment amount; excess debit note amount_paise > po_open_balance rejected fail-closed; bounds max_credit_days=365, max_allocations_per_po=200, max_overdue_buckets=4, max_suppliers_listed=500, max_drawer_items=50 | Fresh DB PO 2026-01-15 credit_days 30 gives due_date 2026-02-14; two POs paid FIFO oldest first; preview writes 0 rows; confirm writes entry+allocations+balance atomically; 91-day UTC overdue included, 90-day excluded; NULL-due legacy PO excluded from all 4 buckets and counted only in `due_date_missing_po_count` + `payables_due_paise`; linked debit note over po_open_balance yields insufficient_dues and 0 delta; cross-supplier allocation INSERT aborts | paid_amount column exists; UPDATE/DELETE or cross-supplier INSERT on allocations succeeds; preview writes rows; over-allocation or excess DN commits partial row; dashboard has checkout CTA/price/URL or chip text outside `"Active"` \| `"Key needed"`; new PO due_date NULL; NULL-due PO appears in an aging bucket; 90-day cutoff off-by-one; >365 credit days or >200 allocations accepted | Run Command of .agent/skill/supplier-credit-verify/SKILL.md (cargo test --lib b11_supplier_credit plus Playwright tests/b11.spec.ts D9 on mobile-390x844 + desktop-1280x800) |
 120 | | D10 | Supplier payment generates a payment voucher with Previous Due, Paid Today, Remaining Due (= Previous - Paid Today) and allocated PO bill nos; UI shows voucher and WhatsApp share reuses existing PNG/text/share flow (shared helper extracted from shareOnWhatsApp with sharekit/wa.me/download fallback) | Previous 100000, paid 40000 gives Remaining 60000 and voucher lists allocated PO ids; WhatsApp share creates PNG + voucher text and falls back to wa.me | Remaining != Previous - Paid; bill nos omitted; payment commits without allocations; share path bypasses PNG or fallback | cargo test --lib b11_supplier_credit_voucher; Playwright b11 voucher/share tests |
 121 | 
 122 | **Hard-Stop BLOCKED Rule:** Any task that adds `paid_amount`, performs a destructive migration, changes MRP/GST/totals math, adds server OAuth/prices/CTAs, adds a dependency failing `cargo check`, alters the locked interfaces in Section 3, or mocks an invariant under test is **BLOCKED** — stop and report to sutra; do not improvise.
 123 | 
 124 | ## 3. Locked Interfaces & Data Model
 125 | 
 126 | ### 3.1 Unique Identity, Tenant Scope & Core Invariants
 127 | - Single-shop local SQLite tenant; no tenant column. Allocation identity is `supplier_payment_allocations.id` UUID; `khata_entry_id` references the payment or debit-note `supplier_dues_khata` entry, `po_id` references `purchase_orders.id`, `debit_note_id` is NULL for payment allocation rows and non-NULL for debit-note allocation rows.
 128 | - `suppliers.credit_days` is the supplier default (0..365, default 0) persisted at supplier add; `purchase_orders.credit_days` snapshots the editable per-PO value; `purchase_orders.due_date` is `YYYY-MM-DD` UTC computed at PO write; legacy rows keep NULL.
 129 | - Append-only invariant: no UPDATE/DELETE on `supplier_payment_allocations`; no `paid_amount` column/field. Derived `po_open_balance_paise = po.total_paise - COALESCE(SUM(alloc.amount_paise WHERE alloc.po_id = po.id), 0)` and must be >= 0.
 130 | - Conservation: every payment `amount_paise` equals sum of its allocation rows; supplier `credit_balance_paise` decreases by exactly `amount_paise`; every debit note `total_paise` equals sum of its allocation rows; supplier balance decreases by exactly `total_paise`.
 131 | - Core invariants live in Rust core functions; TS/MockPosApi mirrors the same outputs; UI, Tauri IPC, and storage are swappable adapters.
 132 | 
 133 | ### 3.2 Migration 0011 (`0011_b11_supplier_credit_allocations.sql`)
 134 | ```sql
 135 | PRAGMA foreign_keys = ON;
 136 | ALTER TABLE suppliers ADD COLUMN credit_days INTEGER NOT NULL DEFAULT 0
 137 |   CHECK (credit_days >= 0 AND credit_days <= 365);
 138 | ALTER TABLE purchase_orders ADD COLUMN credit_days INTEGER
 139 |   CHECK (credit_days IS NULL OR (credit_days >= 0 AND credit_days <= 365));
 140 | ALTER TABLE purchase_orders ADD COLUMN due_date TEXT
 141 |   CHECK (due_date IS NULL OR credit_days IS NOT NULL); -- legacy rows intentionally stay NULL (no backfill); due_date is set only on INSERT of post-0011 POs
 142 | ALTER TABLE store_settings ADD COLUMN shop_logo_data_url TEXT;
 143 | CREATE TABLE IF NOT EXISTS supplier_payment_allocations (
 144 |   id TEXT PRIMARY KEY,
 145 |   khata_entry_id TEXT NOT NULL REFERENCES supplier_dues_khata(id),
 146 |   po_id TEXT NOT NULL REFERENCES purchase_orders(id),
 147 |   debit_note_id TEXT REFERENCES debit_notes(id),
 148 |   amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
 149 |   created_at TEXT NOT NULL
 150 | );
 151 | CREATE INDEX IF NOT EXISTS idx_supplier_alloc_khata ON supplier_payment_allocations(khata_entry_id);
 152 | CREATE INDEX IF NOT EXISTS idx_supplier_alloc_po ON supplier_payment_allocations(po_id);
 153 | CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_no_update
 154 | BEFORE UPDATE ON supplier_payment_allocations
 155 | BEGIN SELECT RAISE(ABORT, 'supplier_payment_allocations is append-only'); END;
 156 | CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_no_delete
 157 | BEFORE DELETE ON supplier_payment_allocations
 158 | BEGIN SELECT RAISE(ABORT, 'supplier_payment_allocations is append-only'); END;
 159 | CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_same_supplier
 160 | BEFORE INSERT ON supplier_payment_allocations
 161 | WHEN (
 162 |   (SELECT supplier_id FROM purchase_orders WHERE id = NEW.po_id)
 163 |   != (SELECT supplier_id FROM supplier_dues_khata WHERE id = NEW.khata_entry_id)
 164 | ) OR (
 165 |   NEW.debit_note_id IS NOT NULL
 166 |   AND (SELECT supplier_id FROM debit_notes WHERE id = NEW.debit_note_id)
 167 |   != (SELECT supplier_id FROM supplier_dues_khata WHERE id = NEW.khata_entry_id)
 168 | )
 169 | BEGIN SELECT RAISE(ABORT, 'cross-supplier allocation rejected'); END;
 170 | ```
 171 | `MAX_MIGRATION_VERSION = 11` in `lib.rs`; migration stays idempotent per sqlx versioning and additive for legacy DBs.
 172 | 
 173 | ### 3.3 Rust Interfaces (`lib.rs`, `escpos.rs`)
 174 | ```rust
 175 | pub const MAX_MIGRATION_VERSION: i64 = 11;
 176 | pub const MAX_CREDIT_DAYS: i64 = 365;
 177 | pub const MAX_ALLOCATIONS_PER_PO: i64 = 200;
 178 | pub const MAX_OVERDUE_BUCKETS: usize = 4;
 179 | pub const MAX_SUPPLIERS_LISTED: usize = 500;
 180 | pub const MAX_DRAWER_ITEMS: usize = 50;
 181 | pub const OVERDUE_CUTOFF_DAYS: i64 = 90;
 182 | 
 183 | pub struct Supplier { /* existing fields */ pub credit_days: i64 }
 184 | pub struct NewSupplier { /* existing */ #[serde(default)] pub credit_days: Option<i64> }
 185 | pub struct NewPurchaseOrder { /* existing */ #[serde(default)] pub credit_days: Option<i64> }
 186 | pub struct PurchaseOrder { /* existing */ pub credit_days: Option<i64>, pub due_date: Option<String>, pub open_balance_paise: i64 }
 187 | pub struct SupplierPaymentAllocationInput { pub po_id: String, pub amount_paise: i64 }
 188 | pub struct SupplierSettlementLine { pub po_id: String, pub open_balance_paise: i64, pub allocate_paise: i64, pub due_date: Option<String>, pub created_at: String }
 189 | pub struct SupplierSettlementPreview { pub supplier_id: String, pub previous_due_paise: i64, pub paid_today_paise: i64, pub remaining_due_paise: i64, pub lines: Vec<SupplierSettlementLine>, pub allocated_bill_nos: Vec<String> }
 190 | pub struct SupplierPaymentAllocation { pub id: String, pub khata_entry_id: String, pub po_id: String, pub debit_note_id: Option<String>, pub amount_paise: i64, pub created_at: String }
 191 | pub struct SupplierPaymentVoucher { pub entry: SupplierDuesEntry, pub supplier_name: String, pub previous_due_paise: i64, pub paid_today_paise: i64, pub remaining_due_paise: i64, pub allocated_bill_nos: Vec<String>, pub allocations: Vec<SupplierPaymentAllocation>, pub created_at: String }
 192 | pub struct OverdueBucket { pub label: String, pub min_days: i64, pub max_days: Option<i64>, pub amount_paise: i64 }
 193 | pub struct SupplierCreditSummary { pub supplier_id: String, pub name: String, pub payables_due_paise: i64, pub overdue_over_90_paise: i64, pub due_date_missing_po_count: i64 }
 194 | pub struct SupplierCreditDashboard { pub payables_due_paise: i64, pub overdue_over_90_paise: i64, pub due_date_missing_po_count: i64, pub overdue_buckets: Vec<OverdueBucket>, pub suppliers: Vec<SupplierCreditSummary> }
 195 | 
 196 | pub fn compute_due_date(created_at_iso: &str, credit_days: i64) -> String; // UTC YYYY-MM-DD + credit_days
 197 | pub fn overdue_days(due_date: &str, today_utc_yyyymmdd: &str) -> i64; // UTC today_utc - due_date in days
 198 | pub fn build_upi_uri(upi_id: &str, shop_name: &str, total_paise: i64, note: &str) -> String; // mirrors TS buildUpiUri
 199 | pub async fn supplier_payment_preview_core(state: &DbState, supplier_id: String, amount_paise: i64, allocations: Option<Vec<SupplierPaymentAllocationInput>>) -> PosResult<SupplierSettlementPreview>;
 200 | pub async fn supplier_payment_record_allocated_core(state: &DbState, supplier_id: String, amount_paise: i64, note: Option<String>, allocations: Option<Vec<SupplierPaymentAllocationInput>>) -> PosResult<SupplierPaymentVoucher>;
 201 | pub async fn supplier_payment_record_core(state: &DbState, supplier_id: String, amount_paise: i64, note: Option<String>) -> PosResult<SupplierDuesEntry>; // backward-compat: return type unchanged PosResult<SupplierDuesEntry>; delegates FIFO to write allocation rows (pre-0011 khata entries remain untouched historical rows)
 202 | pub async fn supplier_credit_dashboard_core(state: &DbState, today_utc_yyyymmdd: &str) -> PosResult<SupplierCreditDashboard>; // today_utc is UTC YYYY-MM-DD; legacy due_date IS NULL POs excluded from all 4 aging buckets, counted only in due_date_missing_po_count + payables_due_paise; suppliers ordered ORDER BY name ASC, id ASC
 203 | // Extended behaviors: supplier_add_core persists credit_days; purchase_order_create_core writes credit_days + due_date and includes credit_days in idempotency payload; debit_note_create_core writes allocations and rejects over-open DN; purchase_order_list_core returns open_balance_paise/due_date/credit_days.
 204 | // New commands: supplier_payment_preview, supplier_payment_record_allocated, supplier_credit_dashboard. Existing supplier_payment_record keeps args and returns SupplierDuesEntry.
 205 | // escpos.rs: format_invoice_receipt(builder, invoice, store, products, customer_name: Option<&str>, upi_payment_uri: Option<&str>) -> Vec<u8>; emits optional logo, address, date, mode, credit-khata customer name, GST breakup when GSTIN set, native ESC/POS QR command when uri is Some.
 206 | ```
 207 | 
 208 | ### 3.4 TypeScript Interfaces (`posApi.ts`, `App.tsx`)
 209 | ```ts
 210 | export interface Supplier { /* existing */ creditDays: number }
 211 | export interface NewSupplier { /* existing */ creditDays?: number }
 212 | export interface NewPurchaseOrder { /* existing */ creditDays?: number }
 213 | export interface PurchaseOrder { /* existing */ creditDays: number | null; dueDate: string | null; openBalancePaise: number }
 214 | export interface SupplierPaymentAllocationInput { poId: string; amountPaise: number }
 215 | export interface SupplierSettlementLine { poId: string; openBalancePaise: number; allocatePaise: number; dueDate: string | null; createdAt: string }
 216 | export interface SupplierSettlementPreview { supplierId: string; previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number; lines: SupplierSettlementLine[]; allocatedBillNos: string[] }
 217 | export interface SupplierPaymentAllocation { id: string; khataEntryId: string; poId: string; debitNoteId: string | null; amountPaise: number; createdAt: string }
 218 | export interface SupplierPaymentVoucher { entry: SupplierDuesEntry; supplierName: string; previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number; allocatedBillNos: string[]; allocations: SupplierPaymentAllocation[]; createdAt: string }
 219 | export interface OverdueBucket { label: string; minDays: number; maxDays: number | null; amountPaise: number }
 220 | export interface SupplierCreditSummary { supplierId: string; name: string; payablesDuePaise: number; overdueOver90Paise: number; dueDateMissingPoCount: number }
 221 | export interface SupplierCreditDashboard { payablesDuePaise: number; overdueOver90Paise: number; dueDateMissingPoCount: number; overdueBuckets: OverdueBucket[]; suppliers: SupplierCreditSummary[] }
 222 | export const MAX_CREDIT_DAYS = 365;
 223 | export const MAX_ALLOCATIONS_PER_PO = 200;
 224 | export const MAX_OVERDUE_BUCKETS = 4;
 225 | export const MAX_SUPPLIERS_LISTED = 500;
 226 | export const MAX_DRAWER_ITEMS = 50;
 227 | // PosApi additions:
 228 | previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>>;
 229 | recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>>;
 230 | getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>>;
 231 | // Existing recordSupplierPayment(supplierId, amountPaise, note?) keeps signature, performs FIFO allocation, returns SupplierDuesEntry.
 232 | // MockPosApi state adds supplierPaymentAllocations?: SupplierPaymentAllocation[] with normalizeState default [] and Rust-parity FIFO/due-date/dashboard logic.
 233 | // App.tsx helpers: SupplierReceipt/voucher card uses buildSupplierPaymentText(voucher, shopName) and renderSupplierPaymentPng(voucher, shopName); shareSupplierPaymentOnWhatsApp reuses one extracted sharePngOnWhatsApp helper shared with invoice shareOnWhatsApp.
 234 | // Routes: BOTTOM_TABS stays Bill/Stock/Khata/Acc; ALL_PATHS includes /dashboard, /account, /insights, /suppliers; /account replaces AccountDrawer; store_settings.shopLogoDataUrl nullable mirrored in StoreSettings.
 235 | ```
 236 | 
 237 | ### 3.5 Three Failure Absences
 238 | - **Uninitialized:** missing supplier, PO, debit note, or khata entry -> typed `not_found`, zero row delta. Missing migration 0011 or version mismatch fails DB init/migration-cap test closed.
 239 | - **Expired / Deleted:** UPDATE/DELETE allocation rows are rejected by triggers with `supplier_payment_allocations is append-only`; cross-supplier INSERT on `supplier_payment_allocations` is rejected by `supplier_payment_allocations_same_supplier` trigger with `cross-supplier allocation rejected` (mapped strictly to `invalid_amount`); legacy `due_date IS NULL` and `credit_days IS NULL` are accepted only for pre-existing POs, **excluded from all 4 aging buckets**, and counted **only** in `due_date_missing_po_count` (warning chip) and `payables_due_paise`; legacy `round_off_mode='off'` coerces to `customer` in UI load.
 240 | - **Forbidden combinations:** duplicate `poId` in allocations, allocation sum != payment amount, >50 preview lines/POs, >200 allocation rows per PO, credit_days outside 0..365 -> `invalid_amount`; allocation > po_open_balance, payment > total open payables, linked debit note total > po_open_balance, unlinked debit note > total open payables -> `insufficient_dues`; any `paid_amount` column, GST lines without GSTIN, QR on cash, or duplicate Account entries are forbidden.
 241 | 
 242 | ## 4. Boundary Contracts & Limits
 243 | 
 244 | **Internal Seam Invariants (must hold in real SQLite, never mocked):**
 245 | - All supplier mutations use one `BEGIN IMMEDIATE` transaction; payment inserts supplier_dues_khata entry, allocation rows, supplier balance update, and commit together; any failure rolls back to zero delta across `suppliers`, `supplier_dues_khata`, `purchase_orders`, `purchase_order_items`, `debit_notes`, `debit_note_items`, `supplier_payment_allocations`, `product_batches`, `stock_ledger`, `idempotency_keys`.
 246 | - `supplier_payment_preview_core` is read-only (zero writes). FIFO order is deterministic: eligible POs for supplier with open balance > 0 ordered `created_at ASC, id ASC`; explicit bill-wise lines preserve input order and must cover exact amount.
 247 | - `purchase_order_create_core` validates `credit_days` (input override else supplier default) in 0..365, computes `due_date = compute_due_date(created_at, credit_days)` in UTC, stores both; idempotency payload hash includes resolved `credit_days` and replay returns same PO/due_date/open balance.
 248 | - `debit_note_create_core`: linked PO must belong to supplier and `dn.total_paise <= po_open_balance`; unlinked DN allocates FIFO across supplier POs with each row <= that PO's open balance; allocation sum equals `dn.total_paise`; violation rolls back all stock/dues/stock-ledger/debit-note rows with `insufficient_dues`.
 249 | - Dashboard is read-only: Payables Due = sum derived open balances (incl. legacy `due_date IS NULL` POs); Overdue >90d = sum open balances where `overdue_days(due_date, today_utc) > 90` (`today_utc` is UTC `YYYY-MM-DD`); legacy `due_date IS NULL` POs are **excluded from all 4 aging buckets** and counted **only** in `due_date_missing_po_count` (warning chip) and `payables_due_paise`; overdue buckets fixed max 4 (`0-30`, `31-60`, `61-90`, `>90`); supplier summaries ordered deterministically `ORDER BY name ASC, id ASC` and capped at 500. `/dashboard` renders Account/License status chip strictly as fixed enum `"Active"` | `"Key needed"` with zero checkout CTAs, zero prices, and zero URLs.
 250 | - Receipt display invariants: `taxablePaise = totalPaise - roundOffPaise - cgstPaise - sgstPaise` (matching `previewInvoiceTotals` at `posApi.ts:863-883`); if `taxablePaise < 0`, fail-closed by hiding the GST breakup (never render negative taxable value) with clean display fallback; GST lines only when `gstin.trim()` non-empty; `buildUpiUri` note = invoiceNo; QR only when `upiId.trim()` non-empty and mode is `upi` or `credit_khata`; App receipt and escpos show identical mode/date/breakup/QR eligibility; logo decode failure omits logo only.
 251 | - UI contract: exactly one Account entry (bottom-bar Acc -> `/account` full page); Dashboard row -> `/dashboard`; Feedback/Help marked `Coming soon` or placeholder; SvgIcon supports `settings`, `analytics`, `drive-sync`, `offline-backup`; all interactive controls >=44px tap targets; desktop 1280x800 full width for `/insights`, `/customers`, `/dashboard`, `/account`, `/suppliers`; mobile remains constrained.
 252 | 
 253 | **Untrusted Input Bounds & Exact Typed Errors (PosApiErrorCode, snake_case):**
 254 | | Input / Case | Bound / Rule | Typed Error / Message |
 255 | |---|---|---|
 256 | | `credit_days` supplier or PO | integer 0..365 inclusive; negative, >365, non-integer, or non-safe number rejected | `invalid_amount`: `credit_days must be between 0 and 365` |
 257 | | payment/debit amount | integer paise > 0; safe integer; overflow checked | `invalid_amount`: existing positivity/overflow message |
 258 | | explicit allocations | `1..=50` lines; `sum(amount_paise) == amount_paise`; unique `po_id` | `invalid_amount`: `Allocations must sum to amount_paise` / `Duplicate purchase order in allocations` / `Too many allocation lines` |
 259 | | FIFO preview/payment | spans at most 50 POs (`max_drawer_items`); each PO belongs to supplier; each allocation > 0 and <= open balance | `invalid_amount` for >50 POs; `not_found` for wrong supplier/PO; `insufficient_dues`: `Allocation exceeds purchase order open balance` |
 260 | | overpayment | amount > total open payables or supplier credit balance | `insufficient_dues`: `Payment exceeds outstanding supplier dues` |
 261 | | per-PO allocations | count per PO <= 200 (`max_allocations_per_po`); 201st rejected before insert | `invalid_amount`: `Too many allocations for purchase order` |
 262 | | linked debit note | `dn.total_paise <= po_open_balance` fail-closed; over -> zero rows written | `insufficient_dues`: `Debit note exceeds purchase order open balance` |
 263 | | unlinked debit note | FIFO across open POs; total > total open payables | `insufficient_dues`: `Debit note exceeds supplier outstanding dues` |
 264 | | append-only / cross-supplier allocations | any UPDATE/DELETE or mismatched `supplier_id` between `purchase_orders`/`debit_notes` and `supplier_dues_khata` | SQLite abort `supplier_payment_allocations is append-only` / `cross-supplier allocation rejected` (mapped strictly to `invalid_amount` at API boundary; missing `supplier_id`/`po_id`/`debit_note_id`/`khata_entry_id` rows are verified pre-insert and return `not_found` before the FK or trigger ever runs) |
 265 | | supplier list | ordered `ORDER BY name ASC, id ASC`, LIMIT 500 (`max_suppliers_listed`); request cap >500 clamped/rejected | list truncates at 500; invalid limit -> `invalid_amount` |
 266 | | overdue buckets | at most 4 (`max_overdue_buckets`), fixed 90+ strict `days_overdue > 90`; 90 exactly not overdue | clamped to 4 buckets; no fifth bucket |
 267 | | receipt/logo/QR | GSTIN whitespace/empty -> hide GST lines; logo absent/unreadable -> omit logo; upiId empty -> no QR; cash -> no QR | never fails receipt; hides/omits optional element |
 268 | | Account/nav/UI | no Off/Manual; no manual round-off input; one Account entry; `/dashboard` zero prices/CTAs; tap target >=44px | Playwright assertion failure, not a runtime API error |
 269 | 
 270 | **Verification Triage:** Triggers #1 (conserved state: supplier balances, allocation sums, append-only ledger), #3 (hostile input bounds: 0, max_*, max_*+1, duplicate lines, overflow/excess debit note), and #4 (irreversible migration 0011 + append-only triggers) fire. Local verify skill: `.agent/skill/supplier-credit-verify/SKILL.md` (cited in `referenced_skills`, `verify_triage: triggered`). No task is DONE; `tasks: []` remains for `/mimansa`.
 271 | 
 272 | ## 5. Factored Execution Tasks
 273 | 
 274 | - **`T1_interface_lock`** (`mode: shared`, `depends_on: []`, `allowed_paths: []`) — Zero-write baseline interface/oracle lock and Astryx doctor baseline.
 275 |   - Verify: `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'`
 276 | - **`T2_pure_core`** (`mode: isolated`, `depends_on: [T1_interface_lock]`, `allowed_paths: [apps/pos/src-tauri/src/b11_pure.rs, apps/pos/src/services/b11Pure.ts]`) — Pure functional core (no DB/IO/clock; zero external crates). Implements `compute_due_date`, `overdue_days`, `build_upi_uri`, `plan_fifo_allocations`, `bucket_overdue_pos`, `compute_gst_breakup` + parity TS exports and constants (`MAX_CREDIT_DAYS=365`, `MAX_ALLOCATIONS_PER_PO=200`, `MAX_OVERDUE_BUCKETS=4`, `MAX_SUPPLIERS_LISTED=500`, `MAX_DRAWER_ITEMS=50`, `OVERDUE_CUTOFF_DAYS=90`). Write unit tests first.
 277 |   - Verify: `bash -c 'cd apps/pos && npx tsc --noEmit'`
 278 | - **`T3_impl_rust`** (`mode: isolated`, `depends_on: [T1_interface_lock, T2_pure_core]`, `allowed_paths: [apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql, apps/pos/src-tauri/src/lib.rs, apps/pos/src-tauri/src/escpos.rs]`) — Wire `mod b11_pure;`, migration `0011` (`MAX_MIGRATION_VERSION = 11`, append-only + cross-supplier `BEFORE INSERT` triggers, `suppliers.credit_days`, `purchase_orders.credit_days`, `purchase_orders.due_date`, `store_settings.shop_logo_data_url`), supplier core commands (backward-compat `supplier_payment_record_core` returning `PosResult<SupplierDuesEntry>` with FIFO allocations), `escpos.rs` thermal receipt redesign + native QR on UPI & Credit-Khata. Failing tests first. Follow `.agent/skill/supplier-credit-verify/SKILL.md`.
 279 |   - Verify: `bash -c 'cd apps/pos/src-tauri && cargo test --lib'`
 280 | - **`T4_impl_posapi_ts`** (`mode: isolated`, `depends_on: [T1_interface_lock, T2_pure_core]`, `allowed_paths: [apps/pos/src/services/posApi.ts]`) — Import `b11Pure.ts`, add `SupplierPaymentAllocationInput`/`SupplierSettlementPreview`/`SupplierPaymentVoucher`/`SupplierCreditDashboard` types and `previewSupplierSettlement`, `recordSupplierPaymentAllocated`, `getSupplierCreditDashboard` on `TauriPosApi` + `MockPosApi` (`supplierPaymentAllocations` default `[]` in `normalizeState`, deterministic `name ASC, id ASC`). Failing tests first.
 281 |   - Verify: `bash -c 'cd apps/pos && npx tsc --noEmit'`
 282 | - **`T5_impl_app`** (`mode: isolated`, `depends_on: [T1_interface_lock, T4_impl_posapi_ts]`, `allowed_paths: [apps/pos/src/App.tsx]`) — Remove Off/Manual round-off (Checkout + Store Settings, coerce legacy `off`→`customer`); remove duplicate top-nav Account button; dedicated `/account` page; 4 SVG icons (`settings`, `analytics`, `drive-sync`, `offline-backup`) w/ ≥44px tap targets; `/dashboard` (3 KPI cards, fixed `"Active" | "Key needed"` chip, zero CTAs/prices, `"Due date missing on N POs"` warning chip); Feedback/Help `Coming soon` placeholders; desktop `1280x800` full-width Insights/Khata/Dashboard/Account/Suppliers; receipt GST breakup (`Taxable Value + CGST + SGST`, hidden w/o GSTIN or `<0`) + UPI QR on UPI & Credit-Khata + logo; supplier payment voucher + shared `sharePngOnWhatsApp`. Follow `.agent/skill/pos-ui-astryx/SKILL.md`.
 283 |   - Verify: `bash -c 'cd apps/pos && npx tsc --noEmit'`
 284 | - **`T6_b11_tests`** (`mode: isolated`, `depends_on: [T1_interface_lock, T2_pure_core, T3_impl_rust, T4_impl_posapi_ts, T5_impl_app]`, `allowed_paths: [apps/pos/tests/b11.spec.ts, apps/pos/tests/b09.spec.ts, apps/pos/tests/b031.spec.ts, apps/pos/tests/b05.spec.ts, apps/pos/tests/b07.spec.ts, apps/pos/tests/b10.spec.ts]`) — Add `tests/b11.spec.ts` covering D1–D10 on `mobile-390x844` and `desktop-1280x800`; adapt `b09.spec.ts`, `b031.spec.ts`, `b05.spec.ts` (and `b07`/`b10` only if `/account` route needs it) with zero weakened assertions.
 285 |   - Verify: `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b11.spec.ts tests/b09.spec.ts'`
 286 | - **`TN_integration_seam`** (`mode: shared`, `depends_on: [T1_interface_lock, T2_pure_core, T3_impl_rust, T4_impl_posapi_ts, T5_impl_app, T6_b11_tests]`, `allowed_paths: []`) — Zero-write integration seam check: `just check`, build + `astryx doctor`, and deterministic greps for migration `0011`, `MAX_MIGRATION_VERSION = 11`, cross-supplier trigger, `Taxable Value`, `due_date`, `credit_days`, `build_upi_uri`, `sharePngOnWhatsApp`.
 287 |   - Verify: `bash -c 'just check && cd apps/pos && npm run build && npx astryx doctor --built dist && grep -q "MAX_MIGRATION_VERSION: i64 = 11" src-tauri/src/lib.rs && grep -q "supplier_payment_allocations_same_supplier" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q "Taxable Value" src/App.tsx && grep -q "build_upi_uri" src-tauri/src/b11_pure.rs && grep -q "sharePngOnWhatsApp" src/App.tsx && grep -q "due_date" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q "credit_days" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql'`
````

## .agent/plan/b-11-goldfish.md
```
   1 | # Goldfish Review: b-11 (Round 4 — Claude web Haiku 5.5 Medium)
   2 | Chat: https://claude.ai/chat/5062105e-e7db-3a2e-b6fb-52aeee208d87
   3 | Verdict: PASS
   4 | Round: 4
   5 | 
   6 | ## Round 3 Verification
   7 | - **R3-1 (missing `debit_note_id` pre-insert check):** RESOLVED — §4 routes missing `supplier_id`, `po_id`, `debit_note_id`, and `khata_entry_id` to `not_found` via pre-insert verification before FK or trigger runs; trigger aborts map strictly to `invalid_amount`.
   8 | - **R3-2 (`due_date` vs `credit_days`):** RESOLVED — `CHECK (due_date IS NULL OR credit_days IS NOT NULL)` keeps legacy rows NULL with no backfill; only post-0011 INSERTs set `due_date`.
   9 | 
  10 | ## Prior Rounds Summary
  11 | - **R1** (`c616fb97-ff22-3a0b-a97e-29890f50e746`): REVISE (6 blocking: cross-supplier trigger, legacy `due_date IS NULL` aging, UTC timezone, `taxablePaise` guard, `supplier_payment_record_core` compat, `/dashboard` chip enum) — all patched by `cally` and verified RESOLVED in R3.
  12 | - **R2** (`f1348699-7e58-3a8c-afb0-648809989c08`): REVISE (`MAX_ALLOCATIONS_PER_PO=200` error + cross-supplier mapping ambiguity) — resolved and verified in R3.
  13 | - **R3** (`78c1335e-b4e9-3a97-b211-af3e1ab64ae4`): REVISE (all 8 R1/R2 items RESOLVED, all 5 numeric proofs PASS; only R3-1 & R3-2 remained) — both resolved and verified PASS in R4.
  14 | 
  15 | ## New Blocking Defects
  16 | - None
  17 | 
  18 | ## Numeric Proof Check (from R3)
  19 | - `total=11800, roundOff=0, cgst=900, sgst=900 -> taxable=10000` (PASS)
  20 | - `total=11850, roundOff=50, cgst=900, sgst=900 -> taxable=10000` (PASS)
  21 | - `2026-01-15 + 30d = 2026-02-14` (PASS)
  22 | - `90 excluded / 91 included` (`overdue_days > 90`, UTC) (PASS)
  23 | - `100000 - 40000 = 60000` (PASS)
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

## .agent/plan/b-10-audit-packet.md
```
[SKIPPED: 871007 bytes exceeds 200000 limit]
```

## .agent/plan/b-10-audit.md
```
   1 | # Audit Receipt: b-10
   2 | Verdict: PASS
   3 | Round: 3
   4 | 
   5 | ## Blocking Findings (Must Fix)
   6 | - None
   7 | 
   8 | ## Hygiene Findings (Logged Follow-Up)
   9 | - H1 [Check #3/design]: `apps/pos/tests/b10.spec.ts:37-40` mock "tampered" key is structurally malformed (mock parser is structural); cryptographic Ed25519 tamper proof rests on cargo `b10_ed25519_roundtrip_and_compiled_key_verifies_fixture` and `b10_verify_tampered_and_bound_errors_write_zero_rows` (T2 exit=0).
  10 | - H2 [design]: `apps/pos/src/App.tsx:986-1016` expired/rollback gate offers only "Retry license check", no re-activation key-entry path.
  11 | - H3 [Check #4]: Spec §3.4 groups deleted key under LICENSE_EXPIRED while §4.3 maps no row to deleted-key ENTITLEMENT_REQUIRED; clarify mapping later (credit_khata gate covered by B2 test).
  12 | - H4 [design]: Optional `licenseRefresh` has no raw Rust/TN runtime exercise; `MockPosApi.licenseRefresh` delegates to `licenseVerify` (`posApi.ts:2110-2112`).
  13 | - H5 [Check #1]: `apps/pos/test-results/.last-run.json:1-6` is a stale `failed` artifact despite T5 raw exit=0; clean untracked test-results before close.
  14 | 
  15 | ## Verification Evidence Summary
  16 | - Spec vs. Impl Drift: ZERO (B5 resolved: T5 runs `tests/b09.spec.ts` + `tests/b10.spec.ts` raw exit=0, 48 passed; B6 resolved: `parseIsoUtcMs` `posApi.ts:1152-1159` accepts optional `.sssZ`, `toIsoSecUtc` `:1161-1163` normalizes `last_seen` writes at `:2041-2043,:2073-2077,:2099-2102`; B6 test `b10.spec.ts:554-610` passes exit=0. Round 1 B1-B4 intact: B1 `b10.spec.ts:376-400` exit=0, B2 `:453-509` exit=0, B3 `:402-451` exit=0, B4 `:511-552` exit=0).
  17 | - Round 2 B5/B6: RESOLVED (T5 exit=0 48 passed: b09 D1 round-off :49, b09 D2 receipt :88, b10 D9 :346; B6 :554 pass in both projects). `b09.spec.ts:50` `test.setTimeout(60_000)` adds only timeout; all D1 assertions (50/-50/100/0.5/abc) intact.
  18 | - Locked Decisions Enforced: 9/9 (D1-D9 raw exit=0 in T5/T2/TN).
  19 | - Test-Hygiene Linter: PASS (manual; no configured linter; no shadowed dups, empty passes, or sleeps; no weakened assertions).
  20 | - Property Tests: N/A (no new property tests; existing fast-check; no property runner configured per AGENTS.md).
  21 | - Integration Harnesses: T2 `cargo test --lib` exit=0 (81 passed, incl. b10 Ed25519/epoch/migration/checkout-gate); T5 `VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b10.spec.ts` exit=0 (48 passed); T1/T3/T4/TN exit=0 (build/doctor 25/0/0, `just check` exit=0, TN greps exit=0). `lib.rs` skipped by 200KB cap — verified via T2 cargo output + TN greps (`LICENSE_PUBLIC_KEY`, `license_check_core`, `license_verify_core`).
```

## .agent/plan/b-10-spec.md
````
   1 | ---
   2 | batch_id: "b-10"
   3 | status: "DONE"
   4 | rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
   5 | scout_digest: ".agent/plan/b-10-scout.md"
   6 | architect_verify: none
   7 | referenced_skills: [".agent/skill/pos-ui-astryx/SKILL.md", ".agent/skill/customer-settings-verify/SKILL.md", ".agent/skill/licensing-verify/SKILL.md"]
   8 | verify_triage: "triggered:.agent/skill/licensing-verify/SKILL.md"
   9 | term_bindings:
  10 |   lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
  11 |   sync: "parity between Rust/Tauri SQLite license state and MockPosApi localStorage mock on the same inputs; not distributed consensus"
  12 |   atomic: "one SQLite transaction for license key write/lease update; partial writes never visible"
  13 |   cache: "no caching layer is introduced; MockPosApi localStorage state is the mock system of record, read through normalizeState on load"
  14 |   timeout: "no timers or retries are introduced; every call resolves or returns a typed Result<_, PosApiError>"
  15 |   retry: "the UI never auto-retries a failed license check/refresh; the user may resubmit, producing a new attempt"
  16 |   valid: "an input passes the §4.2 parser guard (key base64-decodes, signature verifies against compiled-in public key); never 'correct' in a business sense"
  17 | assumptions:
  18 |   - "Ed25519 signature verification available via 'ed25519-dalek = 2' crate added to Cargo.toml | check/fallback: cargo check builds the new crate; if crate unavailable, b-10 BLOCKED back to sutra"
  19 |   - "SQLite migrations apply in order; migration 0010 adds license_keys + leases tables | check/fallback: cargo test migrations_apply_with_pragmas_and_version_cap (cap=10) + legacy guard tests"
  20 |   - "MockPosApi localStorage mirrors Rust license state for Playwright | check/fallback: persistence test fails closed if localStorage unavailable"
  21 |   - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects verified at targeted b-10 run startup"
  22 |   - "System clock is UTC-epoch based; monotonic guard compares now against last_seen | check/fallback: fixed-epoch boundary tests in Rust and TS"
  23 | tasks:
  24 |   - id: T1_interface_lock
  25 |     mode: shared
  26 |     priority: primary
  27 |     depends_on: []
  28 |     allowed_paths: []
  29 |     forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**"]
  30 |     verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  31 |   - id: T2_impl_rust
  32 |     mode: isolated
  33 |     priority: primary
  34 |     depends_on: [T1_interface_lock]
  35 |     allowed_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/Cargo.toml", "apps/pos/src-tauri/Cargo.lock", "apps/pos/src-tauri/tauri.conf.json", "apps/pos/src-tauri/migrations/0010_b10_license_lease.sql"]
  36 |     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
  37 |     verify: "bash -c 'cd apps/pos/src-tauri && cargo test --lib'"
  38 |   - id: T3_impl_posapi_ts
  39 |     mode: isolated
  40 |     priority: primary
  41 |     depends_on: [T1_interface_lock]
  42 |     allowed_paths: ["apps/pos/src/services/posApi.ts"]
  43 |     forbidden_paths: ["apps/pos/src-tauri/**", "apps/pos/src/App.tsx", "apps/pos/tests/**"]
  44 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  45 |   - id: T4_impl_app
  46 |     mode: isolated
  47 |     priority: primary
  48 |     depends_on: [T1_interface_lock, T3_impl_posapi_ts]
  49 |     allowed_paths: ["apps/pos/src/App.tsx"]
  50 |     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
  51 |     verify: "bash -c 'cd apps/pos && npx tsc --noEmit'"
  52 |   - id: T5_b10_tests
  53 |     mode: isolated
  54 |     priority: primary
  55 |     depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app]
  56 |     allowed_paths: ["apps/pos/tests/b10.spec.ts", "apps/pos/tests/b08.spec.ts", "apps/pos/tests/b09.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/b05.spec.ts", "apps/pos/tests/pos.spec.ts", "apps/pos/tests/property.spec.ts", "apps/pos/tests/b03.spec.ts", "apps/pos/tests/b031.spec.ts", "apps/pos/tests/b04.spec.ts"]
  57 |     forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**"]
  58 |     verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b10.spec.ts'"
  59 |   - id: TN_integration_seam
  60 |     mode: shared
  61 |     priority: primary
  62 |     depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b10_tests]
  63 |     allowed_paths: []
  64 |     forbidden_paths: ["apps/pos/src/**", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
  65 |     verify: "just check && cd apps/pos && npm run build && npx astryx doctor --built dist && cd ../.. && grep -q \"license_keys\" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q \"leases\" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q \"LICENSE_PUBLIC_KEY\" apps/pos/src-tauri/src/lib.rs && grep -q \"license_check_core\" apps/pos/src-tauri/src/lib.rs && grep -q \"license_verify_core\" apps/pos/src-tauri/src/lib.rs && grep -q \"ed25519-dalek\" apps/pos/src-tauri/Cargo.toml && grep -q \"licenseCheck\" apps/pos/src/services/posApi.ts && grep -q \"licenseVerify\" apps/pos/src/services/posApi.ts && grep -q \"licenseLease\" apps/pos/src/services/posApi.ts && grep -q \"licenseRefresh\" apps/pos/src/services/posApi.ts && grep -q \"Round-off (paise)\" apps/pos/src/App.tsx && grep -q \"Incl. CGST\" apps/pos/src/App.tsx && grep -q \"MAX_HELD_BILLS\" apps/pos/src/App.tsx"
  66 | ---
  67 | 
  68 | ## 1. Context, Scope Fence & Fragility
  69 | 
  70 | **Target Module:** `apps/pos` full stack — Rust/Tauri backend (`src-tauri/src/lib.rs`, `migrations/0010_b10_license_lease.sql`), TS API adapters (`src/services/posApi.ts`: `TauriPosApi` + `MockPosApi`), App UI (`src/App.tsx`). Closes batch b-10: Google Account = backup only (decoupled from licensing), key-only billing gate on `/bill`, Ed25519-signed license key/lease local verification, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Unblocked vs Gated matrix, UI/layout changes.
  71 | 
  72 | **Allowed Dependencies:**
  73 | - Rust: `sqlx` SQLite, `ed25519-dalek = "2"` + `base64 = "0.22"` crates added to Cargo.toml (pinned), existing checkout transaction, `PosResult` typed errors, `generate_handler!` IPC pattern
  74 | - TS: existing `MockPosApi.save()`/`normalizeState`, `TauriPosApi` invoke wiring, `toStoreSettings` mappers, existing StoreSettingsSheet + BillScreen + CheckoutSheet + Receipt UI
  75 | - UI: Astryx primitives/tokens only (`pos-ui-astryx` skill)
  76 | 
  77 | **Forbidden Scope (Hard Fence):**
  78 | - ❌ NO server-side OAuth, NO `google_sub` ↔ license binding, NO `/v1/license/refresh` sync per-bill check (Cloudflare Worker is optional, async-only)
  79 | - ❌ NO prices, payment links, or web-checkout CTAs inside the APK (anti-steering: neutral copy only)
  80 | - ❌ NO change to GST math/totals/round-off from b-09; receipt keeps GST-inclusive `Incl. CGST`/`Incl. SGST` + adds `Due`/`On Khata` + `Credit-Khata` for credit_khata
  81 | - ❌ NO change to Google Drive Sync behavior (stays backup-only, works without license)
  82 | - ❌ Schema additions limited to: `license_keys` table + `leases` table (migration 0010); no other table/column changes
  83 | - ❌ NO b-11+ work; b-10 is the licensing/auth boundary batch
  84 | 
  85 | **Part–Whole Fragility:**
  86 | - **Migration 0010 + license schema (invalidate):** if license tables/migrations missing, DB open/checkout fails — highest priority; proven by migration-cap + guard cargo tests.
  87 | - **Ed25519 verification (invalidate):** wrong public key / crate mismatch breaks all license verification — proven by signature round-trip cargo test.
  88 | - **License gate (degradable):** if gate misbehaves only `/bill` new-bill creation degrades; History/Stock/Khata/Drive/Offline Backup remain sound.
  89 | - **Clock-rollback guard (invalidate for temporal):** wrong monotonic comparison allows replay/rollback abuse — proven by fixed-epoch boundary tests.
  90 | - **UI layout (degradable):** layout regressions don't break billing logic; visual-only.
  91 | 
  92 | **Allowed File Edits:**
  93 | - `apps/pos/src-tauri/migrations/0010_b10_license_lease.sql` — new migration (license_keys, leases tables)
  94 | - `apps/pos/src-tauri/Cargo.toml` + `apps/pos/src-tauri/Cargo.lock` — add `ed25519-dalek = "2"` and `base64 = "0.22"` crates (exact, pinned; lockfile auto-updated by cargo)
  95 | - `apps/pos/src-tauri/src/lib.rs` — `ed25519-dalek` verify, license key verify/lease/refresh commands, lease store/retrieve/update, clock-rollback guard, checkout gate integration, cargo tests
  96 | - `apps/pos/src-tauri/tauri.conf.json` — capabilities for Cloudflare refresh server HTTP (optional, async-only, never sync per-bill)
  97 | - `apps/pos/src/services/posApi.ts` — `licenseCheck`/`licenseLease`/`licenseRefresh` PosApi methods, `402`/`403` codes (`LICENSE_EXPIRED`, `ENTITLEMENT_REQUIRED`, `CLOCK_ROLLBACK`), MockPosApi license state + normalizeState, settings max_held_bills UI field
  98 | - `apps/pos/src/App.tsx` — single top-bar Light↔Dark toggle (Stone/Y2K moved to Account→Settings), 4-tab bottom bar Bill/Stock/Khata/Acc, bill history drawer from Bill header, Account page flat rows + default-closed Account accordion (Drive Sync + Offline Backup), Insights overlap fix, Held Bills strip keeps hardcoded `MAX_HELD_BILLS=3`; Settings UI shows display-only 1–10 selector, pinned Search products + barcode composer, checkout `+ Add new customer` before Selector, inventory `26.25rem` clamp override >768px, `/bill` render-time gate + key-entry UI, neutral anti-steering copy
  99 | - `apps/pos/tests/b10.spec.ts` (new; created by T5, forbidden to T2–T4) + minimal updates to existing tests asserting old behavior
 100 | 
 101 | ---
 102 | 
 103 | ## 2. Locked Decisions & Proof Contract
 104 | 
 105 | | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
 106 | |----|----------------------|-----------------|----------------------------|-------------|
 107 | | D1 | Google Account = backup only: existing Google Sign-In stays for drive.appdata; zero server-side OAuth; no `google_sub` ↔ license binding; Drive Sync works without any license key | Google Drive backup/restore works with no license key installed | Any license check before Drive backup; any server OAuth flow; google_sub stored/checked | Playwright b-10: backup with no license; `just check` (no OAuth code) |
 108 | | D2 | Key-only billing gate on `/bill`: creating a new bill requires a valid Ed25519-signed license key/lease; missing/expired/rolled-back → neutral key-entry or expired notice in BillScreen render-time (not route redirect) | BillScreen shows "Enter your license key" when no key; valid key → bill creation works; expired key → neutral notice | Bill creation allowed without key; gate crashes app; route redirect instead of inline notice | Playwright b-10: gate on /bill render; cargo license-verify test |
 109 | | D3 | Ed25519-signed license key/lease verified locally in Rust (compiled-in public key); 14-day offline lease; signed JSON lease `{issued_at, expires_at, plan}` decoded after signature verify | Valid signed lease → bill creation allowed; tampered lease → `invalid_amount` signature verify fails; 14-day expired → `LICENSE_EXPIRED` | Unsigned/modified lease accepted; key verified against wrong public key | cargo signature round-trip test; Playwright tampered-key rejection |
 110 | | D4 | Monotonic/clock-rollback guard (`CLOCK_ROLLBACK`): lease stores `last_seen`; rejects if system clock moves backward from last_seen; 14-day expiry compared against now | Clock set back after lease start → `CLOCK_ROLLBACK` error, bill blocked; normal forward time → works | Clock rollback accepted; lease expiry ignored | cargo fixed-epoch boundary test (25-26/26-27 style epochs) |
 111 | | D5 | Typed errors `402`/`403`: `LICENSE_EXPIRED`, `ENTITLEMENT_REQUIRED`, `CLOCK_ROLLBACK` as PosApiErrorCode codes (TS union + Rust snake_case serde); messages exact per §4.3; UI surfaces inline, never toast | Expired key → `402 LICENSE_EXPIRED` + neutral copy; missing key → `403 ENTITLEMENT_REQUIRED`; rollback → `CLOCK_ROLLBACK` | Wrong code mapping; generic error; toast instead of inline | cargo error-code tests; Playwright inline-error assertions |
 112 | | D6 | Neutral anti-steering UI: copy *"Your key has expired; visit the account manager for more info."* (neutral, no steering); ZERO prices/payment links/web-checkout CTAs inside APK; optional `Ultra` badge reserved for future AI (`Coming soon`); no `Free` badge | Expired notice shows neutral copy only; no `wa.me`/checkout URL rendered | Any price/URL/CTA in license notice; `Free` badge shown | Playwright text assertions; grep for `http`/`wa.me` in license UI |
 113 | | D7 | Free/Unblocked vs Gated matrix: History/Stock/Khata/SQLite reads/migrations/Drive Sync/Offline Backup always open (no license); only new-bill creation on `/bill` gated | Khata/Stock/History accessible with no license; Drive backup works without key; new bill blocked without key | Stock/Khata blocked without license; Drive Sync requires license | Playwright matrix tests; cargo gate tests |
 114 | | D8 | max_held_bills: keep hardcoded `MAX_HELD_BILLS=3` (no DB column change); settings UI shows configurable range 1–10 (frontend-only default 3) but the held-bills strip always uses hardcoded 3 — UI setting is display/preference only | Settings UI shows range 1–10 default 3; held-bills strip shows max 3 regardless of UI selection | Held-bills strip uses UI setting value; new DB column added; strip ignores MAX_HELD_BILLS | `just check`; Playwright settings UI; held-bills count ≤3 always |
 115 | | D9 | Receipt labels: `Due`/`On Khata` badge + `Credit-Khata` payment label for `credit_khata` (b-08 work preserved); GST-inclusive `Incl. CGST`/`Incl. SGST` math unchanged from b-09 | credit_khata receipt → `On Khata` badge + `Credit-Khata` line + `Incl. CGST`/`Incl. SGST` | `Paid` green badge for khata; bare `CGST`/`SGST`; totals change | Playwright receipt test; b-09 receipt test still passes |
 116 | 
 117 | **Hard-Stop BLOCKED Rule:**
 118 | Any task that adds server-side OAuth, `google_sub`↔license binding, sync per-bill license check, prices/payment links/CTAs in APK, GST/totals/round-off math change, schema beyond `license_keys`+`leases`, or new Cargo crate that fails `cargo check` is **BLOCKED** — stop and report to sutra; do not improvise.
 119 | 
 120 | ---
 121 | 
 122 | ## 3. Locked Interfaces & Data Model
 123 | 
 124 | ### 3.1 Unique Identity & Tenant Scope
 125 | - **License identity:** `license_keys.id` PK, Ed25519-signed JSON lease `{issued_at, expires_at, plan}` stored as text; single shop (no tenant); `leases.id` PK references license key by value.
 126 | - **Settings identity:** singleton `store_settings.id = '1'`; no license fields added to StoreSettings (license state separate table).
 127 | - **Key source:** compiled-in Ed25519 public key constant in Rust lib.rs (D3).
 128 | 
 129 | ### 3.2 Core Invariants (Immutable)
 130 | ```ts
 131 | // posApi.ts (signatures frozen by T1):
 132 | export type LicenseStatus = 'valid' | 'expired' | 'missing' | 'clock_rollback';
 133 | export interface LicenseKey { key: string; issued_at: string; expires_at: string; plan: string; signature: string }
 134 | export interface Lease { license_key: string; last_seen: string; expires_at: string }
 135 | export interface LeaseInput { license_key: string } // last_seen derived from injected now; expires_at from verified JSON lease
 136 | export interface LicenseCheckResult { status: LicenseStatus; errorCode?: 'LICENSE_EXPIRED' | 'ENTITLEMENT_REQUIRED' | 'CLOCK_ROLLBACK'; message: string }
 137 | export const LICENSE_EXPIRED = 'LICENSE_EXPIRED';
 138 | export const ENTITLEMENT_REQUIRED = 'ENTITLEMENT_REQUIRED';
 139 | export const CLOCK_ROLLBACK = 'CLOCK_ROLLBACK';
 140 | export const LICENSE_GRACE_DAYS = 14;
 141 | // PosApiErrorCode gains: 'license_expired', 'entitlement_required', 'clock_rollback'
 142 | // MockPosApi gains: licenseKey?: string; lease?: Lease; licenseState in normalizeState
 143 | // PosApi methods: licenseCheck(): Promise<LicenseCheckResult> (0-arg, reads stored license_keys+leases, ENTITLEMENT_REQUIRED when empty); licenseVerify(key: string) -> Promise<LicenseCheckResult> (Ed25519 verify + upsert license_keys+initial leases); licenseLease(input: LeaseInput) -> Promise<Lease>; licenseRefresh(key: string) -> Promise<LicenseCheckResult>
 144 | // Wire error codes are UPPER_SNAKE ('LICENSE_EXPIRED' etc.); internal Rust serde + TS PosApiErrorCode union use snake_case
 145 | // HTTP mapping: ENTITLEMENT_REQUIRED=403, LICENSE_EXPIRED=402, CLOCK_ROLLBACK=403
 146 | ```
 147 | ```
 148 | ```rust
 149 | // lib.rs (signatures frozen by T1):
 150 | pub struct LicenseKeyInput { pub key: String } // snake_case wire; raw key text, NOT base64
 151 | pub struct Lease { pub id: String; pub license_key: String; pub last_seen: String; pub expires_at: String } // ISO-8601 UTC TEXT, matches SQL
 152 | pub struct LeaseInput { pub license_key: String } // last_seen derived from injected now, expires_at from verified JSON lease
 153 | pub struct LicenseCheckOutput { pub status: String; pub error_code: Option<String>; pub message: String } // error_code: UPPER_SNAKE wire code ('LICENSE_EXPIRED' etc.)
 154 | pub const LICENSE_GRACE_DAYS: i64 = 14;
 155 | // Compiled-in Ed25519 public key: LICENSE_PUBLIC_KEY: [u8; 32] (raw ed25519 public key bytes)
 156 | // License key wire encoding: `<b64url_json>.<b64url_sig>` — base64url(JSON lease) dot base64url(64-byte Ed25519 signature over raw JSON bytes)
 157 | // Test seam: `verify_with_key(pub_key: &[u8; 32], msg: &[u8], sig: &[u8; 64]) -> bool` injectable for cargo test round-trip signing
 158 | // `now: i64` injected into *_core for D4 fixed-epoch tests (t0+14d, t0+14d+1s, last_seen-1s)
 159 | // CLOCK_ROLLBACK rule: both license_check_core and license_lease_core fail closed when now < stored last_seen; advance last_seen on forward progress
 160 | async fn license_check_core(state: &DbState, now: i64) -> PosResult<LicenseCheckOutput>
 161 | async fn license_verify_core(state: &DbState, input: LicenseKeyInput, now: i64) -> PosResult<LicenseCheckOutput> // atomically upserts license_keys + initial leases row
 162 | async fn license_lease_core(state: &DbState, input: LeaseInput, now: i64) -> PosResult<Lease>
 163 | async fn license_refresh_core(state: &DbState, input: LicenseKeyInput, now: i64) -> PosResult<LicenseCheckOutput>
 164 | // Tauri commands: license_check, license_verify, license_lease, license_refresh (snake_case, 1:1 with PosApi.invoke)
 165 | // PosApiErrorCode gains: LicenseExpired, EntitlementRequired, ClockRollback (serde snake_case -> license_expired, entitlement_required, clock_rollback)
 166 | ```
 167 | ```sql
 168 | -- migrations/0010_b10_license_lease.sql (exact schema additions)
 169 | CREATE TABLE IF NOT EXISTS license_keys (
 170 |   id TEXT PRIMARY KEY,
 171 |   key_text TEXT NOT NULL UNIQUE,
 172 |   issued_at TEXT NOT NULL,
 173 |   expires_at TEXT NOT NULL,
 174 |   plan TEXT NOT NULL,
 175 |   signature TEXT NOT NULL,
 176 |   created_at TEXT NOT NULL
 177 | );
 178 | CREATE TABLE IF NOT EXISTS leases (
 179 |   id TEXT PRIMARY KEY,
 180 |   license_key TEXT NOT NULL REFERENCES license_keys(key_text),
 181 |   last_seen TEXT NOT NULL,
 182 |   expires_at TEXT NOT NULL,
 183 |   updated_at TEXT NOT NULL
 184 | );
 185 | CREATE INDEX IF NOT EXISTS idx_leases_license_key ON leases(license_key);
 186 | ```
 187 | 
 188 | ### 3.3 Swappable Adapters (the only seams that may differ)
 189 | | Adapter | Interface | Implementation Location |
 190 | |---------|-----------|------------------------|
 191 | | `LicenseCheck` | `licenseCheck() -> LicenseCheckResult` (0-arg, reads stored license_keys+leases, ENTITLEMENT_REQUIRED when empty) | Rust `license_check_core`+IPC `license_check` (Tauri) / `MockPosApi.licenseCheck` (mock) |
 192 | | `LicenseVerify` | `licenseVerify(key: string) -> LicenseCheckResult` (Ed25519 verify + upsert license_keys+initial leases) | Rust `license_verify_core`+IPC `license_verify` (Tauri) / `MockPosApi.licenseVerify` (mock) |
 193 | | `LicenseLease` | `licenseLease(input: LeaseInput) -> Lease` (now-driven monotonic last_seen) | Rust `license_lease_core`+IPC `license_lease` (Tauri) / `MockPosApi.licenseLease` (mock) |
 194 | | `LicenseRefresh` | `licenseRefresh(key: string) -> LicenseCheckResult` (optional Cloudflare HTTP from Rust) | Rust `license_refresh_core`+IPC `license_refresh` (Tauri) / `MockPosApi.licenseRefresh` (mock) |
 195 | | `BillingGate` | render-time check on `/bill` new-bill creation via 0-arg `api.licenseCheck()` | BillScreen calls `api.licenseCheck()`; shows key-entry/neutral notice inline |
 196 | 
 197 | ### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
 198 | | Failure Mode | Where | Typed Error / Fail-Closed Behavior |
 199 | |--------------|-------|-----------------------------------|
 200 | | **Uninitialized** | No `license_keys` row (fresh DB) | `license_check` returns `ENTITLEMENT_REQUIRED` "No license key installed; visit the account manager for more info."; BillScreen shows key-entry UI; no crash |
 201 | | **Expired/Deleted** | `now >= expires_at`; or license key deleted | `LICENSE_EXPIRED` "Your key has expired; visit the account manager for more info."; BillScreen shows neutral expired notice; bill creation blocked |
 202 | | **Forbidden Combinations** | (a) `now < stored_last_seen` → `CLOCK_ROLLBACK`; (b) `credit_khata` without license → same gate as any new bill; (c) valid key + future expires → works | (a) `CLOCK_ROLLBACK` "Clock moved backward; license check blocked." error, bill blocked; (b) blocked by gate (D7); (c) works normally |
 203 | | **(d) Tampered/invalid signature** | `licenseVerify(key)` with bad signature | `invalid_amount` "Invalid license key signature."; 0 rows written; key-entry UI shown |
 204 | 
 205 | ---
 206 | 
 207 | ## 4. Boundary Contracts & Limits
 208 | 
 209 | ### 4.1 Internal Seam Invariants (unchanged unless listed)
 210 | | Boundary | Precondition | Postcondition | Max Bound | Typed Error |
 211 | |----------|--------------|---------------|-----------|-------------|
 212 | | `license_verify` | Key string non-empty; base64-decodes; signature verifies against compiled-in public key | Returns `valid` + parsed lease `{issued_at, expires_at, plan}` or exact typed error | key ≤ 1024 chars | `invalid_amount` (bad signature), `LICENSE_EXPIRED` |
 213 | | `license_lease` | license_key exists; last_seen >= stored last_seen (monotonic) | Updates `last_seen`/`expires_at`; returns lease | lease expires_at within 14 days of issued_at | `CLOCK_ROLLBACK`, `ENTITLEMENT_REQUIRED` |
 214 | | `checkout` (gate seam) | Valid cart; license check passes | Bill created; invoice numbering per b-09; khata charge if credit_khata | existing MAX_* bounds | `ENTITLEMENT_REQUIRED`, `LICENSE_EXPIRED`, `CLOCK_ROLLBACK` |
 215 | | `store_settings_update` (max_held_bills UI only) | max_held_bills UI range 1–10; no DB write | Frontend-only setting; persisted localStorage | 1–10 | none (UI validation) |
 216 | | `license_refresh` | optional; key valid | calls Cloudflare Worker HTTP (Rust side); returns refreshed check | never called per-bill | network errors → cached lease still valid |
 217 | 
 218 | ### 4.2 Untrusted Input Bounds
 219 | | Input | Parser / Guard | Max Bound | Error Path |
 220 | |-------|----------------|-----------|------------|
 221 | | License key string | base64-decode; Ed25519 signature verify against compiled-in public key | 1024 chars | `invalid_amount` "Invalid license key signature" |
 222 | | Lease `issued_at`/`expires_at` | ISO-8601 UTC; `expires_at` > `issued_at`; `expires_at` - `issued_at` ≤ 14 days | 14 days | `invalid_amount` "Invalid lease dates" |
 223 | | `last_seen` | >= stored `last_seen` (monotonic) | now | `CLOCK_ROLLBACK` "Clock moved backward; license check blocked" |
 224 | | max_held_bills UI | integer 1..=10 | 10 | UI validation error (frontend-only) |
 225 | 
 226 | ### 4.3 Exact Typed Errors (additive only)
 227 | Wire/display codes are UPPER_SNAKE (`LICENSE_EXPIRED`, `ENTITLEMENT_REQUIRED`, `CLOCK_ROLLBACK`); internal Rust serde + TS union use snake_case (`license_expired`, `entitlement_required`, `clock_rollback`) per existing convention.
 228 | 
 229 | ```ts
 230 | export type PosApiErrorCode =
 231 |   | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
 232 |   | 'not_found' | 'empty_cart' | 'customer_required'
 233 |   | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers'
 234 |   | 'not_implemented' | 'printer_not_configured'
 235 |   | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict'
 236 |   | 'license_expired' | 'entitlement_required' | 'clock_rollback';   // NEW in b-10
 237 | ```
 238 | 
 239 | | Code | HTTP | Message (neutral anti-steering copy) | When |
 240 | |------|------|--------------------------------------|------|
 241 | | `ENTITLEMENT_REQUIRED` (`entitlement_required`) | 403 | "No license key installed; visit the account manager for more info." | No `license_keys` row; `license_check` called |
 242 | | `LICENSE_EXPIRED` (`license_expired`) | 402 | "Your key has expired; visit the account manager for more info." | `now >= expires_at` |
 243 | | `CLOCK_ROLLBACK` (`clock_rollback`) | 403 | "Clock moved backward; license check blocked." | `last_seen` < stored `last_seen` |
 244 | | `invalid_amount` | 400 | "Invalid license key signature." | Bad base64 / signature fails verify |
 245 | | `invalid_amount` | 400 | "Invalid lease dates." | `expires_at` ≤ `issued_at` or >14 days |
 246 | 
 247 | Rust mirror: `PosApiErrorCode::LicenseExpired` (`license_expired`), `::EntitlementRequired` (`entitlement_required`), `::ClockRollback` (`clock_rollback`). No other code changes.
 248 | 
 249 | ### 4.4 Environment Assumptions (Each with Check/Fallback)
 250 | | Assumption | Check / Fallback |
 251 | |------------|------------------|
 252 | | Ed25519 crate builds + signature round-trip | `cargo check` fails if crate missing; round-trip cargo test signs/verifies known payload |
 253 | | Migration 0010 applies fresh + v9 | `cargo test migrations_apply_with_pragmas_and_version_cap` (cap=10) |
 254 | | Fixed epochs for clock boundary | Rust+TS tests: `t0` → valid; `t0+14d` → `LICENSE_EXPIRED`; `t0+14d+1s` → `LICENSE_EXPIRED`; `last_seen-1s` → `CLOCK_ROLLBACK`; normal forward time → works |
 255 | | Mock localStorage available | existing try/catch; persistence test fails closed |
 256 | | No new npm dependencies | `npm` package.json unchanged; `npm run build` gate |
 257 | | Playwright 390x844 + 1280x800 | verified at targeted run startup |
 258 | | Astryx doctor | `npm run build && npx astryx doctor --built dist` fails delivery closed |
 259 | 
 260 | ---
 261 | 
 262 | **Handoff:** §§1–4 drafted from b-10 scout digest + 7 locked user decisions. `@pramana` triage `triggered` (.agent/skill/licensing-verify/SKILL.md authored, 30 lines, ≤15 rules, 5 trust laws, single Run Command). Goldfish Round 6 PASS (direct agy, blocking 0) → @mimansa §5 factored (T1-T5+TN; YAML tasks complete) → lint-spec PASS. **Awaiting human `approve` before dispatching worker.**
 263 | 
 264 | ---
 265 | 
 266 | ## 5. Factored Execution Tasks
 267 | 
 268 | Factoring note (shared-file constraint): T2 (Rust: lib.rs+Cargo.toml+tauri.conf.json+migration) and T3 (TS: posApi.ts) are disjoint and may run in parallel after T1; T4 (App.tsx UI) depends on T3's exported helpers and is chained after T3; T5 (tests) depends on all implementation slices; TN is the zero-write seam check. Per-task verify pair = the task's Run Command in the YAML/table + `.agent/skill/licensing-verify/SKILL.md` (T2/T3/T5), plus `.agent/skill/pos-ui-astryx/SKILL.md` for T4 UI styling. Existing test suites are oracle-locked: forbidden to T2–T4, editable only by T5. Every slice is failing-test-first: write the targeted failing test first (A1: T2 cargo tests; A2: T5 Playwright witness; A3: T4 UI gate tests owned by T5), confirm red, then implement to green before reporting.
 269 | 
 270 | | ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
 271 | |----|-------|------|------------|---------------|----------------|
 272 | | T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (licenseCheck()/licenseVerify()/licenseLease()/licenseRefresh(), LicenseCheckOutput, LicenseKeyInput, LICENSE_PUBLIC_KEY [u8;32], error codes license_expired/entitlement_required/clock_rollback, schema 0010 DDL, license_keys+leases tables, `now: i64` clock seam); no file writes; T5 creates tests/b10.spec.ts (forbidden to T2–T4) | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
 273 | | T2_impl_rust | Rust backend: migration 0010 (license_keys, leases tables + FK license_keys(key_text)); Cargo.toml/Cargo.lock add `ed25519-dalek = "2"` + `base64 = "0.22"`; tauri.conf.json capabilities for Cloudflare refresh HTTP; lib.rs: LICENSE_PUBLIC_KEY [u8;32], license_check_core/license_verify_core/license_lease_core/license_refresh_core with `now: i64` seam, Ed25519 verify + signed-JSON decode `<b64url_json>.<b64url_sig>`, clock-rollback guard (`now < last_seen` → CLOCK_ROLLBACK), checkout gate integration, license_verify upserts license_keys+initial leases, cargo tests (signature round-trip, fixed-epoch boundary, exhaustion rollback, migration cap 10, legacy guard) | isolated | T1_interface_lock | ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/Cargo.toml", "apps/pos/src-tauri/tauri.conf.json", "apps/pos/src-tauri/migrations/0010_b10_license_lease.sql"] | `bash -c 'cd apps/pos/src-tauri && cargo test --lib'` |
 274 | | T3_impl_posapi_ts | TS API/mock layer: `licenseCheck()`/`licenseVerify()`/`licenseLease()`/`licenseRefresh()` PosApi methods, error codes license_expired/entitlement_required/clock_rollback, MockPosApi licenseKey/lease/licenseState + normalizeState, settings max_held_bills UI field (range 1–10, frontend-only, hardcoded 3 used by strip) | isolated | T1_interface_lock | ["apps/pos/src/services/posApi.ts"] | `bash -c 'cd apps/pos && npx tsc --noEmit'` |
 275 | | T4_impl_app | App UI: single top-bar Light↔Dark toggle (Stone/Y2K moved to Account→Settings), 4-tab bottom bar Bill/Stock/Khata/Acc, bill history collapsible drawer from Bill header, Account page flat rows + default-closed Account accordion (Drive Sync + Offline Backup), Insights overlap fix, Held Bills strip hardcoded MAX_HELD_BILLS=3 with Settings UI display-only 1–10 selector, pinned Search products + barcode composer, checkout `+ Add new customer` before Selector, inventory `26.25rem` clamp override >768px, `/bill` render-time gate + key-entry UI, neutral anti-steering copy | isolated | T1_interface_lock, T3_impl_posapi_ts | ["apps/pos/src/App.tsx"] | `bash -c 'cd apps/pos && npx tsc --noEmit'` |
 276 | | T5_b10_tests | Playwright mock witnesses: new `tests/b10.spec.ts` for D1 (Google Drive without license), D2 (gate on /bill render), D3 (valid/tampered/expired key), D4 (clock-rollback boundary), D5 (typed errors 402/403 inline), D6 (neutral copy, zero prices/URLs/CTA), D7 (Free/Gated matrix), D8 (settings UI 1–10 selector), D9 (receipt Due/On Khata + Credit-Khata + Incl. CGST/SGST); minimal updates to existing tests b08/b09/b07/b05/pos/property | isolated | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app | ["apps/pos/tests/b10.spec.ts", "apps/pos/tests/b08.spec.ts", "apps/pos/tests/b09.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/b05.spec.ts", "apps/pos/tests/pos.spec.ts", "apps/pos/tests/property.spec.ts", "apps/pos/tests/b03.spec.ts", "apps/pos/tests/b031.spec.ts", "apps/pos/tests/b04.spec.ts"] | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b10.spec.ts'` |
 277 | | TN_integration_seam | Cross-slice seam (zero-write): `just check` + build/doctor + deterministic greps for schema 0010, error codes, helper names in Rust/TS, Round-off (paise), license key verify; full `just verify` run by orchestrator outside packet | shared | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b10_tests | [] | `just check && cd apps/pos && npm run build && npx astryx doctor --built dist && cd ../.. && grep -q "license_keys" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q "leases" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q "LICENSE_PUBLIC_KEY" apps/pos/src-tauri/src/lib.rs && grep -q "license_check_core" apps/pos/src-tauri/src/lib.rs && grep -q "license_verify_core" apps/pos/src-tauri/src/lib.rs && grep -q "ed25519-dalek" apps/pos/src-tauri/Cargo.toml && grep -q "licenseCheck" apps/pos/src/services/posApi.ts && grep -q "licenseVerify" apps/pos/src/services/posApi.ts && grep -q "licenseLease" apps/pos/src/services/posApi.ts && grep -q "licenseRefresh" apps/pos/src/services/posApi.ts && grep -q "Round-off (paise)" apps/pos/src/App.tsx && grep -q "Incl. CGST" apps/pos/src/App.tsx && grep -q "MAX_HELD_BILLS" apps/pos/src/App.tsx` |
 278 | 
 279 | ---
 280 | 
 281 | **Status:** IN_PROGRESS — Goldfish R6 PASS; human approve received; T2–T5 + TN landed and verified (cargo 81 passed; b10 22 passed; legacy suites 65 passed; TN all PASS); audit packet/audit pending.
````

## .agent/skill/supplier-credit-verify/SKILL.md
```
   1 | ---
   2 | name: supplier-credit-verify
   3 | description: Concrete verification playbook for b-11 supplier credit allocations, migration 0011, FIFO settlement, due dates, and dashboard bounds using cargo test + Playwright mock.
   4 | ---
   5 | 
   6 | # Supplier-Credit Verification Playbook
   7 | 
   8 | ## Scope, Freshness & Budget
   9 | - **Applies To:** `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql`, `apps/pos/src/services/posApi.ts`, `apps/pos/src/App.tsx`, `apps/pos/tests/b11.spec.ts`
  10 | - **Invalidate When:** migration 0011 schema/triggers, allocation/FIFO/debit-note core, due-date/overdue math, or PosApi supplier signatures change.
  11 | - **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib b11_supplier_credit && cd .. && VITE_POS_MODE=mock npx playwright test tests/b11.spec.ts'`
  12 | - **Budget Cap:** deterministic cases only; timeout 300s — halt with VERIFIER_TIMEOUT if exceeded.
  13 | - **Determinism & Isolation:** ephemeral `:memory:` sqlx DB per Rust test; fixed dates `2026-01-15` / `2026-12-25`; Playwright mock clears localStorage per test; no shared state.
  14 | 
  15 | ## Required Verification Pattern (Rung 3 — Real-Boundary Harness)
  16 | 1. **Failing-Check First:** write each Rust/Playwright boundary test first and confirm it fails pre-b-11 before implementing.
  17 | 2. **Fixture & Harness Setup:** `init_db`/in-memory sqlx with migrations through 0011; assert `MAX_MIGRATION_VERSION == 11`; attempt real SQL `UPDATE`/`DELETE` on `supplier_payment_allocations`; Playwright `VITE_POS_MODE=mock`.
  18 | 3. **Mandatory Invariants, Weak Properties & Absences:**
  19 |    - **Schema/Append-only:** migration 0011 adds `suppliers.credit_days`, `purchase_orders.credit_days`, `purchase_orders.due_date`, `supplier_payment_allocations`; no `paid_amount` column; UPDATE and DELETE triggers abort with `supplier_payment_allocations is append-only`.
  20 |    - **Conservation:** `po_open_balance = total_paise - SUM(alloc.amount_paise)` ≥ 0; payment `sum(allocations) == amount_paise`; `supplier.credit_balance_paise` delta `-amount_paise`; voucher `previousDue - paid == remainingDue`; debit-note allocation sum equals `dn.total_paise`.
  21 |    - **FIFO/Adjust:** default FIFO allocates oldest `created_at, id` POs first; explicit bill-wise lines honored; preview writes 0 rows; confirm writes entry + allocations + balance in one transaction.
  22 |    - **Fail-closed absences:** explicit sum mismatch, duplicate `poId`, >50 lines/POs, >200 allocations on one PO → `invalid_amount`; allocation over open balance, payment over open dues, debit note `total_paise > linked po_open_balance` → `insufficient_dues`; every failure leaves 0 row delta.
  23 |    - **Dates/Bounds:** `2026-01-15` +30d → `2026-02-14`; +365d → `2027-01-15`; legacy `due_date NULL` counted in missing warning; 91 days overdue included, 90 excluded; credit_days `-1`/`366` rejected, `0`/`365` accepted; dashboard ≤4 buckets, list ≤500 suppliers, drawer ≤50 lines.
  24 |    - **UI/Receipt (Playwright b11):** no Off/Manual round-off input; single Account entry at `/account`; `/dashboard` 3 read-only cards + Account chip + missing-due-date chip + zero checkout/prices; GST breakup shown only with GSTIN (`11800 - 900 - 900 = 10000` paise); QR on UPI and Credit-Khata only when `upiId` set; desktop 1280x800 Insights/Khata full width.
  25 | 
  26 | ## Hard Anti-Cheating Locks (Five Trust Laws)
  27 | 1. **Atomicity of Check:** one invariant/failure absence per test function; never bundle unrelated assertions.
  28 | 2. **No Unestablished Premises:** never mock SQLite FK/CHECK/triggers, `BEGIN IMMEDIATE`, migration application, FIFO ordering, or due-date/overdue math.
  29 | 3. **Detached Oracles & No Weakening:** implementation tasks must not edit `tests/b11.spec.ts` or locked Rust oracle tests; no skip/xfail, assertion loosening, boundary shrinking, or signature changes.
  30 | 4. **Counterexample Pinning:** pin every failing seed/payload (PO ids, dates, allocation lines) as a permanent regression test; on budget cap halt `VERIFIER_TIMEOUT`, never shrink bounds.
  31 | 5. **Freshness & Scope Expiry:** this skill is b-11 supplier-credit specific; re-author if migration 0011 or allocation/due-date interfaces change. ≤15 rules.
```

## apps/pos/src-tauri/migrations/0011_b11_supplier_credit_allocations.sql
```
   1 | PRAGMA foreign_keys = ON;
   2 | ALTER TABLE suppliers ADD COLUMN credit_days INTEGER NOT NULL DEFAULT 0
   3 |   CHECK (credit_days >= 0 AND credit_days <= 365);
   4 | ALTER TABLE purchase_orders ADD COLUMN credit_days INTEGER
   5 |   CHECK (credit_days IS NULL OR (credit_days >= 0 AND credit_days <= 365));
   6 | ALTER TABLE purchase_orders ADD COLUMN due_date TEXT
   7 |   CHECK (due_date IS NULL OR credit_days IS NOT NULL);
   8 | ALTER TABLE store_settings ADD COLUMN shop_logo_data_url TEXT;
   9 | CREATE TABLE IF NOT EXISTS supplier_payment_allocations (
  10 |   id TEXT PRIMARY KEY,
  11 |   khata_entry_id TEXT NOT NULL REFERENCES supplier_dues_khata(id),
  12 |   po_id TEXT NOT NULL REFERENCES purchase_orders(id),
  13 |   debit_note_id TEXT REFERENCES debit_notes(id),
  14 |   amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  15 |   created_at TEXT NOT NULL
  16 | );
  17 | CREATE INDEX IF NOT EXISTS idx_supplier_alloc_khata ON supplier_payment_allocations(khata_entry_id);
  18 | CREATE INDEX IF NOT EXISTS idx_supplier_alloc_po ON supplier_payment_allocations(po_id);
  19 | CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_no_update
  20 | BEFORE UPDATE ON supplier_payment_allocations
  21 | BEGIN SELECT RAISE(ABORT, 'supplier_payment_allocations is append-only'); END;
  22 | CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_no_delete
  23 | BEFORE DELETE ON supplier_payment_allocations
  24 | BEGIN SELECT RAISE(ABORT, 'supplier_payment_allocations is append-only'); END;
  25 | CREATE TRIGGER IF NOT EXISTS supplier_payment_allocations_same_supplier
  26 | BEFORE INSERT ON supplier_payment_allocations
  27 | WHEN (
  28 |   (SELECT supplier_id FROM purchase_orders WHERE id = NEW.po_id)
  29 |   != (SELECT supplier_id FROM supplier_dues_khata WHERE id = NEW.khata_entry_id)
  30 | ) OR (
  31 |   NEW.debit_note_id IS NOT NULL
  32 |   AND (SELECT supplier_id FROM debit_notes WHERE id = NEW.debit_note_id)
  33 |   != (SELECT supplier_id FROM supplier_dues_khata WHERE id = NEW.khata_entry_id)
  34 | )
  35 | BEGIN SELECT RAISE(ABORT, 'cross-supplier allocation rejected'); END;
```

## apps/pos/src-tauri/src/b11_pure.rs
```
   1 | pub const MAX_CREDIT_DAYS: i64 = 365;
   2 | pub const MAX_ALLOCATIONS_PER_PO: usize = 200;
   3 | pub const MAX_OVERDUE_BUCKETS: usize = 4;
   4 | pub const MAX_SUPPLIERS_LISTED: usize = 500;
   5 | pub const MAX_DRAWER_ITEMS: usize = 50;
   6 | pub const OVERDUE_CUTOFF_DAYS: i64 = 90;
   7 | 
   8 | #[derive(Debug, Clone, PartialEq, Eq)]
   9 | pub struct OpenPoRef {
  10 |     pub po_id: String,
  11 |     pub open_balance_paise: i64,
  12 |     pub due_date: Option<String>,
  13 |     pub created_at: String,
  14 | }
  15 | 
  16 | #[derive(Debug, Clone, PartialEq, Eq)]
  17 | pub struct PlannedAllocation {
  18 |     pub po_id: String,
  19 |     pub open_balance_paise: i64,
  20 |     pub allocate_paise: i64,
  21 |     pub due_date: Option<String>,
  22 |     pub created_at: String,
  23 | }
  24 | 
  25 | #[derive(Debug, Clone, PartialEq, Eq)]
  26 | pub struct OverdueBucket {
  27 |     pub label: String,
  28 |     pub min_days: i64,
  29 |     pub max_days: Option<i64>,
  30 |     pub amount_paise: i64,
  31 | }
  32 | 
  33 | #[derive(Debug, Clone, PartialEq, Eq)]
  34 | pub struct AgingSummary {
  35 |     pub payables_due_paise: i64,
  36 |     pub overdue_over_90_paise: i64,
  37 |     pub due_date_missing_po_count: i64,
  38 |     pub overdue_buckets: Vec<OverdueBucket>,
  39 | }
  40 | 
  41 | #[derive(Debug, Clone, PartialEq, Eq)]
  42 | pub struct GstBreakup {
  43 |     pub taxable_paise: i64,
  44 |     pub cgst_paise: i64,
  45 |     pub sgst_paise: i64,
  46 |     pub round_off_paise: i64,
  47 |     pub total_paise: i64,
  48 | }
  49 | 
  50 | fn parse_ymd(s: &str) -> Option<(i64, i64, i64)> {
  51 |     let b = s.as_bytes();
  52 |     if b.len() < 10 || b[4] != b'-' || b[7] != b'-' {
  53 |         return None;
  54 |     }
  55 |     let digits = |r: std::ops::Range<usize>| -> Option<i64> {
  56 |         let mut v = 0i64;
  57 |         for &c in &b[r] {
  58 |             if !c.is_ascii_digit() {
  59 |                 return None;
  60 |             }
  61 |             v = v * 10 + (c - b'0') as i64;
  62 |         }
  63 |         Some(v)
  64 |     };
  65 |     let y = digits(0..4)?;
  66 |     let m = digits(5..7)?;
  67 |     let d = digits(8..10)?;
  68 |     if !(1..=12).contains(&m) || !(1..=31).contains(&d) {
  69 |         return None;
  70 |     }
  71 |     Some((y, m, d))
  72 | }
  73 | 
  74 | fn days_from_civil((y, m, d): (i64, i64, i64)) -> i64 {
  75 |     let y = y - if m <= 2 { 1 } else { 0 };
  76 |     let era = y.div_euclid(400);
  77 |     let yoe = y - era * 400;
  78 |     let doy = (153 * (m + if m > 2 { -3 } else { 9 }) + 2) / 5 + d - 1;
  79 |     let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
  80 |     era * 146097 + doe - 719468
  81 | }
  82 | 
  83 | fn civil_from_days(z: i64) -> (i64, i64, i64) {
  84 |     let z = z + 719468;
  85 |     let era = z.div_euclid(146097);
  86 |     let doe = z - era * 146097;
  87 |     let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
  88 |     let y = yoe + era * 400;
  89 |     let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
  90 |     let mp = (5 * doy + 2) / 153;
  91 |     let d = doy - (153 * mp + 2) / 5 + 1;
  92 |     let m = if mp < 10 { mp + 3 } else { mp - 9 };
  93 |     (if m <= 2 { y + 1 } else { y }, m, d)
  94 | }
  95 | 
  96 | pub fn compute_due_date(created_at_iso: &str, credit_days: i64) -> String {
  97 |     match parse_ymd(created_at_iso) {
  98 |         Some(ymd) => {
  99 |             let (y, m, d) = civil_from_days(days_from_civil(ymd) + credit_days);
 100 |             format!("{:04}-{:02}-{:02}", y, m, d)
 101 |         }
 102 |         None => String::new(),
 103 |     }
 104 | }
 105 | 
 106 | pub fn overdue_days(due_date: &str, today_utc_yyyymmdd: &str) -> i64 {
 107 |     match (parse_ymd(due_date), parse_ymd(today_utc_yyyymmdd)) {
 108 |         (Some(due), Some(today)) => days_from_civil(today) - days_from_civil(due),
 109 |         _ => i64::MIN,
 110 |     }
 111 | }
 112 | 
 113 | fn encode_component(s: &str) -> String {
 114 |     let mut out = String::with_capacity(s.len());
 115 |     for &b in s.as_bytes() {
 116 |         if b.is_ascii_alphanumeric() || matches!(b, b'-' | b'_' | b'.' | b'~') {
 117 |             out.push(b as char);
 118 |         } else {
 119 |             out.push_str(&format!("%{:02X}", b));
 120 |         }
 121 |     }
 122 |     out
 123 | }
 124 | 
 125 | pub fn build_upi_uri(upi_id: &str, shop_name: &str, total_paise: i64, note: &str) -> String {
 126 |     let sign = if total_paise < 0 { "-" } else { "" };
 127 |     let abs = total_paise.unsigned_abs();
 128 |     let amount = format!("{}{}.{:02}", sign, abs / 100, abs % 100);
 129 |     format!(
 130 |         "upi://pay?pa={}&pn={}&am={}&cu=INR&tn={}",
 131 |         encode_component(upi_id),
 132 |         encode_component(shop_name),
 133 |         amount,
 134 |         encode_component(note)
 135 |     )
 136 | }
 137 | 
 138 | pub fn plan_fifo_allocations(
 139 |     open_pos: &[OpenPoRef],
 140 |     amount_paise: i64,
 141 | ) -> Result<Vec<PlannedAllocation>, &'static str> {
 142 |     if amount_paise <= 0 {
 143 |         return Err("amount_paise must be positive");
 144 |     }
 145 |     let mut candidates: Vec<&OpenPoRef> = open_pos
 146 |         .iter()
 147 |         .filter(|p| p.open_balance_paise > 0)
 148 |         .collect();
 149 |     candidates.sort_by(|a, b| (&a.created_at, &a.po_id).cmp(&(&b.created_at, &b.po_id)));
 150 | 
 151 |     let mut remaining = amount_paise;
 152 |     let mut lines = Vec::new();
 153 |     for po in candidates {
 154 |         if remaining == 0 {
 155 |             break;
 156 |         }
 157 |         let allocate = po.open_balance_paise.min(remaining);
 158 |         lines.push(PlannedAllocation {
 159 |             po_id: po.po_id.clone(),
 160 |             open_balance_paise: po.open_balance_paise,
 161 |             allocate_paise: allocate,
 162 |             due_date: po.due_date.clone(),
 163 |             created_at: po.created_at.clone(),
 164 |         });
 165 |         remaining -= allocate;
 166 |     }
 167 |     if remaining > 0 {
 168 |         return Err("insufficient_dues");
 169 |     }
 170 |     if lines.len() > MAX_DRAWER_ITEMS {
 171 |         return Err("Too many allocation lines");
 172 |     }
 173 |     Ok(lines)
 174 | }
 175 | 
 176 | pub fn bucket_overdue_pos(open_pos: &[OpenPoRef], today_utc_yyyymmdd: &str) -> AgingSummary {
 177 |     let mut summary = AgingSummary {
 178 |         payables_due_paise: 0,
 179 |         overdue_over_90_paise: 0,
 180 |         due_date_missing_po_count: 0,
 181 |         overdue_buckets: vec![
 182 |             OverdueBucket { label: "0-30".into(), min_days: 0, max_days: Some(30), amount_paise: 0 },
 183 |             OverdueBucket { label: "31-60".into(), min_days: 31, max_days: Some(60), amount_paise: 0 },
 184 |             OverdueBucket { label: "61-90".into(), min_days: 61, max_days: Some(90), amount_paise: 0 },
 185 |             OverdueBucket { label: ">90".into(), min_days: 91, max_days: None, amount_paise: 0 },
 186 |         ],
 187 |     };
 188 |     for po in open_pos.iter().filter(|p| p.open_balance_paise > 0) {
 189 |         summary.payables_due_paise += po.open_balance_paise;
 190 |         let Some(due) = po.due_date.as_deref() else {
 191 |             summary.due_date_missing_po_count += 1;
 192 |             continue;
 193 |         };
 194 |         let d = overdue_days(due, today_utc_yyyymmdd);
 195 |         if d < 0 {
 196 |             continue;
 197 |         }
 198 |         let idx = match d {
 199 |             0..=30 => 0,
 200 |             31..=60 => 1,
 201 |             61..=90 => 2,
 202 |             _ => 3,
 203 |         };
 204 |         summary.overdue_buckets[idx].amount_paise += po.open_balance_paise;
 205 |         if d > OVERDUE_CUTOFF_DAYS {
 206 |             summary.overdue_over_90_paise += po.open_balance_paise;
 207 |         }
 208 |     }
 209 |     summary
 210 | }
 211 | 
 212 | pub fn compute_gst_breakup(
 213 |     total_paise: i64,
 214 |     round_off_paise: i64,
 215 |     cgst_paise: i64,
 216 |     sgst_paise: i64,
 217 |     gstin: Option<&str>,
 218 | ) -> Option<GstBreakup> {
 219 |     match gstin {
 220 |         Some(g) if !g.trim().is_empty() => {}
 221 |         _ => return None,
 222 |     }
 223 |     let taxable = total_paise
 224 |         .checked_sub(round_off_paise)?
 225 |         .checked_sub(cgst_paise)?
 226 |         .checked_sub(sgst_paise)?;
 227 |     if taxable < 0 {
 228 |         return None;
 229 |     }
 230 |     Some(GstBreakup {
 231 |         taxable_paise: taxable,
 232 |         cgst_paise,
 233 |         sgst_paise,
 234 |         round_off_paise,
 235 |         total_paise,
 236 |     })
 237 | }
 238 | 
 239 | #[cfg(test)]
 240 | mod tests {
 241 |     use super::*;
 242 | 
 243 |     fn po(id: &str, bal: i64, due: Option<&str>, created: &str) -> OpenPoRef {
 244 |         OpenPoRef {
 245 |             po_id: id.into(),
 246 |             open_balance_paise: bal,
 247 |             due_date: due.map(|d| d.to_string()),
 248 |             created_at: created.into(),
 249 |         }
 250 |     }
 251 | 
 252 |     #[test]
 253 |     fn due_date_witness() {
 254 |         assert_eq!(compute_due_date("2026-01-15T10:00:00Z", 30), "2026-02-14");
 255 |     }
 256 | 
 257 |     #[test]
 258 |     fn due_date_leap_years() {
 259 |         assert_eq!(compute_due_date("2024-02-28T00:00:00Z", 1), "2024-02-29");
 260 |         assert_eq!(compute_due_date("2000-02-28", 1), "2000-02-29");
 261 |         assert_eq!(compute_due_date("2100-02-28", 1), "2100-03-01");
 262 |     }
 263 | 
 264 |     #[test]
 265 |     fn due_date_year_rollover() {
 266 |         assert_eq!(compute_due_date("2026-12-25", 10), "2027-01-04");
 267 |     }
 268 | 
 269 |     #[test]
 270 |     fn due_date_invalid_input() {
 271 |         assert_eq!(compute_due_date("not-a-date", 30), "");
 272 |     }
 273 | 
 274 |     #[test]
 275 |     fn overdue_boundaries() {
 276 |         assert_eq!(overdue_days("2026-01-01", "2026-04-01"), 90);
 277 |         assert_eq!(overdue_days("2026-01-01", "2026-04-02"), 91);
 278 |         assert_eq!(overdue_days("2026-04-01", "2026-01-01"), -90);
 279 |     }
 280 | 
 281 |     #[test]
 282 |     fn upi_uri_encoding_and_amount() {
 283 |         assert_eq!(
 284 |             build_upi_uri("merchant@upi", "Shop & Co", 12345, "Bill #1"),
 285 |             "upi://pay?pa=merchant%40upi&pn=Shop%20%26%20Co&am=123.45&cu=INR&tn=Bill%20%231"
 286 |         );
 287 |         assert_eq!(build_upi_uri("a@b", "S", 5, ""), "upi://pay?pa=a%40b&pn=S&am=0.05&cu=INR&tn=");
 288 |     }
 289 | 
 290 |     #[test]
 291 |     fn fifo_orders_and_allocates_excess_correctly() {
 292 |         let pos = vec![
 293 |             po("b", 500, None, "2026-02-01"),
 294 |             po("a", 300, None, "2026-01-01"),
 295 |             po("c", 0, None, "2025-01-01"),
 296 |         ];
 297 |         let lines = plan_fifo_allocations(&pos, 700).unwrap();
 298 |         assert_eq!(lines.len(), 2);
 299 |         assert_eq!(lines[0].po_id, "a");
 300 |         assert_eq!(lines[0].allocate_paise, 300);
 301 |         assert_eq!(lines[1].po_id, "b");
 302 |         assert_eq!(lines[1].allocate_paise, 400);
 303 |     }
 304 | 
 305 |     #[test]
 306 |     fn fifo_rejects_bad_amounts() {
 307 |         let pos = vec![po("a", 100, None, "2026-01-01")];
 308 |         assert_eq!(plan_fifo_allocations(&pos, 0), Err("amount_paise must be positive"));
 309 |         assert_eq!(plan_fifo_allocations(&pos, -5), Err("amount_paise must be positive"));
 310 |         assert_eq!(plan_fifo_allocations(&pos, 101), Err("insufficient_dues"));
 311 |     }
 312 | 
 313 |     #[test]
 314 |     fn fifo_limits_drawer_items() {
 315 |         let pos: Vec<OpenPoRef> = (0..51)
 316 |             .map(|i| po(&format!("p{:03}", i), 1, None, "2026-01-01"))
 317 |             .collect();
 318 |         assert_eq!(plan_fifo_allocations(&pos, 51), Err("Too many allocation lines"));
 319 |         assert_eq!(plan_fifo_allocations(&pos, 50).unwrap().len(), 50);
 320 |     }
 321 | 
 322 |     #[test]
 323 |     fn aging_buckets_and_boundaries() {
 324 |         let today = "2026-04-01";
 325 |         let pos = vec![
 326 |             po("d30", 1, Some("2026-03-02"), "2026-01-01"),
 327 |             po("d31", 2, Some("2026-03-01"), "2026-01-01"),
 328 |             po("d60", 4, Some("2026-01-31"), "2026-01-01"),
 329 |             po("d61", 8, Some("2026-01-30"), "2026-01-01"),
 330 |             po("d90", 16, Some("2026-01-01"), "2026-01-01"),
 331 |             po("d91", 32, Some("2025-12-31"), "2025-12-01"),
 332 |             po("future", 64, Some("2026-04-06"), "2026-03-01"),
 333 |             po("missing", 128, None, "2026-01-01"),
 334 |         ];
 335 |         let s = bucket_overdue_pos(&pos, today);
 336 |         assert_eq!(s.payables_due_paise, 255);
 337 |         assert_eq!(s.due_date_missing_po_count, 1);
 338 |         assert_eq!(s.overdue_over_90_paise, 32);
 339 |         assert_eq!(s.overdue_buckets.len(), MAX_OVERDUE_BUCKETS);
 340 |         assert_eq!(s.overdue_buckets[0].amount_paise, 1);
 341 |         assert_eq!(s.overdue_buckets[1].amount_paise, 6);
 342 |         assert_eq!(s.overdue_buckets[2].amount_paise, 24);
 343 |         assert_eq!(s.overdue_buckets[3].amount_paise, 32);
 344 |         assert_eq!(s.overdue_buckets[3].max_days, None);
 345 |     }
 346 | 
 347 |     #[test]
 348 |     fn gst_witness_and_rejections() {
 349 |         assert_eq!(
 350 |             compute_gst_breakup(11800, 0, 900, 900, Some("22ABCDE1234F1Z5")),
 351 |             Some(GstBreakup {
 352 |                 taxable_paise: 10000,
 353 |                 cgst_paise: 900,
 354 |                 sgst_paise: 900,
 355 |                 round_off_paise: 0,
 356 |                 total_paise: 11800,
 357 |             })
 358 |         );
 359 |         assert_eq!(compute_gst_breakup(11801, 1, 900, 900, Some("22ABCDE1234F1Z5")).unwrap().taxable_paise, 10000);
 360 |         assert_eq!(compute_gst_breakup(11800, 0, 900, 900, None), None);
 361 |         assert_eq!(compute_gst_breakup(11800, 0, 900, 900, Some("   ")), None);
 362 |         assert_eq!(compute_gst_breakup(100, 0, 90, 20, Some("22ABCDE1234F1Z5")), None);
 363 |     }
 364 | }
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
 193 |     b.text(&format!("Invoice {}", invoice.invoice_no));
 194 |     b.text(&format!("Date {}", invoice.created_at));
 195 |     b.feed_lines(1);
 196 |     b.align_left();
 197 |     for item in &invoice.items {
 198 |         let name = products.iter().find(|p| p.id == item.product_id).map(|p| p.name.as_str()).unwrap_or(item.product_id.as_str());
 199 |         let gross = crate::line_gross_paise(item.unit_price_paise, item.qty).unwrap_or(0);
 200 |         b.text(&format!("{} x{} {}", name, item.qty, rupees(gross)));
 201 |     }
 202 |     b.feed_lines(1);
 203 |     b.text(&format!("Subtotal {}", rupees(invoice.subtotal_paise)));
 204 |     if let Some(br) = crate::b11_pure::compute_gst_breakup(invoice.total_paise, invoice.round_off_paise, invoice.cgst_paise, invoice.sgst_paise, store.gstin.as_deref()) {
 205 |         b.text(&format!("Taxable Value {}", rupees(br.taxable_paise)));
 206 |         b.text(&format!("CGST {}", rupees(br.cgst_paise)));
 207 |         b.text(&format!("SGST {}", rupees(br.sgst_paise)));
 208 |     }
 209 |     if invoice.discount_paise != 0 { b.text(&format!("Discount {}", rupees(invoice.discount_paise))); }
 210 |     if invoice.round_off_paise != 0 { b.text(&format!("Round-off {}", rupees(invoice.round_off_paise))); }
 211 |     b.bold_on();
 212 |     b.text(&format!("Total {}", rupees(invoice.total_paise)));
 213 |     b.bold_off();
 214 |     b.text(&format!("Payment {}", match invoice.payment_mode { crate::PaymentMode::Cash => "cash", crate::PaymentMode::Upi => "upi", crate::PaymentMode::CreditKhata => "credit_khata" }));
 215 |     if invoice.payment_mode == crate::PaymentMode::CreditKhata {
 216 |         if let Some(name) = customer_name { if !name.trim().is_empty() { b.text(&format!("Customer {}", name.trim())); } }
 217 |     }
 218 |     if invoice.payment_mode != crate::PaymentMode::Cash {
 219 |         if let Some(uri) = upi_payment_uri { if !uri.trim().is_empty() {
 220 |             b.align_center();
 221 |             b.qr_code(uri.trim());
 222 |             b.align_left();
 223 |         } }
 224 |     }
 225 |     b.feed_lines(2);
 226 |     b.align_center();
 227 |     b.text("Thank you!");
 228 |     b.feed_lines(1);
 229 |     b.cut_partial();
 230 |     b.build()
 231 | }
 232 | 
 233 | pub fn format_test_receipt(width: PaperWidth, shop_name: &str) -> Vec<u8> {
 234 |     let mut b = EscPosBuilder::new(width);
 235 |     b.init();
 236 |     b.align_center();
 237 |     b.bold_on();
 238 |     b.text(shop_name);
 239 |     b.bold_off();
 240 |     b.text("Test Print");
 241 |     b.text(&format!("{}mm", match width { PaperWidth::Mm58 => 58, PaperWidth::Mm80 => 80 }));
 242 |     b.feed_lines(2);
 243 |     b.cut_partial();
 244 |     b.build()
 245 | }
 246 | 
 247 | #[cfg(test)]
 248 | mod tests {
 249 |     use super::*;
 250 | 
 251 |     #[test]
 252 |     fn test_58mm_header_wrapping() {
 253 |         let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 32);
 254 |         assert!(lines.iter().all(|l| l.chars().count() <= 32));
 255 |         assert_eq!(lines, vec!["Aashirvaad Atta Whole Wheat", "Flour 10kg"]);
 256 |         let mut b = EscPosBuilder::new(PaperWidth::Mm58);
 257 |         b.text("Aashirvaad Atta Whole Wheat Flour 10kg");
 258 |         let bytes = b.build();
 259 |         let s = String::from_utf8(bytes).unwrap();
 260 |         assert!(s.lines().all(|l| l.chars().count() <= 32));
 261 |     }
 262 | 
 263 |     #[test]
 264 |     fn test_80mm_item_wrapping() {
 265 |         let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 48);
 266 |         assert_eq!(lines.len(), 1);
 267 |         assert!(lines[0].chars().count() <= 48);
 268 |     }
 269 | 
 270 |     #[test]
 271 |     fn test_exact_byte_sequence_init_cut() {
 272 |         let mut b = EscPosBuilder::new(PaperWidth::Mm58);
 273 |         b.init().align_center().bold_on().text("Hi").bold_off().cut_partial();
 274 |         assert_eq!(
 275 |             b.build(),
 276 |             vec![0x1B, 0x40, 0x1B, 0x61, 0x01, 0x1B, 0x45, 0x01, b'H', b'i', b'\n', 0x1B, 0x45, 0x00, 0x1D, 0x56, 0x01]
 277 |         );
 278 |         let mut b2 = EscPosBuilder::new(PaperWidth::Mm80);
 279 |         b2.align_left().double_height_on().feed_lines(3).double_height_off();
 280 |         assert_eq!(b2.build(), vec![0x1B, 0x61, 0x00, 0x1D, 0x21, 0x11, 0x1B, 0x64, 3, 0x1D, 0x21, 0x00]);
 281 |     }
 282 | 
 283 |     #[test]
 284 |     fn test_58mm_vs_80mm_column_counts() {
 285 |         assert_eq!(PaperWidth::Mm58.cols(), 32);
 286 |         assert_eq!(PaperWidth::Mm80.cols(), 48);
 287 |         let long = "word ".repeat(20).trim().to_string();
 288 |         assert!(wrap_text(&long, 32).len() > wrap_text(&long, 48).len());
 289 |         assert!(wrap_text(&"x".repeat(100), 32).iter().all(|l| l.len() <= 32));
 290 |         assert_eq!(wrap_text(&"x".repeat(100), 32).len(), 4);
 291 |     }
 292 | 
 293 |     #[test]
 294 |     fn test_rupee_symbol_fallback() {
 295 |         assert_eq!(sanitize_escpos_text("Total ₹28.00"), "Total Rs.28.00");
 296 |         assert_eq!(sanitize_escpos_text("café"), "caf?");
 297 |         let mut b = EscPosBuilder::new(PaperWidth::Mm58);
 298 |         b.text("₹100");
 299 |         let bytes = b.build();
 300 |         assert!(bytes.windows(3).any(|w| w == b"Rs."));
 301 |         assert!(!bytes.contains(&0xE2));
 302 |     }
 303 | }
```

## apps/pos/src-tauri/src/lib.rs
```
[SKIPPED: 492439 bytes exceeds 200000 limit]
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
  44 |   type PrintResult, type PrinterInfo, type StoreSettingsHardware, type ScanVariantItem,
  45 |   type RoundOffMode, type InsightsReport, type BackupArtifact, type GoogleDriveBackupInfo,
  46 |   type LicenseCheckResult,
  47 |   type Supplier, type PurchaseOrder, type SupplierSettlementPreview, type SupplierPaymentVoucher,
  48 |   type SupplierPaymentAllocationInput, type SupplierCreditDashboard,
  49 | } from "./services/posApi";
  50 | 
  51 | // Bottom tab bar (b-03 D12/D13 + b-07 D1/D2): 1-word labels, custom SVG icons.
  52 | export type PosThemeSlug = "stone" | "y2k";
  53 | export type ColorMode = "light" | "dark";
  54 | export const ThemeContext = createContext<{
  55 |   currentTheme: PosThemeSlug; toggleTheme: () => void;
  56 |   colorMode: ColorMode; toggleColorMode: () => void;
  57 | }>({
  58 |   currentTheme: "stone",
  59 |   toggleTheme: () => undefined,
  60 |   colorMode: "light",
  61 |   toggleColorMode: () => undefined,
  62 | });
  63 | export function usePosTheme() {
  64 |   return useContext(ThemeContext);
  65 | }
  66 | 
  67 | export type SvgIconName =
  68 |   | "bill" | "history" | "stock" | "khata" | "scan" | "account"
  69 |   | "pause" | "qr" | "camera" | "file" | "message" | "check" | "trash"
  70 |   | "sun" | "moon" | "chevron-down" | "close"
  71 |   | "settings" | "analytics" | "drive-sync" | "offline-backup";
  72 | 
  73 | const ICON_PATHS: Record<SvgIconName, ReactElement> = {
  74 |   bill: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>),
  75 |   history: (<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>),
  76 |   stock: (<><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>),
  77 |   khata: (<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>),
  78 |   scan: (<><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M7 8v8" /><path d="M11 8v8" /><path d="M15 8v8" /><path d="M18 8v8" /></>),
  79 |   account: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></>),
  80 |   pause: (<><circle cx="12" cy="12" r="10" /><line x1="10" y1="15" x2="10" y2="9" /><line x1="14" y1="15" x2="14" y2="9" /></>),
  81 |   qr: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3z" /><path d="M21 14v.01" /><path d="M14 21v.01" /><path d="M21 21v.01" /><path d="M17 17h4v4h-4z" /></>),
  82 |   camera: (<><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></>),
  83 |   file: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M10 13c-.5.5-1 1-1 2s.5 1.5 1 2" /><path d="M14 13c.5.5 1 1 1 2s-.5 1.5-1 2" /></>),
  84 |   message: (<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></>),
  85 |   check: (<polyline points="20 6 9 17 4 12" />),
  86 |   trash: (<><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></>),
  87 |   sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></>),
  88 |   moon: (<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />),
  89 |   "chevron-down": (<polyline points="6 9 12 15 18 9" />),
  90 |   close: (<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>),
  91 |   settings: (<><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></>),
  92 |   analytics: (<><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M7 15v3" /><path d="M12 10v8" /><path d="M17 6v12" /></>),
  93 |   "drive-sync": (<><path d="M17.5 19a4.5 4.5 0 0 0 0-9h-1.8A7 7 0 0 0 4 12.9 4 4 0 0 0 6 19z" /><path d="m9 15 3 3 3-3" /><path d="M12 12v6" /></>),
  94 |   "offline-backup": (<><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" /><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" /></>),
  95 | };
  96 | 
  97 | export function SvgIcon({ name }: { name: SvgIconName }) {
  98 |   return (
  99 |     <svg
 100 |       viewBox="0 0 24 24"
 101 |       fill="none"
 102 |       stroke="currentColor"
 103 |       strokeWidth={2}
 104 |       strokeLinecap="round"
 105 |       strokeLinejoin="round"
 106 |       aria-hidden="true"
 107 |       focusable="false"
 108 |       style={{ width: "1.5rem", height: "1.5rem", flexShrink: 0 }}
 109 |     >
 110 |       {ICON_PATHS[name]}
 111 |     </svg>
 112 |   );
 113 | }
 114 | 
 115 | // b-10 bottom tab bar: Bill / Stock / Khata / Acc (History opens from Bill header).
 116 | const BOTTOM_TABS = [
 117 |   { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
 118 |   { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
 119 |   { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
 120 | ] as const;
 121 | const ROUTES = [
 122 |   { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
 123 |   { path: "/history", label: "History", icon: "history" as SvgIconName },
 124 |   { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
 125 |   { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
 126 | ] as const;
 127 | type RoutePath = (typeof ROUTES)[number]["path"];
 128 | // /insights, /dashboard, /account and /suppliers are reached from /account and tab flows.
 129 | type AnyRoute = RoutePath | "/insights" | "/dashboard" | "/account" | "/suppliers";
 130 | const ALL_PATHS: readonly AnyRoute[] = [...ROUTES.map((r) => r.path), "/insights", "/dashboard", "/account", "/suppliers"] as AnyRoute[];
 131 | const FULL_WIDTH_ROUTES: readonly AnyRoute[] = ["/inventory", "/insights", "/customers", "/dashboard", "/account", "/suppliers"];
 132 | 
 133 | // b-10 D5/D6: exact neutral anti-steering copy (zero prices/URLs/CTAs).
 134 | const LICENSE_MSG_ENTITLEMENT_REQUIRED = "No license key installed; visit the account manager for more info.";
 135 | const LICENSE_MSG_EXPIRED = "Your key has expired; visit the account manager for more info.";
 136 | const LICENSE_MSG_CLOCK_ROLLBACK = "Clock moved backward; license check blocked.";
 137 | 
 138 | // Theme tokens (--size-element-*) set control height; stepper width needs
 139 | // this single minWidth override to reach a 44px tap target (Decision D2).
 140 | const TAP_WIDTH = { minWidth: "2.8rem" } as const;
 141 | 
 142 | function fmt(paise: number): string {
 143 |   return `₹${(paise / 100).toFixed(2)}`;
 144 | }
 145 | // Signed currency for round-off display (e.g. -₹0.50, ₹0.20).
 146 | function fmtSigned(paise: number): string {
 147 |   return `${paise < 0 ? "-" : ""}₹${(Math.abs(paise) / 100).toFixed(2)}`;
 148 | }
 149 | function routeFromPath(): AnyRoute {
 150 |   const p = window.location.pathname;
 151 |   return ALL_PATHS.some((r) => r === p) ? (p as AnyRoute) : "/bill";
 152 | }
 153 | function stockBadge(p: Product): { label: string; variant: "success" | "warning" | "error" } {
 154 |   if (p.stockQty <= 0) return { label: "Out", variant: "error" };
 155 |   if (p.stockQty <= p.lowThreshold) return { label: "Low", variant: "warning" };
 156 |   return { label: "OK", variant: "success" };
 157 | }
 158 | function stepFor(unit: Unit): number { return unit === "g" ? 100 : 1; }
 159 | function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }
 160 | // b-11 D1: legacy stored round/off coerces to customer on UI load (storage untouched).
 161 | function coerceRoundOffMode(mode: string | null | undefined): RoundOffMode {
 162 |   return mode === "shop" ? "shop" : "customer";
 163 | }
 164 | // b-07 D10: finite positive rupees -> paise, otherwise a typed inline Error.
 165 | function parseRupeesInput(v: string): { ok: true; paise: number } | { ok: false; error: string } {
 166 |   const rupees = Number(v.trim());
 167 |   if (v.trim() === "" || !Number.isFinite(rupees) || rupees <= 0) return { ok: false, error: "Enter valid amount" };
 168 |   const paise = Math.round(rupees * 100);
 169 |   if (!Number.isSafeInteger(paise)) return { ok: false, error: "Enter valid amount" };
 170 |   return { ok: true, paise };
 171 | }
 172 | // b-07 D9/D15: ISO -> local "23 Dec 2026, 10:40 AM".
 173 | function fmtDateTime(iso: string): string {
 174 |   const d = new Date(iso);
 175 |   if (Number.isNaN(d.getTime())) return iso;
 176 |   return d
 177 |     .toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true })
 178 |     .replace(/\b(am|pm)\b/i, (m) => m.toUpperCase());
 179 | }
 180 | // b-07 D8/D13: Advance (negative balance) shown as positive rupees, never "-₹".
 181 | function fmtBalance(paise: number): string {
 182 |   if (paise < 0) return `Advance ${fmt(-paise)}`;
 183 |   if (paise > 0) return `Due ${fmt(paise)}`;
 184 |   return "Settled";
 185 | }
 186 | function customerBadge(c: Customer): { label: string; variant: "error" | "warning" | "success" } {
 187 |   if (c.creditBalancePaise > 0) return { label: `Due ${fmt(c.creditBalancePaise)}`, variant: "error" };
 188 |   if (c.creditBalancePaise < 0) return { label: `Advance ${fmt(-c.creditBalancePaise)}`, variant: "warning" };
 189 |   return { label: "Settled", variant: "success" };
 190 | }
 191 | // b-07 D7: Due (highest first) -> Advance -> Settled.
 192 | function sortCustomers(list: Customer[]): Customer[] {
 193 |   const rank = (c: Customer) => (c.creditBalancePaise > 0 ? 0 : c.creditBalancePaise < 0 ? 1 : 2);
 194 |   return [...list].sort((a, b) => {
 195 |     const r = rank(a) - rank(b);
 196 |     if (r !== 0) return r;
 197 |     if (rank(a) === 0) return b.creditBalancePaise - a.creditBalancePaise;
 198 |     if (rank(a) === 1) return a.creditBalancePaise - b.creditBalancePaise;
 199 |     return a.name.localeCompare(b.name);
 200 |   });
 201 | }
 202 | // Product image sources: data URLs (mock/web) pass through; absolute Tauri
 203 | // paths load via the assetProtocol scope ($APPDATA/product_images/**).
 204 | function productImageSrc(product: Product): string | undefined {
 205 |   const path = product.imagePath;
 206 |   if (!path) return undefined;
 207 |   if (path.startsWith("data:")) return path;
 208 |   if (path.startsWith("/")) return convertFileSrc(path);
 209 |   return undefined;
 210 | }
 211 | 
 212 | function UpiQrImage({ uri }: { uri: string }) {
 213 |   const [dataUrl, setDataUrl] = useState("");
 214 |   useEffect(() => {
 215 |     let cancelled = false;
 216 |     void QRCode.toDataURL(uri, { margin: 1, width: 256 })
 217 |       .then((u) => { if (!cancelled) setDataUrl(u); })
 218 |       .catch(() => { if (!cancelled) setDataUrl(""); });
 219 |     return () => { cancelled = true; };
 220 |   }, [uri]);
 221 |   if (!dataUrl) return null;
 222 |   return (
 223 |     <VStack gap={1} align="center">
 224 |       <Thumbnail src={dataUrl} alt="UPI QR code" label="UPI QR code" style={{ width: "10rem", height: "10rem" }} />
 225 |       <Text type="code" hasTabularNumbers>{uri}</Text>
 226 |     </VStack>
 227 |   );
 228 | }
 229 | 
 230 | function buildReceiptText(invoice: Invoice, products: Product[], shopName: string, gstin?: string | null): string {
 231 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 232 |   const breakup = computeGstBreakup(invoice.totalPaise, invoice.roundOffPaise, invoice.cgstPaise, invoice.sgstPaise, gstin);
 233 |   const lines = [
 234 |     shopName,
 235 |     `Invoice ${invoice.invoiceNo}`,
 236 |     `Date ${fmtDateTime(invoice.createdAt)}`,
 237 |     ...invoice.items.map((item) => `${nameOf(item.productId)} x${item.qty} ${fmt(lineGrossPaise(item))}`),
 238 |     `Subtotal ${fmt(invoice.subtotalPaise)}`,
 239 |     ...(breakup ? [
 240 |       `Taxable Value ${fmt(breakup.taxablePaise)}`,
 241 |       `CGST ${fmt(breakup.cgstPaise)}`,
 242 |       `SGST ${fmt(breakup.sgstPaise)}`,
 243 |     ] : []),
 244 |     `Discount ${fmt(invoice.discountPaise)}`,
 245 |     `Round-off ${fmtSigned(invoice.roundOffPaise)}`,
 246 |     `Total ${fmt(invoice.totalPaise)}`,
 247 |     `Payment ${paymentLabel(invoice.paymentMode)}`,
 248 |   ];
 249 |   return lines.join("\n");
 250 | }
 251 | 
 252 | // b-11 D10: shared PNG WhatsApp share (sharekit -> wa.me -> download fallback).
 253 | async function sharePngOnWhatsApp(pngDataUrl: string, fileName: string, text: string): Promise<void> {
 254 |   if (!pngDataUrl) return;
 255 |   let tempFilePath: string | null = null;
 256 |   try {
 257 |     const base64 = pngDataUrl.split(",")[1] || pngDataUrl;
 258 |     const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
 259 |     await writeFile(fileName, bytes, { baseDir: BaseDirectory.Cache });
 260 |     const cacheDir = await appCacheDir();
 261 |     tempFilePath = await join(cacheDir, fileName);
 262 |   } catch { /* fall through to wa.me */ }
 263 |   if (tempFilePath) {
 264 |     try {
 265 |       await shareFile(`file://${tempFilePath}`, { mimeType: "image/png", title: text });
 266 |       return;
 267 |     } catch { /* fall through to wa.me */ }
 268 |   }
 269 |   try {
 270 |     await openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
 271 |     return;
 272 |   } catch { /* fall through to browser */ }
 273 |   const a = document.createElement("a");
 274 |   a.href = pngDataUrl;
 275 |   a.download = fileName;
 276 |   document.body.appendChild(a);
 277 |   a.click();
 278 |   a.remove();
 279 |   window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
 280 | }
 281 | 
 282 | function buildSupplierPaymentText(voucher: SupplierPaymentVoucher, shopName: string): string {
 283 |   const lines = [
 284 |     shopName,
 285 |     "Supplier Payment",
 286 |     voucher.supplierName,
 287 |     `Previous Due ${fmt(voucher.previousDuePaise)}`,
 288 |     `Paid Today ${fmt(voucher.paidTodayPaise)}`,
 289 |     `Remaining Due ${fmt(voucher.remainingDuePaise)}`,
 290 |     ...voucher.allocations.map((a) => `${a.poId} ${fmt(a.amountPaise)}`),
 291 |   ];
 292 |   return lines.join("\n");
 293 | }
 294 | 
 295 | async function renderSupplierPaymentPng(voucher: SupplierPaymentVoucher, shopName: string): Promise<string> {
 296 |   const text = buildSupplierPaymentText(voucher, shopName);
 297 |   const lines = text.split("\n");
 298 |   const canvas = document.createElement("canvas");
 299 |   canvas.width = 640;
 300 |   canvas.height = Math.max(480, 80 + lines.length * 36);
 301 |   const ctx = canvas.getContext("2d");
 302 |   if (!ctx) throw new Error("Canvas unavailable");
 303 |   ctx.fillStyle = "white";
 304 |   ctx.fillRect(0, 0, canvas.width, canvas.height);
 305 |   ctx.fillStyle = "black";
 306 |   ctx.font = "28px monospace";
 307 |   lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
 308 |   return canvas.toDataURL("image/png");
 309 | }
 310 | 
 311 | async function renderReceiptPng(invoice: Invoice, products: Product[], shopName: string, gstin?: string | null): Promise<string> {
 312 |   const text = buildReceiptText(invoice, products, shopName, gstin);
 313 |   const lines = text.split("\n");
 314 |   const canvas = document.createElement("canvas");
 315 |   canvas.width = 640;
 316 |   canvas.height = Math.max(480, 80 + lines.length * 36);
 317 |   const ctx = canvas.getContext("2d");
 318 |   if (!ctx) throw new Error("Canvas unavailable");
 319 |   ctx.fillStyle = "white";
 320 |   ctx.fillRect(0, 0, canvas.width, canvas.height);
 321 |   ctx.fillStyle = "black";
 322 |   ctx.font = "28px monospace";
 323 |   lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
 324 |   return canvas.toDataURL("image/png");
 325 | }
 326 | 
 327 | // 256x256 WebP via canvas center-crop resize (b-03 D5).
 328 | async function resizeImageToWebp(file: File): Promise<string> {
 329 |   const url = URL.createObjectURL(file);
 330 |   try {
 331 |     const img = await new Promise<HTMLImageElement>((resolve, reject) => {
 332 |       const i = new Image();
 333 |       i.onload = () => resolve(i);
 334 |       i.onerror = () => reject(new Error("Could not read image"));
 335 |       i.src = url;
 336 |     });
 337 |     const canvas = document.createElement("canvas");
 338 |     canvas.width = 256; canvas.height = 256;
 339 |     const ctx = canvas.getContext("2d");
 340 |     if (!ctx) throw new Error("Canvas unavailable");
 341 |     const scale = Math.max(256 / img.width, 256 / img.height);
 342 |     const w = img.width * scale; const h = img.height * scale;
 343 |     ctx.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
 344 |     return canvas.toDataURL("image/webp", 0.85);
 345 |   } finally {
 346 |     URL.revokeObjectURL(url);
 347 |   }
 348 | }
 349 | 
 350 | const IMPORT_AI_PROMPT = `You are given a kirana shop stock list. Reply with ONLY a JSON array (no prose) of objects with these fields:
 351 | name (string), sellingPriceRupees (number, decimal rupees), costPriceRupees (number),
 352 | stockQty (number), unit ("pcs"|"kg"|"g"|"ltr"), gstRatePercent (0|5|12|18|28), barcode (string|null).
 353 | Example: [{"name":"Tata Salt 1kg","sellingPriceRupees":28,"costPriceRupees":24,"stockQty":50,"unit":"pcs","gstRatePercent":0,"barcode":"890100100001"}]`;
 354 | 
 355 | function Feedback({ message, isError }: { message: string; isError?: boolean }) {
 356 |   if (!message) return null;
 357 |   return <Badge label={message} variant={isError ? "error" : "success"} />;
 358 | }
 359 | 
 360 | export function App() {
 361 |   const { colorMode, toggleColorMode } = usePosTheme();
 362 |   const api = useMemo<PosApi>(() => getPosApi(), []);
 363 |   const [route, setRoute] = useState<AnyRoute>(() => routeFromPath());
 364 |   const [products, setProducts] = useState<Product[]>([]);
 365 |   const [customers, setCustomers] = useState<Customer[]>([]);
 366 |   const [cart, setCart] = useState<CartItem[]>([]);
 367 |   const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
 368 |   const [insights, setInsights] = useState<StockInsight[]>([]);
 369 |   const [insightsSummary, setInsightsSummary] = useState<InsightsReport | null>(null);
 370 | 
 371 |   const [globalError, setGlobalError] = useState("");
 372 |   const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
 373 |   const [checkoutOpen, setCheckoutOpen] = useState(false);
 374 |   const [settingsOpen, setSettingsOpen] = useState(false);
 375 |   const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
 376 |   const [license, setLicense] = useState<LicenseCheckResult | null>(null);
 377 |   const isMobile = useMediaQuery("(max-width: 47.99em)");
 378 | 
 379 |   const refreshLicense = useCallback(async () => {
 380 |     const r = await api.licenseCheck();
 381 |     if (r.ok) setLicense(r.value);
 382 |     else setLicense({ status: "missing", errorCode: "ENTITLEMENT_REQUIRED", message: LICENSE_MSG_ENTITLEMENT_REQUIRED });
 383 |   }, [api]);
 384 | 
 385 |   useEffect(() => {
 386 |     if (route === "/bill" || route === "/dashboard" || route === "/account") void refreshLicense();
 387 |   }, [route, refreshLicense]);
 388 | 
 389 |   const refresh = useCallback(async () => {
 390 |     const [p, c, cartRes, held, ins, settings, summary] = await Promise.all([
 391 |       api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
 392 |       api.getStoreSettings(), api.getInsightsSummary(),
 393 |     ]);
 394 |     if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
 395 |     if (c.ok) setCustomers(c.value);
 396 |     if (cartRes.ok) setCart(cartRes.value);
 397 |     if (held.ok) setHeldBills(held.value);
 398 |     if (ins.ok) setInsights(ins.value);
 399 |     if (summary.ok) setInsightsSummary(summary.value);
 400 |     if (settings.ok) setStoreSettings(settings.value);
 401 |   }, [api]);
 402 | 
 403 |   useEffect(() => { void refresh(); }, [refresh, route]);
 404 | 
 405 |   // Auto-print result listener hoisted to the top-level App shell (D17):
 406 |   // CheckoutSheet unmounts on close, so the listener must live here.
 407 |   useEffect(() => {
 408 |     let cancelled = false;
 409 |     let unlisten: (() => void) | undefined;
 410 |     listen<PrintResult>('printer:auto-print-result', (event) => {
 411 |       if (!event.payload.success) {
 412 |         setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
 413 |       }
 414 |     }).then((fn) => {
 415 |       if (cancelled) fn();
 416 |       else unlisten = fn;
 417 |     }).catch(() => { /* non-Tauri (mock/web) */ });
 418 |     return () => {
 419 |       cancelled = true;
 420 |       unlisten?.();
 421 |     };
 422 |   }, []);
 423 | 
 424 |   useEffect(() => {
 425 |     const onPop = () => setRoute(routeFromPath());
 426 |     window.addEventListener("popstate", onPop);
 427 |     return () => window.removeEventListener("popstate", onPop);
 428 |   }, []);
 429 | 
 430 |   const navigate = useCallback((path: AnyRoute) => (e?: { preventDefault?: () => void }) => {
 431 |     e?.preventDefault?.();
 432 |     window.history.pushState(null, "", path);
 433 |     setRoute(path);
 434 |   }, []);
 435 | 
 436 |   const totals = previewInvoiceTotals(cart, products);
 437 |   const cartCount = cart.reduce((s, i) => s + i.qty, 0);
 438 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 439 | 
 440 |   return (
 441 |     <>
 442 |       <style>{`.app-shell-main::-webkit-scrollbar,main::-webkit-scrollbar{width:8px} .app-shell-main::-webkit-scrollbar-thumb,main::-webkit-scrollbar-thumb{background:var(--color-border)}`}</style>
 443 |     <AppShell
 444 |       contentPadding={4}
 445 |       topNav={
 446 |         <TopNav
 447 |           label="Main"
 448 |           heading={<TopNavHeading heading={shopName} />}
 449 |           endContent={
 450 |             <HStack gap={1} vAlign="center">
 451 |               <Button
 452 |                 label={colorMode === "light" ? "Switch to dark mode" : "Switch to light mode"}
 453 |                 isIconOnly
 454 |                 size="lg"
 455 |                 variant="ghost"
 456 |                 icon={<SvgIcon name={colorMode === "light" ? "moon" : "sun"} />}
 457 |                 onClick={toggleColorMode}
 458 |               />
 459 |             </HStack>
 460 |           }
 461 |         />
 462 |       }
 463 |     >
 464 |       <Layout
 465 |         height="fill"
 466 |         contentWidth={!isMobile && FULL_WIDTH_ROUTES.includes(route) ? "100%" : "26.25rem"}
 467 |         footer={
 468 |           <LayoutFooter hasDivider padding={2} label="Bottom bar">
 469 |             <VStack gap={2}>
 470 |               {route === "/bill" && license?.status === "valid" && (
 471 |                 <HStack gap={3} vAlign="center" justify="between">
 472 |                   <Text type="large" weight="bold" hasTabularNumbers>
 473 |                     {`${fmt(totals.totalPaise)} • ${cartCount} item${cartCount === 1 ? "" : "s"}`}
 474 |                   </Text>
 475 |                   <Button label="Checkout" variant="primary" size="lg" isDisabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} />
 476 |                 </HStack>
 477 |               )}
 478 |               <nav aria-label="Primary navigation">
 479 |                 <Grid columns={4} gap={0} width="100%">
 480 |                   {BOTTOM_TABS.map((r) => {
 481 |                     const isActive = route === r.path;
 482 |                     return (
 483 |                       <Button
 484 |                         key={r.path}
 485 |                         label={r.label}
 486 |                         size="lg"
 487 |                         variant="ghost"
 488 |                         width="100%"
 489 |                         onClick={() => navigate(r.path)()}
 490 |                       >
 491 |                         <VStack gap={0} align="center">
 492 |                           <span
 493 |                             style={{
 494 |                               display: "inline-flex",
 495 |                               alignItems: "center",
 496 |                               justifyContent: "center",
 497 |                               width: "3.5rem",
 498 |                               height: "2rem",
 499 |                               borderRadius: "var(--radius-full)",
 500 |                               background: isActive ? "var(--color-accent)" : "transparent",
 501 |                               color: isActive ? "var(--color-on-accent)" : "inherit",
 502 |                             }}
 503 |                           >
 504 |                             <SvgIcon name={r.icon} />
 505 |                           </span>
 506 |                           <Text type="supporting" {...(isActive ? { weight: "bold" as const } : {})}>{r.label}</Text>
 507 |                         </VStack>
 508 |                       </Button>
 509 |                     );
 510 |                   })}
 511 |                   <Button
 512 |                     label="Acc"
 513 |                     size="lg"
 514 |                     variant="ghost"
 515 |                     width="100%"
 516 |                     onClick={() => navigate("/account")()}
 517 |                   >
 518 |                     <VStack gap={0} align="center">
 519 |                       <span
 520 |                         style={{
 521 |                           display: "inline-flex",
 522 |                           alignItems: "center",
 523 |                           justifyContent: "center",
 524 |                           width: "3.5rem",
 525 |                           height: "2rem",
 526 |                           borderRadius: "var(--radius-full)",
 527 |                           background: route === "/account" ? "var(--color-accent)" : "transparent",
 528 |                           color: route === "/account" ? "var(--color-on-accent)" : "inherit",
 529 |                         }}
 530 |                       >
 531 |                         <SvgIcon name="account" />
 532 |                       </span>
 533 |                       <Text type="supporting" {...(route === "/account" ? { weight: "bold" as const } : {})}>Acc</Text>
 534 |                     </VStack>
 535 |                   </Button>
 536 |                 </Grid>
 537 |               </nav>
 538 |             </VStack>
 539 |           </LayoutFooter>
 540 |         }
 541 |       >
 542 |         <LayoutContent>
 543 |           <VStack gap={4}>
 544 |             <Feedback message={globalError} isError />
 545 |             {route === "/bill" && (
 546 |               <BillScreen api={api} products={products} cart={cart} heldBills={heldBills} customers={customers}
 547 |                 refresh={refresh} lastInvoice={lastInvoice} storeSettings={storeSettings}
 548 |                 onCheckout={() => setCheckoutOpen(true)}
 549 |                 onNewBill={() => setLastInvoice(null)}
 550 |                 onOpenHistory={() => navigate("/history")()}
 551 |                 license={license} onLicenseChange={setLicense} onRefreshLicense={refreshLicense}
 552 |                 settingsOpen={settingsOpen} checkoutOpen={checkoutOpen} isMobile={isMobile} />
 553 |             )}
 554 |             {route === "/history" && (
 555 |               <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} />
 556 |             )}
 557 |             {route === "/inventory" && (
 558 |               <InventoryScreen api={api} products={products} refresh={refresh} isMobile={isMobile} />
 559 |             )}
 560 |             {route === "/insights" && (
 561 |               <InsightsScreen products={products} insights={insights} summary={insightsSummary} />
 562 |             )}
 563 |             {route === "/customers" && (
 564 |               <CustomersScreen api={api} customers={customers} refresh={refresh} isMobile={isMobile} />
 565 |             )}
 566 |             {route === "/dashboard" && (
 567 |               <DashboardScreen api={api} license={license} onOpenAccount={() => navigate("/account")()} onOpenSuppliers={() => navigate("/suppliers")()} />
 568 |             )}
 569 |             {route === "/account" && (
 570 |               <AccountPage
 571 |                 api={api} settings={storeSettings} summary={insightsSummary}
 572 |                 onOpenSettings={() => setSettingsOpen(true)}
 573 |                 onOpenInsights={() => navigate("/insights")()}
 574 |                 onOpenDashboard={() => navigate("/dashboard")()}
 575 |                 onSaved={() => void refresh()}
 576 |                 license={license} onLicenseChange={setLicense} onRefreshLicense={refreshLicense}
 577 |               />
 578 |             )}
 579 |             {route === "/suppliers" && (
 580 |               <SuppliersScreen api={api} shopName={shopName} />
 581 |             )}
 582 |           </VStack>
 583 |         </LayoutContent>
 584 |       </Layout>
 585 |       <CheckoutSheet
 586 |         api={api} products={products} cart={cart} customers={customers} storeSettings={storeSettings}
 587 |         onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
 588 |         isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
 589 |         onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
 590 |         refresh={refresh}
 591 |       />
 592 |       <StoreSettingsSheet
 593 |         api={api} settings={storeSettings}
 594 |         isOpen={settingsOpen} onOpenChange={setSettingsOpen}
 595 |         onSaved={() => void refresh()} isMobile={isMobile}
 596 |       />
 597 |     </AppShell>
 598 |     </>
 599 |   );
 600 | }
 601 | 
 602 | function useAction() {
 603 |   const [error, setError] = useState("");
 604 |   const [notice, setNotice] = useState("");
 605 |   const run = useCallback(async <T,>(action: () => Promise<Result<T>>, success?: string): Promise<Result<T> | null> => {
 606 |     const res = await action();
 607 |     if (res.ok) { setError(""); if (success) setNotice(success); return res; }
 608 |     setNotice(""); setError(res.error.message); return res;
 609 |   }, []);
 610 |   return { error, notice, setError, setNotice, run };
 611 | }
 612 | 
 613 | // Receipt payment line only (§3.2): 'credit_khata' renders "Credit-Khata"; all other modes render unchanged.
 614 | const paymentLabel = (m: string) => (m === "credit_khata" ? "Credit-Khata" : m);
 615 | 
 616 | function Receipt({ invoice, products, storeSettings, onNewBill, hideShareOnWhatsApp, customerName }: {
 617 |   invoice: Invoice; products: Product[]; storeSettings?: StoreSettings | null;
 618 |   onNewBill?: () => void;
 619 |   hideShareOnWhatsApp?: boolean;
 620 |   customerName?: string;
 621 | }) {
 622 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 623 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 624 |   const [receiptPng, setReceiptPng] = useState("");
 625 | 
 626 |   const shareOnWhatsApp = async () => {
 627 |     const pngDataUrl = await renderReceiptPng(invoice, products, shopName, storeSettings?.gstin).catch(() => "");
 628 |     if (!pngDataUrl) return;
 629 |     setReceiptPng(pngDataUrl);
 630 |     const text = buildReceiptText(invoice, products, shopName, storeSettings?.gstin);
 631 |     await sharePngOnWhatsApp(pngDataUrl, `receipt-${invoice.invoiceNo}.png`, text);
 632 |   };
 633 |   const breakup = computeGstBreakup(invoice.totalPaise, invoice.roundOffPaise, invoice.cgstPaise, invoice.sgstPaise, storeSettings?.gstin);
 634 |   const logoUrl = storeSettings?.shopLogoDataUrl && storeSettings.shopLogoDataUrl.startsWith("data:image/") ? storeSettings.shopLogoDataUrl : null;
 635 |   const showQr = invoice.paymentMode !== "cash" && !!storeSettings?.upiId?.trim();
 636 | 
 637 |   return (
 638 |     <Card padding={3}>
 639 |       <VStack gap={1}>
 640 |         <Heading level={3} id="receipt-heading" tabIndex={-1}>58mm Thermal Receipt</Heading>
 641 |         <Badge label={invoice.paymentMode === "credit_khata" ? "On Khata" : "Paid"}
 642 |           variant={invoice.paymentMode === "credit_khata" ? "warning" : "success"} />
 643 |         {logoUrl && (
 644 |           <Thumbnail src={logoUrl} alt="Shop logo" label="Shop logo" style={{ width: "6rem", height: "6rem" }} />
 645 |         )}
 646 |         <Text type="body" display="block" weight="bold">{shopName}</Text>
 647 |         {storeSettings?.phone?.trim() && <Text type="body" display="block">{storeSettings.phone}</Text>}
 648 |         {storeSettings?.address?.trim() && <Text type="body" display="block">{storeSettings.address}</Text>}
 649 |         {storeSettings?.gstin?.trim() && <Text type="body" display="block">{`GSTIN ${storeSettings.gstin.trim()}`}</Text>}
 650 |         <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
 651 |         <Text type="body" display="block">{`Date ${fmtDateTime(invoice.createdAt)}`}</Text>
 652 |         {invoice.paymentMode === "credit_khata" && customerName?.trim() && (
 653 |           <Text type="body" display="block">{customerName}</Text>
 654 |         )}
 655 |         {invoice.items.map((item) => (
 656 |           <Text key={item.productId} type="code" display="block">
 657 |             {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
 658 |           </Text>
 659 |         ))}
 660 |         <Text type="code" display="block" justify="end">{`Subtotal  ${fmt(invoice.subtotalPaise)}`}</Text>
 661 |         {breakup && (
 662 |           <>
 663 |             <Text type="code" display="block" justify="end">{`Taxable Value  ${fmt(breakup.taxablePaise)}`}</Text>
 664 |             <Text type="code" display="block" justify="end">{`CGST  ${fmt(breakup.cgstPaise)}`}</Text>
 665 |             <Text type="code" display="block" justify="end">{`SGST  ${fmt(breakup.sgstPaise)}`}</Text>
 666 |           </>
 667 |         )}
 668 |         <Text type="code" display="block" justify="end">{`Discount  ${fmt(invoice.discountPaise)}`}</Text>
 669 |         <Text type="code" display="block" justify="end">{`Round-off  ${fmtSigned(invoice.roundOffPaise)}`}</Text>
 670 |         <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
 671 |         <Text type="code" display="block" justify="end">{`Payment  ${paymentLabel(invoice.paymentMode)}`}</Text>
 672 |         {showQr && storeSettings?.upiId && (
 673 |           <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
 674 |         )}
 675 |         {receiptPng && (
 676 |           <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
 677 |         )}
 678 |         <HStack gap={2} wrap="wrap">
 679 |           {!hideShareOnWhatsApp && (
 680 |             <Button label="Share on WhatsApp" variant="secondary" size="lg"
 681 |               icon={<SvgIcon name="message" />} onClick={() => void shareOnWhatsApp()} />
 682 |           )}
 683 |           {onNewBill && (
 684 |             <Button label="New Bill" variant="primary" size="lg" icon={<SvgIcon name="check" />} onClick={onNewBill} />
 685 |           )}
 686 |         </HStack>
 687 |       </VStack>
 688 |     </Card>
 689 |   );
 690 | }
 691 | 
 692 | function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }: {
 693 |   api: PosApi; settings: StoreSettings | null;
 694 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSaved: () => void;
 695 |   isMobile: boolean;
 696 | }) {
 697 |   const [shopName, setShopName] = useState("");
 698 |   const [upiId, setUpiId] = useState("");
 699 |   const [phone, setPhone] = useState("");
 700 |   const [address, setAddress] = useState("");
 701 |   const [gstin, setGstin] = useState("");
 702 |   const [hardware, setHardware] = useState<StoreSettingsHardware>({
 703 |     printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
 704 |   });
 705 |   const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
 706 |   const [scannerTestValue, setScannerTestValue] = useState("");
 707 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
 708 |   const [shopLogoDataUrl, setShopLogoDataUrl] = useState("");
 709 |   const [logoFile, setLogoFile] = useState<File | null>(null);
 710 |   const [invoicePrefix, setInvoicePrefix] = useState("");
 711 |   const [maxHeldBills, setMaxHeldBills] = useState(3);
 712 |   const { currentTheme, toggleTheme } = usePosTheme();
 713 |   const { error, notice, setError, run } = useAction();
 714 | 
 715 |   // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
 716 |   useHidScanner({
 717 |     enabled: isOpen && !isMobile,
 718 |     onScan: (code) => setScannerTestValue(code),
 719 |   });
 720 | 
 721 |   useEffect(() => {
 722 |     if (isOpen && settings) {
 723 |       setShopName(settings.shopName);
 724 |       setUpiId(settings.upiId ?? "");
 725 |       setPhone(settings.phone ?? "");
 726 |       setAddress(settings.address ?? "");
 727 |       setGstin(settings.gstin ?? "");
 728 |       setHardware(settings.hardware);
 729 |       setRoundOffMode(coerceRoundOffMode(settings.roundOffMode));
 730 |       setShopLogoDataUrl(settings.shopLogoDataUrl ?? "");
 731 |       setInvoicePrefix(settings.invoicePrefix);
 732 |       setMaxHeldBills(settings.maxHeldBills ?? settings.max_held_bills ?? 3);
 733 |       setError("");
 734 |     }
 735 |   }, [isOpen, settings, setError]);
 736 | 
 737 |   const refreshPrinters = async () => {
 738 |     const res = await api.listPrinters();
 739 |     if (res.ok) setPrinters(res.value); else setError(res.error.message);
 740 |   };
 741 | 
 742 |   const upiReady = upiId.trim() !== "";
 743 | 
 744 |   return (
 745 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
 746 |       <VStack gap={3}>
 747 |         <Heading level={2}>Store Settings</Heading>
 748 |         <Feedback message={error} isError />
 749 |         <Feedback message={notice} />
 750 |         <TextInput label="Shop name" value={shopName} onChange={(v) => setShopName(v)} />
 751 |         <TextInput label="UPI ID (VPA)" placeholder="shop@okbank" value={upiId} onChange={(v) => setUpiId(v)} />
 752 |         <Badge
 753 |           label={upiReady ? "Dynamic UPI QR active" : "UPI QR needs setup"}
 754 |           variant={upiReady ? "success" : "warning"}
 755 |         />
 756 |         <TextInput label="Phone" value={phone} onChange={(v) => setPhone(v)} />
 757 |         <TextInput label="Address" value={address} onChange={(v) => setAddress(v)} />
 758 |         <TextInput label="GSTIN" value={gstin} onChange={(v) => setGstin(v)} />
 759 |         <TextInput label="Invoice Prefix" value={invoicePrefix} onChange={setInvoicePrefix} />
 760 |         <Text type="supporting">{`Preview: ${formatInvoiceNo(normalizeStoredInvoicePrefix(invoicePrefix), fyScopeKeyFromUtcMs(Date.now()), 1)}`}</Text>
 761 |         <Selector label="Theme" options={[
 762 |           { value: "stone", label: "Stone" },
 763 |           { value: "y2k", label: "Y2K" },
 764 |         ]} value={currentTheme} onChange={(v) => {
 765 |           const next = v === "y2k" ? "y2k" : "stone";
 766 |           if (next !== currentTheme) toggleTheme();
 767 |         }} />
 768 |         <Selector label="Rounding mode" options={[
 769 |           { value: "customer", label: "Customer-Favored" },
 770 |           { value: "shop", label: "Shop-Favored" },
 771 |         ]} value={roundOffMode} onChange={(v) => setRoundOffMode((v as RoundOffMode | null) ?? "customer")} />
 772 |         <TextInput label="Shop logo data URL" value={shopLogoDataUrl} onChange={setShopLogoDataUrl} placeholder="data:image/png;base64,..." />
 773 |         <HStack gap={2} vAlign="center">
 774 |           <SvgIcon name="camera" />
 775 |           <FileInput label="Shop logo upload" accept="image/*" maxSize={5242880}
 776 |             value={logoFile}
 777 |             onChange={async (files) => {
 778 |               const f = Array.isArray(files) ? files[0] ?? null : files;
 779 |               setLogoFile(f);
 780 |               if (f) {
 781 |                 try { setShopLogoDataUrl(await resizeImageToWebp(f)); }
 782 |                 catch { setError("Could not read that image"); }
 783 |               }
 784 |             }} />
 785 |         </HStack>
 786 |         {shopLogoDataUrl.startsWith("data:image/") && (
 787 |           <Thumbnail src={shopLogoDataUrl} alt="Shop logo preview" label="Shop logo preview" style={{ width: "6rem", height: "6rem" }} />
 788 |         )}
 789 |         <Selector label="Max held bills" options={Array.from({ length: 10 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))}
 790 |           value={String(maxHeldBills)} onChange={(v) => setMaxHeldBills(Math.min(10, Math.max(1, Number(v) || 3)))} />
 791 |         <Text type="supporting">Display preference only (1–10, default 3); the Held Bills strip always caps at 3.</Text>
 792 |         {settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress && (
 793 |           <HStack gap={2} vAlign="center" wrap="wrap">
 794 |             <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
 795 |             <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
 796 |               const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
 797 |               if (res?.ok) onSaved();
 798 |             }} />
 799 |           </HStack>
 800 |         )}
 801 |         <Section>
 802 |           <VStack gap={3}>
 803 |             <Heading level={2}>Counter Hardware</Heading>
 804 |             <Selector
 805 |               label="Paper Width"
 806 |               options={[
 807 |                 { value: "58", label: "58mm (32 chars)" },
 808 |                 { value: "80", label: "80mm (48 chars)" },
 809 |               ]}
 810 |               value={String(hardware.paperWidth)}
 811 |               onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
 812 |             />
 813 |             <HStack gap={2} wrap="wrap" vAlign="center">
 814 |               <Text type="label">Printer</Text>
 815 |               <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
 816 |             </HStack>
 817 |             {printers.length === 0 && (
 818 |               <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
 819 |             )}
 820 |             <List hasDividers>
 821 |               {printers.map((p) => (
 822 |                 <ListItem key={p.id} label={p.name}
 823 |                   description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
 824 |                   endContent={
 825 |                     <Button
 826 |                       label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
 827 |                       size="lg"
 828 |                       variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
 829 |                       onClick={() => setHardware({
 830 |                         ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
 831 |                       })}
 832 |                     />
 833 |                   } />
 834 |               ))}
 835 |             </List>
 836 |             <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
 837 |               const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
 838 |               if (saved?.ok) {
 839 |                 onSaved();
 840 |                 const test = await api.printTestReceipt();
 841 |                 if (!test.ok) setError(test.error.message);
 842 |                 else if (!test.value.success) setError(test.value.message ?? "Test print failed");
 843 |                 else setError("");
 844 |               }
 845 |             }} />
 846 |             <HStack gap={2} vAlign="center" wrap="wrap">
 847 |               <Text type="label">Auto-Print on Checkout</Text>
 848 |               <Button
 849 |                 label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
 850 |                 variant={hardware.autoPrint ? 'primary' : 'ghost'}
 851 |                 size="lg"
 852 |                 onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
 853 |               />
 854 |             </HStack>
 855 |             <VStack gap={1}>
 856 |               <Text type="label">Desktop Scanner Test</Text>
 857 |               <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
 858 |               <Text type="body" color="secondary">
 859 |                 {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
 860 |               </Text>
 861 |             </VStack>
 862 |           </VStack>
 863 |         </Section>
 864 |         <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
 865 |           const res = await run(() => api.updateStoreSettings({
 866 |             shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware, roundOffMode, invoicePrefix, maxHeldBills,
 867 |             shopLogoDataUrl: shopLogoDataUrl.trim() === "" ? null : shopLogoDataUrl.trim(),
 868 |           }), "Settings saved");
 869 |           if (res?.ok) { onSaved(); onOpenChange(false); }
 870 |         }} />
 871 |       </VStack>
 872 |     </BottomSheet>
 873 |   );
 874 | }
 875 | 
 876 | function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill, onOpenHistory, license, onLicenseChange, onRefreshLicense, settingsOpen, checkoutOpen, isMobile }: {
 877 |   api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
 878 |   customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
 879 |   storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
 880 |   onOpenHistory: () => void; license: LicenseCheckResult | null;
 881 |   onLicenseChange: (license: LicenseCheckResult) => void;
 882 |   onRefreshLicense: () => Promise<void>;
 883 |   settingsOpen: boolean; checkoutOpen: boolean; isMobile: boolean;
 884 | }) {
 885 |   const [query, setQuery] = useState("");
 886 |   const [searchDismissed, setSearchDismissed] = useState(false);
 887 |   const [isScanning, setIsScanning] = useState(false);
 888 |   const [variantModalOpenState, setVariantModalOpen] = useState(false);
 889 |   const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
 890 |   const [fractionalItem, setFractionalItem] = useState<CartItem | null>(null);
 891 |   const [fractionalQty, setFractionalQty] = useState("");
 892 |   const [licenseKeyInput, setLicenseKeyInput] = useState("");
 893 |   const [licenseError, setLicenseError] = useState("");
 894 |   const [verifyingLicense, setVerifyingLicense] = useState(false);
 895 |   const [historyOpen, setHistoryOpen] = useState(false);
 896 |   const { error, notice, setError, run } = useAction();
 897 |   const searchRef = useRef<HTMLInputElement | null>(null);
 898 |   const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
 899 |   const results = products.filter((p) =>
 900 |     p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
 901 |   const totals = previewInvoiceTotals(cart, products);
 902 | 
 903 |   const addAndRefocus = async (productId: string, batchId?: string | null) => {
 904 |     const res = await run(() => api.addToCart(productId, 1, batchId));
 905 |     if (res?.ok) {
 906 |       setQuery("");
 907 |       await refresh();
 908 |       searchRef.current?.focus();
 909 |     }
 910 |   };
 911 | 
 912 |   const handleScan = async (code: string) => {
 913 |     const res = await api.resolveScanCode(code);
 914 |     if (!res.ok) { setError(res.error.message); return; }
 915 |     setError("");
 916 |     switch (res.value.type) {
 917 |       case 'batch':
 918 |         await addAndRefocus(res.value.productId, res.value.batchId);
 919 |         break;
 920 |       case 'product':
 921 |         await addAndRefocus(res.value.productId);
 922 |         break;
 923 |       case 'variant':
 924 |         setVariantProducts(res.value.products);
 925 |         setVariantModalOpen(true);
 926 |         break;
 927 |       case 'not_found':
 928 |         setError(`No item found for code ${res.value.code}`);
 929 |         break;
 930 |     }
 931 |   };
 932 | 
 933 |   // HID wedge is gated OFF whenever any sheet/modal is open (D16) or the
 934 |   // render-time license gate blocks billing (b-10 D2).
 935 |   useHidScanner({
 936 |     enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen && license?.status === "valid",
 937 |     minBurstChars: 4,
 938 |     maxInterKeystrokeMs: 45,
 939 |     onScan: (code) => { void handleScan(code); },
 940 |   });
 941 | 
 942 |   const startMobileScan = async () => {
 943 |     // Desktop: HID wedge is primary; the button resolves the typed code
 944 |     // (preserves the typed-search scan path). Non-Tauri (mock/web) also
 945 |     // falls back to the typed code since no camera plugin is available.
 946 |     const inTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
 947 |     if (!isMobile || !inTauri) {
 948 |       await scanCode();
 949 |       return;
 950 |     }
 951 |     setIsScanning(true);
 952 |     document.documentElement.classList.add('scanning');
 953 |     document.body.classList.add('scanning');
 954 |     try {
 955 |       const result = await scan({
 956 |         windowed: true,
 957 |         formats: [Format.QRCode, Format.EAN13, Format.EAN8, Format.Code128, Format.UPC_A],
 958 |       });
 959 |       if (result?.content) await handleScan(result.content);
 960 |     } catch (err: unknown) {
 961 |       const msg = err instanceof Error ? err.message : String(err);
 962 |       if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
 963 |     } finally {
 964 |       document.documentElement.classList.remove('scanning');
 965 |       document.body.classList.remove('scanning');
 966 |       setIsScanning(false);
 967 |     }
 968 |   };
 969 | 
 970 |   const stopMobileScan = async () => {
 971 |     try { await cancel(); }
 972 |     catch { /* already closed */ }
 973 |     finally {
 974 |       document.documentElement.classList.remove('scanning');
 975 |       document.body.classList.remove('scanning');
 976 |       setIsScanning(false);
 977 |     }
 978 |   };
 979 | 
 980 |   // Scan: resolve typed/scanned code (batch QR, factory barcode, or SKU);
 981 |   // with an empty query, simulate a scan of the first search result.
 982 |   const scanCode = async () => {
 983 |     const code = query.trim();
 984 |     if (code !== "") {
 985 |       await handleScan(code);
 986 |       return;
 987 |     }
 988 |     const first = results[0] ?? products[0];
 989 |     if (first) void addAndRefocus(first.id);
 990 |   };
 991 | 
 992 |   const nextHoldLabel = () => {
 993 |     let n = heldBills.length + 1;
 994 |     let label = `Held ${n}`;
 995 |     while (heldBills.some((b) => b.label === label)) { n += 1; label = `Held ${n}`; }
 996 |     return label;
 997 |   };
 998 | 
 999 |   const changeQty = async (item: CartItem, delta: number) => {
1000 |     const product = productById.get(item.productId);
1001 |     const step = product ? stepFor(product.unit) : 1;
1002 |     const next = Math.round((item.qty + delta * step) * 1000) / 1000;
1003 |     if (next <= 0) { await run(() => api.removeCartItem(item.productId)); }
1004 |     else { await run(() => api.updateCartItem(item.productId, next)); }
1005 |     await refresh();
1006 |   };
1007 | 
1008 |   const activateLicense = async () => {
1009 |     setLicenseError("");
1010 |     setVerifyingLicense(true);
1011 |     const res = await api.licenseVerify(licenseKeyInput.trim());
1012 |     setVerifyingLicense(false);
1013 |     if (!res.ok) { setLicenseError(res.error.message); return; }
1014 |     onLicenseChange(res.value);
1015 |     if (res.value.status === "valid") setLicenseKeyInput("");
1016 |   };
1017 | 
1018 |   const billingHeader = (
1019 |     <HStack gap={2} justify="between" vAlign="center">
1020 |       <Heading level={1}>Billing</Heading>
1021 |       <Button label="History" size="lg" variant="secondary" icon={<SvgIcon name="history" />} onClick={() => setHistoryOpen(true)}>History</Button>
1022 |     </HStack>
1023 |   );
1024 | 
1025 |   const historyDrawer = (
1026 |     <Drawer isOpen={historyOpen} onOpenChange={setHistoryOpen} label="Bill history" padding={4} side="end">
1027 |       <VStack gap={3}>
1028 |         <HStack gap={2} justify="between" vAlign="center">
1029 |           <Heading level={2}>Bill history</Heading>
1030 |           <Button label="Close history" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1031 |             onClick={() => setHistoryOpen(false)} />
1032 |         </HStack>
1033 |         <Button label="Open History page" size="lg" variant="secondary"
1034 |           onClick={() => { setHistoryOpen(false); onOpenHistory(); }} />
1035 |         <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} />
1036 |       </VStack>
1037 |     </Drawer>
1038 |   );
1039 | 
1040 |   // b-10 D2/D5/D6: render-time gate on /bill. Missing -> neutral key entry;
1041 |   // expired / rollback -> neutral notice only. Never a route redirect.
1042 |   if (license === null) {
1043 |     return (
1044 |       <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
1045 |         {billingHeader}
1046 |         <Text type="body" color="secondary">Checking license…</Text>
1047 |         {historyDrawer}
1048 |       </VStack>
1049 |     );
1050 |   }
1051 |   if (license.status !== "valid") {
1052 |     const isMissing = license.status === "missing";
1053 |     const message = license.status === "clock_rollback"
1054 |       ? LICENSE_MSG_CLOCK_ROLLBACK
1055 |       : license.status === "expired"
1056 |         ? LICENSE_MSG_EXPIRED
1057 |         : LICENSE_MSG_ENTITLEMENT_REQUIRED;
1058 |     return (
1059 |       <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
1060 |         {billingHeader}
1061 |         <Section>
1062 |           <VStack gap={3}>
1063 |             {isMissing ? (
1064 |               <>
1065 |                 <Heading level={2}>Enter your license key</Heading>
1066 |                 <Text type="body" display="block">{message}</Text>
1067 |                 <TextInput label="License key" value={licenseKeyInput}
1068 |                   onChange={(v) => { setLicenseKeyInput(v); setLicenseError(""); }} />
1069 |                 {licenseError && <Feedback message={licenseError} isError />}
1070 |                 <Button label="Activate license" variant="primary" size="lg"
1071 |                   isDisabled={verifyingLicense || licenseKeyInput.trim() === ""}
1072 |                   onClick={() => void activateLicense()} />
1073 |               </>
1074 |             ) : (
1075 |               <>
1076 |                 <Heading level={2}>{license.status === "clock_rollback" ? "License check blocked" : "License expired"}</Heading>
1077 |                 <Text type="body" display="block">{message}</Text>
1078 |                 <Button label="Retry license check" variant="secondary" size="lg"
1079 |                   onClick={() => void onRefreshLicense()} />
1080 |               </>
1081 |             )}
1082 |           </VStack>
1083 |         </Section>
1084 |         {historyDrawer}
1085 |       </VStack>
1086 |     );
1087 |   }
1088 | 
1089 |   return (
1090 |     <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
1091 |       {billingHeader}
1092 |       <Feedback message={error} isError />
1093 |       <Feedback message={notice} />
1094 |       {lastInvoice && (
1095 |         <Receipt invoice={lastInvoice} products={products} storeSettings={storeSettings}
1096 |           customerName={customers.find((c) => c.id === lastInvoice.customerId)?.name}
1097 |           onNewBill={() => { setQuery(""); onNewBill?.(); }} />
1098 |       )}
1099 |       <Section>
1100 |         <VStack gap={3}>
1101 |           <Heading level={2}>Cart</Heading>
1102 |           {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
1103 |           <List hasDividers>
1104 |             {cart.map((item) => {
1105 |               const p = productById.get(item.productId);
1106 |               const overStock = p !== undefined && item.qty > p.stockQty;
1107 |               const isFractional = p?.unit === "kg" || p?.unit === "g" || p?.unit === "ltr";
1108 |               return (
1109 |                 <ListItem key={item.productId}
1110 |                   label={p?.name ?? item.productId}
1111 |                   description={`${item.qty} ${p?.unit ?? ""} • ${fmt(lineGrossPaise(item))}`}
1112 |                   endContent={
1113 |                     <VStack gap={1} align="end">
1114 |                       {overStock && (
1115 |                         <Badge label={p.stockQty <= 0 ? "0 in stock" : `Only ${p.stockQty} left`} variant={p.stockQty <= 0 ? "error" : "warning"} />
1116 |                       )}
1117 |                       <HStack gap={1} vAlign="center">
1118 |                         <HStack gap={0} vAlign="center" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-element)" }}>
1119 |                           <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
1120 |                           {isFractional ? (
1121 |                             <Button label={`Edit quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => { setFractionalItem(item); setFractionalQty(String(item.qty)); }}>{String(item.qty)}</Button>
1122 |                           ) : (
1123 |                             <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
1124 |                           )}
1125 |                           <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
1126 |                         </HStack>
1127 |                         <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" isIconOnly
1128 |                           icon={<SvgIcon name="trash" />}
1129 |                           onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }} />
1130 |                       </HStack>
1131 |                     </VStack>
1132 |                   } />
1133 |               );
1134 |             })}
1135 |           </List>
1136 |           <Text type="large" weight="bold" hasTabularNumbers>{`Total ${fmt(totals.totalPaise)}`}</Text>
1137 |         </VStack>
1138 |       </Section>
1139 |       <VStack gap={4} style={{ position: "sticky", bottom: 0, zIndex: 2, background: "var(--color-background-body)" }}>
1140 |         <Section>
1141 |           <VStack gap={3}>
1142 |             <Heading level={2}>{`Held Bills (${heldBills.length}/${MAX_HELD_BILLS})`}</Heading>
1143 |             <HStack gap={2} wrap="wrap" aria-label="Held bills">
1144 |               <Button label="Active bill" size="lg" variant="primary">Active</Button>
1145 |               {heldBills.map((b) => (
1146 |                 <Button key={b.id} label={`Switch to held bill ${b.label}`} size="lg" variant="secondary"
1147 |                   icon={<SvgIcon name="pause" />}
1148 |                   onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
1149 |                   {`Held ${b.label}`}
1150 |                 </Button>
1151 |               ))}
1152 |               <Button label="Hold bill" size="lg" variant="ghost" icon={<SvgIcon name="pause" />}
1153 |                 onClick={async () => {
1154 |                   const res = await run(() => api.holdBill(nextHoldLabel()), "Bill held");
1155 |                   if (res?.ok) await refresh();
1156 |                 }}>
1157 |                 + Hold
1158 |               </Button>
1159 |             </HStack>
1160 |             <List hasDividers>
1161 |               {heldBills.map((b) => (
1162 |                 <ListItem key={b.id} label={b.label}
1163 |                   description={`${b.items.length} lines • ${customers.find((c) => c.id === b.customerId)?.name ?? "Walk-in"}`}
1164 |                   endContent={
1165 |                     <HStack gap={1} vAlign="center">
1166 |                       <Badge label="Held" variant="warning" />
1167 |                       <Button label={`Recall ${b.label}`} size="lg" onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>Recall</Button>
1168 |                       <Button label={`Delete held bill ${b.label}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.deleteHeldBill(b.id)); await refresh(); }}>Delete</Button>
1169 |                     </HStack>
1170 |                   } />
1171 |               ))}
1172 |             </List>
1173 |           </VStack>
1174 |         </Section>
1175 |         <Section>
1176 |           <VStack gap={3}>
1177 |             <HStack gap={2} vAlign="center" wrap="wrap">
1178 |               <Popover
1179 |                 label="Product search results"
1180 |                 placement="above"
1181 |                 alignment="start"
1182 |                 hasLightDismiss
1183 |                 hasEscapeDismiss
1184 |                 hasCloseButton={false}
1185 |                 hasAutoFocus={false}
1186 |                 width="auto"
1187 |                 padding={2}
1188 |                 isOpen={query.trim() !== "" && results.length > 0 && !searchDismissed}
1189 |                 onOpenChange={(o) => setSearchDismissed(!o)}
1190 |                 content={
1191 |                   <VStack gap={1} width="auto">
1192 |                     <List hasDividers>
1193 |                       {results.slice(0, 4).map((p) => (
1194 |                         <ListItem key={p.id} label={p.name} data-testid="autocomplete-row"
1195 |                           description={<Text type="supporting" hasTabularNumbers>{`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}</Text>}
1196 |                           startContent={
1197 |                             <Thumbnail
1198 |                               src={productImageSrc(p)}
1199 |                               alt={`${p.name} photo`} label={p.name} style={{ width: "2.8rem", height: "2.8rem" }}
1200 |                             />
1201 |                           }
1202 |                           endContent={<Button label={`Add ${p.name}`} size="lg" variant="secondary" onClick={() => void addAndRefocus(p.id)}>+ Add</Button>} />
1203 |                       ))}
1204 |                     </List>
1205 |                     <Text type="supporting" color="secondary">{`Showing top ${Math.min(4, results.length)} of ${results.length} — type to narrow`}</Text>
1206 |                   </VStack>
1207 |                 }
1208 |               >
1209 |                 <HStack gap={1} vAlign="center">
1210 |                   <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
1211 |                     onChange={(v) => { setQuery(v); setSearchDismissed(false); }} ref={searchRef} />
1212 |                   <Button label="Show search results" size="lg" variant="ghost" isIconOnly
1213 |                     icon={<SvgIcon name="chevron-down" />} />
1214 |                 </HStack>
1215 |               </Popover>
1216 |               <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
1217 |                 icon={<SvgIcon name="scan" />} onClick={() => { void startMobileScan(); }} />
1218 |             </HStack>
1219 |           </VStack>
1220 |         </Section>
1221 |       </VStack>
1222 |       {isMobile && isScanning && (
1223 |         <VStack gap={3} padding={4} width="100%" height="100%"
1224 |           style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
1225 |           <Heading level={3}>Scanning</Heading>
1226 |           <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
1227 |           <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
1228 |         </VStack>
1229 |       )}
1230 |       <BottomSheet isOpen={fractionalItem !== null} onOpenChange={(o) => { if (!o) setFractionalItem(null); }} label="Edit quantity" padding={4}>
1231 |         <VStack gap={3}>
1232 |           <Heading level={2}>Edit quantity</Heading>
1233 |           <TextInput label="Quantity" inputMode="decimal" value={fractionalQty} onChange={setFractionalQty} />
1234 |           <Text type="body" color="secondary">Fractional quantities like 0.25, 0.5, 1.25 are supported for kg/g/ltr items.</Text>
1235 |           <Button label="Save quantity" variant="primary" size="lg" onClick={async () => {
1236 |             if (!fractionalItem) return;
1237 |             const qty = Number(fractionalQty);
1238 |             const res = await run(() => api.updateCartItem(fractionalItem.productId, qty));
1239 |             if (res?.ok) { setFractionalItem(null); await refresh(); }
1240 |           }} />
1241 |         </VStack>
1242 |       </BottomSheet>
1243 |       <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
1244 |         label="Select Variant" padding={4}>
1245 |         <VStack gap={2}>
1246 |           <Heading level={2}>Select Variant</Heading>
1247 |           <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
1248 |           <List hasDividers>
1249 |             {variantProducts.map((p) => (
1250 |               <ListItem key={p.productId} label={p.productName}
1251 |                 description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
1252 |                 endContent={
1253 |                   <Button label={`Add ${p.productName}`} size="lg"
1254 |                     onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
1255 |                 } />
1256 |             ))}
1257 |           </List>
1258 |         </VStack>
1259 |       </BottomSheet>
1260 |       {historyDrawer}
1261 |     </VStack>
1262 |   );
1263 | }
1264 | 
1265 | function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess, refresh }: {
1266 |   api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1267 |   onOpenSettings?: () => void;
1268 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
1269 |   refresh: () => Promise<void>;
1270 | }) {
1271 |   const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
1272 |   // "__walkin__" is the explicit Walk-in sentinel; undefined = no selection yet.
1273 |   // Submitted null/Walk-in is only ever the result of that explicit choice (§3.4).
1274 |   const [customerSelection, setCustomerSelection] = useState<string | undefined>(undefined);
1275 |   const [localCustomers, setLocalCustomers] = useState<Customer[]>(customers);
1276 |   useEffect(() => { setLocalCustomers(customers); }, [customers]);
1277 |   const [showAddCustomer, setShowAddCustomer] = useState(false);
1278 |   const [newCustomerName, setNewCustomerName] = useState("");
1279 |   const [newCustomerPhone, setNewCustomerPhone] = useState("");
1280 |   const [addCustomerError, setAddCustomerError] = useState("");
1281 |   const [customerError, setCustomerError] = useState("");
1282 |   const [customerQuery, setCustomerQuery] = useState("");
1283 |   const [discountError, setDiscountError] = useState("");
1284 |   const [discount, setDiscount] = useState("");
1285 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
1286 |   const { error, setError, run } = useAction();
1287 |   useEffect(() => {
1288 |     if (isOpen) setRoundOffMode(coerceRoundOffMode(storeSettings?.roundOffMode));
1289 |   }, [isOpen, storeSettings]);
1290 |   const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
1291 |   const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, 0, roundOffMode);
1292 |   const createCustomer = async () => {
1293 |     setAddCustomerError("");
1294 |     const res = await api.addCustomer({ name: newCustomerName, phone: newCustomerPhone });
1295 |     if (!res.ok) { setAddCustomerError(res.error.message); return; }
1296 |     setLocalCustomers((prev) => [...prev, res.value]);
1297 |     setCustomerSelection(res.value.id);
1298 |     setShowAddCustomer(false);
1299 |     setNewCustomerName("");
1300 |     setNewCustomerPhone("");
1301 |     await refresh();
1302 |   };
1303 | 
1304 |   const confirm = async () => {
1305 |     setError("");
1306 |     setCustomerError("");
1307 |     setDiscountError("");
1308 |     // §3.4 fail-closed: a submitted non-null customerId absent from a fresh
1309 |     // listCustomers() blocks checkout with inline not_found — never Walk-in.
1310 |     let submittedCustomerId: string | undefined;
1311 |     if (customerSelection && customerSelection !== "__walkin__") {
1312 |       const fresh = await api.listCustomers();
1313 |       const freshList = fresh.ok ? fresh.value : localCustomers;
1314 |       const found = freshList.find((c) => c.id === customerSelection);
1315 |       if (!found) {
1316 |         setCustomerError("Customer not found");
1317 |         return;
1318 |       }
1319 |       if (mode === "credit_khata" && found.creditBalancePaise < 0) {
1320 |         setCustomerError("Advance customers cannot use Khata");
1321 |         return;
1322 |       }
1323 |       submittedCustomerId = customerSelection;
1324 |     }
1325 |     if (discount.trim() !== "") {
1326 |       if (!Number.isSafeInteger(discountPaise) || discountPaise < 0) { setDiscountError("Enter valid discount"); return; }
1327 |       if (discountPaise > totals.subtotalPaise) { setDiscountError("Discount exceeds subtotal"); return; }
1328 |     }
1329 |     const res = await run(() => api.checkout({
1330 |       paymentMode: mode, discountPaise, roundOffPaise: 0, roundOffMode,
1331 |       ...(submittedCustomerId ? { customerId: submittedCustomerId } : {}),
1332 |     }));
1333 |     if (res?.ok) {
1334 |       onSuccess(res.value);
1335 |       onOpenChange(false);
1336 |       // Auto-scroll to receipt after state update (immediate confirmation).
1337 |       // Decision Option B: poll briefly (bounded: MAX_ATTEMPTS x 50ms) only
1338 |       // until the heading holds focus stably after the sheet closes, and
1339 |       // cancel IMMEDIATELY on any user pointer/key interaction so focus is
1340 |       // never stolen from e.g. Share on WhatsApp / New Bill taps within 1s.
1341 |       // #receipt-heading has tabIndex={-1} so .focus() works once mounted.
1342 |       const MAX_ATTEMPTS = 20;
1343 |       const STABLE_FOCUS_TICKS = 6;
1344 |       let attempts = 0;
1345 |       let scrolled = false;
1346 |       let stableFocusTicks = 0;
1347 |       let cancelled = false;
1348 |       let timer: ReturnType<typeof setTimeout> | null = null;
1349 |       const stopScroll = () => {
1350 |         cancelled = true;
1351 |         if (timer !== null) clearTimeout(timer);
1352 |         window.removeEventListener("pointerdown", stopScroll);
1353 |         window.removeEventListener("keydown", stopScroll);
1354 |       };
1355 |       window.addEventListener("pointerdown", stopScroll);
1356 |       window.addEventListener("keydown", stopScroll);
1357 |       const tryScroll = () => {
1358 |         if (cancelled) return;
1359 |         const el = document.getElementById("receipt-heading");
1360 |         if (el) {
1361 |           if (document.activeElement === el) {
1362 |             stableFocusTicks += 1;
1363 |             if (stableFocusTicks >= STABLE_FOCUS_TICKS) { stopScroll(); return; }
1364 |           } else {
1365 |             stableFocusTicks = 0;
1366 |           }
1367 |           if (!scrolled) {
1368 |             el.scrollIntoView({ behavior: "smooth", block: "start" });
1369 |             scrolled = true;
1370 |           }
1371 |           el.focus();
1372 |         }
1373 |         attempts += 1;
1374 |         if (attempts < MAX_ATTEMPTS) timer = setTimeout(tryScroll, 50);
1375 |         else stopScroll();
1376 |       };
1377 |       timer = setTimeout(tryScroll, 0);
1378 |     }
1379 |   };
1380 | 
1381 |   return (
1382 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Checkout" padding={4} height="tall">
1383 |       <VStack gap={3}>
1384 |         <Heading level={2}>Checkout</Heading>
1385 |         <Feedback message={error} isError />
1386 |         <HStack gap={2} wrap="wrap">
1387 |           <Button label="Cash" size="lg" variant={mode === "cash" ? "primary" : "secondary"} onClick={() => setMode("cash")} />
1388 |           <Button label="UPI" size="lg" variant={mode === "upi" ? "primary" : "secondary"} onClick={() => setMode("upi")} />
1389 |           <Button label="Credit-Khata" size="lg" variant={mode === "credit_khata" ? "primary" : "secondary"} onClick={() => setMode("credit_khata")} />
1390 |         </HStack>
1391 |         {mode !== "cash" && (
1392 |           storeSettings?.upiId ? (
1393 |             <UpiQrImage uri={buildUpiUri(storeSettings.upiId, storeSettings.shopName, totals.totalPaise, "Hal-Khata bill")} />
1394 |           ) : (
1395 |             <VStack gap={2}>
1396 |               <Text type="body" color="secondary">Add your UPI ID in Store Settings to show a dynamic QR code for this bill.</Text>
1397 |               {onOpenSettings && (
1398 |                 <Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings} />
1399 |               )}
1400 |             </VStack>
1401 |           )
1402 |         )}
1403 |         <TextInput label="Search customers" placeholder="Search customers" value={customerQuery}
1404 |           onChange={(v) => setCustomerQuery(v.trim().slice(0, 64))} />
1405 |         <HStack gap={2} vAlign="end" wrap="wrap">
1406 |           <Button label="Add new customer" size="lg" variant="secondary" onClick={() => { setShowAddCustomer((s) => !s); setAddCustomerError(""); }}>+ Add</Button>
1407 |           <Selector label="Customer" placeholder="Select customer" size="lg"
1408 |             options={[
1409 |               { value: "__walkin__", label: "Walk-in" },
1410 |               ...localCustomers
1411 |                 .filter((c) => customerQuery.trim() === "" || c.name.toLowerCase().includes(customerQuery.trim().toLowerCase()))
1412 |                 .map((c) => ({ value: c.id, label: `${c.name} — ${fmtBalance(c.creditBalancePaise)}` })),
1413 |             ]}
1414 |             value={customerSelection} onChange={(v) => { setCustomerSelection(v ?? undefined); setCustomerError(""); }} />
1415 |         </HStack>
1416 |         <Feedback message={customerError} isError />
1417 |         {showAddCustomer && (
1418 |           <VStack gap={2}>
1419 |             <TextInput label="New customer name" value={newCustomerName} onChange={setNewCustomerName} />
1420 |             <TextInput label="New customer phone" value={newCustomerPhone} onChange={setNewCustomerPhone} />
1421 |             <Feedback message={addCustomerError} isError />
1422 |             <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1423 |           </VStack>
1424 |         )}
1425 |         <TextInput label="Discount (₹)" value={discount} inputMode="decimal" onChange={(v) => { setDiscount(v); setDiscountError(""); }} />
1426 |         <Feedback message={discountError} isError />
1427 |         <SegmentedControl label="Rounding mode" size="lg" value={roundOffMode} onChange={(v) => setRoundOffMode(v as RoundOffMode)}>
1428 |           <SegmentedControlItem value="customer" label="Customer-Favored" />
1429 |           <SegmentedControlItem value="shop" label="Shop-Favored" />
1430 |         </SegmentedControl>
1431 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
1432 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Incl. CGST ${fmt(totals.cgstPaise)} • Incl. SGST ${fmt(totals.sgstPaise)}`}</Text>
1433 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Discount −${fmt(totals.discountPaise)}`}</Text>
1434 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Round-off ${fmtSigned(totals.roundOffPaise)}`}</Text>
1435 |         <Text type="large" weight="bold" hasTabularNumbers display="block" justify="end">{`Total ${fmt(totals.totalPaise)}`}</Text>
1436 |         <Button label="Confirm checkout" variant="primary" size="lg" onClick={() => void confirm()} />
1437 |       </VStack>
1438 |     </BottomSheet>
1439 |   );
1440 | }
1441 | 
1442 | interface ProductFormState {
1443 |   name: string; sku: string; unit: Unit; price: string; mrp: string; cost: string;
1444 |   gst: string; stock: string; low: string; barcode: string;
1445 | }
1446 | const emptyForm: ProductFormState = { name: "", sku: "", unit: "pcs", price: "", mrp: "", cost: "", gst: "0", stock: "0", low: "0", barcode: "" };
1447 | 
1448 | function InventoryScreen({ api, products, refresh, isMobile }: {
1449 |   api: PosApi; products: Product[]; refresh: () => Promise<void>; isMobile: boolean;
1450 | }) {
1451 |   const [query, setQuery] = useState("");
1452 |   const [formOpen, setFormOpen] = useState(false);
1453 |   const [editing, setEditing] = useState<Product | null>(null);
1454 |   const [form, setForm] = useState<ProductFormState>(emptyForm);
1455 |   const [restockProduct, setRestockProduct] = useState<Product | null>(null);
1456 |   const [restockQty, setRestockQty] = useState("");
1457 |   const [photoFile, setPhotoFile] = useState<File | null>(null);
1458 |   const [photoDataUrl, setPhotoDataUrl] = useState("");
1459 |   const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
1460 |   const [detailsBatches, setDetailsBatches] = useState<ProductBatch[]>([]);
1461 |   const [qrCodeText, setQrCodeText] = useState("");
1462 |   const [qrDataUrl, setQrDataUrl] = useState("");
1463 |   const [importOpen, setImportOpen] = useState(false);
1464 |   const [importText, setImportText] = useState("");
1465 |   const [importResult, setImportResult] = useState<ImportResult | null>(null);
1466 |   const { error, notice, setError, setNotice, run } = useAction();
1467 | 
1468 |   useEffect(() => {
1469 |     if (!qrCodeText) { setQrDataUrl(""); return; }
1470 |     let cancelled = false;
1471 |     void QRCode.toDataURL(qrCodeText, { margin: 1, width: 256 })
1472 |       .then((u) => { if (!cancelled) setQrDataUrl(u); })
1473 |       .catch(() => { if (!cancelled) setQrDataUrl(""); });
1474 |     return () => { cancelled = true; };
1475 |   }, [qrCodeText]);
1476 |   const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
1477 | 
1478 |   const openAdd = () => {
1479 |     setEditing(null); setForm(emptyForm); setError("");
1480 |     setPhotoFile(null); setPhotoDataUrl("");
1481 |     setFormOpen(true);
1482 |   };
1483 |   const openEdit = (p: Product) => {
1484 |     setEditing(p); setError("");
1485 |     setPhotoFile(null);
1486 |     setPhotoDataUrl(p.imagePath && p.imagePath.startsWith("data:") ? p.imagePath : "");
1487 |     setForm({ name: p.name, sku: p.sku, unit: p.unit, price: String(p.unitPricePaise / 100), mrp: String(p.mrpPaise / 100), cost: String(p.costPaise / 100), gst: String(p.gstRateBps), stock: String(p.stockQty), low: String(p.lowThreshold), barcode: p.barcode ?? "" });
1488 |     setFormOpen(true);
1489 |   };
1490 |   const previewSku = editing ? editing.sku : generateSku(form.name.trim() || "Item", products.length + 1);
1491 |   const save = async () => {
1492 |     const payload = {
1493 |       name: form.name, sku: previewSku, unit: form.unit,
1494 |       unitPricePaise: form.price.trim() === "" ? NaN : parseRupeesToPaise(form.price),
1495 |       mrpPaise: form.mrp.trim() === "" ? NaN : parseRupeesToPaise(form.mrp),
1496 |       costPaise: form.cost.trim() === "" ? NaN : parseRupeesToPaise(form.cost),
1497 |       gstRateBps: Number(form.gst) as Product["gstRateBps"],
1498 |       stockQty: Number(form.stock), lowThreshold: Number(form.low),
1499 |       imagePath: editing?.imagePath ?? null, barcode: form.barcode.trim() === "" ? null : form.barcode.trim(),
1500 |     };
1501 |     const res = editing
1502 |       ? await run(() => api.updateProduct(editing.id, payload), "Product saved")
1503 |       : await run(() => api.addProduct(payload), "Product added");
1504 |     if (res?.ok) {
1505 |       if (photoDataUrl) {
1506 |         const imgRes = await api.saveProductImage(res.value.id, photoDataUrl);
1507 |         if (!imgRes.ok) setError(imgRes.error.message);
1508 |       }
1509 |       setFormOpen(false); await refresh();
1510 |     }
1511 |   };
1512 | 
1513 |   const openDetails = async (p: Product) => {
1514 |     setDetailsProduct(p);
1515 |     setQrCodeText("");
1516 |     setError("");
1517 |     const res = await api.listProductBatches(p.id);
1518 |     if (res.ok) setDetailsBatches(res.value); else { setDetailsBatches([]); setError(res.error.message); }
1519 |   };
1520 | 
1521 |   // Live import dry-run preview via the unified client parser (b-03.1 D7).
1522 |   const importParse = parseImportInput(importText);
1523 |   const importPreview = importParse.ok ? importParse.preview : null;
1524 |   // Valid preview entries keep their ORIGINAL row index: the backend only
1525 |   // receives the valid subset, so its error indices are relative to this
1526 |   // array and must map back via validEntries[e.index].index.
1527 |   const validEntries = importPreview
1528 |     ? importPreview.rows.filter((r) => r.valid && r.product)
1529 |     : [];
1530 |   const validImportRows: ImportProduct[] = validEntries.map((r) => r.product as ImportProduct);
1531 | 
1532 |   return (
1533 |     <VStack gap={4} style={{ paddingTop: "var(--spacing-4)" }}>
1534 |       <Heading level={1}>Inventory</Heading>
1535 |       <Feedback message={error} isError />
1536 |       <Feedback message={notice} />
1537 |       <Section>
1538 |         <VStack gap={3} padding={2}>
1539 |           <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
1540 |           <HStack gap={2} wrap="wrap">
1541 |             <Button label="Add product" variant="primary" size="lg" onClick={openAdd}>+ Add</Button>
1542 |             <Button label="Import JSON" variant="secondary" size="lg" icon={<SvgIcon name="file" />}
1543 |               onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
1544 |           </HStack>
1545 |         </VStack>
1546 |       </Section>
1547 |       {isMobile ? (
1548 |         <VStack gap={2}>
1549 |           {filtered.map((p) => {
1550 |             const b = stockBadge(p);
1551 |             return (
1552 |               <Card key={p.id} padding={3}>
1553 |                 <VStack gap={2}>
1554 |                   <HStack gap={2} justify="between" vAlign="center">
1555 |                     <VStack gap={0}>
1556 |                       <Text type="large" weight="bold" display="block">{p.name}</Text>
1557 |                       <Text type="supporting" hasTabularNumbers display="block">{`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}</Text>
1558 |                     </VStack>
1559 |                     <Badge label={b.label} variant={b.variant} />
1560 |                   </HStack>
1561 |                   <HStack gap={2} wrap="wrap">
1562 |                     <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1563 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1564 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1565 |                   </HStack>
1566 |                 </VStack>
1567 |               </Card>
1568 |             );
1569 |           })}
1570 |         </VStack>
1571 |       ) : (
1572 |         <VStack style={{ width: "100%", overflowX: "auto", whiteSpace: "nowrap" }}>
1573 |           <Table<Product & Record<string, unknown>>
1574 |             data={filtered as Array<Product & Record<string, unknown>>}
1575 |             idKey="id"
1576 |             hasHover
1577 |             plugins={{
1578 |               nowrapHeaders: {
1579 |                 transformHeaderCell: (props) => ({
1580 |                   ...props,
1581 |                   htmlProps: { ...props.htmlProps, style: { ...props.htmlProps.style, whiteSpace: "nowrap" } },
1582 |                 }),
1583 |               },
1584 |             }}
1585 |             columns={[
1586 |               { key: "name", header: "Product", renderCell: (p: Product) => `${p.name} (${p.sku})` },
1587 |               { key: "stockQty", header: "Stock", renderCell: (p: Product) => `${p.stockQty} ${p.unit}` },
1588 |               { key: "status", header: "Status", renderCell: (p: Product) => { const b = stockBadge(p); return <Badge label={b.label} variant={b.variant} />; } },
1589 |               { key: "unitPricePaise", header: "Price", renderCell: (p: Product) => fmt(p.unitPricePaise) },
1590 |               {
1591 |                 key: "actions", header: "Actions", renderCell: (p: Product) => (
1592 |                   <HStack gap={1}>
1593 |                     <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1594 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1595 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1596 |                   </HStack>
1597 |                 ),
1598 |               },
1599 |             ]}
1600 |           />
1601 |         </VStack>
1602 |       )}
1603 |       <BottomSheet isOpen={formOpen} onOpenChange={setFormOpen} label={editing ? "Edit product" : "Add product"} padding={4} height="tall">
1604 |         <VStack gap={3}>
1605 |           <Heading level={2}>{editing ? "Edit product" : "Add product"}</Heading>
1606 |           <Feedback message={error} isError />
1607 |           <TextInput label="Product name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
1608 |           <TextInput label="SKU" value={previewSku} onChange={() => undefined} isReadOnly />
1609 |           <HStack gap={2} vAlign="center">
1610 |             <SvgIcon name="camera" />
1611 |             <FileInput label="Product photo" accept="image/*" maxSize={5242880}
1612 |               value={photoFile}
1613 |               onChange={async (files) => {
1614 |                 const f = Array.isArray(files) ? files[0] ?? null : files;
1615 |                 setPhotoFile(f);
1616 |                 if (f) {
1617 |                   try { setPhotoDataUrl(await resizeImageToWebp(f)); }
1618 |                   catch { setError("Could not read that image"); }
1619 |                 }
1620 |               }} />
1621 |           </HStack>
1622 |           {photoDataUrl && (
1623 |             <Thumbnail src={photoDataUrl} alt="Product photo preview" label="Product photo preview"
1624 |               style={{ width: "6rem", height: "6rem" }} />
1625 |           )}
1626 |           <TextInput label="Factory barcode" value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
1627 |           <Selector label="Unit" options={[{ value: "pcs", label: "pcs" }, { value: "kg", label: "kg" }, { value: "g", label: "g" }, { value: "ltr", label: "ltr" }]}
1628 |             value={form.unit} onChange={(v) => setForm({ ...form, unit: (v as Unit | null) ?? "pcs" })} />
1629 |           <TextInput label="Selling price (₹)" inputMode="decimal" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
1630 |           <TextInput label="MRP (₹)" inputMode="decimal" value={form.mrp} onChange={(v) => setForm({ ...form, mrp: v })} />
1631 |           <TextInput label="Cost (₹)" inputMode="decimal" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} />
1632 |           <Selector label="GST rate" options={[{ value: "0", label: "0%" }, { value: "500", label: "5%" }, { value: "1200", label: "12%" }, { value: "1800", label: "18%" }, { value: "2800", label: "28%" }]}
1633 |             value={form.gst} onChange={(v) => setForm({ ...form, gst: v ?? "0" })} />
1634 |           <TextInput label="Stock qty" inputMode="decimal" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
1635 |           <TextInput label="Low threshold" inputMode="decimal" value={form.low} onChange={(v) => setForm({ ...form, low: v })} />
1636 |           <HStack gap={2} wrap="wrap">
1637 |             <Button label="Save product" variant="primary" size="lg" onClick={() => void save()} />
1638 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setFormOpen(false)} />
1639 |           </HStack>
1640 |         </VStack>
1641 |       </BottomSheet>
1642 |       <BottomSheet isOpen={restockProduct !== null} onOpenChange={(o) => { if (!o) setRestockProduct(null); }} label="Stock in" padding={4}>
1643 |         <VStack gap={3}>
1644 |           <Heading level={2}>{`Stock in — ${restockProduct?.name ?? ""}`}</Heading>
1645 |           <Feedback message={error} isError />
1646 |           <TextInput label="Quantity to add" inputMode="decimal" value={restockQty} onChange={(v) => setRestockQty(v)} />
1647 |           <Button label="Stock in" variant="primary" size="lg" onClick={async () => {
1648 |             if (!restockProduct) return;
1649 |             const res = await run(() => api.stockIn(restockProduct.id, Number(restockQty)), "Stock added");
1650 |             if (res?.ok) { setRestockProduct(null); await refresh(); }
1651 |           }} />
1652 |         </VStack>
1653 |       </BottomSheet>
1654 |       <BottomSheet isOpen={detailsProduct !== null} onOpenChange={(o) => { if (!o) setDetailsProduct(null); }} label="Product details" padding={4} height="tall">
1655 |         <VStack gap={3}>
1656 |           <Heading level={2}>{detailsProduct?.name ?? "Product"}</Heading>
1657 |           <Feedback message={error} isError />
1658 |           {detailsProduct && (
1659 |             <>
1660 |               <Thumbnail
1661 |                 src={productImageSrc(detailsProduct) ?? (photoDataUrl && editing?.id === detailsProduct.id ? photoDataUrl : undefined)}
1662 |                 alt={`${detailsProduct.name} photo`} label={detailsProduct.name}
1663 |                 style={{ width: "6rem", height: "6rem" }} />
1664 |               <Badge label={detailsProduct.sku} />
1665 |               <Text type="code" hasTabularNumbers display="block">{detailsProduct.sku}</Text>
1666 |               <Button label={`QR Label ${detailsProduct.sku}`} variant="secondary" size="lg"
1667 |                 icon={<SvgIcon name="qr" />} onClick={() => setQrCodeText(detailsProduct.sku)}>QR Label</Button>
1668 |               <Collapsible trigger={<Text type="label" weight="bold">More details</Text>} defaultIsOpen={false}>
1669 |                 <VStack gap={1}>
1670 |                   <Text type="body" hasTabularNumbers display="block">{`Cost ${fmt(detailsProduct.costPaise)}`}</Text>
1671 |                   <Text type="body" hasTabularNumbers display="block">{`MRP ${fmt(detailsProduct.mrpPaise)}`}</Text>
1672 |                   <Text type="body" hasTabularNumbers display="block">{`GST ${detailsProduct.gstRateBps / 100}%`}</Text>
1673 |                   <Text type="body" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode ?? "—"}`}</Text>
1674 |                   <Text type="body" hasTabularNumbers display="block">{`Low threshold ${detailsProduct.lowThreshold}`}</Text>
1675 |                   <Text type="body" hasTabularNumbers display="block">{`Expiry ${detailsBatches.map((b) => b.expiryDate).find((d) => d !== null) ?? "—"}`}</Text>
1676 |                 </VStack>
1677 |               </Collapsible>
1678 |               <Heading level={3}>Batches</Heading>
1679 |               {detailsBatches.length === 0 && <Text type="body" color="secondary">No batches yet.</Text>}
1680 |               <List hasDividers>
1681 |                 {detailsBatches.map((b) => (
1682 |                   <ListItem key={b.id} label={b.batchCode}
1683 |                     description={<Text type="supporting" hasTabularNumbers>{`${b.qtyRemaining} / ${b.qtyReceived} remaining • Expires ${b.expiryDate ?? "—"}`}</Text>}
1684 |                     endContent={
1685 |                       <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<SvgIcon name="qr" />}
1686 |                         onClick={() => setQrCodeText(b.batchCode)} />
1687 |                     } />
1688 |                 ))}
1689 |               </List>
1690 |               {qrCodeText && qrDataUrl && (
1691 |                 <VStack gap={1} align="center">
1692 |                   <Thumbnail src={qrDataUrl} alt={`QR code for ${qrCodeText}`} label={`QR code for ${qrCodeText}`}
1693 |                     style={{ width: "10rem", height: "10rem" }} />
1694 |                   <Text type="code" hasTabularNumbers>{qrCodeText}</Text>
1695 |                 </VStack>
1696 |               )}
1697 |             </>
1698 |           )}
1699 |         </VStack>
1700 |       </BottomSheet>
1701 |       <BottomSheet isOpen={importOpen} onOpenChange={setImportOpen} label="Import JSON" padding={4} height="tall">
1702 |         <VStack gap={3}>
1703 |           <Heading level={2}>Import JSON</Heading>
1704 |           <Feedback message={error} isError />
1705 |           <Feedback message={notice} />
1706 |           <Button label="Copy AI Prompt" variant="secondary" size="lg" onClick={async () => {
1707 |             try { await navigator.clipboard.writeText(IMPORT_AI_PROMPT); setNotice("AI prompt copied"); }
1708 |             catch { setError("Clipboard unavailable"); }
1709 |           }} />
1710 |           <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg", ...}]' value={importText} onChange={(v) => { setImportText(v); setImportResult(null); setNotice(""); }} />
1711 |           {!importParse.ok && importText.trim() !== "" && (
1712 |             <Text type="body" color="secondary">{importParse.message}</Text>
1713 |           )}
1714 |           {importResult && (
1715 |             <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + importResult.errors.length} row errors`}</Text>
1716 |           )}
1717 |           {importPreview && importPreview.rows.length > 0 && (
1718 |             <VStack gap={2}>
1719 |               <List hasDividers header={<Heading level={3}>Validation</Heading>}>
1720 |                 {importPreview.rows.map((row) => {
1721 |                   // Backend error indices are validEntries-relative; map back
1722 |                   // to the original preview row index before matching.
1723 |                   const validPos = validEntries.findIndex((r) => r.index === row.index);
1724 |                   const mappedIndex = validPos >= 0 ? validEntries[validPos].index : -1;
1725 |                   const resultError = mappedIndex >= 0
1726 |                     ? importResult?.errors.find((e) => validEntries[e.index]?.index === mappedIndex)?.error
1727 |                     : undefined;
1728 |                   const msg = resultError ?? row.error ?? null;
1729 |                   return (
1730 |                     <ListItem key={row.index} label={(row.product?.name ?? "").trim() || `Row ${row.index + 1}`}
1731 |                       description={msg ? `✗ Error: ${msg}` : "✓ Valid"}
1732 |                       endContent={<Badge label={msg ? "Error" : "Valid"} variant={msg ? "error" : "success"} />} />
1733 |                   );
1734 |                 })}
1735 |               </List>
1736 |               <Text type="supporting" color="secondary" hasTabularNumbers>{`${importPreview.validCount} valid, ${importPreview.errorCount} errors`}</Text>
1737 |             </VStack>
1738 |           )}
1739 |           <HStack gap={2} wrap="wrap">
1740 |             <Button label={`Import ${validImportRows.length} Valid Items`} variant="primary" size="lg"
1741 |               isDisabled={!importParse.ok || importPreview?.validCount === 0}
1742 |               onClick={async () => {
1743 |                 const res = await run(() => api.bulkImportProducts(validImportRows), "Products imported");
1744 |                 if (res?.ok) {
1745 |                   setImportResult(res.value);
1746 |                   setNotice(`Imported ${res.value.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + res.value.errors.length} row errors`);
1747 |                   await refresh();
1748 |                 }
1749 |               }} />
1750 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setImportOpen(false)} />
1751 |           </HStack>
1752 |         </VStack>
1753 |       </BottomSheet>
1754 |     </VStack>
1755 |   );
1756 | }
1757 | 
1758 | function InsightsScreen({ products, insights, summary }: { products: Product[]; insights: StockInsight[]; summary?: InsightsReport | null }) {
1759 |   const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
1760 |   const fast = [...insights].sort((a, b) => b.revenuePaise - a.revenuePaise).slice(0, 5);
1761 |   const dead = [...products]
1762 |     .map((p) => ({ product: p, trapped: Math.max(0, p.stockQty) * p.costPaise, revenue: insights.find((i) => i.productId === p.id)?.revenuePaise ?? 0 }))
1763 |     .sort((a, b) => b.trapped - a.trapped).slice(0, 5);
1764 |   const reorder = [...insights].sort((a, b) => {
1765 |     const av = a.daysLeft === null ? Number.MAX_SAFE_INTEGER : a.daysLeft;
1766 |     const bv = b.daysLeft === null ? Number.MAX_SAFE_INTEGER : b.daysLeft;
1767 |     return av - bv;
1768 |   });
1769 |   return (
1770 |     <VStack gap={4}>
1771 |       <Heading level={1}>Insights</Heading>
1772 |       <DiscountImpactCard summary={summary ?? null} />
1773 |       <Section>
1774 |         <VStack gap={2}>
1775 |           <Heading level={2}>Fast Movers</Heading>
1776 |           <List hasDividers>
1777 |             {fast.map((i) => (
1778 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1779 |                 description={`Revenue ${fmt(i.revenuePaise)} • Margin ${fmt(i.grossMarginPaise)}`}
1780 |                 endContent={<Badge label="Fast mover" variant="success" />} />
1781 |             ))}
1782 |           </List>
1783 |         </VStack>
1784 |       </Section>
1785 |       <Section>
1786 |         <VStack gap={2}>
1787 |           <Heading level={2}>Dead / Slow Stock</Heading>
1788 |           <List hasDividers>
1789 |             {dead.map(({ product, trapped }) => (
1790 |               <ListItem key={product.id} label={product.name}
1791 |                 description={`Trapped cash ${fmt(trapped)} • Stock ${product.stockQty} ${product.unit}`}
1792 |                 endContent={<Badge label="Trapped" variant="error" />} />
1793 |             ))}
1794 |           </List>
1795 |         </VStack>
1796 |       </Section>
1797 |       <Section>
1798 |         <VStack gap={2}>
1799 |           <Heading level={2}>Reorder Alerts</Heading>
1800 |           <List hasDividers>
1801 |             {reorder.map((i) => (
1802 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1803 |                 description={`Days left: ${i.daysLeft === null ? "—" : i.daysLeft}`}
1804 |                 endContent={i.daysLeft !== null && i.daysLeft <= 7
1805 |                   ? <Badge label="Reorder" variant="warning" />
1806 |                   : <Text type="supporting">{i.daysLeft === null ? "—" : `${i.daysLeft} days`}</Text>} />
1807 |             ))}
1808 |           </List>
1809 |         </VStack>
1810 |       </Section>
1811 |     </VStack>
1812 |   );
1813 | }
1814 | 
1815 | function CustomersScreen({ api, customers, refresh, isMobile }: {
1816 |   api: PosApi; customers: Customer[]; refresh: () => Promise<void>; isMobile?: boolean;
1817 | }) {
1818 |   const [payCustomer, setPayCustomer] = useState<Customer | null>(null);
1819 |   const [amount, setAmount] = useState("");
1820 |   const [payError, setPayError] = useState("");
1821 |   const [note, setNote] = useState("");
1822 |   const [khataCustomer, setKhataCustomer] = useState<Customer | null>(null);
1823 |   const [entries, setEntries] = useState<KhataEntry[]>([]);
1824 |   const [filter, setFilter] = useState<"all" | "due" | "advance" | "settled">("all");
1825 |   const [showAdd, setShowAdd] = useState(false);
1826 |   const [newName, setNewName] = useState("");
1827 |   const [newPhone, setNewPhone] = useState("");
1828 |   const [addError, setAddError] = useState("");
1829 |   const { error, notice, setError, run } = useAction();
1830 | 
1831 |   const viewKhata = async (c: Customer) => {
1832 |     setKhataCustomer(c);
1833 |     const res = await api.listKhata(c.id);
1834 |     if (res.ok) setEntries(res.value); else setError(res.error.message);
1835 |   };
1836 | 
1837 |   const counts = {
1838 |     all: customers.length,
1839 |     due: customers.filter((c) => c.creditBalancePaise > 0).length,
1840 |     advance: customers.filter((c) => c.creditBalancePaise < 0).length,
1841 |     settled: customers.filter((c) => c.creditBalancePaise === 0).length,
1842 |   };
1843 |   const visibleCustomers = sortCustomers(customers).filter((c) =>
1844 |     filter === "all"
1845 |       ? true
1846 |       : filter === "due"
1847 |         ? c.creditBalancePaise > 0
1848 |         : filter === "advance"
1849 |           ? c.creditBalancePaise < 0
1850 |           : c.creditBalancePaise === 0,
1851 |   );
1852 |   const balanceLine = (c: Customer) =>
1853 |     c.creditBalancePaise < 0
1854 |       ? `${c.phone} • Advance ${fmt(-c.creditBalancePaise)}`
1855 |       : `${c.phone} • Balance ${fmt(c.creditBalancePaise)}`;
1856 | 
1857 |   const createCustomer = async () => {
1858 |     setAddError("");
1859 |     const res = await api.addCustomer({ name: newName, phone: newPhone });
1860 |     if (!res.ok) { setAddError(res.error.message); return; }
1861 |     setShowAdd(false);
1862 |     setNewName("");
1863 |     setNewPhone("");
1864 |     await refresh();
1865 |   };
1866 | 
1867 |   return (
1868 |     <VStack gap={4}>
1869 |       <HStack gap={2} justify="between" vAlign="center">
1870 |         <Heading level={1}>Customers — Khata</Heading>
1871 |         <Button label="Add customer" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
1872 |       </HStack>
1873 |       <Feedback message={error} isError />
1874 |       <Feedback message={notice} />
1875 |       {showAdd && (
1876 |         <Section>
1877 |           <VStack gap={2}>
1878 |             <TextInput label="New customer name" value={newName} onChange={setNewName} />
1879 |             <TextInput label="New customer phone" value={newPhone} onChange={setNewPhone} />
1880 |             <Feedback message={addError} isError />
1881 |             <HStack gap={2} wrap="wrap">
1882 |               <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1883 |               <Button label="Cancel add customer" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
1884 |             </HStack>
1885 |           </VStack>
1886 |         </Section>
1887 |       )}
1888 |       <HStack gap={2} wrap="wrap" aria-label="Customer filters">
1889 |         <Button label={`All (${counts.all})`} size="lg" variant={filter === "all" ? "primary" : "secondary"} onClick={() => setFilter("all")} />
1890 |         <Button label={`Due (${counts.due})`} size="lg" variant={filter === "due" ? "primary" : "secondary"} onClick={() => setFilter("due")} />
1891 |         <Button label={`Advance (${counts.advance})`} size="lg" variant={filter === "advance" ? "primary" : "secondary"} onClick={() => setFilter("advance")} />
1892 |         <Button label={`Settled (${counts.settled})`} size="lg" variant={filter === "settled" ? "primary" : "secondary"} onClick={() => setFilter("settled")} />
1893 |       </HStack>
1894 |       {isMobile ? (
1895 |         <VStack gap={2}>
1896 |           {visibleCustomers.map((c) => {
1897 |             const b = customerBadge(c);
1898 |             return (
1899 |               <Card key={c.id} padding={3}>
1900 |                 <VStack gap={2}>
1901 |                   <Text type="large" weight="bold" display="block">{c.name}</Text>
1902 |                   <Text type="body" hasTabularNumbers display="block">{balanceLine(c)}</Text>
1903 |                   <HStack gap={2} wrap="wrap" vAlign="center">
1904 |                     <Badge label={b.label} variant={b.variant} />
1905 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1906 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1907 |                   </HStack>
1908 |                 </VStack>
1909 |               </Card>
1910 |             );
1911 |           })}
1912 |         </VStack>
1913 |       ) : (
1914 |         <List hasDividers>
1915 |           {visibleCustomers.map((c) => {
1916 |             const b = customerBadge(c);
1917 |             return (
1918 |               <ListItem key={c.id} label={c.name}
1919 |                 description={balanceLine(c)}
1920 |                 endContent={
1921 |                   <VStack gap={1} align="end">
1922 |                     <Badge label={b.label} variant={b.variant} />
1923 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1924 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1925 |                   </VStack>
1926 |                 } />
1927 |             );
1928 |           })}
1929 |         </List>
1930 |       )}
1931 |       <BottomSheet isOpen={khataCustomer !== null} onOpenChange={(o) => { if (!o) setKhataCustomer(null); }}
1932 |         label={khataCustomer ? `Khata — ${khataCustomer.name}` : "Khata"} padding={4} height="tall">
1933 |         <VStack gap={2}>
1934 |           <HStack gap={2} justify="between" vAlign="center">
1935 |             <Heading level={2}>{`Khata — ${khataCustomer?.name ?? ""}`}</Heading>
1936 |             <Button label="Close khata" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1937 |               onClick={() => setKhataCustomer(null)} />
1938 |           </HStack>
1939 |           <List hasDividers>
1940 |             {entries.map((e) => {
1941 |               const kindLabel = e.kind === "charge" ? "Charge" : "Payment";
1942 |               const signed = e.kind === "charge" ? `+${fmt(e.amountPaise)}` : `-${fmt(e.amountPaise)}`;
1943 |               return (
1944 |                 <ListItem key={e.id}
1945 |                   label={`${fmtDateTime(e.createdAt)} • ${kindLabel}${e.note ? ` • ${e.note}` : ""}`}
1946 |                   endContent={<Text type="body" hasTabularNumbers justify="end">{signed}</Text>} />
1947 |               );
1948 |             })}
1949 |           </List>
1950 |         </VStack>
1951 |       </BottomSheet>
1952 |       <BottomSheet isOpen={payCustomer !== null} onOpenChange={(o) => { if (!o) setPayCustomer(null); }} label="Record payment" padding={4}>
1953 |         <VStack gap={3}>
1954 |           <Heading level={2}>{`Record payment — ${payCustomer?.name ?? ""}`}</Heading>
1955 |           <Feedback message={error} isError />
1956 |           <TextInput label="Amount (₹)" inputMode="decimal" value={amount} onChange={(v) => { setAmount(v); setPayError(""); }} />
1957 |           <Feedback message={payError} isError />
1958 |           <TextInput label="Note" value={note} onChange={(v) => setNote(v)} />
1959 |           <Button label="Record payment" variant="primary" size="lg" onClick={async () => {
1960 |             if (!payCustomer) return;
1961 |             setPayError("");
1962 |             // Non-numeric input fails inline under the field (D10); numeric
1963 |             // non-positive values still surface the typed api error.
1964 |             const rupees = Number(amount.trim());
1965 |             if (amount.trim() === "" || !Number.isFinite(rupees)) { setPayError("Enter valid amount"); return; }
1966 |             const paise = parseRupeesToPaise(amount);
1967 |             const res = await run(() => api.recordPayment(payCustomer.id, paise, note), "Payment recorded");
1968 |             if (res?.ok) { setPayCustomer(null); await refresh(); }
1969 |           }} />
1970 |         </VStack>
1971 |       </BottomSheet>
1972 |     </VStack>
1973 |   );
1974 | }
1975 | 
1976 | function DiscountImpactCard({ summary }: { summary: InsightsReport | null }) {
1977 |   if (!summary) return null;
1978 |   const pct = (summary.discount_rate_bps / 100).toFixed(1);
1979 |   return (
1980 |     <Section>
1981 |       <VStack gap={2}>
1982 |         <Heading level={2}>Discount Impact</Heading>
1983 |         <Text type="body" hasTabularNumbers display="block">{`Expected Revenue ${fmt(summary.expected_revenue_paise)}`}</Text>
1984 |         <Text type="body" hasTabularNumbers display="block">{`Actual Collected Revenue ${fmt(summary.collected_revenue_paise)}`}</Text>
1985 |         <Text type="body" hasTabularNumbers display="block">{`Total Discount Given -${fmt(summary.total_discount_paise)} (${pct}%)`}</Text>
1986 |         <Text type="body" hasTabularNumbers display="block">{`Net Margin After Discounts ${fmt(summary.net_margin_after_discount_paise)}`}</Text>
1987 |       </VStack>
1988 |     </Section>
1989 |   );
1990 | }
1991 | 
1992 | function HistoryScreen({ api, products, customers, storeSettings }: {
1993 |   api: PosApi; products: Product[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1994 | }) {
1995 |   const [invoices, setInvoices] = useState<Invoice[]>([]);
1996 |   const [query, setQuery] = useState("");
1997 |   const [expandedId, setExpandedId] = useState<string | null>(null);
1998 |   const { error, notice, setError, setNotice, run } = useAction();
1999 |   const load = useCallback(async () => {
2000 |     const res = await api.listInvoices();
2001 |     if (res.ok) setInvoices(res.value); else setError(res.error.message);
2002 |   }, [api, setError]);
2003 |   useEffect(() => { void load(); }, [load]);
2004 |   const customerName = (id?: string) => (id ? customers.find((c) => c.id === id)?.name ?? "Walk-in" : "Walk-in");
2005 |   const shareInvoiceOnWhatsApp = async (inv: Invoice) => {
2006 |     const text = buildReceiptText(inv, products, storeSettings?.shopName ?? "Hal-Khata", storeSettings?.gstin);
2007 |     try {
2008 |       await shareText(text, { mimeType: "text/plain" });
2009 |       setNotice("Invoice summary shared");
2010 |       return;
2011 |     } catch { /* mock/web fallback below */ }
2012 |     try {
2013 |       await navigator.clipboard.writeText(text);
2014 |       setNotice("Invoice summary copied");
2015 |     } catch {
2016 |       setError("Share unavailable");
2017 |     }
2018 |   };
2019 |   const filtered = invoices.filter((inv) => {
2020 |     const q = query.trim().toLowerCase();
2021 |     if (q === "") return true;
2022 |     return inv.invoiceNo.toLowerCase().includes(q) || customerName(inv.customerId).toLowerCase().includes(q) || inv.id.toLowerCase().includes(q);
2023 |   });
2024 |   return (
2025 |     <VStack gap={4}>
2026 |       <Heading level={1}>History</Heading>
2027 |       <Feedback message={error} isError />
2028 |       <Feedback message={notice} />
2029 |       <TextInput label="Search history" placeholder="Invoice number or customer" value={query} onChange={setQuery} />
2030 |       {filtered.length === 0 && <Text type="body" color="secondary">No invoices yet.</Text>}
2031 |       <List hasDividers>
2032 |         {filtered.map((inv) => (
2033 |           <ListItem key={inv.id} label={`${inv.invoiceNo} • ${fmt(inv.totalPaise)}`}
2034 |             description={`${fmtDateTime(inv.createdAt)} • ${customerName(inv.customerId)} • ${inv.paymentMode}`}
2035 |             endContent={
2036 |               <HStack gap={1} wrap="wrap">
2037 |                 <Button label={`View ${inv.invoiceNo}`} size="lg" variant="secondary" onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}>View</Button>
2038 |                 <Button label={`Reprint Receipt ${inv.invoiceNo}`} size="lg" onClick={async () => { await run(() => api.printReceipt(inv.id), "Receipt sent to printer"); }}>Reprint Receipt</Button>
2039 |               </HStack>
2040 |             } />
2041 |         ))}
2042 |       </List>
2043 |       {expandedId && (() => {
2044 |         const inv = invoices.find((i) => i.id === expandedId);
2045 |         if (!inv) return null;
2046 |         return (
2047 |           <VStack gap={2}>
2048 |             <Receipt invoice={inv} products={products} storeSettings={storeSettings} hideShareOnWhatsApp customerName={customerName(inv.customerId)} />
2049 |             <Button label={`Share on WhatsApp ${inv.invoiceNo}`} size="lg" variant="secondary" icon={<SvgIcon name="message" />}
2050 |               onClick={() => void shareInvoiceOnWhatsApp(inv)}>Share on WhatsApp</Button>
2051 |           </VStack>
2052 |         );
2053 |       })()}
2054 |     </VStack>
2055 |   );
2056 | }
2057 | 
2058 | function DashboardScreen({ api, license, onOpenAccount, onOpenSuppliers }: {
2059 |   api: PosApi; license: LicenseCheckResult | null;
2060 |   onOpenAccount: () => void; onOpenSuppliers: () => void;
2061 | }) {
2062 |   const [dash, setDash] = useState<SupplierCreditDashboard | null>(null);
2063 |   const [error, setError] = useState("");
2064 |   useEffect(() => {
2065 |     let cancelled = false;
2066 |     void api.getSupplierCreditDashboard().then((r) => {
2067 |       if (cancelled) return;
2068 |       if (r.ok) setDash(r.value); else setError(r.error.message);
2069 |     });
2070 |     return () => { cancelled = true; };
2071 |   }, [api]);
2072 |   const licenseActive = license?.status === "valid";
2073 |   return (
2074 |     <VStack gap={4}>
2075 |       <Heading level={1}>Dashboard</Heading>
2076 |       <Feedback message={error} isError />
2077 |       {!dash && !error && <Text type="body" color="secondary">Loading dashboard…</Text>}
2078 |       {dash && (
2079 |         <>
2080 |           <Card padding={3}>
2081 |             <VStack gap={2}>
2082 |               <Heading level={3}>Payables Due</Heading>
2083 |               <Text type="large" weight="bold" hasTabularNumbers display="block">{fmt(dash.payablesDuePaise)}</Text>
2084 |             </VStack>
2085 |           </Card>
2086 |           <Card padding={3}>
2087 |             <VStack gap={2}>
2088 |               <Heading level={3}>Overdue &gt;90d</Heading>
2089 |               <Text type="large" weight="bold" hasTabularNumbers display="block">{fmt(dash.overdueOver90Paise)}</Text>
2090 |               <Button label="View suppliers" size="lg" variant="secondary" onClick={onOpenSuppliers}>View suppliers</Button>
2091 |             </VStack>
2092 |           </Card>
2093 |           <Card padding={3}>
2094 |             <VStack gap={2}>
2095 |               <Heading level={3}>Account</Heading>
2096 |               <Badge label={licenseActive ? "Active" : "Key needed"} variant={licenseActive ? "success" : "warning"} />
2097 |               <Button label="Open account" size="lg" variant="secondary" onClick={onOpenAccount}>Open account</Button>
2098 |             </VStack>
2099 |           </Card>
2100 |           {dash.dueDateMissingPoCount > 0 && (
2101 |             <Badge label={`Due date missing on ${dash.dueDateMissingPoCount} POs`} variant="warning" />
2102 |           )}
2103 |         </>
2104 |       )}
2105 |     </VStack>
2106 |   );
2107 | }
2108 | 
2109 | function SuppliersScreen({ api, shopName }: { api: PosApi; shopName: string }) {
2110 |   const [suppliers, setSuppliers] = useState<Supplier[]>([]);
2111 |   const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
2112 |   const [dashboard, setDashboard] = useState<SupplierCreditDashboard | null>(null);
2113 |   const [showAdd, setShowAdd] = useState(false);
2114 |   const [newName, setNewName] = useState("");
2115 |   const [newPhone, setNewPhone] = useState("");
2116 |   const [newGstin, setNewGstin] = useState("");
2117 |   const [newCreditDays, setNewCreditDays] = useState("0");
2118 |   const [addError, setAddError] = useState("");
2119 |   const [paySupplier, setPaySupplier] = useState<Supplier | null>(null);
2120 |   const [payAmount, setPayAmount] = useState("");
2121 |   const [payNote, setPayNote] = useState("");
2122 |   const [preview, setPreview] = useState<SupplierSettlementPreview | null>(null);
2123 |   const [previewError, setPreviewError] = useState("");
2124 |   const [adjustMode, setAdjustMode] = useState(false);
2125 |   const [adjustAmounts, setAdjustAmounts] = useState<Record<string, string>>({});
2126 |   const [voucher, setVoucher] = useState<SupplierPaymentVoucher | null>(null);
2127 |   const [voucherPng, setVoucherPng] = useState("");
2128 |   const { error, notice, setError, setNotice, run } = useAction();
2129 | 
2130 |   const load = useCallback(async () => {
2131 |     const [s, p, d] = await Promise.all([api.listSuppliers(), api.listPurchaseOrders(), api.getSupplierCreditDashboard()]);
2132 |     if (s.ok) setSuppliers(s.value); else setError(s.error.message);
2133 |     if (p.ok) setPurchaseOrders(p.value);
2134 |     if (d.ok) setDashboard(d.value);
2135 |   }, [api, setError]);
2136 |   useEffect(() => { void load(); }, [load]);
2137 | 
2138 |   const createSupplier = async () => {
2139 |     setAddError("");
2140 |     const days = Number(newCreditDays.trim() === "" ? "0" : newCreditDays.trim());
2141 |     if (!Number.isInteger(days) || days < 0 || days > 365) { setAddError("credit_days must be between 0 and 365"); return; }
2142 |     const res = await api.addSupplier({ name: newName, phone: newPhone.trim() === "" ? null : newPhone.trim(), gstin: newGstin.trim() === "" ? null : newGstin.trim(), creditDays: days });
2143 |     if (!res.ok) { setAddError(res.error.message); return; }
2144 |     setShowAdd(false); setNewName(""); setNewPhone(""); setNewGstin(""); setNewCreditDays("0");
2145 |     await load();
2146 |   };
2147 | 
2148 |   const openPayment = (s: Supplier) => {
2149 |     setPaySupplier(s); setPayAmount(""); setPayNote(""); setPreview(null); setPreviewError(""); setAdjustMode(false); setAdjustAmounts({}); setVoucher(null); setVoucherPng(""); setError("");
2150 |   };
2151 | 
2152 |   const buildAllocations = (): SupplierPaymentAllocationInput[] | undefined => {
2153 |     if (!adjustMode || !preview) return undefined;
2154 |     return preview.lines.map((l) => ({ poId: l.poId, amountPaise: parseRupeesToPaise(adjustAmounts[l.poId] ?? "") }));
2155 |   };
2156 | 
2157 |   const doPreview = async () => {
2158 |     if (!paySupplier) return;
2159 |     setPreviewError("");
2160 |     const parsed = parseRupeesInput(payAmount);
2161 |     if (!parsed.ok) { setPreviewError(parsed.error); return; }
2162 |     const res = await api.previewSupplierSettlement(paySupplier.id, parsed.paise, buildAllocations());
2163 |     if (!res.ok) { setPreviewError(res.error.message); setPreview(null); return; }
2164 |     setPreview(res.value);
2165 |     setAdjustAmounts(Object.fromEntries(res.value.lines.map((l) => [l.poId, (l.allocatePaise / 100).toFixed(2)])));
2166 |   };
2167 | 
2168 |   const confirmPayment = async () => {
2169 |     if (!paySupplier) return;
2170 |     setPreviewError("");
2171 |     const parsed = parseRupeesInput(payAmount);
2172 |     if (!parsed.ok) { setPreviewError(parsed.error); return; }
2173 |     const res = await run(() => api.recordSupplierPaymentAllocated(paySupplier.id, parsed.paise, payNote.trim() === "" ? undefined : payNote, buildAllocations()), "Payment recorded");
2174 |     if (res?.ok) {
2175 |       setVoucher(res.value);
2176 |       setVoucherPng("");
2177 |       await load();
2178 |     } else if (res) {
2179 |       setPreviewError(res.error.message);
2180 |     }
2181 |   };
2182 | 
2183 |   const shareVoucher = async () => {
2184 |     if (!voucher) return;
2185 |     const pngDataUrl = await renderSupplierPaymentPng(voucher, shopName).catch(() => "");
2186 |     if (!pngDataUrl) return;
2187 |     setVoucherPng(pngDataUrl);
2188 |     await sharePngOnWhatsApp(pngDataUrl, `supplier-payment-${voucher.entry.id}.png`, buildSupplierPaymentText(voucher, shopName));
2189 |     setNotice("Voucher shared");
2190 |   };
2191 | 
2192 |   const supplierOfPo = (po: PurchaseOrder) => suppliers.find((s) => s.id === po.supplierId)?.name ?? po.supplierId;
2193 | 
2194 |   return (
2195 |     <VStack gap={4}>
2196 |       <HStack gap={2} justify="between" vAlign="center">
2197 |         <Heading level={1}>Suppliers</Heading>
2198 |         <Button label="Add supplier" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
2199 |       </HStack>
2200 |       <Feedback message={error} isError />
2201 |       <Feedback message={notice} />
2202 |       {showAdd && (
2203 |         <Section>
2204 |           <VStack gap={2}>
2205 |             <TextInput label="Supplier name" value={newName} onChange={setNewName} />
2206 |             <TextInput label="Supplier phone" value={newPhone} onChange={setNewPhone} />
2207 |             <TextInput label="Supplier GSTIN" value={newGstin} onChange={setNewGstin} />
2208 |             <TextInput label="Credit days" inputMode="numeric" value={newCreditDays} onChange={setNewCreditDays} />
2209 |             <Feedback message={addError} isError />
2210 |             <HStack gap={2} wrap="wrap">
2211 |               <Button label="Create supplier" size="lg" variant="primary" onClick={() => void createSupplier()} />
2212 |               <Button label="Cancel add supplier" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
2213 |             </HStack>
2214 |           </VStack>
2215 |         </Section>
2216 |       )}
2217 |       {dashboard && (
2218 |         <Section>
2219 |           <VStack gap={2}>
2220 |             <Heading level={2}>Aging</Heading>
2221 |             <List hasDividers>
2222 |               {dashboard.overdueBuckets.map((b) => (
2223 |                 <ListItem key={b.label} label={b.label} endContent={<Text type="body" hasTabularNumbers justify="end">{fmt(b.amountPaise)}</Text>} />
2224 |               ))}
2225 |             </List>
2226 |             <Text type="body" hasTabularNumbers display="block">{`Payables Due ${fmt(dashboard.payablesDuePaise)} • Overdue >90d ${fmt(dashboard.overdueOver90Paise)}`}</Text>
2227 |             {dashboard.dueDateMissingPoCount > 0 && (
2228 |               <Badge label={`Due date missing on ${dashboard.dueDateMissingPoCount} POs`} variant="warning" />
2229 |             )}
2230 |           </VStack>
2231 |         </Section>
2232 |       )}
2233 |       <List hasDividers>
2234 |         {suppliers.map((s) => (
2235 |           <ListItem key={s.id} label={s.name}
2236 |             description={`Due ${fmt(s.creditBalancePaise)} • Credit ${s.creditDays} days`}
2237 |             endContent={<Button label={`Record supplier payment for ${s.name}`} size="lg" onClick={() => openPayment(s)}>Record payment</Button>} />
2238 |         ))}
2239 |       </List>
2240 |       {suppliers.length === 0 && <Text type="body" color="secondary">No suppliers yet.</Text>}
2241 |       <Section>
2242 |         <VStack gap={2}>
2243 |           <Heading level={2}>Purchase orders</Heading>
2244 |           <List hasDividers>
2245 |             {purchaseOrders.map((po) => (
2246 |               <ListItem key={po.id} label={`PO ${po.id}`}
2247 |                 description={`${supplierOfPo(po)} • ${po.dueDate ? `Due ${po.dueDate}` : "No due date"} • Open ${fmt(po.openBalancePaise)} • Credit ${po.creditDays ?? "—"} days • Total ${fmt(po.totalPaise)}`} />
2248 |             ))}
2249 |           </List>
2250 |           {purchaseOrders.length === 0 && <Text type="body" color="secondary">No purchase orders yet.</Text>}
2251 |         </VStack>
2252 |       </Section>
2253 |       <BottomSheet isOpen={paySupplier !== null} onOpenChange={(o) => { if (!o) setPaySupplier(null); }} label="Record supplier payment" padding={4} height="tall">
2254 |         <VStack gap={3}>
2255 |           <Heading level={2}>{`Record payment — ${paySupplier?.name ?? ""}`}</Heading>
2256 |           <Feedback message={error} isError />
2257 |           {voucher ? (
2258 |             <Card padding={3}>
2259 |               <VStack gap={2}>
2260 |                 <Heading level={3}>Supplier Payment Voucher</Heading>
2261 |                 <Text type="body" display="block">{voucher.supplierName}</Text>
2262 |                 <Text type="body" hasTabularNumbers display="block">{`Previous Due ${fmt(voucher.previousDuePaise)}`}</Text>
2263 |                 <Text type="body" hasTabularNumbers display="block">{`Paid Today ${fmt(voucher.paidTodayPaise)}`}</Text>
2264 |                 <Text type="body" hasTabularNumbers display="block">{`Remaining Due ${fmt(voucher.remainingDuePaise)}`}</Text>
2265 |                 <Text type="label">Allocated purchase orders</Text>
2266 |                 {voucher.allocations.map((a) => (
2267 |                   <Text key={a.id} type="code" display="block">{`${a.poId}  ${fmt(a.amountPaise)}`}</Text>
2268 |                 ))}
2269 |                 {voucherPng && (
2270 |                   <Thumbnail src={voucherPng} alt="Supplier payment voucher PNG" label="Supplier payment voucher PNG" style={{ width: "10rem", height: "10rem" }} />
2271 |                 )}
2272 |                 <HStack gap={2} wrap="wrap">
2273 |                   <Button label="Share voucher on WhatsApp" size="lg" variant="secondary" icon={<SvgIcon name="message" />} onClick={() => void shareVoucher()}>Share on WhatsApp</Button>
2274 |                   <Button label="Close voucher" size="lg" variant="primary" onClick={() => setPaySupplier(null)}>Close</Button>
2275 |                 </HStack>
2276 |               </VStack>
2277 |             </Card>
2278 |           ) : (
2279 |             <>
2280 |               <TextInput label="Amount (₹)" inputMode="decimal" value={payAmount} onChange={(v) => { setPayAmount(v); setPreviewError(""); }} />
2281 |               <TextInput label="Note" value={payNote} onChange={setPayNote} />
2282 |               <Feedback message={previewError} isError />
2283 |               <HStack gap={2} wrap="wrap">
2284 |                 <Button label="Preview payment" size="lg" variant="secondary" onClick={() => void doPreview()} />
2285 |                 {preview && (
2286 |                   <Button label="Adjust" size="lg" variant="ghost" onClick={() => setAdjustMode((v) => !v)}>Adjust</Button>
2287 |                 )}
2288 |               </HStack>
2289 |               {preview && (
2290 |                 <VStack gap={2}>
2291 |                   <Text type="body" hasTabularNumbers display="block">{`Previous Due ${fmt(preview.previousDuePaise)}`}</Text>
2292 |                   <Text type="body" hasTabularNumbers display="block">{`Paid Today ${fmt(preview.paidTodayPaise)}`}</Text>
2293 |                   <Text type="body" hasTabularNumbers display="block">{`Remaining Due ${fmt(preview.remainingDuePaise)}`}</Text>
2294 |                   <List hasDividers>
2295 |                     {preview.lines.map((l) => (
2296 |                       <ListItem key={l.poId} label={l.poId}
2297 |                         description={`Open ${fmt(l.openBalancePaise)} • Allocate ${fmt(l.allocatePaise)} • ${l.dueDate ? `Due ${l.dueDate}` : "No due date"}`} />
2298 |                     ))}
2299 |                   </List>
2300 |                   {adjustMode && preview.lines.map((l) => (
2301 |                     <TextInput key={l.poId} label={`Allocate ${l.poId} (₹)`} inputMode="decimal" value={adjustAmounts[l.poId] ?? ""}
2302 |                       onChange={(v) => setAdjustAmounts((prev) => ({ ...prev, [l.poId]: v }))} />
2303 |                   ))}
2304 |                   {adjustMode && <Button label="Recheck preview" size="lg" variant="secondary" onClick={() => void doPreview()} />}
2305 |                 </VStack>
2306 |               )}
2307 |               <HStack gap={2} wrap="wrap">
2308 |                 <Button label="Confirm payment" size="lg" variant="primary" onClick={() => void confirmPayment()} />
2309 |                 <Button label="Cancel supplier payment" size="lg" variant="ghost" onClick={() => setPaySupplier(null)}>Cancel</Button>
2310 |               </HStack>
2311 |             </>
2312 |           )}
2313 |         </VStack>
2314 |       </BottomSheet>
2315 |     </VStack>
2316 |   );
2317 | }
2318 | 
2319 | function AccountPage({ api, settings, summary, onOpenSettings, onOpenInsights, onOpenDashboard, onSaved, license, onLicenseChange, onRefreshLicense }: {
2320 |   api: PosApi; settings: StoreSettings | null; summary: InsightsReport | null;
2321 |   onOpenSettings: () => void; onOpenInsights: () => void; onOpenDashboard: () => void; onSaved: () => void;
2322 |   license: LicenseCheckResult | null;
2323 |   onLicenseChange: (license: LicenseCheckResult) => void;
2324 |   onRefreshLicense: () => Promise<void>;
2325 | }) {
2326 |   const { error, notice, setError, setNotice, run } = useAction();
2327 |   const envAll = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
2328 |   const isAndroidClient = typeof navigator !== "undefined" && /android/i.test(navigator.userAgent);
2329 |   const envClientId = isAndroidClient
2330 |     ? (envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || "")
2331 |     : (envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || "");
2332 |   const [clientId, setClientId] = useState(envClientId);
2333 |   const [backupPath, setBackupPath] = useState("");
2334 |   const [lastBackup, setLastBackup] = useState<BackupArtifact | null>(null);
2335 |   const [driveBackups, setDriveBackups] = useState<readonly GoogleDriveBackupInfo[]>([]);
2336 |   const [reportMonth, setReportMonth] = useState(() => new Date().toISOString().slice(0, 7));
2337 |   const [openAccordion, setOpenAccordion] = useState<string | null>(null);
2338 |   const [showReports, setShowReports] = useState(false);
2339 |   const [licenseKeyInput, setLicenseKeyInput] = useState("");
2340 |   const [licenseError, setLicenseError] = useState("");
2341 |   const [verifyingLicense, setVerifyingLicense] = useState(false);
2342 |   useEffect(() => {
2343 |     if (envClientId) setClientId((cur) => cur || envClientId);
2344 |     setError(""); setNotice("");
2345 |     void api.googleDriveListBackups().then((r) => { if (r.ok) setDriveBackups(r.value); });
2346 |   }, [api, envClientId, setError, setNotice]);
2347 |   const activateLicense = async () => {
2348 |     setLicenseError("");
2349 |     setVerifyingLicense(true);
2350 |     const res = await api.licenseVerify(licenseKeyInput.trim());
2351 |     setVerifyingLicense(false);
2352 |     if (!res.ok) { setLicenseError(res.error.message); return; }
2353 |     onLicenseChange(res.value);
2354 |     if (res.value.status === "valid") setLicenseKeyInput("");
2355 |   };
2356 |   const refreshDriveList = async () => {
2357 |     const r = await api.googleDriveListBackups();
2358 |     if (r.ok) setDriveBackups(r.value); else setError(r.error.message);
2359 |   };
2360 |   const tryShareReport = async (path: string, fileName: string) => {
2361 |     if (!path.startsWith("/")) return;
2362 |     try { await shareFile(`file://${path}`, { mimeType: "text/csv", title: fileName }); } catch { /* mock/web: notice already shown */ }
2363 |   };
2364 |   return (
2365 |       <VStack gap={4}>
2366 |         <HStack gap={2} justify="between" vAlign="center">
2367 |           <HStack gap={2} vAlign="center">
2368 |             <Heading level={1}>Account</Heading>
2369 |             {settings?.googleEmail ? (
2370 |               <Badge label="Drive connected" variant="success" />
2371 |             ) : (
2372 |               <Badge label="Not connected" variant="warning" />
2373 |             )}
2374 |           </HStack>
2375 |         </HStack>
2376 |         <Feedback message={error} isError />
2377 |         <Feedback message={notice} />
2378 |         <Section>
2379 |           <VStack gap={3}>
2380 |             <Heading level={2}>License</Heading>
2381 |             {license?.status === "valid" ? (
2382 |               <Badge label="Active" variant="success" />
2383 |             ) : (
2384 |               <>
2385 |                 {license && license.status !== "missing" && (
2386 |                   <Text type="body" display="block">{license.message}</Text>
2387 |                 )}
2388 |                 <Heading level={3}>Enter your license key</Heading>
2389 |                 {license?.status === "missing" && <Text type="body" display="block">{LICENSE_MSG_ENTITLEMENT_REQUIRED}</Text>}
2390 |                 <TextInput label="License key" value={licenseKeyInput}
2391 |                   onChange={(v) => { setLicenseKeyInput(v); setLicenseError(""); }} />
2392 |                 {licenseError && <Feedback message={licenseError} isError />}
2393 |                 <HStack gap={2} wrap="wrap">
2394 |                   <Button label="Activate license" variant="primary" size="lg"
2395 |                     isDisabled={verifyingLicense || licenseKeyInput.trim() === ""}
2396 |                     onClick={() => void activateLicense()} />
2397 |                   {license && license.status !== "missing" && (
2398 |                     <Button label="Retry license check" variant="secondary" size="lg"
2399 |                       onClick={() => void onRefreshLicense()} />
2400 |                   )}
2401 |                 </HStack>
2402 |               </>
2403 |             )}
2404 |           </VStack>
2405 |         </Section>
2406 |         <Section>
2407 |           <List hasDividers>
2408 |             <ListItem label="Settings"
2409 |               description={settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress
2410 |                 ? `Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`
2411 |                 : "Store name, printer, rounding, theme, max held bills"}
2412 |               endContent={<Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings}>Settings</Button>} />
2413 |             <ListItem label="Insights"
2414 |               description={summary ? "Fast movers, dead stock, discount impact" : "Fast movers, dead stock, reorder alerts"}
2415 |               endContent={<Button label="View Insights" size="lg" variant="secondary" onClick={onOpenInsights}>Insights</Button>} />
2416 |             <ListItem label="CA Reports"
2417 |               description="GST report and Khata statement"
2418 |               endContent={<Button label={showReports ? "Hide CA Reports" : "Open CA Reports"} size="lg" variant="secondary" onClick={() => setShowReports((v) => !v)}>CA Reports</Button>} />
2419 |             <ListItem label="Dashboard"
2420 |               description="Payables due, overdue and account status"
2421 |               endContent={<Button label="View Dashboard" size="lg" variant="secondary" onClick={onOpenDashboard}>Dashboard</Button>} />
2422 |             <ListItem label="Feedback"
2423 |               description="Tell us what to improve in billing and stock"
2424 |               endContent={<Badge label="Coming soon" variant="warning" />} />
2425 |             <ListItem label="Help"
2426 |               description="Use Bill, Stock, Khata and Acc tabs. History opens from the Bill header."
2427 |               endContent={<Badge label="Coming soon" variant="warning" />} />
2428 |           </List>
2429 |           {showReports && (
2430 |             <VStack gap={3} padding={2}>
2431 |               <Heading level={3}>CA Reports</Heading>
2432 |               <TextInput label="Report month (YYYY-MM)" value={reportMonth} onChange={setReportMonth} placeholder="YYYY-MM" />
2433 |               <HStack gap={2} wrap="wrap">
2434 |                 <Button label="Export GST Report" size="lg" variant="secondary" onClick={async () => {
2435 |                   const res = await run(() => api.exportGstReportCsv(reportMonth));
2436 |                   if (res?.ok) { setNotice(`GST report exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2437 |                 }} />
2438 |                 <Button label="Export Khata Statement" size="lg" variant="secondary" onClick={async () => {
2439 |                   const res = await run(() => api.exportKhataStatementCsv());
2440 |                   if (res?.ok) { setNotice(`Khata statement exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2441 |                 }} />
2442 |               </HStack>
2443 |             </VStack>
2444 |           )}
2445 |         </Section>
2446 |         <CollapsibleGroup type="single" value={openAccordion ?? ""} onChange={(v) => setOpenAccordion(typeof v === "string" && v ? v : null)}>
2447 |           <Section>
2448 |             <Collapsible value="drive-backup" trigger={<Heading level={3}>Drive Sync &amp; Offline Backup</Heading>}>
2449 |               <VStack gap={4}>
2450 |                 <Heading level={3}>Google Drive Sync</Heading>
2451 |                 <VStack gap={3}>
2452 |                   {settings?.googleEmail ? (
2453 |                     <Text type="body" display="block">{`Google Account: ${settings.googleEmail}`}</Text>
2454 |                   ) : (
2455 |                     <Text type="body" color="secondary">Google Drive not connected</Text>
2456 |                   )}
2457 |                   <Text type="body" hasTabularNumbers display="block">
2458 |                     {settings?.lastDriveBackupAt ? `Last Drive backup ${settings.lastDriveBackupAt} (${settings.lastDriveBackupSizeBytes ?? 0} bytes)` : "No Drive backup yet"}
2459 |                   </Text>
2460 |                   {!settings?.googleEmail && (
2461 |                     <TextInput label="Google Client ID" value={clientId} onChange={setClientId} placeholder="Google Desktop/Android Client ID" />
2462 |                   )}
2463 |                   <HStack gap={2} wrap="wrap">
2464 |                     <Button label="Connect Google Drive" size="lg" variant="secondary" onClick={async () => {
2465 |                       const res = await run(() => api.googleDriveConnect(clientId), "Google Drive connected");
2466 |                       if (res?.ok) { onSaved(); await refreshDriveList(); }
2467 |                     }} />
2468 |                     {settings?.googleEmail && (
2469 |                       <Button label="Disconnect Google Drive" size="lg" variant="ghost" onClick={async () => {
2470 |                         const res = await run(() => api.googleDriveDisconnect(), "Google Drive disconnected");
2471 |                         if (res?.ok) onSaved();
2472 |                       }} />
2473 |                     )}
2474 |                   </HStack>
2475 |                   <Button label="Backup to Google Drive Now" size="lg" variant="primary" onClick={async () => {
2476 |                     const res = await run(() => api.googleDriveBackupNow(), "Google Drive backup created");
2477 |                     if (res?.ok) { setNotice(`Google Drive backup created: ${res.value.fileName}`); onSaved(); await refreshDriveList(); }
2478 |                   }} />
2479 |                   <Button label="Restore from Google Drive" size="lg" variant="secondary" onClick={async () => {
2480 |                     let backups = driveBackups;
2481 |                     if (backups.length === 0) { const lr = await api.googleDriveListBackups(); if (lr.ok) { backups = lr.value; setDriveBackups(lr.value); } }
2482 |                     const fileId = backups[0]?.fileId ?? backups[0]?.file_id ?? "";
2483 |                     const res = await run(() => api.googleDriveRestore(fileId), "Restored from Google Drive");
2484 |                     if (res?.ok) onSaved();
2485 |                   }} />
2486 |                   {driveBackups.length > 0 && (
2487 |                     <List hasDividers header={<Heading level={3}>Drive Backups</Heading>}>
2488 |                       {driveBackups.map((b) => (
2489 |                         <ListItem key={b.fileId} label={b.fileName} description={`${b.createdAt} • ${b.sizeBytes} bytes`} />
2490 |                       ))}
2491 |                     </List>
2492 |                   )}
2493 |                 </VStack>
2494 |                 <Heading level={3}>Offline Backup</Heading>
2495 |                 <VStack gap={3}>
2496 |                   <TextInput label="Backup file path" value={backupPath} onChange={setBackupPath} placeholder="Export a backup first" />
2497 |                   <HStack gap={2} wrap="wrap">
2498 |                     <Button label="Export backup" size="lg" variant="primary" onClick={async () => {
2499 |                       const res = await run(() => api.exportBackupFile(), "Backup exported");
2500 |                       if (res?.ok) { setLastBackup(res.value); setBackupPath(res.value.path); setNotice(`Backup exported: ${res.value.path}`); }
2501 |                     }} />
2502 |                     <Button label="Preview backup" size="lg" variant="secondary" onClick={async () => {
2503 |                       if (!backupPath) { setError("Export a backup first"); return; }
2504 |                       const res = await run(() => api.previewBackupFile(backupPath));
2505 |                       if (res?.ok) setNotice(`Backup preview valid: ${res.value.invoiceCount} invoices, ${res.value.productCount} products`);
2506 |                     }} />
2507 |                     <Button label="Restore backup" size="lg" variant="secondary" onClick={async () => {
2508 |                       if (!backupPath) { setError("Export a backup first"); return; }
2509 |                       const res = await run(() => api.restoreBackupFile(backupPath), "Backup restored");
2510 |                       if (res?.ok) { setNotice(`Backup restored: ${res.value.invoiceCount} invoices`); onSaved(); }
2511 |                     }} />
2512 |                   </HStack>
2513 |                   {lastBackup && <Text type="body" hasTabularNumbers display="block">{`SHA-256 ${lastBackup.sha256}`}</Text>}
2514 |                 </VStack>
2515 |               </VStack>
2516 |             </Collapsible>
2517 |           </Section>
2518 |         </CollapsibleGroup>
2519 |         <Text type="supporting" display="block">Legal: Hal-Khata POS — local billing; data stays on this device.</Text>
2520 |       </VStack>
2521 |   );
2522 | }
```

## apps/pos/src/services/b11Pure.ts
```
   1 | export const MAX_CREDIT_DAYS = 365;
   2 | export const MAX_ALLOCATIONS_PER_PO = 200;
   3 | export const MAX_OVERDUE_BUCKETS = 4;
   4 | export const MAX_SUPPLIERS_LISTED = 500;
   5 | export const MAX_DRAWER_ITEMS = 50;
   6 | export const OVERDUE_CUTOFF_DAYS = 90;
   7 | 
   8 | export interface OpenPoRef {
   9 |   poId: string;
  10 |   openBalancePaise: number;
  11 |   dueDate: string | null;
  12 |   createdAt: string;
  13 | }
  14 | 
  15 | export interface PlannedAllocation {
  16 |   poId: string;
  17 |   openBalancePaise: number;
  18 |   allocatePaise: number;
  19 |   dueDate: string | null;
  20 |   createdAt: string;
  21 | }
  22 | 
  23 | export interface OverdueBucket {
  24 |   label: string;
  25 |   minDays: number;
  26 |   maxDays: number | null;
  27 |   amountPaise: number;
  28 | }
  29 | 
  30 | export interface AgingSummary {
  31 |   payablesDuePaise: number;
  32 |   overdueOver90Paise: number;
  33 |   dueDateMissingPoCount: number;
  34 |   overdueBuckets: OverdueBucket[];
  35 | }
  36 | 
  37 | export interface GstBreakup {
  38 |   taxablePaise: number;
  39 |   cgstPaise: number;
  40 |   sgstPaise: number;
  41 |   roundOffPaise: number;
  42 |   totalPaise: number;
  43 | }
  44 | 
  45 | type Ymd = [number, number, number];
  46 | 
  47 | function parseYmd(s: string): Ymd | null {
  48 |   const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
  49 |   if (!match) return null;
  50 |   const y = Number(match[1]);
  51 |   const m = Number(match[2]);
  52 |   const d = Number(match[3]);
  53 |   if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  54 |   return [y, m, d];
  55 | }
  56 | 
  57 | function daysFromCivil([y0, m, d]: Ymd): number {
  58 |   const y = m <= 2 ? y0 - 1 : y0;
  59 |   const era = Math.floor(y / 400);
  60 |   const yoe = y - era * 400;
  61 |   const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
  62 |   const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  63 |   return era * 146097 + doe - 719468;
  64 | }
  65 | 
  66 | function civilFromDays(z0: number): Ymd {
  67 |   const z = z0 + 719468;
  68 |   const era = Math.floor(z / 146097);
  69 |   const doe = z - era * 146097;
  70 |   const yoe = Math.floor(
  71 |     (doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365,
  72 |   );
  73 |   const y = yoe + era * 400;
  74 |   const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  75 |   const mp = Math.floor((5 * doy + 2) / 153);
  76 |   const d = doy - Math.floor((153 * mp + 2) / 5) + 1;
  77 |   const m = mp < 10 ? mp + 3 : mp - 9;
  78 |   return [m <= 2 ? y + 1 : y, m, d];
  79 | }
  80 | 
  81 | function formatYmd([y, m, d]: Ymd): string {
  82 |   return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  83 | }
  84 | 
  85 | export function computeDueDate(createdAtIso: string, creditDays: number): string {
  86 |   const ymd = parseYmd(createdAtIso);
  87 |   if (!ymd) return "";
  88 |   return formatYmd(civilFromDays(daysFromCivil(ymd) + creditDays));
  89 | }
  90 | 
  91 | export function overdueDays(dueDate: string, todayUtcYyyymmdd: string): number {
  92 |   const due = parseYmd(dueDate);
  93 |   const today = parseYmd(todayUtcYyyymmdd);
  94 |   if (!due || !today) return Number.MIN_SAFE_INTEGER;
  95 |   return daysFromCivil(today) - daysFromCivil(due);
  96 | }
  97 | 
  98 | function encodeComponent(s: string): string {
  99 |   return encodeURIComponent(s).replace(
 100 |     /[!'()*]/g,
 101 |     (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
 102 |   );
 103 | }
 104 | 
 105 | export function buildUpiUri(upiId: string, shopName: string, totalPaise: number, note: string): string {
 106 |   const sign = totalPaise < 0 ? "-" : "";
 107 |   const abs = Math.abs(totalPaise);
 108 |   const amount = `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
 109 |   return `upi://pay?pa=${encodeComponent(upiId)}&pn=${encodeComponent(shopName)}&am=${amount}&cu=INR&tn=${encodeComponent(note)}`;
 110 | }
 111 | 
 112 | function compareStr(a: string, b: string): number {
 113 |   return a < b ? -1 : a > b ? 1 : 0;
 114 | }
 115 | 
 116 | export function planFifoAllocations(
 117 |   openPos: OpenPoRef[],
 118 |   amountPaise: number,
 119 | ): { ok: true; lines: PlannedAllocation[] } | { ok: false; error: string } {
 120 |   if (amountPaise <= 0) {
 121 |     return { ok: false, error: "amount_paise must be positive" };
 122 |   }
 123 |   const candidates = openPos
 124 |     .filter((p) => p.openBalancePaise > 0)
 125 |     .sort((a, b) => compareStr(a.createdAt, b.createdAt) || compareStr(a.poId, b.poId));
 126 | 
 127 |   let remaining = amountPaise;
 128 |   const lines: PlannedAllocation[] = [];
 129 |   for (const po of candidates) {
 130 |     if (remaining === 0) break;
 131 |     const allocate = Math.min(po.openBalancePaise, remaining);
 132 |     lines.push({
 133 |       poId: po.poId,
 134 |       openBalancePaise: po.openBalancePaise,
 135 |       allocatePaise: allocate,
 136 |       dueDate: po.dueDate,
 137 |       createdAt: po.createdAt,
 138 |     });
 139 |     remaining -= allocate;
 140 |   }
 141 |   if (remaining > 0) {
 142 |     return { ok: false, error: "insufficient_dues" };
 143 |   }
 144 |   if (lines.length > MAX_DRAWER_ITEMS) {
 145 |     return { ok: false, error: "Too many allocation lines" };
 146 |   }
 147 |   return { ok: true, lines };
 148 | }
 149 | 
 150 | export function bucketOverduePos(openPos: OpenPoRef[], todayUtcYyyymmdd: string): AgingSummary {
 151 |   const summary: AgingSummary = {
 152 |     payablesDuePaise: 0,
 153 |     overdueOver90Paise: 0,
 154 |     dueDateMissingPoCount: 0,
 155 |     overdueBuckets: [
 156 |       { label: "0-30", minDays: 0, maxDays: 30, amountPaise: 0 },
 157 |       { label: "31-60", minDays: 31, maxDays: 60, amountPaise: 0 },
 158 |       { label: "61-90", minDays: 61, maxDays: 90, amountPaise: 0 },
 159 |       { label: ">90", minDays: 91, maxDays: null, amountPaise: 0 },
 160 |     ],
 161 |   };
 162 | 
 163 |   for (const po of openPos) {
 164 |     if (po.openBalancePaise <= 0) continue;
 165 |     summary.payablesDuePaise += po.openBalancePaise;
 166 |     if (po.dueDate === null) {
 167 |       summary.dueDateMissingPoCount += 1;
 168 |       continue;
 169 |     }
 170 |     const d = overdueDays(po.dueDate, todayUtcYyyymmdd);
 171 |     if (d < 0) continue;
 172 |     const idx = d <= 30 ? 0 : d <= 60 ? 1 : d <= 90 ? 2 : 3;
 173 |     summary.overdueBuckets[idx].amountPaise += po.openBalancePaise;
 174 |     if (d > OVERDUE_CUTOFF_DAYS) {
 175 |       summary.overdueOver90Paise += po.openBalancePaise;
 176 |     }
 177 |   }
 178 |   return summary;
 179 | }
 180 | 
 181 | export function computeGstBreakup(
 182 |   totalPaise: number,
 183 |   roundOffPaise: number,
 184 |   cgstPaise: number,
 185 |   sgstPaise: number,
 186 |   gstin?: string | null,
 187 | ): GstBreakup | null {
 188 |   if (gstin == null || gstin.trim() === "") return null;
 189 |   const taxable = totalPaise - roundOffPaise - cgstPaise - sgstPaise;
 190 |   if (taxable < 0) return null;
 191 |   return {
 192 |     taxablePaise: taxable,
 193 |     cgstPaise,
 194 |     sgstPaise,
 195 |     roundOffPaise,
 196 |     totalPaise,
 197 |   };
 198 | }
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
   8 | 
   9 | export {
  10 |   computeDueDate, overdueDays, buildUpiUri, planFifoAllocations, bucketOverduePos, computeGstBreakup,
  11 |   MAX_CREDIT_DAYS, MAX_ALLOCATIONS_PER_PO, MAX_OVERDUE_BUCKETS, MAX_SUPPLIERS_LISTED, MAX_DRAWER_ITEMS,
  12 |   OVERDUE_CUTOFF_DAYS,
  13 | } from './b11Pure';
  14 | 
  15 | export type Unit = 'pcs' | 'kg' | 'g' | 'ltr';
  16 | 
  17 | export type Result<T, E = PosApiError> =
  18 |   | { readonly ok: true; readonly value: T }
  19 |   | { readonly ok: false; readonly error: E };
  20 | 
  21 | export type PosApiErrorCode =
  22 |   | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  23 |   | 'not_found' | 'empty_cart' | 'customer_required'
  24 |   | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers' | 'not_implemented'
  25 |   | 'printer_not_configured'
  26 |   | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict'
  27 |   | 'invoice_sequence_exhausted'
  28 |   | 'license_expired' | 'entitlement_required' | 'clock_rollback';
  29 | 
  30 | // --- b-10 license key / lease (locked §3.2) ---
  31 | export type LicenseStatus = 'valid' | 'expired' | 'missing' | 'clock_rollback';
  32 | export interface LicenseKey { key: string; issued_at: string; expires_at: string; plan: string; signature: string }
  33 | export interface Lease { license_key: string; last_seen: string; expires_at: string }
  34 | export interface LeaseInput { license_key: string }
  35 | export interface LicenseCheckResult {
  36 |   status: LicenseStatus;
  37 |   errorCode?: 'LICENSE_EXPIRED' | 'ENTITLEMENT_REQUIRED' | 'CLOCK_ROLLBACK';
  38 |   message: string;
  39 | }
  40 | export const LICENSE_EXPIRED = 'LICENSE_EXPIRED';
  41 | export const ENTITLEMENT_REQUIRED = 'ENTITLEMENT_REQUIRED';
  42 | export const CLOCK_ROLLBACK = 'CLOCK_ROLLBACK';
  43 | export const LICENSE_GRACE_DAYS = 14;
  44 | const TAURI_MAX_HELD_BILLS_KEY = 'hal-khata-max-held-bills';
  45 | 
  46 | export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }
  47 | 
  48 | export interface Product {
  49 |   id: string; name: string; sku: string; unit: Unit;
  50 |   unitPricePaise: number; mrpPaise: number; gstRateBps: 0|500|1200|1800|2800;
  51 |   stockQty: number; lowThreshold: number; costPaise: number;
  52 |   imagePath: string | null;
  53 |   barcode: string | null;
  54 | }
  55 | export interface CartItem {
  56 |   productId: string; qty: number; unitPricePaise: number;
  57 |   batchId: string | null;
  58 |   costPricePaise: number | null;
  59 | }
  60 | 
  61 | export type PrinterDeviceType = 'bluetooth' | 'usb';
  62 | export type PrinterType = 'none' | 'bluetooth' | 'usb';
  63 | export type PaperWidth = 58 | 80;
  64 | 
  65 | export interface PrinterInfo {
  66 |   readonly id: string;
  67 |   readonly name: string;
  68 |   readonly type: PrinterDeviceType;
  69 |   readonly address: string;
  70 |   readonly paperWidth: PaperWidth;
  71 | }
  72 | 
  73 | export interface StoreSettingsHardware {
  74 |   readonly printerType: PrinterType;
  75 |   readonly printerName: string;
  76 |   readonly printerAddress: string;
  77 |   readonly paperWidth: PaperWidth;
  78 |   readonly autoPrint: boolean;
  79 | }
  80 | 
  81 | export interface PrintResult {
  82 |   readonly success: boolean;
  83 |   readonly message?: string;
  84 | }
  85 | 
  86 | export type RoundOffMode = 'customer' | 'shop' | 'off';
  87 | 
  88 | export interface StoreSettings {
  89 |   readonly id: string;
  90 |   readonly shopName: string;
  91 |   readonly upiId: string | null;
  92 |   readonly phone: string | null;
  93 |   readonly address: string | null;
  94 |   readonly gstin: string | null;
  95 |   readonly updatedAt: string;
  96 |   readonly invoicePrefix: string;
  97 |   readonly hardware: StoreSettingsHardware;
  98 |   readonly roundOffMode: RoundOffMode;
  99 |   readonly round_off_mode?: RoundOffMode;
 100 |   readonly googleEmail: string | null;
 101 |   readonly googleRefreshToken: string | null;
 102 |   readonly googleClientId: string | null;
 103 |   readonly lastDriveBackupAt: string | null;
 104 |   readonly lastDriveBackupSizeBytes: number | null;
 105 |   readonly maxHeldBills?: number;
 106 |   readonly max_held_bills?: number;
 107 |   readonly shopLogoDataUrl?: string | null;
 108 | }
 109 | 
 110 | export interface BackupArtifact {
 111 |   readonly path: string; readonly file_name: string; readonly fileName: string;
 112 |   readonly size_bytes: number; readonly sizeBytes: number;
 113 |   readonly sha256: string; readonly created_at: string; readonly createdAt: string;
 114 | }
 115 | export interface BackupPreview {
 116 |   readonly valid: boolean; readonly magic_ok: boolean; readonly magicOk: boolean;
 117 |   readonly sha256_ok: boolean; readonly sha256Ok: boolean;
 118 |   readonly invoice_count: number; readonly invoiceCount: number;
 119 |   readonly product_count: number; readonly productCount: number;
 120 |   readonly shop_name: string | null; readonly shopName: string | null;
 121 | }
 122 | export interface RestoreResult {
 123 |   readonly restored: boolean; readonly invoice_count: number; readonly invoiceCount: number;
 124 |   readonly product_count: number; readonly productCount: number;
 125 |   readonly settings_restored: boolean; readonly settingsRestored: boolean;
 126 | }
 127 | export interface ReportArtifact {
 128 |   readonly path: string; readonly file_name: string; readonly fileName: string;
 129 |   readonly mime_type: string; readonly mimeType: string;
 130 |   readonly record_count: number; readonly recordCount: number;
 131 | }
 132 | export interface GoogleDriveStatus {
 133 |   readonly connected: boolean; readonly email: string | null;
 134 |   readonly last_backup_at: string | null; readonly lastBackupAt: string | null;
 135 |   readonly last_backup_size_bytes: number | null; readonly lastBackupSizeBytes: number | null;
 136 | }
 137 | export interface GoogleDriveBackupInfo {
 138 |   readonly file_id: string; readonly fileId: string;
 139 |   readonly file_name: string; readonly fileName: string;
 140 |   readonly size_bytes: number; readonly sizeBytes: number;
 141 |   readonly created_at: string; readonly createdAt: string;
 142 | }
 143 | export interface InsightsReport {
 144 |   items: StockInsight[];
 145 |   expected_revenue_paise: number; expectedRevenuePaise?: number;
 146 |   collected_revenue_paise: number; collectedRevenuePaise?: number;
 147 |   total_discount_paise: number; totalDiscountPaise?: number;
 148 |   discount_rate_bps: number; discountRateBps?: number;
 149 |   net_margin_after_discount_paise: number; netMarginAfterDiscountPaise?: number;
 150 | }
 151 | export interface CheckoutInput {
 152 |   paymentMode: Invoice['paymentMode'];
 153 |   discountPaise?: number;
 154 |   roundOffPaise?: number;
 155 |   roundOffMode?: RoundOffMode;
 156 |   customerId?: string;
 157 | }
 158 | export type UpdateStoreSettingsInput = {
 159 |   shopName?: string; upiId?: string | null; phone?: string | null;
 160 |   address?: string | null; gstin?: string | null; invoicePrefix?: string;
 161 |   hardware?: Partial<StoreSettingsHardware>;
 162 |   roundOffMode?: RoundOffMode;
 163 |   maxHeldBills?: number;
 164 |   max_held_bills?: number;
 165 |   googleEmail?: string | null;
 166 |   googleRefreshToken?: string | null;
 167 |   googleClientId?: string | null;
 168 |   clearPrinter?: boolean;
 169 |   clearGoogleAccount?: boolean;
 170 |   shopLogoDataUrl?: string | null;
 171 | };
 172 | 
 173 | export interface ProductBatch {
 174 |   readonly id: string;
 175 |   readonly productId: string;
 176 |   readonly batchCode: string;
 177 |   readonly costPricePaise: number;
 178 |   readonly qtyReceived: number;
 179 |   readonly qtyRemaining: number;
 180 |   readonly expiryDate: string | null;
 181 |   readonly createdAt: string;
 182 | }
 183 | 
 184 | export type ScanResolution =
 185 |   | { type: 'batch'; productId: string; productName: string; sku: string; batchId: string; batchCode: string }
 186 |   | { type: 'product'; productId: string; productName: string; sku: string; batchId: null; batchCode: null }
 187 |   | { type: 'variant'; products: readonly ScanVariantItem[] }
 188 |   | { type: 'not_found'; code: string };
 189 | 
 190 | export interface ScanVariantItem {
 191 |   readonly productId: string;
 192 |   readonly productName: string;
 193 |   readonly sku: string;
 194 |   readonly stockQty: number;
 195 |   readonly unitPricePaise: number;
 196 |   readonly unit: string;
 197 | }
 198 | 
 199 | export interface ImportProduct {
 200 |   readonly name: string;
 201 |   readonly sellingPriceRupees: number;
 202 |   readonly costPriceRupees: number;
 203 |   readonly stockQty: number;
 204 |   readonly unit: Unit;
 205 |   readonly gstRatePercent: 0 | 5 | 12 | 18 | 28;
 206 |   readonly barcode: string | null;
 207 | }
 208 | 
 209 | export interface ImportRowResult {
 210 |   readonly index: number;
 211 |   readonly valid: boolean;
 212 |   readonly product: ImportProduct | null;
 213 |   readonly error: string | null;
 214 | }
 215 | 
 216 | export interface ImportResult {
 217 |   readonly imported: number;
 218 |   readonly errors: ImportRowResult[];
 219 | }
 220 | export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
 221 | export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; }
 222 | export interface NewCustomer { name: string; phone?: string; }
 223 | export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
 224 | export interface Invoice {
 225 |   id: string; invoiceNo: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
 226 |   totalPaise: number; roundOffPaise: number; discountPaise: number;
 227 |   paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
 228 | }
 229 | export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }
 230 | 
 231 | export interface Supplier {
 232 |   id: string; name: string; phone: string | null; gstin: string | null;
 233 |   creditBalancePaise: number; creditDays: number; updatedAt: string; deviceId: string;
 234 | }
 235 | export interface NewSupplier {
 236 |   name: string; phone?: string | null; gstin?: string | null; creditDays?: number;
 237 | }
 238 | export interface SupplierDuesEntry {
 239 |   id: string; supplierId: string; amountPaise: number;
 240 |   kind: 'charge' | 'payment'; note: string; createdAt: string;
 241 | }
 242 | export interface NewPurchaseOrderItem {
 243 |   productId: string; batchId?: string | null; qty: number;
 244 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 245 | }
 246 | export interface NewPurchaseOrder {
 247 |   supplierId: string; idempotencyKey?: string | null; creditDays?: number;
 248 |   items: NewPurchaseOrderItem[];
 249 | }
 250 | export interface PurchaseOrder {
 251 |   id: string; supplierId: string; subtotalPaise: number; gstPaise: number;
 252 |   totalPaise: number; creditDays: number | null; dueDate: string | null; openBalancePaise: number;
 253 |   idempotencyKey: string | null; createdAt: string;
 254 | }
 255 | export interface SupplierPaymentAllocationInput { poId: string; amountPaise: number }
 256 | export interface SupplierSettlementLine {
 257 |   poId: string; openBalancePaise: number; allocatePaise: number;
 258 |   dueDate: string | null; createdAt: string;
 259 | }
 260 | export interface SupplierSettlementPreview {
 261 |   supplierId: string; previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number;
 262 |   lines: SupplierSettlementLine[]; allocatedBillNos: string[];
 263 | }
 264 | export interface SupplierPaymentAllocation {
 265 |   id: string; khataEntryId: string; poId: string; debitNoteId: string | null;
 266 |   amountPaise: number; createdAt: string;
 267 | }
 268 | export interface SupplierPaymentVoucher {
 269 |   entry: SupplierDuesEntry; supplierName: string;
 270 |   previousDuePaise: number; paidTodayPaise: number; remainingDuePaise: number;
 271 |   allocatedBillNos: string[]; allocations: SupplierPaymentAllocation[]; createdAt: string;
 272 | }
 273 | export interface OverdueBucket { label: string; minDays: number; maxDays: number | null; amountPaise: number }
 274 | export interface SupplierCreditSummary {
 275 |   supplierId: string; name: string; payablesDuePaise: number;
 276 |   overdueOver90Paise: number; dueDateMissingPoCount: number;
 277 | }
 278 | export interface SupplierCreditDashboard {
 279 |   payablesDuePaise: number; overdueOver90Paise: number; dueDateMissingPoCount: number;
 280 |   overdueBuckets: OverdueBucket[]; suppliers: SupplierCreditSummary[];
 281 | }
 282 | export interface NewDebitNoteItem {
 283 |   productId: string; batchId: string; qty: number;
 284 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 285 | }
 286 | export interface NewDebitNote {
 287 |   supplierId: string; purchaseOrderId?: string | null;
 288 |   idempotencyKey?: string | null; items: NewDebitNoteItem[];
 289 | }
 290 | export interface DebitNote {
 291 |   id: string; supplierId: string; purchaseOrderId: string | null;
 292 |   subtotalPaise: number; gstPaise: number; totalPaise: number;
 293 |   idempotencyKey: string | null; createdAt: string;
 294 | }
 295 | 
 296 | export const MAX_HELD_BILLS = 3;
 297 | export const MAX_CART_ITEMS = 200;
 298 | export const MAX_PRODUCTS = 10000;
 299 | export const MAX_CUSTOMERS = 10000;
 300 | export const MAX_INVOICES = 1000;
 301 | export const MAX_BATCHES_PER_PRODUCT = 100;
 302 | export const MAX_SUPPLIER_QTY = 1000000;
 303 | export const MAX_SUPPLIER_ITEMS = 500;
 304 | export const MAX_IDEMPOTENCY_KEY_LEN = 128;
 305 | export const MAX_IMPORT_ROWS = 1000;
 306 | export const MAX_IMAGE_SIZE_BYTES = 5242880;
 307 | export const MAX_BACKUP_ARCHIVE_BYTES = 52428800;
 308 | export const MAX_BACKUP_DECOMPRESSED_BYTES = 134217728;
 309 | export const MAX_INVOICE_SEQ_PER_FY = 66924;
 310 | export const IST_OFFSET_MS = 19_800_000;
 311 | export const GST_RATES_BPS: readonly number[] = [0, 500, 1200, 1800, 2800];
 312 | 
 313 | export function lineGrossPaise(item: CartItem): number {
 314 |   return Math.round(item.unitPricePaise * item.qty);
 315 | }
 316 | export function lineGstPaiseFor(grossPaise: number, gstRateBps: number): number {
 317 |   return Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps));
 318 | }
 319 | 
 320 | // Canonical SKU rule (spec §3.4), shared TS + Rust:
 321 | // `<INITIALS><PACK>-<SEQ:04>`; pack regex `(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b`.
 322 | export function generateSku(name: string, seq: number): string {
 323 |   const units: Array<[string, string]> = [
 324 |     ['pack', 'P'], ['pcs', 'P'], ['ltr', 'L'], ['kg', 'K'], ['gm', 'G'], ['ml', 'L'], ['pc', 'P'], ['k', 'K'], ['g', 'G'], ['l', 'L'],
 325 |   ];
 326 |   let pack = '';
 327 |   let remainder = name;
 328 |   const m = name.match(/(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b/i);
 329 |   if (m && m.index !== undefined) {
 330 |     const unitLower = m[2].toLowerCase();
 331 |     const norm = units.find(([u]) => u === unitLower)?.[1] ?? '';
 332 |     let num = m[1];
 333 |     if (num.includes('.')) {
 334 |       num = num.replace(/0+$/, '').replace(/\.$/, '');
 335 |       if (num === '') num = '0';
 336 |     }
 337 |     pack = `${num}${norm}`;
 338 |     remainder = name.slice(0, m.index) + name.slice(m.index + m[0].length);
 339 |   }
 340 |   const words = remainder
 341 |     .split(/[\s-]+/)
 342 |     .map((tok) => tok.replace(/[^A-Za-z]/g, ''))
 343 |     .filter((w) => w.length > 0);
 344 |   let initials: string;
 345 |   if (words.length === 0) initials = 'HK';
 346 |   else if (words.length === 1) initials = words[0].slice(0, 3).toUpperCase();
 347 |   else initials = words.slice(0, 3).map((w) => w[0].toUpperCase()).join('');
 348 |   return `${initials}${pack}-${String(seq).padStart(4, '0')}`;
 349 | }
 350 | 
 351 | export function generateBatchCode(sku: string, batchNum: number): string {
 352 |   return `${sku}-B${String(batchNum).padStart(2, '0')}`;
 353 | }
 354 | 
 355 | // --- b-09: FY-scoped invoice numbering helpers (locked §3.2) ---
 356 | 
 357 | export function normalizeStoredInvoicePrefix(raw: string | undefined): string {
 358 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 359 |   const alnum = t.replace(/[^A-Z0-9]/g, '');
 360 |   const sliced = alnum.slice(0, 5);
 361 |   return sliced === '' ? 'INV' : sliced;
 362 | }
 363 | 
 364 | export function parseInvoicePrefix(raw: string | undefined): string | null {
 365 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 366 |   if (t === '') return 'INV';
 367 |   if (!/^[A-Z0-9]{1,5}$/.test(t)) return null;
 368 |   return t;
 369 | }
 370 | 
 371 | export function fyScopeKeyFromUtcMs(utcMs: number): string {
 372 |   const istMs = utcMs + IST_OFFSET_MS;
 373 |   const d = new Date(istMs);
 374 |   const year = d.getUTCFullYear();
 375 |   const month = d.getUTCMonth(); // 0 = Jan ... 3 = Apr
 376 |   const fyStart = month >= 3 ? year : year - 1; // FY starts April
 377 |   return `${String(fyStart % 100).padStart(2, '0')}-${String((fyStart + 1) % 100).padStart(2, '0')}`;
 378 | }
 379 | 
 380 | export function sequenceCode(seq: number): string {
 381 |   const n = seq - 1;
 382 |   const num = (n % 99) + 1;
 383 |   const pair = Math.floor(n / 99);
 384 |   const c1 = String.fromCharCode('A'.charCodeAt(0) + Math.floor(pair / 26));
 385 |   const c2 = String.fromCharCode('A'.charCodeAt(0) + (pair % 26));
 386 |   return `${c1}${c2}${String(num).padStart(2, '0')}`;
 387 | }
 388 | 
 389 | export function formatInvoiceNo(prefix: string, fyKey: string, seq: number): string {
 390 |   return `${prefix}/${fyKey}/${sequenceCode(seq)}`;
 391 | }
 392 | 
 393 | export interface PosApi {
 394 |   listProducts(): Promise<Result<Product[]>>;
 395 |   addProduct(p: Omit<Product,'id'>): Promise<Result<Product>>;
 396 |   updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>>;
 397 |   getProduct(id: string): Promise<Result<Product | null>>;
 398 |   stockIn(productId: string, qty: number): Promise<Result<Product>>;
 399 |   listCustomers(): Promise<Result<Customer[]>>;
 400 |   addCustomer(input: NewCustomer): Promise<Result<Customer>>;
 401 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>>;
 402 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>>;
 403 |   listCart(): Promise<Result<CartItem[]>>;
 404 |   addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
 405 |   updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>>;
 406 |   removeCartItem(productId: string): Promise<Result<CartItem[]>>;
 407 |   clearCart(): Promise<Result<void>>;
 408 |   listHeldBills(): Promise<Result<HeldBill[]>>;
 409 |   holdBill(label: string, customerId?: string): Promise<Result<HeldBill>>;
 410 |   recallHeldBill(id: string): Promise<Result<HeldBill>>;
 411 |   deleteHeldBill(id: string): Promise<Result<void>>;
 412 |   checkout(input: CheckoutInput): Promise<Result<Invoice>>;
 413 |   listInvoices(): Promise<Result<Invoice[]>>;
 414 |   getInvoice(id: string): Promise<Result<Invoice>>;
 415 |   exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>>;
 416 |   previewBackupFile(archivePath: string): Promise<Result<BackupPreview>>;
 417 |   restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>>;
 418 |   exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>>;
 419 |   exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>>;
 420 |   googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>>;
 421 |   googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>>;
 422 |   googleDriveDisconnect(): Promise<Result<void>>;
 423 |   googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>>;
 424 |   googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>>;
 425 |   googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>>;
 426 |   getInsightsSummary(): Promise<Result<InsightsReport>>;
 427 |   listInsights(): Promise<Result<StockInsight[]>>;
 428 |   getStoreSettings(): Promise<Result<StoreSettings>>;
 429 |   updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>>;
 430 |   bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>>;
 431 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>>;
 432 |   listProductBatches(productId: string): Promise<Result<ProductBatch[]>>;
 433 |   resolveScanCode(code: string): Promise<Result<ScanResolution>>;
 434 |   listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
 435 |   printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
 436 |   printTestReceipt(): Promise<Result<PrintResult>>;
 437 |   listSuppliers(): Promise<Result<Supplier[]>>;
 438 |   addSupplier(input: NewSupplier): Promise<Result<Supplier>>;
 439 |   listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>>;
 440 |   recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>;
 441 |   previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>>;
 442 |   recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>>;
 443 |   getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>>;
 444 |   createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>;
 445 |   listPurchaseOrders(): Promise<Result<PurchaseOrder[]>>;
 446 |   createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>;
 447 |   listDebitNotes(): Promise<Result<DebitNote[]>>;
 448 |   licenseCheck(): Promise<Result<LicenseCheckResult>>;
 449 |   licenseVerify(key: string): Promise<Result<LicenseCheckResult>>;
 450 |   licenseLease(input: LeaseInput): Promise<Result<Lease>>;
 451 |   licenseRefresh(key: string): Promise<Result<LicenseCheckResult>>;
 452 | }
 453 | 
 454 | type PosResult<T> = Result<T>;
 455 | 
 456 | // --- Rust snake_case wire types + explicit snake<->camel mapping (spec D21) ---
 457 | export interface RustStoreSettings {
 458 |   id: string; shop_name: string; upi_id: string | null; phone: string | null;
 459 |   address: string | null; gstin: string | null; updated_at: string;
 460 |   invoice_prefix?: string;
 461 |   printer_type: string; printer_name: string; printer_address: string;
 462 |   paper_width_mm: number; auto_print: boolean;
 463 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 464 |   last_drive_backup_at?: string | null; last_drive_backup_size_bytes?: number | null;
 465 |   shop_logo_data_url?: string | null;
 466 | }
 467 | export interface RustNewStoreSettings {
 468 |   shop_name?: string; upi_id?: string | null; phone?: string | null;
 469 |   address?: string | null; gstin?: string | null;
 470 |   printer_type?: string; printer_name?: string; printer_address?: string;
 471 |   paper_width_mm?: number; auto_print?: boolean;
 472 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 473 |   clear_printer?: boolean; clear_google_account?: boolean;
 474 |   invoice_prefix?: string;
 475 |   shop_logo_data_url?: string | null;
 476 | }
 477 | export interface RustProductBatch {
 478 |   id: string; product_id: string; batch_code: string; cost_price_paise: number;
 479 |   qty_received: number; qty_remaining: number; expiry_date: string | null; created_at: string;
 480 | }
 481 | export interface RustImportProduct {
 482 |   name: string; selling_price_rupees: number; cost_price_rupees: number; stock_qty: number;
 483 |   unit: string; gst_rate_percent: number; barcode: string | null;
 484 | }
 485 | export interface RustImportRowResult {
 486 |   index: number; valid: boolean; product: RustImportProduct | null; error: string | null;
 487 | }
 488 | export interface RustImportResult { imported: number; errors: RustImportRowResult[]; }
 489 | 
 490 | export function toStoreSettings(r: RustStoreSettings): StoreSettings {
 491 |   return {
 492 |     id: r.id,
 493 |     shopName: r.shop_name,
 494 |     upiId: r.upi_id,
 495 |     phone: r.phone,
 496 |     address: r.address,
 497 |     gstin: r.gstin,
 498 |     updatedAt: r.updated_at,
 499 |     invoicePrefix: r.invoice_prefix ?? 'INV',
 500 |     hardware: {
 501 |       printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
 502 |       printerName: r.printer_name ?? '',
 503 |       printerAddress: r.printer_address ?? '',
 504 |       paperWidth: r.paper_width_mm === 80 ? 80 : 58,
 505 |       autoPrint: r.auto_print === true,
 506 |     },
 507 |     roundOffMode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 508 |     round_off_mode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 509 |     googleEmail: r.google_email ?? null,
 510 |     googleRefreshToken: r.google_refresh_token ?? null,
 511 |     googleClientId: r.google_client_id ?? null,
 512 |     lastDriveBackupAt: r.last_drive_backup_at ?? null,
 513 |     lastDriveBackupSizeBytes: r.last_drive_backup_size_bytes ?? null,
 514 |     ...(r.shop_logo_data_url !== undefined ? { shopLogoDataUrl: r.shop_logo_data_url } : {}),
 515 |   };
 516 | }
 517 | 
 518 | export function fromNewStoreSettings(ts: UpdateStoreSettingsInput): RustNewStoreSettings {
 519 |   const out: RustNewStoreSettings = {};
 520 |   if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
 521 |   if ('invoicePrefix' in ts && ts.invoicePrefix !== undefined) out.invoice_prefix = ts.invoicePrefix;
 522 |   if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
 523 |   if ('phone' in ts) out.phone = ts.phone ?? null;
 524 |   if ('address' in ts) out.address = ts.address ?? null;
 525 |   if ('gstin' in ts) out.gstin = ts.gstin ?? null;
 526 |   const h = ts.hardware;
 527 |   if (h && 'printerType' in h && h.printerType !== undefined) out.printer_type = h.printerType;
 528 |   if (h && 'printerName' in h && h.printerName !== undefined) out.printer_name = h.printerName;
 529 |   if (h && 'printerAddress' in h && h.printerAddress !== undefined) out.printer_address = h.printerAddress;
 530 |   if (h && 'paperWidth' in h && h.paperWidth !== undefined) out.paper_width_mm = h.paperWidth;
 531 |   if (h && 'autoPrint' in h && h.autoPrint !== undefined) out.auto_print = h.autoPrint;
 532 |   if (ts.roundOffMode !== undefined) out.round_off_mode = ts.roundOffMode;
 533 |   if ('googleEmail' in ts && ts.googleEmail !== undefined) out.google_email = ts.googleEmail ?? null;
 534 |   if ('googleRefreshToken' in ts && ts.googleRefreshToken !== undefined) out.google_refresh_token = ts.googleRefreshToken ?? null;
 535 |   if ('googleClientId' in ts && ts.googleClientId !== undefined) out.google_client_id = ts.googleClientId ?? null;
 536 |   if (ts.clearPrinter !== undefined) out.clear_printer = ts.clearPrinter;
 537 |   if (ts.clearGoogleAccount !== undefined) out.clear_google_account = ts.clearGoogleAccount;
 538 |   if ('shopLogoDataUrl' in ts && ts.shopLogoDataUrl !== undefined) out.shop_logo_data_url = ts.shopLogoDataUrl ?? null;
 539 |   return out;
 540 | }
 541 | export function toProductBatch(r: RustProductBatch): ProductBatch {
 542 |   return {
 543 |     id: r.id, productId: r.product_id, batchCode: r.batch_code, costPricePaise: r.cost_price_paise,
 544 |     qtyReceived: r.qty_received, qtyRemaining: r.qty_remaining, expiryDate: r.expiry_date, createdAt: r.created_at,
 545 |   };
 546 | }
 547 | export function fromImportProduct(ts: ImportProduct): RustImportProduct {
 548 |   return {
 549 |     name: ts.name, selling_price_rupees: ts.sellingPriceRupees, cost_price_rupees: ts.costPriceRupees,
 550 |     stock_qty: ts.stockQty, unit: ts.unit, gst_rate_percent: ts.gstRatePercent, barcode: ts.barcode,
 551 |   };
 552 | }
 553 | export function toImportProduct(r: RustImportProduct): ImportProduct {
 554 |   return {
 555 |     name: r.name, sellingPriceRupees: r.selling_price_rupees, costPriceRupees: r.cost_price_rupees,
 556 |     stockQty: r.stock_qty, unit: r.unit as Unit,
 557 |     gstRatePercent: r.gst_rate_percent as ImportProduct['gstRatePercent'], barcode: r.barcode,
 558 |   };
 559 | }
 560 | export function toImportResult(r: RustImportResult): ImportResult {
 561 |   return {
 562 |     imported: r.imported,
 563 |     errors: r.errors.map((e) => ({
 564 |       index: e.index, valid: e.valid,
 565 |       product: e.product ? toImportProduct(e.product) : null, error: e.error,
 566 |     })),
 567 |   };
 568 | }
 569 | 
 570 | function mapResult<T, U>(r: PosResult<T>, f: (v: T) => U): PosResult<U> {
 571 |   return r.ok ? { ok: true, value: f(r.value as T) } : r;
 572 | }
 573 | 
 574 | // --- Extended structs (spec §4.2): Rust snake_case <-> TS camelCase ---
 575 | export interface RustProduct {
 576 |   id: string; name: string; sku: string; unit: Unit;
 577 |   unit_price_paise: number; mrp_paise: number; gst_rate_bps: number;
 578 |   stock_qty: number; low_threshold: number; cost_paise: number;
 579 |   image_path: string | null; barcode: string | null;
 580 |   updated_at: string; device_id: string;
 581 | }
 582 | export interface RustCartItem {
 583 |   product_id: string; qty: number; unit_price_paise: number;
 584 |   batch_id: string | null; cost_price_paise: number | null;
 585 | }
 586 | export interface RustHeldBill {
 587 |   id: string; label: string; items: RustCartItem[]; createdAt: string; customerId?: string;
 588 | }
 589 | export interface RustInvoice {
 590 |   id: string; invoice_no: string; items: RustCartItem[];
 591 |   subtotal_paise: number; gst_paise: number; cgst_paise: number; sgst_paise: number;
 592 |   total_paise: number; round_off_paise: number; discount_paise: number;
 593 |   payment_mode: Invoice['paymentMode']; customer_id?: string; created_at: string;
 594 | }
 595 | 
 596 | export interface RustSupplier {
 597 |   id: string; name: string; phone: string | null; gstin: string | null;
 598 |   credit_balance_paise: number; credit_days: number; updated_at: string; device_id: string;
 599 | }
 600 | export interface RustNewSupplier {
 601 |   name: string; phone?: string | null; gstin?: string | null; credit_days?: number | null;
 602 | }
 603 | export interface RustSupplierDuesEntry {
 604 |   id: string; supplier_id: string; amount_paise: number;
 605 |   kind: 'charge' | 'payment'; note: string; created_at: string;
 606 | }
 607 | export interface RustNewPurchaseOrderItem {
 608 |   product_id: string; batch_id: string | null; qty: number;
 609 |   cost_price_paise: number; gst_rate_bps: number;
 610 | }
 611 | export interface RustNewPurchaseOrder {
 612 |   supplier_id: string; idempotency_key: string | null; credit_days?: number | null;
 613 |   items: RustNewPurchaseOrderItem[];
 614 | }
 615 | export interface RustPurchaseOrder {
 616 |   id: string; supplier_id: string; subtotal_paise: number; gst_paise: number;
 617 |   total_paise: number; credit_days: number | null; due_date: string | null; open_balance_paise: number;
 618 |   idempotency_key: string | null; created_at: string;
 619 | }
 620 | export interface RustSupplierPaymentAllocationInput { po_id: string; amount_paise: number }
 621 | export interface RustSupplierSettlementLine {
 622 |   po_id: string; open_balance_paise: number; allocate_paise: number;
 623 |   due_date: string | null; created_at: string;
 624 | }
 625 | export interface RustSupplierSettlementPreview {
 626 |   supplier_id: string; previous_due_paise: number; paid_today_paise: number; remaining_due_paise: number;
 627 |   lines: RustSupplierSettlementLine[]; allocated_bill_nos: string[];
 628 | }
 629 | export interface RustSupplierPaymentAllocation {
 630 |   id: string; khata_entry_id: string; po_id: string; debit_note_id: string | null;
 631 |   amount_paise: number; created_at: string;
 632 | }
 633 | export interface RustSupplierPaymentVoucher {
 634 |   entry: RustSupplierDuesEntry; supplier_name: string;
 635 |   previous_due_paise: number; paid_today_paise: number; remaining_due_paise: number;
 636 |   allocated_bill_nos: string[]; allocations: RustSupplierPaymentAllocation[]; created_at: string;
 637 | }
 638 | export interface RustOverdueBucket { label: string; min_days: number; max_days: number | null; amount_paise: number }
 639 | export interface RustSupplierCreditSummary {
 640 |   supplier_id: string; name: string; payables_due_paise: number;
 641 |   overdue_over_90_paise: number; due_date_missing_po_count: number;
 642 | }
 643 | export interface RustSupplierCreditDashboard {
 644 |   payables_due_paise: number; overdue_over_90_paise: number; due_date_missing_po_count: number;
 645 |   overdue_buckets: RustOverdueBucket[]; suppliers: RustSupplierCreditSummary[];
 646 | }
 647 | export interface RustNewDebitNoteItem {
 648 |   product_id: string; batch_id: string; qty: number;
 649 |   cost_price_paise: number; gst_rate_bps: number;
 650 | }
 651 | export interface RustNewDebitNote {
 652 |   supplier_id: string; purchase_order_id: string | null;
 653 |   idempotency_key: string | null; items: RustNewDebitNoteItem[];
 654 | }
 655 | export interface RustDebitNote {
 656 |   id: string; supplier_id: string; purchase_order_id: string | null;
 657 |   subtotal_paise: number; gst_paise: number; total_paise: number;
 658 |   idempotency_key: string | null; created_at: string;
 659 | }
 660 | 
 661 | export function toSupplier(r: RustSupplier): Supplier {
 662 |   return {
 663 |     id: r.id, name: r.name, phone: r.phone, gstin: r.gstin,
 664 |     creditBalancePaise: r.credit_balance_paise, creditDays: r.credit_days, updatedAt: r.updated_at, deviceId: r.device_id,
 665 |   };
 666 | }
 667 | export function fromNewSupplier(input: NewSupplier): RustNewSupplier {
 668 |   return { name: input.name, phone: input.phone ?? null, gstin: input.gstin ?? null, credit_days: input.creditDays ?? null };
 669 | }
 670 | export function fromSupplierPaymentAllocationInput(input: SupplierPaymentAllocationInput): RustSupplierPaymentAllocationInput {
 671 |   return { po_id: input.poId, amount_paise: input.amountPaise };
 672 | }
 673 | export function toSupplierSettlementLine(r: RustSupplierSettlementLine): SupplierSettlementLine {
 674 |   return { poId: r.po_id, openBalancePaise: r.open_balance_paise, allocatePaise: r.allocate_paise, dueDate: r.due_date, createdAt: r.created_at };
 675 | }
 676 | export function toSupplierSettlementPreview(r: RustSupplierSettlementPreview): SupplierSettlementPreview {
 677 |   return {
 678 |     supplierId: r.supplier_id, previousDuePaise: r.previous_due_paise,
 679 |     paidTodayPaise: r.paid_today_paise, remainingDuePaise: r.remaining_due_paise,
 680 |     lines: r.lines.map(toSupplierSettlementLine), allocatedBillNos: r.allocated_bill_nos,
 681 |   };
 682 | }
 683 | export function toSupplierPaymentAllocation(r: RustSupplierPaymentAllocation): SupplierPaymentAllocation {
 684 |   return { id: r.id, khataEntryId: r.khata_entry_id, poId: r.po_id, debitNoteId: r.debit_note_id, amountPaise: r.amount_paise, createdAt: r.created_at };
 685 | }
 686 | export function toSupplierPaymentVoucher(r: RustSupplierPaymentVoucher): SupplierPaymentVoucher {
 687 |   return {
 688 |     entry: toSupplierDuesEntry(r.entry), supplierName: r.supplier_name,
 689 |     previousDuePaise: r.previous_due_paise, paidTodayPaise: r.paid_today_paise,
 690 |     remainingDuePaise: r.remaining_due_paise, allocatedBillNos: r.allocated_bill_nos,
 691 |     allocations: r.allocations.map(toSupplierPaymentAllocation), createdAt: r.created_at,
 692 |   };
 693 | }
 694 | export function toOverdueBucket(r: RustOverdueBucket): OverdueBucket {
 695 |   return { label: r.label, minDays: r.min_days, maxDays: r.max_days, amountPaise: r.amount_paise };
 696 | }
 697 | export function toSupplierCreditDashboard(r: RustSupplierCreditDashboard): SupplierCreditDashboard {
 698 |   return {
 699 |     payablesDuePaise: r.payables_due_paise, overdueOver90Paise: r.overdue_over_90_paise,
 700 |     dueDateMissingPoCount: r.due_date_missing_po_count,
 701 |     overdueBuckets: r.overdue_buckets.map(toOverdueBucket),
 702 |     suppliers: r.suppliers.map((s) => ({
 703 |       supplierId: s.supplier_id, name: s.name, payablesDuePaise: s.payables_due_paise,
 704 |       overdueOver90Paise: s.overdue_over_90_paise, dueDateMissingPoCount: s.due_date_missing_po_count,
 705 |     })),
 706 |   };
 707 | }
 708 | export function toSupplierDuesEntry(r: RustSupplierDuesEntry): SupplierDuesEntry {
 709 |   return {
 710 |     id: r.id, supplierId: r.supplier_id, amountPaise: r.amount_paise,
 711 |     kind: r.kind, note: r.note, createdAt: r.created_at,
 712 |   };
 713 | }
 714 | export function fromNewPurchaseOrder(input: NewPurchaseOrder): RustNewPurchaseOrder {
 715 |   return {
 716 |     supplier_id: input.supplierId,
 717 |     idempotency_key: input.idempotencyKey ?? null,
 718 |     credit_days: input.creditDays ?? null,
 719 |     items: input.items.map((it) => ({
 720 |       product_id: it.productId, batch_id: it.batchId ?? null,
 721 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 722 |     })),
 723 |   };
 724 | }
 725 | export function toPurchaseOrder(r: RustPurchaseOrder): PurchaseOrder {
 726 |   return {
 727 |     id: r.id, supplierId: r.supplier_id, subtotalPaise: r.subtotal_paise,
 728 |     gstPaise: r.gst_paise, totalPaise: r.total_paise,
 729 |     creditDays: r.credit_days, dueDate: r.due_date, openBalancePaise: r.open_balance_paise,
 730 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 731 |   };
 732 | }
 733 | export function fromNewDebitNote(input: NewDebitNote): RustNewDebitNote {
 734 |   return {
 735 |     supplier_id: input.supplierId,
 736 |     purchase_order_id: input.purchaseOrderId ?? null,
 737 |     idempotency_key: input.idempotencyKey ?? null,
 738 |     items: input.items.map((it) => ({
 739 |       product_id: it.productId, batch_id: it.batchId,
 740 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 741 |     })),
 742 |   };
 743 | }
 744 | export function toDebitNote(r: RustDebitNote): DebitNote {
 745 |   return {
 746 |     id: r.id, supplierId: r.supplier_id, purchaseOrderId: r.purchase_order_id,
 747 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise, totalPaise: r.total_paise,
 748 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 749 |   };
 750 | }
 751 | 
 752 | export function toProduct(r: RustProduct): Product {
 753 |   return {
 754 |     id: r.id, name: r.name, sku: r.sku, unit: r.unit,
 755 |     unitPricePaise: r.unit_price_paise, mrpPaise: r.mrp_paise,
 756 |     gstRateBps: r.gst_rate_bps as Product['gstRateBps'],
 757 |     stockQty: r.stock_qty, lowThreshold: r.low_threshold, costPaise: r.cost_paise,
 758 |     imagePath: r.image_path, barcode: r.barcode,
 759 |   };
 760 | }
 761 | export function fromNewProduct(p: Omit<Product, 'id'>) {
 762 |   return {
 763 |     name: p.name, sku: p.sku, unit: p.unit,
 764 |     unit_price_paise: p.unitPricePaise, mrp_paise: p.mrpPaise, gst_rate_bps: p.gstRateBps,
 765 |     stock_qty: p.stockQty, low_threshold: p.lowThreshold, cost_paise: p.costPaise,
 766 |     barcode: p.barcode && p.barcode.trim() !== '' ? p.barcode.trim() : null,
 767 |   };
 768 | }
 769 | export function fromProductPatch(patch: Partial<Product>) {
 770 |   const out: Record<string, unknown> = {};
 771 |   if (patch.name !== undefined) out.name = patch.name;
 772 |   if (patch.sku !== undefined) out.sku = patch.sku;
 773 |   if (patch.unit !== undefined) out.unit = patch.unit;
 774 |   if (patch.unitPricePaise !== undefined) out.unit_price_paise = patch.unitPricePaise;
 775 |   if (patch.mrpPaise !== undefined) out.mrp_paise = patch.mrpPaise;
 776 |   if (patch.gstRateBps !== undefined) out.gst_rate_bps = patch.gstRateBps;
 777 |   if (patch.stockQty !== undefined) out.stock_qty = patch.stockQty;
 778 |   if (patch.lowThreshold !== undefined) out.low_threshold = patch.lowThreshold;
 779 |   if (patch.costPaise !== undefined) out.cost_paise = patch.costPaise;
 780 |   if (patch.barcode !== undefined) out.barcode = patch.barcode;
 781 |   if (patch.imagePath !== undefined) out.image_path = patch.imagePath;
 782 |   return out;
 783 | }
 784 | export function toCartItem(r: RustCartItem): CartItem {
 785 |   return {
 786 |     productId: r.product_id, qty: r.qty, unitPricePaise: r.unit_price_paise,
 787 |     batchId: r.batch_id, costPricePaise: r.cost_price_paise,
 788 |   };
 789 | }
 790 | export function toHeldBill(r: RustHeldBill): HeldBill {
 791 |   return {
 792 |     id: r.id, label: r.label, items: r.items.map(toCartItem), createdAt: r.createdAt,
 793 |     ...(r.customerId ? { customerId: r.customerId } : {}),
 794 |   };
 795 | }
 796 | export function toInvoice(r: RustInvoice): Invoice {
 797 |   return {
 798 |     id: r.id, invoiceNo: r.invoice_no, items: r.items.map(toCartItem),
 799 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise,
 800 |     cgstPaise: r.cgst_paise, sgstPaise: r.sgst_paise, totalPaise: r.total_paise,
 801 |     roundOffPaise: r.round_off_paise, discountPaise: r.discount_paise,
 802 |     paymentMode: r.payment_mode,
 803 |     ...(r.customer_id ? { customerId: r.customer_id } : {}),
 804 |     createdAt: r.created_at,
 805 |   };
 806 | }
 807 | 
 808 | type RustBackupArtifact = { path: string; file_name: string; size_bytes: number; sha256: string; created_at: string };
 809 | type RustBackupPreview = { valid: boolean; magic_ok: boolean; sha256_ok: boolean; invoice_count: number; product_count: number; shop_name: string | null };
 810 | type RustRestoreResult = { restored: boolean; invoice_count: number; product_count: number; settings_restored: boolean };
 811 | type RustReportArtifact = { path: string; file_name: string; mime_type: string; record_count: number };
 812 | type RustGoogleDriveStatus = { connected: boolean; email: string | null; last_backup_at: string | null; last_backup_size_bytes: number | null };
 813 | type RustGoogleDriveBackupInfo = { file_id: string; file_name: string; size_bytes: number; created_at: string };
 814 | type RustInsightsReport = { items: StockInsight[]; expected_revenue_paise: number; collected_revenue_paise: number; total_discount_paise: number; discount_rate_bps: number; net_margin_after_discount_paise: number };
 815 | 
 816 | function toBackupArtifact(r: RustBackupArtifact): BackupArtifact { return { ...r, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 817 | function toBackupPreview(r: RustBackupPreview): BackupPreview { return { ...r, magicOk: r.magic_ok, sha256Ok: r.sha256_ok, invoiceCount: r.invoice_count, productCount: r.product_count, shopName: r.shop_name }; }
 818 | function toRestoreResult(r: RustRestoreResult): RestoreResult { return { ...r, invoiceCount: r.invoice_count, productCount: r.product_count, settingsRestored: r.settings_restored }; }
 819 | function toReportArtifact(r: RustReportArtifact): ReportArtifact { return { ...r, fileName: r.file_name, mimeType: r.mime_type, recordCount: r.record_count }; }
 820 | function toGoogleDriveStatus(r: RustGoogleDriveStatus): GoogleDriveStatus { return { ...r, lastBackupAt: r.last_backup_at, lastBackupSizeBytes: r.last_backup_size_bytes }; }
 821 | function toGoogleDriveBackupInfo(r: RustGoogleDriveBackupInfo): GoogleDriveBackupInfo { return { ...r, fileId: r.file_id, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 822 | function toInsightsReport(r: RustInsightsReport): InsightsReport { return { ...r, expectedRevenuePaise: r.expected_revenue_paise, collectedRevenuePaise: r.collected_revenue_paise, totalDiscountPaise: r.total_discount_paise, discountRateBps: r.discount_rate_bps, netMarginAfterDiscountPaise: r.net_margin_after_discount_paise }; }
 823 | 
 824 | // --- b-10 Rust license wire mapping ---
 825 | type RustLease = { id?: string; license_key: string; last_seen: string; expires_at: string };
 826 | type RustLicenseCheckOutput = { status: string; error_code?: string | null; message: string };
 827 | 
 828 | function toLicenseCheckResult(r: RustLicenseCheckOutput): LicenseCheckResult {
 829 |   const statuses: readonly LicenseStatus[] = ['valid', 'expired', 'missing', 'clock_rollback'];
 830 |   const status = (statuses.includes(r.status as LicenseStatus) ? r.status : 'missing') as LicenseStatus;
 831 |   const codes = [LICENSE_EXPIRED, ENTITLEMENT_REQUIRED, CLOCK_ROLLBACK] as const;
 832 |   const errorCode = (codes as readonly string[]).includes(r.error_code ?? '') ? (r.error_code as LicenseCheckResult['errorCode']) : undefined;
 833 |   return { status, ...(errorCode ? { errorCode } : {}), message: r.message };
 834 | }
 835 | function toLease(r: RustLease): Lease {
 836 |   return { license_key: r.license_key, last_seen: r.last_seen, expires_at: r.expires_at };
 837 | }
 838 | 
 839 | export class TauriPosApi implements PosApi {
 840 |   constructor(private readonly invokeCommand: typeof invoke = invoke) {}
 841 | 
 842 |   async listProducts(): Promise<Result<Product[]>> { const r = await this.invokeCommand<PosResult<RustProduct[]>>('product_list', {}); return mapResult(r, (rows) => rows.map(toProduct)); }
 843 |   async addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_add', { p: fromNewProduct(p) }); return mapResult(r, toProduct); }
 844 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_update', { id, patch: fromProductPatch(patch) }); return mapResult(r, toProduct); }
 845 |   async getProduct(id: string): Promise<Result<Product | null>> { const r = await this.invokeCommand<PosResult<RustProduct | null>>('product_get', { id }); return mapResult(r, (v) => (v ? toProduct(v) : null)); }
 846 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('stock_in', { productId, qty }); return mapResult(r, toProduct); }
 847 |   listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
 848 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> { return this.invokeCommand<PosResult<Customer>>('customer_add', { input }); }
 849 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
 850 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
 851 |   async listCart(): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_list', {}); return mapResult(r, (rows) => rows.map(toCartItem)); }
 852 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_add', { productId, qty, batchId: batchId ?? null }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 853 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_update', { productId, qty }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 854 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_remove', { productId }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 855 |   clearCart(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('cart_clear', {}); }
 856 |   async listHeldBills(): Promise<Result<HeldBill[]>> { const r = await this.invokeCommand<PosResult<RustHeldBill[]>>('held_bill_list', {}); return mapResult(r, (rows) => rows.map(toHeldBill)); }
 857 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); return mapResult(r, toHeldBill); }
 858 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_recall', { id }); return mapResult(r, toHeldBill); }
 859 |   deleteHeldBill(id: string): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('held_bill_delete', { id }); }
 860 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('checkout', { input }); return mapResult(r, toInvoice); }
 861 |   listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
 862 |   private readStoredMaxHeldBills(): number {
 863 |     const raw = storageGet(TAURI_MAX_HELD_BILLS_KEY);
 864 |     const n = raw === null ? NaN : Number(raw);
 865 |     return Number.isInteger(n) && n >= 1 && n <= 10 ? n : 3;
 866 |   }
 867 |   private storeMaxHeldBills(v: number): void {
 868 |     storageSet(TAURI_MAX_HELD_BILLS_KEY, String(v));
 869 |   }
 870 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
 871 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_get', {});
 872 |     return mapResult(r, (s) => {
 873 |       const out = toStoreSettings(s);
 874 |       const maxHeldBills = this.readStoredMaxHeldBills();
 875 |       return { ...out, maxHeldBills, max_held_bills: maxHeldBills };
 876 |     });
 877 |   }
 878 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
 879 |     const rawMaxHeld = input.maxHeldBills !== undefined ? input.maxHeldBills : input.max_held_bills;
 880 |     if (rawMaxHeld !== undefined && (!Number.isInteger(rawMaxHeld) || rawMaxHeld < 1 || rawMaxHeld > 10)) {
 881 |       return { ok: false, error: { code: 'invalid_amount', message: 'maxHeldBills must be an integer between 1 and 10' } };
 882 |     }
 883 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_update', { input: fromNewStoreSettings(input) });
 884 |     return mapResult(r, (s) => {
 885 |       const out = toStoreSettings(s);
 886 |       if (rawMaxHeld !== undefined) this.storeMaxHeldBills(rawMaxHeld);
 887 |       const maxHeldBills = rawMaxHeld !== undefined ? rawMaxHeld : this.readStoredMaxHeldBills();
 888 |       return { ...out, maxHeldBills, max_held_bills: maxHeldBills };
 889 |     });
 890 |   }
 891 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
 892 |     const r = await this.invokeCommand<PosResult<RustImportResult>>('bulk_import_products', { items: items.map(fromImportProduct) });
 893 |     return mapResult(r, toImportResult);
 894 |   }
 895 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
 896 |     return this.invokeCommand<PosResult<string>>('save_product_image', { productId, base64Webp });
 897 |   }
 898 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
 899 |     const r = await this.invokeCommand<PosResult<RustProductBatch[]>>('list_product_batches', { productId });
 900 |     return mapResult(r, (rows) => rows.map(toProductBatch));
 901 |   }
 902 |   // Rust wire is already camelCase fields + "type" tag, matching TS ScanResolution 1:1.
 903 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
 904 |     const r = await this.invokeCommand<PosResult<ScanResolution>>('resolve_scan_code', { code });
 905 |     return r;
 906 |   }
 907 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
 908 |     const r = await this.invokeCommand<PosResult<PrinterInfo[]>>('list_printers', {});
 909 |     return r;
 910 |   }
 911 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
 912 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_receipt', { invoiceId });
 913 |     return r;
 914 |   }
 915 |   async printTestReceipt(): Promise<Result<PrintResult>> {
 916 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_test_receipt', {});
 917 |     return r;
 918 |   }
 919 |   async listInvoices(): Promise<Result<Invoice[]>> { const r = await this.invokeCommand<PosResult<RustInvoice[]>>('invoice_list', {}); return mapResult(r, (rows) => rows.map(toInvoice)); }
 920 |   async getInvoice(id: string): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('invoice_get', { id }); return mapResult(r, toInvoice); }
 921 |   private async resolveDir(explicit?: string): Promise<string> {
 922 |     if (explicit && explicit.trim() !== '') return explicit;
 923 |     try { return await appCacheDir(); } catch { return ''; }
 924 |   }
 925 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> { const r = await this.invokeCommand<PosResult<RustBackupArtifact>>('export_backup_file_cmd', { destDir: await this.resolveDir(destDir) }); return mapResult(r, toBackupArtifact); }
 926 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> { const r = await this.invokeCommand<PosResult<RustBackupPreview>>('preview_backup_file_cmd', { archivePath }); return mapResult(r, toBackupPreview); }
 927 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('restore_backup_file_cmd', { archivePath }); return mapResult(r, toRestoreResult); }
 928 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_gst_report_csv_cmd', { yearMonth, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 929 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_khata_statement_csv_cmd', { customerId: customerId ?? null, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 930 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
 931 |     if (!clientId || clientId.trim() === '') return { ok: false, error: { code: 'invalid_amount', message: 'Google Drive Client ID not configured' } };
 932 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_connect_cmd', { clientId }); return mapResult(r, toGoogleDriveStatus);
 933 |   }
 934 |   async googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
 935 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_complete_code_cmd', { code, clientId: clientId ?? null, codeVerifier: codeVerifier ?? null, redirectUri: redirectUri ?? null }); return mapResult(r, toGoogleDriveStatus);
 936 |   }
 937 |   async googleDriveDisconnect(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('google_drive_disconnect_cmd', {}); }
 938 |   async googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo>>('google_drive_backup_now_cmd', { cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toGoogleDriveBackupInfo); }
 939 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo[]>>('google_drive_list_backups_cmd', {}); return mapResult(r, (rows) => rows.map(toGoogleDriveBackupInfo)); }
 940 |   async googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('google_drive_restore_cmd', { fileId, cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toRestoreResult); }
 941 |   async getInsightsSummary(): Promise<Result<InsightsReport>> { const r = await this.invokeCommand<PosResult<RustInsightsReport>>('insights_summary', {}); return mapResult(r, toInsightsReport); }
 942 |   async listSuppliers(): Promise<Result<Supplier[]>> { const r = await this.invokeCommand<PosResult<RustSupplier[]>>('supplier_list', {}); return mapResult(r, (rows) => rows.map(toSupplier)); }
 943 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> { const r = await this.invokeCommand<PosResult<RustSupplier>>('supplier_add', { input: fromNewSupplier(input) }); return mapResult(r, toSupplier); }
 944 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry[]>>('supplier_dues_list', { supplierId }); return mapResult(r, (rows) => rows.map(toSupplierDuesEntry)); }
 945 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry>>('supplier_payment_record', { supplierId, amountPaise, note: note ?? null }); return mapResult(r, toSupplierDuesEntry); }
 946 |   async previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>> { const r = await this.invokeCommand<PosResult<RustSupplierSettlementPreview>>('supplier_payment_preview', { supplierId, amountPaise, allocations: allocations ? allocations.map(fromSupplierPaymentAllocationInput) : null }); return mapResult(r, toSupplierSettlementPreview); }
 947 |   async recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>> { const r = await this.invokeCommand<PosResult<RustSupplierPaymentVoucher>>('supplier_payment_record_allocated', { supplierId, amountPaise, note: note ?? null, allocations: allocations ? allocations.map(fromSupplierPaymentAllocationInput) : null }); return mapResult(r, toSupplierPaymentVoucher); }
 948 |   async getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>> { const r = await this.invokeCommand<PosResult<RustSupplierCreditDashboard>>('supplier_credit_dashboard', { todayUtcYyyymmdd: new Date().toISOString().slice(0, 10) }); return mapResult(r, toSupplierCreditDashboard); }
 949 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder>>('purchase_order_create', { input: fromNewPurchaseOrder(input) }); return mapResult(r, toPurchaseOrder); }
 950 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder[]>>('purchase_order_list', {}); return mapResult(r, (rows) => rows.map(toPurchaseOrder)); }
 951 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> { const r = await this.invokeCommand<PosResult<RustDebitNote>>('debit_note_create', { input: fromNewDebitNote(input) }); return mapResult(r, toDebitNote); }
 952 |   async listDebitNotes(): Promise<Result<DebitNote[]>> { const r = await this.invokeCommand<PosResult<RustDebitNote[]>>('debit_note_list', {}); return mapResult(r, (rows) => rows.map(toDebitNote)); }
 953 |   async licenseCheck(): Promise<Result<LicenseCheckResult>> {
 954 |     const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_check', {});
 955 |     return mapResult(r, toLicenseCheckResult);
 956 |   }
 957 |   async licenseVerify(key: string): Promise<Result<LicenseCheckResult>> {
 958 |     const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_verify', { input: { key } });
 959 |     return mapResult(r, toLicenseCheckResult);
 960 |   }
 961 |   async licenseLease(input: LeaseInput): Promise<Result<Lease>> {
 962 |     const r = await this.invokeCommand<PosResult<RustLease>>('license_lease', { input: { license_key: input.license_key } });
 963 |     return mapResult(r, toLease);
 964 |   }
 965 |   async licenseRefresh(key: string): Promise<Result<LicenseCheckResult>> {
 966 |     const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_refresh', { input: { key } });
 967 |     return mapResult(r, toLicenseCheckResult);
 968 |   }
 969 | }
 970 | 
 971 | // MockPosApi when VITE_POS_MODE=mock, else TauriPosApi
 972 | export function getPosApi(): PosApi {
 973 |   const mode = (import.meta as unknown as { env?: { VITE_POS_MODE?: string } }).env?.VITE_POS_MODE;
 974 |   return mode === 'mock' ? new MockPosApi() : new TauriPosApi();
 975 | }
 976 | 
 977 | export interface InvoiceTotals {
 978 |   subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
 979 |   totalPaise: number; discountPaise: number; roundOffPaise: number;
 980 | }
 981 | 
 982 | export function previewInvoiceTotals(
 983 |   items: CartItem[], products: Product[], discountPaise = 0, roundOffPaise = 0, roundOffMode?: RoundOffMode,
 984 | ): InvoiceTotals {
 985 |   let subtotalPaise = 0; let gstPaise = 0;
 986 |   for (const item of items) {
 987 |     const product = products.find((p) => p.id === item.productId);
 988 |     const gross = lineGrossPaise(item);
 989 |     subtotalPaise += gross;
 990 |     gstPaise += lineGstPaiseFor(gross, product ? product.gstRateBps : 0);
 991 |   }
 992 |   const cgstPaise = Math.floor(gstPaise / 2);
 993 |   const sgstPaise = gstPaise - cgstPaise;
 994 |   let effectiveRoundOffPaise = roundOffPaise;
 995 |   if (roundOffMode === 'customer' || roundOffMode === 'shop') {
 996 |     const net = subtotalPaise - discountPaise;
 997 |     const rem = ((net % 100) + 100) % 100;
 998 |     effectiveRoundOffPaise = roundOffMode === 'customer' ? (rem === 0 ? 0 : -rem) : (rem === 0 ? 0 : 100 - rem);
 999 |   }
1000 |   const totalPaise = Math.max(0, subtotalPaise - discountPaise + effectiveRoundOffPaise);
1001 |   return { subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, discountPaise, roundOffPaise: effectiveRoundOffPaise };
1002 | }
1003 | 
1004 | const STORAGE_KEY = 'hal-khata-pos-v1';
1005 | const memoryStore: Record<string, string> = {};
1006 | 
1007 | function storageGet(key: string): string | null {
1008 |   try {
1009 |     if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
1010 |   } catch { /* fall through */ }
1011 |   return memoryStore[key] ?? null;
1012 | }
1013 | function storageSet(key: string, value: string): void {
1014 |   memoryStore[key] = value;
1015 |   try {
1016 |     if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
1017 |   } catch { /* in-memory fallback retained */ }
1018 | }
1019 | 
1020 | interface MockKhataEntry extends KhataEntry {
1021 |   invoiceId?: string;
1022 | }
1023 | 
1024 | interface MockState {
1025 |   products: Product[]; customers: Customer[]; khata: MockKhataEntry[];
1026 |   cart: CartItem[]; heldBills: HeldBill[]; invoices: Invoice[];
1027 |   batches: ProductBatch[];
1028 |   storeSettings: StoreSettings;
1029 |   invoiceSequences: Record<string, number>;
1030 |   backupBlob?: string;
1031 |   backupPath?: string;
1032 |   googleBackups?: GoogleDriveBackupInfo[];
1033 |   lastReportCsv?: string;
1034 |   suppliers?: Supplier[];
1035 |   supplierDues?: SupplierDuesEntry[];
1036 |   supplierPaymentAllocations?: SupplierPaymentAllocation[];
1037 |   purchaseOrders?: PurchaseOrder[];
1038 |   debitNotes?: DebitNote[];
1039 |   idempotencyKeys?: Array<{ domain: 'purchase_order' | 'debit_note'; key: string; payloadHash: string; referenceId: string }>;
1040 |   licenseKey?: string;
1041 |   license?: LicenseKey;
1042 |   lease?: Lease;
1043 | }
1044 | 
1045 | // b-09: parseInvoicePrefix and normalizeStoredInvoicePrefix are exported above (§3.2).
1046 | 
1047 | function defaultStoreSettings(): StoreSettings {
1048 |   return {
1049 |     id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
1050 |     updatedAt: new Date().toISOString(),
1051 |     invoicePrefix: 'INV',
1052 |     hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
1053 |     roundOffMode: 'customer', round_off_mode: 'customer',
1054 |     maxHeldBills: 3, max_held_bills: 3,
1055 |     googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
1056 |     shopLogoDataUrl: null,
1057 |   };
1058 | }
1059 | const MOCK_PRINTERS: PrinterInfo[] = [
1060 |   { id: 'mock-bt-1', name: 'RPP02N (Mock)', type: 'bluetooth', address: '00:11:22:33:44:55', paperWidth: 58 },
1061 |   { id: 'mock-usb-1', name: 'USB Printer (Mock)', type: 'usb', address: '/dev/ttyUSB0', paperWidth: 80 },
1062 | ];
1063 | 
1064 | function normalizeState(raw: MockState): MockState {
1065 |   const state: MockState = {
1066 |     products: Array.isArray(raw.products) ? raw.products : [],
1067 |     customers: Array.isArray(raw.customers) ? raw.customers : [],
1068 |     khata: Array.isArray(raw.khata) ? raw.khata : [],
1069 |     cart: Array.isArray(raw.cart) ? raw.cart : [],
1070 |     heldBills: Array.isArray(raw.heldBills) ? raw.heldBills : [],
1071 |     invoices: Array.isArray(raw.invoices) ? raw.invoices : [],
1072 |     batches: Array.isArray(raw.batches) ? raw.batches : [],
1073 |     storeSettings: raw.storeSettings ?? defaultStoreSettings(),
1074 |     invoiceSequences: typeof raw.invoiceSequences === 'object' && raw.invoiceSequences !== null ? raw.invoiceSequences : {},
1075 |     backupBlob: raw.backupBlob, backupPath: raw.backupPath,
1076 |     googleBackups: Array.isArray(raw.googleBackups) ? raw.googleBackups : [],
1077 |     lastReportCsv: raw.lastReportCsv,
1078 |     suppliers: Array.isArray(raw.suppliers) ? raw.suppliers : [],
1079 |     supplierDues: Array.isArray(raw.supplierDues) ? raw.supplierDues : [],
1080 |     supplierPaymentAllocations: Array.isArray(raw.supplierPaymentAllocations) ? raw.supplierPaymentAllocations : [],
1081 |     purchaseOrders: Array.isArray(raw.purchaseOrders) ? raw.purchaseOrders : [],
1082 |     debitNotes: Array.isArray(raw.debitNotes) ? raw.debitNotes : [],
1083 |     idempotencyKeys: Array.isArray(raw.idempotencyKeys) ? raw.idempotencyKeys : [],
1084 |     licenseKey: (() => {
1085 |       const ls = (raw as { licenseState?: { licenseKey?: string; license?: LicenseKey; lease?: Lease } }).licenseState;
1086 |       if (typeof raw.licenseKey === 'string') return raw.licenseKey;
1087 |       if (typeof ls?.licenseKey === 'string') return ls.licenseKey;
1088 |       if (raw.license && typeof raw.license.key === 'string') return raw.license.key;
1089 |       if (ls?.license && typeof ls.license.key === 'string') return ls.license.key;
1090 |       return undefined;
1091 |     })(),
1092 |     license: (() => {
1093 |       const ls = (raw as { licenseState?: { license?: LicenseKey } }).licenseState;
1094 |       const cand = raw.license ?? ls?.license;
1095 |       if (cand && typeof cand === 'object' && typeof cand.key === 'string' && typeof cand.issued_at === 'string' && typeof cand.expires_at === 'string' && typeof cand.plan === 'string' && typeof cand.signature === 'string') {
1096 |         return { key: cand.key, issued_at: cand.issued_at, expires_at: cand.expires_at, plan: cand.plan, signature: cand.signature };
1097 |       }
1098 |       return undefined;
1099 |     })(),
1100 |     lease: (() => {
1101 |       const ls = (raw as { licenseState?: { lease?: Lease } }).licenseState;
1102 |       const cand = raw.lease ?? ls?.lease;
1103 |       if (cand && typeof cand === 'object' && typeof cand.license_key === 'string' && typeof cand.last_seen === 'string' && typeof cand.expires_at === 'string') {
1104 |         return { license_key: cand.license_key, last_seen: cand.last_seen, expires_at: cand.expires_at };
1105 |       }
1106 |       return undefined;
1107 |     })(),
1108 |   };
1109 |   // b-09: migrate legacy invoiceSeq into per-FY sequence map (keyed by current FY)
1110 |   const legacySeq = (raw as { invoiceSeq?: number }).invoiceSeq;
1111 |   if (typeof legacySeq === 'number' && legacySeq > 0) {
1112 |     state.invoiceSequences[fyScopeKeyFromUtcMs(Date.now())] = legacySeq;
1113 |   }
1114 |   { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
1115 |     if (hw.paperWidth !== 80) hw.paperWidth = 58;
1116 |     if (!['none', 'bluetooth', 'usb'].includes(hw.printerType)) hw.printerType = 'none';
1117 |     state.storeSettings = { ...defaultStoreSettings(), ...state.storeSettings, invoicePrefix: normalizeStoredInvoicePrefix(state.storeSettings.invoicePrefix), hardware: hw };
1118 |     if (!['customer','shop','off'].includes(state.storeSettings.roundOffMode as string)) state.storeSettings = { ...state.storeSettings, roundOffMode: 'customer', round_off_mode: 'customer' };
1119 |     state.storeSettings = { ...state.storeSettings, round_off_mode: state.storeSettings.roundOffMode, googleEmail: state.storeSettings.googleEmail ?? null, googleRefreshToken: state.storeSettings.googleRefreshToken ?? null, googleClientId: state.storeSettings.googleClientId ?? null, lastDriveBackupAt: state.storeSettings.lastDriveBackupAt ?? null, lastDriveBackupSizeBytes: state.storeSettings.lastDriveBackupSizeBytes ?? null, shopLogoDataUrl: state.storeSettings.shopLogoDataUrl ?? null };
1120 |     const rawMaxHeld = state.storeSettings.maxHeldBills ?? state.storeSettings.max_held_bills;
1121 |     const maxHeld = typeof rawMaxHeld === 'number' && Number.isInteger(rawMaxHeld) && rawMaxHeld >= 1 && rawMaxHeld <= 10 ? rawMaxHeld : 3;
1122 |     state.storeSettings = { ...state.storeSettings, maxHeldBills: maxHeld, max_held_bills: maxHeld }; }
1123 |   for (const s of state.suppliers ?? []) {
1124 |     s.creditDays = typeof s.creditDays === 'number' && Number.isInteger(s.creditDays) && s.creditDays >= 0 && s.creditDays <= MAX_CREDIT_DAYS ? s.creditDays : 0;
1125 |   }
1126 |   for (const po of state.purchaseOrders ?? []) {
1127 |     po.creditDays = typeof po.creditDays === 'number' ? po.creditDays : null;
1128 |     po.dueDate = typeof po.dueDate === 'string' ? po.dueDate : null;
1129 |     const allocated = (state.supplierPaymentAllocations ?? []).filter((a) => a.poId === po.id).reduce((acc, a) => acc + a.amountPaise, 0);
1130 |     po.openBalancePaise = po.totalPaise - allocated;
1131 |   }
1132 |   for (const p of state.products) {
1133 |     p.imagePath = p.imagePath ?? null;
1134 |     p.barcode = normalizeBarcode(p.barcode);
1135 |   }
1136 |   for (const item of state.cart) {
1137 |     item.batchId = item.batchId ?? null;
1138 |     item.costPricePaise = item.costPricePaise ?? null;
1139 |   }
1140 |   for (const inv of state.invoices) {
1141 |     inv.invoiceNo = inv.invoiceNo ?? 'INV-0001';
1142 |     for (const item of inv.items ?? []) {
1143 |       item.batchId = item.batchId ?? null;
1144 |       item.costPricePaise = item.costPricePaise ?? null;
1145 |     }
1146 |   }
1147 |   for (const b of state.heldBills) {
1148 |     for (const item of b.items ?? []) {
1149 |       item.batchId = item.batchId ?? null;
1150 |       item.costPricePaise = item.costPricePaise ?? null;
1151 |     }
1152 |   }
1153 |   // b-09: backfill legacy khata charge entries whose note is 'Invoice <uuid>'
1154 |   // matching an invoice id -> readable note 'Invoice <invoiceNo>'
1155 |   const invById = new Map(state.invoices.map((i) => [i.id, i.invoiceNo]));
1156 |   for (const k of state.khata) {
1157 |     if (k.kind !== 'charge') continue;
1158 |     const m = k.note.match(/^Invoice (.+)$/);
1159 |     if (m && invById.has(m[1])) {
1160 |       k.note = `Invoice ${invById.get(m[1])}`;
1161 |       (k as MockKhataEntry).invoiceId = m[1];
1162 |     }
1163 |   }
1164 |   return state;
1165 | }
1166 | 
1167 | function uid(prefix: string): string {
1168 |   const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto
1169 |     ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
1170 |   return `${prefix}-${rand}`;
1171 | }
1172 | 
1173 | function seedState(): MockState {
1174 |   const P = (n: number, name: string, sku: string, unit: Unit, price: number, mrp: number,
1175 |     gst: Product['gstRateBps'], stock: number, low: number, cost: number, barcode: string | null = null): Product =>
1176 |     ({ id: `p-${n}`, name, sku, unit, unitPricePaise: price, mrpPaise: mrp, gstRateBps: gst, stockQty: stock, lowThreshold: low, costPaise: cost, imagePath: null, barcode });
1177 |   const products: Product[] = [
1178 |     P(1, 'Aashirvaad Atta 10kg', 'SKU-001', 'pcs', 48500, 52000, 0, 40, 10, 42000),
1179 |     P(2, 'Tata Salt 1kg', 'SKU-002', 'pcs', 2800, 3000, 0, 120, 20, 2400, '890100100001'),
1180 |     P(3, 'Basmati Rice 5kg', 'SKU-003', 'pcs', 64900, 69900, 0, 25, 8, 56000),
1181 |     P(4, 'Toor Dal 1kg', 'SKU-004', 'pcs', 14900, 16500, 0, 3, 10, 12500),
1182 |     P(5, 'Amul Taaza Milk 1ltr', 'SKU-005', 'ltr', 6600, 6600, 0, 0, 12, 6000),
1183 |     P(6, 'Sugar 1kg', 'SKU-006', 'pcs', 4300, 4500, 0, 80, 15, 3800),
1184 |     P(7, 'Sunflower Oil 1ltr', 'SKU-007', 'ltr', 13500, 14500, 1200, 30, 10, 11500),
1185 |     P(8, 'Parle-G Biscuits', 'SKU-008', 'pcs', 2500, 2500, 1200, 200, 40, 2100),
1186 |     P(9, 'Maggi Noodles 12-pack', 'SKU-009', 'pcs', 16800, 18000, 1200, 45, 12, 14500),
1187 |     P(10, 'Coca-Cola 750ml', 'SKU-010', 'pcs', 4000, 4000, 2800, 60, 15, 3300),
1188 |     P(11, 'Wheat Flour (loose)', 'SKU-011', 'kg', 4200, 4500, 0, 2, 20, 3600),
1189 |     P(12, 'Onion', 'SKU-012', 'kg', 3500, 4000, 0, 50, 10, 2800),
1190 |     P(13, 'Tomato', 'SKU-013', 'kg', 4000, 4500, 0, 35, 10, 3000),
1191 |     P(14, 'Potato', 'SKU-014', 'kg', 3000, 3200, 0, 5, 15, 2400),
1192 |     P(15, 'Tea Powder 250g', 'SKU-015', 'pcs', 14000, 15000, 500, 28, 8, 11800),
1193 |     P(16, 'Coffee Powder 100g', 'SKU-016', 'pcs', 9500, 10000, 1200, 18, 6, 8000),
1194 |     P(17, 'Surf Excel 1kg', 'SKU-017', 'pcs', 11500, 12000, 1800, 22, 8, 9800),
1195 |     P(18, 'Vim Bar', 'SKU-018', 'pcs', 3500, 3800, 1800, 70, 20, 2900),
1196 |     P(19, 'Colgate 150g', 'SKU-019', 'pcs', 10500, 11000, 1800, 26, 10, 8800),
1197 |     P(20, 'Dove Soap', 'SKU-020', 'pcs', 4500, 4500, 1800, 8, 12, 3800),
1198 |     P(21, 'Jeera 100g', 'SKU-021', 'pcs', 8500, 9000, 500, 15, 5, 7000),
1199 |     P(22, 'Chilli Powder 100g', 'SKU-022', 'pcs', 6000, 6500, 500, 1, 6, 5000),
1200 |     P(23, 'Groundnut Oil 1ltr', 'SKU-023', 'ltr', 18500, 19500, 1200, 14, 6, 16000),
1201 |     P(24, 'Notebook A4', 'SKU-024', 'pcs', 9000, 10000, 1200, 33, 10, 7500),
1202 |     P(25, 'Refined Flour (Maida)', 'SKU-025', 'kg', 3800, 4000, 0, 44, 12, 3200),
1203 |   ];
1204 |   const customers: Customer[] = [
1205 |     { id: 'c-1', name: 'Ramesh Gupta', phone: '9812345670', creditBalancePaise: 245000 },
1206 |     { id: 'c-2', name: 'Sunita Devi', phone: '9823456701', creditBalancePaise: 0 },
1207 |     { id: 'c-3', name: 'Imran Sheikh', phone: '9834567012', creditBalancePaise: 125050 },
1208 |     { id: 'c-4', name: 'Priya Nair', phone: '9845670123', creditBalancePaise: -50000 },
1209 |     { id: 'c-5', name: 'Arjun Patel', phone: '9856701234', creditBalancePaise: 80000 },
1210 |   ];
1211 |   const now = new Date().toISOString();
1212 |   const khata: KhataEntry[] = [
1213 |     { id: 'k-1', customerId: 'c-1', amountPaise: 245000, kind: 'charge', note: 'Opening balance', createdAt: now },
1214 |     { id: 'k-3', customerId: 'c-3', amountPaise: 125050, kind: 'charge', note: 'Opening balance', createdAt: now },
1215 |     { id: 'k-5', customerId: 'c-5', amountPaise: 80000, kind: 'charge', note: 'Opening balance', createdAt: now },
1216 |     { id: 'k-4', customerId: 'c-4', amountPaise: 50000, kind: 'payment', note: 'Advance payment', createdAt: now },
1217 |   ];
1218 |   const batches: ProductBatch[] = products
1219 |     .filter((p) => p.stockQty > 0)
1220 |     .map((p) => ({
1221 |       id: `b-${p.id}-1`, productId: p.id, batchCode: `${p.sku}-B01`,
1222 |       costPricePaise: p.costPaise, qtyReceived: p.stockQty, qtyRemaining: p.stockQty,
1223 |       expiryDate: null, createdAt: now,
1224 |     }));
1225 |   return {
1226 |     products, customers, khata, cart: [], heldBills: [], invoices: [],
1227 |     batches, storeSettings: defaultStoreSettings(), invoiceSequences: {}, googleBackups: [],
1228 |     suppliers: [], supplierDues: [], supplierPaymentAllocations: [], purchaseOrders: [], debitNotes: [],
1229 |   };
1230 | }
1231 | 
1232 | // Internal post-calculation invariant (Decision D1): fail-fast on states
1233 | // unreachable from validated input; never a boundary Result error.
1234 | function assertInvariant(condition: boolean, message: string): asserts condition {
1235 |   if (!condition) throw new Error(`Internal invariant violated: ${message}`);
1236 | }
1237 | 
1238 | const ok = <T>(value: T): Result<T> => ({ ok: true, value });
1239 | const err = <T>(code: PosApiErrorCode, message: string): Result<T> => ({ ok: false, error: { code, message } });
1240 | 
1241 | function validateQty(qty: number, unit?: Unit): { code: PosApiErrorCode; message: string } | null {
1242 |   if (!Number.isFinite(qty) || qty <= 0) return { code: 'invalid_qty', message: 'Qty must be finite and greater than 0' };
1243 |   if (unit === 'pcs' && !Number.isInteger(qty)) return { code: 'invalid_qty', message: 'Qty must be an integer for pcs items' };
1244 |   return null;
1245 | }
1246 | function validatePaiseFields(fields: Array<[string, number | undefined]>): { code: PosApiErrorCode; message: string } | null {
1247 |   for (const [name, val] of fields) {
1248 |     if (val !== undefined && !Number.isSafeInteger(val)) return { code: 'invalid_amount', message: `${name} must be a safe integer (paise)` };
1249 |     if (val !== undefined && val < 0) return { code: 'invalid_amount', message: `${name} must not be negative` };
1250 |   }
1251 |   return null;
1252 | }
1253 | function clone<T>(v: T): T { return JSON.parse(JSON.stringify(v)) as T; }
1254 | 
1255 | // Barcode normalization (b-03.1 D6): trim, "" -> NULL. Barcodes are
1256 | // non-unique (duplicates allowed); sku remains the canonical unique key.
1257 | function normalizeBarcode(barcode: string | null | undefined): string | null {
1258 |   if (barcode === undefined || barcode === null) return null;
1259 |   const t = barcode.trim();
1260 |   return t === '' ? null : t;
1261 | }
1262 | 
1263 | // --- b-10 Mock license key / lease (structural format + timing parity with Rust) ---
1264 | const MSG_MOCK_ENTITLEMENT_REQUIRED = 'No license key installed; visit the account manager for more info.';
1265 | const MSG_MOCK_LICENSE_EXPIRED = 'Your key has expired; visit the account manager for more info.';
1266 | const MSG_MOCK_CLOCK_ROLLBACK = 'Clock moved backward; license check blocked.';
1267 | const MSG_MOCK_INVALID_SIGNATURE = 'Invalid license key signature.';
1268 | const MSG_MOCK_INVALID_DATES = 'Invalid lease dates.';
1269 | const MSG_MOCK_LICENSE_VALID = 'License key is valid.';
1270 | 
1271 | function b64urlDecodeStrict(s: string): Uint8Array | null {
1272 |   if (!/^[A-Za-z0-9_-]+$/.test(s)) return null;
1273 |   const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
1274 |   if (b64.length % 4 === 1) return null;
1275 |   const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
1276 |   try {
1277 |     const raw = atob(padded);
1278 |     const out = new Uint8Array(raw.length);
1279 |     for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
1280 |     return out;
1281 |   } catch { return null; }
1282 | }
1283 | 
1284 | function parseIsoUtcMs(s: string): number | null {
1285 |   if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/.test(s)) return null;
1286 |   const ms = Date.parse(s);
1287 |   if (!Number.isFinite(ms)) return null;
1288 |   const canonical = new Date(ms).toISOString();
1289 |   if (s !== canonical && s !== canonical.replace(/\.000Z$/, "Z")) return null;
1290 |   return ms;
1291 | }
1292 | 
1293 | function toIsoSecUtc(ms: number): string {
1294 |   return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
1295 | }
1296 | 
1297 | type MockKeyParse =
1298 |   | { readonly ok: true; readonly license: LicenseKey }
1299 |   | { readonly ok: false; readonly code: PosApiErrorCode; readonly message: string };
1300 | 
1301 | function parseMockLicenseKey(raw: string): MockKeyParse {
1302 |   const key = typeof raw === 'string' ? raw.trim() : '';
1303 |   const sigErr: MockKeyParse = { ok: false, code: 'invalid_amount', message: MSG_MOCK_INVALID_SIGNATURE };
1304 |   if (key.length === 0 || key.length > 1024) return sigErr;
1305 |   const parts = key.split('.');
1306 |   if (parts.length !== 2 || parts[0] === '' || parts[1] === '') return sigErr;
1307 |   const [jsonPart, sigPart] = parts;
1308 |   const jsonBytes = b64urlDecodeStrict(jsonPart);
1309 |   const sigBytes = b64urlDecodeStrict(sigPart);
1310 |   if (!jsonBytes || !sigBytes || sigBytes.length !== 64) return sigErr;
1311 |   let obj: unknown;
1312 |   try { obj = JSON.parse(new TextDecoder().decode(jsonBytes)); } catch { return sigErr; }
1313 |   if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return sigErr;
1314 |   const rec = obj as Record<string, unknown>;
1315 |   if (typeof rec.issued_at !== 'string' || typeof rec.expires_at !== 'string' || typeof rec.plan !== 'string') return sigErr;
1316 |   const issuedMs = parseIsoUtcMs(rec.issued_at);
1317 |   const expiresMs = parseIsoUtcMs(rec.expires_at);
1318 |   if (issuedMs === null || expiresMs === null || expiresMs <= issuedMs || expiresMs - issuedMs > LICENSE_GRACE_DAYS * 86_400_000) {
1319 |     return { ok: false, code: 'invalid_amount', message: MSG_MOCK_INVALID_DATES };
1320 |   }
1321 |   return { ok: true, license: { key, issued_at: rec.issued_at, expires_at: rec.expires_at, plan: rec.plan, signature: sigPart } };
1322 | }
1323 | 
1324 | export class MockPosApi implements PosApi {
1325 |   private state: MockState;
1326 |   constructor() { this.state = this.load(); }
1327 |   private load(): MockState {
1328 |     const raw = storageGet(STORAGE_KEY);
1329 |     if (raw) {
1330 |       try { return normalizeState(JSON.parse(raw) as MockState); } catch { /* reseed */ }
1331 |     }
1332 |     const seeded = seedState();
1333 |     storageSet(STORAGE_KEY, JSON.stringify(seeded));
1334 |     return seeded;
1335 |   }
1336 |   private save(): void { storageSet(STORAGE_KEY, JSON.stringify(this.state)); }
1337 | 
1338 |   private uniqueSku(name: string): string {
1339 |     let seq = this.state.products.length + 1;
1340 |     let cand = generateSku(name, seq);
1341 |     while (this.state.products.some((p) => p.sku === cand)) {
1342 |       seq += 1;
1343 |       cand = generateSku(name, seq);
1344 |     }
1345 |     return cand;
1346 |   }
1347 | 
1348 |   private createInitialBatch(product: Product): void {
1349 |     if (product.stockQty > 0) {
1350 |       this.state.batches.push({
1351 |         id: uid('b'), productId: product.id, batchCode: generateBatchCode(product.sku, 1),
1352 |         costPricePaise: product.costPaise, qtyReceived: product.stockQty,
1353 |         qtyRemaining: product.stockQty, expiryDate: null, createdAt: new Date().toISOString(),
1354 |       });
1355 |     }
1356 |   }
1357 | 
1358 |   async listProducts(): Promise<Result<Product[]>> { return ok(clone(this.state.products)); }
1359 | 
1360 |   async addProduct(p: Omit<Product, 'id'>): Promise<Result<Product>> {
1361 |     const paiseErr = validatePaiseFields([['unitPricePaise', p.unitPricePaise], ['mrpPaise', p.mrpPaise], ['costPaise', p.costPaise]]);
1362 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1363 |     if (!GST_RATES_BPS.includes(p.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1364 |     if (p.unitPricePaise > p.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1365 |     if (!Number.isFinite(p.stockQty) || p.stockQty < 0 || (p.unit === 'pcs' && !Number.isInteger(p.stockQty)))
1366 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1367 |     if (!Number.isFinite(p.lowThreshold) || p.lowThreshold < 0) return err('invalid_qty', 'lowThreshold must be finite and >= 0');
1368 |     if (this.state.products.length >= MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1369 |     const sku = p.sku && p.sku.trim() !== '' ? p.sku : this.uniqueSku(p.name);
1370 |     const product: Product = {
1371 |       ...clone(p), id: uid('p'), sku,
1372 |       imagePath: p.imagePath ?? null, barcode: normalizeBarcode(p.barcode),
1373 |     };
1374 |     this.state.products.push(product);
1375 |     this.createInitialBatch(product);
1376 |     this.save();
1377 |     return ok(clone(product));
1378 |   }
1379 | 
1380 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> {
1381 |     const idx = this.state.products.findIndex((x) => x.id === id);
1382 |     if (idx < 0) return err('not_found', 'Product not found');
1383 |     const paiseErr = validatePaiseFields([['unitPricePaise', patch.unitPricePaise], ['mrpPaise', patch.mrpPaise], ['costPaise', patch.costPaise]]);
1384 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1385 |     // SKU immutable once set (spec §6.5): any patch.sku silently ignored.
1386 |     const merged: Product = { ...this.state.products[idx], ...patch, id, sku: this.state.products[idx].sku };
1387 |     merged.barcode = patch.barcode !== undefined ? normalizeBarcode(patch.barcode) : normalizeBarcode(merged.barcode);
1388 |     if (!GST_RATES_BPS.includes(merged.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1389 |     if (merged.unitPricePaise > merged.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1390 |     if (!Number.isFinite(merged.stockQty) || merged.stockQty < 0 || (merged.unit === 'pcs' && !Number.isInteger(merged.stockQty)))
1391 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1392 |     this.state.products[idx] = merged; this.save();
1393 |     return ok(clone(merged));
1394 |   }
1395 | 
1396 |   async getProduct(id: string): Promise<Result<Product | null>> {
1397 |     const p = this.state.products.find((x) => x.id === id);
1398 |     return ok(p ? clone(p) : null);
1399 |   }
1400 | 
1401 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> {
1402 |     const p = this.state.products.find((x) => x.id === productId);
1403 |     if (!p) return err('not_found', 'Product not found');
1404 |     const qErr = validateQty(qty, p.unit);
1405 |     if (qErr) return err(qErr.code, qErr.message);
1406 |     const batchCount = this.state.batches.filter((b) => b.productId === productId).length;
1407 |     if (batchCount >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
1408 |     p.stockQty += qty;
1409 |     this.state.batches.push({
1410 |       id: uid('b'), productId,
1411 |       batchCode: generateBatchCode(p.sku, batchCount + 1),
1412 |       costPricePaise: p.costPaise, qtyReceived: qty, qtyRemaining: qty,
1413 |       expiryDate: null, createdAt: new Date().toISOString(),
1414 |     });
1415 |     this.save();
1416 |     return ok(clone(p));
1417 |   }
1418 | 
1419 |   async listCustomers(): Promise<Result<Customer[]>> { return ok(clone(this.state.customers)); }
1420 | 
1421 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> {
1422 |     const name = input.name.trim();
1423 |     if (name === '') return err('invalid_amount', 'Customer name is required');
1424 |     if ([...name].length > 80) return err('invalid_amount', 'Customer name too long');
1425 |     const digits = (input.phone ?? '').replace(/[^0-9]/g, '');
1426 |     if (digits !== '' && (digits.length < 10 || digits.length > 15)) return err('invalid_amount', 'Invalid phone');
1427 |     if (this.state.customers.length >= MAX_CUSTOMERS) return err('max_customers', 'Maximum customers reached (10000)');
1428 |     const customer: Customer = { id: uid('c'), name, phone: digits, creditBalancePaise: 0 };
1429 |     this.state.customers.push(customer);
1430 |     this.save();
1431 |     return ok(clone(customer));
1432 |   }
1433 | 
1434 |   async recordPayment(customerId: string, amountPaise: number, note = ''): Promise<Result<KhataEntry>> {
1435 |     if (!Number.isSafeInteger(amountPaise)) return err('invalid_amount', 'amountPaise must be a safe integer (paise)');
1436 |     if (amountPaise <= 0) return err('invalid_amount', 'amountPaise must be greater than 0');
1437 |     const c = this.state.customers.find((x) => x.id === customerId);
1438 |     if (!c) return err('not_found', 'Customer not found');
1439 |     c.creditBalancePaise -= amountPaise;
1440 |     const entry: KhataEntry = { id: uid('k'), customerId, amountPaise, kind: 'payment', note: note ?? '', createdAt: new Date().toISOString() };
1441 |     this.state.khata.push(entry); this.save();
1442 |     return ok(clone(entry));
1443 |   }
1444 | 
1445 |   async listKhata(customerId: string): Promise<Result<KhataEntry[]>> {
1446 |     if (!this.state.customers.some((x) => x.id === customerId)) return err('not_found', 'Customer not found');
1447 |     const invById = new Map(this.state.invoices.map((i) => [i.id, i.invoiceNo]));
1448 |     return ok(clone(this.state.khata
1449 |       .filter((k) => k.customerId === customerId)
1450 |       .map((k) => {
1451 |         if (k.kind === 'payment') return k;
1452 |         const note = k.invoiceId && invById.has(k.invoiceId)
1453 |           ? `Invoice ${invById.get(k.invoiceId)}`
1454 |           : k.note;
1455 |         const { invoiceId, ...rest } = k;
1456 |         return { ...rest, note };
1457 |       })
1458 |     ));
1459 |   }
1460 | 
1461 |   async listCart(): Promise<Result<CartItem[]>> { return ok(clone(this.state.cart)); }
1462 | 
1463 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> {
1464 |     const p = this.state.products.find((x) => x.id === productId);
1465 |     if (!p) return err('not_found', 'Product not found');
1466 |     const qErr = validateQty(qty, p.unit);
1467 |     if (qErr) return err(qErr.code, qErr.message);
1468 |     // Option A (batch locking): a scanned batch QR locks its batchId (must belong to this product).
1469 |     if (batchId) {
1470 |       if (!this.state.batches.some((b) => b.id === batchId && b.productId === productId)) return err('not_found', 'Batch not found');
1471 |     }
1472 |     const existing = this.state.cart.find((i) => i.productId === productId);
1473 |     if (!existing && this.state.cart.length >= MAX_CART_ITEMS) return err('max_cart_items', 'Cart is full (max 200 distinct lines)');
1474 |     if (existing) { existing.qty += qty; existing.unitPricePaise = p.unitPricePaise; if (batchId) existing.batchId = batchId; }
1475 |     else this.state.cart.push({ productId, qty, unitPricePaise: p.unitPricePaise, batchId: batchId ?? null, costPricePaise: null });
1476 |     this.save();
1477 |     return ok(clone(this.state.cart));
1478 |   }
1479 | 
1480 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> {
1481 |     const p = this.state.products.find((x) => x.id === productId);
1482 |     if (!p) return err('not_found', 'Product not found');
1483 |     const qErr = validateQty(qty, p.unit);
1484 |     if (qErr) return err(qErr.code, qErr.message);
1485 |     const item = this.state.cart.find((i) => i.productId === productId);
1486 |     if (!item) return err('not_found', 'Cart item not found');
1487 |     item.qty = qty; item.unitPricePaise = p.unitPricePaise; this.save();
1488 |     return ok(clone(this.state.cart));
1489 |   }
1490 | 
1491 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> {
1492 |     const idx = this.state.cart.findIndex((i) => i.productId === productId);
1493 |     if (idx < 0) return err('not_found', 'Cart item not found');
1494 |     this.state.cart.splice(idx, 1); this.save();
1495 |     return ok(clone(this.state.cart));
1496 |   }
1497 | 
1498 |   async clearCart(): Promise<Result<void>> { this.state.cart = []; this.save(); return ok(undefined as void); }
1499 | 
1500 |   async listHeldBills(): Promise<Result<HeldBill[]>> { return ok(clone(this.state.heldBills)); }
1501 | 
1502 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> {
1503 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cannot hold an empty cart');
1504 |     if (customerId !== undefined && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
1505 |     if (this.state.heldBills.length >= MAX_HELD_BILLS) return err('max_held_bills', 'Maximum held bills reached (3)');
1506 |     const bill: HeldBill = { id: uid('h'), label: label || 'Held bill', items: clone(this.state.cart), createdAt: new Date().toISOString(), ...(customerId ? { customerId } : {}) };
1507 |     this.state.heldBills.push(bill); this.state.cart = []; this.save();
1508 |     return ok(clone(bill));
1509 |   }
1510 | 
1511 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> {
1512 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1513 |     if (idx < 0) return err('not_found', 'Held bill not found');
1514 |     const [bill] = this.state.heldBills.splice(idx, 1);
1515 |     this.state.cart = clone(bill.items); this.save();
1516 |     return ok(clone(bill));
1517 |   }
1518 | 
1519 |   async deleteHeldBill(id: string): Promise<Result<void>> {
1520 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1521 |     if (idx < 0) return err('not_found', 'Held bill not found');
1522 |     this.state.heldBills.splice(idx, 1); this.save();
1523 |     return ok(undefined as void);
1524 |   }
1525 | 
1526 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> {
1527 |     const license = this.evaluateLicense(Date.now());
1528 |     if (license.result.status !== 'valid') {
1529 |       const code: PosApiErrorCode = license.result.status === 'missing'
1530 |         ? 'entitlement_required'
1531 |         : license.result.status === 'clock_rollback' ? 'clock_rollback' : 'license_expired';
1532 |       return err(code, license.result.message);
1533 |     }
1534 |     const discountPaise = input.discountPaise ?? 0;
1535 |     const roundOffPaise = input.roundOffPaise ?? 0;
1536 |     if (!Number.isSafeInteger(discountPaise)) return err('invalid_amount', 'discountPaise must be a safe integer (paise)');
1537 |     if (!Number.isSafeInteger(roundOffPaise)) return err('invalid_amount', 'roundOffPaise must be a safe integer (paise)');
1538 |     if (discountPaise < 0) return err('invalid_amount', 'discountPaise must not be negative');
1539 |     // b-03.1 D4: |roundOffPaise| < 100 (reject >= ₹1 round-off).
1540 |     if (Math.abs(roundOffPaise) > 99) return err('invalid_amount', 'Round-off must be an integer between -99 and 99 paise');
1541 |     if (input.paymentMode !== 'cash' && input.paymentMode !== 'upi' && input.paymentMode !== 'credit_khata')
1542 |       return err('invalid_payment_mode', 'Invalid payment mode');
1543 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cart is empty');
1544 |     let customer: Customer | undefined;
1545 |     if (input.paymentMode === 'credit_khata') {
1546 |       if (!input.customerId) return err('customer_required', 'Customer is required for credit_khata');
1547 |       customer = this.state.customers.find((c) => c.id === input.customerId);
1548 |       if (!customer) return err('not_found', 'Customer not found');
1549 |     }
1550 |     let subtotalPaise = 0; let gstPaise = 0;
1551 |     for (const item of this.state.cart) {
1552 |       const product = this.state.products.find((p) => p.id === item.productId);
1553 |       if (!product) return err('not_found', 'Product not found');
1554 |       if (!GST_RATES_BPS.includes(product.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1555 |       const gross = lineGrossPaise(item);
1556 |       assertInvariant(Number.isFinite(gross) && gross >= 0, 'lineGrossPaise >= 0');
1557 |       subtotalPaise += gross;
1558 |       gstPaise += lineGstPaiseFor(gross, product.gstRateBps);
1559 |     }
1560 |     const cgstPaise = Math.floor(gstPaise / 2);
1561 |     const sgstPaise = gstPaise - cgstPaise;
1562 |     // Paired airlocks (b-03.1 B5): reject instead of clamping to zero.
1563 |     if (discountPaise > subtotalPaise) return err('invalid_amount', 'discountPaise exceeds subtotal');
1564 |     if (input.roundOffMode !== undefined && !['customer', 'shop', 'off'].includes(input.roundOffMode)) {
1565 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1566 |     }
1567 |     const resolvedMode: RoundOffMode = input.roundOffMode ?? (input.roundOffPaise !== undefined ? 'off' : (this.state.storeSettings.roundOffMode ?? 'customer'));
1568 |     const netBeforeRound = subtotalPaise - discountPaise;
1569 |     const rem = ((netBeforeRound % 100) + 100) % 100;
1570 |     const effectiveRoundOffPaise = resolvedMode === 'customer' ? (rem === 0 ? 0 : -rem) : resolvedMode === 'shop' ? (rem === 0 ? 0 : 100 - rem) : roundOffPaise;
1571 |     if (netBeforeRound + effectiveRoundOffPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
1572 |     // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
1573 |     const totalPaise = netBeforeRound + effectiveRoundOffPaise;
1574 |     // Internal post-calculation asserts (never boundary errors).
1575 |     assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
1576 |     assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
1577 |     // Sequence exhaustion must be checked BEFORE any stock/batch mutation so a
1578 |     // failed checkout leaves quantities and invoice count untouched (§4.1 atomicity).
1579 |     const effectivePrefix = normalizeStoredInvoicePrefix(this.state.storeSettings.invoicePrefix);
1580 |     const fyKey = fyScopeKeyFromUtcMs(Date.now());
1581 |     const next = (this.state.invoiceSequences[fyKey] ?? 0) + 1;
1582 |     if (next > MAX_INVOICE_SEQ_PER_FY) {
1583 |       return err('invoice_sequence_exhausted', 'Invoice sequence exhausted for fiscal year');
1584 |     }
1585 |     // FEFO/FIFO batch deduction (spec §6.4) before mutating stock.
1586 |     const invoiceItems: CartItem[] = [];
1587 |     for (const item of this.state.cart) {
1588 |       let remaining = item.qty;
1589 |       const segments: CartItem[] = [];
1590 |       if (item.batchId) {
1591 |         const batch = this.state.batches.find((b) => b.id === item.batchId && b.productId === item.productId);
1592 |         if (!batch || batch.qtyRemaining + 1e-9 < remaining) {
1593 |           return err('invalid_amount', 'Locked batch has insufficient qtyRemaining');
1594 |         }
1595 |         (batch as unknown as { qtyRemaining: number }).qtyRemaining -= remaining;
1596 |         segments.push({ ...clone(item), qty: remaining, batchId: batch.id, costPricePaise: batch.costPricePaise });
1597 |         remaining = 0;
1598 |       } else {
1599 |         const batches = this.state.batches
1600 |           .filter((b) => b.productId === item.productId && b.qtyRemaining > 0)
1601 |           .sort((a, b) => {
1602 |             if (a.expiryDate === null && b.expiryDate !== null) return 1;
1603 |             if (a.expiryDate !== null && b.expiryDate === null) return -1;
1604 |             if (a.expiryDate && b.expiryDate && a.expiryDate !== b.expiryDate) return a.expiryDate < b.expiryDate ? -1 : 1;
1605 |             if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? -1 : 1;
1606 |             return a.batchCode < b.batchCode ? -1 : 1;
1607 |           });
1608 |         for (const batch of batches) {
1609 |           if (remaining <= 0) break;
1610 |           const take = Math.min(remaining, batch.qtyRemaining);
1611 |           (batch as unknown as { qtyRemaining: number }).qtyRemaining -= take;
1612 |           segments.push({ ...clone(item), qty: take, batchId: batch.id, costPricePaise: batch.costPricePaise });
1613 |           remaining -= take;
1614 |         }
1615 |         if (remaining > 0) {
1616 |           segments.push({ ...clone(item), qty: remaining, batchId: null, costPricePaise: null });
1617 |           remaining = 0;
1618 |         }
1619 |       }
1620 |       assertInvariant(Math.abs(remaining) < 1e-9, 'FEFO deduction must cover line qty');
1621 |       invoiceItems.push(...segments);
1622 |     }
1623 |     for (const batch of this.state.batches) {
1624 |       assertInvariant(batch.qtyRemaining <= batch.qtyReceived + 1e-9, 'qtyRemaining <= qtyReceived');
1625 |     }
1626 |     for (const item of this.state.cart) {
1627 |       const product = this.state.products.find((p) => p.id === item.productId);
1628 |       if (product) product.stockQty -= item.qty;
1629 |     }
1630 |     this.state.invoiceSequences[fyKey] = next;
1631 |     const invoiceNo = formatInvoiceNo(effectivePrefix, fyKey, next);
1632 |     const invoice: Invoice = {
1633 |       id: uid('inv'), invoiceNo, items: invoiceItems, subtotalPaise, gstPaise, cgstPaise, sgstPaise,
1634 |       totalPaise, roundOffPaise: effectiveRoundOffPaise, discountPaise, paymentMode: input.paymentMode,
1635 |       ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
1636 |     };
1637 |     this.state.invoices.push(invoice);
1638 |     while (this.state.invoices.length > MAX_INVOICES) this.state.invoices.shift();
1639 |     if (input.paymentMode === 'credit_khata' && customer) {
1640 |       customer.creditBalancePaise += totalPaise;
1641 |       this.state.khata.push({ id: uid('k'), customerId: customer.id, amountPaise: totalPaise, kind: 'charge', note: `Invoice ${invoice.invoiceNo}`, invoiceId: invoice.id, createdAt: invoice.createdAt });
1642 |     }
1643 |     this.state.cart = []; this.save();
1644 |     return ok(clone(invoice));
1645 |   }
1646 | 
1647 |   async listInsights(): Promise<Result<StockInsight[]>> {
1648 |     const now = Date.now();
1649 |     const windowMs = 30 * 24 * 60 * 60 * 1000;
1650 |     const insights: StockInsight[] = this.state.products.map((product) => {
1651 |       let revenuePaise = 0; let grossMarginPaise = 0; let qty30 = 0; let lastSoldAt: string | undefined;
1652 |       for (const inv of this.state.invoices) {
1653 |         const soldAt = new Date(inv.createdAt).getTime();
1654 |         for (const item of inv.items) {
1655 |           if (item.productId !== product.id) continue;
1656 |           const gross = lineGrossPaise(item);
1657 |           revenuePaise += gross;
1658 |           grossMarginPaise += gross - Math.round(product.costPaise * item.qty);
1659 |           if (now - soldAt <= windowMs && now - soldAt >= 0) qty30 += item.qty;
1660 |           if (!lastSoldAt || inv.createdAt > lastSoldAt) lastSoldAt = inv.createdAt;
1661 |         }
1662 |       }
1663 |       const velocityPerDay = qty30 / 30;
1664 |       const daysLeft = velocityPerDay === 0 ? null : (product.stockQty <= 0 ? 0 : Math.floor(product.stockQty / velocityPerDay));
1665 |       return { productId: product.id, revenuePaise, grossMarginPaise, daysLeft, ...(lastSoldAt ? { lastSoldAt } : {}) };
1666 |     });
1667 |     return ok(insights);
1668 |   }
1669 | 
1670 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
1671 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1672 |     return ok(clone(this.state.storeSettings));
1673 |   }
1674 | 
1675 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
1676 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1677 |     const cur = this.state.storeSettings;
1678 |     if ('shopName' in input && input.shopName !== undefined && input.shopName.trim() === '') {
1679 |       return err('invalid_amount', 'shopName must not be empty');
1680 |     }
1681 |     const nullable = (v: string | null | undefined, c: string | null): string | null =>
1682 |       v === undefined ? c : (v === '' ? null : v);
1683 |     if (input.hardware?.printerType !== undefined && !['none', 'bluetooth', 'usb'].includes(input.hardware.printerType)) {
1684 |       return err('invalid_amount', 'printer_type must be one of none, bluetooth, usb');
1685 |     }
1686 |     if (input.hardware?.paperWidth !== undefined && input.hardware.paperWidth !== 58 && input.hardware.paperWidth !== 80) {
1687 |       return err('invalid_amount', 'paper_width_mm must be 58 or 80');
1688 |     }
1689 |     if (input.roundOffMode !== undefined && !['customer','shop','off'].includes(input.roundOffMode)) {
1690 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1691 |     }
1692 |     const rawMaxHeld = input.maxHeldBills !== undefined ? input.maxHeldBills : input.max_held_bills;
1693 |     if (rawMaxHeld !== undefined && (!Number.isInteger(rawMaxHeld) || rawMaxHeld < 1 || rawMaxHeld > 10)) {
1694 |       return err('invalid_amount', 'maxHeldBills must be an integer between 1 and 10');
1695 |     }
1696 |     const nextMaxHeld = rawMaxHeld !== undefined ? rawMaxHeld : (cur.maxHeldBills ?? cur.max_held_bills ?? 3);
1697 |     const nextHardware = input.clearPrinter ? { printerType: 'none' as const, printerName: '', printerAddress: '', paperWidth: 58 as const, autoPrint: false } : { ...cur.hardware, ...(input.hardware ?? {}) };
1698 |     let nextInvoicePrefix = cur.invoicePrefix;
1699 |     if (input.invoicePrefix !== undefined) {
1700 |       const n = parseInvoicePrefix(input.invoicePrefix);
1701 |       if (n === null) return err('invalid_amount', 'Invoice prefix must be 1-5 uppercase letters or digits');
1702 |       nextInvoicePrefix = n;
1703 |     }
1704 |     const next: StoreSettings = {
1705 |       id: cur.id,
1706 |       shopName: input.shopName !== undefined ? input.shopName : cur.shopName,
1707 |       invoicePrefix: nextInvoicePrefix,
1708 |       upiId: nullable(input.upiId, cur.upiId),
1709 |       phone: nullable(input.phone, cur.phone),
1710 |       address: nullable(input.address, cur.address),
1711 |       gstin: nullable(input.gstin, cur.gstin),
1712 |       updatedAt: new Date().toISOString(),
1713 |       hardware: nextHardware,
1714 |       roundOffMode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1715 |       round_off_mode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1716 |       maxHeldBills: nextMaxHeld,
1717 |       max_held_bills: nextMaxHeld,
1718 |       googleEmail: input.clearGoogleAccount ? null : nullable(input.googleEmail, cur.googleEmail ?? null),
1719 |       googleRefreshToken: input.clearGoogleAccount ? null : nullable(input.googleRefreshToken, cur.googleRefreshToken ?? null),
1720 |       googleClientId: input.clearGoogleAccount ? null : nullable(input.googleClientId, cur.googleClientId ?? null),
1721 |       lastDriveBackupAt: cur.lastDriveBackupAt ?? null,
1722 |       lastDriveBackupSizeBytes: cur.lastDriveBackupSizeBytes ?? null,
1723 |       shopLogoDataUrl: nullable(input.shopLogoDataUrl, cur.shopLogoDataUrl ?? null),
1724 |     };
1725 |     this.state.storeSettings = next; this.save();
1726 |     return ok(clone(next));
1727 |   }
1728 | 
1729 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
1730 |     if (items.length > MAX_IMPORT_ROWS) return err('max_products', 'Maximum import rows reached (1000)');
1731 |     const gstPercents: number[] = [0, 5, 12, 18, 28];
1732 |     const errors: ImportRowResult[] = [];
1733 |     const valid: Array<{ index: number; item: ImportProduct }> = [];
1734 |     items.forEach((item, index) => {
1735 |       let message: string | null = null;
1736 |       if (!item.name || item.name.trim() === '') message = 'name is required';
1737 |       else if (!Number.isFinite(item.sellingPriceRupees) || item.sellingPriceRupees < 0) message = 'sellingPriceRupees must be finite and >= 0';
1738 |       else if (!Number.isFinite(item.costPriceRupees) || item.costPriceRupees < 0) message = 'costPriceRupees must be finite and >= 0';
1739 |       else if (!Number.isFinite(item.stockQty) || item.stockQty < 0) message = 'stockQty must be finite and >= 0';
1740 |       else if (!['pcs', 'kg', 'g', 'ltr'].includes(item.unit)) message = 'unit must be one of pcs, kg, g, ltr';
1741 |       else if (!gstPercents.includes(item.gstRatePercent)) message = 'gstRatePercent must be one of 0, 5, 12, 18, 28';
1742 |       // b-03.1 D6: barcodes are non-unique; "" normalizes to NULL on insert.
1743 |       if (message) errors.push({ index, valid: false, product: null, error: message });
1744 |       else valid.push({ index, item });
1745 |     });
1746 |     if (this.state.products.length + valid.length > MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1747 |     for (const { item } of valid) {
1748 |       const unitPricePaise = Math.round(item.sellingPriceRupees * 100);
1749 |       const costPaise = Math.round(item.costPriceRupees * 100);
1750 |       const product: Product = {
1751 |         id: uid('p'), name: item.name, sku: this.uniqueSku(item.name), unit: item.unit,
1752 |         unitPricePaise, mrpPaise: unitPricePaise,
1753 |         gstRateBps: (item.gstRatePercent * 100) as Product['gstRateBps'],
1754 |         stockQty: item.stockQty, lowThreshold: 0, costPaise,
1755 |         imagePath: null, barcode: normalizeBarcode(item.barcode),
1756 |       };
1757 |       this.state.products.push(product);
1758 |       this.createInitialBatch(product);
1759 |     }
1760 |     this.save();
1761 |     return ok({ imported: valid.length, errors });
1762 |   }
1763 | 
1764 |   async saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
1765 |     const product = this.state.products.find((p) => p.id === productId);
1766 |     if (!product) return err('not_found', 'Product not found');
1767 |     const raw = base64Webp.startsWith('data:') ? base64Webp.split(',').slice(1).join(',') : base64Webp;
1768 |     const cleaned = raw.replace(/\s+/g, '');
1769 |     if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
1770 |       return err('invalid_amount', 'base64Webp is not valid base64');
1771 |     }
1772 |     const padding = cleaned.endsWith('==') ? 2 : cleaned.endsWith('=') ? 1 : 0;
1773 |     const decodedBytes = Math.max(0, (cleaned.length / 4) * 3 - padding);
1774 |     if (decodedBytes <= 0 || decodedBytes > MAX_IMAGE_SIZE_BYTES) {
1775 |       return err('invalid_amount', 'image must be between 1 and 5242880 bytes');
1776 |     }
1777 |     const stored = base64Webp.startsWith('data:') ? base64Webp : `data:image/webp;base64,${cleaned}`;
1778 |     product.imagePath = stored;
1779 |     this.save();
1780 |     return ok(stored);
1781 |   }
1782 | 
1783 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
1784 |     if (!this.state.products.some((p) => p.id === productId)) return err('not_found', 'Product not found');
1785 |     const rows = this.state.batches
1786 |       .filter((b) => b.productId === productId)
1787 |       .sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.batchCode < b.batchCode ? -1 : 1));
1788 |     return ok(clone(rows));
1789 |   }
1790 | 
1791 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
1792 |     const trimmed = code.trim();
1793 |     if (trimmed === '') return err('not_found', 'Scan code not found');
1794 |     const batch = this.state.batches.find((b) => b.batchCode === trimmed);
1795 |     if (batch) {
1796 |       const product = this.state.products.find((p) => p.id === batch.productId);
1797 |       if (product) {
1798 |         return ok({ type: 'batch', productId: product.id, productName: product.name, sku: product.sku, batchId: batch.id, batchCode: batch.batchCode });
1799 |       }
1800 |     }
1801 |     const bySku = this.state.products.find((p) => p.sku === trimmed);
1802 |     if (bySku) {
1803 |       return ok({ type: 'product', productId: bySku.id, productName: bySku.name, sku: bySku.sku, batchId: null, batchCode: null });
1804 |     }
1805 |     const byBarcode = this.state.products.filter((p) => p.barcode === trimmed);
1806 |     if (byBarcode.length === 0) {
1807 |       return ok({ type: 'not_found', code: trimmed });
1808 |     }
1809 |     if (byBarcode.length === 1) {
1810 |       const product = byBarcode[0];
1811 |       return ok({ type: 'product', productId: product.id, productName: product.name, sku: product.sku, batchId: null, batchCode: null });
1812 |     }
1813 |     return ok({
1814 |       type: 'variant',
1815 |       products: byBarcode.map((p) => ({
1816 |         productId: p.id, productName: p.name, sku: p.sku, stockQty: p.stockQty,
1817 |         unitPricePaise: p.unitPricePaise, unit: p.unit,
1818 |       })),
1819 |     });
1820 |   }
1821 | 
1822 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
1823 |     return ok(clone(MOCK_PRINTERS));
1824 |   }
1825 | 
1826 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
1827 |     const hw = this.state.storeSettings.hardware;
1828 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
1829 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
1830 |     }
1831 |     if (!this.state.invoices.some((i) => i.id === invoiceId)) return err('not_found', 'Invoice not found');
1832 |     return ok({ success: true });
1833 |   }
1834 | 
1835 |   async printTestReceipt(): Promise<Result<PrintResult>> {
1836 |     const hw = this.state.storeSettings.hardware;
1837 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
1838 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
1839 |     }
1840 |     return ok({ success: true });
1841 |   }
1842 | 
1843 |   async listInvoices(): Promise<Result<Invoice[]>> { return ok(clone([...this.state.invoices].reverse())); }
1844 |   async getInvoice(id: string): Promise<Result<Invoice>> {
1845 |     const inv = this.state.invoices.find((i) => i.id === id);
1846 |     if (!inv) return err('not_found', 'Invoice not found');
1847 |     return ok(clone(inv));
1848 |   }
1849 |   private mockHash(s: string): string {
1850 |     let h1 = 0x811c9dc5; let h2 = 0x01000193;
1851 |     for (let i = 0; i < s.length; i++) { h1 = Math.imul(h1 ^ s.charCodeAt(i), 0x01000193) >>> 0; h2 = Math.imul(h2 + s.charCodeAt(i), 31) >>> 0; }
1852 |     return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`.repeat(4);
1853 |   }
1854 |   private mockB64Encode(s: string): string {
1855 |     const bytes = new TextEncoder().encode(s);
1856 |     let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); });
1857 |     return btoa(bin);
1858 |   }
1859 |   private mockB64Decode(s: string): string {
1860 |     const bin = atob(s); const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
1861 |     return new TextDecoder().decode(bytes);
1862 |   }
1863 |   private mockParseBackup(archivePath: string): { envelope: { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string }; state: MockState } | { error: string } {
1864 |     if (!archivePath || archivePath.trim() === '') return { error: 'backup archive path is empty' };
1865 |     let blob: string | undefined;
1866 |     if (archivePath.trim().startsWith('{')) blob = archivePath;
1867 |     else if (this.state.backupBlob && this.state.backupPath && (archivePath === this.state.backupPath || archivePath.endsWith('/' + (this.state.backupPath.split('/').pop() ?? '')) || this.state.backupPath.endsWith('/' + archivePath))) blob = this.state.backupBlob;
1868 |     if (!blob) return { error: 'backup magic mismatch' };
1869 |     try {
1870 |       const envelope = JSON.parse(blob) as { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string };
1871 |       if (envelope.magic !== 'HALKHATA_BACKUP_V1') return { error: 'backup magic mismatch' };
1872 |       const payload = this.mockB64Decode(envelope.sqlite_gzip_b64);
1873 |       if (this.mockHash(payload) !== envelope.sha256) return { error: 'backup SHA-256 mismatch' };
1874 |       return { envelope, state: normalizeState(JSON.parse(payload) as MockState) };
1875 |     } catch { return { error: 'backup magic mismatch' }; }
1876 |   }
1877 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> {
1878 |     const payload = JSON.stringify(this.state);
1879 |     const created = new Date();
1880 |     const stamp = `${created.getFullYear()}${String(created.getMonth() + 1).padStart(2, '0')}${String(created.getDate()).padStart(2, '0')}-${String(created.getHours()).padStart(2, '0')}${String(created.getMinutes()).padStart(2, '0')}`;
1881 |     const fileName = `hal-khata-backup-${stamp}.halkhata.gz`;
1882 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'backups';
1883 |     const path = `${dir}/${fileName}`;
1884 |     const envelope = { magic: 'HALKHATA_BACKUP_V1', schema_version: 5, shop_name: this.state.storeSettings.shopName, created_at: created.toISOString(), invoice_count: this.state.invoices.length, product_count: this.state.products.length, sha256: this.mockHash(payload), sqlite_gzip_b64: this.mockB64Encode(payload) };
1885 |     this.state.backupBlob = JSON.stringify(envelope); this.state.backupPath = path; this.save();
1886 |     assertInvariant(path.trim() !== '', 'backup path non-empty');
1887 |     return ok({ path, file_name: fileName, fileName, size_bytes: envelope.sqlite_gzip_b64.length, sizeBytes: envelope.sqlite_gzip_b64.length, sha256: envelope.sha256, created_at: created.toISOString(), createdAt: created.toISOString() });
1888 |   }
1889 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> {
1890 |     const parsed = this.mockParseBackup(archivePath);
1891 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
1892 |     return ok({ valid: true, magic_ok: true, magicOk: true, sha256_ok: true, sha256Ok: true, invoice_count: parsed.envelope.invoice_count, invoiceCount: parsed.envelope.invoice_count, product_count: parsed.envelope.product_count, productCount: parsed.envelope.product_count, shop_name: parsed.envelope.shop_name, shopName: parsed.envelope.shop_name });
1893 |   }
1894 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> {
1895 |     const parsed = this.mockParseBackup(archivePath);
1896 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
1897 |     const restored = parsed.state;
1898 |     restored.backupBlob = this.state.backupBlob; restored.backupPath = this.state.backupPath;
1899 |     if (!restored.googleBackups) restored.googleBackups = this.state.googleBackups ?? [];
1900 |     this.state = restored; this.save();
1901 |     assertInvariant(this.state.products.length >= 0, 'restored state loaded');
1902 |     return ok({ restored: true, invoice_count: restored.invoices.length, invoiceCount: restored.invoices.length, product_count: restored.products.length, productCount: restored.products.length, settings_restored: true, settingsRestored: true });
1903 |   }
1904 |   private csvEsc(v: string): string { return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }
1905 |   private rupees(paise: number): string { const sign = paise < 0 ? '-' : ''; const a = Math.abs(paise); return `${sign}${Math.floor(a / 100)}.${String(a % 100).padStart(2, '0')}`; }
1906 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> {
1907 |     if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(yearMonth)) return err('invalid_amount', 'year_month must be YYYY-MM');
1908 |     const gstin = this.state.storeSettings.gstin ?? '';
1909 |     const rows = this.state.invoices.filter((i) => i.createdAt.slice(0, 7) === yearMonth);
1910 |     const lines = ['Invoice No,Date,Customer,GSTIN,Taxable Value,CGST,SGST,Total'];
1911 |     for (const inv of rows) {
1912 |       const cust = inv.customerId ? this.state.customers.find((c) => c.id === inv.customerId)?.name ?? '' : '';
1913 |       lines.push([inv.invoiceNo, inv.createdAt, this.csvEsc(cust), gstin, this.rupees(inv.subtotalPaise - inv.gstPaise), this.rupees(inv.cgstPaise), this.rupees(inv.sgstPaise), this.rupees(inv.totalPaise)].join(','));
1914 |     }
1915 |     lines.push(''); lines.push('GST Slab,Taxable Value,CGST,SGST,Total GST');
1916 |     for (const bps of GST_RATES_BPS) {
1917 |       let taxable = 0; let gst = 0;
1918 |       for (const inv of rows) for (const item of inv.items) {
1919 |         const prod = this.state.products.find((pp) => pp.id === item.productId);
1920 |         if (!prod || prod.gstRateBps !== bps) continue;
1921 |         const gross = lineGrossPaise(item); const g = lineGstPaiseFor(gross, bps);
1922 |         taxable += gross - g; gst += g;
1923 |       }
1924 |       const cgst = Math.floor(gst / 2);
1925 |       lines.push([`${bps / 100}%`, this.rupees(taxable), this.rupees(cgst), this.rupees(gst - cgst), this.rupees(gst)].join(','));
1926 |     }
1927 |     const csv = lines.join('\n');
1928 |     this.state.lastReportCsv = csv; this.save();
1929 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
1930 |     const fileName = `gst-report-${yearMonth}.csv`;
1931 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: rows.length, recordCount: rows.length });
1932 |   }
1933 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> {
1934 |     if (customerId && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
1935 |     const entries = this.state.khata.filter((k) => !customerId || k.customerId === customerId);
1936 |     const lines = ['Date,Customer,Phone,Type,Reference,Debit,Credit,Running Balance'];
1937 |     const balances = new Map<string, number>();
1938 |     for (const e of entries) {
1939 |       const cust = this.state.customers.find((c) => c.id === e.customerId);
1940 |       const bal = (balances.get(e.customerId) ?? 0) + (e.kind === 'payment' ? -e.amountPaise : e.amountPaise);
1941 |       balances.set(e.customerId, bal);
1942 |       lines.push([e.createdAt, this.csvEsc(cust?.name ?? ''), cust?.phone ?? '', e.kind, this.csvEsc(e.note), e.kind === 'payment' ? '0.00' : this.rupees(e.amountPaise), e.kind === 'payment' ? this.rupees(e.amountPaise) : '0.00', this.rupees(bal)].join(','));
1943 |     }
1944 |     this.state.lastReportCsv = lines.join('\n'); this.save();
1945 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
1946 |     const fileName = customerId ? `khata-statement-${customerId}.csv` : 'khata-statement.csv';
1947 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: entries.length, recordCount: entries.length });
1948 |   }
1949 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
1950 |     if (!clientId || clientId.trim() === '') return err('invalid_amount', 'Google Drive Client ID not configured');
1951 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: clientId };
1952 |     this.save();
1953 |     const s = this.state.storeSettings;
1954 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
1955 |   }
1956 |   async googleDriveCompleteCode(code: string, clientId?: string, _codeVerifier?: string, _redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
1957 |     if (!code || code.trim() === '') return err('invalid_amount', 'Google OAuth code is empty');
1958 |     const cid = clientId && clientId.trim() !== '' ? clientId : (this.state.storeSettings.googleClientId ?? '');
1959 |     if (!cid) return err('invalid_amount', 'Google Drive Client ID not configured');
1960 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: cid };
1961 |     this.save();
1962 |     const s = this.state.storeSettings;
1963 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
1964 |   }
1965 |   async googleDriveDisconnect(): Promise<Result<void>> {
1966 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: null, googleRefreshToken: null, googleClientId: null };
1967 |     this.save(); return ok(undefined as void);
1968 |   }
1969 |   async googleDriveBackupNow(_cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> {
1970 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
1971 |     const blob = this.state.backupBlob ?? JSON.stringify(this.state);
1972 |     const now = new Date().toISOString();
1973 |     const fid = `mock-drive-${Date.now()}`; const fname = `hal-khata-backup-${now.slice(0, 10)}.halkhata.gz`;
1974 |     const info: GoogleDriveBackupInfo = { file_id: fid, fileId: fid, file_name: fname, fileName: fname, size_bytes: blob.length, sizeBytes: blob.length, created_at: now, createdAt: now };
1975 |     this.state.googleBackups = [...(this.state.googleBackups ?? []), info].slice(-5);
1976 |     this.state.storeSettings = { ...this.state.storeSettings, lastDriveBackupAt: now, lastDriveBackupSizeBytes: blob.length };
1977 |     this.save();
1978 |     return ok(clone(info));
1979 |   }
1980 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { return ok(clone(this.state.googleBackups ?? [])); }
1981 |   async googleDriveRestore(fileId: string, _cacheDir?: string): Promise<Result<RestoreResult>> {
1982 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
1983 |     if (!fileId || fileId.trim() === '') return err('invalid_amount', 'Google Drive file id is empty');
1984 |     return ok({ restored: true, invoice_count: this.state.invoices.length, invoiceCount: this.state.invoices.length, product_count: this.state.products.length, productCount: this.state.products.length, settings_restored: true, settingsRestored: true });
1985 |   }
1986 |   async getInsightsSummary(): Promise<Result<InsightsReport>> {
1987 |     const ins = await this.listInsights();
1988 |     const items = ins.ok ? ins.value : [];
1989 |     const expected = this.state.invoices.reduce((s, i) => s + i.subtotalPaise, 0);
1990 |     const collected = this.state.invoices.reduce((s, i) => s + i.totalPaise, 0);
1991 |     const discount = this.state.invoices.reduce((s, i) => s + i.discountPaise, 0);
1992 |     const grossMargin = items.reduce((s, i) => s + i.grossMarginPaise, 0);
1993 |     const discountRateBps = expected > 0 ? Math.round((discount * 10000) / expected) : 0;
1994 |     return ok({ items, expected_revenue_paise: expected, expectedRevenuePaise: expected, collected_revenue_paise: collected, collectedRevenuePaise: collected, total_discount_paise: discount, totalDiscountPaise: discount, discount_rate_bps: discountRateBps, discountRateBps, net_margin_after_discount_paise: grossMargin - discount, netMarginAfterDiscountPaise: grossMargin - discount });
1995 |   }
1996 |   private b11AllocSum(poId: string): number {
1997 |     return (this.state.supplierPaymentAllocations ?? []).filter((a) => a.poId === poId).reduce((acc, a) => acc + a.amountPaise, 0);
1998 |   }
1999 |   private b11DerivedPo(po: PurchaseOrder): PurchaseOrder {
2000 |     return { ...clone(po), creditDays: po.creditDays ?? null, dueDate: po.dueDate ?? null, openBalancePaise: po.totalPaise - this.b11AllocSum(po.id) };
2001 |   }
2002 |   private b11OpenPos(supplierId: string): OpenPoRef[] {
2003 |     return (this.state.purchaseOrders ?? []).filter((p) => p.supplierId === supplierId).map((p) => ({
2004 |       poId: p.id, openBalancePaise: p.totalPaise - this.b11AllocSum(p.id), dueDate: p.dueDate ?? null, createdAt: p.createdAt,
2005 |     }));
2006 |   }
2007 |   private b11CheckCap(poId: string): { code: PosApiErrorCode; message: string } | null {
2008 |     const count = (this.state.supplierPaymentAllocations ?? []).filter((a) => a.poId === poId).length;
2009 |     return count >= MAX_ALLOCATIONS_PER_PO ? { code: 'invalid_amount', message: 'Too many allocations for purchase order' } : null;
2010 |   }
2011 |   private b11Plan(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Result<SupplierSettlementLine[]> {
2012 |     const openPos = this.b11OpenPos(supplierId);
2013 |     if (allocations) {
2014 |       if (allocations.length > MAX_DRAWER_ITEMS) return err('invalid_amount', 'Too many allocation lines');
2015 |       const seen = new Set<string>();
2016 |       for (const a of allocations) {
2017 |         if (seen.has(a.poId)) return err('invalid_amount', 'Duplicate purchase order in allocations');
2018 |         seen.add(a.poId);
2019 |       }
2020 |       const sum = allocations.reduce((acc, a) => acc + a.amountPaise, 0);
2021 |       if (!Number.isSafeInteger(sum) || sum !== amountPaise) return err('invalid_amount', 'Allocations must sum to amount_paise');
2022 |       const lines: SupplierSettlementLine[] = [];
2023 |       for (const a of allocations) {
2024 |         if (!Number.isSafeInteger(a.amountPaise) || a.amountPaise <= 0) return err('invalid_amount', 'Allocation amount must be greater than 0');
2025 |         const po = openPos.find((p) => p.poId === a.poId);
2026 |         if (!po) {
2027 |           const exists = (this.state.purchaseOrders ?? []).some((p) => p.id === a.poId);
2028 |           return exists ? err('not_found', 'Purchase order not found for supplier') : err('not_found', 'Purchase order not found');
2029 |         }
2030 |         if (a.amountPaise > po.openBalancePaise) return err('insufficient_dues', 'Allocation exceeds purchase order open balance');
2031 |         const cap = this.b11CheckCap(a.poId);
2032 |         if (cap) return err(cap.code, cap.message);
2033 |         lines.push({ poId: po.poId, openBalancePaise: po.openBalancePaise, allocatePaise: a.amountPaise, dueDate: po.dueDate, createdAt: po.createdAt });
2034 |       }
2035 |       return ok(lines);
2036 |     }
2037 |     const planned = planFifoAllocations(openPos, amountPaise);
2038 |     if (!planned.ok) {
2039 |       if (planned.error === 'insufficient_dues') return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
2040 |       return err('invalid_amount', planned.error);
2041 |     }
2042 |     for (const l of planned.lines) {
2043 |       const cap = this.b11CheckCap(l.poId);
2044 |       if (cap) return err(cap.code, cap.message);
2045 |     }
2046 |     return ok(planned.lines.map((l) => ({ poId: l.poId, openBalancePaise: l.openBalancePaise, allocatePaise: l.allocatePaise, dueDate: l.dueDate, createdAt: l.createdAt })));
2047 |   }
2048 |   private b11ApplyPayment(supplierId: string, amountPaise: number, note: string, allocations?: SupplierPaymentAllocationInput[]): Result<SupplierPaymentVoucher> {
2049 |     const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
2050 |     if (!s) return err('not_found', 'Supplier not found');
2051 |     const planned = this.b11Plan(supplierId, amountPaise, allocations);
2052 |     if (!planned.ok) return planned;
2053 |     if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
2054 |     const previousDuePaise = s.creditBalancePaise;
2055 |     const now = new Date().toISOString();
2056 |     s.creditBalancePaise -= amountPaise;
2057 |     s.updatedAt = now;
2058 |     const entry: SupplierDuesEntry = { id: uid('sd'), supplierId, amountPaise, kind: 'payment', note: note ?? '', createdAt: now };
2059 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), entry];
2060 |     const rows: SupplierPaymentAllocation[] = planned.value.map((l) => ({ id: uid('alloc'), khataEntryId: entry.id, poId: l.poId, debitNoteId: null, amountPaise: l.allocatePaise, createdAt: now }));
2061 |     this.state.supplierPaymentAllocations = [...(this.state.supplierPaymentAllocations ?? []), ...rows];
2062 |     this.save();
2063 |     return ok({
2064 |       entry: clone(entry), supplierName: s.name, previousDuePaise, paidTodayPaise: amountPaise,
2065 |       remainingDuePaise: previousDuePaise - amountPaise,
2066 |       allocatedBillNos: planned.value.map((l) => l.poId), allocations: clone(rows), createdAt: now,
2067 |     });
2068 |   }
2069 |   async listSuppliers(): Promise<Result<Supplier[]>> {
2070 |     const rows = [...(this.state.suppliers ?? [])]
2071 |       .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
2072 |       .slice(0, MAX_SUPPLIERS_LISTED);
2073 |     return ok(clone(rows));
2074 |   }
2075 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> {
2076 |     if (!input.name || input.name.trim() === '') return err('invalid_amount', 'Supplier name is required');
2077 |     const creditDays = input.creditDays ?? 0;
2078 |     if (!Number.isInteger(creditDays) || creditDays < 0 || creditDays > MAX_CREDIT_DAYS) return err('invalid_amount', 'credit_days must be between 0 and 365');
2079 |     const supplier: Supplier = {
2080 |       id: uid('sup'), name: input.name.trim(), phone: input.phone ?? null, gstin: input.gstin ?? null,
2081 |       creditBalancePaise: 0, creditDays, updatedAt: new Date().toISOString(), deviceId: 'mock-device',
2082 |     };
2083 |     this.state.suppliers = [...(this.state.suppliers ?? []), supplier];
2084 |     this.save();
2085 |     return ok(clone(supplier));
2086 |   }
2087 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> {
2088 |     if (!(this.state.suppliers ?? []).some((s) => s.id === supplierId)) return err('not_found', 'Supplier not found');
2089 |     return ok(clone((this.state.supplierDues ?? []).filter((d) => d.supplierId === supplierId)));
2090 |   }
2091 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note = ''): Promise<Result<SupplierDuesEntry>> {
2092 |     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amountPaise must be a positive safe integer');
2093 |     const v = this.b11ApplyPayment(supplierId, amountPaise, note ?? '', undefined);
2094 |     return v.ok ? ok(clone(v.value.entry)) : v;
2095 |   }
2096 |   async previewSupplierSettlement(supplierId: string, amountPaise: number, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierSettlementPreview>> {
2097 |     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amount_paise must be greater than 0');
2098 |     const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
2099 |     if (!s) return err('not_found', 'Supplier not found');
2100 |     const planned = this.b11Plan(supplierId, amountPaise, allocations);
2101 |     if (!planned.ok) return planned;
2102 |     if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
2103 |     return ok({
2104 |       supplierId, previousDuePaise: s.creditBalancePaise, paidTodayPaise: amountPaise,
2105 |       remainingDuePaise: s.creditBalancePaise - amountPaise,
2106 |       lines: planned.value, allocatedBillNos: planned.value.map((l) => l.poId),
2107 |     });
2108 |   }
2109 |   async recordSupplierPaymentAllocated(supplierId: string, amountPaise: number, note?: string, allocations?: SupplierPaymentAllocationInput[]): Promise<Result<SupplierPaymentVoucher>> {
2110 |     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amount_paise must be greater than 0');
2111 |     return this.b11ApplyPayment(supplierId, amountPaise, note ?? '', allocations);
2112 |   }
2113 |   async getSupplierCreditDashboard(): Promise<Result<SupplierCreditDashboard>> {
2114 |     const today = new Date().toISOString().slice(0, 10);
2115 |     const suppliers = [...(this.state.suppliers ?? [])]
2116 |       .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
2117 |       .slice(0, MAX_SUPPLIERS_LISTED);
2118 |     const allRefs: OpenPoRef[] = (this.state.purchaseOrders ?? []).map((p) => ({ poId: p.id, openBalancePaise: p.totalPaise - this.b11AllocSum(p.id), dueDate: p.dueDate ?? null, createdAt: p.createdAt }));
2119 |     const total = bucketOverduePos(allRefs, today);
2120 |     const summaries: SupplierCreditSummary[] = [];
2121 |     for (const s of suppliers) {
2122 |       const sum = bucketOverduePos(this.b11OpenPos(s.id), today);
2123 |       if (sum.payablesDuePaise <= 0) continue;
2124 |       summaries.push({ supplierId: s.id, name: s.name, payablesDuePaise: sum.payablesDuePaise, overdueOver90Paise: sum.overdueOver90Paise, dueDateMissingPoCount: sum.dueDateMissingPoCount });
2125 |     }
2126 |     return ok({
2127 |       payablesDuePaise: total.payablesDuePaise, overdueOver90Paise: total.overdueOver90Paise,
2128 |       dueDateMissingPoCount: total.dueDateMissingPoCount, overdueBuckets: total.overdueBuckets, suppliers: summaries,
2129 |     });
2130 |   }
2131 |   private mockCanonicalPayloadHash(obj: unknown): string {
2132 |     const sortKeys = (v: unknown): unknown => {
2133 |       if (Array.isArray(v)) return v.map(sortKeys);
2134 |       if (v && typeof v === 'object') {
2135 |         const out: Record<string, unknown> = {};
2136 |         for (const k of Object.keys(v as Record<string, unknown>).sort()) out[k] = sortKeys((v as Record<string, unknown>)[k]);
2137 |         return out;
2138 |       }
2139 |       return v;
2140 |     };
2141 |     return this.mockHash(JSON.stringify(sortKeys(obj)));
2142 |   }
2143 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> {
2144 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
2145 |     const key = input.idempotencyKey ?? null;
2146 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
2147 |     if (input.creditDays !== undefined && (!Number.isInteger(input.creditDays) || input.creditDays < 0 || input.creditDays > MAX_CREDIT_DAYS)) return err('invalid_amount', 'credit_days must be between 0 and 365');
2148 |     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
2149 |     if (!supplier) return err('not_found', 'Supplier not found');
2150 |     const resolvedCreditDays = input.creditDays ?? supplier.creditDays ?? 0;
2151 |     if (!Number.isInteger(resolvedCreditDays) || resolvedCreditDays < 0 || resolvedCreditDays > MAX_CREDIT_DAYS) return err('invalid_amount', 'credit_days must be between 0 and 365');
2152 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, items: input.items, creditDays: resolvedCreditDays });
2153 |     if (key !== null) {
2154 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'purchase_order' && k.key === key);
2155 |       if (existingKey) {
2156 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
2157 |         const po = (this.state.purchaseOrders ?? []).find((p) => p.id === existingKey.referenceId);
2158 |         if (po) return ok(this.b11DerivedPo(po));
2159 |       }
2160 |     }
2161 |     let subtotalPaise = 0; let gstPaise = 0;
2162 |     for (const it of input.items) {
2163 |       const prod = this.state.products.find((p) => p.id === it.productId);
2164 |       if (!prod) return err('not_found', 'Product not found');
2165 |       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
2166 |       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
2167 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
2168 |       if (it.batchId && !this.state.batches.some((b) => b.id === it.batchId && b.productId === it.productId)) return err('not_found', 'Batch not found');
2169 |       const lineSub = Math.round(it.qty * it.costPricePaise);
2170 |       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
2171 |       subtotalPaise += lineSub; gstPaise += lineGst;
2172 |     }
2173 |     const pendingBatchCounts = new Map<string, number>();
2174 |     for (const it of input.items) {
2175 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
2176 |       if (!it.batchId) {
2177 |         const cur = pendingBatchCounts.get(prod.id) ?? this.state.batches.filter((x) => x.productId === prod.id).length;
2178 |         if (cur >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
2179 |         pendingBatchCounts.set(prod.id, cur + 1);
2180 |       }
2181 |     }
2182 |     const totalPaise = subtotalPaise + gstPaise;
2183 |     const now = new Date().toISOString();
2184 |     const po: PurchaseOrder = {
2185 |       id: uid('po'), supplierId: supplier.id, subtotalPaise, gstPaise, totalPaise,
2186 |       creditDays: resolvedCreditDays, dueDate: computeDueDate(now, resolvedCreditDays), openBalancePaise: totalPaise,
2187 |       idempotencyKey: key, createdAt: now,
2188 |     };
2189 |     for (const it of input.items) {
2190 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
2191 |       prod.stockQty += it.qty;
2192 |       if (it.batchId) {
2193 |         const b = this.state.batches.find((x) => x.id === it.batchId)!;
2194 |         (b as unknown as { qtyRemaining: number }).qtyRemaining += it.qty;
2195 |       } else {
2196 |         const count = this.state.batches.filter((x) => x.productId === prod.id).length;
2197 |         this.state.batches.push({ id: uid('b'), productId: prod.id, batchCode: generateBatchCode(prod.sku, count + 1), costPricePaise: it.costPricePaise, qtyReceived: it.qty, qtyRemaining: it.qty, expiryDate: null, createdAt: now });
2198 |       }
2199 |     }
2200 |     supplier.creditBalancePaise += totalPaise;
2201 |     supplier.updatedAt = now;
2202 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'charge', note: `PO ${po.id}`, createdAt: now }];
2203 |     this.state.purchaseOrders = [...(this.state.purchaseOrders ?? []), po];
2204 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'purchase_order', key, payloadHash, referenceId: po.id }];
2205 |     this.save();
2206 |     return ok(clone(po));
2207 |   }
2208 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> {
2209 |     return ok((this.state.purchaseOrders ?? []).map((p) => this.b11DerivedPo(p)));
2210 |   }
2211 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> {
2212 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
2213 |     const key = input.idempotencyKey ?? null;
2214 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
2215 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, purchaseOrderId: input.purchaseOrderId ?? null, items: input.items });
2216 |     if (key !== null) {
2217 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'debit_note' && k.key === key);
2218 |       if (existingKey) {
2219 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
2220 |         const dn = (this.state.debitNotes ?? []).find((d) => d.id === existingKey.referenceId);
2221 |         if (dn) return ok(clone(dn));
2222 |       }
2223 |     }
2224 |     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
2225 |     if (!supplier) return err('not_found', 'Supplier not found');
2226 |     if (input.purchaseOrderId && !(this.state.purchaseOrders ?? []).some((p) => p.id === input.purchaseOrderId && p.supplierId === input.supplierId)) {
2227 |       return err('not_found', 'Purchase order not found for supplier');
2228 |     }
2229 |     let subtotalPaise = 0; let gstPaise = 0;
2230 |     for (const it of input.items) {
2231 |       const prod = this.state.products.find((p) => p.id === it.productId);
2232 |       if (!prod) return err('not_found', 'Product not found');
2233 |       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
2234 |       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
2235 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
2236 |       const b = this.state.batches.find((x) => x.id === it.batchId && x.productId === it.productId);
2237 |       if (!b) return err('not_found', 'Batch not found');
2238 |       if (it.qty > b.qtyRemaining) return err('insufficient_stock', 'Return qty exceeds batch qtyRemaining');
2239 |       const lineSub = Math.round(it.qty * it.costPricePaise);
2240 |       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
2241 |       subtotalPaise += lineSub; gstPaise += lineGst;
2242 |     }
2243 |     const totalPaise = subtotalPaise + gstPaise;
2244 |     let dnLines: SupplierSettlementLine[] = [];
2245 |     if (totalPaise > 0) {
2246 |       if (input.purchaseOrderId) {
2247 |         const open = this.b11OpenPos(input.supplierId).find((p) => p.poId === input.purchaseOrderId)!;
2248 |         if (totalPaise > open.openBalancePaise) return err('insufficient_dues', 'Debit note exceeds purchase order open balance');
2249 |         const cap = this.b11CheckCap(open.poId);
2250 |         if (cap) return err(cap.code, cap.message);
2251 |         dnLines = [{ poId: open.poId, openBalancePaise: open.openBalancePaise, allocatePaise: totalPaise, dueDate: open.dueDate, createdAt: open.createdAt }];
2252 |       } else {
2253 |         const planned = this.b11Plan(input.supplierId, totalPaise, undefined);
2254 |         if (!planned.ok) return planned.error.code === 'insufficient_dues' ? err('insufficient_dues', 'Debit note exceeds supplier outstanding dues') : planned;
2255 |         dnLines = planned.value;
2256 |       }
2257 |     }
2258 |     const now = new Date().toISOString();
2259 |     const dn: DebitNote = { id: uid('dn'), supplierId: supplier.id, purchaseOrderId: input.purchaseOrderId ?? null, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
2260 |     for (const it of input.items) {
2261 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
2262 |       const b = this.state.batches.find((x) => x.id === it.batchId)!;
2263 |       prod.stockQty -= it.qty; (b as unknown as { qtyRemaining: number }).qtyRemaining -= it.qty;
2264 |     }
2265 |     supplier.creditBalancePaise -= totalPaise; supplier.updatedAt = now;
2266 |     const dnEntry: SupplierDuesEntry = { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'payment', note: `DN ${dn.id}`, createdAt: now };
2267 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), dnEntry];
2268 |     if (totalPaise > 0) {
2269 |       this.state.supplierPaymentAllocations = [...(this.state.supplierPaymentAllocations ?? []), ...dnLines.map((l) => ({ id: uid('alloc'), khataEntryId: dnEntry.id, poId: l.poId, debitNoteId: dn.id, amountPaise: l.allocatePaise, createdAt: now }))];
2270 |     }
2271 |     this.state.debitNotes = [...(this.state.debitNotes ?? []), dn];
2272 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'debit_note', key, payloadHash, referenceId: dn.id }];
2273 |     this.save();
2274 |     return ok(clone(dn));
2275 |   }
2276 |   async listDebitNotes(): Promise<Result<DebitNote[]>> {
2277 |     return ok(clone(this.state.debitNotes ?? []));
2278 |   }
2279 | 
2280 |   // --- b-10 license key / lease (mock parity with Rust semantics) ---
2281 |   private evaluateLicense(nowMs: number): { result: LicenseCheckResult; changed: boolean } {
2282 |     if (!this.state.licenseKey) {
2283 |       return { result: { status: 'missing', errorCode: ENTITLEMENT_REQUIRED, message: MSG_MOCK_ENTITLEMENT_REQUIRED }, changed: false };
2284 |     }
2285 |     const parsed = parseMockLicenseKey(this.state.licenseKey);
2286 |     if (!parsed.ok) {
2287 |       return { result: { status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED }, changed: false };
2288 |     }
2289 |     const license = parsed.license;
2290 |     const lease = this.state.lease && this.state.lease.license_key === license.key ? this.state.lease : undefined;
2291 |     if (lease) {
2292 |       const lastSeenMs = parseIsoUtcMs(lease.last_seen);
2293 |       if (lastSeenMs !== null && nowMs < lastSeenMs) {
2294 |         return { result: { status: 'clock_rollback', errorCode: CLOCK_ROLLBACK, message: MSG_MOCK_CLOCK_ROLLBACK }, changed: false };
2295 |       }
2296 |     }
2297 |     const expiresStr = lease?.expires_at ?? license.expires_at;
2298 |     const expiresMs = parseIsoUtcMs(expiresStr) ?? parseIsoUtcMs(license.expires_at);
2299 |     if (expiresMs === null || nowMs >= expiresMs) {
2300 |       return { result: { status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED }, changed: false };
2301 |     }
2302 |     const nowIso = toIsoSecUtc(nowMs);
2303 |     const changed = !lease || lease.last_seen !== nowIso || lease.expires_at !== license.expires_at;
2304 |     const nextLease: Lease = { license_key: license.key, last_seen: nowIso, expires_at: license.expires_at };
2305 |     this.state.license = license;
2306 |     this.state.lease = nextLease;
2307 |     if (changed) this.save();
2308 |     return { result: { status: 'valid', message: MSG_MOCK_LICENSE_VALID }, changed };
2309 |   }
2310 | 
2311 |   async licenseCheck(): Promise<Result<LicenseCheckResult>> {
2312 |     const { result } = this.evaluateLicense(Date.now());
2313 |     return ok(clone(result));
2314 |   }
2315 | 
2316 |   async licenseVerify(key: string): Promise<Result<LicenseCheckResult>> {
2317 |     const parsed = parseMockLicenseKey(key);
2318 |     if (!parsed.ok) return err(parsed.code, parsed.message);
2319 |     const license = parsed.license;
2320 |     const nowMs = Date.now();
2321 |     const expiresMs = parseIsoUtcMs(license.expires_at) ?? 0;
2322 |     if (nowMs >= expiresMs) {
2323 |       return ok({ status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED });
2324 |     }
2325 |     const existing = this.state.lease;
2326 |     if (existing && existing.license_key === license.key) {
2327 |       const lastSeenMs = parseIsoUtcMs(existing.last_seen);
2328 |       if (lastSeenMs !== null && nowMs < lastSeenMs) {
2329 |         return ok({ status: 'clock_rollback', errorCode: CLOCK_ROLLBACK, message: MSG_MOCK_CLOCK_ROLLBACK });
2330 |       }
2331 |     }
2332 |     this.state.licenseKey = license.key;
2333 |     this.state.license = license;
2334 |     this.state.lease = {
2335 |       license_key: license.key,
2336 |       last_seen: toIsoSecUtc(nowMs),
2337 |       expires_at: license.expires_at,
2338 |     };
2339 |     this.save();
2340 |     return ok({ status: 'valid', message: MSG_MOCK_LICENSE_VALID });
2341 |   }
2342 | 
2343 |   async licenseLease(input: LeaseInput): Promise<Result<Lease>> {
2344 |     if (!this.state.licenseKey || this.state.licenseKey !== input.license_key) {
2345 |       return err('entitlement_required', MSG_MOCK_ENTITLEMENT_REQUIRED);
2346 |     }
2347 |     const parsed = parseMockLicenseKey(this.state.licenseKey);
2348 |     if (!parsed.ok) return err(parsed.code, parsed.message);
2349 |     const license = parsed.license;
2350 |     const nowMs = Date.now();
2351 |     const existing = this.state.lease;
2352 |     if (existing && existing.license_key === input.license_key) {
2353 |       const lastSeenMs = parseIsoUtcMs(existing.last_seen);
2354 |       if (lastSeenMs !== null && nowMs < lastSeenMs) {
2355 |         return err('clock_rollback', MSG_MOCK_CLOCK_ROLLBACK);
2356 |       }
2357 |     }
2358 |     const expiresMs = parseIsoUtcMs(license.expires_at) ?? 0;
2359 |     if (nowMs >= expiresMs) return err('license_expired', MSG_MOCK_LICENSE_EXPIRED);
2360 |     const next: Lease = {
2361 |       license_key: input.license_key,
2362 |       last_seen: toIsoSecUtc(nowMs),
2363 |       expires_at: license.expires_at,
2364 |     };
2365 |     this.state.license = license;
2366 |     this.state.lease = next;
2367 |     this.save();
2368 |     return ok(clone(next));
2369 |   }
2370 | 
2371 |   async licenseRefresh(key: string): Promise<Result<LicenseCheckResult>> {
2372 |     return this.licenseVerify(key);
2373 |   }
2374 | }
```

## apps/pos/test-results/.last-run.json
```
   1 | {
   2 |   "status": "passed",
   3 |   "failedTests": []
   4 | }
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
   9 | function b64url(input: string | Uint8Array): string {
  10 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  11 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  12 | }
  13 | function validMockLicenseKey(): string {
  14 |   const now = Date.now();
  15 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  16 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  17 |   return `${b64url(json)}.${b64url(new Uint8Array(64).fill(7))}`;
  18 | }
  19 | function seedValidLicense(map: Map<string, string>) {
  20 |   new MockPosApi();
  21 |   const st = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
  22 |   st.licenseKey = validMockLicenseKey();
  23 |   delete st.lease;
  24 |   map.set("hal-khata-pos-v1", JSON.stringify(st));
  25 | }
  26 | 
  27 | function freshApi() {
  28 |   const map = new Map<string, string>();
  29 |   const fake = {
  30 |     getItem: (k: string) => map.get(k) ?? null,
  31 |     setItem: (k: string, v: string) => { map.set(k, v); },
  32 |     removeItem: (k: string) => { map.delete(k); },
  33 |     clear: () => { map.clear(); },
  34 |   };
  35 |   (globalThis as Record<string, unknown>).localStorage = fake;
  36 |   seedValidLicense(map);
  37 |   return { api: new MockPosApi(), storage: fake };
  38 | }
  39 | 
  40 | // ---------- canonical SKU / batch code (spec §3.4) ----------
  41 | 
  42 | test("generateSku canonical table", () => {
  43 |   expect(generateSku("Tata Salt 1kg", 1)).toBe("TS1K-0001");
  44 |   expect(generateSku("Colgate Toothpaste", 2)).toBe("CT-0002");
  45 |   expect(generateSku("Amul Butter 500g", 3)).toBe("AB500G-0003");
  46 |   expect(generateSku("Loose Rice", 5)).toBe("LR-0005");
  47 |   expect(generateSku("Colgate", 4)).toBe("COL-0004");
  48 |   expect(generateSku("Milk", 6)).toBe("MIL-0006");
  49 |   expect(generateSku("123", 7)).toBe("HK-0007");
  50 |   expect(generateBatchCode("TS1K-0001", 1)).toBe("TS1K-0001-B01");
  51 |   expect(generateBatchCode("TS1K-0001", 2)).toBe("TS1K-0001-B02");
  52 | });
  53 | 
  54 | test("generateSku/generateBatchCode property: formats hold for arbitrary seqs", () => {
  55 |   fc.assert(fc.property(
  56 |     fc.integer({ min: 1, max: 9999 }),
  57 |     fc.integer({ min: 1, max: 99 }),
  58 |     (seq, batchNum) => {
  59 |       expect(generateSku("Tata Salt 1kg", seq)).toMatch(/^TS1K-\d{4}$/);
  60 |       expect(generateBatchCode(generateSku("Tata Salt 1kg", seq), batchNum))
  61 |         .toMatch(/^TS1K-\d{4}-B\d{2}$/);
  62 |       expect(generateSku("123", seq)).toMatch(/^HK-\d{4}$/);
  63 |     },
  64 |   ), { numRuns: 200 });
  65 | });
  66 | 
  67 | test("MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU", async () => {
  68 |   const { api } = freshApi();
  69 |   const created = await api.addProduct({
  70 |     name: "Tata Salt 1kg", sku: "", unit: "pcs", unitPricePaise: 2800, mrpPaise: 3000,
  71 |     gstRateBps: 0, stockQty: 10, lowThreshold: 1, costPaise: 2400, imagePath: null, barcode: null,
  72 |   });
  73 |   expect(created.ok).toBe(true);
  74 |   if (!created.ok) return;
  75 |   // 25 seeded products -> seq 0026.
  76 |   expect(created.value.sku).toBe("TS1K-0026");
  77 |   const batches = await api.listProductBatches(created.value.id);
  78 |   expect(batches.ok).toBe(true);
  79 |   if (batches.ok) {
  80 |     expect(batches.value).toHaveLength(1);
  81 |     expect(batches.value[0].batchCode).toBe("TS1K-0026-B01");
  82 |     expect(batches.value[0].qtyRemaining).toBe(10);
  83 |   }
  84 |   const renamed = await api.updateProduct(created.value.id, { name: "Renamed Salt", sku: "HACK-9999" });
  85 |   expect(renamed.ok).toBe(true);
  86 |   if (renamed.ok) {
  87 |     expect(renamed.value.name).toBe("Renamed Salt");
  88 |     expect(renamed.value.sku).toBe("TS1K-0026");
  89 |   }
  90 | });
  91 | 
  92 | test("MockPosApi: factory barcode FIFO deduction across batches", async () => {
  93 |   const { api } = freshApi();
  94 |   const products = await api.listProducts();
  95 |   expect(products.ok).toBe(true);
  96 |   if (!products.ok) return;
  97 |   const tata = products.value.find((p) => p.barcode === "890100100001")!;
  98 |   expect(tata).toBeTruthy();
  99 |   // B01 seeded with 120; restock creates B02 with 10.
 100 |   expect((await api.stockIn(tata.id, 10)).ok).toBe(true);
 101 |   let batches = await api.listProductBatches(tata.id);
 102 |   expect(batches.ok).toBe(true);
 103 |   if (!batches.ok) return;
 104 |   expect(batches.value.map((b) => b.batchCode)).toEqual([`${tata.sku}-B01`, `${tata.sku}-B02`]);
 105 |   // Resolve factory barcode -> product (FIFO path), batch code -> batch.
 106 |   const byBarcode = await api.resolveScanCode("890100100001");
 107 |   expect(byBarcode.ok).toBe(true);
 108 |   if (byBarcode.ok) {
 109 |     expect(byBarcode.value.type).toBe("product");
 110 |     expect(byBarcode.value.productId).toBe(tata.id);
 111 |     expect(byBarcode.value.batchId).toBeNull();
 112 |   }
 113 |   const byBatch = await api.resolveScanCode(`${tata.sku}-B02`);
 114 |   expect(byBatch.ok).toBe(true);
 115 |   if (byBatch.ok) {
 116 |     expect(byBatch.value.type).toBe("batch");
 117 |     expect(byBatch.value.batchCode).toBe(`${tata.sku}-B02`);
 118 |     expect(byBatch.value.batchId).not.toBeNull();
 119 |   }
 120 |   const missing = await api.resolveScanCode("NOPE-404");
 121 |   expect(missing.ok).toBe(true);
 122 |   if (missing.ok) expect(missing.value).toEqual({ type: "not_found", code: "NOPE-404" });
 123 | 
 124 |   // Sell 125: drains B01 (120) then 5 from B02 (FEFO/FIFO).
 125 |   expect((await api.addToCart(tata.id, 125)).ok).toBe(true);
 126 |   const inv = await api.checkout({ paymentMode: "cash" });
 127 |   expect(inv.ok).toBe(true);
 128 |   if (!inv.ok) return;
 129 |   expect(inv.value.invoiceNo).toBe(formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1));
 130 |   const codeOf = new Map(batches.value.map((b) => [b.id, b.batchCode]));
 131 |   expect(inv.value.items.map((i) => [i.qty, i.batchId ? codeOf.get(i.batchId) : null])).toEqual([
 132 |     [120, `${tata.sku}-B01`],
 133 |     [5, `${tata.sku}-B02`],
 134 |   ]);
 135 |   batches = await api.listProductBatches(tata.id);
 136 |   expect(batches.ok).toBe(true);
 137 |   if (batches.ok) {
 138 |     expect(batches.value.map((b) => b.qtyRemaining)).toEqual([0, 5]);
 139 |   }
 140 | });
 141 | 
 142 | test("MockPosApi: bulk import row errors, settings bounds, image bounds", async () => {
 143 |   const { api } = freshApi();
 144 |   const valid: ImportProduct = {
 145 |     name: "Imported Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
 146 |     unit: "pcs", gstRatePercent: 5, barcode: "IMP-001",
 147 |   };
 148 |   const dup: ImportProduct = { ...valid, name: "Dup Tea" };
 149 |   const badGst: ImportProduct = { ...valid, name: "Bad GST", barcode: "IMP-002", gstRatePercent: 7 as never };
 150 |   const res = await api.bulkImportProducts([valid, dup, badGst]);
 151 |   expect(res.ok).toBe(true);
 152 |   if (res.ok) {
 153 |     // b-03.1: duplicate barcodes are allowed; only the bad-GST row errors.
 154 |     expect(res.value.imported).toBe(2);
 155 |     expect(res.value.errors.map((e) => e.index)).toEqual([2]);
 156 |   }
 157 |   const products = await api.listProducts();
 158 |   expect(products.ok).toBe(true);
 159 |   if (products.ok) {
 160 |     const tea = products.value.find((p) => p.barcode === "IMP-001")!;
 161 |     expect(tea).toBeTruthy();
 162 |     expect(tea.unitPricePaise).toBe(2850);
 163 |     expect(tea.costPaise).toBe(2400);
 164 |     expect(tea.gstRateBps).toBe(500);
 165 |     const batches = await api.listProductBatches(tea.id);
 166 |     expect(batches.ok && batches.value[0].batchCode.endsWith("-B01")).toBe(true);
 167 |   }
 168 | 
 169 |   const settings = await api.getStoreSettings();
 170 |   expect(settings.ok).toBe(true);
 171 |   if (settings.ok) expect(settings.value.shopName).toBe("Hal-Khata");
 172 |   const emptyName = await api.updateStoreSettings({ shopName: "" });
 173 |   expect(emptyName.ok).toBe(false);
 174 |   if (!emptyName.ok) expect(emptyName.error.code).toBe("invalid_amount");
 175 |   const updated = await api.updateStoreSettings({ shopName: "My Kirana", upiId: "shop@okicici" });
 176 |   expect(updated.ok).toBe(true);
 177 |   if (updated.ok) {
 178 |     expect(updated.value.shopName).toBe("My Kirana");
 179 |     expect(updated.value.upiId).toBe("shop@okicici");
 180 |   }
 181 | 
 182 |   const badImage = await api.saveProductImage("p-2", "not-base64!!");
 183 |   expect(badImage.ok).toBe(false);
 184 |   if (!badImage.ok) expect(badImage.error.code).toBe("invalid_amount");
 185 |   const huge = await api.saveProductImage("p-2", "A".repeat(6990508));
 186 |   expect(huge.ok).toBe(false);
 187 |   if (!huge.ok) expect(huge.error.code).toBe("invalid_amount");
 188 |   const missingProduct = await api.saveProductImage("missing-id", "aGVsbG8=");
 189 |   expect(missingProduct.ok).toBe(false);
 190 |   if (!missingProduct.ok) expect(missingProduct.error.code).toBe("not_found");
 191 | });
 192 | 
 193 | test("bounds overflow: 101st batch and 1001 import rows return typed errors", async () => {
 194 |   const { api } = freshApi();
 195 |   const created = await api.addProduct({
 196 |     name: "Bounded Widget", sku: "BND-1", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
 197 |     gstRateBps: 0, stockQty: 0, lowThreshold: 0, costPaise: 50, imagePath: null, barcode: null,
 198 |   });
 199 |   expect(created.ok).toBe(true);
 200 |   if (!created.ok) return;
 201 |   const id = created.value.id;
 202 |   // stock_in increments batch numbering: -B01, -B02, -B03, ...
 203 |   for (let i = 0; i < 3; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
 204 |   let batches = await api.listProductBatches(id);
 205 |   expect(batches.ok).toBe(true);
 206 |   if (batches.ok) expect(batches.value.map((b) => b.batchCode)).toEqual(["BND-1-B01", "BND-1-B02", "BND-1-B03"]);
 207 |   // Fill to MAX_BATCHES_PER_PRODUCT (100), then the 101st must fail typed.
 208 |   for (let i = 3; i < 100; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
 209 |   batches = await api.listProductBatches(id);
 210 |   expect(batches.ok).toBe(true);
 211 |   if (batches.ok) {
 212 |     expect(batches.value).toHaveLength(100);
 213 |     expect(batches.value.some((b) => b.batchCode === "BND-1-B100")).toBe(true);
 214 |   }
 215 |   const over = await api.stockIn(id, 1);
 216 |   expect(over.ok).toBe(false);
 217 |   if (!over.ok) {
 218 |     expect(over.error.code).toBe("invalid_amount");
 219 |     expect(over.error.message).toMatch(/Maximum batches per product/);
 220 |   }
 221 |   // 1001 import rows -> max_products before any row is imported.
 222 |   const many: ImportProduct[] = Array.from({ length: 1001 }, (_, i) => ({
 223 |     name: `Row ${i}`, sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1,
 224 |     unit: "pcs", gstRatePercent: 0, barcode: null,
 225 |   }));
 226 |   const imp = await api.bulkImportProducts(many);
 227 |   expect(imp.ok).toBe(false);
 228 |   if (!imp.ok) expect(imp.error.code).toBe("max_products");
 229 | });
 230 | 
 231 | // ---------- UI flows ----------
 232 | 
 233 | function mockB64Url(input: string | Uint8Array): string {
 234 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
 235 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
 236 | }
 237 | function mockLicenseKey(): string {
 238 |   const now = Date.now();
 239 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
 240 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
 241 |   const sig = new Uint8Array(64).fill(7);
 242 |   return `${mockB64Url(json)}.${mockB64Url(sig)}`;
 243 | }
 244 | async function seedMockLicense(page: Page) {
 245 |   await page.evaluate((key: string) => {
 246 |     const raw = localStorage.getItem("hal-khata-pos-v1");
 247 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
 248 |     st.licenseKey = key;
 249 |     delete st.lease;
 250 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
 251 |   }, mockLicenseKey());
 252 |   await page.reload();
 253 | }
 254 | 
 255 | async function resetPage(page: Page) {
 256 |   await page.goto("/");
 257 |   await page.evaluate(() => localStorage.clear());
 258 |   await page.reload();
 259 |   await seedMockLicense(page);
 260 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 261 |   await expect(page.getByLabel(/Search products/)).toBeVisible();
 262 | }
 263 | 
 264 | test.beforeEach(async ({ page }) => {
 265 |   await resetPage(page);
 266 | });
 267 | 
 268 | async function addProduct(page: Page, search: string, name: string) {
 269 |   await page.getByLabel(/Search products/).fill(search);
 270 |   await page.getByRole("button", { name: `Add ${name}` }).click();
 271 | }
 272 | 
 273 | test("store settings sheet: live UPI badge, save updates top bar", async ({ page }) => {
 274 |   await page.getByRole("button", { name: "Account" }).click();
 275 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 276 |   await expect(page.getByRole("heading", { name: "Store Settings" })).toBeVisible();
 277 |   await expect(page.getByText("UPI QR needs setup")).toBeVisible();
 278 |   await page.getByLabel(/Shop name/).fill("My Kirana");
 279 |   await page.getByLabel(/UPI ID/).fill("shop@okicici");
 280 |   // Live preview badge flips before saving.
 281 |   await expect(page.getByText("Dynamic UPI QR active")).toBeVisible();
 282 |   await page.getByRole("button", { name: "Save settings" }).click();
 283 |   await expect(page.getByText("My Kirana").first()).toBeVisible();
 284 | });
 285 | 
 286 | test("UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup", async ({ page }) => {
 287 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 288 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 289 |   await page.getByRole("button", { name: "UPI", exact: true }).click();
 290 |   await expect(page.getByText(/Add your UPI ID in Store Settings/)).toBeVisible();
 291 |   await page.keyboard.press("Escape");
 292 | 
 293 |   // Configure UPI ID via Store Settings.
 294 |   await page.getByRole("button", { name: "Account" }).click();
 295 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 296 |   await page.getByLabel(/UPI ID/).fill("shop@okicici");
 297 |   await page.getByRole("button", { name: "Save settings" }).click();
 298 | 
 299 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 300 |   await page.getByRole("button", { name: "UPI", exact: true }).click();
 301 |   await expect(page.locator('[alt="UPI QR code"]')).toBeVisible();
 302 |   await expect(page.getByText(/upi:\/\/pay\?pa=shop%40okicici/)).toBeVisible();
 303 |   await expect(page.getByText(/am=28\.00/)).toBeVisible();
 304 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 305 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 306 |   await expect(page.getByText(new RegExp(`Invoice ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`))).toBeVisible();
 307 | });
 308 | 
 309 | test("WhatsApp PNG receipt: download + wa.me popup, New Bill resets", async ({ page }) => {
 310 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 311 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 312 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 313 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 314 | 
 315 |   const downloadPromise = page.waitForEvent("download");
 316 |   const popupPromise = page.waitForEvent("popup");
 317 |   await page.getByRole("button", { name: "Share on WhatsApp" }).click();
 318 |   const download = await downloadPromise;
 319 |   expect(download.suggestedFilename()).toBe(`receipt-${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1).replace(/\//g, "_")}.png`);
 320 |   const popup = await popupPromise;
 321 |   // wa.me redirects to api.whatsapp.com/send in the popup.
 322 |   expect(popup.url()).toMatch(/wa\.me|whatsapp\.com/);
 323 |   expect(decodeURIComponent(popup.url()).replace(/\+/g, " ")).toContain("Tata Salt 1kg");
 324 |   await expect(page.locator('[alt="Receipt PNG"]')).toBeVisible();
 325 | 
 326 |   await page.getByRole("button", { name: "New Bill" }).click();
 327 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toHaveCount(0);
 328 | });
 329 | 
 330 | test("batch QR scan via bill search adds the batch product", async ({ page }) => {
 331 |   await page.getByLabel(/Search products/).fill("SKU-002-B01");
 332 |   await page.getByRole("button", { name: "Scan barcode" }).click();
 333 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
 334 | });
 335 | 
 336 | test("stock: product photo upload via canvas, details shows batches + QR label", async ({ page }) => {
 337 |   await page.goto("/inventory");
 338 |   await page.getByRole("button", { name: "Add product" }).click();
 339 |   const png = Buffer.from(
 340 |     "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=",
 341 |     "base64",
 342 |   );
 343 |   await page.locator('input[type="file"]').first().setInputFiles({
 344 |     name: "photo.png", mimeType: "image/png", buffer: png,
 345 |   });
 346 |   await expect(page.locator('[alt="Product photo preview"]')).toBeVisible();
 347 |   await page.getByLabel(/Product name/).fill("Photo Widget");
 348 |   await page.getByLabel(/Selling price/).fill("10");
 349 |   await page.getByLabel(/MRP/).fill("12");
 350 |   await page.getByLabel(/Cost/).fill("6");
 351 |   await page.getByLabel(/Stock qty/).fill("5");
 352 |   await page.getByLabel(/Low threshold/).fill("1");
 353 |   await page.getByRole("button", { name: "Save product" }).click();
 354 |   await expect(page.getByText(/Photo Widget/).first()).toBeVisible();
 355 | 
 356 |   await page.getByRole("button", { name: "Details Photo Widget" }).click();
 357 |   await expect(page.locator('[alt="Photo Widget photo"]')).toBeVisible();
 358 |   await expect(page.getByText(/PW-0026-B01|0026-B01/).first()).toBeVisible();
 359 |   await page.getByRole("button", { name: /^QR Label/ }).click();
 360 |   await expect(page.locator('[alt^="QR code for"]')).toBeVisible();
 361 |   await page.getByRole("button", { name: /Batch QR/ }).first().click();
 362 |   await expect(page.getByText(/-B01$/).first()).toBeVisible();
 363 | });
 364 | 
 365 | test("stock: bulk JSON import with live validation and atomic row errors", async ({ page }) => {
 366 |   await page.goto("/inventory");
 367 |   await page.getByRole("button", { name: "Import JSON" }).click();
 368 |   await expect(page.getByRole("heading", { name: "Import JSON" })).toBeVisible();
 369 |   await page.getByRole("button", { name: "Copy AI Prompt" }).click();
 370 |   const payload = JSON.stringify([
 371 |     {
 372 |       name: "Imported Atta 5kg", sellingPriceRupees: 240, costPriceRupees: 200,
 373 |       stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "IMP-UI-001",
 374 |     },
 375 |     {
 376 |       name: "", sellingPriceRupees: -5, costPriceRupees: 10,
 377 |       stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null,
 378 |     },
 379 |   ]);
 380 |   await page.getByLabel(/Products JSON/).fill(payload);
 381 |   await expect(page.getByText("Valid").first()).toBeVisible();
 382 |   await expect(page.getByText(/name is required/)).toBeVisible();
 383 |   await page.getByRole("button", { name: "Import 1 Valid Items" }).click();
 384 |   await expect(page.getByText(/Imported 1 Valid Items, 1 row errors/).first()).toBeVisible();
 385 |   await page.keyboard.press("Escape");
 386 |   await page.getByLabel(/Search inventory/).fill("Imported Atta");
 387 |   await expect(page.getByText(/Imported Atta 5kg/).first()).toBeVisible();
 388 | });
```

## apps/pos/tests/b031.spec.ts
````
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import { MockPosApi } from "../src/services/posApi";
   3 | import { parseImportInput } from "../src/utils/importParser";
   4 | 
   5 | function seedValidLicense(map: Map<string, string>) {
   6 |   new MockPosApi();
   7 |   const st = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
   8 |   st.licenseKey = mockLicenseKey();
   9 |   delete st.lease;
  10 |   map.set("hal-khata-pos-v1", JSON.stringify(st));
  11 | }
  12 | 
  13 | function freshApi() {
  14 |   const map = new Map<string, string>();
  15 |   const fake = {
  16 |     getItem: (k: string) => map.get(k) ?? null,
  17 |     setItem: (k: string, v: string) => { map.set(k, v); },
  18 |     removeItem: (k: string) => { map.delete(k); },
  19 |     clear: () => { map.clear(); },
  20 |   };
  21 |   (globalThis as Record<string, unknown>).localStorage = fake;
  22 |   seedValidLicense(map);
  23 |   return new MockPosApi();
  24 | }
  25 | 
  26 | // ---------- import parser (unit) ----------
  27 | 
  28 | test("parseImportInput: fences, prose, trailing commas, string numbers", () => {
  29 |   const fenced = "Here is your stock:\n```json\n[{\"name\":\"Tata Salt 1kg\",\"sellingPriceRupees\":\"28.50\",\"costPriceRupees\":24,\"stockQty\":\"10\",\"unit\":\"pcs\",\"gstRatePercent\":0,\"barcode\":\"\"},]\n```";
  30 |   const res = parseImportInput(fenced);
  31 |   expect(res.ok).toBe(true);
  32 |   if (!res.ok) return;
  33 |   expect(res.preview.validCount).toBe(1);
  34 |   expect(res.preview.errorCount).toBe(0);
  35 |   expect(res.preview.rows[0].product?.sellingPriceRupees).toBe(28.5);
  36 |   expect(res.preview.rows[0].product?.barcode).toBeNull();
  37 | });
  38 | 
  39 | test("parseImportInput: empty price is NaN-invalid (CSV Milk,,10,5 and JSON price \"\")", () => {
  40 |   const csv = parseImportInput("name,price,stock,gst\nMilk,,10,5");
  41 |   expect(csv.ok).toBe(true);
  42 |   if (csv.ok) {
  43 |     expect(csv.preview.validCount).toBe(0);
  44 |     expect(csv.preview.rows[0].error).toMatch(/sellingPriceRupees/);
  45 |   }
  46 |   const json = parseImportInput('[{"name":"Milk","sellingPriceRupees":"","costPriceRupees":10,"stockQty":5,"unit":"pcs","gstRatePercent":5,"barcode":null}]');
  47 |   expect(json.ok).toBe(true);
  48 |   if (json.ok) {
  49 |     expect(json.preview.validCount).toBe(0);
  50 |     expect(json.preview.rows[0].error).toMatch(/sellingPriceRupees/);
  51 |   }
  52 | });
  53 | 
  54 | test("parseImportInput: >1000 rows and >500k chars rejected as invalid_amount", () => {
  55 |   const many = JSON.stringify(Array.from({ length: 1001 }, (_, i) => ({
  56 |     name: `Row ${i}`, sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1,
  57 |     unit: "pcs", gstRatePercent: 0, barcode: null,
  58 |   })));
  59 |   const res = parseImportInput(many);
  60 |   expect(res.ok).toBe(false);
  61 |   if (!res.ok) {
  62 |     expect(res.code).toBe("invalid_amount");
  63 |     expect(res.message).toMatch(/1000 rows limit/);
  64 |   }
  65 |   const huge = parseImportInput("x".repeat(500_001));
  66 |   expect(huge.ok).toBe(false);
  67 |   if (!huge.ok) expect(huge.message).toMatch(/1000 rows limit/);
  68 | });
  69 | 
  70 | test("parseImportInput: CSV fallback + empty/unparseable are invalid_amount", () => {
  71 |   const csv = parseImportInput("name,price,stock,gst\nRice 5kg,649,25,0\nBad,10,1,7");
  72 |   expect(csv.ok).toBe(true);
  73 |   if (csv.ok) {
  74 |     expect(csv.preview.validCount).toBe(1);
  75 |     expect(csv.preview.errorCount).toBe(1);
  76 |     expect(csv.preview.rows[1].error).toMatch(/gstRatePercent/);
  77 |   }
  78 |   const empty = parseImportInput("   ");
  79 |   expect(empty.ok).toBe(false);
  80 |   if (!empty.ok) expect(empty.code).toBe("invalid_amount");
  81 |   const junk = parseImportInput("not json at all");
  82 |   expect(junk.ok).toBe(false);
  83 |   if (!junk.ok) expect(junk.code).toBe("invalid_amount");
  84 | });
  85 | 
  86 | test("MockPosApi: barcode normalization + duplicate barcodes + roundOff bound", async () => {
  87 |   const api = freshApi();
  88 |   const created = await api.addProduct({
  89 |     name: "Barcode Item", sku: "BC-1", unit: "pcs", unitPricePaise: 1000, mrpPaise: 1000,
  90 |     gstRateBps: 0, stockQty: 10, lowThreshold: 0, costPaise: 500, imagePath: null,
  91 |     barcode: "  " as unknown as string,
  92 |   });
  93 |   expect(created.ok).toBe(true);
  94 |   if (created.ok) expect(created.value.barcode).toBeNull();
  95 | 
  96 |   const imp = await api.bulkImportProducts([
  97 |     { name: "Dup A", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: "DUP-X" },
  98 |     { name: "Dup B", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: "DUP-X" },
  99 |     { name: "Empty BC", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: "" as unknown as null },
 100 |   ]);
 101 |   expect(imp.ok).toBe(true);
 102 |   if (imp.ok) {
 103 |     expect(imp.value.imported).toBe(3);
 104 |     expect(imp.value.errors).toHaveLength(0);
 105 |   }
 106 | 
 107 |   expect((await api.addToCart(created.ok ? created.value.id : "", 1)).ok).toBe(true);
 108 |   const bad = await api.checkout({ paymentMode: "cash", roundOffPaise: 100 });
 109 |   expect(bad.ok).toBe(false);
 110 |   if (!bad.ok) expect(bad.error.code).toBe("invalid_amount");
 111 |   const good = await api.checkout({ paymentMode: "cash", roundOffPaise: 50 });
 112 |   expect(good.ok).toBe(true);
 113 |   if (good.ok) expect(good.value.totalPaise).toBe(1050);
 114 | });
 115 | 
 116 | // ---------- UI flows ----------
 117 | 
 118 | function mockB64Url(input: string | Uint8Array): string {
 119 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
 120 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
 121 | }
 122 | function mockLicenseKey(): string {
 123 |   const now = Date.now();
 124 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
 125 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
 126 |   const sig = new Uint8Array(64).fill(7);
 127 |   return `${mockB64Url(json)}.${mockB64Url(sig)}`;
 128 | }
 129 | async function seedMockLicense(page: Page) {
 130 |   await page.evaluate((key: string) => {
 131 |     const raw = localStorage.getItem("hal-khata-pos-v1");
 132 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
 133 |     st.licenseKey = key;
 134 |     delete st.lease;
 135 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
 136 |   }, mockLicenseKey());
 137 |   await page.reload();
 138 | }
 139 | 
 140 | async function resetPage(page: Page) {
 141 |   await page.goto("/");
 142 |   await page.evaluate(() => localStorage.clear());
 143 |   await page.reload();
 144 |   await seedMockLicense(page);
 145 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 146 |   await expect(page.getByLabel(/Search products/)).toBeVisible();
 147 | }
 148 | 
 149 | test.beforeEach(async ({ page }) => {
 150 |   await resetPage(page);
 151 | });
 152 | 
 153 | test("autocomplete: no Results heading, max 4 rows, footer, Escape dismisses", async ({ page }) => {
 154 |   await page.getByLabel(/Search products/).fill("a");
 155 |   await expect(page.getByRole("heading", { name: "Results" })).toHaveCount(0);
 156 |   const rows = page.getByTestId("autocomplete-row");
 157 |   await expect(rows.first()).toBeVisible();
 158 |   expect(await rows.count()).toBeLessThanOrEqual(4);
 159 |   await expect(page.getByText(/Showing top \d+ of \d+ — type to narrow/)).toBeVisible();
 160 |   await page.keyboard.press("Escape");
 161 |   await expect(rows.first()).toBeHidden();
 162 | });
 163 | 
 164 | test("autocomplete add is 1-tap and clears search for the next item", async ({ page }) => {
 165 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 166 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 167 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
 168 |   await expect(page.getByLabel(/Search products/)).toHaveValue("");
 169 | });
 170 | 
 171 | test("roundOff: no Off/Manual; Customer-Favored rounds net 2750 down (Round-off -₹0.50, Total ₹27.00)", async ({ page }) => {
 172 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 173 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 174 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 175 |   await expect(page.getByRole("radio", { name: "Off / Manual" })).toHaveCount(0);
 176 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toHaveCount(0);
 177 |   await page.getByLabel(/Discount/).fill("0.50");
 178 |   await expect(page.getByText(/Round-off -₹0\.50/)).toBeVisible();
 179 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 180 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 181 |   await expect(page.getByText(/Round-off\s+-₹0\.50/).first()).toBeVisible();
 182 |   await expect(page.getByText(/Total\s+₹27\.00/).first()).toBeVisible();
 183 | });
 184 | 
 185 | test("Shop-Favored rounds net 2750 up: Round-off ₹0.50, Total ₹28.00 in sheet and receipt", async ({ page }) => {
 186 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 187 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 188 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 189 |   await page.getByLabel(/Discount/).fill("0.50");
 190 |   await page.getByRole("radio", { name: "Shop-Favored" }).click();
 191 |   await expect(page.getByText(/Round-off ₹0\.50/)).toBeVisible();
 192 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 193 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 194 |   await expect(page.getByText(/Round-off\s+₹0\.50/).first()).toBeVisible();
 195 |   await expect(page.getByText(/Total\s+₹28\.00/).first()).toBeVisible();
 196 | });
 197 | 
 198 | test("backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0)", () => {
 199 |   // Client preview: rows 0,1 invalid; row 2 valid. validEntries = [row 2].
 200 |   const parsed = parseImportInput(JSON.stringify([
 201 |     { name: "", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null },
 202 |     { name: "Bad GST", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 7, barcode: null },
 203 |     { name: "Good Row", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null },
 204 |   ]));
 205 |   expect(parsed.ok).toBe(true);
 206 |   if (!parsed.ok) return;
 207 |   const importPreview = parsed.preview;
 208 |   const validEntries = importPreview.rows.filter((r) => r.valid && r.product);
 209 |   expect(validEntries).toHaveLength(1);
 210 |   expect(validEntries[0].index).toBe(2);
 211 | 
 212 |   // Simulate a backend rejection of the first (only) submitted valid row:
 213 |   // backend error index 0 is validEntries-relative and must map back to
 214 |   // original preview row 2 via validEntries[e.index]?.index.
 215 |   const backendErrors = [{ index: 0, valid: false, product: null, error: "duplicate sku" }];
 216 |   const mappedRowIndex = validEntries[backendErrors[0].index]?.index;
 217 |   expect(mappedRowIndex).toBe(2);
 218 | 
 219 |   // Total error count adds backend errors instead of hiding them behind a
 220 |   // preview errorCount of 0: (preview.errorCount ?? 0) + errors.length.
 221 |   expect((importPreview.errorCount ?? 0) + backendErrors.length).toBe(3);
 222 |   const zeroPreview = { errorCount: 0 } as { errorCount?: number };
 223 |   expect((zeroPreview.errorCount ?? 0) + backendErrors.length).toBe(1);
 224 |   expect((undefined ?? 0) + backendErrors.length).toBe(1);
 225 | });
 226 | 
 227 | test("checkout success auto-scrolls and focuses receipt heading", async ({ page }) => {
 228 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 229 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 230 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 231 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 232 |   await expect(page.locator("#receipt-heading")).toBeVisible();
 233 |   expect(await page.locator("#receipt-heading").getAttribute("tabindex")).toBe("-1");
 234 |   await expect(page.locator("#receipt-heading")).toBeFocused();
 235 | });
 236 | 
 237 | test("import result resets when import text is edited after a successful import", async ({ page }) => {
 238 |   await page.goto("/inventory");
 239 |   await page.getByRole("button", { name: "Import JSON" }).click();
 240 |   const payload = JSON.stringify([{
 241 |     name: "Reset Check Atta", sellingPriceRupees: 100, costPriceRupees: 80,
 242 |     stockQty: 5, unit: "pcs", gstRatePercent: 0, barcode: "RESET-001",
 243 |   }]);
 244 |   await page.getByLabel(/Products JSON/).fill(payload);
 245 |   await page.getByRole("button", { name: "Import 1 Valid Items" }).click();
 246 |   await expect(page.getByText(/Imported 1 Valid Items, 0 row errors/).first()).toBeVisible();
 247 |   // Editing the input clears the stale importResult banner.
 248 |   await page.getByLabel(/Products JSON/).fill(payload.replace("Reset Check Atta", "Reset Check Atta 2"));
 249 |   await expect(page.getByText(/Imported 1 Valid Items, 0 row errors/)).toHaveCount(0);
 250 | });
 251 | 
 252 | test("Cancel buttons on Add Product and Bulk Import sheets", async ({ page }) => {
 253 |   await page.goto("/inventory");
 254 |   await page.getByRole("button", { name: "Add product" }).click();
 255 |   await expect(page.getByRole("button", { name: "Cancel", exact: true })).toBeVisible();
 256 |   await page.getByRole("button", { name: "Cancel", exact: true }).click();
 257 |   await expect(page.getByRole("button", { name: "Save product" })).toBeHidden();
 258 | 
 259 |   await page.getByRole("button", { name: "Import JSON" }).click();
 260 |   await expect(page.getByRole("button", { name: "Cancel", exact: true })).toBeVisible();
 261 |   await page.getByRole("button", { name: "Cancel", exact: true }).click();
 262 |   await expect(page.getByRole("button", { name: /^Import \d+ Valid Items/ })).toBeHidden();
 263 | });
 264 | 
 265 | test("bottom nav: 4 tabs equal flex widths, labels never truncated", async ({ page }) => {
 266 |   const labels = ["Bill", "Stock", "Khata", "Acc"];
 267 |   const boxes = [];
 268 |   for (const label of labels) {
 269 |     const btn = page.getByRole("button", { name: label, exact: true });
 270 |     await expect(btn).toBeVisible();
 271 |     const box = await btn.boundingBox();
 272 |     expect(box, `${label} box`).not.toBeNull();
 273 |     boxes.push(box!);
 274 |     expect(box!.height).toBeGreaterThanOrEqual(44);
 275 |   }
 276 |   const widths = boxes.map((b) => b.width);
 277 |   expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(2);
 278 | 
 279 |   // Still equal (and untruncated) at 360px wide.
 280 |   await page.setViewportSize({ width: 360, height: 740 });
 281 |   const widths360 = [];
 282 |   for (const label of labels) {
 283 |     const box = await page.getByRole("button", { name: label, exact: true }).boundingBox();
 284 |     expect(box, `${label} box @360`).not.toBeNull();
 285 |     widths360.push(box!.width);
 286 |   }
 287 |   expect(Math.max(...widths360) - Math.min(...widths360)).toBeLessThanOrEqual(2);
 288 | });
````

## apps/pos/tests/b05.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import { MockPosApi, fyScopeKeyFromUtcMs, formatInvoiceNo } from "../src/services/posApi";
   3 | 
   4 | function seedValidLicense(map: Map<string, string>) {
   5 |   new MockPosApi();
   6 |   const st = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
   7 |   st.licenseKey = mockLicenseKey();
   8 |   delete st.lease;
   9 |   map.set("hal-khata-pos-v1", JSON.stringify(st));
  10 | }
  11 | 
  12 | function freshApi() {
  13 |   const map = new Map<string, string>();
  14 |   const fake = {
  15 |     getItem: (k: string) => map.get(k) ?? null,
  16 |     setItem: (k: string, v: string) => { map.set(k, v); },
  17 |     removeItem: (k: string) => { map.delete(k); },
  18 |     clear: () => { map.clear(); },
  19 |   };
  20 |   (globalThis as Record<string, unknown>).localStorage = fake;
  21 |   seedValidLicense(map);
  22 |   return new MockPosApi();
  23 | }
  24 | 
  25 | async function priced(api: MockPosApi, price = 1050) {
  26 |   const r = await api.addProduct({
  27 |     name: "B05 Widget 100g", sku: "", unit: "pcs", unitPricePaise: price, mrpPaise: price,
  28 |     gstRateBps: 0, stockQty: 100, lowThreshold: 1, costPaise: 500, imagePath: null, barcode: null,
  29 |   });
  30 |   if (!r.ok) throw new Error(r.error.message);
  31 |   return r.value;
  32 | }
  33 | 
  34 | test("b05 Mock: round-off modes customer/shop/off + settings persistence + invalid mode", async () => {
  35 |   const api = freshApi();
  36 |   const settings0 = await api.getStoreSettings();
  37 |   expect(settings0.ok && settings0.value.roundOffMode).toBe("customer");
  38 |   const p = await priced(api);
  39 | 
  40 |   await api.addToCart(p.id, 1);
  41 |   const cust = await api.checkout({ paymentMode: "cash", roundOffMode: "customer" });
  42 |   expect(cust.ok && cust.value.totalPaise).toBe(1000);
  43 |   expect(cust.ok && cust.value.roundOffPaise).toBe(-50);
  44 | 
  45 |   await api.addToCart(p.id, 1);
  46 |   const shop = await api.checkout({ paymentMode: "cash", roundOffMode: "shop" });
  47 |   expect(shop.ok && shop.value.totalPaise).toBe(1100);
  48 | 
  49 |   await api.addToCart(p.id, 1);
  50 |   const off = await api.checkout({ paymentMode: "cash", roundOffMode: "off", roundOffPaise: 20 });
  51 |   expect(off.ok && off.value.totalPaise).toBe(1070);
  52 | 
  53 |   const upd = await api.updateStoreSettings({ roundOffMode: "shop" });
  54 |   expect(upd.ok && upd.value.roundOffMode).toBe("shop");
  55 |   await api.addToCart(p.id, 1);
  56 |   const persisted = await api.checkout({ paymentMode: "cash" });
  57 |   expect(persisted.ok && persisted.value.totalPaise).toBe(1100);
  58 | 
  59 |   const bad = await api.updateStoreSettings({ roundOffMode: "bogus" as never });
  60 |   expect(bad.ok).toBe(false);
  61 |   if (!bad.ok) expect(bad.error.code).toBe("invalid_amount");
  62 | });
  63 | 
  64 | test("b05 Mock: backup/preview/restore, GST+Khata reports, insights summary, Google Drive", async () => {
  65 |   const api = freshApi();
  66 |   const p = await priced(api, 2800);
  67 |   await api.addToCart(p.id, 1);
  68 |   const inv = await api.checkout({ paymentMode: "cash", discountPaise: 300, roundOffMode: "off", roundOffPaise: 0 });
  69 |   expect(inv.ok).toBe(true);
  70 | 
  71 |   const summary = await api.getInsightsSummary();
  72 |   expect(summary.ok).toBe(true);
  73 |   if (summary.ok) {
  74 |     expect(summary.value.expected_revenue_paise).toBe(2800);
  75 |     expect(summary.value.collected_revenue_paise).toBe(2500);
  76 |     expect(summary.value.total_discount_paise).toBe(300);
  77 |     expect(summary.value.net_margin_after_discount_paise).toBeGreaterThan(0);
  78 |   }
  79 | 
  80 |   const backup = await api.exportBackupFile();
  81 |   expect(backup.ok).toBe(true);
  82 |   if (!backup.ok) return;
  83 |   expect(backup.value.fileName).toContain("hal-khata-backup-");
  84 |   expect(backup.value.sha256.length).toBeGreaterThan(0);
  85 |   const preview = await api.previewBackupFile(backup.value.path);
  86 |   expect(preview.ok && preview.value.valid && preview.value.invoice_count).toBe(1);
  87 |   const badPreview = await api.previewBackupFile("/nope/corrupt.halkhata.gz");
  88 |   expect(badPreview.ok).toBe(false);
  89 |   await priced(api, 9900);
  90 |   const restored = await api.restoreBackupFile(backup.value.path);
  91 |   expect(restored.ok && restored.value.restored).toBe(true);
  92 |   const products = await api.listProducts();
  93 |   expect(products.ok && products.value.some((x) => x.unitPricePaise === 9900)).toBe(false);
  94 | 
  95 |   const badMonth = await api.exportGstReportCsv("2026-13");
  96 |   expect(badMonth.ok).toBe(false);
  97 |   const ym = new Date().toISOString().slice(0, 7);
  98 |   const gst = await api.exportGstReportCsv(ym);
  99 |   expect(gst.ok && gst.value.record_count).toBe(1);
 100 |   const ghost = await api.exportKhataStatementCsv("ghost-b05");
 101 |   expect(ghost.ok).toBe(false);
 102 |   if (!ghost.ok) expect(ghost.error.code).toBe("not_found");
 103 |   const khata = await api.exportKhataStatementCsv();
 104 |   expect(khata.ok && khata.value.mimeType).toBe("text/csv");
 105 | 
 106 |   const noClient = await api.googleDriveConnect("  ");
 107 |   expect(noClient.ok).toBe(false);
 108 |   if (!noClient.ok) {
 109 |     expect(noClient.error.code).toBe("invalid_amount");
 110 |     expect(noClient.error.message).toBe("Google Drive Client ID not configured");
 111 |   }
 112 |   const notConnected = await api.googleDriveBackupNow();
 113 |   expect(notConnected.ok).toBe(false);
 114 |   const connected = await api.googleDriveConnect("test-client-id");
 115 |   expect(connected.ok && connected.value.connected).toBe(true);
 116 |   const driveBackup = await api.googleDriveBackupNow();
 117 |   expect(driveBackup.ok).toBe(true);
 118 |   const list = await api.googleDriveListBackups();
 119 |   expect(list.ok && list.value.length).toBe(1);
 120 |   if (driveBackup.ok && list.ok) {
 121 |     const restoredDrive = await api.googleDriveRestore(list.value[0].fileId);
 122 |     expect(restoredDrive.ok && restoredDrive.value.restored).toBe(true);
 123 |   }
 124 |   const invoices = await api.listInvoices();
 125 |   expect(invoices.ok && invoices.value.length).toBe(1);
 126 | });
 127 | 
 128 | function mockB64Url(input: string | Uint8Array): string {
 129 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
 130 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
 131 | }
 132 | function mockLicenseKey(): string {
 133 |   const now = Date.now();
 134 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
 135 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
 136 |   const sig = new Uint8Array(64).fill(7);
 137 |   return `${mockB64Url(json)}.${mockB64Url(sig)}`;
 138 | }
 139 | async function seedMockLicense(page: Page) {
 140 |   await page.evaluate((key: string) => {
 141 |     const raw = localStorage.getItem("hal-khata-pos-v1");
 142 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
 143 |     st.licenseKey = key;
 144 |     delete st.lease;
 145 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
 146 |   }, mockLicenseKey());
 147 |   await page.reload();
 148 | }
 149 | 
 150 | async function resetPage(page: Page) {
 151 |   await page.goto("/");
 152 |   await page.evaluate(() => localStorage.clear());
 153 |   await page.reload();
 154 |   await seedMockLicense(page);
 155 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 156 | }
 157 | test.beforeEach(async ({ page }) => { await resetPage(page); });
 158 | 
 159 | test("b05 UI: History nav, checkout invoice in history, reprint feedback", async ({ page }) => {
 160 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 161 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 162 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 163 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 164 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 165 |   await page.getByRole("button", { name: "History", exact: true }).click();
 166 |   await expect(page.getByRole("heading", { name: "History", exact: true })).toBeVisible();
 167 |   await page.getByRole("button", { name: "Open History page", exact: true }).click();
 168 |   await expect(page.getByRole("heading", { name: "History", exact: true })).toBeVisible();
 169 |   await expect(page.getByText(new RegExp(formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1))).first()).toBeVisible();
 170 |   await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 171 |   await expect(page.getByText(/58mm Thermal Receipt/).first()).toBeVisible();
 172 |   await page.getByRole("button", { name: new RegExp(`Reprint Receipt ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 173 |   await expect(page.getByText(/Printer not configured/).first()).toBeVisible();
 174 | });
 175 | 
 176 | test("b05 UI: cart stock warning badge is non-blocking; fractional kg qty edit", async ({ page }) => {
 177 |   // Amul Milk seeded stock 0 (ltr) -> badge, checkout still possible.
 178 |   await page.getByLabel(/Search products/).fill("Amul Taaza");
 179 |   await page.getByRole("button", { name: "Add Amul Taaza Milk 1ltr" }).click();
 180 |   await expect(page.getByText("0 in stock")).toBeVisible();
 181 |   await page.goto("/bill");
 182 |   // Wheat Flour loose is kg seeded stock 2.
 183 |   await page.getByLabel(/Search products/).fill("Wheat Flour");
 184 |   await page.getByRole("button", { name: "Add Wheat Flour (loose)" }).click();
 185 |   await expect(page.getByText(/1 kg •/).first()).toBeVisible();
 186 |   await page.getByRole("button", { name: "Edit quantity of Wheat Flour (loose)" }).click();
 187 |   await page.getByLabel(/Quantity/).fill("0.25");
 188 |   await page.getByRole("button", { name: "Save quantity" }).click();
 189 |   await expect(page.getByText(/0\.25 kg •/).first()).toBeVisible();
 190 | });
 191 | 
 192 | test("b05 UI: Account flat rows, Drive connect, backup, reports, insights discount card", async ({ page }) => {
 193 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 194 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 195 |   // b-10: flat rows + one default-closed accordion for Drive Sync + Offline Backup.
 196 |   for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
 197 |     await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
 198 |   }
 199 |   const acc = page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true });
 200 |   await acc.click();
 201 |   await expect(page.getByText("Google Drive Sync")).toBeVisible();
 202 |   await expect(page.getByRole("heading", { name: "Offline Backup", exact: true })).toBeVisible();
 203 |   await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
 204 |   await expect(page.getByText(/Google Drive not connected/).first()).toBeVisible();
 205 |   await page.getByLabel(/Google Client ID/).fill("test-client");
 206 |   await page.getByRole("button", { name: "Connect Google Drive", exact: true }).click();
 207 |   await expect(page.getByText(/Google Account:/)).toBeVisible();
 208 |   await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
 209 |   await expect(page.getByText(/Google Drive backup created/).first()).toBeVisible();
 210 |   await page.getByRole("button", { name: "Export backup", exact: true }).click();
 211 |   await expect(page.getByText(/Backup exported:/).first()).toBeVisible();
 212 |   await page.getByRole("button", { name: "Restore backup", exact: true }).click();
 213 |   await expect(page.getByText(/Backup restored/).first()).toBeVisible();
 214 |   await page.getByRole("button", { name: "Open CA Reports", exact: true }).click();
 215 |   await page.getByRole("button", { name: "Export GST Report" }).click();
 216 |   await expect(page.getByText(/GST report exported:/).first()).toBeVisible();
 217 |   await page.getByRole("button", { name: "View Insights", exact: true }).click();
 218 |   await expect(page.getByRole("heading", { name: "Insights" }).first()).toBeVisible();
 219 |   await expect(page.getByText(/Discount Impact/).first()).toBeVisible();
 220 |   await expect(page.getByText(/Expected Revenue/).first()).toBeVisible();
 221 |   await expect(page.getByText(/Net Margin After Discounts/).first()).toBeVisible();
 222 | });
 223 | 
 224 | test("b05 UI: checkout round-off pill switches Customer-Favored default", async ({ page }) => {
 225 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 226 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 227 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 228 |   await expect(page.getByRole("radio", { name: "Customer-Favored" })).toBeVisible();
 229 |   await expect(page.getByRole("radio", { name: "Shop-Favored" })).toBeVisible();
 230 |   await expect(page.getByRole("radio", { name: "Off / Manual" })).toHaveCount(0);
 231 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toHaveCount(0);
 232 | });
 233 | 
 234 | test("b05 UI: History Share on WhatsApp copies invoice summary (mock fallback)", async ({ page }) => {
 235 |   await page.evaluate(() => {
 236 |     const w = window as unknown as { __copied?: string };
 237 |     w.__copied = "";
 238 |     Object.defineProperty(navigator, "clipboard", {
 239 |       configurable: true,
 240 |       value: { writeText: async (t: string) => { w.__copied = t; } },
 241 |     });
 242 |   });
 243 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 244 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 245 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 246 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 247 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 248 |   await page.getByRole("button", { name: "History", exact: true }).click();
 249 |   await page.getByRole("button", { name: "Open History page", exact: true }).click();
 250 |   await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 251 |   await page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 252 |   await expect(page.getByText(/Invoice summary copied/).first()).toBeVisible();
 253 |   const copied = await page.evaluate(() => (window as unknown as { __copied?: string }).__copied ?? "");
 254 |   expect(copied).toContain(formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1));
 255 | });
 256 | 
 257 | test("b05 UI: Inventory header and Add/Import buttons not clipped at 360x800", async ({ page }) => {
 258 |   await page.setViewportSize({ width: 360, height: 800 });
 259 |   await page.goto("/inventory");
 260 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 261 |   const nav = page.getByRole("navigation", { name: "Main" });
 262 |   const navBox = await nav.boundingBox();
 263 |   expect(navBox).not.toBeNull();
 264 |   for (const name of [/Add product/, /Import JSON/]) {
 265 |     const btn = page.getByRole("button", { name }).first();
 266 |     await expect(btn).toBeVisible();
 267 |     const box = await btn.boundingBox();
 268 |     expect(box).not.toBeNull();
 269 |     expect(box!.y).toBeGreaterThanOrEqual(navBox!.y + navBox!.height - 1);
 270 |     expect(box!.y + box!.height).toBeLessThanOrEqual(800);
 271 |     expect(box!.x).toBeGreaterThanOrEqual(0);
 272 |     expect(box!.x + box!.width).toBeLessThanOrEqual(360);
 273 |   }
 274 |   const headingBox = await page.getByRole("heading", { name: "Inventory" }).boundingBox();
 275 |   expect(headingBox).not.toBeNull();
 276 |   expect(headingBox!.y).toBeGreaterThanOrEqual(navBox!.y + navBox!.height - 1);
 277 | });
 278 | 
 279 | test("b05 UI: Khata customer names not truncated at 360x800", async ({ page }) => {
 280 |   await page.setViewportSize({ width: 360, height: 800 });
 281 |   await page.goto("/customers");
 282 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 283 |   const untruncated = await page.evaluate(() => {
 284 |     const results: Array<{ text: string; scrollWidth: number; clientWidth: number }> = [];
 285 |     const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 286 |     let node: Node | null;
 287 |     while ((node = walker.nextNode())) {
 288 |       const text = (node.textContent ?? "").trim();
 289 |       if (["Ramesh Gupta", "Sunita Devi", "Imran Sheikh", "Priya Nair", "Arjun Patel"].includes(text)) {
 290 |         const el = node.parentElement as HTMLElement;
 291 |         results.push({ text, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth });
 292 |       }
 293 |     }
 294 |     return results;
 295 |   });
 296 |   expect(untruncated.length).toBeGreaterThanOrEqual(3);
 297 |   for (const r of untruncated) {
 298 |     expect(r.scrollWidth, `${r.text} scrollWidth<=clientWidth`).toBeLessThanOrEqual(Math.max(r.clientWidth, 1) + 1);
 299 |   }
 300 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toBeVisible();
 301 |   await expect(page.getByRole("button", { name: "View khata for Ramesh Gupta" })).toBeVisible();
 302 | });
```

## apps/pos/tests/b07.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import { readFileSync } from "fs";
   3 | import { join } from "path";
   4 | import { MockPosApi, MAX_CUSTOMERS, fyScopeKeyFromUtcMs, formatInvoiceNo } from "../src/services/posApi";
   5 | 
   6 | function mockB64Url(input: string | Uint8Array): string {
   7 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
   8 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
   9 | }
  10 | function mockLicenseKey(): string {
  11 |   const now = Date.now();
  12 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  13 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  14 |   const sig = new Uint8Array(64).fill(7);
  15 |   return `${mockB64Url(json)}.${mockB64Url(sig)}`;
  16 | }
  17 | async function seedMockLicense(page: Page) {
  18 |   await page.evaluate((key: string) => {
  19 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  20 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  21 |     st.licenseKey = key;
  22 |     delete st.lease;
  23 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  24 |   }, mockLicenseKey());
  25 |   await page.reload();
  26 | }
  27 | 
  28 | async function resetPage(page: Page) {
  29 |   await page.goto("/");
  30 |   await page.evaluate(() => localStorage.clear());
  31 |   await page.reload();
  32 |   await seedMockLicense(page);
  33 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  34 | }
  35 | 
  36 | async function addProduct(page: Page, search: string, name: string) {
  37 |   await page.getByLabel(/Search products/).fill(search);
  38 |   await page.getByRole("button", { name: `Add ${name}` }).click();
  39 | }
  40 | 
  41 | test.beforeEach(async ({ page }) => {
  42 |   await resetPage(page);
  43 | });
  44 | 
  45 | test("D2: no icon-library import in src or package manifest", async () => {
  46 |   const src = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
  47 |   const pkg = readFileSync(join(process.cwd(), "package.json"), "utf8");
  48 |   expect(src).not.toContain("lucide-react");
  49 |   expect(pkg).not.toContain("lucide-react");
  50 | });
  51 | 
  52 | test("D1+D2 bottom nav: nav landmark, 4 buttons, active pill, custom SVG attrs, no data-lucide", async ({ page }) => {
  53 |   const nav = page.locator('nav[aria-label="Primary navigation"]');
  54 |   await expect(nav).toBeVisible();
  55 |   await expect(nav.getByRole("button")).toHaveCount(4);
  56 |   for (const label of ["Bill", "Stock", "Khata", "Acc"]) {
  57 |     await expect(nav.getByRole("button", { name: label, exact: true })).toBeVisible();
  58 |   }
  59 |   const billBtn = nav.getByRole("button", { name: "Bill", exact: true });
  60 |   const svg = billBtn.locator("svg").first();
  61 |   await expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
  62 |   await expect(svg).toHaveAttribute("fill", "none");
  63 |   await expect(svg).toHaveAttribute("stroke", "currentColor");
  64 |   await expect(svg).toHaveAttribute("stroke-width", "2");
  65 |   await expect(svg).toHaveAttribute("stroke-linecap", "round");
  66 |   await expect(svg).toHaveAttribute("stroke-linejoin", "round");
  67 |   // Active pill: non-transparent background on the pill span around the icon.
  68 |   const pillBgs = await billBtn.locator("span").evaluateAll((els) =>
  69 |     els.map((el) => getComputedStyle(el).backgroundColor),
  70 |   );
  71 |   expect(pillBgs.some((bg) => bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent")).toBe(true);
  72 |   await expect(nav.locator("[data-lucide]")).toHaveCount(0);
  73 | });
  74 | 
  75 | test("D4 search Popover trigger is a button and raises no Astryx trigger warning", async ({ page }) => {
  76 |   const warnings: string[] = [];
  77 |   page.on("console", (msg) => {
  78 |     if (/children must contain a <button>/.test(msg.text()) || /Popover.*must reference a <button>/.test(msg.text())) {
  79 |       warnings.push(msg.text());
  80 |     }
  81 |   });
  82 |   await page.getByLabel(/Search products/).fill("Tata Salt");
  83 |   await expect(page.getByTestId("autocomplete-row").first()).toBeVisible();
  84 |   const trigger = page.getByRole("button", { name: "Show search results" });
  85 |   await expect(trigger).toBeVisible();
  86 |   await expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
  87 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  88 |   await expect(page.getByText(/1 pcs • ₹28\.00/).first()).toBeVisible();
  89 |   expect(warnings).toEqual([]);
  90 | });
  91 | 
  92 | test("D5 theme toggle persists stone/y2k in localStorage and survives reload", async ({ page }) => {
  93 |   test.setTimeout(60_000);
  94 |   // b-10: Stone/Y2K theme selector moved from top bar to Account -> Store Settings.
  95 |   await expect(page.getByRole("button", { name: /Switch to Y2K theme/ })).toHaveCount(0);
  96 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
  97 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  98 |   const themeSel = page.getByRole("combobox", { name: "Theme" });
  99 |   await themeSel.click();
 100 |   await page.getByRole("option", { name: "Y2K", exact: true }).click();
 101 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
 102 |   await page.reload();
 103 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 104 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 105 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 106 |   await page.getByRole("combobox", { name: "Theme" }).click();
 107 |   await page.getByRole("option", { name: "Stone", exact: true }).click();
 108 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("stone");
 109 | });
 110 | 
 111 | test("D3 desktop content is centered within a 420px column", async ({ page }) => {
 112 |   test.skip((page.viewportSize()?.width ?? 0) < 1024, "desktop only");
 113 |   const box = await page.getByRole("heading", { name: "Billing" }).boundingBox();
 114 |   expect(box).not.toBeNull();
 115 |   expect(box!.width).toBeLessThanOrEqual(420);
 116 |   expect(box!.x).toBeGreaterThanOrEqual((1280 - 420) / 2 - 2);
 117 | });
 118 | 
 119 | test("D6+D7+D8 customers: filter chips with counts, Due>Advance>Settled sort, Advance badge format", async ({ page }) => {
 120 |   await page.goto("/customers");
 121 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 122 |   for (const chip of ["All (5)", "Due (3)", "Advance (1)", "Settled (1)"]) {
 123 |     await expect(page.getByRole("button", { name: chip, exact: true })).toBeVisible();
 124 |   }
 125 |   const order = await page.evaluate(() => {
 126 |     const names = ["Ramesh Gupta", "Sunita Devi", "Imran Sheikh", "Priya Nair", "Arjun Patel"];
 127 |     const seen: string[] = [];
 128 |     const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 129 |     let node: Node | null;
 130 |     while ((node = walker.nextNode())) {
 131 |       const text = (node.nodeValue ?? "").trim();
 132 |       if (names.includes(text) && !seen.includes(text)) seen.push(text);
 133 |     }
 134 |     return seen;
 135 |   });
 136 |   expect(order.slice(0, 3)).toEqual(["Ramesh Gupta", "Imran Sheikh", "Arjun Patel"]);
 137 |   expect(order).toContain("Priya Nair");
 138 |   expect(order[order.length - 1]).toBe("Sunita Devi");
 139 |   await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
 140 |   await expect(page.getByText(/Settled/).first()).toBeVisible();
 141 |   await page.getByRole("button", { name: "Advance (1)", exact: true }).click();
 142 |   await expect(page.getByRole("button", { name: "Record payment for Priya Nair" })).toBeVisible();
 143 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toHaveCount(0);
 144 |   await page.getByRole("button", { name: "All (5)", exact: true }).click();
 145 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toBeVisible();
 146 | });
 147 | 
 148 | test("D6 add-customer form creates a customer; invalid input fails inline (b-07b)", async ({ page }) => {
 149 |   await page.goto("/customers");
 150 |   await page.getByRole("button", { name: "Add customer" }).click();
 151 |   await page.getByLabel(/New customer name/).fill("B07 New Person");
 152 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 153 |   await page.getByRole("button", { name: "Create customer" }).click();
 154 |   await expect(page.getByText("B07 New Person").first()).toBeVisible();
 155 |   // Blank name -> typed inline error, no row.
 156 |   await page.getByRole("button", { name: "Add customer" }).click();
 157 |   await page.getByLabel(/New customer name/).fill("   ");
 158 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 159 |   await page.getByRole("button", { name: "Create customer" }).click();
 160 |   await expect(page.getByText("Customer name is required").first()).toBeVisible();
 161 |   // Bad phone digits -> typed inline error.
 162 |   await page.getByLabel(/New customer name/).fill("Bad Phone");
 163 |   await page.getByLabel(/New customer phone/).fill("123");
 164 |   await page.getByRole("button", { name: "Create customer" }).click();
 165 |   await expect(page.getByText("Invalid phone").first()).toBeVisible();
 166 | });
 167 | 
 168 | test("D6 created customer persists across reload (mock localStorage)", async ({ page }) => {
 169 |   await page.goto("/customers");
 170 |   await page.getByRole("button", { name: "Add customer" }).click();
 171 |   await page.getByLabel(/New customer name/).fill("B07 Persist Person");
 172 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 173 |   await page.getByRole("button", { name: "Create customer" }).click();
 174 |   await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
 175 |   await page.reload();
 176 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 177 |   await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
 178 | });
 179 | 
 180 | test("D7 checkout add-customer creates and auto-selects the new customer", async ({ page }) => {
 181 |   await page.goto("/bill");
 182 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 183 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 184 |   await page.getByRole("button", { name: /Add new customer/ }).click();
 185 |   await page.getByLabel(/New customer name/).fill("B07 Checkout Person");
 186 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 187 |   await page.getByRole("button", { name: "Create customer" }).click();
 188 |   await expect(page.getByText(/B07 Checkout Person — Settled/).first()).toBeVisible();
 189 | });
 190 | 
 191 | test("D8 cap: mock seeded at MAX_CUSTOMERS=10000; next create fails max_customers, count unchanged", async () => {
 192 |   const map = new Map<string, string>();
 193 |   (globalThis as Record<string, unknown>).localStorage = {
 194 |     getItem: (k: string) => map.get(k) ?? null,
 195 |     setItem: (k: string, v: string) => { map.set(k, v); },
 196 |     removeItem: (k: string) => { map.delete(k); },
 197 |     clear: () => { map.clear(); },
 198 |   };
 199 |   const api = new MockPosApi();
 200 |   const raw = map.get("hal-khata-pos-v1");
 201 |   expect(raw).not.toBeNull();
 202 |   const parsed = JSON.parse(raw!) as { customers: unknown[] };
 203 |   parsed.customers = Array.from({ length: MAX_CUSTOMERS }, (_, i) => ({ id: `c-cap-${i}`, name: `Cap ${i}`, phone: "", creditBalancePaise: 0 }));
 204 |   const payload = JSON.stringify(parsed);
 205 |   map.set("hal-khata-pos-v1", payload);
 206 |   // API seam: addCustomer at cap -> max_customers; count unchanged.
 207 |   const apiCapped = new MockPosApi();
 208 |   const over = await apiCapped.addCustomer({ name: "Too Many", phone: "9999999999" });
 209 |   expect(over.ok).toBe(false);
 210 |   if (!over.ok) expect(over.error.code).toBe("max_customers");
 211 |   const list = await apiCapped.listCustomers();
 212 |   expect(list.ok && list.value.length).toBe(MAX_CUSTOMERS);
 213 | });
 214 | 
 215 | test("D5 store settings Invoice Prefix saves and survives reload", async ({ page }) => {
 216 |   await page.goto("/");
 217 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 218 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 219 |   const prefixInput = page.getByLabel(/Invoice Prefix/);
 220 |   await expect(prefixInput).toHaveValue("INV");
 221 |   await prefixInput.fill("RKSTO");
 222 |   await page.getByRole("button", { name: "Save settings" }).click();
 223 |   await page.reload();
 224 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 225 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 226 |   await expect(page.getByLabel(/Invoice Prefix/)).toHaveValue("RKSTO");
 227 | });
 228 | 
 229 | test("D6 invoiceNo uses the saved prefix (RKSTO/<fy>/AA01)", async ({ page }) => {
 230 |   const map = new Map<string, string>();
 231 |   (globalThis as Record<string, unknown>).localStorage = {
 232 |     getItem: (k: string) => map.get(k) ?? null,
 233 |     setItem: (k: string, v: string) => { map.set(k, v); },
 234 |     removeItem: (k: string) => { map.delete(k); },
 235 |     clear: () => { map.clear(); },
 236 |   };
 237 |   const api = new MockPosApi();
 238 |   const raw = map.get("hal-khata-pos-v1");
 239 |   expect(raw).not.toBeNull();
 240 |   const parsed = JSON.parse(raw!) as { storeSettings: { invoicePrefix?: string }; licenseKey?: string };
 241 |   parsed.storeSettings.invoicePrefix = "RKSTO";
 242 |   parsed.licenseKey = mockLicenseKey();
 243 |   const payload = JSON.stringify(parsed);
 244 |   await page.goto("/bill");
 245 |   await page.evaluate((json: string) => { localStorage.setItem("hal-khata-pos-v1", json); }, payload);
 246 |   await page.reload();
 247 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 248 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 249 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 250 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 251 |   await expect(page.getByText(new RegExp(`Invoice ${formatInvoiceNo("RKSTO", fyScopeKeyFromUtcMs(Date.now()), 1)}`))).toBeVisible();
 252 | });
 253 | 
 254 | test("D9+D10 khata BottomSheet format and record-payment inline parser", async ({ page }) => {
 255 |   await page.goto("/customers");
 256 |   await page.getByRole("button", { name: "View khata for Ramesh Gupta" }).click();
 257 |   await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toBeVisible();
 258 |   await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Charge/).first()).toBeVisible();
 259 |   await expect(page.getByText(/\+₹2450\.00/).first()).toBeVisible();
 260 |   await page.getByRole("button", { name: "Close khata" }).click();
 261 |   await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toHaveCount(0);
 262 | 
 263 |   await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
 264 |   await page.getByLabel(/Amount/).fill("abc");
 265 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
 266 |   await expect(page.getByText(/Enter valid amount/).first()).toBeVisible();
 267 |   await page.getByLabel(/Amount/).fill("100");
 268 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
 269 |   await expect(page.getByText(/Balance ₹2350\.00/).first()).toBeVisible();
 270 | });
 271 | 
 272 | test("D11 inventory: mobile 2-row cards, desktop table with 3 actions", async ({ page }) => {
 273 |   await page.goto("/inventory");
 274 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 275 |   const width = page.viewportSize()?.width ?? 1280;
 276 |   if (width < 768) {
 277 |     await expect(page.locator("table")).toHaveCount(0);
 278 |     await expect(page.getByText("Tata Salt 1kg").first()).toBeVisible();
 279 |     await expect(page.getByText("OK").first()).toBeVisible();
 280 |   } else {
 281 |     await expect(page.locator("table").first()).toBeVisible();
 282 |   }
 283 |   for (const action of ["Restock Tata Salt 1kg", "Edit Tata Salt 1kg", "Details Tata Salt 1kg"]) {
 284 |     await expect(page.getByRole("button", { name: action }).first()).toBeVisible();
 285 |   }
 286 | });
 287 | 
 288 | test("D12 packaged stepper steps by 1 and trash icon removes the line", async ({ page }) => {
 289 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 290 |   await expect(page.getByText(/1 pcs • ₹28\.00/).first()).toBeVisible();
 291 |   await page.getByRole("button", { name: /Increase quantity of Tata Salt/ }).click();
 292 |   await expect(page.getByText(/2 pcs •/).first()).toBeVisible();
 293 |   await page.getByRole("button", { name: /Decrease quantity of Tata Salt/ }).click();
 294 |   await expect(page.getByText(/1 pcs •/).first()).toBeVisible();
 295 |   await page.getByRole("button", { name: /Remove Tata Salt/ }).click();
 296 |   await expect(page.getByText(/Cart is empty/).first()).toBeVisible();
 297 | });
 298 | 
 299 | test("D12 loose g item: editable decimal qty, + steps by 100 (250 -> 350)", async ({ page }) => {
 300 |   await page.goto("/inventory");
 301 |   await page.getByRole("button", { name: "Add product" }).click();
 302 |   await page.getByLabel(/Product name/).fill("B07 Jeera Loose");
 303 |   await page.getByLabel(/Selling price/).fill("10");
 304 |   await page.getByLabel(/MRP/).fill("12");
 305 |   await page.getByLabel(/Cost/).fill("6");
 306 |   await page.getByLabel(/Stock qty/).fill("1000");
 307 |   await page.getByRole("combobox", { name: "Unit" }).click();
 308 |   await page.getByRole("option", { name: "g", exact: true }).click();
 309 |   await page.getByRole("button", { name: "Save product" }).click();
 310 |   await expect(page.getByText(/B07 Jeera Loose/).first()).toBeVisible();
 311 | 
 312 |   await page.goto("/bill");
 313 |   await addProduct(page, "B07 Jeera", "B07 Jeera Loose");
 314 |   await page.getByRole("button", { name: /Edit quantity of B07 Jeera Loose/ }).click();
 315 |   await page.getByLabel(/Quantity/).fill("250");
 316 |   await page.getByRole("button", { name: "Save quantity" }).click();
 317 |   await expect(page.getByText(/250 g •/).first()).toBeVisible();
 318 |   await page.getByRole("button", { name: /Increase quantity of B07 Jeera Loose/ }).click();
 319 |   await expect(page.getByText(/350 g •/).first()).toBeVisible();
 320 | });
 321 | 
 322 | test("D13+D14 checkout combobox search, Advance+Khata fail-closed, Walk-in, GST/discount labels", async ({ page }) => {
 323 |   await addProduct(page, "Parle-G", "Parle-G Biscuits");
 324 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 325 |   await page.getByLabel(/Search customers/).fill("Priya");
 326 |   await page.getByRole("combobox", { name: "Customer" }).click();
 327 |   await expect(page.getByRole("option", { name: /Priya Nair/ })).toBeVisible();
 328 |   await expect(page.getByRole("option", { name: /Ramesh Gupta/ })).toHaveCount(0);
 329 |   await page.getByRole("option", { name: /Priya Nair/ }).click();
 330 |   await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
 331 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 332 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 333 |   await expect(page.getByText(/Advance customers cannot use Khata/).first()).toBeVisible();
 334 |   await expect(page.getByRole("button", { name: "Confirm checkout" })).toBeVisible();
 335 | 
 336 |   await page.getByRole("combobox", { name: "Customer" }).click();
 337 |   await page.getByRole("option", { name: "Walk-in", exact: true }).click();
 338 |   await page.getByRole("button", { name: "Cash", exact: true }).click();
 339 |   await expect(page.getByText(/Incl\. CGST ₹\d+\.\d{2} • Incl\. SGST ₹\d+\.\d{2}/).first()).toBeVisible();
 340 |   await page.getByLabel(/Discount/).fill("10");
 341 |   await expect(page.getByText(/Discount\s*−₹10\.00/).first()).toBeVisible();
 342 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 343 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 344 | });
 345 | 
 346 | test("D13 stale customerId fails closed at the api seam (not_found, never Walk-in)", async () => {
 347 |   const map = new Map<string, string>();
 348 |   (globalThis as Record<string, unknown>).localStorage = {
 349 |     getItem: (k: string) => map.get(k) ?? null,
 350 |     setItem: (k: string, v: string) => { map.set(k, v); },
 351 |     removeItem: (k: string) => { map.delete(k); },
 352 |     clear: () => { map.clear(); },
 353 |   };
 354 |   const api = new MockPosApi();
 355 |   await api.licenseVerify(mockLicenseKey());
 356 |   await api.addToCart("p-2", 1);
 357 |   const stale = await api.checkout({ paymentMode: "credit_khata", customerId: "ghost-customer" });
 358 |   expect(stale.ok).toBe(false);
 359 |   if (!stale.ok) expect(stale.error.code).toBe("not_found");
 360 |   // Explicit Walk-in (no customerId) is the only null path and still succeeds.
 361 |   const walkin = await api.checkout({ paymentMode: "cash" });
 362 |   expect(walkin.ok).toBe(true);
 363 | });
 364 | 
 365 | test("D15 history: Walk-in label, local date, no duplicate WhatsApp inside expanded receipt", async ({ page }) => {
 366 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 367 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 368 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 369 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 370 |   await page.getByRole("button", { name: "History", exact: true }).click();
 371 |   await page.getByRole("button", { name: "Open History page", exact: true }).click();
 372 |   await expect(page.getByText(/Walk-in/).first()).toBeVisible();
 373 |   await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Walk-in • cash/).first()).toBeVisible();
 374 |   await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 375 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" }).first()).toBeVisible();
 376 |   await expect(page.getByRole("button", { name: "Share on WhatsApp", exact: true })).toHaveCount(0);
 377 |   await expect(page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) })).toBeVisible();
 378 | });
 379 | 
 380 | test("D16 account page: flat rows, one default-closed Drive/Backup accordion, Not connected badge, no Disconnect, no Invoice Settings", async ({ page }) => {
 381 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 382 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 383 |   // b-10: flat rows + single default-closed accordion holding Drive Sync + Offline Backup.
 384 |   for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
 385 |     await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
 386 |   }
 387 |   await expect(page.getByText(/Legal:/)).toBeVisible();
 388 |   await expect(page.getByText(/Invoice Settings/)).toHaveCount(0);
 389 |   await expect(page.getByText("Not connected").first()).toBeVisible();
 390 |   await expect(page.getByRole("button", { name: /Disconnect Google Drive/ })).toHaveCount(0);
 391 |   // Accordion default closed: Drive + Offline Backup contents hidden.
 392 |   const acc = page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true });
 393 |   await expect(acc).toBeVisible();
 394 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
 395 |   await acc.click();
 396 |   await expect(page.getByText("Google Drive Sync")).toBeVisible();
 397 |   await expect(page.getByRole("heading", { name: "Offline Backup", exact: true })).toBeVisible();
 398 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeVisible();
 399 |   // Single open accordion: clicking collapses again.
 400 |   await acc.click();
 401 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
 402 |   await page.locator('nav[aria-label="Primary navigation"]').getByRole("button", { name: "Bill", exact: true }).click();
 403 |   await expect(page.getByRole("heading", { name: "Account" })).toHaveCount(0);
 404 | });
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
  10 | function mockB64Url(input: string | Uint8Array): string {
  11 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  12 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  13 | }
  14 | function mockLicenseKey(): string {
  15 |   const now = Date.now();
  16 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  17 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  18 |   const sig = new Uint8Array(64).fill(7);
  19 |   return `${mockB64Url(json)}.${mockB64Url(sig)}`;
  20 | }
  21 | async function seedMockLicense(page: Page) {
  22 |   await page.evaluate((key: string) => {
  23 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  24 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  25 |     st.licenseKey = key;
  26 |     delete st.lease;
  27 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  28 |   }, mockLicenseKey());
  29 |   await page.reload();
  30 | }
  31 | 
  32 | async function resetPage(page: Page) {
  33 |   await page.goto("/");
  34 |   await page.evaluate(() => localStorage.clear());
  35 |   await page.reload();
  36 |   await seedMockLicense(page);
  37 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  38 | }
  39 | 
  40 | test.beforeEach(async ({ page }) => { await resetPage(page); });
  41 | 
  42 | async function addTataSalt(page: Page) {
  43 |   await page.getByLabel(/Search products/).fill("Tata Salt");
  44 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  45 | }
  46 | 
  47 | // ---------- D1 round-off paise input ----------
  48 | 
  49 | test("D1 no Off/Manual: Customer-Favored -50 and Shop-Favored +50 via discount", async ({ page }) => {
  50 |   test.setTimeout(60_000);
  51 |   await addTataSalt(page);
  52 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  53 |   await expect(page.getByRole("radio", { name: "Off / Manual" })).toHaveCount(0);
  54 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toHaveCount(0);
  55 |   await expect(page.getByRole("radio", { name: "Customer-Favored" })).toBeVisible();
  56 |   await expect(page.getByRole("radio", { name: "Shop-Favored" })).toBeVisible();
  57 | 
  58 |   // ₹28.00 - ₹0.50 discount = ₹27.50 net; Customer-Favored rounds down -₹0.50.
  59 |   await page.getByLabel(/Discount/).fill("0.50");
  60 |   await expect(page.getByText(/Round-off -₹0\.50/)).toBeVisible();
  61 |   await expect(page.getByText(/Total ₹27\.00/).first()).toBeVisible();
  62 | 
  63 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  64 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  65 |   await expect(page.getByText(/Round-off\s+-₹0\.50/).first()).toBeVisible();
  66 |   await expect(page.getByText(/Total\s+₹27\.00/).first()).toBeVisible();
  67 | });
  68 | 
  69 | test("D1 Customer-Favored round-off completes checkout, receipt shows -₹0.50 + Total ₹27.00", async ({ page }) => {
  70 |   await addTataSalt(page);
  71 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  72 |   await page.getByLabel(/Discount/).fill("0.50");
  73 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  74 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  75 |   await expect(page.getByText(/Round-off\s+-₹0\.50/).first()).toBeVisible();
  76 |   await expect(page.getByText(/Total\s+₹27\.00/).first()).toBeVisible();
  77 | });
  78 | 
  79 | // ---------- D2 GST breakup labels (b-11 D7) ----------
  80 | 
  81 | async function setGstin(page: Page, gstin: string) {
  82 |   await page.evaluate((g: string) => {
  83 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  84 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  85 |     const ss = (st.storeSettings as Record<string, unknown>) ?? {};
  86 |     ss.gstin = g;
  87 |     st.storeSettings = ss;
  88 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  89 |   }, gstin);
  90 |   await page.reload();
  91 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  92 | }
  93 | 
  94 | test("D2 receipt shows Taxable Value + CGST + SGST breakup with GSTIN set", async ({ page }) => {
  95 |   await setGstin(page, "22ABCDE1234F1Z5");
  96 |   await addTataSalt(page);
  97 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  98 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  99 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 100 |   await expect(page.getByText(/Taxable Value\s+₹28\.00/).first()).toBeVisible();
 101 |   await expect(page.getByText(/CGST\s+₹0\.00/).first()).toBeVisible();
 102 |   await expect(page.getByText(/SGST\s+₹0\.00/).first()).toBeVisible();
 103 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..").getByText(/Incl\. CGST/)).toHaveCount(0);
 104 | });
 105 | 
 106 | // ---------- D3 khata readable invoice number ----------
 107 | 
 108 | test("D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID", async ({ page }) => {
 109 |   await addTataSalt(page);
 110 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 111 |   await page.getByRole("combobox", { name: "Customer" }).click();
 112 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
 113 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 114 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 115 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 116 |   await expect(page.getByText(/Invoice INV\/\d{2}-\d{2}\/AA01/)).toBeVisible();
 117 |   await page.getByRole("button", { name: "Khata", exact: true }).click();
 118 |   await page.getByRole("button", { name: /View khata for Ramesh Gupta/ }).click();
 119 |   await expect(page.getByText(/Invoice INV\/\d{2}-\d{2}\/AA01/)).toBeVisible();
 120 |   await expect(page.getByText(/Invoice [0-9a-f-]{36}/)).toHaveCount(0);
 121 | });
 122 | 
 123 | // ---------- D4 FY-scoped invoice numbering ----------
 124 | 
 125 | test("D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq", async ({ page }) => {
 126 |   await addTataSalt(page);
 127 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 128 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 129 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 130 |   await expect(page.getByText(new RegExp(`Invoice ${invNo()}`))).toBeVisible();
 131 |   await page.keyboard.press("Escape");
 132 |   await page.getByRole("button", { name: "New Bill" }).click();
 133 | 
 134 |   await addTataSalt(page);
 135 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 136 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 137 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 138 |   await expect(page.getByText(new RegExp(`Invoice ${invNo("INV", 2)}`))).toBeVisible();
 139 |   await page.keyboard.press("Escape");
 140 | 
 141 |   // Change prefix via localStorage + reload (avoids flaky Account drawer)
 142 |   await page.evaluate(() => {
 143 |     const raw = localStorage.getItem("hal-khata-pos-v1");
 144 |     const parsed = JSON.parse(raw);
 145 |     parsed.storeSettings.invoicePrefix = "RKSTO";
 146 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(parsed));
 147 |   });
 148 |   await page.reload();
 149 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 150 | 
 151 |   await addTataSalt(page);
 152 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 153 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 154 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 155 |   await expect(page.getByText(new RegExp(`Invoice ${invNo("RKSTO", 3)}`))).toBeVisible();
 156 | });
 157 | 
 158 | // ---------- D5 settings prefix live preview + save/reload ----------
 159 | 
 160 | test("D5 settings prefix preview INV/RKST/RKSTO + invalid rejected", async ({ page }) => {
 161 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 162 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 163 |   const prefix = page.getByLabel(/Invoice Prefix/);
 164 |   await expect(prefix).toHaveValue("INV");
 165 |   await expect(page.getByText(new RegExp(`Preview: ${invNo("INV", 1)}`))).toBeVisible();
 166 | 
 167 |   await prefix.fill("rkst");
 168 |   await expect(page.getByText(new RegExp(`Preview: ${invNo("RKST", 1)}`))).toBeVisible();
 169 | 
 170 |   await prefix.fill("RKSTO");
 171 |   await page.getByRole("button", { name: "Save settings" }).click();
 172 |   await page.keyboard.press("Escape");
 173 | 
 174 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 175 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 176 |   await expect(prefix).toHaveValue("RKSTO");
 177 |   await expect(page.getByText(new RegExp(`Preview: ${invNo("RKSTO", 1)}`))).toBeVisible();
 178 |   await page.keyboard.press("Escape");
 179 | 
 180 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 181 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 182 |   await prefix.fill("BAD_PREFIX!");
 183 |   await page.getByRole("button", { name: "Save settings" }).click();
 184 |   await expect(page.getByText(/Invoice prefix must be 1-5 uppercase letters or digits/)).toBeVisible();
 185 | });
 186 | 
 187 | // ---------- H2: exhaustion must not mutate stock ----------
 188 | test("H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged", async () => {
 189 |   const map = new Map<string, string>();
 190 |   (globalThis as Record<string, unknown>).localStorage = {
 191 |     getItem: (k: string) => map.get(k) ?? null,
 192 |     setItem: (k: string, v: string) => { map.set(k, v); },
 193 |     removeItem: (k: string) => { map.delete(k); },
 194 |     clear: () => { map.clear(); },
 195 |   };
 196 |   try {
 197 |   const fyKey = fyScopeKeyFromUtcMs(Date.now());
 198 |   map.set("hal-khata-pos-v1", JSON.stringify({
 199 |     licenseKey: mockLicenseKey(),
 200 |     storeSettings: { invoicePrefix: "INV" },
 201 |     invoiceSequences: { [fyKey]: MAX_INVOICE_SEQ_PER_FY },
 202 |   }));
 203 |   const api = new MockPosApi();
 204 |   const created = await api.addProduct({
 205 |     name: "H2 Widget", sku: "H2-1", unit: "pcs", unitPricePaise: 1000, mrpPaise: 1000,
 206 |     gstRateBps: 0, stockQty: 5, lowThreshold: 0, costPaise: 500, imagePath: null, barcode: null,
 207 |   });
 208 |   expect(created.ok).toBe(true);
 209 |   await api.addToCart(created.ok ? created.value.id : "", 1);
 210 |   const res = await api.checkout({ paymentMode: "cash" });
 211 |   expect(res.ok).toBe(false);
 212 |   if (!res.ok) {
 213 |     expect(res.error.code).toBe("invoice_sequence_exhausted");
 214 |     expect(res.error.message).toBe("Invoice sequence exhausted for fiscal year");
 215 |   }
 216 |   const products = await api.listProducts();
 217 |   expect(products.ok && products.value[0].stockQty).toBe(5);
 218 |   const batches = await api.listProductBatches(created.ok ? created.value.id : "");
 219 |   expect(batches.ok && batches.value[0].qtyRemaining).toBe(5);
 220 |   const invoices = await api.listInvoices();
 221 |   expect(invoices.ok && invoices.value.length).toBe(0);
 222 |   } finally {
 223 |     map.clear();
 224 |   }
 225 | });
 226 | 
 227 | // ---------- D2 GST breakup labels in WhatsApp share text ----------
 228 | 
 229 | test("D2 WhatsApp share text contains Taxable Value + CGST + SGST", async ({ page }) => {
 230 |   await setGstin(page, "22ABCDE1234F1Z5");
 231 |   await page.evaluate(() => {
 232 |     const w = window as unknown as { __copied?: string };
 233 |     w.__copied = "";
 234 |     Object.defineProperty(navigator, "clipboard", {
 235 |       configurable: true,
 236 |       value: { writeText: async (t: string) => { w.__copied = t; } },
 237 |     });
 238 |   });
 239 |   await addTataSalt(page);
 240 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 241 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 242 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 243 |   const invoiceText = await page.locator('text=/Invoice [A-Z0-9/]+/').first().textContent();
 244 |   const invoiceNo = invoiceText!.replace("Invoice ", "").trim();
 245 |   await page.getByRole("button", { name: "History", exact: true }).click();
 246 |   await page.getByRole("button", { name: "Open History page", exact: true }).click();
 247 |   await page.getByRole("button", { name: new RegExp(`View ${invoiceNo}`) }).click();
 248 |   await page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${invoiceNo}`) }).click();
 249 |   await expect(page.getByText(/Invoice summary copied/).first()).toBeVisible();
 250 |   const copied = await page.evaluate(() => (window as unknown as { __copied?: string }).__copied ?? "");
 251 |   expect(copied).toContain("Taxable Value");
 252 |   expect(copied).toContain("CGST");
 253 |   expect(copied).toContain("SGST");
 254 |   expect(copied).not.toContain("Incl. CGST");
 255 | });
```

## apps/pos/tests/b10.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import {
   3 |   MockPosApi, TauriPosApi, LICENSE_EXPIRED, ENTITLEMENT_REQUIRED, CLOCK_ROLLBACK, LICENSE_GRACE_DAYS,
   4 | } from "../src/services/posApi";
   5 | 
   6 | const MSG_ENTITLEMENT = "No license key installed; visit the account manager for more info.";
   7 | const MSG_EXPIRED = "Your key has expired; visit the account manager for more info.";
   8 | const MSG_ROLLBACK = "Clock moved backward; license check blocked.";
   9 | const MSG_BAD_SIG = "Invalid license key signature.";
  10 | const MSG_BAD_DATES = "Invalid lease dates.";
  11 | 
  12 | function toIsoSec(ms: number): string {
  13 |   return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  14 | }
  15 | 
  16 | function b64url(input: string | Uint8Array): string {
  17 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  18 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  19 | }
  20 | 
  21 | function makeKey(issuedMs: number, expiresMs: number, plan = "pro", sigByte = 7): string {
  22 |   const json = JSON.stringify({ issued_at: toIsoSec(issuedMs), expires_at: toIsoSec(expiresMs), plan });
  23 |   const sig = new Uint8Array(64).fill(sigByte);
  24 |   return `${b64url(json)}.${b64url(sig)}`;
  25 | }
  26 | 
  27 | function validKey(): string {
  28 |   const now = Date.now();
  29 |   return makeKey(now - 60_000, now + (LICENSE_GRACE_DAYS - 1) * 86_400_000);
  30 | }
  31 | 
  32 | function expiredKey(): string {
  33 |   const now = Date.now();
  34 |   return makeKey(now - 2 * 86_400_000, now - 86_400_000);
  35 | }
  36 | 
  37 | function tamperedSigKey(key: string): string {
  38 |   const [jsonPart] = key.split(".");
  39 |   // Structural tamper: bad base64url signature segment -> invalid signature.
  40 |   return `${jsonPart}.***bad-signature***`;
  41 | }
  42 | 
  43 | async function patchLicenseState(
  44 |   page: Page,
  45 |   licenseKey: string,
  46 |   lease?: { license_key: string; last_seen: string; expires_at: string } | null,
  47 | ) {
  48 |   await page.evaluate(({ key, leaseVal }) => {
  49 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  50 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  51 |     st.licenseKey = key;
  52 |     if (leaseVal) st.lease = leaseVal; else delete st.lease;
  53 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  54 |   }, { key: licenseKey, leaseVal: lease ?? null });
  55 |   await page.reload();
  56 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  57 | }
  58 | 
  59 | async function freshPage(page: Page, licensed: boolean) {
  60 |   await page.goto("/");
  61 |   await page.evaluate(() => localStorage.clear());
  62 |   await page.reload();
  63 |   if (licensed) {
  64 |     const key = validKey();
  65 |     await page.evaluate((k: string) => {
  66 |       const raw = localStorage.getItem("hal-khata-pos-v1");
  67 |       const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  68 |       st.licenseKey = k;
  69 |       delete st.lease;
  70 |       localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  71 |     }, key);
  72 |     await page.reload();
  73 |   }
  74 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  75 | }
  76 | 
  77 | async function activateKey(page: Page, key: string) {
  78 |   await page.getByLabel(/License key/).fill(key);
  79 |   await page.getByRole("button", { name: "Activate license", exact: true }).click();
  80 | }
  81 | 
  82 | async function addTataSalt(page: Page) {
  83 |   await page.getByLabel(/Search products/).fill("Tata Salt");
  84 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  85 | }
  86 | 
  87 | // Runs an API-level MockPosApi check with an isolated fake localStorage and
  88 | // restores the previous global storage afterwards.
  89 | async function withFakeStorage<T>(
  90 |   initial: Record<string, unknown> | null,
  91 |   fn: (map: Map<string, string>) => Promise<T>,
  92 | ): Promise<T> {
  93 |   const g = globalThis as Record<string, unknown>;
  94 |   const original = g.localStorage;
  95 |   const map = new Map<string, string>();
  96 |   g.localStorage = {
  97 |     getItem: (k: string) => map.get(k) ?? null,
  98 |     setItem: (k: string, v: string) => { map.set(k, v); },
  99 |     removeItem: (k: string) => { map.delete(k); },
 100 |     clear: () => { map.clear(); },
 101 |   };
 102 |   try {
 103 |     if (initial) map.set("hal-khata-pos-v1", JSON.stringify(initial));
 104 |     return await fn(map);
 105 |   } finally {
 106 |     if (original === undefined) delete g.localStorage;
 107 |     else g.localStorage = original;
 108 |   }
 109 | }
 110 | 
 111 | // ---------- D1: Google Account = backup only (works with NO license) ----------
 112 | 
 113 | test("D1 no license: Drive backup/restore and Offline Backup stay open", async ({ page }) => {
 114 |   test.setTimeout(60_000);
 115 |   await freshPage(page, false);
 116 |   await expect(page.getByText(MSG_ENTITLEMENT)).toBeVisible();
 117 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 118 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 119 |   await page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true }).click();
 120 |   await page.getByLabel(/Google Client ID/).fill("test-client");
 121 |   await page.getByRole("button", { name: "Connect Google Drive", exact: true }).click();
 122 |   await expect(page.getByText(/Google Account: mock\.user@gmail\.com/)).toBeVisible();
 123 |   await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
 124 |   await expect(page.getByText(/Google Drive backup created:/).first()).toBeVisible();
 125 |   await page.getByRole("button", { name: "Export backup", exact: true }).click();
 126 |   await expect(page.getByText(/Backup exported:/).first()).toBeVisible();
 127 |   await page.getByRole("button", { name: "Restore backup", exact: true }).click();
 128 |   await expect(page.getByText(/Backup restored:/).first()).toBeVisible();
 129 |   // No license was installed anywhere in this flow.
 130 |   const state = await page.evaluate(() => JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { licenseKey?: string });
 131 |   expect(state.licenseKey).toBeUndefined();
 132 | });
 133 | 
 134 | // ---------- D2+D3: /bill render-time gate, valid/tampered/expired key ----------
 135 | 
 136 | test("D2 /bill gate: missing key -> key entry; valid key -> bill creation works", async ({ page }) => {
 137 |   await freshPage(page, false);
 138 |   await expect(page.getByRole("heading", { name: "Enter your license key" })).toBeVisible();
 139 |   await expect(page.getByText(MSG_ENTITLEMENT)).toBeVisible();
 140 |   await expect(page.getByLabel(/Search products/)).toHaveCount(0);
 141 |   await expect(page.getByRole("button", { name: "Checkout", exact: true })).toHaveCount(0);
 142 | 
 143 |   await activateKey(page, validKey());
 144 |   await expect(page.getByLabel(/Search products/)).toBeVisible();
 145 |   const checkout = page.getByRole("button", { name: "Checkout", exact: true });
 146 |   await expect(checkout).toBeVisible();
 147 |   await expect(checkout).toBeDisabled();
 148 |   await addTataSalt(page);
 149 |   await expect(checkout).toBeEnabled();
 150 |   await checkout.click();
 151 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 152 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 153 | });
 154 | 
 155 | test("D3 tampered signature rejected with 0 install; expired key shows LICENSE_EXPIRED", async ({ page }) => {
 156 |   await freshPage(page, false);
 157 |   await activateKey(page, tamperedSigKey(validKey()));
 158 |   await expect(page.getByText(MSG_BAD_SIG)).toBeVisible();
 159 |   await expect(page.getByRole("heading", { name: "Enter your license key" })).toBeVisible();
 160 |   const afterBad = await page.evaluate(() => JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { licenseKey?: string });
 161 |   expect(afterBad.licenseKey).toBeUndefined();
 162 | 
 163 |   await activateKey(page, expiredKey());
 164 |   await expect(page.getByText(MSG_EXPIRED)).toBeVisible();
 165 |   await expect(page.getByLabel(/Search products/)).toHaveCount(0);
 166 |   await expect(page.getByRole("button", { name: "Checkout", exact: true })).toHaveCount(0);
 167 | });
 168 | 
 169 | test("D3 API: valid key, invalid signature/dates, expired, exact messages", async () => {
 170 |   await withFakeStorage(null, async (map) => {
 171 |     const api = new MockPosApi();
 172 |     const missing = await api.licenseCheck();
 173 |     expect(missing.ok && missing.value).toEqual({
 174 |       status: "missing", errorCode: ENTITLEMENT_REQUIRED, message: MSG_ENTITLEMENT,
 175 |     });
 176 | 
 177 |     const badSig = await api.licenseVerify("not-a-key");
 178 |     expect(badSig.ok).toBe(false);
 179 |     if (!badSig.ok) expect(badSig.error).toEqual({ code: "invalid_amount", message: MSG_BAD_SIG });
 180 | 
 181 |     const now = Date.now();
 182 |     const badDates = await api.licenseVerify(makeKey(now, now));
 183 |     expect(badDates.ok).toBe(false);
 184 |     if (!badDates.ok) expect(badDates.error).toEqual({ code: "invalid_amount", message: MSG_BAD_DATES });
 185 | 
 186 |     const tooLong = await api.licenseVerify(makeKey(now, now + (LICENSE_GRACE_DAYS + 1) * 86_400_000));
 187 |     expect(tooLong.ok).toBe(false);
 188 |     if (!tooLong.ok) expect(tooLong.error).toEqual({ code: "invalid_amount", message: MSG_BAD_DATES });
 189 | 
 190 |     const expired = await api.licenseVerify(expiredKey());
 191 |     expect(expired.ok && expired.value).toEqual({
 192 |       status: "expired", errorCode: LICENSE_EXPIRED, message: MSG_EXPIRED,
 193 |     });
 194 | 
 195 |     const good = await api.licenseVerify(validKey());
 196 |     expect(good.ok && good.value.status).toBe("valid");
 197 |     const check = await api.licenseCheck();
 198 |     expect(check.ok && check.value.status).toBe("valid");
 199 |     const raw = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as { licenseKey?: string; lease?: { last_seen?: string } };
 200 |     expect(raw.licenseKey).toBeTruthy();
 201 |     expect(raw.lease?.last_seen).toBeTruthy();
 202 | 
 203 |     const lease = await api.licenseLease({ license_key: raw.licenseKey! });
 204 |     expect(lease.ok).toBe(true);
 205 |     if (lease.ok) expect(lease.value.license_key).toBe(raw.licenseKey);
 206 |   });
 207 | });
 208 | 
 209 | // ---------- D4: monotonic clock-rollback guard ----------
 210 | 
 211 | test("D4 rollback: seeded future last_seen -> CLOCK_ROLLBACK notice, bill blocked", async ({ page }) => {
 212 |   await freshPage(page, false);
 213 |   const key = validKey();
 214 |   const now = Date.now();
 215 |   const expires = toIsoSec(now + (LICENSE_GRACE_DAYS - 1) * 86_400_000);
 216 |   const lastSeen = toIsoSec(now + 3_600_000);
 217 |   await patchLicenseState(page, key, { license_key: key, last_seen: lastSeen, expires_at: expires });
 218 |   await expect(page.getByText(MSG_ROLLBACK)).toBeVisible();
 219 |   await expect(page.getByLabel(/Search products/)).toHaveCount(0);
 220 |   await expect(page.getByRole("button", { name: "Checkout", exact: true })).toHaveCount(0);
 221 |   await expect(page.getByRole("heading", { name: "Enter your license key" })).toHaveCount(0);
 222 | });
 223 | 
 224 | test("D4 API: rollback code on check and lease; normal forward time valid", async () => {
 225 |   const now = Date.now();
 226 |   const key = validKey();
 227 |   const expires = toIsoSec(now + (LICENSE_GRACE_DAYS - 1) * 86_400_000);
 228 |   await withFakeStorage({
 229 |     licenseKey: key,
 230 |     lease: { license_key: key, last_seen: toIsoSec(now + 60_000), expires_at: expires },
 231 |   }, async () => {
 232 |     const api = new MockPosApi();
 233 |     const check = await api.licenseCheck();
 234 |     expect(check.ok && check.value).toEqual({
 235 |       status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
 236 |     });
 237 |     const lease = await api.licenseLease({ license_key: key });
 238 |     expect(lease.ok).toBe(false);
 239 |     if (!lease.ok) expect(lease.error).toEqual({ code: "clock_rollback", message: MSG_ROLLBACK });
 240 |   });
 241 |   await withFakeStorage({
 242 |     licenseKey: expiredKey(),
 243 |   }, async () => {
 244 |     const api = new MockPosApi();
 245 |     const check = await api.licenseCheck();
 246 |     expect(check.ok && check.value).toEqual({
 247 |       status: "expired", errorCode: LICENSE_EXPIRED, message: MSG_EXPIRED,
 248 |     });
 249 |   });
 250 | });
 251 | 
 252 | // ---------- D5: typed errors surface inline (no toast) ----------
 253 | 
 254 | test("D5 inline typed errors: invalid signature and expired are rendered inline", async ({ page }) => {
 255 |   await freshPage(page, false);
 256 |   await activateKey(page, tamperedSigKey(validKey()));
 257 |   await expect(page.getByText(MSG_BAD_SIG)).toBeVisible();
 258 |   await activateKey(page, expiredKey());
 259 |   await expect(page.getByText(MSG_EXPIRED)).toBeVisible();
 260 |   // No toast dialog used for license errors.
 261 |   await expect(page.locator('dialog[aria-label="Toast"]')).toHaveCount(0);
 262 | });
 263 | 
 264 | // ---------- D6: neutral anti-steering copy ----------
 265 | 
 266 | test("D6 neutral copy: zero prices/URLs/CTA, no Free badge; expired copy neutral", async ({ page }) => {
 267 |   await freshPage(page, false);
 268 |   const gateText = await page.locator("body").innerText();
 269 |   expect(gateText).toContain(MSG_ENTITLEMENT);
 270 |   expect(gateText).not.toMatch(/₹/);
 271 |   expect(gateText).not.toMatch(/http/i);
 272 |   expect(gateText).not.toMatch(/wa\.me/i);
 273 |   expect(gateText).not.toMatch(/\bbuy\b/i);
 274 |   expect(gateText).not.toMatch(/\bfree\b/i);
 275 |   expect(gateText).not.toMatch(/\bprice\b/i);
 276 |   if (/Ultra/.test(gateText)) expect(gateText).toContain("Coming soon");
 277 | 
 278 |   await activateKey(page, expiredKey());
 279 |   await expect(page.getByText(MSG_EXPIRED)).toBeVisible();
 280 |   const expiredText = await page.locator("body").innerText();
 281 |   expect(expiredText).not.toMatch(/₹/);
 282 |   expect(expiredText).not.toMatch(/http/i);
 283 |   expect(expiredText).not.toMatch(/wa\.me/i);
 284 |   expect(expiredText).not.toMatch(/\bfree\b/i);
 285 | });
 286 | 
 287 | // ---------- D7: Free/Unblocked vs Gated matrix ----------
 288 | 
 289 | test("D7 no license: History/Stock/Khata/Account open; only bill creation gated", async ({ page }) => {
 290 |   await freshPage(page, false);
 291 |   const nav = page.locator('nav[aria-label="Primary navigation"]');
 292 |   for (const label of ["Bill", "Stock", "Khata", "Acc"]) {
 293 |     await expect(nav.getByRole("button", { name: label, exact: true })).toBeVisible();
 294 |   }
 295 |   await nav.getByRole("button", { name: "Stock", exact: true }).click();
 296 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 297 |   await nav.getByRole("button", { name: "Khata", exact: true }).click();
 298 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 299 |   await nav.getByRole("button", { name: "Bill", exact: true }).click();
 300 |   await expect(page.getByText(MSG_ENTITLEMENT)).toBeVisible();
 301 |   await expect(page.getByLabel(/Search products/)).toHaveCount(0);
 302 | 
 303 |   // History opens from Bill header with no license.
 304 |   await page.getByRole("button", { name: "History", exact: true }).click();
 305 |   await expect(page.getByRole("heading", { name: "History", exact: true })).toBeVisible();
 306 |   await page.getByRole("button", { name: "Close history", exact: true }).click();
 307 | 
 308 |   // Account flat rows + one default-closed accordion + legal footer.
 309 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 310 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 311 |   for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
 312 |     await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
 313 |   }
 314 |   await expect(page.getByText(/Legal:/)).toBeVisible();
 315 |   await expect(page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true })).toBeVisible();
 316 |   await expect(page.getByLabel(/Google Client ID/)).toBeHidden();
 317 |   const state = await page.evaluate(() => JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { licenseKey?: string });
 318 |   expect(state.licenseKey).toBeUndefined();
 319 | });
 320 | 
 321 | // ---------- D8: max held bills selector display-only ----------
 322 | 
 323 | test("D8 Settings max held bills 1-10 default 3 persists frontend-only; strip stays /3", async ({ page }) => {
 324 |   await freshPage(page, true);
 325 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
 326 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 327 |   await expect(page.getByRole("heading", { name: "Store Settings" })).toBeVisible();
 328 |   const sel = page.getByRole("combobox", { name: "Max held bills" });
 329 |   await expect(sel).toBeVisible();
 330 |   await expect(sel).toContainText("3");
 331 |   await sel.click();
 332 |   await expect(page.getByRole("option")).toHaveCount(10);
 333 |   await page.getByRole("option", { name: "5", exact: true }).click();
 334 |   await page.getByRole("button", { name: "Save settings" }).click();
 335 |   const saved = await page.evaluate(() => {
 336 |     const raw = JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { storeSettings?: { maxHeldBills?: number; max_held_bills?: number } };
 337 |     return raw.storeSettings;
 338 |   });
 339 |   expect(saved?.maxHeldBills).toBe(5);
 340 |   expect(saved?.max_held_bills).toBe(5);
 341 |   await page.locator('nav[aria-label="Primary navigation"]').getByRole("button", { name: "Bill", exact: true }).click();
 342 |   await expect(page.getByRole("heading", { name: "Held Bills (0/3)" })).toBeVisible();
 343 | });
 344 | 
 345 | // ---------- D9: receipt labels preserved ----------
 346 | 
 347 | test("D9 receipt: On Khata + Credit-Khata + GST breakup labels preserved", async ({ page }) => {
 348 |   await freshPage(page, true);
 349 |   await page.evaluate(() => {
 350 |     const raw = localStorage.getItem("hal-khata-pos-v1");
 351 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
 352 |     const ss = (st.storeSettings as Record<string, unknown>) ?? {};
 353 |     ss.gstin = "22ABCDE1234F1Z5";
 354 |     st.storeSettings = ss;
 355 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
 356 |   });
 357 |   await page.reload();
 358 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 359 |   await addTataSalt(page);
 360 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 361 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 362 |   await page.getByRole("combobox", { name: "Customer" }).click();
 363 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
 364 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 365 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 366 |   const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
 367 |   await expect(receipt.locator('[data-variant="warning"]', { hasText: "On Khata" })).toBeVisible();
 368 |   await expect(receipt.getByText("Paid", { exact: true })).toHaveCount(0);
 369 |   await expect(receipt.getByText(/Payment\s+Credit-Khata/)).toBeVisible();
 370 |   await expect(receipt.getByText("Ramesh Gupta", { exact: true })).toBeVisible();
 371 |   await expect(page.getByText(/Taxable Value\s+₹28\.00/).first()).toBeVisible();
 372 |   await expect(page.getByText(/CGST\s+₹0\.00/).first()).toBeVisible();
 373 |   await expect(page.getByText(/SGST\s+₹0\.00/).first()).toBeVisible();
 374 |   await expect(receipt.getByText(/Incl\. CGST/)).toHaveCount(0);
 375 | });
 376 | 
 377 | // ---------- B1-B4 nidana regression pins (audit b-10 B1-B4) ----------
 378 | 
 379 | async function withStubbedNow<T>(nowMs: number, fn: () => Promise<T>): Promise<T> {
 380 |   const original = Date.now;
 381 |   Date.now = () => nowMs;
 382 |   try {
 383 |     return await fn();
 384 |   } finally {
 385 |     Date.now = original;
 386 |   }
 387 | }
 388 | 
 389 | test("B1 TauriPosApi persists maxHeldBills in localStorage and reads it back; default 3", async () => {
 390 |   await withFakeStorage(null, async () => {
 391 |     const rustSettings = {
 392 |       id: "1", shop_name: "Hal-Khata", upi_id: null, phone: null, address: null, gstin: null,
 393 |       updated_at: "2026-01-01T00:00:00Z", invoice_prefix: "INV",
 394 |       printer_type: "none", printer_name: "", printer_address: "", paper_width_mm: 58, auto_print: false,
 395 |     };
 396 |     const invokeStub = async () => ({ ok: true, value: rustSettings });
 397 |     const api = new TauriPosApi(invokeStub as never);
 398 | 
 399 |     const def = await api.getStoreSettings();
 400 |     expect(def.ok && def.value.maxHeldBills).toBe(3);
 401 |     expect(def.ok && def.value.max_held_bills).toBe(3);
 402 | 
 403 |     const upd = await api.updateStoreSettings({ maxHeldBills: 5 });
 404 |     expect(upd.ok && upd.value.maxHeldBills).toBe(5);
 405 |     expect(upd.ok && upd.value.max_held_bills).toBe(5);
 406 | 
 407 |     // Fresh instance (App refresh) must read back the persisted value.
 408 |     const refreshed = new TauriPosApi(invokeStub as never);
 409 |     const got = await refreshed.getStoreSettings();
 410 |     expect(got.ok && got.value.maxHeldBills).toBe(5);
 411 |     expect(got.ok && got.value.max_held_bills).toBe(5);
 412 |   });
 413 | });
 414 | 
 415 | test("B3 max_held_bills bounds: 0 rejected, 1 accepted, 10 accepted, 11 rejected (Mock + Tauri)", async () => {
 416 |   await withFakeStorage(null, async () => {
 417 |     const api = new MockPosApi();
 418 |     const zero = await api.updateStoreSettings({ maxHeldBills: 0 });
 419 |     expect(zero.ok).toBe(false);
 420 |     if (!zero.ok) expect(zero.error).toEqual({ code: "invalid_amount", message: "maxHeldBills must be an integer between 1 and 10" });
 421 | 
 422 |     const one = await api.updateStoreSettings({ maxHeldBills: 1 });
 423 |     expect(one.ok && one.value.maxHeldBills).toBe(1);
 424 |     expect(one.ok && one.value.max_held_bills).toBe(1);
 425 | 
 426 |     const ten = await api.updateStoreSettings({ maxHeldBills: 10 });
 427 |     expect(ten.ok && ten.value.maxHeldBills).toBe(10);
 428 |     expect(ten.ok && ten.value.max_held_bills).toBe(10);
 429 | 
 430 |     const eleven = await api.updateStoreSettings({ maxHeldBills: 11 });
 431 |     expect(eleven.ok).toBe(false);
 432 |     if (!eleven.ok) expect(eleven.error).toEqual({ code: "invalid_amount", message: "maxHeldBills must be an integer between 1 and 10" });
 433 | 
 434 |     const after = await api.getStoreSettings();
 435 |     expect(after.ok && after.value.maxHeldBills).toBe(10);
 436 |   });
 437 | 
 438 |   await withFakeStorage(null, async () => {
 439 |     const rustSettings = {
 440 |       id: "1", shop_name: "Hal-Khata", upi_id: null, phone: null, address: null, gstin: null,
 441 |       updated_at: "2026-01-01T00:00:00Z", invoice_prefix: "INV",
 442 |       printer_type: "none", printer_name: "", printer_address: "", paper_width_mm: 58, auto_print: false,
 443 |     };
 444 |     const invokeStub = async () => ({ ok: true, value: rustSettings });
 445 |     const api = new TauriPosApi(invokeStub as never);
 446 | 
 447 |     const zero = await api.updateStoreSettings({ maxHeldBills: 0 });
 448 |     expect(zero.ok).toBe(false);
 449 |     if (!zero.ok) expect(zero.error).toEqual({ code: "invalid_amount", message: "maxHeldBills must be an integer between 1 and 10" });
 450 | 
 451 |     const one = await api.updateStoreSettings({ maxHeldBills: 1 });
 452 |     expect(one.ok && one.value.maxHeldBills).toBe(1);
 453 | 
 454 |     const ten = await api.updateStoreSettings({ maxHeldBills: 10 });
 455 |     expect(ten.ok && ten.value.maxHeldBills).toBe(10);
 456 | 
 457 |     const eleven = await api.updateStoreSettings({ maxHeldBills: 11 });
 458 |     expect(eleven.ok).toBe(false);
 459 |     if (!eleven.ok) expect(eleven.error).toEqual({ code: "invalid_amount", message: "maxHeldBills must be an integer between 1 and 10" });
 460 | 
 461 |     const got = await api.getStoreSettings();
 462 |     expect(got.ok && got.value.maxHeldBills).toBe(10);
 463 |   });
 464 | });
 465 | 
 466 | test("B2 Mock checkout gate: missing/expired/rollback fail before mutation; valid passes", async () => {
 467 |   async function seededCheckout(
 468 |     patch: (st: Record<string, unknown>) => void,
 469 |     input: { paymentMode: "cash" | "credit_khata"; customerId?: string },
 470 |   ) {
 471 |     return withFakeStorage(null, async (map) => {
 472 |       new MockPosApi();
 473 |       const st = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
 474 |       patch(st);
 475 |       map.set("hal-khata-pos-v1", JSON.stringify(st));
 476 |       const api = new MockPosApi();
 477 |       await api.addToCart("p-2", 1);
 478 |       const res = await api.checkout(input);
 479 |       const products = await api.listProducts();
 480 |       const invoices = await api.listInvoices();
 481 |       const cart = await api.listCart();
 482 |       const customers = await api.listCustomers();
 483 |       const khata = await api.listKhata("c-1");
 484 |       return { res, products, invoices, cart, customers, khata };
 485 |     });
 486 |   }
 487 | 
 488 |   const missing = await seededCheckout(() => {}, { paymentMode: "credit_khata", customerId: "c-1" });
 489 |   expect(missing.res.ok).toBe(false);
 490 |   if (!missing.res.ok) expect(missing.res.error).toEqual({ code: "entitlement_required", message: MSG_ENTITLEMENT });
 491 |   expect(missing.invoices.ok && missing.invoices.value.length).toBe(0);
 492 |   expect(missing.products.ok && missing.products.value.find((p) => p.id === "p-2")?.stockQty).toBe(120);
 493 |   expect(missing.cart.ok && missing.cart.value.length).toBe(1);
 494 |   expect(missing.khata.ok && missing.khata.value.length).toBe(1);
 495 |   expect(missing.customers.ok && missing.customers.value.find((c) => c.id === "c-1")?.creditBalancePaise).toBe(245000);
 496 | 
 497 |   const expired = await seededCheckout((st) => { st.licenseKey = expiredKey(); delete st.lease; }, { paymentMode: "cash" });
 498 |   expect(expired.res.ok).toBe(false);
 499 |   if (!expired.res.ok) expect(expired.res.error).toEqual({ code: "license_expired", message: MSG_EXPIRED });
 500 |   expect(expired.invoices.ok && expired.invoices.value.length).toBe(0);
 501 |   expect(expired.products.ok && expired.products.value.find((p) => p.id === "p-2")?.stockQty).toBe(120);
 502 |   expect(expired.cart.ok && expired.cart.value.length).toBe(1);
 503 | 
 504 |   const rollbackKey = validKey();
 505 |   const rollback = await seededCheckout((st) => {
 506 |     st.licenseKey = rollbackKey;
 507 |     st.lease = {
 508 |       license_key: rollbackKey,
 509 |       last_seen: toIsoSec(Date.now() + 3_600_000),
 510 |       expires_at: toIsoSec(Date.now() + (LICENSE_GRACE_DAYS - 1) * 86_400_000),
 511 |     };
 512 |   }, { paymentMode: "cash" });
 513 |   expect(rollback.res.ok).toBe(false);
 514 |   if (!rollback.res.ok) expect(rollback.res.error).toEqual({ code: "clock_rollback", message: MSG_ROLLBACK });
 515 |   expect(rollback.invoices.ok && rollback.invoices.value.length).toBe(0);
 516 |   expect(rollback.products.ok && rollback.products.value.find((p) => p.id === "p-2")?.stockQty).toBe(120);
 517 | 
 518 |   const valid = await seededCheckout((st) => { st.licenseKey = validKey(); delete st.lease; }, { paymentMode: "cash" });
 519 |   expect(valid.res.ok && valid.res.value.totalPaise).toBe(2800);
 520 |   expect(valid.invoices.ok && valid.invoices.value.length).toBe(1);
 521 |   expect(valid.products.ok && valid.products.value.find((p) => p.id === "p-2")?.stockQty).toBe(119);
 522 | });
 523 | 
 524 | test("B4 fixed-epoch clock boundaries: t0 valid, t0+14d expired, t0+14d+1s expired, last_seen-1s rollback, forward valid", async () => {
 525 |   const t0 = Date.UTC(2026, 0, 1, 0, 0, 0);
 526 |   const dayMs = 86_400_000;
 527 |   const expiresMs = t0 + LICENSE_GRACE_DAYS * dayMs;
 528 |   const key = makeKey(t0, expiresMs);
 529 |   const expires = toIsoSec(expiresMs);
 530 | 
 531 |   async function checkAt(nowMs: number, lastSeenMs: number) {
 532 |     return withStubbedNow(nowMs, () => withFakeStorage({
 533 |       licenseKey: key,
 534 |       lease: { license_key: key, last_seen: toIsoSec(lastSeenMs), expires_at: expires },
 535 |     }, async (map) => {
 536 |       const api = new MockPosApi();
 537 |       const check = await api.licenseCheck();
 538 |       const raw = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as { lease?: { last_seen?: string } };
 539 |       return { check, raw };
 540 |     }));
 541 |   }
 542 | 
 543 |   const atT0 = await checkAt(t0, t0);
 544 |   expect(atT0.check.ok && atT0.check.value).toEqual({ status: "valid", message: "License key is valid." });
 545 | 
 546 |   const atExpiry = await checkAt(expiresMs, t0);
 547 |   expect(atExpiry.check.ok && atExpiry.check.value).toEqual({
 548 |     status: "expired", errorCode: LICENSE_EXPIRED, message: MSG_EXPIRED,
 549 |   });
 550 | 
 551 |   const afterExpiry = await checkAt(expiresMs + 1000, t0);
 552 |   expect(afterExpiry.check.ok && afterExpiry.check.value).toEqual({
 553 |     status: "expired", errorCode: LICENSE_EXPIRED, message: MSG_EXPIRED,
 554 |   });
 555 | 
 556 |   const lastSeen = t0 + dayMs;
 557 |   const beforeLastSeen = await checkAt(lastSeen - 1000, lastSeen);
 558 |   expect(beforeLastSeen.check.ok && beforeLastSeen.check.value).toEqual({
 559 |     status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
 560 |   });
 561 | 
 562 |   const forward = await checkAt(t0 + dayMs, t0);
 563 |   expect(forward.check.ok && forward.check.value).toEqual({ status: "valid", message: "License key is valid." });
 564 |   expect(forward.raw.lease?.last_seen).toBe("2026-01-02T00:00:00Z");
 565 | });
 566 | 
 567 | test("B6 real valid check writes last_seen then stepping clock back 1s -> CLOCK_ROLLBACK on check, verify, and lease", async () => {
 568 |   const base = Date.UTC(2026, 0, 1, 0, 0, 0);
 569 |   const dayMs = 86_400_000;
 570 |   const tValid = base + 123;
 571 |   const key = makeKey(base, base + LICENSE_GRACE_DAYS * dayMs);
 572 |   let nowMs = tValid;
 573 |   const original = Date.now;
 574 |   Date.now = () => nowMs;
 575 |   try {
 576 |     await withFakeStorage({ licenseKey: key }, async (map) => {
 577 |       const api = new MockPosApi();
 578 | 
 579 |       const first = await api.licenseCheck();
 580 |       expect(first.ok && first.value.status).toBe("valid");
 581 |       const stored = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as { lease?: { last_seen?: string } };
 582 |       expect(stored.lease?.last_seen).toBeTruthy();
 583 | 
 584 |       nowMs = tValid - 1000;
 585 |       const rolledCheck = await api.licenseCheck();
 586 |       expect(rolledCheck.ok && rolledCheck.value).toEqual({
 587 |         status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
 588 |       });
 589 | 
 590 |       nowMs = tValid;
 591 |       const ver = await api.licenseVerify(key);
 592 |       expect(ver.ok && ver.value.status).toBe("valid");
 593 |       nowMs = tValid - 1000;
 594 |       const rolledVerify = await api.licenseVerify(key);
 595 |       expect(rolledVerify.ok && rolledVerify.value).toEqual({
 596 |         status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
 597 |       });
 598 | 
 599 |       nowMs = tValid;
 600 |       const lease1 = await api.licenseLease({ license_key: key });
 601 |       expect(lease1.ok).toBe(true);
 602 |       nowMs = tValid - 1000;
 603 |       const rolledLease = await api.licenseLease({ license_key: key });
 604 |       expect(rolledLease.ok).toBe(false);
 605 |       if (!rolledLease.ok) expect(rolledLease.error).toEqual({ code: "clock_rollback", message: MSG_ROLLBACK });
 606 | 
 607 |       const legacy = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
 608 |       legacy.lease = {
 609 |         license_key: key,
 610 |         last_seen: "2026-01-01T00:00:00.123Z",
 611 |         expires_at: toIsoSec(base + LICENSE_GRACE_DAYS * dayMs),
 612 |       };
 613 |       map.set("hal-khata-pos-v1", JSON.stringify(legacy));
 614 |       const legacyApi = new MockPosApi();
 615 |       const rolledLegacy = await legacyApi.licenseCheck();
 616 |       expect(rolledLegacy.ok && rolledLegacy.value).toEqual({
 617 |         status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
 618 |       });
 619 |     });
 620 |   } finally {
 621 |     Date.now = original;
 622 |   }
 623 | });
```

## apps/pos/tests/b11.spec.ts
```
   1 | import { createElement } from "react";
   2 | import { renderToStaticMarkup } from "react-dom/server";
   3 | import { test, expect, type Page } from "@playwright/test";
   4 | import {
   5 |   MockPosApi, computeDueDate, computeGstBreakup,
   6 | } from "../src/services/posApi";
   7 | import { SvgIcon, type SvgIconName } from "../src/App";
   8 | 
   9 | const MSG_ENTITLEMENT = "No license key installed; visit the account manager for more info.";
  10 | const PNG_1PX = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=";
  11 | 
  12 | function toIsoSec(ms: number): string {
  13 |   return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  14 | }
  15 | function b64url(input: string | Uint8Array): string {
  16 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  17 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  18 | }
  19 | function makeKey(issuedMs: number, expiresMs: number): string {
  20 |   const json = JSON.stringify({ issued_at: toIsoSec(issuedMs), expires_at: toIsoSec(expiresMs), plan: "pro" });
  21 |   return `${b64url(json)}.${b64url(new Uint8Array(64).fill(7))}`;
  22 | }
  23 | function validKey(): string {
  24 |   const now = Date.now();
  25 |   return makeKey(now - 60_000, now + 13 * 86_400_000);
  26 | }
  27 | 
  28 | async function freshPage(page: Page, licensed: boolean) {
  29 |   await page.goto("/");
  30 |   await page.evaluate(() => localStorage.clear());
  31 |   await page.reload();
  32 |   if (licensed) {
  33 |     const key = validKey();
  34 |     await page.evaluate((k: string) => {
  35 |       const raw = localStorage.getItem("hal-khata-pos-v1");
  36 |       const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  37 |       st.licenseKey = k;
  38 |       delete st.lease;
  39 |       localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  40 |     }, key);
  41 |     await page.reload();
  42 |   }
  43 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  44 | }
  45 | 
  46 | async function patchSettings(page: Page, patch: Record<string, unknown>) {
  47 |   await page.evaluate((p: Record<string, unknown>) => {
  48 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  49 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  50 |     const ss = (st.storeSettings as Record<string, unknown>) ?? {};
  51 |     Object.assign(ss, p);
  52 |     st.storeSettings = ss;
  53 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  54 |   }, patch);
  55 |   await page.reload();
  56 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  57 | }
  58 | 
  59 | async function clickAcc(page: Page) {
  60 |   await page.getByRole("button", { name: "Acc", exact: true }).click();
  61 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  62 | }
  63 | 
  64 | async function addTataSalt(page: Page) {
  65 |   await page.getByLabel(/Search products/).fill("Tata Salt");
  66 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  67 | }
  68 | 
  69 | async function withFakeStorage<T>(
  70 |   initial: Record<string, unknown> | null,
  71 |   fn: (map: Map<string, string>) => Promise<T>,
  72 | ): Promise<T> {
  73 |   const g = globalThis as Record<string, unknown>;
  74 |   const original = g.localStorage;
  75 |   const map = new Map<string, string>();
  76 |   g.localStorage = {
  77 |     getItem: (k: string) => map.get(k) ?? null,
  78 |     setItem: (k: string, v: string) => { map.set(k, v); },
  79 |     removeItem: (k: string) => { map.delete(k); },
  80 |     clear: () => { map.clear(); },
  81 |   };
  82 |   try {
  83 |     if (initial) map.set("hal-khata-pos-v1", JSON.stringify(initial));
  84 |     return await fn(map);
  85 |   } finally {
  86 |     if (original === undefined) delete g.localStorage;
  87 |     else g.localStorage = original;
  88 |   }
  89 | }
  90 | 
  91 | function storageState(map: Map<string, string>): Record<string, any> {
  92 |   return JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, any>;
  93 | }
  94 | 
  95 | // ---------- D1: no Off/Manual; legacy 'off' coerces to customer ----------
  96 | 
  97 | test("D1 Off/Manual absent in Checkout and Store Settings; legacy off coerces to customer", async ({ page }) => {
  98 |   test.setTimeout(60_000);
  99 |   await freshPage(page, true);
 100 |   await addTataSalt(page);
 101 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 102 |   await expect(page.getByRole("radio", { name: "Off / Manual" })).toHaveCount(0);
 103 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toHaveCount(0);
 104 |   await expect(page.getByRole("radio", { name: "Customer-Favored" })).toBeVisible();
 105 |   await expect(page.getByRole("radio", { name: "Shop-Favored" })).toBeVisible();
 106 |   await page.keyboard.press("Escape");
 107 | 
 108 |   await patchSettings(page, { roundOffMode: "off" });
 109 |   await clickAcc(page);
 110 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 111 |   await page.getByRole("combobox", { name: "Rounding mode" }).click();
 112 |   await expect(page.getByRole("option", { name: "Off / Manual" })).toHaveCount(0);
 113 |   await expect(page.getByRole("option", { name: "Customer-Favored", exact: true })).toBeVisible();
 114 |   await expect(page.getByRole("option", { name: "Shop-Favored", exact: true })).toBeVisible();
 115 |   const rawMode = await page.evaluate(() => {
 116 |     const st = JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { storeSettings?: { roundOffMode?: string } };
 117 |     return st.storeSettings?.roundOffMode;
 118 |   });
 119 |   expect(rawMode).toBe("off");
 120 | });
 121 | 
 122 | // ---------- D2/D3/D5: single Acc -> /account, Drive w/o license, Dashboard route ----------
 123 | 
 124 | test("D2/D3/D5 single Acc entry to /account, Drive backup without license, Dashboard route", async ({ page }) => {
 125 |   test.setTimeout(60_000);
 126 |   await freshPage(page, false);
 127 |   await expect(page.getByText(MSG_ENTITLEMENT)).toBeVisible();
 128 |   await expect(page.getByRole("button", { name: "Account", exact: true })).toHaveCount(0);
 129 |   await clickAcc(page);
 130 |   await expect(page).toHaveURL(/\/account$/);
 131 |   for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
 132 |     await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
 133 |   }
 134 |   await expect(page.getByText("Coming soon")).toHaveCount(2);
 135 |   await expect(page.getByRole("button", { name: "Feedback", exact: true })).toHaveCount(0);
 136 |   await expect(page.getByRole("button", { name: "Help", exact: true })).toHaveCount(0);
 137 |   await page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true }).click();
 138 |   await page.getByLabel(/Google Client ID/).fill("test-client");
 139 |   await page.getByRole("button", { name: "Connect Google Drive", exact: true }).click();
 140 |   await expect(page.getByText(/Google Account: mock\.user@gmail\.com/)).toBeVisible();
 141 |   await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
 142 |   await expect(page.getByText(/Google Drive backup created:/).first()).toBeVisible();
 143 |   await page.getByRole("button", { name: "View Dashboard", exact: true }).click();
 144 |   await expect(page).toHaveURL(/\/dashboard$/);
 145 |   await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
 146 |   await expect(page.getByText("Key needed")).toBeVisible();
 147 | });
 148 | 
 149 | // ---------- D4: icons render + tap targets ----------
 150 | 
 151 | test("D4 new SVG icons render non-empty SVG", async () => {
 152 |   for (const name of ["settings", "analytics", "drive-sync", "offline-backup"] as SvgIconName[]) {
 153 |     const html = renderToStaticMarkup(createElement(SvgIcon, { name }));
 154 |     expect(html).toContain("<svg");
 155 |     expect(html.length).toBeGreaterThan(120);
 156 |     expect(html).toMatch(/<(path|circle|ellipse)/);
 157 |   }
 158 | });
 159 | 
 160 | test("D4 interactive controls are at least 44px tall", async ({ page }) => {
 161 |   await freshPage(page, true);
 162 |   const nav = page.locator('nav[aria-label="Primary navigation"]');
 163 |   for (const name of ["Bill", "Stock", "Khata", "Acc"]) {
 164 |     const box = await nav.getByRole("button", { name, exact: true }).boundingBox();
 165 |     expect(box, `bottom tab ${name}`).not.toBeNull();
 166 |     expect(box!.height).toBeGreaterThanOrEqual(44);
 167 |   }
 168 |   const themeBox = await page.getByRole("button", { name: /Switch to/ }).boundingBox();
 169 |   expect(themeBox).not.toBeNull();
 170 |   expect(themeBox!.height).toBeGreaterThanOrEqual(44);
 171 |   await addTataSalt(page);
 172 |   const checkoutBox = await page.getByRole("button", { name: "Checkout", exact: true }).boundingBox();
 173 |   expect(checkoutBox).not.toBeNull();
 174 |   expect(checkoutBox!.height).toBeGreaterThanOrEqual(44);
 175 | });
 176 | 
 177 | // ---------- D6: full width desktop, constrained mobile ----------
 178 | 
 179 | test("D6 full-width routes on desktop, constrained on mobile", async ({ page }) => {
 180 |   test.setTimeout(90_000);
 181 |   await freshPage(page, true);
 182 |   const width = page.viewportSize()?.width ?? 0;
 183 |   const routes: Array<[string, string]> = [
 184 |     ["/insights", "Insights"],
 185 |     ["/customers", "Customers"],
 186 |     ["/dashboard", "Dashboard"],
 187 |     ["/account", "Account"],
 188 |     ["/suppliers", "Suppliers"],
 189 |   ];
 190 |   for (const [path, heading] of routes) {
 191 |     await page.evaluate((p: string) => {
 192 |       window.history.pushState(null, "", p);
 193 |       window.dispatchEvent(new PopStateEvent("popstate"));
 194 |     }, path);
 195 |     const headingLocator = page.getByRole("heading", { name: new RegExp(heading) }).first();
 196 |     await expect(headingLocator).toBeVisible();
 197 |     const containerWidth = await headingLocator.evaluate((el) => {
 198 |       let best = 0;
 199 |       let node: HTMLElement | null = el as HTMLElement;
 200 |       while (node && node !== document.body) {
 201 |         best = Math.max(best, node.getBoundingClientRect().width);
 202 |         node = node.parentElement;
 203 |       }
 204 |       return best;
 205 |     });
 206 |     if (width >= 1024) {
 207 |       expect(containerWidth, `desktop full width ${path}`).toBeGreaterThan(1000);
 208 |     } else {
 209 |       expect(containerWidth, `mobile constrained ${path}`).toBeLessThanOrEqual(480);
 210 |     }
 211 |   }
 212 | });
 213 | 
 214 | // ---------- D7: GST breakup math (pure) + receipt UI ----------
 215 | 
 216 | test("D7 computeGstBreakup literal oracles", async () => {
 217 |   expect(computeGstBreakup(11800, 0, 900, 900, "22ABCDE1234F1Z5")).toEqual({
 218 |     taxablePaise: 10000, cgstPaise: 900, sgstPaise: 900, roundOffPaise: 0, totalPaise: 11800,
 219 |   });
 220 |   expect(computeGstBreakup(11800, 0, 900, 900, "")).toBeNull();
 221 |   expect(computeGstBreakup(11800, 0, 900, 900, "   ")).toBeNull();
 222 |   expect(computeGstBreakup(11800, 0, 900, 900, null)).toBeNull();
 223 |   expect(computeGstBreakup(100, 0, 90, 20, "22ABCDE1234F1Z5")).toBeNull();
 224 | });
 225 | 
 226 | async function checkoutTata(page: Page, mode: "cash" | "upi" | "credit_khata") {
 227 |   await addTataSalt(page);
 228 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 229 |   if (mode === "cash") await page.getByRole("button", { name: "Cash", exact: true }).click();
 230 |   if (mode === "upi") await page.getByRole("button", { name: "UPI", exact: true }).click();
 231 |   if (mode === "credit_khata") {
 232 |     await page.getByRole("button", { name: "Credit-Khata" }).click();
 233 |     await page.getByRole("combobox", { name: "Customer" }).click();
 234 |     await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
 235 |   }
 236 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 237 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 238 | }
 239 | 
 240 | test("D7/D8 receipt per mode: UPI (breakup+QR, no name), Credit-Khata (name+QR), Cash (neither)", async ({ page }) => {
 241 |   test.setTimeout(90_000);
 242 |   await freshPage(page, true);
 243 |   await patchSettings(page, { gstin: "22ABCDE1234F1Z5", upiId: "shop@upi" });
 244 | 
 245 |   await checkoutTata(page, "upi");
 246 |   await expect(page.getByText(/Taxable Value\s+₹28\.00/).first()).toBeVisible();
 247 |   await expect(page.getByText(/CGST\s+₹0\.00/).first()).toBeVisible();
 248 |   await expect(page.getByText(/SGST\s+₹0\.00/).first()).toBeVisible();
 249 |   await expect(page.getByRole("img", { name: "UPI QR code" })).toBeVisible();
 250 |   await expect(page.getByText("Ramesh Gupta", { exact: true })).toHaveCount(0);
 251 |   await page.getByRole("button", { name: "New Bill" }).click();
 252 | 
 253 |   await checkoutTata(page, "credit_khata");
 254 |   await expect(page.getByText("Ramesh Gupta", { exact: true })).toBeVisible();
 255 |   await expect(page.getByRole("img", { name: "UPI QR code" })).toBeVisible();
 256 |   await expect(page.getByText(/Taxable Value\s+₹28\.00/).first()).toBeVisible();
 257 |   await page.getByRole("button", { name: "New Bill" }).click();
 258 | 
 259 |   await checkoutTata(page, "cash");
 260 |   const cashReceipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
 261 |   await expect(cashReceipt.getByRole("img", { name: "UPI QR code" })).toHaveCount(0);
 262 |   await expect(cashReceipt.getByText("Ramesh Gupta", { exact: true })).toHaveCount(0);
 263 |   await expect(page.getByText(/Taxable Value\s+₹28\.00/).first()).toBeVisible();
 264 | });
 265 | 
 266 | test("D8 shop logo: valid renders; broken omits + whitespace GSTIN hides breakup, receipt still prints", async ({ page }) => {
 267 |   test.setTimeout(90_000);
 268 |   await freshPage(page, true);
 269 |   await patchSettings(page, { gstin: "22ABCDE1234F1Z5", shopLogoDataUrl: PNG_1PX });
 270 |   await checkoutTata(page, "cash");
 271 |   await expect(page.getByRole("img", { name: "Shop logo" })).toBeVisible();
 272 |   await page.getByRole("button", { name: "New Bill" }).click();
 273 |   await patchSettings(page, { shopLogoDataUrl: "***not-a-data-url***", gstin: "   " });
 274 |   await checkoutTata(page, "cash");
 275 |   const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
 276 |   await expect(receipt.getByRole("img", { name: "Shop logo" })).toHaveCount(0);
 277 |   await expect(receipt.getByText(/Taxable Value/)).toHaveCount(0);
 278 |   await expect(page.getByText(/Total\s+₹28\.00/).first()).toBeVisible();
 279 | });
 280 | 
 281 | // ---------- D9 dashboard UI ----------
 282 | 
 283 | test("D9 dashboard: exactly 3 KPI cards, Active chip, zero checkout CTAs", async ({ page }) => {
 284 |   await freshPage(page, true);
 285 |   await page.goto("/dashboard");
 286 |   await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
 287 |   await expect(page.getByRole("heading", { name: "Payables Due" })).toBeVisible();
 288 |   await expect(page.getByRole("heading", { name: "Overdue >90d" })).toBeVisible();
 289 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 290 |   await expect(page.getByText("Active", { exact: true })).toBeVisible();
 291 |   await expect(page.getByText("Key needed")).toHaveCount(0);
 292 |   await expect(page.getByRole("button", { name: "Checkout", exact: true })).toHaveCount(0);
 293 |   const body = await page.locator("body").innerText();
 294 |   expect(body).not.toMatch(/https?:\/\//);
 295 |   expect(body).not.toMatch(/\bbuy\b/i);
 296 | 
 297 |   // Warning chip appears once a NULL due_date PO exists.
 298 |   await page.evaluate(() => {
 299 |     const raw = localStorage.getItem("hal-khata-pos-v1");
 300 |     const st = JSON.parse(raw ?? "{}") as Record<string, any>;
 301 |     st.suppliers = [{
 302 |       id: "sup-null", name: "NullDue Co", phone: null, gstin: null,
 303 |       creditBalancePaise: 5000, creditDays: 0, updatedAt: "2026-01-01T00:00:00Z", deviceId: "mock-device",
 304 |     }];
 305 |     st.purchaseOrders = [{
 306 |       id: "po-null-1", supplierId: "sup-null", subtotalPaise: 5000, gstPaise: 0, totalPaise: 5000,
 307 |       creditDays: null, dueDate: null, openBalancePaise: 5000, idempotencyKey: null, createdAt: "2026-01-01T00:00:00Z",
 308 |     }];
 309 |     st.supplierPaymentAllocations = [];
 310 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
 311 |   });
 312 |   await page.goto("/dashboard");
 313 |   await expect(page.getByText("Due date missing on 1 POs")).toBeVisible();
 314 |   await page.goto("/suppliers");
 315 |   await expect(page.getByText(/No due date/).first()).toBeVisible();
 316 | });
 317 | 
 318 | // ---------- D9/D10 Mock API parity ----------
 319 | 
 320 | test("D9 API creditDays bounds 0..365 with literal error", async () => {
 321 |   await withFakeStorage(null, async () => {
 322 |     const api = new MockPosApi();
 323 |     for (const bad of [-1, 366]) {
 324 |       const r = await api.addSupplier({ name: `Bad ${bad}`, creditDays: bad });
 325 |       expect(r.ok).toBe(false);
 326 |       if (!r.ok) expect(r.error).toEqual({ code: "invalid_amount", message: "credit_days must be between 0 and 365" });
 327 |     }
 328 |     const zero = await api.addSupplier({ name: "Zero Days", creditDays: 0 });
 329 |     expect(zero.ok && zero.value.creditDays).toBe(0);
 330 |     const max = await api.addSupplier({ name: "Max Days", creditDays: 365 });
 331 |     expect(max.ok && max.value.creditDays).toBe(365);
 332 |   });
 333 | });
 334 | 
 335 | test("D9 API PO dueDate from creditDays + derived open balance", async () => {
 336 |   await withFakeStorage(null, async () => {
 337 |     const api = new MockPosApi();
 338 |     const sup = await api.addSupplier({ name: "Due Co", creditDays: 30 });
 339 |     expect(sup.ok).toBe(true);
 340 |     if (!sup.ok) return;
 341 |     const po = await api.createPurchaseOrder({
 342 |       supplierId: sup.value.id,
 343 |       items: [{ productId: "p-2", qty: 10, costPricePaise: 1000, gstRateBps: 0 }],
 344 |     });
 345 |     expect(po.ok).toBe(true);
 346 |     if (!po.ok) return;
 347 |     expect(po.value.creditDays).toBe(30);
 348 |     expect(po.value.dueDate).toBe(computeDueDate(po.value.createdAt, 30));
 349 |     expect(po.value.totalPaise).toBe(10000);
 350 |     expect(po.value.openBalancePaise).toBe(10000);
 351 |     const bad = await api.createPurchaseOrder({
 352 |       supplierId: sup.value.id, creditDays: 366,
 353 |       items: [{ productId: "p-2", qty: 1, costPricePaise: 1000, gstRateBps: 0 }],
 354 |     });
 355 |     expect(bad.ok).toBe(false);
 356 |     if (!bad.ok) expect(bad.error).toEqual({ code: "invalid_amount", message: "credit_days must be between 0 and 365" });
 357 |   });
 358 | });
 359 | 
 360 | async function b11SeededTwoPos(map: Map<string, string>) {
 361 |   new MockPosApi();
 362 |   const st = storageState(map);
 363 |   st.suppliers = [{
 364 |     id: "sup-1", name: "Fifo Co", phone: null, gstin: null,
 365 |     creditBalancePaise: 20000, creditDays: 30, updatedAt: "2026-01-01T00:00:00Z", deviceId: "mock-device",
 366 |   }];
 367 |   const mkPo = (id: string, createdAt: string) => ({
 368 |     id, supplierId: "sup-1", subtotalPaise: 10000, gstPaise: 0, totalPaise: 10000,
 369 |     creditDays: 30, dueDate: computeDueDate(createdAt, 30), openBalancePaise: 10000,
 370 |     idempotencyKey: null, createdAt,
 371 |   });
 372 |   st.purchaseOrders = [mkPo("po-1", "2026-01-01T00:00:00Z"), mkPo("po-2", "2026-02-01T00:00:00Z")];
 373 |   st.supplierDues = [
 374 |     { id: "sd-1", supplierId: "sup-1", amountPaise: 10000, kind: "charge", note: "PO po-1", createdAt: "2026-01-01T00:00:00Z" },
 375 |     { id: "sd-2", supplierId: "sup-1", amountPaise: 10000, kind: "charge", note: "PO po-2", createdAt: "2026-02-01T00:00:00Z" },
 376 |   ];
 377 |   st.supplierPaymentAllocations = [];
 378 |   map.set("hal-khata-pos-v1", JSON.stringify(st));
 379 |   return new MockPosApi();
 380 | }
 381 | 
 382 | test("D9/D10 API FIFO preview writes 0 rows; confirm writes voucher conserving amounts", async () => {
 383 |   await withFakeStorage(null, async (map) => {
 384 |     const api = await b11SeededTwoPos(map);
 385 |     const preview = await api.previewSupplierSettlement("sup-1", 15000);
 386 |     expect(preview.ok).toBe(true);
 387 |     if (!preview.ok) return;
 388 |     expect(preview.value.previousDuePaise).toBe(20000);
 389 |     expect(preview.value.paidTodayPaise).toBe(15000);
 390 |     expect(preview.value.remainingDuePaise).toBe(5000);
 391 |     expect(preview.value.lines.map((l) => [l.poId, l.allocatePaise])).toEqual([["po-1", 10000], ["po-2", 5000]]);
 392 |     expect(storageState(map).supplierPaymentAllocations).toEqual([]);
 393 | 
 394 |     const voucher = await api.recordSupplierPaymentAllocated("sup-1", 15000, "paid");
 395 |     expect(voucher.ok).toBe(true);
 396 |     if (!voucher.ok) return;
 397 |     expect(voucher.value.previousDuePaise).toBe(20000);
 398 |     expect(voucher.value.paidTodayPaise).toBe(15000);
 399 |     expect(voucher.value.remainingDuePaise).toBe(5000);
 400 |     expect(voucher.value.allocatedBillNos).toEqual(["po-1", "po-2"]);
 401 |     expect(voucher.value.allocations.map((a) => a.amountPaise)).toEqual([10000, 5000]);
 402 |     const sups = await api.listSuppliers();
 403 |     expect(sups.ok && sups.value[0].creditBalancePaise).toBe(5000);
 404 |     const pos = await api.listPurchaseOrders();
 405 |     expect(pos.ok && pos.value.map((p) => [p.id, p.openBalancePaise]).sort()).toEqual([["po-1", 0], ["po-2", 5000]]);
 406 |   });
 407 | });
 408 | 
 409 | test("D9 API bill-wise Adjust preserves order; duplicate/sum/over-open/wrong-supplier rejected", async () => {
 410 |   await withFakeStorage(null, async (map) => {
 411 |     const api = await b11SeededTwoPos(map);
 412 |     const st = storageState(map);
 413 |     st.suppliers.push({
 414 |       id: "sup-2", name: "Other Co", phone: null, gstin: null,
 415 |       creditBalancePaise: 0, creditDays: 0, updatedAt: "2026-01-01T00:00:00Z", deviceId: "mock-device",
 416 |     });
 417 |     st.purchaseOrders.push({
 418 |       id: "po-other", supplierId: "sup-2", subtotalPaise: 1000, gstPaise: 0, totalPaise: 1000,
 419 |       creditDays: 0, dueDate: "2026-01-01", openBalancePaise: 1000, idempotencyKey: null, createdAt: "2026-01-01T00:00:00Z",
 420 |     });
 421 |     st.suppliers[0].creditBalancePaise = 20000;
 422 |     map.set("hal-khata-pos-v1", JSON.stringify(st));
 423 |     const api2 = new MockPosApi();
 424 | 
 425 |     const voucher = await api2.recordSupplierPaymentAllocated("sup-1", 3000, undefined, [
 426 |       { poId: "po-2", amountPaise: 2000 }, { poId: "po-1", amountPaise: 1000 },
 427 |     ]);
 428 |     expect(voucher.ok && voucher.value.allocations.map((a) => a.poId)).toEqual(["po-2", "po-1"]);
 429 | 
 430 |     const dup = await api2.previewSupplierSettlement("sup-1", 100, [{ poId: "po-1", amountPaise: 50 }, { poId: "po-1", amountPaise: 50 }]);
 431 |     expect(dup.ok).toBe(false);
 432 |     if (!dup.ok) expect(dup.error).toEqual({ code: "invalid_amount", message: "Duplicate purchase order in allocations" });
 433 | 
 434 |     const mismatch = await api2.previewSupplierSettlement("sup-1", 100, [{ poId: "po-1", amountPaise: 50 }]);
 435 |     expect(mismatch.ok).toBe(false);
 436 |     if (!mismatch.ok) expect(mismatch.error).toEqual({ code: "invalid_amount", message: "Allocations must sum to amount_paise" });
 437 | 
 438 |     const over = await api2.previewSupplierSettlement("sup-1", 999999, [{ poId: "po-1", amountPaise: 999999 }]);
 439 |     expect(over.ok).toBe(false);
 440 |     if (!over.ok) expect(over.error).toEqual({ code: "insufficient_dues", message: "Allocation exceeds purchase order open balance" });
 441 | 
 442 |     const wrongSup = await api2.previewSupplierSettlement("sup-1", 100, [{ poId: "po-other", amountPaise: 100 }]);
 443 |     expect(wrongSup.ok).toBe(false);
 444 |     if (!wrongSup.ok) expect(wrongSup.error.code).toBe("not_found");
 445 | 
 446 |     const ghost = await api2.previewSupplierSettlement("sup-1", 100, [{ poId: "no-such-po", amountPaise: 100 }]);
 447 |     expect(ghost.ok).toBe(false);
 448 |     if (!ghost.ok) expect(ghost.error.code).toBe("not_found");
 449 |     expect(storageState(map).supplierPaymentAllocations.length).toBe(2);
 450 |   });
 451 | });
 452 | 
 453 | test("D9 API dashboard aging: 91d included, 90d excluded from >90, NULL excluded from buckets", async () => {
 454 |   await withFakeStorage(null, async (map) => {
 455 |     const api = await b11SeededTwoPos(map);
 456 |     const today = new Date().toISOString().slice(0, 10);
 457 |     const st = storageState(map);
 458 |     st.purchaseOrders = [
 459 |       { id: "po-91", supplierId: "sup-1", subtotalPaise: 9100, gstPaise: 0, totalPaise: 9100, creditDays: 0, dueDate: computeDueDate(`${today}T00:00:00Z`, -91), openBalancePaise: 9100, idempotencyKey: null, createdAt: "2025-01-01T00:00:00Z" },
 460 |       { id: "po-90", supplierId: "sup-1", subtotalPaise: 9000, gstPaise: 0, totalPaise: 9000, creditDays: 0, dueDate: computeDueDate(`${today}T00:00:00Z`, -90), openBalancePaise: 9000, idempotencyKey: null, createdAt: "2025-01-01T00:00:00Z" },
 461 |       { id: "po-null", supplierId: "sup-1", subtotalPaise: 5000, gstPaise: 0, totalPaise: 5000, creditDays: null, dueDate: null, openBalancePaise: 5000, idempotencyKey: null, createdAt: "2025-01-01T00:00:00Z" },
 462 |     ];
 463 |     st.suppliers[0].creditBalancePaise = 23100;
 464 |     map.set("hal-khata-pos-v1", JSON.stringify(st));
 465 |     void api;
 466 |     const api2 = new MockPosApi();
 467 |     const dash = await api2.getSupplierCreditDashboard();
 468 |     expect(dash.ok).toBe(true);
 469 |     if (!dash.ok) return;
 470 |     expect(dash.value.payablesDuePaise).toBe(23100);
 471 |     expect(dash.value.overdueOver90Paise).toBe(9100);
 472 |     expect(dash.value.dueDateMissingPoCount).toBe(1);
 473 |     expect(dash.value.overdueBuckets.map((b) => b.label)).toEqual(["0-30", "31-60", "61-90", ">90"]);
 474 |     expect(dash.value.overdueBuckets[2].amountPaise).toBe(9000);
 475 |     expect(dash.value.overdueBuckets[3].amountPaise).toBe(9100);
 476 |     expect(dash.value.overdueBuckets.reduce((acc, b) => acc + b.amountPaise, 0)).toBe(18100);
 477 |   });
 478 | });
 479 | 
 480 | test("D9 API excess linked DN fails closed with zero delta; valid DN writes allocations", async () => {
 481 |   await withFakeStorage(null, async (map) => {
 482 |     const api = new MockPosApi();
 483 |     const sup = await api.addSupplier({ name: "DN Co", creditDays: 0 });
 484 |     expect(sup.ok).toBe(true);
 485 |     if (!sup.ok) return;
 486 |     const po = await api.createPurchaseOrder({
 487 |       supplierId: sup.value.id,
 488 |       items: [{ productId: "p-2", qty: 10, costPricePaise: 2500, gstRateBps: 0 }],
 489 |     });
 490 |     expect(po.ok && po.value.totalPaise).toBe(25000);
 491 |     if (!po.ok) return;
 492 |     const batches = await api.listProductBatches("p-2");
 493 |     expect(batches.ok).toBe(true);
 494 |     if (!batches.ok) return;
 495 |     const batch = batches.value.find((b) => b.costPricePaise === 2500);
 496 |     expect(batch).toBeTruthy();
 497 |     if (!batch) return;
 498 |     const snapshot = () => {
 499 |       const st = storageState(map);
 500 |       return {
 501 |         debitNotes: (st.debitNotes ?? []).length,
 502 |         dues: (st.supplierDues ?? []).length,
 503 |         allocations: (st.supplierPaymentAllocations ?? []).length,
 504 |         balance: (st.suppliers ?? [])[0]?.creditBalancePaise,
 505 |         batchQty: ((st.batches ?? []) as Array<{ id: string; qtyRemaining: number }>).find((b) => b.id === batch.id)?.qtyRemaining,
 506 |       };
 507 |     };
 508 |     const before = snapshot();
 509 |     const excess = await api.createDebitNote({
 510 |       supplierId: sup.value.id, purchaseOrderId: po.value.id,
 511 |       items: [{ productId: "p-2", batchId: batch.id, qty: 10, costPricePaise: 3000, gstRateBps: 0 }],
 512 |     });
 513 |     expect(excess.ok).toBe(false);
 514 |     if (!excess.ok) expect(excess.error).toEqual({ code: "insufficient_dues", message: "Debit note exceeds purchase order open balance" });
 515 |     expect(snapshot()).toEqual(before);
 516 | 
 517 |     const dn = await api.createDebitNote({
 518 |       supplierId: sup.value.id, purchaseOrderId: po.value.id,
 519 |       items: [{ productId: "p-2", batchId: batch.id, qty: 8, costPricePaise: 2500, gstRateBps: 0 }],
 520 |     });
 521 |     expect(dn.ok && dn.value.totalPaise).toBe(20000);
 522 |     if (!dn.ok) return;
 523 |     const st = storageState(map);
 524 |     const allocSum = ((st.supplierPaymentAllocations ?? []) as Array<{ debitNoteId: string | null; amountPaise: number }>)
 525 |       .filter((a) => a.debitNoteId === dn.value.id).reduce((acc, a) => acc + a.amountPaise, 0);
 526 |     expect(allocSum).toBe(20000);
 527 |     const pos = await api.listPurchaseOrders();
 528 |     expect(pos.ok && pos.value[0].openBalancePaise).toBe(5000);
 529 |   });
 530 | });
 531 | 
 532 | test("D9 API more than 200 allocations on one PO rejected", async () => {
 533 |   await withFakeStorage(null, async (map) => {
 534 |     const api = await b11SeededTwoPos(map);
 535 |     const st = storageState(map);
 536 |     for (let i = 0; i < 200; i += 1) {
 537 |       st.supplierDues.push({ id: `seed-k-${i}`, supplierId: "sup-1", amountPaise: 100, kind: "payment", note: "seed", createdAt: "2026-01-01T00:00:00Z" });
 538 |       st.supplierPaymentAllocations.push({ id: `seed-a-${i}`, khataEntryId: `seed-k-${i}`, poId: "po-1", debitNoteId: null, amountPaise: 10, createdAt: "2026-01-01T00:00:00Z" });
 539 |     }
 540 |     map.set("hal-khata-pos-v1", JSON.stringify(st));
 541 |     void api;
 542 |     const api2 = new MockPosApi();
 543 |     const r = await api2.recordSupplierPaymentAllocated("sup-1", 100);
 544 |     expect(r.ok).toBe(false);
 545 |     if (!r.ok) expect(r.error).toEqual({ code: "invalid_amount", message: "Too many allocations for purchase order" });
 546 |     expect(storageState(map).supplierPaymentAllocations.length).toBe(200);
 547 |   });
 548 | });
 549 | 
 550 | // ---------- D10 voucher UI ----------
 551 | 
 552 | test("D10 supplier payment voucher UI: Previous/Paid/Remaining + bill nos + PNG share", async ({ page }) => {
 553 |   test.setTimeout(90_000);
 554 |   await freshPage(page, true);
 555 |   await page.evaluate(() => {
 556 |     const raw = localStorage.getItem("hal-khata-pos-v1");
 557 |     const st = JSON.parse(raw ?? "{}") as Record<string, any>;
 558 |     st.suppliers = [{
 559 |       id: "sup-ui", name: "Voucher UI Co", phone: null, gstin: null,
 560 |       creditBalancePaise: 20000, creditDays: 30, updatedAt: "2026-01-01T00:00:00Z", deviceId: "mock-device",
 561 |     }];
 562 |     st.purchaseOrders = [
 563 |       { id: "po-ui-1", supplierId: "sup-ui", subtotalPaise: 10000, gstPaise: 0, totalPaise: 10000, creditDays: 30, dueDate: "2026-01-31", openBalancePaise: 10000, idempotencyKey: null, createdAt: "2026-01-01T00:00:00Z" },
 564 |       { id: "po-ui-2", supplierId: "sup-ui", subtotalPaise: 10000, gstPaise: 0, totalPaise: 10000, creditDays: 30, dueDate: "2026-03-03", openBalancePaise: 10000, idempotencyKey: null, createdAt: "2026-02-01T00:00:00Z" },
 565 |     ];
 566 |     st.supplierDues = [
 567 |       { id: "sd-ui-1", supplierId: "sup-ui", amountPaise: 10000, kind: "charge", note: "PO po-ui-1", createdAt: "2026-01-01T00:00:00Z" },
 568 |       { id: "sd-ui-2", supplierId: "sup-ui", amountPaise: 10000, kind: "charge", note: "PO po-ui-2", createdAt: "2026-02-01T00:00:00Z" },
 569 |     ];
 570 |     st.supplierPaymentAllocations = [];
 571 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
 572 |   });
 573 |   await page.goto("/suppliers");
 574 |   await expect(page.getByRole("heading", { name: "Suppliers" })).toBeVisible();
 575 |   await expect(page.getByText(/po-ui-1/)).toBeVisible();
 576 |   await page.getByRole("button", { name: "Record supplier payment for Voucher UI Co" }).click();
 577 |   await page.getByLabel(/Amount/).fill("150");
 578 |   await page.getByRole("button", { name: "Preview payment" }).click();
 579 |   await expect(page.getByText(/Previous Due ₹200\.00/)).toBeVisible();
 580 |   await expect(page.getByText(/Remaining Due ₹50\.00/)).toBeVisible();
 581 |   await page.getByRole("button", { name: "Confirm payment" }).click();
 582 |   await expect(page.getByText("Supplier Payment Voucher")).toBeVisible();
 583 |   await expect(page.getByText(/Previous Due ₹200\.00/)).toBeVisible();
 584 |   await expect(page.getByText(/Paid Today ₹150\.00/)).toBeVisible();
 585 |   await expect(page.getByText(/Remaining Due ₹50\.00/)).toBeVisible();
 586 |   await expect(page.getByText(/po-ui-1\s+₹100\.00/).first()).toBeVisible();
 587 |   await expect(page.getByText(/po-ui-2\s+₹50\.00/).first()).toBeVisible();
 588 |   await page.getByRole("button", { name: "Share voucher on WhatsApp" }).click();
 589 |   await expect(page.getByRole("img", { name: "Supplier payment voucher PNG" })).toBeVisible();
 590 | });
```

## apps/pos/tests/bridge.spec.ts
```
   1 | import { expect, test } from "@playwright/test";
   2 | import { TauriPosApi } from "../src/services/posApi";
   3 | 
   4 | test("TauriPosApi maps all PosApi methods to command names and IPC payloads", async () => {
   5 |   const lsMap = new Map<string, string>();
   6 |   (globalThis as Record<string, unknown>).localStorage = {
   7 |     getItem: (k: string) => lsMap.get(k) ?? null,
   8 |     setItem: (k: string, v: string) => { lsMap.set(k, v); },
   9 |     removeItem: (k: string) => { lsMap.delete(k); },
  10 |     clear: () => { lsMap.clear(); },
  11 |   };
  12 |   const calls: Array<{ command: string; args: Record<string, unknown> }> = [];
  13 |   const snakeSettings = {
  14 |     id: "1", shop_name: "Hal-Khata", upi_id: "shop@okicici", phone: null,
  15 |     address: null, gstin: null, updated_at: "2026-01-01T00:00:00Z",
  16 |     invoice_prefix: "INV",
  17 |     printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
  18 |     paper_width_mm: 80, auto_print: true,
  19 |   };
  20 |   const snakeBatch = {
  21 |     id: "b1", product_id: "p1", batch_code: "TS1K-0001-B01", cost_price_paise: 2400,
  22 |     qty_received: 10, qty_remaining: 8, expiry_date: null, created_at: "2026-01-01T00:00:00Z",
  23 |   };
  24 |   // Rust extended structs are snake_case (b-03 spec §4.2).
  25 |   const snakeProduct = {
  26 |     id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
  27 |     unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
  28 |     stock_qty: 4, low_threshold: 1, cost_paise: 80,
  29 |     image_path: "product_images/p1.webp", barcode: "890111",
  30 |     updated_at: "2026-01-01T00:00:00Z", device_id: "local-device",
  31 |   };
  32 |   const snakeCartItem = {
  33 |     product_id: "p1", qty: 2, unit_price_paise: 100, batch_id: "b1", cost_price_paise: 80,
  34 |   };
  35 |   const snakeHeldBill = {
  36 |     id: "h1", label: "Table 1", items: [snakeCartItem], createdAt: "2026-01-01T00:00:00Z",
  37 |   };
  38 |   const snakeInvoice = {
  39 |     id: "inv1", invoice_no: "INV-0001", items: [snakeCartItem],
  40 |     subtotal_paise: 200, gst_paise: 10, cgst_paise: 5, sgst_paise: 5,
  41 |     total_paise: 210, round_off_paise: 0, discount_paise: 0,
  42 |     payment_mode: "cash", created_at: "2026-01-01T00:00:00Z",
  43 |   };
  44 |   const okVal = (value: unknown) => ({ ok: true, value });
  45 |   const invokeStub = async <T>(
  46 |     command: string,
  47 |     args?: Record<string, unknown>,
  48 |   ): Promise<T> => {
  49 |     calls.push({ command, args: args ?? {} });
  50 |     switch (command) {
  51 |       case "store_settings_get":
  52 |       case "store_settings_update":
  53 |         return okVal(snakeSettings) as T;
  54 |       case "bulk_import_products":
  55 |         return okVal({ imported: 1, errors: [] }) as T;
  56 |       case "save_product_image":
  57 |         return okVal("product_images/p1.webp") as T;
  58 |       case "list_product_batches":
  59 |         return okVal([snakeBatch]) as T;
  60 |       case "resolve_scan_code":
  61 |         return okVal({
  62 |           type: "batch", productId: "p1", productName: "Tata Salt 1kg",
  63 |           sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
  64 |         }) as T;
  65 |       case "product_list":
  66 |         return okVal([snakeProduct]) as T;
  67 |       case "product_add":
  68 |       case "product_update":
  69 |       case "product_get":
  70 |       case "stock_in":
  71 |         return okVal(
  72 |           command === "product_get" ? snakeProduct : snakeProduct,
  73 |         ) as T;
  74 |       case "cart_list":
  75 |       case "cart_add":
  76 |       case "cart_update":
  77 |       case "cart_remove":
  78 |         return okVal([snakeCartItem]) as T;
  79 |       case "held_bill_list":
  80 |         return okVal([snakeHeldBill]) as T;
  81 |       case "held_bill_hold":
  82 |       case "held_bill_recall":
  83 |         return okVal(snakeHeldBill) as T;
  84 |       case "checkout":
  85 |         return okVal(snakeInvoice) as T;
  86 |       case "list_printers":
  87 |         return okVal([{
  88 |           id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
  89 |           address: "00:11:22:33:44:55", paperWidth: 58,
  90 |         }]) as T;
  91 |       case "print_receipt":
  92 |       case "print_test_receipt":
  93 |         return okVal({ success: true, message: null }) as T;
  94 |       default:
  95 |         return okVal(undefined) as T;
  96 |     }
  97 |   };
  98 |   const api = new TauriPosApi(invokeStub);
  99 |   const product = {
 100 |     name: "Tea",
 101 |     sku: "tea",
 102 |     unit: "pcs" as const,
 103 |     unitPricePaise: 100,
 104 |     mrpPaise: 120,
 105 |     gstRateBps: 500 as const,
 106 |     stockQty: 4,
 107 |     lowThreshold: 1,
 108 |     costPaise: 80,
 109 |     imagePath: "product_images/p1.webp",
 110 |     barcode: "890111",
 111 |   };
 112 |   const patch = { unitPricePaise: 90, barcode: "890222" };
 113 |   const input = { paymentMode: "cash" as const, roundOffPaise: -1 };
 114 | 
 115 |   const importItem = {
 116 |     name: "Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
 117 |     unit: "pcs" as const, gstRatePercent: 5 as const, barcode: "IMP-1",
 118 |   };
 119 |   const results = await Promise.all([
 120 |     api.listProducts(),
 121 |     api.addProduct(product),
 122 |     api.updateProduct("p1", patch),
 123 |     api.getProduct("p1"),
 124 |     api.stockIn("p1", 2),
 125 |     api.listCustomers(),
 126 |     api.recordPayment("c1", 100, "note"),
 127 |     api.listKhata("c1"),
 128 |     api.listCart(),
 129 |     api.addToCart("p1", 2),
 130 |     api.updateCartItem("p1", 3),
 131 |     api.removeCartItem("p1"),
 132 |     api.clearCart(),
 133 |     api.listHeldBills(),
 134 |     api.holdBill("Table 1"),
 135 |     api.recallHeldBill("h1"),
 136 |     api.deleteHeldBill("h1"),
 137 |     api.checkout(input),
 138 |     api.listInsights(),
 139 |     api.getStoreSettings(),
 140 |     api.updateStoreSettings({ shopName: "Hal-Khata", upiId: "shop@okicici" }),
 141 |     api.bulkImportProducts([importItem]),
 142 |     api.saveProductImage("p1", "aGVsbG8="),
 143 |     api.listProductBatches("p1"),
 144 |     api.resolveScanCode("TS1K-0001-B01"),
 145 |     api.listPrinters(),
 146 |     api.printReceipt("inv1"),
 147 |     api.printTestReceipt(),
 148 |     api.updateStoreSettings({ hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true } }),
 149 |     api.addToCart("p1", 1, "b1"),
 150 |   ]);
 151 | 
 152 |   // Extended-struct mappers: snake_case (Rust) -> camelCase (TS), §4.2 fields.
 153 |   const camelProduct = {
 154 |     id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
 155 |     unitPricePaise: 100, mrpPaise: 120, gstRateBps: 500,
 156 |     stockQty: 4, lowThreshold: 1, costPaise: 80,
 157 |     imagePath: "product_images/p1.webp", barcode: "890111",
 158 |   };
 159 |   const listRes = results[0];
 160 |   expect(listRes.ok && listRes.value).toEqual([camelProduct]);
 161 |   const addRes = results[1];
 162 |   expect(addRes.ok && addRes.value).toEqual(camelProduct);
 163 |   const cartRes = results[8];
 164 |   expect(cartRes.ok && cartRes.value).toEqual([
 165 |     { productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 },
 166 |   ]);
 167 |   const heldRes = results[13];
 168 |   expect(heldRes.ok && heldRes.value).toEqual([{
 169 |     id: "h1", label: "Table 1",
 170 |     items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
 171 |     createdAt: "2026-01-01T00:00:00Z",
 172 |   }]);
 173 |   const invRes = results[17];
 174 |   expect(invRes.ok && invRes.value).toEqual({
 175 |     id: "inv1", invoiceNo: "INV-0001",
 176 |     items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
 177 |     subtotalPaise: 200, gstPaise: 10, cgstPaise: 5, sgstPaise: 5,
 178 |     totalPaise: 210, roundOffPaise: 0, discountPaise: 0,
 179 |     paymentMode: "cash", createdAt: "2026-01-01T00:00:00Z",
 180 |   });
 181 | 
 182 |   // snake_case (Rust) -> camelCase (TS) mapping for the 6 new methods.
 183 |   const settingsRes = results[19];
 184 |   expect(settingsRes.ok && settingsRes.value).toEqual({
 185 |     id: "1", shopName: "Hal-Khata", upiId: "shop@okicici", phone: null,
 186 |     address: null, gstin: null, updatedAt: "2026-01-01T00:00:00Z", invoicePrefix: "INV",
 187 |     hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true },
 188 |     roundOffMode: "customer", round_off_mode: "customer",
 189 |     googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
 190 |     maxHeldBills: 3, max_held_bills: 3,
 191 |   });
 192 |   const importRes = results[21];
 193 |   expect(importRes.ok && importRes.value).toEqual({ imported: 1, errors: [] });
 194 |   const batchesRes = results[23];
 195 |   expect(batchesRes.ok && batchesRes.value).toEqual([{
 196 |     id: "b1", productId: "p1", batchCode: "TS1K-0001-B01", costPricePaise: 2400,
 197 |     qtyReceived: 10, qtyRemaining: 8, expiryDate: null, createdAt: "2026-01-01T00:00:00Z",
 198 |   }]);
 199 |   // b-04 printer IPC: camelCase wire passes through 1:1.
 200 |   const printersRes = results[25];
 201 |   expect(printersRes.ok && printersRes.value).toEqual([{
 202 |     id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
 203 |     address: "00:11:22:33:44:55", paperWidth: 58,
 204 |   }]);
 205 |   const printRes = results[26];
 206 |   expect(printRes.ok && printRes.value).toEqual({ success: true, message: null });
 207 |   const testPrintRes = results[27];
 208 |   expect(testPrintRes.ok && testPrintRes.value).toEqual({ success: true, message: null });
 209 |   const hwSettingsRes = results[28];
 210 |   expect(hwSettingsRes.ok && hwSettingsRes.value.hardware).toEqual({
 211 |     printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true,
 212 |   });
 213 |   const scanRes = results[24];
 214 |   expect(scanRes.ok && scanRes.value).toEqual({
 215 |     type: "batch", productId: "p1", productName: "Tata Salt 1kg",
 216 |     sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
 217 |   });
 218 | 
 219 |   expect(calls).toEqual([
 220 |     { command: "product_list", args: {} },
 221 |     {
 222 |       command: "product_add",
 223 |       args: {
 224 |         p: {
 225 |           name: "Tea", sku: "tea", unit: "pcs",
 226 |           unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
 227 |           stock_qty: 4, low_threshold: 1, cost_paise: 80, barcode: "890111",
 228 |         },
 229 |       },
 230 |     },
 231 |     {
 232 |       command: "product_update",
 233 |       args: { id: "p1", patch: { unit_price_paise: 90, barcode: "890222" } },
 234 |     },
 235 |     { command: "product_get", args: { id: "p1" } },
 236 |     { command: "stock_in", args: { productId: "p1", qty: 2 } },
 237 |     { command: "customer_list", args: {} },
 238 |     { command: "payment_record", args: { customerId: "c1", amountPaise: 100, note: "note" } },
 239 |     { command: "khata_list", args: { customerId: "c1" } },
 240 |     { command: "cart_list", args: {} },
 241 |     { command: "cart_add", args: { productId: "p1", qty: 2, batchId: null } },
 242 |     { command: "cart_update", args: { productId: "p1", qty: 3 } },
 243 |     { command: "cart_remove", args: { productId: "p1" } },
 244 |     { command: "cart_clear", args: {} },
 245 |     { command: "held_bill_list", args: {} },
 246 |     { command: "held_bill_hold", args: { label: "Table 1", customerId: null } },
 247 |     { command: "held_bill_recall", args: { id: "h1" } },
 248 |     { command: "held_bill_delete", args: { id: "h1" } },
 249 |     { command: "checkout", args: { input } },
 250 |     { command: "insights_list", args: {} },
 251 |     { command: "store_settings_get", args: {} },
 252 |     { command: "store_settings_update", args: { input: { shop_name: "Hal-Khata", upi_id: "shop@okicici" } } },
 253 |     {
 254 |       command: "bulk_import_products",
 255 |       args: {
 256 |         items: [{
 257 |           name: "Tea 250g", selling_price_rupees: 28.5, cost_price_rupees: 24, stock_qty: 40,
 258 |           unit: "pcs", gst_rate_percent: 5, barcode: "IMP-1",
 259 |         }],
 260 |       },
 261 |     },
 262 |     { command: "save_product_image", args: { productId: "p1", base64Webp: "aGVsbG8=" } },
 263 |     { command: "list_product_batches", args: { productId: "p1" } },
 264 |     { command: "resolve_scan_code", args: { code: "TS1K-0001-B01" } },
 265 |     { command: "list_printers", args: {} },
 266 |     { command: "print_receipt", args: { invoiceId: "inv1" } },
 267 |     { command: "print_test_receipt", args: {} },
 268 |     {
 269 |       command: "store_settings_update",
 270 |       args: {
 271 |         input: {
 272 |           printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
 273 |           paper_width_mm: 80, auto_print: true,
 274 |         },
 275 |       },
 276 |     },
 277 |     { command: "cart_add", args: { productId: "p1", qty: 1, batchId: "b1" } },
 278 |   ]);
 279 | });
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
  10 | function b64url(input: string | Uint8Array): string {
  11 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  12 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  13 | }
  14 | function validMockLicenseKey(): string {
  15 |   const now = Date.now();
  16 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  17 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  18 |   return `${b64url(json)}.${b64url(new Uint8Array(64).fill(7))}`;
  19 | }
  20 | function seedValidLicense(map: Map<string, string>) {
  21 |   new MockPosApi();
  22 |   const st = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
  23 |   st.licenseKey = validMockLicenseKey();
  24 |   delete st.lease;
  25 |   map.set("hal-khata-pos-v1", JSON.stringify(st));
  26 | }
  27 | 
  28 | // Fresh isolated MockPosApi state per test via the localStorage seam
  29 | // (storageGet prefers localStorage when present, so a fresh fake reseeds).
  30 | function freshApi() {
  31 |   const map = new Map<string, string>();
  32 |   const fake = {
  33 |     getItem: (k: string) => map.get(k) ?? null,
  34 |     setItem: (k: string, v: string) => { map.set(k, v); },
  35 |     removeItem: (k: string) => { map.delete(k); },
  36 |     clear: () => { map.clear(); },
  37 |   };
  38 |   (globalThis as Record<string, unknown>).localStorage = fake;
  39 |   seedValidLicense(map);
  40 |   return { api: new MockPosApi(), storage: fake, map };
  41 | }
  42 | 
  43 | const fractionalQty = fc.float({ min: Math.fround(0.25), max: 50, noNaN: true }).filter((v) => !Number.isInteger(v));
  44 | const productArb: fc.Arbitrary<Product> = fc.record({
  45 |   id: fc.integer({ min: 0, max: 1_000_000 }).map((n) => `prop-${n}`),
  46 |   name: fc.string({ minLength: 1, maxLength: 20 }),
  47 |   sku: fc.string({ minLength: 1, maxLength: 10 }),
  48 |   unit: fc.constantFrom("pcs" as const, "kg" as const, "g" as const, "ltr" as const),
  49 |   unitPricePaise: fc.integer({ min: 0, max: 1_000_000 }),
  50 |   gstRateBps: fc.constantFrom(...GST),
  51 |   stockQty: fc.integer({ min: 0, max: 1000 }),
  52 |   lowThreshold: fc.integer({ min: 0, max: 100 }),
  53 |   costPaise: fc.integer({ min: 0, max: 1_000_000 }),
  54 | }).map((p) => ({ ...p, mrpPaise: p.unitPricePaise + 100 }));
  55 | 
  56 | test("locked paise formulas hold for arbitrary carts", async () => {
  57 |   fc.assert(fc.property(
  58 |     fc.array(productArb, { maxLength: 8 }),
  59 |     fc.array(fc.record({
  60 |       qty: fc.float({ min: Math.fround(0.01), max: 100, noNaN: true }),
  61 |       discountPaise: fc.integer({ min: 0, max: 500000 }),
  62 |       roundOffPaise: fc.integer({ min: -1000, max: 1000 }),
  63 |     }), { maxLength: 8 }),
  64 |     (products, lines) => {
  65 |       const seen = new Set<string>();
  66 |       const items: CartItem[] = [];
  67 |       for (const [i, line] of lines.entries()) {
  68 |         const p = products[i % Math.max(1, products.length)];
  69 |         if (!p || seen.has(p.id)) continue;
  70 |         seen.add(p.id);
  71 |         items.push({ productId: p.id, qty: line.qty, unitPricePaise: p.unitPricePaise });
  72 |       }
  73 |       const discountPaise = lines[0]?.discountPaise ?? 0;
  74 |       const roundOffPaise = lines[0]?.roundOffPaise ?? 0;
  75 |       const t = previewInvoiceTotals(items, products, discountPaise, roundOffPaise);
  76 |       let subtotal = 0; let gst = 0;
  77 |       for (const item of items) {
  78 |         const p = products.find((x) => x.id === item.productId)!;
  79 |         const gross = Math.round(item.unitPricePaise * item.qty);
  80 |         expect(lineGrossPaise(item)).toBe(gross);
  81 |         expect(lineGstPaiseFor(gross, p.gstRateBps)).toBe(Math.round((gross * p.gstRateBps) / (10000 + p.gstRateBps)));
  82 |         subtotal += gross;
  83 |         gst += lineGstPaiseFor(gross, p.gstRateBps);
  84 |       }
  85 |       expect(t.subtotalPaise).toBe(subtotal);
  86 |       expect(t.gstPaise).toBe(gst);
  87 |       expect(t.cgstPaise + t.sgstPaise).toBe(t.gstPaise);
  88 |       expect(t.cgstPaise).toBe(Math.floor(t.gstPaise / 2));
  89 |       expect(t.totalPaise).toBe(Math.max(0, subtotal - discountPaise + roundOffPaise));
  90 |       expect(t.totalPaise).toBeGreaterThanOrEqual(0);
  91 |     },
  92 |   ), { numRuns: 200 });
  93 | });
  94 | 
  95 | test("MockPosApi checkout invariants hold for arbitrary valid sales", async () => {
  96 |   const { api } = freshApi();
  97 |   await fc.assert(fc.asyncProperty(
  98 |     fc.record({
  99 |       price: fc.integer({ min: 1, max: 100000 }),
 100 |       gstRateBps: fc.constantFrom(...GST),
 101 |       qty: fc.integer({ min: 1, max: 20 }),
 102 |       discountPaise: fc.integer({ min: 0, max: 5000 }),
 103 |       roundOffPaise: fc.integer({ min: -99, max: 99 }),
 104 |     }),
 105 |     async (sale) => {
 106 |       const created = await api.addProduct({
 107 |         name: "Prop Item", sku: `PROP-${sale.price}-${sale.qty}-${sale.gstRateBps}`,
 108 |         unit: "pcs", unitPricePaise: sale.price, mrpPaise: sale.price,
 109 |         gstRateBps: sale.gstRateBps, stockQty: 1000, lowThreshold: 1,
 110 |         costPaise: Math.min(sale.price, 1000),
 111 |       });
 112 |       expect(created.ok).toBe(true);
 113 |       if (!created.ok) return;
 114 |       const added = await api.addToCart(created.value.id, sale.qty);
 115 |       expect(added.ok).toBe(true);
 116 |       const inv = await api.checkout({ paymentMode: "cash", discountPaise: sale.discountPaise, roundOffPaise: sale.roundOffPaise });
 117 |       const gross = Math.round(sale.price * sale.qty);
 118 |       // b-03.1 airlocks: discount > subtotal or negative total -> invalid_amount.
 119 |       if (sale.discountPaise > gross || gross - sale.discountPaise + sale.roundOffPaise < 0) {
 120 |         expect(inv.ok).toBe(false);
 121 |         if (!inv.ok) expect(inv.error.code).toBe("invalid_amount");
 122 |         await api.clearCart();
 123 |         return;
 124 |       }
 125 |       expect(inv.ok).toBe(true);
 126 |       if (!inv.ok) return;
 127 |       const gst = Math.round((gross * sale.gstRateBps) / (10000 + sale.gstRateBps));
 128 |       expect(inv.value.subtotalPaise).toBe(gross);
 129 |       expect(inv.value.gstPaise).toBe(gst);
 130 |       expect(inv.value.cgstPaise + inv.value.sgstPaise).toBe(inv.value.gstPaise);
 131 |       expect(inv.value.totalPaise).toBe(gross - sale.discountPaise + sale.roundOffPaise);
 132 |     },
 133 |   ), { numRuns: 50 });
 134 | });
 135 | 
 136 | test("MockPosApi rejects invalid paise and empty-cart checkout without throwing", async () => {
 137 |   const { api } = freshApi();
 138 |   const bad = await api.recordPayment("c-1", 10.5);
 139 |   expect(bad.ok).toBe(false);
 140 |   if (!bad.ok) expect(bad.error.code).toBe("invalid_amount");
 141 |   const empty = await api.checkout({ paymentMode: "cash" });
 142 |   expect(empty.ok).toBe(false);
 143 |   if (!empty.ok) expect(empty.error.code).toBe("empty_cart");
 144 |   const hold = await api.holdBill("Empty");
 145 |   expect(hold.ok).toBe(false);
 146 |   if (!hold.ok) expect(hold.error.code).toBe("empty_cart");
 147 | });
 148 | 
 149 | test("qty rules: pcs rejects fractional, kg/g/ltr accept fractional (fast-check)", async () => {
 150 |   await fc.assert(fc.asyncProperty(
 151 |     fc.constantFrom("kg" as const, "g" as const, "ltr" as const),
 152 |     fractionalQty,
 153 |     async (unit, qty) => {
 154 |       const { api } = freshApi();
 155 |       const seeded = await api.listProducts();
 156 |       expect(seeded.ok).toBe(true);
 157 |       if (!seeded.ok) return;
 158 |       let product = seeded.value.find((p) => p.unit === unit);
 159 |       if (!product) {
 160 |         const created = await api.addProduct({
 161 |           name: `Qty ${unit}`, sku: `QTY-${unit}`, unit, unitPricePaise: 1000, mrpPaise: 1000,
 162 |           gstRateBps: 0, stockQty: 10000, lowThreshold: 0, costPaise: 500,
 163 |         });
 164 |         expect(created.ok).toBe(true);
 165 |         if (!created.ok) return;
 166 |         product = created.value;
 167 |       }
 168 |       const added = await api.addToCart(product.id, qty);
 169 |       expect(added.ok).toBe(true);
 170 |       const stocked = await api.stockIn(product.id, qty);
 171 |       expect(stocked.ok).toBe(true);
 172 |       // pcs rejects fractional qty on cart add, cart update, and stock-in.
 173 |       const pcs = seeded.value.find((p) => p.unit === "pcs")!;
 174 |       expect((await api.addToCart(pcs.id, qty)).ok).toBe(false);
 175 |       const badAdd = await api.addToCart(pcs.id, qty);
 176 |       if (!badAdd.ok) expect(badAdd.error.code).toBe("invalid_qty");
 177 |       await api.addToCart(pcs.id, 1);
 178 |       const badUpdate = await api.updateCartItem(pcs.id, qty);
 179 |       expect(badUpdate.ok).toBe(false);
 180 |       if (!badUpdate.ok) expect(badUpdate.error.code).toBe("invalid_qty");
 181 |       const badStock = await api.stockIn(pcs.id, qty);
 182 |       expect(badStock.ok).toBe(false);
 183 |       if (!badStock.ok) expect(badStock.error.code).toBe("invalid_qty");
 184 |     },
 185 |   ), { numRuns: 30 });
 186 | });
 187 | 
 188 | test("unitPricePaise > mrpPaise rejected on addProduct and updateProduct (fast-check)", async () => {
 189 |   const { api } = freshApi();
 190 |   await fc.assert(fc.asyncProperty(
 191 |     fc.integer({ min: 1, max: 500000 }),
 192 |     fc.integer({ min: 1, max: 500000 }),
 193 |     async (price, over) => {
 194 |       const badAdd = await api.addProduct({
 195 |         name: "Over MRP", sku: "OVER-MRP", unit: "pcs",
 196 |         unitPricePaise: price + over, mrpPaise: price, gstRateBps: 1200,
 197 |         stockQty: 1, lowThreshold: 0, costPaise: 1,
 198 |       });
 199 |       expect(badAdd.ok).toBe(false);
 200 |       if (!badAdd.ok) expect(badAdd.error.code).toBe("invalid_amount");
 201 |     },
 202 |   ), { numRuns: 30 });
 203 |   const created = await api.addProduct({
 204 |     name: "Patch Me", sku: "PATCH-ME", unit: "pcs",
 205 |     unitPricePaise: 10000, mrpPaise: 12000, gstRateBps: 0, stockQty: 5, lowThreshold: 1, costPaise: 5000,
 206 |   });
 207 |   expect(created.ok).toBe(true);
 208 |   if (!created.ok) return;
 209 |   await fc.assert(fc.asyncProperty(
 210 |     fc.integer({ min: 1, max: 500000 }),
 211 |     async (over) => {
 212 |       const badPrice = await api.updateProduct(created.value.id, { unitPricePaise: 12000 + over });
 213 |       expect(badPrice.ok).toBe(false);
 214 |       if (!badPrice.ok) expect(badPrice.error.code).toBe("invalid_amount");
 215 |       const badMrp = await api.updateProduct(created.value.id, { mrpPaise: 10000 - 1 });
 216 |       expect(badMrp.ok).toBe(false);
 217 |       if (!badMrp.ok) expect(badMrp.error.code).toBe("invalid_amount");
 218 |       void over;
 219 |     },
 220 |   ), { numRuns: 20 });
 221 | });
 222 | 
 223 | test("signed roundOffPaise accepted (negative/zero/positive), discountPaise < 0 rejected (fast-check)", async () => {
 224 |   const { api } = freshApi();
 225 |   const created = await api.addProduct({
 226 |     name: "RoundOff Item", sku: "RO-1", unit: "pcs",
 227 |     unitPricePaise: 100000, mrpPaise: 100000, gstRateBps: 0, stockQty: 100, lowThreshold: 0, costPaise: 1,
 228 |   });
 229 |   expect(created.ok).toBe(true);
 230 |   if (!created.ok) return;
 231 |   const id = created.value.id;
 232 |   await fc.assert(fc.asyncProperty(
 233 |     fc.record({
 234 |       roundOffPaise: fc.integer({ min: -100000, max: 100000 }),
 235 |       negDiscount: fc.integer({ min: -100000, max: -1 }),
 236 |     }),
 237 |     async ({ roundOffPaise, negDiscount }) => {
 238 |       expect((await api.addToCart(id, 1)).ok).toBe(true);
 239 |       const badDiscount = await api.checkout({ paymentMode: "cash", discountPaise: negDiscount });
 240 |       expect(badDiscount.ok).toBe(false);
 241 |       if (!badDiscount.ok) expect(badDiscount.error.code).toBe("invalid_amount");
 242 |       const nonSafe = await api.checkout({ paymentMode: "cash", roundOffPaise: Number.MAX_SAFE_INTEGER + 1 });
 243 |       expect(nonSafe.ok).toBe(false);
 244 |       if (!nonSafe.ok) expect(nonSafe.error.code).toBe("invalid_amount");
 245 |       const fractional = await api.checkout({ paymentMode: "cash", roundOffPaise: 1.5 });
 246 |       expect(fractional.ok).toBe(false);
 247 |       if (!fractional.ok) expect(fractional.error.code).toBe("invalid_amount");
 248 |       const inv = await api.checkout({ paymentMode: "cash", roundOffPaise });
 249 |       // b-03.1 D4: only |roundOffPaise| <= 99 is accepted.
 250 |       if (Math.abs(roundOffPaise) <= 99) {
 251 |         expect(inv.ok).toBe(true);
 252 |         if (inv.ok) expect(inv.value.totalPaise).toBe(100000 + roundOffPaise);
 253 |       } else {
 254 |         expect(inv.ok).toBe(false);
 255 |         if (!inv.ok) expect(inv.error.code).toBe("invalid_amount");
 256 |         await api.clearCart();
 257 |       }
 258 |     },
 259 |   ), { numRuns: 30 });
 260 |   // Explicit zero round-off.
 261 |   expect((await api.addToCart(id, 1)).ok).toBe(true);
 262 |   const zero = await api.checkout({ paymentMode: "cash", roundOffPaise: 0 });
 263 |   expect(zero.ok).toBe(true);
 264 |   if (zero.ok) expect(zero.value.totalPaise).toBe(100000);
 265 | });
 266 | 
 267 | test("max_held_bills = 3: 4th hold returns max_held_bills", async () => {
 268 |   const { api } = freshApi();
 269 |   const products = await api.listProducts();
 270 |   expect(products.ok).toBe(true);
 271 |   if (!products.ok) return;
 272 |   const product = products.value.find((p) => p.unit === "pcs")!;
 273 |   for (let i = 0; i < 3; i++) {
 274 |     expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 275 |     const held = await api.holdBill(`Held ${i}`);
 276 |     expect(held.ok).toBe(true);
 277 |   }
 278 |   expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 279 |   const fourth = await api.holdBill("Held 4th");
 280 |   expect(fourth.ok).toBe(false);
 281 |   if (!fourth.ok) expect(fourth.error.code).toBe("max_held_bills");
 282 |   const held = await api.listHeldBills();
 283 |   expect(held.ok).toBe(true);
 284 |   if (held.ok) expect(held.value).toHaveLength(3);
 285 | });
 286 | 
 287 | test("max_cart_items = 200: 201st distinct line returns max_cart_items", async () => {
 288 |   const { api } = freshApi();
 289 |   const seeded = await api.listProducts();
 290 |   expect(seeded.ok).toBe(true);
 291 |   if (!seeded.ok) return;
 292 |   const ids = seeded.value.map((p) => p.id);
 293 |   let n = 0;
 294 |   while (ids.length < 201) {
 295 |     const created = await api.addProduct({
 296 |       name: `CartCap ${n}`, sku: `CAP-${n}`, unit: "pcs",
 297 |       unitPricePaise: 100, mrpPaise: 100, gstRateBps: 0, stockQty: 10, lowThreshold: 0, costPaise: 50,
 298 |     });
 299 |     expect(created.ok).toBe(true);
 300 |     if (!created.ok) return;
 301 |     ids.push(created.value.id); n++;
 302 |   }
 303 |   for (let i = 0; i < 200; i++) {
 304 |     expect((await api.addToCart(ids[i], 1)).ok).toBe(true);
 305 |   }
 306 |   const over = await api.addToCart(ids[200], 1);
 307 |   expect(over.ok).toBe(false);
 308 |   if (!over.ok) expect(over.error.code).toBe("max_cart_items");
 309 |   const cart = await api.listCart();
 310 |   expect(cart.ok).toBe(true);
 311 |   if (cart.ok) expect(cart.value).toHaveLength(200);
 312 | });
 313 | 
 314 | test("max_invoices = 1000: FIFO evicts oldest, counter billing never blocks", async () => {
 315 |   test.setTimeout(300000);
 316 |   const { api } = freshApi();
 317 |   const mk = async (name: string, price: number) => {
 318 |     const created = await api.addProduct({
 319 |       name, sku: name, unit: "pcs", unitPricePaise: price, mrpPaise: price,
 320 |       gstRateBps: 0, stockQty: 100000, lowThreshold: 0, costPaise: 1,
 321 |     });
 322 |     expect(created.ok).toBe(true);
 323 |     return created.ok ? created.value.id : "";
 324 |   };
 325 |   const aId = await mk("FIFO-A", 1000);
 326 |   const bId = await mk("FIFO-B", 2000);
 327 |   expect((await api.addToCart(aId, 1)).ok).toBe(true);
 328 |   const first = await api.checkout({ paymentMode: "cash" });
 329 |   expect(first.ok).toBe(true);
 330 |   for (let i = 0; i < 1000; i++) {
 331 |     expect((await api.addToCart(bId, 1)).ok).toBe(true);
 332 |     const inv = await api.checkout({ paymentMode: "cash" });
 333 |     expect(inv.ok).toBe(true);
 334 |   }
 335 |   const insights = await api.listInsights();
 336 |   expect(insights.ok).toBe(true);
 337 |   if (!insights.ok) return;
 338 |   const a = insights.value.find((i) => i.productId === aId)!;
 339 |   const b = insights.value.find((i) => i.productId === bId)!;
 340 |   expect(a.revenuePaise).toBe(0);
 341 |   expect(b.revenuePaise).toBe(1000 * 2000);
 342 | });
 343 | 
 344 | test("max_products = 10000: addProduct at cap returns max_products", async () => {
 345 |   test.setTimeout(300000);
 346 |   const { api, storage } = freshApi();
 347 |   // Seed the persistence seam at 9999 products, then reach the cap via addProduct.
 348 |   const products = Array.from({ length: 9999 }, (_, i) => ({
 349 |     id: `seed-${i}`, name: `Seed ${i}`, sku: `SEED-${i}`, unit: "pcs",
 350 |     unitPricePaise: 100, mrpPaise: 100, gstRateBps: 0, stockQty: 1, lowThreshold: 0, costPaise: 50,
 351 |   }));
 352 |   storage.setItem("hal-khata-pos-v1", JSON.stringify({
 353 |     products, customers: [], khata: [], cart: [], heldBills: [], invoices: [],
 354 |   }));
 355 |   const capped = new MockPosApi();
 356 |   const atCap = await capped.addProduct({
 357 |     name: "Cap", sku: "CAP-10000", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
 358 |     gstRateBps: 0, stockQty: 1, lowThreshold: 0, costPaise: 50,
 359 |   });
 360 |   expect(atCap.ok).toBe(true);
 361 |   const over = await capped.addProduct({
 362 |     name: "Over", sku: "CAP-10001", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
 363 |     gstRateBps: 0, stockQty: 1, lowThreshold: 0, costPaise: 50,
 364 |   });
 365 |   expect(over.ok).toBe(false);
 366 |   if (!over.ok) expect(over.error.code).toBe("max_products");
 367 |   const list = await capped.listProducts();
 368 |   expect(list.ok).toBe(true);
 369 |   if (list.ok) expect(list.value).toHaveLength(10000);
 370 |   void api;
 371 | });
 372 | 
 373 | const invalidGst = fc.constantFrom(-500, -1, 1, 100, 499, 501, 1199, 1201, 1799, 2799, 9999, 100000);
 374 | const invalidPaise = fc.constantFrom(NaN, Infinity, -Infinity, 1.5, -2.5, 0.1);
 375 | const missingId = fc.integer({ min: 0, max: 1_000_000 }).map((n) => `missing-${n}`);
 376 | const validProduct = (over: Partial<Product> = {}): Omit<Product, "id"> => ({
 377 |   name: "Boundary Item", sku: "BOUNDARY-1", unit: "pcs",
 378 |   unitPricePaise: 1000, mrpPaise: 1000, gstRateBps: 0,
 379 |   stockQty: 100, lowThreshold: 1, costPaise: 500, ...over,
 380 | });
 381 | 
 382 | test("invalid_gst_rate on addProduct and updateProduct (bounded fast-check)", async () => {
 383 |   const { api } = freshApi();
 384 |   await fc.assert(fc.asyncProperty(invalidGst, async (gst) => {
 385 |     const bad = await api.addProduct(validProduct({ gstRateBps: gst as Product["gstRateBps"] }));
 386 |     expect(bad.ok).toBe(false);
 387 |     if (!bad.ok) expect(bad.error.code).toBe("invalid_gst_rate");
 388 |   }), { numRuns: 40 });
 389 |   const created = await api.addProduct(validProduct());
 390 |   expect(created.ok).toBe(true);
 391 |   if (!created.ok) return;
 392 |   await fc.assert(fc.asyncProperty(invalidGst, async (gst) => {
 393 |     const bad = await api.updateProduct(created.value.id, { gstRateBps: gst as Product["gstRateBps"] });
 394 |     expect(bad.ok).toBe(false);
 395 |     if (!bad.ok) expect(bad.error.code).toBe("invalid_gst_rate");
 396 |   }), { numRuns: 40 });
 397 |   for (const gst of GST) {
 398 |     expect((await api.updateProduct(created.value.id, { gstRateBps: gst })).ok).toBe(true);
 399 |   }
 400 | });
 401 | 
 402 | test("invalid_payment_mode, customer_required, and credit not_found at checkout", async () => {
 403 |   const { api } = freshApi();
 404 |   const products = await api.listProducts();
 405 |   expect(products.ok).toBe(true);
 406 |   if (!products.ok) return;
 407 |   const product = products.value.find((p) => p.unit === "pcs")!;
 408 |   await fc.assert(fc.asyncProperty(
 409 |     fc.constantFrom("card", "cheque", "", "CASH", "credit"),
 410 |     async (mode) => {
 411 |       expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 412 |       const bad = await api.checkout({ paymentMode: mode as Product["gstRateBps"] as never });
 413 |       expect(bad.ok).toBe(false);
 414 |       if (!bad.ok) expect(bad.error.code).toBe("invalid_payment_mode");
 415 |       // Failed checkout leaves the cart intact; clear for the next run.
 416 |       expect((await api.clearCart()).ok).toBe(true);
 417 |     },
 418 |   ), { numRuns: 20 });
 419 |   expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 420 |   const noCustomer = await api.checkout({ paymentMode: "credit_khata" });
 421 |   expect(noCustomer.ok).toBe(false);
 422 |   if (!noCustomer.ok) expect(noCustomer.error.code).toBe("customer_required");
 423 |   await fc.assert(fc.asyncProperty(missingId, async (id) => {
 424 |     const badCust = await api.checkout({ paymentMode: "credit_khata", customerId: id });
 425 |     expect(badCust.ok).toBe(false);
 426 |     if (!badCust.ok) expect(badCust.error.code).toBe("not_found");
 427 |   }), { numRuns: 20 });
 428 | });
 429 | 
 430 | test("not_found for unknown productId/customerId across the API (bounded fast-check)", async () => {
 431 |   const { api } = freshApi();
 432 |   await fc.assert(fc.asyncProperty(missingId, async (id) => {
 433 |     const cases = [
 434 |       await api.addToCart(id, 1),
 435 |       await api.updateCartItem(id, 1),
 436 |       await api.removeCartItem(id),
 437 |       await api.stockIn(id, 1),
 438 |       await api.updateProduct(id, { name: "Nope" }),
 439 |       await api.recordPayment(id, 100),
 440 |       await api.listKhata(id),
 441 |       await api.recallHeldBill(id),
 442 |       await api.deleteHeldBill(id),
 443 |     ];
 444 |     for (const res of cases) {
 445 |       expect(res.ok).toBe(false);
 446 |       if (!res.ok) expect(res.error.code).toBe("not_found");
 447 |     }
 448 |     const missing = await api.getProduct(id);
 449 |     expect(missing.ok).toBe(true);
 450 |     if (missing.ok) expect(missing.value).toBeNull();
 451 |   }), { numRuns: 20 });
 452 | });
 453 | 
 454 | test("holdBill on an empty cart returns empty_cart", async () => {
 455 |   const { api } = freshApi();
 456 |   const res = await api.holdBill("Nothing");
 457 |   expect(res.ok).toBe(false);
 458 |   if (!res.ok) expect(res.error.code).toBe("empty_cart");
 459 | });
 460 | 
 461 | test("oversell: checkout with qty > stockQty succeeds, stock may go negative (fast-check)", async () => {
 462 |   await fc.assert(fc.asyncProperty(
 463 |     fc.integer({ min: 0, max: 5 }),
 464 |     fc.integer({ min: 1, max: 50 }),
 465 |     async (stock, extra) => {
 466 |       const { api } = freshApi();
 467 |       const created = await api.addProduct(validProduct({ stockQty: stock }));
 468 |       expect(created.ok).toBe(true);
 469 |       if (!created.ok) return;
 470 |       const qty = stock + extra;
 471 |       expect((await api.addToCart(created.value.id, qty)).ok).toBe(true);
 472 |       const inv = await api.checkout({ paymentMode: "cash" });
 473 |       expect(inv.ok).toBe(true);
 474 |       const after = await api.getProduct(created.value.id);
 475 |       expect(after.ok).toBe(true);
 476 |       if (after.ok) expect(after.value?.stockQty).toBe(stock - qty);
 477 |     },
 478 |   ), { numRuns: 30 });
 479 | });
 480 | 
 481 | test("recordPayment above credit balance leaves advance credit (negative balance) (fast-check)", async () => {
 482 |   await fc.assert(fc.asyncProperty(
 483 |     fc.integer({ min: 1, max: 500000 }),
 484 |     async (over) => {
 485 |       const { api } = freshApi();
 486 |       const before = await api.listCustomers();
 487 |       expect(before.ok).toBe(true);
 488 |       if (!before.ok) return;
 489 |       const customer = before.value.find((c) => c.id === "c-1")!;
 490 |       const res = await api.recordPayment(customer.id, customer.creditBalancePaise + over);
 491 |       expect(res.ok).toBe(true);
 492 |       const after = await api.listCustomers();
 493 |       expect(after.ok).toBe(true);
 494 |       if (after.ok) expect(after.value.find((x) => x.id === customer.id)?.creditBalancePaise).toBe(-over);
 495 |     },
 496 |   ), { numRuns: 30 });
 497 | });
 498 | 
 499 | test("paise rejection: NaN, Infinity, and non-integer floats are not safe integers", async () => {
 500 |   const { api } = freshApi();
 501 |   const products = await api.listProducts();
 502 |   expect(products.ok).toBe(true);
 503 |   if (!products.ok) return;
 504 |   const product = products.value.find((p) => p.unit === "pcs")!;
 505 |   await fc.assert(fc.asyncProperty(invalidPaise, async (bad) => {
 506 |     const pay = await api.recordPayment("c-1", bad);
 507 |     expect(pay.ok).toBe(false);
 508 |     if (!pay.ok) expect(pay.error.code).toBe("invalid_amount");
 509 |     for (const field of ["unitPricePaise", "mrpPaise", "costPaise"] as const) {
 510 |       const res = await api.addProduct(validProduct({ [field]: bad }));
 511 |       expect(res.ok).toBe(false);
 512 |       if (!res.ok) expect(res.error.code).toBe("invalid_amount");
 513 |     }
 514 |     expect((await api.addToCart(product.id, 1)).ok).toBe(true);
 515 |     const badDiscount = await api.checkout({ paymentMode: "cash", discountPaise: bad });
 516 |     expect(badDiscount.ok).toBe(false);
 517 |     if (!badDiscount.ok) expect(badDiscount.error.code).toBe("invalid_amount");
 518 |     const badRoundOff = await api.checkout({ paymentMode: "cash", roundOffPaise: bad });
 519 |     expect(badRoundOff.ok).toBe(false);
 520 |     if (!badRoundOff.ok) expect(badRoundOff.error.code).toBe("invalid_amount");
 521 |     expect((await api.clearCart()).ok).toBe(true);
 522 |   }), { numRuns: 30 });
 523 | });
```

## Verification Commands (raw exit codes + stdout/stderr)
### task_verify_T1_interface_lock
```text
cmd: bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'
exit=0
stdout:
vite v8.4.2 building client environment for production...
transforming...
✓ 3088 modules transformed.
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
dist/assets/MenuBottomSheet-Dnv7PgPA.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-ClMF1yc7.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-C4dDWQ-8.js                                     1.25 kB │ gzip:   0.70 kB
dist/assets/MenuBottomSheetActionList-IGF46HLy.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-DdM4sbo4.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-p2fTVbXH.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-BiJG3rBU.js                                   1,414.10 kB │ gzip: 434.49 kB

✓ built in 861ms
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
        assets/index-BiJG3rBU.js, assets/index-CRSyHARN.css.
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

### task_verify_T2_pure_core
```text
cmd: bash -c 'cd apps/pos && npx tsc --noEmit'
exit=0
stderr:
npm notice run npx
npm notice run 'tsc' --noEmit
```

### task_verify_T3_impl_rust
```text
cmd: bash -c 'cd apps/pos/src-tauri && cargo test --lib'
exit=0
stdout:
running 103 tests
test b11_pure::tests::due_date_invalid_input ... ok
test b11_pure::tests::aging_buckets_and_boundaries ... ok
test b11_pure::tests::due_date_witness ... ok
test b11_pure::tests::due_date_year_rollover ... ok
test b11_pure::tests::due_date_leap_years ... ok
test b11_pure::tests::fifo_orders_and_allocates_excess_correctly ... ok
test b11_pure::tests::fifo_limits_drawer_items ... ok
test b11_pure::tests::fifo_rejects_bad_amounts ... ok
test b11_pure::tests::gst_witness_and_rejections ... ok
test b11_pure::tests::overdue_boundaries ... ok
test b11_pure::tests::upi_uri_encoding_and_amount ... ok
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
test tests::b031_roundoff_bound_formula_negative_airlock_and_barcode_normalization ... ok
test tests::all_19_core_handlers_smoke ... ok
test tests::b03_migration_rerun_on_same_file_is_idempotent ... ok
test tests::b031_migration_0003_idempotent_and_normalizes_empty_barcode ... ok
test tests::b04_hardware_airlocks ... ok
test tests::b03_settings_import_image_scan_and_fifo ... ok
test tests::b05_clear_printer_persists_auto_print_false ... ok
test tests::b05_backup_bounds_overflow_rejected ... ok
test tests::b05_migration_0005_round_off_insert_and_update_triggers ... ok
test tests::b03_overflow_bounds_and_batch_incrementing ... ok
test tests::b05_oauth_loopback_and_drive_mock_flow ... ok
test tests::b05_roundoff_backup_restore_reports_and_google_airlocks ... ok
test tests::b10_iso_utc_parser_roundtrip_and_rejects_bad_dates ... ok
test tests::b10_ed25519_roundtrip_and_compiled_key_verifies_fixture ... ok
test tests::b10_license_check_api_wire_and_error_codes_serde ... ok
test tests::b10_checkout_gate_blocks_without_key_and_allows_with_valid_license ... ok
test tests::b10_lease_monotonic_update_and_errors ... ok
test tests::b10_migration_0010_idempotent_with_fk_and_unique ... ok
test tests::b10_license_missing_returns_entitlement_required ... ok
test tests::b10_verify_is_atomic_when_lease_insert_fails ... ok
test tests::b10_verify_tampered_and_bound_errors_write_zero_rows ... ok
test tests::b10_license_verify_upserts_and_fixed_epoch_boundaries ... ok
test tests::b11_supplier_credit_append_only_and_cross_supplier_triggers ... ok
test tests::b11_supplier_credit_bill_wise_explicit_and_errors ... ok
test tests::b11_supplier_credit_dashboard_aging_null_due ... ok
test tests::b11_supplier_credit_due_date_and_credit_days_bounds ... ok
test tests::b11_supplier_credit_allocations_per_po_cap ... ok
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
test tests::customer_add_at_cap_fails_max_customers ... ok
test tests::checkout_unknown_customer_rejected_any_mode ... ok
test tests::escpos_receipt_incl_gst_labels ... ok
test tests::format_iso_known_epochs ... ok
test tests::customer_add_core_success_guards_and_codepoint_count ... ok
test tests::held_bill_hold_rejects_serialization_failure_and_non_finite_qty ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::in_memory_init_no_wal_panic_and_fk_on_every_connection ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::invoice_fy_scope_boundary_ist ... ok
test tests::invoice_prefix_checkout_seq_grows_past_9999 ... ok
test tests::insights_exact_arithmetic_beyond_f64_integer_range ... ok
test tests::invoice_prefix_settings_roundtrip_and_guards ... ok
test tests::invoice_sequence_code_aa01_zz99 ... ok
test tests::invoice_prefix_checkout_sequence_not_reset ... ok
test tests::ipc_serialization_shapes ... ok
test tests::capacity_checks_are_atomic ... ok
test tests::invoice_sequence_exhausted_rolls_back ... ok
test tests::khata_supplier_debit_note_atomic_overreturn_and_overdues ... ok
test tests::khata_supplier_idempotency_replay_and_conflict ... ok
test tests::khata_supplier_payment_overpayment_rejected ... ok
test tests::khata_charge_note_readable_and_backfill ... ok
test tests::khata_supplier_max_batches_per_product_enforced ... ok
test tests::khata_supplier_po_atomic_and_dues_and_stock_delta ... ok
test tests::khata_supplier_schema_constraints_and_fk_enforced ... ok
test tests::khata_supplier_po_validation_bounds_and_rollback ... ok
test tests::legacy_db_ensure_columns_adds_invoice_prefix ... ok
test tests::line_gross_rejects_unrepresentable_values ... ok
test tests::legacy_db_ensure_columns_adds_khata_invoice_id ... ok
test tests::migrations_apply_with_pragmas_and_version_cap ... ok
test tests::normalize_invoice_prefix_strict ... ok
test tests::normalize_stored_invoice_prefix_legacy ... ok
test tests::legacy_invoice_number_preserved ... ok
test tests::line_gross_rounds_half_away_from_zero ... ok
test tests::scan_resolution_wire_casing_camel_case ... ok
test tests::product_add_rolls_back_product_when_ledger_fails ... ok
test tests::product_update_records_stock_ledger_delta_atomically ... ok
test tests::stock_in_and_cart_add_reject_quantity_sum_overflow ... ok
test tests::stock_in_rolls_back_when_ledger_fails ... ok
test tests::capacity_caps ... ok

test result: ok. 103 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 4.29s
stderr:
Finished `test` profile [unoptimized + debuginfo] target(s) in 0.33s
     Running unittests src/lib.rs (target/debug/build/app/96a786f2c82e56ce/out/app_lib-96a786f2c82e56ce)
```

### task_verify_T4_impl_posapi_ts
```text
cmd: bash -c 'cd apps/pos && npx tsc --noEmit'
exit=0
stderr:
npm notice run npx
npm notice run 'tsc' --noEmit
```

### task_verify_T5_impl_app
```text
cmd: bash -c 'cd apps/pos && npx tsc --noEmit'
exit=0
stderr:
npm notice run npx
npm notice run 'tsc' --noEmit
```

### task_verify_T6_b11_tests
```text
cmd: bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b11.spec.ts tests/b09.spec.ts'
exit=0
stdout:
Running 50 tests using 2 workers

  ✓   1 [mobile-390x844] › tests/b09.spec.ts:49:1 › D1 no Off/Manual: Customer-Favored -50 and Shop-Favored +50 via discount (4.1s)
  ✓   2 [mobile-390x844] › tests/b11.spec.ts:97:1 › D1 Off/Manual absent in Checkout and Store Settings; legacy off coerces to customer (5.2s)
  ✓   3 [mobile-390x844] › tests/b09.spec.ts:69:1 › D1 Customer-Favored round-off completes checkout, receipt shows -₹0.50 + Total ₹27.00 (3.8s)
  ✓   4 [mobile-390x844] › tests/b11.spec.ts:124:1 › D2/D3/D5 single Acc entry to /account, Drive backup without license, Dashboard route (2.9s)
  ✓   6 [mobile-390x844] › tests/b11.spec.ts:151:1 › D4 new SVG icons render non-empty SVG (24ms)
  ✓   5 [mobile-390x844] › tests/b09.spec.ts:94:1 › D2 receipt shows Taxable Value + CGST + SGST breakup with GSTIN set (4.4s)
  ✓   7 [mobile-390x844] › tests/b11.spec.ts:160:1 › D4 interactive controls are at least 44px tall (2.9s)
  ✓   9 [mobile-390x844] › tests/b11.spec.ts:179:1 › D6 full-width routes on desktop, constrained on mobile (3.1s)
  ✓  10 [mobile-390x844] › tests/b11.spec.ts:216:1 › D7 computeGstBreakup literal oracles (4ms)
  ✓   8 [mobile-390x844] › tests/b09.spec.ts:108:1 › D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID (4.7s)
  ✓  12 [mobile-390x844] › tests/b09.spec.ts:125:1 › D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq (7.0s)
  ✓  11 [mobile-390x844] › tests/b11.spec.ts:240:1 › D7/D8 receipt per mode: UPI (breakup+QR, no name), Credit-Khata (name+QR), Cash (neither) (9.3s)
  ✓  13 [mobile-390x844] › tests/b09.spec.ts:160:1 › D5 settings prefix preview INV/RKST/RKSTO + invalid rejected (4.8s)
  ✓  15 [mobile-390x844] › tests/b09.spec.ts:188:1 › H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged (2.2s)
  ✓  14 [mobile-390x844] › tests/b11.spec.ts:266:1 › D8 shop logo: valid renders; broken omits + whitespace GSTIN hides breakup, receipt still prints (6.7s)
  ✓  17 [mobile-390x844] › tests/b11.spec.ts:283:1 › D9 dashboard: exactly 3 KPI cards, Active chip, zero checkout CTAs (4.3s)
  ✓  18 [mobile-390x844] › tests/b11.spec.ts:320:1 › D9 API creditDays bounds 0..365 with literal error (7ms)
  ✓  19 [mobile-390x844] › tests/b11.spec.ts:335:1 › D9 API PO dueDate from creditDays + derived open balance (7ms)
  ✓  20 [mobile-390x844] › tests/b11.spec.ts:382:1 › D9/D10 API FIFO preview writes 0 rows; confirm writes voucher conserving amounts (17ms)
  ✓  21 [mobile-390x844] › tests/b11.spec.ts:409:1 › D9 API bill-wise Adjust preserves order; duplicate/sum/over-open/wrong-supplier rejected (18ms)
  ✓  22 [mobile-390x844] › tests/b11.spec.ts:453:1 › D9 API dashboard aging: 91d included, 90d excluded from >90, NULL excluded from buckets (14ms)
  ✓  23 [mobile-390x844] › tests/b11.spec.ts:480:1 › D9 API excess linked DN fails closed with zero delta; valid DN writes allocations (15ms)
  ✓  24 [mobile-390x844] › tests/b11.spec.ts:532:1 › D9 API more than 200 allocations on one PO rejected (6ms)
  ✓  16 [mobile-390x844] › tests/b09.spec.ts:229:1 › D2 WhatsApp share text contains Taxable Value + CGST + SGST (5.7s)
  ✓  25 [mobile-390x844] › tests/b11.spec.ts:552:1 › D10 supplier payment voucher UI: Previous/Paid/Remaining + bill nos + PNG share (3.9s)
  ✓  26 [desktop-1280x800] › tests/b09.spec.ts:49:1 › D1 no Off/Manual: Customer-Favored -50 and Shop-Favored +50 via discount (3.6s)
  ✓  27 [desktop-1280x800] › tests/b09.spec.ts:69:1 › D1 Customer-Favored round-off completes checkout, receipt shows -₹0.50 + Total ₹27.00 (3.9s)
  ✓  28 [desktop-1280x800] › tests/b11.spec.ts:97:1 › D1 Off/Manual absent in Checkout and Store Settings; legacy off coerces to customer (4.9s)
  ✓  29 [desktop-1280x800] › tests/b09.spec.ts:94:1 › D2 receipt shows Taxable Value + CGST + SGST breakup with GSTIN set (4.4s)
  ✓  30 [desktop-1280x800] › tests/b11.spec.ts:124:1 › D2/D3/D5 single Acc entry to /account, Drive backup without license, Dashboard route (2.7s)
  ✓  32 [desktop-1280x800] › tests/b11.spec.ts:151:1 › D4 new SVG icons render non-empty SVG (29ms)
  ✓  33 [desktop-1280x800] › tests/b11.spec.ts:160:1 › D4 interactive controls are at least 44px tall (3.0s)
  ✓  31 [desktop-1280x800] › tests/b09.spec.ts:108:1 › D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID (4.7s)
  ✓  34 [desktop-1280x800] › tests/b11.spec.ts:179:1 › D6 full-width routes on desktop, constrained on mobile (3.0s)
  ✓  36 [desktop-1280x800] › tests/b11.spec.ts:216:1 › D7 computeGstBreakup literal oracles (5ms)
  ✓  35 [desktop-1280x800] › tests/b09.spec.ts:125:1 › D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq (7.2s)
  ✓  37 [desktop-1280x800] › tests/b11.spec.ts:240:1 › D7/D8 receipt per mode: UPI (breakup+QR, no name), Credit-Khata (name+QR), Cash (neither) (8.3s)
  ✓  38 [desktop-1280x800] › tests/b09.spec.ts:160:1 › D5 settings prefix preview INV/RKST/RKSTO + invalid rejected (4.3s)
  ✓  40 [desktop-1280x800] › tests/b09.spec.ts:188:1 › H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged (2.2s)
  ✓  39 [desktop-1280x800] › tests/b11.spec.ts:266:1 › D8 shop logo: valid renders; broken omits + whitespace GSTIN hides breakup, receipt still prints (6.7s)
  ✓  41 [desktop-1280x800] › tests/b09.spec.ts:229:1 › D2 WhatsApp share text contains Taxable Value + CGST + SGST (5.2s)
  ✓  42 [desktop-1280x800] › tests/b11.spec.ts:283:1 › D9 dashboard: exactly 3 KPI cards, Active chip, zero checkout CTAs (3.6s)
  ✓  43 [desktop-1280x800] › tests/b11.spec.ts:320:1 › D9 API creditDays bounds 0..365 with literal error (5ms)
  ✓  44 [desktop-1280x800] › tests/b11.spec.ts:335:1 › D9 API PO dueDate from creditDays + derived open balance (5ms)
  ✓  45 [desktop-1280x800] › tests/b11.spec.ts:382:1 › D9/D10 API FIFO preview writes 0 rows; confirm writes voucher conserving amounts (9ms)
  ✓  46 [desktop-1280x800] › tests/b11.spec.ts:409:1 › D9 API bill-wise Adjust preserves order; duplicate/sum/over-open/wrong-supplier rejected (9ms)
  ✓  47 [desktop-1280x800] › tests/b11.spec.ts:453:1 › D9 API dashboard aging: 91d included, 90d excluded from >90, NULL excluded from buckets (5ms)
  ✓  48 [desktop-1280x800] › tests/b11.spec.ts:480:1 › D9 API excess linked DN fails closed with zero delta; valid DN writes allocations (8ms)
  ✓  49 [desktop-1280x800] › tests/b11.spec.ts:532:1 › D9 API more than 200 allocations on one PO rejected (4ms)
  ✓  50 [desktop-1280x800] › tests/b11.spec.ts:552:1 › D10 supplier payment voucher UI: Previous/Paid/Remaining + bill nos + PNG share (3.0s)

  50 passed (1.3m)
stderr:
npm notice run npx
npm notice run 'playwright' test tests/b11.spec.ts tests/b09.spec.ts
(node:91567) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:91573) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:92229) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:92335) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
```

### task_verify_TN_integration_seam
```text
cmd: bash -c 'just check && cd apps/pos && npm run build && npx astryx doctor --built dist && grep -q "MAX_MIGRATION_VERSION: i64 = 11" src-tauri/src/lib.rs && grep -q "supplier_payment_allocations_same_supplier" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q "Taxable Value" src/App.tsx && grep -q "build_upi_uri" src-tauri/src/b11_pure.rs && grep -q "sharePngOnWhatsApp" src/App.tsx && grep -q "due_date" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql && grep -q "credit_days" src-tauri/migrations/0011_b11_supplier_credit_allocations.sql'
exit=0
stdout:
vite v8.4.2 building client environment for production...
transforming...
✓ 3088 modules transformed.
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
dist/assets/MenuBottomSheet-Dnv7PgPA.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-ClMF1yc7.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-C4dDWQ-8.js                                     1.25 kB │ gzip:   0.70 kB
dist/assets/MenuBottomSheetActionList-IGF46HLy.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-DdM4sbo4.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-p2fTVbXH.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-BiJG3rBU.js                                   1,414.10 kB │ gzip: 434.49 kB

✓ built in 810ms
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
        assets/index-BiJG3rBU.js, assets/index-CRSyHARN.css.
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
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.29s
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
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.29s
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
cmd: /usr/bin/python3 /home/m/.agents/scripts/lint-spec.py /home/m/hal-khata/.agent/plan/b-11-spec.md
exit=0
stdout:
/home/m/hal-khata/.agent/plan/b-11-spec.md: PASS (SPEC01-SPEC06)
```
