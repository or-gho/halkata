use std::error::Error;
use std::fmt;

pub const MAX_CASE_QTY: f64 = 1_000_000.0;
pub const MAX_PACK_SIZE: f64 = 100_000.0;
pub const MAX_DISCOUNT_BPS: i64 = 10_000;
pub const MAX_FREE_QTY: f64 = 1_000_000.0;
pub const ALLOWED_GST_RATES_BPS: [i64; 5] = [0, 500, 1200, 1800, 2800];

const I64_MAX_PLUS_ONE_F64: f64 = 9_223_372_036_854_775_808.0;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum B13PureError {
    InvalidAmount(String),
}

impl fmt::Display for B13PureError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            B13PureError::InvalidAmount(msg) => write!(f, "invalid amount: {msg}"),
        }
    }
}

impl Error for B13PureError {}

pub fn round_half_away_from_zero(num: i128, den: i128) -> i64 {
    assert!(den > 0, "denominator must be positive");
    let neg = num < 0;
    let abs_num = num.unsigned_abs();
    let abs_den = den as u128;
    let q = abs_num / abs_den;
    let rem = abs_num % abs_den;
    let mag = if rem >= abs_den - rem { q + 1 } else { q };

    if neg {
        if mag == (i64::MAX as u128) + 1 {
            i64::MIN
        } else {
            -(i64::try_from(mag).expect("rounded value overflows i64"))
        }
    } else {
        i64::try_from(mag).expect("rounded value overflows i64")
    }
}

pub fn round_f64_half_away_from_zero(val: f64) -> i64 {
    val.round() as i64
}

