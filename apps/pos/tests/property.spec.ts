import { test, expect } from "@playwright/test";
import fc from "fast-check";
import {
  MockPosApi, previewInvoiceTotals, lineGrossPaise, lineGstPaiseFor,
  type Product, type CartItem,
} from "../src/services/posApi";

const GST = [0, 500, 1200, 1800, 2800] as const;

function b64url(input: string | Uint8Array): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : Buffer.from(input);
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function validMockLicenseKey(): string {
  const now = Date.now();
  const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  const json = JSON.stringify({ issued_at: iso(now - 60_000), expires_at: iso(now + 13 * 86_400_000), plan: "pro" });
  return `${b64url(json)}.${b64url(new Uint8Array(64).fill(7))}`;
}
function seedValidLicense(map: Map<string, string>) {
  new MockPosApi();
  const st = JSON.parse(map.get("hal-khata-pos-v1") ?? "{}") as Record<string, unknown>;
  st.licenseKey = validMockLicenseKey();
  delete st.lease;
  map.set("hal-khata-pos-v1", JSON.stringify(st));
}

// Fresh isolated MockPosApi state per test via the localStorage seam
// (storageGet prefers localStorage when present, so a fresh fake reseeds).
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
  return { api: new MockPosApi(), storage: fake, map };
}

const fractionalQty = fc.float({ min: Math.fround(0.25), max: 50, noNaN: true }).filter((v) => !Number.isInteger(v));
const productArb: fc.Arbitrary<Product> = fc.record({
  id: fc.integer({ min: 0, max: 1_000_000 }).map((n) => `prop-${n}`),
  name: fc.string({ minLength: 1, maxLength: 20 }),
  sku: fc.string({ minLength: 1, maxLength: 10 }),
  unit: fc.constantFrom("pcs" as const, "kg" as const, "g" as const, "ltr" as const),
  unitPricePaise: fc.integer({ min: 0, max: 1_000_000 }),
  gstRateBps: fc.constantFrom(...GST),
  stockQty: fc.integer({ min: 0, max: 1000 }),
  lowThreshold: fc.integer({ min: 0, max: 100 }),
  costPaise: fc.integer({ min: 0, max: 1_000_000 }),
}).map((p) => ({ ...p, mrpPaise: p.unitPricePaise + 100 }));

test("locked paise formulas hold for arbitrary carts", async () => {
  fc.assert(fc.property(
    fc.array(productArb, { maxLength: 8 }),
    fc.array(fc.record({
      qty: fc.float({ min: Math.fround(0.01), max: 100, noNaN: true }),
      discountPaise: fc.integer({ min: 0, max: 500000 }),
      roundOffPaise: fc.integer({ min: -1000, max: 1000 }),
    }), { maxLength: 8 }),
    (products, lines) => {
      const seen = new Set<string>();
      const items: CartItem[] = [];
      for (const [i, line] of lines.entries()) {
        const p = products[i % Math.max(1, products.length)];
        if (!p || seen.has(p.id)) continue;
        seen.add(p.id);
        items.push({ productId: p.id, qty: line.qty, unitPricePaise: p.unitPricePaise });
      }
      const discountPaise = lines[0]?.discountPaise ?? 0;
      const roundOffPaise = lines[0]?.roundOffPaise ?? 0;
      const t = previewInvoiceTotals(items, products, discountPaise, roundOffPaise);
      let subtotal = 0; let gst = 0;
      for (const item of items) {
        const p = products.find((x) => x.id === item.productId)!;
        const gross = Math.round(item.unitPricePaise * item.qty);
        expect(lineGrossPaise(item)).toBe(gross);
        expect(lineGstPaiseFor(gross, p.gstRateBps)).toBe(Math.round((gross * p.gstRateBps) / (10000 + p.gstRateBps)));
        subtotal += gross;
        gst += lineGstPaiseFor(gross, p.gstRateBps);
      }
      expect(t.subtotalPaise).toBe(subtotal);
      expect(t.gstPaise).toBe(gst);
      expect(t.cgstPaise + t.sgstPaise).toBe(t.gstPaise);
      expect(t.cgstPaise).toBe(Math.floor(t.gstPaise / 2));
      expect(t.totalPaise).toBe(Math.max(0, subtotal - discountPaise + roundOffPaise));
      expect(t.totalPaise).toBeGreaterThanOrEqual(0);
    },
  ), { numRuns: 200 });
});

