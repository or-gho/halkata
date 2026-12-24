use crate::{Invoice, Product, StoreSettings};

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum PaperWidth {
    Mm58,
    Mm80,
}

impl PaperWidth {
    pub fn cols(&self) -> usize {
        match self {
            PaperWidth::Mm58 => 32,
            PaperWidth::Mm80 => 48,
        }
    }
    pub fn from_mm(mm: i64) -> Self {
        if mm == 80 { PaperWidth::Mm80 } else { PaperWidth::Mm58 }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct EscPosBuilder {
    paper_width: PaperWidth,
    buffer: Vec<u8>,
}

impl EscPosBuilder {
    pub fn new(width: PaperWidth) -> Self {
        Self { paper_width: width, buffer: Vec::new() }
    }
    pub fn paper_width(&self) -> PaperWidth { self.paper_width }
    pub fn cols(&self) -> usize { self.paper_width.cols() }
    pub fn init(&mut self) -> &mut Self {
        self.buffer.extend_from_slice(&[0x1B, 0x40]); // ESC @
        self
    }
    pub fn align_center(&mut self) -> &mut Self {
        self.buffer.extend_from_slice(&[0x1B, 0x61, 0x01]); // ESC a 1
        self
    }
    pub fn align_left(&mut self) -> &mut Self {
        self.buffer.extend_from_slice(&[0x1B, 0x61, 0x00]); // ESC a 0
        self
    }
    pub fn bold_on(&mut self) -> &mut Self {
        self.buffer.extend_from_slice(&[0x1B, 0x45, 0x01]); // ESC E 1
        self
    }
    pub fn bold_off(&mut self) -> &mut Self {
        self.buffer.extend_from_slice(&[0x1B, 0x45, 0x00]); // ESC E 0
        self
    }
    pub fn double_height_on(&mut self) -> &mut Self {
        self.buffer.extend_from_slice(&[0x1D, 0x21, 0x11]); // GS ! 0x11
        self
    }
    pub fn double_height_off(&mut self) -> &mut Self {
        self.buffer.extend_from_slice(&[0x1D, 0x21, 0x00]); // GS ! 0x00
        self
    }
    pub fn feed_lines(&mut self, n: u8) -> &mut Self {
        self.buffer.extend_from_slice(&[0x1B, 0x64, n]); // ESC d n
        self
    }
    pub fn cut_partial(&mut self) -> &mut Self {
        self.buffer.extend_from_slice(&[0x1D, 0x56, 0x01]); // GS V 1
        self
    }
    pub fn text(&mut self, text: &str) -> &mut Self {
        let cols = self.cols();
        let clean = sanitize_escpos_text(text);
        for para in clean.split('\n') {
            if para.is_empty() {
                self.buffer.push(b'\n');
                continue;
            }
            for line in wrap_text(para, cols) {
                self.buffer.extend_from_slice(line.as_bytes());
                self.buffer.push(b'\n');
            }
        }
        self
    }
    pub fn build(self) -> Vec<u8> { self.buffer }
}

pub fn wrap_text(text: &str, cols: usize) -> Vec<String> {
    if cols == 0 { return vec![text.to_string()]; }
    let mut out: Vec<String> = Vec::new();
    for para in text.split('\n') {
        if para.is_empty() { out.push(String::new()); continue; }
        let mut line = String::new();
        for word in para.split(' ') {
            // hard-break words longer than cols
            let mut w = word;
            while w.chars().count() > cols {
                if !line.is_empty() {
                    // fill current line first if space allows partial? simplest: flush, then chunk
                    out.push(std::mem::take(&mut line));
                }
                let chunk: String = w.chars().take(cols).collect();
                out.push(chunk);
                let skip = cols.min(w.chars().count());
                w = &w[w.char_indices().nth(skip).map(|(i, _)| i).unwrap_or(w.len())..];
            }
            if line.is_empty() {
                line = w.to_string();
            } else if line.chars().count() + 1 + w.chars().count() <= cols {
                line.push(' ');
                line.push_str(w);
            } else {
                out.push(std::mem::take(&mut line));
                line = w.to_string();
            }
        }
        out.push(line);
    }
    out
}

pub fn sanitize_escpos_text(text: &str) -> String {
    let mut out = String::with_capacity(text.len());
    for ch in text.chars() {
        match ch {
            '₹' => out.push_str("Rs."),
            '\n' | '\t' => out.push(if ch == '\t' { ' ' } else { '\n' }),
            c if (' '..='~').contains(&c) => out.push(c),
            _ => out.push('?'),
        }
    }
    out
}

fn rupees(paise: i64) -> String {
    let sign = if paise < 0 { "-" } else { "" };
    let a = paise.unsigned_abs();
    format!("{sign}Rs.{}.{:02}", a / 100, a % 100)
}

pub fn format_invoice_receipt(builder: &mut EscPosBuilder, invoice: &Invoice, store: &StoreSettings, products: &[Product]) -> Vec<u8> {
    let mut b = builder.clone();
    b.init();
    b.align_center();
    b.bold_on();
    b.double_height_on();
    b.text(&store.shop_name);
    b.double_height_off();
    b.bold_off();
    b.text(&format!("Invoice {}", invoice.invoice_no));
    if let Some(phone) = &store.phone { if !phone.is_empty() { b.text(phone); } }
    if let Some(gstin) = &store.gstin { if !gstin.is_empty() { b.text(&format!("GSTIN {}", gstin)); } }
    b.feed_lines(1);
    b.align_left();
    for item in &invoice.items {
        let name = products.iter().find(|p| p.id == item.product_id).map(|p| p.name.as_str()).unwrap_or(item.product_id.as_str());
        let gross = crate::line_gross_paise(item.unit_price_paise, item.qty).unwrap_or(0);
        b.text(&format!("{} x{} {}", name, item.qty, rupees(gross)));
    }
    b.feed_lines(1);
    b.text(&format!("Subtotal {}", rupees(invoice.subtotal_paise)));
    b.text(&format!("Incl. CGST {}", rupees(invoice.cgst_paise)));
    b.text(&format!("Incl. SGST {}", rupees(invoice.sgst_paise)));
    if invoice.discount_paise != 0 { b.text(&format!("Discount {}", rupees(invoice.discount_paise))); }
    if invoice.round_off_paise != 0 { b.text(&format!("Round-off {}", rupees(invoice.round_off_paise))); }
    b.bold_on();
    b.text(&format!("Total {}", rupees(invoice.total_paise)));
    b.bold_off();
    b.text(&format!("Payment {}", match invoice.payment_mode { crate::PaymentMode::Cash => "cash", crate::PaymentMode::Upi => "upi", crate::PaymentMode::CreditKhata => "credit_khata" }));
    b.feed_lines(2);
    b.align_center();
    b.text("Thank you!");
    b.feed_lines(1);
    b.cut_partial();
    b.build()
}

pub fn format_test_receipt(width: PaperWidth, shop_name: &str) -> Vec<u8> {
    let mut b = EscPosBuilder::new(width);
    b.init();
    b.align_center();
    b.bold_on();
    b.text(shop_name);
    b.bold_off();
    b.text("Test Print");
    b.text(&format!("{}mm", match width { PaperWidth::Mm58 => 58, PaperWidth::Mm80 => 80 }));
    b.feed_lines(2);
    b.cut_partial();
    b.build()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_58mm_header_wrapping() {
        let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 32);
        assert!(lines.iter().all(|l| l.chars().count() <= 32));
        assert_eq!(lines, vec!["Aashirvaad Atta Whole Wheat", "Flour 10kg"]);
        let mut b = EscPosBuilder::new(PaperWidth::Mm58);
        b.text("Aashirvaad Atta Whole Wheat Flour 10kg");
        let bytes = b.build();
        let s = String::from_utf8(bytes).unwrap();
        assert!(s.lines().all(|l| l.chars().count() <= 32));
    }

    #[test]
    fn test_80mm_item_wrapping() {
        let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 48);
        assert_eq!(lines.len(), 1);
        assert!(lines[0].chars().count() <= 48);
    }

