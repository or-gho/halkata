import { test, expect, type Page } from "@playwright/test";
import fc from "fast-check";
import {
  MockPosApi, generateSku, generateBatchCode,
  fyScopeKeyFromUtcMs, formatInvoiceNo,
  type ImportProduct,
} from "../src/services/posApi";

function b64url(input: string | Uint8Array): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function validMockLicenseKey(): string {
  const now = Date.now();
  const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  return `${b64url(json)}.${b64url(new Uint8Array(64).fill(7))}`;
}
function seedValidLicense(map: Map<string, string>) {
  new MockPosApi();
  const st = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
  st.licenseKey = validMockLicenseKey();
  delete st.lease;
  map.set("hal-khata-pos-v1", JSON.stringify(st));
}

function freshApi() {
  const map = new Map<string, string>();
  const fake = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => { map.set(k, v); },
    removeItem: (k: string) => { map.delete(k); },
    clear: () => { map.clear(); },
  };
  (globalThis as Record<string, unknown>).localStorage = fake;
  seedValidLicense(map);
  return { api: new MockPosApi(), storage: fake };
}

// ---------- canonical SKU / batch code (spec §3.4) ----------

test("generateSku canonical table", () => {
  expect(generateSku("Tata Salt 1kg", 1)).toBe("TS1K-0001");
  expect(generateSku("Colgate Toothpaste", 2)).toBe("CT-0002");
  expect(generateSku("Amul Butter 500g", 3)).toBe("AB500G-0003");
  expect(generateSku("Loose Rice", 5)).toBe("LR-0005");
  expect(generateSku("Colgate", 4)).toBe("COL-0004");
  expect(generateSku("Milk", 6)).toBe("MIL-0006");
  expect(generateSku("123", 7)).toBe("HK-0007");
  expect(generateBatchCode("TS1K-0001", 1)).toBe("TS1K-0001-B01");
  expect(generateBatchCode("TS1K-0001", 2)).toBe("TS1K-0001-B02");
});

test("generateSku/generateBatchCode property: formats hold for arbitrary seqs", () => {
  fc.assert(fc.property(
    fc.integer({ min: 1, max: 9999 }),
    fc.integer({ min: 1, max: 99 }),
    (seq, batchNum) => {
      expect(generateSku("Tata Salt 1kg", seq)).toMatch(/^TS1K-\d{4}$/);
      expect(generateBatchCode(generateSku("Tata Salt 1kg", seq), batchNum))
        .toMatch(/^TS1K-\d{4}-B\d{2}$/);
      expect(generateSku("123", seq)).toMatch(/^HK-\d{4}$/);
    },
  ), { numRuns: 200 });
});

test("MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU", async () => {
  const { api } = freshApi();
  const created = await api.addProduct({
    name: "Tata Salt 1kg", sku: "", unit: "pcs", unitPricePaise: 2800, mrpPaise: 3000,
    gstRateBps: 0, stockQty: 10, lowThreshold: 1, costPaise: 2400, imagePath: null, barcode: null,
  });
  expect(created.ok).toBe(true);
  if (!created.ok) return;
  // 25 seeded products -> seq 0026.
  expect(created.value.sku).toBe("TS1K-0026");
  const batches = await api.listProductBatches(created.value.id);
  expect(batches.ok).toBe(true);
  if (batches.ok) {
    expect(batches.value).toHaveLength(1);
    expect(batches.value[0].batchCode).toBe("TS1K-0026-B01");
    expect(batches.value[0].qtyRemaining).toBe(10);
  }
  const renamed = await api.updateProduct(created.value.id, { name: "Renamed Salt", sku: "HACK-9999" });
  expect(renamed.ok).toBe(true);
  if (renamed.ok) {
    expect(renamed.value.name).toBe("Renamed Salt");
    expect(renamed.value.sku).toBe("TS1K-0026");
  }
});

