## jj status
Working copy changes:
A .agent/plan/b-06-audit-packet.md
A .agent/plan/b-06-audit.md
M apps/pos/src/services/posApi.ts
A apps/pos/src-tauri/migrations/0006_b06_suppliers_dues_debit_notes.sql
M apps/pos/src-tauri/src/lib.rs
Working copy  (@) : otxzknkv 0d965f0e (no description set)
Parent commit (@-): omzkokom 939c538a spec(b-06): lock supplier dues, PO book, and debit notes contract
## jj diff
Added regular file .agent/plan/b-06-audit-packet.md:
        1: ## jj status
        2: Working copy changes:
        3: A .agent/plan/b-06-audit-packet.md
        4: A .agent/plan/b-06-audit.md
        5: M apps/pos/src/services/posApi.ts
        6: A apps/pos/src-tauri/migrations/0006_b06_suppliers_dues_debit_notes.sql
        7: M apps/pos/src-tauri/src/lib.rs
        8: Working copy  (@) : otxzknkv 0d965f0e (no description set)
        9: Parent commit (@-): omzkokom 939c538a spec(b-06): lock supplier dues, PO book, and debit notes contract
       10: ## jj diff
Added regular file .agent/plan/b-06-audit.md:
        1: # Audit Receipt: b-06
        2: Verdict: NEEDS FIXES
        3: Round: 1
        4: 
        5: ## Blocking Findings (Must Fix)
        6: - B1 [Check 2]: `just verify` failed (`exit=101`) — `tests::b031_migration_0003_idempotent_and_normalizes_empty_barcode` panicked at `apps/pos/src-tauri/src/lib.rs:8135:13` (`left: 6`, `right: 5`) after adding migration `0006_b06_suppliers_dues_debit_notes.sql` (total migrations rose from 5 to 6). -> Fix: Update the hardcoded expected migration count `5` to `6` in `apps/pos/src-tauri/src/lib.rs:8135` and re-run `just verify` to `exit=0`.
        7: 
        8: ## Hygiene Findings (Logged Follow-Up)
        9: - H1 [Check 1]: `jj status` shows deleted `apps/pos/test-results/.last-run.json` (Playwright artifact outside task `allowed_paths`; `.agent/plan/b-06-audit-packet.md` is the packet artifact; no `tests/detached/**` oracle touched).
       10: - H2 [Check 1]: `MockPosApi.createDebitNote` (`apps/pos/src/services/posApi.ts:1698`) checks `it.qty > b.qtyRemaining` per line without aggregating duplicate `batchId` lines (Rust `lib.rs:5195-5205` aggregates properly); `mockCanonicalPayloadHash` (`posApi.ts:1598-1609`) uses `mockHash` instead of SHA-256.
       11: - H3 [Check 3]: `khata_supplier_po_validation_bounds_and_rollback` (`apps/pos/src-tauri/src/lib.rs:8612-8692`) omits exact-limit passing checks for `max_qty` (`1_000_000`), `max_items` (`500`), and `max_idempotency_key_len` (`128`); `khata_supplier_schema_constraints_and_fk_enforced` (`lib.rs:8502-8553`) omits direct SQL CHECK probes on `purchase_order_items`, `debit_notes`, and `debit_note_items`.
       12: - H4 [Check 1]: Per `AGENTS.md`, no test-hygiene linter or Rust property-testing runner is configured; manual diff scan confirmed 0 sleeps, 0 empty pass tests, 0 duplicate test names.
       13: 
       14: ## Verification Evidence Summary
       15: - Spec vs. Impl Drift: ZERO (migration 0006 SQL/CHECKs/indexes, Rust structs/enums, 8 Tauri commands, TS interfaces/methods match spec §3 verbatim; `idempotency_keys` composite PK `(domain, key)` + canonical SHA-256 replay/conflict verified in `lib.rs:4272-4301,4594-4641,5045-5093`)
       16: - Locked Decisions Enforced: 8/8 (`khata_supplier_*` 7/7 passed `exit=0`; `just check` `exit=0`; `just verify` `exit=101` — Playwright 141 passed/3 skipped, cargo test 55 passed/1 failed)
       17: - Test-Hygiene Linter: N/A (manual scan: 0 shadowed dups, 0 empty passes, 0 sleeps)
       18: - Property Tests: N/A (Rust runner missing per `AGENTS.md`; existing Playwright fast-check suite passed)
       19: - Integration Harnesses: `cargo test --lib khata_supplier_ -- --nocapture` (`exit=0`, 7/7); `just verify` (`exit=101`, B1)
Modified regular file apps/pos/src/services/posApi.ts:
    ...
  11   11:   | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  12   12:   | 'not_found' | 'empty_cart' | 'customer_required'
  13   13:   | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented'
  14   14:   | 'printer_not_configured'
  14   15:   | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict';
  15   16: 
  16   17: export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }
  17   18: 
    ...
 190  191: }
 191  192: export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }
 192  193: 
      194: export interface Supplier {
      195:   id: string; name: string; phone: string | null; gstin: string | null;
      196:   creditBalancePaise: number; updatedAt: string; deviceId: string;
      197: }
      198: export interface NewSupplier {
      199:   name: string; phone?: string | null; gstin?: string | null;
      200: }
      201: export interface SupplierDuesEntry {
      202:   id: string; supplierId: string; amountPaise: number;
      203:   kind: 'charge' | 'payment'; note: string; createdAt: string;
      204: }
      205: export interface NewPurchaseOrderItem {
      206:   productId: string; batchId?: string | null; qty: number;
      207:   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
      208: }
      209: export interface NewPurchaseOrder {
      210:   supplierId: string; idempotencyKey?: string | null;
      211:   items: NewPurchaseOrderItem[];
      212: }
      213: export interface PurchaseOrder {
      214:   id: string; supplierId: string; subtotalPaise: number; gstPaise: number;
      215:   totalPaise: number; idempotencyKey: string | null; createdAt: string;
      216: }
      217: export interface NewDebitNoteItem {
      218:   productId: string; batchId: string; qty: number;
      219:   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
      220: }
      221: export interface NewDebitNote {
      222:   supplierId: string; purchaseOrderId?: string | null;
      223:   idempotencyKey?: string | null; items: NewDebitNoteItem[];
      224: }
      225: export interface DebitNote {
      226:   id: string; supplierId: string; purchaseOrderId: string | null;
      227:   subtotalPaise: number; gstPaise: number; totalPaise: number;
      228:   idempotencyKey: string | null; createdAt: string;
      229: }
      230: 
 193  231: export const MAX_HELD_BILLS = 3;
 194  232: export const MAX_CART_ITEMS = 200;
 195  233: export const MAX_PRODUCTS = 10000;
 196  234: export const MAX_INVOICES = 1000;
 197  235: export const MAX_BATCHES_PER_PRODUCT = 100;
      236: export const MAX_SUPPLIER_QTY = 1000000;
      237: export const MAX_SUPPLIER_ITEMS = 500;
      238: export const MAX_IDEMPOTENCY_KEY_LEN = 128;
 198  239: export const MAX_IMPORT_ROWS = 1000;
 199  240: export const MAX_IMAGE_SIZE_BYTES = 5242880;
 200  241: export const MAX_BACKUP_ARCHIVE_BYTES = 52428800;
    ...
 286  327:   listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
 287  328:   printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
 288  329:   printTestReceipt(): Promise<Result<PrintResult>>;
      330:   listSuppliers(): Promise<Result<Supplier[]>>;
      331:   addSupplier(input: NewSupplier): Promise<Result<Supplier>>;
      332:   listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>>;
      333:   recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>;
      334:   createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>;
      335:   listPurchaseOrders(): Promise<Result<PurchaseOrder[]>>;
      336:   createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>;
      337:   listDebitNotes(): Promise<Result<DebitNote[]>>;
 289  338: }
 290  339: 
 291  340: type PosResult<T> = Result<T>;
    ...
 422  471:   payment_mode: Invoice['paymentMode']; customer_id?: string; created_at: string;
 423  472: }
 424  473: 
      474: export interface RustSupplier {
      475:   id: string; name: string; phone: string | null; gstin: string | null;
      476:   credit_balance_paise: number; updated_at: string; device_id: string;
      477: }
      478: export interface RustNewSupplier {
      479:   name: string; phone?: string | null; gstin?: string | null;
      480: }
      481: export interface RustSupplierDuesEntry {
      482:   id: string; supplier_id: string; amount_paise: number;
      483:   kind: 'charge' | 'payment'; note: string; created_at: string;
      484: }
      485: export interface RustNewPurchaseOrderItem {
      486:   product_id: string; batch_id: string | null; qty: number;
      487:   cost_price_paise: number; gst_rate_bps: number;
      488: }
      489: export interface RustNewPurchaseOrder {
      490:   supplier_id: string; idempotency_key: string | null;
      491:   items: RustNewPurchaseOrderItem[];
      492: }
      493: export interface RustPurchaseOrder {
      494:   id: string; supplier_id: string; subtotal_paise: number; gst_paise: number;
      495:   total_paise: number; idempotency_key: string | null; created_at: string;
      496: }
      497: export interface RustNewDebitNoteItem {
      498:   product_id: string; batch_id: string; qty: number;
      499:   cost_price_paise: number; gst_rate_bps: number;
      500: }
      501: export interface RustNewDebitNote {
      502:   supplier_id: string; purchase_order_id: string | null;
      503:   idempotency_key: string | null; items: RustNewDebitNoteItem[];
      504: }
      505: export interface RustDebitNote {
      506:   id: string; supplier_id: string; purchase_order_id: string | null;
      507:   subtotal_paise: number; gst_paise: number; total_paise: number;
      508:   idempotency_key: string | null; created_at: string;
      509: }
      510: 
      511: export function toSupplier(r: RustSupplier): Supplier {
      512:   return {
      513:     id: r.id, name: r.name, phone: r.phone, gstin: r.gstin,
      514:     creditBalancePaise: r.credit_balance_paise, updatedAt: r.updated_at, deviceId: r.device_id,
      515:   };
      516: }
      517: export function fromNewSupplier(input: NewSupplier): RustNewSupplier {
      518:   return { name: input.name, phone: input.phone ?? null, gstin: input.gstin ?? null };
      519: }
      520: export function toSupplierDuesEntry(r: RustSupplierDuesEntry): SupplierDuesEntry {
      521:   return {
      522:     id: r.id, supplierId: r.supplier_id, amountPaise: r.amount_paise,
      523:     kind: r.kind, note: r.note, createdAt: r.created_at,
      524:   };
      525: }
      526: export function fromNewPurchaseOrder(input: NewPurchaseOrder): RustNewPurchaseOrder {
      527:   return {
      528:     supplier_id: input.supplierId,
      529:     idempotency_key: input.idempotencyKey ?? null,
      530:     items: input.items.map((it) => ({
      531:       product_id: it.productId, batch_id: it.batchId ?? null,
      532:       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
      533:     })),
      534:   };
      535: }
      536: export function toPurchaseOrder(r: RustPurchaseOrder): PurchaseOrder {
      537:   return {
      538:     id: r.id, supplierId: r.supplier_id, subtotalPaise: r.subtotal_paise,
      539:     gstPaise: r.gst_paise, totalPaise: r.total_paise,
      540:     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
      541:   };
      542: }
      543: export function fromNewDebitNote(input: NewDebitNote): RustNewDebitNote {
      544:   return {
      545:     supplier_id: input.supplierId,
      546:     purchase_order_id: input.purchaseOrderId ?? null,
      547:     idempotency_key: input.idempotencyKey ?? null,
      548:     items: input.items.map((it) => ({
      549:       product_id: it.productId, batch_id: it.batchId,
      550:       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
      551:     })),
      552:   };
      553: }
      554: export function toDebitNote(r: RustDebitNote): DebitNote {
      555:   return {
      556:     id: r.id, supplierId: r.supplier_id, purchaseOrderId: r.purchase_order_id,
      557:     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise, totalPaise: r.total_paise,
      558:     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
      559:   };
      560: }
      561: 
 425  562: export function toProduct(r: RustProduct): Product {
 426  563:   return {
 427  564:     id: r.id, name: r.name, sku: r.sku, unit: r.unit,
    ...
 575  712:   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo[]>>('google_drive_list_backups_cmd', {}); return mapResult(r, (rows) => rows.map(toGoogleDriveBackupInfo)); }
 576  713:   async googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('google_drive_restore_cmd', { fileId, cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toRestoreResult); }
 577  714:   async getInsightsSummary(): Promise<Result<InsightsReport>> { const r = await this.invokeCommand<PosResult<RustInsightsReport>>('insights_summary', {}); return mapResult(r, toInsightsReport); }
      715:   async listSuppliers(): Promise<Result<Supplier[]>> { const r = await this.invokeCommand<PosResult<RustSupplier[]>>('supplier_list', {}); return mapResult(r, (rows) => rows.map(toSupplier)); }
      716:   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> { const r = await this.invokeCommand<PosResult<RustSupplier>>('supplier_add', { input: fromNewSupplier(input) }); return mapResult(r, toSupplier); }
      717:   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry[]>>('supplier_dues_list', { supplierId }); return mapResult(r, (rows) => rows.map(toSupplierDuesEntry)); }
      718:   async recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry>>('supplier_payment_record', { supplierId, amountPaise, note: note ?? null }); return mapResult(r, toSupplierDuesEntry); }
      719:   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder>>('purchase_order_create', { input: fromNewPurchaseOrder(input) }); return mapResult(r, toPurchaseOrder); }
      720:   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder[]>>('purchase_order_list', {}); return mapResult(r, (rows) => rows.map(toPurchaseOrder)); }
      721:   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> { const r = await this.invokeCommand<PosResult<RustDebitNote>>('debit_note_create', { input: fromNewDebitNote(input) }); return mapResult(r, toDebitNote); }
      722:   async listDebitNotes(): Promise<Result<DebitNote[]>> { const r = await this.invokeCommand<PosResult<RustDebitNote[]>>('debit_note_list', {}); return mapResult(r, (rows) => rows.map(toDebitNote)); }
 578  723: }
 579  724: 
 580  725: // MockPosApi when VITE_POS_MODE=mock, else TauriPosApi
    ...
 636  781:   backupPath?: string;
 637  782:   googleBackups?: GoogleDriveBackupInfo[];
 638  783:   lastReportCsv?: string;
      784:   suppliers?: Supplier[];
      785:   supplierDues?: SupplierDuesEntry[];
      786:   purchaseOrders?: PurchaseOrder[];
      787:   debitNotes?: DebitNote[];
      788:   idempotencyKeys?: Array<{ domain: 'purchase_order' | 'debit_note'; key: string; payloadHash: string; referenceId: string }>;
 639  789: }
 640  790: 
 641  791: function defaultStoreSettings(): StoreSettings {
    ...
 666  816:     backupBlob: raw.backupBlob, backupPath: raw.backupPath,
 667  817:     googleBackups: Array.isArray(raw.googleBackups) ? raw.googleBackups : [],
 668  818:     lastReportCsv: raw.lastReportCsv,
      819:     suppliers: Array.isArray(raw.suppliers) ? raw.suppliers : [],
      820:     supplierDues: Array.isArray(raw.supplierDues) ? raw.supplierDues : [],
      821:     purchaseOrders: Array.isArray(raw.purchaseOrders) ? raw.purchaseOrders : [],
      822:     debitNotes: Array.isArray(raw.debitNotes) ? raw.debitNotes : [],
      823:     idempotencyKeys: Array.isArray(raw.idempotencyKeys) ? raw.idempotencyKeys : [],
 669  824:   };
 670  825:   { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
 671  826:     if (hw.paperWidth !== 80) hw.paperWidth = 58;
    ...
1409 1564:     const discountRateBps = expected > 0 ? Math.round((discount * 10000) / expected) : 0;
1410 1565:     return ok({ items, expected_revenue_paise: expected, expectedRevenuePaise: expected, collected_revenue_paise: collected, collectedRevenuePaise: collected, total_discount_paise: discount, totalDiscountPaise: discount, discount_rate_bps: discountRateBps, discountRateBps, net_margin_after_discount_paise: grossMargin - discount, netMarginAfterDiscountPaise: grossMargin - discount });
1411 1566:   }
     1567:   async listSuppliers(): Promise<Result<Supplier[]>> {
     1568:     return ok(clone(this.state.suppliers ?? []));
     1569:   }
     1570:   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> {
     1571:     if (!input.name || input.name.trim() === '') return err('invalid_amount', 'Supplier name is required');
     1572:     const supplier: Supplier = {
     1573:       id: uid('sup'), name: input.name.trim(), phone: input.phone ?? null, gstin: input.gstin ?? null,
     1574:       creditBalancePaise: 0, updatedAt: new Date().toISOString(), deviceId: 'mock-device',
     1575:     };
     1576:     this.state.suppliers = [...(this.state.suppliers ?? []), supplier];
     1577:     this.save();
     1578:     return ok(clone(supplier));
     1579:   }
     1580:   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> {
     1581:     if (!(this.state.suppliers ?? []).some((s) => s.id === supplierId)) return err('not_found', 'Supplier not found');
     1582:     return ok(clone((this.state.supplierDues ?? []).filter((d) => d.supplierId === supplierId)));
     1583:   }
     1584:   async recordSupplierPayment(supplierId: string, amountPaise: number, note = ''): Promise<Result<SupplierDuesEntry>> {
     1585:     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amountPaise must be a positive safe integer');
     1586:     const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
     1587:     if (!s) return err('not_found', 'Supplier not found');
     1588:     if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
     1589:     s.creditBalancePaise -= amountPaise;
     1590:     s.updatedAt = new Date().toISOString();
     1591:     const entry: SupplierDuesEntry = {
     1592:       id: uid('sd'), supplierId, amountPaise, kind: 'payment', note: note ?? '', createdAt: s.updatedAt,
     1593:     };
     1594:     this.state.supplierDues = [...(this.state.supplierDues ?? []), entry];
     1595:     this.save();
     1596:     return ok(clone(entry));
     1597:   }
     1598:   private mockCanonicalPayloadHash(obj: unknown): string {
     1599:     const sortKeys = (v: unknown): unknown => {
     1600:       if (Array.isArray(v)) return v.map(sortKeys);
     1601:       if (v && typeof v === 'object') {
     1602:         const out: Record<string, unknown> = {};
     1603:         for (const k of Object.keys(v as Record<string, unknown>).sort()) out[k] = sortKeys((v as Record<string, unknown>)[k]);
     1604:         return out;
     1605:       }
     1606:       return v;
     1607:     };
     1608:     return this.mockHash(JSON.stringify(sortKeys(obj)));
     1609:   }
     1610:   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> {
     1611:     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
     1612:     const key = input.idempotencyKey ?? null;
     1613:     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
     1614:     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, items: input.items });
     1615:     if (key !== null) {
     1616:       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'purchase_order' && k.key === key);
     1617:       if (existingKey) {
     1618:         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
     1619:         const po = (this.state.purchaseOrders ?? []).find((p) => p.id === existingKey.referenceId);
     1620:         if (po) return ok(clone(po));
     1621:       }
     1622:     }
     1623:     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
     1624:     if (!supplier) return err('not_found', 'Supplier not found');
     1625:     let subtotalPaise = 0; let gstPaise = 0;
     1626:     for (const it of input.items) {
     1627:       const prod = this.state.products.find((p) => p.id === it.productId);
     1628:       if (!prod) return err('not_found', 'Product not found');
     1629:       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
     1630:       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
     1631:       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
     1632:       if (it.batchId && !this.state.batches.some((b) => b.id === it.batchId && b.productId === it.productId)) return err('not_found', 'Batch not found');
     1633:       const lineSub = Math.round(it.qty * it.costPricePaise);
     1634:       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
     1635:       subtotalPaise += lineSub; gstPaise += lineGst;
     1636:     }
     1637:     const pendingBatchCounts = new Map<string, number>();
     1638:     for (const it of input.items) {
     1639:       const prod = this.state.products.find((p) => p.id === it.productId)!;
     1640:       if (!it.batchId) {
     1641:         const cur = pendingBatchCounts.get(prod.id) ?? this.state.batches.filter((x) => x.productId === prod.id).length;
     1642:         if (cur >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
     1643:         pendingBatchCounts.set(prod.id, cur + 1);
     1644:       }
     1645:     }
     1646:     const totalPaise = subtotalPaise + gstPaise;
     1647:     const now = new Date().toISOString();
     1648:     const po: PurchaseOrder = { id: uid('po'), supplierId: supplier.id, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
     1649:     for (const it of input.items) {
     1650:       const prod = this.state.products.find((p) => p.id === it.productId)!;
     1651:       prod.stockQty += it.qty;
     1652:       if (it.batchId) {
     1653:         const b = this.state.batches.find((x) => x.id === it.batchId)!;
     1654:         (b as unknown as { qtyRemaining: number }).qtyRemaining += it.qty;
     1655:       } else {
     1656:         const count = this.state.batches.filter((x) => x.productId === prod.id).length;
     1657:         this.state.batches.push({ id: uid('b'), productId: prod.id, batchCode: generateBatchCode(prod.sku, count + 1), costPricePaise: it.costPricePaise, qtyReceived: it.qty, qtyRemaining: it.qty, expiryDate: null, createdAt: now });
     1658:       }
     1659:     }
     1660:     supplier.creditBalancePaise += totalPaise;
     1661:     supplier.updatedAt = now;
     1662:     this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'charge', note: `PO ${po.id}`, createdAt: now }];
     1663:     this.state.purchaseOrders = [...(this.state.purchaseOrders ?? []), po];
     1664:     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'purchase_order', key, payloadHash, referenceId: po.id }];
     1665:     this.save();
     1666:     return ok(clone(po));
     1667:   }
     1668:   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> {
     1669:     return ok(clone(this.state.purchaseOrders ?? []));
     1670:   }
     1671:   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> {
     1672:     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
     1673:     const key = input.idempotencyKey ?? null;
     1674:     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
     1675:     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, purchaseOrderId: input.purchaseOrderId ?? null, items: input.items });
     1676:     if (key !== null) {
     1677:       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'debit_note' && k.key === key);
     1678:       if (existingKey) {
     1679:         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
     1680:         const dn = (this.state.debitNotes ?? []).find((d) => d.id === existingKey.referenceId);
     1681:         if (dn) return ok(clone(dn));
     1682:       }
     1683:     }
     1684:     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
     1685:     if (!supplier) return err('not_found', 'Supplier not found');
     1686:     if (input.purchaseOrderId && !(this.state.purchaseOrders ?? []).some((p) => p.id === input.purchaseOrderId && p.supplierId === input.supplierId)) {
     1687:       return err('not_found', 'Purchase order not found for supplier');
     1688:     }
     1689:     let subtotalPaise = 0; let gstPaise = 0;
     1690:     for (const it of input.items) {
     1691:       const prod = this.state.products.find((p) => p.id === it.productId);
     1692:       if (!prod) return err('not_found', 'Product not found');
     1693:       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
     1694:       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
     1695:       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
     1696:       const b = this.state.batches.find((x) => x.id === it.batchId && x.productId === it.productId);
     1697:       if (!b) return err('not_found', 'Batch not found');
     1698:       if (it.qty > b.qtyRemaining) return err('insufficient_stock', 'Return qty exceeds batch qtyRemaining');
     1699:       const lineSub = Math.round(it.qty * it.costPricePaise);
     1700:       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
     1701:       subtotalPaise += lineSub; gstPaise += lineGst;
     1702:     }
     1703:     const totalPaise = subtotalPaise + gstPaise;
     1704:     if (totalPaise > supplier.creditBalancePaise) return err('insufficient_dues', 'Debit note exceeds supplier outstanding dues');
     1705:     const now = new Date().toISOString();
     1706:     const dn: DebitNote = { id: uid('dn'), supplierId: supplier.id, purchaseOrderId: input.purchaseOrderId ?? null, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
     1707:     for (const it of input.items) {
     1708:       const prod = this.state.products.find((p) => p.id === it.productId)!;
     1709:       const b = this.state.batches.find((x) => x.id === it.batchId)!;
     1710:       prod.stockQty -= it.qty; (b as unknown as { qtyRemaining: number }).qtyRemaining -= it.qty;
     1711:     }
     1712:     supplier.creditBalancePaise -= totalPaise; supplier.updatedAt = now;
     1713:     this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'payment', note: `DN ${dn.id}`, createdAt: now }];
     1714:     this.state.debitNotes = [...(this.state.debitNotes ?? []), dn];
     1715:     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'debit_note', key, payloadHash, referenceId: dn.id }];
     1716:     this.save();
     1717:     return ok(clone(dn));
     1718:   }
     1719:   async listDebitNotes(): Promise<Result<DebitNote[]>> {
     1720:     return ok(clone(this.state.debitNotes ?? []));
     1721:   }
