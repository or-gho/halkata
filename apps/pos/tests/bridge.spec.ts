import { expect, test } from "@playwright/test";
import { TauriPosApi } from "../src/services/posApi";

test("TauriPosApi maps all PosApi methods to command names and IPC payloads", async () => {
  const calls: Array<{ command: string; args: Record<string, unknown> }> = [];
  const invokeStub = async <T>(
    command: string,
    args?: Record<string, unknown>,
  ): Promise<T> => {
    calls.push({ command, args: args ?? {} });
    return undefined as T;
  };
  const api = new TauriPosApi(invokeStub);
  const product = {
    name: "Tea",
    sku: "tea",
    unit: "pcs" as const,
    unitPricePaise: 100,
    mrpPaise: 120,
    gstRateBps: 500 as const,
    stockQty: 4,
    lowThreshold: 1,
    costPaise: 80,
  };
  const patch = { unitPricePaise: 90 };
  const input = { paymentMode: "cash" as const, roundOffPaise: -1 };

  await Promise.all([
    api.listProducts(),
    api.addProduct(product),
    api.updateProduct("p1", patch),
    api.getProduct("p1"),
    api.stockIn("p1", 2),
    api.listCustomers(),
    api.recordPayment("c1", 100, "note"),
    api.listKhata("c1"),
    api.listCart(),
    api.addToCart("p1", 2),
    api.updateCartItem("p1", 3),
    api.removeCartItem("p1"),
    api.clearCart(),
    api.listHeldBills(),
    api.holdBill("Table 1"),
    api.recallHeldBill("h1"),
    api.deleteHeldBill("h1"),
    api.checkout(input),
    api.listInsights(),
  ]);

  expect(calls).toEqual([
    { command: "product_list", args: {} },
    { command: "product_add", args: { p: product } },
    { command: "product_update", args: { id: "p1", patch } },
    { command: "product_get", args: { id: "p1" } },
    { command: "stock_in", args: { productId: "p1", qty: 2 } },
    { command: "customer_list", args: {} },
    { command: "payment_record", args: { customerId: "c1", amountPaise: 100, note: "note" } },
    { command: "khata_list", args: { customerId: "c1" } },
    { command: "cart_list", args: {} },
    { command: "cart_add", args: { productId: "p1", qty: 2 } },
    { command: "cart_update", args: { productId: "p1", qty: 3 } },
    { command: "cart_remove", args: { productId: "p1" } },
    { command: "cart_clear", args: {} },
    { command: "held_bill_list", args: {} },
    { command: "held_bill_hold", args: { label: "Table 1", customerId: null } },
    { command: "held_bill_recall", args: { id: "h1" } },
    { command: "held_bill_delete", args: { id: "h1" } },
    { command: "checkout", args: { input } },
    { command: "insights_list", args: {} },
  ]);
});
