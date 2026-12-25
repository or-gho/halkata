import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { test, expect, type Page } from "@playwright/test";
import {
  MockPosApi, computeDueDate, computeGstBreakup,
} from "../src/services/posApi";
import { SvgIcon, type SvgIconName } from "../src/App";

const MSG_ENTITLEMENT = "No license key installed; visit the account manager for more info.";
const PNG_1PX = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=";

function toIsoSec(ms: number): string {
  return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
}
function b64url(input: string | Uint8Array): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function makeKey(issuedMs: number, expiresMs: number): string {
  const json = JSON.stringify({ issued_at: toIsoSec(issuedMs), expires_at: toIsoSec(expiresMs), plan: "pro" });
  return `${b64url(json)}.${b64url(new Uint8Array(64).fill(7))}`;
}
function validKey(): string {
  const now = Date.now();
  return makeKey(now - 60_000, now + 13 * 86_400_000);
}

async function freshPage(page: Page, licensed: boolean) {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  if (licensed) {
    const key = validKey();
    await page.evaluate((k: string) => {
      const raw = localStorage.getItem("hal-khata-pos-v1");
      const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
      st.licenseKey = k;
      delete st.lease;
      localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
    }, key);
    await page.reload();
  }
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
}

async function patchSettings(page: Page, patch: Record<string, unknown>) {
  await page.evaluate((p: Record<string, unknown>) => {
    const raw = localStorage.getItem("hal-khata-pos-v1");
    const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    const ss = (st.storeSettings as Record<string, unknown>) ?? {};
    Object.assign(ss, p);
    st.storeSettings = ss;
    localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  }, patch);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
}

async function clickAcc(page: Page) {
  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
}

async function addTataSalt(page: Page) {
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
}

async function withFakeStorage<T>(
  initial: Record<string, unknown> | null,
  fn: (map: Map<string, string>) => Promise<T>,
): Promise<T> {
  const g = globalThis as Record<string, unknown>;
  const original = g.localStorage;
  const map = new Map<string, string>();
  g.localStorage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => { map.set(k, v); },
    removeItem: (k: string) => { map.delete(k); },
    clear: () => { map.clear(); },
  };
  try {
    if (initial) map.set("hal-khata-pos-v1", JSON.stringify(initial));
    return await fn(map);
  } finally {
    if (original === undefined) delete g.localStorage;
    else g.localStorage = original;
  }
}

function storageState(map: Map<string, string>): Record<string, any> {
  return JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, any>;
}

// ---------- D1: no Off/Manual; legacy 'off' coerces to customer ----------

test("D1 Off/Manual absent in Checkout and Store Settings; legacy off coerces to customer", async ({ page }) => {
  test.setTimeout(60_000);
  await freshPage(page, true);
  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await expect(page.getByRole("radio", { name: "Off / Manual" })).toHaveCount(0);
  await expect(page.getByLabel(/Round-off \(paise\)/)).toHaveCount(0);
  await expect(page.getByRole("radio", { name: "Customer-Favored" })).toBeVisible();
  await expect(page.getByRole("radio", { name: "Shop-Favored" })).toBeVisible();
  await page.keyboard.press("Escape");

  await patchSettings(page, { roundOffMode: "off" });
  await clickAcc(page);
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await page.getByRole("combobox", { name: "Rounding mode" }).click();
  await expect(page.getByRole("option", { name: "Off / Manual" })).toHaveCount(0);
  await expect(page.getByRole("option", { name: "Customer-Favored", exact: true })).toBeVisible();
  await expect(page.getByRole("option", { name: "Shop-Favored", exact: true })).toBeVisible();
  const rawMode = await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { storeSettings?: { roundOffMode?: string } };
    return st.storeSettings?.roundOffMode;
  });
  expect(rawMode).toBe("off");
});

// ---------- D2/D3/D5: single Acc -> /account, Drive w/o license, Dashboard route ----------

