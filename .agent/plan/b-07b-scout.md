# Scout Digest: b-07b (deferred b-07 items: addCustomer, invoice prefix, settings persistence)
Source: direct reads/greps 2026-12-23 on plan(b-07b) @ponxkozy. Paths shorten apps/pos/.

## Deferred origin (b-07)
- b-07 spec §1 Forbidden: PosApi signature changes; GST prefix <=16 chars deferred to b-07b.
- b-07 footer: "D13/D6 customer creation BLOCKED to b-07b (no PosApi.addCustomer) — UI fails closed inline."
- App.tsx:170-186 tryAddCustomer: bounds (name trim 1..80, phone digits<15, >=10 if non-empty),
  then `(api as unknown as {addCustomer?}).addCustomer` cast; absent => "Customer creation is not available yet".

## Rust IPC surface (src-tauri/src/lib.rs, 8893 lines)
- No customer_add anywhere. Wrapper pattern to clone: `supplier_add` :5431 -> `supplier_add_core` :4399
  (trim name, empty=>InvalidAmount, id=new_id():880 Uuid v4, credit=0, INSERT, PosResult).
- Existing: `customer_list` wrapper :5495 / `customer_list_core` :1667 (SELECT * ORDER BY rowid);
  `payment_record` :5499 (unknown customer => NotFound :1690s); `khata_list` :5509.
- Handler registry `tauri::generate_handler![...]` :5782-:5830s: customer_list, payment_record,
  khata_list present; customer_add absent -> must register. store_settings_get/update :5802-03.
- Settings cores: `fetch_store_settings` :2702 (explicit SELECT col list), `store_settings_get_core` :2714
  (missing singleton row id='1' => INSERT default 'Hal-Khata' then re-fetch), `store_settings_update_core` :2738
  (partial merge; invalid shopName/printer_type/paper_width/round_off/printer_address => InvalidAmount;
  UPDATE statement lists every column explicitly).
- Structs: Customer :399 (camelCase), StoreSettings :457 / NewStoreSettings :487 (snake_case),
  StoreSettingsRow :2656 + From impl. No invoice_prefix field in any.
- `ensure_columns` :1286-:1322: idempotent PRAGMA pragma_table_info guard list (14 entries) incl.
  store_settings round_off/google cols (:1298-1303) — legacy-DB column guard pattern.
- Migrations: src-tauri/migrations/0001..0006 (sqlx::migrate! :1349); MAX_MIGRATION_VERSION=6 :18,
  test asserts ==6 :5896 and version==6 :5911 — new 0007 requires cap bump + test update (same lib.rs task).
- Checkout core: customer pre-check COUNT=>NotFound before FK (any payment mode), credit_khata requires
  customer, invoice_no = format!("INV-{:04}", COUNT(*)+1) :2274, round_off falls back to
  fetch_store_settings :2221. MAX_INVOICES FIFO trim exists mock-side, count-based seq is pre-existing rule.
- Error enum PosApiErrorCode :49-65 (serde snake_case: invalid_qty...idempotency_conflict, 15 variants);
  no max_customers. MAX_* consts :15-26 (MAX_PRODUCTS=10000; no MAX_CUSTOMERS).

## SQLite schema (migrations)
- 0001_init.sql: customers(id TEXT PK, name TEXT NOT NULL, phone TEXT NOT NULL,
  credit_balance_paise INTEGER NOT NULL DEFAULT 0, updated_at, device_id) — phone NOT UNIQUE (dupes allowed);
  khata_ledger.customer_id FK; invoices.customer_id nullable FK (walk-in already nullable in backend).
- 0002: store_settings(id TEXT PK DEFAULT '1', shop_name, upi_id, phone, address, gstin, updated_at)
  + seed singleton row; invoices.invoice_no DEFAULT 'INV-0001'.
- 0004: +printer_type/name/address, paper_width_mm, auto_print. 0005: +round_off_mode, google_* cols.
  No invoice_prefix column anywhere (grep=0).

## TS API layer (src/services/posApi.ts, 1722 lines)
- PosApi interface :287-338: listCustomers :293, recordPayment, listKhata; NO addCustomer.
  Pattern type: NewSupplier :198 + addSupplier(input):Promise<Result<Supplier>> :331.
- Customer :185 {id,name,phone,creditBalancePaise}; StoreSettings :59-75 + UpdateStoreSettingsInput :125-135
  (no invoicePrefix); Rust wire RustStoreSettings :343 / RustNewStoreSettings :351; mappers
  toStoreSettings :372 / fromNewStoreSettings :398 (explicit per-field).
- TauriPosApi: listCustomers :642 invoke('customer_list'); get/updateStoreSettings :656-662
  invoke('store_settings_get'/'store_settings_update', {input: fromNewStoreSettings}).
- Error union :10-15 (15 codes incl. printer_not_configured/insufficient_*/idempotency_conflict);
  MAX_* :231-242 (MAX_PRODUCTS=10000, MAX_INVOICES=1000; no MAX_CUSTOMERS).
- MockPosApi: STORAGE_KEY 'hal-khata-pos-v1' :758; save() :962 localStorage JSON; load->normalizeState :804
  (defaults via defaultStoreSettings :791 merged over raw); seed customers c-1..c-5 :892;
  listCustomers :1045 clone; checkout invoiceSeq+=1 => `INV-${padStart(4)}` :1219 + FIFO shift :1226;
  updateStoreSettings :1261 mirrors Rust validation w/ err('invalid_amount',...) and save()s.

## App.tsx (1994 lines)
- tryAddCustomer :170-186 (above) + addCustomerError state :1051 rendered :1203; callers ignore typed codes.
- StoreSettingsSheet :594-743 fields: shopName, upiId, phone, address, gstin, hardware, roundOffMode;
  save :731 updateStoreSettings({...}); NO invoice prefix field. Settings loaded app-level :304/:310/:318.

## Tests & verification recipes
- tests/b07.spec.ts: customer test :117-124 is NOT skipped — asserts stub text
  /Customer creation is not available yet/; must be rewritten to assert create+auto-select.
  Only skip in file: D3 desktop-only :81. D6/D7/D8 :88-115 expects chips All(5)... (fresh mock seed/test).
- Recipes (AGENTS.md/justfile): lint-spec.py direct (no just lint-spec target in justfile);
  just check = tsc + cargo check; just verify = check + test-e2e (mock full) + cargo test;
  build gate = cd apps/pos && npm run build && npx astryx doctor --built dist.
