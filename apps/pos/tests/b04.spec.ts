import { test, expect, type Page } from "@playwright/test";
import { MockPosApi } from "../src/services/posApi";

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

test("b04 Mock: hardware defaults, validation, printer_not_configured, mock printers", async () => {
  const api = freshApi();
  const settings = await api.getStoreSettings();
  expect(settings.ok).toBe(true);
  if (settings.ok) {
    expect(settings.value.hardware).toEqual({
      printerType: "none", printerName: "", printerAddress: "", paperWidth: 58, autoPrint: false,
    });
  }
  const noPrinter = await api.printTestReceipt();
  expect(noPrinter.ok).toBe(false);
  if (!noPrinter.ok) expect(noPrinter.error.code).toBe("printer_not_configured");

  const badWidth = await api.updateStoreSettings({ hardware: { paperWidth: 99 as never } });
  expect(badWidth.ok).toBe(false);
  if (!badWidth.ok) expect(badWidth.error.code).toBe("invalid_amount");
  const badType = await api.updateStoreSettings({ hardware: { printerType: "wifi" as never } });
  expect(badType.ok).toBe(false);
  if (!badType.ok) expect(badType.error.code).toBe("invalid_amount");

  const printers = await api.listPrinters();
  expect(printers.ok).toBe(true);
  if (printers.ok) {
    expect(printers.value.length).toBe(2);
    expect(printers.value[0].type).toBe("bluetooth");
    expect(printers.value[1].paperWidth).toBe(80);
  }
  const saved = await api.updateStoreSettings({
    hardware: { printerType: "bluetooth", printerName: "RPP02N (Mock)", printerAddress: "00:11:22:33:44:55", paperWidth: 58, autoPrint: true },
  });
  expect(saved.ok).toBe(true);
  if (saved.ok) expect(saved.value.hardware.autoPrint).toBe(true);
  const testPrint = await api.printTestReceipt();
  expect(testPrint.ok).toBe(true);
  if (testPrint.ok) expect(testPrint.value.success).toBe(true);
});