test("D2/D3/D5 single Acc entry to /account, Drive backup without license, Dashboard route", async ({ page }) => {
  test.setTimeout(60_000);
  await freshPage(page, false);
  await expect(page.getByText(MSG_ENTITLEMENT)).toBeVisible();
  await expect(page.getByRole("button", { name: "Account", exact: true })).toHaveCount(0);
  await clickAcc(page);
  await expect(page).toHaveURL(/\/account$/);
  for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
    await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
  }
  await expect(page.getByText("Coming soon")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "Feedback", exact: true })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Help", exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true }).click();
  await page.getByLabel(/Google Client ID/).fill("test-client");
  await page.getByRole("button", { name: "Connect Google Drive", exact: true }).click();
  await expect(page.getByText(/Google Account: mock\.user@gmail\.com/)).toBeVisible();
  await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
  await expect(page.getByText(/Google Drive backup created:/).first()).toBeVisible();
  await page.getByRole("button", { name: "View Dashboard", exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await expect(page.getByText("Key needed")).toBeVisible();
});

// ---------- D4: icons render + tap targets ----------

test("D4 new SVG icons render non-empty SVG", async () => {
  for (const name of ["settings", "analytics", "drive-sync", "offline-backup"] as SvgIconName[]) {
    const html = renderToStaticMarkup(createElement(SvgIcon, { name }));
    expect(html).toContain("<svg");
    expect(html.length).toBeGreaterThan(120);
    expect(html).toMatch(/<(path|circle|ellipse)/);
  }
});

