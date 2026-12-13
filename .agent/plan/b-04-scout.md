# b-04 Scout Digest — Unified Counter Hardware: Mobile Camera + Desktop USB/HID Barcode Scanner & 58mm/80mm Bluetooth/USB ESC/POS Thermal Printing

## Repo State (verified by direct file reads)

- **b-03 DONE:** Y2K UI, Smart SKU/Batches, Dynamic UPI QR, WhatsApp PNG Receipts.
- **b-03.1 DONE:** Real-Device Bugfixes & Mobile Billing UX (roundOff bounds, barcode normalization, import parser, WhatsApp sharekit/opener/fs, migration 0003, checkout auto-scroll/focus).
- **Current stack:** React 19 + Astryx UI (theme-y2k) + Tauri v2 (Rust/sqlx/SQLite) + MockPosApi (localStorage) + TauriPosApi (invoke).
- **justfile recipes:** `just check` (tsc + cargo check), `just test-e2e` (VITE_POS_MODE=mock playwright), `just verify` (check + test-e2e + cargo test).
- **Migrations:** 0001_init.sql (core tables), 0002_batches_settings_images.sql (store_settings, product_batches, images), 0003_non_unique_barcode.sql (drop barcode UNIQUE, normalize "").
- **store_settings table (from 0002):** `id TEXT PK DEFAULT '1'`, `shop_name`, `upi_id`, `phone`, `address`, `gstin`, `updated_at`. Singleton row `id='1'`.
- **Tauri plugins (installed):** `tauri-plugin-sharekit` (0.4.0-rc.8), `tauri-plugin-opener` (2), `tauri-plugin-fs` (2). JS: `@choochmeque/tauri-plugin-sharekit-api` (0.4.0-rc.8), `@tauri-apps/plugin-opener` (2.7.3), `@tauri-apps/plugin-fs` (2.8.0).
- **Capabilities (default.json):** `core:default`, `sharekit:default`, `opener:default`, `fs:default`, `fs:allow-write`, `fs:allow-read`.
- **tauri.conf.json:** `identifier: "com.halkhata.pos"`, `assetProtocol` for `$APPDATA/product_images/**`, plugins: sharekit, opener, fs.
- **PosApi interface (posApi.ts):** 21 methods including `getStoreSettings`, `updateStoreSettings`, `resolveScanCode`, `bulkImportProducts`, `saveProductImage`, `listProductBatches`.
- **MockPosApi:** Implements all PosApi methods backed by localStorage. `resolveScanCode` checks batch_code first, then barcode/sku.
- **Rust lib.rs:** `checkout_core` has roundOff bounds (±99) + negative-total airlocks. `resolve_scan_code_core` checks batch_code first, then barcode/sku. `store_settings_get/update` commands.
- **StoreSettings (Rust):** `id`, `shop_name`, `upi_id`, `phone`, `address`, `gstin`, `updated_at`.
- **App.tsx key components:**
  - `StoreSettingsSheet`: Fields for shop_name, upi_id, phone, address, gstin. Live UPI badge.
  - `BillScreen`: Popover autocomplete (max 4 results), inline Scan button (resolves via `resolveScanCode`), Cart, Held Bills, Checkout button.
  - `CheckoutSheet`: Payment mode (Cash/UPI/Credit-Khata), UPI QR via `UpiQrImage` (QRCode.toDataURL), auto-scroll/focus to receipt on success.
  - `Receipt`: 58mm thermal receipt preview, `shareOnWhatsApp` (renderReceiptPng → writeFile to cache → shareFile → openUrl wa.me → window.open fallback).
  - `InvoiceScreen`: Bulk Import dry-run via `parseImportInput` (ImportParseResult), Cancel buttons, bottom nav equal flex via `Grid columns={4}`.
- **Current scan flow:** `BillScreen` has inline Scan button → `scanCode()` → calls `api.resolveScanCode(code)` → if batch_code → adds that batch; if barcode/sku → adds product (FIFO batch at checkout).

## Key Files to Modify

| File | Change |
|------|--------|
| `apps/pos/src-tauri/migrations/0004_counter_hardware.sql` | New migration extending store_settings with printer columns |
| `apps/pos/src-tauri/src/lib.rs` | Add `EscPos` module, printer discovery/print commands, update `store_settings` structs, update `resolve_scan_code_core` for duplicate barcode disambiguation |
| `apps/pos/src-tauri/Cargo.toml` | Add printer crates: `escpos` (or `escpos-rs`), `serialport`, `rusb`, platform-specific Bluetooth/USB libs |
| `apps/pos/src-tauri/tauri.conf.json` | Add Bluetooth/serial/printer plugins |
| `apps/pos/src-tauri/capabilities/default.json` | Add Bluetooth/serial/printer permissions |
| `apps/pos/src/services/posApi.ts` | Add `listPrinters`, `printReceipt`, `printTestReceipt`, updated `resolveScanCode` return type |
| `apps/pos/src/utils/importParser.ts` | Already exists |
| `apps/pos/src/App.tsx` | Store Settings "Counter Hardware" card, BillScreen scan overlay, Scanner hook for HID wedge, unified `resolveScanCode` UI |
| `apps/pos/src/utils/scannerHook.ts` (new) | HID wedge hook for Desktop |
| `apps/pos/src-tauri/src/escpos.rs` (new) | Pure Rust ESC/POS byte builder |
| `apps/pos/src-tauri/src/printer.rs` (new) | Printer transport layer (Bluetooth SPP, USB serial, OS raw) |
| `apps/pos/tests/b04.spec.ts` (new) | E2E tests for hardware flow |

## Acceptance Criteria (from plan)

1. Migration 0004 extends `store_settings` with printer columns idempotently.
2. Pure Rust `EscPos` formatter generates exact byte sequences for 58mm (32-col) and 80mm (48-col) with deterministic tests.
3. `list_printers()` returns bonded Bluetooth (Android) + USB/serial/OS printers (Desktop) + mock printers.
4. `print_receipt(invoice_id)` / `print_test_receipt()` auto-connect from `store_settings` with zero popups.
5. Auto-print hook: `auto_print=true` + `printer_type!=none` → triggers `print_receipt` after checkout (non-blocking, checkout never fails).
5. Mobile camera scan: `@tauri-apps/plugin-barcode-scanner` with transparent WebView + Cancel overlay.
6. Desktop HID wedge: Global listener for rapid keystroke bursts (≥4 chars, <45ms/char, ends in Enter).
7. Smart resolution: batch_code → exact batch; sku → exact product; barcode → 1 match = add + toast; 2+ matches → Select Variant sheet; 0 matches → toast + Add Product action.
8. Store Settings "Counter Hardware" card: paper width toggle, Scan/Refresh Printers, Save & Test Print, Auto-Print toggle, Desktop scanner quick-test.
9. `just verify` + `npm run build && npx astryx doctor --built dist` + identifier check pass.