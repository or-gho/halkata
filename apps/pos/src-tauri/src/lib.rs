use serde::{Deserialize, Serialize};
use sqlx::sqlite::{SqliteConnectOptions, SqliteJournalMode};
use sqlx::{Connection, FromRow, SqlitePool};
use std::path::{Path, PathBuf};
use std::str::FromStr;
use std::time::{SystemTime, UNIX_EPOCH};
use tauri::Manager;
use uuid::Uuid;

pub const MAX_HELD_BILLS: i64 = 3;
pub const MAX_CART_ITEMS: i64 = 200;
pub const MAX_PRODUCTS: i64 = 10000;
pub const MAX_MIGRATION_VERSION: i64 = 1;
pub const GST_RATES_BPS: [i64; 5] = [0, 500, 1200, 1800, 2800];
const DEVICE_ID: &str = "local-device";

pub struct DbState {
    pub pool: SqlitePool,
    pub db_path: PathBuf,
}

// ---------- IPC types ----------

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum PosApiErrorCode {
    InvalidQty,
    InvalidAmount,
    InvalidGstRate,
    InvalidPaymentMode,
    NotFound,
    EmptyCart,
    CustomerRequired,
    MaxCartItems,
    MaxHeldBills,
    MaxProducts,
    NotImplemented,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PosApiError {
    pub code: PosApiErrorCode,
    pub message: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PosResult<T> {
    pub ok: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub value: Option<T>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub error: Option<PosApiError>,
}

impl<T> PosResult<T> {
    fn ok(value: T) -> Self {
        Self {
            ok: true,
            value: Some(value),
            error: None,
        }
    }
    fn err(code: PosApiErrorCode, message: impl Into<String>) -> Self {
        Self {
            ok: false,
            value: None,
            error: Some(PosApiError {
                code,
                message: message.into(),
            }),
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Unit {
    Pcs,
    Kg,
    G,
    Ltr,
}

impl Unit {
    fn as_str(&self) -> &'static str {
        match self {
            Unit::Pcs => "pcs",
            Unit::Kg => "kg",
            Unit::G => "g",
            Unit::Ltr => "ltr",
        }
    }
    fn from_db(s: &str) -> Self {
        match s {
            "kg" => Unit::Kg,
            "g" => Unit::G,
            "ltr" => Unit::Ltr,
            _ => Unit::Pcs,
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum PaymentMode {
    Cash,
    Upi,
    CreditKhata,
}

impl PaymentMode {
    fn as_str(&self) -> &'static str {
        match self {
            PaymentMode::Cash => "cash",
            PaymentMode::Upi => "upi",
            PaymentMode::CreditKhata => "credit_khata",
        }
    }
}

fn parse_payment_mode(s: &str) -> Result<PaymentMode, PosApiError> {
    match s {
        "cash" => Ok(PaymentMode::Cash),
        "upi" => Ok(PaymentMode::Upi),
        "credit_khata" => Ok(PaymentMode::CreditKhata),
        _ => Err(PosApiError {
            code: PosApiErrorCode::InvalidPaymentMode,
            message: "Invalid payment mode".to_string(),
        }),
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum KhataKind {
    Charge,
    Payment,
}

impl KhataKind {
    fn as_str(&self) -> &'static str {
        match self {
            KhataKind::Charge => "charge",
            KhataKind::Payment => "payment",
        }
    }
    fn from_db(s: &str) -> Self {
        if s == "payment" {
            KhataKind::Payment
        } else {
            KhataKind::Charge
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Product {
    pub id: String,
    pub name: String,
    pub sku: String,
    pub unit: Unit,
    pub unit_price_paise: i64,
    pub mrp_paise: i64,
    pub gst_rate_bps: i64,
    pub stock_qty: f64,
    pub low_threshold: f64,
    pub cost_paise: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct NewProduct {
    pub name: String,
    pub sku: String,
    pub unit: Unit,
    pub unit_price_paise: i64,
    pub mrp_paise: i64,
    pub gst_rate_bps: i64,
    pub stock_qty: f64,
    pub low_threshold: f64,
    pub cost_paise: i64,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ProductPatch {
    pub name: Option<String>,
    pub sku: Option<String>,
    pub unit: Option<Unit>,
    pub unit_price_paise: Option<i64>,
    pub mrp_paise: Option<i64>,
    pub gst_rate_bps: Option<i64>,
    pub stock_qty: Option<f64>,
    pub low_threshold: Option<f64>,
    pub cost_paise: Option<i64>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CartItem {
    pub product_id: String,
    pub qty: f64,
    pub unit_price_paise: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct HeldBill {
    pub id: String,
    pub label: String,
    pub items: Vec<CartItem>,
    pub created_at: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub customer_id: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Customer {
    pub id: String,
    pub name: String,
    pub phone: String,
    pub credit_balance_paise: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct KhataEntry {
    pub id: String,
    pub customer_id: String,
    pub amount_paise: i64,
    pub kind: KhataKind,
    pub note: String,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Invoice {
    pub id: String,
    pub items: Vec<CartItem>,
    pub subtotal_paise: i64,
    pub gst_paise: i64,
    pub cgst_paise: i64,
    pub sgst_paise: i64,
    pub total_paise: i64,
    pub round_off_paise: i64,
    pub discount_paise: i64,
    pub payment_mode: PaymentMode,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub customer_id: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CheckoutInput {
    pub payment_mode: String,
    #[serde(default)]
    pub discount_paise: Option<i64>,
    #[serde(default)]
    pub round_off_paise: Option<i64>,
    #[serde(default)]
    pub customer_id: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StockInsight {
    pub product_id: String,
    pub revenue_paise: i64,
    pub gross_margin_paise: i64,
    pub days_left: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub last_sold_at: Option<String>,
}

// ---------- DB rows ----------

#[derive(Debug, FromRow)]
struct ProductRow {
    id: String,
    name: String,
    sku: String,
    unit: String,
    unit_price_paise: i64,
    mrp_paise: i64,
    gst_rate_bps: i64,
    stock_qty: f64,
    low_threshold: f64,
    cost_paise: i64,
}

impl From<ProductRow> for Product {
    fn from(r: ProductRow) -> Self {
        Self {
            id: r.id,
            name: r.name,
            sku: r.sku,
            unit: Unit::from_db(&r.unit),
            unit_price_paise: r.unit_price_paise,
            mrp_paise: r.mrp_paise,
            gst_rate_bps: r.gst_rate_bps,
            stock_qty: r.stock_qty,
            low_threshold: r.low_threshold,
            cost_paise: r.cost_paise,
        }
    }
}

#[derive(Debug, FromRow)]
struct CustomerRow {
    id: String,
    name: String,
    phone: String,
    credit_balance_paise: i64,
}

impl From<CustomerRow> for Customer {
    fn from(r: CustomerRow) -> Self {
        Self {
            id: r.id,
            name: r.name,
            phone: r.phone,
            credit_balance_paise: r.credit_balance_paise,
        }
    }
}

#[derive(Debug, FromRow)]
struct KhataRow {
    id: String,
    customer_id: String,
    amount_paise: i64,
    kind: String,
    note: String,
    created_at: String,
}

impl From<KhataRow> for KhataEntry {
    fn from(r: KhataRow) -> Self {
        Self {
            id: r.id,
            customer_id: r.customer_id,
            amount_paise: r.amount_paise,
            kind: KhataKind::from_db(&r.kind),
            note: r.note,
            created_at: r.created_at,
        }
    }
}

#[derive(Debug, FromRow)]
struct CartRow {
    product_id: String,
    qty: f64,
    unit_price_paise: i64,
}

impl From<CartRow> for CartItem {
    fn from(r: CartRow) -> Self {
        Self {
            product_id: r.product_id,
            qty: r.qty,
            unit_price_paise: r.unit_price_paise,
        }
    }
}

#[derive(Debug, FromRow)]
struct HeldRow {
    id: String,
    label: String,
    items_json: String,
    customer_id: Option<String>,
    created_at: String,
}

fn held_from_row(r: HeldRow) -> Result<HeldBill, PosApiError> {
    let items: Vec<CartItem> = serde_json::from_str(&r.items_json).map_err(|e| {
        err_code(
            PosApiErrorCode::InvalidAmount,
            &format!("corrupt held bill items_json: {e}"),
        )
    })?;
    Ok(HeldBill {
        id: r.id,
        label: r.label,
        items,
        customer_id: r.customer_id,
        created_at: r.created_at,
    })
}

// ---------- helpers ----------

fn now_secs() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs() as i64)
        .unwrap_or(0)
}

fn format_iso(secs: i64) -> String {
    let days = secs.div_euclid(86_400);
    let sod = secs.rem_euclid(86_400);
    // civil_from_days (Howard Hinnant)
    let z = days + 719_468;
    let era = if z >= 0 { z } else { z - 146_096 } / 146_097;
    let doe = z - era * 146_097;
    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
    let mut y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    if m <= 2 {
        y += 1;
    }
    format!(
        "{:04}-{:02}-{:02}T{:02}:{:02}:{:02}Z",
        y,
        m,
        d,
        sod / 3600,
        (sod % 3600) / 60,
        sod % 60
    )
}

fn now_iso() -> String {
    format_iso(now_secs())
}
fn new_id() -> String {
    Uuid::new_v4().to_string()
}

fn serialize_held_items<T: Serialize + ?Sized>(items: &T) -> Result<String, PosApiError> {
    serde_json::to_string(items).map_err(|e| {
        err_code(
            PosApiErrorCode::InvalidAmount,
            &format!("failed to serialize held bill items: {e}"),
        )
    })
}

fn line_gross_paise(unit_price_paise: i64, qty: f64) -> Result<i64, PosApiError> {
    use rust_decimal::prelude::ToPrimitive;
    let Some(qty_dec) = rust_decimal::Decimal::from_f64_retain(qty) else {
        return Err(err_code(
            PosApiErrorCode::InvalidQty,
            "qty is not representable as a decimal",
        ));
    };
    let d = rust_decimal::Decimal::from(unit_price_paise)
        .checked_mul(qty_dec)
        .ok_or_else(|| {
            err_code(
                PosApiErrorCode::InvalidAmount,
                "line gross exceeds representable paise",
            )
        })?;
    // AwayFromZero matches JS Math.round for positive values (2.5 -> 3),
    // unlike banker's rounding (2.5 -> 2).
    d.round_dp_with_strategy(0, rust_decimal::RoundingStrategy::AwayFromZero)
        .to_i64()
        .ok_or_else(|| {
            err_code(
                PosApiErrorCode::InvalidAmount,
                "line gross exceeds representable paise",
            )
        })
}

fn line_gst_paise(gross_paise: i64, gst_rate_bps: i64) -> i64 {
    // Math.round(gross * bps / (10000 + bps)), exact integer arithmetic (gross >= 0).
    let n = gross_paise as i128 * gst_rate_bps as i128;
    let denom = (10_000 + gst_rate_bps) as i128;
    ((n + denom / 2) / denom) as i64
}

fn err_code(code: PosApiErrorCode, message: &str) -> PosApiError {
    PosApiError {
        code,
        message: message.to_string(),
    }
}

fn validate_qty(qty: f64, unit: Unit) -> Option<PosApiError> {
    if !qty.is_finite() || qty <= 0.0 {
        return Some(err_code(
            PosApiErrorCode::InvalidQty,
            "Qty must be finite and greater than 0",
        ));
    }
    if unit == Unit::Pcs && qty.fract() != 0.0 {
        return Some(err_code(
            PosApiErrorCode::InvalidQty,
            "Qty must be an integer for pcs items",
        ));
    }
    None
}

fn validate_paise_field(name: &str, val: i64) -> Option<PosApiError> {
    if val < 0 {
        return Some(err_code(
            PosApiErrorCode::InvalidAmount,
            &format!("{name} must not be negative"),
        ));
    }
    None
}

fn validate_product_fields(
    unit: Unit,
    unit_price: i64,
    mrp: i64,
    cost: i64,
    gst: i64,
    stock: f64,
    low: f64,
) -> Option<PosApiError> {
    if let Some(e) = validate_paise_field("unitPricePaise", unit_price) {
        return Some(e);
    }
    if let Some(e) = validate_paise_field("mrpPaise", mrp) {
        return Some(e);
    }
    if let Some(e) = validate_paise_field("costPaise", cost) {
        return Some(e);
    }
    if !GST_RATES_BPS.contains(&gst) {
        return Some(err_code(
            PosApiErrorCode::InvalidGstRate,
            "GST rate must be one of 0, 500, 1200, 1800, 2800 bps",
        ));
    }
    if unit_price > mrp {
        return Some(err_code(
            PosApiErrorCode::InvalidAmount,
            "unitPricePaise must be <= mrpPaise",
        ));
    }
    if !stock.is_finite() || stock < 0.0 || (unit == Unit::Pcs && stock.fract() != 0.0) {
        return Some(err_code(
            PosApiErrorCode::InvalidQty,
            "stockQty must be finite, >= 0, and integer for pcs",
        ));
    }
    if !low.is_finite() || low < 0.0 {
        return Some(err_code(
            PosApiErrorCode::InvalidQty,
            "lowThreshold must be finite and >= 0",
        ));
    }
    None
}

fn db_err<T>(e: sqlx::Error) -> PosResult<T> {
    PosResult::err(PosApiErrorCode::InvalidAmount, format!("db error: {e}"))
}

/// Checkout-tx error mapping: FK violations (missing product/customer/invoice
/// referenced inside the tx) surface as typed `not_found`; anything else is a
/// typed db error — never a panic, never a raw SQLite error string leak beyond
/// the db_err message.
fn tx_err<T>(e: sqlx::Error) -> PosResult<T> {
    let fk = matches!(&e, sqlx::Error::Database(db) if db.is_foreign_key_violation());
    if fk {
        PosResult::err(PosApiErrorCode::NotFound, "Referenced entity not found")
    } else {
        db_err(e)
    }
}

fn from_err<T>(e: PosApiError) -> PosResult<T> {
    PosResult {
        ok: false,
        value: None,
        error: Some(e),
    }
}

async fn fetch_product_row<'e, E>(exec: E, id: &str) -> Result<Option<ProductRow>, sqlx::Error>
where
    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
{
    sqlx::query_as::<_, ProductRow>("SELECT * FROM products WHERE id = ?")
        .bind(id)
        .fetch_optional(exec)
        .await
}

async fn fetch_cart<'e, E>(exec: E) -> Result<Vec<CartItem>, sqlx::Error>
where
    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
{
    let rows = sqlx::query_as::<_, CartRow>(
        "SELECT product_id, qty, unit_price_paise FROM cart_items ORDER BY rowid",
    )
    .fetch_all(exec)
    .await?;
    Ok(rows.into_iter().map(CartItem::from).collect())
}

async fn insert_ledger<'e, E>(
    exec: E,
    product_id: &str,
    delta: f64,
    kind: &str,
    ref_id: Option<&str>,
) -> Result<(), sqlx::Error>
where
    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
{
    sqlx::query("INSERT INTO stock_ledger (id, product_id, delta_qty, kind, ref_id, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(new_id()).bind(product_id).bind(delta).bind(kind).bind(ref_id).bind(now_iso()).bind(DEVICE_ID)
        .execute(exec).await?;
    Ok(())
}

// ---------- init / migrations / backup ----------

pub async fn init_db(db_path: &Path) -> Result<DbState, String> {
    // B1: foreign_keys is configured via SqliteConnectOptions so it applies to
    // EVERY pooled connection (a one-off PRAGMA would not). WAL is applied and
    // asserted only for file-backed DBs: in-memory DBs report journal "memory"
    // and cannot use WAL, so :memory: pools skip WAL entirely.
    let path_str = db_path.to_string_lossy();
    let is_memory =
        path_str.is_empty() || path_str == ":memory:" || path_str.contains("mode=memory");
    let mut opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", db_path.display()))
        .map_err(|e| e.to_string())?
        .create_if_missing(true)
        .foreign_keys(true);
    if !is_memory {
        opts = opts.journal_mode(SqliteJournalMode::Wal);
    }
    let pool = if is_memory {
        sqlx::pool::PoolOptions::<sqlx::Sqlite>::new()
            .max_connections(1)
            .connect_with(opts)
            .await
    } else {
        SqlitePool::connect_with(opts).await
    }
    .map_err(|e| e.to_string())?;
    run_migrations(&pool).await?;
    let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
        .fetch_one(&pool)
        .await
        .map_err(|e| e.to_string())?;
    assert!(fk == 1, "foreign_keys pragma must be ON");
    let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
        .fetch_one(&pool)
        .await
        .map_err(|e| e.to_string())?;
    if is_memory {
        assert!(
            jm.eq_ignore_ascii_case("memory"),
            "in-memory journal_mode must be exactly memory, got {jm}"
        );
    } else {
        assert!(
            jm.eq_ignore_ascii_case("wal"),
            "journal_mode must be WAL for file-backed DBs, got {jm}"
        );
    }
    Ok(DbState {
        pool,
        db_path: db_path.to_path_buf(),
    })
}

pub async fn run_migrations(pool: &SqlitePool) -> Result<(), String> {
    sqlx::migrate!("./migrations")
        .run(pool)
        .await
        .map_err(|e| e.to_string())?;
    let version: Option<i64> = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
        .fetch_one(pool)
        .await
        .map_err(|e| e.to_string())?;
    let version = version.unwrap_or(0);
    assert!(
        version <= MAX_MIGRATION_VERSION,
        "migration version {version} exceeds MAX_MIGRATION_VERSION"
    );
    Ok(())
}

pub async fn backup_database(state: &DbState, dest_path: &str) -> Result<(), PosApiError> {
    if dest_path.trim().is_empty() || Path::new(dest_path) == state.db_path.as_path() {
        return Err(err_code(
            PosApiErrorCode::InvalidAmount,
            "Invalid backup destination path",
        ));
    }
    sqlx::query("VACUUM INTO ?")
        .bind(dest_path)
        .execute(&state.pool)
        .await
        .map_err(|e| {
            err_code(
                PosApiErrorCode::InvalidAmount,
                &format!("backup failed: {e}"),
            )
        })?;
    Ok(())
}

// ---------- core handlers (take &DbState; commands thin-wrap) ----------

async fn product_list_core(state: &DbState) -> PosResult<Vec<Product>> {
    match sqlx::query_as::<_, ProductRow>("SELECT * FROM products ORDER BY rowid")
        .fetch_all(&state.pool)
        .await
    {
        Ok(rows) => PosResult::ok(rows.into_iter().map(Product::from).collect()),
        Err(e) => db_err(e),
    }
}

async fn product_add_core(state: &DbState, p: NewProduct) -> PosResult<Product> {
    if let Some(e) = validate_product_fields(
        p.unit,
        p.unit_price_paise,
        p.mrp_paise,
        p.cost_paise,
        p.gst_rate_bps,
        p.stock_qty,
        p.low_threshold,
    ) {
        return from_err(e);
    }
    let id = new_id();
    let now = now_iso();
    let mut tx = match state.pool.begin().await {
        Ok(t) => t,
        Err(e) => return db_err(e),
    };
    let inserted = sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM products) < ?")
        .bind(&id).bind(&p.name).bind(&p.sku).bind(p.unit.as_str()).bind(p.unit_price_paise).bind(p.mrp_paise)
        .bind(p.gst_rate_bps).bind(p.stock_qty).bind(p.low_threshold).bind(p.cost_paise).bind(&now).bind(DEVICE_ID)
        .bind(MAX_PRODUCTS)
        .execute(&mut *tx).await;
    match inserted {
        Ok(result) if result.rows_affected() == 0 => {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::MaxProducts, "Maximum products reached");
        }
        Ok(_) => {}
        Err(e) => {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    }
    if p.stock_qty > 0.0 {
        if let Err(e) = insert_ledger(&mut *tx, &id, p.stock_qty, "adjustment", None).await {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    match fetch_product_row(&state.pool, &id).await {
        Ok(Some(row)) => PosResult::ok(Product::from(row)),
        Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
        Err(e) => db_err(e),
    }
}

async fn product_update_core(
    state: &DbState,
    id: String,
    patch: ProductPatch,
) -> PosResult<Product> {
    let mut tx = match state.pool.begin().await {
        Ok(t) => t,
        Err(e) => return db_err(e),
    };
    let row = match fetch_product_row(&mut *tx, &id).await {
        Ok(Some(r)) => r,
        Ok(None) => {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
        }
        Err(e) => {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    };
    let merged = Product {
        id: row.id.clone(),
        name: patch.name.unwrap_or(row.name.clone()),
        sku: patch.sku.unwrap_or(row.sku.clone()),
        unit: patch.unit.unwrap_or_else(|| Unit::from_db(&row.unit)),
        unit_price_paise: patch.unit_price_paise.unwrap_or(row.unit_price_paise),
        mrp_paise: patch.mrp_paise.unwrap_or(row.mrp_paise),
        gst_rate_bps: patch.gst_rate_bps.unwrap_or(row.gst_rate_bps),
        stock_qty: patch.stock_qty.unwrap_or(row.stock_qty),
        low_threshold: patch.low_threshold.unwrap_or(row.low_threshold),
        cost_paise: patch.cost_paise.unwrap_or(row.cost_paise),
    };
    if let Some(e) = validate_product_fields(
        merged.unit,
        merged.unit_price_paise,
        merged.mrp_paise,
        merged.cost_paise,
        merged.gst_rate_bps,
        merged.stock_qty,
        merged.low_threshold,
    ) {
        let _ = tx.rollback().await;
        return from_err(e);
    }
    let delta = merged.stock_qty - row.stock_qty;
    if !delta.is_finite() {
        let _ = tx.rollback().await;
        return PosResult::err(PosApiErrorCode::InvalidQty, "stock delta must be finite");
    }
    let res = sqlx::query("UPDATE products SET name=?, sku=?, unit=?, unit_price_paise=?, mrp_paise=?, gst_rate_bps=?, stock_qty=?, low_threshold=?, cost_paise=?, updated_at=? WHERE id=?")
        .bind(&merged.name).bind(&merged.sku).bind(merged.unit.as_str()).bind(merged.unit_price_paise)
        .bind(merged.mrp_paise).bind(merged.gst_rate_bps).bind(merged.stock_qty).bind(merged.low_threshold)
        .bind(merged.cost_paise).bind(now_iso()).bind(&id)
        .execute(&mut *tx).await;
    if let Err(e) = res {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    if delta != 0.0
        && let Err(e) = insert_ledger(&mut *tx, &id, delta, "adjustment", None).await
    {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    PosResult::ok(merged)
}

async fn product_get_core(state: &DbState, id: String) -> PosResult<Option<Product>> {
    match fetch_product_row(&state.pool, &id).await {
        Ok(Some(row)) => PosResult::ok(Some(Product::from(row))),
        Ok(None) => PosResult::ok(None),
        Err(e) => db_err(e),
    }
}

async fn stock_in_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Product> {
    let mut tx = match state.pool.begin().await {
        Ok(t) => t,
        Err(e) => return db_err(e),
    };
    let row = match fetch_product_row(&mut *tx, &product_id).await {
        Ok(Some(r)) => r,
        Ok(None) => {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
        }
        Err(e) => {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    };
    if let Some(e) = validate_qty(qty, Unit::from_db(&row.unit)) {
        let _ = tx.rollback().await;
        return from_err(e);
    }
    let new_stock = row.stock_qty + qty;
    if !new_stock.is_finite() {
        let _ = tx.rollback().await;
        return PosResult::err(
            PosApiErrorCode::InvalidQty,
            "Resulting stockQty must be finite",
        );
    }
    if let Err(e) = insert_ledger(&mut *tx, &product_id, qty, "purchase", None).await {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    let res = sqlx::query("UPDATE products SET stock_qty = ?, updated_at = ? WHERE id = ?")
        .bind(new_stock)
        .bind(now_iso())
        .bind(&product_id)
        .execute(&mut *tx)
        .await;
    if let Err(e) = res {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    match fetch_product_row(&state.pool, &product_id).await {
        Ok(Some(r)) => PosResult::ok(Product::from(r)),
        Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
        Err(e) => db_err(e),
    }
}

async fn customer_list_core(state: &DbState) -> PosResult<Vec<Customer>> {
    match sqlx::query_as::<_, CustomerRow>("SELECT * FROM customers ORDER BY rowid")
        .fetch_all(&state.pool)
        .await
    {
        Ok(rows) => PosResult::ok(rows.into_iter().map(Customer::from).collect()),
        Err(e) => db_err(e),
    }
}

async fn payment_record_core(
    state: &DbState,
    customer_id: String,
    amount_paise: i64,
    note: Option<String>,
) -> PosResult<KhataEntry> {
    if amount_paise <= 0 {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "amountPaise must be greater than 0",
        );
    }
    let exists: Option<i64> =
        match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
            .bind(&customer_id)
            .fetch_one(&state.pool)
            .await
        {
            Ok(c) => Some(c),
            Err(e) => return db_err(e),
        };
    if exists.unwrap_or(0) == 0 {
        return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
    }
    let entry = KhataEntry {
        id: new_id(),
        customer_id: customer_id.clone(),
        amount_paise,
        kind: KhataKind::Payment,
        note: note.unwrap_or_default(),
        created_at: now_iso(),
    };
    let mut tx = match state.pool.begin().await {
        Ok(t) => t,
        Err(e) => return db_err(e),
    };
    let r1 = sqlx::query("UPDATE customers SET credit_balance_paise = credit_balance_paise - ?, updated_at = ? WHERE id = ?")
        .bind(amount_paise).bind(now_iso()).bind(&customer_id).execute(&mut *tx).await;
    if let Err(e) = r1 {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    let r2 = sqlx::query("INSERT INTO khata_ledger (id, customer_id, amount_paise, kind, note, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(&entry.id).bind(&entry.customer_id).bind(entry.amount_paise).bind(entry.kind.as_str())
        .bind(&entry.note).bind(&entry.created_at).bind(DEVICE_ID).execute(&mut *tx).await;
    if let Err(e) = r2 {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    PosResult::ok(entry)
}

async fn khata_list_core(state: &DbState, customer_id: String) -> PosResult<Vec<KhataEntry>> {
    let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
        .bind(&customer_id)
        .fetch_one(&state.pool)
        .await
    {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    if count == 0 {
        return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
    }
    match sqlx::query_as::<_, KhataRow>(
        "SELECT * FROM khata_ledger WHERE customer_id = ? ORDER BY rowid",
    )
    .bind(&customer_id)
    .fetch_all(&state.pool)
    .await
    {
        Ok(rows) => PosResult::ok(rows.into_iter().map(KhataEntry::from).collect()),
        Err(e) => db_err(e),
    }
}

async fn cart_list_core(state: &DbState) -> PosResult<Vec<CartItem>> {
    match fetch_cart(&state.pool).await {
        Ok(items) => PosResult::ok(items),
        Err(e) => db_err(e),
    }
}

async fn cart_add_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Vec<CartItem>> {
    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
        Ok(t) => t,
        Err(e) => return db_err(e),
    };
    let row = match fetch_product_row(&mut *tx, &product_id).await {
        Ok(Some(r)) => r,
        Ok(None) => {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
        }
        Err(e) => {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    };
    if let Some(e) = validate_qty(qty, Unit::from_db(&row.unit)) {
        let _ = tx.rollback().await;
        return from_err(e);
    }
    let existing_qty: Option<f64> =
        match sqlx::query_scalar("SELECT qty FROM cart_items WHERE product_id = ?")
            .bind(&product_id)
            .fetch_optional(&mut *tx)
            .await
        {
            Ok(q) => q,
            Err(e) => {
                let _ = tx.rollback().await;
                return db_err(e);
            }
        };
    let new_qty = match existing_qty {
        Some(cur_qty) => {
            let sum = cur_qty + qty;
            if !sum.is_finite() {
                let _ = tx.rollback().await;
                return PosResult::err(
                    PosApiErrorCode::InvalidQty,
                    "Resulting cart qty must be finite",
                );
            }
            sum
        }
        None => {
            let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM cart_items")
                .fetch_one(&mut *tx)
                .await
            {
                Ok(c) => c,
                Err(e) => {
                    let _ = tx.rollback().await;
                    return db_err(e);
                }
            };
            if count >= MAX_CART_ITEMS {
                let _ = tx.rollback().await;
                return PosResult::err(
                    PosApiErrorCode::MaxCartItems,
                    "Cart is full (max 200 distinct lines)",
                );
            }
            qty
        }
    };
    let res = sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise) VALUES (?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise")
        .bind(&product_id).bind(new_qty).bind(row.unit_price_paise).execute(&mut *tx).await;
    if let Err(e) = res {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    match fetch_cart(&state.pool).await {
        Ok(items) => PosResult::ok(items),
        Err(e) => db_err(e),
    }
}

async fn cart_update_core(
    state: &DbState,
    product_id: String,
    qty: f64,
) -> PosResult<Vec<CartItem>> {
    let row = match fetch_product_row(&state.pool, &product_id).await {
        Ok(Some(r)) => r,
        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
        Err(e) => return db_err(e),
    };
    if let Some(e) = validate_qty(qty, Unit::from_db(&row.unit)) {
        return from_err(e);
    }
    let res =
        sqlx::query("UPDATE cart_items SET qty = ?, unit_price_paise = ? WHERE product_id = ?")
            .bind(qty)
            .bind(row.unit_price_paise)
            .bind(&product_id)
            .execute(&state.pool)
            .await;
    match res {
        Ok(r) if r.rows_affected() == 0 => {
            PosResult::err(PosApiErrorCode::NotFound, "Cart item not found")
        }
        Ok(_) => match fetch_cart(&state.pool).await {
            Ok(items) => PosResult::ok(items),
            Err(e) => db_err(e),
        },
        Err(e) => db_err(e),
    }
}

async fn cart_remove_core(state: &DbState, product_id: String) -> PosResult<Vec<CartItem>> {
    match sqlx::query("DELETE FROM cart_items WHERE product_id = ?")
        .bind(&product_id)
        .execute(&state.pool)
        .await
    {
        Ok(r) if r.rows_affected() == 0 => {
            PosResult::err(PosApiErrorCode::NotFound, "Cart item not found")
        }
        Ok(_) => match fetch_cart(&state.pool).await {
            Ok(items) => PosResult::ok(items),
            Err(e) => db_err(e),
        },
        Err(e) => db_err(e),
    }
}

async fn cart_clear_core(state: &DbState) -> PosResult<()> {
    match sqlx::query("DELETE FROM cart_items")
        .execute(&state.pool)
        .await
    {
        Ok(_) => PosResult::ok(()),
        Err(e) => db_err(e),
    }
}

async fn held_bill_list_core(state: &DbState) -> PosResult<Vec<HeldBill>> {
    match sqlx::query_as::<_, HeldRow>("SELECT * FROM held_bills ORDER BY rowid")
        .fetch_all(&state.pool)
        .await
    {
        Ok(rows) => {
            let mut bills = Vec::with_capacity(rows.len());
            for r in rows {
                match held_from_row(r) {
                    Ok(b) => bills.push(b),
                    Err(e) => return from_err(e),
                }
            }
            PosResult::ok(bills)
        }
        Err(e) => db_err(e),
    }
}

async fn held_bill_hold_core(
    state: &DbState,
    label: String,
    customer_id: Option<String>,
) -> PosResult<HeldBill> {
    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
        Ok(t) => t,
        Err(e) => return db_err(e),
    };
    let cart = match fetch_cart(&mut *tx).await {
        Ok(c) => c,
        Err(e) => {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    };
    if cart.is_empty() {
        let _ = tx.rollback().await;
        return PosResult::err(PosApiErrorCode::EmptyCart, "Cannot hold an empty cart");
    }
    if let Some(cid) = &customer_id {
        let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
            .bind(cid)
            .fetch_one(&mut *tx)
            .await
        {
            Ok(c) => c,
            Err(e) => {
                let _ = tx.rollback().await;
                return db_err(e);
            }
        };
        if count == 0 {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
        }
    }
    if cart.iter().any(|item| !item.qty.is_finite()) {
        let _ = tx.rollback().await;
        return PosResult::err(PosApiErrorCode::InvalidQty, "Cart item qty must be finite");
    }
    let bill = HeldBill {
        id: new_id(),
        label: if label.is_empty() {
            "Held bill".to_string()
        } else {
            label
        },
        items: cart,
        created_at: now_iso(),
        customer_id,
    };
    let items_json = match serialize_held_items(&bill.items) {
        Ok(j) => j,
        Err(e) => {
            let _ = tx.rollback().await;
            return from_err(e);
        }
    };
    let r = sqlx::query("INSERT INTO held_bills (id, label, items_json, customer_id, created_at) SELECT ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM held_bills) < ?")
        .bind(&bill.id).bind(&bill.label).bind(&items_json).bind(&bill.customer_id).bind(&bill.created_at).bind(MAX_HELD_BILLS)
        .execute(&mut *tx).await;
    match r {
        Ok(result) if result.rows_affected() == 0 => {
            let _ = tx.rollback().await;
            return PosResult::err(
                PosApiErrorCode::MaxHeldBills,
                "Maximum held bills reached (3)",
            );
        }
        Ok(_) => {}
        Err(e) => {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    }
    let r = sqlx::query("DELETE FROM cart_items")
        .execute(&mut *tx)
        .await;
    if let Err(e) = r {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    PosResult::ok(bill)
}

async fn held_bill_recall_core(state: &DbState, id: String) -> PosResult<HeldBill> {
    let row = match sqlx::query_as::<_, HeldRow>("SELECT * FROM held_bills WHERE id = ?")
        .bind(&id)
        .fetch_optional(&state.pool)
        .await
    {
        Ok(r) => r,
        Err(e) => return db_err(e),
    };
    let Some(row) = row else {
        return PosResult::err(PosApiErrorCode::NotFound, "Held bill not found");
    };
    let bill = match held_from_row(row) {
        Ok(b) => b,
        Err(e) => return from_err(e),
    };
    let mut tx = match state.pool.begin().await {
        Ok(t) => t,
        Err(e) => return db_err(e),
    };
    if let Err(e) = sqlx::query("DELETE FROM cart_items")
        .execute(&mut *tx)
        .await
    {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    for item in &bill.items {
        let r = sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise) VALUES (?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise")
            .bind(&item.product_id).bind(item.qty).bind(item.unit_price_paise).execute(&mut *tx).await;
        if let Err(e) = r {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    }
    if let Err(e) = sqlx::query("DELETE FROM held_bills WHERE id = ?")
        .bind(&id)
        .execute(&mut *tx)
        .await
    {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    PosResult::ok(bill)
}

async fn held_bill_delete_core(state: &DbState, id: String) -> PosResult<()> {
    match sqlx::query("DELETE FROM held_bills WHERE id = ?")
        .bind(&id)
        .execute(&state.pool)
        .await
    {
        Ok(r) if r.rows_affected() == 0 => {
            PosResult::err(PosApiErrorCode::NotFound, "Held bill not found")
        }
        Ok(_) => PosResult::ok(()),
        Err(e) => db_err(e),
    }
}

#[derive(Debug, FromRow)]
struct CheckoutLine {
    product_id: String,
    qty: f64,
    unit_price_paise: i64,
    gst_rate_bps: Option<i64>,
}

async fn checkout_core(state: &DbState, input: CheckoutInput) -> PosResult<Invoice> {
    let discount_paise = input.discount_paise.unwrap_or(0);
    let round_off_paise = input.round_off_paise.unwrap_or(0);
    if discount_paise < 0 {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "discountPaise must not be negative",
        );
    }
    let payment_mode = match parse_payment_mode(&input.payment_mode) {
        Ok(m) => m,
        Err(e) => return from_err(e),
    };
    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
        Ok(t) => t,
        Err(e) => return tx_err(e),
    };
    let lines = match sqlx::query_as::<_, CheckoutLine>(
        "SELECT c.product_id AS product_id, c.qty AS qty, c.unit_price_paise AS unit_price_paise, p.gst_rate_bps AS gst_rate_bps FROM cart_items c LEFT JOIN products p ON p.id = c.product_id ORDER BY c.rowid",
    ).fetch_all(&mut *tx).await {
        Ok(l) => l,
        Err(e) => { let _ = tx.rollback().await; return tx_err(e); }
    };
    if lines.is_empty() {
        let _ = tx.rollback().await;
        return PosResult::err(PosApiErrorCode::EmptyCart, "Cart is empty");
    }
    // LEFT JOIN seam: a cart line whose product was deleted mid-flight has NULL
    // gst_rate_bps -> typed not_found with rollback (cart preserved, no invoice).
    if lines.iter().any(|l| l.gst_rate_bps.is_none()) {
        let _ = tx.rollback().await;
        return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
    }
    // Pre-check customer_id existence whenever provided, regardless of payment mode,
    // so an unknown customer never reaches the invoices FK constraint.
    if let Some(cid) = &input.customer_id {
        let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
            .bind(cid)
            .fetch_one(&mut *tx)
            .await
        {
            Ok(c) => c,
            Err(e) => {
                let _ = tx.rollback().await;
                return tx_err(e);
            }
        };
        if count == 0 {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
        }
    }
    if payment_mode == PaymentMode::CreditKhata {
        let Some(_cid) = &input.customer_id else {
            let _ = tx.rollback().await;
            return PosResult::err(
                PosApiErrorCode::CustomerRequired,
                "Customer is required for credit_khata",
            );
        };
    }
    let mut subtotal_paise: i64 = 0;
    let mut gst_paise: i64 = 0;
    for line in &lines {
        let bps = line.gst_rate_bps.unwrap_or(0);
        if !GST_RATES_BPS.contains(&bps) {
            let _ = tx.rollback().await;
            return PosResult::err(
                PosApiErrorCode::InvalidGstRate,
                "GST rate must be one of 0, 500, 1200, 1800, 2800 bps",
            );
        }
        let gross = match line_gross_paise(line.unit_price_paise, line.qty) {
            Ok(g) => g,
            Err(e) => {
                let _ = tx.rollback().await;
                return from_err(e);
            }
        };
        assert!(gross >= 0, "lineGrossPaise >= 0 invariant");
        let Some(new_subtotal) = subtotal_paise.checked_add(gross) else {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::InvalidAmount, "subtotal paise overflow");
        };
        subtotal_paise = new_subtotal;
        let Some(new_gst) = gst_paise.checked_add(line_gst_paise(gross, bps)) else {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::InvalidAmount, "gst paise overflow");
        };
        gst_paise = new_gst;
    }
    let cgst_paise = gst_paise.div_euclid(2);
    let sgst_paise = gst_paise - cgst_paise;
    let total_paise = match subtotal_paise
        .checked_sub(discount_paise)
        .and_then(|v| v.checked_add(round_off_paise))
    {
        Some(v) => v.max(0),
        None => {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::InvalidAmount, "total paise overflow");
        }
    };
    assert!(cgst_paise + sgst_paise == gst_paise, "cgst+sgst invariant");
    assert!(total_paise >= 0, "totalPaise >= 0 invariant");

    let invoice_id = new_id();
    let created_at = now_iso();
    let r = sqlx::query("INSERT INTO invoices (id, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(&invoice_id).bind(subtotal_paise).bind(gst_paise).bind(cgst_paise).bind(sgst_paise)
        .bind(total_paise).bind(round_off_paise).bind(discount_paise).bind(payment_mode.as_str())
        .bind(&input.customer_id).bind(&created_at).bind(DEVICE_ID).execute(&mut *tx).await;
    if let Err(e) = r {
        let _ = tx.rollback().await;
        return tx_err(e);
    }
    for line in &lines {
        let r = sqlx::query("INSERT INTO invoice_items (id, invoice_id, product_id, qty, unit_price_paise) VALUES (?, ?, ?, ?, ?)")
            .bind(new_id()).bind(&invoice_id).bind(&line.product_id).bind(line.qty).bind(line.unit_price_paise)
            .execute(&mut *tx).await;
        if let Err(e) = r {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
        if let Err(e) = insert_ledger(
            &mut *tx,
            &line.product_id,
            -line.qty,
            "sale",
            Some(&invoice_id),
        )
        .await
        {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
        let r = sqlx::query(
            "UPDATE products SET stock_qty = stock_qty - ?, updated_at = ? WHERE id = ?",
        )
        .bind(line.qty)
        .bind(&created_at)
        .bind(&line.product_id)
        .execute(&mut *tx)
        .await;
        if let Err(e) = r {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
    }
    if payment_mode == PaymentMode::CreditKhata {
        let cid = input.customer_id.clone().unwrap_or_default();
        let r = sqlx::query("INSERT INTO khata_ledger (id, customer_id, amount_paise, kind, note, created_at, device_id) VALUES (?, ?, ?, 'charge', ?, ?, ?)")
            .bind(new_id()).bind(&cid).bind(total_paise).bind(format!("Invoice {invoice_id}")).bind(&created_at).bind(DEVICE_ID)
            .execute(&mut *tx).await;
        if let Err(e) = r {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
        let r = sqlx::query("UPDATE customers SET credit_balance_paise = credit_balance_paise + ?, updated_at = ? WHERE id = ?")
            .bind(total_paise).bind(&created_at).bind(&cid).execute(&mut *tx).await;
        if let Err(e) = r {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
    }
    if let Err(e) = sqlx::query("DELETE FROM cart_items")
        .execute(&mut *tx)
        .await
    {
        let _ = tx.rollback().await;
        return tx_err(e);
    }
    // Pre-commit seam asserts: still inside the transaction, and the invoice
    // written above is visible in this transaction before commit.
    assert!(
        tx.is_in_transaction(),
        "checkout tx must be in transaction before commit"
    );
    let in_tx_count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM invoices WHERE id = ?")
        .bind(&invoice_id)
        .fetch_one(&mut *tx)
        .await
    {
        Ok(count) => count,
        Err(e) => {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
    };
    assert!(
        in_tx_count == 1,
        "checkout tx must contain the new invoice before commit"
    );
    if let Err(e) = tx.commit().await {
        return tx_err(e);
    }
    let items: Vec<CartItem> = lines
        .iter()
        .map(|l| CartItem {
            product_id: l.product_id.clone(),
            qty: l.qty,
            unit_price_paise: l.unit_price_paise,
        })
        .collect();
    PosResult::ok(Invoice {
        id: invoice_id,
        items,
        subtotal_paise,
        gst_paise,
        cgst_paise,
        sgst_paise,
        total_paise,
        round_off_paise,
        discount_paise,
        payment_mode,
        customer_id: input.customer_id.clone(),
        created_at,
    })
}

#[derive(Debug, FromRow)]
struct InsightLineRow {
    product_id: String,
    stock_qty: f64,
    cost_paise: i64,
    item_qty: Option<f64>,
    item_unit_price_paise: Option<i64>,
    sold_at: Option<String>,
}

struct InsightAcc {
    product_id: String,
    stock_qty: f64,
    revenue_paise: i64,
    cost_paise_total: i64,
    qty30: f64,
    last_sold_at: Option<String>,
}

async fn insights_list_core(state: &DbState) -> PosResult<Vec<StockInsight>> {
    let cutoff = format_iso(now_secs() - 30 * 86_400);
    let rows = match sqlx::query_as::<_, InsightLineRow>(
        "SELECT p.id AS product_id, p.stock_qty AS stock_qty, p.cost_paise AS cost_paise, \
         ii.qty AS item_qty, ii.unit_price_paise AS item_unit_price_paise, inv.created_at AS sold_at \
         FROM products p \
         LEFT JOIN invoice_items ii ON ii.product_id = p.id \
         LEFT JOIN invoices inv ON inv.id = ii.invoice_id \
         ORDER BY p.rowid, ii.rowid",
    )
    .fetch_all(&state.pool)
    .await
    {
        Ok(rows) => rows,
        Err(e) => return db_err(e),
    };

    let mut accs: Vec<InsightAcc> = Vec::new();
    for r in rows {
        let acc = match accs.last_mut() {
            Some(last) if last.product_id == r.product_id => last,
            _ => {
                accs.push(InsightAcc {
                    product_id: r.product_id,
                    stock_qty: r.stock_qty,
                    revenue_paise: 0,
                    cost_paise_total: 0,
                    qty30: 0.0,
                    last_sold_at: None,
                });
                accs.last_mut().expect("pushed insight accumulator")
            }
        };
        if let (Some(qty), Some(unit_price_paise)) = (r.item_qty, r.item_unit_price_paise) {
            let line_rev = match line_gross_paise(unit_price_paise, qty) {
                Ok(v) => v,
                Err(e) => return from_err(e),
            };
            let Some(new_rev) = acc.revenue_paise.checked_add(line_rev) else {
                return PosResult::err(
                    PosApiErrorCode::InvalidAmount,
                    "insight revenue paise overflow",
                );
            };
            acc.revenue_paise = new_rev;

            let line_cost = match line_gross_paise(r.cost_paise, qty) {
                Ok(v) => v,
                Err(e) => return from_err(e),
            };
            let Some(new_cost) = acc.cost_paise_total.checked_add(line_cost) else {
                return PosResult::err(
                    PosApiErrorCode::InvalidAmount,
                    "insight cost paise overflow",
                );
            };
            acc.cost_paise_total = new_cost;

            if r.sold_at.as_deref().is_some_and(|ts| ts >= cutoff.as_str()) {
                acc.qty30 += qty;
            }
            if let Some(ts) = r.sold_at {
                match &mut acc.last_sold_at {
                    Some(prev) if ts > *prev => *prev = ts,
                    None => acc.last_sold_at = Some(ts),
                    _ => {}
                }
            }
        }
    }

    let mut insights = Vec::with_capacity(accs.len());
    for r in accs {
        let Some(gross_margin_paise) = r.revenue_paise.checked_sub(r.cost_paise_total) else {
            return PosResult::err(
                PosApiErrorCode::InvalidAmount,
                "insight gross margin paise overflow",
            );
        };
        let velocity = r.qty30 / 30.0;
        let days_left = if velocity == 0.0 {
            None
        } else if r.stock_qty <= 0.0 {
            Some(0.0)
        } else {
            Some(r.stock_qty / velocity)
        };
        insights.push(StockInsight {
            product_id: r.product_id,
            revenue_paise: r.revenue_paise,
            gross_margin_paise,
            days_left,
            last_sold_at: r.last_sold_at,
        });
    }
    PosResult::ok(insights)
}

// ---------- thin #[tauri::command] wrappers ----------

#[tauri::command]
async fn product_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Product>>, String> {
    let state = app.state::<DbState>();
    Ok(product_list_core(&state).await)
}
#[tauri::command]
async fn product_add(app: tauri::AppHandle, p: NewProduct) -> Result<PosResult<Product>, String> {
    let state = app.state::<DbState>();
    Ok(product_add_core(&state, p).await)
}
#[tauri::command]
async fn product_update(
    app: tauri::AppHandle,
    id: String,
    patch: ProductPatch,
) -> Result<PosResult<Product>, String> {
    let state = app.state::<DbState>();
    Ok(product_update_core(&state, id, patch).await)
}
#[tauri::command]
async fn product_get(
    app: tauri::AppHandle,
    id: String,
) -> Result<PosResult<Option<Product>>, String> {
    let state = app.state::<DbState>();
    Ok(product_get_core(&state, id).await)
}
#[tauri::command]
async fn stock_in(
    app: tauri::AppHandle,
    product_id: String,
    qty: f64,
) -> Result<PosResult<Product>, String> {
    let state = app.state::<DbState>();
    Ok(stock_in_core(&state, product_id, qty).await)
}
#[tauri::command]
async fn customer_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Customer>>, String> {
    let state = app.state::<DbState>();
    Ok(customer_list_core(&state).await)
}
#[tauri::command]
async fn payment_record(
    app: tauri::AppHandle,
    customer_id: String,
    amount_paise: i64,
    note: Option<String>,
) -> Result<PosResult<KhataEntry>, String> {
    let state = app.state::<DbState>();
    Ok(payment_record_core(&state, customer_id, amount_paise, note).await)
}
#[tauri::command]
async fn khata_list(
    app: tauri::AppHandle,
    customer_id: String,
) -> Result<PosResult<Vec<KhataEntry>>, String> {
    let state = app.state::<DbState>();
    Ok(khata_list_core(&state, customer_id).await)
}
#[tauri::command]
async fn cart_list(app: tauri::AppHandle) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_list_core(&state).await)
}
#[tauri::command]
async fn cart_add(
    app: tauri::AppHandle,
    product_id: String,
    qty: f64,
) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_add_core(&state, product_id, qty).await)
}
#[tauri::command]
async fn cart_update(
    app: tauri::AppHandle,
    product_id: String,
    qty: f64,
) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_update_core(&state, product_id, qty).await)
}
#[tauri::command]
async fn cart_remove(
    app: tauri::AppHandle,
    product_id: String,
) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_remove_core(&state, product_id).await)
}
#[tauri::command]
async fn cart_clear(app: tauri::AppHandle) -> Result<PosResult<()>, String> {
    let state = app.state::<DbState>();
    Ok(cart_clear_core(&state).await)
}
#[tauri::command]
async fn held_bill_list(app: tauri::AppHandle) -> Result<PosResult<Vec<HeldBill>>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_list_core(&state).await)
}
#[tauri::command]
async fn held_bill_hold(
    app: tauri::AppHandle,
    label: String,
    customer_id: Option<String>,
) -> Result<PosResult<HeldBill>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_hold_core(&state, label, customer_id).await)
}
#[tauri::command]
async fn held_bill_recall(
    app: tauri::AppHandle,
    id: String,
) -> Result<PosResult<HeldBill>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_recall_core(&state, id).await)
}
#[tauri::command]
async fn held_bill_delete(app: tauri::AppHandle, id: String) -> Result<PosResult<()>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_delete_core(&state, id).await)
}
#[tauri::command]
async fn checkout(
    app: tauri::AppHandle,
    input: CheckoutInput,
) -> Result<PosResult<Invoice>, String> {
    let state = app.state::<DbState>();
    Ok(checkout_core(&state, input).await)
}
#[tauri::command]
async fn insights_list(app: tauri::AppHandle) -> Result<PosResult<Vec<StockInsight>>, String> {
    let state = app.state::<DbState>();
    Ok(insights_list_core(&state).await)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            let dir = app.path().app_data_dir()?;
            std::fs::create_dir_all(&dir)?;
            let db_path = dir.join("hal-khata.db");
            let state = tauri::async_runtime::block_on(async move { init_db(&db_path).await })
                .map_err(|e| -> Box<dyn std::error::Error> { e.into() })?;
            app.manage(state);
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            product_list,
            product_add,
            product_update,
            product_get,
            stock_in,
            customer_list,
            payment_record,
            khata_list,
            cart_list,
            cart_add,
            cart_update,
            cart_remove,
            cart_clear,
            held_bill_list,
            held_bill_hold,
            held_bill_recall,
            held_bill_delete,
            checkout,
            insights_list
        ])
        .run(tauri::generate_context!())
        .expect("error while building tauri application");
}

#[cfg(test)]
mod tests {
    use super::*;

    fn run<F: std::future::Future>(f: F) -> F::Output {
        tauri::async_runtime::block_on(f)
    }

    fn temp_db(tag: &str) -> PathBuf {
        std::env::temp_dir().join(format!("hal-khata-test-{tag}-{}.db", Uuid::new_v4()))
    }

    async fn cleanup(state: &DbState) {
        let _ = state.pool.close().await;
        let _ = std::fs::remove_file(&state.db_path);
        let _ = std::fs::remove_file(format!("{}-wal", state.db_path.display()));
        let _ = std::fs::remove_file(format!("{}-shm", state.db_path.display()));
    }

    fn new_product(sku: &str, price: i64, gst: i64, stock: f64) -> NewProduct {
        NewProduct {
            name: format!("Item {sku}"),
            sku: sku.to_string(),
            unit: Unit::Pcs,
            unit_price_paise: price,
            mrp_paise: price,
            gst_rate_bps: gst,
            stock_qty: stock,
            low_threshold: 1.0,
            cost_paise: price / 2,
        }
    }

    fn unwrap<T: Clone>(r: PosResult<T>) -> T {
        assert!(r.ok, "expected ok, got {:?}", r.error);
        r.value.expect("value present")
    }

    fn errcode<T>(r: &PosResult<T>) -> PosApiErrorCode {
        assert!(!r.ok, "expected error, got ok");
        r.error.as_ref().expect("error present").code.clone()
    }

    async fn add_ok(state: &DbState, sku: &str, price: i64, gst: i64, stock: f64) -> Product {
        unwrap(product_add_core(state, new_product(sku, price, gst, stock)).await)
    }

    async fn insert_customer(state: &DbState, id: &str, balance: i64) {
        sqlx::query("INSERT INTO customers (id, name, phone, credit_balance_paise, updated_at, device_id) VALUES (?, ?, ?, ?, ?, ?)")
            .bind(id).bind("Test Customer").bind("9000000000").bind(balance).bind(now_iso()).bind(DEVICE_ID)
            .execute(&state.pool).await.expect("insert customer");
    }

    #[test]
    fn migrations_apply_with_pragmas_and_version_cap() {
        run(async {
            let state = init_db(&temp_db("mig")).await.expect("init_db");
            assert_eq!(MAX_MIGRATION_VERSION, 1);
            let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert_eq!(fk, 1);
            let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert!(jm.eq_ignore_ascii_case("wal"), "journal_mode={jm}");
            let version: i64 = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert!(version <= MAX_MIGRATION_VERSION);
            assert_eq!(version, 1);
            let tables: Vec<String> = sqlx::query_scalar("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name != '_sqlx_migrations' ORDER BY name")
                .fetch_all(&state.pool).await.unwrap();
            assert_eq!(
                tables,
                vec![
                    "cart_items",
                    "customers",
                    "held_bills",
                    "invoice_items",
                    "invoices",
                    "khata_ledger",
                    "products",
                    "stock_ledger"
                ]
            );
            cleanup(&state).await;
        });
    }

    #[test]
    fn all_19_core_handlers_smoke() {
        run(async {
            let state = init_db(&temp_db("smoke")).await.expect("init_db");
            // products: add/list/get/update/stock_in
            let p = add_ok(&state, "SMOKE-1", 1000, 1200, 10.0).await;
            let adj: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM stock_ledger WHERE product_id=? AND kind='adjustment' AND delta_qty=10.0")
                .bind(&p.id).fetch_one(&state.pool).await.unwrap();
            assert_eq!(adj, 1);
            assert_eq!(unwrap(product_list_core(&state).await).len(), 1);
            assert_eq!(
                unwrap(product_get_core(&state, p.id.clone()).await).map(|x| x.id),
                Some(p.id.clone())
            );
            assert!(unwrap(product_get_core(&state, "missing".into()).await).is_none());
            let upd = unwrap(
                product_update_core(
                    &state,
                    p.id.clone(),
                    ProductPatch {
                        unit_price_paise: Some(900),
                        ..Default::default()
                    },
                )
                .await,
            );
            assert_eq!(upd.unit_price_paise, 900);
            let stocked = unwrap(stock_in_core(&state, p.id.clone(), 5.0).await);
            assert_eq!(stocked.stock_qty, 15.0);
            let purch: i64 = sqlx::query_scalar(
                "SELECT COUNT(*) FROM stock_ledger WHERE product_id=? AND kind='purchase'",
            )
            .bind(&p.id)
            .fetch_one(&state.pool)
            .await
            .unwrap();
            assert_eq!(purch, 1);
            // customers + khata
            insert_customer(&state, "cust-1", 0).await;
            assert_eq!(unwrap(customer_list_core(&state).await).len(), 1);
            let pay = unwrap(
                payment_record_core(&state, "cust-1".into(), 500, Some("seed".into())).await,
            );
            assert_eq!(pay.kind, KhataKind::Payment);
            assert_eq!(
                unwrap(khata_list_core(&state, "cust-1".into()).await).len(),
                1
            );
            // cart: add/list/update/remove/clear
            let p2 = add_ok(&state, "SMOKE-2", 2000, 0, 20.0).await;
            let cart = unwrap(cart_add_core(&state, p.id.clone(), 2.0).await);
            assert_eq!(cart.len(), 1);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            assert_eq!(
                unwrap(cart_update_core(&state, p.id.clone(), 3.0).await)[0].qty,
                3.0
            );
            unwrap(cart_add_core(&state, p2.id.clone(), 1.0).await);
            let cart = unwrap(cart_remove_core(&state, p2.id.clone()).await);
            assert_eq!(cart.len(), 1);
            // held: hold/list/recall/hold/delete
            let held = unwrap(held_bill_hold_core(&state, "Table 1".into(), None).await);
            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 1);
            assert!(unwrap(cart_list_core(&state).await).is_empty());
            let recalled = unwrap(held_bill_recall_core(&state, held.id.clone()).await);
            assert_eq!(recalled.items.len(), 1);
            assert_eq!(unwrap(cart_list_core(&state).await)[0].qty, 3.0);
            let held2 = unwrap(held_bill_hold_core(&state, "Table 2".into(), None).await);
            unwrap(held_bill_delete_core(&state, held2.id.clone()).await);
            assert!(unwrap(held_bill_list_core(&state).await).is_empty());
            // checkout + insights + clearCart
            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
            unwrap(cart_clear_core(&state).await);
            assert!(unwrap(cart_list_core(&state).await).is_empty());
            unwrap(cart_add_core(&state, p.id.clone(), 2.0).await);
            let inv = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        customer_id: None,
                    },
                )
                .await,
            );
            assert_eq!(inv.items.len(), 1);
            assert_eq!(unwrap(insights_list_core(&state).await).len(), 2);
            cleanup(&state).await;
        });
    }

    #[test]
    fn checkout_rollback_preserves_cart_and_writes_no_invoice() {
        run(async {
            let state = init_db(&temp_db("rollback")).await.expect("init_db");
            let p = add_ok(&state, "ROLL-1", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, p.id.clone(), 2.0).await);
            let bad = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "credit_khata".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    customer_id: Some("ghost".into()),
                },
            )
            .await;
            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            let sales: i64 =
                sqlx::query_scalar("SELECT COUNT(*) FROM stock_ledger WHERE kind='sale'")
                    .fetch_one(&state.pool)
                    .await
                    .unwrap();
            assert_eq!(sales, 0);
            let bad2 = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: Some(-1),
                    round_off_paise: None,
                    customer_id: None,
                },
            )
            .await;
            assert_eq!(errcode(&bad2), PosApiErrorCode::InvalidAmount);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            cleanup(&state).await;
        });
    }

    #[test]
    fn checkout_unknown_customer_rejected_any_mode() {
        run(async {
            let state = init_db(&temp_db("unknown-cust")).await.expect("init_db");
            let p = add_ok(&state, "UNK-1", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, p.id.clone(), 2.0).await);
            let bad = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    customer_id: Some("ghost".into()),
                },
            )
            .await;
            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            let bad2 = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "upi".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    customer_id: Some("ghost2".into()),
                },
            )
            .await;
            assert_eq!(errcode(&bad2), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            cleanup(&state).await;
        });
    }

    #[test]
    fn boundary_error_codes() {
        run(async {
            let state = init_db(&temp_db("bounds")).await.expect("init_db");
            let pcs = add_ok(&state, "BND-PCS", 1000, 0, 100.0).await;
            // qty: zero/negative/NaN/infinite/fractional-pcs -> invalid_qty; fractional kg ok
            for q in [0.0, -1.0, f64::NAN, f64::INFINITY, 1.5] {
                assert_eq!(
                    errcode(&stock_in_core(&state, pcs.id.clone(), q).await),
                    PosApiErrorCode::InvalidQty,
                    "qty={q}"
                );
                assert_eq!(
                    errcode(&cart_add_core(&state, pcs.id.clone(), q).await),
                    PosApiErrorCode::InvalidQty,
                    "qty={q}"
                );
            }
            let mut kg = new_product("BND-KG", 1000, 0, 100.0);
            kg.unit = Unit::Kg;
            let kg = unwrap(product_add_core(&state, kg).await);
            unwrap(cart_add_core(&state, kg.id.clone(), 2.5).await);
            unwrap(cart_clear_core(&state).await);
            // amount / price / gst / update validation
            assert_eq!(
                errcode(&payment_record_core(&state, "nobody".into(), 0, None).await),
                PosApiErrorCode::InvalidAmount
            );
            assert_eq!(
                errcode(&payment_record_core(&state, "nobody".into(), -5, None).await),
                PosApiErrorCode::InvalidAmount
            );
            let mut over = new_product("BND-OVER", 2000, 0, 1.0);
            over.mrp_paise = 1000;
            assert_eq!(
                errcode(&product_add_core(&state, over).await),
                PosApiErrorCode::InvalidAmount
            );
            assert_eq!(
                errcode(&product_add_core(&state, new_product("BND-GST", 1000, 999, 1.0)).await),
                PosApiErrorCode::InvalidGstRate
            );
            assert_eq!(
                errcode(
                    &product_update_core(
                        &state,
                        pcs.id.clone(),
                        ProductPatch {
                            unit_price_paise: Some(99999),
                            ..Default::default()
                        }
                    )
                    .await
                ),
                PosApiErrorCode::InvalidAmount
            );
            assert_eq!(
                errcode(
                    &product_update_core(
                        &state,
                        pcs.id.clone(),
                        ProductPatch {
                            gst_rate_bps: Some(777),
                            ..Default::default()
                        }
                    )
                    .await
                ),
                PosApiErrorCode::InvalidGstRate
            );
            assert_eq!(
                errcode(
                    &product_update_core(
                        &state,
                        pcs.id.clone(),
                        ProductPatch {
                            cost_paise: Some(-1),
                            ..Default::default()
                        }
                    )
                    .await
                ),
                PosApiErrorCode::InvalidAmount
            );
            // not_found family
            assert_eq!(
                errcode(&stock_in_core(&state, "nope".into(), 1.0).await),
                PosApiErrorCode::NotFound
            );
            assert_eq!(
                errcode(&product_update_core(&state, "nope".into(), ProductPatch::default()).await),
                PosApiErrorCode::NotFound
            );
            assert_eq!(
                errcode(&payment_record_core(&state, "nope".into(), 100, None).await),
                PosApiErrorCode::NotFound
            );
            assert_eq!(
                errcode(&khata_list_core(&state, "nope".into()).await),
                PosApiErrorCode::NotFound
            );
            assert_eq!(
                errcode(&held_bill_recall_core(&state, "nope".into()).await),
                PosApiErrorCode::NotFound
            );
            assert_eq!(
                errcode(&held_bill_delete_core(&state, "nope".into()).await),
                PosApiErrorCode::NotFound
            );
            assert_eq!(
                errcode(&cart_remove_core(&state, pcs.id.clone()).await),
                PosApiErrorCode::NotFound
            );
            // empty_cart checkout + hold; invalid payment mode; customer_required
            assert_eq!(
                errcode(
                    &checkout_core(
                        &state,
                        CheckoutInput {
                            payment_mode: "cash".into(),
                            discount_paise: None,
                            round_off_paise: None,
                            customer_id: None
                        }
                    )
                    .await
                ),
                PosApiErrorCode::EmptyCart
            );
            assert_eq!(
                errcode(&held_bill_hold_core(&state, "x".into(), None).await),
                PosApiErrorCode::EmptyCart
            );
            unwrap(cart_add_core(&state, pcs.id.clone(), 1.0).await);
            assert_eq!(
                errcode(
                    &checkout_core(
                        &state,
                        CheckoutInput {
                            payment_mode: "card".into(),
                            discount_paise: None,
                            round_off_paise: None,
                            customer_id: None
                        }
                    )
                    .await
                ),
                PosApiErrorCode::InvalidPaymentMode
            );
            assert_eq!(
                errcode(
                    &checkout_core(
                        &state,
                        CheckoutInput {
                            payment_mode: "credit_khata".into(),
                            discount_paise: None,
                            round_off_paise: None,
                            customer_id: None
                        }
                    )
                    .await
                ),
                PosApiErrorCode::CustomerRequired
            );
            cleanup(&state).await;
        });
    }

    #[test]
    fn capacity_caps() {
        run(async {
            // held bills cap = 3
            let state = init_db(&temp_db("capheld")).await.expect("init_db");
            let p = add_ok(&state, "CAP-H", 100, 0, 1000.0).await;
            insert_customer(&state, "cap-cust", 0).await;
            for i in 0..3 {
                unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
                unwrap(held_bill_hold_core(&state, format!("H{i}"), None).await);
            }
            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
            assert_eq!(
                errcode(&held_bill_hold_core(&state, "H4".into(), None).await),
                PosApiErrorCode::MaxHeldBills
            );
            assert_eq!(
                errcode(&held_bill_hold_core(&state, "Hx".into(), Some("ghost".into())).await),
                PosApiErrorCode::NotFound
            );
            cleanup(&state).await;

            // cart cap = 200 (seed 201 products directly, then drive cart_add)
            let state = init_db(&temp_db("capcart")).await.expect("init_db");
            {
                let mut tx = state.pool.begin().await.unwrap();
                for i in 0..201 {
                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
                        .bind(format!("cap-{i}")).bind(format!("Cap {i}")).bind(format!("CAP-{i}"))
                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
                }
                tx.commit().await.unwrap();
            }
            for i in 0..200 {
                unwrap(cart_add_core(&state, format!("cap-{i}"), 1.0).await);
            }
            assert_eq!(
                errcode(&cart_add_core(&state, "cap-200".into(), 1.0).await),
                PosApiErrorCode::MaxCartItems
            );
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 200);
            // At cap, incrementing an EXISTING line is allowed (not a new distinct line).
            let cart = unwrap(cart_add_core(&state, "cap-0".into(), 1.0).await);
            assert_eq!(cart.len(), 200);
            assert_eq!(
                cart.iter().find(|i| i.product_id == "cap-0").unwrap().qty,
                2.0
            );
            cleanup(&state).await;

            // products cap = 10000 (seed 9999 directly, addProduct reaches cap)
            let state = init_db(&temp_db("capprod")).await.expect("init_db");
            {
                let mut tx = state.pool.begin().await.unwrap();
                for i in 0..9999 {
                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 1, 0, 50, ?, ?)")
                        .bind(format!("seed-{i}")).bind(format!("Seed {i}")).bind(format!("SEED-{i}"))
                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
                }
                tx.commit().await.unwrap();
            }
            unwrap(product_add_core(&state, new_product("CAP-10000", 100, 0, 1.0)).await);
            assert_eq!(
                errcode(&product_add_core(&state, new_product("CAP-10001", 100, 0, 1.0)).await),
                PosApiErrorCode::MaxProducts
            );
            cleanup(&state).await;
        });
    }

    #[test]
    fn gst_parity_credit_only_charge_and_stock_ledger() {
        run(async {
            let state = init_db(&temp_db("parity")).await.expect("init_db");
            insert_customer(&state, "par-cust", 0).await;
            let a = add_ok(&state, "PAR-A", 10000, 1200, 100.0).await;
            let b = add_ok(&state, "PAR-B", 5555, 2800, 100.0).await;
            let mut cnp = new_product("PAR-C", 4200, 500, 100.0);
            cnp.unit = Unit::Kg;
            let c = unwrap(product_add_core(&state, cnp).await);
            unwrap(cart_add_core(&state, a.id.clone(), 2.0).await);
            unwrap(cart_add_core(&state, b.id.clone(), 3.0).await);
            unwrap(cart_add_core(&state, c.id.clone(), 2.5).await);
            // gross: 20000 + 16665 + 10500 = 47165; gst: 2143 + 3645 + 500 = 6288
            let inv = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: Some(1165),
                        round_off_paise: Some(-100),
                        customer_id: Some("par-cust".into()),
                    },
                )
                .await,
            );
            assert_eq!(inv.subtotal_paise, 47165);
            assert_eq!(inv.gst_paise, 6288);
            assert_eq!(inv.cgst_paise, 3144);
            assert_eq!(inv.sgst_paise, 3144);
            assert_eq!(inv.cgst_paise + inv.sgst_paise, inv.gst_paise);
            assert_eq!(inv.total_paise, 47165 - 1165 - 100);
            // Cash never charges khata, even with customer_id present.
            let khata = unwrap(khata_list_core(&state, "par-cust".into()).await);
            assert!(khata.is_empty());
            let cust = unwrap(customer_list_core(&state).await);
            assert_eq!(cust[0].credit_balance_paise, 0);
            // Stock decremented; sale ledger refs invoice.
            let a_now = unwrap(product_get_core(&state, a.id.clone()).await).unwrap();
            assert_eq!(a_now.stock_qty, 98.0);
            let sales: i64 = sqlx::query_scalar(
                "SELECT COUNT(*) FROM stock_ledger WHERE kind='sale' AND ref_id=?",
            )
            .bind(&inv.id)
            .fetch_one(&state.pool)
            .await
            .unwrap();
            assert_eq!(sales, 3);
            // Credit checkout charges khata exactly total.
            unwrap(cart_add_core(&state, a.id.clone(), 1.0).await);
            let inv2 = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "credit_khata".into(),
                        discount_paise: None,
                        round_off_paise: Some(0),
                        customer_id: Some("par-cust".into()),
                    },
                )
                .await,
            );
            // Tax-inclusive: total = gross subtotal (10000); GST 1071 is the extracted part.
            assert_eq!(inv2.gst_paise, 1071);
            assert_eq!(inv2.total_paise, 10000);
            let khata = unwrap(khata_list_core(&state, "par-cust".into()).await);
            assert_eq!(khata.len(), 1);
            assert_eq!(khata[0].kind, KhataKind::Charge);
            assert_eq!(khata[0].amount_paise, 10000);
            let cust = unwrap(customer_list_core(&state).await);
            assert_eq!(cust[0].credit_balance_paise, 10000);
            cleanup(&state).await;
        });
    }

    #[test]
    fn insights_days_left_none_some_and_clamped_zero() {
        run(async {
            let state = init_db(&temp_db("insights")).await.expect("init_db");
            let p = add_ok(&state, "INS-1", 1000, 0, 60.0).await;
            let ins = unwrap(insights_list_core(&state).await);
            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
            assert_eq!(row.days_left, None);
            assert_eq!(row.revenue_paise, 0);
            // Sell 30 today: velocity 30/30 = 1/day, stock 30 left => 30 days.
            unwrap(cart_add_core(&state, p.id.clone(), 30.0).await);
            unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        customer_id: None,
                    },
                )
                .await,
            );
            let ins = unwrap(insights_list_core(&state).await);
            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
            assert_eq!(row.revenue_paise, 30_000);
            assert_eq!(row.gross_margin_paise, 30_000 - 15_000);
            assert_eq!(row.days_left, Some(30.0));
            assert!(row.last_sold_at.is_some());
            // Oversell past zero: daysLeft clamps to Some(0.0), never negative/None.
            unwrap(cart_add_core(&state, p.id.clone(), 40.0).await);
            unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        customer_id: None,
                    },
                )
                .await,
            );
            let ins = unwrap(insights_list_core(&state).await);
            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
            assert_eq!(row.days_left, Some(0.0));
            cleanup(&state).await;
        });
    }

    #[test]
    fn backup_vacuum_into_and_restore_integrity() {
        run(async {
            let state = init_db(&temp_db("backup")).await.expect("init_db");
            add_ok(&state, "BKP-1", 1000, 0, 5.0).await;
            let dest = temp_db("backup-dest");
            backup_database(&state, dest.to_str().unwrap())
                .await
                .expect("backup ok");
            assert!(dest.exists());
            // Invalid destinations are typed errors, never raw copy/assert.
            assert!(backup_database(&state, "").await.is_err());
            assert!(
                backup_database(&state, state.db_path.to_str().unwrap())
                    .await
                    .is_err()
            );
            assert!(
                backup_database(&state, "/nonexistent-dir-xyz/bkp.db")
                    .await
                    .is_err()
            );
            // Restore integrity against the bundled SQLite version.
            let restored = init_db(&dest).await.expect("open backup");
            let integrity: String = sqlx::query_scalar("PRAGMA integrity_check")
                .fetch_one(&restored.pool)
                .await
                .unwrap();
            assert_eq!(integrity, "ok");
            let version: String = sqlx::query_scalar("SELECT sqlite_version()")
                .fetch_one(&restored.pool)
                .await
                .unwrap();
            assert!(!version.is_empty());
            assert_eq!(unwrap(product_list_core(&restored).await).len(), 1);
            cleanup(&restored).await;
            let _ = std::fs::remove_file(&dest);
            cleanup(&state).await;
        });
    }

    #[test]
    fn in_memory_init_no_wal_panic_and_fk_on_every_connection() {
        run(async {
            // :memory: must not panic on the WAL assert (journal stays "memory").
            let mem = init_db(Path::new(":memory:")).await.expect("init :memory:");
            let p = unwrap(product_add_core(&mem, new_product("MEM-1", 100, 0, 5.0)).await);
            assert_eq!(unwrap(product_list_core(&mem).await).len(), 1);
            {
                let mut conn = mem.pool.acquire().await.unwrap();
                let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
                    .fetch_one(&mut *conn)
                    .await
                    .unwrap();
                assert_eq!(fk, 1);
                // Exact locked invariant: in-memory journal is "memory" only (never WAL).
                let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
                    .fetch_one(&mut *conn)
                    .await
                    .unwrap();
                assert_eq!(jm, "memory");
            }
            assert_eq!(
                unwrap(product_get_core(&mem, p.id.clone()).await).map(|x| x.id),
                Some(p.id.clone())
            );
            // File-backed: two simultaneously-acquired pooled connections both have FK ON.
            let state = init_db(&temp_db("fkpool")).await.expect("init file db");
            let mut c1 = state.pool.acquire().await.unwrap();
            let mut c2 = state.pool.acquire().await.unwrap();
            for c in [&mut *c1, &mut *c2] {
                let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
                    .fetch_one(&mut *c)
                    .await
                    .unwrap();
                assert_eq!(fk, 1);
            }
            // Release both pooled connections before pool.close() in cleanup,
            // otherwise close() waits forever for the held guards.
            drop(c1);
            drop(c2);
            cleanup(&state).await;
        });
    }

    #[test]
    fn cart_held_state_transitions_and_not_found_prechecks() {
        run(async {
            let state = init_db(&temp_db("transitions")).await.expect("init_db");
            let a = add_ok(&state, "TR-A", 1000, 0, 100.0).await;
            let b = add_ok(&state, "TR-B", 2000, 0, 100.0).await;
            // cart_add on existing line increments (does not replace).
            unwrap(cart_add_core(&state, a.id.clone(), 1.0).await);
            let cart = unwrap(cart_add_core(&state, a.id.clone(), 2.0).await);
            assert_eq!(cart.len(), 1);
            assert_eq!(cart[0].qty, 3.0);
            // holdBill clears the active cart.
            let held = unwrap(held_bill_hold_core(&state, "T1".into(), None).await);
            assert!(unwrap(cart_list_core(&state).await).is_empty());
            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 1);
            // recallHeldBill REPLACES the active cart (does not merge) and deletes the held row.
            unwrap(cart_add_core(&state, b.id.clone(), 7.0).await);
            let recalled = unwrap(held_bill_recall_core(&state, held.id.clone()).await);
            assert_eq!(recalled.items.len(), 1);
            let cart = unwrap(cart_list_core(&state).await);
            assert_eq!(cart.len(), 1);
            assert_eq!(cart[0].product_id, a.id);
            assert_eq!(cart[0].qty, 3.0);
            assert!(unwrap(held_bill_list_core(&state).await).is_empty());
            assert_eq!(
                errcode(&held_bill_recall_core(&state, held.id.clone()).await),
                PosApiErrorCode::NotFound
            );
            // not_found pre-checks (typed errors, never raw FK failures) before FK-constrained writes.
            assert_eq!(
                errcode(&cart_add_core(&state, "ghost".into(), 1.0).await),
                PosApiErrorCode::NotFound
            );
            assert_eq!(
                errcode(&cart_update_core(&state, "ghost".into(), 1.0).await),
                PosApiErrorCode::NotFound
            );
            assert_eq!(
                errcode(&stock_in_core(&state, "ghost".into(), 1.0).await),
                PosApiErrorCode::NotFound
            );
            assert_eq!(
                errcode(&payment_record_core(&state, "ghost".into(), 100, None).await),
                PosApiErrorCode::NotFound
            );
            cleanup(&state).await;
        });
    }

    #[test]
    fn line_gross_rounds_half_away_from_zero() {
        run(async {
            let state = init_db(&temp_db("rounding")).await.expect("init_db");
            let mut np = new_product("RND-1", 5, 0, 100.0);
            np.unit = Unit::Kg;
            let p = unwrap(product_add_core(&state, np).await);
            unwrap(cart_add_core(&state, p.id.clone(), 0.5).await);
            let inv = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        customer_id: None,
                    },
                )
                .await,
            );
            // round(5 * 0.5) = round(2.5) = 3 (AwayFromZero / JS Math.round), not banker's 2.
            assert_eq!(inv.subtotal_paise, 3);
            assert_eq!(inv.total_paise, 3);
            cleanup(&state).await;
        });
    }

    #[test]
    fn format_iso_known_epochs() {
        // civil_from_days must reproduce exact UTC calendar dates.
        assert_eq!(format_iso(0), "1970-01-01T00:00:00Z");
        assert_eq!(format_iso(3_661), "1970-01-01T01:01:01Z");
        assert_eq!(format_iso(-86_400), "1969-12-31T00:00:00Z");
        // Leap days, including the 2000 leap year and non-leap 1900.
        assert_eq!(format_iso(951_782_400), "2000-02-29T00:00:00Z");
        assert_eq!(format_iso(951_868_800), "2000-03-01T00:00:00Z");
        assert_eq!(format_iso(1_709_164_800), "2024-02-29T00:00:00Z");
        assert_eq!(format_iso(-2_203_891_200), "1900-03-01T00:00:00Z");
        assert_eq!(format_iso(1_767_225_600), "2026-01-01T00:00:00Z");
        // A date deep in a later century catches era/yoe boundary drift
        // (2100 is a non-leap century year).
        assert_eq!(format_iso(4_107_542_400), "2100-03-01T00:00:00Z");
    }

    #[test]
    fn product_add_rolls_back_product_when_ledger_fails() {
        run(async {
            let state = init_db(&temp_db("rb-add")).await.expect("init_db");
            // Force the paired ledger write to fail after the product INSERT.
            sqlx::query("DROP TABLE stock_ledger")
                .execute(&state.pool)
                .await
                .unwrap();
            let bad = product_add_core(&state, new_product("RB-ADD", 1000, 0, 5.0)).await;
            assert!(!bad.ok, "product_add must surface the ledger failure");
            let count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products")
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert_eq!(count, 0, "product row must roll back with the ledger");
            cleanup(&state).await;
        });
    }

    #[test]
    fn stock_in_rolls_back_when_ledger_fails() {
        run(async {
            let state = init_db(&temp_db("rb-stock")).await.expect("init_db");
            let p = add_ok(&state, "RB-STK", 1000, 0, 5.0).await;
            sqlx::query("DROP TABLE stock_ledger")
                .execute(&state.pool)
                .await
                .unwrap();
            let bad = stock_in_core(&state, p.id.clone(), 3.0).await;
            assert!(!bad.ok, "stock_in must surface the ledger failure");
            let stock: f64 = sqlx::query_scalar("SELECT stock_qty FROM products WHERE id = ?")
                .bind(&p.id)
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert_eq!(
                stock, 5.0,
                "stock_qty must not change without a ledger entry"
            );
            cleanup(&state).await;
        });
    }

    #[test]
    fn line_gross_rejects_unrepresentable_values() {
        // 2.5 * 5 paise rounds half away from zero -> 13.
        assert_eq!(line_gross_paise(5, 2.5).unwrap(), 13);
        // f64::MAX is finite but not representable as rust_decimal::Decimal.
        assert_eq!(
            line_gross_paise(100, f64::MAX).unwrap_err().code,
            PosApiErrorCode::InvalidQty
        );
        // Huge but representable qty can overflow i64 paise -> InvalidAmount.
        let huge = line_gross_paise(i64::MAX, 4.0).unwrap_err();
        assert_eq!(huge.code, PosApiErrorCode::InvalidAmount);
    }

    #[test]
    fn checkout_rejects_unrepresentable_qty_and_amount_overflow() {
        run(async {
            // Unrepresentable cart qty -> typed InvalidQty, cart preserved.
            let state = init_db(&temp_db("ovf-qty")).await.expect("init_db");
            let mut np = new_product("OVF-KG", i64::MAX / 2, 0, 1.0);
            np.unit = Unit::Kg;
            np.mrp_paise = i64::MAX;
            let p = unwrap(product_add_core(&state, np).await);
            unwrap(cart_add_core(&state, p.id.clone(), 1e300).await);
            let bad = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    customer_id: None,
                },
            )
            .await;
            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidQty);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            cleanup(&state).await;

            // Subtotal accumulation overflow -> typed InvalidAmount, tx rolled back.
            let state = init_db(&temp_db("ovf-sub")).await.expect("init_db");
            let mut n1 = new_product("OVF-A", i64::MAX, 0, 1.0);
            n1.mrp_paise = i64::MAX;
            let a = unwrap(product_add_core(&state, n1).await);
            let mut n2 = new_product("OVF-B", i64::MAX, 0, 1.0);
            n2.mrp_paise = i64::MAX;
            let b = unwrap(product_add_core(&state, n2).await);
            unwrap(cart_add_core(&state, a.id.clone(), 1.0).await);
            unwrap(cart_add_core(&state, b.id.clone(), 1.0).await);
            let bad = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    customer_id: None,
                },
            )
            .await;
            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 2);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            cleanup(&state).await;
        });
    }

    #[test]
    fn ipc_serialization_shapes() {
        use serde::Serialize;
        fn keys<T: Serialize>(v: &T) -> Vec<String> {
            let val = serde_json::to_value(v).unwrap();
            let mut k: Vec<String> = val.as_object().unwrap().keys().cloned().collect();
            k.sort();
            k
        }
        fn wire<T: Serialize>(v: &T) -> String {
            serde_json::to_string(v).unwrap()
        }

        // ---- every enum variant, both directions ----
        let codes = [
            (PosApiErrorCode::InvalidQty, "invalid_qty"),
            (PosApiErrorCode::InvalidAmount, "invalid_amount"),
            (PosApiErrorCode::InvalidGstRate, "invalid_gst_rate"),
            (PosApiErrorCode::InvalidPaymentMode, "invalid_payment_mode"),
            (PosApiErrorCode::NotFound, "not_found"),
            (PosApiErrorCode::EmptyCart, "empty_cart"),
            (PosApiErrorCode::CustomerRequired, "customer_required"),
            (PosApiErrorCode::MaxCartItems, "max_cart_items"),
            (PosApiErrorCode::MaxHeldBills, "max_held_bills"),
            (PosApiErrorCode::MaxProducts, "max_products"),
            (PosApiErrorCode::NotImplemented, "not_implemented"),
        ];
        assert_eq!(codes.len(), 11);
        for (variant, expected) in &codes {
            assert_eq!(wire(variant), format!("\"{expected}\""), "code {expected}");
            assert_eq!(
                &serde_json::from_str::<PosApiErrorCode>(&wire(variant)).unwrap(),
                variant
            );
        }
        for (variant, expected) in [
            (Unit::Pcs, "pcs"),
            (Unit::Kg, "kg"),
            (Unit::G, "g"),
            (Unit::Ltr, "ltr"),
        ] {
            assert_eq!(wire(&variant), format!("\"{expected}\""));
            assert_eq!(
                serde_json::from_str::<Unit>(&wire(&variant)).unwrap(),
                variant
            );
        }
        for (variant, expected) in [
            (PaymentMode::Cash, "cash"),
            (PaymentMode::Upi, "upi"),
            (PaymentMode::CreditKhata, "credit_khata"),
        ] {
            assert_eq!(wire(&variant), format!("\"{expected}\""));
            assert_eq!(
                serde_json::from_str::<PaymentMode>(&wire(&variant)).unwrap(),
                variant
            );
        }
        for (variant, expected) in [
            (KhataKind::Charge, "charge"),
            (KhataKind::Payment, "payment"),
        ] {
            assert_eq!(wire(&variant), format!("\"{expected}\""));
            assert_eq!(
                serde_json::from_str::<KhataKind>(&wire(&variant)).unwrap(),
                variant
            );
        }

        // ---- PosApiError / PosResult shapes ----
        let e = PosApiError {
            code: PosApiErrorCode::InvalidQty,
            message: "bad".into(),
        };
        assert_eq!(keys(&e), vec!["code", "message"]);
        assert!(wire(&e).contains(r#""code":"invalid_qty""#));
        let ok_res = PosResult::ok(42i64);
        assert_eq!(keys(&ok_res), vec!["ok", "value"]);
        assert_eq!(wire(&ok_res), r#"{"ok":true,"value":42}"#);
        let err_res = PosResult::<()>::err(PosApiErrorCode::MaxProducts, "full");
        assert_eq!(keys(&err_res), vec!["error", "ok"]);
        assert!(wire(&err_res).contains(r#""code":"max_products""#));

        // ---- Product / NewProduct / ProductPatch ----
        let product = Product {
            id: "x".into(),
            name: "N".into(),
            sku: "S".into(),
            unit: Unit::Kg,
            unit_price_paise: 100,
            mrp_paise: 120,
            gst_rate_bps: 1200,
            stock_qty: 1.5,
            low_threshold: 0.5,
            cost_paise: 50,
        };
        assert_eq!(
            keys(&product),
            vec![
                "costPaise",
                "gstRateBps",
                "id",
                "lowThreshold",
                "mrpPaise",
                "name",
                "sku",
                "stockQty",
                "unit",
                "unitPricePaise"
            ]
        );
        let pv = serde_json::to_value(&product).unwrap();
        assert_eq!(pv["unit"], "kg");
        assert_eq!(pv["stockQty"], 1.5);
        let np: NewProduct = serde_json::from_str(r#"{"name":"N","sku":"S","unit":"ltr","unitPricePaise":100,"mrpPaise":120,"gstRateBps":500,"stockQty":2.5,"lowThreshold":0.5,"costPaise":50}"#).unwrap();
        assert_eq!(np.unit, Unit::Ltr);
        assert_eq!(
            keys(&np),
            vec![
                "costPaise",
                "gstRateBps",
                "lowThreshold",
                "mrpPaise",
                "name",
                "sku",
                "stockQty",
                "unit",
                "unitPricePaise"
            ]
        );
        let patch_all_none = ProductPatch::default();
        assert_eq!(keys(&patch_all_none).len(), 9);
        assert!(wire(&patch_all_none).contains(r#""unitPricePaise":null"#));
        let patch: ProductPatch =
            serde_json::from_str(r#"{"unitPricePaise":900,"name":"X"}"#).unwrap();
        assert_eq!(patch.unit_price_paise, Some(900));
        assert_eq!(patch.mrp_paise, None);
        assert_eq!(patch.unit, None);

        // ---- CartItem / HeldBill ----
        let item = CartItem {
            product_id: "p1".into(),
            qty: 2.5,
            unit_price_paise: 4200,
        };
        assert_eq!(keys(&item), vec!["productId", "qty", "unitPricePaise"]);
        let held_none = HeldBill {
            id: "h1".into(),
            label: "T1".into(),
            items: vec![item.clone()],
            created_at: "2026-01-01T00:00:00Z".into(),
            customer_id: None,
        };
        assert_eq!(keys(&held_none), vec!["createdAt", "id", "items", "label"]);
        let held_some = HeldBill {
            customer_id: Some("c1".into()),
            ..held_none.clone()
        };
        assert_eq!(
            keys(&held_some),
            vec!["createdAt", "customerId", "id", "items", "label"]
        );
        assert_eq!(
            serde_json::to_value(&held_some).unwrap()["items"][0]["productId"],
            "p1"
        );

        // ---- Customer / KhataEntry ----
        let cust = Customer {
            id: "c1".into(),
            name: "Asha".into(),
            phone: "98".into(),
            credit_balance_paise: -500,
        };
        assert_eq!(
            keys(&cust),
            vec!["creditBalancePaise", "id", "name", "phone"]
        );
        let khata = KhataEntry {
            id: "k1".into(),
            customer_id: "c1".into(),
            amount_paise: 700,
            kind: KhataKind::Charge,
            note: "n".into(),
            created_at: "2026-01-01T00:00:00Z".into(),
        };
        assert_eq!(
            keys(&khata),
            vec![
                "amountPaise",
                "createdAt",
                "customerId",
                "id",
                "kind",
                "note"
            ]
        );
        assert_eq!(serde_json::to_value(&khata).unwrap()["kind"], "charge");

        // ---- Invoice (with/without customerId) ----
        let inv_none = Invoice {
            id: "i1".into(),
            items: vec![item.clone()],
            subtotal_paise: 10500,
            gst_paise: 500,
            cgst_paise: 250,
            sgst_paise: 250,
            total_paise: 10500,
            round_off_paise: 0,
            discount_paise: 0,
            payment_mode: PaymentMode::Cash,
            customer_id: None,
            created_at: "2026-01-01T00:00:00Z".into(),
        };
        assert_eq!(
            keys(&inv_none),
            vec![
                "cgstPaise",
                "createdAt",
                "discountPaise",
                "gstPaise",
                "id",
                "items",
                "paymentMode",
                "roundOffPaise",
                "sgstPaise",
                "subtotalPaise",
                "totalPaise"
            ]
        );
        assert_eq!(
            serde_json::to_value(&inv_none).unwrap()["paymentMode"],
            "cash"
        );
        let inv_some = Invoice {
            payment_mode: PaymentMode::CreditKhata,
            customer_id: Some("c1".into()),
            ..inv_none.clone()
        };
        assert!(keys(&inv_some).contains(&"customerId".to_string()));
        assert_eq!(
            serde_json::to_value(&inv_some).unwrap()["paymentMode"],
            "credit_khata"
        );

        // ---- CheckoutInput wire (string payment_mode, Option defaults) ----
        let full: CheckoutInput = serde_json::from_str(r#"{"paymentMode":"credit_khata","discountPaise":5,"roundOffPaise":-3,"customerId":"c1"}"#).unwrap();
        assert_eq!(full.payment_mode, "credit_khata");
        assert_eq!(full.discount_paise, Some(5));
        assert_eq!(full.round_off_paise, Some(-3));
        assert_eq!(full.customer_id.as_deref(), Some("c1"));
        assert_eq!(
            keys(&full),
            vec![
                "customerId",
                "discountPaise",
                "paymentMode",
                "roundOffPaise"
            ]
        );
        let minimal: CheckoutInput = serde_json::from_str(r#"{"paymentMode":"cash"}"#).unwrap();
        assert_eq!(minimal.discount_paise, None);
        assert_eq!(minimal.round_off_paise, None);
        assert_eq!(minimal.customer_id, None);

        // ---- StockInsight (daysLeft null present, lastSoldAt skipped when None) ----
        let ins_none = StockInsight {
            product_id: "x".into(),
            revenue_paise: 0,
            gross_margin_paise: 0,
            days_left: None,
            last_sold_at: None,
        };
        assert_eq!(
            keys(&ins_none),
            vec!["daysLeft", "grossMarginPaise", "productId", "revenuePaise"]
        );
        assert_eq!(
            serde_json::to_value(&ins_none).unwrap()["daysLeft"],
            serde_json::Value::Null
        );
        let ins_some = StockInsight {
            days_left: Some(2.5),
            last_sold_at: Some("2026-01-01T00:00:00Z".into()),
            ..ins_none.clone()
        };
        assert_eq!(
            keys(&ins_some),
            vec![
                "daysLeft",
                "grossMarginPaise",
                "lastSoldAt",
                "productId",
                "revenuePaise"
            ]
        );
        assert_eq!(serde_json::to_value(&ins_some).unwrap()["daysLeft"], 2.5);
    }

    #[test]
    fn product_update_records_stock_ledger_delta_atomically() {
        run(async {
            let state = init_db(&temp_db("upd-ledger")).await.expect("init_db");
            let mut np = new_product("UPD-LED", 1000, 0, 10.0);
            np.unit = Unit::Kg;
            let p = unwrap(product_add_core(&state, np).await);

            // Non-stock update and zero-delta stock update must not insert extra ledger entries.
            unwrap(
                product_update_core(
                    &state,
                    p.id.clone(),
                    ProductPatch {
                        unit_price_paise: Some(900),
                        ..Default::default()
                    },
                )
                .await,
            );
            unwrap(
                product_update_core(
                    &state,
                    p.id.clone(),
                    ProductPatch {
                        stock_qty: Some(10.0),
                        ..Default::default()
                    },
                )
                .await,
            );
            let count: i64 = sqlx::query_scalar(
                "SELECT COUNT(*) FROM stock_ledger WHERE product_id = ?",
            )
            .bind(&p.id)
            .fetch_one(&state.pool)
            .await
            .unwrap();
            assert_eq!(count, 1);

            // Increasing stock records positive adjustment delta.
            let inc = unwrap(
                product_update_core(
                    &state,
                    p.id.clone(),
                    ProductPatch {
                        stock_qty: Some(17.5),
                        ..Default::default()
                    },
                )
                .await,
            );
            assert_eq!(inc.stock_qty, 17.5);
            let pos_delta: f64 = sqlx::query_scalar(
                "SELECT delta_qty FROM stock_ledger WHERE product_id = ? AND kind = 'adjustment' ORDER BY rowid DESC LIMIT 1",
            )
            .bind(&p.id)
            .fetch_one(&state.pool)
            .await
            .unwrap();
            assert_eq!(pos_delta, 7.5);

            // Decreasing stock records negative adjustment delta.
            let dec = unwrap(
                product_update_core(
                    &state,
                    p.id.clone(),
                    ProductPatch {
                        stock_qty: Some(12.0),
                        ..Default::default()
                    },
                )
                .await,
            );
            assert_eq!(dec.stock_qty, 12.0);
            let neg_delta: f64 = sqlx::query_scalar(
                "SELECT delta_qty FROM stock_ledger WHERE product_id = ? AND kind = 'adjustment' ORDER BY rowid DESC LIMIT 1",
            )
            .bind(&p.id)
            .fetch_one(&state.pool)
            .await
            .unwrap();
            assert_eq!(neg_delta, -5.5);

            // Ledger failure rolls back the product update atomically.
            sqlx::query("DROP TABLE stock_ledger")
                .execute(&state.pool)
                .await
                .unwrap();
            let bad = product_update_core(
                &state,
                p.id.clone(),
                ProductPatch {
                    name: Some("Should Roll Back".into()),
                    stock_qty: Some(99.0),
                    ..Default::default()
                },
            )
            .await;
            assert!(!bad.ok, "product_update must fail when ledger write fails");
            let current = unwrap(product_get_core(&state, p.id.clone()).await).unwrap();
            assert_eq!(current.stock_qty, 12.0);
            assert_eq!(current.name, "Item UPD-LED");
            cleanup(&state).await;
        });
    }

    #[test]
    fn insights_exact_arithmetic_beyond_f64_integer_range() {
        run(async {
            let state = init_db(&temp_db("ins-exact")).await.expect("init_db");

            // 3_002_399_751_580_331 * 3 = 9_007_199_254_740_993 = 2^53 + 1 (not exact in f64).
            // 3_002_399_751_580_329 * 3 = 9_007_199_254_740_987 (not exact in f64).
            let mut p1_np = new_product("EXACT-1", 3_002_399_751_580_331, 0, 100.0);
            p1_np.cost_paise = 3_002_399_751_580_329;
            let p1 = unwrap(product_add_core(&state, p1_np).await);
            unwrap(cart_add_core(&state, p1.id.clone(), 3.0).await);
            let inv1 = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        customer_id: None,
                    },
                )
                .await,
            );
            assert_eq!(inv1.subtotal_paise, 9_007_199_254_740_993);

            // Fractional qty with price > 2^53: 10_000_000_000_000_003 * 1.5 = 15_000_000_000_000_004.5 -> 15_000_000_000_000_005.
            let mut p2_np = new_product("EXACT-2", 10_000_000_000_000_003, 0, 100.0);
            p2_np.unit = Unit::Kg;
            p2_np.cost_paise = 10_000_000_000_000_001; // * 1.5 = 15_000_000_000_000_001.5 -> 15_000_000_000_000_002
            let p2 = unwrap(product_add_core(&state, p2_np).await);
            unwrap(cart_add_core(&state, p2.id.clone(), 1.5).await);
            unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        customer_id: None,
                    },
                )
                .await,
            );

            let ins = unwrap(insights_list_core(&state).await);
            let r1 = ins.iter().find(|i| i.product_id == p1.id).unwrap();
            assert_eq!(r1.revenue_paise, 9_007_199_254_740_993);
            assert_eq!(r1.gross_margin_paise, 6);

            let r2 = ins.iter().find(|i| i.product_id == p2.id).unwrap();
            assert_eq!(r2.revenue_paise, 15_000_000_000_000_005);
            assert_eq!(r2.gross_margin_paise, 3);

            // Checked addition overflow across multiple sales returns InvalidAmount.
            let mut p3_np = new_product("EXACT-OVF", i64::MAX, 0, 10.0);
            p3_np.cost_paise = 1;
            let p3 = unwrap(product_add_core(&state, p3_np).await);
            for _ in 0..2 {
                unwrap(cart_add_core(&state, p3.id.clone(), 1.0).await);
                unwrap(
                    checkout_core(
                        &state,
                        CheckoutInput {
                            payment_mode: "cash".into(),
                            discount_paise: None,
                            round_off_paise: None,
                            customer_id: None,
                        },
                    )
                    .await,
                );
            }
            assert_eq!(
                errcode(&insights_list_core(&state).await),
                PosApiErrorCode::InvalidAmount
            );
            cleanup(&state).await;
        });
    }

    #[test]
    fn stock_in_and_cart_add_reject_quantity_sum_overflow() {
        run(async {
            let state = init_db(&temp_db("qty-ovf")).await.expect("init_db");
            let mut np = new_product("OVF-SUM", 100, 0, 1e308);
            np.unit = Unit::Kg;
            let p = unwrap(product_add_core(&state, np).await);

            // stock_in overflow: 1e308 + 1e308 = inf -> InvalidQty, no ledger row, stock unchanged.
            assert_eq!(
                errcode(&stock_in_core(&state, p.id.clone(), 1e308).await),
                PosApiErrorCode::InvalidQty
            );
            let current = unwrap(product_get_core(&state, p.id.clone()).await).unwrap();
            assert_eq!(current.stock_qty, 1e308);
            let purchases: i64 = sqlx::query_scalar(
                "SELECT COUNT(*) FROM stock_ledger WHERE product_id = ? AND kind = 'purchase'",
            )
            .bind(&p.id)
            .fetch_one(&state.pool)
            .await
            .unwrap();
            assert_eq!(purchases, 0);

            // cart_add overflow: 1e308 + 1e308 = inf -> InvalidQty, cart qty unchanged.
            let cart = unwrap(cart_add_core(&state, p.id.clone(), 1e308).await);
            assert_eq!(cart[0].qty, 1e308);
            assert_eq!(
                errcode(&cart_add_core(&state, p.id.clone(), 1e308).await),
                PosApiErrorCode::InvalidQty
            );
            let cart_after = unwrap(cart_list_core(&state).await);
            assert_eq!(cart_after.len(), 1);
            assert_eq!(cart_after[0].qty, 1e308);
            cleanup(&state).await;
        });
    }

    #[test]
    fn held_bill_hold_rejects_serialization_failure_and_non_finite_qty() {
        struct FailingSerialize;
        impl serde::Serialize for FailingSerialize {
            fn serialize<S: serde::Serializer>(&self, _s: S) -> Result<S::Ok, S::Error> {
                Err(serde::ser::Error::custom("forced serialization failure"))
            }
        }
        let ser_err = serialize_held_items(&FailingSerialize).unwrap_err();
        assert_eq!(ser_err.code, PosApiErrorCode::InvalidAmount);

        run(async {
            let state = init_db(&temp_db("hold-ser")).await.expect("init_db");
            let mut np = new_product("HOLD-INF", 100, 0, 10.0);
            np.unit = Unit::Kg;
            let p = unwrap(product_add_core(&state, np).await);
            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
            // Simulate a corrupt non-finite qty already in cart_items (SQLite 1e999 -> +Inf).
            sqlx::query("UPDATE cart_items SET qty = 1e999 WHERE product_id = ?")
                .bind(&p.id)
                .execute(&state.pool)
                .await
                .unwrap();

            assert_eq!(
                errcode(&held_bill_hold_core(&state, "Bad".into(), None).await),
                PosApiErrorCode::InvalidQty
            );
            assert!(unwrap(held_bill_list_core(&state).await).is_empty());
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            cleanup(&state).await;
        });
    }

    #[test]
    fn capacity_checks_are_atomic() {
        run(async {
            use std::sync::Arc;
            // Concurrent cart_add for 210 distinct products: BEGIN IMMEDIATE
            // serializes check+insert, so exactly 200 succeed, 10 get max_cart_items.
            let state = Arc::new(init_db(&temp_db("capatomic")).await.expect("init_db"));
            {
                let mut tx = state.pool.begin().await.unwrap();
                for i in 0..210 {
                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
                        .bind(format!("cc-{i}")).bind(format!("CC {i}")).bind(format!("CC-{i}"))
                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
                }
                tx.commit().await.unwrap();
            }
            let mut handles = Vec::new();
            for i in 0..210 {
                let s = state.clone();
                handles.push(tauri::async_runtime::spawn(async move {
                    cart_add_core(&s, format!("cc-{i}"), 1.0).await
                }));
            }
            let (mut ok_count, mut capped) = (0, 0);
            for h in handles {
                let r = h.await.expect("spawn join");
                if r.ok { ok_count += 1; } else {
                    assert_eq!(errcode(&r), PosApiErrorCode::MaxCartItems);
                    capped += 1;
                }
            }
            assert_eq!(ok_count, 200);
            assert_eq!(capped, 10);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 200);
            cleanup(&state).await;

            // Concurrent held_bill_hold: pre-fill 2, then 4 racers (each adds its own
            // product first) — exactly one wins the last slot; held never exceeds 3.
            let state = Arc::new(init_db(&temp_db("capheldatomic")).await.expect("init_db"));
            let p = add_ok(&state, "CHA-0", 100, 0, 100.0).await;
            for i in 0..2 {
                unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
                unwrap(held_bill_hold_core(&state, format!("pre-{i}"), None).await);
            }
            {
                let mut tx = state.pool.begin().await.unwrap();
                for i in 0..4 {
                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
                        .bind(format!("ch-{i}")).bind(format!("CH {i}")).bind(format!("CH-{i}"))
                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
                }
                tx.commit().await.unwrap();
            }
            let mut handles = Vec::new();
            for i in 0..4 {
                let s = state.clone();
                handles.push(tauri::async_runtime::spawn(async move {
                    let _ = cart_add_core(&s, format!("ch-{i}"), 1.0).await;
                    held_bill_hold_core(&s, format!("race-{i}"), None).await
                }));
            }
            let mut wins = 0;
            for h in handles {
                let r = h.await.expect("spawn join");
                if r.ok { wins += 1; } else {
                    let code = errcode(&r);
                    assert!(code == PosApiErrorCode::MaxHeldBills || code == PosApiErrorCode::EmptyCart, "unexpected {code:?}");
                }
            }
            assert_eq!(wins, 1);
            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 3);
            cleanup(&state).await;
        });
    }

    #[test]
    fn checkout_precommit_error_paths() {
        run(async {
            // Product deleted after cart_add (via FK-off side pool): LEFT JOIN seam
            // yields typed not_found, cart preserved, no invoice written.
            let state = init_db(&temp_db("precommit-prod")).await.expect("init_db");
            let p = add_ok(&state, "PRE-1", 1000, 0, 0.0).await;
            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
            {
                let opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", state.db_path.display()))
                    .unwrap().foreign_keys(false);
                let pool2 = SqlitePool::connect_with(opts).await.unwrap();
                sqlx::query("DELETE FROM products WHERE id = ?").bind(&p.id).execute(&pool2).await.unwrap();
                pool2.close().await;
            }
            let bad = checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: None, round_off_paise: None, customer_id: None,
            }).await;
            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let n: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices").fetch_one(&state.pool).await.unwrap();
            assert_eq!(n, 0);
            cleanup(&state).await;

            // Customer deleted after cart_add: in-tx pre-check -> not_found, cart preserved.
            let state = init_db(&temp_db("precommit-cust")).await.expect("init_db");
            insert_customer(&state, "pre-cust", 0).await;
            let p = add_ok(&state, "PRE-2", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
            sqlx::query("DELETE FROM customers WHERE id = ?").bind("pre-cust").execute(&state.pool).await.unwrap();
            let bad = checkout_core(&state, CheckoutInput {
                payment_mode: "credit_khata".into(), discount_paise: None, round_off_paise: None,
                customer_id: Some("pre-cust".into()),
            }).await;
            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let n: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices").fetch_one(&state.pool).await.unwrap();
            assert_eq!(n, 0);
            cleanup(&state).await;
        });
    }
}
