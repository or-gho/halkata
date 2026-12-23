# B-07 Scout Digest — Hal-Khata POS UI Polish & Theming

## 1. Bottom Nav Structure
- **Element**: `LayoutFooter` > `Grid columns={4}` (ARIA `aria-label="Primary navigation"`)
- **Items** (4): Bill (ReceiptText icon), History (History icon), Stock/Inventory (Package icon), Khata/Customers (NotebookPen icon)
- **Implementation**: `Button` per route, `variant="primary"` for active, `ghost` for inactive; each wraps `VStack` with Icon + `Text type="supporting"`
- **Responsive**: Fixed 4-column grid; no collapse/hamburger on mobile

## 2. Theme System (Stone Only)
- **Source**: `src/astryx-themes.ts` (generated) imports `@astryxdesign/theme-stone`; `defaultThemeSlug = "stone"`
- **Setup**: `src/main.tsx` extends stone theme via `defineTheme({ name: "hal-khata-pos", extends: themes[defaultThemeSlug], tokens: { "--size-element-md": "2.8rem", "--size-element-lg": "2.8rem" } })` — raises tap targets to ≥44px
- **Adding Y2K**: Run `npx astryx theme add <y2k-slug>`; import in `astryx-themes.ts`; extend base theme in `main.tsx` with second `defineTheme`; toggle via state + `<Theme theme={currentTheme}>`

## 3. Customers Screen
- **Mobile**: Stacked `Card` per customer (name, phone, balance, Due/Advance Badge, Record payment + Khata buttons)
- **Desktop**: `List` + `ListItem` with `endContent` (Badge + two Buttons)
- **Khata Drawer**: Inline `Section` under list when `khataCustomer` set — `List` of `KhataEntry` (kind, amount, note, date)
- **Record Payment**: `BottomSheet` with Amount + Note inputs
- **Missing**: No filter chips, no sorting UI

## 4. Inventory Screen Card Layout
- **Mobile**: `List` + `ListItem` (name, sku/price/stock, endContent: Badge + Restock/Edit/Details buttons)
- **Desktop**: `Table` with columns: Product (name+sku), Stock (qty+unit), Status (Badge), Price, Actions (Restock/Edit/Details buttons)
- **Add/Edit**: `BottomSheet height="tall"` with form (name, SKU readonly, photo FileInput, barcode, unit Selector, price/MRP/cost, GST Selector, stock, low threshold)
- **Details**: `BottomSheet height="tall"` with thumbnail, SKU, QR Label button, Collapsible "More details", Batches List (batchCode, remaining/received, expiry, QR button)

## 5. Bill Screen Quantity Stepper
- **Packaged (pcs)**: `stepFor(unit)` returns 1; qty shown as `Text` between −/+ `Button size="lg" style={TAP_WIDTH}` (minWidth 2.8rem = 44.8px)
- **Loose (kg/g/ltr)**: `stepFor` returns 100 for "g", 1 otherwise; qty shown as editable `Button` opening `BottomSheet` with decimal `TextInput` for fractional entry
- **Over-stock Badge**: Warning/Error badge when `item.qty > p.stockQty`

## 6. CheckoutSheet Customer Selection & GST Labels
- **Customer**: `Selector label="Customer"` with `options={customers.map(c => ({ value: c.id, label: `${c.name} — ${fmt(c.creditBalancePaise)}` }))}`; null = Walk-in
- **Payment Mode**: `HStack` of 3 `Button` (Cash/UPI/Credit-Khata) acting as segmented control
- **GST Display**: `Text` lines show `CGST {fmt(cgstPaise)} • SGST {fmt(sgstPaise)}` from `previewInvoiceTotals`
- **Rounding**: `SegmentedControl` (Customer-Favored / Shop-Favored / Off); manual round-off input when Off

## 7. History Screen Receipt & Walk-in Handling
- **List**: `ListItem` per invoice (invoiceNo, total, date, customerName or "Walk-in", paymentMode)
- **Expand**: Click "View" toggles inline `Receipt` component + "Share on WhatsApp" button
- **Receipt**: Renders 58mm thermal layout with shop name, invoiceNo, line items, CGST/SGST, discount, round-off, total, UPI QR (if UPI)
- **Reprint**: "Reprint Receipt" button calls `api.printReceipt(inv.id)`

## 8. AccountDrawer Accordions & Drive Disconnect
- **Structure**: `Drawer side="end"` with `VStack` of `Section` blocks (Google Drive Sync, Offline Backup, Insights, Store Settings, CA Reports)
- **Google Drive**: Shows connected email + last backup; Client ID input; Connect/Disconnect/Backup Now/Restore buttons; `List` of Drive backups when `driveBackups.length > 0`
- **Disconnect State**: When `!settings?.googleEmail` shows "Google Drive not connected"; Disconnect button still renders but calls `api.googleDriveDisconnect()`
- **Offline Backup**: Export/Preview/Restore with file path input; shows SHA-256 of last backup
- **Store Settings**: Shows saved printer Badge + Clear button when configured; "Open Store Settings" primary button

## 9. Astryx ARIA Warnings
- **Popover Trigger**: `Popover` wrapping `TextInput` for product search (line 732-765) — trigger is an input; Astryx expects button trigger for proper ARIA; may need `PopoverTrigger` wrapper or `asChild` pattern
- **BottomSheet**: Used for Checkout, Add/Edit Product, Restock, Details, Import, Record Payment, fractional qty, variant modal — all have `label` prop for ARIA
- **Drawer**: AccountDrawer has `label="Account"`

## 10. Max_* Bounds (posApi.ts L231-242)
| Constant | Value |
|---|---|
| MAX_HELD_BILLS | 3 |
| MAX_CART_ITEMS | 200 |
| MAX_PRODUCTS | 10000 |
| MAX_INVOICES | 1000 |
| MAX_BATCHES_PER_PRODUCT | 100 |
| MAX_SUPPLIER_QTY | 1000000 |
| MAX_SUPPLIER_ITEMS | 500 |
| MAX_IDEMPOTENCY_KEY_LEN | 128 |
| MAX_IMPORT_ROWS | 1000 |
| MAX_IMAGE_SIZE_BYTES | 5242880 (5 MB) |
| MAX_BACKUP_ARCHIVE_BYTES | 52428800 (50 MB) |
| MAX_BACKUP_DECOMPRESSED_BYTES | 134217728 (128 MB) |