1412 1722: }
Added regular file apps/pos/src-tauri/migrations/0006_b06_suppliers_dues_debit_notes.sql:
        1: PRAGMA foreign_keys = ON;
        2: 
        3: -- Suppliers master
        4: CREATE TABLE IF NOT EXISTS suppliers (
        5:   id TEXT PRIMARY KEY,
        6:   name TEXT NOT NULL,
        7:   phone TEXT,
        8:   gstin TEXT,
        9:   credit_balance_paise INTEGER NOT NULL DEFAULT 0 CHECK (credit_balance_paise >= 0),
       10:   updated_at TEXT NOT NULL,
       11:   device_id TEXT NOT NULL
       12: );
       13: 
       14: -- Supplier dues ledger (charge = PO created, payment = supplier paid)
       15: CREATE TABLE IF NOT EXISTS supplier_dues_khata (
       16:   id TEXT PRIMARY KEY,
       17:   supplier_id TEXT NOT NULL REFERENCES suppliers(id),
       18:   amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
       19:   kind TEXT NOT NULL CHECK (kind IN ('charge','payment')),
       20:   note TEXT NOT NULL,
       21:   created_at TEXT NOT NULL,
       22:   device_id TEXT NOT NULL
       23: );
       24: 
       25: -- Factory Purchase Orders
       26: CREATE TABLE IF NOT EXISTS purchase_orders (
       27:   id TEXT PRIMARY KEY,
       28:   supplier_id TEXT NOT NULL REFERENCES suppliers(id),
       29:   subtotal_paise INTEGER NOT NULL CHECK (subtotal_paise >= 0),
       30:   gst_paise INTEGER NOT NULL CHECK (gst_paise >= 0),
       31:   total_paise INTEGER NOT NULL CHECK (total_paise >= 0),
       32:   idempotency_key TEXT,
       33:   created_at TEXT NOT NULL,
       34:   device_id TEXT NOT NULL,
       35:   CHECK (total_paise = subtotal_paise + gst_paise)
       36: );
       37: 
       38: CREATE TABLE IF NOT EXISTS purchase_order_items (
       39:   id TEXT PRIMARY KEY,
       40:   purchase_order_id TEXT NOT NULL REFERENCES purchase_orders(id),
       41:   product_id TEXT NOT NULL REFERENCES products(id),
       42:   batch_id TEXT REFERENCES product_batches(id),
       43:   qty REAL NOT NULL CHECK (qty > 0),
       44:   cost_price_paise INTEGER NOT NULL CHECK (cost_price_paise >= 0),
       45:   gst_rate_bps INTEGER NOT NULL CHECK (gst_rate_bps IN (0,500,1200,1800,2800)),
       46:   line_total_paise INTEGER NOT NULL CHECK (line_total_paise >= 0)
       47: );
       48: 
       49: -- Faulty / Damaged Returns (Debit Notes)
       50: CREATE TABLE IF NOT EXISTS debit_notes (
       51:   id TEXT PRIMARY KEY,
       52:   supplier_id TEXT NOT NULL REFERENCES suppliers(id),
       53:   purchase_order_id TEXT REFERENCES purchase_orders(id),
       54:   subtotal_paise INTEGER NOT NULL CHECK (subtotal_paise >= 0),
       55:   gst_paise INTEGER NOT NULL CHECK (gst_paise >= 0),
       56:   total_paise INTEGER NOT NULL CHECK (total_paise >= 0),
       57:   idempotency_key TEXT,
       58:   created_at TEXT NOT NULL,
       59:   device_id TEXT NOT NULL,
       60:   CHECK (total_paise = subtotal_paise + gst_paise)
       61: );
       62: 
       63: CREATE TABLE IF NOT EXISTS debit_note_items (
       64:   id TEXT PRIMARY KEY,
       65:   debit_note_id TEXT NOT NULL REFERENCES debit_notes(id),
       66:   product_id TEXT NOT NULL REFERENCES products(id),
       67:   batch_id TEXT NOT NULL REFERENCES product_batches(id),
       68:   qty REAL NOT NULL CHECK (qty > 0),
       69:   cost_price_paise INTEGER NOT NULL CHECK (cost_price_paise >= 0),
       70:   gst_rate_bps INTEGER NOT NULL CHECK (gst_rate_bps IN (0,500,1200,1800,2800)),
       71:   line_total_paise INTEGER NOT NULL CHECK (line_total_paise >= 0)
       72: );
       73: 
       74: -- Idempotency key store for safe retries (uniqueness scoped per (domain, key))
       75: CREATE TABLE IF NOT EXISTS idempotency_keys (
       76:   domain TEXT NOT NULL CHECK (domain IN ('purchase_order','debit_note')),
       77:   key TEXT NOT NULL,
       78:   payload_hash TEXT NOT NULL,
       79:   reference_id TEXT NOT NULL,
       80:   created_at TEXT NOT NULL,
       81:   PRIMARY KEY (domain, key)
       82: );
       83: 
       84: CREATE INDEX IF NOT EXISTS idx_suppliers_credit_balance ON suppliers(credit_balance_paise);
       85: CREATE INDEX IF NOT EXISTS idx_supplier_dues_khata_supplier ON supplier_dues_khata(supplier_id);
       86: CREATE INDEX IF NOT EXISTS idx_purchase_orders_supplier ON purchase_orders(supplier_id);
       87: CREATE INDEX IF NOT EXISTS idx_debit_notes_supplier ON debit_notes(supplier_id);
       88: CREATE INDEX IF NOT EXISTS idx_idempotency_keys_domain ON idempotency_keys(domain);
