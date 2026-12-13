# b-04 Spec — Unified Counter Hardware: Mobile Camera + Desktop USB/HID Barcode Scanner & 58mm/80mm Bluetooth/USB ESC/POS Thermal Printing (Final — Post-Goldfish)

Ref: .agent/plan/b-04-scout.md

## 1. Context, Scope Fence & Local References

- **Target box:** `apps/pos` — Frontend React 19 + Meta Astryx UI (theme-y2k) + Tauri v2 (Rust/sqlx/SQLite) backend.
- **Depends on:** b-03 (Y2K UI, Smart SKU/Batches, UPI QR, WhatsApp PNG) and b-03.1 (Real-Device Bugfixes & Mobile Billing UX).
- **Ref:** `.agent/plan/b-04-scout.md` (Stage 0 digest).
- **Referenced Skills:** `.agent/skill/pos-ui-astryx/SKILL.md` (Astryx primitives only; no raw `<div>`/hex/px; 4 POS UX laws — sticky checkout bar, 1-tap add, cards-on-mobile/tables-on-desktop, >=44px tap targets).
- **justfile recipes:** `just check` (tsc + cargo check), `just test-e2e` (VITE_POS_MODE=mock playwright), `just verify` (check + test-e2e + cargo test).
- **Allowed deps (exact, pinned):**
  - npm: `@tauri-apps/plugin-barcode-scanner` (^2.4.0) — mobile camera scanning; `@choochmeque/tauri-plugin-sharekit-api` (already in b-03.1).
  - cargo: `tauri-plugin-barcode-scanner` ("2") — Tauri v2 camera plugin; `serialport` ("4") — Desktop USB CDC/ACM serial (no community Tauri plugin needed).
  - **Dropped:** `@tauri-apps/plugin-bluetooth-serial`, `@tauri-apps/plugin-serialport`, `tauri-plugin-bluetooth-serial`, `tauri-plugin-serialport`, `rusb`, `escpos` crate — all unverified community plugins; Bluetooth SPP is implemented in-repo via JNI (§4.4), USB serial via the `serialport` crate.
