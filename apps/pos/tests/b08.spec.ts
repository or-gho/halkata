import { test, expect, type Page } from "@playwright/test";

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

async function addProduct(page: Page, search: string, name: string) {
  await page.getByLabel(/Search products/).fill(search);
  await page.getByRole("button", { name: `Add ${name}` }).click();
}

async function patchState(page: Page, patch: (state: Record<string, unknown>) => void) {
  await page.evaluate((fnBody: string) => {
    const raw = localStorage.getItem("hal-khata-pos-v1");
    if (!raw) throw new Error("mock state missing");
    const state = JSON.parse(raw) as Record<string, unknown>;
    new Function("state", fnBody)(state);
    localStorage.setItem("hal-khata-pos-v1", JSON.stringify(state));
  }, `(${patch.toString()})(state);`);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await resetPage(page);
});

test("D1 account drawer: flat rows, one default-closed Drive/Backup accordion, badge + Client ID visibility", async ({ page }) => {
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  // b-10: flat rows always visible.
  for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
    await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
  }
  await expect(page.getByText(/Legal:/)).toBeVisible();
  // One default-closed accordion holding Drive Sync + Offline Backup.
  const acc = page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true });
  await expect(acc).toBeVisible();
  await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
  await expect(page.getByLabel(/Google Client ID/)).toBeHidden();

  // Default seed: not connected -> warning badge; Client ID input present when accordion opened.
  const notConnected = page.locator('[data-variant="warning"]', { hasText: "Not connected" });
  await expect(notConnected).toBeVisible();
  await acc.click();
  await expect(page.getByText("Google Drive Sync")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Offline Backup", exact: true })).toBeVisible();
  await expect(page.getByLabel(/Google Client ID/)).toBeVisible();
  // Single open accordion: clicking again collapses, hiding Drive/Backup contents.
  await acc.click();
  await expect(page.getByLabel(/Google Client ID/)).toBeHidden();
  await expect(notConnected).toBeVisible();

  // Connected state: success badge, no Client ID field.
  await patchState(page, (state) => {
    const s = state as { storeSettings: Record<string, unknown> };
    s.storeSettings.googleEmail = "owner@example.com";
  });
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await expect(page.locator('[data-variant="success"]', { hasText: "Drive connected" })).toBeVisible();
  await expect(page.getByText("Not connected", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true }).click();
  await expect(page.getByText(/Google Account: owner@example\.com/)).toBeVisible();
  await expect(page.getByLabel(/Google Client ID/)).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Disconnect Google Drive/ })).toBeVisible();
});

test("D2 checkout: Add button precedes Customer selector, live filter, single selected name", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  const sheet = page.locator('dialog[aria-label="Checkout"]');
  await expect(sheet).toBeVisible();

  const addBtn = sheet.getByRole("button", { name: /Add new customer/ });
  const combo = sheet.getByRole("combobox", { name: "Customer" });
  const comboHandle = await combo.elementHandle();
  const addBefore = await addBtn.evaluate(
    (el, other) => Boolean(el.compareDocumentPosition(other as Node) & Node.DOCUMENT_POSITION_FOLLOWING),
    comboHandle,
  );
  expect(addBefore).toBe(true);

  // Type-to-filter narrows options.
  await sheet.getByLabel(/Search customers/).fill("Ramesh");
  await combo.click();
  await expect(page.getByRole("option", { name: /Ramesh Gupta/ })).toBeVisible();
  await expect(page.getByRole("option", { name: /Priya Nair/ })).toHaveCount(0);
  await page.getByRole("option", { name: /Ramesh Gupta/ }).click();

  // Selected customer name occurs exactly once in the sheet.
  const text = await sheet.innerText();
  const occurrences = text.split("Ramesh Gupta").length - 1;
  expect(occurrences).toBe(1);
});

test("D3+D4 khata receipt: On Khata badge, Credit-Khata line, customer name", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Credit-Khata" }).click();
  await page.getByRole("combobox", { name: "Customer" }).click();
  await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
  await expect(receipt.locator('[data-variant="warning"]', { hasText: "On Khata" })).toBeVisible();
  await expect(receipt.getByText("Paid", { exact: true })).toHaveCount(0);
  await expect(receipt.getByText(/Payment\s+Credit-Khata/)).toBeVisible();
  await expect(receipt.getByText("Ramesh Gupta", { exact: true })).toBeVisible();
});

