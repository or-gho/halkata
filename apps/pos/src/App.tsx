import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactElement } from "react";
import { convertFileSrc } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { scan, cancel, Format } from "@tauri-apps/plugin-barcode-scanner";
import { AppShell } from "@astryxdesign/core/AppShell";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
// Custom inline SVG icons (b-07 D2): shapes copied as paths only, no icon library import.
import { Thumbnail } from "@astryxdesign/core/Thumbnail";
import { FileInput } from "@astryxdesign/core/FileInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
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
  getPosApi, previewInvoiceTotals, lineGrossPaise, generateSku, MAX_HELD_BILLS,
  normalizeStoredInvoicePrefix, fyScopeKeyFromUtcMs, formatInvoiceNo,
  buildUpiUri, computeGstBreakup,
  type Product, type Customer, type CartItem, type HeldBill, type Invoice,
  type StockInsight, type KhataEntry, type Unit, type PosApi, type Result,
  type StoreSettings, type ProductBatch, type ImportProduct, type ImportResult,
  type RawCatalogImportRow, computePoLine, computeDebitNoteReturnPaise,
  type PrintResult, type PrinterInfo, type StoreSettingsHardware, type ScanVariantItem,
  type RoundOffMode, type InsightsReport, type BackupArtifact, type GoogleDriveBackupInfo,
  type LicenseCheckResult,
  type Supplier, type PurchaseOrder, type SupplierSettlementPreview, type SupplierPaymentVoucher,
  type SupplierPaymentAllocationInput, type SupplierCreditDashboard,
} from "./services/posApi";

// Bottom tab bar (b-03 D12/D13 + b-07 D1/D2): 1-word labels, custom SVG icons.
export type PosThemeSlug = "stone" | "y2k";
export type ColorMode = "light" | "dark";
export const ThemeContext = createContext<{
  currentTheme: PosThemeSlug; toggleTheme: () => void;
  colorMode: ColorMode; toggleColorMode: () => void;
}>({
  currentTheme: "stone",
  toggleTheme: () => undefined,
  colorMode: "light",
  toggleColorMode: () => undefined,
});
export function usePosTheme() {
  return useContext(ThemeContext);
}

export type SvgIconName =
  | "bill" | "history" | "stock" | "khata" | "scan" | "account"
  | "pause" | "qr" | "camera" | "file" | "message" | "check" | "trash"
  | "sun" | "moon" | "chevron-down" | "close"
  | "settings" | "analytics" | "drive-sync" | "offline-backup";

const ICON_PATHS: Record<SvgIconName, ReactElement> = {
  bill: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>),
  history: (<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>),
  stock: (<><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>),
  khata: (<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>),
  scan: (<><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M7 8v8" /><path d="M11 8v8" /><path d="M15 8v8" /><path d="M18 8v8" /></>),
  account: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></>),
  pause: (<><circle cx="12" cy="12" r="10" /><line x1="10" y1="15" x2="10" y2="9" /><line x1="14" y1="15" x2="14" y2="9" /></>),
  qr: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3z" /><path d="M21 14v.01" /><path d="M14 21v.01" /><path d="M21 21v.01" /><path d="M17 17h4v4h-4z" /></>),
  camera: (<><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></>),
  file: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M10 13c-.5.5-1 1-1 2s.5 1.5 1 2" /><path d="M14 13c.5.5 1 1 1 2s-.5 1.5-1 2" /></>),
  message: (<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></>),
  check: (<polyline points="20 6 9 17 4 12" />),
  trash: (<><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></>),
  sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></>),
  moon: (<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />),
  "chevron-down": (<polyline points="6 9 12 15 18 9" />),
  close: (<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>),
  settings: (<><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></>),
  analytics: (<><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M7 15v3" /><path d="M12 10v8" /><path d="M17 6v12" /></>),
  "drive-sync": (<><path d="M17.5 19a4.5 4.5 0 0 0 0-9h-1.8A7 7 0 0 0 4 12.9 4 4 0 0 0 6 19z" /><path d="m9 15 3 3 3-3" /><path d="M12 12v6" /></>),
  "offline-backup": (<><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" /><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" /></>),
};

export function SvgIcon({ name }: { name: SvgIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ width: "1.5rem", height: "1.5rem", flexShrink: 0 }}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

