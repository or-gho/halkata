# B-08 Scout Digest — Pure UI & Layout Fixes (Stage-0, explore, read-only)
Repo: /home/m/hal-khata | Prior b-07b DONE (`.agent/plan/INDEX.md`)

**App structure:** `apps/pos/src/App.tsx` ≈1980 lines (single file). Components: `App` 269–473, `Receipt` 486–573, `StoreSettingsSheet` 575–723, `BillScreen` 725–1019, `CheckoutSheet` 1021–1215, `InventoryScreen` 1223–1521, `CustomersScreen` 1580–1739, `HistoryScreen` 1757–1821, `AccountDrawer` 1823–1980. Types: `services/posApi.ts`. Themes: `astryx-themes.ts` (stone/y2k). Entry: `main.tsx` (persists theme in `localStorage['hk-theme']`). No CSS files; inline styles + Astryx tokens. Tests: `tests/*.spec.ts`. Skill: `.agent/skill/pos-ui-astryx/SKILL.md`.

## #1 AccountDrawer — `App.tsx` 1823–1980
Collapsibles ALL `defaultIsOpen`: Google Drive Sync 1865, Offline Backup 1913, Insights 1937, Store Settings 1945, CA Reports 1961. No single-open gating. Drive status badge exists inside collapsible 1871–1874 ("Not connected" warning) but not in header. Raw Client ID `TextInput` at 1878 (shows `clientId`, needs hide/dedupe).
- Change: all 5 open-by-default → collapsed-by-default + only-one-open; add header Drive badge; hide/dedupe Client ID.
- Tests: `b07.spec.ts` 346–361 "D16 account drawer: 5 collapsible sections…" (expects sections visible; update for collapsed default).
- Risk: edits `AccountDrawer` only (frontend); shares `App.tsx` file with others but disjoint logic.

## #2 Checkout Customer Picker — `App.tsx` 1021–1215 (`CheckoutSheet`)
Combobox `Selector` 1172–1179 (live filter via `customerQuery` 1170 — already present). `"+ Add new customer"` Button 1184 sits after duplicate selected-customer `Text` 1180–1182 (Selector label already shows `name — balance`).
- Change: move `"+ Add new customer"` above the customer Selector; remove duplicate selected-customer `Text` 1180–1182; keep inline combobox + live filtering.
- Tests: `b07.spec.ts` 290–312 "D13 checkout combobox search…"; `pos.spec.ts` 32–51 khata checkout uses combobox.
- Risk: `CheckoutSheet` shared with #5 → NOT disjoint; sequence #2 before #5 or treat as shared seam.

## #5 58mm Thermal Receipt — `App.tsx` 486–573 (`Receipt`)
Badge always `"Paid"` variant=success at 540. Payment line shows raw `invoice.paymentMode` at 554 (would print `"credit_khata"`). No customer name shown.
- **SEAM CHECK `customerName`: ABSENT from DTO** (`Invoice` `posApi.ts` 189–193 has only `customerId?: string`; MockPosApi builds Invoice 1255–1259 with `customerId` only; name helper exists only in `HistoryScreen` 1769). **But addable frontend-only**: `CheckoutSheet` has `customers` prop 1022 + `selectedCustomer` 1051–1053; `HistoryScreen` has `customers` 1758 + `invoice.customerId` lookup → pass name into `Receipt`. NO PosApi/Rust/schema change → **NOT deferred to b-09**.
- Change: badge `"Paid"` always → `"On Khata"` badge when `credit_khata`; format `credit_khata`→`"Credit-Khata"`; show customer name.
- Tests: `pos.spec.ts` 15–21 receipt CGST/SGST; `b05.spec.ts` 127–140; `b07.spec.ts` 332–344 D15 history receipt.
- Risk: shares `CheckoutSheet`+`Receipt` with #2 → sequence.

## #8 Decouple Theme (Stone/Y2K) from Color Mode (Light/Dark) — `main.tsx` 18–67, `App.tsx` 269–270/349–356, `astryx-themes.ts` 1–17
**No Color Mode control exists in frontend today** (grep: zero `colorMode` wiring; `main.tsx` passes no `mode` to `<Theme>` → Astryx default `'system'`). Only Theme stone/y2k, persisted `localStorage['hk-theme']` (`main.tsx` 38–59). No Rust/`store_settings` theme column (`StoreSettings` `posApi.ts` 59–76) → zero-Rust safe.
- Orchestrator check (post-scout): both `@astryxdesign/theme-stone` and `theme-y2k` export `colorModes: readonly ["light","dark"]`, and Astryx `<Theme>` accepts `mode='light'|'dark'|'system'` → independent Light/Dark color mode is frontend-only feasible via `mode` prop + separate persisted key.
- Tests: `b07.spec.ts` 69–78 D5 theme toggle persists stone/y2k.
- Risk: touches `main.tsx`+`App.tsx`; disjoint logic from #1.

## #9 Bottom scroll padding on empty Cart — `App.tsx` 904–943 (`BillScreen`)
Empty-cart `Text` at 907; Held Bills heading `"Hold Bills (0/3)"` at 946. No bottom padding → held-bills row can clip at viewport bottom when cart empty.
- Change: add bottom scroll padding so `Hold Bills (0/3)` fully visible when cart empty.
- Tests: `pos.spec.ts` 97–144; `b05.spec.ts` 216–236 (clipping pattern to replicate).

## #10 Stock/Inventory table — `App.tsx` 1322–1345 (mobile cards) + 1347–1367 (desktop `Table`)
Desktop table has no container-width constraint, headers/prices wrap, buttons fixed `size="lg"`.
- Change: constrain container width; nowrap headers/prices; responsive button sizing on wide screens (1280x800).
- Tests: `b07.spec.ts` 240–254 D11; `pos.spec.ts` 128–136.

## Verify approach
Reuse `.agent/skill/pos-ui-astryx/SKILL.md` (Astryx primitives first, 44px tap targets, cards-mobile/tables-desktop, `npm run build && npx astryx doctor --built dist`, verify at 390x844 and 1280x800). Playwright e2e per issue (extend `b07.spec.ts`/`pos.spec.ts` patterns, new `b08.spec.ts`). Zero-Rust scope → `just check` (tsc) + Playwright, no cargo.
**Blockers/notes:** #2/#5 share `CheckoutSheet`+`Receipt` (sequence, not parallel); all issues touch single `App.tsx` → mimansa factoring must respect shared-file seam.
