import { test, expect, type Page } from "@playwright/test";
import { MockPosApi, fyScopeKeyFromUtcMs, formatInvoiceNo } from "../src/services/posApi";

function seedValidLicense(map: Map<string, string>) {
  new MockPosApi();
  const st = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
  st.licenseKey = mockLicenseKey();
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
  return new MockPosApi();
}

async function priced(api: MockPosApi, price = 1050) {
  const r = await api.addProduct({
    name: "B05 Widget 100g", sku: "", unit: "pcs", unitPricePaise: price, mrpPaise: price,
    gstRateBps: 0, stockQty: 100, lowThreshold: 1, costPaise: 500, imagePath: null, barcode: null,
  });
  if (!r.ok) throw new Error(r.error.message);
  return r.value;
}

test("b05 Mock: round-off modes customer/shop/off + settings persistence + invalid mode", async () => {
  const api = freshApi();
  const settings0 = await api.getStoreSettings();
  expect(settings0.ok && settings0.value.roundOffMode).toBe("customer");
  const p = await priced(api);

  await api.addToCart(p.id, 1);
  const cust = await api.checkout({ paymentMode: "cash", roundOffMode: "customer" });
  expect(cust.ok && cust.value.totalPaise).toBe(1000);
  expect(cust.ok && cust.value.roundOffPaise).toBe(-50);

  await api.addToCart(p.id, 1);
  const shop = await api.checkout({ paymentMode: "cash", roundOffMode: "shop" });
  expect(shop.ok && shop.value.totalPaise).toBe(1100);

  await api.addToCart(p.id, 1);
  const off = await api.checkout({ paymentMode: "cash", roundOffMode: "off", roundOffPaise: 20 });
  expect(off.ok && off.value.totalPaise).toBe(1070);

  const upd = await api.updateStoreSettings({ roundOffMode: "shop" });
  expect(upd.ok && upd.value.roundOffMode).toBe("shop");
  await api.addToCart(p.id, 1);
  const persisted = await api.checkout({ paymentMode: "cash" });
  expect(persisted.ok && persisted.value.totalPaise).toBe(1100);

  const bad = await api.updateStoreSettings({ roundOffMode: "bogus" as never });
  expect(bad.ok).toBe(false);
  if (!bad.ok) expect(bad.error.code).toBe("invalid_amount");
});

