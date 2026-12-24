# B-10 Scout Digest — Simplified Auth & Billing Gate (Stage-0, explore, read-only)
Repo: /home/m/hal-khata | Prior b-08+b-09 DONE @ commit `71b13039` (2026-12-24)

## 1. CURRENT AUTH STUBS — none exist for licensing
- No license key storage, no Ed25519/crypto crates, no /bill gating, no 402/403 errors anywhere.
- Google Sign-In exists ONLY for Drive Sync (drive.appdata). No server-side OAuth, no google_sub↔license binding.
- posApi.ts: StoreSettings has googleEmail/googleRefreshToken/googleClientId (lines 72–74, 132–134). Google Drive IPC: google_drive_connect/complete_code/disconnect/backup_now/list_backups/restore_cmd (lib.rs 5920–5940). PosApi methods googleDriveConnect…Restore (posApi.ts 358–363). MockPosApi googleDriveConnect sets googleEmail='mock.user@gmail.com' (posApi.ts 1633–1638).
- Cargo.toml deps: sha2 "0.10" only (line 36). NO ed25519/ring/nacl/cryptoxide. Cargo.toml lines 20–41.
- PosApi interface lines 331–383. PosApiErrorCode union lines 10–16 (no license/entitlement codes). StoreSettings interface lines 60–77 (no license fields).

## 2. ACCOUNT DRAWER / ACCOUNT PAGE
- AccountDrawer: App.tsx 1862–2028. 5 collapsibles via CollapsibleGroup type="single" (line 1911): Google Drive Sync (1913), Offline Backup (1960), Insights (1984), Store Settings (1992), CA Reports (2008). All default-collapsed (openSection null, line 1878).
- Header badge: "Drive connected" success / "Not connected" warning (lines 1900–1904). Client ID input only when not connected (1923–1925).
- Store Settings opened via "Open Store Settings" button (line 2003) → StoreSettingsSheet BottomSheet (lines 605–754). Invoice Prefix input line 666, preview line 667.
- Google Drive Sync + Offline Backup live in AccountDrawer collapsibles. Insights section at 1984 (overlap bug flagged in b-10 scope).
- Top bar currently has BOTH theme toggle (Stone/Y2K, lines 365–372) AND color-mode toggle (Light/Dark, lines 373–380). b-10 wants single Light↔Dark toggle, Stone/Y2K moved to Account→Settings.

## 3. /BILL AND /INVENTORY LAYOUT
- ROUTES: /bill /history /inventory /customers (lines 106–111). Bottom bar 4 tabs Bill/Stock/Khata/Acc (lines 408–442). Default route /bill (line 130).
- BillScreen: lines 756–1050. CheckoutSheet: 1053–1244. Cart section: 936–975. Held Bills: 976–1004 with hardcoded "/3" at line 978 ("Held Bills (${heldBills.length}/3)").
- Product search + barcode composer: lines 904–933 (search input 925–926, scan button 931–932).
- InventoryScreen: lines 1252–1520+. Desktop table at 1375–1405 with `maxWidth: "calc(var(--spacing-12) * 24)"`, `whiteSpace: "nowrap"` (already has nowrap headers/price cells, size="lg" buttons). contentWidth="26.25rem" Astryx clamp at line 396 (Layout prop).
- Customer combobox in checkout: lines 1205–1212. "Add new customer" button at line 1204 is AFTER the Selector (b-10 wants it before, inline +Add).
- max_held_bills constant: MAX_HELD_BILLS=3 in posApi.ts line 234 AND lib.rs line 15. Hardcoded "/3" in App.tsx line 978. No Store Settings field for it yet.

## 4. RECEIPT LABELS STATE — b-08/b-09 work confirmed landed
- Receipt: lines 513–585+. Badge "On Khata" warning / "Paid" success (568–569). Customer name line `customerName ? customerName : "Walk-in"` (572). Payment line `Payment ${paymentLabel(...)}` with credit_khata→"Credit-Khata" (511, 584). CGST/SGST "Incl. CGST"/"Incl. SGST" (579–580, b-09).
- WhatsApp receipt text buildReceiptText lines 219–233, CGST/SGST at 226–227 (b-09).
- b08.spec.ts witnesses: D3/D4 khata receipt (98–111), cash Walk-in counter-witness (113–123).