Modified regular file apps/pos/src-tauri/src/lib.rs:
    ...
  15   15: pub const MAX_HELD_BILLS: i64 = 3;
  16   16: pub const MAX_CART_ITEMS: i64 = 200;
  17   17: pub const MAX_PRODUCTS: i64 = 10000;
  18   18: pub const MAX_MIGRATION_VERSION: i64 = 56;
       19: pub const MAX_SUPPLIER_QTY: f64 = 1_000_000.0;
       20: pub const MAX_SUPPLIER_ITEMS: usize = 500;
       21: pub const MAX_IDEMPOTENCY_KEY_LEN: usize = 128;
  19   22: pub const MAX_BACKUP_ARCHIVE_BYTES: usize = 52_428_800;
  20   23: pub const MAX_BACKUP_DECOMPRESSED_BYTES: usize = 134_217_728;
  21   24: pub const MAX_BATCHES_PER_PRODUCT: i64 = 100;
    ...
  56   59:     MaxProducts,
  57   60:     NotImplemented,
  58   61:     PrinterNotConfigured,
       62:     InsufficientDues,
       63:     InsufficientStock,
       64:     IdempotencyConflict,
  59   65: }
  60   66: 
  61   67: #[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
    ...
  75   81:     pub error: Option<PosApiError>,
  76   82: }
  77   83: 
       84: // ---------- b-06 Supplier, Purchase Order & Debit Note types ----------
       85: 
       86: #[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
       87: #[serde(rename_all = "snake_case")]
       88: pub enum SupplierErrorCode {
       89:     InvalidQty,
       90:     InvalidAmount,
       91:     InvalidGstRate,
       92:     NotFound,
       93:     InsufficientDues,
       94:     InsufficientStock,
       95:     IdempotencyConflict,
       96: }
       97: 
       98: impl From<SupplierErrorCode> for PosApiErrorCode {
       99:     fn from(code: SupplierErrorCode) -> Self {
      100:         match code {
      101:             SupplierErrorCode::InvalidQty => PosApiErrorCode::InvalidQty,
      102:             SupplierErrorCode::InvalidAmount => PosApiErrorCode::InvalidAmount,
      103:             SupplierErrorCode::InvalidGstRate => PosApiErrorCode::InvalidGstRate,
      104:             SupplierErrorCode::NotFound => PosApiErrorCode::NotFound,
      105:             SupplierErrorCode::InsufficientDues => PosApiErrorCode::InsufficientDues,
      106:             SupplierErrorCode::InsufficientStock => PosApiErrorCode::InsufficientStock,
      107:             SupplierErrorCode::IdempotencyConflict => PosApiErrorCode::IdempotencyConflict,
      108:         }
      109:     }
      110: }
      111: 
      112: #[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
      113: #[serde(rename_all = "snake_case")]
      114: pub struct Supplier {
      115:     pub id: String,
      116:     pub name: String,
      117:     pub phone: Option<String>,
      118:     pub gstin: Option<String>,
      119:     pub credit_balance_paise: i64,
      120:     pub updated_at: String,
      121:     pub device_id: String,
      122: }
      123: 
      124: #[derive(Debug, Clone, Serialize, Deserialize)]
      125: #[serde(rename_all = "snake_case")]
      126: pub struct NewSupplier {
      127:     pub name: String,
      128:     #[serde(default)]
      129:     pub phone: Option<String>,
      130:     #[serde(default)]
      131:     pub gstin: Option<String>,
      132: }
      133: 
      134: #[derive(Debug, Clone, Serialize, Deserialize)]
      135: #[serde(rename_all = "snake_case")]
      136: pub struct SupplierDuesEntry {
      137:     pub id: String,
      138:     pub supplier_id: String,
      139:     pub amount_paise: i64,
      140:     pub kind: String, // 'charge' | 'payment'
      141:     pub note: String,
      142:     pub created_at: String,
      143: }
      144: 
      145: #[derive(Debug, Clone, Serialize, Deserialize)]
      146: #[serde(rename_all = "snake_case")]
      147: pub struct NewPurchaseOrder {
      148:     pub supplier_id: String,
      149:     pub idempotency_key: Option<String>,
      150:     pub items: Vec<NewPurchaseOrderItem>,
      151: }
      152: 
      153: #[derive(Debug, Clone, Serialize, Deserialize)]
      154: #[serde(rename_all = "snake_case")]
      155: pub struct NewPurchaseOrderItem {
      156:     pub product_id: String,
      157:     pub batch_id: Option<String>,
      158:     pub qty: f64,
      159:     pub cost_price_paise: i64,
      160:     pub gst_rate_bps: i64,
      161: }
      162: 
      163: #[derive(Debug, Clone, Serialize, Deserialize)]
      164: #[serde(rename_all = "snake_case")]
      165: pub struct PurchaseOrder {
      166:     pub id: String,
      167:     pub supplier_id: String,
      168:     pub subtotal_paise: i64,
      169:     pub gst_paise: i64,
      170:     pub total_paise: i64,
      171:     pub idempotency_key: Option<String>,
      172:     pub created_at: String,
      173: }
      174: 
      175: #[derive(Debug, Clone, Serialize, Deserialize)]
      176: #[serde(rename_all = "snake_case")]
      177: pub struct NewDebitNote {
      178:     pub supplier_id: String,
      179:     pub purchase_order_id: Option<String>,
      180:     pub idempotency_key: Option<String>,
      181:     pub items: Vec<NewDebitNoteItem>,
      182: }
      183: 
      184: #[derive(Debug, Clone, Serialize, Deserialize)]
      185: #[serde(rename_all = "snake_case")]
      186: pub struct NewDebitNoteItem {
      187:     pub product_id: String,
      188:     pub batch_id: String,
      189:     pub qty: f64,
      190:     pub cost_price_paise: i64,
      191:     pub gst_rate_bps: i64,
      192: }
      193: 
      194: #[derive(Debug, Clone, Serialize, Deserialize)]
      195: #[serde(rename_all = "snake_case")]
      196: pub struct DebitNote {
      197:     pub id: String,
      198:     pub supplier_id: String,
      199:     pub purchase_order_id: Option<String>,
      200:     pub subtotal_paise: i64,
      201:     pub gst_paise: i64,
      202:     pub total_paise: i64,
      203:     pub idempotency_key: Option<String>,
      204:     pub created_at: String,
      205: }
      206: 
  78  207: impl<T> PosResult<T> {
  79  208:     fn ok(value: T) -> Self {
  80  209:         Self {
    ...
4138 4267:     let state = app.state::<DbState>();
4139 4268:     Ok(product_get_core(&state, id).await)
4140 4269: }
     4270: // ---------- b-06 Supplier, Purchase Order & Debit Note handlers ----------
     4271: 
     4272: fn canonicalize_json(val: &serde_json::Value) -> serde_json::Value {
     4273:     match val {
     4274:         serde_json::Value::Array(arr) => {
     4275:             serde_json::Value::Array(arr.iter().map(canonicalize_json).collect())
     4276:         }
     4277:         serde_json::Value::Object(map) => {
     4278:             let mut keys: Vec<&String> = map.keys().collect();
     4279:             keys.sort();
     4280:             let mut sorted = serde_json::Map::new();
     4281:             for k in keys {
     4282:                 sorted.insert(k.clone(), canonicalize_json(&map[k]));
     4283:             }
     4284:             serde_json::Value::Object(sorted)
     4285:         }
     4286:         other => other.clone(),
     4287:     }
     4288: }
     4289: 
     4290: fn canonical_sha256_hex(val: &serde_json::Value) -> String {
     4291:     let canonical = canonicalize_json(val);
     4292:     let serialized = serde_json::to_string(&canonical).unwrap_or_default();
     4293:     let mut hasher = Sha256::new();
     4294:     hasher.update(serialized.as_bytes());
     4295:     let digest = hasher.finalize();
     4296:     let mut out = String::with_capacity(digest.len() * 2);
     4297:     for b in digest {
     4298:         out.push_str(&format!("{b:02x}"));
     4299:     }
     4300:     out
     4301: }
     4302: 
     4303: fn validate_supplier_qty(qty: f64, unit: Unit) -> Option<PosApiError> {
     4304:     if !qty.is_finite() || qty <= 0.0 || qty > MAX_SUPPLIER_QTY {
     4305:         return Some(err_code(
     4306:             PosApiErrorCode::InvalidQty,
     4307:             "Qty must be finite, > 0, and <= 1000000",
     4308:         ));
     4309:     }
     4310:     if unit == Unit::Pcs && qty.fract() != 0.0 {
     4311:         return Some(err_code(
     4312:             PosApiErrorCode::InvalidQty,
     4313:             "Qty must be an integer for pcs items",
     4314:         ));
     4315:     }
     4316:     None
     4317: }
     4318: 
     4319: fn validate_idempotency_key(key: &Option<String>) -> Option<PosApiError> {
     4320:     if let Some(k) = key {
     4321:         if k.is_empty() || k.len() > MAX_IDEMPOTENCY_KEY_LEN {
     4322:             return Some(err_code(
     4323:                 PosApiErrorCode::InvalidAmount,
     4324:                 "idempotency_key length must be between 1 and 128",
     4325:             ));
     4326:         }
     4327:     }
     4328:     None
     4329: }
     4330: 
     4331: fn compute_supplier_line_totals(
     4332:     qty: f64,
     4333:     cost_price_paise: i64,
     4334:     gst_rate_bps: i64,
     4335: ) -> Result<(i64, i64, i64), PosApiError> {
     4336:     if cost_price_paise < 0 {
     4337:         return Err(err_code(
     4338:             PosApiErrorCode::InvalidAmount,
     4339:             "cost_price_paise must not be negative",
     4340:         ));
     4341:     }
     4342:     if !GST_RATES_BPS.contains(&gst_rate_bps) {
     4343:         return Err(err_code(
     4344:             PosApiErrorCode::InvalidGstRate,
     4345:             "GST rate must be one of 0, 500, 1200, 1800, 2800 bps",
     4346:         ));
     4347:     }
     4348:     let line_sub_f = (qty * cost_price_paise as f64).round();
     4349:     if !line_sub_f.is_finite() || line_sub_f < 0.0 || line_sub_f > (i64::MAX as f64) {
     4350:         return Err(err_code(
     4351:             PosApiErrorCode::InvalidAmount,
     4352:             "line subtotal exceeds representable paise",
     4353:         ));
     4354:     }
     4355:     let line_sub = line_sub_f as i64;
     4356:     let line_gst_i128 = ((line_sub as i128 * gst_rate_bps as i128) + 5_000) / 10_000;
     4357:     if line_gst_i128 < 0 || line_gst_i128 > i64::MAX as i128 {
     4358:         return Err(err_code(
     4359:             PosApiErrorCode::InvalidAmount,
     4360:             "line GST exceeds representable paise",
     4361:         ));
     4362:     }
     4363:     let line_gst = line_gst_i128 as i64;
     4364:     let line_total = line_sub.checked_add(line_gst).ok_or_else(|| {
     4365:         err_code(
     4366:             PosApiErrorCode::InvalidAmount,
     4367:             "line total exceeds representable paise",
     4368:         )
     4369:     })?;
     4370:     Ok((line_sub, line_gst, line_total))
     4371: }
     4372: 
     4373: async fn supplier_list_core(state: &DbState) -> PosResult<Vec<Supplier>> {
     4374:     let rows: Result<Vec<(String, String, Option<String>, Option<String>, i64, String, String)>, sqlx::Error> =
     4375:         sqlx::query_as(
     4376:             "SELECT id, name, phone, gstin, credit_balance_paise, updated_at, device_id \
     4377:              FROM suppliers ORDER BY name ASC, id ASC",
     4378:         )
     4379:         .fetch_all(&state.pool_snapshot().await)
     4380:         .await;
     4381:     match rows {
     4382:         Ok(list) => PosResult::ok(
     4383:             list.into_iter()
     4384:                 .map(|(id, name, phone, gstin, credit_balance_paise, updated_at, device_id)| Supplier {
     4385:                     id,
     4386:                     name,
     4387:                     phone,
     4388:                     gstin,
     4389:                     credit_balance_paise,
     4390:                     updated_at,
     4391:                     device_id,
     4392:                 })
     4393:                 .collect(),
     4394:         ),
     4395:         Err(e) => db_err(e),
     4396:     }
     4397: }
     4398: 
     4399: async fn supplier_add_core(state: &DbState, input: NewSupplier) -> PosResult<Supplier> {
     4400:     let name = input.name.trim().to_string();
     4401:     if name.is_empty() {
     4402:         return PosResult::err(PosApiErrorCode::InvalidAmount, "Supplier name is required");
     4403:     }
     4404:     let supplier = Supplier {
     4405:         id: new_id(),
     4406:         name,
     4407:         phone: input.phone.and_then(|p| {
     4408:             let t = p.trim().to_string();
     4409:             if t.is_empty() { None } else { Some(t) }
     4410:         }),
     4411:         gstin: input.gstin.and_then(|g| {
     4412:             let t = g.trim().to_string();
     4413:             if t.is_empty() { None } else { Some(t) }
     4414:         }),
     4415:         credit_balance_paise: 0,
     4416:         updated_at: now_iso(),
     4417:         device_id: DEVICE_ID.to_string(),
     4418:     };
     4419:     let res = sqlx::query(
     4420:         "INSERT INTO suppliers (id, name, phone, gstin, credit_balance_paise, updated_at, device_id) \
     4421:          VALUES (?, ?, ?, ?, ?, ?, ?)",
     4422:     )
     4423:     .bind(&supplier.id)
     4424:     .bind(&supplier.name)
     4425:     .bind(&supplier.phone)
     4426:     .bind(&supplier.gstin)
     4427:     .bind(supplier.credit_balance_paise)
     4428:     .bind(&supplier.updated_at)
     4429:     .bind(&supplier.device_id)
     4430:     .execute(&state.pool_snapshot().await)
     4431:     .await;
     4432:     match res {
     4433:         Ok(_) => PosResult::ok(supplier),
     4434:         Err(e) => db_err(e),
     4435:     }
     4436: }
     4437: 
     4438: async fn supplier_dues_list_core(
     4439:     state: &DbState,
     4440:     supplier_id: String,
     4441: ) -> PosResult<Vec<SupplierDuesEntry>> {
     4442:     let pool = state.pool_snapshot().await;
     4443:     let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM suppliers WHERE id = ?")
     4444:         .bind(&supplier_id)
     4445:         .fetch_one(&pool)
     4446:         .await
     4447:     {
     4448:         Ok(c) => c,
     4449:         Err(e) => return db_err(e),
     4450:     };
     4451:     if count == 0 {
     4452:         return PosResult::err(PosApiErrorCode::NotFound, "Supplier not found");
     4453:     }
     4454:     let rows: Result<Vec<(String, String, i64, String, String, String)>, sqlx::Error> =
     4455:         sqlx::query_as(
     4456:             "SELECT id, supplier_id, amount_paise, kind, note, created_at \
     4457:              FROM supplier_dues_khata WHERE supplier_id = ? ORDER BY created_at DESC, id DESC",
     4458:         )
     4459:         .bind(&supplier_id)
     4460:         .fetch_all(&pool)
     4461:         .await;
     4462:     match rows {
     4463:         Ok(list) => PosResult::ok(
     4464:             list.into_iter()
     4465:                 .map(|(id, supplier_id, amount_paise, kind, note, created_at)| SupplierDuesEntry {
     4466:                     id,
     4467:                     supplier_id,
     4468:                     amount_paise,
     4469:                     kind,
     4470:                     note,
     4471:                     created_at,
     4472:                 })
     4473:                 .collect(),
     4474:         ),
     4475:         Err(e) => db_err(e),
     4476:     }
     4477: }
     4478: 
     4479: async fn supplier_payment_record_core(
     4480:     state: &DbState,
     4481:     supplier_id: String,
     4482:     amount_paise: i64,
     4483:     note: Option<String>,
     4484: ) -> PosResult<SupplierDuesEntry> {
     4485:     if amount_paise <= 0 {
     4486:         return PosResult::err(
     4487:             PosApiErrorCode::InvalidAmount,
     4488:             "amount_paise must be greater than 0",
     4489:         );
     4490:     }
     4491:     let pool = state.pool_snapshot().await;
     4492:     let mut conn = match pool.acquire().await {
     4493:         Ok(c) => c,
     4494:         Err(e) => return db_err(e),
     4495:     };
     4496:     if let Err(e) = sqlx::query("BEGIN IMMEDIATE").execute(&mut *conn).await {
     4497:         return db_err(e);
     4498:     }
     4499:     let bal_row: Result<Option<i64>, sqlx::Error> =
     4500:         sqlx::query_scalar("SELECT credit_balance_paise FROM suppliers WHERE id = ?")
     4501:             .bind(&supplier_id)
     4502:             .fetch_optional(&mut *conn)
     4503:             .await;
     4504:     let credit_balance = match bal_row {
     4505:         Ok(Some(b)) => b,
     4506:         Ok(None) => {
     4507:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4508:             return PosResult::err(PosApiErrorCode::NotFound, "Supplier not found");
     4509:         }
     4510:         Err(e) => {
     4511:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4512:             return db_err(e);
     4513:         }
     4514:     };
     4515:     if amount_paise > credit_balance {
     4516:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4517:         return PosResult::err(
     4518:             PosApiErrorCode::InsufficientDues,
     4519:             "Payment exceeds outstanding supplier dues",
     4520:         );
     4521:     }
     4522:     let now = now_iso();
     4523:     let entry = SupplierDuesEntry {
     4524:         id: new_id(),
     4525:         supplier_id: supplier_id.clone(),
     4526:         amount_paise,
     4527:         kind: "payment".to_string(),
     4528:         note: note.unwrap_or_default(),
     4529:         created_at: now.clone(),
     4530:     };
     4531:     if let Err(e) = sqlx::query(
     4532:         "UPDATE suppliers SET credit_balance_paise = credit_balance_paise - ?, updated_at = ? WHERE id = ?",
     4533:     )
     4534:     .bind(amount_paise)
     4535:     .bind(&now)
     4536:     .bind(&supplier_id)
     4537:     .execute(&mut *conn)
     4538:     .await
     4539:     {
     4540:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4541:         return db_err(e);
     4542:     }
     4543:     if let Err(e) = sqlx::query(
     4544:         "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) \
     4545:          VALUES (?, ?, ?, 'payment', ?, ?, ?)",
     4546:     )
     4547:     .bind(&entry.id)
     4548:     .bind(&entry.supplier_id)
     4549:     .bind(entry.amount_paise)
     4550:     .bind(&entry.note)
     4551:     .bind(&entry.created_at)
     4552:     .bind(DEVICE_ID)
     4553:     .execute(&mut *conn)
     4554:     .await
     4555:     {
     4556:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4557:         return db_err(e);
     4558:     }
     4559:     if let Err(e) = sqlx::query("COMMIT").execute(&mut *conn).await {
     4560:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4561:         return db_err(e);
     4562:     }
     4563:     PosResult::ok(entry)
     4564: }
     4565: 
     4566: async fn purchase_order_create_core(
     4567:     state: &DbState,
     4568:     input: NewPurchaseOrder,
     4569: ) -> PosResult<PurchaseOrder> {
     4570:     if input.items.is_empty() || input.items.len() > MAX_SUPPLIER_ITEMS {
     4571:         return PosResult::err(
     4572:             PosApiErrorCode::InvalidAmount,
     4573:             "items must be non-empty and <= 500",
     4574:         );
     4575:     }
     4576:     if let Some(e) = validate_idempotency_key(&input.idempotency_key) {
     4577:         return PosResult::err(e.code, e.message);
     4578:     }
     4579:     let payload_val = serde_json::json!({
     4580:         "supplier_id": input.supplier_id,
     4581:         "items": input.items,
     4582:     });
     4583:     let payload_hash = canonical_sha256_hex(&payload_val);
     4584: 
     4585:     let pool = state.pool_snapshot().await;
     4586:     let mut conn = match pool.acquire().await {
     4587:         Ok(c) => c,
     4588:         Err(e) => return db_err(e),
     4589:     };
     4590:     if let Err(e) = sqlx::query("BEGIN IMMEDIATE").execute(&mut *conn).await {
     4591:         return db_err(e);
     4592:     }
     4593: 
     4594:     if let Some(ref key) = input.idempotency_key {
     4595:         let existing: Result<Option<(String, String)>, sqlx::Error> = sqlx::query_as(
     4596:             "SELECT payload_hash, reference_id FROM idempotency_keys WHERE domain = 'purchase_order' AND key = ?",
     4597:         )
     4598:         .bind(key)
     4599:         .fetch_optional(&mut *conn)
     4600:         .await;
     4601:         match existing {
     4602:             Ok(Some((stored_hash, ref_id))) => {
     4603:                 if stored_hash != payload_hash {
     4604:                     let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4605:                     return PosResult::err(
     4606:                         PosApiErrorCode::IdempotencyConflict,
     4607:                         "idempotency_key reused with different payload",
     4608:                     );
     4609:                 }
     4610:                 let po_row: Result<Option<(String, String, i64, i64, i64, Option<String>, String)>, sqlx::Error> =
     4611:                     sqlx::query_as(
     4612:                         "SELECT id, supplier_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at \
     4613:                          FROM purchase_orders WHERE id = ?",
     4614:                     )
     4615:                     .bind(&ref_id)
     4616:                     .fetch_optional(&mut *conn)
     4617:                     .await;
     4618:                 let _ = sqlx::query("COMMIT").execute(&mut *conn).await;
     4619:                 return match po_row {
     4620:                     Ok(Some((id, supplier_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at))) => {
     4621:                         PosResult::ok(PurchaseOrder {
     4622:                             id,
     4623:                             supplier_id,
     4624:                             subtotal_paise,
     4625:                             gst_paise,
     4626:                             total_paise,
     4627:                             idempotency_key,
     4628:                             created_at,
     4629:                         })
     4630:                     }
     4631:                     Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Referenced purchase order not found"),
     4632:                     Err(e) => db_err(e),
     4633:                 };
     4634:             }
     4635:             Ok(None) => {}
     4636:             Err(e) => {
     4637:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4638:                 return db_err(e);
     4639:             }
     4640:         }
     4641:     }
     4642: 
     4643:     let sup_exists: Result<i64, sqlx::Error> =
     4644:         sqlx::query_scalar("SELECT COUNT(*) FROM suppliers WHERE id = ?")
     4645:             .bind(&input.supplier_id)
     4646:             .fetch_one(&mut *conn)
     4647:             .await;
     4648:     match sup_exists {
     4649:         Ok(0) => {
     4650:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4651:             return PosResult::err(PosApiErrorCode::NotFound, "Supplier not found");
     4652:         }
     4653:         Err(e) => {
     4654:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4655:             return db_err(e);
     4656:         }
     4657:         Ok(_) => {}
     4658:     }
     4659: 
     4660:     struct ValidatedPoItem {
     4661:         product_id: String,
     4662:         sku: String,
     4663:         batch_id: Option<String>,
     4664:         qty: f64,
     4665:         cost_price_paise: i64,
     4666:         gst_rate_bps: i64,
     4667:         line_total_paise: i64,
     4668:     }
     4669:     let mut validated: Vec<ValidatedPoItem> = Vec::with_capacity(input.items.len());
     4670:     let mut subtotal_paise: i64 = 0;
     4671:     let mut gst_paise: i64 = 0;
     4672:     let mut pending_new_batches: std::collections::HashMap<String, i64> =
     4673:         std::collections::HashMap::new();
     4674: 
     4675:     for item in &input.items {
     4676:         let prod_row: Result<Option<(String, String)>, sqlx::Error> =
     4677:             sqlx::query_as("SELECT sku, unit FROM products WHERE id = ?")
     4678:                 .bind(&item.product_id)
     4679:                 .fetch_optional(&mut *conn)
     4680:                 .await;
     4681:         let (sku, unit_str) = match prod_row {
     4682:             Ok(Some(pair)) => pair,
     4683:             Ok(None) => {
     4684:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4685:                 return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
     4686:             }
     4687:             Err(e) => {
     4688:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4689:                 return db_err(e);
     4690:             }
     4691:         };
     4692:         if let Some(e) = validate_supplier_qty(item.qty, Unit::from_db(&unit_str)) {
     4693:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4694:             return PosResult::err(e.code, e.message);
     4695:         }
     4696:         let (line_sub, line_gst, line_total) =
     4697:             match compute_supplier_line_totals(item.qty, item.cost_price_paise, item.gst_rate_bps) {
     4698:                 Ok(t) => t,
     4699:                 Err(e) => {
     4700:                     let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4701:                     return PosResult::err(e.code, e.message);
     4702:                 }
     4703:             };
     4704:         if let Some(ref bid) = item.batch_id {
     4705:             let b_exists: Result<i64, sqlx::Error> = sqlx::query_scalar(
     4706:                 "SELECT COUNT(*) FROM product_batches WHERE id = ? AND product_id = ?",
     4707:             )
     4708:             .bind(bid)
     4709:             .bind(&item.product_id)
     4710:             .fetch_one(&mut *conn)
     4711:             .await;
     4712:             match b_exists {
     4713:                 Ok(0) => {
     4714:                     let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4715:                     return PosResult::err(PosApiErrorCode::NotFound, "Batch not found for product");
     4716:                 }
     4717:                 Err(e) => {
     4718:                     let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4719:                     return db_err(e);
     4720:                 }
     4721:                 Ok(_) => {}
     4722:             }
     4723:         } else {
     4724:             let existing_batches: i64 = match sqlx::query_scalar(
     4725:                 "SELECT COUNT(*) FROM product_batches WHERE product_id = ?",
     4726:             )
     4727:             .bind(&item.product_id)
     4728:             .fetch_one(&mut *conn)
     4729:             .await
     4730:             {
     4731:                 Ok(c) => c,
     4732:                 Err(e) => {
     4733:                     let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4734:                     return db_err(e);
     4735:                 }
     4736:             };
     4737:             let entry = pending_new_batches
     4738:                 .entry(item.product_id.clone())
     4739:                 .or_insert(0);
     4740:             if existing_batches + *entry >= MAX_BATCHES_PER_PRODUCT {
     4741:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4742:                 return PosResult::err(
     4743:                     PosApiErrorCode::InvalidAmount,
     4744:                     "Maximum batches per product reached (100)",
     4745:                 );
     4746:             }
     4747:             *entry += 1;
     4748:         }
     4749:         subtotal_paise = match subtotal_paise.checked_add(line_sub) {
     4750:             Some(v) => v,
     4751:             None => {
     4752:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4753:                 return PosResult::err(PosApiErrorCode::InvalidAmount, "subtotal overflow");
     4754:             }
     4755:         };
     4756:         gst_paise = match gst_paise.checked_add(line_gst) {
     4757:             Some(v) => v,
     4758:             None => {
     4759:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4760:                 return PosResult::err(PosApiErrorCode::InvalidAmount, "gst overflow");
     4761:             }
     4762:         };
     4763:         validated.push(ValidatedPoItem {
     4764:             product_id: item.product_id.clone(),
     4765:             sku,
     4766:             batch_id: item.batch_id.clone(),
     4767:             qty: item.qty,
     4768:             cost_price_paise: item.cost_price_paise,
     4769:             gst_rate_bps: item.gst_rate_bps,
     4770:             line_total_paise: line_total,
     4771:         });
     4772:     }
     4773: 
     4774:     let total_paise = match subtotal_paise.checked_add(gst_paise) {
     4775:         Some(v) => v,
     4776:         None => {
     4777:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4778:             return PosResult::err(PosApiErrorCode::InvalidAmount, "total overflow");
     4779:         }
     4780:     };
     4781: 
     4782:     let now = now_iso();
     4783:     let po = PurchaseOrder {
     4784:         id: new_id(),
     4785:         supplier_id: input.supplier_id.clone(),
     4786:         subtotal_paise,
     4787:         gst_paise,
     4788:         total_paise,
     4789:         idempotency_key: input.idempotency_key.clone(),
     4790:         created_at: now.clone(),
     4791:     };
     4792: 
     4793:     if let Err(e) = sqlx::query(
     4794:         "INSERT INTO purchase_orders (id, supplier_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at, device_id) \
     4795:          VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
     4796:     )
     4797:     .bind(&po.id)
     4798:     .bind(&po.supplier_id)
     4799:     .bind(po.subtotal_paise)
     4800:     .bind(po.gst_paise)
     4801:     .bind(po.total_paise)
     4802:     .bind(&po.idempotency_key)
     4803:     .bind(&po.created_at)
     4804:     .bind(DEVICE_ID)
     4805:     .execute(&mut *conn)
     4806:     .await
     4807:     {
     4808:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4809:         return db_err(e);
     4810:     }
     4811: 
     4812:     for item in validated {
     4813:         let final_batch_id = if let Some(bid) = item.batch_id {
     4814:             if let Err(e) = sqlx::query(
     4815:                 "UPDATE product_batches SET qty_remaining = qty_remaining + ?, qty_received = qty_received + ? WHERE id = ?",
     4816:             )
     4817:             .bind(item.qty)
     4818:             .bind(item.qty)
     4819:             .bind(&bid)
     4820:             .execute(&mut *conn)
     4821:             .await
     4822:             {
     4823:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4824:                 return db_err(e);
     4825:             }
     4826:             bid
     4827:         } else {
     4828:             let mut seq: i64 = match sqlx::query_scalar::<_, i64>(
     4829:                 "SELECT COUNT(*) FROM product_batches WHERE product_id = ?",
     4830:             )
     4831:             .bind(&item.product_id)
     4832:             .fetch_one(&mut *conn)
     4833:             .await
     4834:             {
     4835:                 Ok(c) => c + 1,
     4836:                 Err(e) => {
     4837:                     let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4838:                     return db_err(e);
     4839:                 }
     4840:             };
     4841:             let batch_code = loop {
     4842:                 let candidate = generate_batch_code(&item.sku, seq as u32);
     4843:                 let taken: i64 = match sqlx::query_scalar(
     4844:                     "SELECT COUNT(*) FROM product_batches WHERE batch_code = ?",
     4845:                 )
     4846:                 .bind(&candidate)
     4847:                 .fetch_one(&mut *conn)
     4848:                 .await
     4849:                 {
     4850:                     Ok(c) => c,
     4851:                     Err(e) => {
     4852:                         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4853:                         return db_err(e);
     4854:                     }
     4855:                 };
     4856:                 if taken == 0 {
     4857:                     break candidate;
     4858:                 }
     4859:                 seq += 1;
     4860:             };
     4861:             let bid = new_id();
     4862:             if let Err(e) = sqlx::query(
     4863:                 "INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) \
     4864:                  VALUES (?, ?, ?, ?, ?, ?, NULL, ?)",
     4865:             )
     4866:             .bind(&bid)
     4867:             .bind(&item.product_id)
     4868:             .bind(&batch_code)
     4869:             .bind(item.cost_price_paise)
     4870:             .bind(item.qty)
     4871:             .bind(item.qty)
     4872:             .bind(&now)
     4873:             .execute(&mut *conn)
     4874:             .await
     4875:             {
     4876:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4877:                 return db_err(e);
     4878:             }
     4879:             bid
     4880:         };
     4881: 
     4882:         if let Err(e) = sqlx::query(
     4883:             "UPDATE products SET stock_qty = stock_qty + ?, updated_at = ? WHERE id = ?",
     4884:         )
     4885:         .bind(item.qty)
     4886:         .bind(&now)
     4887:         .bind(&item.product_id)
     4888:         .execute(&mut *conn)
     4889:         .await
     4890:         {
     4891:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4892:             return db_err(e);
     4893:         }
     4894: 
     4895:         if let Err(e) = sqlx::query(
     4896:             "INSERT INTO purchase_order_items (id, purchase_order_id, product_id, batch_id, qty, cost_price_paise, gst_rate_bps, line_total_paise) \
     4897:              VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
     4898:         )
     4899:         .bind(new_id())
     4900:         .bind(&po.id)
     4901:         .bind(&item.product_id)
     4902:         .bind(&final_batch_id)
     4903:         .bind(item.qty)
     4904:         .bind(item.cost_price_paise)
     4905:         .bind(item.gst_rate_bps)
     4906:         .bind(item.line_total_paise)
     4907:         .execute(&mut *conn)
     4908:         .await
     4909:         {
     4910:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4911:             return db_err(e);
     4912:         }
     4913: 
     4914:         if let Err(e) = sqlx::query(
     4915:             "INSERT INTO stock_ledger (id, product_id, delta_qty, kind, ref_id, created_at, device_id) \
     4916:              VALUES (?, ?, ?, 'purchase', ?, ?, ?)",
     4917:         )
     4918:         .bind(new_id())
     4919:         .bind(&item.product_id)
     4920:         .bind(item.qty)
     4921:         .bind(&po.id)
     4922:         .bind(&now)
     4923:         .bind(DEVICE_ID)
     4924:         .execute(&mut *conn)
     4925:         .await
     4926:         {
     4927:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4928:             return db_err(e);
     4929:         }
     4930:     }
     4931: 
     4932:     if let Err(e) = sqlx::query(
     4933:         "UPDATE suppliers SET credit_balance_paise = credit_balance_paise + ?, updated_at = ? WHERE id = ?",
     4934:     )
     4935:     .bind(po.total_paise)
     4936:     .bind(&now)
     4937:     .bind(&po.supplier_id)
     4938:     .execute(&mut *conn)
     4939:     .await
     4940:     {
     4941:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4942:         return db_err(e);
     4943:     }
     4944: 
     4945:     if po.total_paise > 0 {
     4946:         if let Err(e) = sqlx::query(
     4947:             "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) \
     4948:              VALUES (?, ?, ?, 'charge', ?, ?, ?)",
     4949:         )
     4950:         .bind(new_id())
     4951:         .bind(&po.supplier_id)
     4952:         .bind(po.total_paise)
     4953:         .bind(format!("PO {}", po.id))
     4954:         .bind(&now)
     4955:         .bind(DEVICE_ID)
     4956:         .execute(&mut *conn)
     4957:         .await
     4958:         {
     4959:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4960:             return db_err(e);
     4961:         }
     4962:     }
     4963: 
     4964:     if let Some(ref key) = po.idempotency_key {
     4965:         if let Err(e) = sqlx::query(
     4966:             "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) \
     4967:              VALUES ('purchase_order', ?, ?, ?, ?)",
     4968:         )
     4969:         .bind(key)
     4970:         .bind(&payload_hash)
     4971:         .bind(&po.id)
     4972:         .bind(&now)
     4973:         .execute(&mut *conn)
     4974:         .await
     4975:         {
     4976:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4977:             return db_err(e);
     4978:         }
     4979:     }
     4980: 
     4981:     if let Err(e) = sqlx::query("COMMIT").execute(&mut *conn).await {
     4982:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     4983:         return db_err(e);
     4984:     }
     4985:     PosResult::ok(po)
     4986: }
     4987: 
     4988: async fn purchase_order_list_core(state: &DbState) -> PosResult<Vec<PurchaseOrder>> {
     4989:     let rows: Result<Vec<(String, String, i64, i64, i64, Option<String>, String)>, sqlx::Error> =
     4990:         sqlx::query_as(
     4991:             "SELECT id, supplier_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at \
     4992:              FROM purchase_orders ORDER BY created_at DESC, id DESC",
     4993:         )
     4994:         .fetch_all(&state.pool_snapshot().await)
     4995:         .await;
     4996:     match rows {
     4997:         Ok(list) => PosResult::ok(
     4998:             list.into_iter()
     4999:                 .map(|(id, supplier_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at)| {
     5000:                     PurchaseOrder {
     5001:                         id,
     5002:                         supplier_id,
     5003:                         subtotal_paise,
     5004:                         gst_paise,
     5005:                         total_paise,
     5006:                         idempotency_key,
     5007:                         created_at,
     5008:                     }
     5009:                 })
     5010:                 .collect(),
     5011:         ),
     5012:         Err(e) => db_err(e),
     5013:     }
     5014: }
     5015: 
     5016: async fn debit_note_create_core(
     5017:     state: &DbState,
     5018:     input: NewDebitNote,
     5019: ) -> PosResult<DebitNote> {
     5020:     if input.items.is_empty() || input.items.len() > MAX_SUPPLIER_ITEMS {
     5021:         return PosResult::err(
     5022:             PosApiErrorCode::InvalidAmount,
     5023:             "items must be non-empty and <= 500",
     5024:         );
     5025:     }
     5026:     if let Some(e) = validate_idempotency_key(&input.idempotency_key) {
     5027:         return PosResult::err(e.code, e.message);
     5028:     }
     5029:     let payload_val = serde_json::json!({
     5030:         "supplier_id": input.supplier_id,
     5031:         "purchase_order_id": input.purchase_order_id,
     5032:         "items": input.items,
     5033:     });
     5034:     let payload_hash = canonical_sha256_hex(&payload_val);
     5035: 
     5036:     let pool = state.pool_snapshot().await;
     5037:     let mut conn = match pool.acquire().await {
     5038:         Ok(c) => c,
     5039:         Err(e) => return db_err(e),
     5040:     };
     5041:     if let Err(e) = sqlx::query("BEGIN IMMEDIATE").execute(&mut *conn).await {
     5042:         return db_err(e);
     5043:     }
     5044: 
     5045:     if let Some(ref key) = input.idempotency_key {
     5046:         let existing: Result<Option<(String, String)>, sqlx::Error> = sqlx::query_as(
     5047:             "SELECT payload_hash, reference_id FROM idempotency_keys WHERE domain = 'debit_note' AND key = ?",
     5048:         )
     5049:         .bind(key)
     5050:         .fetch_optional(&mut *conn)
     5051:         .await;
     5052:         match existing {
     5053:             Ok(Some((stored_hash, ref_id))) => {
     5054:                 if stored_hash != payload_hash {
     5055:                     let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5056:                     return PosResult::err(
     5057:                         PosApiErrorCode::IdempotencyConflict,
     5058:                         "idempotency_key reused with different payload",
     5059:                     );
     5060:                 }
     5061:                 let dn_row: Result<Option<(String, String, Option<String>, i64, i64, i64, Option<String>, String)>, sqlx::Error> =
     5062:                     sqlx::query_as(
     5063:                         "SELECT id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at \
     5064:                          FROM debit_notes WHERE id = ?",
     5065:                     )
     5066:                     .bind(&ref_id)
     5067:                     .fetch_optional(&mut *conn)
     5068:                     .await;
     5069:                 let _ = sqlx::query("COMMIT").execute(&mut *conn).await;
     5070:                 return match dn_row {
     5071:                     Ok(Some((id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at))) => {
     5072:                         PosResult::ok(DebitNote {
     5073:                             id,
     5074:                             supplier_id,
     5075:                             purchase_order_id,
     5076:                             subtotal_paise,
     5077:                             gst_paise,
     5078:                             total_paise,
     5079:                             idempotency_key,
     5080:                             created_at,
     5081:                         })
     5082:                     }
     5083:                     Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Referenced debit note not found"),
     5084:                     Err(e) => db_err(e),
     5085:                 };
     5086:             }
     5087:             Ok(None) => {}
     5088:             Err(e) => {
     5089:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5090:                 return db_err(e);
     5091:             }
     5092:         }
     5093:     }
     5094: 
     5095:     let sup_bal: Result<Option<i64>, sqlx::Error> =
     5096:         sqlx::query_scalar("SELECT credit_balance_paise FROM suppliers WHERE id = ?")
     5097:             .bind(&input.supplier_id)
     5098:             .fetch_optional(&mut *conn)
     5099:             .await;
     5100:     let credit_balance_paise = match sup_bal {
     5101:         Ok(Some(b)) => b,
     5102:         Ok(None) => {
     5103:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5104:             return PosResult::err(PosApiErrorCode::NotFound, "Supplier not found");
     5105:         }
     5106:         Err(e) => {
     5107:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5108:             return db_err(e);
     5109:         }
     5110:     };
     5111: 
     5112:     if let Some(ref po_id) = input.purchase_order_id {
     5113:         let po_sup: Result<Option<String>, sqlx::Error> =
     5114:             sqlx::query_scalar("SELECT supplier_id FROM purchase_orders WHERE id = ?")
     5115:                 .bind(po_id)
     5116:                 .fetch_optional(&mut *conn)
     5117:                 .await;
     5118:         match po_sup {
     5119:             Ok(Some(sid)) if sid == input.supplier_id => {}
     5120:             Ok(_) => {
     5121:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5122:                 return PosResult::err(
     5123:                     PosApiErrorCode::NotFound,
     5124:                     "Purchase order not found for supplier",
     5125:                 );
     5126:             }
     5127:             Err(e) => {
     5128:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5129:                 return db_err(e);
     5130:             }
     5131:         }
     5132:     }
     5133: 
     5134:     struct ValidatedDnItem {
     5135:         product_id: String,
     5136:         batch_id: String,
     5137:         qty: f64,
     5138:         cost_price_paise: i64,
     5139:         gst_rate_bps: i64,
     5140:         line_total_paise: i64,
     5141:     }
     5142:     let mut validated: Vec<ValidatedDnItem> = Vec::with_capacity(input.items.len());
     5143:     let mut subtotal_paise: i64 = 0;
     5144:     let mut gst_paise: i64 = 0;
     5145:     let mut batch_deductions: std::collections::HashMap<String, f64> =
     5146:         std::collections::HashMap::new();
     5147: 
     5148:     for item in &input.items {
     5149:         let unit_opt: Result<Option<String>, sqlx::Error> =
     5150:             sqlx::query_scalar("SELECT unit FROM products WHERE id = ?")
     5151:                 .bind(&item.product_id)
     5152:                 .fetch_optional(&mut *conn)
     5153:                 .await;
     5154:         let unit_str = match unit_opt {
     5155:             Ok(Some(u)) => u,
     5156:             Ok(None) => {
     5157:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5158:                 return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
     5159:             }
     5160:             Err(e) => {
     5161:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5162:                 return db_err(e);
     5163:             }
     5164:         };
     5165:         if let Some(e) = validate_supplier_qty(item.qty, Unit::from_db(&unit_str)) {
     5166:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5167:             return PosResult::err(e.code, e.message);
     5168:         }
     5169:         let (line_sub, line_gst, line_total) =
     5170:             match compute_supplier_line_totals(item.qty, item.cost_price_paise, item.gst_rate_bps) {
     5171:                 Ok(t) => t,
     5172:                 Err(e) => {
     5173:                     let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5174:                     return PosResult::err(e.code, e.message);
     5175:                 }
     5176:             };
     5177:         let qty_rem_opt: Result<Option<f64>, sqlx::Error> = sqlx::query_scalar(
     5178:             "SELECT qty_remaining FROM product_batches WHERE id = ? AND product_id = ?",
     5179:         )
     5180:         .bind(&item.batch_id)
     5181:         .bind(&item.product_id)
     5182:         .fetch_optional(&mut *conn)
     5183:         .await;
     5184:         let qty_remaining = match qty_rem_opt {
     5185:             Ok(Some(q)) => q,
     5186:             Ok(None) => {
     5187:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5188:                 return PosResult::err(PosApiErrorCode::NotFound, "Batch not found for product");
     5189:             }
     5190:             Err(e) => {
     5191:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5192:                 return db_err(e);
     5193:             }
     5194:         };
     5195:         let total_deduct = batch_deductions
     5196:             .entry(item.batch_id.clone())
     5197:             .or_insert(0.0);
     5198:         *total_deduct += item.qty;
     5199:         if *total_deduct > qty_remaining {
     5200:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5201:             return PosResult::err(
     5202:                 PosApiErrorCode::InsufficientStock,
     5203:                 "Return qty exceeds batch qty_remaining",
     5204:             );
     5205:         }
     5206:         subtotal_paise = match subtotal_paise.checked_add(line_sub) {
     5207:             Some(v) => v,
     5208:             None => {
     5209:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5210:                 return PosResult::err(PosApiErrorCode::InvalidAmount, "subtotal overflow");
     5211:             }
     5212:         };
     5213:         gst_paise = match gst_paise.checked_add(line_gst) {
     5214:             Some(v) => v,
     5215:             None => {
     5216:                 let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5217:                 return PosResult::err(PosApiErrorCode::InvalidAmount, "gst overflow");
     5218:             }
     5219:         };
     5220:         validated.push(ValidatedDnItem {
     5221:             product_id: item.product_id.clone(),
     5222:             batch_id: item.batch_id.clone(),
     5223:             qty: item.qty,
     5224:             cost_price_paise: item.cost_price_paise,
     5225:             gst_rate_bps: item.gst_rate_bps,
     5226:             line_total_paise: line_total,
     5227:         });
     5228:     }
     5229: 
     5230:     let total_paise = match subtotal_paise.checked_add(gst_paise) {
     5231:         Some(v) => v,
     5232:         None => {
     5233:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5234:             return PosResult::err(PosApiErrorCode::InvalidAmount, "total overflow");
     5235:         }
     5236:     };
     5237:     if total_paise > credit_balance_paise {
     5238:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5239:         return PosResult::err(
     5240:             PosApiErrorCode::InsufficientDues,
     5241:             "Debit note exceeds supplier outstanding dues",
     5242:         );
     5243:     }
     5244: 
     5245:     let now = now_iso();
     5246:     let dn = DebitNote {
     5247:         id: new_id(),
     5248:         supplier_id: input.supplier_id.clone(),
     5249:         purchase_order_id: input.purchase_order_id.clone(),
     5250:         subtotal_paise,
     5251:         gst_paise,
     5252:         total_paise,
     5253:         idempotency_key: input.idempotency_key.clone(),
     5254:         created_at: now.clone(),
     5255:     };
     5256: 
     5257:     if let Err(e) = sqlx::query(
     5258:         "INSERT INTO debit_notes (id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at, device_id) \
     5259:          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
     5260:     )
     5261:     .bind(&dn.id)
     5262:     .bind(&dn.supplier_id)
     5263:     .bind(&dn.purchase_order_id)
     5264:     .bind(dn.subtotal_paise)
     5265:     .bind(dn.gst_paise)
     5266:     .bind(dn.total_paise)
     5267:     .bind(&dn.idempotency_key)
     5268:     .bind(&dn.created_at)
     5269:     .bind(DEVICE_ID)
     5270:     .execute(&mut *conn)
     5271:     .await
     5272:     {
     5273:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5274:         return db_err(e);
     5275:     }
     5276: 
     5277:     for item in validated {
     5278:         if let Err(e) = sqlx::query(
     5279:             "UPDATE product_batches SET qty_remaining = qty_remaining - ? WHERE id = ?",
     5280:         )
     5281:         .bind(item.qty)
     5282:         .bind(&item.batch_id)
     5283:         .execute(&mut *conn)
     5284:         .await
     5285:         {
     5286:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5287:             return db_err(e);
     5288:         }
     5289: 
     5290:         if let Err(e) = sqlx::query(
     5291:             "UPDATE products SET stock_qty = stock_qty - ?, updated_at = ? WHERE id = ?",
     5292:         )
     5293:         .bind(item.qty)
     5294:         .bind(&now)
     5295:         .bind(&item.product_id)
     5296:         .execute(&mut *conn)
     5297:         .await
     5298:         {
     5299:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5300:             return db_err(e);
     5301:         }
     5302: 
     5303:         if let Err(e) = sqlx::query(
     5304:             "INSERT INTO debit_note_items (id, debit_note_id, product_id, batch_id, qty, cost_price_paise, gst_rate_bps, line_total_paise) \
     5305:              VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
     5306:         )
     5307:         .bind(new_id())
     5308:         .bind(&dn.id)
     5309:         .bind(&item.product_id)
     5310:         .bind(&item.batch_id)
     5311:         .bind(item.qty)
     5312:         .bind(item.cost_price_paise)
     5313:         .bind(item.gst_rate_bps)
     5314:         .bind(item.line_total_paise)
     5315:         .execute(&mut *conn)
     5316:         .await
     5317:         {
     5318:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5319:             return db_err(e);
     5320:         }
     5321: 
     5322:         if let Err(e) = sqlx::query(
     5323:             "INSERT INTO stock_ledger (id, product_id, delta_qty, kind, ref_id, created_at, device_id) \
     5324:              VALUES (?, ?, ?, 'return', ?, ?, ?)",
     5325:         )
     5326:         .bind(new_id())
     5327:         .bind(&item.product_id)
     5328:         .bind(-item.qty)
     5329:         .bind(&dn.id)
     5330:         .bind(&now)
     5331:         .bind(DEVICE_ID)
     5332:         .execute(&mut *conn)
     5333:         .await
     5334:         {
     5335:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5336:             return db_err(e);
     5337:         }
     5338:     }
     5339: 
     5340:     if let Err(e) = sqlx::query(
     5341:         "UPDATE suppliers SET credit_balance_paise = credit_balance_paise - ?, updated_at = ? WHERE id = ?",
     5342:     )
     5343:     .bind(dn.total_paise)
     5344:     .bind(&now)
     5345:     .bind(&dn.supplier_id)
     5346:     .execute(&mut *conn)
     5347:     .await
     5348:     {
     5349:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5350:         return db_err(e);
     5351:     }
     5352: 
     5353:     if dn.total_paise > 0 {
     5354:         if let Err(e) = sqlx::query(
     5355:             "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) \
     5356:              VALUES (?, ?, ?, 'payment', ?, ?, ?)",
     5357:         )
     5358:         .bind(new_id())
     5359:         .bind(&dn.supplier_id)
     5360:         .bind(dn.total_paise)
     5361:         .bind(format!("DN {}", dn.id))
     5362:         .bind(&now)
     5363:         .bind(DEVICE_ID)
     5364:         .execute(&mut *conn)
     5365:         .await
     5366:         {
     5367:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5368:             return db_err(e);
     5369:         }
     5370:     }
     5371: 
     5372:     if let Some(ref key) = dn.idempotency_key {
     5373:         if let Err(e) = sqlx::query(
     5374:             "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) \
     5375:              VALUES ('debit_note', ?, ?, ?, ?)",
     5376:         )
     5377:         .bind(key)
     5378:         .bind(&payload_hash)
     5379:         .bind(&dn.id)
     5380:         .bind(&now)
     5381:         .execute(&mut *conn)
     5382:         .await
     5383:         {
     5384:             let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5385:             return db_err(e);
     5386:         }
     5387:     }
     5388: 
     5389:     if let Err(e) = sqlx::query("COMMIT").execute(&mut *conn).await {
     5390:         let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
     5391:         return db_err(e);
     5392:     }
     5393:     PosResult::ok(dn)
     5394: }
     5395: 
     5396: async fn debit_note_list_core(state: &DbState) -> PosResult<Vec<DebitNote>> {
     5397:     let rows: Result<Vec<(String, String, Option<String>, i64, i64, i64, Option<String>, String)>, sqlx::Error> =
     5398:         sqlx::query_as(
     5399:             "SELECT id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at \
     5400:              FROM debit_notes ORDER BY created_at DESC, id DESC",
     5401:         )
     5402:         .fetch_all(&state.pool_snapshot().await)
     5403:         .await;
     5404:     match rows {
     5405:         Ok(list) => PosResult::ok(
     5406:             list.into_iter()
     5407:                 .map(|(id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at)| {
     5408:                     DebitNote {
     5409:                         id,
     5410:                         supplier_id,
     5411:                         purchase_order_id,
     5412:                         subtotal_paise,
     5413:                         gst_paise,
     5414:                         total_paise,
     5415:                         idempotency_key,
     5416:                         created_at,
     5417:                     }
     5418:                 })
     5419:                 .collect(),
     5420:         ),
     5421:         Err(e) => db_err(e),
     5422:     }
     5423: }
     5424: 
     5425: #[tauri::command]
     5426: async fn supplier_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Supplier>>, String> {
     5427:     let state = app.state::<DbState>();
     5428:     Ok(supplier_list_core(&state).await)
     5429: }
     5430: #[tauri::command]
     5431: async fn supplier_add(
     5432:     app: tauri::AppHandle,
     5433:     input: NewSupplier,
     5434: ) -> Result<PosResult<Supplier>, String> {
     5435:     let state = app.state::<DbState>();
     5436:     Ok(supplier_add_core(&state, input).await)
     5437: }
     5438: #[tauri::command]
     5439: async fn supplier_dues_list(
     5440:     app: tauri::AppHandle,
     5441:     supplier_id: String,
     5442: ) -> Result<PosResult<Vec<SupplierDuesEntry>>, String> {
     5443:     let state = app.state::<DbState>();
     5444:     Ok(supplier_dues_list_core(&state, supplier_id).await)
     5445: }
     5446: #[tauri::command]
     5447: async fn supplier_payment_record(
     5448:     app: tauri::AppHandle,
     5449:     supplier_id: String,
     5450:     amount_paise: i64,
     5451:     note: Option<String>,
     5452: ) -> Result<PosResult<SupplierDuesEntry>, String> {
     5453:     let state = app.state::<DbState>();
     5454:     Ok(supplier_payment_record_core(&state, supplier_id, amount_paise, note).await)
     5455: }
     5456: #[tauri::command]
     5457: async fn purchase_order_create(
     5458:     app: tauri::AppHandle,
     5459:     input: NewPurchaseOrder,
     5460: ) -> Result<PosResult<PurchaseOrder>, String> {
     5461:     let state = app.state::<DbState>();
     5462:     Ok(purchase_order_create_core(&state, input).await)
     5463: }
     5464: #[tauri::command]
     5465: async fn purchase_order_list(
     5466:     app: tauri::AppHandle,
     5467: ) -> Result<PosResult<Vec<PurchaseOrder>>, String> {
     5468:     let state = app.state::<DbState>();
     5469:     Ok(purchase_order_list_core(&state).await)
     5470: }
     5471: #[tauri::command]
     5472: async fn debit_note_create(
     5473:     app: tauri::AppHandle,
     5474:     input: NewDebitNote,
     5475: ) -> Result<PosResult<DebitNote>, String> {
     5476:     let state = app.state::<DbState>();
     5477:     Ok(debit_note_create_core(&state, input).await)
     5478: }
     5479: #[tauri::command]
     5480: async fn debit_note_list(app: tauri::AppHandle) -> Result<PosResult<Vec<DebitNote>>, String> {
     5481:     let state = app.state::<DbState>();
     5482:     Ok(debit_note_list_core(&state).await)
     5483: }
     5484: 
4141 5485: #[tauri::command]
4142 5486: async fn stock_in(
4143 5487:     app: tauri::AppHandle,
    ...
4477 5821:             google_drive_restore_cmd,
4478 5822:             insights_summary,
4479 5823:             invoice_list,
4480 5824:             invoice_get,
     5825:             supplier_list,
     5826:             supplier_add,
     5827:             supplier_dues_list,
     5828:             supplier_payment_record,
     5829:             purchase_order_create,
     5830:             purchase_order_list,
     5831:             debit_note_create,
4480 5832:             debit_note_list
4481 5833:         ])
4482 5834:         .run(tauri::generate_context!())
4483 5835:         .expect("error while building tauri application");
    ...
4541 5893:     fn migrations_apply_with_pragmas_and_version_cap() {
4542 5894:         run(async {
4543 5895:             let state = init_db(&temp_db("mig")).await.expect("init_db");
4544 5896:             assert_eq!(MAX_MIGRATION_VERSION, 56);
4545 5897:             let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
4546 5898:                 .fetch_one(&state.pool_snapshot().await)
4547 5899:                 .await
    ...
4557 5909:                 .await
4558 5910:                 .unwrap();
4559 5911:             assert!(version <= MAX_MIGRATION_VERSION);
4560 5912:             assert_eq!(version, 56);
4561 5913:             let tables: Vec<String> = sqlx::query_scalar("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name != '_sqlx_migrations' ORDER BY name")
4562 5914:                 .fetch_all(&state.pool_snapshot().await).await.unwrap();
4563 5915:             assert_eq!(
4564 5916:                 tables,
4565 5917:                 vec![
4566 5918:                     "cart_items",
4567 5919:                     "customers",
     5920:                     "debit_note_items",
     5921:                     "debit_notes",
4568 5922:                     "held_bills",
     5923:                     "idempotency_keys",
4569 5924:                     "invoice_items",
4570 5925:                     "invoices",
4571 5926:                     "khata_ledger",
4572 5927:                     "product_batches",
4573 5928:                     "products",
     5929:                     "purchase_order_items",
     5930:                     "purchase_orders",
4574 5931:                     "stock_ledger",
4575 5932:                     "store_settings",
     5933:                     "supplier_dues_khata",
4575 5934:                     "suppliers"
4576 5935:                 ]
4577 5936:             );
4578 5937:             cleanup(&state).await;
    ...
6773 8132:             assert_eq!(empty, 0);
6774 8133:             let version: i64 = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
6775 8134:                 .fetch_one(&state.pool_snapshot().await).await.unwrap();
6776 8135:             assert_eq!(version, 56);
6777 8136:             cleanup(&state).await;
6778 8137:         });
6779 8138:     }
    ...
7099 8458:             cleanup(&state).await;
7100 8459:         });
7101 8460:     }
     8461: 
     8462:     // ---------- b-06 Khata-Supplier real-boundary :memory: SQLite tests ----------
     8463: 
     8464:     async fn khata_supplier_mem_db() -> DbState {
     8465:         let opts = SqliteConnectOptions::from_str("sqlite::memory:")
     8466:             .expect("memory sqlite opts")
     8467:             .foreign_keys(true);
     8468:         let pool = sqlx::sqlite::SqlitePoolOptions::new()
     8469:             .max_connections(1)
     8470:             .connect_with(opts)
     8471:             .await
     8472:             .expect("connect :memory:");
     8473:         sqlx::migrate!("./migrations")
     8474:             .run(&pool)
     8475:             .await
     8476:             .expect("migrate :memory:");
     8477:         DbState {
     8478:             pool: std::sync::Arc::new(tokio::sync::RwLock::new(pool)),
     8479:             db_path: PathBuf::from(":memory:"),
     8480:         }
     8481:     }
     8482: 
     8483:     async fn khata_supplier_table_counts(pool: &SqlitePool) -> (i64, i64, i64, i64, i64, i64, i64, i64, i64) {
     8484:         let q = |t: &str| {
     8485:             let sql = format!("SELECT COUNT(*) FROM {t}");
     8486:             async move { sqlx::query_scalar::<_, i64>(&sql).fetch_one(pool).await.unwrap() }
     8487:         };
     8488:         (
     8489:             q("suppliers").await,
     8490:             q("supplier_dues_khata").await,
     8491:             q("purchase_orders").await,
     8492:             q("purchase_order_items").await,
     8493:             q("debit_notes").await,
     8494:             q("debit_note_items").await,
     8495:             q("product_batches").await,
     8496:             q("stock_ledger").await,
     8497:             q("idempotency_keys").await,
     8498:         )
     8499:     }
     8500: 
     8501:     #[test]
     8502:     fn khata_supplier_schema_constraints_and_fk_enforced() {
     8503:         run(async {
     8504:             let state = khata_supplier_mem_db().await;
     8505:             let pool = state.pool_snapshot().await;
     8506:             let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys").fetch_one(&pool).await.unwrap();
     8507:             assert_eq!(fk, 1);
     8508: 
     8509:             // CHECK (credit_balance_paise >= 0)
     8510:             let neg_sup = sqlx::query(
     8511:                 "INSERT INTO suppliers (id, name, credit_balance_paise, updated_at, device_id) VALUES ('s1', 'A', -1, '2026-01-01', 'd')"
     8512:             ).execute(&pool).await;
     8513:             assert!(neg_sup.is_err(), "negative credit_balance_paise must fail CHECK");
     8514: 
     8515:             let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Apex Wholesale".into(), phone: Some("9999999999".into()), gstin: None }).await);
     8516:             assert_eq!(sup.credit_balance_paise, 0);
     8517: 
     8518:             // CHECK (amount_paise > 0) and CHECK (kind IN ('charge','payment'))
     8519:             let zero_due = sqlx::query(
     8520:                 "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) VALUES ('d1', ?, 0, 'charge', 'x', '2026-01-01', 'd')"
     8521:             ).bind(&sup.id).execute(&pool).await;
     8522:             assert!(zero_due.is_err(), "zero amount_paise must fail CHECK");
     8523:             let bad_kind = sqlx::query(
     8524:                 "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) VALUES ('d2', ?, 100, 'refund', 'x', '2026-01-01', 'd')"
     8525:             ).bind(&sup.id).execute(&pool).await;
     8526:             assert!(bad_kind.is_err(), "invalid kind must fail CHECK");
     8527: 
     8528:             // CHECK (total_paise = subtotal_paise + gst_paise)
     8529:             let bad_po = sqlx::query(
     8530:                 "INSERT INTO purchase_orders (id, supplier_id, subtotal_paise, gst_paise, total_paise, created_at, device_id) VALUES ('po1', ?, 1000, 180, 1200, '2026-01-01', 'd')"
     8531:             ).bind(&sup.id).execute(&pool).await;
     8532:             assert!(bad_po.is_err(), "mismatched total_paise must fail CHECK");
     8533: 
     8534:             // FK enforcement
     8535:             let bad_fk = sqlx::query(
     8536:                 "INSERT INTO purchase_orders (id, supplier_id, subtotal_paise, gst_paise, total_paise, created_at, device_id) VALUES ('po2', 'nonexistent', 100, 0, 100, '2026-01-01', 'd')"
     8537:             ).execute(&pool).await;
     8538:             assert!(bad_fk.is_err(), "nonexistent supplier FK must fail");
     8539: 
     8540:             // idempotency_keys domain CHECK + composite PK (domain, key)
     8541:             let bad_dom = sqlx::query(
     8542:                 "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) VALUES ('other', 'k1', 'h', 'r1', '2026-01-01')"
     8543:             ).execute(&pool).await;
     8544:             assert!(bad_dom.is_err(), "invalid idempotency domain must fail CHECK");
     8545:             sqlx::query(
     8546:                 "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) VALUES ('purchase_order', 'k1', 'h', 'r1', '2026-01-01')"
     8547:             ).execute(&pool).await.unwrap();
     8548:             let dup_pk = sqlx::query(
     8549:                 "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) VALUES ('purchase_order', 'k1', 'h', 'r2', '2026-01-01')"
     8550:             ).execute(&pool).await;
     8551:             assert!(dup_pk.is_err(), "duplicate (domain, key) must fail PRIMARY KEY");
     8552:         });
     8553:     }
     8554: 
     8555:     #[test]
     8556:     fn khata_supplier_po_atomic_and_dues_and_stock_delta() {
     8557:         run(async {
     8558:             let state = khata_supplier_mem_db().await;
     8559:             let pool = state.pool_snapshot().await;
     8560:             let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Factory A".into(), phone: None, gstin: Some("27AABCU9603R1ZM".into()) }).await);
     8561:             let p_pcs = add_ok(&state, "SUP-PCS", 5000, 1200, 0.0).await;
     8562:             let p_kg = unwrap(product_add_core(&state, NewProduct {
     8563:                 name: "Loose Dal".into(), sku: "SUP-KG".into(), unit: Unit::Kg,
     8564:                 unit_price_paise: 12000, mrp_paise: 13000, gst_rate_bps: 500,
     8565:                 stock_qty: 0.0, low_threshold: 1.0, cost_paise: 10000, barcode: None,
     8566:             }).await);
     8567: 
     8568:             let po = unwrap(purchase_order_create_core(&state, NewPurchaseOrder {
     8569:                 supplier_id: sup.id.clone(),
     8570:                 idempotency_key: Some("po-key-001".into()),
     8571:                 items: vec![
     8572:                     NewPurchaseOrderItem { product_id: p_pcs.id.clone(), batch_id: None, qty: 10.0, cost_price_paise: 2500, gst_rate_bps: 1200 },
     8573:                     NewPurchaseOrderItem { product_id: p_kg.id.clone(), batch_id: None, qty: 2.5, cost_price_paise: 10000, gst_rate_bps: 500 },
     8574:                 ],
     8575:             }).await);
     8576: 
     8577:             // Item 1: 10 * 2500 = 25000, gst 12% = 3000
     8578:             // Item 2: 2.5 * 10000 = 25000, gst 5% = 1250
     8579:             assert_eq!(po.subtotal_paise, 50000);
     8580:             assert_eq!(po.gst_paise, 4250);
     8581:             assert_eq!(po.total_paise, 54250);
     8582: 
     8583:             let suppliers = unwrap(supplier_list_core(&state).await);
     8584:             assert_eq!(suppliers.len(), 1);
     8585:             assert_eq!(suppliers[0].credit_balance_paise, 54250);
     8586: 
     8587:             let dues = unwrap(supplier_dues_list_core(&state, sup.id.clone()).await);
     8588:             assert_eq!(dues.len(), 1);
     8589:             assert_eq!(dues[0].kind, "charge");
     8590:             assert_eq!(dues[0].amount_paise, 54250);
     8591: 
     8592:             let ledger_sum_pcs: f64 = sqlx::query_scalar("SELECT SUM(delta_qty) FROM stock_ledger WHERE product_id = ? AND kind = 'purchase'")
     8593:                 .bind(&p_pcs.id).fetch_one(&pool).await.unwrap();
     8594:             let batch_pcs: (f64, f64) = sqlx::query_as("SELECT qty_remaining, qty_received FROM product_batches WHERE product_id = ?")
     8595:                 .bind(&p_pcs.id).fetch_one(&pool).await.unwrap();
     8596:             assert_eq!(ledger_sum_pcs, 10.0);
     8597:             assert_eq!(batch_pcs.0, 10.0);
     8598:             assert!(batch_pcs.0 <= batch_pcs.1);
     8599: 
     8600:             let batch_kg: (f64, f64) = sqlx::query_as("SELECT qty_remaining, qty_received FROM product_batches WHERE product_id = ?")
     8601:                 .bind(&p_kg.id).fetch_one(&pool).await.unwrap();
     8602:             assert_eq!(batch_kg.0, 2.5);
     8603:             assert!(batch_kg.0 <= batch_kg.1);
     8604: 
     8605:             let pos = unwrap(purchase_order_list_core(&state).await);
     8606:             assert_eq!(pos.len(), 1);
     8607:             assert_eq!(pos[0].id, po.id);
     8608:         });
     8609:     }
     8610: 
     8611:     #[test]
     8612:     fn khata_supplier_po_validation_bounds_and_rollback() {
     8613:         run(async {
     8614:             let state = khata_supplier_mem_db().await;
     8615:             let pool = state.pool_snapshot().await;
     8616:             let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Factory B".into(), phone: None, gstin: None }).await);
     8617:             let p = add_ok(&state, "SUP-VAL", 2000, 500, 0.0).await;
     8618:             let before = khata_supplier_table_counts(&pool).await;
     8619: 
     8620:             // 0 qty
     8621:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8622:                 supplier_id: sup.id.clone(), idempotency_key: None,
     8623:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 0.0, cost_price_paise: 100, gst_rate_bps: 0 }],
     8624:             }).await;
     8625:             assert_eq!(errcode(&r), PosApiErrorCode::InvalidQty);
     8626: 
     8627:             // fractional qty for pcs
     8628:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8629:                 supplier_id: sup.id.clone(), idempotency_key: None,
     8630:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.5, cost_price_paise: 100, gst_rate_bps: 0 }],
     8631:             }).await;
     8632:             assert_eq!(errcode(&r), PosApiErrorCode::InvalidQty);
     8633: 
     8634:             // > max_qty (1_000_000)
     8635:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8636:                 supplier_id: sup.id.clone(), idempotency_key: None,
     8637:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1_000_001.0, cost_price_paise: 100, gst_rate_bps: 0 }],
     8638:             }).await;
     8639:             assert_eq!(errcode(&r), PosApiErrorCode::InvalidQty);
     8640: 
     8641:             // invalid gst_rate_bps
     8642:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8643:                 supplier_id: sup.id.clone(), idempotency_key: None,
     8644:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 2.0, cost_price_paise: 100, gst_rate_bps: 700 }],
     8645:             }).await;
     8646:             assert_eq!(errcode(&r), PosApiErrorCode::InvalidGstRate);
     8647: 
     8648:             // negative cost_price_paise
     8649:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8650:                 supplier_id: sup.id.clone(), idempotency_key: None,
     8651:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 2.0, cost_price_paise: -10, gst_rate_bps: 0 }],
     8652:             }).await;
     8653:             assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
     8654: 
     8655:             // empty items & 501 items
     8656:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8657:                 supplier_id: sup.id.clone(), idempotency_key: None, items: vec![],
     8658:             }).await;
     8659:             assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
     8660: 
     8661:             let too_many = (0..501).map(|_| NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.0, cost_price_paise: 100, gst_rate_bps: 0 }).collect();
     8662:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8663:                 supplier_id: sup.id.clone(), idempotency_key: None, items: too_many,
     8664:             }).await;
     8665:             assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
     8666: 
     8667:             // idempotency_key length bounds (0 and 129)
     8668:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8669:                 supplier_id: sup.id.clone(), idempotency_key: Some("".into()),
     8670:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.0, cost_price_paise: 100, gst_rate_bps: 0 }],
     8671:             }).await;
     8672:             assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
     8673:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8674:                 supplier_id: sup.id.clone(), idempotency_key: Some("k".repeat(129)),
     8675:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.0, cost_price_paise: 100, gst_rate_bps: 0 }],
     8676:             }).await;
     8677:             assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
     8678: 
     8679:             // valid 1st item + invalid 2nd item => full rollback (0 delta across all 9 tables)
     8680:             let r = purchase_order_create_core(&state, NewPurchaseOrder {
     8681:                 supplier_id: sup.id.clone(), idempotency_key: Some("rollback-key".into()),
     8682:                 items: vec![
     8683:                     NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 5.0, cost_price_paise: 1000, gst_rate_bps: 0 },
     8684:                     NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: Some("missing-batch".into()), qty: 1.0, cost_price_paise: 1000, gst_rate_bps: 0 },
     8685:                 ],
     8686:             }).await;
     8687:             assert_eq!(errcode(&r), PosApiErrorCode::NotFound);
     8688: 
     8689:             let after = khata_supplier_table_counts(&pool).await;
     8690:             assert_eq!(before, after, "rollback must produce 0 delta across all 9 tables");
     8691:         });
     8692:     }
     8693: 
     8694:     #[test]
     8695:     fn khata_supplier_payment_overpayment_rejected() {
     8696:         run(async {
     8697:             let state = khata_supplier_mem_db().await;
     8698:             let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Factory Pay".into(), phone: None, gstin: None }).await);
     8699:             let p = add_ok(&state, "SUP-PAY", 1000, 0, 0.0).await;
     8700:             let po = unwrap(purchase_order_create_core(&state, NewPurchaseOrder {
     8701:                 supplier_id: sup.id.clone(), idempotency_key: None,
     8702:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 5.0, cost_price_paise: 2000, gst_rate_bps: 0 }],
     8703:             }).await);
     8704:             assert_eq!(po.total_paise, 10000);
     8705: 
     8706:             // 0 and negative rejected
     8707:             assert_eq!(errcode(&supplier_payment_record_core(&state, sup.id.clone(), 0, None).await), PosApiErrorCode::InvalidAmount);
     8708:             assert_eq!(errcode(&supplier_payment_record_core(&state, sup.id.clone(), -500, None).await), PosApiErrorCode::InvalidAmount);
     8709: 
     8710:             // Overpayment rejected
     8711:             assert_eq!(errcode(&supplier_payment_record_core(&state, sup.id.clone(), 10001, None).await), PosApiErrorCode::InsufficientDues);
     8712:             let s1 = unwrap(supplier_list_core(&state).await);
     8713:             assert_eq!(s1[0].credit_balance_paise, 10000);
     8714: 
     8715:             // Partial payment
     8716:             let pay1 = unwrap(supplier_payment_record_core(&state, sup.id.clone(), 4000, Some("NEFT".into())).await);
     8717:             assert_eq!(pay1.amount_paise, 4000);
     8718:             assert_eq!(pay1.kind, "payment");
     8719:             let s2 = unwrap(supplier_list_core(&state).await);
     8720:             assert_eq!(s2[0].credit_balance_paise, 6000);
     8721: 
     8722:             // Exact payoff
     8723:             let _ = unwrap(supplier_payment_record_core(&state, sup.id.clone(), 6000, None).await);
     8724:             let s3 = unwrap(supplier_list_core(&state).await);
     8725:             assert_eq!(s3[0].credit_balance_paise, 0);
     8726: 
     8727:             // Further payment rejected
     8728:             assert_eq!(errcode(&supplier_payment_record_core(&state, sup.id.clone(), 1, None).await), PosApiErrorCode::InsufficientDues);
     8729:         });
     8730:     }
     8731: 
     8732:     #[test]
     8733:     fn khata_supplier_debit_note_atomic_overreturn_and_overdues() {
     8734:         run(async {
     8735:             let state = khata_supplier_mem_db().await;
     8736:             let pool = state.pool_snapshot().await;
     8737:             let sup1 = unwrap(supplier_add_core(&state, NewSupplier { name: "Sup1".into(), phone: None, gstin: None }).await);
     8738:             let sup2 = unwrap(supplier_add_core(&state, NewSupplier { name: "Sup2".into(), phone: None, gstin: None }).await);
     8739:             let p = add_ok(&state, "SUP-DN", 5000, 1800, 0.0).await;
     8740: 
     8741:             let po = unwrap(purchase_order_create_core(&state, NewPurchaseOrder {
     8742:                 supplier_id: sup1.id.clone(), idempotency_key: None,
     8743:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 10.0, cost_price_paise: 1000, gst_rate_bps: 1800 }],
     8744:             }).await);
     8745:             assert_eq!(po.total_paise, 11800);
     8746:             let batch_id: String = sqlx::query_scalar("SELECT id FROM product_batches WHERE product_id = ?")
     8747:                 .bind(&p.id).fetch_one(&pool).await.unwrap();
     8748: 
     8749:             // Wrong supplier PO reference => NotFound
     8750:             let bad_po = debit_note_create_core(&state, NewDebitNote {
     8751:                 supplier_id: sup2.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
     8752:                 items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 1.0, cost_price_paise: 1000, gst_rate_bps: 1800 }],
     8753:             }).await;
     8754:             assert_eq!(errcode(&bad_po), PosApiErrorCode::NotFound);
     8755: 
     8756:             let before = khata_supplier_table_counts(&pool).await;
     8757:             // Over-return single line (11 > 10)
     8758:             let r1 = debit_note_create_core(&state, NewDebitNote {
     8759:                 supplier_id: sup1.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
     8760:                 items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 11.0, cost_price_paise: 1000, gst_rate_bps: 1800 }],
     8761:             }).await;
     8762:             assert_eq!(errcode(&r1), PosApiErrorCode::InsufficientStock);
     8763: 
     8764:             // Over-return split across two lines referencing same batch (6 + 5 = 11 > 10)
     8765:             let r2 = debit_note_create_core(&state, NewDebitNote {
     8766:                 supplier_id: sup1.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
     8767:                 items: vec![
     8768:                     NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 6.0, cost_price_paise: 1000, gst_rate_bps: 1800 },
     8769:                     NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 5.0, cost_price_paise: 1000, gst_rate_bps: 1800 },
     8770:                 ],
     8771:             }).await;
     8772:             assert_eq!(errcode(&r2), PosApiErrorCode::InsufficientStock);
     8773: 
     8774:             // Exceeds supplier dues (return cost 2000 * 10 = 20000 > 11800)
     8775:             let r3 = debit_note_create_core(&state, NewDebitNote {
     8776:                 supplier_id: sup1.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
     8777:                 items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 10.0, cost_price_paise: 2000, gst_rate_bps: 0 }],
     8778:             }).await;
     8779:             assert_eq!(errcode(&r3), PosApiErrorCode::InsufficientDues);
     8780:             assert_eq!(before, khata_supplier_table_counts(&pool).await);
     8781: 
     8782:             // Valid debit note for 3 faulty items
     8783:             let dn = unwrap(debit_note_create_core(&state, NewDebitNote {
     8784:                 supplier_id: sup1.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: Some("dn-001".into()),
     8785:                 items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 3.0, cost_price_paise: 1000, gst_rate_bps: 1800 }],
     8786:             }).await);
     8787:             assert_eq!(dn.subtotal_paise, 3000);
     8788:             assert_eq!(dn.gst_paise, 540);
     8789:             assert_eq!(dn.total_paise, 3540);
     8790: 
     8791:             let bal: i64 = sqlx::query_scalar("SELECT credit_balance_paise FROM suppliers WHERE id = ?")
     8792:                 .bind(&sup1.id).fetch_one(&pool).await.unwrap();
     8793:             assert_eq!(bal, 11800 - 3540);
     8794:             let rem: f64 = sqlx::query_scalar("SELECT qty_remaining FROM product_batches WHERE id = ?")
     8795:                 .bind(&batch_id).fetch_one(&pool).await.unwrap();
     8796:             assert_eq!(rem, 7.0);
     8797:             let net_ledger: f64 = sqlx::query_scalar("SELECT SUM(delta_qty) FROM stock_ledger WHERE product_id = ?")
     8798:                 .bind(&p.id).fetch_one(&pool).await.unwrap();
     8799:             assert_eq!(net_ledger, 7.0);
     8800: 
     8801:             let dns = unwrap(debit_note_list_core(&state).await);
     8802:             assert_eq!(dns.len(), 1);
     8803:             assert_eq!(dns[0].id, dn.id);
     8804:         });
     8805:     }
     8806: 
     8807:     #[test]
     8808:     fn khata_supplier_idempotency_replay_and_conflict() {
     8809:         run(async {
     8810:             let state = khata_supplier_mem_db().await;
     8811:             let pool = state.pool_snapshot().await;
     8812:             let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Sup Idemp".into(), phone: None, gstin: None }).await);
     8813:             let p = add_ok(&state, "SUP-IDM", 1000, 0, 0.0).await;
     8814: 
     8815:             let req = NewPurchaseOrder {
     8816:                 supplier_id: sup.id.clone(),
     8817:                 idempotency_key: Some("shared-key".into()),
     8818:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 4.0, cost_price_paise: 1000, gst_rate_bps: 0 }],
     8819:             };
     8820:             let po1 = unwrap(purchase_order_create_core(&state, req.clone()).await);
     8821:             let po2 = unwrap(purchase_order_create_core(&state, req).await);
     8822:             assert_eq!(po1.id, po2.id);
     8823:             let po_count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM purchase_orders").fetch_one(&pool).await.unwrap();
     8824:             assert_eq!(po_count, 1);
     8825: 
     8826:             let diff_po = NewPurchaseOrder {
     8827:                 supplier_id: sup.id.clone(),
     8828:                 idempotency_key: Some("shared-key".into()),
     8829:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 5.0, cost_price_paise: 1000, gst_rate_bps: 0 }],
     8830:             };
     8831:             assert_eq!(errcode(&purchase_order_create_core(&state, diff_po).await), PosApiErrorCode::IdempotencyConflict);
     8832: 
     8833:             // Same key string works independently in debit_note domain
     8834:             let batch_id: String = sqlx::query_scalar("SELECT id FROM product_batches WHERE product_id = ?")
     8835:                 .bind(&p.id).fetch_one(&pool).await.unwrap();
     8836:             let dn_req = NewDebitNote {
     8837:                 supplier_id: sup.id.clone(),
     8838:                 purchase_order_id: Some(po1.id.clone()),
     8839:                 idempotency_key: Some("shared-key".into()),
     8840:                 items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 1.0, cost_price_paise: 1000, gst_rate_bps: 0 }],
     8841:             };
     8842:             let dn1 = unwrap(debit_note_create_core(&state, dn_req.clone()).await);
     8843:             let dn2 = unwrap(debit_note_create_core(&state, dn_req).await);
     8844:             assert_eq!(dn1.id, dn2.id);
     8845: 
     8846:             let diff_dn = NewDebitNote {
     8847:                 supplier_id: sup.id.clone(),
     8848:                 purchase_order_id: Some(po1.id.clone()),
     8849:                 idempotency_key: Some("shared-key".into()),
     8850:                 items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id, qty: 2.0, cost_price_paise: 1000, gst_rate_bps: 0 }],
     8851:             };
     8852:             assert_eq!(errcode(&debit_note_create_core(&state, diff_dn).await), PosApiErrorCode::IdempotencyConflict);
     8853:             let bal: i64 = sqlx::query_scalar("SELECT credit_balance_paise FROM suppliers WHERE id = ?")
     8854:                 .bind(&sup.id).fetch_one(&pool).await.unwrap();
     8855:             assert_eq!(bal, 3000);
     8856:         });
     8857:     }
     8858: 
     8859:     #[test]
     8860:     fn khata_supplier_max_batches_per_product_enforced() {
     8861:         run(async {
     8862:             let state = khata_supplier_mem_db().await;
     8863:             let pool = state.pool_snapshot().await;
     8864:             let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Sup Batch".into(), phone: None, gstin: None }).await);
     8865:             let p = add_ok(&state, "SUP-MAXB", 1000, 0, 0.0).await;
     8866:             let mut last_batch_id = String::new();
     8867:             for i in 1..=MAX_BATCHES_PER_PRODUCT {
     8868:                 let bid = new_id();
     8869:                 sqlx::query(
     8870:                     "INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) \
     8871:                      VALUES (?, ?, ?, 500, 1.0, 1.0, NULL, '2026-01-01')"
     8872:                 )
     8873:                 .bind(&bid).bind(&p.id).bind(generate_batch_code(&p.sku, i as u32))
     8874:                 .execute(&pool).await.unwrap();
     8875:                 last_batch_id = bid;
     8876:             }
     8877:             let before = khata_supplier_table_counts(&pool).await;
     8878:             let over = purchase_order_create_core(&state, NewPurchaseOrder {
     8879:                 supplier_id: sup.id.clone(), idempotency_key: None,
     8880:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.0, cost_price_paise: 500, gst_rate_bps: 0 }],
     8881:             }).await;
     8882:             assert_eq!(errcode(&over), PosApiErrorCode::InvalidAmount);
     8883:             assert_eq!(before, khata_supplier_table_counts(&pool).await);
     8884: 
     8885:             // Adding to an existing batch still succeeds
     8886:             let ok_existing = unwrap(purchase_order_create_core(&state, NewPurchaseOrder {
     8887:                 supplier_id: sup.id.clone(), idempotency_key: None,
     8888:                 items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: Some(last_batch_id), qty: 2.0, cost_price_paise: 500, gst_rate_bps: 0 }],
     8889:             }).await);
     8890:             assert_eq!(ok_existing.total_paise, 1000);
     8891:         });
     8892:     }