test("D4 interactive controls are at least 44px tall", async ({ page }) => {
  await freshPage(page, true);
  const nav = page.locator('nav[aria-label="Primary navigation"]');
  for (const name of ["Bill", "Stock", "Khata", "Acc"]) {
    const box = await nav.getByRole("button", { name, exact: true }).boundingBox();
    expect(box, `bottom tab ${name}`).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
  const themeBox = await page.getByRole("button", { name: /Switch to/ }).boundingBox();
  expect(themeBox).not.toBeNull();
  expect(themeBox!.height).toBeGreaterThanOrEqual(44);
  await addTataSalt(page);
  const checkoutBox = await page.getByRole("button", { name: "Checkout", exact: true }).boundingBox();
  expect(checkoutBox).not.toBeNull();
  expect(checkoutBox!.height).toBeGreaterThanOrEqual(44);
});

// ---------- D6: full width desktop, constrained mobile ----------

test("D6 full-width routes on desktop, constrained on mobile", async ({ page }) => {
  test.setTimeout(90_000);
  await freshPage(page, true);
  const width = page.viewportSize()?.width ?? 0;
  const routes: Array<[string, string]> = [
    ["/insights", "Insights"],
    ["/customers", "Customers"],
    ["/dashboard", "Dashboard"],
    ["/account", "Account"],
    ["/suppliers", "Suppliers"],
  ];
  for (const [path, heading] of routes) {
    await page.evaluate((p: string) => {
      window.history.pushState(null, "", p);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }, path);
    const headingLocator = page.getByRole("heading", { name: new RegExp(heading) }).first();
    await expect(headingLocator).toBeVisible();
    const containerWidth = await headingLocator.evaluate((el) => {
      let best = 0;
      let node: HTMLElement | null = el as HTMLElement;
      while (node && node !== document.body) {
        best = Math.max(best, node.getBoundingClientRect().width);
        node = node.parentElement;
      }
      return best;
    });
    if (width >= 1024) {
      expect(containerWidth, `desktop full width ${path}`).toBeGreaterThan(1000);
    } else {
      expect(containerWidth, `mobile constrained ${path}`).toBeLessThanOrEqual(480);
    }
  }
});

// ---------- D7: GST breakup math (pure) + receipt UI ----------

test("D7 computeGstBreakup literal oracles", async () => {
  expect(computeGstBreakup(11800, 0, 900, 900, "22ABCDE1234F1Z5")).toEqual({
    taxablePaise: 10000, cgstPaise: 900, sgstPaise: 900, roundOffPaise: 0, totalPaise: 11800,
  });
  expect(computeGstBreakup(11800, 0, 900, 900, "")).toBeNull();
  expect(computeGstBreakup(11800, 0, 900, 900, "   ")).toBeNull();
  expect(computeGstBreakup(11800, 0, 900, 900, null)).toBeNull();
  expect(computeGstBreakup(100, 0, 90, 20, "22ABCDE1234F1Z5")).toBeNull();
});

async function checkoutTata(page: Page, mode: "cash" | "upi" | "credit_khata") {
  await addTataSalt(page);
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  if (mode === "cash") await page.getByRole("button", { name: "Cash", exact: true }).click();
  if (mode === "upi") await page.getByRole("button", { name: "UPI", exact: true }).click();
  if (mode === "credit_khata") {
    await page.getByRole("button", { name: "Credit-Khata" }).click();
    await page.getByRole("combobox", { name: "Customer" }).click();
    await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
  }
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
}

test("D7/D8 receipt per mode: UPI (breakup+QR, no name), Credit-Khata (name+QR), Cash (neither)", async ({ page }) => {
  test.setTimeout(90_000);
  await freshPage(page, true);
  await patchSettings(page, { gstin: "22ABCDE1234F1Z5", upiId: "shop@upi" });

  await checkoutTata(page, "upi");
  await expect(page.getByText(/Taxable Value\s+₹28\.00/).first()).toBeVisible();
  await expect(page.getByText(/CGST\s+₹0\.00/).first()).toBeVisible();
  await expect(page.getByText(/SGST\s+₹0\.00/).first()).toBeVisible();
  await expect(page.getByRole("img", { name: "UPI QR code" })).toBeVisible();
  await expect(page.getByText("Ramesh Gupta", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "New Bill" }).click();

  await checkoutTata(page, "credit_khata");
  await expect(page.getByText("Ramesh Gupta", { exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: "UPI QR code" })).toBeVisible();
  await expect(page.getByText(/Taxable Value\s+₹28\.00/).first()).toBeVisible();
  await page.getByRole("button", { name: "New Bill" }).click();

  await checkoutTata(page, "cash");
  const cashReceipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
  await expect(cashReceipt.getByRole("img", { name: "UPI QR code" })).toHaveCount(0);
  await expect(cashReceipt.getByText("Ramesh Gupta", { exact: true })).toHaveCount(0);
  await expect(page.getByText(/Taxable Value\s+₹28\.00/).first()).toBeVisible();
});

test("D8 shop logo: valid renders; broken omits + whitespace GSTIN hides breakup, receipt still prints", async ({ page }) => {
  test.setTimeout(90_000);
  await freshPage(page, true);
  await patchSettings(page, { gstin: "22ABCDE1234F1Z5", shopLogoDataUrl: PNG_1PX });
  await checkoutTata(page, "cash");
  await expect(page.getByRole("img", { name: "Shop logo" })).toBeVisible();
  await page.getByRole("button", { name: "New Bill" }).click();
  await patchSettings(page, { shopLogoDataUrl: "***not-a-data-url***", gstin: "   " });
  await checkoutTata(page, "cash");
  const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
  await expect(receipt.getByRole("img", { name: "Shop logo" })).toHaveCount(0);
  await expect(receipt.getByText(/Taxable Value/)).toHaveCount(0);
  await expect(page.getByText(/Total\s+₹28\.00/).first()).toBeVisible();
});

// ---------- D9 dashboard UI ----------

test("D9 dashboard: exactly 3 KPI cards, Active chip, zero checkout CTAs", async ({ page }) => {
  await freshPage(page, true);
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Payables Due" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Overdue >90d" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  await expect(page.getByText("Active", { exact: true })).toBeVisible();
  await expect(page.getByText("Key needed")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Checkout", exact: true })).toHaveCount(0);
  const body = await page.locator("body").innerText();
  expect(body).not.toMatch(/https?:\/\//);
  expect(body).not.toMatch(/\bbuy\b/i);

  // Warning chip appears once a NULL due_date PO exists.
  await page.evaluate(() => {
    const raw = localStorage.getItem("hal-khata-pos-v1");
    const st = JSON.parse(raw ?? "{}") as Record<string, any>;
    st.suppliers = [{
      id: "sup-null", name: "NullDue Co", phone: null, gstin: null,
      creditBalancePaise: 5000, creditDays: 0, updatedAt: "2026-01-01T00:00:00Z", deviceId: "mock-device",
    }];
    st.purchaseOrders = [{
      id: "po-null-1", supplierId: "sup-null", subtotalPaise: 5000, gstPaise: 0, totalPaise: 5000,
      creditDays: null, dueDate: null, openBalancePaise: 5000, idempotencyKey: null, createdAt: "2026-01-01T00:00:00Z",
    }];
    st.supplierPaymentAllocations = [];
    localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  });
  await page.goto("/dashboard");
  await expect(page.getByText("Due date missing on 1 POs")).toBeVisible();
  await page.goto("/suppliers");
  await expect(page.getByText(/No due date/).first()).toBeVisible();
});

// ---------- D9/D10 Mock API parity ----------

test("D9 API creditDays bounds 0..365 with literal error", async () => {
  await withFakeStorage(null, async () => {
    const api = new MockPosApi();
    for (const bad of [-1, 366]) {
      const r = await api.addSupplier({ name: `Bad ${bad}`, creditDays: bad });
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.error).toEqual({ code: "invalid_amount", message: "credit_days must be between 0 and 365" });
    }
    const zero = await api.addSupplier({ name: "Zero Days", creditDays: 0 });
    expect(zero.ok && zero.value.creditDays).toBe(0);
    const max = await api.addSupplier({ name: "Max Days", creditDays: 365 });
    expect(max.ok && max.value.creditDays).toBe(365);
  });
});

test("D9 API PO dueDate from creditDays + derived open balance", async () => {
  await withFakeStorage(null, async () => {
    const api = new MockPosApi();
    const sup = await api.addSupplier({ name: "Due Co", creditDays: 30 });
    expect(sup.ok).toBe(true);
    if (!sup.ok) return;
    const po = await api.createPurchaseOrder({
      supplierId: sup.value.id,
      items: [{ productId: "p-2", qty: 10, costPricePaise: 1000, gstRateBps: 0 }],
    });
    expect(po.ok).toBe(true);
    if (!po.ok) return;
    expect(po.value.creditDays).toBe(30);
    expect(po.value.dueDate).toBe(computeDueDate(po.value.createdAt, 30));
    expect(po.value.totalPaise).toBe(10000);
    expect(po.value.openBalancePaise).toBe(10000);
    const bad = await api.createPurchaseOrder({
      supplierId: sup.value.id, creditDays: 366,
      items: [{ productId: "p-2", qty: 1, costPricePaise: 1000, gstRateBps: 0 }],
    });
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error).toEqual({ code: "invalid_amount", message: "credit_days must be between 0 and 365" });
  });
});

async function b11SeededTwoPos(map: Map<string, string>) {
  new MockPosApi();
  const st = storageState(map);
  st.suppliers = [{
    id: "sup-1", name: "Fifo Co", phone: null, gstin: null,
    creditBalancePaise: 20000, creditDays: 30, updatedAt: "2026-01-01T00:00:00Z", deviceId: "mock-device",
  }];
  const mkPo = (id: string, createdAt: string) => ({
    id, supplierId: "sup-1", subtotalPaise: 10000, gstPaise: 0, totalPaise: 10000,
    creditDays: 30, dueDate: computeDueDate(createdAt, 30), openBalancePaise: 10000,
    idempotencyKey: null, createdAt,
  });
  st.purchaseOrders = [mkPo("po-1", "2026-01-01T00:00:00Z"), mkPo("po-2", "2026-02-01T00:00:00Z")];
  st.supplierDues = [
    { id: "sd-1", supplierId: "sup-1", amountPaise: 10000, kind: "charge", note: "PO po-1", createdAt: "2026-01-01T00:00:00Z" },
    { id: "sd-2", supplierId: "sup-1", amountPaise: 10000, kind: "charge", note: "PO po-2", createdAt: "2026-02-01T00:00:00Z" },
  ];
  st.supplierPaymentAllocations = [];
  map.set("hal-khata-pos-v1", JSON.stringify(st));
  return new MockPosApi();
}

test("D9/D10 API FIFO preview writes 0 rows; confirm writes voucher conserving amounts", async () => {
  await withFakeStorage(null, async (map) => {
    const api = await b11SeededTwoPos(map);
    const preview = await api.previewSupplierSettlement("sup-1", 15000);
    expect(preview.ok).toBe(true);
    if (!preview.ok) return;
    expect(preview.value.previousDuePaise).toBe(20000);
    expect(preview.value.paidTodayPaise).toBe(15000);
    expect(preview.value.remainingDuePaise).toBe(5000);
    expect(preview.value.lines.map((l) => [l.poId, l.allocatePaise])).toEqual([["po-1", 10000], ["po-2", 5000]]);
    expect(storageState(map).supplierPaymentAllocations).toEqual([]);

    const voucher = await api.recordSupplierPaymentAllocated("sup-1", 15000, "paid");
    expect(voucher.ok).toBe(true);
    if (!voucher.ok) return;
    expect(voucher.value.previousDuePaise).toBe(20000);
    expect(voucher.value.paidTodayPaise).toBe(15000);
    expect(voucher.value.remainingDuePaise).toBe(5000);
    expect(voucher.value.allocatedBillNos).toEqual(["po-1", "po-2"]);
    expect(voucher.value.allocations.map((a) => a.amountPaise)).toEqual([10000, 5000]);
    const sups = await api.listSuppliers();
    expect(sups.ok && sups.value[0].creditBalancePaise).toBe(5000);
    const pos = await api.listPurchaseOrders();
    expect(pos.ok && pos.value.map((p) => [p.id, p.openBalancePaise]).sort()).toEqual([["po-1", 0], ["po-2", 5000]]);
  });
});

test("D9 API bill-wise Adjust preserves order; duplicate/sum/over-open/wrong-supplier rejected", async () => {
  await withFakeStorage(null, async (map) => {
    const api = await b11SeededTwoPos(map);
    const st = storageState(map);
    st.suppliers.push({
      id: "sup-2", name: "Other Co", phone: null, gstin: null,
      creditBalancePaise: 0, creditDays: 0, updatedAt: "2026-01-01T00:00:00Z", deviceId: "mock-device",
    });
    st.purchaseOrders.push({
      id: "po-other", supplierId: "sup-2", subtotalPaise: 1000, gstPaise: 0, totalPaise: 1000,
      creditDays: 0, dueDate: "2026-01-01", openBalancePaise: 1000, idempotencyKey: null, createdAt: "2026-01-01T00:00:00Z",
    });
    st.suppliers[0].creditBalancePaise = 20000;
    map.set("hal-khata-pos-v1", JSON.stringify(st));
    const api2 = new MockPosApi();

    const voucher = await api2.recordSupplierPaymentAllocated("sup-1", 3000, undefined, [
      { poId: "po-2", amountPaise: 2000 }, { poId: "po-1", amountPaise: 1000 },
    ]);
    expect(voucher.ok && voucher.value.allocations.map((a) => a.poId)).toEqual(["po-2", "po-1"]);

    const dup = await api2.previewSupplierSettlement("sup-1", 100, [{ poId: "po-1", amountPaise: 50 }, { poId: "po-1", amountPaise: 50 }]);
    expect(dup.ok).toBe(false);
    if (!dup.ok) expect(dup.error).toEqual({ code: "invalid_amount", message: "Duplicate purchase order in allocations" });

    const mismatch = await api2.previewSupplierSettlement("sup-1", 100, [{ poId: "po-1", amountPaise: 50 }]);
    expect(mismatch.ok).toBe(false);
    if (!mismatch.ok) expect(mismatch.error).toEqual({ code: "invalid_amount", message: "Allocations must sum to amount_paise" });

    const over = await api2.previewSupplierSettlement("sup-1", 999999, [{ poId: "po-1", amountPaise: 999999 }]);
    expect(over.ok).toBe(false);
    if (!over.ok) expect(over.error).toEqual({ code: "insufficient_dues", message: "Allocation exceeds purchase order open balance" });

    const wrongSup = await api2.previewSupplierSettlement("sup-1", 100, [{ poId: "po-other", amountPaise: 100 }]);
    expect(wrongSup.ok).toBe(false);
    if (!wrongSup.ok) expect(wrongSup.error.code).toBe("not_found");

    const ghost = await api2.previewSupplierSettlement("sup-1", 100, [{ poId: "no-such-po", amountPaise: 100 }]);
    expect(ghost.ok).toBe(false);
    if (!ghost.ok) expect(ghost.error.code).toBe("not_found");
    expect(storageState(map).supplierPaymentAllocations.length).toBe(2);
  });
});

test("D9 API dashboard aging: 91d included, 90d excluded from >90, NULL excluded from buckets", async () => {
  await withFakeStorage(null, async (map) => {
    const api = await b11SeededTwoPos(map);
    const today = new Date().toISOString().slice(0, 10);
    const st = storageState(map);
    st.purchaseOrders = [
      { id: "po-91", supplierId: "sup-1", subtotalPaise: 9100, gstPaise: 0, totalPaise: 9100, creditDays: 0, dueDate: computeDueDate(`${today}T00:00:00Z`, -91), openBalancePaise: 9100, idempotencyKey: null, createdAt: "2025-01-01T00:00:00Z" },
      { id: "po-90", supplierId: "sup-1", subtotalPaise: 9000, gstPaise: 0, totalPaise: 9000, creditDays: 0, dueDate: computeDueDate(`${today}T00:00:00Z`, -90), openBalancePaise: 9000, idempotencyKey: null, createdAt: "2025-01-01T00:00:00Z" },
      { id: "po-null", supplierId: "sup-1", subtotalPaise: 5000, gstPaise: 0, totalPaise: 5000, creditDays: null, dueDate: null, openBalancePaise: 5000, idempotencyKey: null, createdAt: "2025-01-01T00:00:00Z" },
    ];
    st.suppliers[0].creditBalancePaise = 23100;
    map.set("hal-khata-pos-v1", JSON.stringify(st));
    void api;
    const api2 = new MockPosApi();
    const dash = await api2.getSupplierCreditDashboard();
    expect(dash.ok).toBe(true);
    if (!dash.ok) return;
    expect(dash.value.payablesDuePaise).toBe(23100);
    expect(dash.value.overdueOver90Paise).toBe(9100);
    expect(dash.value.dueDateMissingPoCount).toBe(1);
    expect(dash.value.overdueBuckets.map((b) => b.label)).toEqual(["0-30", "31-60", "61-90", ">90"]);
    expect(dash.value.overdueBuckets[2].amountPaise).toBe(9000);
    expect(dash.value.overdueBuckets[3].amountPaise).toBe(9100);
    expect(dash.value.overdueBuckets.reduce((acc, b) => acc + b.amountPaise, 0)).toBe(18100);
  });
});

test("D9 API excess linked DN fails closed with zero delta; valid DN writes allocations", async () => {
  await withFakeStorage(null, async (map) => {
    const api = new MockPosApi();
    const sup = await api.addSupplier({ name: "DN Co", creditDays: 0 });
    expect(sup.ok).toBe(true);
    if (!sup.ok) return;
    const po = await api.createPurchaseOrder({
      supplierId: sup.value.id,
      items: [{ productId: "p-2", qty: 10, costPricePaise: 2500, gstRateBps: 0 }],
    });
    expect(po.ok && po.value.totalPaise).toBe(25000);
    if (!po.ok) return;
    const batches = await api.listProductBatches("p-2");
    expect(batches.ok).toBe(true);
    if (!batches.ok) return;
    const batch = batches.value.find((b) => b.costPricePaise === 2500);
    expect(batch).toBeTruthy();
    if (!batch) return;
    const snapshot = () => {
      const st = storageState(map);
      return {
        debitNotes: (st.debitNotes ?? []).length,
        dues: (st.supplierDues ?? []).length,
        allocations: (st.supplierPaymentAllocations ?? []).length,
        balance: (st.suppliers ?? [])[0]?.creditBalancePaise,
        batchQty: ((st.batches ?? []) as Array<{ id: string; qtyRemaining: number }>).find((b) => b.id === batch.id)?.qtyRemaining,
      };
    };
    const before = snapshot();
    const excess = await api.createDebitNote({
      supplierId: sup.value.id, purchaseOrderId: po.value.id,
      items: [{ productId: "p-2", batchId: batch.id, qty: 10, costPricePaise: 3000, gstRateBps: 0 }],
    });
    expect(excess.ok).toBe(false);
    if (!excess.ok) expect(excess.error).toEqual({ code: "insufficient_dues", message: "Debit note exceeds purchase order open balance" });
    expect(snapshot()).toEqual(before);

    const dn = await api.createDebitNote({
      supplierId: sup.value.id, purchaseOrderId: po.value.id,
      items: [{ productId: "p-2", batchId: batch.id, qty: 8, costPricePaise: 2500, gstRateBps: 0 }],
    });
    expect(dn.ok && dn.value.totalPaise).toBe(20000);
    if (!dn.ok) return;
    const st = storageState(map);
    const allocSum = ((st.supplierPaymentAllocations ?? []) as Array<{ debitNoteId: string | null; amountPaise: number }>)
      .filter((a) => a.debitNoteId === dn.value.id).reduce((acc, a) => acc + a.amountPaise, 0);
    expect(allocSum).toBe(20000);
    const pos = await api.listPurchaseOrders();
    expect(pos.ok && pos.value[0].openBalancePaise).toBe(5000);
  });
});

test("D9 API more than 200 allocations on one PO rejected", async () => {
  await withFakeStorage(null, async (map) => {
    const api = await b11SeededTwoPos(map);
    const st = storageState(map);
    for (let i = 0; i < 200; i += 1) {
      st.supplierDues.push({ id: `seed-k-${i}`, supplierId: "sup-1", amountPaise: 100, kind: "payment", note: "seed", createdAt: "2026-01-01T00:00:00Z" });
      st.supplierPaymentAllocations.push({ id: `seed-a-${i}`, khataEntryId: `seed-k-${i}`, poId: "po-1", debitNoteId: null, amountPaise: 10, createdAt: "2026-01-01T00:00:00Z" });
    }
    map.set("hal-khata-pos-v1", JSON.stringify(st));
    void api;
    const api2 = new MockPosApi();
    const r = await api2.recordSupplierPaymentAllocated("sup-1", 100);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toEqual({ code: "invalid_amount", message: "Too many allocations for purchase order" });
    expect(storageState(map).supplierPaymentAllocations.length).toBe(200);
  });
});

// ---------- D10 voucher UI ----------

test("D10 supplier payment voucher UI: Previous/Paid/Remaining + bill nos + PNG share", async ({ page }) => {
  test.setTimeout(90_000);
  await freshPage(page, true);
  await page.evaluate(() => {
    const raw = localStorage.getItem("hal-khata-pos-v1");
    const st = JSON.parse(raw ?? "{}") as Record<string, any>;
    st.suppliers = [{
      id: "sup-ui", name: "Voucher UI Co", phone: null, gstin: null,
      creditBalancePaise: 20000, creditDays: 30, updatedAt: "2026-01-01T00:00:00Z", deviceId: "mock-device",
    }];
    st.purchaseOrders = [
      { id: "po-ui-1", supplierId: "sup-ui", subtotalPaise: 10000, gstPaise: 0, totalPaise: 10000, creditDays: 30, dueDate: "2026-01-31", openBalancePaise: 10000, idempotencyKey: null, createdAt: "2026-01-01T00:00:00Z" },
      { id: "po-ui-2", supplierId: "sup-ui", subtotalPaise: 10000, gstPaise: 0, totalPaise: 10000, creditDays: 30, dueDate: "2026-03-03", openBalancePaise: 10000, idempotencyKey: null, createdAt: "2026-02-01T00:00:00Z" },
    ];
    st.supplierDues = [
      { id: "sd-ui-1", supplierId: "sup-ui", amountPaise: 10000, kind: "charge", note: "PO po-ui-1", createdAt: "2026-01-01T00:00:00Z" },
      { id: "sd-ui-2", supplierId: "sup-ui", amountPaise: 10000, kind: "charge", note: "PO po-ui-2", createdAt: "2026-02-01T00:00:00Z" },
    ];
    st.supplierPaymentAllocations = [];
    localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  });
  await page.goto("/suppliers");
  await expect(page.getByRole("heading", { name: "Suppliers" })).toBeVisible();
  await expect(page.getByText(/po-ui-1/)).toBeVisible();
  await page.getByRole("button", { name: "Record supplier payment for Voucher UI Co" }).click();
  await page.getByLabel(/Amount/).fill("150");
  await page.getByRole("button", { name: "Preview payment" }).click();
  await expect(page.getByText(/Previous Due ₹200\.00/)).toBeVisible();
  await expect(page.getByText(/Remaining Due ₹50\.00/)).toBeVisible();
  await page.getByRole("button", { name: "Confirm payment" }).click();
  await expect(page.getByText("Supplier Payment Voucher")).toBeVisible();
  await expect(page.getByText(/Previous Due ₹200\.00/)).toBeVisible();
  await expect(page.getByText(/Paid Today ₹150\.00/)).toBeVisible();
  await expect(page.getByText(/Remaining Due ₹50\.00/)).toBeVisible();
  await expect(page.getByText(/po-ui-1\s+₹100\.00/).first()).toBeVisible();
  await expect(page.getByText(/po-ui-2\s+₹50\.00/).first()).toBeVisible();
  await page.getByRole("button", { name: "Share voucher on WhatsApp" }).click();
  await expect(page.getByRole("img", { name: "Supplier payment voucher PNG" })).toBeVisible();
});

test("Suppliers UI: Add supplier with Opening due + create New PO updates supplier due and dashboard Payables Due", async ({ page }) => {
  await freshPage(page, true);
  await page.goto("/suppliers");
  await expect(page.getByRole("heading", { name: "Suppliers" })).toBeVisible();

  await page.getByRole("button", { name: "Add supplier" }).click();
  await page.getByLabel("Supplier name").fill("Apex Distributors");
  await page.getByLabel("Credit days").fill("15");
  await page.getByLabel("Opening due (₹)").fill("250");
  await page.getByRole("button", { name: "Create supplier" }).click();

  await expect(page.getByText("Apex Distributors")).toBeVisible();
  await expect(page.getByText(/^Due ₹250\.00/)).toBeVisible();
  await expect(page.getByText(/Payables Due ₹250\.00/)).toBeVisible();

  await page.getByRole("button", { name: "New purchase order" }).click();
  await expect(page.getByRole("heading", { name: "New Purchase Order" })).toBeVisible();
  await page.getByLabel("Quantity").fill("2");
  await page.getByLabel("Unit cost (₹)").fill("100");
  await page.getByRole("button", { name: "Create PO" }).click();

  await expect(page.getByText("Purchase order created")).toBeVisible();
  await expect(page.getByText(/^Due ₹450\.00/)).toBeVisible();
  await expect(page.getByText(/Payables Due ₹450\.00/)).toBeVisible();
  await expect(page.getByText(/Open ₹200\.00/).first()).toBeVisible();

  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: "Payables Due" })).toBeVisible();
  await expect(page.getByText("₹450.00").first()).toBeVisible();
});
