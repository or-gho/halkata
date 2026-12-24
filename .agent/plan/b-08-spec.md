---
batch_id: "b-08"
status: "DONE"
rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
scout_digest: ".agent/plan/b-08-scout.md"
referenced_skills: [".agent/skill/pos-ui-astryx/SKILL.md"]
verify_triage: "exempt:pure-frontend UI/layout only — no conserved state, concurrency, hostile input, migration, auth, or numeric/totals changes; receipt badge is display-only on existing paymentMode"
term_bindings:
  theme: "Astryx visual theme slug 'stone' | 'y2k' (hk-theme); independent of color mode"
  color_mode: "Astryx <Theme mode> 'light' | 'dark' (hk-color-mode); orthogonal to theme — changing one never changes the other"
  on_khata: "receipt badge label shown iff invoice.paymentMode === 'credit_khata'; display-only, no totals/ledger change (b-09 owns ledger display)"
  valid: "a persisted hk-theme/hk-color-mode value exactly matching its allowed slug set ('stone'|'y2k', 'light'|'dark'); anything else fails closed to the default"
  lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
  atomic: "the T2 slice lands the App.tsx context type and main.tsx provider/<Theme mode> wiring together so no intermediate non-compiling state is dispatched; not a database transaction"
assumptions:
  - "Both installed Astryx themes export colorModes ['light','dark'] | check/fallback: @astryxdesign/theme-stone/dist + theme-y2k/dist .d.ts verified colorModes readonly ['light','dark']; if mode='dark' renders light tokens, astryx doctor + visual check fail closed at gate"
  - "localStorage available for hk-theme/hk-color-mode | check/fallback: existing try/catch in-memory fallback in main.tsx retained; unavailable storage -> defaults stone/light, toggle still works in-memory"
  - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects verified at targeted b08 run startup"
  - "customerName resolvable frontend-only at every Receipt call site | check/fallback: CheckoutSheet selectedCustomer (App.tsx 1051-1053) and HistoryScreen customers+customerId lookup (1758/1769) per scout; unresolved/absent -> renders 'Walk-in' (existing App.tsx 1769 wording, locked by D4)"