test("MockPosApi checkout invariants hold for arbitrary valid sales", async () => {
  const { api } = freshApi();
  await fc.assert(fc.asyncProperty(
    fc.record({
      price: fc.integer({ min: 1, max: 100000 }),
      gstRateBps: fc.constantFrom(...GST),
      qty: fc.integer({ min: 1, max: 20 }),
      discountPaise: fc.integer({ min: 0, max: 5000 }),
      roundOffPaise: fc.integer({ min: -99, max: 99 }),
    }),
    async (sale) => {
      const created = await api.addProduct({
        name: "Prop Item", sku: `PROP-${sale.price}-${sale.qty}-${sale.gstRateBps}`,
        unit: "pcs", unitPricePaise: sale.price, mrpPaise: sale.price,
        gstRateBps: sale.gstRateBps, stockQty: 1000, lowThreshold: 1,
        costPaise: Math.min(sale.price, 1000),
      });
      expect(created.ok).toBe(true);
      if (!created.ok) return;
      const added = await api.addToCart(created.value.id, sale.qty);
      expect(added.ok).toBe(true);
      const inv = await api.checkout({ paymentMode: "cash", discountPaise: sale.discountPaise, roundOffPaise: sale.roundOffPaise });
      const gross = Math.round(sale.price * sale.qty);
      // b-03.1 airlocks: discount > subtotal or negative total -> invalid_amount.
      if (sale.discountPaise > gross || gross - sale.discountPaise + sale.roundOffPaise < 0) {
        expect(inv.ok).toBe(false);
        if (!inv.ok) expect(inv.error.code).toBe("invalid_amount");
        await api.clearCart();
        return;
      }
      expect(inv.ok).toBe(true);
      if (!inv.ok) return;
      const gst = Math.round((gross * sale.gstRateBps) / (10000 + sale.gstRateBps));
      expect(inv.value.subtotalPaise).toBe(gross);
      expect(inv.value.gstPaise).toBe(gst);
      expect(inv.value.cgstPaise + inv.value.sgstPaise).toBe(inv.value.gstPaise);
      expect(inv.value.totalPaise).toBe(gross - sale.discountPaise + sale.roundOffPaise);
    },
  ), { numRuns: 50 });
});

test("MockPosApi rejects invalid paise and empty-cart checkout without throwing", async () => {
  const { api } = freshApi();
  const bad = await api.recordPayment("c-1", 10.5);
  expect(bad.ok).toBe(false);
  if (!bad.ok) expect(bad.error.code).toBe("invalid_amount");
  const empty = await api.checkout({ paymentMode: "cash" });
  expect(empty.ok).toBe(false);
  if (!empty.ok) expect(empty.error.code).toBe("empty_cart");
  const hold = await api.holdBill("Empty");
  expect(hold.ok).toBe(false);
  if (!hold.ok) expect(hold.error.code).toBe("empty_cart");
});

test("qty rules: pcs rejects fractional, kg/g/ltr accept fractional (fast-check)", async () => {
  await fc.assert(fc.asyncProperty(
    fc.constantFrom("kg" as const, "g" as const, "ltr" as const),
    fractionalQty,
    async (unit, qty) => {
      const { api } = freshApi();
      const seeded = await api.listProducts();
      expect(seeded.ok).toBe(true);
      if (!seeded.ok) return;
      let product = seeded.value.find((p) => p.unit === unit);
      if (!product) {
        const created = await api.addProduct({
          name: `Qty ${unit}`, sku: `QTY-${unit}`, unit, unitPricePaise: 1000, mrpPaise: 1000,
          gstRateBps: 0, stockQty: 10000, lowThreshold: 0, costPaise: 500,
        });
        expect(created.ok).toBe(true);
        if (!created.ok) return;
        product = created.value;
      }
      const added = await api.addToCart(product.id, qty);
      expect(added.ok).toBe(true);
      const stocked = await api.stockIn(product.id, qty);
      expect(stocked.ok).toBe(true);
      // pcs rejects fractional qty on cart add, cart update, and stock-in.
      const pcs = seeded.value.find((p) => p.unit === "pcs")!;
      expect((await api.addToCart(pcs.id, qty)).ok).toBe(false);
      const badAdd = await api.addToCart(pcs.id, qty);
      if (!badAdd.ok) expect(badAdd.error.code).toBe("invalid_qty");
      await api.addToCart(pcs.id, 1);
      const badUpdate = await api.updateCartItem(pcs.id, qty);
      expect(badUpdate.ok).toBe(false);
      if (!badUpdate.ok) expect(badUpdate.error.code).toBe("invalid_qty");
      const badStock = await api.stockIn(pcs.id, qty);
      expect(badStock.ok).toBe(false);
      if (!badStock.ok) expect(badStock.error.code).toBe("invalid_qty");
    },
  ), { numRuns: 30 });
});

