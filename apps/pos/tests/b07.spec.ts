import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "fs";
import { join } from "path";
import { MockPosApi, MAX_CUSTOMERS, fyScopeKeyFromUtcMs, formatInvoiceNo } from "../src/services/posApi";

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

test.beforeEach(async ({ page }) => {
  await resetPage(page);
});

test("D2: no icon-library import in src or package manifest", async () => {
  const src = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
  const pkg = readFileSync(join(process.cwd(), "package.json"), "utf8");
  expect(src).not.toContain("lucide-react");
  expect(pkg).not.toContain("lucide-react");
});

test("D1+D2 bottom nav: nav landmark, 4 buttons, active pill, custom SVG attrs, no data-lucide", async ({ page }) => {
  const nav = page.locator('nav[aria-label="Primary navigation"]');
  await expect(nav).toBeVisible();
  await expect(nav.getByRole("button")).toHaveCount(4);
  for (const label of ["Bill", "Stock", "Khata", "Acc"]) {
    await expect(nav.getByRole("button", { name: label, exact: true })).toBeVisible();
  }
  const billBtn = nav.getByRole("button", { name: "Bill", exact: true });
  const svg = billBtn.locator("svg").first();
  await expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
  await expect(svg).toHaveAttribute("fill", "none");
  await expect(svg).toHaveAttribute("stroke", "currentColor");
  await expect(svg).toHaveAttribute("stroke-width", "2");
  await expect(svg).toHaveAttribute("stroke-linecap", "round");
  await expect(svg).toHaveAttribute("stroke-linejoin", "round");
  // Active pill: non-transparent background on the pill span around the icon.
  const pillBgs = await billBtn.locator("span").evaluateAll((els) =>
    els.map((el) => getComputedStyle(el).backgroundColor),
  );
  expect(pillBgs.some((bg) => bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent")).toBe(true);
  await expect(nav.locator("[data-lucide]")).toHaveCount(0);
});

test("D4 search Popover trigger is a button and raises no Astryx trigger warning", async ({ page }) => {
  const warnings: string[] = [];
  page.on("console", (msg) => {
    if (/children must contain a <button>/.test(msg.text()) || /Popover.*must reference a <button>/.test(msg.text())) {
      warnings.push(msg.text());
    }
  });
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await expect(page.getByTestId("autocomplete-row").first()).toBeVisible();
  const trigger = page.getByRole("button", { name: "Show search results" });
  await expect(trigger).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
  await expect(page.getByText(/1 pcs • ₹28\.00/).first()).toBeVisible();
  expect(warnings).toEqual([]);
});

test("D5 theme toggle persists stone/y2k in localStorage and survives reload", async ({ page }) => {
  test.setTimeout(60_000);
  // b-10: Stone/Y2K theme selector moved from top bar to Account -> Store Settings.
  await expect(page.getByRole("button", { name: /Switch to Y2K theme/ })).toHaveCount(0);
  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  const themeSel = page.getByRole("combobox", { name: "Theme" });
  await themeSel.click();
  await page.getByRole("option", { name: "Y2K", exact: true }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("y2k");
  await page.reload();
  await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await page.getByRole("combobox", { name: "Theme" }).click();
  await page.getByRole("option", { name: "Stone", exact: true }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("hk-theme"))).toBe("stone");
});

test("D3 desktop content is centered within a 420px column", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024, "desktop only");
  const box = await page.getByRole("heading", { name: "Billing" }).boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeLessThanOrEqual(420);
  expect(box!.x).toBeGreaterThanOrEqual((1280 - 420) / 2 - 2);
});

