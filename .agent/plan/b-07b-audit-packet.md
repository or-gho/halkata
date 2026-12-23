# Audit Packet: b-07b
Generated: deterministic build-audit-packet.py

## VCS Status
VCS: jj

### status --short
```text
Working copy changes:
A .agent/plan/b-07b-audit-packet.md
M .agent/plan/b-07b-goldfish.md
M .agent/plan/b-07b-spec.md
M apps/pos/src/App.tsx
M apps/pos/src/services/posApi.ts
A apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql
M apps/pos/src-tauri/src/lib.rs
M apps/pos/tests/b07.spec.ts
M apps/pos/tests/bridge.spec.ts
Working copy  (@) : knvzszrw 29b72471 feat(b-07b): customer creation, invoice prefix & store settings persistence
Parent commit (@-): ponxkozy ecb28ec6 plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
```

### diff --stat
```text
.agent/plan/b-07b-audit-packet.md                  | 6554 ++++++++++++++++++++++
.agent/plan/b-07b-goldfish.md                      |    6 +-
.agent/plan/b-07b-spec.md                          |    9 +-
apps/pos/src/App.tsx                               |   42 +-
apps/pos/src/services/posApi.ts                    |   52 +-
...migrations/0007_b07b_customer_invoiceprefix.sql |    2 +
apps/pos/src-tauri/src/lib.rs                      |  326 +-
apps/pos/tests/b07.spec.ts                         |  102 +-
apps/pos/tests/bridge.spec.ts                      |    3 +-
9 files changed, 7044 insertions(+), 52 deletions(-)
```

### recent log
```text
knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:47:06 29b72471
feat(b-07b): customer creation, invoice prefix & store settings persistence
ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
lwwnwnnu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:53:32 0d5edea7
feat(b-07): custom SVG icons, Y2K/Stone theme toggle & frontend UX fixes
xsztytqu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:24:47 21a1c6de
plan(b-07): Goldfish Round 2 PASS, mark spec READY
kxukynvk 135854002+or-gho@users.noreply.github.com 2026-12-23 05:01:05 0b9bd74d
(empty) (no description set)
```

### diff
````text
Added regular file .agent/plan/b-07b-audit-packet.md:
        1: # Audit Packet: b-07b
        2: Generated: deterministic build-audit-packet.py
        3: 
        4: ## VCS Status
        5: VCS: jj
        6: 
        7: ### status --short
        8: ```text
        9: Working copy changes:
       10: M apps/pos/src/App.tsx
       11: M apps/pos/src/services/posApi.ts
       12: A apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql
       13: M apps/pos/src-tauri/src/lib.rs
       14: M apps/pos/tests/b07.spec.ts
       15: M apps/pos/tests/bridge.spec.ts
       16: Working copy  (@) : knvzszrw 6a7ef978 feat(b-07b): customer creation, invoice prefix & store settings persistence
       17: Parent commit (@-): ponxkozy ecb28ec6 plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
       18: ```
       19: 
       20: ### diff --stat
       21: ```text
       22: apps/pos/src/App.tsx                                |  42 +-
       23: apps/pos/src/services/posApi.ts                     |  52 ++-
       24: .../migrations/0007_b07b_customer_invoiceprefix.sql |   2 +
       25: apps/pos/src-tauri/src/lib.rs                       | 326 +++++++++++++++++++++-
       26: apps/pos/tests/b07.spec.ts                          | 102 +++++-
       27: apps/pos/tests/bridge.spec.ts                       |   3 +-
       28: 6 files changed, 481 insertions(+), 46 deletions(-)
       29: ```
       30: 
       31: ### recent log
       32: ```text
       33: knvzszrw 135854002+or-gho@users.noreply.github.com 2026-12-23 09:32:13 6a7ef978
       34: feat(b-07b): customer creation, invoice prefix & store settings persistence
       35: ponxkozy 135854002+or-gho@users.noreply.github.com 2026-12-23 08:22:55 ecb28ec6
       36: plan(b-07b): Goldfish R3 PASS + pramana verify, mark spec READY
       37: lwwnwnnu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:53:32 0d5edea7
       38: feat(b-07): custom SVG icons, Y2K/Stone theme toggle & frontend UX fixes
       39: xsztytqu 135854002+or-gho@users.noreply.github.com 2026-12-23 07:24:47 21a1c6de
       40: plan(b-07): Goldfish Round 2 PASS, mark spec READY
       41: kxukynvk 135854002+or-gho@users.noreply.github.com 2026-12-23 05:01:05 0b9bd74d
       42: (empty) (no description set)
       43: ```
       44: 
       45: ### diff
       46: ```text
       47: Modified regular file apps/pos/src/App.tsx:
       48:     ...
       49:  167  167:     return a.name.localeCompare(b.name);
       50:  168  168:   });
       51:  169  169: }
       52:  170     : // Customer creation is BLOCKED in b-07 (no PosApi.addCustomer exists and adding
       53:  171     : // one is a Hard-Stop signature change deferred to b-07b). Fail closed inline:
       54:  172     : // validate bounds, then only call the method if a future adapter provides it.
       55:  173     : async function tryAddCustomer(
       56:  174     :   api: PosApi,
       57:  175     :   name: string,
       58:  176     :   phone: string,
       59:  177     : ): Promise<{ ok: true; customer: Customer } | { ok: false; error: string }> {
       60:  178     :   const trimmedName = name.trim().slice(0, 80);
       61:  179     :   if (name.trim() === "") return { ok: false, error: "Enter customer name" };
       62:  180     :   if (name.trim().length > 80) return { ok: false, error: "Name too long" };
       63:  181     :   const digits = phone.replace(/\D/g, "").slice(0, 15);
       64:  182     :   if (phone.trim() !== "" && digits.length < 10) return { ok: false, error: "Invalid phone" };
       65:  183     :   const maybeAdd = (api as unknown as { addCustomer?: unknown }).addCustomer;
       66:  184     :   if (typeof maybeAdd !== "function") return { ok: false, error: "Customer creation is not available yet" };
       67:  185     :   const res = await (maybeAdd as (n: string, p: string) => Promise<Result<Customer>>).call(api, trimmedName, digits);
       68:  186     :   if (!res.ok) return { ok: false, error: res.error.message };
       69:  187     :   return { ok: true, customer: res.value };
       70:  188     : }
       71:  189     : 
       72:  190  170: // Product image sources: data URLs (mock/web) pass through; absolute Tauri
       73:  191  171: // paths load via the assetProtocol scope ($APPDATA/product_images/**).
       74:  192  172: function productImageSrc(product: Product): string | undefined {
       75:     ...
       76:  470  450:         onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
       77:  471  451:         isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
       78:  472  452:         onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
       79:       453:         refresh={refresh}
       80:  473  454:       />
       81:  474  455:       <StoreSettingsSheet
       82:  475  456:         api={api} settings={storeSettings}
       83:     ...
       84:  607  588:   const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
       85:  608  589:   const [scannerTestValue, setScannerTestValue] = useState("");
       86:  609  590:   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
       87:       591:   const [invoicePrefix, setInvoicePrefix] = useState("");
       88:  610  592:   const { error, notice, setError, run } = useAction();
       89:  611  593: 
       90:  612  594:   // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
       91:     ...
       92:  624  606:       setGstin(settings.gstin ?? "");
       93:  625  607:       setHardware(settings.hardware);
       94:  626  608:       setRoundOffMode(settings.roundOffMode ?? "customer");
       95:       609:       setInvoicePrefix(settings.invoicePrefix);
       96:  627  610:       setError("");
       97:  628  611:     }
       98:  629  612:   }, [isOpen, settings, setError]);
       99:     ...
      100:  650  633:         <TextInput label="Phone" value={phone} onChange={(v) => setPhone(v)} />
      101:  651  634:         <TextInput label="Address" value={address} onChange={(v) => setAddress(v)} />
      102:  652  635:         <TextInput label="GSTIN" value={gstin} onChange={(v) => setGstin(v)} />
      103:       636:         <TextInput label="Invoice Prefix" value={invoicePrefix} onChange={setInvoicePrefix} />
      104:  653  637:         <Selector label="Rounding mode" options={[
      105:  654  638:           { value: "customer", label: "Customer-Favored" },
      106:  655  639:           { value: "shop", label: "Shop-Favored" },
      107:     ...
      108:  729  713:         </Section>
      109:  730  714:         <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
      110:  731  715:           const res = await run(() => api.updateStoreSettings({
      111:  732  716:             shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware, roundOffMode, invoicePrefix,
      112:  733  717:           }), "Settings saved");
      113:  734  718:           if (res?.ok) { onSaved(); onOpenChange(false); }
      114:  735  719:         }} />
      115:     ...
      116: 1034 1018:   );
      117: 1035 1019: }
      118: 1036 1020: 
      119: 1037 1021: function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess, refresh }: {
      120: 1038 1022:   api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
      121: 1039 1023:   onOpenSettings?: () => void;
      122: 1040 1024:   isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
      123:      1025:   refresh: () => Promise<void>;
      124: 1041 1026: }) {
      125: 1042 1027:   const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
      126: 1043 1028:   // "__walkin__" is the explicit Walk-in sentinel; undefined = no selection yet.
      127:     ...
      128: 1069 1054: 
      129: 1070 1055:   const createCustomer = async () => {
      130: 1071 1056:     setAddCustomerError("");
      131: 1072 1057:     const res = await tryAddCustomer(api,.addCustomer({ name: newCustomerName, phone: newCustomerPhone });
      132: 1073 1058:     if (!res.ok) { setAddCustomerError(res.error.message); return; }
      133: 1074 1059:     setLocalCustomers((prev) => [...prev, res.customervalue]);
      134: 1075 1060:     setCustomerSelection(res.customervalue.id);
      135: 1076 1061:     setShowAddCustomer(false);
      136: 1077 1062:     setNewCustomerName("");
      137: 1078 1063:     setNewCustomerPhone("");
      138:      1064:     await refresh();
      139: 1079 1065:   };
      140: 1080 1066: 
      141: 1081 1067:   const confirm = async () => {
      142:     ...
      143: 1635 1621: 
      144: 1636 1622:   const createCustomer = async () => {
      145: 1637 1623:     setAddError("");
      146: 1638 1624:     const res = await tryAddCustomer(api,.addCustomer({ name: newName, phone: newPhone });
      147: 1639 1625:     if (!res.ok) { setAddError(res.error.message); return; }
      148: 1640 1626:     setShowAdd(false);
      149: 1641 1627:     setNewName("");
      150: 1642 1628:     setNewPhone("");
      151:     ...
      152: Modified regular file apps/pos/src/services/posApi.ts:
      153:     ...
      154:   10   10: export type PosApiErrorCode =
      155:   11   11:   | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
      156:   12   12:   | 'not_found' | 'empty_cart' | 'customer_required'
      157:   13   13:   | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers' | 'not_implemented'
      158:   14   14:   | 'printer_not_configured'
      159:   15   15:   | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict';
      160:   16   16: 
      161:     ...
      162:   64   64:   readonly address: string | null;
      163:   65   65:   readonly gstin: string | null;
      164:   66   66:   readonly updatedAt: string;
      165:        67:   readonly invoicePrefix: string;
      166:   67   68:   readonly hardware: StoreSettingsHardware;
      167:   68   69:   readonly roundOffMode: RoundOffMode;
      168:   69   70:   readonly round_off_mode?: RoundOffMode;
      169:     ...
      170:  124  125: }
      171:  125  126: export type UpdateStoreSettingsInput = {
      172:  126  127:   shopName?: string; upiId?: string | null; phone?: string | null;
      173:  127  128:   address?: string | null; gstin?: string | null; invoicePrefix?: string;
      174:  128  129:   hardware?: Partial<StoreSettingsHardware>;
      175:  129  130:   roundOffMode?: RoundOffMode;
      176:  130  131:   googleEmail?: string | null;
      177:     ...
      178:  183  184: }
      179:  184  185: export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
      180:  185  186: export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; }
      181:       187: export interface NewCustomer { name: string; phone?: string; }
      182:  186  188: export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
      183:  187  189: export interface Invoice {
      184:  188  190:   id: string; invoiceNo: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
      185:     ...
      186:  231  233: export const MAX_HELD_BILLS = 3;
      187:  232  234: export const MAX_CART_ITEMS = 200;
      188:  233  235: export const MAX_PRODUCTS = 10000;
      189:       236: export const MAX_CUSTOMERS = 10000;
      190:  234  237: export const MAX_INVOICES = 1000;
      191:  235  238: export const MAX_BATCHES_PER_PRODUCT = 100;
      192:  236  239: export const MAX_SUPPLIER_QTY = 1000000;
      193:     ...
      194:  291  294:   getProduct(id: string): Promise<Result<Product | null>>;
      195:  292  295:   stockIn(productId: string, qty: number): Promise<Result<Product>>;
      196:  293  296:   listCustomers(): Promise<Result<Customer[]>>;
      197:       297:   addCustomer(input: NewCustomer): Promise<Result<Customer>>;
      198:  294  298:   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>>;
      199:  295  299:   listKhata(customerId: string): Promise<Result<KhataEntry[]>>;
      200:  296  300:   listCart(): Promise<Result<CartItem[]>>;
      201:     ...
      202:  343  347: export interface RustStoreSettings {
      203:  344  348:   id: string; shop_name: string; upi_id: string | null; phone: string | null;
      204:  345  349:   address: string | null; gstin: string | null; updated_at: string;
      205:       350:   invoice_prefix?: string;
      206:  346  351:   printer_type: string; printer_name: string; printer_address: string;
      207:  347  352:   paper_width_mm: number; auto_print: boolean;
      208:  348  353:   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
      209:     ...
      210:  355  360:   paper_width_mm?: number; auto_print?: boolean;
      211:  356  361:   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
      212:  357  362:   clear_printer?: boolean; clear_google_account?: boolean;
      213:       363:   invoice_prefix?: string;
      214:  358  364: }
      215:  359  365: export interface RustProductBatch {
      216:  360  366:   id: string; product_id: string; batch_code: string; cost_price_paise: number;
      217:     ...
      218:  378  384:     address: r.address,
      219:  379  385:     gstin: r.gstin,
      220:  380  386:     updatedAt: r.updated_at,
      221:       387:     invoicePrefix: r.invoice_prefix ?? 'INV',
      222:  381  388:     hardware: {
      223:  382  389:       printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
      224:  383  390:       printerName: r.printer_name ?? '',
      225:     ...
      226:  398  405: export function fromNewStoreSettings(ts: UpdateStoreSettingsInput): RustNewStoreSettings {
      227:  399  406:   const out: RustNewStoreSettings = {};
      228:  400  407:   if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
      229:       408:   if ('invoicePrefix' in ts && ts.invoicePrefix !== undefined) out.invoice_prefix = ts.invoicePrefix;
      230:  401  409:   if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
      231:  402  410:   if ('phone' in ts) out.phone = ts.phone ?? null;
      232:  403  411:   if ('address' in ts) out.address = ts.address ?? null;
      233:     ...
      234:  640  648:   async getProduct(id: string): Promise<Result<Product | null>> { const r = await this.invokeCommand<PosResult<RustProduct | null>>('product_get', { id }); return mapResult(r, (v) => (v ? toProduct(v) : null)); }
      235:  641  649:   async stockIn(productId: string, qty: number): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('stock_in', { productId, qty }); return mapResult(r, toProduct); }
      236:  642  650:   listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
      237:       651:   async addCustomer(input: NewCustomer): Promise<Result<Customer>> { return this.invokeCommand<PosResult<Customer>>('customer_add', { input }); }
      238:  643  652:   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
      239:  644  653:   listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
      240:  645  654:   async listCart(): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_list', {}); return mapResult(r, (rows) => rows.map(toCartItem)); }
      241:     ...
      242:  788  797:   idempotencyKeys?: Array<{ domain: 'purchase_order' | 'debit_note'; key: string; payloadHash: string; referenceId: string }>;
      243:  789  798: }
      244:  790  799: 
      245:       800: // b-07b D4/D5: prefix normalize per spec §4.2 (trim -> uppercase; empty -> 'INV';
      246:       801: // else ^[A-Z0-9][A-Z0-9-]{0,15}$). Strict variant returns null on invalid input.
      247:       802: function parseInvoicePrefix(raw: string | undefined): string | null {
      248:       803:   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
      249:       804:   if (t === '') return 'INV';
      250:       805:   if (!/^[A-Z0-9][A-Z0-9-]{0,15}$/.test(t)) return null;
      251:       806:   return t;
      252:       807: }
      253:       808: function normalizeInvoicePrefixValue(raw: unknown): string {
      254:       809:   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
      255:       810:   return t === '' ? 'INV' : t;
      256:       811: }
      257:       812: 
      258:  791  813: function defaultStoreSettings(): StoreSettings {
      259:  792  814:   return {
      260:  793  815:     id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
      261:  794  816:     updatedAt: new Date().toISOString(),
      262:       817:     invoicePrefix: 'INV',
      263:  795  818:     hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
      264:  796  819:     roundOffMode: 'customer', round_off_mode: 'customer',
      265:  797  820:     googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
      266:     ...
      267:  825  848:   { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
      268:  826  849:     if (hw.paperWidth !== 80) hw.paperWidth = 58;
      269:  827  850:     if (!['none', 'bluetooth', 'usb'].includes(hw.printerType)) hw.printerType = 'none';
      270:  828  851:     state.storeSettings = { ...defaultStoreSettings(), ...state.storeSettings, invoicePrefix: normalizeInvoicePrefixValue(state.storeSettings.invoicePrefix), hardware: hw };
      271:  829  852:     if (!['customer','shop','off'].includes(state.storeSettings.roundOffMode as string)) state.storeSettings = { ...state.storeSettings, roundOffMode: 'customer', round_off_mode: 'customer' };
      272:  830  853:     state.storeSettings = { ...state.storeSettings, round_off_mode: state.storeSettings.roundOffMode, googleEmail: state.storeSettings.googleEmail ?? null, googleRefreshToken: state.storeSettings.googleRefreshToken ?? null, googleClientId: state.storeSettings.googleClientId ?? null, lastDriveBackupAt: state.storeSettings.lastDriveBackupAt ?? null, lastDriveBackupSizeBytes: state.storeSettings.lastDriveBackupSizeBytes ?? null }; }
      273:  831  854:   for (const p of state.products) {
      274:     ...
      275: 1044 1067: 
      276: 1045 1068:   async listCustomers(): Promise<Result<Customer[]>> { return ok(clone(this.state.customers)); }
      277: 1046 1069: 
      278:      1070:   async addCustomer(input: NewCustomer): Promise<Result<Customer>> {
      279:      1071:     const name = input.name.trim();
      280:      1072:     if (name === '') return err('invalid_amount', 'Customer name is required');
      281:      1073:     if ([...name].length > 80) return err('invalid_amount', 'Customer name too long');
      282:      1074:     const digits = (input.phone ?? '').replace(/[^0-9]/g, '');
      283:      1075:     if (digits !== '' && (digits.length < 10 || digits.length > 15)) return err('invalid_amount', 'Invalid phone');
      284:      1076:     if (this.state.customers.length >= MAX_CUSTOMERS) return err('max_customers', 'Maximum customers reached (10000)');
      285:      1077:     const customer: Customer = { id: uid('c'), name, phone: digits, creditBalancePaise: 0 };
      286:      1078:     this.state.customers.push(customer);
      287:      1079:     this.save();
      288:      1080:     return ok(clone(customer));
      289:      1081:   }
      290:      1082: 
      291: 1047 1083:   async recordPayment(customerId: string, amountPaise: number, note = ''): Promise<Result<KhataEntry>> {
      292: 1048 1084:     if (!Number.isSafeInteger(amountPaise)) return err('invalid_amount', 'amountPaise must be a safe integer (paise)');
      293: 1049 1085:     if (amountPaise <= 0) return err('invalid_amount', 'amountPaise must be greater than 0');
      294:     ...
      295: 1214 1250:       const product = this.state.products.find((p) => p.id === item.productId);
      296: 1215 1251:       if (product) product.stockQty -= item.qty;
      297: 1216 1252:     }
      298:      1253:     const invoicePrefix = parseInvoicePrefix(this.state.storeSettings.invoicePrefix) ?? 'INV';
      299: 1217 1254:     this.state.invoiceSeq += 1;
      300: 1218 1255:     const invoice: Invoice = {
      301: 1219 1256:       id: uid('inv'), invoiceNo: `INV${invoicePrefix}-${String(this.state.invoiceSeq).padStart(4, '0')}`, items: invoiceItems, subtotalPaise, gstPaise, cgstPaise, sgstPaise,
      302: 1220 1257:       totalPaise, roundOffPaise: effectiveRoundOffPaise, discountPaise, paymentMode: input.paymentMode,
      303: 1221 1258:       ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
      304: 1222 1259:     };
      305:     ...
      306: 1276 1313:       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
      307: 1277 1314:     }
      308: 1278 1315:     const nextHardware = input.clearPrinter ? { printerType: 'none' as const, printerName: '', printerAddress: '', paperWidth: 58 as const, autoPrint: false } : { ...cur.hardware, ...(input.hardware ?? {}) };
      309:      1316:     let nextInvoicePrefix = cur.invoicePrefix;
      310:      1317:     if (input.invoicePrefix !== undefined) {
      311:      1318:       const n = parseInvoicePrefix(input.invoicePrefix);
      312:      1319:       if (n === null) return err('invalid_amount', 'Invalid invoice prefix');
      313:      1320:       nextInvoicePrefix = n;
      314:      1321:     }
      315: 1279 1322:     const next: StoreSettings = {
      316: 1280 1323:       id: cur.id,
      317: 1281 1324:       shopName: input.shopName !== undefined ? input.shopName : cur.shopName,
      318:      1325:       invoicePrefix: nextInvoicePrefix,
      319: 1282 1326:       upiId: nullable(input.upiId, cur.upiId),
      320: 1283 1327:       phone: nullable(input.phone, cur.phone),
      321: 1284 1328:       address: nullable(input.address, cur.address),
      322:     ...
      323: Added regular file apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql:
      324:         1: -- b-07b: invoice prefix on the store_settings singleton (only schema change).
      325:         2: ALTER TABLE store_settings ADD COLUMN invoice_prefix TEXT NOT NULL DEFAULT 'INV';
      326: Modified regular file apps/pos/src-tauri/src/lib.rs:
      327:     ...
      328:   15   15: pub const MAX_HELD_BILLS: i64 = 3;
      329:   16   16: pub const MAX_CART_ITEMS: i64 = 200;
      330:   17   17: pub const MAX_PRODUCTS: i64 = 10000;
      331:   18   18: pub const MAX_CUSTOMERS: i64 = 10000;
      332:   18   19: pub const MAX_MIGRATION_VERSION: i64 = 67;
      333:   19   20: pub const MAX_SUPPLIER_QTY: f64 = 1_000_000.0;
      334:   20   21: pub const MAX_SUPPLIER_ITEMS: usize = 500;
      335:   21   22: pub const MAX_IDEMPOTENCY_KEY_LEN: usize = 128;
      336:     ...
      337:   57   58:     MaxCartItems,
      338:   58   59:     MaxHeldBills,
      339:   59   60:     MaxProducts,
      340:        61:     MaxCustomers,
      341:   60   62:     NotImplemented,
      342:   61   63:     PrinterNotConfigured,
      343:   62   64:     InsufficientDues,
      344:     ...
      345:  394  396:     pub customer_id: Option<String>,
      346:  395  397: }
      347:  396  398: 
      348:  397  399: #[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
      349:  398  400: #[serde(rename_all = "camelCase")]
      350:  399  401: pub struct Customer {
      351:  400  402:     pub id: String,
      352:     ...
      353:  404  406: }
      354:  405  407: 
      355:  406  408: #[derive(Debug, Clone, Serialize, Deserialize)]
      356:       409: #[serde(rename_all = "snake_case")]
      357:       410: pub struct NewCustomer {
      358:       411:     pub name: String,
      359:       412:     #[serde(default)]
      360:       413:     pub phone: Option<String>,
      361:       414: }
      362:       415: 
      363:       416: #[derive(Debug, Clone, Serialize, Deserialize)]
      364:  407  417: #[serde(rename_all = "camelCase")]
      365:  408  418: pub struct KhataEntry {
      366:  409  419:     pub id: String,
      367:     ...
      368:  462  472:     pub address: Option<String>,
      369:  463  473:     pub gstin: Option<String>,
      370:  464  474:     pub updated_at: String,
      371:       475:     #[serde(default = "default_invoice_prefix")]
      372:       476:     pub invoice_prefix: String,
      373:  465  477:     // Hardware (b-04)
      374:  466  478:     pub printer_type: String,      // "none" | "bluetooth" | "usb"
      375:  467  479:     pub printer_name: String,
      376:     ...
      377:  507  519:     pub clear_printer: Option<bool>, // clear printer settings to defaults
      378:  508  520:     #[serde(default)]
      379:  509  521:     pub clear_google_account: Option<bool>, // clear Google OAuth tokens
      380:       522:     #[serde(default)]
      381:       523:     pub invoice_prefix: Option<String>, // None = keep stored (partial merge, b-07b D4)
      382:       524: }
      383:       525: 
      384:       526: fn default_invoice_prefix() -> String {
      385:       527:     "INV".to_string()
      386:  510  528: }
      387:  511  529: 
      388:  512  530: #[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
      389:     ...
      390: 1286 1304: /// Idempotent column guard (spec D20): check `SELECT name FROM pragma_table_info('<table>')` before
      391: 1287 1305: /// each `ALTER TABLE ... ADD COLUMN`; skip columns that already exist.
      392: 1288 1306: async fn ensure_columns(pool: &SqlitePool) -> Result<(), String> {
      393: 1289 1307:     let wanted: [(&str, &str, &str); 1415] = [
      394: 1290 1308:         ("products", "image_path", "ALTER TABLE products ADD COLUMN image_path TEXT"),
      395: 1291 1309:         ("products", "barcode", "ALTER TABLE products ADD COLUMN barcode TEXT"),
      396: 1292 1310:         ("invoices", "invoice_no", "ALTER TABLE invoices ADD COLUMN invoice_no TEXT NOT NULL DEFAULT 'INV-0001'"),
      397:     ...
      398: 1301 1319:         ("store_settings", "last_drive_backup_at", "ALTER TABLE store_settings ADD COLUMN last_drive_backup_at TEXT"),
      399: 1302 1320:         ("store_settings", "last_drive_backup_size_bytes", "ALTER TABLE store_settings ADD COLUMN last_drive_backup_size_bytes INTEGER"),
      400: 1303 1321:         ("store_settings", "google_client_id", "ALTER TABLE store_settings ADD COLUMN google_client_id TEXT"),
      401:      1322:         ("store_settings", "invoice_prefix", "ALTER TABLE store_settings ADD COLUMN invoice_prefix TEXT NOT NULL DEFAULT 'INV'"),
      402: 1304 1323:     ];
      403: 1305 1324:     for (table, column, ddl) in wanted {
      404: 1306 1325:         let names: Vec<String> = sqlx::query_scalar(&format!(
      405:     ...
      406: 1674 1693:     }
      407: 1675 1694: }
      408: 1676 1695: 
      409:      1696: /// §4.2 guards shared with MockPosApi: name trimmed 1..=80 code points;
      410:      1697: /// phone digits-only, empty -> "", else 10..=15 digits.
      411:      1698: fn normalize_new_customer(input: &NewCustomer) -> Result<(String, String), PosApiError> {
      412:      1699:     let name = input.name.trim().to_string();
      413:      1700:     if name.is_empty() {
      414:      1701:         return Err(err_code(PosApiErrorCode::InvalidAmount, "Customer name is required"));
      415:      1702:     }
      416:      1703:     if name.chars().count() > 80 {
      417:      1704:         return Err(err_code(PosApiErrorCode::InvalidAmount, "Customer name too long"));
      418:      1705:     }
      419:      1706:     let digits: String = input.phone.as_deref().unwrap_or("").chars().filter(|c| c.is_ascii_digit()).collect();
      420:      1707:     if !digits.is_empty() && !(10..=15).contains(&digits.len()) {
      421:      1708:         return Err(err_code(PosApiErrorCode::InvalidAmount, "Invalid phone"));
      422:      1709:     }
      423:      1710:     Ok((name, digits))
      424:      1711: }
      425:      1712: 
      426:      1713: /// §4.2 prefix: trim -> uppercase; empty -> "INV"; else ^[A-Z0-9][A-Z0-9-]{0,15}$.
      427:      1714: fn normalize_invoice_prefix(raw: &str) -> Result<String, PosApiError> {
      428:      1715:     let upper = raw.trim().to_uppercase();
      429:      1716:     if upper.is_empty() {
      430:      1717:         return Ok(default_invoice_prefix());
      431:      1718:     }
      432:      1719:     let mut chars = upper.chars();
      433:      1720:     let first_ok = chars.next().map(|c| c.is_ascii_alphanumeric()).unwrap_or(false);
      434:      1721:     let rest_ok = chars.all(|c| c.is_ascii_alphanumeric() || c == '-');
      435:      1722:     if !first_ok || !rest_ok || upper.chars().count() > 16 {
      436:      1723:         return Err(err_code(PosApiErrorCode::InvalidAmount, "Invalid invoice prefix"));
      437:      1724:     }
      438:      1725:     Ok(upper)
      439:      1726: }
      440:      1727: 
      441:      1728: async fn customer_add_core(state: &DbState, input: NewCustomer) -> PosResult<Customer> {
      442:      1729:     let (name, phone) = match normalize_new_customer(&input) {
      443:      1730:         Ok(v) => v,
      444:      1731:         Err(e) => return from_err(e),
      445:      1732:     };
      446:      1733:     let id = new_id();
      447:      1734:     let now = now_iso();
      448:      1735:     // Cap checked inside the same INSERT (atomic, no check-then-insert race).
      449:      1736:     let inserted = sqlx::query(
      450:      1737:         "INSERT INTO customers (id, name, phone, credit_balance_paise, updated_at, device_id) \
      451:      1738:          SELECT ?, ?, ?, 0, ?, ? WHERE (SELECT COUNT(*) FROM customers) < ?",
      452:      1739:     )
      453:      1740:     .bind(&id)
      454:      1741:     .bind(&name)
      455:      1742:     .bind(&phone)
      456:      1743:     .bind(&now)
      457:      1744:     .bind(DEVICE_ID)
      458:      1745:     .bind(MAX_CUSTOMERS)
      459:      1746:     .execute(&state.pool_snapshot().await)
      460:      1747:     .await;
      461:      1748:     match inserted {
      462:      1749:         Ok(r) if r.rows_affected() == 0 => {
      463:      1750:             return PosResult::err(PosApiErrorCode::MaxCustomers, "Maximum customers reached (10000)");
      464:      1751:         }
      465:      1752:         Ok(_) => {}
      466:      1753:         Err(e) => return db_err(e),
      467:      1754:     }
      468:      1755:     match sqlx::query_as::<_, CustomerRow>("SELECT * FROM customers WHERE id = ?")
      469:      1756:         .bind(&id)
      470:      1757:         .fetch_one(&state.pool_snapshot().await)
      471:      1758:         .await
      472:      1759:     {
      473:      1760:         Ok(row) => PosResult::ok(Customer::from(row)),
      474:      1761:         Err(e) => db_err(e),
      475:      1762:     }
      476:      1763: }
      477:      1764: 
      478: 1677 1765: async fn payment_record_core(
      479: 1678 1766:     state: &DbState,
      480: 1679 1767:     customer_id: String,
      481:     ...
      482: 2271 2359:             return tx_err(e);
      483: 2272 2360:         }
      484: 2273 2361:     };
      485: 2274 2362:     // b-07b D6: prefix from persisted settings inside this transaction;
      486:      2363:     // sequence source (COUNT(*)+1) unchanged, prefix change never resets it.
      487:      2364:     let invoice_prefix = match fetch_store_settings(&mut *tx).await {
      488:      2365:         Ok(Some(s)) => {
      489:      2366:             let p = s.invoice_prefix.trim().to_uppercase();
      490:      2367:             if p.is_empty() { default_invoice_prefix() } else { p }
      491:      2368:         }
      492:      2369:         Ok(None) => default_invoice_prefix(),
      493:      2370:         Err(e) => { let _ = tx.rollback().await; return tx_err(e); }
      494:      2371:     };
      495: 2274 2372:     let invoice_no = format!("INV{}-{:04}", invoice_prefix, invoice_count + 1);
      496: 2275 2373:     let r = sqlx::query("INSERT INTO invoices (id, invoice_no, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      497: 2276 2374:         .bind(&invoice_id).bind(&invoice_no).bind(subtotal_paise).bind(gst_paise).bind(cgst_paise).bind(sgst_paise)
      498: 2277 2375:         .bind(total_paise).bind(round_off_paise).bind(discount_paise).bind(payment_mode.as_str())
      499:     ...
... [truncated 7082 lines]
````

## .agent/plan/INDEX.md
```
   1 | | b-07b | Backend Customer Creation (PosApi.addCustomer), Custom Invoice Prefix Persistence & Sequential Numbering, Full Store Settings Persistence | READY | .agent/plan/b-07b-spec.md | .agent/plan/b-07b-goldfish.md | Goldfish R3 PASS (blocking: 0) + /pramana verify skill; lint PASS; ready for Worker |
   2 | | b-07 | UI Polish, Custom SVG Icons, High-Contrast Theme Toggle (Y2K vs Stone) & Frontend UX Fixes | DONE | .agent/plan/b-07-spec.md | .agent/plan/b-07-goldfish.md | Worker verify PASS: `just check` exit 0; build+doctor 25/0/0; Playwright 170 passed/4 skipped (b07 29/1 skipped); D13 create-customer BLOCKED→b-07b (no PosApi.addCustomer) |
   3 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | Not yet verified |
   4 | |----------|-------|--------|-----------|---------------|---------------|
   5 | | b-01 | Phase 1: Core POS & Inventory UI (MockPosApi + Astryx) | DONE | .agent/plan/b-01-spec.md | .agent/plan/b-01-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (56 Playwright tests) |
   6 | | b-02 | Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi | DONE | .agent/plan/b-02-spec.md | .agent/plan/b-02-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (cargo test 24 passed, Playwright 58 passed) |
   7 | | b-03 | Phase 3: Y2K UI Refinement, Smart SKU/Batches, Dynamic UPI QR & WhatsApp PNG Receipts | DONE | .agent/plan/b-03-spec.md | .agent/plan/b-03-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (82 Playwright + 28 cargo tests) |
   8 | | b-03.1 | Phase 3.1: Real-Device Bugfixes & Mobile Billing UX | DONE | .agent/plan/b-03.1-spec.md | .agent/plan/b-03.1-goldfish.md | 2026-12-11 — Goldfish PASS → Worker verify PASS → Reviewer PASS, ZERO DRIFT; just verify clean (106 Playwright + 30 cargo tests) |
   9 | | b-04 | Phase 4: Unified Counter Hardware (Camera + USB/HID Scanner + ESC/POS Printing) | DONE | .agent/plan/b-04-spec.md | .agent/plan/b-04-goldfish.md | Goldfish PASS → Worker verify PASS (121 Playwright + 39 cargo) → Reviewer PASS, ZERO DRIFT; just verify clean |
  10 | | b-05 | Phase 5: Astryx Stone Theme & Uncluttered Navigation + Smart Auto-Round-Off & Discount Margin Analytics + Account Drawer, Atomic Backups & CA Reports | DONE | .agent/plan/b-05-spec.md | .agent/plan/b-05-goldfish.md | just verify EXIT 0 — Playwright **123 passed**, cargo **44 passed**; `cargo check --target aarch64-linux-android` **exit:0**; desktop `cargo check` **0 warnings**; `npm run build && npx astryx doctor --built dist` — **pass 25 / warn 0 / fail 0**; `identifier == "com.halkhata.pos"` ✓ |
```

## .agent/plan/b-07b-scout.md
```
   1 | # Scout Digest: b-07b (deferred b-07 items: addCustomer, invoice prefix, settings persistence)
   2 | Source: direct reads/greps 2026-12-23 on plan(b-07b) @ponxkozy. Paths shorten apps/pos/.
   3 | 
   4 | ## Deferred origin (b-07)
   5 | - b-07 spec §1 Forbidden: PosApi signature changes; GST prefix <=16 chars deferred to b-07b.
   6 | - b-07 footer: "D13/D6 customer creation BLOCKED to b-07b (no PosApi.addCustomer) — UI fails closed inline."
   7 | - App.tsx:170-186 tryAddCustomer: bounds (name trim 1..80, phone digits<15, >=10 if non-empty),
   8 |   then `(api as unknown as {addCustomer?}).addCustomer` cast; absent => "Customer creation is not available yet".
   9 | 
  10 | ## Rust IPC surface (src-tauri/src/lib.rs, 8893 lines)
  11 | - No customer_add anywhere. Wrapper pattern to clone: `supplier_add` :5431 -> `supplier_add_core` :4399
  12 |   (trim name, empty=>InvalidAmount, id=new_id():880 Uuid v4, credit=0, INSERT, PosResult).
  13 | - Existing: `customer_list` wrapper :5495 / `customer_list_core` :1667 (SELECT * ORDER BY rowid);
  14 |   `payment_record` :5499 (unknown customer => NotFound :1690s); `khata_list` :5509.
  15 | - Handler registry `tauri::generate_handler![...]` :5782-:5830s: customer_list, payment_record,
  16 |   khata_list present; customer_add absent -> must register. store_settings_get/update :5802-03.
  17 | - Settings cores: `fetch_store_settings` :2702 (explicit SELECT col list), `store_settings_get_core` :2714
  18 |   (missing singleton row id='1' => INSERT default 'Hal-Khata' then re-fetch), `store_settings_update_core` :2738
  19 |   (partial merge; invalid shopName/printer_type/paper_width/round_off/printer_address => InvalidAmount;
  20 |   UPDATE statement lists every column explicitly).
  21 | - Structs: Customer :399 (camelCase), StoreSettings :457 / NewStoreSettings :487 (snake_case),
  22 |   StoreSettingsRow :2656 + From impl. No invoice_prefix field in any.
  23 | - `ensure_columns` :1286-:1322: idempotent PRAGMA pragma_table_info guard list (14 entries) incl.
  24 |   store_settings round_off/google cols (:1298-1303) — legacy-DB column guard pattern.
  25 | - Migrations: src-tauri/migrations/0001..0006 (sqlx::migrate! :1349); MAX_MIGRATION_VERSION=6 :18,
  26 |   test asserts ==6 :5896 and version==6 :5911 — new 0007 requires cap bump + test update (same lib.rs task).
  27 | - Checkout core: customer pre-check COUNT=>NotFound before FK (any payment mode), credit_khata requires
  28 |   customer, invoice_no = format!("INV-{:04}", COUNT(*)+1) :2274, round_off falls back to
  29 |   fetch_store_settings :2221. MAX_INVOICES FIFO trim exists mock-side, count-based seq is pre-existing rule.
  30 | - Error enum PosApiErrorCode :49-65 (serde snake_case: invalid_qty...idempotency_conflict, 15 variants);
  31 |   no max_customers. MAX_* consts :15-26 (MAX_PRODUCTS=10000; no MAX_CUSTOMERS).
  32 | 
  33 | ## SQLite schema (migrations)
  34 | - 0001_init.sql: customers(id TEXT PK, name TEXT NOT NULL, phone TEXT NOT NULL,
  35 |   credit_balance_paise INTEGER NOT NULL DEFAULT 0, updated_at, device_id) — phone NOT UNIQUE (dupes allowed);
  36 |   khata_ledger.customer_id FK; invoices.customer_id nullable FK (walk-in already nullable in backend).
  37 | - 0002: store_settings(id TEXT PK DEFAULT '1', shop_name, upi_id, phone, address, gstin, updated_at)
  38 |   + seed singleton row; invoices.invoice_no DEFAULT 'INV-0001'.
  39 | - 0004: +printer_type/name/address, paper_width_mm, auto_print. 0005: +round_off_mode, google_* cols.
  40 |   No invoice_prefix column anywhere (grep=0).
  41 | 
  42 | ## TS API layer (src/services/posApi.ts, 1722 lines)
  43 | - PosApi interface :287-338: listCustomers :293, recordPayment, listKhata; NO addCustomer.
  44 |   Pattern type: NewSupplier :198 + addSupplier(input):Promise<Result<Supplier>> :331.
  45 | - Customer :185 {id,name,phone,creditBalancePaise}; StoreSettings :59-75 + UpdateStoreSettingsInput :125-135
  46 |   (no invoicePrefix); Rust wire RustStoreSettings :343 / RustNewStoreSettings :351; mappers
  47 |   toStoreSettings :372 / fromNewStoreSettings :398 (explicit per-field).
  48 | - TauriPosApi: listCustomers :642 invoke('customer_list'); get/updateStoreSettings :656-662
  49 |   invoke('store_settings_get'/'store_settings_update', {input: fromNewStoreSettings}).
  50 | - Error union :10-15 (15 codes incl. printer_not_configured/insufficient_*/idempotency_conflict);
  51 |   MAX_* :231-242 (MAX_PRODUCTS=10000, MAX_INVOICES=1000; no MAX_CUSTOMERS).
  52 | - MockPosApi: STORAGE_KEY 'hal-khata-pos-v1' :758; save() :962 localStorage JSON; load->normalizeState :804
  53 |   (defaults via defaultStoreSettings :791 merged over raw); seed customers c-1..c-5 :892;
  54 |   listCustomers :1045 clone; checkout invoiceSeq+=1 => `INV-${padStart(4)}` :1219 + FIFO shift :1226;
  55 |   updateStoreSettings :1261 mirrors Rust validation w/ err('invalid_amount',...) and save()s.
  56 | 
  57 | ## App.tsx (1994 lines)
  58 | - tryAddCustomer :170-186 (above) + addCustomerError state :1051 rendered :1203; callers ignore typed codes.
  59 | - StoreSettingsSheet :594-743 fields: shopName, upiId, phone, address, gstin, hardware, roundOffMode;
  60 |   save :731 updateStoreSettings({...}); NO invoice prefix field. Settings loaded app-level :304/:310/:318.
  61 | 
  62 | ## Tests & verification recipes
  63 | - tests/b07.spec.ts: customer test :117-124 is NOT skipped — asserts stub text
  64 |   /Customer creation is not available yet/; must be rewritten to assert create+auto-select.
  65 |   Only skip in file: D3 desktop-only :81. D6/D7/D8 :88-115 expects chips All(5)... (fresh mock seed/test).
  66 | - Recipes (AGENTS.md/justfile): lint-spec.py direct (no just lint-spec target in justfile);
  67 |   just check = tsc + cargo check; just verify = check + test-e2e (mock full) + cargo test;
  68 |   build gate = cd apps/pos && npm run build && npx astryx doctor --built dist.
```

## .agent/plan/b-07b-spec.md
````
   1 | ---
   2 | batch_id: "b-07b"
   3 | status: "READY"
   4 | rule_precedence: ["Locked Spec Invariants", "Compiler/Type Signatures", "Local Domain Skill", "Global AGENTS.md"]
   5 | scout_digest: ".agent/plan/b-07b-scout.md"
   6 | referenced_skills: [".agent/skill/pos-ui-astryx/SKILL.md", ".agent/skill/customer-settings-verify/SKILL.md"]
   7 | verify_triage: "triggered:.agent/skill/customer-settings-verify/SKILL.md"
   8 | term_bindings:
   9 |   lock: "zero-write shared setup freezing the §3 signatures (T1_interface_lock writes no files); not mutual exclusion, leases, or file locks"
  10 |   sync: "persistence round-trip: a settings/customer write is reflected by a later get/list after reload or DB reopen; not distributed consensus"
  11 |   atomic: "single SQLite statement/transaction for one customer_add INSERT or one settings UPDATE; partial writes never visible"
  12 |   cache: "no caching layer is introduced; MockPosApi localStorage state is the mock system of record, read through normalizeState on load"
  13 |   timeout: "no timers or retries are introduced; every call resolves or returns a typed Result<_, PosApiError>"
  14 |   retry: "the UI never auto-retries a failed addCustomer/updateStoreSettings; the user may resubmit, producing a new attempt"
  15 |   valid: "input passes the §4.2 parser guard (trimmed bounds, charset, digit counts) — never 'correct' in a business sense"
  16 | assumptions:
  17 |   - "SQLite migrations run in order and ensure_columns guards legacy DBs | check/fallback: cargo test migrations_apply_with_pragmas_and_version_cap (cap=7) + legacy_db_ensure_columns_adds_invoice_prefix fail if 0007 or the guard is missing"
  18 |   - "Mock localStorage available for MockPosApi persistence | check/fallback: existing try/catch in-memory fallback retained; Playwright mock runs fail closed on seed if unavailable"
  19 |   - "Existing backup/restore envelope carries the store_settings row | check/fallback: cargo test restore suites pass unchanged; no envelope format change in b-07b"
  20 |   - "Playwright 390x844 + 1280x800 projects configured | check/fallback: playwright.config.ts projects array verified at startup of the targeted b07 run"
  21 | tasks:
  22 |   - id: T1_interface_lock
  23 |     mode: shared
  24 |     priority: primary
  25 |     depends_on: []
  26 |     allowed_paths: []
  27 |     forbidden_paths: []
  28 |     verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  29 |   - id: T2_impl_rust
  30 |     mode: isolated
  31 |     priority: primary
  32 |     depends_on: [T1_interface_lock]
  33 |     allowed_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql"]
  34 |     forbidden_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx", "apps/pos/tests/b07.spec.ts"]
  35 |     verify: "bash -c 'cd apps/pos/src-tauri && cargo test'"
  36 |   - id: T3_impl_posapi_ts
  37 |     mode: isolated
  38 |     priority: primary
  39 |     depends_on: [T1_interface_lock]
  40 |     allowed_paths: ["apps/pos/src/services/posApi.ts", "apps/pos/tests/bridge.spec.ts"]
  41 |     forbidden_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src/App.tsx", "apps/pos/tests/b07.spec.ts"]
  42 |     verify: "just check"
  43 |   - id: T4_impl_app
  44 |     mode: isolated
  45 |     priority: primary
  46 |     depends_on: [T1_interface_lock, T3_impl_posapi_ts]
  47 |     allowed_paths: ["apps/pos/src/App.tsx"]
  48 |     forbidden_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src/services/posApi.ts", "apps/pos/tests/b07.spec.ts"]
  49 |     verify: "bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'"
  50 |   - id: T5_b07b_e2e_tests
  51 |     mode: isolated
  52 |     priority: primary
  53 |     depends_on: [T1_interface_lock, T3_impl_posapi_ts, T4_impl_app]
  54 |     allowed_paths: ["apps/pos/tests/b07.spec.ts"]
  55 |     forbidden_paths: ["apps/pos/src-tauri/src/lib.rs", "apps/pos/src/services/posApi.ts", "apps/pos/src/App.tsx"]
  56 |     verify: "bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts'"
  57 |   - id: TN_integration_seam
  58 |     mode: shared
  59 |     priority: primary
  60 |     depends_on: [T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b07b_e2e_tests]
  61 |     allowed_paths: []
  62 |     forbidden_paths: []
  63 |     verify: "just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "customer_add" apps/pos/src/services/posApi.ts && grep -q "async fn customer_add" apps/pos/src-tauri/src/lib.rs && grep -q "customer_add," apps/pos/src-tauri/src/lib.rs && grep -q "invoice_prefix" apps/pos/src/services/posApi.ts && grep -q "invoice_prefix" apps/pos/src-tauri/src/lib.rs"
  64 | ---
  65 | 
  66 | ## 1. Context, Scope Fence & Fragility
  67 | 
  68 | **Target Module:** `apps/pos` full stack seam — Rust/Tauri backend (`src-tauri/src/lib.rs` + sqlx migrations), TS API adapters (`src/services/posApi.ts`: `TauriPosApi` + `MockPosApi`), and App UI (`src/App.tsx`). This batch closes exactly the three items b-07 deferred with a Hard-Stop.
  69 | 
  70 | **Allowed Dependencies:**
  71 | - Rust: `sqlx` migrations + `ensure_columns` PRAGMA guard, existing `new_id()` (Uuid v4), `fetch_store_settings`/`store_settings_get_core` merge path, `PosResult` typed errors
  72 | - TS: existing `invoke('customer_add', { input })` / `invoke('store_settings_update', ...)` wiring, `toStoreSettings`/`fromNewStoreSettings` explicit mappers, MockPosApi `save()`/`normalizeState` localStorage persistence (`hal-khata-pos-v1`)
  73 | - UI: Astryx `TextInput` in `StoreSettingsSheet`, existing checkout `+ Add` flow and customers `Add customer` form (no new primitives)
  74 | 
  75 | **Forbidden Scope (Hard Fence):**
  76 | - ❌ No schema changes beyond adding `store_settings.invoice_prefix` (migration 0007 + ensure_columns guard); `customers` table shape is unchanged (phone already `TEXT NOT NULL`, no UNIQUE added — duplicate phones remain allowed)
  77 | - ❌ No new payment modes, GST rates, `Refund/Give` backend entries, or supplier/PO changes (b-06 semantics untouched)
  78 | - ❌ No backup envelope format change; the prefix rides the existing `store_settings` row in backup/restore
  79 | - ❌ No changes to checkout totals, FEFO, held bills, or the count-based sequence rule beyond substituting the prefix segment
  80 | - ❌ No new `PosApi` methods beyond `addCustomer`; no removal/rename of existing methods or error codes (one additive code, `max_customers`, per D8)
  81 | 
  82 | **Part–Whole Fragility:**
  83 | - **Migration 0007 / ensure_columns (invalidate):** if the column guard fails, DB open fails and the whole app is invalid — highest obligation priority; proven by the migration-cap cargo test.
  84 | - **Settings singleton merge (invalidate for settings+numbering):** `store_settings_update_core` merges partial input over the stored row; a prefix merge bug silently resets numbering/shops settings — must be atomic in one UPDATE.
  85 | - **addCustomer (degradable):** if creation fails, only the `+ Add` creation path degrades (inline typed error); existing customers, Walk-in (`customerId` absent), and khata flows remain sound.
  86 | - **Invoice numbering (invalidate):** a duplicated or reset sequence corrupts invoice identity — prefix changes must never reset the global sequence (D6).
  87 | 
  88 | **Allowed File Edits:**
  89 | - `apps/pos/src-tauri/src/lib.rs` — `customer_add` core/wrapper/handler, prefix in settings structs/fetch/merge/UPDATE + checkout-core prefix read, `MAX_CUSTOMERS`, `MaxCustomers` error variant, migration cap 6→7, cargo tests
  90 | - `apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql` — new migration (only the prefix column)
  91 | - `apps/pos/src/services/posApi.ts` — `NewCustomer` + `PosApi.addCustomer`, `TauriPosApi` invoke, `MockPosApi.addCustomer`, `StoreSettings.invoicePrefix` end-to-end (types, wire mappers, defaults/normalize, checkout numbering), `MAX_CUSTOMERS` + `'max_customers'`
  92 | - `apps/pos/tests/bridge.spec.ts` — 3-line parity-oracle fixture/expected update for the new `invoice_prefix`/`invoicePrefix` wire field (owned by T3, not T5)
  93 | - `apps/pos/src/App.tsx` — remove the tryAddCustomer cast/stub and call typed `api.addCustomer`; add Invoice Prefix field to `StoreSettingsSheet`
  94 | - `apps/pos/tests/b07.spec.ts` — rewrite the line-117 stub test into creation+auto-select; add settings-save/reload and prefixed-invoice-number tests
  95 | 
  96 | ---
  97 | 
  98 | ## 2. Locked Decisions & Proof Contract
  99 | 
 100 | | ID | Decision / Invariant | Witness Example | Counterexample (Must Fail) | Enforced By |
 101 | |----|----------------------|-----------------|----------------------------|-------------|
 102 | | D1 | Rust `customer_add`: `customer_add_core(state, NewCustomer) -> PosResult<Customer>` + `#[tauri::command] customer_add` wrapper registered in `generate_handler!`; id=`new_id()` (Uuid v4), `credit_balance_paise=0`, `updated_at=now_iso()`, `device_id=DEVICE_ID`; single INSERT, returns the created row | `customer_add_core({name:"Asha Rao", phone:Some("9999999999")})` → ok Customer{creditBalancePaise:0}; txn DB shows exactly 1 new row | Name blank/whitespace, name >80 chars, phone non-empty with <10 or >15 digits → `invalid_amount`, 0 rows written | `cargo test` customer_add core tests (in-memory sqlx, row-count delta assertions) |
 103 | | D2 | TS contract: `interface NewCustomer { name: string; phone?: string }`; `PosApi.addCustomer(input: NewCustomer): Promise<Result<Customer>>` on Tauri AND Mock; Tauri invokes `'customer_add'` with `{ input }` and passes `Customer` camelCase wire through unchanged | `tauri.addCustomer({name:"Asha Rao", phone:"9999999999"})` resolves `Customer` with generated id | Mock/Tauri signature drift or snake_case leak (`credit_balance_paise` in TS value) | `just check` (tsc over both implementers) + mock Playwright D6/D13 flow + TN parity gate grep (mock cannot prove the Tauri invoke string/`{input}` shape) |
 104 | | D3 | `MockPosApi.addCustomer` applies the identical §4.2 guards, appends with `uid('c')` + `creditBalancePaise:0`, calls `save()`; the created customer survives `normalizeState` reload (new MockPosApi over same localStorage) | Create in mock → reload page → customer still in `listCustomers()` with balance 0 | Create returns ok but row absent after reload, or in-memory-only | Playwright b07 creation test across `page.reload()` + unit-level normalize round-trip in test |
 105 | | D4 | Prefix persistence (Rust): migration `0007` adds `store_settings.invoice_prefix TEXT NOT NULL DEFAULT 'INV'`; `ensure_columns` gains the same guarded ALTER for legacy DBs; `MAX_MIGRATION_VERSION` 6→7 (assert tests updated in same task); `StoreSettings.invoice_prefix: String` and `StoreSettingsRow.invoice_prefix: String`, but `NewStoreSettings.invoice_prefix: Option<String>` (partial merge requires Option; a plain `String` would break prefix-less updates); `fetch_store_settings` SELECT/`store_settings_update_core` merge+UPDATE carry the field (merge rule: `None` keeps stored, `Some("")`/whitespace → `'INV'`, else normalized per §4.2) | Legacy DB at v6 → init_db → column exists default `'INV'`; update `{invoice_prefix:Some("RK-STORE")}` → get returns `"RK-STORE"` after reopen | Fresh migration without guard (or guard without migration) fails cap test; prefixed value lost on get-after-update | `cargo test migrations_apply_with_pragmas_and_version_cap` + settings round-trip core test + named legacy-guard test `legacy_db_ensure_columns_adds_invoice_prefix` (builds pre-0007 DB: settings row present, no column; runs init; asserts column exists with preserved `'INV'` default and existing row intact) |
 106 | | D5 | Prefix in TS settings contract: `StoreSettings.invoicePrefix: string` (non-null), `UpdateStoreSettingsInput.invoicePrefix?: string`, `RustStoreSettings.invoice_prefix?`/`RustNewStoreSettings.invoice_prefix?` (optional on wire for pre-0007 payloads), `toStoreSettings` defaults missing → `'INV'`, `fromNewStoreSettings` maps only when key present; Mock `defaultStoreSettings()` + `normalizeState` + `updateStoreSettings` carry it with the same empty→`'INV'` rule | `updateStoreSettings({invoicePrefix:" bill "})` → stored/returned `"BILL"`; `getStoreSettings()` after reload in mock still `"BILL"` | Wire mapper drops the field (always `'INV'` on Tauri path) or mock-only persistence | `just check` + Playwright settings save → reload → reopen sheet shows saved prefix (mock); cargo round-trip (D4) for Tauri |
 107 | | D6 | Sequential numbering with prefix: sequence source is unchanged — Rust `COUNT(*)+1` inside the checkout transaction, Mock persisted `invoiceSeq+1` — only the rendering changes to `{PREFIX}-{SEQ:04}` (min-width 4, grows past 9999); changing the prefix does NOT reset the sequence; prefix is read from persisted settings inside the same checkout (Rust: transaction-local `fetch_store_settings`; Mock: `state.storeSettings`) | Settings prefix `RK-STORE`, 2 prior invoices → next checkout invoiceNo `"RK-STORE-0003"`; then prefix→`INV` → next is `"INV-0004"` | Prefix change resets seq to 1 (duplicate numbers), or mock and Rust diverge on format | `cargo test --lib invoice_prefix` checkout-prefix test (playbook Run Command) + Playwright: set prefix, complete a mock checkout, History/receipt shows `{PREFIX}-0001` |
 108 | | D7 | App wiring: `tryAddCustomer` cast/stub deleted; a typed helper calls `api.addCustomer({name, phone})` directly, surfaces `res.error.message` inline, and on `ok` refreshes customers and auto-selects the new customer in checkout combobox (and shows it in Customers list); `StoreSettingsSheet` gains an "Invoice Prefix" `TextInput` bound to `settings.invoicePrefix`, saved via the existing `updateStoreSettings` payload; "Settings saved" notice only on `ok` | Checkout: type new name → `+ Add` → fill Name/Phone → Create → combobox shows the new customer selected; settings: set prefix `BILL`, Save, reopen sheet → `BILL` | Stub message "Customer creation is not available yet" still reachable, or save-failure shows success notice | Playwright b07 rewritten D6/D13 test (create+select assertions) + settings prefix reload test |
 109 | | D8 | Bounds & typed failures (both adapters, identical codes): name/phone/prefix guards per §4.2; `MAX_CUSTOMERS = 10000` (TS + Rust consts) — at cap, `addCustomer` fails `{code:'max_customers'}` with 0 rows written; new code added to TS `PosApiErrorCode` union and Rust `PosApiErrorCode::MaxCustomers` (serde `max_customers`); validation failures reuse `invalid_amount` (existing settings-validation precedent) | 10001st addCustomer (mock seeded near cap via fixture state) → `max_customers`; blank name → `invalid_amount` | Cap check after INSERT, cap in only one adapter, or UI truncating silently instead of surfacing the typed error | `cargo test` cap/bounds tests + mock Playwright invalid-input inline-error assertions + T5 cap case (mock state seeded at `MAX_CUSTOMERS` → next create fails `max_customers` inline, customer count unchanged — catches a missing/off-by-one mock cap) |
 110 | 
 111 | **Hard-Stop BLOCKED Rule:**
 112 | Any task that adds `PosApi` methods beyond `addCustomer`, changes existing error codes, touches GST rates/totals math, or alters tables other than the `invoice_prefix` column is **BLOCKED** — stop and report; do not improvise.
 113 | 
 114 | ---
 115 | 
 116 | ## 3. Locked Interfaces & Data Model
 117 | 
 118 | ### 3.1 Unique Identity & Tenant Scope
 119 | - **Customer identity:** `customers.id` TEXT PK, Uuid v4 (`new_id()` Rust / `uid('c')` Mock — mock ids keep the existing prefix convention). No tenant/namespace (single-store POS, unchanged). Phone is NOT unique: duplicate `(name, phone)` creates a second row with a distinct id.
 120 | - **Settings identity:** singleton row `store_settings.id = '1'` (both adapters); `invoicePrefix` lives only there — no per-user/per-invoice override.
 121 | - **Invoice identity:** `id` PK unchanged; `invoiceNo = {invoicePrefix}-{seq:04}` is display identity, sequence is global across prefixes (see D6).
 122 | 
 123 | ### 3.2 Core Invariants (Immutable)
 124 | ```ts
 125 | // Monetary/customer semantics unchanged from b-07 §3.2; additions:
 126 | export interface NewCustomer { name: string; phone?: string }
 127 | export const MAX_CUSTOMERS = 10000;
 128 | // StoreSettings gains: readonly invoicePrefix: string;  // non-null, default "INV"
 129 | // UpdateStoreSettingsInput gains: invoicePrefix?: string;
 130 | // PosApi gains: addCustomer(input: NewCustomer): Promise<Result<Customer>>;
 131 | // PosApiErrorCode gains: 'max_customers'
 132 | ```
 133 | ```rust
 134 | // lib.rs additions (signatures frozen by T1):
 135 | pub struct NewCustomer { pub name: String, pub phone: Option<String> } // snake_case wire
 136 | async fn customer_add_core(state: &DbState, input: NewCustomer) -> PosResult<Customer>
 137 | pub const MAX_CUSTOMERS: i64 = 10000;
 138 | pub const MAX_MIGRATION_VERSION: i64 = 7; // was 6
 139 | // StoreSettings.invoice_prefix: String (non-null); StoreSettingsRow.invoice_prefix: String;
 140 | // NewStoreSettings.invoice_prefix: Option<String> (None = keep stored value, partial-merge rule of D4)
 141 | ```
 142 | 
 143 | ### 3.3 Swappable Adapters (the only seams that may differ)
 144 | | Adapter | Interface | Implementation Location |
 145 | |---------|-----------|------------------------|
 146 | | `CustomerCreate` | `addCustomer(input: NewCustomer) -> Result<Customer>` | Rust `customer_add_core`+IPC `customer_add` (Tauri) / `MockPosApi.addCustomer` (mock); App calls the one `PosApi` method |
 147 | | `SettingsPrefix` | `getStoreSettings`/`updateStoreSettings` carry `invoicePrefix` | SQLite singleton (Tauri) / MockState.storeSettings in localStorage (mock) |
 148 | | `InvoiceNumbering` | `checkout` renders `invoiceNo` from persisted settings + unchanged sequence source | Rust checkout tx (`COUNT(*)+1`) / Mock `invoiceSeq+1` |
 149 | 
 150 | ### 3.4 Three Failure Absences (Typed Errors — No Exceptions)
 151 | | Failure Mode | Where | Typed Error / Fail-Closed Behavior |
 152 | |--------------|-------|-----------------------------------|
 153 | | **Uninitialized** | No `store_settings` row id='1' (fresh/legacy DB or cleared mock state) | `store_settings_get_core` seeds the singleton with `invoice_prefix='INV'` (existing behavior extended); Mock `normalizeState` defaults `invoicePrefix:'INV'`. Never a throw, never an empty prefix |
 154 | | **Expired/Deleted** | `checkout`/`recordPayment`/`listKhata` with a non-null `customerId` absent from customers (pre-existing b-07 rule) | Fail closed `{code:'not_found', message:'Customer not found'}`, inline error, no invoice/khata row; `addCustomer` never resurrects or overwrites an existing id (server-generated ids only) |
 155 | | **Forbidden Combinations** | (a) Invalid create: blank/>80-char name or bad phone digits → `invalid_amount`, 0 rows. (b) At `MAX_CUSTOMERS` → `max_customers`, 0 rows. (c) Invalid prefix (charset/length after normalize) → `invalid_amount`, settings row unchanged. (d) Pre-existing: Advance (`creditBalancePaise < 0`) + `credit_khata` → `invalid_payment_mode`, checkout blocked | All return `Result` errors (never panic/throw); UI shows the message inline and keeps the form open |
 156 | 
 157 | ---
 158 | 
 159 | ## 4. Boundary Contracts & Limits
 160 | 
 161 | ### 4.1 Internal Seam Invariants (unchanged unless listed)
 162 | | Boundary | Precondition | Postcondition | Max Bound | Typed Error |
 163 | |----------|--------------|---------------|-----------|-------------|
 164 | | `customer_add` (new) | NewCustomer passes §4.2 guards; `COUNT(customers) < MAX_CUSTOMERS` | Exactly 1 new `customers` row, balance 0, returned row == stored row | `MAX_CUSTOMERS=10000` | `invalid_amount`, `max_customers` |
 165 | | `store_settings_update` (extended) | Prefix, if present, normalizes per §4.2 (empty→`'INV'`) | Singleton row updated atomically; all other fields preserved per existing partial-merge rules | prefix ≤16 chars | `invalid_amount` |
 166 | | `checkout` (numbering only) | Cart valid; existing customer/payment-mode rules unchanged | `invoiceNo = {prefix}-{seq:04}` with seq from the pre-existing source; totals/FEFO untouched | seq grows unbounded (min-width 4) | unchanged (`empty_cart`, `not_found`, `invalid_payment_mode`, ...) |
 167 | | `recordPayment` / `listKhata` | `customerId` exists | unchanged | — | `invalid_amount`, `not_found` |
 168 | 
 169 | ### 4.2 Untrusted Input Bounds (identical in Rust and Mock)
 170 | | Input | Parser / Guard | Max Bound | Error Path |
 171 | |-------|----------------|-----------|------------|
 172 | | New customer name | `trim()`; must be 1..=80 Unicode code points (`chars().count()` Rust / `[...name].length` TS — NOT JS UTF-16 `.length`) | 80 code points | `invalid_amount` "Customer name is required" / "Customer name too long" |
 173 | | New customer phone | strip non-digits; empty → stored `""`; else 10..=15 digits | 15 digits | `invalid_amount` "Invalid phone" |
 174 | | Customer count | `COUNT(customers) >= MAX_CUSTOMERS` checked before INSERT, inside the same operation | 10000 | `max_customers` "Maximum customers reached (10000)" |
 175 | | Invoice prefix | `trim()` → uppercase; empty → `"INV"`; else regex `^[A-Z0-9][A-Z0-9-]{0,15}$` | 16 chars | `invalid_amount` "Invalid invoice prefix" |
 176 | | Shop name (existing) | unchanged guards | — | `invalid_amount` (existing) |
 177 | 
 178 | ### 4.3 Exact Typed Errors (additive only)
 179 | ```ts
 180 | export type PosApiErrorCode =
 181 |   | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
 182 |   | 'not_found' | 'empty_cart' | 'customer_required'
 183 |   | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers'   // NEW in b-07b
 184 |   | 'not_implemented' | 'printer_not_configured'
 185 |   | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict';
 186 | ```
 187 | Rust mirror: `PosApiErrorCode::MaxCustomers` (serde snake_case → `max_customers`). No other code changes. UI surfaces create/settings errors inline (never global toast), matching b-07 D10.
 188 | 
 189 | ### 4.4 Environment Assumptions (Each with Check/Fallback)
 190 | | Assumption | Check / Fallback |
 191 | |------------|------------------|
 192 | | Migrations apply in order 0001→0007 on fresh and upgraded DBs | `cargo test migrations_apply_with_pragmas_and_version_cap` (version==7) + `ensure_columns` guard for pre-0007 legacy DBs |
 193 | | Mock localStorage available in Playwright | existing storage try/catch; if unavailable, mock falls back to in-memory and reload-persistence test fails closed (test asserts reload visibility, never silently passes) |
 194 | | Existing 5-seed customer counts in b07 D6/D7/D8 test unaffected | creation test uses its own fresh page/context flow; chip-count assertions run before any creation in that test file's flow |
 195 | | Astryx doctor/build gate | `npm run build && npx astryx doctor --built dist` in T1/T4/TN verify; failure blocks delivery |
 196 | 
 197 | ---
 198 | 
 199 | **Handoff:** Spec is `READY`. Goldfish Round 3 PASS (blocking: 0) incl. /pramana verify playbook cited; ready for Worker.
 200 | 
 201 | ## 5. Factored Execution Tasks
 202 | 
 203 | | ID | Title | Mode | Depends On | Allowed Paths | Verify Command |
 204 | |----|-------|------|------------|---------------|----------------|
 205 | | T1_interface_lock | Shared interface lock (zero-write): §3 signatures frozen read-only (NewCustomer, addCustomer, invoicePrefix wire, MAX_CUSTOMERS/max_customers, migration 0007 naming); no file writes — downstream isolated tasks implement within these signatures and must not change them. | shared | [] | [] | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
 206 | | T2_impl_rust | Rust backend: `customer_add_core`+wrapper+handler registration; `invoice_prefix` column via migration 0007 + ensure_columns guard + cap 7 (incl. assert-test updates); prefix through settings structs/fetch/merge/UPDATE; checkout-core prefix rendering; `MAX_CUSTOMERS`/`MaxCustomers`; cargo tests for D1/D4/D6/D8 incl. named `legacy_db_ensure_columns_adds_invoice_prefix` (failing-test-first, real in-memory sqlx). | isolated | T1_interface_lock | apps/pos/src-tauri/src/lib.rs, apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql | `bash -c 'cd apps/pos/src-tauri && cargo test'` |
 207 | | T3_impl_posapi_ts | TS API layer (incl. bridge parity oracle fixture): `NewCustomer`, `PosApi.addCustomer`, `'max_customers'` + `MAX_CUSTOMERS`; `TauriPosApi` `customer_add` invoke; `MockPosApi.addCustomer` (identical §4.2 guards, `save()`); `invoicePrefix` through StoreSettings/Update/Rust wire types + to/from mappers + defaults/normalize/update + checkout numbering. | isolated | T1_interface_lock | apps/pos/src/services/posApi.ts, apps/pos/tests/bridge.spec.ts | `just check` |
 208 | | T4_impl_app | App UI: delete tryAddCustomer cast/stub, typed `api.addCustomer` helper with inline error + auto-select on success (checkout and Customers); `StoreSettingsSheet` Invoice Prefix TextInput persisted via existing save payload, shown only on ok. | isolated | T1_interface_lock, T3_impl_posapi_ts | apps/pos/src/App.tsx | `bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'` |
 209 | | T5_b07b_e2e_tests | Playwright (mock): rewrite b07.spec.ts:117 stub test → create customer via checkout +Add (and/or Customers form) asserting creation + auto-select + reload persistence; invalid name/phone inline errors; cap case seeding mock localStorage at MAX_CUSTOMERS=10000 asserting next create fails `max_customers` inline with count unchanged; settings: save Invoice Prefix → reload → reopen shows it; checkout invoiceNo uses saved prefix. Keep D6/D7/D8 seed-count test intact. | isolated | T1_interface_lock, T3_impl_posapi_ts, T4_impl_app | apps/pos/tests/b07.spec.ts | `bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts'` |
 210 | | TN_integration_seam | Cross-slice wiring: Rust customer_add/prefix ↔ TS adapters ↔ App ↔ mock e2e compose without drift (incl. migration cap and the deterministic parity gate in Verify: `customer_add` invoke in posApi.ts + `async fn customer_add`, `customer_add,` registration and `invoice_prefix` in lib.rs + `invoice_prefix` wire key in posApi.ts). The full `just verify` suite is run by the orchestrator outside the packet (packet commands cap at 120s); this seam verify stays fast and deterministic. Zero-write seam check. | shared | T1_interface_lock, T2_impl_rust, T3_impl_posapi_ts, T4_impl_app, T5_b07b_e2e_tests | [] | `just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "customer_add" apps/pos/src/services/posApi.ts && grep -q "async fn customer_add" apps/pos/src-tauri/src/lib.rs && grep -q "customer_add," apps/pos/src-tauri/src/lib.rs && grep -q "invoice_prefix" apps/pos/src/services/posApi.ts && grep -q "invoice_prefix" apps/pos/src-tauri/src/lib.rs` |
 211 | 
 212 | ---
 213 | 
 214 | **Status:** READY — Spec factored into execution tasks. Goldfish Round 3 PASS; ready for Worker.
````

## .agent/plan/b-07b-goldfish.md
```
   1 | # Goldfish Audit: b-07b
   2 | Verdict: PASS
   3 | Static Linter: PASS
   4 | Round: 4
   5 | 
   6 | ## Blocking Defects (Must Fix Before)
   7 | - None
   8 | 
   9 | ## Non-Blocking Notes
  10 | - None
  11 | 
  12 | ## Seam & Proof Readiness
  13 | - Locked Interfaces Verified Against Scout: YES
  14 | - Counterexamples & Failure Absences Complete: YES
  15 | - Isolated Write Paths & Seam Reassembly Sound: YES
  16 | - T3_impl_posapi_ts: allowed_paths includes apps/pos/tests/bridge.spec.ts (3-line parity-oracle update for invoice_prefix/invoicePrefix wire field); §1 Allowed File Edits documents it
  17 | - TN_integration_seam verify: changed from full `just verify` to `just check` + build/doctor + parity greps (incl. new `customer_add,` registration grep); audit-packet builder caps each command at 120s; full `just verify` remains orchestrator step outside packet
```

## AGENTS.md
```
   1 | # Hal-Khata — Agent Verification Recipes
   2 | 
   3 | ## Task Runner
   4 | - **Runner:** `just` (`/home/m/.nix-profile/bin/just`)
   5 | - **justfile:** `/home/m/hal-khata/justfile`
   6 | 
   7 | ## Toolchain & Environment
   8 | - **VCS:** `.jj` (Jujutsu) detected at `/home/m/hal-khata/.jj` (primary), `.git` also present
   9 | - **Python 3:** `/usr/bin/python3` — Python 3.12.3
  10 | - **just:** `/home/m/.nix-profile/bin/just`
  11 | - **git:** `/usr/bin/git`
  12 | - **jj:** `/home/linuxbrew/.linuxbrew/bin/jj`
  13 | - **Commit signing:** GPG signing requires `pinentry`; in headless/CI environments use `GIT_EDITOR=true` / `jj --no-pager commit -m "..."` without interactive prompts.
  14 | 
  15 | ## Verification Commands (copy-paste ready)
  16 | - **lint-spec:** `python3 ~/.agents/scripts/lint-spec.py .agent/plan/<batch-id>-spec.md`
  17 | - **lint-spec self-test:** `python3 ~/.agents/scripts/lint-spec.py --self-test`
  18 | - **typecheck (web):** `cd apps/pos && npx tsc --noEmit`  → `just check`
  19 | - **typecheck (desktop):** `cd apps/pos/src-tauri && cargo check`  → `just check`
  20 | - **unit tests (web/e2e):** `cd apps/pos && VITE_POS_MODE=mock npx playwright test`  → `just test-e2e`
  21 | - **unit tests (desktop):** `cd apps/pos/src-tauri && cargo test`  → `just verify` (runs check + test-e2e + cargo test)
  22 | - **full verify:** `just verify` (runs check, test-e2e, cargo test)
  23 | - **build:** `cd apps/pos && npm run build && npx astryx doctor --built dist`
  24 | 
  25 | ## Test-Hygiene Linter
  26 | - **Command:** none configured yet (repo-native static linter for shadowed duplicate tests / dead code not yet wired)
  27 | - **Status:** Add `just lint` or equivalent after selecting a linter for the npm + Rust stack.
  28 | 
  29 | ## Property-Testing Runner
  30 | - **Status:** MISSING (no hypothesis / fast-check / proptest / QuickCheck detected in this npm + Rust repo)
  31 | 
  32 | ## Scout Model Settings
  33 | - **Configured Scout model:** none set yet — add to this section when `/sutra` Stage 0 Scout is first run.
  34 | 
  35 | ## Spec Linter
  36 | - **Path:** `python3 ~/.agents/scripts/lint-spec.py` (global, passed self-test: 13/13)
  37 | - **just target:** `lint-spec` → `python3 ~/.agents/scripts/lint-spec.py .agent/plan/<batch-id>-spec.md`
```

## justfile
```
   1 | set shell := ["bash", "-euo", "pipefail", "-c"]
   2 | 
   3 | app_dir := "apps/pos"
   4 | 
   5 | default:
   6 |     @just --list
   7 | 
   8 | install:
   9 |     cd {{app_dir}} && npm install
  10 | 
  11 | dev-web:
  12 |     cd {{app_dir}} && VITE_POS_MODE=mock npm run dev -- --port 1420 --strictPort
  13 | 
  14 | dev-desktop:
  15 |     cd {{app_dir}} && cargo tauri dev
  16 | 
  17 | dev-android:
  18 |     cd {{app_dir}} && cargo tauri android dev
  19 | 
  20 | check:
  21 |     cd {{app_dir}} && npx tsc --noEmit
  22 |     cd {{app_dir}}/src-tauri && cargo check
  23 | 
  24 | test-e2e:
  25 |     cd {{app_dir}} && VITE_POS_MODE=mock npx playwright test
  26 | 
  27 | verify: check test-e2e
  28 |     cd {{app_dir}}/src-tauri && cargo test
  29 | 
  30 | build-apk:
  31 |     cd {{app_dir}} && cargo tauri android build --apk
```

## devenv.nix
```
   1 | 
   2 | { pkgs, lib, config, inputs, ... }:
   3 | 
   4 | let
   5 |   browsersJson = builtins.fromJSON (builtins.readFile "${pkgs.playwright-driver}/browsers.json");
   6 |   chromiumRev = (builtins.head (builtins.filter (b: b.name == "chromium") browsersJson.browsers)).revision;
   7 |   chromiumExec = "${pkgs.playwright-driver.browsers}/chromium-${chromiumRev}/chrome-linux64/chrome";
   8 | in
   9 | {
  10 |   languages.rust = {
  11 |     enable = true;
  12 |     channel = "stable";
  13 |     targets = [
  14 |       "aarch64-linux-android"
  15 |       "armv7-linux-androideabi"
  16 |       "x86_64-linux-android"
  17 |     ];
  18 |   };
  19 | 
  20 |   languages.javascript = {
  21 |     enable = true;
  22 |     npm.enable = true;
  23 |   };
  24 | 
  25 |   android = {
  26 |     enable = true;
  27 |     platforms.version = [ "35" "36" ];
  28 |     buildTools.version = [ "35.0.0" "36.0.0" ];
  29 |     ndk.enable = true;
  30 |     ndk.version = [ "27.2.12479018" ];
  31 |   };
  32 | 
  33 |   packages = with pkgs; [
  34 |     just
  35 |     pkg-config
  36 |     systemd
  37 |     sqlx-cli
  38 |     cargo-tauri
  39 |     webkitgtk_4_1
  40 |     libsoup_3
  41 |     gtk3
  42 |     glib
  43 |     cairo
  44 |     pango
  45 |     gdk-pixbuf
  46 |     librsvg
  47 |     openssl
  48 |     libayatana-appindicator
  49 |     xdotool
  50 |     playwright-driver.browsers
  51 |   ];
  52 | 
  53 |   env = {
  54 |     CARGO_HOME = "${config.devenv.state}/cargo";
  55 |     PLAYWRIGHT_BROWSERS_PATH = "${pkgs.playwright-driver.browsers}";
  56 |     PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS = "true";
  57 |     PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH = chromiumExec;
  58 |     WEBKIT_DISABLE_DMABUF_RENDERER = "1";
  59 |     SQLX_OFFLINE = "true";
  60 |   };
  61 | 
  62 |   enterShell = ''
  63 |     echo "--- Hal-Khata Dev Shell Ready ---"
  64 |     echo "rustc:        $(which rustc)"
  65 |     echo "cargo-tauri:  $(which cargo-tauri)"
  66 |     echo "ANDROID_HOME: $ANDROID_HOME"
  67 |     echo "Chromium:     $PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH"
  68 |   '';
  69 | }
```

## apps/pos/src-tauri/migrations/0007_b07b_customer_invoiceprefix.sql
```
   1 | -- b-07b: invoice prefix on the store_settings singleton (only schema change).
   2 | ALTER TABLE store_settings ADD COLUMN invoice_prefix TEXT NOT NULL DEFAULT 'INV';
```

## apps/pos/src-tauri/src/lib.rs
```
[SKIPPED: 388030 bytes exceeds 200000 limit]
```

## apps/pos/src/App.tsx
```
   1 | import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactElement } from "react";
   2 | import { convertFileSrc } from "@tauri-apps/api/core";
   3 | import { listen } from "@tauri-apps/api/event";
   4 | import { scan, cancel, Format } from "@tauri-apps/plugin-barcode-scanner";
   5 | import { AppShell } from "@astryxdesign/core/AppShell";
   6 | import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
   7 | // Custom inline SVG icons (b-07 D2): shapes copied as paths only, no icon library import.
   8 | import { Thumbnail } from "@astryxdesign/core/Thumbnail";
   9 | import { FileInput } from "@astryxdesign/core/FileInput";
  10 | import { TextArea } from "@astryxdesign/core/TextArea";
  11 | import { Collapsible } from "@astryxdesign/core/Collapsible";
  12 | import QRCode from "qrcode";
  13 | import { Heading, Text } from "@astryxdesign/core/Text";
  14 | import { VStack } from "@astryxdesign/core/VStack";
  15 | import { HStack } from "@astryxdesign/core/HStack";
  16 | import { Grid } from "@astryxdesign/core/Grid";
  17 | import { appCacheDir, join } from "@tauri-apps/api/path";
  18 | import { Popover } from "@astryxdesign/core/Popover";
  19 | import { shareFile, shareText } from "@choochmeque/tauri-plugin-sharekit-api";
  20 | import { openUrl } from "@tauri-apps/plugin-opener";
  21 | import { writeFile, BaseDirectory } from "@tauri-apps/plugin-fs";
  22 | import { parseImportInput } from "./utils/importParser";
  23 | import { useHidScanner } from "./utils/scannerHook";
  24 | import { Button } from "@astryxdesign/core/Button";
  25 | import { Badge } from "@astryxdesign/core/Badge";
  26 | import { TextInput } from "@astryxdesign/core/TextInput";
  27 | import { Selector } from "@astryxdesign/core/Selector";
  28 | import { BottomSheet } from "@astryxdesign/core/BottomSheet";
  29 | import { Drawer } from "@astryxdesign/core/Drawer";
  30 | import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
  31 | import { List, ListItem } from "@astryxdesign/core/List";
  32 | import { Card } from "@astryxdesign/core/Card";
  33 | import { Section } from "@astryxdesign/core/Section";
  34 | import { Layout, LayoutContent, LayoutFooter } from "@astryxdesign/core/Layout";
  35 | import { Table } from "@astryxdesign/core/Table";
  36 | import { useMediaQuery } from "@astryxdesign/core/hooks";
  37 | import {
  38 |   getPosApi, previewInvoiceTotals, lineGrossPaise, generateSku,
  39 |   type Product, type Customer, type CartItem, type HeldBill, type Invoice,
  40 |   type StockInsight, type KhataEntry, type Unit, type PosApi, type Result,
  41 |   type StoreSettings, type ProductBatch, type ImportProduct, type ImportResult,
  42 |   type PrintResult, type PrinterInfo, type StoreSettingsHardware, type ScanVariantItem,
  43 |   type RoundOffMode, type InsightsReport, type BackupArtifact, type GoogleDriveBackupInfo,
  44 | } from "./services/posApi";
  45 | 
  46 | // Bottom tab bar (b-03 D12/D13 + b-07 D1/D2): 1-word labels, custom SVG icons.
  47 | export type PosThemeSlug = "stone" | "y2k";
  48 | export const ThemeContext = createContext<{ currentTheme: PosThemeSlug; toggleTheme: () => void }>({
  49 |   currentTheme: "stone",
  50 |   toggleTheme: () => undefined,
  51 | });
  52 | export function usePosTheme() {
  53 |   return useContext(ThemeContext);
  54 | }
  55 | 
  56 | export type SvgIconName =
  57 |   | "bill" | "history" | "stock" | "khata" | "scan" | "account"
  58 |   | "pause" | "qr" | "camera" | "file" | "message" | "check" | "trash"
  59 |   | "sun" | "moon" | "chevron-down" | "close";
  60 | 
  61 | const ICON_PATHS: Record<SvgIconName, ReactElement> = {
  62 |   bill: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>),
  63 |   history: (<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>),
  64 |   stock: (<><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>),
  65 |   khata: (<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>),
  66 |   scan: (<><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M7 8v8" /><path d="M11 8v8" /><path d="M15 8v8" /><path d="M18 8v8" /></>),
  67 |   account: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></>),
  68 |   pause: (<><circle cx="12" cy="12" r="10" /><line x1="10" y1="15" x2="10" y2="9" /><line x1="14" y1="15" x2="14" y2="9" /></>),
  69 |   qr: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3z" /><path d="M21 14v.01" /><path d="M14 21v.01" /><path d="M21 21v.01" /><path d="M17 17h4v4h-4z" /></>),
  70 |   camera: (<><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></>),
  71 |   file: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M10 13c-.5.5-1 1-1 2s.5 1.5 1 2" /><path d="M14 13c.5.5 1 1 1 2s-.5 1.5-1 2" /></>),
  72 |   message: (<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></>),
  73 |   check: (<polyline points="20 6 9 17 4 12" />),
  74 |   trash: (<><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></>),
  75 |   sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></>),
  76 |   moon: (<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />),
  77 |   "chevron-down": (<polyline points="6 9 12 15 18 9" />),
  78 |   close: (<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>),
  79 | };
  80 | 
  81 | export function SvgIcon({ name }: { name: SvgIconName }) {
  82 |   return (
  83 |     <svg
  84 |       viewBox="0 0 24 24"
  85 |       fill="none"
  86 |       stroke="currentColor"
  87 |       strokeWidth={2}
  88 |       strokeLinecap="round"
  89 |       strokeLinejoin="round"
  90 |       aria-hidden="true"
  91 |       focusable="false"
  92 |       style={{ width: "1.5rem", height: "1.5rem", flexShrink: 0 }}
  93 |     >
  94 |       {ICON_PATHS[name]}
  95 |     </svg>
  96 |   );
  97 | }
  98 | 
  99 | const ROUTES = [
 100 |   { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
 101 |   { path: "/history", label: "History", icon: "history" as SvgIconName },
 102 |   { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
 103 |   { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
 104 | ] as const;
 105 | type RoutePath = (typeof ROUTES)[number]["path"];
 106 | // /insights is reachable from the Account drawer (Stats moved off bottom nav).
 107 | type AnyRoute = RoutePath | "/insights";
 108 | const ALL_PATHS: readonly AnyRoute[] = [...ROUTES.map((r) => r.path), "/insights"] as AnyRoute[];
 109 | 
 110 | // Theme tokens (--size-element-*) set control height; stepper width needs
 111 | // this single minWidth override to reach a 44px tap target (Decision D2).
 112 | const TAP_WIDTH = { minWidth: "2.8rem" } as const;
 113 | 
 114 | function fmt(paise: number): string {
 115 |   return `₹${(paise / 100).toFixed(2)}`;
 116 | }
 117 | // Signed currency for round-off display (e.g. -₹0.50, ₹0.20).
 118 | function fmtSigned(paise: number): string {
 119 |   return `${paise < 0 ? "-" : ""}₹${(Math.abs(paise) / 100).toFixed(2)}`;
 120 | }
 121 | function routeFromPath(): AnyRoute {
 122 |   const p = window.location.pathname;
 123 |   return ALL_PATHS.some((r) => r === p) ? (p as AnyRoute) : "/bill";
 124 | }
 125 | function stockBadge(p: Product): { label: string; variant: "success" | "warning" | "error" } {
 126 |   if (p.stockQty <= 0) return { label: "Out", variant: "error" };
 127 |   if (p.stockQty <= p.lowThreshold) return { label: "Low", variant: "warning" };
 128 |   return { label: "OK", variant: "success" };
 129 | }
 130 | function stepFor(unit: Unit): number { return unit === "g" ? 100 : 1; }
 131 | function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }
 132 | // b-07 D10: finite positive rupees -> paise, otherwise a typed inline Error.
 133 | function parseRupeesInput(v: string): { ok: true; paise: number } | { ok: false; error: string } {
 134 |   const rupees = Number(v.trim());
 135 |   if (v.trim() === "" || !Number.isFinite(rupees) || rupees <= 0) return { ok: false, error: "Enter valid amount" };
 136 |   const paise = Math.round(rupees * 100);
 137 |   if (!Number.isSafeInteger(paise)) return { ok: false, error: "Enter valid amount" };
 138 |   return { ok: true, paise };
 139 | }
 140 | // b-07 D9/D15: ISO -> local "23 Dec 2026, 10:40 AM".
 141 | function fmtDateTime(iso: string): string {
 142 |   const d = new Date(iso);
 143 |   if (Number.isNaN(d.getTime())) return iso;
 144 |   return d
 145 |     .toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true })
 146 |     .replace(/\b(am|pm)\b/i, (m) => m.toUpperCase());
 147 | }
 148 | // b-07 D8/D13: Advance (negative balance) shown as positive rupees, never "-₹".
 149 | function fmtBalance(paise: number): string {
 150 |   if (paise < 0) return `Advance ${fmt(-paise)}`;
 151 |   if (paise > 0) return `Due ${fmt(paise)}`;
 152 |   return "Settled";
 153 | }
 154 | function customerBadge(c: Customer): { label: string; variant: "error" | "warning" | "success" } {
 155 |   if (c.creditBalancePaise > 0) return { label: `Due ${fmt(c.creditBalancePaise)}`, variant: "error" };
 156 |   if (c.creditBalancePaise < 0) return { label: `Advance ${fmt(-c.creditBalancePaise)}`, variant: "warning" };
 157 |   return { label: "Settled", variant: "success" };
 158 | }
 159 | // b-07 D7: Due (highest first) -> Advance -> Settled.
 160 | function sortCustomers(list: Customer[]): Customer[] {
 161 |   const rank = (c: Customer) => (c.creditBalancePaise > 0 ? 0 : c.creditBalancePaise < 0 ? 1 : 2);
 162 |   return [...list].sort((a, b) => {
 163 |     const r = rank(a) - rank(b);
 164 |     if (r !== 0) return r;
 165 |     if (rank(a) === 0) return b.creditBalancePaise - a.creditBalancePaise;
 166 |     if (rank(a) === 1) return a.creditBalancePaise - b.creditBalancePaise;
 167 |     return a.name.localeCompare(b.name);
 168 |   });
 169 | }
 170 | // Product image sources: data URLs (mock/web) pass through; absolute Tauri
 171 | // paths load via the assetProtocol scope ($APPDATA/product_images/**).
 172 | function productImageSrc(product: Product): string | undefined {
 173 |   const path = product.imagePath;
 174 |   if (!path) return undefined;
 175 |   if (path.startsWith("data:")) return path;
 176 |   if (path.startsWith("/")) return convertFileSrc(path);
 177 |   return undefined;
 178 | }
 179 | 
 180 | function buildUpiUri(upiId: string, shopName: string, totalPaise: number, note: string): string {
 181 |   const am = (totalPaise / 100).toFixed(2);
 182 |   return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(shopName)}&am=${am}&cu=INR&tn=${encodeURIComponent(note)}`;
 183 | }
 184 | 
 185 | function UpiQrImage({ uri }: { uri: string }) {
 186 |   const [dataUrl, setDataUrl] = useState("");
 187 |   useEffect(() => {
 188 |     let cancelled = false;
 189 |     void QRCode.toDataURL(uri, { margin: 1, width: 256 })
 190 |       .then((u) => { if (!cancelled) setDataUrl(u); })
 191 |       .catch(() => { if (!cancelled) setDataUrl(""); });
 192 |     return () => { cancelled = true; };
 193 |   }, [uri]);
 194 |   if (!dataUrl) return null;
 195 |   return (
 196 |     <VStack gap={1} align="center">
 197 |       <Thumbnail src={dataUrl} alt="UPI QR code" label="UPI QR code" style={{ width: "10rem", height: "10rem" }} />
 198 |       <Text type="code" hasTabularNumbers>{uri}</Text>
 199 |     </VStack>
 200 |   );
 201 | }
 202 | 
 203 | function buildReceiptText(invoice: Invoice, products: Product[], shopName: string): string {
 204 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 205 |   const lines = [
 206 |     shopName,
 207 |     `Invoice ${invoice.invoiceNo}`,
 208 |     ...invoice.items.map((item) => `${nameOf(item.productId)} x${item.qty} ${fmt(lineGrossPaise(item))}`),
 209 |     `Subtotal ${fmt(invoice.subtotalPaise)}`,
 210 |     `CGST ${fmt(invoice.cgstPaise)}`,
 211 |     `SGST ${fmt(invoice.sgstPaise)}`,
 212 |     `Discount ${fmt(invoice.discountPaise)}`,
 213 |     `Round-off ${fmtSigned(invoice.roundOffPaise)}`,
 214 |     `Total ${fmt(invoice.totalPaise)}`,
 215 |     `Payment ${invoice.paymentMode}`,
 216 |   ];
 217 |   return lines.join("\n");
 218 | }
 219 | 
 220 | async function renderReceiptPng(invoice: Invoice, products: Product[], shopName: string): Promise<string> {
 221 |   const text = buildReceiptText(invoice, products, shopName);
 222 |   const lines = text.split("\n");
 223 |   const canvas = document.createElement("canvas");
 224 |   canvas.width = 640;
 225 |   canvas.height = Math.max(480, 80 + lines.length * 36);
 226 |   const ctx = canvas.getContext("2d");
 227 |   if (!ctx) throw new Error("Canvas unavailable");
 228 |   ctx.fillStyle = "white";
 229 |   ctx.fillRect(0, 0, canvas.width, canvas.height);
 230 |   ctx.fillStyle = "black";
 231 |   ctx.font = "28px monospace";
 232 |   lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
 233 |   return canvas.toDataURL("image/png");
 234 | }
 235 | 
 236 | // 256x256 WebP via canvas center-crop resize (b-03 D5).
 237 | async function resizeImageToWebp(file: File): Promise<string> {
 238 |   const url = URL.createObjectURL(file);
 239 |   try {
 240 |     const img = await new Promise<HTMLImageElement>((resolve, reject) => {
 241 |       const i = new Image();
 242 |       i.onload = () => resolve(i);
 243 |       i.onerror = () => reject(new Error("Could not read image"));
 244 |       i.src = url;
 245 |     });
 246 |     const canvas = document.createElement("canvas");
 247 |     canvas.width = 256; canvas.height = 256;
 248 |     const ctx = canvas.getContext("2d");
 249 |     if (!ctx) throw new Error("Canvas unavailable");
 250 |     const scale = Math.max(256 / img.width, 256 / img.height);
 251 |     const w = img.width * scale; const h = img.height * scale;
 252 |     ctx.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
 253 |     return canvas.toDataURL("image/webp", 0.85);
 254 |   } finally {
 255 |     URL.revokeObjectURL(url);
 256 |   }
 257 | }
 258 | 
 259 | const IMPORT_AI_PROMPT = `You are given a kirana shop stock list. Reply with ONLY a JSON array (no prose) of objects with these fields:
 260 | name (string), sellingPriceRupees (number, decimal rupees), costPriceRupees (number),
 261 | stockQty (number), unit ("pcs"|"kg"|"g"|"ltr"), gstRatePercent (0|5|12|18|28), barcode (string|null).
 262 | Example: [{"name":"Tata Salt 1kg","sellingPriceRupees":28,"costPriceRupees":24,"stockQty":50,"unit":"pcs","gstRatePercent":0,"barcode":"890100100001"}]`;
 263 | 
 264 | function Feedback({ message, isError }: { message: string; isError?: boolean }) {
 265 |   if (!message) return null;
 266 |   return <Badge label={message} variant={isError ? "error" : "success"} />;
 267 | }
 268 | 
 269 | export function App() {
 270 |   const { currentTheme, toggleTheme } = usePosTheme();
 271 |   const api = useMemo<PosApi>(() => getPosApi(), []);
 272 |   const [route, setRoute] = useState<AnyRoute>(() => routeFromPath());
 273 |   const [products, setProducts] = useState<Product[]>([]);
 274 |   const [customers, setCustomers] = useState<Customer[]>([]);
 275 |   const [cart, setCart] = useState<CartItem[]>([]);
 276 |   const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
 277 |   const [insights, setInsights] = useState<StockInsight[]>([]);
 278 |   const [insightsSummary, setInsightsSummary] = useState<InsightsReport | null>(null);
 279 |   const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
 280 |   const [globalError, setGlobalError] = useState("");
 281 |   const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
 282 |   const [checkoutOpen, setCheckoutOpen] = useState(false);
 283 |   const [settingsOpen, setSettingsOpen] = useState(false);
 284 |   const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
 285 |   const isMobile = useMediaQuery("(max-width: 47.99em)");
 286 | 
 287 |   const refresh = useCallback(async () => {
 288 |     const [p, c, cartRes, held, ins, settings, summary] = await Promise.all([
 289 |       api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
 290 |       api.getStoreSettings(), api.getInsightsSummary(),
 291 |     ]);
 292 |     if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
 293 |     if (c.ok) setCustomers(c.value);
 294 |     if (cartRes.ok) setCart(cartRes.value);
 295 |     if (held.ok) setHeldBills(held.value);
 296 |     if (ins.ok) setInsights(ins.value);
 297 |     if (summary.ok) setInsightsSummary(summary.value);
 298 |     if (settings.ok) setStoreSettings(settings.value);
 299 |   }, [api]);
 300 | 
 301 |   useEffect(() => { void refresh(); }, [refresh, route]);
 302 | 
 303 |   // Auto-print result listener hoisted to the top-level App shell (D17):
 304 |   // CheckoutSheet unmounts on close, so the listener must live here.
 305 |   useEffect(() => {
 306 |     let cancelled = false;
 307 |     let unlisten: (() => void) | undefined;
 308 |     listen<PrintResult>('printer:auto-print-result', (event) => {
 309 |       if (!event.payload.success) {
 310 |         setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
 311 |       }
 312 |     }).then((fn) => {
 313 |       if (cancelled) fn();
 314 |       else unlisten = fn;
 315 |     }).catch(() => { /* non-Tauri (mock/web) */ });
 316 |     return () => {
 317 |       cancelled = true;
 318 |       unlisten?.();
 319 |     };
 320 |   }, []);
 321 | 
 322 |   useEffect(() => {
 323 |     const onPop = () => setRoute(routeFromPath());
 324 |     window.addEventListener("popstate", onPop);
 325 |     return () => window.removeEventListener("popstate", onPop);
 326 |   }, []);
 327 | 
 328 |   const navigate = useCallback((path: AnyRoute) => (e?: { preventDefault?: () => void }) => {
 329 |     e?.preventDefault?.();
 330 |     window.history.pushState(null, "", path);
 331 |     setRoute(path);
 332 |   }, []);
 333 | 
 334 |   const totals = previewInvoiceTotals(cart, products);
 335 |   const cartCount = cart.reduce((s, i) => s + i.qty, 0);
 336 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 337 | 
 338 |   return (
 339 |     <>
 340 |       <style>{`.app-shell-main::-webkit-scrollbar,main::-webkit-scrollbar{width:8px} .app-shell-main::-webkit-scrollbar-thumb,main::-webkit-scrollbar-thumb{background:var(--color-border)}`}</style>
 341 |     <AppShell
 342 |       contentPadding={4}
 343 |       topNav={
 344 |         <TopNav
 345 |           label="Main"
 346 |           heading={<TopNavHeading heading={shopName} />}
 347 |           endContent={
 348 |             <HStack gap={1} vAlign="center">
 349 |               <Button
 350 |                 label={currentTheme === "stone" ? "Switch to Y2K theme" : "Switch to Stone theme"}
 351 |                 isIconOnly
 352 |                 size="lg"
 353 |                 variant="ghost"
 354 |                 icon={<SvgIcon name={currentTheme === "stone" ? "sun" : "moon"} />}
 355 |                 onClick={toggleTheme}
 356 |               />
 357 |               <Button
 358 |                 label="Account"
 359 |                 isIconOnly
 360 |                 size="lg"
 361 |                 variant="ghost"
 362 |                 icon={<SvgIcon name="account" />}
 363 |                 onClick={() => setAccountDrawerOpen(true)}
 364 |               />
 365 |             </HStack>
 366 |           }
 367 |         />
 368 |       }
 369 |     >
 370 |       <Layout
 371 |         height="fill"
 372 |         contentWidth="26.25rem"
 373 |         footer={
 374 |           <LayoutFooter hasDivider padding={2} label="Bottom bar">
 375 |             <VStack gap={2}>
 376 |               {route === "/bill" && (
 377 |                 <HStack gap={3} vAlign="center" justify="between">
 378 |                   <Text type="large" weight="bold" hasTabularNumbers>
 379 |                     {`${fmt(totals.totalPaise)} • ${cartCount} item${cartCount === 1 ? "" : "s"}`}
 380 |                   </Text>
 381 |                   <Button label="Checkout" variant="primary" size="lg" isDisabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} />
 382 |                 </HStack>
 383 |               )}
 384 |               <nav aria-label="Primary navigation">
 385 |                 <Grid columns={4} gap={0} width="100%">
 386 |                   {ROUTES.map((r) => {
 387 |                     const isActive = route === r.path;
 388 |                     return (
 389 |                       <Button
 390 |                         key={r.path}
 391 |                         label={r.label}
 392 |                         size="lg"
 393 |                         variant="ghost"
 394 |                         width="100%"
 395 |                         onClick={() => navigate(r.path)()}
 396 |                       >
 397 |                         <VStack gap={0} align="center">
 398 |                           <span
 399 |                             style={{
 400 |                               display: "inline-flex",
 401 |                               alignItems: "center",
 402 |                               justifyContent: "center",
 403 |                               width: "3.5rem",
 404 |                               height: "2rem",
 405 |                               borderRadius: "var(--radius-full)",
 406 |                               background: isActive ? "var(--color-accent)" : "transparent",
 407 |                               color: isActive ? "var(--color-on-accent)" : "inherit",
 408 |                             }}
 409 |                           >
 410 |                             <SvgIcon name={r.icon} />
 411 |                           </span>
 412 |                           <Text type="supporting" {...(isActive ? { weight: "bold" as const } : {})}>{r.label}</Text>
 413 |                         </VStack>
 414 |                       </Button>
 415 |                     );
 416 |                   })}
 417 |                 </Grid>
 418 |               </nav>
 419 |             </VStack>
 420 |           </LayoutFooter>
 421 |         }
 422 |       >
 423 |         <LayoutContent>
 424 |           <VStack gap={4}>
 425 |             <Feedback message={globalError} isError />
 426 |             {route === "/bill" && (
 427 |               <BillScreen api={api} products={products} cart={cart} heldBills={heldBills} customers={customers}
 428 |                 refresh={refresh} lastInvoice={lastInvoice} storeSettings={storeSettings}
 429 |                 onCheckout={() => setCheckoutOpen(true)}
 430 |                 onNewBill={() => setLastInvoice(null)}
 431 |                 settingsOpen={settingsOpen || accountDrawerOpen} checkoutOpen={checkoutOpen} isMobile={isMobile} />
 432 |             )}
 433 |             {route === "/history" && (
 434 |               <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} />
 435 |             )}
 436 |             {route === "/inventory" && (
 437 |               <InventoryScreen api={api} products={products} refresh={refresh} isMobile={isMobile} />
 438 |             )}
 439 |             {route === "/insights" && (
 440 |               <InsightsScreen products={products} insights={insights} summary={insightsSummary} />
 441 |             )}
 442 |             {route === "/customers" && (
 443 |               <CustomersScreen api={api} customers={customers} refresh={refresh} isMobile={isMobile} />
 444 |             )}
 445 |           </VStack>
 446 |         </LayoutContent>
 447 |       </Layout>
 448 |       <CheckoutSheet
 449 |         api={api} products={products} cart={cart} customers={customers} storeSettings={storeSettings}
 450 |         onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
 451 |         isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
 452 |         onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
 453 |         refresh={refresh}
 454 |       />
 455 |       <StoreSettingsSheet
 456 |         api={api} settings={storeSettings}
 457 |         isOpen={settingsOpen} onOpenChange={setSettingsOpen}
 458 |         onSaved={() => void refresh()} isMobile={isMobile}
 459 |       />
 460 |       {accountDrawerOpen && (
 461 |         <AccountDrawer
 462 |           api={api} settings={storeSettings} summary={insightsSummary}
 463 |           isOpen={accountDrawerOpen}
 464 |           onOpenChange={setAccountDrawerOpen}
 465 |           onOpenSettings={() => { setAccountDrawerOpen(false); setSettingsOpen(true); }}
 466 |           onOpenInsights={() => { setAccountDrawerOpen(false); navigate("/insights")(); }}
 467 |           onSaved={() => void refresh()}
 468 |         />
 469 |       )}
 470 |     </AppShell>
 471 |     </>
 472 |   );
 473 | }
 474 | 
 475 | function useAction() {
 476 |   const [error, setError] = useState("");
 477 |   const [notice, setNotice] = useState("");
 478 |   const run = useCallback(async <T,>(action: () => Promise<Result<T>>, success?: string): Promise<Result<T> | null> => {
 479 |     const res = await action();
 480 |     if (res.ok) { setError(""); if (success) setNotice(success); return res; }
 481 |     setNotice(""); setError(res.error.message); return res;
 482 |   }, []);
 483 |   return { error, notice, setError, setNotice, run };
 484 | }
 485 | 
 486 | function Receipt({ invoice, products, storeSettings, onNewBill, hideShareOnWhatsApp }: {
 487 |   invoice: Invoice; products: Product[]; storeSettings?: StoreSettings | null;
 488 |   onNewBill?: () => void;
 489 |   hideShareOnWhatsApp?: boolean;
 490 | }) {
 491 |   const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
 492 |   const shopName = storeSettings?.shopName ?? "Hal-Khata";
 493 |   const [receiptPng, setReceiptPng] = useState("");
 494 | 
 495 |   const shareOnWhatsApp = async () => {
 496 |     const pngDataUrl = await renderReceiptPng(invoice, products, shopName).catch(() => "");
 497 |     if (!pngDataUrl) return;
 498 |     setReceiptPng(pngDataUrl);
 499 |     const text = buildReceiptText(invoice, products, shopName);
 500 |     const fileName = `receipt-${invoice.invoiceNo}.png`;
 501 | 
 502 |     // 1. Write PNG bytes to a real cache file (required for sharekit on Android).
 503 |     let tempFilePath: string | null = null;
 504 |     try {
 505 |       const base64 = pngDataUrl.split(",")[1] || pngDataUrl;
 506 |       const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
 507 |       await writeFile(fileName, bytes, { baseDir: BaseDirectory.Cache });
 508 |       const cacheDir = await appCacheDir();
 509 |       tempFilePath = await join(cacheDir, fileName);
 510 |     } catch { /* fall through to wa.me */ }
 511 | 
 512 |     // 2. Native share via tauri-plugin-sharekit (real file path).
 513 |     if (tempFilePath) {
 514 |       try {
 515 |         await shareFile(`file://${tempFilePath}`, { mimeType: "image/png", title: text });
 516 |         return; // Success on device
 517 |       } catch { /* fall through to wa.me */ }
 518 |     }
 519 | 
 520 |     // 3. Fallback: wa.me via tauri-plugin-opener openUrl.
 521 |     try {
 522 |       await openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
 523 |       return;
 524 |     } catch { /* fall through to browser */ }
 525 | 
 526 |     // 4. Last resort (mock/web): download PNG + window.open wa.me.
 527 |     const a = document.createElement("a");
 528 |     a.href = pngDataUrl;
 529 |     a.download = fileName;
 530 |     document.body.appendChild(a);
 531 |     a.click();
 532 |     a.remove();
 533 |     window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
 534 |   };
 535 | 
 536 |   return (
 537 |     <Card padding={3}>
 538 |       <VStack gap={1}>
 539 |         <Heading level={3} id="receipt-heading" tabIndex={-1}>58mm Thermal Receipt</Heading>
 540 |         <Badge label="Paid" variant="success" />
 541 |         <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
 542 |         <Text type="body" display="block">{shopName}</Text>
 543 |         {invoice.items.map((item) => (
 544 |           <Text key={item.productId} type="code" display="block">
 545 |             {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
 546 |           </Text>
 547 |         ))}
 548 |         <Text type="code" display="block" justify="end">{`Subtotal  ${fmt(invoice.subtotalPaise)}`}</Text>
 549 |         <Text type="code" display="block" justify="end">{`CGST  ${fmt(invoice.cgstPaise)}`}</Text>
 550 |         <Text type="code" display="block" justify="end">{`SGST  ${fmt(invoice.sgstPaise)}`}</Text>
 551 |         <Text type="code" display="block" justify="end">{`Discount  ${fmt(invoice.discountPaise)}`}</Text>
 552 |         <Text type="code" display="block" justify="end">{`Round-off  ${fmtSigned(invoice.roundOffPaise)}`}</Text>
 553 |         <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
 554 |         <Text type="code" display="block" justify="end">{`Payment  ${invoice.paymentMode}`}</Text>
 555 |         {invoice.paymentMode === "upi" && storeSettings?.upiId && (
 556 |           <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
 557 |         )}
 558 |         {receiptPng && (
 559 |           <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
 560 |         )}
 561 |         <HStack gap={2} wrap="wrap">
 562 |           {!hideShareOnWhatsApp && (
 563 |             <Button label="Share on WhatsApp" variant="secondary" size="lg"
 564 |               icon={<SvgIcon name="message" />} onClick={() => void shareOnWhatsApp()} />
 565 |           )}
 566 |           {onNewBill && (
 567 |             <Button label="New Bill" variant="primary" size="lg" icon={<SvgIcon name="check" />} onClick={onNewBill} />
 568 |           )}
 569 |         </HStack>
 570 |       </VStack>
 571 |     </Card>
 572 |   );
 573 | }
 574 | 
 575 | function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }: {
 576 |   api: PosApi; settings: StoreSettings | null;
 577 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSaved: () => void;
 578 |   isMobile: boolean;
 579 | }) {
 580 |   const [shopName, setShopName] = useState("");
 581 |   const [upiId, setUpiId] = useState("");
 582 |   const [phone, setPhone] = useState("");
 583 |   const [address, setAddress] = useState("");
 584 |   const [gstin, setGstin] = useState("");
 585 |   const [hardware, setHardware] = useState<StoreSettingsHardware>({
 586 |     printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
 587 |   });
 588 |   const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
 589 |   const [scannerTestValue, setScannerTestValue] = useState("");
 590 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
 591 |   const [invoicePrefix, setInvoicePrefix] = useState("");
 592 |   const { error, notice, setError, run } = useAction();
 593 | 
 594 |   // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
 595 |   useHidScanner({
 596 |     enabled: isOpen && !isMobile,
 597 |     onScan: (code) => setScannerTestValue(code),
 598 |   });
 599 | 
 600 |   useEffect(() => {
 601 |     if (isOpen && settings) {
 602 |       setShopName(settings.shopName);
 603 |       setUpiId(settings.upiId ?? "");
 604 |       setPhone(settings.phone ?? "");
 605 |       setAddress(settings.address ?? "");
 606 |       setGstin(settings.gstin ?? "");
 607 |       setHardware(settings.hardware);
 608 |       setRoundOffMode(settings.roundOffMode ?? "customer");
 609 |       setInvoicePrefix(settings.invoicePrefix);
 610 |       setError("");
 611 |     }
 612 |   }, [isOpen, settings, setError]);
 613 | 
 614 |   const refreshPrinters = async () => {
 615 |     const res = await api.listPrinters();
 616 |     if (res.ok) setPrinters(res.value); else setError(res.error.message);
 617 |   };
 618 | 
 619 |   const upiReady = upiId.trim() !== "";
 620 | 
 621 |   return (
 622 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
 623 |       <VStack gap={3}>
 624 |         <Heading level={2}>Store Settings</Heading>
 625 |         <Feedback message={error} isError />
 626 |         <Feedback message={notice} />
 627 |         <TextInput label="Shop name" value={shopName} onChange={(v) => setShopName(v)} />
 628 |         <TextInput label="UPI ID (VPA)" placeholder="shop@okbank" value={upiId} onChange={(v) => setUpiId(v)} />
 629 |         <Badge
 630 |           label={upiReady ? "Dynamic UPI QR active" : "UPI QR needs setup"}
 631 |           variant={upiReady ? "success" : "warning"}
 632 |         />
 633 |         <TextInput label="Phone" value={phone} onChange={(v) => setPhone(v)} />
 634 |         <TextInput label="Address" value={address} onChange={(v) => setAddress(v)} />
 635 |         <TextInput label="GSTIN" value={gstin} onChange={(v) => setGstin(v)} />
 636 |         <TextInput label="Invoice Prefix" value={invoicePrefix} onChange={setInvoicePrefix} />
 637 |         <Selector label="Rounding mode" options={[
 638 |           { value: "customer", label: "Customer-Favored" },
 639 |           { value: "shop", label: "Shop-Favored" },
 640 |           { value: "off", label: "Off / Manual" },
 641 |         ]} value={roundOffMode} onChange={(v) => setRoundOffMode((v as RoundOffMode | null) ?? "customer")} />
 642 |         {settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress && (
 643 |           <HStack gap={2} vAlign="center" wrap="wrap">
 644 |             <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
 645 |             <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
 646 |               const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
 647 |               if (res?.ok) onSaved();
 648 |             }} />
 649 |           </HStack>
 650 |         )}
 651 |         <Section>
 652 |           <VStack gap={3}>
 653 |             <Heading level={2}>Counter Hardware</Heading>
 654 |             <Selector
 655 |               label="Paper Width"
 656 |               options={[
 657 |                 { value: "58", label: "58mm (32 chars)" },
 658 |                 { value: "80", label: "80mm (48 chars)" },
 659 |               ]}
 660 |               value={String(hardware.paperWidth)}
 661 |               onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
 662 |             />
 663 |             <HStack gap={2} wrap="wrap" vAlign="center">
 664 |               <Text type="label">Printer</Text>
 665 |               <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
 666 |             </HStack>
 667 |             {printers.length === 0 && (
 668 |               <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
 669 |             )}
 670 |             <List hasDividers>
 671 |               {printers.map((p) => (
 672 |                 <ListItem key={p.id} label={p.name}
 673 |                   description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
 674 |                   endContent={
 675 |                     <Button
 676 |                       label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
 677 |                       size="lg"
 678 |                       variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
 679 |                       onClick={() => setHardware({
 680 |                         ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
 681 |                       })}
 682 |                     />
 683 |                   } />
 684 |               ))}
 685 |             </List>
 686 |             <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
 687 |               const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
 688 |               if (saved?.ok) {
 689 |                 onSaved();
 690 |                 const test = await api.printTestReceipt();
 691 |                 if (!test.ok) setError(test.error.message);
 692 |                 else if (!test.value.success) setError(test.value.message ?? "Test print failed");
 693 |                 else setError("");
 694 |               }
 695 |             }} />
 696 |             <HStack gap={2} vAlign="center" wrap="wrap">
 697 |               <Text type="label">Auto-Print on Checkout</Text>
 698 |               <Button
 699 |                 label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
 700 |                 variant={hardware.autoPrint ? 'primary' : 'ghost'}
 701 |                 size="lg"
 702 |                 onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
 703 |               />
 704 |             </HStack>
 705 |             <VStack gap={1}>
 706 |               <Text type="label">Desktop Scanner Test</Text>
 707 |               <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
 708 |               <Text type="body" color="secondary">
 709 |                 {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
 710 |               </Text>
 711 |             </VStack>
 712 |           </VStack>
 713 |         </Section>
 714 |         <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
 715 |           const res = await run(() => api.updateStoreSettings({
 716 |             shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware, roundOffMode, invoicePrefix,
 717 |           }), "Settings saved");
 718 |           if (res?.ok) { onSaved(); onOpenChange(false); }
 719 |         }} />
 720 |       </VStack>
 721 |     </BottomSheet>
 722 |   );
 723 | }
 724 | 
 725 | function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill, settingsOpen, checkoutOpen, isMobile }: {
 726 |   api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
 727 |   customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
 728 |   storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
 729 |   settingsOpen: boolean; checkoutOpen: boolean; isMobile: boolean;
 730 | }) {
 731 |   const [query, setQuery] = useState("");
 732 |   const [searchDismissed, setSearchDismissed] = useState(false);
 733 |   const [isScanning, setIsScanning] = useState(false);
 734 |   const [variantModalOpenState, setVariantModalOpen] = useState(false);
 735 |   const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
 736 |   const [fractionalItem, setFractionalItem] = useState<CartItem | null>(null);
 737 |   const [fractionalQty, setFractionalQty] = useState("");
 738 |   const { error, notice, setError, run } = useAction();
 739 |   const searchRef = useRef<HTMLInputElement | null>(null);
 740 |   const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
 741 |   const results = products.filter((p) =>
 742 |     p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
 743 |   const totals = previewInvoiceTotals(cart, products);
 744 | 
 745 |   const addAndRefocus = async (productId: string, batchId?: string | null) => {
 746 |     const res = await run(() => api.addToCart(productId, 1, batchId));
 747 |     if (res?.ok) {
 748 |       setQuery("");
 749 |       await refresh();
 750 |       searchRef.current?.focus();
 751 |     }
 752 |   };
 753 | 
 754 |   const handleScan = async (code: string) => {
 755 |     const res = await api.resolveScanCode(code);
 756 |     if (!res.ok) { setError(res.error.message); return; }
 757 |     setError("");
 758 |     switch (res.value.type) {
 759 |       case 'batch':
 760 |         await addAndRefocus(res.value.productId, res.value.batchId);
 761 |         break;
 762 |       case 'product':
 763 |         await addAndRefocus(res.value.productId);
 764 |         break;
 765 |       case 'variant':
 766 |         setVariantProducts(res.value.products);
 767 |         setVariantModalOpen(true);
 768 |         break;
 769 |       case 'not_found':
 770 |         setError(`No item found for code ${res.value.code}`);
 771 |         break;
 772 |     }
 773 |   };
 774 | 
 775 |   // HID wedge is gated OFF whenever any sheet/modal is open (D16).
 776 |   useHidScanner({
 777 |     enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen,
 778 |     minBurstChars: 4,
 779 |     maxInterKeystrokeMs: 45,
 780 |     onScan: (code) => { void handleScan(code); },
 781 |   });
 782 | 
 783 |   const startMobileScan = async () => {
 784 |     // Desktop: HID wedge is primary; the button resolves the typed code
 785 |     // (preserves the typed-search scan path). Non-Tauri (mock/web) also
 786 |     // falls back to the typed code since no camera plugin is available.
 787 |     const inTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
 788 |     if (!isMobile || !inTauri) {
 789 |       await scanCode();
 790 |       return;
 791 |     }
 792 |     setIsScanning(true);
 793 |     document.documentElement.classList.add('scanning');
 794 |     document.body.classList.add('scanning');
 795 |     try {
 796 |       const result = await scan({
 797 |         windowed: true,
 798 |         formats: [Format.QRCode, Format.EAN13, Format.EAN8, Format.Code128, Format.UPC_A],
 799 |       });
 800 |       if (result?.content) await handleScan(result.content);
 801 |     } catch (err: unknown) {
 802 |       const msg = err instanceof Error ? err.message : String(err);
 803 |       if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
 804 |     } finally {
 805 |       document.documentElement.classList.remove('scanning');
 806 |       document.body.classList.remove('scanning');
 807 |       setIsScanning(false);
 808 |     }
 809 |   };
 810 | 
 811 |   const stopMobileScan = async () => {
 812 |     try { await cancel(); }
 813 |     catch { /* already closed */ }
 814 |     finally {
 815 |       document.documentElement.classList.remove('scanning');
 816 |       document.body.classList.remove('scanning');
 817 |       setIsScanning(false);
 818 |     }
 819 |   };
 820 | 
 821 |   // Scan: resolve typed/scanned code (batch QR, factory barcode, or SKU);
 822 |   // with an empty query, simulate a scan of the first search result.
 823 |   const scanCode = async () => {
 824 |     const code = query.trim();
 825 |     if (code !== "") {
 826 |       await handleScan(code);
 827 |       return;
 828 |     }
 829 |     const first = results[0] ?? products[0];
 830 |     if (first) void addAndRefocus(first.id);
 831 |   };
 832 | 
 833 |   const nextHoldLabel = () => {
 834 |     let n = heldBills.length + 1;
 835 |     let label = `Held ${n}`;
 836 |     while (heldBills.some((b) => b.label === label)) { n += 1; label = `Held ${n}`; }
 837 |     return label;
 838 |   };
 839 | 
 840 |   const changeQty = async (item: CartItem, delta: number) => {
 841 |     const product = productById.get(item.productId);
 842 |     const step = product ? stepFor(product.unit) : 1;
 843 |     const next = Math.round((item.qty + delta * step) * 1000) / 1000;
 844 |     if (next <= 0) { await run(() => api.removeCartItem(item.productId)); }
 845 |     else { await run(() => api.updateCartItem(item.productId, next)); }
 846 |     await refresh();
 847 |   };
 848 | 
 849 |   return (
 850 |     <VStack gap={4}>
 851 |       <Heading level={1}>Billing</Heading>
 852 |       <Feedback message={error} isError />
 853 |       <Feedback message={notice} />
 854 |       {lastInvoice && (
 855 |         <Receipt invoice={lastInvoice} products={products} storeSettings={storeSettings}
 856 |           onNewBill={() => { setQuery(""); onNewBill?.(); }} />
 857 |       )}
 858 |       <Section>
 859 |         <VStack gap={3}>
 860 |           <HStack gap={2} vAlign="center" wrap="wrap">
 861 |             <Popover
 862 |               label="Product search results"
 863 |               placement="below"
 864 |               alignment="start"
 865 |               hasLightDismiss
 866 |               hasEscapeDismiss
 867 |               hasCloseButton={false}
 868 |               hasAutoFocus={false}
 869 |               width="auto"
 870 |               padding={2}
 871 |               isOpen={query.trim() !== "" && results.length > 0 && !searchDismissed}
 872 |               onOpenChange={(o) => setSearchDismissed(!o)}
 873 |               content={
 874 |                 <VStack gap={1} width="auto">
 875 |                   <List hasDividers>
 876 |                     {results.slice(0, 4).map((p) => (
 877 |                       <ListItem key={p.id} label={p.name} data-testid="autocomplete-row"
 878 |                         description={<Text type="supporting" hasTabularNumbers>{`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}</Text>}
 879 |                         startContent={
 880 |                           <Thumbnail
 881 |                             src={productImageSrc(p)}
 882 |                             alt={`${p.name} photo`} label={p.name} style={{ width: "2.8rem", height: "2.8rem" }}
 883 |                           />
 884 |                         }
 885 |                         endContent={<Button label={`Add ${p.name}`} size="lg" variant="secondary" onClick={() => void addAndRefocus(p.id)}>+ Add</Button>} />
 886 |                     ))}
 887 |                   </List>
 888 |                   <Text type="supporting" color="secondary">{`Showing top ${Math.min(4, results.length)} of ${results.length} — type to narrow`}</Text>
 889 |                 </VStack>
 890 |               }
 891 |             >
 892 |               <HStack gap={1} vAlign="center">
 893 |                 <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
 894 |                   onChange={(v) => { setQuery(v); setSearchDismissed(false); }} ref={searchRef} />
 895 |                 <Button label="Show search results" size="lg" variant="ghost" isIconOnly
 896 |                   icon={<SvgIcon name="chevron-down" />} />
 897 |               </HStack>
 898 |             </Popover>
 899 |             <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
 900 |               icon={<SvgIcon name="scan" />} onClick={() => { void startMobileScan(); }} />
 901 |           </HStack>
 902 |         </VStack>
 903 |       </Section>
 904 |       <Section>
 905 |         <VStack gap={3}>
 906 |           <Heading level={2}>Cart</Heading>
 907 |           {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
 908 |           <List hasDividers>
 909 |             {cart.map((item) => {
 910 |               const p = productById.get(item.productId);
 911 |               const overStock = p !== undefined && item.qty > p.stockQty;
 912 |               const isFractional = p?.unit === "kg" || p?.unit === "g" || p?.unit === "ltr";
 913 |               return (
 914 |                 <ListItem key={item.productId}
 915 |                   label={p?.name ?? item.productId}
 916 |                   description={`${item.qty} ${p?.unit ?? ""} • ${fmt(lineGrossPaise(item))}`}
 917 |                   endContent={
 918 |                     <VStack gap={1} align="end">
 919 |                       {overStock && (
 920 |                         <Badge label={p.stockQty <= 0 ? "0 in stock" : `Only ${p.stockQty} left`} variant={p.stockQty <= 0 ? "error" : "warning"} />
 921 |                       )}
 922 |                       <HStack gap={1} vAlign="center">
 923 |                         <HStack gap={0} vAlign="center" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-element)" }}>
 924 |                           <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
 925 |                           {isFractional ? (
 926 |                             <Button label={`Edit quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => { setFractionalItem(item); setFractionalQty(String(item.qty)); }}>{String(item.qty)}</Button>
 927 |                           ) : (
 928 |                             <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
 929 |                           )}
 930 |                           <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
 931 |                         </HStack>
 932 |                         <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" isIconOnly
 933 |                           icon={<SvgIcon name="trash" />}
 934 |                           onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }} />
 935 |                       </HStack>
 936 |                     </VStack>
 937 |                   } />
 938 |               );
 939 |             })}
 940 |           </List>
 941 |           <Text type="large" weight="bold" hasTabularNumbers>{`Total ${fmt(totals.totalPaise)}`}</Text>
 942 |         </VStack>
 943 |       </Section>
 944 |       <Section>
 945 |         <VStack gap={3}>
 946 |           <Heading level={2}>{`Held Bills (${heldBills.length}/3)`}</Heading>
 947 |           <HStack gap={2} wrap="wrap" aria-label="Held bills">
 948 |             <Button label="Active bill" size="lg" variant="primary">Active</Button>
 949 |             {heldBills.map((b) => (
 950 |               <Button key={b.id} label={`Switch to held bill ${b.label}`} size="lg" variant="secondary"
 951 |                 icon={<SvgIcon name="pause" />}
 952 |                 onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
 953 |                 {`Held ${b.label}`}
 954 |               </Button>
 955 |             ))}
 956 |             <Button label="Hold bill" size="lg" variant="ghost" icon={<SvgIcon name="pause" />}
 957 |               onClick={async () => {
 958 |                 const res = await run(() => api.holdBill(nextHoldLabel()), "Bill held");
 959 |                 if (res?.ok) await refresh();
 960 |               }}>
 961 |               + Hold
 962 |             </Button>
 963 |           </HStack>
 964 |           <List hasDividers>
 965 |             {heldBills.map((b) => (
 966 |               <ListItem key={b.id} label={b.label}
 967 |                 description={`${b.items.length} lines • ${customers.find((c) => c.id === b.customerId)?.name ?? "Walk-in"}`}
 968 |                 endContent={
 969 |                   <HStack gap={1} vAlign="center">
 970 |                     <Badge label="Held" variant="warning" />
 971 |                     <Button label={`Recall ${b.label}`} size="lg" onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>Recall</Button>
 972 |                     <Button label={`Delete held bill ${b.label}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.deleteHeldBill(b.id)); await refresh(); }}>Delete</Button>
 973 |                   </HStack>
 974 |                 } />
 975 |             ))}
 976 |           </List>
 977 |         </VStack>
 978 |       </Section>
 979 |       {isMobile && isScanning && (
 980 |         <VStack gap={3} padding={4} width="100%" height="100%"
 981 |           style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
 982 |           <Heading level={3}>Scanning</Heading>
 983 |           <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
 984 |           <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
 985 |         </VStack>
 986 |       )}
 987 |       <BottomSheet isOpen={fractionalItem !== null} onOpenChange={(o) => { if (!o) setFractionalItem(null); }} label="Edit quantity" padding={4}>
 988 |         <VStack gap={3}>
 989 |           <Heading level={2}>Edit quantity</Heading>
 990 |           <TextInput label="Quantity" inputMode="decimal" value={fractionalQty} onChange={setFractionalQty} />
 991 |           <Text type="body" color="secondary">Fractional quantities like 0.25, 0.5, 1.25 are supported for kg/g/ltr items.</Text>
 992 |           <Button label="Save quantity" variant="primary" size="lg" onClick={async () => {
 993 |             if (!fractionalItem) return;
 994 |             const qty = Number(fractionalQty);
 995 |             const res = await run(() => api.updateCartItem(fractionalItem.productId, qty));
 996 |             if (res?.ok) { setFractionalItem(null); await refresh(); }
 997 |           }} />
 998 |         </VStack>
 999 |       </BottomSheet>
1000 |       <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
1001 |         label="Select Variant" padding={4}>
1002 |         <VStack gap={2}>
1003 |           <Heading level={2}>Select Variant</Heading>
1004 |           <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
1005 |           <List hasDividers>
1006 |             {variantProducts.map((p) => (
1007 |               <ListItem key={p.productId} label={p.productName}
1008 |                 description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
1009 |                 endContent={
1010 |                   <Button label={`Add ${p.productName}`} size="lg"
1011 |                     onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
1012 |                 } />
1013 |             ))}
1014 |           </List>
1015 |         </VStack>
1016 |       </BottomSheet>
1017 |     </VStack>
1018 |   );
1019 | }
1020 | 
1021 | function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess, refresh }: {
1022 |   api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1023 |   onOpenSettings?: () => void;
1024 |   isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
1025 |   refresh: () => Promise<void>;
1026 | }) {
1027 |   const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
1028 |   // "__walkin__" is the explicit Walk-in sentinel; undefined = no selection yet.
1029 |   // Submitted null/Walk-in is only ever the result of that explicit choice (§3.4).
1030 |   const [customerSelection, setCustomerSelection] = useState<string | undefined>(undefined);
1031 |   const [localCustomers, setLocalCustomers] = useState<Customer[]>(customers);
1032 |   useEffect(() => { setLocalCustomers(customers); }, [customers]);
1033 |   const [showAddCustomer, setShowAddCustomer] = useState(false);
1034 |   const [newCustomerName, setNewCustomerName] = useState("");
1035 |   const [newCustomerPhone, setNewCustomerPhone] = useState("");
1036 |   const [addCustomerError, setAddCustomerError] = useState("");
1037 |   const [customerError, setCustomerError] = useState("");
1038 |   const [customerQuery, setCustomerQuery] = useState("");
1039 |   const [discountError, setDiscountError] = useState("");
1040 |   const [roundOffError, setRoundOffError] = useState("");
1041 |   const [discount, setDiscount] = useState("");
1042 |   const [roundOff, setRoundOff] = useState("");
1043 |   const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
1044 |   const { error, setError, run } = useAction();
1045 |   useEffect(() => {
1046 |     if (isOpen) setRoundOffMode(storeSettings?.roundOffMode ?? "customer");
1047 |   }, [isOpen, storeSettings]);
1048 |   const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
1049 |   const roundOffPaise = roundOff.trim() === "" ? 0 : parseRupeesToPaise(roundOff);
1050 |   const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, Number.isSafeInteger(roundOffPaise) ? roundOffPaise : 0, roundOffMode);
1051 |   const selectedCustomer = customerSelection && customerSelection !== "__walkin__"
1052 |     ? localCustomers.find((c) => c.id === customerSelection)
1053 |     : undefined;
1054 | 
1055 |   const createCustomer = async () => {
1056 |     setAddCustomerError("");
1057 |     const res = await api.addCustomer({ name: newCustomerName, phone: newCustomerPhone });
1058 |     if (!res.ok) { setAddCustomerError(res.error.message); return; }
1059 |     setLocalCustomers((prev) => [...prev, res.value]);
1060 |     setCustomerSelection(res.value.id);
1061 |     setShowAddCustomer(false);
1062 |     setNewCustomerName("");
1063 |     setNewCustomerPhone("");
1064 |     await refresh();
1065 |   };
1066 | 
1067 |   const confirm = async () => {
1068 |     setError("");
1069 |     setCustomerError("");
1070 |     setDiscountError("");
1071 |     setRoundOffError("");
1072 |     // §3.4 fail-closed: a submitted non-null customerId absent from a fresh
1073 |     // listCustomers() blocks checkout with inline not_found — never Walk-in.
1074 |     let submittedCustomerId: string | undefined;
1075 |     if (customerSelection && customerSelection !== "__walkin__") {
1076 |       const fresh = await api.listCustomers();
1077 |       const freshList = fresh.ok ? fresh.value : localCustomers;
1078 |       const found = freshList.find((c) => c.id === customerSelection);
1079 |       if (!found) {
1080 |         setCustomerError("Customer not found");
1081 |         return;
1082 |       }
1083 |       if (mode === "credit_khata" && found.creditBalancePaise < 0) {
1084 |         setCustomerError("Advance customers cannot use Khata");
1085 |         return;
1086 |       }
1087 |       submittedCustomerId = customerSelection;
1088 |     }
1089 |     if (discount.trim() !== "") {
1090 |       if (!Number.isSafeInteger(discountPaise) || discountPaise < 0) { setDiscountError("Enter valid discount"); return; }
1091 |       if (discountPaise > totals.subtotalPaise) { setDiscountError("Discount exceeds subtotal"); return; }
1092 |     }
1093 |     if (roundOffMode === "off" && roundOff.trim() !== "") {
1094 |       if (!Number.isSafeInteger(roundOffPaise) || Math.abs(roundOffPaise) > 99) { setRoundOffError("Round-off too large (roundOffPaise must be between -99 and 99)"); return; }
1095 |     }
1096 |     const res = await run(() => api.checkout({
1097 |       paymentMode: mode, discountPaise, roundOffPaise: roundOffMode === "off" ? roundOffPaise : 0, roundOffMode,
1098 |       ...(submittedCustomerId ? { customerId: submittedCustomerId } : {}),
1099 |     }));
1100 |     if (res?.ok) {
1101 |       onSuccess(res.value);
1102 |       onOpenChange(false);
1103 |       // Auto-scroll to receipt after state update (immediate confirmation).
1104 |       // Decision Option B: poll briefly (bounded: MAX_ATTEMPTS x 50ms) only
1105 |       // until the heading holds focus stably after the sheet closes, and
1106 |       // cancel IMMEDIATELY on any user pointer/key interaction so focus is
1107 |       // never stolen from e.g. Share on WhatsApp / New Bill taps within 1s.
1108 |       // #receipt-heading has tabIndex={-1} so .focus() works once mounted.
1109 |       const MAX_ATTEMPTS = 20;
1110 |       const STABLE_FOCUS_TICKS = 6;
1111 |       let attempts = 0;
1112 |       let scrolled = false;
1113 |       let stableFocusTicks = 0;
1114 |       let cancelled = false;
1115 |       let timer: ReturnType<typeof setTimeout> | null = null;
1116 |       const stopScroll = () => {
1117 |         cancelled = true;
1118 |         if (timer !== null) clearTimeout(timer);
1119 |         window.removeEventListener("pointerdown", stopScroll);
1120 |         window.removeEventListener("keydown", stopScroll);
1121 |       };
1122 |       window.addEventListener("pointerdown", stopScroll);
1123 |       window.addEventListener("keydown", stopScroll);
1124 |       const tryScroll = () => {
1125 |         if (cancelled) return;
1126 |         const el = document.getElementById("receipt-heading");
1127 |         if (el) {
1128 |           if (document.activeElement === el) {
1129 |             stableFocusTicks += 1;
1130 |             if (stableFocusTicks >= STABLE_FOCUS_TICKS) { stopScroll(); return; }
1131 |           } else {
1132 |             stableFocusTicks = 0;
1133 |           }
1134 |           if (!scrolled) {
1135 |             el.scrollIntoView({ behavior: "smooth", block: "start" });
1136 |             scrolled = true;
1137 |           }
1138 |           el.focus();
1139 |         }
1140 |         attempts += 1;
1141 |         if (attempts < MAX_ATTEMPTS) timer = setTimeout(tryScroll, 50);
1142 |         else stopScroll();
1143 |       };
1144 |       timer = setTimeout(tryScroll, 0);
1145 |     }
1146 |   };
1147 | 
1148 |   return (
1149 |     <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Checkout" padding={4} height="tall">
1150 |       <VStack gap={3}>
1151 |         <Heading level={2}>Checkout</Heading>
1152 |         <Feedback message={error} isError />
1153 |         <HStack gap={2} wrap="wrap">
1154 |           <Button label="Cash" size="lg" variant={mode === "cash" ? "primary" : "secondary"} onClick={() => setMode("cash")} />
1155 |           <Button label="UPI" size="lg" variant={mode === "upi" ? "primary" : "secondary"} onClick={() => setMode("upi")} />
1156 |           <Button label="Credit-Khata" size="lg" variant={mode === "credit_khata" ? "primary" : "secondary"} onClick={() => setMode("credit_khata")} />
1157 |         </HStack>
1158 |         {mode === "upi" && (
1159 |           storeSettings?.upiId ? (
1160 |             <UpiQrImage uri={buildUpiUri(storeSettings.upiId, storeSettings.shopName, totals.totalPaise, "Hal-Khata bill")} />
1161 |           ) : (
1162 |             <VStack gap={2}>
1163 |               <Text type="body" color="secondary">Add your UPI ID in Store Settings to show a dynamic QR code for this bill.</Text>
1164 |               {onOpenSettings && (
1165 |                 <Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings} />
1166 |               )}
1167 |             </VStack>
1168 |           )
1169 |         )}
1170 |         <TextInput label="Search customers" placeholder="Search customers" value={customerQuery}
1171 |           onChange={(v) => setCustomerQuery(v.trim().slice(0, 64))} />
1172 |         <Selector label="Customer" placeholder="Select customer" size="lg"
1173 |           options={[
1174 |             { value: "__walkin__", label: "Walk-in" },
1175 |             ...localCustomers
1176 |               .filter((c) => customerQuery.trim() === "" || c.name.toLowerCase().includes(customerQuery.trim().toLowerCase()))
1177 |               .map((c) => ({ value: c.id, label: `${c.name} — ${fmtBalance(c.creditBalancePaise)}` })),
1178 |           ]}
1179 |           value={customerSelection} onChange={(v) => { setCustomerSelection(v ?? undefined); setCustomerError(""); }} />
1180 |         {selectedCustomer && (
1181 |           <Text type="body" hasTabularNumbers display="block">{`${selectedCustomer.name} — ${fmtBalance(selectedCustomer.creditBalancePaise)}`}</Text>
1182 |         )}
1183 |         <Feedback message={customerError} isError />
1184 |         <Button label="Add new customer" size="lg" variant="secondary" onClick={() => { setShowAddCustomer((s) => !s); setAddCustomerError(""); }}>+ Add new customer</Button>
1185 |         {showAddCustomer && (
1186 |           <VStack gap={2}>
1187 |             <TextInput label="New customer name" value={newCustomerName} onChange={setNewCustomerName} />
1188 |             <TextInput label="New customer phone" value={newCustomerPhone} onChange={setNewCustomerPhone} />
1189 |             <Feedback message={addCustomerError} isError />
1190 |             <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1191 |           </VStack>
1192 |         )}
1193 |         <TextInput label="Discount (₹)" value={discount} inputMode="decimal" onChange={(v) => { setDiscount(v); setDiscountError(""); }} />
1194 |         <Feedback message={discountError} isError />
1195 |         <SegmentedControl label="Rounding mode" size="lg" value={roundOffMode} onChange={(v) => setRoundOffMode(v as RoundOffMode)}>
1196 |           <SegmentedControlItem value="customer" label="Customer-Favored" />
1197 |           <SegmentedControlItem value="shop" label="Shop-Favored" />
1198 |           <SegmentedControlItem value="off" label="Off / Manual" />
1199 |         </SegmentedControl>
1200 |         {roundOffMode === "off" && (
1201 |           <>
1202 |             <TextInput label="Round-off (₹)" value={roundOff} inputMode="decimal" onChange={(v) => { setRoundOff(v); setRoundOffError(""); }} />
1203 |             <Feedback message={roundOffError} isError />
1204 |           </>
1205 |         )}
1206 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
1207 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Incl. CGST ${fmt(totals.cgstPaise)} • Incl. SGST ${fmt(totals.sgstPaise)}`}</Text>
1208 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Discount −${fmt(totals.discountPaise)}`}</Text>
1209 |         <Text type="body" hasTabularNumbers display="block" justify="end">{`Round-off ${fmtSigned(totals.roundOffPaise)}`}</Text>
1210 |         <Text type="large" weight="bold" hasTabularNumbers display="block" justify="end">{`Total ${fmt(totals.totalPaise)}`}</Text>
1211 |         <Button label="Confirm checkout" variant="primary" size="lg" onClick={() => void confirm()} />
1212 |       </VStack>
1213 |     </BottomSheet>
1214 |   );
1215 | }
1216 | 
1217 | interface ProductFormState {
1218 |   name: string; sku: string; unit: Unit; price: string; mrp: string; cost: string;
1219 |   gst: string; stock: string; low: string; barcode: string;
1220 | }
1221 | const emptyForm: ProductFormState = { name: "", sku: "", unit: "pcs", price: "", mrp: "", cost: "", gst: "0", stock: "0", low: "0", barcode: "" };
1222 | 
1223 | function InventoryScreen({ api, products, refresh, isMobile }: {
1224 |   api: PosApi; products: Product[]; refresh: () => Promise<void>; isMobile: boolean;
1225 | }) {
1226 |   const [query, setQuery] = useState("");
1227 |   const [formOpen, setFormOpen] = useState(false);
1228 |   const [editing, setEditing] = useState<Product | null>(null);
1229 |   const [form, setForm] = useState<ProductFormState>(emptyForm);
1230 |   const [restockProduct, setRestockProduct] = useState<Product | null>(null);
1231 |   const [restockQty, setRestockQty] = useState("");
1232 |   const [photoFile, setPhotoFile] = useState<File | null>(null);
1233 |   const [photoDataUrl, setPhotoDataUrl] = useState("");
1234 |   const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
1235 |   const [detailsBatches, setDetailsBatches] = useState<ProductBatch[]>([]);
1236 |   const [qrCodeText, setQrCodeText] = useState("");
1237 |   const [qrDataUrl, setQrDataUrl] = useState("");
1238 |   const [importOpen, setImportOpen] = useState(false);
1239 |   const [importText, setImportText] = useState("");
1240 |   const [importResult, setImportResult] = useState<ImportResult | null>(null);
1241 |   const { error, notice, setError, setNotice, run } = useAction();
1242 | 
1243 |   useEffect(() => {
1244 |     if (!qrCodeText) { setQrDataUrl(""); return; }
1245 |     let cancelled = false;
1246 |     void QRCode.toDataURL(qrCodeText, { margin: 1, width: 256 })
1247 |       .then((u) => { if (!cancelled) setQrDataUrl(u); })
1248 |       .catch(() => { if (!cancelled) setQrDataUrl(""); });
1249 |     return () => { cancelled = true; };
1250 |   }, [qrCodeText]);
1251 |   const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
1252 | 
1253 |   const openAdd = () => {
1254 |     setEditing(null); setForm(emptyForm); setError("");
1255 |     setPhotoFile(null); setPhotoDataUrl("");
1256 |     setFormOpen(true);
1257 |   };
1258 |   const openEdit = (p: Product) => {
1259 |     setEditing(p); setError("");
1260 |     setPhotoFile(null);
1261 |     setPhotoDataUrl(p.imagePath && p.imagePath.startsWith("data:") ? p.imagePath : "");
1262 |     setForm({ name: p.name, sku: p.sku, unit: p.unit, price: String(p.unitPricePaise / 100), mrp: String(p.mrpPaise / 100), cost: String(p.costPaise / 100), gst: String(p.gstRateBps), stock: String(p.stockQty), low: String(p.lowThreshold), barcode: p.barcode ?? "" });
1263 |     setFormOpen(true);
1264 |   };
1265 |   const previewSku = editing ? editing.sku : generateSku(form.name.trim() || "Item", products.length + 1);
1266 |   const save = async () => {
1267 |     const payload = {
1268 |       name: form.name, sku: previewSku, unit: form.unit,
1269 |       unitPricePaise: form.price.trim() === "" ? NaN : parseRupeesToPaise(form.price),
1270 |       mrpPaise: form.mrp.trim() === "" ? NaN : parseRupeesToPaise(form.mrp),
1271 |       costPaise: form.cost.trim() === "" ? NaN : parseRupeesToPaise(form.cost),
1272 |       gstRateBps: Number(form.gst) as Product["gstRateBps"],
1273 |       stockQty: Number(form.stock), lowThreshold: Number(form.low),
1274 |       imagePath: editing?.imagePath ?? null, barcode: form.barcode.trim() === "" ? null : form.barcode.trim(),
1275 |     };
1276 |     const res = editing
1277 |       ? await run(() => api.updateProduct(editing.id, payload), "Product saved")
1278 |       : await run(() => api.addProduct(payload), "Product added");
1279 |     if (res?.ok) {
1280 |       if (photoDataUrl) {
1281 |         const imgRes = await api.saveProductImage(res.value.id, photoDataUrl);
1282 |         if (!imgRes.ok) setError(imgRes.error.message);
1283 |       }
1284 |       setFormOpen(false); await refresh();
1285 |     }
1286 |   };
1287 | 
1288 |   const openDetails = async (p: Product) => {
1289 |     setDetailsProduct(p);
1290 |     setQrCodeText("");
1291 |     setError("");
1292 |     const res = await api.listProductBatches(p.id);
1293 |     if (res.ok) setDetailsBatches(res.value); else { setDetailsBatches([]); setError(res.error.message); }
1294 |   };
1295 | 
1296 |   // Live import dry-run preview via the unified client parser (b-03.1 D7).
1297 |   const importParse = parseImportInput(importText);
1298 |   const importPreview = importParse.ok ? importParse.preview : null;
1299 |   // Valid preview entries keep their ORIGINAL row index: the backend only
1300 |   // receives the valid subset, so its error indices are relative to this
1301 |   // array and must map back via validEntries[e.index].index.
1302 |   const validEntries = importPreview
1303 |     ? importPreview.rows.filter((r) => r.valid && r.product)
1304 |     : [];
1305 |   const validImportRows: ImportProduct[] = validEntries.map((r) => r.product as ImportProduct);
1306 | 
1307 |   return (
1308 |     <VStack gap={4} style={{ paddingTop: "var(--spacing-4)" }}>
1309 |       <Heading level={1}>Inventory</Heading>
1310 |       <Feedback message={error} isError />
1311 |       <Feedback message={notice} />
1312 |       <Section>
1313 |         <VStack gap={3} padding={2}>
1314 |           <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
1315 |           <HStack gap={2} wrap="wrap">
1316 |             <Button label="Add product" variant="primary" size="lg" onClick={openAdd}>+ Add</Button>
1317 |             <Button label="Import JSON" variant="secondary" size="lg" icon={<SvgIcon name="file" />}
1318 |               onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
1319 |           </HStack>
1320 |         </VStack>
1321 |       </Section>
1322 |       {isMobile ? (
1323 |         <VStack gap={2}>
1324 |           {filtered.map((p) => {
1325 |             const b = stockBadge(p);
1326 |             return (
1327 |               <Card key={p.id} padding={3}>
1328 |                 <VStack gap={2}>
1329 |                   <HStack gap={2} justify="between" vAlign="center">
1330 |                     <VStack gap={0}>
1331 |                       <Text type="large" weight="bold" display="block">{p.name}</Text>
1332 |                       <Text type="supporting" hasTabularNumbers display="block">{`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}</Text>
1333 |                     </VStack>
1334 |                     <Badge label={b.label} variant={b.variant} />
1335 |                   </HStack>
1336 |                   <HStack gap={2} wrap="wrap">
1337 |                     <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1338 |                     <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1339 |                     <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1340 |                   </HStack>
1341 |                 </VStack>
1342 |               </Card>
1343 |             );
1344 |           })}
1345 |         </VStack>
1346 |       ) : (
1347 |         <Table<Product & Record<string, unknown>>
1348 |           data={filtered as Array<Product & Record<string, unknown>>}
1349 |           idKey="id"
1350 |           hasHover
1351 |           columns={[
1352 |             { key: "name", header: "Product", renderCell: (p: Product) => `${p.name} (${p.sku})` },
1353 |             { key: "stockQty", header: "Stock", renderCell: (p: Product) => `${p.stockQty} ${p.unit}` },
1354 |             { key: "status", header: "Status", renderCell: (p: Product) => { const b = stockBadge(p); return <Badge label={b.label} variant={b.variant} />; } },
1355 |             { key: "unitPricePaise", header: "Price", renderCell: (p: Product) => fmt(p.unitPricePaise) },
1356 |             {
1357 |               key: "actions", header: "Actions", renderCell: (p: Product) => (
1358 |                 <HStack gap={1}>
1359 |                   <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
1360 |                   <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
1361 |                   <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
1362 |                 </HStack>
1363 |               ),
1364 |             },
1365 |           ]}
1366 |         />
1367 |       )}
1368 |       <BottomSheet isOpen={formOpen} onOpenChange={setFormOpen} label={editing ? "Edit product" : "Add product"} padding={4} height="tall">
1369 |         <VStack gap={3}>
1370 |           <Heading level={2}>{editing ? "Edit product" : "Add product"}</Heading>
1371 |           <Feedback message={error} isError />
1372 |           <TextInput label="Product name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
1373 |           <TextInput label="SKU" value={previewSku} onChange={() => undefined} isReadOnly />
1374 |           <HStack gap={2} vAlign="center">
1375 |             <SvgIcon name="camera" />
1376 |             <FileInput label="Product photo" accept="image/*" maxSize={5242880}
1377 |               value={photoFile}
1378 |               onChange={async (files) => {
1379 |                 const f = Array.isArray(files) ? files[0] ?? null : files;
1380 |                 setPhotoFile(f);
1381 |                 if (f) {
1382 |                   try { setPhotoDataUrl(await resizeImageToWebp(f)); }
1383 |                   catch { setError("Could not read that image"); }
1384 |                 }
1385 |               }} />
1386 |           </HStack>
1387 |           {photoDataUrl && (
1388 |             <Thumbnail src={photoDataUrl} alt="Product photo preview" label="Product photo preview"
1389 |               style={{ width: "6rem", height: "6rem" }} />
1390 |           )}
1391 |           <TextInput label="Factory barcode" value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
1392 |           <Selector label="Unit" options={[{ value: "pcs", label: "pcs" }, { value: "kg", label: "kg" }, { value: "g", label: "g" }, { value: "ltr", label: "ltr" }]}
1393 |             value={form.unit} onChange={(v) => setForm({ ...form, unit: (v as Unit | null) ?? "pcs" })} />
1394 |           <TextInput label="Selling price (₹)" inputMode="decimal" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
1395 |           <TextInput label="MRP (₹)" inputMode="decimal" value={form.mrp} onChange={(v) => setForm({ ...form, mrp: v })} />
1396 |           <TextInput label="Cost (₹)" inputMode="decimal" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} />
1397 |           <Selector label="GST rate" options={[{ value: "0", label: "0%" }, { value: "500", label: "5%" }, { value: "1200", label: "12%" }, { value: "1800", label: "18%" }, { value: "2800", label: "28%" }]}
1398 |             value={form.gst} onChange={(v) => setForm({ ...form, gst: v ?? "0" })} />
1399 |           <TextInput label="Stock qty" inputMode="decimal" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
1400 |           <TextInput label="Low threshold" inputMode="decimal" value={form.low} onChange={(v) => setForm({ ...form, low: v })} />
1401 |           <HStack gap={2} wrap="wrap">
1402 |             <Button label="Save product" variant="primary" size="lg" onClick={() => void save()} />
1403 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setFormOpen(false)} />
1404 |           </HStack>
1405 |         </VStack>
1406 |       </BottomSheet>
1407 |       <BottomSheet isOpen={restockProduct !== null} onOpenChange={(o) => { if (!o) setRestockProduct(null); }} label="Stock in" padding={4}>
1408 |         <VStack gap={3}>
1409 |           <Heading level={2}>{`Stock in — ${restockProduct?.name ?? ""}`}</Heading>
1410 |           <Feedback message={error} isError />
1411 |           <TextInput label="Quantity to add" inputMode="decimal" value={restockQty} onChange={(v) => setRestockQty(v)} />
1412 |           <Button label="Stock in" variant="primary" size="lg" onClick={async () => {
1413 |             if (!restockProduct) return;
1414 |             const res = await run(() => api.stockIn(restockProduct.id, Number(restockQty)), "Stock added");
1415 |             if (res?.ok) { setRestockProduct(null); await refresh(); }
1416 |           }} />
1417 |         </VStack>
1418 |       </BottomSheet>
1419 |       <BottomSheet isOpen={detailsProduct !== null} onOpenChange={(o) => { if (!o) setDetailsProduct(null); }} label="Product details" padding={4} height="tall">
1420 |         <VStack gap={3}>
1421 |           <Heading level={2}>{detailsProduct?.name ?? "Product"}</Heading>
1422 |           <Feedback message={error} isError />
1423 |           {detailsProduct && (
1424 |             <>
1425 |               <Thumbnail
1426 |                 src={productImageSrc(detailsProduct) ?? (photoDataUrl && editing?.id === detailsProduct.id ? photoDataUrl : undefined)}
1427 |                 alt={`${detailsProduct.name} photo`} label={detailsProduct.name}
1428 |                 style={{ width: "6rem", height: "6rem" }} />
1429 |               <Badge label={detailsProduct.sku} />
1430 |               <Text type="code" hasTabularNumbers display="block">{detailsProduct.sku}</Text>
1431 |               <Button label={`QR Label ${detailsProduct.sku}`} variant="secondary" size="lg"
1432 |                 icon={<SvgIcon name="qr" />} onClick={() => setQrCodeText(detailsProduct.sku)}>QR Label</Button>
1433 |               <Collapsible trigger={<Text type="label" weight="bold">More details</Text>} defaultIsOpen={false}>
1434 |                 <VStack gap={1}>
1435 |                   <Text type="body" hasTabularNumbers display="block">{`Cost ${fmt(detailsProduct.costPaise)}`}</Text>
1436 |                   <Text type="body" hasTabularNumbers display="block">{`MRP ${fmt(detailsProduct.mrpPaise)}`}</Text>
1437 |                   <Text type="body" hasTabularNumbers display="block">{`GST ${detailsProduct.gstRateBps / 100}%`}</Text>
1438 |                   <Text type="body" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode ?? "—"}`}</Text>
1439 |                   <Text type="body" hasTabularNumbers display="block">{`Low threshold ${detailsProduct.lowThreshold}`}</Text>
1440 |                   <Text type="body" hasTabularNumbers display="block">{`Expiry ${detailsBatches.map((b) => b.expiryDate).find((d) => d !== null) ?? "—"}`}</Text>
1441 |                 </VStack>
1442 |               </Collapsible>
1443 |               <Heading level={3}>Batches</Heading>
1444 |               {detailsBatches.length === 0 && <Text type="body" color="secondary">No batches yet.</Text>}
1445 |               <List hasDividers>
1446 |                 {detailsBatches.map((b) => (
1447 |                   <ListItem key={b.id} label={b.batchCode}
1448 |                     description={<Text type="supporting" hasTabularNumbers>{`${b.qtyRemaining} / ${b.qtyReceived} remaining • Expires ${b.expiryDate ?? "—"}`}</Text>}
1449 |                     endContent={
1450 |                       <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<SvgIcon name="qr" />}
1451 |                         onClick={() => setQrCodeText(b.batchCode)} />
1452 |                     } />
1453 |                 ))}
1454 |               </List>
1455 |               {qrCodeText && qrDataUrl && (
1456 |                 <VStack gap={1} align="center">
1457 |                   <Thumbnail src={qrDataUrl} alt={`QR code for ${qrCodeText}`} label={`QR code for ${qrCodeText}`}
1458 |                     style={{ width: "10rem", height: "10rem" }} />
1459 |                   <Text type="code" hasTabularNumbers>{qrCodeText}</Text>
1460 |                 </VStack>
1461 |               )}
1462 |             </>
1463 |           )}
1464 |         </VStack>
1465 |       </BottomSheet>
1466 |       <BottomSheet isOpen={importOpen} onOpenChange={setImportOpen} label="Import JSON" padding={4} height="tall">
1467 |         <VStack gap={3}>
1468 |           <Heading level={2}>Import JSON</Heading>
1469 |           <Feedback message={error} isError />
1470 |           <Feedback message={notice} />
1471 |           <Button label="Copy AI Prompt" variant="secondary" size="lg" onClick={async () => {
1472 |             try { await navigator.clipboard.writeText(IMPORT_AI_PROMPT); setNotice("AI prompt copied"); }
1473 |             catch { setError("Clipboard unavailable"); }
1474 |           }} />
1475 |           <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg", ...}]' value={importText} onChange={(v) => { setImportText(v); setImportResult(null); setNotice(""); }} />
1476 |           {!importParse.ok && importText.trim() !== "" && (
1477 |             <Text type="body" color="secondary">{importParse.message}</Text>
1478 |           )}
1479 |           {importResult && (
1480 |             <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + importResult.errors.length} row errors`}</Text>
1481 |           )}
1482 |           {importPreview && importPreview.rows.length > 0 && (
1483 |             <VStack gap={2}>
1484 |               <List hasDividers header={<Heading level={3}>Validation</Heading>}>
1485 |                 {importPreview.rows.map((row) => {
1486 |                   // Backend error indices are validEntries-relative; map back
1487 |                   // to the original preview row index before matching.
1488 |                   const validPos = validEntries.findIndex((r) => r.index === row.index);
1489 |                   const mappedIndex = validPos >= 0 ? validEntries[validPos].index : -1;
1490 |                   const resultError = mappedIndex >= 0
1491 |                     ? importResult?.errors.find((e) => validEntries[e.index]?.index === mappedIndex)?.error
1492 |                     : undefined;
1493 |                   const msg = resultError ?? row.error ?? null;
1494 |                   return (
1495 |                     <ListItem key={row.index} label={(row.product?.name ?? "").trim() || `Row ${row.index + 1}`}
1496 |                       description={msg ? `✗ Error: ${msg}` : "✓ Valid"}
1497 |                       endContent={<Badge label={msg ? "Error" : "Valid"} variant={msg ? "error" : "success"} />} />
1498 |                   );
1499 |                 })}
1500 |               </List>
1501 |               <Text type="supporting" color="secondary" hasTabularNumbers>{`${importPreview.validCount} valid, ${importPreview.errorCount} errors`}</Text>
1502 |             </VStack>
1503 |           )}
1504 |           <HStack gap={2} wrap="wrap">
1505 |             <Button label={`Import ${validImportRows.length} Valid Items`} variant="primary" size="lg"
1506 |               isDisabled={!importParse.ok || importPreview?.validCount === 0}
1507 |               onClick={async () => {
1508 |                 const res = await run(() => api.bulkImportProducts(validImportRows), "Products imported");
1509 |                 if (res?.ok) {
1510 |                   setImportResult(res.value);
1511 |                   setNotice(`Imported ${res.value.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + res.value.errors.length} row errors`);
1512 |                   await refresh();
1513 |                 }
1514 |               }} />
1515 |             <Button label="Cancel" variant="ghost" size="lg" onClick={() => setImportOpen(false)} />
1516 |           </HStack>
1517 |         </VStack>
1518 |       </BottomSheet>
1519 |     </VStack>
1520 |   );
1521 | }
1522 | 
1523 | function InsightsScreen({ products, insights, summary }: { products: Product[]; insights: StockInsight[]; summary?: InsightsReport | null }) {
1524 |   const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
1525 |   const fast = [...insights].sort((a, b) => b.revenuePaise - a.revenuePaise).slice(0, 5);
1526 |   const dead = [...products]
1527 |     .map((p) => ({ product: p, trapped: Math.max(0, p.stockQty) * p.costPaise, revenue: insights.find((i) => i.productId === p.id)?.revenuePaise ?? 0 }))
1528 |     .sort((a, b) => b.trapped - a.trapped).slice(0, 5);
1529 |   const reorder = [...insights].sort((a, b) => {
1530 |     const av = a.daysLeft === null ? Number.MAX_SAFE_INTEGER : a.daysLeft;
1531 |     const bv = b.daysLeft === null ? Number.MAX_SAFE_INTEGER : b.daysLeft;
1532 |     return av - bv;
1533 |   });
1534 |   return (
1535 |     <VStack gap={4}>
1536 |       <Heading level={1}>Insights</Heading>
1537 |       <DiscountImpactCard summary={summary ?? null} />
1538 |       <Section>
1539 |         <VStack gap={2}>
1540 |           <Heading level={2}>Fast Movers</Heading>
1541 |           <List hasDividers>
1542 |             {fast.map((i) => (
1543 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1544 |                 description={`Revenue ${fmt(i.revenuePaise)} • Margin ${fmt(i.grossMarginPaise)}`}
1545 |                 endContent={<Badge label="Fast mover" variant="success" />} />
1546 |             ))}
1547 |           </List>
1548 |         </VStack>
1549 |       </Section>
1550 |       <Section>
1551 |         <VStack gap={2}>
1552 |           <Heading level={2}>Dead / Slow Stock</Heading>
1553 |           <List hasDividers>
1554 |             {dead.map(({ product, trapped }) => (
1555 |               <ListItem key={product.id} label={product.name}
1556 |                 description={`Trapped cash ${fmt(trapped)} • Stock ${product.stockQty} ${product.unit}`}
1557 |                 endContent={<Badge label="Trapped" variant="error" />} />
1558 |             ))}
1559 |           </List>
1560 |         </VStack>
1561 |       </Section>
1562 |       <Section>
1563 |         <VStack gap={2}>
1564 |           <Heading level={2}>Reorder Alerts</Heading>
1565 |           <List hasDividers>
1566 |             {reorder.map((i) => (
1567 |               <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
1568 |                 description={`Days left: ${i.daysLeft === null ? "—" : i.daysLeft}`}
1569 |                 endContent={i.daysLeft !== null && i.daysLeft <= 7
1570 |                   ? <Badge label="Reorder" variant="warning" />
1571 |                   : <Text type="supporting">{i.daysLeft === null ? "—" : `${i.daysLeft} days`}</Text>} />
1572 |             ))}
1573 |           </List>
1574 |         </VStack>
1575 |       </Section>
1576 |     </VStack>
1577 |   );
1578 | }
1579 | 
1580 | function CustomersScreen({ api, customers, refresh, isMobile }: {
1581 |   api: PosApi; customers: Customer[]; refresh: () => Promise<void>; isMobile?: boolean;
1582 | }) {
1583 |   const [payCustomer, setPayCustomer] = useState<Customer | null>(null);
1584 |   const [amount, setAmount] = useState("");
1585 |   const [payError, setPayError] = useState("");
1586 |   const [note, setNote] = useState("");
1587 |   const [khataCustomer, setKhataCustomer] = useState<Customer | null>(null);
1588 |   const [entries, setEntries] = useState<KhataEntry[]>([]);
1589 |   const [filter, setFilter] = useState<"all" | "due" | "advance" | "settled">("all");
1590 |   const [showAdd, setShowAdd] = useState(false);
1591 |   const [newName, setNewName] = useState("");
1592 |   const [newPhone, setNewPhone] = useState("");
1593 |   const [addError, setAddError] = useState("");
1594 |   const { error, notice, setError, run } = useAction();
1595 | 
1596 |   const viewKhata = async (c: Customer) => {
1597 |     setKhataCustomer(c);
1598 |     const res = await api.listKhata(c.id);
1599 |     if (res.ok) setEntries(res.value); else setError(res.error.message);
1600 |   };
1601 | 
1602 |   const counts = {
1603 |     all: customers.length,
1604 |     due: customers.filter((c) => c.creditBalancePaise > 0).length,
1605 |     advance: customers.filter((c) => c.creditBalancePaise < 0).length,
1606 |     settled: customers.filter((c) => c.creditBalancePaise === 0).length,
1607 |   };
1608 |   const visibleCustomers = sortCustomers(customers).filter((c) =>
1609 |     filter === "all"
1610 |       ? true
1611 |       : filter === "due"
1612 |         ? c.creditBalancePaise > 0
1613 |         : filter === "advance"
1614 |           ? c.creditBalancePaise < 0
1615 |           : c.creditBalancePaise === 0,
1616 |   );
1617 |   const balanceLine = (c: Customer) =>
1618 |     c.creditBalancePaise < 0
1619 |       ? `${c.phone} • Advance ${fmt(-c.creditBalancePaise)}`
1620 |       : `${c.phone} • Balance ${fmt(c.creditBalancePaise)}`;
1621 | 
1622 |   const createCustomer = async () => {
1623 |     setAddError("");
1624 |     const res = await api.addCustomer({ name: newName, phone: newPhone });
1625 |     if (!res.ok) { setAddError(res.error.message); return; }
1626 |     setShowAdd(false);
1627 |     setNewName("");
1628 |     setNewPhone("");
1629 |     await refresh();
1630 |   };
1631 | 
1632 |   return (
1633 |     <VStack gap={4}>
1634 |       <HStack gap={2} justify="between" vAlign="center">
1635 |         <Heading level={1}>Customers — Khata</Heading>
1636 |         <Button label="Add customer" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
1637 |       </HStack>
1638 |       <Feedback message={error} isError />
1639 |       <Feedback message={notice} />
1640 |       {showAdd && (
1641 |         <Section>
1642 |           <VStack gap={2}>
1643 |             <TextInput label="New customer name" value={newName} onChange={setNewName} />
1644 |             <TextInput label="New customer phone" value={newPhone} onChange={setNewPhone} />
1645 |             <Feedback message={addError} isError />
1646 |             <HStack gap={2} wrap="wrap">
1647 |               <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
1648 |               <Button label="Cancel add customer" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
1649 |             </HStack>
1650 |           </VStack>
1651 |         </Section>
1652 |       )}
1653 |       <HStack gap={2} wrap="wrap" aria-label="Customer filters">
1654 |         <Button label={`All (${counts.all})`} size="lg" variant={filter === "all" ? "primary" : "secondary"} onClick={() => setFilter("all")} />
1655 |         <Button label={`Due (${counts.due})`} size="lg" variant={filter === "due" ? "primary" : "secondary"} onClick={() => setFilter("due")} />
1656 |         <Button label={`Advance (${counts.advance})`} size="lg" variant={filter === "advance" ? "primary" : "secondary"} onClick={() => setFilter("advance")} />
1657 |         <Button label={`Settled (${counts.settled})`} size="lg" variant={filter === "settled" ? "primary" : "secondary"} onClick={() => setFilter("settled")} />
1658 |       </HStack>
1659 |       {isMobile ? (
1660 |         <VStack gap={2}>
1661 |           {visibleCustomers.map((c) => {
1662 |             const b = customerBadge(c);
1663 |             return (
1664 |               <Card key={c.id} padding={3}>
1665 |                 <VStack gap={2}>
1666 |                   <Text type="large" weight="bold" display="block">{c.name}</Text>
1667 |                   <Text type="body" hasTabularNumbers display="block">{balanceLine(c)}</Text>
1668 |                   <HStack gap={2} wrap="wrap" vAlign="center">
1669 |                     <Badge label={b.label} variant={b.variant} />
1670 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1671 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1672 |                   </HStack>
1673 |                 </VStack>
1674 |               </Card>
1675 |             );
1676 |           })}
1677 |         </VStack>
1678 |       ) : (
1679 |         <List hasDividers>
1680 |           {visibleCustomers.map((c) => {
1681 |             const b = customerBadge(c);
1682 |             return (
1683 |               <ListItem key={c.id} label={c.name}
1684 |                 description={balanceLine(c)}
1685 |                 endContent={
1686 |                   <VStack gap={1} align="end">
1687 |                     <Badge label={b.label} variant={b.variant} />
1688 |                     <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
1689 |                     <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
1690 |                   </VStack>
1691 |                 } />
1692 |             );
1693 |           })}
1694 |         </List>
1695 |       )}
1696 |       <BottomSheet isOpen={khataCustomer !== null} onOpenChange={(o) => { if (!o) setKhataCustomer(null); }}
1697 |         label={khataCustomer ? `Khata — ${khataCustomer.name}` : "Khata"} padding={4} height="tall">
1698 |         <VStack gap={2}>
1699 |           <HStack gap={2} justify="between" vAlign="center">
1700 |             <Heading level={2}>{`Khata — ${khataCustomer?.name ?? ""}`}</Heading>
1701 |             <Button label="Close khata" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1702 |               onClick={() => setKhataCustomer(null)} />
1703 |           </HStack>
1704 |           <List hasDividers>
1705 |             {entries.map((e) => {
1706 |               const kindLabel = e.kind === "charge" ? "Charge" : "Payment";
1707 |               const signed = e.kind === "charge" ? `+${fmt(e.amountPaise)}` : `-${fmt(e.amountPaise)}`;
1708 |               return (
1709 |                 <ListItem key={e.id}
1710 |                   label={`${fmtDateTime(e.createdAt)} • ${kindLabel}${e.note ? ` • ${e.note}` : ""}`}
1711 |                   endContent={<Text type="body" hasTabularNumbers justify="end">{signed}</Text>} />
1712 |               );
1713 |             })}
1714 |           </List>
1715 |         </VStack>
1716 |       </BottomSheet>
1717 |       <BottomSheet isOpen={payCustomer !== null} onOpenChange={(o) => { if (!o) setPayCustomer(null); }} label="Record payment" padding={4}>
1718 |         <VStack gap={3}>
1719 |           <Heading level={2}>{`Record payment — ${payCustomer?.name ?? ""}`}</Heading>
1720 |           <Feedback message={error} isError />
1721 |           <TextInput label="Amount (₹)" inputMode="decimal" value={amount} onChange={(v) => { setAmount(v); setPayError(""); }} />
1722 |           <Feedback message={payError} isError />
1723 |           <TextInput label="Note" value={note} onChange={(v) => setNote(v)} />
1724 |           <Button label="Record payment" variant="primary" size="lg" onClick={async () => {
1725 |             if (!payCustomer) return;
1726 |             setPayError("");
1727 |             // Non-numeric input fails inline under the field (D10); numeric
1728 |             // non-positive values still surface the typed api error.
1729 |             const rupees = Number(amount.trim());
1730 |             if (amount.trim() === "" || !Number.isFinite(rupees)) { setPayError("Enter valid amount"); return; }
1731 |             const paise = parseRupeesToPaise(amount);
1732 |             const res = await run(() => api.recordPayment(payCustomer.id, paise, note), "Payment recorded");
1733 |             if (res?.ok) { setPayCustomer(null); await refresh(); }
1734 |           }} />
1735 |         </VStack>
1736 |       </BottomSheet>
1737 |     </VStack>
1738 |   );
1739 | }
1740 | 
1741 | function DiscountImpactCard({ summary }: { summary: InsightsReport | null }) {
1742 |   if (!summary) return null;
1743 |   const pct = (summary.discount_rate_bps / 100).toFixed(1);
1744 |   return (
1745 |     <Section>
1746 |       <VStack gap={2}>
1747 |         <Heading level={2}>Discount Impact</Heading>
1748 |         <Text type="body" hasTabularNumbers display="block">{`Expected Revenue ${fmt(summary.expected_revenue_paise)}`}</Text>
1749 |         <Text type="body" hasTabularNumbers display="block">{`Actual Collected Revenue ${fmt(summary.collected_revenue_paise)}`}</Text>
1750 |         <Text type="body" hasTabularNumbers display="block">{`Total Discount Given -${fmt(summary.total_discount_paise)} (${pct}%)`}</Text>
1751 |         <Text type="body" hasTabularNumbers display="block">{`Net Margin After Discounts ${fmt(summary.net_margin_after_discount_paise)}`}</Text>
1752 |       </VStack>
1753 |     </Section>
1754 |   );
1755 | }
1756 | 
1757 | function HistoryScreen({ api, products, customers, storeSettings }: {
1758 |   api: PosApi; products: Product[]; customers: Customer[]; storeSettings?: StoreSettings | null;
1759 | }) {
1760 |   const [invoices, setInvoices] = useState<Invoice[]>([]);
1761 |   const [query, setQuery] = useState("");
1762 |   const [expandedId, setExpandedId] = useState<string | null>(null);
1763 |   const { error, notice, setError, setNotice, run } = useAction();
1764 |   const load = useCallback(async () => {
1765 |     const res = await api.listInvoices();
1766 |     if (res.ok) setInvoices(res.value); else setError(res.error.message);
1767 |   }, [api, setError]);
1768 |   useEffect(() => { void load(); }, [load]);
1769 |   const customerName = (id?: string) => (id ? customers.find((c) => c.id === id)?.name ?? "Walk-in" : "Walk-in");
1770 |   const shareInvoiceOnWhatsApp = async (inv: Invoice) => {
1771 |     const text = buildReceiptText(inv, products, storeSettings?.shopName ?? "Hal-Khata");
1772 |     try {
1773 |       await shareText(text, { mimeType: "text/plain" });
1774 |       setNotice("Invoice summary shared");
1775 |       return;
1776 |     } catch { /* mock/web fallback below */ }
1777 |     try {
1778 |       await navigator.clipboard.writeText(text);
1779 |       setNotice("Invoice summary copied");
1780 |     } catch {
1781 |       setError("Share unavailable");
1782 |     }
1783 |   };
1784 |   const filtered = invoices.filter((inv) => {
1785 |     const q = query.trim().toLowerCase();
1786 |     if (q === "") return true;
1787 |     return inv.invoiceNo.toLowerCase().includes(q) || customerName(inv.customerId).toLowerCase().includes(q) || inv.id.toLowerCase().includes(q);
1788 |   });
1789 |   return (
1790 |     <VStack gap={4}>
1791 |       <Heading level={1}>History</Heading>
1792 |       <Feedback message={error} isError />
1793 |       <Feedback message={notice} />
1794 |       <TextInput label="Search history" placeholder="Invoice number or customer" value={query} onChange={setQuery} />
1795 |       {filtered.length === 0 && <Text type="body" color="secondary">No invoices yet.</Text>}
1796 |       <List hasDividers>
1797 |         {filtered.map((inv) => (
1798 |           <ListItem key={inv.id} label={`${inv.invoiceNo} • ${fmt(inv.totalPaise)}`}
1799 |             description={`${fmtDateTime(inv.createdAt)} • ${customerName(inv.customerId)} • ${inv.paymentMode}`}
1800 |             endContent={
1801 |               <HStack gap={1} wrap="wrap">
1802 |                 <Button label={`View ${inv.invoiceNo}`} size="lg" variant="secondary" onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}>View</Button>
1803 |                 <Button label={`Reprint Receipt ${inv.invoiceNo}`} size="lg" onClick={async () => { await run(() => api.printReceipt(inv.id), "Receipt sent to printer"); }}>Reprint Receipt</Button>
1804 |               </HStack>
1805 |             } />
1806 |         ))}
1807 |       </List>
1808 |       {expandedId && (() => {
1809 |         const inv = invoices.find((i) => i.id === expandedId);
1810 |         if (!inv) return null;
1811 |         return (
1812 |           <VStack gap={2}>
1813 |             <Receipt invoice={inv} products={products} storeSettings={storeSettings} hideShareOnWhatsApp />
1814 |             <Button label={`Share on WhatsApp ${inv.invoiceNo}`} size="lg" variant="secondary" icon={<SvgIcon name="message" />}
1815 |               onClick={() => void shareInvoiceOnWhatsApp(inv)}>Share on WhatsApp</Button>
1816 |           </VStack>
1817 |         );
1818 |       })()}
1819 |     </VStack>
1820 |   );
1821 | }
1822 | 
1823 | function AccountDrawer({ api, settings, summary, isOpen, onOpenChange, onOpenSettings, onOpenInsights, onSaved }: {
1824 |   api: PosApi; settings: StoreSettings | null; summary: InsightsReport | null;
1825 |   isOpen: boolean; onOpenChange: (open: boolean) => void;
1826 |   onOpenSettings: () => void; onOpenInsights: () => void; onSaved: () => void;
1827 | }) {
1828 |   const { error, notice, setError, setNotice, run } = useAction();
1829 |   const envAll = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
1830 |   const isAndroidClient = typeof navigator !== "undefined" && /android/i.test(navigator.userAgent);
1831 |   const envClientId = isAndroidClient
1832 |     ? (envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || "")
1833 |     : (envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || "");
1834 |   const [clientId, setClientId] = useState(envClientId);
1835 |   const [backupPath, setBackupPath] = useState("");
1836 |   const [lastBackup, setLastBackup] = useState<BackupArtifact | null>(null);
1837 |   const [driveBackups, setDriveBackups] = useState<readonly GoogleDriveBackupInfo[]>([]);
1838 |   const [reportMonth, setReportMonth] = useState(() => new Date().toISOString().slice(0, 7));
1839 |   useEffect(() => {
1840 |     if (!isOpen) return;
1841 |     if (envClientId) setClientId((cur) => cur || envClientId);
1842 |     setError(""); setNotice("");
1843 |     void api.googleDriveListBackups().then((r) => { if (r.ok) setDriveBackups(r.value); });
1844 |   }, [isOpen, api, envClientId, setError, setNotice]);
1845 |   const printerConfigured = !!settings && settings.hardware.printerType !== "none" && settings.hardware.printerAddress.trim() !== "";
1846 |   const refreshDriveList = async () => {
1847 |     const r = await api.googleDriveListBackups();
1848 |     if (r.ok) setDriveBackups(r.value); else setError(r.error.message);
1849 |   };
1850 |   const tryShareReport = async (path: string, fileName: string) => {
1851 |     if (!path.startsWith("/")) return;
1852 |     try { await shareFile(`file://${path}`, { mimeType: "text/csv", title: fileName }); } catch { /* mock/web: notice already shown */ }
1853 |   };
1854 |   return (
1855 |     <Drawer isOpen={isOpen} onOpenChange={onOpenChange} label="Account" padding={4} side="end">
1856 |       <VStack gap={4}>
1857 |         <HStack gap={2} justify="between" vAlign="center" style={{ position: "sticky", top: 0, zIndex: 1 }}>
1858 |           <Heading level={2}>Account</Heading>
1859 |           <Button label="Close account" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
1860 |             onClick={() => onOpenChange(false)} />
1861 |         </HStack>
1862 |         <Feedback message={error} isError />
1863 |         <Feedback message={notice} />
1864 |         <Section>
1865 |           <Collapsible trigger={<Heading level={3}>Google Drive Sync</Heading>} defaultIsOpen>
1866 |           <VStack gap={3}>
1867 |             {settings?.googleEmail ? (
1868 |               <Text type="body" display="block">{`Google Account: ${settings.googleEmail}`}</Text>
1869 |             ) : (
1870 |               <>
1871 |                 <Badge label="Not connected" variant="warning" />
1872 |                 <Text type="body" color="secondary">Google Drive not connected</Text>
1873 |               </>
1874 |             )}
1875 |             <Text type="body" hasTabularNumbers display="block">
1876 |               {settings?.lastDriveBackupAt ? `Last Drive backup ${settings.lastDriveBackupAt} (${settings.lastDriveBackupSizeBytes ?? 0} bytes)` : "No Drive backup yet"}
1877 |             </Text>
1878 |             <TextInput label="Google Client ID" value={clientId} onChange={setClientId} placeholder="Google Desktop/Android Client ID" />
1879 |             <HStack gap={2} wrap="wrap">
1880 |               <Button label="Connect Google Drive" size="lg" variant="secondary" onClick={async () => {
1881 |                 const res = await run(() => api.googleDriveConnect(clientId), "Google Drive connected");
1882 |                 if (res?.ok) { onSaved(); await refreshDriveList(); }
1883 |               }} />
1884 |               {settings?.googleEmail && (
1885 |                 <Button label="Disconnect Google Drive" size="lg" variant="ghost" onClick={async () => {
1886 |                   const res = await run(() => api.googleDriveDisconnect(), "Google Drive disconnected");
1887 |                   if (res?.ok) onSaved();
1888 |                 }} />
1889 |               )}
1890 |             </HStack>
1891 |             <Button label="Backup to Google Drive Now" size="lg" variant="primary" onClick={async () => {
1892 |               const res = await run(() => api.googleDriveBackupNow(), "Google Drive backup created");
1893 |               if (res?.ok) { setNotice(`Google Drive backup created: ${res.value.fileName}`); onSaved(); await refreshDriveList(); }
1894 |             }} />
1895 |             <Button label="Restore from Google Drive" size="lg" variant="secondary" onClick={async () => {
1896 |               let backups = driveBackups;
1897 |               if (backups.length === 0) { const lr = await api.googleDriveListBackups(); if (lr.ok) { backups = lr.value; setDriveBackups(lr.value); } }
1898 |               const fileId = backups[0]?.fileId ?? backups[0]?.file_id ?? "";
1899 |               const res = await run(() => api.googleDriveRestore(fileId), "Restored from Google Drive");
1900 |               if (res?.ok) onSaved();
1901 |             }} />
1902 |             {driveBackups.length > 0 && (
1903 |               <List hasDividers header={<Heading level={3}>Drive Backups</Heading>}>
1904 |                 {driveBackups.map((b) => (
1905 |                   <ListItem key={b.fileId} label={b.fileName} description={`${b.createdAt} • ${b.sizeBytes} bytes`} />
1906 |                 ))}
1907 |               </List>
1908 |             )}
1909 |           </VStack>
1910 |           </Collapsible>
1911 |         </Section>
1912 |         <Section>
1913 |           <Collapsible trigger={<Heading level={3}>Offline Backup</Heading>} defaultIsOpen>
1914 |           <VStack gap={3}>
1915 |             <TextInput label="Backup file path" value={backupPath} onChange={setBackupPath} placeholder="Export a backup first" />
1916 |             <HStack gap={2} wrap="wrap">
1917 |               <Button label="Export backup" size="lg" variant="primary" onClick={async () => {
1918 |                 const res = await run(() => api.exportBackupFile(), "Backup exported");
1919 |                 if (res?.ok) { setLastBackup(res.value); setBackupPath(res.value.path); setNotice(`Backup exported: ${res.value.path}`); }
1920 |               }} />
1921 |               <Button label="Preview backup" size="lg" variant="secondary" onClick={async () => {
1922 |                 if (!backupPath) { setError("Export a backup first"); return; }
1923 |                 const res = await run(() => api.previewBackupFile(backupPath));
1924 |                 if (res?.ok) setNotice(`Backup preview valid: ${res.value.invoiceCount} invoices, ${res.value.productCount} products`);
1925 |               }} />
1926 |               <Button label="Restore backup" size="lg" variant="secondary" onClick={async () => {
1927 |                 if (!backupPath) { setError("Export a backup first"); return; }
1928 |                 const res = await run(() => api.restoreBackupFile(backupPath), "Backup restored");
1929 |                 if (res?.ok) { setNotice(`Backup restored: ${res.value.invoiceCount} invoices`); onSaved(); }
1930 |               }} />
1931 |             </HStack>
1932 |             {lastBackup && <Text type="body" hasTabularNumbers display="block">{`SHA-256 ${lastBackup.sha256}`}</Text>}
1933 |           </VStack>
1934 |           </Collapsible>
1935 |         </Section>
1936 |         <Section>
1937 |           <Collapsible trigger={<Heading level={3}>Insights</Heading>} defaultIsOpen>
1938 |           <VStack gap={3}>
1939 |             <DiscountImpactCard summary={summary} />
1940 |             <Button label="View Insights" size="lg" variant="secondary" onClick={onOpenInsights}>View Insights</Button>
1941 |           </VStack>
1942 |           </Collapsible>
1943 |         </Section>
1944 |         <Section>
1945 |           <Collapsible trigger={<Heading level={3}>Store Settings</Heading>} defaultIsOpen>
1946 |           <VStack gap={3}>
1947 |             {printerConfigured && settings && (
1948 |               <HStack gap={2} vAlign="center" wrap="wrap">
1949 |                 <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
1950 |                 <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
1951 |                   const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
1952 |                   if (res?.ok) onSaved();
1953 |                 }} />
1954 |               </HStack>
1955 |             )}
1956 |             <Button label="Open Store Settings" size="lg" variant="primary" onClick={onOpenSettings}>Store Settings</Button>
1957 |           </VStack>
1958 |           </Collapsible>
1959 |         </Section>
1960 |         <Section>
1961 |           <Collapsible trigger={<Heading level={3}>CA Reports</Heading>} defaultIsOpen>
1962 |           <VStack gap={3}>
1963 |             <TextInput label="Report month (YYYY-MM)" value={reportMonth} onChange={setReportMonth} placeholder="YYYY-MM" />
1964 |             <HStack gap={2} wrap="wrap">
1965 |               <Button label="Export GST Report" size="lg" variant="secondary" onClick={async () => {
1966 |                 const res = await run(() => api.exportGstReportCsv(reportMonth));
1967 |                 if (res?.ok) { setNotice(`GST report exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
1968 |               }} />
1969 |               <Button label="Export Khata Statement" size="lg" variant="secondary" onClick={async () => {
1970 |                 const res = await run(() => api.exportKhataStatementCsv());
1971 |                 if (res?.ok) { setNotice(`Khata statement exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
1972 |               }} />
1973 |             </HStack>
1974 |           </VStack>
1975 |           </Collapsible>
1976 |         </Section>
1977 |       </VStack>
1978 |     </Drawer>
1979 |   );
1980 | }
```

## apps/pos/src/services/posApi.ts
```
   1 | import { invoke } from '@tauri-apps/api/core';
   2 | import { appCacheDir } from '@tauri-apps/api/path';
   3 | 
   4 | export type Unit = 'pcs' | 'kg' | 'g' | 'ltr';
   5 | 
   6 | export type Result<T, E = PosApiError> =
   7 |   | { readonly ok: true; readonly value: T }
   8 |   | { readonly ok: false; readonly error: E };
   9 | 
  10 | export type PosApiErrorCode =
  11 |   | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
  12 |   | 'not_found' | 'empty_cart' | 'customer_required'
  13 |   | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'max_customers' | 'not_implemented'
  14 |   | 'printer_not_configured'
  15 |   | 'insufficient_dues' | 'insufficient_stock' | 'idempotency_conflict';
  16 | 
  17 | export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }
  18 | 
  19 | export interface Product {
  20 |   id: string; name: string; sku: string; unit: Unit;
  21 |   unitPricePaise: number; mrpPaise: number; gstRateBps: 0|500|1200|1800|2800;
  22 |   stockQty: number; lowThreshold: number; costPaise: number;
  23 |   imagePath: string | null;
  24 |   barcode: string | null;
  25 | }
  26 | export interface CartItem {
  27 |   productId: string; qty: number; unitPricePaise: number;
  28 |   batchId: string | null;
  29 |   costPricePaise: number | null;
  30 | }
  31 | 
  32 | export type PrinterDeviceType = 'bluetooth' | 'usb';
  33 | export type PrinterType = 'none' | 'bluetooth' | 'usb';
  34 | export type PaperWidth = 58 | 80;
  35 | 
  36 | export interface PrinterInfo {
  37 |   readonly id: string;
  38 |   readonly name: string;
  39 |   readonly type: PrinterDeviceType;
  40 |   readonly address: string;
  41 |   readonly paperWidth: PaperWidth;
  42 | }
  43 | 
  44 | export interface StoreSettingsHardware {
  45 |   readonly printerType: PrinterType;
  46 |   readonly printerName: string;
  47 |   readonly printerAddress: string;
  48 |   readonly paperWidth: PaperWidth;
  49 |   readonly autoPrint: boolean;
  50 | }
  51 | 
  52 | export interface PrintResult {
  53 |   readonly success: boolean;
  54 |   readonly message?: string;
  55 | }
  56 | 
  57 | export type RoundOffMode = 'customer' | 'shop' | 'off';
  58 | 
  59 | export interface StoreSettings {
  60 |   readonly id: string;
  61 |   readonly shopName: string;
  62 |   readonly upiId: string | null;
  63 |   readonly phone: string | null;
  64 |   readonly address: string | null;
  65 |   readonly gstin: string | null;
  66 |   readonly updatedAt: string;
  67 |   readonly invoicePrefix: string;
  68 |   readonly hardware: StoreSettingsHardware;
  69 |   readonly roundOffMode: RoundOffMode;
  70 |   readonly round_off_mode?: RoundOffMode;
  71 |   readonly googleEmail: string | null;
  72 |   readonly googleRefreshToken: string | null;
  73 |   readonly googleClientId: string | null;
  74 |   readonly lastDriveBackupAt: string | null;
  75 |   readonly lastDriveBackupSizeBytes: number | null;
  76 | }
  77 | 
  78 | export interface BackupArtifact {
  79 |   readonly path: string; readonly file_name: string; readonly fileName: string;
  80 |   readonly size_bytes: number; readonly sizeBytes: number;
  81 |   readonly sha256: string; readonly created_at: string; readonly createdAt: string;
  82 | }
  83 | export interface BackupPreview {
  84 |   readonly valid: boolean; readonly magic_ok: boolean; readonly magicOk: boolean;
  85 |   readonly sha256_ok: boolean; readonly sha256Ok: boolean;
  86 |   readonly invoice_count: number; readonly invoiceCount: number;
  87 |   readonly product_count: number; readonly productCount: number;
  88 |   readonly shop_name: string | null; readonly shopName: string | null;
  89 | }
  90 | export interface RestoreResult {
  91 |   readonly restored: boolean; readonly invoice_count: number; readonly invoiceCount: number;
  92 |   readonly product_count: number; readonly productCount: number;
  93 |   readonly settings_restored: boolean; readonly settingsRestored: boolean;
  94 | }
  95 | export interface ReportArtifact {
  96 |   readonly path: string; readonly file_name: string; readonly fileName: string;
  97 |   readonly mime_type: string; readonly mimeType: string;
  98 |   readonly record_count: number; readonly recordCount: number;
  99 | }
 100 | export interface GoogleDriveStatus {
 101 |   readonly connected: boolean; readonly email: string | null;
 102 |   readonly last_backup_at: string | null; readonly lastBackupAt: string | null;
 103 |   readonly last_backup_size_bytes: number | null; readonly lastBackupSizeBytes: number | null;
 104 | }
 105 | export interface GoogleDriveBackupInfo {
 106 |   readonly file_id: string; readonly fileId: string;
 107 |   readonly file_name: string; readonly fileName: string;
 108 |   readonly size_bytes: number; readonly sizeBytes: number;
 109 |   readonly created_at: string; readonly createdAt: string;
 110 | }
 111 | export interface InsightsReport {
 112 |   items: StockInsight[];
 113 |   expected_revenue_paise: number; expectedRevenuePaise?: number;
 114 |   collected_revenue_paise: number; collectedRevenuePaise?: number;
 115 |   total_discount_paise: number; totalDiscountPaise?: number;
 116 |   discount_rate_bps: number; discountRateBps?: number;
 117 |   net_margin_after_discount_paise: number; netMarginAfterDiscountPaise?: number;
 118 | }
 119 | export interface CheckoutInput {
 120 |   paymentMode: Invoice['paymentMode'];
 121 |   discountPaise?: number;
 122 |   roundOffPaise?: number;
 123 |   roundOffMode?: RoundOffMode;
 124 |   customerId?: string;
 125 | }
 126 | export type UpdateStoreSettingsInput = {
 127 |   shopName?: string; upiId?: string | null; phone?: string | null;
 128 |   address?: string | null; gstin?: string | null; invoicePrefix?: string;
 129 |   hardware?: Partial<StoreSettingsHardware>;
 130 |   roundOffMode?: RoundOffMode;
 131 |   googleEmail?: string | null;
 132 |   googleRefreshToken?: string | null;
 133 |   googleClientId?: string | null;
 134 |   clearPrinter?: boolean;
 135 |   clearGoogleAccount?: boolean;
 136 | };
 137 | 
 138 | export interface ProductBatch {
 139 |   readonly id: string;
 140 |   readonly productId: string;
 141 |   readonly batchCode: string;
 142 |   readonly costPricePaise: number;
 143 |   readonly qtyReceived: number;
 144 |   readonly qtyRemaining: number;
 145 |   readonly expiryDate: string | null;
 146 |   readonly createdAt: string;
 147 | }
 148 | 
 149 | export type ScanResolution =
 150 |   | { type: 'batch'; productId: string; productName: string; sku: string; batchId: string; batchCode: string }
 151 |   | { type: 'product'; productId: string; productName: string; sku: string; batchId: null; batchCode: null }
 152 |   | { type: 'variant'; products: readonly ScanVariantItem[] }
 153 |   | { type: 'not_found'; code: string };
 154 | 
 155 | export interface ScanVariantItem {
 156 |   readonly productId: string;
 157 |   readonly productName: string;
 158 |   readonly sku: string;
 159 |   readonly stockQty: number;
 160 |   readonly unitPricePaise: number;
 161 |   readonly unit: string;
 162 | }
 163 | 
 164 | export interface ImportProduct {
 165 |   readonly name: string;
 166 |   readonly sellingPriceRupees: number;
 167 |   readonly costPriceRupees: number;
 168 |   readonly stockQty: number;
 169 |   readonly unit: Unit;
 170 |   readonly gstRatePercent: 0 | 5 | 12 | 18 | 28;
 171 |   readonly barcode: string | null;
 172 | }
 173 | 
 174 | export interface ImportRowResult {
 175 |   readonly index: number;
 176 |   readonly valid: boolean;
 177 |   readonly product: ImportProduct | null;
 178 |   readonly error: string | null;
 179 | }
 180 | 
 181 | export interface ImportResult {
 182 |   readonly imported: number;
 183 |   readonly errors: ImportRowResult[];
 184 | }
 185 | export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
 186 | export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; }
 187 | export interface NewCustomer { name: string; phone?: string; }
 188 | export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
 189 | export interface Invoice {
 190 |   id: string; invoiceNo: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
 191 |   totalPaise: number; roundOffPaise: number; discountPaise: number;
 192 |   paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
 193 | }
 194 | export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }
 195 | 
 196 | export interface Supplier {
 197 |   id: string; name: string; phone: string | null; gstin: string | null;
 198 |   creditBalancePaise: number; updatedAt: string; deviceId: string;
 199 | }
 200 | export interface NewSupplier {
 201 |   name: string; phone?: string | null; gstin?: string | null;
 202 | }
 203 | export interface SupplierDuesEntry {
 204 |   id: string; supplierId: string; amountPaise: number;
 205 |   kind: 'charge' | 'payment'; note: string; createdAt: string;
 206 | }
 207 | export interface NewPurchaseOrderItem {
 208 |   productId: string; batchId?: string | null; qty: number;
 209 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 210 | }
 211 | export interface NewPurchaseOrder {
 212 |   supplierId: string; idempotencyKey?: string | null;
 213 |   items: NewPurchaseOrderItem[];
 214 | }
 215 | export interface PurchaseOrder {
 216 |   id: string; supplierId: string; subtotalPaise: number; gstPaise: number;
 217 |   totalPaise: number; idempotencyKey: string | null; createdAt: string;
 218 | }
 219 | export interface NewDebitNoteItem {
 220 |   productId: string; batchId: string; qty: number;
 221 |   costPricePaise: number; gstRateBps: 0 | 500 | 1200 | 1800 | 2800;
 222 | }
 223 | export interface NewDebitNote {
 224 |   supplierId: string; purchaseOrderId?: string | null;
 225 |   idempotencyKey?: string | null; items: NewDebitNoteItem[];
 226 | }
 227 | export interface DebitNote {
 228 |   id: string; supplierId: string; purchaseOrderId: string | null;
 229 |   subtotalPaise: number; gstPaise: number; totalPaise: number;
 230 |   idempotencyKey: string | null; createdAt: string;
 231 | }
 232 | 
 233 | export const MAX_HELD_BILLS = 3;
 234 | export const MAX_CART_ITEMS = 200;
 235 | export const MAX_PRODUCTS = 10000;
 236 | export const MAX_CUSTOMERS = 10000;
 237 | export const MAX_INVOICES = 1000;
 238 | export const MAX_BATCHES_PER_PRODUCT = 100;
 239 | export const MAX_SUPPLIER_QTY = 1000000;
 240 | export const MAX_SUPPLIER_ITEMS = 500;
 241 | export const MAX_IDEMPOTENCY_KEY_LEN = 128;
 242 | export const MAX_IMPORT_ROWS = 1000;
 243 | export const MAX_IMAGE_SIZE_BYTES = 5242880;
 244 | export const MAX_BACKUP_ARCHIVE_BYTES = 52428800;
 245 | export const MAX_BACKUP_DECOMPRESSED_BYTES = 134217728;
 246 | export const GST_RATES_BPS: readonly number[] = [0, 500, 1200, 1800, 2800];
 247 | 
 248 | export function lineGrossPaise(item: CartItem): number {
 249 |   return Math.round(item.unitPricePaise * item.qty);
 250 | }
 251 | export function lineGstPaiseFor(grossPaise: number, gstRateBps: number): number {
 252 |   return Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps));
 253 | }
 254 | 
 255 | // Canonical SKU rule (spec §3.4), shared TS + Rust:
 256 | // `<INITIALS><PACK>-<SEQ:04>`; pack regex `(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b`.
 257 | export function generateSku(name: string, seq: number): string {
 258 |   const units: Array<[string, string]> = [
 259 |     ['pack', 'P'], ['pcs', 'P'], ['ltr', 'L'], ['kg', 'K'], ['gm', 'G'], ['ml', 'L'], ['pc', 'P'], ['k', 'K'], ['g', 'G'], ['l', 'L'],
 260 |   ];
 261 |   let pack = '';
 262 |   let remainder = name;
 263 |   const m = name.match(/(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b/i);
 264 |   if (m && m.index !== undefined) {
 265 |     const unitLower = m[2].toLowerCase();
 266 |     const norm = units.find(([u]) => u === unitLower)?.[1] ?? '';
 267 |     let num = m[1];
 268 |     if (num.includes('.')) {
 269 |       num = num.replace(/0+$/, '').replace(/\.$/, '');
 270 |       if (num === '') num = '0';
 271 |     }
 272 |     pack = `${num}${norm}`;
 273 |     remainder = name.slice(0, m.index) + name.slice(m.index + m[0].length);
 274 |   }
 275 |   const words = remainder
 276 |     .split(/[\s-]+/)
 277 |     .map((tok) => tok.replace(/[^A-Za-z]/g, ''))
 278 |     .filter((w) => w.length > 0);
 279 |   let initials: string;
 280 |   if (words.length === 0) initials = 'HK';
 281 |   else if (words.length === 1) initials = words[0].slice(0, 3).toUpperCase();
 282 |   else initials = words.slice(0, 3).map((w) => w[0].toUpperCase()).join('');
 283 |   return `${initials}${pack}-${String(seq).padStart(4, '0')}`;
 284 | }
 285 | 
 286 | export function generateBatchCode(sku: string, batchNum: number): string {
 287 |   return `${sku}-B${String(batchNum).padStart(2, '0')}`;
 288 | }
 289 | 
 290 | export interface PosApi {
 291 |   listProducts(): Promise<Result<Product[]>>;
 292 |   addProduct(p: Omit<Product,'id'>): Promise<Result<Product>>;
 293 |   updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>>;
 294 |   getProduct(id: string): Promise<Result<Product | null>>;
 295 |   stockIn(productId: string, qty: number): Promise<Result<Product>>;
 296 |   listCustomers(): Promise<Result<Customer[]>>;
 297 |   addCustomer(input: NewCustomer): Promise<Result<Customer>>;
 298 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>>;
 299 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>>;
 300 |   listCart(): Promise<Result<CartItem[]>>;
 301 |   addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
 302 |   updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>>;
 303 |   removeCartItem(productId: string): Promise<Result<CartItem[]>>;
 304 |   clearCart(): Promise<Result<void>>;
 305 |   listHeldBills(): Promise<Result<HeldBill[]>>;
 306 |   holdBill(label: string, customerId?: string): Promise<Result<HeldBill>>;
 307 |   recallHeldBill(id: string): Promise<Result<HeldBill>>;
 308 |   deleteHeldBill(id: string): Promise<Result<void>>;
 309 |   checkout(input: CheckoutInput): Promise<Result<Invoice>>;
 310 |   listInvoices(): Promise<Result<Invoice[]>>;
 311 |   getInvoice(id: string): Promise<Result<Invoice>>;
 312 |   exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>>;
 313 |   previewBackupFile(archivePath: string): Promise<Result<BackupPreview>>;
 314 |   restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>>;
 315 |   exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>>;
 316 |   exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>>;
 317 |   googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>>;
 318 |   googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>>;
 319 |   googleDriveDisconnect(): Promise<Result<void>>;
 320 |   googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>>;
 321 |   googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>>;
 322 |   googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>>;
 323 |   getInsightsSummary(): Promise<Result<InsightsReport>>;
 324 |   listInsights(): Promise<Result<StockInsight[]>>;
 325 |   getStoreSettings(): Promise<Result<StoreSettings>>;
 326 |   updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>>;
 327 |   bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>>;
 328 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>>;
 329 |   listProductBatches(productId: string): Promise<Result<ProductBatch[]>>;
 330 |   resolveScanCode(code: string): Promise<Result<ScanResolution>>;
 331 |   listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
 332 |   printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
 333 |   printTestReceipt(): Promise<Result<PrintResult>>;
 334 |   listSuppliers(): Promise<Result<Supplier[]>>;
 335 |   addSupplier(input: NewSupplier): Promise<Result<Supplier>>;
 336 |   listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>>;
 337 |   recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>;
 338 |   createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>;
 339 |   listPurchaseOrders(): Promise<Result<PurchaseOrder[]>>;
 340 |   createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>;
 341 |   listDebitNotes(): Promise<Result<DebitNote[]>>;
 342 | }
 343 | 
 344 | type PosResult<T> = Result<T>;
 345 | 
 346 | // --- Rust snake_case wire types + explicit snake<->camel mapping (spec D21) ---
 347 | export interface RustStoreSettings {
 348 |   id: string; shop_name: string; upi_id: string | null; phone: string | null;
 349 |   address: string | null; gstin: string | null; updated_at: string;
 350 |   invoice_prefix?: string;
 351 |   printer_type: string; printer_name: string; printer_address: string;
 352 |   paper_width_mm: number; auto_print: boolean;
 353 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 354 |   last_drive_backup_at?: string | null; last_drive_backup_size_bytes?: number | null;
 355 | }
 356 | export interface RustNewStoreSettings {
 357 |   shop_name?: string; upi_id?: string | null; phone?: string | null;
 358 |   address?: string | null; gstin?: string | null;
 359 |   printer_type?: string; printer_name?: string; printer_address?: string;
 360 |   paper_width_mm?: number; auto_print?: boolean;
 361 |   round_off_mode?: string; google_email?: string | null; google_refresh_token?: string | null; google_client_id?: string | null;
 362 |   clear_printer?: boolean; clear_google_account?: boolean;
 363 |   invoice_prefix?: string;
 364 | }
 365 | export interface RustProductBatch {
 366 |   id: string; product_id: string; batch_code: string; cost_price_paise: number;
 367 |   qty_received: number; qty_remaining: number; expiry_date: string | null; created_at: string;
 368 | }
 369 | export interface RustImportProduct {
 370 |   name: string; selling_price_rupees: number; cost_price_rupees: number; stock_qty: number;
 371 |   unit: string; gst_rate_percent: number; barcode: string | null;
 372 | }
 373 | export interface RustImportRowResult {
 374 |   index: number; valid: boolean; product: RustImportProduct | null; error: string | null;
 375 | }
 376 | export interface RustImportResult { imported: number; errors: RustImportRowResult[]; }
 377 | 
 378 | export function toStoreSettings(r: RustStoreSettings): StoreSettings {
 379 |   return {
 380 |     id: r.id,
 381 |     shopName: r.shop_name,
 382 |     upiId: r.upi_id,
 383 |     phone: r.phone,
 384 |     address: r.address,
 385 |     gstin: r.gstin,
 386 |     updatedAt: r.updated_at,
 387 |     invoicePrefix: r.invoice_prefix ?? 'INV',
 388 |     hardware: {
 389 |       printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
 390 |       printerName: r.printer_name ?? '',
 391 |       printerAddress: r.printer_address ?? '',
 392 |       paperWidth: r.paper_width_mm === 80 ? 80 : 58,
 393 |       autoPrint: r.auto_print === true,
 394 |     },
 395 |     roundOffMode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 396 |     round_off_mode: (r.round_off_mode === 'shop' || r.round_off_mode === 'off') ? r.round_off_mode : 'customer',
 397 |     googleEmail: r.google_email ?? null,
 398 |     googleRefreshToken: r.google_refresh_token ?? null,
 399 |     googleClientId: r.google_client_id ?? null,
 400 |     lastDriveBackupAt: r.last_drive_backup_at ?? null,
 401 |     lastDriveBackupSizeBytes: r.last_drive_backup_size_bytes ?? null,
 402 |   };
 403 | }
 404 | 
 405 | export function fromNewStoreSettings(ts: UpdateStoreSettingsInput): RustNewStoreSettings {
 406 |   const out: RustNewStoreSettings = {};
 407 |   if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
 408 |   if ('invoicePrefix' in ts && ts.invoicePrefix !== undefined) out.invoice_prefix = ts.invoicePrefix;
 409 |   if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
 410 |   if ('phone' in ts) out.phone = ts.phone ?? null;
 411 |   if ('address' in ts) out.address = ts.address ?? null;
 412 |   if ('gstin' in ts) out.gstin = ts.gstin ?? null;
 413 |   const h = ts.hardware;
 414 |   if (h && 'printerType' in h && h.printerType !== undefined) out.printer_type = h.printerType;
 415 |   if (h && 'printerName' in h && h.printerName !== undefined) out.printer_name = h.printerName;
 416 |   if (h && 'printerAddress' in h && h.printerAddress !== undefined) out.printer_address = h.printerAddress;
 417 |   if (h && 'paperWidth' in h && h.paperWidth !== undefined) out.paper_width_mm = h.paperWidth;
 418 |   if (h && 'autoPrint' in h && h.autoPrint !== undefined) out.auto_print = h.autoPrint;
 419 |   if (ts.roundOffMode !== undefined) out.round_off_mode = ts.roundOffMode;
 420 |   if ('googleEmail' in ts && ts.googleEmail !== undefined) out.google_email = ts.googleEmail ?? null;
 421 |   if ('googleRefreshToken' in ts && ts.googleRefreshToken !== undefined) out.google_refresh_token = ts.googleRefreshToken ?? null;
 422 |   if ('googleClientId' in ts && ts.googleClientId !== undefined) out.google_client_id = ts.googleClientId ?? null;
 423 |   if (ts.clearPrinter !== undefined) out.clear_printer = ts.clearPrinter;
 424 |   if (ts.clearGoogleAccount !== undefined) out.clear_google_account = ts.clearGoogleAccount;
 425 |   return out;
 426 | }
 427 | export function toProductBatch(r: RustProductBatch): ProductBatch {
 428 |   return {
 429 |     id: r.id, productId: r.product_id, batchCode: r.batch_code, costPricePaise: r.cost_price_paise,
 430 |     qtyReceived: r.qty_received, qtyRemaining: r.qty_remaining, expiryDate: r.expiry_date, createdAt: r.created_at,
 431 |   };
 432 | }
 433 | export function fromImportProduct(ts: ImportProduct): RustImportProduct {
 434 |   return {
 435 |     name: ts.name, selling_price_rupees: ts.sellingPriceRupees, cost_price_rupees: ts.costPriceRupees,
 436 |     stock_qty: ts.stockQty, unit: ts.unit, gst_rate_percent: ts.gstRatePercent, barcode: ts.barcode,
 437 |   };
 438 | }
 439 | export function toImportProduct(r: RustImportProduct): ImportProduct {
 440 |   return {
 441 |     name: r.name, sellingPriceRupees: r.selling_price_rupees, costPriceRupees: r.cost_price_rupees,
 442 |     stockQty: r.stock_qty, unit: r.unit as Unit,
 443 |     gstRatePercent: r.gst_rate_percent as ImportProduct['gstRatePercent'], barcode: r.barcode,
 444 |   };
 445 | }
 446 | export function toImportResult(r: RustImportResult): ImportResult {
 447 |   return {
 448 |     imported: r.imported,
 449 |     errors: r.errors.map((e) => ({
 450 |       index: e.index, valid: e.valid,
 451 |       product: e.product ? toImportProduct(e.product) : null, error: e.error,
 452 |     })),
 453 |   };
 454 | }
 455 | 
 456 | function mapResult<T, U>(r: PosResult<T>, f: (v: T) => U): PosResult<U> {
 457 |   return r.ok ? { ok: true, value: f(r.value as T) } : r;
 458 | }
 459 | 
 460 | // --- Extended structs (spec §4.2): Rust snake_case <-> TS camelCase ---
 461 | export interface RustProduct {
 462 |   id: string; name: string; sku: string; unit: Unit;
 463 |   unit_price_paise: number; mrp_paise: number; gst_rate_bps: number;
 464 |   stock_qty: number; low_threshold: number; cost_paise: number;
 465 |   image_path: string | null; barcode: string | null;
 466 |   updated_at: string; device_id: string;
 467 | }
 468 | export interface RustCartItem {
 469 |   product_id: string; qty: number; unit_price_paise: number;
 470 |   batch_id: string | null; cost_price_paise: number | null;
 471 | }
 472 | export interface RustHeldBill {
 473 |   id: string; label: string; items: RustCartItem[]; createdAt: string; customerId?: string;
 474 | }
 475 | export interface RustInvoice {
 476 |   id: string; invoice_no: string; items: RustCartItem[];
 477 |   subtotal_paise: number; gst_paise: number; cgst_paise: number; sgst_paise: number;
 478 |   total_paise: number; round_off_paise: number; discount_paise: number;
 479 |   payment_mode: Invoice['paymentMode']; customer_id?: string; created_at: string;
 480 | }
 481 | 
 482 | export interface RustSupplier {
 483 |   id: string; name: string; phone: string | null; gstin: string | null;
 484 |   credit_balance_paise: number; updated_at: string; device_id: string;
 485 | }
 486 | export interface RustNewSupplier {
 487 |   name: string; phone?: string | null; gstin?: string | null;
 488 | }
 489 | export interface RustSupplierDuesEntry {
 490 |   id: string; supplier_id: string; amount_paise: number;
 491 |   kind: 'charge' | 'payment'; note: string; created_at: string;
 492 | }
 493 | export interface RustNewPurchaseOrderItem {
 494 |   product_id: string; batch_id: string | null; qty: number;
 495 |   cost_price_paise: number; gst_rate_bps: number;
 496 | }
 497 | export interface RustNewPurchaseOrder {
 498 |   supplier_id: string; idempotency_key: string | null;
 499 |   items: RustNewPurchaseOrderItem[];
 500 | }
 501 | export interface RustPurchaseOrder {
 502 |   id: string; supplier_id: string; subtotal_paise: number; gst_paise: number;
 503 |   total_paise: number; idempotency_key: string | null; created_at: string;
 504 | }
 505 | export interface RustNewDebitNoteItem {
 506 |   product_id: string; batch_id: string; qty: number;
 507 |   cost_price_paise: number; gst_rate_bps: number;
 508 | }
 509 | export interface RustNewDebitNote {
 510 |   supplier_id: string; purchase_order_id: string | null;
 511 |   idempotency_key: string | null; items: RustNewDebitNoteItem[];
 512 | }
 513 | export interface RustDebitNote {
 514 |   id: string; supplier_id: string; purchase_order_id: string | null;
 515 |   subtotal_paise: number; gst_paise: number; total_paise: number;
 516 |   idempotency_key: string | null; created_at: string;
 517 | }
 518 | 
 519 | export function toSupplier(r: RustSupplier): Supplier {
 520 |   return {
 521 |     id: r.id, name: r.name, phone: r.phone, gstin: r.gstin,
 522 |     creditBalancePaise: r.credit_balance_paise, updatedAt: r.updated_at, deviceId: r.device_id,
 523 |   };
 524 | }
 525 | export function fromNewSupplier(input: NewSupplier): RustNewSupplier {
 526 |   return { name: input.name, phone: input.phone ?? null, gstin: input.gstin ?? null };
 527 | }
 528 | export function toSupplierDuesEntry(r: RustSupplierDuesEntry): SupplierDuesEntry {
 529 |   return {
 530 |     id: r.id, supplierId: r.supplier_id, amountPaise: r.amount_paise,
 531 |     kind: r.kind, note: r.note, createdAt: r.created_at,
 532 |   };
 533 | }
 534 | export function fromNewPurchaseOrder(input: NewPurchaseOrder): RustNewPurchaseOrder {
 535 |   return {
 536 |     supplier_id: input.supplierId,
 537 |     idempotency_key: input.idempotencyKey ?? null,
 538 |     items: input.items.map((it) => ({
 539 |       product_id: it.productId, batch_id: it.batchId ?? null,
 540 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 541 |     })),
 542 |   };
 543 | }
 544 | export function toPurchaseOrder(r: RustPurchaseOrder): PurchaseOrder {
 545 |   return {
 546 |     id: r.id, supplierId: r.supplier_id, subtotalPaise: r.subtotal_paise,
 547 |     gstPaise: r.gst_paise, totalPaise: r.total_paise,
 548 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 549 |   };
 550 | }
 551 | export function fromNewDebitNote(input: NewDebitNote): RustNewDebitNote {
 552 |   return {
 553 |     supplier_id: input.supplierId,
 554 |     purchase_order_id: input.purchaseOrderId ?? null,
 555 |     idempotency_key: input.idempotencyKey ?? null,
 556 |     items: input.items.map((it) => ({
 557 |       product_id: it.productId, batch_id: it.batchId,
 558 |       qty: it.qty, cost_price_paise: it.costPricePaise, gst_rate_bps: it.gstRateBps,
 559 |     })),
 560 |   };
 561 | }
 562 | export function toDebitNote(r: RustDebitNote): DebitNote {
 563 |   return {
 564 |     id: r.id, supplierId: r.supplier_id, purchaseOrderId: r.purchase_order_id,
 565 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise, totalPaise: r.total_paise,
 566 |     idempotencyKey: r.idempotency_key, createdAt: r.created_at,
 567 |   };
 568 | }
 569 | 
 570 | export function toProduct(r: RustProduct): Product {
 571 |   return {
 572 |     id: r.id, name: r.name, sku: r.sku, unit: r.unit,
 573 |     unitPricePaise: r.unit_price_paise, mrpPaise: r.mrp_paise,
 574 |     gstRateBps: r.gst_rate_bps as Product['gstRateBps'],
 575 |     stockQty: r.stock_qty, lowThreshold: r.low_threshold, costPaise: r.cost_paise,
 576 |     imagePath: r.image_path, barcode: r.barcode,
 577 |   };
 578 | }
 579 | export function fromNewProduct(p: Omit<Product, 'id'>) {
 580 |   return {
 581 |     name: p.name, sku: p.sku, unit: p.unit,
 582 |     unit_price_paise: p.unitPricePaise, mrp_paise: p.mrpPaise, gst_rate_bps: p.gstRateBps,
 583 |     stock_qty: p.stockQty, low_threshold: p.lowThreshold, cost_paise: p.costPaise,
 584 |     barcode: p.barcode && p.barcode.trim() !== '' ? p.barcode.trim() : null,
 585 |   };
 586 | }
 587 | export function fromProductPatch(patch: Partial<Product>) {
 588 |   const out: Record<string, unknown> = {};
 589 |   if (patch.name !== undefined) out.name = patch.name;
 590 |   if (patch.sku !== undefined) out.sku = patch.sku;
 591 |   if (patch.unit !== undefined) out.unit = patch.unit;
 592 |   if (patch.unitPricePaise !== undefined) out.unit_price_paise = patch.unitPricePaise;
 593 |   if (patch.mrpPaise !== undefined) out.mrp_paise = patch.mrpPaise;
 594 |   if (patch.gstRateBps !== undefined) out.gst_rate_bps = patch.gstRateBps;
 595 |   if (patch.stockQty !== undefined) out.stock_qty = patch.stockQty;
 596 |   if (patch.lowThreshold !== undefined) out.low_threshold = patch.lowThreshold;
 597 |   if (patch.costPaise !== undefined) out.cost_paise = patch.costPaise;
 598 |   if (patch.barcode !== undefined) out.barcode = patch.barcode;
 599 |   if (patch.imagePath !== undefined) out.image_path = patch.imagePath;
 600 |   return out;
 601 | }
 602 | export function toCartItem(r: RustCartItem): CartItem {
 603 |   return {
 604 |     productId: r.product_id, qty: r.qty, unitPricePaise: r.unit_price_paise,
 605 |     batchId: r.batch_id, costPricePaise: r.cost_price_paise,
 606 |   };
 607 | }
 608 | export function toHeldBill(r: RustHeldBill): HeldBill {
 609 |   return {
 610 |     id: r.id, label: r.label, items: r.items.map(toCartItem), createdAt: r.createdAt,
 611 |     ...(r.customerId ? { customerId: r.customerId } : {}),
 612 |   };
 613 | }
 614 | export function toInvoice(r: RustInvoice): Invoice {
 615 |   return {
 616 |     id: r.id, invoiceNo: r.invoice_no, items: r.items.map(toCartItem),
 617 |     subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise,
 618 |     cgstPaise: r.cgst_paise, sgstPaise: r.sgst_paise, totalPaise: r.total_paise,
 619 |     roundOffPaise: r.round_off_paise, discountPaise: r.discount_paise,
 620 |     paymentMode: r.payment_mode,
 621 |     ...(r.customer_id ? { customerId: r.customer_id } : {}),
 622 |     createdAt: r.created_at,
 623 |   };
 624 | }
 625 | 
 626 | type RustBackupArtifact = { path: string; file_name: string; size_bytes: number; sha256: string; created_at: string };
 627 | type RustBackupPreview = { valid: boolean; magic_ok: boolean; sha256_ok: boolean; invoice_count: number; product_count: number; shop_name: string | null };
 628 | type RustRestoreResult = { restored: boolean; invoice_count: number; product_count: number; settings_restored: boolean };
 629 | type RustReportArtifact = { path: string; file_name: string; mime_type: string; record_count: number };
 630 | type RustGoogleDriveStatus = { connected: boolean; email: string | null; last_backup_at: string | null; last_backup_size_bytes: number | null };
 631 | type RustGoogleDriveBackupInfo = { file_id: string; file_name: string; size_bytes: number; created_at: string };
 632 | type RustInsightsReport = { items: StockInsight[]; expected_revenue_paise: number; collected_revenue_paise: number; total_discount_paise: number; discount_rate_bps: number; net_margin_after_discount_paise: number };
 633 | 
 634 | function toBackupArtifact(r: RustBackupArtifact): BackupArtifact { return { ...r, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 635 | function toBackupPreview(r: RustBackupPreview): BackupPreview { return { ...r, magicOk: r.magic_ok, sha256Ok: r.sha256_ok, invoiceCount: r.invoice_count, productCount: r.product_count, shopName: r.shop_name }; }
 636 | function toRestoreResult(r: RustRestoreResult): RestoreResult { return { ...r, invoiceCount: r.invoice_count, productCount: r.product_count, settingsRestored: r.settings_restored }; }
 637 | function toReportArtifact(r: RustReportArtifact): ReportArtifact { return { ...r, fileName: r.file_name, mimeType: r.mime_type, recordCount: r.record_count }; }
 638 | function toGoogleDriveStatus(r: RustGoogleDriveStatus): GoogleDriveStatus { return { ...r, lastBackupAt: r.last_backup_at, lastBackupSizeBytes: r.last_backup_size_bytes }; }
 639 | function toGoogleDriveBackupInfo(r: RustGoogleDriveBackupInfo): GoogleDriveBackupInfo { return { ...r, fileId: r.file_id, fileName: r.file_name, sizeBytes: r.size_bytes, createdAt: r.created_at }; }
 640 | function toInsightsReport(r: RustInsightsReport): InsightsReport { return { ...r, expectedRevenuePaise: r.expected_revenue_paise, collectedRevenuePaise: r.collected_revenue_paise, totalDiscountPaise: r.total_discount_paise, discountRateBps: r.discount_rate_bps, netMarginAfterDiscountPaise: r.net_margin_after_discount_paise }; }
 641 | 
 642 | export class TauriPosApi implements PosApi {
 643 |   constructor(private readonly invokeCommand: typeof invoke = invoke) {}
 644 | 
 645 |   async listProducts(): Promise<Result<Product[]>> { const r = await this.invokeCommand<PosResult<RustProduct[]>>('product_list', {}); return mapResult(r, (rows) => rows.map(toProduct)); }
 646 |   async addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_add', { p: fromNewProduct(p) }); return mapResult(r, toProduct); }
 647 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_update', { id, patch: fromProductPatch(patch) }); return mapResult(r, toProduct); }
 648 |   async getProduct(id: string): Promise<Result<Product | null>> { const r = await this.invokeCommand<PosResult<RustProduct | null>>('product_get', { id }); return mapResult(r, (v) => (v ? toProduct(v) : null)); }
 649 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('stock_in', { productId, qty }); return mapResult(r, toProduct); }
 650 |   listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
 651 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> { return this.invokeCommand<PosResult<Customer>>('customer_add', { input }); }
 652 |   recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
 653 |   listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
 654 |   async listCart(): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_list', {}); return mapResult(r, (rows) => rows.map(toCartItem)); }
 655 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_add', { productId, qty, batchId: batchId ?? null }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 656 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_update', { productId, qty }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 657 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_remove', { productId }); return mapResult(r, (rows) => rows.map(toCartItem)); }
 658 |   clearCart(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('cart_clear', {}); }
 659 |   async listHeldBills(): Promise<Result<HeldBill[]>> { const r = await this.invokeCommand<PosResult<RustHeldBill[]>>('held_bill_list', {}); return mapResult(r, (rows) => rows.map(toHeldBill)); }
 660 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); return mapResult(r, toHeldBill); }
 661 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_recall', { id }); return mapResult(r, toHeldBill); }
 662 |   deleteHeldBill(id: string): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('held_bill_delete', { id }); }
 663 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('checkout', { input }); return mapResult(r, toInvoice); }
 664 |   listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
 665 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
 666 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_get', {});
 667 |     return mapResult(r, toStoreSettings);
 668 |   }
 669 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
 670 |     const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_update', { input: fromNewStoreSettings(input) });
 671 |     return mapResult(r, toStoreSettings);
 672 |   }
 673 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
 674 |     const r = await this.invokeCommand<PosResult<RustImportResult>>('bulk_import_products', { items: items.map(fromImportProduct) });
 675 |     return mapResult(r, toImportResult);
 676 |   }
 677 |   saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
 678 |     return this.invokeCommand<PosResult<string>>('save_product_image', { productId, base64Webp });
 679 |   }
 680 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
 681 |     const r = await this.invokeCommand<PosResult<RustProductBatch[]>>('list_product_batches', { productId });
 682 |     return mapResult(r, (rows) => rows.map(toProductBatch));
 683 |   }
 684 |   // Rust wire is already camelCase fields + "type" tag, matching TS ScanResolution 1:1.
 685 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
 686 |     const r = await this.invokeCommand<PosResult<ScanResolution>>('resolve_scan_code', { code });
 687 |     return r;
 688 |   }
 689 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
 690 |     const r = await this.invokeCommand<PosResult<PrinterInfo[]>>('list_printers', {});
 691 |     return r;
 692 |   }
 693 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
 694 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_receipt', { invoiceId });
 695 |     return r;
 696 |   }
 697 |   async printTestReceipt(): Promise<Result<PrintResult>> {
 698 |     const r = await this.invokeCommand<PosResult<PrintResult>>('print_test_receipt', {});
 699 |     return r;
 700 |   }
 701 |   async listInvoices(): Promise<Result<Invoice[]>> { const r = await this.invokeCommand<PosResult<RustInvoice[]>>('invoice_list', {}); return mapResult(r, (rows) => rows.map(toInvoice)); }
 702 |   async getInvoice(id: string): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('invoice_get', { id }); return mapResult(r, toInvoice); }
 703 |   private async resolveDir(explicit?: string): Promise<string> {
 704 |     if (explicit && explicit.trim() !== '') return explicit;
 705 |     try { return await appCacheDir(); } catch { return ''; }
 706 |   }
 707 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> { const r = await this.invokeCommand<PosResult<RustBackupArtifact>>('export_backup_file_cmd', { destDir: await this.resolveDir(destDir) }); return mapResult(r, toBackupArtifact); }
 708 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> { const r = await this.invokeCommand<PosResult<RustBackupPreview>>('preview_backup_file_cmd', { archivePath }); return mapResult(r, toBackupPreview); }
 709 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('restore_backup_file_cmd', { archivePath }); return mapResult(r, toRestoreResult); }
 710 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_gst_report_csv_cmd', { yearMonth, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 711 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> { const r = await this.invokeCommand<PosResult<RustReportArtifact>>('export_khata_statement_csv_cmd', { customerId: customerId ?? null, destDir: await this.resolveDir(destDir) }); return mapResult(r, toReportArtifact); }
 712 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
 713 |     if (!clientId || clientId.trim() === '') return { ok: false, error: { code: 'invalid_amount', message: 'Google Drive Client ID not configured' } };
 714 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_connect_cmd', { clientId }); return mapResult(r, toGoogleDriveStatus);
 715 |   }
 716 |   async googleDriveCompleteCode(code: string, clientId?: string, codeVerifier?: string, redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
 717 |     const r = await this.invokeCommand<PosResult<RustGoogleDriveStatus>>('google_drive_complete_code_cmd', { code, clientId: clientId ?? null, codeVerifier: codeVerifier ?? null, redirectUri: redirectUri ?? null }); return mapResult(r, toGoogleDriveStatus);
 718 |   }
 719 |   async googleDriveDisconnect(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('google_drive_disconnect_cmd', {}); }
 720 |   async googleDriveBackupNow(cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo>>('google_drive_backup_now_cmd', { cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toGoogleDriveBackupInfo); }
 721 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { const r = await this.invokeCommand<PosResult<RustGoogleDriveBackupInfo[]>>('google_drive_list_backups_cmd', {}); return mapResult(r, (rows) => rows.map(toGoogleDriveBackupInfo)); }
 722 |   async googleDriveRestore(fileId: string, cacheDir?: string): Promise<Result<RestoreResult>> { const r = await this.invokeCommand<PosResult<RustRestoreResult>>('google_drive_restore_cmd', { fileId, cacheDir: await this.resolveDir(cacheDir) }); return mapResult(r, toRestoreResult); }
 723 |   async getInsightsSummary(): Promise<Result<InsightsReport>> { const r = await this.invokeCommand<PosResult<RustInsightsReport>>('insights_summary', {}); return mapResult(r, toInsightsReport); }
 724 |   async listSuppliers(): Promise<Result<Supplier[]>> { const r = await this.invokeCommand<PosResult<RustSupplier[]>>('supplier_list', {}); return mapResult(r, (rows) => rows.map(toSupplier)); }
 725 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> { const r = await this.invokeCommand<PosResult<RustSupplier>>('supplier_add', { input: fromNewSupplier(input) }); return mapResult(r, toSupplier); }
 726 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry[]>>('supplier_dues_list', { supplierId }); return mapResult(r, (rows) => rows.map(toSupplierDuesEntry)); }
 727 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>> { const r = await this.invokeCommand<PosResult<RustSupplierDuesEntry>>('supplier_payment_record', { supplierId, amountPaise, note: note ?? null }); return mapResult(r, toSupplierDuesEntry); }
 728 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder>>('purchase_order_create', { input: fromNewPurchaseOrder(input) }); return mapResult(r, toPurchaseOrder); }
 729 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> { const r = await this.invokeCommand<PosResult<RustPurchaseOrder[]>>('purchase_order_list', {}); return mapResult(r, (rows) => rows.map(toPurchaseOrder)); }
 730 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> { const r = await this.invokeCommand<PosResult<RustDebitNote>>('debit_note_create', { input: fromNewDebitNote(input) }); return mapResult(r, toDebitNote); }
 731 |   async listDebitNotes(): Promise<Result<DebitNote[]>> { const r = await this.invokeCommand<PosResult<RustDebitNote[]>>('debit_note_list', {}); return mapResult(r, (rows) => rows.map(toDebitNote)); }
 732 | }
 733 | 
 734 | // MockPosApi when VITE_POS_MODE=mock, else TauriPosApi
 735 | export function getPosApi(): PosApi {
 736 |   const mode = (import.meta as unknown as { env?: { VITE_POS_MODE?: string } }).env?.VITE_POS_MODE;
 737 |   return mode === 'mock' ? new MockPosApi() : new TauriPosApi();
 738 | }
 739 | 
 740 | export interface InvoiceTotals {
 741 |   subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
 742 |   totalPaise: number; discountPaise: number; roundOffPaise: number;
 743 | }
 744 | 
 745 | export function previewInvoiceTotals(
 746 |   items: CartItem[], products: Product[], discountPaise = 0, roundOffPaise = 0, roundOffMode?: RoundOffMode,
 747 | ): InvoiceTotals {
 748 |   let subtotalPaise = 0; let gstPaise = 0;
 749 |   for (const item of items) {
 750 |     const product = products.find((p) => p.id === item.productId);
 751 |     const gross = lineGrossPaise(item);
 752 |     subtotalPaise += gross;
 753 |     gstPaise += lineGstPaiseFor(gross, product ? product.gstRateBps : 0);
 754 |   }
 755 |   const cgstPaise = Math.floor(gstPaise / 2);
 756 |   const sgstPaise = gstPaise - cgstPaise;
 757 |   let effectiveRoundOffPaise = roundOffPaise;
 758 |   if (roundOffMode === 'customer' || roundOffMode === 'shop') {
 759 |     const net = subtotalPaise - discountPaise;
 760 |     const rem = ((net % 100) + 100) % 100;
 761 |     effectiveRoundOffPaise = roundOffMode === 'customer' ? (rem === 0 ? 0 : -rem) : (rem === 0 ? 0 : 100 - rem);
 762 |   }
 763 |   const totalPaise = Math.max(0, subtotalPaise - discountPaise + effectiveRoundOffPaise);
 764 |   return { subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, discountPaise, roundOffPaise: effectiveRoundOffPaise };
 765 | }
 766 | 
 767 | const STORAGE_KEY = 'hal-khata-pos-v1';
 768 | const memoryStore: Record<string, string> = {};
 769 | 
 770 | function storageGet(key: string): string | null {
 771 |   try {
 772 |     if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
 773 |   } catch { /* fall through */ }
 774 |   return memoryStore[key] ?? null;
 775 | }
 776 | function storageSet(key: string, value: string): void {
 777 |   memoryStore[key] = value;
 778 |   try {
 779 |     if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
 780 |   } catch { /* in-memory fallback retained */ }
 781 | }
 782 | 
 783 | interface MockState {
 784 |   products: Product[]; customers: Customer[]; khata: KhataEntry[];
 785 |   cart: CartItem[]; heldBills: HeldBill[]; invoices: Invoice[];
 786 |   batches: ProductBatch[];
 787 |   storeSettings: StoreSettings;
 788 |   invoiceSeq: number;
 789 |   backupBlob?: string;
 790 |   backupPath?: string;
 791 |   googleBackups?: GoogleDriveBackupInfo[];
 792 |   lastReportCsv?: string;
 793 |   suppliers?: Supplier[];
 794 |   supplierDues?: SupplierDuesEntry[];
 795 |   purchaseOrders?: PurchaseOrder[];
 796 |   debitNotes?: DebitNote[];
 797 |   idempotencyKeys?: Array<{ domain: 'purchase_order' | 'debit_note'; key: string; payloadHash: string; referenceId: string }>;
 798 | }
 799 | 
 800 | // b-07b D4/D5: prefix normalize per spec §4.2 (trim -> uppercase; empty -> 'INV';
 801 | // else ^[A-Z0-9][A-Z0-9-]{0,15}$). Strict variant returns null on invalid input.
 802 | function parseInvoicePrefix(raw: string | undefined): string | null {
 803 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 804 |   if (t === '') return 'INV';
 805 |   if (!/^[A-Z0-9][A-Z0-9-]{0,15}$/.test(t)) return null;
 806 |   return t;
 807 | }
 808 | function normalizeInvoicePrefixValue(raw: unknown): string {
 809 |   const t = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
 810 |   return t === '' ? 'INV' : t;
 811 | }
 812 | 
 813 | function defaultStoreSettings(): StoreSettings {
 814 |   return {
 815 |     id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
 816 |     updatedAt: new Date().toISOString(),
 817 |     invoicePrefix: 'INV',
 818 |     hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
 819 |     roundOffMode: 'customer', round_off_mode: 'customer',
 820 |     googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
 821 |   };
 822 | }
 823 | const MOCK_PRINTERS: PrinterInfo[] = [
 824 |   { id: 'mock-bt-1', name: 'RPP02N (Mock)', type: 'bluetooth', address: '00:11:22:33:44:55', paperWidth: 58 },
 825 |   { id: 'mock-usb-1', name: 'USB Printer (Mock)', type: 'usb', address: '/dev/ttyUSB0', paperWidth: 80 },
 826 | ];
 827 | 
 828 | function normalizeState(raw: MockState): MockState {
 829 |   const state: MockState = {
 830 |     products: Array.isArray(raw.products) ? raw.products : [],
 831 |     customers: Array.isArray(raw.customers) ? raw.customers : [],
 832 |     khata: Array.isArray(raw.khata) ? raw.khata : [],
 833 |     cart: Array.isArray(raw.cart) ? raw.cart : [],
 834 |     heldBills: Array.isArray(raw.heldBills) ? raw.heldBills : [],
 835 |     invoices: Array.isArray(raw.invoices) ? raw.invoices : [],
 836 |     batches: Array.isArray(raw.batches) ? raw.batches : [],
 837 |     storeSettings: raw.storeSettings ?? defaultStoreSettings(),
 838 |     invoiceSeq: typeof raw.invoiceSeq === 'number' ? raw.invoiceSeq : (raw.invoices?.length ?? 0),
 839 |     backupBlob: raw.backupBlob, backupPath: raw.backupPath,
 840 |     googleBackups: Array.isArray(raw.googleBackups) ? raw.googleBackups : [],
 841 |     lastReportCsv: raw.lastReportCsv,
 842 |     suppliers: Array.isArray(raw.suppliers) ? raw.suppliers : [],
 843 |     supplierDues: Array.isArray(raw.supplierDues) ? raw.supplierDues : [],
 844 |     purchaseOrders: Array.isArray(raw.purchaseOrders) ? raw.purchaseOrders : [],
 845 |     debitNotes: Array.isArray(raw.debitNotes) ? raw.debitNotes : [],
 846 |     idempotencyKeys: Array.isArray(raw.idempotencyKeys) ? raw.idempotencyKeys : [],
 847 |   };
 848 |   { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
 849 |     if (hw.paperWidth !== 80) hw.paperWidth = 58;
 850 |     if (!['none', 'bluetooth', 'usb'].includes(hw.printerType)) hw.printerType = 'none';
 851 |     state.storeSettings = { ...defaultStoreSettings(), ...state.storeSettings, invoicePrefix: normalizeInvoicePrefixValue(state.storeSettings.invoicePrefix), hardware: hw };
 852 |     if (!['customer','shop','off'].includes(state.storeSettings.roundOffMode as string)) state.storeSettings = { ...state.storeSettings, roundOffMode: 'customer', round_off_mode: 'customer' };
 853 |     state.storeSettings = { ...state.storeSettings, round_off_mode: state.storeSettings.roundOffMode, googleEmail: state.storeSettings.googleEmail ?? null, googleRefreshToken: state.storeSettings.googleRefreshToken ?? null, googleClientId: state.storeSettings.googleClientId ?? null, lastDriveBackupAt: state.storeSettings.lastDriveBackupAt ?? null, lastDriveBackupSizeBytes: state.storeSettings.lastDriveBackupSizeBytes ?? null }; }
 854 |   for (const p of state.products) {
 855 |     p.imagePath = p.imagePath ?? null;
 856 |     p.barcode = normalizeBarcode(p.barcode);
 857 |   }
 858 |   for (const item of state.cart) {
 859 |     item.batchId = item.batchId ?? null;
 860 |     item.costPricePaise = item.costPricePaise ?? null;
 861 |   }
 862 |   for (const inv of state.invoices) {
 863 |     inv.invoiceNo = inv.invoiceNo ?? 'INV-0001';
 864 |     for (const item of inv.items ?? []) {
 865 |       item.batchId = item.batchId ?? null;
 866 |       item.costPricePaise = item.costPricePaise ?? null;
 867 |     }
 868 |   }
 869 |   for (const b of state.heldBills) {
 870 |     for (const item of b.items ?? []) {
 871 |       item.batchId = item.batchId ?? null;
 872 |       item.costPricePaise = item.costPricePaise ?? null;
 873 |     }
 874 |   }
 875 |   return state;
 876 | }
 877 | 
 878 | function uid(prefix: string): string {
 879 |   const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto
 880 |     ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
 881 |   return `${prefix}-${rand}`;
 882 | }
 883 | 
 884 | function seedState(): MockState {
 885 |   const P = (n: number, name: string, sku: string, unit: Unit, price: number, mrp: number,
 886 |     gst: Product['gstRateBps'], stock: number, low: number, cost: number, barcode: string | null = null): Product =>
 887 |     ({ id: `p-${n}`, name, sku, unit, unitPricePaise: price, mrpPaise: mrp, gstRateBps: gst, stockQty: stock, lowThreshold: low, costPaise: cost, imagePath: null, barcode });
 888 |   const products: Product[] = [
 889 |     P(1, 'Aashirvaad Atta 10kg', 'SKU-001', 'pcs', 48500, 52000, 0, 40, 10, 42000),
 890 |     P(2, 'Tata Salt 1kg', 'SKU-002', 'pcs', 2800, 3000, 0, 120, 20, 2400, '890100100001'),
 891 |     P(3, 'Basmati Rice 5kg', 'SKU-003', 'pcs', 64900, 69900, 0, 25, 8, 56000),
 892 |     P(4, 'Toor Dal 1kg', 'SKU-004', 'pcs', 14900, 16500, 0, 3, 10, 12500),
 893 |     P(5, 'Amul Taaza Milk 1ltr', 'SKU-005', 'ltr', 6600, 6600, 0, 0, 12, 6000),
 894 |     P(6, 'Sugar 1kg', 'SKU-006', 'pcs', 4300, 4500, 0, 80, 15, 3800),
 895 |     P(7, 'Sunflower Oil 1ltr', 'SKU-007', 'ltr', 13500, 14500, 1200, 30, 10, 11500),
 896 |     P(8, 'Parle-G Biscuits', 'SKU-008', 'pcs', 2500, 2500, 1200, 200, 40, 2100),
 897 |     P(9, 'Maggi Noodles 12-pack', 'SKU-009', 'pcs', 16800, 18000, 1200, 45, 12, 14500),
 898 |     P(10, 'Coca-Cola 750ml', 'SKU-010', 'pcs', 4000, 4000, 2800, 60, 15, 3300),
 899 |     P(11, 'Wheat Flour (loose)', 'SKU-011', 'kg', 4200, 4500, 0, 2, 20, 3600),
 900 |     P(12, 'Onion', 'SKU-012', 'kg', 3500, 4000, 0, 50, 10, 2800),
 901 |     P(13, 'Tomato', 'SKU-013', 'kg', 4000, 4500, 0, 35, 10, 3000),
 902 |     P(14, 'Potato', 'SKU-014', 'kg', 3000, 3200, 0, 5, 15, 2400),
 903 |     P(15, 'Tea Powder 250g', 'SKU-015', 'pcs', 14000, 15000, 500, 28, 8, 11800),
 904 |     P(16, 'Coffee Powder 100g', 'SKU-016', 'pcs', 9500, 10000, 1200, 18, 6, 8000),
 905 |     P(17, 'Surf Excel 1kg', 'SKU-017', 'pcs', 11500, 12000, 1800, 22, 8, 9800),
 906 |     P(18, 'Vim Bar', 'SKU-018', 'pcs', 3500, 3800, 1800, 70, 20, 2900),
 907 |     P(19, 'Colgate 150g', 'SKU-019', 'pcs', 10500, 11000, 1800, 26, 10, 8800),
 908 |     P(20, 'Dove Soap', 'SKU-020', 'pcs', 4500, 4500, 1800, 8, 12, 3800),
 909 |     P(21, 'Jeera 100g', 'SKU-021', 'pcs', 8500, 9000, 500, 15, 5, 7000),
 910 |     P(22, 'Chilli Powder 100g', 'SKU-022', 'pcs', 6000, 6500, 500, 1, 6, 5000),
 911 |     P(23, 'Groundnut Oil 1ltr', 'SKU-023', 'ltr', 18500, 19500, 1200, 14, 6, 16000),
 912 |     P(24, 'Notebook A4', 'SKU-024', 'pcs', 9000, 10000, 1200, 33, 10, 7500),
 913 |     P(25, 'Refined Flour (Maida)', 'SKU-025', 'kg', 3800, 4000, 0, 44, 12, 3200),
 914 |   ];
 915 |   const customers: Customer[] = [
 916 |     { id: 'c-1', name: 'Ramesh Gupta', phone: '9812345670', creditBalancePaise: 245000 },
 917 |     { id: 'c-2', name: 'Sunita Devi', phone: '9823456701', creditBalancePaise: 0 },
 918 |     { id: 'c-3', name: 'Imran Sheikh', phone: '9834567012', creditBalancePaise: 125050 },
 919 |     { id: 'c-4', name: 'Priya Nair', phone: '9845670123', creditBalancePaise: -50000 },
 920 |     { id: 'c-5', name: 'Arjun Patel', phone: '9856701234', creditBalancePaise: 80000 },
 921 |   ];
 922 |   const now = new Date().toISOString();
 923 |   const khata: KhataEntry[] = [
 924 |     { id: 'k-1', customerId: 'c-1', amountPaise: 245000, kind: 'charge', note: 'Opening balance', createdAt: now },
 925 |     { id: 'k-3', customerId: 'c-3', amountPaise: 125050, kind: 'charge', note: 'Opening balance', createdAt: now },
 926 |     { id: 'k-5', customerId: 'c-5', amountPaise: 80000, kind: 'charge', note: 'Opening balance', createdAt: now },
 927 |     { id: 'k-4', customerId: 'c-4', amountPaise: 50000, kind: 'payment', note: 'Advance payment', createdAt: now },
 928 |   ];
 929 |   const batches: ProductBatch[] = products
 930 |     .filter((p) => p.stockQty > 0)
 931 |     .map((p) => ({
 932 |       id: `b-${p.id}-1`, productId: p.id, batchCode: `${p.sku}-B01`,
 933 |       costPricePaise: p.costPaise, qtyReceived: p.stockQty, qtyRemaining: p.stockQty,
 934 |       expiryDate: null, createdAt: now,
 935 |     }));
 936 |   return {
 937 |     products, customers, khata, cart: [], heldBills: [], invoices: [],
 938 |     batches, storeSettings: defaultStoreSettings(), invoiceSeq: 0, googleBackups: [],
 939 |   };
 940 | }
 941 | 
 942 | // Internal post-calculation invariant (Decision D1): fail-fast on states
 943 | // unreachable from validated input; never a boundary Result error.
 944 | function assertInvariant(condition: boolean, message: string): asserts condition {
 945 |   if (!condition) throw new Error(`Internal invariant violated: ${message}`);
 946 | }
 947 | 
 948 | const ok = <T>(value: T): Result<T> => ({ ok: true, value });
 949 | const err = <T>(code: PosApiErrorCode, message: string): Result<T> => ({ ok: false, error: { code, message } });
 950 | 
 951 | function validateQty(qty: number, unit?: Unit): { code: PosApiErrorCode; message: string } | null {
 952 |   if (!Number.isFinite(qty) || qty <= 0) return { code: 'invalid_qty', message: 'Qty must be finite and greater than 0' };
 953 |   if (unit === 'pcs' && !Number.isInteger(qty)) return { code: 'invalid_qty', message: 'Qty must be an integer for pcs items' };
 954 |   return null;
 955 | }
 956 | function validatePaiseFields(fields: Array<[string, number | undefined]>): { code: PosApiErrorCode; message: string } | null {
 957 |   for (const [name, val] of fields) {
 958 |     if (val !== undefined && !Number.isSafeInteger(val)) return { code: 'invalid_amount', message: `${name} must be a safe integer (paise)` };
 959 |     if (val !== undefined && val < 0) return { code: 'invalid_amount', message: `${name} must not be negative` };
 960 |   }
 961 |   return null;
 962 | }
 963 | function clone<T>(v: T): T { return JSON.parse(JSON.stringify(v)) as T; }
 964 | 
 965 | // Barcode normalization (b-03.1 D6): trim, "" -> NULL. Barcodes are
 966 | // non-unique (duplicates allowed); sku remains the canonical unique key.
 967 | function normalizeBarcode(barcode: string | null | undefined): string | null {
 968 |   if (barcode === undefined || barcode === null) return null;
 969 |   const t = barcode.trim();
 970 |   return t === '' ? null : t;
 971 | }
 972 | 
 973 | export class MockPosApi implements PosApi {
 974 |   private state: MockState;
 975 |   constructor() { this.state = this.load(); }
 976 |   private load(): MockState {
 977 |     const raw = storageGet(STORAGE_KEY);
 978 |     if (raw) {
 979 |       try { return normalizeState(JSON.parse(raw) as MockState); } catch { /* reseed */ }
 980 |     }
 981 |     const seeded = seedState();
 982 |     storageSet(STORAGE_KEY, JSON.stringify(seeded));
 983 |     return seeded;
 984 |   }
 985 |   private save(): void { storageSet(STORAGE_KEY, JSON.stringify(this.state)); }
 986 | 
 987 |   private uniqueSku(name: string): string {
 988 |     let seq = this.state.products.length + 1;
 989 |     let cand = generateSku(name, seq);
 990 |     while (this.state.products.some((p) => p.sku === cand)) {
 991 |       seq += 1;
 992 |       cand = generateSku(name, seq);
 993 |     }
 994 |     return cand;
 995 |   }
 996 | 
 997 |   private createInitialBatch(product: Product): void {
 998 |     if (product.stockQty > 0) {
 999 |       this.state.batches.push({
1000 |         id: uid('b'), productId: product.id, batchCode: generateBatchCode(product.sku, 1),
1001 |         costPricePaise: product.costPaise, qtyReceived: product.stockQty,
1002 |         qtyRemaining: product.stockQty, expiryDate: null, createdAt: new Date().toISOString(),
1003 |       });
1004 |     }
1005 |   }
1006 | 
1007 |   async listProducts(): Promise<Result<Product[]>> { return ok(clone(this.state.products)); }
1008 | 
1009 |   async addProduct(p: Omit<Product, 'id'>): Promise<Result<Product>> {
1010 |     const paiseErr = validatePaiseFields([['unitPricePaise', p.unitPricePaise], ['mrpPaise', p.mrpPaise], ['costPaise', p.costPaise]]);
1011 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1012 |     if (!GST_RATES_BPS.includes(p.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1013 |     if (p.unitPricePaise > p.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1014 |     if (!Number.isFinite(p.stockQty) || p.stockQty < 0 || (p.unit === 'pcs' && !Number.isInteger(p.stockQty)))
1015 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1016 |     if (!Number.isFinite(p.lowThreshold) || p.lowThreshold < 0) return err('invalid_qty', 'lowThreshold must be finite and >= 0');
1017 |     if (this.state.products.length >= MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1018 |     const sku = p.sku && p.sku.trim() !== '' ? p.sku : this.uniqueSku(p.name);
1019 |     const product: Product = {
1020 |       ...clone(p), id: uid('p'), sku,
1021 |       imagePath: p.imagePath ?? null, barcode: normalizeBarcode(p.barcode),
1022 |     };
1023 |     this.state.products.push(product);
1024 |     this.createInitialBatch(product);
1025 |     this.save();
1026 |     return ok(clone(product));
1027 |   }
1028 | 
1029 |   async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> {
1030 |     const idx = this.state.products.findIndex((x) => x.id === id);
1031 |     if (idx < 0) return err('not_found', 'Product not found');
1032 |     const paiseErr = validatePaiseFields([['unitPricePaise', patch.unitPricePaise], ['mrpPaise', patch.mrpPaise], ['costPaise', patch.costPaise]]);
1033 |     if (paiseErr) return err(paiseErr.code, paiseErr.message);
1034 |     // SKU immutable once set (spec §6.5): any patch.sku silently ignored.
1035 |     const merged: Product = { ...this.state.products[idx], ...patch, id, sku: this.state.products[idx].sku };
1036 |     merged.barcode = patch.barcode !== undefined ? normalizeBarcode(patch.barcode) : normalizeBarcode(merged.barcode);
1037 |     if (!GST_RATES_BPS.includes(merged.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1038 |     if (merged.unitPricePaise > merged.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
1039 |     if (!Number.isFinite(merged.stockQty) || merged.stockQty < 0 || (merged.unit === 'pcs' && !Number.isInteger(merged.stockQty)))
1040 |       return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
1041 |     this.state.products[idx] = merged; this.save();
1042 |     return ok(clone(merged));
1043 |   }
1044 | 
1045 |   async getProduct(id: string): Promise<Result<Product | null>> {
1046 |     const p = this.state.products.find((x) => x.id === id);
1047 |     return ok(p ? clone(p) : null);
1048 |   }
1049 | 
1050 |   async stockIn(productId: string, qty: number): Promise<Result<Product>> {
1051 |     const p = this.state.products.find((x) => x.id === productId);
1052 |     if (!p) return err('not_found', 'Product not found');
1053 |     const qErr = validateQty(qty, p.unit);
1054 |     if (qErr) return err(qErr.code, qErr.message);
1055 |     const batchCount = this.state.batches.filter((b) => b.productId === productId).length;
1056 |     if (batchCount >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
1057 |     p.stockQty += qty;
1058 |     this.state.batches.push({
1059 |       id: uid('b'), productId,
1060 |       batchCode: generateBatchCode(p.sku, batchCount + 1),
1061 |       costPricePaise: p.costPaise, qtyReceived: qty, qtyRemaining: qty,
1062 |       expiryDate: null, createdAt: new Date().toISOString(),
1063 |     });
1064 |     this.save();
1065 |     return ok(clone(p));
1066 |   }
1067 | 
1068 |   async listCustomers(): Promise<Result<Customer[]>> { return ok(clone(this.state.customers)); }
1069 | 
1070 |   async addCustomer(input: NewCustomer): Promise<Result<Customer>> {
1071 |     const name = input.name.trim();
1072 |     if (name === '') return err('invalid_amount', 'Customer name is required');
1073 |     if ([...name].length > 80) return err('invalid_amount', 'Customer name too long');
1074 |     const digits = (input.phone ?? '').replace(/[^0-9]/g, '');
1075 |     if (digits !== '' && (digits.length < 10 || digits.length > 15)) return err('invalid_amount', 'Invalid phone');
1076 |     if (this.state.customers.length >= MAX_CUSTOMERS) return err('max_customers', 'Maximum customers reached (10000)');
1077 |     const customer: Customer = { id: uid('c'), name, phone: digits, creditBalancePaise: 0 };
1078 |     this.state.customers.push(customer);
1079 |     this.save();
1080 |     return ok(clone(customer));
1081 |   }
1082 | 
1083 |   async recordPayment(customerId: string, amountPaise: number, note = ''): Promise<Result<KhataEntry>> {
1084 |     if (!Number.isSafeInteger(amountPaise)) return err('invalid_amount', 'amountPaise must be a safe integer (paise)');
1085 |     if (amountPaise <= 0) return err('invalid_amount', 'amountPaise must be greater than 0');
1086 |     const c = this.state.customers.find((x) => x.id === customerId);
1087 |     if (!c) return err('not_found', 'Customer not found');
1088 |     c.creditBalancePaise -= amountPaise;
1089 |     const entry: KhataEntry = { id: uid('k'), customerId, amountPaise, kind: 'payment', note: note ?? '', createdAt: new Date().toISOString() };
1090 |     this.state.khata.push(entry); this.save();
1091 |     return ok(clone(entry));
1092 |   }
1093 | 
1094 |   async listKhata(customerId: string): Promise<Result<KhataEntry[]>> {
1095 |     if (!this.state.customers.some((x) => x.id === customerId)) return err('not_found', 'Customer not found');
1096 |     return ok(clone(this.state.khata.filter((k) => k.customerId === customerId)));
1097 |   }
1098 | 
1099 |   async listCart(): Promise<Result<CartItem[]>> { return ok(clone(this.state.cart)); }
1100 | 
1101 |   async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> {
1102 |     const p = this.state.products.find((x) => x.id === productId);
1103 |     if (!p) return err('not_found', 'Product not found');
1104 |     const qErr = validateQty(qty, p.unit);
1105 |     if (qErr) return err(qErr.code, qErr.message);
1106 |     // Option A (batch locking): a scanned batch QR locks its batchId (must belong to this product).
1107 |     if (batchId) {
1108 |       if (!this.state.batches.some((b) => b.id === batchId && b.productId === productId)) return err('not_found', 'Batch not found');
1109 |     }
1110 |     const existing = this.state.cart.find((i) => i.productId === productId);
1111 |     if (!existing && this.state.cart.length >= MAX_CART_ITEMS) return err('max_cart_items', 'Cart is full (max 200 distinct lines)');
1112 |     if (existing) { existing.qty += qty; existing.unitPricePaise = p.unitPricePaise; if (batchId) existing.batchId = batchId; }
1113 |     else this.state.cart.push({ productId, qty, unitPricePaise: p.unitPricePaise, batchId: batchId ?? null, costPricePaise: null });
1114 |     this.save();
1115 |     return ok(clone(this.state.cart));
1116 |   }
1117 | 
1118 |   async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> {
1119 |     const p = this.state.products.find((x) => x.id === productId);
1120 |     if (!p) return err('not_found', 'Product not found');
1121 |     const qErr = validateQty(qty, p.unit);
1122 |     if (qErr) return err(qErr.code, qErr.message);
1123 |     const item = this.state.cart.find((i) => i.productId === productId);
1124 |     if (!item) return err('not_found', 'Cart item not found');
1125 |     item.qty = qty; item.unitPricePaise = p.unitPricePaise; this.save();
1126 |     return ok(clone(this.state.cart));
1127 |   }
1128 | 
1129 |   async removeCartItem(productId: string): Promise<Result<CartItem[]>> {
1130 |     const idx = this.state.cart.findIndex((i) => i.productId === productId);
1131 |     if (idx < 0) return err('not_found', 'Cart item not found');
1132 |     this.state.cart.splice(idx, 1); this.save();
1133 |     return ok(clone(this.state.cart));
1134 |   }
1135 | 
1136 |   async clearCart(): Promise<Result<void>> { this.state.cart = []; this.save(); return ok(undefined as void); }
1137 | 
1138 |   async listHeldBills(): Promise<Result<HeldBill[]>> { return ok(clone(this.state.heldBills)); }
1139 | 
1140 |   async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> {
1141 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cannot hold an empty cart');
1142 |     if (customerId !== undefined && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
1143 |     if (this.state.heldBills.length >= MAX_HELD_BILLS) return err('max_held_bills', 'Maximum held bills reached (3)');
1144 |     const bill: HeldBill = { id: uid('h'), label: label || 'Held bill', items: clone(this.state.cart), createdAt: new Date().toISOString(), ...(customerId ? { customerId } : {}) };
1145 |     this.state.heldBills.push(bill); this.state.cart = []; this.save();
1146 |     return ok(clone(bill));
1147 |   }
1148 | 
1149 |   async recallHeldBill(id: string): Promise<Result<HeldBill>> {
1150 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1151 |     if (idx < 0) return err('not_found', 'Held bill not found');
1152 |     const [bill] = this.state.heldBills.splice(idx, 1);
1153 |     this.state.cart = clone(bill.items); this.save();
1154 |     return ok(clone(bill));
1155 |   }
1156 | 
1157 |   async deleteHeldBill(id: string): Promise<Result<void>> {
1158 |     const idx = this.state.heldBills.findIndex((b) => b.id === id);
1159 |     if (idx < 0) return err('not_found', 'Held bill not found');
1160 |     this.state.heldBills.splice(idx, 1); this.save();
1161 |     return ok(undefined as void);
1162 |   }
1163 | 
1164 |   async checkout(input: CheckoutInput): Promise<Result<Invoice>> {
1165 |     const discountPaise = input.discountPaise ?? 0;
1166 |     const roundOffPaise = input.roundOffPaise ?? 0;
1167 |     if (!Number.isSafeInteger(discountPaise)) return err('invalid_amount', 'discountPaise must be a safe integer (paise)');
1168 |     if (!Number.isSafeInteger(roundOffPaise)) return err('invalid_amount', 'roundOffPaise must be a safe integer (paise)');
1169 |     if (discountPaise < 0) return err('invalid_amount', 'discountPaise must not be negative');
1170 |     // b-03.1 D4: |roundOffPaise| < 100 (reject >= ₹1 round-off).
1171 |     if (Math.abs(roundOffPaise) > 99) return err('invalid_amount', 'roundOffPaise must be between -99 and 99');
1172 |     if (input.paymentMode !== 'cash' && input.paymentMode !== 'upi' && input.paymentMode !== 'credit_khata')
1173 |       return err('invalid_payment_mode', 'Invalid payment mode');
1174 |     if (this.state.cart.length === 0) return err('empty_cart', 'Cart is empty');
1175 |     let customer: Customer | undefined;
1176 |     if (input.paymentMode === 'credit_khata') {
1177 |       if (!input.customerId) return err('customer_required', 'Customer is required for credit_khata');
1178 |       customer = this.state.customers.find((c) => c.id === input.customerId);
1179 |       if (!customer) return err('not_found', 'Customer not found');
1180 |     }
1181 |     let subtotalPaise = 0; let gstPaise = 0;
1182 |     for (const item of this.state.cart) {
1183 |       const product = this.state.products.find((p) => p.id === item.productId);
1184 |       if (!product) return err('not_found', 'Product not found');
1185 |       if (!GST_RATES_BPS.includes(product.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
1186 |       const gross = lineGrossPaise(item);
1187 |       assertInvariant(Number.isFinite(gross) && gross >= 0, 'lineGrossPaise >= 0');
1188 |       subtotalPaise += gross;
1189 |       gstPaise += lineGstPaiseFor(gross, product.gstRateBps);
1190 |     }
1191 |     const cgstPaise = Math.floor(gstPaise / 2);
1192 |     const sgstPaise = gstPaise - cgstPaise;
1193 |     // Paired airlocks (b-03.1 B5): reject instead of clamping to zero.
1194 |     if (discountPaise > subtotalPaise) return err('invalid_amount', 'discountPaise exceeds subtotal');
1195 |     if (input.roundOffMode !== undefined && !['customer', 'shop', 'off'].includes(input.roundOffMode)) {
1196 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1197 |     }
1198 |     const resolvedMode: RoundOffMode = input.roundOffMode ?? (input.roundOffPaise !== undefined ? 'off' : (this.state.storeSettings.roundOffMode ?? 'customer'));
1199 |     const netBeforeRound = subtotalPaise - discountPaise;
1200 |     const rem = ((netBeforeRound % 100) + 100) % 100;
1201 |     const effectiveRoundOffPaise = resolvedMode === 'customer' ? (rem === 0 ? 0 : -rem) : resolvedMode === 'shop' ? (rem === 0 ? 0 : 100 - rem) : roundOffPaise;
1202 |     if (netBeforeRound + effectiveRoundOffPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
1203 |     // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
1204 |     const totalPaise = netBeforeRound + effectiveRoundOffPaise;
1205 |     // Internal post-calculation asserts (never boundary errors).
1206 |     assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
1207 |     assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
1208 |     // FEFO/FIFO batch deduction (spec §6.4) before mutating stock.
1209 |     const invoiceItems: CartItem[] = [];
1210 |     for (const item of this.state.cart) {
1211 |       let remaining = item.qty;
1212 |       const segments: CartItem[] = [];
1213 |       if (item.batchId) {
1214 |         const batch = this.state.batches.find((b) => b.id === item.batchId && b.productId === item.productId);
1215 |         if (!batch || batch.qtyRemaining + 1e-9 < remaining) {
1216 |           return err('invalid_amount', 'Locked batch has insufficient qtyRemaining');
1217 |         }
1218 |         (batch as unknown as { qtyRemaining: number }).qtyRemaining -= remaining;
1219 |         segments.push({ ...clone(item), qty: remaining, batchId: batch.id, costPricePaise: batch.costPricePaise });
1220 |         remaining = 0;
1221 |       } else {
1222 |         const batches = this.state.batches
1223 |           .filter((b) => b.productId === item.productId && b.qtyRemaining > 0)
1224 |           .sort((a, b) => {
1225 |             if (a.expiryDate === null && b.expiryDate !== null) return 1;
1226 |             if (a.expiryDate !== null && b.expiryDate === null) return -1;
1227 |             if (a.expiryDate && b.expiryDate && a.expiryDate !== b.expiryDate) return a.expiryDate < b.expiryDate ? -1 : 1;
1228 |             if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? -1 : 1;
1229 |             return a.batchCode < b.batchCode ? -1 : 1;
1230 |           });
1231 |         for (const batch of batches) {
1232 |           if (remaining <= 0) break;
1233 |           const take = Math.min(remaining, batch.qtyRemaining);
1234 |           (batch as unknown as { qtyRemaining: number }).qtyRemaining -= take;
1235 |           segments.push({ ...clone(item), qty: take, batchId: batch.id, costPricePaise: batch.costPricePaise });
1236 |           remaining -= take;
1237 |         }
1238 |         if (remaining > 0) {
1239 |           segments.push({ ...clone(item), qty: remaining, batchId: null, costPricePaise: null });
1240 |           remaining = 0;
1241 |         }
1242 |       }
1243 |       assertInvariant(Math.abs(remaining) < 1e-9, 'FEFO deduction must cover line qty');
1244 |       invoiceItems.push(...segments);
1245 |     }
1246 |     for (const batch of this.state.batches) {
1247 |       assertInvariant(batch.qtyRemaining <= batch.qtyReceived + 1e-9, 'qtyRemaining <= qtyReceived');
1248 |     }
1249 |     for (const item of this.state.cart) {
1250 |       const product = this.state.products.find((p) => p.id === item.productId);
1251 |       if (product) product.stockQty -= item.qty;
1252 |     }
1253 |     const invoicePrefix = parseInvoicePrefix(this.state.storeSettings.invoicePrefix) ?? 'INV';
1254 |     this.state.invoiceSeq += 1;
1255 |     const invoice: Invoice = {
1256 |       id: uid('inv'), invoiceNo: `${invoicePrefix}-${String(this.state.invoiceSeq).padStart(4, '0')}`, items: invoiceItems, subtotalPaise, gstPaise, cgstPaise, sgstPaise,
1257 |       totalPaise, roundOffPaise: effectiveRoundOffPaise, discountPaise, paymentMode: input.paymentMode,
1258 |       ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
1259 |     };
1260 |     this.state.invoices.push(invoice);
1261 |     while (this.state.invoices.length > MAX_INVOICES) this.state.invoices.shift();
1262 |     if (input.paymentMode === 'credit_khata' && customer) {
1263 |       customer.creditBalancePaise += totalPaise;
1264 |       this.state.khata.push({ id: uid('k'), customerId: customer.id, amountPaise: totalPaise, kind: 'charge', note: `Invoice ${invoice.id}`, createdAt: invoice.createdAt });
1265 |     }
1266 |     this.state.cart = []; this.save();
1267 |     return ok(clone(invoice));
1268 |   }
1269 | 
1270 |   async listInsights(): Promise<Result<StockInsight[]>> {
1271 |     const now = Date.now();
1272 |     const windowMs = 30 * 24 * 60 * 60 * 1000;
1273 |     const insights: StockInsight[] = this.state.products.map((product) => {
1274 |       let revenuePaise = 0; let grossMarginPaise = 0; let qty30 = 0; let lastSoldAt: string | undefined;
1275 |       for (const inv of this.state.invoices) {
1276 |         const soldAt = new Date(inv.createdAt).getTime();
1277 |         for (const item of inv.items) {
1278 |           if (item.productId !== product.id) continue;
1279 |           const gross = lineGrossPaise(item);
1280 |           revenuePaise += gross;
1281 |           grossMarginPaise += gross - Math.round(product.costPaise * item.qty);
1282 |           if (now - soldAt <= windowMs && now - soldAt >= 0) qty30 += item.qty;
1283 |           if (!lastSoldAt || inv.createdAt > lastSoldAt) lastSoldAt = inv.createdAt;
1284 |         }
1285 |       }
1286 |       const velocityPerDay = qty30 / 30;
1287 |       const daysLeft = velocityPerDay === 0 ? null : (product.stockQty <= 0 ? 0 : Math.floor(product.stockQty / velocityPerDay));
1288 |       return { productId: product.id, revenuePaise, grossMarginPaise, daysLeft, ...(lastSoldAt ? { lastSoldAt } : {}) };
1289 |     });
1290 |     return ok(insights);
1291 |   }
1292 | 
1293 |   async getStoreSettings(): Promise<Result<StoreSettings>> {
1294 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1295 |     return ok(clone(this.state.storeSettings));
1296 |   }
1297 | 
1298 |   async updateStoreSettings(input: UpdateStoreSettingsInput): Promise<Result<StoreSettings>> {
1299 |     if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
1300 |     const cur = this.state.storeSettings;
1301 |     if ('shopName' in input && input.shopName !== undefined && input.shopName.trim() === '') {
1302 |       return err('invalid_amount', 'shopName must not be empty');
1303 |     }
1304 |     const nullable = (v: string | null | undefined, c: string | null): string | null =>
1305 |       v === undefined ? c : (v === '' ? null : v);
1306 |     if (input.hardware?.printerType !== undefined && !['none', 'bluetooth', 'usb'].includes(input.hardware.printerType)) {
1307 |       return err('invalid_amount', 'printer_type must be one of none, bluetooth, usb');
1308 |     }
1309 |     if (input.hardware?.paperWidth !== undefined && input.hardware.paperWidth !== 58 && input.hardware.paperWidth !== 80) {
1310 |       return err('invalid_amount', 'paper_width_mm must be 58 or 80');
1311 |     }
1312 |     if (input.roundOffMode !== undefined && !['customer','shop','off'].includes(input.roundOffMode)) {
1313 |       return err('invalid_amount', 'round_off_mode must be one of customer, shop, off');
1314 |     }
1315 |     const nextHardware = input.clearPrinter ? { printerType: 'none' as const, printerName: '', printerAddress: '', paperWidth: 58 as const, autoPrint: false } : { ...cur.hardware, ...(input.hardware ?? {}) };
1316 |     let nextInvoicePrefix = cur.invoicePrefix;
1317 |     if (input.invoicePrefix !== undefined) {
1318 |       const n = parseInvoicePrefix(input.invoicePrefix);
1319 |       if (n === null) return err('invalid_amount', 'Invalid invoice prefix');
1320 |       nextInvoicePrefix = n;
1321 |     }
1322 |     const next: StoreSettings = {
1323 |       id: cur.id,
1324 |       shopName: input.shopName !== undefined ? input.shopName : cur.shopName,
1325 |       invoicePrefix: nextInvoicePrefix,
1326 |       upiId: nullable(input.upiId, cur.upiId),
1327 |       phone: nullable(input.phone, cur.phone),
1328 |       address: nullable(input.address, cur.address),
1329 |       gstin: nullable(input.gstin, cur.gstin),
1330 |       updatedAt: new Date().toISOString(),
1331 |       hardware: nextHardware,
1332 |       roundOffMode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1333 |       round_off_mode: input.roundOffMode !== undefined ? input.roundOffMode : (cur.roundOffMode ?? 'customer'),
1334 |       googleEmail: input.clearGoogleAccount ? null : nullable(input.googleEmail, cur.googleEmail ?? null),
1335 |       googleRefreshToken: input.clearGoogleAccount ? null : nullable(input.googleRefreshToken, cur.googleRefreshToken ?? null),
1336 |       googleClientId: input.clearGoogleAccount ? null : nullable(input.googleClientId, cur.googleClientId ?? null),
1337 |       lastDriveBackupAt: cur.lastDriveBackupAt ?? null,
1338 |       lastDriveBackupSizeBytes: cur.lastDriveBackupSizeBytes ?? null,
1339 |     };
1340 |     this.state.storeSettings = next; this.save();
1341 |     return ok(clone(next));
1342 |   }
1343 | 
1344 |   async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
1345 |     if (items.length > MAX_IMPORT_ROWS) return err('max_products', 'Maximum import rows reached (1000)');
1346 |     const gstPercents: number[] = [0, 5, 12, 18, 28];
1347 |     const errors: ImportRowResult[] = [];
1348 |     const valid: Array<{ index: number; item: ImportProduct }> = [];
1349 |     items.forEach((item, index) => {
1350 |       let message: string | null = null;
1351 |       if (!item.name || item.name.trim() === '') message = 'name is required';
1352 |       else if (!Number.isFinite(item.sellingPriceRupees) || item.sellingPriceRupees < 0) message = 'sellingPriceRupees must be finite and >= 0';
1353 |       else if (!Number.isFinite(item.costPriceRupees) || item.costPriceRupees < 0) message = 'costPriceRupees must be finite and >= 0';
1354 |       else if (!Number.isFinite(item.stockQty) || item.stockQty < 0) message = 'stockQty must be finite and >= 0';
1355 |       else if (!['pcs', 'kg', 'g', 'ltr'].includes(item.unit)) message = 'unit must be one of pcs, kg, g, ltr';
1356 |       else if (!gstPercents.includes(item.gstRatePercent)) message = 'gstRatePercent must be one of 0, 5, 12, 18, 28';
1357 |       // b-03.1 D6: barcodes are non-unique; "" normalizes to NULL on insert.
1358 |       if (message) errors.push({ index, valid: false, product: null, error: message });
1359 |       else valid.push({ index, item });
1360 |     });
1361 |     if (this.state.products.length + valid.length > MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
1362 |     for (const { item } of valid) {
1363 |       const unitPricePaise = Math.round(item.sellingPriceRupees * 100);
1364 |       const costPaise = Math.round(item.costPriceRupees * 100);
1365 |       const product: Product = {
1366 |         id: uid('p'), name: item.name, sku: this.uniqueSku(item.name), unit: item.unit,
1367 |         unitPricePaise, mrpPaise: unitPricePaise,
1368 |         gstRateBps: (item.gstRatePercent * 100) as Product['gstRateBps'],
1369 |         stockQty: item.stockQty, lowThreshold: 0, costPaise,
1370 |         imagePath: null, barcode: normalizeBarcode(item.barcode),
1371 |       };
1372 |       this.state.products.push(product);
1373 |       this.createInitialBatch(product);
1374 |     }
1375 |     this.save();
1376 |     return ok({ imported: valid.length, errors });
1377 |   }
1378 | 
1379 |   async saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
1380 |     const product = this.state.products.find((p) => p.id === productId);
1381 |     if (!product) return err('not_found', 'Product not found');
1382 |     const raw = base64Webp.startsWith('data:') ? base64Webp.split(',').slice(1).join(',') : base64Webp;
1383 |     const cleaned = raw.replace(/\s+/g, '');
1384 |     if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
1385 |       return err('invalid_amount', 'base64Webp is not valid base64');
1386 |     }
1387 |     const padding = cleaned.endsWith('==') ? 2 : cleaned.endsWith('=') ? 1 : 0;
1388 |     const decodedBytes = Math.max(0, (cleaned.length / 4) * 3 - padding);
1389 |     if (decodedBytes <= 0 || decodedBytes > MAX_IMAGE_SIZE_BYTES) {
1390 |       return err('invalid_amount', 'image must be between 1 and 5242880 bytes');
1391 |     }
1392 |     const stored = base64Webp.startsWith('data:') ? base64Webp : `data:image/webp;base64,${cleaned}`;
1393 |     product.imagePath = stored;
1394 |     this.save();
1395 |     return ok(stored);
1396 |   }
1397 | 
1398 |   async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
1399 |     if (!this.state.products.some((p) => p.id === productId)) return err('not_found', 'Product not found');
1400 |     const rows = this.state.batches
1401 |       .filter((b) => b.productId === productId)
1402 |       .sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.batchCode < b.batchCode ? -1 : 1));
1403 |     return ok(clone(rows));
1404 |   }
1405 | 
1406 |   async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
1407 |     const trimmed = code.trim();
1408 |     if (trimmed === '') return err('not_found', 'Scan code not found');
1409 |     const batch = this.state.batches.find((b) => b.batchCode === trimmed);
1410 |     if (batch) {
1411 |       const product = this.state.products.find((p) => p.id === batch.productId);
1412 |       if (product) {
1413 |         return ok({ type: 'batch', productId: product.id, productName: product.name, sku: product.sku, batchId: batch.id, batchCode: batch.batchCode });
1414 |       }
1415 |     }
1416 |     const bySku = this.state.products.find((p) => p.sku === trimmed);
1417 |     if (bySku) {
1418 |       return ok({ type: 'product', productId: bySku.id, productName: bySku.name, sku: bySku.sku, batchId: null, batchCode: null });
1419 |     }
1420 |     const byBarcode = this.state.products.filter((p) => p.barcode === trimmed);
1421 |     if (byBarcode.length === 0) {
1422 |       return ok({ type: 'not_found', code: trimmed });
1423 |     }
1424 |     if (byBarcode.length === 1) {
1425 |       const product = byBarcode[0];
1426 |       return ok({ type: 'product', productId: product.id, productName: product.name, sku: product.sku, batchId: null, batchCode: null });
1427 |     }
1428 |     return ok({
1429 |       type: 'variant',
1430 |       products: byBarcode.map((p) => ({
1431 |         productId: p.id, productName: p.name, sku: p.sku, stockQty: p.stockQty,
1432 |         unitPricePaise: p.unitPricePaise, unit: p.unit,
1433 |       })),
1434 |     });
1435 |   }
1436 | 
1437 |   async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
1438 |     return ok(clone(MOCK_PRINTERS));
1439 |   }
1440 | 
1441 |   async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
1442 |     const hw = this.state.storeSettings.hardware;
1443 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
1444 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
1445 |     }
1446 |     if (!this.state.invoices.some((i) => i.id === invoiceId)) return err('not_found', 'Invoice not found');
1447 |     return ok({ success: true });
1448 |   }
1449 | 
1450 |   async printTestReceipt(): Promise<Result<PrintResult>> {
1451 |     const hw = this.state.storeSettings.hardware;
1452 |     if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
1453 |       return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
1454 |     }
1455 |     return ok({ success: true });
1456 |   }
1457 | 
1458 |   async listInvoices(): Promise<Result<Invoice[]>> { return ok(clone([...this.state.invoices].reverse())); }
1459 |   async getInvoice(id: string): Promise<Result<Invoice>> {
1460 |     const inv = this.state.invoices.find((i) => i.id === id);
1461 |     if (!inv) return err('not_found', 'Invoice not found');
1462 |     return ok(clone(inv));
1463 |   }
1464 |   private mockHash(s: string): string {
1465 |     let h1 = 0x811c9dc5; let h2 = 0x01000193;
1466 |     for (let i = 0; i < s.length; i++) { h1 = Math.imul(h1 ^ s.charCodeAt(i), 0x01000193) >>> 0; h2 = Math.imul(h2 + s.charCodeAt(i), 31) >>> 0; }
1467 |     return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`.repeat(4);
1468 |   }
1469 |   private mockB64Encode(s: string): string {
1470 |     const bytes = new TextEncoder().encode(s);
1471 |     let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); });
1472 |     return btoa(bin);
1473 |   }
1474 |   private mockB64Decode(s: string): string {
1475 |     const bin = atob(s); const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
1476 |     return new TextDecoder().decode(bytes);
1477 |   }
1478 |   private mockParseBackup(archivePath: string): { envelope: { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string }; state: MockState } | { error: string } {
1479 |     if (!archivePath || archivePath.trim() === '') return { error: 'backup archive path is empty' };
1480 |     let blob: string | undefined;
1481 |     if (archivePath.trim().startsWith('{')) blob = archivePath;
1482 |     else if (this.state.backupBlob && this.state.backupPath && (archivePath === this.state.backupPath || archivePath.endsWith('/' + (this.state.backupPath.split('/').pop() ?? '')) || this.state.backupPath.endsWith('/' + archivePath))) blob = this.state.backupBlob;
1483 |     if (!blob) return { error: 'backup magic mismatch' };
1484 |     try {
1485 |       const envelope = JSON.parse(blob) as { magic: string; schema_version: number; shop_name: string; created_at: string; invoice_count: number; product_count: number; sha256: string; sqlite_gzip_b64: string };
1486 |       if (envelope.magic !== 'HALKHATA_BACKUP_V1') return { error: 'backup magic mismatch' };
1487 |       const payload = this.mockB64Decode(envelope.sqlite_gzip_b64);
1488 |       if (this.mockHash(payload) !== envelope.sha256) return { error: 'backup SHA-256 mismatch' };
1489 |       return { envelope, state: normalizeState(JSON.parse(payload) as MockState) };
1490 |     } catch { return { error: 'backup magic mismatch' }; }
1491 |   }
1492 |   async exportBackupFile(destDir?: string): Promise<Result<BackupArtifact>> {
1493 |     const payload = JSON.stringify(this.state);
1494 |     const created = new Date();
1495 |     const stamp = `${created.getFullYear()}${String(created.getMonth() + 1).padStart(2, '0')}${String(created.getDate()).padStart(2, '0')}-${String(created.getHours()).padStart(2, '0')}${String(created.getMinutes()).padStart(2, '0')}`;
1496 |     const fileName = `hal-khata-backup-${stamp}.halkhata.gz`;
1497 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'backups';
1498 |     const path = `${dir}/${fileName}`;
1499 |     const envelope = { magic: 'HALKHATA_BACKUP_V1', schema_version: 5, shop_name: this.state.storeSettings.shopName, created_at: created.toISOString(), invoice_count: this.state.invoices.length, product_count: this.state.products.length, sha256: this.mockHash(payload), sqlite_gzip_b64: this.mockB64Encode(payload) };
1500 |     this.state.backupBlob = JSON.stringify(envelope); this.state.backupPath = path; this.save();
1501 |     assertInvariant(path.trim() !== '', 'backup path non-empty');
1502 |     return ok({ path, file_name: fileName, fileName, size_bytes: envelope.sqlite_gzip_b64.length, sizeBytes: envelope.sqlite_gzip_b64.length, sha256: envelope.sha256, created_at: created.toISOString(), createdAt: created.toISOString() });
1503 |   }
1504 |   async previewBackupFile(archivePath: string): Promise<Result<BackupPreview>> {
1505 |     const parsed = this.mockParseBackup(archivePath);
1506 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
1507 |     return ok({ valid: true, magic_ok: true, magicOk: true, sha256_ok: true, sha256Ok: true, invoice_count: parsed.envelope.invoice_count, invoiceCount: parsed.envelope.invoice_count, product_count: parsed.envelope.product_count, productCount: parsed.envelope.product_count, shop_name: parsed.envelope.shop_name, shopName: parsed.envelope.shop_name });
1508 |   }
1509 |   async restoreBackupFile(archivePath: string): Promise<Result<RestoreResult>> {
1510 |     const parsed = this.mockParseBackup(archivePath);
1511 |     if ('error' in parsed) return err('invalid_amount', parsed.error);
1512 |     const restored = parsed.state;
1513 |     restored.backupBlob = this.state.backupBlob; restored.backupPath = this.state.backupPath;
1514 |     if (!restored.googleBackups) restored.googleBackups = this.state.googleBackups ?? [];
1515 |     this.state = restored; this.save();
1516 |     assertInvariant(this.state.products.length >= 0, 'restored state loaded');
1517 |     return ok({ restored: true, invoice_count: restored.invoices.length, invoiceCount: restored.invoices.length, product_count: restored.products.length, productCount: restored.products.length, settings_restored: true, settingsRestored: true });
1518 |   }
1519 |   private csvEsc(v: string): string { return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }
1520 |   private rupees(paise: number): string { const sign = paise < 0 ? '-' : ''; const a = Math.abs(paise); return `${sign}${Math.floor(a / 100)}.${String(a % 100).padStart(2, '0')}`; }
1521 |   async exportGstReportCsv(yearMonth: string, destDir?: string): Promise<Result<ReportArtifact>> {
1522 |     if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(yearMonth)) return err('invalid_amount', 'year_month must be YYYY-MM');
1523 |     const gstin = this.state.storeSettings.gstin ?? '';
1524 |     const rows = this.state.invoices.filter((i) => i.createdAt.slice(0, 7) === yearMonth);
1525 |     const lines = ['Invoice No,Date,Customer,GSTIN,Taxable Value,CGST,SGST,Total'];
1526 |     for (const inv of rows) {
1527 |       const cust = inv.customerId ? this.state.customers.find((c) => c.id === inv.customerId)?.name ?? '' : '';
1528 |       lines.push([inv.invoiceNo, inv.createdAt, this.csvEsc(cust), gstin, this.rupees(inv.subtotalPaise - inv.gstPaise), this.rupees(inv.cgstPaise), this.rupees(inv.sgstPaise), this.rupees(inv.totalPaise)].join(','));
1529 |     }
1530 |     lines.push(''); lines.push('GST Slab,Taxable Value,CGST,SGST,Total GST');
1531 |     for (const bps of GST_RATES_BPS) {
1532 |       let taxable = 0; let gst = 0;
1533 |       for (const inv of rows) for (const item of inv.items) {
1534 |         const prod = this.state.products.find((pp) => pp.id === item.productId);
1535 |         if (!prod || prod.gstRateBps !== bps) continue;
1536 |         const gross = lineGrossPaise(item); const g = lineGstPaiseFor(gross, bps);
1537 |         taxable += gross - g; gst += g;
1538 |       }
1539 |       const cgst = Math.floor(gst / 2);
1540 |       lines.push([`${bps / 100}%`, this.rupees(taxable), this.rupees(cgst), this.rupees(gst - cgst), this.rupees(gst)].join(','));
1541 |     }
1542 |     const csv = lines.join('\n');
1543 |     this.state.lastReportCsv = csv; this.save();
1544 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
1545 |     const fileName = `gst-report-${yearMonth}.csv`;
1546 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: rows.length, recordCount: rows.length });
1547 |   }
1548 |   async exportKhataStatementCsv(customerId?: string, destDir?: string): Promise<Result<ReportArtifact>> {
1549 |     if (customerId && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
1550 |     const entries = this.state.khata.filter((k) => !customerId || k.customerId === customerId);
1551 |     const lines = ['Date,Customer,Phone,Type,Reference,Debit,Credit,Running Balance'];
1552 |     const balances = new Map<string, number>();
1553 |     for (const e of entries) {
1554 |       const cust = this.state.customers.find((c) => c.id === e.customerId);
1555 |       const bal = (balances.get(e.customerId) ?? 0) + (e.kind === 'payment' ? -e.amountPaise : e.amountPaise);
1556 |       balances.set(e.customerId, bal);
1557 |       lines.push([e.createdAt, this.csvEsc(cust?.name ?? ''), cust?.phone ?? '', e.kind, this.csvEsc(e.note), e.kind === 'payment' ? '0.00' : this.rupees(e.amountPaise), e.kind === 'payment' ? this.rupees(e.amountPaise) : '0.00', this.rupees(bal)].join(','));
1558 |     }
1559 |     this.state.lastReportCsv = lines.join('\n'); this.save();
1560 |     const dir = destDir && destDir.trim() !== '' ? destDir : 'reports';
1561 |     const fileName = customerId ? `khata-statement-${customerId}.csv` : 'khata-statement.csv';
1562 |     return ok({ path: `${dir}/${fileName}`, file_name: fileName, fileName, mime_type: 'text/csv', mimeType: 'text/csv', record_count: entries.length, recordCount: entries.length });
1563 |   }
1564 |   async googleDriveConnect(clientId: string): Promise<Result<GoogleDriveStatus>> {
1565 |     if (!clientId || clientId.trim() === '') return err('invalid_amount', 'Google Drive Client ID not configured');
1566 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: clientId };
1567 |     this.save();
1568 |     const s = this.state.storeSettings;
1569 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
1570 |   }
1571 |   async googleDriveCompleteCode(code: string, clientId?: string, _codeVerifier?: string, _redirectUri?: string): Promise<Result<GoogleDriveStatus>> {
1572 |     if (!code || code.trim() === '') return err('invalid_amount', 'Google OAuth code is empty');
1573 |     const cid = clientId && clientId.trim() !== '' ? clientId : (this.state.storeSettings.googleClientId ?? '');
1574 |     if (!cid) return err('invalid_amount', 'Google Drive Client ID not configured');
1575 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: 'mock.user@gmail.com', googleRefreshToken: 'mock-refresh-token', googleClientId: cid };
1576 |     this.save();
1577 |     const s = this.state.storeSettings;
1578 |     return ok({ connected: true, email: s.googleEmail, last_backup_at: s.lastDriveBackupAt ?? null, lastBackupAt: s.lastDriveBackupAt ?? null, last_backup_size_bytes: s.lastDriveBackupSizeBytes ?? null, lastBackupSizeBytes: s.lastDriveBackupSizeBytes ?? null });
1579 |   }
1580 |   async googleDriveDisconnect(): Promise<Result<void>> {
1581 |     this.state.storeSettings = { ...this.state.storeSettings, googleEmail: null, googleRefreshToken: null, googleClientId: null };
1582 |     this.save(); return ok(undefined as void);
1583 |   }
1584 |   async googleDriveBackupNow(_cacheDir?: string): Promise<Result<GoogleDriveBackupInfo>> {
1585 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
1586 |     const blob = this.state.backupBlob ?? JSON.stringify(this.state);
1587 |     const now = new Date().toISOString();
1588 |     const fid = `mock-drive-${Date.now()}`; const fname = `hal-khata-backup-${now.slice(0, 10)}.halkhata.gz`;
1589 |     const info: GoogleDriveBackupInfo = { file_id: fid, fileId: fid, file_name: fname, fileName: fname, size_bytes: blob.length, sizeBytes: blob.length, created_at: now, createdAt: now };
1590 |     this.state.googleBackups = [...(this.state.googleBackups ?? []), info].slice(-5);
1591 |     this.state.storeSettings = { ...this.state.storeSettings, lastDriveBackupAt: now, lastDriveBackupSizeBytes: blob.length };
1592 |     this.save();
1593 |     return ok(clone(info));
1594 |   }
1595 |   async googleDriveListBackups(): Promise<Result<readonly GoogleDriveBackupInfo[]>> { return ok(clone(this.state.googleBackups ?? [])); }
1596 |   async googleDriveRestore(fileId: string, _cacheDir?: string): Promise<Result<RestoreResult>> {
1597 |     if (!this.state.storeSettings.googleRefreshToken) return err('invalid_amount', 'Google Drive not connected');
1598 |     if (!fileId || fileId.trim() === '') return err('invalid_amount', 'Google Drive file id is empty');
1599 |     return ok({ restored: true, invoice_count: this.state.invoices.length, invoiceCount: this.state.invoices.length, product_count: this.state.products.length, productCount: this.state.products.length, settings_restored: true, settingsRestored: true });
1600 |   }
1601 |   async getInsightsSummary(): Promise<Result<InsightsReport>> {
1602 |     const ins = await this.listInsights();
1603 |     const items = ins.ok ? ins.value : [];
1604 |     const expected = this.state.invoices.reduce((s, i) => s + i.subtotalPaise, 0);
1605 |     const collected = this.state.invoices.reduce((s, i) => s + i.totalPaise, 0);
1606 |     const discount = this.state.invoices.reduce((s, i) => s + i.discountPaise, 0);
1607 |     const grossMargin = items.reduce((s, i) => s + i.grossMarginPaise, 0);
1608 |     const discountRateBps = expected > 0 ? Math.round((discount * 10000) / expected) : 0;
1609 |     return ok({ items, expected_revenue_paise: expected, expectedRevenuePaise: expected, collected_revenue_paise: collected, collectedRevenuePaise: collected, total_discount_paise: discount, totalDiscountPaise: discount, discount_rate_bps: discountRateBps, discountRateBps, net_margin_after_discount_paise: grossMargin - discount, netMarginAfterDiscountPaise: grossMargin - discount });
1610 |   }
1611 |   async listSuppliers(): Promise<Result<Supplier[]>> {
1612 |     return ok(clone(this.state.suppliers ?? []));
1613 |   }
1614 |   async addSupplier(input: NewSupplier): Promise<Result<Supplier>> {
1615 |     if (!input.name || input.name.trim() === '') return err('invalid_amount', 'Supplier name is required');
1616 |     const supplier: Supplier = {
1617 |       id: uid('sup'), name: input.name.trim(), phone: input.phone ?? null, gstin: input.gstin ?? null,
1618 |       creditBalancePaise: 0, updatedAt: new Date().toISOString(), deviceId: 'mock-device',
1619 |     };
1620 |     this.state.suppliers = [...(this.state.suppliers ?? []), supplier];
1621 |     this.save();
1622 |     return ok(clone(supplier));
1623 |   }
1624 |   async listSupplierDues(supplierId: string): Promise<Result<SupplierDuesEntry[]>> {
1625 |     if (!(this.state.suppliers ?? []).some((s) => s.id === supplierId)) return err('not_found', 'Supplier not found');
1626 |     return ok(clone((this.state.supplierDues ?? []).filter((d) => d.supplierId === supplierId)));
1627 |   }
1628 |   async recordSupplierPayment(supplierId: string, amountPaise: number, note = ''): Promise<Result<SupplierDuesEntry>> {
1629 |     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) return err('invalid_amount', 'amountPaise must be a positive safe integer');
1630 |     const s = (this.state.suppliers ?? []).find((x) => x.id === supplierId);
1631 |     if (!s) return err('not_found', 'Supplier not found');
1632 |     if (amountPaise > s.creditBalancePaise) return err('insufficient_dues', 'Payment exceeds outstanding supplier dues');
1633 |     s.creditBalancePaise -= amountPaise;
1634 |     s.updatedAt = new Date().toISOString();
1635 |     const entry: SupplierDuesEntry = {
1636 |       id: uid('sd'), supplierId, amountPaise, kind: 'payment', note: note ?? '', createdAt: s.updatedAt,
1637 |     };
1638 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), entry];
1639 |     this.save();
1640 |     return ok(clone(entry));
1641 |   }
1642 |   private mockCanonicalPayloadHash(obj: unknown): string {
1643 |     const sortKeys = (v: unknown): unknown => {
1644 |       if (Array.isArray(v)) return v.map(sortKeys);
1645 |       if (v && typeof v === 'object') {
1646 |         const out: Record<string, unknown> = {};
1647 |         for (const k of Object.keys(v as Record<string, unknown>).sort()) out[k] = sortKeys((v as Record<string, unknown>)[k]);
1648 |         return out;
1649 |       }
1650 |       return v;
1651 |     };
1652 |     return this.mockHash(JSON.stringify(sortKeys(obj)));
1653 |   }
1654 |   async createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>> {
1655 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
1656 |     const key = input.idempotencyKey ?? null;
1657 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
1658 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, items: input.items });
1659 |     if (key !== null) {
1660 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'purchase_order' && k.key === key);
1661 |       if (existingKey) {
1662 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
1663 |         const po = (this.state.purchaseOrders ?? []).find((p) => p.id === existingKey.referenceId);
1664 |         if (po) return ok(clone(po));
1665 |       }
1666 |     }
1667 |     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
1668 |     if (!supplier) return err('not_found', 'Supplier not found');
1669 |     let subtotalPaise = 0; let gstPaise = 0;
1670 |     for (const it of input.items) {
1671 |       const prod = this.state.products.find((p) => p.id === it.productId);
1672 |       if (!prod) return err('not_found', 'Product not found');
1673 |       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
1674 |       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
1675 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
1676 |       if (it.batchId && !this.state.batches.some((b) => b.id === it.batchId && b.productId === it.productId)) return err('not_found', 'Batch not found');
1677 |       const lineSub = Math.round(it.qty * it.costPricePaise);
1678 |       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
1679 |       subtotalPaise += lineSub; gstPaise += lineGst;
1680 |     }
1681 |     const pendingBatchCounts = new Map<string, number>();
1682 |     for (const it of input.items) {
1683 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
1684 |       if (!it.batchId) {
1685 |         const cur = pendingBatchCounts.get(prod.id) ?? this.state.batches.filter((x) => x.productId === prod.id).length;
1686 |         if (cur >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
1687 |         pendingBatchCounts.set(prod.id, cur + 1);
1688 |       }
1689 |     }
1690 |     const totalPaise = subtotalPaise + gstPaise;
1691 |     const now = new Date().toISOString();
1692 |     const po: PurchaseOrder = { id: uid('po'), supplierId: supplier.id, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
1693 |     for (const it of input.items) {
1694 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
1695 |       prod.stockQty += it.qty;
1696 |       if (it.batchId) {
1697 |         const b = this.state.batches.find((x) => x.id === it.batchId)!;
1698 |         (b as unknown as { qtyRemaining: number }).qtyRemaining += it.qty;
1699 |       } else {
1700 |         const count = this.state.batches.filter((x) => x.productId === prod.id).length;
1701 |         this.state.batches.push({ id: uid('b'), productId: prod.id, batchCode: generateBatchCode(prod.sku, count + 1), costPricePaise: it.costPricePaise, qtyReceived: it.qty, qtyRemaining: it.qty, expiryDate: null, createdAt: now });
1702 |       }
1703 |     }
1704 |     supplier.creditBalancePaise += totalPaise;
1705 |     supplier.updatedAt = now;
1706 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'charge', note: `PO ${po.id}`, createdAt: now }];
1707 |     this.state.purchaseOrders = [...(this.state.purchaseOrders ?? []), po];
1708 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'purchase_order', key, payloadHash, referenceId: po.id }];
1709 |     this.save();
1710 |     return ok(clone(po));
1711 |   }
1712 |   async listPurchaseOrders(): Promise<Result<PurchaseOrder[]>> {
1713 |     return ok(clone(this.state.purchaseOrders ?? []));
1714 |   }
1715 |   async createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>> {
1716 |     if (!input.items || input.items.length === 0 || input.items.length > MAX_SUPPLIER_ITEMS) return err('invalid_amount', 'items must be non-empty and <= 500');
1717 |     const key = input.idempotencyKey ?? null;
1718 |     if (key !== null && (key.length < 1 || key.length > MAX_IDEMPOTENCY_KEY_LEN)) return err('invalid_amount', 'idempotency_key length out of bounds');
1719 |     const payloadHash = this.mockCanonicalPayloadHash({ supplierId: input.supplierId, purchaseOrderId: input.purchaseOrderId ?? null, items: input.items });
1720 |     if (key !== null) {
1721 |       const existingKey = (this.state.idempotencyKeys ?? []).find((k) => k.domain === 'debit_note' && k.key === key);
1722 |       if (existingKey) {
1723 |         if (existingKey.payloadHash !== payloadHash) return err('idempotency_conflict', 'idempotency_key reused with different payload');
1724 |         const dn = (this.state.debitNotes ?? []).find((d) => d.id === existingKey.referenceId);
1725 |         if (dn) return ok(clone(dn));
1726 |       }
1727 |     }
1728 |     const supplier = (this.state.suppliers ?? []).find((s) => s.id === input.supplierId);
1729 |     if (!supplier) return err('not_found', 'Supplier not found');
1730 |     if (input.purchaseOrderId && !(this.state.purchaseOrders ?? []).some((p) => p.id === input.purchaseOrderId && p.supplierId === input.supplierId)) {
1731 |       return err('not_found', 'Purchase order not found for supplier');
1732 |     }
1733 |     let subtotalPaise = 0; let gstPaise = 0;
1734 |     for (const it of input.items) {
1735 |       const prod = this.state.products.find((p) => p.id === it.productId);
1736 |       if (!prod) return err('not_found', 'Product not found');
1737 |       if (!Number.isFinite(it.qty) || it.qty <= 0 || it.qty > MAX_SUPPLIER_QTY || (prod.unit === 'pcs' && !Number.isInteger(it.qty))) return err('invalid_qty', 'Invalid item qty');
1738 |       if (!Number.isSafeInteger(it.costPricePaise) || it.costPricePaise < 0) return err('invalid_amount', 'Invalid costPricePaise');
1739 |       if (!GST_RATES_BPS.includes(it.gstRateBps)) return err('invalid_gst_rate', 'Invalid gstRateBps');
1740 |       const b = this.state.batches.find((x) => x.id === it.batchId && x.productId === it.productId);
1741 |       if (!b) return err('not_found', 'Batch not found');
1742 |       if (it.qty > b.qtyRemaining) return err('insufficient_stock', 'Return qty exceeds batch qtyRemaining');
1743 |       const lineSub = Math.round(it.qty * it.costPricePaise);
1744 |       const lineGst = Math.round((lineSub * it.gstRateBps) / 10000);
1745 |       subtotalPaise += lineSub; gstPaise += lineGst;
1746 |     }
1747 |     const totalPaise = subtotalPaise + gstPaise;
1748 |     if (totalPaise > supplier.creditBalancePaise) return err('insufficient_dues', 'Debit note exceeds supplier outstanding dues');
1749 |     const now = new Date().toISOString();
1750 |     const dn: DebitNote = { id: uid('dn'), supplierId: supplier.id, purchaseOrderId: input.purchaseOrderId ?? null, subtotalPaise, gstPaise, totalPaise, idempotencyKey: key, createdAt: now };
1751 |     for (const it of input.items) {
1752 |       const prod = this.state.products.find((p) => p.id === it.productId)!;
1753 |       const b = this.state.batches.find((x) => x.id === it.batchId)!;
1754 |       prod.stockQty -= it.qty; (b as unknown as { qtyRemaining: number }).qtyRemaining -= it.qty;
1755 |     }
1756 |     supplier.creditBalancePaise -= totalPaise; supplier.updatedAt = now;
1757 |     this.state.supplierDues = [...(this.state.supplierDues ?? []), { id: uid('sd'), supplierId: supplier.id, amountPaise: totalPaise, kind: 'payment', note: `DN ${dn.id}`, createdAt: now }];
1758 |     this.state.debitNotes = [...(this.state.debitNotes ?? []), dn];
1759 |     if (key !== null) this.state.idempotencyKeys = [...(this.state.idempotencyKeys ?? []), { domain: 'debit_note', key, payloadHash, referenceId: dn.id }];
1760 |     this.save();
1761 |     return ok(clone(dn));
1762 |   }
1763 |   async listDebitNotes(): Promise<Result<DebitNote[]>> {
1764 |     return ok(clone(this.state.debitNotes ?? []));
1765 |   }
1766 | }
```

## apps/pos/tests/b07.spec.ts
```
   1 | import { test, expect, type Page } from "@playwright/test";
   2 | import { readFileSync } from "fs";
   3 | import { join } from "path";
   4 | import { MockPosApi, MAX_CUSTOMERS } from "../src/services/posApi";
   5 | 
   6 | async function resetPage(page: Page) {
   7 |   await page.goto("/");
   8 |   await page.evaluate(() => localStorage.clear());
   9 |   await page.reload();
  10 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  11 | }
  12 | 
  13 | async function addProduct(page: Page, search: string, name: string) {
  14 |   await page.getByLabel(/Search products/).fill(search);
  15 |   await page.getByRole("button", { name: `Add ${name}` }).click();
  16 | }
  17 | 
  18 | test.beforeEach(async ({ page }) => {
  19 |   await resetPage(page);
  20 | });
  21 | 
  22 | test("D2: no icon-library import in src or package manifest", async () => {
  23 |   const src = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
  24 |   const pkg = readFileSync(join(process.cwd(), "package.json"), "utf8");
  25 |   expect(src).not.toContain("lucide-react");
  26 |   expect(pkg).not.toContain("lucide-react");
  27 | });
  28 | 
  29 | test("D1+D2 bottom nav: nav landmark, 4 buttons, active pill, custom SVG attrs, no data-lucide", async ({ page }) => {
  30 |   const nav = page.locator('nav[aria-label="Primary navigation"]');
  31 |   await expect(nav).toBeVisible();
  32 |   await expect(nav.getByRole("button")).toHaveCount(4);
  33 |   for (const label of ["Bill", "History", "Stock", "Khata"]) {
  34 |     await expect(nav.getByRole("button", { name: label, exact: true })).toBeVisible();
  35 |   }
  36 |   const billBtn = nav.getByRole("button", { name: "Bill", exact: true });
  37 |   const svg = billBtn.locator("svg").first();
  38 |   await expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
  39 |   await expect(svg).toHaveAttribute("fill", "none");
  40 |   await expect(svg).toHaveAttribute("stroke", "currentColor");
  41 |   await expect(svg).toHaveAttribute("stroke-width", "2");
  42 |   await expect(svg).toHaveAttribute("stroke-linecap", "round");
  43 |   await expect(svg).toHaveAttribute("stroke-linejoin", "round");
  44 |   // Active pill: non-transparent background on the pill span around the icon.
  45 |   const pillBgs = await billBtn.locator("span").evaluateAll((els) =>
  46 |     els.map((el) => getComputedStyle(el).backgroundColor),
  47 |   );
  48 |   expect(pillBgs.some((bg) => bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent")).toBe(true);
  49 |   await expect(nav.locator("[data-lucide]")).toHaveCount(0);
  50 | });
  51 | 
  52 | test("D4 search Popover trigger is a button and raises no Astryx trigger warning", async ({ page }) => {
  53 |   const warnings: string[] = [];
  54 |   page.on("console", (msg) => {
  55 |     if (/children must contain a <button>/.test(msg.text()) || /Popover.*must reference a <button>/.test(msg.text())) {
  56 |       warnings.push(msg.text());
  57 |     }
  58 |   });
  59 |   await page.getByLabel(/Search products/).fill("Tata Salt");
  60 |   await expect(page.getByTestId("autocomplete-row").first()).toBeVisible();
  61 |   const trigger = page.getByRole("button", { name: "Show search results" });
  62 |   await expect(trigger).toBeVisible();
  63 |   await expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
  64 |   await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  65 |   await expect(page.getByText(/1 pcs • ₹28\.00/).first()).toBeVisible();
  66 |   expect(warnings).toEqual([]);
  67 | });
  68 | 
  69 | test("D5 theme toggle persists stone/y2k in localStorage and survives reload", async ({ page }) => {
  70 |   await page.getByRole("button", { name: /Switch to Y2K theme/ }).click();
  71 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
  72 |   await expect(page.getByRole("button", { name: /Switch to Stone theme/ })).toBeVisible();
  73 |   await page.reload();
  74 |   await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  75 |   await expect(page.getByRole("button", { name: /Switch to Stone theme/ })).toBeVisible();
  76 |   await page.getByRole("button", { name: /Switch to Stone theme/ }).click();
  77 |   await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("stone");
  78 | });
  79 | 
  80 | test("D3 desktop content is centered within a 420px column", async ({ page }) => {
  81 |   test.skip((page.viewportSize()?.width ?? 0) < 1024, "desktop only");
  82 |   const box = await page.getByRole("heading", { name: "Billing" }).boundingBox();
  83 |   expect(box).not.toBeNull();
  84 |   expect(box!.width).toBeLessThanOrEqual(420);
  85 |   expect(box!.x).toBeGreaterThanOrEqual((1280 - 420) / 2 - 2);
  86 | });
  87 | 
  88 | test("D6+D7+D8 customers: filter chips with counts, Due>Advance>Settled sort, Advance badge format", async ({ page }) => {
  89 |   await page.goto("/customers");
  90 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
  91 |   for (const chip of ["All (5)", "Due (3)", "Advance (1)", "Settled (1)"]) {
  92 |     await expect(page.getByRole("button", { name: chip, exact: true })).toBeVisible();
  93 |   }
  94 |   const order = await page.evaluate(() => {
  95 |     const names = ["Ramesh Gupta", "Sunita Devi", "Imran Sheikh", "Priya Nair", "Arjun Patel"];
  96 |     const seen: string[] = [];
  97 |     const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  98 |     let node: Node | null;
  99 |     while ((node = walker.nextNode())) {
 100 |       const text = (node.nodeValue ?? "").trim();
 101 |       if (names.includes(text) && !seen.includes(text)) seen.push(text);
 102 |     }
 103 |     return seen;
 104 |   });
 105 |   expect(order.slice(0, 3)).toEqual(["Ramesh Gupta", "Imran Sheikh", "Arjun Patel"]);
 106 |   expect(order).toContain("Priya Nair");
 107 |   expect(order[order.length - 1]).toBe("Sunita Devi");
 108 |   await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
 109 |   await expect(page.getByText(/Settled/).first()).toBeVisible();
 110 |   await page.getByRole("button", { name: "Advance (1)", exact: true }).click();
 111 |   await expect(page.getByRole("button", { name: "Record payment for Priya Nair" })).toBeVisible();
 112 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toHaveCount(0);
 113 |   await page.getByRole("button", { name: "All (5)", exact: true }).click();
 114 |   await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toBeVisible();
 115 | });
 116 | 
 117 | test("D6 add-customer form creates a customer; invalid input fails inline (b-07b)", async ({ page }) => {
 118 |   await page.goto("/customers");
 119 |   await page.getByRole("button", { name: "Add customer" }).click();
 120 |   await page.getByLabel(/New customer name/).fill("B07 New Person");
 121 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 122 |   await page.getByRole("button", { name: "Create customer" }).click();
 123 |   await expect(page.getByText("B07 New Person").first()).toBeVisible();
 124 |   // Blank name -> typed inline error, no row.
 125 |   await page.getByRole("button", { name: "Add customer" }).click();
 126 |   await page.getByLabel(/New customer name/).fill("   ");
 127 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 128 |   await page.getByRole("button", { name: "Create customer" }).click();
 129 |   await expect(page.getByText("Customer name is required").first()).toBeVisible();
 130 |   // Bad phone digits -> typed inline error.
 131 |   await page.getByLabel(/New customer name/).fill("Bad Phone");
 132 |   await page.getByLabel(/New customer phone/).fill("123");
 133 |   await page.getByRole("button", { name: "Create customer" }).click();
 134 |   await expect(page.getByText("Invalid phone").first()).toBeVisible();
 135 | });
 136 | 
 137 | test("D6 created customer persists across reload (mock localStorage)", async ({ page }) => {
 138 |   await page.goto("/customers");
 139 |   await page.getByRole("button", { name: "Add customer" }).click();
 140 |   await page.getByLabel(/New customer name/).fill("B07 Persist Person");
 141 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 142 |   await page.getByRole("button", { name: "Create customer" }).click();
 143 |   await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
 144 |   await page.reload();
 145 |   await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
 146 |   await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
 147 | });
 148 | 
 149 | test("D7 checkout add-customer creates and auto-selects the new customer", async ({ page }) => {
 150 |   await page.goto("/bill");
 151 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 152 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 153 |   await page.getByRole("button", { name: /Add new customer/ }).click();
 154 |   await page.getByLabel(/New customer name/).fill("B07 Checkout Person");
 155 |   await page.getByLabel(/New customer phone/).fill("9999999999");
 156 |   await page.getByRole("button", { name: "Create customer" }).click();
 157 |   await expect(page.getByText(/B07 Checkout Person — Settled/).first()).toBeVisible();
 158 | });
 159 | 
 160 | test("D8 cap: mock seeded at MAX_CUSTOMERS=10000; next create fails max_customers, count unchanged", async () => {
 161 |   const map = new Map<string, string>();
 162 |   (globalThis as Record<string, unknown>).localStorage = {
 163 |     getItem: (k: string) => map.get(k) ?? null,
 164 |     setItem: (k: string, v: string) => { map.set(k, v); },
 165 |     removeItem: (k: string) => { map.delete(k); },
 166 |     clear: () => { map.clear(); },
 167 |   };
 168 |   const api = new MockPosApi();
 169 |   const raw = map.get("hal-khata-pos-v1");
 170 |   expect(raw).not.toBeNull();
 171 |   const parsed = JSON.parse(raw!) as { customers: unknown[] };
 172 |   parsed.customers = Array.from({ length: MAX_CUSTOMERS }, (_, i) => ({ id: `c-cap-${i}`, name: `Cap ${i}`, phone: "", creditBalancePaise: 0 }));
 173 |   const payload = JSON.stringify(parsed);
 174 |   map.set("hal-khata-pos-v1", payload);
 175 |   // API seam: addCustomer at cap -> max_customers; count unchanged.
 176 |   const apiCapped = new MockPosApi();
 177 |   const over = await apiCapped.addCustomer({ name: "Too Many", phone: "9999999999" });
 178 |   expect(over.ok).toBe(false);
 179 |   if (!over.ok) expect(over.error.code).toBe("max_customers");
 180 |   const list = await apiCapped.listCustomers();
 181 |   expect(list.ok && list.value.length).toBe(MAX_CUSTOMERS);
 182 | });
 183 | 
 184 | test("D5 store settings Invoice Prefix saves and survives reload", async ({ page }) => {
 185 |   await page.goto("/");
 186 |   await page.getByRole("button", { name: "Account" }).click();
 187 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 188 |   const prefixInput = page.getByLabel(/Invoice Prefix/);
 189 |   await expect(prefixInput).toHaveValue("INV");
 190 |   await prefixInput.fill("RK-STORE");
 191 |   await page.getByRole("button", { name: "Save settings" }).click();
 192 |   await page.reload();
 193 |   await page.getByRole("button", { name: "Account" }).click();
 194 |   await page.getByRole("button", { name: "Open Store Settings" }).click();
 195 |   await expect(page.getByLabel(/Invoice Prefix/)).toHaveValue("RK-STORE");
 196 | });
 197 | 
 198 | test("D6 invoiceNo uses the saved prefix (RK-STORE-0001)", async ({ page }) => {
 199 |   const map = new Map<string, string>();
 200 |   (globalThis as Record<string, unknown>).localStorage = {
 201 |     getItem: (k: string) => map.get(k) ?? null,
 202 |     setItem: (k: string, v: string) => { map.set(k, v); },
 203 |     removeItem: (k: string) => { map.delete(k); },
 204 |     clear: () => { map.clear(); },
 205 |   };
 206 |   const api = new MockPosApi();
 207 |   const raw = map.get("hal-khata-pos-v1");
 208 |   expect(raw).not.toBeNull();
 209 |   const parsed = JSON.parse(raw!) as { storeSettings: { invoicePrefix?: string } };
 210 |   parsed.storeSettings.invoicePrefix = "RK-STORE";
 211 |   const payload = JSON.stringify(parsed);
 212 |   await page.goto("/bill");
 213 |   await page.evaluate((json: string) => { localStorage.setItem("hal-khata-pos-v1", json); }, payload);
 214 |   await page.reload();
 215 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 216 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 217 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 218 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 219 |   await expect(page.getByText(/Invoice RK-STORE-0001/).first()).toBeVisible();
 220 | });
 221 | 
 222 | test("D9+D10 khata BottomSheet format and record-payment inline parser", async ({ page }) => {
 223 |   await page.goto("/customers");
 224 |   await page.getByRole("button", { name: "View khata for Ramesh Gupta" }).click();
 225 |   await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toBeVisible();
 226 |   await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Charge/).first()).toBeVisible();
 227 |   await expect(page.getByText(/\+₹2450\.00/).first()).toBeVisible();
 228 |   await page.getByRole("button", { name: "Close khata" }).click();
 229 |   await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toHaveCount(0);
 230 | 
 231 |   await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
 232 |   await page.getByLabel(/Amount/).fill("abc");
 233 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
 234 |   await expect(page.getByText(/Enter valid amount/).first()).toBeVisible();
 235 |   await page.getByLabel(/Amount/).fill("100");
 236 |   await page.getByRole("button", { name: "Record payment", exact: true }).click();
 237 |   await expect(page.getByText(/Balance ₹2350\.00/).first()).toBeVisible();
 238 | });
 239 | 
 240 | test("D11 inventory: mobile 2-row cards, desktop table with 3 actions", async ({ page }) => {
 241 |   await page.goto("/inventory");
 242 |   await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
 243 |   const width = page.viewportSize()?.width ?? 1280;
 244 |   if (width < 768) {
 245 |     await expect(page.locator("table")).toHaveCount(0);
 246 |     await expect(page.getByText("Tata Salt 1kg").first()).toBeVisible();
 247 |     await expect(page.getByText("OK").first()).toBeVisible();
 248 |   } else {
 249 |     await expect(page.locator("table").first()).toBeVisible();
 250 |   }
 251 |   for (const action of ["Restock Tata Salt 1kg", "Edit Tata Salt 1kg", "Details Tata Salt 1kg"]) {
 252 |     await expect(page.getByRole("button", { name: action }).first()).toBeVisible();
 253 |   }
 254 | });
 255 | 
 256 | test("D12 packaged stepper steps by 1 and trash icon removes the line", async ({ page }) => {
 257 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 258 |   await expect(page.getByText(/1 pcs • ₹28\.00/).first()).toBeVisible();
 259 |   await page.getByRole("button", { name: /Increase quantity of Tata Salt/ }).click();
 260 |   await expect(page.getByText(/2 pcs •/).first()).toBeVisible();
 261 |   await page.getByRole("button", { name: /Decrease quantity of Tata Salt/ }).click();
 262 |   await expect(page.getByText(/1 pcs •/).first()).toBeVisible();
 263 |   await page.getByRole("button", { name: /Remove Tata Salt/ }).click();
 264 |   await expect(page.getByText(/Cart is empty/).first()).toBeVisible();
 265 | });
 266 | 
 267 | test("D12 loose g item: editable decimal qty, + steps by 100 (250 -> 350)", async ({ page }) => {
 268 |   await page.goto("/inventory");
 269 |   await page.getByRole("button", { name: "Add product" }).click();
 270 |   await page.getByLabel(/Product name/).fill("B07 Jeera Loose");
 271 |   await page.getByLabel(/Selling price/).fill("10");
 272 |   await page.getByLabel(/MRP/).fill("12");
 273 |   await page.getByLabel(/Cost/).fill("6");
 274 |   await page.getByLabel(/Stock qty/).fill("1000");
 275 |   await page.getByRole("combobox", { name: "Unit" }).click();
 276 |   await page.getByRole("option", { name: "g", exact: true }).click();
 277 |   await page.getByRole("button", { name: "Save product" }).click();
 278 |   await expect(page.getByText(/B07 Jeera Loose/).first()).toBeVisible();
 279 | 
 280 |   await page.goto("/bill");
 281 |   await addProduct(page, "B07 Jeera", "B07 Jeera Loose");
 282 |   await page.getByRole("button", { name: /Edit quantity of B07 Jeera Loose/ }).click();
 283 |   await page.getByLabel(/Quantity/).fill("250");
 284 |   await page.getByRole("button", { name: "Save quantity" }).click();
 285 |   await expect(page.getByText(/250 g •/).first()).toBeVisible();
 286 |   await page.getByRole("button", { name: /Increase quantity of B07 Jeera Loose/ }).click();
 287 |   await expect(page.getByText(/350 g •/).first()).toBeVisible();
 288 | });
 289 | 
 290 | test("D13+D14 checkout combobox search, Advance+Khata fail-closed, Walk-in, GST/discount labels", async ({ page }) => {
 291 |   await addProduct(page, "Parle-G", "Parle-G Biscuits");
 292 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 293 |   await page.getByLabel(/Search customers/).fill("Priya");
 294 |   await page.getByRole("combobox", { name: "Customer" }).click();
 295 |   await expect(page.getByRole("option", { name: /Priya Nair/ })).toBeVisible();
 296 |   await expect(page.getByRole("option", { name: /Ramesh Gupta/ })).toHaveCount(0);
 297 |   await page.getByRole("option", { name: /Priya Nair/ }).click();
 298 |   await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
 299 |   await page.getByRole("button", { name: "Credit-Khata" }).click();
 300 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 301 |   await expect(page.getByText(/Advance customers cannot use Khata/).first()).toBeVisible();
 302 |   await expect(page.getByRole("button", { name: "Confirm checkout" })).toBeVisible();
 303 | 
 304 |   await page.getByRole("combobox", { name: "Customer" }).click();
 305 |   await page.getByRole("option", { name: "Walk-in", exact: true }).click();
 306 |   await page.getByRole("button", { name: "Cash", exact: true }).click();
 307 |   await expect(page.getByText(/Incl\. CGST ₹\d+\.\d{2} • Incl\. SGST ₹\d+\.\d{2}/).first()).toBeVisible();
 308 |   await page.getByLabel(/Discount/).fill("10");
 309 |   await expect(page.getByText(/Discount\s*−₹10\.00/).first()).toBeVisible();
 310 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 311 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 312 | });
 313 | 
 314 | test("D13 stale customerId fails closed at the api seam (not_found, never Walk-in)", async () => {
 315 |   const map = new Map<string, string>();
 316 |   (globalThis as Record<string, unknown>).localStorage = {
 317 |     getItem: (k: string) => map.get(k) ?? null,
 318 |     setItem: (k: string, v: string) => { map.set(k, v); },
 319 |     removeItem: (k: string) => { map.delete(k); },
 320 |     clear: () => { map.clear(); },
 321 |   };
 322 |   const api = new MockPosApi();
 323 |   await api.addToCart("p-2", 1);
 324 |   const stale = await api.checkout({ paymentMode: "credit_khata", customerId: "ghost-customer" });
 325 |   expect(stale.ok).toBe(false);
 326 |   if (!stale.ok) expect(stale.error.code).toBe("not_found");
 327 |   // Explicit Walk-in (no customerId) is the only null path and still succeeds.
 328 |   const walkin = await api.checkout({ paymentMode: "cash" });
 329 |   expect(walkin.ok).toBe(true);
 330 | });
 331 | 
 332 | test("D15 history: Walk-in label, local date, no duplicate WhatsApp inside expanded receipt", async ({ page }) => {
 333 |   await addProduct(page, "Tata Salt", "Tata Salt 1kg");
 334 |   await page.getByRole("button", { name: "Checkout", exact: true }).click();
 335 |   await page.getByRole("button", { name: "Confirm checkout" }).click();
 336 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
 337 |   await page.getByRole("button", { name: "History", exact: true }).click();
 338 |   await expect(page.getByText(/Walk-in/).first()).toBeVisible();
 339 |   await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Walk-in • cash/).first()).toBeVisible();
 340 |   await page.getByRole("button", { name: /View INV-0001/ }).click();
 341 |   await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" }).first()).toBeVisible();
 342 |   await expect(page.getByRole("button", { name: "Share on WhatsApp", exact: true })).toHaveCount(0);
 343 |   await expect(page.getByRole("button", { name: /Share on WhatsApp INV-0001/ })).toBeVisible();
 344 | });
 345 | 
 346 | test("D16 account drawer: 5 collapsible sections, Not connected badge, no Disconnect, no Invoice Settings", async ({ page }) => {
 347 |   await page.getByRole("button", { name: "Account" }).click();
 348 |   await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
 349 |   for (const section of ["Google Drive Sync", "Offline Backup", "Insights", "Store Settings", "CA Reports"]) {
 350 |     await expect(page.getByRole("button", { name: section, exact: true })).toBeVisible();
 351 |   }
 352 |   await expect(page.getByText(/Invoice Settings/)).toHaveCount(0);
 353 |   await expect(page.getByText("Not connected").first()).toBeVisible();
 354 |   await expect(page.getByRole("button", { name: /Disconnect Google Drive/ })).toHaveCount(0);
 355 |   await page.getByRole("button", { name: "Offline Backup", exact: true }).click();
 356 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
 357 |   await page.getByRole("button", { name: "Offline Backup", exact: true }).click();
 358 |   await expect(page.getByRole("button", { name: "Export backup" })).toBeVisible();
 359 |   await page.getByRole("button", { name: "Close account" }).click();
 360 |   await expect(page.getByRole("heading", { name: "Account" })).toHaveCount(0);
 361 | });
```

## apps/pos/tests/bridge.spec.ts
```
   1 | import { expect, test } from "@playwright/test";
   2 | import { TauriPosApi } from "../src/services/posApi";
   3 | 
   4 | test("TauriPosApi maps all PosApi methods to command names and IPC payloads", async () => {
   5 |   const calls: Array<{ command: string; args: Record<string, unknown> }> = [];
   6 |   const snakeSettings = {
   7 |     id: "1", shop_name: "Hal-Khata", upi_id: "shop@okicici", phone: null,
   8 |     address: null, gstin: null, updated_at: "2026-01-01T00:00:00Z",
   9 |     invoice_prefix: "INV",
  10 |     printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
  11 |     paper_width_mm: 80, auto_print: true,
  12 |   };
  13 |   const snakeBatch = {
  14 |     id: "b1", product_id: "p1", batch_code: "TS1K-0001-B01", cost_price_paise: 2400,
  15 |     qty_received: 10, qty_remaining: 8, expiry_date: null, created_at: "2026-01-01T00:00:00Z",
  16 |   };
  17 |   // Rust extended structs are snake_case (b-03 spec §4.2).
  18 |   const snakeProduct = {
  19 |     id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
  20 |     unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
  21 |     stock_qty: 4, low_threshold: 1, cost_paise: 80,
  22 |     image_path: "product_images/p1.webp", barcode: "890111",
  23 |     updated_at: "2026-01-01T00:00:00Z", device_id: "local-device",
  24 |   };
  25 |   const snakeCartItem = {
  26 |     product_id: "p1", qty: 2, unit_price_paise: 100, batch_id: "b1", cost_price_paise: 80,
  27 |   };
  28 |   const snakeHeldBill = {
  29 |     id: "h1", label: "Table 1", items: [snakeCartItem], createdAt: "2026-01-01T00:00:00Z",
  30 |   };
  31 |   const snakeInvoice = {
  32 |     id: "inv1", invoice_no: "INV-0001", items: [snakeCartItem],
  33 |     subtotal_paise: 200, gst_paise: 10, cgst_paise: 5, sgst_paise: 5,
  34 |     total_paise: 210, round_off_paise: 0, discount_paise: 0,
  35 |     payment_mode: "cash", created_at: "2026-01-01T00:00:00Z",
  36 |   };
  37 |   const okVal = (value: unknown) => ({ ok: true, value });
  38 |   const invokeStub = async <T>(
  39 |     command: string,
  40 |     args?: Record<string, unknown>,
  41 |   ): Promise<T> => {
  42 |     calls.push({ command, args: args ?? {} });
  43 |     switch (command) {
  44 |       case "store_settings_get":
  45 |       case "store_settings_update":
  46 |         return okVal(snakeSettings) as T;
  47 |       case "bulk_import_products":
  48 |         return okVal({ imported: 1, errors: [] }) as T;
  49 |       case "save_product_image":
  50 |         return okVal("product_images/p1.webp") as T;
  51 |       case "list_product_batches":
  52 |         return okVal([snakeBatch]) as T;
  53 |       case "resolve_scan_code":
  54 |         return okVal({
  55 |           type: "batch", productId: "p1", productName: "Tata Salt 1kg",
  56 |           sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
  57 |         }) as T;
  58 |       case "product_list":
  59 |         return okVal([snakeProduct]) as T;
  60 |       case "product_add":
  61 |       case "product_update":
  62 |       case "product_get":
  63 |       case "stock_in":
  64 |         return okVal(
  65 |           command === "product_get" ? snakeProduct : snakeProduct,
  66 |         ) as T;
  67 |       case "cart_list":
  68 |       case "cart_add":
  69 |       case "cart_update":
  70 |       case "cart_remove":
  71 |         return okVal([snakeCartItem]) as T;
  72 |       case "held_bill_list":
  73 |         return okVal([snakeHeldBill]) as T;
  74 |       case "held_bill_hold":
  75 |       case "held_bill_recall":
  76 |         return okVal(snakeHeldBill) as T;
  77 |       case "checkout":
  78 |         return okVal(snakeInvoice) as T;
  79 |       case "list_printers":
  80 |         return okVal([{
  81 |           id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
  82 |           address: "00:11:22:33:44:55", paperWidth: 58,
  83 |         }]) as T;
  84 |       case "print_receipt":
  85 |       case "print_test_receipt":
  86 |         return okVal({ success: true, message: null }) as T;
  87 |       default:
  88 |         return okVal(undefined) as T;
  89 |     }
  90 |   };
  91 |   const api = new TauriPosApi(invokeStub);
  92 |   const product = {
  93 |     name: "Tea",
  94 |     sku: "tea",
  95 |     unit: "pcs" as const,
  96 |     unitPricePaise: 100,
  97 |     mrpPaise: 120,
  98 |     gstRateBps: 500 as const,
  99 |     stockQty: 4,
 100 |     lowThreshold: 1,
 101 |     costPaise: 80,
 102 |     imagePath: "product_images/p1.webp",
 103 |     barcode: "890111",
 104 |   };
 105 |   const patch = { unitPricePaise: 90, barcode: "890222" };
 106 |   const input = { paymentMode: "cash" as const, roundOffPaise: -1 };
 107 | 
 108 |   const importItem = {
 109 |     name: "Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
 110 |     unit: "pcs" as const, gstRatePercent: 5 as const, barcode: "IMP-1",
 111 |   };
 112 |   const results = await Promise.all([
 113 |     api.listProducts(),
 114 |     api.addProduct(product),
 115 |     api.updateProduct("p1", patch),
 116 |     api.getProduct("p1"),
 117 |     api.stockIn("p1", 2),
 118 |     api.listCustomers(),
 119 |     api.recordPayment("c1", 100, "note"),
 120 |     api.listKhata("c1"),
 121 |     api.listCart(),
 122 |     api.addToCart("p1", 2),
 123 |     api.updateCartItem("p1", 3),
 124 |     api.removeCartItem("p1"),
 125 |     api.clearCart(),
 126 |     api.listHeldBills(),
 127 |     api.holdBill("Table 1"),
 128 |     api.recallHeldBill("h1"),
 129 |     api.deleteHeldBill("h1"),
 130 |     api.checkout(input),
 131 |     api.listInsights(),
 132 |     api.getStoreSettings(),
 133 |     api.updateStoreSettings({ shopName: "Hal-Khata", upiId: "shop@okicici" }),
 134 |     api.bulkImportProducts([importItem]),
 135 |     api.saveProductImage("p1", "aGVsbG8="),
 136 |     api.listProductBatches("p1"),
 137 |     api.resolveScanCode("TS1K-0001-B01"),
 138 |     api.listPrinters(),
 139 |     api.printReceipt("inv1"),
 140 |     api.printTestReceipt(),
 141 |     api.updateStoreSettings({ hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true } }),
 142 |     api.addToCart("p1", 1, "b1"),
 143 |   ]);
 144 | 
 145 |   // Extended-struct mappers: snake_case (Rust) -> camelCase (TS), §4.2 fields.
 146 |   const camelProduct = {
 147 |     id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
 148 |     unitPricePaise: 100, mrpPaise: 120, gstRateBps: 500,
 149 |     stockQty: 4, lowThreshold: 1, costPaise: 80,
 150 |     imagePath: "product_images/p1.webp", barcode: "890111",
 151 |   };
 152 |   const listRes = results[0];
 153 |   expect(listRes.ok && listRes.value).toEqual([camelProduct]);
 154 |   const addRes = results[1];
 155 |   expect(addRes.ok && addRes.value).toEqual(camelProduct);
 156 |   const cartRes = results[8];
 157 |   expect(cartRes.ok && cartRes.value).toEqual([
 158 |     { productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 },
 159 |   ]);
 160 |   const heldRes = results[13];
 161 |   expect(heldRes.ok && heldRes.value).toEqual([{
 162 |     id: "h1", label: "Table 1",
 163 |     items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
 164 |     createdAt: "2026-01-01T00:00:00Z",
 165 |   }]);
 166 |   const invRes = results[17];
 167 |   expect(invRes.ok && invRes.value).toEqual({
 168 |     id: "inv1", invoiceNo: "INV-0001",
 169 |     items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
 170 |     subtotalPaise: 200, gstPaise: 10, cgstPaise: 5, sgstPaise: 5,
 171 |     totalPaise: 210, roundOffPaise: 0, discountPaise: 0,
 172 |     paymentMode: "cash", createdAt: "2026-01-01T00:00:00Z",
 173 |   });
 174 | 
 175 |   // snake_case (Rust) -> camelCase (TS) mapping for the 6 new methods.
 176 |   const settingsRes = results[19];
 177 |   expect(settingsRes.ok && settingsRes.value).toEqual({
 178 |     id: "1", shopName: "Hal-Khata", upiId: "shop@okicici", phone: null,
 179 |     address: null, gstin: null, updatedAt: "2026-01-01T00:00:00Z", invoicePrefix: "INV",
 180 |     hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true },
 181 |     roundOffMode: "customer", round_off_mode: "customer",
 182 |     googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
 183 |   });
 184 |   const importRes = results[21];
 185 |   expect(importRes.ok && importRes.value).toEqual({ imported: 1, errors: [] });
 186 |   const batchesRes = results[23];
 187 |   expect(batchesRes.ok && batchesRes.value).toEqual([{
 188 |     id: "b1", productId: "p1", batchCode: "TS1K-0001-B01", costPricePaise: 2400,
 189 |     qtyReceived: 10, qtyRemaining: 8, expiryDate: null, createdAt: "2026-01-01T00:00:00Z",
 190 |   }]);
 191 |   // b-04 printer IPC: camelCase wire passes through 1:1.
 192 |   const printersRes = results[25];
 193 |   expect(printersRes.ok && printersRes.value).toEqual([{
 194 |     id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
 195 |     address: "00:11:22:33:44:55", paperWidth: 58,
 196 |   }]);
 197 |   const printRes = results[26];
 198 |   expect(printRes.ok && printRes.value).toEqual({ success: true, message: null });
 199 |   const testPrintRes = results[27];
 200 |   expect(testPrintRes.ok && testPrintRes.value).toEqual({ success: true, message: null });
 201 |   const hwSettingsRes = results[28];
 202 |   expect(hwSettingsRes.ok && hwSettingsRes.value.hardware).toEqual({
 203 |     printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true,
 204 |   });
 205 |   const scanRes = results[24];
 206 |   expect(scanRes.ok && scanRes.value).toEqual({
 207 |     type: "batch", productId: "p1", productName: "Tata Salt 1kg",
 208 |     sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
 209 |   });
 210 | 
 211 |   expect(calls).toEqual([
 212 |     { command: "product_list", args: {} },
 213 |     {
 214 |       command: "product_add",
 215 |       args: {
 216 |         p: {
 217 |           name: "Tea", sku: "tea", unit: "pcs",
 218 |           unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
 219 |           stock_qty: 4, low_threshold: 1, cost_paise: 80, barcode: "890111",
 220 |         },
 221 |       },
 222 |     },
 223 |     {
 224 |       command: "product_update",
 225 |       args: { id: "p1", patch: { unit_price_paise: 90, barcode: "890222" } },
 226 |     },
 227 |     { command: "product_get", args: { id: "p1" } },
 228 |     { command: "stock_in", args: { productId: "p1", qty: 2 } },
 229 |     { command: "customer_list", args: {} },
 230 |     { command: "payment_record", args: { customerId: "c1", amountPaise: 100, note: "note" } },
 231 |     { command: "khata_list", args: { customerId: "c1" } },
 232 |     { command: "cart_list", args: {} },
 233 |     { command: "cart_add", args: { productId: "p1", qty: 2, batchId: null } },
 234 |     { command: "cart_update", args: { productId: "p1", qty: 3 } },
 235 |     { command: "cart_remove", args: { productId: "p1" } },
 236 |     { command: "cart_clear", args: {} },
 237 |     { command: "held_bill_list", args: {} },
 238 |     { command: "held_bill_hold", args: { label: "Table 1", customerId: null } },
 239 |     { command: "held_bill_recall", args: { id: "h1" } },
 240 |     { command: "held_bill_delete", args: { id: "h1" } },
 241 |     { command: "checkout", args: { input } },
 242 |     { command: "insights_list", args: {} },
 243 |     { command: "store_settings_get", args: {} },
 244 |     { command: "store_settings_update", args: { input: { shop_name: "Hal-Khata", upi_id: "shop@okicici" } } },
 245 |     {
 246 |       command: "bulk_import_products",
 247 |       args: {
 248 |         items: [{
 249 |           name: "Tea 250g", selling_price_rupees: 28.5, cost_price_rupees: 24, stock_qty: 40,
 250 |           unit: "pcs", gst_rate_percent: 5, barcode: "IMP-1",
 251 |         }],
 252 |       },
 253 |     },
 254 |     { command: "save_product_image", args: { productId: "p1", base64Webp: "aGVsbG8=" } },
 255 |     { command: "list_product_batches", args: { productId: "p1" } },
 256 |     { command: "resolve_scan_code", args: { code: "TS1K-0001-B01" } },
 257 |     { command: "list_printers", args: {} },
 258 |     { command: "print_receipt", args: { invoiceId: "inv1" } },
 259 |     { command: "print_test_receipt", args: {} },
 260 |     {
 261 |       command: "store_settings_update",
 262 |       args: {
 263 |         input: {
 264 |           printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
 265 |           paper_width_mm: 80, auto_print: true,
 266 |         },
 267 |       },
 268 |     },
 269 |     { command: "cart_add", args: { productId: "p1", qty: 1, batchId: "b1" } },
 270 |   ]);
 271 | });
```

## Verification Commands (raw exit codes + stdout/stderr)
### task_verify_T1_interface_lock
```text
cmd: bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'
exit=0
stdout:
vite v8.4.2 building client environment for production...
transforming...
✓ 3087 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                                     0.49 kB │ gzip:   0.31 kB
dist/assets/jetbrains-mono-greek-400-normal-C190GLew.woff2          4.22 kB
dist/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2          4.28 kB
dist/assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2          4.30 kB
dist/assets/jetbrains-mono-greek-600-normal-H7WoG9Et.woff2          4.30 kB
dist/assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2       5.32 kB
dist/assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2       5.33 kB
dist/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2       5.35 kB
dist/assets/jetbrains-mono-cyrillic-600-normal-EVf6-Yzo.woff2       5.38 kB
dist/assets/poppins-latin-ext-700-normal-cby-RkWa.woff2             5.43 kB
dist/assets/poppins-latin-ext-500-normal-CK-6C4Hw.woff2             5.48 kB
dist/assets/poppins-latin-ext-600-normal-CAhIAdZj.woff2             5.52 kB
dist/assets/poppins-latin-ext-400-normal-by3JarPu.woff2             5.64 kB
dist/assets/figtree-latin-ext-500-normal-Du0rIuHj.woff2             6.15 kB
dist/assets/figtree-latin-ext-700-normal-CS4sQkGV.woff2             6.17 kB
dist/assets/figtree-latin-ext-400-normal-CXAzuTZb.woff2             6.18 kB
dist/assets/figtree-latin-ext-600-normal-DJlfifZj.woff2             6.24 kB
dist/assets/jetbrains-mono-latin-ext-400-normal-Bc8Ftmh3.woff2      7.33 kB
dist/assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2      7.47 kB
dist/assets/jetbrains-mono-latin-ext-600-normal-BfB_LPfz.woff2      7.51 kB
dist/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2      7.52 kB
dist/assets/poppins-latin-500-normal-C8OXljZJ.woff2                 7.74 kB
dist/assets/poppins-latin-700-normal-Qrb0O0WB.woff2                 7.81 kB
dist/assets/montserrat-vietnamese-500-normal-NT-t8RG1.woff2         7.87 kB
dist/assets/poppins-latin-400-normal-cpxAROuN.woff2                 7.88 kB
dist/assets/montserrat-vietnamese-400-normal-D4oHqQTd.woff2         7.89 kB
dist/assets/montserrat-vietnamese-600-normal-DKe6qT_E.woff2         7.90 kB
dist/assets/montserrat-vietnamese-700-normal-C0x1De3p.woff2         7.90 kB
dist/assets/poppins-latin-600-normal-zEkxB9Mr.woff2                 8.00 kB
dist/assets/crimson-text-vietnamese-600-normal-BJfebwzp.woff2       8.62 kB
dist/assets/crimson-text-vietnamese-400-normal-rDtJSp__.woff2       8.78 kB
dist/assets/crimson-text-vietnamese-700-normal-B8_F2XH_.woff2       8.89 kB
dist/assets/montserrat-cyrillic-400-normal-BPq32Q8K.woff2          10.98 kB
dist/assets/montserrat-cyrillic-600-normal-CQEPC0hM.woff2          11.12 kB
dist/assets/montserrat-cyrillic-500-normal-T0SG181k.woff2          11.12 kB
dist/assets/montserrat-cyrillic-700-normal-D-Pqjtdp.woff2          11.16 kB
dist/assets/figtree-latin-700-normal-th6qEP7c.woff2                11.37 kB
dist/assets/figtree-latin-400-normal-g7Dtegnw.woff2                11.38 kB
dist/assets/figtree-latin-500-normal-BWnGEVsr.woff2                11.43 kB
dist/assets/figtree-latin-600-normal-Cv_xCTDl.woff2                11.54 kB
dist/assets/montserrat-cyrillic-ext-400-normal-Xqov12YL.woff2      11.94 kB
dist/assets/montserrat-cyrillic-ext-500-normal-11xBT7e1.woff2      11.95 kB
dist/assets/montserrat-cyrillic-ext-600-normal-BtBW-rpm.woff2      12.06 kB
dist/assets/montserrat-cyrillic-ext-700-normal-MyDreaeu.woff2      12.06 kB
dist/assets/montserrat-latin-600-normal-UVxSCcoG.woff2             18.68 kB
dist/assets/montserrat-latin-500-normal-DRFEGfly.woff2             18.74 kB
dist/assets/montserrat-latin-400-normal-BLhwKU8k.woff2             18.78 kB
dist/assets/montserrat-latin-700-normal-BdjcYUrC.woff2             18.82 kB
dist/assets/crimson-text-latin-ext-400-normal-B_IkVVOe.woff2       20.21 kB
dist/assets/crimson-text-latin-ext-700-normal-BCTgeWT0.woff2       20.83 kB
dist/assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2         21.16 kB
dist/assets/crimson-text-latin-ext-600-normal-kNIrfWdF.woff2       21.26 kB
dist/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2         21.83 kB
dist/assets/jetbrains-mono-latin-600-normal-C8RAYTDA.woff2         21.86 kB
dist/assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2         21.90 kB
dist/assets/crimson-text-latin-400-normal-pRLgj_b_.woff2           25.18 kB
dist/assets/crimson-text-latin-700-normal-Stku49pw.woff2           25.54 kB
dist/assets/crimson-text-latin-600-normal-BLvyr2CS.woff2           26.01 kB
dist/assets/montserrat-latin-ext-400-normal-B8bwfy6Y.woff2         32.27 kB
dist/assets/montserrat-latin-ext-500-normal-BKtbrd6n.woff2         32.29 kB
dist/assets/montserrat-latin-ext-600-normal-DSkTqI9L.woff2         33.19 kB
dist/assets/montserrat-latin-ext-700-normal-BOP2Nhf0.woff2         33.53 kB
dist/assets/poppins-devanagari-500-normal-BIdkeU1p.woff2           39.08 kB
dist/assets/poppins-devanagari-700-normal-O-jipLrW.woff2           39.25 kB
dist/assets/poppins-devanagari-600-normal-STEjXBNN.woff2           39.29 kB
dist/assets/poppins-devanagari-400-normal-CJDn6rn8.woff2           39.66 kB
dist/assets/index-CRSyHARN.css                                    547.14 kB │ gzip: 103.67 kB
dist/assets/MenuBottomSheet-yc3OQg9N.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-BJh1d0Tk.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-BNnvl9w9.js                                     1.25 kB │ gzip:   0.70 kB
dist/assets/MenuBottomSheetActionList-DbGVk0uq.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-BIKSwqQw.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-B06xiIeq.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-CHZdacXh.js                                   1,389.55 kB │ gzip: 428.52 kB

✓ built in 894ms
astryx doctor
Each check: status, id, label, message (or brief), fix

[ok]    node-version - Node.js version - Node v22.23.4 meets the minimum (>=22.13.0).
[ok]    core-installed - @astryxdesign/core installed - @astryxdesign/core resolved (v0.7.22).
[ok]    core-stylesheets - Core's component styles loaded - src/main.tsx loads @astryxdesign/core/astryx.css, Core's
        component styles.
[ok]    version-alignment - @astryxdesign/core <-> @astryxdesign/cli alignment - @astryxdesign/core v0.7.22 is in step
        with @astryxdesign/cli v0.7.22.
[ok]    themes - Theme packages - App themes come from the generated theme module, and every theme check passes.
[ok]    theme-owners - Theme owners and built imports - 2 added themes resolve to built modules and stylesheets, every
        built module loads, and every relative import of a package theme names a file its package ships.
[ok]    theme-module - Generated theme module - src/astryx-themes.ts has the generated marker and exactly matches its
        record.
[ok]    theme-module-import - App imports the theme module - Project source imports src/astryx-themes.ts.
[ok]    theme-stylesheet-imports - Built theme stylesheet imports - Every added built module import is paired with its
        stylesheet import.
[ok]    theme-local-builds - Local theme build freshness - No added local themes need a freshness check.
[ok]    theme-setting-effects - Theme settings that show - No added local themes to check.
[ok]    theme-private-variables - Private theme variables - No added theme input sets a private --_* variable directly.
[ok]    theme-core-peers - Theme Core peer compatibility - Every added package theme accepts the installed
        @astryxdesign/core version.
[ok]    theme-default - Default added theme - Default theme "stone" is added.
[ok]    theme-fonts - Theme font loading - Every named non-system font is loaded by an @font-face rule or a font service
        URL that names it.
[ok]    theme-global-rules - Cross-theme global CSS rules - No added themes write different rules for the same selector
        outside their own scope.
[info]  config - astryx.config.mjs - No astryx.config.mjs found - using defaults.
[info]  implicit-integrations - Implicitly linked integrations - None - no installed dependency ships an
        astryx.integration.* manifest.
[info]  configured-integrations - Configured integrations - No integration is named in astryx.config.
[info]  provider-identity - Integration provider identity - None - no loaded integration has a provider identity.
[info]  integration-issues - Integration contributions - No integration is loaded, so there are no integration
        contributions to check.
[info]  button-actions - Button actions - Not checked: `src/App.tsx` may listen for a press through the DOM, so a script
        may act on a button in a way doctor cannot read.
[info]  core-props - Core props - Not checked: TypeScript 7.0.2 is installed in this project, but it has no JavaScript
        compiler API (`createProgram`) to read types with (TypeScript 7 ships none), so the props were not checked. On
        TypeScript 7, add its TypeScript 6 API package (`npm install -D @typescript/typescript6`); otherwise install
        TypeScript 5.0 through 6 (`npm install -D typescript@6`). Then run this check again.
[ok]    agent-docs - AI agent docs - Astryx agent docs section present in AGENTS.md.
[ok]    peer-deps - @astryxdesign/core peer dependencies - All peer dependencies satisfied (@stylexjs/stylex, react,
        react-dom).
[info]  package-manager - Package manager - Detected package manager: npm.
[info]  cli-command - CLI command - No loaded integration declares a cliCommand, so printed commands start with `npx
        astryx`.
[info]  gather-cache - Kept catalog cache - 58 entries (9.9 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release.
[ok]    cli-on-path - `astryx` on the search path - `astryx` runs /home/m/hal-khata/apps/pos/node_modules/.bin/astryx
        (CLI 0.7.22).
[info]  computer-integrations - Integrations installed for this computer - No integration installed for this computer is
        missing from this project.
[ok]    authoring-docs - Authoring docs - All 20 authoring schemas are readable in `npx astryx docs
        authoring/field-reference`.
[ok]    cli-docs - CLI docs - All 104 CLI docs are readable: 84 in the `npx astryx docs cli` tree and 20 in `npx astryx
        docs authoring/field-reference`.
[ok]    docs-tree - Docs tree - The docs tree has 205 docs in 33 sections (14 at the top), each at one route.
[ok]    docs-progressive-disclosure - Documentation navigation and size - 121 topics: every section index and section
        fits in one 32 KB read.
[ok]    built-astryx-usage - Built output uses Astryx - Read 0 source files and 9 built files: Astryx styles in
        assets/index-CHZdacXh.js, assets/index-CRSyHARN.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-CRSyHARN.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 25, warn: 0, fail: 0, info: 13

All checks passed. Your Astryx setup looks healthy.
stderr:
npm notice run build
npm notice run vite build
[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
npm notice run npx
npm notice run 'astryx' doctor --built dist
```

### task_verify_T2_impl_rust
```text
cmd: bash -c 'cd apps/pos/src-tauri && cargo test'
exit=0
stdout:
running 62 tests
test escpos::tests::test_58mm_header_wrapping ... ok
test escpos::tests::test_58mm_vs_80mm_column_counts ... ok
test escpos::tests::test_80mm_item_wrapping ... ok
test escpos::tests::test_exact_byte_sequence_init_cut ... ok
test printer::tests::bluetooth_unavailable_off_android ... ok
test escpos::tests::test_rupee_symbol_fallback ... ok
test printer::tests::printer_address_sanitization ... ok
test printer::tests::windows_com10_routes_to_serial_not_osraw ... ok
test tests::auto_print_payload_unwraps_to_print_result ... ok
test printer::tests::bounds_and_spp_uuid ... ok
test tests::b03_canonical_sku_and_batch_codes ... ok
test tests::all_19_core_handlers_smoke ... ok
test tests::b031_roundoff_bound_formula_negative_airlock_and_barcode_normalization ... ok
test tests::b03_migration_rerun_on_same_file_is_idempotent ... ok
test tests::b031_migration_0003_idempotent_and_normalizes_empty_barcode ... ok
test tests::b04_hardware_airlocks ... ok
test tests::b03_settings_import_image_scan_and_fifo ... ok
test tests::b05_clear_printer_persists_auto_print_false ... ok
test tests::b05_backup_bounds_overflow_rejected ... ok
test tests::b05_migration_0005_round_off_insert_and_update_triggers ... ok
test tests::b05_roundoff_backup_restore_reports_and_google_airlocks ... ok
test tests::b03_overflow_bounds_and_batch_incrementing ... ok
test tests::b05_oauth_loopback_and_drive_mock_flow ... ok
test tests::backup_vacuum_into_and_restore_integrity ... ok
test tests::boundary_error_codes ... ok
test tests::cart_add_locks_batch_id_option_a ... ok
test tests::cart_held_state_transitions_and_not_found_prechecks ... ok
test tests::checkout_precommit_error_paths ... ok
test tests::b05_max_image_size_5mib_boundary ... ok
test tests::checkout_rejects_unrepresentable_qty_and_amount_overflow ... ok
test tests::checkout_rollback_preserves_cart_and_writes_no_invoice ... ok
test tests::customer_add_at_cap_fails_max_customers ... ok
test tests::customer_add_core_success_guards_and_codepoint_count ... ok
test tests::format_iso_known_epochs ... ok
test tests::checkout_unknown_customer_rejected_any_mode ... ok
test tests::held_bill_hold_rejects_serialization_failure_and_non_finite_qty ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::in_memory_init_no_wal_panic_and_fk_on_every_connection ... ok
test tests::insights_exact_arithmetic_beyond_f64_integer_range ... ok
test tests::invoice_prefix_checkout_seq_grows_past_9999 ... ok
test tests::invoice_prefix_settings_roundtrip_and_guards ... ok
test tests::ipc_serialization_shapes ... ok
test tests::capacity_checks_are_atomic ... ok
test tests::khata_supplier_debit_note_atomic_overreturn_and_overdues ... ok
test tests::khata_supplier_idempotency_replay_and_conflict ... ok
test tests::khata_supplier_payment_overpayment_rejected ... ok
test tests::invoice_prefix_checkout_sequence_not_reset ... ok
test tests::khata_supplier_po_atomic_and_dues_and_stock_delta ... ok
test tests::khata_supplier_max_batches_per_product_enforced ... ok
test tests::khata_supplier_schema_constraints_and_fk_enforced ... ok
test tests::line_gross_rejects_unrepresentable_values ... ok
test tests::khata_supplier_po_validation_bounds_and_rollback ... ok
test tests::legacy_db_ensure_columns_adds_invoice_prefix ... ok
test tests::migrations_apply_with_pragmas_and_version_cap ... ok
test tests::product_add_rolls_back_product_when_ledger_fails ... ok
test tests::scan_resolution_wire_casing_camel_case ... ok
test tests::line_gross_rounds_half_away_from_zero ... ok
test tests::stock_in_and_cart_add_reject_quantity_sum_overflow ... ok
test tests::stock_in_rolls_back_when_ledger_fails ... ok
test tests::product_update_records_stock_ledger_delta_atomically ... ok
test tests::capacity_caps ... ok

test result: ok. 62 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 3.10s


running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s


running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
stderr:
Finished `test` profile [unoptimized + debuginfo] target(s) in 0.28s
     Running unittests src/lib.rs (target/debug/build/app/a6feda2480854e7b/out/app_lib-a6feda2480854e7b)
     Running unittests src/main.rs (target/debug/build/app/1f694793a628fa07/out/app-1f694793a628fa07)
   Doc-tests app_lib
```

### task_verify_T3_impl_posapi_ts
```text
cmd: just check
exit=0
stdout:
(covered by just_check below)
```

### task_verify_T4_impl_app
```text
cmd: bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist'
exit=0
stdout:
vite v8.4.2 building client environment for production...
transforming...
✓ 3087 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                                     0.49 kB │ gzip:   0.31 kB
dist/assets/jetbrains-mono-greek-400-normal-C190GLew.woff2          4.22 kB
dist/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2          4.28 kB
dist/assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2          4.30 kB
dist/assets/jetbrains-mono-greek-600-normal-H7WoG9Et.woff2          4.30 kB
dist/assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2       5.32 kB
dist/assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2       5.33 kB
dist/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2       5.35 kB
dist/assets/jetbrains-mono-cyrillic-600-normal-EVf6-Yzo.woff2       5.38 kB
dist/assets/poppins-latin-ext-700-normal-cby-RkWa.woff2             5.43 kB
dist/assets/poppins-latin-ext-500-normal-CK-6C4Hw.woff2             5.48 kB
dist/assets/poppins-latin-ext-600-normal-CAhIAdZj.woff2             5.52 kB
dist/assets/poppins-latin-ext-400-normal-by3JarPu.woff2             5.64 kB
dist/assets/figtree-latin-ext-500-normal-Du0rIuHj.woff2             6.15 kB
dist/assets/figtree-latin-ext-700-normal-CS4sQkGV.woff2             6.17 kB
dist/assets/figtree-latin-ext-400-normal-CXAzuTZb.woff2             6.18 kB
dist/assets/figtree-latin-ext-600-normal-DJlfifZj.woff2             6.24 kB
dist/assets/jetbrains-mono-latin-ext-400-normal-Bc8Ftmh3.woff2      7.33 kB
dist/assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2      7.47 kB
dist/assets/jetbrains-mono-latin-ext-600-normal-BfB_LPfz.woff2      7.51 kB
dist/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2      7.52 kB
dist/assets/poppins-latin-500-normal-C8OXljZJ.woff2                 7.74 kB
dist/assets/poppins-latin-700-normal-Qrb0O0WB.woff2                 7.81 kB
dist/assets/montserrat-vietnamese-500-normal-NT-t8RG1.woff2         7.87 kB
dist/assets/poppins-latin-400-normal-cpxAROuN.woff2                 7.88 kB
dist/assets/montserrat-vietnamese-400-normal-D4oHqQTd.woff2         7.89 kB
dist/assets/montserrat-vietnamese-600-normal-DKe6qT_E.woff2         7.90 kB
dist/assets/montserrat-vietnamese-700-normal-C0x1De3p.woff2         7.90 kB
dist/assets/poppins-latin-600-normal-zEkxB9Mr.woff2                 8.00 kB
dist/assets/crimson-text-vietnamese-600-normal-BJfebwzp.woff2       8.62 kB
dist/assets/crimson-text-vietnamese-400-normal-rDtJSp__.woff2       8.78 kB
dist/assets/crimson-text-vietnamese-700-normal-B8_F2XH_.woff2       8.89 kB
dist/assets/montserrat-cyrillic-400-normal-BPq32Q8K.woff2          10.98 kB
dist/assets/montserrat-cyrillic-600-normal-CQEPC0hM.woff2          11.12 kB
dist/assets/montserrat-cyrillic-500-normal-T0SG181k.woff2          11.12 kB
dist/assets/montserrat-cyrillic-700-normal-D-Pqjtdp.woff2          11.16 kB
dist/assets/figtree-latin-700-normal-th6qEP7c.woff2                11.37 kB
dist/assets/figtree-latin-400-normal-g7Dtegnw.woff2                11.38 kB
dist/assets/figtree-latin-500-normal-BWnGEVsr.woff2                11.43 kB
dist/assets/figtree-latin-600-normal-Cv_xCTDl.woff2                11.54 kB
dist/assets/montserrat-cyrillic-ext-400-normal-Xqov12YL.woff2      11.94 kB
dist/assets/montserrat-cyrillic-ext-500-normal-11xBT7e1.woff2      11.95 kB
dist/assets/montserrat-cyrillic-ext-600-normal-BtBW-rpm.woff2      12.06 kB
dist/assets/montserrat-cyrillic-ext-700-normal-MyDreaeu.woff2      12.06 kB
dist/assets/montserrat-latin-600-normal-UVxSCcoG.woff2             18.68 kB
dist/assets/montserrat-latin-500-normal-DRFEGfly.woff2             18.74 kB
dist/assets/montserrat-latin-400-normal-BLhwKU8k.woff2             18.78 kB
dist/assets/montserrat-latin-700-normal-BdjcYUrC.woff2             18.82 kB
dist/assets/crimson-text-latin-ext-400-normal-B_IkVVOe.woff2       20.21 kB
dist/assets/crimson-text-latin-ext-700-normal-BCTgeWT0.woff2       20.83 kB
dist/assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2         21.16 kB
dist/assets/crimson-text-latin-ext-600-normal-kNIrfWdF.woff2       21.26 kB
dist/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2         21.83 kB
dist/assets/jetbrains-mono-latin-600-normal-C8RAYTDA.woff2         21.86 kB
dist/assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2         21.90 kB
dist/assets/crimson-text-latin-400-normal-pRLgj_b_.woff2           25.18 kB
dist/assets/crimson-text-latin-700-normal-Stku49pw.woff2           25.54 kB
dist/assets/crimson-text-latin-600-normal-BLvyr2CS.woff2           26.01 kB
dist/assets/montserrat-latin-ext-400-normal-B8bwfy6Y.woff2         32.27 kB
dist/assets/montserrat-latin-ext-500-normal-BKtbrd6n.woff2         32.29 kB
dist/assets/montserrat-latin-ext-600-normal-DSkTqI9L.woff2         33.19 kB
dist/assets/montserrat-latin-ext-700-normal-BOP2Nhf0.woff2         33.53 kB
dist/assets/poppins-devanagari-500-normal-BIdkeU1p.woff2           39.08 kB
dist/assets/poppins-devanagari-700-normal-O-jipLrW.woff2           39.25 kB
dist/assets/poppins-devanagari-600-normal-STEjXBNN.woff2           39.29 kB
dist/assets/poppins-devanagari-400-normal-CJDn6rn8.woff2           39.66 kB
dist/assets/index-CRSyHARN.css                                    547.14 kB │ gzip: 103.67 kB
dist/assets/MenuBottomSheet-yc3OQg9N.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-BJh1d0Tk.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-BNnvl9w9.js                                     1.25 kB │ gzip:   0.70 kB
dist/assets/MenuBottomSheetActionList-DbGVk0uq.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-BIKSwqQw.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-B06xiIeq.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-CHZdacXh.js                                   1,389.55 kB │ gzip: 428.52 kB

✓ built in 818ms
astryx doctor
Each check: status, id, label, message (or brief), fix

[ok]    node-version - Node.js version - Node v22.23.4 meets the minimum (>=22.13.0).
[ok]    core-installed - @astryxdesign/core installed - @astryxdesign/core resolved (v0.7.22).
[ok]    core-stylesheets - Core's component styles loaded - src/main.tsx loads @astryxdesign/core/astryx.css, Core's
        component styles.
[ok]    version-alignment - @astryxdesign/core <-> @astryxdesign/cli alignment - @astryxdesign/core v0.7.22 is in step
        with @astryxdesign/cli v0.7.22.
[ok]    themes - Theme packages - App themes come from the generated theme module, and every theme check passes.
[ok]    theme-owners - Theme owners and built imports - 2 added themes resolve to built modules and stylesheets, every
        built module loads, and every relative import of a package theme names a file its package ships.
[ok]    theme-module - Generated theme module - src/astryx-themes.ts has the generated marker and exactly matches its
        record.
[ok]    theme-module-import - App imports the theme module - Project source imports src/astryx-themes.ts.
[ok]    theme-stylesheet-imports - Built theme stylesheet imports - Every added built module import is paired with its
        stylesheet import.
[ok]    theme-local-builds - Local theme build freshness - No added local themes need a freshness check.
[ok]    theme-setting-effects - Theme settings that show - No added local themes to check.
[ok]    theme-private-variables - Private theme variables - No added theme input sets a private --_* variable directly.
[ok]    theme-core-peers - Theme Core peer compatibility - Every added package theme accepts the installed
        @astryxdesign/core version.
[ok]    theme-default - Default added theme - Default theme "stone" is added.
[ok]    theme-fonts - Theme font loading - Every named non-system font is loaded by an @font-face rule or a font service
        URL that names it.
[ok]    theme-global-rules - Cross-theme global CSS rules - No added themes write different rules for the same selector
        outside their own scope.
[info]  config - astryx.config.mjs - No astryx.config.mjs found - using defaults.
[info]  implicit-integrations - Implicitly linked integrations - None - no installed dependency ships an
        astryx.integration.* manifest.
[info]  configured-integrations - Configured integrations - No integration is named in astryx.config.
[info]  provider-identity - Integration provider identity - None - no loaded integration has a provider identity.
[info]  integration-issues - Integration contributions - No integration is loaded, so there are no integration
        contributions to check.
[info]  button-actions - Button actions - Not checked: `src/App.tsx` may listen for a press through the DOM, so a script
        may act on a button in a way doctor cannot read.
[info]  core-props - Core props - Not checked: TypeScript 7.0.2 is installed in this project, but it has no JavaScript
        compiler API (`createProgram`) to read types with (TypeScript 7 ships none), so the props were not checked. On
        TypeScript 7, add its TypeScript 6 API package (`npm install -D @typescript/typescript6`); otherwise install
        TypeScript 5.0 through 6 (`npm install -D typescript@6`). Then run this check again.
[ok]    agent-docs - AI agent docs - Astryx agent docs section present in AGENTS.md.
[ok]    peer-deps - @astryxdesign/core peer dependencies - All peer dependencies satisfied (@stylexjs/stylex, react,
        react-dom).
[info]  package-manager - Package manager - Detected package manager: npm.
[info]  cli-command - CLI command - No loaded integration declares a cliCommand, so printed commands start with `npx
        astryx`.
[info]  gather-cache - Kept catalog cache - 58 entries (9.9 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release.
[ok]    cli-on-path - `astryx` on the search path - `astryx` runs /home/m/hal-khata/apps/pos/node_modules/.bin/astryx
        (CLI 0.7.22).
[info]  computer-integrations - Integrations installed for this computer - No integration installed for this computer is
        missing from this project.
[ok]    authoring-docs - Authoring docs - All 20 authoring schemas are readable in `npx astryx docs
        authoring/field-reference`.
[ok]    cli-docs - CLI docs - All 104 CLI docs are readable: 84 in the `npx astryx docs cli` tree and 20 in `npx astryx
        docs authoring/field-reference`.
[ok]    docs-tree - Docs tree - The docs tree has 205 docs in 33 sections (14 at the top), each at one route.
[ok]    docs-progressive-disclosure - Documentation navigation and size - 121 topics: every section index and section
        fits in one 32 KB read.
[ok]    built-astryx-usage - Built output uses Astryx - Read 0 source files and 9 built files: Astryx styles in
        assets/index-CHZdacXh.js, assets/index-CRSyHARN.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-CRSyHARN.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 25, warn: 0, fail: 0, info: 13

All checks passed. Your Astryx setup looks healthy.
stderr:
npm notice run build
npm notice run vite build
[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
npm notice run npx
npm notice run 'astryx' doctor --built dist
```

### task_verify_T5_b07b_e2e_tests
```text
cmd: bash -c 'cd apps/pos && VITE_POS_MODE=mock npx playwright test tests/b07.spec.ts'
exit=0
stdout:
Running 40 tests using 2 workers

  ✓   2 [desktop-1280x800] › tests/b07.spec.ts:22:1 › D2: no icon-library import in src or package manifest (28.0s)
  ✓   1 [mobile-390x844] › tests/b07.spec.ts:22:1 › D2: no icon-library import in src or package manifest (28.2s)
  ✓   3 [desktop-1280x800] › tests/b07.spec.ts:29:1 › D1+D2 bottom nav: nav landmark, 4 buttons, active pill, custom SVG attrs, no data-lucide (2.1s)
  ✓   4 [mobile-390x844] › tests/b07.spec.ts:29:1 › D1+D2 bottom nav: nav landmark, 4 buttons, active pill, custom SVG attrs, no data-lucide (2.2s)
  ✓   5 [desktop-1280x800] › tests/b07.spec.ts:52:1 › D4 search Popover trigger is a button and raises no Astryx trigger warning (2.7s)
  ✓   6 [mobile-390x844] › tests/b07.spec.ts:52:1 › D4 search Popover trigger is a button and raises no Astryx trigger warning (2.8s)
  ✓   7 [desktop-1280x800] › tests/b07.spec.ts:69:1 › D5 theme toggle persists stone/y2k in localStorage and survives reload (3.2s)
  ✓   8 [mobile-390x844] › tests/b07.spec.ts:69:1 › D5 theme toggle persists stone/y2k in localStorage and survives reload (3.1s)
  ✓   9 [desktop-1280x800] › tests/b07.spec.ts:80:1 › D3 desktop content is centered within a 420px column (2.2s)
  -  10 [mobile-390x844] › tests/b07.spec.ts:80:1 › D3 desktop content is centered within a 420px column
  ✓  11 [desktop-1280x800] › tests/b07.spec.ts:88:1 › D6+D7+D8 customers: filter chips with counts, Due>Advance>Settled sort, Advance badge format (2.7s)
  ✓  12 [mobile-390x844] › tests/b07.spec.ts:88:1 › D6+D7+D8 customers: filter chips with counts, Due>Advance>Settled sort, Advance badge format (2.5s)
  ✓  13 [desktop-1280x800] › tests/b07.spec.ts:117:1 › D6 add-customer form creates a customer; invalid input fails inline (b-07b) (3.2s)
  ✓  14 [mobile-390x844] › tests/b07.spec.ts:117:1 › D6 add-customer form creates a customer; invalid input fails inline (b-07b) (3.3s)
  ✓  15 [desktop-1280x800] › tests/b07.spec.ts:137:1 › D6 created customer persists across reload (mock localStorage) (3.3s)
  ✓  16 [mobile-390x844] › tests/b07.spec.ts:137:1 › D6 created customer persists across reload (mock localStorage) (3.2s)
  ✓  17 [desktop-1280x800] › tests/b07.spec.ts:149:1 › D7 checkout add-customer creates and auto-selects the new customer (3.8s)
  ✓  18 [mobile-390x844] › tests/b07.spec.ts:149:1 › D7 checkout add-customer creates and auto-selects the new customer (3.8s)
  ✓  19 [desktop-1280x800] › tests/b07.spec.ts:160:1 › D8 cap: mock seeded at MAX_CUSTOMERS=10000; next create fails max_customers, count unchanged (1.9s)
  ✓  20 [mobile-390x844] › tests/b07.spec.ts:160:1 › D8 cap: mock seeded at MAX_CUSTOMERS=10000; next create fails max_customers, count unchanged (2.0s)
  ✓  21 [desktop-1280x800] › tests/b07.spec.ts:184:1 › D5 store settings Invoice Prefix saves and survives reload (5.0s)
  ✓  22 [mobile-390x844] › tests/b07.spec.ts:184:1 › D5 store settings Invoice Prefix saves and survives reload (5.1s)
  ✓  23 [desktop-1280x800] › tests/b07.spec.ts:198:1 › D6 invoiceNo uses the saved prefix (RK-STORE-0001) (4.3s)
  ✓  24 [mobile-390x844] › tests/b07.spec.ts:198:1 › D6 invoiceNo uses the saved prefix (RK-STORE-0001) (4.4s)
  ✓  25 [desktop-1280x800] › tests/b07.spec.ts:222:1 › D9+D10 khata BottomSheet format and record-payment inline parser (4.0s)
  ✓  26 [mobile-390x844] › tests/b07.spec.ts:222:1 › D9+D10 khata BottomSheet format and record-payment inline parser (4.1s)
  ✓  27 [desktop-1280x800] › tests/b07.spec.ts:240:1 › D11 inventory: mobile 2-row cards, desktop table with 3 actions (2.6s)
  ✓  28 [mobile-390x844] › tests/b07.spec.ts:240:1 › D11 inventory: mobile 2-row cards, desktop table with 3 actions (2.6s)
  ✓  29 [desktop-1280x800] › tests/b07.spec.ts:256:1 › D12 packaged stepper steps by 1 and trash icon removes the line (2.9s)
  ✓  30 [mobile-390x844] › tests/b07.spec.ts:256:1 › D12 packaged stepper steps by 1 and trash icon removes the line (2.8s)
  ✓  31 [desktop-1280x800] › tests/b07.spec.ts:267:1 › D12 loose g item: editable decimal qty, + steps by 100 (250 -> 350) (6.1s)
  ✓  32 [mobile-390x844] › tests/b07.spec.ts:267:1 › D12 loose g item: editable decimal qty, + steps by 100 (250 -> 350) (5.9s)
  ✓  33 [desktop-1280x800] › tests/b07.spec.ts:290:1 › D13+D14 checkout combobox search, Advance+Khata fail-closed, Walk-in, GST/discount labels (4.1s)
  ✓  34 [mobile-390x844] › tests/b07.spec.ts:290:1 › D13+D14 checkout combobox search, Advance+Khata fail-closed, Walk-in, GST/discount labels (4.2s)
  ✓  35 [desktop-1280x800] › tests/b07.spec.ts:314:1 › D13 stale customerId fails closed at the api seam (not_found, never Walk-in) (1.8s)
  ✓  36 [mobile-390x844] › tests/b07.spec.ts:314:1 › D13 stale customerId fails closed at the api seam (not_found, never Walk-in) (2.0s)
  ✓  37 [desktop-1280x800] › tests/b07.spec.ts:332:1 › D15 history: Walk-in label, local date, no duplicate WhatsApp inside expanded receipt (3.6s)
  ✓  38 [mobile-390x844] › tests/b07.spec.ts:332:1 › D15 history: Walk-in label, local date, no duplicate WhatsApp inside expanded receipt (3.5s)
  ✓  39 [desktop-1280x800] › tests/b07.spec.ts:346:1 › D16 account drawer: 5 collapsible sections, Not connected badge, no Disconnect, no Invoice Settings (3.2s)
  ✓  40 [mobile-390x844] › tests/b07.spec.ts:346:1 › D16 account drawer: 5 collapsible sections, Not connected badge, no Disconnect, no Invoice Settings (3.1s)

  1 skipped
  39 passed (1.5m)
stderr:
npm notice run npx
npm notice run 'playwright' test tests/b07.spec.ts
[WebServer] npm notice run dev
[WebServer] npm notice run vite --port 1420 --strictPort
[WebServer] (node:168260) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
(node:168283) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:168284) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] 9:47:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:51 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:51 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:56 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:57 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:57 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:47:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-y2k" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-y2k" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-y2k" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-y2k" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:05 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:05 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:08 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:09 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:09 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:12 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:12 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:14 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:14 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:17 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:17 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:19 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:19 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:20 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:20 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:21 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:21 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:22 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:22 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:22 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:22 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:26 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:26 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:28 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:28 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:28 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:32 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:32 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:38 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:38 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:39 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:39 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:39 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:40 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:42 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:44 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:44 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:44 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:47 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:47 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:51 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:54 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:54 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:54 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:56 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:56 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:57 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:59 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:48:59 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:49:00 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 9:49:00 AM [vite] (client) [console.warn] Theme: "hal-khata-pos-stone" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
```

### task_verify_TN_integration_seam
```text
cmd: just check && bash -c 'cd apps/pos && npm run build && npx astryx doctor --built dist' && grep -q "customer_add" apps/pos/src/services/posApi.ts && grep -q "async fn customer_add" apps/pos/src-tauri/src/lib.rs && grep -q "customer_add," apps/pos/src-tauri/src/lib.rs && grep -q "invoice_prefix" apps/pos/src/services/posApi.ts && grep -q "invoice_prefix" apps/pos/src-tauri/src/lib.rs
exit=0
stdout:
vite v8.4.2 building client environment for production...
transforming...
✓ 3087 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                                     0.49 kB │ gzip:   0.31 kB
dist/assets/jetbrains-mono-greek-400-normal-C190GLew.woff2          4.22 kB
dist/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2          4.28 kB
dist/assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2          4.30 kB
dist/assets/jetbrains-mono-greek-600-normal-H7WoG9Et.woff2          4.30 kB
dist/assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2       5.32 kB
dist/assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2       5.33 kB
dist/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2       5.35 kB
dist/assets/jetbrains-mono-cyrillic-600-normal-EVf6-Yzo.woff2       5.38 kB
dist/assets/poppins-latin-ext-700-normal-cby-RkWa.woff2             5.43 kB
dist/assets/poppins-latin-ext-500-normal-CK-6C4Hw.woff2             5.48 kB
dist/assets/poppins-latin-ext-600-normal-CAhIAdZj.woff2             5.52 kB
dist/assets/poppins-latin-ext-400-normal-by3JarPu.woff2             5.64 kB
dist/assets/figtree-latin-ext-500-normal-Du0rIuHj.woff2             6.15 kB
dist/assets/figtree-latin-ext-700-normal-CS4sQkGV.woff2             6.17 kB
dist/assets/figtree-latin-ext-400-normal-CXAzuTZb.woff2             6.18 kB
dist/assets/figtree-latin-ext-600-normal-DJlfifZj.woff2             6.24 kB
dist/assets/jetbrains-mono-latin-ext-400-normal-Bc8Ftmh3.woff2      7.33 kB
dist/assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2      7.47 kB
dist/assets/jetbrains-mono-latin-ext-600-normal-BfB_LPfz.woff2      7.51 kB
dist/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2      7.52 kB
dist/assets/poppins-latin-500-normal-C8OXljZJ.woff2                 7.74 kB
dist/assets/poppins-latin-700-normal-Qrb0O0WB.woff2                 7.81 kB
dist/assets/montserrat-vietnamese-500-normal-NT-t8RG1.woff2         7.87 kB
dist/assets/poppins-latin-400-normal-cpxAROuN.woff2                 7.88 kB
dist/assets/montserrat-vietnamese-400-normal-D4oHqQTd.woff2         7.89 kB
dist/assets/montserrat-vietnamese-600-normal-DKe6qT_E.woff2         7.90 kB
dist/assets/montserrat-vietnamese-700-normal-C0x1De3p.woff2         7.90 kB
dist/assets/poppins-latin-600-normal-zEkxB9Mr.woff2                 8.00 kB
dist/assets/crimson-text-vietnamese-600-normal-BJfebwzp.woff2       8.62 kB
dist/assets/crimson-text-vietnamese-400-normal-rDtJSp__.woff2       8.78 kB
dist/assets/crimson-text-vietnamese-700-normal-B8_F2XH_.woff2       8.89 kB
dist/assets/montserrat-cyrillic-400-normal-BPq32Q8K.woff2          10.98 kB
dist/assets/montserrat-cyrillic-600-normal-CQEPC0hM.woff2          11.12 kB
dist/assets/montserrat-cyrillic-500-normal-T0SG181k.woff2          11.12 kB
dist/assets/montserrat-cyrillic-700-normal-D-Pqjtdp.woff2          11.16 kB
dist/assets/figtree-latin-700-normal-th6qEP7c.woff2                11.37 kB
dist/assets/figtree-latin-400-normal-g7Dtegnw.woff2                11.38 kB
dist/assets/figtree-latin-500-normal-BWnGEVsr.woff2                11.43 kB
dist/assets/figtree-latin-600-normal-Cv_xCTDl.woff2                11.54 kB
dist/assets/montserrat-cyrillic-ext-400-normal-Xqov12YL.woff2      11.94 kB
dist/assets/montserrat-cyrillic-ext-500-normal-11xBT7e1.woff2      11.95 kB
dist/assets/montserrat-cyrillic-ext-600-normal-BtBW-rpm.woff2      12.06 kB
dist/assets/montserrat-cyrillic-ext-700-normal-MyDreaeu.woff2      12.06 kB
dist/assets/montserrat-latin-600-normal-UVxSCcoG.woff2             18.68 kB
dist/assets/montserrat-latin-500-normal-DRFEGfly.woff2             18.74 kB
dist/assets/montserrat-latin-400-normal-BLhwKU8k.woff2             18.78 kB
dist/assets/montserrat-latin-700-normal-BdjcYUrC.woff2             18.82 kB
dist/assets/crimson-text-latin-ext-400-normal-B_IkVVOe.woff2       20.21 kB
dist/assets/crimson-text-latin-ext-700-normal-BCTgeWT0.woff2       20.83 kB
dist/assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2         21.16 kB
dist/assets/crimson-text-latin-ext-600-normal-kNIrfWdF.woff2       21.26 kB
dist/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2         21.83 kB
dist/assets/jetbrains-mono-latin-600-normal-C8RAYTDA.woff2         21.86 kB
dist/assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2         21.90 kB
dist/assets/crimson-text-latin-400-normal-pRLgj_b_.woff2           25.18 kB
dist/assets/crimson-text-latin-700-normal-Stku49pw.woff2           25.54 kB
dist/assets/crimson-text-latin-600-normal-BLvyr2CS.woff2           26.01 kB
dist/assets/montserrat-latin-ext-400-normal-B8bwfy6Y.woff2         32.27 kB
dist/assets/montserrat-latin-ext-500-normal-BKtbrd6n.woff2         32.29 kB
dist/assets/montserrat-latin-ext-600-normal-DSkTqI9L.woff2         33.19 kB
dist/assets/montserrat-latin-ext-700-normal-BOP2Nhf0.woff2         33.53 kB
dist/assets/poppins-devanagari-500-normal-BIdkeU1p.woff2           39.08 kB
dist/assets/poppins-devanagari-700-normal-O-jipLrW.woff2           39.25 kB
dist/assets/poppins-devanagari-600-normal-STEjXBNN.woff2           39.29 kB
dist/assets/poppins-devanagari-400-normal-CJDn6rn8.woff2           39.66 kB
dist/assets/index-CRSyHARN.css                                    547.14 kB │ gzip: 103.67 kB
dist/assets/MenuBottomSheet-yc3OQg9N.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-BJh1d0Tk.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-BNnvl9w9.js                                     1.25 kB │ gzip:   0.70 kB
dist/assets/MenuBottomSheetActionList-DbGVk0uq.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-BIKSwqQw.js                                   5.23 kB │ gzip:   2.67 kB
dist/assets/SwipeActionsLayer-B06xiIeq.js                          22.69 kB │ gzip:   8.80 kB
dist/assets/index-CHZdacXh.js                                   1,389.55 kB │ gzip: 428.52 kB

✓ built in 882ms
astryx doctor
Each check: status, id, label, message (or brief), fix

[ok]    node-version - Node.js version - Node v22.23.4 meets the minimum (>=22.13.0).
[ok]    core-installed - @astryxdesign/core installed - @astryxdesign/core resolved (v0.7.22).
[ok]    core-stylesheets - Core's component styles loaded - src/main.tsx loads @astryxdesign/core/astryx.css, Core's
        component styles.
[ok]    version-alignment - @astryxdesign/core <-> @astryxdesign/cli alignment - @astryxdesign/core v0.7.22 is in step
        with @astryxdesign/cli v0.7.22.
[ok]    themes - Theme packages - App themes come from the generated theme module, and every theme check passes.
[ok]    theme-owners - Theme owners and built imports - 2 added themes resolve to built modules and stylesheets, every
        built module loads, and every relative import of a package theme names a file its package ships.
[ok]    theme-module - Generated theme module - src/astryx-themes.ts has the generated marker and exactly matches its
        record.
[ok]    theme-module-import - App imports the theme module - Project source imports src/astryx-themes.ts.
[ok]    theme-stylesheet-imports - Built theme stylesheet imports - Every added built module import is paired with its
        stylesheet import.
[ok]    theme-local-builds - Local theme build freshness - No added local themes need a freshness check.
[ok]    theme-setting-effects - Theme settings that show - No added local themes to check.
[ok]    theme-private-variables - Private theme variables - No added theme input sets a private --_* variable directly.
[ok]    theme-core-peers - Theme Core peer compatibility - Every added package theme accepts the installed
        @astryxdesign/core version.
[ok]    theme-default - Default added theme - Default theme "stone" is added.
[ok]    theme-fonts - Theme font loading - Every named non-system font is loaded by an @font-face rule or a font service
        URL that names it.
[ok]    theme-global-rules - Cross-theme global CSS rules - No added themes write different rules for the same selector
        outside their own scope.
[info]  config - astryx.config.mjs - No astryx.config.mjs found - using defaults.
[info]  implicit-integrations - Implicitly linked integrations - None - no installed dependency ships an
        astryx.integration.* manifest.
[info]  configured-integrations - Configured integrations - No integration is named in astryx.config.
[info]  provider-identity - Integration provider identity - None - no loaded integration has a provider identity.
[info]  integration-issues - Integration contributions - No integration is loaded, so there are no integration
        contributions to check.
[info]  button-actions - Button actions - Not checked: `src/App.tsx` may listen for a press through the DOM, so a script
        may act on a button in a way doctor cannot read.
[info]  core-props - Core props - Not checked: TypeScript 7.0.2 is installed in this project, but it has no JavaScript
        compiler API (`createProgram`) to read types with (TypeScript 7 ships none), so the props were not checked. On
        TypeScript 7, add its TypeScript 6 API package (`npm install -D @typescript/typescript6`); otherwise install
        TypeScript 5.0 through 6 (`npm install -D typescript@6`). Then run this check again.
[ok]    agent-docs - AI agent docs - Astryx agent docs section present in AGENTS.md.
[ok]    peer-deps - @astryxdesign/core peer dependencies - All peer dependencies satisfied (@stylexjs/stylex, react,
        react-dom).
[info]  package-manager - Package manager - Detected package manager: npm.
[info]  cli-command - CLI command - No loaded integration declares a cliCommand, so printed commands start with `npx
        astryx`.
[info]  gather-cache - Kept catalog cache - 58 entries (9.9 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release.
[ok]    cli-on-path - `astryx` on the search path - `astryx` runs /home/m/hal-khata/apps/pos/node_modules/.bin/astryx
        (CLI 0.7.22).
[info]  computer-integrations - Integrations installed for this computer - No integration installed for this computer is
        missing from this project.
[ok]    authoring-docs - Authoring docs - All 20 authoring schemas are readable in `npx astryx docs
        authoring/field-reference`.
[ok]    cli-docs - CLI docs - All 104 CLI docs are readable: 84 in the `npx astryx docs cli` tree and 20 in `npx astryx
        docs authoring/field-reference`.
[ok]    docs-tree - Docs tree - The docs tree has 205 docs in 33 sections (14 at the top), each at one route.
[ok]    docs-progressive-disclosure - Documentation navigation and size - 121 topics: every section index and section
        fits in one 32 KB read.
[ok]    built-astryx-usage - Built output uses Astryx - Read 0 source files and 9 built files: Astryx styles in
        assets/index-CHZdacXh.js, assets/index-CRSyHARN.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-CRSyHARN.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 25, warn: 0, fail: 0, info: 13

All checks passed. Your Astryx setup looks healthy.
stderr:
cd apps/pos && npx tsc --noEmit
npm notice run npx
npm notice run 'tsc' --noEmit
cd apps/pos/src-tauri && cargo check
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.29s
npm notice run build
npm notice run vite build
[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
npm notice run npx
npm notice run 'astryx' doctor --built dist
```

### which_just
```text
cmd: command -v just
exit=0
stdout:
/home/m/.nix-profile/bin/just
```

### just_check
```text
cmd: just check
exit=0
stderr:
cd apps/pos && npx tsc --noEmit
npm notice run npx
npm notice run 'tsc' --noEmit
cd apps/pos/src-tauri && cargo check
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.29s
```

### type_ignore_grep
```text
cmd: grep -rn --exclude-dir=.devenv --exclude-dir=.direnv --exclude-dir=.git --exclude-dir=.jj --exclude-dir=.mypy_cache --exclude-dir=.pytest_cache --exclude-dir=.ruff_cache --exclude-dir=.venv --exclude-dir=__pycache__ --exclude-dir=_build --exclude-dir=node_modules --exclude-dir=target --exclude-dir=venv --include=*.py type: ignore .
exit=1
stdout:
(no matches — grep exit=1 means zero hits)
```

### global_lint_spec_self_test
```text
cmd: /usr/bin/python3 /home/m/.agents/scripts/lint-spec.py --self-test
exit=0
stdout:
[PASS] pass_valid
[PASS] fail_spec01_missing_heading
[PASS] fail_spec02_cycle
[PASS] fail_spec03_overlap
[PASS] fail_spec04_unbound_polysemy
[PASS] fail_spec05_missing_skill
[PASS] fail_spec06_unverified_invariant
[PASS] fail_spec01_malformed_frontmatter
[PASS] fail_spec01_status_mismatch
[PASS] fail_spec05_bare_python3_with_venv
[PASS] fail_spec06_decision_count_mismatch
[PASS] pass_verify_triage_triggered
[PASS] fail_spec05_verify_triage_not_cited
Self-test: 13/13 fixtures matched
```

### global_lint_spec
```text
cmd: /usr/bin/python3 /home/m/.agents/scripts/lint-spec.py /home/m/hal-khata/.agent/plan/b-07b-spec.md
exit=0
stdout:
/home/m/hal-khata/.agent/plan/b-07b-spec.md: PASS (SPEC01-SPEC06)
```