    #[test]
    fn test_exact_byte_sequence_init_cut() {
        let mut b = EscPosBuilder::new(PaperWidth::Mm58);
        b.init().align_center().bold_on().text("Hi").bold_off().cut_partial();
        assert_eq!(
            b.build(),
            vec![0x1B, 0x40, 0x1B, 0x61, 0x01, 0x1B, 0x45, 0x01, b'H', b'i', b'\n', 0x1B, 0x45, 0x00, 0x1D, 0x56, 0x01]
        );
        let mut b2 = EscPosBuilder::new(PaperWidth::Mm80);
        b2.align_left().double_height_on().feed_lines(3).double_height_off();
        assert_eq!(b2.build(), vec![0x1B, 0x61, 0x00, 0x1D, 0x21, 0x11, 0x1B, 0x64, 3, 0x1D, 0x21, 0x00]);
    }

    #[test]
    fn test_58mm_vs_80mm_column_counts() {
        assert_eq!(PaperWidth::Mm58.cols(), 32);
        assert_eq!(PaperWidth::Mm80.cols(), 48);
        let long = "word ".repeat(20).trim().to_string();
        assert!(wrap_text(&long, 32).len() > wrap_text(&long, 48).len());
        assert!(wrap_text(&"x".repeat(100), 32).iter().all(|l| l.len() <= 32));
        assert_eq!(wrap_text(&"x".repeat(100), 32).len(), 4);
    }

    #[test]
    fn test_rupee_symbol_fallback() {
        assert_eq!(sanitize_escpos_text("Total ₹28.00"), "Total Rs.28.00");
        assert_eq!(sanitize_escpos_text("café"), "caf?");
        let mut b = EscPosBuilder::new(PaperWidth::Mm58);
        b.text("₹100");
        let bytes = b.build();
        assert!(bytes.windows(3).any(|w| w == b"Rs."));
        assert!(!bytes.contains(&0xE2));
    }
}
