---
batch_id: "b-07"
status: "DONE"
rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
scout_digest: ".agent/plan/b-07-scout.md"
referenced_skills: [".agent/skill/pos-ui-astryx/SKILL.md"]
verify_triage: "exempt:UI/UX polish, theming, and formatting changes only — no core state mutations, no concurrency, no hostile input parsing, no irreversible transforms, no auth/tenant isolation changes, no numeric stability issues; existing posApi bounds and typed errors unchanged"
term_bindings:
  active pill: "the single highlighted nav item rendered as a rounded-full container (w-14 h-8) with high-contrast label underneath"
  high-contrast: "WCAG AAA contrast ratio (>= 7:1) for text and >= 4.5:1 for UI elements against theme background"
  bottom sheet: "Astryx BottomSheet primitive (mobile) or Sheet/Drawer (desktop) — never a raw modal div"
  sticky: "CSS position: sticky with explicit z-index; never fixed to viewport bottom on desktop"
  Walk-in: "sentinel customerId === null representing anonymous cash sale"
  Advance: "customer.creditBalancePaise < 0 displayed as positive rupees with 'Advance' prefix (no minus sign)"
  Settled: "customer.creditBalancePaise === 0"
  sync: "Google Drive backup synchronization (one-way upload/download via Tauri backend); not mutual exclusion or distributed consensus"
  lock: "zero-write shared setup freezing the §3 signatures; shared tasks write no files, and downstream isolated tasks implement exclusively within their own allowed_paths without changing the locked signatures"
  valid: "input passes parser guard (finite, positive, within max bound) — never 'correct' in a business-logic sense"
assumptions:
  - "Astryx theme-stone tokens remain stable | check/fallback: npx astryx doctor --built dist fails if tokens drift"
  - "localStorage available for theme persistence | check/fallback: try/catch with in-memory fallback, no persistence"
  - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects array verified at startup"
  - "CSS custom properties supported in target browsers | check/fallback: @supports (--custom: 0) guard in theme toggle"
tasks:
  - id: T1_interface_lock
    mode: shared
    priority: primary
    depends_on: []
    allowed_paths: []
    forbidden_paths: []
    verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  - id: T2_impl_app
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src/App.tsx"]
    forbidden_paths: ["apps/pos/src/main.tsx", "apps/pos/src/astryx-themes.ts", "apps/pos/tests/b07.spec.ts"]
    verify: "just check"
  - id: T3_impl_main
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src/main.tsx"]
    forbidden_paths: ["apps/pos/src/App.tsx", "apps/pos/src/astryx-themes.ts", "apps/pos/tests/b07.spec.ts"]
    verify: "just check"
  - id: T4_impl_themes
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock]
    allowed_paths: ["apps/pos/src/astryx-themes.ts"]
    forbidden_paths: ["apps/pos/src/App.tsx", "apps/pos/src/main.tsx", "apps/pos/tests/b07.spec.ts"]
    verify: "just check"
  - id: T2_b07_e2e_tests
    mode: isolated
    priority: primary
    depends_on: [T1_interface_lock, T2_impl_app, T3_impl_main, T4_impl_themes]
    allowed_paths: ["apps/pos/tests/b07.spec.ts"]
    forbidden_paths: ["apps/pos/src/App.tsx", "apps/pos/src/main.tsx", "apps/pos/src/astryx-themes.ts"]
    verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts'"
  - id: TN_integration_seam
    mode: shared
    priority: primary
    depends_on: [T1_interface_lock, T2_impl_app, T3_impl_main, T4_impl_themes, T2_b07_e2e_tests]
    allowed_paths: []
    forbidden_paths: []
    verify: "just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist && VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts'"
---

## 1. Context, Scope Fence & Fragility

