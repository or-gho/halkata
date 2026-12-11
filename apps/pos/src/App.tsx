import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { convertFileSrc } from "@tauri-apps/api/core";
import { AppShell } from "@astryxdesign/core/AppShell";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
import { ReceiptText, Package, ChartColumn, NotebookPen, Settings, ScanBarcode, ArrowRight, CirclePause, QrCode, Camera, FileJson, MessageCircle, Check } from "lucide-react";
import { Thumbnail } from "@astryxdesign/core/Thumbnail";
import { FileInput } from "@astryxdesign/core/FileInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import QRCode from "qrcode";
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
  getPosApi, previewInvoiceTotals, lineGrossPaise, generateSku,
  type Product, type Customer, type CartItem, type HeldBill, type Invoice,
  type StockInsight, type KhataEntry, type Unit, type PosApi, type Result,
  type StoreSettings, type ProductBatch, type ImportProduct, type ImportResult,
} from "./services/posApi";

// Bottom tab bar (b-03 D12/D13): 1-word labels, lucide icons, no truncation.
const ROUTES = [
  { path: "/bill", label: "Bill", Icon: ReceiptText },
  { path: "/inventory", label: "Stock", Icon: Package },
  { path: "/insights", label: "Insights", Icon: ChartColumn },
  { path: "/customers", label: "Khata", Icon: NotebookPen },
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

// Product image sources: data URLs (mock/web) pass through; absolute Tauri
// paths load via the assetProtocol scope ($APPDATA/product_images/**).
function productImageSrc(product: Product): string | undefined {
  const path = product.imagePath;
  if (!path) return undefined;
  if (path.startsWith("data:")) return path;
  if (path.startsWith("/")) return convertFileSrc(path);
  return undefined;
}

function buildUpiUri(upiId: string, shopName: string, totalPaise: number, note: string): string {
  const am = (totalPaise / 100).toFixed(2);
  return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(shopName)}&am=${am}&cu=INR&tn=${encodeURIComponent(note)}`;
}

function UpiQrImage({ uri }: { uri: string }) {
  const [dataUrl, setDataUrl] = useState("");
  useEffect(() => {
    let cancelled = false;
    void QRCode.toDataURL(uri, { margin: 1, width: 256 })
      .then((u) => { if (!cancelled) setDataUrl(u); })
      .catch(() => { if (!cancelled) setDataUrl(""); });
    return () => { cancelled = true; };
  }, [uri]);
  if (!dataUrl) return null;
  return (
    <VStack gap={1} align="center">
      <Thumbnail src={dataUrl} alt="UPI QR code" label="UPI QR code" style={{ width: "10rem", height: "10rem" }} />
      <Text type="code" hasTabularNumbers>{uri}</Text>
    </VStack>
  );
}

function buildReceiptText(invoice: Invoice, products: Product[], shopName: string): string {
  const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
  const lines = [
    shopName,
    `Invoice ${invoice.invoiceNo}`,
    ...invoice.items.map((item) => `${nameOf(item.productId)} x${item.qty} ${fmt(lineGrossPaise(item))}`),
    `Subtotal ${fmt(invoice.subtotalPaise)}`,
    `CGST ${fmt(invoice.cgstPaise)}`,
    `SGST ${fmt(invoice.sgstPaise)}`,
    `Total ${fmt(invoice.totalPaise)}`,
    `Payment ${invoice.paymentMode}`,
  ];
  return lines.join("\n");
}

async function renderReceiptPng(invoice: Invoice, products: Product[], shopName: string): Promise<string> {
  const text = buildReceiptText(invoice, products, shopName);
  const lines = text.split("\n");
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = Math.max(480, 80 + lines.length * 36);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "black";
  ctx.font = "28px monospace";
  lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
  return canvas.toDataURL("image/png");
}

// 256x256 WebP via canvas center-crop resize (b-03 D5).
async function resizeImageToWebp(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("Could not read image"));
      i.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = 256; canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    const scale = Math.max(256 / img.width, 256 / img.height);
    const w = img.width * scale; const h = img.height * scale;
    ctx.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
    return canvas.toDataURL("image/webp", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

const IMPORT_AI_PROMPT = `You are given a kirana shop stock list. Reply with ONLY a JSON array (no prose) of objects with these fields:
name (string), sellingPriceRupees (number, decimal rupees), costPriceRupees (number),
stockQty (number), unit ("pcs"|"kg"|"g"|"ltr"), gstRatePercent (0|5|12|18|28), barcode (string|null).
Example: [{"name":"Tata Salt 1kg","sellingPriceRupees":28,"costPriceRupees":24,"stockQty":50,"unit":"pcs","gstRatePercent":0,"barcode":"890100100001"}]`;

function normalizeImportRow(raw: unknown): ImportProduct {
  const r = (raw ?? {}) as Record<string, unknown>;
  const num = (v: unknown) => (typeof v === "number" ? v : Number(v));
  return {
    name: typeof r.name === "string" ? r.name : "",
    sellingPriceRupees: num(r.sellingPriceRupees ?? r.selling_price_rupees),
    costPriceRupees: num(r.costPriceRupees ?? r.cost_price_rupees),
    stockQty: num(r.stockQty ?? r.stock_qty),
    unit: ((r.unit as Unit) ?? "pcs"),
    gstRatePercent: num(r.gstRatePercent ?? r.gst_rate_percent) as ImportProduct["gstRatePercent"],
    barcode: typeof r.barcode === "string" ? r.barcode : null,
  };
}

function validateImportRow(row: ImportProduct, seenBarcodes: Set<string>, existingBarcodes: Set<string>): string | null {
  if (!row.name.trim()) return "name is required";
  if (!Number.isFinite(row.sellingPriceRupees) || row.sellingPriceRupees < 0) return "sellingPriceRupees must be finite and >= 0";
  if (!Number.isFinite(row.costPriceRupees) || row.costPriceRupees < 0) return "costPriceRupees must be finite and >= 0";
  if (!Number.isFinite(row.stockQty) || row.stockQty < 0) return "stockQty must be finite and >= 0";
  if (!["pcs", "kg", "g", "ltr"].includes(row.unit)) return "unit must be one of pcs, kg, g, ltr";
  if (![0, 5, 12, 18, 28].includes(row.gstRatePercent)) return "gstRatePercent must be one of 0, 5, 12, 18, 28";
  if (row.barcode) {
    if (seenBarcodes.has(row.barcode) || existingBarcodes.has(row.barcode)) return "duplicate barcode";
    seenBarcodes.add(row.barcode);
  }
  return null;
}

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
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
  const isMobile = useMediaQuery("(max-width: 47.99em)");

  const refresh = useCallback(async () => {
    const [p, c, cartRes, held, ins, settings] = await Promise.all([
      api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
      api.getStoreSettings(),
    ]);
    if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
    if (c.ok) setCustomers(c.value);
    if (cartRes.ok) setCart(cartRes.value);
    if (held.ok) setHeldBills(held.value);
    if (ins.ok) setInsights(ins.value);
    if (settings.ok) setStoreSettings(settings.value);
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

  const totals = previewInvoiceTotals(cart, products);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const shopName = storeSettings?.shopName ?? "Hal-Khata";

  return (
    <AppShell
      contentPadding={4}
      topNav={
        <TopNav
          label="Main"
          heading={<TopNavHeading heading={shopName} />}
          endContent={
            <Button
              label="Store settings"
              isIconOnly
              size="lg"
              variant="ghost"
              icon={<Settings size={22} />}
              onClick={() => setSettingsOpen(true)}
            />
          }
        />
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
              <HStack gap={1} justify="around" vAlign="center" aria-label="Primary navigation">
                {ROUTES.map((r) => (
                  <Button
                    key={r.path}
                    label={r.label}
                    size="lg"
                    variant={route === r.path ? "primary" : "ghost"}
                    icon={<r.Icon size={20} />}
                    onClick={() => navigate(r.path)()}
                  />
                ))}
              </HStack>
            </VStack>
          </LayoutFooter>
        }
      >
        <LayoutContent>
          <VStack gap={4}>
            <Feedback message={globalError} isError />
            {route === "/bill" && (
              <BillScreen api={api} products={products} cart={cart} heldBills={heldBills} customers={customers}
                refresh={refresh} lastInvoice={lastInvoice} storeSettings={storeSettings}
                onCheckout={() => setCheckoutOpen(true)}
                onNewBill={() => setLastInvoice(null)} />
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
        api={api} products={products} cart={cart} customers={customers} storeSettings={storeSettings}
        onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
        isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
        onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
      />
      <StoreSettingsSheet
        api={api} settings={storeSettings}
        isOpen={settingsOpen} onOpenChange={setSettingsOpen}
        onSaved={() => void refresh()}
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

function Receipt({ invoice, products, storeSettings, onNewBill }: {
  invoice: Invoice; products: Product[]; storeSettings?: StoreSettings | null;
  onNewBill?: () => void;
}) {
  const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
  const shopName = storeSettings?.shopName ?? "Hal-Khata";
  const [receiptPng, setReceiptPng] = useState("");

  const shareOnWhatsApp = async () => {
    const png = await renderReceiptPng(invoice, products, shopName).catch(() => "");
    if (png) setReceiptPng(png);
    // Download the PNG receipt (native share via tauri-plugin-sharekit on
    // device; in browser/mock this downloads the file), then open wa.me.
    if (png) {
      const a = document.createElement("a");
      a.href = png;
      a.download = `receipt-${invoice.invoiceNo}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    const text = buildReceiptText(invoice, products, shopName);
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <Card padding={3}>
      <VStack gap={1}>
        <Heading level={3}>58mm Thermal Receipt</Heading>
        <Badge label="Paid" variant="success" />
        <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
        <Text type="body" display="block">{shopName}</Text>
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
        {invoice.paymentMode === "upi" && storeSettings?.upiId && (
          <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
        )}
        {receiptPng && (
          <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
        )}
        <HStack gap={2} wrap="wrap">
          <Button label="Share receipt on WhatsApp" variant="secondary" size="lg"
            icon={<MessageCircle size={20} />} onClick={() => void shareOnWhatsApp()} />
          {onNewBill && (
            <Button label="New Bill" variant="primary" size="lg" icon={<Check size={20} />} onClick={onNewBill} />
          )}
        </HStack>
      </VStack>
    </Card>
  );
}

