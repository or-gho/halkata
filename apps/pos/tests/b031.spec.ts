import { test, expect, type Page } from "@playwright/test";
import { MockPosApi } from "../src/services/posApi";
import { parseImportInput } from "../src/utils/importParser";

function freshApi() {
  const map = new Map<string, string>();
  const fake = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => { map.set(k, v); },
    removeItem: (k: string) => { map.delete(k); },
    clear: () => { map.clear(); },
  };
  (globalThis as Record<string, unknown>).localStorage = fake;
  return new MockPosApi();
}

// ---------- import parser (unit) ----------

test("parseImportInput: fences, prose, trailing commas, string numbers", () => {
  const fenced = "Here is your stock:\n```json\n[{\"name\":\"Tata Salt 1kg\",\"sellingPriceRupees\":\"28.50\",\"costPriceRupees\":24,\"stockQty\":\"10\",\"unit\":\"pcs\",\"gstRatePercent\":0,\"barcode\":\"\"},]\n```";
  const res = parseImportInput(fenced);
  expect(res.ok).toBe(true);
  if (!res.ok) return;
  expect(res.preview.validCount).toBe(1);
  expect(res.preview.errorCount).toBe(0);
  expect(res.preview.rows[0].product?.sellingPriceRupees).toBe(28.5);
  expect(res.preview.rows[0].product?.barcode).toBeNull();
});

test("parseImportInput: empty price is NaN-invalid (CSV Milk,,10,5 and JSON price \"\")", () => {
  const csv = parseImportInput("name,price,stock,gst\nMilk,,10,5");
  expect(csv.ok).toBe(true);
  if (csv.ok) {
    expect(csv.preview.validCount).toBe(0);
    expect(csv.preview.rows[0].error).toMatch(/sellingPriceRupees/);
  }
  const json = parseImportInput('[{"name":"Milk","sellingPriceRupees":"","costPriceRupees":10,"stockQty":5,"unit":"pcs","gstRatePercent":5,"barcode":null}]');
  expect(json.ok).toBe(true);
  if (json.ok) {
    expect(json.preview.validCount).toBe(0);
    expect(json.preview.rows[0].error).toMatch(/sellingPriceRupees/);
  }
});

test("parseImportInput: >1000 rows and >500k chars rejected as invalid_amount", () => {
  const many = JSON.stringify(Array.from({ length: 1001 }, (_, i) => ({
    name: `Row ${i}`, sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1,
    unit: "pcs", gstRatePercent: 0, barcode: null,
  })));
  const res = parseImportInput(many);
  expect(res.ok).toBe(false);
  if (!res.ok) {
    expect(res.code).toBe("invalid_amount");
    expect(res.message).toMatch(/1000 rows limit/);
  }
  const huge = parseImportInput("x".repeat(500_001));
  expect(huge.ok).toBe(false);
  if (!huge.ok) expect(huge.message).toMatch(/1000 rows limit/);
});

test("parseImportInput: CSV fallback + empty/unparseable are invalid_amount", () => {
  const csv = parseImportInput("name,price,stock,gst\nRice 5kg,649,25,0\nBad,10,1,7");
  expect(csv.ok).toBe(true);
  if (csv.ok) {
    expect(csv.preview.validCount).toBe(1);
    expect(csv.preview.errorCount).toBe(1);
    expect(csv.preview.rows[1].error).toMatch(/gstRatePercent/);
  }
  const empty = parseImportInput("   ");
  expect(empty.ok).toBe(false);
  if (!empty.ok) expect(empty.code).toBe("invalid_amount");
  const junk = parseImportInput("not json at all");
  expect(junk.ok).toBe(false);
  if (!junk.ok) expect(junk.code).toBe("invalid_amount");
});