## 5. STORE SETTINGS SCHEMA
- StoreSettings: posApi.ts 60–77. Fields: id, shopName, upiId, phone, address, gstin, updatedAt, invoicePrefix, hardware, roundOffMode, round_off_mode, googleEmail, googleRefreshToken, googleClientId, lastDriveBackupAt, lastDriveBackupSizeBytes. NO license/lease/max_held_bills fields.
- MAX_HELD_BILLS=3 at posApi.ts 234, lib.rs line 15.
- b-09 fields: roundOffMode, invoice_prefix + normalizeStoredInvoicePrefix (posApi.ts 295–300, 428).
- Merge path: updateStoreSettings (posApi.ts 710) → store_settings_update_cmd (lib.rs 5842) → store_settings_update_core (lib.rs 2913) → validate+normalize prefix → DB update. fetch: store_settings_get (5835) → store_settings_get_core (2889).

## 6. RUST IPC SEAM
- generate_handler! at lib.rs 5981–6033 (~47 commands). Pattern: #[tauri::command] async fn name → _core fn (e.g., store_settings_get 5835 → store_settings_get_core 2889; checkout 5798 → checkout_core 2248).
- PosApi.invoke commands map 1:1 to Rust fn names (snake_case). TauriPosApi class at posApi.ts 683–773.
- Existing store_settings fetch/update IPC: getStoreSettings (706) → 'store_settings_get'; updateStoreSettings (710) → 'store_settings_update' with fromNewStoreSettings (446–467).

## 7. EXISTING TESTS
- Test files: b03.spec.ts, b031.spec.ts, b04.spec.ts, b05.spec.ts, b07.spec.ts, b08.spec.ts, b09.spec.ts, bridge.spec.ts, pos.spec.ts, property.spec.ts, smoke.spec.ts.
- b08.spec.ts: UI e2e for drawer/checkout/receipt/theme/cart/inventory (Playwright). b09.spec.ts: mock checkout/invoice/khata/settings.
- fast-check ^4.11.0 in package.json (line 9). property.spec.ts uses fast-check extensively (lines 2, 38, 130, 169, 204, 363, 411, 442, 462). b03.spec.ts also uses fast-check (line 2).
- NO existing auth/license/Ed25519 tests. No license-related property tests.

## 8. EDGE FILES
- NO existing Tauri commands for crypto/signature verification. NO license/lease/CLOCK_ROLLBACK/monotonic code anywhere in src-tauri.
- Cargo.toml lines 20–41: serde_json, serde, log, tauri, tauri-plugin-log/sharekit/opener/fs, sqlx, sqlx-sqlite (bundled), uuid, tokio, flate2, sha2, reqwest, rust_decimal, serialport, jni/ndk-context (android), tauri-plugin-barcode-scanner (mobile). No crypto crates.
- tauri.conf.json: standard plugins only (sharekit, opener, fs, barcode-scanner). No capabilities section, no custom URI schemes, no allowlist for external HTTP.
- No /bill route gating middleware. Route change is purely frontend state (routeFromPath line 128).

## Shared-file risks for mimansa disjoint allowed_paths
- lib.rs: command registrations (5981), store_settings core (2889/2913), constants (MAX_HELD_BILLS line 15). Touched by b-10 Rust IPC (license verify command, lease storage).
- posApi.ts: PosApi interface (331–383), StoreSettings (60–77), error codes (10–16), constants (234–248), MockPosApi state (828–843). Touched by b-10 TS API (license key methods, 402/403 codes, StoreSettings license fields).
- App.tsx: single ~2028-line file — BillScreen, CheckoutSheet, Receipt, AccountDrawer, InventoryScreen, ThemeContext, routes. All b-10 UI slices touch it. Sequential-only.
- Cargo.toml: would need ed25519/ring added (shared, high-risk).
- tauri.conf.json: may need capabilities for Cloudflare refresh server HTTP.

## Verify-skill candidates
- Existing: pos-ui-astryx (UI/layout), customer-settings-verify (Store Settings), khata-supplier-verify.
- New needed: license-verify (Ed25519 signature verification, clock-rollback guard, 402/403 typed errors, neutral anti-steering copy) — none exists yet.

## Open questions that block the spec
1. Where is license key stored: localStorage (TS) or Rust DB (SQLite)? Both?
2. Compiled-in Ed25519 public key: embedded constant in Rust lib.rs or passed via Tauri config?
3. 14-day offline lease: stored where? How does clock-rollback guard compare lease expiry vs system time?
4. Cloudflare refresh server: direct HTTP from TS (reqwest already in Cargo.toml) or new Tauri command? Never sync per-bill — when is it called?
5. /bill gate location: App.tsx route guard or BillScreen render-time check?
6. "Monotonic" clock guard: store last-seen lease timestamp and reject if clock moves backward?
7. max_held_bills: new Store Settings field + DB column, or frontend-only localStorage?