function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved }: {
  api: PosApi; settings: StoreSettings | null;
  isOpen: boolean; onOpenChange: (open: boolean) => void; onSaved: () => void;
}) {
  const [shopName, setShopName] = useState("");
  const [upiId, setUpiId] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [gstin, setGstin] = useState("");
  const { error, notice, setError, run } = useAction();

  useEffect(() => {
    if (isOpen && settings) {
      setShopName(settings.shopName);
      setUpiId(settings.upiId ?? "");
      setPhone(settings.phone ?? "");
      setAddress(settings.address ?? "");
      setGstin(settings.gstin ?? "");
      setError("");
    }
  }, [isOpen, settings, setError]);

  const upiReady = upiId.trim() !== "";

  return (
    <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
      <VStack gap={3}>
        <Heading level={2}>Store Settings</Heading>
        <Feedback message={error} isError />
        <Feedback message={notice} />
        <TextInput label="Shop name" value={shopName} onChange={(v) => setShopName(v)} />
        <TextInput label="UPI ID (VPA)" placeholder="shop@okbank" value={upiId} onChange={(v) => setUpiId(v)} />
        <Badge
          label={upiReady ? "Dynamic UPI QR active" : "UPI QR needs setup"}
          variant={upiReady ? "success" : "warning"}
        />
        <TextInput label="Phone" value={phone} onChange={(v) => setPhone(v)} />
        <TextInput label="Address" value={address} onChange={(v) => setAddress(v)} />
        <TextInput label="GSTIN" value={gstin} onChange={(v) => setGstin(v)} />
        <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
          const res = await run(() => api.updateStoreSettings({
            shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(),
          }), "Settings saved");
          if (res?.ok) { onSaved(); onOpenChange(false); }
        }} />
      </VStack>
    </BottomSheet>
  );
}

