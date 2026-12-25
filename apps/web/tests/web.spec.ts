import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/download",
  "/pricing",
  "/support",
  "/legal/privacy",
  "/legal/terms",
  "/legal/refund",
];

test("D1 all 7 SPA routes render with HTTP 200 and zero console errors", async ({ page }) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(String(err)));

  for (const route of ROUTES) {
    const res = await page.goto(route, { waitUntil: "networkidle" });
    expect(res?.status(), `HTTP status for ${route}`).toBe(200);
    const bodyText = await page.locator("main").innerText();
    expect(bodyText.trim().length, `non-empty main on ${route}`).toBeGreaterThan(20);
  }

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test("D2 public GitHub Releases APK/Windows CTAs, WhatsApp link, Play Store Coming soon", async ({ page }) => {
  await page.goto("/download", { waitUntil: "networkidle" });
  const releaseLinks = page.locator('a[href^="https://github.com/or-gho/halkata/releases"]');
  expect(await releaseLinks.count()).toBeGreaterThanOrEqual(2);
  await expect(page.getByText(/Coming soon/i).first()).toBeVisible();

  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator('a[href^="https://wa.me/"]').first()).toBeVisible();
});

test("D3 real screenshots render with naturalWidth > 0", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const imgs = page.locator('img[src^="/screenshots/"]');
  const count = await imgs.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const img = imgs.nth(i);
    await img.scrollIntoViewIfNeeded();
    const width = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(width, `screenshot ${i} naturalWidth`).toBeGreaterThan(0);
  }
});

test("D9 legal privacy explicitly discloses drive.appdata and support email", async ({ page }) => {
  await page.goto("/legal/privacy", { waitUntil: "networkidle" });
  await expect(page.locator("main")).toContainText("drive.appdata");
  await expect(page.locator("main")).toContainText("support@halkhata.example");

  await page.goto("/legal/terms", { waitUntil: "networkidle" });
  await expect(page.locator("main")).toContainText(/2/);

  await page.goto("/legal/refund", { waitUntil: "networkidle" });
  await expect(page.locator("main")).toContainText("support@halkhata.example");
});

test("D11 pricing page shows Monthly ₹199 and Yearly ₹1,950 saving ₹438", async ({ page }) => {
  await page.goto("/pricing", { waitUntil: "networkidle" });
  const main = page.locator("main");
  await expect(main).toContainText("₹199");
  await expect(main).toContainText("₹1,950");
  await expect(main).toContainText("₹438");
  await expect(main).toContainText(/18%/);
});