- **Forbidden scope:** No edits to PosApi interfaces except additive methods (incl. Decision D18's optional `batchId?: string | null` parameter on `addToCart`); no new Tauri commands beyond those specified; no raw `<div>`/hex/px; no schema changes except migration 0004.
- **Must pass:** `just verify` (tsc + cargo test + playwright), `npm run build && npx astryx doctor --built dist`, `tauri.conf.json` `identifier == "com.halkhata.pos"`.

## 2. Locked Decisions & Invariants Table

| ID | Decision | Rationale | Enforced In |
|----|----------|-----------|-------------|
| D1 | Migration 0004 is the **sole** source of the 5 hardware columns; `ensure_columns` keeps only the 8 pre-b-04 columns | Single source of truth | Migration 0004, lib.rs |
| D2 | Pure Rust ESC/POS byte builder (`escpos.rs`) — no external crate; deterministic tests for 58mm (32-col) and 80mm (48-col) | Deterministic tests, no native deps | `escpos.rs`, Cargo tests |
| D3 | `list_printers()` returns bonded Bluetooth (Android, via JNI) + USB/serial/OS raw printers (Desktop) + mock printers | Cross-platform, zero popups | lib.rs commands, posApi.ts |
| D4 | `print_receipt(invoice_id)` & `print_test_receipt()` read `store_settings` and auto-connect; zero manual picker popups | Zero-config printing | lib.rs print commands |
| D5 | Auto-print hook: `auto_print=true` → fire-and-forget `print_receipt` after checkout commit; event payload is exactly `PrintResult` (never `PosResult<PrintResult>`); non-blocking toast on failure; checkout never fails | Checkout never fails; 1:1 event/listener shape | `checkout` Tauri command (§4.7) + App-level listener (§7.1) |
| D6 | Mobile camera scan: `@tauri-apps/plugin-barcode-scanner` imperative `scan()`/`cancel()` with transparent WebView + Cancel overlay | Android camera access | App.tsx BillScreen |
| D7 | Desktop HID wedge: global listener for rapid keystroke bursts (≥4 chars, <45ms/char, ends in Enter) | Desktop USB/2.4GHz scanner support | `useHidScanner` hook |
| D8 | Smart resolution: batch_code → exact batch; sku → exact; barcode 1=add, 2+=Select Variant, 0=toast+Add | Duplicate barcode support (b-03.1) | `resolveScanCode` + UI |
| D9 | Store Settings "Counter Hardware" card: paper width, printer discovery, Save & Test Print, Auto-Print toggle | Unified hardware UI | StoreSettingsSheet |
| D10 | `resolveScanCode` returns a 4-variant discriminated union; `MockPosApi` mirrors it | Consistent resolution | posApi.ts + MockPosApi |
| D11 | ESC/POS: 58mm (32-col) / 80mm (48-col) exact wrapping, GS V partial cut, `₹` → `Rs.` ASCII fallback, deterministic tests | Receipt fidelity | `escpos.rs` |
| D12 | `PrinterDeviceType = 'bluetooth' \| 'usb'` for `PrinterInfo.type`; `PrinterType = 'none' \| 'bluetooth' \| 'usb'` for `StoreSettingsHardware.printerType` | Type safety | posApi.ts, lib.rs |
| D13 | `ScanResolution` `'variant'` items include `unit`; Select Variant sheet shows unit | Complete disambiguation UI | posApi.ts, App.tsx |
| D14 | Rust IPC structs use `#[serde(rename_all = "camelCase")]` (field names) + `#[serde(tag = "type")]` (variant tag) so JSON matches TS 1:1 | No mapper drift | lib.rs, posApi.ts |
| D15 | `PrinterNotConfigured` / `printer_not_configured` added to `PosApiErrorCode` (Rust + TS) | Distinct typed error for unconfigured printer | lib.rs, posApi.ts |
| D16 | HID scanner is **gated** off when any sheet is open (`settingsOpen`, `variantModalOpen`, `checkoutOpen`) | Testing a scanner in Settings must not add to cart | BillScreen `useHidScanner` |
| D17 | Auto-print result listener is hoisted to the **top-level `App` shell** (not `CheckoutSheet`) | `CheckoutSheet` unmounts on close; listener must survive | App.tsx |
| D18 | **Option A (locked):** scanning a batch QR locks `batchId` onto the cart line | Batch-exact scans deduct from that batch at checkout (FEFO locked-batch path) | `cart_add_core`/`cart_add` (`batch_id: Option<String>`), `PosApi.addToCart(..., batchId?)`, `BillScreen.handleScan` (§4.9) |

## 3. TypeScript Contract (`apps/pos/src/services/posApi.ts`) — Additions

### 3.1 New Types (single source of truth — no duplicates)

```typescript
export type PrinterDeviceType = 'bluetooth' | 'usb';
export type PrinterType = 'none' | 'bluetooth' | 'usb';
export type PaperWidth = 58 | 80;

export interface PrinterInfo {
  readonly id: string;
  readonly name: string;
  readonly type: PrinterDeviceType;
  readonly address: string;      // BT MAC on Android, USB device path / OS queue on Desktop
  readonly paperWidth: PaperWidth;
}

export interface StoreSettingsHardware {
  readonly printerType: PrinterType;
  readonly printerName: string;
  readonly printerAddress: string;
  readonly paperWidth: PaperWidth;
  readonly autoPrint: boolean;
}

export interface StoreSettings {
  readonly id: string;
  readonly shopName: string;
  readonly upiId: string | null;
  readonly phone: string | null;
  readonly address: string | null;
  readonly gstin: string | null;
  readonly updatedAt: string;
  readonly hardware: StoreSettingsHardware; // NEW (nested)
}

// Scan resolution — 4 variants, mirrors Rust `ScanResolution` 1:1
export type ScanResolution =
  | { type: 'batch'; productId: string; productName: string; sku: string; batchId: string; batchCode: string }
  | { type: 'product'; productId: string; productName: string; sku: string; batchId: null; batchCode: null }
  | { type: 'variant'; products: readonly ScanVariantItem[] }
  | { type: 'not_found'; code: string };

export interface ScanVariantItem {
  readonly productId: string;
  readonly productName: string;
  readonly sku: string;
  readonly stockQty: number;
  readonly unitPricePaise: number;
  readonly unit: string;
}

export interface PrintResult {
  readonly success: boolean;
  readonly message?: string;
}
```

### 3.2 Extended `PosApiErrorCode` (Rust + TS)

```typescript
export type PosApiErrorCode =
  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  | 'not_found' | 'empty_cart' | 'customer_required'
  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented'
  | 'printer_not_configured';   // NEW (b-04)
```

Rust:
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum PosApiErrorCode {
    // ... existing variants ...
    PrinterNotConfigured,   // NEW (b-04)
}
```

### 3.3 Extended PosApi Interface

```typescript
listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
printTestReceipt(): Promise<Result<PrintResult>>;
getStoreSettings(): Promise<Result<StoreSettings>>; // now includes hardware
updateStoreSettings(input: {
  shopName?: string; upiId?: string | null; phone?: string | null;
  address?: string | null; gstin?: string | null;
  hardware?: Partial<StoreSettingsHardware>;
}): Promise<Result<StoreSettings>>;
resolveScanCode(code: string): Promise<Result<ScanResolution>>;
// Additive (b-04 Option A — batch locking on batch scan):
addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
```

### 3.4 Exact `TauriPosApi` mappers (Rust → TS)

Rust wire type (flat `StoreSettings`):
```typescript
export interface RustStoreSettings {
  id: string; shop_name: string; upi_id: string | null; phone: string | null;
  address: string | null; gstin: string | null; updated_at: string;
  // b-04 hardware fields (flat, snake_case on the wire):
  printer_type: string; printer_name: string; printer_address: string;
  paper_width_mm: number; auto_print: boolean;
}
export interface RustNewStoreSettings {
  shop_name?: string; upi_id?: string | null; phone?: string | null;
  address?: string | null; gstin?: string | null;
  printer_type?: string; printer_name?: string; printer_address?: string;
  paper_width_mm?: number; auto_print?: boolean;
}
```

**Mapper: flat Rust `StoreSettings` → nested TS `StoreSettings.hardware`:**
```typescript
export function toStoreSettings(r: RustStoreSettings): StoreSettings {
  return {
    id: r.id,
    shopName: r.shop_name,
    upiId: r.upi_id,
    phone: r.phone,
    address: r.address,
    gstin: r.gstin,
    updatedAt: r.updated_at,
    hardware: {
      printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
      printerName: r.printer_name,
      printerAddress: r.printer_address,
      paperWidth: r.paper_width_mm === 80 ? 80 : 58,
      autoPrint: r.auto_print === true,
    },
  };
}

export function fromNewStoreSettings(ts: {
  shopName?: string; upiId?: string | null; phone?: string | null;
  address?: string | null; gstin?: string | null;
  hardware?: Partial<StoreSettingsHardware>;
}): RustNewStoreSettings {
  const out: RustNewStoreSettings = {};
  if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
  if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
  if ('phone' in ts) out.phone = ts.phone ?? null;
  if ('address' in ts) out.address = ts.address ?? null;
  if ('gstin' in ts) out.gstin = ts.gstin ?? null;
  const h = ts.hardware;
  if (h && 'printerType' in h && h.printerType !== undefined) out.printer_type = h.printerType;
  if (h && 'printerName' in h && h.printerName !== undefined) out.printer_name = h.printerName;
  if (h && 'printerAddress' in h && h.printerAddress !== undefined) out.printer_address = h.printerAddress;
  if (h && 'paperWidth' in h && h.paperWidth !== undefined) out.paper_width_mm = h.paperWidth;
  if (h && 'autoPrint' in h && h.autoPrint !== undefined) out.auto_print = h.autoPrint;
  return out;
}
```

**Mapper: Rust `ScanResolution` (camelCase wire) → TS `ScanResolution`:** Rust already emits `camelCase` field names + a `"type"` tag, so the wire value already matches the TS union 1:1 — **no field mapping is needed**:
```typescript
// Rust wire for the 'variant' case:
// { "type": "variant", "products": [{ "productId": "...", "productName": "...",
//   "sku": "...", "stockQty": 10.0, "unitPricePaise": 2800, "unit": "pcs" }] }
// → TS ScanResolution 'variant' case, directly assignable.
async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
  const r = await this.invokeCommand<PosResult<ScanResolution>>('resolve_scan_code', { code });
  return r;
}
```

**Mapper: Rust `PrinterInfo` (camelCase wire) → TS `PrinterInfo`:**
```typescript
// Rust wire: { "id": "...", "name": "...", "type": "bluetooth",
//              "address": "...", "paperWidth": 58 }
// → TS PrinterInfo, directly assignable.
async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
  const r = await this.invokeCommand<PosResult<PrinterInfo[]>>('list_printers', {});
  return r;
}
```

### 3.5 MockPosApi Extensions

```typescript
function defaultStoreSettings(): StoreSettings {
  return {
    id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
    updatedAt: new Date().toISOString(),
    hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
  };
}

