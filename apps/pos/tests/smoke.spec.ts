import { test, expect } from "@playwright/test";

test("app boots in mock mode", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#root")).toBeVisible();
});
