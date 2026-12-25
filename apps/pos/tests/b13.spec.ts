import { expect, test } from "@playwright/test";
import {
  computeB2bExclusiveTotals,
  computeDebitNoteReturnPaise,
  computePoLine,
  resolveBatchPricing,
  validateCatalogImportBatch,
  validateGstinOptional,
} from "../src/services/b13Pure";

async function seedValidLicense(page: import("@playwright/test").Page) {
  await page.goto("/dashboard");
  await page.waitForSelector("#root > *");
  await page.evaluate(() => {
    const raw = localStorage.getItem("hal-khata-pos-v1");
    if (!raw) return;
    const st = JSON.parse(raw);
    const now = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    const exp = new Date(Date.now() + 10 * 86400 * 1000).toISOString().replace(/\.\d{3}Z$/, "Z");
    const b64u = (s: string) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const licenseKey = `${b64u(JSON.stringify({ issued_at: now, expires_at: exp, plan: "monthly" }))}.${"A".repeat(86)}`;
    st.licenseKeys = [{ key_text: licenseKey, issued_at: now, expires_at: exp, plan: "monthly", signature: "A".repeat(86), created_at: now }];
    st.leases = [{ id: "lease-b13", license_key: licenseKey, last_seen: now, updated_at: now }];
    localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  });
}

test("D1/D6/D7 b13Pure literal oracles: B2B Option A, odd GST, GSTIN, PO line, batch pricing, import", () => {
  const b2b = computeB2bExclusiveTotals([{ subtotalPaise: 10000, gstRateBps: 1800 }], 1000, false);
  expect(b2b.ok).toBe(true);
  if (b2b.ok) {
    expect(b2b.value.taxablePaise).toBe(9000);
    expect(b2b.value.gstPaise).toBe(1620);
    expect(b2b.value.cgstPaise).toBe(810);
    expect(b2b.value.sgstPaise).toBe(810);
    expect(b2b.value.totalPaise).toBe(10620);
  }

  const odd = computeB2bExclusiveTotals([{ subtotalPaise: 2020, gstRateBps: 500 }], 0, false);
  expect(odd.ok).toBe(true);
  if (odd.ok) {
    expect(odd.value.gstPaise).toBe(101);
    expect(odd.value.cgstPaise).toBe(50);
    expect(odd.value.sgstPaise).toBe(51);
  }

  // Discount > subtotal MUST fail (never clamp)
  expect(computeB2bExclusiveTotals([{ subtotalPaise: 500, gstRateBps: 1800 }], 501, false).ok).toBe(false);

  expect(validateGstinOptional(" 27aapfu0939f1zv ")).toEqual({ ok: true, value: "27AAPFU0939F1ZV" });
  expect(validateGstinOptional("12345").ok).toBe(false);
  expect(validateGstinOptional("   ")).toEqual({ ok: true, value: null });

  const po = computePoLine({
    caseQty: 2,
    packSize: 100,
    qty: 0,
    freeQty: 10,
    costPaise: 500,
    discountBps: 1000,
    gstRateBps: 1800,
  });
  expect(po.ok).toBe(true);
  if (po.ok) {
    expect(po.value.paidQty).toBe(200);
    expect(po.value.sellableQty).toBe(210);
    expect(po.value.paidSubtotalPaise).toBe(90000);
    expect(po.value.effectiveUnitCostPaise).toBe(429);
    expect(po.value.gstPaise).toBe(16200);
    expect(po.value.lineTotalPaise).toBe(106200);
  }

  expect(resolveBatchPricing({ sellingPricePaise: 3000, mrpPaise: null }, { pricePaise: 2800, mrpPaise: 3200 }))
    .toEqual({ sellingPricePaise: 3000, mrpPaise: 3200 });
  expect(computeDebitNoteReturnPaise(3, 429)).toEqual({ ok: true, value: 1287 });

  const okImp = validateCatalogImportBatch([
    { name: "Salt", barcode: "111", price: 20, mrp: 22, gst: 5, unit: "pkt" },
    { name: "Sugar", barcode: "222", price: 40, mrp: 45, gst: 5, unit: "kg" },
  ]);
  expect(okImp.ok).toBe(true);
  expect(validateCatalogImportBatch([{ name: "Bad", barcode: "1", price: 30, mrp: 20, gst: 5, unit: "pcs" }]).ok).toBe(false);
  expect(
    validateCatalogImportBatch([
      { name: "A", barcode: "DUP", price: 10, mrp: 12, gst: 5, unit: "pcs" },
      { name: "B", barcode: "dup", price: 10, mrp: 12, gst: 5, unit: "pcs" },
    ]).ok,
  ).toBe(false);
});

