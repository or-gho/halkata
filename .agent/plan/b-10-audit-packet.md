# Audit Packet: b-10
Generated: deterministic build-audit-packet.py

## VCS Status
VCS: jj

### status --short
```text
Working copy changes:
M .agent/plan/b-10-audit-packet.md
A .agent/plan/b-10-audit.md
M .agent/plan/b-10-spec.md
M apps/pos/src/services/posApi.ts
M apps/pos/test-results/.last-run.json
M apps/pos/tests/b03.spec.ts
M apps/pos/tests/b031.spec.ts
M apps/pos/tests/b05.spec.ts
M apps/pos/tests/b07.spec.ts
M apps/pos/tests/b09.spec.ts
M apps/pos/tests/b10.spec.ts
M apps/pos/tests/bridge.spec.ts
M apps/pos/tests/property.spec.ts
Working copy  (@) : punpyulz 6ced9223 (no description set)
Parent commit (@-): rnxsoskx 866b1ccc feat(b-10): key-based licensing gate, neutral anti-steering UI & account/bill layout
```

### diff --stat
```text
.agent/plan/b-10-audit-packet.md     | 9719 +++++++++++++++++++-----------------
.agent/plan/b-10-audit.md            |   21 +
.agent/plan/b-10-spec.md             |    4 +-
apps/pos/src/services/posApi.ts      |   41 +-
apps/pos/test-results/.last-run.json |    6 +-
apps/pos/tests/b03.spec.ts           |   19 +
apps/pos/tests/b031.spec.ts          |    9 +
apps/pos/tests/b05.spec.ts           |    9 +
apps/pos/tests/b07.spec.ts           |    1 +
apps/pos/tests/b09.spec.ts           |    2 +
apps/pos/tests/b10.spec.ts           |  250 +-
apps/pos/tests/bridge.spec.ts        |    8 +
apps/pos/tests/property.spec.ts      |   23 +-
13 files changed, 5687 insertions(+), 4425 deletions(-)
```

### recent log
```text
punpyulz 135854002+or-gho@users.noreply.github.com 2026-12-25 04:43:43 6ced9223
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
````````````text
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
  22   14: M apps/pos/tests/b03.spec.ts
  23   15: M apps/pos/tests/b031.spec.ts
  24     : M apps/pos/tests/b04.spec.ts
  25   16: M apps/pos/tests/b05.spec.ts
  26   17: M apps/pos/tests/b07.spec.ts
  27     : M apps/pos/tests/b08.spec.ts
  28   18: M apps/pos/tests/b09.spec.ts
  29     : A apps/pos/tests/b10.spec.ts
  30     : M apps/pos/tests/pos.spec.ts
  31     : Working copy  (@) : lpskostm 46c21e9f (no description set)
  32     : Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
       19: M apps/pos/tests/b10.spec.ts
       20: M apps/pos/tests/bridge.spec.ts
       21: M apps/pos/tests/property.spec.ts
       22: Working copy  (@) : punpyulz 6d1c3d98 (no description set)
       23: Parent commit (@-): rnxsoskx 866b1ccc feat(b-10): key-based licensing gate, neutral anti-steering UI & account/bill layout
  33   24: ```
  34   25: 
  35   26: ### diff --stat
  36   27: ```text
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
       28: .agent/plan/b-10-audit-packet.md | 9724 +++++++++++++++++++++-------------------
       29: .agent/plan/b-10-audit.md        |   21 +
       30: .agent/plan/b-10-spec.md         |    4 +-
       31: apps/pos/src/services/posApi.ts  |   41 +-
       32: apps/pos/tests/b03.spec.ts       |   19 +
       33: apps/pos/tests/b031.spec.ts      |    9 +
       34: apps/pos/tests/b05.spec.ts       |    9 +
       35: apps/pos/tests/b07.spec.ts       |    1 +
       36: apps/pos/tests/b09.spec.ts       |    1 +
       37: apps/pos/tests/b10.spec.ts       |  250 +-
       38: apps/pos/tests/bridge.spec.ts    |    8 +
       39: apps/pos/tests/property.spec.ts  |   23 +-
       40: 12 files changed, 5690 insertions(+), 4420 deletions(-)
  59   41: ```
  60   42: 
  61   43: ### recent log
  62   44: ```text
       45: punpyulz 135854002+or-gho@users.noreply.github.com 2026-12-25 04:41:35 6d1c3d98
       46: (no description set)
       47: rnxsoskx 135854002+or-gho@users.noreply.github.com 2026-12-24 19:34:57 866b1ccc
       48: feat(b-10): key-based licensing gate, neutral anti-steering UI & account/bill layout
  63   49: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:30:02 46c21e9f
  64   50: (no description set)
  65   51: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
  66   52: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
  67   53: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
  68   54: (no description set)
  69     : knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
  70     : feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
  71     : ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
  72     : plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
  73   55: ```
  74   56: 
  75   57: ### diff
  76   58: ```````````text
  77   59: Modified regular file .agent/plan/INDEX.md:
  78     :    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
  79     :         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
  80     :    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
  81     :    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
  82   59:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |b-10-audit-packet.md:
  83   60:     ...
       61:    7    7: ### status --short
       62:    8    8: ```text
       63:    9    9: Working copy changes:
       64:   10     : M .agent/plan/INDEX.md
       65:   11     : A .agent/plan/b-10-audit-packet.md
       66:   12     : A .agent/plan/b-10-goldfish.md
       67:   13     : A .agent/plan/b-10-scout.md
       68:   14     : A .agent/plan/b-10-spec.md
       69:   15     : A .agent/skill/licensing-verify/SKILL.md
       70:   16     : M apps/pos/src/App.tsx
       71:        10: M .agent/plan/b-10-audit-packet.md
       72:        11: A .agent/plan/b-10-audit.md
       73:        12: M .agent/plan/b-10-spec.md
       74:   17   13: M apps/pos/src/services/posApi.ts
       75:   18     : M apps/pos/src-tauri/Cargo.lock
       76:   19     : M apps/pos/src-tauri/Cargo.toml
       77:   20     : A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
       78:   21     : M apps/pos/src-tauri/src/lib.rs
       79:        14: M apps/pos/test-results/.last-run.json
       80:   22   15: M apps/pos/tests/b03.spec.ts
       81:   23   16: M apps/pos/tests/b031.spec.ts
       82:   24     : M apps/pos/tests/b04.spec.ts
       83:   25   17: M apps/pos/tests/b05.spec.ts
       84:   26   18: M apps/pos/tests/b07.spec.ts
       85:   27     : M apps/pos/tests/b08.spec.ts
       86:   28   19: M apps/pos/tests/b09.spec.ts
       87:   29     : A apps/pos/tests/b10.spec.ts
       88:   30     : M apps/pos/tests/pos.spec.ts
       89:   31     : Working copy  (@) : lpskostm 46c21e9f (no description set)
       90:   32     : Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
       91:        20: M apps/pos/tests/b10.spec.ts
       92:        21: M apps/pos/tests/bridge.spec.ts
       93:        22: M apps/pos/tests/property.spec.ts
       94:        23: Working copy  (@) : punpyulz 3344005b (no description set)
       95:        24: Parent commit (@-): rnxsoskx 866b1ccc feat(b-10): key-based licensing gate, neutral anti-steering UI & account/bill layout
       96:   33   25: ```
       97:   34   26: 
       98:   35   27: ### diff --stat
       99:   36   28: ```text
      100:   37     : .agent/plan/INDEX.md                              |     1 +
      101:   38     : .agent/plan/b-10-audit-packet.md                  | 15684 ++++++++++++++++++++++
      102:   39     : .agent/plan/b-10-goldfish.md                      |    16 +
      103:   40     : .agent/plan/b-10-scout.md                         |    72 +
      104:   41     : .agent/plan/b-10-spec.md                          |   281 +
      105:   42     : .agent/skill/licensing-verify/SKILL.md            |    30 +
      106:   43     : apps/pos/src/App.tsx                              |   581 +-
      107:   44     : apps/pos/src/services/posApi.ts                   |   257 +-
      108:   45     : apps/pos/src-tauri/Cargo.lock                     |    89 +-
      109:   46     : apps/pos/src-tauri/Cargo.toml                     |     2 +
      110:   47     : ...rc-tauri/migrations/0010_b10_license_lease.sql |    17 +
      111:   48     : apps/pos/src-tauri/src/lib.rs                     |  1054 +-
      112:   49     : apps/pos/tests/b03.spec.ts                        |    30 +-
      113:   50     : apps/pos/tests/b031.spec.ts                       |    26 +-
      114:   51     : apps/pos/tests/b04.spec.ts                        |    36 +-
      115:   52     : apps/pos/tests/b05.spec.ts                        |    52 +-
      116:   53     : apps/pos/tests/b07.spec.ts                        |    73 +-
      117:   54     : apps/pos/tests/b08.spec.ts                        |    81 +-
      118:   55     : apps/pos/tests/b09.spec.ts                        |    33 +-
      119:   56     : apps/pos/tests/b10.spec.ts                        |   362 +
      120:   57     : apps/pos/tests/pos.spec.ts                        |    25 +-
      121:   58     : 21 files changed, 18445 insertions(+), 357 deletions(-)
      122:        29: .agent/plan/b-10-audit-packet.md     | 9729 +++++++++++++++++++-----------------
      123:        30: .agent/plan/b-10-audit.md            |   21 +
      124:        31: .agent/plan/b-10-spec.md             |    4 +-
      125:        32: apps/pos/src/services/posApi.ts      |   41 +-
      126:        33: apps/pos/test-results/.last-run.json |    6 +-
      127:        34: apps/pos/tests/b03.spec.ts           |   19 +
      128:        35: apps/pos/tests/b031.spec.ts          |    9 +
      129:        36: apps/pos/tests/b05.spec.ts           |    9 +
      130:        37: apps/pos/tests/b07.spec.ts           |    1 +
      131:        38: apps/pos/tests/b09.spec.ts           |    1 +
      132:        39: apps/pos/tests/b10.spec.ts           |  250 +-
      133:        40: apps/pos/tests/bridge.spec.ts        |    8 +
      134:        41: apps/pos/tests/property.spec.ts      |   23 +-
      135:        42: 13 files changed, 5692 insertions(+), 4429 deletions(-)
      136:   59   43: ```
      137:   60   44: 
      138:   61   45: ### recent log
      139:   62   46: ```text
      140:        47: punpyulz 135854002+or-gho@users.noreply.github.com 2026-12-25 04:38:01 3344005b
      141:        48: (no description set)
      142:        49: rnxsoskx 135854002+or-gho@users.noreply.github.com 2026-12-24 19:34:57 866b1ccc
      143:        50: feat(b-10): key-based licensing gate, neutral anti-steering UI & account/bill layout
      144:   63   51: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:30:02 46c21e9f
      145:   64   52: (no description set)
      146:   65   53: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
      147:   66   54: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
      148:   67   55: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
      149:   68   56: (no description set)
      150:   69     : knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
      151:   70     : feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
      152:   71     : ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
      153:   72     : plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
      154:   73   57: ```
      155:   74   58: 
      156:   75   59: ### diff
      157:   76   60: ``````````text
      158:   77   61: Modified regular file .agent/plan/INDEX.md:
      159:   78     :    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
      160:   79     :         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
      161:   80     :    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
      162:   81     :    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
      163:   82   61:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |b-10-audit-packet.md:
      164:   83   62:     ...
  84  165:   84     : Added regular file .agent/plan/b-10-audit-packet.md:
  85  166:   85     :         1: # Audit Packet: b-10
  86  167:   86     :         2: Generated: deterministic build-audit-packet.py
  87  168:   87     :         3: 
  88  169:   88     :         4: ## VCS Status
  89  170:   89     :         5: VCS: jj
  90  171:   90     :         6: 
  91  172:   91     :         7: ### status --short
  92  173:   92     :         8: ```text
  93  174:   93     :         9: Working copy changes:
  94  175:   94     :        10: M .agent/plan/INDEX.md
  95  176:   95     :        11: A .agent/plan/b-10-audit-packet.md
  96  177:   96     :        12: A .agent/plan/b-10-goldfish.md
  97  178:   97     :        13: A .agent/plan/b-10-scout.md
  98  179:   98     :        14: A .agent/plan/b-10-spec.md
  99  180:   99     :        15: A .agent/skill/licensing-verify/SKILL.md
 100  181:  100     :        16: M apps/pos/src/App.tsx
 101  182:  101     :        17: M apps/pos/src/services/posApi.ts
 102  183:  102     :        18: M apps/pos/src-tauri/Cargo.lock
 103  184:  103     :        19: M apps/pos/src-tauri/Cargo.toml
 104  185:  104     :        20: A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
 105  186:  105     :        21: M apps/pos/src-tauri/src/lib.rs
 106  187:  106     :        22: M apps/pos/tests/b03.spec.ts
 107  188:  107     :        23: M apps/pos/tests/b031.spec.ts
 108  189:  108     :        24: M apps/pos/tests/b04.spec.ts
 109  190:  109     :        25: M apps/pos/tests/b05.spec.ts
 110  191:  110     :        26: M apps/pos/tests/b07.spec.ts
 111  192:  111     :        27: M apps/pos/tests/b08.spec.ts
 112  193:  112     :        28: M apps/pos/tests/b09.spec.ts
 113  194:  113     :        29: A apps/pos/tests/b10.spec.ts
 114  195:  114     :        30: M apps/pos/tests/pos.spec.ts
 115  196:  115     :        31: Working copy  (@) : lpskostm 61ae513c (no description set)
 116  197:  116     :        32: Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 117  198:  117     :        33: ```
 118  199:  118     :        34: 
 119  200:  119     :        35: ### diff --stat
 120  201:  120     :        36: ```text
 121  202:  121     :        37: .agent/plan/INDEX.md                              |     1 +
 122  203:  122     :        38: .agent/plan/b-10-audit-packet.md                  | 15684 ++++++++++++++++++++++
 123  204:  123     :        39: .agent/plan/b-10-goldfish.md                      |    16 +
 124  205:  124     :        40: .agent/plan/b-10-scout.md                         |    72 +
 125  206:  125     :        41: .agent/plan/b-10-spec.md                          |   281 +
 126  207:  126     :        42: .agent/skill/licensing-verify/SKILL.md            |    30 +
 127  208:  127     :        43: apps/pos/src/App.tsx                              |   581 +-
 128  209:  128     :        44: apps/pos/src/services/posApi.ts                   |   257 +-
 129  210:  129     :        45: apps/pos/src-tauri/Cargo.lock                     |    89 +-
 130  211:  130     :        46: apps/pos/src-tauri/Cargo.toml                     |     2 +
 131  212:  131     :        47: ...rc-tauri/migrations/0010_b10_license_lease.sql |    17 +
 132  213:  132     :        48: apps/pos/src-tauri/src/lib.rs                     |  1054 +-
 133  214:  133     :        49: apps/pos/tests/b03.spec.ts                        |    30 +-
 134  215:  134     :        50: apps/pos/tests/b031.spec.ts                       |    26 +-
 135  216:  135     :        51: apps/pos/tests/b04.spec.ts                        |    36 +-
 136  217:  136     :        52: apps/pos/tests/b05.spec.ts                        |    52 +-
 137  218:  137     :        53: apps/pos/tests/b07.spec.ts                        |    73 +-
 138  219:  138     :        54: apps/pos/tests/b08.spec.ts                        |    81 +-
 139  220:  139     :        55: apps/pos/tests/b09.spec.ts                        |    33 +-
 140  221:  140     :        56: apps/pos/tests/b10.spec.ts                        |   362 +
 141  222:  141     :        57: apps/pos/tests/pos.spec.ts                        |    25 +-
 142  223:  142     :        58: 21 files changed, 18445 insertions(+), 357 deletions(-)
 143  224:  143     :        59: ```
 144  225:  144     :        60: 
 145  226:  145     :        61: ### recent log
 146  227:  146     :        62: ```text
 147  228:  147     :        63: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:27:37 61ae513c
 148  229:  148     :        64: (no description set)
 149  230:  149     :        65: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
 150  231:  150     :        66: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 151  232:  151     :        67: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
 152  233:  152     :        68: (no description set)
 153  234:  153     :        69: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
 154  235:  154     :        70: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
 155  236:  155     :        71: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
 156  237:  156     :        72: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
 157  238:  157     :        73: ```
 158  239:  158     :        74: 
 159  240:  159     :        75: ### diff
 160  241:  160     :        76: ```````text
 161  242:  161     :        77: Modified regular file .agent/plan/INDEX.md:
 162  243:  162     :        78:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
 163  244:  163     :        79:         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
 164  245:  164     :        80:    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
 165  246:  165     :        81:    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
 166  247:  166     :        82:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
 167  248:  167     :        83:     ...
 168  249:  168     :        84: Added regular file .agent/plan/b-10-audit-packet.md:
 169  250:  169     :        85:         1: # Audit Packet: b-10
 170  251:  170     :        86:         2: Generated: deterministic build-audit-packet.py
 171  252:  171     :        87:         3: 
 172  253:  172     :        88:         4: ## VCS Status
 173  254:  173     :        89:         5: VCS: jj
 174  255:  174     :        90:         6: 
 175  256:  175     :        91:         7: ### status --short
 176  257:  176     :        92:         8: ```text
 177  258:  177     :        93:         9: Working copy changes:
 178  259:  178     :        94:        10: M .agent/plan/INDEX.md
 179  260:  179     :        95:        11: A .agent/plan/b-10-audit-packet.md
 180  261:  180     :        96:        12: A .agent/plan/b-10-goldfish.md
 181  262:  181     :        97:        13: A .agent/plan/b-10-scout.md
 182  263:  182     :        98:        14: A .agent/plan/b-10-spec.md
 183  264:  183     :        99:        15: A .agent/skill/licensing-verify/SKILL.md
 184  265:  184     :       100:        16: M apps/pos/src/App.tsx
 185  266:  185     :       101:        17: M apps/pos/src/services/posApi.ts
 186  267:  186     :       102:        18: M apps/pos/src-tauri/Cargo.lock
 187  268:  187     :       103:        19: M apps/pos/src-tauri/Cargo.toml
 188  269:  188     :       104:        20: A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
 189  270:  189     :       105:        21: M apps/pos/src-tauri/src/lib.rs
 190  271:  190     :       106:        22: M apps/pos/tests/b03.spec.ts
 191  272:  191     :       107:        23: M apps/pos/tests/b031.spec.ts
 192  273:  192     :       108:        24: M apps/pos/tests/b04.spec.ts
 193  274:  193     :       109:        25: M apps/pos/tests/b05.spec.ts
 194  275:  194     :       110:        26: M apps/pos/tests/b07.spec.ts
 195  276:  195     :       111:        27: M apps/pos/tests/b08.spec.ts
 196  277:  196     :       112:        28: M apps/pos/tests/b09.spec.ts
 197  278:  197     :       113:        29: A apps/pos/tests/b10.spec.ts
 198  279:  198     :       114:        30: M apps/pos/tests/pos.spec.ts
 199  280:  199     :       115:        31: Working copy  (@) : lpskostm cd62cb30 (no description set)
 200  281:  200     :       116:        32: Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 201  282:  201     :       117:        33: ```
 202  283:  202     :       118:        34: 
 203  284:  203     :       119:        35: ### diff --stat
 204  285:  204     :       120:        36: ```text
 205  286:  205     :       121:        37: .agent/plan/INDEX.md                              |     1 +
 206  287:  206     :       122:        38: .agent/plan/b-10-audit-packet.md                  | 15684 ++++++++++++++++++++++
 207  288:  207     :       123:        39: .agent/plan/b-10-goldfish.md                      |    16 +
 208  289:  208     :       124:        40: .agent/plan/b-10-scout.md                         |    72 +
 209  290:  209     :       125:        41: .agent/plan/b-10-spec.md                          |   281 +
 210  291:  210     :       126:        42: .agent/skill/licensing-verify/SKILL.md            |    30 +
 211  292:  211     :       127:        43: apps/pos/src/App.tsx                              |   581 +-
 212  293:  212     :       128:        44: apps/pos/src/services/posApi.ts                   |   257 +-
 213  294:  213     :       129:        45: apps/pos/src-tauri/Cargo.lock                     |    89 +-
 214  295:  214     :       130:        46: apps/pos/src-tauri/Cargo.toml                     |     2 +
 215  296:  215     :       131:        47: ...rc-tauri/migrations/0010_b10_license_lease.sql |    17 +
 216  297:  216     :       132:        48: apps/pos/src-tauri/src/lib.rs                     |  1054 +-
 217  298:  217     :       133:        49: apps/pos/tests/b03.spec.ts                        |    30 +-
 218  299:  218     :       134:        50: apps/pos/tests/b031.spec.ts                       |    26 +-
 219  300:  219     :       135:        51: apps/pos/tests/b04.spec.ts                        |    36 +-
 220  301:  220     :       136:        52: apps/pos/tests/b05.spec.ts                        |    52 +-
 221  302:  221     :       137:        53: apps/pos/tests/b07.spec.ts                        |    73 +-
 222  303:  222     :       138:        54: apps/pos/tests/b08.spec.ts                        |    81 +-
 223  304:  223     :       139:        55: apps/pos/tests/b09.spec.ts                        |    33 +-
 224  305:  224     :       140:        56: apps/pos/tests/b10.spec.ts                        |   362 +
 225  306:  225     :       141:        57: apps/pos/tests/pos.spec.ts                        |    25 +-
 226  307:  226     :       142:        58: 21 files changed, 18445 insertions(+), 357 deletions(-)
 227  308:  227     :       143:        59: ```
 228  309:  228     :       144:        60: 
 229  310:  229     :       145:        61: ### recent log
 230  311:  230     :       146:        62: ```text
 231  312:  231     :       147:        63: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:25:33 cd62cb30
 232  313:  232     :       148:        64: (no description set)
 233  314:  233     :       149:        65: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
 234  315:  234     :       150:        66: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 235  316:  235     :       151:        67: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
 236  317:  236     :       152:        68: (no description set)
 237  318:  237     :       153:        69: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
 238  319:  238     :       154:        70: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
 239  320:  239     :       155:        71: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
 240  321:  240     :       156:        72: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
 241  322:  241     :       157:        73: ```
 242  323:  242     :       158:        74: 
 243  324:  243     :       159:        75: ### diff
 244  325:  244     :       160:        76: ``````text
 245  326:  245     :       161:        77: Modified regular file .agent/plan/INDEX.md:
 246  327:  246     :       162:        78:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
 247  328:  247     :       163:        79:         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
 248  329:  248     :       164:        80:    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
 249  330:  249     :       165:        81:    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
 250  331:  250     :       166:        82:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
 251  332:  251     :       167:        83:     ...
 252  333:  252     :       168:        84: Added regular file .agent/plan/b-10-audit-packet.md:
 253  334:  253     :       169:        85:         1: # Audit Packet: b-10
 254  335:  254     :       170:        86:         2: Generated: deterministic build-audit-packet.py
 255  336:  255     :       171:        87:         3: 
 256  337:  256     :       172:        88:         4: ## VCS Status
 257  338:  257     :       173:        89:         5: VCS: jj
 258  339:  258     :       174:        90:         6: 
 259  340:  259     :       175:        91:         7: ### status --short
 260  341:  260     :       176:        92:         8: ```text
 261  342:  261     :       177:        93:         9: Working copy changes:
 262  343:  262     :       178:        94:        10: M .agent/plan/INDEX.md
 263  344:  263     :       179:        95:        11: A .agent/plan/b-10-audit-packet.md
 264  345:  264     :       180:        96:        12: A .agent/plan/b-10-goldfish.md
 265  346:  265     :       181:        97:        13: A .agent/plan/b-10-scout.md
 266  347:  266     :       182:        98:        14: A .agent/plan/b-10-spec.md
 267  348:  267     :       183:        99:        15: A .agent/skill/licensing-verify/SKILL.md
 268  349:  268     :       184:       100:        16: M apps/pos/src/App.tsx
 269  350:  269     :       185:       101:        17: M apps/pos/src/services/posApi.ts
 270  351:  270     :       186:       102:        18: M apps/pos/src-tauri/Cargo.lock
 271  352:  271     :       187:       103:        19: M apps/pos/src-tauri/Cargo.toml
 272  353:  272     :       188:       104:        20: A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
 273  354:  273     :       189:       105:        21: M apps/pos/src-tauri/src/lib.rs
 274  355:  274     :       190:       106:        22: M apps/pos/tests/b03.spec.ts
 275  356:  275     :       191:       107:        23: M apps/pos/tests/b031.spec.ts
 276  357:  276     :       192:       108:        24: M apps/pos/tests/b04.spec.ts
 277  358:  277     :       193:       109:        25: M apps/pos/tests/b05.spec.ts
 278  359:  278     :       194:       110:        26: M apps/pos/tests/b07.spec.ts
 279  360:  279     :       195:       111:        27: M apps/pos/tests/b08.spec.ts
 280  361:  280     :       196:       112:        28: M apps/pos/tests/b09.spec.ts
 281  362:  281     :       197:       113:        29: A apps/pos/tests/b10.spec.ts
 282  363:  282     :       198:       114:        30: M apps/pos/tests/pos.spec.ts
 283  364:  283     :       199:       115:        31: Working copy  (@) : lpskostm 2790c98f (no description set)
 284  365:  284     :       200:       116:        32: Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 285  366:  285     :       201:       117:        33: ```
 286  367:  286     :       202:       118:        34: 
 287  368:  287     :       203:       119:        35: ### diff --stat
 288  369:  288     :       204:       120:        36: ```text
 289  370:  289     :       205:       121:        37: .agent/plan/INDEX.md                              |     1 +
 290  371:  290     :       206:       122:        38: .agent/plan/b-10-audit-packet.md                  | 15744 ++++++++++++++++++++++
 291  372:  291     :       207:       123:        39: .agent/plan/b-10-goldfish.md                      |    16 +
 292  373:  292     :       208:       124:        40: .agent/plan/b-10-scout.md                         |    72 +
 293  374:  293     :       209:       125:        41: .agent/plan/b-10-spec.md                          |   281 +
 294  375:  294     :       210:       126:        42: .agent/skill/licensing-verify/SKILL.md            |    30 +
 295  376:  295     :       211:       127:        43: apps/pos/src/App.tsx                              |   581 +-
 296  377:  296     :       212:       128:        44: apps/pos/src/services/posApi.ts                   |   257 +-
 297  378:  297     :       213:       129:        45: apps/pos/src-tauri/Cargo.lock                     |    89 +-
 298  379:  298     :       214:       130:        46: apps/pos/src-tauri/Cargo.toml                     |     2 +
 299  380:  299     :       215:       131:        47: ...rc-tauri/migrations/0010_b10_license_lease.sql |    17 +
 300  381:  300     :       216:       132:        48: apps/pos/src-tauri/src/lib.rs                     |  1054 +-
 301  382:  301     :       217:       133:        49: apps/pos/tests/b03.spec.ts                        |    30 +-
 302  383:  302     :       218:       134:        50: apps/pos/tests/b031.spec.ts                       |    26 +-
 303  384:  303     :       219:       135:        51: apps/pos/tests/b04.spec.ts                        |    36 +-
 304  385:  304     :       220:       136:        52: apps/pos/tests/b05.spec.ts                        |    52 +-
 305  386:  305     :       221:       137:        53: apps/pos/tests/b07.spec.ts                        |    73 +-
 306  387:  306     :       222:       138:        54: apps/pos/tests/b08.spec.ts                        |    81 +-
 307  388:  307     :       223:       139:        55: apps/pos/tests/b09.spec.ts                        |    33 +-
 308  389:  308     :       224:       140:        56: apps/pos/tests/b10.spec.ts                        |   362 +
 309  390:  309     :       225:       141:        57: apps/pos/tests/pos.spec.ts                        |    25 +-
 310  391:  310     :       226:       142:        58: 21 files changed, 18505 insertions(+), 357 deletions(-)
 311  392:  311     :       227:       143:        59: ```
 312  393:  312     :       228:       144:        60: 
 313  394:  313     :       229:       145:        61: ### recent log
 314  395:  314     :       230:       146:        62: ```text
 315  396:  315     :       231:       147:        63: lpskostm 135854002+or-gho@users.noreply.github.com 2026-12-24 19:23:22 2790c98f
 316  397:  316     :       232:       148:        64: (no description set)
 317  398:  317     :       233:       149:        65: lpnyxqkt 135854002+or-gho@users.noreply.github.com 2026-12-24 13:13:23 71b13039
 318  399:  318     :       234:       150:        66: feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 319  400:  319     :       235:       151:        67: nmntukvl 135854002+or-gho@users.noreply.github.com 2026-12-24 11:59:10 e533b623
 320  401:  320     :       236:       152:        68: (no description set)
 321  402:  321     :       237:       153:        69: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:56:33 b0a2648e
 322  403:  322     :       238:       154:        70: feat(b-07b): customer creation, invoice prefix & store settings persistence (Audit R2 PASS)
 323  404:  323     :       239:       155:        71: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
 324  405:  324     :       240:       156:        72: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
 325  406:  325     :       241:       157:        73: ```
 326  407:  326     :       242:       158:        74: 
 327  408:  327     :       243:       159:        75: ### diff
 328  409:  328     :       244:       160:        76: `````text
 329  410:  329     :       245:       161:        77: Modified regular file .agent/plan/INDEX.md:
 330  411:  330     :       246:       162:        78:    1    1: | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
 331  412:  331     :       247:       163:        79:         2: | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
 332  413:  332     :       248:       164:        80:    2    3: | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
 333  414:  333     :       249:       165:        81:    3    4: | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
 334  415:  334     :       250:       166:        82:    4    5: | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
 335  416:  335     :       251:       167:        83:     ...
 336  417:  336     :       252:       168:        84: Added regular file .agent/plan/b-10-audit-packet.md:
 337  418:  337     :       253:       169:        85:         1: # Audit Packet: b-10
 338  419:  338     :       254:       170:        86:         2: Generated: deterministic build-audit-packet.py
 339  420:  339     :       255:       171:        87:         3: 
 340  421:  340     :       256:       172:        88:         4: ## VCS Status
 341  422:  341     :       257:       173:        89:         5: VCS: jj
 342  423:  342     :       258:       174:        90:         6: 
 343  424:  343     :       259:       175:        91:         7: ### status --short
 344  425:  344     :       260:       176:        92:         8: ```text
 345  426:  345     :       261:       177:        93:         9: Working copy changes:
 346  427:  346     :       262:       178:        94:        10: M .agent/plan/INDEX.md
 347  428:  347     :       263:       179:        95:        11: A .agent/plan/b-10-goldfish.md
 348  429:  348     :       264:       180:        96:        12: A .agent/plan/b-10-scout.md
 349  430:  349     :       265:       181:        97:        13: A .agent/plan/b-10-spec.md
 350  431:  350     :       266:       182:        98:        14: A .agent/skill/licensing-verify/SKILL.md
 351  432:  351     :       267:       183:        99:        15: M apps/pos/src/App.tsx
 352  433:  352     :       268:       184:       100:        16: M apps/pos/src/services/posApi.ts
 353  434:  353     :       269:       185:       101:        17: M apps/pos/src-tauri/Cargo.lock
 354  435:  354     :       270:       186:       102:        18: M apps/pos/src-tauri/Cargo.toml
 355  436:  355     :       271:       187:       103:        19: A apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
 356  437:  356     :       272:       188:       104:        20: M apps/pos/src-tauri/src/lib.rs
 357  438:  357     :       273:       189:       105:        21: M apps/pos/tests/b03.spec.ts
 358  439:  358     :       274:       190:       106:        22: M apps/pos/tests/b031.spec.ts
 359  440:  359     :       275:       191:       107:        23: M apps/pos/tests/b04.spec.ts
 360  441:  360     :       276:       192:       108:        24: M apps/pos/tests/b05.spec.ts
 361  442:  361     :       277:       193:       109:        25: M apps/pos/tests/b07.spec.ts
 362  443:  362     :       278:       194:       110:        26: M apps/pos/tests/b08.spec.ts
 363  444:  363     :       279:       195:       111:        27: M apps/pos/tests/b09.spec.ts
 364  445:  364     :       280:       196:       112:        28: A apps/pos/tests/b10.spec.ts
 365  446:  365     :       281:       197:       113:        29: M apps/pos/tests/pos.spec.ts
 366  447:  366     :       282:       198:       114:        30: Working copy  (@) : lpskostm bc5a2f52 (no description set)
 367  448:  367     :       283:       199:       115:        31: Parent commit (@-): lpnyxqkt 71b13039 feat(b-08+b-09): UI/layout fixes + billing math, khata invoice numbers & FY-scoped numbering
 368  449:  368     :       284:       200:       116:        32: ```
 369  450:  369     :       285:       201:       117:        33: 
 370  451:  370     :       286:       202:       118:        34: ### diff --stat
 371  452:  371     :       287:       203:       119:        35: ```text
 372  453:  372     :       288:       204:       120:        36: .agent/plan/INDEX.md                               |    1 +
 373  454:  373     :       289:       205:       121:        37: .agent/plan/b-10-goldfish.md                       |   16 +
 374  455:  374     :       290:       206:       122:        38: .agent/plan/b-10-scout.md                          |   72 +
 375  456:  375     :       291:       207:       123:        39: .agent/plan/b-10-spec.md                           |  281 +++++
... [truncated 9686 lines]
````````````

## .agent/plan/INDEX.md
```
   1 | | b-09 | Billing Math, Khata Display & Invoice Numbering: #3 round-off paise input, #4 GST Option A Incl. CGST/SGST receipt labels, #6 khata readable invoice number (invoice_id+backfill+join), #7 FY-scoped `{PREFIX}/{YY}-{YY}/{SEQ}` AA01-ZZ99 numbering + prefix rule/preview | DONE | .agent/plan/b-09-spec.md | .agent/plan/b-09-goldfish.md | Goldfish R1 PASS (direct agy); human approve; @mimansa §5 factored; lint-spec PASS; audit R1 NEEDS FIXES (B1 packet timeout, B2 pos.spec paise, H2 stock-order, H3 share test) fixed; direct-agy audit R2 PASS (blocking 0, hygiene H1-H4); full just verify exit 0 (Playwright full 5-suite 125 passed/1 skipped + cargo 71 passed); DONE set by orchestrator |
   2 | | b-10 | Companion Account & Play Store Licensing UI: Google Account = backup only (decoupled from licensing), Ed25519 key-only billing gate on /bill, 14-day offline lease + clock-rollback guard, 402/403 typed errors + neutral anti-steering UI, Free/Gated matrix, UI layout changes | IN_PROGRESS | .agent/plan/b-10-spec.md | .agent/plan/b-10-goldfish.md | Goldfish R6 PASS (direct agy); human approve; T2 Rust (81 cargo tests) + T3 TS + T4 App + T5 tests (163 + 65 passed) + TN all PASS; audit packet/audit pending |
   3 | | b-08 | Pure UI & Layout Fixes: AccountDrawer accordions/header Drive badge, Checkout Customer Picker order, 58mm Receipt On-Khata badge/Credit-Khata/customer name, Theme (Stone/Y2K) ⊥ Color Mode (Light/Dark) decoupling, empty-Cart bottom padding, Inventory table width/nowrap (zero Rust/schema/PosApi) | DONE | .agent/plan/b-08-spec.md | .agent/plan/b-08-goldfish.md | Goldfish R2 PASS; @mimansa §5 factored; lint-spec PASS; TN PASS; audit R1 PASS (direct agy); full just verify exit 0 (180 Playwright incl b08/b07 + b03/b04/b05 collapse adaptations, 0 cargo fails); Done set by orchestrator |
   4 | | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | DONE | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R4 PASS; just verify exit 0 (180 Playwright, 62 cargo); Audit R2 PASS (agy, blocking: 0); hygiene H1-H4 logged in b-07b-audit.md |
   5 | | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
   6 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
   7 | |----------|-------|--------|-----------|---------------|---------------|
   8 | | b-01 | Phase 1: Core POS & Inventory UI (MockPosApi + Astryx) | DONE | .agent/plan/b-01-spec.md | .agent/plan/b-01-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (56 Playwright tests) |
   9 | | b-02 | Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi | DONE | .agent/plan/b-02-spec.md | .agent/plan/b-02-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (cargo test 24 passed, Playwright 58 passed) |
  10 | | b-03 | Phase 3: Y2K UI Refinement, Smart SKU/Batches, Dynamic UPI QR & WhatsApp PNG Receipts | DONE | .agent/plan/b-03-spec.md | .agent/plan/b-03-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (82 Playwright + 28 cargo tests) |
  11 | | b-03.1 | Phase 3.1: Real-Device Bugfixes & Mobile Billing UX | DONE | .agent/plan/b-03.1-spec.md | .agent/plan/b-03.1-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (106 Playwright + 30 cargo tests) |
  12 | | b-04 | Phase 4: Unified Counter Hardware (Camera + USB/HID Scanner + ESC/POS Printing) | DONE | .agent/plan/b-04-spec.md | .agent/plan/b-04-goldfish.md | Goldfish PASS → Worker verify PASS (121 Playwright + 39 cargo) → Reviewer PASS, ZERO DRIFT; just verify clean |
  13 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | just verify EXIT 0 — Playwright **123 passed**, cargo **44 passed**; `cargo check --target aarch64-linux-android` **exit:0**; desktop `cargo check` **0 warnings**; `npm run build && npx astryx doctor --built dist` — **pass 25 / warn 0 / fail 0**; `identifier == "com.halkhata.pos"` ✓ |
```

## .agent/plan/b-10-scout.md
```
   1 | # B-10 Scout Digest — Simplified Auth & Billing Gate (Stage-0, explore, read-only)
   2 | Repo: /home/m/hal-khata | Prior b-08+b-09 DONE @ commit `71b13039` (2026-12-24)
   3 | 
   4 | ## 1. CURRENT AUTH STUBS — none exist for licensing
   5 | - No license key storage, no Ed25519/crypto crates, no /bill gating, no 402/403 errors anywhere.
   6 | - Google Sign-In exists ONLY for Drive Sync (drive.appdata). No server-side OAuth, no google_sub↔license binding.
   7 | - posApi.ts: StoreSettings has googleEmail/googleRefreshToken/googleClientId (lines 72–74, 132–134). Google Drive IPC: google_drive_connect/complete_code/disconnect/backup_now/list_backups/restore_cmd (lib.rs 5920–5940). PosApi methods googleDriveConnect…Restore (posApi.ts 358–363). MockPosApi googleDriveConnect sets googleEmail='mock.user@gmail.com' (posApi.ts 1633–1638).
   8 | - Cargo.toml deps: sha2 "0.10" only (line 36). NO ed25519/ring/nacl/cryptoxide. Cargo.toml lines 20–41.
   9 | - PosApi interface lines 331–383. PosApiErrorCode union lines 10–16 (no license/entitlement codes). StoreSettings interface lines 60–77 (no license fields).
  10 | 
  11 | ## 2. ACCOUNT DRAWER / ACCOUNT PAGE
  12 | - AccountDrawer: App.tsx 1862–2028. 5 collapsibles via CollapsibleGroup type="single" (line 1911): Google Drive Sync (1913), Offline Backup (1960), Insights (1984), Store Settings (1992), CA Reports (2008). All default-collapsed (openSection null, line 1878).
  13 | - Header badge: "Drive connected" success / "Not connected" warning (lines 1900–1904). Client ID input only when not connected (1923–1925).
  14 | - Store Settings opened via "Open Store Settings" button (line 2003) → StoreSettingsSheet BottomSheet (lines 605–754). Invoice Prefix input line 666, preview line 667.
  15 | - Google Drive Sync + Offline Backup live in AccountDrawer collapsibles. Insights section at 1984 (overlap bug flagged in b-10 scope).
  16 | - Top bar currently has BOTH theme toggle (Stone/Y2K, lines 365–372) AND color-mode toggle (Light/Dark, lines 373–380). b-10 wants single Light↔Dark toggle, Stone/Y2K moved to Account→Settings.
  17 | 
  18 | ## 3. /BILL AND /INVENTORY LAYOUT
  19 | - ROUTES: /bill /history /inventory /customers (lines 106–111). Bottom bar 4 tabs Bill/Stock/Khata/Acc (lines 408–442). Default route /bill (line 130).
  20 | - BillScreen: lines 756–1050. CheckoutSheet: 1053–1244. Cart section: 936–975. Held Bills: 976–1004 with hardcoded "/3" at line 978 ("Held Bills (${heldBills.length}/3)").
  21 | - Product search + barcode composer: lines 904–933 (search input 925–926, scan button 931–932).
  22 | - InventoryScreen: lines 1252–1520+. Desktop table at 1375–1405 with `maxWidth: "calc(var(--spacing-12) * 24)"`, `whiteSpace: "nowrap"` (already has nowrap headers/price cells, size="lg" buttons). contentWidth="26.25rem" Astryx clamp at line 396 (Layout prop).
  23 | - Customer combobox in checkout: lines 1205–1212. "Add new customer" button at line 1204 is AFTER the Selector (b-10 wants it before, inline +Add).
  24 | - max_held_bills constant: MAX_HELD_BILLS=3 in posApi.ts line 234 AND lib.rs line 15. Hardcoded "/3" in App.tsx line 978. No Store Settings field for it yet.
  25 | 
  26 | ## 4. RECEIPT LABELS STATE — b-08/b-09 work confirmed landed
  27 | - Receipt: lines 513–585+. Badge "On Khata" warning / "Paid" success (568–569). Customer name line `customerName ? customerName : "Walk-in"` (572). Payment line `Payment ${paymentLabel(...)}` with credit_khata→"Credit-Khata" (511, 584). CGST/SGST "Incl. CGST"/"Incl. SGST" (579–580, b-09).
  28 | - WhatsApp receipt text buildReceiptText lines 219–233, CGST/SGST at 226–227 (b-09).
  29 | - b08.spec.ts witnesses: D3/D4 khata receipt (98–111), cash Walk-in counter-witness (113–123).
  30 | 
  31 | ## 5. STORE SETTINGS SCHEMA
  32 | - StoreSettings: posApi.ts 60–77. Fields: id, shopName, upiId, phone, address, gstin, updatedAt, invoicePrefix, hardware, roundOffMode, round_off_mode, googleEmail, googleRefreshToken, googleClientId, lastDriveBackupAt, lastDriveBackupSizeBytes. NO license/lease/max_held_bills fields.
  33 | - MAX_HELD_BILLS=3 at posApi.ts 234, lib.rs line 15.
  34 | - b-09 fields: roundOffMode, invoice_prefix + normalizeStoredInvoicePrefix (posApi.ts 295–300, 428).
  35 | - Merge path: updateStoreSettings (posApi.ts 710) → store_settings_update_cmd (lib.rs 5842) → store_settings_update_core (lib.rs 2913) → validate+normalize prefix → DB update. fetch: store_settings_get (5835) → store_settings_get_core (2889).
  36 | 
  37 | ## 6. RUST IPC SEAM
  38 | - generate_handler! at lib.rs 5981–6033 (~47 commands). Pattern: #[tauri::command] async fn name → _core fn (e.g., store_settings_get 5835 → store_settings_get_core 2889; checkout 5798 → checkout_core 2248).
  39 | - PosApi.invoke commands map 1:1 to Rust fn names (snake_case). TauriPosApi class at posApi.ts 683–773.
  40 | - Existing store_settings fetch/update IPC: getStoreSettings (706) → 'store_settings_get'; updateStoreSettings (710) → 'store_settings_update' with fromNewStoreSettings (446–467).
  41 | 
  42 | ## 7. EXISTING TESTS
  43 | - Test files: b03.spec.ts, b031.spec.ts, b04.spec.ts, b05.spec.ts, b07.spec.ts, b08.spec.ts, b09.spec.ts, bridge.spec.ts, pos.spec.ts, property.spec.ts, smoke.spec.ts.
  44 | - b08.spec.ts: UI e2e for drawer/checkout/receipt/theme/cart/inventory (Playwright). b09.spec.ts: mock checkout/invoice/khata/settings.
  45 | - fast-check ^4.11.0 in package.json (line 9). property.spec.ts uses fast-check extensively (lines 2, 38, 130, 169, 204, 363, 411, 442, 462). b03.spec.ts also uses fast-check (line 2).
  46 | - NO existing auth/license/Ed25519 tests. No license-related property tests.
  47 | 
  48 | ## 8. EDGE FILES
  49 | - NO existing Tauri commands for crypto/signature verification. NO license/lease/CLOCK_ROLLBACK/monotonic code anywhere in src-tauri.
  50 | - Cargo.toml lines 20–41: serde_json, serde, log, tauri, tauri-plugin-log/sharekit/opener/fs, sqlx, sqlx-sqlite (bundled), uuid, tokio, flate2, sha2, reqwest, rust_decimal, serialport, jni/ndk-context (android), tauri-plugin-barcode-scanner (mobile). No crypto crates.
  51 | - tauri.conf.json: standard plugins only (sharekit, opener, fs, barcode-scanner). No capabilities section, no custom URI schemes, no allowlist for external HTTP.
  52 | - No /bill route gating middleware. Route change is purely frontend state (routeFromPath line 128).
  53 | 
  54 | ## Shared-file risks for mimansa disjoint allowed_paths
  55 | - lib.rs: command registrations (5981), store_settings core (2889/2913), constants (MAX_HELD_BILLS line 15). Touched by b-10 Rust IPC (license verify command, lease storage).
  56 | - posApi.ts: PosApi interface (331–383), StoreSettings (60–77), error codes (10–16), constants (234–248), MockPosApi state (828–843). Touched by b-10 TS API (license key methods, 402/403 codes, StoreSettings license fields).
  57 | - App.tsx: single ~2028-line file — BillScreen, CheckoutSheet, Receipt, AccountDrawer, InventoryScreen, ThemeContext, routes. All b-10 UI slices touch it. Sequential-only.
  58 | - Cargo.toml: would need ed25519/ring added (shared, high-risk).
  59 | - tauri.conf.json: may need capabilities for Cloudflare refresh server HTTP.
  60 | 
  61 | ## Verify-skill candidates
  62 | - Existing: pos-ui-astryx (UI/layout), customer-settings-verify (Store Settings), khata-supplier-verify.
  63 | - New needed: license-verify (Ed25519 signature verification, clock-rollback guard, 402/403 typed errors, neutral anti-steering copy) — none exists yet.
  64 | 
  65 | ## Open questions that block the spec
  66 | 1. Where is license key stored: localStorage (TS) or Rust DB (SQLite)? Both?
  67 | 2. Compiled-in Ed25519 public key: embedded constant in Rust lib.rs or passed via Tauri config?
  68 | 3. 14-day offline lease: stored where? How does clock-rollback guard compare lease expiry vs system time?
  69 | 4. Cloudflare refresh server: direct HTTP from TS (reqwest already in Cargo.toml) or new Tauri command? Never sync per-bill — when is it called?
  70 | 5. /bill gate location: App.tsx route guard or BillScreen render-time check?
  71 | 6. "Monotonic" clock guard: store last-seen lease timestamp and reject if clock moves backward?
  72 | 7. max_held_bills: new Store Settings field + DB column, or frontend-only localStorage?
```

## .agent/plan/b-10-spec.md
````
   1 | ---
   2 | batch_id: "b-10"
   3 | status: "IN_PROGRESS"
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

## .agent/plan/b-10-goldfish.md
```
   1 | # Goldfish Audit: b-10
   2 | Verdict: PASS
   3 | Static Linter: NOT CONFIGURED
   4 | Round: 6
   5 | 
   6 | ## Blocking Defects (Must Fix Before Worker)
   7 | - None
   8 | 
   9 | ## Non-Blocking Notes
  10 | - N1 [licensing-verify/SKILL.md]: Run Command uses `cd ../..` after `cd apps/pos/src-tauri`; change to `cd ..` so `playwright test tests/b10.spec.ts` runs in `apps/pos/` before Step 6 dispatch.
  11 | - N2 [§3.2]: Ensure `TauriPosApi` maps Rust `LicenseCheckOutput.error_code` to TS `LicenseCheckResult.errorCode` (or add `#[serde(rename_all = "camelCase")]` on `LicenseCheckOutput`).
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

## .agent/plan/b-10-audit.md
```
   1 | # Audit Receipt: b-10
   2 | Verdict: NEEDS FIXES
   3 | Round: 2
   4 | 
   5 | ## Blocking Findings (Must Fix)
   6 | - B5 [Check #2]: `b-10-spec.md:115` D9 still cites Enforced By "Playwright receipt test; b-09 receipt test still passes", but the rebuilt packet's Verification Commands contain no raw `exit=0` run of `apps/pos/tests/b09.spec.ts:87-94` (T5 runs only `tests/b10.spec.ts`; b10's D9 receipt test at `b10.spec.ts:346-362` does pass exit=0). The b-09 regression claim remains unproven in the packet. -> Fix: package a raw legacy b09 receipt run (or add b09 to the packet verify commands) OR update the D9 Enforced By citation to the raw b10 D9 receipt evidence.
   7 | - B6 [Check #1/#2/#4]: `apps/pos/src/services/posApi.ts:2036-2038` (and `:2070`) store `lease.last_seen` via `new Date(nowMs).toISOString()` (`.sssZ`), while `parseIsoUtcMs` at `:1152-1153` requires exact seconds `Z`; the guard at `:2026-2027` / `:2087-2088` therefore parses stored ms timestamps as `null` and skips the rollback check after any valid check/verify/lease. Violates spec D4 verbatim: "Monotonic/clock-rollback guard (`CLOCK_ROLLBACK`): lease stores `last_seen`; rejects if system clock moves backward from last_seen" and §4.2 "`last_seen` | >= stored `last_seen` (monotonic) | now | `CLOCK_ROLLBACK`". -> Fix: normalize `last_seen` to seconds ISO (or accept fractional seconds in `parseIsoUtcMs`) and pin a fixed-epoch test that advances a real valid check then verifies rollback is rejected.
   8 | 
   9 | ## Hygiene Findings (Logged Follow-Up)
  10 | - H1 [Check #3/design]: `apps/pos/tests/b10.spec.ts:37-40` "tampered" key is malformed base64url and `parseMockLicenseKey` (`posApi.ts:1164-1184`) is structural only; cryptographic tamper proof rests on cargo `b10_ed25519_roundtrip_and_compiled_key_verifies_fixture` / `b10_verify_tampered_and_bound_errors_write_zero_rows`. Label the mock witness structural or add a verifier seam.
  11 | - H2 [design]: `apps/pos/src/App.tsx:986-1016` expired/rollback gate offers only "Retry license check", with no key-entry path for a renewed key. Add re-activation input on the expired notice.
  12 | - H3 [Check #4]: Spec §3.4 lists deleted key under LICENSE_EXPIRED while §4.3 maps no row to ENTITLEMENT_REQUIRED; no explicit deleted-key typed-error test (credit_khata-without-license is now covered by B2 at `b10.spec.ts:475-482`). Clarify mapping and pin deleted-key case.
  13 | - H4 [design]: Optional `licenseRefresh` has no raw Rust/TN evidence; `MockPosApi.licenseRefresh` (`posApi.ts:2105-2106`) delegates to `licenseVerify`, so network-error/cached-lease fallback is unexercised. Add fallback test or mark deferred.
  14 | 
  15 | ## Verification Evidence Summary
  16 | - Spec vs. Impl Drift: 2 contract/evidence gaps (B5, B6); Round 1 B1–B4 verified resolved in rebuilt packet.
  17 | - Round 1 B1–B4: B1 TauriPosApi localStorage persist/read default 3, 1..=10, no DB field in `fromNewStoreSettings` (`posApi.ts:746-773,471-492`); B2 Mock checkout fail-closed gate before mutation (`posApi.ts:1389-1396`); B3 bounds 0/1/10/11 Mock+Tauri; B4 fixed-epoch TS tests (`b10.spec.ts:364-551`), all exit=0.
  18 | - Locked Decisions Enforced: 8/9 raw exit=0 (D9 b10 D9 receipt test exit=0, but cited b-09 regression raw run absent — B5).
  19 | - Test-Hygiene Linter: PASS (manual; no linter configured — no shadowed dups, empty passes, or test sleeps). Fixture edits b03/b031/b05/b07/b09/bridge/property only add valid-license seeding/localStorage stub (+ expected maxHeldBills); zero assertions weakened/deleted.
  20 | - Property Tests: N/A (no new property tests; existing fast-check numRuns, no fixed seeds; no property runner configured per AGENTS.md).
  21 | - Integration Harnesses: T2 `cargo test --lib` exit=0 (81 passed, incl. b10 Ed25519/epoch/migration/checkout-gate tests); T5 `tests/b10.spec.ts` exit=0 (30 passed); T1/T3/T4/TN exit=0 (build/doctor 25/0/0; `just check` exit=0). `lib.rs` skipped by 200KB cap — verified via T2 cargo output + TN greps exit=0.
```

## apps/pos/src-tauri/Cargo.lock
```
   1 | # This file is automatically @generated by Cargo.
   2 | # It is not intended for manual editing.
   3 | version = 4
   4 | 
   5 | [[package]]
   6 | name = "adler2"
   7 | version = "2.0.1"
   8 | source = "registry+https://github.com/rust-lang/crates.io-index"
   9 | checksum = "320119579fcad9c21884f5c4861d16174d0e06250625266f50fe6898340abefa"
  10 | 
  11 | [[package]]
  12 | name = "aho-corasick"
  13 | version = "1.1.5"
  14 | source = "registry+https://github.com/rust-lang/crates.io-index"
  15 | checksum = "c982642fa9e8606056828ee9a8505737230110bb1099153c79efe865c59d12ba"
  16 | dependencies = [
  17 |  "memchr",
  18 | ]
  19 | 
  20 | [[package]]
  21 | name = "alloc-no-stdlib"
  22 | version = "3.0.0"
  23 | source = "registry+https://github.com/rust-lang/crates.io-index"
  24 | checksum = "c2fb6cfd47bf496ff64095c20eaba0c201404ee38714d4142fcfa1dc334fcc7a"
  25 | 
  26 | [[package]]
  27 | name = "alloc-stdlib"
  28 | version = "0.3.0"
  29 | source = "registry+https://github.com/rust-lang/crates.io-index"
  30 | checksum = "0b5c1865780388bfa186411ab5f247819487fc4864c6e9c3106611fa347586e1"
  31 | dependencies = [
  32 |  "alloc-no-stdlib",
  33 | ]
  34 | 
  35 | [[package]]
  36 | name = "allocator-api2"
  37 | version = "0.2.22"
  38 | source = "registry+https://github.com/rust-lang/crates.io-index"
  39 | checksum = "57b212daf2e827b1ccdd778b7eb48ba433e58cb0e4f27b43cd6b7a608425a014"
  40 | 
  41 | [[package]]
  42 | name = "android_log-sys"
  43 | version = "0.3.2"
  44 | source = "registry+https://github.com/rust-lang/crates.io-index"
  45 | checksum = "84521a3cf562bc62942e294181d9eef17eb38ceb8c68677bc49f144e4c3d4f8d"
  46 | 
  47 | [[package]]
  48 | name = "android_logger"
  49 | version = "0.15.1"
  50 | source = "registry+https://github.com/rust-lang/crates.io-index"
  51 | checksum = "dbb4e440d04be07da1f1bf44fb4495ebd58669372fe0cffa6e48595ac5bd88a3"
  52 | dependencies = [
  53 |  "android_log-sys",
  54 |  "env_filter",
  55 |  "log",
  56 | ]
  57 | 
  58 | [[package]]
  59 | name = "android_system_properties"
  60 | version = "0.1.7"
  61 | source = "registry+https://github.com/rust-lang/crates.io-index"
  62 | checksum = "204ddd8b860c1ff4b89d3cef1d23180caa4d0c34d34c9c2b009bc441ffb94d0f"
  63 | dependencies = [
  64 |  "libc",
  65 | ]
  66 | 
  67 | [[package]]
  68 | name = "anyhow"
  69 | version = "1.0.105"
  70 | source = "registry+https://github.com/rust-lang/crates.io-index"
  71 | checksum = "2cb931c189b85683d69a5cfad41d4d418671e1ac413dd209f3f2fc31e3cfd902"
  72 | 
  73 | [[package]]
  74 | name = "app"
  75 | version = "0.1.0"
  76 | dependencies = [
  77 |  "base64 0.22.1",
  78 |  "ed25519-dalek",
  79 |  "flate2",
  80 |  "jni",
  81 |  "log",
  82 |  "ndk-context",
  83 |  "reqwest 0.12.28",
  84 |  "rust_decimal",
  85 |  "serde",
  86 |  "serde_json",
  87 |  "serialport",
  88 |  "sha2 0.10.9",
  89 |  "sqlx",
  90 |  "sqlx-sqlite",
  91 |  "tauri",
  92 |  "tauri-build",
  93 |  "tauri-plugin-barcode-scanner",
  94 |  "tauri-plugin-fs",
  95 |  "tauri-plugin-log",
  96 |  "tauri-plugin-opener",
  97 |  "tauri-plugin-sharekit",
  98 |  "tokio",
  99 |  "uuid",
 100 | ]
 101 | 
 102 | [[package]]
 103 | name = "arrayvec"
 104 | version = "0.7.9"
 105 | source = "registry+https://github.com/rust-lang/crates.io-index"
 106 | checksum = "47a64a0fd06e123e9e3cf3ad01432af17dcab8185e8023edcf184fe696f9675d"
 107 | 
 108 | [[package]]
 109 | name = "async-broadcast"
 110 | version = "0.7.2"
 111 | source = "registry+https://github.com/rust-lang/crates.io-index"
 112 | checksum = "435a87a52755b8f27fcf321ac4f04b2802e337c8c4872923137471ec39c37532"
 113 | dependencies = [
 114 |  "event-listener",
 115 |  "event-listener-strategy",
 116 |  "futures-core",
 117 |  "pin-project-lite",
 118 | ]
 119 | 
 120 | [[package]]
 121 | name = "async-channel"
 122 | version = "2.5.0"
 123 | source = "registry+https://github.com/rust-lang/crates.io-index"
 124 | checksum = "924ed96dd52d1b75e9c1a3e6275715fd320f5f9439fb5a4a11fa51f4221158d2"
 125 | dependencies = [
 126 |  "concurrent-queue",
 127 |  "event-listener-strategy",
 128 |  "futures-core",
 129 |  "pin-project-lite",
 130 | ]
 131 | 
 132 | [[package]]
 133 | name = "async-executor"
 134 | version = "1.14.1"
 135 | source = "registry+https://github.com/rust-lang/crates.io-index"
 136 | checksum = "f426a31126c735126297bc5ea7a521263c9faff4f63ca415267ee625651c4f37"
 137 | dependencies = [
 138 |  "async-task",
 139 |  "concurrent-queue",
 140 |  "fastrand",
 141 |  "futures-lite",
 142 |  "pin-project-lite",
 143 |  "slab",
 144 | ]
 145 | 
 146 | [[package]]
 147 | name = "async-io"
 148 | version = "2.6.0"
 149 | source = "registry+https://github.com/rust-lang/crates.io-index"
 150 | checksum = "456b8a8feb6f42d237746d4b3e9a178494627745c3c56c6ea55d92ba50d026fc"
 151 | dependencies = [
 152 |  "autocfg",
 153 |  "cfg-if",
 154 |  "concurrent-queue",
 155 |  "futures-io",
 156 |  "futures-lite",
 157 |  "parking",
 158 |  "polling",
 159 |  "rustix",
 160 |  "slab",
 161 |  "windows-sys 0.61.2",
 162 | ]
 163 | 
 164 | [[package]]
 165 | name = "async-lock"
 166 | version = "3.5.0"
 167 | source = "registry+https://github.com/rust-lang/crates.io-index"
 168 | checksum = "0876700b0d007ad25d5508865a4259c3af9af6d296bf663a0d586d0bc3369f6f"
 169 | dependencies = [
 170 |  "event-listener",
 171 |  "event-listener-strategy",
 172 |  "pin-project-lite",
 173 | ]
 174 | 
 175 | [[package]]
 176 | name = "async-process"
 177 | version = "2.6.0"
 178 | source = "registry+https://github.com/rust-lang/crates.io-index"
 179 | checksum = "9d70bec07044e0c42fcd4189783da1f378c3664e63145570fe43599b76a7dfba"
 180 | dependencies = [
 181 |  "async-channel",
 182 |  "async-io",
 183 |  "async-lock",
 184 |  "async-signal",
 185 |  "async-task",
 186 |  "blocking",
 187 |  "cfg-if",
 188 |  "event-listener",
 189 |  "futures-lite",
 190 |  "rustix",
 191 | ]
 192 | 
 193 | [[package]]
 194 | name = "async-recursion"
 195 | version = "1.2.0"
 196 | source = "registry+https://github.com/rust-lang/crates.io-index"
 197 | checksum = "4f8abc12baad266b1c8cec146854c195b5864b4221d4b2ca7296a7ae82d9e451"
 198 | dependencies = [
 199 |  "proc-macro2",
 200 |  "quote",
 201 |  "syn 3.0.10",
 202 | ]
 203 | 
 204 | [[package]]
 205 | name = "async-signal"
 206 | version = "0.2.15"
 207 | source = "registry+https://github.com/rust-lang/crates.io-index"
 208 | checksum = "779776577c3b472c39320a898d999b19e3d31f416bfb5818df71c2f50dc5b17b"
 209 | dependencies = [
 210 |  "async-io",
 211 |  "async-lock",
 212 |  "atomic-waker",
 213 |  "cfg-if",
 214 |  "futures-core",
 215 |  "futures-io",
 216 |  "rustix",
 217 |  "signal-hook-registry",
 218 |  "slab",
 219 |  "windows-sys 0.101.0",
 220 | ]
 221 | 
 222 | [[package]]
 223 | name = "async-task"
 224 | version = "4.8.0"
 225 | source = "registry+https://github.com/rust-lang/crates.io-index"
 226 | checksum = "ba73fde82d895a41b0f864a3657264424d9804474e343edc5ca2a4a804218736"
 227 | 
 228 | [[package]]
 229 | name = "async-trait"
 230 | version = "0.1.92"
 231 | source = "registry+https://github.com/rust-lang/crates.io-index"
 232 | checksum = "82f6aeea286b8eb4dd3431a1be1b59d290ace00f5bfd8e2a159bc2a05e2c1667"
 233 | dependencies = [
 234 |  "proc-macro2",
 235 |  "quote",
 236 |  "syn 3.0.10",
 237 | ]
 238 | 
 239 | [[package]]
 240 | name = "atk"
 241 | version = "0.19.0"
 242 | source = "registry+https://github.com/rust-lang/crates.io-index"
 243 | checksum = "780a62f5d3373a8461bdc9258527bd03fe9299779446681199005712b24cc1d7"
 244 | dependencies = [
 245 |  "atk-sys",
 246 |  "glib",
 247 |  "libc",
 248 | ]
 249 | 
 250 | [[package]]
 251 | name = "atk-sys"
 252 | version = "0.19.0"
 253 | source = "registry+https://github.com/rust-lang/crates.io-index"
 254 | checksum = "56fd0f13d1dedae306538653b8e42034a2260d1ac3ee920e7a5c31475d7184a5"
 255 | dependencies = [
 256 |  "glib-sys",
 257 |  "gobject-sys",
 258 |  "libc",
 259 |  "system-deps 9.0.1",
 260 | ]
 261 | 
 262 | [[package]]
 263 | name = "atoi"
 264 | version = "2.0.0"
 265 | source = "registry+https://github.com/rust-lang/crates.io-index"
 266 | checksum = "f28d99ec8bfea296261ca1af174f24225171fea9664ba9003cbebee704810528"
 267 | dependencies = [
 268 |  "num-traits",
 269 | ]
 270 | 
 271 | [[package]]
 272 | name = "atomic-waker"
 273 | version = "1.1.2"
 274 | source = "registry+https://github.com/rust-lang/crates.io-index"
 275 | checksum = "1505bd5d3d116872e7271a6d4e16d81d0c8570876c8de68093a09ac269d8aac0"
 276 | 
 277 | [[package]]
 278 | name = "autocfg"
 279 | version = "1.5.1"
 280 | source = "registry+https://github.com/rust-lang/crates.io-index"
 281 | checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"
 282 | 
 283 | [[package]]
 284 | name = "base64"
 285 | version = "0.21.7"
 286 | source = "registry+https://github.com/rust-lang/crates.io-index"
 287 | checksum = "9d297deb1925b89f2ccc13d7635fa0714f12c87adce1c75356b39ca9b7178567"
 288 | 
 289 | [[package]]
 290 | name = "base64"
 291 | version = "0.22.1"
 292 | source = "registry+https://github.com/rust-lang/crates.io-index"
 293 | checksum = "72b3254f16251a8381aa12e40e3c4d2f0199f8c6508fbecb9d91f575e0fbb8c6"
 294 | 
 295 | [[package]]
 296 | name = "base64"
 297 | version = "0.23.1"
 298 | source = "registry+https://github.com/rust-lang/crates.io-index"
 299 | checksum = "ac07cdecf99051d9a5238b80f35af32cdeba5b336e55d957b318b50137e18da5"
 300 | 
 301 | [[package]]
 302 | name = "base64ct"
 303 | version = "1.8.3"
 304 | source = "registry+https://github.com/rust-lang/crates.io-index"
 305 | checksum = "2af50177e190e07a26ab74f8b1efbfe2ef87da2116221318cb1c2e82baf7de06"
 306 | 
 307 | [[package]]
 308 | name = "bit-set"
 309 | version = "0.11.1"
 310 | source = "registry+https://github.com/rust-lang/crates.io-index"
 311 | checksum = "56d87354e4229f54a44f7bf2435906a4656dba36026ab6eaca629a2c436a691c"
 312 | dependencies = [
 313 |  "bit-vec",
 314 | ]
 315 | 
 316 | [[package]]
 317 | name = "bit-vec"
 318 | version = "0.10.2"
 319 | source = "registry+https://github.com/rust-lang/crates.io-index"
 320 | checksum = "72503af1e72be411d74ca45cd6b309878fcb35354e252fc2a3a8bda3a97082a0"
 321 | 
 322 | [[package]]
 323 | name = "bitflags"
 324 | version = "1.3.2"
 325 | source = "registry+https://github.com/rust-lang/crates.io-index"
 326 | checksum = "bef38d45163c2f1dde094a7dfd33ccf595c92905c8f8f4fdc18d06fb1037718a"
 327 | 
 328 | [[package]]
 329 | name = "bitflags"
 330 | version = "2.13.2"
 331 | source = "registry+https://github.com/rust-lang/crates.io-index"
 332 | checksum = "3ded4057c258ba199e2d26386d3af3780957ecaee6c4ef4041c6b4b8b97c0b06"
 333 | dependencies = [
 334 |  "serde_core",
 335 | ]
 336 | 
 337 | [[package]]
 338 | name = "block-buffer"
 339 | version = "0.10.4"
 340 | source = "registry+https://github.com/rust-lang/crates.io-index"
 341 | checksum = "3078c7629b62d3f0439517fa394996acacc5cbc91c5a20d8c658e77abd503a71"
 342 | dependencies = [
 343 |  "generic-array",
 344 | ]
 345 | 
 346 | [[package]]
 347 | name = "block-buffer"
 348 | version = "0.12.2"
 349 | source = "registry+https://github.com/rust-lang/crates.io-index"
 350 | checksum = "b0f73270c90b44a606fe795a9343b4dcdde2ba004e100a2657480afc6c70dfd7"
 351 | dependencies = [
 352 |  "hybrid-array",
 353 | ]
 354 | 
 355 | [[package]]
 356 | name = "block2"
 357 | version = "0.6.2"
 358 | source = "registry+https://github.com/rust-lang/crates.io-index"
 359 | checksum = "cdeb9d870516001442e364c5220d3574d2da8dc765554b4a617230d33fa58ef5"
 360 | dependencies = [
 361 |  "objc2",
 362 | ]
 363 | 
 364 | [[package]]
 365 | name = "blocking"
 366 | version = "1.7.0"
 367 | source = "registry+https://github.com/rust-lang/crates.io-index"
 368 | checksum = "a70e4329df6cb94385eed412ec92375c3cdd8a6e502493d1229b6414e4036dfa"
 369 | dependencies = [
 370 |  "async-channel",
 371 |  "async-task",
 372 |  "futures-io",
 373 |  "futures-lite",
 374 |  "piper",
 375 | ]
 376 | 
 377 | [[package]]
 378 | name = "borsh"
 379 | version = "1.9.0"
 380 | source = "registry+https://github.com/rust-lang/crates.io-index"
 381 | checksum = "8a1f4a482976d8fcdf7c3077aace5d52caadd1a736cd79dbceeb339a934c6706"
 382 | dependencies = [
 383 |  "borsh-derive",
 384 |  "bytes",
 385 |  "cfg_aliases",
 386 | ]
 387 | 
 388 | [[package]]
 389 | name = "borsh-derive"
 390 | version = "1.9.0"
 391 | source = "registry+https://github.com/rust-lang/crates.io-index"
 392 | checksum = "b1a69e8200f49ed7aa75b19107fae0a78aaf87356cb2383f959e4933a22f44c5"
 393 | dependencies = [
 394 |  "once_cell",
 395 |  "proc-macro-crate",
 396 |  "proc-macro2",
 397 |  "quote",
 398 |  "syn 3.0.10",
 399 | ]
 400 | 
 401 | [[package]]
 402 | name = "brotli"
 403 | version = "9.1.5"
 404 | source = "registry+https://github.com/rust-lang/crates.io-index"
 405 | checksum = "8aa80dae1bf2461007e6b64308edc7c59b1aca84e5b0fc59dc0a22606d897a86"
 406 | dependencies = [
 407 |  "alloc-no-stdlib",
 408 |  "alloc-stdlib",
 409 |  "brotli-decompressor",
 410 | ]
 411 | 
 412 | [[package]]
 413 | name = "brotli-decompressor"
 414 | version = "6.4.2"
 415 | source = "registry+https://github.com/rust-lang/crates.io-index"
 416 | checksum = "968e28b51837a735d00f25c8d10cca6ab376cec4813a65bb8eab1bbce97502c2"
 417 | dependencies = [
 418 |  "alloc-no-stdlib",
 419 |  "alloc-stdlib",
 420 | ]
 421 | 
 422 | [[package]]
 423 | name = "bs58"
 424 | version = "0.5.1"
 425 | source = "registry+https://github.com/rust-lang/crates.io-index"
 426 | checksum = "bf88ba1141d185c399bee5288d850d63b8369520c1eafc32a0430b5b6c287bf4"
 427 | dependencies = [
 428 |  "tinyvec",
 429 | ]
 430 | 
 431 | [[package]]
 432 | name = "bumpalo"
 433 | version = "3.20.3"
 434 | source = "registry+https://github.com/rust-lang/crates.io-index"
 435 | checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"
 436 | 
 437 | [[package]]
 438 | name = "bytemuck"
 439 | version = "1.25.0"
 440 | source = "registry+https://github.com/rust-lang/crates.io-index"
 441 | checksum = "c8efb64bd706a16a1bdde310ae86b351e4d21550d98d056f22f8a7f7a2183fec"
 442 | 
 443 | [[package]]
 444 | name = "byteorder"
 445 | version = "1.5.1"
 446 | source = "registry+https://github.com/rust-lang/crates.io-index"
 447 | checksum = "34fb07aac3b9f547c7af8dc897dfe73c10847b6c71130c364bdd7891d979c816"
 448 | 
 449 | [[package]]
 450 | name = "bytes"
 451 | version = "1.12.2"
 452 | source = "registry+https://github.com/rust-lang/crates.io-index"
 453 | checksum = "776dfebd015e2d8732c684a2c71003674ccb49457b539b9e82151ba38e96dd7c"
 454 | dependencies = [
 455 |  "serde",
 456 | ]
 457 | 
 458 | [[package]]
 459 | name = "cairo-rs"
 460 | version = "0.22.11"
 461 | source = "registry+https://github.com/rust-lang/crates.io-index"
 462 | checksum = "62bf7f026ae17fe688938438ec1da2b69f69832f1428a17258f6ee9a7f6e1815"
 463 | dependencies = [
 464 |  "bitflags 2.13.2",
 465 |  "cairo-sys-rs",
 466 |  "glib",
 467 |  "libc",
 468 | ]
 469 | 
 470 | [[package]]
 471 | name = "cairo-sys-rs"
 472 | version = "0.22.9"
 473 | source = "registry+https://github.com/rust-lang/crates.io-index"
 474 | checksum = "ee548131103ad8f698c6725669647b9c757b3b66992dd6a026037596417bee21"
 475 | dependencies = [
 476 |  "glib-sys",
 477 |  "libc",
 478 |  "system-deps 9.0.1",
 479 | ]
 480 | 
 481 | [[package]]
 482 | name = "camino"
 483 | version = "1.2.6"
 484 | source = "registry+https://github.com/rust-lang/crates.io-index"
 485 | checksum = "bbbad30e4b4c14a39e3cc8aed085a12a327257c316619c93581e017bc52be591"
 486 | dependencies = [
 487 |  "serde_core",
 488 | ]
 489 | 
 490 | [[package]]
 491 | name = "cargo-platform"
 492 | version = "0.3.3"
 493 | source = "registry+https://github.com/rust-lang/crates.io-index"
 494 | checksum = "dd0061da739915fae12ea00e16397555ed4371a6bb285431aab930f61b0aa4ba"
 495 | dependencies = [
 496 |  "serde",
 497 |  "serde_core",
 498 | ]
 499 | 
 500 | [[package]]
 501 | name = "cargo_metadata"
 502 | version = "0.23.1"
 503 | source = "registry+https://github.com/rust-lang/crates.io-index"
 504 | checksum = "ef987d17b0a113becdd19d3d0022d04d7ef41f9efe4f3fb63ac44ba61df3ade9"
 505 | dependencies = [
 506 |  "camino",
 507 |  "cargo-platform",
 508 |  "semver",
 509 |  "serde",
 510 |  "serde_json",
 511 |  "thiserror 2.0.21",
 512 | ]
 513 | 
 514 | [[package]]
 515 | name = "cargo_toml"
 516 | version = "1.0.1"
 517 | source = "registry+https://github.com/rust-lang/crates.io-index"
 518 | checksum = "82f4b26e751e711a5302649417f2da046dce6391b2ea30a4820f37462314f0b9"
 519 | dependencies = [
 520 |  "semver",
 521 |  "serde",
 522 |  "toml",
 523 | ]
 524 | 
 525 | [[package]]
 526 | name = "cc"
 527 | version = "1.14.0"
 528 | source = "registry+https://github.com/rust-lang/crates.io-index"
 529 | checksum = "e2c83b047f9bcb5587644e37662f4d130495e397921920a78a9f7508bb9f9fc9"
 530 | dependencies = [
 531 |  "find-msvc-tools",
 532 |  "shlex",
 533 | ]
 534 | 
 535 | [[package]]
 536 | name = "cesu8"
 537 | version = "1.1.0"
 538 | source = "registry+https://github.com/rust-lang/crates.io-index"
 539 | checksum = "6d43a04d8753f35258c91f8ec639f792891f748a1edbd759cf1dcea3382ad83c"
 540 | 
 541 | [[package]]
 542 | name = "cfb"
 543 | version = "0.14.0"
 544 | source = "registry+https://github.com/rust-lang/crates.io-index"
 545 | checksum = "a347dcabdae9c31b0825fd6a8bed285ec9c2acb89c47827126d52fa4f59cece3"
 546 | dependencies = [
 547 |  "fnv",
 548 |  "uuid",
 549 |  "web-time",
 550 | ]
 551 | 
 552 | [[package]]
 553 | name = "cfg-expr"
 554 | version = "0.20.11"
 555 | source = "registry+https://github.com/rust-lang/crates.io-index"
 556 | checksum = "edd44d82755fb9210fb10d9daf8dd7e522da0efe1d5f263cffc5db07725663ff"
 557 | dependencies = [
 558 |  "smallvec",
 559 |  "target-lexicon",
 560 | ]
 561 | 
 562 | [[package]]
 563 | name = "cfg-if"
 564 | version = "1.0.5"
 565 | source = "registry+https://github.com/rust-lang/crates.io-index"
 566 | checksum = "4e7648175b45a9a48536d676f68d918270699102aa8dab5496df06904c914600"
 567 | 
 568 | [[package]]
 569 | name = "cfg_aliases"
 570 | version = "0.2.2"
 571 | source = "registry+https://github.com/rust-lang/crates.io-index"
 572 | checksum = "f079e83a288787bcd14a6aea84cee5c87a67c5a3e660c30f557a3d24761b3527"
 573 | 
 574 | [[package]]
 575 | name = "chacha20"
 576 | version = "0.10.2"
 577 | source = "registry+https://github.com/rust-lang/crates.io-index"
 578 | checksum = "65c35e4b699c7e15ccbe7ee35c005e4fc0a278d22238a2857e6ce2dadeda1b06"
 579 | dependencies = [
 580 |  "cfg-if",
 581 |  "cpufeatures 0.3.2",
 582 |  "rand_core 0.10.1",
 583 | ]
 584 | 
 585 | [[package]]
 586 | name = "chrono"
 587 | version = "0.4.46"
 588 | source = "registry+https://github.com/rust-lang/crates.io-index"
 589 | checksum = "5431821880927e54cba8ee9780c01a498b96e7ae3e8fc9916bdd85c073c1e8cb"
 590 | dependencies = [
 591 |  "iana-time-zone",
 592 |  "num-traits",
 593 |  "serde",
 594 |  "windows-link 0.2.1",
 595 | ]
 596 | 
 597 | [[package]]
 598 | name = "combine"
 599 | version = "4.6.10"
 600 | source = "registry+https://github.com/rust-lang/crates.io-index"
 601 | checksum = "4975c25ba6a0c525b83d1595ce81a38c8fdfe494c9d54a16d4b5509c57f8dc22"
 602 | dependencies = [
 603 |  "bytes",
 604 |  "memchr",
 605 | ]
 606 | 
 607 | [[package]]
 608 | name = "concurrent-queue"
 609 | version = "2.5.0"
 610 | source = "registry+https://github.com/rust-lang/crates.io-index"
 611 | checksum = "4ca0197aee26d1ae37445ee532fefce43251d24cc7c166799f4d46817f1d3973"
 612 | dependencies = [
 613 |  "crossbeam-utils",
 614 | ]
 615 | 
 616 | [[package]]
 617 | name = "const-oid"
 618 | version = "0.9.6"
 619 | source = "registry+https://github.com/rust-lang/crates.io-index"
 620 | checksum = "c2459377285ad874054d797f3ccebf984978aa39129f6eafde5cdc8315b612f8"
 621 | 
 622 | [[package]]
 623 | name = "const-oid"
 624 | version = "0.10.3"
 625 | source = "registry+https://github.com/rust-lang/crates.io-index"
 626 | checksum = "be95d4a884358a21a199689323c29e9256b4a1b315e22f183d155422041d3a9a"
 627 | 
 628 | [[package]]
 629 | name = "cookie"
 630 | version = "0.18.3"
 631 | source = "registry+https://github.com/rust-lang/crates.io-index"
 632 | checksum = "d55f2d6c30eeec7d5c6f98bd4395d4abb1895629eab97ee6522d340623615f8a"
 633 | dependencies = [
 634 |  "time",
 635 |  "version_check",
 636 | ]
 637 | 
 638 | [[package]]
 639 | name = "core-foundation"
 640 | version = "0.10.1"
 641 | source = "registry+https://github.com/rust-lang/crates.io-index"
 642 | checksum = "b2a6cd9ae233e7f62ba4e9353e81a88df7fc8a5987b8d445b4d90c879bd156f6"
 643 | dependencies = [
 644 |  "core-foundation-sys",
 645 |  "libc",
 646 | ]
 647 | 
 648 | [[package]]
 649 | name = "core-foundation-sys"
 650 | version = "0.8.7"
 651 | source = "registry+https://github.com/rust-lang/crates.io-index"
 652 | checksum = "773648b94d0e5d620f64f280777445740e61fe701025087ec8b57f45c791888b"
 653 | 
 654 | [[package]]
 655 | name = "core-graphics"
 656 | version = "0.25.0"
 657 | source = "registry+https://github.com/rust-lang/crates.io-index"
 658 | checksum = "064badf302c3194842cf2c5d61f56cc88e54a759313879cdf03abdd27d0c3b97"
 659 | dependencies = [
 660 |  "bitflags 2.13.2",
 661 |  "core-foundation",
 662 |  "core-graphics-types",
 663 |  "foreign-types",
 664 |  "libc",
 665 | ]
 666 | 
 667 | [[package]]
 668 | name = "core-graphics-types"
 669 | version = "0.2.0"
 670 | source = "registry+https://github.com/rust-lang/crates.io-index"
 671 | checksum = "3d44a101f213f6c4cdc1853d4b78aef6db6bdfa3468798cc1d9912f4735013eb"
 672 | dependencies = [
 673 |  "bitflags 2.13.2",
 674 |  "core-foundation",
 675 |  "libc",
 676 | ]
 677 | 
 678 | [[package]]
 679 | name = "cpufeatures"
 680 | version = "0.2.17"
 681 | source = "registry+https://github.com/rust-lang/crates.io-index"
 682 | checksum = "59ed5838eebb26a2bb2e58f6d5b5316989ae9d08bab10e0e6d103e656d1b0280"
 683 | dependencies = [
 684 |  "libc",
 685 | ]
 686 | 
 687 | [[package]]
 688 | name = "cpufeatures"
 689 | version = "0.3.2"
 690 | source = "registry+https://github.com/rust-lang/crates.io-index"
 691 | checksum = "792875f53bfca91efff5671af88fdc4e2522c9f2252002f23045316c3aaaba4f"
 692 | dependencies = [
 693 |  "libc",
 694 | ]
 695 | 
 696 | [[package]]
 697 | name = "crc"
 698 | version = "3.4.0"
 699 | source = "registry+https://github.com/rust-lang/crates.io-index"
 700 | checksum = "5eb8a2a1cd12ab0d987a5d5e825195d372001a4094a0376319d5a0ad71c1ba0d"
 701 | dependencies = [
 702 |  "crc-catalog",
 703 | ]
 704 | 
 705 | [[package]]
 706 | name = "crc-catalog"
 707 | version = "2.5.0"
 708 | source = "registry+https://github.com/rust-lang/crates.io-index"
 709 | checksum = "217698eaf96b4a3f0bc4f3662aaa55bdf913cd54d7204591faa790070c6d0853"
 710 | 
 711 | [[package]]
 712 | name = "crc32fast"
 713 | version = "1.5.6"
 714 | source = "registry+https://github.com/rust-lang/crates.io-index"
 715 | checksum = "fd9ae8fcb3ea71b0b26338b4ffb13006bb175de8fd07921089a906ce7e5e6945"
 716 | dependencies = [
 717 |  "cfg-if",
 718 | ]
 719 | 
 720 | [[package]]
 721 | name = "crossbeam-channel"
 722 | version = "0.5.17"
 723 | source = "registry+https://github.com/rust-lang/crates.io-index"
 724 | checksum = "98b0cc327b5bc766e7fda9c9260cc0fa81b43a8e240440422dff70788e3f9ef1"
 725 | dependencies = [
 726 |  "crossbeam-utils",
 727 | ]
 728 | 
 729 | [[package]]
 730 | name = "crossbeam-queue"
 731 | version = "0.3.14"
 732 | source = "registry+https://github.com/rust-lang/crates.io-index"
 733 | checksum = "03e8bd762f7479489c70ed6c768ddca99d7296857de437a68dcb2a94365b3fae"
 734 | dependencies = [
 735 |  "crossbeam-utils",
 736 | ]
 737 | 
 738 | [[package]]
 739 | name = "crossbeam-utils"
 740 | version = "0.8.23"
 741 | source = "registry+https://github.com/rust-lang/crates.io-index"
 742 | checksum = "a31eee39dddec8330830986fcd7625edb5a24ec90ea038215273bbc3adb08ac6"
 743 | 
 744 | [[package]]
 745 | name = "crypto-common"
 746 | version = "0.1.7"
 747 | source = "registry+https://github.com/rust-lang/crates.io-index"
 748 | checksum = "78c8292055d1c1df0cce5d180393dc8cce0abec0a7102adb6c7b1eef6016d60a"
 749 | dependencies = [
 750 |  "generic-array",
 751 |  "typenum",
 752 | ]
 753 | 
 754 | [[package]]
 755 | name = "crypto-common"
 756 | version = "0.2.2"
 757 | source = "registry+https://github.com/rust-lang/crates.io-index"
 758 | checksum = "ce6e4c961d6cd6c9a86db418387425e8bdeaf05b3c8bc1411e6dca4c252f1453"
 759 | dependencies = [
 760 |  "hybrid-array",
 761 | ]
 762 | 
 763 | [[package]]
 764 | name = "cssparser"
 765 | version = "0.38.0"
 766 | source = "registry+https://github.com/rust-lang/crates.io-index"
 767 | checksum = "11119743ad110e8c1bdccd930d7f5c30c99e5fc76a7b63ec9807e84eef0c5f59"
 768 | dependencies = [
 769 |  "cssparser-macros",
 770 |  "dtoa-short",
 771 |  "itoa",
 772 |  "phf",
 773 |  "smallvec",
 774 | ]
 775 | 
 776 | [[package]]
 777 | name = "cssparser-macros"
 778 | version = "0.7.1"
 779 | source = "registry+https://github.com/rust-lang/crates.io-index"
 780 | checksum = "d045de693cb712d0b22c6a64be5b953f67b3ce00ab5ad3dd5d8b441886ab8e1a"
 781 | dependencies = [
 782 |  "quote",
 783 |  "syn 3.0.10",
 784 | ]
 785 | 
 786 | [[package]]
 787 | name = "ctor"
 788 | version = "1.0.14"
 789 | source = "registry+https://github.com/rust-lang/crates.io-index"
 790 | checksum = "ea691ed9f36489d087419b8b2ba3ef27d89621380b4178c73e2445a379e4e0f4"
 791 | dependencies = [
 792 |  "link-section",
 793 | ]
 794 | 
 795 | [[package]]
 796 | name = "curve25519-dalek"
 797 | version = "4.1.3"
 798 | source = "registry+https://github.com/rust-lang/crates.io-index"
 799 | checksum = "97fb8b7c4503de7d6ae7b42ab72a5a59857b4c937ec27a3d4539dba95b5ab2be"
 800 | dependencies = [
 801 |  "cfg-if",
 802 |  "cpufeatures 0.2.17",
 803 |  "curve25519-dalek-derive",
 804 |  "digest 0.10.7",
 805 |  "fiat-crypto",
 806 |  "rustc_version",
 807 |  "subtle",
 808 |  "zeroize",
 809 | ]
 810 | 
 811 | [[package]]
 812 | name = "curve25519-dalek-derive"
 813 | version = "0.1.1"
 814 | source = "registry+https://github.com/rust-lang/crates.io-index"
 815 | checksum = "f46882e17999c6cc590af592290432be3bce0428cb0d5f8b6715e4dc7b383eb3"
 816 | dependencies = [
 817 |  "proc-macro2",
 818 |  "quote",
 819 |  "syn 2.0.119",
 820 | ]
 821 | 
 822 | [[package]]
 823 | name = "darling"
 824 | version = "0.24.1"
 825 | source = "registry+https://github.com/rust-lang/crates.io-index"
 826 | checksum = "ed17f5901b6630b993ca003def43f2f8ef4014fc13b047b57aad617ff32bc2ec"
 827 | dependencies = [
 828 |  "darling_core",
 829 |  "darling_macro",
 830 | ]
 831 | 
 832 | [[package]]
 833 | name = "darling_core"
 834 | version = "0.24.1"
 835 | source = "registry+https://github.com/rust-lang/crates.io-index"
 836 | checksum = "6837e2cf7485aaae18f86181d2f0e9a7ed297a025e220aeabf63fdebd3a2ddff"
 837 | dependencies = [
 838 |  "ident_case",
 839 |  "proc-macro2",
 840 |  "quote",
 841 |  "strsim",
 842 |  "syn 3.0.10",
 843 | ]
 844 | 
 845 | [[package]]
 846 | name = "darling_macro"
 847 | version = "0.24.1"
 848 | source = "registry+https://github.com/rust-lang/crates.io-index"
 849 | checksum = "2ac7135c3ef02b2f7833bbeb1be5ba7f966dcde8a87c6b87f65a778d71a02785"
 850 | dependencies = [
 851 |  "darling_core",
 852 |  "quote",
 853 |  "syn 3.0.10",
 854 | ]
 855 | 
 856 | [[package]]
 857 | name = "dbus"
 858 | version = "0.9.12"
 859 | source = "registry+https://github.com/rust-lang/crates.io-index"
 860 | checksum = "3ab69f03cc8c4340c9c8e315114e1658e6775a9b16a04357973aa21cec22b32e"
 861 | dependencies = [
 862 |  "libc",
 863 |  "libdbus-sys",
 864 |  "windows-sys 0.61.2",
 865 | ]
 866 | 
 867 | [[package]]
 868 | name = "der"
 869 | version = "0.7.10"
 870 | source = "registry+https://github.com/rust-lang/crates.io-index"
 871 | checksum = "e7c1832837b905bbfb5101e07cc24c8deddf52f93225eee6ead5f4d63d53ddcb"
 872 | dependencies = [
 873 |  "const-oid 0.9.6",
 874 |  "pem-rfc7468",
 875 |  "zeroize",
 876 | ]
 877 | 
 878 | [[package]]
 879 | name = "deranged"
 880 | version = "0.5.9"
 881 | source = "registry+https://github.com/rust-lang/crates.io-index"
 882 | checksum = "9e9de72ce2ad1f90dc62fa25f0f430ef85eb4b0d8fa0be4f30373bc40a21d28e"
 883 | dependencies = [
 884 |  "serde_core",
 885 | ]
 886 | 
 887 | [[package]]
 888 | name = "derive_more"
 889 | version = "2.1.1"
 890 | source = "registry+https://github.com/rust-lang/crates.io-index"
 891 | checksum = "d751e9e49156b02b44f9c1815bcb94b984cdcc4396ecc32521c739452808b134"
 892 | dependencies = [
 893 |  "derive_more-impl",
 894 | ]
 895 | 
 896 | [[package]]
 897 | name = "derive_more-impl"
 898 | version = "2.1.1"
 899 | source = "registry+https://github.com/rust-lang/crates.io-index"
 900 | checksum = "799a97264921d8623a957f6c3b9011f3b5492f557bbb7a5a19b7fa6d06ba8dcb"
 901 | dependencies = [
 902 |  "proc-macro2",
 903 |  "quote",
 904 |  "rustc_version",
 905 |  "syn 2.0.119",
 906 | ]
 907 | 
 908 | [[package]]
 909 | name = "digest"
 910 | version = "0.10.7"
 911 | source = "registry+https://github.com/rust-lang/crates.io-index"
 912 | checksum = "9ed9a281f7bc9b7576e61468ba615a66a5c8cfdff42420a70aa82701a3b1e292"
 913 | dependencies = [
 914 |  "block-buffer 0.10.4",
 915 |  "const-oid 0.9.6",
 916 |  "crypto-common 0.1.7",
 917 |  "subtle",
 918 | ]
 919 | 
 920 | [[package]]
 921 | name = "digest"
 922 | version = "0.11.3"
 923 | source = "registry+https://github.com/rust-lang/crates.io-index"
 924 | checksum = "f1dd6dbb5841937940781866fa1281a1ff7bd3bf827091440879f9994983d5c2"
 925 | dependencies = [
 926 |  "block-buffer 0.12.2",
 927 |  "const-oid 0.10.3",
 928 |  "crypto-common 0.2.2",
 929 | ]
 930 | 
 931 | [[package]]
 932 | name = "dirs"
 933 | version = "7.0.0"
 934 | source = "registry+https://github.com/rust-lang/crates.io-index"
 935 | checksum = "8d57d423b3c82e89b9a24ca3091fee61f456a26edbd28d26c65906f4bc1dcd8f"
 936 | dependencies = [
 937 |  "dirs-sys",
 938 | ]
 939 | 
 940 | [[package]]
 941 | name = "dirs-sys"
 942 | version = "0.5.0"
 943 | source = "registry+https://github.com/rust-lang/crates.io-index"
 944 | checksum = "e01a3366d27ee9890022452ee61b2b63a67e6f13f58900b651ff5665f0bb1fab"
 945 | dependencies = [
 946 |  "libc",
 947 |  "option-ext",
 948 |  "redox_users",
 949 |  "windows-sys 0.101.0",
 950 | ]
 951 | 
 952 | [[package]]
 953 | name = "dispatch2"
 954 | version = "0.3.1"
 955 | source = "registry+https://github.com/rust-lang/crates.io-index"
 956 | checksum = "1e0e367e4e7da84520dedcac1901e4da967309406d1e51017ae1abfb97adbd38"
 957 | dependencies = [
 958 |  "bitflags 2.13.2",
 959 |  "block2",
 960 |  "libc",
 961 |  "objc2",
 962 | ]
 963 | 
 964 | [[package]]
 965 | name = "displaydoc"
 966 | version = "0.2.7"
 967 | source = "registry+https://github.com/rust-lang/crates.io-index"
 968 | checksum = "c6232dd377dcc64799954cbd3a9bb882e9cdc1308ccd87b1c098f1fb2eaf82a8"
 969 | dependencies = [
 970 |  "proc-macro2",
 971 |  "quote",
 972 |  "syn 3.0.10",
 973 | ]
 974 | 
 975 | [[package]]
 976 | name = "dlopen2"
 977 | version = "0.8.2"
 978 | source = "registry+https://github.com/rust-lang/crates.io-index"
 979 | checksum = "5e2c5bd4158e66d1e215c49b837e11d62f3267b30c92f1d171c4d3105e3dc4d4"
 980 | dependencies = [
 981 |  "dlopen2_derive",
 982 |  "libc",
 983 |  "once_cell",
 984 |  "winapi",
 985 | ]
 986 | 
 987 | [[package]]
 988 | name = "dlopen2_derive"
 989 | version = "0.4.3"
 990 | source = "registry+https://github.com/rust-lang/crates.io-index"
 991 | checksum = "0fbbb781877580993a8707ec48672673ec7b81eeba04cfd2310bd28c08e47c8f"
 992 | dependencies = [
 993 |  "proc-macro2",
 994 |  "quote",
 995 |  "syn 2.0.119",
 996 | ]
 997 | 
 998 | [[package]]
 999 | name = "dom_query"
1000 | version = "0.30.0"
1001 | source = "registry+https://github.com/rust-lang/crates.io-index"
1002 | checksum = "b35b4f772a1a8b88e5545a67c2d3a62a93d4edccc5a68f2145fe52e39c96d275"
1003 | dependencies = [
1004 |  "bit-set",
1005 |  "cssparser",
1006 |  "foldhash 0.2.0",
1007 |  "html5ever",
1008 |  "precomputed-hash",
1009 |  "selectors",
1010 |  "tendril",
1011 | ]
1012 | 
1013 | [[package]]
1014 | name = "dotenvy"
1015 | version = "0.15.7"
1016 | source = "registry+https://github.com/rust-lang/crates.io-index"
1017 | checksum = "1aaf95b3e5c8f23aa320147307562d361db0ae0d51242340f558153b4eb2439b"
1018 | 
1019 | [[package]]
1020 | name = "dpi"
1021 | version = "0.1.2"
1022 | source = "registry+https://github.com/rust-lang/crates.io-index"
1023 | checksum = "d8b14ccef22fc6f5a8f4d7d768562a182c04ce9a3b3157b91390b52ddfdf1a76"
1024 | dependencies = [
1025 |  "serde",
1026 | ]
1027 | 
1028 | [[package]]
1029 | name = "dtoa"
1030 | version = "1.0.11"
1031 | source = "registry+https://github.com/rust-lang/crates.io-index"
1032 | checksum = "4c3cf4824e2d5f025c7b531afcb2325364084a16806f6d47fbc1f5fbd9960590"
1033 | 
1034 | [[package]]
1035 | name = "dtoa-short"
1036 | version = "0.3.5"
1037 | source = "registry+https://github.com/rust-lang/crates.io-index"
1038 | checksum = "cd1511a7b6a56299bd043a9c167a6d2bfb37bf84a6dfceaba651168adfb43c87"
1039 | dependencies = [
1040 |  "dtoa",
1041 | ]
1042 | 
1043 | [[package]]
1044 | name = "dunce"
1045 | version = "1.0.5"
1046 | source = "registry+https://github.com/rust-lang/crates.io-index"
1047 | checksum = "92773504d58c093f6de2459af4af33faa518c13451eb8f2b5698ed3d36e7c813"
1048 | 
1049 | [[package]]
1050 | name = "dyn-clone"
1051 | version = "1.0.20"
1052 | source = "registry+https://github.com/rust-lang/crates.io-index"
1053 | checksum = "d0881ea181b1df73ff77ffaaf9c7544ecc11e82fba9b5f27b262a3c73a332555"
1054 | 
1055 | [[package]]
1056 | name = "ed25519"
1057 | version = "2.2.3"
1058 | source = "registry+https://github.com/rust-lang/crates.io-index"
1059 | checksum = "115531babc129696a58c64a4fef0a8bf9e9698629fb97e9e40767d235cfbcd53"
1060 | dependencies = [
1061 |  "pkcs8",
1062 |  "signature",
1063 | ]
1064 | 
1065 | [[package]]
1066 | name = "ed25519-dalek"
1067 | version = "2.1.1"
1068 | source = "registry+https://github.com/rust-lang/crates.io-index"
1069 | checksum = "4a3daa8e81a3963a60642bcc1f90a670680bd4a77535faa384e9d1c79d620871"
1070 | dependencies = [
1071 |  "curve25519-dalek",
1072 |  "ed25519",
1073 |  "serde",
1074 |  "sha2 0.10.9",
1075 |  "subtle",
1076 |  "zeroize",
1077 | ]
1078 | 
1079 | [[package]]
1080 | name = "either"
1081 | version = "1.19.0"
1082 | source = "registry+https://github.com/rust-lang/crates.io-index"
1083 | checksum = "0e9c71c2167ca323c882b99918929403426e2373ea17242ff5653e0d5e1058be"
1084 | dependencies = [
1085 |  "serde",
1086 | ]
1087 | 
1088 | [[package]]
1089 | name = "embed-resource"
1090 | version = "3.0.12"
1091 | source = "registry+https://github.com/rust-lang/crates.io-index"
1092 | checksum = "6168487b5e7eb2673e6efe1200b1848016e436a6ca0b8031bf04bd9d493a249f"
1093 | dependencies = [
1094 |  "cc",
1095 |  "memchr",
1096 |  "rustc_version",
1097 |  "toml",
1098 |  "vswhom",
1099 |  "winreg",
1100 | ]
1101 | 
1102 | [[package]]
1103 | name = "embed_plist"
1104 | version = "1.2.2"
1105 | source = "registry+https://github.com/rust-lang/crates.io-index"
1106 | checksum = "4ef6b89e5b37196644d8796de5268852ff179b44e96276cf4290264843743bb7"
1107 | 
1108 | [[package]]
1109 | name = "endi"
1110 | version = "1.1.1"
1111 | source = "registry+https://github.com/rust-lang/crates.io-index"
1112 | checksum = "66b7e2430c6dff6a955451e2cfc438f09cea1965a9d6f87f7e3b90decc014099"
1113 | 
1114 | [[package]]
1115 | name = "enumflags2"
1116 | version = "0.7.12"
1117 | source = "registry+https://github.com/rust-lang/crates.io-index"
1118 | checksum = "1027f7680c853e056ebcec683615fb6fbbc07dbaa13b4d5d9442b146ded4ecef"
1119 | dependencies = [
1120 |  "enumflags2_derive",
1121 |  "serde",
1122 | ]
1123 | 
1124 | [[package]]
1125 | name = "enumflags2_derive"
1126 | version = "0.7.12"
1127 | source = "registry+https://github.com/rust-lang/crates.io-index"
1128 | checksum = "67c78a4d8fdf9953a5c9d458f9efe940fd97a0cab0941c075a813ac594733827"
1129 | dependencies = [
1130 |  "proc-macro2",
1131 |  "quote",
1132 |  "syn 2.0.119",
1133 | ]
1134 | 
1135 | [[package]]
1136 | name = "env_filter"
1137 | version = "0.1.4"
1138 | source = "registry+https://github.com/rust-lang/crates.io-index"
1139 | checksum = "1bf3c259d255ca70051b30e2e95b5446cdb8949ac4cd22c0d7fd634d89f568e2"
1140 | dependencies = [
1141 |  "log",
1142 |  "regex",
1143 | ]
1144 | 
1145 | [[package]]
1146 | name = "equivalent"
1147 | version = "1.0.3"
1148 | source = "registry+https://github.com/rust-lang/crates.io-index"
1149 | checksum = "00d174d5400e5e8fd687ad1049e2f578285fa914201b1af7e8b112a4546bd826"
1150 | 
1151 | [[package]]
1152 | name = "erased-serde"
1153 | version = "0.4.11"
1154 | source = "registry+https://github.com/rust-lang/crates.io-index"
1155 | checksum = "1e59b668157f32d3459d4bd634861a06ffa2503a461ca5f0916b9f0252605e66"
1156 | dependencies = [
1157 |  "serde",
1158 |  "serde_core",
1159 |  "typeid",
1160 | ]
1161 | 
1162 | [[package]]
1163 | name = "errno"
1164 | version = "0.3.15"
1165 | source = "registry+https://github.com/rust-lang/crates.io-index"
1166 | checksum = "e35d6e78f4cebb90e51d543db8fe41528851d6deeef6ef21ebd4bfdc1e784776"
1167 | dependencies = [
1168 |  "libc",
1169 |  "windows-sys 0.61.2",
1170 | ]
1171 | 
1172 | [[package]]
1173 | name = "etcetera"
1174 | version = "0.8.0"
1175 | source = "registry+https://github.com/rust-lang/crates.io-index"
1176 | checksum = "136d1b5283a1ab77bd9257427ffd09d8667ced0570b6f938942bc7568ed5b943"
1177 | dependencies = [
1178 |  "cfg-if",
1179 |  "home",
1180 |  "windows-sys 0.48.0",
1181 | ]
1182 | 
1183 | [[package]]
1184 | name = "event-listener"
1185 | version = "5.4.2"
1186 | source = "registry+https://github.com/rust-lang/crates.io-index"
1187 | checksum = "5a23add41df1562121a9393cb065eab5146a1242410f23a644851e90cfd669d2"
1188 | dependencies = [
1189 |  "parking",
1190 |  "pin-project-lite",
1191 | ]
1192 | 
1193 | [[package]]
1194 | name = "event-listener-strategy"
1195 | version = "0.5.4"
1196 | source = "registry+https://github.com/rust-lang/crates.io-index"
1197 | checksum = "8be9f3dfaaffdae2972880079a491a1a8bb7cbed0b8dd7a347f668b4150a3b93"
1198 | dependencies = [
1199 |  "event-listener",
1200 |  "pin-project-lite",
1201 | ]
1202 | 
1203 | [[package]]
1204 | name = "fastrand"
1205 | version = "2.5.0"
1206 | source = "registry+https://github.com/rust-lang/crates.io-index"
1207 | checksum = "da7c62ceae207dd37ea5b845da6a0696c799f85e97da1ab5b7910be3c1c80223"
1208 | 
1209 | [[package]]
1210 | name = "fdeflate"
1211 | version = "0.3.7"
1212 | source = "registry+https://github.com/rust-lang/crates.io-index"
1213 | checksum = "1e6853b52649d4ac5c0bd02320cddc5ba956bdb407c4b75a2c6b75bf51500f8c"
1214 | dependencies = [
1215 |  "simd-adler32",
1216 | ]
1217 | 
1218 | [[package]]
1219 | name = "fern"
1220 | version = "0.7.1"
1221 | source = "registry+https://github.com/rust-lang/crates.io-index"
1222 | checksum = "4316185f709b23713e41e3195f90edef7fb00c3ed4adc79769cf09cc762a3b29"
1223 | dependencies = [
1224 |  "log",
1225 | ]
1226 | 
1227 | [[package]]
1228 | name = "fiat-crypto"
1229 | version = "0.2.9"
1230 | source = "registry+https://github.com/rust-lang/crates.io-index"
1231 | checksum = "28dea519a9695b9977216879a3ebfddf92f1c08c05d984f8996aecd6ecdc811d"
1232 | 
1233 | [[package]]
1234 | name = "field-offset"
1235 | version = "0.3.6"
1236 | source = "registry+https://github.com/rust-lang/crates.io-index"
1237 | checksum = "38e2275cc4e4fc009b0669731a1e5ab7ebf11f469eaede2bab9309a5b4d6057f"
1238 | dependencies = [
1239 |  "memoffset",
1240 |  "rustc_version",
1241 | ]
1242 | 
1243 | [[package]]
1244 | name = "find-msvc-tools"
1245 | version = "0.1.18"
1246 | source = "registry+https://github.com/rust-lang/crates.io-index"
1247 | checksum = "4bdf85a5bc8b49a7a104626cda0d7687a65acf630529b5486b88f92a0d1160c1"
1248 | 
1249 | [[package]]
1250 | name = "flate2"
1251 | version = "1.1.11"
1252 | source = "registry+https://github.com/rust-lang/crates.io-index"
1253 | checksum = "626d4928326b646e70f65ed36fc7cf9f206bdb68a0019ee7c6b4709da4e084c4"
1254 | dependencies = [
1255 |  "crc32fast",
1256 |  "miniz_oxide 0.9.1",
1257 |  "zlib-rs",
1258 | ]
1259 | 
1260 | [[package]]
1261 | name = "flume"
1262 | version = "0.11.1"
1263 | source = "registry+https://github.com/rust-lang/crates.io-index"
1264 | checksum = "da0e4dd2a88388a1f4ccc7c9ce104604dab68d9f408dc34cd45823d5a9069095"
1265 | dependencies = [
1266 |  "futures-core",
1267 |  "futures-sink",
1268 |  "spin",
1269 | ]
1270 | 
1271 | [[package]]
1272 | name = "fnv"
1273 | version = "1.0.7"
1274 | source = "registry+https://github.com/rust-lang/crates.io-index"
1275 | checksum = "3f9eec918d3f24069decb9af1554cad7c880e2da24a9afd88aca000531ab82c1"
1276 | 
1277 | [[package]]
1278 | name = "foldhash"
1279 | version = "0.1.5"
1280 | source = "registry+https://github.com/rust-lang/crates.io-index"
1281 | checksum = "d9c4f5dac5e15c24eb999c26181a6ca40b39fe946cbe4c263c7209467bc83af2"
1282 | 
1283 | [[package]]
1284 | name = "foldhash"
1285 | version = "0.2.0"
1286 | source = "registry+https://github.com/rust-lang/crates.io-index"
1287 | checksum = "77ce24cb58228fbb8aa041425bb1050850ac19177686ea6e0f41a70416f56fdb"
1288 | 
1289 | [[package]]
1290 | name = "foreign-types"
1291 | version = "0.5.0"
1292 | source = "registry+https://github.com/rust-lang/crates.io-index"
1293 | checksum = "d737d9aa519fb7b749cbc3b962edcf310a8dd1f4b67c91c4f83975dbdd17d965"
1294 | dependencies = [
1295 |  "foreign-types-macros",
1296 |  "foreign-types-shared",
1297 | ]
1298 | 
1299 | [[package]]
1300 | name = "foreign-types-macros"
1301 | version = "0.2.4"
1302 | source = "registry+https://github.com/rust-lang/crates.io-index"
1303 | checksum = "ea5190182e6915eb873ddbc16e23b711b6eb1f9c00a0d0a3a91b5f6228475225"
1304 | dependencies = [
1305 |  "proc-macro2",
1306 |  "quote",
1307 |  "syn 3.0.10",
1308 | ]
1309 | 
1310 | [[package]]
1311 | name = "foreign-types-shared"
1312 | version = "0.3.1"
1313 | source = "registry+https://github.com/rust-lang/crates.io-index"
1314 | checksum = "aa9a19cbb55df58761df49b23516a86d432839add4af60fc256da840f66ed35b"
1315 | 
1316 | [[package]]
1317 | name = "form_urlencoded"
1318 | version = "1.2.3"
1319 | source = "registry+https://github.com/rust-lang/crates.io-index"
1320 | checksum = "afa489199eaffb1211795df1c6236ce1ad0d41a6fa45250add73e3b02420f06e"
1321 | dependencies = [
1322 |  "percent-encoding",
1323 | ]
1324 | 
1325 | [[package]]
1326 | name = "futures-channel"
1327 | version = "0.3.34"
1328 | source = "registry+https://github.com/rust-lang/crates.io-index"
1329 | checksum = "b1f9e3d69d39e4862ffed03ed071a76f9a13ba1d9109d355b0f0aa6b15e393c4"
1330 | dependencies = [
1331 |  "futures-core",
1332 |  "futures-sink",
1333 | ]
1334 | 
1335 | [[package]]
1336 | name = "futures-core"
1337 | version = "0.3.34"
1338 | source = "registry+https://github.com/rust-lang/crates.io-index"
1339 | checksum = "92d699e522242e69e3003b94ecc1f960f3a5e015aa7c5d7486e65ad01dd94f5e"
1340 | 
1341 | [[package]]
1342 | name = "futures-executor"
1343 | version = "0.3.34"
1344 | source = "registry+https://github.com/rust-lang/crates.io-index"
1345 | checksum = "031b47cf1a3c6cc8bc2fc76cd437f521619387907d469316e7c0bc278f1f5432"
1346 | dependencies = [
1347 |  "futures-core",
1348 |  "futures-task",
1349 |  "futures-util",
1350 | ]
1351 | 
1352 | [[package]]
1353 | name = "futures-intrusive"
1354 | version = "0.5.0"
1355 | source = "registry+https://github.com/rust-lang/crates.io-index"
1356 | checksum = "1d930c203dd0b6ff06e0201a4a2fe9149b43c684fd4420555b26d21b1a02956f"
1357 | dependencies = [
1358 |  "futures-core",
1359 |  "lock_api",
1360 |  "parking_lot",
1361 | ]
1362 | 
1363 | [[package]]
1364 | name = "futures-io"
1365 | version = "0.3.34"
1366 | source = "registry+https://github.com/rust-lang/crates.io-index"
1367 | checksum = "53c0fa8157de1303bfffdaa1cc2a673bfffb60102f76b0ef4441659124373fed"
1368 | 
1369 | [[package]]
1370 | name = "futures-lite"
1371 | version = "2.7.0"
1372 | source = "registry+https://github.com/rust-lang/crates.io-index"
1373 | checksum = "28aadd44bf60a243dd4f49b467a5ff30fee9e4dbaed326795d433ffa8a561730"
1374 | dependencies = [
1375 |  "fastrand",
1376 |  "futures-core",
1377 |  "futures-io",
1378 |  "parking",
1379 |  "pin-project-lite",
1380 | ]
1381 | 
1382 | [[package]]
1383 | name = "futures-macro"
1384 | version = "0.3.34"
1385 | source = "registry+https://github.com/rust-lang/crates.io-index"
1386 | checksum = "9fb9654ba8355388abeb8dcb4fc62f511300867002afc858860463bdd9fe0c44"
1387 | dependencies = [
1388 |  "proc-macro2",
1389 |  "quote",
1390 |  "syn 3.0.10",
1391 | ]
1392 | 
1393 | [[package]]
1394 | name = "futures-sink"
1395 | version = "0.3.34"
1396 | source = "registry+https://github.com/rust-lang/crates.io-index"
1397 | checksum = "1944426bf7d03f1d14f708785e4b33efd750b36d48a157b836b3efc15ede8e1d"
1398 | 
1399 | [[package]]
1400 | name = "futures-task"
1401 | version = "0.3.34"
1402 | source = "registry+https://github.com/rust-lang/crates.io-index"
1403 | checksum = "cd417de3d1d015fc3bfd2b1ea46dfc7bab72ef86f1cc7cc9c78e728b34a6d1fd"
1404 | 
1405 | [[package]]
1406 | name = "futures-util"
1407 | version = "0.3.34"
1408 | source = "registry+https://github.com/rust-lang/crates.io-index"
1409 | checksum = "0d50a92467f8ba5dd6e3ee5d4bd04d73ab2e4e1c44474a0674821dfce14b79bc"
1410 | dependencies = [
1411 |  "futures-core",
1412 |  "futures-io",
1413 |  "futures-macro",
1414 |  "futures-sink",
1415 |  "futures-task",
1416 |  "memchr",
1417 |  "pin-project-lite",
1418 |  "slab",
1419 | ]
1420 | 
1421 | [[package]]
1422 | name = "gdk"
1423 | version = "0.19.0"
1424 | source = "registry+https://github.com/rust-lang/crates.io-index"
1425 | checksum = "50b79a7fa8b0e9fe6c77118e48cc00a23eb41052c190434d9cda7746418efca6"
1426 | dependencies = [
1427 |  "cairo-rs",
1428 |  "gdk-pixbuf",
1429 |  "gdk-sys",
1430 |  "gio",
1431 |  "glib",
1432 |  "libc",
1433 |  "pango",
1434 | ]
1435 | 
1436 | [[package]]
1437 | name = "gdk-pixbuf"
1438 | version = "0.22.11"
1439 | source = "registry+https://github.com/rust-lang/crates.io-index"
1440 | checksum = "aabb44971913eb9f7bf6747f6e88889386007d8ce8cfd1ca2735751b664e7079"
1441 | dependencies = [
1442 |  "gdk-pixbuf-sys",
1443 |  "gio",
1444 |  "glib",
1445 |  "libc",
1446 | ]
1447 | 
1448 | [[package]]
1449 | name = "gdk-pixbuf-sys"
1450 | version = "0.22.9"
1451 | source = "registry+https://github.com/rust-lang/crates.io-index"
1452 | checksum = "9d5209294ba3775f9b650bf78bfadeba4332089f2329b3e2f6ce0a4957a45bff"
1453 | dependencies = [
1454 |  "gio-sys",
1455 |  "glib-sys",
1456 |  "gobject-sys",
1457 |  "libc",
1458 |  "system-deps 9.0.1",
1459 | ]
1460 | 
1461 | [[package]]
1462 | name = "gdk-sys"
1463 | version = "0.19.0"
1464 | source = "registry+https://github.com/rust-lang/crates.io-index"
1465 | checksum = "463ac2e2f204918dcaeb3c34810bd7fe94448d2b8d4fa13a5ab45a4fc3e88e50"
1466 | dependencies = [
1467 |  "cairo-sys-rs",
1468 |  "gdk-pixbuf-sys",
1469 |  "gio-sys",
1470 |  "glib-sys",
1471 |  "gobject-sys",
1472 |  "libc",
1473 |  "pango-sys",
1474 |  "pkg-config",
1475 |  "system-deps 9.0.1",
1476 | ]
1477 | 
1478 | [[package]]
1479 | name = "gdkwayland-sys"
1480 | version = "0.19.0"
1481 | source = "registry+https://github.com/rust-lang/crates.io-index"
1482 | checksum = "82559ece0c0952519a3513ecd90638e5db59e00c851f1d3ea05ac7ff2a46942e"
1483 | dependencies = [
1484 |  "gdk-sys",
1485 |  "glib-sys",
1486 |  "gobject-sys",
1487 |  "libc",
1488 |  "pkg-config",
1489 |  "system-deps 9.0.1",
1490 | ]
1491 | 
1492 | [[package]]
1493 | name = "gdkx11"
1494 | version = "0.19.0"
1495 | source = "registry+https://github.com/rust-lang/crates.io-index"
1496 | checksum = "bad7a698a74652ddba8dc348f9933f6f209fbcf3ab318f2c1fd72c6b2fa99505"
1497 | dependencies = [
1498 |  "gdk",
1499 |  "gdkx11-sys",
1500 |  "gio",
1501 |  "glib",
1502 |  "libc",
1503 |  "x11",
1504 | ]
1505 | 
1506 | [[package]]
1507 | name = "gdkx11-sys"
1508 | version = "0.19.0"
1509 | source = "registry+https://github.com/rust-lang/crates.io-index"
1510 | checksum = "a103facf2056ce28125a49501f98beb01d1e3c9477257a8e05cfc5d3d677709e"
1511 | dependencies = [
1512 |  "cairo-sys-rs",
1513 |  "gdk-sys",
1514 |  "glib-sys",
1515 |  "libc",
1516 |  "system-deps 9.0.1",
1517 |  "x11",
1518 | ]
1519 | 
1520 | [[package]]
1521 | name = "generic-array"
1522 | version = "0.14.7"
1523 | source = "registry+https://github.com/rust-lang/crates.io-index"
1524 | checksum = "85649ca51fd72272d7821adaf274ad91c288277713d9c18820d8499a7ff69e9a"
1525 | dependencies = [
1526 |  "typenum",
1527 |  "version_check",
1528 | ]
1529 | 
1530 | [[package]]
1531 | name = "getrandom"
1532 | version = "0.2.17"
1533 | source = "registry+https://github.com/rust-lang/crates.io-index"
1534 | checksum = "ff2abc00be7fca6ebc474524697ae276ad847ad0a6b3faa4bcb027e9a4614ad0"
1535 | dependencies = [
1536 |  "cfg-if",
1537 |  "js-sys",
1538 |  "libc",
1539 |  "wasi",
1540 |  "wasm-bindgen",
1541 | ]
1542 | 
1543 | [[package]]
1544 | name = "getrandom"
1545 | version = "0.3.4"
1546 | source = "registry+https://github.com/rust-lang/crates.io-index"
1547 | checksum = "899def5c37c4fd7b2664648c28120ecec138e4d395b459e5ca34f9cce2dd77fd"
1548 | dependencies = [
1549 |  "cfg-if",
1550 |  "libc",
1551 |  "r-efi 5.3.0",
1552 |  "wasip2",
1553 | ]
1554 | 
1555 | [[package]]
1556 | name = "getrandom"
1557 | version = "0.4.4"
1558 | source = "registry+https://github.com/rust-lang/crates.io-index"
1559 | checksum = "5f75376cdd048a779756122d303fbc591883b726d51683b0d6f681990d188f3f"
1560 | dependencies = [
1561 |  "cfg-if",
1562 |  "js-sys",
1563 |  "libc",
1564 |  "r-efi 7.2.0",
1565 |  "rand_core 0.10.1",
1566 |  "wasm-bindgen",
1567 | ]
1568 | 
1569 | [[package]]
1570 | name = "gio"
1571 | version = "0.22.11"
1572 | source = "registry+https://github.com/rust-lang/crates.io-index"
1573 | checksum = "536990682bab3b8bf68a78d298ccae69702a114290b096edf2bec6eb2e4013b3"
1574 | dependencies = [
1575 |  "futures-channel",
1576 |  "futures-core",
1577 |  "futures-io",
1578 |  "futures-util",
1579 |  "gio-sys",
1580 |  "glib",
1581 |  "libc",
1582 |  "pin-project-lite",
1583 |  "smallvec",
1584 | ]
1585 | 
1586 | [[package]]
1587 | name = "gio-sys"
1588 | version = "0.22.11"
1589 | source = "registry+https://github.com/rust-lang/crates.io-index"
1590 | checksum = "b9c253490f9a475047f109bf6ccb68c407e9d186b7bfab01849188f4e669e669"
1591 | dependencies = [
1592 |  "glib-sys",
1593 |  "gobject-sys",
1594 |  "libc",
1595 |  "system-deps 9.0.1",
1596 |  "windows-sys 0.61.2",
1597 | ]
1598 | 
1599 | [[package]]
1600 | name = "glib"
1601 | version = "0.22.11"
1602 | source = "registry+https://github.com/rust-lang/crates.io-index"
1603 | checksum = "c9c4cbf1972a07741ae5ce9b23a582a90efc69745fc713f8b037b8d962f604da"
1604 | dependencies = [
1605 |  "bitflags 2.13.2",
1606 |  "futures-channel",
1607 |  "futures-core",
1608 |  "futures-executor",
1609 |  "futures-task",
1610 |  "futures-util",
1611 |  "gio-sys",
1612 |  "glib-macros",
1613 |  "glib-sys",
1614 |  "gobject-sys",
1615 |  "libc",
1616 |  "memchr",
1617 |  "smallvec",
1618 | ]
1619 | 
1620 | [[package]]
1621 | name = "glib-macros"
1622 | version = "0.22.11"
1623 | source = "registry+https://github.com/rust-lang/crates.io-index"
1624 | checksum = "d4014e54e2049108c93cf278b64e89f490849402e09b455a25dfa2098cc35093"
1625 | dependencies = [
1626 |  "heck",
1627 |  "proc-macro2",
1628 |  "quote",
1629 |  "syn 3.0.10",
1630 | ]
1631 | 
1632 | [[package]]
1633 | name = "glib-sys"
1634 | version = "0.22.11"
1635 | source = "registry+https://github.com/rust-lang/crates.io-index"
1636 | checksum = "8b01e8b94529c2698b98f765b887f1e001b76195c1e25d1139aa9336019e745d"
1637 | dependencies = [
1638 |  "libc",
1639 |  "system-deps 9.0.1",
1640 | ]
1641 | 
1642 | [[package]]
1643 | name = "glob"
1644 | version = "0.3.4"
1645 | source = "registry+https://github.com/rust-lang/crates.io-index"
1646 | checksum = "e4eba85ea1d0a966a983acd07deee566e67395d2d96b6fb39e62b5a833f1eb0b"
1647 | 
1648 | [[package]]
1649 | name = "gobject-sys"
1650 | version = "0.22.9"
1651 | source = "registry+https://github.com/rust-lang/crates.io-index"
1652 | checksum = "07595c9ba696bd9819cb6a8df39f08078f3dd679508fe052dd558492c2053834"
1653 | dependencies = [
1654 |  "glib-sys",
1655 |  "libc",
1656 |  "system-deps 9.0.1",
1657 | ]
1658 | 
1659 | [[package]]
1660 | name = "gtk"
1661 | version = "0.19.0"
1662 | source = "registry+https://github.com/rust-lang/crates.io-index"
1663 | checksum = "a86cafafc177054a1d555a0b302044d2b5f82e1c1e23d152a7ba252dc6bfced0"
1664 | dependencies = [
1665 |  "atk",
1666 |  "cairo-rs",
1667 |  "field-offset",
1668 |  "futures-channel",
1669 |  "gdk",
1670 |  "gdk-pixbuf",
1671 |  "gio",
1672 |  "glib",
1673 |  "gtk-sys",
1674 |  "gtk3-macros",
1675 |  "libc",
1676 |  "pango",
1677 |  "pkg-config",
1678 | ]
1679 | 
1680 | [[package]]
1681 | name = "gtk-sys"
1682 | version = "0.19.0"
1683 | source = "registry+https://github.com/rust-lang/crates.io-index"
1684 | checksum = "a0e6f055c4a2ce6598b32373595b0c9985f1c7cc448afe4f09fee33fb738b488"
1685 | dependencies = [
1686 |  "atk-sys",
1687 |  "cairo-sys-rs",
1688 |  "gdk-pixbuf-sys",
1689 |  "gdk-sys",
1690 |  "gio-sys",
1691 |  "glib-sys",
1692 |  "gobject-sys",
1693 |  "libc",
1694 |  "pango-sys",
1695 |  "system-deps 9.0.1",
1696 | ]
1697 | 
1698 | [[package]]
1699 | name = "gtk3-macros"
1700 | version = "0.19.0"
1701 | source = "registry+https://github.com/rust-lang/crates.io-index"
1702 | checksum = "5fcce21fcb0c4c4fc48bab8d4eee5aacdb361f85d234756430e6e793bd3d95cf"
1703 | dependencies = [
1704 |  "proc-macro-crate",
1705 |  "proc-macro2",
1706 |  "quote",
1707 |  "syn 3.0.10",
1708 | ]
1709 | 
1710 | [[package]]
1711 | name = "hashbrown"
1712 | version = "0.12.3"
1713 | source = "registry+https://github.com/rust-lang/crates.io-index"
1714 | checksum = "8a9ee70c43aaf417c914396645a0fa852624801b24ebb7ae78fe8272889ac888"
1715 | 
1716 | [[package]]
1717 | name = "hashbrown"
1718 | version = "0.15.5"
1719 | source = "registry+https://github.com/rust-lang/crates.io-index"
1720 | checksum = "9229cfe53dfd69f0609a49f65461bd93001ea1ef889cd5529dd176593f5338a1"
1721 | dependencies = [
1722 |  "allocator-api2",
1723 |  "equivalent",
1724 |  "foldhash 0.1.5",
1725 | ]
1726 | 
1727 | [[package]]
1728 | name = "hashbrown"
1729 | version = "0.17.2"
1730 | source = "registry+https://github.com/rust-lang/crates.io-index"
1731 | checksum = "735eaa21a6a5ffb2e84362faaeb90c05ba8e19797ca30428478cb6ea3a4921bc"
1732 | 
1733 | [[package]]
1734 | name = "hashlink"
1735 | version = "0.10.0"
1736 | source = "registry+https://github.com/rust-lang/crates.io-index"
1737 | checksum = "7382cf6263419f2d8df38c55d7da83da5c18aef87fc7a7fc1fb1e344edfe14c1"
1738 | dependencies = [
1739 |  "hashbrown 0.15.5",
1740 | ]
1741 | 
1742 | [[package]]
1743 | name = "heck"
1744 | version = "0.5.0"
1745 | source = "registry+https://github.com/rust-lang/crates.io-index"
1746 | checksum = "2304e00983f87ffb38b55b444b5e3b60a884b5d30c0fca7d82fe33449bbe55ea"
1747 | 
1748 | [[package]]
1749 | name = "hermit-abi"
1750 | version = "0.5.3"
1751 | source = "registry+https://github.com/rust-lang/crates.io-index"
1752 | checksum = "e17592d60ebacc7d5e169f4663c5f84f9161cc90328abcfe8456f41e4dfcb284"
1753 | 
1754 | [[package]]
1755 | name = "hex"
1756 | version = "0.4.3"
1757 | source = "registry+https://github.com/rust-lang/crates.io-index"
1758 | checksum = "7f24254aa9a54b5c858eaee2f5bccdb46aaf0e486a595ed5fd8f86ba55232a70"
1759 | 
1760 | [[package]]
1761 | name = "hkdf"
1762 | version = "0.12.4"
1763 | source = "registry+https://github.com/rust-lang/crates.io-index"
1764 | checksum = "7b5f8eb2ad728638ea2c7d47a21db23b7b58a72ed6a38256b8a1849f15fbbdf7"
1765 | dependencies = [
1766 |  "hmac",
1767 | ]
1768 | 
1769 | [[package]]
1770 | name = "hmac"
1771 | version = "0.12.1"
1772 | source = "registry+https://github.com/rust-lang/crates.io-index"
1773 | checksum = "6c49c37c09c17a53d937dfbb742eb3a961d65a994e6bcdcf37e7399d0cc8ab5e"
1774 | dependencies = [
1775 |  "digest 0.10.7",
1776 | ]
1777 | 
1778 | [[package]]
1779 | name = "home"
1780 | version = "0.5.12"
1781 | source = "registry+https://github.com/rust-lang/crates.io-index"
1782 | checksum = "cc627f471c528ff0c4a49e1d5e60450c8f6461dd6d10ba9dcd3a61d3dff7728d"
1783 | dependencies = [
1784 |  "windows-sys 0.61.2",
1785 | ]
1786 | 
1787 | [[package]]
1788 | name = "html5ever"
1789 | version = "0.40.1"
1790 | source = "registry+https://github.com/rust-lang/crates.io-index"
1791 | checksum = "456a1a377e608e555d22ddab27ac0114bc7a7b4199078108e34c2aeae6c9b130"
1792 | dependencies = [
1793 |  "log",
1794 |  "markup5ever",
1795 |  "memchr",
1796 | ]
1797 | 
1798 | [[package]]
1799 | name = "http"
1800 | version = "1.6.0"
1801 | source = "registry+https://github.com/rust-lang/crates.io-index"
1802 | checksum = "a07dc2d082802d1782faa5b3c8ac252f3a4fc89f51e76c3f37dc2d1a5b857c05"
1803 | dependencies = [
1804 |  "bytes",
1805 |  "itoa",
1806 | ]
1807 | 
1808 | [[package]]
1809 | name = "http-body"
1810 | version = "1.1.0"
1811 | source = "registry+https://github.com/rust-lang/crates.io-index"
1812 | checksum = "ca2a8f2913ee65f60facd6a5905613afaa448497a0230cc41ce022d93290bc2c"
1813 | dependencies = [
1814 |  "bytes",
1815 |  "http",
1816 | ]
1817 | 
1818 | [[package]]
1819 | name = "http-body-util"
1820 | version = "0.1.5"
1821 | source = "registry+https://github.com/rust-lang/crates.io-index"
1822 | checksum = "23169fe34a5fbcdd3f3862e78fb9b6fccd5f02a6dc6f732547005d45631ce71c"
1823 | dependencies = [
1824 |  "bytes",
1825 |  "futures-core",
1826 |  "http",
1827 |  "http-body",
1828 |  "pin-project-lite",
1829 | ]
1830 | 
1831 | [[package]]
1832 | name = "http-range"
1833 | version = "0.1.6"
1834 | source = "registry+https://github.com/rust-lang/crates.io-index"
1835 | checksum = "2149c4b4b83390c71fab669730347d578ec6bdf759f2160c581ad8b8819733b4"
1836 | 
1837 | [[package]]
1838 | name = "httparse"
1839 | version = "1.10.1"
1840 | source = "registry+https://github.com/rust-lang/crates.io-index"
1841 | checksum = "6dbf3de79e51f3d586ab4cb9d5c3e2c14aa28ed23d180cf89b4df0454a69cc87"
1842 | 
1843 | [[package]]
1844 | name = "hybrid-array"
1845 | version = "0.4.16"
1846 | source = "registry+https://github.com/rust-lang/crates.io-index"
1847 | checksum = "bddab54b28b8a2c2c8b5c976a5a325b3f166910cf5b0f64f0a415e9317072a89"
1848 | dependencies = [
1849 |  "typenum",
1850 | ]
1851 | 
1852 | [[package]]
1853 | name = "hyper"
1854 | version = "1.13.1"
1855 | source = "registry+https://github.com/rust-lang/crates.io-index"
1856 | checksum = "0b4103e2402359816f712c8d94e2258d6a1af36030e67bdec27448b22526eb0c"
1857 | dependencies = [
1858 |  "atomic-waker",
1859 |  "bytes",
1860 |  "futures-core",
1861 |  "http",
1862 |  "http-body",
1863 |  "httparse",
1864 |  "itoa",
1865 |  "pin-project-lite",
1866 |  "smallvec",
1867 |  "tokio",
1868 |  "want",
1869 | ]
1870 | 
1871 | [[package]]
1872 | name = "hyper-rustls"
1873 | version = "0.27.10"
1874 | source = "registry+https://github.com/rust-lang/crates.io-index"
1875 | checksum = "dfa8e654703247911e29c23fbeaa261834bd9bb74efba2f9acddc37bfb127f53"
1876 | dependencies = [
1877 |  "http",
1878 |  "hyper",
1879 |  "hyper-util",
1880 |  "rustls",
1881 |  "tokio",
1882 |  "tokio-rustls",
1883 |  "tower-service",
1884 |  "webpki-roots",
1885 | ]
1886 | 
1887 | [[package]]
1888 | name = "hyper-util"
1889 | version = "0.1.22"
1890 | source = "registry+https://github.com/rust-lang/crates.io-index"
1891 | checksum = "94af64f0498600fb68aac31ebe9a148489f3f12b989fc22072be2b82368e268a"
1892 | dependencies = [
1893 |  "base64 0.23.1",
1894 |  "bytes",
1895 |  "futures-channel",
1896 |  "futures-util",
1897 |  "http",
1898 |  "http-body",
1899 |  "httparse",
1900 |  "hyper",
1901 |  "ipnet",
1902 |  "libc",
1903 |  "percent-encoding",
1904 |  "pin-project-lite",
1905 |  "socket2",
1906 |  "sync_wrapper",
1907 |  "tokio",
1908 |  "tower-service",
1909 |  "tracing",
1910 | ]
1911 | 
1912 | [[package]]
1913 | name = "iana-time-zone"
1914 | version = "0.1.65"
1915 | source = "registry+https://github.com/rust-lang/crates.io-index"
1916 | checksum = "e31bc9ad994ba00e440a8aa5c9ef0ec67d5cb5e5cb0cc7f8b744a35b389cc470"
1917 | dependencies = [
1918 |  "android_system_properties",
1919 |  "core-foundation-sys",
1920 |  "iana-time-zone-haiku",
1921 |  "js-sys",
1922 |  "log",
1923 |  "wasm-bindgen",
1924 |  "windows-core",
1925 | ]
1926 | 
1927 | [[package]]
1928 | name = "iana-time-zone-haiku"
1929 | version = "0.1.2"
1930 | source = "registry+https://github.com/rust-lang/crates.io-index"
1931 | checksum = "f31827a206f56af32e590ba56d5d2d085f558508192593743f16b2306495269f"
1932 | dependencies = [
1933 |  "cc",
1934 | ]
1935 | 
1936 | [[package]]
1937 | name = "ico"
1938 | version = "0.6.0"
1939 | source = "registry+https://github.com/rust-lang/crates.io-index"
1940 | checksum = "d75e94d66081e4d8dcd098bd8dc5254800fea14a26389b298410158d834de167"
1941 | dependencies = [
1942 |  "byteorder",
1943 |  "png",
1944 | ]
1945 | 
1946 | [[package]]
1947 | name = "icu_collections"
1948 | version = "2.4.0"
1949 | source = "registry+https://github.com/rust-lang/crates.io-index"
1950 | checksum = "fe090a42a0d3140fed8c63263ed1fecc02422cb2f4bfe55cd8de2de1b8e105dd"
1951 | dependencies = [
1952 |  "displaydoc",
1953 |  "potential_utf",
1954 |  "utf8_iter",
1955 |  "yoke",
1956 |  "zerofrom",
1957 |  "zerovec",
1958 | ]
1959 | 
1960 | [[package]]
1961 | name = "icu_locale_core"
1962 | version = "2.4.0"
1963 | source = "registry+https://github.com/rust-lang/crates.io-index"
1964 | checksum = "25d29b57c17c6528d0dc4c2141cfa2d08200465acb537a3909c8b9b8a4a984c0"
1965 | dependencies = [
1966 |  "displaydoc",
1967 |  "litemap",
1968 |  "tinystr",
1969 |  "writeable",
1970 |  "zerovec",
1971 | ]
1972 | 
1973 | [[package]]
1974 | name = "icu_normalizer"
1975 | version = "2.4.0"
1976 | source = "registry+https://github.com/rust-lang/crates.io-index"
1977 | checksum = "404a3b8c486f205c87fe7f23ab6894d84a4ad76d6e4671ae1981ba7def87c599"
1978 | dependencies = [
1979 |  "icu_collections",
1980 |  "icu_normalizer_data",
1981 |  "icu_properties",
1982 |  "icu_provider",
1983 |  "smallvec",
1984 |  "zerovec",
1985 | ]
1986 | 
1987 | [[package]]
1988 | name = "icu_normalizer_data"
1989 | version = "2.4.0"
1990 | source = "registry+https://github.com/rust-lang/crates.io-index"
1991 | checksum = "20f0088bfb7441f7a37fa0c9e20cb1e9cba1cac6b9ce8cd2a6dc44294f8e8cbc"
1992 | 
1993 | [[package]]
1994 | name = "icu_properties"
1995 | version = "2.4.0"
1996 | source = "registry+https://github.com/rust-lang/crates.io-index"
1997 | checksum = "2ea83d991c56158f7cf898bf86436c1dfe7c07ee82fe88951f2695c9f37a379f"
1998 | dependencies = [
1999 |  "displaydoc",
2000 |  "icu_collections",
2001 |  "icu_locale_core",
2002 |  "icu_properties_data",
2003 |  "icu_provider",
2004 |  "zerotrie",
2005 |  "zerovec",
2006 | ]
2007 | 
2008 | [[package]]
2009 | name = "icu_properties_data"
2010 | version = "2.4.0"
2011 | source = "registry+https://github.com/rust-lang/crates.io-index"
2012 | checksum = "b98f29af82d02b163fe50161388350e743bb3107cc8e8c2f7314cb505faddfcf"
2013 | 
2014 | [[package]]
2015 | name = "icu_provider"
2016 | version = "2.4.0"
2017 | source = "registry+https://github.com/rust-lang/crates.io-index"
2018 | checksum = "413099315636c588ee8f011190b329b971a09a8fae9d157e01dcae8379468514"
2019 | dependencies = [
2020 |  "displaydoc",
2021 |  "icu_locale_core",
2022 |  "writeable",
2023 |  "yoke",
2024 |  "zerofrom",
2025 |  "zerotrie",
2026 |  "zerovec",
2027 | ]
2028 | 
2029 | [[package]]
2030 | name = "ident_case"
2031 | version = "1.0.1"
2032 | source = "registry+https://github.com/rust-lang/crates.io-index"
2033 | checksum = "b9e0384b61958566e926dc50660321d12159025e767c18e043daf26b70104c39"
2034 | 
2035 | [[package]]
2036 | name = "idna"
2037 | version = "1.1.0"
2038 | source = "registry+https://github.com/rust-lang/crates.io-index"
2039 | checksum = "3b0875f23caa03898994f6ddc501886a45c7d3d62d04d2d90788d47be1b1e4de"
2040 | dependencies = [
2041 |  "idna_adapter",
2042 |  "smallvec",
2043 |  "utf8_iter",
2044 | ]
2045 | 
2046 | [[package]]
2047 | name = "idna_adapter"
2048 | version = "1.2.2"
2049 | source = "registry+https://github.com/rust-lang/crates.io-index"
2050 | checksum = "cb68373c0d6620ef8105e855e7745e18b0d00d3bdb07fb532e434244cdb9a714"
2051 | dependencies = [
2052 |  "icu_normalizer",
2053 |  "icu_properties",
2054 | ]
2055 | 
2056 | [[package]]
2057 | name = "indexmap"
2058 | version = "1.9.3"
2059 | source = "registry+https://github.com/rust-lang/crates.io-index"
2060 | checksum = "bd070e393353796e801d209ad339e89596eb4c8d430d18ede6a1cced8fafbd99"
2061 | dependencies = [
2062 |  "autocfg",
2063 |  "hashbrown 0.12.3",
2064 |  "serde",
2065 | ]
2066 | 
2067 | [[package]]
2068 | name = "indexmap"
2069 | version = "2.14.2"
2070 | source = "registry+https://github.com/rust-lang/crates.io-index"
2071 | checksum = "cc4e190f5d26ca7051642629da2c52fc03bde85a03197c99408dcd291734c855"
2072 | dependencies = [
2073 |  "equivalent",
2074 |  "hashbrown 0.17.2",
2075 |  "serde",
2076 |  "serde_core",
2077 | ]
2078 | 
2079 | [[package]]
2080 | name = "infer"
2081 | version = "0.22.0"
2082 | source = "registry+https://github.com/rust-lang/crates.io-index"
2083 | checksum = "f4200d433cbd5178df7797c9c2e75b348b728e39631cf14520d1e2fc424201f4"
2084 | dependencies = [
2085 |  "cfb",
2086 | ]
2087 | 
2088 | [[package]]
2089 | name = "io-kit-sys"
2090 | version = "0.4.1"
2091 | source = "registry+https://github.com/rust-lang/crates.io-index"
2092 | checksum = "617ee6cf8e3f66f3b4ea67a4058564628cde41901316e19f559e14c7c72c5e7b"
2093 | dependencies = [
2094 |  "core-foundation-sys",
2095 |  "mach2",
2096 | ]
2097 | 
2098 | [[package]]
2099 | name = "ipnet"
2100 | version = "2.12.3"
2101 | source = "registry+https://github.com/rust-lang/crates.io-index"
2102 | checksum = "007d6e6b91097094791302ccc6cd0588e0700ddac5c6829035bcd71eff4dc433"
2103 | 
2104 | [[package]]
2105 | name = "is-docker"
2106 | version = "0.2.0"
2107 | source = "registry+https://github.com/rust-lang/crates.io-index"
2108 | checksum = "928bae27f42bc99b60d9ac7334e3a21d10ad8f1835a4e12ec3ec0464765ed1b3"
2109 | dependencies = [
2110 |  "once_cell",
2111 | ]
2112 | 
2113 | [[package]]
2114 | name = "is-wsl"
2115 | version = "0.4.0"
2116 | source = "registry+https://github.com/rust-lang/crates.io-index"
2117 | checksum = "173609498df190136aa7dea1a91db051746d339e18476eed5ca40521f02d7aa5"
2118 | dependencies = [
2119 |  "is-docker",
2120 |  "once_cell",
2121 | ]
2122 | 
2123 | [[package]]
2124 | name = "itoa"
2125 | version = "1.0.19"
2126 | source = "registry+https://github.com/rust-lang/crates.io-index"
2127 | checksum = "3bd1574e617a9a6c1f8f8181bd7e841e1f20e4277607ef28945765188d6284d4"
2128 | 
2129 | [[package]]
2130 | name = "javascriptcore-rs"
2131 | version = "2.1.0"
2132 | source = "registry+https://github.com/rust-lang/crates.io-index"
2133 | checksum = "7481d6ae0ba570cd25ac36481911395bb00715859d520da3444ad77c08762baa"
2134 | dependencies = [
2135 |  "bitflags 2.13.2",
2136 |  "glib",
2137 |  "javascriptcore-rs-sys",
2138 | ]
2139 | 
2140 | [[package]]
2141 | name = "javascriptcore-rs-sys"
2142 | version = "2.1.0"
2143 | source = "registry+https://github.com/rust-lang/crates.io-index"
2144 | checksum = "a6d0ad3598dd4db3a85224e1447764b62f3762c9298892474a2cf3ccd1cd11ff"
2145 | dependencies = [
2146 |  "glib-sys",
2147 |  "gobject-sys",
2148 |  "libc",
2149 |  "system-deps 9.0.1",
2150 | ]
2151 | 
2152 | [[package]]
2153 | name = "jiff"
2154 | version = "0.2.46"
2155 | source = "registry+https://github.com/rust-lang/crates.io-index"
2156 | checksum = "175dc66334db3b9ab9985bf8b61cfed50dc16d20964bb47f9e479adcae984a7f"
2157 | dependencies = [
2158 |  "jiff-core 0.1.8",
2159 |  "jiff-static 0.2.46",
2160 |  "jiff-tzdb-platform 0.1.3",
2161 |  "log",
2162 |  "portable-atomic",
2163 |  "portable-atomic-util",
2164 |  "serde_core",
2165 |  "windows-link 0.2.1",
2166 | ]
2167 | 
2168 | [[package]]
2169 | name = "jiff"
2170 | version = "1.1.1"
2171 | source = "registry+https://github.com/rust-lang/crates.io-index"
2172 | checksum = "9d5393684dfd5427b4d4082e58d89fcbf1d7ed781ccb099fa4abd2274a77c2ec"
2173 | dependencies = [
2174 |  "jiff-core 1.1.1",
2175 |  "jiff-static 1.1.1",
2176 |  "jiff-tzdb-platform 1.0.0",
2177 |  "log",
2178 |  "portable-atomic",
2179 |  "portable-atomic-util",
2180 |  "serde_core",
2181 |  "windows-link 0.2.1",
2182 | ]
2183 | 
2184 | [[package]]
2185 | name = "jiff-core"
2186 | version = "0.1.8"
2187 | source = "registry+https://github.com/rust-lang/crates.io-index"
2188 | checksum = "e599b80292e597019b8b3e392de3f4bea2959ddfb8c7dff60e035e9e311a2c1b"
2189 | dependencies = [
2190 |  "log",
2191 | ]
2192 | 
2193 | [[package]]
2194 | name = "jiff-core"
2195 | version = "1.1.1"
2196 | source = "registry+https://github.com/rust-lang/crates.io-index"
2197 | checksum = "b1f918f02a7e79250969f68b51dd20caaf737427f9d48d66067690338cbce62c"
2198 | dependencies = [
2199 |  "log",
2200 | ]
2201 | 
2202 | [[package]]
2203 | name = "jiff-static"
2204 | version = "0.2.46"
2205 | source = "registry+https://github.com/rust-lang/crates.io-index"
2206 | checksum = "c7b1af7547d47354bc438d797e3854601bde8f8d185780c5ba4ab27afa54f1ba"
2207 | dependencies = [
2208 |  "jiff-core 0.1.8",
2209 |  "proc-macro2",
2210 |  "quote",
2211 |  "syn 2.0.119",
2212 | ]
2213 | 
2214 | [[package]]
2215 | name = "jiff-static"
2216 | version = "1.1.1"
2217 | source = "registry+https://github.com/rust-lang/crates.io-index"
2218 | checksum = "b59343d353d716f83000dd6cb7aad197cdb44001e4ada78d71f93d4e57bb851b"
2219 | dependencies = [
2220 |  "jiff-core 1.1.1",
2221 |  "proc-macro2",
2222 |  "quote",
2223 |  "syn 3.0.10",
2224 | ]
2225 | 
2226 | [[package]]
2227 | name = "jiff-tzdb"
2228 | version = "0.1.10"
2229 | source = "registry+https://github.com/rust-lang/crates.io-index"
2230 | checksum = "0980fca2cc272465bd60e82397607ba9f33add9e48defd77923301bbd03808f2"
2231 | 
2232 | [[package]]
2233 | name = "jiff-tzdb"
2234 | version = "1.0.0"
2235 | source = "registry+https://github.com/rust-lang/crates.io-index"
2236 | checksum = "12e71a1b68a875a44a33bb7a1dd84392cb77145a3367a552a3cfe6a4f5cf3afc"
2237 | 
2238 | [[package]]
2239 | name = "jiff-tzdb-platform"
2240 | version = "0.1.3"
2241 | source = "registry+https://github.com/rust-lang/crates.io-index"
2242 | checksum = "875a5a69ac2bab1a891711cf5eccbec1ce0341ea805560dcd90b7a2e925132e8"
2243 | dependencies = [
2244 |  "jiff-tzdb 0.1.10",
2245 | ]
2246 | 
2247 | [[package]]
2248 | name = "jiff-tzdb-platform"
2249 | version = "1.0.0"
2250 | source = "registry+https://github.com/rust-lang/crates.io-index"
2251 | checksum = "dc65b284afcfa8f6cf189c7274c805505314a7ab975c60e1f548bff56525420e"
2252 | dependencies = [
2253 |  "jiff-tzdb 1.0.0",
2254 | ]
2255 | 
2256 | [[package]]
2257 | name = "jni"
2258 | version = "0.21.1"
2259 | source = "registry+https://github.com/rust-lang/crates.io-index"
2260 | checksum = "1a87aa2bb7d2af34197c04845522473242e1aa17c12f4935d5856491a7fb8c97"
2261 | dependencies = [
2262 |  "cesu8",
2263 |  "cfg-if",
2264 |  "combine",
2265 |  "jni-sys 0.3.1",
2266 |  "log",
2267 |  "thiserror 1.0.69",
2268 |  "walkdir",
2269 |  "windows-sys 0.45.0",
2270 | ]
2271 | 
2272 | [[package]]
2273 | name = "jni-sys"
2274 | version = "0.3.1"
2275 | source = "registry+https://github.com/rust-lang/crates.io-index"
2276 | checksum = "41a652e1f9b6e0275df1f15b32661cf0d4b78d4d87ddec5e0c3c20f097433258"
2277 | dependencies = [
2278 |  "jni-sys 0.4.1",
2279 | ]
2280 | 
2281 | [[package]]
2282 | name = "jni-sys"
2283 | version = "0.4.1"
2284 | source = "registry+https://github.com/rust-lang/crates.io-index"
2285 | checksum = "c6377a88cb3910bee9b0fa88d4f42e1d2da8e79915598f65fb0c7ee14c878af2"
2286 | dependencies = [
2287 |  "jni-sys-macros",
2288 | ]
2289 | 
2290 | [[package]]
2291 | name = "jni-sys-macros"
2292 | version = "0.4.1"
2293 | source = "registry+https://github.com/rust-lang/crates.io-index"
2294 | checksum = "38c0b942f458fe50cdac086d2f946512305e5631e720728f2a61aabcd47a6264"
2295 | dependencies = [
2296 |  "quote",
2297 |  "syn 2.0.119",
2298 | ]
2299 | 
2300 | [[package]]
2301 | name = "js-sys"
2302 | version = "0.3.107"
2303 | source = "registry+https://github.com/rust-lang/crates.io-index"
2304 | checksum = "8dc09d2154098bbf4ef54eab6b117a3c24cbbffe94046b16ee6d6d4510584d3a"
2305 | dependencies = [
2306 |  "cfg-if",
2307 |  "futures-util",
2308 |  "wasm-bindgen",
2309 | ]
2310 | 
2311 | [[package]]
2312 | name = "json-patch"
2313 | version = "5.0.0"
2314 | source = "registry+https://github.com/rust-lang/crates.io-index"
2315 | checksum = "aa295c8f71b9bad32d060e0e145f96dcba0cc6c6171e129646140d1c96b05617"
2316 | dependencies = [
2317 |  "jsonptr",
2318 |  "serde",
2319 |  "serde_json",
2320 |  "thiserror 2.0.21",
2321 | ]
2322 | 
2323 | [[package]]
2324 | name = "jsonptr"
2325 | version = "0.8.2"
2326 | source = "registry+https://github.com/rust-lang/crates.io-index"
2327 | checksum = "72c22d99362c7aac7d77efab6b49c2181674b165d7e6e7c755b3432ded64bf51"
2328 | dependencies = [
2329 |  "serde",
2330 |  "serde_json",
2331 | ]
2332 | 
2333 | [[package]]
2334 | name = "keyboard-types"
2335 | version = "0.8.3"
2336 | source = "registry+https://github.com/rust-lang/crates.io-index"
2337 | checksum = "0fbe853b403ae61a04233030ae8a79d94975281ed9770a1f9e246732b534b28d"
2338 | dependencies = [
2339 |  "bitflags 2.13.2",
2340 |  "serde",
2341 | ]
2342 | 
2343 | [[package]]
2344 | name = "lazy_static"
2345 | version = "1.5.1"
2346 | source = "registry+https://github.com/rust-lang/crates.io-index"
2347 | checksum = "20870f649af7073d53e38067b2a84312175d56ea15217e1b15bc83506ec50afb"
2348 | dependencies = [
2349 |  "spin",
2350 | ]
2351 | 
2352 | [[package]]
2353 | name = "libappindicator"
2354 | version = "0.10.0"
2355 | source = "registry+https://github.com/rust-lang/crates.io-index"
2356 | checksum = "f57fd42f20edd22ee374ebcedda7bdecd1d5d1e76f11880d9ff2898ed2150d76"
2357 | dependencies = [
2358 |  "gtk",
2359 |  "libappindicator-sys",
2360 | ]
2361 | 
2362 | [[package]]
2363 | name = "libappindicator-sys"
2364 | version = "0.10.0"
2365 | source = "registry+https://github.com/rust-lang/crates.io-index"
2366 | checksum = "0b76d3d67eb285f611b14654cd097f52eb7e83acc2b59913147f8ac695b61149"
2367 | dependencies = [
2368 |  "gtk-sys",
2369 |  "libloading",
2370 | ]
2371 | 
2372 | [[package]]
2373 | name = "libc"
2374 | version = "0.2.191"
2375 | source = "registry+https://github.com/rust-lang/crates.io-index"
2376 | checksum = "65cd87c9a6d60536580b316ad985726104730a5151c99845f2490428ef91240a"
2377 | 
2378 | [[package]]
2379 | name = "libdbus-sys"
2380 | version = "0.2.7"
2381 | source = "registry+https://github.com/rust-lang/crates.io-index"
2382 | checksum = "328c4789d42200f1eeec05bd86c9c13c7f091d2ba9a6ea35acdf51f31bc0f043"
2383 | dependencies = [
2384 |  "pkg-config",
2385 | ]
2386 | 
2387 | [[package]]
2388 | name = "libloading"
2389 | version = "0.9.1"
2390 | source = "registry+https://github.com/rust-lang/crates.io-index"
2391 | checksum = "a1832accd5a4ca2795ace4d05d15c4039be15b62d3b950eff99746a990e3cc10"
2392 | dependencies = [
2393 |  "cfg-if",
2394 |  "windows-link 0.2.1",
2395 | ]
2396 | 
2397 | [[package]]
2398 | name = "libm"
2399 | version = "0.2.16"
2400 | source = "registry+https://github.com/rust-lang/crates.io-index"
2401 | checksum = "b6d2cec3eae94f9f509c767b45932f1ada8350c4bdb85af2fcab4a3c14807981"
2402 | 
2403 | [[package]]
2404 | name = "libredox"
2405 | version = "0.1.25"
2406 | source = "registry+https://github.com/rust-lang/crates.io-index"
2407 | checksum = "61ff90caf6077a803a240f62fdbe88645a890bbca49ef8174c3cb0404362171d"
2408 | dependencies = [
2409 |  "bitflags 2.13.2",
2410 |  "libc",
2411 |  "plain",
2412 |  "redox_syscall 0.9.5",
2413 | ]
2414 | 
2415 | [[package]]
2416 | name = "libsqlite3-sys"
2417 | version = "0.30.1"
2418 | source = "registry+https://github.com/rust-lang/crates.io-index"
2419 | checksum = "2e99fb7a497b1e3339bc746195567ed8d3e24945ecd636e3619d20b9de9e9149"
2420 | dependencies = [
2421 |  "cc",
2422 |  "pkg-config",
2423 |  "vcpkg",
2424 | ]
2425 | 
2426 | [[package]]
2427 | name = "libudev"
2428 | version = "0.3.0"
2429 | source = "registry+https://github.com/rust-lang/crates.io-index"
2430 | checksum = "78b324152da65df7bb95acfcaab55e3097ceaab02fb19b228a9eb74d55f135e0"
2431 | dependencies = [
2432 |  "libc",
2433 |  "libudev-sys",
2434 | ]
2435 | 
2436 | [[package]]
2437 | name = "libudev-sys"
2438 | version = "0.1.4"
2439 | source = "registry+https://github.com/rust-lang/crates.io-index"
2440 | checksum = "3c8469b4a23b962c1396b9b451dda50ef5b283e8dd309d69033475fa9b334324"
2441 | dependencies = [
2442 |  "libc",
2443 |  "pkg-config",
2444 | ]
2445 | 
2446 | [[package]]
2447 | name = "link-section"
2448 | version = "0.19.4"
2449 | source = "registry+https://github.com/rust-lang/crates.io-index"
2450 | checksum = "4d9aae57673c1a235149777a74d152f3210ebd3e3b13346d2cdb6809e566bd3c"
2451 | 
2452 | [[package]]
2453 | name = "linux-raw-sys"
2454 | version = "0.12.1"
2455 | source = "registry+https://github.com/rust-lang/crates.io-index"
2456 | checksum = "32a66949e030da00e8c7d4434b251670a91556f4144941d37452769c25d58a53"
2457 | 
2458 | [[package]]
2459 | name = "litemap"
2460 | version = "0.8.3"
2461 | source = "registry+https://github.com/rust-lang/crates.io-index"
2462 | checksum = "47d9d19d1d6efa0109d2f65ff4c85cddd50bd572e5a00127ab10987290bcefae"
2463 | 
2464 | [[package]]
2465 | name = "lock_api"
2466 | version = "0.4.14"
2467 | source = "registry+https://github.com/rust-lang/crates.io-index"
2468 | checksum = "224399e74b87b5f3557511d98dff8b14089b3dadafcab6bb93eab67d3aace965"
2469 | dependencies = [
2470 |  "scopeguard",
2471 | ]
2472 | 
2473 | [[package]]
2474 | name = "log"
2475 | version = "0.4.35"
2476 | source = "registry+https://github.com/rust-lang/crates.io-index"
2477 | checksum = "5d15f86d12da44cd8d4ec3c73984537eb7f4cadcb9776a575a0a8a05ca11005c"
2478 | 
2479 | [[package]]
2480 | name = "lru-slab"
2481 | version = "0.1.3"
2482 | source = "registry+https://github.com/rust-lang/crates.io-index"
2483 | checksum = "4050469837a6ff301cd14c1f8f24f88549e6d548f24f64e2148eb0f72cebc51f"
2484 | 
2485 | [[package]]
2486 | name = "mach2"
2487 | version = "0.4.3"
2488 | source = "registry+https://github.com/rust-lang/crates.io-index"
2489 | checksum = "d640282b302c0bb0a2a8e0233ead9035e3bed871f0b7e81fe4a1ec829765db44"
2490 | dependencies = [
2491 |  "libc",
2492 | ]
2493 | 
2494 | [[package]]
2495 | name = "markup5ever"
2496 | version = "0.40.0"
2497 | source = "registry+https://github.com/rust-lang/crates.io-index"
2498 | checksum = "0ab3dc68ac4a0f5719e560136778c1ee716e296030d75dbd4484e37e39e3a842"
2499 | dependencies = [
2500 |  "log",
2501 |  "tendril",
2502 |  "web_atoms",
2503 | ]
2504 | 
2505 | [[package]]
2506 | name = "md-5"
2507 | version = "0.10.6"
2508 | source = "registry+https://github.com/rust-lang/crates.io-index"
2509 | checksum = "d89e7ee0cfbedfc4da3340218492196241d89eefb6dab27de5df917a6d2e78cf"
2510 | dependencies = [
2511 |  "cfg-if",
2512 |  "digest 0.10.7",
2513 | ]
2514 | 
2515 | [[package]]
2516 | name = "memchr"
2517 | version = "2.8.4"
2518 | source = "registry+https://github.com/rust-lang/crates.io-index"
2519 | checksum = "4566d79b1fa17cb1520b5ec00f8d8865b2121b8e2e27a6ebbac504f45d86eb36"
2520 | 
2521 | [[package]]
2522 | name = "memoffset"
2523 | version = "0.9.1"
2524 | source = "registry+https://github.com/rust-lang/crates.io-index"
2525 | checksum = "488016bfae457b036d996092f6cb448677611ce4449e970ceaf42695203f218a"
2526 | dependencies = [
2527 |  "autocfg",
2528 | ]
2529 | 
2530 | [[package]]
2531 | name = "mime"
2532 | version = "0.3.18"
2533 | source = "registry+https://github.com/rust-lang/crates.io-index"
2534 | checksum = "d5848f5a9e8117cf94f2f90faac24a87ff81600ff8628c1e3deaab572e76bfa1"
2535 | 
2536 | [[package]]
2537 | name = "miniz_oxide"
2538 | version = "0.8.9"
2539 | source = "registry+https://github.com/rust-lang/crates.io-index"
2540 | checksum = "1fa76a2c86f704bdb222d66965fb3d63269ce38518b83cb0575fca855ebb6316"
2541 | dependencies = [
2542 |  "adler2",
2543 |  "simd-adler32",
2544 | ]
2545 | 
2546 | [[package]]
2547 | name = "miniz_oxide"
2548 | version = "0.9.1"
2549 | source = "registry+https://github.com/rust-lang/crates.io-index"
2550 | checksum = "b63fbc4a50860e98e7b2aa7804ded1db5cbc3aff9193adaff57a6931bf7c4b4c"
2551 | dependencies = [
2552 |  "adler2",
2553 |  "simd-adler32",
2554 | ]
2555 | 
2556 | [[package]]
2557 | name = "mio"
2558 | version = "1.2.5"
2559 | source = "registry+https://github.com/rust-lang/crates.io-index"
2560 | checksum = "20521a903f02b0a573cd6840e9d0a5a0cc043d361fe924092cd70f8556cc9c4a"
2561 | dependencies = [
2562 |  "libc",
2563 |  "wasi",
2564 |  "windows-sys 0.61.2",
2565 | ]
2566 | 
2567 | [[package]]
2568 | name = "muda"
2569 | version = "0.22.2"
2570 | source = "registry+https://github.com/rust-lang/crates.io-index"
2571 | checksum = "3e7609cfd65ff44fcff6158e8213370778297a978c1bc0633be63a79b8900a73"
2572 | dependencies = [
2573 |  "block2",
2574 |  "crossbeam-channel",
2575 |  "dpi",
2576 |  "gtk",
2577 |  "keyboard-types",
2578 |  "libc",
2579 |  "objc2",
2580 |  "objc2-app-kit",
2581 |  "objc2-core-foundation",
2582 |  "objc2-foundation",
2583 |  "objc2-ui-kit",
2584 |  "png",
2585 |  "serde",
2586 |  "thiserror 2.0.21",
2587 |  "windows-sys 0.61.2",
2588 | ]
2589 | 
2590 | [[package]]
2591 | name = "ndk"
2592 | version = "0.9.0"
2593 | source = "registry+https://github.com/rust-lang/crates.io-index"
2594 | checksum = "c3f42e7bbe13d351b6bead8286a43aac9534b82bd3cc43e47037f012ebfd62d4"
2595 | dependencies = [
2596 |  "bitflags 2.13.2",
2597 |  "jni-sys 0.3.1",
2598 |  "log",
2599 |  "ndk-sys",
2600 |  "num_enum",
2601 |  "raw-window-handle",
2602 |  "thiserror 1.0.69",
2603 | ]
2604 | 
2605 | [[package]]
2606 | name = "ndk-context"
2607 | version = "0.1.1"
2608 | source = "registry+https://github.com/rust-lang/crates.io-index"
2609 | checksum = "27b02d87554356db9e9a873add8782d4ea6e3e58ea071a9adb9a2e8ddb884a8b"
2610 | 
2611 | [[package]]
2612 | name = "ndk-sys"
2613 | version = "0.6.0+11769913"
2614 | source = "registry+https://github.com/rust-lang/crates.io-index"
2615 | checksum = "ee6cda3051665f1fb8d9e08fc35c96d5a244fb1be711a03b71118828afc9a873"
2616 | dependencies = [
2617 |  "jni-sys 0.3.1",
2618 | ]
2619 | 
2620 | [[package]]
2621 | name = "new_debug_unreachable"
2622 | version = "1.0.6"
2623 | source = "registry+https://github.com/rust-lang/crates.io-index"
2624 | checksum = "650eef8c711430f1a879fdd01d4745a7deea475becfb90269c06775983bbf086"
2625 | 
2626 | [[package]]
2627 | name = "nix"
2628 | version = "0.26.4"
2629 | source = "registry+https://github.com/rust-lang/crates.io-index"
2630 | checksum = "598beaf3cc6fdd9a5dfb1630c2800c7acd31df7aaf0f565796fba2b53ca1af1b"
2631 | dependencies = [
2632 |  "bitflags 1.3.2",
2633 |  "cfg-if",
2634 |  "libc",
2635 | ]
2636 | 
2637 | [[package]]
2638 | name = "num-bigint-dig"
2639 | version = "0.8.6"
2640 | source = "registry+https://github.com/rust-lang/crates.io-index"
2641 | checksum = "e661dda6640fad38e827a6d4a310ff4763082116fe217f279885c97f511bb0b7"
2642 | dependencies = [
2643 |  "lazy_static",
2644 |  "libm",
2645 |  "num-integer",
2646 |  "num-iter",
2647 |  "num-traits",
2648 |  "rand 0.8.8",
2649 |  "smallvec",
2650 |  "zeroize",
2651 | ]
2652 | 
2653 | [[package]]
2654 | name = "num-conv"
2655 | version = "0.2.2"
2656 | source = "registry+https://github.com/rust-lang/crates.io-index"
2657 | checksum = "521739c6d2bac4aa25192232afe6841231376b2b26d4d9fae5ecf8ca5772e441"
2658 | 
2659 | [[package]]
2660 | name = "num-integer"
2661 | version = "0.1.47"
2662 | source = "registry+https://github.com/rust-lang/crates.io-index"
2663 | checksum = "7ce2d95d4b3734dc35aa2f45e1aa22cd416814592a4f9d9205e11affd5b8e10b"
2664 | dependencies = [
2665 |  "num-traits",
2666 | ]
2667 | 
2668 | [[package]]
2669 | name = "num-iter"
2670 | version = "0.1.46"
2671 | source = "registry+https://github.com/rust-lang/crates.io-index"
2672 | checksum = "c92800bd69a1eac91786bcfe9da64a897eb72911b8dc3095decbd07429e8048b"
2673 | dependencies = [
2674 |  "num-integer",
2675 |  "num-traits",
2676 | ]
2677 | 
2678 | [[package]]
2679 | name = "num-traits"
2680 | version = "0.2.19"
2681 | source = "registry+https://github.com/rust-lang/crates.io-index"
2682 | checksum = "071dfc062690e90b734c0b2273ce72ad0ffa95f0c74596bc250dcfd960262841"
2683 | dependencies = [
2684 |  "autocfg",
2685 |  "libm",
2686 | ]
2687 | 
2688 | [[package]]
2689 | name = "num_enum"
2690 | version = "0.7.6"
2691 | source = "registry+https://github.com/rust-lang/crates.io-index"
2692 | checksum = "5d0bca838442ec211fa11de3a8b0e0e8f3a4522575b5c4c06ed722e005036f26"
2693 | dependencies = [
2694 |  "num_enum_derive",
2695 |  "rustversion",
2696 | ]
2697 | 
2698 | [[package]]
2699 | name = "num_enum_derive"
2700 | version = "0.7.6"
2701 | source = "registry+https://github.com/rust-lang/crates.io-index"
2702 | checksum = "680998035259dcfcafe653688bf2aa6d3e2dc05e98be6ab46afb089dc84f1df8"
2703 | dependencies = [
2704 |  "proc-macro-crate",
2705 |  "proc-macro2",
2706 |  "quote",
2707 |  "syn 2.0.119",
2708 | ]
2709 | 
2710 | [[package]]
2711 | name = "num_threads"
2712 | version = "0.1.8"
2713 | source = "registry+https://github.com/rust-lang/crates.io-index"
2714 | checksum = "cabcc654086861f9e1bc5115258de62ef92c79b20f4615a1b0cc57c4e82027d4"
2715 | dependencies = [
2716 |  "libc",
2717 | ]
2718 | 
2719 | [[package]]
2720 | name = "objc2"
2721 | version = "0.6.5"
2722 | source = "registry+https://github.com/rust-lang/crates.io-index"
2723 | checksum = "08849bbd4767dfae9457696856ae1c84fe4e0281bbe4a7abff2d0e06fb7981f8"
2724 | dependencies = [
2725 |  "objc2-encode",
2726 |  "objc2-exception-helper",
2727 | ]
2728 | 
2729 | [[package]]
2730 | name = "objc2-app-kit"
2731 | version = "0.3.2"
2732 | source = "registry+https://github.com/rust-lang/crates.io-index"
2733 | checksum = "d49e936b501e5c5bf01fda3a9452ff86dc3ea98ad5f283e1455153142d97518c"
2734 | dependencies = [
2735 |  "bitflags 2.13.2",
2736 |  "block2",
2737 |  "libc",
2738 |  "objc2",
2739 |  "objc2-cloud-kit",
2740 |  "objc2-core-data",
2741 |  "objc2-core-foundation",
2742 |  "objc2-core-graphics",
2743 |  "objc2-core-image",
2744 |  "objc2-core-text",
2745 |  "objc2-core-video",
2746 |  "objc2-foundation",
2747 |  "objc2-quartz-core",
2748 | ]
2749 | 
2750 | [[package]]
2751 | name = "objc2-cloud-kit"
2752 | version = "0.3.2"
2753 | source = "registry+https://github.com/rust-lang/crates.io-index"
2754 | checksum = "73ad74d880bb43877038da939b7427bba67e9dd42004a18b809ba7d87cee241c"
2755 | dependencies = [
2756 |  "bitflags 2.13.2",
2757 |  "objc2",
2758 |  "objc2-foundation",
2759 | ]
2760 | 
2761 | [[package]]
2762 | name = "objc2-core-data"
2763 | version = "0.3.2"
2764 | source = "registry+https://github.com/rust-lang/crates.io-index"
2765 | checksum = "0b402a653efbb5e82ce4df10683b6b28027616a2715e90009947d50b8dd298fa"
2766 | dependencies = [
2767 |  "bitflags 2.13.2",
2768 |  "objc2",
2769 |  "objc2-foundation",
2770 | ]
2771 | 
2772 | [[package]]
2773 | name = "objc2-core-foundation"
2774 | version = "0.3.2"
2775 | source = "registry+https://github.com/rust-lang/crates.io-index"
2776 | checksum = "2a180dd8642fa45cdb7dd721cd4c11b1cadd4929ce112ebd8b9f5803cc79d536"
2777 | dependencies = [
2778 |  "bitflags 2.13.2",
2779 |  "block2",
2780 |  "dispatch2",
2781 |  "libc",
2782 |  "objc2",
2783 | ]
2784 | 
2785 | [[package]]
2786 | name = "objc2-core-graphics"
2787 | version = "0.3.2"
2788 | source = "registry+https://github.com/rust-lang/crates.io-index"
2789 | checksum = "e022c9d066895efa1345f8e33e584b9f958da2fd4cd116792e15e07e4720a807"
2790 | dependencies = [
2791 |  "bitflags 2.13.2",
2792 |  "dispatch2",
2793 |  "objc2",
2794 |  "objc2-core-foundation",
2795 |  "objc2-io-surface",
2796 | ]
2797 | 
2798 | [[package]]
2799 | name = "objc2-core-image"
2800 | version = "0.3.2"
2801 | source = "registry+https://github.com/rust-lang/crates.io-index"
2802 | checksum = "e5d563b38d2b97209f8e861173de434bd0214cf020e3423a52624cd1d989f006"
2803 | dependencies = [
2804 |  "objc2",
2805 |  "objc2-foundation",
2806 | ]
2807 | 
2808 | [[package]]
2809 | name = "objc2-core-location"
2810 | version = "0.3.2"
2811 | source = "registry+https://github.com/rust-lang/crates.io-index"
2812 | checksum = "ca347214e24bc973fc025fd0d36ebb179ff30536ed1f80252706db19ee452009"
2813 | dependencies = [
2814 |  "objc2",
2815 |  "objc2-foundation",
2816 | ]
2817 | 
2818 | [[package]]
2819 | name = "objc2-core-text"
2820 | version = "0.3.2"
2821 | source = "registry+https://github.com/rust-lang/crates.io-index"
2822 | checksum = "0cde0dfb48d25d2b4862161a4d5fcc0e3c24367869ad306b0c9ec0073bfed92d"
2823 | dependencies = [
2824 |  "bitflags 2.13.2",
2825 |  "objc2",
2826 |  "objc2-core-foundation",
2827 |  "objc2-core-graphics",
2828 | ]
2829 | 
2830 | [[package]]
2831 | name = "objc2-core-video"
2832 | version = "0.3.2"
2833 | source = "registry+https://github.com/rust-lang/crates.io-index"
2834 | checksum = "d425caf1df73233f29fd8a5c3e5edbc30d2d4307870f802d18f00d83dc5141a6"
2835 | dependencies = [
2836 |  "bitflags 2.13.2",
2837 |  "objc2",
2838 |  "objc2-core-foundation",
2839 |  "objc2-core-graphics",
2840 |  "objc2-io-surface",
2841 | ]
2842 | 
2843 | [[package]]
2844 | name = "objc2-encode"
2845 | version = "4.1.0"
2846 | source = "registry+https://github.com/rust-lang/crates.io-index"
2847 | checksum = "ef25abbcd74fb2609453eb695bd2f860d389e457f67dc17cafc8b8cbc89d0c33"
2848 | 
2849 | [[package]]
2850 | name = "objc2-exception-helper"
2851 | version = "0.1.1"
2852 | source = "registry+https://github.com/rust-lang/crates.io-index"
2853 | checksum = "c7a1c5fbb72d7735b076bb47b578523aedc40f3c439bea6dfd595c089d79d98a"
2854 | dependencies = [
2855 |  "cc",
2856 | ]
2857 | 
2858 | [[package]]
2859 | name = "objc2-foundation"
2860 | version = "0.3.2"
2861 | source = "registry+https://github.com/rust-lang/crates.io-index"
2862 | checksum = "e3e0adef53c21f888deb4fa59fc59f7eb17404926ee8a6f59f5df0fd7f9f3272"
2863 | dependencies = [
2864 |  "bitflags 2.13.2",
2865 |  "block2",
2866 |  "libc",
2867 |  "objc2",
2868 |  "objc2-core-foundation",
2869 | ]
2870 | 
2871 | [[package]]
2872 | name = "objc2-io-surface"
2873 | version = "0.3.2"
2874 | source = "registry+https://github.com/rust-lang/crates.io-index"
2875 | checksum = "180788110936d59bab6bd83b6060ffdfffb3b922ba1396b312ae795e1de9d81d"
2876 | dependencies = [
2877 |  "bitflags 2.13.2",
2878 |  "objc2",
2879 |  "objc2-core-foundation",
2880 | ]
2881 | 
2882 | [[package]]
2883 | name = "objc2-quartz-core"
2884 | version = "0.3.2"
2885 | source = "registry+https://github.com/rust-lang/crates.io-index"
2886 | checksum = "96c1358452b371bf9f104e21ec536d37a650eb10f7ee379fff67d2e08d537f1f"
2887 | dependencies = [
2888 |  "bitflags 2.13.2",
2889 |  "objc2",
2890 |  "objc2-core-foundation",
2891 |  "objc2-foundation",
2892 | ]
2893 | 
2894 | [[package]]
2895 | name = "objc2-ui-kit"
2896 | version = "0.3.2"
2897 | source = "registry+https://github.com/rust-lang/crates.io-index"
2898 | checksum = "d87d638e33c06f577498cbcc50491496a3ed4246998a7fbba7ccb98b1e7eab22"
2899 | dependencies = [
2900 |  "bitflags 2.13.2",
2901 |  "block2",
2902 |  "objc2",
2903 |  "objc2-cloud-kit",
2904 |  "objc2-core-data",
2905 |  "objc2-core-foundation",
2906 |  "objc2-core-graphics",
2907 |  "objc2-core-image",
2908 |  "objc2-core-location",
2909 |  "objc2-core-text",
2910 |  "objc2-foundation",
2911 |  "objc2-quartz-core",
2912 |  "objc2-user-notifications",
2913 | ]
2914 | 
2915 | [[package]]
2916 | name = "objc2-user-notifications"
2917 | version = "0.3.2"
2918 | source = "registry+https://github.com/rust-lang/crates.io-index"
2919 | checksum = "9df9128cbbfef73cda168416ccf7f837b62737d748333bfe9ab71c245d76613e"
2920 | dependencies = [
2921 |  "objc2",
2922 |  "objc2-foundation",
2923 | ]
2924 | 
2925 | [[package]]
2926 | name = "objc2-web-kit"
2927 | version = "0.3.2"
2928 | source = "registry+https://github.com/rust-lang/crates.io-index"
2929 | checksum = "b2e5aaab980c433cf470df9d7af96a7b46a9d892d521a2cbbb2f8a4c16751e7f"
2930 | dependencies = [
2931 |  "bitflags 2.13.2",
2932 |  "block2",
2933 |  "objc2",
2934 |  "objc2-app-kit",
2935 |  "objc2-core-foundation",
2936 |  "objc2-foundation",
2937 | ]
2938 | 
2939 | [[package]]
2940 | name = "once_cell"
2941 | version = "1.21.4"
2942 | source = "registry+https://github.com/rust-lang/crates.io-index"
2943 | checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"
2944 | 
2945 | [[package]]
2946 | name = "open"
2947 | version = "5.4.5"
2948 | source = "registry+https://github.com/rust-lang/crates.io-index"
2949 | checksum = "8d8c8b8e725ad26404d6896eb2f064294a0a7b4f1d9120210d85544684c4ca95"
2950 | dependencies = [
2951 |  "dunce",
2952 |  "is-wsl",
2953 |  "libc",
2954 | ]
2955 | 
2956 | [[package]]
2957 | name = "option-ext"
2958 | version = "0.2.0"
2959 | source = "registry+https://github.com/rust-lang/crates.io-index"
2960 | checksum = "04744f49eae99ab78e0d5c0b603ab218f515ea8cfe5a456d7629ad883a3b6e7d"
2961 | 
2962 | [[package]]
2963 | name = "ordered-stream"
2964 | version = "0.2.0"
2965 | source = "registry+https://github.com/rust-lang/crates.io-index"
2966 | checksum = "9aa2b01e1d916879f73a53d01d1d6cee68adbb31d6d9177a8cfce093cced1d50"
2967 | dependencies = [
2968 |  "futures-core",
2969 |  "pin-project-lite",
2970 | ]
2971 | 
2972 | [[package]]
2973 | name = "pango"
2974 | version = "0.22.9"
2975 | source = "registry+https://github.com/rust-lang/crates.io-index"
2976 | checksum = "0b2022dbbd82e1c42bd950a6f1df9b98c796e725dce5ec275e03cbf9772e4efa"
2977 | dependencies = [
2978 |  "gio",
2979 |  "glib",
2980 |  "pango-sys",
2981 | ]
2982 | 
2983 | [[package]]
2984 | name = "pango-sys"
2985 | version = "0.22.11"
2986 | source = "registry+https://github.com/rust-lang/crates.io-index"
2987 | checksum = "dd6be7bdb6cde4c49703315c1818a14382ce500dce57179a8d05f1c5efe4955f"
2988 | dependencies = [
2989 |  "glib-sys",
2990 |  "gobject-sys",
2991 |  "libc",
2992 |  "system-deps 9.0.1",
2993 | ]
2994 | 
2995 | [[package]]
2996 | name = "parking"
2997 | version = "2.2.1"
2998 | source = "registry+https://github.com/rust-lang/crates.io-index"
2999 | checksum = "f38d5652c16fde515bb1ecef450ab0f6a219d619a7274976324d5e377f7dceba"
3000 | 
3001 | [[package]]
3002 | name = "parking_lot"
3003 | version = "0.12.5"
3004 | source = "registry+https://github.com/rust-lang/crates.io-index"
3005 | checksum = "93857453250e3077bd71ff98b6a65ea6621a19bb0f559a85248955ac12c45a1a"
3006 | dependencies = [
3007 |  "lock_api",
3008 |  "parking_lot_core",
3009 | ]
3010 | 
3011 | [[package]]
3012 | name = "parking_lot_core"
3013 | version = "0.9.12"
3014 | source = "registry+https://github.com/rust-lang/crates.io-index"
3015 | checksum = "2621685985a2ebf1c516881c026032ac7deafcda1a2c9b7850dc81e3dfcb64c1"
3016 | dependencies = [
3017 |  "cfg-if",
3018 |  "libc",
3019 |  "redox_syscall 0.5.18",
3020 |  "smallvec",
3021 |  "windows-link 0.2.1",
3022 | ]
3023 | 
3024 | [[package]]
3025 | name = "pem-rfc7468"
3026 | version = "0.7.0"
3027 | source = "registry+https://github.com/rust-lang/crates.io-index"
3028 | checksum = "88b39c9bfcfc231068454382784bb460aae594343fb030d46e9f50a645418412"
3029 | dependencies = [
3030 |  "base64ct",
3031 | ]
3032 | 
3033 | [[package]]
3034 | name = "percent-encoding"
3035 | version = "2.3.2"
3036 | source = "registry+https://github.com/rust-lang/crates.io-index"
3037 | checksum = "9b4f627cb1b25917193a259e49bdad08f671f8d9708acfd5fe0a8c1455d87220"
3038 | 
3039 | [[package]]
3040 | name = "phf"
3041 | version = "0.14.0"
3042 | source = "registry+https://github.com/rust-lang/crates.io-index"
3043 | checksum = "010378780309880b08997fae13be7834dba947d36393bd372f2b1556deb2a2f6"
3044 | dependencies = [
3045 |  "phf_macros",
3046 |  "phf_shared",
3047 |  "serde",
3048 | ]
3049 | 
3050 | [[package]]
3051 | name = "phf_codegen"
3052 | version = "0.14.0"
3053 | source = "registry+https://github.com/rust-lang/crates.io-index"
3054 | checksum = "41b585a510fb76fdebead6897982ef2a03a21d8e6cbcca904999742a4afc6ffe"
3055 | dependencies = [
3056 |  "phf_generator",
3057 |  "phf_shared",
3058 | ]
3059 | 
3060 | [[package]]
3061 | name = "phf_generator"
3062 | version = "0.14.0"
3063 | source = "registry+https://github.com/rust-lang/crates.io-index"
3064 | checksum = "aeb62e0959d5a1bebc965f4d15d9e2b7cea002b6b0f5ba8cde6cc26738467100"
3065 | dependencies = [
3066 |  "fastrand",
3067 |  "phf_shared",
3068 | ]
3069 | 
3070 | [[package]]
3071 | name = "phf_macros"
3072 | version = "0.14.0"
3073 | source = "registry+https://github.com/rust-lang/crates.io-index"
3074 | checksum = "5fa8d0ca26d424d27630da600c6624696e7dec8bf7b3b492b383c5dc49e5e085"
3075 | dependencies = [
3076 |  "phf_generator",
3077 |  "phf_shared",
3078 |  "proc-macro2",
3079 |  "quote",
3080 |  "syn 2.0.119",
3081 | ]
3082 | 
3083 | [[package]]
3084 | name = "phf_shared"
3085 | version = "0.14.0"
3086 | source = "registry+https://github.com/rust-lang/crates.io-index"
3087 | checksum = "c6fd9027e2d9319be6349febd1db4e8d02aa544921200c9b777720ac34a3aa89"
3088 | dependencies = [
3089 |  "siphasher",
3090 | ]
3091 | 
3092 | [[package]]
3093 | name = "pin-project-lite"
3094 | version = "0.2.19"
3095 | source = "registry+https://github.com/rust-lang/crates.io-index"
3096 | checksum = "f120c8d5021b34abd2f2ffd7ee96687cbcd6c54a3e68d86b6169f4a5cd480ffe"
3097 | 
3098 | [[package]]
3099 | name = "piper"
3100 | version = "0.2.5"
3101 | source = "registry+https://github.com/rust-lang/crates.io-index"
3102 | checksum = "c835479a4443ded371d6c535cbfd8d31ad92c5d23ae9770a61bc155e4992a3c1"
3103 | dependencies = [
3104 |  "atomic-waker",
3105 |  "fastrand",
3106 |  "futures-io",
3107 | ]
3108 | 
3109 | [[package]]
3110 | name = "pkcs1"
3111 | version = "0.7.5"
3112 | source = "registry+https://github.com/rust-lang/crates.io-index"
3113 | checksum = "c8ffb9f10fa047879315e6625af03c164b16962a5368d724ed16323b68ace47f"
3114 | dependencies = [
3115 |  "der",
3116 |  "pkcs8",
3117 |  "spki",
3118 | ]
3119 | 
3120 | [[package]]
3121 | name = "pkcs8"
3122 | version = "0.10.2"
3123 | source = "registry+https://github.com/rust-lang/crates.io-index"
3124 | checksum = "f950b2377845cebe5cf8b5165cb3cc1a5e0fa5cfa3e1f7f55707d8fd82e0a7b7"
3125 | dependencies = [
3126 |  "der",
3127 |  "spki",
3128 | ]
3129 | 
3130 | [[package]]
3131 | name = "pkg-config"
3132 | version = "0.3.34"
3133 | source = "registry+https://github.com/rust-lang/crates.io-index"
3134 | checksum = "f6b464fbc74e149a392436b17d523f769e057cb6877f6a5c4618bc6f11800548"
3135 | 
3136 | [[package]]
3137 | name = "plain"
3138 | version = "0.2.3"
3139 | source = "registry+https://github.com/rust-lang/crates.io-index"
3140 | checksum = "b4596b6d070b27117e987119b4dac604f3c58cfb0b191112e24771b2faeac1a6"
3141 | 
3142 | [[package]]
3143 | name = "plist"
3144 | version = "1.10.5"
3145 | source = "registry+https://github.com/rust-lang/crates.io-index"
3146 | checksum = "cb7a42747bbcc4374e6922a15040dccacf720e4ce48a77e668f7116b9aa19a0a"
3147 | dependencies = [
3148 |  "base64 0.23.1",
3149 |  "indexmap 2.14.2",
3150 |  "quick-xml",
3151 |  "serde",
3152 |  "time",
3153 | ]
3154 | 
3155 | [[package]]
3156 | name = "png"
3157 | version = "0.18.1"
3158 | source = "registry+https://github.com/rust-lang/crates.io-index"
3159 | checksum = "60769b8b31b2a9f263dae2776c37b1b28ae246943cf719eb6946a1db05128a61"
3160 | dependencies = [
3161 |  "bitflags 2.13.2",
3162 |  "crc32fast",
3163 |  "fdeflate",
3164 |  "flate2",
3165 |  "miniz_oxide 0.8.9",
3166 | ]
3167 | 
3168 | [[package]]
3169 | name = "polling"
3170 | version = "3.12.0"
3171 | source = "registry+https://github.com/rust-lang/crates.io-index"
3172 | checksum = "7ef68681b8567f8908e84dbaf3e0ca8d6200671d9c4b6b791b6ced20341465bb"
3173 | dependencies = [
3174 |  "cfg-if",
3175 |  "concurrent-queue",
3176 |  "hermit-abi",
3177 |  "pin-project-lite",
3178 |  "rustix",
3179 |  "windows-sys 0.101.0",
3180 | ]
3181 | 
3182 | [[package]]
3183 | name = "portable-atomic"
3184 | version = "1.15.0"
3185 | source = "registry+https://github.com/rust-lang/crates.io-index"
3186 | checksum = "05c8b63e8d9609db387f0324918f81d68fe27748f084ef092fb35954d0539a85"
3187 | 
3188 | [[package]]
3189 | name = "portable-atomic-util"
3190 | version = "0.2.8"
3191 | source = "registry+https://github.com/rust-lang/crates.io-index"
3192 | checksum = "10ab3eb7f3becc3a1cbc4f2c6f20267996cfc1a6467a873763411b136a122715"
3193 | dependencies = [
3194 |  "portable-atomic",
3195 | ]
3196 | 
3197 | [[package]]
3198 | name = "potential_utf"
3199 | version = "0.1.6"
3200 | source = "registry+https://github.com/rust-lang/crates.io-index"
3201 | checksum = "d83eb9bc6d8e5cf568e7a1101d60ee05e81ed50ea106026f3d18deeb046d7661"
3202 | dependencies = [
3203 |  "zerovec",
3204 | ]
3205 | 
3206 | [[package]]
3207 | name = "powerfmt"
3208 | version = "0.2.1"
3209 | source = "registry+https://github.com/rust-lang/crates.io-index"
3210 | checksum = "4a6394b9e965e73d0a289ee54f589087e2c676aedf60885baf52c76b771e4958"
3211 | 
3212 | [[package]]
3213 | name = "ppv-lite86"
3214 | version = "0.2.21"
3215 | source = "registry+https://github.com/rust-lang/crates.io-index"
3216 | checksum = "85eae3c4ed2f50dcfe72643da4befc30deadb458a9b590d720cde2f2b1e97da9"
3217 | dependencies = [
3218 |  "zerocopy",
3219 | ]
3220 | 
3221 | [[package]]
3222 | name = "precomputed-hash"
3223 | version = "0.1.1"
3224 | source = "registry+https://github.com/rust-lang/crates.io-index"
3225 | checksum = "925383efa346730478fb4838dbe9137d2a47675ad789c546d150a6e1dd4ab31c"
3226 | 
3227 | [[package]]
3228 | name = "proc-macro-crate"
3229 | version = "3.5.0"
3230 | source = "registry+https://github.com/rust-lang/crates.io-index"
3231 | checksum = "e67ba7e9b2b56446f1d419b1d807906278ffa1a658a8a5d8a39dcb1f5a78614f"
3232 | dependencies = [
3233 |  "toml_edit",
3234 | ]
3235 | 
3236 | [[package]]
3237 | name = "proc-macro2"
3238 | version = "1.0.107"
3239 | source = "registry+https://github.com/rust-lang/crates.io-index"
3240 | checksum = "985e7ec9bb745e6ce6535b544d84d6cd6f7ad8bd711c398938ae983b91a766d9"
3241 | dependencies = [
3242 |  "unicode-ident",
3243 | ]
3244 | 
3245 | [[package]]
3246 | name = "quick-xml"
3247 | version = "0.42.0"
3248 | source = "registry+https://github.com/rust-lang/crates.io-index"
3249 | checksum = "41b1177fdf999d2321d3fb46ff47159d9c1fb9ad66a4879f8c50a0b504615e9b"
3250 | dependencies = [
3251 |  "memchr",
3252 | ]
3253 | 
3254 | [[package]]
3255 | name = "quinn"
3256 | version = "0.11.12"
3257 | source = "registry+https://github.com/rust-lang/crates.io-index"
3258 | checksum = "4051e23e9185c255a7e33ef59cdbca87a22d359052eecd22fc6b901fb37d9d11"
3259 | dependencies = [
3260 |  "bytes",
3261 |  "cfg_aliases",
3262 |  "pin-project-lite",
3263 |  "quinn-proto",
3264 |  "quinn-udp",
3265 |  "rustc-hash",
3266 |  "rustls",
3267 |  "socket2",
3268 |  "thiserror 2.0.21",
3269 |  "tokio",
3270 |  "tracing",
3271 |  "web-time",
3272 | ]
3273 | 
3274 | [[package]]
3275 | name = "quinn-proto"
3276 | version = "0.11.19"
3277 | source = "registry+https://github.com/rust-lang/crates.io-index"
3278 | checksum = "0e750cca55fe4f0439a15d0bb529da9651e79993e8e72c61a899a36d462befbe"
3279 | dependencies = [
3280 |  "bytes",
3281 |  "getrandom 0.4.4",
3282 |  "lru-slab",
3283 |  "rand 0.10.5",
3284 |  "rand_pcg",
3285 |  "ring",
3286 |  "rustc-hash",
3287 |  "rustls",
3288 |  "rustls-pki-types",
3289 |  "slab",
3290 |  "thiserror 2.0.21",
3291 |  "tinyvec",
3292 |  "tracing",
3293 |  "web-time",
3294 | ]
3295 | 
3296 | [[package]]
3297 | name = "quinn-udp"
3298 | version = "0.5.16"
3299 | source = "registry+https://github.com/rust-lang/crates.io-index"
3300 | checksum = "af66907df18639dcf4db56ca65490cabc4b27a97dbadd96f2926cca73298f016"
3301 | dependencies = [
3302 |  "cfg_aliases",
3303 |  "libc",
3304 |  "once_cell",
3305 |  "socket2",
3306 |  "tracing",
3307 |  "windows-sys 0.61.2",
3308 | ]
3309 | 
3310 | [[package]]
3311 | name = "quote"
3312 | version = "1.0.47"
3313 | source = "registry+https://github.com/rust-lang/crates.io-index"
3314 | checksum = "1fbf4db142a473a8d80c26bbf18454ed458bf8d26c8219c331daecfdbd079001"
3315 | dependencies = [
3316 |  "proc-macro2",
3317 | ]
3318 | 
3319 | [[package]]
3320 | name = "r-efi"
3321 | version = "5.3.0"
3322 | source = "registry+https://github.com/rust-lang/crates.io-index"
3323 | checksum = "69cdb34c158ceb288df11e18b4bd39de994f6657d83847bdffdbd7f346754b0f"
3324 | 
3325 | [[package]]
3326 | name = "r-efi"
3327 | version = "7.2.0"
3328 | source = "registry+https://github.com/rust-lang/crates.io-index"
3329 | checksum = "985ede7b27e96936c369ba18787c9178af0ef38d130792fc88e936242a7071c4"
3330 | 
3331 | [[package]]
3332 | name = "rand"
3333 | version = "0.8.8"
3334 | source = "registry+https://github.com/rust-lang/crates.io-index"
3335 | checksum = "e058c7de0b26af77780c769414d6257830bb240f3c38477dbc2c16e5f54d6d4c"
3336 | dependencies = [
3337 |  "libc",
3338 |  "rand_chacha 0.3.1",
3339 |  "rand_core 0.6.4",
3340 | ]
3341 | 
3342 | [[package]]
3343 | name = "rand"
3344 | version = "0.9.5"
3345 | source = "registry+https://github.com/rust-lang/crates.io-index"
3346 | checksum = "b9ef1d0d795eb7d84685bca4f72f3649f064e6641543d3a8c415898726a57b41"
3347 | dependencies = [
3348 |  "rand_chacha 0.9.0",
3349 |  "rand_core 0.9.5",
3350 | ]
3351 | 
3352 | [[package]]
3353 | name = "rand"
3354 | version = "0.10.5"
3355 | source = "registry+https://github.com/rust-lang/crates.io-index"
3356 | checksum = "c3c39e495a89562f371647a166266ac5e2e5e1734a9961edbf41222eab2697d7"
3357 | dependencies = [
3358 |  "chacha20",
3359 |  "getrandom 0.4.4",
3360 |  "rand_core 0.10.1",
3361 | ]
3362 | 
3363 | [[package]]
3364 | name = "rand_chacha"
3365 | version = "0.3.1"
3366 | source = "registry+https://github.com/rust-lang/crates.io-index"
3367 | checksum = "e6c10a63a0fa32252be49d21e7709d4d4baf8d231c2dbce1eaa8141b9b127d88"
3368 | dependencies = [
3369 |  "ppv-lite86",
3370 |  "rand_core 0.6.4",
3371 | ]
3372 | 
3373 | [[package]]
3374 | name = "rand_chacha"
3375 | version = "0.9.0"
3376 | source = "registry+https://github.com/rust-lang/crates.io-index"
3377 | checksum = "d3022b5f1df60f26e1ffddd6c66e8aa15de382ae63b3a0c1bfc0e4d3e3f325cb"
3378 | dependencies = [
3379 |  "ppv-lite86",
3380 |  "rand_core 0.9.5",
3381 | ]
3382 | 
3383 | [[package]]
3384 | name = "rand_core"
3385 | version = "0.6.4"
3386 | source = "registry+https://github.com/rust-lang/crates.io-index"
3387 | checksum = "ec0be4795e2f6a28069bec0b5ff3e2ac9bafc99e6a9a7dc3547996c5c816922c"
3388 | dependencies = [
3389 |  "getrandom 0.2.17",
3390 | ]
3391 | 
3392 | [[package]]
3393 | name = "rand_core"
3394 | version = "0.9.5"
3395 | source = "registry+https://github.com/rust-lang/crates.io-index"
3396 | checksum = "76afc826de14238e6e8c374ddcc1fa19e374fd8dd986b0d2af0d02377261d83c"
3397 | dependencies = [
3398 |  "getrandom 0.3.4",
3399 | ]
3400 | 
3401 | [[package]]
3402 | name = "rand_core"
3403 | version = "0.10.1"
3404 | source = "registry+https://github.com/rust-lang/crates.io-index"
3405 | checksum = "63b8176103e19a2643978565ca18b50549f6101881c443590420e4dc998a3c69"
3406 | 
3407 | [[package]]
3408 | name = "rand_pcg"
3409 | version = "0.10.3"
3410 | source = "registry+https://github.com/rust-lang/crates.io-index"
3411 | checksum = "eb95882a1e14462c69aea9984bb261293ccfe6022ef8de0eda18bd5afb0052df"
3412 | dependencies = [
3413 |  "rand_core 0.10.1",
3414 | ]
3415 | 
3416 | [[package]]
3417 | name = "raw-window-handle"
3418 | version = "0.6.2"
3419 | source = "registry+https://github.com/rust-lang/crates.io-index"
3420 | checksum = "20675572f6f24e9e76ef639bc5552774ed45f1c30e2951e1e99c59888861c539"
3421 | 
3422 | [[package]]
3423 | name = "redox_syscall"
3424 | version = "0.5.18"
3425 | source = "registry+https://github.com/rust-lang/crates.io-index"
3426 | checksum = "ed2bf2547551a7053d6fdfafda3f938979645c44812fbfcda098faae3f1a362d"
3427 | dependencies = [
3428 |  "bitflags 2.13.2",
3429 | ]
3430 | 
3431 | [[package]]
3432 | name = "redox_syscall"
3433 | version = "0.9.5"
3434 | source = "registry+https://github.com/rust-lang/crates.io-index"
3435 | checksum = "580c875845b41ecb1564ad1ae4703044cef774145e3d7a94dc2b3fa7c97868fd"
3436 | dependencies = [
3437 |  "bitflags 2.13.2",
3438 | ]
3439 | 
3440 | [[package]]
3441 | name = "redox_users"
3442 | version = "0.5.3"
3443 | source = "registry+https://github.com/rust-lang/crates.io-index"
3444 | checksum = "60dc65c0ff1a7ae1294b0c67b9f14baf70b644404010370171787bfac1038fc0"
3445 | dependencies = [
3446 |  "libredox",
3447 |  "thiserror 2.0.21",
3448 | ]
3449 | 
3450 | [[package]]
3451 | name = "ref-cast"
3452 | version = "1.0.27"
3453 | source = "registry+https://github.com/rust-lang/crates.io-index"
3454 | checksum = "7e440fb4e4b4147295338efb76001ab9e4efc0e5839df2c47fc5ac2381d365c3"
3455 | dependencies = [
3456 |  "ref-cast-impl",
3457 | ]
3458 | 
3459 | [[package]]
3460 | name = "ref-cast-impl"
3461 | version = "1.0.27"
3462 | source = "registry+https://github.com/rust-lang/crates.io-index"
3463 | checksum = "92ecd8964f8453721699a1ed72037b0db49ce2f5a5138486ee89bed6f67cdf3a"
3464 | dependencies = [
3465 |  "proc-macro2",
3466 |  "quote",
3467 |  "syn 3.0.10",
3468 | ]
3469 | 
3470 | [[package]]
3471 | name = "regex"
3472 | version = "1.13.2"
3473 | source = "registry+https://github.com/rust-lang/crates.io-index"
3474 | checksum = "9807af0e638c12e753aa1b4e601791bf2a8f71274023c8bbeec12fc149950857"
3475 | dependencies = [
3476 |  "aho-corasick",
3477 |  "memchr",
3478 |  "regex-automata",
3479 |  "regex-syntax",
3480 | ]
3481 | 
3482 | [[package]]
3483 | name = "regex-automata"
3484 | version = "0.4.19"
3485 | source = "registry+https://github.com/rust-lang/crates.io-index"
3486 | checksum = "41d60ef07df457506a0a1a2073112eb4aae5733dbd2813c3da77d1b0fd441158"
3487 | dependencies = [
3488 |  "aho-corasick",
3489 |  "memchr",
3490 |  "regex-syntax",
3491 | ]
3492 | 
3493 | [[package]]
3494 | name = "regex-syntax"
3495 | version = "0.8.12"
3496 | source = "registry+https://github.com/rust-lang/crates.io-index"
3497 | checksum = "d902046e6a28a1e4c3cab97258a0ce11e994903f01c2d97a9447a0b3df85f4f6"
3498 | 
3499 | [[package]]
3500 | name = "reqwest"
3501 | version = "0.12.28"
3502 | source = "registry+https://github.com/rust-lang/crates.io-index"
3503 | checksum = "eddd3ca559203180a307f12d114c268abf583f59b03cb906fd0b3ff8646c1147"
3504 | dependencies = [
3505 |  "base64 0.22.1",
3506 |  "bytes",
3507 |  "futures-core",
3508 |  "http",
3509 |  "http-body",
3510 |  "http-body-util",
3511 |  "hyper",
3512 |  "hyper-rustls",
3513 |  "hyper-util",
3514 |  "js-sys",
3515 |  "log",
3516 |  "percent-encoding",
3517 |  "pin-project-lite",
3518 |  "quinn",
3519 |  "rustls",
3520 |  "rustls-pki-types",
3521 |  "serde",
3522 |  "serde_json",
3523 |  "serde_urlencoded",
3524 |  "sync_wrapper",
3525 |  "tokio",
3526 |  "tokio-rustls",
3527 |  "tower",
3528 |  "tower-http",
3529 |  "tower-service",
3530 |  "url",
3531 |  "wasm-bindgen",
3532 |  "wasm-bindgen-futures",
3533 |  "web-sys",
3534 |  "webpki-roots",
3535 | ]
3536 | 
3537 | [[package]]
3538 | name = "reqwest"
3539 | version = "0.13.5"
3540 | source = "registry+https://github.com/rust-lang/crates.io-index"
3541 | checksum = "16a1cfa75cc186dd73d5818e510e042e40927bccc9c236b061cea97e1eb08029"
3542 | dependencies = [
3543 |  "base64 0.23.1",
3544 |  "bytes",
3545 |  "futures-core",
3546 |  "futures-util",
3547 |  "http",
3548 |  "http-body",
3549 |  "http-body-util",
3550 |  "hyper",
3551 |  "hyper-util",
3552 |  "js-sys",
3553 |  "log",
3554 |  "percent-encoding",
3555 |  "pin-project-lite",
3556 |  "serde",
3557 |  "serde_json",
3558 |  "sync_wrapper",
3559 |  "tokio",
3560 |  "tokio-util",
3561 |  "tower",
3562 |  "tower-http",
3563 |  "tower-service",
3564 |  "url",
3565 |  "wasm-bindgen",
3566 |  "wasm-bindgen-futures",
3567 |  "wasm-streams",
3568 |  "web-sys",
3569 | ]
3570 | 
3571 | [[package]]
3572 | name = "ring"
3573 | version = "0.17.14"
3574 | source = "registry+https://github.com/rust-lang/crates.io-index"
3575 | checksum = "a4689e6c2294d81e88dc6261c768b63bc4fcdb852be6d1352498b114f61383b7"
3576 | dependencies = [
3577 |  "cc",
3578 |  "cfg-if",
3579 |  "getrandom 0.2.17",
3580 |  "libc",
3581 |  "untrusted",
3582 |  "windows-sys 0.52.0",
3583 | ]
3584 | 
3585 | [[package]]
3586 | name = "rsa"
3587 | version = "0.9.10"
3588 | source = "registry+https://github.com/rust-lang/crates.io-index"
3589 | checksum = "b8573f03f5883dcaebdfcf4725caa1ecb9c15b2ef50c43a07b816e06799bb12d"
3590 | dependencies = [
3591 |  "const-oid 0.9.6",
3592 |  "digest 0.10.7",
3593 |  "num-bigint-dig",
3594 |  "num-integer",
3595 |  "num-traits",
3596 |  "pkcs1",
3597 |  "pkcs8",
3598 |  "rand_core 0.6.4",
3599 |  "signature",
3600 |  "spki",
3601 |  "subtle",
3602 |  "zeroize",
3603 | ]
3604 | 
3605 | [[package]]
3606 | name = "rust_decimal"
3607 | version = "1.43.0"
3608 | source = "registry+https://github.com/rust-lang/crates.io-index"
3609 | checksum = "7653272e75dcac41dc199fbea6f5797633994fafd339943c06c9af16bf29cd3a"
3610 | dependencies = [
3611 |  "arrayvec",
3612 |  "borsh",
3613 |  "bytes",
3614 |  "num-traits",
3615 |  "rand 0.8.8",
3616 |  "rand 0.9.5",
3617 |  "serde",
3618 |  "serde_json",
3619 |  "wasm-bindgen",
3620 | ]
3621 | 
3622 | [[package]]
3623 | name = "rustc-hash"
3624 | version = "2.1.4"
3625 | source = "registry+https://github.com/rust-lang/crates.io-index"
3626 | checksum = "ca420ddf5554e546a707e0ecb8bd311d505ee00b40982a7064b8bdc48aa59336"
3627 | 
3628 | [[package]]
3629 | name = "rustc_version"
3630 | version = "0.4.1"
3631 | source = "registry+https://github.com/rust-lang/crates.io-index"
3632 | checksum = "cfcb3a22ef46e85b45de6ee7e79d063319ebb6594faafcf1c225ea92ab6e9b92"
3633 | dependencies = [
3634 |  "semver",
3635 | ]
3636 | 
3637 | [[package]]
3638 | name = "rustix"
3639 | version = "1.1.6"
3640 | source = "registry+https://github.com/rust-lang/crates.io-index"
3641 | checksum = "e5e76742e5294153d4dde1207dbec5bdd81eef6fabdc0d2118babadabfd858aa"
3642 | dependencies = [
3643 |  "bitflags 2.13.2",
3644 |  "errno",
3645 |  "libc",
3646 |  "linux-raw-sys",
3647 |  "windows-sys 0.61.2",
3648 | ]
3649 | 
3650 | [[package]]
3651 | name = "rustls"
3652 | version = "0.23.49"
3653 | source = "registry+https://github.com/rust-lang/crates.io-index"
3654 | checksum = "4f50569e424c72a5b49c9f321ca3ecde65f8eb362d4e4c97d651575eb6bec11f"
3655 | dependencies = [
3656 |  "once_cell",
3657 |  "ring",
3658 |  "rustls-pki-types",
3659 |  "rustls-webpki",
3660 |  "subtle",
3661 |  "zeroize",
3662 | ]
3663 | 
3664 | [[package]]
3665 | name = "rustls-pki-types"
3666 | version = "1.16.0"
3667 | source = "registry+https://github.com/rust-lang/crates.io-index"
3668 | checksum = "102f35f7de7b06d8c61f1cff6592f5253e0dea431c74867aad5dfd70f44663fb"
3669 | dependencies = [
3670 |  "web-time",
3671 |  "zeroize",
3672 | ]
3673 | 
3674 | [[package]]
3675 | name = "rustls-webpki"
3676 | version = "0.103.17"
3677 | source = "registry+https://github.com/rust-lang/crates.io-index"
3678 | checksum = "e3a0760a887c14823fca5a1c970b01d47c328c696c0c64829d1df50e8f853fd5"
3679 | dependencies = [
3680 |  "ring",
3681 |  "rustls-pki-types",
3682 |  "untrusted",
3683 | ]
3684 | 
3685 | [[package]]
3686 | name = "rustversion"
3687 | version = "1.0.23"
3688 | source = "registry+https://github.com/rust-lang/crates.io-index"
3689 | checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"
3690 | 
3691 | [[package]]
3692 | name = "ryu"
3693 | version = "1.0.23"
3694 | source = "registry+https://github.com/rust-lang/crates.io-index"
3695 | checksum = "9774ba4a74de5f7b1c1451ed6cd5285a32eddb5cccb8cc655a4e50009e06477f"
3696 | 
3697 | [[package]]
3698 | name = "same-file"
3699 | version = "1.0.6"
3700 | source = "registry+https://github.com/rust-lang/crates.io-index"
3701 | checksum = "93fc1dc3aaa9bfed95e02e6eadabb4baf7e3078b0bd1b4d7b6b0b68378900502"
3702 | dependencies = [
3703 |  "winapi-util",
3704 | ]
3705 | 
3706 | [[package]]
3707 | name = "schemars"
3708 | version = "0.8.22"
3709 | source = "registry+https://github.com/rust-lang/crates.io-index"
3710 | checksum = "3fbf2ae1b8bc8e02df939598064d22402220cd5bbcca1c76f7d6a310974d5615"
3711 | dependencies = [
3712 |  "dyn-clone",
3713 |  "indexmap 1.9.3",
3714 |  "schemars_derive",
3715 |  "serde",
3716 |  "serde_json",
3717 |  "url",
3718 |  "uuid",
3719 | ]
3720 | 
3721 | [[package]]
3722 | name = "schemars"
3723 | version = "0.9.0"
3724 | source = "registry+https://github.com/rust-lang/crates.io-index"
3725 | checksum = "4cd191f9397d57d581cddd31014772520aa448f65ef991055d7f61582c65165f"
3726 | dependencies = [
3727 |  "dyn-clone",
3728 |  "ref-cast",
3729 |  "serde",
3730 |  "serde_json",
3731 | ]
3732 | 
3733 | [[package]]
3734 | name = "schemars"
3735 | version = "1.2.3"
3736 | source = "registry+https://github.com/rust-lang/crates.io-index"
3737 | checksum = "ab508826f74a77ca9d5aba6ff19b522583ee3eaf28a19384ff3d0e5835fadf6e"
3738 | dependencies = [
3739 |  "dyn-clone",
3740 |  "ref-cast",
3741 |  "serde",
3742 |  "serde_json",
3743 | ]
3744 | 
3745 | [[package]]
3746 | name = "schemars_derive"
3747 | version = "0.8.22"
3748 | source = "registry+https://github.com/rust-lang/crates.io-index"
3749 | checksum = "32e265784ad618884abaea0600a9adf15393368d840e0222d101a072f3f7534d"
3750 | dependencies = [
3751 |  "proc-macro2",
3752 |  "quote",
3753 |  "serde_derive_internals",
3754 |  "syn 2.0.119",
3755 | ]
3756 | 
3757 | [[package]]
3758 | name = "scopeguard"
3759 | version = "1.2.0"
3760 | source = "registry+https://github.com/rust-lang/crates.io-index"
3761 | checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"
3762 | 
3763 | [[package]]
3764 | name = "selectors"
3765 | version = "0.41.0"
3766 | source = "registry+https://github.com/rust-lang/crates.io-index"
3767 | checksum = "8322aebea94a6cc288ff884e8a49bdbceef60206c400c6c46d22e62fc4fd91a6"
3768 | dependencies = [
3769 |  "bitflags 2.13.2",
3770 |  "cssparser",
3771 |  "derive_more",
3772 |  "log",
3773 |  "new_debug_unreachable",
3774 |  "precomputed-hash",
3775 |  "rustc-hash",
3776 |  "servo_arc",
3777 |  "smallvec",
3778 | ]
3779 | 
3780 | [[package]]
3781 | name = "semver"
3782 | version = "1.0.28"
3783 | source = "registry+https://github.com/rust-lang/crates.io-index"
3784 | checksum = "8a7852d02fc848982e0c167ef163aaff9cd91dc640ba85e263cb1ce46fae51cd"
3785 | dependencies = [
3786 |  "serde",
3787 |  "serde_core",
3788 | ]
3789 | 
3790 | [[package]]
3791 | name = "serde"
3792 | version = "1.0.230"
3793 | source = "registry+https://github.com/rust-lang/crates.io-index"
3794 | checksum = "8437a8b4601ee770ce0c773480d21c760ee62f8fd64acfa662c4ab70a984f7a9"
3795 | dependencies = [
3796 |  "serde_core",
3797 |  "serde_derive",
3798 | ]
3799 | 
3800 | [[package]]
3801 | name = "serde-untagged"
3802 | version = "0.1.9"
3803 | source = "registry+https://github.com/rust-lang/crates.io-index"
3804 | checksum = "f9faf48a4a2d2693be24c6289dbe26552776eb7737074e6722891fadbe6c5058"
3805 | dependencies = [
3806 |  "erased-serde",
3807 |  "serde",
3808 |  "serde_core",
3809 |  "typeid",
3810 | ]
3811 | 
3812 | [[package]]
3813 | name = "serde_core"
3814 | version = "1.0.230"
3815 | source = "registry+https://github.com/rust-lang/crates.io-index"
3816 | checksum = "10d1b8f4d9b0d838d1d99669695e4f1624eee663c864b8082bf19e9ee97d9d28"
3817 | dependencies = [
3818 |  "serde_derive",
3819 | ]
3820 | 
3821 | [[package]]
3822 | name = "serde_derive"
3823 | version = "1.0.230"
3824 | source = "registry+https://github.com/rust-lang/crates.io-index"
3825 | checksum = "b0ae7ca74a3d1f19b1f0505dd53c9be96d8f4b54175516764124da7422cfb85e"
3826 | dependencies = [
3827 |  "proc-macro2",
3828 |  "quote",
3829 |  "syn 3.0.10",
3830 | ]
3831 | 
3832 | [[package]]
3833 | name = "serde_derive_internals"
3834 | version = "0.29.1"
3835 | source = "registry+https://github.com/rust-lang/crates.io-index"
3836 | checksum = "18d26a20a969b9e3fdf2fc2d9f21eda6c40e2de84c9408bb5d3b05d499aae711"
3837 | dependencies = [
3838 |  "proc-macro2",
3839 |  "quote",
3840 |  "syn 2.0.119",
3841 | ]
3842 | 
3843 | [[package]]
3844 | name = "serde_json"
3845 | version = "1.0.157"
3846 | source = "registry+https://github.com/rust-lang/crates.io-index"
3847 | checksum = "debc07d7854b58dfc9e9b75c1ed833dbc8fa7e5a1458fc0c7e33d217567eb9cc"
3848 | dependencies = [
3849 |  "itoa",
3850 |  "memchr",
3851 |  "serde",
3852 |  "serde_core",
3853 |  "zmij",
3854 | ]
3855 | 
3856 | [[package]]
3857 | name = "serde_repr"
3858 | version = "0.1.21"
3859 | source = "registry+https://github.com/rust-lang/crates.io-index"
3860 | checksum = "8d3b1629de253c70a0508c3899572da79ca359fdab27c7920ff00406df418906"
3861 | dependencies = [
3862 |  "proc-macro2",
3863 |  "quote",
3864 |  "syn 3.0.10",
3865 | ]
3866 | 
3867 | [[package]]
3868 | name = "serde_spanned"
3869 | version = "1.1.3"
3870 | source = "registry+https://github.com/rust-lang/crates.io-index"
3871 | checksum = "9c187e0a369471c550af028cba56d4f4fa2a489ad28151ae95a4d340a2a8b782"
3872 | dependencies = [
3873 |  "serde_core",
3874 | ]
3875 | 
3876 | [[package]]
3877 | name = "serde_urlencoded"
3878 | version = "0.7.1"
3879 | source = "registry+https://github.com/rust-lang/crates.io-index"
3880 | checksum = "d3491c14715ca2294c4d6a88f15e84739788c1d030eed8c110436aafdaa2f3fd"
3881 | dependencies = [
3882 |  "form_urlencoded",
3883 |  "itoa",
3884 |  "ryu",
3885 |  "serde",
3886 | ]
3887 | 
3888 | [[package]]
3889 | name = "serde_with"
3890 | version = "3.25.0"
3891 | source = "registry+https://github.com/rust-lang/crates.io-index"
3892 | checksum = "56cb1ca7c93ae63d6439b5250f6b6b040f7e121f32e5dd2f5d523dd4149b3204"
3893 | dependencies = [
3894 |  "base64 0.23.1",
3895 |  "bs58",
3896 |  "chrono",
3897 |  "hex",
3898 |  "indexmap 1.9.3",
3899 |  "indexmap 2.14.2",
3900 |  "jiff 0.2.46",
3901 |  "jiff 1.1.1",
3902 |  "schemars 0.9.0",
3903 |  "schemars 1.2.3",
3904 |  "serde_core",
3905 |  "serde_json",
3906 |  "serde_with_macros",
3907 |  "time",
3908 | ]
3909 | 
3910 | [[package]]
3911 | name = "serde_with_macros"
3912 | version = "3.25.0"
3913 | source = "registry+https://github.com/rust-lang/crates.io-index"
3914 | checksum = "cff15a7c864bbec77d9586ca6822bc7c369bdf19e9243134a62b0b51ce26b31f"
3915 | dependencies = [
3916 |  "darling",
3917 |  "proc-macro2",
3918 |  "quote",
3919 |  "syn 3.0.10",
3920 | ]
3921 | 
3922 | [[package]]
3923 | name = "serialize-to-javascript"
3924 | version = "0.1.2"
3925 | source = "registry+https://github.com/rust-lang/crates.io-index"
3926 | checksum = "04f3666a07a197cdb77cdf306c32be9b7f598d7060d50cfd4d5aa04bfd92f6c5"
3927 | dependencies = [
3928 |  "serde",
3929 |  "serde_json",
3930 |  "serialize-to-javascript-impl",
3931 | ]
3932 | 
3933 | [[package]]
3934 | name = "serialize-to-javascript-impl"
3935 | version = "0.1.2"
3936 | source = "registry+https://github.com/rust-lang/crates.io-index"
3937 | checksum = "772ee033c0916d670af7860b6e1ef7d658a4629a6d0b4c8c3e67f09b3765b75d"
3938 | dependencies = [
3939 |  "proc-macro2",
3940 |  "quote",
3941 |  "syn 2.0.119",
3942 | ]
3943 | 
3944 | [[package]]
3945 | name = "serialport"
3946 | version = "4.10.1"
3947 | source = "registry+https://github.com/rust-lang/crates.io-index"
3948 | checksum = "6ba5f8f29aa20853c4e3e85a33ec580eb66be1f057142e77a333834a318bacf2"
3949 | dependencies = [
3950 |  "bitflags 2.13.2",
3951 |  "cfg-if",
3952 |  "core-foundation",
3953 |  "core-foundation-sys",
3954 |  "io-kit-sys",
3955 |  "libudev",
3956 |  "mach2",
3957 |  "nix",
3958 |  "scopeguard",
3959 |  "unescaper",
3960 |  "windows-sys 0.52.0",
3961 | ]
3962 | 
3963 | [[package]]
3964 | name = "servo_arc"
3965 | version = "0.5.0"
3966 | source = "registry+https://github.com/rust-lang/crates.io-index"
3967 | checksum = "b4eceb519ec34d8290aaf6e46f435102f2bfa63f22b05a144fb16ab266d3b198"
3968 | dependencies = [
3969 |  "stable_deref_trait",
3970 | ]
3971 | 
3972 | [[package]]
3973 | name = "sha1"
3974 | version = "0.10.7"
3975 | source = "registry+https://github.com/rust-lang/crates.io-index"
3976 | checksum = "a978451301f4db1d02937a4ab3ccce137717b81826e79b7d49ffe3244a13c3b8"
3977 | dependencies = [
3978 |  "cfg-if",
3979 |  "cpufeatures 0.2.17",
3980 |  "digest 0.10.7",
3981 | ]
3982 | 
3983 | [[package]]
3984 | name = "sha2"
3985 | version = "0.10.9"
3986 | source = "registry+https://github.com/rust-lang/crates.io-index"
3987 | checksum = "a7507d819769d01a365ab707794a4084392c824f54a7a6a7862f8c3d0892b283"
3988 | dependencies = [
3989 |  "cfg-if",
3990 |  "cpufeatures 0.2.17",
3991 |  "digest 0.10.7",
3992 | ]
3993 | 
3994 | [[package]]
3995 | name = "sha2"
3996 | version = "0.11.3"
3997 | source = "registry+https://github.com/rust-lang/crates.io-index"
3998 | checksum = "820083d430c52864bf834423fc988cbcf61685d6f9d22a765a64e3f6cfe3521c"
3999 | dependencies = [
4000 |  "cfg-if",
4001 |  "cpufeatures 0.3.2",
4002 |  "digest 0.11.3",
4003 | ]
4004 | 
4005 | [[package]]
4006 | name = "shlex"
4007 | version = "2.0.1"
4008 | source = "registry+https://github.com/rust-lang/crates.io-index"
4009 | checksum = "f8fadd59c855ef2080decdef8ff161eb6661b86933c9d82e5ba29dc602a55aba"
4010 | 
4011 | [[package]]
4012 | name = "signal-hook-registry"
4013 | version = "1.4.9"
4014 | source = "registry+https://github.com/rust-lang/crates.io-index"
4015 | checksum = "e8688983a5d291cd2220e0f2823aa7b29a2c221ae7066b5815408ea3a3808a34"
4016 | dependencies = [
4017 |  "errno",
4018 |  "libc",
4019 | ]
4020 | 
4021 | [[package]]
4022 | name = "signature"
4023 | version = "2.2.0"
4024 | source = "registry+https://github.com/rust-lang/crates.io-index"
4025 | checksum = "77549399552de45a898a580c1b41d445bf730df867cc44e6c0233bbc4b8329de"
4026 | dependencies = [
4027 |  "digest 0.10.7",
4028 |  "rand_core 0.6.4",
4029 | ]
4030 | 
4031 | [[package]]
4032 | name = "simd-adler32"
4033 | version = "0.3.10"
4034 | source = "registry+https://github.com/rust-lang/crates.io-index"
4035 | checksum = "3a219298ac11a56ea9a6d2120044824d6f01aeb034955e7af7bc16858527deea"
4036 | 
4037 | [[package]]
4038 | name = "siphasher"
4039 | version = "1.0.5"
4040 | source = "registry+https://github.com/rust-lang/crates.io-index"
4041 | checksum = "54b968a05db2b6e4775083dace666558c5ebb5fce602385006c48dfe8d68454e"
4042 | 
4043 | [[package]]
4044 | name = "slab"
4045 | version = "0.4.12"
4046 | source = "registry+https://github.com/rust-lang/crates.io-index"
4047 | checksum = "0c790de23124f9ab44544d7ac05d60440adc586479ce501c1d6d7da3cd8c9cf5"
4048 | 
4049 | [[package]]
4050 | name = "smallvec"
4051 | version = "1.16.6"
4052 | source = "registry+https://github.com/rust-lang/crates.io-index"
4053 | checksum = "3244542535d5de959d90ec55d1b5ff0fd2bb7b1310223907d5f11932847f7b59"
4054 | dependencies = [
4055 |  "serde",
4056 | ]
4057 | 
4058 | [[package]]
4059 | name = "socket2"
4060 | version = "0.6.5"
4061 | source = "registry+https://github.com/rust-lang/crates.io-index"
4062 | checksum = "c3d1e2c7f27f8d4cb10542a02c49005dbd6e93095799d6f3be745fae9f8fedd4"
4063 | dependencies = [
4064 |  "libc",
4065 |  "windows-sys 0.61.2",
4066 | ]
4067 | 
4068 | [[package]]
4069 | name = "softbuffer"
4070 | version = "0.4.8"
4071 | source = "registry+https://github.com/rust-lang/crates.io-index"
4072 | checksum = "aac18da81ebbf05109ab275b157c22a653bb3c12cf884450179942f81bcbf6c3"
4073 | dependencies = [
4074 |  "bytemuck",
4075 |  "js-sys",
4076 |  "ndk",
4077 |  "objc2",
4078 |  "objc2-core-foundation",
4079 |  "objc2-core-graphics",
4080 |  "objc2-foundation",
4081 |  "objc2-quartz-core",
4082 |  "raw-window-handle",
4083 |  "redox_syscall 0.5.18",
4084 |  "tracing",
4085 |  "wasm-bindgen",
4086 |  "web-sys",
4087 |  "windows-sys 0.61.2",
4088 | ]
4089 | 
4090 | [[package]]
4091 | name = "soup3"
4092 | version = "0.9.0"
4093 | source = "registry+https://github.com/rust-lang/crates.io-index"
4094 | checksum = "92d38b59ff6d302538efd337e15d04d61c5b909ec223c60ae4061d74605a962a"
4095 | dependencies = [
4096 |  "futures-channel",
4097 |  "gio",
4098 |  "glib",
4099 |  "libc",
4100 |  "soup3-sys",
4101 | ]
4102 | 
4103 | [[package]]
4104 | name = "soup3-sys"
4105 | version = "0.9.0"
4106 | source = "registry+https://github.com/rust-lang/crates.io-index"
4107 | checksum = "79d5d25225bb06f83b78ff8cc35973b56d45fcdd21af6ed6d2bbd67f5a6f9bea"
4108 | dependencies = [
4109 |  "gio-sys",
4110 |  "glib-sys",
4111 |  "gobject-sys",
4112 |  "libc",
4113 |  "system-deps 7.0.8",
4114 | ]
4115 | 
4116 | [[package]]
4117 | name = "spin"
4118 | version = "0.9.9"
4119 | source = "registry+https://github.com/rust-lang/crates.io-index"
4120 | checksum = "3763264f6b73151db08c50ff20d7d8a0b8796e021cdea7ceedad07b80155fa0e"
4121 | dependencies = [
4122 |  "lock_api",
4123 | ]
4124 | 
4125 | [[package]]
4126 | name = "spki"
4127 | version = "0.7.3"
4128 | source = "registry+https://github.com/rust-lang/crates.io-index"
4129 | checksum = "d91ed6c858b01f942cd56b37a94b3e0a1798290327d1236e4d9cf4eaca44d29d"
4130 | dependencies = [
4131 |  "base64ct",
4132 |  "der",
4133 | ]
4134 | 
4135 | [[package]]
4136 | name = "sqlx"
4137 | version = "0.8.6"
4138 | source = "registry+https://github.com/rust-lang/crates.io-index"
4139 | checksum = "1fefb893899429669dcdd979aff487bd78f4064e5e7907e4269081e0ef7d97dc"
4140 | dependencies = [
4141 |  "sqlx-core",
4142 |  "sqlx-macros",
4143 |  "sqlx-mysql",
4144 |  "sqlx-postgres",
4145 |  "sqlx-sqlite",
4146 | ]
4147 | 
4148 | [[package]]
4149 | name = "sqlx-core"
4150 | version = "0.8.6"
4151 | source = "registry+https://github.com/rust-lang/crates.io-index"
4152 | checksum = "ee6798b1838b6a0f69c007c133b8df5866302197e404e8b6ee8ed3e3a5e68dc6"
4153 | dependencies = [
4154 |  "base64 0.22.1",
4155 |  "bytes",
4156 |  "crc",
4157 |  "crossbeam-queue",
4158 |  "either",
4159 |  "event-listener",
4160 |  "futures-core",
4161 |  "futures-intrusive",
4162 |  "futures-io",
4163 |  "futures-util",
4164 |  "hashbrown 0.15.5",
4165 |  "hashlink",
4166 |  "indexmap 2.14.2",
4167 |  "log",
4168 |  "memchr",
4169 |  "once_cell",
4170 |  "percent-encoding",
4171 |  "serde",
4172 |  "serde_json",
4173 |  "sha2 0.10.9",
4174 |  "smallvec",
4175 |  "thiserror 2.0.21",
4176 |  "tokio",
4177 |  "tokio-stream",
4178 |  "tracing",
4179 |  "url",
4180 | ]
4181 | 
4182 | [[package]]
4183 | name = "sqlx-macros"
4184 | version = "0.8.6"
4185 | source = "registry+https://github.com/rust-lang/crates.io-index"
4186 | checksum = "a2d452988ccaacfbf5e0bdbc348fb91d7c8af5bee192173ac3636b5fb6e6715d"
4187 | dependencies = [
4188 |  "proc-macro2",
4189 |  "quote",
4190 |  "sqlx-core",
4191 |  "sqlx-macros-core",
4192 |  "syn 2.0.119",
4193 | ]
4194 | 
4195 | [[package]]
4196 | name = "sqlx-macros-core"
4197 | version = "0.8.6"
4198 | source = "registry+https://github.com/rust-lang/crates.io-index"
4199 | checksum = "19a9c1841124ac5a61741f96e1d9e2ec77424bf323962dd894bdb93f37d5219b"
4200 | dependencies = [
4201 |  "dotenvy",
4202 |  "either",
4203 |  "heck",
4204 |  "hex",
4205 |  "once_cell",
4206 |  "proc-macro2",
4207 |  "quote",
4208 |  "serde",
4209 |  "serde_json",
4210 |  "sha2 0.10.9",
4211 |  "sqlx-core",
4212 |  "sqlx-mysql",
4213 |  "sqlx-postgres",
4214 |  "sqlx-sqlite",
4215 |  "syn 2.0.119",
4216 |  "tokio",
4217 |  "url",
4218 | ]
4219 | 
4220 | [[package]]
4221 | name = "sqlx-mysql"
4222 | version = "0.8.6"
4223 | source = "registry+https://github.com/rust-lang/crates.io-index"
4224 | checksum = "aa003f0038df784eb8fecbbac13affe3da23b45194bd57dba231c8f48199c526"
4225 | dependencies = [
4226 |  "atoi",
4227 |  "base64 0.22.1",
4228 |  "bitflags 2.13.2",
4229 |  "byteorder",
4230 |  "bytes",
4231 |  "crc",
4232 |  "digest 0.10.7",
4233 |  "dotenvy",
4234 |  "either",
4235 |  "futures-channel",
4236 |  "futures-core",
4237 |  "futures-io",
4238 |  "futures-util",
4239 |  "generic-array",
4240 |  "hex",
4241 |  "hkdf",
4242 |  "hmac",
4243 |  "itoa",
4244 |  "log",
4245 |  "md-5",
4246 |  "memchr",
4247 |  "once_cell",
4248 |  "percent-encoding",
4249 |  "rand 0.8.8",
4250 |  "rsa",
4251 |  "serde",
4252 |  "sha1",
4253 |  "sha2 0.10.9",
4254 |  "smallvec",
4255 |  "sqlx-core",
4256 |  "stringprep",
4257 |  "thiserror 2.0.21",
4258 |  "tracing",
4259 |  "whoami",
4260 | ]
4261 | 
4262 | [[package]]
4263 | name = "sqlx-postgres"
4264 | version = "0.8.6"
4265 | source = "registry+https://github.com/rust-lang/crates.io-index"
4266 | checksum = "db58fcd5a53cf07c184b154801ff91347e4c30d17a3562a635ff028ad5deda46"
4267 | dependencies = [
4268 |  "atoi",
4269 |  "base64 0.22.1",
4270 |  "bitflags 2.13.2",
4271 |  "byteorder",
4272 |  "crc",
4273 |  "dotenvy",
4274 |  "etcetera",
4275 |  "futures-channel",
4276 |  "futures-core",
4277 |  "futures-util",
4278 |  "hex",
4279 |  "hkdf",
4280 |  "hmac",
4281 |  "home",
4282 |  "itoa",
4283 |  "log",
4284 |  "md-5",
4285 |  "memchr",
4286 |  "once_cell",
4287 |  "rand 0.8.8",
4288 |  "serde",
4289 |  "serde_json",
4290 |  "sha2 0.10.9",
4291 |  "smallvec",
4292 |  "sqlx-core",
4293 |  "stringprep",
4294 |  "thiserror 2.0.21",
4295 |  "tracing",
4296 |  "whoami",
4297 | ]
4298 | 
4299 | [[package]]
4300 | name = "sqlx-sqlite"
4301 | version = "0.8.6"
4302 | source = "registry+https://github.com/rust-lang/crates.io-index"
4303 | checksum = "c2d12fe70b2c1b4401038055f90f151b78208de1f9f89a7dbfd41587a10c3eea"
4304 | dependencies = [
4305 |  "atoi",
4306 |  "flume",
4307 |  "futures-channel",
4308 |  "futures-core",
4309 |  "futures-executor",
4310 |  "futures-intrusive",
4311 |  "futures-util",
4312 |  "libsqlite3-sys",
4313 |  "log",
4314 |  "percent-encoding",
4315 |  "serde",
4316 |  "serde_urlencoded",
4317 |  "sqlx-core",
4318 |  "thiserror 2.0.21",
4319 |  "tracing",
4320 |  "url",
4321 | ]
4322 | 
4323 | [[package]]
4324 | name = "stable_deref_trait"
4325 | version = "1.2.1"
4326 | source = "registry+https://github.com/rust-lang/crates.io-index"
4327 | checksum = "6ce2be8dc25455e1f91df71bfa12ad37d7af1092ae736f3a6cd0e37bc7810596"
4328 | 
4329 | [[package]]
4330 | name = "static_vcruntime"
4331 | version = "3.0.0"
4332 | source = "registry+https://github.com/rust-lang/crates.io-index"
4333 | checksum = "ff7589a1859b09232522bb9edf076ca7fcf14ded96685d3fa629db73023ffbb7"
4334 | 
4335 | [[package]]
4336 | name = "string_cache"
4337 | version = "0.11.0"
4338 | source = "registry+https://github.com/rust-lang/crates.io-index"
4339 | checksum = "ffa8a5dbe8b3f0bbe29d4c3225daafaeead63afdc1b65fc4c01a1384166038e6"
4340 | dependencies = [
4341 |  "new_debug_unreachable",
4342 |  "parking_lot",
4343 |  "phf_shared",
4344 |  "precomputed-hash",
4345 | ]
4346 | 
4347 | [[package]]
4348 | name = "string_cache_codegen"
4349 | version = "0.11.2"
4350 | source = "registry+https://github.com/rust-lang/crates.io-index"
4351 | checksum = "928dcdf75e47626b3617a976ec205d9f057584c371c1f23b782129268d0e6edc"
4352 | dependencies = [
4353 |  "phf_generator",
4354 |  "phf_shared",
4355 |  "proc-macro2",
4356 |  "quote",
4357 | ]
4358 | 
4359 | [[package]]
4360 | name = "stringprep"
4361 | version = "0.1.5"
4362 | source = "registry+https://github.com/rust-lang/crates.io-index"
4363 | checksum = "7b4df3d392d81bd458a8a621b8bffbd2302a12ffe288a9d931670948749463b1"
4364 | dependencies = [
4365 |  "unicode-bidi",
4366 |  "unicode-normalization",
4367 |  "unicode-properties",
4368 | ]
4369 | 
4370 | [[package]]
4371 | name = "strsim"
4372 | version = "0.11.1"
4373 | source = "registry+https://github.com/rust-lang/crates.io-index"
4374 | checksum = "7da8b5736845d9f2fcb837ea5d9e2628564b3b043a70948a3f0b778838c5fb4f"
4375 | 
4376 | [[package]]
4377 | name = "subtle"
4378 | version = "2.6.1"
4379 | source = "registry+https://github.com/rust-lang/crates.io-index"
4380 | checksum = "13c2bddecc57b384dee18652358fb23172facb8a2c51ccc10d74c157bdea3292"
4381 | 
4382 | [[package]]
4383 | name = "swift-rs"
4384 | version = "1.0.9"
4385 | source = "registry+https://github.com/rust-lang/crates.io-index"
4386 | checksum = "cefd87076fd385308ee4aff597256c902f1fbb4d031de1558efc12f8ffefadd9"
4387 | dependencies = [
4388 |  "base64 0.21.7",
4389 |  "serde",
4390 |  "serde_json",
4391 | ]
4392 | 
4393 | [[package]]
4394 | name = "syn"
4395 | version = "2.0.119"
4396 | source = "registry+https://github.com/rust-lang/crates.io-index"
4397 | checksum = "872831b642d1a07999a962a351ed35b955ea2cfc8f3862091e2a240a84f17297"
4398 | dependencies = [
4399 |  "proc-macro2",
4400 |  "quote",
4401 |  "unicode-ident",
4402 | ]
4403 | 
4404 | [[package]]
4405 | name = "syn"
4406 | version = "3.0.10"
4407 | source = "registry+https://github.com/rust-lang/crates.io-index"
4408 | checksum = "4ae9ccbea3a7b0b09443036490c8f34a8b1b760fd345e5c0dae0aac718faea79"
4409 | dependencies = [
4410 |  "proc-macro2",
4411 |  "quote",
4412 |  "unicode-ident",
4413 | ]
4414 | 
4415 | [[package]]
4416 | name = "sync_wrapper"
4417 | version = "1.0.3"
4418 | source = "registry+https://github.com/rust-lang/crates.io-index"
4419 | checksum = "38e2e59f9899319b8392d162b49e5c1aa92bea310f46378de43eba6e47f5aebb"
4420 | dependencies = [
4421 |  "futures-core",
4422 | ]
4423 | 
4424 | [[package]]
4425 | name = "synstructure"
4426 | version = "0.14.0"
4427 | source = "registry+https://github.com/rust-lang/crates.io-index"
4428 | checksum = "901704edd0dfe137f1987838ee4f259e4e063c31371bdb423f7ae38ec6f77f02"
4429 | dependencies = [
4430 |  "proc-macro2",
4431 |  "quote",
4432 |  "syn 3.0.10",
4433 | ]
4434 | 
4435 | [[package]]
4436 | name = "system-deps"
4437 | version = "7.0.8"
4438 | source = "registry+https://github.com/rust-lang/crates.io-index"
4439 | checksum = "396a35feb67335377e0251fcbc1092fc85c484bd4e3a7a54319399da127796e7"
4440 | dependencies = [
4441 |  "cfg-expr",
4442 |  "heck",
4443 |  "pkg-config",
4444 |  "toml",
4445 |  "version-compare",
4446 | ]
4447 | 
4448 | [[package]]
4449 | name = "system-deps"
4450 | version = "9.0.1"
4451 | source = "registry+https://github.com/rust-lang/crates.io-index"
4452 | checksum = "db551ad38aac61d5e0343e0eeeb0163be3115c4e23b6a025959570ee0c03c67d"
4453 | dependencies = [
4454 |  "cfg-expr",
4455 |  "heck",
4456 |  "pkg-config",
4457 |  "toml",
4458 |  "version-compare",
4459 | ]
4460 | 
4461 | [[package]]
4462 | name = "tao"
4463 | version = "0.38.0"
4464 | source = "registry+https://github.com/rust-lang/crates.io-index"
4465 | checksum = "018765afffb658648fbdfa825af8f117ceee0499296811802d8359663932e7b7"
4466 | dependencies = [
4467 |  "async-channel",
4468 |  "bitflags 2.13.2",
4469 |  "block2",
4470 |  "core-foundation",
4471 |  "core-graphics",
4472 |  "crossbeam-channel",
4473 |  "dbus",
4474 |  "dispatch2",
4475 |  "dlopen2",
4476 |  "dpi",
4477 |  "gdkwayland-sys",
4478 |  "gdkx11-sys",
4479 |  "gtk",
4480 |  "jni",
4481 |  "libc",
4482 |  "log",
4483 |  "ndk",
4484 |  "ndk-context",
4485 |  "ndk-sys",
4486 |  "objc2",
4487 |  "objc2-app-kit",
4488 |  "objc2-foundation",
4489 |  "objc2-ui-kit",
4490 |  "parking_lot",
4491 |  "percent-encoding",
4492 |  "raw-window-handle",
4493 |  "tao-macros",
4494 |  "unicode-segmentation",
4495 |  "url",
4496 |  "windows",
4497 |  "windows-core",
4498 |  "windows-version",
4499 |  "x11-dl",
4500 | ]
4501 | 
4502 | [[package]]
4503 | name = "tao-macros"
4504 | version = "0.1.4"
4505 | source = "registry+https://github.com/rust-lang/crates.io-index"
4506 | checksum = "5f7eeb6d99155545da6150a1795945f16ac9c178deb2a5f2e74d776107bd5849"
4507 | dependencies = [
4508 |  "proc-macro2",
4509 |  "quote",
4510 |  "syn 2.0.119",
4511 | ]
4512 | 
4513 | [[package]]
4514 | name = "target-lexicon"
4515 | version = "0.13.5"
4516 | source = "registry+https://github.com/rust-lang/crates.io-index"
4517 | checksum = "adb6935a6f5c20170eeceb1a3835a49e12e19d792f6dd344ccc76a985ca5a6ca"
4518 | 
4519 | [[package]]
4520 | name = "tauri"
4521 | version = "2.13.0"
4522 | source = "registry+https://github.com/rust-lang/crates.io-index"
4523 | checksum = "ad570590a6620bd7a767910958cdc581308bef2ccae4a2b794f0347aa5169b75"
4524 | dependencies = [
4525 |  "anyhow",
4526 |  "bytes",
4527 |  "cookie",
4528 |  "dirs",
4529 |  "dunce",
4530 |  "embed_plist",
4531 |  "getrandom 0.3.4",
4532 |  "glob",
4533 |  "gtk",
4534 |  "heck",
4535 |  "http",
4536 |  "http-range",
4537 |  "jni",
4538 |  "libc",
4539 |  "log",
4540 |  "mime",
4541 |  "muda",
4542 |  "objc2",
4543 |  "objc2-app-kit",
4544 |  "objc2-foundation",
4545 |  "objc2-ui-kit",
4546 |  "objc2-web-kit",
4547 |  "percent-encoding",
4548 |  "plist",
4549 |  "raw-window-handle",
4550 |  "reqwest 0.13.5",
4551 |  "serde",
4552 |  "serde_json",
4553 |  "serde_repr",
4554 |  "serialize-to-javascript",
4555 |  "swift-rs",
4556 |  "tauri-build",
4557 |  "tauri-macros",
4558 |  "tauri-runtime",
4559 |  "tauri-runtime-wry",
4560 |  "tauri-utils",
4561 |  "thiserror 2.0.21",
4562 |  "tokio",
4563 |  "tray-icon",
4564 |  "url",
4565 |  "webkit2gtk",
4566 |  "webview2-com",
4567 |  "window-vibrancy",
4568 |  "windows",
4569 | ]
4570 | 
4571 | [[package]]
4572 | name = "tauri-build"
4573 | version = "2.8.0"
4574 | source = "registry+https://github.com/rust-lang/crates.io-index"
4575 | checksum = "97cc0781e9d66f684d7150507d5423fc05322312ddfd12f24c30e833cf183153"
4576 | dependencies = [
4577 |  "anyhow",
4578 |  "cargo_toml",
4579 |  "dirs",
4580 |  "glob",
4581 |  "json-patch",
4582 |  "semver",
4583 |  "serde_json",
4584 |  "static_vcruntime",
4585 |  "strsim",
4586 |  "tauri-utils",
4587 |  "tauri-winres",
4588 |  "walkdir",
4589 | ]
4590 | 
4591 | [[package]]
4592 | name = "tauri-codegen"
4593 | version = "2.8.0"
4594 | source = "registry+https://github.com/rust-lang/crates.io-index"
4595 | checksum = "96c0e6d4ad77790f6da7ac445f1a8908211785e5324bb6a9662582f3ac127231"
4596 | dependencies = [
4597 |  "base64 0.23.1",
4598 |  "brotli",
4599 |  "ico",
4600 |  "json-patch",
4601 |  "plist",
4602 |  "png",
4603 |  "proc-macro2",
4604 |  "quote",
4605 |  "semver",
4606 |  "serde_json",
4607 |  "sha2 0.11.3",
4608 |  "syn 2.0.119",
4609 |  "tauri-utils",
4610 |  "thiserror 2.0.21",
4611 |  "uuid",
4612 |  "walkdir",
4613 | ]
4614 | 
4615 | [[package]]
4616 | name = "tauri-macros"
4617 | version = "2.8.0"
4618 | source = "registry+https://github.com/rust-lang/crates.io-index"
4619 | checksum = "564854181dbca954a49e852140be2d810c4fc3e882538e8f530bb197bd69cfec"
4620 | dependencies = [
4621 |  "heck",
4622 |  "proc-macro2",
4623 |  "quote",
4624 |  "syn 2.0.119",
4625 |  "tauri-codegen",
4626 |  "tauri-utils",
4627 | ]
4628 | 
4629 | [[package]]
4630 | name = "tauri-plugin"
4631 | version = "2.8.0"
4632 | source = "registry+https://github.com/rust-lang/crates.io-index"
4633 | checksum = "7ace389bb5d5ac6379af1e50981a7860e254157c8d333627473a2c9d23134047"
4634 | dependencies = [
4635 |  "anyhow",
4636 |  "glob",
4637 |  "plist",
4638 |  "schemars 0.8.22",
4639 |  "serde",
4640 |  "serde_json",
4641 |  "tauri-utils",
4642 |  "walkdir",
4643 | ]
4644 | 
4645 | [[package]]
4646 | name = "tauri-plugin-barcode-scanner"
4647 | version = "2.5.3"
4648 | source = "registry+https://github.com/rust-lang/crates.io-index"
4649 | checksum = "b57ad7e6ed3e8927205dade785400d9829b8208f59cfe24324fcb324f61482b2"
4650 | dependencies = [
4651 |  "log",
4652 |  "serde",
4653 |  "serde_json",
4654 |  "tauri",
4655 |  "tauri-plugin",
4656 |  "thiserror 2.0.21",
4657 | ]
4658 | 
4659 | [[package]]
4660 | name = "tauri-plugin-fs"
4661 | version = "2.7.1"
4662 | source = "registry+https://github.com/rust-lang/crates.io-index"
4663 | checksum = "5d58eb1d4984e535f47a642ffec09a2da6f5c18a12b5902d12126cb7626d628b"
4664 | dependencies = [
4665 |  "anyhow",
4666 |  "dunce",
4667 |  "glob",
4668 |  "log",
4669 |  "objc2-foundation",
4670 |  "percent-encoding",
4671 |  "schemars 0.8.22",
4672 |  "serde",
4673 |  "serde_json",
4674 |  "serde_repr",
4675 |  "tauri",
4676 |  "tauri-plugin",
4677 |  "tauri-utils",
4678 |  "thiserror 2.0.21",
4679 |  "toml",
4680 |  "url",
4681 | ]
4682 | 
4683 | [[package]]
4684 | name = "tauri-plugin-log"
4685 | version = "2.10.2"
4686 | source = "registry+https://github.com/rust-lang/crates.io-index"
4687 | checksum = "a9d089b339ceba1861450f12c1e43bd270c2a3e6c35a6d700fe8e64f7793c1a6"
4688 | dependencies = [
4689 |  "android_logger",
4690 |  "fern",
4691 |  "log",
4692 |  "objc2",
4693 |  "objc2-foundation",
4694 |  "serde",
4695 |  "serde_json",
4696 |  "serde_repr",
4697 |  "swift-rs",
4698 |  "tauri",
4699 |  "tauri-plugin",
4700 |  "thiserror 2.0.21",
4701 |  "time",
4702 | ]
4703 | 
4704 | [[package]]
4705 | name = "tauri-plugin-opener"
4706 | version = "2.7.3"
4707 | source = "registry+https://github.com/rust-lang/crates.io-index"
4708 | checksum = "54592c6718b42ab198bf11bda6a428a3553ca2f2f8e506df56f6a063ec328331"
4709 | dependencies = [
4710 |  "dunce",
4711 |  "glob",
4712 |  "objc2-app-kit",
4713 |  "objc2-foundation",
4714 |  "open",
4715 |  "schemars 0.8.22",
4716 |  "serde",
4717 |  "serde_json",
4718 |  "tauri",
4719 |  "tauri-plugin",
4720 |  "thiserror 2.0.21",
4721 |  "url",
4722 |  "windows",
4723 |  "zbus",
4724 | ]
4725 | 
4726 | [[package]]
4727 | name = "tauri-plugin-sharekit"
4728 | version = "0.4.0-rc.8"
4729 | source = "registry+https://github.com/rust-lang/crates.io-index"
4730 | checksum = "c1a89a463a6eb1a098a250a89c95578d3d2797165c7f2d4ad84294f632f6f703"
4731 | dependencies = [
4732 |  "log",
4733 |  "objc2",
4734 |  "objc2-app-kit",
4735 |  "objc2-core-foundation",
4736 |  "objc2-foundation",
4737 |  "serde",
4738 |  "serde_json",
4739 |  "serde_repr",
4740 |  "tauri",
4741 |  "tauri-plugin",
4742 |  "thiserror 2.0.21",
4743 |  "tokio",
4744 |  "windows",
4745 |  "windows-collections",
4746 | ]
4747 | 
4748 | [[package]]
4749 | name = "tauri-runtime"
4750 | version = "2.13.0"
4751 | source = "registry+https://github.com/rust-lang/crates.io-index"
4752 | checksum = "33ebc9c0fc7a10f26169edd4adcc8798030cd025b2621791fe7f7e0330105c68"
4753 | dependencies = [
4754 |  "cookie",
4755 |  "dpi",
4756 |  "gtk",
4757 |  "http",
4758 |  "jni",
4759 |  "objc2",
4760 |  "objc2-ui-kit",
4761 |  "objc2-web-kit",
4762 |  "raw-window-handle",
4763 |  "serde",
4764 |  "serde_json",
4765 |  "tauri-utils",
4766 |  "thiserror 2.0.21",
4767 |  "url",
4768 |  "webkit2gtk",
4769 |  "webview2-com",
4770 |  "windows",
4771 | ]
4772 | 
4773 | [[package]]
4774 | name = "tauri-runtime-wry"
4775 | version = "2.13.0"
4776 | source = "registry+https://github.com/rust-lang/crates.io-index"
4777 | checksum = "34a8d0c102664aaec2d2bfc4e8c4375e253a4192f574bb4352517c152643c6a8"
4778 | dependencies = [
4779 |  "gtk",
4780 |  "http",
4781 |  "jni",
4782 |  "log",
4783 |  "objc2",
4784 |  "objc2-app-kit",
4785 |  "percent-encoding",
4786 |  "raw-window-handle",
4787 |  "softbuffer",
4788 |  "tao",
4789 |  "tauri-runtime",
4790 |  "tauri-utils",
4791 |  "url",
4792 |  "webkit2gtk",
4793 |  "webview2-com",
4794 |  "windows",
4795 |  "wry",
4796 | ]
4797 | 
4798 | [[package]]
4799 | name = "tauri-utils"
4800 | version = "2.11.0"
4801 | source = "registry+https://github.com/rust-lang/crates.io-index"
4802 | checksum = "4b3bb2217a2c5632f25a375c305f5a1f9b3beaa7b0614a21e79f297b6b3cbc92"
4803 | dependencies = [
4804 |  "anyhow",
4805 |  "brotli",
4806 |  "cargo_metadata",
4807 |  "ctor",
4808 |  "dom_query",
4809 |  "dunce",
4810 |  "glob",
4811 |  "http",
4812 |  "infer",
4813 |  "json-patch",
4814 |  "log",
4815 |  "memchr",
4816 |  "phf",
4817 |  "plist",
4818 |  "proc-macro2",
4819 |  "quote",
4820 |  "regex",
4821 |  "schemars 0.8.22",
4822 |  "semver",
4823 |  "serde",
4824 |  "serde-untagged",
4825 |  "serde_json",
4826 |  "serde_with",
4827 |  "swift-rs",
4828 |  "thiserror 2.0.21",
4829 |  "toml",
4830 |  "url",
4831 |  "urlpattern",
4832 |  "uuid",
4833 |  "walkdir",
4834 | ]
4835 | 
4836 | [[package]]
4837 | name = "tauri-winres"
4838 | version = "0.3.7"
4839 | source = "registry+https://github.com/rust-lang/crates.io-index"
4840 | checksum = "c52bb6904475a6ca662f15ef787f18ade61d5740a1ee12c45d3b748efdb6f796"
4841 | dependencies = [
4842 |  "dunce",
4843 |  "embed-resource",
4844 |  "toml",
4845 | ]
4846 | 
4847 | [[package]]
4848 | name = "tempfile"
4849 | version = "3.23.0"
4850 | source = "registry+https://github.com/rust-lang/crates.io-index"
4851 | checksum = "2d31c77bdf42a745371d260a26ca7163f1e0924b64afa0b688e61b5a9fa02f16"
4852 | dependencies = [
4853 |  "fastrand",
4854 |  "getrandom 0.3.4",
4855 |  "once_cell",
4856 |  "rustix",
4857 |  "windows-sys 0.61.2",
4858 | ]
4859 | 
4860 | [[package]]
4861 | name = "tendril"
4862 | version = "0.5.1"
4863 | source = "registry+https://github.com/rust-lang/crates.io-index"
4864 | checksum = "5fed54709c5b3a53d09bb1c113ea4f5ceafd1e772ddcb0030a82e1d56c087b08"
4865 | dependencies = [
4866 |  "new_debug_unreachable",
4867 | ]
4868 | 
4869 | [[package]]
4870 | name = "thiserror"
4871 | version = "1.0.69"
4872 | source = "registry+https://github.com/rust-lang/crates.io-index"
4873 | checksum = "b6aaf5339b578ea85b50e080feb250a3e8ae8cfcdff9a461c9ec2904bc923f52"
4874 | dependencies = [
4875 |  "thiserror-impl 1.0.69",
4876 | ]
4877 | 
4878 | [[package]]
4879 | name = "thiserror"
4880 | version = "2.0.21"
4881 | source = "registry+https://github.com/rust-lang/crates.io-index"
4882 | checksum = "09e52cb86a36cede5cb101bf8908837b3e4c6e5e59fe7fd85c23fb56200d189e"
4883 | dependencies = [
4884 |  "thiserror-impl 2.0.21",
4885 | ]
4886 | 
4887 | [[package]]
4888 | name = "thiserror-impl"
4889 | version = "1.0.69"
4890 | source = "registry+https://github.com/rust-lang/crates.io-index"
4891 | checksum = "4fee6c4efc90059e10f81e6d42c60a18f76588c3d74cb83a0b242a2b6c7504c1"
4892 | dependencies = [
4893 |  "proc-macro2",
4894 |  "quote",
4895 |  "syn 2.0.119",
4896 | ]
4897 | 
4898 | [[package]]
4899 | name = "thiserror-impl"
4900 | version = "2.0.21"
4901 | source = "registry+https://github.com/rust-lang/crates.io-index"
4902 | checksum = "fe5197923287db20a58125f0bc85c062f7f2c892de97b18c356f9efb14b28524"
4903 | dependencies = [
4904 |  "proc-macro2",
4905 |  "quote",
4906 |  "syn 3.0.10",
4907 | ]
4908 | 
4909 | [[package]]
4910 | name = "time"
4911 | version = "0.3.55"
4912 | source = "registry+https://github.com/rust-lang/crates.io-index"
4913 | checksum = "cdb87b95ec50ddfa440816d227a17b2ccbdda963a316a727fda0fc4334f7d134"
4914 | dependencies = [
4915 |  "deranged",
4916 |  "libc",
4917 |  "num-conv",
4918 |  "num_threads",
4919 |  "powerfmt",
4920 |  "serde_core",
4921 |  "time-core",
4922 |  "time-macros",
4923 | ]
4924 | 
4925 | [[package]]
4926 | name = "time-core"
4927 | version = "0.1.9"
4928 | source = "registry+https://github.com/rust-lang/crates.io-index"
4929 | checksum = "9e1c906769ad99c88eaa54e728060edef082f8e358ff32030cb7c7d315e81109"
4930 | 
4931 | [[package]]
4932 | name = "time-macros"
4933 | version = "0.2.32"
4934 | source = "registry+https://github.com/rust-lang/crates.io-index"
4935 | checksum = "7e689342a48d2ea927c87ea50cabf8594854bf940e9310208848d680d668ed85"
4936 | dependencies = [
4937 |  "num-conv",
4938 |  "time-core",
4939 | ]
4940 | 
4941 | [[package]]
4942 | name = "tinystr"
4943 | version = "0.8.5"
4944 | source = "registry+https://github.com/rust-lang/crates.io-index"
4945 | checksum = "abc840c238154d58f9e86b2792261edfde565a17696e1cda1a449de27979801a"
4946 | dependencies = [
4947 |  "displaydoc",
4948 |  "zerovec",
4949 | ]
4950 | 
4951 | [[package]]
4952 | name = "tinyvec"
4953 | version = "1.13.3"
4954 | source = "registry+https://github.com/rust-lang/crates.io-index"
4955 | checksum = "fd3ca314f692efd6c868f8408f53fe444634a845f96c028b97d35f6a1f79f0ee"
4956 | 
4957 | [[package]]
4958 | name = "tokio"
4959 | version = "1.54.1"
4960 | source = "registry+https://github.com/rust-lang/crates.io-index"
4961 | checksum = "b52fd3255258d26fac7264ab5a76b53c13367136dc011d3d6ad4f8ed070396a3"
4962 | dependencies = [
4963 |  "bytes",
4964 |  "libc",
4965 |  "mio",
4966 |  "pin-project-lite",
4967 |  "socket2",
4968 |  "windows-sys 0.61.2",
4969 | ]
4970 | 
4971 | [[package]]
4972 | name = "tokio-rustls"
4973 | version = "0.26.6"
4974 | source = "registry+https://github.com/rust-lang/crates.io-index"
4975 | checksum = "c9cc2678c2cdd569ef8215e2afd7954ada2ae20b4fdd2c5fe6139a3b02d105db"
4976 | dependencies = [
4977 |  "rustls",
4978 |  "tokio",
4979 | ]
4980 | 
4981 | [[package]]
4982 | name = "tokio-stream"
4983 | version = "0.1.19"
4984 | source = "registry+https://github.com/rust-lang/crates.io-index"
4985 | checksum = "a3d06f0b082ba57c26b79407372e57cf2a1e28124f78e9479fe80322cf53420b"
4986 | dependencies = [
4987 |  "futures-core",
4988 |  "pin-project-lite",
4989 |  "tokio",
4990 | ]
4991 | 
4992 | [[package]]
4993 | name = "tokio-util"
4994 | version = "0.7.20"
4995 | source = "registry+https://github.com/rust-lang/crates.io-index"
4996 | checksum = "e464cf451ba96ebfc6f9b6542f17ee8b8956e33f1e40d9690624e59d7a7f8a4b"
4997 | dependencies = [
4998 |  "bytes",
4999 |  "futures-core",
5000 |  "futures-sink",
5001 |  "pin-project-lite",
5002 |  "tokio",
5003 | ]
5004 | 
5005 | [[package]]
5006 | name = "toml"
5007 | version = "1.2.3+spec-1.1.0"
5008 | source = "registry+https://github.com/rust-lang/crates.io-index"
5009 | checksum = "26b1f26e9485c1fa43ee89fe76e9f3fb9e2e52bb227f8594b4d687496b83d073"
5010 | dependencies = [
5011 |  "indexmap 2.14.2",
5012 |  "serde_core",
5013 |  "serde_spanned",
5014 |  "toml_datetime",
5015 |  "toml_parser",
5016 |  "toml_writer",
5017 |  "winnow",
5018 | ]
5019 | 
5020 | [[package]]
5021 | name = "toml_datetime"
5022 | version = "1.1.3+spec-1.1.0"
5023 | source = "registry+https://github.com/rust-lang/crates.io-index"
5024 | checksum = "173f25c883cd2176a2d8212155638c0a60d484a9d84546d270866f40f56b6e49"
5025 | dependencies = [
5026 |  "serde_core",
5027 | ]
5028 | 
5029 | [[package]]
5030 | name = "toml_edit"
5031 | version = "0.25.21+spec-1.1.0"
5032 | source = "registry+https://github.com/rust-lang/crates.io-index"
5033 | checksum = "88497dab46de5bf343ec66b05c251e48c6213f3e9170c70a70a823f7abe886a4"
5034 | dependencies = [
5035 |  "indexmap 2.14.2",
5036 |  "toml_datetime",
5037 |  "toml_parser",
5038 |  "winnow",
5039 | ]
5040 | 
5041 | [[package]]
5042 | name = "toml_parser"
5043 | version = "1.1.7+spec-1.1.0"
5044 | source = "registry+https://github.com/rust-lang/crates.io-index"
5045 | checksum = "0bb28d6e049a9766c3bd91a8326e6179f5b132dec87906bb97018ef7a2f3431a"
5046 | dependencies = [
5047 |  "winnow",
5048 | ]
5049 | 
5050 | [[package]]
5051 | name = "toml_writer"
5052 | version = "1.2.0+spec-1.1.0"
5053 | source = "registry+https://github.com/rust-lang/crates.io-index"
5054 | checksum = "009dbb7700f11c55ef83aebbe4c0e9cf1f1ac0844bd8d6f00dc38f302026e13a"
5055 | 
5056 | [[package]]
5057 | name = "tower"
5058 | version = "0.5.3"
5059 | source = "registry+https://github.com/rust-lang/crates.io-index"
5060 | checksum = "ebe5ef63511595f1344e2d5cfa636d973292adc0eec1f0ad45fae9f0851ab1d4"
5061 | dependencies = [
5062 |  "futures-core",
5063 |  "futures-util",
5064 |  "pin-project-lite",
5065 |  "sync_wrapper",
5066 |  "tokio",
5067 |  "tower-layer",
5068 |  "tower-service",
5069 | ]
5070 | 
5071 | [[package]]
5072 | name = "tower-http"
5073 | version = "0.6.11"
5074 | source = "registry+https://github.com/rust-lang/crates.io-index"
5075 | checksum = "4cfcf7e2740e6fc6d4d688b4ef00650406bb94adf4731e43c096c3a19fe40840"
5076 | dependencies = [
5077 |  "bitflags 2.13.2",
5078 |  "bytes",
5079 |  "futures-util",
5080 |  "http",
5081 |  "http-body",
5082 |  "pin-project-lite",
5083 |  "tower",
5084 |  "tower-layer",
5085 |  "tower-service",
5086 |  "url",
5087 | ]
5088 | 
5089 | [[package]]
5090 | name = "tower-layer"
5091 | version = "0.3.3"
5092 | source = "registry+https://github.com/rust-lang/crates.io-index"
5093 | checksum = "121c2a6cda46980bb0fcd1647ffaf6cd3fc79a013de288782836f6df9c48780e"
5094 | 
5095 | [[package]]
5096 | name = "tower-service"
5097 | version = "0.3.3"
5098 | source = "registry+https://github.com/rust-lang/crates.io-index"
5099 | checksum = "8df9b6e13f2d32c91b9bd719c00d1958837bc7dec474d94952798cc8e69eeec3"
5100 | 
5101 | [[package]]
5102 | name = "tracing"
5103 | version = "0.1.44"
5104 | source = "registry+https://github.com/rust-lang/crates.io-index"
5105 | checksum = "63e71662fa4b2a2c3a26f570f037eb95bb1f85397f3cd8076caed2f026a6d100"
5106 | dependencies = [
5107 |  "log",
5108 |  "pin-project-lite",
5109 |  "tracing-attributes",
5110 |  "tracing-core",
5111 | ]
5112 | 
5113 | [[package]]
5114 | name = "tracing-attributes"
5115 | version = "0.1.31"
5116 | source = "registry+https://github.com/rust-lang/crates.io-index"
5117 | checksum = "7490cfa5ec963746568740651ac6781f701c9c5ea257c58e057f3ba8cf69e8da"
5118 | dependencies = [
5119 |  "proc-macro2",
5120 |  "quote",
5121 |  "syn 2.0.119",
5122 | ]
5123 | 
5124 | [[package]]
5125 | name = "tracing-core"
5126 | version = "0.1.36"
5127 | source = "registry+https://github.com/rust-lang/crates.io-index"
5128 | checksum = "db97caf9d906fbde555dd62fa95ddba9eecfd14cb388e4f491a66d74cd5fb79a"
5129 | dependencies = [
5130 |  "once_cell",
5131 | ]
5132 | 
5133 | [[package]]
5134 | name = "tray-icon"
5135 | version = "0.27.0"
5136 | source = "registry+https://github.com/rust-lang/crates.io-index"
5137 | checksum = "19886363e700addca09f3787a1394eda88a80c89b9305f96effb9ea5ce09146d"
5138 | dependencies = [
5139 |  "crossbeam-channel",
5140 |  "dirs",
5141 |  "libappindicator",
5142 |  "muda",
5143 |  "objc2",
5144 |  "objc2-app-kit",
5145 |  "objc2-core-foundation",
5146 |  "objc2-core-graphics",
5147 |  "objc2-foundation",
5148 |  "png",
5149 |  "serde",
5150 |  "thiserror 2.0.21",
5151 |  "windows-sys 0.61.2",
5152 | ]
5153 | 
5154 | [[package]]
5155 | name = "try-lock"
5156 | version = "0.2.5"
5157 | source = "registry+https://github.com/rust-lang/crates.io-index"
5158 | checksum = "e421abadd41a4225275504ea4d6566923418b7f05506fbc9c0fe86ba7396114b"
5159 | 
5160 | [[package]]
5161 | name = "typeid"
5162 | version = "1.0.3"
5163 | source = "registry+https://github.com/rust-lang/crates.io-index"
5164 | checksum = "bc7d623258602320d5c55d1bc22793b57daff0ec7efc270ea7d55ce1d5f5471c"
5165 | 
5166 | [[package]]
5167 | name = "typenum"
5168 | version = "1.20.1"
5169 | source = "registry+https://github.com/rust-lang/crates.io-index"
5170 | checksum = "b6f5e870be6c3b371b77fe0ee0bafb859fa4964b4404c27de1d380043c4dda20"
5171 | 
5172 | [[package]]
5173 | name = "uds_windows"
5174 | version = "1.2.1"
5175 | source = "registry+https://github.com/rust-lang/crates.io-index"
5176 | checksum = "f2f6fb2847f6742cd76af783a2a2c49e9375d0a111c7bef6f71cd9e738c72d6e"
5177 | dependencies = [
5178 |  "memoffset",
5179 |  "tempfile",
5180 |  "windows-sys 0.61.2",
5181 | ]
5182 | 
5183 | [[package]]
5184 | name = "unescaper"
5185 | version = "0.1.10"
5186 | source = "registry+https://github.com/rust-lang/crates.io-index"
5187 | checksum = "7285e83a80ce76f5e7bce79fa41f68d78ba62d1003cf27bf748ab24413808cf4"
5188 | dependencies = [
5189 |  "thiserror 2.0.21",
5190 | ]
5191 | 
5192 | [[package]]
5193 | name = "unicode-bidi"
5194 | version = "0.3.18"
5195 | source = "registry+https://github.com/rust-lang/crates.io-index"
5196 | checksum = "5c1cb5db39152898a79168971543b1cb5020dff7fe43c8dc468b0885f5e29df5"
5197 | 
5198 | [[package]]
5199 | name = "unicode-ident"
5200 | version = "1.0.27"
5201 | source = "registry+https://github.com/rust-lang/crates.io-index"
5202 | checksum = "a2c754d6c33795a1c324727428e5a7dedb5b06195f9890bdbcba760d3e246563"
5203 | 
5204 | [[package]]
5205 | name = "unicode-normalization"
5206 | version = "0.1.26"
5207 | source = "registry+https://github.com/rust-lang/crates.io-index"
5208 | checksum = "75cd3fb03d5288b3ba9a1ee103ac7e9cbb59f0b03d64f8ddfcc04dd42758a85d"
5209 | dependencies = [
5210 |  "tinyvec",
5211 | ]
5212 | 
5213 | [[package]]
5214 | name = "unicode-properties"
5215 | version = "0.1.5"
5216 | source = "registry+https://github.com/rust-lang/crates.io-index"
5217 | checksum = "993ad287eb20e8ba755312801cfe1413e0f25d604075863acaddca10b04c1833"
5218 | 
5219 | [[package]]
5220 | name = "unicode-segmentation"
5221 | version = "1.12.0"
5222 | source = "registry+https://github.com/rust-lang/crates.io-index"
5223 | checksum = "f6ccf251212114b54433ec949fd6a7841275f9ada20dddd2f29e9ceea4501493"
5224 | 
5225 | [[package]]
5226 | name = "untrusted"
5227 | version = "0.9.0"
5228 | source = "registry+https://github.com/rust-lang/crates.io-index"
5229 | checksum = "8ecb6da28b8a351d773b68d5825ac39017e680750f980f3a1a85cd8dd28a47c1"
5230 | 
5231 | [[package]]
5232 | name = "url"
5233 | version = "2.5.9"
5234 | source = "registry+https://github.com/rust-lang/crates.io-index"
5235 | checksum = "f00cd2407bb42c0ef17be88d4cf020f5cceffd121665bac9b8b9493a369b3b1a"
5236 | dependencies = [
5237 |  "form_urlencoded",
5238 |  "idna",
5239 |  "percent-encoding",
5240 |  "serde",
5241 |  "serde_derive",
5242 | ]
5243 | 
5244 | [[package]]
5245 | name = "urlpattern"
5246 | version = "0.6.0"
5247 | source = "registry+https://github.com/rust-lang/crates.io-index"
5248 | checksum = "df16f50ef4cc145211879a3867ba757076b25dfee812040dcb0658bd9ae7904b"
5249 | dependencies = [
5250 |  "icu_properties",
5251 |  "regex",
5252 |  "serde",
5253 |  "url",
5254 | ]
5255 | 
5256 | [[package]]
5257 | name = "utf8_iter"
5258 | version = "1.1.0"
5259 | source = "registry+https://github.com/rust-lang/crates.io-index"
5260 | checksum = "af3bd9d3e571c26fcce9d033b87ea5ab061b8d2ffe9b7a5675d810d68f03edf0"
5261 | dependencies = [
5262 |  "utf_types",
5263 | ]
5264 | 
5265 | [[package]]
5266 | name = "utf_types"
5267 | version = "1.0.0"
5268 | source = "registry+https://github.com/rust-lang/crates.io-index"
5269 | checksum = "3a3b425286980a367278453f3b6d28cdcb134b574e5a35824a6ff5eebad50bb6"
5270 | 
5271 | [[package]]
5272 | name = "uuid"
5273 | version = "1.29.3"
5274 | source = "registry+https://github.com/rust-lang/crates.io-index"
5275 | checksum = "3c14b15dffa2f4bd712103e857140aa04a4f2ff6e955c77d7eb8e53ee02a3b64"
5276 | dependencies = [
5277 |  "getrandom 0.4.4",
5278 |  "js-sys",
5279 |  "serde_core",
5280 |  "wasm-bindgen",
5281 | ]
5282 | 
5283 | [[package]]
5284 | name = "vcpkg"
5285 | version = "0.2.15"
5286 | source = "registry+https://github.com/rust-lang/crates.io-index"
5287 | checksum = "accd4ea62f7bb7a82fe23066fb0957d48ef677f6eeb8215f372f52e48bb32426"
5288 | 
5289 | [[package]]
5290 | name = "version-compare"
5291 | version = "0.2.1"
5292 | source = "registry+https://github.com/rust-lang/crates.io-index"
5293 | checksum = "03c2856837ef78f57382f06b2b8563a2f512f7185d732608fd9176cb3b8edf0e"
5294 | 
5295 | [[package]]
5296 | name = "version_check"
5297 | version = "0.9.5"
5298 | source = "registry+https://github.com/rust-lang/crates.io-index"
5299 | checksum = "0b928f33d975fc6ad9f86c8f283853ad26bdd5b10b7f1542aa2fa15e2289105a"
5300 | 
5301 | [[package]]
5302 | name = "vswhom"
5303 | version = "0.1.0"
5304 | source = "registry+https://github.com/rust-lang/crates.io-index"
5305 | checksum = "be979b7f07507105799e854203b470ff7c78a1639e330a58f183b5fea574608b"
5306 | dependencies = [
5307 |  "libc",
5308 |  "vswhom-sys",
5309 | ]
5310 | 
5311 | [[package]]
5312 | name = "vswhom-sys"
5313 | version = "0.1.3"
5314 | source = "registry+https://github.com/rust-lang/crates.io-index"
5315 | checksum = "fb067e4cbd1ff067d1df46c9194b5de0e98efd2810bbc95c5d5e5f25a3231150"
5316 | dependencies = [
5317 |  "cc",
5318 |  "libc",
5319 | ]
5320 | 
5321 | [[package]]
5322 | name = "walkdir"
5323 | version = "2.5.1"
5324 | source = "registry+https://github.com/rust-lang/crates.io-index"
5325 | checksum = "b42e295b7452c4604982280d8586001fcad9b8b201cac67bca9771e7a7475403"
5326 | dependencies = [
5327 |  "same-file",
5328 |  "winapi-util",
5329 | ]
5330 | 
5331 | [[package]]
5332 | name = "want"
5333 | version = "0.3.2"
5334 | source = "registry+https://github.com/rust-lang/crates.io-index"
5335 | checksum = "ec4cdd0dd910afe868b7ef477227d8d538b46b3075031afee8a9f2acb0a2ed0b"
5336 | dependencies = [
5337 |  "try-lock",
5338 | ]
5339 | 
5340 | [[package]]
5341 | name = "wasi"
5342 | version = "0.11.1+wasi-snapshot-preview1"
5343 | source = "registry+https://github.com/rust-lang/crates.io-index"
5344 | checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"
5345 | 
5346 | [[package]]
5347 | name = "wasip2"
5348 | version = "1.0.4+wasi-0.2.12"
5349 | source = "registry+https://github.com/rust-lang/crates.io-index"
5350 | checksum = "b67efb37e106e55ce722a510d6b5f9c17f083e5fc79afc2badeb12cc313d9487"
5351 | dependencies = [
5352 |  "wit-bindgen",
5353 | ]
5354 | 
5355 | [[package]]
5356 | name = "wasite"
5357 | version = "0.1.0"
5358 | source = "registry+https://github.com/rust-lang/crates.io-index"
5359 | checksum = "b8dad83b4f25e74f184f64c43b150b91efe7647395b42289f38e50566d82855b"
5360 | 
5361 | [[package]]
5362 | name = "wasm-bindgen"
5363 | version = "0.2.130"
5364 | source = "registry+https://github.com/rust-lang/crates.io-index"
5365 | checksum = "a0181c14ddd6c7b8b0b0132a5f1ea2f32be0d893cd3ea97b6e3b28886b8a3d1c"
5366 | dependencies = [
5367 |  "cfg-if",
5368 |  "rustversion",
5369 |  "serde",
5370 |  "wasm-bindgen-macro",
5371 |  "wasm-bindgen-shared",
5372 | ]
5373 | 
5374 | [[package]]
5375 | name = "wasm-bindgen-futures"
5376 | version = "0.4.80"
5377 | source = "registry+https://github.com/rust-lang/crates.io-index"
5378 | checksum = "5e14e0327cb5368ad60ccb22d04a9827a693c95a926d8d125e9fa39e0baec501"
5379 | dependencies = [
5380 |  "js-sys",
5381 |  "tokio",
5382 |  "wasm-bindgen",
5383 | ]
5384 | 
5385 | [[package]]
5386 | name = "wasm-bindgen-macro"
5387 | version = "0.2.130"
5388 | source = "registry+https://github.com/rust-lang/crates.io-index"
5389 | checksum = "6e931a02a39abdbf66966fc35902b5ed58344750a70885bed4ebb3d8eaf28ed9"
5390 | dependencies = [
5391 |  "quote",
5392 |  "wasm-bindgen-macro-support",
5393 | ]
5394 | 
5395 | [[package]]
5396 | name = "wasm-bindgen-macro-support"
5397 | version = "0.2.130"
5398 | source = "registry+https://github.com/rust-lang/crates.io-index"
5399 | checksum = "2ca4b54280e455bd831e33a6b8e734baf432fe63fbc35c42ac14ce67a043a53a"
5400 | dependencies = [
5401 |  "bumpalo",
5402 |  "proc-macro2",
5403 |  "quote",
5404 |  "syn 3.0.10",
5405 |  "wasm-bindgen-shared",
5406 | ]
5407 | 
5408 | [[package]]
5409 | name = "wasm-bindgen-shared"
5410 | version = "0.2.130"
5411 | source = "registry+https://github.com/rust-lang/crates.io-index"
5412 | checksum = "3b1f9c3798725016c6ee5f2f57869ec0831e8bbc0ab0310a86e787e97f41389e"
5413 | dependencies = [
5414 |  "unicode-ident",
5415 | ]
5416 | 
5417 | [[package]]
5418 | name = "wasm-streams"
5419 | version = "0.5.0"
5420 | source = "registry+https://github.com/rust-lang/crates.io-index"
5421 | checksum = "9d1ec4f6517c9e11ae630e200b2b65d193279042e28edd4a2cda233e46670bbb"
5422 | dependencies = [
5423 |  "futures-util",
5424 |  "js-sys",
5425 |  "wasm-bindgen",
5426 |  "wasm-bindgen-futures",
5427 |  "web-sys",
5428 | ]
5429 | 
5430 | [[package]]
5431 | name = "web-sys"
5432 | version = "0.3.107"
5433 | source = "registry+https://github.com/rust-lang/crates.io-index"
5434 | checksum = "d7d179596ff5ec0f6de4db64d54011bde6289cc49603d3a6e4ce3f329207ab88"
5435 | dependencies = [
5436 |  "js-sys",
5437 |  "wasm-bindgen",
5438 | ]
5439 | 
5440 | [[package]]
5441 | name = "web-time"
5442 | version = "1.1.0"
5443 | source = "registry+https://github.com/rust-lang/crates.io-index"
5444 | checksum = "5a6580f308b1fad9207618087a65c04e7a10bc77e02c8e84e9b00dd4b12fa0bb"
5445 | dependencies = [
5446 |  "js-sys",
5447 |  "wasm-bindgen",
5448 | ]
5449 | 
5450 | [[package]]
5451 | name = "web_atoms"
5452 | version = "0.3.0"
5453 | source = "registry+https://github.com/rust-lang/crates.io-index"
5454 | checksum = "7572660c8890448ba236b7376f27e389c6a7e1c70195622faced601f855c0ada"
5455 | dependencies = [
5456 |  "phf",
5457 |  "phf_codegen",
5458 |  "string_cache",
5459 |  "string_cache_codegen",
5460 | ]
5461 | 
5462 | [[package]]
5463 | name = "webkit2gtk"
5464 | version = "3.1.0"
5465 | source = "registry+https://github.com/rust-lang/crates.io-index"
5466 | checksum = "96c626604de3cf25b809e97bdb771509428fbfa6f0b9ed45ef2e8eacedeee3c8"
5467 | dependencies = [
5468 |  "bitflags 2.13.2",
5469 |  "cairo-rs",
5470 |  "gdk",
5471 |  "gdk-sys",
5472 |  "gio",
5473 |  "gio-sys",
5474 |  "glib",
5475 |  "glib-sys",
5476 |  "gobject-sys",
5477 |  "gtk",
5478 |  "gtk-sys",
5479 |  "javascriptcore-rs",
5480 |  "libc",
5481 |  "once_cell",
5482 |  "soup3",
5483 |  "webkit2gtk-sys",
5484 | ]
5485 | 
5486 | [[package]]
5487 | name = "webkit2gtk-sys"
5488 | version = "3.1.0"
5489 | source = "registry+https://github.com/rust-lang/crates.io-index"
5490 | checksum = "99707dd86d56ab2cc7a35b083220067d28f293194f349df3afc92427f230a95b"
5491 | dependencies = [
5492 |  "bitflags 2.13.2",
5493 |  "cairo-sys-rs",
5494 |  "gdk-sys",
5495 |  "gio-sys",
5496 |  "glib-sys",
5497 |  "gobject-sys",
5498 |  "gtk-sys",
5499 |  "javascriptcore-rs-sys",
5500 |  "libc",
5501 |  "pkg-config",
5502 |  "soup3-sys",
5503 |  "system-deps 9.0.1",
5504 | ]
5505 | 
5506 | [[package]]
5507 | name = "webpki-roots"
5508 | version = "1.0.12"
5509 | source = "registry+https://github.com/rust-lang/crates.io-index"
5510 | checksum = "7265c9301c16a8711c992c2d8da90ee77ef54b1ed51482d6dfeb00dc756b1297"
5511 | dependencies = [
5512 |  "rustls-pki-types",
5513 | ]
5514 | 
5515 | [[package]]
5516 | name = "webview2-com"
5517 | version = "0.39.1"
5518 | source = "registry+https://github.com/rust-lang/crates.io-index"
5519 | checksum = "3f89fca7a704cee10dcb3654c1dbb8941d1783132f1917358af75bec37a7d7e6"
5520 | dependencies = [
5521 |  "webview2-com-macros",
5522 |  "webview2-com-sys",
5523 |  "windows",
5524 |  "windows-core",
5525 | ]
5526 | 
5527 | [[package]]
5528 | name = "webview2-com-macros"
5529 | version = "0.8.1"
5530 | source = "registry+https://github.com/rust-lang/crates.io-index"
5531 | checksum = "67a921c1b6914c367b2b823cd4cde6f96beec77d30a939c8199bb377cf9b9b54"
5532 | dependencies = [
5533 |  "proc-macro2",
5534 |  "quote",
5535 |  "syn 2.0.119",
5536 | ]
5537 | 
5538 | [[package]]
5539 | name = "webview2-com-sys"
5540 | version = "0.39.1"
5541 | source = "registry+https://github.com/rust-lang/crates.io-index"
5542 | checksum = "b3a07132775117d6065853d9d1178157b8c90e228de47129d6bce2c7edebedfb"
5543 | dependencies = [
5544 |  "thiserror 2.0.21",
5545 |  "windows",
5546 |  "windows-core",
5547 | ]
5548 | 
5549 | [[package]]
5550 | name = "whoami"
5551 | version = "1.6.1"
5552 | source = "registry+https://github.com/rust-lang/crates.io-index"
5553 | checksum = "5d4a4db5077702ca3015d3d02d74974948aba2ad9e12ab7df718ee64ccd7e97d"
5554 | dependencies = [
5555 |  "libredox",
5556 |  "wasite",
5557 | ]
5558 | 
5559 | [[package]]
5560 | name = "winapi"
5561 | version = "0.3.9"
5562 | source = "registry+https://github.com/rust-lang/crates.io-index"
5563 | checksum = "5c839a674fcd7a98952e593242ea400abe93992746761e38641405d28b00f419"
5564 | dependencies = [
5565 |  "winapi-i686-pc-windows-gnu",
5566 |  "winapi-x86_64-pc-windows-gnu",
5567 | ]
5568 | 
5569 | [[package]]
5570 | name = "winapi-i686-pc-windows-gnu"
5571 | version = "0.4.0"
5572 | source = "registry+https://github.com/rust-lang/crates.io-index"
5573 | checksum = "ac3b87c63620426dd9b991e5ce0329eff545bccbbb34f3be09ff6fb6ab51b7b6"
5574 | 
5575 | [[package]]
5576 | name = "winapi-util"
5577 | version = "0.1.11"
5578 | source = "registry+https://github.com/rust-lang/crates.io-index"
5579 | checksum = "c2a7b1c03c876122aa43f3020e6c3c3ee5c05081c9a00739faf7503aeba10d22"
5580 | dependencies = [
5581 |  "windows-sys 0.61.2",
5582 | ]
5583 | 
5584 | [[package]]
5585 | name = "winapi-x86_64-pc-windows-gnu"
5586 | version = "0.4.0"
5587 | source = "registry+https://github.com/rust-lang/crates.io-index"
5588 | checksum = "712e227841d057c1ee1cd2fb22fa7e5a5461ae8e48fa2ca79ec42cfc1931183f"
5589 | 
5590 | [[package]]
5591 | name = "window-vibrancy"
5592 | version = "0.8.1"
5593 | source = "registry+https://github.com/rust-lang/crates.io-index"
5594 | checksum = "111e51caca442cafd9bab396628ac4d814880eaea4e63dfd76a12e9f342b5580"
5595 | dependencies = [
5596 |  "objc2",
5597 |  "objc2-app-kit",
5598 |  "objc2-core-foundation",
5599 |  "objc2-foundation",
5600 |  "objc2-quartz-core",
5601 |  "raw-window-handle",
5602 |  "windows-sys 0.61.2",
5603 |  "windows-version",
5604 | ]
5605 | 
5606 | [[package]]
5607 | name = "windows"
5608 | version = "0.62.2"
5609 | source = "registry+https://github.com/rust-lang/crates.io-index"
5610 | checksum = "527fadee13e0c05939a6a05d5bd6eec6cd2e3dbd648b9f8e447c6518133d8580"
5611 | dependencies = [
5612 |  "windows-collections",
5613 |  "windows-core",
5614 |  "windows-future",
5615 |  "windows-numerics",
5616 | ]
5617 | 
5618 | [[package]]
5619 | name = "windows-collections"
5620 | version = "0.3.2"
5621 | source = "registry+https://github.com/rust-lang/crates.io-index"
5622 | checksum = "23b2d95af1a8a14a3c7367e1ed4fc9c20e0a26e79551b1454d72583c97cc6610"
5623 | dependencies = [
5624 |  "windows-core",
5625 | ]
5626 | 
5627 | [[package]]
5628 | name = "windows-core"
5629 | version = "0.62.2"
5630 | source = "registry+https://github.com/rust-lang/crates.io-index"
5631 | checksum = "b8e83a14d34d0623b51dce9581199302a221863196a1dde71a7663a4c2be9deb"
5632 | dependencies = [
5633 |  "windows-implement",
5634 |  "windows-interface",
5635 |  "windows-link 0.2.1",
5636 |  "windows-result",
5637 |  "windows-strings",
5638 | ]
5639 | 
5640 | [[package]]
5641 | name = "windows-future"
5642 | version = "0.3.2"
5643 | source = "registry+https://github.com/rust-lang/crates.io-index"
5644 | checksum = "e1d6f90251fe18a279739e78025bd6ddc52a7e22f921070ccdc67dde84c605cb"
5645 | dependencies = [
5646 |  "windows-core",
5647 |  "windows-link 0.2.1",
5648 |  "windows-threading",
5649 | ]
5650 | 
5651 | [[package]]
5652 | name = "windows-implement"
5653 | version = "0.60.2"
5654 | source = "registry+https://github.com/rust-lang/crates.io-index"
5655 | checksum = "053e2e040ab57b9dc951b72c264860db7eb3b0200ba345b4e4c3b14f67855ddf"
5656 | dependencies = [
5657 |  "proc-macro2",
5658 |  "quote",
5659 |  "syn 2.0.119",
5660 | ]
5661 | 
5662 | [[package]]
5663 | name = "windows-interface"
5664 | version = "0.59.3"
5665 | source = "registry+https://github.com/rust-lang/crates.io-index"
5666 | checksum = "3f316c4a2570ba26bbec722032c4099d8c8bc095efccdc15688708623367e358"
5667 | dependencies = [
5668 |  "proc-macro2",
5669 |  "quote",
5670 |  "syn 2.0.119",
5671 | ]
5672 | 
5673 | [[package]]
5674 | name = "windows-link"
5675 | version = "0.2.1"
5676 | source = "registry+https://github.com/rust-lang/crates.io-index"
5677 | checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"
5678 | 
5679 | [[package]]
5680 | name = "windows-link"
5681 | version = "0.101.0"
5682 | source = "registry+https://github.com/rust-lang/crates.io-index"
5683 | checksum = "f4e57b2aae53a240c62b65069a63eaf8d5fa747f5d0d8e670c5210a98847bce4"
5684 | 
5685 | [[package]]
5686 | name = "windows-numerics"
5687 | version = "0.3.1"
5688 | source = "registry+https://github.com/rust-lang/crates.io-index"
5689 | checksum = "6e2e40844ac143cdb44aead537bbf727de9b044e107a0f1220392177d15b0f26"
5690 | dependencies = [
5691 |  "windows-core",
5692 |  "windows-link 0.2.1",
5693 | ]
5694 | 
5695 | [[package]]
5696 | name = "windows-result"
5697 | version = "0.4.1"
5698 | source = "registry+https://github.com/rust-lang/crates.io-index"
5699 | checksum = "7781fa89eaf60850ac3d2da7af8e5242a5ea78d1a11c49bf2910bb5a73853eb5"
5700 | dependencies = [
5701 |  "windows-link 0.2.1",
5702 | ]
5703 | 
5704 | [[package]]
5705 | name = "windows-strings"
5706 | version = "0.5.1"
5707 | source = "registry+https://github.com/rust-lang/crates.io-index"
5708 | checksum = "7837d08f69c77cf6b07689544538e017c1bfcf57e34b4c0ff58e6c2cd3b37091"
5709 | dependencies = [
5710 |  "windows-link 0.2.1",
5711 | ]
5712 | 
5713 | [[package]]
5714 | name = "windows-sys"
5715 | version = "0.45.0"
5716 | source = "registry+https://github.com/rust-lang/crates.io-index"
5717 | checksum = "75283be5efb2831d37ea142365f009c02ec203cd29a3ebecbc093d52315b66d0"
5718 | dependencies = [
5719 |  "windows-targets 0.42.2",
5720 | ]
5721 | 
5722 | [[package]]
5723 | name = "windows-sys"
5724 | version = "0.48.0"
5725 | source = "registry+https://github.com/rust-lang/crates.io-index"
5726 | checksum = "677d2418bec65e3338edb076e806bc1ec15693c5d0104683f2efe857f61056a9"
5727 | dependencies = [
5728 |  "windows-targets 0.48.5",
5729 | ]
5730 | 
5731 | [[package]]
5732 | name = "windows-sys"
5733 | version = "0.52.0"
5734 | source = "registry+https://github.com/rust-lang/crates.io-index"
5735 | checksum = "282be5f36a8ce781fad8c8ae18fa3f9beff57ec1b52cb3de0789201425d9a33d"
5736 | dependencies = [
5737 |  "windows-targets 0.52.6",
5738 | ]
5739 | 
5740 | [[package]]
5741 | name = "windows-sys"
5742 | version = "0.61.2"
5743 | source = "registry+https://github.com/rust-lang/crates.io-index"
5744 | checksum = "ae137229bcbd6cdf0f7b80a31df61766145077ddf49416a728b02cb3921ff3fc"
5745 | dependencies = [
5746 |  "windows-link 0.2.1",
5747 | ]
5748 | 
5749 | [[package]]
5750 | name = "windows-sys"
5751 | version = "0.101.0"
5752 | source = "registry+https://github.com/rust-lang/crates.io-index"
5753 | checksum = "eed2df9f5f458664c87437f6758f0d93085b06433bf66b2b84c23c19f3d2012c"
5754 | dependencies = [
5755 |  "windows-link 0.101.0",
5756 | ]
5757 | 
5758 | [[package]]
5759 | name = "windows-targets"
5760 | version = "0.42.2"
5761 | source = "registry+https://github.com/rust-lang/crates.io-index"
5762 | checksum = "8e5180c00cd44c9b1c88adb3693291f1cd93605ded80c250a75d472756b4d071"
5763 | dependencies = [
5764 |  "windows_aarch64_gnullvm 0.42.2",
5765 |  "windows_aarch64_msvc 0.42.2",
5766 |  "windows_i686_gnu 0.42.2",
5767 |  "windows_i686_msvc 0.42.2",
5768 |  "windows_x86_64_gnu 0.42.2",
5769 |  "windows_x86_64_gnullvm 0.42.2",
5770 |  "windows_x86_64_msvc 0.42.2",
5771 | ]
5772 | 
5773 | [[package]]
5774 | name = "windows-targets"
5775 | version = "0.48.5"
5776 | source = "registry+https://github.com/rust-lang/crates.io-index"
5777 | checksum = "9a2fa6e2155d7247be68c096456083145c183cbbbc2764150dda45a87197940c"
5778 | dependencies = [
5779 |  "windows_aarch64_gnullvm 0.48.5",
5780 |  "windows_aarch64_msvc 0.48.5",
5781 |  "windows_i686_gnu 0.48.5",
5782 |  "windows_i686_msvc 0.48.5",
5783 |  "windows_x86_64_gnu 0.48.5",
5784 |  "windows_x86_64_gnullvm 0.48.5",
5785 |  "windows_x86_64_msvc 0.48.5",
5786 | ]
5787 | 
5788 | [[package]]
5789 | name = "windows-targets"
5790 | version = "0.52.6"
5791 | source = "registry+https://github.com/rust-lang/crates.io-index"
5792 | checksum = "9b724f72796e036ab90c1021d4780d4d3d648aca59e491e6b98e725b84e99973"
5793 | dependencies = [
5794 |  "windows_aarch64_gnullvm 0.52.6",
5795 |  "windows_aarch64_msvc 0.52.6",
5796 |  "windows_i686_gnu 0.52.6",
5797 |  "windows_i686_gnullvm",
5798 |  "windows_i686_msvc 0.52.6",
5799 |  "windows_x86_64_gnu 0.52.6",
5800 |  "windows_x86_64_gnullvm 0.52.6",
5801 |  "windows_x86_64_msvc 0.52.6",
5802 | ]
5803 | 
5804 | [[package]]
5805 | name = "windows-threading"
5806 | version = "0.2.1"
5807 | source = "registry+https://github.com/rust-lang/crates.io-index"
5808 | checksum = "3949bd5b99cafdf1c7ca86b43ca564028dfe27d66958f2470940f73d86d75b37"
5809 | dependencies = [
5810 |  "windows-link 0.2.1",
5811 | ]
5812 | 
5813 | [[package]]
5814 | name = "windows-version"
5815 | version = "0.1.7"
5816 | source = "registry+https://github.com/rust-lang/crates.io-index"
5817 | checksum = "e4060a1da109b9d0326b7262c8e12c84df67cc0dbc9e33cf49e01ccc2eb63631"
5818 | dependencies = [
5819 |  "windows-link 0.2.1",
5820 | ]
5821 | 
5822 | [[package]]
5823 | name = "windows_aarch64_gnullvm"
5824 | version = "0.42.2"
5825 | source = "registry+https://github.com/rust-lang/crates.io-index"
5826 | checksum = "597a5118570b68bc08d8d59125332c54f1ba9d9adeedeef5b99b02ba2b0698f8"
5827 | 
5828 | [[package]]
5829 | name = "windows_aarch64_gnullvm"
5830 | version = "0.48.5"
5831 | source = "registry+https://github.com/rust-lang/crates.io-index"
5832 | checksum = "2b38e32f0abccf9987a4e3079dfb67dcd799fb61361e53e2882c3cbaf0d905d8"
5833 | 
5834 | [[package]]
5835 | name = "windows_aarch64_gnullvm"
5836 | version = "0.52.6"
5837 | source = "registry+https://github.com/rust-lang/crates.io-index"
5838 | checksum = "32a4622180e7a0ec044bb555404c800bc9fd9ec262ec147edd5989ccd0c02cd3"
5839 | 
5840 | [[package]]
5841 | name = "windows_aarch64_msvc"
5842 | version = "0.42.2"
5843 | source = "registry+https://github.com/rust-lang/crates.io-index"
5844 | checksum = "e08e8864a60f06ef0d0ff4ba04124db8b0fb3be5776a5cd47641e942e58c4d43"
5845 | 
5846 | [[package]]
5847 | name = "windows_aarch64_msvc"
5848 | version = "0.48.5"
5849 | source = "registry+https://github.com/rust-lang/crates.io-index"
5850 | checksum = "dc35310971f3b2dbbf3f0690a219f40e2d9afcf64f9ab7cc1be722937c26b4bc"
5851 | 
5852 | [[package]]
5853 | name = "windows_aarch64_msvc"
5854 | version = "0.52.6"
5855 | source = "registry+https://github.com/rust-lang/crates.io-index"
5856 | checksum = "09ec2a7bb152e2252b53fa7803150007879548bc709c039df7627cabbd05d469"
5857 | 
5858 | [[package]]
5859 | name = "windows_i686_gnu"
5860 | version = "0.42.2"
5861 | source = "registry+https://github.com/rust-lang/crates.io-index"
5862 | checksum = "c61d927d8da41da96a81f029489353e68739737d3beca43145c8afec9a31a84f"
5863 | 
5864 | [[package]]
5865 | name = "windows_i686_gnu"
5866 | version = "0.48.5"
5867 | source = "registry+https://github.com/rust-lang/crates.io-index"
5868 | checksum = "a75915e7def60c94dcef72200b9a8e58e5091744960da64ec734a6c6e9b3743e"
5869 | 
5870 | [[package]]
5871 | name = "windows_i686_gnu"
5872 | version = "0.52.6"
5873 | source = "registry+https://github.com/rust-lang/crates.io-index"
5874 | checksum = "8e9b5ad5ab802e97eb8e295ac6720e509ee4c243f69d781394014ebfe8bbfa0b"
5875 | 
5876 | [[package]]
5877 | name = "windows_i686_gnullvm"
5878 | version = "0.52.6"
5879 | source = "registry+https://github.com/rust-lang/crates.io-index"
5880 | checksum = "0eee52d38c090b3caa76c563b86c3a4bd71ef1a819287c19d586d7334ae8ed66"
5881 | 
5882 | [[package]]
5883 | name = "windows_i686_msvc"
5884 | version = "0.42.2"
5885 | source = "registry+https://github.com/rust-lang/crates.io-index"
5886 | checksum = "44d840b6ec649f480a41c8d80f9c65108b92d89345dd94027bfe06ac444d1060"
5887 | 
5888 | [[package]]
5889 | name = "windows_i686_msvc"
5890 | version = "0.48.5"
5891 | source = "registry+https://github.com/rust-lang/crates.io-index"
5892 | checksum = "8f55c233f70c4b27f66c523580f78f1004e8b5a8b659e05a4eb49d4166cca406"
5893 | 
5894 | [[package]]
5895 | name = "windows_i686_msvc"
5896 | version = "0.52.6"
5897 | source = "registry+https://github.com/rust-lang/crates.io-index"
5898 | checksum = "240948bc05c5e7c6dabba28bf89d89ffce3e303022809e73deaefe4f6ec56c66"
5899 | 
5900 | [[package]]
5901 | name = "windows_x86_64_gnu"
5902 | version = "0.42.2"
5903 | source = "registry+https://github.com/rust-lang/crates.io-index"
5904 | checksum = "8de912b8b8feb55c064867cf047dda097f92d51efad5b491dfb98f6bbb70cb36"
5905 | 
5906 | [[package]]
5907 | name = "windows_x86_64_gnu"
5908 | version = "0.48.5"
5909 | source = "registry+https://github.com/rust-lang/crates.io-index"
5910 | checksum = "53d40abd2583d23e4718fddf1ebec84dbff8381c07cae67ff7768bbf19c6718e"
5911 | 
5912 | [[package]]
5913 | name = "windows_x86_64_gnu"
5914 | version = "0.52.6"
5915 | source = "registry+https://github.com/rust-lang/crates.io-index"
5916 | checksum = "147a5c80aabfbf0c7d901cb5895d1de30ef2907eb21fbbab29ca94c5b08b1a78"
5917 | 
5918 | [[package]]
5919 | name = "windows_x86_64_gnullvm"
5920 | version = "0.42.2"
5921 | source = "registry+https://github.com/rust-lang/crates.io-index"
5922 | checksum = "26d41b46a36d453748aedef1486d5c7a85db22e56aff34643984ea85514e94a3"
5923 | 
5924 | [[package]]
5925 | name = "windows_x86_64_gnullvm"
5926 | version = "0.48.5"
5927 | source = "registry+https://github.com/rust-lang/crates.io-index"
5928 | checksum = "0b7b52767868a23d5bab768e390dc5f5c55825b6d30b86c844ff2dc7414044cc"
5929 | 
5930 | [[package]]
5931 | name = "windows_x86_64_gnullvm"
5932 | version = "0.52.6"
5933 | source = "registry+https://github.com/rust-lang/crates.io-index"
5934 | checksum = "24d5b23dc417412679681396f2b49f3de8c1473deb516bd34410872eff51ed0d"
5935 | 
5936 | [[package]]
5937 | name = "windows_x86_64_msvc"
5938 | version = "0.42.2"
5939 | source = "registry+https://github.com/rust-lang/crates.io-index"
5940 | checksum = "9aec5da331524158c6d1a4ac0ab1541149c0b9505fde06423b02f5ef0106b9f0"
5941 | 
5942 | [[package]]
5943 | name = "windows_x86_64_msvc"
5944 | version = "0.48.5"
5945 | source = "registry+https://github.com/rust-lang/crates.io-index"
5946 | checksum = "ed94fce61571a4006852b7389a063ab983c02eb1bb37b47f8272ce92d06d9538"
5947 | 
5948 | [[package]]
5949 | name = "windows_x86_64_msvc"
5950 | version = "0.52.6"
5951 | source = "registry+https://github.com/rust-lang/crates.io-index"
5952 | checksum = "589f6da84c646204747d1270a2a5661ea66ed1cced2631d546fdfb155959f9ec"
5953 | 
5954 | [[package]]
5955 | name = "winnow"
5956 | version = "1.0.5"
5957 | source = "registry+https://github.com/rust-lang/crates.io-index"
5958 | checksum = "8c3b93199df0ab874cdf0c6a94f0a0dc3423fe41f1cafb62b8bd7b1deb277aef"
5959 | dependencies = [
5960 |  "memchr",
5961 | ]
5962 | 
5963 | [[package]]
5964 | name = "winreg"
5965 | version = "0.56.0"
5966 | source = "registry+https://github.com/rust-lang/crates.io-index"
5967 | checksum = "7d6f32a0ff4a9f6f01231eb2059cc85479330739333e0e58cadf03b6af2cca10"
5968 | dependencies = [
5969 |  "cfg-if",
5970 |  "windows-sys 0.61.2",
5971 | ]
5972 | 
5973 | [[package]]
5974 | name = "wit-bindgen"
5975 | version = "0.57.1"
5976 | source = "registry+https://github.com/rust-lang/crates.io-index"
5977 | checksum = "1ebf944e87a7c253233ad6766e082e3cd714b5d03812acc24c318f549614536e"
5978 | 
5979 | [[package]]
5980 | name = "writeable"
5981 | version = "0.6.4"
5982 | source = "registry+https://github.com/rust-lang/crates.io-index"
5983 | checksum = "3ad82d2a33cdc9674dc7465672f271e096168fcdbe0f799d9e6db8c5892679dc"
5984 | 
5985 | [[package]]
5986 | name = "wry"
5987 | version = "0.58.2"
5988 | source = "registry+https://github.com/rust-lang/crates.io-index"
5989 | checksum = "a9fadb3ce0a4ec6f7acddf364af8bbf14f5a1e532e5d5eed3b8141cdd3b3a774"
5990 | dependencies = [
5991 |  "base64 0.23.1",
5992 |  "block2",
5993 |  "cookie",
5994 |  "crossbeam-channel",
5995 |  "dirs",
5996 |  "dom_query",
5997 |  "dpi",
5998 |  "dunce",
5999 |  "gdkx11",
6000 |  "gtk",
6001 |  "http",
6002 |  "javascriptcore-rs",
6003 |  "jni",
6004 |  "libc",
6005 |  "ndk",
6006 |  "objc2",
6007 |  "objc2-app-kit",
6008 |  "objc2-core-foundation",
6009 |  "objc2-foundation",
6010 |  "objc2-ui-kit",
6011 |  "objc2-web-kit",
6012 |  "percent-encoding",
6013 |  "raw-window-handle",
6014 |  "sha2 0.11.3",
6015 |  "soup3",
6016 |  "tao-macros",
6017 |  "thiserror 2.0.21",
6018 |  "url",
6019 |  "webkit2gtk",
6020 |  "webkit2gtk-sys",
6021 |  "webview2-com",
6022 |  "windows",
6023 |  "windows-core",
6024 |  "windows-version",
6025 |  "x11-dl",
6026 | ]
6027 | 
6028 | [[package]]
6029 | name = "x11"
6030 | version = "2.21.0"
6031 | source = "registry+https://github.com/rust-lang/crates.io-index"
6032 | checksum = "502da5464ccd04011667b11c435cb992822c2c0dbde1770c988480d312a0db2e"
6033 | dependencies = [
6034 |  "libc",
6035 |  "pkg-config",
6036 | ]
6037 | 
6038 | [[package]]
6039 | name = "x11-dl"
6040 | version = "2.21.0"
6041 | source = "registry+https://github.com/rust-lang/crates.io-index"
6042 | checksum = "38735924fedd5314a6e548792904ed8c6de6636285cb9fec04d5b1db85c1516f"
6043 | dependencies = [
6044 |  "libc",
6045 |  "once_cell",
6046 |  "pkg-config",
6047 | ]
6048 | 
6049 | [[package]]
6050 | name = "yoke"
6051 | version = "0.8.4"
6052 | source = "registry+https://github.com/rust-lang/crates.io-index"
6053 | checksum = "417ef3fcf6c300b7dbd25c85531a746931c02ad536f3cf4786ed1e88223340b3"
6054 | dependencies = [
6055 |  "stable_deref_trait",
6056 |  "yoke-derive",
6057 |  "zerofrom",
6058 | ]
6059 | 
6060 | [[package]]
6061 | name = "yoke-derive"
6062 | version = "0.8.4"
6063 | source = "registry+https://github.com/rust-lang/crates.io-index"
6064 | checksum = "ec8ebde2db3681e8c9980cc27822030e68752690ddfa9473e739aeb4dbde6d71"
6065 | dependencies = [
6066 |  "proc-macro2",
6067 |  "quote",
6068 |  "syn 3.0.10",
6069 |  "synstructure",
6070 | ]
6071 | 
6072 | [[package]]
6073 | name = "zbus"
6074 | version = "5.19.0"
6075 | source = "registry+https://github.com/rust-lang/crates.io-index"
6076 | checksum = "5db4be7c075cb421e4b7ee645541604239bd243ba7c357511f4ff3a74b555907"
6077 | dependencies = [
6078 |  "async-broadcast",
6079 |  "async-executor",
6080 |  "async-io",
6081 |  "async-lock",
6082 |  "async-process",
6083 |  "async-recursion",
6084 |  "async-task",
6085 |  "async-trait",
6086 |  "blocking",
6087 |  "enumflags2",
6088 |  "event-listener",
6089 |  "futures-core",
6090 |  "futures-lite",
6091 |  "hex",
6092 |  "libc",
6093 |  "ordered-stream",
6094 |  "rustix",
6095 |  "serde",
6096 |  "serde_repr",
6097 |  "tracing",
6098 |  "uds_windows",
6099 |  "uuid",
6100 |  "windows-sys 0.61.2",
6101 |  "winnow",
6102 |  "zbus_macros",
6103 |  "zbus_names",
6104 |  "zvariant",
6105 | ]
6106 | 
6107 | [[package]]
6108 | name = "zbus_macros"
6109 | version = "5.19.0"
6110 | source = "registry+https://github.com/rust-lang/crates.io-index"
6111 | checksum = "2990635d09ade6df1868f72f8cac69a876a90981e8bd3c40b1be413f8dc88f40"
6112 | dependencies = [
6113 |  "proc-macro-crate",
6114 |  "proc-macro2",
6115 |  "quote",
6116 |  "syn 3.0.10",
6117 |  "zbus_names",
6118 |  "zvariant",
6119 |  "zvariant_utils",
6120 | ]
6121 | 
6122 | [[package]]
6123 | name = "zbus_names"
6124 | version = "4.3.5"
6125 | source = "registry+https://github.com/rust-lang/crates.io-index"
6126 | checksum = "812a12be4ead7a59e18ea8f047d08add0066b73bc62fc1467066a2472ae088dd"
6127 | dependencies = [
6128 |  "serde",
6129 |  "winnow",
6130 |  "zvariant",
6131 | ]
6132 | 
6133 | [[package]]
6134 | name = "zcheapstr"
6135 | version = "1.4.0"
6136 | source = "registry+https://github.com/rust-lang/crates.io-index"
6137 | checksum = "2da34e7164b75d803c3197b86e6cf61b874106fbd472c5082575a8bc5fbd0907"
6138 | dependencies = [
6139 |  "serde",
6140 | ]
6141 | 
6142 | [[package]]
6143 | name = "zerocopy"
6144 | version = "0.8.66"
6145 | source = "registry+https://github.com/rust-lang/crates.io-index"
6146 | checksum = "cba8a86aee14fc8cc6c208af60854b3d4ab7185a9a369a12c648faa2716ff42a"
6147 | dependencies = [
6148 |  "zerocopy-derive",
6149 | ]
6150 | 
6151 | [[package]]
6152 | name = "zerocopy-derive"
6153 | version = "0.8.66"
6154 | source = "registry+https://github.com/rust-lang/crates.io-index"
6155 | checksum = "f89bca3b96ceb3cfcb4572790402f977442270d252b9a8504ebc258760c55f94"
6156 | dependencies = [
6157 |  "proc-macro2",
6158 |  "quote",
6159 |  "syn 2.0.119",
6160 | ]
6161 | 
6162 | [[package]]
6163 | name = "zerofrom"
6164 | version = "0.1.8"
6165 | source = "registry+https://github.com/rust-lang/crates.io-index"
6166 | checksum = "0ec05a11813ea801ff6d75110ad09cd0824ddba17dfe17128ea0d5f68e6c5272"
6167 | dependencies = [
6168 |  "zerofrom-derive",
6169 | ]
6170 | 
6171 | [[package]]
6172 | name = "zerofrom-derive"
6173 | version = "0.1.8"
6174 | source = "registry+https://github.com/rust-lang/crates.io-index"
6175 | checksum = "f75b4683f6c7f45248d4d64056a24298c6281e0993356d7d1b4a1a962ef10d4a"
6176 | dependencies = [
6177 |  "proc-macro2",
6178 |  "quote",
6179 |  "syn 3.0.10",
6180 |  "synstructure",
6181 | ]
6182 | 
6183 | [[package]]
6184 | name = "zeroize"
6185 | version = "1.9.2"
6186 | source = "registry+https://github.com/rust-lang/crates.io-index"
6187 | checksum = "85ccff8a4805aba1eaa4cd4afcd49f7557dd2cf5fd79ffc37f8959466effc5aa"
6188 | 
6189 | [[package]]
6190 | name = "zerotrie"
6191 | version = "0.2.5"
6192 | source = "registry+https://github.com/rust-lang/crates.io-index"
6193 | checksum = "4ea269c3bd32f0a32c321907a2ae912ba6f4649bb0fc764a15627e99a7095a3f"
6194 | dependencies = [
6195 |  "displaydoc",
6196 |  "yoke",
6197 |  "zerofrom",
6198 | ]
6199 | 
6200 | [[package]]
6201 | name = "zerovec"
6202 | version = "0.11.9"
6203 | source = "registry+https://github.com/rust-lang/crates.io-index"
6204 | checksum = "f58a2799cfe9a1670c7ea8edbd52ef8edb93cb37a7f83bf31ba9e35d9dae6a40"
6205 | dependencies = [
6206 |  "yoke",
6207 |  "zerofrom",
6208 |  "zerovec-derive",
6209 | ]
6210 | 
6211 | [[package]]
6212 | name = "zerovec-derive"
6213 | version = "0.11.7"
6214 | source = "registry+https://github.com/rust-lang/crates.io-index"
6215 | checksum = "c3743ddbf47738d929cd1ae2e199d40d0162979dfe31aef8ae646d2bf00bf97a"
6216 | dependencies = [
6217 |  "proc-macro2",
6218 |  "quote",
6219 |  "syn 3.0.10",
6220 | ]
6221 | 
6222 | [[package]]
6223 | name = "zlib-rs"
6224 | version = "0.6.9"
6225 | source = "registry+https://github.com/rust-lang/crates.io-index"
6226 | checksum = "aa76918995d776d9dd34d371030be228d021137449771493d56e29f77e4148ac"
6227 | 
6228 | [[package]]
6229 | name = "zmij"
6230 | version = "1.0.23"
6231 | source = "registry+https://github.com/rust-lang/crates.io-index"
6232 | checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"
6233 | 
6234 | [[package]]
6235 | name = "zvariant"
6236 | version = "5.15.1"
6237 | source = "registry+https://github.com/rust-lang/crates.io-index"
6238 | checksum = "80bf6d6cd6a4b601acb64cfb8284cdc643fcfa75ef26ae3c46ec8aa4e8a1fbb7"
6239 | dependencies = [
6240 |  "endi",
6241 |  "enumflags2",
6242 |  "serde",
6243 |  "winnow",
6244 |  "zcheapstr",
6245 |  "zvariant_derive",
6246 |  "zvariant_utils",
6247 | ]
6248 | 
6249 | [[package]]
6250 | name = "zvariant_derive"
6251 | version = "5.15.1"
6252 | source = "registry+https://github.com/rust-lang/crates.io-index"
6253 | checksum = "ef2672456ba1cb54b5eaec136e63135b3c7495fb938e53b28a62e633496d486d"
6254 | dependencies = [
6255 |  "proc-macro-crate",
6256 |  "proc-macro2",
6257 |  "quote",
6258 |  "syn 3.0.10",
6259 |  "zvariant_utils",
6260 | ]
6261 | 
6262 | [[package]]
6263 | name = "zvariant_utils"
6264 | version = "4.2.0"
6265 | source = "registry+https://github.com/rust-lang/crates.io-index"
6266 | checksum = "bad0294361a320b694a328460dc73add56c306150f5cb6bfafc44446120008a3"
6267 | dependencies = [
6268 |  "proc-macro2",
6269 |  "quote",
6270 |  "serde",
6271 |  "syn 3.0.10",
6272 |  "winnow",
6273 | ]
```

## apps/pos/src-tauri/Cargo.toml
```
   1 | [package]
   2 | name = "app"
   3 | version = "0.1.0"
   4 | description = "A Tauri App"
   5 | authors = ["you"]
   6 | license = ""
   7 | repository = ""
   8 | edition = "2024"
   9 | rust-version = "1.92"
  10 | 
  11 | # See more keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
  12 | 
  13 | [lib]
  14 | name = "app_lib"
  15 | crate-type = ["staticlib", "cdylib", "rlib"]
  16 | 
  17 | [build-dependencies]
  18 | tauri-build = { version = "2.8.0", features = [] }
  19 | 
  20 | [dependencies]
  21 | serde_json = "1.0"
  22 | serde = { version = "1.0", features = ["derive"] }
  23 | log = "0.4"
  24 | tauri = { version = "2.13.0", features = ["protocol-asset"] }
  25 | tauri-plugin-log = "2"
  26 | tauri-plugin-sharekit = "0.4.0-rc.8"
  27 | tauri-plugin-opener = "2"
  28 | tauri-plugin-fs = "2"
  29 | sqlx = { version = "0.8", features = ["runtime-tokio", "sqlite", "migrate"] }
  30 | # Bundled SQLite (spec §5 Task 3): sqlx 0.8 exposes the bundled libsqlite3-sys
  31 | # feature on sqlx-sqlite only; feature unification enables it for sqlx's sqlite.
  32 | sqlx-sqlite = { version = "0.8", features = ["bundled"] }
  33 | uuid = { version = "1", features = ["v4"] }
  34 | tokio = { version = "1", features = ["sync", "net", "io-util", "time"] }
  35 | flate2 = "1"
  36 | sha2 = "0.10"
  37 | ed25519-dalek = "2"
  38 | base64 = "0.22"
  39 | reqwest = { version = "0.12", default-features = false, features = ["json", "rustls-tls"] }
  40 | rust_decimal = "1"
  41 | serialport = "4"
  42 | [target.'cfg(any(target_os = "android", target_os = "ios"))'.dependencies]
  43 | tauri-plugin-barcode-scanner = "2"
  44 | 
  45 | [target.'cfg(target_os = "android")'.dependencies]
  46 | jni = "0.21"
  47 | ndk-context = "0.1"
```

## apps/pos/src-tauri/migrations/0010_b10_license_lease.sql
```
   1 | CREATE TABLE IF NOT EXISTS license_keys (
   2 |   id TEXT PRIMARY KEY,
   3 |   key_text TEXT NOT NULL UNIQUE,
   4 |   issued_at TEXT NOT NULL,
   5 |   expires_at TEXT NOT NULL,
   6 |   plan TEXT NOT NULL,
   7 |   signature TEXT NOT NULL,
   8 |   created_at TEXT NOT NULL
   9 | );
  10 | CREATE TABLE IF NOT EXISTS leases (
  11 |   id TEXT PRIMARY KEY,
  12 |   license_key TEXT NOT NULL REFERENCES license_keys(key_text),
  13 |   last_seen TEXT NOT NULL,
  14 |   expires_at TEXT NOT NULL,
  15 |   updated_at TEXT NOT NULL
  16 | );
  17 | CREATE INDEX IF NOT EXISTS idx_leases_license_key ON leases(license_key);
```

## apps/pos/src-tauri/src/lib.rs
```
[SKIPPED: 442074 bytes exceeds 200000 limit]
```

## apps/pos/src-tauri/tauri.conf.json
```
   1 | {
   2 |   "$schema": "https://schema.tauri.app/config/2",
   3 |   "productName": "hal-khata",
   4 |   "version": "0.1.0",
   5 |   "identifier": "com.halkhata.pos",
   6 |   "plugins": {
   7 |     "sharekit": null,
   8 |     "opener": {},
   9 |     "fs": null,
  10 |     "barcode-scanner": null
  11 |   },
  12 |   "build": {
  13 |     "frontendDist": "../dist",
  14 |     "devUrl": "http://localhost:1420",
  15 |     "beforeDevCommand": "npm run dev",
  16 |     "beforeBuildCommand": "npm run build"
  17 |   },
  18 |   "app": {
  19 |     "windows": [
  20 |       {
  21 |         "title": "Hal-Khata POS",
  22 |         "width": 800,
  23 |         "height": 600,
  24 |         "resizable": true,
  25 |         "fullscreen": false
  26 |       }
  27 |     ],
  28 |     "security": {
  29 |       "csp": null,
  30 |       "assetProtocol": {
  31 |         "enable": true,
  32 |         "scope": [
  33 |           "$APPDATA/product_images/**"
  34 |         ]
  35 |       }
  36 |     }
  37 |   },
  38 |   "bundle": {
  39 |     "active": true,
  40 |     "targets": "all",
  41 |     "icon": [
  42 |       "icons/32x32.png",
  43 |       "icons/128x128.png",
  44 |       "icons/128x128@2x.png",
  45 |       "icons/icon.icns",
  46 |       "icons/icon.ico"
  47 |     ],
  48 |     "android": {
  49 |       "debugApplicationIdSuffix": ".debug"
  50 |     }
  51 |   }
  52 | }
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
  40 |   type Product, type Customer, type CartItem, type HeldBill, type Invoice,
  41 |   type StockInsight, type KhataEntry, type Unit, type PosApi, type Result,
  42 |   type StoreSettings, type ProductBatch, type ImportProduct, type ImportResult,
  43 |   type PrintResult, type PrinterInfo, type StoreSettingsHardware, type ScanVariantItem,
  44 |   type RoundOffMode, type InsightsReport, type BackupArtifact, type GoogleDriveBackupInfo,
  45 |   type LicenseCheckResult,
  46 | } from "./services/posApi";
  47 | 
  48 | // Bottom tab bar (b-03 D12/D13 + b-07 D1/D2): 1-word labels, custom SVG icons.
  49 | export type PosThemeSlug = "stone" | "y2k";
  50 | export type ColorMode = "light" | "dark";
  51 | export const ThemeContext = createContext<{
  52 |   currentTheme: PosThemeSlug; toggleTheme: () => void;
  53 |   colorMode: ColorMode; toggleColorMode: () => void;
  54 | }>({
  55 |   currentTheme: "stone",
  56 |   toggleTheme: () => undefined,
  57 |   colorMode: "light",
  58 |   toggleColorMode: () => undefined,
  59 | });
  60 | export function usePosTheme() {
  61 |   return useContext(ThemeContext);
  62 | }
  63 | 
  64 | export type SvgIconName =
  65 |   | "bill" | "history" | "stock" | "khata" | "scan" | "account"
  66 |   | "pause" | "qr" | "camera" | "file" | "message" | "check" | "trash"
  67 |   | "sun" | "moon" | "chevron-down" | "close";
  68 | 
  69 | const ICON_PATHS: Record<SvgIconName, ReactElement> = {
  70 |   bill: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>),
  71 |   history: (<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>),
  72 |   stock: (<><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>),
  73 |   khata: (<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>),
  74 |   scan: (<><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M7 8v8" /><path d="M11 8v8" /><path d="M15 8v8" /><path d="M18 8v8" /></>),
  75 |   account: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></>),
  76 |   pause: (<><circle cx="12" cy="12" r="10" /><line x1="10" y1="15" x2="10" y2="9" /><line x1="14" y1="15" x2="14" y2="9" /></>),
  77 |   qr: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3z" /><path d="M21 14v.01" /><path d="M14 21v.01" /><path d="M21 21v.01" /><path d="M17 17h4v4h-4z" /></>),
  78 |   camera: (<><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></>),
  79 |   file: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M10 13c-.5.5-1 1-1 2s.5 1.5 1 2" /><path d="M14 13c.5.5 1 1 1 2s-.5 1.5-1 2" /></>),
  80 |   message: (<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></>),
  81 |   check: (<polyline points="20 6 9 17 4 12" />),
  82 |   trash: (<><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></>),
  83 |   sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></>),
  84 |   moon: (<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />),
  85 |   "chevron-down": (<polyline points="6 9 12 15 18 9" />),
  86 |   close: (<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>),
  87 | };
  88 | 
  89 | export function SvgIcon({ name }: { name: SvgIconName }) {
  90 |   return (
  91 |     <svg
  92 |       viewBox="0 0 24 24"
  93 |       fill="none"
  94 |       stroke="currentColor"
  95 |       strokeWidth={2}
  96 |       strokeLinecap="round"
  97 |       strokeLinejoin="round"
  98 |       aria-hidden="true"
  99 |       focusable="false"
 100 |       style={{ width: "1.5rem", height: "1.5rem", flexShrink: 0 }}
 101 |     >
 102 |       {ICON_PATHS[name]}
 103 |     </svg>
 104 |   );
 105 | }
 106 | 
 107 | // b-10 bottom tab bar: Bill / Stock / Khata / Acc (History opens from Bill header).
 108 | const BOTTOM_TABS = [
 109 |   { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
 110 |   { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
 111 |   { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
 112 | ] as const;
 113 | const ROUTES = [
 114 |   { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
 115 |   { path: "/history", label: "History", icon: "history" as SvgIconName },
 116 |   { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
 117 |   { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
 118 | ] as const;
 119 | type RoutePath = (typeof ROUTES)[number]["path"];
 120 | // /insights is reachable from the Account drawer (Stats moved off bottom nav).
 121 | type AnyRoute = RoutePath | "/insights";
 122 | const ALL_PATHS: readonly AnyRoute[] = [...ROUTES.map((r) => r.path), "/insights"] as AnyRoute[];
 123 | 
 124 | // b-10 D5/D6: exact neutral anti-steering copy (zero prices/URLs/CTAs).
 125 | const LICENSE_MSG_ENTITLEMENT_REQUIRED = "No license key installed; visit the account manager for more info.";
 126 | const LICENSE_MSG_EXPIRED = "Your key has expired; visit the account manager for more info.";
 127 | const LICENSE_MSG_CLOCK_ROLLBACK = "Clock moved backward; license check blocked.";
 128 | 
 129 | // Theme tokens (--size-element-*) set control height; stepper width needs
 130 | // this single minWidth override to reach a 44px tap target (Decision D2).
 131 | const TAP_WIDTH = { minWidth: "2.8rem" } as const;
 132 | 
 133 | function fmt(paise: number): string {
 134 |   return `₹${(paise / 100).toFixed(2)}`;
 135 | }
 136 | // Signed currency for round-off display (e.g. -₹0.50, ₹0.20).
 137 | function fmtSigned(paise: number): string {
 138 |   return `${paise < 0 ? "-" : ""}₹${(Math.abs(paise) / 100).toFixed(2)}`;
 139 | }
 140 | function routeFromPath(): AnyRoute {
 141 |   const p = window.location.pathname;
 142 |   return ALL_PATHS.some((r) => r === p) ? (p as AnyRoute) : "/bill";
 143 | }
 144 | function stockBadge(p: Product): { label: string; variant: "success" | "warning" | "error" } {
 145 |   if (p.stockQty <= 0) return { label: "Out", variant: "error" };
 146 |   if (p.stockQty <= p.lowThreshold) return { label: "Low", variant: "warning" };
 147 |   return { label: "OK", variant: "success" };
 148 | }
 149 | function stepFor(unit: Unit): number { return unit === "g" ? 100 : 1; }
 150 | function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }
 151 | // b-09 D1: round-off manual input is integer paise directly (no rupees ×100).
 152 | function parseRoundOffPaise(v: string): number {
 153 |   const t = v.trim();
 154 |   if (t === "") return 0;
 155 |   if (!/^-?\d{1,2}$/.test(t)) return 0;
 156 |   const n = Number(t);
 157 |   if (n < -99 || n > 99) return 0;
 158 |   return n;
 159 | }
 160 | // b-07 D10: finite positive rupees -> paise, otherwise a typed inline Error.
 161 | function parseRupeesInput(v: string): { ok: true; paise: number } | { ok: false; error: string } {
 162 |   const rupees = Number(v.trim());
 163 |   if (v.trim() === "" || !Number.isFinite(rupees) || rupees <= 0) return { ok: false, error: "Enter valid amount" };
 164 |   const paise = Math.round(rupees * 100);
 165 |   if (!Number.isSafeInteger(paise)) return { ok: false, error: "Enter valid amount" };
 166 |   return { ok: true, paise };
 167 | }
 168 | // b-07 D9/D15: ISO -> local "23 Dec 2026, 10:40 AM".
 169 | function fmtDateTime(iso: string): string {
 170 |   const d = new Date(iso);
 171 |   if (Number.isNaN(d.getTime())) return iso;
 172 |   return d
 173 |     .toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true })
 174 |     .replace(/\b(am|pm)\b/i, (m) => m.toUpperCase());
 175 | }
 176 | // b-07 D8/D13: Advance (negative balance) shown as positive rupees, never "-₹".
 177 | function fmtBalance(paise: number): string {
 178 |   if (paise < 0) return `Advance ${fmt(-paise)}`;
 179 |   if (paise > 0) return `Due ${fmt(paise)}`;
 180 |   return "Settled";
 181 | }
 182 | function customerBadge(c: Customer): { label: string; variant: "error" | "warning" | "success" } {
 183 |   if (c.creditBalancePaise > 0) return { label: `Due ${fmt(c.creditBalancePaise)}`, variant: "error" };
 184 |   if (c.creditBalancePaise < 0) return { label: `Advance ${fmt(-c.creditBalancePaise)}`, variant: "warning" };
 185 |   return { label: "Settled", variant: "success" };
 186 | }
 187 | // b-07 D7: Due (highest first) -> Advance -> Settled.
 188 | function sortCustomers(list: Customer[]): Customer[] {
 189 |   const rank = (c: Customer) => (c.creditBalancePaise > 0 ? 0 : c.creditBalancePaise < 0 ? 1 : 2);
 190 |   return [...list].sort((a, b) => {
 191 |     const r = rank(a) - rank(b);
 192 |     if (r !== 0) return r;
 193 |     if (rank(a) === 0) return b.creditBalancePaise - a.creditBalancePaise;
 194 |     if (rank(a) === 1) return a.creditBalancePaise - b.creditBalancePaise;
 195 |     return a.name.localeCompare(b.name);
 196 |   });
 197 | }
 198 | // Product image sources: data URLs (mock/web) pass through; absolute Tauri
 199 | // paths load via the assetProtocol scope ($APPDATA/product_images/**).
 200 | function productImageSrc(product: Product): string | undefined {
 201 |   const path = product.imagePath;
 202 |   if (!path) return undefined;
 203 |   if (path.startsWith("data:")) return path;
 204 |   if (path.startsWith("/")) return convertFileSrc(path);
 205 |   return undefined;
 206 | }
 207 | 
 208 | function buildUpiUri(upiId: string, shopName: string, totalPaise: number, note: string): string {
 209 |   const am = (totalPaise / 100).toFixed(2);
 210 |   return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(shopName)}&am=${am}&cu=INR&tn=${encodeURIComponent(note)}`;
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
 231 | function buildReceiptText(invoice: Invoice, products: Product[], shopName: string): string {
 232 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 233 |   const lines = [
 234 |     shopName,
 235 |     `Invoice ${invoice.invoiceNo}`,
 236 |     ...invoice.items.map((item) => `${nameOf(item.productId)} x${item.qty} ${fmt(lineGrossPaise(item))}`),
 237 |     `Subtotal ${fmt(invoice.subtotalPaise)}`,
 238 |     `Incl. CGST ${fmt(invoice.cgstPaise)}`,
 239 |     `Incl. SGST ${fmt(invoice.sgstPaise)}`,
 240 |     `Discount ${fmt(invoice.discountPaise)}`,
 241 |     `Round-off ${fmtSigned(invoice.roundOffPaise)}`,
 242 |     `Total ${fmt(invoice.totalPaise)}`,
 243 |     `Payment ${invoice.paymentMode}`,
 244 |   ];
 245 |   return lines.join("\n");
 246 | }
 247 | 
 248 | async function renderReceiptPng(invoice: Invoice, products: Product[], shopName: string): Promise<string> {
 249 |   const text = buildReceiptText(invoice, products, shopName);
 250 |   const lines = text.split("\n");
 251 |   const canvas = document.createElement("canvas");
 252 |   canvas.width = 640;
 253 |   canvas.height = Math.max(480, 80 + lines.length * 36);
 254 |   const ctx = canvas.getContext("2d");
 255 |   if (!ctx) throw new Error("Canvas unavailable");
 256 |   ctx.fillStyle = "white";
 257 |   ctx.fillRect(0, 0, canvas.width, canvas.height);
 258 |   ctx.fillStyle = "black";
 259 |   ctx.font = "28px monospace";
 260 |   lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
 261 |   return canvas.toDataURL("image/png");
 262 | }
 263 | 
 264 | // 256x256 WebP via canvas center-crop resize (b-03 D5).
 265 | async function resizeImageToWebp(file: File): Promise<string> {
 266 |   const url = URL.createObjectURL(file);
 267 |   try {
 268 |     const img = await new Promise<HTMLImageElement>((resolve, reject) => {
 269 |       const i = new Image();
 270 |       i.onload = () => resolve(i);
 271 |       i.onerror = () => reject(new Error("Could not read image"));
 272 |       i.src = url;
 273 |     });
 274 |     const canvas = document.createElement("canvas");
 275 |     canvas.width = 256; canvas.height = 256;
 276 |     const ctx = canvas.getContext("2d");
 277 |     if (!ctx) throw new Error("Canvas unavailable");
 278 |     const scale = Math.max(256 / img.width, 256 / img.height);
 279 |     const w = img.width * scale; const h = img.height * scale;
 280 |     ctx.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
 281 |     return canvas.toDataURL("image/webp", 0.85);
 282 |   } finally {
 283 |     URL.revokeObjectURL(url);
 284 |   }
 285 | }
 286 | 
 287 | const IMPORT_AI_PROMPT = `You are given a kirana shop stock list. Reply with ONLY a JSON array (no prose) of objects with these fields:
 288 | name (string), sellingPriceRupees (number, decimal rupees), costPriceRupees (number),
 289 | stockQty (number), unit ("pcs"|"kg"|"g"|"ltr"), gstRatePercent (0|5|12|18|28), barcode (string|null).
 290 | Example: [{"name":"Tata Salt 1kg","sellingPriceRupees":28,"costPriceRupees":24,"stockQty":50,"unit":"pcs","gstRatePercent":0,"barcode":"890100100001"}]`;
 291 | 
 292 | function Feedback({ message, isError }: { message: string; isError?: boolean }) {
 293 |   if (!message) return null;
 294 |   return <Badge label={message} variant={isError ? "error" : "success"} />;
 295 | }
 296 | 
 297 | export function App() {
 298 |   const { colorMode, toggleColorMode } = usePosTheme();
 299 |   const api = useMemo<PosApi>(() => getPosApi(), []);
 300 |   const [route, setRoute] = useState<AnyRoute>(() => routeFromPath());
 301 |   const [products, setProducts] = useState<Product[]>([]);
 302 |   const [customers, setCustomers] = useState<Customer[]>([]);
 303 |   const [cart, setCart] = useState<CartItem[]>([]);
 304 |   const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
 305 |   const [insights, setInsights] = useState<StockInsight[]>([]);
 306 |   const [insightsSummary, setInsightsSummary] = useState<InsightsReport | null>(null);
 307 |   const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
 308 |   const [globalError, setGlobalError] = useState("");
 309 |   const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
 310 |   const [checkoutOpen, setCheckoutOpen] = useState(false);
 311 |   const [settingsOpen, setSettingsOpen] = useState(false);
 312 |   const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
 313 |   const [license, setLicense] = useState<LicenseCheckResult | null>(null);
 314 |   const isMobile = useMediaQuery("(max-width: 47.99em)");
 315 | 
 316 |   const refreshLicense = useCallback(async () => {
 317 |     const r = await api.licenseCheck();
 318 |     if (r.ok) setLicense(r.value);
 319 |     else setLicense({ status: "missing", errorCode: "ENTITLEMENT_REQUIRED", message: LICENSE_MSG_ENTITLEMENT_REQUIRED });
 320 |   }, [api]);
 321 | 
 322 |   useEffect(() => {
 323 |     if (route === "/bill") void refreshLicense();
 324 |   }, [route, refreshLicense]);
 325 | 
 326 |   const refresh = useCallback(async () => {
 327 |     const [p, c, cartRes, held, ins, settings, summary] = await Promise.all([
 328 |       api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
 329 |       api.getStoreSettings(), api.getInsightsSummary(),
 330 |     ]);
 331 |     if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
 332 |     if (c.ok) setCustomers(c.value);
 333 |     if (cartRes.ok) setCart(cartRes.value);
 334 |     if (held.ok) setHeldBills(held.value);
 335 |     if (ins.ok) setInsights(ins.value);
 336 |     if (summary.ok) setInsightsSummary(summary.value);
 337 |     if (settings.ok) setStoreSettings(settings.value);
 338 |   }, [api]);
 339 | 
 340 |   useEffect(() => { void refresh(); }, [refresh, route]);
 341 | 
 342 |   // Auto-print result listener hoisted to the top-level App shell (D17):
 343 |   // CheckoutSheet unmounts on close, so the listener must live here.
 344 |   useEffect(() => {
 345 |     let cancelled = false;
 346 |     let unlisten: (() => void) | undefined;
 347 |     listen<PrintResult>('printer:auto-print-result', (event) => {
 348 |       if (!event.payload.success) {
 349 |         setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
 350 |       }
 351 |     }).then((fn) => {
 352 |       if (cancelled) fn();
 353 |       else unlisten = fn;
 354 |     }).catch(() => { /* non-Tauri (mock/web) */ });
 355 |     return () => {
 356 |       cancelled = true;
 357 |       unlisten?.();
 358 |     };
 359 |   }, []);
 360 | 
 361 |   useEffect(() => {
 362 |     const onPop = () => setRoute(routeFromPath());
 363 |     window.addEventListener("popstate", onPop);
 364 |     return () => window.removeEventListener("popstate", onPop);
 365 |   }, []);
 366 | 
 367 |   const navigate = useCallback((path: AnyRoute) => (e?: { preventDefault?: () => void }) => {
 368 |     e?.preventDefault?.();
 369 |     window.history.pushState(null, "", path);
 370 |     setRoute(path);
 371 |   }, []);
 372 | 
 373 |   const totals = previewInvoiceTotals(cart, products);
 374 |   const cartCount = cart.reduce((s, i) => s + i.qty, 0);
 375 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 376 | 
 377 |   return (
 378 |     <>
 379 |       <style>{`.app-shell-main::-webkit-scrollbar,main::-webkit-scrollbar{width:8px} .app-shell-main::-webkit-scrollbar-thumb,main::-webkit-scrollbar-thumb{background:var(--color-border)}`}</style>
 380 |     <AppShell
 381 |       contentPadding={4}
 382 |       topNav={
 383 |         <TopNav
 384 |           label="Main"
 385 |           heading={<TopNavHeading heading={shopName} />}
 386 |           endContent={
 387 |             <HStack gap={1} vAlign="center">
 388 |               <Button
 389 |                 label={colorMode === "light" ? "Switch to dark mode" : "Switch to light mode"}
 390 |                 isIconOnly
 391 |                 size="lg"
 392 |                 variant="ghost"
 393 |                 icon={<SvgIcon name={colorMode === "light" ? "moon" : "sun"} />}
 394 |                 onClick={toggleColorMode}
 395 |               />
 396 |               <Button
 397 |                 label="Account"
 398 |                 isIconOnly
 399 |                 size="lg"
 400 |                 variant="ghost"
 401 |                 icon={<SvgIcon name="account" />}
 402 |                 onClick={() => setAccountDrawerOpen(true)}
 403 |               />
 404 |             </HStack>
 405 |           }
 406 |         />
 407 |       }
 408 |     >
 409 |       <Layout
 410 |         height="fill"
 411 |         contentWidth={route === "/inventory" && !isMobile ? "100%" : "26.25rem"}
 412 |         footer={
 413 |           <LayoutFooter hasDivider padding={2} label="Bottom bar">
 414 |             <VStack gap={2}>
 415 |               {route === "/bill" && license?.status === "valid" && (
 416 |                 <HStack gap={3} vAlign="center" justify="between">
 417 |                   <Text type="large" weight="bold" hasTabularNumbers>
 418 |                     {`${fmt(totals.totalPaise)} • ${cartCount} item${cartCount === 1 ? "" : "s"}`}
 419 |                   </Text>
 420 |                   <Button label="Checkout" variant="primary" size="lg" isDisabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} />
 421 |                 </HStack>
 422 |               )}
 423 |               <nav aria-label="Primary navigation">
 424 |                 <Grid columns={4} gap={0} width="100%">
 425 |                   {BOTTOM_TABS.map((r) => {
 426 |                     const isActive = route === r.path;
 427 |                     return (
 428 |                       <Button
 429 |                         key={r.path}
 430 |                         label={r.label}
 431 |                         size="lg"
 432 |                         variant="ghost"
 433 |                         width="100%"
 434 |                         onClick={() => navigate(r.path)()}
 435 |                       >
 436 |                         <VStack gap={0} align="center">
 437 |                           <span
 438 |                             style={{
 439 |                               display: "inline-flex",
 440 |                               alignItems: "center",
 441 |                               justifyContent: "center",
 442 |                               width: "3.5rem",
 443 |                               height: "2rem",
 444 |                               borderRadius: "var(--radius-full)",
 445 |                               background: isActive ? "var(--color-accent)" : "transparent",
 446 |                               color: isActive ? "var(--color-on-accent)" : "inherit",
 447 |                             }}
 448 |                           >
 449 |                             <SvgIcon name={r.icon} />
 450 |                           </span>
 451 |                           <Text type="supporting" {...(isActive ? { weight: "bold" as const } : {})}>{r.label}</Text>
 452 |                         </VStack>
 453 |                       </Button>
 454 |                     );
 455 |                   })}
 456 |                   <Button
 457 |                     label="Acc"
 458 |                     size="lg"
 459 |                     variant="ghost"
 460 |                     width="100%"
 461 |                     onClick={() => setAccountDrawerOpen(true)}
 462 |                   >
 463 |                     <VStack gap={0} align="center">
 464 |                       <span
 465 |                         style={{
 466 |                           display: "inline-flex",
 467 |                           alignItems: "center",
 468 |                           justifyContent: "center",
 469 |                           width: "3.5rem",
 470 |                           height: "2rem",
 471 |                           borderRadius: "var(--radius-full)",
 472 |                           background: accountDrawerOpen ? "var(--color-accent)" : "transparent",
 473 |                           color: accountDrawerOpen ? "var(--color-on-accent)" : "inherit",
 474 |                         }}
 475 |                       >
 476 |                         <SvgIcon name="account" />
 477 |                       </span>
 478 |                       <Text type="supporting" {...(accountDrawerOpen ? { weight: "bold" as const } : {})}>Acc</Text>
 479 |                     </VStack>
 480 |                   </Button>
 481 |                 </Grid>
 482 |               </nav>
 483 |             </VStack>
 484 |           </LayoutFooter>
 485 |         }
 486 |       >
 487 |         <LayoutContent>
 488 |           <VStack gap={4}>
 489 |             <Feedback message={globalError} isError />
 490 |             {route === "/bill" && (
 491 |               <BillScreen api={api} products={products} cart={cart} heldBills={heldBills} customers={customers}
 492 |                 refresh={refresh} lastInvoice={lastInvoice} storeSettings={storeSettings}
 493 |                 onCheckout={() => setCheckoutOpen(true)}
 494 |                 onNewBill={() => setLastInvoice(null)}
 495 |                 onOpenHistory={() => navigate("/history")()}
 496 |                 license={license} onLicenseChange={setLicense} onRefreshLicense={refreshLicense}
 497 |                 settingsOpen={settingsOpen || accountDrawerOpen} checkoutOpen={checkoutOpen} isMobile={isMobile} />
 498 |             )}
 499 |             {route === "/history" && (
 500 |               <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} />
 501 |             )}
 502 |             {route === "/inventory" && (
 503 |               <InventoryScreen api={api} products={products} refresh={refresh} isMobile={isMobile} />
 504 |             )}
 505 |             {route === "/insights" && (
 506 |               <InsightsScreen products={products} insights={insights} summary={insightsSummary} />
 507 |             )}
 508 |             {route === "/customers" && (
 509 |               <CustomersScreen api={api} customers={customers} refresh={refresh} isMobile={isMobile} />
 510 |             )}
 511 |           </VStack>
 512 |         </LayoutContent>
 513 |       </Layout>
 514 |       <CheckoutSheet
 515 |         api={api} products={products} cart={cart} customers={customers} storeSettings={storeSettings}
 516 |         onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
 517 |         isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
 518 |         onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
 519 |         refresh={refresh}
 520 |       />
 521 |       <StoreSettingsSheet
 522 |         api={api} settings={storeSettings}
 523 |         isOpen={settingsOpen} onOpenChange={setSettingsOpen}
 524 |         onSaved={() => void refresh()} isMobile={isMobile}
 525 |       />
 526 |       {accountDrawerOpen && (
 527 |         <AccountDrawer
 528 |           api={api} settings={storeSettings} summary={insightsSummary}
 529 |           isOpen={accountDrawerOpen}
 530 |           onOpenChange={setAccountDrawerOpen}
 531 |           onOpenSettings={() => { setAccountDrawerOpen(false); setSettingsOpen(true); }}
 532 |           onOpenInsights={() => { setAccountDrawerOpen(false); navigate("/insights")(); }}
 533 |           onSaved={() => void refresh()}
 534 |         />
 535 |       )}
 536 |     </AppShell>
 537 |     </>
 538 |   );
 539 | }
 540 | 
 541 | function useAction() {
 542 |   const [error, setError] = useState("");
 543 |   const [notice, setNotice] = useState("");
 544 |   const run = useCallback(async <T,>(action: () => Promise<Result<T>>, success?: string): Promise<Result<T> | null> => {
 545 |     const res = await action();
 546 |     if (res.ok) { setError(""); if (success) setNotice(success); return res; }
 547 |     setNotice(""); setError(res.error.message); return res;
 548 |   }, []);
 549 |   return { error, notice, setError, setNotice, run };
 550 | }
 551 | 
 552 | // Receipt payment line only (§3.2): 'credit_khata' renders "Credit-Khata"; all other modes render unchanged.
 553 | const paymentLabel = (m: string) => (m === "credit_khata" ? "Credit-Khata" : m);
 554 | 
 555 | function Receipt({ invoice, products, storeSettings, onNewBill, hideShareOnWhatsApp, customerName }: {
 556 |   invoice: Invoice; products: Product[]; storeSettings?: StoreSettings | null;
 557 |   onNewBill?: () => void;
 558 |   hideShareOnWhatsApp?: boolean;
 559 |   customerName?: string;
 560 | }) {
 561 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 562 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 563 |   const [receiptPng, setReceiptPng] = useState("");
 564 | 
 565 |   const shareOnWhatsApp = async () => {
 566 |     const pngDataUrl = await renderReceiptPng(invoice, products, shopName).catch(() => "");
 567 |     if (!pngDataUrl) return;
 568 |     setReceiptPng(pngDataUrl);
 569 |     const text = buildReceiptText(invoice, products, shopName);
 570 |     const fileName = `receipt-${invoice.invoiceNo}.png`;
 571 | 
 572 |     // 1. Write PNG bytes to a real cache file (required for sharekit on Android).
 573 |     let tempFilePath: string | null = null;
 574 |     try {
 575 |       const base64 = pngDataUrl.split(",")[1] || pngDataUrl;
 576 |       const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
 577 |       await writeFile(fileName, bytes, { baseDir: BaseDirectory.Cache });
 578 |       const cacheDir = await appCacheDir();
 579 |       tempFilePath = await join(cacheDir, fileName);
 580 |     } catch { /* fall through to wa.me */ }
 581 | 
 582 |     // 2. Native share via tauri-plugin-sharekit (real file path).
 583 |     if (tempFilePath) {
 584 |       try {
 585 |         await shareFile(`file://${tempFilePath}`, { mimeType: "image/png", title: text });
 586 |         return; // Success on device
 587 |       } catch { /* fall through to wa.me */ }
 588 |     }
 589 | 
 590 |     // 3. Fallback: wa.me via tauri-plugin-opener openUrl.
 591 |     try {
 592 |       await openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
 593 |       return;
 594 |     } catch { /* fall through to browser */ }
 595 | 
 596 |     // 4. Last resort (mock/web): download PNG + window.open wa.me.
 597 |     const a = document.createElement("a");
 598 |     a.href = pngDataUrl;
 599 |     a.download = fileName;
 600 |     document.body.appendChild(a);
 601 |     a.click();
 602 |     a.remove();
 603 |     window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
 604 |   };
 605 | 
 606 |   return (
 607 |     <Card padding={3}>
 608 |       <VStack gap={1}>
 609 |         <Heading level={3} id="receipt-heading" tabIndex={-1}>58mm Thermal Receipt</Heading>
 610 |         <Badge label={invoice.paymentMode === "credit_khata" ? "On Khata" : "Paid"}
 611 |           variant={invoice.paymentMode === "credit_khata" ? "warning" : "success"} />
 612 |         <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
 613 |         <Text type="body" display="block">{shopName}</Text>
 614 |         <Text type="body" display="block">{customerName && customerName.trim() !== "" ? customerName : "Walk-in"}</Text>
 615 |         {invoice.items.map((item) => (
 616 |           <Text key={item.productId} type="code" display="block">
 617 |             {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
 618 |           </Text>
 619 |         ))}
 620 |         <Text type="code" display="block" justify="end">{`Subtotal  ${fmt(invoice.subtotalPaise)}`}</Text>
 621 |         <Text type="code" display="block" justify="end">{`Incl. CGST  ${fmt(invoice.cgstPaise)}`}</Text>
 622 |         <Text type="code" display="block" justify="end">{`Incl. SGST  ${fmt(invoice.sgstPaise)}`}</Text>
 623 |         <Text type="code" display="block" justify="end">{`Discount  ${fmt(invoice.discountPaise)}`}</Text>
 624 |         <Text type="code" display="block" justify="end">{`Round-off  ${fmtSigned(invoice.roundOffPaise)}`}</Text>
 625 |         <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
 626 |         <Text type="code" display="block" justify="end">{`Payment  ${paymentLabel(invoice.paymentMode)}`}</Text>
 627 |         {invoice.paymentMode === "upi" && storeSettings?.upiId && (
 628 |           <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
 629 |         )}
 630 |         {receiptPng && (
 631 |           <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
 632 |         )}
 633 |         <HStack gap={2} wrap="wrap">
 634 |           {!hideShareOnWhatsApp && (
 635 |             <Button label="Share on WhatsApp" variant="secondary" size="lg"
 636 |               icon={<SvgIcon name="message" />} onClick={() => void shareOnWhatsApp()} />
 637 |           )}
 638 |           {onNewBill && (
 639 |             <Button label="New Bill" variant="primary" size="lg" icon={<SvgIcon name="check" />} onClick={onNewBill} />
 640 |           )}
 641 |         </HStack>
 642 |       </VStack>
 643 |     </Card>
 644 |   );
 645 | }
 646 | 
 647 | function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }: {
 648 |   api: PosApi; settings: StoreSettings | null;
 649 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSaved: () => void;
 650 |   isMobile: boolean;
 651 | }) {
 652 |   const [shopName, setShopName] = useState("");
 653 |   const [upiId, setUpiId] = useState("");
 654 |   const [phone, setPhone] = useState("");
 655 |   const [address, setAddress] = useState("");
 656 |   const [gstin, setGstin] = useState("");
 657 |   const [hardware, setHardware] = useState<StoreSettingsHardware>({
 658 |     printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
 659 |   });
 660 |   const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
 661 |   const [scannerTestValue, setScannerTestValue] = useState("");
 662 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
 663 |   const [invoicePrefix, setInvoicePrefix] = useState("");
 664 |   const [maxHeldBills, setMaxHeldBills] = useState(3);
 665 |   const { currentTheme, toggleTheme } = usePosTheme();
 666 |   const { error, notice, setError, run } = useAction();
 667 | 
 668 |   // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
 669 |   useHidScanner({
 670 |     enabled: isOpen && !isMobile,
 671 |     onScan: (code) => setScannerTestValue(code),
 672 |   });
 673 | 
 674 |   useEffect(() => {
 675 |     if (isOpen && settings) {
 676 |       setShopName(settings.shopName);
 677 |       setUpiId(settings.upiId ?? "");
 678 |       setPhone(settings.phone ?? "");
 679 |       setAddress(settings.address ?? "");
 680 |       setGstin(settings.gstin ?? "");
 681 |       setHardware(settings.hardware);
 682 |       setRoundOffMode(settings.roundOffMode ?? "customer");
 683 |       setInvoicePrefix(settings.invoicePrefix);
 684 |       setMaxHeldBills(settings.maxHeldBills ?? settings.max_held_bills ?? 3);
 685 |       setError("");
 686 |     }
 687 |   }, [isOpen, settings, setError]);
 688 | 
 689 |   const refreshPrinters = async () => {
 690 |     const res = await api.listPrinters();
 691 |     if (res.ok) setPrinters(res.value); else setError(res.error.message);
 692 |   };
 693 | 
 694 |   const upiReady = upiId.trim() !== "";
 695 | 
 696 |   return (
 697 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
 698 |       <VStack gap={3}>
 699 |         <Heading level={2}>Store Settings</Heading>
 700 |         <Feedback message={error} isError />
 701 |         <Feedback message={notice} />
 702 |         <TextInput label="Shop name" value={shopName} onChange={(v) => setShopName(v)} />
 703 |         <TextInput label="UPI ID (VPA)" placeholder="shop@okbank" value={upiId} onChange={(v) => setUpiId(v)} />
 704 |         <Badge
 705 |           label={upiReady ? "Dynamic UPI QR active" : "UPI QR needs setup"}
 706 |           variant={upiReady ? "success" : "warning"}
 707 |         />
 708 |         <TextInput label="Phone" value={phone} onChange={(v) => setPhone(v)} />
 709 |         <TextInput label="Address" value={address} onChange={(v) => setAddress(v)} />
 710 |         <TextInput label="GSTIN" value={gstin} onChange={(v) => setGstin(v)} />
 711 |         <TextInput label="Invoice Prefix" value={invoicePrefix} onChange={setInvoicePrefix} />
 712 |         <Text type="supporting">{`Preview: ${formatInvoiceNo(normalizeStoredInvoicePrefix(invoicePrefix), fyScopeKeyFromUtcMs(Date.now()), 1)}`}</Text>
 713 |         <Selector label="Theme" options={[
 714 |           { value: "stone", label: "Stone" },
 715 |           { value: "y2k", label: "Y2K" },
 716 |         ]} value={currentTheme} onChange={(v) => {
 717 |           const next = v === "y2k" ? "y2k" : "stone";
 718 |           if (next !== currentTheme) toggleTheme();
 719 |         }} />
 720 |         <Selector label="Rounding mode" options={[
 721 |           { value: "customer", label: "Customer-Favored" },
 722 |           { value: "shop", label: "Shop-Favored" },
 723 |           { value: "off", label: "Off / Manual" },
 724 |         ]} value={roundOffMode} onChange={(v) => setRoundOffMode((v as RoundOffMode | null) ?? "customer")} />
 725 |         <Selector label="Max held bills" options={Array.from({ length: 10 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))}
 726 |           value={String(maxHeldBills)} onChange={(v) => setMaxHeldBills(Math.min(10, Math.max(1, Number(v) || 3)))} />
 727 |         <Text type="supporting">Display preference only (1–10, default 3); the Held Bills strip always caps at 3.</Text>
 728 |         {settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress && (
 729 |           <HStack gap={2} vAlign="center" wrap="wrap">
 730 |             <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
 731 |             <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
 732 |               const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
 733 |               if (res?.ok) onSaved();
 734 |             }} />
 735 |           </HStack>
 736 |         )}
 737 |         <Section>
 738 |           <VStack gap={3}>
 739 |             <Heading level={2}>Counter Hardware</Heading>
 740 |             <Selector
 741 |               label="Paper Width"
 742 |               options={[
 743 |                 { value: "58", label: "58mm (32 chars)" },
 744 |                 { value: "80", label: "80mm (48 chars)" },
 745 |               ]}
 746 |               value={String(hardware.paperWidth)}
 747 |               onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
 748 |             />
 749 |             <HStack gap={2} wrap="wrap" vAlign="center">
 750 |               <Text type="label">Printer</Text>
 751 |               <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
 752 |             </HStack>
 753 |             {printers.length === 0 && (
 754 |               <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
 755 |             )}
 756 |             <List hasDividers>
 757 |               {printers.map((p) => (
 758 |                 <ListItem key={p.id} label={p.name}
 759 |                   description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
 760 |                   endContent={
 761 |                     <Button
 762 |                       label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
 763 |                       size="lg"
 764 |                       variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
 765 |                       onClick={() => setHardware({
 766 |                         ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
 767 |                       })}
 768 |                     />
 769 |                   } />
 770 |               ))}
 771 |             </List>
 772 |             <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
 773 |               const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
 774 |               if (saved?.ok) {
 775 |                 onSaved();
 776 |                 const test = await api.printTestReceipt();
 777 |                 if (!test.ok) setError(test.error.message);
 778 |                 else if (!test.value.success) setError(test.value.message ?? "Test print failed");
 779 |                 else setError("");
 780 |               }
 781 |             }} />
 782 |             <HStack gap={2} vAlign="center" wrap="wrap">
 783 |               <Text type="label">Auto-Print on Checkout</Text>
 784 |               <Button
 785 |                 label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
 786 |                 variant={hardware.autoPrint ? 'primary' : 'ghost'}
 787 |                 size="lg"
 788 |                 onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
 789 |               />
 790 |             </HStack>
 791 |             <VStack gap={1}>
 792 |               <Text type="label">Desktop Scanner Test</Text>
 793 |               <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
 794 |               <Text type="body" color="secondary">
 795 |                 {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
 796 |               </Text>
 797 |             </VStack>
 798 |           </VStack>
 799 |         </Section>
 800 |         <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
 801 |           const res = await run(() => api.updateStoreSettings({
 802 |             shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware, roundOffMode, invoicePrefix, maxHeldBills,
 803 |           }), "Settings saved");
 804 |           if (res?.ok) { onSaved(); onOpenChange(false); }
 805 |         }} />
 806 |       </VStack>
 807 |     </BottomSheet>
 808 |   );
 809 | }
 810 | 
 811 | function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill, onOpenHistory, license, onLicenseChange, onRefreshLicense, settingsOpen, checkoutOpen, isMobile }: {
 812 |   api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
 813 |   customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
 814 |   storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
 815 |   onOpenHistory: () => void; license: LicenseCheckResult | null;
 816 |   onLicenseChange: (license: LicenseCheckResult) => void;
 817 |   onRefreshLicense: () => Promise<void>;
 818 |   settingsOpen: boolean; checkoutOpen: boolean; isMobile: boolean;
 819 | }) {
 820 |   const [query, setQuery] = useState("");
 821 |   const [searchDismissed, setSearchDismissed] = useState(false);
 822 |   const [isScanning, setIsScanning] = useState(false);
 823 |   const [variantModalOpenState, setVariantModalOpen] = useState(false);
 824 |   const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
 825 |   const [fractionalItem, setFractionalItem] = useState<CartItem | null>(null);
 826 |   const [fractionalQty, setFractionalQty] = useState("");
 827 |   const [licenseKeyInput, setLicenseKeyInput] = useState("");
 828 |   const [licenseError, setLicenseError] = useState("");
 829 |   const [verifyingLicense, setVerifyingLicense] = useState(false);
 830 |   const [historyOpen, setHistoryOpen] = useState(false);
 831 |   const { error, notice, setError, run } = useAction();
 832 |   const searchRef = useRef<HTMLInputElement | null>(null);
 833 |   const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
 834 |   const results = products.filter((p) =>
 835 |     p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
 836 |   const totals = previewInvoiceTotals(cart, products);
 837 | 
 838 |   const addAndRefocus = async (productId: string, batchId?: string | null) => {
 839 |     const res = await run(() => api.addToCart(productId, 1, batchId));
 840 |     if (res?.ok) {
 841 |       setQuery("");
 842 |       await refresh();
 843 |       searchRef.current?.focus();
 844 |     }
 845 |   };
 846 | 
 847 |   const handleScan = async (code: string) => {
 848 |     const res = await api.resolveScanCode(code);
 849 |     if (!res.ok) { setError(res.error.message); return; }
 850 |     setError("");
 851 |     switch (res.value.type) {
 852 |       case 'batch':
 853 |         await addAndRefocus(res.value.productId, res.value.batchId);
 854 |         break;
 855 |       case 'product':
 856 |         await addAndRefocus(res.value.productId);
 857 |         break;
 858 |       case 'variant':
 859 |         setVariantProducts(res.value.products);
 860 |         setVariantModalOpen(true);
 861 |         break;
 862 |       case 'not_found':
 863 |         setError(`No item found for code ${res.value.code}`);
 864 |         break;
 865 |     }
 866 |   };
 867 | 
 868 |   // HID wedge is gated OFF whenever any sheet/modal is open (D16) or the
 869 |   // render-time license gate blocks billing (b-10 D2).
 870 |   useHidScanner({
 871 |     enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen && license?.status === "valid",
 872 |     minBurstChars: 4,
 873 |     maxInterKeystrokeMs: 45,
 874 |     onScan: (code) => { void handleScan(code); },
 875 |   });
 876 | 
 877 |   const startMobileScan = async () => {
 878 |     // Desktop: HID wedge is primary; the button resolves the typed code
 879 |     // (preserves the typed-search scan path). Non-Tauri (mock/web) also
 880 |     // falls back to the typed code since no camera plugin is available.
 881 |     const inTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
 882 |     if (!isMobile || !inTauri) {
 883 |       await scanCode();
 884 |       return;
 885 |     }
 886 |     setIsScanning(true);
 887 |     document.documentElement.classList.add('scanning');
 888 |     document.body.classList.add('scanning');
 889 |     try {
 890 |       const result = await scan({
 891 |         windowed: true,
 892 |         formats: [Format.QRCode, Format.EAN13, Format.EAN8, Format.Code128, Format.UPC_A],
 893 |       });
 894 |       if (result?.content) await handleScan(result.content);
 895 |     } catch (err: unknown) {
 896 |       const msg = err instanceof Error ? err.message : String(err);
 897 |       if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
 898 |     } finally {
 899 |       document.documentElement.classList.remove('scanning');
 900 |       document.body.classList.remove('scanning');
 901 |       setIsScanning(false);
 902 |     }
 903 |   };
 904 | 
 905 |   const stopMobileScan = async () => {
 906 |     try { await cancel(); }
 907 |     catch { /* already closed */ }
 908 |     finally {
 909 |       document.documentElement.classList.remove('scanning');
 910 |       document.body.classList.remove('scanning');
 911 |       setIsScanning(false);
 912 |     }
 913 |   };
 914 | 
 915 |   // Scan: resolve typed/scanned code (batch QR, factory barcode, or SKU);
 916 |   // with an empty query, simulate a scan of the first search result.
 917 |   const scanCode = async () => {
 918 |     const code = query.trim();
 919 |     if (code !== "") {
 920 |       await handleScan(code);
 921 |       return;
 922 |     }
 923 |     const first = results[0] ?? products[0];
 924 |     if (first) void addAndRefocus(first.id);
 925 |   };
 926 | 
 927 |   const nextHoldLabel = () => {
 928 |     let n = heldBills.length + 1;
 929 |     let label = `Held ${n}`;
 930 |     while (heldBills.some((b) => b.label === label)) { n += 1; label = `Held ${n}`; }
 931 |     return label;
 932 |   };
 933 | 
 934 |   const changeQty = async (item: CartItem, delta: number) => {
 935 |     const product = productById.get(item.productId);
 936 |     const step = product ? stepFor(product.unit) : 1;
 937 |     const next = Math.round((item.qty + delta * step) * 1000) / 1000;
 938 |     if (next <= 0) { await run(() => api.removeCartItem(item.productId)); }
 939 |     else { await run(() => api.updateCartItem(item.productId, next)); }
 940 |     await refresh();
 941 |   };
 942 | 
 943 |   const activateLicense = async () => {
 944 |     setLicenseError("");
 945 |     setVerifyingLicense(true);
 946 |     const res = await api.licenseVerify(licenseKeyInput.trim());
 947 |     setVerifyingLicense(false);
 948 |     if (!res.ok) { setLicenseError(res.error.message); return; }
 949 |     onLicenseChange(res.value);
 950 |     if (res.value.status === "valid") setLicenseKeyInput("");
 951 |   };
 952 | 
 953 |   const billingHeader = (
 954 |     <HStack gap={2} justify="between" vAlign="center">
 955 |       <Heading level={1}>Billing</Heading>
 956 |       <Button label="History" size="lg" variant="secondary" icon={<SvgIcon name="history" />} onClick={() => setHistoryOpen(true)}>History</Button>
 957 |     </HStack>
 958 |   );
 959 | 
 960 |   const historyDrawer = (
 961 |     <Drawer isOpen={historyOpen} onOpenChange={setHistoryOpen} label="Bill history" padding={4} side="end">
 962 |       <VStack gap={3}>
 963 |         <HStack gap={2} justify="between" vAlign="center">
 964 |           <Heading level={2}>Bill history</Heading>
 965 |           <Button label="Close history" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
 966 |             onClick={() => setHistoryOpen(false)} />
 967 |         </HStack>
 968 |         <Button label="Open History page" size="lg" variant="secondary"
 969 |           onClick={() => { setHistoryOpen(false); onOpenHistory(); }} />
 970 |         <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} />
 971 |       </VStack>
 972 |     </Drawer>
 973 |   );
 974 | 
 975 |   // b-10 D2/D5/D6: render-time gate on /bill. Missing -> neutral key entry;
 976 |   // expired / rollback -> neutral notice only. Never a route redirect.
 977 |   if (license === null) {
 978 |     return (
 979 |       <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
 980 |         {billingHeader}
 981 |         <Text type="body" color="secondary">Checking license…</Text>
 982 |         {historyDrawer}
 983 |       </VStack>
 984 |     );
 985 |   }
 986 |   if (license.status !== "valid") {
 987 |     const isMissing = license.status === "missing";
 988 |     const message = license.status === "clock_rollback"
 989 |       ? LICENSE_MSG_CLOCK_ROLLBACK
 990 |       : license.status === "expired"
 991 |         ? LICENSE_MSG_EXPIRED
 992 |         : LICENSE_MSG_ENTITLEMENT_REQUIRED;
 993 |     return (
 994 |       <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
 995 |         {billingHeader}
 996 |         <Section>
 997 |           <VStack gap={3}>
 998 |             {isMissing ? (
 999 |               <>
1000 |                 <Heading level={2}>Enter your license key</Heading>
1001 |                 <Text type="body" display="block">{message}</Text>
1002 |                 <TextInput label="License key" value={licenseKeyInput}
1003 |                   onChange={(v) => { setLicenseKeyInput(v); setLicenseError(""); }} />
1004 |                 {licenseError && <Feedback message={licenseError} isError />}
1005 |                 <Button label="Activate license" variant="primary" size="lg"
1006 |                   isDisabled={verifyingLicense || licenseKeyInput.trim() === ""}
1007 |                   onClick={() => void activateLicense()} />
1008 |               </>
1009 |             ) : (
1010 |               <>
1011 |                 <Heading level={2}>{license.status === "clock_rollback" ? "License check blocked" : "License expired"}</Heading>
1012 |                 <Text type="body" display="block">{message}</Text>
1013 |                 <Button label="Retry license check" variant="secondary" size="lg"
1014 |                   onClick={() => void onRefreshLicense()} />
1015 |               </>
1016 |             )}
1017 |           </VStack>
1018 |         </Section>
1019 |         {historyDrawer}
1020 |       </VStack>
1021 |     );
1022 |   }
1023 | 
1024 |   return (
1025 |     <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
1026 |       {billingHeader}
1027 |       <Feedback message={error} isError />
1028 |       <Feedback message={notice} />
1029 |       {lastInvoice && (
1030 |         <Receipt invoice={lastInvoice} products={products} storeSettings={storeSettings}
1031 |           customerName={customers.find((c) => c.id === lastInvoice.customerId)?.name}
1032 |           onNewBill={() => { setQuery(""); onNewBill?.(); }} />
1033 |       )}
1034 |       <Section>
1035 |         <VStack gap={3}>
1036 |           <Heading level={2}>Cart</Heading>
1037 |           {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
1038 |           <List hasDividers>
1039 |             {cart.map((item) => {
1040 |               const p = productById.get(item.productId);
1041 |               const overStock = p !== undefined && item.qty > p.stockQty;
1042 |               const isFractional = p?.unit === "kg" || p?.unit === "g" || p?.unit === "ltr";
1043 |               return (
1044 |                 <ListItem key={item.productId}
1045 |                   label={p?.name ?? item.productId}
1046 |                   description={`${item.qty} ${p?.unit ?? ""} • ${fmt(lineGrossPaise(item))}`}
1047 |                   endContent={
1048 |                     <VStack gap={1} align="end">
1049 |                       {overStock && (
1050 |                         <Badge label={p.stockQty <= 0 ? "0 in stock" : `Only ${p.stockQty} left`} variant={p.stockQty <= 0 ? "error" : "warning"} />
1051 |                       )}
1052 |                       <HStack gap={1} vAlign="center">
1053 |                         <HStack gap={0} vAlign="center" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-element)" }}>
1054 |                           <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
1055 |                           {isFractional ? (
1056 |                             <Button label={`Edit quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => { setFractionalItem(item); setFractionalQty(String(item.qty)); }}>{String(item.qty)}</Button>
1057 |                           ) : (
1058 |                             <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
1059 |                           )}
1060 |                           <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
1061 |                         </HStack>
1062 |                         <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" isIconOnly
1063 |                           icon={<SvgIcon name="trash" />}
1064 |                           onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }} />
1065 |                       </HStack>
1066 |                     </VStack>
1067 |                   } />
1068 |               );
1069 |             })}
1070 |           </List>
1071 |           <Text type="large" weight="bold" hasTabularNumbers>{`Total ${fmt(totals.totalPaise)}`}</Text>
1072 |         </VStack>
1073 |       </Section>
1074 |       <VStack gap={4} style={{ position: "sticky", bottom: 0, zIndex: 2, background: "var(--color-background-body)" }}>
1075 |         <Section>
1076 |           <VStack gap={3}>
1077 |             <Heading level={2}>{`Held Bills (${heldBills.length}/${MAX_HELD_BILLS})`}</Heading>
1078 |             <HStack gap={2} wrap="wrap" aria-label="Held bills">
1079 |               <Button label="Active bill" size="lg" variant="primary">Active</Button>
1080 |               {heldBills.map((b) => (
1081 |                 <Button key={b.id} label={`Switch to held bill ${b.label}`} size="lg" variant="secondary"
1082 |                   icon={<SvgIcon name="pause" />}
1083 |                   onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
1084 |                   {`Held ${b.label}`}
1085 |                 </Button>
1086 |               ))}
1087 |               <Button label="Hold bill" size="lg" variant="ghost" icon={<SvgIcon name="pause" />}
1088 |                 onClick={async () => {
1089 |                   const res = await run(() => api.holdBill(nextHoldLabel()), "Bill held");
1090 |                   if (res?.ok) await refresh();
1091 |                 }}>
1092 |                 + Hold
1093 |               </Button>
1094 |             </HStack>
1095 |             <List hasDividers>
1096 |               {heldBills.map((b) => (
1097 |                 <ListItem key={b.id} label={b.label}
1098 |                   description={`${b.items.length} lines • ${customers.find((c) => c.id === b.customerId)?.name ?? "Walk-in"}`}
1099 |                   endContent={
1100 |                     <HStack gap={1} vAlign="center">
1101 |                       <Badge label="Held" variant="warning" />
1102 |                       <Button label={`Recall ${b.label}`} size="lg" onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>Recall</Button>
1103 |                       <Button label={`Delete held bill ${b.label}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.deleteHeldBill(b.id)); await refresh(); }}>Delete</Button>
1104 |                     </HStack>
1105 |                   } />
1106 |               ))}
1107 |             </List>
1108 |           </VStack>
1109 |         </Section>
1110 |         <Section>
1111 |           <VStack gap={3}>
1112 |             <HStack gap={2} vAlign="center" wrap="wrap">
1113 |               <Popover
1114 |                 label="Product search results"
1115 |                 placement="above"
1116 |                 alignment="start"
1117 |                 hasLightDismiss
1118 |                 hasEscapeDismiss
1119 |                 hasCloseButton={false}
1120 |                 hasAutoFocus={false}
1121 |                 width="auto"
1122 |                 padding={2}
1123 |                 isOpen={query.trim() !== "" && results.length > 0 && !searchDismissed}
1124 |                 onOpenChange={(o) => setSearchDismissed(!o)}
1125 |                 content={
1126 |                   <VStack gap={1} width="auto">
1127 |                     <List hasDividers>
1128 |                       {results.slice(0, 4).map((p) => (
1129 |                         <ListItem key={p.id} label={p.name} data-testid="autocomplete-row"
1130 |                           description={<Text type="supporting" hasTabularNumbers>{`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}</Text>}
1131 |                           startContent={
1132 |                             <Thumbnail
1133 |                               src={productImageSrc(p)}
1134 |                               alt={`${p.name} photo`} label={p.name} style={{ width: "2.8rem", height: "2.8rem" }}
1135 |                             />
1136 |                           }
1137 |                           endContent={<Button label={`Add ${p.name}`} size="lg" variant="secondary" onClick={() => void addAndRefocus(p.id)}>+ Add</Button>} />
1138 |                       ))}
1139 |                     </List>
1140 |                     <Text type="supporting" color="secondary">{`Showing top ${Math.min(4, results.length)} of ${results.length} — type to narrow`}</Text>
1141 |                   </VStack>
1142 |                 }
1143 |               >
1144 |                 <HStack gap={1} vAlign="center">
1145 |                   <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
1146 |                     onChange={(v) => { setQuery(v); setSearchDismissed(false); }} ref={searchRef} />
1147 |                   <Button label="Show search results" size="lg" variant="ghost" isIconOnly
1148 |                     icon={<SvgIcon name="chevron-down" />} />
1149 |                 </HStack>
1150 |               </Popover>
1151 |               <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
1152 |                 icon={<SvgIcon name="scan" />} onClick={() => { void startMobileScan(); }} />
1153 |             </HStack>
1154 |           </VStack>
1155 |         </Section>
1156 |       </VStack>
1157 |       {isMobile && isScanning && (
1158 |         <VStack gap={3} padding={4} width="100%" height="100%"
1159 |           style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
1160 |           <Heading level={3}>Scanning</Heading>
1161 |           <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
1162 |           <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
1163 |         </VStack>
1164 |       )}
1165 |       <BottomSheet isOpen={fractionalItem !== null} onOpenChange={(o) => { if (!o) setFractionalItem(null); }} label="Edit quantity" padding={4}>
1166 |         <VStack gap={3}>
1167 |           <Heading level={2}>Edit quantity</Heading>
1168 |           <TextInput label="Quantity" inputMode="decimal" value={fractionalQty} onChange={setFractionalQty} />
1169 |           <Text type="body" color="secondary">Fractional quantities like 0.25, 0.5, 1.25 are supported for kg/g/ltr items.</Text>
1170 |           <Button label="Save quantity" variant="primary" size="lg" onClick={async () => {
1171 |             if (!fractionalItem) return;
1172 |             const qty = Number(fractionalQty);
1173 |             const res = await run(() => api.updateCartItem(fractionalItem.productId, qty));
1174 |             if (res?.ok) { setFractionalItem(null); await refresh(); }
1175 |           }} />
1176 |         </VStack>
1177 |       </BottomSheet>
1178 |       <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
1179 |         label="Select Variant" padding={4}>
1180 |         <VStack gap={2}>
1181 |           <Heading level={2}>Select Variant</Heading>
1182 |           <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
1183 |           <List hasDividers>
1184 |             {variantProducts.map((p) => (
1185 |               <ListItem key={p.productId} label={p.productName}
1186 |                 description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
1187 |                 endContent={
1188 |                   <Button label={`Add ${p.productName}`} size="lg"
1189 |                     onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
1190 |                 } />
1191 |             ))}
1192 |           </List>
1193 |         </VStack>
1194 |       </BottomSheet>
1195 |       {historyDrawer}
1196 |     </VStack>
1197 |   );
1198 | }
1199 | 
1200 | function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess, refresh }: {
1201 |   api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1202 |   onOpenSettings?: () => void;
1203 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
1204 |   refresh: () => Promise<void>;
1205 | }) {
1206 |   const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
1207 |   // "__walkin__" is the explicit Walk-in sentinel; undefined = no selection yet.
1208 |   // Submitted null/Walk-in is only ever the result of that explicit choice (§3.4).
1209 |   const [customerSelection, setCustomerSelection] = useState<string | undefined>(undefined);
1210 |   const [localCustomers, setLocalCustomers] = useState<Customer[]>(customers);
1211 |   useEffect(() => { setLocalCustomers(customers); }, [customers]);
1212 |   const [showAddCustomer, setShowAddCustomer] = useState(false);
1213 |   const [newCustomerName, setNewCustomerName] = useState("");
1214 |   const [newCustomerPhone, setNewCustomerPhone] = useState("");
1215 |   const [addCustomerError, setAddCustomerError] = useState("");
1216 |   const [customerError, setCustomerError] = useState("");
1217 |   const [customerQuery, setCustomerQuery] = useState("");
1218 |   const [discountError, setDiscountError] = useState("");
1219 |   const [roundOffError, setRoundOffError] = useState("");
1220 |   const [discount, setDiscount] = useState("");
1221 |   const [roundOff, setRoundOff] = useState("");
1222 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
1223 |   const { error, setError, run } = useAction();
1224 |   useEffect(() => {
1225 |     if (isOpen) setRoundOffMode(storeSettings?.roundOffMode ?? "customer");
1226 |   }, [isOpen, storeSettings]);
1227 |   const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
1228 |   const roundOffPaise = roundOff.trim() === "" ? 0 : parseRoundOffPaise(roundOff);
1229 |   const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, Number.isSafeInteger(roundOffPaise) ? roundOffPaise : 0, roundOffMode);
1230 |   const createCustomer = async () => {
1231 |     setAddCustomerError("");
1232 |     const res = await api.addCustomer({ name: newCustomerName, phone: newCustomerPhone });
1233 |     if (!res.ok) { setAddCustomerError(res.error.message); return; }
1234 |     setLocalCustomers((prev) => [...prev, res.value]);
1235 |     setCustomerSelection(res.value.id);
1236 |     setShowAddCustomer(false);
1237 |     setNewCustomerName("");
1238 |     setNewCustomerPhone("");
1239 |     await refresh();
1240 |   };
1241 | 
1242 |   const confirm = async () => {
1243 |     setError("");
1244 |     setCustomerError("");
1245 |     setDiscountError("");
1246 |     setRoundOffError("");
1247 |     // §3.4 fail-closed: a submitted non-null customerId absent from a fresh
1248 |     // listCustomers() blocks checkout with inline not_found — never Walk-in.
1249 |     let submittedCustomerId: string | undefined;
1250 |     if (customerSelection && customerSelection !== "__walkin__") {
1251 |       const fresh = await api.listCustomers();
1252 |       const freshList = fresh.ok ? fresh.value : localCustomers;
1253 |       const found = freshList.find((c) => c.id === customerSelection);
1254 |       if (!found) {
1255 |         setCustomerError("Customer not found");
1256 |         return;
1257 |       }
1258 |       if (mode === "credit_khata" && found.creditBalancePaise < 0) {
1259 |         setCustomerError("Advance customers cannot use Khata");
1260 |         return;
1261 |       }
1262 |       submittedCustomerId = customerSelection;
1263 |     }
1264 |     if (discount.trim() !== "") {
1265 |       if (!Number.isSafeInteger(discountPaise) || discountPaise < 0) { setDiscountError("Enter valid discount"); return; }
1266 |       if (discountPaise > totals.subtotalPaise) { setDiscountError("Discount exceeds subtotal"); return; }
1267 |     }
1268 |     if (roundOffMode === "off" && roundOff.trim() !== "") {
1269 |       const t = roundOff.trim();
1270 |       if (!/^-?\d{1,2}$/.test(t) || Number(t) < -99 || Number(t) > 99) {
1271 |         setRoundOffError("Round-off must be an integer between -99 and 99 paise");
1272 |         return;
1273 |       }
1274 |     }
1275 |     const res = await run(() => api.checkout({
1276 |       paymentMode: mode, discountPaise, roundOffPaise: roundOffMode === "off" ? roundOffPaise : 0, roundOffMode,
1277 |       ...(submittedCustomerId ? { customerId: submittedCustomerId } : {}),
1278 |     }));
1279 |     if (res?.ok) {
1280 |       onSuccess(res.value);
1281 |       onOpenChange(false);
1282 |       // Auto-scroll to receipt after state update (immediate confirmation).
1283 |       // Decision Option B: poll briefly (bounded: MAX_ATTEMPTS x 50ms) only
1284 |       // until the heading holds focus stably after the sheet closes, and
1285 |       // cancel IMMEDIATELY on any user pointer/key interaction so focus is
1286 |       // never stolen from e.g. Share on WhatsApp / New Bill taps within 1s.
1287 |       // #receipt-heading has tabIndex={-1} so .focus() works once mounted.
1288 |       const MAX_ATTEMPTS = 20;
1289 |       const STABLE_FOCUS_TICKS = 6;
1290 |       let attempts = 0;
1291 |       let scrolled = false;
1292 |       let stableFocusTicks = 0;
1293 |       let cancelled = false;
1294 |       let timer: ReturnType<typeof setTimeout> | null = null;
1295 |       const stopScroll = () => {
1296 |         cancelled = true;
1297 |         if (timer !== null) clearTimeout(timer);
1298 |         window.removeEventListener("pointerdown", stopScroll);
1299 |         window.removeEventListener("keydown", stopScroll);
1300 |       };
1301 |       window.addEventListener("pointerdown", stopScroll);
1302 |       window.addEventListener("keydown", stopScroll);
1303 |       const tryScroll = () => {
1304 |         if (cancelled) return;
1305 |         const el = document.getElementById("receipt-heading");
1306 |         if (el) {
1307 |           if (document.activeElement === el) {
1308 |             stableFocusTicks += 1;
1309 |             if (stableFocusTicks >= STABLE_FOCUS_TICKS) { stopScroll(); return; }
1310 |           } else {
1311 |             stableFocusTicks = 0;
1312 |           }
1313 |           if (!scrolled) {
1314 |             el.scrollIntoView({ behavior: "smooth", block: "start" });
1315 |             scrolled = true;
1316 |           }
1317 |           el.focus();
1318 |         }
1319 |         attempts += 1;
1320 |         if (attempts < MAX_ATTEMPTS) timer = setTimeout(tryScroll, 50);
1321 |         else stopScroll();
1322 |       };
1323 |       timer = setTimeout(tryScroll, 0);
1324 |     }
1325 |   };
1326 | 
1327 |   return (
1328 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Checkout" padding={4} height="tall">
1329 |       <VStack gap={3}>
1330 |         <Heading level={2}>Checkout</Heading>
1331 |         <Feedback message={error} isError />
1332 |         <HStack gap={2} wrap="wrap">
1333 |           <Button label="Cash" size="lg" variant={mode === "cash" ? "primary" : "secondary"} onClick={() => setMode("cash")} />
1334 |           <Button label="UPI" size="lg" variant={mode === "upi" ? "primary" : "secondary"} onClick={() => setMode("upi")} />
1335 |           <Button label="Credit-Khata" size="lg" variant={mode === "credit_khata" ? "primary" : "secondary"} onClick={() => setMode("credit_khata")} />
1336 |         </HStack>
1337 |         {mode === "upi" && (
1338 |           storeSettings?.upiId ? (
1339 |             <UpiQrImage uri={buildUpiUri(storeSettings.upiId, storeSettings.shopName, totals.totalPaise, "Hal-Khata bill")} />
1340 |           ) : (
1341 |             <VStack gap={2}>
1342 |               <Text type="body" color="secondary">Add your UPI ID in Store Settings to show a dynamic QR code for this bill.</Text>
1343 |               {onOpenSettings && (
1344 |                 <Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings} />
1345 |               )}
1346 |             </VStack>
1347 |           )
1348 |         )}
1349 |         <TextInput label="Search customers" placeholder="Search customers" value={customerQuery}
1350 |           onChange={(v) => setCustomerQuery(v.trim().slice(0, 64))} />
1351 |         <HStack gap={2} vAlign="end" wrap="wrap">
1352 |           <Button label="Add new customer" size="lg" variant="secondary" onClick={() => { setShowAddCustomer((s) => !s); setAddCustomerError(""); }}>+ Add</Button>
1353 |           <Selector label="Customer" placeholder="Select customer" size="lg"
1354 |             options={[
1355 |               { value: "__walkin__", label: "Walk-in" },
1356 |               ...localCustomers
1357 |                 .filter((c) => customerQuery.trim() === "" || c.name.toLowerCase().includes(customerQuery.trim().toLowerCase()))
1358 |                 .map((c) => ({ value: c.id, label: `${c.name} — ${fmtBalance(c.creditBalancePaise)}` })),
1359 |             ]}
1360 |             value={customerSelection} onChange={(v) => { setCustomerSelection(v ?? undefined); setCustomerError(""); }} />
1361 |         </HStack>
1362 |         <Feedback message={customerError} isError />
1363 |         {showAddCustomer && (
1364 |           <VStack gap={2}>
1365 |             <TextInput label="New customer name" value={newCustomerName} onChange={setNewCustomerName} />
1366 |             <TextInput label="New customer phone" value={newCustomerPhone} onChange={setNewCustomerPhone} />
1367 |             <Feedback message={addCustomerError} isError />
1368 |             <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1369 |           </VStack>
1370 |         )}
1371 |         <TextInput label="Discount (₹)" value={discount} inputMode="decimal" onChange={(v) => { setDiscount(v); setDiscountError(""); }} />
1372 |         <Feedback message={discountError} isError />
1373 |         <SegmentedControl label="Rounding mode" size="lg" value={roundOffMode} onChange={(v) => setRoundOffMode(v as RoundOffMode)}>
1374 |           <SegmentedControlItem value="customer" label="Customer-Favored" />
1375 |           <SegmentedControlItem value="shop" label="Shop-Favored" />
1376 |           <SegmentedControlItem value="off" label="Off / Manual" />
1377 |         </SegmentedControl>
1378 |         {roundOffMode === "off" && (
1379 |           <>
1380 |             <TextInput label="Round-off (paise)" value={roundOff} inputMode="numeric" onChange={(v) => { setRoundOff(v); setRoundOffError(""); }} />
1381 |             <Feedback message={roundOffError} isError />
1382 |           </>
1383 |         )}
1384 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
1385 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Incl. CGST ${fmt(totals.cgstPaise)} • Incl. SGST ${fmt(totals.sgstPaise)}`}</Text>
1386 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Discount −${fmt(totals.discountPaise)}`}</Text>
1387 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Round-off ${fmtSigned(totals.roundOffPaise)}`}</Text>
1388 |         <Text type="large" weight="bold" hasTabularNumbers display="block" justify="end">{`Total ${fmt(totals.totalPaise)}`}</Text>
1389 |         <Button label="Confirm checkout" variant="primary" size="lg" onClick={() => void confirm()} />
1390 |       </VStack>
1391 |     </BottomSheet>
1392 |   );
1393 | }
1394 | 
1395 | interface ProductFormState {
1396 |   name: string; sku: string; unit: Unit; price: string; mrp: string; cost: string;
1397 |   gst: string; stock: string; low: string; barcode: string;
1398 | }
1399 | const emptyForm: ProductFormState = { name: "", sku: "", unit: "pcs", price: "", mrp: "", cost: "", gst: "0", stock: "0", low: "0", barcode: "" };
1400 | 
1401 | function InventoryScreen({ api, products, refresh, isMobile }: {
1402 |   api: PosApi; products: Product[]; refresh: () => Promise<void>; isMobile: boolean;
1403 | }) {
1404 |   const [query, setQuery] = useState("");
1405 |   const [formOpen, setFormOpen] = useState(false);
1406 |   const [editing, setEditing] = useState<Product | null>(null);
1407 |   const [form, setForm] = useState<ProductFormState>(emptyForm);
1408 |   const [restockProduct, setRestockProduct] = useState<Product | null>(null);
1409 |   const [restockQty, setRestockQty] = useState("");
1410 |   const [photoFile, setPhotoFile] = useState<File | null>(null);
1411 |   const [photoDataUrl, setPhotoDataUrl] = useState("");
1412 |   const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
1413 |   const [detailsBatches, setDetailsBatches] = useState<ProductBatch[]>([]);
1414 |   const [qrCodeText, setQrCodeText] = useState("");
1415 |   const [qrDataUrl, setQrDataUrl] = useState("");
1416 |   const [importOpen, setImportOpen] = useState(false);
1417 |   const [importText, setImportText] = useState("");
1418 |   const [importResult, setImportResult] = useState<ImportResult | null>(null);
1419 |   const { error, notice, setError, setNotice, run } = useAction();
1420 | 
1421 |   useEffect(() => {
1422 |     if (!qrCodeText) { setQrDataUrl(""); return; }
1423 |     let cancelled = false;
1424 |     void QRCode.toDataURL(qrCodeText, { margin: 1, width: 256 })
1425 |       .then((u) => { if (!cancelled) setQrDataUrl(u); })
1426 |       .catch(() => { if (!cancelled) setQrDataUrl(""); });
1427 |     return () => { cancelled = true; };
1428 |   }, [qrCodeText]);
1429 |   const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
1430 | 
1431 |   const openAdd = () => {
1432 |     setEditing(null); setForm(emptyForm); setError("");
1433 |     setPhotoFile(null); setPhotoDataUrl("");
1434 |     setFormOpen(true);
1435 |   };
1436 |   const openEdit = (p: Product) => {
1437 |     setEditing(p); setError("");
1438 |     setPhotoFile(null);
1439 |     setPhotoDataUrl(p.imagePath && p.imagePath.startsWith("data:") ? p.imagePath : "");
1440 |     setForm({ name: p.name, sku: p.sku, unit: p.unit, price: String(p.unitPricePaise / 100), mrp: String(p.mrpPaise / 100), cost: String(p.costPaise / 100), gst: String(p.gstRateBps), stock: String(p.stockQty), low: String(p.lowThreshold), barcode: p.barcode ?? "" });
1441 |     setFormOpen(true);
1442 |   };
1443 |   const previewSku = editing ? editing.sku : generateSku(form.name.trim() || "Item", products.length + 1);
1444 |   const save = async () => {
1445 |     const payload = {
1446 |       name: form.name, sku: previewSku, unit: form.unit,
1447 |       unitPricePaise: form.price.trim() === "" ? NaN : parseRupeesToPaise(form.price),
1448 |       mrpPaise: form.mrp.trim() === "" ? NaN : parseRupeesToPaise(form.mrp),
1449 |       costPaise: form.cost.trim() === "" ? NaN : parseRupeesToPaise(form.cost),
1450 |       gstRateBps: Number(form.gst) as Product["gstRateBps"],
1451 |       stockQty: Number(form.stock), lowThreshold: Number(form.low),
1452 |       imagePath: editing?.imagePath ?? null, barcode: form.barcode.trim() === "" ? null : form.barcode.trim(),
1453 |     };
1454 |     const res = editing
1455 |       ? await run(() => api.updateProduct(editing.id, payload), "Product saved")
1456 |       : await run(() => api.addProduct(payload), "Product added");
1457 |     if (res?.ok) {
1458 |       if (photoDataUrl) {
1459 |         const imgRes = await api.saveProductImage(res.value.id, photoDataUrl);
1460 |         if (!imgRes.ok) setError(imgRes.error.message);
1461 |       }
1462 |       setFormOpen(false); await refresh();
1463 |     }
1464 |   };
1465 | 
1466 |   const openDetails = async (p: Product) => {
1467 |     setDetailsProduct(p);
1468 |     setQrCodeText("");
1469 |     setError("");
1470 |     const res = await api.listProductBatches(p.id);
1471 |     if (res.ok) setDetailsBatches(res.value); else { setDetailsBatches([]); setError(res.error.message); }
1472 |   };
1473 | 
1474 |   // Live import dry-run preview via the unified client parser (b-03.1 D7).
1475 |   const importParse = parseImportInput(importText);
1476 |   const importPreview = importParse.ok ? importParse.preview : null;
1477 |   // Valid preview entries keep their ORIGINAL row index: the backend only
1478 |   // receives the valid subset, so its error indices are relative to this
1479 |   // array and must map back via validEntries[e.index].index.
1480 |   const validEntries = importPreview
1481 |     ? importPreview.rows.filter((r) => r.valid && r.product)
1482 |     : [];
1483 |   const validImportRows: ImportProduct[] = validEntries.map((r) => r.product as ImportProduct);
1484 | 
1485 |   return (
1486 |     <VStack gap={4} style={{ paddingTop: "var(--spacing-4)" }}>
1487 |       <Heading level={1}>Inventory</Heading>
1488 |       <Feedback message={error} isError />
1489 |       <Feedback message={notice} />
1490 |       <Section>
1491 |         <VStack gap={3} padding={2}>
1492 |           <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
1493 |           <HStack gap={2} wrap="wrap">
1494 |             <Button label="Add product" variant="primary" size="lg" onClick={openAdd}>+ Add</Button>
1495 |             <Button label="Import JSON" variant="secondary" size="lg" icon={<SvgIcon name="file" />}
1496 |               onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
1497 |           </HStack>
1498 |         </VStack>
1499 |       </Section>
1500 |       {isMobile ? (
1501 |         <VStack gap={2}>
1502 |           {filtered.map((p) => {
1503 |             const b = stockBadge(p);
1504 |             return (
1505 |               <Card key={p.id} padding={3}>
1506 |                 <VStack gap={2}>
1507 |                   <HStack gap={2} justify="between" vAlign="center">
1508 |                     <VStack gap={0}>
1509 |                       <Text type="large" weight="bold" display="block">{p.name}</Text>
1510 |                       <Text type="supporting" hasTabularNumbers display="block">{`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}</Text>
1511 |                     </VStack>
1512 |                     <Badge label={b.label} variant={b.variant} />
1513 |                   </HStack>
1514 |                   <HStack gap={2} wrap="wrap">
1515 |                     <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1516 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1517 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1518 |                   </HStack>
1519 |                 </VStack>
1520 |               </Card>
1521 |             );
1522 |           })}
1523 |         </VStack>
1524 |       ) : (
1525 |         <VStack style={{ width: "100%", overflowX: "auto", whiteSpace: "nowrap" }}>
1526 |           <Table<Product & Record<string, unknown>>
1527 |             data={filtered as Array<Product & Record<string, unknown>>}
1528 |             idKey="id"
1529 |             hasHover
1530 |             plugins={{
1531 |               nowrapHeaders: {
1532 |                 transformHeaderCell: (props) => ({
1533 |                   ...props,
1534 |                   htmlProps: { ...props.htmlProps, style: { ...props.htmlProps.style, whiteSpace: "nowrap" } },
1535 |                 }),
1536 |               },
1537 |             }}
1538 |             columns={[
1539 |               { key: "name", header: "Product", renderCell: (p: Product) => `${p.name} (${p.sku})` },
1540 |               { key: "stockQty", header: "Stock", renderCell: (p: Product) => `${p.stockQty} ${p.unit}` },
1541 |               { key: "status", header: "Status", renderCell: (p: Product) => { const b = stockBadge(p); return <Badge label={b.label} variant={b.variant} />; } },
1542 |               { key: "unitPricePaise", header: "Price", renderCell: (p: Product) => fmt(p.unitPricePaise) },
1543 |               {
1544 |                 key: "actions", header: "Actions", renderCell: (p: Product) => (
1545 |                   <HStack gap={1}>
1546 |                     <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1547 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1548 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1549 |                   </HStack>
1550 |                 ),
1551 |               },
1552 |             ]}
1553 |           />
1554 |         </VStack>
1555 |       )}
1556 |       <BottomSheet isOpen={formOpen} onOpenChange={setFormOpen} label={editing ? "Edit product" : "Add product"} padding={4} height="tall">
1557 |         <VStack gap={3}>
1558 |           <Heading level={2}>{editing ? "Edit product" : "Add product"}</Heading>
1559 |           <Feedback message={error} isError />
1560 |           <TextInput label="Product name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
1561 |           <TextInput label="SKU" value={previewSku} onChange={() => undefined} isReadOnly />
1562 |           <HStack gap={2} vAlign="center">
1563 |             <SvgIcon name="camera" />
1564 |             <FileInput label="Product photo" accept="image/*" maxSize={5242880}
1565 |               value={photoFile}
1566 |               onChange={async (files) => {
1567 |                 const f = Array.isArray(files) ? files[0] ?? null : files;
1568 |                 setPhotoFile(f);
1569 |                 if (f) {
1570 |                   try { setPhotoDataUrl(await resizeImageToWebp(f)); }
1571 |                   catch { setError("Could not read that image"); }
1572 |                 }
1573 |               }} />
1574 |           </HStack>
1575 |           {photoDataUrl && (
1576 |             <Thumbnail src={photoDataUrl} alt="Product photo preview" label="Product photo preview"
1577 |               style={{ width: "6rem", height: "6rem" }} />
1578 |           )}
1579 |           <TextInput label="Factory barcode" value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
1580 |           <Selector label="Unit" options={[{ value: "pcs", label: "pcs" }, { value: "kg", label: "kg" }, { value: "g", label: "g" }, { value: "ltr", label: "ltr" }]}
1581 |             value={form.unit} onChange={(v) => setForm({ ...form, unit: (v as Unit | null) ?? "pcs" })} />
1582 |           <TextInput label="Selling price (₹)" inputMode="decimal" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
1583 |           <TextInput label="MRP (₹)" inputMode="decimal" value={form.mrp} onChange={(v) => setForm({ ...form, mrp: v })} />
1584 |           <TextInput label="Cost (₹)" inputMode="decimal" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} />
1585 |           <Selector label="GST rate" options={[{ value: "0", label: "0%" }, { value: "500", label: "5%" }, { value: "1200", label: "12%" }, { value: "1800", label: "18%" }, { value: "2800", label: "28%" }]}
1586 |             value={form.gst} onChange={(v) => setForm({ ...form, gst: v ?? "0" })} />
1587 |           <TextInput label="Stock qty" inputMode="decimal" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
1588 |           <TextInput label="Low threshold" inputMode="decimal" value={form.low} onChange={(v) => setForm({ ...form, low: v })} />
1589 |           <HStack gap={2} wrap="wrap">
1590 |             <Button label="Save product" variant="primary" size="lg" onClick={() => void save()} />
1591 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setFormOpen(false)} />
1592 |           </HStack>
1593 |         </VStack>
1594 |       </BottomSheet>
1595 |       <BottomSheet isOpen={restockProduct !== null} onOpenChange={(o) => { if (!o) setRestockProduct(null); }} label="Stock in" padding={4}>
1596 |         <VStack gap={3}>
1597 |           <Heading level={2}>{`Stock in — ${restockProduct?.name ?? ""}`}</Heading>
1598 |           <Feedback message={error} isError />
1599 |           <TextInput label="Quantity to add" inputMode="decimal" value={restockQty} onChange={(v) => setRestockQty(v)} />
1600 |           <Button label="Stock in" variant="primary" size="lg" onClick={async () => {
1601 |             if (!restockProduct) return;
1602 |             const res = await run(() => api.stockIn(restockProduct.id, Number(restockQty)), "Stock added");
1603 |             if (res?.ok) { setRestockProduct(null); await refresh(); }
1604 |           }} />
1605 |         </VStack>
1606 |       </BottomSheet>
1607 |       <BottomSheet isOpen={detailsProduct !== null} onOpenChange={(o) => { if (!o) setDetailsProduct(null); }} label="Product details" padding={4} height="tall">
1608 |         <VStack gap={3}>
1609 |           <Heading level={2}>{detailsProduct?.name ?? "Product"}</Heading>
1610 |           <Feedback message={error} isError />
1611 |           {detailsProduct && (
1612 |             <>
1613 |               <Thumbnail
1614 |                 src={productImageSrc(detailsProduct) ?? (photoDataUrl && editing?.id === detailsProduct.id ? photoDataUrl : undefined)}
1615 |                 alt={`${detailsProduct.name} photo`} label={detailsProduct.name}
1616 |                 style={{ width: "6rem", height: "6rem" }} />
1617 |               <Badge label={detailsProduct.sku} />
1618 |               <Text type="code" hasTabularNumbers display="block">{detailsProduct.sku}</Text>
1619 |               <Button label={`QR Label ${detailsProduct.sku}`} variant="secondary" size="lg"
1620 |                 icon={<SvgIcon name="qr" />} onClick={() => setQrCodeText(detailsProduct.sku)}>QR Label</Button>
1621 |               <Collapsible trigger={<Text type="label" weight="bold">More details</Text>} defaultIsOpen={false}>
1622 |                 <VStack gap={1}>
1623 |                   <Text type="body" hasTabularNumbers display="block">{`Cost ${fmt(detailsProduct.costPaise)}`}</Text>
1624 |                   <Text type="body" hasTabularNumbers display="block">{`MRP ${fmt(detailsProduct.mrpPaise)}`}</Text>
1625 |                   <Text type="body" hasTabularNumbers display="block">{`GST ${detailsProduct.gstRateBps / 100}%`}</Text>
1626 |                   <Text type="body" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode ?? "—"}`}</Text>
1627 |                   <Text type="body" hasTabularNumbers display="block">{`Low threshold ${detailsProduct.lowThreshold}`}</Text>
1628 |                   <Text type="body" hasTabularNumbers display="block">{`Expiry ${detailsBatches.map((b) => b.expiryDate).find((d) => d !== null) ?? "—"}`}</Text>
1629 |                 </VStack>
1630 |               </Collapsible>
1631 |               <Heading level={3}>Batches</Heading>
1632 |               {detailsBatches.length === 0 && <Text type="body" color="secondary">No batches yet.</Text>}
1633 |               <List hasDividers>
1634 |                 {detailsBatches.map((b) => (
1635 |                   <ListItem key={b.id} label={b.batchCode}
1636 |                     description={<Text type="supporting" hasTabularNumbers>{`${b.qtyRemaining} / ${b.qtyReceived} remaining • Expires ${b.expiryDate ?? "—"}`}</Text>}
1637 |                     endContent={
1638 |                       <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<SvgIcon name="qr" />}
1639 |                         onClick={() => setQrCodeText(b.batchCode)} />
1640 |                     } />
1641 |                 ))}
1642 |               </List>
1643 |               {qrCodeText && qrDataUrl && (
1644 |                 <VStack gap={1} align="center">
1645 |                   <Thumbnail src={qrDataUrl} alt={`QR code for ${qrCodeText}`} label={`QR code for ${qrCodeText}`}
1646 |                     style={{ width: "10rem", height: "10rem" }} />
1647 |                   <Text type="code" hasTabularNumbers>{qrCodeText}</Text>
1648 |                 </VStack>
1649 |               )}
1650 |             </>
1651 |           )}
1652 |         </VStack>
1653 |       </BottomSheet>
1654 |       <BottomSheet isOpen={importOpen} onOpenChange={setImportOpen} label="Import JSON" padding={4} height="tall">
1655 |         <VStack gap={3}>
1656 |           <Heading level={2}>Import JSON</Heading>
1657 |           <Feedback message={error} isError />
1658 |           <Feedback message={notice} />
1659 |           <Button label="Copy AI Prompt" variant="secondary" size="lg" onClick={async () => {
1660 |             try { await navigator.clipboard.writeText(IMPORT_AI_PROMPT); setNotice("AI prompt copied"); }
1661 |             catch { setError("Clipboard unavailable"); }
1662 |           }} />
1663 |           <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg", ...}]' value={importText} onChange={(v) => { setImportText(v); setImportResult(null); setNotice(""); }} />
1664 |           {!importParse.ok && importText.trim() !== "" && (
1665 |             <Text type="body" color="secondary">{importParse.message}</Text>
1666 |           )}
1667 |           {importResult && (
1668 |             <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + importResult.errors.length} row errors`}</Text>
1669 |           )}
1670 |           {importPreview && importPreview.rows.length > 0 && (
1671 |             <VStack gap={2}>
1672 |               <List hasDividers header={<Heading level={3}>Validation</Heading>}>
1673 |                 {importPreview.rows.map((row) => {
1674 |                   // Backend error indices are validEntries-relative; map back
1675 |                   // to the original preview row index before matching.
1676 |                   const validPos = validEntries.findIndex((r) => r.index === row.index);
1677 |                   const mappedIndex = validPos >= 0 ? validEntries[validPos].index : -1;
1678 |                   const resultError = mappedIndex >= 0
1679 |                     ? importResult?.errors.find((e) => validEntries[e.index]?.index === mappedIndex)?.error
1680 |                     : undefined;
1681 |                   const msg = resultError ?? row.error ?? null;
1682 |                   return (
1683 |                     <ListItem key={row.index} label={(row.product?.name ?? "").trim() || `Row ${row.index + 1}`}
1684 |                       description={msg ? `✗ Error: ${msg}` : "✓ Valid"}
1685 |                       endContent={<Badge label={msg ? "Error" : "Valid"} variant={msg ? "error" : "success"} />} />
1686 |                   );
1687 |                 })}
1688 |               </List>
1689 |               <Text type="supporting" color="secondary" hasTabularNumbers>{`${importPreview.validCount} valid, ${importPreview.errorCount} errors`}</Text>
1690 |             </VStack>
1691 |           )}
1692 |           <HStack gap={2} wrap="wrap">
1693 |             <Button label={`Import ${validImportRows.length} Valid Items`} variant="primary" size="lg"
1694 |               isDisabled={!importParse.ok || importPreview?.validCount === 0}
1695 |               onClick={async () => {
1696 |                 const res = await run(() => api.bulkImportProducts(validImportRows), "Products imported");
1697 |                 if (res?.ok) {
1698 |                   setImportResult(res.value);
1699 |                   setNotice(`Imported ${res.value.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + res.value.errors.length} row errors`);
1700 |                   await refresh();
1701 |                 }
1702 |               }} />
1703 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setImportOpen(false)} />
1704 |           </HStack>
1705 |         </VStack>
1706 |       </BottomSheet>
1707 |     </VStack>
1708 |   );
1709 | }
1710 | 
1711 | function InsightsScreen({ products, insights, summary }: { products: Product[]; insights: StockInsight[]; summary?: InsightsReport | null }) {
1712 |   const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
1713 |   const fast = [...insights].sort((a, b) => b.revenuePaise - a.revenuePaise).slice(0, 5);
1714 |   const dead = [...products]
1715 |     .map((p) => ({ product: p, trapped: Math.max(0, p.stockQty) * p.costPaise, revenue: insights.find((i) => i.productId === p.id)?.revenuePaise ?? 0 }))
1716 |     .sort((a, b) => b.trapped - a.trapped).slice(0, 5);
1717 |   const reorder = [...insights].sort((a, b) => {
1718 |     const av = a.daysLeft === null ? Number.MAX_SAFE_INTEGER : a.daysLeft;
1719 |     const bv = b.daysLeft === null ? Number.MAX_SAFE_INTEGER : b.daysLeft;
1720 |     return av - bv;
1721 |   });
1722 |   return (
1723 |     <VStack gap={4}>
1724 |       <Heading level={1}>Insights</Heading>
1725 |       <DiscountImpactCard summary={summary ?? null} />
1726 |       <Section>
1727 |         <VStack gap={2}>
1728 |           <Heading level={2}>Fast Movers</Heading>
1729 |           <List hasDividers>
1730 |             {fast.map((i) => (
1731 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1732 |                 description={`Revenue ${fmt(i.revenuePaise)} • Margin ${fmt(i.grossMarginPaise)}`}
1733 |                 endContent={<Badge label="Fast mover" variant="success" />} />
1734 |             ))}
1735 |           </List>
1736 |         </VStack>
1737 |       </Section>
1738 |       <Section>
1739 |         <VStack gap={2}>
1740 |           <Heading level={2}>Dead / Slow Stock</Heading>
1741 |           <List hasDividers>
1742 |             {dead.map(({ product, trapped }) => (
1743 |               <ListItem key={product.id} label={product.name}
1744 |                 description={`Trapped cash ${fmt(trapped)} • Stock ${product.stockQty} ${product.unit}`}
1745 |                 endContent={<Badge label="Trapped" variant="error" />} />
1746 |             ))}
1747 |           </List>
1748 |         </VStack>
1749 |       </Section>
1750 |       <Section>
1751 |         <VStack gap={2}>
1752 |           <Heading level={2}>Reorder Alerts</Heading>
1753 |           <List hasDividers>
1754 |             {reorder.map((i) => (
1755 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1756 |                 description={`Days left: ${i.daysLeft === null ? "—" : i.daysLeft}`}
1757 |                 endContent={i.daysLeft !== null && i.daysLeft <= 7
1758 |                   ? <Badge label="Reorder" variant="warning" />
1759 |                   : <Text type="supporting">{i.daysLeft === null ? "—" : `${i.daysLeft} days`}</Text>} />
1760 |             ))}
1761 |           </List>
1762 |         </VStack>
1763 |       </Section>
1764 |     </VStack>
1765 |   );
1766 | }
1767 | 
1768 | function CustomersScreen({ api, customers, refresh, isMobile }: {
1769 |   api: PosApi; customers: Customer[]; refresh: () => Promise<void>; isMobile?: boolean;
1770 | }) {
1771 |   const [payCustomer, setPayCustomer] = useState<Customer | null>(null);
1772 |   const [amount, setAmount] = useState("");
1773 |   const [payError, setPayError] = useState("");
1774 |   const [note, setNote] = useState("");
1775 |   const [khataCustomer, setKhataCustomer] = useState<Customer | null>(null);
1776 |   const [entries, setEntries] = useState<KhataEntry[]>([]);
1777 |   const [filter, setFilter] = useState<"all" | "due" | "advance" | "settled">("all");
1778 |   const [showAdd, setShowAdd] = useState(false);
1779 |   const [newName, setNewName] = useState("");
1780 |   const [newPhone, setNewPhone] = useState("");
1781 |   const [addError, setAddError] = useState("");
1782 |   const { error, notice, setError, run } = useAction();
1783 | 
1784 |   const viewKhata = async (c: Customer) => {
1785 |     setKhataCustomer(c);
1786 |     const res = await api.listKhata(c.id);
1787 |     if (res.ok) setEntries(res.value); else setError(res.error.message);
1788 |   };
1789 | 
1790 |   const counts = {
1791 |     all: customers.length,
1792 |     due: customers.filter((c) => c.creditBalancePaise > 0).length,
1793 |     advance: customers.filter((c) => c.creditBalancePaise < 0).length,
1794 |     settled: customers.filter((c) => c.creditBalancePaise === 0).length,
1795 |   };
1796 |   const visibleCustomers = sortCustomers(customers).filter((c) =>
1797 |     filter === "all"
1798 |       ? true
1799 |       : filter === "due"
1800 |         ? c.creditBalancePaise > 0
1801 |         : filter === "advance"
1802 |           ? c.creditBalancePaise < 0
1803 |           : c.creditBalancePaise === 0,
1804 |   );
1805 |   const balanceLine = (c: Customer) =>
1806 |     c.creditBalancePaise < 0
1807 |       ? `${c.phone} • Advance ${fmt(-c.creditBalancePaise)}`
1808 |       : `${c.phone} • Balance ${fmt(c.creditBalancePaise)}`;
1809 | 
1810 |   const createCustomer = async () => {
1811 |     setAddError("");
1812 |     const res = await api.addCustomer({ name: newName, phone: newPhone });
1813 |     if (!res.ok) { setAddError(res.error.message); return; }
1814 |     setShowAdd(false);
1815 |     setNewName("");
1816 |     setNewPhone("");
1817 |     await refresh();
1818 |   };
1819 | 
1820 |   return (
1821 |     <VStack gap={4}>
1822 |       <HStack gap={2} justify="between" vAlign="center">
1823 |         <Heading level={1}>Customers — Khata</Heading>
1824 |         <Button label="Add customer" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
1825 |       </HStack>
1826 |       <Feedback message={error} isError />
1827 |       <Feedback message={notice} />
1828 |       {showAdd && (
1829 |         <Section>
1830 |           <VStack gap={2}>
1831 |             <TextInput label="New customer name" value={newName} onChange={setNewName} />
1832 |             <TextInput label="New customer phone" value={newPhone} onChange={setNewPhone} />
1833 |             <Feedback message={addError} isError />
1834 |             <HStack gap={2} wrap="wrap">
1835 |               <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1836 |               <Button label="Cancel add customer" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
1837 |             </HStack>
1838 |           </VStack>
1839 |         </Section>
1840 |       )}
1841 |       <HStack gap={2} wrap="wrap" aria-label="Customer filters">
1842 |         <Button label={`All (${counts.all})`} size="lg" variant={filter === "all" ? "primary" : "secondary"} onClick={() => setFilter("all")} />
1843 |         <Button label={`Due (${counts.due})`} size="lg" variant={filter === "due" ? "primary" : "secondary"} onClick={() => setFilter("due")} />
1844 |         <Button label={`Advance (${counts.advance})`} size="lg" variant={filter === "advance" ? "primary" : "secondary"} onClick={() => setFilter("advance")} />
1845 |         <Button label={`Settled (${counts.settled})`} size="lg" variant={filter === "settled" ? "primary" : "secondary"} onClick={() => setFilter("settled")} />
1846 |       </HStack>
1847 |       {isMobile ? (
1848 |         <VStack gap={2}>
1849 |           {visibleCustomers.map((c) => {
1850 |             const b = customerBadge(c);
1851 |             return (
1852 |               <Card key={c.id} padding={3}>
1853 |                 <VStack gap={2}>
1854 |                   <Text type="large" weight="bold" display="block">{c.name}</Text>
1855 |                   <Text type="body" hasTabularNumbers display="block">{balanceLine(c)}</Text>
1856 |                   <HStack gap={2} wrap="wrap" vAlign="center">
1857 |                     <Badge label={b.label} variant={b.variant} />
1858 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1859 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1860 |                   </HStack>
1861 |                 </VStack>
1862 |               </Card>
1863 |             );
1864 |           })}
1865 |         </VStack>
1866 |       ) : (
1867 |         <List hasDividers>
1868 |           {visibleCustomers.map((c) => {
1869 |             const b = customerBadge(c);
1870 |             return (
1871 |               <ListItem key={c.id} label={c.name}
1872 |                 description={balanceLine(c)}
1873 |                 endContent={
1874 |                   <VStack gap={1} align="end">
1875 |                     <Badge label={b.label} variant={b.variant} />
1876 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1877 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1878 |                   </VStack>
1879 |                 } />
1880 |             );
1881 |           })}
1882 |         </List>
1883 |       )}
1884 |       <BottomSheet isOpen={khataCustomer !== null} onOpenChange={(o) => { if (!o) setKhataCustomer(null); }}
1885 |         label={khataCustomer ? `Khata — ${khataCustomer.name}` : "Khata"} padding={4} height="tall">
1886 |         <VStack gap={2}>
1887 |           <HStack gap={2} justify="between" vAlign="center">
1888 |             <Heading level={2}>{`Khata — ${khataCustomer?.name ?? ""}`}</Heading>
1889 |             <Button label="Close khata" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1890 |               onClick={() => setKhataCustomer(null)} />
1891 |           </HStack>
1892 |           <List hasDividers>
1893 |             {entries.map((e) => {
1894 |               const kindLabel = e.kind === "charge" ? "Charge" : "Payment";
1895 |               const signed = e.kind === "charge" ? `+${fmt(e.amountPaise)}` : `-${fmt(e.amountPaise)}`;
1896 |               return (
1897 |                 <ListItem key={e.id}
1898 |                   label={`${fmtDateTime(e.createdAt)} • ${kindLabel}${e.note ? ` • ${e.note}` : ""}`}
1899 |                   endContent={<Text type="body" hasTabularNumbers justify="end">{signed}</Text>} />
1900 |               );
1901 |             })}
1902 |           </List>
1903 |         </VStack>
1904 |       </BottomSheet>
1905 |       <BottomSheet isOpen={payCustomer !== null} onOpenChange={(o) => { if (!o) setPayCustomer(null); }} label="Record payment" padding={4}>
1906 |         <VStack gap={3}>
1907 |           <Heading level={2}>{`Record payment — ${payCustomer?.name ?? ""}`}</Heading>
1908 |           <Feedback message={error} isError />
1909 |           <TextInput label="Amount (₹)" inputMode="decimal" value={amount} onChange={(v) => { setAmount(v); setPayError(""); }} />
1910 |           <Feedback message={payError} isError />
1911 |           <TextInput label="Note" value={note} onChange={(v) => setNote(v)} />
1912 |           <Button label="Record payment" variant="primary" size="lg" onClick={async () => {
1913 |             if (!payCustomer) return;
1914 |             setPayError("");
1915 |             // Non-numeric input fails inline under the field (D10); numeric
1916 |             // non-positive values still surface the typed api error.
1917 |             const rupees = Number(amount.trim());
1918 |             if (amount.trim() === "" || !Number.isFinite(rupees)) { setPayError("Enter valid amount"); return; }
1919 |             const paise = parseRupeesToPaise(amount);
1920 |             const res = await run(() => api.recordPayment(payCustomer.id, paise, note), "Payment recorded");
1921 |             if (res?.ok) { setPayCustomer(null); await refresh(); }
1922 |           }} />
1923 |         </VStack>
1924 |       </BottomSheet>
1925 |     </VStack>
1926 |   );
1927 | }
1928 | 
1929 | function DiscountImpactCard({ summary }: { summary: InsightsReport | null }) {
1930 |   if (!summary) return null;
1931 |   const pct = (summary.discount_rate_bps / 100).toFixed(1);
1932 |   return (
1933 |     <Section>
1934 |       <VStack gap={2}>
1935 |         <Heading level={2}>Discount Impact</Heading>
1936 |         <Text type="body" hasTabularNumbers display="block">{`Expected Revenue ${fmt(summary.expected_revenue_paise)}`}</Text>
1937 |         <Text type="body" hasTabularNumbers display="block">{`Actual Collected Revenue ${fmt(summary.collected_revenue_paise)}`}</Text>
1938 |         <Text type="body" hasTabularNumbers display="block">{`Total Discount Given -${fmt(summary.total_discount_paise)} (${pct}%)`}</Text>
1939 |         <Text type="body" hasTabularNumbers display="block">{`Net Margin After Discounts ${fmt(summary.net_margin_after_discount_paise)}`}</Text>
1940 |       </VStack>
1941 |     </Section>
1942 |   );
1943 | }
1944 | 
1945 | function HistoryScreen({ api, products, customers, storeSettings }: {
1946 |   api: PosApi; products: Product[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1947 | }) {
1948 |   const [invoices, setInvoices] = useState<Invoice[]>([]);
1949 |   const [query, setQuery] = useState("");
1950 |   const [expandedId, setExpandedId] = useState<string | null>(null);
1951 |   const { error, notice, setError, setNotice, run } = useAction();
1952 |   const load = useCallback(async () => {
1953 |     const res = await api.listInvoices();
1954 |     if (res.ok) setInvoices(res.value); else setError(res.error.message);
1955 |   }, [api, setError]);
1956 |   useEffect(() => { void load(); }, [load]);
1957 |   const customerName = (id?: string) => (id ? customers.find((c) => c.id === id)?.name ?? "Walk-in" : "Walk-in");
1958 |   const shareInvoiceOnWhatsApp = async (inv: Invoice) => {
1959 |     const text = buildReceiptText(inv, products, storeSettings?.shopName ?? "Hal-Khata");
1960 |     try {
1961 |       await shareText(text, { mimeType: "text/plain" });
1962 |       setNotice("Invoice summary shared");
1963 |       return;
1964 |     } catch { /* mock/web fallback below */ }
1965 |     try {
1966 |       await navigator.clipboard.writeText(text);
1967 |       setNotice("Invoice summary copied");
1968 |     } catch {
1969 |       setError("Share unavailable");
1970 |     }
1971 |   };
1972 |   const filtered = invoices.filter((inv) => {
1973 |     const q = query.trim().toLowerCase();
1974 |     if (q === "") return true;
1975 |     return inv.invoiceNo.toLowerCase().includes(q) || customerName(inv.customerId).toLowerCase().includes(q) || inv.id.toLowerCase().includes(q);
1976 |   });
1977 |   return (
1978 |     <VStack gap={4}>
1979 |       <Heading level={1}>History</Heading>
1980 |       <Feedback message={error} isError />
1981 |       <Feedback message={notice} />
1982 |       <TextInput label="Search history" placeholder="Invoice number or customer" value={query} onChange={setQuery} />
1983 |       {filtered.length === 0 && <Text type="body" color="secondary">No invoices yet.</Text>}
1984 |       <List hasDividers>
1985 |         {filtered.map((inv) => (
1986 |           <ListItem key={inv.id} label={`${inv.invoiceNo} • ${fmt(inv.totalPaise)}`}
1987 |             description={`${fmtDateTime(inv.createdAt)} • ${customerName(inv.customerId)} • ${inv.paymentMode}`}
1988 |             endContent={
1989 |               <HStack gap={1} wrap="wrap">
1990 |                 <Button label={`View ${inv.invoiceNo}`} size="lg" variant="secondary" onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}>View</Button>
1991 |                 <Button label={`Reprint Receipt ${inv.invoiceNo}`} size="lg" onClick={async () => { await run(() => api.printReceipt(inv.id), "Receipt sent to printer"); }}>Reprint Receipt</Button>
1992 |               </HStack>
1993 |             } />
1994 |         ))}
1995 |       </List>
1996 |       {expandedId && (() => {
1997 |         const inv = invoices.find((i) => i.id === expandedId);
1998 |         if (!inv) return null;
1999 |         return (
2000 |           <VStack gap={2}>
2001 |             <Receipt invoice={inv} products={products} storeSettings={storeSettings} hideShareOnWhatsApp customerName={customerName(inv.customerId)} />
2002 |             <Button label={`Share on WhatsApp ${inv.invoiceNo}`} size="lg" variant="secondary" icon={<SvgIcon name="message" />}
2003 |               onClick={() => void shareInvoiceOnWhatsApp(inv)}>Share on WhatsApp</Button>
2004 |           </VStack>
2005 |         );
2006 |       })()}
2007 |     </VStack>
2008 |   );
2009 | }
2010 | 
2011 | function AccountDrawer({ api, settings, summary, isOpen, onOpenChange, onOpenSettings, onOpenInsights, onSaved }: {
2012 |   api: PosApi; settings: StoreSettings | null; summary: InsightsReport | null;
2013 |   isOpen: boolean; onOpenChange: (open: boolean) => void;
2014 |   onOpenSettings: () => void; onOpenInsights: () => void; onSaved: () => void;
2015 | }) {
2016 |   const { error, notice, setError, setNotice, run } = useAction();
2017 |   const envAll = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
2018 |   const isAndroidClient = typeof navigator !== "undefined" && /android/i.test(navigator.userAgent);
2019 |   const envClientId = isAndroidClient
2020 |     ? (envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || "")
2021 |     : (envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || "");
2022 |   const [clientId, setClientId] = useState(envClientId);
2023 |   const [backupPath, setBackupPath] = useState("");
2024 |   const [lastBackup, setLastBackup] = useState<BackupArtifact | null>(null);
2025 |   const [driveBackups, setDriveBackups] = useState<readonly GoogleDriveBackupInfo[]>([]);
2026 |   const [reportMonth, setReportMonth] = useState(() => new Date().toISOString().slice(0, 7));
2027 |   const [openAccordion, setOpenAccordion] = useState<string | null>(null);
2028 |   const [showReports, setShowReports] = useState(false);
2029 |   useEffect(() => {
2030 |     if (!isOpen) return;
2031 |     if (envClientId) setClientId((cur) => cur || envClientId);
2032 |     setError(""); setNotice("");
2033 |     void api.googleDriveListBackups().then((r) => { if (r.ok) setDriveBackups(r.value); });
2034 |   }, [isOpen, api, envClientId, setError, setNotice]);
2035 |   const refreshDriveList = async () => {
2036 |     const r = await api.googleDriveListBackups();
2037 |     if (r.ok) setDriveBackups(r.value); else setError(r.error.message);
2038 |   };
2039 |   const tryShareReport = async (path: string, fileName: string) => {
2040 |     if (!path.startsWith("/")) return;
2041 |     try { await shareFile(`file://${path}`, { mimeType: "text/csv", title: fileName }); } catch { /* mock/web: notice already shown */ }
2042 |   };
2043 |   return (
2044 |     <Drawer isOpen={isOpen} onOpenChange={onOpenChange} label="Account" padding={4} side="end">
2045 |       <VStack gap={4}>
2046 |         <HStack gap={2} justify="between" vAlign="center" style={{ position: "sticky", top: 0, zIndex: 1 }}>
2047 |           <HStack gap={2} vAlign="center">
2048 |             <Heading level={2}>Account</Heading>
2049 |             {settings?.googleEmail ? (
2050 |               <Badge label="Drive connected" variant="success" />
2051 |             ) : (
2052 |               <Badge label="Not connected" variant="warning" />
2053 |             )}
2054 |           </HStack>
2055 |           <Button label="Close account" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
2056 |             onClick={() => onOpenChange(false)} />
2057 |         </HStack>
2058 |         <Feedback message={error} isError />
2059 |         <Feedback message={notice} />
2060 |         <Section>
2061 |           <List hasDividers>
2062 |             <ListItem label="Settings"
2063 |               description={settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress
2064 |                 ? `Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`
2065 |                 : "Store name, printer, rounding, theme, max held bills"}
2066 |               endContent={<Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings}>Settings</Button>} />
2067 |             <ListItem label="Insights"
2068 |               description={summary ? "Fast movers, dead stock, discount impact" : "Fast movers, dead stock, reorder alerts"}
2069 |               endContent={<Button label="View Insights" size="lg" variant="secondary" onClick={onOpenInsights}>Insights</Button>} />
2070 |             <ListItem label="CA Reports"
2071 |               description="GST report and Khata statement"
2072 |               endContent={<Button label={showReports ? "Hide CA Reports" : "Open CA Reports"} size="lg" variant="secondary" onClick={() => setShowReports((v) => !v)}>CA Reports</Button>} />
2073 |             <ListItem label="Dashboard" description="Local shop overview" />
2074 |             <ListItem label="Feedback" description="Tell us what to improve in billing and stock" />
2075 |             <ListItem label="Help" description="Use Bill, Stock, Khata and Acc tabs. History opens from the Bill header." />
2076 |           </List>
2077 |           {showReports && (
2078 |             <VStack gap={3} padding={2}>
2079 |               <Heading level={3}>CA Reports</Heading>
2080 |               <TextInput label="Report month (YYYY-MM)" value={reportMonth} onChange={setReportMonth} placeholder="YYYY-MM" />
2081 |               <HStack gap={2} wrap="wrap">
2082 |                 <Button label="Export GST Report" size="lg" variant="secondary" onClick={async () => {
2083 |                   const res = await run(() => api.exportGstReportCsv(reportMonth));
2084 |                   if (res?.ok) { setNotice(`GST report exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2085 |                 }} />
2086 |                 <Button label="Export Khata Statement" size="lg" variant="secondary" onClick={async () => {
2087 |                   const res = await run(() => api.exportKhataStatementCsv());
2088 |                   if (res?.ok) { setNotice(`Khata statement exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
2089 |                 }} />
2090 |               </HStack>
2091 |             </VStack>
2092 |           )}
2093 |         </Section>
2094 |         <CollapsibleGroup type="single" value={openAccordion ?? ""} onChange={(v) => setOpenAccordion(typeof v === "string" && v ? v : null)}>
2095 |           <Section>
2096 |             <Collapsible value="drive-backup" trigger={<Heading level={3}>Drive Sync &amp; Offline Backup</Heading>}>
2097 |               <VStack gap={4}>
2098 |                 <Heading level={3}>Google Drive Sync</Heading>
2099 |                 <VStack gap={3}>
2100 |                   {settings?.googleEmail ? (
2101 |                     <Text type="body" display="block">{`Google Account: ${settings.googleEmail}`}</Text>
2102 |                   ) : (
2103 |                     <Text type="body" color="secondary">Google Drive not connected</Text>
2104 |                   )}
2105 |                   <Text type="body" hasTabularNumbers display="block">
2106 |                     {settings?.lastDriveBackupAt ? `Last Drive backup ${settings.lastDriveBackupAt} (${settings.lastDriveBackupSizeBytes ?? 0} bytes)` : "No Drive backup yet"}
2107 |                   </Text>
2108 |                   {!settings?.googleEmail && (
2109 |                     <TextInput label="Google Client ID" value={clientId} onChange={setClientId} placeholder="Google Desktop/Android Client ID" />
2110 |                   )}
2111 |                   <HStack gap={2} wrap="wrap">
2112 |                     <Button label="Connect Google Drive" size="lg" variant="secondary" onClick={async () => {
2113 |                       const res = await run(() => api.googleDriveConnect(clientId), "Google Drive connected");
2114 |                       if (res?.ok) { onSaved(); await refreshDriveList(); }
2115 |                     }} />
2116 |                     {settings?.googleEmail && (
2117 |                       <Button label="Disconnect Google Drive" size="lg" variant="ghost" onClick={async () => {
2118 |                         const res = await run(() => api.googleDriveDisconnect(), "Google Drive disconnected");
2119 |                         if (res?.ok) onSaved();
2120 |                       }} />
2121 |                     )}
2122 |                   </HStack>
2123 |                   <Button label="Backup to Google Drive Now" size="lg" variant="primary" onClick={async () => {
2124 |                     const res = await run(() => api.googleDriveBackupNow(), "Google Drive backup created");
2125 |                     if (res?.ok) { setNotice(`Google Drive backup created: ${res.value.fileName}`); onSaved(); await refreshDriveList(); }
2126 |                   }} />
2127 |                   <Button label="Restore from Google Drive" size="lg" variant="secondary" onClick={async () => {
2128 |                     let backups = driveBackups;
2129 |                     if (backups.length === 0) { const lr = await api.googleDriveListBackups(); if (lr.ok) { backups = lr.value; setDriveBackups(lr.value); } }
2130 |                     const fileId = backups[0]?.fileId ?? backups[0]?.file_id ?? "";
2131 |                     const res = await run(() => api.googleDriveRestore(fileId), "Restored from Google Drive");
2132 |                     if (res?.ok) onSaved();
2133 |                   }} />
2134 |                   {driveBackups.length > 0 && (
2135 |                     <List hasDividers header={<Heading level={3}>Drive Backups</Heading>}>
2136 |                       {driveBackups.map((b) => (
2137 |                         <ListItem key={b.fileId} label={b.fileName} description={`${b.createdAt} • ${b.sizeBytes} bytes`} />
2138 |                       ))}
2139 |                     </List>
2140 |                   )}
2141 |                 </VStack>
2142 |                 <Heading level={3}>Offline Backup</Heading>
2143 |                 <VStack gap={3}>
2144 |                   <TextInput label="Backup file path" value={backupPath} onChange={setBackupPath} placeholder="Export a backup first" />
2145 |                   <HStack gap={2} wrap="wrap">
2146 |                     <Button label="Export backup" size="lg" variant="primary" onClick={async () => {
2147 |                       const res = await run(() => api.exportBackupFile(), "Backup exported");
2148 |                       if (res?.ok) { setLastBackup(res.value); setBackupPath(res.value.path); setNotice(`Backup exported: ${res.value.path}`); }
2149 |                     }} />
2150 |                     <Button label="Preview backup" size="lg" variant="secondary" onClick={async () => {
2151 |                       if (!backupPath) { setError("Export a backup first"); return; }
2152 |                       const res = await run(() => api.previewBackupFile(backupPath));
2153 |                       if (res?.ok) setNotice(`Backup preview valid: ${res.value.invoiceCount} invoices, ${res.value.productCount} products`);
2154 |                     }} />
2155 |                     <Button label="Restore backup" size="lg" variant="secondary" onClick={async () => {
2156 |                       if (!backupPath) { setError("Export a backup first"); return; }
2157 |                       const res = await run(() => api.restoreBackupFile(backupPath), "Backup restored");
2158 |                       if (res?.ok) { setNotice(`Backup restored: ${res.value.invoiceCount} invoices`); onSaved(); }
2159 |                     }} />
2160 |                   </HStack>
2161 |                   {lastBackup && <Text type="body" hasTabularNumbers display="block">{`SHA-256 ${lastBackup.sha256}`}</Text>}
2162 |                 </VStack>
2163 |               </VStack>
2164 |             </Collapsible>
2165 |           </Section>
2166 |         </CollapsibleGroup>
2167 |         <Text type="supporting" display="block">Legal: Hal-Khata POS — local billing; data stays on this device.</Text>
2168 |       </VStack>
2169 |     </Drawer>
2170 |   );
2171 | }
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
  16 |   | 'invoice_sequence_exhausted'
  17 |   | 'license_expired' | 'entitlement_required' | 'clock_rollback';
  18 | 
  19 | // --- b-10 license key / lease (locked §3.2) ---
  20 | export type LicenseStatus = 'valid' | 'expired' | 'missing' | 'clock_rollback';
  21 | export interface LicenseKey { key: string; issued_at: string; expires_at: string; plan: string; signature: string }
  22 | export interface Lease { license_key: string; last_seen: string; expires_at: string }
  23 | export interface LeaseInput { license_key: string }
  24 | export interface LicenseCheckResult {
  25 |   status: LicenseStatus;
  26 |   errorCode?: 'LICENSE_EXPIRED' | 'ENTITLEMENT_REQUIRED' | 'CLOCK_ROLLBACK';
  27 |   message: string;
  28 | }
  29 | export const LICENSE_EXPIRED = 'LICENSE_EXPIRED';
  30 | export const ENTITLEMENT_REQUIRED = 'ENTITLEMENT_REQUIRED';
  31 | export const CLOCK_ROLLBACK = 'CLOCK_ROLLBACK';
  32 | export const LICENSE_GRACE_DAYS = 14;
  33 | const TAURI_MAX_HELD_BILLS_KEY = 'hal-khata-max-held-bills';
  34 | 
  35 | export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }
  36 | 
  37 | export interface Product {
  38 |   id: string; name: string; sku: string; unit: Unit;
  39 |   unitPricePaise: number; mrpPaise: number; gstRateBps: 0|500|1200|1800|2800;
  40 |   stockQty: number; lowThreshold: number; costPaise: number;
  41 |   imagePath: string | null;
  42 |   barcode: string | null;
  43 | }
  44 | export interface CartItem {
  45 |   productId: string; qty: number; unitPricePaise: number;
  46 |   batchId: string | null;
  47 |   costPricePaise: number | null;
  48 | }
  49 | 
  50 | export type PrinterDeviceType = 'bluetooth' | 'usb';
  51 | export type PrinterType = 'none' | 'bluetooth' | 'usb';
  52 | export type PaperWidth = 58 | 80;
  53 | 
  54 | export interface PrinterInfo {
  55 |   readonly id: string;
  56 |   readonly name: string;
  57 |   readonly type: PrinterDeviceType;
  58 |   readonly address: string;
  59 |   readonly paperWidth: PaperWidth;
  60 | }
  61 | 
  62 | export interface StoreSettingsHardware {
  63 |   readonly printerType: PrinterType;
  64 |   readonly printerName: string;
  65 |   readonly printerAddress: string;
  66 |   readonly paperWidth: PaperWidth;
  67 |   readonly autoPrint: boolean;
  68 | }
  69 | 
  70 | export interface PrintResult {
  71 |   readonly success: boolean;
  72 |   readonly message?: string;
  73 | }
  74 | 
  75 | export type RoundOffMode = 'customer' | 'shop' | 'off';
  76 | 
  77 | export interface StoreSettings {
  78 |   readonly id: string;
  79 |   readonly shopName: string;
  80 |   readonly upiId: string | null;
  81 |   readonly phone: string | null;
  82 |   readonly address: string | null;
  83 |   readonly gstin: string | null;
  84 |   readonly updatedAt: string;
  85 |   readonly invoicePrefix: string;
  86 |   readonly hardware: StoreSettingsHardware;
  87 |   readonly roundOffMode: RoundOffMode;
  88 |   readonly round_off_mode?: RoundOffMode;
  89 |   readonly googleEmail: string | null;
  90 |   readonly googleRefreshToken: string | null;
  91 |   readonly googleClientId: string | null;
  92 |   readonly lastDriveBackupAt: string | null;
  93 |   readonly lastDriveBackupSizeBytes: number | null;
  94 |   readonly maxHeldBills?: number;
  95 |   readonly max_held_bills?: number;
  96 | }
  97 | 
  98 | export interface BackupArtifact {
  99 |   readonly path: string; readonly file_name: string; readonly fileName: string;
 100 |   readonly size_bytes: number; readonly sizeBytes: number;
 101 |   readonly sha256: string; readonly created_at: string; readonly createdAt: string;
 102 | }
 103 | export interface BackupPreview {
 104 |   readonly valid: boolean; readonly magic_ok: boolean; readonly magicOk: boolean;
 105 |   readonly sha256_ok: boolean; readonly sha256Ok: boolean;
 106 |   readonly invoice_count: number; readonly invoiceCount: number;
 107 |   readonly product_count: number; readonly productCount: number;
 108 |   readonly shop_name: string | null; readonly shopName: string | null;
 109 | }
 110 | export interface RestoreResult {
 111 |   readonly restored: boolean; readonly invoice_count: number; readonly invoiceCount: number;
 112 |   readonly product_count: number; readonly productCount: number;
 113 |   readonly settings_restored: boolean; readonly settingsRestored: boolean;
 114 | }
 115 | export interface ReportArtifact {
 116 |   readonly path: string; readonly file_name: string; readonly fileName: string;
 117 |   readonly mime_type: string; readonly mimeType: string;
 118 |   readonly record_count: number; readonly recordCount: number;
 119 | }
 120 | export interface GoogleDriveStatus {
 121 |   readonly connected: boolean; readonly email: string | null;
 122 |   readonly last_backup_at: string | null; readonly lastBackupAt: string | null;
 123 |   readonly last_backup_size_bytes: number | null; readonly lastBackupSizeBytes: number | null;
 124 | }
 125 | export interface GoogleDriveBackupInfo {
 126 |   readonly file_id: string; readonly fileId: string;
 127 |   readonly file_name: string; readonly fileName: string;
 128 |   readonly size_bytes: number; readonly sizeBytes: number;
 129 |   readonly created_at: string; readonly createdAt: string;
 130 | }
 131 | export interface InsightsReport {
 132 |   items: StockInsight[];
 133 |   expected_revenue_paise: number; expectedRevenuePaise?: number;
 134 |   collected_revenue_paise: number; collectedRevenuePaise?: number;
 135 |   total_discount_paise: number; totalDiscountPaise?: number;
 136 |   discount_rate_bps: number; discountRateBps?: number;
 137 |   net_margin_after_discount_paise: number; netMarginAfterDiscountPaise?: number;
 138 | }
 139 | export interface CheckoutInput {
 140 |   paymentMode: Invoice['paymentMode'];
 141 |   discountPaise?: number;
 142 |   roundOffPaise?: number;
 143 |   roundOffMode?: RoundOffMode;
 144 |   customerId?: string;
 145 | }
 146 | export type UpdateStoreSettingsInput = {
 147 |   shopName?: string; upiId?: string | null; phone?: string | null;
 148 |   address?: string | null; gstin?: string | null; invoicePrefix?: string;
 149 |   hardware?: Partial<StoreSettingsHardware>;
 150 |   roundOffMode?: RoundOffMode;
 151 |   maxHeldBills?: number;
 152 |   max_held_bills?: number;
 153 |   googleEmail?: string | null;
 154 |   googleRefreshToken?: string | null;
 155 |   googleClientId?: string | null;
 156 |   clearPrinter?: boolean;
 157 |   clearGoogleAccount?: boolean;
 158 | };
 159 | 
 160 | export interface ProductBatch {
 161 |   readonly id: string;
 162 |   readonly productId: string;
 163 |   readonly batchCode: string;
 164 |   readonly costPricePaise: number;
 165 |   readonly qtyReceived: number;
 166 |   readonly qtyRemaining: number;
 167 |   readonly expiryDate: string | null;
 168 |   readonly createdAt: string;
 169 | }
 170 | 
 171 | export type ScanResolution =
 172 |   | { type: 'batch'; productId: string; productName: string; sku: string; batchId: string; batchCode: string }
 173 |   | { type: 'product'; productId: string; productName: string; sku: string; batchId: null; batchCode: null }
 174 |   | { type: 'variant'; products: readonly ScanVariantItem[] }
 175 |   | { type: 'not_found'; code: string };
 176 | 
 177 | export interface ScanVariantItem {
 178 |   readonly productId: string;
 179 |   readonly productName: string;
 180 |   readonly sku: string;
 181 |   readonly stockQty: number;
 182 |   readonly unitPricePaise: number;
 183 |   readonly unit: string;
 184 | }
 185 | 
 186 | export interface ImportProduct {
 187 |   readonly name: string;
 188 |   readonly sellingPriceRupees: number;
 189 |   readonly costPriceRupees: number;
 190 |   readonly stockQty: number;
 191 |   readonly unit: Unit;
 192 |   readonly gstRatePercent: 0 | 5 | 12 | 18 | 28;
 193 |   readonly barcode: string | null;
 194 | }
 195 | 
 196 | export interface ImportRowResult {
 197 |   readonly index: number;
 198 |   readonly valid: boolean;
 199 |   readonly product: ImportProduct | null;
 200 |   readonly error: string | null;
 201 | }
 202 | 
 203 | export interface ImportResult {
 204 |   readonly imported: number;
 205 |   readonly errors: ImportRowResult[];
 206 | }
 207 | export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
 208 | export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; }
 209 | export interface NewCustomer { name: string; phone?: string; }
 210 | export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
 211 | export interface Invoice {
 212 |   id: string; invoiceNo: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
 213 |   totalPaise: number; roundOffPaise: number; discountPaise: number;
 214 |   paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
 215 | }
 216 | export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }
 217 | 
 218 | export interface Supplier {
 219 |   id: string; name: string; phone: string | null; gstin: string | null;
 220 |   creditBalancePaise: number; updatedAt: string; deviceId: string;
 221 | }
 222 | export interface NewSupplier {
 223 |   name: string; phone?: string | null; gstin?: string | null;
 224 | }
 225 | export interface SupplierDuesEntry {
 226 |   id: string; supplierId: string; amountPaise: number;
 227 |   kind: 'charge' | 'payment'; note: string; createdAt: string;
 228 | }
 229 | export interface NewPurchaseOrderItem {
 230 |   productId: string; batchId?: string | null; qty: number;
 231 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 232 | }
 233 | export interface NewPurchaseOrder {
 234 |   supplierId: string; idempotencyKey?: string | null;
 235 |   items: NewPurchaseOrderItem[];
 236 | }
 237 | export interface PurchaseOrder {
 238 |   id: string; supplierId: string; subtotalPaise: number; gstPaise: number;
 239 |   totalPaise: number; idempotencyKey: string | null; createdAt: string;
 240 | }
 241 | export interface NewDebitNoteItem {
 242 |   productId: string; batchId: string; qty: number;
 243 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 244 | }
 245 | export interface NewDebitNote {
 246 |   supplierId: string; purchaseOrderId?: string | null;
 247 |   idempotencyKey?: string | null; items: NewDebitNoteItem[];
 248 | }
 249 | export interface DebitNote {
 250 |   id: string; supplierId: string; purchaseOrderId: string | null;
 251 |   subtotalPaise: number; gstPaise: number; totalPaise: number;
 252 |   idempotencyKey: string | null; createdAt: string;
 253 | }
 254 | 
 255 | export const MAX_HELD_BILLS = 3;
 256 | export const MAX_CART_ITEMS = 200;
 257 | export const MAX_PRODUCTS = 10000;
 258 | export const MAX_CUSTOMERS = 10000;
 259 | export const MAX_INVOICES = 1000;
 260 | export const MAX_BATCHES_PER_PRODUCT = 100;
 261 | export const MAX_SUPPLIER_QTY = 1000000;
 262 | export const MAX_SUPPLIER_ITEMS = 500;
 263 | export const MAX_IDEMPOTENCY_KEY_LEN = 128;
 264 | export const MAX_IMPORT_ROWS = 1000;
 265 | export const MAX_IMAGE_SIZE_BYTES = 5242880;
 266 | export const MAX_BACKUP_ARCHIVE_BYTES = 52428800;
 267 | export const MAX_BACKUP_DECOMPRESSED_BYTES = 134217728;
 268 | export const MAX_INVOICE_SEQ_PER_FY = 66924;
 269 | export const IST_OFFSET_MS = 19_800_000;
 270 | export const GST_RATES_BPS: readonly number[] = [0, 500, 1200, 1800, 2800];
 271 | 
 272 | export function lineGrossPaise(item: CartItem): number {
 273 |   return Math.round(item.unitPricePaise * item.qty);
 274 | }
 275 | export function lineGstPaiseFor(grossPaise: number, gstRateBps: number): number {
 276 |   return Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps));
 277 | }
 278 | 
 279 | // Canonical SKU rule (spec §3.4), shared TS + Rust:
 280 | // `<INITIALS><PACK>-<SEQ:04>`; pack regex `(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b`.
 281 | export function generateSku(name: string, seq: number): string {
 282 |   const units: Array<[string, string]> = [
 283 |     ['pack', 'P'], ['pcs', 'P'], ['ltr', 'L'], ['kg', 'K'], ['gm', 'G'], ['ml', 'L'], ['pc', 'P'], ['k', 'K'], ['g', 'G'], ['l', 'L'],
 284 |   ];
 285 |   let pack = '';
 286 |   let remainder = name;
 287 |   const m = name.match(/(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b/i);
 288 |   if (m && m.index !== undefined) {
 289 |     const unitLower = m[2].toLowerCase();
 290 |     const norm = units.find(([u]) => u === unitLower)?.[1] ?? '';
 291 |     let num = m[1];
 292 |     if (num.includes('.')) {
 293 |       num = num.replace(/0+$/, '').replace(/\.$/, '');
 294 |       if (num === '') num = '0';
 295 |     }
 296 |     pack = `${num}${norm}`;
 297 |     remainder = name.slice(0, m.index) + name.slice(m.index + m[0].length);
 298 |   }
 299 |   const words = remainder
 300 |     .split(/[\s-]+/)
 301 |     .map((tok) => tok.replace(/[^A-Za-z]/g, ''))
 302 |     .filter((w) => w.length > 0);
 303 |   let initials: string;
 304 |   if (words.length === 0) initials = 'HK';
 305 |   else if (words.length === 1) initials = words[0].slice(0, 3).toUpperCase();
 306 |   else initials = words.slice(0, 3).map((w) => w[0].toUpperCase()).join('');
 307 |   return `${initials}${pack}-${String(seq).padStart(4, '0')}`;
 308 | }
 309 | 
 310 | export function generateBatchCode(sku: string, batchNum: number): string {
 311 |   return `${sku}-B${String(batchNum).padStart(2, '0')}`;
 312 | }
 313 | 
 314 | // --- b-09: FY-scoped invoice numbering helpers (locked §3.2) ---
 315 | 
 316 | export function normalizeStoredInvoicePrefix(raw: string | undefined): string {
 317 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 318 |   const alnum = t.replace(/[^A-Z0-9]/g, '');
 319 |   const sliced = alnum.slice(0, 5);
 320 |   return sliced === '' ? 'INV' : sliced;
 321 | }
 322 | 
 323 | export function parseInvoicePrefix(raw: string | undefined): string | null {
 324 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 325 |   if (t === '') return 'INV';
 326 |   if (!/^[A-Z0-9]{1,5}$/.test(t)) return null;
 327 |   return t;
 328 | }
 329 | 
 330 | export function fyScopeKeyFromUtcMs(utcMs: number): string {
 331 |   const istMs = utcMs + IST_OFFSET_MS;
 332 |   const d = new Date(istMs);
 333 |   const year = d.getUTCFullYear();
 334 |   const month = d.getUTCMonth(); // 0 = Jan ... 3 = Apr
 335 |   const fyStart = month >= 3 ? year : year - 1; // FY starts April
 336 |   return `${String(fyStart % 100).padStart(2, '0')}-${String((fyStart + 1) % 100).padStart(2, '0')}`;
 337 | }
 338 | 
 339 | export function sequenceCode(seq: number): string {
 340 |   const n = seq - 1;
 341 |   const num = (n % 99) + 1;
 342 |   const pair = Math.floor(n / 99);
 343 |   const c1 = String.fromCharCode('A'.charCodeAt(0) + Math.floor(pair / 26));
 344 |   const c2 = String.fromCharCode('A'.charCodeAt(0) + (pair % 26));
 345 |   return `${c1}${c2}${String(num).padStart(2, '0')}`;
 346 | }
 347 | 
 348 | export function formatInvoiceNo(prefix: string, fyKey: string, seq: number): string {
 349 |   return `${prefix}/${fyKey}/${sequenceCode(seq)}`;
 350 | }
 351 | 
 352 | export interface PosApi {
 353 |   listProducts(): Promise<Result<Product[]>>;
 354 |   addProduct(p: Omit<Product,'id'>): Promise<Result<Product>>;
 355 |   updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>>;
 356 |   getProduct(id: string): Promise<Result<Product | null>>;
 357 |   stockIn(productId: string, qty: number): Promise<Result<Product>>;
 358 |   listCustomers(): Promise<Result<Customer[]>>;
 359 |   addCustomer(input: NewCustomer): Promise<Result<Customer>>;
 360 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>>;
 361 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>>;
 362 |   listCart(): Promise<Result<CartItem[]>>;
 363 |   addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
 364 |   updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>>;
 365 |   removeCartItem(productId: string): Promise<Result<CartItem[]>>;
 366 |   clearCart(): Promise<Result<void>>;
 367 |   listHeldBills(): Promise<Result<HeldBill[]>>;
 368 |   holdBill(label: string, customerId?: string): Promise<Result<HeldBill>>;
 369 |   recallHeldBill(id: string): Promise<Result<HeldBill>>;
 370 |   deleteHeldBill(id: string): Promise<Result<void>>;
 371 |   checkout(input: CheckoutInput): Promise<Result<Invoice>>;
 372 |   listInvoices(): Promise<Result<Invoice[]>>;
 373 |   getInvoice(id: string): Promise<Result<Invoice>>;
 374 |   exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>>;
 375 |   previewBackupFile(archivePath: string): Promise<Result<BackupPreview>>;
 376 |   restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>>;
 377 |   exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>>;
 378 |   exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>>;
 379 |   googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>>;
 380 |   googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>>;
 381 |   googleDriveDisconnect(): Promise<Result<void>>;
 382 |   googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>>;
 383 |   googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>>;
 384 |   googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>>;
 385 |   getInsightsSummary(): Promise<Result<InsightsReport>>;
 386 |   listInsights(): Promise<Result<StockInsight[]>>;
 387 |   getStoreSettings(): Promise<Result<StoreSettings>>;
 388 |   updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>>;
 389 |   bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>>;
 390 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>>;
 391 |   listProductBatches(productId: string): Promise<Result<ProductBatch[]>>;
 392 |   resolveScanCode(code: string): Promise<Result<ScanResolution>>;
 393 |   listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
 394 |   printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
 395 |   printTestReceipt(): Promise<Result<PrintResult>>;
 396 |   listSuppliers(): Promise<Result<Supplier[]>>;
 397 |   addSupplier(input: NewSupplier): Promise<Result<Supplier>>;
 398 |   listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>>;
 399 |   recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>;
 400 |   createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>;
 401 |   listPurchaseOrders(): Promise<Result<PurchaseOrder[]>>;
 402 |   createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>;
 403 |   listDebitNotes(): Promise<Result<DebitNote[]>>;
 404 |   licenseCheck(): Promise<Result<LicenseCheckResult>>;
 405 |   licenseVerify(key: string): Promise<Result<LicenseCheckResult>>;
 406 |   licenseLease(input: LeaseInput): Promise<Result<Lease>>;
 407 |   licenseRefresh(key: string): Promise<Result<LicenseCheckResult>>;
 408 | }
 409 | 
 410 | type PosResult<T> = Result<T>;
 411 | 
 412 | // --- Rust snake_case wire types + explicit snake<->camel mapping (spec D21) ---
 413 | export interface RustStoreSettings {
 414 |   id: string; shop_name: string; upi_id: string | null; phone: string | null;
 415 |   address: string | null; gstin: string | null; updated_at: string;
 416 |   invoice_prefix?: string;
 417 |   printer_type: string; printer_name: string; printer_address: string;
 418 |   paper_width_mm: number; auto_print: boolean;
 419 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 420 |   last_drive_backup_at?: string | null; last_drive_backup_size_bytes?: number | null;
 421 | }
 422 | export interface RustNewStoreSettings {
 423 |   shop_name?: string; upi_id?: string | null; phone?: string | null;
 424 |   address?: string | null; gstin?: string | null;
 425 |   printer_type?: string; printer_name?: string; printer_address?: string;
 426 |   paper_width_mm?: number; auto_print?: boolean;
 427 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 428 |   clear_printer?: boolean; clear_google_account?: boolean;
 429 |   invoice_prefix?: string;
 430 | }
 431 | export interface RustProductBatch {
 432 |   id: string; product_id: string; batch_code: string; cost_price_paise: number;
 433 |   qty_received: number; qty_remaining: number; expiry_date: string | null; created_at: string;
 434 | }
 435 | export interface RustImportProduct {
 436 |   name: string; selling_price_rupees: number; cost_price_rupees: number; stock_qty: number;
 437 |   unit: string; gst_rate_percent: number; barcode: string | null;
 438 | }
 439 | export interface RustImportRowResult {
 440 |   index: number; valid: boolean; product: RustImportProduct | null; error: string | null;
 441 | }
 442 | export interface RustImportResult { imported: number; errors: RustImportRowResult[]; }
 443 | 
 444 | export function toStoreSettings(r: RustStoreSettings): StoreSettings {
 445 |   return {
 446 |     id: r.id,
 447 |     shopName: r.shop_name,
 448 |     upiId: r.upi_id,
 449 |     phone: r.phone,
 450 |     address: r.address,
 451 |     gstin: r.gstin,
 452 |     updatedAt: r.updated_at,
 453 |     invoicePrefix: r.invoice_prefix ?? 'INV',
 454 |     hardware: {
 455 |       printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
 456 |       printerName: r.printer_name ?? '',
 457 |       printerAddress: r.printer_address ?? '',
 458 |       paperWidth: r.paper_width_mm === 80 ? 80 : 58,
 459 |       autoPrint: r.auto_print === true,
 460 |     },
 461 |     roundOffMode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 462 |     round_off_mode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 463 |     googleEmail: r.google_email ?? null,
 464 |     googleRefreshToken: r.google_refresh_token ?? null,
 465 |     googleClientId: r.google_client_id ?? null,
 466 |     lastDriveBackupAt: r.last_drive_backup_at ?? null,
 467 |     lastDriveBackupSizeBytes: r.last_drive_backup_size_bytes ?? null,
 468 |   };
 469 | }
 470 | 
 471 | export function fromNewStoreSettings(ts: UpdateStoreSettingsInput): RustNewStoreSettings {
 472 |   const out: RustNewStoreSettings = {};
 473 |   if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
 474 |   if ('invoicePrefix' in ts && ts.invoicePrefix !== undefined) out.invoice_prefix = ts.invoicePrefix;
 475 |   if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
 476 |   if ('phone' in ts) out.phone = ts.phone ?? null;
 477 |   if ('address' in ts) out.address = ts.address ?? null;
 478 |   if ('gstin' in ts) out.gstin = ts.gstin ?? null;
 479 |   const h = ts.hardware;
 480 |   if (h && 'printerType' in h && h.printerType !== undefined) out.printer_type = h.printerType;
 481 |   if (h && 'printerName' in h && h.printerName !== undefined) out.printer_name = h.printerName;
 482 |   if (h && 'printerAddress' in h && h.printerAddress !== undefined) out.printer_address = h.printerAddress;
 483 |   if (h && 'paperWidth' in h && h.paperWidth !== undefined) out.paper_width_mm = h.paperWidth;
 484 |   if (h && 'autoPrint' in h && h.autoPrint !== undefined) out.auto_print = h.autoPrint;
 485 |   if (ts.roundOffMode !== undefined) out.round_off_mode = ts.roundOffMode;
 486 |   if ('googleEmail' in ts && ts.googleEmail !== undefined) out.google_email = ts.googleEmail ?? null;
 487 |   if ('googleRefreshToken' in ts && ts.googleRefreshToken !== undefined) out.google_refresh_token = ts.googleRefreshToken ?? null;
 488 |   if ('googleClientId' in ts && ts.googleClientId !== undefined) out.google_client_id = ts.googleClientId ?? null;
 489 |   if (ts.clearPrinter !== undefined) out.clear_printer = ts.clearPrinter;
 490 |   if (ts.clearGoogleAccount !== undefined) out.clear_google_account = ts.clearGoogleAccount;
 491 |   return out;
 492 | }
 493 | export function toProductBatch(r: RustProductBatch): ProductBatch {
 494 |   return {
 495 |     id: r.id, productId: r.product_id, batchCode: r.batch_code, costPricePaise: r.cost_price_paise,
 496 |     qtyReceived: r.qty_received, qtyRemaining: r.qty_remaining, expiryDate: r.expiry_date, createdAt: r.created_at,
 497 |   };
 498 | }
 499 | export function fromImportProduct(ts: ImportProduct): RustImportProduct {
 500 |   return {
 501 |     name: ts.name, selling_price_rupees: ts.sellingPriceRupees, cost_price_rupees: ts.costPriceRupees,
 502 |     stock_qty: ts.stockQty, unit: ts.unit, gst_rate_percent: ts.gstRatePercent, barcode: ts.barcode,
 503 |   };
 504 | }
 505 | export function toImportProduct(r: RustImportProduct): ImportProduct {
 506 |   return {
 507 |     name: r.name, sellingPriceRupees: r.selling_price_rupees, costPriceRupees: r.cost_price_rupees,
 508 |     stockQty: r.stock_qty, unit: r.unit as Unit,
 509 |     gstRatePercent: r.gst_rate_percent as ImportProduct['gstRatePercent'], barcode: r.barcode,
 510 |   };
 511 | }
 512 | export function toImportResult(r: RustImportResult): ImportResult {
 513 |   return {
 514 |     imported: r.imported,
 515 |     errors: r.errors.map((e) => ({
 516 |       index: e.index, valid: e.valid,
 517 |       product: e.product ? toImportProduct(e.product) : null, error: e.error,
 518 |     })),
 519 |   };
 520 | }
 521 | 
 522 | function mapResult<T, U>(r: PosResult<T>, f: (v: T) => U): PosResult<U> {
 523 |   return r.ok ? { ok: true, value: f(r.value as T) } : r;
 524 | }
 525 | 
 526 | // --- Extended structs (spec §4.2): Rust snake_case <-> TS camelCase ---
 527 | export interface RustProduct {
 528 |   id: string; name: string; sku: string; unit: Unit;
 529 |   unit_price_paise: number; mrp_paise: number; gst_rate_bps: number;
 530 |   stock_qty: number; low_threshold: number; cost_paise: number;
 531 |   image_path: string | null; barcode: string | null;
 532 |   updated_at: string; device_id: string;
 533 | }
 534 | export interface RustCartItem {
 535 |   product_id: string; qty: number; unit_price_paise: number;
 536 |   batch_id: string | null; cost_price_paise: number | null;
 537 | }
 538 | export interface RustHeldBill {
 539 |   id: string; label: string; items: RustCartItem[]; createdAt: string; customerId?: string;
 540 | }
 541 | export interface RustInvoice {
 542 |   id: string; invoice_no: string; items: RustCartItem[];
 543 |   subtotal_paise: number; gst_paise: number; cgst_paise: number; sgst_paise: number;
 544 |   total_paise: number; round_off_paise: number; discount_paise: number;
 545 |   payment_mode: Invoice['paymentMode']; customer_id?: string; created_at: string;
 546 | }
 547 | 
 548 | export interface RustSupplier {
 549 |   id: string; name: string; phone: string | null; gstin: string | null;
 550 |   credit_balance_paise: number; updated_at: string; device_id: string;
 551 | }
 552 | export interface RustNewSupplier {
 553 |   name: string; phone?: string | null; gstin?: string | null;
 554 | }
 555 | export interface RustSupplierDuesEntry {
 556 |   id: string; supplier_id: string; amount_paise: number;
 557 |   kind: 'charge' | 'payment'; note: string; created_at: string;
 558 | }
 559 | export interface RustNewPurchaseOrderItem {
 560 |   product_id: string; batch_id: string | null; qty: number;
 561 |   cost_price_paise: number; gst_rate_bps: number;
 562 | }
 563 | export interface RustNewPurchaseOrder {
 564 |   supplier_id: string; idempotency_key: string | null;
 565 |   items: RustNewPurchaseOrderItem[];
 566 | }
 567 | export interface RustPurchaseOrder {
 568 |   id: string; supplier_id: string; subtotal_paise: number; gst_paise: number;
 569 |   total_paise: number; idempotency_key: string | null; created_at: string;
 570 | }
 571 | export interface RustNewDebitNoteItem {
 572 |   product_id: string; batch_id: string; qty: number;
 573 |   cost_price_paise: number; gst_rate_bps: number;
 574 | }
 575 | export interface RustNewDebitNote {
 576 |   supplier_id: string; purchase_order_id: string | null;
 577 |   idempotency_key: string | null; items: RustNewDebitNoteItem[];
 578 | }
 579 | export interface RustDebitNote {
 580 |   id: string; supplier_id: string; purchase_order_id: string | null;
 581 |   subtotal_paise: number; gst_paise: number; total_paise: number;
 582 |   idempotency_key: string | null; created_at: string;
 583 | }
 584 | 
 585 | export function toSupplier(r: RustSupplier): Supplier {
 586 |   return {
 587 |     id: r.id, name: r.name, phone: r.phone, gstin: r.gstin,
 588 |     creditBalancePaise: r.credit_balance_paise, updatedAt: r.updated_at, deviceId: r.device_id,
 589 |   };
 590 | }
 591 | export function fromNewSupplier(input: NewSupplier): RustNewSupplier {
 592 |   return { name: input.name, phone: input.phone ?? null, gstin: input.gstin ?? null };
 593 | }
 594 | export function toSupplierDuesEntry(r: RustSupplierDuesEntry): SupplierDuesEntry {
 595 |   return {
 596 |     id: r.id, supplierId: r.supplier_id, amountPaise: r.amount_paise,
 597 |     kind: r.kind, note: r.note, createdAt: r.created_at,
 598 |   };
 599 | }
 600 | export function fromNewPurchaseOrder(input: NewPurchaseOrder): RustNewPurchaseOrder {
 601 |   return {
 602 |     supplier_id: input.supplierId,
 603 |     idempotency_key: input.idempotencyKey ?? null,
 604 |     items: input.items.map((it) => ({
 605 |       product_id: it.productId, batch_id: it.batchId ?? null,
 606 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 607 |     })),
 608 |   };
 609 | }
 610 | export function toPurchaseOrder(r: RustPurchaseOrder): PurchaseOrder {
 611 |   return {
 612 |     id: r.id, supplierId: r.supplier_id, subtotalPaise: r.subtotal_paise,
 613 |     gstPaise: r.gst_paise, totalPaise: r.total_paise,
 614 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 615 |   };
 616 | }
 617 | export function fromNewDebitNote(input: NewDebitNote): RustNewDebitNote {
 618 |   return {
 619 |     supplier_id: input.supplierId,
 620 |     purchase_order_id: input.purchaseOrderId ?? null,
 621 |     idempotency_key: input.idempotencyKey ?? null,
 622 |     items: input.items.map((it) => ({
 623 |       product_id: it.productId, batch_id: it.batchId,
 624 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 625 |     })),
 626 |   };
 627 | }
 628 | export function toDebitNote(r: RustDebitNote): DebitNote {
 629 |   return {
 630 |     id: r.id, supplierId: r.supplier_id, purchaseOrderId: r.purchase_order_id,
 631 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise, totalPaise: r.total_paise,
 632 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 633 |   };
 634 | }
 635 | 
 636 | export function toProduct(r: RustProduct): Product {
 637 |   return {
 638 |     id: r.id, name: r.name, sku: r.sku, unit: r.unit,
 639 |     unitPricePaise: r.unit_price_paise, mrpPaise: r.mrp_paise,
 640 |     gstRateBps: r.gst_rate_bps as Product['gstRateBps'],
 641 |     stockQty: r.stock_qty, lowThreshold: r.low_threshold, costPaise: r.cost_paise,
 642 |     imagePath: r.image_path, barcode: r.barcode,
 643 |   };
 644 | }
 645 | export function fromNewProduct(p: Omit<Product, 'id'>) {
 646 |   return {
 647 |     name: p.name, sku: p.sku, unit: p.unit,
 648 |     unit_price_paise: p.unitPricePaise, mrp_paise: p.mrpPaise, gst_rate_bps: p.gstRateBps,
 649 |     stock_qty: p.stockQty, low_threshold: p.lowThreshold, cost_paise: p.costPaise,
 650 |     barcode: p.barcode && p.barcode.trim() !== '' ? p.barcode.trim() : null,
 651 |   };
 652 | }
 653 | export function fromProductPatch(patch: Partial<Product>) {
 654 |   const out: Record<string, unknown> = {};
 655 |   if (patch.name !== undefined) out.name = patch.name;
 656 |   if (patch.sku !== undefined) out.sku = patch.sku;
 657 |   if (patch.unit !== undefined) out.unit = patch.unit;
 658 |   if (patch.unitPricePaise !== undefined) out.unit_price_paise = patch.unitPricePaise;
 659 |   if (patch.mrpPaise !== undefined) out.mrp_paise = patch.mrpPaise;
 660 |   if (patch.gstRateBps !== undefined) out.gst_rate_bps = patch.gstRateBps;
 661 |   if (patch.stockQty !== undefined) out.stock_qty = patch.stockQty;
 662 |   if (patch.lowThreshold !== undefined) out.low_threshold = patch.lowThreshold;
 663 |   if (patch.costPaise !== undefined) out.cost_paise = patch.costPaise;
 664 |   if (patch.barcode !== undefined) out.barcode = patch.barcode;
 665 |   if (patch.imagePath !== undefined) out.image_path = patch.imagePath;
 666 |   return out;
 667 | }
 668 | export function toCartItem(r: RustCartItem): CartItem {
 669 |   return {
 670 |     productId: r.product_id, qty: r.qty, unitPricePaise: r.unit_price_paise,
 671 |     batchId: r.batch_id, costPricePaise: r.cost_price_paise,
 672 |   };
 673 | }
 674 | export function toHeldBill(r: RustHeldBill): HeldBill {
 675 |   return {
 676 |     id: r.id, label: r.label, items: r.items.map(toCartItem), createdAt: r.createdAt,
 677 |     ...(r.customerId ? { customerId: r.customerId } : {}),
 678 |   };
 679 | }
 680 | export function toInvoice(r: RustInvoice): Invoice {
 681 |   return {
 682 |     id: r.id, invoiceNo: r.invoice_no, items: r.items.map(toCartItem),
 683 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise,
 684 |     cgstPaise: r.cgst_paise, sgstPaise: r.sgst_paise, totalPaise: r.total_paise,
 685 |     roundOffPaise: r.round_off_paise, discountPaise: r.discount_paise,
 686 |     paymentMode: r.payment_mode,
 687 |     ...(r.customer_id ? { customerId: r.customer_id } : {}),
 688 |     createdAt: r.created_at,
 689 |   };
 690 | }
 691 | 
 692 | type RustBackupArtifact = { path: string; file_name: string; size_bytes: number; sha256: string; created_at: string };
 693 | type RustBackupPreview = { valid: boolean; magic_ok: boolean; sha256_ok: boolean; invoice_count: number; product_count: number; shop_name: string | null };
 694 | type RustRestoreResult = { restored: boolean; invoice_count: number; product_count: number; settings_restored: boolean };
 695 | type RustReportArtifact = { path: string; file_name: string; mime_type: string; record_count: number };
 696 | type RustGoogleDriveStatus = { connected: boolean; email: string | null; last_backup_at: string | null; last_backup_size_bytes: number | null };
 697 | type RustGoogleDriveBackupInfo = { file_id: string; file_name: string; size_bytes: number; created_at: string };
 698 | type RustInsightsReport = { items: StockInsight[]; expected_revenue_paise: number; collected_revenue_paise: number; total_discount_paise: number; discount_rate_bps: number; net_margin_after_discount_paise: number };
 699 | 
 700 | function toBackupArtifact(r: RustBackupArtifact): BackupArtifact { return { ...r, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 701 | function toBackupPreview(r: RustBackupPreview): BackupPreview { return { ...r, magicOk: r.magic_ok, sha256Ok: r.sha256_ok, invoiceCount: r.invoice_count, productCount: r.product_count, shopName: r.shop_name }; }
 702 | function toRestoreResult(r: RustRestoreResult): RestoreResult { return { ...r, invoiceCount: r.invoice_count, productCount: r.product_count, settingsRestored: r.settings_restored }; }
 703 | function toReportArtifact(r: RustReportArtifact): ReportArtifact { return { ...r, fileName: r.file_name, mimeType: r.mime_type, recordCount: r.record_count }; }
 704 | function toGoogleDriveStatus(r: RustGoogleDriveStatus): GoogleDriveStatus { return { ...r, lastBackupAt: r.last_backup_at, lastBackupSizeBytes: r.last_backup_size_bytes }; }
 705 | function toGoogleDriveBackupInfo(r: RustGoogleDriveBackupInfo): GoogleDriveBackupInfo { return { ...r, fileId: r.file_id, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 706 | function toInsightsReport(r: RustInsightsReport): InsightsReport { return { ...r, expectedRevenuePaise: r.expected_revenue_paise, collectedRevenuePaise: r.collected_revenue_paise, totalDiscountPaise: r.total_discount_paise, discountRateBps: r.discount_rate_bps, netMarginAfterDiscountPaise: r.net_margin_after_discount_paise }; }
 707 | 
 708 | // --- b-10 Rust license wire mapping ---
 709 | type RustLease = { id?: string; license_key: string; last_seen: string; expires_at: string };
 710 | type RustLicenseCheckOutput = { status: string; error_code?: string | null; message: string };
 711 | 
 712 | function toLicenseCheckResult(r: RustLicenseCheckOutput): LicenseCheckResult {
 713 |   const statuses: readonly LicenseStatus[] = ['valid', 'expired', 'missing', 'clock_rollback'];
 714 |   const status = (statuses.includes(r.status as LicenseStatus) ? r.status : 'missing') as LicenseStatus;
 715 |   const codes = [LICENSE_EXPIRED, ENTITLEMENT_REQUIRED, CLOCK_ROLLBACK] as const;
 716 |   const errorCode = (codes as readonly string[]).includes(r.error_code ?? '') ? (r.error_code as LicenseCheckResult['errorCode']) : undefined;
 717 |   return { status, ...(errorCode ? { errorCode } : {}), message: r.message };
 718 | }
 719 | function toLease(r: RustLease): Lease {
 720 |   return { license_key: r.license_key, last_seen: r.last_seen, expires_at: r.expires_at };
 721 | }
 722 | 
 723 | export class TauriPosApi implements PosApi {
 724 |   constructor(private readonly invokeCommand: typeof invoke = invoke) {}
 725 | 
 726 |   async listProducts(): Promise<Result<Product[]>> { const r = await this.invokeCommand<PosResult<RustProduct[]>>('product_list', {}); return mapResult(r, (rows) => rows.map(toProduct)); }
 727 |   async addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_add', { p: fromNewProduct(p) }); return mapResult(r, toProduct); }
 728 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_update', { id, patch: fromProductPatch(patch) }); return mapResult(r, toProduct); }
 729 |   async getProduct(id: string): Promise<Result<Product | null>> { const r = await this.invokeCommand<PosResult<RustProduct | null>>('product_get', { id }); return mapResult(r, (v) => (v ? toProduct(v) : null)); }
 730 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('stock_in', { productId, qty }); return mapResult(r, toProduct); }
 731 |   listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
 732 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> { return this.invokeCommand<PosResult<Customer>>('customer_add', { input }); }
 733 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
 734 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
 735 |   async listCart(): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_list', {}); return mapResult(r, (rows) => rows.map(toCartItem)); }
 736 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_add', { productId, qty, batchId: batchId ?? null }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 737 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_update', { productId, qty }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 738 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_remove', { productId }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 739 |   clearCart(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('cart_clear', {}); }
 740 |   async listHeldBills(): Promise<Result<HeldBill[]>> { const r = await this.invokeCommand<PosResult<RustHeldBill[]>>('held_bill_list', {}); return mapResult(r, (rows) => rows.map(toHeldBill)); }
 741 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); return mapResult(r, toHeldBill); }
 742 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_recall', { id }); return mapResult(r, toHeldBill); }
 743 |   deleteHeldBill(id: string): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('held_bill_delete', { id }); }
 744 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('checkout', { input }); return mapResult(r, toInvoice); }
 745 |   listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
 746 |   private readStoredMaxHeldBills(): number {
 747 |     const raw = storageGet(TAURI_MAX_HELD_BILLS_KEY);
 748 |     const n = raw === null ? NaN : Number(raw);
 749 |     return Number.isInteger(n) && n >= 1 && n <= 10 ? n : 3;
 750 |   }
 751 |   private storeMaxHeldBills(v: number): void {
 752 |     storageSet(TAURI_MAX_HELD_BILLS_KEY, String(v));
 753 |   }
 754 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
 755 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_get', {});
 756 |     return mapResult(r, (s) => {
 757 |       const out = toStoreSettings(s);
 758 |       const maxHeldBills = this.readStoredMaxHeldBills();
 759 |       return { ...out, maxHeldBills, max_held_bills: maxHeldBills };
 760 |     });
 761 |   }
 762 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
 763 |     const rawMaxHeld = input.maxHeldBills !== undefined ? input.maxHeldBills : input.max_held_bills;
 764 |     if (rawMaxHeld !== undefined && (!Number.isInteger(rawMaxHeld) || rawMaxHeld < 1 || rawMaxHeld > 10)) {
 765 |       return { ok: false, error: { code: 'invalid_amount', message: 'maxHeldBills must be an integer between 1 and 10' } };
 766 |     }
 767 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_update', { input: fromNewStoreSettings(input) });
 768 |     return mapResult(r, (s) => {
 769 |       const out = toStoreSettings(s);
 770 |       if (rawMaxHeld !== undefined) this.storeMaxHeldBills(rawMaxHeld);
 771 |       const maxHeldBills = rawMaxHeld !== undefined ? rawMaxHeld : this.readStoredMaxHeldBills();
 772 |       return { ...out, maxHeldBills, max_held_bills: maxHeldBills };
 773 |     });
 774 |   }
 775 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
 776 |     const r = await this.invokeCommand<PosResult<RustImportResult>>('bulk_import_products', { items: items.map(fromImportProduct) });
 777 |     return mapResult(r, toImportResult);
 778 |   }
 779 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
 780 |     return this.invokeCommand<PosResult<string>>('save_product_image', { productId, base64Webp });
 781 |   }
 782 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
 783 |     const r = await this.invokeCommand<PosResult<RustProductBatch[]>>('list_product_batches', { productId });
 784 |     return mapResult(r, (rows) => rows.map(toProductBatch));
 785 |   }
 786 |   // Rust wire is already camelCase fields + "type" tag, matching TS ScanResolution 1:1.
 787 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
 788 |     const r = await this.invokeCommand<PosResult<ScanResolution>>('resolve_scan_code', { code });
 789 |     return r;
 790 |   }
 791 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
 792 |     const r = await this.invokeCommand<PosResult<PrinterInfo[]>>('list_printers', {});
 793 |     return r;
 794 |   }
 795 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
 796 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_receipt', { invoiceId });
 797 |     return r;
 798 |   }
 799 |   async printTestReceipt(): Promise<Result<PrintResult>> {
 800 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_test_receipt', {});
 801 |     return r;
 802 |   }
 803 |   async listInvoices(): Promise<Result<Invoice[]>> { const r = await this.invokeCommand<PosResult<RustInvoice[]>>('invoice_list', {}); return mapResult(r, (rows) => rows.map(toInvoice)); }
 804 |   async getInvoice(id: string): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('invoice_get', { id }); return mapResult(r, toInvoice); }
 805 |   private async resolveDir(explicit?: string): Promise<string> {
 806 |     if (explicit && explicit.trim() !== '') return explicit;
 807 |     try { return await appCacheDir(); } catch { return ''; }
 808 |   }
 809 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> { const r = await this.invokeCommand<PosResult<RustBackupArtifact>>('export_backup_file_cmd', { destDir: await this.resolveDir(destDir) }); return mapResult(r, toBackupArtifact); }
 810 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> { const r = await this.invokeCommand<PosResult<RustBackupPreview>>('preview_backup_file_cmd', { archivePath }); return mapResult(r, toBackupPreview); }
 811 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('restore_backup_file_cmd', { archivePath }); return mapResult(r, toRestoreResult); }
 812 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_gst_report_csv_cmd', { yearMonth, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 813 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_khata_statement_csv_cmd', { customerId: customerId ?? null, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 814 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
 815 |     if (!clientId || clientId.trim() === '') return { ok: false, error: { code: 'invalid_amount', message: 'Google Drive Client ID not configured' } };
 816 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_connect_cmd', { clientId }); return mapResult(r, toGoogleDriveStatus);
 817 |   }
 818 |   async googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
 819 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_complete_code_cmd', { code, clientId: clientId ?? null, codeVerifier: codeVerifier ?? null, redirectUri: redirectUri ?? null }); return mapResult(r, toGoogleDriveStatus);
 820 |   }
 821 |   async googleDriveDisconnect(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('google_drive_disconnect_cmd', {}); }
 822 |   async googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo>>('google_drive_backup_now_cmd', { cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toGoogleDriveBackupInfo); }
 823 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo[]>>('google_drive_list_backups_cmd', {}); return mapResult(r, (rows) => rows.map(toGoogleDriveBackupInfo)); }
 824 |   async googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('google_drive_restore_cmd', { fileId, cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toRestoreResult); }
 825 |   async getInsightsSummary(): Promise<Result<InsightsReport>> { const r = await this.invokeCommand<PosResult<RustInsightsReport>>('insights_summary', {}); return mapResult(r, toInsightsReport); }
 826 |   async listSuppliers(): Promise<Result<Supplier[]>> { const r = await this.invokeCommand<PosResult<RustSupplier[]>>('supplier_list', {}); return mapResult(r, (rows) => rows.map(toSupplier)); }
 827 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> { const r = await this.invokeCommand<PosResult<RustSupplier>>('supplier_add', { input: fromNewSupplier(input) }); return mapResult(r, toSupplier); }
 828 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry[]>>('supplier_dues_list', { supplierId }); return mapResult(r, (rows) => rows.map(toSupplierDuesEntry)); }
 829 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry>>('supplier_payment_record', { supplierId, amountPaise, note: note ?? null }); return mapResult(r, toSupplierDuesEntry); }
 830 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder>>('purchase_order_create', { input: fromNewPurchaseOrder(input) }); return mapResult(r, toPurchaseOrder); }
 831 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder[]>>('purchase_order_list', {}); return mapResult(r, (rows) => rows.map(toPurchaseOrder)); }
 832 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> { const r = await this.invokeCommand<PosResult<RustDebitNote>>('debit_note_create', { input: fromNewDebitNote(input) }); return mapResult(r, toDebitNote); }
 833 |   async listDebitNotes(): Promise<Result<DebitNote[]>> { const r = await this.invokeCommand<PosResult<RustDebitNote[]>>('debit_note_list', {}); return mapResult(r, (rows) => rows.map(toDebitNote)); }
 834 |   async licenseCheck(): Promise<Result<LicenseCheckResult>> {
 835 |     const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_check', {});
 836 |     return mapResult(r, toLicenseCheckResult);
 837 |   }
 838 |   async licenseVerify(key: string): Promise<Result<LicenseCheckResult>> {
 839 |     const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_verify', { input: { key } });
 840 |     return mapResult(r, toLicenseCheckResult);
 841 |   }
 842 |   async licenseLease(input: LeaseInput): Promise<Result<Lease>> {
 843 |     const r = await this.invokeCommand<PosResult<RustLease>>('license_lease', { input: { license_key: input.license_key } });
 844 |     return mapResult(r, toLease);
 845 |   }
 846 |   async licenseRefresh(key: string): Promise<Result<LicenseCheckResult>> {
 847 |     const r = await this.invokeCommand<PosResult<RustLicenseCheckOutput>>('license_refresh', { input: { key } });
 848 |     return mapResult(r, toLicenseCheckResult);
 849 |   }
 850 | }
 851 | 
 852 | // MockPosApi when VITE_POS_MODE=mock, else TauriPosApi
 853 | export function getPosApi(): PosApi {
 854 |   const mode = (import.meta as unknown as { env?: { VITE_POS_MODE?: string } }).env?.VITE_POS_MODE;
 855 |   return mode === 'mock' ? new MockPosApi() : new TauriPosApi();
 856 | }
 857 | 
 858 | export interface InvoiceTotals {
 859 |   subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
 860 |   totalPaise: number; discountPaise: number; roundOffPaise: number;
 861 | }
 862 | 
 863 | export function previewInvoiceTotals(
 864 |   items: CartItem[], products: Product[], discountPaise = 0, roundOffPaise = 0, roundOffMode?: RoundOffMode,
 865 | ): InvoiceTotals {
 866 |   let subtotalPaise = 0; let gstPaise = 0;
 867 |   for (const item of items) {
 868 |     const product = products.find((p) => p.id === item.productId);
 869 |     const gross = lineGrossPaise(item);
 870 |     subtotalPaise += gross;
 871 |     gstPaise += lineGstPaiseFor(gross, product ? product.gstRateBps : 0);
 872 |   }
 873 |   const cgstPaise = Math.floor(gstPaise / 2);
 874 |   const sgstPaise = gstPaise - cgstPaise;
 875 |   let effectiveRoundOffPaise = roundOffPaise;
 876 |   if (roundOffMode === 'customer' || roundOffMode === 'shop') {
 877 |     const net = subtotalPaise - discountPaise;
 878 |     const rem = ((net % 100) + 100) % 100;
 879 |     effectiveRoundOffPaise = roundOffMode === 'customer' ? (rem === 0 ? 0 : -rem) : (rem === 0 ? 0 : 100 - rem);
 880 |   }
 881 |   const totalPaise = Math.max(0, subtotalPaise - discountPaise + effectiveRoundOffPaise);
 882 |   return { subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, discountPaise, roundOffPaise: effectiveRoundOffPaise };
 883 | }
 884 | 
 885 | const STORAGE_KEY = 'hal-khata-pos-v1';
 886 | const memoryStore: Record<string, string> = {};
 887 | 
 888 | function storageGet(key: string): string | null {
 889 |   try {
 890 |     if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
 891 |   } catch { /* fall through */ }
 892 |   return memoryStore[key] ?? null;
 893 | }
 894 | function storageSet(key: string, value: string): void {
 895 |   memoryStore[key] = value;
 896 |   try {
 897 |     if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
 898 |   } catch { /* in-memory fallback retained */ }
 899 | }
 900 | 
 901 | interface MockKhataEntry extends KhataEntry {
 902 |   invoiceId?: string;
 903 | }
 904 | 
 905 | interface MockState {
 906 |   products: Product[]; customers: Customer[]; khata: MockKhataEntry[];
 907 |   cart: CartItem[]; heldBills: HeldBill[]; invoices: Invoice[];
 908 |   batches: ProductBatch[];
 909 |   storeSettings: StoreSettings;
 910 |   invoiceSequences: Record<string, number>;
 911 |   backupBlob?: string;
 912 |   backupPath?: string;
 913 |   googleBackups?: GoogleDriveBackupInfo[];
 914 |   lastReportCsv?: string;
 915 |   suppliers?: Supplier[];
 916 |   supplierDues?: SupplierDuesEntry[];
 917 |   purchaseOrders?: PurchaseOrder[];
 918 |   debitNotes?: DebitNote[];
 919 |   idempotencyKeys?: Array<{ domain: 'purchase_order' | 'debit_note'; key: string; payloadHash: string; referenceId: string }>;
 920 |   licenseKey?: string;
 921 |   license?: LicenseKey;
 922 |   lease?: Lease;
 923 | }
 924 | 
 925 | // b-09: parseInvoicePrefix and normalizeStoredInvoicePrefix are exported above (§3.2).
 926 | 
 927 | function defaultStoreSettings(): StoreSettings {
 928 |   return {
 929 |     id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
 930 |     updatedAt: new Date().toISOString(),
 931 |     invoicePrefix: 'INV',
 932 |     hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
 933 |     roundOffMode: 'customer', round_off_mode: 'customer',
 934 |     maxHeldBills: 3, max_held_bills: 3,
 935 |     googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
 936 |   };
 937 | }
 938 | const MOCK_PRINTERS: PrinterInfo[] = [
 939 |   { id: 'mock-bt-1', name: 'RPP02N (Mock)', type: 'bluetooth', address: '00:11:22:33:44:55', paperWidth: 58 },
 940 |   { id: 'mock-usb-1', name: 'USB Printer (Mock)', type: 'usb', address: '/dev/ttyUSB0', paperWidth: 80 },
 941 | ];
 942 | 
 943 | function normalizeState(raw: MockState): MockState {
 944 |   const state: MockState = {
 945 |     products: Array.isArray(raw.products) ? raw.products : [],
 946 |     customers: Array.isArray(raw.customers) ? raw.customers : [],
 947 |     khata: Array.isArray(raw.khata) ? raw.khata : [],
 948 |     cart: Array.isArray(raw.cart) ? raw.cart : [],
 949 |     heldBills: Array.isArray(raw.heldBills) ? raw.heldBills : [],
 950 |     invoices: Array.isArray(raw.invoices) ? raw.invoices : [],
 951 |     batches: Array.isArray(raw.batches) ? raw.batches : [],
 952 |     storeSettings: raw.storeSettings ?? defaultStoreSettings(),
 953 |     invoiceSequences: typeof raw.invoiceSequences === 'object' && raw.invoiceSequences !== null ? raw.invoiceSequences : {},
 954 |     backupBlob: raw.backupBlob, backupPath: raw.backupPath,
 955 |     googleBackups: Array.isArray(raw.googleBackups) ? raw.googleBackups : [],
 956 |     lastReportCsv: raw.lastReportCsv,
 957 |     suppliers: Array.isArray(raw.suppliers) ? raw.suppliers : [],
 958 |     supplierDues: Array.isArray(raw.supplierDues) ? raw.supplierDues : [],
 959 |     purchaseOrders: Array.isArray(raw.purchaseOrders) ? raw.purchaseOrders : [],
 960 |     debitNotes: Array.isArray(raw.debitNotes) ? raw.debitNotes : [],
 961 |     idempotencyKeys: Array.isArray(raw.idempotencyKeys) ? raw.idempotencyKeys : [],
 962 |     licenseKey: (() => {
 963 |       const ls = (raw as { licenseState?: { licenseKey?: string; license?: LicenseKey; lease?: Lease } }).licenseState;
 964 |       if (typeof raw.licenseKey === 'string') return raw.licenseKey;
 965 |       if (typeof ls?.licenseKey === 'string') return ls.licenseKey;
 966 |       if (raw.license && typeof raw.license.key === 'string') return raw.license.key;
 967 |       if (ls?.license && typeof ls.license.key === 'string') return ls.license.key;
 968 |       return undefined;
 969 |     })(),
 970 |     license: (() => {
 971 |       const ls = (raw as { licenseState?: { license?: LicenseKey } }).licenseState;
 972 |       const cand = raw.license ?? ls?.license;
 973 |       if (cand && typeof cand === 'object' && typeof cand.key === 'string' && typeof cand.issued_at === 'string' && typeof cand.expires_at === 'string' && typeof cand.plan === 'string' && typeof cand.signature === 'string') {
 974 |         return { key: cand.key, issued_at: cand.issued_at, expires_at: cand.expires_at, plan: cand.plan, signature: cand.signature };
 975 |       }
 976 |       return undefined;
 977 |     })(),
 978 |     lease: (() => {
 979 |       const ls = (raw as { licenseState?: { lease?: Lease } }).licenseState;
 980 |       const cand = raw.lease ?? ls?.lease;
 981 |       if (cand && typeof cand === 'object' && typeof cand.license_key === 'string' && typeof cand.last_seen === 'string' && typeof cand.expires_at === 'string') {
 982 |         return { license_key: cand.license_key, last_seen: cand.last_seen, expires_at: cand.expires_at };
 983 |       }
 984 |       return undefined;
 985 |     })(),
 986 |   };
 987 |   // b-09: migrate legacy invoiceSeq into per-FY sequence map (keyed by current FY)
 988 |   const legacySeq = (raw as { invoiceSeq?: number }).invoiceSeq;
 989 |   if (typeof legacySeq === 'number' && legacySeq > 0) {
 990 |     state.invoiceSequences[fyScopeKeyFromUtcMs(Date.now())] = legacySeq;
 991 |   }
 992 |   { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
 993 |     if (hw.paperWidth !== 80) hw.paperWidth = 58;
 994 |     if (!['none', 'bluetooth', 'usb'].includes(hw.printerType)) hw.printerType = 'none';
 995 |     state.storeSettings = { ...defaultStoreSettings(), ...state.storeSettings, invoicePrefix: normalizeStoredInvoicePrefix(state.storeSettings.invoicePrefix), hardware: hw };
 996 |     if (!['customer','shop','off'].includes(state.storeSettings.roundOffMode as string)) state.storeSettings = { ...state.storeSettings, roundOffMode: 'customer', round_off_mode: 'customer' };
 997 |     state.storeSettings = { ...state.storeSettings, round_off_mode: state.storeSettings.roundOffMode, googleEmail: state.storeSettings.googleEmail ?? null, googleRefreshToken: state.storeSettings.googleRefreshToken ?? null, googleClientId: state.storeSettings.googleClientId ?? null, lastDriveBackupAt: state.storeSettings.lastDriveBackupAt ?? null, lastDriveBackupSizeBytes: state.storeSettings.lastDriveBackupSizeBytes ?? null };
 998 |     const rawMaxHeld = state.storeSettings.maxHeldBills ?? state.storeSettings.max_held_bills;
 999 |     const maxHeld = typeof rawMaxHeld === 'number' && Number.isInteger(rawMaxHeld) && rawMaxHeld >= 1 && rawMaxHeld <= 10 ? rawMaxHeld : 3;
1000 |     state.storeSettings = { ...state.storeSettings, maxHeldBills: maxHeld, max_held_bills: maxHeld }; }
1001 |   for (const p of state.products) {
1002 |     p.imagePath = p.imagePath ?? null;
1003 |     p.barcode = normalizeBarcode(p.barcode);
1004 |   }
1005 |   for (const item of state.cart) {
1006 |     item.batchId = item.batchId ?? null;
1007 |     item.costPricePaise = item.costPricePaise ?? null;
1008 |   }
1009 |   for (const inv of state.invoices) {
1010 |     inv.invoiceNo = inv.invoiceNo ?? 'INV-0001';
1011 |     for (const item of inv.items ?? []) {
1012 |       item.batchId = item.batchId ?? null;
1013 |       item.costPricePaise = item.costPricePaise ?? null;
1014 |     }
1015 |   }
1016 |   for (const b of state.heldBills) {
1017 |     for (const item of b.items ?? []) {
1018 |       item.batchId = item.batchId ?? null;
1019 |       item.costPricePaise = item.costPricePaise ?? null;
1020 |     }
1021 |   }
1022 |   // b-09: backfill legacy khata charge entries whose note is 'Invoice <uuid>'
1023 |   // matching an invoice id -> readable note 'Invoice <invoiceNo>'
1024 |   const invById = new Map(state.invoices.map((i) => [i.id, i.invoiceNo]));
1025 |   for (const k of state.khata) {
1026 |     if (k.kind !== 'charge') continue;
1027 |     const m = k.note.match(/^Invoice (.+)$/);
1028 |     if (m && invById.has(m[1])) {
1029 |       k.note = `Invoice ${invById.get(m[1])}`;
1030 |       (k as MockKhataEntry).invoiceId = m[1];
1031 |     }
1032 |   }
1033 |   return state;
1034 | }
1035 | 
1036 | function uid(prefix: string): string {
1037 |   const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto
1038 |     ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
1039 |   return `${prefix}-${rand}`;
1040 | }
1041 | 
1042 | function seedState(): MockState {
1043 |   const P = (n: number, name: string, sku: string, unit: Unit, price: number, mrp: number,
1044 |     gst: Product['gstRateBps'], stock: number, low: number, cost: number, barcode: string | null = null): Product =>
1045 |     ({ id: `p-${n}`, name, sku, unit, unitPricePaise: price, mrpPaise: mrp, gstRateBps: gst, stockQty: stock, lowThreshold: low, costPaise: cost, imagePath: null, barcode });
1046 |   const products: Product[] = [
1047 |     P(1, 'Aashirvaad Atta 10kg', 'SKU-001', 'pcs', 48500, 52000, 0, 40, 10, 42000),
1048 |     P(2, 'Tata Salt 1kg', 'SKU-002', 'pcs', 2800, 3000, 0, 120, 20, 2400, '890100100001'),
1049 |     P(3, 'Basmati Rice 5kg', 'SKU-003', 'pcs', 64900, 69900, 0, 25, 8, 56000),
1050 |     P(4, 'Toor Dal 1kg', 'SKU-004', 'pcs', 14900, 16500, 0, 3, 10, 12500),
1051 |     P(5, 'Amul Taaza Milk 1ltr', 'SKU-005', 'ltr', 6600, 6600, 0, 0, 12, 6000),
1052 |     P(6, 'Sugar 1kg', 'SKU-006', 'pcs', 4300, 4500, 0, 80, 15, 3800),
1053 |     P(7, 'Sunflower Oil 1ltr', 'SKU-007', 'ltr', 13500, 14500, 1200, 30, 10, 11500),
1054 |     P(8, 'Parle-G Biscuits', 'SKU-008', 'pcs', 2500, 2500, 1200, 200, 40, 2100),
1055 |     P(9, 'Maggi Noodles 12-pack', 'SKU-009', 'pcs', 16800, 18000, 1200, 45, 12, 14500),
1056 |     P(10, 'Coca-Cola 750ml', 'SKU-010', 'pcs', 4000, 4000, 2800, 60, 15, 3300),
1057 |     P(11, 'Wheat Flour (loose)', 'SKU-011', 'kg', 4200, 4500, 0, 2, 20, 3600),
1058 |     P(12, 'Onion', 'SKU-012', 'kg', 3500, 4000, 0, 50, 10, 2800),
1059 |     P(13, 'Tomato', 'SKU-013', 'kg', 4000, 4500, 0, 35, 10, 3000),
1060 |     P(14, 'Potato', 'SKU-014', 'kg', 3000, 3200, 0, 5, 15, 2400),
1061 |     P(15, 'Tea Powder 250g', 'SKU-015', 'pcs', 14000, 15000, 500, 28, 8, 11800),
1062 |     P(16, 'Coffee Powder 100g', 'SKU-016', 'pcs', 9500, 10000, 1200, 18, 6, 8000),
1063 |     P(17, 'Surf Excel 1kg', 'SKU-017', 'pcs', 11500, 12000, 1800, 22, 8, 9800),
1064 |     P(18, 'Vim Bar', 'SKU-018', 'pcs', 3500, 3800, 1800, 70, 20, 2900),
1065 |     P(19, 'Colgate 150g', 'SKU-019', 'pcs', 10500, 11000, 1800, 26, 10, 8800),
1066 |     P(20, 'Dove Soap', 'SKU-020', 'pcs', 4500, 4500, 1800, 8, 12, 3800),
1067 |     P(21, 'Jeera 100g', 'SKU-021', 'pcs', 8500, 9000, 500, 15, 5, 7000),
1068 |     P(22, 'Chilli Powder 100g', 'SKU-022', 'pcs', 6000, 6500, 500, 1, 6, 5000),
1069 |     P(23, 'Groundnut Oil 1ltr', 'SKU-023', 'ltr', 18500, 19500, 1200, 14, 6, 16000),
1070 |     P(24, 'Notebook A4', 'SKU-024', 'pcs', 9000, 10000, 1200, 33, 10, 7500),
1071 |     P(25, 'Refined Flour (Maida)', 'SKU-025', 'kg', 3800, 4000, 0, 44, 12, 3200),
1072 |   ];
1073 |   const customers: Customer[] = [
1074 |     { id: 'c-1', name: 'Ramesh Gupta', phone: '9812345670', creditBalancePaise: 245000 },
1075 |     { id: 'c-2', name: 'Sunita Devi', phone: '9823456701', creditBalancePaise: 0 },
1076 |     { id: 'c-3', name: 'Imran Sheikh', phone: '9834567012', creditBalancePaise: 125050 },
1077 |     { id: 'c-4', name: 'Priya Nair', phone: '9845670123', creditBalancePaise: -50000 },
1078 |     { id: 'c-5', name: 'Arjun Patel', phone: '9856701234', creditBalancePaise: 80000 },
1079 |   ];
1080 |   const now = new Date().toISOString();
1081 |   const khata: KhataEntry[] = [
1082 |     { id: 'k-1', customerId: 'c-1', amountPaise: 245000, kind: 'charge', note: 'Opening balance', createdAt: now },
1083 |     { id: 'k-3', customerId: 'c-3', amountPaise: 125050, kind: 'charge', note: 'Opening balance', createdAt: now },
1084 |     { id: 'k-5', customerId: 'c-5', amountPaise: 80000, kind: 'charge', note: 'Opening balance', createdAt: now },
1085 |     { id: 'k-4', customerId: 'c-4', amountPaise: 50000, kind: 'payment', note: 'Advance payment', createdAt: now },
1086 |   ];
1087 |   const batches: ProductBatch[] = products
1088 |     .filter((p) => p.stockQty > 0)
1089 |     .map((p) => ({
1090 |       id: `b-${p.id}-1`, productId: p.id, batchCode: `${p.sku}-B01`,
1091 |       costPricePaise: p.costPaise, qtyReceived: p.stockQty, qtyRemaining: p.stockQty,
1092 |       expiryDate: null, createdAt: now,
1093 |     }));
1094 |   return {
1095 |     products, customers, khata, cart: [], heldBills: [], invoices: [],
1096 |     batches, storeSettings: defaultStoreSettings(), invoiceSequences: {}, googleBackups: [],
1097 |   };
1098 | }
1099 | 
1100 | // Internal post-calculation invariant (Decision D1): fail-fast on states
1101 | // unreachable from validated input; never a boundary Result error.
1102 | function assertInvariant(condition: boolean, message: string): asserts condition {
1103 |   if (!condition) throw new Error(`Internal invariant violated: ${message}`);
1104 | }
1105 | 
1106 | const ok = <T>(value: T): Result<T> => ({ ok: true, value });
1107 | const err = <T>(code: PosApiErrorCode, message: string): Result<T> => ({ ok: false, error: { code, message } });
1108 | 
1109 | function validateQty(qty: number, unit?: Unit): { code: PosApiErrorCode; message: string } | null {
1110 |   if (!Number.isFinite(qty) || qty <= 0) return { code: 'invalid_qty', message: 'Qty must be finite and greater than 0' };
1111 |   if (unit === 'pcs' && !Number.isInteger(qty)) return { code: 'invalid_qty', message: 'Qty must be an integer for pcs items' };
1112 |   return null;
1113 | }
1114 | function validatePaiseFields(fields: Array<[string, number | undefined]>): { code: PosApiErrorCode; message: string } | null {
1115 |   for (const [name, val] of fields) {
1116 |     if (val !== undefined && !Number.isSafeInteger(val)) return { code: 'invalid_amount', message: `${name} must be a safe integer (paise)` };
1117 |     if (val !== undefined && val < 0) return { code: 'invalid_amount', message: `${name} must not be negative` };
1118 |   }
1119 |   return null;
1120 | }
1121 | function clone<T>(v: T): T { return JSON.parse(JSON.stringify(v)) as T; }
1122 | 
1123 | // Barcode normalization (b-03.1 D6): trim, "" -> NULL. Barcodes are
1124 | // non-unique (duplicates allowed); sku remains the canonical unique key.
1125 | function normalizeBarcode(barcode: string | null | undefined): string | null {
1126 |   if (barcode === undefined || barcode === null) return null;
1127 |   const t = barcode.trim();
1128 |   return t === '' ? null : t;
1129 | }
1130 | 
1131 | // --- b-10 Mock license key / lease (structural format + timing parity with Rust) ---
1132 | const MSG_MOCK_ENTITLEMENT_REQUIRED = 'No license key installed; visit the account manager for more info.';
1133 | const MSG_MOCK_LICENSE_EXPIRED = 'Your key has expired; visit the account manager for more info.';
1134 | const MSG_MOCK_CLOCK_ROLLBACK = 'Clock moved backward; license check blocked.';
1135 | const MSG_MOCK_INVALID_SIGNATURE = 'Invalid license key signature.';
1136 | const MSG_MOCK_INVALID_DATES = 'Invalid lease dates.';
1137 | const MSG_MOCK_LICENSE_VALID = 'License key is valid.';
1138 | 
1139 | function b64urlDecodeStrict(s: string): Uint8Array | null {
1140 |   if (!/^[A-Za-z0-9_-]+$/.test(s)) return null;
1141 |   const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
1142 |   if (b64.length % 4 === 1) return null;
1143 |   const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
1144 |   try {
1145 |     const raw = atob(padded);
1146 |     const out = new Uint8Array(raw.length);
1147 |     for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
1148 |     return out;
1149 |   } catch { return null; }
1150 | }
1151 | 
1152 | function parseIsoUtcMs(s: string): number | null {
1153 |   if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/.test(s)) return null;
1154 |   const ms = Date.parse(s);
1155 |   if (!Number.isFinite(ms)) return null;
1156 |   const canonical = new Date(ms).toISOString();
1157 |   if (s !== canonical && s !== canonical.replace(/\.000Z$/, "Z")) return null;
1158 |   return ms;
1159 | }
1160 | 
1161 | function toIsoSecUtc(ms: number): string {
1162 |   return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
1163 | }
1164 | 
1165 | type MockKeyParse =
1166 |   | { readonly ok: true; readonly license: LicenseKey }
1167 |   | { readonly ok: false; readonly code: PosApiErrorCode; readonly message: string };
1168 | 
1169 | function parseMockLicenseKey(raw: string): MockKeyParse {
1170 |   const key = typeof raw === 'string' ? raw.trim() : '';
1171 |   const sigErr: MockKeyParse = { ok: false, code: 'invalid_amount', message: MSG_MOCK_INVALID_SIGNATURE };
1172 |   if (key.length === 0 || key.length > 1024) return sigErr;
1173 |   const parts = key.split('.');
1174 |   if (parts.length !== 2 || parts[0] === '' || parts[1] === '') return sigErr;
1175 |   const [jsonPart, sigPart] = parts;
1176 |   const jsonBytes = b64urlDecodeStrict(jsonPart);
1177 |   const sigBytes = b64urlDecodeStrict(sigPart);
1178 |   if (!jsonBytes || !sigBytes || sigBytes.length !== 64) return sigErr;
1179 |   let obj: unknown;
1180 |   try { obj = JSON.parse(new TextDecoder().decode(jsonBytes)); } catch { return sigErr; }
1181 |   if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return sigErr;
1182 |   const rec = obj as Record<string, unknown>;
1183 |   if (typeof rec.issued_at !== 'string' || typeof rec.expires_at !== 'string' || typeof rec.plan !== 'string') return sigErr;
1184 |   const issuedMs = parseIsoUtcMs(rec.issued_at);
1185 |   const expiresMs = parseIsoUtcMs(rec.expires_at);
1186 |   if (issuedMs === null || expiresMs === null || expiresMs <= issuedMs || expiresMs - issuedMs > LICENSE_GRACE_DAYS * 86_400_000) {
1187 |     return { ok: false, code: 'invalid_amount', message: MSG_MOCK_INVALID_DATES };
1188 |   }
1189 |   return { ok: true, license: { key, issued_at: rec.issued_at, expires_at: rec.expires_at, plan: rec.plan, signature: sigPart } };
1190 | }
1191 | 
1192 | export class MockPosApi implements PosApi {
1193 |   private state: MockState;
1194 |   constructor() { this.state = this.load(); }
1195 |   private load(): MockState {
1196 |     const raw = storageGet(STORAGE_KEY);
1197 |     if (raw) {
1198 |       try { return normalizeState(JSON.parse(raw) as MockState); } catch { /* reseed */ }
1199 |     }
1200 |     const seeded = seedState();
1201 |     storageSet(STORAGE_KEY, JSON.stringify(seeded));
1202 |     return seeded;
1203 |   }
1204 |   private save(): void { storageSet(STORAGE_KEY, JSON.stringify(this.state)); }
1205 | 
1206 |   private uniqueSku(name: string): string {
1207 |     let seq = this.state.products.length + 1;
1208 |     let cand = generateSku(name, seq);
1209 |     while (this.state.products.some((p) => p.sku === cand)) {
1210 |       seq += 1;
1211 |       cand = generateSku(name, seq);
1212 |     }
1213 |     return cand;
1214 |   }
1215 | 
1216 |   private createInitialBatch(product: Product): void {
1217 |     if (product.stockQty > 0) {
1218 |       this.state.batches.push({
1219 |         id: uid('b'), productId: product.id, batchCode: generateBatchCode(product.sku, 1),
1220 |         costPricePaise: product.costPaise, qtyReceived: product.stockQty,
1221 |         qtyRemaining: product.stockQty, expiryDate: null, createdAt: new Date().toISOString(),
1222 |       });
1223 |     }
1224 |   }
1225 | 
1226 |   async listProducts(): Promise<Result<Product[]>> { return ok(clone(this.state.products)); }
1227 | 
1228 |   async addProduct(p: Omit<Product, 'id'>): Promise<Result<Product>> {
1229 |     const paiseErr = validatePaiseFields([['unitPricePaise', p.unitPricePaise], ['mrpPaise', p.mrpPaise], ['costPaise', p.costPaise]]);
1230 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1231 |     if (!GST_RATES_BPS.includes(p.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1232 |     if (p.unitPricePaise > p.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1233 |     if (!Number.isFinite(p.stockQty) || p.stockQty < 0 || (p.unit === 'pcs' && !Number.isInteger(p.stockQty)))
1234 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1235 |     if (!Number.isFinite(p.lowThreshold) || p.lowThreshold < 0) return err('invalid_qty', 'lowThreshold must be finite and >= 0');
1236 |     if (this.state.products.length >= MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1237 |     const sku = p.sku && p.sku.trim() !== '' ? p.sku : this.uniqueSku(p.name);
1238 |     const product: Product = {
1239 |       ...clone(p), id: uid('p'), sku,
1240 |       imagePath: p.imagePath ?? null, barcode: normalizeBarcode(p.barcode),
1241 |     };
1242 |     this.state.products.push(product);
1243 |     this.createInitialBatch(product);
1244 |     this.save();
1245 |     return ok(clone(product));
1246 |   }
1247 | 
1248 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> {
1249 |     const idx = this.state.products.findIndex((x) => x.id === id);
1250 |     if (idx < 0) return err('not_found', 'Product not found');
1251 |     const paiseErr = validatePaiseFields([['unitPricePaise', patch.unitPricePaise], ['mrpPaise', patch.mrpPaise], ['costPaise', patch.costPaise]]);
1252 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1253 |     // SKU immutable once set (spec §6.5): any patch.sku silently ignored.
1254 |     const merged: Product = { ...this.state.products[idx], ...patch, id, sku: this.state.products[idx].sku };
1255 |     merged.barcode = patch.barcode !== undefined ? normalizeBarcode(patch.barcode) : normalizeBarcode(merged.barcode);
1256 |     if (!GST_RATES_BPS.includes(merged.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1257 |     if (merged.unitPricePaise > merged.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1258 |     if (!Number.isFinite(merged.stockQty) || merged.stockQty < 0 || (merged.unit === 'pcs' && !Number.isInteger(merged.stockQty)))
1259 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1260 |     this.state.products[idx] = merged; this.save();
1261 |     return ok(clone(merged));
1262 |   }
1263 | 
1264 |   async getProduct(id: string): Promise<Result<Product | null>> {
1265 |     const p = this.state.products.find((x) => x.id === id);
1266 |     return ok(p ? clone(p) : null);
1267 |   }
1268 | 
1269 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> {
1270 |     const p = this.state.products.find((x) => x.id === productId);
1271 |     if (!p) return err('not_found', 'Product not found');
1272 |     const qErr = validateQty(qty, p.unit);
1273 |     if (qErr) return err(qErr.code, qErr.message);
1274 |     const batchCount = this.state.batches.filter((b) => b.productId === productId).length;
1275 |     if (batchCount >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
1276 |     p.stockQty += qty;
1277 |     this.state.batches.push({
1278 |       id: uid('b'), productId,
1279 |       batchCode: generateBatchCode(p.sku, batchCount + 1),
1280 |       costPricePaise: p.costPaise, qtyReceived: qty, qtyRemaining: qty,
1281 |       expiryDate: null, createdAt: new Date().toISOString(),
1282 |     });
1283 |     this.save();
1284 |     return ok(clone(p));
1285 |   }
1286 | 
1287 |   async listCustomers(): Promise<Result<Customer[]>> { return ok(clone(this.state.customers)); }
1288 | 
1289 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> {
1290 |     const name = input.name.trim();
1291 |     if (name === '') return err('invalid_amount', 'Customer name is required');
1292 |     if ([...name].length > 80) return err('invalid_amount', 'Customer name too long');
1293 |     const digits = (input.phone ?? '').replace(/[^0-9]/g, '');
1294 |     if (digits !== '' && (digits.length < 10 || digits.length > 15)) return err('invalid_amount', 'Invalid phone');
1295 |     if (this.state.customers.length >= MAX_CUSTOMERS) return err('max_customers', 'Maximum customers reached (10000)');
1296 |     const customer: Customer = { id: uid('c'), name, phone: digits, creditBalancePaise: 0 };
1297 |     this.state.customers.push(customer);
1298 |     this.save();
1299 |     return ok(clone(customer));
1300 |   }
1301 | 
1302 |   async recordPayment(customerId: string, amountPaise: number, note = ''): Promise<Result<KhataEntry>> {
1303 |     if (!Number.isSafeInteger(amountPaise)) return err('invalid_amount', 'amountPaise must be a safe integer (paise)');
1304 |     if (amountPaise <= 0) return err('invalid_amount', 'amountPaise must be greater than 0');
1305 |     const c = this.state.customers.find((x) => x.id === customerId);
1306 |     if (!c) return err('not_found', 'Customer not found');
1307 |     c.creditBalancePaise -= amountPaise;
1308 |     const entry: KhataEntry = { id: uid('k'), customerId, amountPaise, kind: 'payment', note: note ?? '', createdAt: new Date().toISOString() };
1309 |     this.state.khata.push(entry); this.save();
1310 |     return ok(clone(entry));
1311 |   }
1312 | 
1313 |   async listKhata(customerId: string): Promise<Result<KhataEntry[]>> {
1314 |     if (!this.state.customers.some((x) => x.id === customerId)) return err('not_found', 'Customer not found');
1315 |     const invById = new Map(this.state.invoices.map((i) => [i.id, i.invoiceNo]));
1316 |     return ok(clone(this.state.khata
1317 |       .filter((k) => k.customerId === customerId)
1318 |       .map((k) => {
1319 |         if (k.kind === 'payment') return k;
1320 |         const note = k.invoiceId && invById.has(k.invoiceId)
1321 |           ? `Invoice ${invById.get(k.invoiceId)}`
1322 |           : k.note;
1323 |         const { invoiceId, ...rest } = k;
1324 |         return { ...rest, note };
1325 |       })
1326 |     ));
1327 |   }
1328 | 
1329 |   async listCart(): Promise<Result<CartItem[]>> { return ok(clone(this.state.cart)); }
1330 | 
1331 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> {
1332 |     const p = this.state.products.find((x) => x.id === productId);
1333 |     if (!p) return err('not_found', 'Product not found');
1334 |     const qErr = validateQty(qty, p.unit);
1335 |     if (qErr) return err(qErr.code, qErr.message);
1336 |     // Option A (batch locking): a scanned batch QR locks its batchId (must belong to this product).
1337 |     if (batchId) {
1338 |       if (!this.state.batches.some((b) => b.id === batchId && b.productId === productId)) return err('not_found', 'Batch not found');
1339 |     }
1340 |     const existing = this.state.cart.find((i) => i.productId === productId);
1341 |     if (!existing && this.state.cart.length >= MAX_CART_ITEMS) return err('max_cart_items', 'Cart is full (max 200 distinct lines)');
1342 |     if (existing) { existing.qty += qty; existing.unitPricePaise = p.unitPricePaise; if (batchId) existing.batchId = batchId; }
1343 |     else this.state.cart.push({ productId, qty, unitPricePaise: p.unitPricePaise, batchId: batchId ?? null, costPricePaise: null });
1344 |     this.save();
1345 |     return ok(clone(this.state.cart));
1346 |   }
1347 | 
1348 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> {
1349 |     const p = this.state.products.find((x) => x.id === productId);
1350 |     if (!p) return err('not_found', 'Product not found');
1351 |     const qErr = validateQty(qty, p.unit);
1352 |     if (qErr) return err(qErr.code, qErr.message);
1353 |     const item = this.state.cart.find((i) => i.productId === productId);
1354 |     if (!item) return err('not_found', 'Cart item not found');
1355 |     item.qty = qty; item.unitPricePaise = p.unitPricePaise; this.save();
1356 |     return ok(clone(this.state.cart));
1357 |   }
1358 | 
1359 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> {
1360 |     const idx = this.state.cart.findIndex((i) => i.productId === productId);
1361 |     if (idx < 0) return err('not_found', 'Cart item not found');
1362 |     this.state.cart.splice(idx, 1); this.save();
1363 |     return ok(clone(this.state.cart));
1364 |   }
1365 | 
1366 |   async clearCart(): Promise<Result<void>> { this.state.cart = []; this.save(); return ok(undefined as void); }
1367 | 
1368 |   async listHeldBills(): Promise<Result<HeldBill[]>> { return ok(clone(this.state.heldBills)); }
1369 | 
1370 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> {
1371 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cannot hold an empty cart');
1372 |     if (customerId !== undefined && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
1373 |     if (this.state.heldBills.length >= MAX_HELD_BILLS) return err('max_held_bills', 'Maximum held bills reached (3)');
1374 |     const bill: HeldBill = { id: uid('h'), label: label || 'Held bill', items: clone(this.state.cart), createdAt: new Date().toISOString(), ...(customerId ? { customerId } : {}) };
1375 |     this.state.heldBills.push(bill); this.state.cart = []; this.save();
1376 |     return ok(clone(bill));
1377 |   }
1378 | 
1379 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> {
1380 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1381 |     if (idx < 0) return err('not_found', 'Held bill not found');
1382 |     const [bill] = this.state.heldBills.splice(idx, 1);
1383 |     this.state.cart = clone(bill.items); this.save();
1384 |     return ok(clone(bill));
1385 |   }
1386 | 
1387 |   async deleteHeldBill(id: string): Promise<Result<void>> {
1388 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1389 |     if (idx < 0) return err('not_found', 'Held bill not found');
1390 |     this.state.heldBills.splice(idx, 1); this.save();
1391 |     return ok(undefined as void);
1392 |   }
1393 | 
1394 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> {
1395 |     const license = this.evaluateLicense(Date.now());
1396 |     if (license.result.status !== 'valid') {
1397 |       const code: PosApiErrorCode = license.result.status === 'missing'
1398 |         ? 'entitlement_required'
1399 |         : license.result.status === 'clock_rollback' ? 'clock_rollback' : 'license_expired';
1400 |       return err(code, license.result.message);
1401 |     }
1402 |     const discountPaise = input.discountPaise ?? 0;
1403 |     const roundOffPaise = input.roundOffPaise ?? 0;
1404 |     if (!Number.isSafeInteger(discountPaise)) return err('invalid_amount', 'discountPaise must be a safe integer (paise)');
1405 |     if (!Number.isSafeInteger(roundOffPaise)) return err('invalid_amount', 'roundOffPaise must be a safe integer (paise)');
1406 |     if (discountPaise < 0) return err('invalid_amount', 'discountPaise must not be negative');
1407 |     // b-03.1 D4: |roundOffPaise| < 100 (reject >= ₹1 round-off).
1408 |     if (Math.abs(roundOffPaise) > 99) return err('invalid_amount', 'Round-off must be an integer between -99 and 99 paise');
1409 |     if (input.paymentMode !== 'cash' && input.paymentMode !== 'upi' && input.paymentMode !== 'credit_khata')
1410 |       return err('invalid_payment_mode', 'Invalid payment mode');
1411 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cart is empty');
1412 |     let customer: Customer | undefined;
1413 |     if (input.paymentMode === 'credit_khata') {
1414 |       if (!input.customerId) return err('customer_required', 'Customer is required for credit_khata');
1415 |       customer = this.state.customers.find((c) => c.id === input.customerId);
1416 |       if (!customer) return err('not_found', 'Customer not found');
1417 |     }
1418 |     let subtotalPaise = 0; let gstPaise = 0;
1419 |     for (const item of this.state.cart) {
1420 |       const product = this.state.products.find((p) => p.id === item.productId);
1421 |       if (!product) return err('not_found', 'Product not found');
1422 |       if (!GST_RATES_BPS.includes(product.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1423 |       const gross = lineGrossPaise(item);
1424 |       assertInvariant(Number.isFinite(gross) && gross >= 0, 'lineGrossPaise >= 0');
1425 |       subtotalPaise += gross;
1426 |       gstPaise += lineGstPaiseFor(gross, product.gstRateBps);
1427 |     }
1428 |     const cgstPaise = Math.floor(gstPaise / 2);
1429 |     const sgstPaise = gstPaise - cgstPaise;
1430 |     // Paired airlocks (b-03.1 B5): reject instead of clamping to zero.
1431 |     if (discountPaise > subtotalPaise) return err('invalid_amount', 'discountPaise exceeds subtotal');
1432 |     if (input.roundOffMode !== undefined && !['customer', 'shop', 'off'].includes(input.roundOffMode)) {
1433 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1434 |     }
1435 |     const resolvedMode: RoundOffMode = input.roundOffMode ?? (input.roundOffPaise !== undefined ? 'off' : (this.state.storeSettings.roundOffMode ?? 'customer'));
1436 |     const netBeforeRound = subtotalPaise - discountPaise;
1437 |     const rem = ((netBeforeRound % 100) + 100) % 100;
1438 |     const effectiveRoundOffPaise = resolvedMode === 'customer' ? (rem === 0 ? 0 : -rem) : resolvedMode === 'shop' ? (rem === 0 ? 0 : 100 - rem) : roundOffPaise;
1439 |     if (netBeforeRound + effectiveRoundOffPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
1440 |     // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
1441 |     const totalPaise = netBeforeRound + effectiveRoundOffPaise;
1442 |     // Internal post-calculation asserts (never boundary errors).
1443 |     assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
1444 |     assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
1445 |     // Sequence exhaustion must be checked BEFORE any stock/batch mutation so a
1446 |     // failed checkout leaves quantities and invoice count untouched (§4.1 atomicity).
1447 |     const effectivePrefix = normalizeStoredInvoicePrefix(this.state.storeSettings.invoicePrefix);
1448 |     const fyKey = fyScopeKeyFromUtcMs(Date.now());
1449 |     const next = (this.state.invoiceSequences[fyKey] ?? 0) + 1;
1450 |     if (next > MAX_INVOICE_SEQ_PER_FY) {
1451 |       return err('invoice_sequence_exhausted', 'Invoice sequence exhausted for fiscal year');
1452 |     }
1453 |     // FEFO/FIFO batch deduction (spec §6.4) before mutating stock.
1454 |     const invoiceItems: CartItem[] = [];
1455 |     for (const item of this.state.cart) {
1456 |       let remaining = item.qty;
1457 |       const segments: CartItem[] = [];
1458 |       if (item.batchId) {
1459 |         const batch = this.state.batches.find((b) => b.id === item.batchId && b.productId === item.productId);
1460 |         if (!batch || batch.qtyRemaining + 1e-9 < remaining) {
1461 |           return err('invalid_amount', 'Locked batch has insufficient qtyRemaining');
1462 |         }
1463 |         (batch as unknown as { qtyRemaining: number }).qtyRemaining -= remaining;
1464 |         segments.push({ ...clone(item), qty: remaining, batchId: batch.id, costPricePaise: batch.costPricePaise });
1465 |         remaining = 0;
1466 |       } else {
1467 |         const batches = this.state.batches
1468 |           .filter((b) => b.productId === item.productId && b.qtyRemaining > 0)
1469 |           .sort((a, b) => {
1470 |             if (a.expiryDate === null && b.expiryDate !== null) return 1;
1471 |             if (a.expiryDate !== null && b.expiryDate === null) return -1;
1472 |             if (a.expiryDate && b.expiryDate && a.expiryDate !== b.expiryDate) return a.expiryDate < b.expiryDate ? -1 : 1;
1473 |             if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? -1 : 1;
1474 |             return a.batchCode < b.batchCode ? -1 : 1;
1475 |           });
1476 |         for (const batch of batches) {
1477 |           if (remaining <= 0) break;
1478 |           const take = Math.min(remaining, batch.qtyRemaining);
1479 |           (batch as unknown as { qtyRemaining: number }).qtyRemaining -= take;
1480 |           segments.push({ ...clone(item), qty: take, batchId: batch.id, costPricePaise: batch.costPricePaise });
1481 |           remaining -= take;
1482 |         }
1483 |         if (remaining > 0) {
1484 |           segments.push({ ...clone(item), qty: remaining, batchId: null, costPricePaise: null });
1485 |           remaining = 0;
1486 |         }
1487 |       }
1488 |       assertInvariant(Math.abs(remaining) < 1e-9, 'FEFO deduction must cover line qty');
1489 |       invoiceItems.push(...segments);
1490 |     }
1491 |     for (const batch of this.state.batches) {
1492 |       assertInvariant(batch.qtyRemaining <= batch.qtyReceived + 1e-9, 'qtyRemaining <= qtyReceived');
1493 |     }
1494 |     for (const item of this.state.cart) {
1495 |       const product = this.state.products.find((p) => p.id === item.productId);
1496 |       if (product) product.stockQty -= item.qty;
1497 |     }
1498 |     this.state.invoiceSequences[fyKey] = next;
1499 |     const invoiceNo = formatInvoiceNo(effectivePrefix, fyKey, next);
1500 |     const invoice: Invoice = {
1501 |       id: uid('inv'), invoiceNo, items: invoiceItems, subtotalPaise, gstPaise, cgstPaise, sgstPaise,
1502 |       totalPaise, roundOffPaise: effectiveRoundOffPaise, discountPaise, paymentMode: input.paymentMode,
1503 |       ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
1504 |     };
1505 |     this.state.invoices.push(invoice);
1506 |     while (this.state.invoices.length > MAX_INVOICES) this.state.invoices.shift();
1507 |     if (input.paymentMode === 'credit_khata' && customer) {
1508 |       customer.creditBalancePaise += totalPaise;
1509 |       this.state.khata.push({ id: uid('k'), customerId: customer.id, amountPaise: totalPaise, kind: 'charge', note: `Invoice ${invoice.invoiceNo}`, invoiceId: invoice.id, createdAt: invoice.createdAt });
1510 |     }
1511 |     this.state.cart = []; this.save();
1512 |     return ok(clone(invoice));
1513 |   }
1514 | 
1515 |   async listInsights(): Promise<Result<StockInsight[]>> {
1516 |     const now = Date.now();
1517 |     const windowMs = 30 * 24 * 60 * 60 * 1000;
1518 |     const insights: StockInsight[] = this.state.products.map((product) => {
1519 |       let revenuePaise = 0; let grossMarginPaise = 0; let qty30 = 0; let lastSoldAt: string | undefined;
1520 |       for (const inv of this.state.invoices) {
1521 |         const soldAt = new Date(inv.createdAt).getTime();
1522 |         for (const item of inv.items) {
1523 |           if (item.productId !== product.id) continue;
1524 |           const gross = lineGrossPaise(item);
1525 |           revenuePaise += gross;
1526 |           grossMarginPaise += gross - Math.round(product.costPaise * item.qty);
1527 |           if (now - soldAt <= windowMs && now - soldAt >= 0) qty30 += item.qty;
1528 |           if (!lastSoldAt || inv.createdAt > lastSoldAt) lastSoldAt = inv.createdAt;
1529 |         }
1530 |       }
1531 |       const velocityPerDay = qty30 / 30;
1532 |       const daysLeft = velocityPerDay === 0 ? null : (product.stockQty <= 0 ? 0 : Math.floor(product.stockQty / velocityPerDay));
1533 |       return { productId: product.id, revenuePaise, grossMarginPaise, daysLeft, ...(lastSoldAt ? { lastSoldAt } : {}) };
1534 |     });
1535 |     return ok(insights);
1536 |   }
1537 | 
1538 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
1539 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1540 |     return ok(clone(this.state.storeSettings));
1541 |   }
1542 | 
1543 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
1544 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1545 |     const cur = this.state.storeSettings;
1546 |     if ('shopName' in input && input.shopName !== undefined && input.shopName.trim() === '') {
1547 |       return err('invalid_amount', 'shopName must not be empty');
1548 |     }
1549 |     const nullable = (v: string | null | undefined, c: string | null): string | null =>
1550 |       v === undefined ? c : (v === '' ? null : v);
1551 |     if (input.hardware?.printerType !== undefined && !['none', 'bluetooth', 'usb'].includes(input.hardware.printerType)) {
1552 |       return err('invalid_amount', 'printer_type must be one of none, bluetooth, usb');
1553 |     }
1554 |     if (input.hardware?.paperWidth !== undefined && input.hardware.paperWidth !== 58 && input.hardware.paperWidth !== 80) {
1555 |       return err('invalid_amount', 'paper_width_mm must be 58 or 80');
1556 |     }
1557 |     if (input.roundOffMode !== undefined && !['customer','shop','off'].includes(input.roundOffMode)) {
1558 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1559 |     }
1560 |     const rawMaxHeld = input.maxHeldBills !== undefined ? input.maxHeldBills : input.max_held_bills;
1561 |     if (rawMaxHeld !== undefined && (!Number.isInteger(rawMaxHeld) || rawMaxHeld < 1 || rawMaxHeld > 10)) {
1562 |       return err('invalid_amount', 'maxHeldBills must be an integer between 1 and 10');
1563 |     }
1564 |     const nextMaxHeld = rawMaxHeld !== undefined ? rawMaxHeld : (cur.maxHeldBills ?? cur.max_held_bills ?? 3);
1565 |     const nextHardware = input.clearPrinter ? { printerType: 'none' as const, printerName: '', printerAddress: '', paperWidth: 58 as const, autoPrint: false } : { ...cur.hardware, ...(input.hardware ?? {}) };
1566 |     let nextInvoicePrefix = cur.invoicePrefix;
1567 |     if (input.invoicePrefix !== undefined) {
1568 |       const n = parseInvoicePrefix(input.invoicePrefix);
1569 |       if (n === null) return err('invalid_amount', 'Invoice prefix must be 1-5 uppercase letters or digits');
1570 |       nextInvoicePrefix = n;
1571 |     }
1572 |     const next: StoreSettings = {
1573 |       id: cur.id,
1574 |       shopName: input.shopName !== undefined ? input.shopName : cur.shopName,
1575 |       invoicePrefix: nextInvoicePrefix,
1576 |       upiId: nullable(input.upiId, cur.upiId),
1577 |       phone: nullable(input.phone, cur.phone),
1578 |       address: nullable(input.address, cur.address),
1579 |       gstin: nullable(input.gstin, cur.gstin),
1580 |       updatedAt: new Date().toISOString(),
1581 |       hardware: nextHardware,
1582 |       roundOffMode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1583 |       round_off_mode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1584 |       maxHeldBills: nextMaxHeld,
1585 |       max_held_bills: nextMaxHeld,
1586 |       googleEmail: input.clearGoogleAccount ? null : nullable(input.googleEmail, cur.googleEmail ?? null),
1587 |       googleRefreshToken: input.clearGoogleAccount ? null : nullable(input.googleRefreshToken, cur.googleRefreshToken ?? null),
1588 |       googleClientId: input.clearGoogleAccount ? null : nullable(input.googleClientId, cur.googleClientId ?? null),
1589 |       lastDriveBackupAt: cur.lastDriveBackupAt ?? null,
1590 |       lastDriveBackupSizeBytes: cur.lastDriveBackupSizeBytes ?? null,
1591 |     };
1592 |     this.state.storeSettings = next; this.save();
1593 |     return ok(clone(next));
1594 |   }
1595 | 
1596 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
1597 |     if (items.length > MAX_IMPORT_ROWS) return err('max_products', 'Maximum import rows reached (1000)');
1598 |     const gstPercents: number[] = [0, 5, 12, 18, 28];
1599 |     const errors: ImportRowResult[] = [];
1600 |     const valid: Array<{ index: number; item: ImportProduct }> = [];
1601 |     items.forEach((item, index) => {
1602 |       let message: string | null = null;
1603 |       if (!item.name || item.name.trim() === '') message = 'name is required';
1604 |       else if (!Number.isFinite(item.sellingPriceRupees) || item.sellingPriceRupees < 0) message = 'sellingPriceRupees must be finite and >= 0';
1605 |       else if (!Number.isFinite(item.costPriceRupees) || item.costPriceRupees < 0) message = 'costPriceRupees must be finite and >= 0';
1606 |       else if (!Number.isFinite(item.stockQty) || item.stockQty < 0) message = 'stockQty must be finite and >= 0';
1607 |       else if (!['pcs', 'kg', 'g', 'ltr'].includes(item.unit)) message = 'unit must be one of pcs, kg, g, ltr';
1608 |       else if (!gstPercents.includes(item.gstRatePercent)) message = 'gstRatePercent must be one of 0, 5, 12, 18, 28';
1609 |       // b-03.1 D6: barcodes are non-unique; "" normalizes to NULL on insert.
1610 |       if (message) errors.push({ index, valid: false, product: null, error: message });
1611 |       else valid.push({ index, item });
1612 |     });
1613 |     if (this.state.products.length + valid.length > MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1614 |     for (const { item } of valid) {
1615 |       const unitPricePaise = Math.round(item.sellingPriceRupees * 100);
1616 |       const costPaise = Math.round(item.costPriceRupees * 100);
1617 |       const product: Product = {
1618 |         id: uid('p'), name: item.name, sku: this.uniqueSku(item.name), unit: item.unit,
1619 |         unitPricePaise, mrpPaise: unitPricePaise,
1620 |         gstRateBps: (item.gstRatePercent * 100) as Product['gstRateBps'],
1621 |         stockQty: item.stockQty, lowThreshold: 0, costPaise,
1622 |         imagePath: null, barcode: normalizeBarcode(item.barcode),
1623 |       };
1624 |       this.state.products.push(product);
1625 |       this.createInitialBatch(product);
1626 |     }
1627 |     this.save();
1628 |     return ok({ imported: valid.length, errors });
1629 |   }
1630 | 
1631 |   async saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
1632 |     const product = this.state.products.find((p) => p.id === productId);
1633 |     if (!product) return err('not_found', 'Product not found');
1634 |     const raw = base64Webp.startsWith('data:') ? base64Webp.split(',').slice(1).join(',') : base64Webp;
1635 |     const cleaned = raw.replace(/\s+/g, '');
1636 |     if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
1637 |       return err('invalid_amount', 'base64Webp is not valid base64');
1638 |     }
1639 |     const padding = cleaned.endsWith('==') ? 2 : cleaned.endsWith('=') ? 1 : 0;
1640 |     const decodedBytes = Math.max(0, (cleaned.length / 4) * 3 - padding);
1641 |     if (decodedBytes <= 0 || decodedBytes > MAX_IMAGE_SIZE_BYTES) {
1642 |       return err('invalid_amount', 'image must be between 1 and 5242880 bytes');
1643 |     }
1644 |     const stored = base64Webp.startsWith('data:') ? base64Webp : `data:image/webp;base64,${cleaned}`;
1645 |     product.imagePath = stored;
1646 |     this.save();
1647 |     return ok(stored);
1648 |   }
1649 | 
1650 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
1651 |     if (!this.state.products.some((p) => p.id === productId)) return err('not_found', 'Product not found');
1652 |     const rows = this.state.batches
1653 |       .filter((b) => b.productId === productId)
1654 |       .sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.batchCode < b.batchCode ? -1 : 1));
1655 |     return ok(clone(rows));
1656 |   }
1657 | 
1658 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
1659 |     const trimmed = code.trim();
1660 |     if (trimmed === '') return err('not_found', 'Scan code not found');
1661 |     const batch = this.state.batches.find((b) => b.batchCode === trimmed);
1662 |     if (batch) {
1663 |       const product = this.state.products.find((p) => p.id === batch.productId);
1664 |       if (product) {
1665 |         return ok({ type: 'batch', productId: product.id, productName: product.name, sku: product.sku, batchId: batch.id, batchCode: batch.batchCode });
1666 |       }
1667 |     }
1668 |     const bySku = this.state.products.find((p) => p.sku === trimmed);
1669 |     if (bySku) {
1670 |       return ok({ type: 'product', productId: bySku.id, productName: bySku.name, sku: bySku.sku, batchId: null, batchCode: null });
1671 |     }
1672 |     const byBarcode = this.state.products.filter((p) => p.barcode === trimmed);
1673 |     if (byBarcode.length === 0) {
1674 |       return ok({ type: 'not_found', code: trimmed });
1675 |     }
1676 |     if (byBarcode.length === 1) {
1677 |       const product = byBarcode[0];
1678 |       return ok({ type: 'product', productId: product.id, productName: product.name, sku: product.sku, batchId: null, batchCode: null });
1679 |     }
1680 |     return ok({
1681 |       type: 'variant',
1682 |       products: byBarcode.map((p) => ({
1683 |         productId: p.id, productName: p.name, sku: p.sku, stockQty: p.stockQty,
1684 |         unitPricePaise: p.unitPricePaise, unit: p.unit,
1685 |       })),
1686 |     });
1687 |   }
1688 | 
1689 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
1690 |     return ok(clone(MOCK_PRINTERS));
1691 |   }
1692 | 
1693 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
1694 |     const hw = this.state.storeSettings.hardware;
1695 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
1696 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
1697 |     }
1698 |     if (!this.state.invoices.some((i) => i.id === invoiceId)) return err('not_found', 'Invoice not found');
1699 |     return ok({ success: true });
1700 |   }
1701 | 
1702 |   async printTestReceipt(): Promise<Result<PrintResult>> {
1703 |     const hw = this.state.storeSettings.hardware;
1704 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
1705 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
1706 |     }
1707 |     return ok({ success: true });
1708 |   }
1709 | 
1710 |   async listInvoices(): Promise<Result<Invoice[]>> { return ok(clone([...this.state.invoices].reverse())); }
1711 |   async getInvoice(id: string): Promise<Result<Invoice>> {
1712 |     const inv = this.state.invoices.find((i) => i.id === id);
1713 |     if (!inv) return err('not_found', 'Invoice not found');
1714 |     return ok(clone(inv));
1715 |   }
1716 |   private mockHash(s: string): string {
1717 |     let h1 = 0x811c9dc5; let h2 = 0x01000193;
1718 |     for (let i = 0; i < s.length; i++) { h1 = Math.imul(h1 ^ s.charCodeAt(i), 0x01000193) >>> 0; h2 = Math.imul(h2 + s.charCodeAt(i), 31) >>> 0; }
1719 |     return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`.repeat(4);
1720 |   }
1721 |   private mockB64Encode(s: string): string {
1722 |     const bytes = new TextEncoder().encode(s);
1723 |     let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); });
1724 |     return btoa(bin);
1725 |   }
1726 |   private mockB64Decode(s: string): string {
1727 |     const bin = atob(s); const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
1728 |     return new TextDecoder().decode(bytes);
1729 |   }
1730 |   private mockParseBackup(archivePath: string): { envelope: { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string }; state: MockState } | { error: string } {
1731 |     if (!archivePath || archivePath.trim() === '') return { error: 'backup archive path is empty' };
1732 |     let blob: string | undefined;
1733 |     if (archivePath.trim().startsWith('{')) blob = archivePath;
1734 |     else if (this.state.backupBlob && this.state.backupPath && (archivePath === this.state.backupPath || archivePath.endsWith('/' + (this.state.backupPath.split('/').pop() ?? '')) || this.state.backupPath.endsWith('/' + archivePath))) blob = this.state.backupBlob;
1735 |     if (!blob) return { error: 'backup magic mismatch' };
1736 |     try {
1737 |       const envelope = JSON.parse(blob) as { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string };
1738 |       if (envelope.magic !== 'HALKHATA_BACKUP_V1') return { error: 'backup magic mismatch' };
1739 |       const payload = this.mockB64Decode(envelope.sqlite_gzip_b64);
1740 |       if (this.mockHash(payload) !== envelope.sha256) return { error: 'backup SHA-256 mismatch' };
1741 |       return { envelope, state: normalizeState(JSON.parse(payload) as MockState) };
1742 |     } catch { return { error: 'backup magic mismatch' }; }
1743 |   }
1744 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> {
1745 |     const payload = JSON.stringify(this.state);
1746 |     const created = new Date();
1747 |     const stamp = `${created.getFullYear()}${String(created.getMonth() + 1).padStart(2, '0')}${String(created.getDate()).padStart(2, '0')}-${String(created.getHours()).padStart(2, '0')}${String(created.getMinutes()).padStart(2, '0')}`;
1748 |     const fileName = `hal-khata-backup-${stamp}.halkhata.gz`;
1749 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'backups';
1750 |     const path = `${dir}/${fileName}`;
1751 |     const envelope = { magic: 'HALKHATA_BACKUP_V1', schema_version: 5, shop_name: this.state.storeSettings.shopName, created_at: created.toISOString(), invoice_count: this.state.invoices.length, product_count: this.state.products.length, sha256: this.mockHash(payload), sqlite_gzip_b64: this.mockB64Encode(payload) };
1752 |     this.state.backupBlob = JSON.stringify(envelope); this.state.backupPath = path; this.save();
1753 |     assertInvariant(path.trim() !== '', 'backup path non-empty');
1754 |     return ok({ path, file_name: fileName, fileName, size_bytes: envelope.sqlite_gzip_b64.length, sizeBytes: envelope.sqlite_gzip_b64.length, sha256: envelope.sha256, created_at: created.toISOString(), createdAt: created.toISOString() });
1755 |   }
1756 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> {
1757 |     const parsed = this.mockParseBackup(archivePath);
1758 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
1759 |     return ok({ valid: true, magic_ok: true, magicOk: true, sha256_ok: true, sha256Ok: true, invoice_count: parsed.envelope.invoice_count, invoiceCount: parsed.envelope.invoice_count, product_count: parsed.envelope.product_count, productCount: parsed.envelope.product_count, shop_name: parsed.envelope.shop_name, shopName: parsed.envelope.shop_name });
1760 |   }
1761 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> {
1762 |     const parsed = this.mockParseBackup(archivePath);
1763 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
1764 |     const restored = parsed.state;
1765 |     restored.backupBlob = this.state.backupBlob; restored.backupPath = this.state.backupPath;
1766 |     if (!restored.googleBackups) restored.googleBackups = this.state.googleBackups ?? [];
1767 |     this.state = restored; this.save();
1768 |     assertInvariant(this.state.products.length >= 0, 'restored state loaded');
1769 |     return ok({ restored: true, invoice_count: restored.invoices.length, invoiceCount: restored.invoices.length, product_count: restored.products.length, productCount: restored.products.length, settings_restored: true, settingsRestored: true });
1770 |   }
1771 |   private csvEsc(v: string): string { return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }
1772 |   private rupees(paise: number): string { const sign = paise < 0 ? '-' : ''; const a = Math.abs(paise); return `${sign}${Math.floor(a / 100)}.${String(a % 100).padStart(2, '0')}`; }
1773 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> {
1774 |     if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(yearMonth)) return err('invalid_amount', 'year_month must be YYYY-MM');
1775 |     const gstin = this.state.storeSettings.gstin ?? '';
1776 |     const rows = this.state.invoices.filter((i) => i.createdAt.slice(0, 7) === yearMonth);
1777 |     const lines = ['Invoice No,Date,Customer,GSTIN,Taxable Value,CGST,SGST,Total'];
1778 |     for (const inv of rows) {
1779 |       const cust = inv.customerId ? this.state.customers.find((c) => c.id === inv.customerId)?.name ?? '' : '';
1780 |       lines.push([inv.invoiceNo, inv.createdAt, this.csvEsc(cust), gstin, this.rupees(inv.subtotalPaise - inv.gstPaise), this.rupees(inv.cgstPaise), this.rupees(inv.sgstPaise), this.rupees(inv.totalPaise)].join(','));
1781 |     }
1782 |     lines.push(''); lines.push('GST Slab,Taxable Value,CGST,SGST,Total GST');
1783 |     for (const bps of GST_RATES_BPS) {
1784 |       let taxable = 0; let gst = 0;
1785 |       for (const inv of rows) for (const item of inv.items) {
1786 |         const prod = this.state.products.find((pp) => pp.id === item.productId);
1787 |         if (!prod || prod.gstRateBps !== bps) continue;
1788 |         const gross = lineGrossPaise(item); const g = lineGstPaiseFor(gross, bps);
1789 |         taxable += gross - g; gst += g;
1790 |       }
1791 |       const cgst = Math.floor(gst / 2);
1792 |       lines.push([`${bps / 100}%`, this.rupees(taxable), this.rupees(cgst), this.rupees(gst - cgst), this.rupees(gst)].join(','));
1793 |     }
1794 |     const csv = lines.join('\n');
1795 |     this.state.lastReportCsv = csv; this.save();
1796 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
1797 |     const fileName = `gst-report-${yearMonth}.csv`;
1798 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: rows.length, recordCount: rows.length });
1799 |   }
1800 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> {
1801 |     if (customerId && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
1802 |     const entries = this.state.khata.filter((k) => !customerId || k.customerId === customerId);
1803 |     const lines = ['Date,Customer,Phone,Type,Reference,Debit,Credit,Running Balance'];
1804 |     const balances = new Map<string, number>();
1805 |     for (const e of entries) {
1806 |       const cust = this.state.customers.find((c) => c.id === e.customerId);
1807 |       const bal = (balances.get(e.customerId) ?? 0) + (e.kind === 'payment' ? -e.amountPaise : e.amountPaise);
1808 |       balances.set(e.customerId, bal);
1809 |       lines.push([e.createdAt, this.csvEsc(cust?.name ?? ''), cust?.phone ?? '', e.kind, this.csvEsc(e.note), e.kind === 'payment' ? '0.00' : this.rupees(e.amountPaise), e.kind === 'payment' ? this.rupees(e.amountPaise) : '0.00', this.rupees(bal)].join(','));
1810 |     }
1811 |     this.state.lastReportCsv = lines.join('\n'); this.save();
1812 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
1813 |     const fileName = customerId ? `khata-statement-${customerId}.csv` : 'khata-statement.csv';
1814 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: entries.length, recordCount: entries.length });
1815 |   }
1816 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
1817 |     if (!clientId || clientId.trim() === '') return err('invalid_amount', 'Google Drive Client ID not configured');
1818 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: clientId };
1819 |     this.save();
1820 |     const s = this.state.storeSettings;
1821 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
1822 |   }
1823 |   async googleDriveCompleteCode(code: string, clientId?: string, _codeVerifier?: string, _redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
1824 |     if (!code || code.trim() === '') return err('invalid_amount', 'Google OAuth code is empty');
1825 |     const cid = clientId && clientId.trim() !== '' ? clientId : (this.state.storeSettings.googleClientId ?? '');
1826 |     if (!cid) return err('invalid_amount', 'Google Drive Client ID not configured');
1827 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: cid };
1828 |     this.save();
1829 |     const s = this.state.storeSettings;
1830 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
1831 |   }
1832 |   async googleDriveDisconnect(): Promise<Result<void>> {
1833 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: null, googleRefreshToken: null, googleClientId: null };
1834 |     this.save(); return ok(undefined as void);
1835 |   }
1836 |   async googleDriveBackupNow(_cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> {
1837 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
1838 |     const blob = this.state.backupBlob ?? JSON.stringify(this.state);
1839 |     const now = new Date().toISOString();
1840 |     const fid = `mock-drive-${Date.now()}`; const fname = `hal-khata-backup-${now.slice(0, 10)}.halkhata.gz`;
1841 |     const info: GoogleDriveBackupInfo = { file_id: fid, fileId: fid, file_name: fname, fileName: fname, size_bytes: blob.length, sizeBytes: blob.length, created_at: now, createdAt: now };
1842 |     this.state.googleBackups = [...(this.state.googleBackups ?? []), info].slice(-5);
1843 |     this.state.storeSettings = { ...this.state.storeSettings, lastDriveBackupAt: now, lastDriveBackupSizeBytes: blob.length };
1844 |     this.save();
1845 |     return ok(clone(info));
1846 |   }
1847 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { return ok(clone(this.state.googleBackups ?? [])); }
1848 |   async googleDriveRestore(fileId: string, _cacheDir?: string): Promise<Result<RestoreResult>> {
1849 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
1850 |     if (!fileId || fileId.trim() === '') return err('invalid_amount', 'Google Drive file id is empty');
1851 |     return ok({ restored: true, invoice_count: this.state.invoices.length, invoiceCount: this.state.invoices.length, product_count: this.state.products.length, productCount: this.state.products.length, settings_restored: true, settingsRestored: true });
1852 |   }
1853 |   async getInsightsSummary(): Promise<Result<InsightsReport>> {
1854 |     const ins = await this.listInsights();
1855 |     const items = ins.ok ? ins.value : [];
1856 |     const expected = this.state.invoices.reduce((s, i) => s + i.subtotalPaise, 0);
1857 |     const collected = this.state.invoices.reduce((s, i) => s + i.totalPaise, 0);
1858 |     const discount = this.state.invoices.reduce((s, i) => s + i.discountPaise, 0);
1859 |     const grossMargin = items.reduce((s, i) => s + i.grossMarginPaise, 0);
1860 |     const discountRateBps = expected > 0 ? Math.round((discount * 10000) / expected) : 0;
1861 |     return ok({ items, expected_revenue_paise: expected, expectedRevenuePaise: expected, collected_revenue_paise: collected, collectedRevenuePaise: collected, total_discount_paise: discount, totalDiscountPaise: discount, discount_rate_bps: discountRateBps, discountRateBps, net_margin_after_discount_paise: grossMargin - discount, netMarginAfterDiscountPaise: grossMargin - discount });
1862 |   }
1863 |   async listSuppliers(): Promise<Result<Supplier[]>> {
1864 |     return ok(clone(this.state.suppliers ?? []));
1865 |   }
1866 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> {
1867 |     if (!input.name || input.name.trim() === '') return err('invalid_amount', 'Supplier name is required');
1868 |     const supplier: Supplier = {
1869 |       id: uid('sup'), name: input.name.trim(), phone: input.phone ?? null, gstin: input.gstin ?? null,
1870 |       creditBalancePaise: 0, updatedAt: new Date().toISOString(), deviceId: 'mock-device',
1871 |     };
1872 |     this.state.suppliers = [...(this.state.suppliers ?? []), supplier];
1873 |     this.save();
1874 |     return ok(clone(supplier));
1875 |   }
1876 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> {
1877 |     if (!(this.state.suppliers ?? []).some((s) => s.id === supplierId)) return err('not_found', 'Supplier not found');
1878 |     return ok(clone((this.state.supplierDues ?? []).filter((d) => d.supplierId === supplierId)));
1879 |   }
1880 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note = ''): Promise<Result<SupplierDuesEntry>> {
1881 |     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amountPaise must be a positive safe integer');
1882 |     const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
1883 |     if (!s) return err('not_found', 'Supplier not found');
1884 |     if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
1885 |     s.creditBalancePaise -= amountPaise;
1886 |     s.updatedAt = new Date().toISOString();
1887 |     const entry: SupplierDuesEntry = {
1888 |       id: uid('sd'), supplierId, amountPaise, kind: 'payment', note: note ?? '', createdAt: s.updatedAt,
1889 |     };
1890 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), entry];
1891 |     this.save();
1892 |     return ok(clone(entry));
1893 |   }
1894 |   private mockCanonicalPayloadHash(obj: unknown): string {
1895 |     const sortKeys = (v: unknown): unknown => {
1896 |       if (Array.isArray(v)) return v.map(sortKeys);
1897 |       if (v && typeof v === 'object') {
1898 |         const out: Record<string, unknown> = {};
1899 |         for (const k of Object.keys(v as Record<string, unknown>).sort()) out[k] = sortKeys((v as Record<string, unknown>)[k]);
1900 |         return out;
1901 |       }
1902 |       return v;
1903 |     };
1904 |     return this.mockHash(JSON.stringify(sortKeys(obj)));
1905 |   }
1906 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> {
1907 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
1908 |     const key = input.idempotencyKey ?? null;
1909 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
1910 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, items: input.items });
1911 |     if (key !== null) {
1912 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'purchase_order' && k.key === key);
1913 |       if (existingKey) {
1914 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
1915 |         const po = (this.state.purchaseOrders ?? []).find((p) => p.id === existingKey.referenceId);
1916 |         if (po) return ok(clone(po));
1917 |       }
1918 |     }
1919 |     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
1920 |     if (!supplier) return err('not_found', 'Supplier not found');
1921 |     let subtotalPaise = 0; let gstPaise = 0;
1922 |     for (const it of input.items) {
1923 |       const prod = this.state.products.find((p) => p.id === it.productId);
1924 |       if (!prod) return err('not_found', 'Product not found');
1925 |       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
1926 |       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
1927 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
1928 |       if (it.batchId && !this.state.batches.some((b) => b.id === it.batchId && b.productId === it.productId)) return err('not_found', 'Batch not found');
1929 |       const lineSub = Math.round(it.qty * it.costPricePaise);
1930 |       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
1931 |       subtotalPaise += lineSub; gstPaise += lineGst;
1932 |     }
1933 |     const pendingBatchCounts = new Map<string, number>();
1934 |     for (const it of input.items) {
1935 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
1936 |       if (!it.batchId) {
1937 |         const cur = pendingBatchCounts.get(prod.id) ?? this.state.batches.filter((x) => x.productId === prod.id).length;
1938 |         if (cur >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
1939 |         pendingBatchCounts.set(prod.id, cur + 1);
1940 |       }
1941 |     }
1942 |     const totalPaise = subtotalPaise + gstPaise;
1943 |     const now = new Date().toISOString();
1944 |     const po: PurchaseOrder = { id: uid('po'), supplierId: supplier.id, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
1945 |     for (const it of input.items) {
1946 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
1947 |       prod.stockQty += it.qty;
1948 |       if (it.batchId) {
1949 |         const b = this.state.batches.find((x) => x.id === it.batchId)!;
1950 |         (b as unknown as { qtyRemaining: number }).qtyRemaining += it.qty;
1951 |       } else {
1952 |         const count = this.state.batches.filter((x) => x.productId === prod.id).length;
1953 |         this.state.batches.push({ id: uid('b'), productId: prod.id, batchCode: generateBatchCode(prod.sku, count + 1), costPricePaise: it.costPricePaise, qtyReceived: it.qty, qtyRemaining: it.qty, expiryDate: null, createdAt: now });
1954 |       }
1955 |     }
1956 |     supplier.creditBalancePaise += totalPaise;
1957 |     supplier.updatedAt = now;
1958 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'charge', note: `PO ${po.id}`, createdAt: now }];
1959 |     this.state.purchaseOrders = [...(this.state.purchaseOrders ?? []), po];
1960 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'purchase_order', key, payloadHash, referenceId: po.id }];
1961 |     this.save();
1962 |     return ok(clone(po));
1963 |   }
1964 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> {
1965 |     return ok(clone(this.state.purchaseOrders ?? []));
1966 |   }
1967 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> {
1968 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
1969 |     const key = input.idempotencyKey ?? null;
1970 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
1971 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, purchaseOrderId: input.purchaseOrderId ?? null, items: input.items });
1972 |     if (key !== null) {
1973 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'debit_note' && k.key === key);
1974 |       if (existingKey) {
1975 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
1976 |         const dn = (this.state.debitNotes ?? []).find((d) => d.id === existingKey.referenceId);
1977 |         if (dn) return ok(clone(dn));
1978 |       }
1979 |     }
1980 |     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
1981 |     if (!supplier) return err('not_found', 'Supplier not found');
1982 |     if (input.purchaseOrderId && !(this.state.purchaseOrders ?? []).some((p) => p.id === input.purchaseOrderId && p.supplierId === input.supplierId)) {
1983 |       return err('not_found', 'Purchase order not found for supplier');
1984 |     }
1985 |     let subtotalPaise = 0; let gstPaise = 0;
1986 |     for (const it of input.items) {
1987 |       const prod = this.state.products.find((p) => p.id === it.productId);
1988 |       if (!prod) return err('not_found', 'Product not found');
1989 |       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
1990 |       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
1991 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
1992 |       const b = this.state.batches.find((x) => x.id === it.batchId && x.productId === it.productId);
1993 |       if (!b) return err('not_found', 'Batch not found');
1994 |       if (it.qty > b.qtyRemaining) return err('insufficient_stock', 'Return qty exceeds batch qtyRemaining');
1995 |       const lineSub = Math.round(it.qty * it.costPricePaise);
1996 |       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
1997 |       subtotalPaise += lineSub; gstPaise += lineGst;
1998 |     }
1999 |     const totalPaise = subtotalPaise + gstPaise;
2000 |     if (totalPaise > supplier.creditBalancePaise) return err('insufficient_dues', 'Debit note exceeds supplier outstanding dues');
2001 |     const now = new Date().toISOString();
2002 |     const dn: DebitNote = { id: uid('dn'), supplierId: supplier.id, purchaseOrderId: input.purchaseOrderId ?? null, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
2003 |     for (const it of input.items) {
2004 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
2005 |       const b = this.state.batches.find((x) => x.id === it.batchId)!;
2006 |       prod.stockQty -= it.qty; (b as unknown as { qtyRemaining: number }).qtyRemaining -= it.qty;
2007 |     }
2008 |     supplier.creditBalancePaise -= totalPaise; supplier.updatedAt = now;
2009 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'payment', note: `DN ${dn.id}`, createdAt: now }];
2010 |     this.state.debitNotes = [...(this.state.debitNotes ?? []), dn];
2011 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'debit_note', key, payloadHash, referenceId: dn.id }];
2012 |     this.save();
2013 |     return ok(clone(dn));
2014 |   }
2015 |   async listDebitNotes(): Promise<Result<DebitNote[]>> {
2016 |     return ok(clone(this.state.debitNotes ?? []));
2017 |   }
2018 | 
2019 |   // --- b-10 license key / lease (mock parity with Rust semantics) ---
2020 |   private evaluateLicense(nowMs: number): { result: LicenseCheckResult; changed: boolean } {
2021 |     if (!this.state.licenseKey) {
2022 |       return { result: { status: 'missing', errorCode: ENTITLEMENT_REQUIRED, message: MSG_MOCK_ENTITLEMENT_REQUIRED }, changed: false };
2023 |     }
2024 |     const parsed = parseMockLicenseKey(this.state.licenseKey);
2025 |     if (!parsed.ok) {
2026 |       return { result: { status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED }, changed: false };
2027 |     }
2028 |     const license = parsed.license;
2029 |     const lease = this.state.lease && this.state.lease.license_key === license.key ? this.state.lease : undefined;
2030 |     if (lease) {
2031 |       const lastSeenMs = parseIsoUtcMs(lease.last_seen);
2032 |       if (lastSeenMs !== null && nowMs < lastSeenMs) {
2033 |         return { result: { status: 'clock_rollback', errorCode: CLOCK_ROLLBACK, message: MSG_MOCK_CLOCK_ROLLBACK }, changed: false };
2034 |       }
2035 |     }
2036 |     const expiresStr = lease?.expires_at ?? license.expires_at;
2037 |     const expiresMs = parseIsoUtcMs(expiresStr) ?? parseIsoUtcMs(license.expires_at);
2038 |     if (expiresMs === null || nowMs >= expiresMs) {
2039 |       return { result: { status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED }, changed: false };
2040 |     }
2041 |     const nowIso = toIsoSecUtc(nowMs);
2042 |     const changed = !lease || lease.last_seen !== nowIso || lease.expires_at !== license.expires_at;
2043 |     const nextLease: Lease = { license_key: license.key, last_seen: nowIso, expires_at: license.expires_at };
2044 |     this.state.license = license;
2045 |     this.state.lease = nextLease;
2046 |     if (changed) this.save();
2047 |     return { result: { status: 'valid', message: MSG_MOCK_LICENSE_VALID }, changed };
2048 |   }
2049 | 
2050 |   async licenseCheck(): Promise<Result<LicenseCheckResult>> {
2051 |     const { result } = this.evaluateLicense(Date.now());
2052 |     return ok(clone(result));
2053 |   }
2054 | 
2055 |   async licenseVerify(key: string): Promise<Result<LicenseCheckResult>> {
2056 |     const parsed = parseMockLicenseKey(key);
2057 |     if (!parsed.ok) return err(parsed.code, parsed.message);
2058 |     const license = parsed.license;
2059 |     const nowMs = Date.now();
2060 |     const expiresMs = parseIsoUtcMs(license.expires_at) ?? 0;
2061 |     if (nowMs >= expiresMs) {
2062 |       return ok({ status: 'expired', errorCode: LICENSE_EXPIRED, message: MSG_MOCK_LICENSE_EXPIRED });
2063 |     }
2064 |     const existing = this.state.lease;
2065 |     if (existing && existing.license_key === license.key) {
2066 |       const lastSeenMs = parseIsoUtcMs(existing.last_seen);
2067 |       if (lastSeenMs !== null && nowMs < lastSeenMs) {
2068 |         return ok({ status: 'clock_rollback', errorCode: CLOCK_ROLLBACK, message: MSG_MOCK_CLOCK_ROLLBACK });
2069 |       }
2070 |     }
2071 |     this.state.licenseKey = license.key;
2072 |     this.state.license = license;
2073 |     this.state.lease = {
2074 |       license_key: license.key,
2075 |       last_seen: toIsoSecUtc(nowMs),
2076 |       expires_at: license.expires_at,
2077 |     };
2078 |     this.save();
2079 |     return ok({ status: 'valid', message: MSG_MOCK_LICENSE_VALID });
2080 |   }
2081 | 
2082 |   async licenseLease(input: LeaseInput): Promise<Result<Lease>> {
2083 |     if (!this.state.licenseKey || this.state.licenseKey !== input.license_key) {
2084 |       return err('entitlement_required', MSG_MOCK_ENTITLEMENT_REQUIRED);
2085 |     }
2086 |     const parsed = parseMockLicenseKey(this.state.licenseKey);
2087 |     if (!parsed.ok) return err(parsed.code, parsed.message);
2088 |     const license = parsed.license;
2089 |     const nowMs = Date.now();
2090 |     const existing = this.state.lease;
2091 |     if (existing && existing.license_key === input.license_key) {
2092 |       const lastSeenMs = parseIsoUtcMs(existing.last_seen);
2093 |       if (lastSeenMs !== null && nowMs < lastSeenMs) {
2094 |         return err('clock_rollback', MSG_MOCK_CLOCK_ROLLBACK);
2095 |       }
2096 |     }
2097 |     const expiresMs = parseIsoUtcMs(license.expires_at) ?? 0;
2098 |     if (nowMs >= expiresMs) return err('license_expired', MSG_MOCK_LICENSE_EXPIRED);
2099 |     const next: Lease = {
2100 |       license_key: input.license_key,
2101 |       last_seen: toIsoSecUtc(nowMs),
2102 |       expires_at: license.expires_at,
2103 |     };
2104 |     this.state.license = license;
2105 |     this.state.lease = next;
2106 |     this.save();
2107 |     return ok(clone(next));
2108 |   }
2109 | 
2110 |   async licenseRefresh(key: string): Promise<Result<LicenseCheckResult>> {
2111 |     return this.licenseVerify(key);
2112 |   }
2113 | }
```

## apps/pos/test-results/.last-run.json
```
   1 | {
   2 |   "status": "failed",
   3 |   "failedTests": [
   4 |     "20303ce107ff83b08748-dd34be9e913be4d6b522"
   5 |   ]
   6 | }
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
 171 | test("roundOff: paise input 50 accepted signed, 100/0.5 rejected", async ({ page }) => {
 172 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 173 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 174 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 175 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
 176 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toBeVisible();
 177 |   await page.getByLabel(/Round-off \(paise\)/).fill("100");
 178 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 179 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
 180 |   await page.getByLabel(/Round-off \(paise\)/).fill("0.5");
 181 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 182 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
 183 |   await page.getByLabel(/Round-off \(paise\)/).fill("50");
 184 |   await expect(page.getByText(/Round-off ₹0\.50/)).toBeVisible();
 185 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 186 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 187 |   await expect(page.getByText(/Round-off\s+₹0\.50/).first()).toBeVisible();
 188 |   await expect(page.getByText(/Total\s+₹28\.50/).first()).toBeVisible();
 189 | });
 190 | 
 191 | test("negative round-off -50 paise shows signed Round-off -₹0.50 in sheet and receipt", async ({ page }) => {
 192 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 193 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 194 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 195 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
 196 |   await page.getByLabel(/Round-off \(paise\)/).fill("-50");
 197 |   await expect(page.getByText(/Round-off -₹0\.50/)).toBeVisible();
 198 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 199 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 200 |   await expect(page.getByText(/Round-off\s+-₹0\.50/).first()).toBeVisible();
 201 |   await expect(page.getByText(/Total\s+₹27\.50/).first()).toBeVisible();
 202 | });
 203 | 
 204 | test("backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0)", () => {
 205 |   // Client preview: rows 0,1 invalid; row 2 valid. validEntries = [row 2].
 206 |   const parsed = parseImportInput(JSON.stringify([
 207 |     { name: "", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null },
 208 |     { name: "Bad GST", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 7, barcode: null },
 209 |     { name: "Good Row", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null },
 210 |   ]));
 211 |   expect(parsed.ok).toBe(true);
 212 |   if (!parsed.ok) return;
 213 |   const importPreview = parsed.preview;
 214 |   const validEntries = importPreview.rows.filter((r) => r.valid && r.product);
 215 |   expect(validEntries).toHaveLength(1);
 216 |   expect(validEntries[0].index).toBe(2);
 217 | 
 218 |   // Simulate a backend rejection of the first (only) submitted valid row:
 219 |   // backend error index 0 is validEntries-relative and must map back to
 220 |   // original preview row 2 via validEntries[e.index]?.index.
 221 |   const backendErrors = [{ index: 0, valid: false, product: null, error: "duplicate sku" }];
 222 |   const mappedRowIndex = validEntries[backendErrors[0].index]?.index;
 223 |   expect(mappedRowIndex).toBe(2);
 224 | 
 225 |   // Total error count adds backend errors instead of hiding them behind a
 226 |   // preview errorCount of 0: (preview.errorCount ?? 0) + errors.length.
 227 |   expect((importPreview.errorCount ?? 0) + backendErrors.length).toBe(3);
 228 |   const zeroPreview = { errorCount: 0 } as { errorCount?: number };
 229 |   expect((zeroPreview.errorCount ?? 0) + backendErrors.length).toBe(1);
 230 |   expect((undefined ?? 0) + backendErrors.length).toBe(1);
 231 | });
 232 | 
 233 | test("checkout success auto-scrolls and focuses receipt heading", async ({ page }) => {
 234 |   await page.getByLabel(/Search products/).fill("Tata Salt");
 235 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
 236 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 237 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 238 |   await expect(page.locator("#receipt-heading")).toBeVisible();
 239 |   expect(await page.locator("#receipt-heading").getAttribute("tabindex")).toBe("-1");
 240 |   await expect(page.locator("#receipt-heading")).toBeFocused();
 241 | });
 242 | 
 243 | test("import result resets when import text is edited after a successful import", async ({ page }) => {
 244 |   await page.goto("/inventory");
 245 |   await page.getByRole("button", { name: "Import JSON" }).click();
 246 |   const payload = JSON.stringify([{
 247 |     name: "Reset Check Atta", sellingPriceRupees: 100, costPriceRupees: 80,
 248 |     stockQty: 5, unit: "pcs", gstRatePercent: 0, barcode: "RESET-001",
 249 |   }]);
 250 |   await page.getByLabel(/Products JSON/).fill(payload);
 251 |   await page.getByRole("button", { name: "Import 1 Valid Items" }).click();
 252 |   await expect(page.getByText(/Imported 1 Valid Items, 0 row errors/).first()).toBeVisible();
 253 |   // Editing the input clears the stale importResult banner.
 254 |   await page.getByLabel(/Products JSON/).fill(payload.replace("Reset Check Atta", "Reset Check Atta 2"));
 255 |   await expect(page.getByText(/Imported 1 Valid Items, 0 row errors/)).toHaveCount(0);
 256 | });
 257 | 
 258 | test("Cancel buttons on Add Product and Bulk Import sheets", async ({ page }) => {
 259 |   await page.goto("/inventory");
 260 |   await page.getByRole("button", { name: "Add product" }).click();
 261 |   await expect(page.getByRole("button", { name: "Cancel", exact: true })).toBeVisible();
 262 |   await page.getByRole("button", { name: "Cancel", exact: true }).click();
 263 |   await expect(page.getByRole("button", { name: "Save product" })).toBeHidden();
 264 | 
 265 |   await page.getByRole("button", { name: "Import JSON" }).click();
 266 |   await expect(page.getByRole("button", { name: "Cancel", exact: true })).toBeVisible();
 267 |   await page.getByRole("button", { name: "Cancel", exact: true }).click();
 268 |   await expect(page.getByRole("button", { name: /^Import \d+ Valid Items/ })).toBeHidden();
 269 | });
 270 | 
 271 | test("bottom nav: 4 tabs equal flex widths, labels never truncated", async ({ page }) => {
 272 |   const labels = ["Bill", "Stock", "Khata", "Acc"];
 273 |   const boxes = [];
 274 |   for (const label of labels) {
 275 |     const btn = page.getByRole("button", { name: label, exact: true });
 276 |     await expect(btn).toBeVisible();
 277 |     const box = await btn.boundingBox();
 278 |     expect(box, `${label} box`).not.toBeNull();
 279 |     boxes.push(box!);
 280 |     expect(box!.height).toBeGreaterThanOrEqual(44);
 281 |   }
 282 |   const widths = boxes.map((b) => b.width);
 283 |   expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(2);
 284 | 
 285 |   // Still equal (and untruncated) at 360px wide.
 286 |   await page.setViewportSize({ width: 360, height: 740 });
 287 |   const widths360 = [];
 288 |   for (const label of labels) {
 289 |     const box = await page.getByRole("button", { name: label, exact: true }).boundingBox();
 290 |     expect(box, `${label} box @360`).not.toBeNull();
 291 |     widths360.push(box!.width);
 292 |   }
 293 |   expect(Math.max(...widths360) - Math.min(...widths360)).toBeLessThanOrEqual(2);
 294 | });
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
  79 | function mockB64Url(input: string | Uint8Array): string {
  80 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  81 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  82 | }
  83 | function mockLicenseKey(): string {
  84 |   const now = Date.now();
  85 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  86 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  87 |   const sig = new Uint8Array(64).fill(7);
  88 |   return `${mockB64Url(json)}.${mockB64Url(sig)}`;
  89 | }
  90 | async function seedMockLicense(page: Page) {
  91 |   await page.evaluate((key: string) => {
  92 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  93 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  94 |     st.licenseKey = key;
  95 |     delete st.lease;
  96 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  97 |   }, mockLicenseKey());
  98 |   await page.reload();
  99 | }
 100 | 
 101 | async function resetPage(page: Page) {
 102 |   await page.goto("/");
 103 |   await page.evaluate(() => localStorage.clear());
 104 |   await page.reload();
 105 |   await seedMockLicense(page);
 106 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 107 |   await expect(page.getByLabel(/Search products/)).toBeVisible();
 108 | }
 109 | test.beforeEach(async ({ page }) => { await resetPage(page); });
 110 | 
 111 | test("settings: Counter Hardware card, printer list, Save & Test Print, auto-print toggle", async ({ page }) => {
 112 |   await page.getByRole("button", { name: "Account" }).click();
 113 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 114 |   await expect(page.getByRole("heading", { name: "Counter Hardware" })).toBeVisible();
 115 |   await page.getByRole("button", { name: "Scan / Refresh Printers" }).click();
 116 |   await expect(page.getByText(/RPP02N \(Mock\)/).first()).toBeVisible();
 117 |   await page.getByRole("button", { name: /Select USB Printer \(Mock\)/ }).click();
 118 |   await page.getByRole("button", { name: "Auto-Print OFF" }).click();
 119 |   await expect(page.getByRole("button", { name: "Auto-Print ON" })).toBeVisible();
 120 |   await page.getByRole("button", { name: "Save & Test Print" }).click();
 121 |   await expect(page.getByText(/Settings saved/).first()).toBeVisible();
 122 | });
 123 | 
 124 | test("settings: desktop HID scanner test captures rapid burst (desktop only)", async ({ page }) => {
 125 |   const width = page.viewportSize()?.width ?? 1280;
 126 |   await page.getByRole("button", { name: "Account" }).click();
 127 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 128 |   await expect(page.getByText(/Desktop Scanner Test/)).toBeVisible();
 129 |   if (width > 600) {
 130 |     await page.evaluate(() => {
 131 |       const fire = (key: string) =>
 132 |         window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
 133 |       for (const ch of "8901234") fire(ch);
 134 |       fire("Enter");
 135 |     });
 136 |     await expect(page.getByText(/Last scan OK: 8901234/)).toBeVisible();
 137 |   } else {
 138 |     await expect(page.getByText(/Waiting for scan/)).toBeVisible();
 139 |   }
 140 | });
 141 | 
 142 | test("settings: HID burst over 128 chars is discarded (bounded buffer)", async ({ page }) => {
 143 |   const width = page.viewportSize()?.width ?? 1280;
 144 |   test.skip(width <= 600, "desktop HID only");
 145 |   await page.getByRole("button", { name: "Account" }).click();
 146 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 147 |   await expect(page.getByText(/Desktop Scanner Test/)).toBeVisible();
 148 |   await page.evaluate(() => {
 149 |     const fire = (key: string) =>
 150 |       window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
 151 |     for (let i = 0; i < 200; i++) fire("a");
 152 |     fire("Enter");
 153 |   });
 154 |   await expect(page.getByText(/Last scan OK: a+/)).toHaveCount(0);
 155 |   // A subsequent well-formed burst still scans (bound does not wedge the hook).
 156 |   await page.evaluate(() => {
 157 |     const fire = (key: string) =>
 158 |       window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
 159 |     for (const ch of "8901234") fire(ch);
 160 |     fire("Enter");
 161 |   });
 162 |   await expect(page.getByText(/Last scan OK: 8901234/)).toBeVisible();
 163 | });
 164 | 
 165 | test("variant sheet: duplicate barcode scan offers variants with unit, tap adds to cart", async ({ page }) => {
 166 |   await page.goto("/inventory");
 167 |   await page.getByRole("button", { name: "Import JSON" }).click();
 168 |   const payload = JSON.stringify([
 169 |     { name: "Variant Cola 250ml", sellingPriceRupees: 10, costPriceRupees: 8, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "VAR-B04-1" },
 170 |     { name: "Variant Cola 750ml", sellingPriceRupees: 25, costPriceRupees: 20, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "VAR-B04-1" },
 171 |   ]);
 172 |   await page.getByLabel(/Products JSON/).fill(payload);
 173 |   await page.getByRole("button", { name: "Import 2 Valid Items" }).click();
 174 |   await expect(page.getByText(/Imported 2 Valid Items/).first()).toBeVisible();
 175 |   await page.keyboard.press("Escape");
 176 |   await page.goto("/bill");
 177 |   await page.getByLabel(/Search products/).fill("VAR-B04-1");
 178 |   await page.getByRole("button", { name: "Scan barcode" }).click();
 179 |   await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
 180 |   await expect(page.getByText(/Variant Cola 250ml/).first()).toBeVisible();
 181 |   await expect(page.getByText(/Stock 20 pcs/).first()).toBeVisible();
 182 |   await page.getByRole("button", { name: /Add Variant Cola 750ml/ }).last().click();
 183 |   await expect(page.getByText(/Variant Cola 750ml/).first()).toBeVisible();
 184 |   await expect(page.getByText(/1 pcs • ₹25\.00/)).toBeVisible();
 185 | });
 186 | 
 187 | async function fireBurst(page: Page, code: string) {
 188 |   await page.evaluate((c: string) => {
 189 |     (document.activeElement as HTMLElement | null)?.blur?.();
 190 |     const fire = (key: string) =>
 191 |       window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
 192 |     for (const ch of c) fire(ch);
 193 |     fire("Enter");
 194 |   }, code);
 195 | }
 196 | 
 197 | test("desktop HID burst on BillScreen adds to cart; ignored while Settings/Checkout open", async ({ page }) => {
 198 |   const width = page.viewportSize()?.width ?? 1280;
 199 |   test.skip(width <= 600, "desktop HID only");
 200 |   // Valid burst on BillScreen (no sheet open) scans Tata Salt via its barcode.
 201 |   await fireBurst(page, "890100100001");
 202 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
 203 |   // Settings open: BillScreen HID gated off; Settings' own scanner test captures instead.
 204 |   await page.getByRole("button", { name: "Account" }).click();
 205 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 206 |   await expect(page.getByRole("heading", { name: "Counter Hardware" })).toBeVisible();
 207 |   await fireBurst(page, "SKU-001");
 208 |   await expect(page.getByText(/Last scan OK: SKU-001/)).toBeVisible();
 209 |   await page.keyboard.press("Escape");
 210 |   await expect(page.getByText(/1 pcs • ₹485\.00/)).toHaveCount(0);
 211 |   // Checkout open: burst ignored.
 212 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 213 |   await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
 214 |   await fireBurst(page, "SKU-001");
 215 |   await page.keyboard.press("Escape");
 216 |   await expect(page.getByText(/1 pcs • ₹485\.00/)).toHaveCount(0);
 217 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
 218 | });
 219 | 
 220 | test("desktop HID burst ignored while Variant sheet open", async ({ page }) => {
 221 |   const width = page.viewportSize()?.width ?? 1280;
 222 |   test.skip(width <= 600, "desktop HID only");
 223 |   await page.goto("/inventory");
 224 |   await page.getByRole("button", { name: "Import JSON" }).click();
 225 |   const payload = JSON.stringify([
 226 |     { name: "Gate Cola 250ml", sellingPriceRupees: 10, costPriceRupees: 8, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "GATE-B04-1" },
 227 |     { name: "Gate Cola 750ml", sellingPriceRupees: 25, costPriceRupees: 20, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "GATE-B04-1" },
 228 |   ]);
 229 |   await page.getByLabel(/Products JSON/).fill(payload);
 230 |   await page.getByRole("button", { name: "Import 2 Valid Items" }).click();
 231 |   await expect(page.getByText(/Imported 2 Valid Items/).first()).toBeVisible();
 232 |   await page.keyboard.press("Escape");
 233 |   await page.goto("/bill");
 234 |   await page.getByLabel(/Search products/).fill("GATE-B04-1");
 235 |   await page.getByRole("button", { name: "Scan barcode" }).click();
 236 |   await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
 237 |   // Burst while variant sheet open must NOT add Tata Salt.
 238 |   await fireBurst(page, "890100100001");
 239 |   await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
 240 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toHaveCount(0);
 241 |   // Picking a variant still works and adds only that variant.
 242 |   await page.getByRole("button", { name: /Add Gate Cola 750ml/ }).last().click();
 243 |   await expect(page.getByText(/1 pcs • ₹25\.00/)).toBeVisible();
 244 | });
```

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
 193 |   await page.getByRole("button", { name: "Account", exact: true }).click();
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
 230 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
 231 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toBeVisible();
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
  93 |   // b-10: Stone/Y2K theme selector moved from top bar to Account -> Store Settings.
  94 |   await expect(page.getByRole("button", { name: /Switch to Y2K theme/ })).toHaveCount(0);
  95 |   await page.getByRole("button", { name: "Account", exact: true }).click();
  96 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  97 |   const themeSel = page.getByRole("combobox", { name: "Theme" });
  98 |   await themeSel.click();
  99 |   await page.getByRole("option", { name: "Y2K", exact: true }).click();
 100 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
 101 |   await page.reload();
 102 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 103 |   await page.getByRole("button", { name: "Account", exact: true }).click();
 104 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 105 |   await page.getByRole("combobox", { name: "Theme" }).click();
 106 |   await page.getByRole("option", { name: "Stone", exact: true }).click();
 107 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("stone");
 108 | });
 109 | 
 110 | test("D3 desktop content is centered within a 420px column", async ({ page }) => {
 111 |   test.skip((page.viewportSize()?.width ?? 0) < 1024, "desktop only");
 112 |   const box = await page.getByRole("heading", { name: "Billing" }).boundingBox();
 113 |   expect(box).not.toBeNull();
 114 |   expect(box!.width).toBeLessThanOrEqual(420);
 115 |   expect(box!.x).toBeGreaterThanOrEqual((1280 - 420) / 2 - 2);
 116 | });
 117 | 
 118 | test("D6+D7+D8 customers: filter chips with counts, Due>Advance>Settled sort, Advance badge format", async ({ page }) => {
 119 |   await page.goto("/customers");
 120 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 121 |   for (const chip of ["All (5)", "Due (3)", "Advance (1)", "Settled (1)"]) {
 122 |     await expect(page.getByRole("button", { name: chip, exact: true })).toBeVisible();
 123 |   }
 124 |   const order = await page.evaluate(() => {
 125 |     const names = ["Ramesh Gupta", "Sunita Devi", "Imran Sheikh", "Priya Nair", "Arjun Patel"];
 126 |     const seen: string[] = [];
 127 |     const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 128 |     let node: Node | null;
 129 |     while ((node = walker.nextNode())) {
 130 |       const text = (node.nodeValue ?? "").trim();
 131 |       if (names.includes(text) && !seen.includes(text)) seen.push(text);
 132 |     }
 133 |     return seen;
 134 |   });
 135 |   expect(order.slice(0, 3)).toEqual(["Ramesh Gupta", "Imran Sheikh", "Arjun Patel"]);
 136 |   expect(order).toContain("Priya Nair");
 137 |   expect(order[order.length - 1]).toBe("Sunita Devi");
 138 |   await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
 139 |   await expect(page.getByText(/Settled/).first()).toBeVisible();
 140 |   await page.getByRole("button", { name: "Advance (1)", exact: true }).click();
 141 |   await expect(page.getByRole("button", { name: "Record payment for Priya Nair" })).toBeVisible();
 142 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toHaveCount(0);
 143 |   await page.getByRole("button", { name: "All (5)", exact: true }).click();
 144 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toBeVisible();
 145 | });
 146 | 
 147 | test("D6 add-customer form creates a customer; invalid input fails inline (b-07b)", async ({ page }) => {
 148 |   await page.goto("/customers");
 149 |   await page.getByRole("button", { name: "Add customer" }).click();
 150 |   await page.getByLabel(/New customer name/).fill("B07 New Person");
 151 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 152 |   await page.getByRole("button", { name: "Create customer" }).click();
 153 |   await expect(page.getByText("B07 New Person").first()).toBeVisible();
 154 |   // Blank name -> typed inline error, no row.
 155 |   await page.getByRole("button", { name: "Add customer" }).click();
 156 |   await page.getByLabel(/New customer name/).fill("   ");
 157 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 158 |   await page.getByRole("button", { name: "Create customer" }).click();
 159 |   await expect(page.getByText("Customer name is required").first()).toBeVisible();
 160 |   // Bad phone digits -> typed inline error.
 161 |   await page.getByLabel(/New customer name/).fill("Bad Phone");
 162 |   await page.getByLabel(/New customer phone/).fill("123");
 163 |   await page.getByRole("button", { name: "Create customer" }).click();
 164 |   await expect(page.getByText("Invalid phone").first()).toBeVisible();
 165 | });
 166 | 
 167 | test("D6 created customer persists across reload (mock localStorage)", async ({ page }) => {
 168 |   await page.goto("/customers");
 169 |   await page.getByRole("button", { name: "Add customer" }).click();
 170 |   await page.getByLabel(/New customer name/).fill("B07 Persist Person");
 171 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 172 |   await page.getByRole("button", { name: "Create customer" }).click();
 173 |   await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
 174 |   await page.reload();
 175 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 176 |   await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
 177 | });
 178 | 
 179 | test("D7 checkout add-customer creates and auto-selects the new customer", async ({ page }) => {
 180 |   await page.goto("/bill");
 181 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 182 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 183 |   await page.getByRole("button", { name: /Add new customer/ }).click();
 184 |   await page.getByLabel(/New customer name/).fill("B07 Checkout Person");
 185 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 186 |   await page.getByRole("button", { name: "Create customer" }).click();
 187 |   await expect(page.getByText(/B07 Checkout Person — Settled/).first()).toBeVisible();
 188 | });
 189 | 
 190 | test("D8 cap: mock seeded at MAX_CUSTOMERS=10000; next create fails max_customers, count unchanged", async () => {
 191 |   const map = new Map<string, string>();
 192 |   (globalThis as Record<string, unknown>).localStorage = {
 193 |     getItem: (k: string) => map.get(k) ?? null,
 194 |     setItem: (k: string, v: string) => { map.set(k, v); },
 195 |     removeItem: (k: string) => { map.delete(k); },
 196 |     clear: () => { map.clear(); },
 197 |   };
 198 |   const api = new MockPosApi();
 199 |   const raw = map.get("hal-khata-pos-v1");
 200 |   expect(raw).not.toBeNull();
 201 |   const parsed = JSON.parse(raw!) as { customers: unknown[] };
 202 |   parsed.customers = Array.from({ length: MAX_CUSTOMERS }, (_, i) => ({ id: `c-cap-${i}`, name: `Cap ${i}`, phone: "", creditBalancePaise: 0 }));
 203 |   const payload = JSON.stringify(parsed);
 204 |   map.set("hal-khata-pos-v1", payload);
 205 |   // API seam: addCustomer at cap -> max_customers; count unchanged.
 206 |   const apiCapped = new MockPosApi();
 207 |   const over = await apiCapped.addCustomer({ name: "Too Many", phone: "9999999999" });
 208 |   expect(over.ok).toBe(false);
 209 |   if (!over.ok) expect(over.error.code).toBe("max_customers");
 210 |   const list = await apiCapped.listCustomers();
 211 |   expect(list.ok && list.value.length).toBe(MAX_CUSTOMERS);
 212 | });
 213 | 
 214 | test("D5 store settings Invoice Prefix saves and survives reload", async ({ page }) => {
 215 |   await page.goto("/");
 216 |   await page.getByRole("button", { name: "Account" }).click();
 217 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 218 |   const prefixInput = page.getByLabel(/Invoice Prefix/);
 219 |   await expect(prefixInput).toHaveValue("INV");
 220 |   await prefixInput.fill("RKSTO");
 221 |   await page.getByRole("button", { name: "Save settings" }).click();
 222 |   await page.reload();
 223 |   await page.getByRole("button", { name: "Account" }).click();
 224 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 225 |   await expect(page.getByLabel(/Invoice Prefix/)).toHaveValue("RKSTO");
 226 | });
 227 | 
 228 | test("D6 invoiceNo uses the saved prefix (RKSTO/<fy>/AA01)", async ({ page }) => {
 229 |   const map = new Map<string, string>();
 230 |   (globalThis as Record<string, unknown>).localStorage = {
 231 |     getItem: (k: string) => map.get(k) ?? null,
 232 |     setItem: (k: string, v: string) => { map.set(k, v); },
 233 |     removeItem: (k: string) => { map.delete(k); },
 234 |     clear: () => { map.clear(); },
 235 |   };
 236 |   const api = new MockPosApi();
 237 |   const raw = map.get("hal-khata-pos-v1");
 238 |   expect(raw).not.toBeNull();
 239 |   const parsed = JSON.parse(raw!) as { storeSettings: { invoicePrefix?: string }; licenseKey?: string };
 240 |   parsed.storeSettings.invoicePrefix = "RKSTO";
 241 |   parsed.licenseKey = mockLicenseKey();
 242 |   const payload = JSON.stringify(parsed);
 243 |   await page.goto("/bill");
 244 |   await page.evaluate((json: string) => { localStorage.setItem("hal-khata-pos-v1", json); }, payload);
 245 |   await page.reload();
 246 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 247 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 248 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 249 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 250 |   await expect(page.getByText(new RegExp(`Invoice ${formatInvoiceNo("RKSTO", fyScopeKeyFromUtcMs(Date.now()), 1)}`))).toBeVisible();
 251 | });
 252 | 
 253 | test("D9+D10 khata BottomSheet format and record-payment inline parser", async ({ page }) => {
 254 |   await page.goto("/customers");
 255 |   await page.getByRole("button", { name: "View khata for Ramesh Gupta" }).click();
 256 |   await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toBeVisible();
 257 |   await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Charge/).first()).toBeVisible();
 258 |   await expect(page.getByText(/\+₹2450\.00/).first()).toBeVisible();
 259 |   await page.getByRole("button", { name: "Close khata" }).click();
 260 |   await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toHaveCount(0);
 261 | 
 262 |   await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
 263 |   await page.getByLabel(/Amount/).fill("abc");
 264 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
 265 |   await expect(page.getByText(/Enter valid amount/).first()).toBeVisible();
 266 |   await page.getByLabel(/Amount/).fill("100");
 267 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
 268 |   await expect(page.getByText(/Balance ₹2350\.00/).first()).toBeVisible();
 269 | });
 270 | 
 271 | test("D11 inventory: mobile 2-row cards, desktop table with 3 actions", async ({ page }) => {
 272 |   await page.goto("/inventory");
 273 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 274 |   const width = page.viewportSize()?.width ?? 1280;
 275 |   if (width < 768) {
 276 |     await expect(page.locator("table")).toHaveCount(0);
 277 |     await expect(page.getByText("Tata Salt 1kg").first()).toBeVisible();
 278 |     await expect(page.getByText("OK").first()).toBeVisible();
 279 |   } else {
 280 |     await expect(page.locator("table").first()).toBeVisible();
 281 |   }
 282 |   for (const action of ["Restock Tata Salt 1kg", "Edit Tata Salt 1kg", "Details Tata Salt 1kg"]) {
 283 |     await expect(page.getByRole("button", { name: action }).first()).toBeVisible();
 284 |   }
 285 | });
 286 | 
 287 | test("D12 packaged stepper steps by 1 and trash icon removes the line", async ({ page }) => {
 288 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 289 |   await expect(page.getByText(/1 pcs • ₹28\.00/).first()).toBeVisible();
 290 |   await page.getByRole("button", { name: /Increase quantity of Tata Salt/ }).click();
 291 |   await expect(page.getByText(/2 pcs •/).first()).toBeVisible();
 292 |   await page.getByRole("button", { name: /Decrease quantity of Tata Salt/ }).click();
 293 |   await expect(page.getByText(/1 pcs •/).first()).toBeVisible();
 294 |   await page.getByRole("button", { name: /Remove Tata Salt/ }).click();
 295 |   await expect(page.getByText(/Cart is empty/).first()).toBeVisible();
 296 | });
 297 | 
 298 | test("D12 loose g item: editable decimal qty, + steps by 100 (250 -> 350)", async ({ page }) => {
 299 |   await page.goto("/inventory");
 300 |   await page.getByRole("button", { name: "Add product" }).click();
 301 |   await page.getByLabel(/Product name/).fill("B07 Jeera Loose");
 302 |   await page.getByLabel(/Selling price/).fill("10");
 303 |   await page.getByLabel(/MRP/).fill("12");
 304 |   await page.getByLabel(/Cost/).fill("6");
 305 |   await page.getByLabel(/Stock qty/).fill("1000");
 306 |   await page.getByRole("combobox", { name: "Unit" }).click();
 307 |   await page.getByRole("option", { name: "g", exact: true }).click();
 308 |   await page.getByRole("button", { name: "Save product" }).click();
 309 |   await expect(page.getByText(/B07 Jeera Loose/).first()).toBeVisible();
 310 | 
 311 |   await page.goto("/bill");
 312 |   await addProduct(page, "B07 Jeera", "B07 Jeera Loose");
 313 |   await page.getByRole("button", { name: /Edit quantity of B07 Jeera Loose/ }).click();
 314 |   await page.getByLabel(/Quantity/).fill("250");
 315 |   await page.getByRole("button", { name: "Save quantity" }).click();
 316 |   await expect(page.getByText(/250 g •/).first()).toBeVisible();
 317 |   await page.getByRole("button", { name: /Increase quantity of B07 Jeera Loose/ }).click();
 318 |   await expect(page.getByText(/350 g •/).first()).toBeVisible();
 319 | });
 320 | 
 321 | test("D13+D14 checkout combobox search, Advance+Khata fail-closed, Walk-in, GST/discount labels", async ({ page }) => {
 322 |   await addProduct(page, "Parle-G", "Parle-G Biscuits");
 323 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 324 |   await page.getByLabel(/Search customers/).fill("Priya");
 325 |   await page.getByRole("combobox", { name: "Customer" }).click();
 326 |   await expect(page.getByRole("option", { name: /Priya Nair/ })).toBeVisible();
 327 |   await expect(page.getByRole("option", { name: /Ramesh Gupta/ })).toHaveCount(0);
 328 |   await page.getByRole("option", { name: /Priya Nair/ }).click();
 329 |   await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
 330 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 331 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 332 |   await expect(page.getByText(/Advance customers cannot use Khata/).first()).toBeVisible();
 333 |   await expect(page.getByRole("button", { name: "Confirm checkout" })).toBeVisible();
 334 | 
 335 |   await page.getByRole("combobox", { name: "Customer" }).click();
 336 |   await page.getByRole("option", { name: "Walk-in", exact: true }).click();
 337 |   await page.getByRole("button", { name: "Cash", exact: true }).click();
 338 |   await expect(page.getByText(/Incl\. CGST ₹\d+\.\d{2} • Incl\. SGST ₹\d+\.\d{2}/).first()).toBeVisible();
 339 |   await page.getByLabel(/Discount/).fill("10");
 340 |   await expect(page.getByText(/Discount\s*−₹10\.00/).first()).toBeVisible();
 341 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 342 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 343 | });
 344 | 
 345 | test("D13 stale customerId fails closed at the api seam (not_found, never Walk-in)", async () => {
 346 |   const map = new Map<string, string>();
 347 |   (globalThis as Record<string, unknown>).localStorage = {
 348 |     getItem: (k: string) => map.get(k) ?? null,
 349 |     setItem: (k: string, v: string) => { map.set(k, v); },
 350 |     removeItem: (k: string) => { map.delete(k); },
 351 |     clear: () => { map.clear(); },
 352 |   };
 353 |   const api = new MockPosApi();
 354 |   await api.licenseVerify(mockLicenseKey());
 355 |   await api.addToCart("p-2", 1);
 356 |   const stale = await api.checkout({ paymentMode: "credit_khata", customerId: "ghost-customer" });
 357 |   expect(stale.ok).toBe(false);
 358 |   if (!stale.ok) expect(stale.error.code).toBe("not_found");
 359 |   // Explicit Walk-in (no customerId) is the only null path and still succeeds.
 360 |   const walkin = await api.checkout({ paymentMode: "cash" });
 361 |   expect(walkin.ok).toBe(true);
 362 | });
 363 | 
 364 | test("D15 history: Walk-in label, local date, no duplicate WhatsApp inside expanded receipt", async ({ page }) => {
 365 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 366 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 367 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 368 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 369 |   await page.getByRole("button", { name: "History", exact: true }).click();
 370 |   await page.getByRole("button", { name: "Open History page", exact: true }).click();
 371 |   await expect(page.getByText(/Walk-in/).first()).toBeVisible();
 372 |   await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Walk-in • cash/).first()).toBeVisible();
 373 |   await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
 374 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" }).first()).toBeVisible();
 375 |   await expect(page.getByRole("button", { name: "Share on WhatsApp", exact: true })).toHaveCount(0);
 376 |   await expect(page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) })).toBeVisible();
 377 | });
 378 | 
 379 | test("D16 account drawer: flat rows, one default-closed Drive/Backup accordion, Not connected badge, no Disconnect, no Invoice Settings", async ({ page }) => {
 380 |   await page.getByRole("button", { name: "Account", exact: true }).click();
 381 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 382 |   // b-10: flat rows + single default-closed accordion holding Drive Sync + Offline Backup.
 383 |   for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
 384 |     await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
 385 |   }
 386 |   await expect(page.getByText(/Legal:/)).toBeVisible();
 387 |   await expect(page.getByText(/Invoice Settings/)).toHaveCount(0);
 388 |   await expect(page.getByText("Not connected").first()).toBeVisible();
 389 |   await expect(page.getByRole("button", { name: /Disconnect Google Drive/ })).toHaveCount(0);
 390 |   // Accordion default closed: Drive + Offline Backup contents hidden.
 391 |   const acc = page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true });
 392 |   await expect(acc).toBeVisible();
 393 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
 394 |   await acc.click();
 395 |   await expect(page.getByText("Google Drive Sync")).toBeVisible();
 396 |   await expect(page.getByRole("heading", { name: "Offline Backup", exact: true })).toBeVisible();
 397 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeVisible();
 398 |   // Single open accordion: clicking collapses again.
 399 |   await acc.click();
 400 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
 401 |   await page.getByRole("button", { name: "Close account" }).click();
 402 |   await expect(page.getByRole("heading", { name: "Account" })).toHaveCount(0);
 403 | });
```

## apps/pos/tests/b08.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | 
   3 | function mockB64Url(input: string | Uint8Array): string {
   4 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
   5 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
   6 | }
   7 | function mockLicenseKey(): string {
   8 |   const now = Date.now();
   9 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  10 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  11 |   const sig = new Uint8Array(64).fill(7);
  12 |   return `${mockB64Url(json)}.${mockB64Url(sig)}`;
  13 | }
  14 | async function seedMockLicense(page: Page) {
  15 |   await page.evaluate((key: string) => {
  16 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  17 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  18 |     st.licenseKey = key;
  19 |     delete st.lease;
  20 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  21 |   }, mockLicenseKey());
  22 |   await page.reload();
  23 | }
  24 | 
  25 | async function resetPage(page: Page) {
  26 |   await page.goto("/");
  27 |   await page.evaluate(() => localStorage.clear());
  28 |   await page.reload();
  29 |   await seedMockLicense(page);
  30 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  31 | }
  32 | 
  33 | async function addProduct(page: Page, search: string, name: string) {
  34 |   await page.getByLabel(/Search products/).fill(search);
  35 |   await page.getByRole("button", { name: `Add ${name}` }).click();
  36 | }
  37 | 
  38 | async function patchState(page: Page, patch: (state: Record<string, unknown>) => void) {
  39 |   await page.evaluate((fnBody: string) => {
  40 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  41 |     if (!raw) throw new Error("mock state missing");
  42 |     const state = JSON.parse(raw) as Record<string, unknown>;
  43 |     new Function("state", fnBody)(state);
  44 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(state));
  45 |   }, `(${patch.toString()})(state);`);
  46 |   await page.reload();
  47 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  48 | }
  49 | 
  50 | test.beforeEach(async ({ page }) => {
  51 |   await resetPage(page);
  52 | });
  53 | 
  54 | test("D1 account drawer: flat rows, one default-closed Drive/Backup accordion, badge + Client ID visibility", async ({ page }) => {
  55 |   await page.getByRole("button", { name: "Account", exact: true }).click();
  56 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  57 |   // b-10: flat rows always visible.
  58 |   for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
  59 |     await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
  60 |   }
  61 |   await expect(page.getByText(/Legal:/)).toBeVisible();
  62 |   // One default-closed accordion holding Drive Sync + Offline Backup.
  63 |   const acc = page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true });
  64 |   await expect(acc).toBeVisible();
  65 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
  66 |   await expect(page.getByLabel(/Google Client ID/)).toBeHidden();
  67 | 
  68 |   // Default seed: not connected -> warning badge; Client ID input present when accordion opened.
  69 |   const notConnected = page.locator('[data-variant="warning"]', { hasText: "Not connected" });
  70 |   await expect(notConnected).toBeVisible();
  71 |   await acc.click();
  72 |   await expect(page.getByText("Google Drive Sync")).toBeVisible();
  73 |   await expect(page.getByRole("heading", { name: "Offline Backup", exact: true })).toBeVisible();
  74 |   await expect(page.getByLabel(/Google Client ID/)).toBeVisible();
  75 |   // Single open accordion: clicking again collapses, hiding Drive/Backup contents.
  76 |   await acc.click();
  77 |   await expect(page.getByLabel(/Google Client ID/)).toBeHidden();
  78 |   await expect(notConnected).toBeVisible();
  79 | 
  80 |   // Connected state: success badge, no Client ID field.
  81 |   await patchState(page, (state) => {
  82 |     const s = state as { storeSettings: Record<string, unknown> };
  83 |     s.storeSettings.googleEmail = "owner@example.com";
  84 |   });
  85 |   await page.getByRole("button", { name: "Account", exact: true }).click();
  86 |   await expect(page.locator('[data-variant="success"]', { hasText: "Drive connected" })).toBeVisible();
  87 |   await expect(page.getByText("Not connected", { exact: true })).toHaveCount(0);
  88 |   await page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true }).click();
  89 |   await expect(page.getByText(/Google Account: owner@example\.com/)).toBeVisible();
  90 |   await expect(page.getByLabel(/Google Client ID/)).toHaveCount(0);
  91 |   await expect(page.getByRole("button", { name: /Disconnect Google Drive/ })).toBeVisible();
  92 | });
  93 | 
  94 | test("D2 checkout: Add button precedes Customer selector, live filter, single selected name", async ({ page }) => {
  95 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  96 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  97 |   const sheet = page.locator('dialog[aria-label="Checkout"]');
  98 |   await expect(sheet).toBeVisible();
  99 | 
 100 |   const addBtn = sheet.getByRole("button", { name: /Add new customer/ });
 101 |   const combo = sheet.getByRole("combobox", { name: "Customer" });
 102 |   const comboHandle = await combo.elementHandle();
 103 |   const addBefore = await addBtn.evaluate(
 104 |     (el, other) => Boolean(el.compareDocumentPosition(other as Node) & Node.DOCUMENT_POSITION_FOLLOWING),
 105 |     comboHandle,
 106 |   );
 107 |   expect(addBefore).toBe(true);
 108 | 
 109 |   // Type-to-filter narrows options.
 110 |   await sheet.getByLabel(/Search customers/).fill("Ramesh");
 111 |   await combo.click();
 112 |   await expect(page.getByRole("option", { name: /Ramesh Gupta/ })).toBeVisible();
 113 |   await expect(page.getByRole("option", { name: /Priya Nair/ })).toHaveCount(0);
 114 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
 115 | 
 116 |   // Selected customer name occurs exactly once in the sheet.
 117 |   const text = await sheet.innerText();
 118 |   const occurrences = text.split("Ramesh Gupta").length - 1;
 119 |   expect(occurrences).toBe(1);
 120 | });
 121 | 
 122 | test("D3+D4 khata receipt: On Khata badge, Credit-Khata line, customer name", async ({ page }) => {
 123 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 124 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 125 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 126 |   await page.getByRole("combobox", { name: "Customer" }).click();
 127 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
 128 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 129 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 130 |   const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
 131 |   await expect(receipt.locator('[data-variant="warning"]', { hasText: "On Khata" })).toBeVisible();
 132 |   await expect(receipt.getByText("Paid", { exact: true })).toHaveCount(0);
 133 |   await expect(receipt.getByText(/Payment\s+Credit-Khata/)).toBeVisible();
 134 |   await expect(receipt.getByText("Ramesh Gupta", { exact: true })).toBeVisible();
 135 | });
 136 | 
 137 | test("D3+D4 cash receipt counter-witness: Paid badge, no On Khata, Walk-in line", async ({ page }) => {
 138 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 139 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 140 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 141 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 142 |   const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
 143 |   await expect(receipt.locator('[data-variant="success"]', { hasText: "Paid" })).toBeVisible();
 144 |   await expect(receipt.getByText("On Khata", { exact: true })).toHaveCount(0);
 145 |   await expect(receipt.getByText(/Payment\s+cash/)).toBeVisible();
 146 |   await expect(receipt.getByText("Walk-in", { exact: true })).toBeVisible();
 147 | });
 148 | 
 149 | test("D5 theme vs color mode: independent controls, persistence, DOM effect, corrupted fallback", async ({ page }) => {
 150 |   const bodyBg = () => page.evaluate(() => {
 151 |     const el = document.querySelector(".astryx-app-shell") ?? document.body;
 152 |     return getComputedStyle(el).backgroundColor;
 153 |   });
 154 |   const lightBg = await bodyBg();
 155 | 
 156 |   await page.getByRole("button", { name: "Switch to dark mode" }).click();
 157 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-color-mode"))).toBe("dark");
 158 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
 159 |   const darkBg = await bodyBg();
 160 |   expect(darkBg).not.toBe(lightBg);
 161 | 
 162 |   await page.reload();
 163 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 164 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
 165 |   expect(await bodyBg()).toBe(darkBg);
 166 | 
 167 |   // b-10: theme selector lives in Account -> Store Settings; toggling leaves color mode unchanged.
 168 |   await page.getByRole("button", { name: "Account", exact: true }).click();
 169 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 170 |   await page.getByRole("combobox", { name: "Theme" }).click();
 171 |   await page.getByRole("option", { name: "Y2K", exact: true }).click();
 172 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
 173 |   expect(await page.evaluate(() => localStorage.getItem("hk-color-mode"))).toBe("dark");
 174 |   expect(await page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
 175 |   await page.keyboard.press("Escape");
 176 | 
 177 |   // Switching mode leaves theme unchanged.
 178 |   await page.getByRole("button", { name: "Switch to light mode" }).click();
 179 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-color-mode"))).toBe("light");
 180 |   expect(await page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
 181 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("light");
 182 | 
 183 |   // Corrupted mode slug fails closed to light; other key (theme) preserved.
 184 |   await page.evaluate(() => { localStorage.setItem("hk-color-mode", "bogus"); });
 185 |   await page.reload();
 186 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 187 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("light");
 188 |   expect(await page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
 189 | });
 190 | 
 191 | test("D5 corrupted theme slug fails closed to stone; other key preserved", async ({ page }) => {
 192 |   await page.evaluate(() => { localStorage.setItem("hk-color-mode", "dark"); localStorage.setItem("hk-theme", "bogus"); });
 193 |   await page.reload();
 194 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 195 |   // theme falls back to stone (visible in Account -> Store Settings selector)
 196 |   await page.getByRole("button", { name: "Account", exact: true }).click();
 197 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 198 |   await expect(page.getByRole("combobox", { name: "Theme" })).toContainText("Stone");
 199 |   await page.keyboard.press("Escape");
 200 |   // mode 'dark' is still applied (other key preserved)
 201 |   await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
 202 | });
 203 | 
 204 | test("D6#9 empty cart: Hold Bills heading fully visible at 390x844", async ({ page }) => {
 205 |   test.skip((page.viewportSize()?.width ?? 0) >= 1024, "mobile viewport witness");
 206 |   const heading = page.getByRole("heading", { name: "Held Bills (0/3)" });
 207 |   await expect(heading).toBeVisible();
 208 |   await heading.scrollIntoViewIfNeeded();
 209 |   const box = await heading.boundingBox();
 210 |   expect(box).not.toBeNull();
 211 |   expect(box!.y).toBeGreaterThanOrEqual(0);
 212 |   expect(box!.y + box!.height).toBeLessThanOrEqual(844);
 213 | });
 214 | 
 215 | test("D6#10 desktop inventory: nowrap header/price cells, table narrower than viewport, buttons >=44px", async ({ page }) => {
 216 |   test.skip((page.viewportSize()?.width ?? 0) < 1024, "desktop viewport witness");
 217 |   await page.goto("/inventory");
 218 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 219 |   const table = page.locator("table").first();
 220 |   await expect(table).toBeVisible();
 221 | 
 222 |   const headerWs = await table.locator("th").evaluateAll((els) => els.map((e) => getComputedStyle(e).whiteSpace));
 223 |   expect(headerWs.length).toBeGreaterThan(0);
 224 |   for (const ws of headerWs) expect(ws).toBe("nowrap");
 225 | 
 226 |   const priceWs = await table.locator("tbody tr td:nth-child(4)").evaluateAll((els) => els.map((e) => getComputedStyle(e).whiteSpace));
 227 |   expect(priceWs.length).toBeGreaterThan(0);
 228 |   for (const ws of priceWs) expect(ws).toBe("nowrap");
 229 | 
 230 |   const tableBox = await table.boundingBox();
 231 |   expect(tableBox).not.toBeNull();
 232 |   // b-10: /inventory lifts the 26.25rem clamp above 768px; table may span the
 233 |   // full viewport but must never overflow it or clip its action buttons.
 234 |   expect(tableBox!.width).toBeLessThanOrEqual(1280);
 235 |   expect(tableBox!.x).toBeGreaterThanOrEqual(0);
 236 |   expect(tableBox!.x + tableBox!.width).toBeLessThanOrEqual(1280);
 237 | 
 238 |   const buttons = table.getByRole("button", { name: /^(Restock|Edit|Details) / });
 239 |   const count = await buttons.count();
 240 |   expect(count).toBeGreaterThan(0);
 241 |   for (let i = 0; i < count; i += 1) {
 242 |     const btn = buttons.nth(i);
 243 |     await expect(btn).toBeVisible();
 244 |     const box = await btn.boundingBox();
 245 |     expect(box).not.toBeNull();
 246 |     expect(box!.height).toBeGreaterThanOrEqual(44);
 247 |   }
 248 | });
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
  49 | test("D1 round-off manual paise: label + valid 50 / -50 / blocked 100 / 0.5 / abc", async ({ page }) => {
  50 |   test.setTimeout(60_000);
  51 |   await addTataSalt(page);
  52 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  53 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
  54 |   await expect(page.getByLabel(/Round-off \(paise\)/)).toBeVisible();
  55 | 
  56 |   await page.getByLabel(/Round-off \(paise\)/).fill("50");
  57 |   await expect(page.getByText(/Round-off ₹0\.50/)).toBeVisible();
  58 | 
  59 |   await page.getByLabel(/Round-off \(paise\)/).fill("-50");
  60 |   await expect(page.getByText(/Round-off -₹0\.50/)).toBeVisible();
  61 | 
  62 |   await page.getByLabel(/Round-off \(paise\)/).fill("100");
  63 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  64 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
  65 | 
  66 |   await page.getByLabel(/Round-off \(paise\)/).fill("0.5");
  67 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  68 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
  69 | 
  70 |   await page.getByLabel(/Round-off \(paise\)/).fill("abc");
  71 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  72 |   await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
  73 | });
  74 | 
  75 | test("D1 round-off 50 paise completes checkout, receipt shows ₹0.50 + Total ₹28.50", async ({ page }) => {
  76 |   await addTataSalt(page);
  77 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  78 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
  79 |   await page.getByLabel(/Round-off \(paise\)/).fill("50");
  80 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  81 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  82 |   await expect(page.getByText(/Round-off\s+₹0\.50/).first()).toBeVisible();
  83 |   await expect(page.getByText(/Total\s+₹28\.50/).first()).toBeVisible();
  84 | });
  85 | 
  86 | // ---------- D2 GST Incl. labels ----------
  87 | 
  88 | test("D2 receipt shows Incl. CGST / Incl. SGST labels", async ({ page }) => {
  89 |   await addTataSalt(page);
  90 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  91 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  92 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  93 |   await expect(page.getByText(/Incl\. CGST/).first()).toBeVisible();
  94 |   await expect(page.getByText(/Incl\. SGST/).first()).toBeVisible();
  95 | });
  96 | 
  97 | // ---------- D3 khata readable invoice number ----------
  98 | 
  99 | test("D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID", async ({ page }) => {
 100 |   await addTataSalt(page);
 101 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 102 |   await page.getByRole("combobox", { name: "Customer" }).click();
 103 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
 104 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 105 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 106 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 107 |   await expect(page.getByText(/Invoice INV\/\d{2}-\d{2}\/AA01/)).toBeVisible();
 108 |   await page.getByRole("button", { name: "Khata", exact: true }).click();
 109 |   await page.getByRole("button", { name: /View khata for Ramesh Gupta/ }).click();
 110 |   await expect(page.getByText(/Invoice INV\/\d{2}-\d{2}\/AA01/)).toBeVisible();
 111 |   await expect(page.getByText(/Invoice [0-9a-f-]{36}/)).toHaveCount(0);
 112 | });
 113 | 
 114 | // ---------- D4 FY-scoped invoice numbering ----------
 115 | 
 116 | test("D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq", async ({ page }) => {
 117 |   await addTataSalt(page);
 118 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 119 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 120 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 121 |   await expect(page.getByText(new RegExp(`Invoice ${invNo()}`))).toBeVisible();
 122 |   await page.keyboard.press("Escape");
 123 |   await page.getByRole("button", { name: "New Bill" }).click();
 124 | 
 125 |   await addTataSalt(page);
 126 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 127 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 128 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 129 |   await expect(page.getByText(new RegExp(`Invoice ${invNo("INV", 2)}`))).toBeVisible();
 130 |   await page.keyboard.press("Escape");
 131 | 
 132 |   // Change prefix via localStorage + reload (avoids flaky Account drawer)
 133 |   await page.evaluate(() => {
 134 |     const raw = localStorage.getItem("hal-khata-pos-v1");
 135 |     const parsed = JSON.parse(raw);
 136 |     parsed.storeSettings.invoicePrefix = "RKSTO";
 137 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(parsed));
 138 |   });
 139 |   await page.reload();
 140 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
 141 | 
 142 |   await addTataSalt(page);
 143 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 144 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 145 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 146 |   await expect(page.getByText(new RegExp(`Invoice ${invNo("RKSTO", 3)}`))).toBeVisible();
 147 | });
 148 | 
 149 | // ---------- D5 settings prefix live preview + save/reload ----------
 150 | 
 151 | test("D5 settings prefix preview INV/RKST/RKSTO + invalid rejected", async ({ page }) => {
 152 |   await page.getByRole("button", { name: "Account" }).click();
 153 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 154 |   const prefix = page.getByLabel(/Invoice Prefix/);
 155 |   await expect(prefix).toHaveValue("INV");
 156 |   await expect(page.getByText(new RegExp(`Preview: ${invNo("INV", 1)}`))).toBeVisible();
 157 | 
 158 |   await prefix.fill("rkst");
 159 |   await expect(page.getByText(new RegExp(`Preview: ${invNo("RKST", 1)}`))).toBeVisible();
 160 | 
 161 |   await prefix.fill("RKSTO");
 162 |   await page.getByRole("button", { name: "Save settings" }).click();
 163 |   await page.keyboard.press("Escape");
 164 | 
 165 |   await page.getByRole("button", { name: "Account" }).click();
 166 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 167 |   await expect(prefix).toHaveValue("RKSTO");
 168 |   await expect(page.getByText(new RegExp(`Preview: ${invNo("RKSTO", 1)}`))).toBeVisible();
 169 |   await page.keyboard.press("Escape");
 170 | 
 171 |   await page.getByRole("button", { name: "Account" }).click();
 172 |   await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
 173 |   await prefix.fill("BAD_PREFIX!");
 174 |   await page.getByRole("button", { name: "Save settings" }).click();
 175 |   await expect(page.getByText(/Invoice prefix must be 1-5 uppercase letters or digits/)).toBeVisible();
 176 | });
 177 | 
 178 | // ---------- H2: exhaustion must not mutate stock ----------
 179 | test("H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged", async () => {
 180 |   const map = new Map<string, string>();
 181 |   (globalThis as Record<string, unknown>).localStorage = {
 182 |     getItem: (k: string) => map.get(k) ?? null,
 183 |     setItem: (k: string, v: string) => { map.set(k, v); },
 184 |     removeItem: (k: string) => { map.delete(k); },
 185 |     clear: () => { map.clear(); },
 186 |   };
 187 |   try {
 188 |   const fyKey = fyScopeKeyFromUtcMs(Date.now());
 189 |   map.set("hal-khata-pos-v1", JSON.stringify({
 190 |     licenseKey: mockLicenseKey(),
 191 |     storeSettings: { invoicePrefix: "INV" },
 192 |     invoiceSequences: { [fyKey]: MAX_INVOICE_SEQ_PER_FY },
 193 |   }));
 194 |   const api = new MockPosApi();
 195 |   const created = await api.addProduct({
 196 |     name: "H2 Widget", sku: "H2-1", unit: "pcs", unitPricePaise: 1000, mrpPaise: 1000,
 197 |     gstRateBps: 0, stockQty: 5, lowThreshold: 0, costPaise: 500, imagePath: null, barcode: null,
 198 |   });
 199 |   expect(created.ok).toBe(true);
 200 |   await api.addToCart(created.ok ? created.value.id : "", 1);
 201 |   const res = await api.checkout({ paymentMode: "cash" });
 202 |   expect(res.ok).toBe(false);
 203 |   if (!res.ok) {
 204 |     expect(res.error.code).toBe("invoice_sequence_exhausted");
 205 |     expect(res.error.message).toBe("Invoice sequence exhausted for fiscal year");
 206 |   }
 207 |   const products = await api.listProducts();
 208 |   expect(products.ok && products.value[0].stockQty).toBe(5);
 209 |   const batches = await api.listProductBatches(created.ok ? created.value.id : "");
 210 |   expect(batches.ok && batches.value[0].qtyRemaining).toBe(5);
 211 |   const invoices = await api.listInvoices();
 212 |   expect(invoices.ok && invoices.value.length).toBe(0);
 213 |   } finally {
 214 |     map.clear();
 215 |   }
 216 | });
 217 | 
 218 | // ---------- D2 GST Incl. labels in WhatsApp share text ----------
 219 | 
 220 | test("D2 WhatsApp share text contains Incl. CGST / Incl. SGST", async ({ page }) => {
 221 |   await page.evaluate(() => {
 222 |     const w = window as unknown as { __copied?: string };
 223 |     w.__copied = "";
 224 |     Object.defineProperty(navigator, "clipboard", {
 225 |       configurable: true,
 226 |       value: { writeText: async (t: string) => { w.__copied = t; } },
 227 |     });
 228 |   });
 229 |   await addTataSalt(page);
 230 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 231 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 232 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 233 |   const invoiceText = await page.locator('text=/Invoice [A-Z0-9/]+/').first().textContent();
 234 |   const invoiceNo = invoiceText!.replace("Invoice ", "").trim();
 235 |   await page.getByRole("button", { name: "History", exact: true }).click();
 236 |   await page.getByRole("button", { name: "Open History page", exact: true }).click();
 237 |   await page.getByRole("button", { name: new RegExp(`View ${invoiceNo}`) }).click();
 238 |   await page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${invoiceNo}`) }).click();
 239 |   await expect(page.getByText(/Invoice summary copied/).first()).toBeVisible();
 240 |   const copied = await page.evaluate(() => (window as unknown as { __copied?: string }).__copied ?? "");
 241 |   expect(copied).toContain("Incl. CGST");
 242 |   expect(copied).toContain("Incl. SGST");
 243 | });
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
 117 |   await page.getByRole("button", { name: "Account", exact: true }).click();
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
 309 |   await page.getByRole("button", { name: "Account", exact: true }).click();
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
 325 |   await page.getByRole("button", { name: "Account", exact: true }).click();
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
 341 |   await expect(page.getByRole("heading", { name: "Held Bills (0/3)" })).toBeVisible();
 342 | });
 343 | 
 344 | // ---------- D9: receipt labels preserved ----------
 345 | 
 346 | test("D9 receipt: On Khata + Credit-Khata + Incl. CGST/SGST labels preserved", async ({ page }) => {
 347 |   await freshPage(page, true);
 348 |   await addTataSalt(page);
 349 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 350 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 351 |   await page.getByRole("combobox", { name: "Customer" }).click();
 352 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
 353 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 354 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 355 |   const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
 356 |   await expect(receipt.locator('[data-variant="warning"]', { hasText: "On Khata" })).toBeVisible();
 357 |   await expect(receipt.getByText("Paid", { exact: true })).toHaveCount(0);
 358 |   await expect(receipt.getByText(/Payment\s+Credit-Khata/)).toBeVisible();
 359 |   await expect(receipt.getByText("Ramesh Gupta", { exact: true })).toBeVisible();
 360 |   await expect(page.getByText(/Incl\. CGST/).first()).toBeVisible();
 361 |   await expect(page.getByText(/Incl\. SGST/).first()).toBeVisible();
 362 | });
 363 | 
 364 | // ---------- B1-B4 nidana regression pins (audit b-10 B1-B4) ----------
 365 | 
 366 | async function withStubbedNow<T>(nowMs: number, fn: () => Promise<T>): Promise<T> {
 367 |   const original = Date.now;
 368 |   Date.now = () => nowMs;
 369 |   try {
 370 |     return await fn();
 371 |   } finally {
 372 |     Date.now = original;
 373 |   }
 374 | }
 375 | 
 376 | test("B1 TauriPosApi persists maxHeldBills in localStorage and reads it back; default 3", async () => {
 377 |   await withFakeStorage(null, async () => {
 378 |     const rustSettings = {
 379 |       id: "1", shop_name: "Hal-Khata", upi_id: null, phone: null, address: null, gstin: null,
 380 |       updated_at: "2026-01-01T00:00:00Z", invoice_prefix: "INV",
 381 |       printer_type: "none", printer_name: "", printer_address: "", paper_width_mm: 58, auto_print: false,
 382 |     };
 383 |     const invokeStub = async () => ({ ok: true, value: rustSettings });
 384 |     const api = new TauriPosApi(invokeStub as never);
 385 | 
 386 |     const def = await api.getStoreSettings();
 387 |     expect(def.ok && def.value.maxHeldBills).toBe(3);
 388 |     expect(def.ok && def.value.max_held_bills).toBe(3);
 389 | 
 390 |     const upd = await api.updateStoreSettings({ maxHeldBills: 5 });
 391 |     expect(upd.ok && upd.value.maxHeldBills).toBe(5);
 392 |     expect(upd.ok && upd.value.max_held_bills).toBe(5);
 393 | 
 394 |     // Fresh instance (App refresh) must read back the persisted value.
 395 |     const refreshed = new TauriPosApi(invokeStub as never);
 396 |     const got = await refreshed.getStoreSettings();
 397 |     expect(got.ok && got.value.maxHeldBills).toBe(5);
 398 |     expect(got.ok && got.value.max_held_bills).toBe(5);
 399 |   });
 400 | });
 401 | 
 402 | test("B3 max_held_bills bounds: 0 rejected, 1 accepted, 10 accepted, 11 rejected (Mock + Tauri)", async () => {
 403 |   await withFakeStorage(null, async () => {
 404 |     const api = new MockPosApi();
 405 |     const zero = await api.updateStoreSettings({ maxHeldBills: 0 });
 406 |     expect(zero.ok).toBe(false);
 407 |     if (!zero.ok) expect(zero.error).toEqual({ code: "invalid_amount", message: "maxHeldBills must be an integer between 1 and 10" });
 408 | 
 409 |     const one = await api.updateStoreSettings({ maxHeldBills: 1 });
 410 |     expect(one.ok && one.value.maxHeldBills).toBe(1);
 411 |     expect(one.ok && one.value.max_held_bills).toBe(1);
 412 | 
 413 |     const ten = await api.updateStoreSettings({ maxHeldBills: 10 });
 414 |     expect(ten.ok && ten.value.maxHeldBills).toBe(10);
 415 |     expect(ten.ok && ten.value.max_held_bills).toBe(10);
 416 | 
 417 |     const eleven = await api.updateStoreSettings({ maxHeldBills: 11 });
 418 |     expect(eleven.ok).toBe(false);
 419 |     if (!eleven.ok) expect(eleven.error).toEqual({ code: "invalid_amount", message: "maxHeldBills must be an integer between 1 and 10" });
 420 | 
 421 |     const after = await api.getStoreSettings();
 422 |     expect(after.ok && after.value.maxHeldBills).toBe(10);
 423 |   });
 424 | 
 425 |   await withFakeStorage(null, async () => {
 426 |     const rustSettings = {
 427 |       id: "1", shop_name: "Hal-Khata", upi_id: null, phone: null, address: null, gstin: null,
 428 |       updated_at: "2026-01-01T00:00:00Z", invoice_prefix: "INV",
 429 |       printer_type: "none", printer_name: "", printer_address: "", paper_width_mm: 58, auto_print: false,
 430 |     };
 431 |     const invokeStub = async () => ({ ok: true, value: rustSettings });
 432 |     const api = new TauriPosApi(invokeStub as never);
 433 | 
 434 |     const zero = await api.updateStoreSettings({ maxHeldBills: 0 });
 435 |     expect(zero.ok).toBe(false);
 436 |     if (!zero.ok) expect(zero.error).toEqual({ code: "invalid_amount", message: "maxHeldBills must be an integer between 1 and 10" });
 437 | 
 438 |     const one = await api.updateStoreSettings({ maxHeldBills: 1 });
 439 |     expect(one.ok && one.value.maxHeldBills).toBe(1);
 440 | 
 441 |     const ten = await api.updateStoreSettings({ maxHeldBills: 10 });
 442 |     expect(ten.ok && ten.value.maxHeldBills).toBe(10);
 443 | 
 444 |     const eleven = await api.updateStoreSettings({ maxHeldBills: 11 });
 445 |     expect(eleven.ok).toBe(false);
 446 |     if (!eleven.ok) expect(eleven.error).toEqual({ code: "invalid_amount", message: "maxHeldBills must be an integer between 1 and 10" });
 447 | 
 448 |     const got = await api.getStoreSettings();
 449 |     expect(got.ok && got.value.maxHeldBills).toBe(10);
 450 |   });
 451 | });
 452 | 
 453 | test("B2 Mock checkout gate: missing/expired/rollback fail before mutation; valid passes", async () => {
 454 |   async function seededCheckout(
 455 |     patch: (st: Record<string, unknown>) => void,
 456 |     input: { paymentMode: "cash" | "credit_khata"; customerId?: string },
 457 |   ) {
 458 |     return withFakeStorage(null, async (map) => {
 459 |       new MockPosApi();
 460 |       const st = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
 461 |       patch(st);
 462 |       map.set("hal-khata-pos-v1", JSON.stringify(st));
 463 |       const api = new MockPosApi();
 464 |       await api.addToCart("p-2", 1);
 465 |       const res = await api.checkout(input);
 466 |       const products = await api.listProducts();
 467 |       const invoices = await api.listInvoices();
 468 |       const cart = await api.listCart();
 469 |       const customers = await api.listCustomers();
 470 |       const khata = await api.listKhata("c-1");
 471 |       return { res, products, invoices, cart, customers, khata };
 472 |     });
 473 |   }
 474 | 
 475 |   const missing = await seededCheckout(() => {}, { paymentMode: "credit_khata", customerId: "c-1" });
 476 |   expect(missing.res.ok).toBe(false);
 477 |   if (!missing.res.ok) expect(missing.res.error).toEqual({ code: "entitlement_required", message: MSG_ENTITLEMENT });
 478 |   expect(missing.invoices.ok && missing.invoices.value.length).toBe(0);
 479 |   expect(missing.products.ok && missing.products.value.find((p) => p.id === "p-2")?.stockQty).toBe(120);
 480 |   expect(missing.cart.ok && missing.cart.value.length).toBe(1);
 481 |   expect(missing.khata.ok && missing.khata.value.length).toBe(1);
 482 |   expect(missing.customers.ok && missing.customers.value.find((c) => c.id === "c-1")?.creditBalancePaise).toBe(245000);
 483 | 
 484 |   const expired = await seededCheckout((st) => { st.licenseKey = expiredKey(); delete st.lease; }, { paymentMode: "cash" });
 485 |   expect(expired.res.ok).toBe(false);
 486 |   if (!expired.res.ok) expect(expired.res.error).toEqual({ code: "license_expired", message: MSG_EXPIRED });
 487 |   expect(expired.invoices.ok && expired.invoices.value.length).toBe(0);
 488 |   expect(expired.products.ok && expired.products.value.find((p) => p.id === "p-2")?.stockQty).toBe(120);
 489 |   expect(expired.cart.ok && expired.cart.value.length).toBe(1);
 490 | 
 491 |   const rollbackKey = validKey();
 492 |   const rollback = await seededCheckout((st) => {
 493 |     st.licenseKey = rollbackKey;
 494 |     st.lease = {
 495 |       license_key: rollbackKey,
 496 |       last_seen: toIsoSec(Date.now() + 3_600_000),
 497 |       expires_at: toIsoSec(Date.now() + (LICENSE_GRACE_DAYS - 1) * 86_400_000),
 498 |     };
 499 |   }, { paymentMode: "cash" });
 500 |   expect(rollback.res.ok).toBe(false);
 501 |   if (!rollback.res.ok) expect(rollback.res.error).toEqual({ code: "clock_rollback", message: MSG_ROLLBACK });
 502 |   expect(rollback.invoices.ok && rollback.invoices.value.length).toBe(0);
 503 |   expect(rollback.products.ok && rollback.products.value.find((p) => p.id === "p-2")?.stockQty).toBe(120);
 504 | 
 505 |   const valid = await seededCheckout((st) => { st.licenseKey = validKey(); delete st.lease; }, { paymentMode: "cash" });
 506 |   expect(valid.res.ok && valid.res.value.totalPaise).toBe(2800);
 507 |   expect(valid.invoices.ok && valid.invoices.value.length).toBe(1);
 508 |   expect(valid.products.ok && valid.products.value.find((p) => p.id === "p-2")?.stockQty).toBe(119);
 509 | });
 510 | 
 511 | test("B4 fixed-epoch clock boundaries: t0 valid, t0+14d expired, t0+14d+1s expired, last_seen-1s rollback, forward valid", async () => {
 512 |   const t0 = Date.UTC(2026, 0, 1, 0, 0, 0);
 513 |   const dayMs = 86_400_000;
 514 |   const expiresMs = t0 + LICENSE_GRACE_DAYS * dayMs;
 515 |   const key = makeKey(t0, expiresMs);
 516 |   const expires = toIsoSec(expiresMs);
 517 | 
 518 |   async function checkAt(nowMs: number, lastSeenMs: number) {
 519 |     return withStubbedNow(nowMs, () => withFakeStorage({
 520 |       licenseKey: key,
 521 |       lease: { license_key: key, last_seen: toIsoSec(lastSeenMs), expires_at: expires },
 522 |     }, async (map) => {
 523 |       const api = new MockPosApi();
 524 |       const check = await api.licenseCheck();
 525 |       const raw = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as { lease?: { last_seen?: string } };
 526 |       return { check, raw };
 527 |     }));
 528 |   }
 529 | 
 530 |   const atT0 = await checkAt(t0, t0);
 531 |   expect(atT0.check.ok && atT0.check.value).toEqual({ status: "valid", message: "License key is valid." });
 532 | 
 533 |   const atExpiry = await checkAt(expiresMs, t0);
 534 |   expect(atExpiry.check.ok && atExpiry.check.value).toEqual({
 535 |     status: "expired", errorCode: LICENSE_EXPIRED, message: MSG_EXPIRED,
 536 |   });
 537 | 
 538 |   const afterExpiry = await checkAt(expiresMs + 1000, t0);
 539 |   expect(afterExpiry.check.ok && afterExpiry.check.value).toEqual({
 540 |     status: "expired", errorCode: LICENSE_EXPIRED, message: MSG_EXPIRED,
 541 |   });
 542 | 
 543 |   const lastSeen = t0 + dayMs;
 544 |   const beforeLastSeen = await checkAt(lastSeen - 1000, lastSeen);
 545 |   expect(beforeLastSeen.check.ok && beforeLastSeen.check.value).toEqual({
 546 |     status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
 547 |   });
 548 | 
 549 |   const forward = await checkAt(t0 + dayMs, t0);
 550 |   expect(forward.check.ok && forward.check.value).toEqual({ status: "valid", message: "License key is valid." });
 551 |   expect(forward.raw.lease?.last_seen).toBe("2026-01-02T00:00:00Z");
 552 | });
 553 | 
 554 | test("B6 real valid check writes last_seen then stepping clock back 1s -> CLOCK_ROLLBACK on check, verify, and lease", async () => {
 555 |   const base = Date.UTC(2026, 0, 1, 0, 0, 0);
 556 |   const dayMs = 86_400_000;
 557 |   const tValid = base + 123;
 558 |   const key = makeKey(base, base + LICENSE_GRACE_DAYS * dayMs);
 559 |   let nowMs = tValid;
 560 |   const original = Date.now;
 561 |   Date.now = () => nowMs;
 562 |   try {
 563 |     await withFakeStorage({ licenseKey: key }, async (map) => {
 564 |       const api = new MockPosApi();
 565 | 
 566 |       const first = await api.licenseCheck();
 567 |       expect(first.ok && first.value.status).toBe("valid");
 568 |       const stored = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as { lease?: { last_seen?: string } };
 569 |       expect(stored.lease?.last_seen).toBeTruthy();
 570 | 
 571 |       nowMs = tValid - 1000;
 572 |       const rolledCheck = await api.licenseCheck();
 573 |       expect(rolledCheck.ok && rolledCheck.value).toEqual({
 574 |         status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
 575 |       });
 576 | 
 577 |       nowMs = tValid;
 578 |       const ver = await api.licenseVerify(key);
 579 |       expect(ver.ok && ver.value.status).toBe("valid");
 580 |       nowMs = tValid - 1000;
 581 |       const rolledVerify = await api.licenseVerify(key);
 582 |       expect(rolledVerify.ok && rolledVerify.value).toEqual({
 583 |         status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
 584 |       });
 585 | 
 586 |       nowMs = tValid;
 587 |       const lease1 = await api.licenseLease({ license_key: key });
 588 |       expect(lease1.ok).toBe(true);
 589 |       nowMs = tValid - 1000;
 590 |       const rolledLease = await api.licenseLease({ license_key: key });
 591 |       expect(rolledLease.ok).toBe(false);
 592 |       if (!rolledLease.ok) expect(rolledLease.error).toEqual({ code: "clock_rollback", message: MSG_ROLLBACK });
 593 | 
 594 |       const legacy = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
 595 |       legacy.lease = {
 596 |         license_key: key,
 597 |         last_seen: "2026-01-01T00:00:00.123Z",
 598 |         expires_at: toIsoSec(base + LICENSE_GRACE_DAYS * dayMs),
 599 |       };
 600 |       map.set("hal-khata-pos-v1", JSON.stringify(legacy));
 601 |       const legacyApi = new MockPosApi();
 602 |       const rolledLegacy = await legacyApi.licenseCheck();
 603 |       expect(rolledLegacy.ok && rolledLegacy.value).toEqual({
 604 |         status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
 605 |       });
 606 |     });
 607 |   } finally {
 608 |     Date.now = original;
 609 |   }
 610 | });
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

## apps/pos/tests/pos.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | 
   3 | function mockB64Url(input: string | Uint8Array): string {
   4 |   const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
   5 |   return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
   6 | }
   7 | function mockLicenseKey(): string {
   8 |   const now = Date.now();
   9 |   const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  10 |   const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  11 |   const sig = new Uint8Array(64).fill(7);
  12 |   return `${mockB64Url(json)}.${mockB64Url(sig)}`;
  13 | }
  14 | async function seedMockLicense(page: Page) {
  15 |   await page.evaluate((key: string) => {
  16 |     const raw = localStorage.getItem("hal-khata-pos-v1");
  17 |     const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  18 |     st.licenseKey = key;
  19 |     delete st.lease;
  20 |     localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  21 |   }, mockLicenseKey());
  22 |   await page.reload();
  23 | }
  24 | 
  25 | test.beforeEach(async ({ page }) => {
  26 |   await page.goto("/");
  27 |   await page.evaluate(() => localStorage.clear());
  28 |   await page.reload();
  29 |   await seedMockLicense(page);
  30 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  31 | });
  32 | 
  33 | async function addProduct(page: import("@playwright/test").Page, search: string, name: string) {
  34 |   await page.getByLabel(/Search products/).fill(search);
  35 |   await page.getByRole("button", { name: `Add ${name}` }).click();
  36 | }
  37 | 
  38 | test("checkout cash shows 58mm receipt with CGST/SGST", async ({ page }) => {
  39 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  40 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  41 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  42 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  43 |   await expect(page.getByText(/Total\s+₹28\.00/)).toBeVisible();
  44 | });
  45 | 
  46 | test("held-bill switching: hold then recall restores cart", async ({ page }) => {
  47 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  48 |   await page.getByRole("button", { name: "Hold bill" }).click();
  49 |   await expect(page.getByRole("button", { name: "Recall Held 1" })).toBeVisible();
  50 |   await addProduct(page, "Sugar", "Sugar 1kg");
  51 |   await page.getByRole("button", { name: "Recall Held 1" }).click();
  52 |   await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
  53 | });
  54 | 
  55 | test("khata credit checkout then partial repayment reduces balance", async ({ page }) => {
  56 |   await page.goto("/customers");
  57 |   await expect(page.getByText(/Balance ₹2450\.00/)).toBeVisible();
  58 | 
  59 |   await page.goto("/bill");
  60 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  61 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  62 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
  63 |   await page.getByRole("combobox", { name: "Customer" }).click();
  64 |   await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
  65 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  66 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  67 | 
  68 |   await page.goto("/customers");
  69 |   await expect(page.getByText(/Balance ₹2478\.00/)).toBeVisible();
  70 |   await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
  71 |   await page.getByLabel(/Amount/).fill("100");
  72 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
  73 |   await expect(page.getByText(/Balance ₹2378\.00/)).toBeVisible();
  74 | });
  75 | 
  76 | test("restock updates inventory and insights reflect a sale", async ({ page }) => {
  77 |   await page.goto("/inventory");
  78 |   await page.getByRole("button", { name: "Restock Tata Salt 1kg" }).click();
  79 |   await page.getByLabel(/Quantity to add/).fill("10");
  80 |   await page.getByRole("button", { name: "Stock in", exact: true }).click();
  81 |   await expect(page.getByText(/130 pcs/).first()).toBeVisible();
  82 | 
  83 |   await page.goto("/bill");
  84 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  85 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
  86 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
  87 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  88 | 
  89 |   await page.goto("/insights");
  90 |   await expect(page.getByRole("heading", { name: "Fast Movers" })).toBeVisible();
  91 |   await expect(page.getByText(/Revenue ₹28\.00/).first()).toBeVisible();
  92 |   await expect(page.getByRole("heading", { name: "Reorder Alerts" })).toBeVisible();
  93 | });
  94 | 
  95 | test("insights renders — for a zero-velocity (daysLeft null) product", async ({ page }) => {
  96 |   await page.goto("/insights");
  97 |   await expect(page.getByRole("heading", { name: "Reorder Alerts" })).toBeVisible();
  98 |   await expect(page.getByText(/Days left: —/).first()).toBeVisible();
  99 | });
 100 | 
 101 | test("UI shows inline feedback when recordPayment returns invalid_amount", async ({ page }) => {
 102 |   await page.goto("/customers");
 103 |   await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
 104 |   await page.getByLabel(/Amount/).fill("0");
 105 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
 106 |   await expect(page.getByText(/amountPaise must be greater than 0/).first()).toBeVisible();
 107 | });
 108 | 
 109 | test("UI shows inline feedback when holdBill returns max_held_bills", async ({ page }) => {
 110 |   for (let i = 0; i < 3; i++) {
 111 |     await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 112 |     await page.getByRole("button", { name: "Hold bill" }).click();
 113 |     await expect(page.getByRole("button", { name: `Recall Held ${i + 1}` })).toBeVisible();
 114 |   }
 115 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 116 |   await page.getByRole("button", { name: "Hold bill" }).click();
 117 |   await expect(page.getByText(/Maximum held bills reached \(3\)/)).toBeVisible();
 118 | });
 119 | 
 120 | test("tap targets >=44px, sticky checkout bar, and responsive layout across screens", async ({ page }) => {
 121 |   const viewport = page.viewportSize();
 122 |   const isMobile = (viewport?.width ?? 1280) < 768;
 123 |   const viewportHeight = viewport?.height ?? 800;
 124 |   async function expectMin44(locator: import("@playwright/test").Locator, label: string) {
 125 |     await expect(locator, label).toBeVisible();
 126 |     const box = await locator.boundingBox();
 127 |     expect(box, `${label} boundingBox`).not.toBeNull();
 128 |     expect(box!.width, `${label} width`).toBeGreaterThanOrEqual(44);
 129 |     expect(box!.height, `${label} height`).toBeGreaterThanOrEqual(44);
 130 |     return box!;
 131 |   }
 132 | 
 133 |   // /bill: quantity steppers, sticky bottom checkout bar, held-bill tab, payment selectors.
 134 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 135 |   await expectMin44(page.getByRole("button", { name: /Increase quantity of Tata Salt/ }), "increase stepper");
 136 |   await expectMin44(page.getByRole("button", { name: /Decrease quantity of Tata Salt/ }), "decrease stepper");
 137 |   await expect(page.getByText(/₹28\.00 • 1 item/)).toBeVisible();
 138 |   const checkoutBox = await expectMin44(page.getByRole("button", { name: "Checkout", exact: true }), "checkout CTA");
 139 |   expect(checkoutBox.y + checkoutBox.height).toBeLessThanOrEqual(viewportHeight);
 140 | 
 141 |   await page.getByRole("button", { name: "Hold bill" }).click();
 142 |   await expectMin44(page.getByRole("button", { name: "Recall Held 1" }), "held bill tab");
 143 |   await page.getByRole("button", { name: "Recall Held 1" }).click();
 144 | 
 145 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 146 |   await expectMin44(page.getByRole("button", { name: "Cash", exact: true }), "Cash selector");
 147 |   await expectMin44(page.getByRole("button", { name: "UPI", exact: true }), "UPI selector");
 148 |   await expectMin44(page.getByRole("button", { name: "Credit-Khata", exact: true }), "Khata selector");
 149 |   await page.keyboard.press("Escape");
 150 | 
 151 |   // /inventory: mobile stacked rows (no table) vs desktop table.
 152 |   await page.goto("/inventory");
 153 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 154 |   if (isMobile) {
 155 |     await expect(page.locator("table")).toHaveCount(0);
 156 |     await expectMin44(page.getByRole("button", { name: "Restock Tata Salt 1kg" }), "restock button");
 157 |   } else {
 158 |     await expect(page.locator("table").first()).toBeVisible();
 159 |   }
 160 | 
 161 |   // /insights and /customers headings + primary control tap target.
 162 |   await page.goto("/insights");
 163 |   await expect(page.getByRole("heading", { name: "Insights" })).toBeVisible();
 164 |   await page.goto("/customers");
 165 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 166 |   await expectMin44(page.getByRole("button", { name: "Record payment for Ramesh Gupta" }), "record payment button");
 167 | });
 168 | 
 169 | test("UPI checkout with discount and round-off shows adjusted receipt total", async ({ page }) => {
 170 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 171 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 172 |   await page.getByRole("button", { name: "UPI", exact: true }).click();
 173 |   await page.getByLabel(/Discount/).fill("3");
 174 |   await page.getByRole("radio", { name: "Off / Manual" }).click();
 175 |   await page.getByLabel(/Round-off/).fill("50");
 176 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 177 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 178 |   await expect(page.getByText(/Total\s+₹25\.50/)).toBeVisible();
 179 |   await expect(page.getByText(/Payment\s+upi/)).toBeVisible();
 180 | });
 181 | 
 182 | test("Add/Edit Product UI flows create and rename a product", async ({ page }) => {
 183 |   await page.goto("/inventory");
 184 |   await page.getByRole("button", { name: "Add product" }).click();
 185 |   await page.getByLabel(/Product name/).fill("UI Added Widget");
 186 |   await page.getByLabel(/Selling price/).fill("10");
 187 |   await page.getByLabel(/MRP/).fill("12");
 188 |   await page.getByLabel(/Cost/).fill("6");
 189 |   await page.getByLabel(/Stock qty/).fill("5");
 190 |   await page.getByLabel(/Low threshold/).fill("1");
 191 |   await page.getByRole("button", { name: "Save product" }).click();
 192 |   await expect(page.getByText(/UI Added Widget/).first()).toBeVisible();
 193 | 
 194 |   await page.getByRole("button", { name: "Edit UI Added Widget" }).click();
 195 |   await page.getByLabel(/Product name/).fill("UI Edited Widget");
 196 |   await page.getByRole("button", { name: "Save product" }).click();
 197 |   await expect(page.getByText(/UI Edited Widget/).first()).toBeVisible();
 198 |   await expect(page.getByText(/UI Added Widget/)).toHaveCount(0);
 199 | });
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
dist/assets/MenuBottomSheet-IDHW0jIP.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-B6sLm_oF.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-DosgkIi2.js                                     1.25 kB │ gzip:   0.69 kB
dist/assets/MenuBottomSheetActionList-D-iAuSCL.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-DBALWDOm.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-CvPv7kBj.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-DuAZouav.js                                   1,398.21 kB │ gzip: 431.15 kB

✓ built in 916ms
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
        assets/index-CRSyHARN.css, assets/index-DuAZouav.js.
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
running 81 tests
test escpos::tests::test_58mm_header_wrapping ... ok
test escpos::tests::test_58mm_vs_80mm_column_counts ... ok
test escpos::tests::test_exact_byte_sequence_init_cut ... ok
test escpos::tests::test_80mm_item_wrapping ... ok
test escpos::tests::test_rupee_symbol_fallback ... ok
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
test tests::b05_oauth_loopback_and_drive_mock_flow ... ok
test tests::b05_roundoff_backup_restore_reports_and_google_airlocks ... ok
test tests::b10_iso_utc_parser_roundtrip_and_rejects_bad_dates ... ok
test tests::b10_ed25519_roundtrip_and_compiled_key_verifies_fixture ... ok
test tests::b10_license_check_api_wire_and_error_codes_serde ... ok
test tests::b10_checkout_gate_blocks_without_key_and_allows_with_valid_license ... ok
test tests::b10_lease_monotonic_update_and_errors ... ok
test tests::b10_license_missing_returns_entitlement_required ... ok
test tests::b10_migration_0010_idempotent_with_fk_and_unique ... ok
test tests::b10_verify_is_atomic_when_lease_insert_fails ... ok
test tests::b10_verify_tampered_and_bound_errors_write_zero_rows ... ok
test tests::b10_license_verify_upserts_and_fixed_epoch_boundaries ... ok
test tests::backup_vacuum_into_and_restore_integrity ... ok
test tests::boundary_error_codes ... ok
test tests::cart_add_locks_batch_id_option_a ... ok
test tests::b05_max_image_size_5mib_boundary ... ok
test tests::cart_held_state_transitions_and_not_found_prechecks ... ok
test tests::checkout_precommit_error_paths ... ok
test tests::checkout_rollback_preserves_cart_and_writes_no_invoice ... ok
test tests::checkout_rejects_unrepresentable_qty_and_amount_overflow ... ok
test tests::customer_add_at_cap_fails_max_customers ... ok
test tests::customer_add_core_success_guards_and_codepoint_count ... ok
test tests::escpos_receipt_incl_gst_labels ... ok
test tests::format_iso_known_epochs ... ok
test tests::checkout_unknown_customer_rejected_any_mode ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::held_bill_hold_rejects_serialization_failure_and_non_finite_qty ... ok
test tests::in_memory_init_no_wal_panic_and_fk_on_every_connection ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::invoice_fy_scope_boundary_ist ... ok
test tests::invoice_prefix_checkout_seq_grows_past_9999 ... ok
test tests::insights_exact_arithmetic_beyond_f64_integer_range ... ok
test tests::invoice_prefix_settings_roundtrip_and_guards ... ok
test tests::invoice_sequence_code_aa01_zz99 ... ok
test tests::capacity_checks_are_atomic ... ok
test tests::ipc_serialization_shapes ... ok
test tests::invoice_sequence_exhausted_rolls_back ... ok
test tests::invoice_prefix_checkout_sequence_not_reset ... ok
test tests::khata_supplier_idempotency_replay_and_conflict ... ok
test tests::khata_charge_note_readable_and_backfill ... ok
test tests::khata_supplier_debit_note_atomic_overreturn_and_overdues ... ok
test tests::khata_supplier_payment_overpayment_rejected ... ok
test tests::khata_supplier_po_atomic_and_dues_and_stock_delta ... ok
test tests::khata_supplier_schema_constraints_and_fk_enforced ... ok
test tests::khata_supplier_max_batches_per_product_enforced ... ok
test tests::khata_supplier_po_validation_bounds_and_rollback ... ok
test tests::legacy_db_ensure_columns_adds_invoice_prefix ... ok
test tests::line_gross_rejects_unrepresentable_values ... ok
test tests::legacy_db_ensure_columns_adds_khata_invoice_id ... ok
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

test result: ok. 81 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 4.01s
stderr:
Finished `test` profile [unoptimized + debuginfo] target(s) in 0.31s
     Running unittests src/lib.rs (target/debug/build/app/96a786f2c82e56ce/out/app_lib-96a786f2c82e56ce)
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

### task_verify_T5_b10_tests
```text
cmd: bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b10.spec.ts'
exit=0
stdout:
Running 48 tests using 2 workers

  ✓   2 [mobile-390x844] › tests/b10.spec.ts:113:1 › D1 no license: Drive backup/restore and Offline Backup stay open (29.9s)
  ✓   1 [mobile-390x844] › tests/b09.spec.ts:49:1 › D1 round-off manual paise: label + valid 50 / -50 / blocked 100 / 0.5 / abc (31.0s)
  ✓   3 [mobile-390x844] › tests/b10.spec.ts:136:1 › D2 /bill gate: missing key -> key entry; valid key -> bill creation works (3.9s)
  ✓   4 [mobile-390x844] › tests/b09.spec.ts:75:1 › D1 round-off 50 paise completes checkout, receipt shows ₹0.50 + Total ₹28.50 (4.3s)
  ✓   5 [mobile-390x844] › tests/b10.spec.ts:155:1 › D3 tampered signature rejected with 0 install; expired key shows LICENSE_EXPIRED (2.0s)
  ✓   7 [mobile-390x844] › tests/b10.spec.ts:169:1 › D3 API: valid key, invalid signature/dates, expired, exact messages (10ms)
  ✓   8 [mobile-390x844] › tests/b10.spec.ts:211:1 › D4 rollback: seeded future last_seen -> CLOCK_ROLLBACK notice, bill blocked (2.2s)
  ✓   9 [mobile-390x844] › tests/b10.spec.ts:224:1 › D4 API: rollback code on check and lease; normal forward time valid (6ms)
  ✓   6 [mobile-390x844] › tests/b09.spec.ts:88:1 › D2 receipt shows Incl. CGST / Incl. SGST labels (3.8s)
  ✓  10 [mobile-390x844] › tests/b10.spec.ts:254:1 › D5 inline typed errors: invalid signature and expired are rendered inline (2.2s)
  ✓  12 [mobile-390x844] › tests/b10.spec.ts:266:1 › D6 neutral copy: zero prices/URLs/CTA, no Free badge; expired copy neutral (2.2s)
  ✓  11 [mobile-390x844] › tests/b09.spec.ts:99:1 › D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID (5.1s)
  ✓  13 [mobile-390x844] › tests/b10.spec.ts:289:1 › D7 no license: History/Stock/Khata/Account open; only bill creation gated (4.0s)
  ✓  15 [mobile-390x844] › tests/b10.spec.ts:323:1 › D8 Settings max held bills 1-10 default 3 persists frontend-only; strip stays /3 (4.0s)
  ✓  14 [mobile-390x844] › tests/b09.spec.ts:116:1 › D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq (7.5s)
  ✓  16 [mobile-390x844] › tests/b10.spec.ts:346:1 › D9 receipt: On Khata + Credit-Khata + Incl. CGST/SGST labels preserved (4.6s)
  ✓  18 [mobile-390x844] › tests/b10.spec.ts:376:1 › B1 TauriPosApi persists maxHeldBills in localStorage and reads it back; default 3 (4ms)
  ✓  19 [mobile-390x844] › tests/b10.spec.ts:402:1 › B3 max_held_bills bounds: 0 rejected, 1 accepted, 10 accepted, 11 rejected (Mock + Tauri) (11ms)
  ✓  20 [mobile-390x844] › tests/b10.spec.ts:453:1 › B2 Mock checkout gate: missing/expired/rollback fail before mutation; valid passes (16ms)
  ✓  21 [mobile-390x844] › tests/b10.spec.ts:511:1 › B4 fixed-epoch clock boundaries: t0 valid, t0+14d expired, t0+14d+1s expired, last_seen-1s rollback, forward valid (4ms)
  ✓  22 [mobile-390x844] › tests/b10.spec.ts:554:1 › B6 real valid check writes last_seen then stepping clock back 1s -> CLOCK_ROLLBACK on check, verify, and lease (6ms)
  ✓  17 [mobile-390x844] › tests/b09.spec.ts:151:1 › D5 settings prefix preview INV/RKST/RKSTO + invalid rejected (6.5s)
  ✓  24 [mobile-390x844] › tests/b09.spec.ts:179:1 › H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged (2.5s)
  ✓  23 [desktop-1280x800] › tests/b09.spec.ts:49:1 › D1 round-off manual paise: label + valid 50 / -50 / blocked 100 / 0.5 / abc (5.4s)
  ✓  26 [desktop-1280x800] › tests/b09.spec.ts:75:1 › D1 round-off 50 paise completes checkout, receipt shows ₹0.50 + Total ₹28.50 (3.9s)
  ✓  25 [mobile-390x844] › tests/b09.spec.ts:220:1 › D2 WhatsApp share text contains Incl. CGST / Incl. SGST (5.2s)
  ✓  27 [desktop-1280x800] › tests/b09.spec.ts:88:1 › D2 receipt shows Incl. CGST / Incl. SGST labels (3.7s)
  ✓  28 [desktop-1280x800] › tests/b10.spec.ts:113:1 › D1 no license: Drive backup/restore and Offline Backup stay open (3.2s)
  ✓  30 [desktop-1280x800] › tests/b10.spec.ts:136:1 › D2 /bill gate: missing key -> key entry; valid key -> bill creation works (3.3s)
  ✓  29 [desktop-1280x800] › tests/b09.spec.ts:99:1 › D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID (4.7s)
  ✓  31 [desktop-1280x800] › tests/b10.spec.ts:155:1 › D3 tampered signature rejected with 0 install; expired key shows LICENSE_EXPIRED (2.3s)
  ✓  33 [desktop-1280x800] › tests/b10.spec.ts:169:1 › D3 API: valid key, invalid signature/dates, expired, exact messages (20ms)
  ✓  34 [desktop-1280x800] › tests/b10.spec.ts:211:1 › D4 rollback: seeded future last_seen -> CLOCK_ROLLBACK notice, bill blocked (2.3s)
  ✓  35 [desktop-1280x800] › tests/b10.spec.ts:224:1 › D4 API: rollback code on check and lease; normal forward time valid (5ms)
  ✓  36 [desktop-1280x800] › tests/b10.spec.ts:254:1 › D5 inline typed errors: invalid signature and expired are rendered inline (2.1s)
  ✓  32 [desktop-1280x800] › tests/b09.spec.ts:116:1 › D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq (8.1s)
  ✓  37 [desktop-1280x800] › tests/b10.spec.ts:266:1 › D6 neutral copy: zero prices/URLs/CTA, no Free badge; expired copy neutral (2.2s)
  ✓  39 [desktop-1280x800] › tests/b10.spec.ts:289:1 › D7 no license: History/Stock/Khata/Account open; only bill creation gated (4.3s)
  ✓  38 [desktop-1280x800] › tests/b09.spec.ts:151:1 › D5 settings prefix preview INV/RKST/RKSTO + invalid rejected (6.5s)
  ✓  41 [desktop-1280x800] › tests/b09.spec.ts:179:1 › H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged (2.4s)
  ✓  40 [desktop-1280x800] › tests/b10.spec.ts:323:1 › D8 Settings max held bills 1-10 default 3 persists frontend-only; strip stays /3 (4.3s)
  ✓  43 [desktop-1280x800] › tests/b10.spec.ts:346:1 › D9 receipt: On Khata + Credit-Khata + Incl. CGST/SGST labels preserved (4.7s)
  ✓  44 [desktop-1280x800] › tests/b10.spec.ts:376:1 › B1 TauriPosApi persists maxHeldBills in localStorage and reads it back; default 3 (6ms)
  ✓  45 [desktop-1280x800] › tests/b10.spec.ts:402:1 › B3 max_held_bills bounds: 0 rejected, 1 accepted, 10 accepted, 11 rejected (Mock + Tauri) (10ms)
  ✓  46 [desktop-1280x800] › tests/b10.spec.ts:453:1 › B2 Mock checkout gate: missing/expired/rollback fail before mutation; valid passes (16ms)
  ✓  47 [desktop-1280x800] › tests/b10.spec.ts:511:1 › B4 fixed-epoch clock boundaries: t0 valid, t0+14d expired, t0+14d+1s expired, last_seen-1s rollback, forward valid (4ms)
  ✓  48 [desktop-1280x800] › tests/b10.spec.ts:554:1 › B6 real valid check writes last_seen then stepping clock back 1s -> CLOCK_ROLLBACK on check, verify, and lease (7ms)
  ✓  42 [desktop-1280x800] › tests/b09.spec.ts:220:1 › D2 WhatsApp share text contains Incl. CGST / Incl. SGST (5.1s)

  48 passed (1.6m)
stderr:
npm notice run npx
npm notice run 'playwright' test tests/b09.spec.ts tests/b10.spec.ts
[WebServer] npm notice run dev
[WebServer] npm notice run vite --port 1420 --strictPort
[WebServer] (node:26784) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
(node:26820) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:26819) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] 4:44:23 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:23 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:25 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:28 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:28 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:29 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:29 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:32 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:33 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:33 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:33 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:33 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:34 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:35 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:36 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:36 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:37 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:37 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:37 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:38 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:39 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:40 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:42 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:43 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:44 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:44 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:46 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:47 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:48 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:48 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:49 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:49 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
(node:27415) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] 4:44:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:56 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:56 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:57 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:59 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:44:59 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:00 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:00 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:00 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
(node:27671) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] 4:45:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:05 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:08 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:12 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:12 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:14 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:14 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:15 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:18 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:18 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:19 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:20 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:20 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:20 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:21 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:25 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:26 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:26 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:28 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:29 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:29 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:45:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
```

### task_verify_TN_integration_seam
```text
cmd: just check && cd apps/pos && npm run build && npx astryx doctor --built dist && cd ../.. && grep -q "license_keys" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q "leases" apps/pos/src-tauri/migrations/0010_b10_license_lease.sql && grep -q "LICENSE_PUBLIC_KEY" apps/pos/src-tauri/src/lib.rs && grep -q "license_check_core" apps/pos/src-tauri/src/lib.rs && grep -q "license_verify_core" apps/pos/src-tauri/src/lib.rs && grep -q "ed25519-dalek" apps/pos/src-tauri/Cargo.toml && grep -q "licenseCheck" apps/pos/src/services/posApi.ts && grep -q "licenseVerify" apps/pos/src/services/posApi.ts && grep -q "licenseLease" apps/pos/src/services/posApi.ts && grep -q "licenseRefresh" apps/pos/src/services/posApi.ts && grep -q "Round-off (paise)" apps/pos/src/App.tsx && grep -q "Incl. CGST" apps/pos/src/App.tsx && grep -q "MAX_HELD_BILLS" apps/pos/src/App.tsx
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
dist/assets/MenuBottomSheet-IDHW0jIP.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-B6sLm_oF.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-DosgkIi2.js                                     1.25 kB │ gzip:   0.69 kB
dist/assets/MenuBottomSheetActionList-D-iAuSCL.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-DBALWDOm.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-CvPv7kBj.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-DuAZouav.js                                   1,398.21 kB │ gzip: 431.15 kB

✓ built in 898ms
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
        assets/index-CRSyHARN.css, assets/index-DuAZouav.js.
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
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.37s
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
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.31s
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
cmd: /usr/bin/python3 /home/m/.agents/scripts/lint-spec.py /home/m/hal-khata/.agent/plan/b-10-spec.md
exit=0
stdout:
/home/m/hal-khata/.agent/plan/b-10-spec.md: PASS (SPEC01-SPEC06)
```
