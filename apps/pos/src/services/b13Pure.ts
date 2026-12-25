export const MAX_CASE_QTY = 1_000_000;
export const MAX_PACK_SIZE = 100_000;
export const MAX_DISCOUNT_BPS = 10_000;
export const MAX_FREE_QTY = 1_000_000;
export const ALLOWED_GST_RATES_BPS = [0, 500, 1200, 1800, 2800] as const;
export const ALLOWED_GST_PERCENTS = [0, 5, 12, 18, 28] as const;

export type B13Result<T> =
  | { ok: true; value: T }
  | { ok: false; code: 'invalid_amount'; message: string };

export interface B2bLineInput {
  subtotalPaise: number;
  gstRateBps: number;
}

export interface B2bLineResult {
  lineSubtotalPaise: number;
  lineDiscountPaise: number;
  taxablePaise: number;
  gstPaise: number;
  cgstPaise: number;
  sgstPaise: number;
  lineTotalPaise: number;
}

export interface B2bTotals {
  lines: B2bLineResult[];
  subtotalPaise: number;
  discountPaise: number;
  taxablePaise: number;
  gstPaise: number;
  cgstPaise: number;
  sgstPaise: number;
  roundOffPaise: number;
  totalPaise: number;
}

export interface PoLineInput {
  caseQty?: number | null;
  packSize: number;
  qty: number;
  freeQty: number;
  costPaise: number;
  discountBps: number;
  gstRateBps: number;
}

export interface PoLineResult {
  paidQty: number;
  sellableQty: number;
  paidSubtotalPaise: number;
  effectiveUnitCostPaise: number;
  gstPaise: number;
  lineTotalPaise: number;
}

export interface BatchPricingInput {
  sellingPricePaise?: number | null;
  mrpPaise?: number | null;
}

export interface ProductPricingInput {
  pricePaise: number;
  mrpPaise: number;
}

export interface ResolvedBatchPricing {
  sellingPricePaise: number;
  mrpPaise: number;
}

export interface RawCatalogImportRow {
  name?: unknown;
  barcode?: unknown;
  price?: unknown;
  mrp?: unknown;
  gst?: unknown;
  unit?: unknown;
}

export interface ValidatedCatalogImportRow {
  name: string;
  barcode: string | null;
  pricePaise: number;
  mrpPaise: number;
  gstRateBps: number;
  unit: string;
}

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

function ok<T>(value: T): B13Result<T> {
  return { ok: true, value };
}

function err<T>(message: string): B13Result<T> {
  return { ok: false, code: 'invalid_amount', message };
}

function isAllowedGstRateBps(rate: number): boolean {
  return (ALLOWED_GST_RATES_BPS as readonly number[]).includes(rate);
}

function isAllowedGstPercent(percent: number): boolean {
  return (ALLOWED_GST_PERCENTS as readonly number[]).includes(percent);
}

function mulDivRoundHalfAwayFromZero(a: number, b: number, den: number): number {
  const direct = a * b;
  if (Number.isSafeInteger(direct)) {
    return roundHalfAwayFromZero(direct, den);
  }
  const neg = (a < 0) !== (b < 0);
  const x = a < 0 ? -a : a;
  let y = b < 0 ? -b : b;
  let q = 0;
  let rem = 0;
  let baseR = x % den;
  let baseQ = (x - baseR) / den;

  while (y > 0) {
    if (y % 2 === 1) {
      q += baseQ;
      if (rem >= den - baseR) {
        q += 1;
        rem -= den - baseR;
      } else {
        rem += baseR;
      }
    }
    y = (y - (y % 2)) / 2;
    if (y > 0) {
      baseQ *= 2;
      if (baseR >= den - baseR) {
        baseQ += 1;
        baseR -= den - baseR;
      } else {
        baseR *= 2;
      }
    }
  }

  const mag = rem >= den - rem ? q + 1 : q;
  return neg ? (mag === 0 ? 0 : -mag) : mag;
}

export function roundHalfAwayFromZero(num: number, den: number): number {
  if (!Number.isSafeInteger(num) || !Number.isSafeInteger(den) || den <= 0) {
    throw new RangeError('roundHalfAwayFromZero requires safe integers with den > 0');
  }
  const neg = num < 0;
  const absNum = neg ? -num : num;
  const rem = absNum % den;
  const q = (absNum - rem) / den;
  const mag = rem >= den - rem ? q + 1 : q;
  return neg ? (mag === 0 ? 0 : -mag) : mag;
}

