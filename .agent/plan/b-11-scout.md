# b-11 Stage-0 Scout Digest

## 1. Checkout Round-Off
- App.tsx:1373-1377 — `<SegmentedControl label="Rounding mode" size="lg" value={roundOffMode}>` with items: Customer-Favored, Shop-Favored, **Off / Manual**
- App.tsx:1376 — `value="off"` is the Off/Manual toggle
- posApi.ts:829 — `async recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>`
- lib.rs:5175 — `supplier_payment_record_core` validates amount_paise > 0 and ≤ credit_balance_paise
- Rule: Round-off is integer paise in [-99, 99] (parseRoundOffPaise regex `^-?\d{1,2}$`)

## 2. Duplicate Account Button & Nav Structure
- **Bottom bar**: BOTTOM_TABS (App.tsx:108) = Bill / Stock / Khata — **no Account icon** on bottom nav
- **Sidebar**: SvgIcon "account" used at App.tsx:401 (settings sheet close),:639 (history),:2055 (close account)
- **Nav structure**: ROUTES (App.tsx:117) = Bill/History/Inventory/Customers; ALL_PATHS (App.tsx:122) = ROUTES + "/insights"
- **Account**: Drawer-only (setAccountDrawerOpen), no dedicated `/account` page

## 3. Account View/Drawer vs Dedicated Page
- Account is a modal drawer (App.tsx:311: `const [settingsOpen, setSettingsOpen] = useState(false)`)
- Opened from bottom settings button (App.tsx:516: `onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}`)
- Also from account header (App.tsx:531: `onOpenSettings={() => { setAccountDrawerOpen(false); setSettingsOpen(true); }}`)
- No standalone `/account` route; Khata = `/customers` route

## 4. Missing SVG Icons & SvgIcon Map + Button Sizes
- **Current SvgIconName types** (App.tsx:64-82): bill|history|stock|khata|scan|account|pause|qr|camera|file|message|check|trash|sun|moon|chevron-down|close (16 icons)
- **Missing**: Settings, Analytics, Drive Sync, Offline Backup
- **Button size**: `style={{ width: "1.5rem", height: "1.5rem" }}` in SvgIcon component (App.tsx:89)
- **ICON_PATHS** (App.tsx:69) maps each SvgIconName to a React <path> element

## 5. Unresponsive Nav/Menu Items
- **Dashboard**: Mapped to "/insights" (App.tsx:120) but only reachable from Account drawer (App.tsx:532: `onOpenInsights={() => { setAccountDrawerOpen(false); navigate("/insights")(); }}`)
- **Feedback**: Component defined (App.tsx:292) but no nav/route item
- **Help**: No component or nav item found

## 6. Desktop Layout Constraints on Insights/Analytics & Khata
- InsightsScreen (App.tsx:1711): Uses VStack gap={4}, Heading level={1}, Section, List — same constrained VStack as mobile
- No full-width/full-screen layout; products grid uses ListItem with description wrapping
- CustomersScreen similarly uses VStack-constrained layout with no desktop-exclusive expansion

## 7. GST Receipt Math/Labels
- App.tsx: `fmt(paise)` = `₹{paise/100.toFixed(2)}` (App.tsx:133)
- `fmtSigned(paise)` = `{−}₹{abs(paise)/100.toFixed(2)}` (App.tsx:137)
- escpos.rs:format_invoice_receipt includes "Incl. CGST {rupees}" and "Incl. SGST {rupees}" (escpos.rs: refunds)
- shareReceiptText (App.tsx:585) builds text: shopName, items, subtotal CGST/SGST discount round-off total payment
- gstin displayed in StoreSettingsSheet (App.tsx:680) and escpos.rs:format_invoice_receipt when store.gstin set

## 8. Thermal Receipt & UPI QR Rendering
- App.tsx:627 — `<UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo) />`
- buildUpiUri (App.tsx:208): `upi://pay?pa={upiId}&pn={shopName}&am={totalPaise/100}&cu=INR&tn={note}`
- UpiQrImage uses QRCode.toDataURL with margin:1, width:256
- escpos.rs:format_invoice_receipt renders payment mode (cash/upi/credit_khata), rupees rupee formatting via `rupees(paise)`
- Logo: shop_name from StoreSettings displayed in receipt header (escpos.rs:b.text(&store.shop_name))
- Settings fields used: shopName, phone, gstin, hardware (printerType, printerAddress, printerName)

## 9. Existing b-06 Supplier/PO/Debit-Note Schema
- **MAX_MIGRATION_VERSION** = 10 (lib.rs:22)
- Migration 0006 (0006_b06_suppliers_dues_debit_notes.sql): creates suppliers, supplier_dues_khata, purchase_orders, purchase_order_items, debit_notes, debit_note_items, idempotency_keys
- **posApi.ts signatures**:
  - `createPurchaseOrder(input: NewPurchaseOrder): Promise<Result<PurchaseOrder>>` (posApi.ts:401)
  - `createDebitNote(input: NewDebitNote): Promise<Result<DebitNote>>` (posApi.ts:403)
  - `recordSupplierPayment(supplierId: string, amountPaise: number, note?: string): Promise<Result<SupplierDuesEntry>>` (posApi.ts:829)
- **lib.rs signatures**:
  - `supplier_payment_record_core(state, supplier_id, amount_paise, note)` (lib.rs:5175)
  - `purchase_order_create_core(state, input: NewPurchaseOrder)` (lib.rs:5262)
  - `debit_note_create_core(state, input: NewDebitNote)` (lib.rs:5712)
- Idempotency: checked via idempotency_keys table with (domain, key) uniqueness

## 10. Existing WhatsApp Share Flow Reuse for Supplier Payment Receipts
- shareOnWhatsApp (App.tsx:585): renders PNG via renderReceiptPng, builds text via buildReceiptText, shares via sharekit/wa.me fallback
- buildReceiptText (App.tsx:235): formats `shopName` + items + `Subtotal {fmt}` + `Incl. CGST {fmt}` + `Incl. SGST {fmt}` + `Discount {fmt}` + `Round-off {fmtSigned}` + `Total {fmt}` + `Payment {paymentLabel}`
- PNG export via renderReceiptPng uses EscPosBuilder thermal formatting
- **Reusable for supplier payments**: Same text format can show `Previous Due + Paid Today → Remaining Due` by substituting invoice totals with supplier dues: `Previous Due ₹{outstanding} Paid Today ₹{paid} Remaining Due ₹{remaining}`
- wa.me fallback: `https://wa.me/?text={encodedReceiptText}`

---

## Recommendation: Split b-11 into b-11a (UI/Receipts) + b-11b (Dashboard/Bookkeeping)
**Yes, split cleaner.** b-11a isolates UI round-off, receipt label, and thermal/UPI changes with seams in App.tsx + escpos.rs; verify via `just check` + `npx astryx doctor --built dist`. b-11b touches nav structure, supplier PO/debit-note schema migrations, and dashboard layout — seams in lib.rs + 0006_*.sql + posApi.ts; verify via `cd apps/pos/src-tauri && cargo test --lib khata_supplier_`. Splitting prevents UI/Receipt changes from blocking bookkeeping/schema work and keeps verify-skill domains disjoint.