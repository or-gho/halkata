use serde::{Deserialize, Serialize};
use sqlx::sqlite::{SqliteConnectOptions, SqliteJournalMode};
use sqlx::{Connection, FromRow, SqliteConnection, SqlitePool};
use std::path::{Path, PathBuf};
use std::str::FromStr;
use std::time::{SystemTime, UNIX_EPOCH};
use tauri::{Emitter, Manager};
use sha2::{Digest, Sha256};
use std::io::{Read as IoRead, Write as IoWrite};
use uuid::Uuid;
use base64::engine::general_purpose::URL_SAFE_NO_PAD;
use base64::Engine as _;
use ed25519_dalek::{Signature, Verifier, VerifyingKey};

pub mod b11_pure;
pub mod b13_pure;
pub mod escpos;
pub mod printer;

pub const MAX_HELD_BILLS: i64 = 3;
pub const MAX_CART_ITEMS: i64 = 200;
pub const MAX_PRODUCTS: i64 = 10000;
pub const MAX_CUSTOMERS: i64 = 10000;
pub const MAX_MIGRATION_VERSION: i64 = 12;
pub const LICENSE_GRACE_DAYS: i64 = 14;
pub const MAX_LICENSE_KEY_LEN: usize = 1024;
/// Compiled-in Ed25519 public key for offline license verification (b-10 D3).
pub const LICENSE_PUBLIC_KEY: [u8; 32] = [
    53, 194, 145, 66, 166, 189, 150, 54, 189, 45, 75, 178, 53, 185, 191, 223,
    19, 70, 149, 0, 213, 11, 71, 139, 190, 15, 138, 206, 182, 208, 15, 33,
];
pub const MAX_INVOICE_SEQ_PER_FY: i64 = 66924;
pub const IST_OFFSET_SECS: i64 = 19_800;
pub const MAX_SUPPLIER_QTY: f64 = 1_000_000.0;
pub const MAX_SUPPLIER_ITEMS: usize = 500;
pub const MAX_IDEMPOTENCY_KEY_LEN: usize = 128;
pub const MAX_BACKUP_ARCHIVE_BYTES: usize = 52_428_800;
pub const MAX_BACKUP_DECOMPRESSED_BYTES: usize = 134_217_728;
pub const MAX_BATCHES_PER_PRODUCT: i64 = 100;
pub const MAX_IMPORT_ROWS: usize = 1000;
pub const MAX_IMAGE_SIZE_BYTES: usize = 5_242_880;
pub const GST_RATES_BPS: [i64; 5] = [0, 500, 1200, 1800, 2800];
const DEVICE_ID: &str = "local-device";

#[derive(Clone)]
pub struct DbState {
    pub pool: std::sync::Arc<tokio::sync::RwLock<SqlitePool>>,
    pub db_path: PathBuf,
}

impl DbState {
    /// Owned snapshot of the current pool (clone is cheap). Restore swaps the
    /// pool under the write lock; readers blocked on `read()` then see the
    /// fresh pool, never a closed one.
    pub async fn pool_snapshot(&self) -> SqlitePool {
        self.pool.read().await.clone()
    }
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
    MaxCustomers,
    NotImplemented,
    PrinterNotConfigured,
    InsufficientDues,
    InsufficientStock,
    IdempotencyConflict,
    InvoiceSequenceExhausted,
    LicenseExpired,
    EntitlementRequired,
    ClockRollback,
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

// ---------- b-06 Supplier, Purchase Order & Debit Note types ----------

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum SupplierErrorCode {
    InvalidQty,
    InvalidAmount,
    InvalidGstRate,
    NotFound,
    InsufficientDues,
    InsufficientStock,
    IdempotencyConflict,
}

impl From<SupplierErrorCode> for PosApiErrorCode {
    fn from(code: SupplierErrorCode) -> Self {
        match code {
            SupplierErrorCode::InvalidQty => PosApiErrorCode::InvalidQty,
            SupplierErrorCode::InvalidAmount => PosApiErrorCode::InvalidAmount,
            SupplierErrorCode::InvalidGstRate => PosApiErrorCode::InvalidGstRate,
            SupplierErrorCode::NotFound => PosApiErrorCode::NotFound,
            SupplierErrorCode::InsufficientDues => PosApiErrorCode::InsufficientDues,
            SupplierErrorCode::InsufficientStock => PosApiErrorCode::InsufficientStock,
            SupplierErrorCode::IdempotencyConflict => PosApiErrorCode::IdempotencyConflict,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct Supplier {
    pub id: String,
    pub name: String,
    pub phone: Option<String>,
    pub gstin: Option<String>,
    pub credit_balance_paise: i64,
    pub credit_days: i64,
    pub updated_at: String,
    pub device_id: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewSupplier {
    pub name: String,
    #[serde(default)]
    pub phone: Option<String>,
    #[serde(default)]
    pub gstin: Option<String>,
    #[serde(default)]
    pub credit_days: Option<i64>,
    #[serde(default)]
    pub opening_due_paise: Option<i64>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct SupplierDuesEntry {
    pub id: String,
    pub supplier_id: String,
    pub amount_paise: i64,
    pub kind: String, // 'charge' | 'payment'
    pub note: String,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewPurchaseOrder {
    #[serde(default)]
    pub supplier_id: Option<String>,
    pub idempotency_key: Option<String>,
    #[serde(default)]
    pub credit_days: Option<i64>,
    pub items: Vec<NewPurchaseOrderItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewPurchaseOrderItem {
    pub product_id: String,
    pub batch_id: Option<String>,
    pub qty: f64,
    pub cost_price_paise: i64,
    pub gst_rate_bps: i64,
    #[serde(default)]
    pub case_qty: Option<f64>,
    #[serde(default)]
    pub pack_size: Option<f64>,
    #[serde(default)]
    pub discount_bps: Option<i64>,
    #[serde(default)]
    pub free_qty: Option<f64>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct PurchaseOrder {
    pub id: String,
    pub supplier_id: Option<String>,
    pub subtotal_paise: i64,
    pub gst_paise: i64,
    pub total_paise: i64,
    pub credit_days: Option<i64>,
    pub due_date: Option<String>,
    pub open_balance_paise: i64,
    pub idempotency_key: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewDebitNote {
    pub supplier_id: String,
    pub purchase_order_id: Option<String>,
    pub idempotency_key: Option<String>,
    pub items: Vec<NewDebitNoteItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewDebitNoteItem {
    pub product_id: String,
    pub batch_id: String,
    pub qty: f64,
    pub cost_price_paise: i64,
    pub gst_rate_bps: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct DebitNote {
    pub id: String,
    pub supplier_id: String,
    pub purchase_order_id: Option<String>,
    pub subtotal_paise: i64,
    pub gst_paise: i64,
    pub total_paise: i64,
    pub idempotency_key: Option<String>,
    pub created_at: String,
}

// ---------- b-11 supplier credit allocation types ----------

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct SupplierPaymentAllocationInput {
    pub po_id: String,
    pub amount_paise: i64,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct SupplierSettlementLine {
    pub po_id: String,
    pub open_balance_paise: i64,
    pub allocate_paise: i64,
    pub due_date: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct SupplierSettlementPreview {
    pub supplier_id: String,
    pub previous_due_paise: i64,
    pub paid_today_paise: i64,
    pub remaining_due_paise: i64,
    pub lines: Vec<SupplierSettlementLine>,
    pub allocated_bill_nos: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct SupplierPaymentAllocation {
    pub id: String,
    pub khata_entry_id: String,
    pub po_id: String,
    pub debit_note_id: Option<String>,
    pub amount_paise: i64,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct SupplierPaymentVoucher {
    pub entry: SupplierDuesEntry,
    pub supplier_name: String,
    pub previous_due_paise: i64,
    pub paid_today_paise: i64,
    pub remaining_due_paise: i64,
    pub allocated_bill_nos: Vec<String>,
    pub allocations: Vec<SupplierPaymentAllocation>,
    pub created_at: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct OverdueBucket {
    pub label: String,
    pub min_days: i64,
    pub max_days: Option<i64>,
    pub amount_paise: i64,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct SupplierCreditSummary {
    pub supplier_id: String,
    pub name: String,
    pub payables_due_paise: i64,
    pub overdue_over_90_paise: i64,
    pub due_date_missing_po_count: i64,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct SupplierCreditDashboard {
    pub payables_due_paise: i64,
    pub overdue_over_90_paise: i64,
    pub due_date_missing_po_count: i64,
    pub overdue_buckets: Vec<OverdueBucket>,
    pub suppliers: Vec<SupplierCreditSummary>,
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

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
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
    #[serde(default)]
    pub image_path: Option<String>,
    #[serde(default)]
    pub barcode: Option<String>,
    pub updated_at: String,
    pub device_id: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewProduct {
    pub name: String,
    #[serde(default)]
    pub sku: String,
    pub unit: Unit,
    pub unit_price_paise: i64,
    pub mrp_paise: i64,
    pub gst_rate_bps: i64,
    pub stock_qty: f64,
    pub low_threshold: f64,
    pub cost_paise: i64,
    #[serde(default)]
    pub barcode: Option<String>,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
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
    pub barcode: Option<String>,
    pub image_path: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct CartItem {
    pub product_id: String,
    pub qty: f64,
    pub unit_price_paise: i64,
    #[serde(default)]
    pub batch_id: Option<String>,
    #[serde(default)]
    pub cost_price_paise: Option<i64>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct InvoiceItem {
    pub product_id: String,
    pub qty: f64,
    pub unit_price_paise: i64,
    #[serde(default)]
    pub batch_id: Option<String>,
    #[serde(default)]
    pub cost_price_paise: Option<i64>,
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

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Customer {
    pub id: String,
    pub name: String,
    pub phone: String,
    pub credit_balance_paise: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewCustomer {
    pub name: String,
    #[serde(default)]
    pub phone: Option<String>,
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

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct Invoice {
    pub id: String,
    #[serde(default = "default_invoice_no")]
    pub invoice_no: String,
    pub items: Vec<InvoiceItem>,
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
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub invoice_type: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub buyer_gstin: Option<String>,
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
    pub round_off_mode: Option<String>, // "customer" | "shop" | "off"
    #[serde(default)]
    pub customer_id: Option<String>,
    #[serde(default)]
    pub invoice_type: Option<String>, // "B2C" | "B2B"
    #[serde(default)]
    pub buyer_gstin: Option<String>,
}

fn default_invoice_no() -> String {
    "INV-0001".to_string()
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct StoreSettings {
    pub id: String,
    pub shop_name: String,
    pub upi_id: Option<String>,
    pub phone: Option<String>,
    pub address: Option<String>,
    pub gstin: Option<String>,
    pub updated_at: String,
    #[serde(default = "default_invoice_prefix")]
    pub invoice_prefix: String,
    // Hardware (b-04)
    pub printer_type: String,      // "none" | "bluetooth" | "usb"
    pub printer_name: String,
    pub printer_address: String,
    pub paper_width_mm: i64,       // 58 or 80
    pub auto_print: bool,
    #[serde(default)]
    pub round_off_mode: String, // "customer" | "shop" | "off"
    #[serde(default)]
    pub google_email: Option<String>,
    #[serde(default)]
    pub google_refresh_token: Option<String>,
    #[serde(default)]
    pub google_client_id: Option<String>,
    #[serde(default)]
    pub last_drive_backup_at: Option<String>,
    #[serde(default)]
    pub last_drive_backup_size_bytes: Option<i64>,
    #[serde(default)]
    pub shop_logo_data_url: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewStoreSettings {
    pub shop_name: Option<String>,
    pub upi_id: Option<String>,
    pub phone: Option<String>,
    pub address: Option<String>,
    pub gstin: Option<String>,
    pub printer_type: Option<String>,
    pub printer_name: Option<String>,
    pub printer_address: Option<String>,
    pub paper_width_mm: Option<i64>,
    pub auto_print: Option<bool>,
    #[serde(default)]
    pub round_off_mode: Option<String>, // "customer" | "shop" | "off"
    #[serde(default)]
    pub google_email: Option<String>,
    #[serde(default)]
    pub google_refresh_token: Option<String>,
    #[serde(default)]
    pub google_client_id: Option<String>,
    #[serde(default)]
    pub clear_printer: Option<bool>, // clear printer settings to defaults
    #[serde(default)]
    pub clear_google_account: Option<bool>, // clear Google OAuth tokens
    #[serde(default)]
    pub invoice_prefix: Option<String>, // None = keep stored (partial merge, b-07b D4)
}

fn default_invoice_prefix() -> String {
    "INV".to_string()
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct BackupArtifact {
    pub path: String,
    pub file_name: String,
    pub size_bytes: u64,
    pub sha256: String,
    pub created_at: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct BackupPreview {
    pub valid: bool,
    pub magic_ok: bool,
    pub sha256_ok: bool,
    pub invoice_count: u32,
    pub product_count: u32,
    pub shop_name: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct RestoreResult {
    pub restored: bool,
    pub invoice_count: u32,
    pub product_count: u32,
    pub settings_restored: bool,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct ReportArtifact {
    pub path: String,
    pub file_name: String,
    pub mime_type: String,
    pub record_count: u32,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct GoogleDriveStatus {
    pub connected: bool,
    pub email: Option<String>,
    pub last_backup_at: Option<String>,
    pub last_backup_size_bytes: Option<i64>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct GoogleDriveBackupInfo {
    pub file_id: String,
    pub file_name: String,
    pub size_bytes: u64,
    pub created_at: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct BackupEnvelope {
    pub magic: String,
    pub schema_version: i64,
    pub shop_name: String,
    pub created_at: String,
    pub invoice_count: u32,
    pub product_count: u32,
    pub sha256: String,
    pub sqlite_gzip_b64: String,
}

// camelCase fields so the wire matches TS 1:1 (no mapper needed).
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PrinterInfo {
    pub id: String,
    pub name: String,
    pub r#type: PrinterDeviceType,
    pub address: String,
    pub paper_width: i64,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum PrinterDeviceType {
    Bluetooth,
    Usb,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PrintResult {
    pub success: bool,
    pub message: Option<String>,
}

// f64 fields -> PartialEq only
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct ProductBatch {
    pub id: String,
    pub product_id: String,
    pub batch_code: String,
    pub cost_price_paise: i64,
    pub mrp_paise: Option<i64>,
    pub selling_price_paise: Option<i64>,
    pub purchase_order_id: Option<String>,
    pub qty_received: f64,
    pub qty_remaining: f64,
    pub expiry_date: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct UpdateProductBatchInput {
    pub batch_id: String,
    #[serde(default)]
    pub cost_price_paise: Option<i64>,
    #[serde(default)]
    pub mrp_paise: Option<Option<i64>>,
    #[serde(default)]
    pub selling_price_paise: Option<Option<i64>>,
    #[serde(default)]
    pub expiry_date: Option<Option<String>>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct NewProductBatch {
    pub product_id: String,
    pub batch_code: String,
    pub cost_price_paise: i64,
    pub qty_received: f64,
    pub expiry_date: Option<String>,
}

// `PartialEq` only (no `Eq`): ScanVariantItem holds `stock_qty: f64`.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum ScanResolution {
    #[serde(rename_all = "camelCase")]
    Batch {
        product_id: String,
        product_name: String,
        sku: String,
        batch_id: String,
        batch_code: String,
    },
    #[serde(rename_all = "camelCase")]
    Product {
        product_id: String,
        product_name: String,
        sku: String,
        batch_id: Option<String>,
        batch_code: Option<String>,
    },
    #[serde(rename_all = "camelCase")]
    Variant {
        products: Vec<ScanVariantItem>,
    },
    #[serde(rename_all = "camelCase")]
    NotFound {
        code: String,
    },
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ScanVariantItem {
    pub product_id: String,
    pub product_name: String,
    pub sku: String,
    pub stock_qty: f64,
    pub unit_price_paise: i64,
    pub unit: String,
}

// f64 fields -> PartialEq only
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct ImportProduct {
    pub name: String,
    pub selling_price_rupees: f64,
    pub cost_price_rupees: f64,
    pub stock_qty: f64,
    pub unit: String,
    pub gst_rate_percent: i64,
    pub barcode: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct ImportRowResult {
    pub index: i64,
    pub valid: bool,
    pub product: Option<ImportProduct>,
    pub error: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct ImportResult {
    pub imported: i64,
    pub errors: Vec<ImportRowResult>,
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
    image_path: Option<String>,
    barcode: Option<String>,
    updated_at: String,
    device_id: String,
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
            image_path: r.image_path,
            barcode: r.barcode,
            updated_at: r.updated_at,
            device_id: r.device_id,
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
    batch_id: Option<String>,
    cost_price_paise: Option<i64>,
}

impl From<CartRow> for CartItem {
    fn from(r: CartRow) -> Self {
        Self {
            product_id: r.product_id,
            qty: r.qty,
            unit_price_paise: r.unit_price_paise,
            batch_id: r.batch_id,
            cost_price_paise: r.cost_price_paise,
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

// ---------- b-10 license key / lease (Ed25519 offline verification) ----------

const MSG_ENTITLEMENT_REQUIRED: &str =
    "No license key installed; visit the account manager for more info.";
const MSG_LICENSE_EXPIRED: &str =
    "Your key has expired; visit the account manager for more info.";
const MSG_CLOCK_ROLLBACK: &str = "Clock moved backward; license check blocked.";
const MSG_INVALID_SIGNATURE: &str = "Invalid license key signature.";
const MSG_INVALID_DATES: &str = "Invalid lease dates.";
const MSG_LICENSE_VALID: &str = "License key is valid.";

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct LicenseKeyInput {
    pub key: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct Lease {
    pub id: String,
    pub license_key: String,
    pub last_seen: String,
    pub expires_at: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct LeaseInput {
    pub license_key: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct LicenseCheckOutput {
    pub status: String,
    pub error_code: Option<String>,
    pub message: String,
}

#[derive(Debug, Deserialize)]
struct SignedLease {
    issued_at: String,
    expires_at: String,
    plan: String,
}

fn check_output(status: &str, error_code: Option<&str>, message: &str) -> LicenseCheckOutput {
    LicenseCheckOutput {
        status: status.to_string(),
        error_code: error_code.map(|s| s.to_string()),
        message: message.to_string(),
    }
}

fn invalid_amount_err(message: &str) -> PosApiError {
    PosApiError {
        code: PosApiErrorCode::InvalidAmount,
        message: message.to_string(),
    }
}

/// Ed25519 signature verification seam (injectable public key for tests).
pub fn verify_with_key(pub_key: &[u8; 32], msg: &[u8], sig: &[u8; 64]) -> bool {
    match VerifyingKey::from_bytes(pub_key) {
        Ok(vk) => {
            let signature = Signature::from_bytes(sig);
            vk.verify(msg, &signature).is_ok()
        }
        Err(_) => false,
    }
}

fn days_from_civil(y: i64, m: i64, d: i64) -> i64 {
    let y = if m <= 2 { y - 1 } else { y };
    let era = if y >= 0 { y } else { y - 399 } / 400;
    let yoe = y - era * 400;
    let mp = if m > 2 { m - 3 } else { m + 9 };
    let doy = (153 * mp + 2) / 5 + d - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    era * 146_097 + doe - 719_468
}

/// Strict ISO-8601 UTC parser (`YYYY-MM-DDTHH:MM:SSZ`) -> UTC epoch seconds.
fn parse_iso_utc(s: &str) -> Option<i64> {
    let b = s.as_bytes();
    if b.len() != 20 {
        return None;
    }
    if b[4] != b'-' || b[7] != b'-' || b[10] != b'T' || b[13] != b':' || b[16] != b':' || b[19] != b'Z' {
        return None;
    }
    let num = |r: std::ops::Range<usize>| -> Option<i64> {
        let part = &s[r];
        if !part.bytes().all(|c| c.is_ascii_digit()) {
            return None;
        }
        part.parse::<i64>().ok()
    };
    let y = num(0..4)?;
    let mo = num(5..7)?;
    let d = num(8..10)?;
    let h = num(11..13)?;
    let mi = num(14..16)?;
    let se = num(17..19)?;
    if !(1..=12).contains(&mo) || !(1..=31).contains(&d) || h > 23 || mi > 59 || se > 59 {
        return None;
    }
    let secs = days_from_civil(y, mo, d) * 86_400 + h * 3600 + mi * 60 + se;
    if format_iso(secs) == s { Some(secs) } else { None }
}

/// Decode `<b64url_json>.<b64url_sig>`, verify Ed25519 signature over the raw
/// JSON bytes, then parse and bound-check lease dates (D3, §4.2).
fn parse_license_key_with_key(
    key_text: &str,
    pub_key: &[u8; 32],
) -> Result<SignedLease, PosApiError> {
    if key_text.is_empty() || key_text.len() > MAX_LICENSE_KEY_LEN {
        return Err(invalid_amount_err(MSG_INVALID_SIGNATURE));
    }
    let Some((json_part, sig_part)) = key_text.split_once('.') else {
        return Err(invalid_amount_err(MSG_INVALID_SIGNATURE));
    };
    if json_part.is_empty() || sig_part.is_empty() || sig_part.contains('.') {
        return Err(invalid_amount_err(MSG_INVALID_SIGNATURE));
    }
    let json_bytes = URL_SAFE_NO_PAD
        .decode(json_part)
        .map_err(|_| invalid_amount_err(MSG_INVALID_SIGNATURE))?;
    let sig_bytes = URL_SAFE_NO_PAD
        .decode(sig_part)
        .map_err(|_| invalid_amount_err(MSG_INVALID_SIGNATURE))?;
    let sig_arr: [u8; 64] = sig_bytes
        .as_slice()
        .try_into()
        .map_err(|_| invalid_amount_err(MSG_INVALID_SIGNATURE))?;
    if !verify_with_key(pub_key, &json_bytes, &sig_arr) {
        return Err(invalid_amount_err(MSG_INVALID_SIGNATURE));
    }
    let lease: SignedLease = serde_json::from_slice(&json_bytes)
        .map_err(|_| invalid_amount_err(MSG_INVALID_SIGNATURE))?;
    let _ = &lease.plan;
    let issued = parse_iso_utc(&lease.issued_at)
        .ok_or_else(|| invalid_amount_err(MSG_INVALID_DATES))?;
    let expires = parse_iso_utc(&lease.expires_at)
        .ok_or_else(|| invalid_amount_err(MSG_INVALID_DATES))?;
    if expires <= issued || expires - issued > LICENSE_GRACE_DAYS * 86_400 {
        return Err(invalid_amount_err(MSG_INVALID_DATES));
    }
    Ok(lease)
}

/// 0-arg license check: reads stored `license_keys` + `leases`, enforces the
/// 14-day expiry and the monotonic last_seen clock-rollback guard.
async fn license_check_core(state: &DbState, now: i64) -> PosResult<LicenseCheckOutput> {
    let pool = state.pool_snapshot().await;
    let row = sqlx::query_as::<_, (String, Option<String>, Option<String>, String)>(
        "SELECT k.expires_at, \
                (SELECT l.last_seen FROM leases l WHERE l.license_key = k.key_text ORDER BY l.updated_at DESC, l.rowid DESC LIMIT 1), \
                (SELECT l.expires_at FROM leases l WHERE l.license_key = k.key_text ORDER BY l.updated_at DESC, l.rowid DESC LIMIT 1), \
                k.key_text \
         FROM license_keys k ORDER BY k.created_at DESC, k.rowid DESC LIMIT 1",
    )
    .fetch_optional(&pool)
    .await;
    let (key_expires_at, last_seen, lease_expires_at, _license_key) = match row {
        Ok(Some(r)) => r,
        Ok(None) => {
            return PosResult::ok(check_output(
                "missing",
                Some("ENTITLEMENT_REQUIRED"),
                MSG_ENTITLEMENT_REQUIRED,
            ));
        }
        Err(e) => return db_err(e),
    };
    let lease_key = _license_key;
    if let Some(ls) = last_seen.as_deref().and_then(parse_iso_utc) {
        if now < ls {
            return PosResult::ok(check_output(
                "clock_rollback",
                Some("CLOCK_ROLLBACK"),
                MSG_CLOCK_ROLLBACK,
            ));
        }
    }
    let expires_str = lease_expires_at.unwrap_or(key_expires_at);
    let expires_secs = parse_iso_utc(&expires_str).unwrap_or(i64::MIN);
    if now >= expires_secs {
        return PosResult::ok(check_output(
            "expired",
            Some("LICENSE_EXPIRED"),
            MSG_LICENSE_EXPIRED,
        ));
    }
    // Advance last_seen on forward progress; preserve the lease row identity.
    let now_s = format_iso(now);
    if last_seen.as_deref() != Some(now_s.as_str()) {
        let existing_id: Option<String> = match sqlx::query_scalar(
            "SELECT id FROM leases WHERE license_key = ? ORDER BY updated_at DESC, rowid DESC LIMIT 1",
        )
        .bind(&lease_key)
        .fetch_optional(&pool)
        .await
        {
            Ok(id) => id,
            Err(e) => return db_err(e),
        };
        if let Some(id) = existing_id {
            if let Err(e) = sqlx::query(
                "UPDATE leases SET last_seen = ?, expires_at = ?, updated_at = ? WHERE id = ?",
            )
            .bind(&now_s)
            .bind(&expires_str)
            .bind(&now_s)
            .bind(&id)
            .execute(&pool)
            .await
            {
                return db_err(e);
            }
        } else if let Err(e) = sqlx::query(
            "INSERT INTO leases (id, license_key, last_seen, expires_at, updated_at) VALUES (?, ?, ?, ?, ?)",
        )
        .bind(new_id())
        .bind(&lease_key)
        .bind(&now_s)
        .bind(&expires_str)
        .bind(&now_s)
        .execute(&pool)
        .await
        {
            return db_err(e);
        }
    }
    PosResult::ok(check_output("valid", None, MSG_LICENSE_VALID))
}

/// Verify a license key against an injected public key and atomically upsert
/// `license_keys` + the initial `leases` row. Tests inject a fixture key via
/// this seam; production uses `LICENSE_PUBLIC_KEY`.
async fn license_verify_core_with_key(
    state: &DbState,
    input: LicenseKeyInput,
    now: i64,
    pub_key: &[u8; 32],
) -> PosResult<LicenseCheckOutput> {
    let key_text = input.key.trim().to_string();
    let parsed = match parse_license_key_with_key(&key_text, pub_key) {
        Ok(p) => p,
        Err(e) => return from_err(e),
    };
    let expires_secs = parse_iso_utc(&parsed.expires_at).unwrap_or(i64::MIN);
    if now >= expires_secs {
        return PosResult::ok(check_output(
            "expired",
            Some("LICENSE_EXPIRED"),
            MSG_LICENSE_EXPIRED,
        ));
    }
    let now_s = format_iso(now);
    let signature = key_text
        .rsplit_once('.')
        .map(|(_, s)| s.to_string())
        .unwrap_or_default();
    let mut tx = match state.pool_snapshot().await.begin_with("BEGIN IMMEDIATE").await {
        Ok(t) => t,
        Err(e) => return tx_err(e),
    };
    let existing: Option<(String, String)> = match sqlx::query_as(
        "SELECT id, last_seen FROM leases WHERE license_key = ? ORDER BY updated_at DESC, rowid DESC LIMIT 1",
    )
    .bind(&key_text)
    .fetch_optional(&mut *tx)
    .await
    {
        Ok(r) => r,
        Err(e) => {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
    };
    let mut lease_existing_id: Option<String> = None;
    if let Some((id, ls)) = existing {
        if let Some(ls_secs) = parse_iso_utc(&ls) {
            if now < ls_secs {
                let _ = tx.rollback().await;
                return PosResult::ok(check_output(
                    "clock_rollback",
                    Some("CLOCK_ROLLBACK"),
                    MSG_CLOCK_ROLLBACK,
                ));
            }
        }
        lease_existing_id = Some(id);
    }
    if let Err(e) = sqlx::query(
        "INSERT INTO license_keys (id, key_text, issued_at, expires_at, plan, signature, created_at) \
         VALUES (?, ?, ?, ?, ?, ?, ?) \
         ON CONFLICT(key_text) DO UPDATE SET issued_at = excluded.issued_at, expires_at = excluded.expires_at, plan = excluded.plan, signature = excluded.signature",
    )
    .bind(new_id())
    .bind(&key_text)
    .bind(&parsed.issued_at)
    .bind(&parsed.expires_at)
    .bind(&parsed.plan)
    .bind(&signature)
    .bind(&now_s)
    .execute(&mut *tx)
    .await
    {
        let _ = tx.rollback().await;
        return tx_err(e);
    }
    let res = if let Some(id) = lease_existing_id {
        sqlx::query(
            "UPDATE leases SET last_seen = ?, expires_at = ?, updated_at = ? WHERE id = ?",
        )
        .bind(&now_s)
        .bind(&parsed.expires_at)
        .bind(&now_s)
        .bind(&id)
        .execute(&mut *tx)
        .await
    } else {
        sqlx::query(
            "INSERT INTO leases (id, license_key, last_seen, expires_at, updated_at) VALUES (?, ?, ?, ?, ?)",
        )
        .bind(new_id())
        .bind(&key_text)
        .bind(&now_s)
        .bind(&parsed.expires_at)
        .bind(&now_s)
        .execute(&mut *tx)
        .await
    };
    if let Err(e) = res {
        let _ = tx.rollback().await;
        return tx_err(e);
    }
    if let Err(e) = tx.commit().await {
        return tx_err(e);
    }
    PosResult::ok(check_output("valid", None, MSG_LICENSE_VALID))
}

async fn license_verify_core(
    state: &DbState,
    input: LicenseKeyInput,
    now: i64,
) -> PosResult<LicenseCheckOutput> {
    license_verify_core_with_key(state, input, now, &LICENSE_PUBLIC_KEY).await
}

async fn license_lease_core(
    state: &DbState,
    input: LeaseInput,
    now: i64,
) -> PosResult<Lease> {
    let mut tx = match state.pool_snapshot().await.begin_with("BEGIN IMMEDIATE").await {
        Ok(t) => t,
        Err(e) => return tx_err(e),
    };
    let key_row: Option<(String, String)> = match sqlx::query_as(
        "SELECT issued_at, expires_at FROM license_keys WHERE key_text = ? ORDER BY rowid DESC LIMIT 1",
    )
    .bind(&input.license_key)
    .fetch_optional(&mut *tx)
    .await
    {
        Ok(r) => r,
        Err(e) => {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
    };
    let Some((_issued_at, expires_at)) = key_row else {
        let _ = tx.rollback().await;
        return PosResult::err(PosApiErrorCode::EntitlementRequired, MSG_ENTITLEMENT_REQUIRED);
    };
    let existing: Option<(String, String)> = match sqlx::query_as(
        "SELECT id, last_seen FROM leases WHERE license_key = ? ORDER BY updated_at DESC, rowid DESC LIMIT 1",
    )
    .bind(&input.license_key)
    .fetch_optional(&mut *tx)
    .await
    {
        Ok(r) => r,
        Err(e) => {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
    };
    let mut existing_id: Option<String> = None;
    if let Some((id, ls)) = existing {
        if let Some(ls_secs) = parse_iso_utc(&ls) {
            if now < ls_secs {
                let _ = tx.rollback().await;
                return PosResult::err(PosApiErrorCode::ClockRollback, MSG_CLOCK_ROLLBACK);
            }
        }
        existing_id = Some(id);
    }
    let expires_secs = parse_iso_utc(&expires_at).unwrap_or(i64::MIN);
    if now >= expires_secs {
        let _ = tx.rollback().await;
        return PosResult::err(PosApiErrorCode::LicenseExpired, MSG_LICENSE_EXPIRED);
    }
    let now_s = format_iso(now);
    let lease_id = if let Some(id) = existing_id {
        if let Err(e) = sqlx::query(
            "UPDATE leases SET last_seen = ?, expires_at = ?, updated_at = ? WHERE id = ?",
        )
        .bind(&now_s)
        .bind(&expires_at)
        .bind(&now_s)
        .bind(&id)
        .execute(&mut *tx)
        .await
        {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
        id
    } else {
        let id = new_id();
        if let Err(e) = sqlx::query(
            "INSERT INTO leases (id, license_key, last_seen, expires_at, updated_at) VALUES (?, ?, ?, ?, ?)",
        )
        .bind(&id)
        .bind(&input.license_key)
        .bind(&now_s)
        .bind(&expires_at)
        .bind(&now_s)
        .execute(&mut *tx)
        .await
        {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
        id
    };
    if let Err(e) = tx.commit().await {
        return tx_err(e);
    }
    PosResult::ok(Lease {
        id: lease_id,
        license_key: input.license_key,
        last_seen: now_s,
        expires_at,
    })
}

/// Optional online refresh (never called per-bill). Local verification + lease
/// upsert is the offline-safe baseline; network failures never invalidate a
/// cached lease.
async fn license_refresh_core(
    state: &DbState,
    input: LicenseKeyInput,
    now: i64,
) -> PosResult<LicenseCheckOutput> {
    license_verify_core_with_key(state, input, now, &LICENSE_PUBLIC_KEY).await
}

/// Canonical SKU generation (spec §3.4): `<INITIALS><PACK>-<SEQ:04>`.
/// Pack regex equivalent: `(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b`.
pub fn generate_sku(name: &str, seq: u32) -> String {
    let (pack, remainder) = extract_pack(name);
    let words: Vec<String> = remainder
        .split(|c: char| c.is_whitespace() || c == '-')
        .map(|tok| tok.chars().filter(|c| c.is_ascii_alphabetic()).collect::<String>())
        .filter(|w| !w.is_empty())
        .collect();
    let initials = if words.is_empty() {
        "HK".to_string()
    } else if words.len() == 1 {
        words[0].chars().take(3).collect::<String>().to_uppercase()
    } else {
        words
            .iter()
            .take(3)
            .map(|w| w.chars().next().unwrap().to_ascii_uppercase())
            .collect()
    };
    format!("{}{}-{:04}", initials, pack, seq)
}

fn extract_pack(name: &str) -> (String, String) {
    let bytes = name.as_bytes();
    let mut i = 0usize;
    while i < bytes.len() {
        if bytes[i].is_ascii_digit() {
            let start = i;
            while i < bytes.len() && bytes[i].is_ascii_digit() {
                i += 1;
            }
            // optional fractional part
            if i + 1 < bytes.len() && bytes[i] == b'.' && bytes[i + 1].is_ascii_digit() {
                i += 1;
                while i < bytes.len() && bytes[i].is_ascii_digit() {
                    i += 1;
                }
            }
            let num_end = i;
            let mut j = i;
            while j < bytes.len() && bytes[j] == b' ' {
                j += 1;
            }
            // longest unit match at j (case-insensitive)
            let rest = &name[j..];
            let lower = rest.to_lowercase();
            let units: [(&str, &str); 9] = [
                ("pack", "P"),
                ("pcs", "P"),
                ("ltr", "L"),
                ("kg", "K"),
                ("gm", "G"),
                ("ml", "L"),
                ("pc", "P"),
                ("k", "K"),
                ("g", "G"),
            ];
            // note: "l" single-letter also maps to L; handled below after longer matches
            let mut matched: Option<(usize, &str)> = None;
            for (u, norm) in units.iter() {
                if lower.starts_with(u) {
                    let after = j + u.len();
                    let boundary = after >= bytes.len() || !bytes[after].is_ascii_alphanumeric();
                    if boundary {
                        matched = Some((u.len(), norm));
                        break;
                    }
                }
            }
            if matched.is_none() && lower.starts_with('l') {
                let after = j + 1;
                if after >= bytes.len() || !bytes[after].is_ascii_alphanumeric() {
                    matched = Some((1, "L"));
                }
            }
            if let Some((ulen, norm)) = matched {
                let num_raw = &name[start..num_end];
                let num = trim_trailing_zeros(num_raw);
                let pack = format!("{}{}", num, norm);
                let mut remainder = String::new();
                remainder.push_str(&name[..start]);
                remainder.push_str(&name[j + ulen..]);
                return (pack, remainder);
            }
            // no unit after this number: continue scanning after digits
            i = num_end;
        } else {
            i += 1;
        }
    }
    (String::new(), name.to_string())
}

fn trim_trailing_zeros(num: &str) -> String {
    if num.contains('.') {
        let trimmed = num.trim_end_matches('0').trim_end_matches('.');
        if trimmed.is_empty() {
            "0".to_string()
        } else {
            trimmed.to_string()
        }
    } else {
        num.to_string()
    }
}

pub fn generate_batch_code(sku: &str, batch_num: u32) -> String {
    format!("{}-B{:02}", sku, batch_num)
}

fn decode_base64(input: &str) -> Result<Vec<u8>, ()> {
    let cleaned: String = input
        .strip_prefix("data:image/webp;base64,")
        .unwrap_or(input)
        .chars()
        .filter(|c| !c.is_whitespace())
        .collect();
    let bytes = cleaned.as_bytes();
    if bytes.is_empty() || bytes.len() % 4 != 0 {
        return Err(());
    }
    fn val(b: u8) -> Result<u32, ()> {
        match b {
            b'A'..=b'Z' => Ok((b - b'A') as u32),
            b'a'..=b'z' => Ok((b - b'a' + 26) as u32),
            b'0'..=b'9' => Ok((b - b'0' + 52) as u32),
            b'+' => Ok(62),
            b'/' => Ok(63),
            _ => Err(()),
        }
    }
    let mut out = Vec::with_capacity(bytes.len() / 4 * 3);
    let chunks = bytes.len() / 4;
    for i in 0..chunks {
        let c = &bytes[i * 4..i * 4 + 4];
        let last = i + 1 == chunks;
        let pad = if c[3] == b'=' {
            if c[2] == b'=' { 2 } else { 1 }
        } else {
            0
        };
        if pad > 0 && !last {
            return Err(());
        }
        if pad == 1 && c[2] == b'=' {
            return Err(());
        }
        let v0 = val(c[0])?;
        let v1 = val(c[1])?;
        let v2 = if pad == 2 { 0 } else { val(c[2])? };
        let v3 = if pad >= 1 { 0 } else { val(c[3])? };
        let n = (v0 << 18) | (v1 << 12) | (v2 << 6) | v3;
        out.push((n >> 16) as u8);
        if pad < 2 {
            out.push((n >> 8) as u8);
        }
        if pad < 1 {
            out.push(n as u8);
        }
    }
    Ok(out)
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
        "SELECT product_id, qty, unit_price_paise, batch_id, cost_price_paise FROM cart_items ORDER BY rowid",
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
        pool: std::sync::Arc::new(tokio::sync::RwLock::new(pool)),
        db_path: db_path.to_path_buf(),
    })
}

/// Idempotent column guard (spec D20): check `SELECT name FROM pragma_table_info('<table>')` before
/// each `ALTER TABLE ... ADD COLUMN`; skip columns that already exist.
async fn ensure_columns(pool: &SqlitePool) -> Result<(), String> {
    let wanted: [(&str, &str, &str); 16] = [
        ("products", "image_path", "ALTER TABLE products ADD COLUMN image_path TEXT"),
        ("products", "barcode", "ALTER TABLE products ADD COLUMN barcode TEXT"),
        ("invoices", "invoice_no", "ALTER TABLE invoices ADD COLUMN invoice_no TEXT NOT NULL DEFAULT 'INV-0001'"),
        ("invoice_items", "batch_id", "ALTER TABLE invoice_items ADD COLUMN batch_id TEXT REFERENCES product_batches(id)"),
        ("invoice_items", "cost_price_paise", "ALTER TABLE invoice_items ADD COLUMN cost_price_paise INTEGER"),
        ("cart_items", "batch_id", "ALTER TABLE cart_items ADD COLUMN batch_id TEXT"),
        ("cart_items", "cost_price_paise", "ALTER TABLE cart_items ADD COLUMN cost_price_paise INTEGER"),
        ("products", "updated_at", "ALTER TABLE products ADD COLUMN updated_at TEXT NOT NULL DEFAULT ''"),
        ("store_settings", "round_off_mode", "ALTER TABLE store_settings ADD COLUMN round_off_mode TEXT NOT NULL DEFAULT 'customer'"),
        ("store_settings", "google_email", "ALTER TABLE store_settings ADD COLUMN google_email TEXT"),
        ("store_settings", "google_refresh_token", "ALTER TABLE store_settings ADD COLUMN google_refresh_token TEXT"),
        ("store_settings", "last_drive_backup_at", "ALTER TABLE store_settings ADD COLUMN last_drive_backup_at TEXT"),
        ("store_settings", "last_drive_backup_size_bytes", "ALTER TABLE store_settings ADD COLUMN last_drive_backup_size_bytes INTEGER"),
        ("store_settings", "google_client_id", "ALTER TABLE store_settings ADD COLUMN google_client_id TEXT"),
        ("store_settings", "invoice_prefix", "ALTER TABLE store_settings ADD COLUMN invoice_prefix TEXT NOT NULL DEFAULT 'INV'"),
        ("khata_ledger", "invoice_id", "ALTER TABLE khata_ledger ADD COLUMN invoice_id TEXT"),
    ];
    for (table, column, ddl) in wanted {
        let names: Vec<String> = sqlx::query_scalar(&format!(
            "SELECT name FROM pragma_table_info('{table}')"
        ))
        .fetch_all(pool)
        .await
        .map_err(|e| e.to_string())?;
        if !names.iter().any(|n| n == column) {
            sqlx::query(ddl).execute(pool).await.map_err(|e| e.to_string())?;
        }
    }
    Ok(())
}

/// Backfill initial `-B01` batch for existing products with stock and no batches.
async fn backfill_initial_batches(pool: &SqlitePool) -> Result<(), String> {
    let rows: Vec<(String, String, f64, i64)> = sqlx::query_as(
        "SELECT p.id, p.sku, p.stock_qty, p.cost_paise FROM products p \
         WHERE p.stock_qty > 0 AND NOT EXISTS (SELECT 1 FROM product_batches b WHERE b.product_id = p.id)",
    )
    .fetch_all(pool)
    .await
    .map_err(|e| e.to_string())?;
    let now = now_iso();
    for (pid, sku, stock, cost) in rows {
        sqlx::query(
            "INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) \
             VALUES (?, ?, ?, ?, ?, ?, NULL, ?)",
        )
        .bind(new_id())
        .bind(&pid)
        .bind(generate_batch_code(&sku, 1))
        .bind(cost)
        .bind(stock)
        .bind(stock)
        .bind(&now)
        .execute(pool)
        .await
        .map_err(|e| e.to_string())?;
    }
    Ok(())
}

pub async fn run_migrations(pool: &SqlitePool) -> Result<(), String> {
    sqlx::migrate!("./migrations")
        .run(pool)
        .await
        .map_err(|e| e.to_string())?;
    ensure_columns(pool).await?;
    backfill_initial_batches(pool).await?;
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
        .execute(&state.pool_snapshot().await)
        .await
        .map_err(|e| {
            err_code(
                PosApiErrorCode::InvalidAmount,
                &format!("backup failed: {e}"),
            )
        })?;
    assert!(Path::new(dest_path).exists(), "backup_database VACUUM INTO must create dest file");
    Ok(())
}

// ---------- core handlers (take &DbState; commands thin-wrap) ----------

async fn product_list_core(state: &DbState) -> PosResult<Vec<Product>> {
    match sqlx::query_as::<_, ProductRow>("SELECT * FROM products ORDER BY rowid")
        .fetch_all(&state.pool_snapshot().await)
        .await
    {
        Ok(rows) => PosResult::ok(rows.into_iter().map(Product::from).collect()),
        Err(e) => db_err(e),
    }
}

/// Barcode normalization (b-03.1 D6): trim, empty string -> None. Barcodes are
/// non-unique (duplicates allowed); sku remains the canonical unique key.
fn normalize_barcode(barcode: &Option<String>) -> Option<String> {
    barcode.as_ref().map(|b| b.trim()).filter(|b| !b.is_empty()).map(|b| b.to_string())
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
    // SKU: generated canonically when caller leaves it blank; explicit SKU kept.
    let sku = if p.sku.trim().is_empty() {
        let mut seq = match sqlx::query_scalar::<_, i64>("SELECT COUNT(*) FROM products")
            .fetch_one(&state.pool_snapshot().await)
            .await
        {
            Ok(c) => (c + 1) as u32,
            Err(e) => return db_err(e),
        };
        loop {
            let cand = generate_sku(&p.name, seq);
            let exists: i64 = match sqlx::query_scalar(
                "SELECT COUNT(*) FROM products WHERE sku = ?",
            )
            .bind(&cand)
            .fetch_one(&state.pool_snapshot().await)
            .await
            {
                Ok(c) => c,
                Err(e) => return db_err(e),
            };
            if exists == 0 {
                break cand;
            }
            seq += 1;
        }
    } else {
        p.sku.clone()
    };
    let mut tx = match state.pool_snapshot().await.begin().await {
        Ok(t) => t,
        Err(e) => return db_err(e),
    };
    let inserted = sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id, barcode) SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM products) < ?")
        .bind(&id).bind(&p.name).bind(&sku).bind(p.unit.as_str()).bind(p.unit_price_paise).bind(p.mrp_paise)
        .bind(p.gst_rate_bps).bind(p.stock_qty).bind(p.low_threshold).bind(p.cost_paise).bind(&now).bind(DEVICE_ID).bind(&normalize_barcode(&p.barcode))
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
        // Auto-create initial -B01 batch in the same transaction (spec §4.5).
        let r = sqlx::query("INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)")
            .bind(new_id()).bind(&id).bind(generate_batch_code(&sku, 1)).bind(p.cost_paise)
            .bind(p.stock_qty).bind(p.stock_qty).bind(&now)
            .execute(&mut *tx).await;
        if let Err(e) = r {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    match fetch_product_row(&state.pool_snapshot().await, &id).await {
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
    let mut tx = match state.pool_snapshot().await.begin().await {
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
        // SKU is immutable once set (spec §6.5): patch.sku silently ignored.
        sku: row.sku.clone(),
        unit: patch.unit.unwrap_or_else(|| Unit::from_db(&row.unit)),
        unit_price_paise: patch.unit_price_paise.unwrap_or(row.unit_price_paise),
        mrp_paise: patch.mrp_paise.unwrap_or(row.mrp_paise),
        gst_rate_bps: patch.gst_rate_bps.unwrap_or(row.gst_rate_bps),
        stock_qty: patch.stock_qty.unwrap_or(row.stock_qty),
        low_threshold: patch.low_threshold.unwrap_or(row.low_threshold),
        cost_paise: patch.cost_paise.unwrap_or(row.cost_paise),
        image_path: patch.image_path.clone().or_else(|| row.image_path.clone()),
        barcode: if patch.barcode.is_some() {
            normalize_barcode(&patch.barcode)
        } else {
            normalize_barcode(&row.barcode)
        },
        updated_at: now_iso(),
        device_id: row.device_id.clone(),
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
    let res = sqlx::query("UPDATE products SET name=?, sku=?, unit=?, unit_price_paise=?, mrp_paise=?, gst_rate_bps=?, stock_qty=?, low_threshold=?, cost_paise=?, barcode=?, image_path=?, updated_at=? WHERE id=?")
        .bind(&merged.name).bind(&merged.sku).bind(merged.unit.as_str()).bind(merged.unit_price_paise)
        .bind(merged.mrp_paise).bind(merged.gst_rate_bps).bind(merged.stock_qty).bind(merged.low_threshold)
        .bind(merged.cost_paise).bind(&merged.barcode).bind(&merged.image_path).bind(now_iso()).bind(&id)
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
    match fetch_product_row(&state.pool_snapshot().await, &id).await {
        Ok(Some(row)) => PosResult::ok(Some(Product::from(row))),
        Ok(None) => PosResult::ok(None),
        Err(e) => db_err(e),
    }
}

async fn stock_in_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Product> {
    let mut tx = match state.pool_snapshot().await.begin().await {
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
    // Restock creates the next batch (bounded by max_batches_per_product).
    let batch_count: i64 = match sqlx::query_scalar(
        "SELECT COUNT(*) FROM product_batches WHERE product_id = ?",
    )
    .bind(&product_id)
    .fetch_one(&mut *tx)
    .await
    {
        Ok(c) => c,
        Err(e) => {
            let _ = tx.rollback().await;
            return db_err(e);
        }
    };
    if batch_count >= MAX_BATCHES_PER_PRODUCT {
        let _ = tx.rollback().await;
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "Maximum batches per product reached (100)",
        );
    }
    let r = sqlx::query("INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)")
        .bind(new_id()).bind(&product_id)
        .bind(generate_batch_code(&row.sku, (batch_count + 1) as u32))
        .bind(row.cost_paise).bind(qty).bind(qty).bind(now_iso())
        .execute(&mut *tx).await;
    if let Err(e) = r {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    // stock_in accepts no barcode input and never writes one from the
    // caller; persist the normalized existing barcode defensively so a
    // legacy "" can never survive (or be returned by) a restock.
    let res = sqlx::query("UPDATE products SET stock_qty = ?, barcode = ?, updated_at = ? WHERE id = ?")
        .bind(new_stock)
        .bind(normalize_barcode(&row.barcode))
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
    match fetch_product_row(&state.pool_snapshot().await, &product_id).await {
        Ok(Some(r)) => PosResult::ok(Product::from(r)),
        Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
        Err(e) => db_err(e),
    }
}

async fn customer_list_core(state: &DbState) -> PosResult<Vec<Customer>> {
    match sqlx::query_as::<_, CustomerRow>("SELECT * FROM customers ORDER BY rowid")
        .fetch_all(&state.pool_snapshot().await)
        .await
    {
        Ok(rows) => PosResult::ok(rows.into_iter().map(Customer::from).collect()),
        Err(e) => db_err(e),
    }
}

/// §4.2 guards shared with MockPosApi: name trimmed 1..=80 code points;
/// phone digits-only, empty -> "", else 10..=15 digits.
fn normalize_new_customer(input: &NewCustomer) -> Result<(String, String), PosApiError> {
    let name = input.name.trim().to_string();
    if name.is_empty() {
        return Err(err_code(PosApiErrorCode::InvalidAmount, "Customer name is required"));
    }
    if name.chars().count() > 80 {
        return Err(err_code(PosApiErrorCode::InvalidAmount, "Customer name too long"));
    }
    let digits: String = input.phone.as_deref().unwrap_or("").chars().filter(|c| c.is_ascii_digit()).collect();
    if !digits.is_empty() && !(10..=15).contains(&digits.len()) {
        return Err(err_code(PosApiErrorCode::InvalidAmount, "Invalid phone"));
    }
    Ok((name, digits))
}

/// §4.2 prefix: strict save — trim → uppercase; empty → "INV"; else ^[A-Z0-9]{1,5}$.
fn normalize_invoice_prefix(raw: &str) -> Result<String, PosApiError> {
    let upper = raw.trim().to_uppercase();
    if upper.is_empty() {
        return Ok(default_invoice_prefix());
    }
    let len = upper.chars().count();
    if len < 1 || len > 5 || !upper.chars().all(|c| c.is_ascii_alphanumeric()) {
        return Err(err_code(
            PosApiErrorCode::InvalidAmount,
            "Invoice prefix must be 1-5 uppercase letters or digits",
        ));
    }
    Ok(upper)
}

/// Legacy stored prefix normalization: trim → uppercase → ASCII alnum only → first 5 → empty → "INV".
pub fn normalize_stored_invoice_prefix(raw: &str) -> String {
    let upper = raw.trim().to_uppercase();
    let alnum: String = upper.chars().filter(|c| c.is_ascii_alphanumeric()).collect();
    let taken: String = alnum.chars().take(5).collect();
    if taken.is_empty() {
        default_invoice_prefix()
    } else {
        taken
    }
}

/// §4.2 FY scope key from UTC seconds: IST = UTC + 19800s, FY Apr–Mar, format "%02d-%02d".
pub fn fy_scope_key_from_utc_secs(secs: i64) -> String {
    let ist_secs = secs + IST_OFFSET_SECS;
    let days = ist_secs.div_euclid(86_400);
    // civil_from_days (Howard Hinnant) — same math as format_iso.
    let z = days + 719_468;
    let era = if z >= 0 { z } else { z - 146_096 } / 146_097;
    let doe = z - era * 146_097;
    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
    let mut y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let _d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    if m <= 2 {
        y += 1;
    }
    let fy_start = if m >= 4 { y } else { y - 1 };
    format!("{:02}-{:02}", fy_start % 100, (fy_start + 1) % 100)
}
pub fn sequence_code(seq: i64) -> Result<String, PosApiError> {
    if seq < 1 || seq > MAX_INVOICE_SEQ_PER_FY {
        return Err(err_code(
            PosApiErrorCode::InvoiceSequenceExhausted,
            "Invoice sequence exhausted for fiscal year",
        ));
    }
    let n = seq - 1;
    let num = (n % 99) + 1;
    let pair = n / 99;
    let c1 = (b'A' + (pair / 26) as u8) as char;
    let c2 = (b'A' + (pair % 26) as u8) as char;
    Ok(format!("{c1}{c2}{num:02}"))
}

pub fn format_invoice_no(prefix: &str, fy_key: &str, seq: i64) -> String {
    format!("{prefix}/{fy_key}/{}", sequence_code(seq).unwrap_or_default())
}

async fn customer_add_core(state: &DbState, input: NewCustomer) -> PosResult<Customer> {
    let (name, phone) = match normalize_new_customer(&input) {
        Ok(v) => v,
        Err(e) => return from_err(e),
    };
    let id = new_id();
    let now = now_iso();
    // Cap checked inside the same INSERT (atomic, no check-then-insert race).
    let inserted = sqlx::query(
        "INSERT INTO customers (id, name, phone, credit_balance_paise, updated_at, device_id) \
         SELECT ?, ?, ?, 0, ?, ? WHERE (SELECT COUNT(*) FROM customers) < ?",
    )
    .bind(&id)
    .bind(&name)
    .bind(&phone)
    .bind(&now)
    .bind(DEVICE_ID)
    .bind(MAX_CUSTOMERS)
    .execute(&state.pool_snapshot().await)
    .await;
    match inserted {
        Ok(r) if r.rows_affected() == 0 => {
            return PosResult::err(PosApiErrorCode::MaxCustomers, "Maximum customers reached (10000)");
        }
        Ok(_) => {}
        Err(e) => return db_err(e),
    }
    match sqlx::query_as::<_, CustomerRow>("SELECT * FROM customers WHERE id = ?")
        .bind(&id)
        .fetch_one(&state.pool_snapshot().await)
        .await
    {
        Ok(row) => PosResult::ok(Customer::from(row)),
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
            .fetch_one(&state.pool_snapshot().await)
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
    let mut tx = match state.pool_snapshot().await.begin().await {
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
        .fetch_one(&state.pool_snapshot().await)
        .await
    {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    if count == 0 {
        return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
    }
    match sqlx::query_as::<_, KhataRow>(
        "SELECT k.id AS id, k.customer_id AS customer_id, k.amount_paise AS amount_paise, k.kind AS kind, \
         CASE WHEN i.invoice_no IS NOT NULL THEN 'Invoice ' || i.invoice_no ELSE k.note END AS note, \
         k.created_at AS created_at \
         FROM khata_ledger k LEFT JOIN invoices i ON k.invoice_id = i.id \
         WHERE k.customer_id = ? ORDER BY k.rowid",
    )
    .bind(&customer_id)
    .fetch_all(&state.pool_snapshot().await)
    .await
    {
        Ok(rows) => PosResult::ok(rows.into_iter().map(KhataEntry::from).collect()),
        Err(e) => db_err(e),
    }
}

async fn cart_list_core(state: &DbState) -> PosResult<Vec<CartItem>> {
    match fetch_cart(&state.pool_snapshot().await).await {
        Ok(items) => PosResult::ok(items),
        Err(e) => db_err(e),
    }
}

async fn cart_add_core(state: &DbState, product_id: String, qty: f64, batch_id: Option<String>) -> PosResult<Vec<CartItem>> {
    let mut tx = match state.pool_snapshot().await.begin_with("BEGIN IMMEDIATE").await {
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
    // Option A (batch locking): a scanned batch QR locks its batchId onto the
    // cart line; the locked batch must belong to this product.
    if let Some(bid) = &batch_id {
        let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM product_batches WHERE id = ? AND product_id = ?")
            .bind(bid).bind(&product_id).fetch_one(&mut *tx).await {
            Ok(c) => c,
            Err(e) => { let _ = tx.rollback().await; return db_err(e); }
        };
        if count == 0 {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::NotFound, "Batch not found");
        }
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
    let res = if let Some(bid) = &batch_id {
        sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise, batch_id) VALUES (?, ?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise, batch_id = excluded.batch_id")
            .bind(&product_id).bind(new_qty).bind(row.unit_price_paise).bind(bid).execute(&mut *tx).await
    } else {
        sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise) VALUES (?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise")
            .bind(&product_id).bind(new_qty).bind(row.unit_price_paise).execute(&mut *tx).await
    };
    if let Err(e) = res {
        let _ = tx.rollback().await;
        return db_err(e);
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    match fetch_cart(&state.pool_snapshot().await).await {
        Ok(items) => PosResult::ok(items),
        Err(e) => db_err(e),
    }
}

async fn cart_update_core(
    state: &DbState,
    product_id: String,
    qty: f64,
) -> PosResult<Vec<CartItem>> {
    let row = match fetch_product_row(&state.pool_snapshot().await, &product_id).await {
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
            .execute(&state.pool_snapshot().await)
            .await;
    match res {
        Ok(r) if r.rows_affected() == 0 => {
            PosResult::err(PosApiErrorCode::NotFound, "Cart item not found")
        }
        Ok(_) => match fetch_cart(&state.pool_snapshot().await).await {
            Ok(items) => PosResult::ok(items),
            Err(e) => db_err(e),
        },
        Err(e) => db_err(e),
    }
}

async fn cart_remove_core(state: &DbState, product_id: String) -> PosResult<Vec<CartItem>> {
    match sqlx::query("DELETE FROM cart_items WHERE product_id = ?")
        .bind(&product_id)
        .execute(&state.pool_snapshot().await)
        .await
    {
        Ok(r) if r.rows_affected() == 0 => {
            PosResult::err(PosApiErrorCode::NotFound, "Cart item not found")
        }
        Ok(_) => match fetch_cart(&state.pool_snapshot().await).await {
            Ok(items) => PosResult::ok(items),
            Err(e) => db_err(e),
        },
        Err(e) => db_err(e),
    }
}

async fn cart_clear_core(state: &DbState) -> PosResult<()> {
    match sqlx::query("DELETE FROM cart_items")
        .execute(&state.pool_snapshot().await)
        .await
    {
        Ok(_) => PosResult::ok(()),
        Err(e) => db_err(e),
    }
}

async fn held_bill_list_core(state: &DbState) -> PosResult<Vec<HeldBill>> {
    match sqlx::query_as::<_, HeldRow>("SELECT * FROM held_bills ORDER BY rowid")
        .fetch_all(&state.pool_snapshot().await)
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
    let mut tx = match state.pool_snapshot().await.begin_with("BEGIN IMMEDIATE").await {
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
        .fetch_optional(&state.pool_snapshot().await)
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
    let mut tx = match state.pool_snapshot().await.begin().await {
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
        let r = sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise, batch_id, cost_price_paise) VALUES (?, ?, ?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise, batch_id = excluded.batch_id, cost_price_paise = excluded.cost_price_paise")
            .bind(&item.product_id).bind(item.qty).bind(item.unit_price_paise).bind(&item.batch_id).bind(&item.cost_price_paise).execute(&mut *tx).await;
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
        .execute(&state.pool_snapshot().await)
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
    batch_id: Option<String>,
}

async fn checkout_core(state: &DbState, input: CheckoutInput) -> PosResult<Invoice> {
    // b-10 D2/D7: new-bill creation requires a valid local license; fail closed.
    let check_result = license_check_core(state, now_secs()).await;
    if !check_result.ok {
        return PosResult {
            ok: false,
            value: None,
            error: check_result.error,
        };
    }
    let check = check_result.value.unwrap_or_else(|| {
        check_output("missing", Some("ENTITLEMENT_REQUIRED"), MSG_ENTITLEMENT_REQUIRED)
    });
    match check.status.as_str() {
        "valid" => {}
        "expired" => {
            return PosResult::err(PosApiErrorCode::LicenseExpired, MSG_LICENSE_EXPIRED)
        }
        "clock_rollback" => {
            return PosResult::err(PosApiErrorCode::ClockRollback, MSG_CLOCK_ROLLBACK)
        }
        _ => {
            return PosResult::err(
                PosApiErrorCode::EntitlementRequired,
                MSG_ENTITLEMENT_REQUIRED,
            )
        }
    }
    let discount_paise = input.discount_paise.unwrap_or(0);
    let round_off_paise = input.round_off_paise.unwrap_or(0);
    // b-03.1 D4: |roundOffPaise| < 100 paise (reject >= ₹1 round-off).
    if round_off_paise < -99 || round_off_paise > 99 {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "Round-off must be an integer between -99 and 99 paise",
        );
    }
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
    let invoice_type = match input.invoice_type.as_deref() {
        None | Some("") | Some("B2C") => "B2C".to_string(),
        Some("B2B") => "B2B".to_string(),
        Some(_) => {
            return PosResult::err(
                PosApiErrorCode::InvalidAmount,
                "invoice_type must be B2C or B2B",
            );
        }
    };
    let buyer_gstin = if invoice_type == "B2B" {
        match b13_pure::validate_gstin_optional(input.buyer_gstin.as_deref()) {
            Ok(g) => g,
            Err(e) => {
                return PosResult::err(PosApiErrorCode::InvalidAmount, format!("{e:?}"));
            }
        }
    } else {
        None
    };
    let mut tx = match state.pool_snapshot().await.begin_with("BEGIN IMMEDIATE").await {
        Ok(t) => t,
        Err(e) => return tx_err(e),
    };
    let lines = match sqlx::query_as::<_, CheckoutLine>(
        "SELECT c.product_id AS product_id, c.qty AS qty, c.unit_price_paise AS unit_price_paise, p.gst_rate_bps AS gst_rate_bps, c.batch_id AS batch_id FROM cart_items c LEFT JOIN products p ON p.id = c.product_id ORDER BY c.rowid",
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
    // b-13 D1: fill customers.gstin only when currently NULL on B2B checkout.
    if invoice_type == "B2B" {
        if let (Some(cid), Some(gstin)) = (&input.customer_id, &buyer_gstin) {
            if let Err(e) = sqlx::query(
                "UPDATE customers SET gstin = ? WHERE id = ? AND gstin IS NULL",
            )
            .bind(gstin)
            .bind(cid)
            .execute(&mut *tx)
            .await
            {
                let _ = tx.rollback().await;
                return tx_err(e);
            }
        }
    }
    let mut subtotal_paise: i64 = 0;
    let mut gst_paise: i64 = 0;
    let mut b2b_inputs: Vec<b13_pure::B2bLineInput> = Vec::with_capacity(lines.len());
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
        b2b_inputs.push(b13_pure::B2bLineInput {
            subtotal_paise: gross,
            gst_rate_bps: bps,
        });
    }
    let mut cgst_paise = gst_paise.div_euclid(2);
    let mut sgst_paise = gst_paise - cgst_paise;
    // Paired airlock (b-03.1 B5): discount must not exceed the subtotal.
    if discount_paise > subtotal_paise {
        let _ = tx.rollback().await;
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "discountPaise exceeds subtotal",
        );
    }
    // b-05 smart round-off: explicit mode wins; an explicit manual
    // round_off_paise with no mode stays manual (pre-b05 callers); otherwise
    // fall back to persisted store_settings.round_off_mode (default customer).
    let resolved_round_off_mode: String = if let Some(m) = &input.round_off_mode {
        if !matches!(m.as_str(), "customer" | "shop" | "off") {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::InvalidAmount, "round_off_mode must be one of customer, shop, off");
        }
        m.clone()
    } else if input.round_off_paise.is_some() {
        "off".to_string()
    } else {
        match fetch_store_settings(&mut *tx).await {
            Ok(Some(s)) => s.round_off_mode,
            Ok(None) => "off".to_string(),
            Err(e) => { let _ = tx.rollback().await; return tx_err(e); }
        }
    };
    let (round_off_paise, total_paise) = if invoice_type == "B2B" {
        let b2b = match b13_pure::compute_b2b_exclusive_totals(
            &b2b_inputs,
            discount_paise,
            resolved_round_off_mode != "off",
        ) {
            Ok(t) => t,
            Err(e) => {
                let _ = tx.rollback().await;
                return PosResult::err(PosApiErrorCode::InvalidAmount, format!("{e:?}"));
            }
        };
        gst_paise = b2b.gst_paise;
        cgst_paise = b2b.cgst_paise;
        sgst_paise = b2b.sgst_paise;
        let ro = match resolved_round_off_mode.as_str() {
            "customer" => {
                let pre = b2b.taxable_paise + b2b.gst_paise;
                let r = pre.rem_euclid(100);
                if r == 0 { 0 } else { -r }
            }
            "shop" => {
                let pre = b2b.taxable_paise + b2b.gst_paise;
                let r = pre.rem_euclid(100);
                if r == 0 { 0 } else { 100 - r }
            }
            _ => round_off_paise,
        };
        let tot = b2b.taxable_paise.checked_add(b2b.gst_paise).and_then(|v| v.checked_add(ro));
        match tot {
            Some(v) if v >= 0 => (ro, v),
            _ => {
                let _ = tx.rollback().await;
                return PosResult::err(PosApiErrorCode::InvalidAmount, "Invalid B2B total");
            }
        }
    } else {
        let net_before_round_paise = subtotal_paise - discount_paise;
        let rem = net_before_round_paise.rem_euclid(100);
        let ro = match resolved_round_off_mode.as_str() {
            "customer" => if rem == 0 { 0 } else { -rem },
            "shop" => if rem == 0 { 0 } else { 100 - rem },
            "off" => round_off_paise,
            _ => {
                let _ = tx.rollback().await;
                return PosResult::err(PosApiErrorCode::InvalidAmount, "round_off_mode must be one of customer, shop, off");
            }
        };
        let tot = match subtotal_paise
            .checked_sub(discount_paise)
            .and_then(|v| v.checked_add(ro))
        {
            Some(v) if v >= 0 => v,
            Some(_) => {
                let _ = tx.rollback().await;
                return PosResult::err(
                    PosApiErrorCode::InvalidAmount,
                    "roundOffPaise makes total negative",
                );
            }
            None => {
                let _ = tx.rollback().await;
                return PosResult::err(PosApiErrorCode::InvalidAmount, "total paise overflow");
            }
        };
        (ro, tot)
    };
    assert!(cgst_paise + sgst_paise == gst_paise, "cgst+sgst invariant");
    assert!(total_paise >= 0, "totalPaise >= 0 invariant");

    let invoice_id = new_id();
    let created_at_secs = now_secs();
    let created_at = format_iso(created_at_secs);
    let fy_key = fy_scope_key_from_utc_secs(created_at_secs);
    // b-09 D4: FY-scoped sequence from invoice_sequences (keyed by FY only), inside the tx.
    let invoice_prefix = match fetch_store_settings(&mut *tx).await {
        Ok(Some(s)) => s.invoice_prefix,
        Ok(None) => default_invoice_prefix(),
        Err(e) => { let _ = tx.rollback().await; return tx_err(e); }
    };
    let r = sqlx::query(
        "INSERT INTO invoice_sequences (fy_scope_key, last_seq) VALUES (?, 1) \
         ON CONFLICT(fy_scope_key) DO UPDATE SET last_seq = last_seq + 1",
    )
    .bind(&fy_key)
    .execute(&mut *tx)
    .await;
    if let Err(e) = r {
        let _ = tx.rollback().await;
        return tx_err(e);
    }
    let last_seq: i64 = match sqlx::query_scalar("SELECT last_seq FROM invoice_sequences WHERE fy_scope_key = ?")
        .bind(&fy_key)
        .fetch_one(&mut *tx)
        .await
    {
        Ok(s) => s,
        Err(e) => { let _ = tx.rollback().await; return tx_err(e); }
    };
    if last_seq > MAX_INVOICE_SEQ_PER_FY {
        let _ = tx.rollback().await;
        return PosResult::err(
            PosApiErrorCode::InvoiceSequenceExhausted,
            "Invoice sequence exhausted for fiscal year",
        );
    }
    let invoice_no = format_invoice_no(&invoice_prefix, &fy_key, last_seq);
    let r = sqlx::query("INSERT INTO invoices (id, invoice_no, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, invoice_type, buyer_gstin, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(&invoice_id).bind(&invoice_no).bind(subtotal_paise).bind(gst_paise).bind(cgst_paise).bind(sgst_paise)
        .bind(total_paise).bind(round_off_paise).bind(discount_paise).bind(payment_mode.as_str())
        .bind(&input.customer_id).bind(&invoice_type).bind(&buyer_gstin).bind(&created_at).bind(DEVICE_ID).execute(&mut *tx).await;
    if let Err(e) = r {
        let _ = tx.rollback().await;
        return tx_err(e);
    }
    // FEFO/FIFO batch deduction (spec §6.4): locked batch first if present,
    // else expiry ASC NULLS LAST, created_at ASC across active batches.
    #[derive(Debug, FromRow)]
    struct BatchDeductRow {
        id: String,
        qty_remaining: f64,
        cost_price_paise: i64,
        selling_price_paise: Option<i64>,
        mrp_paise: Option<i64>,
    }
    let mut invoice_items: Vec<InvoiceItem> = Vec::new();
    for line in &lines {
        let mut segments: Vec<InvoiceItem> = Vec::new();
        let mut remaining = line.qty;
        if let Some(locked_id) = &line.batch_id {
            let batch = match sqlx::query_as::<_, BatchDeductRow>(
                "SELECT id, qty_remaining, cost_price_paise, selling_price_paise, mrp_paise FROM product_batches WHERE id = ? AND product_id = ?",
            )
            .bind(locked_id)
            .bind(&line.product_id)
            .fetch_optional(&mut *tx)
            .await
            {
                Ok(b) => b,
                Err(e) => {
                    let _ = tx.rollback().await;
                    return tx_err(e);
                }
            };
            match batch {
                Some(b) if b.qty_remaining + 1e-9 >= remaining => {
                    let r = sqlx::query(
                        "UPDATE product_batches SET qty_remaining = qty_remaining - ? WHERE id = ?",
                    )
                    .bind(remaining)
                    .bind(&b.id)
                    .execute(&mut *tx)
                    .await;
                    if let Err(e) = r {
                        let _ = tx.rollback().await;
                        return tx_err(e);
                    }
                    let (resolved_price, _) = b13_pure::resolve_batch_pricing(
                        b.selling_price_paise,
                        b.mrp_paise,
                        line.unit_price_paise,
                        line.unit_price_paise,
                    );
                    segments.push(InvoiceItem {
                        product_id: line.product_id.clone(),
                        qty: remaining,
                        unit_price_paise: resolved_price,
                        batch_id: Some(b.id.clone()),
                        cost_price_paise: Some(b.cost_price_paise),
                    });
                    remaining = 0.0;
                }
                _ => {
                    let _ = tx.rollback().await;
                    return PosResult::err(
                        PosApiErrorCode::InvalidAmount,
                        "Locked batch has insufficient qtyRemaining",
                    );
                }
            }
        } else {
            let batches = match sqlx::query_as::<_, BatchDeductRow>(
                "SELECT id, qty_remaining, cost_price_paise, selling_price_paise, mrp_paise FROM product_batches \
                 WHERE product_id = ? AND qty_remaining > 0 \
                 ORDER BY CASE WHEN expiry_date IS NULL THEN 1 ELSE 0 END, expiry_date ASC, created_at ASC, rowid ASC",
            )
            .bind(&line.product_id)
            .fetch_all(&mut *tx)
            .await
            {
                Ok(b) => b,
                Err(e) => {
                    let _ = tx.rollback().await;
                    return tx_err(e);
                }
            };
            for b in batches {
                if remaining <= 0.0 {
                    break;
                }
                let take = remaining.min(b.qty_remaining);
                if take <= 0.0 {
                    continue;
                }
                let r = sqlx::query(
                    "UPDATE product_batches SET qty_remaining = qty_remaining - ? WHERE id = ?",
                )
                .bind(take)
                .bind(&b.id)
                .execute(&mut *tx)
                .await;
                if let Err(e) = r {
                    let _ = tx.rollback().await;
                    return tx_err(e);
                }
                let (resolved_price, _) = b13_pure::resolve_batch_pricing(
                    b.selling_price_paise,
                    b.mrp_paise,
                    line.unit_price_paise,
                    line.unit_price_paise,
                );
                segments.push(InvoiceItem {
                    product_id: line.product_id.clone(),
                    qty: take,
                    unit_price_paise: resolved_price,
                    batch_id: Some(b.id.clone()),
                    cost_price_paise: Some(b.cost_price_paise),
                });
                remaining -= take;
            }
            if remaining > 0.0 {
                // Oversell / untracked stock tolerance: unattributed segment.
                segments.push(InvoiceItem {
                    product_id: line.product_id.clone(),
                    qty: remaining,
                    unit_price_paise: line.unit_price_paise,
                    batch_id: None,
                    cost_price_paise: None,
                });
                remaining = 0.0;
            }
        }
        assert!(remaining.abs() < 1e-9, "FEFO deduction must cover line qty");
        for seg in &segments {
            let r = sqlx::query("INSERT INTO invoice_items (id, invoice_id, product_id, qty, unit_price_paise, batch_id, cost_price_paise) VALUES (?, ?, ?, ?, ?, ?, ?)")
                .bind(new_id()).bind(&invoice_id).bind(&seg.product_id).bind(seg.qty).bind(seg.unit_price_paise)
                .bind(&seg.batch_id).bind(seg.cost_price_paise)
                .execute(&mut *tx).await;
            if let Err(e) = r {
                let _ = tx.rollback().await;
                return tx_err(e);
            }
        }
        invoice_items.extend(segments);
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
        let note = format!("Invoice {invoice_no}");
        let r = sqlx::query("INSERT INTO khata_ledger (id, customer_id, amount_paise, kind, note, created_at, device_id, invoice_id) VALUES (?, ?, ?, 'charge', ?, ?, ?, ?)")
            .bind(new_id()).bind(&cid).bind(total_paise).bind(&note).bind(&created_at).bind(DEVICE_ID).bind(&invoice_id)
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
    PosResult::ok(Invoice {
        id: invoice_id,
        invoice_no,
        items: invoice_items,
        subtotal_paise,
        gst_paise,
        cgst_paise,
        sgst_paise,
        total_paise,
        round_off_paise,
        discount_paise,
        payment_mode,
        customer_id: input.customer_id.clone(),
        invoice_type: Some(invoice_type),
        buyer_gstin,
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

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct InsightsReport {
    pub items: Vec<StockInsight>,
    pub expected_revenue_paise: i64,
    pub collected_revenue_paise: i64,
    pub total_discount_paise: i64,
    pub discount_rate_bps: i64,
    pub net_margin_after_discount_paise: i64,
}

pub async fn insights_summary_core(state: &DbState) -> PosResult<InsightsReport> {
    let items = match insights_list_core(state).await {
        r if r.ok => r.value.unwrap(),
        r => return PosResult { ok: false, value: None, error: r.error },
    };
    let pool = state.pool_snapshot().await;
    let (expected, collected, discount): (i64, i64, i64) = match sqlx::query_as(
        "SELECT COALESCE(SUM(subtotal_paise),0), COALESCE(SUM(total_paise),0), COALESCE(SUM(discount_paise),0) FROM invoices",
    )
    .fetch_one(&pool)
    .await
    {
        Ok(v) => v,
        Err(e) => return db_err(e),
    };
    let gross_margin: i64 = items.iter().map(|i| i.gross_margin_paise).sum();
    let discount_rate_bps = if expected > 0 { discount.saturating_mul(10_000) / expected } else { 0 };
    let net_margin_after_discount_paise = gross_margin.checked_sub(discount).unwrap_or(0);
    PosResult::ok(InsightsReport {
        items,
        expected_revenue_paise: expected,
        collected_revenue_paise: collected,
        total_discount_paise: discount,
        discount_rate_bps,
        net_margin_after_discount_paise,
    })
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
    .fetch_all(&state.pool_snapshot().await)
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

// ---------- b-03 cores: settings / batches / import / image / scan ----------

#[derive(Debug, FromRow)]
struct StoreSettingsRow {
    id: String,
    shop_name: String,
    invoice_prefix: String,
    upi_id: Option<String>,
    phone: Option<String>,
    address: Option<String>,
    gstin: Option<String>,
    updated_at: String,
    printer_type: String,
    printer_name: String,
    printer_address: String,
    paper_width_mm: i64,
    auto_print: i64,
    round_off_mode: Option<String>,
    google_email: Option<String>,
    google_refresh_token: Option<String>,
    google_client_id: Option<String>,
    last_drive_backup_at: Option<String>,
    last_drive_backup_size_bytes: Option<i64>,
    shop_logo_data_url: Option<String>,
}

impl From<StoreSettingsRow> for StoreSettings {
    fn from(r: StoreSettingsRow) -> Self {
        Self {
            id: r.id,
            shop_name: r.shop_name,
            invoice_prefix: normalize_stored_invoice_prefix(&r.invoice_prefix),
            upi_id: r.upi_id,
            phone: r.phone,
            address: r.address,
            gstin: r.gstin,
            updated_at: r.updated_at,
            printer_type: r.printer_type,
            printer_name: r.printer_name,
            printer_address: r.printer_address,
            paper_width_mm: r.paper_width_mm,
            auto_print: r.auto_print != 0,
            round_off_mode: r.round_off_mode.unwrap_or_else(|| "customer".to_string()),
            google_email: r.google_email,
            google_refresh_token: r.google_refresh_token,
            google_client_id: r.google_client_id,
            last_drive_backup_at: r.last_drive_backup_at,
            last_drive_backup_size_bytes: r.last_drive_backup_size_bytes,
            shop_logo_data_url: r.shop_logo_data_url,
        }
    }
}

async fn fetch_store_settings<'e, E>(exec: E) -> Result<Option<StoreSettings>, sqlx::Error>
where
    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
{
    let row = sqlx::query_as::<_, StoreSettingsRow>(
        "SELECT id, shop_name, invoice_prefix, upi_id, phone, address, gstin, updated_at, printer_type, printer_name, printer_address, paper_width_mm, auto_print, round_off_mode, google_email, google_refresh_token, google_client_id, last_drive_backup_at, last_drive_backup_size_bytes, shop_logo_data_url FROM store_settings WHERE id = '1'",
    )
    .fetch_optional(exec)
    .await?;
    Ok(row.map(StoreSettings::from))
}

async fn store_settings_get_core(state: &DbState) -> PosResult<StoreSettings> {
    match fetch_store_settings(&state.pool_snapshot().await).await {
        Ok(Some(s)) => PosResult::ok(s),
        Ok(None) => {
            let now = now_iso();
            let r = sqlx::query(
                "INSERT INTO store_settings (id, shop_name, upi_id, phone, address, gstin, updated_at) VALUES ('1', 'Hal-Khata', NULL, NULL, NULL, NULL, ?)",
            )
            .bind(&now)
            .execute(&state.pool_snapshot().await)
            .await;
            if let Err(e) = r {
                return db_err(e);
            }
            match fetch_store_settings(&state.pool_snapshot().await).await {
                Ok(Some(s)) => PosResult::ok(s),
                Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Store settings not found"),
                Err(e) => db_err(e),
            }
        }
        Err(e) => db_err(e),
    }
}

async fn store_settings_update_core(
    state: &DbState,
    input: NewStoreSettings,
) -> PosResult<StoreSettings> {
    if let Some(name) = &input.shop_name {
        if name.trim().is_empty() {
            return PosResult::err(PosApiErrorCode::InvalidAmount, "shopName must not be empty");
        }
    }
    if let Some(pt) = &input.printer_type {
        if !matches!(pt.as_str(), "none" | "bluetooth" | "usb") {
            return PosResult::err(PosApiErrorCode::InvalidAmount, "printer_type must be one of none, bluetooth, usb");
        }
    }
    if let Some(pw) = input.paper_width_mm {
        if pw != 58 && pw != 80 {
            return PosResult::err(PosApiErrorCode::InvalidAmount, "paper_width_mm must be 58 or 80");
        }
    }
    if let Some(rom) = &input.round_off_mode {
        if !matches!(rom.as_str(), "customer" | "shop" | "off") {
            return PosResult::err(PosApiErrorCode::InvalidAmount, "round_off_mode must be one of customer, shop, off");
        }
    }
    // b-07b D4: validate/normalize prefix up front (settings unchanged on failure).
    let normalized_prefix: Option<String> = match &input.invoice_prefix {
        Some(raw) => match normalize_invoice_prefix(raw) {
            Ok(p) => Some(p),
            Err(e) => return from_err(e),
        },
        None => None,
    };
    if let Some(addr) = &input.printer_address {
        if !addr.is_empty() && !printer::is_valid_printer_address(addr) {
            return PosResult::err(PosApiErrorCode::InvalidAmount, "printer_address is invalid");
        }
    }
    let current = match store_settings_get_core(state).await {
        r if r.ok => r.value.unwrap(),
        r => return r,
    };
    // Partial update: None keeps the stored value; empty string clears
    // nullable fields (TS sends "" when a field is cleared in the sheet).
    let nullable = |v: &Option<String>, cur: &Option<String>| -> Option<String> {
        match v {
            None => cur.clone(),
            Some(s) if s.is_empty() => None,
            Some(s) => Some(s.clone()),
        }
    };
    let merged = StoreSettings {
        id: current.id.clone(),
        shop_name: input.shop_name.clone().unwrap_or_else(|| current.shop_name.clone()),
        invoice_prefix: normalized_prefix.clone().unwrap_or_else(|| current.invoice_prefix.clone()),
        upi_id: nullable(&input.upi_id, &current.upi_id),
        phone: nullable(&input.phone, &current.phone),
        address: nullable(&input.address, &current.address),
        gstin: nullable(&input.gstin, &current.gstin),
        updated_at: now_iso(),
        printer_type: input.printer_type.clone().unwrap_or_else(|| current.printer_type.clone()),
        printer_name: input.printer_name.clone().unwrap_or_else(|| current.printer_name.clone()),
        printer_address: input.printer_address.clone().unwrap_or_else(|| current.printer_address.clone()),
        paper_width_mm: input.paper_width_mm.unwrap_or(current.paper_width_mm),
        auto_print: input.auto_print.unwrap_or(current.auto_print),
        round_off_mode: input.round_off_mode.clone().unwrap_or_else(|| current.round_off_mode.clone()),
        google_email: match &input.google_email {
            Some(s) if s.is_empty() => None,
            Some(s) => Some(s.clone()),
            None => current.google_email.clone(),
        },
        google_refresh_token: match &input.google_refresh_token {
            Some(s) if s.is_empty() => None,
            Some(s) => Some(s.clone()),
            None => current.google_refresh_token.clone(),
        },
        google_client_id: match &input.google_client_id {
            Some(s) if s.is_empty() => None,
            Some(s) => Some(s.clone()),
            None => current.google_client_id.clone(),
        },
        last_drive_backup_at: current.last_drive_backup_at.clone(),
        last_drive_backup_size_bytes: current.last_drive_backup_size_bytes,
        shop_logo_data_url: current.shop_logo_data_url.clone(),
    };
    let mut merged = merged;
    if input.clear_printer.unwrap_or(false) {
        merged.printer_type = "none".to_string();
        merged.printer_name = String::new();
        merged.printer_address = String::new();
        merged.paper_width_mm = 58;
        merged.auto_print = false;
    }
    if input.clear_google_account.unwrap_or(false) {
        merged.google_email = None;
        merged.google_refresh_token = None;
        merged.google_client_id = None;
    }
    let auto_print_int = if merged.auto_print { 1 } else { 0 };
    let r = sqlx::query(
        "UPDATE store_settings SET shop_name=?, invoice_prefix=?, upi_id=?, phone=?, address=?, gstin=?, updated_at=?, printer_type=?, printer_name=?, printer_address=?, paper_width_mm=?, auto_print=?, round_off_mode=?, google_email=?, google_refresh_token=?, google_client_id=?, shop_logo_data_url=? WHERE id='1'",
    )
    .bind(&merged.shop_name)
    .bind(&merged.invoice_prefix)
    .bind(&merged.upi_id)
    .bind(&merged.phone)
    .bind(&merged.address)
    .bind(&merged.gstin)
    .bind(&merged.updated_at)
    .bind(&merged.printer_type)
    .bind(&merged.printer_name)
    .bind(&merged.printer_address)
    .bind(merged.paper_width_mm)
    .bind(auto_print_int)
    .bind(&merged.round_off_mode)
    .bind(&merged.google_email)
    .bind(&merged.google_refresh_token)
    .bind(&merged.google_client_id)
    .bind(&merged.shop_logo_data_url)
    .execute(&state.pool_snapshot().await)
    .await;
    match r {
        Ok(_) => PosResult::ok(merged),
        Err(e) => db_err(e),
    }
}

fn parse_import_unit(s: &str) -> Option<Unit> {
    match s.to_lowercase().as_str() {
        "pcs" => Some(Unit::Pcs),
        "kg" => Some(Unit::Kg),
        "g" => Some(Unit::G),
        "ltr" | "l" => Some(Unit::Ltr),
        _ => None,
    }
}

async fn bulk_import_products_core(
    state: &DbState,
    items: Vec<ImportProduct>,
) -> PosResult<ImportResult> {
    if items.len() > MAX_IMPORT_ROWS {
        return PosResult::err(
            PosApiErrorCode::MaxProducts,
            "Maximum import rows reached (1000)",
        );
    }
    // Row-level validation (spec §6.6): invalid rows reported, valid imported.
    let mut errors: Vec<ImportRowResult> = Vec::new();
    let mut valid_rows: Vec<(i64, ImportProduct)> = Vec::new();
    for (idx, item) in items.iter().enumerate() {
        let row_err: Option<String> = if item.name.trim().is_empty() {
            Some("name is required".to_string())
        } else if !item.selling_price_rupees.is_finite() || item.selling_price_rupees < 0.0 {
            Some("sellingPriceRupees must be finite and >= 0".to_string())
        } else if !item.cost_price_rupees.is_finite() || item.cost_price_rupees < 0.0 {
            Some("costPriceRupees must be finite and >= 0".to_string())
        } else if !item.stock_qty.is_finite() || item.stock_qty < 0.0 {
            Some("stockQty must be finite and >= 0".to_string())
        } else if parse_import_unit(&item.unit).is_none() {
            Some("unit must be one of pcs, kg, g, ltr".to_string())
        } else if ![0, 5, 12, 18, 28].contains(&item.gst_rate_percent) {
            Some("gstRatePercent must be one of 0, 5, 12, 18, 28".to_string())
        } else {
            None
        };
        match row_err {
            Some(e) => errors.push(ImportRowResult {
                index: idx as i64,
                valid: false,
                product: None,
                error: Some(e),
            }),
            None => valid_rows.push((idx as i64, item.clone())),
        }
    }
    // b-03.1 D6/B1: barcodes are non-unique — no duplicate-barcode check
    // (within batch or against DB). Empty barcodes normalize to NULL on insert.
    let existing: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM products")
        .fetch_one(&state.pool_snapshot().await)
        .await
    {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    if existing + valid_rows.len() as i64 > MAX_PRODUCTS {
        return PosResult::err(PosApiErrorCode::MaxProducts, "Maximum products reached");
    }
    errors.sort_by_key(|e| e.index);
    if valid_rows.is_empty() {
        return PosResult::ok(ImportResult {
            imported: 0,
            errors,
        });
    }
    let mut tx = match state.pool_snapshot().await.begin().await {
        Ok(t) => t,
        Err(e) => return db_err(e),
    };
    let now = now_iso();
    let mut seq = (existing + 1) as u32;
    let mut imported: i64 = 0;
    for (_orig_index, item) in &valid_rows {
        let unit = parse_import_unit(&item.unit).unwrap_or(Unit::Pcs);
        // Unique generated SKU.
        let sku = loop {
            let cand = generate_sku(&item.name, seq);
            seq += 1;
            let exists: i64 = match sqlx::query_scalar(
                "SELECT COUNT(*) FROM products WHERE sku = ?",
            )
            .bind(&cand)
            .fetch_one(&mut *tx)
            .await
            {
                Ok(c) => c,
                Err(e) => {
                    let _ = tx.rollback().await;
                    return db_err(e);
                }
            };
            if exists == 0 {
                break cand;
            }
        };
        let id = new_id();
        let unit_price = (item.selling_price_rupees * 100.0).round() as i64;
        let cost = (item.cost_price_rupees * 100.0).round() as i64;
        let r = sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id, barcode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
            .bind(&id).bind(&item.name).bind(&sku).bind(unit.as_str())
            .bind(unit_price).bind(unit_price).bind(item.gst_rate_percent * 100)
            .bind(item.stock_qty).bind(0.0f64).bind(cost).bind(&now).bind(DEVICE_ID).bind(&normalize_barcode(&item.barcode))
            .execute(&mut *tx).await;
        if let Err(e) = r {
            let _ = tx.rollback().await;
            return db_err(e);
        }
        if item.stock_qty > 0.0 {
            if let Err(e) = insert_ledger(&mut *tx, &id, item.stock_qty, "adjustment", None).await {
                let _ = tx.rollback().await;
                return db_err(e);
            }
            // Bound guard (spec §6.2): a freshly imported product starts with
            // zero batches, so the initial -B01 is always within the cap;
            // the count check keeps the invariant explicit at this seam.
            let batch_count: i64 = match sqlx::query_scalar(
                "SELECT COUNT(*) FROM product_batches WHERE product_id = ?",
            )
            .bind(&id)
            .fetch_one(&mut *tx)
            .await
            {
                Ok(c) => c,
                Err(e) => {
                    let _ = tx.rollback().await;
                    return db_err(e);
                }
            };
            if batch_count >= MAX_BATCHES_PER_PRODUCT {
                let _ = tx.rollback().await;
                return PosResult::err(
                    PosApiErrorCode::InvalidAmount,
                    "Maximum batches per product reached (100)",
                );
            }
            let r = sqlx::query("INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)")
                .bind(new_id()).bind(&id).bind(generate_batch_code(&sku, 1)).bind(cost)
                .bind(item.stock_qty).bind(item.stock_qty).bind(&now)
                .execute(&mut *tx).await;
            if let Err(e) = r {
                let _ = tx.rollback().await;
                return db_err(e);
            }
        }
        imported += 1;
    }
    if tx.commit().await.is_err() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
    }
    // Re-sort errors by original row index (DB-duplicate demotions appended late).
    errors.sort_by_key(|e| e.index);
    PosResult::ok(ImportResult { imported, errors })
}

async fn save_product_image_core(
    state: &DbState,
    image_dir: &Path,
    product_id: &str,
    base64_webp: &str,
) -> PosResult<String> {
    let bytes = match decode_base64(base64_webp) {
        Ok(b) => b,
        Err(()) => {
            return PosResult::err(
                PosApiErrorCode::InvalidAmount,
                "base64Webp is not valid base64",
            )
        }
    };
    if bytes.is_empty() || bytes.len() > MAX_IMAGE_SIZE_BYTES {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "image must be between 1 and 5242880 bytes",
        );
    }
    match fetch_product_row(&state.pool_snapshot().await, product_id).await {
        Ok(Some(_)) => {}
        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
        Err(e) => return db_err(e),
    }
    if let Err(e) = std::fs::create_dir_all(image_dir) {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            format!("failed to create image dir: {e}"),
        );
    }
    let file_name = format!("{product_id}.webp");
    let dest = image_dir.join(&file_name);
    if let Err(e) = std::fs::write(&dest, &bytes) {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            format!("failed to write image: {e}"),
        );
    }
    // Store the absolute path so the frontend can load it via the
    // assetProtocol scope ($APPDATA/product_images/**) in tauri.conf.json.
    let stored = dest.to_string_lossy().into_owned();
    let r = sqlx::query("UPDATE products SET image_path = ?, updated_at = ? WHERE id = ?")
        .bind(&stored)
        .bind(now_iso())
        .bind(product_id)
        .execute(&state.pool_snapshot().await)
        .await;
    match r {
        Ok(_) => PosResult::ok(stored),
        Err(e) => db_err(e),
    }
}

async fn list_product_batches_core(
    state: &DbState,
    product_id: &str,
) -> PosResult<Vec<ProductBatch>> {
    match fetch_product_row(&state.pool_snapshot().await, product_id).await {
        Ok(Some(_)) => {}
        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
        Err(e) => return db_err(e),
    }
    #[derive(Debug, FromRow)]
    struct ProductBatchRow {
        id: String,
        product_id: String,
        batch_code: String,
        cost_price_paise: i64,
        mrp_paise: Option<i64>,
        selling_price_paise: Option<i64>,
        purchase_order_id: Option<String>,
        qty_received: f64,
        qty_remaining: f64,
        expiry_date: Option<String>,
        created_at: String,
    }
    match sqlx::query_as::<_, ProductBatchRow>(
        "SELECT id, product_id, batch_code, cost_price_paise, mrp_paise, selling_price_paise, purchase_order_id, qty_received, qty_remaining, expiry_date, created_at FROM product_batches WHERE product_id = ? ORDER BY created_at, batch_code",
    )
    .bind(product_id)
    .fetch_all(&state.pool_snapshot().await)
    .await
    {
        Ok(rows) => PosResult::ok(
            rows.into_iter()
                .map(|r| ProductBatch {
                    id: r.id,
                    product_id: r.product_id,
                    batch_code: r.batch_code,
                    cost_price_paise: r.cost_price_paise,
                    mrp_paise: r.mrp_paise,
                    selling_price_paise: r.selling_price_paise,
                    purchase_order_id: r.purchase_order_id,
                    qty_received: r.qty_received,
                    qty_remaining: r.qty_remaining,
                    expiry_date: r.expiry_date,
                    created_at: r.created_at,
                })
                .collect(),
        ),
        Err(e) => db_err(e),
    }
}

/// b-13 D3: update per-batch pricing/cost/expiry without mutating siblings or parent product.
async fn batch_update_core(
    state: &DbState,
    input: UpdateProductBatchInput,
) -> PosResult<ProductBatch> {
    if let Some(c) = input.cost_price_paise {
        if c < 0 {
            return PosResult::err(PosApiErrorCode::InvalidAmount, "cost_price_paise must be >= 0");
        }
    }
    if let Some(Some(m)) = input.mrp_paise {
        if m < 0 {
            return PosResult::err(PosApiErrorCode::InvalidAmount, "mrp_paise must be >= 0");
        }
    }
    if let Some(Some(s)) = input.selling_price_paise {
        if s < 0 {
            return PosResult::err(PosApiErrorCode::InvalidAmount, "selling_price_paise must be >= 0");
        }
    }
    let pool = state.pool_snapshot().await;
    let mut tx = match pool.begin_with("BEGIN IMMEDIATE").await {
        Ok(t) => t,
        Err(e) => return tx_err(e),
    };
    #[derive(Debug, FromRow)]
    struct BatchRowFull {
        id: String,
        product_id: String,
        batch_code: String,
        cost_price_paise: i64,
        mrp_paise: Option<i64>,
        selling_price_paise: Option<i64>,
        purchase_order_id: Option<String>,
        qty_received: f64,
        qty_remaining: f64,
        expiry_date: Option<String>,
        created_at: String,
    }
    let existing = match sqlx::query_as::<_, BatchRowFull>(
        "SELECT id, product_id, batch_code, cost_price_paise, mrp_paise, selling_price_paise, purchase_order_id, qty_received, qty_remaining, expiry_date, created_at FROM product_batches WHERE id = ?",
    )
    .bind(&input.batch_id)
    .fetch_optional(&mut *tx)
    .await
    {
        Ok(Some(r)) => r,
        Ok(None) => {
            let _ = tx.rollback().await;
            return PosResult::err(PosApiErrorCode::NotFound, "Batch not found");
        }
        Err(e) => {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
    };
    let next_cost = input.cost_price_paise.unwrap_or(existing.cost_price_paise);
    let next_mrp = input.mrp_paise.unwrap_or(existing.mrp_paise);
    let next_selling = input.selling_price_paise.unwrap_or(existing.selling_price_paise);
    let next_expiry = match input.expiry_date {
        Some(opt) => opt.map(|s| s.trim().to_string()).filter(|s| !s.is_empty()),
        None => existing.expiry_date,
    };
    if let Err(e) = sqlx::query(
        "UPDATE product_batches SET cost_price_paise = ?, mrp_paise = ?, selling_price_paise = ?, expiry_date = ? WHERE id = ?",
    )
    .bind(next_cost)
    .bind(next_mrp)
    .bind(next_selling)
    .bind(&next_expiry)
    .bind(&existing.id)
    .execute(&mut *tx)
    .await
    {
        let _ = tx.rollback().await;
        return tx_err(e);
    }
    if let Err(e) = tx.commit().await {
        return tx_err(e);
    }
    PosResult::ok(ProductBatch {
        id: existing.id,
        product_id: existing.product_id,
        batch_code: existing.batch_code,
        cost_price_paise: next_cost,
        mrp_paise: next_mrp,
        selling_price_paise: next_selling,
        purchase_order_id: existing.purchase_order_id,
        qty_received: existing.qty_received,
        qty_remaining: existing.qty_remaining,
        expiry_date: next_expiry,
        created_at: existing.created_at,
    })
}

/// b-13 D6: simplified atomic catalog import {name, barcode, price, mrp, gst, unit}.
/// Defaults qty=0, cost=0, inserts ZERO product_batches rows. Rolls back all rows on any error.
async fn catalog_import_products_core(
    state: &DbState,
    items: Vec<b13_pure::RawCatalogImportRow>,
) -> PosResult<ImportResult> {
    if items.len() > MAX_IMPORT_ROWS {
        return PosResult::err(
            PosApiErrorCode::MaxProducts,
            "Maximum import rows reached (1000)",
        );
    }
    let mut errors: Vec<ImportRowResult> = Vec::new();
    let mut validated: Vec<b13_pure::ValidatedCatalogImportRow> = Vec::with_capacity(items.len());
    let mut seen_barcodes: std::collections::HashSet<String> = std::collections::HashSet::new();

    let pool = state.pool_snapshot().await;
    let mut tx = match pool.begin_with("BEGIN IMMEDIATE").await {
        Ok(t) => t,
        Err(e) => return tx_err(e),
    };

    for (idx, row) in items.iter().enumerate() {
        match b13_pure::validate_catalog_import_row(row) {
            Ok(v) => {
                if let Some(ref bc) = v.barcode {
                    if !seen_barcodes.insert(bc.clone()) {
                        errors.push(ImportRowResult {
                            index: idx as i64,
                            valid: false,
                            product: None,
                            error: Some(format!("Duplicate barcode in import: {bc}")),
                        });
                        continue;
                    }
                    let db_dup: i64 = match sqlx::query_scalar(
                        "SELECT COUNT(*) FROM products WHERE barcode = ?",
                    )
                    .bind(bc)
                    .fetch_one(&mut *tx)
                    .await
                    {
                        Ok(c) => c,
                        Err(e) => {
                            let _ = tx.rollback().await;
                            return tx_err(e);
                        }
                    };
                    if db_dup > 0 {
                        errors.push(ImportRowResult {
                            index: idx as i64,
                            valid: false,
                            product: None,
                            error: Some(format!("Duplicate barcode already exists: {bc}")),
                        });
                        continue;
                    }
                }
                validated.push(v);
            }
            Err(e) => {
                errors.push(ImportRowResult {
                    index: idx as i64,
                    valid: false,
                    product: None,
                    error: Some(e.to_string()),
                });
            }
        }
    }

    if !errors.is_empty() {
        let _ = tx.rollback().await;
        return PosResult::ok(ImportResult {
            imported: 0,
            errors,
        });
    }

    let existing: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM products")
        .fetch_one(&mut *tx)
        .await
    {
        Ok(c) => c,
        Err(e) => {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
    };
    if existing + validated.len() as i64 > MAX_PRODUCTS {
        let _ = tx.rollback().await;
        return PosResult::err(PosApiErrorCode::MaxProducts, "Maximum products reached");
    }

    let now = now_iso();
    let mut seq = (existing + 1) as u32;
    let mut imported: i64 = 0;
    for row in &validated {
        let sku = loop {
            let cand = generate_sku(&row.name, seq);
            seq += 1;
            let exists: i64 = match sqlx::query_scalar(
                "SELECT COUNT(*) FROM products WHERE sku = ?",
            )
            .bind(&cand)
            .fetch_one(&mut *tx)
            .await
            {
                Ok(c) => c,
                Err(e) => {
                    let _ = tx.rollback().await;
                    return tx_err(e);
                }
            };
            if exists == 0 {
                break cand;
            }
        };
        let unit = parse_import_unit(&row.unit).unwrap_or(Unit::Pcs);
        let id = new_id();
        if let Err(e) = sqlx::query(
            "INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id, barcode) VALUES (?, ?, ?, ?, ?, ?, ?, 0.0, 0.0, 0, ?, ?, ?)",
        )
        .bind(&id)
        .bind(&row.name)
        .bind(&sku)
        .bind(unit.as_str())
        .bind(row.price_paise)
        .bind(row.mrp_paise)
        .bind(row.gst_rate_bps)
        .bind(&now)
        .bind(DEVICE_ID)
        .bind(&row.barcode)
        .execute(&mut *tx)
        .await
        {
            let _ = tx.rollback().await;
            return tx_err(e);
        }
        imported += 1;
    }

    if let Err(e) = tx.commit().await {
        return tx_err(e);
    }
    PosResult::ok(ImportResult {
        imported,
        errors: vec![],
    })
}

async fn resolve_scan_code_core(state: &DbState, code: &str) -> PosResult<ScanResolution> {
    let code = code.trim();
    if code.is_empty() {
        return PosResult::err(PosApiErrorCode::NotFound, "Scan code not found");
    }
    // 1. batch_code exact match -> ScanResolution::Batch
    #[derive(Debug, FromRow)]
    struct BatchHit {
        batch_id: String,
        product_id: String,
        batch_code: String,
        product_name: String,
        sku: String,
    }
    match sqlx::query_as::<_, BatchHit>(
        "SELECT b.id AS batch_id, b.product_id AS product_id, b.batch_code AS batch_code, p.name AS product_name, p.sku AS sku \
         FROM product_batches b JOIN products p ON p.id = b.product_id WHERE b.batch_code = ?",
    )
    .bind(code)
    .fetch_optional(&state.pool_snapshot().await)
    .await
    {
        Ok(Some(h)) => {
            return PosResult::ok(ScanResolution::Batch {
                product_id: h.product_id,
                product_name: h.product_name,
                sku: h.sku,
                batch_id: h.batch_id,
                batch_code: h.batch_code,
            })
        }
        Ok(None) => {}
        Err(e) => return db_err(e),
    }
    // 2. sku exact match -> ScanResolution::Product
    match sqlx::query_as::<_, ProductRow>("SELECT * FROM products WHERE sku = ? ORDER BY rowid LIMIT 1")
        .bind(code)
        .fetch_optional(&state.pool_snapshot().await)
        .await
    {
        Ok(Some(row)) => {
            let p = Product::from(row);
            return PosResult::ok(ScanResolution::Product {
                product_id: p.id,
                product_name: p.name,
                sku: p.sku,
                batch_id: None,
                batch_code: None,
            });
        }
        Ok(None) => {}
        Err(e) => return db_err(e),
    }
    // 3. barcode matches: 0 -> NotFound, 1 -> Product, 2+ -> Variant (each item carries unit)
    let rows = match sqlx::query_as::<_, ProductRow>("SELECT * FROM products WHERE barcode = ? ORDER BY rowid")
        .bind(code)
        .fetch_all(&state.pool_snapshot().await)
        .await
    {
        Ok(r) => r,
        Err(e) => return db_err(e),
    };
    if rows.is_empty() {
        return PosResult::ok(ScanResolution::NotFound { code: code.to_string() });
    }
    let products: Vec<Product> = rows.into_iter().map(Product::from).collect();
    if products.len() == 1 {
        let p = &products[0];
        return PosResult::ok(ScanResolution::Product {
            product_id: p.id.clone(),
            product_name: p.name.clone(),
            sku: p.sku.clone(),
            batch_id: None,
            batch_code: None,
        });
    }
    PosResult::ok(ScanResolution::Variant {
        products: products.into_iter().map(|p| ScanVariantItem {
            product_id: p.id,
            product_name: p.name,
            sku: p.sku,
            stock_qty: p.stock_qty,
            unit_price_paise: p.unit_price_paise,
            unit: p.unit.as_str().to_string(),
        }).collect(),
    })
}

// ---------- b-04 printer cores ----------

async fn list_printers_core(state: &DbState) -> PosResult<Vec<PrinterInfo>> {
    let settings = match store_settings_get_core(state).await {
        r if r.ok => r.value.unwrap(),
        r => { let e = r.error.unwrap(); return PosResult::err(e.code, e.message); }
    };
    PosResult::ok(printer::list_printers_discovered(settings.paper_width_mm))
}

fn write_bytes_to_printer(settings: &StoreSettings, bytes: &[u8]) -> PosResult<PrintResult> {
    if settings.printer_type == "none" || settings.printer_address.trim().is_empty() {
        return printer::printer_not_configured_result();
    }
    let transport = match printer::create_transport(settings) {
        Ok(t) => t,
        Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, e.0),
    };
    match transport.write(bytes).and_then(|()| transport.flush()) {
        Ok(()) => PosResult::ok(PrintResult { success: true, message: None }),
        Err(e) => PosResult::err(PosApiErrorCode::InvalidAmount, e.0),
    }
}

async fn print_receipt_core(state: &DbState, invoice_id: &str) -> PosResult<PrintResult> {
    let settings = match store_settings_get_core(state).await {
        r if r.ok => r.value.unwrap(),
        r => { let e = r.error.unwrap(); return PosResult::err(e.code, e.message); }
    };
    if settings.printer_type == "none" || settings.printer_address.trim().is_empty() {
        return printer::printer_not_configured_result();
    }
    #[derive(Debug, FromRow)]
    struct InvRow {
        id: String,
        invoice_no: String,
        subtotal_paise: i64,
        gst_paise: i64,
        cgst_paise: i64,
        sgst_paise: i64,
        total_paise: i64,
        round_off_paise: i64,
        discount_paise: i64,
        payment_mode: String,
        customer_id: Option<String>,
        created_at: String,
    }
    #[derive(Debug, FromRow)]
    struct ItemRow {
        product_id: String,
        qty: f64,
        unit_price_paise: i64,
        batch_id: Option<String>,
        cost_price_paise: Option<i64>,
    }
    let inv_row = match sqlx::query_as::<_, InvRow>("SELECT id, invoice_no, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, created_at FROM invoices WHERE id = ?")
        .bind(invoice_id).fetch_optional(&state.pool_snapshot().await).await {
        Ok(Some(r)) => r,
        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Invoice not found"),
        Err(e) => return db_err(e),
    };
    let item_rows = match sqlx::query_as::<_, ItemRow>("SELECT product_id, qty, unit_price_paise, batch_id, cost_price_paise FROM invoice_items WHERE invoice_id = ? ORDER BY rowid")
        .bind(invoice_id).fetch_all(&state.pool_snapshot().await).await {
        Ok(r) => r,
        Err(e) => return db_err(e),
    };
    let products = match product_list_core(state).await {
        r if r.ok => r.value.unwrap(),
        r => { let e = r.error.unwrap(); return PosResult::err(e.code, e.message); }
    };
    let invoice = Invoice {
        id: inv_row.id,
        invoice_no: inv_row.invoice_no,
        items: item_rows.into_iter().map(|r| InvoiceItem { product_id: r.product_id, qty: r.qty, unit_price_paise: r.unit_price_paise, batch_id: r.batch_id, cost_price_paise: r.cost_price_paise }).collect(),
        subtotal_paise: inv_row.subtotal_paise,
        gst_paise: inv_row.gst_paise,
        cgst_paise: inv_row.cgst_paise,
        sgst_paise: inv_row.sgst_paise,
        total_paise: inv_row.total_paise,
        round_off_paise: inv_row.round_off_paise,
        discount_paise: inv_row.discount_paise,
        payment_mode: parse_payment_mode(&inv_row.payment_mode).unwrap_or(PaymentMode::Cash),
        customer_id: inv_row.customer_id,
        invoice_type: None,
        buyer_gstin: None,
        created_at: inv_row.created_at,
    };
    let customer_name: Option<String> = if invoice.payment_mode == PaymentMode::CreditKhata {
        match &invoice.customer_id {
            Some(cid) => sqlx::query_scalar::<_, String>("SELECT name FROM customers WHERE id = ?")
                .bind(cid)
                .fetch_optional(&state.pool_snapshot().await)
                .await
                .ok()
                .flatten(),
            None => None,
        }
    } else {
        None
    };
    let upi_payment_uri: Option<String> = match &settings.upi_id {
        Some(upi_id) if !upi_id.trim().is_empty() && invoice.payment_mode != PaymentMode::Cash => {
            Some(b11_pure::build_upi_uri(upi_id, &settings.shop_name, invoice.total_paise, &invoice.invoice_no))
        }
        _ => None,
    };
    let width = escpos::PaperWidth::from_mm(settings.paper_width_mm);
    let mut builder = escpos::EscPosBuilder::new(width);
    let bytes = escpos::format_invoice_receipt(&mut builder, &invoice, &settings, &products, customer_name.as_deref(), upi_payment_uri.as_deref());
    write_bytes_to_printer(&settings, &bytes)
}

async fn print_test_receipt_core(state: &DbState) -> PosResult<PrintResult> {
    let settings = match store_settings_get_core(state).await {
        r if r.ok => r.value.unwrap(),
        r => { let e = r.error.unwrap(); return PosResult::err(e.code, e.message); }
    };
    if settings.printer_type == "none" || settings.printer_address.trim().is_empty() {
        return printer::printer_not_configured_result();
    }
    let width = escpos::PaperWidth::from_mm(settings.paper_width_mm);
    let bytes = escpos::format_test_receipt(width, &settings.shop_name);
    write_bytes_to_printer(&settings, &bytes)
}

fn sha256_hex(bytes: &[u8]) -> String {
    let mut h = Sha256::new();
    h.update(bytes);
    h.finalize().iter().map(|b| format!("{b:02x}")).collect()
}

fn encode_base64(bytes: &[u8]) -> String {
    const ALPHABET: &[u8] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::with_capacity(bytes.len().div_ceil(3) * 4);
    for chunk in bytes.chunks(3) {
        let b = [chunk[0], *chunk.get(1).unwrap_or(&0), *chunk.get(2).unwrap_or(&0)];
        let n = ((b[0] as u32) << 16) | ((b[1] as u32) << 8) | b[2] as u32;
        out.push(ALPHABET[(n >> 18) as usize & 63] as char);
        out.push(ALPHABET[(n >> 12) as usize & 63] as char);
        out.push(if chunk.len() > 1 { ALPHABET[(n >> 6) as usize & 63] as char } else { '=' });
        out.push(if chunk.len() > 2 { ALPHABET[n as usize & 63] as char } else { '=' });
    }
    out
}

fn encode_base64url_no_pad(bytes: &[u8]) -> String {
    encode_base64(bytes).replace('+', "-").replace('/', "_").trim_end_matches('=').to_string()
}

fn gzip_compress(bytes: &[u8]) -> Result<Vec<u8>, PosApiError> {
    use flate2::write::GzEncoder;
    use flate2::Compression;
    let mut enc = GzEncoder::new(Vec::new(), Compression::default());
    enc.write_all(bytes).map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("gzip failed: {e}")))?;
    enc.finish().map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("gzip failed: {e}")))
}

fn gzip_decompress_bounded(bytes: &[u8], max: usize) -> Result<Vec<u8>, PosApiError> {
    use flate2::read::GzDecoder;
    let mut dec = GzDecoder::new(bytes).take((max as u64) + 1);
    let mut out = Vec::new();
    dec.read_to_end(&mut out).map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("gunzip failed: {e}")))?;
    if out.len() > max {
        return Err(err_code(PosApiErrorCode::InvalidAmount, "backup decompressed size exceeds limit"));
    }
    Ok(out)
}

fn read_bounded(path: &Path, max: usize) -> PosResult<Vec<u8>> {
    let mut f = match std::fs::File::open(path) {
        Ok(f) => f,
        Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, format!("backup file not readable: {e}")),
    };
    let mut buf = Vec::new();
    match std::io::Read::by_ref(&mut f).take((max as u64) + 1).read_to_end(&mut buf) {
        Ok(_) => {}
        Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, format!("backup file not readable: {e}")),
    }
    if buf.len() > max {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "backup archive exceeds size limit");
    }
    PosResult::ok(buf)
}

fn read_backup_archive(archive_path: &str) -> PosResult<(BackupEnvelope, Vec<u8>)> {
    if archive_path.trim().is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "backup archive path is empty");
    }
    let outer = match read_bounded(Path::new(archive_path), MAX_BACKUP_ARCHIVE_BYTES) {
        r if r.ok => r.value.unwrap(),
        r => return PosResult { ok: false, value: None, error: r.error },
    };
    let json_bytes = if outer.len() >= 2 && outer[0] == 0x1f && outer[1] == 0x8b {
        match gzip_decompress_bounded(&outer, MAX_BACKUP_DECOMPRESSED_BYTES) {
            Ok(v) => v,
            Err(e) => return from_err(e),
        }
    } else {
        outer
    };
    let envelope: BackupEnvelope = match serde_json::from_slice(&json_bytes) {
        Ok(v) => v,
        Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("backup envelope invalid: {e}")),
    };
    if envelope.magic != "HALKHATA_BACKUP_V1" {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "backup magic mismatch");
    }
    let gz = match decode_base64(&envelope.sqlite_gzip_b64) {
        Ok(v) => v,
        Err(_) => return PosResult::err(PosApiErrorCode::InvalidAmount, "backup payload is not valid base64"),
    };
    let raw = match gzip_decompress_bounded(&gz, MAX_BACKUP_DECOMPRESSED_BYTES) {
        Ok(v) => v,
        Err(e) => return from_err(e),
    };
    if sha256_hex(&raw) != envelope.sha256.to_lowercase() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "backup SHA-256 mismatch");
    }
    PosResult::ok((envelope, raw))
}

async fn backup_counts(pool: &SqlitePool) -> PosResult<(u32, u32)> {
    let inv: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM invoices").fetch_one(pool).await {
        Ok(v) => v, Err(e) => return db_err(e),
    };
    let prod: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM products").fetch_one(pool).await {
        Ok(v) => v, Err(e) => return db_err(e),
    };
    PosResult::ok((inv.max(0) as u32, prod.max(0) as u32))
}

async fn open_pool_for_path(path: &Path) -> Result<SqlitePool, String> {
    let path_str = path.to_string_lossy();
    let is_memory = path_str.is_empty() || path_str == ":memory:" || path_str.contains("mode=memory");
    let mut opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", path.display()))
        .map_err(|e| e.to_string())?
        .create_if_missing(true)
        .foreign_keys(true);
    if !is_memory {
        opts = opts.journal_mode(SqliteJournalMode::Wal);
    }
    let pool = if is_memory {
        sqlx::pool::PoolOptions::<sqlx::Sqlite>::new().max_connections(1).connect_with(opts).await
    } else {
        SqlitePool::connect_with(opts).await
    }.map_err(|e| e.to_string())?;
    Ok(pool)
}

pub async fn export_backup_file(state: &DbState, dest_dir: &str) -> PosResult<BackupArtifact> {
    if dest_dir.trim().is_empty() || Path::new(dest_dir) == state.db_path.as_path() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Invalid backup destination path");
    }
    if let Err(e) = std::fs::create_dir_all(dest_dir) {
        return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("backup dir create failed: {e}"));
    }
    let vacuum_path = Path::new(dest_dir).join(format!(".vacuum-{}.db", Uuid::new_v4()));
    let pool = state.pool_snapshot().await;
    if let Err(e) = sqlx::query("VACUUM INTO ?").bind(vacuum_path.to_string_lossy().to_string()).execute(&pool).await {
        return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("backup failed: {e}"));
    }
    assert!(vacuum_path.exists(), "vacuum backup must exist");
    let raw = match std::fs::read(&vacuum_path) {
        Ok(v) => v,
        Err(e) => { let _ = std::fs::remove_file(&vacuum_path); return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("backup read failed: {e}")); }
    };
    let _ = std::fs::remove_file(&vacuum_path);
    let (invoice_count, product_count) = match backup_counts(&pool).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let shop_name = match store_settings_get_core(state).await { r if r.ok => r.value.unwrap().shop_name, _ => "Hal-Khata".to_string() };
    let created_at = now_iso();
    let digest = sha256_hex(&raw);
    let gz = match gzip_compress(&raw) { Ok(v) => v, Err(e) => return from_err(e) };
    let envelope = BackupEnvelope {
        magic: "HALKHATA_BACKUP_V1".to_string(),
        schema_version: MAX_MIGRATION_VERSION,
        shop_name,
        created_at: created_at.clone(),
        invoice_count,
        product_count,
        sha256: digest.clone(),
        sqlite_gzip_b64: encode_base64(&gz),
    };
    let digits: String = created_at.chars().filter(|c| c.is_ascii_digit()).collect();
    let stamp = if digits.len() >= 12 { &digits[..12] } else { "197001010000" };
    let file_name = format!("hal-khata-backup-{}.halkhata.gz", stamp);
    let dest_path = Path::new(dest_dir).join(&file_name);
    let tmp_path = Path::new(dest_dir).join(format!(".{file_name}.tmp-{}", Uuid::new_v4()));
    let json_bytes = match serde_json::to_vec(&envelope) { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("backup envelope failed: {e}")) };
    if let Err(e) = std::fs::write(&tmp_path, &json_bytes).and_then(|_| std::fs::rename(&tmp_path, &dest_path)) {
        let _ = std::fs::remove_file(&tmp_path);
        return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("backup write failed: {e}"));
    }
    assert!(dest_path.exists(), "exported backup file must exist");
    let size_bytes = std::fs::metadata(&dest_path).map(|m| m.len()).unwrap_or(json_bytes.len() as u64);
    PosResult::ok(BackupArtifact {
        path: dest_path.to_string_lossy().to_string(),
        file_name,
        size_bytes,
        sha256: digest,
        created_at,
    })
}

pub async fn preview_backup_file(_state: &DbState, archive_path: &str) -> PosResult<BackupPreview> {
    let (envelope, _raw) = match read_backup_archive(archive_path) { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    PosResult::ok(BackupPreview {
        valid: true,
        magic_ok: envelope.magic == "HALKHATA_BACKUP_V1",
        sha256_ok: true,
        invoice_count: envelope.invoice_count,
        product_count: envelope.product_count,
        shop_name: Some(envelope.shop_name),
    })
}

pub async fn restore_backup_file(state: &DbState, archive_path: &str) -> PosResult<RestoreResult> {
    let (_envelope, raw) = match read_backup_archive(archive_path) { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let path_str = state.db_path.to_string_lossy().to_string();
    let is_memory = path_str.is_empty() || path_str == ":memory:" || path_str.contains("mode=memory");
    // Stage in the same parent directory as the live DB for file-backed
    // restores so the final std::fs::rename is atomic on one filesystem.
    // In-memory DBs stage in temp_dir; that backing file is intentionally
    // kept alive for the lifetime of the swapped-in pool.
    let staging_path = if is_memory {
        std::env::temp_dir().join(format!("hal-khata-restore-{}.db", Uuid::new_v4()))
    } else {
        let parent = state.db_path.parent().map(|p| p.to_path_buf()).unwrap_or_else(|| PathBuf::from("."));
        parent.join(format!(".hal-khata-restore-{}.db.tmp", Uuid::new_v4()))
    };
    let pre_restore_path = PathBuf::from(format!("{}.pre-restore", state.db_path.display()));
    let cleanup_temp = |p: &Path| {
        let _ = std::fs::remove_file(p);
        let _ = std::fs::remove_file(format!("{}-wal", p.display()));
        let _ = std::fs::remove_file(format!("{}-shm", p.display()));
    };
    if let Err(e) = std::fs::write(&staging_path, &raw) {
        return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("restore temp write failed: {e}"));
    }
    let temp_pool = match open_pool_for_path(&staging_path).await {
        Ok(v) => v,
        Err(e) => { cleanup_temp(&staging_path); return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("restore open failed: {e}")); }
    };
    let integrity: String = match sqlx::query_scalar("PRAGMA integrity_check").fetch_one(&temp_pool).await {
        Ok(v) => v,
        Err(e) => { temp_pool.close().await; cleanup_temp(&staging_path); return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("integrity check failed: {e}")); }
    };
    if integrity != "ok" {
        temp_pool.close().await; cleanup_temp(&staging_path);
        return PosResult::err(PosApiErrorCode::InvalidAmount, "backup integrity_check failed");
    }
    let tables: Vec<String> = match sqlx::query_scalar("SELECT name FROM sqlite_master WHERE type='table'").fetch_all(&temp_pool).await {
        Ok(v) => v,
        Err(e) => { temp_pool.close().await; cleanup_temp(&staging_path); return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("restore verify failed: {e}")); }
    };
    for required in ["products", "invoices", "customers", "store_settings"] {
        if !tables.iter().any(|t| t == required) {
            temp_pool.close().await; cleanup_temp(&staging_path);
            return PosResult::err(PosApiErrorCode::InvalidAmount, "backup missing core tables");
        }
    }
    let (invoice_count, product_count) = match backup_counts(&temp_pool).await { r if r.ok => r.value.unwrap(), r => { temp_pool.close().await; cleanup_temp(&staging_path); return PosResult { ok: false, value: None, error: r.error }; } };
    let settings_count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM store_settings").fetch_one(&temp_pool).await.unwrap_or(0);
    temp_pool.close().await;
    cleanup_temp(&PathBuf::from(format!("{}-wal", staging_path.display())));
    // Atomic live swap under the write lock (spec D18).
    if is_memory {
        let new_pool = match open_pool_for_path(&staging_path).await {
            Ok(v) => v,
            Err(e) => { cleanup_temp(&staging_path); return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("restore pool reopen failed: {e}")); }
        };
        if let Err(e) = run_migrations(&new_pool).await { let _ = new_pool.close().await; cleanup_temp(&staging_path); return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("restore migrations failed: {e}")); }
        {
            let mut guard = state.pool.write().await;
            let old = guard.clone();
            *guard = new_pool;
            drop(guard);
            old.close().await;
        }
        // staging_path backing file intentionally retained: the swapped-in
        // pool owns it for the rest of this DbState's lifetime (tests'
        // cleanup() removes DB files for file-backed DBs).
    } else {
        let mut guard = state.pool.write().await;
        let old = guard.clone();
        old.close().await;
        let _ = std::fs::remove_file(format!("{}-wal", state.db_path.display()));
        let _ = std::fs::remove_file(format!("{}-shm", state.db_path.display()));
        let _ = std::fs::remove_file(&pre_restore_path);
        let had_live = state.db_path.exists();
        if had_live {
            if let Err(e) = std::fs::rename(&state.db_path, &pre_restore_path) {
                return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("restore pre-backup failed: {e}"));
            }
        }
        if let Err(e) = std::fs::rename(&staging_path, &state.db_path) {
            if had_live { let _ = std::fs::rename(&pre_restore_path, &state.db_path); }
            return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("restore replace failed: {e}"));
        }
        let _ = std::fs::remove_file(format!("{}-wal", state.db_path.display()));
        let _ = std::fs::remove_file(format!("{}-shm", state.db_path.display()));
        let new_pool_result = match open_pool_for_path(&state.db_path).await {
            Ok(pool) => match run_migrations(&pool).await {
                Ok(()) => Ok(pool),
                Err(e) => { let _ = pool.close().await; Err(e) }
            },
            Err(e) => Err(e),
        };
        match new_pool_result {
            Ok(new_pool) => {
                *guard = new_pool;
                drop(guard);
                let _ = std::fs::remove_file(&pre_restore_path);
            }
            Err(e) => {
                // Roll back to the pre-restore DB and reopen it under the lock.
                let _ = std::fs::remove_file(&state.db_path);
                let _ = std::fs::remove_file(format!("{}-wal", state.db_path.display()));
                let _ = std::fs::remove_file(format!("{}-shm", state.db_path.display()));
                if had_live { let _ = std::fs::rename(&pre_restore_path, &state.db_path); }
                if let Ok(pool) = open_pool_for_path(&state.db_path).await {
                    let _ = run_migrations(&pool).await;
                    *guard = pool;
                }
                drop(guard);
                return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("restore reopen/migrations failed: {e}"));
            }
        }
        cleanup_temp(&staging_path);
    }
    let check_pool = state.pool_snapshot().await;
    assert!(sqlx::query("SELECT 1").execute(&check_pool).await.is_ok(), "restored pool must answer SELECT 1");
    PosResult::ok(RestoreResult {
        restored: true,
        invoice_count,
        product_count,
        settings_restored: settings_count > 0,
    })
}

fn fmt_rupees(paise: i64) -> String {
    let sign = if paise < 0 { "-" } else { "" };
    let a = paise.unsigned_abs();
    format!("{sign}{}.{:02}", a / 100, a % 100)
}

fn csv_escape(field: &str) -> String {
    if field.contains(',') || field.contains('"') || field.contains('\n') || field.contains('\r') {
        format!("\"{}\"", field.replace('"', "\"\""))
    } else {
        field.to_string()
    }
}

fn csv_row(fields: &[String]) -> String {
    fields.iter().map(|f| csv_escape(f)).collect::<Vec<_>>().join(",")
}

fn validate_year_month(ym: &str) -> bool {
    let b = ym.as_bytes();
    b.len() == 7 && b[4] == b'-' && b.iter().enumerate().all(|(i, c)| i == 4 || c.is_ascii_digit())
        && matches!(&ym[5..7], "01"|"02"|"03"|"04"|"05"|"06"|"07"|"08"|"09"|"10"|"11"|"12")
}

fn write_report_file(dest_dir: &str, file_name: &str, contents: &str) -> PosResult<String> {
    if dest_dir.trim().is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "report destination is empty");
    }
    if let Err(e) = std::fs::create_dir_all(dest_dir) {
        return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("report dir create failed: {e}"));
    }
    let dest = Path::new(dest_dir).join(file_name);
    let tmp = Path::new(dest_dir).join(format!(".{file_name}.tmp-{}", Uuid::new_v4()));
    if let Err(e) = std::fs::write(&tmp, contents).and_then(|_| std::fs::rename(&tmp, &dest)) {
        let _ = std::fs::remove_file(&tmp);
        return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("report write failed: {e}"));
    }
    PosResult::ok(dest.to_string_lossy().to_string())
}

pub async fn export_gst_report_csv(state: &DbState, year_month: &str, dest_dir: &str) -> PosResult<ReportArtifact> {
    if !validate_year_month(year_month) {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "year_month must be YYYY-MM");
    }
    if dest_dir.trim().is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "report destination is empty");
    }
    let pool = state.pool_snapshot().await;
    let gstin = match fetch_store_settings(&pool).await { Ok(Some(s)) => s.gstin.unwrap_or_default(), _ => String::new() };
    #[derive(Debug, FromRow)]
    struct GstRow { invoice_no: Option<String>, created_at: String, customer_name: Option<String>, subtotal_paise: i64, gst_paise: i64, cgst_paise: i64, sgst_paise: i64, total_paise: i64 }
    let rows = match sqlx::query_as::<_, GstRow>(
        "SELECT i.invoice_no AS invoice_no, i.created_at AS created_at, c.name AS customer_name, i.subtotal_paise AS subtotal_paise, i.gst_paise AS gst_paise, i.cgst_paise AS cgst_paise, i.sgst_paise AS sgst_paise, i.total_paise AS total_paise \
         FROM invoices i LEFT JOIN customers c ON c.id = i.customer_id \
         WHERE strftime('%Y-%m', i.created_at) = ? ORDER BY i.created_at ASC, i.rowid ASC",
    ).bind(year_month).fetch_all(&pool).await {
        Ok(v) => v, Err(e) => return db_err(e),
    };
    let mut lines: Vec<String> = vec![csv_row(&["Invoice No".into(), "Date".into(), "Customer".into(), "GSTIN".into(), "Taxable Value".into(), "CGST".into(), "SGST".into(), "Total".into()])];
    for r in &rows {
        lines.push(csv_row(&[
            r.invoice_no.clone().unwrap_or_default(),
            r.created_at.clone(),
            r.customer_name.clone().unwrap_or_default(),
            gstin.clone(),
            fmt_rupees(r.subtotal_paise - r.gst_paise),
            fmt_rupees(r.cgst_paise),
            fmt_rupees(r.sgst_paise),
            fmt_rupees(r.total_paise),
        ]));
    }
    lines.push(String::new());
    lines.push(csv_row(&["GST Slab".into(), "Taxable Value".into(), "CGST".into(), "SGST".into(), "Total GST".into()]));
    #[derive(Debug, FromRow)]
    struct SlabRow { gst_rate_bps: i64, qty: f64, unit_price_paise: i64 }
    let slab_rows = match sqlx::query_as::<_, SlabRow>(
        "SELECT p.gst_rate_bps AS gst_rate_bps, ii.qty AS qty, ii.unit_price_paise AS unit_price_paise \
         FROM invoice_items ii JOIN invoices i ON i.id = ii.invoice_id JOIN products p ON p.id = ii.product_id \
         WHERE strftime('%Y-%m', i.created_at) = ? ORDER BY ii.rowid ASC",
    ).bind(year_month).fetch_all(&pool).await {
        Ok(v) => v, Err(e) => return db_err(e),
    };
    for bps in GST_RATES_BPS {
        let mut taxable: i64 = 0;
        let mut gst: i64 = 0;
        for r in slab_rows.iter().filter(|r| r.gst_rate_bps == bps) {
            let gross = match line_gross_paise(r.unit_price_paise, r.qty) { Ok(v) => v, Err(e) => return from_err(e) };
            let g = line_gst_paise(gross, bps);
            taxable += gross - g;
            gst += g;
        }
        let cgst = gst.div_euclid(2);
        lines.push(csv_row(&[format!("{}%", bps / 100), fmt_rupees(taxable), fmt_rupees(cgst), fmt_rupees(gst - cgst), fmt_rupees(gst)]));
    }
    let file_name = format!("gst-report-{year_month}.csv");
    let path = match write_report_file(dest_dir, &file_name, &lines.join("\n")) { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let artifact = ReportArtifact { path: path.clone(), file_name, mime_type: "text/csv".to_string(), record_count: rows.len() as u32 };
    assert!(Path::new(&artifact.path).exists(), "gst report must exist");
    PosResult::ok(artifact)
}

pub async fn export_khata_statement_csv(state: &DbState, customer_id: Option<&str>, dest_dir: &str) -> PosResult<ReportArtifact> {
    if dest_dir.trim().is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "report destination is empty");
    }
    let pool = state.pool_snapshot().await;
    if let Some(cid) = customer_id {
        let n: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?").bind(cid).fetch_one(&pool).await {
            Ok(v) => v, Err(e) => return db_err(e),
        };
        if n == 0 {
            return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
        }
    }
    #[derive(Debug, FromRow)]
    struct KhataRow2 { created_at: String, customer_name: String, phone: String, kind: String, note: String, amount_paise: i64, customer_id: String }
    let rows = match sqlx::query_as::<_, KhataRow2>(
        "SELECT k.created_at AS created_at, c.name AS customer_name, c.phone AS phone, k.kind AS kind, \
         CASE WHEN i.invoice_no IS NOT NULL THEN 'Invoice ' || i.invoice_no ELSE k.note END AS note, \
         k.amount_paise AS amount_paise, k.customer_id AS customer_id \
         FROM khata_ledger k JOIN customers c ON c.id = k.customer_id \
         LEFT JOIN invoices i ON k.invoice_id = i.id \
         WHERE (? IS NULL OR k.customer_id = ?) ORDER BY k.created_at ASC, k.rowid ASC",
    ).bind(customer_id).bind(customer_id).fetch_all(&pool).await {
        Ok(v) => v, Err(e) => return db_err(e),
    };
    let mut lines: Vec<String> = vec![csv_row(&["Date".into(), "Customer".into(), "Phone".into(), "Type".into(), "Reference".into(), "Debit".into(), "Credit".into(), "Running Balance".into()])];
    let mut balances: std::collections::HashMap<String, i64> = std::collections::HashMap::new();
    for r in &rows {
        let bal = balances.entry(r.customer_id.clone()).or_insert(0);
        let (debit, credit) = if r.kind == "payment" {
            *bal -= r.amount_paise;
            (fmt_rupees(0), fmt_rupees(r.amount_paise))
        } else {
            *bal += r.amount_paise;
            (fmt_rupees(r.amount_paise), fmt_rupees(0))
        };
        lines.push(csv_row(&[
            r.created_at.clone(), r.customer_name.clone(), r.phone.clone(), r.kind.clone(), r.note.clone(),
            debit, credit, fmt_rupees(*bal),
        ]));
    }
    let file_name = match customer_id {
        Some(cid) => format!("khata-statement-{cid}.csv"),
        None => "khata-statement.csv".to_string(),
    };
    let path = match write_report_file(dest_dir, &file_name, &lines.join("\n")) { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let artifact = ReportArtifact { path: path.clone(), file_name, mime_type: "text/csv".to_string(), record_count: rows.len() as u32 };
    assert!(Path::new(&artifact.path).exists(), "khata statement must exist");
    PosResult::ok(artifact)
}

#[allow(dead_code)]
fn google_client_id_from_env() -> Option<String> {
    for k in ["GOOGLE_CLIENT_ID", "VITE_GOOGLE_DESKTOP_CLIENT_ID", "VITE_GOOGLE_ANDROID_CLIENT_ID"] {
        if let Ok(v) = std::env::var(k) {
            if !v.trim().is_empty() { return Some(v); }
        }
    }
    None
}

fn percent_encode_component(value: &str) -> String {
    let mut out = String::with_capacity(value.len());
    for b in value.bytes() {
        match b {
            b'A'..=b'Z' | b'a'..=b'z' | b'0'..=b'9' | b'-' | b'_' | b'.' | b'~' => out.push(b as char),
            _ => out.push_str(&format!("%{b:02X}")),
        }
    }
    out
}

fn percent_decode_component(value: &str) -> String {
    let bytes = value.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' && i + 2 < bytes.len() {
            let hex = std::str::from_utf8(&bytes[i + 1..i + 3]).unwrap_or("00");
            if let Ok(v) = u8::from_str_radix(hex, 16) { out.push(v); i += 3; continue; }
        }
        out.push(if bytes[i] == b'+' { b' ' } else { bytes[i] });
        i += 1;
    }
    String::from_utf8_lossy(&out).to_string()
}

fn oauth_pkce_pair() -> (String, String) {
    let verifier = format!("{}{}", Uuid::new_v4().simple(), Uuid::new_v4().simple());
    let mut h = Sha256::new();
    h.update(verifier.as_bytes());
    (verifier.clone(), encode_base64url_no_pad(&h.finalize()))
}

fn open_system_browser(url: &str) {
    #[cfg(not(target_os = "android"))]
    {
        let opener = if cfg!(target_os = "macos") { "open" } else { "xdg-open" };
        let _ = std::process::Command::new(opener).arg(url).stdout(std::process::Stdio::null()).stderr(std::process::Stdio::null()).spawn();
    }
    #[cfg(target_os = "android")]
    { let _ = url; }
}

#[derive(Debug, Clone)]
struct PendingOAuth {
    client_id: String,
    verifier: String,
    redirect_uri: String,
}

fn pending_oauth_slot() -> &'static std::sync::Mutex<Option<PendingOAuth>> {
    static SLOT: std::sync::OnceLock<std::sync::Mutex<Option<PendingOAuth>>> = std::sync::OnceLock::new();
    SLOT.get_or_init(|| std::sync::Mutex::new(None))
}

async fn exchange_oauth_code(state: &DbState, client_id: &str, code: &str, verifier: &str, redirect_uri: &str, token_url: &str, userinfo_url: &str) -> PosResult<GoogleDriveStatus> {
    let client = reqwest::Client::new();
    let resp = client.post(token_url)
        .form(&[("code", code), ("client_id", client_id), ("code_verifier", verifier), ("redirect_uri", redirect_uri), ("grant_type", "authorization_code")])
        .send().await;
    let resp = match resp { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google token exchange failed: {e}")) };
    if !resp.status().is_success() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google token exchange failed");
    }
    let body: serde_json::Value = match resp.json().await { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google token exchange failed: {e}")) };
    let access_token = match body.get("access_token").and_then(|v| v.as_str()) {
        Some(v) if !v.is_empty() => v.to_string(),
        _ => return PosResult::err(PosApiErrorCode::InvalidAmount, "Google token exchange failed"),
    };
    let existing = match store_settings_get_core(state).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let refresh_token = body.get("refresh_token").and_then(|v| v.as_str()).map(|s| s.to_string())
        .filter(|s| !s.is_empty())
        .or_else(|| existing.google_refresh_token.clone())
        .filter(|s| !s.trim().is_empty());
    let refresh_token = match refresh_token {
        Some(v) => v,
        None => return PosResult::err(PosApiErrorCode::InvalidAmount, "Google token exchange returned no refresh token"),
    };
    let user_resp = client.get(userinfo_url).bearer_auth(&access_token).send().await;
    let user_resp = match user_resp { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google userinfo failed: {e}")) };
    if !user_resp.status().is_success() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google userinfo failed");
    }
    let user_body: serde_json::Value = match user_resp.json().await { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google userinfo failed: {e}")) };
    let email = user_body.get("email").and_then(|v| v.as_str()).map(|s| s.to_string())
        .or_else(|| user_body.get("sub").and_then(|v| v.as_str()).map(|s| s.to_string()));
    let input = NewStoreSettings {
        invoice_prefix: None,
        shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
        printer_type: None, printer_name: None, printer_address: None,
        paper_width_mm: None, auto_print: None, round_off_mode: None,
        google_email: email.clone(), google_refresh_token: Some(refresh_token),
        google_client_id: Some(client_id.to_string()),
        clear_printer: None, clear_google_account: None,
    };
    match store_settings_update_core(state, input).await {
        r if r.ok => {
            let saved = r.value.unwrap();
            PosResult::ok(GoogleDriveStatus {
                connected: true,
                email: saved.google_email,
                last_backup_at: saved.last_drive_backup_at,
                last_backup_size_bytes: saved.last_drive_backup_size_bytes,
            })
        }
        r => PosResult { ok: false, value: None, error: r.error },
    }
}

pub async fn google_drive_connect_with_endpoints(state: &DbState, client_id: &str, auth_base: &str, token_url: &str, userinfo_url: &str, bind_addr: &str) -> PosResult<GoogleDriveStatus> {
    if client_id.trim().is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive Client ID not configured");
    }
    use tokio::io::{AsyncReadExt, AsyncWriteExt};
    let (verifier, challenge) = oauth_pkce_pair();
    let state_nonce = Uuid::new_v4().simple().to_string();
    let listener = match tokio::net::TcpListener::bind(bind_addr).await {
        Ok(v) => v,
        Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google OAuth loopback bind failed: {e}")),
    };
    let port = listener.local_addr().map(|a| a.port()).unwrap_or(0);
    let redirect_uri = format!("http://127.0.0.1:{port}/oauth/callback");
    if let Ok(mut slot) = pending_oauth_slot().lock() {
        *slot = Some(PendingOAuth { client_id: client_id.to_string(), verifier: verifier.clone(), redirect_uri: redirect_uri.clone() });
    }
    let auth_url = format!(
        "{}?client_id={}&redirect_uri={}&response_type=code&scope={}&access_type=offline&prompt=consent&code_challenge={}&code_challenge_method=S256&state={}",
        auth_base,
        percent_encode_component(client_id),
        percent_encode_component(&redirect_uri),
        percent_encode_component("https://www.googleapis.com/auth/drive.appdata"),
        percent_encode_component(&challenge),
        percent_encode_component(&state_nonce),
    );
    if let Ok(file) = std::env::var("HALKHATA_OAUTH_URL_FILE") {
        if !file.is_empty() { let _ = std::fs::write(&file, &auth_url); }
    }
    open_system_browser(&auth_url);
    let accepted = tokio::time::timeout(std::time::Duration::from_secs(120), listener.accept()).await;
    let (mut stream, _peer) = match accepted {
        Ok(Ok(pair)) => pair,
        Ok(Err(e)) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google OAuth loopback accept failed: {e}")),
        Err(_) => return PosResult::err(PosApiErrorCode::InvalidAmount, "Google OAuth timed out waiting for browser callback"),
    };
    let mut buf = vec![0u8; 8192];
    let n = match stream.read(&mut buf).await {
        Ok(v) => v,
        Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google OAuth callback read failed: {e}")),
    };
    let request = String::from_utf8_lossy(&buf[..n]).to_string();
    let request_path = request.split_whitespace().nth(1).unwrap_or("").to_string();
    let query = request_path.split('?').nth(1).unwrap_or("");
    let mut code = String::new();
    let mut callback_state = String::new();
    let mut oauth_error = String::new();
    for pair in query.split('&') {
        if let Some((k, v)) = pair.split_once('=') {
            match k {
                "code" => code = percent_decode_component(v),
                "state" => callback_state = percent_decode_component(v),
                "error" => oauth_error = percent_decode_component(v),
                _ => {}
            }
        }
    }
    let confirmation = if !oauth_error.is_empty() || code.is_empty() || callback_state != state_nonce {
        "HTTP/1.1 400 Bad Request\r\nContent-Type: text/html; charset=utf-8\r\nConnection: close\r\n\r\n<html><body>Google Drive connection failed. You can close this tab.</body></html>"
    } else {
        "HTTP/1.1 200 OK\r\nContent-Type: text/html; charset=utf-8\r\nConnection: close\r\n\r\n<html><body>Google Drive connected. You can close this tab and return to Hal-Khata.</body></html>"
    };
    let _ = stream.write_all(confirmation.as_bytes()).await;
    let _ = stream.flush().await;
    if !oauth_error.is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google OAuth failed: {oauth_error}"));
    }
    if callback_state != state_nonce {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google OAuth state mismatch");
    }
    if code.is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google OAuth callback missing code");
    }
    exchange_oauth_code(state, client_id, &code, &verifier, &redirect_uri, token_url, userinfo_url).await
}

pub async fn google_drive_complete_code(state: &DbState, code: &str, client_id: Option<&str>, code_verifier: Option<&str>, redirect_uri: Option<&str>) -> PosResult<GoogleDriveStatus> {
    if code.trim().is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google OAuth code is empty");
    }
    let pending = pending_oauth_slot().lock().ok().and_then(|mut slot| slot.take());
    let settings = match store_settings_get_core(state).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let resolved_client = client_id.map(|s| s.to_string()).filter(|s| !s.trim().is_empty())
        .or_else(|| pending.as_ref().map(|p| p.client_id.clone()))
        .or_else(|| settings.google_client_id.clone())
        .or_else(google_client_id_from_env);
    let resolved_client = match resolved_client {
        Some(v) if !v.trim().is_empty() => v,
        _ => return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive Client ID not configured"),
    };
    let resolved_verifier = code_verifier.map(|s| s.to_string()).filter(|s| !s.trim().is_empty())
        .or_else(|| pending.as_ref().map(|p| p.verifier.clone()));
    let resolved_verifier = match resolved_verifier {
        Some(v) => v,
        None => return PosResult::err(PosApiErrorCode::InvalidAmount, "Google OAuth verifier not available"),
    };
    let resolved_redirect = redirect_uri.map(|s| s.to_string()).filter(|s| !s.trim().is_empty())
        .or_else(|| pending.as_ref().map(|p| p.redirect_uri.clone()))
        .unwrap_or_else(|| "com.halkhata.pos:/oauth2redirect".to_string());
    exchange_oauth_code(state, &resolved_client, code, &resolved_verifier, &resolved_redirect, "https://oauth2.googleapis.com/token", "https://openidconnect.googleapis.com/v1/userinfo").await
}

pub async fn google_drive_connect(state: &DbState, client_id: &str) -> PosResult<GoogleDriveStatus> {
    if client_id.trim().is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive Client ID not configured");
    }
    // Persist the frontend-supplied client ID so later token refreshes do
    // not depend on process env vars.
    let persist = NewStoreSettings {
        invoice_prefix: None,
        shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
        printer_type: None, printer_name: None, printer_address: None,
        paper_width_mm: None, auto_print: None, round_off_mode: None,
        google_email: None, google_refresh_token: None,
        google_client_id: Some(client_id.to_string()),
        clear_printer: None, clear_google_account: None,
    };
    match store_settings_update_core(state, persist).await {
        r if r.ok => {}
        r => return PosResult { ok: false, value: None, error: r.error },
    }
    #[cfg(target_os = "android")]
    {
        let (verifier, challenge) = oauth_pkce_pair();
        let redirect_uri = "com.halkhata.pos:/oauth2redirect";
        if let Ok(mut slot) = pending_oauth_slot().lock() {
            *slot = Some(PendingOAuth { client_id: client_id.to_string(), verifier: verifier.clone(), redirect_uri: redirect_uri.to_string() });
        }
        let auth_url = format!(
            "https://accounts.google.com/o/oauth2/v2/auth?client_id={}&redirect_uri={}&response_type=code&scope={}&access_type=offline&prompt=consent&code_challenge={}&code_challenge_method=S256",
            percent_encode_component(client_id),
            percent_encode_component(redirect_uri),
            percent_encode_component("https://www.googleapis.com/auth/drive.appdata"),
            percent_encode_component(&challenge),
        );
        if let Ok(file) = std::env::var("HALKHATA_OAUTH_URL_FILE") {
            if !file.is_empty() { let _ = std::fs::write(&file, &auth_url); }
        }
        let settings = match store_settings_get_core(state).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
        PosResult::ok(GoogleDriveStatus {
            connected: settings.google_refresh_token.is_some(),
            email: settings.google_email.clone(),
            last_backup_at: settings.last_drive_backup_at.clone(),
            last_backup_size_bytes: settings.last_drive_backup_size_bytes,
        })
    }
    #[cfg(not(target_os = "android"))]
    {
        google_drive_connect_with_endpoints(state, client_id, "https://accounts.google.com/o/oauth2/v2/auth", "https://oauth2.googleapis.com/token", "https://openidconnect.googleapis.com/v1/userinfo", "127.0.0.1:0").await
    }
}

pub async fn google_drive_disconnect(state: &DbState) -> PosResult<()> {
    let input = NewStoreSettings {
        invoice_prefix: None,
        shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
        printer_type: None, printer_name: None, printer_address: None,
        paper_width_mm: None, auto_print: None, round_off_mode: None,
        google_email: None, google_refresh_token: None, google_client_id: None,
        clear_printer: None, clear_google_account: Some(true),
    };
    match store_settings_update_core(state, input).await {
        r if r.ok => PosResult::ok(()),
        r => PosResult { ok: false, value: None, error: r.error },
    }
}

async fn google_access_token_with_endpoints(state: &DbState, token_url: &str) -> PosResult<String> {
    let settings = match store_settings_get_core(state).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let refresh = match &settings.google_refresh_token {
        Some(v) if !v.trim().is_empty() => v.clone(),
        _ => return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive not connected"),
    };
    let client_id = settings.google_client_id.clone().filter(|v| !v.trim().is_empty())
        .or_else(google_client_id_from_env);
    let client_id = match client_id {
        Some(v) => v,
        None => return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive Client ID not configured"),
    };
    let client = reqwest::Client::new();
    let resp = client.post(token_url)
        .form(&[("refresh_token", refresh.as_str()), ("client_id", client_id.as_str()), ("grant_type", "refresh_token")])
        .send().await;
    let resp = match resp { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google token refresh failed: {e}")) };
    if !resp.status().is_success() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google token refresh failed");
    }
    let body: serde_json::Value = match resp.json().await { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google token refresh failed: {e}")) };
    match body.get("access_token").and_then(|v| v.as_str()) {
        Some(t) => PosResult::ok(t.to_string()),
        None => PosResult::err(PosApiErrorCode::InvalidAmount, "Google token refresh failed"),
    }
}

pub async fn google_access_token(state: &DbState) -> PosResult<String> {
    google_access_token_with_endpoints(state, "https://oauth2.googleapis.com/token").await
}

async fn google_drive_backup_now_with_endpoints(state: &DbState, cache_dir: &str, token_url: &str, upload_url: &str) -> PosResult<GoogleDriveBackupInfo> {
    let settings = match store_settings_get_core(state).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    if settings.google_refresh_token.as_deref().map(|v| v.trim().is_empty()).unwrap_or(true) {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive not connected");
    }
    let token = match google_access_token_with_endpoints(state, token_url).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let artifact = match export_backup_file(state, cache_dir).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let bytes = match std::fs::read(&artifact.path) { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("backup read failed: {e}")) };
    let boundary = format!("hal-khata-{}", Uuid::new_v4().simple());
    let metadata = serde_json::json!({"name": artifact.file_name, "parents": ["appDataFolder"]}).to_string();
    let mut body: Vec<u8> = Vec::new();
    body.extend_from_slice(format!("--{boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n{metadata}\r\n").as_bytes());
    body.extend_from_slice(format!("--{boundary}\r\nContent-Type: application/octet-stream\r\n\r\n").as_bytes());
    body.extend_from_slice(&bytes);
    body.extend_from_slice(format!("\r\n--{boundary}--\r\n").as_bytes());
    let client = reqwest::Client::new();
    let resp = client.post(upload_url)
        .bearer_auth(&token)
        .header("Content-Type", format!("multipart/related; boundary={boundary}"))
        .body(body)
        .send().await;
    let resp = match resp { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google Drive upload failed: {e}")) };
    if !resp.status().is_success() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive upload failed");
    }
    let info_json: serde_json::Value = match resp.json().await { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google Drive upload failed: {e}")) };
    let file_id = info_json.get("id").and_then(|v| v.as_str()).unwrap_or("").to_string();
    if file_id.is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive upload failed");
    }
    let now = now_iso();
    let pool = state.pool_snapshot().await;
    let _ = sqlx::query("UPDATE store_settings SET last_drive_backup_at=?, last_drive_backup_size_bytes=? WHERE id='1'")
        .bind(&now).bind(artifact.size_bytes as i64).execute(&pool).await;
    PosResult::ok(GoogleDriveBackupInfo {
        file_id,
        file_name: artifact.file_name.clone(),
        size_bytes: artifact.size_bytes,
        created_at: now,
    })
}

pub async fn google_drive_backup_now(state: &DbState, cache_dir: &str) -> PosResult<GoogleDriveBackupInfo> {
    google_drive_backup_now_with_endpoints(state, cache_dir, "https://oauth2.googleapis.com/token", "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart").await
}

async fn google_drive_list_backups_with_endpoints(state: &DbState, token_url: &str, list_url: &str) -> PosResult<Vec<GoogleDriveBackupInfo>> {
    let settings = match store_settings_get_core(state).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    if settings.google_refresh_token.as_deref().map(|v| v.trim().is_empty()).unwrap_or(true) {
        return PosResult::ok(Vec::new());
    }
    let token = match google_access_token_with_endpoints(state, token_url).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let client = reqwest::Client::new();
    let resp = client.get(list_url)
        .bearer_auth(&token)
        .query(&[("q", "'appDataFolder' in parents and trashed = false"), ("fields", "files(id,name,size,createdTime)"), ("orderBy", "createdTime desc")])
        .send().await;
    let resp = match resp { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google Drive list failed: {e}")) };
    if !resp.status().is_success() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive list failed");
    }
    let body: serde_json::Value = match resp.json().await { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google Drive list failed: {e}")) };
    let mut out = Vec::new();
    if let Some(files) = body.get("files").and_then(|v| v.as_array()) {
        for f in files {
            let size: u64 = f.get("size").and_then(|v| v.as_str()).and_then(|s| s.parse().ok()).or_else(|| f.get("size").and_then(|v| v.as_u64())).unwrap_or(0);
            out.push(GoogleDriveBackupInfo {
                file_id: f.get("id").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                file_name: f.get("name").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                size_bytes: size,
                created_at: f.get("createdTime").and_then(|v| v.as_str()).unwrap_or("").to_string(),
            });
        }
    }
    PosResult::ok(out)
}

pub async fn google_drive_list_backups(state: &DbState) -> PosResult<Vec<GoogleDriveBackupInfo>> {
    google_drive_list_backups_with_endpoints(state, "https://oauth2.googleapis.com/token", "https://www.googleapis.com/drive/v3/files").await
}

async fn google_drive_restore_with_endpoints(state: &DbState, file_id: &str, cache_dir: &str, token_url: &str, download_base: &str) -> PosResult<RestoreResult> {
    let settings = match store_settings_get_core(state).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    if settings.google_refresh_token.as_deref().map(|v| v.trim().is_empty()).unwrap_or(true) {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive not connected");
    }
    if file_id.trim().is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive file id is empty");
    }
    let token = match google_access_token_with_endpoints(state, token_url).await { r if r.ok => r.value.unwrap(), r => return PosResult { ok: false, value: None, error: r.error } };
    let client = reqwest::Client::new();
    let resp = client.get(format!("{download_base}/{file_id}"))
        .bearer_auth(&token)
        .query(&[("alt", "media")])
        .send().await;
    let mut resp = match resp { Ok(v) => v, Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google Drive download failed: {e}")) };
    if !resp.status().is_success() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Google Drive download failed");
    }
    // Bounded chunked download: never accumulate more than MAX+1 bytes.
    let mut bytes: Vec<u8> = Vec::new();
    loop {
        match resp.chunk().await {
            Ok(Some(chunk)) => {
                bytes.extend_from_slice(&chunk);
                if bytes.len() > MAX_BACKUP_ARCHIVE_BYTES {
                    return PosResult::err(PosApiErrorCode::InvalidAmount, "backup archive exceeds size limit");
                }
            }
            Ok(None) => break,
            Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("Google Drive download failed: {e}")),
        }
    }
    if let Err(e) = std::fs::create_dir_all(cache_dir) {
        return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("backup dir create failed: {e}"));
    }
    let dest = Path::new(cache_dir).join(format!("hal-khata-drive-restore-{}.halkhata.gz", Uuid::new_v4().simple()));
    let dest_str = dest.to_string_lossy().to_string();
    if let Err(e) = std::fs::write(&dest, &bytes) {
        return PosResult::err(PosApiErrorCode::InvalidAmount, &format!("backup write failed: {e}"));
    }
    let result = restore_backup_file(state, &dest_str).await;
    let _ = std::fs::remove_file(&dest);
    result
}

pub async fn google_drive_restore(state: &DbState, file_id: &str, cache_dir: &str) -> PosResult<RestoreResult> {
    google_drive_restore_with_endpoints(state, file_id, cache_dir, "https://oauth2.googleapis.com/token", "https://www.googleapis.com/drive/v3/files").await
}

pub async fn invoice_list_core(state: &DbState) -> PosResult<Vec<Invoice>> {
    let pool = state.pool_snapshot().await;
    let ids: Vec<String> = match sqlx::query_scalar("SELECT id FROM invoices ORDER BY created_at DESC, rowid DESC").fetch_all(&pool).await {
        Ok(v) => v,
        Err(e) => return db_err(e),
    };
    let mut out = Vec::new();
    for id in ids {
        match invoice_get_core(state, id).await {
            r if r.ok => out.push(r.value.unwrap()),
            r => return PosResult { ok: false, value: None, error: r.error },
        }
    }
    PosResult::ok(out)
}
pub async fn invoice_get_core(state: &DbState, id: String) -> PosResult<Invoice> {
    let pool = state.pool_snapshot().await;
    #[derive(Debug, FromRow)]
    struct InvRow { id: String, invoice_no: Option<String>, subtotal_paise: i64, gst_paise: i64, cgst_paise: i64, sgst_paise: i64, total_paise: i64, round_off_paise: i64, discount_paise: i64, payment_mode: String, customer_id: Option<String>, created_at: String }
    let row = match sqlx::query_as::<_, InvRow>("SELECT id, invoice_no, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, created_at FROM invoices WHERE id = ?").bind(&id).fetch_optional(&pool).await {
        Ok(Some(r)) => r,
        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Invoice not found"),
        Err(e) => return db_err(e),
    };
    #[derive(Debug, FromRow)]
    struct ItemRow { product_id: String, qty: f64, unit_price_paise: i64, batch_id: Option<String>, cost_price_paise: Option<i64> }
    let items = match sqlx::query_as::<_, ItemRow>("SELECT product_id, qty, unit_price_paise, batch_id, cost_price_paise FROM invoice_items WHERE invoice_id = ? ORDER BY rowid").bind(&id).fetch_all(&pool).await {
        Ok(v) => v.into_iter().map(|r| InvoiceItem { product_id: r.product_id, qty: r.qty, unit_price_paise: r.unit_price_paise, batch_id: r.batch_id, cost_price_paise: r.cost_price_paise }).collect(),
        Err(e) => return db_err(e),
    };
    let pm = match parse_payment_mode(&row.payment_mode) { Ok(m) => m, Err(e) => return from_err(e) };
    PosResult::ok(Invoice { id: row.id, invoice_no: row.invoice_no.unwrap_or_else(|| "INV-0001".to_string()), items, subtotal_paise: row.subtotal_paise, gst_paise: row.gst_paise, cgst_paise: row.cgst_paise, sgst_paise: row.sgst_paise, total_paise: row.total_paise, round_off_paise: row.round_off_paise, discount_paise: row.discount_paise, payment_mode: pm, customer_id: row.customer_id, invoice_type: None, buyer_gstin: None, created_at: row.created_at })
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
// ---------- b-06 Supplier, Purchase Order & Debit Note handlers ----------

fn canonicalize_json(val: &serde_json::Value) -> serde_json::Value {
    match val {
        serde_json::Value::Array(arr) => {
            serde_json::Value::Array(arr.iter().map(canonicalize_json).collect())
        }
        serde_json::Value::Object(map) => {
            let mut keys: Vec<&String> = map.keys().collect();
            keys.sort();
            let mut sorted = serde_json::Map::new();
            for k in keys {
                sorted.insert(k.clone(), canonicalize_json(&map[k]));
            }
            serde_json::Value::Object(sorted)
        }
        other => other.clone(),
    }
}

fn canonical_sha256_hex(val: &serde_json::Value) -> String {
    let canonical = canonicalize_json(val);
    let serialized = serde_json::to_string(&canonical).unwrap_or_default();
    let mut hasher = Sha256::new();
    hasher.update(serialized.as_bytes());
    let digest = hasher.finalize();
    let mut out = String::with_capacity(digest.len() * 2);
    for b in digest {
        out.push_str(&format!("{b:02x}"));
    }
    out
}

fn validate_supplier_qty(qty: f64, unit: Unit) -> Option<PosApiError> {
    if !qty.is_finite() || qty <= 0.0 || qty > MAX_SUPPLIER_QTY {
        return Some(err_code(
            PosApiErrorCode::InvalidQty,
            "Qty must be finite, > 0, and <= 1000000",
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

fn validate_idempotency_key(key: &Option<String>) -> Option<PosApiError> {
    if let Some(k) = key {
        if k.is_empty() || k.len() > MAX_IDEMPOTENCY_KEY_LEN {
            return Some(err_code(
                PosApiErrorCode::InvalidAmount,
                "idempotency_key length must be between 1 and 128",
            ));
        }
    }
    None
}

fn compute_supplier_line_totals(
    qty: f64,
    cost_price_paise: i64,
    gst_rate_bps: i64,
) -> Result<(i64, i64, i64), PosApiError> {
    if cost_price_paise < 0 {
        return Err(err_code(
            PosApiErrorCode::InvalidAmount,
            "cost_price_paise must not be negative",
        ));
    }
    if !GST_RATES_BPS.contains(&gst_rate_bps) {
        return Err(err_code(
            PosApiErrorCode::InvalidGstRate,
            "GST rate must be one of 0, 500, 1200, 1800, 2800 bps",
        ));
    }
    let line_sub_f = (qty * cost_price_paise as f64).round();
    if !line_sub_f.is_finite() || line_sub_f < 0.0 || line_sub_f > (i64::MAX as f64) {
        return Err(err_code(
            PosApiErrorCode::InvalidAmount,
            "line subtotal exceeds representable paise",
        ));
    }
    let line_sub = line_sub_f as i64;
    let line_gst_i128 = ((line_sub as i128 * gst_rate_bps as i128) + 5_000) / 10_000;
    if line_gst_i128 < 0 || line_gst_i128 > i64::MAX as i128 {
        return Err(err_code(
            PosApiErrorCode::InvalidAmount,
            "line GST exceeds representable paise",
        ));
    }
    let line_gst = line_gst_i128 as i64;
    let line_total = line_sub.checked_add(line_gst).ok_or_else(|| {
        err_code(
            PosApiErrorCode::InvalidAmount,
            "line total exceeds representable paise",
        )
    })?;
    Ok((line_sub, line_gst, line_total))
}

async fn supplier_list_core(state: &DbState) -> PosResult<Vec<Supplier>> {
    let rows: Result<Vec<(String, String, Option<String>, Option<String>, i64, i64, String, String)>, sqlx::Error> =
        sqlx::query_as(
            "SELECT id, name, phone, gstin, credit_balance_paise, credit_days, updated_at, device_id \
             FROM suppliers ORDER BY name ASC, id ASC LIMIT ?",
        )
        .bind(b11_pure::MAX_SUPPLIERS_LISTED as i64)
        .fetch_all(&state.pool_snapshot().await)
        .await;
    match rows {
        Ok(list) => PosResult::ok(
            list.into_iter()
                .map(|(id, name, phone, gstin, credit_balance_paise, credit_days, updated_at, device_id)| Supplier {
                    id,
                    name,
                    phone,
                    gstin,
                    credit_balance_paise,
                    credit_days,
                    updated_at,
                    device_id,
                })
                .collect(),
        ),
        Err(e) => db_err(e),
    }
}

async fn supplier_add_core(state: &DbState, input: NewSupplier) -> PosResult<Supplier> {
    let name = input.name.trim().to_string();
    if name.is_empty() {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "Supplier name is required");
    }
    let credit_days = input.credit_days.unwrap_or(0);
    if !(0..=b11_pure::MAX_CREDIT_DAYS).contains(&credit_days) {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "credit_days must be between 0 and 365",
        );
    }
    let opening_due_paise = input.opening_due_paise.unwrap_or(0);
    if opening_due_paise < 0 {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "opening_due_paise must be >= 0",
        );
    }
    let now = now_iso();
    let supplier = Supplier {
        id: new_id(),
        name,
        phone: input.phone.and_then(|p| {
            let t = p.trim().to_string();
            if t.is_empty() { None } else { Some(t) }
        }),
        gstin: input.gstin.and_then(|g| {
            let t = g.trim().to_string();
            if t.is_empty() { None } else { Some(t) }
        }),
        credit_balance_paise: opening_due_paise,
        credit_days,
        updated_at: now.clone(),
        device_id: DEVICE_ID.to_string(),
    };
    let pool = state.pool_snapshot().await;
    let mut conn = match pool.acquire().await {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    if let Err(e) = sqlx::query("BEGIN IMMEDIATE").execute(&mut *conn).await {
        return db_err(e);
    }
    if let Err(e) = sqlx::query(
        "INSERT INTO suppliers (id, name, phone, gstin, credit_balance_paise, credit_days, updated_at, device_id) \
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .bind(&supplier.id)
    .bind(&supplier.name)
    .bind(&supplier.phone)
    .bind(&supplier.gstin)
    .bind(supplier.credit_balance_paise)
    .bind(supplier.credit_days)
    .bind(&supplier.updated_at)
    .bind(&supplier.device_id)
    .execute(&mut *conn)
    .await
    {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }
    if opening_due_paise > 0 {
        if let Err(e) = sqlx::query(
            "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) \
             VALUES (?, ?, ?, 'charge', 'Opening balance', ?, ?)",
        )
        .bind(new_id())
        .bind(&supplier.id)
        .bind(opening_due_paise)
        .bind(&now)
        .bind(&supplier.device_id)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }
    }
    if let Err(e) = sqlx::query("COMMIT").execute(&mut *conn).await {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }
    PosResult::ok(supplier)
}

async fn supplier_dues_list_core(
    state: &DbState,
    supplier_id: String,
) -> PosResult<Vec<SupplierDuesEntry>> {
    let pool = state.pool_snapshot().await;
    let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM suppliers WHERE id = ?")
        .bind(&supplier_id)
        .fetch_one(&pool)
        .await
    {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    if count == 0 {
        return PosResult::err(PosApiErrorCode::NotFound, "Supplier not found");
    }
    let rows: Result<Vec<(String, String, i64, String, String, String)>, sqlx::Error> =
        sqlx::query_as(
            "SELECT id, supplier_id, amount_paise, kind, note, created_at \
             FROM supplier_dues_khata WHERE supplier_id = ? ORDER BY created_at DESC, id DESC",
        )
        .bind(&supplier_id)
        .fetch_all(&pool)
        .await;
    match rows {
        Ok(list) => PosResult::ok(
            list.into_iter()
                .map(|(id, supplier_id, amount_paise, kind, note, created_at)| SupplierDuesEntry {
                    id,
                    supplier_id,
                    amount_paise,
                    kind,
                    note,
                    created_at,
                })
                .collect(),
        ),
        Err(e) => db_err(e),
    }
}

// ---------- b-11 supplier credit allocation helpers / cores ----------

fn b11_map_alloc_err(e: sqlx::Error) -> PosApiError {
    let s = e.to_string();
    if s.contains("cross-supplier allocation rejected") {
        err_code(PosApiErrorCode::InvalidAmount, "cross-supplier allocation rejected")
    } else if s.contains("append-only") {
        err_code(PosApiErrorCode::InvalidAmount, "supplier_payment_allocations is append-only")
    } else {
        err_code(PosApiErrorCode::InvalidAmount, &format!("db error: {e}"))
    }
}

async fn b11_supplier_row(
    conn: &mut SqliteConnection,
    supplier_id: &str,
) -> Result<Option<(String, i64)>, PosApiError> {
    sqlx::query_as("SELECT name, credit_balance_paise FROM suppliers WHERE id = ?")
        .bind(supplier_id)
        .fetch_optional(&mut *conn)
        .await
        .map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("db error: {e}")))
}

async fn b11_open_pos(
    conn: &mut SqliteConnection,
    supplier_id: &str,
) -> Result<Vec<b11_pure::OpenPoRef>, PosApiError> {
    let rows: Vec<(String, i64, Option<String>, String)> = sqlx::query_as(
        "SELECT p.id, (p.total_paise - COALESCE((SELECT SUM(a.amount_paise) FROM supplier_payment_allocations a WHERE a.po_id = p.id), 0)), p.due_date, p.created_at \
         FROM purchase_orders p WHERE p.supplier_id = ? ORDER BY p.created_at ASC, p.id ASC",
    )
    .bind(supplier_id)
    .fetch_all(&mut *conn)
    .await
    .map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("db error: {e}")))?;
    Ok(rows.into_iter().map(|(po_id, open_balance_paise, due_date, created_at)| b11_pure::OpenPoRef {
        po_id,
        open_balance_paise,
        due_date,
        created_at,
    }).collect())
}

async fn b11_check_alloc_cap(conn: &mut SqliteConnection, po_id: &str) -> Result<(), PosApiError> {
    let count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM supplier_payment_allocations WHERE po_id = ?")
        .bind(po_id)
        .fetch_one(&mut *conn)
        .await
        .map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("db error: {e}")))?;
    if count >= b11_pure::MAX_ALLOCATIONS_PER_PO as i64 {
        return Err(err_code(PosApiErrorCode::InvalidAmount, "Too many allocations for purchase order"));
    }
    Ok(())
}

async fn b11_plan_lines(
    conn: &mut SqliteConnection,
    supplier_id: &str,
    amount_paise: i64,
    allocations: Option<&[SupplierPaymentAllocationInput]>,
) -> Result<Vec<SupplierSettlementLine>, PosApiError> {
    let open_pos = b11_open_pos(conn, supplier_id).await?;
    if let Some(lines_in) = allocations {
        if lines_in.len() > b11_pure::MAX_DRAWER_ITEMS {
            return Err(err_code(PosApiErrorCode::InvalidAmount, "Too many allocation lines"));
        }
        let mut seen = std::collections::HashSet::new();
        let mut sum: i64 = 0;
        for a in lines_in {
            if !seen.insert(a.po_id.clone()) {
                return Err(err_code(PosApiErrorCode::InvalidAmount, "Duplicate purchase order in allocations"));
            }
            sum = sum.checked_add(a.amount_paise).ok_or_else(|| {
                err_code(PosApiErrorCode::InvalidAmount, "Allocations must sum to amount_paise")
            })?;
        }
        if sum != amount_paise {
            return Err(err_code(PosApiErrorCode::InvalidAmount, "Allocations must sum to amount_paise"));
        }
        let mut lines = Vec::with_capacity(lines_in.len());
        for a in lines_in {
            if a.amount_paise <= 0 {
                return Err(err_code(PosApiErrorCode::InvalidAmount, "Allocation amount must be greater than 0"));
            }
            let po = open_pos.iter().find(|p| p.po_id == a.po_id);
            let po = match po {
                Some(p) => p,
                None => {
                    let exists: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM purchase_orders WHERE id = ?")
                        .bind(&a.po_id)
                        .fetch_one(&mut *conn)
                        .await
                        .map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("db error: {e}")))?;
                    return Err(if exists > 0 {
                        err_code(PosApiErrorCode::NotFound, "Purchase order not found for supplier")
                    } else {
                        err_code(PosApiErrorCode::NotFound, "Purchase order not found")
                    });
                }
            };
            if a.amount_paise > po.open_balance_paise {
                return Err(err_code(PosApiErrorCode::InsufficientDues, "Allocation exceeds purchase order open balance"));
            }
            b11_check_alloc_cap(conn, &a.po_id).await?;
            lines.push(SupplierSettlementLine {
                po_id: po.po_id.clone(),
                open_balance_paise: po.open_balance_paise,
                allocate_paise: a.amount_paise,
                due_date: po.due_date.clone(),
                created_at: po.created_at.clone(),
            });
        }
        Ok(lines)
    } else {
        let planned = b11_pure::plan_fifo_allocations(&open_pos, amount_paise).map_err(|e| match e {
            "insufficient_dues" => err_code(PosApiErrorCode::InsufficientDues, "Payment exceeds outstanding supplier dues"),
            "Too many allocation lines" => err_code(PosApiErrorCode::InvalidAmount, "Too many allocation lines"),
            other => err_code(PosApiErrorCode::InvalidAmount, other),
        })?;
        let mut lines = Vec::with_capacity(planned.len());
        for p in planned {
            b11_check_alloc_cap(conn, &p.po_id).await?;
            lines.push(SupplierSettlementLine {
                po_id: p.po_id,
                open_balance_paise: p.open_balance_paise,
                allocate_paise: p.allocate_paise,
                due_date: p.due_date,
                created_at: p.created_at,
            });
        }
        Ok(lines)
    }
}

async fn b11_insert_allocations(
    conn: &mut SqliteConnection,
    khata_entry_id: &str,
    debit_note_id: Option<&str>,
    lines: &[SupplierSettlementLine],
    now: &str,
) -> Result<Vec<SupplierPaymentAllocation>, PosApiError> {
    let khata_count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM supplier_dues_khata WHERE id = ?")
        .bind(khata_entry_id)
        .fetch_one(&mut *conn)
        .await
        .map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("db error: {e}")))?;
    if khata_count == 0 {
        return Err(err_code(PosApiErrorCode::NotFound, "Supplier dues entry not found"));
    }
    if let Some(dn_id) = debit_note_id {
        let dn_count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM debit_notes WHERE id = ?")
            .bind(dn_id)
            .fetch_one(&mut *conn)
            .await
            .map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("db error: {e}")))?;
        if dn_count == 0 {
            return Err(err_code(PosApiErrorCode::NotFound, "Debit note not found"));
        }
    }
    let mut out = Vec::with_capacity(lines.len());
    for line in lines {
        let po_count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM purchase_orders WHERE id = ?")
            .bind(&line.po_id)
            .fetch_one(&mut *conn)
            .await
            .map_err(|e| err_code(PosApiErrorCode::InvalidAmount, &format!("db error: {e}")))?;
        if po_count == 0 {
            return Err(err_code(PosApiErrorCode::NotFound, "Purchase order not found"));
        }
        let alloc = SupplierPaymentAllocation {
            id: new_id(),
            khata_entry_id: khata_entry_id.to_string(),
            po_id: line.po_id.clone(),
            debit_note_id: debit_note_id.map(|s| s.to_string()),
            amount_paise: line.allocate_paise,
            created_at: now.to_string(),
        };
        sqlx::query("INSERT INTO supplier_payment_allocations (id, khata_entry_id, po_id, debit_note_id, amount_paise, created_at) VALUES (?, ?, ?, ?, ?, ?)")
            .bind(&alloc.id)
            .bind(&alloc.khata_entry_id)
            .bind(&alloc.po_id)
            .bind(&alloc.debit_note_id)
            .bind(alloc.amount_paise)
            .bind(&alloc.created_at)
            .execute(&mut *conn)
            .await
            .map_err(b11_map_alloc_err)?;
        out.push(alloc);
    }
    Ok(out)
}

async fn supplier_payment_preview_core(
    state: &DbState,
    supplier_id: String,
    amount_paise: i64,
    allocations: Option<Vec<SupplierPaymentAllocationInput>>,
) -> PosResult<SupplierSettlementPreview> {
    if amount_paise <= 0 {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "amount_paise must be greater than 0");
    }
    let pool = state.pool_snapshot().await;
    let mut conn = match pool.acquire().await {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    let (_name, balance) = match b11_supplier_row(&mut conn, &supplier_id).await {
        Ok(Some(row)) => row,
        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Supplier not found"),
        Err(e) => return PosResult::err(e.code, e.message),
    };
    let lines = match b11_plan_lines(&mut conn, &supplier_id, amount_paise, allocations.as_deref()).await {
        Ok(l) => l,
        Err(e) => return PosResult::err(e.code, e.message),
    };
    if amount_paise > balance {
        return PosResult::err(PosApiErrorCode::InsufficientDues, "Payment exceeds outstanding supplier dues");
    }
    PosResult::ok(SupplierSettlementPreview {
        allocated_bill_nos: lines.iter().map(|l| l.po_id.clone()).collect(),
        supplier_id,
        previous_due_paise: balance,
        paid_today_paise: amount_paise,
        remaining_due_paise: balance - amount_paise,
        lines,
    })
}

async fn supplier_payment_record_allocated_core(
    state: &DbState,
    supplier_id: String,
    amount_paise: i64,
    note: Option<String>,
    allocations: Option<Vec<SupplierPaymentAllocationInput>>,
) -> PosResult<SupplierPaymentVoucher> {
    if amount_paise <= 0 {
        return PosResult::err(PosApiErrorCode::InvalidAmount, "amount_paise must be greater than 0");
    }
    let pool = state.pool_snapshot().await;
    let mut conn = match pool.acquire().await {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    if let Err(e) = sqlx::query("BEGIN IMMEDIATE").execute(&mut *conn).await {
        return db_err(e);
    }
    macro_rules! rollback_err {
        ($e:expr) => {{
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            let e: PosApiError = $e;
            return PosResult::err(e.code, e.message);
        }};
    }
    let (supplier_name, previous_due) = match b11_supplier_row(&mut conn, &supplier_id).await {
        Ok(Some(row)) => row,
        Ok(None) => {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return PosResult::err(PosApiErrorCode::NotFound, "Supplier not found");
        }
        Err(e) => rollback_err!(e),
    };
    let lines = match b11_plan_lines(&mut conn, &supplier_id, amount_paise, allocations.as_deref()).await {
        Ok(l) => l,
        Err(e) => rollback_err!(e),
    };
    if amount_paise > previous_due {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return PosResult::err(PosApiErrorCode::InsufficientDues, "Payment exceeds outstanding supplier dues");
    }
    let now = now_iso();
    let entry = SupplierDuesEntry {
        id: new_id(),
        supplier_id: supplier_id.clone(),
        amount_paise,
        kind: "payment".to_string(),
        note: note.unwrap_or_default(),
        created_at: now.clone(),
    };
    if let Err(e) = sqlx::query(
        "UPDATE suppliers SET credit_balance_paise = credit_balance_paise - ?, updated_at = ? WHERE id = ?",
    )
    .bind(amount_paise)
    .bind(&now)
    .bind(&supplier_id)
    .execute(&mut *conn)
    .await
    {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }
    if let Err(e) = sqlx::query(
        "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) \
         VALUES (?, ?, ?, 'payment', ?, ?, ?)",
    )
    .bind(&entry.id)
    .bind(&entry.supplier_id)
    .bind(entry.amount_paise)
    .bind(&entry.note)
    .bind(&entry.created_at)
    .bind(DEVICE_ID)
    .execute(&mut *conn)
    .await
    {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }
    let alloc_rows = match b11_insert_allocations(&mut conn, &entry.id, None, &lines, &now).await {
        Ok(rows) => rows,
        Err(e) => rollback_err!(e),
    };
    if let Err(e) = sqlx::query("COMMIT").execute(&mut *conn).await {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }
    PosResult::ok(SupplierPaymentVoucher {
        allocated_bill_nos: lines.iter().map(|l| l.po_id.clone()).collect(),
        entry,
        supplier_name,
        previous_due_paise: previous_due,
        paid_today_paise: amount_paise,
        remaining_due_paise: previous_due - amount_paise,
        allocations: alloc_rows,
        created_at: now,
    })
}

async fn supplier_payment_record_core(
    state: &DbState,
    supplier_id: String,
    amount_paise: i64,
    note: Option<String>,
) -> PosResult<SupplierDuesEntry> {
    match supplier_payment_record_allocated_core(state, supplier_id, amount_paise, note, None).await {
        r if r.ok => PosResult::ok(r.value.unwrap().entry),
        r => {
            let e = r.error.unwrap();
            PosResult::err(e.code, e.message)
        }
    }
}

async fn supplier_credit_dashboard_core(
    state: &DbState,
    today_utc_yyyymmdd: &str,
) -> PosResult<SupplierCreditDashboard> {
    let pool = state.pool_snapshot().await;
    let suppliers: Vec<(String, String, i64)> = match sqlx::query_as(
        "SELECT id, name, credit_balance_paise FROM suppliers ORDER BY name ASC, id ASC LIMIT ?",
    )
    .bind(b11_pure::MAX_SUPPLIERS_LISTED as i64)
    .fetch_all(&pool)
    .await
    {
        Ok(r) => r,
        Err(e) => return db_err(e),
    };
    let rows: Vec<(String, String, i64, Option<String>, String)> = match sqlx::query_as(
        "SELECT p.supplier_id, p.id, (p.total_paise - COALESCE((SELECT SUM(a.amount_paise) FROM supplier_payment_allocations a WHERE a.po_id = p.id), 0)), p.due_date, p.created_at \
         FROM purchase_orders p ORDER BY p.created_at ASC, p.id ASC",
    )
    .fetch_all(&pool)
    .await
    {
        Ok(r) => r,
        Err(e) => return db_err(e),
    };
    let mut by_supplier: std::collections::HashMap<String, Vec<b11_pure::OpenPoRef>> = std::collections::HashMap::new();
    let mut all_refs: Vec<b11_pure::OpenPoRef> = Vec::new();
    for (supplier_id, po_id, open_balance_paise, due_date, created_at) in rows {
        let r = b11_pure::OpenPoRef { po_id, open_balance_paise, due_date, created_at };
        by_supplier.entry(supplier_id).or_default().push(r.clone());
        all_refs.push(r);
    }
    let total = b11_pure::bucket_overdue_pos(&all_refs, today_utc_yyyymmdd);
    let mut total_payables_due_paise: i64 = 0;
    let mut summaries = Vec::new();
    for (supplier_id, name, credit_balance_paise) in &suppliers {
        let s = by_supplier
            .get(supplier_id)
            .map(|refs| b11_pure::bucket_overdue_pos(refs, today_utc_yyyymmdd));
        let po_due_paise = s.as_ref().map_or(0, |b| b.payables_due_paise);
        let due_paise = (*credit_balance_paise).max(po_due_paise).max(0);
        total_payables_due_paise = total_payables_due_paise.saturating_add(due_paise);
        if due_paise <= 0 {
            continue;
        }
        summaries.push(SupplierCreditSummary {
            supplier_id: supplier_id.clone(),
            name: name.clone(),
            payables_due_paise: due_paise,
            overdue_over_90_paise: s.as_ref().map_or(0, |b| b.overdue_over_90_paise),
            due_date_missing_po_count: s.as_ref().map_or(0, |b| b.due_date_missing_po_count),
        });
    }
    PosResult::ok(SupplierCreditDashboard {
        payables_due_paise: total_payables_due_paise,
        overdue_over_90_paise: total.overdue_over_90_paise,
        due_date_missing_po_count: total.due_date_missing_po_count,
        overdue_buckets: total.overdue_buckets.into_iter().map(|b| OverdueBucket {
            label: b.label,
            min_days: b.min_days,
            max_days: b.max_days,
            amount_paise: b.amount_paise,
        }).collect(),
        suppliers: summaries,
    })
}

async fn purchase_order_create_core(
    state: &DbState,
    input: NewPurchaseOrder,
) -> PosResult<PurchaseOrder> {
    if input.items.is_empty() || input.items.len() > MAX_SUPPLIER_ITEMS {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "items must be non-empty and <= 500",
        );
    }
    if let Some(cd) = input.credit_days {
        if !(0..=b11_pure::MAX_CREDIT_DAYS).contains(&cd) {
            return PosResult::err(
                PosApiErrorCode::InvalidAmount,
                "credit_days must be between 0 and 365",
            );
        }
    }
    if let Some(e) = validate_idempotency_key(&input.idempotency_key) {
        return PosResult::err(e.code, e.message);
    }

    let pool = state.pool_snapshot().await;
    let mut conn = match pool.acquire().await {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    if let Err(e) = sqlx::query("BEGIN IMMEDIATE").execute(&mut *conn).await {
        return db_err(e);
    }

    let supplier_credit_days = if let Some(ref sid) = input.supplier_id {
        let sup_credit_days: Result<Option<i64>, sqlx::Error> =
            sqlx::query_scalar("SELECT credit_days FROM suppliers WHERE id = ?")
                .bind(sid)
                .fetch_optional(&mut *conn)
                .await;
        match sup_credit_days {
            Ok(Some(cd)) => cd,
            Ok(None) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(PosApiErrorCode::NotFound, "Supplier not found");
            }
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
        }
    } else {
        if input.credit_days.unwrap_or(0) > 0 {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return PosResult::err(
                PosApiErrorCode::InvalidAmount,
                "Cash PO (no supplier) must have credit_days = 0",
            );
        }
        0
    };
    let resolved_credit_days = if input.supplier_id.is_some() {
        input.credit_days.unwrap_or(supplier_credit_days)
    } else {
        0
    };
    if !(0..=b11_pure::MAX_CREDIT_DAYS).contains(&resolved_credit_days) {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "credit_days must be between 0 and 365",
        );
    }
    let payload_val = serde_json::json!({
        "supplier_id": input.supplier_id,
        "items": input.items,
        "credit_days": resolved_credit_days,
    });
    let payload_hash = canonical_sha256_hex(&payload_val);

    if let Some(ref key) = input.idempotency_key {
        let existing: Result<Option<(String, String)>, sqlx::Error> = sqlx::query_as(
            "SELECT payload_hash, reference_id FROM idempotency_keys WHERE domain = 'purchase_order' AND key = ?",
        )
        .bind(key)
        .fetch_optional(&mut *conn)
        .await;
        match existing {
            Ok(Some((stored_hash, ref_id))) => {
                if stored_hash != payload_hash {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return PosResult::err(
                        PosApiErrorCode::IdempotencyConflict,
                        "idempotency_key reused with different payload",
                    );
                }
                let po_row: Result<Option<(String, Option<String>, i64, i64, i64, Option<i64>, Option<String>, i64, Option<String>, String)>, sqlx::Error> =
                    sqlx::query_as(
                        "SELECT p.id, p.supplier_id, p.subtotal_paise, p.gst_paise, p.total_paise, p.credit_days, p.due_date, (p.total_paise - COALESCE((SELECT SUM(a.amount_paise) FROM supplier_payment_allocations a WHERE a.po_id = p.id), 0)), p.idempotency_key, p.created_at \
                         FROM purchase_orders p WHERE p.id = ?",
                    )
                    .bind(&ref_id)
                    .fetch_optional(&mut *conn)
                    .await;
                let _ = sqlx::query("COMMIT").execute(&mut *conn).await;
                return match po_row {
                    Ok(Some((id, supplier_id, subtotal_paise, gst_paise, total_paise, credit_days, due_date, open_balance_paise, idempotency_key, created_at))) => {
                        PosResult::ok(PurchaseOrder {
                            id,
                            supplier_id,
                            subtotal_paise,
                            gst_paise,
                            total_paise,
                            credit_days,
                            due_date,
                            open_balance_paise,
                            idempotency_key,
                            created_at,
                        })
                    }
                    Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Referenced purchase order not found"),
                    Err(e) => db_err(e),
                };
            }
            Ok(None) => {}
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
        }
    }

    struct ValidatedPoItem {
        product_id: String,
        sku: String,
        batch_id: Option<String>,
        sellable_qty: f64,
        cost_price_paise: i64,
        effective_unit_cost_paise: i64,
        gst_rate_bps: i64,
        line_total_paise: i64,
        case_qty: Option<f64>,
        pack_size: f64,
        discount_bps: i64,
        free_qty: f64,
    }
    let mut validated: Vec<ValidatedPoItem> = Vec::with_capacity(input.items.len());
    let mut subtotal_paise: i64 = 0;
    let mut gst_paise: i64 = 0;
    let mut pending_new_batches: std::collections::HashMap<String, i64> =
        std::collections::HashMap::new();

    for item in &input.items {
        let prod_row: Result<Option<(String, String)>, sqlx::Error> =
            sqlx::query_as("SELECT sku, unit FROM products WHERE id = ?")
                .bind(&item.product_id)
                .fetch_optional(&mut *conn)
                .await;
        let (sku, unit_str) = match prod_row {
            Ok(Some(pair)) => pair,
            Ok(None) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
            }
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
        };
        let has_b2b_fields = item.case_qty.is_some()
            || item.pack_size.is_some()
            || item.discount_bps.is_some()
            || item.free_qty.is_some();
        let pack_size = item.pack_size.unwrap_or(1.0);
        let discount_bps = item.discount_bps.unwrap_or(0);
        let free_qty = item.free_qty.unwrap_or(0.0);
        let (line_sub, line_gst, line_total, sellable_qty, effective_unit_cost_paise) =
            if has_b2b_fields {
                let po_line = match b13_pure::compute_po_line(
                    item.case_qty,
                    pack_size,
                    item.qty,
                    free_qty,
                    item.cost_price_paise,
                    discount_bps,
                    item.gst_rate_bps,
                ) {
                    Ok(p) => p,
                    Err(e) => {
                        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                        return PosResult::err(PosApiErrorCode::InvalidAmount, format!("{e:?}"));
                    }
                };
                if let Some(e) = validate_supplier_qty(po_line.sellable_qty, Unit::from_db(&unit_str)) {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return PosResult::err(e.code, e.message);
                }
                (
                    po_line.paid_subtotal_paise,
                    po_line.gst_paise,
                    po_line.line_total_paise,
                    po_line.sellable_qty,
                    po_line.effective_unit_cost_paise,
                )
            } else {
                if let Some(e) = validate_supplier_qty(item.qty, Unit::from_db(&unit_str)) {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return PosResult::err(e.code, e.message);
                }
                let (s, g, t) = match compute_supplier_line_totals(
                    item.qty,
                    item.cost_price_paise,
                    item.gst_rate_bps,
                ) {
                    Ok(v) => v,
                    Err(e) => {
                        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                        return PosResult::err(e.code, e.message);
                    }
                };
                (s, g, t, item.qty, item.cost_price_paise)
            };
        if let Some(ref bid) = item.batch_id {
            let b_exists: Result<i64, sqlx::Error> = sqlx::query_scalar(
                "SELECT COUNT(*) FROM product_batches WHERE id = ? AND product_id = ?",
            )
            .bind(bid)
            .bind(&item.product_id)
            .fetch_one(&mut *conn)
            .await;
            match b_exists {
                Ok(0) => {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return PosResult::err(PosApiErrorCode::NotFound, "Batch not found for product");
                }
                Err(e) => {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return db_err(e);
                }
                Ok(_) => {}
            }
        } else {
            let existing_batches: i64 = match sqlx::query_scalar(
                "SELECT COUNT(*) FROM product_batches WHERE product_id = ?",
            )
            .bind(&item.product_id)
            .fetch_one(&mut *conn)
            .await
            {
                Ok(c) => c,
                Err(e) => {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return db_err(e);
                }
            };
            let entry = pending_new_batches
                .entry(item.product_id.clone())
                .or_insert(0);
            if existing_batches + *entry >= MAX_BATCHES_PER_PRODUCT {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(
                    PosApiErrorCode::InvalidAmount,
                    "Maximum batches per product reached (100)",
                );
            }
            *entry += 1;
        }
        subtotal_paise = match subtotal_paise.checked_add(line_sub) {
            Some(v) => v,
            None => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(PosApiErrorCode::InvalidAmount, "subtotal overflow");
            }
        };
        gst_paise = match gst_paise.checked_add(line_gst) {
            Some(v) => v,
            None => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(PosApiErrorCode::InvalidAmount, "gst overflow");
            }
        };
        validated.push(ValidatedPoItem {
            product_id: item.product_id.clone(),
            sku,
            batch_id: item.batch_id.clone(),
            sellable_qty,
            cost_price_paise: item.cost_price_paise,
            effective_unit_cost_paise,
            gst_rate_bps: item.gst_rate_bps,
            line_total_paise: line_total,
            case_qty: item.case_qty,
            pack_size,
            discount_bps,
            free_qty,
        });
    }

    let total_paise = match subtotal_paise.checked_add(gst_paise) {
        Some(v) => v,
        None => {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return PosResult::err(PosApiErrorCode::InvalidAmount, "total overflow");
        }
    };

    let now = now_iso();
    let due_date = if input.supplier_id.is_some() {
        Some(b11_pure::compute_due_date(&now, resolved_credit_days))
    } else {
        None
    };
    let po = PurchaseOrder {
        id: new_id(),
        supplier_id: input.supplier_id.clone(),
        subtotal_paise,
        gst_paise,
        total_paise,
        credit_days: Some(resolved_credit_days),
        due_date: due_date.clone(),
        open_balance_paise: if input.supplier_id.is_some() { total_paise } else { 0 },
        idempotency_key: input.idempotency_key.clone(),
        created_at: now.clone(),
    };

    if let Err(e) = sqlx::query(
        "INSERT INTO purchase_orders (id, supplier_id, subtotal_paise, gst_paise, total_paise, credit_days, due_date, idempotency_key, created_at, device_id) \
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .bind(&po.id)
    .bind(&po.supplier_id)
    .bind(po.subtotal_paise)
    .bind(po.gst_paise)
    .bind(po.total_paise)
    .bind(po.credit_days)
    .bind(&due_date)
    .bind(&po.idempotency_key)
    .bind(&po.created_at)
    .bind(DEVICE_ID)
    .execute(&mut *conn)
    .await
    {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }

    for item in validated {
        let final_batch_id = if let Some(bid) = item.batch_id {
            if let Err(e) = sqlx::query(
                "UPDATE product_batches SET qty_remaining = qty_remaining + ?, qty_received = qty_received + ? WHERE id = ?",
            )
            .bind(item.sellable_qty)
            .bind(item.sellable_qty)
            .bind(&bid)
            .execute(&mut *conn)
            .await
            {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
            bid
        } else {
            let mut seq: i64 = match sqlx::query_scalar::<_, i64>(
                "SELECT COUNT(*) FROM product_batches WHERE product_id = ?",
            )
            .bind(&item.product_id)
            .fetch_one(&mut *conn)
            .await
            {
                Ok(c) => c + 1,
                Err(e) => {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return db_err(e);
                }
            };
            let batch_code = loop {
                let candidate = generate_batch_code(&item.sku, seq as u32);
                let taken: i64 = match sqlx::query_scalar(
                    "SELECT COUNT(*) FROM product_batches WHERE batch_code = ?",
                )
                .bind(&candidate)
                .fetch_one(&mut *conn)
                .await
                {
                    Ok(c) => c,
                    Err(e) => {
                        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                        return db_err(e);
                    }
                };
                if taken == 0 {
                    break candidate;
                }
                seq += 1;
            };
            let bid = new_id();
            if let Err(e) = sqlx::query(
                "INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, purchase_order_id, qty_received, qty_remaining, expiry_date, created_at) \
                 VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?)",
            )
            .bind(&bid)
            .bind(&item.product_id)
            .bind(&batch_code)
            .bind(item.effective_unit_cost_paise)
            .bind(&po.id)
            .bind(item.sellable_qty)
            .bind(item.sellable_qty)
            .bind(&now)
            .execute(&mut *conn)
            .await
            {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
            bid
        };

        if let Err(e) = sqlx::query(
            "UPDATE products SET stock_qty = stock_qty + ?, updated_at = ? WHERE id = ?",
        )
        .bind(item.sellable_qty)
        .bind(&now)
        .bind(&item.product_id)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }

        if let Err(e) = sqlx::query(
            "INSERT INTO purchase_order_items (id, purchase_order_id, product_id, batch_id, qty, cost_price_paise, gst_rate_bps, line_total_paise, case_qty, pack_size, discount_bps, free_qty) \
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        )
        .bind(new_id())
        .bind(&po.id)
        .bind(&item.product_id)
        .bind(&final_batch_id)
        .bind(item.sellable_qty)
        .bind(item.cost_price_paise)
        .bind(item.gst_rate_bps)
        .bind(item.line_total_paise)
        .bind(item.case_qty)
        .bind(item.pack_size)
        .bind(item.discount_bps)
        .bind(item.free_qty)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }

        if let Err(e) = sqlx::query(
            "INSERT INTO stock_ledger (id, product_id, delta_qty, kind, ref_id, created_at, device_id) \
             VALUES (?, ?, ?, 'purchase', ?, ?, ?)",
        )
        .bind(new_id())
        .bind(&item.product_id)
        .bind(item.sellable_qty)
        .bind(&po.id)
        .bind(&now)
        .bind(DEVICE_ID)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }
    }

    if let Some(ref sid) = po.supplier_id {
        if let Err(e) = sqlx::query(
            "UPDATE suppliers SET credit_balance_paise = credit_balance_paise + ?, updated_at = ? WHERE id = ?",
        )
        .bind(po.total_paise)
        .bind(&now)
        .bind(sid)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }

        if po.total_paise > 0 {
            if let Err(e) = sqlx::query(
                "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) \
                 VALUES (?, ?, ?, 'charge', ?, ?, ?)",
            )
            .bind(new_id())
            .bind(sid)
            .bind(po.total_paise)
            .bind(format!("PO {}", po.id))
            .bind(&now)
            .bind(DEVICE_ID)
            .execute(&mut *conn)
            .await
            {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
        }
    }

    if let Some(ref key) = po.idempotency_key {
        if let Err(e) = sqlx::query(
            "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) \
             VALUES ('purchase_order', ?, ?, ?, ?)",
        )
        .bind(key)
        .bind(&payload_hash)
        .bind(&po.id)
        .bind(&now)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }
    }

    if let Err(e) = sqlx::query("COMMIT").execute(&mut *conn).await {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }
    PosResult::ok(po)
}

async fn purchase_order_list_core(state: &DbState) -> PosResult<Vec<PurchaseOrder>> {
    let rows: Result<Vec<(String, Option<String>, i64, i64, i64, Option<i64>, Option<String>, i64, Option<String>, String)>, sqlx::Error> =
        sqlx::query_as(
            "SELECT p.id, p.supplier_id, p.subtotal_paise, p.gst_paise, p.total_paise, p.credit_days, p.due_date, CASE WHEN p.supplier_id IS NULL THEN 0 ELSE (p.total_paise - COALESCE((SELECT SUM(a.amount_paise) FROM supplier_payment_allocations a WHERE a.po_id = p.id), 0)) END, p.idempotency_key, p.created_at \
             FROM purchase_orders p ORDER BY p.created_at DESC, p.id DESC",
        )
        .fetch_all(&state.pool_snapshot().await)
        .await;
    match rows {
        Ok(list) => PosResult::ok(
            list.into_iter()
                .map(|(id, supplier_id, subtotal_paise, gst_paise, total_paise, credit_days, due_date, open_balance_paise, idempotency_key, created_at)| {
                    PurchaseOrder {
                        id,
                        supplier_id,
                        subtotal_paise,
                        gst_paise,
                        total_paise,
                        credit_days,
                        due_date,
                        open_balance_paise,
                        idempotency_key,
                        created_at,
                    }
                })
                .collect(),
        ),
        Err(e) => db_err(e),
    }
}

async fn debit_note_create_core(
    state: &DbState,
    input: NewDebitNote,
) -> PosResult<DebitNote> {
    if input.items.is_empty() || input.items.len() > MAX_SUPPLIER_ITEMS {
        return PosResult::err(
            PosApiErrorCode::InvalidAmount,
            "items must be non-empty and <= 500",
        );
    }
    if let Some(e) = validate_idempotency_key(&input.idempotency_key) {
        return PosResult::err(e.code, e.message);
    }
    let payload_val = serde_json::json!({
        "supplier_id": input.supplier_id,
        "purchase_order_id": input.purchase_order_id,
        "items": input.items,
    });
    let payload_hash = canonical_sha256_hex(&payload_val);

    let pool = state.pool_snapshot().await;
    let mut conn = match pool.acquire().await {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    if let Err(e) = sqlx::query("BEGIN IMMEDIATE").execute(&mut *conn).await {
        return db_err(e);
    }

    if let Some(ref key) = input.idempotency_key {
        let existing: Result<Option<(String, String)>, sqlx::Error> = sqlx::query_as(
            "SELECT payload_hash, reference_id FROM idempotency_keys WHERE domain = 'debit_note' AND key = ?",
        )
        .bind(key)
        .fetch_optional(&mut *conn)
        .await;
        match existing {
            Ok(Some((stored_hash, ref_id))) => {
                if stored_hash != payload_hash {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return PosResult::err(
                        PosApiErrorCode::IdempotencyConflict,
                        "idempotency_key reused with different payload",
                    );
                }
                let dn_row: Result<Option<(String, String, Option<String>, i64, i64, i64, Option<String>, String)>, sqlx::Error> =
                    sqlx::query_as(
                        "SELECT id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at \
                         FROM debit_notes WHERE id = ?",
                    )
                    .bind(&ref_id)
                    .fetch_optional(&mut *conn)
                    .await;
                let _ = sqlx::query("COMMIT").execute(&mut *conn).await;
                return match dn_row {
                    Ok(Some((id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at))) => {
                        PosResult::ok(DebitNote {
                            id,
                            supplier_id,
                            purchase_order_id,
                            subtotal_paise,
                            gst_paise,
                            total_paise,
                            idempotency_key,
                            created_at,
                        })
                    }
                    Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Referenced debit note not found"),
                    Err(e) => db_err(e),
                };
            }
            Ok(None) => {}
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
        }
    }

    let sup_bal: Result<Option<i64>, sqlx::Error> =
        sqlx::query_scalar("SELECT credit_balance_paise FROM suppliers WHERE id = ?")
            .bind(&input.supplier_id)
            .fetch_optional(&mut *conn)
            .await;
    let credit_balance_paise = match sup_bal {
        Ok(Some(b)) => b,
        Ok(None) => {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return PosResult::err(PosApiErrorCode::NotFound, "Supplier not found");
        }
        Err(e) => {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }
    };

    if let Some(ref po_id) = input.purchase_order_id {
        let po_sup: Result<Option<Option<String>>, sqlx::Error> =
            sqlx::query_scalar("SELECT supplier_id FROM purchase_orders WHERE id = ?")
                .bind(po_id)
                .fetch_optional(&mut *conn)
                .await;
        match po_sup {
            Ok(Some(Some(sid))) if sid == input.supplier_id => {}
            Ok(Some(None)) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(
                    PosApiErrorCode::InvalidAmount,
                    "Cannot create debit note on a cash purchase order (no supplier)",
                );
            }
            Ok(_) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(
                    PosApiErrorCode::NotFound,
                    "Purchase order not found for supplier",
                );
            }
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
        }
    }

    struct ValidatedDnItem {
        product_id: String,
        batch_id: String,
        qty: f64,
        cost_price_paise: i64,
        gst_rate_bps: i64,
        line_total_paise: i64,
    }
    let mut validated: Vec<ValidatedDnItem> = Vec::with_capacity(input.items.len());
    let mut subtotal_paise: i64 = 0;
    let mut gst_paise: i64 = 0;
    let mut batch_deductions: std::collections::HashMap<String, f64> =
        std::collections::HashMap::new();

    for item in &input.items {
        let unit_opt: Result<Option<String>, sqlx::Error> =
            sqlx::query_scalar("SELECT unit FROM products WHERE id = ?")
                .bind(&item.product_id)
                .fetch_optional(&mut *conn)
                .await;
        let unit_str = match unit_opt {
            Ok(Some(u)) => u,
            Ok(None) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
            }
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
        };
        if let Some(e) = validate_supplier_qty(item.qty, Unit::from_db(&unit_str)) {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return PosResult::err(e.code, e.message);
        }
        let line_sub = match b13_pure::compute_debit_note_return_paise(item.qty, item.cost_price_paise) {
            Ok(v) => v,
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(PosApiErrorCode::InvalidAmount, format!("{e:?}"));
            }
        };
        let (_, line_gst, line_total) =
            match compute_supplier_line_totals(item.qty, item.cost_price_paise, item.gst_rate_bps) {
                Ok(t) => t,
                Err(e) => {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return PosResult::err(e.code, e.message);
                }
            };
        let batch_row_opt: Result<Option<(f64, Option<String>)>, sqlx::Error> = sqlx::query_as(
            "SELECT qty_remaining, purchase_order_id FROM product_batches WHERE id = ? AND product_id = ?",
        )
        .bind(&item.batch_id)
        .bind(&item.product_id)
        .fetch_optional(&mut *conn)
        .await;
        let (qty_remaining, batch_po_id) = match batch_row_opt {
            Ok(Some(pair)) => pair,
            Ok(None) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(PosApiErrorCode::NotFound, "Batch not found for product");
            }
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return db_err(e);
            }
        };
        if let Some(ref bpo) = batch_po_id {
            let bpo_sup: Result<Option<Option<String>>, sqlx::Error> =
                sqlx::query_scalar("SELECT supplier_id FROM purchase_orders WHERE id = ?")
                    .bind(bpo)
                    .fetch_optional(&mut *conn)
                    .await;
            if let Ok(Some(None)) = bpo_sup {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(
                    PosApiErrorCode::InvalidAmount,
                    "Cannot return batch from a cash purchase order",
                );
            }
        }
        let total_deduct = batch_deductions
            .entry(item.batch_id.clone())
            .or_insert(0.0);
        *total_deduct += item.qty;
        if *total_deduct > qty_remaining {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return PosResult::err(
                PosApiErrorCode::InsufficientStock,
                "Return qty exceeds batch qty_remaining",
            );
        }
        subtotal_paise = match subtotal_paise.checked_add(line_sub) {
            Some(v) => v,
            None => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(PosApiErrorCode::InvalidAmount, "subtotal overflow");
            }
        };
        gst_paise = match gst_paise.checked_add(line_gst) {
            Some(v) => v,
            None => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(PosApiErrorCode::InvalidAmount, "gst overflow");
            }
        };
        validated.push(ValidatedDnItem {
            product_id: item.product_id.clone(),
            batch_id: item.batch_id.clone(),
            qty: item.qty,
            cost_price_paise: item.cost_price_paise,
            gst_rate_bps: item.gst_rate_bps,
            line_total_paise: line_total,
        });
    }

    let total_paise = match subtotal_paise.checked_add(gst_paise) {
        Some(v) => v,
        None => {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return PosResult::err(PosApiErrorCode::InvalidAmount, "total overflow");
        }
    };
    let _ = credit_balance_paise;
    // b-11: plan allocation rows against derived open balances before any write.
    let dn_lines: Vec<SupplierSettlementLine> = if total_paise == 0 {
        Vec::new()
    } else if let Some(linked_po_id) = &input.purchase_order_id {
        let open_pos = match b11_open_pos(&mut conn, &input.supplier_id).await {
            Ok(rows) => rows,
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(e.code, e.message);
            }
        };
        let linked = open_pos.iter().find(|p| &p.po_id == linked_po_id);
        match linked {
            Some(po) if total_paise <= po.open_balance_paise => {
                if let Err(e) = b11_check_alloc_cap(&mut conn, linked_po_id).await {
                    let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                    return PosResult::err(e.code, e.message);
                }
                vec![SupplierSettlementLine {
                    po_id: po.po_id.clone(),
                    open_balance_paise: po.open_balance_paise,
                    allocate_paise: total_paise,
                    due_date: po.due_date.clone(),
                    created_at: po.created_at.clone(),
                }]
            }
            _ => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(
                    PosApiErrorCode::InsufficientDues,
                    "Debit note exceeds purchase order open balance",
                );
            }
        }
    } else {
        match b11_plan_lines(&mut conn, &input.supplier_id, total_paise, None).await {
            Ok(lines) => lines,
            Err(e) if e.code == PosApiErrorCode::InsufficientDues => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(
                    PosApiErrorCode::InsufficientDues,
                    "Debit note exceeds supplier outstanding dues",
                );
            }
            Err(e) => {
                let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
                return PosResult::err(e.code, e.message);
            }
        }
    };

    let now = now_iso();
    let dn = DebitNote {
        id: new_id(),
        supplier_id: input.supplier_id.clone(),
        purchase_order_id: input.purchase_order_id.clone(),
        subtotal_paise,
        gst_paise,
        total_paise,
        idempotency_key: input.idempotency_key.clone(),
        created_at: now.clone(),
    };

    if let Err(e) = sqlx::query(
        "INSERT INTO debit_notes (id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at, device_id) \
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .bind(&dn.id)
    .bind(&dn.supplier_id)
    .bind(&dn.purchase_order_id)
    .bind(dn.subtotal_paise)
    .bind(dn.gst_paise)
    .bind(dn.total_paise)
    .bind(&dn.idempotency_key)
    .bind(&dn.created_at)
    .bind(DEVICE_ID)
    .execute(&mut *conn)
    .await
    {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }

    for item in validated {
        if let Err(e) = sqlx::query(
            "UPDATE product_batches SET qty_remaining = qty_remaining - ? WHERE id = ?",
        )
        .bind(item.qty)
        .bind(&item.batch_id)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }

        if let Err(e) = sqlx::query(
            "UPDATE products SET stock_qty = stock_qty - ?, updated_at = ? WHERE id = ?",
        )
        .bind(item.qty)
        .bind(&now)
        .bind(&item.product_id)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }

        if let Err(e) = sqlx::query(
            "INSERT INTO debit_note_items (id, debit_note_id, product_id, batch_id, qty, cost_price_paise, gst_rate_bps, line_total_paise) \
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        )
        .bind(new_id())
        .bind(&dn.id)
        .bind(&item.product_id)
        .bind(&item.batch_id)
        .bind(item.qty)
        .bind(item.cost_price_paise)
        .bind(item.gst_rate_bps)
        .bind(item.line_total_paise)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }

        if let Err(e) = sqlx::query(
            "INSERT INTO stock_ledger (id, product_id, delta_qty, kind, ref_id, created_at, device_id) \
             VALUES (?, ?, ?, 'return', ?, ?, ?)",
        )
        .bind(new_id())
        .bind(&item.product_id)
        .bind(-item.qty)
        .bind(&dn.id)
        .bind(&now)
        .bind(DEVICE_ID)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }
    }

    if let Err(e) = sqlx::query(
        "UPDATE suppliers SET credit_balance_paise = credit_balance_paise - ?, updated_at = ? WHERE id = ?",
    )
    .bind(dn.total_paise)
    .bind(&now)
    .bind(&dn.supplier_id)
    .execute(&mut *conn)
    .await
    {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }

    if dn.total_paise > 0 {
        let dn_khata_entry_id = new_id();
        if let Err(e) = sqlx::query(
            "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) \
             VALUES (?, ?, ?, 'payment', ?, ?, ?)",
        )
        .bind(&dn_khata_entry_id)
        .bind(&dn.supplier_id)
        .bind(dn.total_paise)
        .bind(format!("DN {}", dn.id))
        .bind(&now)
        .bind(DEVICE_ID)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }
        if let Err(e) = b11_insert_allocations(&mut conn, &dn_khata_entry_id, Some(&dn.id), &dn_lines, &now).await {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return PosResult::err(e.code, e.message);
        }
    }

    if let Some(ref key) = dn.idempotency_key {
        if let Err(e) = sqlx::query(
            "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) \
             VALUES ('debit_note', ?, ?, ?, ?)",
        )
        .bind(key)
        .bind(&payload_hash)
        .bind(&dn.id)
        .bind(&now)
        .execute(&mut *conn)
        .await
        {
            let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
            return db_err(e);
        }
    }

    if let Err(e) = sqlx::query("COMMIT").execute(&mut *conn).await {
        let _ = sqlx::query("ROLLBACK").execute(&mut *conn).await;
        return db_err(e);
    }
    PosResult::ok(dn)
}

async fn debit_note_list_core(state: &DbState) -> PosResult<Vec<DebitNote>> {
    let rows: Result<Vec<(String, String, Option<String>, i64, i64, i64, Option<String>, String)>, sqlx::Error> =
        sqlx::query_as(
            "SELECT id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at \
             FROM debit_notes ORDER BY created_at DESC, id DESC",
        )
        .fetch_all(&state.pool_snapshot().await)
        .await;
    match rows {
        Ok(list) => PosResult::ok(
            list.into_iter()
                .map(|(id, supplier_id, purchase_order_id, subtotal_paise, gst_paise, total_paise, idempotency_key, created_at)| {
                    DebitNote {
                        id,
                        supplier_id,
                        purchase_order_id,
                        subtotal_paise,
                        gst_paise,
                        total_paise,
                        idempotency_key,
                        created_at,
                    }
                })
                .collect(),
        ),
        Err(e) => db_err(e),
    }
}

#[tauri::command]
async fn supplier_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Supplier>>, String> {
    let state = app.state::<DbState>();
    Ok(supplier_list_core(&state).await)
}
#[tauri::command]
async fn supplier_add(
    app: tauri::AppHandle,
    input: NewSupplier,
) -> Result<PosResult<Supplier>, String> {
    let state = app.state::<DbState>();
    Ok(supplier_add_core(&state, input).await)
}
#[tauri::command]
async fn supplier_dues_list(
    app: tauri::AppHandle,
    supplier_id: String,
) -> Result<PosResult<Vec<SupplierDuesEntry>>, String> {
    let state = app.state::<DbState>();
    Ok(supplier_dues_list_core(&state, supplier_id).await)
}
#[tauri::command]
async fn supplier_payment_record(
    app: tauri::AppHandle,
    supplier_id: String,
    amount_paise: i64,
    note: Option<String>,
) -> Result<PosResult<SupplierDuesEntry>, String> {
    let state = app.state::<DbState>();
    Ok(supplier_payment_record_core(&state, supplier_id, amount_paise, note).await)
}
#[tauri::command]
async fn supplier_payment_preview(
    app: tauri::AppHandle,
    supplier_id: String,
    amount_paise: i64,
    allocations: Option<Vec<SupplierPaymentAllocationInput>>,
) -> Result<PosResult<SupplierSettlementPreview>, String> {
    let state = app.state::<DbState>();
    Ok(supplier_payment_preview_core(&state, supplier_id, amount_paise, allocations).await)
}
#[tauri::command]
async fn supplier_payment_record_allocated(
    app: tauri::AppHandle,
    supplier_id: String,
    amount_paise: i64,
    note: Option<String>,
    allocations: Option<Vec<SupplierPaymentAllocationInput>>,
) -> Result<PosResult<SupplierPaymentVoucher>, String> {
    let state = app.state::<DbState>();
    Ok(supplier_payment_record_allocated_core(&state, supplier_id, amount_paise, note, allocations).await)
}
#[tauri::command]
async fn supplier_credit_dashboard(
    app: tauri::AppHandle,
    today_utc_yyyymmdd: String,
) -> Result<PosResult<SupplierCreditDashboard>, String> {
    let state = app.state::<DbState>();
    Ok(supplier_credit_dashboard_core(&state, &today_utc_yyyymmdd).await)
}
#[tauri::command]
async fn batch_update(
    state: tauri::State<'_, DbState>,
    input: UpdateProductBatchInput,
) -> Result<PosResult<ProductBatch>, String> {
    Ok(batch_update_core(&state, input).await)
}

#[tauri::command]
async fn catalog_import_products(
    state: tauri::State<'_, DbState>,
    items: Vec<b13_pure::RawCatalogImportRow>,
) -> Result<PosResult<ImportResult>, String> {
    Ok(catalog_import_products_core(&state, items).await)
}

#[tauri::command]
async fn purchase_order_create(
    app: tauri::AppHandle,
    input: NewPurchaseOrder,
) -> Result<PosResult<PurchaseOrder>, String> {
    let state = app.state::<DbState>();
    Ok(purchase_order_create_core(&state, input).await)
}
#[tauri::command]
async fn purchase_order_list(
    app: tauri::AppHandle,
) -> Result<PosResult<Vec<PurchaseOrder>>, String> {
    let state = app.state::<DbState>();
    Ok(purchase_order_list_core(&state).await)
}
#[tauri::command]
async fn debit_note_create(
    app: tauri::AppHandle,
    input: NewDebitNote,
) -> Result<PosResult<DebitNote>, String> {
    let state = app.state::<DbState>();
    Ok(debit_note_create_core(&state, input).await)
}
#[tauri::command]
async fn debit_note_list(app: tauri::AppHandle) -> Result<PosResult<Vec<DebitNote>>, String> {
    let state = app.state::<DbState>();
    Ok(debit_note_list_core(&state).await)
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
async fn customer_add(
    app: tauri::AppHandle,
    input: NewCustomer,
) -> Result<PosResult<Customer>, String> {
    let state = app.state::<DbState>();
    Ok(customer_add_core(&state, input).await)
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
    batch_id: Option<String>,
) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_add_core(&state, product_id, qty, batch_id).await)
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
fn auto_print_payload(settings: &StoreSettings, printed: PosResult<PrintResult>) -> PrintResult {
    if settings.printer_type == "none" {
        return PrintResult {
            success: false,
            message: Some("Auto-print enabled, but no printer is configured in Store Settings.".into()),
        };
    }
    if printed.ok {
        printed.value.unwrap_or(PrintResult { success: true, message: None })
    } else {
        PrintResult {
            success: false,
            message: Some(printed.error.map(|e| e.message).unwrap_or_else(|| "Printer offline".into())),
        }
    }
}

#[tauri::command]
async fn checkout(
    app: tauri::AppHandle,
    input: CheckoutInput,
) -> Result<PosResult<Invoice>, String> {
    let state = app.state::<DbState>();
    let result = checkout_core(&state, input).await;
    // Auto-print hook (D5): fire-and-forget after commit; checkout never fails.
    if result.ok {
        if let Some(inv) = &result.value {
            if let Some(settings) = store_settings_get_core(&state).await.value {
                if settings.auto_print {
                    let app_handle = app.clone();
                    let invoice_id = inv.id.clone();
                    let state_for_print = (*state).clone();
                    let settings_for_event = settings.clone();
                    tauri::async_runtime::spawn(async move {
                        let printed = if settings_for_event.printer_type == "none" {
                            PosResult::err(PosApiErrorCode::PrinterNotConfigured, "Auto-print enabled, but no printer is configured in Store Settings.")
                        } else {
                            print_receipt_core(&state_for_print, &invoice_id).await
                        };
                        // Payload is exactly PrintResult (not PosResult<PrintResult>).
                        let payload = auto_print_payload(&settings_for_event, printed);
                        let _ = app_handle.emit("printer:auto-print-result", payload);
                    });
                }
            }
        }
    }
    Ok(result)
}
#[tauri::command]
async fn insights_list(app: tauri::AppHandle) -> Result<PosResult<Vec<StockInsight>>, String> {
    let state = app.state::<DbState>();
    Ok(insights_list_core(&state).await)
}
#[tauri::command]
async fn store_settings_get(
    app: tauri::AppHandle,
) -> Result<PosResult<StoreSettings>, String> {
    let state = app.state::<DbState>();
    Ok(store_settings_get_core(&state).await)
}
#[tauri::command]
async fn store_settings_update(
    state: tauri::State<'_, DbState>,
    input: NewStoreSettings,
) -> Result<PosResult<StoreSettings>, String> {
    Ok(store_settings_update_core(&state, input).await)
}
#[tauri::command]
async fn bulk_import_products(
    app: tauri::AppHandle,
    items: Vec<ImportProduct>,
) -> Result<PosResult<ImportResult>, String> {
    let state = app.state::<DbState>();
    Ok(bulk_import_products_core(&state, items).await)
}
#[tauri::command]
async fn save_product_image(
    app: tauri::AppHandle,
    product_id: String,
    base64_webp: String,
) -> Result<PosResult<String>, String> {
    let state = app.state::<DbState>();
    let dir = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("product_images");
    Ok(save_product_image_core(&state, &dir, &product_id, &base64_webp).await)
}
#[tauri::command]
async fn list_product_batches(
    app: tauri::AppHandle,
    product_id: String,
) -> Result<PosResult<Vec<ProductBatch>>, String> {
    let state = app.state::<DbState>();
    Ok(list_product_batches_core(&state, &product_id).await)
}
#[tauri::command]
async fn list_printers(_app: tauri::AppHandle, state: tauri::State<'_, DbState>) -> Result<PosResult<Vec<PrinterInfo>>, String> {
    Ok(list_printers_core(&state).await)
}
#[tauri::command]
async fn print_receipt(_app: tauri::AppHandle, state: tauri::State<'_, DbState>, invoice_id: String) -> Result<PosResult<PrintResult>, String> {
    Ok(print_receipt_core(&state, &invoice_id).await)
}
#[tauri::command]
async fn print_test_receipt(_app: tauri::AppHandle, state: tauri::State<'_, DbState>) -> Result<PosResult<PrintResult>, String> {
    Ok(print_test_receipt_core(&state).await)
}
#[tauri::command]
async fn resolve_scan_code(
    app: tauri::AppHandle,
    code: String,
) -> Result<PosResult<ScanResolution>, String> {
    let state = app.state::<DbState>();
    Ok(resolve_scan_code_core(&state, &code).await)
}

#[tauri::command]
async fn export_backup_file_cmd(app: tauri::AppHandle, dest_dir: String) -> Result<PosResult<BackupArtifact>, String> {
    let state = app.state::<DbState>(); Ok(export_backup_file(&state, &dest_dir).await)
}
#[tauri::command]
async fn preview_backup_file_cmd(app: tauri::AppHandle, archive_path: String) -> Result<PosResult<BackupPreview>, String> {
    let state = app.state::<DbState>(); Ok(preview_backup_file(&state, &archive_path).await)
}
#[tauri::command]
async fn restore_backup_file_cmd(app: tauri::AppHandle, archive_path: String) -> Result<PosResult<RestoreResult>, String> {
    let state = app.state::<DbState>(); Ok(restore_backup_file(&state, &archive_path).await)
}
#[tauri::command]
async fn export_gst_report_csv_cmd(app: tauri::AppHandle, year_month: String, dest_dir: String) -> Result<PosResult<ReportArtifact>, String> {
    let state = app.state::<DbState>(); Ok(export_gst_report_csv(&state, &year_month, &dest_dir).await)
}
#[tauri::command]
async fn export_khata_statement_csv_cmd(app: tauri::AppHandle, customer_id: Option<String>, dest_dir: String) -> Result<PosResult<ReportArtifact>, String> {
    let state = app.state::<DbState>(); Ok(export_khata_statement_csv(&state, customer_id.as_deref(), &dest_dir).await)
}
#[tauri::command]
async fn google_drive_connect_cmd(app: tauri::AppHandle, client_id: String) -> Result<PosResult<GoogleDriveStatus>, String> {
    let state = app.state::<DbState>(); Ok(google_drive_connect(&state, &client_id).await)
}
#[tauri::command]
async fn google_drive_complete_code_cmd(app: tauri::AppHandle, code: String, client_id: Option<String>, code_verifier: Option<String>, redirect_uri: Option<String>) -> Result<PosResult<GoogleDriveStatus>, String> {
    let state = app.state::<DbState>(); Ok(google_drive_complete_code(&state, &code, client_id.as_deref(), code_verifier.as_deref(), redirect_uri.as_deref()).await)
}
#[tauri::command]
async fn google_drive_disconnect_cmd(app: tauri::AppHandle) -> Result<PosResult<()>, String> {
    let state = app.state::<DbState>(); Ok(google_drive_disconnect(&state).await)
}
#[tauri::command]
async fn google_drive_backup_now_cmd(app: tauri::AppHandle, cache_dir: String) -> Result<PosResult<GoogleDriveBackupInfo>, String> {
    let state = app.state::<DbState>(); Ok(google_drive_backup_now(&state, &cache_dir).await)
}
#[tauri::command]
async fn google_drive_list_backups_cmd(app: tauri::AppHandle) -> Result<PosResult<Vec<GoogleDriveBackupInfo>>, String> {
    let state = app.state::<DbState>(); Ok(google_drive_list_backups(&state).await)
}
#[tauri::command]
async fn google_drive_restore_cmd(app: tauri::AppHandle, file_id: String, cache_dir: String) -> Result<PosResult<RestoreResult>, String> {
    let state = app.state::<DbState>(); Ok(google_drive_restore(&state, &file_id, &cache_dir).await)
}
#[tauri::command]
async fn insights_summary(app: tauri::AppHandle) -> Result<PosResult<InsightsReport>, String> {
    let state = app.state::<DbState>(); Ok(insights_summary_core(&state).await)
}
#[tauri::command]
async fn invoice_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Invoice>>, String> {
    let state = app.state::<DbState>(); Ok(invoice_list_core(&state).await)
}
#[tauri::command]
async fn invoice_get(app: tauri::AppHandle, id: String) -> Result<PosResult<Invoice>, String> {
    let state = app.state::<DbState>(); Ok(invoice_get_core(&state, id).await)
}
#[tauri::command]
async fn license_check(app: tauri::AppHandle) -> Result<PosResult<LicenseCheckOutput>, String> {
    let state = app.state::<DbState>();
    Ok(license_check_core(&state, now_secs()).await)
}
#[tauri::command]
async fn license_verify(
    app: tauri::AppHandle,
    input: LicenseKeyInput,
) -> Result<PosResult<LicenseCheckOutput>, String> {
    let state = app.state::<DbState>();
    Ok(license_verify_core(&state, input, now_secs()).await)
}
#[tauri::command]
async fn license_lease(
    app: tauri::AppHandle,
    input: LeaseInput,
) -> Result<PosResult<Lease>, String> {
    let state = app.state::<DbState>();
    Ok(license_lease_core(&state, input, now_secs()).await)
}
#[tauri::command]
async fn license_refresh(
    app: tauri::AppHandle,
    input: LicenseKeyInput,
) -> Result<PosResult<LicenseCheckOutput>, String> {
    let state = app.state::<DbState>();
    Ok(license_refresh_core(&state, input, now_secs()).await)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default()
        .plugin(tauri_plugin_sharekit::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_fs::init());
    #[cfg(mobile)]
    let builder = builder.plugin(tauri_plugin_barcode_scanner::init());
    builder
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
            customer_add,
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
            insights_list,
            store_settings_get,
            store_settings_update,
            bulk_import_products,
            save_product_image,
            list_product_batches,
            batch_update,
            catalog_import_products,
            resolve_scan_code,
            list_printers,
            print_receipt,
            print_test_receipt,
            export_backup_file_cmd,
            preview_backup_file_cmd,
            restore_backup_file_cmd,
            export_gst_report_csv_cmd,
            export_khata_statement_csv_cmd,
            google_drive_connect_cmd,
            google_drive_complete_code_cmd,
            google_drive_disconnect_cmd,
            google_drive_backup_now_cmd,
            google_drive_list_backups_cmd,
            google_drive_restore_cmd,
            insights_summary,
            invoice_list,
            invoice_get,
            supplier_list,
            supplier_add,
            supplier_dues_list,
            supplier_payment_record,
            supplier_payment_preview,
            supplier_payment_record_allocated,
            supplier_credit_dashboard,
            purchase_order_create,
            purchase_order_list,
            debit_note_create,
            debit_note_list,
            license_check,
            license_verify,
            license_lease,
            license_refresh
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
        let _ = state.pool_snapshot().await.close().await;
        let _ = std::fs::remove_file(&state.db_path);
        let _ = std::fs::remove_file(format!("{}-wal", state.db_path.display()));
        let _ = std::fs::remove_file(format!("{}-shm", state.db_path.display()));
    }

    /// Seed a valid local license + lease (expiry within the 14-day grace
    /// window) so checkout gate tests exercise the licensed path. Production
    /// gate is untouched; fresh-DB gate tests call init_db directly.
    async fn seed_valid_license(state: &DbState) {
        let now = now_secs();
        let issued = format_iso(now - 60);
        let expires = format_iso(now + (LICENSE_GRACE_DAYS - 1) * 86_400);
        let key_text = "test-license-key".to_string();
        let pool = state.pool_snapshot().await;
        sqlx::query("INSERT INTO license_keys (id, key_text, issued_at, expires_at, plan, signature, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
            .bind(new_id())
            .bind(&key_text)
            .bind(&issued)
            .bind(&expires)
            .bind("test")
            .bind("sig")
            .bind(format_iso(now))
            .execute(&pool)
            .await
            .expect("seed license_keys");
        sqlx::query("INSERT INTO leases (id, license_key, last_seen, expires_at, updated_at) VALUES (?, ?, ?, ?, ?)")
            .bind(new_id())
            .bind(&key_text)
            .bind(format_iso(now))
            .bind(&expires)
            .bind(format_iso(now))
            .execute(&pool)
            .await
            .expect("seed leases");
    }

    async fn licensed_state(tag: &str) -> DbState {
        let state = init_db(&temp_db(tag)).await.expect("init_db");
        seed_valid_license(&state).await;
        state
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
            barcode: None,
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
            .execute(&state.pool_snapshot().await).await.expect("insert customer");
    }

    #[test]
    fn migrations_apply_with_pragmas_and_version_cap() {
        run(async {
            let state = init_db(&temp_db("mig")).await.expect("init_db");
            assert_eq!(MAX_MIGRATION_VERSION, 12);
            let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert_eq!(fk, 1);
            let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert!(jm.eq_ignore_ascii_case("wal"), "journal_mode={jm}");
            let version: i64 = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert!(version <= MAX_MIGRATION_VERSION);
            assert_eq!(version, 12);
            let tables: Vec<String> = sqlx::query_scalar("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name != '_sqlx_migrations' ORDER BY name")
                .fetch_all(&state.pool_snapshot().await).await.unwrap();
            assert_eq!(
                tables,
                vec![
                    "cart_items",
                    "customers",
                    "debit_note_items",
                    "debit_notes",
                    "held_bills",
                    "idempotency_keys",
                    "invoice_items",
                    "invoice_sequences",
                    "invoices",
                    "khata_ledger",
                    "leases",
                    "license_keys",
                    "product_batches",
                    "products",
                    "purchase_order_items",
                    "purchase_orders",
                    "stock_ledger",
                    "store_settings",
                    "supplier_dues_khata",
                    "supplier_payment_allocations",
                    "suppliers"
                ]
            );
            cleanup(&state).await;
        });
    }

    #[test]
    fn b03_canonical_sku_and_batch_codes() {
        assert_eq!(generate_sku("Tata Salt 1kg", 1), "TS1K-0001");
        assert_eq!(generate_sku("Colgate Toothpaste", 2), "CT-0002");
        assert_eq!(generate_sku("Amul Butter 500g", 3), "AB500G-0003");
        assert_eq!(generate_sku("Loose Rice", 5), "LR-0005");
        assert_eq!(generate_sku("Colgate", 4), "COL-0004");
        assert_eq!(generate_sku("Milk", 6), "MIL-0006");
        assert_eq!(generate_sku("123", 7), "HK-0007");
        assert_eq!(generate_sku("Coca-Cola 750ml", 8), "CC750L-0008");
        assert_eq!(generate_batch_code("TS1K-0001", 1), "TS1K-0001-B01");
        assert_eq!(generate_batch_code("TS1K-0001", 2), "TS1K-0001-B02");
    }

    #[test]
    fn b03_settings_import_image_scan_and_fifo() {
        run(async {
            let state = licensed_state("b03").await;
            // Settings: default row, update, empty shopName rejected.
            let def = unwrap(store_settings_get_core(&state).await);
            assert_eq!(def.id, "1");
            assert_eq!(def.shop_name, "Hal-Khata");
            assert_eq!(def.upi_id, None);
            let upd = unwrap(
                store_settings_update_core(
                    &state,
                    NewStoreSettings {
                        invoice_prefix: None,
                        shop_name: Some("My Kirana".into()),
                        upi_id: Some("shop@okicici".into()),
                        phone: None,
                        address: None,
                        gstin: None,
                        printer_type: None,
                        printer_name: None,
                        printer_address: None,
                        paper_width_mm: None,
                        auto_print: None,
                        round_off_mode: None,
                        google_email: None,
                        google_refresh_token: None,
                        google_client_id: None,
                        clear_printer: None,
                        clear_google_account: None,
                    },
                )
                .await,
            );
            assert_eq!(upd.shop_name, "My Kirana");
            assert_eq!(upd.upi_id.as_deref(), Some("shop@okicici"));
            assert_eq!(def.printer_type, "none");
            assert_eq!(def.paper_width_mm, 58);
            assert_eq!(def.auto_print, false);
            assert_eq!(
                errcode(
                    &store_settings_update_core(
                        &state,
                        NewStoreSettings {
                            invoice_prefix: None,
                            shop_name: Some("".into()),
                            upi_id: None,
                            phone: None,
                            address: None,
                            gstin: None,
                            printer_type: None,
                            printer_name: None,
                            printer_address: None,
                            paper_width_mm: None,
                            auto_print: None,
                            round_off_mode: None,
                            google_email: None,
                            google_refresh_token: None,
                            google_client_id: None,
                            clear_printer: None,
                            clear_google_account: None,
                        },
                    )
                    .await
                ),
                PosApiErrorCode::InvalidAmount
            );

            // Blank SKU generated; B01 auto-created; rename preserves SKU.
            let mut np = new_product("", 2800, 0, 10.0);
            np.name = "Tata Salt 1kg".into();
            np.cost_paise = 2400;
            np.barcode = Some("890100100001".into());
            let p = unwrap(product_add_core(&state, np).await);
            assert_eq!(p.sku, "TS1K-0001");
            assert_eq!(p.barcode.as_deref(), Some("890100100001"));
            let batches = unwrap(list_product_batches_core(&state, &p.id).await);
            assert_eq!(batches.len(), 1);
            assert_eq!(batches[0].batch_code, "TS1K-0001-B01");
            assert_eq!(batches[0].qty_remaining, 10.0);
            let renamed = unwrap(
                product_update_core(
                    &state,
                    p.id.clone(),
                    ProductPatch {
                        name: Some("Renamed Salt".into()),
                        sku: Some("HACK-1".into()),
                        ..Default::default()
                    },
                )
                .await,
            );
            assert_eq!(renamed.sku, "TS1K-0001");

            // Stock-in creates B02; checkout of 12 drains B01 then B02 (FIFO).
            unwrap(stock_in_core(&state, p.id.clone(), 5.0).await);
            let scanned = unwrap(resolve_scan_code_core(&state, "890100100001").await);
            match &scanned {
                ScanResolution::Product { product_id, batch_id, batch_code, .. } => {
                    assert_eq!(product_id, &p.id);
                    assert_eq!(*batch_id, None);
                    assert_eq!(*batch_code, None);
                }
                other => panic!("expected Product resolution, got {other:?}"),
            }
            let scanned_batch = unwrap(resolve_scan_code_core(&state, "TS1K-0001-B02").await);
            match &scanned_batch {
                ScanResolution::Batch { batch_code, .. } => assert_eq!(batch_code, "TS1K-0001-B02"),
                other => panic!("expected Batch resolution, got {other:?}"),
            }
            // Unknown barcode -> Ok(NotFound{code}), NOT an error (b-04 §6).
            let missing = unwrap(resolve_scan_code_core(&state, "NOPE-404").await);
            assert_eq!(missing, ScanResolution::NotFound { code: "NOPE-404".into() });
            // Empty code -> typed not_found error.
            assert_eq!(errcode(&resolve_scan_code_core(&state, "  ").await), PosApiErrorCode::NotFound);
            // Duplicate barcode (2+) -> Variant with unit per item.
            let mut dup = new_product("DUP-SCAN", 100, 0, 5.0);
            dup.barcode = Some("DUP-SCANCODE".into());
            let d1 = unwrap(product_add_core(&state, dup).await);
            let mut dup2 = new_product("DUP-SCAN2", 200, 0, 7.0);
            dup2.barcode = Some("DUP-SCANCODE".into());
            let d2 = unwrap(product_add_core(&state, dup2).await);
            let variant = unwrap(resolve_scan_code_core(&state, "DUP-SCANCODE").await);
            match &variant {
                ScanResolution::Variant { products } => {
                    assert_eq!(products.len(), 2);
                    assert_eq!(products[0].product_id, d1.id);
                    assert_eq!(products[1].product_id, d2.id);
                    assert!(products.iter().all(|x| x.unit == "pcs"));
                    assert_eq!(products[0].stock_qty, 5.0);
                }
                other => panic!("expected Variant resolution, got {other:?}"),
            }
            // Wire shape (camelCase fields + type tag).
            let wire = serde_json::to_string(&variant).unwrap();
            assert!(wire.contains(r#""type":"variant""#), "{wire}");
            assert!(wire.contains(r#""productId""#), "{wire}");
            unwrap(cart_add_core(&state, p.id.clone(), 12.0, None).await);
            let inv = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        round_off_mode: None,
                        customer_id: None, invoice_type: None, buyer_gstin: None },
                )
                .await,
            );
            let fy_key = fy_scope_key_from_utc_secs(now_secs());
            assert_eq!(inv.invoice_no, format!("INV/{fy_key}/AA01"));
            assert_eq!(inv.items.len(), 2);
            assert_eq!(inv.items[0].qty, 10.0);
            assert_eq!(inv.items[1].qty, 2.0);
            let after = unwrap(list_product_batches_core(&state, &p.id).await);
            assert_eq!(after[0].qty_remaining, 0.0);
            assert_eq!(after[1].qty_remaining, 3.0);

            // Bulk import: valid + duplicate-barcode (allowed, b-03.1) + bad-GST rows.
            let imp = unwrap(
                bulk_import_products_core(
                    &state,
                    vec![
                        ImportProduct {
                            name: "Imported Tea 250g".into(),
                            selling_price_rupees: 28.5,
                            cost_price_rupees: 24.0,
                            stock_qty: 40.0,
                            unit: "pcs".into(),
                            gst_rate_percent: 5,
                            barcode: Some("IMP-001".into()),
                        },
                        ImportProduct {
                            name: "Dup Tea".into(),
                            selling_price_rupees: 10.0,
                            cost_price_rupees: 8.0,
                            stock_qty: 1.0,
                            unit: "pcs".into(),
                            gst_rate_percent: 5,
                            barcode: Some("IMP-001".into()),
                        },
                        ImportProduct {
                            name: "Bad GST".into(),
                            selling_price_rupees: 10.0,
                            cost_price_rupees: 8.0,
                            stock_qty: 1.0,
                            unit: "pcs".into(),
                            gst_rate_percent: 7,
                            barcode: None,
                        },
                    ],
                )
                .await,
            );
            assert_eq!(imp.imported, 2);
            assert_eq!(imp.errors.len(), 1);
            assert_eq!(imp.errors[0].index, 2);

            // Image: valid base64 writes file + sets image_path; invalid rejected.
            let dir = std::env::temp_dir().join(format!("hal-khata-img-{}", Uuid::new_v4()));
            let stored = unwrap(save_product_image_core(&state, &dir, &p.id, "aGVsbG8=").await);
            assert!(stored.ends_with(&format!("{}.webp", p.id)), "stored path: {stored}");
            assert!(
                stored.starts_with(&dir.to_string_lossy().into_owned()),
                "stored path under image dir: {stored}"
            );
            assert!(dir.join(format!("{}.webp", p.id)).exists());
            assert_eq!(
                errcode(&save_product_image_core(&state, &dir, &p.id, "not-base64!!").await),
                PosApiErrorCode::InvalidAmount
            );
            assert_eq!(
                errcode(&save_product_image_core(&state, &dir, "missing", "aGVsbG8=").await),
                PosApiErrorCode::NotFound
            );
            let _ = std::fs::remove_dir_all(&dir);

            // Migration idempotency: re-running on the same pool/file is safe.
            run_migrations(&state.pool_snapshot().await).await.expect("re-run migrations");
            run_migrations(&state.pool_snapshot().await).await.expect("re-run migrations again");
            cleanup(&state).await;
        });
    }

    #[test]
    fn b03_migration_rerun_on_same_file_is_idempotent() {
        run(async {
            let path = temp_db("b03-idem");
            let s1 = init_db(&path).await.expect("init 1");
            let mut np = new_product("IDEM-1", 100, 0, 3.0);
            np.sku = "IDEM-1".into();
            unwrap(product_add_core(&s1, np).await);
            // Close WITHOUT deleting the file: reopen the same DB file.
            let _ = s1.pool_snapshot().await.close().await;
            let s2 = init_db(&path).await.expect("init 2 on same file");
            let products = unwrap(product_list_core(&s2).await);
            assert_eq!(products.len(), 1);
            let batches = unwrap(list_product_batches_core(&s2, &products[0].id).await);
            assert_eq!(batches.len(), 1);
            assert_eq!(batches[0].batch_code, "IDEM-1-B01");
            cleanup(&s2).await;
        });
    }

    #[test]
    fn b03_overflow_bounds_and_batch_incrementing() {
        run(async {
            let state = licensed_state("b03-bounds").await;
            // Product with no initial batch: stock_in increments -B01, -B02, -B03...
            let mut np = new_product("BND-1", 100, 0, 0.0);
            np.sku = "BND-1".into();
            let p = unwrap(product_add_core(&state, np).await);
            for _ in 0..3 {
                unwrap(stock_in_core(&state, p.id.clone(), 1.0).await);
            }
            let batches = unwrap(list_product_batches_core(&state, &p.id).await);
            assert_eq!(
                batches.iter().map(|b| b.batch_code.as_str()).collect::<Vec<_>>(),
                vec!["BND-1-B01", "BND-1-B02", "BND-1-B03"]
            );
            // Fill to MAX_BATCHES_PER_PRODUCT (100); the 101st stock_in fails typed.
            for _ in 3..100 {
                unwrap(stock_in_core(&state, p.id.clone(), 1.0).await);
            }
            let batches = unwrap(list_product_batches_core(&state, &p.id).await);
            assert_eq!(batches.len() as i64, MAX_BATCHES_PER_PRODUCT);
            // created_at has 1s resolution, so list order is by batch_code text.
            assert!(batches.iter().any(|b| b.batch_code == "BND-1-B100"));
            let over = stock_in_core(&state, p.id.clone(), 1.0).await;
            assert_eq!(errcode(&over), PosApiErrorCode::InvalidAmount);
            assert!(over.error.unwrap().message.contains("Maximum batches per product"));

            // 1001 import rows -> typed max_products error, nothing imported.
            let many: Vec<ImportProduct> = (0..1001)
                .map(|i| ImportProduct {
                    name: format!("Row {i}"),
                    selling_price_rupees: 10.0,
                    cost_price_rupees: 5.0,
                    stock_qty: 1.0,
                    unit: "pcs".into(),
                    gst_rate_percent: 0,
                    barcode: None,
                })
                .collect();
            let imp = bulk_import_products_core(&state, many).await;
            assert_eq!(errcode(&imp), PosApiErrorCode::MaxProducts);
            let products = unwrap(product_list_core(&state).await);
            assert_eq!(products.len(), 1);

            // Bulk import creates exactly the initial -B01 batch per product.
            let one = unwrap(
                bulk_import_products_core(
                    &state,
                    vec![ImportProduct {
                        name: "Bounded Import".into(),
                        selling_price_rupees: 10.0,
                        cost_price_rupees: 5.0,
                        stock_qty: 7.0,
                        unit: "pcs".into(),
                        gst_rate_percent: 0,
                        barcode: None,
                    }],
                )
                .await,
            );
            assert_eq!(one.imported, 1);
            let products = unwrap(product_list_core(&state).await);
            let imported = products.iter().find(|x| x.name == "Bounded Import").unwrap();
            let ib = unwrap(list_product_batches_core(&state, &imported.id).await);
            assert_eq!(ib.len(), 1);
            assert!(ib[0].batch_code.ends_with("-B01"));
            cleanup(&state).await;
        });
    }

    #[test]
    fn all_19_core_handlers_smoke() {
        run(async {
            let state = licensed_state("smoke").await;
            // products: add/list/get/update/stock_in
            let p = add_ok(&state, "SMOKE-1", 1000, 1200, 10.0).await;
            let adj: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM stock_ledger WHERE product_id=? AND kind='adjustment' AND delta_qty=10.0")
                .bind(&p.id).fetch_one(&state.pool_snapshot().await).await.unwrap();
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
            .fetch_one(&state.pool_snapshot().await)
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
            let cart = unwrap(cart_add_core(&state, p.id.clone(), 2.0, None).await);
            assert_eq!(cart.len(), 1);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            assert_eq!(
                unwrap(cart_update_core(&state, p.id.clone(), 3.0).await)[0].qty,
                3.0
            );
            unwrap(cart_add_core(&state, p2.id.clone(), 1.0, None).await);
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
            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
            unwrap(cart_clear_core(&state).await);
            assert!(unwrap(cart_list_core(&state).await).is_empty());
            unwrap(cart_add_core(&state, p.id.clone(), 2.0, None).await);
            let inv = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        round_off_mode: None,
                        customer_id: None, invoice_type: None, buyer_gstin: None },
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
            let state = licensed_state("rollback").await;
            let p = add_ok(&state, "ROLL-1", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, p.id.clone(), 2.0, None).await);
            let bad = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "credit_khata".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    round_off_mode: None,
                    customer_id: Some("ghost".into()), invoice_type: None, buyer_gstin: None },
            )
            .await;
            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            let sales: i64 =
                sqlx::query_scalar("SELECT COUNT(*) FROM stock_ledger WHERE kind='sale'")
                    .fetch_one(&state.pool_snapshot().await)
                    .await
                    .unwrap();
            assert_eq!(sales, 0);
            let bad2 = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: Some(-1),
                    round_off_paise: None,
                    round_off_mode: None,
                    customer_id: None, invoice_type: None, buyer_gstin: None },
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
            let state = licensed_state("unknown-cust").await;
            let p = add_ok(&state, "UNK-1", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, p.id.clone(), 2.0, None).await);
            let bad = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    round_off_mode: None,
                    customer_id: Some("ghost".into()), invoice_type: None, buyer_gstin: None },
            )
            .await;
            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            let bad2 = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "upi".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    round_off_mode: None,
                    customer_id: Some("ghost2".into()), invoice_type: None, buyer_gstin: None },
            )
            .await;
            assert_eq!(errcode(&bad2), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            cleanup(&state).await;
        });
    }

    #[test]
    fn boundary_error_codes() {
        run(async {
            let state = licensed_state("bounds").await;
            let pcs = add_ok(&state, "BND-PCS", 1000, 0, 100.0).await;
            // qty: zero/negative/NaN/infinite/fractional-pcs -> invalid_qty; fractional kg ok
            for q in [0.0, -1.0, f64::NAN, f64::INFINITY, 1.5] {
                assert_eq!(
                    errcode(&stock_in_core(&state, pcs.id.clone(), q).await),
                    PosApiErrorCode::InvalidQty,
                    "qty={q}"
                );
                assert_eq!(
                    errcode(&cart_add_core(&state, pcs.id.clone(), q, None).await),
                    PosApiErrorCode::InvalidQty,
                    "qty={q}"
                );
            }
            let mut kg = new_product("BND-KG", 1000, 0, 100.0);
            kg.unit = Unit::Kg;
            let kg = unwrap(product_add_core(&state, kg).await);
            unwrap(cart_add_core(&state, kg.id.clone(), 2.5, None).await);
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
                            round_off_mode: None,
                            customer_id: None, invoice_type: None, buyer_gstin: None }
                    )
                    .await
                ),
                PosApiErrorCode::EmptyCart
            );
            assert_eq!(
                errcode(&held_bill_hold_core(&state, "x".into(), None).await),
                PosApiErrorCode::EmptyCart
            );
            unwrap(cart_add_core(&state, pcs.id.clone(), 1.0, None).await);
            assert_eq!(
                errcode(
                    &checkout_core(
                        &state,
                        CheckoutInput {
                            payment_mode: "card".into(),
                            discount_paise: None,
                            round_off_paise: None,
                            round_off_mode: None,
                            customer_id: None, invoice_type: None, buyer_gstin: None }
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
                            round_off_mode: None,
                            customer_id: None, invoice_type: None, buyer_gstin: None }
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
            let state = licensed_state("capheld").await;
            let p = add_ok(&state, "CAP-H", 100, 0, 1000.0).await;
            insert_customer(&state, "cap-cust", 0).await;
            for i in 0..3 {
                unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
                unwrap(held_bill_hold_core(&state, format!("H{i}"), None).await);
            }
            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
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
            let state = licensed_state("capcart").await;
            {
                let mut tx = state.pool_snapshot().await.begin().await.unwrap();
                for i in 0..201 {
                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
                        .bind(format!("cap-{i}")).bind(format!("Cap {i}")).bind(format!("CAP-{i}"))
                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
                }
                tx.commit().await.unwrap();
            }
            for i in 0..200 {
                unwrap(cart_add_core(&state, format!("cap-{i}"), 1.0, None).await);
            }
            assert_eq!(
                errcode(&cart_add_core(&state, "cap-200".into(), 1.0, None).await),
                PosApiErrorCode::MaxCartItems
            );
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 200);
            // At cap, incrementing an EXISTING line is allowed (not a new distinct line).
            let cart = unwrap(cart_add_core(&state, "cap-0".into(), 1.0, None).await);
            assert_eq!(cart.len(), 200);
            assert_eq!(
                cart.iter().find(|i| i.product_id == "cap-0").unwrap().qty,
                2.0
            );
            cleanup(&state).await;

            // products cap = 10000 (seed 9999 directly, addProduct reaches cap)
            let state = licensed_state("capprod").await;
            {
                let mut tx = state.pool_snapshot().await.begin().await.unwrap();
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
            let state = licensed_state("parity").await;
            insert_customer(&state, "par-cust", 0).await;
            let a = add_ok(&state, "PAR-A", 10000, 1200, 100.0).await;
            let b = add_ok(&state, "PAR-B", 5555, 2800, 100.0).await;
            let mut cnp = new_product("PAR-C", 4200, 500, 100.0);
            cnp.unit = Unit::Kg;
            let c = unwrap(product_add_core(&state, cnp).await);
            unwrap(cart_add_core(&state, a.id.clone(), 2.0, None).await);
            unwrap(cart_add_core(&state, b.id.clone(), 3.0, None).await);
            unwrap(cart_add_core(&state, c.id.clone(), 2.5, None).await);
            // gross: 20000 + 16665 + 10500 = 47165; gst: 2143 + 3645 + 500 = 6288
            let inv = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: Some(1165),
                        round_off_paise: Some(-99),
                        round_off_mode: None,
                        customer_id: Some("par-cust".into()), invoice_type: None, buyer_gstin: None },
                )
                .await,
            );
            assert_eq!(inv.subtotal_paise, 47165);
            assert_eq!(inv.gst_paise, 6288);
            assert_eq!(inv.cgst_paise, 3144);
            assert_eq!(inv.sgst_paise, 3144);
            assert_eq!(inv.cgst_paise + inv.sgst_paise, inv.gst_paise);
            assert_eq!(inv.total_paise, 47165 - 1165 - 99);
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
            .fetch_one(&state.pool_snapshot().await)
            .await
            .unwrap();
            assert_eq!(sales, 3);
            // Credit checkout charges khata exactly total.
            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
            let inv2 = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "credit_khata".into(),
                        discount_paise: None,
                        round_off_paise: Some(0),
                        round_off_mode: None,
                        customer_id: Some("par-cust".into()), invoice_type: None, buyer_gstin: None },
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
            let state = licensed_state("insights").await;
            let p = add_ok(&state, "INS-1", 1000, 0, 60.0).await;
            let ins = unwrap(insights_list_core(&state).await);
            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
            assert_eq!(row.days_left, None);
            assert_eq!(row.revenue_paise, 0);
            // Sell 30 today: velocity 30/30 = 1/day, stock 30 left => 30 days.
            unwrap(cart_add_core(&state, p.id.clone(), 30.0, None).await);
            unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        round_off_mode: None,
                        customer_id: None, invoice_type: None, buyer_gstin: None },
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
            unwrap(cart_add_core(&state, p.id.clone(), 40.0, None).await);
            unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        round_off_mode: None,
                        customer_id: None, invoice_type: None, buyer_gstin: None },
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
            let state = licensed_state("backup").await;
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
                .fetch_one(&restored.pool_snapshot().await)
                .await
                .unwrap();
            assert_eq!(integrity, "ok");
            let version: String = sqlx::query_scalar("SELECT sqlite_version()")
                .fetch_one(&restored.pool_snapshot().await)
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
                let mut conn = mem.pool_snapshot().await.acquire().await.unwrap();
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
            let mut c1 = state.pool_snapshot().await.acquire().await.unwrap();
            let mut c2 = state.pool_snapshot().await.acquire().await.unwrap();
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
            let state = licensed_state("transitions").await;
            let a = add_ok(&state, "TR-A", 1000, 0, 100.0).await;
            let b = add_ok(&state, "TR-B", 2000, 0, 100.0).await;
            // cart_add on existing line increments (does not replace).
            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
            let cart = unwrap(cart_add_core(&state, a.id.clone(), 2.0, None).await);
            assert_eq!(cart.len(), 1);
            assert_eq!(cart[0].qty, 3.0);
            // holdBill clears the active cart.
            let held = unwrap(held_bill_hold_core(&state, "T1".into(), None).await);
            assert!(unwrap(cart_list_core(&state).await).is_empty());
            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 1);
            // recallHeldBill REPLACES the active cart (does not merge) and deletes the held row.
            unwrap(cart_add_core(&state, b.id.clone(), 7.0, None).await);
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
                errcode(&cart_add_core(&state, "ghost".into(), 1.0, None).await),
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
            let state = licensed_state("rounding").await;
            let mut np = new_product("RND-1", 5, 0, 100.0);
            np.unit = Unit::Kg;
            let p = unwrap(product_add_core(&state, np).await);
            unwrap(cart_add_core(&state, p.id.clone(), 0.5, None).await);
            let inv = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        round_off_mode: Some("off".to_string()),
                        customer_id: None, invoice_type: None, buyer_gstin: None },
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
            let state = licensed_state("rb-add").await;
            // Force the paired ledger write to fail after the product INSERT.
            sqlx::query("DROP TABLE stock_ledger")
                .execute(&state.pool_snapshot().await)
                .await
                .unwrap();
            let bad = product_add_core(&state, new_product("RB-ADD", 1000, 0, 5.0)).await;
            assert!(!bad.ok, "product_add must surface the ledger failure");
            let count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert_eq!(count, 0, "product row must roll back with the ledger");
            cleanup(&state).await;
        });
    }

    #[test]
    fn stock_in_rolls_back_when_ledger_fails() {
        run(async {
            let state = licensed_state("rb-stock").await;
            let p = add_ok(&state, "RB-STK", 1000, 0, 5.0).await;
            sqlx::query("DROP TABLE stock_ledger")
                .execute(&state.pool_snapshot().await)
                .await
                .unwrap();
            let bad = stock_in_core(&state, p.id.clone(), 3.0).await;
            assert!(!bad.ok, "stock_in must surface the ledger failure");
            let stock: f64 = sqlx::query_scalar("SELECT stock_qty FROM products WHERE id = ?")
                .bind(&p.id)
                .fetch_one(&state.pool_snapshot().await)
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
            let state = licensed_state("ovf-qty").await;
            let mut np = new_product("OVF-KG", i64::MAX / 2, 0, 1.0);
            np.unit = Unit::Kg;
            np.mrp_paise = i64::MAX;
            let p = unwrap(product_add_core(&state, np).await);
            unwrap(cart_add_core(&state, p.id.clone(), 1e300, None).await);
            let bad = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    round_off_mode: None,
                    customer_id: None, invoice_type: None, buyer_gstin: None },
            )
            .await;
            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidQty);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            cleanup(&state).await;

            // Subtotal accumulation overflow -> typed InvalidAmount, tx rolled back.
            let state = licensed_state("ovf-sub").await;
            let mut n1 = new_product("OVF-A", i64::MAX, 0, 1.0);
            n1.mrp_paise = i64::MAX;
            let a = unwrap(product_add_core(&state, n1).await);
            let mut n2 = new_product("OVF-B", i64::MAX, 0, 1.0);
            n2.mrp_paise = i64::MAX;
            let b = unwrap(product_add_core(&state, n2).await);
            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
            unwrap(cart_add_core(&state, b.id.clone(), 1.0, None).await);
            let bad = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    round_off_mode: None,
                    customer_id: None, invoice_type: None, buyer_gstin: None },
            )
            .await;
            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 2);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert_eq!(invoices, 0);
            cleanup(&state).await;
        });
    }

    #[test]
    fn cart_add_locks_batch_id_option_a() {
        run(async {
            let state = licensed_state("batch-lock").await;
            let prod = add_ok(&state, "LOCK-1", 1000, 0, 10.0).await;
            let batches = unwrap(list_product_batches_core(&state, &prod.id).await);
            assert_eq!(batches.len(), 1);
            let bid = batches[0].id.clone();
            let cart = unwrap(cart_add_core(&state, prod.id.clone(), 2.0, Some(bid.clone())).await);
            assert_eq!(cart[0].batch_id.as_deref(), Some(bid.as_str()));
            // Unknown batch for this product -> typed not_found, cart unchanged.
            let bad = cart_add_core(&state, prod.id.clone(), 1.0, Some("no-such-batch".into())).await;
            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
            let cart = unwrap(cart_list_core(&state).await);
            assert_eq!(cart[0].qty, 2.0);
            // Hold + recall must preserve batch_id AND cost_price_paise.
            let batch_cost = batches[0].cost_price_paise;
            sqlx::query("UPDATE cart_items SET cost_price_paise = ? WHERE product_id = ?")
                .bind(batch_cost).bind(&prod.id).execute(&state.pool_snapshot().await).await.expect("set cost");
            let held = unwrap(held_bill_hold_core(&state, "Locked".into(), None).await);
            assert_eq!(held.items[0].batch_id.as_deref(), Some(bid.as_str()));
            assert_eq!(held.items[0].cost_price_paise, Some(batch_cost));
            let recalled = unwrap(held_bill_recall_core(&state, held.id.clone()).await);
            assert_eq!(recalled.items[0].batch_id.as_deref(), Some(bid.as_str()));
            assert_eq!(recalled.items[0].cost_price_paise, Some(batch_cost));
            let cart = unwrap(cart_list_core(&state).await);
            assert_eq!(cart[0].batch_id.as_deref(), Some(bid.as_str()), "batch_id must survive hold+recall");
            assert_eq!(cart[0].cost_price_paise, Some(batch_cost), "cost_price_paise must survive hold+recall");
            cleanup(&state).await;
        });
    }

    #[test]
    fn b04_hardware_airlocks() {
        run(async {
            let state = licensed_state("b04-airlock").await;
            let _ = unwrap(store_settings_get_core(&state).await);
            // (a) store_settings_update_core rejects invalid hardware values.
            let bad_type = store_settings_update_core(&state, NewStoreSettings {
                invoice_prefix: None,
                shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
                printer_type: Some("wifi".into()), printer_name: None, printer_address: None,
                paper_width_mm: None, auto_print: None,
                round_off_mode: None,
                google_email: None,
                google_refresh_token: None,
                google_client_id: None,
                clear_printer: None,
                clear_google_account: None,
            }).await;
            assert_eq!(errcode(&bad_type), PosApiErrorCode::InvalidAmount);
            let bad_width = store_settings_update_core(&state, NewStoreSettings {
                invoice_prefix: None,
                shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
                printer_type: None, printer_name: None, printer_address: None,
                paper_width_mm: Some(99), auto_print: None,
                round_off_mode: None,
                google_email: None,
                google_refresh_token: None,
                google_client_id: None,
                clear_printer: None,
                clear_google_account: None,
            }).await;
            assert_eq!(errcode(&bad_width), PosApiErrorCode::InvalidAmount);
            // printer_address shell/flag injection + over-length (sanitized seam).
            for bad_addr in ["-dEvil", "queue; rm -rf /", "a".repeat(300).as_str(), "bad|pipe"] {
                let bad = store_settings_update_core(&state, NewStoreSettings {
                    invoice_prefix: None,
                    shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
                    printer_type: Some("usb".into()), printer_name: None,
                    printer_address: Some(bad_addr.to_string()),
                    paper_width_mm: None, auto_print: None,
                    round_off_mode: None,
                    google_email: None,
                    google_refresh_token: None,
                    google_client_id: None,
                    clear_printer: None,
                    clear_google_account: None,
                }).await;
                assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount, "addr={bad_addr}");
            }
            // (b) Migration 0004 triggers abort invalid direct-SQL updates.
            let r1 = sqlx::query("UPDATE store_settings SET paper_width_mm = 99 WHERE id = '1'")
                .execute(&state.pool_snapshot().await).await;
            assert!(r1.is_err(), "paper_width trigger must abort");
            let r2 = sqlx::query("UPDATE store_settings SET printer_type = 'wifi' WHERE id = '1'")
                .execute(&state.pool_snapshot().await).await;
            assert!(r2.is_err(), "printer_type trigger must abort");
            // Valid direct update still works.
            sqlx::query("UPDATE store_settings SET paper_width_mm = 80, printer_type = 'usb' WHERE id = '1'")
                .execute(&state.pool_snapshot().await).await.expect("valid update");
            let cur = unwrap(store_settings_get_core(&state).await);
            assert_eq!(cur.paper_width_mm, 80);
            assert_eq!(cur.printer_type, "usb");
            // Reset to unconfigured for (c).
            sqlx::query("UPDATE store_settings SET printer_type = 'none', printer_address = '' WHERE id = '1'")
                .execute(&state.pool_snapshot().await).await.expect("reset unconfigured");
            // (c) print cores return PrinterNotConfigured when printer_type == "none".
            assert_eq!(
                errcode(&print_receipt_core(&state, "missing-invoice").await),
                PosApiErrorCode::PrinterNotConfigured
            );
            assert_eq!(
                errcode(&print_test_receipt_core(&state).await),
                PosApiErrorCode::PrinterNotConfigured
            );
            cleanup(&state).await;
        });
    }

    #[test]
    fn scan_resolution_wire_casing_camel_case() {
        let batch = ScanResolution::Batch {
            product_id: "p1".into(), product_name: "Tata Salt 1kg".into(), sku: "SKU-002".into(),
            batch_id: "b1".into(), batch_code: "SKU-002-B01".into(),
        };
        let bv = serde_json::to_value(&batch).unwrap();
        assert_eq!(bv["type"], "batch");
        assert_eq!(bv["productId"], "p1");
        assert_eq!(bv["productName"], "Tata Salt 1kg");
        assert_eq!(bv["batchId"], "b1");
        assert_eq!(bv["batchCode"], "SKU-002-B01");
        assert!(bv.get("product_id").is_none(), "snake_case leaked: {bv}");
        let product = ScanResolution::Product {
            product_id: "p2".into(), product_name: "Sugar 1kg".into(), sku: "SKU-006".into(),
            batch_id: None, batch_code: None,
        };
        let pv = serde_json::to_value(&product).unwrap();
        assert_eq!(pv["type"], "product");
        assert_eq!(pv["productId"], "p2");
        assert_eq!(pv["productName"], "Sugar 1kg");
        assert_eq!(pv["batchId"], serde_json::Value::Null);
        assert_eq!(pv["batchCode"], serde_json::Value::Null);
        let variant = ScanResolution::Variant { products: vec![ScanVariantItem {
            product_id: "p3".into(), product_name: "Cola".into(), sku: "SKU-010".into(),
            stock_qty: 10.0, unit_price_paise: 2800, unit: "pcs".into(),
        }]};
        let vv = serde_json::to_value(&variant).unwrap();
        assert_eq!(vv["type"], "variant");
        assert_eq!(vv["products"][0]["productId"], "p3");
        assert_eq!(vv["products"][0]["unitPricePaise"], 2800);
        assert_eq!(vv["products"][0]["stockQty"], 10.0);
        assert_eq!(vv["products"][0]["unit"], "pcs");
        let nf = serde_json::to_value(&ScanResolution::NotFound { code: "X1".into() }).unwrap();
        assert_eq!(nf, serde_json::json!({"type": "not_found", "code": "X1"}));
        // Round-trip.
        let back: ScanResolution = serde_json::from_value(bv.clone()).unwrap();
        assert_eq!(back, batch);
    }

    #[test]
    fn auto_print_payload_unwraps_to_print_result() {
        let mut settings = StoreSettings {
            id: "1".into(), shop_name: "S".into(), upi_id: None, phone: None, address: None,
            gstin: None, updated_at: "t".into(), invoice_prefix: "INV".into(), printer_type: "none".into(),
            printer_name: String::new(), printer_address: String::new(), paper_width_mm: 58, auto_print: true, round_off_mode: "customer".into(), google_email: None, google_refresh_token: None, google_client_id: None, last_drive_backup_at: None, last_drive_backup_size_bytes: None, shop_logo_data_url: None,
        };
        let p = auto_print_payload(&settings, PosResult::err(PosApiErrorCode::PrinterNotConfigured, "x"));
        assert!(!p.success);
        assert!(p.message.unwrap().contains("no printer is configured"));
        settings.printer_type = "usb".into();
        let okp = auto_print_payload(&settings, PosResult::ok(PrintResult { success: true, message: None }));
        assert!(okp.success);
        let badp = auto_print_payload(&settings, PosResult::err(PosApiErrorCode::InvalidAmount, "offline"));
        assert!(!badp.success);
        assert_eq!(badp.message.as_deref(), Some("offline"));
        let wire = serde_json::to_string(&okp).unwrap();
        assert_eq!(wire, r#"{"success":true,"message":null}"#);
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
            (PosApiErrorCode::PrinterNotConfigured, "printer_not_configured"),
        ];
        assert_eq!(codes.len(), 12);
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
            image_path: None,
            barcode: None,
            updated_at: "2026-01-01T00:00:00Z".into(),
            device_id: "local-device".into(),
        };
        assert_eq!(
            keys(&product),
            vec![
                "barcode",
                "cost_paise",
                "device_id",
                "gst_rate_bps",
                "id",
                "image_path",
                "low_threshold",
                "mrp_paise",
                "name",
                "sku",
                "stock_qty",
                "unit",
                "unit_price_paise",
                "updated_at"
            ]
        );
        let pv = serde_json::to_value(&product).unwrap();
        assert_eq!(pv["unit"], "kg");
        assert_eq!(pv["stock_qty"], 1.5);
        let np: NewProduct = serde_json::from_str(r#"{"name":"N","sku":"S","unit":"ltr","unit_price_paise":100,"mrp_paise":120,"gst_rate_bps":500,"stock_qty":2.5,"low_threshold":0.5,"cost_paise":50}"#).unwrap();
        assert_eq!(np.unit, Unit::Ltr);
        assert_eq!(
            keys(&np),
            vec![
                "barcode",
                "cost_paise",
                "gst_rate_bps",
                "low_threshold",
                "mrp_paise",
                "name",
                "sku",
                "stock_qty",
                "unit",
                "unit_price_paise"
            ]
        );
        let patch_all_none = ProductPatch::default();
        assert_eq!(keys(&patch_all_none).len(), 11);
        assert!(wire(&patch_all_none).contains(r#""unit_price_paise":null"#));
        let patch: ProductPatch =
            serde_json::from_str(r#"{"unit_price_paise":900,"name":"X"}"#).unwrap();
        assert_eq!(patch.unit_price_paise, Some(900));
        assert_eq!(patch.mrp_paise, None);
        assert_eq!(patch.unit, None);

        // ---- CartItem / HeldBill ----
        let item = CartItem {
            product_id: "p1".into(),
            qty: 2.5,
            unit_price_paise: 4200,
            batch_id: None,
            cost_price_paise: None,
        };
        assert_eq!(keys(&item), vec!["batch_id", "cost_price_paise", "product_id", "qty", "unit_price_paise"]);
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
            serde_json::to_value(&held_some).unwrap()["items"][0]["product_id"],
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
            invoice_no: "INV-0001".into(),
            items: vec![InvoiceItem {
                product_id: item.product_id.clone(),
                qty: item.qty,
                unit_price_paise: item.unit_price_paise,
                batch_id: None,
                cost_price_paise: None }],
            subtotal_paise: 10500,
            gst_paise: 500,
            cgst_paise: 250,
            sgst_paise: 250,
            total_paise: 10500,
            round_off_paise: 0,
            discount_paise: 0,
            payment_mode: PaymentMode::Cash,
            customer_id: None,
            invoice_type: None,
            buyer_gstin: None,
            created_at: "2026-01-01T00:00:00Z".into(),
        };
        assert_eq!(
            keys(&inv_none),
            vec![
                "cgst_paise",
                "created_at",
                "discount_paise",
                "gst_paise",
                "id",
                "invoice_no",
                "items",
                "payment_mode",
                "round_off_paise",
                "sgst_paise",
                "subtotal_paise",
                "total_paise"
            ]
        );
        assert_eq!(
            serde_json::to_value(&inv_none).unwrap()["payment_mode"],
            "cash"
        );
        let inv_some = Invoice {
            payment_mode: PaymentMode::CreditKhata,
            customer_id: Some("c1".into()),
            ..inv_none.clone()
        };
        assert!(keys(&inv_some).contains(&"customer_id".to_string()));
        assert_eq!(
            serde_json::to_value(&inv_some).unwrap()["payment_mode"],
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
                "buyerGstin",
                "customerId",
                "discountPaise",
                "invoiceType",
                "paymentMode",
                "roundOffMode",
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
            let state = licensed_state("upd-ledger").await;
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
            .fetch_one(&state.pool_snapshot().await)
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
            .fetch_one(&state.pool_snapshot().await)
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
            .fetch_one(&state.pool_snapshot().await)
            .await
            .unwrap();
            assert_eq!(neg_delta, -5.5);

            // Ledger failure rolls back the product update atomically.
            sqlx::query("DROP TABLE stock_ledger")
                .execute(&state.pool_snapshot().await)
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
            let state = licensed_state("ins-exact").await;

            // 3_002_399_751_580_331 * 3 = 9_007_199_254_740_993 = 2^53 + 1 (not exact in f64).
            // 3_002_399_751_580_329 * 3 = 9_007_199_254_740_987 (not exact in f64).
            let mut p1_np = new_product("EXACT-1", 3_002_399_751_580_331, 0, 100.0);
            p1_np.cost_paise = 3_002_399_751_580_329;
            let p1 = unwrap(product_add_core(&state, p1_np).await);
            unwrap(cart_add_core(&state, p1.id.clone(), 3.0, None).await);
            let inv1 = unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        round_off_mode: None,
                        customer_id: None, invoice_type: None, buyer_gstin: None },
                )
                .await,
            );
            assert_eq!(inv1.subtotal_paise, 9_007_199_254_740_993);

            // Fractional qty with price > 2^53: 10_000_000_000_000_003 * 1.5 = 15_000_000_000_000_004.5 -> 15_000_000_000_000_005.
            let mut p2_np = new_product("EXACT-2", 10_000_000_000_000_003, 0, 100.0);
            p2_np.unit = Unit::Kg;
            p2_np.cost_paise = 10_000_000_000_000_001; // * 1.5 = 15_000_000_000_000_001.5 -> 15_000_000_000_000_002
            let p2 = unwrap(product_add_core(&state, p2_np).await);
            unwrap(cart_add_core(&state, p2.id.clone(), 1.5, None).await);
            unwrap(
                checkout_core(
                    &state,
                    CheckoutInput {
                        payment_mode: "cash".into(),
                        discount_paise: None,
                        round_off_paise: None,
                        round_off_mode: None,
                        customer_id: None, invoice_type: None, buyer_gstin: None },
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
                unwrap(cart_add_core(&state, p3.id.clone(), 1.0, None).await);
                unwrap(
                    checkout_core(
                        &state,
                        CheckoutInput {
                            payment_mode: "cash".into(),
                            discount_paise: None,
                            round_off_paise: None,
                            round_off_mode: None,
                            customer_id: None, invoice_type: None, buyer_gstin: None },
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
            let state = licensed_state("qty-ovf").await;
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
            .fetch_one(&state.pool_snapshot().await)
            .await
            .unwrap();
            assert_eq!(purchases, 0);

            // cart_add overflow: 1e308 + 1e308 = inf -> InvalidQty, cart qty unchanged.
            let cart = unwrap(cart_add_core(&state, p.id.clone(), 1e308, None).await);
            assert_eq!(cart[0].qty, 1e308);
            assert_eq!(
                errcode(&cart_add_core(&state, p.id.clone(), 1e308, None).await),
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
            let state = licensed_state("hold-ser").await;
            let mut np = new_product("HOLD-INF", 100, 0, 10.0);
            np.unit = Unit::Kg;
            let p = unwrap(product_add_core(&state, np).await);
            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
            // Simulate a corrupt non-finite qty already in cart_items (SQLite 1e999 -> +Inf).
            sqlx::query("UPDATE cart_items SET qty = 1e999 WHERE product_id = ?")
                .bind(&p.id)
                .execute(&state.pool_snapshot().await)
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
            let state = Arc::new(licensed_state("capatomic").await);
            {
                let mut tx = state.pool_snapshot().await.begin().await.unwrap();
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
                    cart_add_core(&s, format!("cc-{i}"), 1.0, None).await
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
            let state = Arc::new(licensed_state("capheldatomic").await);
            let p = add_ok(&state, "CHA-0", 100, 0, 100.0).await;
            for i in 0..2 {
                unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
                unwrap(held_bill_hold_core(&state, format!("pre-{i}"), None).await);
            }
            {
                let mut tx = state.pool_snapshot().await.begin().await.unwrap();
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
                    let _ = cart_add_core(&s, format!("ch-{i}"), 1.0, None).await;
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
            let state = licensed_state("precommit-prod").await;
            let p = add_ok(&state, "PRE-1", 1000, 0, 0.0).await;
            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
            {
                let opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", state.db_path.display()))
                    .unwrap().foreign_keys(false);
                let pool2 = SqlitePool::connect_with(opts).await.unwrap();
                sqlx::query("DELETE FROM products WHERE id = ?").bind(&p.id).execute(&pool2).await.unwrap();
                pool2.close().await;
            }
            let bad = checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: None, round_off_paise: None, customer_id: None,
                round_off_mode: None, invoice_type: None, buyer_gstin: None }).await;
            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let n: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices").fetch_one(&state.pool_snapshot().await).await.unwrap();
            assert_eq!(n, 0);
            cleanup(&state).await;

            // Customer deleted after cart_add: in-tx pre-check -> not_found, cart preserved.
            let state = licensed_state("precommit-cust").await;
            insert_customer(&state, "pre-cust", 0).await;
            let p = add_ok(&state, "PRE-2", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
            sqlx::query("DELETE FROM customers WHERE id = ?").bind("pre-cust").execute(&state.pool_snapshot().await).await.unwrap();
            let bad = checkout_core(&state, CheckoutInput {
                payment_mode: "credit_khata".into(), discount_paise: None, round_off_paise: None,
                round_off_mode: None,
                customer_id: Some("pre-cust".into()), invoice_type: None, buyer_gstin: None }).await;
            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            let n: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices").fetch_one(&state.pool_snapshot().await).await.unwrap();
            assert_eq!(n, 0);
            cleanup(&state).await;
        });
    }

    #[test]
    fn b031_roundoff_bound_formula_negative_airlock_and_barcode_normalization() {
        run(async {
            let state = licensed_state("b031").await;
            // Barcode "" -> NULL on add; duplicate/empty barcodes allowed.
            let mut np = new_product("B031-A", 10000, 1800, 10.0);
            np.barcode = Some("".into());
            let a = unwrap(product_add_core(&state, np).await);
            assert_eq!(a.barcode, None);
            let mut np2 = new_product("B031-B", 5000, 0, 10.0);
            np2.barcode = Some("DUP-1".into());
            let b = unwrap(product_add_core(&state, np2.clone()).await);
            let mut np3 = new_product("B031-C", 5000, 0, 10.0);
            np3.barcode = Some("DUP-1".into());
            let c = unwrap(product_add_core(&state, np3).await);
            assert_eq!(b.barcode.as_deref(), Some("DUP-1"));
            assert_eq!(c.barcode.as_deref(), Some("DUP-1"));
            // Update with "" clears barcode to NULL.
            let cleared = unwrap(product_update_core(&state, b.id.clone(), ProductPatch {
                barcode: Some("".into()), ..Default::default()
            }).await);
            assert_eq!(cleared.barcode, None);
            // stock_in_core accepts no barcode and persists normalize_barcode:
            // a legacy '' written directly must not survive a restock.
            sqlx::query("UPDATE products SET barcode = '' WHERE id = ?")
                .bind(&a.id).execute(&state.pool_snapshot().await).await.unwrap();
            let restocked = unwrap(stock_in_core(&state, a.id.clone(), 1.0).await);
            assert_eq!(restocked.barcode, None);

            // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
            let inv = unwrap(checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: Some(100), round_off_paise: Some(50), customer_id: None,
                round_off_mode: None, invoice_type: None, buyer_gstin: None }).await);
            assert_eq!(inv.subtotal_paise, 10000);
            assert_eq!(inv.total_paise, 10000 - 100 + 50);
            assert_eq!(inv.gst_paise, 1525);
            assert_eq!(inv.cgst_paise + inv.sgst_paise, inv.gst_paise);

            // Round-off bound: ±99 ok, ±100 ₹1.00 rejected.
            for ro in [100i64, -100, 124000] {
                unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
                let bad = checkout_core(&state, CheckoutInput {
                    payment_mode: "cash".into(), discount_paise: None, round_off_paise: Some(ro), customer_id: None,
                    round_off_mode: None, invoice_type: None, buyer_gstin: None }).await;
                assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount, "roundOff {ro}");
                unwrap(cart_clear_core(&state).await);
            }
            for ro in [99i64, -99] {
                unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
                let ok_inv = unwrap(checkout_core(&state, CheckoutInput {
                    payment_mode: "cash".into(), discount_paise: None, round_off_paise: Some(ro), customer_id: None,
                    round_off_mode: None, invoice_type: None, buyer_gstin: None }).await);
                assert_eq!(ok_inv.total_paise, 10000 + ro);
            }

            // Negative-total airlocks: discount > subtotal; roundOff making total < 0.
            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
            let bad = checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: Some(10001), round_off_paise: None, customer_id: None,
                round_off_mode: None, invoice_type: None, buyer_gstin: None }).await;
            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
            let bad = checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: Some(10000), round_off_paise: Some(-99), customer_id: None,
                round_off_mode: None, invoice_type: None, buyer_gstin: None }).await;
            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
            cleanup(&state).await;
        });
    }

    #[test]
    fn b031_migration_0003_idempotent_and_normalizes_empty_barcode() {
        run(async {
            // Part A: exercise REAL pre-v3 data. Apply 0001+0002 by hand,
            // insert a product with barcode='' plus a UNIQUE index on
            // barcode, then run migration 0003 itself.
            let path = temp_db("b031-mig-pre");
            let opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", path.display()))
                .unwrap().create_if_missing(true).foreign_keys(true);
            let pool = SqlitePool::connect_with(opts).await.unwrap();
            sqlx::raw_sql(include_str!("../migrations/0001_init.sql")).execute(&pool).await.unwrap();
            sqlx::raw_sql(include_str!("../migrations/0002_batches_settings_images.sql")).execute(&pool).await.unwrap();
            let ins = |id: &'static str, sku: &'static str, barcode: &'static str| {
                let pool = pool.clone();
                async move {
                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id, barcode) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 1, 0, 50, '2026-01-01T00:00:00Z', 'local-device', ?)")
                        .bind(id).bind(format!("Item {sku}")).bind(sku).bind(barcode)
                        .execute(&pool).await
                }
            };
            ins("pre-1", "PRE3-1", "").await.unwrap();
            ins("pre-2", "PRE3-2", "SHARED-1").await.unwrap();
            sqlx::query("CREATE UNIQUE INDEX idx_products_barcode ON products(barcode)")
                .execute(&pool).await.unwrap();
            let idx_before: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM sqlite_master WHERE type='index' AND name='idx_products_barcode'")
                .fetch_one(&pool).await.unwrap();
            assert_eq!(idx_before, 1);
            // The pre-v3 UNIQUE index really forbids a second SHARED-1.
            assert!(ins("pre-dup", "PRE3-DUP", "SHARED-1").await.is_err());

            // Run migration 0003 (twice: idempotency).
            sqlx::raw_sql(include_str!("../migrations/0003_non_unique_barcode.sql")).execute(&pool).await.unwrap();
            sqlx::raw_sql(include_str!("../migrations/0003_non_unique_barcode.sql")).execute(&pool).await.unwrap();

            let idx_after: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM sqlite_master WHERE type='index' AND name='idx_products_barcode'")
                .fetch_one(&pool).await.unwrap();
            assert_eq!(idx_after, 0, "0003 must drop idx_products_barcode");
            let empty: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products WHERE barcode = ''")
                .fetch_one(&pool).await.unwrap();
            assert_eq!(empty, 0, "0003 must normalize '' -> NULL");
            let bc1: Option<String> = sqlx::query_scalar("SELECT barcode FROM products WHERE id='pre-1'")
                .fetch_one(&pool).await.unwrap();
            assert_eq!(bc1, None);
            // A second product with the same non-empty barcode now inserts cleanly.
            ins("pre-3", "PRE3-3", "SHARED-1").await.unwrap();
            let shared: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products WHERE barcode='SHARED-1'")
                .fetch_one(&pool).await.unwrap();
            assert_eq!(shared, 2);
            pool.close().await;
            let _ = std::fs::remove_file(&path);
            let _ = std::fs::remove_file(format!("{}-wal", path.display()));
            let _ = std::fs::remove_file(format!("{}-shm", path.display()));

            // Part B: full migrate! path reaches v3 and is re-runnable.
            let state = licensed_state("b031-mig").await;
            let mut np = new_product("B031-MIG", 100, 0, 1.0);
            np.barcode = Some("  ".into());
            let p = unwrap(product_add_core(&state, np).await);
            assert_eq!(p.barcode, None);
            run_migrations(&state.pool_snapshot().await).await.expect("re-run migrations");
            run_migrations(&state.pool_snapshot().await).await.expect("re-run migrations again");
            let empty: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products WHERE barcode = ''")
                .fetch_one(&state.pool_snapshot().await).await.unwrap();
            assert_eq!(empty, 0);
            let version: i64 = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
                .fetch_one(&state.pool_snapshot().await).await.unwrap();
            assert_eq!(version, 12);
            cleanup(&state).await;
        });
    }

    #[test]
    fn b05_roundoff_backup_restore_reports_and_google_airlocks() {
        run(async {
            let state = licensed_state("b05").await;
            let prod = add_ok(&state, "B05-1", 1050, 0, 100.0).await;
            // customer mode: 1050 -> 1000 (-50)
            unwrap(cart_add_core(&state, prod.id.clone(), 1.0, None).await);
            let inv = unwrap(checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: None, round_off_paise: None,
                round_off_mode: Some("customer".into()), customer_id: None, invoice_type: None, buyer_gstin: None }).await);
            assert_eq!((inv.round_off_paise, inv.total_paise), (-50, 1000));
            // shop mode: 1050 -> 1100 (+50)
            unwrap(cart_add_core(&state, prod.id.clone(), 1.0, None).await);
            let inv = unwrap(checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: None, round_off_paise: None,
                round_off_mode: Some("shop".into()), customer_id: None, invoice_type: None, buyer_gstin: None }).await);
            assert_eq!((inv.round_off_paise, inv.total_paise), (50, 1100));
            // persisted settings fallback (mode None, paise None)
            let upd = unwrap(store_settings_update_core(&state, NewStoreSettings {
                invoice_prefix: None,
                shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
                printer_type: None, printer_name: None, printer_address: None, paper_width_mm: None,
                auto_print: None, round_off_mode: Some("shop".into()),
                google_email: None, google_refresh_token: None, clear_printer: None, clear_google_account: None,
                google_client_id: None,
            }).await);
            assert_eq!(upd.round_off_mode, "shop");
            unwrap(cart_add_core(&state, prod.id.clone(), 1.0, None).await);
            let inv = unwrap(checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: None, round_off_paise: None,
                round_off_mode: None, customer_id: None, invoice_type: None, buyer_gstin: None }).await);
            assert_eq!(inv.total_paise, 1100);
            // invalid mode -> InvalidAmount, cart preserved
            unwrap(cart_add_core(&state, prod.id.clone(), 1.0, None).await);
            let bad = checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: None, round_off_paise: None,
                round_off_mode: Some("bogus".into()), customer_id: None, invoice_type: None, buyer_gstin: None }).await;
            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
            unwrap(cart_clear_core(&state).await);
            // backup -> preview -> restore roundtrip
            let dir = std::env::temp_dir().join(format!("hal-b05-{}", Uuid::new_v4()));
            std::fs::create_dir_all(&dir).unwrap();
            let dir_s = dir.to_string_lossy().to_string();
            let artifact = unwrap(export_backup_file(&state, &dir_s).await);
            assert!(Path::new(&artifact.path).exists());
            assert_eq!(artifact.sha256.len(), 64);
            let preview = unwrap(preview_backup_file(&state, &artifact.path).await);
            assert!(preview.valid && preview.magic_ok && preview.sha256_ok);
            assert_eq!(preview.invoice_count, 3);
            let _extra = add_ok(&state, "B05-2", 2000, 0, 5.0).await;
            let restored = unwrap(restore_backup_file(&state, &artifact.path).await);
            assert!(restored.restored);
            assert_eq!(restored.invoice_count, 3);
            assert_eq!(unwrap(product_list_core(&state).await).len(), 1);
            // corrupt backup -> typed error
            let corrupt = dir.join("corrupt.halkhata.gz");
            std::fs::write(&corrupt, b"not a backup").unwrap();
            assert_eq!(errcode(&preview_backup_file(&state, corrupt.to_str().unwrap()).await), PosApiErrorCode::InvalidAmount);
            // GST + Khata reports
            let ym = now_iso()[..7].to_string();
            let gst = unwrap(export_gst_report_csv(&state, &ym, &dir_s).await);
            assert_eq!(gst.record_count, 3);
            assert!(Path::new(&gst.path).exists());
            assert!(std::fs::read_to_string(&gst.path).unwrap().contains("Invoice No,Date,Customer,GSTIN,Taxable Value,CGST,SGST,Total"));
            assert_eq!(errcode(&export_gst_report_csv(&state, "2026-13", &dir_s).await), PosApiErrorCode::InvalidAmount);
            assert_eq!(errcode(&export_khata_statement_csv(&state, Some("ghost-b05"), &dir_s).await), PosApiErrorCode::NotFound);
            let khata = unwrap(export_khata_statement_csv(&state, None, &dir_s).await);
            assert!(Path::new(&khata.path).exists());
            // insights summary + google empty client id
            let summary = unwrap(insights_summary_core(&state).await);
            assert_eq!(summary.items.len(), 1);
            assert_eq!(summary.expected_revenue_paise, 3150);
            let gerr = google_drive_connect(&state, "  ").await;
            assert_eq!(errcode(&gerr), PosApiErrorCode::InvalidAmount);
            assert!(gerr.error.unwrap().message.contains("Google Drive Client ID not configured"));
            let _ = std::fs::remove_dir_all(&dir);
            cleanup(&state).await;
        });
    }

    fn start_mock_google_server(backup_holder: std::sync::Arc<std::sync::Mutex<Vec<u8>>>) -> String {
        use std::io::{BufRead, BufReader, Read as _, Write as _};
        let listener = std::net::TcpListener::bind("127.0.0.1:0").expect("mock google bind");
        let port = listener.local_addr().unwrap().port();
        std::thread::spawn(move || {
            for stream in listener.incoming() {
                let mut stream = match stream { Ok(s) => s, Err(_) => continue };
                let mut reader = match stream.try_clone() { Ok(s) => BufReader::new(s), Err(_) => continue };
                let mut request_line = String::new();
                if reader.read_line(&mut request_line).is_err() { continue; }
                let mut content_length = 0usize;
                loop {
                    let mut line = String::new();
                    match reader.read_line(&mut line) {
                        Ok(0) | Err(_) => break,
                        Ok(_) => {
                            if line == "\r\n" || line == "\n" { break; }
                            let lower = line.to_lowercase();
                            if let Some(v) = lower.strip_prefix("content-length:") {
                                content_length = v.trim().parse().unwrap_or(0);
                            }
                        }
                    }
                }
                let mut body = vec![0u8; content_length];
                let _ = reader.read_exact(&mut body);
                let body_s = String::from_utf8_lossy(&body).to_string();
                let (ctype, payload): (&str, Vec<u8>) = if request_line.starts_with("POST /token") {
                    if body_s.contains("authorization_code") {
                        ("application/json", br#"{"access_token":"mock-access-token","refresh_token":"mock-refresh-token","token_type":"Bearer"}"#.to_vec())
                    } else {
                        ("application/json", br#"{"access_token":"mock-access-token","token_type":"Bearer"}"#.to_vec())
                    }
                } else if request_line.starts_with("GET /userinfo") {
                    ("application/json", br#"{"email":"mock.user@gmail.com","sub":"123"}"#.to_vec())
                } else if request_line.starts_with("POST /upload") {
                    ("application/json", br#"{"id":"mock-file-1","name":"hal-khata-backup-mock.halkhata.gz"}"#.to_vec())
                } else if request_line.starts_with("GET /files/mock-file-1") {
                    ("application/octet-stream", backup_holder.lock().unwrap().clone())
                } else if request_line.starts_with("GET /files") {
                    let size = backup_holder.lock().unwrap().len();
                    ("application/json", format!(r#"{{"files":[{{"id":"mock-file-1","name":"hal-khata-backup-mock.halkhata.gz","size":"{size}","createdTime":"2026-12-13T00:00:00Z"}}]}}"#).into_bytes())
                } else {
                    ("text/plain", b"not found".to_vec())
                };
                let status = if request_line.starts_with("GET /nope") { "404 Not Found" } else { "200 OK" };
                let resp = format!("HTTP/1.1 {status}\r\nContent-Type: {ctype}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n", payload.len());
                let _ = stream.write_all(resp.as_bytes());
                let _ = stream.write_all(&payload);
                let _ = stream.flush();
            }
        });
        format!("http://127.0.0.1:{port}")
    }

    fn percent_decode_str(s: &str) -> String {
        let bytes = s.as_bytes();
        let mut out = Vec::new();
        let mut i = 0;
        while i < bytes.len() {
            if bytes[i] == b'%' && i + 2 < bytes.len() {
                let hex = std::str::from_utf8(&bytes[i + 1..i + 3]).unwrap_or("00");
                if let Ok(v) = u8::from_str_radix(hex, 16) { out.push(v); i += 3; continue; }
            }
            if bytes[i] == b'+' { out.push(b' '); } else { out.push(bytes[i]); }
            i += 1;
        }
        String::from_utf8_lossy(&out).to_string()
    }

    #[test]
    fn b05_oauth_loopback_and_drive_mock_flow() {
        run(async {
            let state = licensed_state("b05-oauth").await;
            let holder = std::sync::Arc::new(std::sync::Mutex::new(Vec::new()));
            let base = start_mock_google_server(holder.clone());
            let probe = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
            let loop_port = probe.local_addr().unwrap().port();
            drop(probe);
            let bind_addr = format!("127.0.0.1:{loop_port}");
            let url_file = std::env::temp_dir().join(format!("hal-oauth-url-{}.txt", Uuid::new_v4()));
            unsafe { std::env::set_var("HALKHATA_OAUTH_URL_FILE", url_file.to_string_lossy().to_string()) }
            let state2 = state.clone();
            let base2 = base.clone();
            let bind2 = bind_addr.clone();
            let handle = tauri::async_runtime::spawn(async move {
                google_drive_connect_with_endpoints(&state2, "mock-client-id", &format!("{base2}/auth"), &format!("{base2}/token"), &format!("{base2}/userinfo"), &bind2).await
            });
            let mut auth_url = String::new();
            for _ in 0..100 {
                if let Ok(s) = std::fs::read_to_string(&url_file) { if !s.is_empty() { auth_url = s; break; } }
                tokio::time::sleep(std::time::Duration::from_millis(50)).await;
            }
            assert!(!auth_url.is_empty(), "oauth helper must expose auth url for browser");
            let get_param = |u: &str, k: &str| -> String {
                let query = u.split('?').nth(1).unwrap_or("");
                for pair in query.split('&') {
                    if let Some((kk, vv)) = pair.split_once('=') {
                        if kk == k { return percent_decode_str(vv); }
                    }
                }
                String::new()
            };
            let redirect = get_param(&auth_url, "redirect_uri");
            let state_param = get_param(&auth_url, "state");
            assert!(redirect.contains("/oauth/callback"), "redirect_uri={redirect}");
            assert!(!state_param.is_empty());
            let redirect_t = redirect.clone();
            let state_t = state_param.clone();
            std::thread::spawn(move || {
                use std::io::{Read as _, Write as _};
                let hostport = redirect_t.trim_start_matches("http://").split('/').next().unwrap_or("").to_string();
                if let Ok(mut s) = std::net::TcpStream::connect(&hostport) {
                    let req = format!("GET /oauth/callback?code=mock-auth-code&state={state_t} HTTP/1.1\r\nHost: {hostport}\r\nConnection: close\r\n\r\n");
                    let _ = s.write_all(req.as_bytes());
                    let mut buf = vec![0u8; 4096];
                    let _ = s.read(&mut buf);
                }
            });
            let status = handle.await.expect("oauth task").value.expect("oauth status ok");
            assert!(status.connected);
            assert_eq!(status.email.as_deref(), Some("mock.user@gmail.com"));
            let settings = unwrap(store_settings_get_core(&state).await);
            assert_eq!(settings.google_client_id.as_deref(), Some("mock-client-id"));
            assert_eq!(settings.google_refresh_token.as_deref(), Some("mock-refresh-token"));
            assert_eq!(settings.google_email.as_deref(), Some("mock.user@gmail.com"));
            unsafe { std::env::remove_var("HALKHATA_OAUTH_URL_FILE") }
            let _ = std::fs::remove_file(&url_file);
            // Drive upload/list/download-restore against mock server.
            let cache = std::env::temp_dir().join(format!("hal-b05-drive-{}", Uuid::new_v4()));
            std::fs::create_dir_all(&cache).unwrap();
            let cache_s = cache.to_string_lossy().to_string();
            let token_url = format!("{base}/token");
            let info = unwrap(google_drive_backup_now_with_endpoints(&state, &cache_s, &token_url, &format!("{base}/upload?uploadType=multipart")).await);
            assert_eq!(info.file_id, "mock-file-1");
            let list = unwrap(google_drive_list_backups_with_endpoints(&state, &token_url, &format!("{base}/files")).await);
            assert_eq!(list.len(), 1);
            assert_eq!(list[0].file_id, "mock-file-1");
            let artifact = unwrap(export_backup_file(&state, &cache_s).await);
            *holder.lock().unwrap() = std::fs::read(&artifact.path).unwrap();
            let before = unwrap(product_list_core(&state).await).len();
            let _extra = add_ok(&state, "B05-DRIVE", 1000, 0, 1.0).await;
            assert_eq!(unwrap(product_list_core(&state).await).len(), before + 1);
            let restored = unwrap(google_drive_restore_with_endpoints(&state, "mock-file-1", &cache_s, &token_url, &format!("{base}/files")).await);
            assert!(restored.restored);
            assert_eq!(unwrap(product_list_core(&state).await).len(), before);
            let leftovers: Vec<_> = std::fs::read_dir(&cache).unwrap().filter_map(|e| e.ok()).filter(|e| e.file_name().to_string_lossy().contains("hal-khata-drive-restore")).collect();
            assert!(leftovers.is_empty(), "downloaded temp backup must be deleted: {leftovers:?}");
            let _ = std::fs::remove_dir_all(&cache);
            cleanup(&state).await;
        });
    }

    #[test]
    fn b05_clear_printer_persists_auto_print_false() {
        run(async {
            let state = licensed_state("b05-clear-printer").await;
            let _ = unwrap(store_settings_get_core(&state).await);
            let set = unwrap(store_settings_update_core(&state, NewStoreSettings {
                invoice_prefix: None,
                shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
                printer_type: Some("usb".into()), printer_name: Some("P".into()), printer_address: Some("/dev/ttyUSB0".into()),
                paper_width_mm: Some(80), auto_print: Some(true), round_off_mode: None,
                google_email: None, google_refresh_token: None, google_client_id: None,
                clear_printer: None, clear_google_account: None,
            }).await);
            assert!(set.auto_print);
            let cleared = unwrap(store_settings_update_core(&state, NewStoreSettings {
                invoice_prefix: None,
                shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
                printer_type: None, printer_name: None, printer_address: None,
                paper_width_mm: None, auto_print: None, round_off_mode: None,
                google_email: None, google_refresh_token: None, google_client_id: None,
                clear_printer: Some(true), clear_google_account: None,
            }).await);
            assert!(!cleared.auto_print);
            let db_auto: i64 = sqlx::query_scalar("SELECT auto_print FROM store_settings WHERE id='1'")
                .fetch_one(&state.pool_snapshot().await).await.unwrap();
            assert_eq!(db_auto, 0, "clear_printer must persist auto_print=0");
            cleanup(&state).await;
        });
    }

    #[test]
    fn b05_backup_bounds_overflow_rejected() {
        run(async {
            assert_eq!(MAX_BACKUP_ARCHIVE_BYTES, 52_428_800);
            assert_eq!(MAX_BACKUP_DECOMPRESSED_BYTES, 134_217_728);
            // Decompressed bound: gzip payload larger than the bound is rejected.
            let gz = gzip_compress(&vec![0u8; 2048]).expect("gzip zeros");
            assert!(gzip_decompress_bounded(&gz, 1024).is_err());
            // Archive bound: sparse file of MAX+1 bytes is rejected on preview.
            let state = licensed_state("b05-bounds").await;
            let big = std::env::temp_dir().join(format!("hal-b05-big-{}.halkhata.gz", Uuid::new_v4()));
            let f = std::fs::File::create(&big).unwrap();
            f.set_len((MAX_BACKUP_ARCHIVE_BYTES + 1) as u64).unwrap();
            drop(f);
            let r = preview_backup_file(&state, big.to_str().unwrap()).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
            let _ = std::fs::remove_file(&big);
            cleanup(&state).await;
        });
    }

    #[test]
    fn b05_migration_0005_round_off_insert_and_update_triggers() {
        run(async {
            let state = licensed_state("b05-mig-trigger").await;
            let pool = state.pool_snapshot().await;
            let ins_bad = sqlx::query("INSERT INTO store_settings (id, shop_name, updated_at, round_off_mode) VALUES ('2', 'X', '2026-01-01T00:00:00Z', 'bogus')")
                .execute(&pool).await;
            assert!(ins_bad.is_err(), "invalid round_off_mode INSERT must be rejected");
            let upd_bad = sqlx::query("UPDATE store_settings SET round_off_mode='bogus' WHERE id='1'")
                .execute(&pool).await;
            assert!(upd_bad.is_err(), "invalid round_off_mode UPDATE must be rejected");
            let ins_ok = sqlx::query("INSERT INTO store_settings (id, shop_name, updated_at, round_off_mode) VALUES ('3', 'Y', '2026-01-01T00:00:00Z', 'shop')")
                .execute(&pool).await;
            assert!(ins_ok.is_ok(), "valid round_off_mode INSERT must succeed: {ins_ok:?}");
            cleanup(&state).await;
        });
    }

    #[test]
    fn b05_max_image_size_5mib_boundary() {
        run(async {
            assert_eq!(MAX_IMAGE_SIZE_BYTES, 5_242_880);
            let state = licensed_state("b05-image").await;
            let prod = add_ok(&state, "B05-IMG", 1000, 0, 1.0).await;
            let dir = std::env::temp_dir().join(format!("hal-b05-img-{}", Uuid::new_v4()));
            let exact = encode_base64(&vec![7u8; 5_242_880]);
            let ok = save_product_image_core(&state, &dir, &prod.id, &exact).await;
            assert!(ok.ok, "exactly 5MiB image must be accepted");
            let over = encode_base64(&vec![7u8; 5_242_881]);
            let bad = save_product_image_core(&state, &dir, &prod.id, &over).await;
            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
            assert!(bad.error.unwrap().message.contains("5242880"));
            let _ = std::fs::remove_dir_all(&dir);
            cleanup(&state).await;
        });
    }

    // ---------- b-06 Khata-Supplier real-boundary :memory: SQLite tests ----------

    async fn khata_supplier_mem_db() -> DbState {
        let opts = SqliteConnectOptions::from_str("sqlite::memory:")
            .expect("memory sqlite opts")
            .foreign_keys(true);
        let pool = sqlx::sqlite::SqlitePoolOptions::new()
            .max_connections(1)
            .connect_with(opts)
            .await
            .expect("connect :memory:");
        sqlx::migrate!("./migrations")
            .run(&pool)
            .await
            .expect("migrate :memory:");
        DbState {
            pool: std::sync::Arc::new(tokio::sync::RwLock::new(pool)),
            db_path: PathBuf::from(":memory:"),
        }
    }

    async fn khata_supplier_table_counts(pool: &SqlitePool) -> (i64, i64, i64, i64, i64, i64, i64, i64, i64) {
        let q = |t: &str| {
            let sql = format!("SELECT COUNT(*) FROM {t}");
            async move { sqlx::query_scalar::<_, i64>(&sql).fetch_one(pool).await.unwrap() }
        };
        (
            q("suppliers").await,
            q("supplier_dues_khata").await,
            q("purchase_orders").await,
            q("purchase_order_items").await,
            q("debit_notes").await,
            q("debit_note_items").await,
            q("product_batches").await,
            q("stock_ledger").await,
            q("idempotency_keys").await,
        )
    }

    #[test]
    fn khata_supplier_schema_constraints_and_fk_enforced() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys").fetch_one(&pool).await.unwrap();
            assert_eq!(fk, 1);

            // CHECK (credit_balance_paise >= 0)
            let neg_sup = sqlx::query(
                "INSERT INTO suppliers (id, name, credit_balance_paise, updated_at, device_id) VALUES ('s1', 'A', -1, '2026-01-01', 'd')"
            ).execute(&pool).await;
            assert!(neg_sup.is_err(), "negative credit_balance_paise must fail CHECK");

            let sup = unwrap(supplier_add_core(&state, NewSupplier { credit_days: None, name: "Apex Wholesale".into(), phone: Some("9999999999".into()), gstin: None, opening_due_paise: None }).await);
            assert_eq!(sup.credit_balance_paise, 0);

            // CHECK (amount_paise > 0) and CHECK (kind IN ('charge','payment'))
            let zero_due = sqlx::query(
                "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) VALUES ('d1', ?, 0, 'charge', 'x', '2026-01-01', 'd')"
            ).bind(&sup.id).execute(&pool).await;
            assert!(zero_due.is_err(), "zero amount_paise must fail CHECK");
            let bad_kind = sqlx::query(
                "INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) VALUES ('d2', ?, 100, 'refund', 'x', '2026-01-01', 'd')"
            ).bind(&sup.id).execute(&pool).await;
            assert!(bad_kind.is_err(), "invalid kind must fail CHECK");

            // CHECK (total_paise = subtotal_paise + gst_paise)
            let bad_po = sqlx::query(
                "INSERT INTO purchase_orders (id, supplier_id, subtotal_paise, gst_paise, total_paise, created_at, device_id) VALUES ('po1', ?, 1000, 180, 1200, '2026-01-01', 'd')"
            ).bind(&sup.id).execute(&pool).await;
            assert!(bad_po.is_err(), "mismatched total_paise must fail CHECK");

            // FK enforcement
            let bad_fk = sqlx::query(
                "INSERT INTO purchase_orders (id, supplier_id, subtotal_paise, gst_paise, total_paise, created_at, device_id) VALUES ('po2', 'nonexistent', 100, 0, 100, '2026-01-01', 'd')"
            ).execute(&pool).await;
            assert!(bad_fk.is_err(), "nonexistent supplier FK must fail");

            // idempotency_keys domain CHECK + composite PK (domain, key)
            let bad_dom = sqlx::query(
                "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) VALUES ('other', 'k1', 'h', 'r1', '2026-01-01')"
            ).execute(&pool).await;
            assert!(bad_dom.is_err(), "invalid idempotency domain must fail CHECK");
            sqlx::query(
                "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) VALUES ('purchase_order', 'k1', 'h', 'r1', '2026-01-01')"
            ).execute(&pool).await.unwrap();
            let dup_pk = sqlx::query(
                "INSERT INTO idempotency_keys (domain, key, payload_hash, reference_id, created_at) VALUES ('purchase_order', 'k1', 'h', 'r2', '2026-01-01')"
            ).execute(&pool).await;
            assert!(dup_pk.is_err(), "duplicate (domain, key) must fail PRIMARY KEY");
        });
    }

    #[test]
    fn khata_supplier_po_atomic_and_dues_and_stock_delta() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { credit_days: None, name: "Factory A".into(), phone: None, gstin: Some("27AABCU9603R1ZM".into()), opening_due_paise: None }).await);
            let p_pcs = add_ok(&state, "SUP-PCS", 5000, 1200, 0.0).await;
            let p_kg = unwrap(product_add_core(&state, NewProduct {
                name: "Loose Dal".into(), sku: "SUP-KG".into(), unit: Unit::Kg,
                unit_price_paise: 12000, mrp_paise: 13000, gst_rate_bps: 500,
                stock_qty: 0.0, low_threshold: 1.0, cost_paise: 10000, barcode: None,
            }).await);

            let po = unwrap(purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()),
                idempotency_key: Some("po-key-001".into()),
                items: vec![
                    NewPurchaseOrderItem { product_id: p_pcs.id.clone(), batch_id: None, qty: 10.0, cost_price_paise: 2500, gst_rate_bps: 1200 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None },
                    NewPurchaseOrderItem { product_id: p_kg.id.clone(), batch_id: None, qty: 2.5, cost_price_paise: 10000, gst_rate_bps: 500 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None },
                ],
            }).await);

            // Item 1: 10 * 2500 = 25000, gst 12% = 3000
            // Item 2: 2.5 * 10000 = 25000, gst 5% = 1250
            assert_eq!(po.subtotal_paise, 50000);
            assert_eq!(po.gst_paise, 4250);
            assert_eq!(po.total_paise, 54250);

            let suppliers = unwrap(supplier_list_core(&state).await);
            assert_eq!(suppliers.len(), 1);
            assert_eq!(suppliers[0].credit_balance_paise, 54250);

            let dues = unwrap(supplier_dues_list_core(&state, sup.id.clone()).await);
            assert_eq!(dues.len(), 1);
            assert_eq!(dues[0].kind, "charge");
            assert_eq!(dues[0].amount_paise, 54250);

            let ledger_sum_pcs: f64 = sqlx::query_scalar("SELECT SUM(delta_qty) FROM stock_ledger WHERE product_id = ? AND kind = 'purchase'")
                .bind(&p_pcs.id).fetch_one(&pool).await.unwrap();
            let batch_pcs: (f64, f64) = sqlx::query_as("SELECT qty_remaining, qty_received FROM product_batches WHERE product_id = ?")
                .bind(&p_pcs.id).fetch_one(&pool).await.unwrap();
            assert_eq!(ledger_sum_pcs, 10.0);
            assert_eq!(batch_pcs.0, 10.0);
            assert!(batch_pcs.0 <= batch_pcs.1);

            let batch_kg: (f64, f64) = sqlx::query_as("SELECT qty_remaining, qty_received FROM product_batches WHERE product_id = ?")
                .bind(&p_kg.id).fetch_one(&pool).await.unwrap();
            assert_eq!(batch_kg.0, 2.5);
            assert!(batch_kg.0 <= batch_kg.1);

            let pos = unwrap(purchase_order_list_core(&state).await);
            assert_eq!(pos.len(), 1);
            assert_eq!(pos[0].id, po.id);
        });
    }

    #[test]
    fn khata_supplier_po_validation_bounds_and_rollback() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { credit_days: None, name: "Factory B".into(), phone: None, gstin: None, opening_due_paise: None }).await);
            let p = add_ok(&state, "SUP-VAL", 2000, 500, 0.0).await;
            let before = khata_supplier_table_counts(&pool).await;

            // 0 qty
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None,
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 0.0, cost_price_paise: 100, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidQty);

            // fractional qty for pcs
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None,
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.5, cost_price_paise: 100, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidQty);

            // > max_qty (1_000_000)
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None,
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1_000_001.0, cost_price_paise: 100, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidQty);

            // invalid gst_rate_bps
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None,
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 2.0, cost_price_paise: 100, gst_rate_bps: 700 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidGstRate);

            // negative cost_price_paise
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None,
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 2.0, cost_price_paise: -10, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);

            // empty items & 501 items
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None, items: vec![],
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);

            let too_many = (0..501).map(|_| NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.0, cost_price_paise: 100, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }).collect();
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None, items: too_many,
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);

            // idempotency_key length bounds (0 and 129)
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: Some("".into()),
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.0, cost_price_paise: 100, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: Some("k".repeat(129)),
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.0, cost_price_paise: 100, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);

            // valid 1st item + invalid 2nd item => full rollback (0 delta across all 9 tables)
            let r = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: Some("rollback-key".into()),
                items: vec![
                    NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 5.0, cost_price_paise: 1000, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None },
                    NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: Some("missing-batch".into()), qty: 1.0, cost_price_paise: 1000, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None },
                ],
            }).await;
            assert_eq!(errcode(&r), PosApiErrorCode::NotFound);

            let after = khata_supplier_table_counts(&pool).await;
            assert_eq!(before, after, "rollback must produce 0 delta across all 9 tables");
        });
    }

    #[test]
    fn khata_supplier_payment_overpayment_rejected() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { credit_days: None, name: "Factory Pay".into(), phone: None, gstin: None, opening_due_paise: None }).await);
            let p = add_ok(&state, "SUP-PAY", 1000, 0, 0.0).await;
            let po = unwrap(purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None,
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 5.0, cost_price_paise: 2000, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await);
            assert_eq!(po.total_paise, 10000);

            // 0 and negative rejected
            assert_eq!(errcode(&supplier_payment_record_core(&state, sup.id.clone(), 0, None).await), PosApiErrorCode::InvalidAmount);
            assert_eq!(errcode(&supplier_payment_record_core(&state, sup.id.clone(), -500, None).await), PosApiErrorCode::InvalidAmount);

            // Overpayment rejected
            assert_eq!(errcode(&supplier_payment_record_core(&state, sup.id.clone(), 10001, None).await), PosApiErrorCode::InsufficientDues);
            let s1 = unwrap(supplier_list_core(&state).await);
            assert_eq!(s1[0].credit_balance_paise, 10000);

            // Partial payment
            let pay1 = unwrap(supplier_payment_record_core(&state, sup.id.clone(), 4000, Some("NEFT".into())).await);
            assert_eq!(pay1.amount_paise, 4000);
            assert_eq!(pay1.kind, "payment");
            let s2 = unwrap(supplier_list_core(&state).await);
            assert_eq!(s2[0].credit_balance_paise, 6000);

            // Exact payoff
            let _ = unwrap(supplier_payment_record_core(&state, sup.id.clone(), 6000, None).await);
            let s3 = unwrap(supplier_list_core(&state).await);
            assert_eq!(s3[0].credit_balance_paise, 0);

            // Further payment rejected
            assert_eq!(errcode(&supplier_payment_record_core(&state, sup.id.clone(), 1, None).await), PosApiErrorCode::InsufficientDues);
        });
    }

    #[test]
    fn khata_supplier_debit_note_atomic_overreturn_and_overdues() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup1 = unwrap(supplier_add_core(&state, NewSupplier { credit_days: None, name: "Sup1".into(), phone: None, gstin: None, opening_due_paise: None }).await);
            let sup2 = unwrap(supplier_add_core(&state, NewSupplier { credit_days: None, name: "Sup2".into(), phone: None, gstin: None, opening_due_paise: None }).await);
            let p = add_ok(&state, "SUP-DN", 5000, 1800, 0.0).await;

            let po = unwrap(purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup1.id.clone()), idempotency_key: None,
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 10.0, cost_price_paise: 1000, gst_rate_bps: 1800 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await);
            assert_eq!(po.total_paise, 11800);
            let batch_id: String = sqlx::query_scalar("SELECT id FROM product_batches WHERE product_id = ?")
                .bind(&p.id).fetch_one(&pool).await.unwrap();

            // Wrong supplier PO reference => NotFound
            let bad_po = debit_note_create_core(&state, NewDebitNote {
                supplier_id: sup2.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
                items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 1.0, cost_price_paise: 1000, gst_rate_bps: 1800 }],
            }).await;
            assert_eq!(errcode(&bad_po), PosApiErrorCode::NotFound);

            let before = khata_supplier_table_counts(&pool).await;
            // Over-return single line (11 > 10)
            let r1 = debit_note_create_core(&state, NewDebitNote {
                supplier_id: sup1.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
                items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 11.0, cost_price_paise: 1000, gst_rate_bps: 1800 }],
            }).await;
            assert_eq!(errcode(&r1), PosApiErrorCode::InsufficientStock);

            // Over-return split across two lines referencing same batch (6 + 5 = 11 > 10)
            let r2 = debit_note_create_core(&state, NewDebitNote {
                supplier_id: sup1.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
                items: vec![
                    NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 6.0, cost_price_paise: 1000, gst_rate_bps: 1800 },
                    NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 5.0, cost_price_paise: 1000, gst_rate_bps: 1800 },
                ],
            }).await;
            assert_eq!(errcode(&r2), PosApiErrorCode::InsufficientStock);

            // Exceeds supplier dues (return cost 2000 * 10 = 20000 > 11800)
            let r3 = debit_note_create_core(&state, NewDebitNote {
                supplier_id: sup1.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
                items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 10.0, cost_price_paise: 2000, gst_rate_bps: 0 }],
            }).await;
            assert_eq!(errcode(&r3), PosApiErrorCode::InsufficientDues);
            assert_eq!(before, khata_supplier_table_counts(&pool).await);

            // Valid debit note for 3 faulty items
            let dn = unwrap(debit_note_create_core(&state, NewDebitNote {
                supplier_id: sup1.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: Some("dn-001".into()),
                items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 3.0, cost_price_paise: 1000, gst_rate_bps: 1800 }],
            }).await);
            assert_eq!(dn.subtotal_paise, 3000);
            assert_eq!(dn.gst_paise, 540);
            assert_eq!(dn.total_paise, 3540);

            let bal: i64 = sqlx::query_scalar("SELECT credit_balance_paise FROM suppliers WHERE id = ?")
                .bind(&sup1.id).fetch_one(&pool).await.unwrap();
            assert_eq!(bal, 11800 - 3540);
            let rem: f64 = sqlx::query_scalar("SELECT qty_remaining FROM product_batches WHERE id = ?")
                .bind(&batch_id).fetch_one(&pool).await.unwrap();
            assert_eq!(rem, 7.0);
            let net_ledger: f64 = sqlx::query_scalar("SELECT SUM(delta_qty) FROM stock_ledger WHERE product_id = ?")
                .bind(&p.id).fetch_one(&pool).await.unwrap();
            assert_eq!(net_ledger, 7.0);

            let dns = unwrap(debit_note_list_core(&state).await);
            assert_eq!(dns.len(), 1);
            assert_eq!(dns[0].id, dn.id);
        });
    }

    #[test]
    fn khata_supplier_idempotency_replay_and_conflict() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { credit_days: None, name: "Sup Idemp".into(), phone: None, gstin: None, opening_due_paise: None }).await);
            let p = add_ok(&state, "SUP-IDM", 1000, 0, 0.0).await;

            let req = NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()),
                idempotency_key: Some("shared-key".into()),
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 4.0, cost_price_paise: 1000, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            };
            let po1 = unwrap(purchase_order_create_core(&state, req.clone()).await);
            let po2 = unwrap(purchase_order_create_core(&state, req).await);
            assert_eq!(po1.id, po2.id);
            let po_count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM purchase_orders").fetch_one(&pool).await.unwrap();
            assert_eq!(po_count, 1);

            let diff_po = NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()),
                idempotency_key: Some("shared-key".into()),
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 5.0, cost_price_paise: 1000, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            };
            assert_eq!(errcode(&purchase_order_create_core(&state, diff_po).await), PosApiErrorCode::IdempotencyConflict);

            // Same key string works independently in debit_note domain
            let batch_id: String = sqlx::query_scalar("SELECT id FROM product_batches WHERE product_id = ?")
                .bind(&p.id).fetch_one(&pool).await.unwrap();
            let dn_req = NewDebitNote {
                supplier_id: sup.id.clone(),
                purchase_order_id: Some(po1.id.clone()),
                idempotency_key: Some("shared-key".into()),
                items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id: batch_id.clone(), qty: 1.0, cost_price_paise: 1000, gst_rate_bps: 0 }],
            };
            let dn1 = unwrap(debit_note_create_core(&state, dn_req.clone()).await);
            let dn2 = unwrap(debit_note_create_core(&state, dn_req).await);
            assert_eq!(dn1.id, dn2.id);

            let diff_dn = NewDebitNote {
                supplier_id: sup.id.clone(),
                purchase_order_id: Some(po1.id.clone()),
                idempotency_key: Some("shared-key".into()),
                items: vec![NewDebitNoteItem { product_id: p.id.clone(), batch_id, qty: 2.0, cost_price_paise: 1000, gst_rate_bps: 0 }],
            };
            assert_eq!(errcode(&debit_note_create_core(&state, diff_dn).await), PosApiErrorCode::IdempotencyConflict);
            let bal: i64 = sqlx::query_scalar("SELECT credit_balance_paise FROM suppliers WHERE id = ?")
                .bind(&sup.id).fetch_one(&pool).await.unwrap();
            assert_eq!(bal, 3000);
        });
    }

    #[test]
    fn khata_supplier_max_batches_per_product_enforced() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { credit_days: None, name: "Sup Batch".into(), phone: None, gstin: None, opening_due_paise: None }).await);
            let p = add_ok(&state, "SUP-MAXB", 1000, 0, 0.0).await;
            let mut last_batch_id = String::new();
            for i in 1..=MAX_BATCHES_PER_PRODUCT {
                let bid = new_id();
                sqlx::query(
                    "INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) \
                     VALUES (?, ?, ?, 500, 1.0, 1.0, NULL, '2026-01-01')"
                )
                .bind(&bid).bind(&p.id).bind(generate_batch_code(&p.sku, i as u32))
                .execute(&pool).await.unwrap();
                last_batch_id = bid;
            }
            let before = khata_supplier_table_counts(&pool).await;
            let over = purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None,
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: None, qty: 1.0, cost_price_paise: 500, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await;
            assert_eq!(errcode(&over), PosApiErrorCode::InvalidAmount);
            assert_eq!(before, khata_supplier_table_counts(&pool).await);

            // Adding to an existing batch still succeeds
            let ok_existing = unwrap(purchase_order_create_core(&state, NewPurchaseOrder { credit_days: None,
                supplier_id: Some(sup.id.clone()), idempotency_key: None,
                items: vec![NewPurchaseOrderItem { product_id: p.id.clone(), batch_id: Some(last_batch_id), qty: 2.0, cost_price_paise: 500, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
            }).await);
            assert_eq!(ok_existing.total_paise, 1000);
        });
    }

    // ---------- b-07b customer creation + invoice prefix (real sqlx boundary) ----------

    async fn checkout_cash_with_product(state: &DbState, prod_id: String) -> Invoice {
        unwrap(cart_add_core(state, prod_id, 1.0, None).await);
        unwrap(checkout_core(state, CheckoutInput {
            payment_mode: "cash".into(), discount_paise: None, round_off_paise: None,
            round_off_mode: Some("off".into()), customer_id: None, invoice_type: None, buyer_gstin: None }).await)
    }

    fn settings_with_prefix(prefix: Option<String>) -> NewStoreSettings {
        NewStoreSettings {
            shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
            printer_type: None, printer_name: None, printer_address: None,
            paper_width_mm: None, auto_print: None, round_off_mode: None,
            google_email: None, google_refresh_token: None, google_client_id: None,
            clear_printer: None, clear_google_account: None,
            invoice_prefix: prefix,
        }
    }

    async fn customer_count(state: &DbState) -> i64 {
        sqlx::query_scalar::<_, i64>("SELECT COUNT(*) FROM customers")
            .fetch_one(&state.pool_snapshot().await).await.unwrap()
    }

    #[test]
    fn customer_add_core_success_guards_and_codepoint_count() {
        run(async {
            let state = khata_supplier_mem_db().await;
            assert_eq!(serde_json::to_string(&PosApiErrorCode::MaxCustomers).unwrap(), "\"max_customers\"");
            let c = unwrap(customer_add_core(&state, NewCustomer { name: "Asha Rao".into(), phone: Some("9999999999".into()) }).await);
            assert!(!c.id.is_empty());
            assert_eq!(c.name, "Asha Rao");
            assert_eq!(c.phone, "9999999999");
            assert_eq!(c.credit_balance_paise, 0);
            assert_eq!(customer_count(&state).await, 1);
            let listed = unwrap(customer_list_core(&state).await);
            assert_eq!(listed.len(), 1);
            assert_eq!(listed[0], c);
            // Duplicate (name, phone) allowed: distinct id.
            let dup = unwrap(customer_add_core(&state, NewCustomer { name: "Asha Rao".into(), phone: Some("9999999999".into()) }).await);
            assert_ne!(dup.id, c.id);
            // Phone stripped to digits; None -> "".
            let formatted = unwrap(customer_add_core(&state, NewCustomer { name: "Fmt Phone".into(), phone: Some("+91 99999-99999".into()) }).await);
            assert_eq!(formatted.phone, "919999999999");
            let nophone = unwrap(customer_add_core(&state, NewCustomer { name: "No Phone".into(), phone: None }).await);
            assert_eq!(nophone.phone, "");
            // "😀" x80 = 80 code points (160 UTF-16 units) is valid.
            let emoji80 = "😀".repeat(80);
            assert!(customer_add_core(&state, NewCustomer { name: emoji80, phone: None }).await.ok);
            assert_eq!(customer_count(&state).await, 5);
            // Guards: 0 rows written on each failure.
            for bad in [
                NewCustomer { name: "   ".into(), phone: None },
                NewCustomer { name: "😀".repeat(81), phone: None },
                NewCustomer { name: "Short Phone".into(), phone: Some("123456789".into()) },
                NewCustomer { name: "Long Phone".into(), phone: Some("1234567890123456".into()) },
            ] {
                assert_eq!(errcode(&customer_add_core(&state, bad).await), PosApiErrorCode::InvalidAmount);
                assert_eq!(customer_count(&state).await, 5);
            }
        });
    }

    #[test]
    fn customer_add_at_cap_fails_max_customers() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            sqlx::query(
                "WITH RECURSIVE cnt(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM cnt WHERE x < 10000) \
                 INSERT INTO customers (id, name, phone, credit_balance_paise, updated_at, device_id) \
                 SELECT 'seed-' || x, 'Seed', '9000000000', 0, '2026-01-01T00:00:00Z', 'local-device' FROM cnt",
            ).execute(&pool).await.expect("seed 10000 customers");
            assert_eq!(customer_count(&state).await, MAX_CUSTOMERS);
            let over = customer_add_core(&state, NewCustomer { name: "One Too Many".into(), phone: None }).await;
            assert_eq!(errcode(&over), PosApiErrorCode::MaxCustomers);
            assert_eq!(customer_count(&state).await, MAX_CUSTOMERS);
        });
    }

    #[test]
    fn invoice_prefix_settings_roundtrip_and_guards() {
        run(async {
            let state = khata_supplier_mem_db().await;
            // Uninitialized: seeded singleton defaults to INV.
            assert_eq!(unwrap(store_settings_get_core(&state).await).invoice_prefix, "INV");
            // Normalize: trim + uppercase.
            let upd = unwrap(store_settings_update_core(&state, settings_with_prefix(Some(" bill ".into()))).await);
            assert_eq!(upd.invoice_prefix, "BILL");
            assert_eq!(unwrap(store_settings_get_core(&state).await).invoice_prefix, "BILL");
            // None keeps stored value (partial merge).
            let kept = unwrap(store_settings_update_core(&state, settings_with_prefix(None)).await);
            assert_eq!(kept.invoice_prefix, "BILL");
            // Some("")/whitespace -> INV.
            assert_eq!(unwrap(store_settings_update_core(&state, settings_with_prefix(Some(String::new()))).await).invoice_prefix, "INV");
            assert_eq!(unwrap(store_settings_update_core(&state, settings_with_prefix(Some("   ".into()))).await).invoice_prefix, "INV");
            // Valid 5-char alnum.
            assert_eq!(unwrap(store_settings_update_core(&state, settings_with_prefix(Some("RKSTO".into()))).await).invoice_prefix, "RKSTO");
            // Invalid: hyphen, 6 chars, bad charset, leading hyphen -> invalid_amount, settings unchanged.
            for bad in ["RK-STORE".to_string(), "ABCDEF".to_string(), "BAD_PREFIX!".to_string(), "-ABC".to_string()] {
                let r = store_settings_update_core(&state, settings_with_prefix(Some(bad.clone()))).await;
                assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount, "prefix={bad}");
                assert_eq!(unwrap(store_settings_get_core(&state).await).invoice_prefix, "RKSTO");
            }
            // Legacy stored prefix with hyphen normalizes on read (RK-STORE -> RKSTO).
            let pool = state.pool_snapshot().await;
            sqlx::query("UPDATE store_settings SET invoice_prefix = 'RK-STORE' WHERE id='1'")
                .execute(&pool).await.expect("store legacy prefix");
            assert_eq!(unwrap(store_settings_get_core(&state).await).invoice_prefix, "RKSTO");
        });
    }

    #[test]
    fn invoice_prefix_checkout_sequence_not_reset() {
        run(async {
            let state = licensed_state("b09-pfx").await;
            let prod = add_ok(&state, "B09-PFX", 1000, 0, 100.0).await;
            let fy_key = fy_scope_key_from_utc_secs(now_secs());
            assert_eq!(checkout_cash_with_product(&state, prod.id.clone()).await.invoice_no, format!("INV/{fy_key}/AA01"));
            assert_eq!(checkout_cash_with_product(&state, prod.id.clone()).await.invoice_no, format!("INV/{fy_key}/AA02"));
            // RK-STORE rejected (hyphen + 8 chars); use valid RKSTO.
            unwrap(store_settings_update_core(&state, settings_with_prefix(Some("RKSTO".into()))).await);
            assert_eq!(checkout_cash_with_product(&state, prod.id.clone()).await.invoice_no, format!("RKSTO/{fy_key}/AA03"));
            unwrap(store_settings_update_core(&state, settings_with_prefix(Some("INV".into()))).await);
            // Prefix change must NOT reset the per-FY sequence.
            assert_eq!(checkout_cash_with_product(&state, prod.id.clone()).await.invoice_no, format!("INV/{fy_key}/AA04"));
        });
    }

    #[test]
    fn invoice_prefix_checkout_seq_grows_past_9999() {
        run(async {
            let state = licensed_state("b09-seq").await;
            let pool = state.pool_snapshot().await;
            let fy_key = fy_scope_key_from_utc_secs(now_secs());
            // Seed 9999 in invoice_sequences for current FY.
            sqlx::query("INSERT INTO invoice_sequences (fy_scope_key, last_seq) VALUES (?, 9999)")
                .bind(&fy_key).execute(&pool).await.expect("seed seq");
            let prod = add_ok(&state, "B09-SEQ", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, prod.id.clone(), 1.0, None).await);
            let inv = unwrap(checkout_core(&state, CheckoutInput {
                payment_mode: "cash".into(), discount_paise: None, round_off_paise: None,
                round_off_mode: Some("off".into()), customer_id: None, invoice_type: None, buyer_gstin: None }).await);
            assert_eq!(inv.invoice_no, format!("INV/{fy_key}/DX01"));
        });
    }

    #[test]
    fn legacy_db_ensure_columns_adds_invoice_prefix() {
        run(async {
            // Pre-0007 shape: store_settings row present, no invoice_prefix column.
            let opts = SqliteConnectOptions::from_str("sqlite::memory:").expect("opts").foreign_keys(true);
            let pool = sqlx::sqlite::SqlitePoolOptions::new().max_connections(1).connect_with(opts).await.expect("connect");
            for ddl in [
                "CREATE TABLE products (id TEXT PRIMARY KEY)",
                "CREATE TABLE product_batches (id TEXT PRIMARY KEY)",
                "CREATE TABLE invoices (id TEXT PRIMARY KEY)",
                "CREATE TABLE invoice_items (id TEXT PRIMARY KEY)",
                "CREATE TABLE cart_items (product_id TEXT PRIMARY KEY)",
                "CREATE TABLE khata_ledger (id TEXT PRIMARY KEY, customer_id TEXT NOT NULL, amount_paise INTEGER NOT NULL, kind TEXT NOT NULL, note TEXT NOT NULL, created_at TEXT NOT NULL, device_id TEXT NOT NULL)",
                "CREATE TABLE store_settings (id TEXT PRIMARY KEY, shop_name TEXT NOT NULL)",
            ] {
                sqlx::query(ddl).execute(&pool).await.expect("create legacy table");
            }
            sqlx::query("INSERT INTO store_settings (id, shop_name) VALUES ('1', 'Old Shop')")
                .execute(&pool).await.expect("seed legacy row");
            ensure_columns(&pool).await.expect("ensure_columns");
            let cols: Vec<String> = sqlx::query_scalar("SELECT name FROM pragma_table_info('store_settings')")
                .fetch_all(&pool).await.unwrap();
            assert!(cols.iter().any(|c| c == "invoice_prefix"), "cols={cols:?}");
            let (prefix, shop): (String, String) = sqlx::query_as("SELECT invoice_prefix, shop_name FROM store_settings WHERE id='1'")
                .fetch_one(&pool).await.unwrap();
            assert_eq!(prefix, "INV");
            assert_eq!(shop, "Old Shop");
        });
    }

    #[test]
    fn normalize_stored_invoice_prefix_legacy() {
        assert_eq!(normalize_stored_invoice_prefix("RK-STORE"), "RKSTO");
        assert_eq!(normalize_stored_invoice_prefix("  rksto  "), "RKSTO");
        assert_eq!(normalize_stored_invoice_prefix("RK-STORE-EXTRA"), "RKSTO");
        assert_eq!(normalize_stored_invoice_prefix("ab12!"), "AB12");
        assert_eq!(normalize_stored_invoice_prefix(""), "INV");
        assert_eq!(normalize_stored_invoice_prefix("   "), "INV");
    }

    #[test]
    fn normalize_invoice_prefix_strict() {
        assert_eq!(normalize_invoice_prefix("RKSTO").unwrap(), "RKSTO");
        assert_eq!(normalize_invoice_prefix("  rksto  ").unwrap(), "RKSTO");
        assert_eq!(normalize_invoice_prefix("").unwrap(), "INV");
        assert_eq!(normalize_invoice_prefix("   ").unwrap(), "INV");
        assert!(normalize_invoice_prefix("RK-STORE").is_err());
        assert!(normalize_invoice_prefix("ABCDEF").is_err());
        assert!(normalize_invoice_prefix("BAD_PREFIX!").is_err());
        assert!(matches!(
            normalize_invoice_prefix("RK-STORE"),
            Err(e) if e.code == PosApiErrorCode::InvalidAmount
                && e.message == "Invoice prefix must be 1-5 uppercase letters or digits"
        ));
    }

    #[test]
    fn invoice_fy_scope_boundary_ist() {
        assert_eq!(fy_scope_key_from_utc_secs(1_774_981_799), "25-26");
        assert_eq!(fy_scope_key_from_utc_secs(1_774_981_800), "26-27");
    }

    #[test]
    fn invoice_sequence_code_aa01_zz99() {
        assert_eq!(sequence_code(1).unwrap(), "AA01");
        assert_eq!(sequence_code(99).unwrap(), "AA99");
        assert_eq!(sequence_code(100).unwrap(), "AB01");
        assert_eq!(sequence_code(66924).unwrap(), "ZZ99");
        assert!(matches!(
            sequence_code(66925),
            Err(e) if e.code == PosApiErrorCode::InvoiceSequenceExhausted
        ));
        assert!(matches!(
            sequence_code(0),
            Err(e) if e.code == PosApiErrorCode::InvoiceSequenceExhausted
        ));
    }

    #[test]
    fn invoice_sequence_exhausted_rolls_back() {
        run(async {
            let state = licensed_state("b09-exhaust").await;
            let pool = state.pool_snapshot().await;
            let fy_key = fy_scope_key_from_utc_secs(now_secs());
            sqlx::query("INSERT INTO invoice_sequences (fy_scope_key, last_seq) VALUES (?, 66924)")
                .bind(&fy_key)
                .execute(&pool)
                .await
                .expect("seed seq");
            let prod = add_ok(&state, "B09-EXH", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, prod.id.clone(), 1.0, None).await);
            let r = checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    round_off_mode: Some("off".into()),
                    customer_id: None, invoice_type: None, buyer_gstin: None },
            )
            .await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvoiceSequenceExhausted);
            let count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&pool)
                .await
                .unwrap();
            assert_eq!(count, 0, "exhaustion must write 0 invoice rows");
            let seq: i64 = sqlx::query_scalar("SELECT last_seq FROM invoice_sequences WHERE fy_scope_key = ?")
                .bind(&fy_key)
                .fetch_one(&pool)
                .await
                .unwrap();
            assert_eq!(seq, 66924, "last_seq must stay 66924 after rollback");
        });
    }

    #[test]
    fn legacy_invoice_number_preserved() {
        run(async {
            let state = licensed_state("b09-legacy").await;
            let pool = state.pool_snapshot().await;
            let inv_id = "legacy-inv-1".to_string();
            sqlx::query("INSERT INTO invoices (id, invoice_no, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, created_at, device_id) VALUES (?, 'INV-0001', 0, 0, 0, 0, 0, 0, 0, 'cash', NULL, '2026-01-01T00:00:00Z', 'local-device')")
                .bind(&inv_id)
                .execute(&pool)
                .await
                .expect("insert legacy invoice");
            let existing: Option<String> = sqlx::query_scalar("SELECT invoice_no FROM invoices WHERE id = ?")
                .bind(&inv_id)
                .fetch_optional(&pool)
                .await
                .unwrap();
            assert_eq!(existing, Some("INV-0001".to_string()));
            let prod = add_ok(&state, "B09-LEG", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, prod.id.clone(), 1.0, None).await);
            let inv = unwrap(checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "cash".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    round_off_mode: Some("off".into()),
                    customer_id: None, invoice_type: None, buyer_gstin: None },
            )
            .await);
            let fy_key = fy_scope_key_from_utc_secs(now_secs());
            assert_eq!(inv.invoice_no, format!("INV/{fy_key}/AA01"));
            let existing2: Option<String> = sqlx::query_scalar("SELECT invoice_no FROM invoices WHERE id = ?")
                .bind(&inv_id)
                .fetch_optional(&pool)
                .await
                .unwrap();
            assert_eq!(existing2, Some("INV-0001".to_string()));
        });
    }

    #[test]
    fn legacy_db_ensure_columns_adds_khata_invoice_id() {
        run(async {
            let opts = SqliteConnectOptions::from_str("sqlite::memory:").expect("opts").foreign_keys(true);
            let pool = sqlx::sqlite::SqlitePoolOptions::new().max_connections(1).connect_with(opts).await.expect("connect");
            for ddl in [
                "CREATE TABLE products (id TEXT PRIMARY KEY)",
                "CREATE TABLE product_batches (id TEXT PRIMARY KEY)",
                "CREATE TABLE invoices (id TEXT PRIMARY KEY, invoice_no TEXT NOT NULL DEFAULT 'INV-0001')",
                "CREATE TABLE invoice_items (id TEXT PRIMARY KEY)",
                "CREATE TABLE cart_items (product_id TEXT PRIMARY KEY)",
                "CREATE TABLE customers (id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT, credit_balance_paise INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL, device_id TEXT NOT NULL)",
                "CREATE TABLE khata_ledger (id TEXT PRIMARY KEY, customer_id TEXT NOT NULL, amount_paise INTEGER NOT NULL, kind TEXT NOT NULL, note TEXT NOT NULL, created_at TEXT NOT NULL, device_id TEXT NOT NULL)",
                "CREATE TABLE store_settings (id TEXT PRIMARY KEY, shop_name TEXT NOT NULL)",
            ] {
                sqlx::query(ddl).execute(&pool).await.expect("create legacy table");
            }
            sqlx::query("INSERT INTO customers (id, name, phone, credit_balance_paise, updated_at, device_id) VALUES ('1', 'Old Shop', NULL, 0, '2026-01-01T00:00:00Z', 'local-device')")
                .execute(&pool)
                .await
                .expect("seed legacy row");
            sqlx::query("INSERT INTO khata_ledger (id, customer_id, amount_paise, kind, note, created_at, device_id) VALUES ('k1', '1', 10000, 'charge', 'Invoice abc-123', '2026-01-01T00:00:00Z', 'local-device')")
                .execute(&pool)
                .await
                .expect("seed legacy khata");
            ensure_columns(&pool).await.expect("ensure_columns");
            let cols: Vec<String> = sqlx::query_scalar("SELECT name FROM pragma_table_info('khata_ledger')")
                .fetch_all(&pool)
                .await
                .unwrap();
            assert!(cols.iter().any(|c| c == "invoice_id"), "cols={cols:?}");
            let note: String = sqlx::query_scalar("SELECT note FROM khata_ledger WHERE id = 'k1'")
                .fetch_one(&pool)
                .await
                .unwrap();
            assert_eq!(note, "Invoice abc-123");
        });
    }

    #[test]
    fn khata_charge_note_readable_and_backfill() {
        run(async {
            let state = licensed_state("b09-khata").await;
            let pool = state.pool_snapshot().await;
            sqlx::query("INSERT INTO customers (id, name, phone, credit_balance_paise, updated_at, device_id) VALUES ('cust-1', 'Test', '9000000000', 0, '2026-01-01T00:00:00Z', 'local-device')")
                .execute(&pool)
                .await
                .expect("insert customer");
            let now = "2026-01-01T00:00:00Z".to_string();
            let inv_id = "legacy-inv-1".to_string();
            sqlx::query("INSERT INTO invoices (id, invoice_no, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, created_at, device_id) VALUES (?, 'INV-0001', 10000, 0, 0, 0, 10000, 0, 0, 'cash', 'cust-1', ?, 'local-device')")
                .bind(&inv_id)
                .bind(&now)
                .execute(&pool)
                .await
                .expect("insert legacy invoice");
            sqlx::query("INSERT INTO khata_ledger (id, customer_id, amount_paise, kind, note, created_at, device_id) VALUES ('khata-1', 'cust-1', 10000, 'charge', 'Invoice legacy-inv-1', ?, 'local-device')")
                .bind(&now)
                .execute(&pool)
                .await
                .expect("insert legacy khata");
            // Backfill invoice_id from legacy UUID note.
            sqlx::query("UPDATE khata_ledger SET invoice_id = substr(note, 9) WHERE kind = 'charge' AND note LIKE 'Invoice %' AND EXISTS (SELECT 1 FROM invoices WHERE id = substr(note, 9))")
                .execute(&pool)
                .await
                .expect("backfill");
            // Legacy row resolves to readable note via join.
            let khata = unwrap(khata_list_core(&state, "cust-1".into()).await);
            assert_eq!(khata.len(), 1);
            assert_eq!(khata[0].note, "Invoice INV-0001");
            // New credit checkout charge has invoice_id + readable note.
            let prod = add_ok(&state, "B09-KH", 1000, 0, 5.0).await;
            unwrap(cart_add_core(&state, prod.id.clone(), 1.0, None).await);
            let inv = unwrap(checkout_core(
                &state,
                CheckoutInput {
                    payment_mode: "credit_khata".into(),
                    discount_paise: None,
                    round_off_paise: None,
                    round_off_mode: Some("off".into()),
                    customer_id: Some("cust-1".into()), invoice_type: None, buyer_gstin: None },
            )
            .await);
            let fy_key = fy_scope_key_from_utc_secs(now_secs());
            assert_eq!(inv.invoice_no, format!("INV/{fy_key}/AA01"));
            let khata = unwrap(khata_list_core(&state, "cust-1".into()).await);
            assert_eq!(khata.len(), 2);
            assert_eq!(khata[1].note, format!("Invoice {}", inv.invoice_no));
        });
    }

    #[test]
    fn escpos_receipt_incl_gst_labels() {
        let invoice = crate::Invoice {
            id: "i1".into(),
            invoice_no: "INV/26-27/AA01".into(),
            items: vec![],
            subtotal_paise: 10000,
            gst_paise: 1800,
            cgst_paise: 900,
            sgst_paise: 900,
            total_paise: 11800,
            round_off_paise: 0,
            discount_paise: 0,
            payment_mode: crate::PaymentMode::Cash,
            customer_id: None,
            created_at: "2026-01-01T00:00:00Z".into(), invoice_type: None, buyer_gstin: None };
        let store = crate::StoreSettings {
            id: "1".into(),
            shop_name: "Test Shop".into(),
            upi_id: None,
            phone: None,
            address: None,
            gstin: None,
            updated_at: "2026-01-01T00:00:00Z".into(),
            invoice_prefix: "INV".into(),
            printer_type: "none".into(),
            printer_name: String::new(),
            printer_address: String::new(),
            paper_width_mm: 58,
            auto_print: false,
            round_off_mode: "customer".into(),
            google_email: None,
            google_refresh_token: None,
            google_client_id: None,
            last_drive_backup_at: None,
            last_drive_backup_size_bytes: None,
            shop_logo_data_url: None,
        };
        let mut b = crate::escpos::EscPosBuilder::new(crate::escpos::PaperWidth::Mm58);
        let bytes = crate::escpos::format_invoice_receipt(&mut b, &invoice, &store, &[], None, None);
        let s = String::from_utf8(bytes).unwrap();
        assert!(!s.contains("Taxable Value"), "GST breakup must hide without GSTIN: {s}");
        assert!(s.contains("Total Rs.118.00"), "receipt missing Total: {s}");
    }

    // ---------- b-10 Ed25519 license / lease / checkout gate ----------

    use ed25519_dalek::{Signer as _, SigningKey};

    const B10_FIXTURE_KEY: &str = "eyJpc3N1ZWRfYXQiOiIyMDI2LTEyLTI1VDEyOjM1OjA2WiIsImV4cGlyZXNfYXQiOiIyMDI3LTAxLTA3VDEyOjM2OjA2WiIsInBsYW4iOiJtb250aGx5In0.llTbCwG15v7RE1LuVzbOrQIQ-yDVqak_sGtjWaePEzuOUFcdiPI-unzOlaBg3ciqkmTh7iTD03wI0clQA0-JDw";

    fn b10_t0() -> i64 {
        parse_iso_utc("2027-01-01T00:00:00Z").unwrap()
    }

    fn b10_test_seed() -> [u8; 32] {
        let mut s = [0u8; 32];
        for (i, b) in s.iter_mut().enumerate() {
            *b = (i + 2) as u8;
        }
        s
    }

    fn b10_signing_key() -> SigningKey {
        SigningKey::from_bytes(&b10_test_seed())
    }

    fn b10_make_key(sk: &SigningKey, issued: &str, expires: &str, plan: &str) -> String {
        let msg = format!(
            "{{\"issued_at\":\"{issued}\",\"expires_at\":\"{expires}\",\"plan\":\"{plan}\"}}"
        )
        .into_bytes();
        let sig = sk.sign(&msg);
        format!(
            "{}.{}",
            URL_SAFE_NO_PAD.encode(&msg),
            URL_SAFE_NO_PAD.encode(sig.to_bytes())
        )
    }

    async fn b10_row_counts(state: &DbState) -> (i64, i64) {
        let pool = state.pool_snapshot().await;
        let keys: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM license_keys")
            .fetch_one(&pool)
            .await
            .unwrap();
        let leases: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM leases")
            .fetch_one(&pool)
            .await
            .unwrap();
        (keys, leases)
    }

    #[test]
    fn b10_ed25519_roundtrip_and_compiled_key_verifies_fixture() {
        // Test-keypair seam round-trip.
        let sk = b10_signing_key();
        let vk = sk.verifying_key().to_bytes();
        let msg = b"b10-roundtrip-payload";
        let sig = sk.sign(msg).to_bytes();
        assert!(verify_with_key(&vk, msg, &sig));
        let mut tampered = sig;
        tampered[0] ^= 0x01;
        assert!(!verify_with_key(&vk, msg, &tampered));
        let other = SigningKey::from_bytes(&[7u8; 32]).verifying_key().to_bytes();
        assert!(!verify_with_key(&other, msg, &sig));

        // Compiled-in public key verifies the known-good signed fixture.
        let (json_part, sig_part) = B10_FIXTURE_KEY.split_once('.').unwrap();
        let json = URL_SAFE_NO_PAD.decode(json_part).unwrap();
        let sig_bytes = URL_SAFE_NO_PAD.decode(sig_part).unwrap();
        let sig_arr: [u8; 64] = sig_bytes.as_slice().try_into().unwrap();
        assert!(verify_with_key(&LICENSE_PUBLIC_KEY, &json, &sig_arr));
        let tampered_fixture = B10_FIXTURE_KEY.replacen(".llTb", ".mlTb", 1);
        assert!(parse_license_key_with_key(&tampered_fixture, &LICENSE_PUBLIC_KEY).is_err());
    }

    #[test]
    fn b10_iso_utc_parser_roundtrip_and_rejects_bad_dates() {
        let t0 = b10_t0();
        assert_eq!(format_iso(t0), "2027-01-01T00:00:00Z");
        assert_eq!(parse_iso_utc("2027-01-01T00:00:00Z"), Some(t0));
        assert_eq!(parse_iso_utc("2024-02-29T12:34:56Z"), Some(1_709_210_096));
        assert_eq!(parse_iso_utc("2023-02-29T00:00:00Z"), None);
        assert_eq!(parse_iso_utc("2027-01-01 00:00:00Z"), None);
        assert_eq!(parse_iso_utc("2027-01-01T00:00:00+00:00"), None);
    }

    #[test]
    fn b10_license_missing_returns_entitlement_required() {
        run(async {
            let state = init_db(&temp_db("b10-missing")).await.expect("init_db");
            let out = unwrap(license_check_core(&state, b10_t0()).await);
            assert_eq!(out.status, "missing");
            assert_eq!(out.error_code.as_deref(), Some("ENTITLEMENT_REQUIRED"));
            assert_eq!(out.message, MSG_ENTITLEMENT_REQUIRED);
            assert_eq!(
                MSG_ENTITLEMENT_REQUIRED,
                "No license key installed; visit the account manager for more info."
            );
            cleanup(&state).await;
        });
    }

    #[test]
    fn b10_license_verify_upserts_and_fixed_epoch_boundaries() {
        run(async {
            let state = init_db(&temp_db("b10-epoch")).await.expect("init_db");
            let t0 = b10_t0();
            let sk = b10_signing_key();
            let vk = sk.verifying_key().to_bytes();
            let issued = format_iso(t0);
            let expires = format_iso(t0 + LICENSE_GRACE_DAYS * 86_400);
            let key = b10_make_key(&sk, &issued, &expires, "pro");

            // Compiled-in path: fixture verifies and installs rows atomically.
            let out = unwrap(license_verify_core(&state, LicenseKeyInput { key: B10_FIXTURE_KEY.into() }, t0).await);
            assert_eq!(out.status, "valid");
            assert_eq!(out.error_code, None);
            assert_eq!(b10_row_counts(&state).await, (1, 1));
            let stored = license_check_core(&state, t0).await;
            assert_eq!(unwrap(stored).status, "valid");

            // Test-key path wrote separate key rows; upsert stays idempotent.
            let out2 = unwrap(
                license_verify_core_with_key(&state, LicenseKeyInput { key: key.clone() }, t0, &vk).await,
            );
            assert_eq!(out2.status, "valid");
            assert_eq!(b10_row_counts(&state).await, (2, 2));
            unwrap(
                license_verify_core_with_key(&state, LicenseKeyInput { key: key.clone() }, t0 + 10, &vk).await,
            );
            assert_eq!(b10_row_counts(&state).await, (2, 2));

            // Latest key is now the test-signed one (expires t0+14d, last_seen t0+10).
            // Normal forward time works and advances last_seen.
            let fwd = unwrap(license_check_core(&state, t0 + 100).await);
            assert_eq!(fwd.status, "valid");
            let last_seen: String = sqlx::query_scalar(
                "SELECT last_seen FROM leases WHERE license_key = ? ORDER BY updated_at DESC, rowid DESC LIMIT 1",
            )
            .bind(&key)
            .fetch_one(&state.pool_snapshot().await)
            .await
            .unwrap();
            assert_eq!(last_seen, format_iso(t0 + 100));

            // Clock moved backward: now < stored last_seen -> CLOCK_ROLLBACK.
            let back = unwrap(license_check_core(&state, t0 + 99).await);
            assert_eq!(back.status, "clock_rollback");
            assert_eq!(back.error_code.as_deref(), Some("CLOCK_ROLLBACK"));
            assert_eq!(back.message, MSG_CLOCK_ROLLBACK);
            assert_eq!(
                MSG_CLOCK_ROLLBACK,
                "Clock moved backward; license check blocked."
            );

            // Expiry boundaries: now >= expires_at (t0+14d) and t0+14d+1s.
            let exp = unwrap(license_check_core(&state, t0 + LICENSE_GRACE_DAYS * 86_400).await);
            assert_eq!(exp.status, "expired");
            assert_eq!(exp.error_code.as_deref(), Some("LICENSE_EXPIRED"));
            assert_eq!(exp.message, MSG_LICENSE_EXPIRED);
            assert_eq!(
                MSG_LICENSE_EXPIRED,
                "Your key has expired; visit the account manager for more info."
            );
            let exp1 = unwrap(license_check_core(&state, t0 + LICENSE_GRACE_DAYS * 86_400 + 1).await);
            assert_eq!(exp1.status, "expired");
            assert_eq!(exp1.error_code.as_deref(), Some("LICENSE_EXPIRED"));

            // Verify at expiry fails closed with LICENSE_EXPIRED and 0 new rows.
            let fresh = init_db(&temp_db("b10-verify-exp")).await.expect("init_db");
            let expv = unwrap(
                license_verify_core_with_key(&fresh, LicenseKeyInput { key: key.clone() }, t0 + LICENSE_GRACE_DAYS * 86_400, &vk).await,
            );
            assert_eq!(expv.status, "expired");
            assert_eq!(expv.error_code.as_deref(), Some("LICENSE_EXPIRED"));
            assert_eq!(b10_row_counts(&fresh).await, (0, 0));
            cleanup(&fresh).await;
            cleanup(&state).await;
        });
    }

    #[test]
    fn b10_verify_tampered_and_bound_errors_write_zero_rows() {
        run(async {
            let state = init_db(&temp_db("b10-tamper")).await.expect("init_db");
            let t0 = b10_t0();
            let sk = b10_signing_key();
            let vk = sk.verifying_key().to_bytes();
            let issued = format_iso(t0);
            let expires = format_iso(t0 + 2 * 86_400);
            let good = b10_make_key(&sk, &issued, &expires, "pro");

            // Tampered signature bytes, wrong key, malformed base64, oversized key.
            let (j, s) = good.split_once('.').unwrap();
            let flipped = format!("{j}.{}", if s.starts_with('A') { format!("B{}", &s[1..]) } else { format!("A{}", &s[1..]) });
            for bad in [
                flipped,
                format!("{j}.{}", URL_SAFE_NO_PAD.encode([0u8; 64])),
                "not-base64!!.also-bad!!".to_string(),
                "no-dot-here".to_string(),
                format!("{}.{}", "A".repeat(1024), s),
            ] {
                let r = license_verify_core_with_key(&state, LicenseKeyInput { key: bad }, t0, &vk).await;
                assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
                assert_eq!(r.error.unwrap().message, "Invalid license key signature.");
            }
            assert_eq!(
                errcode(
                    &license_verify_core_with_key(
                        &state,
                        LicenseKeyInput { key: good.clone() },
                        t0,
                        &SigningKey::from_bytes(&[9u8; 32]).verifying_key().to_bytes(),
                    )
                    .await
                ),
                PosApiErrorCode::InvalidAmount
            );

            // Invalid lease dates: expires <= issued, or span > 14 days.
            for (i, e) in [format_iso(t0), format_iso(t0 - 1), format_iso(t0 + LICENSE_GRACE_DAYS * 86_400 + 1)].into_iter().enumerate() {
                let k = b10_make_key(&sk, &issued, &e, "pro");
                let r = license_verify_core_with_key(&state, LicenseKeyInput { key: k }, t0, &vk).await;
                assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount, "case {i}");
                assert_eq!(r.error.unwrap().message, "Invalid lease dates.", "case {i}");
            }
            assert_eq!(b10_row_counts(&state).await, (0, 0));
            cleanup(&state).await;
        });
    }

    #[test]
    fn b10_verify_is_atomic_when_lease_insert_fails() {
        run(async {
            let state = init_db(&temp_db("b10-atomic")).await.expect("init_db");
            let t0 = b10_t0();
            let sk = b10_signing_key();
            let vk = sk.verifying_key().to_bytes();
            let key = b10_make_key(&sk, &format_iso(t0), &format_iso(t0 + 86_400), "pro");
            let pool = state.pool_snapshot().await;
            sqlx::query("CREATE TRIGGER b10_fail_lease BEFORE INSERT ON leases BEGIN SELECT RAISE(ABORT, 'boom'); END")
                .execute(&pool)
                .await
                .unwrap();
            let r = license_verify_core_with_key(&state, LicenseKeyInput { key }, t0, &vk).await;
            assert!(!r.ok, "lease failure must fail verify");
            assert_eq!(b10_row_counts(&state).await, (0, 0));
            // No partial key row leaked by earlier statement.
            let n: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM license_keys")
                .fetch_one(&pool)
                .await
                .unwrap();
            assert_eq!(n, 0);
            cleanup(&state).await;
        });
    }

    #[test]
    fn b10_lease_monotonic_update_and_errors() {
        run(async {
            let state = init_db(&temp_db("b10-lease")).await.expect("init_db");
            let t0 = b10_t0();
            let sk = b10_signing_key();
            let vk = sk.verifying_key().to_bytes();
            let key = b10_make_key(&sk, &format_iso(t0), &format_iso(t0 + LICENSE_GRACE_DAYS * 86_400), "pro");
            unwrap(license_verify_core_with_key(&state, LicenseKeyInput { key: key.clone() }, t0, &vk).await);

            let l1 = unwrap(license_lease_core(&state, LeaseInput { license_key: key.clone() }, t0 + 30).await);
            assert_eq!(l1.last_seen, format_iso(t0 + 30));
            assert_eq!(l1.expires_at, format_iso(t0 + LICENSE_GRACE_DAYS * 86_400));
            assert_eq!(b10_row_counts(&state).await, (1, 1));

            let l2 = unwrap(license_lease_core(&state, LeaseInput { license_key: key.clone() }, t0 + 60).await);
            assert_eq!(l2.id, l1.id, "lease row updates in place");
            assert_eq!(l2.last_seen, format_iso(t0 + 60));
            assert_eq!(b10_row_counts(&state).await, (1, 1));

            let back = license_lease_core(&state, LeaseInput { license_key: key.clone() }, t0 + 59).await;
            assert_eq!(errcode(&back), PosApiErrorCode::ClockRollback);
            assert_eq!(back.error.unwrap().message, MSG_CLOCK_ROLLBACK);

            let missing = license_lease_core(&state, LeaseInput { license_key: "nope".into() }, t0 + 60).await;
            assert_eq!(errcode(&missing), PosApiErrorCode::EntitlementRequired);

            let exp = license_lease_core(&state, LeaseInput { license_key: key.clone() }, t0 + LICENSE_GRACE_DAYS * 86_400).await;
            assert_eq!(errcode(&exp), PosApiErrorCode::LicenseExpired);
            cleanup(&state).await;
        });
    }

    #[test]
    fn b10_checkout_gate_blocks_without_key_and_allows_with_valid_license() {
        run(async {
            // Missing key -> ENTITLEMENT_REQUIRED, bill blocked.
            let state = init_db(&temp_db("b10-gate-missing")).await.expect("init_db");
            let p = add_ok(&state, "GATE-1", 1000, 0, 10.0).await;
            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
            let input = || CheckoutInput {
                payment_mode: "cash".into(),
                discount_paise: None,
                round_off_paise: None,
                round_off_mode: Some("off".into()),
                customer_id: None, invoice_type: None, buyer_gstin: None };
            let blocked = checkout_core(&state, input()).await;
            assert_eq!(errcode(&blocked), PosApiErrorCode::EntitlementRequired);
            assert_eq!(blocked.error.unwrap().message, MSG_ENTITLEMENT_REQUIRED);
            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
                .fetch_one(&state.pool_snapshot().await)
                .await
                .unwrap();
            assert_eq!(invoices, 0);

            // Expired -> LICENSE_EXPIRED.
            seed_valid_license(&state).await;
            let old = format_iso(now_secs() - 5);
            sqlx::query("UPDATE license_keys SET expires_at = ?").bind(&old).execute(&state.pool_snapshot().await).await.unwrap();
            sqlx::query("UPDATE leases SET expires_at = ?").bind(&old).execute(&state.pool_snapshot().await).await.unwrap();
            let expired = checkout_core(&state, input()).await;
            assert_eq!(errcode(&expired), PosApiErrorCode::LicenseExpired);
            assert_eq!(expired.error.unwrap().message, MSG_LICENSE_EXPIRED);

            // Clock rollback -> CLOCK_ROLLBACK.
            let future = format_iso(now_secs() + 3600);
            let valid_exp = format_iso(now_secs() + 13 * 86_400);
            sqlx::query("UPDATE license_keys SET expires_at = ?").bind(&valid_exp).execute(&state.pool_snapshot().await).await.unwrap();
            sqlx::query("UPDATE leases SET expires_at = ?, last_seen = ?").bind(&valid_exp).bind(&future).execute(&state.pool_snapshot().await).await.unwrap();
            let rollback = checkout_core(&state, input()).await;
            assert_eq!(errcode(&rollback), PosApiErrorCode::ClockRollback);
            assert_eq!(rollback.error.unwrap().message, MSG_CLOCK_ROLLBACK);

            // Valid license -> checkout succeeds.
            sqlx::query("UPDATE leases SET last_seen = ?").bind(format_iso(now_secs() - 1)).execute(&state.pool_snapshot().await).await.unwrap();
            let inv = unwrap(checkout_core(&state, input()).await);
            assert_eq!(inv.total_paise, 1000);
            cleanup(&state).await;
        });
    }

    #[test]
    fn b10_migration_0010_idempotent_with_fk_and_unique() {
        run(async {
            let opts = SqliteConnectOptions::from_str("sqlite::memory:")
                .expect("opts")
                .foreign_keys(true);
            let pool = sqlx::sqlite::SqlitePoolOptions::new()
                .max_connections(1)
                .connect_with(opts)
                .await
                .expect("connect");
            let ddl = include_str!("../migrations/0010_b10_license_lease.sql");
            sqlx::raw_sql(ddl).execute(&pool).await.unwrap();
            sqlx::raw_sql(ddl).execute(&pool).await.unwrap();
            // FK: lease referencing absent license key is rejected.
            let bad = sqlx::query("INSERT INTO leases (id, license_key, last_seen, expires_at, updated_at) VALUES ('l1', 'missing', 'x', 'y', 'z')")
                .execute(&pool)
                .await;
            assert!(bad.is_err(), "leases FK must reject unknown license_key");
            // UNIQUE: duplicate key_text rejected.
            let ins = "INSERT INTO license_keys (id, key_text, issued_at, expires_at, plan, signature, created_at) VALUES (?, 'k', 'i', 'e', 'p', 's', 'c')";
            sqlx::query(ins).bind("1").execute(&pool).await.unwrap();
            let dup = sqlx::query(ins).bind("2").execute(&pool).await;
            assert!(dup.is_err(), "license_keys.key_text must be UNIQUE");
            // Index present.
            let idx: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM sqlite_master WHERE type='index' AND name='idx_leases_license_key'")
                .fetch_one(&pool)
                .await
                .unwrap();
            assert_eq!(idx, 1);
            pool.close().await;
        });
    }

    #[test]
    fn b10_license_check_api_wire_and_error_codes_serde() {
        // Serde wire names: snake_case error codes, UPPER_SNAKE check output.
        assert_eq!(serde_json::to_string(&PosApiErrorCode::LicenseExpired).unwrap(), "\"license_expired\"");
        assert_eq!(serde_json::to_string(&PosApiErrorCode::EntitlementRequired).unwrap(), "\"entitlement_required\"");
        assert_eq!(serde_json::to_string(&PosApiErrorCode::ClockRollback).unwrap(), "\"clock_rollback\"");
        let out = LicenseCheckOutput {
            status: "expired".into(),
            error_code: Some("LICENSE_EXPIRED".into()),
            message: MSG_LICENSE_EXPIRED.into(),
        };
        let wire = serde_json::to_string(&out).unwrap();
        assert!(wire.contains("\"error_code\":\"LICENSE_EXPIRED\""), "{wire}");
    }

    // ---------- b-11 supplier credit allocations (failing-tests-first pins) ----------

    async fn b11_alloc_count(pool: &SqlitePool) -> i64 {
        sqlx::query_scalar("SELECT COUNT(*) FROM supplier_payment_allocations")
            .fetch_one(pool).await.unwrap()
    }

    async fn b11_make_po(state: &DbState, sup_id: &str, product_id: &str, qty: f64, cost: i64, created_at: Option<&str>) -> PurchaseOrder {
        let po = unwrap(purchase_order_create_core(state, NewPurchaseOrder {
            supplier_id: Some(sup_id.to_string()),
            idempotency_key: None,
            credit_days: None,
            items: vec![NewPurchaseOrderItem { product_id: product_id.to_string(), batch_id: None, qty, cost_price_paise: cost, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
        }).await);
        if let Some(ts) = created_at {
            sqlx::query("UPDATE purchase_orders SET created_at = ? WHERE id = ?")
                .bind(ts).bind(&po.id)
                .execute(&state.pool_snapshot().await).await.unwrap();
        }
        po
    }

    async fn b11_open_bals(state: &DbState) -> Vec<(String, i64)> {
        unwrap(purchase_order_list_core(state).await)
            .into_iter().map(|p| (p.id.clone(), p.open_balance_paise)).collect()
    }

    #[test]
    fn b11_supplier_credit_migration_cap_and_schema() {
        run(async {
            assert_eq!(MAX_MIGRATION_VERSION, 12);
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let version: i64 = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations").fetch_one(&pool).await.unwrap();
            assert_eq!(version, 12);
            async fn cols(pool: &SqlitePool, t: &str) -> Vec<String> {
                sqlx::query_scalar::<_, String>(&format!("SELECT name FROM pragma_table_info('{t}')"))
                    .fetch_all(pool).await.unwrap()
            }
            assert!(cols(&pool, "suppliers").await.contains(&"credit_days".to_string()));
            let po_cols = cols(&pool, "purchase_orders").await;
            assert!(po_cols.contains(&"credit_days".to_string()));
            assert!(po_cols.contains(&"due_date".to_string()));
            assert!(!po_cols.iter().any(|c| c.contains("paid_amount")), "no paid_amount column allowed");
            assert!(cols(&pool, "store_settings").await.contains(&"shop_logo_data_url".to_string()));
            let bad = sqlx::query("INSERT INTO suppliers (id, name, credit_balance_paise, credit_days, updated_at, device_id) VALUES ('sx', 'X', 0, 366, '2026-01-01', 'd')").execute(&pool).await;
            assert!(bad.is_err(), "credit_days 366 must fail CHECK");
            let neg = sqlx::query("INSERT INTO suppliers (id, name, credit_balance_paise, credit_days, updated_at, device_id) VALUES ('sy', 'Y', 0, -1, '2026-01-01', 'd')").execute(&pool).await;
            assert!(neg.is_err(), "credit_days -1 must fail CHECK");
        });
    }

    #[test]
    fn b11_supplier_credit_append_only_and_cross_supplier_triggers() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup_a = unwrap(supplier_add_core(&state, NewSupplier { name: "Apex".into(), phone: None, gstin: None, credit_days: Some(30), opening_due_paise: None }).await);
            assert_eq!(sup_a.credit_days, 30);
            let sup_b = unwrap(supplier_add_core(&state, NewSupplier { name: "Beta".into(), phone: None, gstin: None, credit_days: None, opening_due_paise: None }).await);
            assert_eq!(sup_b.credit_days, 0);
            let prod = add_ok(&state, "B11-TRG", 1000, 0, 100.0).await;
            let po = b11_make_po(&state, &sup_a.id, &prod.id, 10.0, 1000, None).await;
            // khata entry belongs to B; PO belongs to A -> cross-supplier abort.
            let khata_b: String = sqlx::query_scalar("SELECT id FROM supplier_dues_khata WHERE supplier_id = ? AND kind = 'payment' LIMIT 1").bind(&sup_b.id).fetch_optional(&pool).await.unwrap().unwrap_or_else(|| {
                "missing".to_string()
            });
            let entry_b = if khata_b == "missing" {
                let id = new_id();
                // seed a B payment entry directly (none exists yet)
                let _ = id.clone();
                id
            } else { khata_b };
            sqlx::query("INSERT OR IGNORE INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) VALUES (?, ?, 100, 'payment', 'seed', '2026-01-01', 'd')")
                .bind(&entry_b).bind(&sup_b.id).execute(&pool).await.unwrap();
            let cross = sqlx::query("INSERT INTO supplier_payment_allocations (id, khata_entry_id, po_id, debit_note_id, amount_paise, created_at) VALUES ('a1', ?, ?, NULL, 100, '2026-01-02')")
                .bind(&entry_b).bind(&po.id).execute(&pool).await;
            let cross_err = cross.unwrap_err().to_string();
            assert!(cross_err.contains("cross-supplier allocation rejected"), "cross-supplier err: {cross_err}");
            // valid allocation, then UPDATE/DELETE aborts.
            let entry_a: String = sqlx::query_scalar("SELECT id FROM supplier_dues_khata WHERE supplier_id = ? ORDER BY created_at DESC LIMIT 1").bind(&sup_a.id).fetch_one(&pool).await.unwrap();
            sqlx::query("INSERT INTO supplier_payment_allocations (id, khata_entry_id, po_id, debit_note_id, amount_paise, created_at) VALUES ('a2', ?, ?, NULL, 100, '2026-01-02')")
                .bind(&entry_a).bind(&po.id).execute(&pool).await.unwrap();
            let upd = sqlx::query("UPDATE supplier_payment_allocations SET amount_paise = 1 WHERE id = 'a2'").execute(&pool).await;
            assert!(upd.unwrap_err().to_string().contains("supplier_payment_allocations is append-only"));
            let del = sqlx::query("DELETE FROM supplier_payment_allocations WHERE id = 'a2'").execute(&pool).await;
            assert!(del.unwrap_err().to_string().contains("supplier_payment_allocations is append-only"));
        });
    }

    #[test]
    fn b11_supplier_credit_due_date_and_credit_days_bounds() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Duedate Co".into(), phone: None, gstin: None, credit_days: Some(30), opening_due_paise: None }).await);
            let over = supplier_add_core(&state, NewSupplier { name: "Over".into(), phone: None, gstin: None, credit_days: Some(366), opening_due_paise: None }).await;
            assert_eq!(errcode(&over), PosApiErrorCode::InvalidAmount);
            assert_eq!(over.error.unwrap().message, "credit_days must be between 0 and 365");
            let prod = add_ok(&state, "B11-DUE", 1000, 0, 100.0).await;
            let po = b11_make_po(&state, &sup.id, &prod.id, 1.0, 1000, None).await;
            assert_eq!(po.credit_days, Some(30));
            assert_eq!(po.due_date.as_deref(), Some(b11_pure::compute_due_date(&po.created_at, 30).as_str()));
            assert_eq!(po.open_balance_paise, po.total_paise);
            // per-PO override 365 accepted, 366 / -1 rejected with zero PO delta.
            let before: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM purchase_orders").fetch_one(&state.pool_snapshot().await).await.unwrap();
            for bad_days in [366i64, -1] {
                let r = purchase_order_create_core(&state, NewPurchaseOrder {
                    supplier_id: Some(sup.id.clone()), idempotency_key: None, credit_days: Some(bad_days),
                    items: vec![NewPurchaseOrderItem { product_id: prod.id.clone(), batch_id: None, qty: 1.0, cost_price_paise: 1000, gst_rate_bps: 0 , case_qty: None, pack_size: None, discount_bps: None, free_qty: None }],
                }).await;
                assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
                assert_eq!(r.error.unwrap().message, "credit_days must be between 0 and 365");
            }
            let after: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM purchase_orders").fetch_one(&state.pool_snapshot().await).await.unwrap();
            assert_eq!(before, after);
            // fixed-date witness: 2026-01-15 + 30d = 2026-02-14 via direct row + dashboard aging.
            sqlx::query("INSERT INTO purchase_orders (id, supplier_id, subtotal_paise, gst_paise, total_paise, credit_days, due_date, created_at, device_id) VALUES ('po-fixed', ?, 10000, 0, 10000, 30, '2026-02-14', '2026-01-15', 'd')")
                .bind(&sup.id).execute(&state.pool_snapshot().await).await.unwrap();
            let dash = unwrap(supplier_credit_dashboard_core(&state, "2026-02-15").await);
            assert_eq!(dash.overdue_buckets.len(), 4);
            assert!(dash.payables_due_paise >= 10000);
        });
    }

    #[test]
    fn b11_supplier_credit_fifo_preview_zero_write_and_record_conservation() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Fifo Co".into(), phone: None, gstin: None, credit_days: Some(0), opening_due_paise: None }).await);
            let prod = add_ok(&state, "B11-FIFO", 1000, 0, 100.0).await;
            let po1 = b11_make_po(&state, &sup.id, &prod.id, 10.0, 2500, Some("2026-01-01T00:00:00Z")).await;
            let po2 = b11_make_po(&state, &sup.id, &prod.id, 10.0, 2500, Some("2026-02-01T00:00:00Z")).await;
            assert_eq!(po1.total_paise, 25000);
            let alloc_before = b11_alloc_count(&pool).await;
            let preview = unwrap(supplier_payment_preview_core(&state, sup.id.clone(), 30000, None).await);
            assert_eq!(preview.previous_due_paise, 50000);
            assert_eq!(preview.paid_today_paise, 30000);
            assert_eq!(preview.remaining_due_paise, 20000);
            assert_eq!(preview.lines.len(), 2);
            assert_eq!(preview.lines[0].po_id, po1.id);
            assert_eq!(preview.lines[0].allocate_paise, 25000);
            assert_eq!(preview.lines[1].po_id, po2.id);
            assert_eq!(preview.lines[1].allocate_paise, 5000);
            assert_eq!(b11_alloc_count(&pool).await, alloc_before, "preview must write 0 rows");
            let voucher = unwrap(supplier_payment_record_allocated_core(&state, sup.id.clone(), 30000, Some("paid".into()), None).await);
            assert_eq!(voucher.previous_due_paise, 50000);
            assert_eq!(voucher.paid_today_paise, 30000);
            assert_eq!(voucher.remaining_due_paise, 20000);
            assert_eq!(voucher.entry.kind, "payment");
            assert_eq!(voucher.allocations.iter().map(|a| a.amount_paise).sum::<i64>(), 30000);
            assert_eq!(voucher.allocated_bill_nos, vec![po1.id.clone(), po2.id.clone()]);
            let bal: i64 = sqlx::query_scalar("SELECT credit_balance_paise FROM suppliers WHERE id = ?").bind(&sup.id).fetch_one(&pool).await.unwrap();
            assert_eq!(bal, 20000);
            let bals = b11_open_bals(&state).await;
            assert_eq!(bals.iter().find(|(id, _)| id == &po1.id).unwrap().1, 0);
            assert_eq!(bals.iter().find(|(id, _)| id == &po2.id).unwrap().1, 20000);
        });
    }

    #[test]
    fn b11_supplier_credit_bill_wise_explicit_and_errors() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Billwise Co".into(), phone: None, gstin: None, credit_days: None, opening_due_paise: None }).await);
            let other = unwrap(supplier_add_core(&state, NewSupplier { name: "Other Co".into(), phone: None, gstin: None, credit_days: None, opening_due_paise: None }).await);
            let prod = add_ok(&state, "B11-BW", 1000, 0, 100.0).await;
            let po1 = b11_make_po(&state, &sup.id, &prod.id, 10.0, 2500, Some("2026-01-01T00:00:00Z")).await;
            let po2 = b11_make_po(&state, &sup.id, &prod.id, 10.0, 2500, Some("2026-02-01T00:00:00Z")).await;
            let other_po = b11_make_po(&state, &other.id, &prod.id, 1.0, 1000, None).await;
            let line = |po_id: &str, amt: i64| SupplierPaymentAllocationInput { po_id: po_id.to_string(), amount_paise: amt };
            let voucher = unwrap(supplier_payment_record_allocated_core(&state, sup.id.clone(), 10000, None, Some(vec![line(&po2.id, 5000), line(&po1.id, 5000)])).await);
            assert_eq!(voucher.allocations[0].po_id, po2.id, "explicit order preserved");
            assert_eq!(voucher.allocations[1].po_id, po1.id);
            let allocs = b11_alloc_count(&pool).await;
            let dup = supplier_payment_record_allocated_core(&state, sup.id.clone(), 100, None, Some(vec![line(&po1.id, 50), line(&po1.id, 50)])).await;
            assert_eq!(errcode(&dup), PosApiErrorCode::InvalidAmount);
            assert_eq!(dup.error.unwrap().message, "Duplicate purchase order in allocations");
            let mismatch = supplier_payment_record_allocated_core(&state, sup.id.clone(), 100, None, Some(vec![line(&po1.id, 50)])).await;
            assert_eq!(mismatch.error.unwrap().message, "Allocations must sum to amount_paise");
            let over = supplier_payment_record_allocated_core(&state, sup.id.clone(), 999999, None, Some(vec![line(&po1.id, 999999)])).await;
            assert_eq!(errcode(&over), PosApiErrorCode::InsufficientDues);
            assert_eq!(over.error.unwrap().message, "Allocation exceeds purchase order open balance");
            let wrong_sup = supplier_payment_record_allocated_core(&state, sup.id.clone(), 100, None, Some(vec![line(&other_po.id, 100)])).await;
            assert_eq!(errcode(&wrong_sup), PosApiErrorCode::NotFound);
            let ghost = supplier_payment_record_allocated_core(&state, sup.id.clone(), 100, None, Some(vec![line("no-such-po", 100)])).await;
            assert_eq!(errcode(&ghost), PosApiErrorCode::NotFound);
            assert_eq!(b11_alloc_count(&pool).await, allocs, "failures must leave zero allocation delta");
            let _ = po1;
        });
    }

    #[test]
    fn b11_supplier_credit_excess_linked_dn_rollback_and_valid_dn_allocations() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "DN Co".into(), phone: None, gstin: None, credit_days: None, opening_due_paise: None }).await);
            let prod = add_ok(&state, "B11-DN", 1000, 0, 0.0).await;
            let po = b11_make_po(&state, &sup.id, &prod.id, 10.0, 2500, None).await;
            assert_eq!(po.total_paise, 25000);
            let batch_id: String = sqlx::query_scalar("SELECT id FROM product_batches WHERE product_id = ? ORDER BY created_at DESC LIMIT 1").bind(&prod.id).fetch_one(&pool).await.unwrap();
            async fn dn_counts(pool: &SqlitePool, batch_id: &str) -> (i64, i64, f64) {
                (
                    sqlx::query_scalar::<_, i64>("SELECT COUNT(*) FROM debit_notes").fetch_one(pool).await.unwrap(),
                    sqlx::query_scalar::<_, i64>("SELECT COUNT(*) FROM supplier_dues_khata").fetch_one(pool).await.unwrap(),
                    sqlx::query_scalar::<_, f64>("SELECT qty_remaining FROM product_batches WHERE id = ?").bind(batch_id).fetch_one(pool).await.unwrap(),
                )
            }
            let before = dn_counts(&pool, &batch_id).await;
            let excess = debit_note_create_core(&state, NewDebitNote {
                supplier_id: sup.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
                items: vec![NewDebitNoteItem { product_id: prod.id.clone(), batch_id: batch_id.clone(), qty: 10.0, cost_price_paise: 3000, gst_rate_bps: 0 }],
            }).await;
            assert_eq!(errcode(&excess), PosApiErrorCode::InsufficientDues);
            assert_eq!(excess.error.unwrap().message, "Debit note exceeds purchase order open balance");
            assert_eq!(dn_counts(&pool, &batch_id).await, before, "excess DN must roll back all rows");
            assert_eq!(b11_alloc_count(&pool).await, 0);
            let dn = unwrap(debit_note_create_core(&state, NewDebitNote {
                supplier_id: sup.id.clone(), purchase_order_id: Some(po.id.clone()), idempotency_key: None,
                items: vec![NewDebitNoteItem { product_id: prod.id.clone(), batch_id: batch_id.clone(), qty: 8.0, cost_price_paise: 2500, gst_rate_bps: 0 }],
            }).await);
            assert_eq!(dn.total_paise, 20000);
            let alloc_sum: i64 = sqlx::query_scalar("SELECT COALESCE(SUM(amount_paise),0) FROM supplier_payment_allocations WHERE debit_note_id = ?").bind(&dn.id).fetch_one(&pool).await.unwrap();
            assert_eq!(alloc_sum, 20000);
            let bals = b11_open_bals(&state).await;
            assert_eq!(bals.iter().find(|(id, _)| id == &po.id).unwrap().1, 5000);
        });
    }

    #[test]
    fn b11_supplier_credit_allocations_per_po_cap() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Cap Co".into(), phone: None, gstin: None, credit_days: None, opening_due_paise: None }).await);
            let prod = add_ok(&state, "B11-CAP", 1000, 0, 100.0).await;
            let po = b11_make_po(&state, &sup.id, &prod.id, 10.0, 2500, None).await;
            for i in 0..200 {
                let khata_id = new_id();
                sqlx::query("INSERT INTO supplier_dues_khata (id, supplier_id, amount_paise, kind, note, created_at, device_id) VALUES (?, ?, 100, 'payment', 'seed', '2026-01-01', 'd')")
                    .bind(&khata_id).bind(&sup.id).execute(&pool).await.unwrap();
                sqlx::query("INSERT INTO supplier_payment_allocations (id, khata_entry_id, po_id, debit_note_id, amount_paise, created_at) VALUES (?, ?, ?, NULL, 100, '2026-01-01')")
                    .bind(new_id()).bind(&khata_id).bind(&po.id).execute(&pool).await.unwrap();
                let _ = i;
            }
            assert_eq!(b11_alloc_count(&pool).await, 200);
            let r = supplier_payment_record_allocated_core(&state, sup.id.clone(), 100, None, None).await;
            assert_eq!(errcode(&r), PosApiErrorCode::InvalidAmount);
            assert_eq!(r.error.unwrap().message, "Too many allocations for purchase order");
            assert_eq!(b11_alloc_count(&pool).await, 200);
        });
    }

    #[test]
    fn b11_supplier_credit_voucher_and_legacy_record_fifo() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Voucher Co".into(), phone: None, gstin: None, credit_days: None, opening_due_paise: None }).await);
            let prod = add_ok(&state, "B11-VCH", 1000, 0, 100.0).await;
            let po = b11_make_po(&state, &sup.id, &prod.id, 10.0, 10000, None).await;
            let entry = unwrap(supplier_payment_record_core(&state, sup.id.clone(), 40000, Some("legacy".into())).await);
            assert_eq!(entry.kind, "payment");
            assert_eq!(entry.amount_paise, 40000);
            let alloc_sum: i64 = sqlx::query_scalar("SELECT COALESCE(SUM(amount_paise),0) FROM supplier_payment_allocations WHERE khata_entry_id = ?").bind(&entry.id).fetch_one(&pool).await.unwrap();
            assert_eq!(alloc_sum, 40000);
            let _ = po;
        });
    }

    #[test]
    fn b11_supplier_credit_dashboard_aging_null_due() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            let sup = unwrap(supplier_add_core(&state, NewSupplier { name: "Aging Co".into(), phone: None, gstin: None, credit_days: None, opening_due_paise: None }).await);
            let ins = |id: &str, due: Option<String>, total: i64| {
                let pool = pool.clone(); let sup_id = sup.id.clone(); let id = id.to_string();
                async move {
                    sqlx::query("INSERT INTO purchase_orders (id, supplier_id, subtotal_paise, gst_paise, total_paise, credit_days, due_date, created_at, device_id) VALUES (?, ?, ?, 0, ?, ?, ?, '2025-12-01', 'd')")
                        .bind(&id).bind(&sup_id).bind(total).bind(total)
                        .bind(if due.is_some() { Some(0) } else { None }).bind(due)
                        .execute(&pool).await.unwrap();
                }
            };
            ins("po-91", Some("2026-01-01".into()), 9100).await;
            ins("po-90", Some("2026-01-02".into()), 9000).await;
            ins("po-null", None, 5000).await;
            ins("po-future", Some("2026-05-01".into()), 7000).await;
            let dash = unwrap(supplier_credit_dashboard_core(&state, "2026-04-02").await);
            assert_eq!(dash.payables_due_paise, 9100 + 9000 + 5000 + 7000);
            assert_eq!(dash.overdue_over_90_paise, 9100);
            assert_eq!(dash.due_date_missing_po_count, 1);
            assert_eq!(dash.overdue_buckets.len(), 4);
            assert_eq!(dash.overdue_buckets[2].amount_paise, 9000);
            assert_eq!(dash.overdue_buckets[3].amount_paise, 9100);
            assert_eq!(dash.overdue_buckets[3].max_days, None);
            let mine = dash.suppliers.iter().find(|s| s.supplier_id == sup.id).expect("supplier summary");
            assert_eq!(mine.payables_due_paise, 30100);
            assert_eq!(mine.overdue_over_90_paise, 9100);
            assert_eq!(mine.due_date_missing_po_count, 1);
        });
    }

    #[test]
    fn b11_supplier_credit_supplier_list_order_limit() {
        run(async {
            let state = khata_supplier_mem_db().await;
            let pool = state.pool_snapshot().await;
            for i in (0..501).rev() {
                sqlx::query("INSERT INTO suppliers (id, name, credit_balance_paise, updated_at, device_id) VALUES (?, ?, 0, '2026-01-01', 'd')")
                    .bind(format!("sup-{i:04}")).bind(format!("S{i:04}"))
                    .execute(&pool).await.unwrap();
            }
            let list = unwrap(supplier_list_core(&state).await);
            assert_eq!(list.len(), 500);
            assert_eq!(list[0].name, "S0000");
            assert_eq!(list[499].name, "S0499");
            assert_eq!(list[0].credit_days, 0);
        });
    }

    #[test]
    fn b11_supplier_credit_receipt_gst_qr_logo() {
        let make_store = |gstin: Option<String>, logo: Option<String>| StoreSettings {
            id: "1".into(), shop_name: "Test Shop".into(), upi_id: Some("shop@upi".into()),
            phone: Some("9999999999".into()), address: Some("MG Road".into()), gstin,
            updated_at: "2026-01-01T00:00:00Z".into(), invoice_prefix: "INV".into(),
            printer_type: "none".into(), printer_name: String::new(), printer_address: String::new(),
            paper_width_mm: 58, auto_print: false, round_off_mode: "customer".into(),
            google_email: None, google_refresh_token: None, google_client_id: None,
            last_drive_backup_at: None, last_drive_backup_size_bytes: None,
            shop_logo_data_url: logo,
        };
        let make_invoice = |mode: crate::PaymentMode, total: i64, cgst: i64, sgst: i64| Invoice {
            id: "inv1".into(), invoice_no: "INV/26-27/AA01".into(), items: vec![],
            subtotal_paise: 10000, gst_paise: cgst + sgst, cgst_paise: cgst, sgst_paise: sgst,
            total_paise: total, round_off_paise: 0, discount_paise: 0,
            payment_mode: mode, customer_id: None, created_at: "2026-01-15T10:00:00Z".into(), invoice_type: None, buyer_gstin: None };
        let render = |inv: &Invoice, store: &StoreSettings, customer: Option<&str>, uri: Option<&str>| {
            let mut b = crate::escpos::EscPosBuilder::new(crate::escpos::PaperWidth::Mm58);
            let bytes = crate::escpos::format_invoice_receipt(&mut b, inv, store, &[], customer, uri);
            String::from_utf8_lossy(&bytes).into_owned()
        };
        let qr_hdr: [u8; 3] = [0x1D, 0x28, 0x6B];
        let gst_store = make_store(Some("22ABCDE1234F1Z5".into()), None);
        let s = render(&make_invoice(crate::PaymentMode::Upi, 11800, 900, 900), &gst_store, None, Some("upi://pay?pa=shop@upi&am=118.00"));
        assert!(s.contains("Taxable Value"), "missing Taxable Value: {s}");
        assert!(s.contains("Rs.100.00"), "taxable 10000paise: {s}");
        assert!(s.contains("CGST") && s.contains("SGST"), "missing CGST/SGST: {s}");
        assert!(s.contains("9999999999") && s.contains("MG Road") && s.contains("GSTIN 22ABCDE1234F1Z5"), "header lines: {s}");
        assert!(s.contains("2026-01-15") && s.contains("upi"), "date/mode lines: {s}");
        assert!(s.as_bytes().windows(3).any(|w| w == qr_hdr), "UPI QR command missing");
        assert!(s.contains("upi://pay?pa=shop@upi&am=118.00"), "QR uri bytes missing");
        let no_gst = render(&make_invoice(crate::PaymentMode::Upi, 11800, 900, 900), &make_store(None, None), None, None);
        assert!(!no_gst.contains("Taxable Value"), "GST breakup must hide without GSTIN");
        let neg = render(&make_invoice(crate::PaymentMode::Upi, 100, 90, 20), &gst_store, None, None);
        assert!(!neg.contains("Taxable Value"), "negative taxable must hide breakup");
        let cash = render(&make_invoice(crate::PaymentMode::Cash, 11800, 900, 900), &gst_store, Some("Should Not Print"), Some("upi://pay?pa=shop@upi"));
        assert!(!cash.as_bytes().windows(3).any(|w| w == qr_hdr), "cash must have no QR");
        assert!(!cash.contains("Should Not Print"), "customer name only on Credit-Khata");
        let credit = render(&make_invoice(crate::PaymentMode::CreditKhata, 11800, 900, 900), &gst_store, Some("Ramesh Gupta"), Some("upi://pay?pa=shop@upi&am=118.00"));
        assert!(credit.contains("Ramesh Gupta"), "Credit-Khata customer name missing");
        assert!(credit.as_bytes().windows(3).any(|w| w == qr_hdr), "Credit-Khata QR missing");
        let good_logo = format!("data:image/png;base64,{}", base64::engine::general_purpose::STANDARD.encode(b"\x89PNG\r\n\x1a\nfake-logo-bytes"));
        let with_logo = render(&make_invoice(crate::PaymentMode::Cash, 11800, 900, 900), &make_store(Some("22ABCDE1234F1Z5".into()), Some(good_logo)), None, None);
        assert!(with_logo.as_bytes().windows(3).any(|w| w == [0x1D, 0x76, 0x30]), "valid logo raster missing");
        let bad_logo = render(&make_invoice(crate::PaymentMode::Cash, 11800, 900, 900), &make_store(Some("22ABCDE1234F1Z5".into()), Some("data:image/png;base64,***bad***".into())), None, None);
        assert!(!bad_logo.as_bytes().windows(3).any(|w| w == [0x1D, 0x76, 0x30]), "unreadable logo must be omitted");
        assert!(bad_logo.contains("Test Shop"), "receipt still prints without logo");
    }
}
