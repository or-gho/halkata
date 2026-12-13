# pos-ui-astryx — Hal-Khata POS Astryx UI Rules

## Theme & Semantic Tokens
Use `@astryxdesign/theme-stone` strictly (comfortable density preset; b-03 D1 supersedes theme-neutral). Reserve semantic status tokens for instant counter scanning:
- Green: OK stock, paid invoices, fast movers
- Amber: Low stock, held bills
- Red: Out of stock, pending Khata dues, dead-stock cash trapped

## Astryx Primitives First
Follow `apps/pos/AGENTS.md`: zero raw `<div>`, hex colors, px values, or direct `@stylexjs/stylex`. Use Astryx **App Shell**, **Bottom Sheet** (Checkout, Add/Edit Product, Restock, Record Payment), and **Badge** primitives.

## 4 Non-Negotiable POS UX Laws
1. **Sticky Bottom Checkout Bar (390x844):** On `/bill`, keep running total (₹X.XX • N items) and primary Checkout button pinned at the bottom above mobile navigation—never buried below a scrolling cart.
2. **1-Tap Add & Instant Focus:** Tapping a search result or simulated barcode scan adds the item immediately with zero confirmation dialogs and keeps the search bar ready for the next item.
3. **Cards on Mobile, Tables on Desktop:** Never squeeze multi-column tables into 390x844. Use stacked cards/rows on mobile; expand to tables only on 1280x800.
3. **Thumb-Sized Controls (>= 44px) & Clean Numerals:** Quantity +/- steppers, Held Bill tabs, and Payment Mode selectors (Cash / UPI / Khata) must have comfortable one-handed tap targets with right-aligned currency values.

## UI Verification Gate
Every UI task must pass `npm run build && npx astryx doctor --built dist` and be visually verified at both 390x844 and 1280x800.
