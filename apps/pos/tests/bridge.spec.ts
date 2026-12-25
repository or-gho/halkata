import { expect, test } from "@playwright/test";
import { TauriPosApi } from "../src/services/posApi";

test("TauriPosApi maps all PosApi methods to command names and IPC payloads", async () => {
  const lsMap = new Map<string, string>();
  (globalThis as Record<string, unknown>).localStorage = {
    getItem: (k: string) => lsMap.get(k) ?? null,
    setItem: (k: string, v: string) => { lsMap.set(k, v); },
    removeItem: (k: string) => { lsMap.delete(k); },
    clear: () => { lsMap.clear(); },
  };
  const calls: Array<{ command: string; args: Record<string, unknown> }> = [];
  const snakeSettings = {
    id: "1", shop_name: "Hal-Khata", upi_id: "shop@okicici", phone: null,
    address: null, gstin: null, updated_at: "2026-01-01T00:00:00Z",
    invoice_prefix: "INV",
    printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
    paper_width_mm: 80, auto_print: true,
  };
  const snakeBatch = {
    id: "b1", product_id: "p1", batch_code: "TS1K-0001-B01", cost_price_paise: 2400,
    qty_received: 10, qty_remaining: 8, expiry_date: null, created_at: "2026-01-01T00:00:00Z",
  };
  // Rust extended structs are snake_case (b-03 spec §4.2).
  const snakeProduct = {
    id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
    unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
    stock_qty: 4, low_threshold: 1, cost_paise: 80,
    image_path: "product_images/p1.webp", barcode: "890111",
    updated_at: "2026-01-01T00:00:00Z", device_id: "local-device",
  };
  const snakeCartItem = {
    product_id: "p1", qty: 2, unit_price_paise: 100, batch_id: "b1", cost_price_paise: 80,
  };
  const snakeHeldBill = {
    id: "h1", label: "Table 1", items: [snakeCartItem], createdAt: "2026-01-01T00:00:00Z",
  };
  const snakeInvoice = {
    id: "inv1", invoice_no: "INV-0001", items: [snakeCartItem],
    subtotal_paise: 200, gst_paise: 10, cgst_paise: 5, sgst_paise: 5,
    total_paise: 210, round_off_paise: 0, discount_paise: 0,
    payment_mode: "cash", created_at: "2026-01-01T00:00:00Z",
  };
  const okVal = (value: unknown) => ({ ok: true, value });
  const invokeStub = async <T>(
    command: string,
    args?: Record<string, unknown>,
  ): Promise<T> => {
    calls.push({ command, args: args ?? {} });
    switch (command) {
      case "store_settings_get":
      case "store_settings_update":
        return okVal(snakeSettings) as T;
      case "bulk_import_products":
        return okVal({ imported: 1, errors: [] }) as T;
      case "save_product_image":
        return okVal("product_images/p1.webp") as T;
      case "list_product_batches":
        return okVal([snakeBatch]) as T;
      case "resolve_scan_code":
        return okVal({
          type: "batch", productId: "p1", productName: "Tata Salt 1kg",
          sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
        }) as T;
      case "product_list":
        return okVal([snakeProduct]) as T;
      case "product_add":
      case "product_update":
      case "product_get":
      case "stock_in":
        return okVal(
          command === "product_get" ? snakeProduct : snakeProduct,
        ) as T;
      case "cart_list":
      case "cart_add":
      case "cart_update":
      case "cart_remove":
        return okVal([snakeCartItem]) as T;
      case "held_bill_list":
        return okVal([snakeHeldBill]) as T;
      case "held_bill_hold":
      case "held_bill_recall":
        return okVal(snakeHeldBill) as T;
      case "checkout":
        return okVal(snakeInvoice) as T;
      case "list_printers":
        return okVal([{
          id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
          address: "00:11:22:33:44:55", paperWidth: 58,
        }]) as T;
      case "print_receipt":
      case "print_test_receipt":
        return okVal({ success: true, message: null }) as T;
      default:
        return okVal(undefined) as T;
    }
  };
  const api = new TauriPosApi(invokeStub);
  const product = {
    name: "Tea",
    sku: "tea",
    unit: "pcs" as const,
    unitPricePaise: 100,
    mrpPaise: 120,
    gstRateBps: 500 as const,
    stockQty: 4,
    lowThreshold: 1,
    costPaise: 80,
    imagePath: "product_images/p1.webp",
    barcode: "890111",
  };
  const patch = { unitPricePaise: 90, barcode: "890222" };
  const input = { paymentMode: "cash" as const, roundOffPaise: -1 };

  const importItem = {
    name: "Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
    unit: "pcs" as const, gstRatePercent: 5 as const, barcode: "IMP-1",
  };
  const results = await Promise.all([
    api.listProducts(),
    api.addProduct(product),
    api.updateProduct("p1", patch),
    api.getProduct("p1"),
    api.stockIn("p1", 2),
    api.listCustomers(),
    api.recordPayment("c1", 100, "note"),
    api.listKhata("c1"),
    api.listCart(),
    api.addToCart("p1", 2),
    api.updateCartItem("p1", 3),
    api.removeCartItem("p1"),
    api.clearCart(),
    api.listHeldBills(),
    api.holdBill("Table 1"),
    api.recallHeldBill("h1"),
    api.deleteHeldBill("h1"),
    api.checkout(input),
    api.listInsights(),
    api.getStoreSettings(),
    api.updateStoreSettings({ shopName: "Hal-Khata", upiId: "shop@okicici" }),
    api.bulkImportProducts([importItem]),
    api.saveProductImage("p1", "aGVsbG8="),
    api.listProductBatches("p1"),
    api.resolveScanCode("TS1K-0001-B01"),
    api.listPrinters(),
    api.printReceipt("inv1"),
    api.printTestReceipt(),
    api.updateStoreSettings({ hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true } }),
    api.addToCart("p1", 1, "b1"),
  ]);

  // Extended-struct mappers: snake_case (Rust) -> camelCase (TS), §4.2 fields.
  const camelProduct = {
    id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
    unitPricePaise: 100, mrpPaise: 120, gstRateBps: 500,
    stockQty: 4, lowThreshold: 1, costPaise: 80,
    imagePath: "product_images/p1.webp", barcode: "890111",
  };
  const listRes = results[0];
  expect(listRes.ok && listRes.value).toEqual([camelProduct]);
  const addRes = results[1];
  expect(addRes.ok && addRes.value).toEqual(camelProduct);
  const cartRes = results[8];
  expect(cartRes.ok && cartRes.value).toEqual([
    { productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 },
  ]);
  const heldRes = results[13];
  expect(heldRes.ok && heldRes.value).toEqual([{
    id: "h1", label: "Table 1",
    items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
    createdAt: "2026-01-01T00:00:00Z",
  }]);
  const invRes = results[17];
  expect(invRes.ok && invRes.value).toEqual({
    id: "inv1", invoiceNo: "INV-0001",
    items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
    subtotalPaise: 200, gstPaise: 10, cgstPaise: 5, sgstPaise: 5,
    totalPaise: 210, roundOffPaise: 0, discountPaise: 0,
    paymentMode: "cash", createdAt: "2026-01-01T00:00:00Z",
  });

  // snake_case (Rust) -> camelCase (TS) mapping for the 6 new methods.
  const settingsRes = results[19];
  expect(settingsRes.ok && settingsRes.value).toEqual({
    id: "1", shopName: "Hal-Khata", upiId: "shop@okicici", phone: null,
    address: null, gstin: null, updatedAt: "2026-01-01T00:00:00Z", invoicePrefix: "INV",
    hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true },
    roundOffMode: "customer", round_off_mode: "customer",
    googleEmail: null, googleRefreshToken: null, googleClientId: null, lastDriveBackupAt: null, lastDriveBackupSizeBytes: null,
    maxHeldBills: 3, max_held_bills: 3,
  });
  const importRes = results[21];
  expect(importRes.ok && importRes.value).toEqual({ imported: 1, errors: [] });
  const batchesRes = results[23];
  expect(batchesRes.ok && batchesRes.value).toEqual([{
    id: "b1", productId: "p1", batchCode: "TS1K-0001-B01", costPricePaise: 2400,
    qtyReceived: 10, qtyRemaining: 8, expiryDate: null, createdAt: "2026-01-01T00:00:00Z",
  }]);
  // b-04 printer IPC: camelCase wire passes through 1:1.
  const printersRes = results[25];
  expect(printersRes.ok && printersRes.value).toEqual([{
    id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
    address: "00:11:22:33:44:55", paperWidth: 58,
  }]);
  const printRes = results[26];
  expect(printRes.ok && printRes.value).toEqual({ success: true, message: null });
  const testPrintRes = results[27];
  expect(testPrintRes.ok && testPrintRes.value).toEqual({ success: true, message: null });
  const hwSettingsRes = results[28];
  expect(hwSettingsRes.ok && hwSettingsRes.value.hardware).toEqual({
    printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true,
  });
  const scanRes = results[24];
  expect(scanRes.ok && scanRes.value).toEqual({
    type: "batch", productId: "p1", productName: "Tata Salt 1kg",
    sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
  });

  expect(calls).toEqual([
    { command: "product_list", args: {} },
    {
      command: "product_add",
      args: {
        p: {
          name: "Tea", sku: "tea", unit: "pcs",
          unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
          stock_qty: 4, low_threshold: 1, cost_paise: 80, barcode: "890111",
        },
      },
    },
    {
      command: "product_update",
      args: { id: "p1", patch: { unit_price_paise: 90, barcode: "890222" } },
    },
    { command: "product_get", args: { id: "p1" } },
    { command: "stock_in", args: { productId: "p1", qty: 2 } },
    { command: "customer_list", args: {} },
    { command: "payment_record", args: { customerId: "c1", amountPaise: 100, note: "note" } },
    { command: "khata_list", args: { customerId: "c1" } },
    { command: "cart_list", args: {} },
    { command: "cart_add", args: { productId: "p1", qty: 2, batchId: null } },
    { command: "cart_update", args: { productId: "p1", qty: 3 } },
    { command: "cart_remove", args: { productId: "p1" } },
    { command: "cart_clear", args: {} },
    { command: "held_bill_list", args: {} },
    { command: "held_bill_hold", args: { label: "Table 1", customerId: null } },
    { command: "held_bill_recall", args: { id: "h1" } },
    { command: "held_bill_delete", args: { id: "h1" } },
    { command: "checkout", args: { input } },
    { command: "insights_list", args: {} },
    { command: "store_settings_get", args: {} },
    { command: "store_settings_update", args: { input: { shop_name: "Hal-Khata", upi_id: "shop@okicici" } } },
    {
      command: "bulk_import_products",
      args: {
        items: [{
          name: "Tea 250g", selling_price_rupees: 28.5, cost_price_rupees: 24, stock_qty: 40,
          unit: "pcs", gst_rate_percent: 5, barcode: "IMP-1",
        }],
      },
    },
    { command: "save_product_image", args: { productId: "p1", base64Webp: "aGVsbG8=" } },
    { command: "list_product_batches", args: { productId: "p1" } },
    { command: "resolve_scan_code", args: { code: "TS1K-0001-B01" } },
    { command: "list_printers", args: {} },
    { command: "print_receipt", args: { invoiceId: "inv1" } },
    { command: "print_test_receipt", args: {} },
    {
      command: "store_settings_update",
      args: {
        input: {
          printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
          paper_width_mm: 80, auto_print: true,
        },
      },
    },
    { command: "cart_add", args: { productId: "p1", qty: 1, batchId: "b1" } },
  ]);
});