const MOCK_PRINTERS: PrinterInfo[] = [
  { id: 'mock-bt-1', name: 'RPP02N (Mock)', type: 'bluetooth', address: '00:11:22:33:44:55', paperWidth: 58 },
  { id: 'mock-usb-1', name: 'USB Printer (Mock)', type: 'usb', address: '/dev/ttyUSB0', paperWidth: 80 },
];
```

`MockPosApi.resolveScanCode` mirrors the Rust 4-variant logic:
- batch_code exact → `{ type: 'batch', ... }`
- sku exact → `{ type: 'product', ... }`
- barcode matches: 0 → `{ type: 'not_found', code }`; 1 → `{ type: 'product', ... }`; 2+ → `{ type: 'variant', products: [...] }` (each item includes `unit`)

## 4. Rust Contract (`apps/pos/src-tauri/src/lib.rs`)

### 4.1 Migration `0004_counter_hardware.sql` — SOLE source of hardware columns

```sql
PRAGMA foreign_keys = ON;

ALTER TABLE store_settings ADD COLUMN printer_type TEXT NOT NULL DEFAULT 'none';
ALTER TABLE store_settings ADD COLUMN printer_name TEXT NOT NULL DEFAULT '';
ALTER TABLE store_settings ADD COLUMN printer_address TEXT NOT NULL DEFAULT '';
ALTER TABLE store_settings ADD COLUMN paper_width_mm INTEGER NOT NULL DEFAULT 58;
ALTER TABLE store_settings ADD COLUMN auto_print INTEGER NOT NULL DEFAULT 0;

-- CHECK constraints via triggers (SQLite has no ALTER TABLE ADD CONSTRAINT)
CREATE TRIGGER IF NOT EXISTS store_settings_paper_width_check
BEFORE UPDATE ON store_settings
FOR EACH ROW WHEN NEW.paper_width_mm NOT IN (58, 80)
BEGIN
    SELECT RAISE(ABORT, 'Invalid paper_width_mm');
END;

