import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { convertFileSrc } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { scan, cancel, Format } from "@tauri-apps/plugin-barcode-scanner";
import { AppShell } from "@astryxdesign/core/AppShell";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
import { ReceiptText, Package, ChartColumn, NotebookPen, History, CircleUserRound, ScanBarcode, CirclePause, QrCode, Camera, FileJson, MessageCircle, Check } from "lucide-react";
import { Thumbnail } from "@astryxdesign/core/Thumbnail";
import { FileInput } from "@astryxdesign/core/FileInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import QRCode from "qrcode";
import { Heading, Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { appCacheDir, join } from "@tauri-apps/api/path";
import { Popover } from "@astryxdesign/core/Popover";
import { shareFile, shareText } from "@choochmeque/tauri-plugin-sharekit-api";
import { openUrl } from "@tauri-apps/plugin-opener";
import { writeFile, BaseDirectory } from "@tauri-apps/plugin-fs";
import { parseImportInput } from "./utils/importParser";
import { useHidScanner } from "./utils/scannerHook";
import { Button } from "@astryxdesign/core/Button";
import { Badge } from "@astryxdesign/core/Badge";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Selector } from "@astryxdesign/core/Selector";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Drawer } from "@astryxdesign/core/Drawer";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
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
  type PrintResult, type PrinterInfo, type StoreSettingsHardware, type ScanVariantItem,
  type RoundOffMode, type InsightsReport, type BackupArtifact, type GoogleDriveBackupInfo,
} from "./services/posApi";

// Bottom tab bar (b-03 D12/D13): 1-word labels, lucide icons, no truncation.
const ROUTES = [
  { path: "/bill", label: "Bill", Icon: ReceiptText },
  { path: "/history", label: "History", Icon: History },
  { path: "/inventory", label: "Stock", Icon: Package },
  { path: "/customers", label: "Khata", Icon: NotebookPen },
] as const;
type RoutePath = (typeof ROUTES)[number]["path"];
// /insights is reachable from the Account drawer (Stats moved off bottom nav).
type AnyRoute = RoutePath | "/insights";
const ALL_PATHS: readonly AnyRoute[] = [...ROUTES.map((r) => r.path), "/insights"] as AnyRoute[];

// Theme tokens (--size-element-*) set control height; stepper width needs
// this single minWidth override to reach a 44px tap target (Decision D2).
const TAP_WIDTH = { minWidth: "2.8rem" } as const;