test("D6+D7+D8 customers: filter chips with counts, Due>Advance>Settled sort, Advance badge format", async ({ page }) => {
  await page.goto("/customers");
  await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
  for (const chip of ["All (5)", "Due (3)", "Advance (1)", "Settled (1)"]) {
    await expect(page.getByRole("button", { name: chip, exact: true })).toBeVisible();
  }
  const order = await page.evaluate(() => {
    const names = ["Ramesh Gupta", "Sunita Devi", "Imran Sheikh", "Priya Nair", "Arjun Patel"];
    const seen: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const text = (node.nodeValue ?? "").trim();
      if (names.includes(text) && !seen.includes(text)) seen.push(text);
    }
    return seen;
  });
  expect(order.slice(0, 3)).toEqual(["Ramesh Gupta", "Imran Sheikh", "Arjun Patel"]);
  expect(order).toContain("Priya Nair");
  expect(order[order.length - 1]).toBe("Sunita Devi");
  await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
  await expect(page.getByText(/Settled/).first()).toBeVisible();
  await page.getByRole("button", { name: "Advance (1)", exact: true }).click();
  await expect(page.getByRole("button", { name: "Record payment for Priya Nair" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toHaveCount(0);
  await page.getByRole("button", { name: "All (5)", exact: true }).click();
  await expect(page.getByRole("button", { name: "Record payment for Ramesh Gupta" })).toBeVisible();
});

test("D6 add-customer form creates a customer; invalid input fails inline (b-07b)", async ({ page }) => {
  await page.goto("/customers");
  await page.getByRole("button", { name: "Add customer" }).click();
  await page.getByLabel(/New customer name/).fill("B07 New Person");
  await page.getByLabel(/New customer phone/).fill("9999999999");
  await page.getByRole("button", { name: "Create customer" }).click();
  await expect(page.getByText("B07 New Person").first()).toBeVisible();
  // Blank name -> typed inline error, no row.
  await page.getByRole("button", { name: "Add customer" }).click();
  await page.getByLabel(/New customer name/).fill("   ");
  await page.getByLabel(/New customer phone/).fill("9999999999");
  await page.getByRole("button", { name: "Create customer" }).click();
  await expect(page.getByText("Customer name is required").first()).toBeVisible();
  // Bad phone digits -> typed inline error.
  await page.getByLabel(/New customer name/).fill("Bad Phone");
  await page.getByLabel(/New customer phone/).fill("123");
  await page.getByRole("button", { name: "Create customer" }).click();
  await expect(page.getByText("Invalid phone").first()).toBeVisible();
});

test("D6 created customer persists across reload (mock localStorage)", async ({ page }) => {
  await page.goto("/customers");
  await page.getByRole("button", { name: "Add customer" }).click();
  await page.getByLabel(/New customer name/).fill("B07 Persist Person");
  await page.getByLabel(/New customer phone/).fill("9999999999");
  await page.getByRole("button", { name: "Create customer" }).click();
  await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
  await expect(page.getByText("B07 Persist Person").first()).toBeVisible();
});

test("D7 checkout add-customer creates and auto-selects the new customer", async ({ page }) => {
  await page.goto("/bill");
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: /Add new customer/ }).click();
  await page.getByLabel(/New customer name/).fill("B07 Checkout Person");
  await page.getByLabel(/New customer phone/).fill("9999999999");
  await page.getByRole("button", { name: "Create customer" }).click();
  await expect(page.getByText(/B07 Checkout Person — Settled/).first()).toBeVisible();
});

test("D8 cap: mock seeded at MAX_CUSTOMERS=10000; next create fails max_customers, count unchanged", async () => {
  const map = new Map<string, string>();
  (globalThis as Record<string, unknown>).localStorage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => { map.set(k, v); },
    removeItem: (k: string) => { map.delete(k); },
    clear: () => { map.clear(); },
  };
  const api = new MockPosApi();
  const raw = map.get("hal-khata-pos-v1");
  expect(raw).not.toBeNull();
  const parsed = JSON.parse(raw!) as { customers: unknown[] };
  parsed.customers = Array.from({ length: MAX_CUSTOMERS }, (_, i) => ({ id: `c-cap-${i}`, name: `Cap ${i}`, phone: "", creditBalancePaise: 0 }));
  const payload = JSON.stringify(parsed);
  map.set("hal-khata-pos-v1", payload);
  // API seam: addCustomer at cap -> max_customers; count unchanged.
  const apiCapped = new MockPosApi();
  const over = await apiCapped.addCustomer({ name: "Too Many", phone: "9999999999" });
  expect(over.ok).toBe(false);
  if (!over.ok) expect(over.error.code).toBe("max_customers");
  const list = await apiCapped.listCustomers();
  expect(list.ok && list.value.length).toBe(MAX_CUSTOMERS);
});

test("D5 store settings Invoice Prefix saves and survives reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  const prefixInput = page.getByLabel(/Invoice Prefix/);
  await expect(prefixInput).toHaveValue("INV");
  await prefixInput.fill("RKSTO");
  await page.getByRole("button", { name: "Save settings" }).click();
  await page.reload();
  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await expect(page.getByLabel(/Invoice Prefix/)).toHaveValue("RKSTO");
});