test("unitPricePaise > mrpPaise rejected on addProduct and updateProduct (fast-check)", async () => {
  const { api } = freshApi();
  await fc.assert(fc.asyncProperty(
    fc.integer({ min: 1, max: 500000 }),
    fc.integer({ min: 1, max: 500000 }),
    async (price, over) => {
      const badAdd = await api.addProduct({
        name: "Over MRP", sku: "OVER-MRP", unit: "pcs",
        unitPricePaise: price + over, mrpPaise: price, gstRateBps: 1200,
        stockQty: 1, lowThreshold: 0, costPaise: 1,
      });
      expect(badAdd.ok).toBe(false);
      if (!badAdd.ok) expect(badAdd.error.code).toBe("invalid_amount");
    },
  ), { numRuns: 30 });
  const created = await api.addProduct({
    name: "Patch Me", sku: "PATCH-ME", unit: "pcs",
    unitPricePaise: 10000, mrpPaise: 12000, gstRateBps: 0, stockQty: 5, lowThreshold: 1, costPaise: 5000,
  });
  expect(created.ok).toBe(true);
  if (!created.ok) return;
  await fc.assert(fc.asyncProperty(
    fc.integer({ min: 1, max: 500000 }),
    async (over) => {
      const badPrice = await api.updateProduct(created.value.id, { unitPricePaise: 12000 + over });
      expect(badPrice.ok).toBe(false);
      if (!badPrice.ok) expect(badPrice.error.code).toBe("invalid_amount");
      const badMrp = await api.updateProduct(created.value.id, { mrpPaise: 10000 - 1 });
      expect(badMrp.ok).toBe(false);
      if (!badMrp.ok) expect(badMrp.error.code).toBe("invalid_amount");
      void over;
    },
  ), { numRuns: 20 });
});

test("signed roundOffPaise accepted (negative/zero/positive), discountPaise < 0 rejected (fast-check)", async () => {
  const { api } = freshApi();
  const created = await api.addProduct({
    name: "RoundOff Item", sku: "RO-1", unit: "pcs",
    unitPricePaise: 100000, mrpPaise: 100000, gstRateBps: 0, stockQty: 100, lowThreshold: 0, costPaise: 1,
  });
  expect(created.ok).toBe(true);
  if (!created.ok) return;
  const id = created.value.id;
  await fc.assert(fc.asyncProperty(
    fc.record({
      roundOffPaise: fc.integer({ min: -100000, max: 100000 }),
      negDiscount: fc.integer({ min: -100000, max: -1 }),
    }),
    async ({ roundOffPaise, negDiscount }) => {
      expect((await api.addToCart(id, 1)).ok).toBe(true);
      const badDiscount = await api.checkout({ paymentMode: "cash", discountPaise: negDiscount });
      expect(badDiscount.ok).toBe(false);
      if (!badDiscount.ok) expect(badDiscount.error.code).toBe("invalid_amount");
      const nonSafe = await api.checkout({ paymentMode: "cash", roundOffPaise: Number.MAX_SAFE_INTEGER + 1 });
      expect(nonSafe.ok).toBe(false);
      if (!nonSafe.ok) expect(nonSafe.error.code).toBe("invalid_amount");
      const fractional = await api.checkout({ paymentMode: "cash", roundOffPaise: 1.5 });
      expect(fractional.ok).toBe(false);
      if (!fractional.ok) expect(fractional.error.code).toBe("invalid_amount");
      const inv = await api.checkout({ paymentMode: "cash", roundOffPaise });
      // b-03.1 D4: only |roundOffPaise| <= 99 is accepted.
      if (Math.abs(roundOffPaise) <= 99) {
        expect(inv.ok).toBe(true);
        if (inv.ok) expect(inv.value.totalPaise).toBe(100000 + roundOffPaise);
      } else {
        expect(inv.ok).toBe(false);
        if (!inv.ok) expect(inv.error.code).toBe("invalid_amount");
        await api.clearCart();
      }
    },
  ), { numRuns: 30 });
  // Explicit zero round-off.
  expect((await api.addToCart(id, 1)).ok).toBe(true);
  const zero = await api.checkout({ paymentMode: "cash", roundOffPaise: 0 });
  expect(zero.ok).toBe(true);
  if (zero.ok) expect(zero.value.totalPaise).toBe(100000);
});