function fmt(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`;
}
// Signed currency for round-off display (e.g. -₹0.50, ₹0.20).
function fmtSigned(paise: number): string {
  return `${paise < 0 ? "-" : ""}₹${(Math.abs(paise) / 100).toFixed(2)}`;
}
function routeFromPath(): AnyRoute {
  const p = window.location.pathname;
  return ALL_PATHS.some((r) => r === p) ? (p as AnyRoute) : "/bill";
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
    `Discount ${fmt(invoice.discountPaise)}`,
    `Round-off ${fmtSigned(invoice.roundOffPaise)}`,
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

function Feedback({ message, isError }: { message: string; isError?: boolean }) {
  if (!message) return null;
  return <Badge label={message} variant={isError ? "error" : "success"} />;
}

export function App() {
  const api = useMemo<PosApi>(() => getPosApi(), []);
  const [route, setRoute] = useState<AnyRoute>(() => routeFromPath());
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
  const [insights, setInsights] = useState<StockInsight[]>([]);
  const [insightsSummary, setInsightsSummary] = useState<InsightsReport | null>(null);
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
  const [globalError, setGlobalError] = useState("");
  const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
  const isMobile = useMediaQuery("(max-width: 47.99em)");

  const refresh = useCallback(async () => {
    const [p, c, cartRes, held, ins, settings, summary] = await Promise.all([
      api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
      api.getStoreSettings(), api.getInsightsSummary(),
    ]);
    if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
    if (c.ok) setCustomers(c.value);
    if (cartRes.ok) setCart(cartRes.value);
    if (held.ok) setHeldBills(held.value);
    if (ins.ok) setInsights(ins.value);
    if (summary.ok) setInsightsSummary(summary.value);
    if (settings.ok) setStoreSettings(settings.value);
  }, [api]);

  useEffect(() => { void refresh(); }, [refresh, route]);

  // Auto-print result listener hoisted to the top-level App shell (D17):
  // CheckoutSheet unmounts on close, so the listener must live here.
  useEffect(() => {
    let cancelled = false;
    let unlisten: (() => void) | undefined;
    listen<PrintResult>('printer:auto-print-result', (event) => {
      if (!event.payload.success) {
        setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
      }
    }).then((fn) => {
      if (cancelled) fn();
      else unlisten = fn;
    }).catch(() => { /* non-Tauri (mock/web) */ });
    return () => {
      cancelled = true;
      unlisten?.();
    };
  }, []);

  useEffect(() => {
    const onPop = () => setRoute(routeFromPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((path: AnyRoute) => (e?: { preventDefault?: () => void }) => {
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
              label="Account"
              isIconOnly
              size="lg"
              variant="ghost"
              icon={<CircleUserRound />}
              onClick={() => setAccountDrawerOpen(true)}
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
              <Grid columns={4} gap={0} width="100%" aria-label="Primary navigation">
                {ROUTES.map((r) => (
                  <Button
                    key={r.path}
                    label={r.label}
                    size="lg"
                    variant={route === r.path ? "primary" : "ghost"}
                    width="100%"
                    onClick={() => navigate(r.path)()}
                  >
                    <VStack gap={0} align="center">
                      <r.Icon />
                      <Text type="supporting">{r.label}</Text>
                    </VStack>
                  </Button>
                ))}
              </Grid>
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
                onNewBill={() => setLastInvoice(null)}
                settingsOpen={settingsOpen || accountDrawerOpen} checkoutOpen={checkoutOpen} isMobile={isMobile} />
            )}
            {route === "/history" && (
              <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} />
            )}
            {route === "/inventory" && (
              <InventoryScreen api={api} products={products} refresh={refresh} isMobile={isMobile} />
            )}
            {route === "/insights" && (
              <InsightsScreen products={products} insights={insights} summary={insightsSummary} />
            )}
            {route === "/customers" && (
              <CustomersScreen api={api} customers={customers} refresh={refresh} isMobile={isMobile} />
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
        onSaved={() => void refresh()} isMobile={isMobile}
      />
      {accountDrawerOpen && (
        <AccountDrawer
          api={api} settings={storeSettings} summary={insightsSummary}
          isOpen={accountDrawerOpen}
          onOpenChange={setAccountDrawerOpen}
          onOpenSettings={() => { setAccountDrawerOpen(false); setSettingsOpen(true); }}
          onOpenInsights={() => { setAccountDrawerOpen(false); navigate("/insights")(); }}
          onSaved={() => void refresh()}
        />
      )}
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
    const pngDataUrl = await renderReceiptPng(invoice, products, shopName).catch(() => "");
    if (!pngDataUrl) return;
    setReceiptPng(pngDataUrl);
    const text = buildReceiptText(invoice, products, shopName);
    const fileName = `receipt-${invoice.invoiceNo}.png`;

    // 1. Write PNG bytes to a real cache file (required for sharekit on Android).
    let tempFilePath: string | null = null;
    try {
      const base64 = pngDataUrl.split(",")[1] || pngDataUrl;
      const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
      await writeFile(fileName, bytes, { baseDir: BaseDirectory.Cache });
      const cacheDir = await appCacheDir();
      tempFilePath = await join(cacheDir, fileName);
    } catch { /* fall through to wa.me */ }

    // 2. Native share via tauri-plugin-sharekit (real file path).
    if (tempFilePath) {
      try {
        await shareFile(`file://${tempFilePath}`, { mimeType: "image/png", title: text });
        return; // Success on device
      } catch { /* fall through to wa.me */ }
    }

    // 3. Fallback: wa.me via tauri-plugin-opener openUrl.
    try {
      await openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
      return;
    } catch { /* fall through to browser */ }

    // 4. Last resort (mock/web): download PNG + window.open wa.me.
    const a = document.createElement("a");
    a.href = pngDataUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <Card padding={3}>
      <VStack gap={1}>
        <Heading level={3} id="receipt-heading" tabIndex={-1}>58mm Thermal Receipt</Heading>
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
        <Text type="code" display="block" justify="end">{`Round-off  ${fmtSigned(invoice.roundOffPaise)}`}</Text>
        <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
        <Text type="code" display="block" justify="end">{`Payment  ${invoice.paymentMode}`}</Text>
        {invoice.paymentMode === "upi" && storeSettings?.upiId && (
          <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
        )}
        {receiptPng && (
          <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
        )}
        <HStack gap={2} wrap="wrap">
          <Button label="Share on WhatsApp" variant="secondary" size="lg"
            icon={<MessageCircle />} onClick={() => void shareOnWhatsApp()} />
          {onNewBill && (
            <Button label="New Bill" variant="primary" size="lg" icon={<Check />} onClick={onNewBill} />
          )}
        </HStack>
      </VStack>
    </Card>
  );
}