function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill }: {
  api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
  customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
  storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
}) {
  const [query, setQuery] = useState("");
  const { error, notice, setError, run } = useAction();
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

  // Scan: resolve typed/scanned code (batch QR, factory barcode, or SKU);
  // with an empty query, simulate a scan of the first search result.
  const scanCode = async () => {
    const code = query.trim();
    if (code !== "") {
      const res = await api.resolveScanCode(code);
      if (!res.ok) { setError(res.error.message); return; }
      setError("");
      await addAndRefocus(res.value.productId);
      return;
    }
    const first = results[0] ?? products[0];
    if (first) void addAndRefocus(first.id);
  };

  const nextHoldLabel = () => {
    let n = heldBills.length + 1;
    let label = `Held ${n}`;
    while (heldBills.some((b) => b.label === label)) { n += 1; label = `Held ${n}`; }
    return label;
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
      {lastInvoice && (
        <Receipt invoice={lastInvoice} products={products} storeSettings={storeSettings}
          onNewBill={() => { setQuery(""); onNewBill?.(); }} />
      )}
      <Section>
        <VStack gap={3}>
          <HStack gap={2} vAlign="center" wrap="wrap">
            <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
              onChange={(v) => setQuery(v)} ref={searchRef} />
            <Button label="Scan barcode" variant="secondary" size="lg" isIconOnly
              icon={<ScanBarcode size={22} />} onClick={() => void scanCode()} />
            <Button label="Charge" variant="primary" size="lg" isDisabled={cart.length === 0}
              icon={<ArrowRight size={20} />} onClick={onCheckout} />
          </HStack>
          <List hasDividers header={<Heading level={2}>Results</Heading>}>
            {results.map((p) => (
              <ListItem key={p.id} label={p.name}
                description={<Text type="supporting" hasTabularNumbers>{`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}</Text>}
                startContent={
                  <Thumbnail
                    src={productImageSrc(p)}
                    alt={`${p.name} photo`} label={p.name} style={{ width: "2.8rem", height: "2.8rem" }}
                  />
                }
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
          <HStack gap={2} wrap="wrap" aria-label="Held bills">
            <Button label="Active bill" size="lg" variant="primary">Active</Button>
            {heldBills.map((b) => (
              <Button key={b.id} label={`Switch to held bill ${b.label}`} size="lg" variant="secondary"
                icon={<CirclePause size={18} />}
                onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
                {`Held ${b.label}`}
              </Button>
            ))}
            <Button label="Hold bill" size="lg" variant="ghost" icon={<CirclePause size={18} />}
              onClick={async () => {
                const res = await run(() => api.holdBill(nextHoldLabel()), "Bill held");
                if (res?.ok) await refresh();
              }}>
              + Hold
            </Button>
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

function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess }: {
  api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
  onOpenSettings?: () => void;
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
        {mode === "upi" && (
          storeSettings?.upiId ? (
            <UpiQrImage uri={buildUpiUri(storeSettings.upiId, storeSettings.shopName, totals.totalPaise, "Hal-Khata bill")} />
          ) : (
            <VStack gap={2}>
              <Text type="body" color="secondary">Add your UPI ID in Store Settings to show a dynamic QR code for this bill.</Text>
              {onOpenSettings && (
                <Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings} />
              )}
            </VStack>
          )
        )}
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
  gst: string; stock: string; low: string; barcode: string;
}
const emptyForm: ProductFormState = { name: "", sku: "", unit: "pcs", price: "", mrp: "", cost: "", gst: "0", stock: "0", low: "0", barcode: "" };

function InventoryScreen({ api, products, refresh, isMobile }: {
  api: PosApi; products: Product[]; refresh: () => Promise<void>; isMobile: boolean;
}) {
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductFormState>(emptyForm);
  const [restockProduct, setRestockProduct] = useState<Product | null>(null);
  const [restockQty, setRestockQty] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
  const [detailsBatches, setDetailsBatches] = useState<ProductBatch[]>([]);
  const [qrCodeText, setQrCodeText] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const { error, notice, setError, setNotice, run } = useAction();

  useEffect(() => {
    if (!qrCodeText) { setQrDataUrl(""); return; }
    let cancelled = false;
    void QRCode.toDataURL(qrCodeText, { margin: 1, width: 256 })
      .then((u) => { if (!cancelled) setQrDataUrl(u); })
      .catch(() => { if (!cancelled) setQrDataUrl(""); });
    return () => { cancelled = true; };
  }, [qrCodeText]);
  const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));

  const openAdd = () => {
    setEditing(null); setForm(emptyForm); setError("");
    setPhotoFile(null); setPhotoDataUrl("");
    setFormOpen(true);
  };
  const openEdit = (p: Product) => {
    setEditing(p); setError("");
    setPhotoFile(null);
    setPhotoDataUrl(p.imagePath && p.imagePath.startsWith("data:") ? p.imagePath : "");
    setForm({ name: p.name, sku: p.sku, unit: p.unit, price: String(p.unitPricePaise / 100), mrp: String(p.mrpPaise / 100), cost: String(p.costPaise / 100), gst: String(p.gstRateBps), stock: String(p.stockQty), low: String(p.lowThreshold), barcode: p.barcode ?? "" });
    setFormOpen(true);
  };
  const previewSku = editing ? editing.sku : generateSku(form.name.trim() || "Item", products.length + 1);
  const save = async () => {
    const payload = {
      name: form.name, sku: previewSku, unit: form.unit,
      unitPricePaise: form.price.trim() === "" ? NaN : parseRupeesToPaise(form.price),
      mrpPaise: form.mrp.trim() === "" ? NaN : parseRupeesToPaise(form.mrp),
      costPaise: form.cost.trim() === "" ? NaN : parseRupeesToPaise(form.cost),
      gstRateBps: Number(form.gst) as Product["gstRateBps"],
      stockQty: Number(form.stock), lowThreshold: Number(form.low),
      imagePath: editing?.imagePath ?? null, barcode: form.barcode.trim() === "" ? null : form.barcode.trim(),
    };
    const res = editing
      ? await run(() => api.updateProduct(editing.id, payload), "Product saved")
      : await run(() => api.addProduct(payload), "Product added");
    if (res?.ok) {
      if (photoDataUrl) {
        const imgRes = await api.saveProductImage(res.value.id, photoDataUrl);
        if (!imgRes.ok) setError(imgRes.error.message);
      }
      setFormOpen(false); await refresh();
    }
  };

  const openDetails = async (p: Product) => {
    setDetailsProduct(p);
    setQrCodeText("");
    setError("");
    const res = await api.listProductBatches(p.id);
    if (res.ok) setDetailsBatches(res.value); else { setDetailsBatches([]); setError(res.error.message); }
  };

  // Live import validation (client mirror of Mock/Rust row rules).
  const parsedImport = (() => {
    const text = importText.trim();
    if (text === "") return { rows: [] as ImportProduct[], errors: [] as Array<{ index: number; message: string }>, parseError: "" };
    let raw: unknown;
    try { raw = JSON.parse(text); } catch { return { rows: [] as ImportProduct[], errors: [], parseError: "Invalid JSON" }; }
    if (!Array.isArray(raw)) return { rows: [] as ImportProduct[], errors: [], parseError: "JSON must be an array of products" };
    const existingBarcodes = new Set(products.map((p) => p.barcode).filter((b): b is string => !!b));
    const seen = new Set<string>();
    const rows = raw.map(normalizeImportRow);
    const errors: Array<{ index: number; message: string }> = [];
    rows.forEach((row, index) => {
      const msg = validateImportRow(row, seen, existingBarcodes);
      if (msg) errors.push({ index, message: msg });
    });
    return { rows, errors, parseError: "" };
  })();

  return (
    <VStack gap={4}>
      <Heading level={1}>Inventory</Heading>
      <Feedback message={error} isError />
      <Feedback message={notice} />
      <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
      <HStack gap={2} wrap="wrap">
        <Button label="Add product" variant="primary" size="lg" onClick={openAdd}>+ Add</Button>
        <Button label="Import JSON" variant="secondary" size="lg" icon={<FileJson size={20} />}
          onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
      </HStack>
      {isMobile ? (
        <List hasDividers>
          {filtered.map((p) => {
            const b = stockBadge(p);
            return (
              <ListItem key={p.id} label={p.name}
                description={`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}
                endContent={
                  <VStack gap={1} align="end">
                    <Badge label={b.label} variant={b.variant} />
                    <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
                    <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
                    <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
                  </VStack>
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
                  <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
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
          <TextInput label="SKU" value={previewSku} onChange={() => undefined} isReadOnly />
          <HStack gap={2} vAlign="center">
            <Camera size={22} />
            <FileInput label="Product photo" accept="image/*" maxSize={5000000}
              value={photoFile}
              onChange={async (files) => {
                const f = Array.isArray(files) ? files[0] ?? null : files;
                setPhotoFile(f);
                if (f) {
                  try { setPhotoDataUrl(await resizeImageToWebp(f)); }
                  catch { setError("Could not read that image"); }
                }
              }} />
          </HStack>
          {photoDataUrl && (
            <Thumbnail src={photoDataUrl} alt="Product photo preview" label="Product photo preview"
              style={{ width: "6rem", height: "6rem" }} />
          )}
          <TextInput label="Factory barcode" value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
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
      <BottomSheet isOpen={detailsProduct !== null} onOpenChange={(o) => { if (!o) setDetailsProduct(null); }} label="Product details" padding={4} height="tall">
        <VStack gap={3}>
          <Heading level={2}>{detailsProduct?.name ?? "Product"}</Heading>
          <Feedback message={error} isError />
          {detailsProduct && (
            <>
              <Thumbnail
                src={productImageSrc(detailsProduct) ?? (photoDataUrl && editing?.id === detailsProduct.id ? photoDataUrl : undefined)}
                alt={`${detailsProduct.name} photo`} label={detailsProduct.name}
                style={{ width: "6rem", height: "6rem" }} />
              <Badge label={detailsProduct.sku} variant="neutral" />
              <Text type="code" hasTabularNumbers display="block">{detailsProduct.sku}</Text>
              <Button label={`QR Label ${detailsProduct.sku}`} variant="secondary" size="lg"
                icon={<QrCode size={20} />} onClick={() => setQrCodeText(detailsProduct.sku)}>QR Label</Button>
              <Collapsible trigger={<Text type="label" weight="bold">More details</Text>} defaultIsOpen={false}>
                <VStack gap={1}>
                  <Text type="body" hasTabularNumbers display="block">{`Cost ${fmt(detailsProduct.costPaise)}`}</Text>
                  <Text type="body" hasTabularNumbers display="block">{`MRP ${fmt(detailsProduct.mrpPaise)}`}</Text>
                  <Text type="body" hasTabularNumbers display="block">{`GST ${detailsProduct.gstRateBps / 100}%`}</Text>
                  <Text type="body" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode ?? "—"}`}</Text>
                  <Text type="body" hasTabularNumbers display="block">{`Low threshold ${detailsProduct.lowThreshold}`}</Text>
                  <Text type="body" hasTabularNumbers display="block">{`Expiry ${detailsBatches.map((b) => b.expiryDate).find((d) => d !== null) ?? "—"}`}</Text>
                </VStack>
              </Collapsible>
              <Heading level={3}>Batches</Heading>
              {detailsBatches.length === 0 && <Text type="body" color="secondary">No batches yet.</Text>}
              <List hasDividers>
                {detailsBatches.map((b) => (
                  <ListItem key={b.id} label={b.batchCode}
                    description={<Text type="supporting" hasTabularNumbers>{`${b.qtyRemaining} / ${b.qtyReceived} remaining • Expires ${b.expiryDate ?? "—"}`}</Text>}
                    endContent={
                      <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<QrCode size={20} />}
                        onClick={() => setQrCodeText(b.batchCode)} />
                    } />
                ))}
              </List>
              {qrCodeText && qrDataUrl && (
                <VStack gap={1} align="center">
                  <Thumbnail src={qrDataUrl} alt={`QR code for ${qrCodeText}`} label={`QR code for ${qrCodeText}`}
                    style={{ width: "10rem", height: "10rem" }} />
                  <Text type="code" hasTabularNumbers>{qrCodeText}</Text>
                </VStack>
              )}
            </>
          )}
        </VStack>
      </BottomSheet>
      <BottomSheet isOpen={importOpen} onOpenChange={setImportOpen} label="Import JSON" padding={4} height="tall">
        <VStack gap={3}>
          <Heading level={2}>Import JSON</Heading>
          <Feedback message={error} isError />
          <Feedback message={notice} />
          <Button label="Copy AI Prompt" variant="secondary" size="lg" onClick={async () => {
            try { await navigator.clipboard.writeText(IMPORT_AI_PROMPT); setNotice("AI prompt copied"); }
            catch { setError("Clipboard unavailable"); }
          }} />
          <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg", ...}]' value={importText} onChange={(v) => setImportText(v)} />
          {parsedImport.parseError && <Text type="body" color="secondary">{parsedImport.parseError}</Text>}
          {importResult && (
            <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} products, ${importResult.errors.length} row errors`}</Text>
          )}
          {(parsedImport.rows.length > 0 || (importResult && importResult.errors.length > 0)) && (
            <List hasDividers header={<Heading level={3}>Validation</Heading>}>
              {parsedImport.rows.map((row, i) => {
                const liveError = parsedImport.errors.find((e) => e.index === i)?.message;
                const resultError = importResult?.errors.find((e) => e.index === i)?.error;
                const msg = resultError ?? liveError ?? null;
                return (
                  <ListItem key={i} label={row.name.trim() || `Row ${i + 1}`}
                    description={msg ?? "Valid"}
                    endContent={<Badge label={msg ? "Error" : "Valid"} variant={msg ? "error" : "success"} />} />
                );
              })}
              {(importResult?.errors ?? []).filter((e) => e.index >= parsedImport.rows.length).map((e) => (
                <ListItem key={`err-${e.index}`} label={`Row ${e.index + 1}`} description={e.error ?? "Error"}
                  endContent={<Badge label="Error" variant="error" />} />
              ))}
            </List>
          )}
          <Button label="Import products" variant="primary" size="lg"
            isDisabled={parsedImport.rows.length === 0 || parsedImport.parseError !== ""}
            onClick={async () => {
              const res = await run(() => api.bulkImportProducts(parsedImport.rows), "Products imported");
              if (res?.ok) {
                setImportResult(res.value);
                setNotice(`Imported ${res.value.imported} products`);
                await refresh();
              }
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
              <VStack gap={1} align="end">
                {c.creditBalancePaise > 0 && <Badge label="Due" variant="error" />}
                {c.creditBalancePaise < 0 && <Badge label="Advance" variant="success" />}
                <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setNote(""); setError(""); }}>Record payment</Button>
                <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
              </VStack>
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
