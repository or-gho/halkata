import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@astryxdesign/core/AppShell";
import { SideNav, SideNavHeading, SideNavItem, SideNavSection } from "@astryxdesign/core/SideNav";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
import { Heading, Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Button } from "@astryxdesign/core/Button";
import { Badge } from "@astryxdesign/core/Badge";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Selector } from "@astryxdesign/core/Selector";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { List, ListItem } from "@astryxdesign/core/List";
import { Card } from "@astryxdesign/core/Card";
import { Section } from "@astryxdesign/core/Section";
import { Layout, LayoutContent, LayoutFooter } from "@astryxdesign/core/Layout";
import { Table } from "@astryxdesign/core/Table";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import {
  getPosApi, previewInvoiceTotals, lineGrossPaise,
  type Product, type Customer, type CartItem, type HeldBill, type Invoice,
  type StockInsight, type KhataEntry, type Unit, type PosApi, type Result,
} from "./services/posApi";

const ROUTES = [
  { path: "/bill", label: "Bill" },
  { path: "/inventory", label: "Inventory" },
  { path: "/insights", label: "Insights" },
  { path: "/customers", label: "Customers" },
] as const;
type RoutePath = (typeof ROUTES)[number]["path"];

// Theme tokens (--size-element-*) set control height; stepper width needs
// this single minWidth override to reach a 44px tap target (Decision D2).
const TAP_WIDTH = { minWidth: "2.8rem" } as const;

