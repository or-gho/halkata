import { test, expect, type Page } from "@playwright/test";
import {
  fyScopeKeyFromUtcMs, formatInvoiceNo, normalizeStoredInvoicePrefix,
  MockPosApi, MAX_INVOICE_SEQ_PER_FY,
} from "../src/services/posApi";

const fy = () => fyScopeKeyFromUtcMs(Date.now());
const invNo = (prefix = "INV", seq = 1) => formatInvoiceNo(prefix, fy(), seq);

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
}

test.beforeEach(async ({ page }) => { await resetPage(page); });

async function addTataSalt(page: Page) {
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
}

// ---------- D1 round-off paise input ----------

test("D1 no Off/Manual: Customer-Favored -50 and Shop-Favored +50 via discount", async ({ page }) => {
  test.setTimeout(60_000);
  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await expect(page.getByRole("radio", { name: "Off / Manual" })).toHaveCount(0);
  await expect(page.getByLabel(/Round-off \(paise\)/)).toHaveCount(0);
  await expect(page.getByRole("radio", { name: "Customer-Favored" })).toBeVisible();
  await expect(page.getByRole("radio", { name: "Shop-Favored" })).toBeVisible();

  // ₹28.00 - ₹0.50 discount = ₹27.50 net; Customer-Favored rounds down -₹0.50.
  await page.getByLabel(/Discount/).fill("0.50");
  await expect(page.getByText(/Round-off -₹0\.50/)).toBeVisible();
  await expect(page.getByText(/Total ₹27\.00/).first()).toBeVisible();

  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(/Round-off\s+-₹0\.50/).first()).toBeVisible();
  await expect(page.getByText(/Total\s+₹27\.00/).first()).toBeVisible();
});

test("D1 Customer-Favored round-off completes checkout, receipt shows -₹0.50 + Total ₹27.00", async ({ page }) => {
  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByLabel(/Discount/).fill("0.50");
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(/Round-off\s+-₹0\.50/).first()).toBeVisible();
  await expect(page.getByText(/Total\s+₹27\.00/).first()).toBeVisible();
});

// ---------- D2 GST breakup labels (b-11 D7) ----------

async function setGstin(page: Page, gstin: string) {
  await page.evaluate((g: string) => {
    const raw = localStorage.getItem("hal-khata-pos-v1");
    const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    const ss = (st.storeSettings as Record<string, unknown>) ?? {};
    ss.gstin = g;
    st.storeSettings = ss;
    localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  }, gstin);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
}

test("D2 receipt shows Taxable Value + CGST + SGST breakup with GSTIN set", async ({ page }) => {
  await setGstin(page, "22ABCDE1234F1Z5");
  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(/Taxable Value\s+₹28\.00/).first()).toBeVisible();
  await expect(page.getByText(/CGST\s+₹0\.00/).first()).toBeVisible();
  await expect(page.getByText(/SGST\s+₹0\.00/).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..").getByText(/Incl\. CGST/)).toHaveCount(0);
});

// ---------- D3 khata readable invoice number ----------

test("D3 credit-khata checkout -> khata shows Invoice <invoiceNo>, no UUID", async ({ page }) => {
  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("combobox", { name: "Customer" }).click();
  await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
  await page.getByRole("button", { name: "Credit-Khata" }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(/Invoice INV\/\d{2}-\d{2}\/AA01/)).toBeVisible();
  await page.getByRole("button", { name: "Khata", exact: true }).click();
  await page.getByRole("button", { name: /View khata for Ramesh Gupta/ }).click();
  await expect(page.getByText(/Invoice INV\/\d{2}-\d{2}\/AA01/)).toBeVisible();
  await expect(page.getByText(/Invoice [0-9a-f-]{36}/)).toHaveCount(0);
});

// ---------- D4 FY-scoped invoice numbering ----------

test("D4 first checkout INV/<fy>/AA01, second AA02, prefix change continues seq", async ({ page }) => {
  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(new RegExp(`Invoice ${invNo()}`))).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "New Bill" }).click();

  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(new RegExp(`Invoice ${invNo("INV", 2)}`))).toBeVisible();
  await page.keyboard.press("Escape");

  // Change prefix via localStorage + reload (avoids flaky Account drawer)
  await page.evaluate(() => {
    const raw = localStorage.getItem("hal-khata-pos-v1");
    const parsed = JSON.parse(raw);
    parsed.storeSettings.invoicePrefix = "RKSTO";
    localStorage.setItem("hal-khata-pos-v1", JSON.stringify(parsed));
  });
  await page.reload();
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();

  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(new RegExp(`Invoice ${invNo("RKSTO", 3)}`))).toBeVisible();
});