// b-10 bottom tab bar: Bill / Stock / Khata / Acc (History opens from Bill header).
const BOTTOM_TABS = [
  { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
  { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
  { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
] as const;
const ROUTES = [
  { path: "/bill", label: "Bill", icon: "bill" as SvgIconName },
  { path: "/history", label: "History", icon: "history" as SvgIconName },
  { path: "/inventory", label: "Stock", icon: "stock" as SvgIconName },
  { path: "/customers", label: "Khata", icon: "khata" as SvgIconName },
] as const;
type RoutePath = (typeof ROUTES)[number]["path"];
// /insights, /dashboard, /account and /suppliers are reached from /account and tab flows.
type AnyRoute = RoutePath | "/insights" | "/dashboard" | "/account" | "/suppliers";
const ALL_PATHS: readonly AnyRoute[] = [...ROUTES.map((r) => r.path), "/insights", "/dashboard", "/account", "/suppliers"] as AnyRoute[];
const FULL_WIDTH_ROUTES: readonly AnyRoute[] = ["/history", "/inventory", "/insights", "/customers", "/dashboard", "/account", "/suppliers"];

// b-10 D5/D6: exact neutral anti-steering copy (zero prices/URLs/CTAs).
const LICENSE_MSG_ENTITLEMENT_REQUIRED = "No license key installed; visit the account manager for more info.";
const LICENSE_MSG_EXPIRED = "Your key has expired; visit the account manager for more info.";
const LICENSE_MSG_CLOCK_ROLLBACK = "Clock moved backward; license check blocked.";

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
// b-11 D1: legacy stored round/off coerces to customer on UI load (storage untouched).
function coerceRoundOffMode(mode: string | null | undefined): RoundOffMode {
  return mode === "shop" ? "shop" : "customer";
}
// b-07 D10: finite positive rupees -> paise, otherwise a typed inline Error.
function parseRupeesInput(v: string): { ok: true; paise: number } | { ok: false; error: string } {
  const rupees = Number(v.trim());
  if (v.trim() === "" || !Number.isFinite(rupees) || rupees <= 0) return { ok: false, error: "Enter valid amount" };
  const paise = Math.round(rupees * 100);
  if (!Number.isSafeInteger(paise)) return { ok: false, error: "Enter valid amount" };
  return { ok: true, paise };
}
// b-07 D9/D15: ISO -> local "23 Dec 2026, 10:40 AM".
function fmtDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d
    .toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true })
    .replace(/\b(am|pm)\b/i, (m) => m.toUpperCase());
}
// b-07 D8/D13: Advance (negative balance) shown as positive rupees, never "-₹".
function fmtBalance(paise: number): string {
  if (paise < 0) return `Advance ${fmt(-paise)}`;
  if (paise > 0) return `Due ${fmt(paise)}`;
  return "Settled";
}
function customerBadge(c: Customer): { label: string; variant: "error" | "warning" | "success" } {
  if (c.creditBalancePaise > 0) return { label: `Due ${fmt(c.creditBalancePaise)}`, variant: "error" };
  if (c.creditBalancePaise < 0) return { label: `Advance ${fmt(-c.creditBalancePaise)}`, variant: "warning" };
  return { label: "Settled", variant: "success" };
}
// b-07 D7: Due (highest first) -> Advance -> Settled.
function sortCustomers(list: Customer[]): Customer[] {
  const rank = (c: Customer) => (c.creditBalancePaise > 0 ? 0 : c.creditBalancePaise < 0 ? 1 : 2);
  return [...list].sort((a, b) => {
    const r = rank(a) - rank(b);
    if (r !== 0) return r;
    if (rank(a) === 0) return b.creditBalancePaise - a.creditBalancePaise;
    if (rank(a) === 1) return a.creditBalancePaise - b.creditBalancePaise;
    return a.name.localeCompare(b.name);
  });
}
// Product image sources: data URLs (mock/web) pass through; absolute Tauri
// paths load via the assetProtocol scope ($APPDATA/product_images/**).
function productImageSrc(product: Product): string | undefined {
  const path = product.imagePath;
  if (!path) return undefined;
  if (path.startsWith("data:")) return path;
  if (path.startsWith("/")) return convertFileSrc(path);
  return undefined;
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

function buildReceiptText(invoice: Invoice, products: Product[], shopName: string, gstin?: string | null): string {
  const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
  const breakup = computeGstBreakup(invoice.totalPaise, invoice.roundOffPaise, invoice.cgstPaise, invoice.sgstPaise, gstin);
  const lines = [
    shopName,
    ...(gstin?.trim() ? [`GSTIN ${gstin.trim()}`] : []),
    ...(invoice.invoiceType === "B2B" ? [
      "TAX INVOICE (B2B)",
      ...(invoice.buyerGstin?.trim() ? [`Buyer GSTIN ${invoice.buyerGstin.trim()}`] : []),
    ] : []),
    `Invoice ${invoice.invoiceNo}`,
    `Date ${fmtDateTime(invoice.createdAt)}`,
    ...invoice.items.map((item) => `${nameOf(item.productId)} x${item.qty} ${fmt(lineGrossPaise(item))}`),
    `Subtotal ${fmt(invoice.subtotalPaise)}`,
    ...(breakup ? [
      `Taxable Value ${fmt(breakup.taxablePaise)}`,
      `CGST ${fmt(breakup.cgstPaise)}`,
      `SGST ${fmt(breakup.sgstPaise)}`,
    ] : []),
    `Discount ${fmt(invoice.discountPaise)}`,
    `Round-off ${fmtSigned(invoice.roundOffPaise)}`,
    `Total ${fmt(invoice.totalPaise)}`,
    `Payment ${paymentLabel(invoice.paymentMode)}`,
  ];
  return lines.join("\n");
}

// b-11 D10: shared PNG WhatsApp share (sharekit -> wa.me -> download fallback).
async function sharePngOnWhatsApp(pngDataUrl: string, fileName: string, text: string): Promise<void> {
  if (!pngDataUrl) return;
  let tempFilePath: string | null = null;
  try {
    const base64 = pngDataUrl.split(",")[1] || pngDataUrl;
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    await writeFile(fileName, bytes, { baseDir: BaseDirectory.Cache });
    const cacheDir = await appCacheDir();
    tempFilePath = await join(cacheDir, fileName);
  } catch { /* fall through to wa.me */ }
  if (tempFilePath) {
    try {
      await shareFile(`file://${tempFilePath}`, { mimeType: "image/png", title: text });
      return;
    } catch { /* fall through to wa.me */ }
  }
  try {
    await openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
    return;
  } catch { /* fall through to browser */ }
  const a = document.createElement("a");
  a.href = pngDataUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

function buildSupplierPaymentText(voucher: SupplierPaymentVoucher, shopName: string): string {
  const lines = [
    shopName,
    "Supplier Payment",
    voucher.supplierName,
    `Previous Due ${fmt(voucher.previousDuePaise)}`,
    `Paid Today ${fmt(voucher.paidTodayPaise)}`,
    `Remaining Due ${fmt(voucher.remainingDuePaise)}`,
    ...voucher.allocations.map((a) => `${a.poId} ${fmt(a.amountPaise)}`),
  ];
  return lines.join("\n");
}

async function renderSupplierPaymentPng(voucher: SupplierPaymentVoucher, shopName: string): Promise<string> {
  const text = buildSupplierPaymentText(voucher, shopName);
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

async function renderReceiptPng(invoice: Invoice, products: Product[], shopName: string, gstin?: string | null): Promise<string> {
  const text = buildReceiptText(invoice, products, shopName, gstin);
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
name (string), barcode (string|null), price (number, decimal rupees), mrp (number, decimal rupees),
gst (0|5|12|18|28), unit ("pcs"|"kg"|"g"|"ltr").
Defaults qty=0, cost=0 (catalog only, no batches).
Example: [{"name":"Tata Salt 1kg","barcode":"890100100001","price":28,"mrp":30,"gst":0,"unit":"pcs"}]`;

function Feedback({ message, isError }: { message: string; isError?: boolean }) {
  if (!message) return null;
  return <Badge label={message} variant={isError ? "error" : "success"} />;
}

export function App() {
  const { colorMode, toggleColorMode } = usePosTheme();
  const api = useMemo<PosApi>(() => getPosApi(), []);
  const [route, setRoute] = useState<AnyRoute>(() => routeFromPath());
  const [selectedSupplierId, setSelectedSupplierId] = useState<string | null>(() => {
    const m = typeof window !== "undefined" ? window.location.pathname.match(/^\/suppliers\/([^/]+)$/) : null;
    return m ? decodeURIComponent(m[1]) : null;
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
  const [insights, setInsights] = useState<StockInsight[]>([]);
  const [insightsSummary, setInsightsSummary] = useState<InsightsReport | null>(null);

  const [globalError, setGlobalError] = useState("");
  const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
  const [license, setLicense] = useState<LicenseCheckResult | null>(null);
  const isMobile = useMediaQuery("(max-width: 47.99em)");

  const refreshLicense = useCallback(async () => {
    const r = await api.licenseCheck();
    if (r.ok) setLicense(r.value);
    else setLicense({ status: "missing", errorCode: "ENTITLEMENT_REQUIRED", message: LICENSE_MSG_ENTITLEMENT_REQUIRED });
  }, [api]);

  useEffect(() => {
    if (route === "/bill" || route === "/dashboard" || route === "/account") void refreshLicense();
  }, [route, refreshLicense]);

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
    <>
      <style>{`.app-shell-main::-webkit-scrollbar,main::-webkit-scrollbar{width:8px} .app-shell-main::-webkit-scrollbar-thumb,main::-webkit-scrollbar-thumb{background:var(--color-border)}`}</style>
    <AppShell
      contentPadding={4}
      topNav={
        <TopNav
          label="Main"
          heading={<TopNavHeading heading={shopName} />}
          endContent={
            <HStack gap={1} vAlign="center">
              <Button
                label={colorMode === "light" ? "Switch to dark mode" : "Switch to light mode"}
                isIconOnly
                size="lg"
                variant="ghost"
                icon={<SvgIcon name={colorMode === "light" ? "moon" : "sun"} />}
                onClick={toggleColorMode}
              />
            </HStack>
          }
        />
      }
    >
      <Layout
        height="fill"
        contentWidth={!isMobile && FULL_WIDTH_ROUTES.includes(route) ? "100%" : "26.25rem"}
        footer={
          <LayoutFooter hasDivider padding={2} label="Bottom bar">
            <VStack gap={2}>
              {route === "/bill" && license?.status === "valid" && (
                <HStack gap={3} vAlign="center" justify="between">
                  <Text type="large" weight="bold" hasTabularNumbers>
                    {`${fmt(totals.totalPaise)} • ${cartCount} item${cartCount === 1 ? "" : "s"}`}
                  </Text>
                  <Button label="Checkout" variant="primary" size="lg" isDisabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} />
                </HStack>
              )}
              <nav aria-label="Primary navigation">
                <Grid columns={4} gap={0} width="100%">
                  {BOTTOM_TABS.map((r) => {
                    const isActive = route === r.path;
                    return (
                      <Button
                        key={r.path}
                        label={r.label}
                        size="lg"
                        variant="ghost"
                        width="100%"
                        onClick={() => navigate(r.path)()}
                      >
                        <VStack gap={0} align="center">
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "3.5rem",
                              height: "2rem",
                              borderRadius: "var(--radius-full)",
                              background: isActive ? "var(--color-accent)" : "transparent",
                              color: isActive ? "var(--color-on-accent)" : "inherit",
                            }}
                          >
                            <SvgIcon name={r.icon} />
                          </span>
                          <Text type="supporting" {...(isActive ? { weight: "bold" as const } : {})}>{r.label}</Text>
                        </VStack>
                      </Button>
                    );
                  })}
                  <Button
                    label="Acc"
                    size="lg"
                    variant="ghost"
                    width="100%"
                    onClick={() => navigate("/account")()}
                  >
                    <VStack gap={0} align="center">
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "3.5rem",
                          height: "2rem",
                          borderRadius: "var(--radius-full)",
                          background: route === "/account" ? "var(--color-accent)" : "transparent",
                          color: route === "/account" ? "var(--color-on-accent)" : "inherit",
                        }}
                      >
                        <SvgIcon name="account" />
                      </span>
                      <Text type="supporting" {...(route === "/account" ? { weight: "bold" as const } : {})}>Acc</Text>
                    </VStack>
                  </Button>
                </Grid>
              </nav>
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
                onOpenHistory={() => navigate("/history")()}
                license={license} onLicenseChange={setLicense} onRefreshLicense={refreshLicense}
                settingsOpen={settingsOpen} checkoutOpen={checkoutOpen} isMobile={isMobile} />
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
            {route === "/dashboard" && (
              <DashboardScreen api={api} license={license} onOpenAccount={() => navigate("/account")()} onOpenSuppliers={() => navigate("/suppliers")()} />
            )}
            {route === "/account" && (
              <AccountPage
                api={api} settings={storeSettings} summary={insightsSummary}
                onOpenSettings={() => setSettingsOpen(true)}
                onOpenInsights={() => navigate("/insights")()}
                onOpenDashboard={() => navigate("/dashboard")()}
                onSaved={() => void refresh()}
                license={license} onLicenseChange={setLicense} onRefreshLicense={refreshLicense}
              />
            )}
            {route === "/suppliers" && (
              <SuppliersScreen
                api={api}
                shopName={shopName}
                selectedSupplierId={selectedSupplierId}
                onSelectSupplier={(sid) => {
                  setSelectedSupplierId(sid);
                  if (typeof window !== "undefined") {
                    window.history.pushState(null, "", sid ? `/suppliers/${encodeURIComponent(sid)}` : "/suppliers");
                  }
                }}
              />
            )}
          </VStack>
        </LayoutContent>
      </Layout>
      <CheckoutSheet
        api={api} products={products} cart={cart} customers={customers} storeSettings={storeSettings}
        onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
        isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
        onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
        refresh={refresh}
      />
      <StoreSettingsSheet
        api={api} settings={storeSettings}
        isOpen={settingsOpen} onOpenChange={setSettingsOpen}
        onSaved={() => void refresh()} isMobile={isMobile}
      />
    </AppShell>
    </>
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

// Receipt payment line only (§3.2): 'credit_khata' renders "Credit-Khata"; all other modes render unchanged.
const paymentLabel = (m: string) => (m === "credit_khata" ? "Credit-Khata" : m);

function Receipt({ invoice, products, storeSettings, onNewBill, hideShareOnWhatsApp, customerName }: {
  invoice: Invoice; products: Product[]; storeSettings?: StoreSettings | null;
  onNewBill?: () => void;
  hideShareOnWhatsApp?: boolean;
  customerName?: string;
}) {
  const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
  const shopName = storeSettings?.shopName ?? "Hal-Khata";
  const [receiptPng, setReceiptPng] = useState("");

  const shareOnWhatsApp = async () => {
    const pngDataUrl = await renderReceiptPng(invoice, products, shopName, storeSettings?.gstin).catch(() => "");
    if (!pngDataUrl) return;
    setReceiptPng(pngDataUrl);
    const text = buildReceiptText(invoice, products, shopName, storeSettings?.gstin);
    await sharePngOnWhatsApp(pngDataUrl, `receipt-${invoice.invoiceNo}.png`, text);
  };
  const breakup = computeGstBreakup(invoice.totalPaise, invoice.roundOffPaise, invoice.cgstPaise, invoice.sgstPaise, storeSettings?.gstin);
  const logoUrl = storeSettings?.shopLogoDataUrl && storeSettings.shopLogoDataUrl.startsWith("data:image/") ? storeSettings.shopLogoDataUrl : null;
  const showQr = invoice.paymentMode !== "cash" && !!storeSettings?.upiId?.trim();

  return (
    <Card padding={3}>
      <VStack gap={1}>
        <Heading level={3} id="receipt-heading" tabIndex={-1}>58mm Thermal Receipt</Heading>
        <Badge label={invoice.paymentMode === "credit_khata" ? "On Khata" : "Paid"}
          variant={invoice.paymentMode === "credit_khata" ? "warning" : "success"} />
        {logoUrl && (
          <Thumbnail src={logoUrl} alt="Shop logo" label="Shop logo" style={{ width: "6rem", height: "6rem" }} />
        )}
        <Text type="body" display="block" weight="bold">{shopName}</Text>
        {storeSettings?.phone?.trim() && <Text type="body" display="block">{storeSettings.phone}</Text>}
        {storeSettings?.address?.trim() && <Text type="body" display="block">{storeSettings.address}</Text>}
        {storeSettings?.gstin?.trim() && <Text type="body" display="block">{`GSTIN ${storeSettings.gstin.trim()}`}</Text>}
        {invoice.invoiceType === "B2B" && (
          <>
            <Badge label="TAX INVOICE (B2B)" variant="info" />
            {invoice.buyerGstin?.trim() && (
              <Text type="body" display="block">{`Buyer GSTIN ${invoice.buyerGstin.trim()}`}</Text>
            )}
          </>
        )}
        <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
        <Text type="body" display="block">{`Date ${fmtDateTime(invoice.createdAt)}`}</Text>
        {invoice.paymentMode === "credit_khata" && customerName?.trim() && (
          <Text type="body" display="block">{customerName}</Text>
        )}
        {invoice.items.map((item, idx) => (
          <Text key={`${item.productId}-${item.batchId ?? idx}`} type="code" display="block">
            {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
          </Text>
        ))}
        <Text type="code" display="block" justify="end">{`Subtotal  ${fmt(invoice.subtotalPaise)}`}</Text>
        {breakup && (
          <>
            <Text type="code" display="block" justify="end">{`Taxable Value  ${fmt(breakup.taxablePaise)}`}</Text>
            <Text type="code" display="block" justify="end">{`CGST  ${fmt(breakup.cgstPaise)}`}</Text>
            <Text type="code" display="block" justify="end">{`SGST  ${fmt(breakup.sgstPaise)}`}</Text>
          </>
        )}
        <Text type="code" display="block" justify="end">{`Discount  ${fmt(invoice.discountPaise)}`}</Text>
        <Text type="code" display="block" justify="end">{`Round-off  ${fmtSigned(invoice.roundOffPaise)}`}</Text>
        <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
        <Text type="code" display="block" justify="end">{`Payment  ${paymentLabel(invoice.paymentMode)}`}</Text>
        {showQr && storeSettings?.upiId && (
          <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
        )}
        {receiptPng && (
          <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
        )}
        <HStack gap={2} wrap="wrap">
          {!hideShareOnWhatsApp && (
            <Button label="Share on WhatsApp" variant="secondary" size="lg"
              icon={<SvgIcon name="message" />} onClick={() => void shareOnWhatsApp()} />
          )}
          {onNewBill && (
            <Button label="New Bill" variant="primary" size="lg" icon={<SvgIcon name="check" />} onClick={onNewBill} />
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
  const [shopLogoDataUrl, setShopLogoDataUrl] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [invoicePrefix, setInvoicePrefix] = useState("");
  const [maxHeldBills, setMaxHeldBills] = useState(3);
  const { currentTheme, toggleTheme } = usePosTheme();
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
      setRoundOffMode(coerceRoundOffMode(settings.roundOffMode));
      setShopLogoDataUrl(settings.shopLogoDataUrl ?? "");
      setInvoicePrefix(settings.invoicePrefix);
      setMaxHeldBills(settings.maxHeldBills ?? settings.max_held_bills ?? 3);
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
        <HStack gap={2} justify="between" vAlign="center">
          <Heading level={2}>Store Settings</Heading>
          <Button label="Close store settings" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
            onClick={() => onOpenChange(false)} />
        </HStack>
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
        <TextInput label="Invoice Prefix" value={invoicePrefix} onChange={setInvoicePrefix} />
        <Text type="supporting">{`Preview: ${formatInvoiceNo(normalizeStoredInvoicePrefix(invoicePrefix), fyScopeKeyFromUtcMs(Date.now()), 1)}`}</Text>
        <Selector label="Theme" options={[
          { value: "stone", label: "Stone" },
          { value: "y2k", label: "Y2K" },
        ]} value={currentTheme} onChange={(v) => {
          const next = v === "y2k" ? "y2k" : "stone";
          if (next !== currentTheme) toggleTheme();
        }} />
        <Selector label="Rounding mode" options={[
          { value: "customer", label: "Customer-Favored" },
          { value: "shop", label: "Shop-Favored" },
        ]} value={roundOffMode} onChange={(v) => setRoundOffMode((v as RoundOffMode | null) ?? "customer")} />
        <TextInput label="Shop logo data URL" value={shopLogoDataUrl} onChange={setShopLogoDataUrl} placeholder="data:image/png;base64,..." />
        <HStack gap={2} vAlign="center">
          <SvgIcon name="camera" />
          <FileInput label="Shop logo upload" accept="image/*" maxSize={5242880}
            value={logoFile}
            onChange={async (files) => {
              const f = Array.isArray(files) ? files[0] ?? null : files;
              setLogoFile(f);
              if (f) {
                try { setShopLogoDataUrl(await resizeImageToWebp(f)); }
                catch { setError("Could not read that image"); }
              }
            }} />
        </HStack>
        {shopLogoDataUrl.startsWith("data:image/") && (
          <Thumbnail src={shopLogoDataUrl} alt="Shop logo preview" label="Shop logo preview" style={{ width: "6rem", height: "6rem" }} />
        )}
        <Selector label="Max held bills" options={Array.from({ length: 10 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))}
          value={String(maxHeldBills)} onChange={(v) => setMaxHeldBills(Math.min(10, Math.max(1, Number(v) || 3)))} />
        <Text type="supporting">Display preference only (1–10, default 3); the Held Bills strip always caps at 3.</Text>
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
            shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware, roundOffMode, invoicePrefix, maxHeldBills,
            shopLogoDataUrl: shopLogoDataUrl.trim() === "" ? null : shopLogoDataUrl.trim(),
          }), "Settings saved");
          if (res?.ok) { onSaved(); onOpenChange(false); }
        }} />
      </VStack>
    </BottomSheet>
  );
}

function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill, onOpenHistory, license, onLicenseChange, onRefreshLicense, settingsOpen, checkoutOpen, isMobile }: {
  api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
  customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
  storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
  onOpenHistory: () => void; license: LicenseCheckResult | null;
  onLicenseChange: (license: LicenseCheckResult) => void;
  onRefreshLicense: () => Promise<void>;
  settingsOpen: boolean; checkoutOpen: boolean; isMobile: boolean;
}) {
  const [query, setQuery] = useState("");
  const [searchDismissed, setSearchDismissed] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [variantModalOpenState, setVariantModalOpen] = useState(false);
  const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
  const [fractionalItem, setFractionalItem] = useState<CartItem | null>(null);
  const [fractionalQty, setFractionalQty] = useState("");
  const [licenseKeyInput, setLicenseKeyInput] = useState("");
  const [licenseError, setLicenseError] = useState("");
  const [verifyingLicense, setVerifyingLicense] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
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

  // HID wedge is gated OFF whenever any sheet/modal is open (D16) or the
  // render-time license gate blocks billing (b-10 D2).
  useHidScanner({
    enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen && license?.status === "valid",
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

  const activateLicense = async () => {
    setLicenseError("");
    setVerifyingLicense(true);
    const res = await api.licenseVerify(licenseKeyInput.trim());
    setVerifyingLicense(false);
    if (!res.ok) { setLicenseError(res.error.message); return; }
    onLicenseChange(res.value);
    if (res.value.status === "valid") setLicenseKeyInput("");
  };

  const billingHeader = (
    <HStack gap={2} justify="between" vAlign="center">
      <Heading level={1}>Billing</Heading>
      <Button label="History" size="lg" variant="secondary" icon={<SvgIcon name="history" />} onClick={() => setHistoryOpen(true)}>History</Button>
    </HStack>
  );

  const historyDrawer = (
    <Drawer isOpen={historyOpen} onOpenChange={setHistoryOpen} label="Bill history" padding={4} side="end">
      <VStack gap={3}>
        <HStack gap={2} justify="between" vAlign="center">
          <Heading level={2}>Bill history</Heading>
          <Button label="Close history" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
            onClick={() => setHistoryOpen(false)} />
        </HStack>
        <Button label="Open History page" size="lg" variant="secondary"
          onClick={() => { setHistoryOpen(false); onOpenHistory(); }} />
        <HistoryScreen api={api} products={products} customers={customers} storeSettings={storeSettings} hideHeading />
      </VStack>
    </Drawer>
  );

  // b-10 D2/D5/D6: render-time gate on /bill. Missing -> neutral key entry;
  // expired / rollback -> neutral notice only. Never a route redirect.
  if (license === null) {
    return (
      <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
        {billingHeader}
        <Text type="body" color="secondary">Checking license…</Text>
        {historyDrawer}
      </VStack>
    );
  }
  if (license.status !== "valid") {
    const isMissing = license.status === "missing";
    const message = license.status === "clock_rollback"
      ? LICENSE_MSG_CLOCK_ROLLBACK
      : license.status === "expired"
        ? LICENSE_MSG_EXPIRED
        : LICENSE_MSG_ENTITLEMENT_REQUIRED;
    return (
      <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
        {billingHeader}
        <Section>
          <VStack gap={3}>
            {isMissing ? (
              <>
                <Heading level={2}>Enter your license key</Heading>
                <Text type="body" display="block">{message}</Text>
                <TextInput label="License key" value={licenseKeyInput}
                  onChange={(v) => { setLicenseKeyInput(v); setLicenseError(""); }} />
                {licenseError && <Feedback message={licenseError} isError />}
                <Button label="Activate license" variant="primary" size="lg"
                  isDisabled={verifyingLicense || licenseKeyInput.trim() === ""}
                  onClick={() => void activateLicense()} />
              </>
            ) : (
              <>
                <Heading level={2}>{license.status === "clock_rollback" ? "License check blocked" : "License expired"}</Heading>
                <Text type="body" display="block">{message}</Text>
                <Button label="Retry license check" variant="secondary" size="lg"
                  onClick={() => void onRefreshLicense()} />
              </>
            )}
          </VStack>
        </Section>
        {historyDrawer}
      </VStack>
    );
  }

  return (
    <VStack gap={4} style={{ paddingBlockEnd: "var(--spacing-12)" }}>
      {billingHeader}
      <Feedback message={error} isError />
      <Feedback message={notice} />
      {lastInvoice && (
        <Receipt invoice={lastInvoice} products={products} storeSettings={storeSettings}
          customerName={customers.find((c) => c.id === lastInvoice.customerId)?.name}
          onNewBill={() => { setQuery(""); onNewBill?.(); }} />
      )}
      <Section>
        <VStack gap={3}>
          <Heading level={2}>Cart</Heading>
          {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
          <List hasDividers>
            {cart.map((item) => {
              const p = productById.get(item.productId);
              const overStock = p !== undefined && item.qty > p.stockQty;
              const isFractional = p?.unit === "kg" || p?.unit === "g" || p?.unit === "ltr";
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
                        <HStack gap={0} vAlign="center" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-element)" }}>
                          <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
                          {isFractional ? (
                            <Button label={`Edit quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => { setFractionalItem(item); setFractionalQty(String(item.qty)); }}>{String(item.qty)}</Button>
                          ) : (
                            <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
                          )}
                          <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
                        </HStack>
                        <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" isIconOnly
                          icon={<SvgIcon name="trash" />}
                          onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }} />
                      </HStack>
                    </VStack>
                  } />
              );
            })}
          </List>
          <Text type="large" weight="bold" hasTabularNumbers>{`Total ${fmt(totals.totalPaise)}`}</Text>
        </VStack>
      </Section>
      <VStack gap={4} style={{ position: "sticky", bottom: 0, zIndex: 2, background: "var(--color-background-body)" }}>
        <Section>
          <VStack gap={3}>
            <Heading level={2}>{`Held Bills (${heldBills.length}/${MAX_HELD_BILLS})`}</Heading>
            <HStack gap={2} wrap="wrap" aria-label="Held bills">
              <Button label="Active bill" size="lg" variant="primary">Active</Button>
              {heldBills.map((b) => (
                <Button key={b.id} label={`Switch to held bill ${b.label}`} size="lg" variant="secondary"
                  icon={<SvgIcon name="pause" />}
                  onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
                  {`Held ${b.label}`}
                </Button>
              ))}
              <Button label="Hold bill" size="lg" variant="ghost" icon={<SvgIcon name="pause" />}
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
        <Section>
          <VStack gap={3}>
            <HStack gap={2} vAlign="center" wrap="wrap">
              <Popover
                label="Product search results"
                placement="above"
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
                <HStack gap={1} vAlign="end" style={{ width: "100%", flexWrap: "nowrap" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
                      onChange={(v) => { setQuery(v); setSearchDismissed(false); }} ref={searchRef} />
                  </div>
                  <Button label="Show search results" size="lg" variant="ghost" isIconOnly
                    icon={<SvgIcon name="chevron-down" />} />
                </HStack>
              </Popover>
              <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
                icon={<SvgIcon name="scan" />} onClick={() => { void startMobileScan(); }} />
            </HStack>
          </VStack>
        </Section>
      </VStack>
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
          <Text type="body" color="secondary">Fractional quantities like 0.25, 0.5, 1.25 are supported for kg/g/ltr items.</Text>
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
      {historyDrawer}
    </VStack>
  );
}

