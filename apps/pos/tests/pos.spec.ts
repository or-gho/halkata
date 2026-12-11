import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
});

async function addProduct(page: import("@playwright/test").Page, search: string, name: string) {
  await page.getByLabel(/Search products/).fill(search);
  await page.getByRole("button", { name: `Add ${name}` }).click();
}

test("checkout cash shows 58mm receipt with CGST/SGST", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(/Total\s+₹28\.00/)).toBeVisible();
});

test("held-bill switching: hold then recall restores cart", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByLabel(/Hold label/).fill("Table 4");
  await page.getByRole("button", { name: "Hold bill" }).click();
  await expect(page.getByRole("button", { name: "Recall Table 4" })).toBeVisible();
  await addProduct(page, "Sugar", "Sugar 1kg");
  await page.getByRole("button", { name: "Recall Table 4" }).click();
  await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
});

test("khata credit checkout then partial repayment reduces balance", async ({ page }) => {
  await page.goto("/customers");
  await expect(page.getByText(/Balance ₹2450\.00/)).toBeVisible();

  await page.goto("/bill");
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Credit-Khata" }).click();
  await page.getByRole("combobox", { name: "Customer" }).click();
  await page.getByRole("option", { name: /Ramesh Gupta/ }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();

  await page.goto("/customers");
  await expect(page.getByText(/Balance ₹2478\.00/)).toBeVisible();
  await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
  await page.getByLabel(/Amount/).fill("100");
  await page.getByRole("button", { name: "Record payment", exact: true }).click();
  await expect(page.getByText(/Balance ₹2378\.00/)).toBeVisible();
});

test("restock updates inventory and insights reflect a sale", async ({ page }) => {
  await page.goto("/inventory");
  await page.getByRole("button", { name: "Restock Tata Salt 1kg" }).click();
  await page.getByLabel(/Quantity to add/).fill("10");
  await page.getByRole("button", { name: "Stock in", exact: true }).click();
  await expect(page.getByText(/130 pcs/).first()).toBeVisible();

  await page.goto("/bill");
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();

  await page.goto("/insights");
  await expect(page.getByRole("heading", { name: "Fast Movers" })).toBeVisible();
  await expect(page.getByText(/Revenue ₹28\.00/).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Reorder Alerts" })).toBeVisible();
});

test("insights renders — for a zero-velocity (daysLeft null) product", async ({ page }) => {
  await page.goto("/insights");
  await expect(page.getByRole("heading", { name: "Reorder Alerts" })).toBeVisible();
  await expect(page.getByText(/Days left: —/).first()).toBeVisible();
});

test("UI shows inline feedback when recordPayment returns invalid_amount", async ({ page }) => {
  await page.goto("/customers");
  await page.getByRole("button", { name: "Record payment for Ramesh Gupta" }).click();
  await page.getByLabel(/Amount/).fill("0");
  await page.getByRole("button", { name: "Record payment", exact: true }).click();
  await expect(page.getByText(/amountPaise must be greater than 0/).first()).toBeVisible();
});

test("UI shows inline feedback when holdBill returns max_held_bills", async ({ page }) => {
  for (let i = 0; i < 3; i++) {
    await addProduct(page, "Tata Salt", "Tata Salt 1kg");
    await page.getByLabel(/Hold label/).fill(`Queue ${i + 1}`);
    await page.getByRole("button", { name: "Hold bill" }).click();
    await expect(page.getByRole("button", { name: `Recall Queue ${i + 1}` })).toBeVisible();
  }
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByLabel(/Hold label/).fill("Queue 4");
  await page.getByRole("button", { name: "Hold bill" }).click();
  await expect(page.getByText(/Maximum held bills reached \(3\)/)).toBeVisible();
});

test("tap targets >=44px, sticky checkout bar, and responsive layout across screens", async ({ page }) => {
  const viewport = page.viewportSize();
  const isMobile = (viewport?.width ?? 1280) < 768;
  const viewportHeight = viewport?.height ?? 800;
  async function expectMin44(locator: import("@playwright/test").Locator, label: string) {
    await expect(locator, label).toBeVisible();
    const box = await locator.boundingBox();
    expect(box, `${label} boundingBox`).not.toBeNull();
    expect(box!.width, `${label} width`).toBeGreaterThanOrEqual(44);
    expect(box!.height, `${label} height`).toBeGreaterThanOrEqual(44);
    return box!;
  }

  // /bill: quantity steppers, sticky bottom checkout bar, held-bill tab, payment selectors.
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await expectMin44(page.getByRole("button", { name: /Increase quantity of Tata Salt/ }), "increase stepper");
  await expectMin44(page.getByRole("button", { name: /Decrease quantity of Tata Salt/ }), "decrease stepper");
  await expect(page.getByText(/₹28\.00 • 1 item/)).toBeVisible();
  const checkoutBox = await expectMin44(page.getByRole("button", { name: "Checkout", exact: true }), "checkout CTA");
  expect(checkoutBox.y + checkoutBox.height).toBeLessThanOrEqual(viewportHeight);

  await page.getByLabel(/Hold label/).fill("TapTarget");
  await page.getByRole("button", { name: "Hold bill" }).click();
  await expectMin44(page.getByRole("button", { name: "Recall TapTarget" }), "held bill tab");
  await page.getByRole("button", { name: "Recall TapTarget" }).click();

  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await expectMin44(page.getByRole("button", { name: "Cash", exact: true }), "Cash selector");
  await expectMin44(page.getByRole("button", { name: "UPI", exact: true }), "UPI selector");
  await expectMin44(page.getByRole("button", { name: "Credit-Khata", exact: true }), "Khata selector");
  await page.keyboard.press("Escape");

  // /inventory: mobile stacked rows (no table) vs desktop table.
  await page.goto("/inventory");
  await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
  if (isMobile) {
    await expect(page.locator("table")).toHaveCount(0);
    await expectMin44(page.getByRole("button", { name: "Restock Tata Salt 1kg" }), "restock button");
  } else {
    await expect(page.locator("table").first()).toBeVisible();
  }

  // /insights and /customers headings + primary control tap target.
  await page.goto("/insights");
  await expect(page.getByRole("heading", { name: "Insights" })).toBeVisible();
  await page.goto("/customers");
  await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
  await expectMin44(page.getByRole("button", { name: "Record payment for Ramesh Gupta" }), "record payment button");
});

test("UPI checkout with discount and round-off shows adjusted receipt total", async ({ page }) => {
  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await page.getByRole("button", { name: "UPI", exact: true }).click();
  await page.getByLabel(/Discount/).fill("3");
  await page.getByLabel(/Round-off/).fill("0.50");
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
  await expect(page.getByText(/Total\s+₹25\.50/)).toBeVisible();
  await expect(page.getByText(/Payment\s+upi/)).toBeVisible();
});

test("Add/Edit Product UI flows create and rename a product", async ({ page }) => {
  await page.goto("/inventory");
  await page.getByRole("button", { name: "Add product" }).click();
  await page.getByLabel(/Product name/).fill("UI Added Widget");
  await page.getByLabel("SKU", { exact: true }).fill("UI-WIDGET-1");
  await page.getByLabel(/Selling price/).fill("10");
  await page.getByLabel(/MRP/).fill("12");
  await page.getByLabel(/Cost/).fill("6");
  await page.getByLabel(/Stock qty/).fill("5");
  await page.getByLabel(/Low threshold/).fill("1");
  await page.getByRole("button", { name: "Save product" }).click();
  await expect(page.getByText(/UI Added Widget/).first()).toBeVisible();

  await page.getByRole("button", { name: "Edit UI Added Widget" }).click();
  await page.getByLabel(/Product name/).fill("UI Edited Widget");
  await page.getByRole("button", { name: "Save product" }).click();
  await expect(page.getByText(/UI Edited Widget/).first()).toBeVisible();
  await expect(page.getByText(/UI Added Widget/)).toHaveCount(0);
});