export function roundNumberHalfAwayFromZero(val: number): number {
  const rounded = val < 0 ? -Math.round(-val) : Math.round(val);
  return rounded === 0 ? 0 : rounded;
}

export function validateGstinOptional(raw?: string | null): B13Result<string | null> {
  if (raw === undefined || raw === null) {
    return ok(null);
  }
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return ok(null);
  }
  const normalized = trimmed.replace(/[a-z]/g, (ch) => ch.toUpperCase());
  if (!GSTIN_REGEX.test(normalized)) {
    return err(`invalid GSTIN: ${trimmed}`);
  }
  return ok(normalized);
}

export function computeB2bExclusiveTotals(
  items: ReadonlyArray<B2bLineInput>,
  discountPaise: number,
  roundToRupee: boolean
): B13Result<B2bTotals> {
  if (!Number.isSafeInteger(discountPaise)) {
    return err('discountPaise must be a safe integer');
  }

  let subtotalPaise = 0;
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (item === undefined) {
      return err(`missing line item at index ${i}`);
    }
    if (!Number.isSafeInteger(item.subtotalPaise) || item.subtotalPaise < 0) {
      return err('line subtotal cannot be negative');
    }
    if (!Number.isSafeInteger(item.gstRateBps) || !isAllowedGstRateBps(item.gstRateBps)) {
      return err(`unsupported GST rate bps: ${item.gstRateBps}`);
    }
    subtotalPaise += item.subtotalPaise;
    if (!Number.isSafeInteger(subtotalPaise)) {
      return err('subtotal overflow');
    }
  }

  if (discountPaise < 0 || discountPaise > subtotalPaise) {
    return err(`discount ${discountPaise} out of bounds for subtotal ${subtotalPaise}`);
  }

  const lines: B2bLineResult[] = [];
  let allocatedDiscount = 0;
  let totalGstPaise = 0;

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (item === undefined) {
      return err(`missing line item at index ${i}`);
    }

    let lineDiscountPaise = 0;
    if (subtotalPaise > 0) {
      if (i + 1 === items.length) {
        lineDiscountPaise = discountPaise - allocatedDiscount;
      } else {
        lineDiscountPaise = mulDivRoundHalfAwayFromZero(
          discountPaise,
          item.subtotalPaise,
          subtotalPaise
        );
        allocatedDiscount += lineDiscountPaise;
      }
    }

    if (!Number.isSafeInteger(lineDiscountPaise)) {
      return err('line discount overflow');
    }
    const taxablePaise = item.subtotalPaise - lineDiscountPaise;
    if (!Number.isSafeInteger(taxablePaise)) {
      return err('line taxable overflow');
    }
    const gstPaise = mulDivRoundHalfAwayFromZero(taxablePaise, item.gstRateBps, 10_000);
    if (!Number.isSafeInteger(gstPaise)) {
      return err('line GST overflow');
    }
    const cgstPaise = Math.floor(gstPaise / 2);
    const sgstPaise = gstPaise - cgstPaise;
    const lineTotalPaise = taxablePaise + gstPaise;
    if (!Number.isSafeInteger(lineTotalPaise)) {
      return err('line total overflow');
    }

    totalGstPaise += gstPaise;
    if (!Number.isSafeInteger(totalGstPaise)) {
      return err('total GST overflow');
    }

    lines.push({
      lineSubtotalPaise: item.subtotalPaise,
      lineDiscountPaise,
      taxablePaise,
      gstPaise,
      cgstPaise,
      sgstPaise,
      lineTotalPaise,
    });
  }

  const totalTaxablePaise = subtotalPaise - discountPaise;
  if (!Number.isSafeInteger(totalTaxablePaise)) {
    return err('invoice taxable overflow');
  }
  const totalCgstPaise = Math.floor(totalGstPaise / 2);
  const totalSgstPaise = totalGstPaise - totalCgstPaise;
  const preRoundPaise = totalTaxablePaise + totalGstPaise;
  if (!Number.isSafeInteger(preRoundPaise)) {
    return err('invoice total overflow');
  }

  let roundOffPaise = 0;
  if (roundToRupee) {
    const roundedPaise = roundHalfAwayFromZero(preRoundPaise, 100) * 100;
    if (!Number.isSafeInteger(roundedPaise)) {
      return err('rounded total overflow');
    }
    roundOffPaise = roundedPaise - preRoundPaise;
  }

  const totalPaise = preRoundPaise + roundOffPaise;
  if (!Number.isSafeInteger(totalPaise)) {
    return err('invoice final total overflow');
  }

  return ok({
    lines,
    subtotalPaise,
    discountPaise,
    taxablePaise: totalTaxablePaise,
    gstPaise: totalGstPaise,
    cgstPaise: totalCgstPaise,
    sgstPaise: totalSgstPaise,
    roundOffPaise,
    totalPaise,
  });
}