function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess, refresh }: {
  api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
  onOpenSettings?: () => void;
  isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
  refresh: () => Promise<void>;
}) {
  const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
  // "__walkin__" is the explicit Walk-in sentinel; undefined = no selection yet.
  // Submitted null/Walk-in is only ever the result of that explicit choice (§3.4).
  const [customerSelection, setCustomerSelection] = useState<string | undefined>(undefined);
  const [localCustomers, setLocalCustomers] = useState<Customer[]>(customers);
  useEffect(() => { setLocalCustomers(customers); }, [customers]);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState("");
  const [newCustomerPhone, setNewCustomerPhone] = useState("");
  const [addCustomerError, setAddCustomerError] = useState("");
  const [customerError, setCustomerError] = useState("");
  const [customerQuery, setCustomerQuery] = useState("");
  const [discountError, setDiscountError] = useState("");
  const [discount, setDiscount] = useState("");
  const [roundOffMode, setRoundOffMode] = useState<RoundOffMode>("customer");
  const [invoiceType, setInvoiceType] = useState<"B2C" | "B2B">("B2C");
  const [buyerGstin, setBuyerGstin] = useState("");
  const [gstinError, setGstinError] = useState("");
  const { error, setError, run } = useAction();
  useEffect(() => {
    if (isOpen) {
      setRoundOffMode(coerceRoundOffMode(storeSettings?.roundOffMode));
      setInvoiceType("B2C");
      setBuyerGstin("");
      setGstinError("");
    }
  }, [isOpen, storeSettings]);
  const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
  const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, 0, roundOffMode);
  const createCustomer = async () => {
    setAddCustomerError("");
    const res = await api.addCustomer({ name: newCustomerName, phone: newCustomerPhone });
    if (!res.ok) { setAddCustomerError(res.error.message); return; }
    setLocalCustomers((prev) => [...prev, res.value]);
    setCustomerSelection(res.value.id);
    setShowAddCustomer(false);
    setNewCustomerName("");
    setNewCustomerPhone("");
    await refresh();
  };

  const confirm = async () => {
    setError("");
    setCustomerError("");
    setDiscountError("");
    // §3.4 fail-closed: a submitted non-null customerId absent from a fresh
    // listCustomers() blocks checkout with inline not_found — never Walk-in.
    let submittedCustomerId: string | undefined;
    if (customerSelection && customerSelection !== "__walkin__") {
      const fresh = await api.listCustomers();
      const freshList = fresh.ok ? fresh.value : localCustomers;
      const found = freshList.find((c) => c.id === customerSelection);
      if (!found) {
        setCustomerError("Customer not found");
        return;
      }
      if (mode === "credit_khata" && found.creditBalancePaise < 0) {
        setCustomerError("Advance customers cannot use Khata");
        return;
      }
      submittedCustomerId = customerSelection;
    }
    if (discount.trim() !== "") {
      if (!Number.isSafeInteger(discountPaise) || discountPaise < 0) { setDiscountError("Enter valid discount"); return; }
      if (discountPaise > totals.subtotalPaise) { setDiscountError("Discount exceeds subtotal"); return; }
    }
    setGstinError("");
    const normalizedGstin = invoiceType === "B2B" && buyerGstin.trim() !== "" ? buyerGstin.trim().toUpperCase() : null;
    if (normalizedGstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(normalizedGstin)) {
      setGstinError("Invalid 15-character GSTIN");
      return;
    }
    const res = await run(() => api.checkout({
      paymentMode: mode, discountPaise, roundOffPaise: 0, roundOffMode,
      invoiceType,
      ...(normalizedGstin ? { buyerGstin: normalizedGstin } : {}),
      ...(submittedCustomerId ? { customerId: submittedCustomerId } : {}),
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
        {mode !== "cash" && (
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
        <TextInput label="Search customers" placeholder="Search customers" value={customerQuery}
          onChange={(v) => setCustomerQuery(v.trim().slice(0, 64))} />
        <HStack gap={2} vAlign="end" wrap="wrap">
          <Button label="Add new customer" size="lg" variant="secondary" onClick={() => { setShowAddCustomer((s) => !s); setAddCustomerError(""); }}>+ Add</Button>
          <Selector label="Customer" placeholder="Select customer" size="lg"
            options={[
              { value: "__walkin__", label: "Walk-in" },
              ...localCustomers
                .filter((c) => customerQuery.trim() === "" || c.name.toLowerCase().includes(customerQuery.trim().toLowerCase()))
                .map((c) => ({ value: c.id, label: `${c.name} — ${fmtBalance(c.creditBalancePaise)}` })),
            ]}
            value={customerSelection} onChange={(v) => { setCustomerSelection(v ?? undefined); setCustomerError(""); }} />
        </HStack>
        <Feedback message={customerError} isError />
        {showAddCustomer && (
          <VStack gap={2}>
            <TextInput label="New customer name" value={newCustomerName} onChange={setNewCustomerName} />
            <TextInput label="New customer phone" value={newCustomerPhone} onChange={setNewCustomerPhone} />
            <Feedback message={addCustomerError} isError />
            <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
          </VStack>
        )}
        <TextInput label="Discount (₹)" value={discount} inputMode="decimal" onChange={(v) => { setDiscount(v); setDiscountError(""); }} />
        <Feedback message={discountError} isError />
        <SegmentedControl label="Invoice type" size="lg" value={invoiceType} onChange={(v) => setInvoiceType(v === "B2B" ? "B2B" : "B2C")}>
          <SegmentedControlItem value="B2C" label="B2C" />
          <SegmentedControlItem value="B2B" label="B2B" />
        </SegmentedControl>
        {invoiceType === "B2B" && (
          <>
            <TextInput label="Buyer GSTIN (optional)" placeholder="27AAPFU0939F1ZV" value={buyerGstin} onChange={(v) => { setBuyerGstin(v); setGstinError(""); }} />
            <Feedback message={gstinError} isError />
          </>
        )}
        <SegmentedControl label="Rounding mode" size="lg" value={roundOffMode} onChange={(v) => setRoundOffMode(v as RoundOffMode)}>
          <SegmentedControlItem value="customer" label="Customer-Favored" />
          <SegmentedControlItem value="shop" label="Shop-Favored" />
        </SegmentedControl>
        <Text type="body" hasTabularNumbers display="block" justify="end">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
        <Text type="body" hasTabularNumbers display="block" justify="end">{`Incl. CGST ${fmt(totals.cgstPaise)} • Incl. SGST ${fmt(totals.sgstPaise)}`}</Text>
        <Text type="body" hasTabularNumbers display="block" justify="end">{`Discount −${fmt(totals.discountPaise)}`}</Text>
        <Text type="body" hasTabularNumbers display="block" justify="end">{`Round-off ${fmtSigned(totals.roundOffPaise)}`}</Text>
        <Text type="large" weight="bold" hasTabularNumbers display="block" justify="end">{`Total ${fmt(totals.totalPaise)}`}</Text>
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
  const [editBatch, setEditBatch] = useState<ProductBatch | null>(null);
  const [batchCost, setBatchCost] = useState("");
  const [batchMrp, setBatchMrp] = useState("");
  const [batchSelling, setBatchSelling] = useState("");
  const [batchExpiry, setBatchExpiry] = useState("");
  const [batchQrUrl, setBatchQrUrl] = useState("");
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
  useEffect(() => {
    if (!editBatch) { setBatchQrUrl(""); return; }
    let cancelled = false;
    void QRCode.toDataURL(editBatch.batchCode, { margin: 1, width: 256 })
      .then((u) => { if (!cancelled) setBatchQrUrl(u); })
      .catch(() => { if (!cancelled) setBatchQrUrl(""); });
    return () => { cancelled = true; };
  }, [editBatch]);
  const openBatchSheet = (b: ProductBatch) => {
    setError("");
    setEditBatch(b);
    setBatchCost((b.costPricePaise / 100).toFixed(2));
    setBatchMrp(b.mrpPaise !== null && b.mrpPaise !== undefined ? (b.mrpPaise / 100).toFixed(2) : "");
    setBatchSelling(b.sellingPricePaise !== null && b.sellingPricePaise !== undefined ? (b.sellingPricePaise / 100).toFixed(2) : "");
    setBatchExpiry(b.expiryDate ?? "");
  };
  const saveBatchEdit = async () => {
    if (!editBatch) return;
    const costPaise = Math.round(Number(batchCost || "0") * 100);
    if (!Number.isSafeInteger(costPaise) || costPaise < 0) { setError("Cost must be >= 0"); return; }
    let mrpPaise: number | null = null;
    if (batchMrp.trim() !== "") {
      const m = Math.round(Number(batchMrp) * 100);
      if (!Number.isSafeInteger(m) || m < 0) { setError("MRP must be >= 0"); return; }
      mrpPaise = m;
    }
    let sellingPricePaise: number | null = null;
    if (batchSelling.trim() !== "") {
      const s = Math.round(Number(batchSelling) * 100);
      if (!Number.isSafeInteger(s) || s < 0) { setError("Selling price must be >= 0"); return; }
      sellingPricePaise = s;
    }
    const res = await run(() => api.updateBatch({
      batchId: editBatch.id,
      costPricePaise: costPaise,
      mrpPaise,
      sellingPricePaise,
      expiryDate: batchExpiry.trim() === "" ? null : batchExpiry.trim(),
    }), "Batch updated");
    if (res?.ok && detailsProduct) {
      setEditBatch(null);
      const refreshed = await api.listProductBatches(detailsProduct.id);
      if (refreshed.ok) setDetailsBatches(refreshed.value);
    }
  };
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
  const isCatalogJson = useMemo(() => {
    try {
      const parsed = JSON.parse(importText);
      if (!Array.isArray(parsed) || parsed.length === 0) return false;
      const first = parsed[0] as Record<string, unknown>;
      return typeof first === "object" && first !== null && "price" in first && "mrp" in first && "gst" in first && !("sellingPriceRupees" in first);
    } catch { return false; }
  }, [importText]);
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
            <Button label="Import JSON" variant="secondary" size="lg" icon={<SvgIcon name="file" />}
              onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
          </HStack>
        </VStack>
      </Section>
      {isMobile ? (
        <VStack gap={2}>
          {filtered.map((p) => {
            const b = stockBadge(p);
            return (
              <Card key={p.id} padding={3}>
                <VStack gap={2}>
                  <HStack gap={2} justify="between" vAlign="center">
                    <VStack gap={0}>
                      <Text type="large" weight="bold" display="block">{p.name}</Text>
                      <Text type="supporting" hasTabularNumbers display="block">{`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}</Text>
                    </VStack>
                    <Badge label={b.label} variant={b.variant} />
                  </HStack>
                  <HStack gap={2} wrap="wrap">
                    <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
                    <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
                  </HStack>
                </VStack>
              </Card>
            );
          })}
        </VStack>
      ) : (
        <div style={{ width: "100%", overflowX: "auto" }}>
          <Table<Product & Record<string, unknown>>
            data={filtered as Array<Product & Record<string, unknown>>}
            idKey="id"
            hasHover
            plugins={{
              nowrapHeaders: {
                transformHeaderCell: (props) => ({
                  ...props,
                  htmlProps: { ...props.htmlProps, style: { ...props.htmlProps.style, whiteSpace: "nowrap" } },
                }),
              },
            }}
            columns={[
              { key: "name", header: "Product", renderCell: (p: Product) => `${p.name} (${p.sku})` },
              { key: "stockQty", header: "Stock", renderCell: (p: Product) => `${p.stockQty} ${p.unit}` },
              { key: "status", header: "Status", renderCell: (p: Product) => { const b = stockBadge(p); return <Badge label={b.label} variant={b.variant} />; } },
              { key: "unitPricePaise", header: "Price", renderCell: (p: Product) => fmt(p.unitPricePaise) },
              {
                key: "actions", header: "Actions", renderCell: (p: Product) => (
                  <HStack gap={1} wrap="wrap">
                    <Button label={`Edit ${p.name}`} size="md" onClick={() => openEdit(p)}>Edit</Button>
                    <Button label={`Details ${p.name}`} size="md" onClick={() => void openDetails(p)}>Details</Button>
                  </HStack>
                ),
              },
            ]}
          />
        </div>
      )}
      <BottomSheet isOpen={formOpen} onOpenChange={setFormOpen} label={editing ? "Edit product" : "Add product"} padding={4} height="tall">
        <VStack gap={3}>
          <Heading level={2}>{editing ? "Edit product" : "Add product"}</Heading>
          <Feedback message={error} isError />
          {!editing && (
            <>
              <TextInput label="Product name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <TextInput label="SKU" value={previewSku} onChange={() => undefined} isReadOnly />
              <HStack gap={2} vAlign="center">
                <SvgIcon name="camera" />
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
            </>
          )}
          <TextInput label="Selling price (₹)" inputMode="decimal" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
          {!editing && (
            <>
              <TextInput label="MRP (₹)" inputMode="decimal" value={form.mrp} onChange={(v) => setForm({ ...form, mrp: v })} />
              <TextInput label="Cost (₹)" inputMode="decimal" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} />
              <Selector label="GST rate" options={[{ value: "0", label: "0%" }, { value: "500", label: "5%" }, { value: "1200", label: "12%" }, { value: "1800", label: "18%" }, { value: "2800", label: "28%" }]}
                value={form.gst} onChange={(v) => setForm({ ...form, gst: v ?? "0" })} />
              <TextInput label="Stock qty" inputMode="decimal" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
            </>
          )}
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
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>{detailsProduct?.name ?? "Product"}</Heading>
            <Button label="Close product details" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
              onClick={() => setDetailsProduct(null)} />
          </HStack>
          <Feedback message={error} isError />
          {detailsProduct && (
            <>
              <Thumbnail
                src={productImageSrc(detailsProduct) ?? (photoDataUrl && editing?.id === detailsProduct.id ? photoDataUrl : undefined)}
                alt={`${detailsProduct.name} photo`} label={detailsProduct.name}
                style={{ width: "6rem", height: "6rem" }} />
              {detailsProduct.barcode?.trim() && (
                <Text type="code" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode.trim()}`}</Text>
              )}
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
                    onClick={() => openBatchSheet(b)}
                    description={<Text type="supporting" hasTabularNumbers>{`${b.qtyRemaining} / ${b.qtyReceived} remaining • Cost ${fmt(b.costPricePaise)} • Sell ${b.sellingPricePaise != null ? fmt(b.sellingPricePaise) : "default"} • Exp ${b.expiryDate ?? "—"}`}</Text>}
                    endContent={
                      <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<SvgIcon name="qr" />}
                        onClick={(e) => { e.stopPropagation(); setQrCodeText(b.batchCode); }} />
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
      <BottomSheet isOpen={editBatch !== null} onOpenChange={(o) => { if (!o) setEditBatch(null); }} label="Batch details" padding={4} height="tall">
        <VStack gap={3}>
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>{`Batch ${editBatch?.batchCode ?? ""}`}</Heading>
            <Button label="Close batch details" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
              onClick={() => setEditBatch(null)} />
          </HStack>
          <Feedback message={error} isError />
          {editBatch && (
            <>
              <Text type="body" hasTabularNumbers display="block">{`Qty remaining: ${editBatch.qtyRemaining} / ${editBatch.qtyReceived}`}</Text>
              <Text type="body" hasTabularNumbers display="block">{`PO: ${editBatch.purchaseOrderId ?? "Cash / Opening"}`}</Text>
              <TextInput label="Batch cost (₹)" inputMode="decimal" value={batchCost} onChange={setBatchCost} />
              <TextInput label="Batch MRP (₹)" inputMode="decimal" value={batchMrp} onChange={setBatchMrp} placeholder="Product default" />
              <TextInput label="Batch selling price (₹)" inputMode="decimal" value={batchSelling} onChange={setBatchSelling} placeholder="Product default" />
              <TextInput label="Expiry date" value={batchExpiry} onChange={setBatchExpiry} placeholder="YYYY-MM-DD" />
              {batchQrUrl && (
                <VStack gap={1} align="center">
                  <Thumbnail src={batchQrUrl} alt={`QR code for ${editBatch.batchCode}`} label={`QR code for ${editBatch.batchCode}`}
                    style={{ width: "10rem", height: "10rem" }} />
                  <Text type="code" hasTabularNumbers>{editBatch.batchCode}</Text>
                </VStack>
              )}
              <HStack gap={2} wrap="wrap">
                <Button label="Save batch" variant="primary" size="lg" onClick={() => void saveBatchEdit()} />
                <Button label="Cancel batch edit" variant="ghost" size="lg" onClick={() => setEditBatch(null)}>Cancel</Button>
              </HStack>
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
          <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg","barcode":"890100100001","price":28,"mrp":30,"gst":0,"unit":"pcs"}]' value={importText} onChange={(v) => { setImportText(v); setImportResult(null); setNotice(""); }} />
          {!isCatalogJson && !importParse.ok && importText.trim() !== "" && (
            <Text type="body" color="secondary">{importParse.message}</Text>
          )}
          {importResult && (
            <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} Valid Items, ${(isCatalogJson ? 0 : (importPreview?.errorCount ?? 0)) + importResult.errors.length} row errors`}</Text>
          )}
          {isCatalogJson && (
            <Badge label="Catalog JSON detected (qty=0, cost=0, zero batches)" variant="info" />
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
            {isCatalogJson ? (
              <Button label="Import Catalog JSON" variant="primary" size="lg"
                onClick={async () => {
                  try {
                    const rows = JSON.parse(importText) as RawCatalogImportRow[];
                    const res = await api.catalogImportProducts(rows);
                    if (!res.ok) { setError(res.error.message); return; }
                    setImportResult(res.value);
                    if (res.value.errors.length > 0) {
                      setError(res.value.errors.map((e) => `Row ${e.index + 1}: ${e.error}`).join("; "));
                    } else {
                      setError("");
                      setNotice(`Imported ${res.value.imported} catalog items (0 batches)`);
                      await refresh();
                    }
                  } catch {
                    setError("Invalid JSON array");
                  }
                }} />
            ) : (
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
            )}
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
  const [payError, setPayError] = useState("");
  const [note, setNote] = useState("");
  const [khataCustomer, setKhataCustomer] = useState<Customer | null>(null);
  const [entries, setEntries] = useState<KhataEntry[]>([]);
  const [filter, setFilter] = useState<"all" | "due" | "advance" | "settled">("all");
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [addError, setAddError] = useState("");
  const { error, notice, setError, run } = useAction();

  const viewKhata = async (c: Customer) => {
    setKhataCustomer(c);
    const res = await api.listKhata(c.id);
    if (res.ok) setEntries(res.value); else setError(res.error.message);
  };

  const counts = {
    all: customers.length,
    due: customers.filter((c) => c.creditBalancePaise > 0).length,
    advance: customers.filter((c) => c.creditBalancePaise < 0).length,
    settled: customers.filter((c) => c.creditBalancePaise === 0).length,
  };
  const visibleCustomers = sortCustomers(customers).filter((c) =>
    filter === "all"
      ? true
      : filter === "due"
        ? c.creditBalancePaise > 0
        : filter === "advance"
          ? c.creditBalancePaise < 0
          : c.creditBalancePaise === 0,
  );
  const balanceLine = (c: Customer) =>
    c.creditBalancePaise < 0
      ? `${c.phone} • Advance ${fmt(-c.creditBalancePaise)}`
      : `${c.phone} • Balance ${fmt(c.creditBalancePaise)}`;

  const createCustomer = async () => {
    setAddError("");
    const res = await api.addCustomer({ name: newName, phone: newPhone });
    if (!res.ok) { setAddError(res.error.message); return; }
    setShowAdd(false);
    setNewName("");
    setNewPhone("");
    await refresh();
  };

  return (
    <VStack gap={4}>
      <HStack gap={2} justify="between" vAlign="center">
        <Heading level={1}>Customers — Khata</Heading>
        <Button label="Add customer" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
      </HStack>
      <Feedback message={error} isError />
      <Feedback message={notice} />
      {showAdd && (
        <Section>
          <VStack gap={2}>
            <TextInput label="New customer name" value={newName} onChange={setNewName} />
            <TextInput label="New customer phone" value={newPhone} onChange={setNewPhone} />
            <Feedback message={addError} isError />
            <HStack gap={2} wrap="wrap">
              <Button label="Create customer" size="lg" variant="primary" onClick={() => void createCustomer()} />
              <Button label="Cancel add customer" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
            </HStack>
          </VStack>
        </Section>
      )}
      <HStack gap={2} wrap="wrap" aria-label="Customer filters">
        <Button label={`All (${counts.all})`} size="lg" variant={filter === "all" ? "primary" : "secondary"} onClick={() => setFilter("all")} />
        <Button label={`Due (${counts.due})`} size="lg" variant={filter === "due" ? "primary" : "secondary"} onClick={() => setFilter("due")} />
        <Button label={`Advance (${counts.advance})`} size="lg" variant={filter === "advance" ? "primary" : "secondary"} onClick={() => setFilter("advance")} />
        <Button label={`Settled (${counts.settled})`} size="lg" variant={filter === "settled" ? "primary" : "secondary"} onClick={() => setFilter("settled")} />
      </HStack>
      {isMobile ? (
        <VStack gap={2}>
          {visibleCustomers.map((c) => {
            const b = customerBadge(c);
            return (
              <Card key={c.id} padding={3}>
                <VStack gap={2}>
                  <Text type="large" weight="bold" display="block">{c.name}</Text>
                  <Text type="body" hasTabularNumbers display="block">{balanceLine(c)}</Text>
                  <HStack gap={2} wrap="wrap" vAlign="center">
                    <Badge label={b.label} variant={b.variant} />
                    <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
                    <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
                  </HStack>
                </VStack>
              </Card>
            );
          })}
        </VStack>
      ) : (
        <List hasDividers>
          {visibleCustomers.map((c) => {
            const b = customerBadge(c);
            return (
              <ListItem key={c.id} label={c.name}
                description={balanceLine(c)}
                endContent={
                  <VStack gap={1} align="end">
                    <Badge label={b.label} variant={b.variant} />
                    <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setPayError(""); setNote(""); setError(""); }}>Record payment</Button>
                    <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
                  </VStack>
                } />
            );
          })}
        </List>
      )}
      <BottomSheet isOpen={khataCustomer !== null} onOpenChange={(o) => { if (!o) setKhataCustomer(null); }}
        label={khataCustomer ? `Khata — ${khataCustomer.name}` : "Khata"} padding={4} height="tall">
        <VStack gap={2}>
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>{`Khata — ${khataCustomer?.name ?? ""}`}</Heading>
            <Button label="Close khata" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />}
              onClick={() => setKhataCustomer(null)} />
          </HStack>
          <List hasDividers>
            {entries.map((e) => {
              const kindLabel = e.kind === "charge" ? "Charge" : "Payment";
              const signed = e.kind === "charge" ? `+${fmt(e.amountPaise)}` : `-${fmt(e.amountPaise)}`;
              return (
                <ListItem key={e.id}
                  label={`${fmtDateTime(e.createdAt)} • ${kindLabel}${e.note ? ` • ${e.note}` : ""}`}
                  endContent={<Text type="body" hasTabularNumbers justify="end">{signed}</Text>} />
              );
            })}
          </List>
        </VStack>
      </BottomSheet>
      <BottomSheet isOpen={payCustomer !== null} onOpenChange={(o) => { if (!o) setPayCustomer(null); }} label="Record payment" padding={4}>
        <VStack gap={3}>
          <Heading level={2}>{`Record payment — ${payCustomer?.name ?? ""}`}</Heading>
          <Feedback message={error} isError />
          <TextInput label="Amount (₹)" inputMode="decimal" value={amount} onChange={(v) => { setAmount(v); setPayError(""); }} />
          <Feedback message={payError} isError />
          <TextInput label="Note" value={note} onChange={(v) => setNote(v)} />
          <Button label="Record payment" variant="primary" size="lg" onClick={async () => {
            if (!payCustomer) return;
            setPayError("");
            // Non-numeric input fails inline under the field (D10); numeric
            // non-positive values still surface the typed api error.
            const rupees = Number(amount.trim());
            if (amount.trim() === "" || !Number.isFinite(rupees)) { setPayError("Enter valid amount"); return; }
            const paise = parseRupeesToPaise(amount);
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

function HistoryScreen({ api, products, customers, storeSettings, hideHeading }: {
  api: PosApi; products: Product[]; customers: Customer[]; storeSettings?: StoreSettings | null;
  hideHeading?: boolean;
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
  const customerName = (id?: string) => (id ? customers.find((c) => c.id === id)?.name ?? "Walk-in" : "Walk-in");
  const shareInvoiceOnWhatsApp = async (inv: Invoice) => {
    const text = buildReceiptText(inv, products, storeSettings?.shopName ?? "Hal-Khata", storeSettings?.gstin);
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
      {!hideHeading && <Heading level={1}>History</Heading>}
      <Feedback message={error} isError />
      <Feedback message={notice} />
      <TextInput label="Search history" placeholder="Invoice number or customer" value={query} onChange={setQuery} />
      {filtered.length === 0 && <Text type="body" color="secondary">No invoices yet.</Text>}
      <List hasDividers>
        {filtered.map((inv) => (
          <ListItem key={inv.id} label={`${inv.invoiceNo} • ${fmt(inv.totalPaise)}`}
            description={`${fmtDateTime(inv.createdAt)} • ${customerName(inv.customerId)} • ${inv.paymentMode}`}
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
            <Receipt invoice={inv} products={products} storeSettings={storeSettings} hideShareOnWhatsApp customerName={customerName(inv.customerId)} />
            <Button label={`Share on WhatsApp ${inv.invoiceNo}`} size="lg" variant="secondary" icon={<SvgIcon name="message" />}
              onClick={() => void shareInvoiceOnWhatsApp(inv)}>Share on WhatsApp</Button>
          </VStack>
        );
      })()}
    </VStack>
  );
}

function DashboardScreen({ api, license, onOpenAccount, onOpenSuppliers }: {
  api: PosApi; license: LicenseCheckResult | null;
  onOpenAccount: () => void; onOpenSuppliers: () => void;
}) {
  const [dash, setDash] = useState<SupplierCreditDashboard | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let cancelled = false;
    void api.getSupplierCreditDashboard().then((r) => {
      if (cancelled) return;
      if (r.ok) setDash(r.value); else setError(r.error.message);
    });
    return () => { cancelled = true; };
  }, [api]);
  const licenseActive = license?.status === "valid";
  return (
    <VStack gap={4}>
      <Heading level={1}>Dashboard</Heading>
      <Feedback message={error} isError />
      {!dash && !error && <Text type="body" color="secondary">Loading dashboard…</Text>}
      {dash && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))", gap: "var(--spacing-3)", width: "100%" }}>
            <Card padding={4}>
              <VStack gap={2}>
                <Heading level={3}>Payables Due</Heading>
                <Text type="large" weight="bold" hasTabularNumbers display="block">{fmt(dash.payablesDuePaise)}</Text>
                <Button label="Manage suppliers" size="lg" variant="secondary" onClick={onOpenSuppliers}>Manage suppliers</Button>
              </VStack>
            </Card>
            <Card padding={4}>
              <VStack gap={2}>
                <Heading level={3}>Overdue &gt;90d</Heading>
                <Text type="large" weight="bold" hasTabularNumbers display="block">{fmt(dash.overdueOver90Paise)}</Text>
                <Button label="View suppliers" size="lg" variant="secondary" onClick={onOpenSuppliers}>View suppliers</Button>
              </VStack>
            </Card>
            <Card padding={4}>
              <VStack gap={2}>
                <Heading level={3}>Account</Heading>
                <Badge label={licenseActive ? "Active" : "Key needed"} variant={licenseActive ? "success" : "warning"} />
                <Button label="Open account" size="lg" variant="secondary" onClick={onOpenAccount}>Open account</Button>
              </VStack>
            </Card>
          </div>
          {dash.dueDateMissingPoCount > 0 && (
            <Badge label={`Due date missing on ${dash.dueDateMissingPoCount} POs`} variant="warning" />
          )}
        </>
      )}
    </VStack>
  );
}

function SuppliersScreen({ api, shopName, selectedSupplierId, onSelectSupplier }: {
  api: PosApi;
  shopName: string;
  selectedSupplierId?: string | null;
  onSelectSupplier?: (sid: string | null) => void;
}) {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [dashboard, setDashboard] = useState<SupplierCreditDashboard | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newGstin, setNewGstin] = useState("");
  const [newCreditDays, setNewCreditDays] = useState("0");
  const [newOpeningDue, setNewOpeningDue] = useState("");
  const [addError, setAddError] = useState("");
  const [showNewPo, setShowNewPo] = useState(false);
  const [poSupplierId, setPoSupplierId] = useState("");
  const [poProductId, setPoProductId] = useState("");
  const [poQty, setPoQty] = useState("1");
  const [poCost, setPoCost] = useState("");
  const [poCreditDays, setPoCreditDays] = useState("");
  const [poGstBps, setPoGstBps] = useState<0 | 500 | 1200 | 1800 | 2800>(0);
  const [poCaseQty, setPoCaseQty] = useState("");
  const [poPackSize, setPoPackSize] = useState("1");
  const [poDiscountPct, setPoDiscountPct] = useState("0");
  const [poFreeQty, setPoFreeQty] = useState("0");
  const [poError, setPoError] = useState("");
  const [returnOpen, setReturnOpen] = useState(false);
  const [returnPoId, setReturnPoId] = useState<string>("");
  const [returnProductId, setReturnProductId] = useState<string>("");
  const [returnBatches, setReturnBatches] = useState<ProductBatch[]>([]);
  const [returnBatchId, setReturnBatchId] = useState<string>("");
  const [returnQty, setReturnQty] = useState("1");
  const [returnError, setReturnError] = useState("");
  const [paySupplier, setPaySupplier] = useState<Supplier | null>(null);
  const [payAmount, setPayAmount] = useState("");
  const [payNote, setPayNote] = useState("");
  const [preview, setPreview] = useState<SupplierSettlementPreview | null>(null);
  const [previewError, setPreviewError] = useState("");
  const [adjustMode, setAdjustMode] = useState(false);
  const [adjustAmounts, setAdjustAmounts] = useState<Record<string, string>>({});
  const [voucher, setVoucher] = useState<SupplierPaymentVoucher | null>(null);
  const [voucherPng, setVoucherPng] = useState("");
  const { error, notice, setError, setNotice, run } = useAction();

  const load = useCallback(async () => {
    const [s, p, d, prods] = await Promise.all([api.listSuppliers(), api.listPurchaseOrders(), api.getSupplierCreditDashboard(), api.listProducts()]);
    if (s.ok) setSuppliers(s.value); else setError(s.error.message);
    if (p.ok) setPurchaseOrders(p.value);
    if (d.ok) setDashboard(d.value);
    if (prods.ok) setProducts(prods.value);
  }, [api, setError]);
  useEffect(() => { void load(); }, [load]);

  const createSupplier = async () => {
    setAddError("");
    const days = Number(newCreditDays.trim() === "" ? "0" : newCreditDays.trim());
    if (!Number.isInteger(days) || days < 0 || days > 365) { setAddError("credit_days must be between 0 and 365"); return; }
    let openingDuePaise = 0;
    const rawOpening = newOpeningDue.trim();
    if (rawOpening !== "") {
      const asNum = Number(rawOpening);
      if (!Number.isFinite(asNum) || asNum < 0) { setAddError("Opening due must be a valid amount"); return; }
      if (asNum > 0) {
        const parsed = parseRupeesInput(rawOpening);
        if (!parsed.ok) { setAddError("Opening due must be a valid amount"); return; }
        openingDuePaise = parsed.paise;
      }
    }
    const res = await api.addSupplier({
      name: newName,
      phone: newPhone.trim() === "" ? null : newPhone.trim(),
      gstin: newGstin.trim() === "" ? null : newGstin.trim(),
      creditDays: days,
      openingDuePaise,
    });
    if (!res.ok) { setAddError(res.error.message); return; }
    setShowAdd(false); setNewName(""); setNewPhone(""); setNewGstin(""); setNewCreditDays("0"); setNewOpeningDue("");
    setNotice("Supplier created");
    await load();
  };

  const openNewPo = () => {
    setPoError("");
    const firstSup = selectedSupplierId ? suppliers.find((s) => s.id === selectedSupplierId) : suppliers[0];
    setPoSupplierId(firstSup?.id ?? "");
    setPoProductId(products[0]?.id ?? "");
    setPoQty("1");
    setPoCost("");
    setPoCreditDays(firstSup ? String(firstSup.creditDays) : "0");
    setPoGstBps(0);
    setPoCaseQty("");
    setPoPackSize("1");
    setPoDiscountPct("0");
    setPoFreeQty("0");
    setShowNewPo(true);
  };

  const createPo = async () => {
    setPoError("");
    const isCash = poSupplierId === "" || poSupplierId === "__CASH__";
    if (!poProductId) { setPoError("Select a product"); return; }
    const qty = Number(poQty.trim() || "0");
    const costParsed = parseRupeesInput(poCost);
    if (!costParsed.ok) { setPoError("Unit cost must be greater than 0"); return; }
    let creditDays: number | undefined;
    if (isCash) {
      creditDays = 0;
    } else if (poCreditDays.trim() !== "") {
      const cd = Number(poCreditDays.trim());
      if (!Number.isInteger(cd) || cd < 0 || cd > 365) { setPoError("credit_days must be between 0 and 365"); return; }
      creditDays = cd;
    }
    const caseQtyVal = poCaseQty.trim() === "" ? null : Number(poCaseQty.trim());
    const packSizeVal = Number(poPackSize.trim() || "1");
    const discountBpsVal = Math.round(Number(poDiscountPct.trim() || "0") * 100);
    const freeQtyVal = Number(poFreeQty.trim() || "0");
    const hasB2b = caseQtyVal !== null || packSizeVal !== 1 || discountBpsVal !== 0 || freeQtyVal !== 0;
    if (hasB2b) {
      const lineCheck = computePoLine({
        caseQty: caseQtyVal,
        packSize: packSizeVal,
        qty,
        freeQty: freeQtyVal,
        costPaise: costParsed.paise,
        discountBps: discountBpsVal,
        gstRateBps: poGstBps,
      });
      if (!lineCheck.ok) { setPoError(lineCheck.message); return; }
    } else if (!Number.isFinite(qty) || qty <= 0) {
      setPoError("Quantity must be greater than 0");
      return;
    }
    const res = await api.createPurchaseOrder({
      supplierId: isCash ? null : poSupplierId,
      creditDays,
      items: [{
        productId: poProductId,
        qty,
        costPricePaise: costParsed.paise,
        gstRateBps: poGstBps,
        ...(hasB2b ? { caseQty: caseQtyVal, packSize: packSizeVal, discountBps: discountBpsVal, freeQty: freeQtyVal } : {}),
      }],
    });
    if (!res.ok) { setPoError(res.error.message); return; }
    setShowNewPo(false);
    setNotice(isCash ? "Cash PO created (0 supplier due)" : "Purchase order created");
    await load();
  };

  const openReturnForPo = async (po: PurchaseOrder) => {
    setReturnError("");
    setReturnPoId(po.id);
    const firstProd = products[0];
    setReturnProductId(firstProd?.id ?? "");
    setReturnQty("1");
    if (firstProd) {
      const bRes = await api.listProductBatches(firstProd.id);
      const rows = bRes.ok ? bRes.value : [];
      setReturnBatches(rows);
      setReturnBatchId(rows[0]?.id ?? "");
    } else {
      setReturnBatches([]);
      setReturnBatchId("");
    }
    setReturnOpen(true);
  };

  const submitReturn = async () => {
    setReturnError("");
    if (!selectedSupplierId) return;
    const qty = Number(returnQty.trim());
    if (!Number.isFinite(qty) || qty <= 0) { setReturnError("Return qty must be > 0"); return; }
    const batch = returnBatches.find((b) => b.id === returnBatchId);
    if (!batch) { setReturnError("Select a batch"); return; }
    const retVal = computeDebitNoteReturnPaise(qty, batch.costPricePaise);
    if (!retVal.ok) { setReturnError(retVal.message); return; }
    const res = await api.createDebitNote({
      supplierId: selectedSupplierId,
      purchaseOrderId: returnPoId || null,
      items: [{
        productId: batch.productId,
        batchId: batch.id,
        qty,
        costPricePaise: batch.costPricePaise,
        gstRateBps: 0,
      }],
    });
    if (!res.ok) { setReturnError(res.error.message); return; }
    setReturnOpen(false);
    setNotice(`Debit note created (${fmt(res.value.totalPaise)})`);
    await load();
  };

  const openPayment = (s: Supplier) => {
    setPaySupplier(s); setPayAmount(""); setPayNote(""); setPreview(null); setPreviewError(""); setAdjustMode(false); setAdjustAmounts({}); setVoucher(null); setVoucherPng(""); setError("");
  };

  const buildAllocations = (): SupplierPaymentAllocationInput[] | undefined => {
    if (!adjustMode || !preview) return undefined;
    return preview.lines.map((l) => ({ poId: l.poId, amountPaise: parseRupeesToPaise(adjustAmounts[l.poId] ?? "") }));
  };

  const doPreview = async () => {
    if (!paySupplier) return;
    setPreviewError("");
    const parsed = parseRupeesInput(payAmount);
    if (!parsed.ok) { setPreviewError(parsed.error); return; }
    const res = await api.previewSupplierSettlement(paySupplier.id, parsed.paise, buildAllocations());
    if (!res.ok) { setPreviewError(res.error.message); setPreview(null); return; }
    setPreview(res.value);
    setAdjustAmounts(Object.fromEntries(res.value.lines.map((l) => [l.poId, (l.allocatePaise / 100).toFixed(2)])));
  };

  const confirmPayment = async () => {
    if (!paySupplier) return;
    setPreviewError("");
    const parsed = parseRupeesInput(payAmount);
    if (!parsed.ok) { setPreviewError(parsed.error); return; }
    const res = await run(() => api.recordSupplierPaymentAllocated(paySupplier.id, parsed.paise, payNote.trim() === "" ? undefined : payNote, buildAllocations()), "Payment recorded");
    if (res?.ok) {
      setVoucher(res.value);
      setVoucherPng("");
      await load();
    } else if (res) {
      setPreviewError(res.error.message);
    }
  };

  const shareVoucher = async () => {
    if (!voucher) return;
    const pngDataUrl = await renderSupplierPaymentPng(voucher, shopName).catch(() => "");
    if (!pngDataUrl) return;
    setVoucherPng(pngDataUrl);
    await sharePngOnWhatsApp(pngDataUrl, `supplier-payment-${voucher.entry.id}.png`, buildSupplierPaymentText(voucher, shopName));
    setNotice("Voucher shared");
  };

  const supplierOfPo = (po: PurchaseOrder) => (po.supplierId ? (suppliers.find((s) => s.id === po.supplierId)?.name ?? po.supplierId) : "Cash (no supplier)");
  const shortPoLabel = (id: string) => (id.length > 16 ? `PO ${id.replace(/^po-/, "").slice(0, 8)}` : `PO ${id}`);
  const activeSupplier = selectedSupplierId ? (suppliers.find((s) => s.id === selectedSupplierId) ?? null) : null;
  const visiblePos = activeSupplier ? purchaseOrders.filter((po) => po.supplierId === activeSupplier.id) : purchaseOrders;

  return (
    <VStack gap={4}>
      <HStack gap={2} justify="between" vAlign="center" wrap="wrap">
        <HStack gap={2} vAlign="center">
          {activeSupplier && onSelectSupplier && (
            <Button label="Back to suppliers" size="lg" variant="ghost" onClick={() => onSelectSupplier(null)}>← Back</Button>
          )}
          <Heading level={1}>{activeSupplier ? activeSupplier.name : "Suppliers"}</Heading>
        </HStack>
        <HStack gap={2} wrap="wrap">
          <Button label="New purchase order" size="lg" variant="secondary" isDisabled={products.length === 0} onClick={openNewPo}>+ New PO</Button>
          {!activeSupplier && (
            <Button label="Add supplier" size="lg" variant="primary" onClick={() => { setShowAdd((s) => !s); setAddError(""); }}>+ Add</Button>
          )}
          {activeSupplier && (
            <Button label={`Record supplier payment for ${activeSupplier.name}`} size="lg" variant="primary" onClick={() => openPayment(activeSupplier)}>Record payment</Button>
          )}
        </HStack>
      </HStack>
      <Feedback message={error} isError />
      <Feedback message={notice} />
      {showAdd && (
        <Section>
          <VStack gap={2}>
            <TextInput label="Supplier name" value={newName} onChange={setNewName} />
            <TextInput label="Supplier phone" value={newPhone} onChange={setNewPhone} />
            <TextInput label="Supplier GSTIN" value={newGstin} onChange={setNewGstin} />
            <TextInput label="Credit days" inputMode="numeric" value={newCreditDays} onChange={setNewCreditDays} />
            <TextInput label="Opening due (₹)" inputMode="decimal" value={newOpeningDue} onChange={setNewOpeningDue} placeholder="0.00" />
            <Feedback message={addError} isError />
            <HStack gap={2} wrap="wrap">
              <Button label="Create supplier" size="lg" variant="primary" onClick={() => void createSupplier()} />
              <Button label="Cancel add supplier" size="lg" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
            </HStack>
          </VStack>
        </Section>
      )}
      {showNewPo && (
        <Section>
          <VStack gap={2}>
            <Heading level={2}>New Purchase Order</Heading>
            <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
              <Text type="label">Supplier</Text>
              <select
                aria-label="PO Supplier"
                value={poSupplierId}
                onChange={(e) => {
                  const id = e.target.value;
                  setPoSupplierId(id);
                  const found = suppliers.find((s) => s.id === id);
                  if (found) setPoCreditDays(String(found.creditDays));
                }}
                style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
              >
                <option value="__CASH__">Cash / No supplier (0 due)</option>
                {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </label>
            <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
              <Text type="label">Product</Text>
              <select
                aria-label="PO Product"
                value={poProductId}
                onChange={(e) => setPoProductId(e.target.value)}
                style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
              >
                {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </label>
            <TextInput label="Quantity" inputMode="decimal" value={poQty} onChange={setPoQty} />
            <TextInput label="Unit cost (₹)" inputMode="decimal" value={poCost} onChange={setPoCost} placeholder="100.00" />
            <HStack gap={2} wrap="wrap">
              <TextInput label="Case qty (optional)" inputMode="decimal" value={poCaseQty} onChange={setPoCaseQty} placeholder="0" />
              <TextInput label="Pack size" inputMode="decimal" value={poPackSize} onChange={setPoPackSize} placeholder="1" />
              <TextInput label="Discount %" inputMode="decimal" value={poDiscountPct} onChange={setPoDiscountPct} placeholder="0" />
              <TextInput label="Free qty" inputMode="decimal" value={poFreeQty} onChange={setPoFreeQty} placeholder="0" />
            </HStack>
            {poSupplierId !== "__CASH__" && poSupplierId !== "" && (
              <TextInput label="PO Credit days" inputMode="numeric" value={poCreditDays} onChange={setPoCreditDays} placeholder="0" />
            )}
            <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
              <Text type="label">GST rate</Text>
              <select
                aria-label="PO GST rate"
                value={String(poGstBps)}
                onChange={(e) => setPoGstBps(Number(e.target.value) as 0 | 500 | 1200 | 1800 | 2800)}
                style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
              >
                <option value="0">0%</option>
                <option value="500">5%</option>
                <option value="1200">12%</option>
                <option value="1800">18%</option>
                <option value="2800">28%</option>
              </select>
            </label>
            <Feedback message={poError} isError />
            <HStack gap={2} wrap="wrap">
              <Button label="Create PO" size="lg" variant="primary" onClick={() => void createPo()} />
              <Button label="Cancel PO" size="lg" variant="ghost" onClick={() => setShowNewPo(false)}>Cancel</Button>
            </HStack>
          </VStack>
        </Section>
      )}
      {dashboard && (
        <Section>
          <VStack gap={2}>
            <Heading level={2}>Aging</Heading>
            <Text type="supporting" color="secondary" display="block">Overdue POs only</Text>
            <List hasDividers>
              {dashboard.overdueBuckets.map((b) => (
                <ListItem key={b.label} label={b.label} endContent={<Text type="body" hasTabularNumbers justify="end">{fmt(b.amountPaise)}</Text>} />
              ))}
            </List>
            <Text type="body" hasTabularNumbers display="block">{`Payables Due ${fmt(dashboard.payablesDuePaise)} • Overdue >90d ${fmt(dashboard.overdueOver90Paise)}`}</Text>
            {dashboard.dueDateMissingPoCount > 0 && (
              <Badge label={`Due date missing on ${dashboard.dueDateMissingPoCount} POs`} variant="warning" />
            )}
          </VStack>
        </Section>
      )}
      {!activeSupplier && (
        <>
          <List hasDividers>
            {suppliers.map((s) => (
              <ListItem key={s.id} label={s.name}
                onClick={onSelectSupplier ? () => onSelectSupplier(s.id) : undefined}
                description={`Due ${fmt(s.creditBalancePaise)} • Credit ${s.creditDays} days`}
                endContent={
                  <HStack gap={1}>
                    {onSelectSupplier && (
                      <Button label={`Manage ${s.name}`} size="lg" variant="secondary" onClick={(e) => { e.stopPropagation(); onSelectSupplier(s.id); }}>Manage</Button>
                    )}
                    <Button label={`Record supplier payment for ${s.name}`} size="lg" onClick={(e) => { e.stopPropagation(); openPayment(s); }}>Record payment</Button>
                  </HStack>
                } />
            ))}
          </List>
          {suppliers.length === 0 && <Text type="body" color="secondary">No suppliers yet.</Text>}
        </>
      )}
      {activeSupplier && (
        <Section>
          <VStack gap={2}>
            <Text type="body" hasTabularNumbers display="block">{`Due ${fmt(activeSupplier.creditBalancePaise)} • Credit ${activeSupplier.creditDays} days • GSTIN ${activeSupplier.gstin ?? "—"}`}</Text>
            <Heading level={3}>Catalog</Heading>
            <Text type="supporting" color="secondary">{`${products.length} products available for PO & returns`}</Text>
          </VStack>
        </Section>
      )}
      <Section>
        <VStack gap={2}>
          <Heading level={2}>{activeSupplier ? `${activeSupplier.name} Purchase orders` : "Purchase orders"}</Heading>
          <List hasDividers>
            {visiblePos.map((po) => (
              <ListItem key={po.id} label={shortPoLabel(po.id)}
                description={`${supplierOfPo(po)} • ${po.dueDate ? `Due ${po.dueDate}` : "Cash / No due"} • Open ${fmt(po.openBalancePaise)} • Total ${fmt(po.totalPaise)}`}
                endContent={activeSupplier && po.supplierId ? (
                  <Button label={`Return product for ${shortPoLabel(po.id)}`} size="md" variant="secondary" onClick={() => void openReturnForPo(po)}>Return / Debit Note</Button>
                ) : undefined} />
            ))}
          </List>
          {visiblePos.length === 0 && <Text type="body" color="secondary">No purchase orders yet.</Text>}
        </VStack>
      </Section>
      <BottomSheet isOpen={returnOpen} onOpenChange={setReturnOpen} label="Return product / Debit Note" padding={4} height="tall">
        <VStack gap={3}>
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>Return product / Debit Note</Heading>
            <Button label="Close return sheet" size="lg" variant="ghost" isIconOnly icon={<SvgIcon name="close" />} onClick={() => setReturnOpen(false)} />
          </HStack>
          <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
            <Text type="label">Product</Text>
            <select
              aria-label="Return Product"
              value={returnProductId}
              onChange={async (e) => {
                const pid = e.target.value;
                setReturnProductId(pid);
                const bRes = await api.listProductBatches(pid);
                const rows = bRes.ok ? bRes.value : [];
                setReturnBatches(rows);
                setReturnBatchId(rows[0]?.id ?? "");
              }}
              style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
            >
              {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          <label style={{ display: "grid", gap: "var(--spacing-1)" }}>
            <Text type="label">Batch</Text>
            <select
              aria-label="Return Batch"
              value={returnBatchId}
              onChange={(e) => setReturnBatchId(e.target.value)}
              style={{ minBlockSize: "2.8rem", paddingInline: "var(--spacing-3)", borderRadius: "var(--radius-element)", border: "thin solid var(--color-border)", background: "var(--color-background-card)", color: "var(--color-text-primary)" }}
            >
              {returnBatches.map((b) => <option key={b.id} value={b.id}>{`${b.batchCode} (rem ${b.qtyRemaining}, cost ${fmt(b.costPricePaise)})`}</option>)}
            </select>
          </label>
          <TextInput label="Return quantity" inputMode="decimal" value={returnQty} onChange={setReturnQty} />
          <Feedback message={returnError} isError />
          <HStack gap={2}>
            <Button label="Submit Debit Note" variant="primary" size="lg" onClick={() => void submitReturn()} />
            <Button label="Cancel return" variant="ghost" size="lg" onClick={() => setReturnOpen(false)}>Cancel</Button>
          </HStack>
        </VStack>
      </BottomSheet>
      <BottomSheet isOpen={paySupplier !== null} onOpenChange={(o) => { if (!o) setPaySupplier(null); }} label="Record supplier payment" padding={4} height="tall">
        <VStack gap={3}>
          <Heading level={2}>{`Record payment — ${paySupplier?.name ?? ""}`}</Heading>
          <Feedback message={error} isError />
          {voucher ? (
            <Card padding={3}>
              <VStack gap={2}>
                <Heading level={3}>Supplier Payment Voucher</Heading>
                <Text type="body" display="block">{voucher.supplierName}</Text>
                <Text type="body" hasTabularNumbers display="block">{`Previous Due ${fmt(voucher.previousDuePaise)}`}</Text>
                <Text type="body" hasTabularNumbers display="block">{`Paid Today ${fmt(voucher.paidTodayPaise)}`}</Text>
                <Text type="body" hasTabularNumbers display="block">{`Remaining Due ${fmt(voucher.remainingDuePaise)}`}</Text>
                <Text type="label">Allocated purchase orders</Text>
                {voucher.allocations.map((a) => (
                  <Text key={a.id} type="code" display="block">{`${a.poId}  ${fmt(a.amountPaise)}`}</Text>
                ))}
                {voucherPng && (
                  <Thumbnail src={voucherPng} alt="Supplier payment voucher PNG" label="Supplier payment voucher PNG" style={{ width: "10rem", height: "10rem" }} />
                )}
                <HStack gap={2} wrap="wrap">
                  <Button label="Share voucher on WhatsApp" size="lg" variant="secondary" icon={<SvgIcon name="message" />} onClick={() => void shareVoucher()}>Share on WhatsApp</Button>
                  <Button label="Close voucher" size="lg" variant="primary" onClick={() => setPaySupplier(null)}>Close</Button>
                </HStack>
              </VStack>
            </Card>
          ) : (
            <>
              <TextInput label="Amount (₹)" inputMode="decimal" value={payAmount} onChange={(v) => { setPayAmount(v); setPreviewError(""); }} />
              <TextInput label="Note" value={payNote} onChange={setPayNote} />
              <Feedback message={previewError} isError />
              <HStack gap={2} wrap="wrap">
                <Button label="Preview payment" size="lg" variant="secondary" onClick={() => void doPreview()} />
                {preview && (
                  <Button label="Adjust" size="lg" variant="ghost" onClick={() => setAdjustMode((v) => !v)}>Adjust</Button>
                )}
              </HStack>
              {preview && (
                <VStack gap={2}>
                  <Text type="body" hasTabularNumbers display="block">{`Previous Due ${fmt(preview.previousDuePaise)}`}</Text>
                  <Text type="body" hasTabularNumbers display="block">{`Paid Today ${fmt(preview.paidTodayPaise)}`}</Text>
                  <Text type="body" hasTabularNumbers display="block">{`Remaining Due ${fmt(preview.remainingDuePaise)}`}</Text>
                  <List hasDividers>
                    {preview.lines.map((l) => (
                      <ListItem key={l.poId} label={l.poId}
                        description={`Open ${fmt(l.openBalancePaise)} • Allocate ${fmt(l.allocatePaise)} • ${l.dueDate ? `Due ${l.dueDate}` : "No due date"}`} />
                    ))}
                  </List>
                  {adjustMode && preview.lines.map((l) => (
                    <TextInput key={l.poId} label={`Allocate ${l.poId} (₹)`} inputMode="decimal" value={adjustAmounts[l.poId] ?? ""}
                      onChange={(v) => setAdjustAmounts((prev) => ({ ...prev, [l.poId]: v }))} />
                  ))}
                  {adjustMode && <Button label="Recheck preview" size="lg" variant="secondary" onClick={() => void doPreview()} />}
                </VStack>
              )}
              <HStack gap={2} wrap="wrap">
                <Button label="Confirm payment" size="lg" variant="primary" onClick={() => void confirmPayment()} />
                <Button label="Cancel supplier payment" size="lg" variant="ghost" onClick={() => setPaySupplier(null)}>Cancel</Button>
              </HStack>
            </>
          )}
        </VStack>
      </BottomSheet>
    </VStack>
  );
}

function AccountPage({ api, settings, summary, onOpenSettings, onOpenInsights, onOpenDashboard, onSaved, license, onLicenseChange, onRefreshLicense }: {
  api: PosApi; settings: StoreSettings | null; summary: InsightsReport | null;
  onOpenSettings: () => void; onOpenInsights: () => void; onOpenDashboard: () => void; onSaved: () => void;
  license: LicenseCheckResult | null;
  onLicenseChange: (license: LicenseCheckResult) => void;
  onRefreshLicense: () => Promise<void>;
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
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [showReports, setShowReports] = useState(false);
  const [licenseKeyInput, setLicenseKeyInput] = useState("");
  const [licenseError, setLicenseError] = useState("");
  const [verifyingLicense, setVerifyingLicense] = useState(false);
  useEffect(() => {
    if (envClientId) setClientId((cur) => cur || envClientId);
    setError(""); setNotice("");
    void api.googleDriveListBackups().then((r) => { if (r.ok) setDriveBackups(r.value); });
  }, [api, envClientId, setError, setNotice]);
  const activateLicense = async () => {
    setLicenseError("");
    setVerifyingLicense(true);
    const res = await api.licenseVerify(licenseKeyInput.trim());
    setVerifyingLicense(false);
    if (!res.ok) { setLicenseError(res.error.message); return; }
    onLicenseChange(res.value);
    if (res.value.status === "valid") setLicenseKeyInput("");
  };
  const refreshDriveList = async () => {
    const r = await api.googleDriveListBackups();
    if (r.ok) setDriveBackups(r.value); else setError(r.error.message);
  };
  const tryShareReport = async (path: string, fileName: string) => {
    if (!path.startsWith("/")) return;
    try { await shareFile(`file://${path}`, { mimeType: "text/csv", title: fileName }); } catch { /* mock/web: notice already shown */ }
  };
  return (
      <VStack gap={4}>
        <HStack gap={2} justify="between" vAlign="center">
          <HStack gap={2} vAlign="center">
            <Heading level={1}>Account</Heading>
            {settings?.googleEmail ? (
              <Badge label="Drive connected" variant="success" />
            ) : (
              <Badge label="Not connected" variant="warning" />
            )}
          </HStack>
        </HStack>
        <Feedback message={error} isError />
        <Feedback message={notice} />
        <Section>
          <VStack gap={3}>
            <Heading level={2}>License</Heading>
            {license?.status === "valid" ? (
              <Badge label="Active" variant="success" />
            ) : (
              <>
                {license && license.status !== "missing" && (
                  <Text type="body" display="block">{license.message}</Text>
                )}
                <Heading level={3}>Enter your license key</Heading>
                {license?.status === "missing" && <Text type="body" display="block">{LICENSE_MSG_ENTITLEMENT_REQUIRED}</Text>}
                <TextInput label="License key" value={licenseKeyInput}
                  onChange={(v) => { setLicenseKeyInput(v); setLicenseError(""); }} />
                {licenseError && <Feedback message={licenseError} isError />}
                <HStack gap={2} wrap="wrap">
                  <Button label="Activate license" variant="primary" size="lg"
                    isDisabled={verifyingLicense || licenseKeyInput.trim() === ""}
                    onClick={() => void activateLicense()} />
                  {license && license.status !== "missing" && (
                    <Button label="Retry license check" variant="secondary" size="lg"
                      onClick={() => void onRefreshLicense()} />
                  )}
                </HStack>
              </>
            )}
          </VStack>
        </Section>
        <Section>
          <List hasDividers>
            <ListItem label="Settings"
              description={settings?.hardware.printerType !== "none" && settings?.hardware.printerAddress
                ? `Printer: ${settings.hardware.printerName || settings.hardware.printerAddress}`
                : "Store name, printer, rounding, theme, max held bills"}
              endContent={<Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings}>Settings</Button>} />
            <ListItem label="Insights"
              description={summary ? "Fast movers, dead stock, discount impact" : "Fast movers, dead stock, reorder alerts"}
              endContent={<Button label="View Insights" size="lg" variant="secondary" onClick={onOpenInsights}>Insights</Button>} />
            <ListItem label="CA Reports"
              description="GST report and Khata statement"
              endContent={<Button label={showReports ? "Hide CA Reports" : "Open CA Reports"} size="lg" variant="secondary" onClick={() => setShowReports((v) => !v)}>CA Reports</Button>} />
            <ListItem label="Dashboard"
              description="Payables due, overdue and account status"
              endContent={<Button label="View Dashboard" size="lg" variant="secondary" onClick={onOpenDashboard}>Dashboard</Button>} />
            <ListItem label="Feedback"
              description="Tell us what to improve in billing and stock"
              endContent={<Badge label="Coming soon" variant="warning" />} />
            <ListItem label="Help"
              description="Use Bill, Stock, Khata and Acc tabs. History opens from the Bill header."
              endContent={<Badge label="Coming soon" variant="warning" />} />
          </List>
          {showReports && (
            <VStack gap={3} padding={2}>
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
          )}
        </Section>
        <CollapsibleGroup type="single" value={openAccordion ?? ""} onChange={(v) => setOpenAccordion(typeof v === "string" && v ? v : null)}>
          <Section>
            <Collapsible value="drive-backup" trigger={<Heading level={3}>Drive Sync &amp; Offline Backup</Heading>}>
              <VStack gap={4}>
                <Heading level={3}>Google Drive Sync</Heading>
                <VStack gap={3}>
                  {settings?.googleEmail ? (
                    <Text type="body" display="block">{`Google Account: ${settings.googleEmail}`}</Text>
                  ) : (
                    <Text type="body" color="secondary">Google Drive not connected</Text>
                  )}
                  <Text type="body" hasTabularNumbers display="block">
                    {settings?.lastDriveBackupAt ? `Last Drive backup ${settings.lastDriveBackupAt} (${settings.lastDriveBackupSizeBytes ?? 0} bytes)` : "No Drive backup yet"}
                  </Text>
                  {!settings?.googleEmail && (
                    <TextInput label="Google Client ID" value={clientId} onChange={setClientId} placeholder="Google Desktop/Android Client ID" />
                  )}
                  <HStack gap={2} wrap="wrap">
                    <Button label="Connect Google Drive" size="lg" variant="secondary" onClick={async () => {
                      const res = await run(() => api.googleDriveConnect(clientId), "Google Drive connected");
                      if (res?.ok) { onSaved(); await refreshDriveList(); }
                    }} />
                    {settings?.googleEmail && (
                      <Button label="Disconnect Google Drive" size="lg" variant="ghost" onClick={async () => {
                        const res = await run(() => api.googleDriveDisconnect(), "Google Drive disconnected");
                        if (res?.ok) onSaved();
                      }} />
                    )}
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
                <Heading level={3}>Offline Backup</Heading>
                <VStack gap={3}>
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
              </VStack>
            </Collapsible>
          </Section>
        </CollapsibleGroup>
        <Text type="supporting" display="block">Legal: Hal-Khata POS — local billing; data stays on this device.</Text>
      </VStack>
  );
}