test("D6 invoiceNo uses the saved prefix (RKSTO/<fy>/AA01)", async ({ page }) => {
  const map = new Map<string, string>();
  (globalThis as Record<string, unknown>).localStorage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => { map.set(k, v); },
    removeItem: (k: string) => { map.delete(k); },
    clear: () => { map.clear(); },
  };
  const api = new MockPosApi();
  const raw = map.get("hal-khata-pos-v1");
  expect(raw).not.toBeNull();
  const parsed = JSON.parse(raw!) as { storeSettings: { invoicePrefix?: string }; licenseKey?: string };
  parsed.storeSettings.invoicePrefix = "RKSTO";
  parsed.licenseKey = mockLicenseKey();
  const payload = JSON.stringify(parsed);
  await page.goto("/bill");
  await page.evaluate((json: string) => { localStorage.setItem("hal-khata-pos-v1", json); }, payload);
  await page.reload();
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(new RegExp(`Invoice ${formatInvoiceNo("RKSTO", fyScopeKeyFromUtcMs(Date.now()), 1)}`))).toBeVisible();
});

test("D9+D10 khata BottomSheet format and record-payment inline parser", async ({ page }) => {
  await page.goto("/customers");
  await page.getByRole("button", { name: "View khata for Ramesh Gupta" }).click();
  await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toBeVisible();
  await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Charge/).first()).toBeVisible();
  await expect(page.getByText(/\+₹2450\.00/).first()).toBeVisible();
  await page.getByRole("button", { name: "Close khata" }).click();
  await expect(page.getByRole("heading", { name: "Khata — Ramesh Gupta" })).toHaveCount(0);

  await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
  await page.getByLabel(/Amount/).fill("abc");
  await page.getByRole("button", { name: "Record payment", exact: true }).click();
  await expect(page.getByText(/Enter valid amount/).first()).toBeVisible();
  await page.getByLabel(/Amount/).fill("100");
  await page.getByRole("button", { name: "Record payment", exact: true }).click();
  await expect(page.getByText(/Balance ₹2350\.00/).first()).toBeVisible();
});

test("D11 inventory: mobile 2-row cards, desktop table with 3 actions", async ({ page }) => {
  await page.goto("/inventory");
  await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
  const width = page.viewportSize()?.width ?? 1280;
  if (width < 768) {
    await expect(page.locator("table")).toHaveCount(0);
    await expect(page.getByText("Tata Salt 1kg").first()).toBeVisible();
    await expect(page.getByText("OK").first()).toBeVisible();
  } else {
    await expect(page.locator("table").first()).toBeVisible();
  }
  for (const action of ["Restock Tata Salt 1kg", "Edit Tata Salt 1kg", "Details Tata Salt 1kg"]) {
    await expect(page.getByRole("button", { name: action }).first()).toBeVisible();
  }
});

test("D12 packaged stepper steps by 1 and trash icon removes the line", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await expect(page.getByText(/1 pcs • ₹28\.00/).first()).toBeVisible();
  await page.getByRole("button", { name: /Increase quantity of Tata Salt/ }).click();
  await expect(page.getByText(/2 pcs •/).first()).toBeVisible();
  await page.getByRole("button", { name: /Decrease quantity of Tata Salt/ }).click();
  await expect(page.getByText(/1 pcs •/).first()).toBeVisible();
  await page.getByRole("button", { name: /Remove Tata Salt/ }).click();
  await expect(page.getByText(/Cart is empty/).first()).toBeVisible();
});

test("D12 loose g item: editable decimal qty, + steps by 100 (250 -> 350)", async ({ page }) => {
  await page.goto("/inventory");
  await page.getByRole("button", { name: "Add product" }).click();
  await page.getByLabel(/Product name/).fill("B07 Jeera Loose");
  await page.getByLabel(/Selling price/).fill("10");
  await page.getByLabel(/MRP/).fill("12");
  await page.getByLabel(/Cost/).fill("6");
  await page.getByLabel(/Stock qty/).fill("1000");
  await page.getByRole("combobox", { name: "Unit" }).click();
  await page.getByRole("option", { name: "g", exact: true }).click();
  await page.getByRole("button", { name: "Save product" }).click();
  await expect(page.getByText(/B07 Jeera Loose/).first()).toBeVisible();

  await page.goto("/bill");
  await addProduct(page, "B07 Jeera", "B07 Jeera Loose");
  await page.getByRole("button", { name: /Edit quantity of B07 Jeera Loose/ }).click();
  await page.getByLabel(/Quantity/).fill("250");
  await page.getByRole("button", { name: "Save quantity" }).click();
  await expect(page.getByText(/250 g •/).first()).toBeVisible();
  await page.getByRole("button", { name: /Increase quantity of B07 Jeera Loose/ }).click();
  await expect(page.getByText(/350 g •/).first()).toBeVisible();
});