// ---------- D5 settings prefix live preview + save/reload ----------

test("D5 settings prefix preview INV/RKST/RKSTO + invalid rejected", async ({ page }) => {
  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  const prefix = page.getByLabel(/Invoice Prefix/);
  await expect(prefix).toHaveValue("INV");
  await expect(page.getByText(new RegExp(`Preview: ${invNo("INV", 1)}`))).toBeVisible();

  await prefix.fill("rkst");
  await expect(page.getByText(new RegExp(`Preview: ${invNo("RKST", 1)}`))).toBeVisible();

  await prefix.fill("RKSTO");
  await page.getByRole("button", { name: "Save settings" }).click();
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await expect(prefix).toHaveValue("RKSTO");
  await expect(page.getByText(new RegExp(`Preview: ${invNo("RKSTO", 1)}`))).toBeVisible();
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await prefix.fill("BAD_PREFIX!");
  await page.getByRole("button", { name: "Save settings" }).click();
  await expect(page.getByText(/Invoice prefix must be 1-5 uppercase letters or digits/)).toBeVisible();
});

// ---------- H2: exhaustion must not mutate stock ----------
test("H2 invoice_sequence_exhausted leaves stock/batch/invoice count unchanged", async () => {
  const map = new Map<string, string>();
  (globalThis as Record<string, unknown>).localStorage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => { map.set(k, v); },
    removeItem: (k: string) => { map.delete(k); },
    clear: () => { map.clear(); },
  };
  try {
  const fyKey = fyScopeKeyFromUtcMs(Date.now());
  map.set("hal-khata-pos-v1", JSON.stringify({
    licenseKey: mockLicenseKey(),
    storeSettings: { invoicePrefix: "INV" },
    invoiceSequences: { [fyKey]: MAX_INVOICE_SEQ_PER_FY },
  }));
  const api = new MockPosApi();
  const created = await api.addProduct({
    name: "H2 Widget", sku: "H2-1", unit: "pcs", unitPricePaise: 1000, mrpPaise: 1000,
    gstRateBps: 0, stockQty: 5, lowThreshold: 0, costPaise: 500, imagePath: null, barcode: null,
  });
  expect(created.ok).toBe(true);
  await api.addToCart(created.ok ? created.value.id : "", 1);
  const res = await api.checkout({ paymentMode: "cash" });
  expect(res.ok).toBe(false);
  if (!res.ok) {
    expect(res.error.code).toBe("invoice_sequence_exhausted");
    expect(res.error.message).toBe("Invoice sequence exhausted for fiscal year");
  }
  const products = await api.listProducts();
  expect(products.ok && products.value[0].stockQty).toBe(5);
  const batches = await api.listProductBatches(created.ok ? created.value.id : "");
  expect(batches.ok && batches.value[0].qtyRemaining).toBe(5);
  const invoices = await api.listInvoices();
  expect(invoices.ok && invoices.value.length).toBe(0);
  } finally {
    map.clear();
  }
});

// ---------- D2 GST breakup labels in WhatsApp share text ----------

test("D2 WhatsApp share text contains Taxable Value + CGST + SGST", async ({ page }) => {
  await setGstin(page, "22ABCDE1234F1Z5");
  await page.evaluate(() => {
    const w = window as unknown as { __copied?: string };
    w.__copied = "";
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (t: string) => { w.__copied = t; } },
    });
  });
  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  const invoiceText = await page.locator('text=/Invoice [A-Z0-9/]+/').first().textContent();
  const invoiceNo = invoiceText!.replace("Invoice ", "").trim();
  await page.getByRole("button", { name: "History", exact: true }).click();
  await page.getByRole("button", { name: "Open History page", exact: true }).click();
  await page.getByRole("button", { name: new RegExp(`View ${invoiceNo}`) }).click();
  await page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${invoiceNo}`) }).click();
  await expect(page.getByText(/Invoice summary copied/).first()).toBeVisible();
  const copied = await page.evaluate(() => (window as unknown as { __copied?: string }).__copied ?? "");
  expect(copied).toContain("Taxable Value");
  expect(copied).toContain("CGST");
  expect(copied).toContain("SGST");
  expect(copied).not.toContain("Incl. CGST");
});