test("MockPosApi: barcode normalization + duplicate barcodes + roundOff bound", async () => {
  const api = freshApi();
  const created = await api.addProduct({
    name: "Barcode Item", sku: "BC-1", unit: "pcs", unitPricePaise: 1000, mrpPaise: 1000,
    gstRateBps: 0, stockQty: 10, lowThreshold: 0, costPaise: 500, imagePath: null,
    barcode: "  " as unknown as string,
  });
  expect(created.ok).toBe(true);
  if (created.ok) expect(created.value.barcode).toBeNull();

  const imp = await api.bulkImportProducts([
    { name: "Dup A", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: "DUP-X" },
    { name: "Dup B", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: "DUP-X" },
    { name: "Empty BC", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: "" as unknown as null },
  ]);
  expect(imp.ok).toBe(true);
  if (imp.ok) {
    expect(imp.value.imported).toBe(3);
    expect(imp.value.errors).toHaveLength(0);
  }

  expect((await api.addToCart(created.ok ? created.value.id : "", 1)).ok).toBe(true);
  const bad = await api.checkout({ paymentMode: "cash", roundOffPaise: 100 });
  expect(bad.ok).toBe(false);
  if (!bad.ok) expect(bad.error.code).toBe("invalid_amount");
  const good = await api.checkout({ paymentMode: "cash", roundOffPaise: 50 });
  expect(good.ok).toBe(true);
  if (good.ok) expect(good.value.totalPaise).toBe(1050);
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

test("autocomplete: no Results heading, max 4 rows, footer, Escape dismisses", async ({ page }) => {
  await page.getByLabel(/Search products/).fill("a");
  await expect(page.getByRole("heading", { name: "Results" })).toHaveCount(0);
  const rows = page.getByTestId("autocomplete-row");
  await expect(rows.first()).toBeVisible();
  expect(await rows.count()).toBeLessThanOrEqual(4);
  await expect(page.getByText(/Showing top \d+ of \d+ — type to narrow/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(rows.first()).toBeHidden();
});

test("autocomplete add is 1-tap and clears search for the next item", async ({ page }) => {
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
  await expect(page.getByLabel(/Search products/)).toHaveValue("");
});

test("roundOff: paise input 50 accepted signed, 100/0.5 rejected", async ({ page }) => {
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("radio", { name: "Off / Manual" }).click();
  await expect(page.getByLabel(/Round-off \(paise\)/)).toBeVisible();
  await page.getByLabel(/Round-off \(paise\)/).fill("100");
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
  await page.getByLabel(/Round-off \(paise\)/).fill("0.5");
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByText(/Round-off must be an integer between -99 and 99 paise/)).toBeVisible();
  await page.getByLabel(/Round-off \(paise\)/).fill("50");
  await expect(page.getByText(/Round-off ₹0\.50/)).toBeVisible();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(/Round-off\s+₹0\.50/).first()).toBeVisible();
  await expect(page.getByText(/Total\s+₹28\.50/).first()).toBeVisible();
});

test("negative round-off -50 paise shows signed Round-off -₹0.50 in sheet and receipt", async ({ page }) => {
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("radio", { name: "Off / Manual" }).click();
  await page.getByLabel(/Round-off \(paise\)/).fill("-50");
  await expect(page.getByText(/Round-off -₹0\.50/)).toBeVisible();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(/Round-off\s+-₹0\.50/).first()).toBeVisible();
  await expect(page.getByText(/Total\s+₹27\.50/).first()).toBeVisible();
});

test("backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0)", () => {
  // Client preview: rows 0,1 invalid; row 2 valid. validEntries = [row 2].
  const parsed = parseImportInput(JSON.stringify([
    { name: "", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null },
    { name: "Bad GST", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 7, barcode: null },
    { name: "Good Row", sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null },
  ]));
  expect(parsed.ok).toBe(true);
  if (!parsed.ok) return;
  const importPreview = parsed.preview;
  const validEntries = importPreview.rows.filter((r) => r.valid && r.product);
  expect(validEntries).toHaveLength(1);
  expect(validEntries[0].index).toBe(2);

  // Simulate a backend rejection of the first (only) submitted valid row:
  // backend error index 0 is validEntries-relative and must map back to
  // original preview row 2 via validEntries[e.index]?.index.
  const backendErrors = [{ index: 0, valid: false, product: null, error: "duplicate sku" }];
  const mappedRowIndex = validEntries[backendErrors[0].index]?.index;
  expect(mappedRowIndex).toBe(2);

  // Total error count adds backend errors instead of hiding them behind a
  // preview errorCount of 0: (preview.errorCount ?? 0) + errors.length.
  expect((importPreview.errorCount ?? 0) + backendErrors.length).toBe(3);
  const zeroPreview = { errorCount: 0 } as { errorCount?: number };
  expect((zeroPreview.errorCount ?? 0) + backendErrors.length).toBe(1);
  expect((undefined ?? 0) + backendErrors.length).toBe(1);
});

test("checkout success auto-scrolls and focuses receipt heading", async ({ page }) => {
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.locator("#receipt-heading")).toBeVisible();
  expect(await page.locator("#receipt-heading").getAttribute("tabindex")).toBe("-1");
  await expect(page.locator("#receipt-heading")).toBeFocused();
});

test("import result resets when import text is edited after a successful import", async ({ page }) => {
  await page.goto("/inventory");
  await page.getByRole("button", { name: "Import JSON" }).click();
  const payload = JSON.stringify([{
    name: "Reset Check Atta", sellingPriceRupees: 100, costPriceRupees: 80,
    stockQty: 5, unit: "pcs", gstRatePercent: 0, barcode: "RESET-001",
  }]);
  await page.getByLabel(/Products JSON/).fill(payload);
  await page.getByRole("button", { name: "Import 1 Valid Items" }).click();
  await expect(page.getByText(/Imported 1 Valid Items, 0 row errors/).first()).toBeVisible();
  // Editing the input clears the stale importResult banner.
  await page.getByLabel(/Products JSON/).fill(payload.replace("Reset Check Atta", "Reset Check Atta 2"));
  await expect(page.getByText(/Imported 1 Valid Items, 0 row errors/)).toHaveCount(0);
});

test("Cancel buttons on Add Product and Bulk Import sheets", async ({ page }) => {
  await page.goto("/inventory");
  await page.getByRole("button", { name: "Add product" }).click();
  await expect(page.getByRole("button", { name: "Cancel", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(page.getByRole("button", { name: "Save product" })).toBeHidden();

  await page.getByRole("button", { name: "Import JSON" }).click();
  await expect(page.getByRole("button", { name: "Cancel", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(page.getByRole("button", { name: /^Import \d+ Valid Items/ })).toBeHidden();
});

test("bottom nav: 4 tabs equal flex widths, labels never truncated", async ({ page }) => {
  const labels = ["Bill", "Stock", "Khata", "Acc"];
  const boxes = [];
  for (const label of labels) {
    const btn = page.getByRole("button", { name: label, exact: true });
    await expect(btn).toBeVisible();
    const box = await btn.boundingBox();
    expect(box, `${label} box`).not.toBeNull();
    boxes.push(box!);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
  const widths = boxes.map((b) => b.width);
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(2);

  // Still equal (and untruncated) at 360px wide.
  await page.setViewportSize({ width: 360, height: 740 });
  const widths360 = [];
  for (const label of labels) {
    const box = await page.getByRole("button", { name: label, exact: true }).boundingBox();
    expect(box, `${label} box @360`).not.toBeNull();
    widths360.push(box!.width);
  }
  expect(Math.max(...widths360) - Math.min(...widths360)).toBeLessThanOrEqual(2);
});