CREATE TRIGGER IF NOT EXISTS store_settings_printer_type_check
BEFORE UPDATE ON store_settings
FOR EACH ROW WHEN NEW.printer_type NOT IN ('none', 'bluetooth', 'usb')
BEGIN
    SELECT RAISE(ABORT, 'Invalid printer_type');
END;
```

`ensure_columns` in `lib.rs` keeps **only the 8 pre-b-04 columns** (no hardware `ALTER TABLE`):
```rust
async fn ensure_columns(pool: &SqlitePool) -> Result<(), String> {
    let wanted: [(&str, &str, &str); 8] = [
        ("products", "image_path", "ALTER TABLE products ADD COLUMN image_path TEXT"),
        ("products", "barcode", "ALTER TABLE products ADD COLUMN barcode TEXT"),
        ("invoices", "invoice_no", "ALTER TABLE invoices ADD COLUMN invoice_no TEXT NOT NULL DEFAULT 'INV-0001'"),
        ("invoice_items", "batch_id", "ALTER TABLE invoice_items ADD COLUMN batch_id TEXT REFERENCES product_batches(id)"),
        ("invoice_items", "cost_price_paise", "ALTER TABLE invoice_items ADD COLUMN cost_price_paise INTEGER"),
        ("cart_items", "batch_id", "ALTER TABLE cart_items ADD COLUMN batch_id TEXT"),
        ("cart_items", "cost_price_paise", "ALTER TABLE cart_items ADD COLUMN cost_price_paise INTEGER"),
        ("products", "updated_at", "ALTER TABLE products ADD COLUMN updated_at TEXT NOT NULL DEFAULT ''"),
    ];
    // ... unchanged pragma_table_info guard loop ...
}
```

### 4.2 Extended structs — serde `camelCase` (field names) + `tag = "type"` (variant tag)

```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct StoreSettings {
    pub id: String,
    pub shop_name: String,
    pub upi_id: Option<String>,
    pub phone: Option<String>,
    pub address: Option<String>,
    pub gstin: Option<String>,
    pub updated_at: String,
    // Hardware (b-04)
    pub printer_type: String,      // "none" | "bluetooth" | "usb"
    pub printer_name: String,
    pub printer_address: String,
    pub paper_width_mm: i64,       // 58 or 80
    pub auto_print: bool,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewStoreSettings {
    pub shop_name: Option<String>,
    pub upi_id: Option<String>,
    pub phone: Option<String>,
    pub address: Option<String>,
    pub gstin: Option<String>,
    pub printer_type: Option<String>,
    pub printer_name: Option<String>,
    pub printer_address: Option<String>,
    pub paper_width_mm: Option<i64>,
    pub auto_print: Option<bool>,
}

// camelCase fields so the wire matches TS 1:1 (no mapper needed).
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PrinterInfo {
    pub id: String,
    pub name: String,
    pub r#type: PrinterDeviceType,   // "bluetooth" | "usb"
    pub address: String,
    pub paper_width: i64,             // 58 | 80  → wire "paperWidth"
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum PrinterDeviceType {
    Bluetooth,
    Usb,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PrintResult {
    pub success: bool,
    pub message: Option<String>,
}

// `PartialEq` only (no `Eq`): ScanVariantItem holds `stock_qty: f64`.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum ScanResolution {
    #[serde(rename_all = "camelCase")]
    Batch {
        product_id: String,
        product_name: String,
        sku: String,
        batch_id: String,
        batch_code: String,
    },
    #[serde(rename_all = "camelCase")]
    Product {
        product_id: String,
        product_name: String,
        sku: String,
        batch_id: Option<String>,
        batch_code: Option<String>,
    },
    #[serde(rename_all = "camelCase")]
    Variant {
        products: Vec<ScanVariantItem>,
    },
    #[serde(rename_all = "camelCase")]
    NotFound {
        code: String,
    },
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ScanVariantItem {
    pub product_id: String,
    pub product_name: String,
    pub sku: String,
    pub stock_qty: f64,
    pub unit_price_paise: i64,
    pub unit: String,
}
```

### 4.3 ESC/POS byte builder (`escpos.rs` — new module)

```rust
pub struct EscPosBuilder { paper_width: PaperWidth, buffer: Vec<u8> }

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum PaperWidth { Mm58, Mm80 }

impl EscPosBuilder {
    pub fn new(width: PaperWidth) -> Self;
    pub fn init(&mut self) -> &mut Self;              // ESC @
    pub fn align_center(&mut self) -> &mut Self;      // ESC a 1
    pub fn align_left(&mut self) -> &mut Self;        // ESC a 0
    pub fn bold_on(&mut self) -> &mut Self;           // ESC E 1
    pub fn bold_off(&mut self) -> &mut Self;          // ESC E 0
    pub fn double_height_on(&mut self) -> &mut Self;  // GS ! 0x11
    pub fn double_height_off(&mut self) -> &mut Self; // GS ! 0x00
    pub fn feed_lines(&mut self, n: u8) -> &mut Self; // ESC d n
    pub fn cut_partial(&mut self) -> &mut Self;       // GS V 1
    pub fn text(&mut self, text: &str) -> &mut Self;  // wraps to paper columns
    pub fn build(self) -> Vec<u8>;
}

fn wrap_text(text: &str, cols: usize) -> Vec<String>;
fn sanitize_escpos_text(text: &str) -> String;       // ₹ → "Rs." + printable-ASCII fallback
fn format_invoice_receipt(builder: &mut EscPosBuilder, invoice: &Invoice, store: &StoreSettings, products: &[Product]) -> Vec<u8>;

#[cfg(test)]
mod tests {
    #[test] fn test_58mm_header_wrapping();
    #[test] fn test_80mm_item_wrapping();
    #[test] fn test_exact_byte_sequence_init_cut();
    #[test] fn test_58mm_vs_80mm_column_counts();
    #[test] fn test_rupee_symbol_fallback();
}
```

### 4.4 Printer transport (`printer.rs` — new module, pure Rust + JNI)

```rust
#[derive(Debug, Clone)]
pub struct PrinterError(pub String);

impl std::fmt::Display for PrinterError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { write!(f, "{}", self.0) }
}
impl std::error::Error for PrinterError {}

trait PrinterTransport: Send + Sync {
    fn write(&self, data: &[u8]) -> Result<(), PrinterError>;
    fn flush(&self) -> Result<(), PrinterError>;
}

// Desktop USB CDC/ACM serial via the `serialport` crate (v4).
struct UsbSerialTransport { port: Box<dyn serialport::SerialPort> }

// Desktop OS raw print queue: `lp -d <queue>` (Linux) / `winspool` (Windows).
struct OsRawTransport { queue: String }

// Android Bluetooth Classic SPP (RFCOMM) via JNI bridge to the in-repo Kotlin helper.
struct BluetoothSppTransport { socket: std::os::android::net::BluetoothSocket }

fn create_transport(settings: &StoreSettings) -> Result<Box<dyn PrinterTransport>, PrinterError>;
```

**Android Bluetooth Classic SPP (RFCOMM) requirements — implemented in-repo:**
- `AndroidManifest.xml` permissions:
  ```xml
  <uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />
  <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
  <uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
  ```
- SPP service UUID: `00001101-0000-1000-8000-00805F9B34FB`
- Kotlin helper (in-repo, under `src-tauri/gen/android/`): enumerate bonded devices via `BluetoothAdapter.getBondedDevices()`, open an RFCOMM socket, write bytes to the `OutputStream`.
- Desktop serial ports enumerated via `serialport::available_ports()`.

### 4.5 New Tauri commands

```rust
#[tauri::command]
async fn list_printers(app: AppHandle, state: State<'_, DbState>) -> Result<PosResult<Vec<PrinterInfo>>, String>;

#[tauri::command]
async fn print_receipt(app: AppHandle, state: State<'_, DbState>, invoice_id: String) -> Result<PosResult<PrintResult>, String>;

#[tauri::command]
async fn print_test_receipt(app: AppHandle, state: State<'_, DbState>) -> Result<PosResult<PrintResult>, String>;

#[tauri::command]
async fn store_settings_update(state: State<'_, DbState>, input: NewStoreSettings) -> Result<PosResult<StoreSettings>, String>;
```

### 4.6 `resolve_scan_code_core` — 4-variant resolution

```rust
async fn resolve_scan_code_core(state: &DbState, code: &str) -> PosResult<ScanResolution> {
    let code = code.trim();
    if code.is_empty() {
        return PosResult::err(PosApiErrorCode::NotFound, "Scan code not found");
    }
    // 1. batch_code exact match → ScanResolution::Batch
    // 2. sku exact match      → ScanResolution::Product
    // 3. barcode matches:
    //      0 → ScanResolution::NotFound { code }
    //      1 → ScanResolution::Product
    //      2+ → ScanResolution::Variant { products: [...] }  (each item carries unit)
}
```

### 4.7 Checkout auto-print hook (non-blocking, event from the Tauri command)

The `printer:auto-print-result` event payload is **exactly `PrintResult`**
(`{ success: bool, message: Option<String> }`) — NOT `PosResult<PrintResult>` — so it
matches the frontend `listen<PrintResult>('printer:auto-print-result', ...)` listener 1:1.
`PosResult<PrintResult>` is unwrapped before emitting.

```rust
// In the `checkout` Tauri command, AFTER checkout_core returns Ok:
if let Ok(settings) = store_settings_get_core(&state).await {
    if settings.auto_print {
        let app_handle = app_handle.clone();
        let invoice_id = inv.id.clone();
        let state_for_print = state.inner().clone();
        let printer_type = settings.printer_type.clone();
        tokio::spawn(async move {
            // Normalize PosResult<PrintResult> -> PrintResult before emitting.
            let payload: PrintResult = if printer_type == "none" {
                PrintResult {
                    success: false,
                    message: Some(
                        "Auto-print enabled, but no printer is configured in Store Settings.".into(),
                    ),
                }
            } else {
                match print_receipt_core(&state_for_print, &invoice_id).await {
                    Ok(pr) => pr,
                    Err(err) => PrintResult {
                        success: false,
                        message: Some(err.message),
                    },
                }
            };
            let _ = app_handle.emit("printer:auto-print-result", payload);
        });
    }
}
```

**Event payload contract (frontend ↔ backend, 1:1):**

| Rust value | Emitted JSON | TS type |
|------------|--------------|---------|
| `PrintResult { success: true, message: None }` | `{ "success": true, "message": null }` | `PrintResult` |
| `PrintResult { success: false, message: Some(msg) }` | `{ "success": false, "message": "<msg>" }` | `PrintResult` |

Frontend listener (§7.1) consumes exactly this shape:
```typescript
listen<PrintResult>('printer:auto-print-result', (event) => {
  // event.payload is PrintResult — NOT PosResult<PrintResult>
  if (!event.payload.success) {
    setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
  }
})
```

### 4.8 SQL Integer ↔ Bool conversion in `store_settings_update_core`

```rust
let auto_print_int = if input.auto_print.unwrap_or(current.auto_print) { 1 } else { 0 };
// fetch: let auto_print = row.get::<i64, _>("auto_print") != 0;
```

### 4.9 Option A — batch locking on batch scan (additive `batchId`)

```typescript
// TS (§3.3): additive optional parameter on the pre-existing PosApi method.
addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
```

```rust
// Rust: optional locked batch on cart_add_core / cart_add.
async fn cart_add_core(state: &DbState, product_id: String, qty: f64, batch_id: Option<String>) -> PosResult<Vec<CartItem>>;
#[tauri::command]
async fn cart_add(app: AppHandle, product_id: String, qty: f64, batch_id: Option<String>) -> Result<PosResult<Vec<CartItem>>, String>;
```

Semantics: when `batch_id` is `Some`, it must exist in `product_batches` for that
product (else typed `not_found`, cart unchanged) and is written to
`cart_items.batch_id` (insert + `ON CONFLICT` update), so checkout deducts from
the locked batch. `None` preserves any existing line batch. Frontend:
`BillScreen.handleScan` passes `res.value.batchId` only on the `'batch'` variant
(`addAndRefocus(res.value.productId, res.value.batchId)`); `MockPosApi` mirrors
the same validation/locking.

## 5. Migration `0004_counter_hardware.sql` (reference copy — see §4.1)

The SQL in §4.1 is the verbatim file content; it is **not** duplicated here.

## 6. Paired Assertion Airlocks & Bounded Error Cases

| Boundary | Condition | Error Code (`PosApiErrorCode`) | Location |
|----------|-----------|----------------------------------|----------|
| `print_receipt` / `print_test_receipt` | `printer_type == "none"` or empty `printer_address` | `printer_not_configured` | `printer.rs` → `PosApiErrorCode::PrinterNotConfigured` |
| `print_receipt` | Printer offline / out of range / write failure | `invalid_amount` (message carries the transport error) — **never rolls back checkout** | `printer.rs` |
| `resolve_scan_code` | `code` empty | `not_found` | lib.rs + Mock |
| `resolve_scan_code` | Barcode 2+ matches | **not an error** — returns `ScanResolution::Variant` | lib.rs + Mock |
| `list_printers` | No printers paired | **not an error** — returns empty array | lib.rs |
| `update_store_settings` | `printer_type` not in {none, bluetooth, usb} | `invalid_amount` | lib.rs (app-level check) + SQLite trigger |
| `update_store_settings` | `paper_width_mm` not in {58, 80} | `invalid_amount` | lib.rs (app-level check) + SQLite trigger |
| `checkout` | `auto_print=true` but `printer_type == "none"` | Skip print; emits `PrintResult { success: false, message: Some("Auto-print enabled, but no printer is configured in Store Settings.") }`; checkout succeeds | `checkout` command (§4.7) |

**Bound:** `MAX_PRINTERS_DISCOVERED = 64` — `list_printers` truncates the discovered list to 64 entries.

## 7. UI Contract (`apps/pos/src/App.tsx`)

### 7.1 App shell — hoisted auto-print listener (D17)

```tsx
// In the TOP-LEVEL App component (sibling of CheckoutSheet — NOT inside it,
// because CheckoutSheet unmounts when it closes).
useEffect(() => {
  let unlisten: (() => void) | undefined;
  listen<PrintResult>('printer:auto-print-result', (event) => {
    if (!event.payload.success) {
      setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
    }
  }).then((fn) => { unlisten = fn; });
  return () => { unlisten?.(); };
}, []);
```

### 7.2 Store Settings — Counter Hardware card + scanner test

```tsx
function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }) {
  const [shopName, setShopName] = useState("");
  const [upiId, setUpiId] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [gstin, setGstin] = useState("");
  const [hardware, setHardware] = useState<StoreSettingsHardware>({
    printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
  });
  const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
  const [scannerTestValue, setScannerTestValue] = useState("");   // NEW: local state
  const { error, notice, setError, run } = useAction();

  // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
  useHidScanner({
    enabled: isOpen && !isMobile,
    onScan: (code) => setScannerTestValue(code),
  });

  // ... existing settings hydration useEffect ...

  const refreshPrinters = async () => {
    const res = await api.listPrinters();
    if (res.ok) setPrinters(res.value); else setError(res.error.message);
  };

  return (
    <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
      <VStack gap={3}>
        <Heading level={2}>Store Settings</Heading>
        <Feedback message={error} isError />
        <Feedback message={notice} />
        {/* ... existing shop/upi/phone/address/gstin fields ... */}

        <Section>
          <VStack gap={3}>
            <Heading level={2}>Counter Hardware</Heading>

            <Selector
              label="Paper Width"
              options={[
                { value: "58", label: "58mm (32 chars)" },
                { value: "80", label: "80mm (48 chars)" },
              ]}
              value={String(hardware.paperWidth)}
              onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
            />

            <HStack gap={2} wrap="wrap" vAlign="center">
              <Text type="label">Printer</Text>
              <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
            </HStack>
            {printers.length === 0 && (
              <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
            )}
            <List hasDividers>
              {printers.map((p) => (
                <ListItem key={p.id} label={p.name}
                  description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
                  endContent={
                    <Button
                      label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
                      size="lg"
                      variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
                      onClick={() => setHardware({
                        ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
                      })}
                    />
                  } />
              ))}
            </List>

            <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
              const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
              if (saved?.ok) {
                const test = await api.printTestReceipt();
                if (!test.ok) setError(test.error.message);
              }
            }} />

            <HStack gap={2} vAlign="center" wrap="wrap">
              <Text type="label">Auto-Print on Checkout</Text>
              <Button
                label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
                variant={hardware.autoPrint ? 'primary' : 'ghost'}
                size="lg"
                onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
              />
            </HStack>

            <VStack gap={1}>
              <Text type="label">Desktop Scanner Test</Text>
              <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
              <Text type="body" color={scannerTestValue ? "success" : "secondary"}>
                {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
              </Text>
            </VStack>
          </VStack>
        </Section>
      </VStack>
    </BottomSheet>
  );
}
```

### 7.3 BillScreen — mobile camera scan overlay + gated HID scanner

```tsx
function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice,
                      storeSettings, onCheckout, onNewBill,
                      settingsOpen, variantModalOpen, checkoutOpen, isMobile }) {
  const [query, setQuery] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [variantModalOpenState, setVariantModalOpen] = useState(false);
  const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);

  // HID wedge is gated OFF whenever any sheet/modal is open (D16).
  useHidScanner({
    enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen,
    minBurstChars: 4,
    maxInterKeystrokeMs: 45,
    onScan: (code) => { void handleScan(code); },
  });

  const startMobileScan = async () => {
    if (!isMobile) return;
    setIsScanning(true);
    document.documentElement.classList.add('scanning');
    document.body.classList.add('scanning');
    try {
      const result = await scan({
        windowed: true,
        formats: ['QRCode', 'EAN13', 'EAN8', 'Code128', 'UPCA'],
      });
      if (result?.content) await handleScan(result.content);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
    } finally {
      document.documentElement.classList.remove('scanning');
      document.body.classList.remove('scanning');
      setIsScanning(false);
    }
  };

  const stopMobileScan = async () => {
    try { await cancel(); }
    catch { /* already closed */ }
    finally {
      document.documentElement.classList.remove('scanning');
      document.body.classList.remove('scanning');
      setIsScanning(false);
    }
  };

  const handleScan = async (code: string) => {
    const res = await api.resolveScanCode(code);
    if (!res.ok) { setError(res.error.message); return; }
    switch (res.value.type) {
      case 'batch':
        await addAndRefocus(res.value.productId, res.value.batchId);
        break;
      case 'product':
        await addAndRefocus(res.value.productId);
        break;
      case 'variant':
        setVariantProducts(res.value.products);
        setVariantModalOpen(true);
        break;
      case 'not_found':
        setError(`No item found for code ${res.value.code}`);
        break;
    }
  };

  // Inline scan button — mobile opens the camera overlay; desktop uses HID.
  <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
    icon={<ScanBarcode size={20} />} onClick={() => { void startMobileScan(); }} />

  // Mobile scanning overlay — Astryx primitives + tokens only (no raw hex/px/rgba).
  {isMobile && isScanning && (
    <VStack gap={3} padding={4} width="100%" height="100%"
      style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
      <Heading level={3}>Scanning</Heading>
      <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
      <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
    </VStack>
  )}

  <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
    label="Select Variant" padding={4}>
    <VStack gap={2}>
      <Heading level={2}>Select Variant</Heading>
      <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
      <List hasDividers>
        {variantProducts.map((p) => (
          <ListItem key={p.productId} label={p.productName}
            description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
            endContent={
              <Button label={`Add ${p.productName}`} size="lg"
                onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
            } />
        ))}
      </List>
    </VStack>
  </BottomSheet>
}
```

### 7.4 HID Scanner hook (`apps/pos/src/utils/scannerHook.ts`)

```typescript
export function useHidScanner({
  onScan,
  minBurstChars = 4,
  maxBurstChars = 128,
  maxInterKeystrokeMs = 45,
  enabled = true,
}: {
  onScan: (code: string) => void;
  minBurstChars?: number;
  maxBurstChars?: number;
  maxInterKeystrokeMs?: number;
  enabled?: boolean;
}) {
  const [lastScan, setLastScan] = useState('');
  const bufferRef = useRef('');
  const overflowRef = useRef(false);
  const lastKeyTimeRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;          // ignore modifier combos
      const active = document.activeElement;
      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) return;

      const now = Date.now();
      const interMs = now - lastKeyTimeRef.current;
      lastKeyTimeRef.current = now;
      if (interMs > maxInterKeystrokeMs) { bufferRef.current = ''; overflowRef.current = false; }   // gap → reset buffer

      if (e.key === 'Enter') {
        const code = bufferRef.current.trim();
        const overflowed = overflowRef.current;
        bufferRef.current = '';
        overflowRef.current = false;
        if (!overflowed && code.length >= minBurstChars) {
          setLastScan(code);
          onScan(code);
          e.preventDefault();                                      // no stray submit
        }
        return;
      }
      if (e.key.length === 1) {
        // Bounded burst: bufferRef never exceeds maxBurstChars (128); an
        // over-long burst is discarded on Enter instead of scanning garbage.
        if (bufferRef.current.length >= maxBurstChars) overflowRef.current = true;
        else if (!overflowRef.current) bufferRef.current += e.key;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onScan, minBurstChars, maxBurstChars, maxInterKeystrokeMs, enabled]);

  return { lastScan };
}
```

### 7.5 Bottom nav — equal flex via Grid

```tsx
<Grid columns={4} gap={0} width="100%">
  {ROUTES.map((r) => (
    <Button
      key={r.path}
      label={r.label}
      size="lg"
      variant={route === r.path ? 'primary' : 'ghost'}
      icon={<r.Icon size={20} />}
      width="100%"
      onClick={() => navigate(r.path)()}
    />
  ))}