test("D13+D14 checkout combobox search, Advance+Khata fail-closed, Walk-in, GST/discount labels", async ({ page }) => {
  await addProduct(page, "Parle-G", "Parle-G Biscuits");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByLabel(/Search customers/).fill("Priya");
  await page.getByRole("combobox", { name: "Customer" }).click();
  await expect(page.getByRole("option", { name: /Priya Nair/ })).toBeVisible();
  await expect(page.getByRole("option", { name: /Ramesh Gupta/ })).toHaveCount(0);
  await page.getByRole("option", { name: /Priya Nair/ }).click();
  await expect(page.getByText(/Advance ₹500\.00/).first()).toBeVisible();
  await page.getByRole("button", { name: "Credit-Khata" }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByText(/Advance customers cannot use Khata/).first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Confirm checkout" })).toBeVisible();

  await page.getByRole("combobox", { name: "Customer" }).click();
  await page.getByRole("option", { name: "Walk-in", exact: true }).click();
  await page.getByRole("button", { name: "Cash", exact: true }).click();
  await expect(page.getByText(/Incl\. CGST ₹\d+\.\d{2} • Incl\. SGST ₹\d+\.\d{2}/).first()).toBeVisible();
  await page.getByLabel(/Discount/).fill("10");
  await expect(page.getByText(/Discount\s*−₹10\.00/).first()).toBeVisible();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
});

test("D13 stale customerId fails closed at the api seam (not_found, never Walk-in)", async () => {
  const map = new Map<string, string>();
  (globalThis as Record<string, unknown>).localStorage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => { map.set(k, v); },
    removeItem: (k: string) => { map.delete(k); },
    clear: () => { map.clear(); },
  };
  const api = new MockPosApi();
  await api.licenseVerify(mockLicenseKey());
  await api.addToCart("p-2", 1);
  const stale = await api.checkout({ paymentMode: "credit_khata", customerId: "ghost-customer" });
  expect(stale.ok).toBe(false);
  if (!stale.ok) expect(stale.error.code).toBe("not_found");
  // Explicit Walk-in (no customerId) is the only null path and still succeeds.
  const walkin = await api.checkout({ paymentMode: "cash" });
  expect(walkin.ok).toBe(true);
});

test("D15 history: Walk-in label, local date, no duplicate WhatsApp inside expanded receipt", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await page.getByRole("button", { name: "History", exact: true }).click();
  await page.getByRole("button", { name: "Open History page", exact: true }).click();
  await expect(page.getByText(/Walk-in/).first()).toBeVisible();
  await expect(page.getByText(/\d{2} [A-Z][a-z]{2} \d{4}, \d{2}:\d{2} [AP]M • Walk-in • cash/).first()).toBeVisible();
  await page.getByRole("button", { name: new RegExp(`View ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" }).first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Share on WhatsApp", exact: true })).toHaveCount(0);
  await expect(page.getByRole("button", { name: new RegExp(`Share on WhatsApp ${formatInvoiceNo("INV", fyScopeKeyFromUtcMs(Date.now()), 1)}`) })).toBeVisible();
});

test("D16 account page: flat rows, one default-closed Drive/Backup accordion, Not connected badge, no Disconnect, no Invoice Settings", async ({ page }) => {
  await page.getByRole("button", { name: "Acc", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  // b-10: flat rows + single default-closed accordion holding Drive Sync + Offline Backup.
  for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
    await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
  }
  await expect(page.getByText(/Legal:/)).toBeVisible();
  await expect(page.getByText(/Invoice Settings/)).toHaveCount(0);
  await expect(page.getByText("Not connected").first()).toBeVisible();
  await expect(page.getByRole("button", { name: /Disconnect Google Drive/ })).toHaveCount(0);
  // Accordion default closed: Drive + Offline Backup contents hidden.
  const acc = page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true });
  await expect(acc).toBeVisible();
  await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
  await acc.click();
  await expect(page.getByText("Google Drive Sync")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Offline Backup", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Export backup" })).toBeVisible();
  // Single open accordion: clicking collapses again.
  await acc.click();
  await expect(page.getByRole("button", { name: "Export backup" })).toBeHidden();
  await page.locator('nav[aria-label="Primary navigation"]').getByRole("button", { name: "Bill", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Account" })).toHaveCount(0);
});
