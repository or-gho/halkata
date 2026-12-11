# b-02 Scout Digest (Stage 0)

## Inspected
- apps/pos/src/services/posApi.ts — locked PosApi contract (b-01)
- apps/pos/src-tauri/Cargo.toml
- apps/pos/src-tauri/src/lib.rs, main.rs
- justfile
- .agent/plan/INDEX.md

## posApi.ts contract (locked, must not drift)
- Types: Result<T,E>, PosApiErrorCode (invalid_qty|invalid_amount|invalid_gst_rate|invalid_payment_mode|not_found|empty_cart|customer_required|max_cart_items|max_held_bills|max_products|not_implemented), PosApiError, Product, CartItem, HeldBill, Customer, KhataEntry, Invoice, StockInsight.
- Constants: MAX_HELD_BILLS=3, MAX_CART_ITEMS=200, MAX_PRODUCTS=10000, MAX_INVOICES=1000, GST_RATES_BPS=[0,500,1200,1800,2800].
- Math fns: lineGrossPaise (round unitPricePaise*qty), lineGstPaiseFor (round gross*bps/(10000+bps)).
- PosApi interface: 17 methods incl. listProducts/addProduct/updateProduct/getProduct/stockIn/listCustomers/recordPayment/listKhata/listCart/addToCart/updateCartItem/removeCartItem/clearCart/listHeldBills/holdBill/recallHeldBill/deleteHeldBill/checkout/listInsights.
- TauriPosApi: all methods stubbed → `not_implemented` "Tauri backend wired in b-02".
- getPosApi(): VITE_POS_MODE=mock → MockPosApi (full impl, b-01); else TauriPosApi.
- UI rule: components never import @tauri-apps/api; only TauriPosApi delegates via invoke().

## Cargo.toml (current)
- serde_json, serde, log, tauri 2.13, tauri-plugin-log, tauri-build 2.8. NO sqlx, uuid, rust_decimal yet.

## lib.rs / main.rs
- lib.rs: Tauri::Builder::default().run(...), no commands, no SQLite.
- main.rs: calls app_lib::run().

## justfile recipes
- check: tsc --noEmit + cargo check
- test-e2e: VITE_POS_MODE=mock playwright test
- verify: check + test-e2e + cargo test (src-tauri)
- build-apk: cargo tauri android build --apk

## .agent/plan/INDEX.md
- Only row: b-01 (DONE). No b-02 row yet.

## Local skills
- .agent/skill/pos-ui-astryx exists (UI framework guidance; not in b-02 scope).
- apps/pos/AGENTS.md is Astryx UI guidance (no Scout model configured → digest gathered directly).

## Gap for b-02
- No sqlx/uuid/rust_decimal deps, no migrations dir, no #[tauri::command] handlers, no SQLite connection, no backup fn.