export function computePoLine(input: PoLineInput): B13Result<PoLineResult> {
  const { caseQty, packSize, qty, freeQty, costPaise, discountBps, gstRateBps } = input;

  if (!Number.isFinite(packSize) || !Number.isFinite(qty) || !Number.isFinite(freeQty)) {
    return err('PO quantities must be finite');
  }
  if (packSize <= 0 || packSize > MAX_PACK_SIZE) {
    return err(`packSize out of bounds: ${packSize}`);
  }
  if (!Number.isSafeInteger(discountBps) || discountBps < 0 || discountBps > MAX_DISCOUNT_BPS) {
    return err(`discountBps out of bounds: ${discountBps}`);
  }
  if (freeQty < 0 || freeQty > MAX_FREE_QTY) {
    return err(`freeQty out of bounds: ${freeQty}`);
  }
  if (!Number.isSafeInteger(costPaise) || costPaise < 0) {
    return err('costPaise cannot be negative');
  }
  if (!Number.isSafeInteger(gstRateBps) || !isAllowedGstRateBps(gstRateBps)) {
    return err(`unsupported GST rate bps: ${gstRateBps}`);
  }

  let paidQty: number;
  if (caseQty !== undefined && caseQty !== null) {
    if (!Number.isFinite(caseQty) || caseQty < 0 || caseQty > MAX_CASE_QTY) {
      return err(`caseQty out of bounds: ${caseQty}`);
    }
    paidQty = caseQty * packSize;
  } else {
    if (qty <= 0) {
      return err(`qty must be positive: ${qty}`);
    }
    paidQty = qty;
  }

  const sellableQty = paidQty + freeQty;
  if (!Number.isFinite(paidQty) || !Number.isFinite(sellableQty) || sellableQty <= 0) {
    return err('sellableQty must be finite and positive');
  }

  const paidSubtotalRaw = (paidQty * costPaise * (10_000 - discountBps)) / 10_000;
  if (!Number.isFinite(paidSubtotalRaw)) {
    return err('paidSubtotalPaise overflow');
  }
  const paidSubtotalPaise = roundNumberHalfAwayFromZero(paidSubtotalRaw);
  if (!Number.isSafeInteger(paidSubtotalPaise)) {
    return err('paidSubtotalPaise overflow');
  }

  const effectiveUnitCostRaw = paidSubtotalPaise / sellableQty;
  if (!Number.isFinite(effectiveUnitCostRaw)) {
    return err('effectiveUnitCostPaise overflow');
  }
  const effectiveUnitCostPaise = roundNumberHalfAwayFromZero(effectiveUnitCostRaw);
  if (!Number.isSafeInteger(effectiveUnitCostPaise)) {
    return err('effectiveUnitCostPaise overflow');
  }

  const gstPaise = mulDivRoundHalfAwayFromZero(paidSubtotalPaise, gstRateBps, 10_000);
  if (!Number.isSafeInteger(gstPaise)) {
    return err('PO line GST overflow');
  }
  const lineTotalPaise = paidSubtotalPaise + gstPaise;
  if (!Number.isSafeInteger(lineTotalPaise)) {
    return err('PO line total overflow');
  }

  return ok({
    paidQty,
    sellableQty,
    paidSubtotalPaise,
    effectiveUnitCostPaise,
    gstPaise,
    lineTotalPaise,
  });
}

export function resolveBatchPricing(
  batch: BatchPricingInput,
  product: ProductPricingInput
): ResolvedBatchPricing {
  return {
    sellingPricePaise: batch.sellingPricePaise ?? product.pricePaise,
    mrpPaise: batch.mrpPaise ?? product.mrpPaise,
  };
}

