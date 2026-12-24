import { test, expect, type Page } from "@playwright/test";
import {
  MockPosApi, LICENSE_EXPIRED, ENTITLEMENT_REQUIRED, CLOCK_ROLLBACK, LICENSE_GRACE_DAYS,
} from "../src/services/posApi";

const MSG_ENTITLEMENT = "No license key installed; visit the account manager for more info.";
const MSG_EXPIRED = "Your key has expired; visit the account manager for more info.";
const MSG_ROLLBACK = "Clock moved backward; license check blocked.";
const MSG_BAD_SIG = "Invalid license key signature.";
const MSG_BAD_DATES = "Invalid lease dates.";

function toIsoSec(ms: number): string {
  return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
}

function b64url(input: string | Uint8Array): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function makeKey(issuedMs: number, expiresMs: number, plan = "pro", sigByte = 7): string {
  const json = JSON.stringify({ issued_at: toIsoSec(issuedMs), expires_at: toIsoSec(expiresMs), plan });
  const sig = new Uint8Array(64).fill(sigByte);
  return `${b64url(json)}.${b64url(sig)}`;
}

function validKey(): string {
  const now = Date.now();
  return makeKey(now - 60_000, now + (LICENSE_GRACE_DAYS - 1) * 86_400_000);
}

function expiredKey(): string {
  const now = Date.now();
  return makeKey(now - 2 * 86_400_000, now - 86_400_000);
}

function tamperedSigKey(key: string): string {
  const [jsonPart] = key.split(".");
  // Structural tamper: bad base64url signature segment -> invalid signature.
  return `${jsonPart}.***bad-signature***`;
}

async function patchLicenseState(
  page: Page,
  licenseKey: string,
  lease?: { license_key: string; last_seen: string; expires_at: string } | null,
) {
  await page.evaluate(({ key, leaseVal }) => {
    const raw = localStorage.getItem("hal-khata-pos-v1");
    const st = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    st.licenseKey = key;
    if (leaseVal) st.lease = leaseVal; else delete st.lease;
    localStorage.setItem("hal-khata-pos-v1", JSON.stringify(st));
  }, { key: licenseKey, leaseVal: lease ?? null });
  await page.reload();
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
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

async function activateKey(page: Page, key: string) {
  await page.getByLabel(/License key/).fill(key);
  await page.getByRole("button", { name: "Activate license", exact: true }).click();
}

async function addTataSalt(page: Page) {
  await page.getByLabel(/Search products/).fill("Tata Salt");
  await page.getByRole("button", { name: "Add Tata Salt 1kg" }).click();
}

// Runs an API-level MockPosApi check with an isolated fake localStorage and
// restores the previous global storage afterwards.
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

// ---------- D1: Google Account = backup only (works with NO license) ----------

test("D1 no license: Drive backup/restore and Offline Backup stay open", async ({ page }) => {
  test.setTimeout(60_000);
  await freshPage(page, false);
  await expect(page.getByText(MSG_ENTITLEMENT)).toBeVisible();
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  await page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true }).click();
  await page.getByLabel(/Google Client ID/).fill("test-client");
  await page.getByRole("button", { name: "Connect Google Drive", exact: true }).click();
  await expect(page.getByText(/Google Account: mock\.user@gmail\.com/)).toBeVisible();
  await page.getByRole("button", { name: "Backup to Google Drive Now" }).click();
  await expect(page.getByText(/Google Drive backup created:/).first()).toBeVisible();
  await page.getByRole("button", { name: "Export backup", exact: true }).click();
  await expect(page.getByText(/Backup exported:/).first()).toBeVisible();
  await page.getByRole("button", { name: "Restore backup", exact: true }).click();
  await expect(page.getByText(/Backup restored:/).first()).toBeVisible();
  // No license was installed anywhere in this flow.
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { licenseKey?: string });
  expect(state.licenseKey).toBeUndefined();
});

// ---------- D2+D3: /bill render-time gate, valid/tampered/expired key ----------