test("b04 Mock: resolveScanCode duplicate barcode -> variant with unit; empty -> not_found error", async () => {
  const api = freshApi();
  const base = {
    sku: "", unit: "pcs" as const, unitPricePaise: 1000, mrpPaise: 1000, gstRateBps: 0 as const,
    stockQty: 5, lowThreshold: 1, costPaise: 500, imagePath: null, barcode: "DUP-B04-1",
  };
  const a = await api.addProduct({ ...base, name: "Dup Cola 250ml" });
  const b = await api.addProduct({ ...base, name: "Dup Cola 750ml", unitPricePaise: 2500, mrpPaise: 2500 });
  expect(a.ok && b.ok).toBe(true);
  const res = await api.resolveScanCode("DUP-B04-1");
  expect(res.ok).toBe(true);
  if (res.ok && res.value.type === "variant") {
    expect(res.value.products).toHaveLength(2);
    expect(res.value.products[0].unit).toBe("pcs");
    expect(res.value.products[0].productName).toBe("Dup Cola 250ml");
    expect(res.value.products[1].unitPricePaise).toBe(2500);
  } else {
    throw new Error(`expected variant, got ${JSON.stringify(res)}`);
  }
  const missing = await api.resolveScanCode("NOPE-B04");
  expect(missing.ok && missing.value).toEqual({ type: "not_found", code: "NOPE-B04" });
  const empty = await api.resolveScanCode("   ");
  expect(empty.ok).toBe(false);
  if (!empty.ok) expect(empty.error.code).toBe("not_found");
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
  await expect(page.getByLabel(/Search products/)).toBeVisible();
}
test.beforeEach(async ({ page }) => { await resetPage(page); });

test("settings: Counter Hardware card, printer list, Save & Test Print, auto-print toggle", async ({ page }) => {
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Counter Hardware" })).toBeVisible();
  await page.getByRole("button", { name: "Scan / Refresh Printers" }).click();
  await expect(page.getByText(/RPP02N \(Mock\)/).first()).toBeVisible();
  await page.getByRole("button", { name: /Select USB Printer \(Mock\)/ }).click();
  await page.getByRole("button", { name: "Auto-Print OFF" }).click();
  await expect(page.getByRole("button", { name: "Auto-Print ON" })).toBeVisible();
  await page.getByRole("button", { name: "Save & Test Print" }).click();
  await expect(page.getByText(/Settings saved/).first()).toBeVisible();
});

test("settings: desktop HID scanner test captures rapid burst (desktop only)", async ({ page }) => {
  const width = page.viewportSize()?.width ?? 1280;
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await expect(page.getByText(/Desktop Scanner Test/)).toBeVisible();
  if (width > 600) {
    await page.evaluate(() => {
      const fire = (key: string) =>
        window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
      for (const ch of "8901234") fire(ch);
      fire("Enter");
    });
    await expect(page.getByText(/Last scan OK: 8901234/)).toBeVisible();
  } else {
    await expect(page.getByText(/Waiting for scan/)).toBeVisible();
  }
});

test("settings: HID burst over 128 chars is discarded (bounded buffer)", async ({ page }) => {
  const width = page.viewportSize()?.width ?? 1280;
  test.skip(width <= 600, "desktop HID only");
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await expect(page.getByText(/Desktop Scanner Test/)).toBeVisible();
  await page.evaluate(() => {
    const fire = (key: string) =>
      window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    for (let i = 0; i < 200; i++) fire("a");
    fire("Enter");
  });
  await expect(page.getByText(/Last scan OK: a+/)).toHaveCount(0);
  // A subsequent well-formed burst still scans (bound does not wedge the hook).
  await page.evaluate(() => {
    const fire = (key: string) =>
      window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    for (const ch of "8901234") fire(ch);
    fire("Enter");
  });
  await expect(page.getByText(/Last scan OK: 8901234/)).toBeVisible();
});

test("variant sheet: duplicate barcode scan offers variants with unit, tap adds to cart", async ({ page }) => {
  await page.goto("/inventory");
  await page.getByRole("button", { name: "Import JSON" }).click();
  const payload = JSON.stringify([
    { name: "Variant Cola 250ml", sellingPriceRupees: 10, costPriceRupees: 8, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "VAR-B04-1" },
    { name: "Variant Cola 750ml", sellingPriceRupees: 25, costPriceRupees: 20, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "VAR-B04-1" },
  ]);
  await page.getByLabel(/Products JSON/).fill(payload);
  await page.getByRole("button", { name: "Import 2 Valid Items" }).click();
  await expect(page.getByText(/Imported 2 Valid Items/).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await page.goto("/bill");
  await page.getByLabel(/Search products/).fill("VAR-B04-1");
  await page.getByRole("button", { name: "Scan barcode" }).click();
  await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
  await expect(page.getByText(/Variant Cola 250ml/).first()).toBeVisible();
  await expect(page.getByText(/Stock 20 pcs/).first()).toBeVisible();
  await page.getByRole("button", { name: /Add Variant Cola 750ml/ }).last().click();
  await expect(page.getByText(/Variant Cola 750ml/).first()).toBeVisible();
  await expect(page.getByText(/1 pcs • ₹25\.00/)).toBeVisible();
});

async function fireBurst(page: Page, code: string) {
  await page.evaluate((c: string) => {
    (document.activeElement as HTMLElement | null)?.blur?.();
    const fire = (key: string) =>
      window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    for (const ch of c) fire(ch);
    fire("Enter");
  }, code);
}

test("desktop HID burst on BillScreen adds to cart; ignored while Settings/Checkout open", async ({ page }) => {
  const width = page.viewportSize()?.width ?? 1280;
  test.skip(width <= 600, "desktop HID only");
  // Valid burst on BillScreen (no sheet open) scans Tata Salt via its barcode.
  await fireBurst(page, "890100100001");
  await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
  // Settings open: BillScreen HID gated off; Settings' own scanner test captures instead.
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Counter Hardware" })).toBeVisible();
  await fireBurst(page, "SKU-001");
  await expect(page.getByText(/Last scan OK: SKU-001/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByText(/1 pcs • ₹485\.00/)).toHaveCount(0);
  // Checkout open: burst ignored.
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
  await fireBurst(page, "SKU-001");
  await page.keyboard.press("Escape");
  await expect(page.getByText(/1 pcs • ₹485\.00/)).toHaveCount(0);
  await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
});

test("desktop HID burst ignored while Variant sheet open", async ({ page }) => {
  const width = page.viewportSize()?.width ?? 1280;
  test.skip(width <= 600, "desktop HID only");
  await page.goto("/inventory");
  await page.getByRole("button", { name: "Import JSON" }).click();
  const payload = JSON.stringify([
    { name: "Gate Cola 250ml", sellingPriceRupees: 10, costPriceRupees: 8, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "GATE-B04-1" },
    { name: "Gate Cola 750ml", sellingPriceRupees: 25, costPriceRupees: 20, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "GATE-B04-1" },
  ]);
  await page.getByLabel(/Products JSON/).fill(payload);
  await page.getByRole("button", { name: "Import 2 Valid Items" }).click();
  await expect(page.getByText(/Imported 2 Valid Items/).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await page.goto("/bill");
  await page.getByLabel(/Search products/).fill("GATE-B04-1");
  await page.getByRole("button", { name: "Scan barcode" }).click();
  await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
  // Burst while variant sheet open must NOT add Tata Salt.
  await fireBurst(page, "890100100001");
  await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
  await expect(page.getByText(/1 pcs • ₹28\.00/)).toHaveCount(0);
  // Picking a variant still works and adds only that variant.
  await page.getByRole("button", { name: /Add Gate Cola 750ml/ }).last().click();
  await expect(page.getByText(/1 pcs • ₹25\.00/)).toBeVisible();
});