export function computeDebitNoteReturnPaise(
  returnQty: number,
  effectiveUnitCostPaise: number
): B13Result<number> {
  if (
    !Number.isFinite(returnQty) ||
    returnQty <= 0 ||
    !Number.isSafeInteger(effectiveUnitCostPaise) ||
    effectiveUnitCostPaise < 0
  ) {
    return err('invalid debit note return quantity or unit cost');
  }
  const raw = returnQty * effectiveUnitCostPaise;
  if (!Number.isFinite(raw)) {
    return err('debit note return amount overflow');
  }
  const value = roundNumberHalfAwayFromZero(raw);
  if (!Number.isSafeInteger(value)) {
    return err('debit note return amount overflow');
  }
  return ok(value);
}

export function validateCatalogImportRow(
  raw: RawCatalogImportRow
): B13Result<ValidatedCatalogImportRow> {
  if (typeof raw.name !== 'string') {
    return err('catalog row name must be a string');
  }
  const name = raw.name.trim();
  if (name.length === 0) {
    return err('catalog row name cannot be empty');
  }

  if (typeof raw.unit !== 'string') {
    return err('catalog row unit must be a string');
  }
  const unit = raw.unit.trim();
  if (unit.length === 0) {
    return err('catalog row unit cannot be empty');
  }

  let barcode: string | null = null;
  if (raw.barcode !== undefined && raw.barcode !== null) {
    if (typeof raw.barcode !== 'string') {
      return err('catalog row barcode must be a string');
    }
    const trimmedBarcode = raw.barcode.trim();
    barcode = trimmedBarcode.length === 0 ? null : trimmedBarcode;
  }

  if (typeof raw.price !== 'number' || !Number.isFinite(raw.price) || raw.price < 0) {
    return err(`invalid price: ${String(raw.price)}`);
  }
  if (typeof raw.mrp !== 'number' || !Number.isFinite(raw.mrp) || raw.mrp < 0) {
    return err(`invalid mrp: ${String(raw.mrp)}`);
  }

  const priceRaw = raw.price * 100;
  const mrpRaw = raw.mrp * 100;
  if (!Number.isFinite(priceRaw) || !Number.isFinite(mrpRaw)) {
    return err('price or mrp overflows paise');
  }
  const pricePaise = roundNumberHalfAwayFromZero(priceRaw);
  const mrpPaise = roundNumberHalfAwayFromZero(mrpRaw);
  if (!Number.isSafeInteger(pricePaise) || !Number.isSafeInteger(mrpPaise)) {
    return err('price or mrp overflows paise');
  }
  if (pricePaise > mrpPaise) {
    return err(`pricePaise ${pricePaise} exceeds mrpPaise ${mrpPaise}`);
  }

  if (
    typeof raw.gst !== 'number' ||
    !Number.isSafeInteger(raw.gst) ||
    !isAllowedGstPercent(raw.gst)
  ) {
    return err(`invalid GST slab: ${String(raw.gst)}`);
  }
  const gstRateBps = raw.gst * 100;

  return ok({
    name,
    barcode,
    pricePaise,
    mrpPaise,
    gstRateBps,
    unit,
  });
}

export function validateCatalogImportBatch(
  rows: ReadonlyArray<unknown>
): B13Result<ValidatedCatalogImportRow[]> {
  const validated: ValidatedCatalogImportRow[] = [];
  const seenBarcodes = new Map<string, number>();

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    if (typeof row !== 'object' || row === null || Array.isArray(row)) {
      return err(`row ${i}: expected an object`);
    }
    const res = validateCatalogImportRow(row as RawCatalogImportRow);
    if (!res.ok) {
      return err(`row ${i}: ${res.message}`);
    }
    if (res.value.barcode !== null) {
      const normalizedBarcode = res.value.barcode.toLowerCase();
      const firstIndex = seenBarcodes.get(normalizedBarcode);
      if (firstIndex !== undefined) {
        return err(
          `row ${i}: duplicate barcode "${res.value.barcode}" (already seen at row ${firstIndex})`
        );
      }
      seenBarcodes.set(normalizedBarcode, i);
    }
    validated.push(res.value);
  }

  return ok(validated);
}