7102 8893: }
## khata_supplier tests
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.33s
     Running unittests src/lib.rs (target/debug/build/app/a6feda2480854e7b/out/app_lib-a6feda2480854e7b)

running 7 tests
test tests::khata_supplier_payment_overpayment_rejected ... ok
test tests::khata_supplier_idempotency_replay_and_conflict ... ok
test tests::khata_supplier_debit_note_atomic_overreturn_and_overdues ... ok
test tests::khata_supplier_po_atomic_and_dues_and_stock_delta ... ok
test tests::khata_supplier_po_validation_bounds_and_rollback ... ok
test tests::khata_supplier_schema_constraints_and_fk_enforced ... ok
test tests::khata_supplier_max_batches_per_product_enforced ... ok

test result: ok. 7 passed; 0 failed; 0 ignored; 0 measured; 49 filtered out; finished in 0.09s

exit=0
## just check
cd apps/pos && npx tsc --noEmit
npm notice run npx
npm notice run 'tsc' --noEmit
cd apps/pos/src-tauri && cargo check
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.34s
exit=0
## just verify
cd apps/pos && npx tsc --noEmit
npm notice run npx
npm notice run 'tsc' --noEmit
cd apps/pos/src-tauri && cargo check
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.26s
cd apps/pos && VITE_POS_MODE=mock npx playwright test
npm notice run npx
npm notice run 'playwright' test