function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }: {
  api: PosApi; settings: StoreSettings | null;
  isOpen: boolean; onOpenChange: (open: boolean) => void; onSaved: () => void;
  isMobile: boolean;
}) {
  const [shopName, setShopName] = useState("");
  const [upiId, setUpiId] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [gstin, setGstin] = useState("");
  const [hardware, setHardware] = useState<StoreSettingsHardware>({
    printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
  });
  const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
  const [scannerTestValue, setScannerTestValue] = useState("");
  const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
  const { error, notice, setError, run } = useAction();

  // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
  useHidScanner({
    enabled: isOpen && !isMobile,
    onScan: (code) => setScannerTestValue(code),
  });

  useEffect(() => {
    if (isOpen && settings) {
      setShopName(settings.shopName);
      setUpiId(settings.upiId ?? "");
      setPhone(settings.phone ?? "");
      setAddress(settings.address ?? "");
      setGstin(settings.gstin ?? "");
      setHardware(settings.hardware);
      setRoundOffMode(settings.roundOffMode ?? "customer");
      setError("");
    }
  }, [isOpen, settings, setError]);

  const refreshPrinters = async () => {
    const res = await api.listPrinters();
    if (res.ok) setPrinters(res.value); else setError(res.error.message);
  };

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
        <Selector label="Rounding mode" options={[
          { value: "customer", label: "Customer-Favored" },
          { value: "shop", label: "Shop-Favored" },
          { value: "off", label: "Off / Manual" },
        ]} value={roundOffMode} onChange={(v) => setRoundOffMode((v as RoundOffMode | null) ?? "customer")} />
        {settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress && (
          <HStack gap={2} vAlign="center" wrap="wrap">
            <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
            <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
              const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
              if (res?.ok) onSaved();
            }} />
          </HStack>
        )}
        <Section>
          <VStack gap={3}>
            <Heading level={2}>Counter Hardware</Heading>
            <Selector
              label="Paper Width"
              options={[
                { value: "58", label: "58mm (32 chars)" },
                { value: "80", label: "80mm (48 chars)" },
              ]}
              value={String(hardware.paperWidth)}
              onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
            />
            <HStack gap={2} wrap="wrap" vAlign="center">
              <Text type="label">Printer</Text>
              <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
            </HStack>
            {printers.length === 0 && (
              <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
            )}
            <List hasDividers>
              {printers.map((p) => (
                <ListItem key={p.id} label={p.name}
                  description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
                  endContent={
                    <Button
                      label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
                      size="lg"
                      variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
                      onClick={() => setHardware({
                        ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
                      })}
                    />
                  } />
              ))}
            </List>
            <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
              const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
              if (saved?.ok) {
                onSaved();
                const test = await api.printTestReceipt();
                if (!test.ok) setError(test.error.message);
                else if (!test.value.success) setError(test.value.message ?? "Test print failed");
                else setError("");
              }
            }} />
            <HStack gap={2} vAlign="center" wrap="wrap">
              <Text type="label">Auto-Print on Checkout</Text>
              <Button
                label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
                variant={hardware.autoPrint ? 'primary' : 'ghost'}
                size="lg"
                onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
              />
            </HStack>
            <VStack gap={1}>
              <Text type="label">Desktop Scanner Test</Text>
              <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
              <Text type="body" color="secondary">
                {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
              </Text>
            </VStack>
          </VStack>
        </Section>
        <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
          const res = await run(() => api.updateStoreSettings({
            shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware, roundOffMode,
          }), "Settings saved");
          if (res?.ok) { onSaved(); onOpenChange(false); }
        }} />
      </VStack>
    </BottomSheet>
  );
}