function fmt(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`;
}
function routeFromPath(): RoutePath {
  const p = window.location.pathname;
  return ROUTES.some((r) => r.path === p) ? (p as RoutePath) : "/bill";
}
function stockBadge(p: Product): { label: string; variant: "success" | "warning" | "error" } {
  if (p.stockQty <= 0) return { label: "Out", variant: "error" };
  if (p.stockQty <= p.lowThreshold) return { label: "Low", variant: "warning" };
  return { label: "OK", variant: "success" };
}
function stepFor(unit: Unit): number { return unit === "g" ? 100 : 1; }
function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }

function Feedback({ message, isError }: { message: string; isError?: boolean }) {
  if (!message) return null;
  return <Badge label={message} variant={isError ? "error" : "success"} />;
}

export function App() {
  const api = useMemo<PosApi>(() => getPosApi(), []);
  const [route, setRoute] = useState<RoutePath>(() => routeFromPath());
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
  const [insights, setInsights] = useState<StockInsight[]>([]);
  const [globalError, setGlobalError] = useState("");
  const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 47.99em)");

  const refresh = useCallback(async () => {
    const [p, c, cartRes, held, ins] = await Promise.all([
      api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
    ]);
    if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
    if (c.ok) setCustomers(c.value);
    if (cartRes.ok) setCart(cartRes.value);
    if (held.ok) setHeldBills(held.value);
    if (ins.ok) setInsights(ins.value);
  }, [api]);

  useEffect(() => { void refresh(); }, [refresh, route]);

  useEffect(() => {
    const onPop = () => setRoute(routeFromPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((path: RoutePath) => (e?: { preventDefault?: () => void }) => {
    e?.preventDefault?.();
    window.history.pushState(null, "", path);
    setRoute(path);
  }, []);

  const navItems = (
    <SideNavSection title="Main" isHeaderHidden>
      {ROUTES.map((r) => (
        <SideNavItem key={r.path} label={r.label} href={r.path} isSelected={route === r.path} onClick={navigate(r.path)} />
      ))}
    </SideNavSection>
  );

  const totals = previewInvoiceTotals(cart, products);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <AppShell
      contentPadding={4}
      topNav={
        <TopNav label="Main" heading={<TopNavHeading heading="" />} />
      }
      sideNav={
        <SideNav aria-label="Primary" header={<SideNavHeading heading="Hal-Khata POS" subheading="Kirana POS" />}>
          {navItems}
        </SideNav>
      }
    >
      <Layout
        height="fill"
        footer={
          <LayoutFooter hasDivider padding={2} label="Bottom bar">
            <VStack gap={2}>
              {route === "/bill" && (
                <HStack gap={3} vAlign="center" justify="between">
                  <Text type="large" weight="bold" hasTabularNumbers>
                    {`${fmt(totals.totalPaise)} • ${cartCount} item${cartCount === 1 ? "" : "s"}`}
                  </Text>
                  <Button label="Checkout" variant="primary" size="lg" isDisabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} />
                </HStack>
              )}
              {isMobile && (
                <HStack gap={1} justify="around" vAlign="center" aria-label="Mobile navigation">
                  {ROUTES.map((r) => (
                    <Button
                      key={r.path}
                      label={r.label}
                      size="lg"
                      variant={route === r.path ? "primary" : "ghost"}
                      onClick={() => navigate(r.path)()}
                    />
                  ))}
                </HStack>
              )}
            </VStack>
          </LayoutFooter>
        }
      >
        <LayoutContent>
          <VStack gap={4}>
            <Feedback message={globalError} isError />
            {route === "/bill" && (
              <BillScreen api={api} products={products} cart={cart} heldBills={heldBills} customers={customers}
                refresh={refresh} lastInvoice={lastInvoice} />
            )}
            {route === "/inventory" && (
              <InventoryScreen api={api} products={products} refresh={refresh} isMobile={isMobile} />
            )}
            {route === "/insights" && (
              <InsightsScreen products={products} insights={insights} />
            )}
            {route === "/customers" && (
              <CustomersScreen api={api} customers={customers} refresh={refresh} />
            )}
          </VStack>
        </LayoutContent>
      </Layout>
      <CheckoutSheet
        api={api} products={products} cart={cart} customers={customers}
        isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
        onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
      />
    </AppShell>
  );
}

function useAction() {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const run = useCallback(async <T,>(action: () => Promise<Result<T>>, success?: string): Promise<Result<T> | null> => {
    const res = await action();
    if (res.ok) { setError(""); if (success) setNotice(success); return res; }
    setNotice(""); setError(res.error.message); return res;
  }, []);
  return { error, notice, setError, setNotice, run };
}

function Receipt({ invoice, products }: { invoice: Invoice; products: Product[] }) {
  const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
  return (
    <Card padding={3}>
      <VStack gap={1}>
        <Heading level={3}>58mm Thermal Receipt</Heading>
        <Badge label="Paid" variant="success" />
        <Text type="code" display="block">{`Invoice ${invoice.id}`}</Text>
        {invoice.items.map((item) => (
          <Text key={item.productId} type="code" display="block">
            {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
          </Text>
        ))}
        <Text type="code" display="block" justify="end">{`Subtotal  ${fmt(invoice.subtotalPaise)}`}</Text>
        <Text type="code" display="block" justify="end">{`CGST  ${fmt(invoice.cgstPaise)}`}</Text>
        <Text type="code" display="block" justify="end">{`SGST  ${fmt(invoice.sgstPaise)}`}</Text>
        <Text type="code" display="block" justify="end">{`Discount  ${fmt(invoice.discountPaise)}`}</Text>
        <Text type="code" display="block" justify="end">{`Round-off  ${fmt(invoice.roundOffPaise)}`}</Text>
        <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
        <Text type="code" display="block" justify="end">{`Payment  ${invoice.paymentMode}`}</Text>
      </VStack>
    </Card>
  );
}

function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice }: {
  api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
  customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
}) {
  const [query, setQuery] = useState("");
  const [holdLabel, setHoldLabel] = useState("");
  const { error, notice, run } = useAction();
  const searchRef = useRef<HTMLInputElement | null>(null);
  const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const results = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
  const totals = previewInvoiceTotals(cart, products);

  const addAndRefocus = async (productId: string) => {
    const res = await run(() => api.addToCart(productId, 1));
    if (res?.ok) {
      await refresh();
      searchRef.current?.focus();
    }
  };

  const changeQty = async (item: CartItem, delta: number) => {
    const product = productById.get(item.productId);
    const step = product ? stepFor(product.unit) : 1;
    const next = Math.round((item.qty + delta * step) * 1000) / 1000;
    if (next <= 0) { await run(() => api.removeCartItem(item.productId)); }
    else { await run(() => api.updateCartItem(item.productId, next)); }
    await refresh();
  };

  return (
    <VStack gap={4}>
      <Heading level={1}>Billing</Heading>
      <Feedback message={error} isError />
      <Feedback message={notice} />
      {lastInvoice && <Receipt invoice={lastInvoice} products={products} />}
      <Section>
        <VStack gap={3}>
          <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
            onChange={(v) => setQuery(v)} ref={searchRef} />
          <Button label="Scan barcode" variant="secondary" size="lg"
            onClick={() => { const first = results[0] ?? products[0]; if (first) void addAndRefocus(first.id); }} />
          <List hasDividers header={<Heading level={2}>Results</Heading>}>
            {results.map((p) => (
              <ListItem key={p.id} label={p.name}
                description={`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}
                endContent={<Button label={`Add ${p.name}`} size="lg" onClick={() => void addAndRefocus(p.id)}>Add</Button>} />
            ))}
          </List>
        </VStack>
      </Section>
      <Section>
        <VStack gap={3}>
          <Heading level={2}>Cart</Heading>
          {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
          <List hasDividers>
            {cart.map((item) => {
              const p = productById.get(item.productId);
              return (
                <ListItem key={item.productId}
                  label={p?.name ?? item.productId}
                  description={`${item.qty} ${p?.unit ?? ""} • ${fmt(lineGrossPaise(item))}`}
                  endContent={
                    <HStack gap={1} vAlign="center">
                      <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
                      <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
                      <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
                      <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }}>Remove</Button>
                    </HStack>
                  } />
              );
            })}
          </List>
          <Text type="large" weight="bold" hasTabularNumbers>{`Total ${fmt(totals.totalPaise)}`}</Text>
        </VStack>
      </Section>
      <Section>
        <VStack gap={3}>
          <Heading level={2}>{`Held Bills (${heldBills.length}/3)`}</Heading>
          <HStack gap={2} wrap="wrap">
            <TextInput label="Hold label" placeholder="e.g. Table 4" value={holdLabel} onChange={(v) => setHoldLabel(v)} />
            <Button label="Hold bill" size="lg" variant="secondary" onClick={async () => {
              const res = await run(() => api.holdBill(holdLabel || "Held bill"), "Bill held");
              if (res?.ok) { setHoldLabel(""); await refresh(); }
            }} />
          </HStack>
          <List hasDividers>
            {heldBills.map((b) => (
              <ListItem key={b.id} label={b.label}
                description={`${b.items.length} lines • ${customers.find((c) => c.id === b.customerId)?.name ?? "Walk-in"}`}
                endContent={
                  <HStack gap={1} vAlign="center">
                    <Badge label="Held" variant="warning" />
                    <Button label={`Recall ${b.label}`} size="lg" onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>Recall</Button>
                    <Button label={`Delete held bill ${b.label}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.deleteHeldBill(b.id)); await refresh(); }}>Delete</Button>
                  </HStack>
                } />
            ))}
          </List>
        </VStack>
      </Section>
    </VStack>
  );
}

function CheckoutSheet({ api, products, cart, customers, isOpen, onOpenChange, onSuccess }: {
  api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[];
  isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
}) {
  const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [discount, setDiscount] = useState("");
  const [roundOff, setRoundOff] = useState("");
  const { error, setError, run } = useAction();
  const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
  const roundOffPaise = roundOff.trim() === "" ? 0 : parseRupeesToPaise(roundOff);
  const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, Number.isSafeInteger(roundOffPaise) ? roundOffPaise : 0);

  const confirm = async () => {
    setError("");
    const res = await run(() => api.checkout({
      paymentMode: mode, discountPaise, roundOffPaise,
      ...(customerId ? { customerId } : {}),
    }));
    if (res?.ok) { onSuccess(res.value); onOpenChange(false); }
  };

  return (
    <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Checkout" padding={4} height="tall">
      <VStack gap={3}>
        <Heading level={2}>Checkout</Heading>
        <Feedback message={error} isError />
        <HStack gap={2} wrap="wrap">
          <Button label="Cash" size="lg" variant={mode === "cash" ? "primary" : "secondary"} onClick={() => setMode("cash")} />
          <Button label="UPI" size="lg" variant={mode === "upi" ? "primary" : "secondary"} onClick={() => setMode("upi")} />
          <Button label="Credit-Khata" size="lg" variant={mode === "credit_khata" ? "primary" : "secondary"} onClick={() => setMode("credit_khata")} />
        </HStack>
        <Selector label="Customer" placeholder="Select customer"
          options={customers.map((c) => ({ value: c.id, label: `${c.name} — ${fmt(c.creditBalancePaise)}` }))}
          value={customerId ?? undefined} onChange={(v) => setCustomerId(v)} />
        <TextInput label="Discount (₹)" value={discount} inputMode="decimal" onChange={(v) => setDiscount(v)} />
        <TextInput label="Round-off (₹)" value={roundOff} inputMode="decimal" onChange={(v) => setRoundOff(v)} />
        <Text type="body" hasTabularNumbers display="block">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
        <Text type="body" hasTabularNumbers display="block">{`CGST ${fmt(totals.cgstPaise)} • SGST ${fmt(totals.sgstPaise)}`}</Text>
        <Text type="large" weight="bold" hasTabularNumbers display="block">{`Total ${fmt(totals.totalPaise)}`}</Text>
        <Button label="Confirm checkout" variant="primary" size="lg" onClick={() => void confirm()} />
      </VStack>
    </BottomSheet>
  );
}

interface ProductFormState {
  name: string; sku: string; unit: Unit; price: string; mrp: string; cost: string;
  gst: string; stock: string; low: string;
}
const emptyForm: ProductFormState = { name: "", sku: "", unit: "pcs", price: "", mrp: "", cost: "", gst: "0", stock: "0", low: "0" };

function InventoryScreen({ api, products, refresh, isMobile }: {
  api: PosApi; products: Product[]; refresh: () => Promise<void>; isMobile: boolean;
}) {
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductFormState>(emptyForm);
  const [restockProduct, setRestockProduct] = useState<Product | null>(null);
  const [restockQty, setRestockQty] = useState("");
  const { error, notice, setError, run } = useAction();
  const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));

  const openAdd = () => { setEditing(null); setForm(emptyForm); setError(""); setFormOpen(true); };
  const openEdit = (p: Product) => {
    setEditing(p); setError("");
    setForm({ name: p.name, sku: p.sku, unit: p.unit, price: String(p.unitPricePaise / 100), mrp: String(p.mrpPaise / 100), cost: String(p.costPaise / 100), gst: String(p.gstRateBps), stock: String(p.stockQty), low: String(p.lowThreshold) });
    setFormOpen(true);
  };
  const save = async () => {
    const payload = {
      name: form.name, sku: form.sku, unit: form.unit,
      unitPricePaise: form.price.trim() === "" ? NaN : parseRupeesToPaise(form.price),
      mrpPaise: form.mrp.trim() === "" ? NaN : parseRupeesToPaise(form.mrp),
      costPaise: form.cost.trim() === "" ? NaN : parseRupeesToPaise(form.cost),
      gstRateBps: Number(form.gst) as Product["gstRateBps"],
      stockQty: Number(form.stock), lowThreshold: Number(form.low),
    };
    const res = editing
      ? await run(() => api.updateProduct(editing.id, payload), "Product saved")
      : await run(() => api.addProduct(payload), "Product added");
    if (res?.ok) { setFormOpen(false); await refresh(); }
  };

  return (
    <VStack gap={4}>
      <Heading level={1}>Inventory</Heading>
      <Feedback message={error} isError />
      <Feedback message={notice} />
      <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
      <Button label="Add product" variant="primary" size="lg" onClick={openAdd} />
      {isMobile ? (
        <List hasDividers>
          {filtered.map((p) => {
            const b = stockBadge(p);
            return (
              <ListItem key={p.id} label={p.name}
                description={`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}
                endContent={
                  <HStack gap={1} wrap="wrap">
                    <Badge label={b.label} variant={b.variant} />
                    <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
                    <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
                  </HStack>
                } />
            );
          })}
        </List>
      ) : (
        <Table<Product & Record<string, unknown>>
          data={filtered as Array<Product & Record<string, unknown>>}
          idKey="id"
          hasHover
          columns={[
            { key: "name", header: "Product", renderCell: (p: Product) => `${p.name} (${p.sku})` },
            { key: "stockQty", header: "Stock", renderCell: (p: Product) => `${p.stockQty} ${p.unit}` },
            { key: "status", header: "Status", renderCell: (p: Product) => { const b = stockBadge(p); return <Badge label={b.label} variant={b.variant} />; } },
            { key: "unitPricePaise", header: "Price", renderCell: (p: Product) => fmt(p.unitPricePaise) },
            {
              key: "actions", header: "Actions", renderCell: (p: Product) => (
                <HStack gap={1}>
                  <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
                  <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
                </HStack>
              ),
            },
          ]}
        />
      )}
      <BottomSheet isOpen={formOpen} onOpenChange={setFormOpen} label={editing ? "Edit product" : "Add product"} padding={4} height="tall">
        <VStack gap={3}>
          <Heading level={2}>{editing ? "Edit product" : "Add product"}</Heading>
          <Feedback message={error} isError />
          <TextInput label="Product name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <TextInput label="SKU" value={form.sku} onChange={(v) => setForm({ ...form, sku: v })} />
          <Selector label="Unit" options={[{ value: "pcs", label: "pcs" }, { value: "kg", label: "kg" }, { value: "g", label: "g" }, { value: "ltr", label: "ltr" }]}
            value={form.unit} onChange={(v) => setForm({ ...form, unit: (v as Unit | null) ?? "pcs" })} />
          <TextInput label="Selling price (₹)" inputMode="decimal" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
          <TextInput label="MRP (₹)" inputMode="decimal" value={form.mrp} onChange={(v) => setForm({ ...form, mrp: v })} />
          <TextInput label="Cost (₹)" inputMode="decimal" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} />
          <Selector label="GST rate" options={[{ value: "0", label: "0%" }, { value: "500", label: "5%" }, { value: "1200", label: "12%" }, { value: "1800", label: "18%" }, { value: "2800", label: "28%" }]}
            value={form.gst} onChange={(v) => setForm({ ...form, gst: v ?? "0" })} />
          <TextInput label="Stock qty" inputMode="decimal" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
          <TextInput label="Low threshold" inputMode="decimal" value={form.low} onChange={(v) => setForm({ ...form, low: v })} />
          <Button label="Save product" variant="primary" size="lg" onClick={() => void save()} />
        </VStack>
      </BottomSheet>
      <BottomSheet isOpen={restockProduct !== null} onOpenChange={(o) => { if (!o) setRestockProduct(null); }} label="Stock in" padding={4}>
        <VStack gap={3}>
          <Heading level={2}>{`Stock in — ${restockProduct?.name ?? ""}`}</Heading>
          <Feedback message={error} isError />
          <TextInput label="Quantity to add" inputMode="decimal" value={restockQty} onChange={(v) => setRestockQty(v)} />
          <Button label="Stock in" variant="primary" size="lg" onClick={async () => {
            if (!restockProduct) return;
            const res = await run(() => api.stockIn(restockProduct.id, Number(restockQty)), "Stock added");
            if (res?.ok) { setRestockProduct(null); await refresh(); }
          }} />
        </VStack>
      </BottomSheet>
    </VStack>
  );
}