tasks:
  - id: T1_interface_lock
    mode: shared
    priority: primary
    depends_on: []
    allowed_paths: []
    forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
    verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  - id: T2_theme_wiring
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src/main.tsx", "apps/pos/src/App.tsx"]
    forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
    verify: "just check"
  - id: T3_account_drawer
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_theme_wiring]
    allowed_paths: ["apps/pos/src/App.tsx"]
    forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
    verify: "just check"
  - id: T4_checkout_receipt
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T3_account_drawer]
    allowed_paths: ["apps/pos/src/App.tsx"]
    forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
    verify: "just check"
  - id: T5_bill_inventory_layout
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T4_checkout_receipt]
    allowed_paths: ["apps/pos/src/App.tsx"]
    forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**", "apps/pos/tests/**"]
    verify: "just check"
  - id: T6_b08_e2e_tests
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout]
    allowed_paths: ["apps/pos/tests/b08.spec.ts", "apps/pos/tests/b07.spec.ts", "apps/pos/tests/b03.spec.ts", "apps/pos/tests/b04.spec.ts", "apps/pos/tests/b05.spec.ts"]
    forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/App.tsx", "apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
    verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts'"
  - id: TN_integration_seam
    mode: shared
    priority: primary
    depends_on: [T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout, T6_b08_e2e_tests]
    allowed_paths: []
    forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src-tauri/**"]
    verify: "just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q \"hk-color-mode\" apps/pos/src/main.tsx && grep -q \"mode={colorMode}\" apps/pos/src/main.tsx && grep -q \"toggleColorMode\" apps/pos/src/App.tsx && grep -q \"customerName\" apps/pos/src/App.tsx && grep -q \"On Khata\" apps/pos/src/App.tsx && ! grep -q \"customerName\" apps/pos/src/services/posApi.ts"
---

## 1. Context, Scope Fence & Fragility

**Target Module:** `apps/pos` frontend only — `src/App.tsx` (single ~1980-line file: `Receipt` 486–573, `CheckoutSheet` 1021–1215, `BillScreen` 725–1019, `InventoryScreen` 1223–1521, `AccountDrawer` 1823–1980), `src/main.tsx` (theme wiring 18–67), tests under `tests/`. Issues #1, #2, #5, #8, #9, #10 from the b-08 batch definition.

**Allowed Dependencies:**
- Astryx primitives/tokens only (`pos-ui-astryx` skill): no raw hex/px, no new CSS files, ≥44px tap targets preserved
- Existing frontend state: `ThemeContext` (`currentTheme`/`toggleTheme`, App.tsx 269–270), CheckoutSheet `customers`/`selectedCustomer`, HistoryScreen customer lookup
- Astryx `<Theme mode>` prop (`'light'|'dark'`) — both stone/y2k export `colorModes: ["light","dark"]` (verified post-scout)

**Forbidden Scope (Hard Fence):**
- ❌ ZERO Rust: no `src-tauri/**`, no migrations, no schema, no `store_settings` change
- ❌ ZERO PosApi contract change: no `services/posApi.ts` edits — `Invoice` DTO unchanged (no `customerName` field added)
- ❌ No billing math: totals, GST split, round-off, khata ledger semantics untouched (b-09 owns #3/#4/#6/#7)
- ❌ No new dependencies, no theme-package changes (`astryx-themes.ts` is generated — do not hand-edit)

**Part–Whole Fragility:**
- **`App.tsx` shared file (invalidate sequencing):** all six issues edit one file; #2 and #5 share `CheckoutSheet`+`Receipt`. Mimansa must sequence slices, never dispatch parallel same-file edits.
- **Receipt (degradable):** a badge/name display bug degrades printed/preview receipts only; checkout totals and persistence remain sound.
- **`main.tsx` theme wiring (degradable):** a color-mode wiring fault must fail closed to Stone/Light, never unstyled app (existing fail-closed pattern, main.tsx 38–45).

**Allowed File Edits:**
- `apps/pos/src/App.tsx` — AccountDrawer accordions+header badge (#1), CheckoutSheet picker order/dedupe (#2), Receipt badge/payment-format/customer-name display (#5), Cart bottom padding (#9), Inventory desktop table sizing (#10), theme/color-mode settings controls (#8)
- `apps/pos/src/main.tsx` — independent color-mode state + `<Theme mode>` wiring, persisted `hk-color-mode` (#8)
- `apps/pos/tests/b08.spec.ts` — new e2e file for #1/#2/#5/#8/#9/#10 witnesses
- `apps/pos/tests/b07.spec.ts` — minimal updates only where D16 collapsed-default contradicts old expectations (owned by the e2e slice)
- `apps/pos/tests/b03.spec.ts`, `apps/pos/tests/b04.spec.ts`, `apps/pos/tests/b05.spec.ts` — minimal expand-before-interact updates ONLY where the D1 collapsed-default (or D5 header controls) changed visibility paths (added post-audit: orchestrator full `just verify` gate found 12 such failures in these suites; test-only adaptation, zero prod change)

---

## 2. Locked Decisions & Proof Contract

| ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
|----|----------------------|-----------------|----------------------------|-------------|
| D1 | AccountDrawer: all 5 collapsibles collapsed by default; single-open (opening one closes others). Drawer header shows Drive status badge with pinned texts: connected iff `googleEmail` present → `"Drive connected"` (success variant), else `"Not connected"` (existing 1871–1874 wording, warning variant). Raw Client ID input hidden when connected (shown only in the not-connected setup state, preserving connect function) | Open drawer → all sections collapsed, header badge visible; open "Store Settings" → only it open; connect state shows no Client ID field | Any section open by default, two sections open at once, wrong badge text/variant, Client ID visible while connected, or connect flow loses its input when disconnected | Playwright b08: drawer open → sections collapsed → open two sequentially → assert only latest open; header badge exact text+variant both states; Client ID visibility both states |
| D2 | CheckoutSheet: `+ Add new customer` button rendered ABOVE the Customer Selector; duplicate selected-customer `Text` (1180–1182) removed (Selector label `name — balance` is the single display); live filtering via existing `customerQuery` unchanged | Checkout with customers → Add button precedes combobox in DOM/visual order; selecting a customer shows name exactly once | Add button below selector, selected customer text duplicated, or live filter broken | Playwright b08 (extends b07 D13 pattern b07.spec.ts 290–312): order assertion + type-to-filter narrows options + non-duplication: selected customer's name occurs exactly once in CheckoutSheet text after selection |
| D3 | Receipt: iff `invoice.paymentMode === 'credit_khata'`, badge = `"On Khata"` (non-success variant) and payment line renders `"Credit-Khata"`; otherwise badge `"Paid"` success and payment line unchanged. No totals/GST/discount values change | Credit-khata checkout → receipt badge "On Khata", payment line "Credit-Khata", no "Paid"; cash checkout → "Paid" | credit_khata receipt shows green "Paid" or raw `credit_khata`; any money value differs from pre-change | Playwright b08: khata checkout receipt assertions + cash counter-witness; existing pos.spec.ts 15–21 CGST/SGST receipt test still passes |
| D4 | Receipt shows customer name display-only: `Receipt` gains optional `customerName?: string` prop; resolved frontend-only at EACH Receipt call site from the already-loaded `customers` list by `invoice.customerId` — HistoryScreen via its existing lookup (1769) and the BillScreen post-checkout receipt (App.tsx ~875; BillScreen already receives `customers` prop ~747). Scout correction (T4 evidence): CheckoutSheet has NO Receipt call site, so `selectedCustomer?.name` wiring is replaced by call-site resolution — same prop/interface, same witness, no DTO change; absent/unresolved → receipt renders the line `"Walk-in"` (existing App.tsx 1769 wording — ONE locked behavior, supersedes any omit-line reading). `Invoice` DTO and PosApi unchanged | Khata checkout for "Asha Rao" → receipt shows "Asha Rao"; walk-in/unresolved receipt shows "Walk-in" and never crashes | Name required from DTO (compile error), stale name from previous bill, walk-in receipt shows blank/error, or line omitted | `just check` (tsc) + Playwright b08 khata + walk-in receipt tests asserting exact "Walk-in" text |
| D5 | Theme vs Color Mode decoupled: `ThemeContext` gains `colorMode: 'light'|'dark'` + `toggleColorMode`; `main.tsx` holds independent state persisted at `localStorage['hk-color-mode']` (default `'light'`, fail-closed), passes `mode={colorMode}` to `<Theme>` independent of `hk-theme`; settings surface shows two separate controls (Stone/Y2K theme, Light/Dark color mode); toggling either never alters the other | Set Dark → reload → still Dark + previous theme; switch theme → color mode unchanged; switch mode → theme unchanged | Shared key/toggle (theme switch resets mode), mode not persisted, `mode` prop unwired (DOM stays light), or corrupted slug crashes | Playwright b08: set mode dark → reload persists → switch theme → mode still dark → switch mode → theme still y2k/stone; **DOM effect asserted**: computed `--color-background-body` (or themed surface background) differs between light and dark at same theme; corrupted `hk-color-mode='bogus'` → light default rendered, `hk-theme='bogus'` → stone (other key preserved); extends b07 D5 (69–78) without breaking it |
| D6 | Layout: (#9) empty-Cart scroll container gains bottom padding via Astryx spacing token (`var(--spacing-*)`, no raw px) so `Hold Bills (0/3)` is fully visible at 390x844; (#10) desktop Inventory table sits in a width-constrained Astryx container (max-width from size/spacing token, table width < viewport at 1280x800), header+price cells `whiteSpace: 'nowrap'`, action buttons KEEP `size="lg"` so height comes from the theme token `--size-element-lg: 2.8rem` (=44.8px, main.tsx 18–34) — no raw px anywhere (pos-ui-astryx); only button width/flex may adapt responsively. Mobile card layout unchanged | 390x844 empty cart → Hold Bills heading fully in viewport; 1280x800 inventory → no header/price wrapping, table narrower than viewport, buttons ≥44px tall | Hold Bills clipped, wrapped prices mid-number, tap targets <44px, raw px/hex introduced, or mobile layout regresses | Playwright b08: (#9) bounding-box visibility at 390x844 (b05.spec.ts 216–236 pattern); (#10) at 1280x800 assert computed `whiteSpace === 'nowrap'` on header/price cells, table `boundingBox().width < viewport.width`, every action button `boundingBox().height >= 44`; b07 D11 (240–254) still passes; `astryx doctor` purity gate |

**Hard-Stop BLOCKED Rule:**
Any task forcing a `posApi.ts`/Rust/schema change (incl. adding `customerName` to the `Invoice` DTO instead of the display-only prop in D4), changing totals/GST/round-off math, or hand-editing `astryx-themes.ts` is **BLOCKED** — stop and report to sutra; do not improvise. This keeps b-08 frontend-only for the b-09 contract batch.

---

## 3. Locked Interfaces & Data Model

### 3.1 Unique Identity & Tenant Scope
- No data-model change. Display identity only: `Invoice` DTO, `StoreSettings`, loaders all unchanged.
- Persistence additions are frontend-only localStorage keys: existing `hk-theme` (`'stone'|'y2k'`) + new `hk-color-mode` (`'light'|'dark'`). No server/DB copy.

### 3.2 Core Invariants (Immutable)
```ts
// App.tsx / main.tsx additions (signatures frozen by T1):
type ColorMode = 'light' | 'dark';                 // default 'light'
// SEAM (locked): main.tsx ThemedApp is the SOLE owner of both states + localStorage.
// App.tsx consumes ONLY via ThemeContext — it never reads hk-theme/hk-color-mode directly.
type ThemeContextValue = {
  currentTheme: PosThemeSlug; toggleTheme: () => void;       // existing (hk-theme)
  colorMode: ColorMode; toggleColorMode: () => void;         // NEW: flips light<->dark, persists hk-color-mode
};
// main.tsx render seam (exact wiring):
//   <ThemeContext.Provider value={{ currentTheme, toggleTheme, colorMode, toggleColorMode }}>
//     <Theme theme={currentTheme === 'y2k' ? posThemeY2k : posThemeStone} mode={colorMode}>
//       <App /></Theme></ThemeContext.Provider>
// init fns: initThemeSlug (existing) + initColorMode (NEW, same fail-closed try/catch, default 'light')
// Receipt props gain (display-only, optional):
{ invoice: Invoice; products: Product[]; storeSettings: StoreSettings; customerName?: string }
const paymentLabel = (m: string) => m === 'credit_khata' ? 'Credit-Khata' : m; // receipt payment line only
```
```ts
// Unchanged (frozen): PosApi interface, Invoice DTO (customerId only), StoreSettings,
// MAX_* bounds, all error codes — grep-verifiable zero-diff in services/posApi.ts + src-tauri/
```

### 3.3 Swappable Adapters (the only seams that may differ)
| Adapter | Interface | Implementation Location |
|---------|-----------|------------------------|
| `ReceiptCustomerName` | `customerName?: string` prop → display line | Call-site resolution by `invoice.customerId` from loaded `customers`: HistoryScreen lookup (1769) + BillScreen post-checkout receipt (~875, `customers` prop ~747) — frontend resolution only |
| `ThemeSelection` | `hk-theme` ↔ stone/y2k | main.tsx `initThemeSlug`/`toggleTheme` (existing) |
| `ColorModeSelection` | `hk-color-mode` ↔ `<Theme mode>` | main.tsx new state + `mode` prop (b-08 #8) |

### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
| Failure Mode | Where | Fail-Closed Behavior |
|--------------|-------|----------------------|
| **Uninitialized** | localStorage empty/unavailable for `hk-color-mode` | Default `'light'` (existing try/catch pattern); theme defaults Stone. Never throws, never unstyled |
| **Corrupted/Invalid** | `hk-color-mode` ∉ {`light`,`dark`} or `hk-theme` ∉ {`stone`,`y2k`} (tampered/legacy value) | Fail closed per-key: invalid mode → `'light'`, invalid theme → `'stone'`; the other key's valid value is preserved. Never throws, never unstyled |
| **Expired/Deleted** | Receipt for invoice whose `customerId` no longer resolves | `customerName` undefined → renders `"Walk-in"` (D4 locked wording); receipt still renders |
| **Forbidden Combinations** | (a) `credit_khata` + missing customer already blocked upstream by checkout (b-07 rule, unchanged). (b) Theme/color-mode toggles in any order. (c) AccountDrawer two sections open | (a) No b-08 change. (b) Orthogonal: each toggle writes only its own key; no combined invalid state exists. (c) Impossible by construction: single `openSection` state (D1) — opening a section replaces, never adds; asserted in D1 Enforced By |

---

## 4. Boundary Contracts & Limits

### 4.1 Internal Seam Invariants (unchanged unless listed)
| Boundary | Precondition | Postcondition | Max Bound | Typed Error |
|----------|--------------|---------------|-----------|-------------|
| `Receipt` render | invoice + products (+ optional customerName) | Badge/payment-line labels per D3/D4; all money lines identical to pre-b-08 | 58mm thermal width (existing) | none new (display only) |
| `checkout` (display seam only) | existing rules unchanged | Receipt receives resolved name from already-loaded `customers` | — | unchanged (`empty_cart`, `not_found`, ...) |
| `Theme`/`ThemeContext` | `hk-theme`, `hk-color-mode` any valid/invalid/missing values | stone/y2k × light/dark compose independently (4 combos) | 2 themes × 2 modes | none (fail-closed defaults) |
| `AccountDrawer` collapsibles | drawer open | 0 sections open initially; ≤1 open at any time | 5 sections | none |

### 4.2 Untrusted Input Bounds
No new user input in b-08. Existing inputs (customer search query, Client ID when shown in setup state) keep current handling/bounds. No §4.2 parser table — explicitly out of scope; any new input field is BLOCKED per Hard-Stop.

### 4.3 Exact Typed Errors (additive only)
None. `PosApiErrorCode` union unchanged (verify: zero diff in `posApi.ts`, `src-tauri/`).

### 4.4 Environment Assumptions (Each with Check/Fallback)
| Assumption | Check / Fallback |
|------------|------------------|
| Stone + Y2K both render dark mode via `<Theme mode>` | Post-scout `.d.ts` evidence (`colorModes: ["light","dark"]` both); runtime dark visual check at gate — if dark tokens absent, D5 BLOCKED back to sutra, not papered over |
| localStorage available in Playwright | existing try/catch; persistence test fails closed if unavailable |
| Playwright projects 390x844 + 1280x800 exist | `playwright.config.ts` verified at targeted run startup |
| Astryx doctor gate | `npm run build && npx astryx doctor --built dist` fails delivery closed |

---

**Handoff:** §§1–4 drafted from b-08 scout digest. `@pramana` triage: `exempt` (reuse `pos-ui-astryx`). Goldfish Round 2 PASS (direct agy toolcall, blocking: 0) → human `approve` received → `@mimansa` factoring in §5 below. No worker before this §5 lint PASS + per-task verify pairing (Step 6).

---

## 5. Factored Execution Tasks

Factoring note (shared-file constraint): T3/T4/T5 all edit `apps/pos/src/App.tsx` and are chained `depends_on` in sequence (T2 → T3 → T4 → T5) — same-file slices NEVER dispatch in parallel. T2 spans `main.tsx`+`App.tsx` because the §3.2 seam is atomic (context type in App.tsx, provider+`<Theme mode>` in main.tsx; splitting them leaves a non-compiling intermediate). The only parallel-safe pair is T6 (tests) — and it depends on all impl slices by design (failing-test-first is satisfied inside T6 against landed behavior; impl slices are witnesses-grepped at TN). Per-task verify = the cited `pos-ui-astryx` skill Run Commands (`just check`, Playwright viewports, build+doctor at T1/TN).

| ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
|----|-------|------|------------|---------------|----------------|
| T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (ThemeContextValue + colorMode/toggleColorMode seam, Receipt `customerName?` prop, `paymentLabel` credit_khata mapping, hk-color-mode key); zero-diff fence on `posApi.ts` + `src-tauri/**` recorded. No file writes. | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
| T2_theme_wiring | #8 Theme⊥Color-Mode wiring: App.tsx ThemeContext gains `colorMode`/`toggleColorMode` (+fail-closed default `'light'`); main.tsx owns both states, persists `hk-color-mode`, passes `mode={colorMode}` to `<Theme>` per §3.2 seam; header cluster shows two independent controls (existing theme button App.tsx ~350 + NEW Light/Dark button). Invalid slugs fail closed per-key (D5). | isolated | T1_interface_lock | apps/pos/src/main.tsx, apps/pos/src/App.tsx | `just check` |
| T3_account_drawer | #1 AccountDrawer only: 5 collapsibles → single-open state, collapsed by default; header Drive badge (`"Drive connected"` success / `"Not connected"` warning per D1); Client ID input only in not-connected setup state. No other App regions touched. | isolated | T1_interface_lock, T2_theme_wiring | apps/pos/src/App.tsx | `just check` |
| T4_checkout_receipt | #2+#5 shared seam (one slice — CheckoutSheet owns both): move `+ Add new customer` above Selector, delete duplicate selected-customer Text (D2); Receipt badge `On Khata` + payment line `Credit-Khata` iff `credit_khata` else unchanged (D3); `customerName?` prop wired at HistoryScreen lookup; BillScreen post-checkout call-site wiring completes in T5 (same slice chain, BillScreen region) per D4 scout correction, unresolved renders `"Walk-in"`. DTO/PosApi untouched. | isolated | T1_interface_lock, T3_account_drawer | apps/pos/src/App.tsx | `just check` |
| T5_bill_inventory_layout | #9+#10 layout: BillScreen Cart bottom padding via spacing token so `Hold Bills (0/3)` visible empty-cart at 390x844 (D6#9); InventoryScreen desktop Table width-constrained container, header/price `nowrap`, buttons keep `size="lg"` (token `--size-element-lg` ≥44px, no raw px) (D6#10). Mobile cards untouched. | isolated | T1_interface_lock, T4_checkout_receipt | apps/pos/src/App.tsx | `just check` |
| T6_b08_e2e_tests | Playwright witnesses for D1–D6 in new `tests/b08.spec.ts` (390x844 + 1280x800 projects): drawer collapsed/single-open/badge/Client-ID, checkout order+non-duplication+live filter, receipt On-Khata/Credit-Khata/customer-name/Walk-in (+cash counter-witness), theme⊥mode persistence+DOM-mode+corrupted-slug fallback, cart padding visibility, inventory nowrap/width/height assertions. Minimal `b07.spec.ts` updates only where D16 collapsed-default aged out; b07 D5/D11/D13/D15 patterns preserved. | isolated | T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout | apps/pos/tests/b08.spec.ts, apps/pos/tests/b07.spec.ts | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b08.spec.ts tests/b07.spec.ts'` |
| TN_integration_seam | Cross-slice wiring: main.tsx `mode={colorMode}`+`hk-color-mode` ↔ App.tsx context/drawer/checkout/receipt/layout ↔ e2e compose; zero-diff fence proves `customerName` absent from `posApi.ts` (and by §1 fence, `src-tauri/**` untouched — orchestrator runs full `just verify` outside packet). Zero-write seam check. | shared | T1_interface_lock, T2_theme_wiring, T3_account_drawer, T4_checkout_receipt, T5_bill_inventory_layout, T6_b08_e2e_tests | [] | `just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "hk-color-mode" apps/pos/src/main.tsx && grep -q "mode={colorMode}" apps/pos/src/main.tsx && grep -q "toggleColorMode" apps/pos/src/App.tsx && grep -q "customerName" apps/pos/src/App.tsx && grep -q "On Khata" apps/pos/src/App.tsx && ! grep -q "customerName" apps/pos/src/services/posApi.ts` |

---

**Status:** DONE — Goldfish R2 PASS + human approve; §5 factored (T1-T6+TN, App.tsx slices sequential; T5 follow-up corrected by T6 audit: header nowrap via Astryx plugin hook); `lint-spec` PASS; full `just verify` exit 0; b-08 audit PASS (direct agy).