test("D2 /bill gate: missing key -> key entry; valid key -> bill creation works", async ({ page }) => {
  await freshPage(page, false);
  await expect(page.getByRole("heading", { name: "Enter your license key" })).toBeVisible();
  await expect(page.getByText(MSG_ENTITLEMENT)).toBeVisible();
  await expect(page.getByLabel(/Search products/)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Checkout", exact: true })).toHaveCount(0);

  await activateKey(page, validKey());
  await expect(page.getByLabel(/Search products/)).toBeVisible();
  const checkout = page.getByRole("button", { name: "Checkout", exact: true });
  await expect(checkout).toBeVisible();
  await expect(checkout).toBeDisabled();
  await addTataSalt(page);
  await expect(checkout).toBeEnabled();
  await checkout.click();
  await page.getByRole("button", { name: "Confirm checkout" }).click();
  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
});

test("D3 tampered signature rejected with 0 install; expired key shows LICENSE_EXPIRED", async ({ page }) => {
  await freshPage(page, false);
  await activateKey(page, tamperedSigKey(validKey()));
  await expect(page.getByText(MSG_BAD_SIG)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Enter your license key" })).toBeVisible();
  const afterBad = await page.evaluate(() => JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { licenseKey?: string });
  expect(afterBad.licenseKey).toBeUndefined();

  await activateKey(page, expiredKey());
  await expect(page.getByText(MSG_EXPIRED)).toBeVisible();
  await expect(page.getByLabel(/Search products/)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Checkout", exact: true })).toHaveCount(0);
});

test("D3 API: valid key, invalid signature/dates, expired, exact messages", async () => {
  await withFakeStorage(null, async (map) => {
    const api = new MockPosApi();
    const missing = await api.licenseCheck();
    expect(missing.ok && missing.value).toEqual({
      status: "missing", errorCode: ENTITLEMENT_REQUIRED, message: MSG_ENTITLEMENT,
    });

    const badSig = await api.licenseVerify("not-a-key");
    expect(badSig.ok).toBe(false);
    if (!badSig.ok) expect(badSig.error).toEqual({ code: "invalid_amount", message: MSG_BAD_SIG });

    const now = Date.now();
    const badDates = await api.licenseVerify(makeKey(now, now));
    expect(badDates.ok).toBe(false);
    if (!badDates.ok) expect(badDates.error).toEqual({ code: "invalid_amount", message: MSG_BAD_DATES });

    const tooLong = await api.licenseVerify(makeKey(now, now + (LICENSE_GRACE_DAYS + 1) * 86_400_000));
    expect(tooLong.ok).toBe(false);
    if (!tooLong.ok) expect(tooLong.error).toEqual({ code: "invalid_amount", message: MSG_BAD_DATES });

    const expired = await api.licenseVerify(expiredKey());
    expect(expired.ok && expired.value).toEqual({
      status: "expired", errorCode: LICENSE_EXPIRED, message: MSG_EXPIRED,
    });

    const good = await api.licenseVerify(validKey());
    expect(good.ok && good.value.status).toBe("valid");
    const check = await api.licenseCheck();
    expect(check.ok && check.value.status).toBe("valid");
    const raw = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as { licenseKey?: string; lease?: { last_seen?: string } };
    expect(raw.licenseKey).toBeTruthy();
    expect(raw.lease?.last_seen).toBeTruthy();

    const lease = await api.licenseLease({ license_key: raw.licenseKey! });
    expect(lease.ok).toBe(true);
    if (lease.ok) expect(lease.value.license_key).toBe(raw.licenseKey);
  });
});

// ---------- D4: monotonic clock-rollback guard ----------

test("D4 rollback: seeded future last_seen -> CLOCK_ROLLBACK notice, bill blocked", async ({ page }) => {
  await freshPage(page, false);
  const key = validKey();
  const now = Date.now();
  const expires = toIsoSec(now + (LICENSE_GRACE_DAYS - 1) * 86_400_000);
  const lastSeen = toIsoSec(now + 3_600_000);
  await patchLicenseState(page, key, { license_key: key, last_seen: lastSeen, expires_at: expires });
  await expect(page.getByText(MSG_ROLLBACK)).toBeVisible();
  await expect(page.getByLabel(/Search products/)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Checkout", exact: true })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Enter your license key" })).toHaveCount(0);
});

test("D4 API: rollback code on check and lease; normal forward time valid", async () => {
  const now = Date.now();
  const key = validKey();
  const expires = toIsoSec(now + (LICENSE_GRACE_DAYS - 1) * 86_400_000);
  await withFakeStorage({
    licenseKey: key,
    lease: { license_key: key, last_seen: toIsoSec(now + 60_000), expires_at: expires },
  }, async () => {
    const api = new MockPosApi();
    const check = await api.licenseCheck();
    expect(check.ok && check.value).toEqual({
      status: "clock_rollback", errorCode: CLOCK_ROLLBACK, message: MSG_ROLLBACK,
    });
    const lease = await api.licenseLease({ license_key: key });
    expect(lease.ok).toBe(false);
    if (!lease.ok) expect(lease.error).toEqual({ code: "clock_rollback", message: MSG_ROLLBACK });
  });
  await withFakeStorage({
    licenseKey: expiredKey(),
  }, async () => {
    const api = new MockPosApi();
    const check = await api.licenseCheck();
    expect(check.ok && check.value).toEqual({
      status: "expired", errorCode: LICENSE_EXPIRED, message: MSG_EXPIRED,
    });
  });
});

// ---------- D5: typed errors surface inline (no toast) ----------

test("D5 inline typed errors: invalid signature and expired are rendered inline", async ({ page }) => {
  await freshPage(page, false);
  await activateKey(page, tamperedSigKey(validKey()));
  await expect(page.getByText(MSG_BAD_SIG)).toBeVisible();
  await activateKey(page, expiredKey());
  await expect(page.getByText(MSG_EXPIRED)).toBeVisible();
  // No toast dialog used for license errors.
  await expect(page.locator('dialog[aria-label="Toast"]')).toHaveCount(0);
});

// ---------- D6: neutral anti-steering copy ----------

test("D6 neutral copy: zero prices/URLs/CTA, no Free badge; expired copy neutral", async ({ page }) => {
  await freshPage(page, false);
  const gateText = await page.locator("body").innerText();
  expect(gateText).toContain(MSG_ENTITLEMENT);
  expect(gateText).not.toMatch(/₹/);
  expect(gateText).not.toMatch(/http/i);
  expect(gateText).not.toMatch(/wa\.me/i);
  expect(gateText).not.toMatch(/\bbuy\b/i);
  expect(gateText).not.toMatch(/\bfree\b/i);
  expect(gateText).not.toMatch(/\bprice\b/i);
  if (/Ultra/.test(gateText)) expect(gateText).toContain("Coming soon");

  await activateKey(page, expiredKey());
  await expect(page.getByText(MSG_EXPIRED)).toBeVisible();
  const expiredText = await page.locator("body").innerText();
  expect(expiredText).not.toMatch(/₹/);
  expect(expiredText).not.toMatch(/http/i);
  expect(expiredText).not.toMatch(/wa\.me/i);
  expect(expiredText).not.toMatch(/\bfree\b/i);
});

// ---------- D7: Free/Unblocked vs Gated matrix ----------

test("D7 no license: History/Stock/Khata/Account open; only bill creation gated", async ({ page }) => {
  await freshPage(page, false);
  const nav = page.locator('nav[aria-label="Primary navigation"]');
  for (const label of ["Bill", "Stock", "Khata", "Acc"]) {
    await expect(nav.getByRole("button", { name: label, exact: true })).toBeVisible();
  }
  await nav.getByRole("button", { name: "Stock", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Inventory" })).toBeVisible();
  await nav.getByRole("button", { name: "Khata", exact: true }).click();
  await expect(page.getByRole("heading", { name: /Customers/ })).toBeVisible();
  await nav.getByRole("button", { name: "Bill", exact: true }).click();
  await expect(page.getByText(MSG_ENTITLEMENT)).toBeVisible();
  await expect(page.getByLabel(/Search products/)).toHaveCount(0);

  // History opens from Bill header with no license.
  await page.getByRole("button", { name: "History", exact: true }).click();
  await expect(page.getByRole("heading", { name: "History", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Close history", exact: true }).click();

  // Account flat rows + one default-closed accordion + legal footer.
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Account" })).toBeVisible();
  for (const row of ["Settings", "Insights", "CA Reports", "Dashboard", "Feedback", "Help"]) {
    await expect(page.getByText(row, { exact: true }).first()).toBeVisible();
  }
  await expect(page.getByText(/Legal:/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Drive Sync & Offline Backup", exact: true })).toBeVisible();
  await expect(page.getByLabel(/Google Client ID/)).toBeHidden();
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { licenseKey?: string });
  expect(state.licenseKey).toBeUndefined();
});

// ---------- D8: max held bills selector display-only ----------

test("D8 Settings max held bills 1-10 default 3 persists frontend-only; strip stays /3", async ({ page }) => {
  await freshPage(page, true);
  await page.getByRole("button", { name: "Account", exact: true }).click();
  await page.getByRole("button", { name: "Open Store Settings", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Store Settings" })).toBeVisible();
  const sel = page.getByRole("combobox", { name: "Max held bills" });
  await expect(sel).toBeVisible();
  await expect(sel).toContainText("3");
  await sel.click();
  await expect(page.getByRole("option")).toHaveCount(10);
  await page.getByRole("option", { name: "5", exact: true }).click();
  await page.getByRole("button", { name: "Save settings" }).click();
  const saved = await page.evaluate(() => {
    const raw = JSON.parse(localStorage.getItem("hal-khata-pos-v1") ?? "{}") as { storeSettings?: { maxHeldBills?: number; max_held_bills?: number } };
    return raw.storeSettings;
  });
  expect(saved?.maxHeldBills).toBe(5);
  expect(saved?.max_held_bills).toBe(5);
  await expect(page.getByRole("heading", { name: "Held Bills (0/3)" })).toBeVisible();
});

// ---------- D9: receipt labels preserved ----------

test("D9 receipt: On Khata + Credit-Khata + Incl. CGST/SGST labels preserved", async ({ page }) => {
  await freshPage(page, true);
  await addTataSalt(page);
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
  await expect(page.getByText(/Incl\. CGST/).first()).toBeVisible();
  await expect(page.getByText(/Incl\. SGST/).first()).toBeVisible();
});
