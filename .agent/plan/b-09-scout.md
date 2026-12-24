# B-09 Scout Digest — Billing Math, Khata Display & Invoice Numbering (Stage-0, explore, read-only; orchestrator-corrected: `.agent/skill/pos-ui-astryx/SKILL.md` EXISTS, 19 lines)
Repo: /home/m/hal-khata | Prior b-07b DONE (invoice numbering `{PREFIX}-{SEQ:04}`, migration 0007, cap=7)

## #3 Manual round-off unit mismatch (paise -99..99 vs ₹)
Mismatch: UI labels input "Round-off (₹)" (App.tsx:1216, inputMode decimal) but all layers treat value as paise with bound ±99 (±₹0.99). No parseRupeesToPaise exists — value used raw as paise.
- UI validation App.tsx:1111 `Math.abs(roundOffPaise) > 99` → error "Round-off too large (roundOffPaise must be between -99 and 99)"
- Mock posApi.ts:1170-1171 `Math.abs(roundOffPaise) > 99`; comment "|roundOffPaise| < 100 (reject >= ₹1 round-off)"
- Rust lib.rs:2190-2195 `round_off_paise < -99 || round_off_paise > 99`, same error string
- Receipt print escpos.rs:164 `Round-off {rupees(...)}`; share text App.tsx:219 `fmtSigned`
- previewInvoiceTotals posApi.ts:746-764
- Tests: b031.spec.ts:138-163 (₹0.50 accepted, ₹1.00 rejected); b05.spec.ts:195; property.spec.ts:204-238 (|roundOffPaise| ≤ 99 accepted); pos.spec.ts:146-152.
- Fix type: UI label vs bounds change vs rupee→paise conversion → architect decision.

## #4 GST labels — LOCKED Option A (Inclusive only; no Exclusive toggle)
GST already inclusive: posApi.ts:251-252 `lineGstPaiseFor` = `Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps))`; posApi.ts:748-764 preview totals (subtotal tax-inclusive); lib.rs:2280-2287 gst per line → cgst=gst/2, sgst=gst-cgst; posApi.ts:1206 + lib.rs:2347 cgst+sgst==gst.
Bare "CGST"/"SGST" sites needing "Incl." prefix:
- Share text (WhatsApp) App.tsx:216-217
- 58mm Receipt UI App.tsx:569-570
- Thermal receipt (Rust) escpos.rs:161-162
- Checkout preview App.tsx:1221 ALREADY "Incl. CGST ... Incl. SGST"
- GST report CSV TS posApi.ts:1525 headers `CGST,SGST`; Rust lib.rs:3783 headers `CGST,SGST` (consider Incl.)
Tests: pos.spec.ts:15; b07.spec.ts:309 (`/Incl\. CGST ₹\d+\.\d{2} • Incl\. SGST/`).

## #6 Khata ledger readable invoice number instead of raw UUID
Schema khata_ledger (migrations/0001_init.sql:37-45): id, customer_id, amount_paise, kind, note, created_at, device_id. NO invoice_id column/FK; identity is in note TEXT.
- Mock note `Invoice ${invoice.id}` posApi.ts:1264 (invoice.id = Uuid v4)
- Rust note `format!("Invoice {invoice_id}")` lib.rs:2533-2534 (invoice_id = Uuid v4)
- UI displays e.note App.tsx:1734 (`${kindLabel}${e.note ? " • " + e.note : ""}`)
Options: store invoice_no in note; add invoice_id/invoice_no column + join; display-time rewrite. invoice_no available at khata-charge time (same tx).
Tests: b07.spec.ts:224-230; lib.rs:6855-6891 khata_list_core tests; lib.rs:6438.

## #7 Invoice numbering `{PREFIX}/{YY}-{YY}/{SEQ}` + FY scope reset
Current: mock posApi.ts:1256 `${invoicePrefix}-${String(invoiceSeq).padStart(4,'0')}` (seq++ 1254); Rust lib.rs:2352-2354 `COUNT(*) FROM invoices`, lib.rs:2372 `format!("{}-{:04}", invoice_prefix, invoice_count + 1)`; prefix from mock storeSettings.invoicePrefix (1253, parseInvoicePrefix ?? 'INV') / Rust fetch_store_settings in tx (2364-2371); UI input App.tsx:656; migration 0007 `invoice_prefix TEXT NOT NULL DEFAULT 'INV'`, ensure_columns lib.rs:1322, MAX_MIGRATION_VERSION=7 (lib.rs:19).
Schema: invoices id, invoice_no, created_at (0001_init.sql:47-60 + 0002:35); store_settings 0002:4-12; NO sequence table / fy_scope_key / FY reset exists. now_iso() lib.rs:895-897 = UTC SystemTime; mock new Date().toISOString() = UTC.
Prefix regex (b-07b §4.2): `^[A-Z0-9][A-Z0-9-]{0,15}$` (no slash/year allowed). "AA01–ZZ99" meaning ambiguous (seq base-26? prefix pattern? range?).
Tests: b07.spec.ts:184-221 (prefix save/reload `RK-STORE-0001`); lib.rs:6228 (`INV-0001`); lib.rs:9167 (`INV-10000`); lib.rs:9172 legacy_db_ensure_columns_adds_invoice_prefix; lib.rs:6015 migrations_apply_with_pragmas_and_version_cap (cap=7).

## Patterns / shared-file constraints
Migration test pattern: cap assert + legacy ensure_columns guarded ALTER (lib.rs:1306-1335). just verify = check + playwright + cargo test.
Shared files: lib.rs (#3,#6,#7), posApi.ts (#3,#4,#6,#7), App.tsx (#3,#4,#6,#7), escpos.rs (#4, #3 text), migrations (#7), tests. → slices sequential on shared files.
Verify skills: customer-settings-verify directly relevant (#7); khata-supplier-verify tangential (#6 customer khata); pos-ui-astryx EXISTS (19 lines, UI). Step 3 triage TRIGGERED (numeric + migration + temporal).

## Open questions for external architect (max 6)
1. #3 fix: label to paise, bounds ±99 rupees (±9900 paise), or rupee→paise conversion? Max round-off?
2. #6 invoice identity: invoice_no in note vs invoice_id column + join — preferred for queryability/report?
3. #7 fy_scope_key composition: shop + FY year-pair? FY string format?
4. #7 FY reset boundary: UTC vs IST; April 1 mid-day rule?
5. #7 format & AA01–ZZ99: SEQ numeric or base-26? prefix char constraints? slashes in invoice_no?
6. #7 legacy invoice numbers coexist? migration needed for existing invoices?