test("max_held_bills = 3: 4th hold returns max_held_bills", async () => {
  const { api } = freshApi();
  const products = await api.listProducts();
  expect(products.ok).toBe(true);
  if (!products.ok) return;
  const product = products.value.find((p) => p.unit === "pcs")!;
  for (let i = 0; i < 3; i++) {
    expect((await api.addToCart(product.id, 1)).ok).toBe(true);
    const held = await api.holdBill(`Held ${i}`);
    expect(held.ok).toBe(true);
  }
  expect((await api.addToCart(product.id, 1)).ok).toBe(true);
  const fourth = await api.holdBill("Held 4th");
  expect(fourth.ok).toBe(false);
  if (!fourth.ok) expect(fourth.error.code).toBe("max_held_bills");
  const held = await api.listHeldBills();
  expect(held.ok).toBe(true);
  if (held.ok) expect(held.value).toHaveLength(3);
});

test("max_cart_items = 200: 201st distinct line returns max_cart_items", async () => {
  const { api } = freshApi();
  const seeded = await api.listProducts();
  expect(seeded.ok).toBe(true);
  if (!seeded.ok) return;
  const ids = seeded.value.map((p) => p.id);
  let n = 0;
  while (ids.length < 201) {
    const created = await api.addProduct({
      name: `CartCap ${n}`, sku: `CAP-${n}`, unit: "pcs",
      unitPricePaise: 100, mrpPaise: 100, gstRateBps: 0, stockQty: 10, lowThreshold: 0, costPaise: 50,
    });
    expect(created.ok).toBe(true);
    if (!created.ok) return;
    ids.push(created.value.id); n++;
  }
  for (let i = 0; i < 200; i++) {
    expect((await api.addToCart(ids[i], 1)).ok).toBe(true);
  }
  const over = await api.addToCart(ids[200], 1);
  expect(over.ok).toBe(false);
  if (!over.ok) expect(over.error.code).toBe("max_cart_items");
  const cart = await api.listCart();
  expect(cart.ok).toBe(true);
  if (cart.ok) expect(cart.value).toHaveLength(200);
});

test("max_invoices = 1000: FIFO evicts oldest, counter billing never blocks", async () => {
  test.setTimeout(300000);
  const { api } = freshApi();
  const mk = async (name: string, price: number) => {
    const created = await api.addProduct({
      name, sku: name, unit: "pcs", unitPricePaise: price, mrpPaise: price,
      gstRateBps: 0, stockQty: 100000, lowThreshold: 0, costPaise: 1,
    });
    expect(created.ok).toBe(true);
    return created.ok ? created.value.id : "";
  };
  const aId = await mk("FIFO-A", 1000);
  const bId = await mk("FIFO-B", 2000);
  expect((await api.addToCart(aId, 1)).ok).toBe(true);
  const first = await api.checkout({ paymentMode: "cash" });
  expect(first.ok).toBe(true);
  for (let i = 0; i < 1000; i++) {
    expect((await api.addToCart(bId, 1)).ok).toBe(true);
    const inv = await api.checkout({ paymentMode: "cash" });
    expect(inv.ok).toBe(true);
  }
  const insights = await api.listInsights();
  expect(insights.ok).toBe(true);
  if (!insights.ok) return;
  const a = insights.value.find((i) => i.productId === aId)!;
  const b = insights.value.find((i) => i.productId === bId)!;
  expect(a.revenuePaise).toBe(0);
  expect(b.revenuePaise).toBe(1000 * 2000);
});