function InsightsScreen({ products, insights }: { products: Product[]; insights: StockInsight[] }) {
  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const fast = [...insights].sort((a, b) => b.revenuePaise - a.revenuePaise).slice(0, 5);
  const dead = [...products]
    .map((p) => ({ product: p, trapped: Math.max(0, p.stockQty) * p.costPaise, revenue: insights.find((i) => i.productId === p.id)?.revenuePaise ?? 0 }))
    .sort((a, b) => b.trapped - a.trapped).slice(0, 5);
  const reorder = [...insights].sort((a, b) => {
    const av = a.daysLeft === null ? Number.MAX_SAFE_INTEGER : a.daysLeft;
    const bv = b.daysLeft === null ? Number.MAX_SAFE_INTEGER : b.daysLeft;
    return av - bv;
  });
  return (
    <VStack gap={4}>
      <Heading level={1}>Insights</Heading>
      <Section>
        <VStack gap={2}>
          <Heading level={2}>Fast Movers</Heading>
          <List hasDividers>
            {fast.map((i) => (
              <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
                description={`Revenue ${fmt(i.revenuePaise)} • Margin ${fmt(i.grossMarginPaise)}`}
                endContent={<Badge label="Fast mover" variant="success" />} />
            ))}
          </List>
        </VStack>
      </Section>
      <Section>
        <VStack gap={2}>
          <Heading level={2}>Dead / Slow Stock</Heading>
          <List hasDividers>
            {dead.map(({ product, trapped }) => (
              <ListItem key={product.id} label={product.name}
                description={`Trapped cash ${fmt(trapped)} • Stock ${product.stockQty} ${product.unit}`}
                endContent={<Badge label="Trapped" variant="error" />} />
            ))}
          </List>
        </VStack>
      </Section>
      <Section>
        <VStack gap={2}>
          <Heading level={2}>Reorder Alerts</Heading>
          <List hasDividers>
            {reorder.map((i) => (
              <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
                description={`Days left: ${i.daysLeft === null ? "—" : i.daysLeft}`}
                endContent={i.daysLeft !== null && i.daysLeft <= 7
                  ? <Badge label="Reorder" variant="warning" />
                  : <Text type="supporting">{i.daysLeft === null ? "—" : `${i.daysLeft} days`}</Text>} />
            ))}
          </List>
        </VStack>
      </Section>
    </VStack>
  );
}