function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill, settingsOpen, checkoutOpen, isMobile }: {
  api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
  customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
  storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
  settingsOpen: boolean; checkoutOpen: boolean; isMobile: boolean;
}) {
  const [query, setQuery] = useState("");
  const [searchDismissed, setSearchDismissed] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [variantModalOpenState, setVariantModalOpen] = useState(false);
  const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
  const [fractionalItem, setFractionalItem] = useState<CartItem | null>(null);
  const [fractionalQty, setFractionalQty] = useState("");
  const { error, notice, setError, run } = useAction();
  const searchRef = useRef<HTMLInputElement | null>(null);
  const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const results = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
  const totals = previewInvoiceTotals(cart, products);

  const addAndRefocus = async (productId: string, batchId?: string | null) => {
    const res = await run(() => api.addToCart(productId, 1, batchId));
    if (res?.ok) {
      setQuery("");
      await refresh();
      searchRef.current?.focus();
    }
  };

  const handleScan = async (code: string) => {
    const res = await api.resolveScanCode(code);
    if (!res.ok) { setError(res.error.message); return; }
    setError("");
    switch (res.value.type) {
      case 'batch':
        await addAndRefocus(res.value.productId, res.value.batchId);
        break;
      case 'product':
        await addAndRefocus(res.value.productId);
        break;
      case 'variant':
        setVariantProducts(res.value.products);
        setVariantModalOpen(true);
        break;
      case 'not_found':
        setError(`No item found for code ${res.value.code}`);
        break;
    }
  };

  // HID wedge is gated OFF whenever any sheet/modal is open (D16).
  useHidScanner({
    enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen,
    minBurstChars: 4,
    maxInterKeystrokeMs: 45,
    onScan: (code) => { void handleScan(code); },
  });

  const startMobileScan = async () => {
    // Desktop: HID wedge is primary; the button resolves the typed code
    // (preserves the typed-search scan path). Non-Tauri (mock/web) also
    // falls back to the typed code since no camera plugin is available.
    const inTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
    if (!isMobile || !inTauri) {
      await scanCode();
      return;
    }
    setIsScanning(true);
    document.documentElement.classList.add('scanning');
    document.body.classList.add('scanning');
    try {
      const result = await scan({
        windowed: true,
        formats: [Format.QRCode, Format.EAN13, Format.EAN8, Format.Code128, Format.UPC_A],
      });
      if (result?.content) await handleScan(result.content);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
    } finally {
      document.documentElement.classList.remove('scanning');
      document.body.classList.remove('scanning');
      setIsScanning(false);
    }
  };

  const stopMobileScan = async () => {
    try { await cancel(); }
    catch { /* already closed */ }
    finally {
      document.documentElement.classList.remove('scanning');
      document.body.classList.remove('scanning');
      setIsScanning(false);
    }
  };

  // Scan: resolve typed/scanned code (batch QR, factory barcode, or SKU);
  // with an empty query, simulate a scan of the first search result.
  const scanCode = async () => {
    const code = query.trim();
    if (code !== "") {
      await handleScan(code);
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
            <Popover
              label="Product search results"
              placement="below"
              alignment="start"
              hasLightDismiss
              hasEscapeDismiss
              hasCloseButton={false}
              hasAutoFocus={false}
              width="auto"
              padding={2}
              isOpen={query.trim() !== "" && results.length > 0 && !searchDismissed}
              onOpenChange={(o) => setSearchDismissed(!o)}
              content={
                <VStack gap={1} width="auto">
                  <List hasDividers>
                    {results.slice(0, 4).map((p) => (
                      <ListItem key={p.id} label={p.name} data-testid="autocomplete-row"
                        description={<Text type="supporting" hasTabularNumbers>{`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}</Text>}
                        startContent={
                          <Thumbnail
                            src={productImageSrc(p)}
                            alt={`${p.name} photo`} label={p.name} style={{ width: "2.8rem", height: "2.8rem" }}
                          />
                        }
                        endContent={<Button label={`Add ${p.name}`} size="lg" variant="secondary" onClick={() => void addAndRefocus(p.id)}>+ Add</Button>} />
                    ))}
                  </List>
                  <Text type="supporting" color="secondary">{`Showing top ${Math.min(4, results.length)} of ${results.length} — type to narrow`}</Text>
                </VStack>
              }
            >
              <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
                onChange={(v) => { setQuery(v); setSearchDismissed(false); }} ref={searchRef} />
            </Popover>
            <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
              icon={<ScanBarcode />} onClick={() => { void startMobileScan(); }} />
          </HStack>
        </VStack>
      </Section>
      <Section>
        <VStack gap={3}>
          <Heading level={2}>Cart</Heading>
          {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
          <List hasDividers>
            {cart.map((item) => {
              const p = productById.get(item.productId);
              const overStock = p !== undefined && item.qty > p.stockQty;
              const isFractional = p?.unit === "kg" || p?.unit === "ltr";
              return (
                <ListItem key={item.productId}
                  label={p?.name ?? item.productId}
                  description={`${item.qty} ${p?.unit ?? ""} • ${fmt(lineGrossPaise(item))}`}
                  endContent={
                    <VStack gap={1} align="end">
                      {overStock && (
                        <Badge label={p.stockQty <= 0 ? "0 in stock" : `Only ${p.stockQty} left`} variant={p.stockQty <= 0 ? "error" : "warning"} />
                      )}
                      <HStack gap={1} vAlign="center">
                        <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
                        {isFractional ? (
                          <Button label={`Edit quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => { setFractionalItem(item); setFractionalQty(String(item.qty)); }}>{String(item.qty)}</Button>
                        ) : (
                          <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
                        )}
                        <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
                        <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }}>Remove</Button>
                      </HStack>
                    </VStack>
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
                icon={<CirclePause />}
                onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
                {`Held ${b.label}`}
              </Button>
            ))}
            <Button label="Hold bill" size="lg" variant="ghost" icon={<CirclePause />}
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
      {isMobile && isScanning && (
        <VStack gap={3} padding={4} width="100%" height="100%"
          style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
          <Heading level={3}>Scanning</Heading>
          <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
          <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
        </VStack>
      )}
      <BottomSheet isOpen={fractionalItem !== null} onOpenChange={(o) => { if (!o) setFractionalItem(null); }} label="Edit quantity" padding={4}>
        <VStack gap={3}>
          <Heading level={2}>Edit quantity</Heading>
          <TextInput label="Quantity" inputMode="decimal" value={fractionalQty} onChange={setFractionalQty} />
          <Text type="body" color="secondary">Fractional quantities like 0.25, 0.5, 1.25 are supported for kg/ltr items.</Text>
          <Button label="Save quantity" variant="primary" size="lg" onClick={async () => {
            if (!fractionalItem) return;
            const qty = Number(fractionalQty);
            const res = await run(() => api.updateCartItem(fractionalItem.productId, qty));
            if (res?.ok) { setFractionalItem(null); await refresh(); }
          }} />
        </VStack>
      </BottomSheet>
      <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
        label="Select Variant" padding={4}>
        <VStack gap={2}>
          <Heading level={2}>Select Variant</Heading>
          <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
          <List hasDividers>
            {variantProducts.map((p) => (
              <ListItem key={p.productId} label={p.productName}
                description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
                endContent={
                  <Button label={`Add ${p.productName}`} size="lg"
                    onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
                } />
            ))}
          </List>
        </VStack>
      </BottomSheet>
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
  const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
  const { error, setError, run } = useAction();
  useEffect(() => {
    if (isOpen) setRoundOffMode(storeSettings?.roundOffMode ?? "customer");
  }, [isOpen, storeSettings]);
  const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
  const roundOffPaise = roundOff.trim() === "" ? 0 : parseRupeesToPaise(roundOff);
  const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, Number.isSafeInteger(roundOffPaise) ? roundOffPaise : 0, roundOffMode);

  const confirm = async () => {
    setError("");
    const res = await run(() => api.checkout({
      paymentMode: mode, discountPaise, roundOffPaise: roundOffMode === "off" ? roundOffPaise : 0, roundOffMode,
      ...(customerId ? { customerId } : {}),
    }));
    if (res?.ok) {
      onSuccess(res.value);
      onOpenChange(false);
      // Auto-scroll to receipt after state update (immediate confirmation).
      // Decision Option B: poll briefly (bounded: MAX_ATTEMPTS x 50ms) only
      // until the heading holds focus stably after the sheet closes, and
      // cancel IMMEDIATELY on any user pointer/key interaction so focus is
      // never stolen from e.g. Share on WhatsApp / New Bill taps within 1s.
      // #receipt-heading has tabIndex={-1} so .focus() works once mounted.
      const MAX_ATTEMPTS = 20;
      const STABLE_FOCUS_TICKS = 6;
      let attempts = 0;
      let scrolled = false;
      let stableFocusTicks = 0;
      let cancelled = false;
      let timer: ReturnType<typeof setTimeout> | null = null;
      const stopScroll = () => {
        cancelled = true;
        if (timer !== null) clearTimeout(timer);
        window.removeEventListener("pointerdown", stopScroll);
        window.removeEventListener("keydown", stopScroll);
      };
      window.addEventListener("pointerdown", stopScroll);
      window.addEventListener("keydown", stopScroll);
      const tryScroll = () => {
        if (cancelled) return;
        const el = document.getElementById("receipt-heading");
        if (el) {
          if (document.activeElement === el) {
            stableFocusTicks += 1;
            if (stableFocusTicks >= STABLE_FOCUS_TICKS) { stopScroll(); return; }
          } else {
            stableFocusTicks = 0;
          }
          if (!scrolled) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            scrolled = true;
          }
          el.focus();
        }
        attempts += 1;
        if (attempts < MAX_ATTEMPTS) timer = setTimeout(tryScroll, 50);
        else stopScroll();
      };
      timer = setTimeout(tryScroll, 0);
    }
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
        <SegmentedControl label="Rounding mode" size="lg" value={roundOffMode} onChange={(v) => setRoundOffMode(v as RoundOffMode)}>
          <SegmentedControlItem value="customer" label="Customer-Favored" />
          <SegmentedControlItem value="shop" label="Shop-Favored" />
          <SegmentedControlItem value="off" label="Off / Manual" />
        </SegmentedControl>
        {roundOffMode === "off" && (
          <TextInput label="Round-off (₹)" value={roundOff} inputMode="decimal" onChange={(v) => setRoundOff(v)} />
        )}
        <Text type="body" hasTabularNumbers display="block">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
        <Text type="body" hasTabularNumbers display="block">{`CGST ${fmt(totals.cgstPaise)} • SGST ${fmt(totals.sgstPaise)}`}</Text>
        <Text type="body" hasTabularNumbers display="block">{`Discount ${fmt(totals.discountPaise)}`}</Text>
        <Text type="body" hasTabularNumbers display="block">{`Round-off ${fmtSigned(totals.roundOffPaise)}`}</Text>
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

  // Live import dry-run preview via the unified client parser (b-03.1 D7).
  const importParse = parseImportInput(importText);
  const importPreview = importParse.ok ? importParse.preview : null;
  // Valid preview entries keep their ORIGINAL row index: the backend only
  // receives the valid subset, so its error indices are relative to this
  // array and must map back via validEntries[e.index].index.
  const validEntries = importPreview
    ? importPreview.rows.filter((r) => r.valid && r.product)
    : [];
  const validImportRows: ImportProduct[] = validEntries.map((r) => r.product as ImportProduct);

  return (
    <VStack gap={4} style={{ paddingTop: "var(--spacing-4)" }}>
      <Heading level={1}>Inventory</Heading>
      <Feedback message={error} isError />
      <Feedback message={notice} />
      <Section>
        <VStack gap={3} padding={2}>
          <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
          <HStack gap={2} wrap="wrap">
            <Button label="Add product" variant="primary" size="lg" onClick={openAdd}>+ Add</Button>
            <Button label="Import JSON" variant="secondary" size="lg" icon={<FileJson />}
              onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
          </HStack>
        </VStack>
      </Section>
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
            <Camera />
            <FileInput label="Product photo" accept="image/*" maxSize={5242880}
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
          <HStack gap={2} wrap="wrap">
            <Button label="Save product" variant="primary" size="lg" onClick={() => void save()} />
            <Button label="Cancel" variant="ghost" size="lg" onClick={() => setFormOpen(false)} />
          </HStack>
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
              <Badge label={detailsProduct.sku} />
              <Text type="code" hasTabularNumbers display="block">{detailsProduct.sku}</Text>
              <Button label={`QR Label ${detailsProduct.sku}`} variant="secondary" size="lg"
                icon={<QrCode />} onClick={() => setQrCodeText(detailsProduct.sku)}>QR Label</Button>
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
                      <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<QrCode />}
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
          <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg", ...}]' value={importText} onChange={(v) => { setImportText(v); setImportResult(null); setNotice(""); }} />
          {!importParse.ok && importText.trim() !== "" && (
            <Text type="body" color="secondary">{importParse.message}</Text>
          )}
          {importResult && (
            <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + importResult.errors.length} row errors`}</Text>
          )}
          {importPreview && importPreview.rows.length > 0 && (
            <VStack gap={2}>
              <List hasDividers header={<Heading level={3}>Validation</Heading>}>
                {importPreview.rows.map((row) => {
                  // Backend error indices are validEntries-relative; map back
                  // to the original preview row index before matching.
                  const validPos = validEntries.findIndex((r) => r.index === row.index);
                  const mappedIndex = validPos >= 0 ? validEntries[validPos].index : -1;
                  const resultError = mappedIndex >= 0
                    ? importResult?.errors.find((e) => validEntries[e.index]?.index === mappedIndex)?.error
                    : undefined;
                  const msg = resultError ?? row.error ?? null;
                  return (
                    <ListItem key={row.index} label={(row.product?.name ?? "").trim() || `Row ${row.index + 1}`}
                      description={msg ? `✗ Error: ${msg}` : "✓ Valid"}
                      endContent={<Badge label={msg ? "Error" : "Valid"} variant={msg ? "error" : "success"} />} />
                  );
                })}
              </List>
              <Text type="supporting" color="secondary" hasTabularNumbers>{`${importPreview.validCount} valid, ${importPreview.errorCount} errors`}</Text>
            </VStack>
          )}
          <HStack gap={2} wrap="wrap">
            <Button label={`Import ${validImportRows.length} Valid Items`} variant="primary" size="lg"
              isDisabled={!importParse.ok || importPreview?.validCount === 0}
              onClick={async () => {
                const res = await run(() => api.bulkImportProducts(validImportRows), "Products imported");
                if (res?.ok) {
                  setImportResult(res.value);
                  setNotice(`Imported ${res.value.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + res.value.errors.length} row errors`);
                  await refresh();
                }
              }} />
            <Button label="Cancel" variant="ghost" size="lg" onClick={() => setImportOpen(false)} />
          </HStack>
        </VStack>
      </BottomSheet>
    </VStack>
  );
}

function InsightsScreen({ products, insights, summary }: { products: Product[]; insights: StockInsight[]; summary?: InsightsReport | null }) {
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
      <DiscountImpactCard summary={summary ?? null} />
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

function CustomersScreen({ api, customers, refresh, isMobile }: {
  api: PosApi; customers: Customer[]; refresh: () => Promise<void>; isMobile?: boolean;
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
      {isMobile ? (
        <VStack gap={2}>
          {customers.map((c) => (
            <Card key={c.id} padding={3}>
              <VStack gap={2}>
                <Text type="large" weight="bold" display="block">{c.name}</Text>
                <Text type="body" hasTabularNumbers display="block">{`${c.phone} • Balance ${fmt(c.creditBalancePaise)}`}</Text>
                <HStack gap={2} wrap="wrap" vAlign="center">
                  {c.creditBalancePaise > 0 && <Badge label="Due" variant="error" />}
                  {c.creditBalancePaise < 0 && <Badge label="Advance" variant="success" />}
                  <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setNote(""); setError(""); }}>Record payment</Button>
                  <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
                </HStack>
              </VStack>
            </Card>
          ))}
        </VStack>
      ) : (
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
      )}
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

function DiscountImpactCard({ summary }: { summary: InsightsReport | null }) {
  if (!summary) return null;
  const pct = (summary.discount_rate_bps / 100).toFixed(1);
  return (
    <Section>
      <VStack gap={2}>
        <Heading level={2}>Discount Impact</Heading>
        <Text type="body" hasTabularNumbers display="block">{`Expected Revenue ${fmt(summary.expected_revenue_paise)}`}</Text>
        <Text type="body" hasTabularNumbers display="block">{`Actual Collected Revenue ${fmt(summary.collected_revenue_paise)}`}</Text>
        <Text type="body" hasTabularNumbers display="block">{`Total Discount Given -${fmt(summary.total_discount_paise)} (${pct}%)`}</Text>
        <Text type="body" hasTabularNumbers display="block">{`Net Margin After Discounts ${fmt(summary.net_margin_after_discount_paise)}`}</Text>
      </VStack>
    </Section>
  );
}

function HistoryScreen({ api, products, customers, storeSettings }: {
  api: PosApi; products: Product[]; customers: Customer[]; storeSettings?: StoreSettings | null;
}) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { error, notice, setError, setNotice, run } = useAction();
  const load = useCallback(async () => {
    const res = await api.listInvoices();
    if (res.ok) setInvoices(res.value); else setError(res.error.message);
  }, [api, setError]);
  useEffect(() => { void load(); }, [load]);
  const customerName = (id?: string) => customers.find((c) => c.id === id)?.name ?? "";
  const shareInvoiceOnWhatsApp = async (inv: Invoice) => {
    const text = buildReceiptText(inv, products, storeSettings?.shopName ?? "Hal-Khata");
    try {
      await shareText(text, { mimeType: "text/plain" });
      setNotice("Invoice summary shared");
      return;
    } catch { /* mock/web fallback below */ }
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Invoice summary copied");
    } catch {
      setError("Share unavailable");
    }
  };
  const filtered = invoices.filter((inv) => {
    const q = query.trim().toLowerCase();
    if (q === "") return true;
    return inv.invoiceNo.toLowerCase().includes(q) || customerName(inv.customerId).toLowerCase().includes(q) || inv.id.toLowerCase().includes(q);
  });
  return (
    <VStack gap={4}>
      <Heading level={1}>History</Heading>
      <Feedback message={error} isError />
      <Feedback message={notice} />
      <TextInput label="Search history" placeholder="Invoice number or customer" value={query} onChange={setQuery} />
      {filtered.length === 0 && <Text type="body" color="secondary">No invoices yet.</Text>}
      <List hasDividers>
        {filtered.map((inv) => (
          <ListItem key={inv.id} label={`${inv.invoiceNo} • ${fmt(inv.totalPaise)}`}
            description={`${inv.createdAt} • ${customerName(inv.customerId) || "Walk-in"} • ${inv.paymentMode}`}
            endContent={
              <HStack gap={1} wrap="wrap">
                <Button label={`View ${inv.invoiceNo}`} size="lg" variant="secondary" onClick={() => setExpandedId(expandedId === inv.id ? null : inv.id)}>View</Button>
                <Button label={`Reprint Receipt ${inv.invoiceNo}`} size="lg" onClick={async () => { await run(() => api.printReceipt(inv.id), "Receipt sent to printer"); }}>Reprint Receipt</Button>
              </HStack>
            } />
        ))}
      </List>
      {expandedId && (() => {
        const inv = invoices.find((i) => i.id === expandedId);
        if (!inv) return null;
        return (
          <VStack gap={2}>
            <Receipt invoice={inv} products={products} storeSettings={storeSettings} />
            <Button label={`Share on WhatsApp ${inv.invoiceNo}`} size="lg" variant="secondary" icon={<MessageCircle />}
              onClick={() => void shareInvoiceOnWhatsApp(inv)}>Share on WhatsApp</Button>
          </VStack>
        );
      })()}
    </VStack>
  );
}

function AccountDrawer({ api, settings, summary, isOpen, onOpenChange, onOpenSettings, onOpenInsights, onSaved }: {
  api: PosApi; settings: StoreSettings | null; summary: InsightsReport | null;
  isOpen: boolean; onOpenChange: (open: boolean) => void;
  onOpenSettings: () => void; onOpenInsights: () => void; onSaved: () => void;
}) {
  const { error, notice, setError, setNotice, run } = useAction();
  const envAll = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
  const isAndroidClient = typeof navigator !== "undefined" && /android/i.test(navigator.userAgent);
  const envClientId = isAndroidClient
    ? (envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || "")
    : (envAll.VITE_GOOGLE_DESKTOP_CLIENT_ID || envAll.VITE_GOOGLE_ANDROID_CLIENT_ID || "");
  const [clientId, setClientId] = useState(envClientId);
  const [backupPath, setBackupPath] = useState("");
  const [lastBackup, setLastBackup] = useState<BackupArtifact | null>(null);
  const [driveBackups, setDriveBackups] = useState<readonly GoogleDriveBackupInfo[]>([]);
  const [reportMonth, setReportMonth] = useState(() => new Date().toISOString().slice(0, 7));
  useEffect(() => {
    if (!isOpen) return;
    if (envClientId) setClientId((cur) => cur || envClientId);
    setError(""); setNotice("");
    void api.googleDriveListBackups().then((r) => { if (r.ok) setDriveBackups(r.value); });
  }, [isOpen, api, envClientId, setError, setNotice]);
  const printerConfigured = !!settings && settings.hardware.printerType !== "none" && settings.hardware.printerAddress.trim() !== "";
  const refreshDriveList = async () => {
    const r = await api.googleDriveListBackups();
    if (r.ok) setDriveBackups(r.value); else setError(r.error.message);
  };
  const tryShareReport = async (path: string, fileName: string) => {
    if (!path.startsWith("/")) return;
    try { await shareFile(`file://${path}`, { mimeType: "text/csv", title: fileName }); } catch { /* mock/web: notice already shown */ }
  };
  return (
    <Drawer isOpen={isOpen} onOpenChange={onOpenChange} label="Account" padding={4} side="end">
      <VStack gap={4}>
        <Heading level={2}>Account</Heading>
        <Feedback message={error} isError />
        <Feedback message={notice} />
        <Section>
          <VStack gap={3}>
            <Heading level={3}>Google Drive Sync</Heading>
            {settings?.googleEmail ? (
              <Text type="body" display="block">{`Google Account: ${settings.googleEmail}`}</Text>
            ) : (
              <Text type="body" color="secondary">Google Drive not connected</Text>
            )}
            <Text type="body" hasTabularNumbers display="block">
              {settings?.lastDriveBackupAt ? `Last Drive backup ${settings.lastDriveBackupAt} (${settings.lastDriveBackupSizeBytes ?? 0} bytes)` : "No Drive backup yet"}
            </Text>
            <TextInput label="Google Client ID" value={clientId} onChange={setClientId} placeholder="Google Desktop/Android Client ID" />
            <HStack gap={2} wrap="wrap">
              <Button label="Connect Google Drive" size="lg" variant="secondary" onClick={async () => {
                const res = await run(() => api.googleDriveConnect(clientId), "Google Drive connected");
                if (res?.ok) { onSaved(); await refreshDriveList(); }
              }} />
              <Button label="Disconnect Google Drive" size="lg" variant="ghost" onClick={async () => {
                const res = await run(() => api.googleDriveDisconnect(), "Google Drive disconnected");
                if (res?.ok) onSaved();
              }} />
            </HStack>
            <Button label="Backup to Google Drive Now" size="lg" variant="primary" onClick={async () => {
              const res = await run(() => api.googleDriveBackupNow(), "Google Drive backup created");
              if (res?.ok) { setNotice(`Google Drive backup created: ${res.value.fileName}`); onSaved(); await refreshDriveList(); }
            }} />
            <Button label="Restore from Google Drive" size="lg" variant="secondary" onClick={async () => {
              let backups = driveBackups;
              if (backups.length === 0) { const lr = await api.googleDriveListBackups(); if (lr.ok) { backups = lr.value; setDriveBackups(lr.value); } }
              const fileId = backups[0]?.fileId ?? backups[0]?.file_id ?? "";
              const res = await run(() => api.googleDriveRestore(fileId), "Restored from Google Drive");
              if (res?.ok) onSaved();
            }} />
            {driveBackups.length > 0 && (
              <List hasDividers header={<Heading level={3}>Drive Backups</Heading>}>
                {driveBackups.map((b) => (
                  <ListItem key={b.fileId} label={b.fileName} description={`${b.createdAt} • ${b.sizeBytes} bytes`} />
                ))}
              </List>
            )}
          </VStack>
        </Section>
        <Section>
          <VStack gap={3}>
            <Heading level={3}>Offline Backup</Heading>
            <TextInput label="Backup file path" value={backupPath} onChange={setBackupPath} placeholder="Export a backup first" />
            <HStack gap={2} wrap="wrap">
              <Button label="Export backup" size="lg" variant="primary" onClick={async () => {
                const res = await run(() => api.exportBackupFile(), "Backup exported");
                if (res?.ok) { setLastBackup(res.value); setBackupPath(res.value.path); setNotice(`Backup exported: ${res.value.path}`); }
              }} />
              <Button label="Preview backup" size="lg" variant="secondary" onClick={async () => {
                if (!backupPath) { setError("Export a backup first"); return; }
                const res = await run(() => api.previewBackupFile(backupPath));
                if (res?.ok) setNotice(`Backup preview valid: ${res.value.invoiceCount} invoices, ${res.value.productCount} products`);
              }} />
              <Button label="Restore backup" size="lg" variant="secondary" onClick={async () => {
                if (!backupPath) { setError("Export a backup first"); return; }
                const res = await run(() => api.restoreBackupFile(backupPath), "Backup restored");
                if (res?.ok) { setNotice(`Backup restored: ${res.value.invoiceCount} invoices`); onSaved(); }
              }} />
            </HStack>
            {lastBackup && <Text type="body" hasTabularNumbers display="block">{`SHA-256 ${lastBackup.sha256}`}</Text>}
          </VStack>
        </Section>
        <Section>
          <VStack gap={3}>
            <Heading level={3}>Insights</Heading>
            <DiscountImpactCard summary={summary} />
            <Button label="View Insights" size="lg" variant="secondary" onClick={onOpenInsights}>View Insights</Button>
          </VStack>
        </Section>
        <Section>
          <VStack gap={3}>
            <Heading level={3}>Store Settings</Heading>
            {printerConfigured && settings && (
              <HStack gap={2} vAlign="center" wrap="wrap">
                <Badge label={`Saved Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`} variant="success" />
                <Button label="Clear saved printer" size="lg" variant="secondary" onClick={async () => {
                  const res = await run(() => api.updateStoreSettings({ clearPrinter: true }), "Saved printer cleared");
                  if (res?.ok) onSaved();
                }} />
              </HStack>
            )}
            <Button label="Open Store Settings" size="lg" variant="primary" onClick={onOpenSettings}>Store Settings</Button>
          </VStack>
        </Section>
        <Section>
          <VStack gap={3}>
            <Heading level={3}>CA Reports</Heading>
            <TextInput label="Report month (YYYY-MM)" value={reportMonth} onChange={setReportMonth} placeholder="YYYY-MM" />
            <HStack gap={2} wrap="wrap">
              <Button label="Export GST Report" size="lg" variant="secondary" onClick={async () => {
                const res = await run(() => api.exportGstReportCsv(reportMonth));
                if (res?.ok) { setNotice(`GST report exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
              }} />
              <Button label="Export Khata Statement" size="lg" variant="secondary" onClick={async () => {
                const res = await run(() => api.exportKhataStatementCsv());
                if (res?.ok) { setNotice(`Khata statement exported: ${res.value.path}`); void tryShareReport(res.value.path, res.value.fileName); }
              }} />
            </HStack>
          </VStack>
        </Section>
      </VStack>
    </Drawer>
  );
}