test("max_products = 10000: addProduct at cap returns max_products", async () => {
  test.setTimeout(300000);
  const { api, storage } = freshApi();
  // Seed the persistence seam at 9999 products, then reach the cap via addProduct.
  const products = Array.from({ length: 9999 }, (_, i) => ({
    id: `seed-${i}`, name: `Seed ${i}`, sku: `SEED-${i}`, unit: "pcs",
    unitPricePaise: 100, mrpPaise: 100, gstRateBps: 0, stockQty: 1, lowThreshold: 0, costPaise: 50,
  }));
  storage.setItem("hal-khata-pos-v1", JSON.stringify({
    products, customers: [], khata: [], cart: [], heldBills: [], invoices: [],
  }));
  const capped = new MockPosApi();
  const atCap = await capped.addProduct({
    name: "Cap", sku: "CAP-10000", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
    gstRateBps: 0, stockQty: 1, lowThreshold: 0, costPaise: 50,
  });
  expect(atCap.ok).toBe(true);
  const over = await capped.addProduct({
    name: "Over", sku: "CAP-10001", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
    gstRateBps: 0, stockQty: 1, lowThreshold: 0, costPaise: 50,
  });
  expect(over.ok).toBe(false);
  if (!over.ok) expect(over.error.code).toBe("max_products");
  const list = await capped.listProducts();
  expect(list.ok).toBe(true);
  if (list.ok) expect(list.value).toHaveLength(10000);
  void api;
});

const invalidGst = fc.constantFrom(-500, -1, 1, 100, 499, 501, 1199, 1201, 1799, 2799, 9999, 100000);
const invalidPaise = fc.constantFrom(NaN, Infinity, -Infinity, 1.5, -2.5, 0.1);
const missingId = fc.integer({ min: 0, max: 1_000_000 }).map((n) => `missing-${n}`);
const validProduct = (over: Partial<Product> = {}): Omit<Product, "id"> => ({
  name: "Boundary Item", sku: "BOUNDARY-1", unit: "pcs",
  unitPricePaise: 1000, mrpPaise: 1000, gstRateBps: 0,
  stockQty: 100, lowThreshold: 1, costPaise: 500, ...over,
});

test("invalid_gst_rate on addProduct and updateProduct (bounded fast-check)", async () => {
  const { api } = freshApi();
  await fc.assert(fc.asyncProperty(invalidGst, async (gst) => {
    const bad = await api.addProduct(validProduct({ gstRateBps: gst as Product["gstRateBps"] }));
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error.code).toBe("invalid_gst_rate");
  }), { numRuns: 40 });
  const created = await api.addProduct(validProduct());
  expect(created.ok).toBe(true);
  if (!created.ok) return;
  await fc.assert(fc.asyncProperty(invalidGst, async (gst) => {
    const bad = await api.updateProduct(created.value.id, { gstRateBps: gst as Product["gstRateBps"] });
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error.code).toBe("invalid_gst_rate");
  }), { numRuns: 40 });
  for (const gst of GST) {
    expect((await api.updateProduct(created.value.id, { gstRateBps: gst })).ok).toBe(true);
  }
});

test("invalid_payment_mode, customer_required, and credit not_found at checkout", async () => {
  const { api } = freshApi();
  const products = await api.listProducts();
  expect(products.ok).toBe(true);
  if (!products.ok) return;
  const product = products.value.find((p) => p.unit === "pcs")!;
  await fc.assert(fc.asyncProperty(
    fc.constantFrom("card", "cheque", "", "CASH", "credit"),
    async (mode) => {
      expect((await api.addToCart(product.id, 1)).ok).toBe(true);
      const bad = await api.checkout({ paymentMode: mode as Product["gstRateBps"] as never });
      expect(bad.ok).toBe(false);
      if (!bad.ok) expect(bad.error.code).toBe("invalid_payment_mode");
      // Failed checkout leaves the cart intact; clear for the next run.
      expect((await api.clearCart()).ok).toBe(true);
    },
  ), { numRuns: 20 });
  expect((await api.addToCart(product.id, 1)).ok).toBe(true);
  const noCustomer = await api.checkout({ paymentMode: "credit_khata" });
  expect(noCustomer.ok).toBe(false);
  if (!noCustomer.ok) expect(noCustomer.error.code).toBe("customer_required");
  await fc.assert(fc.asyncProperty(missingId, async (id) => {
    const badCust = await api.checkout({ paymentMode: "credit_khata", customerId: id });
    expect(badCust.ok).toBe(false);
    if (!badCust.ok) expect(badCust.error.code).toBe("not_found");
  }), { numRuns: 20 });
});