test("D3+D4 cash receipt counter-witness: Paid badge, no On Khata, Walk-in line", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  const receipt = page.getByRole("heading", { name: "58mm Thermal Receipt" }).locator("..");
  await expect(receipt.locator('[data-variant="success"]', { hasText: "Paid" })).toBeVisible();
  await expect(receipt.getByText("On Khata", { exact: true })).toHaveCount(0);
  await expect(receipt.getByText(/Payment\s+cash/)).toBeVisible();
  await expect(receipt.getByText("Walk-in", { exact: true })).toBeVisible();
});

test("D5 theme vs color mode: independent controls, persistence, DOM effect, corrupted fallback", async ({ page }) => {
  const bodyBg = () => page.evaluate(() => {
    const el = document.querySelector(".astryx-app-shell") ?? document.body;
    return getComputedStyle(el).backgroundColor;
  });
  const lightBg = await bodyBg();

  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-color-mode"))).toBe("dark");
  await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
  const darkBg = await bodyBg();
  expect(darkBg).not.toBe(lightBg);

  await page.reload();
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
  expect(await bodyBg()).toBe(darkBg);

  // b-10: theme selector lives in Account -> Store Settings; toggling leaves color mode unchanged.
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await page.getByRole("combobox", { name: "Theme" }).click();
  await page.getByRole("option", { name: "Y2K", exact: true }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
  expect(await page.evaluate(() => localStorage.getItem("hk-color-mode"))).toBe("dark");
  expect(await page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
  await page.keyboard.press("Escape");

  // Switching mode leaves theme unchanged.
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-color-mode"))).toBe("light");
  expect(await page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
  await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("light");

  // Corrupted mode slug fails closed to light; other key (theme) preserved.
  await page.evaluate(() => { localStorage.setItem("hk-color-mode", "bogus"); });
  await page.reload();
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("light");
  expect(await page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
});

test("D5 corrupted theme slug fails closed to stone; other key preserved", async ({ page }) => {
  await page.evaluate(() => { localStorage.setItem("hk-color-mode", "dark"); localStorage.setItem("hk-theme", "bogus"); });
  await page.reload();
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  // theme falls back to stone (visible in Account -> Store Settings selector)
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "Theme" })).toContainText("Stone");
  await page.keyboard.press("Escape");
  // mode 'dark' is still applied (other key preserved)
  await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
});

test("D6#9 empty cart: Hold Bills heading fully visible at 390x844", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) >= 1024, "mobile viewport witness");
  const heading = page.getByRole("heading", { name: "Held Bills (0/3)" });
  await expect(heading).toBeVisible();
  await heading.scrollIntoViewIfNeeded();
  const box = await heading.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.y + box!.height).toBeLessThanOrEqual(844);
});

test("D6#10 desktop inventory: nowrap header/price cells, table narrower than viewport, buttons >=44px", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024, "desktop viewport witness");
  await page.goto("/inventory");
  await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
  const table = page.locator("table").first();
  await expect(table).toBeVisible();

  const headerWs = await table.locator("th").evaluateAll((els) => els.map((e) => getComputedStyle(e).whiteSpace));
  expect(headerWs.length).toBeGreaterThan(0);
  for (const ws of headerWs) expect(ws).toBe("nowrap");

  const priceWs = await table.locator("tbody tr td:nth-child(4)").evaluateAll((els) => els.map((e) => getComputedStyle(e).whiteSpace));
  expect(priceWs.length).toBeGreaterThan(0);
  for (const ws of priceWs) expect(ws).toBe("nowrap");

  const tableBox = await table.boundingBox();
  expect(tableBox).not.toBeNull();
  // b-10: /inventory lifts the 26.25rem clamp above 768px; table may span the
  // full viewport but must never overflow it or clip its action buttons.
  expect(tableBox!.width).toBeLessThanOrEqual(1280);
  expect(tableBox!.x).toBeGreaterThanOrEqual(0);
  expect(tableBox!.x + tableBox!.width).toBeLessThanOrEqual(1280);

  const buttons = table.getByRole("button", { name: /^(Restock|Edit|Details) / });
  const count = await buttons.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i += 1) {
    const btn = buttons.nth(i);
    await expect(btn).toBeVisible();
    const box = await btn.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
});