test("b05 Mock: backup/preview/restore, GST+Khata reports, insights summary, Google Drive", async () => {
  const api = freshApi();
  const p = await priced(api, 2800);
  await api.addToCart(p.id, 1);
  const inv = await api.checkout({ paymentMode: "cash", discountPaise: 300, roundOffMode: "off", roundOffPaise: 0 });
  expect(inv.ok).toBe(true);

  const summary = await api.getInsightsSummary();
  expect(summary.ok).toBe(true);
  if (summary.ok) {
    expect(summary.value.expected_revenue_paise).toBe(2800);
    expect(summary.value.collected_revenue_paise).toBe(2500);
    expect(summary.value.total_discount_paise).toBe(300);
    expect(summary.value.net_margin_after_discount_paise).toBeGreaterThan(0);
  }

  const backup = await api.exportBackupFile();
  expect(backup.ok).toBe(true);
  if (!backup.ok) return;
  expect(backup.value.fileName).toContain("hal-khata-backup-");
  expect(backup.value.sha256.length).toBeGreaterThan(0);
  const preview = await api.previewBackupFile(backup.value.path);
  expect(preview.ok && preview.value.valid && preview.value.invoice_count).toBe(1);
  const badPreview = await api.previewBackupFile("/nope/corrupt.halkhata.gz");
  expect(badPreview.ok).toBe(false);
  await priced(api, 9900);
  const restored = await api.restoreBackupFile(backup.value.path);
  expect(restored.ok && restored.value.restored).toBe(true);
  const products = await api.listProducts();
  expect(products.ok && products.value.some((x) => x.unitPricePaise === 9900)).toBe(false);

  const badMonth = await api.exportGstReportCsv("2026-13");
  expect(badMonth.ok).toBe(false);
  const ym = new Date().toISOString().slice(0, 7);
  const gst = await api.exportGstReportCsv(ym);
  expect(gst.ok && gst.value.record_count).toBe(1);
  const ghost = await api.exportKhataStatementCsv("ghost-b05");
  expect(ghost.ok).toBe(false);
  if (!ghost.ok) expect(ghost.error.code).toBe("not_found");
  const khata = await api.exportKhataStatementCsv();
  expect(khata.ok && khata.value.mimeType).toBe("text/csv");

  const noClient = await api.googleDriveConnect("  ");
  expect(noClient.ok).toBe(false);
  if (!noClient.ok) {
    expect(noClient.error.code).toBe("invalid_amount");
    expect(noClient.error.message).toBe("Google Drive Client ID not configured");
  }
  const notConnected = await api.googleDriveBackupNow();
  expect(notConnected.ok).toBe(false);
  const connected = await api.googleDriveConnect("test-client-id");
  expect(connected.ok && connected.value.connected).toBe(true);
  const driveBackup = await api.googleDriveBackupNow();
  expect(driveBackup.ok).toBe(true);
  const list = await api.googleDriveListBackups();
  expect(list.ok && list.value.length).toBe(1);
  if (driveBackup.ok && list.ok) {
    const restoredDrive = await api.googleDriveRestore(list.value[0].fileId);
    expect(restoredDrive.ok && restoredDrive.value.restored).toBe(true);
  }
  const invoices = await api.listInvoices();
  expect(invoices.ok && invoices.value.length).toBe(1);
});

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