function CustomersScreen({ api, customers, refresh }: {
  api: PosApi; customers: Customer[]; refresh: () => Promise<void>;
}) {
  const [payCustomer, setPayCustomer] = useState<Customer | null>(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [khataCustomer, setKhataCustomer] = useState<Customer | null>(null);
  const [entries, setEntries] = useState<KhataEntry[]>([]);
  const { error, notice, setError, run } = useAction();

  const viewKhata = async (c: Customer) => {
    setKhataCustomer(c);
    const res = await api.listKhata(c.id);
    if (res.ok) setEntries(res.value); else setError(res.error.message);
  };

  return (
    <VStack gap={4}>
      <Heading level={1}>Customers — Khata</Heading>
      <Feedback message={error} isError />
      <Feedback message={notice} />
      <List hasDividers>
        {customers.map((c) => (
          <ListItem key={c.id} label={c.name}
            description={`${c.phone} • Balance ${fmt(c.creditBalancePaise)}`}
            endContent={
              <HStack gap={1} wrap="wrap">
                {c.creditBalancePaise > 0 && <Badge label="Due" variant="error" />}
                {c.creditBalancePaise < 0 && <Badge label="Advance" variant="success" />}
                <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setNote(""); setError(""); }}>Record payment</Button>
                <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
              </HStack>
            } />
        ))}
      </List>
      {khataCustomer && (
        <Section>
          <VStack gap={2}>
            <Heading level={2}>{`Khata — ${khataCustomer.name}`}</Heading>
            <List hasDividers>
              {entries.map((e) => (
                <ListItem key={e.id} label={`${e.kind} ${fmt(e.amountPaise)}`} description={`${e.note} • ${e.createdAt}`} />
              ))}
            </List>
          </VStack>
        </Section>
      )}
      <BottomSheet isOpen={payCustomer !== null} onOpenChange={(o) => { if (!o) setPayCustomer(null); }} label="Record payment" padding={4}>
        <VStack gap={3}>
          <Heading level={2}>{`Record payment — ${payCustomer?.name ?? ""}`}</Heading>
          <Feedback message={error} isError />
          <TextInput label="Amount (₹)" inputMode="decimal" value={amount} onChange={(v) => setAmount(v)} />
          <TextInput label="Note" value={note} onChange={(v) => setNote(v)} />
          <Button label="Record payment" variant="primary" size="lg" onClick={async () => {
            if (!payCustomer) return;
            const paise = amount.trim() === "" ? NaN : parseRupeesToPaise(amount);
            const res = await run(() => api.recordPayment(payCustomer.id, paise, note), "Payment recorded");
            if (res?.ok) { setPayCustomer(null); await refresh(); }
          }} />
        </VStack>
      </BottomSheet>
    </VStack>
  );
}
