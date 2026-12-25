export const MAX_CREDIT_DAYS = 365;
export const MAX_ALLOCATIONS_PER_PO = 200;
export const MAX_OVERDUE_BUCKETS = 4;
export const MAX_SUPPLIERS_LISTED = 500;
export const MAX_DRAWER_ITEMS = 50;
export const OVERDUE_CUTOFF_DAYS = 90;

export interface OpenPoRef {
  poId: string;
  openBalancePaise: number;
  dueDate: string | null;
  createdAt: string;
}

export interface PlannedAllocation {
  poId: string;
  openBalancePaise: number;
  allocatePaise: number;
  dueDate: string | null;
  createdAt: string;
}

export interface OverdueBucket {
  label: string;
  minDays: number;
  maxDays: number | null;
  amountPaise: number;
}

export interface AgingSummary {
  payablesDuePaise: number;
  overdueOver90Paise: number;
  dueDateMissingPoCount: number;
  overdueBuckets: OverdueBucket[];
}

export interface GstBreakup {
  taxablePaise: number;
  cgstPaise: number;
  sgstPaise: number;
  roundOffPaise: number;
  totalPaise: number;
}

type Ymd = [number, number, number];

function parseYmd(s: string): Ymd | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  return [y, m, d];
}

function daysFromCivil([y0, m, d]: Ymd): number {
  const y = m <= 2 ? y0 - 1 : y0;
  const era = Math.floor(y / 400);
  const yoe = y - era * 400;
  const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}

function civilFromDays(z0: number): Ymd {
  const z = z0 + 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor(
    (doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365,
  );
  const y = yoe + era * 400;
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const m = mp < 10 ? mp + 3 : mp - 9;
  return [m <= 2 ? y + 1 : y, m, d];
}

function formatYmd([y, m, d]: Ymd): string {
  return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export function computeDueDate(createdAtIso: string, creditDays: number): string {
  const ymd = parseYmd(createdAtIso);
  if (!ymd) return "";
  return formatYmd(civilFromDays(daysFromCivil(ymd) + creditDays));
}

export function overdueDays(dueDate: string, todayUtcYyyymmdd: string): number {
  const due = parseYmd(dueDate);
  const today = parseYmd(todayUtcYyyymmdd);
  if (!due || !today) return Number.MIN_SAFE_INTEGER;
  return daysFromCivil(today) - daysFromCivil(due);
}

function encodeComponent(s: string): string {
  return encodeURIComponent(s).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

export function buildUpiUri(upiId: string, shopName: string, totalPaise: number, note: string): string {
  const sign = totalPaise < 0 ? "-" : "";
  const abs = Math.abs(totalPaise);
  const amount = `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
  return `upi://pay?pa=${encodeComponent(upiId)}&pn=${encodeComponent(shopName)}&am=${amount}&cu=INR&tn=${encodeComponent(note)}`;
}

function compareStr(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function planFifoAllocations(
  openPos: OpenPoRef[],
  amountPaise: number,
): { ok: true; lines: PlannedAllocation[] } | { ok: false; error: string } {
  if (amountPaise <= 0) {
    return { ok: false, error: "amount_paise must be positive" };
  }
  const candidates = openPos
    .filter((p) => p.openBalancePaise > 0)
    .sort((a, b) => compareStr(a.createdAt, b.createdAt) || compareStr(a.poId, b.poId));

  let remaining = amountPaise;
  const lines: PlannedAllocation[] = [];
  for (const po of candidates) {
    if (remaining === 0) break;
    const allocate = Math.min(po.openBalancePaise, remaining);
    lines.push({
      poId: po.poId,
      openBalancePaise: po.openBalancePaise,
      allocatePaise: allocate,
      dueDate: po.dueDate,
      createdAt: po.createdAt,
    });
    remaining -= allocate;
  }
  if (remaining > 0) {
    return { ok: false, error: "insufficient_dues" };
  }
  if (lines.length > MAX_DRAWER_ITEMS) {
    return { ok: false, error: "Too many allocation lines" };
  }
  return { ok: true, lines };
}

export function bucketOverduePos(openPos: OpenPoRef[], todayUtcYyyymmdd: string): AgingSummary {
  const summary: AgingSummary = {
    payablesDuePaise: 0,
    overdueOver90Paise: 0,
    dueDateMissingPoCount: 0,
    overdueBuckets: [
      { label: "0-30", minDays: 0, maxDays: 30, amountPaise: 0 },
      { label: "31-60", minDays: 31, maxDays: 60, amountPaise: 0 },
      { label: "61-90", minDays: 61, maxDays: 90, amountPaise: 0 },
      { label: ">90", minDays: 91, maxDays: null, amountPaise: 0 },
    ],
  };

  for (const po of openPos) {
    if (po.openBalancePaise <= 0) continue;
    summary.payablesDuePaise += po.openBalancePaise;
    if (po.dueDate === null) {
      summary.dueDateMissingPoCount += 1;
      continue;
    }
    const d = overdueDays(po.dueDate, todayUtcYyyymmdd);
    if (d < 0) continue;
    const idx = d <= 30 ? 0 : d <= 60 ? 1 : d <= 90 ? 2 : 3;
    summary.overdueBuckets[idx].amountPaise += po.openBalancePaise;
    if (d > OVERDUE_CUTOFF_DAYS) {
      summary.overdueOver90Paise += po.openBalancePaise;
    }
  }
  return summary;
}

export function computeGstBreakup(
  totalPaise: number,
  roundOffPaise: number,
  cgstPaise: number,
  sgstPaise: number,
  gstin?: string | null,
): GstBreakup | null {
  if (gstin == null || gstin.trim() === "") return null;
  const taxable = totalPaise - roundOffPaise - cgstPaise - sgstPaise;
  if (taxable < 0) return null;
  return {
    taxablePaise: taxable,
    cgstPaise,
    sgstPaise,
    roundOffPaise,
    totalPaise,
  };
}