Running 144 tests using 2 workers

  ✓    2 [mobile-390x844] › tests/b03.spec.ts:22:1 › generateSku canonical table (2.2s)
  ✓    1 [mobile-390x844] › tests/b031.spec.ts:19:1 › parseImportInput: fences, prose, trailing commas, string numbers (2.3s)
  ✓    4 [mobile-390x844] › tests/b031.spec.ts:30:1 › parseImportInput: empty price is NaN-invalid (CSV Milk,,10,5 and JSON price "") (2.2s)
  ✓    3 [mobile-390x844] › tests/b03.spec.ts:34:1 › generateSku/generateBatchCode property: formats hold for arbitrary seqs (2.8s)
  ✓    5 [mobile-390x844] › tests/b031.spec.ts:45:1 › parseImportInput: >1000 rows and >500k chars rejected as invalid_amount (2.3s)
  ✓    6 [mobile-390x844] › tests/b03.spec.ts:47:1 › MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU (2.6s)
  ✓    7 [mobile-390x844] › tests/b031.spec.ts:61:1 › parseImportInput: CSV fallback + empty/unparseable are invalid_amount (2.6s)
  ✓    8 [mobile-390x844] › tests/b03.spec.ts:72:1 › MockPosApi: factory barcode FIFO deduction across batches (2.6s)
  ✓    9 [mobile-390x844] › tests/b031.spec.ts:77:1 › MockPosApi: barcode normalization + duplicate barcodes + roundOff bound (2.2s)
  ✓   10 [mobile-390x844] › tests/b03.spec.ts:122:1 › MockPosApi: bulk import row errors, settings bounds, image bounds (2.1s)
  ✓   11 [mobile-390x844] › tests/b031.spec.ts:120:1 › autocomplete: no Results heading, max 4 rows, footer, Escape dismisses (2.4s)
  ✓   12 [mobile-390x844] › tests/b03.spec.ts:173:1 › bounds overflow: 101st batch and 1001 import rows return typed errors (2.3s)
  ✓   13 [mobile-390x844] › tests/b031.spec.ts:131:1 › autocomplete add is 1-tap and clears search for the next item (2.6s)
  ✓   14 [mobile-390x844] › tests/b03.spec.ts:229:1 › store settings sheet: live UPI badge, save updates top bar (3.0s)
  ✓   15 [mobile-390x844] › tests/b031.spec.ts:138:1 › roundOff: ₹0.50 accepted with signed display, ₹1.00 rejected (3.9s)
  ✓   16 [mobile-390x844] › tests/b03.spec.ts:242:1 › UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup (6.4s)
  ✓   17 [mobile-390x844] › tests/b031.spec.ts:154:1 › negative round-off -0.50 shows signed Round-off -₹0.50 in sheet and receipt (3.6s)
  ✓   19 [mobile-390x844] › tests/b031.spec.ts:167:1 › backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0) (2.3s)
  ✓   20 [mobile-390x844] › tests/b031.spec.ts:196:1 › checkout success auto-scrolls and focuses receipt heading (3.2s)
  ✓   18 [mobile-390x844] › tests/b03.spec.ts:265:1 › WhatsApp PNG receipt: download + wa.me popup, New Bill resets (7.9s)
  ✓   21 [mobile-390x844] › tests/b031.spec.ts:206:1 › import result resets when import text is edited after a successful import (3.5s)
  ✓   22 [mobile-390x844] › tests/b03.spec.ts:286:1 › batch QR scan via bill search adds the batch product (2.3s)
  ✓   23 [mobile-390x844] › tests/b031.spec.ts:221:1 › Cancel buttons on Add Product and Bulk Import sheets (4.7s)
  ✓   24 [mobile-390x844] › tests/b03.spec.ts:292:1 › stock: product photo upload via canvas, details shows batches + QR label (5.2s)
  ✓   25 [mobile-390x844] › tests/b031.spec.ts:234:1 › bottom nav: 4 tabs equal flex widths, labels never truncated (2.3s)
  ✓   27 [mobile-390x844] › tests/b04.spec.ts:16:1 › b04 Mock: hardware defaults, validation, printer_not_configured, mock printers (2.0s)
  ✓   26 [mobile-390x844] › tests/b03.spec.ts:321:1 › stock: bulk JSON import with live validation and atomic row errors (4.0s)
  ✓   28 [mobile-390x844] › tests/b04.spec.ts:53:1 › b04 Mock: resolveScanCode duplicate barcode -> variant with unit; empty -> not_found error (2.0s)
  ✓   29 [mobile-390x844] › tests/b05.spec.ts:25:1 › b05 Mock: round-off modes customer/shop/off + settings persistence + invalid mode (2.1s)
  ✓   31 [mobile-390x844] › tests/b05.spec.ts:55:1 › b05 Mock: backup/preview/restore, GST+Khata reports, insights summary, Google Drive (1.9s)
  ✓   30 [mobile-390x844] › tests/b04.spec.ts:87:1 › settings: Counter Hardware card, printer list, Save & Test Print, auto-print toggle (3.8s)
  ✓   33 [mobile-390x844] › tests/b04.spec.ts:100:1 › settings: desktop HID scanner test captures rapid burst (desktop only) (2.6s)
  ✓   32 [mobile-390x844] › tests/b05.spec.ts:127:1 › b05 UI: History nav, checkout invoice in history, reprint feedback (3.8s)
  -   34 [mobile-390x844] › tests/b04.spec.ts:118:1 › settings: HID burst over 128 chars is discarded (bounded buffer)
  ✓   35 [mobile-390x844] › tests/b05.spec.ts:142:1 › b05 UI: cart stock warning badge is non-blocking; fractional kg qty edit (4.2s)
  ✓   36 [mobile-390x844] › tests/b04.spec.ts:141:1 › variant sheet: duplicate barcode scan offers variants with unit, tap adds to cart (4.9s)
  ✓   37 [mobile-390x844] › tests/b05.spec.ts:158:1 › b05 UI: Account drawer sections, Drive connect, backup, reports, insights discount card (3.3s)
  -   38 [mobile-390x844] › tests/b04.spec.ts:173:1 › desktop HID burst on BillScreen adds to cart; ignored while Settings/Checkout open
  -   40 [mobile-390x844] › tests/b04.spec.ts:196:1 › desktop HID burst ignored while Variant sheet open
  ✓   41 [mobile-390x844] › tests/bridge.spec.ts:4:1 › TauriPosApi maps all PosApi methods to command names and IPC payloads (20ms)
  ✓   39 [mobile-390x844] › tests/b05.spec.ts:184:1 › b05 UI: checkout round-off pill switches Customer-Favored default (2.9s)
  ✓   42 [mobile-390x844] › tests/pos.spec.ts:15:1 › checkout cash shows 58mm receipt with CGST/SGST (3.0s)
  ✓   43 [mobile-390x844] › tests/b05.spec.ts:194:1 › b05 UI: History Share on WhatsApp copies invoice summary (mock fallback) (3.5s)
  ✓   44 [mobile-390x844] › tests/pos.spec.ts:23:1 › held-bill switching: hold then recall restores cart (2.7s)
  ✓   45 [mobile-390x844] › tests/b05.spec.ts:216:1 › b05 UI: Inventory header and Add/Import buttons not clipped at 360x800 (2.6s)
  ✓   47 [mobile-390x844] › tests/b05.spec.ts:238:1 › b05 UI: Khata customer names not truncated at 360x800 (2.3s)
  ✓   48 [mobile-390x844] › tests/property.spec.ts:37:1 › locked paise formulas hold for arbitrary carts (999ms)
  ✓   49 [mobile-390x844] › tests/property.spec.ts:76:1 › MockPosApi checkout invariants hold for arbitrary valid sales (173ms)
  ✓   50 [mobile-390x844] › tests/property.spec.ts:117:1 › MockPosApi rejects invalid paise and empty-cart checkout without throwing (3ms)
  ✓   51 [mobile-390x844] › tests/property.spec.ts:130:1 › qty rules: pcs rejects fractional, kg/g/ltr accept fractional (fast-check) (126ms)
  ✓   52 [mobile-390x844] › tests/property.spec.ts:169:1 › unitPricePaise > mrpPaise rejected on addProduct and updateProduct (fast-check) (70ms)
  ✓   53 [mobile-390x844] › tests/property.spec.ts:204:1 › signed roundOffPaise accepted (negative/zero/positive), discountPaise < 0 rejected (fast-check) (106ms)
  ✓   54 [mobile-390x844] › tests/property.spec.ts:248:1 › max_held_bills = 3: 4th hold returns max_held_bills (7ms)
  ✓   55 [mobile-390x844] › tests/property.spec.ts:268:1 › max_cart_items = 200: 201st distinct line returns max_cart_items (234ms)
  ✓   46 [mobile-390x844] › tests/pos.spec.ts:32:1 › khata credit checkout then partial repayment reduces balance (5.9s)
  ✓   56 [mobile-390x844] › tests/property.spec.ts:295:1 › max_invoices = 1000: FIFO evicts oldest, counter billing never blocks (3.0s)
  ✓   58 [mobile-390x844] › tests/property.spec.ts:325:1 › max_products = 10000: addProduct at cap returns max_products (48ms)
  ✓   59 [mobile-390x844] › tests/property.spec.ts:363:1 › invalid_gst_rate on addProduct and updateProduct (bounded fast-check) (52ms)
  ✓   60 [mobile-390x844] › tests/property.spec.ts:383:1 › invalid_payment_mode, customer_required, and credit not_found at checkout (41ms)
  ✓   61 [mobile-390x844] › tests/property.spec.ts:411:1 › not_found for unknown productId/customerId across the API (bounded fast-check) (110ms)
  ✓   62 [mobile-390x844] › tests/property.spec.ts:435:1 › holdBill on an empty cart returns empty_cart (2ms)
  ✓   63 [mobile-390x844] › tests/property.spec.ts:442:1 › oversell: checkout with qty > stockQty succeeds, stock may go negative (fast-check) (54ms)
  ✓   64 [mobile-390x844] › tests/property.spec.ts:462:1 › recordPayment above credit balance leaves advance credit (negative balance) (fast-check) (38ms)
  ✓   65 [mobile-390x844] › tests/property.spec.ts:480:1 › paise rejection: NaN, Infinity, and non-integer floats are not safe integers (118ms)
  ✓   66 [mobile-390x844] › tests/smoke.spec.ts:3:1 › app boots in mock mode (1.1s)
  ✓   57 [mobile-390x844] › tests/pos.spec.ts:53:1 › restock updates inventory and insights reflect a sale (5.4s)
  ✓   67 [desktop-1280x800] › tests/b03.spec.ts:22:1 › generateSku canonical table (1.8s)
  ✓   68 [mobile-390x844] › tests/pos.spec.ts:72:1 › insights renders — for a zero-velocity (daysLeft null) product (2.5s)
  ✓   69 [desktop-1280x800] › tests/b03.spec.ts:34:1 › generateSku/generateBatchCode property: formats hold for arbitrary seqs (2.4s)
  ✓   71 [desktop-1280x800] › tests/b03.spec.ts:47:1 › MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU (1.7s)
  ✓   70 [mobile-390x844] › tests/pos.spec.ts:78:1 › UI shows inline feedback when recordPayment returns invalid_amount (2.8s)
  ✓   72 [desktop-1280x800] › tests/b03.spec.ts:72:1 › MockPosApi: factory barcode FIFO deduction across batches (1.8s)
  ✓   74 [desktop-1280x800] › tests/b03.spec.ts:122:1 › MockPosApi: bulk import row errors, settings bounds, image bounds (1.9s)
  ✓   73 [mobile-390x844] › tests/pos.spec.ts:86:1 › UI shows inline feedback when holdBill returns max_held_bills (4.9s)
  ✓   75 [desktop-1280x800] › tests/b03.spec.ts:173:1 › bounds overflow: 101st batch and 1001 import rows return typed errors (2.6s)
  ✓   77 [desktop-1280x800] › tests/b03.spec.ts:229:1 › store settings sheet: live UPI badge, save updates top bar (3.3s)
  ✓   76 [mobile-390x844] › tests/pos.spec.ts:97:1 › tap targets >=44px, sticky checkout bar, and responsive layout across screens (5.6s)
  ✓   79 [mobile-390x844] › tests/pos.spec.ts:146:1 › UPI checkout with discount and round-off shows adjusted receipt total (3.6s)
  ✓   78 [desktop-1280x800] › tests/b03.spec.ts:242:1 › UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup (6.2s)
  ✓   80 [mobile-390x844] › tests/pos.spec.ts:159:1 › Add/Edit Product UI flows create and rename a product (4.9s)
  ✓   81 [desktop-1280x800] › tests/b03.spec.ts:265:1 › WhatsApp PNG receipt: download + wa.me popup, New Bill resets (5.7s)
  ✓   82 [desktop-1280x800] › tests/b031.spec.ts:19:1 › parseImportInput: fences, prose, trailing commas, string numbers (1.8s)
  ✓   84 [desktop-1280x800] › tests/b031.spec.ts:30:1 › parseImportInput: empty price is NaN-invalid (CSV Milk,,10,5 and JSON price "") (2.2s)
  ✓   83 [desktop-1280x800] › tests/b03.spec.ts:286:1 › batch QR scan via bill search adds the batch product (2.5s)
  ✓   85 [desktop-1280x800] › tests/b031.spec.ts:45:1 › parseImportInput: >1000 rows and >500k chars rejected as invalid_amount (2.5s)
  ✓   87 [desktop-1280x800] › tests/b031.spec.ts:61:1 › parseImportInput: CSV fallback + empty/unparseable are invalid_amount (2.0s)
  ✓   86 [desktop-1280x800] › tests/b03.spec.ts:292:1 › stock: product photo upload via canvas, details shows batches + QR label (6.0s)
  ✓   88 [desktop-1280x800] › tests/b031.spec.ts:77:1 › MockPosApi: barcode normalization + duplicate barcodes + roundOff bound (2.2s)
  ✓   90 [desktop-1280x800] › tests/b031.spec.ts:120:1 › autocomplete: no Results heading, max 4 rows, footer, Escape dismisses (2.1s)
  ✓   89 [desktop-1280x800] › tests/b03.spec.ts:321:1 › stock: bulk JSON import with live validation and atomic row errors (4.3s)
  ✓   91 [desktop-1280x800] › tests/b031.spec.ts:131:1 › autocomplete add is 1-tap and clears search for the next item (2.7s)
  ✓   92 [desktop-1280x800] › tests/b04.spec.ts:16:1 › b04 Mock: hardware defaults, validation, printer_not_configured, mock printers (2.3s)
  ✓   94 [desktop-1280x800] › tests/b04.spec.ts:53:1 › b04 Mock: resolveScanCode duplicate barcode -> variant with unit; empty -> not_found error (2.0s)
  ✓   93 [desktop-1280x800] › tests/b031.spec.ts:138:1 › roundOff: ₹0.50 accepted with signed display, ₹1.00 rejected (4.2s)
  ✓   95 [desktop-1280x800] › tests/b04.spec.ts:87:1 › settings: Counter Hardware card, printer list, Save & Test Print, auto-print toggle (3.8s)
  ✓   96 [desktop-1280x800] › tests/b031.spec.ts:154:1 › negative round-off -0.50 shows signed Round-off -₹0.50 in sheet and receipt (3.7s)
  ✓   98 [desktop-1280x800] › tests/b031.spec.ts:167:1 › backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0) (2.1s)
  ✓   97 [desktop-1280x800] › tests/b04.spec.ts:100:1 › settings: desktop HID scanner test captures rapid burst (desktop only) (3.0s)
  ✓  100 [desktop-1280x800] › tests/b04.spec.ts:118:1 › settings: HID burst over 128 chars is discarded (bounded buffer) (2.9s)
  ✓   99 [desktop-1280x800] › tests/b031.spec.ts:196:1 › checkout success auto-scrolls and focuses receipt heading (3.9s)
  ✓  102 [desktop-1280x800] › tests/b031.spec.ts:206:1 › import result resets when import text is edited after a successful import (3.8s)
  ✓  101 [desktop-1280x800] › tests/b04.spec.ts:141:1 › variant sheet: duplicate barcode scan offers variants with unit, tap adds to cart (5.3s)
  ✓  104 [desktop-1280x800] › tests/b04.spec.ts:173:1 › desktop HID burst on BillScreen adds to cart; ignored while Settings/Checkout open (3.9s)
  ✓  103 [desktop-1280x800] › tests/b031.spec.ts:221:1 › Cancel buttons on Add Product and Bulk Import sheets (4.8s)
  ✓  106 [desktop-1280x800] › tests/b031.spec.ts:234:1 › bottom nav: 4 tabs equal flex widths, labels never truncated (2.7s)
  ✓  107 [desktop-1280x800] › tests/b05.spec.ts:25:1 › b05 Mock: round-off modes customer/shop/off + settings persistence + invalid mode (2.5s)
  ✓  105 [desktop-1280x800] › tests/b04.spec.ts:196:1 › desktop HID burst ignored while Variant sheet open (6.4s)
  ✓  109 [desktop-1280x800] › tests/bridge.spec.ts:4:1 › TauriPosApi maps all PosApi methods to command names and IPC payloads (9ms)
  ✓  108 [desktop-1280x800] › tests/b05.spec.ts:55:1 › b05 Mock: backup/preview/restore, GST+Khata reports, insights summary, Google Drive (2.3s)
  ✓  110 [desktop-1280x800] › tests/pos.spec.ts:15:1 › checkout cash shows 58mm receipt with CGST/SGST (3.5s)
  ✓  111 [desktop-1280x800] › tests/b05.spec.ts:127:1 › b05 UI: History nav, checkout invoice in history, reprint feedback (3.9s)
  ✓  112 [desktop-1280x800] › tests/pos.spec.ts:23:1 › held-bill switching: hold then recall restores cart (3.2s)
  ✓  113 [desktop-1280x800] › tests/b05.spec.ts:142:1 › b05 UI: cart stock warning badge is non-blocking; fractional kg qty edit (4.6s)
  ✓  114 [desktop-1280x800] › tests/pos.spec.ts:32:1 › khata credit checkout then partial repayment reduces balance (6.3s)
  ✓  115 [desktop-1280x800] › tests/b05.spec.ts:158:1 › b05 UI: Account drawer sections, Drive connect, backup, reports, insights discount card (3.4s)
  ✓  117 [desktop-1280x800] › tests/b05.spec.ts:184:1 › b05 UI: checkout round-off pill switches Customer-Favored default (3.2s)
  ✓  116 [desktop-1280x800] › tests/pos.spec.ts:53:1 › restock updates inventory and insights reflect a sale (6.5s)
  ✓  118 [desktop-1280x800] › tests/b05.spec.ts:194:1 › b05 UI: History Share on WhatsApp copies invoice summary (mock fallback) (4.1s)
  ✓  119 [desktop-1280x800] › tests/pos.spec.ts:72:1 › insights renders — for a zero-velocity (daysLeft null) product (2.7s)
  ✓  120 [desktop-1280x800] › tests/b05.spec.ts:216:1 › b05 UI: Inventory header and Add/Import buttons not clipped at 360x800 (3.4s)
  ✓  121 [desktop-1280x800] › tests/pos.spec.ts:78:1 › UI shows inline feedback when recordPayment returns invalid_amount (3.2s)
  ✓  122 [desktop-1280x800] › tests/b05.spec.ts:238:1 › b05 UI: Khata customer names not truncated at 360x800 (2.9s)
  ✓  124 [desktop-1280x800] › tests/property.spec.ts:37:1 › locked paise formulas hold for arbitrary carts (1.4s)
  ✓  125 [desktop-1280x800] › tests/property.spec.ts:76:1 › MockPosApi checkout invariants hold for arbitrary valid sales (210ms)
  ✓  126 [desktop-1280x800] › tests/property.spec.ts:117:1 › MockPosApi rejects invalid paise and empty-cart checkout without throwing (4ms)
  ✓  127 [desktop-1280x800] › tests/property.spec.ts:130:1 › qty rules: pcs rejects fractional, kg/g/ltr accept fractional (fast-check) (178ms)
  ✓  128 [desktop-1280x800] › tests/property.spec.ts:169:1 › unitPricePaise > mrpPaise rejected on addProduct and updateProduct (fast-check) (67ms)
  ✓  129 [desktop-1280x800] › tests/property.spec.ts:204:1 › signed roundOffPaise accepted (negative/zero/positive), discountPaise < 0 rejected (fast-check) (108ms)
  ✓  130 [desktop-1280x800] › tests/property.spec.ts:248:1 › max_held_bills = 3: 4th hold returns max_held_bills (10ms)
  ✓  131 [desktop-1280x800] › tests/property.spec.ts:268:1 › max_cart_items = 200: 201st distinct line returns max_cart_items (290ms)
  ✓  123 [desktop-1280x800] › tests/pos.spec.ts:86:1 › UI shows inline feedback when holdBill returns max_held_bills (4.5s)
  ✓  132 [desktop-1280x800] › tests/property.spec.ts:295:1 › max_invoices = 1000: FIFO evicts oldest, counter billing never blocks (3.4s)
  ✓  134 [desktop-1280x800] › tests/property.spec.ts:325:1 › max_products = 10000: addProduct at cap returns max_products (56ms)
  ✓  135 [desktop-1280x800] › tests/property.spec.ts:363:1 › invalid_gst_rate on addProduct and updateProduct (bounded fast-check) (80ms)
  ✓  136 [desktop-1280x800] › tests/property.spec.ts:383:1 › invalid_payment_mode, customer_required, and credit not_found at checkout (67ms)
  ✓  137 [desktop-1280x800] › tests/property.spec.ts:411:1 › not_found for unknown productId/customerId across the API (bounded fast-check) (184ms)
  ✓  138 [desktop-1280x800] › tests/property.spec.ts:435:1 › holdBill on an empty cart returns empty_cart (2ms)
  ✓  139 [desktop-1280x800] › tests/property.spec.ts:442:1 › oversell: checkout with qty > stockQty succeeds, stock may go negative (fast-check) (96ms)
  ✓  140 [desktop-1280x800] › tests/property.spec.ts:462:1 › recordPayment above credit balance leaves advance credit (negative balance) (fast-check) (76ms)
  ✓  141 [desktop-1280x800] › tests/property.spec.ts:480:1 › paise rejection: NaN, Infinity, and non-integer floats are not safe integers (236ms)
  ✓  142 [desktop-1280x800] › tests/smoke.spec.ts:3:1 › app boots in mock mode (1.3s)
  ✓  133 [desktop-1280x800] › tests/pos.spec.ts:97:1 › tap targets >=44px, sticky checkout bar, and responsive layout across screens (5.3s)
  ✓  143 [desktop-1280x800] › tests/pos.spec.ts:146:1 › UPI checkout with discount and round-off shows adjusted receipt total (3.0s)
  ✓  144 [desktop-1280x800] › tests/pos.spec.ts:159:1 › Add/Edit Product UI flows create and rename a product (4.2s)

  3 skipped
  141 passed (3.2m)