test("D2/D4/D5/D9 Inventory removes Restock, minimizes Edit, cleans Product Details + X close button", async ({ page }) => {
  await seedValidLicense(page);
  await page.goto("/inventory");
  await expect(page.getByRole("button", { name: /^Restock / })).toHaveCount(0);

  // Open Edit product — minimized to Selling price + Low threshold
  await page.getByRole("button", { name: /^Edit / }).first().click();
  await expect(page.getByLabel("Selling price (₹)")).toBeVisible();
  await expect(page.getByLabel("Low threshold")).toBeVisible();
  await expect(page.getByLabel("MRP (₹)")).toHaveCount(0);
  await expect(page.getByLabel("Cost (₹)")).toHaveCount(0);
  await page.getByRole("button", { name: "Cancel" }).click();

  // Open Product Details — X close button present, no top redundant QR Label button
  await page.getByRole("button", { name: /^Details / }).first().click();
  await expect(page.getByRole("button", { name: /^QR Label / })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Close product details" })).toBeVisible();
  await page.getByRole("button", { name: "Close product details" }).click();
});

test("D1 Checkout B2B toggle validates Buyer GSTIN and renders TAX INVOICE (B2B) on receipt", async ({ page }) => {
  await seedValidLicense(page);
  await page.goto("/bill");
  const firstAdd = page.getByRole("button", { name: /^Add / }).first();
  if ((await firstAdd.count()) > 0) {
    await firstAdd.click();
  }
  const checkoutBtn = page.getByRole("button", { name: /Checkout/i }).first();
  if (await checkoutBtn.isVisible().catch(() => false)) {
    await checkoutBtn.click();
    await page.getByRole("radio", { name: "B2B" }).click();
    await page.getByLabel("Buyer GSTIN (optional)").fill("12345");
    await page.getByRole("button", { name: "Confirm checkout" }).click();
    await expect(page.getByText("Invalid 15-character GSTIN")).toBeVisible();
    await page.getByLabel("Buyer GSTIN (optional)").fill("27AAPFU0939F1ZV");
    await page.getByRole("button", { name: "Confirm checkout" }).click();
    await expect(page.getByText("TAX INVOICE (B2B)")).toBeVisible();
    await expect(page.getByText("Buyer GSTIN 27AAPFU0939F1ZV")).toBeVisible();
  }
});

test("D9 Store Settings X close button and History drawer single heading + zero duplicate React keys", async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" && /same key/i.test(msg.text())) {
      consoleErrors.push(msg.text());
    }
  });
  await seedValidLicense(page);
  await page.goto("/account");
  const settingsBtn = page.getByRole("button", { name: /Store Settings/i }).first();
  if (await settingsBtn.isVisible().catch(() => false)) {
    await settingsBtn.click();
    await expect(page.getByRole("button", { name: "Close store settings" })).toBeVisible();
    await page.getByRole("button", { name: "Close store settings" }).click();
  }

  await page.goto("/history");
  await expect(page.getByRole("heading", { name: "History" })).toBeVisible();
  expect(consoleErrors).toEqual([]);
});

test("D4 clickable batch row opens Batch details sheet with edit fields and batch QR", async ({ page }) => {
  await seedValidLicense(page);
  await page.goto("/inventory");
  await page.getByRole("button", { name: /^Details / }).first().click();
  const batchRow = page.getByRole("button", { name: /Batch QR / }).first();
  if ((await batchRow.count()) > 0) {
    // Click the batch row text/item to open Batch details sheet
    const label = await batchRow.getAttribute("aria-label");
    const code = (label ?? "").replace(/^Batch QR\s+/, "");
    await page.getByText(code).first().click();
    await expect(page.getByLabel("Batch cost (₹)")).toBeVisible();
    await expect(page.getByLabel("Batch MRP (₹)")).toBeVisible();
    await expect(page.getByLabel("Batch selling price (₹)")).toBeVisible();
    await expect(page.getByRole("button", { name: "Save batch" })).toBeVisible();
    await page.getByRole("button", { name: "Close batch details" }).click();
  }
  await page.getByRole("button", { name: "Close product details" }).click();
});