**Target Module:** `apps/pos` (React 19 + Astryx Stone theme, Vite, Playwright) — **frontend only**.  
**Allowed Dependencies:**  
- Astryx primitives: `AppShell`, `BottomSheet`, `Drawer`, `Button`, `Badge`, `Icon`, `Grid`, `VStack`, `HStack`, `Text`, `Heading`, `List`, `ListItem`, `Table`, `Selector`, `SegmentedControl`, `TextInput`, `FileInput`, `Popover`, `PopoverTrigger`, `Section`, `Card`, `Drawer`, `LayoutFooter`  
- Theme tokens: `@astryxdesign/theme-stone` + custom `--color-*`, `--size-*`, `--radius-*`, `--spacing-*` via CSS custom properties  
- `lucide-react` for reference icon shapes (SVG paths copied, not imported at runtime)  
- `localStorage` for theme persistence  
- Existing `posApi.ts` types and bounds (immutable)  

**Forbidden Scope (Hard Fence — Out of Scope for b-07, deferred to b-07b):**  
- ❌ `apps/pos/src-tauri/` — no Rust, no SQLite migrations  
- ❌ Backend-persisted customer `Refund / Give` entries  
- ❌ Nullable backend walk-in invoice changes  
- ❌ Custom GST invoice prefix/sequence persistence (<= 16 chars)  
- ❌ Supplier/PO/Debit-Note admin UI (b-06 scope)  
- ❌ Any `PosApi` signature changes or new error codes  

**Part–Whole Fragility:**  
- **Global Shell & Nav (1.1–1.5):** Single shared `AppShell` + `LayoutFooter` — if bottom nav ARIA or active pill breaks, **whole app navigation degrades** (obligation priority: invalidate).  
- **Theme Toggle (1.6):** CSS custom property swap — if toggle fails, **falls back to Stone** (deferrable, no data loss).  
- **Customers/Khata (2.1–2.6):** Inline drawer + BottomSheet — if Khata drawer renders below list, **visual overlap only**; data operations via existing `recordPayment`/`listKhata` remain sound.  
- **Inventory Cards (3.1–3.2):** Mobile List / Desktop Table — if card layout breaks, **read-only degradation**; mutations via existing BottomSheets unaffected.  
- **Bill Stepper (4.1–4.2):** Packaged vs Loose unified component — if stepper math wrong, **checkout validates via posApi** (boundary catches `invalid_qty`).  
- **Checkout Sheet (5.1–5.3):** Customer combobox + GST labels — if combobox create-inline fails, **falls back to existing Selector**; GST math via `previewInvoiceTotals` (pure, tested).  
- **Receipt/History/Account (6.1–6.3):** Read-only formatting — if timestamps/Walk-in wrong, **visual only**; no API impact.  

**Allowed File Edits (apps/pos/src + apps/pos/tests):**  
- `apps/pos/src/App.tsx` — all screen components, bottom nav, theme context, SVG icons  
- `apps/pos/src/main.tsx` — theme provider setup for dual-theme  
- `apps/pos/src/astryx-themes.ts` — add Y2K theme import (generated, do not hand-edit tokens)  
- `apps/pos/tests/b07.spec.ts` — new Playwright tests (mobile + desktop); canonical path, invoked as `tests/b07.spec.ts` from within `apps/pos`  

---

## 2. Locked Decisions & Proof Contract

| ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
|----|----------------------|-----------------|----------------------------|-------------|
| D1 | Bottom nav = `<nav aria-label="Primary navigation">` with 4 icon-only buttons; active item = pill `w-14 h-8 rounded-full bg-primary` + label `text-[11px] font-semibold text-primary-foreground` underneath | At 390x844, "Bill" shows blue pill + "Bill" label; others ghost | Active pill missing, label overflow, >4 items, `<nav>` absent | Playwright: `nav[aria-label="Primary navigation"]` has 4 buttons; active has `rounded-full` + label |
| D2 | Custom SVGs: `viewBox="0 0 24 24"`, `stroke="currentColor"`, `stroke-width="2"`, `fill="none"`, `stroke-linecap="round"`, `stroke-linejoin="round"`; 6 icons: Bill (receipt), History (clock-rotate-left), Stock (package), Khata (book-open), Scan (barcode), Account (user) | `<svg viewBox="0 0 24 24" stroke="currentColor" ...><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>` | Any icon uses `fill`, hardcoded `#hex`, `width/height` attrs, or any `lucide-react` import (direct, aliased, or re-exported) / JSX usage at render in `.ts` or `.tsx` | `grep -rIn "lucide-react" apps/pos/src apps/pos/package.json` returns no matches (no import-line filtering; covers `.ts`/`.tsx` and manifest, and any JSX use requires such an import); Playwright: zero `[data-lucide]` elements rendered |
| D3 | Desktop (>1024px): content centered `mx-auto max-w-[420px]` with padded scrollbar (`::-webkit-scrollbar { width: 8px } ::-webkit-scrollbar-thumb { background: var(--color-border) }`) so badges never squeeze | At 1280x800, Bill screen centered, scrollbar thumb visible, badge text unclipped | Content flush left, scrollbar invisible, badge truncated | Playwright 1280x800: `.app-shell-main` has `margin-left: auto`, `margin-right: auto` |
| D4 | Popover trigger wraps `<button>` or `[role="button"]` — search Popover uses `PopoverTrigger asChild` wrapping `Button` containing `TextInput` (not raw `TextInput`) | Search Popover opens on Button click, `aria-haspopup="dialog"` on button | Console shows `astryx` ARIA warning "Popover trigger must be a button" | Playwright: `console.on('message', msg => msg.text().includes('astryx') && fail())` |
| D5 | Theme toggle: two themes — **Stone** (default) and **Y2K** (high-contrast, cyan/magenta accent on dark) — persisted in `localStorage['hk-theme']`; applied via `<Theme theme={currentTheme}>`; CSS custom properties for accent colors | Toggle clicks → `localStorage.setItem('hk-theme', 'y2k')` → page re-renders with Y2K tokens | Toggle clicks but `localStorage` unchanged; theme flicker on reload; Y2K contrast < 7:1 | Playwright: reload → theme matches `localStorage`; `astryx doctor` passes; axe-core contrast check |
| D6 | Customers: `+ Add` button next to header (`HStack justify="between"`); filter chips `All | Due | Advance | Settled` with live counts from `customers.filter(...).length` | Chips show "All (12) · Due (3) · Advance (2) · Settled (7)" | Chips missing, counts stale, no chips | Playwright: chip text includes counts; click filters list |
| D7 | Default sort: `balance > 0` (Due, highest first) → `balance < 0` (Advance) → `balance === 0` (Settled) | Due ₹500, Due ₹100, Advance ₹200, Settled | Any other order (e.g. alphabetical) | Playwright: first 3 cards = Due descending, then Advance, then Settled |
| D8 | Status badges: Due (red), Advance (amber, text "Advance ₹X.XX" no minus), Settled (neutral) | Customer with -20000 paise shows "Advance ₹200.00" amber badge | Shows "-₹200.00" or red badge | Playwright: `textContent` matches regex `/Advance ₹\d+\.\d{2}/` on negative balance |
| D9 | Khata drawer: bottom sheet (`BottomSheet height="tall"`) titled "Khata — {name}" with `×` close button (top-right); entries: local date/time `23 Dec 2026, 10:40 AM`, capitalized type (`Charge`/`Payment`), right-aligned signed amount (`+₹100.00` / `-₹50.00`) | Entry: "23 Dec 2026, 10:40 AM · Charge · +₹100.00" | ISO timestamp, lowercase type, left-aligned amount | Playwright: drawer open → `textContent` matches format; close button works |
| D10 | Rupee parser: `parseRupeesToPaise(input) → number | Error` — `Number.isFinite(rupees) && rupees > 0` then `Math.round(rupees * 100)`; inline validation in Record Payment BottomSheet (error under input, never page-top toast) | Input "100.50" → 10050; "abc" → inline "Enter valid amount" | Parser throws, returns negative, error leaks to global toast | Playwright: invalid input → inline error only; valid → submits |
| D11 | Inventory card: 2-row — top: name, SKU, price, stock + `OK`/`Low` badge top-right; bottom: `Restock` `Edit` `Details` buttons `flex gap-2` | Mobile: stacked rows; Desktop: Table row with Actions cell | Single row, badge missing, buttons stacked vertically | Playwright: mobile card has 2 `VStack` sections; desktop Table has 3 action buttons |
| D12 | Bill stepper: unified `[ -  1  + ]` bordered component matching Scout §5 `stepFor`: `step=100` for `g`, `step=1` for `kg` and `ltr`, `step=1` for `pcs`; editable qty opens BottomSheet decimal `TextInput` (`inputMode="decimal"`) for manual fractional entry on loose items (`kg|g|ltr`), integer keypad for `pcs`; compact trash icon (24x24) replaces wide pink Remove pill | Packaged: `[ -  3  + ]`; 250g item `[ -  250  + ]` → `+` gives 350g; loose manual entry `1.250` kg via decimal input | Separate components, wide Remove pill, integer-only keypad for loose, or `step=0.01` for `kg|g|ltr` | Playwright: both item types share stepper component; g-step 250→350; loose decimal manual entry accepted; trash icon `aria-label="Remove"` |
| D13 | Checkout: searchable customer combobox (`Popover` + `TextInput` + `List`); pinned `+ Add new customer` creates via `api.addCustomer` (Name, Phone) and auto-selects; balance shows `Advance ₹X.XX` format; a submitted non-null `customerId` absent from `listCustomers()` fails closed with typed `not_found` (inline error, checkout blocked) — `null` is reserved strictly for explicit Walk-in selection | Type "Ama" → filters list; click + Add → modal → submits → combobox shows new customer | Combobox not searchable, +Add missing, balance shows "-₹", or stale `customerId` silently becomes Walk-in/`null` | Playwright: search filters; +Add creates + selects; balance format; stale-id counterexample submits → inline `not_found`, no checkout, no Walk-in substitution |
| D14 | GST-inclusive label: `Incl. CGST ₹X.XX • Incl. SGST ₹X.XX` right-aligned; summary rows: Subtotal, Discount (`-₹X.XX`), Round-off, Total; segmented labels `Customer` `Shop` `Manual` | Discount row shows "−₹10.00" (minus sign) right-aligned | "Discount ₹10.00" (no minus), left-aligned | Playwright: discount row textContent matches `/−₹\d+\.\d{2}/` |
| D15 | History receipt: hide duplicate "Share on WhatsApp" inside expanded receipt (keep list-level only); show "Walk-in" when `customerId === null`; ISO → local date/time; 2-row card: row1 invoiceNo + total, row2 date + customer + paymentMode | Expanded receipt has NO WhatsApp button; list shows "Walk-in" | WhatsApp button appears twice; "null" shown | Playwright: expanded receipt `button:has-text("Share on WhatsApp")` count = 0; list has "Walk-in" |
| D16 | Account drawer: sticky header with `×` close; 5 collapsible `Section` accordions matching Scout §8 AccountDrawer blocks — Google Drive Sync (shows "Not connected" badge when disconnected, hides Disconnect/Backup Now/Restore), Offline Backup (Export/Preview/Restore row), Insights, Store Settings, CA Reports (collapsible accordion behaviour is new in b-07 vs Scout's plain `Section` blocks); no Invoice Settings accordion — custom Invoice Settings prefix persistence is out of b-07 scope, deferred to b-07b (§1 Forbidden Scope) | Drive disconnected → only "Connect" + Client ID input visible; all 5 named sections present and collapsible | Disconnect/Backup/Restore visible when disconnected, an `Invoice Settings` section appears, or any of the 5 Scout §8 names is missing/renamed | Playwright: all 5 section names (Google Drive Sync, Offline Backup, Insights, Store Settings, CA Reports) present, collapse toggles work, `section:has-text("Google Drive")` has no "Disconnect" button when `!settings.googleEmail` |

**Hard-Stop BLOCKED Rule:**  
Any task that edits `src-tauri/`, adds `PosApi` methods, changes `PosApiErrorCode`, or modifies SQLite schema is **BLOCKED** — move to `b-07b`.

---

## 3. Locked Interfaces & Data Model

### 3.1 Unique Identity & Tenant Scope
- **Theme Key:** `localStorage['hk-theme']` ∈ `{"stone", "y2k"}` — single-key, no tenant/namespace (single-store POS).  
- **Navigation Identity:** `route` state ∈ `ALL_PATHS` (Bill, History, Inventory, Customers) — mutually exclusive.  
- **Customer Identity:** `customer.id` (UUID v4) — unique across `listCustomers()`; `null` = Walk-in sentinel.  
- **Khata Entry Identity:** `entry.id` + `entry.customerId` — scoped to customer.  

### 3.2 Core Invariants (Immutable — from posApi.ts)
```ts
// Monetary: all paise, integer, safe
type Paise = number & { readonly _brand: 'Paise' }; // nominal via helper

// Customer balance semantics (unchanged)
interface Customer {
  id: string;
  name: string;
  phone: string;
  creditBalancePaise: number; // >0 = Due (owes shop), <0 = Advance (shop owes), 0 = Settled
}

// Khata entry kinds (unchanged)
type KhataKind = 'charge' | 'payment'; // charge = sale on credit, payment = customer paid

// Invoice payment modes (unchanged)
type PaymentMode = 'cash' | 'upi' | 'credit_khata';

// GST rates (unchanged)
const GST_RATES_BPS = [0, 500, 1200, 1800, 2800] as const;
```

### 3.3 Swappable Adapters (UI-Only)
| Adapter | Interface | Implementation Location |
|---------|-----------|------------------------|
| `ThemeProvider` | `currentTheme: 'stone' \| 'y2k'`, `toggleTheme()`, `initTheme()` | `App.tsx` context + `main.tsx` |
| `SvgIcon` | `name: 'bill' \| 'history' \| 'stock' \| 'khata' \| 'scan' \| 'account'` → `ReactElement` | `App.tsx` `ICONS` map |
| `BottomNav` | `active: RoutePath`, `onNavigate(path)` | `App.tsx` `LayoutFooter` |
| `ParseRupees` | `parse(input: string): number \| Error` | `App.tsx` `parseRupeesToPaise` |
| `FormatDate` | `format(iso: string): string` // "23 Dec 2026, 10:40 AM" | `App.tsx` `fmtDateTime` |

### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
| Failure Mode | Where | Typed Error / Fail-Closed Behavior |
|--------------|-------|-----------------------------------|
| **Uninitialized** | `localStorage['hk-theme']` missing on load | Default to `'stone'`; no throw |
| **Expired/Deleted** | Submitted non-null `customerId` not found in `listCustomers()` during checkout | Fail closed: `checkout` returns `{ ok: false, error: { code: 'not_found', message: 'Customer not found' } }`; inline error, checkout blocked until a valid customer is reselected or Walk-in is explicitly chosen (`null` reserved strictly for explicit Walk-in selection, never as a fallback for a stale id) |
| **Forbidden Combination** | `creditBalancePaise < 0` (Advance) AND `paymentMode === 'credit_khata'` | `checkout` returns `{ ok: false, error: { code: 'invalid_payment_mode', message: 'Advance customers cannot use Khata' } }` |

---

## 4. Boundary Contracts & Limits

### 4.1 Internal Seam Invariants (posApi.ts — Unchanged)
| Boundary | Precondition | Postcondition | Max Bound | Typed Error |
|----------|--------------|---------------|-----------|-------------|
| `recordPayment` | `amountPaise > 0 && Number.isSafeInteger(amountPaise)` | Appends `KhataEntry{ kind: 'payment', amountPaise }`; `customer.creditBalancePaise -= amountPaise` | `MAX_CART_ITEMS` N/A | `invalid_amount` |
| `checkout` | `cart.length > 0 && cart.length <= MAX_CART_ITEMS`; any submitted non-null `customerId` must exist in `listCustomers()` (`null` only for explicit Walk-in) | Returns `Invoice` with `cgstPaise + sgstPaise === gstPaise` | `MAX_INVOICES = 1000` (FIFO) | `empty_cart`, `max_cart_items`, `customer_required`, `not_found` (stale `customerId`) |
| `listKhata` | `customerId` exists | Returns `KhataEntry[]` sorted by `createdAt` desc | N/A | `not_found` |

### 4.2 Untrusted Input Bounds (UI → posApi)
| Input | Parser / Guard | Max Bound | Error Path |
|-------|----------------|-----------|------------|
| Customer search query | `query.trim().slice(0, 64)` | 64 chars | Truncate silently |
| New customer name | `name.trim().slice(0, 80)` | 80 chars | Inline "Name too long" |
| New customer phone | `phone.replace(/\D/g, '').slice(0, 15)` | 15 digits | Inline "Invalid phone" |
| Record payment amount | `parseRupeesToPaise(input)` → `number \| Error` | `Number.MAX_SAFE_INTEGER` paise | Inline "Enter valid amount" |
| Discount (checkout) | `Math.round(Number(input) * 100)` | `subtotalPaise` | Inline "Discount exceeds subtotal" |
| Round-off (checkout) | `Math.round(Number(input) * 100)` | ±9999 paise | Inline "Round-off too large" |

### 4.3 Exact Typed Errors (Exported from posApi.ts — Immutable)
```ts
export type PosApiErrorCode =
  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  | 'not_found' | 'empty_cart' | 'customer_required'
  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented';
```
**No new error codes in b-07.** UI surfaces these via inline validation (never global toast for payment/quantity).

### 4.4 Environment Assumptions (Each with Check/Fallback)
| Assumption | Check / Fallback |
|------------|------------------|
| `localStorage` available | `try { localStorage.getItem('hk-theme') } catch { return 'stone' }` |
| CSS custom properties supported | `@supports (--custom: 0) { :root { --hk-accent: ... } }` else inline style fallback |
| `Intl.DateTimeFormat` for local date/time | `new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }).replace(',', '')` |
| Playwright projects 390x844 + 1280x800 | `playwright.config.ts` projects array verified at startup of the targeted b07 Playwright run (`T2_b07_e2e_tests` / `TN_integration_seam` verify) |
| Astryx `astryx doctor --built dist` passes | Runs (after `npm run build`) in `T1_interface_lock` and `TN_integration_seam` verify; failure blocks delivery |

---

**Handoff:** Spec is `READY`. Goldfish Round 2 PASS (blocking: 0); tasks factored and ready for Worker.

## 5. Factored Execution Tasks

| ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
|----|-------|------|------------|---------------|----------------|
| T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only; no file writes — downstream isolated tasks implement within these signatures and must not change them. | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
| T2_impl_app | Implement App.tsx UI: AppShell, bottom nav, theme context, SVG icons, all D1–D16 screens. | isolated | T1_interface_lock | apps/pos/src/App.tsx | `just check` |
| T3_impl_main | Implement main.tsx: theme provider setup for dual-theme (Stone + Y2K). | isolated | T1_interface_lock | apps/pos/src/main.tsx | `just check` |
| T4_impl_themes | Implement astryx-themes.ts: add Y2K theme import (generated, do not hand-edit tokens). | isolated | T1_interface_lock | apps/pos/src/astryx-themes.ts | `just check` |
| T2_b07_e2e_tests | Playwright E2E tests in apps/pos/tests/b07.spec.ts: mobile 390x844 + desktop 1280x800 covering bottom nav, theme toggle, filter chips, status badges, khata drawer, bill stepper, checkout combobox, GST labels, history receipt, account drawer. | isolated | T1_interface_lock, T2_impl_app, T3_impl_main, T4_impl_themes | apps/pos/tests/b07.spec.ts | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts'` |
| TN_integration_seam | Cross-slice wiring: verify shared shell/theme + isolated impl/tests compose without conflicts. Zero-write seam check. | shared | T1_interface_lock, T2_impl_app, T3_impl_main, T4_impl_themes, T2_b07_e2e_tests | [] | `just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist && VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts'` |

---

**Status:** DONE — Worker verification passed: `just check` exit 0; build + `astryx doctor` pass 25/warn 0/fail 0; full Playwright 170 passed/4 skipped/0 failed (b07: 29 passed/1 skipped). D13/D6 customer creation BLOCKED to b-07b (no `PosApi.addCustomer`; Hard-Stop no signature changes) — UI fails closed inline. See Worker summary for other compat deviations.