cd apps/pos/src-tauri && cargo test
   Compiling app v0.1.0 (/home/m/hal-khata/apps/pos/src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.95s
     Running unittests src/lib.rs (target/debug/build/app/a6feda2480854e7b/out/app_lib-a6feda2480854e7b)

running 56 tests
test escpos::tests::test_58mm_header_wrapping ... ok
test escpos::tests::test_80mm_item_wrapping ... ok
test escpos::tests::test_exact_byte_sequence_init_cut ... ok
test escpos::tests::test_rupee_symbol_fallback ... ok
test escpos::tests::test_58mm_vs_80mm_column_counts ... ok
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
test tests::b05_roundoff_backup_restore_reports_and_google_airlocks ... ok
test tests::b05_oauth_loopback_and_drive_mock_flow ... ok
test tests::boundary_error_codes ... ok
test tests::backup_vacuum_into_and_restore_integrity ... ok
test tests::cart_add_locks_batch_id_option_a ... ok
test tests::cart_held_state_transitions_and_not_found_prechecks ... ok
test tests::checkout_precommit_error_paths ... ok
test tests::b05_max_image_size_5mib_boundary ... ok
test tests::checkout_rejects_unrepresentable_qty_and_amount_overflow ... ok
test tests::checkout_rollback_preserves_cart_and_writes_no_invoice ... ok
test tests::format_iso_known_epochs ... ok
test tests::checkout_unknown_customer_rejected_any_mode ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::held_bill_hold_rejects_serialization_failure_and_non_finite_qty ... ok
test tests::in_memory_init_no_wal_panic_and_fk_on_every_connection ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::ipc_serialization_shapes ... ok
test tests::khata_supplier_debit_note_atomic_overreturn_and_overdues ... ok
test tests::khata_supplier_idempotency_replay_and_conflict ... ok
test tests::insights_exact_arithmetic_beyond_f64_integer_range ... ok
test tests::khata_supplier_payment_overpayment_rejected ... ok
test tests::capacity_checks_are_atomic ... ok
test tests::khata_supplier_max_batches_per_product_enforced ... ok
test tests::khata_supplier_po_atomic_and_dues_and_stock_delta ... ok
test tests::line_gross_rejects_unrepresentable_values ... ok
test tests::khata_supplier_po_validation_bounds_and_rollback ... ok
test tests::khata_supplier_schema_constraints_and_fk_enforced ... ok
test tests::migrations_apply_with_pragmas_and_version_cap ... ok
test tests::line_gross_rounds_half_away_from_zero ... ok
test tests::scan_resolution_wire_casing_camel_case ... ok
test tests::product_add_rolls_back_product_when_ledger_fails ... ok
test tests::stock_in_and_cart_add_reject_quantity_sum_overflow ... ok
test tests::stock_in_rolls_back_when_ledger_fails ... ok
test tests::product_update_records_stock_ledger_delta_atomically ... ok
test tests::capacity_caps ... ok

test result: ok. 56 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 3.46s

     Running unittests src/main.rs (target/debug/build/app/1f694793a628fa07/out/app-1f694793a628fa07)

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

   Doc-tests app_lib

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

exit=0