</Grid>
```
Tabs: `Bill` (ReceiptText), `Stock` (Package), `Stats` (ChartColumn), `Khata` (NotebookPen).

## 8. Verification Gate

```bash
just check
cd apps/pos && npm run build && npx astryx doctor --built dist
just verify
grep '"identifier": "com.halkhata.pos"' apps/pos/src-tauri/tauri.conf.json
```

**Expected test counts:** Playwright ≥ 120 (existing 110 + hardware tests); Cargo ≥ 32 (existing 30 + ESC/POS + printer + migration tests).

## 9. Sequential Atomic Execution Tasks

- **Task 1: Migration 0004 + store_settings extension + Rust structs + error code**
  - Write `0004_counter_hardware.sql` verbatim (§4.1); leave `ensure_columns` with the 8 pre-b-04 columns
  - Extend `StoreSettings` / `NewStoreSettings`; add `PrinterNotConfigured` to `PosApiErrorCode` (Rust) and `PosApiErrorCode` union (TS)
  - Update `store_settings_get/update` core + commands; validate `printer_type` / `paper_width_mm`
  - Bump `MAX_MIGRATION_VERSION` to 4; Run `cargo check`

- **Task 2: ESC/POS byte builder (`escpos.rs`) + deterministic tests**
  - `EscPosBuilder`, `wrap_text`, `sanitize_escpos_text` (`₹` → `Rs.`), `format_invoice_receipt`
  - Cargo tests: exact byte sequences, 32-col vs 48-col wrapping, rupee fallback
  - Run `cargo test`

- **Task 3: Printer transport + Tauri commands**
  - `printer.rs`: `PrinterError`, `PrinterTransport`, `UsbSerialTransport` (serialport v4), `OsRawTransport` (lp/winspool), `BluetoothSppTransport` (JNI RFCOMM, UUID `00001101-0000-1000-8000-00805F9B34FB`)
  - Android: manifest Bluetooth permissions + in-repo Kotlin helper
  - Commands: `list_printers`, `print_receipt`, `print_test_receipt`; `MAX_PRINTERS_DISCOVERED = 64`
  - Run `cargo check` + `npx tsc --noEmit`

- **Task 4: `resolveScanCode` 4-variant resolution (Rust + Mock + TS)**
  - Rust `ScanResolution` (camelCase fields + `tag = "type"`, `PartialEq` only); `MockPosApi` mirror
  - TS `ScanResolution` union + mappers (§3.4)
  - Run `cargo check` + `npx tsc --noEmit`

- **Task 5: Auto-print hook + App-level listener**
  - `checkout` command emits `printer:auto-print-result` after commit; App shell `useEffect` listener with Tauri v2 cleanup pattern
  - Run `cargo test` + Playwright test

- **Task 6: Store Settings Counter Hardware card + scanner test**
  - Card per §7.2; `useHidScanner` called unconditionally at top level with `enabled`
  - Run `just test-e2e` (both viewports)

- **Task 7: Mobile camera overlay + Variant sheet**
  - `@tauri-apps/plugin-barcode-scanner`; imperative `scan()`/`cancel()`; transparency class toggle; Astryx-token overlay
  - Variant `BottomSheet` with `unit`
  - Run `just test-e2e` (mobile-390x844)

- **Task 8: Verification gate**
  - `just verify`; `npm run build && npx astryx doctor --built dist`; identifier check
  - All gates must pass clean