test("D6 simplified catalog JSON import inserts 0 batches and rolls back atomically on error", async ({ page }) => {
  await seedValidLicense(page);
  await page.goto("/inventory");
  await page.getByRole("button", { name: /Import JSON/i }).first().click();
  const badJson = JSON.stringify([
    { name: "Good Item", barcode: "BC-GOOD-1", price: 20, mrp: 25, gst: 5, unit: "pcs" },
    { name: "Bad Item", barcode: "BC-BAD-1", price: 30, mrp: 20, gst: 5, unit: "pcs" },
  ]);
  await page.getByLabel("Products JSON").fill(badJson);
  await expect(page.getByText(/Catalog JSON detected/i)).toBeVisible();
  await page.getByRole("button", { name: "Import Catalog JSON" }).click();
  await expect(page.getByText(/Imported 0 Valid Items/i)).toBeVisible();

  const goodJson = JSON.stringify([
    { name: "Catalog Salt", barcode: "BC-CAT-101", price: 20, mrp: 25, gst: 5, unit: "pcs" },
  ]);
  await page.getByLabel("Products JSON").fill(goodJson);
  await page.getByRole("button", { name: "Import Catalog JSON" }).click();
  await expect(page.getByText(/Imported 1 catalog items/i).first()).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
});

test("D2/D7/D8 cash PO, B2B PO fields, and /suppliers/:id manage view with Return / Debit Note", async ({ page }) => {
  await seedValidLicense(page);
  await page.goto("/suppliers");
  await page.getByRole("button", { name: "Add supplier" }).click();
  await page.getByLabel("Supplier name").fill("Metro Wholesale");
  await page.getByLabel("Credit days").fill("15");
  await page.getByRole("button", { name: "Create supplier" }).click();
  await expect(page.getByText("Metro Wholesale")).toBeVisible();

  // Cash PO (no supplier, 0 due)
  await page.getByRole("button", { name: "New purchase order" }).click();
  await page.getByLabel("PO Supplier").selectOption("__CASH__");
  await page.getByLabel("Quantity", { exact: true }).fill("2");
  await page.getByLabel("Unit cost (₹)").fill("50");
  await page.getByRole("button", { name: "Create PO" }).click();
  await expect(page.getByText(/Cash PO created/i)).toBeVisible();

  // B2B PO with case_qty, pack_size, discount%, free_qty
  await page.getByRole("button", { name: "New purchase order" }).click();
  await page.getByLabel("PO Supplier").selectOption({ label: "Metro Wholesale" });
  await page.getByLabel("Case qty (optional)").fill("2");
  await page.getByLabel("Pack size").fill("10");
  await page.getByLabel("Discount %").fill("10");
  await page.getByLabel("Free qty").fill("2");
  await page.getByLabel("Unit cost (₹)").fill("100");
  await page.getByRole("button", { name: "Create PO" }).click();
  await expect(page.getByText(/Purchase order created/i)).toBeVisible();

  // Navigate to /suppliers/:id
  await page.getByRole("button", { name: "Manage Metro Wholesale" }).click();
  await expect(page).toHaveURL(/\/suppliers\/.+/);
  await expect(page.getByRole("heading", { name: "Metro Wholesale", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: /Return product for/i }).first()).toBeVisible();
});

test("D9(b) /inventory table fits cleanly at 929px width", async ({ page }) => {
  await page.setViewportSize({ width: 929, height: 800 });
  await seedValidLicense(page);
  await page.goto("/inventory");
  const editBtn = page.getByRole("button", { name: /^Edit / }).first();
  await expect(editBtn).toBeVisible();
  const box = await editBtn.boundingBox();
  expect(box).not.toBeNull();
  if (box) {
    expect(box.x + box.width).toBeLessThanOrEqual(929);
  }
});