test("MockPosApi: factory barcode FIFO deduction across batches", async () => {
  const { api } = freshApi();
  const products = await api.listProducts();
  expect(products.ok).toBe(true);
  if (!products.ok) return;
  const tata = products.value.find((p) => p.barcode === "890100100001")!;
  expect(tata).toBeTruthy();
  // B01 seeded with 120; restock creates B02 with 10.
  expect((await api.stockIn(tata.id, 10)).ok).toBe(true);
  let batches = await api.listProductBatches(tata.id);
  expect(batches.ok).toBe(true);
  if (!batches.ok) return;
  expect(batches.value.map((b) => b.batchCode)).toEqual([`${tata.sku}-B01`, `${tata.sku}-B02`]);
  // Resolve factory barcode -> product (FIFO path), batch code -> batch.
  const byBarcode = await api.resolveScanCode("890100100001");
  expect(byBarcode.ok).toBe(true);
  if (byBarcode.ok) {
    expect(byBarcode.value.type).toBe("product");
    expect(byBarcode.value.productId).toBe(tata.id);
    expect(byBarcode.value.batchId).toBeNull();
  }
  const byBatch = await api.resolveScanCode(`${tata.sku}-B02`);
  expect(byBatch.ok).toBe(true);
  if (byBatch.ok) {
    expect(byBatch.value.type).toBe("batch");
    expect(byBatch.value.batchCode).toBe(`${tata.sku}-B02`);
    expect(byBatch.value.batchId).not.toBeNull();
  }
  const missing = await api.resolveScanCode("NOPE-404");
  expect(missing.ok).toBe(true);
  if (missing.ok) expect(missing.value).toEqual({ type: "not_found", code: "NOPE-404" });

  // Sell 125: drains B01 (120) then 5 from B02 (FEFO/FIFO).
  expect((await api.addToCart(tata.id, 125)).ok).toBe(true);
  const inv = await api.checkout({ paymentMode: "cash" });
  expect(inv.ok).toBe(true);
  if (!inv.ok) return;
  expect(inv.value.invoiceNo).toBe(formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1));
  const codeOf = new Map(batches.value.map((b) => [b.id, b.batchCode]));
  expect(inv.value.items.map((i) => [i.qty, i.batchId ? codeOf.get(i.batchId) : null])).toEqual([
    [120, `${tata.sku}-B01`],
    [5, `${tata.sku}-B02`],
  ]);
  batches = await api.listProductBatches(tata.id);
  expect(batches.ok).toBe(true);
  if (batches.ok) {
    expect(batches.value.map((b) => b.qtyRemaining)).toEqual([0, 5]);
  }
});

test("MockPosApi: bulk import row errors, settings bounds, image bounds", async () => {
  const { api } = freshApi();
  const valid: ImportProduct = {
    name: "Imported Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
    unit: "pcs", gstRatePercent: 5, barcode: "IMP-001",
  };
  const dup: ImportProduct = { ...valid, name: "Dup Tea" };
  const badGst: ImportProduct = { ...valid, name: "Bad GST", barcode: "IMP-002", gstRatePercent: 7 as never };
  const res = await api.bulkImportProducts([valid, dup, badGst]);
  expect(res.ok).toBe(true);
  if (res.ok) {
    // b-03.1: duplicate barcodes are allowed; only the bad-GST row errors.
    expect(res.value.imported).toBe(2);
    expect(res.value.errors.map((e) => e.index)).toEqual([2]);
  }
  const products = await api.listProducts();
  expect(products.ok).toBe(true);
  if (products.ok) {
    const tea = products.value.find((p) => p.barcode === "IMP-001")!;
    expect(tea).toBeTruthy();
    expect(tea.unitPricePaise).toBe(2850);
    expect(tea.costPaise).toBe(2400);
    expect(tea.gstRateBps).toBe(500);
    const batches = await api.listProductBatches(tea.id);
    expect(batches.ok && batches.value[0].batchCode.endsWith("-B01")).toBe(true);
  }

  const settings = await api.getStoreSettings();
  expect(settings.ok).toBe(true);
  if (settings.ok) expect(settings.value.shopName).toBe("Hal-Khata");
  const emptyName = await api.updateStoreSettings({ shopName: "" });
  expect(emptyName.ok).toBe(false);
  if (!emptyName.ok) expect(emptyName.error.code).toBe("invalid_amount");
  const updated = await api.updateStoreSettings({ shopName: "My Kirana", upiId: "shop@okicici" });
  expect(updated.ok).toBe(true);
  if (updated.ok) {
    expect(updated.value.shopName).toBe("My Kirana");
    expect(updated.value.upiId).toBe("shop@okicici");
  }

  const badImage = await api.saveProductImage("p-2", "not-base64!!");
  expect(badImage.ok).toBe(false);
  if (!badImage.ok) expect(badImage.error.code).toBe("invalid_amount");
  const huge = await api.saveProductImage("p-2", "A".repeat(6990508));
  expect(huge.ok).toBe(false);
  if (!huge.ok) expect(huge.error.code).toBe("invalid_amount");
  const missingProduct = await api.saveProductImage("missing-id", "aGVsbG8=");
  expect(missingProduct.ok).toBe(false);
  if (!missingProduct.ok) expect(missingProduct.error.code).toBe("not_found");
});

