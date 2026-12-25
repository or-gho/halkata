pub const MAX_CREDIT_DAYS: i64 = 365;
pub const MAX_ALLOCATIONS_PER_PO: usize = 200;
pub const MAX_OVERDUE_BUCKETS: usize = 4;
pub const MAX_SUPPLIERS_LISTED: usize = 500;
pub const MAX_DRAWER_ITEMS: usize = 50;
pub const OVERDUE_CUTOFF_DAYS: i64 = 90;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct OpenPoRef {
    pub po_id: String,
    pub open_balance_paise: i64,
    pub due_date: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct PlannedAllocation {
    pub po_id: String,
    pub open_balance_paise: i64,
    pub allocate_paise: i64,
    pub due_date: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct OverdueBucket {
    pub label: String,
    pub min_days: i64,
    pub max_days: Option<i64>,
    pub amount_paise: i64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AgingSummary {
    pub payables_due_paise: i64,
    pub overdue_over_90_paise: i64,
    pub due_date_missing_po_count: i64,
    pub overdue_buckets: Vec<OverdueBucket>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct GstBreakup {
    pub taxable_paise: i64,
    pub cgst_paise: i64,
    pub sgst_paise: i64,
    pub round_off_paise: i64,
    pub total_paise: i64,
}

fn parse_ymd(s: &str) -> Option<(i64, i64, i64)> {
    let b = s.as_bytes();
    if b.len() < 10 || b[4] != b'-' || b[7] != b'-' {
        return None;
    }
    let digits = |r: std::ops::Range<usize>| -> Option<i64> {
        let mut v = 0i64;
        for &c in &b[r] {
            if !c.is_ascii_digit() {
                return None;
            }
            v = v * 10 + (c - b'0') as i64;
        }
        Some(v)
    };
    let y = digits(0..4)?;
    let m = digits(5..7)?;
    let d = digits(8..10)?;
    if !(1..=12).contains(&m) || !(1..=31).contains(&d) {
        return None;
    }
    Some((y, m, d))
}

fn days_from_civil((y, m, d): (i64, i64, i64)) -> i64 {
    let y = y - if m <= 2 { 1 } else { 0 };
    let era = y.div_euclid(400);
    let yoe = y - era * 400;
    let doy = (153 * (m + if m > 2 { -3 } else { 9 }) + 2) / 5 + d - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    era * 146097 + doe - 719468
}

fn civil_from_days(z: i64) -> (i64, i64, i64) {
    let z = z + 719468;
    let era = z.div_euclid(146097);
    let doe = z - era * 146097;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    (if m <= 2 { y + 1 } else { y }, m, d)
}

pub fn compute_due_date(created_at_iso: &str, credit_days: i64) -> String {
    match parse_ymd(created_at_iso) {
        Some(ymd) => {
            let (y, m, d) = civil_from_days(days_from_civil(ymd) + credit_days);
            format!("{:04}-{:02}-{:02}", y, m, d)
        }
        None => String::new(),
    }
}

pub fn overdue_days(due_date: &str, today_utc_yyyymmdd: &str) -> i64 {
    match (parse_ymd(due_date), parse_ymd(today_utc_yyyymmdd)) {
        (Some(due), Some(today)) => days_from_civil(today) - days_from_civil(due),
        _ => i64::MIN,
    }
}

fn encode_component(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for &b in s.as_bytes() {
        if b.is_ascii_alphanumeric() || matches!(b, b'-' | b'_' | b'.' | b'~') {
            out.push(b as char);
        } else {
            out.push_str(&format!("%{:02X}", b));
        }
    }
    out
}

pub fn build_upi_uri(upi_id: &str, shop_name: &str, total_paise: i64, note: &str) -> String {
    let sign = if total_paise < 0 { "-" } else { "" };
    let abs = total_paise.unsigned_abs();
    let amount = format!("{}{}.{:02}", sign, abs / 100, abs % 100);
    format!(
        "upi://pay?pa={}&pn={}&am={}&cu=INR&tn={}",
        encode_component(upi_id),
        encode_component(shop_name),
        amount,
        encode_component(note)
    )
}

pub fn plan_fifo_allocations(
    open_pos: &[OpenPoRef],
    amount_paise: i64,
) -> Result<Vec<PlannedAllocation>, &'static str> {
    if amount_paise <= 0 {
        return Err("amount_paise must be positive");
    }
    let mut candidates: Vec<&OpenPoRef> = open_pos
        .iter()
        .filter(|p| p.open_balance_paise > 0)
        .collect();
    candidates.sort_by(|a, b| (&a.created_at, &a.po_id).cmp(&(&b.created_at, &b.po_id)));

    let mut remaining = amount_paise;
    let mut lines = Vec::new();
    for po in candidates {
        if remaining == 0 {
            break;
        }
        let allocate = po.open_balance_paise.min(remaining);
        lines.push(PlannedAllocation {
            po_id: po.po_id.clone(),
            open_balance_paise: po.open_balance_paise,
            allocate_paise: allocate,
            due_date: po.due_date.clone(),
            created_at: po.created_at.clone(),
        });
        remaining -= allocate;
    }
    if remaining > 0 {
        return Err("insufficient_dues");
    }
    if lines.len() > MAX_DRAWER_ITEMS {
        return Err("Too many allocation lines");
    }
    Ok(lines)
}

pub fn bucket_overdue_pos(open_pos: &[OpenPoRef], today_utc_yyyymmdd: &str) -> AgingSummary {
    let mut summary = AgingSummary {
        payables_due_paise: 0,
        overdue_over_90_paise: 0,
        due_date_missing_po_count: 0,
        overdue_buckets: vec![
            OverdueBucket { label: "0-30".into(), min_days: 0, max_days: Some(30), amount_paise: 0 },
            OverdueBucket { label: "31-60".into(), min_days: 31, max_days: Some(60), amount_paise: 0 },
            OverdueBucket { label: "61-90".into(), min_days: 61, max_days: Some(90), amount_paise: 0 },
            OverdueBucket { label: ">90".into(), min_days: 91, max_days: None, amount_paise: 0 },
        ],
    };
    for po in open_pos.iter().filter(|p| p.open_balance_paise > 0) {
        summary.payables_due_paise += po.open_balance_paise;
        let Some(due) = po.due_date.as_deref() else {
            summary.due_date_missing_po_count += 1;
            continue;
        };
        let d = overdue_days(due, today_utc_yyyymmdd);
        if d < 0 {
            continue;
        }
        let idx = match d {
            0..=30 => 0,
            31..=60 => 1,
            61..=90 => 2,
            _ => 3,
        };
        summary.overdue_buckets[idx].amount_paise += po.open_balance_paise;
        if d > OVERDUE_CUTOFF_DAYS {
            summary.overdue_over_90_paise += po.open_balance_paise;
        }
    }
    summary
}

pub fn compute_gst_breakup(
    total_paise: i64,
    round_off_paise: i64,
    cgst_paise: i64,
    sgst_paise: i64,
    gstin: Option<&str>,
) -> Option<GstBreakup> {
    match gstin {
        Some(g) if !g.trim().is_empty() => {}
        _ => return None,
    }
    let taxable = total_paise
        .checked_sub(round_off_paise)?
        .checked_sub(cgst_paise)?
        .checked_sub(sgst_paise)?;
    if taxable < 0 {
        return None;
    }
    Some(GstBreakup {
        taxable_paise: taxable,
        cgst_paise,
        sgst_paise,
        round_off_paise,
        total_paise,
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn po(id: &str, bal: i64, due: Option<&str>, created: &str) -> OpenPoRef {
        OpenPoRef {
            po_id: id.into(),
            open_balance_paise: bal,
            due_date: due.map(|d| d.to_string()),
            created_at: created.into(),
        }
    }

    #[test]
    fn due_date_witness() {
        assert_eq!(compute_due_date("2026-01-15T10:00:00Z", 30), "2026-02-14");
    }

    #[test]
    fn due_date_leap_years() {
        assert_eq!(compute_due_date("2024-02-28T00:00:00Z", 1), "2024-02-29");
        assert_eq!(compute_due_date("2000-02-28", 1), "2000-02-29");
        assert_eq!(compute_due_date("2100-02-28", 1), "2100-03-01");
    }

    #[test]
    fn due_date_year_rollover() {
        assert_eq!(compute_due_date("2026-12-25", 10), "2027-01-04");
    }

    #[test]
    fn due_date_invalid_input() {
        assert_eq!(compute_due_date("not-a-date", 30), "");
    }

    #[test]
    fn overdue_boundaries() {
        assert_eq!(overdue_days("2026-01-01", "2026-04-01"), 90);
        assert_eq!(overdue_days("2026-01-01", "2026-04-02"), 91);
        assert_eq!(overdue_days("2026-04-01", "2026-01-01"), -90);
    }

    #[test]
    fn upi_uri_encoding_and_amount() {
        assert_eq!(
            build_upi_uri("merchant@upi", "Shop & Co", 12345, "Bill #1"),
            "upi://pay?pa=merchant%40upi&pn=Shop%20%26%20Co&am=123.45&cu=INR&tn=Bill%20%231"
        );
        assert_eq!(build_upi_uri("a@b", "S", 5, ""), "upi://pay?pa=a%40b&pn=S&am=0.05&cu=INR&tn=");
    }

    #[test]
    fn fifo_orders_and_allocates_excess_correctly() {
        let pos = vec![
            po("b", 500, None, "2026-02-01"),
            po("a", 300, None, "2026-01-01"),
            po("c", 0, None, "2025-01-01"),
        ];
        let lines = plan_fifo_allocations(&pos, 700).unwrap();
        assert_eq!(lines.len(), 2);
        assert_eq!(lines[0].po_id, "a");
        assert_eq!(lines[0].allocate_paise, 300);
        assert_eq!(lines[1].po_id, "b");
        assert_eq!(lines[1].allocate_paise, 400);
    }

    #[test]
    fn fifo_rejects_bad_amounts() {
        let pos = vec![po("a", 100, None, "2026-01-01")];
        assert_eq!(plan_fifo_allocations(&pos, 0), Err("amount_paise must be positive"));
        assert_eq!(plan_fifo_allocations(&pos, -5), Err("amount_paise must be positive"));
        assert_eq!(plan_fifo_allocations(&pos, 101), Err("insufficient_dues"));
    }

    #[test]
    fn fifo_limits_drawer_items() {
        let pos: Vec<OpenPoRef> = (0..51)
            .map(|i| po(&format!("p{:03}", i), 1, None, "2026-01-01"))
            .collect();
        assert_eq!(plan_fifo_allocations(&pos, 51), Err("Too many allocation lines"));
        assert_eq!(plan_fifo_allocations(&pos, 50).unwrap().len(), 50);
    }

    #[test]
    fn aging_buckets_and_boundaries() {
        let today = "2026-04-01";
        let pos = vec![
            po("d30", 1, Some("2026-03-02"), "2026-01-01"),
            po("d31", 2, Some("2026-03-01"), "2026-01-01"),
            po("d60", 4, Some("2026-01-31"), "2026-01-01"),
            po("d61", 8, Some("2026-01-30"), "2026-01-01"),
            po("d90", 16, Some("2026-01-01"), "2026-01-01"),
            po("d91", 32, Some("2025-12-31"), "2025-12-01"),
            po("future", 64, Some("2026-04-06"), "2026-03-01"),
            po("missing", 128, None, "2026-01-01"),
        ];
        let s = bucket_overdue_pos(&pos, today);
        assert_eq!(s.payables_due_paise, 255);
        assert_eq!(s.due_date_missing_po_count, 1);
        assert_eq!(s.overdue_over_90_paise, 32);
        assert_eq!(s.overdue_buckets.len(), MAX_OVERDUE_BUCKETS);
        assert_eq!(s.overdue_buckets[0].amount_paise, 1);
        assert_eq!(s.overdue_buckets[1].amount_paise, 6);
        assert_eq!(s.overdue_buckets[2].amount_paise, 24);
        assert_eq!(s.overdue_buckets[3].amount_paise, 32);
        assert_eq!(s.overdue_buckets[3].max_days, None);
    }

    #[test]
    fn gst_witness_and_rejections() {
        assert_eq!(
            compute_gst_breakup(11800, 0, 900, 900, Some("22ABCDE1234F1Z5")),
            Some(GstBreakup {
                taxable_paise: 10000,
                cgst_paise: 900,
                sgst_paise: 900,
                round_off_paise: 0,
                total_paise: 11800,
            })
        );
        assert_eq!(compute_gst_breakup(11801, 1, 900, 900, Some("22ABCDE1234F1Z5")).unwrap().taxable_paise, 10000);
        assert_eq!(compute_gst_breakup(11800, 0, 900, 900, None), None);
        assert_eq!(compute_gst_breakup(11800, 0, 900, 900, Some("   ")), None);
        assert_eq!(compute_gst_breakup(100, 0, 90, 20, Some("22ABCDE1234F1Z5")), None);
    }
}
