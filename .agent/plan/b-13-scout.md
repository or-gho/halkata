# Hal-Khata batch b-13 — Stage-0 Scout Digest (read-only, via nemotron-3.5-super-vl-120b-a12b)

## 1. Migrations — `apps/pos/src-tauri/migrations/`
10 files, versions `0001`–`0011` (`0009` unused); **highest version = 0011 (`0011_b11_supplier_credit_allocations.sql`)**; `MAX_MIGRATION_VERSION = 11` (`lib.rs:23`). `run_migrations` runs `sqlx::migrate!("./migrations")` then idempotent `ensure_columns` + `backfill_initial_batches` (`lib.rs:1945`).
- **product_batches** (`0002`): `id TEXT PK, product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE, batch_code TEXT NOT NULL UNIQUE, cost_price_paise INTEGER NOT NULL, qty_received REAL NOT NULL, qty_remaining REAL NOT NULL, expiry_date TEXT, created_at TEXT NOT NULL` — **no `mrp_paise`, `selling_price_paise`, or `purchase_order_id`**.
- **purchase_orders** (`0006` + `0011`): `id PK, supplier_id NOT NULL REFERENCES suppliers(id), subtotal_paise/gst_paise/total_paise INTEGER NOT NULL CHECK>=0, CHECK(total=subtotal+gst), idempotency_key TEXT, created_at NOT NULL, device_id NOT NULL, credit_days INTEGER CHECK 0..=365 (0011), due_date TEXT CHECK due IS NULL OR credit_days NOT NULL (0011)` — **`supplier_id` is NOT NULL**.
- **purchase_order_items** (`0006`): `id PK, purchase_order_id NOT NULL REFERENCES purchase_orders(id), product_id NOT NULL REFERENCES products(id), batch_id REFERENCES product_batches(id), qty REAL CHECK>0, cost_price_paise CHECK>=0, gst_rate_bps IN (0,500,1200,1800,2800), line_total_paise CHECK>=0` — **no case/pack conversion, discount %, or free qty columns**.
- **invoices** (`0001` + `0002` + `0008`): `id PK, subtotal/gst/cgst/sgst/total/round_off/discount INTEGER NOT NULL, payment_mode TEXT NOT NULL, customer_id REFERENCES customers(id), created_at, device_id, invoice_no TEXT NOT NULL` — **no `invoice_type` or `buyer_gstin`**.
- **customers** (`0001`): `id PK, name NOT NULL, phone NOT NULL, credit_balance_paise DEFAULT 0, updated_at, device_id` — **no `gstin` column**.
- **suppliers** (`0006` + `0011`): `id PK, name NOT NULL, phone, gstin, credit_balance_paise DEFAULT 0 CHECK>=0, updated_at, device_id, credit_days INTEGER DEFAULT 0 CHECK 0..=365 (0011)`.
- **debit_notes** (`0006`): `id PK, supplier_id NOT NULL, purchase_order_id NULLABLE, subtotal_paise/gst_paise/total_paise, idempotency_key, created_at, device_id`.

## 2. Rust Core Handlers — `apps/pos/src-tauri/src/lib.rs` & `escpos.rs`
- **Checkout (`lib.rs`):** `CheckoutInput` has no `invoice_type` / `buyer_gstin`; currently computes inclusive retail GST only.
- **Batches:** `NewProductBatch` (`lib.rs:753`), `ProductBatch` (`lib.rs:740`), `stock_in_core` (`lib.rs:2178`), `list_product_batches_core` (`lib.rs:3854`).
- **PO & Debit Note:** `purchase_order_create_core` (`lib.rs:5752`, `supplier_id: String` required, `NotFound` if missing); `debit_note_create_core` (`lib.rs:6231`, `purchase_order_id: Option<String>` nullable, must match supplier).
- **Receipt Printing (`escpos.rs`):** `format_invoice_receipt` (`escpos.rs:177`); `58mm=32 cols`, `80mm=48 cols`; **no `TAX INVOICE (B2B)` or buyer GSTIN yet**.

## 3. TS Interfaces & `MockPosApi` — `apps/pos/src/services/posApi.ts`
- `CheckoutInput` (`L151`), `Customer` (`L221`, no `gstin`), `StoreSettings` (`L88`), `NewSupplier` (`L235`).
- `NewPurchaseOrder` (`L246`, `supplierId: string` required), `createPurchaseOrder` (`L949`).
- `NewDebitNote` (`L286`, `supplierId` required, `purchaseOrderId?: string | null`), `createDebitNote` (`L951`).
- `MockPosApi` (`L1324`), mock checkout (`L1526`), `listProductBatches` (`L898`).

## 4. `apps/pos/src/App.tsx` Exact Locations
- **Inventory `Restock` button:** mobile Card `L1562`, desktop Table `L1593`.
- **Product Details modal:** BottomSheet `L1654` (`openDetails` `L1513`, buttons `L1564`/`L1595`).
- **Edit Product sheet:** BottomSheet `L1603` (`openEdit` `L1483`, buttons `L1563`/`L1594`).
- **JSON catalog import:** BottomSheet `L1701`, TextArea `L1710`, `bulkImportProducts` `L1743`.
- **CheckoutSheet:** def `L1265`, mounted `L585`, `confirm()` `L1304`.
- **Dashboard / Suppliers / History:** `DashboardScreen` `L2058` (route `L566`), `SuppliersScreen` `L2112` (route `L579`), `HistoryScreen` `L1992` (route `L554`, drawer `L1035`; `"History"` `L1021`, `"Bill history"` `L1029`).
- **Duplicate React keys:** check `/history` receipt items list & cart `ListItem key={item.productId}` (`L1109`) when a product repeats across lines/batches.
- **`/bill` Search products stray highlight:** Popover `L1188`, `TextInput` `L1210`, chevron button `L1212`.
- **Store Settings modal:** `StoreSettingsSheet` BottomSheet `L745` — **no explicit X close button** (contrast History drawer `L1030`).

## 5. Local Verify Skills & Commands
- `.agent/skill/` (7 existing): `billing-numbering-verify`, `customer-settings-verify`, `khata-supplier-verify`, `licensing-verify`, `pos-ui-astryx`, `supplier-credit-verify`, `web-licensing-verify`. New needed: `.agent/skill/b2b-batch-po-verify/SKILL.md`.
- `AGENTS.md`: `lint-spec`, `just check`, `just test-e2e`, `cargo test`, `just verify`, `npm run build && npx astryx doctor --built dist`. Property runner: MISSING.