test("bounds overflow: 101st batch and 1001 import rows return typed errors", async () => {
  const { api } = freshApi();
  const created = await api.addProduct({
    name: "Bounded Widget", sku: "BND-1", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
    gstRateBps: 0, stockQty: 0, lowThreshold: 0, costPaise: 50, imagePath: null, barcode: null,
  });
  expect(created.ok).toBe(true);
  if (!created.ok) return;
  const id = created.value.id;
  // stock_in increments batch numbering: -B01, -B02, -B03, ...
  for (let i = 0; i < 3; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
  let batches = await api.listProductBatches(id);
  expect(batches.ok).toBe(true);
  if (batches.ok) expect(batches.value.map((b) => b.batchCode)).toEqual(["BND-1-B01", "BND-1-B02", "BND-1-B03"]);
  // Fill to MAX_BATCHES_PER_PRODUCT (100), then the 101st must fail typed.
  for (let i = 3; i < 100; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
  batches = await api.listProductBatches(id);
  expect(batches.ok).toBe(true);
  if (batches.ok) {
    expect(batches.value).toHaveLength(100);
    expect(batches.value.some((b) => b.batchCode === "BND-1-B100")).toBe(true);
  }
  const over = await api.stockIn(id, 1);
  expect(over.ok).toBe(false);
  if (!over.ok) {
    expect(over.error.code).toBe("invalid_amount");
    expect(over.error.message).toMatch(/Maximum batches per product/);
  }
  // 1001 import rows -> max_products before any row is imported.
  const many: ImportProduct[] = Array.from({ length: 1001 }, (_, i) => ({
    name: `Row ${i}`, sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1,
    unit: "pcs", gstRatePercent: 0, barcode: null,
  }));
  const imp = await api.bulkImportProducts(many);
  expect(imp.ok).toBe(false);
  if (!imp.ok) expect(imp.error.code).toBe("max_products");
});

// ---------- UI flows ----------

function mockB64Url(input: string | Uint8Array): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function mockLicenseKey(): string {
  const now = Date.now();
  const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  const sig = new Uint8Array(64).fill(7);
  return `${mockB64Url(json)}.${mockB64Url(sig)}`;
}
async function seedMockLicense(page: Page) {
  await page.evaluate((key: string) => {
    const raw = localStorage.getItem("hal-khata-pos-v1");
    const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    st.licenseKey = key;
    delete st.lease;
    localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  }, mockLicenseKey());
  await page.reload();
}

async function resetPage(page: Page) {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await seedMockLicense(page);
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  await expect(page.getByLabel(/Search products/)).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await resetPage(page);
});

async function addProduct(page: Page, search: string, name: string) {
  await page.getByLabel(/Search products/).fill(search);
  await page.getByRole("button", { name: `Add ${name}` }).click();
}

test("store settings sheet: live UPI badge, save updates top bar", async ({ page }) => {
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Store Settings" })).toBeVisible();
  await expect(page.getByText("UPI QR needs setup")).toBeVisible();
  await page.getByLabel(/Shop name/).fill("My Kirana");
  await page.getByLabel(/UPI ID/).fill("shop@okicici");
  // Live preview badge flips before saving.
  await expect(page.getByText("Dynamic UPI QR active")).toBeVisible();
  await page.getByRole("button", { name: "Save settings" }).click();
  await expect(page.getByText("My Kirana").first()).toBeVisible();
});

test("UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "UPI", exact: true }).click();
  await expect(page.getByText(/Add your UPI ID in Store Settings/)).toBeVisible();
  await page.keyboard.press("Escape");

  // Configure UPI ID via Store Settings.
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await page.getByLabel(/UPI ID/).fill("shop@okicici");
  await page.getByRole("button", { name: "Save settings" }).click();

  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "UPI", exact: true }).click();
  await expect(page.locator('[alt="UPI QR code"]')).toBeVisible();
  await expect(page.getByText(/upi:\/\/pay\?pa=shop%40okicici/)).toBeVisible();
  await expect(page.getByText(/am=28\.00/)).toBeVisible();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(new RegExp(`Invoice ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`))).toBeVisible();
});