test("b05 UI: History nav, checkout invoice in history, reprint feedback", async ({ page }) => {
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await page.getByRole("button", { name: "History", exact: true }).click();
  await expect(page.getByRole("heading", { name: "History", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Open History page", exact: true }).click();
  await expect(page.getByRole("heading", { name: "History", exact: true })).toBeVisible();
  await expect(page.getByText(new RegExp(formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1))).first()).toBeVisible();
  await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
  await expect(page.getByText(/58mm Thermal Receipt/).first()).toBeVisible();
  await page.getByRole("button", { name: new RegExp(`Reprint Receipt ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
  await expect(page.getByText(/Printer not configured/).first()).toBeVisible();
});

test("b05 UI: cart stock warning badge is non-blocking; fractional kg qty edit", async ({ page }) => {
  // Amul Milk seeded stock 0 (ltr) -> badge, checkout still possible.
  await page.getByLabel(/Search products/).fill("Amul Taaza");
  await page.getByRole("button", { name: "Add Amul Taaza Milk 1ltr" }).click();
  await expect(page.getByText("0 in stock")).toBeVisible();
  await page.goto("/bill");
  // Wheat Flour loose is kg seeded stock 2.
  await page.getByLabel(/Search products/).fill("Wheat Flour");
  await page.getByRole("button", { name: "Add Wheat Flour (loose)" }).click();
  await expect(page.getByText(/1 kg •/).first()).toBeVisible();
  await page.getByRole("button", { name: "Edit quantity of Wheat Flour (loose)" }).click();
  await page.getByLabel(/Quantity/).fill("0.25");
  await page.getByRole("button", { name: "Save quantity" }).click();
  await expect(page.getByText(/0\.25 kg •/).first()).toBeVisible();
});

test("b05 UI: Account flat rows, Drive connect, backup, reports, insights discount card", async ({ page }) => {
  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  // b-10: flat rows + one default-closed accordion for Drive Sync + Offline Backup.
  for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
    await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
  }
  const acc = page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true });
  await acc.click();
  await expect(page.getByText("Google Drive Sync")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Offline Backup", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
  await expect(page.getByText(/Google Drive not connected/).first()).toBeVisible();
  await page.getByLabel(/Google Client ID/).fill("test-client");
  await page.getByRole("button", { name: "Connect Google Drive", exact: true }).click();
  await expect(page.getByText(/Google Account:/)).toBeVisible();
  await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
  await expect(page.getByText(/Google Drive backup created/).first()).toBeVisible();
  await page.getByRole("button", { name: "Export backup", exact: true }).click();
  await expect(page.getByText(/Backup exported:/).first()).toBeVisible();
  await page.getByRole("button", { name: "Restore backup", exact: true }).click();
  await expect(page.getByText(/Backup restored/).first()).toBeVisible();
  await page.getByRole("button", { name: "Open CA Reports", exact: true }).click();
  await page.getByRole("button", { name: "Export GST Report" }).click();
  await expect(page.getByText(/GST report exported:/).first()).toBeVisible();
  await page.getByRole("button", { name: "View Insights", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Insights" }).first()).toBeVisible();
  await expect(page.getByText(/Discount Impact/).first()).toBeVisible();
  await expect(page.getByText(/Expected Revenue/).first()).toBeVisible();
  await expect(page.getByText(/Net Margin After Discounts/).first()).toBeVisible();
});

test("b05 UI: checkout round-off pill switches Customer-Favored default", async ({ page }) => {
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await expect(page.getByRole("radio", { name: "Customer-Favored" })).toBeVisible();
  await expect(page.getByRole("radio", { name: "Shop-Favored" })).toBeVisible();
  await expect(page.getByRole("radio", { name: "Off / Manual" })).toHaveCount(0);
  await expect(page.getByLabel(/Round-off \(paise\)/)).toHaveCount(0);
});

test("b05 UI: History Share on WhatsApp copies invoice summary (mock fallback)", async ({ page }) => {
  await page.evaluate(() => {
    const w = window as unknown as { __copied?: string };
    w.__copied = "";
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (t: string) => { w.__copied = t; } },
    });
  });
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await page.getByRole("button", { name: "History", exact: true }).click();
  await page.getByRole("button", { name: "Open History page", exact: true }).click();
  await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
  await page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
  await expect(page.getByText(/Invoice summary copied/).first()).toBeVisible();
  const copied = await page.evaluate(() => (window as unknown as { __copied?: string }).__copied ?? "");
  expect(copied).toContain(formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1));
});

test("b05 UI: Inventory header and Add/Import buttons not clipped at 360x800", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/inventory");
  await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Main" });
  const navBox = await nav.boundingBox();
  expect(navBox).not.toBeNull();
  for (const name of [/Add product/, /Import JSON/]) {
    const btn = page.getByRole("button", { name }).first();
    await expect(btn).toBeVisible();
    const box = await btn.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y).toBeGreaterThanOrEqual(navBox!.y + navBox!.height - 1);
    expect(box!.y + box!.height).toBeLessThanOrEqual(800);
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  }
  const headingBox = await page.getByRole("heading", { name: "Inventory" }).boundingBox();
  expect(headingBox).not.toBeNull();
  expect(headingBox!.y).toBeGreaterThanOrEqual(navBox!.y + navBox!.height - 1);
});

test("b05 UI: Khata customer names not truncated at 360x800", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/customers");
  await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
  const untruncated = await page.evaluate(() => {
    const results: Array<{ text: string; scrollWidth: number; clientWidth: number }> = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const text = (node.textContent ?? "").trim();
      if (["Ramesh Gupta", "Sunita Devi", "Imran Sheikh", "Priya Nair", "Arjun Patel"].includes(text)) {
        const el = node.parentElement as HTMLElement;
        results.push({ text, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth });
      }
    }
    return results;
  });
  expect(untruncated.length).toBeGreaterThanOrEqual(3);
  for (const r of untruncated) {
    expect(r.scrollWidth, `${r.text} scrollWidth<=clientWidth`).toBeLessThanOrEqual(Math.max(r.clientWidth, 1) + 1);
  }
  await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toBeVisible();
  await expect(page.getByRole("button", { name: "View khata for Ramesh Gupta" })).toBeVisible();
});
