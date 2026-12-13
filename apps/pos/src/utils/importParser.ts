import type { ImportProduct, Unit } from "../services/posApi";

// Client-side dry-run import parser (b-03.1 D7): pure TypeScript, no Tauri
// imports. Accepts AI-wrapped JSON (markdown fences, prose, trailing commas,
// string numbers) with a CSV fallback (`name,price,stock,gst` header).

export type ImportParseResult =
  | { ok: true; preview: ImportPreview }
  | { ok: false; code: 'invalid_amount'; message: string };

export interface ImportPreviewRow {
  index: number;
  valid: boolean;
  product: ImportProduct | null;
  error: string | null;
}

export interface ImportPreview {
  rows: ImportPreviewRow[];
  validCount: number;
  errorCount: number;
  // present when input is completely empty or unparseable as JSON/CSV
  fatalError?: { code: 'invalid_amount'; message: string };
}

export const MAX_IMPORT_ROWS = 1000;
export const MAX_IMPORT_INPUT_CHARS = 500_000;

const GST_PERCENTS = [0, 5, 12, 18, 28];
const UNITS = ['pcs', 'kg', 'g', 'ltr'];

function num(v: unknown): number {
  if (typeof v === 'number') return v;
  // Empty string is NOT 0: Number("") === 0 would silently validate a
  // missing price (`Milk,,10,5`, `{"price":""}`). Empty -> NaN -> row error.
  if (typeof v === 'string' && v.trim() === '') return NaN;
  if (typeof v === 'string') return Number(v.trim());
  return NaN;
}

function normalizeBarcode(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const t = v.trim();
  return t === '' ? null : t;
}

function normalizeRow(raw: unknown): ImportProduct {
  const r = (raw ?? {}) as Record<string, unknown>;
  const unitRaw = typeof r.unit === 'string' ? r.unit.toLowerCase() : r.unit;
  return {
    name: typeof r.name === 'string' ? r.name : '',
    sellingPriceRupees: num(r.sellingPriceRupees ?? r.selling_price_rupees ?? r.price),
    costPriceRupees: num(r.costPriceRupees ?? r.cost_price_rupees ?? r.cost ?? 0),
    stockQty: num(r.stockQty ?? r.stock_qty ?? r.stock),
    unit: (unitRaw as Unit) ?? 'pcs',
    gstRatePercent: num(r.gstRatePercent ?? r.gst_rate_percent ?? r.gst ?? 0) as ImportProduct['gstRatePercent'],
    barcode: normalizeBarcode(r.barcode),
  };
}

function validateRow(row: ImportProduct): string | null {
  if (!row.name.trim()) return 'name is required';
  if (!Number.isFinite(row.sellingPriceRupees) || row.sellingPriceRupees < 0) return 'sellingPriceRupees must be finite and >= 0';
  if (!Number.isFinite(row.costPriceRupees) || row.costPriceRupees < 0) return 'costPriceRupees must be finite and >= 0';
  if (!Number.isFinite(row.stockQty) || row.stockQty < 0) return 'stockQty must be finite and >= 0';
  if (!UNITS.includes(row.unit)) return 'unit must be one of pcs, kg, g, ltr';
  if (!GST_PERCENTS.includes(row.gstRatePercent)) return 'gstRatePercent must be one of 0, 5, 12, 18, 28';
  return null;
}

function toPreview(rows: ImportProduct[]): ImportPreview {
  const previewRows: ImportPreviewRow[] = rows.map((product, index) => {
    const error = validateRow(product);
    return { index, valid: error === null, product: error === null ? product : null, error };
  });
  const validCount = previewRows.filter((r) => r.valid).length;
  const errorCount = previewRows.length - validCount;
  const preview: ImportPreview = { rows: previewRows, validCount, errorCount };
  if (validCount === 0) {
    preview.fatalError = {
      code: 'invalid_amount',
      message: rows.length === 0 ? 'No import rows found' : 'No valid rows to import',
    };
  }
  return preview;
}

function stripTrailingCommas(text: string): string {
  let out = text;
  for (let i = 0; i < 3; i++) {
    const next = out.replace(/,\s*([}\]])/g, '$1');
    if (next === out) break;
    out = next;
  }
  return out;
}

function tryParseJsonArray(text: string): unknown[] | null {
  const stripped = text
    .replace(/```(?:json)?\s*/gi, '')
    .replace(/```/g, '')
    .trim();
  const start = stripped.indexOf('[');
  const end = stripped.lastIndexOf(']');
  if (start === -1 || end === -1 || end < start) return null;
  const candidate = stripped.slice(start, end + 1);
  for (const attempt of [candidate, stripTrailingCommas(candidate)]) {
    try {
      const parsed: unknown = JSON.parse(attempt);
      if (Array.isArray(parsed)) return parsed;
    } catch { /* try next */ }
  }
  return null;
}

function splitCsvLine(line: string): string[] {
  const cells: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') { cur += '"'; i++; }
        else inQuotes = false;
      } else cur += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ',') { cells.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

function tryParseCsv(text: string): ImportProduct[] | null {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== '');
  if (lines.length === 0) return null;
  const header = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idx = (name: string) => header.indexOf(name);
  if (idx('name') === -1 || idx('price') === -1) return null;
  // `cell(name, default)`: header column value for this row, or the default
  // when the column is absent / the row is short.
  const cell = (cells: string[], name: string, defaultValue: string | number | null): string | number | null => {
    const i = idx(name);
    if (i === -1) return defaultValue;
    return cells[i] ?? defaultValue;
  };
  const rows: unknown[] = [];
  for (const line of lines.slice(1)) {
    const cells = splitCsvLine(line);
    rows.push({
      name: cell(cells, 'name', ''),
      price: cell(cells, 'price', ''),
      cost: cell(cells, 'cost', 0),
      stock: cell(cells, 'stock', 0),
      gst: cell(cells, 'gst', 0),
      unit: cell(cells, 'unit', 'pcs'),
      barcode: cell(cells, 'barcode', null),
    });
  }
  return rows.map(normalizeRow);
}

const ROWS_LIMIT: ImportParseResult = {
  ok: false, code: 'invalid_amount', message: 'Import exceeds 1000 rows limit',
};

export function parseImportInput(text: string): ImportParseResult {
  // Bounds first (before any parse work): max input length, then max rows.
  if (text.length > MAX_IMPORT_INPUT_CHARS) return ROWS_LIMIT;
  const trimmed = text.trim();
  if (trimmed === '') {
    return { ok: false, code: 'invalid_amount', message: 'Import input is empty' };
  }
  const jsonRows = tryParseJsonArray(trimmed);
  if (jsonRows) {
    if (jsonRows.length > MAX_IMPORT_ROWS) return ROWS_LIMIT;
    return { ok: true, preview: toPreview(jsonRows.map(normalizeRow)) };
  }
  const csvRows = tryParseCsv(trimmed);
  if (csvRows) {
    if (csvRows.length > MAX_IMPORT_ROWS) return ROWS_LIMIT;
    return { ok: true, preview: toPreview(csvRows) };
  }
  return {
    ok: false,
    code: 'invalid_amount',
    message: 'Could not parse import input as JSON array or CSV (name,price,stock,gst)',
  };
}