pub fn validate_gstin_optional(raw: Option<&str>) -> Result<Option<String>, B13PureError> {
    let trimmed = match raw {
        None => return Ok(None),
        Some(s) => s.trim(),
    };
    if trimmed.is_empty() {
        return Ok(None);
    }
    let normalized = trimmed.to_ascii_uppercase();
    let b = normalized.as_bytes();
    let valid = b.len() == 15
        && b[0..2].iter().all(u8::is_ascii_digit)
        && b[2..7].iter().all(u8::is_ascii_uppercase)
        && b[7..11].iter().all(u8::is_ascii_digit)
        && b[11].is_ascii_uppercase()
        && matches!(b[12], b'1'..=b'9' | b'A'..=b'Z')
        && b[13] == b'Z'
        && (b[14].is_ascii_digit() || b[14].is_ascii_uppercase());

    if !valid {
        return Err(B13PureError::InvalidAmount(format!(
            "invalid GSTIN: {trimmed}"
        )));
    }
    Ok(Some(normalized))
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct B2bLineInput {
    pub subtotal_paise: i64,
    pub gst_rate_bps: i64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct B2bLineResult {
    pub line_subtotal_paise: i64,
    pub line_discount_paise: i64,
    pub taxable_paise: i64,
    pub gst_paise: i64,
    pub cgst_paise: i64,
    pub sgst_paise: i64,
    pub line_total_paise: i64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct B2bTotals {
    pub lines: Vec<B2bLineResult>,
    pub subtotal_paise: i64,
    pub discount_paise: i64,
    pub taxable_paise: i64,
    pub gst_paise: i64,
    pub cgst_paise: i64,
    pub sgst_paise: i64,
    pub round_off_paise: i64,
    pub total_paise: i64,
}

pub fn compute_b2b_exclusive_totals(
    items: &[B2bLineInput],
    discount_paise: i64,
    round_to_rupee: bool,
) -> Result<B2bTotals, B13PureError> {
    let mut subtotal_paise: i64 = 0;
    for item in items {
        if item.subtotal_paise < 0 {
            return Err(B13PureError::InvalidAmount(
                "line subtotal cannot be negative".into(),
            ));
        }
        if !ALLOWED_GST_RATES_BPS.contains(&item.gst_rate_bps) {
            return Err(B13PureError::InvalidAmount(format!(
                "unsupported GST rate bps: {}",
                item.gst_rate_bps
            )));
        }
        subtotal_paise = subtotal_paise
            .checked_add(item.subtotal_paise)
            .ok_or_else(|| B13PureError::InvalidAmount("subtotal overflow".into()))?;
    }

    if discount_paise < 0 || discount_paise > subtotal_paise {
        return Err(B13PureError::InvalidAmount(format!(
            "discount {discount_paise} out of bounds for subtotal {subtotal_paise}"
        )));
    }

    let mut lines = Vec::with_capacity(items.len());
    let mut allocated_discount: i128 = 0;
    let mut total_gst_paise: i64 = 0;

    for (idx, item) in items.iter().enumerate() {
        let line_discount_i128 = if subtotal_paise == 0 {
            0
        } else if idx + 1 == items.len() {
            (discount_paise as i128) - allocated_discount
        } else {
            let d = round_half_away_from_zero(
                (discount_paise as i128) * (item.subtotal_paise as i128),
                subtotal_paise as i128,
            ) as i128;
            allocated_discount += d;
            d
        };

        let line_discount_paise = i64::try_from(line_discount_i128)
            .map_err(|_| B13PureError::InvalidAmount("line discount overflow".into()))?;
        let taxable_paise = item
            .subtotal_paise
            .checked_sub(line_discount_paise)
            .ok_or_else(|| B13PureError::InvalidAmount("line taxable overflow".into()))?;
        let gst_paise =
            round_half_away_from_zero((taxable_paise as i128) * (item.gst_rate_bps as i128), 10_000);
        let cgst_paise = gst_paise / 2;
        let sgst_paise = gst_paise - cgst_paise;
        let line_total_paise = taxable_paise
            .checked_add(gst_paise)
            .ok_or_else(|| B13PureError::InvalidAmount("line total overflow".into()))?;

        total_gst_paise = total_gst_paise
            .checked_add(gst_paise)
            .ok_or_else(|| B13PureError::InvalidAmount("total GST overflow".into()))?;

        lines.push(B2bLineResult {
            line_subtotal_paise: item.subtotal_paise,
            line_discount_paise,
            taxable_paise,
            gst_paise,
            cgst_paise,
            sgst_paise,
            line_total_paise,
        });
    }

    let total_taxable_paise = subtotal_paise
        .checked_sub(discount_paise)
        .ok_or_else(|| B13PureError::InvalidAmount("invoice taxable overflow".into()))?;
    let total_cgst_paise = total_gst_paise / 2;
    let total_sgst_paise = total_gst_paise - total_cgst_paise;
    let pre_round_paise = total_taxable_paise
        .checked_add(total_gst_paise)
        .ok_or_else(|| B13PureError::InvalidAmount("invoice total overflow".into()))?;

    let round_off_paise = if round_to_rupee {
        let rounded_rupees = round_half_away_from_zero(pre_round_paise as i128, 100);
        let rounded_paise = rounded_rupees
            .checked_mul(100)
            .ok_or_else(|| B13PureError::InvalidAmount("rounded total overflow".into()))?;
        rounded_paise - pre_round_paise
    } else {
        0
    };

    let total_paise = pre_round_paise
        .checked_add(round_off_paise)
        .ok_or_else(|| B13PureError::InvalidAmount("invoice final total overflow".into()))?;

    Ok(B2bTotals {
        lines,
        subtotal_paise,
        discount_paise,
        taxable_paise: total_taxable_paise,
        gst_paise: total_gst_paise,
        cgst_paise: total_cgst_paise,
        sgst_paise: total_sgst_paise,
        round_off_paise,
        total_paise,
    })
}

#[derive(Debug, Clone, PartialEq)]
pub struct PoLineResult {
    pub paid_qty: f64,
    pub sellable_qty: f64,
    pub paid_subtotal_paise: i64,
    pub effective_unit_cost_paise: i64,
    pub gst_paise: i64,
    pub line_total_paise: i64,
}

pub fn compute_po_line(
    case_qty: Option<f64>,
    pack_size: f64,
    qty: f64,
    free_qty: f64,
    cost_paise: i64,
    discount_bps: i64,
    gst_rate_bps: i64,
) -> Result<PoLineResult, B13PureError> {
    if !pack_size.is_finite() || !qty.is_finite() || !free_qty.is_finite() {
        return Err(B13PureError::InvalidAmount(
            "PO quantities must be finite".into(),
        ));
    }
    if pack_size <= 0.0 || pack_size > MAX_PACK_SIZE {
        return Err(B13PureError::InvalidAmount(format!(
            "pack_size out of bounds: {pack_size}"
        )));
    }
    if discount_bps < 0 || discount_bps > MAX_DISCOUNT_BPS {
        return Err(B13PureError::InvalidAmount(format!(
            "discount_bps out of bounds: {discount_bps}"
        )));
    }
    if free_qty < 0.0 || free_qty > MAX_FREE_QTY {
        return Err(B13PureError::InvalidAmount(format!(
            "free_qty out of bounds: {free_qty}"
        )));
    }
    if cost_paise < 0 {
        return Err(B13PureError::InvalidAmount(
            "cost_paise cannot be negative".into(),
        ));
    }
    if !ALLOWED_GST_RATES_BPS.contains(&gst_rate_bps) {
        return Err(B13PureError::InvalidAmount(format!(
            "unsupported GST rate bps: {gst_rate_bps}"
        )));
    }

    let paid_qty = match case_qty {
        Some(c) => {
            if !c.is_finite() || c < 0.0 || c > MAX_CASE_QTY {
                return Err(B13PureError::InvalidAmount(format!(
                    "case_qty out of bounds: {c}"
                )));
            }
            c * pack_size
        }
        None => {
            if qty <= 0.0 {
                return Err(B13PureError::InvalidAmount(format!(
                    "qty must be positive: {qty}"
                )));
            }
            qty
        }
    };

    let sellable_qty = paid_qty + free_qty;
    if !paid_qty.is_finite() || !sellable_qty.is_finite() || sellable_qty <= 0.0 {
        return Err(B13PureError::InvalidAmount(
            "sellable_qty must be finite and positive".into(),
        ));
    }

    let paid_subtotal_raw =
        paid_qty * (cost_paise as f64) * ((10_000 - discount_bps) as f64) / 10_000.0;
    if !paid_subtotal_raw.is_finite() || paid_subtotal_raw >= I64_MAX_PLUS_ONE_F64 {
        return Err(B13PureError::InvalidAmount(
            "paid_subtotal_paise overflow".into(),
        ));
    }
    let paid_subtotal_paise = round_f64_half_away_from_zero(paid_subtotal_raw);

    let effective_unit_cost_raw = (paid_subtotal_paise as f64) / sellable_qty;
    if !effective_unit_cost_raw.is_finite() || effective_unit_cost_raw >= I64_MAX_PLUS_ONE_F64 {
        return Err(B13PureError::InvalidAmount(
            "effective_unit_cost_paise overflow".into(),
        ));
    }
    let effective_unit_cost_paise = round_f64_half_away_from_zero(effective_unit_cost_raw);

    let gst_paise =
        round_half_away_from_zero((paid_subtotal_paise as i128) * (gst_rate_bps as i128), 10_000);
    let line_total_paise = paid_subtotal_paise
        .checked_add(gst_paise)
        .ok_or_else(|| B13PureError::InvalidAmount("PO line total overflow".into()))?;

    Ok(PoLineResult {
        paid_qty,
        sellable_qty,
        paid_subtotal_paise,
        effective_unit_cost_paise,
        gst_paise,
        line_total_paise,
    })
}

pub fn resolve_batch_pricing(
    batch_selling_paise: Option<i64>,
    batch_mrp_paise: Option<i64>,
    product_price_paise: i64,
    product_mrp_paise: i64,
) -> (i64, i64) {
    (
        batch_selling_paise.unwrap_or(product_price_paise),
        batch_mrp_paise.unwrap_or(product_mrp_paise),
    )
}

pub fn compute_debit_note_return_paise(
    return_qty: f64,
    effective_unit_cost_paise: i64,
) -> Result<i64, B13PureError> {
    if !return_qty.is_finite() || return_qty <= 0.0 || effective_unit_cost_paise < 0 {
        return Err(B13PureError::InvalidAmount(
            "invalid debit note return quantity or unit cost".into(),
        ));
    }
    let raw = return_qty * (effective_unit_cost_paise as f64);
    if !raw.is_finite() || raw >= I64_MAX_PLUS_ONE_F64 {
        return Err(B13PureError::InvalidAmount(
            "debit note return amount overflow".into(),
        ));
    }
    Ok(round_f64_half_away_from_zero(raw))
}

#[derive(Debug, Clone, PartialEq, serde::Deserialize)]
pub struct RawCatalogImportRow {
    pub name: String,
    pub barcode: Option<String>,
    pub price: f64,
    pub mrp: f64,
    pub gst: i64,
    pub unit: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ValidatedCatalogImportRow {
    pub name: String,
    pub barcode: Option<String>,
    pub price_paise: i64,
    pub mrp_paise: i64,
    pub gst_rate_bps: i64,
    pub unit: String,
}

pub fn validate_catalog_import_row(
    row: &RawCatalogImportRow,
) -> Result<ValidatedCatalogImportRow, B13PureError> {
    let name = row.name.trim();
    if name.is_empty() {
        return Err(B13PureError::InvalidAmount(
            "catalog row name cannot be empty".into(),
        ));
    }
    let unit = row.unit.trim();
    if unit.is_empty() {
        return Err(B13PureError::InvalidAmount(
            "catalog row unit cannot be empty".into(),
        ));
    }
    let barcode = row
        .barcode
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_owned);

    if !row.price.is_finite() || row.price < 0.0 {
        return Err(B13PureError::InvalidAmount(format!(
            "invalid price: {}",
            row.price
        )));
    }
    if !row.mrp.is_finite() || row.mrp < 0.0 {
        return Err(B13PureError::InvalidAmount(format!(
            "invalid mrp: {}",
            row.mrp
        )));
    }

    let price_raw = row.price * 100.0;
    let mrp_raw = row.mrp * 100.0;
    if !price_raw.is_finite()
        || price_raw >= I64_MAX_PLUS_ONE_F64
        || !mrp_raw.is_finite()
        || mrp_raw >= I64_MAX_PLUS_ONE_F64
    {
        return Err(B13PureError::InvalidAmount(
            "price or mrp overflows paise".into(),
        ));
    }

    let price_paise = round_f64_half_away_from_zero(price_raw);
    let mrp_paise = round_f64_half_away_from_zero(mrp_raw);
    if price_paise > mrp_paise {
        return Err(B13PureError::InvalidAmount(format!(
            "price_paise {price_paise} exceeds mrp_paise {mrp_paise}"
        )));
    }

    if !matches!(row.gst, 0 | 5 | 12 | 18 | 28) {
        return Err(B13PureError::InvalidAmount(format!(
            "invalid GST slab: {}",
            row.gst
        )));
    }
    let gst_rate_bps = row.gst * 100;

    Ok(ValidatedCatalogImportRow {
        name: name.to_owned(),
        barcode,
        price_paise,
        mrp_paise,
        gst_rate_bps,
        unit: unit.to_owned(),
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rounding_half_away_from_zero_cases() {
        assert_eq!(round_half_away_from_zero(90_000, 210), 429);
        assert_eq!(round_half_away_from_zero(5, 2), 3);
        assert_eq!(round_half_away_from_zero(-5, 2), -3);
        assert_eq!(round_half_away_from_zero(0, 10), 0);
        assert_eq!(round_f64_half_away_from_zero(0.5), 1);
        assert_eq!(round_f64_half_away_from_zero(-0.5), -1);
        assert_eq!(round_f64_half_away_from_zero(0.49999999999999994), 0);
    }

    #[test]
    fn gstin_validation_cases() {
        assert_eq!(validate_gstin_optional(None), Ok(None));
        assert_eq!(validate_gstin_optional(Some("   \t ")), Ok(None));
        assert_eq!(
            validate_gstin_optional(Some(" 27aapfu0939f1zv ")),
            Ok(Some("27AAPFU0939F1ZV".to_owned()))
        );
        assert!(validate_gstin_optional(Some("27AAPFU0939F0ZV")).is_err());
        assert!(validate_gstin_optional(Some("27AAPFU0939F1AV")).is_err());
        assert!(validate_gstin_optional(Some("27AAPFU0939F1Z")).is_err());
        assert!(validate_gstin_optional(Some("27AAPFU0939F1ZV9")).is_err());
        assert!(validate_gstin_optional(Some("ß7AAPFU0939F1ZV")).is_err());
    }

    #[test]
    fn b2b_witness_and_edge_cases() {
        let witness = compute_b2b_exclusive_totals(
            &[B2bLineInput {
                subtotal_paise: 10_000,
                gst_rate_bps: 1800,
            }],
            1_000,
            false,
        )
        .unwrap();
        assert_eq!(witness.taxable_paise, 9_000);
        assert_eq!(witness.gst_paise, 1_620);
        assert_eq!(witness.cgst_paise, 810);
        assert_eq!(witness.sgst_paise, 810);
        assert_eq!(witness.round_off_paise, 0);
        assert_eq!(witness.total_paise, 10_620);

        let odd = compute_b2b_exclusive_totals(
            &[B2bLineInput {
                subtotal_paise: 2_020,
                gst_rate_bps: 500,
            }],
            0,
            false,
        )
        .unwrap();
        assert_eq!(odd.gst_paise, 101);
        assert_eq!(odd.cgst_paise, 50);
        assert_eq!(odd.sgst_paise, 51);
        assert_eq!(odd.lines[0].cgst_paise, 50);
        assert_eq!(odd.lines[0].sgst_paise, 51);
        assert_eq!(odd.total_paise, 2_121);

        let multi = compute_b2b_exclusive_totals(
            &[
                B2bLineInput {
                    subtotal_paise: 100,
                    gst_rate_bps: 500,
                },
                B2bLineInput {
                    subtotal_paise: 100,
                    gst_rate_bps: 1200,
                },
                B2bLineInput {
                    subtotal_paise: 100,
                    gst_rate_bps: 1800,
                },
            ],
            100,
            false,
        )
        .unwrap();
        let disc_sum: i64 = multi.lines.iter().map(|l| l.line_discount_paise).sum();
        assert_eq!(disc_sum, 100);
        assert_eq!(multi.lines[0].line_discount_paise, 33);
        assert_eq!(multi.lines[1].line_discount_paise, 33);
        assert_eq!(multi.lines[2].line_discount_paise, 34);

        let split_invoice = compute_b2b_exclusive_totals(
            &[
                B2bLineInput {
                    subtotal_paise: 20,
                    gst_rate_bps: 500,
                },
                B2bLineInput {
                    subtotal_paise: 20,
                    gst_rate_bps: 500,
                },
            ],
            0,
            false,
        )
        .unwrap();
        assert_eq!(split_invoice.lines[0].cgst_paise, 0);
        assert_eq!(split_invoice.lines[0].sgst_paise, 1);
        assert_eq!(split_invoice.gst_paise, 2);
        assert_eq!(split_invoice.cgst_paise, 1);
        assert_eq!(split_invoice.sgst_paise, 1);

        let rounded = compute_b2b_exclusive_totals(
            &[B2bLineInput {
                subtotal_paise: 1_050,
                gst_rate_bps: 0,
            }],
            0,
            true,
        )
        .unwrap();
        assert_eq!(rounded.round_off_paise, 50);
        assert_eq!(rounded.total_paise, 1_100);

        let zero = compute_b2b_exclusive_totals(
            &[B2bLineInput {
                subtotal_paise: 0,
                gst_rate_bps: 1800,
            }],
            0,
            false,
        )
        .unwrap();
        assert_eq!(zero.lines[0].line_discount_paise, 0);
        assert_eq!(zero.total_paise, 0);

        assert!(compute_b2b_exclusive_totals(
            &[B2bLineInput {
                subtotal_paise: 500,
                gst_rate_bps: 1800,
            }],
            501,
            false,
        )
        .is_err());
        assert!(compute_b2b_exclusive_totals(
            &[B2bLineInput {
                subtotal_paise: 500,
                gst_rate_bps: 1800,
            }],
            -1,
            false,
        )
        .is_err());
        assert!(compute_b2b_exclusive_totals(
            &[B2bLineInput {
                subtotal_paise: 500,
                gst_rate_bps: 1500,
            }],
            0,
            false,
        )
        .is_err());
    }

    #[test]
    fn po_witness_and_rejects() {
        let res = compute_po_line(Some(2.0), 100.0, 0.0, 10.0, 500, 1000, 1800).unwrap();
        assert_eq!(res.paid_qty, 200.0);
        assert_eq!(res.sellable_qty, 210.0);
        assert_eq!(res.paid_subtotal_paise, 90_000);
        assert_eq!(res.effective_unit_cost_paise, 429);
        assert_eq!(res.gst_paise, 16_200);
        assert_eq!(res.line_total_paise, 106_200);

        let free_only = compute_po_line(Some(0.0), 10.0, 0.0, 5.0, 500, 0, 0).unwrap();
        assert_eq!(free_only.paid_qty, 0.0);
        assert_eq!(free_only.sellable_qty, 5.0);
        assert_eq!(free_only.effective_unit_cost_paise, 0);

        assert!(compute_po_line(Some(0.0), 10.0, 0.0, 0.0, 500, 0, 0).is_err());
        assert!(compute_po_line(None, 10.0, 0.0, 1.0, 500, 0, 0).is_err());
        assert!(compute_po_line(Some(1.0), 0.0, 0.0, 0.0, 500, 0, 0).is_err());
        assert!(compute_po_line(Some(1.0), 10.0, 0.0, 0.0, 500, 10_001, 0).is_err());
        assert!(compute_po_line(Some(1.0), 10.0, 0.0, 0.0, 500, 0, 700).is_err());
    }

    #[test]
    fn batch_pricing_and_debit_note() {
        assert_eq!(resolve_batch_pricing(Some(900), Some(1000), 800, 950), (900, 1000));
        assert_eq!(resolve_batch_pricing(None, Some(1000), 800, 950), (800, 1000));
        assert_eq!(resolve_batch_pricing(Some(900), None, 800, 950), (900, 950));
        assert_eq!(resolve_batch_pricing(None, None, 800, 950), (800, 950));

        assert_eq!(compute_debit_note_return_paise(3.0, 429), Ok(1_287));
        assert!(compute_debit_note_return_paise(0.0, 429).is_err());
        assert!(compute_debit_note_return_paise(1.0, -1).is_err());
        assert!(compute_debit_note_return_paise(f64::NAN, 100).is_err());
    }

    #[test]
    fn catalog_import_validation() {
        let ok = validate_catalog_import_row(&RawCatalogImportRow {
            name: "  Salt  ".to_owned(),
            barcode: Some("   ".to_owned()),
            price: 19.99,
            mrp: 20.0,
            gst: 5,
            unit: " pkt ".to_owned(),
        })
        .unwrap();
        assert_eq!(
            ok,
            ValidatedCatalogImportRow {
                name: "Salt".to_owned(),
                barcode: None,
                price_paise: 1_999,
                mrp_paise: 2_000,
                gst_rate_bps: 500,
                unit: "pkt".to_owned(),
            }
        );

        assert!(validate_catalog_import_row(&RawCatalogImportRow {
            name: "Item".to_owned(),
            barcode: None,
            price: 25.0,
            mrp: 20.0,
            gst: 18,
            unit: "pcs".to_owned(),
        })
        .is_err());

        assert!(validate_catalog_import_row(&RawCatalogImportRow {
            name: "Item".to_owned(),
            barcode: None,
            price: 10.0,
            mrp: 20.0,
            gst: 15,
            unit: "pcs".to_owned(),
        })
        .is_err());

        assert!(validate_catalog_import_row(&RawCatalogImportRow {
            name: "   ".to_owned(),
            barcode: None,
            price: 10.0,
            mrp: 20.0,
            gst: 0,
            unit: "pcs".to_owned(),
        })
        .is_err());

        assert!(validate_catalog_import_row(&RawCatalogImportRow {
            name: "Item".to_owned(),
            barcode: None,
            price: f64::NAN,
            mrp: 20.0,
            gst: 0,
            unit: "pcs".to_owned(),
        })
        .is_err());
    }
}