test("WhatsApp PNG receipt: download + wa.me popup, New Bill resets", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();

  const downloadPromise = page.waitForEvent("download");
  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "Share on WhatsApp" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe(`receipt-${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1).replace(/\//g, "_")}.png`);
  const popup = await popupPromise;
  // wa.me redirects to api.whatsapp.com/send in the popup.
  expect(popup.url()).toMatch(/wa\.me|whatsapp\.com/);
  expect(decodeURIComponent(popup.url()).replace(/\+/g, " ")).toContain("Tata Salt 1kg");
  await expect(page.locator('[alt="Receipt PNG"]')).toBeVisible();

  await page.getByRole("button", { name: "New Bill" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toHaveCount(0);
});

test("batch QR scan via bill search adds the batch product", async ({ page }) => {
  await page.getByLabel(/Search products/).fill("SKU-002-B01");
  await page.getByRole("button", { name: "Scan barcode" }).click();
  await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
});

test("stock: product photo upload via canvas, details shows batches + QR label", async ({ page }) => {
  await page.goto("/inventory");
  await page.getByRole("button", { name: "Add product" }).click();
  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=",
    "base64",
  );
  await page.locator('input[type="file"]').first().setInputFiles({
    name: "photo.png", mimeType: "image/png", buffer: png,
  });
  await expect(page.locator('[alt="Product photo preview"]')).toBeVisible();
  await page.getByLabel(/Product name/).fill("Photo Widget");
  await page.getByLabel(/Selling price/).fill("10");
  await page.getByLabel(/MRP/).fill("12");
  await page.getByLabel(/Cost/).fill("6");
  await page.getByLabel(/Stock qty/).fill("5");
  await page.getByLabel(/Low threshold/).fill("1");
  await page.getByRole("button", { name: "Save product" }).click();
  await expect(page.getByText(/Photo Widget/).first()).toBeVisible();

  await page.getByRole("button", { name: "Details Photo Widget" }).click();
  await expect(page.locator('[alt="Photo Widget photo"]')).toBeVisible();
  await expect(page.getByText(/PW-0026-B01|0026-B01/).first()).toBeVisible();
  await page.getByRole("button", { name: /^QR Label/ }).click();
  await expect(page.locator('[alt^="QR code for"]')).toBeVisible();
  await page.getByRole("button", { name: /Batch QR/ }).first().click();
  await expect(page.getByText(/-B01$/).first()).toBeVisible();
});

test("stock: bulk JSON import with live validation and atomic row errors", async ({ page }) => {
  await page.goto("/inventory");
  await page.getByRole("button", { name: "Import JSON" }).click();
  await expect(page.getByRole("heading", { name: "Import JSON" })).toBeVisible();
  await page.getByRole("button", { name: "Copy AI Prompt" }).click();
  const payload = JSON.stringify([
    {
      name: "Imported Atta 5kg", sellingPriceRupees: 240, costPriceRupees: 200,
      stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "IMP-UI-001",
    },
    {
      name: "", sellingPriceRupees: -5, costPriceRupees: 10,
      stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null,
    },
  ]);
  await page.getByLabel(/Products JSON/).fill(payload);
  await expect(page.getByText("Valid").first()).toBeVisible();
  await expect(page.getByText(/name is required/)).toBeVisible();
  await page.getByRole("button", { name: "Import 1 Valid Items" }).click();
  await expect(page.getByText(/Imported 1 Valid Items, 1 row errors/).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByLabel(/Search inventory/).fill("Imported Atta");
  await expect(page.getByText(/Imported Atta 5kg/).first()).toBeVisible();
});