test("not_found for unknown productId/customerId across the API (bounded fast-check)", async () => {
  const { api } = freshApi();
  await fc.assert(fc.asyncProperty(missingId, async (id) => {
    const cases = [
      await api.addToCart(id, 1),
      await api.updateCartItem(id, 1),
      await api.removeCartItem(id),
      await api.stockIn(id, 1),
      await api.updateProduct(id, { name: "Nope" }),
      await api.recordPayment(id, 100),
      await api.listKhata(id),
      await api.recallHeldBill(id),
      await api.deleteHeldBill(id),
    ];
    for (const res of cases) {
      expect(res.ok).toBe(false);
      if (!res.ok) expect(res.error.code).toBe("not_found");
    }
    const missing = await api.getProduct(id);
    expect(missing.ok).toBe(true);
    if (missing.ok) expect(missing.value).toBeNull();
  }), { numRuns: 20 });
});

test("holdBill on an empty cart returns empty_cart", async () => {
  const { api } = freshApi();
  const res = await api.holdBill("Nothing");
  expect(res.ok).toBe(false);
  if (!res.ok) expect(res.error.code).toBe("empty_cart");
});

test("oversell: checkout with qty > stockQty succeeds, stock may go negative (fast-check)", async () => {
  await fc.assert(fc.asyncProperty(
    fc.integer({ min: 0, max: 5 }),
    fc.integer({ min: 1, max: 50 }),
    async (stock, extra) => {
      const { api } = freshApi();
      const created = await api.addProduct(validProduct({ stockQty: stock }));
      expect(created.ok).toBe(true);
      if (!created.ok) return;
      const qty = stock + extra;
      expect((await api.addToCart(created.value.id, qty)).ok).toBe(true);
      const inv = await api.checkout({ paymentMode: "cash" });
      expect(inv.ok).toBe(true);
      const after = await api.getProduct(created.value.id);
      expect(after.ok).toBe(true);
      if (after.ok) expect(after.value?.stockQty).toBe(stock - qty);
    },
  ), { numRuns: 30 });
});

test("recordPayment above credit balance leaves advance credit (negative balance) (fast-check)", async () => {
  await fc.assert(fc.asyncProperty(
    fc.integer({ min: 1, max: 500000 }),
    async (over) => {
      const { api } = freshApi();
      const before = await api.listCustomers();
      expect(before.ok).toBe(true);
      if (!before.ok) return;
      const customer = before.value.find((c) => c.id === "c-1")!;
      const res = await api.recordPayment(customer.id, customer.creditBalancePaise + over);
      expect(res.ok).toBe(true);
      const after = await api.listCustomers();
      expect(after.ok).toBe(true);
      if (after.ok) expect(after.value.find((x) => x.id === customer.id)?.creditBalancePaise).toBe(-over);
    },
  ), { numRuns: 30 });
});

test("paise rejection: NaN, Infinity, and non-integer floats are not safe integers", async () => {
  const { api } = freshApi();
  const products = await api.listProducts();
  expect(products.ok).toBe(true);
  if (!products.ok) return;
  const product = products.value.find((p) => p.unit === "pcs")!;
  await fc.assert(fc.asyncProperty(invalidPaise, async (bad) => {
    const pay = await api.recordPayment("c-1", bad);
    expect(pay.ok).toBe(false);
    if (!pay.ok) expect(pay.error.code).toBe("invalid_amount");
    for (const field of ["unitPricePaise", "mrpPaise", "costPaise"] as const) {
      const res = await api.addProduct(validProduct({ [field]: bad }));
      expect(res.ok).toBe(false);
      if (!res.ok) expect(res.error.code).toBe("invalid_amount");
    }
    expect((await api.addToCart(product.id, 1)).ok).toBe(true);
    const badDiscount = await api.checkout({ paymentMode: "cash", discountPaise: bad });
    expect(badDiscount.ok).toBe(false);
    if (!badDiscount.ok) expect(badDiscount.error.code).toBe("invalid_amount");
    const badRoundOff = await api.checkout({ paymentMode: "cash", roundOffPaise: bad });
    expect(badRoundOff.ok).toBe(false);
    if (!badRoundOff.ok) expect(badRoundOff.error.code).toBe("invalid_amount");
    expect((await api.clearCart()).ok).toBe(true);
  }), { numRuns: 30 });
});
