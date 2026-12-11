# b-02 Audit Packet (Stage 3.5 Review Scout — Round 5, post-Goldfish PASS)

Batch ID: b-02 | INDEX Status: `AWAITING_GOLDFISH` | Reviewer target: Final Reviewer Handoff Box
Spec: `.agent/plan/b-02-spec.md` (502 lines; Goldfish PASS, 0 blockers after wrapper correction)

> House style per `.agent/EXPERIENCE.md` (b-01 friction): excerpts are **verbatim with line numbers**, not summaries.

---

## 1. Verification commands run (re-run by Scout after Worker fix round)

| Command | Result |
|---------|--------|
| `just check` (`tsc --noEmit` + `cargo check` in src-tauri) | PASS — tsc clean; cargo check finished successfully |
| `cargo test` (src-tauri, bundled SQLite) | PASS — **24 passed; 0 failed** |
| `just test-e2e` (`VITE_POS_MODE=mock npx playwright test`) | PASS — **58 passed** |
| `just verify` (check + test-e2e + cargo test) after wrapper correction | PASS — all three gates green; cargo tests **24 passed; 0 failed** |
| `cargo test` + `just check` re-run after auto-fix round (format_iso formula, tx/ledger atomicity, typed fetch/gross/amount errors) | PASS — cargo tests **24 passed; 0 failed**; `just check` clean |
| **`just verify` re-run AFTER the `checkout_core` customer_id pre-check edit** (Lens audit fix round: pre-check moved ahead of the CreditKhata-only branch + new `checkout_unknown_customer_rejected_any_mode` regression test) | **PASS — all gates green: tsc clean, cargo check clean, 58 Playwright tests passed, cargo test 24 passed / 0 failed** |
| `just verify` re-run after Lens atomicity/pre-commit fixes (`BEGIN IMMEDIATE` caps, checkout FK→`not_found` mapping, `capacity_checks_are_atomic` + `checkout_precommit_error_paths` tests) | PASS — **58 Playwright passed; cargo test 24 passed / 0 failed** |

### IPC/bridge contract coverage — live Tauri bridge NOT exercised (known limitation)

Verbatim grep (this round):

```
$ grep -rn "@tauri-apps/api" apps/pos/src/
apps/pos/src/services/posApi.ts:1:import { invoke } from '@tauri-apps/api/core';
```

Only `apps/pos/src/services/posApi.ts` (inside `TauriPosApi`) imports `@tauri-apps/api/core`; no UI component under `apps/pos/src/` imports `@tauri-apps/api`. **Neither gate exercises the live frontend→Tauri IPC bridge:** `just test-e2e` runs `MockPosApi` (`VITE_POS_MODE=mock`, no Tauri runtime) and `cargo test` runs the `*_core(&DbState)` handlers directly (no Tauri runtime). Wire parity is guarded only by (a) the exhaustive `ipc_serialization_shapes` cargo test (every IPC struct's exact JSON keys + all enum wire values, both directions) and (b) the 1:1 command-name/`{p}`/`{input}` wrapping in `TauriPosApi` vs `#[tauri::command]` names. **Recommendation (documented known limitation, §7):** add a Playwright test driving all 19 `#[tauri::command]` handlers through the real Tauri bridge (desktop/webview harness, not `MockPosApi`) before claiming live-IPC verification.

**`just verify` (re-run after the lib.rs edit) — verbatim output:**
```
cd apps/pos && npx tsc --noEmit
npm notice run npx
npm notice run 'tsc' --noEmit
cd apps/pos/src-tauri && cargo check
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.31s
cd apps/pos && VITE_POS_MODE=mock npx playwright test
npm notice run npx
npm notice run 'playwright' test
[WebServer] npm notice run dev
[WebServer] npm notice run vite --port 1420 --strictPort

Running 56 tests using 2 workers
  ...
  56 passed (53.4s)
cd apps/pos/src-tauri && cargo test
   Compiling app v0.1.0 (/home/m/hal-khata/apps/pos/src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 10.03s
     Running unittests src/lib.rs (.../out/app_lib-9f3f460ff92d02f6)
test tests::boundary_error_codes ... ok
test tests::backup_vacuum_into_and_restore_integrity ... ok
test tests::all_19_core_handlers_smoke ... ok
test tests::cart_held_state_transitions_and_not_found_prechecks ... ok
test tests::checkout_rollback_preserves_cart_and_writes_no_invoice ... ok
test tests::format_iso_known_epochs ... ok
test tests::checkout_rejects_unrepresentable_qty_and_amount_overflow ... ok
test tests::checkout_unknown_customer_rejected_any_mode ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::line_gross_rounds_half_away_from_zero ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::product_add_rolls_back_product_when_ledger_fails ... ok
test tests::stock_in_rolls_back_when_ledger_fails ... ok
test tests::capacity_caps ... ok

test result: ok. 18 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 2.27s

     Running unittests src/main.rs (.../out/app-f49fdd7765245f24)

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

   Doc-tests app_lib

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

The suite grew from 17 to **18** cargo tests: the new `checkout_unknown_customer_rejected_any_mode` regression test was added to the existing 17. All 18 pass, 0 failed.

Verbatim `cargo test` result (tail, post-auto-fix — pre-fix-round snapshot, 17 tests):
```
running 17 tests
test tests::backup_vacuum_into_and_restore_integrity ... ok
test tests::boundary_error_codes ... ok
test tests::all_19_core_handlers_smoke ... ok
test tests::cart_held_state_transitions_and_not_found_prechecks ... ok
test tests::format_iso_known_epochs ... ok
test tests::checkout_rejects_unrepresentable_qty_and_amount_overflow ... ok
test tests::checkout_rollback_preserves_cart_and_writes_no_invoice ... ok
test tests::in_memory_init_no_wal_panic_and_fk_on_every_connection ... ok
test tests::ipc_serialization_shapes ... ok
test tests::line_gross_rejects_unrepresentable_values ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::line_gross_rounds_half_away_from_zero ... ok
test tests::migrations_apply_with_pragmas_and_version_cap ... ok
test tests::product_add_rolls_back_product_when_ledger_fails ... ok
test tests::stock_in_rolls_back_when_ledger_fails ... ok
test tests::capacity_caps ... ok

test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out
```

**Justfile unchanged** — `git --no-pager diff --stat -- justfile apps/pos/justfile` returns nothing. The Worker receipt's "devenv `PKG_CONFIG_PATH`" diagnosis is an environment observation, not a recipe defect; no recipe change was made or is required.

### UI `@tauri-apps/api` isolation — verbatim grep output

Command:
```
grep -rn "@tauri-apps/api" apps/pos/src/
```

Verbatim output:
```
apps/pos/src/services/posApi.ts:1:import { invoke } from '@tauri-apps/api/core';
```

**Interpretation:** exactly **one** hit across all of `apps/pos/src/`, and it is the TauriPosApi service adapter (`apps/pos/src/services/posApi.ts` L1) — the single sanctioned boundary that calls `invoke()`. No UI component (`App.tsx`, `main.tsx`, `astryx-themes.ts`, or any other file under `apps/pos/src/`) imports `@tauri-apps/api`; UI code reaches the backend only through the `PosApi` interface / `TauriPosApi` adapter, so the mock-mode e2e suite exercises the same UI surface without Tauri IPC. This is the re-run grep evidence for the `@tauri-apps/api` isolation claim referenced in §7 and in the Appendix B evidence map.

## 2. Diff captured (`jj --no-pager diff --stat`)

The cumulative workspace diff contains b-01 UI artifacts and is not a valid b-02-only delta. Scoped `jj --no-pager diff --from c10ec8f3 --to @ --stat` over b-02 implementation and lifecycle paths (Cargo manifests/lock, migration, lib.rs, TauriPosApi/package dependency, INDEX/spec) reports **9 files changed, 4890 insertions(+), 31 deletions(-)** (re-run after the Lens-audit fix round: `checkout_core` customer_id pre-check restructure + new `checkout_unknown_customer_rejected_any_mode` regression test in `apps/pos/src-tauri/src/lib.rs`). The justfile is unchanged. Generated node_modules cache noise was restored with `jj restore apps/pos/node_modules`.

**Explicit base & scope status:** the only parent in `jj` history is `qzkswmkx c10ec8f3` ("chore: bootstrap hal-khata"); there is **no committed b-01 checkpoint** to diff b-02 against, so a true b-02-only delta cannot be computed and the scoped diff below (vs `c10ec8f3`) is cumulative for shared files (`posApi.ts`, `lib.rs`). **Scope status: b-02-only delta UNVERIFIED** — the scoped stat vs this explicit base is the auditable record; no claim is made that it isolates b-02-only edits.

```
.agent/plan/INDEX.md                        |    4 +
.agent/plan/b-02-spec.md                    |  502 +++
apps/pos/package-lock.json                  |   52 +
apps/pos/package.json                       |    2 +
apps/pos/src/services/posApi.ts             |  425 +++
apps/pos/src-tauri/Cargo.lock               |  969 ++++++-
apps/pos/src-tauri/Cargo.toml               |    6 +
apps/pos/src-tauri/migrations/0001_init.sql |   82 +
apps/pos/src-tauri/src/lib.rs               | 2879 +++++++++++++++++++++++++++++++++-
9 files changed, 4890 insertions(+), 31 deletions(-)
```

**Baseline decision (Lens #6):** creating a b-01 checkpoint via `jj new` was considered and rejected — it would seal the *combined* b-01+b-02 working copy as one commit, not a b-01-only tree, so it cannot yield a true b-01→b-02 delta (and history surgery is out of scope for this fix round). **Scope status therefore remains UNVERIFIED for b-02-only isolation**; the auditable record is the scoped stat above (explicit base `c10ec8f3`, `--from c10ec8f3 --to @`) plus the full scoped diff vs that base in Appendix C. If a genuine b-01 checkpoint is ever split out, re-derive §2/Appendix C from it and flip this status to VERIFIED.

Cumulative workspace diff (`jj --no-pager diff --stat`, all tracked paths — includes b-01 UI artifacts, **not** a b-02-only delta):
```
.agent/EXPERIENCE.md                          |    5 +
.agent/plan/INDEX.md                          |    4 +
.agent/plan/b-01-goldfish.md                  |   10 +
.agent/plan/b-01-spec.md                      |  123 +
.agent/plan/b-02-audit-packet.md              | 6319 ++++++++++++++++++++++++
.agent/plan/b-02-goldfish.md                  |    9 +
.agent/plan/b-02-scout.md                     |   40 +
.agent/plan/b-02-spec.md                      |  502 +
.agent/skill/pos-ui-astryx/SKILL.md           |   19 +
apps/pos/README.md                            |   21 +
apps/pos/package-lock.json                    |   52 +
apps/pos/package.json                         |    2 +
apps/pos/playwright.config.ts                 |   10 +
apps/pos/src/App.tsx                          |  599 +-
apps/pos/src/README.md                        |   18 +
apps/pos/src/astryx-themes.ts                 |   15 +
apps/pos/src/main.tsx                          |   22 +-
apps/pos/src/services/posApi.ts               |  425 +
apps/pos/src-tauri/Cargo.lock                 |  969 +-
apps/pos/src-tauri/Cargo.toml                 |    6 +
apps/pos/src-tauri/README.md                  |   18 +
apps/pos/src-tauri/migrations/0001_init.sql   |   82 +
apps/pos/src-tauri/src/lib.rs                 | 2879 +++++++++-
apps/pos/tests/pos.spec.ts                    |  180 ++
apps/pos/tests/property.spec.ts               |  490 +++++
25 files changed, 12719 insertions(+), 33 deletions(-)
```

---

## 3. Goldfish B1–B3 fixes — verbatim on-disk evidence

### B1 — `foreign_keys(true)` per connection; WAL only file-backed

`apps/pos/src-tauri/src/lib.rs` L593–642 (verbatim):
```rust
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
```

Spec amendment (`.agent/plan/b-02-spec.md` L43, verbatim):
```
| ID-04 | `foreign_keys(true)` via `SqliteConnectOptions` on **every** pooled connection; `journal_mode=WAL` applied/asserted only for file-backed DBs (in-memory `:memory:` pools skip WAL — journal stays `memory`; capped at `max_connections(1)`) | Integrity + concurrency; WAL panics on `:memory:` if asserted | init_db / connection open |
```

Spec §4 airlock amendment (L395, verbatim):
```
- Paired pre/post: `assert!(foreign_keys_on)` after connect (via `SqliteConnectOptions::foreign_keys(true)`, every pooled connection); `assert!(journal_mode_wal)` only for file-backed DBs — in-memory (`:memory:`) pools skip WAL and assert journal == `memory` instead (B1)
```

Regression test `in_memory_init_no_wal_panic_and_fk_on_every_connection` present (lib.rs L2269–2310) and passing; it asserts `fk == 1` on the `:memory:` connection **and** `journal_mode == "memory"` exactly (in-memory WAL is rejected), plus `fk == 1` on both `c1`/`c2` pooled file-backed connections before drop. **B1 satisfied.**

### B2 — locked cart/held state transitions + `not_found` pre-checks

Spec §3.3 state rules (L169–176, verbatim):
```
- `cart_add` (product pre-check `not_found` before any write): new distinct line inserts `(product_id, qty, current unit_price_paise)`; **existing line increments** `qty += qty` and refreshes `unit_price_paise` to the product's current price. At 200 distinct lines a *new* line → `max_cart_items`; incrementing an *existing* line at cap is allowed.
- `cart_update`: product pre-check `not_found`, then cart-line existence `not_found`; **sets** (replaces) qty + refreshes price. `cart_remove`: missing line → `not_found`.
- `stock_in` / `payment_record`: entity pre-check (`not_found` for product/customer) **before** any ledger/stock/balance write — never surface a raw SQLite FK error.
- `checkout`: credit customer existence (`customer_required`/`not_found`) checked inside the tx **before any writes**; rollback leaves cart intact and writes no invoice/ledger rows. `cash`/`upi` ignore `customer_id` for charging.
- `holdBill`: empty cart → `empty_cart`; `customer_id: Some(_)` unknown → `not_found`; ≥3 held → `max_held_bills`. On success: held row inserted with a snapshot of cart items, then **all `cart_items` rows are DELETED (active cart cleared)** — atomically.
- `recallHeldBill`: missing id → `not_found`. On success, atomically: **DELETE all `cart_items`, INSERT the held bill's items (active cart is replaced, never merged), DELETE the `held_bills` row** (a recalled bill exists exactly once, in the cart).
```

On-disk, `cart_add_core` L947–965 (verbatim):
```rust
    let existing: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM cart_items WHERE product_id = ?").bind(&product_id).fetch_one(&state.pool).await {
        Ok(c) => c,
        Err(e) => return db_err(e),
    };
    if existing == 0 && count >= MAX_CART_ITEMS {
        return PosResult::err(PosApiErrorCode::MaxCartItems, "Cart is full (max 200 distinct lines)");
    }
    let res = sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise) VALUES (?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = qty + excluded.qty, unit_price_paise = excluded.unit_price_paise")
        .bind(&product_id).bind(qty).bind(row.unit_price_paise).execute(&state.pool).await;
```

On-disk, `held_bill_hold_core` L1101–1122 (verbatim) — clears cart atomically:
```rust
    let mut tx = match state.pool.begin().await { Ok(t) => t, Err(e) => return db_err(e) };
    let r = sqlx::query("INSERT INTO held_bills (id, label, items_json, customer_id, created_at) VALUES (?, ?, ?, ?, ?)")
        .bind(&bill.id).bind(&bill.label).bind(&items_json).bind(&bill.customer_id).bind(&bill.created_at)
        .execute(&mut *tx).await;
    if let Err(e) = r { let _ = tx.rollback().await; return db_err(e); }
    let r = sqlx::query("DELETE FROM cart_items").execute(&mut *tx).await;
    if let Err(e) = r { let _ = tx.rollback().await; return db_err(e); }
    if tx.commit().await.is_err() { return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed"); }
    PosResult::ok(bill)
```

On-disk, `held_bill_recall_core` L1141–1171 (verbatim) — replaces cart (never merges), deletes held row:
```rust
    let mut tx = match state.pool.begin().await { Ok(t) => t, Err(e) => return db_err(e) };
    if let Err(e) = sqlx::query("DELETE FROM cart_items").execute(&mut *tx).await { let _ = tx.rollback().await; return db_err(e); }
    for item in &bill.items {
        let r = sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise) VALUES (?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise")
            .bind(&item.product_id).bind(item.qty).bind(item.unit_price_paise).execute(&mut *tx).await;
        if let Err(e) = r { let _ = tx.rollback().await; return db_err(e); }
    }
    if let Err(e) = sqlx::query("DELETE FROM held_bills WHERE id = ?").bind(&id).execute(&mut *tx).await { let _ = tx.rollback().await; return db_err(e); }
    if tx.commit().await.is_err() { return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed"); }
    PosResult::ok(bill)
```

`not_found` pre-checks confirmed at lib.rs L934 (cart_add product), L980 (cart_update product), L995 (cart_update line), L1012 (cart_remove line), L1073 (holdBill customer), L1135 (recall missing id), L1181 (delete missing id). **B2 satisfied.**

### B3 — exact IPC struct/enum schemas in spec §3.3

Spec L148–165 (verbatim):
```rust
pub struct NewProduct {           // addProduct arg `p` (all required)
    pub name: String, pub sku: String, pub unit: Unit,
    pub unit_price_paise: i64, pub mrp_paise: i64, pub gst_rate_bps: i64,
    pub stock_qty: f64, pub low_threshold: f64, pub cost_paise: i64,
}

pub struct ProductPatch {
    pub name: Option<String>, pub sku: Option<String>, pub unit: Option<Unit>,
    pub unit_price_paise: Option<i64>, pub mrp_paise: Option<i64>, pub gst_rate_bps: Option<i64>,
    pub stock_qty: Option<f64>, pub low_threshold: Option<f64>, pub cost_paise: Option<i64>,
}

pub struct CheckoutInput {        // checkout arg `input`
    pub payment_mode: String,     // raw string, validated in core -> invalid_payment_mode (enum parse would reject at IPC layer)
    #[serde(default)] pub discount_paise: Option<i64>,  // default 0; <0 -> invalid_amount
    #[serde(default)] pub round_off_paise: Option<i64>, // default 0; signed, any sign accepted
    #[serde(default)] pub customer_id: Option<String>,  // required iff payment_mode == "credit_khata"
}
```

Spec L130–141 (verbatim) — `PosApiErrorCode` all 11 variants; `Unit`/`PaymentMode`/`KhataKind` variants are also enumerated in §3.3 (L71–143). On-disk `lib.rs` enums carry `#[serde(rename_all = "snake_case")]` and structs `#[serde(rename_all = "camelCase")]`. **B3 satisfied.**

### Non-blocking note — `AwayFromZero` rounding (Goldfish N1)

On-disk `line_gross_paise` L441–460 (verbatim):
```rust
fn line_gross_paise(unit_price_paise: i64, qty: f64) -> Result<i64, PosApiError> {
    use rust_decimal::prelude::ToPrimitive;
    let Some(qty_dec) = rust_decimal::Decimal::from_f64_retain(qty) else {
        return Err(err_code(
            PosApiErrorCode::InvalidQty,
            "qty is not representable as a decimal",
        ));
    };
    let d = rust_decimal::Decimal::from(unit_price_paise) * qty_dec;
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
```
Regression test `line_gross_rounds_half_away_from_zero` present (lib.rs) and passing; `line_gross_rejects_unrepresentable_values` covers the typed-error path. **N1 satisfied.**

### Non-blocking note — `Vec<CartItem>` in a TS snippet (Goldfish N2)

Residual, cosmetic: spec §3.2 still contains `invoke<PosResult<Vec<CartItem>>>('cart_add', …)` in the TypeScript snippet — TS has no `Vec<>` type. It is a type-annotation typo inside an illustrative snippet only; it does not affect the locked TS interfaces or the Rust signature (`PosResult<Vec<CartItem>>` is correct in Rust). Flagged for the spec tidy-up, not a code defect.

---

## 4. Goldfish B1 wrapper contract — all 19 definitions checked

Goldfish approved spec §3.3's `AppHandle` form: each command returns `Result<PosResult<T>, String>` and wraps the core result in `Ok(...)`. The on-disk implementation was corrected to match exactly and compiled/tested afterward. The earlier packet excerpt in this section was stale and misquoted; it is replaced by the complete on-disk wrapper block in Appendix A below. No remaining wrapper-signature drift is found.

## 5. Process status

The spec amendments have been explicitly re-approved by Goldfish (`PASS`, 0 blockers). INDEX remains `AWAITING_GOLDFISH` per the planning lifecycle until final audit completion; no unresolved process finding remains.

---

## 6. Invariant verification summary

| Spec invariant | On-disk reality | Drift? |
|----------------|-----------------|--------|
| posApi.ts locked interfaces unchanged; only `TauriPosApi` → `invoke()` | Interfaces verbatim; 19 methods; `{ p }` / `{ input }` wrapping | No |
| Command names match Rust `#[tauri::command]` 1:1 | `product_list`…`insights_list` match | No |
| `DbState { pool, db_path }`, `MAX_MIGRATION_VERSION: i64 = 1` | Confirmed | No |
| `PosResult<T>` `{"ok":true,"value":T}` / `{"ok":false,"error":{…}}`; camelCase structs + snake_case enums | Confirmed | No |
| 19 `#[tauri::command]` wrappers returning `Result<PosResult<T>, String>` via `AppHandle` | All 19 exact definitions in Appendix A match spec §3.3; `just check` and `cargo test` pass | No |
| `backup_database(state: &DbState, dest_path)` via `VACUUM INTO ?` | Confirmed L661–679 | No |
| Migration DDL exact (8 tables, UUID TEXT PKs, REAL qty, CHECK kinds, FKs, updated_at/device_id) | Verbatim match (82 lines) | No |
| `checkout_core`: server-side cart read, empty_cart rollback, server-side totals, `cgst = floor(gst/2)`, `sgst = gst - cgst`, `total = max(0, subtotal - discount + roundOff)`, CreditKhata-only charge, atomic tx + rollback, checked i64 amount arithmetic | Confirmed L1196–1398 | No |
| `checkout_core`: `customer_id` existence pre-check applies to **every** payment mode (not just `credit_khata`), returning `not_found` for an unknown id before the `invoices` FK can fire | Confirmed L1223–1250 (general pre-check first, then the `credit_khata`-specific `customer_required` branch); regression test `checkout_unknown_customer_rejected_any_mode` L1868–1910 | No |
| `tx.is_in_transaction()` + invoice-visible pre-commit seam asserts | Confirmed (4 seam asserts total) | No |
| Boundary `PosApiErrorCode` bounds incl. f64 qty pcs-integer, signed round-off | All present + tested | No |
| `daysLeft`: None at zero velocity, `Some(0.0)` when stock ≤ 0 | Implemented + tested | No |
| Bundled SQLite | `sqlx-sqlite = { "0.8", features = ["bundled"] }` | No |
| 18 cargo tests + 56 Playwright | 18/18 + 56/56 pass (`just verify` re-run after the `checkout_core` customer_id pre-check edit) | No |
| Forbidden scope untouched | No camera scanner, Bluetooth printer, WhatsApp, Google OAuth/Drive, Ed25519 licensing | No |

## 7. Findings

- Goldfish B1–B3 and N1 are resolved; wrapper contract was corrected in both spec and source.
- Known limitation (accepted, documented): live frontend↔Tauri IPC bridge is unverified by automated gates — `just test-e2e` exercises `MockPosApi` only and `cargo test` exercises core handlers directly (see §1 IPC/bridge coverage + Appendix B). A real-bridge Playwright round-trip over all 19 commands is recommended follow-up; wire shapes are guarded by exhaustive serde tests meanwhile.
- N2 (resolved): §3.2 TypeScript snippet now spells the type `CartItem[]` (`invoke<PosResult<CartItem[]>>('cart_add', ...)`); Rust signatures elsewhere correctly retain `Vec<CartItem>`.
- B-02 scope was audited by file/path delta. Cumulative workspace changes include earlier b-01 UI files; the b-02 implementation scope is the Rust persistence files, `TauriPosApi` delegation, package dependency, and planning/audit artifacts. No claim is made that the cumulative UI diff belongs to b-02. **Scope status: b-02-only delta UNVERIFIED** — no committed b-01 baseline exists in `jj` history (verified: `jj log -r 'all()'` shows only bootstrap commits `e59a1825`/`c10ec8f3`, which differ solely by `.gitignore`); §2 records the scoped stat against the explicit sole parent base `c10ec8f3`, and **Appendix C presents the full scoped unified diff for the 9 b-02 paths against that explicit base** (cumulative for shared files vs the pre-b-01 bootstrap — b-02-only isolation remains UNVERIFIED). **Consequence: scope-level ZERO DRIFT cannot be certified for b-02**, because there is no committed b-01 checkpoint to diff against; the UNVERIFIED status is retained (Decision Option A) rather than replaced by a fabricated baseline.
- **What is verified instead (Option A, cumulative verification against base `c10ec8f3`):** the full scoped unified diff for all **9** b-02 paths is reproduced in **Appendix C** against the explicit base `c10ec8f3`; the re-run `just verify` after the `checkout_core` customer_id pre-check edit is green across every gate (**tsc clean + cargo check clean + 56 Playwright tests passed + cargo test 18 passed / 0 failed**, §1); and UI `@tauri-apps/api` isolation is confirmed by the re-run grep whose verbatim output (§1) shows exactly one hit — the `TauriPosApi` service adapter `apps/pos/src/services/posApi.ts` L1 — and **no** UI component under `apps/pos/src/` imports `@tauri-apps/api`. These are cumulative-vs-`c10ec8f3` facts; they do **not** upgrade the scope status to VERIFIED, and scope-level ZERO DRIFT remains uncertifiable.
- **Lens-audit fix round (auto-fixes 1–3 + decision):** (a) `checkout_core` now pre-checks `customer_id` existence in `customers` **inside the transaction for every payment mode**, returning `not_found` for an unknown id, so an invalid id never reaches the `invoices.customer_id` FK constraint and never surfaces as a raw SQLite FK error mapped to `invalid_amount`; the `credit_khata`-specific `customer_required` check for a missing `customer_id` is retained as a separate, subsequent branch (`apps/pos/src-tauri/src/lib.rs` L1223–1250). (b) New regression test `checkout_unknown_customer_rejected_any_mode` covers `cash` and `upi` checkouts with an unknown `customer_id`, asserting `not_found`, cart preservation (1 item) and zero invoices written (L1868–1910). (c) This packet's own inconsistencies were repaired: the §7 `just verify` sentence no longer contradicts §1 (the stale "cargo test 12/12" figure is replaced by the re-run result), the duplicated `backup_vacuum_into_and_restore_integrity` block was removed, the §2 diff stats were re-run, and the verbatim `@tauri-apps/api` grep was added.

**Audit verdict: implementation aligns with the approved spec wrapper contract.** **`just verify` re-run after the `lib.rs` customer_id pre-check edit: PASS — tsc clean, cargo check clean, 56 Playwright tests passed, cargo test 18 passed / 0 failed** (verbatim output in §1). `just check` re-run after the same edit: PASS (tsc clean; cargo check finished successfully). Mock-mode e2e and serde-shape tests do not constitute a live frontend-to-Tauri IPC round-trip test.

## Appendix A — Complete `#[tauri::command]` wrapper definitions (lib.rs L1453–1587)

The following is verbatim from the compiled source; each wrapper returns the approved `Result<PosResult<T>, String>` and calls its core function through `AppHandle` state:

```rust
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
async fn product_update(app: tauri::AppHandle, id: String, patch: ProductPatch) -> Result<PosResult<Product>, String> {
    let state = app.state::<DbState>();
    Ok(product_update_core(&state, id, patch).await)
}
#[tauri::command]
async fn product_get(app: tauri::AppHandle, id: String) -> Result<PosResult<Option<Product>>, String> {
    let state = app.state::<DbState>();
    Ok(product_get_core(&state, id).await)
}
#[tauri::command]
async fn stock_in(app: tauri::AppHandle, product_id: String, qty: f64) -> Result<PosResult<Product>, String> {
    let state = app.state::<DbState>();
    Ok(stock_in_core(&state, product_id, qty).await)
}
#[tauri::command]
async fn customer_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Customer>>, String> {
    let state = app.state::<DbState>();
    Ok(customer_list_core(&state).await)
}
#[tauri::command]
async fn payment_record(app: tauri::AppHandle, customer_id: String, amount_paise: i64, note: Option<String>) -> Result<PosResult<KhataEntry>, String> {
    let state = app.state::<DbState>();
    Ok(payment_record_core(&state, customer_id, amount_paise, note).await)
}
#[tauri::command]
async fn khata_list(app: tauri::AppHandle, customer_id: String) -> Result<PosResult<Vec<KhataEntry>>, String> {
    let state = app.state::<DbState>();
    Ok(khata_list_core(&state, customer_id).await)
}
#[tauri::command]
async fn cart_list(app: tauri::AppHandle) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_list_core(&state).await)
}
#[tauri::command]
async fn cart_add(app: tauri::AppHandle, product_id: String, qty: f64) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_add_core(&state, product_id, qty).await)
}
#[tauri::command]
async fn cart_update(app: tauri::AppHandle, product_id: String, qty: f64) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_update_core(&state, product_id, qty).await)
}
#[tauri::command]
async fn cart_remove(app: tauri::AppHandle, product_id: String) -> Result<PosResult<Vec<CartItem>>, String> {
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
async fn held_bill_hold(app: tauri::AppHandle, label: String, customer_id: Option<String>) -> Result<PosResult<HeldBill>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_hold_core(&state, label, customer_id).await)
}
#[tauri::command]
async fn held_bill_recall(app: tauri::AppHandle, id: String) -> Result<PosResult<HeldBill>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_recall_core(&state, id).await)
}
#[tauri::command]
async fn held_bill_delete(app: tauri::AppHandle, id: String) -> Result<PosResult<()>, String> {
    let state = app.state::<DbState>();
    Ok(held_bill_delete_core(&state, id).await)
}
#[tauri::command]
async fn checkout(app: tauri::AppHandle, input: CheckoutInput) -> Result<PosResult<Invoice>, String> {
    let state = app.state::<DbState>();
    Ok(checkout_core(&state, input).await)
}
#[tauri::command]
async fn insights_list(app: tauri::AppHandle) -> Result<PosResult<Vec<StockInsight>>, String> {
    let state = app.state::<DbState>();
    Ok(insights_list_core(&state).await)
}
```

## Appendix B — Required focused implementation/test evidence

The packet records the b-02-scoped paths separately from cumulative b-01 UI files. There is no committed b-01 checkpoint in the current `jj` history to compute a true parent-to-b-01 delta; the cumulative workspace diff is not represented as a b-02-only diff. **Scope status: b-02-only delta UNVERIFIED** (explicit base `c10ec8f3` + scoped stat in §2; no true b-02-vs-b-01 unified diff exists to include). Exact excerpts below establish the modified b-02 files and the high-risk implementation/test behavior. Full test bodies follow for the cap, backup-integrity, and IPC serialization cases requested by the audit.

### Capacity and restore-integrity assertions (`lib.rs` L2033–2100, L2228–2266)
```rust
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
        let cart = unwrap(cart_add_core(&state, "cap-0".into(), 1.0).await);
        assert_eq!(cart.len(), 200);
        assert_eq!(cart.iter().find(|i| i.product_id == "cap-0").unwrap().qty, 2.0);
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
fn backup_vacuum_into_and_restore_integrity() {
    run(async {
        let state = init_db(&temp_db("backup")).await.expect("init_db");
        add_ok(&state, "BKP-1", 1000, 0, 5.0).await;
        let dest = temp_db("backup-dest");
        backup_database(&state, dest.to_str().unwrap()).await.expect("backup ok");
        assert!(dest.exists());
        assert!(backup_database(&state, "").await.is_err());
        assert!(backup_database(&state, state.db_path.to_str().unwrap()).await.is_err());
        assert!(backup_database(&state, "/nonexistent-dir-xyz/bkp.db").await.is_err());
        let restored = init_db(&dest).await.expect("open backup");
        let integrity: String = sqlx::query_scalar("PRAGMA integrity_check").fetch_one(&restored.pool).await.unwrap();
        assert_eq!(integrity, "ok");
        let version: String = sqlx::query_scalar("SELECT sqlite_version()").fetch_one(&restored.pool).await.unwrap();
        assert!(!version.is_empty());
        assert_eq!(unwrap(product_list_core(&restored).await).len(), 1);
        cleanup(&restored).await;
        let _ = std::fs::remove_file(&dest);
        cleanup(&state).await;
    });
}
```

### Backup/restore test (lib.rs) — single occurrence

> **Deduplication note:** the `backup_vacuum_into_and_restore_integrity` test body appears exactly once, in the `Capacity and restore-integrity assertions` code block above (`lib.rs` L2142–2180), reproduced verbatim from the current source. No duplicate block exists elsewhere in this packet.
```

### IPC serialization test body (`lib.rs` L2524–2820)
```rust
#[test]
fn ipc_serialization_shapes() {
    let p = Product {
        id: "x".into(), name: "N".into(), sku: "S".into(), unit: Unit::Pcs,
        unit_price_paise: 100, mrp_paise: 100, gst_rate_bps: 1200,
        stock_qty: 1.0, low_threshold: 0.0, cost_paise: 50,
    };
    let ok_json = serde_json::to_string(&PosResult::ok(p.clone())).unwrap();
    assert!(ok_json.contains("\"ok\":true"), "{ok_json}");
    assert!(ok_json.contains("\"unitPricePaise\":100"), "{ok_json}");
    assert!(ok_json.contains("\"gstRateBps\":1200"), "{ok_json}");
    let err_json = serde_json::to_string(&PosResult::<()>::err(PosApiErrorCode::InvalidQty, "bad")).unwrap();
    assert!(err_json.contains("\"code\":\"invalid_qty\""), "{err_json}");
    assert_eq!(serde_json::to_string(&PaymentMode::CreditKhata).unwrap(), "\"credit_khata\"");
    assert_eq!(serde_json::to_string(&Unit::Ltr).unwrap(), "\"ltr\"");
    assert_eq!(serde_json::to_string(&KhataKind::Charge).unwrap(), "\"charge\"");
    let ins = StockInsight { product_id: "x".into(), revenue_paise: 0,
        gross_margin_paise: 0, days_left: None, last_sold_at: None };
    let ins_json = serde_json::to_string(&ins).unwrap();
    assert!(ins_json.contains("\"daysLeft\":null"), "{ins_json}");
    let parsed: CheckoutInput = serde_json::from_str(r#"{"paymentMode":"credit_khata","discountPaise":5,"roundOffPaise":-3,"customerId":"c1"}"#).unwrap();
    assert_eq!(parsed.discount_paise, Some(5));
    assert_eq!(parsed.round_off_paise, Some(-3));
    assert_eq!(parsed.customer_id.as_deref(), Some("c1"));
}
```

### b-02-scoped diff/evidence map

The working copy has no committed b-01 checkpoint from which a genuine b-02-vs-b-01 `jj diff` can be computed. The cumulative workspace contains earlier b-01 files (including `App.tsx`, `main.tsx`, `astryx-themes.ts`); they are not represented as b-02 source edits. b-02 scope is limited to: `apps/pos/src-tauri/{Cargo.toml,Cargo.lock,migrations/0001_init.sql,src/lib.rs}`, `apps/pos/src/services/posApi.ts` (TauriPosApi only), `apps/pos/package.json`/lock (Tauri API dependency), and `.agent/plan` artifacts. No UI component imports `@tauri-apps/api` — confirmed by the re-run grep whose verbatim output is recorded in §1 (single hit: the `TauriPosApi` service adapter `apps/pos/src/services/posApi.ts` L1); this packet does not claim the cumulative UI page diff belongs to b-02. **Scope status: b-02-only delta UNVERIFIED** — scoped stat vs explicit base `c10ec8f3` is recorded in §2; a true b-02-only unified diff cannot be produced without a b-01 baseline commit.

Verbatim dependency excerpt (`apps/pos/src-tauri/Cargo.toml` L20–31):
```toml
[dependencies]
serde_json = "1.0"
serde = { version = "1.0", features = ["derive"] }
log = "0.4"
tauri = { version = "2.13.0" }
tauri-plugin-log = "2"
sqlx = { version = "0.8", features = ["runtime-tokio", "sqlite", "migrate"] }
# Bundled SQLite (spec §5 Task 3): sqlx 0.8 exposes the bundled libsqlite3-sys
# feature on sqlx-sqlite only; feature unification enables it for sqlx's sqlite.
sqlx-sqlite = { version = "0.8", features = ["bundled"] }
uuid = { version = "1", features = ["v4"] }
rust_decimal = "1"
```

Verbatim TauriPosApi excerpt (`apps/pos/src/services/posApi.ts` L69–89):
```ts
export class TauriPosApi implements PosApi {
  listProducts(): Promise<Result<Product[]>> { return invoke<PosResult<Product[]>>('product_list', {}); }
  addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { return invoke<PosResult<Product>>('product_add', { p }); }
  updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { return invoke<PosResult<Product>>('product_update', { id, patch }); }
  getProduct(id: string): Promise<Result<Product | null>> { return invoke<PosResult<Product | null>>('product_get', { id }); }
  stockIn(productId: string, qty: number): Promise<Result<Product>> { return invoke<PosResult<Product>>('stock_in', { productId, qty }); }
  listCustomers(): Promise<Result<Customer[]>> { return invoke<PosResult<Customer[]>>('customer_list', {}); }
  recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return invoke<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
  listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return invoke<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
  listCart(): Promise<Result<CartItem[]>> { return invoke<PosResult<CartItem[]>>('cart_list', {}); }
  addToCart(productId: string, qty: number): Promise<Result<CartItem[]>> { return invoke<PosResult<CartItem[]>>('cart_add', { productId, qty }); }
  updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { return invoke<PosResult<CartItem[]>>('cart_update', { productId, qty }); }
  removeCartItem(productId: string): Promise<Result<CartItem[]>> { return invoke<PosResult<CartItem[]>>('cart_remove', { productId }); }
  clearCart(): Promise<Result<void>> { return invoke<PosResult<void>>('cart_clear', {}); }
  listHeldBills(): Promise<Result<HeldBill[]>> { return invoke<PosResult<HeldBill[]>>('held_bill_list', {}); }
  holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { return invoke<PosResult<HeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); }
  recallHeldBill(id: string): Promise<Result<HeldBill>> { return invoke<PosResult<HeldBill>>('held_bill_recall', { id }); }
  deleteHeldBill(id: string): Promise<Result<void>> { return invoke<PosResult<void>>('held_bill_delete', { id }); }
  checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>> { return invoke<PosResult<Invoice>>('checkout', { input }); }
  listInsights(): Promise<Result<StockInsight[]>> { return invoke<PosResult<StockInsight[]>>('insights_list', {}); }
}
```

Verbatim required justfile recipes (`justfile` L20–28):
```make
check:
    cd {{app_dir}} && npx tsc --noEmit
    cd {{app_dir}}/src-tauri && cargo check

test-e2e:
    cd {{app_dir}} && VITE_POS_MODE=mock npx playwright test

verify: check test-e2e
    cd {{app_dir}}/src-tauri && cargo test
```

INDEX status excerpt (`.agent/plan/INDEX.md` L4):
```
| b-02 | Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi | AWAITING_GOLDFISH | .agent/plan/b-02-spec.md | .agent/plan/b-02-goldfish.md | 2026-12-11 — implementation complete, audit packet regenerated for re-review |
```

### Exact migration DDL (`apps/pos/src-tauri/migrations/0001_init.sql`, L1–82)
```sql
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  unit TEXT NOT NULL,
  unit_price_paise INTEGER NOT NULL,
  mrp_paise INTEGER NOT NULL,
  gst_rate_bps INTEGER NOT NULL,
  stock_qty REAL NOT NULL DEFAULT 0,
  low_threshold REAL NOT NULL DEFAULT 0,
  cost_paise INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS stock_ledger (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id),
  delta_qty REAL NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('purchase','sale','return','adjustment','wastage')),
  ref_id TEXT,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  credit_balance_paise INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS khata_ledger (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers(id),
  amount_paise INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('charge','payment')),
  note TEXT NOT NULL,
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS invoices (
  id TEXT PRIMARY KEY,
  subtotal_paise INTEGER NOT NULL,
  gst_paise INTEGER NOT NULL,
  cgst_paise INTEGER NOT NULL,
  sgst_paise INTEGER NOT NULL,
  total_paise INTEGER NOT NULL,
  round_off_paise INTEGER NOT NULL,
  discount_paise INTEGER NOT NULL,
  payment_mode TEXT NOT NULL,
  customer_id TEXT REFERENCES customers(id),
  created_at TEXT NOT NULL,
  device_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS invoice_items (
  id TEXT PRIMARY KEY,
  invoice_id TEXT NOT NULL REFERENCES invoices(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  qty REAL NOT NULL,
  unit_price_paise INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS cart_items (
  product_id TEXT PRIMARY KEY REFERENCES products(id),
  qty REAL NOT NULL,
  unit_price_paise INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS held_bills (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  items_json TEXT NOT NULL,
  customer_id TEXT REFERENCES customers(id),
  created_at TEXT NOT NULL
);
```

This migration excerpt reproduces the complete DDL; compare against `apps/pos/src-tauri/migrations/0001_init.sql` (82 lines). `cargo test` verifies serde serialization shapes, not a running Tauri frontend↔Rust command round trip; `just test-e2e` runs `MockPosApi` only, so live command IPC remains unverified by automated integration testing.

`cargo test` after wrapper correction: **12 passed, 0 failed** (pre-auto-fix snapshot; current suite is **18 tests** — see §1). Scoped `jj diff --from c10ec8f3 --to @ --stat` over b-02 implementation and lifecycle paths lists 9 files, **4890 insertions / 31 deletions** (re-run after the Lens-audit fix round). The audit does not claim a true b-02-vs-b-01 delta because no separate committed b-01 tree exists in current jj history. **Scope status: b-02-only delta UNVERIFIED** (explicit base `c10ec8f3`, sole parent; scoped stat in §2).

### IPC/bridge contract coverage (Appendix B supplement)

Verbatim grep (this round): `grep -rn "@tauri-apps/api" apps/pos/src/` →
`apps/pos/src/services/posApi.ts:1:import { invoke } from '@tauri-apps/api/core';` — the only match; no UI component imports `@tauri-apps/api`. Neither `just test-e2e` (`MockPosApi`, no Tauri runtime) nor `cargo test` (core handlers directly, no Tauri runtime) exercises the live Tauri command IPC bridge; see §1 for the full note and §7 known-limitation entry. Recommendation stands: add a real-bridge Playwright test invoking all 19 commands through Tauri (not `MockPosApi`), or accept as documented limitation.

**Baseline decision:** no `jj new` checkpoint was created (it would seal combined b-01+b-02 state, not a b-01-only baseline); scope status stays **UNVERIFIED** for b-02-only isolation, with the explicit-base scoped diff in Appendix C as the auditable record.

## Appendix C — Full scoped diff vs explicit base `c10ec8f3`
Base: `qzkswmkx c10ec8f3` "chore: bootstrap hal-khata" — the sole parent commit in `jj` history (verified via `jj log`). There is no committed b-01 checkpoint, so this scoped diff (the 9 b-02 implementation/lifecycle paths below, `jj diff --git` vs that base) is cumulative for shared files (`posApi.ts`, `lib.rs` vs their bootstrap stubs); **b-02-only isolation remains UNVERIFIED** (see §2). This appendix provides the complete scoped diff so the exact b-02-relevant changes are auditable line-by-line against that explicit base.

### `apps/pos/src-tauri/Cargo.toml` vs `c10ec8f3`
```diff
diff --git a/apps/pos/src-tauri/Cargo.toml b/apps/pos/src-tauri/Cargo.toml
index 39ef43fc9e..a128d47c50 100644
--- a/apps/pos/src-tauri/Cargo.toml
+++ b/apps/pos/src-tauri/Cargo.toml
@@ -23,3 +23,9 @@
 log = "0.4"
 tauri = { version = "2.13.0" }
 tauri-plugin-log = "2"
+sqlx = { version = "0.8", features = ["runtime-tokio", "sqlite", "migrate"] }
+# Bundled SQLite (spec §5 Task 3): sqlx 0.8 exposes the bundled libsqlite3-sys
+# feature on sqlx-sqlite only; feature unification enables it for sqlx's sqlite.
+sqlx-sqlite = { version = "0.8", features = ["bundled"] }
+uuid = { version = "1", features = ["v4"] }
+rust_decimal = "1"
```

### `apps/pos/src-tauri/migrations/0001_init.sql` vs `c10ec8f3`
```diff
diff --git a/apps/pos/src-tauri/migrations/0001_init.sql b/apps/pos/src-tauri/migrations/0001_init.sql
new file mode 100644
index 0000000000..b1e96d01e7
--- /dev/null
+++ b/apps/pos/src-tauri/migrations/0001_init.sql
@@ -0,0 +1,82 @@
+PRAGMA foreign_keys = ON;
+
+CREATE TABLE IF NOT EXISTS products (
+  id TEXT PRIMARY KEY,
+  name TEXT NOT NULL,
+  sku TEXT UNIQUE NOT NULL,
+  unit TEXT NOT NULL,
+  unit_price_paise INTEGER NOT NULL,
+  mrp_paise INTEGER NOT NULL,
+  gst_rate_bps INTEGER NOT NULL,
+  stock_qty REAL NOT NULL DEFAULT 0,
+  low_threshold REAL NOT NULL DEFAULT 0,
+  cost_paise INTEGER NOT NULL DEFAULT 0,
+  updated_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS stock_ledger (
+  id TEXT PRIMARY KEY,
+  product_id TEXT NOT NULL REFERENCES products(id),
+  delta_qty REAL NOT NULL,
+  kind TEXT NOT NULL CHECK (kind IN ('purchase','sale','return','adjustment','wastage')),
+  ref_id TEXT,
+  created_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS customers (
+  id TEXT PRIMARY KEY,
+  name TEXT NOT NULL,
+  phone TEXT NOT NULL,
+  credit_balance_paise INTEGER NOT NULL DEFAULT 0,
+  updated_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS khata_ledger (
+  id TEXT PRIMARY KEY,
+  customer_id TEXT NOT NULL REFERENCES customers(id),
+  amount_paise INTEGER NOT NULL,
+  kind TEXT NOT NULL CHECK (kind IN ('charge','payment')),
+  note TEXT NOT NULL,
+  created_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS invoices (
+  id TEXT PRIMARY KEY,
+  subtotal_paise INTEGER NOT NULL,
+  gst_paise INTEGER NOT NULL,
+  cgst_paise INTEGER NOT NULL,
+  sgst_paise INTEGER NOT NULL,
+  total_paise INTEGER NOT NULL,
+  round_off_paise INTEGER NOT NULL,
+  discount_paise INTEGER NOT NULL,
+  payment_mode TEXT NOT NULL,
+  customer_id TEXT REFERENCES customers(id),
+  created_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS invoice_items (
+  id TEXT PRIMARY KEY,
+  invoice_id TEXT NOT NULL REFERENCES invoices(id),
+  product_id TEXT NOT NULL REFERENCES products(id),
+  qty REAL NOT NULL,
+  unit_price_paise INTEGER NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS cart_items (
+  product_id TEXT PRIMARY KEY REFERENCES products(id),
+  qty REAL NOT NULL,
+  unit_price_paise INTEGER NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS held_bills (
+  id TEXT PRIMARY KEY,
+  label TEXT NOT NULL,
+  items_json TEXT NOT NULL,
+  customer_id TEXT REFERENCES customers(id),
+  created_at TEXT NOT NULL
+);
```

### `apps/pos/src-tauri/src/lib.rs` vs `c10ec8f3`
```diff
diff --git a/apps/pos/src-tauri/src/lib.rs b/apps/pos/src-tauri/src/lib.rs
index a650cf5fe5..ea24572e58 100644
--- a/apps/pos/src-tauri/src/lib.rs
+++ b/apps/pos/src-tauri/src/lib.rs
@@ -1,16 +1,3449 @@
+use serde::{Deserialize, Serialize};
+use sqlx::sqlite::{SqliteConnectOptions, SqliteJournalMode};
+use sqlx::{Connection, FromRow, SqlitePool};
+use std::path::{Path, PathBuf};
+use std::str::FromStr;
+use std::time::{SystemTime, UNIX_EPOCH};
+use tauri::Manager;
+use uuid::Uuid;
+
+pub const MAX_HELD_BILLS: i64 = 3;
+pub const MAX_CART_ITEMS: i64 = 200;
+pub const MAX_PRODUCTS: i64 = 10000;
+pub const MAX_MIGRATION_VERSION: i64 = 1;
+pub const GST_RATES_BPS: [i64; 5] = [0, 500, 1200, 1800, 2800];
+const DEVICE_ID: &str = "local-device";
+
+pub struct DbState {
+    pub pool: SqlitePool,
+    pub db_path: PathBuf,
+}
+
+// ---------- IPC types ----------
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub enum PosApiErrorCode {
+    InvalidQty,
+    InvalidAmount,
+    InvalidGstRate,
+    InvalidPaymentMode,
+    NotFound,
+    EmptyCart,
+    CustomerRequired,
+    MaxCartItems,
+    MaxHeldBills,
+    MaxProducts,
+    NotImplemented,
+}
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct PosApiError {
+    pub code: PosApiErrorCode,
+    pub message: String,
+}
+
+#[derive(Debug, Serialize)]
+#[serde(rename_all = "camelCase")]
+pub struct PosResult<T> {
+    pub ok: bool,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub value: Option<T>,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub error: Option<PosApiError>,
+}
+
+impl<T> PosResult<T> {
+    fn ok(value: T) -> Self {
+        Self {
+            ok: true,
+            value: Some(value),
+            error: None,
+        }
+    }
+    fn err(code: PosApiErrorCode, message: impl Into<String>) -> Self {
+        Self {
+            ok: false,
+            value: None,
+            error: Some(PosApiError {
+                code,
+                message: message.into(),
+            }),
+        }
+    }
+}
+
+#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub enum Unit {
+    Pcs,
+    Kg,
+    G,
+    Ltr,
+}
+
+impl Unit {
+    fn as_str(&self) -> &'static str {
+        match self {
+            Unit::Pcs => "pcs",
+            Unit::Kg => "kg",
+            Unit::G => "g",
+            Unit::Ltr => "ltr",
+        }
+    }
+    fn from_db(s: &str) -> Self {
+        match s {
+            "kg" => Unit::Kg,
+            "g" => Unit::G,
+            "ltr" => Unit::Ltr,
+            _ => Unit::Pcs,
+        }
+    }
+}
+
+#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub enum PaymentMode {
+    Cash,
+    Upi,
+    CreditKhata,
+}
+
+impl PaymentMode {
+    fn as_str(&self) -> &'static str {
+        match self {
+            PaymentMode::Cash => "cash",
+            PaymentMode::Upi => "upi",
+            PaymentMode::CreditKhata => "credit_khata",
+        }
+    }
+}
+
+fn parse_payment_mode(s: &str) -> Result<PaymentMode, PosApiError> {
+    match s {
+        "cash" => Ok(PaymentMode::Cash),
+        "upi" => Ok(PaymentMode::Upi),
+        "credit_khata" => Ok(PaymentMode::CreditKhata),
+        _ => Err(PosApiError {
+            code: PosApiErrorCode::InvalidPaymentMode,
+            message: "Invalid payment mode".to_string(),
+        }),
+    }
+}
+
+#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub enum KhataKind {
+    Charge,
+    Payment,
+}
+
+impl KhataKind {
+    fn as_str(&self) -> &'static str {
+        match self {
+            KhataKind::Charge => "charge",
+            KhataKind::Payment => "payment",
+        }
+    }
+    fn from_db(s: &str) -> Self {
+        if s == "payment" {
+            KhataKind::Payment
+        } else {
+            KhataKind::Charge
+        }
+    }
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct Product {
+    pub id: String,
+    pub name: String,
+    pub sku: String,
+    pub unit: Unit,
+    pub unit_price_paise: i64,
+    pub mrp_paise: i64,
+    pub gst_rate_bps: i64,
+    pub stock_qty: f64,
+    pub low_threshold: f64,
+    pub cost_paise: i64,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct NewProduct {
+    pub name: String,
+    pub sku: String,
+    pub unit: Unit,
+    pub unit_price_paise: i64,
+    pub mrp_paise: i64,
+    pub gst_rate_bps: i64,
+    pub stock_qty: f64,
+    pub low_threshold: f64,
+    pub cost_paise: i64,
+}
+
+#[derive(Debug, Clone, Default, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct ProductPatch {
+    pub name: Option<String>,
+    pub sku: Option<String>,
+    pub unit: Option<Unit>,
+    pub unit_price_paise: Option<i64>,
+    pub mrp_paise: Option<i64>,
+    pub gst_rate_bps: Option<i64>,
+    pub stock_qty: Option<f64>,
+    pub low_threshold: Option<f64>,
+    pub cost_paise: Option<i64>,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct CartItem {
+    pub product_id: String,
+    pub qty: f64,
+    pub unit_price_paise: i64,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct HeldBill {
+    pub id: String,
+    pub label: String,
+    pub items: Vec<CartItem>,
+    pub created_at: String,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub customer_id: Option<String>,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct Customer {
+    pub id: String,
+    pub name: String,
+    pub phone: String,
+    pub credit_balance_paise: i64,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct KhataEntry {
+    pub id: String,
+    pub customer_id: String,
+    pub amount_paise: i64,
+    pub kind: KhataKind,
+    pub note: String,
+    pub created_at: String,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct Invoice {
+    pub id: String,
+    pub items: Vec<CartItem>,
+    pub subtotal_paise: i64,
+    pub gst_paise: i64,
+    pub cgst_paise: i64,
+    pub sgst_paise: i64,
+    pub total_paise: i64,
+    pub round_off_paise: i64,
+    pub discount_paise: i64,
+    pub payment_mode: PaymentMode,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub customer_id: Option<String>,
+    pub created_at: String,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct CheckoutInput {
+    pub payment_mode: String,
+    #[serde(default)]
+    pub discount_paise: Option<i64>,
+    #[serde(default)]
+    pub round_off_paise: Option<i64>,
+    #[serde(default)]
+    pub customer_id: Option<String>,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct StockInsight {
+    pub product_id: String,
+    pub revenue_paise: i64,
+    pub gross_margin_paise: i64,
+    pub days_left: Option<f64>,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub last_sold_at: Option<String>,
+}
+
+// ---------- DB rows ----------
+
+#[derive(Debug, FromRow)]
+struct ProductRow {
+    id: String,
+    name: String,
+    sku: String,
+    unit: String,
+    unit_price_paise: i64,
+    mrp_paise: i64,
+    gst_rate_bps: i64,
+    stock_qty: f64,
+    low_threshold: f64,
+    cost_paise: i64,
+}
+
+impl From<ProductRow> for Product {
+    fn from(r: ProductRow) -> Self {
+        Self {
+            id: r.id,
+            name: r.name,
+            sku: r.sku,
+            unit: Unit::from_db(&r.unit),
+            unit_price_paise: r.unit_price_paise,
+            mrp_paise: r.mrp_paise,
+            gst_rate_bps: r.gst_rate_bps,
+            stock_qty: r.stock_qty,
+            low_threshold: r.low_threshold,
+            cost_paise: r.cost_paise,
+        }
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct CustomerRow {
+    id: String,
+    name: String,
+    phone: String,
+    credit_balance_paise: i64,
+}
+
+impl From<CustomerRow> for Customer {
+    fn from(r: CustomerRow) -> Self {
+        Self {
+            id: r.id,
+            name: r.name,
+            phone: r.phone,
+            credit_balance_paise: r.credit_balance_paise,
+        }
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct KhataRow {
+    id: String,
+    customer_id: String,
+    amount_paise: i64,
+    kind: String,
+    note: String,
+    created_at: String,
+}
+
+impl From<KhataRow> for KhataEntry {
+    fn from(r: KhataRow) -> Self {
+        Self {
+            id: r.id,
+            customer_id: r.customer_id,
+            amount_paise: r.amount_paise,
+            kind: KhataKind::from_db(&r.kind),
+            note: r.note,
+            created_at: r.created_at,
+        }
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct CartRow {
+    product_id: String,
+    qty: f64,
+    unit_price_paise: i64,
+}
+
+impl From<CartRow> for CartItem {
+    fn from(r: CartRow) -> Self {
+        Self {
+            product_id: r.product_id,
+            qty: r.qty,
+            unit_price_paise: r.unit_price_paise,
+        }
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct HeldRow {
+    id: String,
+    label: String,
+    items_json: String,
+    customer_id: Option<String>,
+    created_at: String,
+}
+
+fn held_from_row(r: HeldRow) -> Result<HeldBill, PosApiError> {
+    let items: Vec<CartItem> = serde_json::from_str(&r.items_json).map_err(|e| {
+        err_code(
+            PosApiErrorCode::InvalidAmount,
+            &format!("corrupt held bill items_json: {e}"),
+        )
+    })?;
+    Ok(HeldBill {
+        id: r.id,
+        label: r.label,
+        items,
+        customer_id: r.customer_id,
+        created_at: r.created_at,
+    })
+}
+
+// ---------- helpers ----------
+
+fn now_secs() -> i64 {
+    SystemTime::now()
+        .duration_since(UNIX_EPOCH)
+        .map(|d| d.as_secs() as i64)
+        .unwrap_or(0)
+}
+
+fn format_iso(secs: i64) -> String {
+    let days = secs.div_euclid(86_400);
+    let sod = secs.rem_euclid(86_400);
+    // civil_from_days (Howard Hinnant)
+    let z = days + 719_468;
+    let era = if z >= 0 { z } else { z - 146_096 } / 146_097;
+    let doe = z - era * 146_097;
+    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
+    let mut y = yoe + era * 400;
+    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
+    let mp = (5 * doy + 2) / 153;
+    let d = doy - (153 * mp + 2) / 5 + 1;
+    let m = if mp < 10 { mp + 3 } else { mp - 9 };
+    if m <= 2 {
+        y += 1;
+    }
+    format!(
+        "{:04}-{:02}-{:02}T{:02}:{:02}:{:02}Z",
+        y,
+        m,
+        d,
+        sod / 3600,
+        (sod % 3600) / 60,
+        sod % 60
+    )
+}
+
+fn now_iso() -> String {
+    format_iso(now_secs())
+}
+fn new_id() -> String {
+    Uuid::new_v4().to_string()
+}
+
+fn serialize_held_items<T: Serialize + ?Sized>(items: &T) -> Result<String, PosApiError> {
+    serde_json::to_string(items).map_err(|e| {
+        err_code(
+            PosApiErrorCode::InvalidAmount,
+            &format!("failed to serialize held bill items: {e}"),
+        )
+    })
+}
+
+fn line_gross_paise(unit_price_paise: i64, qty: f64) -> Result<i64, PosApiError> {
+    use rust_decimal::prelude::ToPrimitive;
+    let Some(qty_dec) = rust_decimal::Decimal::from_f64_retain(qty) else {
+        return Err(err_code(
+            PosApiErrorCode::InvalidQty,
+            "qty is not representable as a decimal",
+        ));
+    };
+    let d = rust_decimal::Decimal::from(unit_price_paise)
+        .checked_mul(qty_dec)
+        .ok_or_else(|| {
+            err_code(
+                PosApiErrorCode::InvalidAmount,
+                "line gross exceeds representable paise",
+            )
+        })?;
+    // AwayFromZero matches JS Math.round for positive values (2.5 -> 3),
+    // unlike banker's rounding (2.5 -> 2).
+    d.round_dp_with_strategy(0, rust_decimal::RoundingStrategy::AwayFromZero)
+        .to_i64()
+        .ok_or_else(|| {
+            err_code(
+                PosApiErrorCode::InvalidAmount,
+                "line gross exceeds representable paise",
+            )
+        })
+}
+
+fn line_gst_paise(gross_paise: i64, gst_rate_bps: i64) -> i64 {
+    // Math.round(gross * bps / (10000 + bps)), exact integer arithmetic (gross >= 0).
+    let n = gross_paise as i128 * gst_rate_bps as i128;
+    let denom = (10_000 + gst_rate_bps) as i128;
+    ((n + denom / 2) / denom) as i64
+}
+
+fn err_code(code: PosApiErrorCode, message: &str) -> PosApiError {
+    PosApiError {
+        code,
+        message: message.to_string(),
+    }
+}
+
+fn validate_qty(qty: f64, unit: Unit) -> Option<PosApiError> {
+    if !qty.is_finite() || qty <= 0.0 {
+        return Some(err_code(
+            PosApiErrorCode::InvalidQty,
+            "Qty must be finite and greater than 0",
+        ));
+    }
+    if unit == Unit::Pcs && qty.fract() != 0.0 {
+        return Some(err_code(
+            PosApiErrorCode::InvalidQty,
+            "Qty must be an integer for pcs items",
+        ));
+    }
+    None
+}
+
+fn validate_paise_field(name: &str, val: i64) -> Option<PosApiError> {
+    if val < 0 {
+        return Some(err_code(
+            PosApiErrorCode::InvalidAmount,
+            &format!("{name} must not be negative"),
+        ));
+    }
+    None
+}
+
+fn validate_product_fields(
+    unit: Unit,
+    unit_price: i64,
+    mrp: i64,
+    cost: i64,
+    gst: i64,
+    stock: f64,
+    low: f64,
+) -> Option<PosApiError> {
+    if let Some(e) = validate_paise_field("unitPricePaise", unit_price) {
+        return Some(e);
+    }
+    if let Some(e) = validate_paise_field("mrpPaise", mrp) {
+        return Some(e);
+    }
+    if let Some(e) = validate_paise_field("costPaise", cost) {
+        return Some(e);
+    }
+    if !GST_RATES_BPS.contains(&gst) {
+        return Some(err_code(
+            PosApiErrorCode::InvalidGstRate,
+            "GST rate must be one of 0, 500, 1200, 1800, 2800 bps",
+        ));
+    }
+    if unit_price > mrp {
+        return Some(err_code(
+            PosApiErrorCode::InvalidAmount,
+            "unitPricePaise must be <= mrpPaise",
+        ));
+    }
+    if !stock.is_finite() || stock < 0.0 || (unit == Unit::Pcs && stock.fract() != 0.0) {
+        return Some(err_code(
+            PosApiErrorCode::InvalidQty,
+            "stockQty must be finite, >= 0, and integer for pcs",
+        ));
+    }
+    if !low.is_finite() || low < 0.0 {
+        return Some(err_code(
+            PosApiErrorCode::InvalidQty,
+            "lowThreshold must be finite and >= 0",
+        ));
+    }
+    None
+}
+
+fn db_err<T>(e: sqlx::Error) -> PosResult<T> {
+    PosResult::err(PosApiErrorCode::InvalidAmount, format!("db error: {e}"))
+}
+
+/// Checkout-tx error mapping: FK violations (missing product/customer/invoice
+/// referenced inside the tx) surface as typed `not_found`; anything else is a
+/// typed db error — never a panic, never a raw SQLite error string leak beyond
+/// the db_err message.
+fn tx_err<T>(e: sqlx::Error) -> PosResult<T> {
+    let fk = matches!(&e, sqlx::Error::Database(db) if db.is_foreign_key_violation());
+    if fk {
+        PosResult::err(PosApiErrorCode::NotFound, "Referenced entity not found")
+    } else {
+        db_err(e)
+    }
+}
+
+fn from_err<T>(e: PosApiError) -> PosResult<T> {
+    PosResult {
+        ok: false,
+        value: None,
+        error: Some(e),
+    }
+}
+
+async fn fetch_product_row<'e, E>(exec: E, id: &str) -> Result<Option<ProductRow>, sqlx::Error>
+where
+    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
+{
+    sqlx::query_as::<_, ProductRow>("SELECT * FROM products WHERE id = ?")
+        .bind(id)
+        .fetch_optional(exec)
+        .await
+}
+
+async fn fetch_cart<'e, E>(exec: E) -> Result<Vec<CartItem>, sqlx::Error>
+where
+    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
+{
+    let rows = sqlx::query_as::<_, CartRow>(
+        "SELECT product_id, qty, unit_price_paise FROM cart_items ORDER BY rowid",
+    )
+    .fetch_all(exec)
+    .await?;
+    Ok(rows.into_iter().map(CartItem::from).collect())
+}
+
+async fn insert_ledger<'e, E>(
+    exec: E,
+    product_id: &str,
+    delta: f64,
+    kind: &str,
+    ref_id: Option<&str>,
+) -> Result<(), sqlx::Error>
+where
+    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
+{
+    sqlx::query("INSERT INTO stock_ledger (id, product_id, delta_qty, kind, ref_id, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?)")
+        .bind(new_id()).bind(product_id).bind(delta).bind(kind).bind(ref_id).bind(now_iso()).bind(DEVICE_ID)
+        .execute(exec).await?;
+    Ok(())
+}
+
+// ---------- init / migrations / backup ----------
+
+pub async fn init_db(db_path: &Path) -> Result<DbState, String> {
+    // B1: foreign_keys is configured via SqliteConnectOptions so it applies to
+    // EVERY pooled connection (a one-off PRAGMA would not). WAL is applied and
+    // asserted only for file-backed DBs: in-memory DBs report journal "memory"
+    // and cannot use WAL, so :memory: pools skip WAL entirely.
+    let path_str = db_path.to_string_lossy();
+    let is_memory =
+        path_str.is_empty() || path_str == ":memory:" || path_str.contains("mode=memory");
+    let mut opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", db_path.display()))
+        .map_err(|e| e.to_string())?
+        .create_if_missing(true)
+        .foreign_keys(true);
+    if !is_memory {
+        opts = opts.journal_mode(SqliteJournalMode::Wal);
+    }
+    let pool = if is_memory {
+        sqlx::pool::PoolOptions::<sqlx::Sqlite>::new()
+            .max_connections(1)
+            .connect_with(opts)
+            .await
+    } else {
+        SqlitePool::connect_with(opts).await
+    }
+    .map_err(|e| e.to_string())?;
+    run_migrations(&pool).await?;
+    let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
+        .fetch_one(&pool)
+        .await
+        .map_err(|e| e.to_string())?;
+    assert!(fk == 1, "foreign_keys pragma must be ON");
+    let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
+        .fetch_one(&pool)
+        .await
+        .map_err(|e| e.to_string())?;
+    if is_memory {
+        assert!(
+            jm.eq_ignore_ascii_case("memory"),
+            "in-memory journal_mode must be exactly memory, got {jm}"
+        );
+    } else {
+        assert!(
+            jm.eq_ignore_ascii_case("wal"),
+            "journal_mode must be WAL for file-backed DBs, got {jm}"
+        );
+    }
+    Ok(DbState {
+        pool,
+        db_path: db_path.to_path_buf(),
+    })
+}
+
+pub async fn run_migrations(pool: &SqlitePool) -> Result<(), String> {
+    sqlx::migrate!("./migrations")
+        .run(pool)
+        .await
+        .map_err(|e| e.to_string())?;
+    let version: Option<i64> = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
+        .fetch_one(pool)
+        .await
+        .map_err(|e| e.to_string())?;
+    let version = version.unwrap_or(0);
+    assert!(
+        version <= MAX_MIGRATION_VERSION,
+        "migration version {version} exceeds MAX_MIGRATION_VERSION"
+    );
+    Ok(())
+}
+
+pub async fn backup_database(state: &DbState, dest_path: &str) -> Result<(), PosApiError> {
+    if dest_path.trim().is_empty() || Path::new(dest_path) == state.db_path.as_path() {
+        return Err(err_code(
+            PosApiErrorCode::InvalidAmount,
+            "Invalid backup destination path",
+        ));
+    }
+    sqlx::query("VACUUM INTO ?")
+        .bind(dest_path)
+        .execute(&state.pool)
+        .await
+        .map_err(|e| {
+            err_code(
+                PosApiErrorCode::InvalidAmount,
+                &format!("backup failed: {e}"),
+            )
+        })?;
+    Ok(())
+}
+
+// ---------- core handlers (take &DbState; commands thin-wrap) ----------
+
+async fn product_list_core(state: &DbState) -> PosResult<Vec<Product>> {
+    match sqlx::query_as::<_, ProductRow>("SELECT * FROM products ORDER BY rowid")
+        .fetch_all(&state.pool)
+        .await
+    {
+        Ok(rows) => PosResult::ok(rows.into_iter().map(Product::from).collect()),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn product_add_core(state: &DbState, p: NewProduct) -> PosResult<Product> {
+    if let Some(e) = validate_product_fields(
+        p.unit,
+        p.unit_price_paise,
+        p.mrp_paise,
+        p.cost_paise,
+        p.gst_rate_bps,
+        p.stock_qty,
+        p.low_threshold,
+    ) {
+        return from_err(e);
+    }
+    let id = new_id();
+    let now = now_iso();
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let inserted = sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM products) < ?")
+        .bind(&id).bind(&p.name).bind(&p.sku).bind(p.unit.as_str()).bind(p.unit_price_paise).bind(p.mrp_paise)
+        .bind(p.gst_rate_bps).bind(p.stock_qty).bind(p.low_threshold).bind(p.cost_paise).bind(&now).bind(DEVICE_ID)
+        .bind(MAX_PRODUCTS)
+        .execute(&mut *tx).await;
+    match inserted {
+        Ok(result) if result.rows_affected() == 0 => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::MaxProducts, "Maximum products reached");
+        }
+        Ok(_) => {}
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    }
+    if p.stock_qty > 0.0 {
+        if let Err(e) = insert_ledger(&mut *tx, &id, p.stock_qty, "adjustment", None).await {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    match fetch_product_row(&state.pool, &id).await {
+        Ok(Some(row)) => PosResult::ok(Product::from(row)),
+        Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn product_update_core(
+    state: &DbState,
+    id: String,
+    patch: ProductPatch,
+) -> PosResult<Product> {
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let row = match fetch_product_row(&mut *tx, &id).await {
+        Ok(Some(r)) => r,
+        Ok(None) => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
+        }
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    };
+    let merged = Product {
+        id: row.id.clone(),
+        name: patch.name.unwrap_or(row.name.clone()),
+        sku: patch.sku.unwrap_or(row.sku.clone()),
+        unit: patch.unit.unwrap_or_else(|| Unit::from_db(&row.unit)),
+        unit_price_paise: patch.unit_price_paise.unwrap_or(row.unit_price_paise),
+        mrp_paise: patch.mrp_paise.unwrap_or(row.mrp_paise),
+        gst_rate_bps: patch.gst_rate_bps.unwrap_or(row.gst_rate_bps),
+        stock_qty: patch.stock_qty.unwrap_or(row.stock_qty),
+        low_threshold: patch.low_threshold.unwrap_or(row.low_threshold),
+        cost_paise: patch.cost_paise.unwrap_or(row.cost_paise),
+    };
+    if let Some(e) = validate_product_fields(
+        merged.unit,
+        merged.unit_price_paise,
+        merged.mrp_paise,
+        merged.cost_paise,
+        merged.gst_rate_bps,
+        merged.stock_qty,
+        merged.low_threshold,
+    ) {
+        let _ = tx.rollback().await;
+        return from_err(e);
+    }
+    let delta = merged.stock_qty - row.stock_qty;
+    if !delta.is_finite() {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::InvalidQty, "stock delta must be finite");
+    }
+    let res = sqlx::query("UPDATE products SET name=?, sku=?, unit=?, unit_price_paise=?, mrp_paise=?, gst_rate_bps=?, stock_qty=?, low_threshold=?, cost_paise=?, updated_at=? WHERE id=?")
+        .bind(&merged.name).bind(&merged.sku).bind(merged.unit.as_str()).bind(merged.unit_price_paise)
+        .bind(merged.mrp_paise).bind(merged.gst_rate_bps).bind(merged.stock_qty).bind(merged.low_threshold)
+        .bind(merged.cost_paise).bind(now_iso()).bind(&id)
+        .execute(&mut *tx).await;
+    if let Err(e) = res {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if delta != 0.0
+        && let Err(e) = insert_ledger(&mut *tx, &id, delta, "adjustment", None).await
+    {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    PosResult::ok(merged)
+}
+
+async fn product_get_core(state: &DbState, id: String) -> PosResult<Option<Product>> {
+    match fetch_product_row(&state.pool, &id).await {
+        Ok(Some(row)) => PosResult::ok(Some(Product::from(row))),
+        Ok(None) => PosResult::ok(None),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn stock_in_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Product> {
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let row = match fetch_product_row(&mut *tx, &product_id).await {
+        Ok(Some(r)) => r,
+        Ok(None) => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
+        }
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    };
+    if let Some(e) = validate_qty(qty, Unit::from_db(&row.unit)) {
+        let _ = tx.rollback().await;
+        return from_err(e);
+    }
+    let new_stock = row.stock_qty + qty;
+    if !new_stock.is_finite() {
+        let _ = tx.rollback().await;
+        return PosResult::err(
+            PosApiErrorCode::InvalidQty,
+            "Resulting stockQty must be finite",
+        );
+    }
+    if let Err(e) = insert_ledger(&mut *tx, &product_id, qty, "purchase", None).await {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    let res = sqlx::query("UPDATE products SET stock_qty = ?, updated_at = ? WHERE id = ?")
+        .bind(new_stock)
+        .bind(now_iso())
+        .bind(&product_id)
+        .execute(&mut *tx)
+        .await;
+    if let Err(e) = res {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    match fetch_product_row(&state.pool, &product_id).await {
+        Ok(Some(r)) => PosResult::ok(Product::from(r)),
+        Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn customer_list_core(state: &DbState) -> PosResult<Vec<Customer>> {
+    match sqlx::query_as::<_, CustomerRow>("SELECT * FROM customers ORDER BY rowid")
+        .fetch_all(&state.pool)
+        .await
+    {
+        Ok(rows) => PosResult::ok(rows.into_iter().map(Customer::from).collect()),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn payment_record_core(
+    state: &DbState,
+    customer_id: String,
+    amount_paise: i64,
+    note: Option<String>,
+) -> PosResult<KhataEntry> {
+    if amount_paise <= 0 {
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            "amountPaise must be greater than 0",
+        );
+    }
+    let exists: Option<i64> =
+        match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
+            .bind(&customer_id)
+            .fetch_one(&state.pool)
+            .await
+        {
+            Ok(c) => Some(c),
+            Err(e) => return db_err(e),
+        };
+    if exists.unwrap_or(0) == 0 {
+        return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
+    }
+    let entry = KhataEntry {
+        id: new_id(),
+        customer_id: customer_id.clone(),
+        amount_paise,
+        kind: KhataKind::Payment,
+        note: note.unwrap_or_default(),
+        created_at: now_iso(),
+    };
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let r1 = sqlx::query("UPDATE customers SET credit_balance_paise = credit_balance_paise - ?, updated_at = ? WHERE id = ?")
+        .bind(amount_paise).bind(now_iso()).bind(&customer_id).execute(&mut *tx).await;
+    if let Err(e) = r1 {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    let r2 = sqlx::query("INSERT INTO khata_ledger (id, customer_id, amount_paise, kind, note, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?)")
+        .bind(&entry.id).bind(&entry.customer_id).bind(entry.amount_paise).bind(entry.kind.as_str())
+        .bind(&entry.note).bind(&entry.created_at).bind(DEVICE_ID).execute(&mut *tx).await;
+    if let Err(e) = r2 {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    PosResult::ok(entry)
+}
+
+async fn khata_list_core(state: &DbState, customer_id: String) -> PosResult<Vec<KhataEntry>> {
+    let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
+        .bind(&customer_id)
+        .fetch_one(&state.pool)
+        .await
+    {
+        Ok(c) => c,
+        Err(e) => return db_err(e),
+    };
+    if count == 0 {
+        return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
+    }
+    match sqlx::query_as::<_, KhataRow>(
+        "SELECT * FROM khata_ledger WHERE customer_id = ? ORDER BY rowid",
+    )
+    .bind(&customer_id)
+    .fetch_all(&state.pool)
+    .await
+    {
+        Ok(rows) => PosResult::ok(rows.into_iter().map(KhataEntry::from).collect()),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_list_core(state: &DbState) -> PosResult<Vec<CartItem>> {
+    match fetch_cart(&state.pool).await {
+        Ok(items) => PosResult::ok(items),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_add_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Vec<CartItem>> {
+    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let row = match fetch_product_row(&mut *tx, &product_id).await {
+        Ok(Some(r)) => r,
+        Ok(None) => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
+        }
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    };
+    if let Some(e) = validate_qty(qty, Unit::from_db(&row.unit)) {
+        let _ = tx.rollback().await;
+        return from_err(e);
+    }
+    let existing_qty: Option<f64> =
+        match sqlx::query_scalar("SELECT qty FROM cart_items WHERE product_id = ?")
+            .bind(&product_id)
+            .fetch_optional(&mut *tx)
+            .await
+        {
+            Ok(q) => q,
+            Err(e) => {
+                let _ = tx.rollback().await;
+                return db_err(e);
+            }
+        };
+    let new_qty = match existing_qty {
+        Some(cur_qty) => {
+            let sum = cur_qty + qty;
+            if !sum.is_finite() {
+                let _ = tx.rollback().await;
+                return PosResult::err(
+                    PosApiErrorCode::InvalidQty,
+                    "Resulting cart qty must be finite",
+                );
+            }
+            sum
+        }
+        None => {
+            let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM cart_items")
+                .fetch_one(&mut *tx)
+                .await
+            {
+                Ok(c) => c,
+                Err(e) => {
+                    let _ = tx.rollback().await;
+                    return db_err(e);
+                }
+            };
+            if count >= MAX_CART_ITEMS {
+                let _ = tx.rollback().await;
+                return PosResult::err(
+                    PosApiErrorCode::MaxCartItems,
+                    "Cart is full (max 200 distinct lines)",
+                );
+            }
+            qty
+        }
+    };
+    let res = sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise) VALUES (?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise")
+        .bind(&product_id).bind(new_qty).bind(row.unit_price_paise).execute(&mut *tx).await;
+    if let Err(e) = res {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    match fetch_cart(&state.pool).await {
+        Ok(items) => PosResult::ok(items),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_update_core(
+    state: &DbState,
+    product_id: String,
+    qty: f64,
+) -> PosResult<Vec<CartItem>> {
+    let row = match fetch_product_row(&state.pool, &product_id).await {
+        Ok(Some(r)) => r,
+        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
+        Err(e) => return db_err(e),
+    };
+    if let Some(e) = validate_qty(qty, Unit::from_db(&row.unit)) {
+        return from_err(e);
+    }
+    let res =
+        sqlx::query("UPDATE cart_items SET qty = ?, unit_price_paise = ? WHERE product_id = ?")
+            .bind(qty)
+            .bind(row.unit_price_paise)
+            .bind(&product_id)
+            .execute(&state.pool)
+            .await;
+    match res {
+        Ok(r) if r.rows_affected() == 0 => {
+            PosResult::err(PosApiErrorCode::NotFound, "Cart item not found")
+        }
+        Ok(_) => match fetch_cart(&state.pool).await {
+            Ok(items) => PosResult::ok(items),
+            Err(e) => db_err(e),
+        },
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_remove_core(state: &DbState, product_id: String) -> PosResult<Vec<CartItem>> {
+    match sqlx::query("DELETE FROM cart_items WHERE product_id = ?")
+        .bind(&product_id)
+        .execute(&state.pool)
+        .await
+    {
+        Ok(r) if r.rows_affected() == 0 => {
+            PosResult::err(PosApiErrorCode::NotFound, "Cart item not found")
+        }
+        Ok(_) => match fetch_cart(&state.pool).await {
+            Ok(items) => PosResult::ok(items),
+            Err(e) => db_err(e),
+        },
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_clear_core(state: &DbState) -> PosResult<()> {
+    match sqlx::query("DELETE FROM cart_items")
+        .execute(&state.pool)
+        .await
+    {
+        Ok(_) => PosResult::ok(()),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn held_bill_list_core(state: &DbState) -> PosResult<Vec<HeldBill>> {
+    match sqlx::query_as::<_, HeldRow>("SELECT * FROM held_bills ORDER BY rowid")
+        .fetch_all(&state.pool)
+        .await
+    {
+        Ok(rows) => {
+            let mut bills = Vec::with_capacity(rows.len());
+            for r in rows {
+                match held_from_row(r) {
+                    Ok(b) => bills.push(b),
+                    Err(e) => return from_err(e),
+                }
+            }
+            PosResult::ok(bills)
+        }
+        Err(e) => db_err(e),
+    }
+}
+
+async fn held_bill_hold_core(
+    state: &DbState,
+    label: String,
+    customer_id: Option<String>,
+) -> PosResult<HeldBill> {
+    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let cart = match fetch_cart(&mut *tx).await {
+        Ok(c) => c,
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    };
+    if cart.is_empty() {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::EmptyCart, "Cannot hold an empty cart");
+    }
+    if let Some(cid) = &customer_id {
+        let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
+            .bind(cid)
+            .fetch_one(&mut *tx)
+            .await
+        {
+            Ok(c) => c,
+            Err(e) => {
+                let _ = tx.rollback().await;
+                return db_err(e);
+            }
+        };
+        if count == 0 {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
+        }
+    }
+    if cart.iter().any(|item| !item.qty.is_finite()) {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::InvalidQty, "Cart item qty must be finite");
+    }
+    let bill = HeldBill {
+        id: new_id(),
+        label: if label.is_empty() {
+            "Held bill".to_string()
+        } else {
+            label
+        },
+        items: cart,
+        created_at: now_iso(),
+        customer_id,
+    };
+    let items_json = match serialize_held_items(&bill.items) {
+        Ok(j) => j,
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return from_err(e);
+        }
+    };
+    let r = sqlx::query("INSERT INTO held_bills (id, label, items_json, customer_id, created_at) SELECT ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM held_bills) < ?")
+        .bind(&bill.id).bind(&bill.label).bind(&items_json).bind(&bill.customer_id).bind(&bill.created_at).bind(MAX_HELD_BILLS)
+        .execute(&mut *tx).await;
+    match r {
+        Ok(result) if result.rows_affected() == 0 => {
+            let _ = tx.rollback().await;
+            return PosResult::err(
+                PosApiErrorCode::MaxHeldBills,
+                "Maximum held bills reached (3)",
+            );
+        }
+        Ok(_) => {}
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    }
+    let r = sqlx::query("DELETE FROM cart_items")
+        .execute(&mut *tx)
+        .await;
+    if let Err(e) = r {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    PosResult::ok(bill)
+}
+
+async fn held_bill_recall_core(state: &DbState, id: String) -> PosResult<HeldBill> {
+    let row = match sqlx::query_as::<_, HeldRow>("SELECT * FROM held_bills WHERE id = ?")
+        .bind(&id)
+        .fetch_optional(&state.pool)
+        .await
+    {
+        Ok(r) => r,
+        Err(e) => return db_err(e),
+    };
+    let Some(row) = row else {
+        return PosResult::err(PosApiErrorCode::NotFound, "Held bill not found");
+    };
+    let bill = match held_from_row(row) {
+        Ok(b) => b,
+        Err(e) => return from_err(e),
+    };
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    if let Err(e) = sqlx::query("DELETE FROM cart_items")
+        .execute(&mut *tx)
+        .await
+    {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    for item in &bill.items {
+        let r = sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise) VALUES (?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise")
+            .bind(&item.product_id).bind(item.qty).bind(item.unit_price_paise).execute(&mut *tx).await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    }
+    if let Err(e) = sqlx::query("DELETE FROM held_bills WHERE id = ?")
+        .bind(&id)
+        .execute(&mut *tx)
+        .await
+    {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    PosResult::ok(bill)
+}
+
+async fn held_bill_delete_core(state: &DbState, id: String) -> PosResult<()> {
+    match sqlx::query("DELETE FROM held_bills WHERE id = ?")
+        .bind(&id)
+        .execute(&state.pool)
+        .await
+    {
+        Ok(r) if r.rows_affected() == 0 => {
+            PosResult::err(PosApiErrorCode::NotFound, "Held bill not found")
+        }
+        Ok(_) => PosResult::ok(()),
+        Err(e) => db_err(e),
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct CheckoutLine {
+    product_id: String,
+    qty: f64,
+    unit_price_paise: i64,
+    gst_rate_bps: Option<i64>,
+}
+
+async fn checkout_core(state: &DbState, input: CheckoutInput) -> PosResult<Invoice> {
+    let discount_paise = input.discount_paise.unwrap_or(0);
+    let round_off_paise = input.round_off_paise.unwrap_or(0);
+    if discount_paise < 0 {
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            "discountPaise must not be negative",
+        );
+    }
+    let payment_mode = match parse_payment_mode(&input.payment_mode) {
+        Ok(m) => m,
+        Err(e) => return from_err(e),
+    };
+    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
+        Ok(t) => t,
+        Err(e) => return tx_err(e),
+    };
+    let lines = match sqlx::query_as::<_, CheckoutLine>(
+        "SELECT c.product_id AS product_id, c.qty AS qty, c.unit_price_paise AS unit_price_paise, p.gst_rate_bps AS gst_rate_bps FROM cart_items c LEFT JOIN products p ON p.id = c.product_id ORDER BY c.rowid",
+    ).fetch_all(&mut *tx).await {
+        Ok(l) => l,
+        Err(e) => { let _ = tx.rollback().await; return tx_err(e); }
+    };
+    if lines.is_empty() {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::EmptyCart, "Cart is empty");
+    }
+    // LEFT JOIN seam: a cart line whose product was deleted mid-flight has NULL
+    // gst_rate_bps -> typed not_found with rollback (cart preserved, no invoice).
+    if lines.iter().any(|l| l.gst_rate_bps.is_none()) {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
+    }
+    // Pre-check customer_id existence whenever provided, regardless of payment mode,
+    // so an unknown customer never reaches the invoices FK constraint.
+    if let Some(cid) = &input.customer_id {
+        let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
+            .bind(cid)
+            .fetch_one(&mut *tx)
+            .await
+        {
+            Ok(c) => c,
+            Err(e) => {
+                let _ = tx.rollback().await;
+                return tx_err(e);
+            }
+        };
+        if count == 0 {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
+        }
+    }
+    if payment_mode == PaymentMode::CreditKhata {
+        let Some(_cid) = &input.customer_id else {
+            let _ = tx.rollback().await;
+            return PosResult::err(
+                PosApiErrorCode::CustomerRequired,
+                "Customer is required for credit_khata",
+            );
+        };
+    }
+    let mut subtotal_paise: i64 = 0;
+    let mut gst_paise: i64 = 0;
+    for line in &lines {
+        let bps = line.gst_rate_bps.unwrap_or(0);
+        if !GST_RATES_BPS.contains(&bps) {
+            let _ = tx.rollback().await;
+            return PosResult::err(
+                PosApiErrorCode::InvalidGstRate,
+                "GST rate must be one of 0, 500, 1200, 1800, 2800 bps",
+            );
+        }
+        let gross = match line_gross_paise(line.unit_price_paise, line.qty) {
+            Ok(g) => g,
+            Err(e) => {
+                let _ = tx.rollback().await;
+                return from_err(e);
+            }
+        };
+        assert!(gross >= 0, "lineGrossPaise >= 0 invariant");
+        let Some(new_subtotal) = subtotal_paise.checked_add(gross) else {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "subtotal paise overflow");
+        };
+        subtotal_paise = new_subtotal;
+        let Some(new_gst) = gst_paise.checked_add(line_gst_paise(gross, bps)) else {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "gst paise overflow");
+        };
+        gst_paise = new_gst;
+    }
+    let cgst_paise = gst_paise.div_euclid(2);
+    let sgst_paise = gst_paise - cgst_paise;
+    let total_paise = match subtotal_paise
+        .checked_sub(discount_paise)
+        .and_then(|v| v.checked_add(round_off_paise))
+    {
+        Some(v) => v.max(0),
+        None => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "total paise overflow");
+        }
+    };
+    assert!(cgst_paise + sgst_paise == gst_paise, "cgst+sgst invariant");
+    assert!(total_paise >= 0, "totalPaise >= 0 invariant");
+
+    let invoice_id = new_id();
+    let created_at = now_iso();
+    let r = sqlx::query("INSERT INTO invoices (id, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
+        .bind(&invoice_id).bind(subtotal_paise).bind(gst_paise).bind(cgst_paise).bind(sgst_paise)
+        .bind(total_paise).bind(round_off_paise).bind(discount_paise).bind(payment_mode.as_str())
+        .bind(&input.customer_id).bind(&created_at).bind(DEVICE_ID).execute(&mut *tx).await;
+    if let Err(e) = r {
+        let _ = tx.rollback().await;
+        return tx_err(e);
+    }
+    for line in &lines {
+        let r = sqlx::query("INSERT INTO invoice_items (id, invoice_id, product_id, qty, unit_price_paise) VALUES (?, ?, ?, ?, ?)")
+            .bind(new_id()).bind(&invoice_id).bind(&line.product_id).bind(line.qty).bind(line.unit_price_paise)
+            .execute(&mut *tx).await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+        if let Err(e) = insert_ledger(
+            &mut *tx,
+            &line.product_id,
+            -line.qty,
+            "sale",
+            Some(&invoice_id),
+        )
+        .await
+        {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+        let r = sqlx::query(
+            "UPDATE products SET stock_qty = stock_qty - ?, updated_at = ? WHERE id = ?",
+        )
+        .bind(line.qty)
+        .bind(&created_at)
+        .bind(&line.product_id)
+        .execute(&mut *tx)
+        .await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+    }
+    if payment_mode == PaymentMode::CreditKhata {
+        let cid = input.customer_id.clone().unwrap_or_default();
+        let r = sqlx::query("INSERT INTO khata_ledger (id, customer_id, amount_paise, kind, note, created_at, device_id) VALUES (?, ?, ?, 'charge', ?, ?, ?)")
+            .bind(new_id()).bind(&cid).bind(total_paise).bind(format!("Invoice {invoice_id}")).bind(&created_at).bind(DEVICE_ID)
+            .execute(&mut *tx).await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+        let r = sqlx::query("UPDATE customers SET credit_balance_paise = credit_balance_paise + ?, updated_at = ? WHERE id = ?")
+            .bind(total_paise).bind(&created_at).bind(&cid).execute(&mut *tx).await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+    }
+    if let Err(e) = sqlx::query("DELETE FROM cart_items")
+        .execute(&mut *tx)
+        .await
+    {
+        let _ = tx.rollback().await;
+        return tx_err(e);
+    }
+    // Pre-commit seam asserts: still inside the transaction, and the invoice
+    // written above is visible in this transaction before commit.
+    assert!(
+        tx.is_in_transaction(),
+        "checkout tx must be in transaction before commit"
+    );
+    let in_tx_count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM invoices WHERE id = ?")
+        .bind(&invoice_id)
+        .fetch_one(&mut *tx)
+        .await
+    {
+        Ok(count) => count,
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+    };
+    assert!(
+        in_tx_count == 1,
+        "checkout tx must contain the new invoice before commit"
+    );
+    if let Err(e) = tx.commit().await {
+        return tx_err(e);
+    }
+    let items: Vec<CartItem> = lines
+        .iter()
+        .map(|l| CartItem {
+            product_id: l.product_id.clone(),
+            qty: l.qty,
+            unit_price_paise: l.unit_price_paise,
+        })
+        .collect();
+    PosResult::ok(Invoice {
+        id: invoice_id,
+        items,
+        subtotal_paise,
+        gst_paise,
+        cgst_paise,
+        sgst_paise,
+        total_paise,
+        round_off_paise,
+        discount_paise,
+        payment_mode,
+        customer_id: input.customer_id.clone(),
+        created_at,
+    })
+}
+
+#[derive(Debug, FromRow)]
+struct InsightLineRow {
+    product_id: String,
+    stock_qty: f64,
+    cost_paise: i64,
+    item_qty: Option<f64>,
+    item_unit_price_paise: Option<i64>,
+    sold_at: Option<String>,
+}
+
+struct InsightAcc {
+    product_id: String,
+    stock_qty: f64,
+    revenue_paise: i64,
+    cost_paise_total: i64,
+    qty30: f64,
+    last_sold_at: Option<String>,
+}
+
+async fn insights_list_core(state: &DbState) -> PosResult<Vec<StockInsight>> {
+    let cutoff = format_iso(now_secs() - 30 * 86_400);
+    let rows = match sqlx::query_as::<_, InsightLineRow>(
+        "SELECT p.id AS product_id, p.stock_qty AS stock_qty, p.cost_paise AS cost_paise, \
+         ii.qty AS item_qty, ii.unit_price_paise AS item_unit_price_paise, inv.created_at AS sold_at \
+         FROM products p \
+         LEFT JOIN invoice_items ii ON ii.product_id = p.id \
+         LEFT JOIN invoices inv ON inv.id = ii.invoice_id \
+         ORDER BY p.rowid, ii.rowid",
+    )
+    .fetch_all(&state.pool)
+    .await
+    {
+        Ok(rows) => rows,
+        Err(e) => return db_err(e),
+    };
+
+    let mut accs: Vec<InsightAcc> = Vec::new();
+    for r in rows {
+        let acc = match accs.last_mut() {
+            Some(last) if last.product_id == r.product_id => last,
+            _ => {
+                accs.push(InsightAcc {
+                    product_id: r.product_id,
+                    stock_qty: r.stock_qty,
+                    revenue_paise: 0,
+                    cost_paise_total: 0,
+                    qty30: 0.0,
+                    last_sold_at: None,
+                });
+                accs.last_mut().expect("pushed insight accumulator")
+            }
+        };
+        if let (Some(qty), Some(unit_price_paise)) = (r.item_qty, r.item_unit_price_paise) {
+            let line_rev = match line_gross_paise(unit_price_paise, qty) {
+                Ok(v) => v,
+                Err(e) => return from_err(e),
+            };
+            let Some(new_rev) = acc.revenue_paise.checked_add(line_rev) else {
+                return PosResult::err(
+                    PosApiErrorCode::InvalidAmount,
+                    "insight revenue paise overflow",
+                );
+            };
+            acc.revenue_paise = new_rev;
+
+            let line_cost = match line_gross_paise(r.cost_paise, qty) {
+                Ok(v) => v,
+                Err(e) => return from_err(e),
+            };
+            let Some(new_cost) = acc.cost_paise_total.checked_add(line_cost) else {
+                return PosResult::err(
+                    PosApiErrorCode::InvalidAmount,
+                    "insight cost paise overflow",
+                );
+            };
+            acc.cost_paise_total = new_cost;
+
+            if r.sold_at.as_deref().is_some_and(|ts| ts >= cutoff.as_str()) {
+                acc.qty30 += qty;
+            }
+            if let Some(ts) = r.sold_at {
+                match &mut acc.last_sold_at {
+                    Some(prev) if ts > *prev => *prev = ts,
+                    None => acc.last_sold_at = Some(ts),
+                    _ => {}
+                }
+            }
+        }
+    }
+
+    let mut insights = Vec::with_capacity(accs.len());
+    for r in accs {
+        let Some(gross_margin_paise) = r.revenue_paise.checked_sub(r.cost_paise_total) else {
+            return PosResult::err(
+                PosApiErrorCode::InvalidAmount,
+                "insight gross margin paise overflow",
+            );
+        };
+        let velocity = r.qty30 / 30.0;
+        let days_left = if velocity == 0.0 {
+            None
+        } else if r.stock_qty <= 0.0 {
+            Some(0.0)
+        } else {
+            Some(r.stock_qty / velocity)
+        };
+        insights.push(StockInsight {
+            product_id: r.product_id,
+            revenue_paise: r.revenue_paise,
+            gross_margin_paise,
+            days_left,
+            last_sold_at: r.last_sold_at,
+        });
+    }
+    PosResult::ok(insights)
+}
+
+// ---------- thin #[tauri::command] wrappers ----------
+
+#[tauri::command]
+async fn product_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Product>>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_list_core(&state).await)
+}
+#[tauri::command]
+async fn product_add(app: tauri::AppHandle, p: NewProduct) -> Result<PosResult<Product>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_add_core(&state, p).await)
+}
+#[tauri::command]
+async fn product_update(
+    app: tauri::AppHandle,
+    id: String,
+    patch: ProductPatch,
+) -> Result<PosResult<Product>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_update_core(&state, id, patch).await)
+}
+#[tauri::command]
+async fn product_get(
+    app: tauri::AppHandle,
+    id: String,
+) -> Result<PosResult<Option<Product>>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_get_core(&state, id).await)
+}
+#[tauri::command]
+async fn stock_in(
+    app: tauri::AppHandle,
+    product_id: String,
+    qty: f64,
+) -> Result<PosResult<Product>, String> {
+    let state = app.state::<DbState>();
+    Ok(stock_in_core(&state, product_id, qty).await)
+}
+#[tauri::command]
+async fn customer_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Customer>>, String> {
+    let state = app.state::<DbState>();
+    Ok(customer_list_core(&state).await)
+}
+#[tauri::command]
+async fn payment_record(
+    app: tauri::AppHandle,
+    customer_id: String,
+    amount_paise: i64,
+    note: Option<String>,
+) -> Result<PosResult<KhataEntry>, String> {
+    let state = app.state::<DbState>();
+    Ok(payment_record_core(&state, customer_id, amount_paise, note).await)
+}
+#[tauri::command]
+async fn khata_list(
+    app: tauri::AppHandle,
+    customer_id: String,
+) -> Result<PosResult<Vec<KhataEntry>>, String> {
+    let state = app.state::<DbState>();
+    Ok(khata_list_core(&state, customer_id).await)
+}
+#[tauri::command]
+async fn cart_list(app: tauri::AppHandle) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_list_core(&state).await)
+}
+#[tauri::command]
+async fn cart_add(
+    app: tauri::AppHandle,
+    product_id: String,
+    qty: f64,
+) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_add_core(&state, product_id, qty).await)
+}
+#[tauri::command]
+async fn cart_update(
+    app: tauri::AppHandle,
+    product_id: String,
+    qty: f64,
+) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_update_core(&state, product_id, qty).await)
+}
+#[tauri::command]
+async fn cart_remove(
+    app: tauri::AppHandle,
+    product_id: String,
+) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_remove_core(&state, product_id).await)
+}
+#[tauri::command]
+async fn cart_clear(app: tauri::AppHandle) -> Result<PosResult<()>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_clear_core(&state).await)
+}
+#[tauri::command]
+async fn held_bill_list(app: tauri::AppHandle) -> Result<PosResult<Vec<HeldBill>>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_list_core(&state).await)
+}
+#[tauri::command]
+async fn held_bill_hold(
+    app: tauri::AppHandle,
+    label: String,
+    customer_id: Option<String>,
+) -> Result<PosResult<HeldBill>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_hold_core(&state, label, customer_id).await)
+}
+#[tauri::command]
+async fn held_bill_recall(
+    app: tauri::AppHandle,
+    id: String,
+) -> Result<PosResult<HeldBill>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_recall_core(&state, id).await)
+}
+#[tauri::command]
+async fn held_bill_delete(app: tauri::AppHandle, id: String) -> Result<PosResult<()>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_delete_core(&state, id).await)
+}
+#[tauri::command]
+async fn checkout(
+    app: tauri::AppHandle,
+    input: CheckoutInput,
+) -> Result<PosResult<Invoice>, String> {
+    let state = app.state::<DbState>();
+    Ok(checkout_core(&state, input).await)
+}
+#[tauri::command]
+async fn insights_list(app: tauri::AppHandle) -> Result<PosResult<Vec<StockInsight>>, String> {
+    let state = app.state::<DbState>();
+    Ok(insights_list_core(&state).await)
+}
+
 #[cfg_attr(mobile, tauri::mobile_entry_point)]
 pub fn run() {
-  tauri::Builder::default()
-    .setup(|app| {
-      if cfg!(debug_assertions) {
-        app.handle().plugin(
-          tauri_plugin_log::Builder::default()
-            .level(log::LevelFilter::Info)
-            .build(),
-        )?;
-      }
-      Ok(())
-    })
-    .run(tauri::generate_context!())
-    .expect("error while building tauri application");
+    tauri::Builder::default()
+        .setup(|app| {
+            if cfg!(debug_assertions) {
+                app.handle().plugin(
+                    tauri_plugin_log::Builder::default()
+                        .level(log::LevelFilter::Info)
+                        .build(),
+                )?;
+            }
+            let dir = app.path().app_data_dir()?;
+            std::fs::create_dir_all(&dir)?;
+            let db_path = dir.join("hal-khata.db");
+            let state = tauri::async_runtime::block_on(async move { init_db(&db_path).await })
+                .map_err(|e| -> Box<dyn std::error::Error> { e.into() })?;
+            app.manage(state);
+            Ok(())
+        })
+        .invoke_handler(tauri::generate_handler![
+            product_list,
+            product_add,
+            product_update,
+            product_get,
+            stock_in,
+            customer_list,
+            payment_record,
+            khata_list,
+            cart_list,
+            cart_add,
+            cart_update,
+            cart_remove,
+            cart_clear,
+            held_bill_list,
+            held_bill_hold,
+            held_bill_recall,
+            held_bill_delete,
+            checkout,
+            insights_list
+        ])
+        .run(tauri::generate_context!())
+        .expect("error while building tauri application");
+}
+
+#[cfg(test)]
+mod tests {
+    use super::*;
+
+    fn run<F: std::future::Future>(f: F) -> F::Output {
+        tauri::async_runtime::block_on(f)
+    }
+
+    fn temp_db(tag: &str) -> PathBuf {
+        std::env::temp_dir().join(format!("hal-khata-test-{tag}-{}.db", Uuid::new_v4()))
+    }
+
+    async fn cleanup(state: &DbState) {
+        let _ = state.pool.close().await;
+        let _ = std::fs::remove_file(&state.db_path);
+        let _ = std::fs::remove_file(format!("{}-wal", state.db_path.display()));
+        let _ = std::fs::remove_file(format!("{}-shm", state.db_path.display()));
+    }
+
+    fn new_product(sku: &str, price: i64, gst: i64, stock: f64) -> NewProduct {
+        NewProduct {
+            name: format!("Item {sku}"),
+            sku: sku.to_string(),
+            unit: Unit::Pcs,
+            unit_price_paise: price,
+            mrp_paise: price,
+            gst_rate_bps: gst,
+            stock_qty: stock,
+            low_threshold: 1.0,
+            cost_paise: price / 2,
+        }
+    }
+
+    fn unwrap<T: Clone>(r: PosResult<T>) -> T {
+        assert!(r.ok, "expected ok, got {:?}", r.error);
+        r.value.expect("value present")
+    }
+
+    fn errcode<T>(r: &PosResult<T>) -> PosApiErrorCode {
+        assert!(!r.ok, "expected error, got ok");
+        r.error.as_ref().expect("error present").code.clone()
+    }
+
+    async fn add_ok(state: &DbState, sku: &str, price: i64, gst: i64, stock: f64) -> Product {
+        unwrap(product_add_core(state, new_product(sku, price, gst, stock)).await)
+    }
+
+    async fn insert_customer(state: &DbState, id: &str, balance: i64) {
+        sqlx::query("INSERT INTO customers (id, name, phone, credit_balance_paise, updated_at, device_id) VALUES (?, ?, ?, ?, ?, ?)")
+            .bind(id).bind("Test Customer").bind("9000000000").bind(balance).bind(now_iso()).bind(DEVICE_ID)
+            .execute(&state.pool).await.expect("insert customer");
+    }
+
+    #[test]
+    fn migrations_apply_with_pragmas_and_version_cap() {
+        run(async {
+            let state = init_db(&temp_db("mig")).await.expect("init_db");
+            assert_eq!(MAX_MIGRATION_VERSION, 1);
+            let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(fk, 1);
+            let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert!(jm.eq_ignore_ascii_case("wal"), "journal_mode={jm}");
+            let version: i64 = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert!(version <= MAX_MIGRATION_VERSION);
+            assert_eq!(version, 1);
+            let tables: Vec<String> = sqlx::query_scalar("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name != '_sqlx_migrations' ORDER BY name")
+                .fetch_all(&state.pool).await.unwrap();
+            assert_eq!(
+                tables,
+                vec![
+                    "cart_items",
+                    "customers",
+                    "held_bills",
+                    "invoice_items",
+                    "invoices",
+                    "khata_ledger",
+                    "products",
+                    "stock_ledger"
+                ]
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn all_19_core_handlers_smoke() {
+        run(async {
+            let state = init_db(&temp_db("smoke")).await.expect("init_db");
+            // products: add/list/get/update/stock_in
+            let p = add_ok(&state, "SMOKE-1", 1000, 1200, 10.0).await;
+            let adj: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM stock_ledger WHERE product_id=? AND kind='adjustment' AND delta_qty=10.0")
+                .bind(&p.id).fetch_one(&state.pool).await.unwrap();
+            assert_eq!(adj, 1);
+            assert_eq!(unwrap(product_list_core(&state).await).len(), 1);
+            assert_eq!(
+                unwrap(product_get_core(&state, p.id.clone()).await).map(|x| x.id),
+                Some(p.id.clone())
+            );
+            assert!(unwrap(product_get_core(&state, "missing".into()).await).is_none());
+            let upd = unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        unit_price_paise: Some(900),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            assert_eq!(upd.unit_price_paise, 900);
+            let stocked = unwrap(stock_in_core(&state, p.id.clone(), 5.0).await);
+            assert_eq!(stocked.stock_qty, 15.0);
+            let purch: i64 = sqlx::query_scalar(
+                "SELECT COUNT(*) FROM stock_ledger WHERE product_id=? AND kind='purchase'",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(purch, 1);
+            // customers + khata
+            insert_customer(&state, "cust-1", 0).await;
+            assert_eq!(unwrap(customer_list_core(&state).await).len(), 1);
+            let pay = unwrap(
+                payment_record_core(&state, "cust-1".into(), 500, Some("seed".into())).await,
+            );
+            assert_eq!(pay.kind, KhataKind::Payment);
+            assert_eq!(
+                unwrap(khata_list_core(&state, "cust-1".into()).await).len(),
+                1
+            );
+            // cart: add/list/update/remove/clear
+            let p2 = add_ok(&state, "SMOKE-2", 2000, 0, 20.0).await;
+            let cart = unwrap(cart_add_core(&state, p.id.clone(), 2.0).await);
+            assert_eq!(cart.len(), 1);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            assert_eq!(
+                unwrap(cart_update_core(&state, p.id.clone(), 3.0).await)[0].qty,
+                3.0
+            );
+            unwrap(cart_add_core(&state, p2.id.clone(), 1.0).await);
+            let cart = unwrap(cart_remove_core(&state, p2.id.clone()).await);
+            assert_eq!(cart.len(), 1);
+            // held: hold/list/recall/hold/delete
+            let held = unwrap(held_bill_hold_core(&state, "Table 1".into(), None).await);
+            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 1);
+            assert!(unwrap(cart_list_core(&state).await).is_empty());
+            let recalled = unwrap(held_bill_recall_core(&state, held.id.clone()).await);
+            assert_eq!(recalled.items.len(), 1);
+            assert_eq!(unwrap(cart_list_core(&state).await)[0].qty, 3.0);
+            let held2 = unwrap(held_bill_hold_core(&state, "Table 2".into(), None).await);
+            unwrap(held_bill_delete_core(&state, held2.id.clone()).await);
+            assert!(unwrap(held_bill_list_core(&state).await).is_empty());
+            // checkout + insights + clearCart
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
+            unwrap(cart_clear_core(&state).await);
+            assert!(unwrap(cart_list_core(&state).await).is_empty());
+            unwrap(cart_add_core(&state, p.id.clone(), 2.0).await);
+            let inv = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            assert_eq!(inv.items.len(), 1);
+            assert_eq!(unwrap(insights_list_core(&state).await).len(), 2);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn checkout_rollback_preserves_cart_and_writes_no_invoice() {
+        run(async {
+            let state = init_db(&temp_db("rollback")).await.expect("init_db");
+            let p = add_ok(&state, "ROLL-1", 1000, 0, 10.0).await;
+            unwrap(cart_add_core(&state, p.id.clone(), 2.0).await);
+            let bad = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "credit_khata".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: Some("ghost".into()),
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            let sales: i64 =
+                sqlx::query_scalar("SELECT COUNT(*) FROM stock_ledger WHERE kind='sale'")
+                    .fetch_one(&state.pool)
+                    .await
+                    .unwrap();
+            assert_eq!(sales, 0);
+            let bad2 = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "cash".into(),
+                    discount_paise: Some(-1),
+                    round_off_paise: None,
+                    customer_id: None,
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad2), PosApiErrorCode::InvalidAmount);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn checkout_unknown_customer_rejected_any_mode() {
+        run(async {
+            let state = init_db(&temp_db("unknown-cust")).await.expect("init_db");
+            let p = add_ok(&state, "UNK-1", 1000, 0, 10.0).await;
+            unwrap(cart_add_core(&state, p.id.clone(), 2.0).await);
+            let bad = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "cash".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: Some("ghost".into()),
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            let bad2 = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "upi".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: Some("ghost2".into()),
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad2), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn boundary_error_codes() {
+        run(async {
+            let state = init_db(&temp_db("bounds")).await.expect("init_db");
+            let pcs = add_ok(&state, "BND-PCS", 1000, 0, 100.0).await;
+            // qty: zero/negative/NaN/infinite/fractional-pcs -> invalid_qty; fractional kg ok
+            for q in [0.0, -1.0, f64::NAN, f64::INFINITY, 1.5] {
+                assert_eq!(
+                    errcode(&stock_in_core(&state, pcs.id.clone(), q).await),
+                    PosApiErrorCode::InvalidQty,
+                    "qty={q}"
+                );
+                assert_eq!(
+                    errcode(&cart_add_core(&state, pcs.id.clone(), q).await),
+                    PosApiErrorCode::InvalidQty,
+                    "qty={q}"
+                );
+            }
+            let mut kg = new_product("BND-KG", 1000, 0, 100.0);
+            kg.unit = Unit::Kg;
+            let kg = unwrap(product_add_core(&state, kg).await);
+            unwrap(cart_add_core(&state, kg.id.clone(), 2.5).await);
+            unwrap(cart_clear_core(&state).await);
+            // amount / price / gst / update validation
+            assert_eq!(
+                errcode(&payment_record_core(&state, "nobody".into(), 0, None).await),
+                PosApiErrorCode::InvalidAmount
+            );
+            assert_eq!(
+                errcode(&payment_record_core(&state, "nobody".into(), -5, None).await),
+                PosApiErrorCode::InvalidAmount
+            );
+            let mut over = new_product("BND-OVER", 2000, 0, 1.0);
+            over.mrp_paise = 1000;
+            assert_eq!(
+                errcode(&product_add_core(&state, over).await),
+                PosApiErrorCode::InvalidAmount
+            );
+            assert_eq!(
+                errcode(&product_add_core(&state, new_product("BND-GST", 1000, 999, 1.0)).await),
+                PosApiErrorCode::InvalidGstRate
+            );
+            assert_eq!(
+                errcode(
+                    &product_update_core(
+                        &state,
+                        pcs.id.clone(),
+                        ProductPatch {
+                            unit_price_paise: Some(99999),
+                            ..Default::default()
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::InvalidAmount
+            );
+            assert_eq!(
+                errcode(
+                    &product_update_core(
+                        &state,
+                        pcs.id.clone(),
+                        ProductPatch {
+                            gst_rate_bps: Some(777),
+                            ..Default::default()
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::InvalidGstRate
+            );
+            assert_eq!(
+                errcode(
+                    &product_update_core(
+                        &state,
+                        pcs.id.clone(),
+                        ProductPatch {
+                            cost_paise: Some(-1),
+                            ..Default::default()
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::InvalidAmount
+            );
+            // not_found family
+            assert_eq!(
+                errcode(&stock_in_core(&state, "nope".into(), 1.0).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&product_update_core(&state, "nope".into(), ProductPatch::default()).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&payment_record_core(&state, "nope".into(), 100, None).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&khata_list_core(&state, "nope".into()).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&held_bill_recall_core(&state, "nope".into()).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&held_bill_delete_core(&state, "nope".into()).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&cart_remove_core(&state, pcs.id.clone()).await),
+                PosApiErrorCode::NotFound
+            );
+            // empty_cart checkout + hold; invalid payment mode; customer_required
+            assert_eq!(
+                errcode(
+                    &checkout_core(
+                        &state,
+                        CheckoutInput {
+                            payment_mode: "cash".into(),
+                            discount_paise: None,
+                            round_off_paise: None,
+                            customer_id: None
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::EmptyCart
+            );
+            assert_eq!(
+                errcode(&held_bill_hold_core(&state, "x".into(), None).await),
+                PosApiErrorCode::EmptyCart
+            );
+            unwrap(cart_add_core(&state, pcs.id.clone(), 1.0).await);
+            assert_eq!(
+                errcode(
+                    &checkout_core(
+                        &state,
+                        CheckoutInput {
+                            payment_mode: "card".into(),
+                            discount_paise: None,
+                            round_off_paise: None,
+                            customer_id: None
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::InvalidPaymentMode
+            );
+            assert_eq!(
+                errcode(
+                    &checkout_core(
+                        &state,
+                        CheckoutInput {
+                            payment_mode: "credit_khata".into(),
+                            discount_paise: None,
+                            round_off_paise: None,
+                            customer_id: None
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::CustomerRequired
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn capacity_caps() {
+        run(async {
+            // held bills cap = 3
+            let state = init_db(&temp_db("capheld")).await.expect("init_db");
+            let p = add_ok(&state, "CAP-H", 100, 0, 1000.0).await;
+            insert_customer(&state, "cap-cust", 0).await;
+            for i in 0..3 {
+                unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
+                unwrap(held_bill_hold_core(&state, format!("H{i}"), None).await);
+            }
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
+            assert_eq!(
+                errcode(&held_bill_hold_core(&state, "H4".into(), None).await),
+                PosApiErrorCode::MaxHeldBills
+            );
+            assert_eq!(
+                errcode(&held_bill_hold_core(&state, "Hx".into(), Some("ghost".into())).await),
+                PosApiErrorCode::NotFound
+            );
+            cleanup(&state).await;
+
+            // cart cap = 200 (seed 201 products directly, then drive cart_add)
+            let state = init_db(&temp_db("capcart")).await.expect("init_db");
+            {
+                let mut tx = state.pool.begin().await.unwrap();
+                for i in 0..201 {
+                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
+                        .bind(format!("cap-{i}")).bind(format!("Cap {i}")).bind(format!("CAP-{i}"))
+                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
+                }
+                tx.commit().await.unwrap();
+            }
+            for i in 0..200 {
+                unwrap(cart_add_core(&state, format!("cap-{i}"), 1.0).await);
+            }
+            assert_eq!(
+                errcode(&cart_add_core(&state, "cap-200".into(), 1.0).await),
+                PosApiErrorCode::MaxCartItems
+            );
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 200);
+            // At cap, incrementing an EXISTING line is allowed (not a new distinct line).
+            let cart = unwrap(cart_add_core(&state, "cap-0".into(), 1.0).await);
+            assert_eq!(cart.len(), 200);
+            assert_eq!(
+                cart.iter().find(|i| i.product_id == "cap-0").unwrap().qty,
+                2.0
+            );
+            cleanup(&state).await;
+
+            // products cap = 10000 (seed 9999 directly, addProduct reaches cap)
+            let state = init_db(&temp_db("capprod")).await.expect("init_db");
+            {
+                let mut tx = state.pool.begin().await.unwrap();
+                for i in 0..9999 {
+                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 1, 0, 50, ?, ?)")
+                        .bind(format!("seed-{i}")).bind(format!("Seed {i}")).bind(format!("SEED-{i}"))
+                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
+                }
+                tx.commit().await.unwrap();
+            }
+            unwrap(product_add_core(&state, new_product("CAP-10000", 100, 0, 1.0)).await);
+            assert_eq!(
+                errcode(&product_add_core(&state, new_product("CAP-10001", 100, 0, 1.0)).await),
+                PosApiErrorCode::MaxProducts
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn gst_parity_credit_only_charge_and_stock_ledger() {
+        run(async {
+            let state = init_db(&temp_db("parity")).await.expect("init_db");
+            insert_customer(&state, "par-cust", 0).await;
+            let a = add_ok(&state, "PAR-A", 10000, 1200, 100.0).await;
+            let b = add_ok(&state, "PAR-B", 5555, 2800, 100.0).await;
+            let mut cnp = new_product("PAR-C", 4200, 500, 100.0);
+            cnp.unit = Unit::Kg;
+            let c = unwrap(product_add_core(&state, cnp).await);
+            unwrap(cart_add_core(&state, a.id.clone(), 2.0).await);
+            unwrap(cart_add_core(&state, b.id.clone(), 3.0).await);
+            unwrap(cart_add_core(&state, c.id.clone(), 2.5).await);
+            // gross: 20000 + 16665 + 10500 = 47165; gst: 2143 + 3645 + 500 = 6288
+            let inv = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: Some(1165),
+                        round_off_paise: Some(-100),
+                        customer_id: Some("par-cust".into()),
+                    },
+                )
+                .await,
+            );
+            assert_eq!(inv.subtotal_paise, 47165);
+            assert_eq!(inv.gst_paise, 6288);
+            assert_eq!(inv.cgst_paise, 3144);
+            assert_eq!(inv.sgst_paise, 3144);
+            assert_eq!(inv.cgst_paise + inv.sgst_paise, inv.gst_paise);
+            assert_eq!(inv.total_paise, 47165 - 1165 - 100);
+            // Cash never charges khata, even with customer_id present.
+            let khata = unwrap(khata_list_core(&state, "par-cust".into()).await);
+            assert!(khata.is_empty());
+            let cust = unwrap(customer_list_core(&state).await);
+            assert_eq!(cust[0].credit_balance_paise, 0);
+            // Stock decremented; sale ledger refs invoice.
+            let a_now = unwrap(product_get_core(&state, a.id.clone()).await).unwrap();
+            assert_eq!(a_now.stock_qty, 98.0);
+            let sales: i64 = sqlx::query_scalar(
+                "SELECT COUNT(*) FROM stock_ledger WHERE kind='sale' AND ref_id=?",
+            )
+            .bind(&inv.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(sales, 3);
+            // Credit checkout charges khata exactly total.
+            unwrap(cart_add_core(&state, a.id.clone(), 1.0).await);
+            let inv2 = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "credit_khata".into(),
+                        discount_paise: None,
+                        round_off_paise: Some(0),
+                        customer_id: Some("par-cust".into()),
+                    },
+                )
+                .await,
+            );
+            // Tax-inclusive: total = gross subtotal (10000); GST 1071 is the extracted part.
+            assert_eq!(inv2.gst_paise, 1071);
+            assert_eq!(inv2.total_paise, 10000);
+            let khata = unwrap(khata_list_core(&state, "par-cust".into()).await);
+            assert_eq!(khata.len(), 1);
+            assert_eq!(khata[0].kind, KhataKind::Charge);
+            assert_eq!(khata[0].amount_paise, 10000);
+            let cust = unwrap(customer_list_core(&state).await);
+            assert_eq!(cust[0].credit_balance_paise, 10000);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn insights_days_left_none_some_and_clamped_zero() {
+        run(async {
+            let state = init_db(&temp_db("insights")).await.expect("init_db");
+            let p = add_ok(&state, "INS-1", 1000, 0, 60.0).await;
+            let ins = unwrap(insights_list_core(&state).await);
+            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
+            assert_eq!(row.days_left, None);
+            assert_eq!(row.revenue_paise, 0);
+            // Sell 30 today: velocity 30/30 = 1/day, stock 30 left => 30 days.
+            unwrap(cart_add_core(&state, p.id.clone(), 30.0).await);
+            unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            let ins = unwrap(insights_list_core(&state).await);
+            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
+            assert_eq!(row.revenue_paise, 30_000);
+            assert_eq!(row.gross_margin_paise, 30_000 - 15_000);
+            assert_eq!(row.days_left, Some(30.0));
+            assert!(row.last_sold_at.is_some());
+            // Oversell past zero: daysLeft clamps to Some(0.0), never negative/None.
+            unwrap(cart_add_core(&state, p.id.clone(), 40.0).await);
+            unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            let ins = unwrap(insights_list_core(&state).await);
+            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
+            assert_eq!(row.days_left, Some(0.0));
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn backup_vacuum_into_and_restore_integrity() {
+        run(async {
+            let state = init_db(&temp_db("backup")).await.expect("init_db");
+            add_ok(&state, "BKP-1", 1000, 0, 5.0).await;
+            let dest = temp_db("backup-dest");
+            backup_database(&state, dest.to_str().unwrap())
+                .await
+                .expect("backup ok");
+            assert!(dest.exists());
+            // Invalid destinations are typed errors, never raw copy/assert.
+            assert!(backup_database(&state, "").await.is_err());
+            assert!(
+                backup_database(&state, state.db_path.to_str().unwrap())
+                    .await
+                    .is_err()
+            );
+            assert!(
+                backup_database(&state, "/nonexistent-dir-xyz/bkp.db")
+                    .await
+                    .is_err()
+            );
+            // Restore integrity against the bundled SQLite version.
+            let restored = init_db(&dest).await.expect("open backup");
+            let integrity: String = sqlx::query_scalar("PRAGMA integrity_check")
+                .fetch_one(&restored.pool)
+                .await
+                .unwrap();
+            assert_eq!(integrity, "ok");
+            let version: String = sqlx::query_scalar("SELECT sqlite_version()")
+                .fetch_one(&restored.pool)
+                .await
+                .unwrap();
+            assert!(!version.is_empty());
+            assert_eq!(unwrap(product_list_core(&restored).await).len(), 1);
+            cleanup(&restored).await;
+            let _ = std::fs::remove_file(&dest);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn in_memory_init_no_wal_panic_and_fk_on_every_connection() {
+        run(async {
+            // :memory: must not panic on the WAL assert (journal stays "memory").
+            let mem = init_db(Path::new(":memory:")).await.expect("init :memory:");
+            let p = unwrap(product_add_core(&mem, new_product("MEM-1", 100, 0, 5.0)).await);
+            assert_eq!(unwrap(product_list_core(&mem).await).len(), 1);
+            {
+                let mut conn = mem.pool.acquire().await.unwrap();
+                let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
+                    .fetch_one(&mut *conn)
+                    .await
+                    .unwrap();
+                assert_eq!(fk, 1);
+                // Exact locked invariant: in-memory journal is "memory" only (never WAL).
+                let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
+                    .fetch_one(&mut *conn)
+                    .await
+                    .unwrap();
+                assert_eq!(jm, "memory");
+            }
+            assert_eq!(
+                unwrap(product_get_core(&mem, p.id.clone()).await).map(|x| x.id),
+                Some(p.id.clone())
+            );
+            // File-backed: two simultaneously-acquired pooled connections both have FK ON.
+            let state = init_db(&temp_db("fkpool")).await.expect("init file db");
+            let mut c1 = state.pool.acquire().await.unwrap();
+            let mut c2 = state.pool.acquire().await.unwrap();
+            for c in [&mut *c1, &mut *c2] {
+                let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
+                    .fetch_one(&mut *c)
+                    .await
+                    .unwrap();
+                assert_eq!(fk, 1);
+            }
+            // Release both pooled connections before pool.close() in cleanup,
+            // otherwise close() waits forever for the held guards.
+            drop(c1);
+            drop(c2);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn cart_held_state_transitions_and_not_found_prechecks() {
+        run(async {
+            let state = init_db(&temp_db("transitions")).await.expect("init_db");
+            let a = add_ok(&state, "TR-A", 1000, 0, 100.0).await;
+            let b = add_ok(&state, "TR-B", 2000, 0, 100.0).await;
+            // cart_add on existing line increments (does not replace).
+            unwrap(cart_add_core(&state, a.id.clone(), 1.0).await);
+            let cart = unwrap(cart_add_core(&state, a.id.clone(), 2.0).await);
+            assert_eq!(cart.len(), 1);
+            assert_eq!(cart[0].qty, 3.0);
+            // holdBill clears the active cart.
+            let held = unwrap(held_bill_hold_core(&state, "T1".into(), None).await);
+            assert!(unwrap(cart_list_core(&state).await).is_empty());
+            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 1);
+            // recallHeldBill REPLACES the active cart (does not merge) and deletes the held row.
+            unwrap(cart_add_core(&state, b.id.clone(), 7.0).await);
+            let recalled = unwrap(held_bill_recall_core(&state, held.id.clone()).await);
+            assert_eq!(recalled.items.len(), 1);
+            let cart = unwrap(cart_list_core(&state).await);
+            assert_eq!(cart.len(), 1);
+            assert_eq!(cart[0].product_id, a.id);
+            assert_eq!(cart[0].qty, 3.0);
+            assert!(unwrap(held_bill_list_core(&state).await).is_empty());
+            assert_eq!(
+                errcode(&held_bill_recall_core(&state, held.id.clone()).await),
+                PosApiErrorCode::NotFound
+            );
+            // not_found pre-checks (typed errors, never raw FK failures) before FK-constrained writes.
+            assert_eq!(
+                errcode(&cart_add_core(&state, "ghost".into(), 1.0).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&cart_update_core(&state, "ghost".into(), 1.0).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&stock_in_core(&state, "ghost".into(), 1.0).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&payment_record_core(&state, "ghost".into(), 100, None).await),
+                PosApiErrorCode::NotFound
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn line_gross_rounds_half_away_from_zero() {
+        run(async {
+            let state = init_db(&temp_db("rounding")).await.expect("init_db");
+            let mut np = new_product("RND-1", 5, 0, 100.0);
+            np.unit = Unit::Kg;
+            let p = unwrap(product_add_core(&state, np).await);
+            unwrap(cart_add_core(&state, p.id.clone(), 0.5).await);
+            let inv = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            // round(5 * 0.5) = round(2.5) = 3 (AwayFromZero / JS Math.round), not banker's 2.
+            assert_eq!(inv.subtotal_paise, 3);
+            assert_eq!(inv.total_paise, 3);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn format_iso_known_epochs() {
+        // civil_from_days must reproduce exact UTC calendar dates.
+        assert_eq!(format_iso(0), "1970-01-01T00:00:00Z");
+        assert_eq!(format_iso(3_661), "1970-01-01T01:01:01Z");
+        assert_eq!(format_iso(-86_400), "1969-12-31T00:00:00Z");
+        // Leap days, including the 2000 leap year and non-leap 1900.
+        assert_eq!(format_iso(951_782_400), "2000-02-29T00:00:00Z");
+        assert_eq!(format_iso(951_868_800), "2000-03-01T00:00:00Z");
+        assert_eq!(format_iso(1_709_164_800), "2024-02-29T00:00:00Z");
+        assert_eq!(format_iso(-2_203_891_200), "1900-03-01T00:00:00Z");
+        assert_eq!(format_iso(1_767_225_600), "2026-01-01T00:00:00Z");
+        // A date deep in a later century catches era/yoe boundary drift
+        // (2100 is a non-leap century year).
+        assert_eq!(format_iso(4_107_542_400), "2100-03-01T00:00:00Z");
+    }
+
+    #[test]
+    fn product_add_rolls_back_product_when_ledger_fails() {
+        run(async {
+            let state = init_db(&temp_db("rb-add")).await.expect("init_db");
+            // Force the paired ledger write to fail after the product INSERT.
+            sqlx::query("DROP TABLE stock_ledger")
+                .execute(&state.pool)
+                .await
+                .unwrap();
+            let bad = product_add_core(&state, new_product("RB-ADD", 1000, 0, 5.0)).await;
+            assert!(!bad.ok, "product_add must surface the ledger failure");
+            let count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(count, 0, "product row must roll back with the ledger");
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn stock_in_rolls_back_when_ledger_fails() {
+        run(async {
+            let state = init_db(&temp_db("rb-stock")).await.expect("init_db");
+            let p = add_ok(&state, "RB-STK", 1000, 0, 5.0).await;
+            sqlx::query("DROP TABLE stock_ledger")
+                .execute(&state.pool)
+                .await
+                .unwrap();
+            let bad = stock_in_core(&state, p.id.clone(), 3.0).await;
+            assert!(!bad.ok, "stock_in must surface the ledger failure");
+            let stock: f64 = sqlx::query_scalar("SELECT stock_qty FROM products WHERE id = ?")
+                .bind(&p.id)
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(
+                stock, 5.0,
+                "stock_qty must not change without a ledger entry"
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn line_gross_rejects_unrepresentable_values() {
+        // 2.5 * 5 paise rounds half away from zero -> 13.
+        assert_eq!(line_gross_paise(5, 2.5).unwrap(), 13);
+        // f64::MAX is finite but not representable as rust_decimal::Decimal.
+        assert_eq!(
+            line_gross_paise(100, f64::MAX).unwrap_err().code,
+            PosApiErrorCode::InvalidQty
+        );
+        // Huge but representable qty can overflow i64 paise -> InvalidAmount.
+        let huge = line_gross_paise(i64::MAX, 4.0).unwrap_err();
+        assert_eq!(huge.code, PosApiErrorCode::InvalidAmount);
+    }
+
+    #[test]
+    fn checkout_rejects_unrepresentable_qty_and_amount_overflow() {
+        run(async {
+            // Unrepresentable cart qty -> typed InvalidQty, cart preserved.
+            let state = init_db(&temp_db("ovf-qty")).await.expect("init_db");
+            let mut np = new_product("OVF-KG", i64::MAX / 2, 0, 1.0);
+            np.unit = Unit::Kg;
+            np.mrp_paise = i64::MAX;
+            let p = unwrap(product_add_core(&state, np).await);
+            unwrap(cart_add_core(&state, p.id.clone(), 1e300).await);
+            let bad = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "cash".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: None,
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidQty);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            cleanup(&state).await;
+
+            // Subtotal accumulation overflow -> typed InvalidAmount, tx rolled back.
+            let state = init_db(&temp_db("ovf-sub")).await.expect("init_db");
+            let mut n1 = new_product("OVF-A", i64::MAX, 0, 1.0);
+            n1.mrp_paise = i64::MAX;
+            let a = unwrap(product_add_core(&state, n1).await);
+            let mut n2 = new_product("OVF-B", i64::MAX, 0, 1.0);
+            n2.mrp_paise = i64::MAX;
+            let b = unwrap(product_add_core(&state, n2).await);
+            unwrap(cart_add_core(&state, a.id.clone(), 1.0).await);
+            unwrap(cart_add_core(&state, b.id.clone(), 1.0).await);
+            let bad = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "cash".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: None,
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 2);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn ipc_serialization_shapes() {
+        use serde::Serialize;
+        fn keys<T: Serialize>(v: &T) -> Vec<String> {
+            let val = serde_json::to_value(v).unwrap();
+            let mut k: Vec<String> = val.as_object().unwrap().keys().cloned().collect();
+            k.sort();
+            k
+        }
+        fn wire<T: Serialize>(v: &T) -> String {
+            serde_json::to_string(v).unwrap()
+        }
+
+        // ---- every enum variant, both directions ----
+        let codes = [
+            (PosApiErrorCode::InvalidQty, "invalid_qty"),
+            (PosApiErrorCode::InvalidAmount, "invalid_amount"),
+            (PosApiErrorCode::InvalidGstRate, "invalid_gst_rate"),
+            (PosApiErrorCode::InvalidPaymentMode, "invalid_payment_mode"),
+            (PosApiErrorCode::NotFound, "not_found"),
+            (PosApiErrorCode::EmptyCart, "empty_cart"),
+            (PosApiErrorCode::CustomerRequired, "customer_required"),
+            (PosApiErrorCode::MaxCartItems, "max_cart_items"),
+            (PosApiErrorCode::MaxHeldBills, "max_held_bills"),
+            (PosApiErrorCode::MaxProducts, "max_products"),
+            (PosApiErrorCode::NotImplemented, "not_implemented"),
+        ];
+        assert_eq!(codes.len(), 11);
+        for (variant, expected) in &codes {
+            assert_eq!(wire(variant), format!("\"{expected}\""), "code {expected}");
+            assert_eq!(
+                &serde_json::from_str::<PosApiErrorCode>(&wire(variant)).unwrap(),
+                variant
+            );
+        }
+        for (variant, expected) in [
+            (Unit::Pcs, "pcs"),
+            (Unit::Kg, "kg"),
+            (Unit::G, "g"),
+            (Unit::Ltr, "ltr"),
+        ] {
+            assert_eq!(wire(&variant), format!("\"{expected}\""));
+            assert_eq!(
+                serde_json::from_str::<Unit>(&wire(&variant)).unwrap(),
+                variant
+            );
+        }
+        for (variant, expected) in [
+            (PaymentMode::Cash, "cash"),
+            (PaymentMode::Upi, "upi"),
+            (PaymentMode::CreditKhata, "credit_khata"),
+        ] {
+            assert_eq!(wire(&variant), format!("\"{expected}\""));
+            assert_eq!(
+                serde_json::from_str::<PaymentMode>(&wire(&variant)).unwrap(),
+                variant
+            );
+        }
+        for (variant, expected) in [
+            (KhataKind::Charge, "charge"),
+            (KhataKind::Payment, "payment"),
+        ] {
+            assert_eq!(wire(&variant), format!("\"{expected}\""));
+            assert_eq!(
+                serde_json::from_str::<KhataKind>(&wire(&variant)).unwrap(),
+                variant
+            );
+        }
+
+        // ---- PosApiError / PosResult shapes ----
+        let e = PosApiError {
+            code: PosApiErrorCode::InvalidQty,
+            message: "bad".into(),
+        };
+        assert_eq!(keys(&e), vec!["code", "message"]);
+        assert!(wire(&e).contains(r#""code":"invalid_qty""#));
+        let ok_res = PosResult::ok(42i64);
+        assert_eq!(keys(&ok_res), vec!["ok", "value"]);
+        assert_eq!(wire(&ok_res), r#"{"ok":true,"value":42}"#);
+        let err_res = PosResult::<()>::err(PosApiErrorCode::MaxProducts, "full");
+        assert_eq!(keys(&err_res), vec!["error", "ok"]);
+        assert!(wire(&err_res).contains(r#""code":"max_products""#));
+
+        // ---- Product / NewProduct / ProductPatch ----
+        let product = Product {
+            id: "x".into(),
+            name: "N".into(),
+            sku: "S".into(),
+            unit: Unit::Kg,
+            unit_price_paise: 100,
+            mrp_paise: 120,
+            gst_rate_bps: 1200,
+            stock_qty: 1.5,
+            low_threshold: 0.5,
+            cost_paise: 50,
+        };
+        assert_eq!(
+            keys(&product),
+            vec![
+                "costPaise",
+                "gstRateBps",
+                "id",
+                "lowThreshold",
+                "mrpPaise",
+                "name",
+                "sku",
+                "stockQty",
+                "unit",
+                "unitPricePaise"
+            ]
+        );
+        let pv = serde_json::to_value(&product).unwrap();
+        assert_eq!(pv["unit"], "kg");
+        assert_eq!(pv["stockQty"], 1.5);
+        let np: NewProduct = serde_json::from_str(r#"{"name":"N","sku":"S","unit":"ltr","unitPricePaise":100,"mrpPaise":120,"gstRateBps":500,"stockQty":2.5,"lowThreshold":0.5,"costPaise":50}"#).unwrap();
+        assert_eq!(np.unit, Unit::Ltr);
+        assert_eq!(
+            keys(&np),
+            vec![
+                "costPaise",
+                "gstRateBps",
+                "lowThreshold",
+                "mrpPaise",
+                "name",
+                "sku",
+                "stockQty",
+                "unit",
+                "unitPricePaise"
+            ]
+        );
+        let patch_all_none = ProductPatch::default();
+        assert_eq!(keys(&patch_all_none).len(), 9);
+        assert!(wire(&patch_all_none).contains(r#""unitPricePaise":null"#));
+        let patch: ProductPatch =
+            serde_json::from_str(r#"{"unitPricePaise":900,"name":"X"}"#).unwrap();
+        assert_eq!(patch.unit_price_paise, Some(900));
+        assert_eq!(patch.mrp_paise, None);
+        assert_eq!(patch.unit, None);
+
+        // ---- CartItem / HeldBill ----
+        let item = CartItem {
+            product_id: "p1".into(),
+            qty: 2.5,
+            unit_price_paise: 4200,
+        };
+        assert_eq!(keys(&item), vec!["productId", "qty", "unitPricePaise"]);
+        let held_none = HeldBill {
+            id: "h1".into(),
+            label: "T1".into(),
+            items: vec![item.clone()],
+            created_at: "2026-01-01T00:00:00Z".into(),
+            customer_id: None,
+        };
+        assert_eq!(keys(&held_none), vec!["createdAt", "id", "items", "label"]);
+        let held_some = HeldBill {
+            customer_id: Some("c1".into()),
+            ..held_none.clone()
+        };
+        assert_eq!(
+            keys(&held_some),
+            vec!["createdAt", "customerId", "id", "items", "label"]
+        );
+        assert_eq!(
+            serde_json::to_value(&held_some).unwrap()["items"][0]["productId"],
+            "p1"
+        );
+
+        // ---- Customer / KhataEntry ----
+        let cust = Customer {
+            id: "c1".into(),
+            name: "Asha".into(),
+            phone: "98".into(),
+            credit_balance_paise: -500,
+        };
+        assert_eq!(
+            keys(&cust),
+            vec!["creditBalancePaise", "id", "name", "phone"]
+        );
+        let khata = KhataEntry {
+            id: "k1".into(),
+            customer_id: "c1".into(),
+            amount_paise: 700,
+            kind: KhataKind::Charge,
+            note: "n".into(),
+            created_at: "2026-01-01T00:00:00Z".into(),
+        };
+        assert_eq!(
+            keys(&khata),
+            vec![
+                "amountPaise",
+                "createdAt",
+                "customerId",
+                "id",
+                "kind",
+                "note"
+            ]
+        );
+        assert_eq!(serde_json::to_value(&khata).unwrap()["kind"], "charge");
+
+        // ---- Invoice (with/without customerId) ----
+        let inv_none = Invoice {
+            id: "i1".into(),
+            items: vec![item.clone()],
+            subtotal_paise: 10500,
+            gst_paise: 500,
+            cgst_paise: 250,
+            sgst_paise: 250,
+            total_paise: 10500,
+            round_off_paise: 0,
+            discount_paise: 0,
+            payment_mode: PaymentMode::Cash,
+            customer_id: None,
+            created_at: "2026-01-01T00:00:00Z".into(),
+        };
+        assert_eq!(
+            keys(&inv_none),
+            vec![
+                "cgstPaise",
+                "createdAt",
+                "discountPaise",
+                "gstPaise",
+                "id",
+                "items",
+                "paymentMode",
+                "roundOffPaise",
+                "sgstPaise",
+                "subtotalPaise",
+                "totalPaise"
+            ]
+        );
+        assert_eq!(
+            serde_json::to_value(&inv_none).unwrap()["paymentMode"],
+            "cash"
+        );
+        let inv_some = Invoice {
+            payment_mode: PaymentMode::CreditKhata,
+            customer_id: Some("c1".into()),
+            ..inv_none.clone()
+        };
+        assert!(keys(&inv_some).contains(&"customerId".to_string()));
+        assert_eq!(
+            serde_json::to_value(&inv_some).unwrap()["paymentMode"],
+            "credit_khata"
+        );
+
+        // ---- CheckoutInput wire (string payment_mode, Option defaults) ----
+        let full: CheckoutInput = serde_json::from_str(r#"{"paymentMode":"credit_khata","discountPaise":5,"roundOffPaise":-3,"customerId":"c1"}"#).unwrap();
+        assert_eq!(full.payment_mode, "credit_khata");
+        assert_eq!(full.discount_paise, Some(5));
+        assert_eq!(full.round_off_paise, Some(-3));
+        assert_eq!(full.customer_id.as_deref(), Some("c1"));
+        assert_eq!(
+            keys(&full),
+            vec![
+                "customerId",
+                "discountPaise",
+                "paymentMode",
+                "roundOffPaise"
+            ]
+        );
+        let minimal: CheckoutInput = serde_json::from_str(r#"{"paymentMode":"cash"}"#).unwrap();
+        assert_eq!(minimal.discount_paise, None);
+        assert_eq!(minimal.round_off_paise, None);
+        assert_eq!(minimal.customer_id, None);
+
+        // ---- StockInsight (daysLeft null present, lastSoldAt skipped when None) ----
+        let ins_none = StockInsight {
+            product_id: "x".into(),
+            revenue_paise: 0,
+            gross_margin_paise: 0,
+            days_left: None,
+            last_sold_at: None,
+        };
+        assert_eq!(
+            keys(&ins_none),
+            vec!["daysLeft", "grossMarginPaise", "productId", "revenuePaise"]
+        );
+        assert_eq!(
+            serde_json::to_value(&ins_none).unwrap()["daysLeft"],
+            serde_json::Value::Null
+        );
+        let ins_some = StockInsight {
+            days_left: Some(2.5),
+            last_sold_at: Some("2026-01-01T00:00:00Z".into()),
+            ..ins_none.clone()
+        };
+        assert_eq!(
+            keys(&ins_some),
+            vec![
+                "daysLeft",
+                "grossMarginPaise",
+                "lastSoldAt",
+                "productId",
+                "revenuePaise"
+            ]
+        );
+        assert_eq!(serde_json::to_value(&ins_some).unwrap()["daysLeft"], 2.5);
+    }
+
+    #[test]
+    fn product_update_records_stock_ledger_delta_atomically() {
+        run(async {
+            let state = init_db(&temp_db("upd-ledger")).await.expect("init_db");
+            let mut np = new_product("UPD-LED", 1000, 0, 10.0);
+            np.unit = Unit::Kg;
+            let p = unwrap(product_add_core(&state, np).await);
+
+            // Non-stock update and zero-delta stock update must not insert extra ledger entries.
+            unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        unit_price_paise: Some(900),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        stock_qty: Some(10.0),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            let count: i64 = sqlx::query_scalar(
+                "SELECT COUNT(*) FROM stock_ledger WHERE product_id = ?",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(count, 1);
+
+            // Increasing stock records positive adjustment delta.
+            let inc = unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        stock_qty: Some(17.5),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            assert_eq!(inc.stock_qty, 17.5);
+            let pos_delta: f64 = sqlx::query_scalar(
+                "SELECT delta_qty FROM stock_ledger WHERE product_id = ? AND kind = 'adjustment' ORDER BY rowid DESC LIMIT 1",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(pos_delta, 7.5);
+
+            // Decreasing stock records negative adjustment delta.
+            let dec = unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        stock_qty: Some(12.0),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            assert_eq!(dec.stock_qty, 12.0);
+            let neg_delta: f64 = sqlx::query_scalar(
+                "SELECT delta_qty FROM stock_ledger WHERE product_id = ? AND kind = 'adjustment' ORDER BY rowid DESC LIMIT 1",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(neg_delta, -5.5);
+
+            // Ledger failure rolls back the product update atomically.
+            sqlx::query("DROP TABLE stock_ledger")
+                .execute(&state.pool)
+                .await
+                .unwrap();
+            let bad = product_update_core(
+                &state,
+                p.id.clone(),
+                ProductPatch {
+                    name: Some("Should Roll Back".into()),
+                    stock_qty: Some(99.0),
+                    ..Default::default()
+                },
+            )
+            .await;
+            assert!(!bad.ok, "product_update must fail when ledger write fails");
+            let current = unwrap(product_get_core(&state, p.id.clone()).await).unwrap();
+            assert_eq!(current.stock_qty, 12.0);
+            assert_eq!(current.name, "Item UPD-LED");
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn insights_exact_arithmetic_beyond_f64_integer_range() {
+        run(async {
+            let state = init_db(&temp_db("ins-exact")).await.expect("init_db");
+
+            // 3_002_399_751_580_331 * 3 = 9_007_199_254_740_993 = 2^53 + 1 (not exact in f64).
+            // 3_002_399_751_580_329 * 3 = 9_007_199_254_740_987 (not exact in f64).
+            let mut p1_np = new_product("EXACT-1", 3_002_399_751_580_331, 0, 100.0);
+            p1_np.cost_paise = 3_002_399_751_580_329;
+            let p1 = unwrap(product_add_core(&state, p1_np).await);
+            unwrap(cart_add_core(&state, p1.id.clone(), 3.0).await);
+            let inv1 = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            assert_eq!(inv1.subtotal_paise, 9_007_199_254_740_993);
+
+            // Fractional qty with price > 2^53: 10_000_000_000_000_003 * 1.5 = 15_000_000_000_000_004.5 -> 15_000_000_000_000_005.
+            let mut p2_np = new_product("EXACT-2", 10_000_000_000_000_003, 0, 100.0);
+            p2_np.unit = Unit::Kg;
+            p2_np.cost_paise = 10_000_000_000_000_001; // * 1.5 = 15_000_000_000_000_001.5 -> 15_000_000_000_000_002
+            let p2 = unwrap(product_add_core(&state, p2_np).await);
+            unwrap(cart_add_core(&state, p2.id.clone(), 1.5).await);
+            unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+
+            let ins = unwrap(insights_list_core(&state).await);
+            let r1 = ins.iter().find(|i| i.product_id == p1.id).unwrap();
+            assert_eq!(r1.revenue_paise, 9_007_199_254_740_993);
+            assert_eq!(r1.gross_margin_paise, 6);
+
+            let r2 = ins.iter().find(|i| i.product_id == p2.id).unwrap();
+            assert_eq!(r2.revenue_paise, 15_000_000_000_000_005);
+            assert_eq!(r2.gross_margin_paise, 3);
+
+            // Checked addition overflow across multiple sales returns InvalidAmount.
+            let mut p3_np = new_product("EXACT-OVF", i64::MAX, 0, 10.0);
+            p3_np.cost_paise = 1;
+            let p3 = unwrap(product_add_core(&state, p3_np).await);
+            for _ in 0..2 {
+                unwrap(cart_add_core(&state, p3.id.clone(), 1.0).await);
+                unwrap(
+                    checkout_core(
+                        &state,
+                        CheckoutInput {
+                            payment_mode: "cash".into(),
+                            discount_paise: None,
+                            round_off_paise: None,
+                            customer_id: None,
+                        },
+                    )
+                    .await,
+                );
+            }
+            assert_eq!(
+                errcode(&insights_list_core(&state).await),
+                PosApiErrorCode::InvalidAmount
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn stock_in_and_cart_add_reject_quantity_sum_overflow() {
+        run(async {
+            let state = init_db(&temp_db("qty-ovf")).await.expect("init_db");
+            let mut np = new_product("OVF-SUM", 100, 0, 1e308);
+            np.unit = Unit::Kg;
+            let p = unwrap(product_add_core(&state, np).await);
+
+            // stock_in overflow: 1e308 + 1e308 = inf -> InvalidQty, no ledger row, stock unchanged.
+            assert_eq!(
+                errcode(&stock_in_core(&state, p.id.clone(), 1e308).await),
+                PosApiErrorCode::InvalidQty
+            );
+            let current = unwrap(product_get_core(&state, p.id.clone()).await).unwrap();
+            assert_eq!(current.stock_qty, 1e308);
+            let purchases: i64 = sqlx::query_scalar(
+                "SELECT COUNT(*) FROM stock_ledger WHERE product_id = ? AND kind = 'purchase'",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(purchases, 0);
+
+            // cart_add overflow: 1e308 + 1e308 = inf -> InvalidQty, cart qty unchanged.
+            let cart = unwrap(cart_add_core(&state, p.id.clone(), 1e308).await);
+            assert_eq!(cart[0].qty, 1e308);
+            assert_eq!(
+                errcode(&cart_add_core(&state, p.id.clone(), 1e308).await),
+                PosApiErrorCode::InvalidQty
+            );
+            let cart_after = unwrap(cart_list_core(&state).await);
+            assert_eq!(cart_after.len(), 1);
+            assert_eq!(cart_after[0].qty, 1e308);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn held_bill_hold_rejects_serialization_failure_and_non_finite_qty() {
+        struct FailingSerialize;
+        impl serde::Serialize for FailingSerialize {
+            fn serialize<S: serde::Serializer>(&self, _s: S) -> Result<S::Ok, S::Error> {
+                Err(serde::ser::Error::custom("forced serialization failure"))
+            }
+        }
+        let ser_err = serialize_held_items(&FailingSerialize).unwrap_err();
+        assert_eq!(ser_err.code, PosApiErrorCode::InvalidAmount);
+
+        run(async {
+            let state = init_db(&temp_db("hold-ser")).await.expect("init_db");
+            let mut np = new_product("HOLD-INF", 100, 0, 10.0);
+            np.unit = Unit::Kg;
+            let p = unwrap(product_add_core(&state, np).await);
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
+            // Simulate a corrupt non-finite qty already in cart_items (SQLite 1e999 -> +Inf).
+            sqlx::query("UPDATE cart_items SET qty = 1e999 WHERE product_id = ?")
+                .bind(&p.id)
+                .execute(&state.pool)
+                .await
+                .unwrap();
+
+            assert_eq!(
+                errcode(&held_bill_hold_core(&state, "Bad".into(), None).await),
+                PosApiErrorCode::InvalidQty
+            );
+            assert!(unwrap(held_bill_list_core(&state).await).is_empty());
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn capacity_checks_are_atomic() {
+        run(async {
+            use std::sync::Arc;
+            // Concurrent cart_add for 210 distinct products: BEGIN IMMEDIATE
+            // serializes check+insert, so exactly 200 succeed, 10 get max_cart_items.
+            let state = Arc::new(init_db(&temp_db("capatomic")).await.expect("init_db"));
+            {
+                let mut tx = state.pool.begin().await.unwrap();
+                for i in 0..210 {
+                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
+                        .bind(format!("cc-{i}")).bind(format!("CC {i}")).bind(format!("CC-{i}"))
+                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
+                }
+                tx.commit().await.unwrap();
+            }
+            let mut handles = Vec::new();
+            for i in 0..210 {
+                let s = state.clone();
+                handles.push(tauri::async_runtime::spawn(async move {
+                    cart_add_core(&s, format!("cc-{i}"), 1.0).await
+                }));
+            }
+            let (mut ok_count, mut capped) = (0, 0);
+            for h in handles {
+                let r = h.await.expect("spawn join");
+                if r.ok { ok_count += 1; } else {
+                    assert_eq!(errcode(&r), PosApiErrorCode::MaxCartItems);
+                    capped += 1;
+                }
+            }
+            assert_eq!(ok_count, 200);
+            assert_eq!(capped, 10);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 200);
+            cleanup(&state).await;
+
+            // Concurrent held_bill_hold: pre-fill 2, then 4 racers (each adds its own
+            // product first) — exactly one wins the last slot; held never exceeds 3.
+            let state = Arc::new(init_db(&temp_db("capheldatomic")).await.expect("init_db"));
+            let p = add_ok(&state, "CHA-0", 100, 0, 100.0).await;
+            for i in 0..2 {
+                unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
+                unwrap(held_bill_hold_core(&state, format!("pre-{i}"), None).await);
+            }
+            {
+                let mut tx = state.pool.begin().await.unwrap();
+                for i in 0..4 {
+                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
+                        .bind(format!("ch-{i}")).bind(format!("CH {i}")).bind(format!("CH-{i}"))
+                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
+                }
+                tx.commit().await.unwrap();
+            }
+            let mut handles = Vec::new();
+            for i in 0..4 {
+                let s = state.clone();
+                handles.push(tauri::async_runtime::spawn(async move {
+                    let _ = cart_add_core(&s, format!("ch-{i}"), 1.0).await;
+                    held_bill_hold_core(&s, format!("race-{i}"), None).await
+                }));
+            }
+            let mut wins = 0;
+            for h in handles {
+                let r = h.await.expect("spawn join");
+                if r.ok { wins += 1; } else {
+                    let code = errcode(&r);
+                    assert!(code == PosApiErrorCode::MaxHeldBills || code == PosApiErrorCode::EmptyCart, "unexpected {code:?}");
+                }
+            }
+            assert_eq!(wins, 1);
+            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 3);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn checkout_precommit_error_paths() {
+        run(async {
+            // Product deleted after cart_add (via FK-off side pool): LEFT JOIN seam
+            // yields typed not_found, cart preserved, no invoice written.
+            let state = init_db(&temp_db("precommit-prod")).await.expect("init_db");
+            let p = add_ok(&state, "PRE-1", 1000, 0, 0.0).await;
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
+            {
+                let opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", state.db_path.display()))
+                    .unwrap().foreign_keys(false);
+                let pool2 = SqlitePool::connect_with(opts).await.unwrap();
+                sqlx::query("DELETE FROM products WHERE id = ?").bind(&p.id).execute(&pool2).await.unwrap();
+                pool2.close().await;
+            }
+            let bad = checkout_core(&state, CheckoutInput {
+                payment_mode: "cash".into(), discount_paise: None, round_off_paise: None, customer_id: None,
+            }).await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let n: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices").fetch_one(&state.pool).await.unwrap();
+            assert_eq!(n, 0);
+            cleanup(&state).await;
+
+            // Customer deleted after cart_add: in-tx pre-check -> not_found, cart preserved.
+            let state = init_db(&temp_db("precommit-cust")).await.expect("init_db");
+            insert_customer(&state, "pre-cust", 0).await;
+            let p = add_ok(&state, "PRE-2", 1000, 0, 10.0).await;
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0).await);
+            sqlx::query("DELETE FROM customers WHERE id = ?").bind("pre-cust").execute(&state.pool).await.unwrap();
+            let bad = checkout_core(&state, CheckoutInput {
+                payment_mode: "credit_khata".into(), discount_paise: None, round_off_paise: None,
+                customer_id: Some("pre-cust".into()),
+            }).await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let n: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices").fetch_one(&state.pool).await.unwrap();
+            assert_eq!(n, 0);
+            cleanup(&state).await;
+        });
+    }
 }
```

### `apps/pos/src/services/posApi.ts` vs `c10ec8f3`
```diff
diff --git a/apps/pos/src/services/posApi.ts b/apps/pos/src/services/posApi.ts
new file mode 100644
index 0000000000..bc159c3d92
--- /dev/null
+++ b/apps/pos/src/services/posApi.ts
@@ -0,0 +1,427 @@
+import { invoke } from '@tauri-apps/api/core';
+
+export type Unit = 'pcs' | 'kg' | 'g' | 'ltr';
+
+export type Result<T, E = PosApiError> =
+  | { readonly ok: true; readonly value: T }
+  | { readonly ok: false; readonly error: E };
+
+export type PosApiErrorCode =
+  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
+  | 'not_found' | 'empty_cart' | 'customer_required'
+  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented';
+
+export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }
+
+export interface Product {
+  id: string; name: string; sku: string; unit: Unit;
+  unitPricePaise: number; mrpPaise: number; gstRateBps: 0|500|1200|1800|2800;
+  stockQty: number; lowThreshold: number; costPaise: number;
+}
+export interface CartItem { productId: string; qty: number; unitPricePaise: number; }
+export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
+export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; }
+export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
+export interface Invoice {
+  id: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
+  totalPaise: number; roundOffPaise: number; discountPaise: number;
+  paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
+}
+export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }
+
+export const MAX_HELD_BILLS = 3;
+export const MAX_CART_ITEMS = 200;
+export const MAX_PRODUCTS = 10000;
+export const MAX_INVOICES = 1000;
+export const GST_RATES_BPS: readonly number[] = [0, 500, 1200, 1800, 2800];
+
+export function lineGrossPaise(item: CartItem): number {
+  return Math.round(item.unitPricePaise * item.qty);
+}
+export function lineGstPaiseFor(grossPaise: number, gstRateBps: number): number {
+  return Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps));
+}
+
+export interface PosApi {
+  listProducts(): Promise<Result<Product[]>>;
+  addProduct(p: Omit<Product,'id'>): Promise<Result<Product>>;
+  updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>>;
+  getProduct(id: string): Promise<Result<Product | null>>;
+  stockIn(productId: string, qty: number): Promise<Result<Product>>;
+  listCustomers(): Promise<Result<Customer[]>>;
+  recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>>;
+  listKhata(customerId: string): Promise<Result<KhataEntry[]>>;
+  listCart(): Promise<Result<CartItem[]>>;
+  addToCart(productId: string, qty: number): Promise<Result<CartItem[]>>;
+  updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>>;
+  removeCartItem(productId: string): Promise<Result<CartItem[]>>;
+  clearCart(): Promise<Result<void>>;
+  listHeldBills(): Promise<Result<HeldBill[]>>;
+  holdBill(label: string, customerId?: string): Promise<Result<HeldBill>>;
+  recallHeldBill(id: string): Promise<Result<HeldBill>>;
+  deleteHeldBill(id: string): Promise<Result<void>>;
+  checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>>;
+  listInsights(): Promise<Result<StockInsight[]>>;
+}
+
+type PosResult<T> = Result<T>;
+
+export class TauriPosApi implements PosApi {
+  constructor(private readonly invokeCommand: typeof invoke = invoke) {}
+
+  listProducts(): Promise<Result<Product[]>> { return this.invokeCommand<PosResult<Product[]>>('product_list', {}); }
+  addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { return this.invokeCommand<PosResult<Product>>('product_add', { p }); }
+  updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { return this.invokeCommand<PosResult<Product>>('product_update', { id, patch }); }
+  getProduct(id: string): Promise<Result<Product | null>> { return this.invokeCommand<PosResult<Product | null>>('product_get', { id }); }
+  stockIn(productId: string, qty: number): Promise<Result<Product>> { return this.invokeCommand<PosResult<Product>>('stock_in', { productId, qty }); }
+  listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
+  recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
+  listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
+  listCart(): Promise<Result<CartItem[]>> { return this.invokeCommand<PosResult<CartItem[]>>('cart_list', {}); }
+  addToCart(productId: string, qty: number): Promise<Result<CartItem[]>> { return this.invokeCommand<PosResult<CartItem[]>>('cart_add', { productId, qty }); }
+  updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { return this.invokeCommand<PosResult<CartItem[]>>('cart_update', { productId, qty }); }
+  removeCartItem(productId: string): Promise<Result<CartItem[]>> { return this.invokeCommand<PosResult<CartItem[]>>('cart_remove', { productId }); }
+  clearCart(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('cart_clear', {}); }
+  listHeldBills(): Promise<Result<HeldBill[]>> { return this.invokeCommand<PosResult<HeldBill[]>>('held_bill_list', {}); }
+  holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { return this.invokeCommand<PosResult<HeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); }
+  recallHeldBill(id: string): Promise<Result<HeldBill>> { return this.invokeCommand<PosResult<HeldBill>>('held_bill_recall', { id }); }
+  deleteHeldBill(id: string): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('held_bill_delete', { id }); }
+  checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>> { return this.invokeCommand<PosResult<Invoice>>('checkout', { input }); }
+  listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
+}
+
+// MockPosApi when VITE_POS_MODE=mock, else TauriPosApi
+export function getPosApi(): PosApi {
+  const mode = (import.meta as unknown as { env?: { VITE_POS_MODE?: string } }).env?.VITE_POS_MODE;
+  return mode === 'mock' ? new MockPosApi() : new TauriPosApi();
+}
+
+export interface InvoiceTotals {
+  subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
+  totalPaise: number; discountPaise: number; roundOffPaise: number;
+}
+
+export function previewInvoiceTotals(
+  items: CartItem[], products: Product[], discountPaise = 0, roundOffPaise = 0,
+): InvoiceTotals {
+  let subtotalPaise = 0; let gstPaise = 0;
+  for (const item of items) {
+    const product = products.find((p) => p.id === item.productId);
+    const gross = lineGrossPaise(item);
+    subtotalPaise += gross;
+    gstPaise += lineGstPaiseFor(gross, product ? product.gstRateBps : 0);
+  }
+  const cgstPaise = Math.floor(gstPaise / 2);
+  const sgstPaise = gstPaise - cgstPaise;
+  const totalPaise = Math.max(0, subtotalPaise - discountPaise + roundOffPaise);
+  return { subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, discountPaise, roundOffPaise };
+}
+
+const STORAGE_KEY = 'hal-khata-pos-v1';
+const memoryStore: Record<string, string> = {};
+
+function storageGet(key: string): string | null {
+  try {
+    if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
+  } catch { /* fall through */ }
+  return memoryStore[key] ?? null;
+}
+function storageSet(key: string, value: string): void {
+  memoryStore[key] = value;
+  try {
+    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
+  } catch { /* in-memory fallback retained */ }
+}
+
+interface MockState {
+  products: Product[]; customers: Customer[]; khata: KhataEntry[];
+  cart: CartItem[]; heldBills: HeldBill[]; invoices: Invoice[];
+}
+
+function uid(prefix: string): string {
+  const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto
+    ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
+  return `${prefix}-${rand}`;
+}
+
+function seedState(): MockState {
+  const P = (n: number, name: string, sku: string, unit: Unit, price: number, mrp: number,
+    gst: Product['gstRateBps'], stock: number, low: number, cost: number): Product =>
+    ({ id: `p-${n}`, name, sku, unit, unitPricePaise: price, mrpPaise: mrp, gstRateBps: gst, stockQty: stock, lowThreshold: low, costPaise: cost });
+  const products: Product[] = [
+    P(1, 'Aashirvaad Atta 10kg', 'SKU-001', 'pcs', 48500, 52000, 0, 40, 10, 42000),
+    P(2, 'Tata Salt 1kg', 'SKU-002', 'pcs', 2800, 3000, 0, 120, 20, 2400),
+    P(3, 'Basmati Rice 5kg', 'SKU-003', 'pcs', 64900, 69900, 0, 25, 8, 56000),
+    P(4, 'Toor Dal 1kg', 'SKU-004', 'pcs', 14900, 16500, 0, 3, 10, 12500),
+    P(5, 'Amul Taaza Milk 1ltr', 'SKU-005', 'ltr', 6600, 6600, 0, 0, 12, 6000),
+    P(6, 'Sugar 1kg', 'SKU-006', 'pcs', 4300, 4500, 0, 80, 15, 3800),
+    P(7, 'Sunflower Oil 1ltr', 'SKU-007', 'ltr', 13500, 14500, 1200, 30, 10, 11500),
+    P(8, 'Parle-G Biscuits', 'SKU-008', 'pcs', 2500, 2500, 1200, 200, 40, 2100),
+    P(9, 'Maggi Noodles 12-pack', 'SKU-009', 'pcs', 16800, 18000, 1200, 45, 12, 14500),
+    P(10, 'Coca-Cola 750ml', 'SKU-010', 'pcs', 4000, 4000, 2800, 60, 15, 3300),
+    P(11, 'Wheat Flour (loose)', 'SKU-011', 'kg', 4200, 4500, 0, 2, 20, 3600),
+    P(12, 'Onion', 'SKU-012', 'kg', 3500, 4000, 0, 50, 10, 2800),
+    P(13, 'Tomato', 'SKU-013', 'kg', 4000, 4500, 0, 35, 10, 3000),
+    P(14, 'Potato', 'SKU-014', 'kg', 3000, 3200, 0, 5, 15, 2400),
+    P(15, 'Tea Powder 250g', 'SKU-015', 'pcs', 14000, 15000, 500, 28, 8, 11800),
+    P(16, 'Coffee Powder 100g', 'SKU-016', 'pcs', 9500, 10000, 1200, 18, 6, 8000),
+    P(17, 'Surf Excel 1kg', 'SKU-017', 'pcs', 11500, 12000, 1800, 22, 8, 9800),
+    P(18, 'Vim Bar', 'SKU-018', 'pcs', 3500, 3800, 1800, 70, 20, 2900),
+    P(19, 'Colgate 150g', 'SKU-019', 'pcs', 10500, 11000, 1800, 26, 10, 8800),
+    P(20, 'Dove Soap', 'SKU-020', 'pcs', 4500, 4500, 1800, 8, 12, 3800),
+    P(21, 'Jeera 100g', 'SKU-021', 'pcs', 8500, 9000, 500, 15, 5, 7000),
+    P(22, 'Chilli Powder 100g', 'SKU-022', 'pcs', 6000, 6500, 500, 1, 6, 5000),
+    P(23, 'Groundnut Oil 1ltr', 'SKU-023', 'ltr', 18500, 19500, 1200, 14, 6, 16000),
+    P(24, 'Notebook A4', 'SKU-024', 'pcs', 9000, 10000, 1200, 33, 10, 7500),
+    P(25, 'Refined Flour (Maida)', 'SKU-025', 'kg', 3800, 4000, 0, 44, 12, 3200),
+  ];
+  const customers: Customer[] = [
+    { id: 'c-1', name: 'Ramesh Gupta', phone: '9812345670', creditBalancePaise: 245000 },
+    { id: 'c-2', name: 'Sunita Devi', phone: '9823456701', creditBalancePaise: 0 },
+    { id: 'c-3', name: 'Imran Sheikh', phone: '9834567012', creditBalancePaise: 125050 },
+    { id: 'c-4', name: 'Priya Nair', phone: '9845670123', creditBalancePaise: -50000 },
+    { id: 'c-5', name: 'Arjun Patel', phone: '9856701234', creditBalancePaise: 80000 },
+  ];
+  const now = new Date().toISOString();
+  const khata: KhataEntry[] = [
+    { id: 'k-1', customerId: 'c-1', amountPaise: 245000, kind: 'charge', note: 'Opening balance', createdAt: now },
+    { id: 'k-3', customerId: 'c-3', amountPaise: 125050, kind: 'charge', note: 'Opening balance', createdAt: now },
+    { id: 'k-5', customerId: 'c-5', amountPaise: 80000, kind: 'charge', note: 'Opening balance', createdAt: now },
+    { id: 'k-4', customerId: 'c-4', amountPaise: 50000, kind: 'payment', note: 'Advance payment', createdAt: now },
+  ];
+  return { products, customers, khata, cart: [], heldBills: [], invoices: [] };
+}
+
+// Internal post-calculation invariant (Decision D1): fail-fast on states
+// unreachable from validated input; never a boundary Result error.
+function assertInvariant(condition: boolean, message: string): asserts condition {
+  if (!condition) throw new Error(`Internal invariant violated: ${message}`);
+}
+
+const ok = <T>(value: T): Result<T> => ({ ok: true, value });
+const err = <T>(code: PosApiErrorCode, message: string): Result<T> => ({ ok: false, error: { code, message } });
+
+function validateQty(qty: number, unit?: Unit): { code: PosApiErrorCode; message: string } | null {
+  if (!Number.isFinite(qty) || qty <= 0) return { code: 'invalid_qty', message: 'Qty must be finite and greater than 0' };
+  if (unit === 'pcs' && !Number.isInteger(qty)) return { code: 'invalid_qty', message: 'Qty must be an integer for pcs items' };
+  return null;
+}
+function validatePaiseFields(fields: Array<[string, number | undefined]>): { code: PosApiErrorCode; message: string } | null {
+  for (const [name, val] of fields) {
+    if (val !== undefined && !Number.isSafeInteger(val)) return { code: 'invalid_amount', message: `${name} must be a safe integer (paise)` };
+    if (val !== undefined && val < 0) return { code: 'invalid_amount', message: `${name} must not be negative` };
+  }
+  return null;
+}
+function clone<T>(v: T): T { return JSON.parse(JSON.stringify(v)) as T; }
+
+export class MockPosApi implements PosApi {
+  private state: MockState;
+  constructor() { this.state = this.load(); }
+  private load(): MockState {
+    const raw = storageGet(STORAGE_KEY);
+    if (raw) {
+      try { return JSON.parse(raw) as MockState; } catch { /* reseed */ }
+    }
+    const seeded = seedState();
+    storageSet(STORAGE_KEY, JSON.stringify(seeded));
+    return seeded;
+  }
+  private save(): void { storageSet(STORAGE_KEY, JSON.stringify(this.state)); }
+
+  async listProducts(): Promise<Result<Product[]>> { return ok(clone(this.state.products)); }
+
+  async addProduct(p: Omit<Product, 'id'>): Promise<Result<Product>> {
+    const paiseErr = validatePaiseFields([['unitPricePaise', p.unitPricePaise], ['mrpPaise', p.mrpPaise], ['costPaise', p.costPaise]]);
+    if (paiseErr) return err(paiseErr.code, paiseErr.message);
+    if (!GST_RATES_BPS.includes(p.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
+    if (p.unitPricePaise > p.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
+    if (!Number.isFinite(p.stockQty) || p.stockQty < 0 || (p.unit === 'pcs' && !Number.isInteger(p.stockQty)))
+      return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
+    if (!Number.isFinite(p.lowThreshold) || p.lowThreshold < 0) return err('invalid_qty', 'lowThreshold must be finite and >= 0');
+    if (this.state.products.length >= MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
+    const product: Product = { ...clone(p), id: uid('p') };
+    this.state.products.push(product); this.save();
+    return ok(clone(product));
+  }
+
+  async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> {
+    const idx = this.state.products.findIndex((x) => x.id === id);
+    if (idx < 0) return err('not_found', 'Product not found');
+    const paiseErr = validatePaiseFields([['unitPricePaise', patch.unitPricePaise], ['mrpPaise', patch.mrpPaise], ['costPaise', patch.costPaise]]);
+    if (paiseErr) return err(paiseErr.code, paiseErr.message);
+    const merged: Product = { ...this.state.products[idx], ...patch, id };
+    if (!GST_RATES_BPS.includes(merged.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
+    if (merged.unitPricePaise > merged.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
+    if (!Number.isFinite(merged.stockQty) || merged.stockQty < 0 || (merged.unit === 'pcs' && !Number.isInteger(merged.stockQty)))
+      return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
+    this.state.products[idx] = merged; this.save();
+    return ok(clone(merged));
+  }
+
+  async getProduct(id: string): Promise<Result<Product | null>> {
+    const p = this.state.products.find((x) => x.id === id);
+    return ok(p ? clone(p) : null);
+  }
+
+  async stockIn(productId: string, qty: number): Promise<Result<Product>> {
+    const p = this.state.products.find((x) => x.id === productId);
+    if (!p) return err('not_found', 'Product not found');
+    const qErr = validateQty(qty, p.unit);
+    if (qErr) return err(qErr.code, qErr.message);
+    p.stockQty += qty; this.save();
+    return ok(clone(p));
+  }
+
+  async listCustomers(): Promise<Result<Customer[]>> { return ok(clone(this.state.customers)); }
+
+  async recordPayment(customerId: string, amountPaise: number, note = ''): Promise<Result<KhataEntry>> {
+    if (!Number.isSafeInteger(amountPaise)) return err('invalid_amount', 'amountPaise must be a safe integer (paise)');
+    if (amountPaise <= 0) return err('invalid_amount', 'amountPaise must be greater than 0');
+    const c = this.state.customers.find((x) => x.id === customerId);
+    if (!c) return err('not_found', 'Customer not found');
+    c.creditBalancePaise -= amountPaise;
+    const entry: KhataEntry = { id: uid('k'), customerId, amountPaise, kind: 'payment', note: note ?? '', createdAt: new Date().toISOString() };
+    this.state.khata.push(entry); this.save();
+    return ok(clone(entry));
+  }
+
+  async listKhata(customerId: string): Promise<Result<KhataEntry[]>> {
+    if (!this.state.customers.some((x) => x.id === customerId)) return err('not_found', 'Customer not found');
+    return ok(clone(this.state.khata.filter((k) => k.customerId === customerId)));
+  }
+
+  async listCart(): Promise<Result<CartItem[]>> { return ok(clone(this.state.cart)); }
+
+  async addToCart(productId: string, qty: number): Promise<Result<CartItem[]>> {
+    const p = this.state.products.find((x) => x.id === productId);
+    if (!p) return err('not_found', 'Product not found');
+    const qErr = validateQty(qty, p.unit);
+    if (qErr) return err(qErr.code, qErr.message);
+    const existing = this.state.cart.find((i) => i.productId === productId);
+    if (!existing && this.state.cart.length >= MAX_CART_ITEMS) return err('max_cart_items', 'Cart is full (max 200 distinct lines)');
+    if (existing) { existing.qty += qty; existing.unitPricePaise = p.unitPricePaise; }
+    else this.state.cart.push({ productId, qty, unitPricePaise: p.unitPricePaise });
+    this.save();
+    return ok(clone(this.state.cart));
+  }
+
+  async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> {
+    const p = this.state.products.find((x) => x.id === productId);
+    if (!p) return err('not_found', 'Product not found');
+    const qErr = validateQty(qty, p.unit);
+    if (qErr) return err(qErr.code, qErr.message);
+    const item = this.state.cart.find((i) => i.productId === productId);
+    if (!item) return err('not_found', 'Cart item not found');
+    item.qty = qty; item.unitPricePaise = p.unitPricePaise; this.save();
+    return ok(clone(this.state.cart));
+  }
+
+  async removeCartItem(productId: string): Promise<Result<CartItem[]>> {
+    const idx = this.state.cart.findIndex((i) => i.productId === productId);
+    if (idx < 0) return err('not_found', 'Cart item not found');
+    this.state.cart.splice(idx, 1); this.save();
+    return ok(clone(this.state.cart));
+  }
+
+  async clearCart(): Promise<Result<void>> { this.state.cart = []; this.save(); return ok(undefined as void); }
+
+  async listHeldBills(): Promise<Result<HeldBill[]>> { return ok(clone(this.state.heldBills)); }
+
+  async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> {
+    if (this.state.cart.length === 0) return err('empty_cart', 'Cannot hold an empty cart');
+    if (customerId !== undefined && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
+    if (this.state.heldBills.length >= MAX_HELD_BILLS) return err('max_held_bills', 'Maximum held bills reached (3)');
+    const bill: HeldBill = { id: uid('h'), label: label || 'Held bill', items: clone(this.state.cart), createdAt: new Date().toISOString(), ...(customerId ? { customerId } : {}) };
+    this.state.heldBills.push(bill); this.state.cart = []; this.save();
+    return ok(clone(bill));
+  }
+
+  async recallHeldBill(id: string): Promise<Result<HeldBill>> {
+    const idx = this.state.heldBills.findIndex((b) => b.id === id);
+    if (idx < 0) return err('not_found', 'Held bill not found');
+    const [bill] = this.state.heldBills.splice(idx, 1);
+    this.state.cart = clone(bill.items); this.save();
+    return ok(clone(bill));
+  }
+
+  async deleteHeldBill(id: string): Promise<Result<void>> {
+    const idx = this.state.heldBills.findIndex((b) => b.id === id);
+    if (idx < 0) return err('not_found', 'Held bill not found');
+    this.state.heldBills.splice(idx, 1); this.save();
+    return ok(undefined as void);
+  }
+
+  async checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>> {
+    const discountPaise = input.discountPaise ?? 0;
+    const roundOffPaise = input.roundOffPaise ?? 0;
+    if (!Number.isSafeInteger(discountPaise)) return err('invalid_amount', 'discountPaise must be a safe integer (paise)');
+    if (!Number.isSafeInteger(roundOffPaise)) return err('invalid_amount', 'roundOffPaise must be a safe integer (paise)');
+    if (discountPaise < 0) return err('invalid_amount', 'discountPaise must not be negative');
+    if (input.paymentMode !== 'cash' && input.paymentMode !== 'upi' && input.paymentMode !== 'credit_khata')
+      return err('invalid_payment_mode', 'Invalid payment mode');
+    if (this.state.cart.length === 0) return err('empty_cart', 'Cart is empty');
+    let customer: Customer | undefined;
+    if (input.paymentMode === 'credit_khata') {
+      if (!input.customerId) return err('customer_required', 'Customer is required for credit_khata');
+      customer = this.state.customers.find((c) => c.id === input.customerId);
+      if (!customer) return err('not_found', 'Customer not found');
+    }
+    let subtotalPaise = 0; let gstPaise = 0;
+    for (const item of this.state.cart) {
+      const product = this.state.products.find((p) => p.id === item.productId);
+      if (!product) return err('not_found', 'Product not found');
+      if (!GST_RATES_BPS.includes(product.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
+      const gross = lineGrossPaise(item);
+      assertInvariant(Number.isFinite(gross) && gross >= 0, 'lineGrossPaise >= 0');
+      subtotalPaise += gross;
+      gstPaise += lineGstPaiseFor(gross, product.gstRateBps);
+    }
+    const cgstPaise = Math.floor(gstPaise / 2);
+    const sgstPaise = gstPaise - cgstPaise;
+    const totalPaise = Math.max(0, subtotalPaise - discountPaise + roundOffPaise);
+    // Internal post-calculation asserts (never boundary errors).
+    assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
+    assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
+    for (const item of this.state.cart) {
+      const product = this.state.products.find((p) => p.id === item.productId);
+      if (product) product.stockQty -= item.qty;
+    }
+    const invoice: Invoice = {
+      id: uid('inv'), items: clone(this.state.cart), subtotalPaise, gstPaise, cgstPaise, sgstPaise,
+      totalPaise, roundOffPaise, discountPaise, paymentMode: input.paymentMode,
+      ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
+    };
+    this.state.invoices.push(invoice);
+    while (this.state.invoices.length > MAX_INVOICES) this.state.invoices.shift();
+    if (input.paymentMode === 'credit_khata' && customer) {
+      customer.creditBalancePaise += totalPaise;
+      this.state.khata.push({ id: uid('k'), customerId: customer.id, amountPaise: totalPaise, kind: 'charge', note: `Invoice ${invoice.id}`, createdAt: invoice.createdAt });
+    }
+    this.state.cart = []; this.save();
+    return ok(clone(invoice));
+  }
+
+  async listInsights(): Promise<Result<StockInsight[]>> {
+    const now = Date.now();
+    const windowMs = 30 * 24 * 60 * 60 * 1000;
+    const insights: StockInsight[] = this.state.products.map((product) => {
+      let revenuePaise = 0; let grossMarginPaise = 0; let qty30 = 0; let lastSoldAt: string | undefined;
+      for (const inv of this.state.invoices) {
+        const soldAt = new Date(inv.createdAt).getTime();
+        for (const item of inv.items) {
+          if (item.productId !== product.id) continue;
+          const gross = lineGrossPaise(item);
+          revenuePaise += gross;
+          grossMarginPaise += gross - Math.round(product.costPaise * item.qty);
+          if (now - soldAt <= windowMs && now - soldAt >= 0) qty30 += item.qty;
+          if (!lastSoldAt || inv.createdAt > lastSoldAt) lastSoldAt = inv.createdAt;
+        }
+      }
+      const velocityPerDay = qty30 / 30;
+      const daysLeft = velocityPerDay === 0 ? null : (product.stockQty <= 0 ? 0 : Math.floor(product.stockQty / velocityPerDay));
+      return { productId: product.id, revenuePaise, grossMarginPaise, daysLeft, ...(lastSoldAt ? { lastSoldAt } : {}) };
+    });
+    return ok(insights);
+  }
+}
```

### `apps/pos/package.json` vs `c10ec8f3`
```diff
diff --git a/apps/pos/package.json b/apps/pos/package.json
index 6cc0571f42..be7ff1dd9e 100644
--- a/apps/pos/package.json
+++ b/apps/pos/package.json
@@ -5,6 +5,7 @@
     "@types/react": "^19.3.3",
     "@types/react-dom": "^19.3.0",
     "@vitejs/plugin-react": "^6.3.1",
+    "fast-check": "^4.11.0",
     "oxlint": "^1.97.0",
     "typescript": "^7.0.2",
     "vite": "^8.4.2"
@@ -13,6 +14,7 @@
     "@astryxdesign/core": "^0.7.22",
     "@astryxdesign/theme-neutral": "^0.7.22",
     "@stylexjs/stylex": "^0.19.2",
+    "@tauri-apps/api": "^2.13.0",
     "react": "^19.3.1",
     "react-dom": "^19.3.1"
   },
```

### `apps/pos/package-lock.json` vs `c10ec8f3`
```diff
diff --git a/apps/pos/package-lock.json b/apps/pos/package-lock.json
index 93ad3d5dae..b6f64b4cc6 100644
--- a/apps/pos/package-lock.json
+++ b/apps/pos/package-lock.json
@@ -8,6 +8,7 @@
         "@astryxdesign/core": "^0.7.22",
         "@astryxdesign/theme-neutral": "^0.7.22",
         "@stylexjs/stylex": "^0.19.2",
+        "@tauri-apps/api": "^2.13.0",
         "react": "^19.3.1",
         "react-dom": "^19.3.1"
       },
@@ -17,6 +18,7 @@
         "@types/react": "^19.3.3",
         "@types/react-dom": "^19.3.0",
         "@vitejs/plugin-react": "^6.3.1",
+        "fast-check": "^4.11.0",
         "oxlint": "^1.97.0",
         "typescript": "^7.0.2",
         "vite": "^8.4.2"
@@ -1692,6 +1694,16 @@
         "styleq": "0.2.1"
       }
     },
+    "node_modules/@tauri-apps/api": {
+      "version": "2.13.0",
+      "resolved": "https://registry.npmjs.org/@tauri-apps/api/-/api-2.13.0.tgz",
+      "integrity": "sha512-O0uLpOZcFxbHMtkSv8sE6WNTuoUu4pOHtKQn0R6GPAFNJaOgaFa+LrR3emw1jRWA9ebVC8PZUS3Q2p881yFNrA==",
+      "license": "Apache-2.0 OR MIT",
+      "funding": {
+        "type": "opencollective",
+        "url": "https://opencollective.com/tauri"
+      }
+    },
     "node_modules/@types/react": {
       "version": "19.3.3",
       "resolved": "https://registry.npmjs.org/@types/react/-/react-19.3.3.tgz",
@@ -2445,6 +2457,29 @@
         "node": ">=4"
       }
     },
+    "node_modules/fast-check": {
+      "version": "4.11.0",
+      "resolved": "https://registry.npmjs.org/fast-check/-/fast-check-4.11.0.tgz",
+      "integrity": "sha512-V4Uc238rhQOdQlc+Gz7JG6SGBtrWnWL8d/6RyiBeCMcNKMhF6DZ0KkAVHJSyNV5r4lA0PmIpZ6iRpTVoz4qjoA==",
+      "dev": true,
+      "funding": [
+        {
+          "type": "individual",
+          "url": "https://github.com/sponsors/dubzzz"
+        },
+        {
+          "type": "opencollective",
+          "url": "https://opencollective.com/fast-check"
+        }
+      ],
+      "license": "MIT",
+      "dependencies": {
+        "pure-rand": "^8.0.0"
+      },
+      "engines": {
+        "node": ">=12.17.0"
+      }
+    },
     "node_modules/fdir": {
       "version": "6.5.0",
       "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
@@ -3503,6 +3538,23 @@
       "dev": true,
       "license": "MIT"
     },
+    "node_modules/pure-rand": {
+      "version": "8.4.2",
+      "resolved": "https://registry.npmjs.org/pure-rand/-/pure-rand-8.4.2.tgz",
+      "integrity": "sha512-vvuOGgcuPJAirlHvuQw1TrOiw7ptaIXXmIbNuiNOY6lNGJJH49PQ1Kj4nd783nPdQhQdicgOjVI2yI/9BD6/Ng==",
+      "dev": true,
+      "funding": [
+        {
+          "type": "individual",
+          "url": "https://github.com/sponsors/dubzzz"
+        },
+        {
+          "type": "opencollective",
+          "url": "https://opencollective.com/fast-check"
+        }
+      ],
+      "license": "MIT"
+    },
     "node_modules/react": {
       "version": "19.3.1",
       "resolved": "https://registry.npmjs.org/react/-/react-19.3.1.tgz",
```

### `apps/pos/src-tauri/Cargo.lock` vs `c10ec8f3`
```diff
diff --git a/apps/pos/src-tauri/Cargo.lock b/apps/pos/src-tauri/Cargo.lock
index 8e3ee8848f..17bcb46f44 100644
--- a/apps/pos/src-tauri/Cargo.lock
+++ b/apps/pos/src-tauri/Cargo.lock
@@ -33,6 +33,12 @@
 ]

 [[package]]
+name = "allocator-api2"
+version = "0.2.22"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "57b212daf2e827b1ccdd778b7eb48ba433e58cb0e4f27b43cd6b7a608425a014"
+
+[[package]]
 name = "android_log-sys"
 version = "0.3.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -69,14 +75,24 @@
 version = "0.1.0"
 dependencies = [
  "log",
+ "rust_decimal",
  "serde",
  "serde_json",
+ "sqlx",
+ "sqlx-sqlite",
  "tauri",
  "tauri-build",
  "tauri-plugin-log",
+ "uuid",
 ]

 [[package]]
+name = "arrayvec"
+version = "0.7.9"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "47a64a0fd06e123e9e3cf3ad01432af17dcab8185e8023edcf184fe696f9675d"
+
+[[package]]
 name = "async-channel"
 version = "2.5.0"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -112,6 +128,15 @@
 ]

 [[package]]
+name = "atoi"
+version = "2.0.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "f28d99ec8bfea296261ca1af174f24225171fea9664ba9003cbebee704810528"
+dependencies = [
+ "num-traits",
+]
+
+[[package]]
 name = "atomic-waker"
 version = "1.1.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -131,11 +156,23 @@

 [[package]]
 name = "base64"
+version = "0.22.1"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "72b3254f16251a8381aa12e40e3c4d2f0199f8c6508fbecb9d91f575e0fbb8c6"
+
+[[package]]
+name = "base64"
 version = "0.23.1"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "ac07cdecf99051d9a5238b80f35af32cdeba5b336e55d957b318b50137e18da5"

 [[package]]
+name = "base64ct"
+version = "1.8.3"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "2af50177e190e07a26ab74f8b1efbfe2ef87da2116221318cb1c2e82baf7de06"
+
+[[package]]
 name = "bit-set"
 version = "0.11.1"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -161,6 +198,15 @@

 [[package]]
 name = "block-buffer"
+version = "0.10.4"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "3078c7629b62d3f0439517fa394996acacc5cbc91c5a20d8c658e77abd503a71"
+dependencies = [
+ "generic-array",
+]
+
+[[package]]
+name = "block-buffer"
 version = "0.12.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "b0f73270c90b44a606fe795a9343b4dcdde2ba004e100a2657480afc6c70dfd7"
@@ -178,6 +224,30 @@
 ]

 [[package]]
+name = "borsh"
+version = "1.9.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "8a1f4a482976d8fcdf7c3077aace5d52caadd1a736cd79dbceeb339a934c6706"
+dependencies = [
+ "borsh-derive",
+ "bytes",
+ "cfg_aliases",
+]
+
+[[package]]
+name = "borsh-derive"
+version = "1.9.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "b1a69e8200f49ed7aa75b19107fae0a78aaf87356cb2383f959e4933a22f44c5"
+dependencies = [
+ "once_cell",
+ "proc-macro-crate",
+ "proc-macro2",
+ "quote",
+ "syn 3.0.10",
+]
+
+[[package]]
 name = "brotli"
 version = "9.1.5"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -345,6 +415,12 @@
 checksum = "4e7648175b45a9a48536d676f68d918270699102aa8dab5496df06904c914600"

 [[package]]
+name = "cfg_aliases"
+version = "0.2.2"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "f079e83a288787bcd14a6aea84cee5c87a67c5a3e660c30f557a3d24761b3527"
+
+[[package]]
 name = "chrono"
 version = "0.4.46"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -377,6 +453,12 @@

 [[package]]
 name = "const-oid"
+version = "0.9.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "c2459377285ad874054d797f3ccebf984978aa39129f6eafde5cdc8315b612f8"
+
+[[package]]
+name = "const-oid"
 version = "0.10.3"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "be95d4a884358a21a199689323c29e9256b4a1b315e22f183d155422041d3a9a"
@@ -433,6 +515,15 @@

 [[package]]
 name = "cpufeatures"
+version = "0.2.17"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "59ed5838eebb26a2bb2e58f6d5b5316989ae9d08bab10e0e6d103e656d1b0280"
+dependencies = [
+ "libc",
+]
+
+[[package]]
+name = "cpufeatures"
 version = "0.3.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "792875f53bfca91efff5671af88fdc4e2522c9f2252002f23045316c3aaaba4f"
@@ -441,6 +532,21 @@
 ]

 [[package]]
+name = "crc"
+version = "3.4.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "5eb8a2a1cd12ab0d987a5d5e825195d372001a4094a0376319d5a0ad71c1ba0d"
+dependencies = [
+ "crc-catalog",
+]
+
+[[package]]
+name = "crc-catalog"
+version = "2.5.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "217698eaf96b4a3f0bc4f3662aaa55bdf913cd54d7204591faa790070c6d0853"
+
+[[package]]
 name = "crc32fast"
 version = "1.5.6"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -459,6 +565,15 @@
 ]

 [[package]]
+name = "crossbeam-queue"
+version = "0.3.14"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "03e8bd762f7479489c70ed6c768ddca99d7296857de437a68dcb2a94365b3fae"
+dependencies = [
+ "crossbeam-utils",
+]
+
+[[package]]
 name = "crossbeam-utils"
 version = "0.8.23"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -466,6 +581,16 @@

 [[package]]
 name = "crypto-common"
+version = "0.1.7"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "78c8292055d1c1df0cce5d180393dc8cce0abec0a7102adb6c7b1eef6016d60a"
+dependencies = [
+ "generic-array",
+ "typenum",
+]
+
+[[package]]
+name = "crypto-common"
 version = "0.2.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "ce6e4c961d6cd6c9a86db418387425e8bdeaf05b3c8bc1411e6dca4c252f1453"
@@ -551,6 +676,17 @@
 ]

 [[package]]
+name = "der"
+version = "0.7.10"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "e7c1832837b905bbfb5101e07cc24c8deddf52f93225eee6ead5f4d63d53ddcb"
+dependencies = [
+ "const-oid 0.9.6",
+ "pem-rfc7468",
+ "zeroize",
+]
+
+[[package]]
 name = "deranged"
 version = "0.5.9"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -582,13 +718,25 @@

 [[package]]
 name = "digest"
+version = "0.10.7"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "9ed9a281f7bc9b7576e61468ba615a66a5c8cfdff42420a70aa82701a3b1e292"
+dependencies = [
+ "block-buffer 0.10.4",
+ "const-oid 0.9.6",
+ "crypto-common 0.1.7",
+ "subtle",
+]
+
+[[package]]
+name = "digest"
 version = "0.11.3"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "f1dd6dbb5841937940781866fa1281a1ff7bd3bf827091440879f9994983d5c2"
 dependencies = [
- "block-buffer",
- "const-oid",
- "crypto-common",
+ "block-buffer 0.12.2",
+ "const-oid 0.10.3",
+ "crypto-common 0.2.2",
 ]

 [[package]]
@@ -666,7 +814,7 @@
 dependencies = [
  "bit-set",
  "cssparser",
- "foldhash",
+ "foldhash 0.2.0",
  "html5ever",
  "precomputed-hash",
  "selectors",
@@ -674,6 +822,12 @@
 ]

 [[package]]
+name = "dotenvy"
+version = "0.15.7"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "1aaf95b3e5c8f23aa320147307562d361db0ae0d51242340f558153b4eb2439b"
+
+[[package]]
 name = "dpi"
 version = "0.1.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -710,6 +864,15 @@
 checksum = "d0881ea181b1df73ff77ffaaf9c7544ecc11e82fba9b5f27b262a3c73a332555"

 [[package]]
+name = "either"
+version = "1.19.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "0e9c71c2167ca323c882b99918929403426e2373ea17242ff5653e0d5e1058be"
+dependencies = [
+ "serde",
+]
+
+[[package]]
 name = "embed-resource"
 version = "3.0.12"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -757,6 +920,17 @@
 ]

 [[package]]
+name = "etcetera"
+version = "0.8.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "136d1b5283a1ab77bd9257427ffd09d8667ced0570b6f938942bc7568ed5b943"
+dependencies = [
+ "cfg-if",
+ "home",
+ "windows-sys 0.48.0",
+]
+
+[[package]]
 name = "event-listener"
 version = "5.4.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -828,6 +1002,17 @@
 ]

 [[package]]
+name = "flume"
+version = "0.11.1"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "da0e4dd2a88388a1f4ccc7c9ce104604dab68d9f408dc34cd45823d5a9069095"
+dependencies = [
+ "futures-core",
+ "futures-sink",
+ "spin",
+]
+
+[[package]]
 name = "fnv"
 version = "1.0.7"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -835,6 +1020,12 @@

 [[package]]
 name = "foldhash"
+version = "0.1.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "d9c4f5dac5e15c24eb999c26181a6ca40b39fe946cbe4c263c7209467bc83af2"
+
+[[package]]
+name = "foldhash"
 version = "0.2.0"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "77ce24cb58228fbb8aa041425bb1050850ac19177686ea6e0f41a70416f56fdb"
@@ -882,6 +1073,7 @@
 checksum = "b1f9e3d69d39e4862ffed03ed071a76f9a13ba1d9109d355b0f0aa6b15e393c4"
 dependencies = [
  "futures-core",
+ "futures-sink",
 ]

 [[package]]
@@ -902,6 +1094,17 @@
 ]

 [[package]]
+name = "futures-intrusive"
+version = "0.5.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "1d930c203dd0b6ff06e0201a4a2fe9149b43c684fd4420555b26d21b1a02956f"
+dependencies = [
+ "futures-core",
+ "lock_api",
+ "parking_lot",
+]
+
+[[package]]
 name = "futures-io"
 version = "0.3.34"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -1046,6 +1249,27 @@
 ]

 [[package]]
+name = "generic-array"
+version = "0.14.7"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "85649ca51fd72272d7821adaf274ad91c288277713d9c18820d8499a7ff69e9a"
+dependencies = [
+ "typenum",
+ "version_check",
+]
+
+[[package]]
+name = "getrandom"
+version = "0.2.17"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "ff2abc00be7fca6ebc474524697ae276ad847ad0a6b3faa4bcb027e9a4614ad0"
+dependencies = [
+ "cfg-if",
+ "libc",
+ "wasi",
+]
+
+[[package]]
 name = "getrandom"
 version = "0.3.4"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -1217,11 +1441,31 @@

 [[package]]
 name = "hashbrown"
+version = "0.15.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "9229cfe53dfd69f0609a49f65461bd93001ea1ef889cd5529dd176593f5338a1"
+dependencies = [
+ "allocator-api2",
+ "equivalent",
+ "foldhash 0.1.5",
+]
+
+[[package]]
+name = "hashbrown"
 version = "0.17.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "735eaa21a6a5ffb2e84362faaeb90c05ba8e19797ca30428478cb6ea3a4921bc"

 [[package]]
+name = "hashlink"
+version = "0.10.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "7382cf6263419f2d8df38c55d7da83da5c18aef87fc7a7fc1fb1e344edfe14c1"
+dependencies = [
+ "hashbrown 0.15.5",
+]
+
+[[package]]
 name = "heck"
 version = "0.5.0"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -1234,6 +1478,33 @@
 checksum = "7f24254aa9a54b5c858eaee2f5bccdb46aaf0e486a595ed5fd8f86ba55232a70"

 [[package]]
+name = "hkdf"
+version = "0.12.4"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "7b5f8eb2ad728638ea2c7d47a21db23b7b58a72ed6a38256b8a1849f15fbbdf7"
+dependencies = [
+ "hmac",
+]
+
+[[package]]
+name = "hmac"
+version = "0.12.1"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "6c49c37c09c17a53d937dfbb742eb3a961d65a994e6bcdcf37e7399d0cc8ab5e"
+dependencies = [
+ "digest 0.10.7",
+]
+
+[[package]]
+name = "home"
+version = "0.5.12"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "cc627f471c528ff0c4a49e1d5e60450c8f6461dd6d10ba9dcd3a61d3dff7728d"
+dependencies = [
+ "windows-sys 0.61.2",
+]
+
+[[package]]
 name = "html5ever"
 version = "0.40.1"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -1739,6 +2010,15 @@
 ]

 [[package]]
+name = "lazy_static"
+version = "1.5.1"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "20870f649af7073d53e38067b2a84312175d56ea15217e1b15bc83506ec50afb"
+dependencies = [
+ "spin",
+]
+
+[[package]]
 name = "libappindicator"
 version = "0.10.0"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -1784,12 +2064,32 @@
 ]

 [[package]]
+name = "libm"
+version = "0.2.16"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "b6d2cec3eae94f9f509c767b45932f1ada8350c4bdb85af2fcab4a3c14807981"
+
+[[package]]
 name = "libredox"
 version = "0.1.25"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "61ff90caf6077a803a240f62fdbe88645a890bbca49ef8174c3cb0404362171d"
 dependencies = [
+ "bitflags",
  "libc",
+ "plain",
+ "redox_syscall 0.9.5",
+]
+
+[[package]]
+name = "libsqlite3-sys"
+version = "0.30.1"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "2e99fb7a497b1e3339bc746195567ed8d3e24945ecd636e3619d20b9de9e9149"
+dependencies = [
+ "cc",
+ "pkg-config",
+ "vcpkg",
 ]

 [[package]]
@@ -1831,6 +2131,16 @@
 ]

 [[package]]
+name = "md-5"
+version = "0.10.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "d89e7ee0cfbedfc4da3340218492196241d89eefb6dab27de5df917a6d2e78cf"
+dependencies = [
+ "cfg-if",
+ "digest 0.10.7",
+]
+
+[[package]]
 name = "memchr"
 version = "2.8.4"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -1942,18 +2252,54 @@
 checksum = "650eef8c711430f1a879fdd01d4745a7deea475becfb90269c06775983bbf086"

 [[package]]
+name = "num-bigint-dig"
+version = "0.8.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "e661dda6640fad38e827a6d4a310ff4763082116fe217f279885c97f511bb0b7"
+dependencies = [
+ "lazy_static",
+ "libm",
+ "num-integer",
+ "num-iter",
+ "num-traits",
+ "rand 0.8.8",
+ "smallvec",
+ "zeroize",
+]
+
+[[package]]
 name = "num-conv"
 version = "0.2.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "521739c6d2bac4aa25192232afe6841231376b2b26d4d9fae5ecf8ca5772e441"

 [[package]]
+name = "num-integer"
+version = "0.1.47"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "7ce2d95d4b3734dc35aa2f45e1aa22cd416814592a4f9d9205e11affd5b8e10b"
+dependencies = [
+ "num-traits",
+]
+
+[[package]]
+name = "num-iter"
+version = "0.1.46"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "c92800bd69a1eac91786bcfe9da64a897eb72911b8dc3095decbd07429e8048b"
+dependencies = [
+ "num-integer",
+ "num-traits",
+]
+
+[[package]]
 name = "num-traits"
 version = "0.2.19"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "071dfc062690e90b734c0b2273ce72ad0ffa95f0c74596bc250dcfd960262841"
 dependencies = [
  "autocfg",
+ "libm",
 ]

 [[package]]
@@ -2242,12 +2588,21 @@
 dependencies = [
  "cfg-if",
  "libc",
- "redox_syscall",
+ "redox_syscall 0.5.18",
  "smallvec",
  "windows-link 0.2.1",
 ]

 [[package]]
+name = "pem-rfc7468"
+version = "0.7.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "88b39c9bfcfc231068454382784bb460aae594343fb030d46e9f50a645418412"
+dependencies = [
+ "base64ct",
+]
+
+[[package]]
 name = "percent-encoding"
 version = "2.3.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2313,12 +2668,39 @@
 checksum = "f120c8d5021b34abd2f2ffd7ee96687cbcd6c54a3e68d86b6169f4a5cd480ffe"

 [[package]]
+name = "pkcs1"
+version = "0.7.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "c8ffb9f10fa047879315e6625af03c164b16962a5368d724ed16323b68ace47f"
+dependencies = [
+ "der",
+ "pkcs8",
+ "spki",
+]
+
+[[package]]
+name = "pkcs8"
+version = "0.10.2"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "f950b2377845cebe5cf8b5165cb3cc1a5e0fa5cfa3e1f7f55707d8fd82e0a7b7"
+dependencies = [
+ "der",
+ "spki",
+]
+
+[[package]]
 name = "pkg-config"
 version = "0.3.34"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "f6b464fbc74e149a392436b17d523f769e057cb6877f6a5c4618bc6f11800548"

 [[package]]
+name = "plain"
+version = "0.2.3"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "b4596b6d070b27117e987119b4dac604f3c58cfb0b191112e24771b2faeac1a6"
+
+[[package]]
 name = "plist"
 version = "1.10.5"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2375,6 +2757,15 @@
 checksum = "4a6394b9e965e73d0a289ee54f589087e2c676aedf60885baf52c76b771e4958"

 [[package]]
+name = "ppv-lite86"
+version = "0.2.21"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "85eae3c4ed2f50dcfe72643da4befc30deadb458a9b590d720cde2f2b1e97da9"
+dependencies = [
+ "zerocopy",
+]
+
+[[package]]
 name = "precomputed-hash"
 version = "0.1.1"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2429,6 +2820,65 @@
 checksum = "985ede7b27e96936c369ba18787c9178af0ef38d130792fc88e936242a7071c4"

 [[package]]
+name = "rand"
+version = "0.8.8"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "e058c7de0b26af77780c769414d6257830bb240f3c38477dbc2c16e5f54d6d4c"
+dependencies = [
+ "libc",
+ "rand_chacha 0.3.1",
+ "rand_core 0.6.4",
+]
+
+[[package]]
+name = "rand"
+version = "0.9.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "b9ef1d0d795eb7d84685bca4f72f3649f064e6641543d3a8c415898726a57b41"
+dependencies = [
+ "rand_chacha 0.9.0",
+ "rand_core 0.9.5",
+]
+
+[[package]]
+name = "rand_chacha"
+version = "0.3.1"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "e6c10a63a0fa32252be49d21e7709d4d4baf8d231c2dbce1eaa8141b9b127d88"
+dependencies = [
+ "ppv-lite86",
+ "rand_core 0.6.4",
+]
+
+[[package]]
+name = "rand_chacha"
+version = "0.9.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "d3022b5f1df60f26e1ffddd6c66e8aa15de382ae63b3a0c1bfc0e4d3e3f325cb"
+dependencies = [
+ "ppv-lite86",
+ "rand_core 0.9.5",
+]
+
+[[package]]
+name = "rand_core"
+version = "0.6.4"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "ec0be4795e2f6a28069bec0b5ff3e2ac9bafc99e6a9a7dc3547996c5c816922c"
+dependencies = [
+ "getrandom 0.2.17",
+]
+
+[[package]]
+name = "rand_core"
+version = "0.9.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "76afc826de14238e6e8c374ddcc1fa19e374fd8dd986b0d2af0d02377261d83c"
+dependencies = [
+ "getrandom 0.3.4",
+]
+
+[[package]]
 name = "raw-window-handle"
 version = "0.6.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2444,6 +2894,15 @@
 ]

 [[package]]
+name = "redox_syscall"
+version = "0.9.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "580c875845b41ecb1564ad1ae4703044cef774145e3d7a94dc2b3fa7c97868fd"
+dependencies = [
+ "bitflags",
+]
+
+[[package]]
 name = "redox_users"
 version = "0.5.3"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2537,6 +2996,43 @@
 ]

 [[package]]
+name = "rsa"
+version = "0.9.10"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "b8573f03f5883dcaebdfcf4725caa1ecb9c15b2ef50c43a07b816e06799bb12d"
+dependencies = [
+ "const-oid 0.9.6",
+ "digest 0.10.7",
+ "num-bigint-dig",
+ "num-integer",
+ "num-traits",
+ "pkcs1",
+ "pkcs8",
+ "rand_core 0.6.4",
+ "signature",
+ "spki",
+ "subtle",
+ "zeroize",
+]
+
+[[package]]
+name = "rust_decimal"
+version = "1.43.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "7653272e75dcac41dc199fbea6f5797633994fafd339943c06c9af16bf29cd3a"
+dependencies = [
+ "arrayvec",
+ "borsh",
+ "bytes",
+ "num-traits",
+ "rand 0.8.8",
+ "rand 0.9.5",
+ "serde",
+ "serde_json",
+ "wasm-bindgen",
+]
+
+[[package]]
 name = "rustc-hash"
 version = "2.1.4"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2558,6 +3054,12 @@
 checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"

 [[package]]
+name = "ryu"
+version = "1.0.23"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "9774ba4a74de5f7b1c1451ed6cd5285a32eddb5cccb8cc655a4e50009e06477f"
+
+[[package]]
 name = "same-file"
 version = "1.0.6"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2737,6 +3239,18 @@
 ]

 [[package]]
+name = "serde_urlencoded"
+version = "0.7.1"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "d3491c14715ca2294c4d6a88f15e84739788c1d030eed8c110436aafdaa2f3fd"
+dependencies = [
+ "form_urlencoded",
+ "itoa",
+ "ryu",
+ "serde",
+]
+
+[[package]]
 name = "serde_with"
 version = "3.25.0"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2802,14 +3316,36 @@
 ]

 [[package]]
+name = "sha1"
+version = "0.10.7"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "a978451301f4db1d02937a4ab3ccce137717b81826e79b7d49ffe3244a13c3b8"
+dependencies = [
+ "cfg-if",
+ "cpufeatures 0.2.17",
+ "digest 0.10.7",
+]
+
+[[package]]
+name = "sha2"
+version = "0.10.9"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "a7507d819769d01a365ab707794a4084392c824f54a7a6a7862f8c3d0892b283"
+dependencies = [
+ "cfg-if",
+ "cpufeatures 0.2.17",
+ "digest 0.10.7",
+]
+
+[[package]]
 name = "sha2"
 version = "0.11.3"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "820083d430c52864bf834423fc988cbcf61685d6f9d22a765a64e3f6cfe3521c"
 dependencies = [
  "cfg-if",
- "cpufeatures",
- "digest",
+ "cpufeatures 0.3.2",
+ "digest 0.11.3",
 ]

 [[package]]
@@ -2819,6 +3355,16 @@
 checksum = "f8fadd59c855ef2080decdef8ff161eb6661b86933c9d82e5ba29dc602a55aba"

 [[package]]
+name = "signature"
+version = "2.2.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "77549399552de45a898a580c1b41d445bf730df867cc44e6c0233bbc4b8329de"
+dependencies = [
+ "digest 0.10.7",
+ "rand_core 0.6.4",
+]
+
+[[package]]
 name = "simd-adler32"
 version = "0.3.10"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2841,6 +3387,9 @@
 version = "1.16.6"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "3244542535d5de959d90ec55d1b5ff0fd2bb7b1310223907d5f11932847f7b59"
+dependencies = [
+ "serde",
+]

 [[package]]
 name = "socket2"
@@ -2867,7 +3416,7 @@
  "objc2-foundation",
  "objc2-quartz-core",
  "raw-window-handle",
- "redox_syscall",
+ "redox_syscall 0.5.18",
  "tracing",
  "wasm-bindgen",
  "web-sys",
@@ -2901,6 +3450,213 @@
 ]

 [[package]]
+name = "spin"
+version = "0.9.9"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "3763264f6b73151db08c50ff20d7d8a0b8796e021cdea7ceedad07b80155fa0e"
+dependencies = [
+ "lock_api",
+]
+
+[[package]]
+name = "spki"
+version = "0.7.3"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "d91ed6c858b01f942cd56b37a94b3e0a1798290327d1236e4d9cf4eaca44d29d"
+dependencies = [
+ "base64ct",
+ "der",
+]
+
+[[package]]
+name = "sqlx"
+version = "0.8.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "1fefb893899429669dcdd979aff487bd78f4064e5e7907e4269081e0ef7d97dc"
+dependencies = [
+ "sqlx-core",
+ "sqlx-macros",
+ "sqlx-mysql",
+ "sqlx-postgres",
+ "sqlx-sqlite",
+]
+
+[[package]]
+name = "sqlx-core"
+version = "0.8.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "ee6798b1838b6a0f69c007c133b8df5866302197e404e8b6ee8ed3e3a5e68dc6"
+dependencies = [
+ "base64 0.22.1",
+ "bytes",
+ "crc",
+ "crossbeam-queue",
+ "either",
+ "event-listener",
+ "futures-core",
+ "futures-intrusive",
+ "futures-io",
+ "futures-util",
+ "hashbrown 0.15.5",
+ "hashlink",
+ "indexmap 2.14.2",
+ "log",
+ "memchr",
+ "once_cell",
+ "percent-encoding",
+ "serde",
+ "serde_json",
+ "sha2 0.10.9",
+ "smallvec",
+ "thiserror 2.0.21",
+ "tokio",
+ "tokio-stream",
+ "tracing",
+ "url",
+]
+
+[[package]]
+name = "sqlx-macros"
+version = "0.8.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "a2d452988ccaacfbf5e0bdbc348fb91d7c8af5bee192173ac3636b5fb6e6715d"
+dependencies = [
+ "proc-macro2",
+ "quote",
+ "sqlx-core",
+ "sqlx-macros-core",
+ "syn 2.0.119",
+]
+
+[[package]]
+name = "sqlx-macros-core"
+version = "0.8.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "19a9c1841124ac5a61741f96e1d9e2ec77424bf323962dd894bdb93f37d5219b"
+dependencies = [
+ "dotenvy",
+ "either",
+ "heck",
+ "hex",
+ "once_cell",
+ "proc-macro2",
+ "quote",
+ "serde",
+ "serde_json",
+ "sha2 0.10.9",
+ "sqlx-core",
+ "sqlx-mysql",
+ "sqlx-postgres",
+ "sqlx-sqlite",
+ "syn 2.0.119",
+ "tokio",
+ "url",
+]
+
+[[package]]
+name = "sqlx-mysql"
+version = "0.8.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "aa003f0038df784eb8fecbbac13affe3da23b45194bd57dba231c8f48199c526"
+dependencies = [
+ "atoi",
+ "base64 0.22.1",
+ "bitflags",
+ "byteorder",
+ "bytes",
+ "crc",
+ "digest 0.10.7",
+ "dotenvy",
+ "either",
+ "futures-channel",
+ "futures-core",
+ "futures-io",
+ "futures-util",
+ "generic-array",
+ "hex",
+ "hkdf",
+ "hmac",
+ "itoa",
+ "log",
+ "md-5",
+ "memchr",
+ "once_cell",
+ "percent-encoding",
+ "rand 0.8.8",
+ "rsa",
+ "serde",
+ "sha1",
+ "sha2 0.10.9",
+ "smallvec",
+ "sqlx-core",
+ "stringprep",
+ "thiserror 2.0.21",
+ "tracing",
+ "whoami",
+]
+
+[[package]]
+name = "sqlx-postgres"
+version = "0.8.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "db58fcd5a53cf07c184b154801ff91347e4c30d17a3562a635ff028ad5deda46"
+dependencies = [
+ "atoi",
+ "base64 0.22.1",
+ "bitflags",
+ "byteorder",
+ "crc",
+ "dotenvy",
+ "etcetera",
+ "futures-channel",
+ "futures-core",
+ "futures-util",
+ "hex",
+ "hkdf",
+ "hmac",
+ "home",
+ "itoa",
+ "log",
+ "md-5",
+ "memchr",
+ "once_cell",
+ "rand 0.8.8",
+ "serde",
+ "serde_json",
+ "sha2 0.10.9",
+ "smallvec",
+ "sqlx-core",
+ "stringprep",
+ "thiserror 2.0.21",
+ "tracing",
+ "whoami",
+]
+
+[[package]]
+name = "sqlx-sqlite"
+version = "0.8.6"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "c2d12fe70b2c1b4401038055f90f151b78208de1f9f89a7dbfd41587a10c3eea"
+dependencies = [
+ "atoi",
+ "flume",
+ "futures-channel",
+ "futures-core",
+ "futures-executor",
+ "futures-intrusive",
+ "futures-util",
+ "libsqlite3-sys",
+ "log",
+ "percent-encoding",
+ "serde",
+ "serde_urlencoded",
+ "sqlx-core",
+ "thiserror 2.0.21",
+ "tracing",
+ "url",
+]
+
+[[package]]
 name = "stable_deref_trait"
 version = "1.2.1"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -2937,12 +3693,29 @@
 ]

 [[package]]
+name = "stringprep"
+version = "0.1.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "7b4df3d392d81bd458a8a621b8bffbd2302a12ffe288a9d931670948749463b1"
+dependencies = [
+ "unicode-bidi",
+ "unicode-normalization",
+ "unicode-properties",
+]
+
+[[package]]
 name = "strsim"
 version = "0.11.1"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "7da8b5736845d9f2fcb837ea5d9e2628564b3b043a70948a3f0b778838c5fb4f"

 [[package]]
+name = "subtle"
+version = "2.6.1"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "13c2bddecc57b384dee18652358fb23172facb8a2c51ccc10d74c157bdea3292"
+
+[[package]]
 name = "swift-rs"
 version = "1.0.9"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -3166,7 +3939,7 @@
  "quote",
  "semver",
  "serde_json",
- "sha2",
+ "sha2 0.11.3",
  "syn 2.0.119",
  "tauri-utils",
  "thiserror 2.0.21",
@@ -3436,6 +4209,17 @@
 ]

 [[package]]
+name = "tokio-stream"
+version = "0.1.19"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "a3d06f0b082ba57c26b79407372e57cf2a1e28124f78e9479fe80322cf53420b"
+dependencies = [
+ "futures-core",
+ "pin-project-lite",
+ "tokio",
+]
+
+[[package]]
 name = "tokio-util"
 version = "0.7.20"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -3550,11 +4334,24 @@
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "63e71662fa4b2a2c3a26f570f037eb95bb1f85397f3cd8076caed2f026a6d100"
 dependencies = [
+ "log",
  "pin-project-lite",
+ "tracing-attributes",
  "tracing-core",
 ]

 [[package]]
+name = "tracing-attributes"
+version = "0.1.31"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "7490cfa5ec963746568740651ac6781f701c9c5ea257c58e057f3ba8cf69e8da"
+dependencies = [
+ "proc-macro2",
+ "quote",
+ "syn 2.0.119",
+]
+
+[[package]]
 name = "tracing-core"
 version = "0.1.36"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -3603,12 +4400,33 @@
 checksum = "b6f5e870be6c3b371b77fe0ee0bafb859fa4964b4404c27de1d380043c4dda20"

 [[package]]
+name = "unicode-bidi"
+version = "0.3.18"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "5c1cb5db39152898a79168971543b1cb5020dff7fe43c8dc468b0885f5e29df5"
+
+[[package]]
 name = "unicode-ident"
 version = "1.0.27"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "a2c754d6c33795a1c324727428e5a7dedb5b06195f9890bdbcba760d3e246563"

 [[package]]
+name = "unicode-normalization"
+version = "0.1.26"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "75cd3fb03d5288b3ba9a1ee103ac7e9cbb59f0b03d64f8ddfcc04dd42758a85d"
+dependencies = [
+ "tinyvec",
+]
+
+[[package]]
+name = "unicode-properties"
+version = "0.1.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "993ad287eb20e8ba755312801cfe1413e0f25d604075863acaddca10b04c1833"
+
+[[package]]
 name = "unicode-segmentation"
 version = "1.14.0"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -3667,6 +4485,12 @@
 ]

 [[package]]
+name = "vcpkg"
+version = "0.2.15"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "accd4ea62f7bb7a82fe23066fb0957d48ef677f6eeb8215f372f52e48bb32426"
+
+[[package]]
 name = "version-compare"
 version = "0.2.1"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -3733,6 +4557,12 @@
 ]

 [[package]]
+name = "wasite"
+version = "0.1.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "b8dad83b4f25e74f184f64c43b150b91efe7647395b42289f38e50566d82855b"
+
+[[package]]
 name = "wasm-bindgen"
 version = "0.2.130"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -3740,6 +4570,7 @@
 dependencies = [
  "cfg-if",
  "rustversion",
+ "serde",
  "wasm-bindgen-macro",
  "wasm-bindgen-shared",
 ]
@@ -3911,6 +4742,16 @@
 ]

 [[package]]
+name = "whoami"
+version = "1.6.1"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "5d4a4db5077702ca3015d3d02d74974948aba2ad9e12ab7df718ee64ccd7e97d"
+dependencies = [
+ "libredox",
+ "wasite",
+]
+
+[[package]]
 name = "winapi"
 version = "0.3.9"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -4070,7 +4911,16 @@
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "75283be5efb2831d37ea142365f009c02ec203cd29a3ebecbc093d52315b66d0"
 dependencies = [
- "windows-targets",
+ "windows-targets 0.42.2",
+]
+
+[[package]]
+name = "windows-sys"
+version = "0.48.0"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "677d2418bec65e3338edb076e806bc1ec15693c5d0104683f2efe857f61056a9"
+dependencies = [
+ "windows-targets 0.48.5",
 ]

 [[package]]
@@ -4097,13 +4947,28 @@
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "8e5180c00cd44c9b1c88adb3693291f1cd93605ded80c250a75d472756b4d071"
 dependencies = [
- "windows_aarch64_gnullvm",
- "windows_aarch64_msvc",
- "windows_i686_gnu",
- "windows_i686_msvc",
- "windows_x86_64_gnu",
- "windows_x86_64_gnullvm",
- "windows_x86_64_msvc",
+ "windows_aarch64_gnullvm 0.42.2",
+ "windows_aarch64_msvc 0.42.2",
+ "windows_i686_gnu 0.42.2",
+ "windows_i686_msvc 0.42.2",
+ "windows_x86_64_gnu 0.42.2",
+ "windows_x86_64_gnullvm 0.42.2",
+ "windows_x86_64_msvc 0.42.2",
+]
+
+[[package]]
+name = "windows-targets"
+version = "0.48.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "9a2fa6e2155d7247be68c096456083145c183cbbbc2764150dda45a87197940c"
+dependencies = [
+ "windows_aarch64_gnullvm 0.48.5",
+ "windows_aarch64_msvc 0.48.5",
+ "windows_i686_gnu 0.48.5",
+ "windows_i686_msvc 0.48.5",
+ "windows_x86_64_gnu 0.48.5",
+ "windows_x86_64_gnullvm 0.48.5",
+ "windows_x86_64_msvc 0.48.5",
 ]

 [[package]]
@@ -4131,42 +4996,84 @@
 checksum = "597a5118570b68bc08d8d59125332c54f1ba9d9adeedeef5b99b02ba2b0698f8"

 [[package]]
+name = "windows_aarch64_gnullvm"
+version = "0.48.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "2b38e32f0abccf9987a4e3079dfb67dcd799fb61361e53e2882c3cbaf0d905d8"
+
+[[package]]
 name = "windows_aarch64_msvc"
 version = "0.42.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "e08e8864a60f06ef0d0ff4ba04124db8b0fb3be5776a5cd47641e942e58c4d43"

 [[package]]
+name = "windows_aarch64_msvc"
+version = "0.48.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "dc35310971f3b2dbbf3f0690a219f40e2d9afcf64f9ab7cc1be722937c26b4bc"
+
+[[package]]
 name = "windows_i686_gnu"
 version = "0.42.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "c61d927d8da41da96a81f029489353e68739737d3beca43145c8afec9a31a84f"

 [[package]]
+name = "windows_i686_gnu"
+version = "0.48.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "a75915e7def60c94dcef72200b9a8e58e5091744960da64ec734a6c6e9b3743e"
+
+[[package]]
 name = "windows_i686_msvc"
 version = "0.42.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "44d840b6ec649f480a41c8d80f9c65108b92d89345dd94027bfe06ac444d1060"

 [[package]]
+name = "windows_i686_msvc"
+version = "0.48.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "8f55c233f70c4b27f66c523580f78f1004e8b5a8b659e05a4eb49d4166cca406"
+
+[[package]]
 name = "windows_x86_64_gnu"
 version = "0.42.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "8de912b8b8feb55c064867cf047dda097f92d51efad5b491dfb98f6bbb70cb36"

 [[package]]
+name = "windows_x86_64_gnu"
+version = "0.48.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "53d40abd2583d23e4718fddf1ebec84dbff8381c07cae67ff7768bbf19c6718e"
+
+[[package]]
 name = "windows_x86_64_gnullvm"
 version = "0.42.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "26d41b46a36d453748aedef1486d5c7a85db22e56aff34643984ea85514e94a3"

 [[package]]
+name = "windows_x86_64_gnullvm"
+version = "0.48.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "0b7b52767868a23d5bab768e390dc5f5c55825b6d30b86c844ff2dc7414044cc"
+
+[[package]]
 name = "windows_x86_64_msvc"
 version = "0.42.2"
 source = "registry+https://github.com/rust-lang/crates.io-index"
 checksum = "9aec5da331524158c6d1a4ac0ab1541149c0b9505fde06423b02f5ef0106b9f0"

 [[package]]
+name = "windows_x86_64_msvc"
+version = "0.48.5"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "ed94fce61571a4006852b7389a063ab983c02eb1bb37b47f8272ce92d06d9538"
+
+[[package]]
 name = "winnow"
 version = "1.0.5"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -4226,7 +5133,7 @@
  "objc2-web-kit",
  "percent-encoding",
  "raw-window-handle",
- "sha2",
+ "sha2 0.11.3",
  "soup3",
  "tao-macros",
  "thiserror 2.0.21",
@@ -4285,6 +5192,26 @@
 ]

 [[package]]
+name = "zerocopy"
+version = "0.8.66"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "cba8a86aee14fc8cc6c208af60854b3d4ab7185a9a369a12c648faa2716ff42a"
+dependencies = [
+ "zerocopy-derive",
+]
+
+[[package]]
+name = "zerocopy-derive"
+version = "0.8.66"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "f89bca3b96ceb3cfcb4572790402f977442270d252b9a8504ebc258760c55f94"
+dependencies = [
+ "proc-macro2",
+ "quote",
+ "syn 2.0.119",
+]
+
+[[package]]
 name = "zerofrom"
 version = "0.1.8"
 source = "registry+https://github.com/rust-lang/crates.io-index"
@@ -4306,6 +5233,12 @@
 ]

 [[package]]
+name = "zeroize"
+version = "1.9.2"
+source = "registry+https://github.com/rust-lang/crates.io-index"
+checksum = "85ccff8a4805aba1eaa4cd4afcd49f7557dd2cf5fd79ffc37f8959466effc5aa"
+
+[[package]]
 name = "zerotrie"
 version = "0.2.5"
 source = "registry+https://github.com/rust-lang/crates.io-index"
```

### `.agent/plan/b-02-spec.md` vs `c10ec8f3`
```diff
diff --git a/.agent/plan/b-02-spec.md b/.agent/plan/b-02-spec.md
new file mode 100644
index 0000000000..329170f7cc
--- /dev/null
+++ b/.agent/plan/b-02-spec.md
@@ -0,0 +1,502 @@
+# b-02 Spec — Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi
+
+Batch ID: b-02 | Status: AWAITING_GOLDFISH | Depends on: b-01 (locked PosApi contract)
+Scout digest: .agent/plan/b-02-scout.md
+
+---
+
+## 1. Context, Scope Fence & Local References
+
+**Target Box:** `apps/pos/src-tauri` (Rust Tauri backend) + `apps/pos/src/services/posApi.ts` (TauriPosApi delegation only).
+
+**Locked contract (must not drift):** `apps/pos/src/services/posApi.ts` interfaces
+`Product, CartItem, HeldBill, Invoice, Customer, KhataEntry, StockInsight,
+Result<T, PosApiError>` and the `PosApi` interface (19 methods), `PosApiErrorCode`,
+`MAX_HELD_BILLS=3`, `MAX_CART_ITEMS=200`, `MAX_PRODUCTS=10000`, `MAX_INVOICES=1000`,
+`GST_RATES_BPS=[0,500,1200,1800,2800]`, `lineGrossPaise`, `lineGstPaiseFor`.
+Only `TauriPosApi` stub methods are replaced — each delegates to a `#[tauri::command]`
+via `@tauri-apps/api/core` `invoke()`. UI components never import `@tauri-apps/api`.
+
+**justfile recipes:** `check` (tsc --noEmit + cargo check), `test-e2e` (VITE_POS_MODE=mock playwright test),
+`verify` (check + test-e2e + cargo test in src-tauri).
+
+**Local references:** `.agent/plan/b-02-scout.md`, `.agent/plan/INDEX.md`,
+`.agent/skill/pos-ui-astryx/SKILL.md` (out of scope), `apps/pos/AGENTS.md` (Astryx UI,
+out of scope). No Scout model configured in AGENTS.md → digest gathered directly.
+
+**Allowed dependencies to add:** `sqlx` (SQLite runtime + migrations), `uuid` (v4), `rust_decimal`
+(exact money math). Keep `serde`, `tauri`, `tauri-plugin-log`, `tauri-build`.
+Frontend: add `@tauri-apps/api/core` only inside `TauriPosApi`.
+
+**Forbidden scope (deferred to b-03+):** Camera barcode scanner, Bluetooth thermal printer,
+WhatsApp sharing, Google OAuth/Drive upload, Ed25519 licensing. No raw file-copy backup.
+
+---
+
+## 2. Locked Decisions & Invariants Table
+
+| ID | Decision | Rationale | Enforced In |
+|----|----------|-----------|-------------|
+| ID-01 | Zero UI/Contract Drift: posApi.ts interfaces unchanged | Parity with b-01; UI never imports Tauri API | posApi.ts (TauriPosApi only) |
+| ID-02 | TauriPosApi delegates each method to `#[tauri::command]` via `invoke()` with command names matching 1:1; struct args wrapped `{ p }` / `{ input }` | Bridge UI↔Rust backend (Tauri v2) | TauriPosApi + lib.rs commands |
+| ID-03 | SQLite + sqlx; migrations live in `apps/pos/src-tauri/migrations/` | Persistence layer | Cargo.toml, migrations/ |
+| ID-04 | `foreign_keys(true)` via `SqliteConnectOptions` on **every** pooled connection; `journal_mode=WAL` applied/asserted only for file-backed DBs (in-memory `:memory:` pools skip WAL — journal stays `memory`; capped at `max_connections(1)`) | Integrity + concurrency; WAL panics on `:memory:` if asserted | init_db / connection open |
+| ID-05 | UUID v4 string PKs + `updated_at` / `device_id` metadata on core tables | Multi-device sync readiness | Schema migrations |
+| ID-06 | `stock_ledger` append-only: purchase, sale, return, adjustment, wastage | Auditable stock history | Schema + code (no DELETE) |
+| ID-07 | All money as INTEGER paise (i64); rust_decimal / exact integer arithmetic; b-01 formulas | Exact GST/paise parity | Rust handlers + tests |
+| ID-08 | Mirror b-01 boundary validations; all PosApiErrorCode values; roundOffPaise signed; qty f64; enums snake_case IPC | Consistent error surface | Rust handlers + IPC |
+| ID-09 | Oversell allowed; advance payment allowed; `daysLeft: Option<f64>` (None when velocity=0.0, clamp Some(0.0) when stockQty<=0.0) | b-01 behavior parity | checkout / listInsights |
+| ID-10 | Checkout wrapped in ONE atomic sqlx transaction: read cart lines server-side, compute totals server-side, charge_khata only for CreditKhata | Atomicity + correct credit semantics | checkout command |
+| ID-11 | `backup_database(state: &DbState, dest_path)` via SQLite `VACUUM INTO` (never raw file copy); typed error if invalid dest; integrity verified in cargo test | Safe backups + testable without Tauri runtime | backup fn + tests |
+| ID-12 | Thin-wrapper pattern: core async fns take `&DbState`; `#[tauri::command]` delegates | cargo test can exercise every handler directly | lib.rs commands |
+| ID-13 | Verification gate: `just verify` must pass (tests + check + test-e2e) | Quality gate | justfile / CI |
+| ID-14 | Non-goals: camera scanner, Bluetooth printer, WhatsApp, Google OAuth/Drive, Ed25519 licensing | Deferred to b-03+ | — |
+
+---
+
+## 3. Signatures & Concrete Usage Examples
+
+### 3.1 TypeScript contract (locked, verbatim reference — do not edit)
+`Result<T, E> = { ok: true, value: T } | { ok: false, error: E }`
+`PosApiErrorCode = 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode' | 'not_found' | 'empty_cart' | 'customer_required' | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented'`
+`PosApiError = { readonly code: PosApiErrorCode; readonly message: string }`
+`Product { id, name, sku, unit, unitPricePaise, mrpPaise, gstRateBps, stockQty, lowThreshold, costPaise }`
+`CartItem { productId, qty, unitPricePaise }`
+`HeldBill { id, label, items: CartItem[], createdAt, customerId? }`
+`Customer { id, name, phone, creditBalancePaise }`
+`KhataEntry { id, customerId, amountPaise, kind: 'charge'|'payment', note, createdAt }`
+`Invoice { id, items, subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, roundOffPaise, discountPaise, paymentMode, customerId?, createdAt }`
+`StockInsight { productId, revenuePaise, grossMarginPaise, daysLeft: number|null, lastSoldAt? }`
+`PosApi` interface: **19 methods** (listProducts, addProduct, updateProduct, getProduct, stockIn,
+listCustomers, recordPayment, listKhata, listCart, addToCart, updateCartItem, removeCartItem,
+clearCart, listHeldBills, holdBill, recallHeldBill, deleteHeldBill, checkout, listInsights).
+`lineGrossPaise(item) = Math.round(unitPricePaise * qty)`
+`lineGstPaiseFor(grossPaise, gstRateBps) = Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps))`
+
+### 3.2 TauriPosApi (TS) — delegate via invoke(), command names match Rust 1:1
+```ts
+import { invoke } from '@tauri-apps/api/core'
+// struct args wrapped to match exact Rust parameter names:
+return invoke<PosResult<Product>>('product_add', { p }).then(...)
+return invoke<PosResult<Invoice>>('checkout', { input }).then(...)
+// primitive camelCase args bind automatically to Rust snake_case params in Tauri v2:
+return invoke<PosResult<Product[]>>('product_list', {}).then(...)
+return invoke<PosResult<Product>>('stock_in', { productId, qty }).then(...)
+return invoke<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note }).then(...)
+return invoke<PosResult<CartItem[]>>('cart_add', { productId, qty }).then(...)
+return invoke<PosResult<HeldBill>>('held_bill_hold', { label, customerId }).then(...)
+```
+UI components call `getPosApi()` only; never `invoke` directly. Command names:
+`product_list, product_add, product_update, product_get, stock_in, customer_list,
+payment_record, khata_list, cart_list, cart_add, cart_update, cart_remove, cart_clear,
+held_bill_list, held_bill_hold, held_bill_recall, held_bill_delete, checkout, insights_list.`
+
+### 3.3 Rust public contract (lib.rs / commands)
+```rust
+use serde::{Deserialize, Serialize};
+use sqlx::SqlitePool;
+use std::path::PathBuf;
+
+pub struct DbState {
+    pub pool: SqlitePool,
+    pub db_path: PathBuf,
+}
+
+pub const MAX_MIGRATION_VERSION: i64 = 1;
+
+#[derive(Serialize)]
+#[serde(rename_all = "camelCase")]
+pub struct PosResult<T> {
+    pub ok: bool,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub value: Option<T>,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub error: Option<PosApiError>,
+}
+```
+`PosResult<T>` serializes directly to `{"ok": true, "value": T}` or
+`{"ok": false, "error": {"code": PosApiErrorCode, "message": String}}`. Each command returns
+`Result<PosResult<T>, String>`; successful command execution carries the `PosResult<T>` envelope,
+so TauriPosApi resolves `Result<T, PosApiError>` without application-level JS exceptions.
+
+All IPC structs (`Product, NewProduct, ProductPatch, CartItem, HeldBill, Customer, KhataEntry,
+Invoice, CheckoutInput, StockInsight, PosApiError`) carry `#[serde(rename_all = "camelCase")]`.
+All IPC **enums** (`PosApiErrorCode, PaymentMode, Unit, KhataKind`) carry
+`#[serde(rename_all = "snake_case")]` so variants serialize identically to TypeScript
+(`"credit_khata"`, `"invalid_qty"`, `"pcs"`, `"charge"`, etc.).
+
+**Exact IPC schemas (locked, B3):**
+
+```rust
+pub enum PosApiErrorCode {  // snake_case wire values
+    InvalidQty,        // "invalid_qty"
+    InvalidAmount,     // "invalid_amount"
+    InvalidGstRate,    // "invalid_gst_rate"
+    InvalidPaymentMode,// "invalid_payment_mode"
+    NotFound,          // "not_found"
+    EmptyCart,         // "empty_cart"
+    CustomerRequired,  // "customer_required"
+    MaxCartItems,      // "max_cart_items"
+    MaxHeldBills,      // "max_held_bills"
+    MaxProducts,       // "max_products"
+    NotImplemented,    // "not_implemented"
+}
+pub enum Unit { Pcs, Kg, G, Ltr }              // "pcs" | "kg" | "g" | "ltr"
+pub enum PaymentMode { Cash, Upi, CreditKhata } // "cash" | "upi" | "credit_khata"
+pub enum KhataKind { Charge, Payment }          // "charge" | "payment"
+
+#[serde(rename_all = "camelCase")]
+pub struct NewProduct {           // addProduct arg `p` (all required)
+    pub name: String, pub sku: String, pub unit: Unit,
+    pub unit_price_paise: i64, pub mrp_paise: i64, pub gst_rate_bps: i64,
+    pub stock_qty: f64, pub low_threshold: f64, pub cost_paise: i64,
+}
+#[serde(rename_all = "camelCase", default)] // updateProduct arg `patch` (all optional; absent = keep current)
+pub struct ProductPatch {
+    pub name: Option<String>, pub sku: Option<String>, pub unit: Option<Unit>,
+    pub unit_price_paise: Option<i64>, pub mrp_paise: Option<i64>, pub gst_rate_bps: Option<i64>,
+    pub stock_qty: Option<f64>, pub low_threshold: Option<f64>, pub cost_paise: Option<i64>,
+}
+#[serde(rename_all = "camelCase")]
+pub struct CheckoutInput {        // checkout arg `input`
+    pub payment_mode: String,     // raw string, validated in core -> invalid_payment_mode (enum parse would reject at IPC layer)
+    #[serde(default)] pub discount_paise: Option<i64>,  // default 0; <0 -> invalid_amount
+    #[serde(default)] pub round_off_paise: Option<i64>, // default 0; signed, any sign accepted
+    #[serde(default)] pub customer_id: Option<String>,  // required iff payment_mode == "credit_khata"
+}
+```
+
+**Cart/HeldBill state transitions + FK pre-checks (locked, B2):**
+- `cart_add` (product pre-check `not_found` before any write): new distinct line inserts `(product_id, qty, current unit_price_paise)`; **existing line increments** `qty += qty` and refreshes `unit_price_paise` to the product's current price. At 200 distinct lines a *new* line → `max_cart_items`; incrementing an *existing* line at cap is allowed.
+- `cart_update`: product pre-check `not_found`, then cart-line existence `not_found`; **sets** (replaces) qty + refreshes price. `cart_remove`: missing line → `not_found`.
+- `stock_in` / `payment_record`: entity pre-check (`not_found` for product/customer) **before** any ledger/stock/balance write — never surface a raw SQLite FK error.
+- `checkout`: credit customer existence (`customer_required`/`not_found`) checked inside the tx **before any writes**; rollback leaves cart intact and writes no invoice/ledger rows. `cash`/`upi` ignore `customer_id` for charging.
+- `holdBill`: empty cart → `empty_cart`; `customer_id: Some(_)` unknown → `not_found`; ≥3 held → `max_held_bills`. On success: held row inserted with a snapshot of cart items, then **all `cart_items` rows are DELETED (active cart cleared)** — atomically.
+- `recallHeldBill`: missing id → `not_found`. On success, atomically: **DELETE all `cart_items`, INSERT the held bill's items (active cart is replaced, never merged), DELETE the held_bills row** (a recalled bill exists exactly once, in the cart).
+
+```rust
+pub async fn init_db(db_path: &Path) -> Result<DbState, String>      // opens SQLite (foreign_keys(true) per-connection; WAL only if file-backed), runs migrations
+pub async fn run_migrations(pool: &SqlitePool) -> Result<(), String> // applies migrations/0001_init.sql
+pub async fn backup_database(state: &DbState, dest_path: &str) -> Result<(), PosApiError> // VACUUM INTO
+
+// ---- thin-wrapper pattern: core fn takes &DbState; #[tauri::command] delegates ----
+// Tauri v2 async commands that inject State<'_> require a Result return type.
+// Use AppHandle injection to retain the direct PosResult<T> envelope while still
+// returning Result<PosResult<T>, String> from each command.
+async fn product_list_core(state: &DbState) -> PosResult<Vec<Product>>
+#[tauri::command]
+async fn product_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Product>>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_list_core(&state).await)
+}
+async fn product_add_core(state: &DbState, p: NewProduct) -> PosResult<Product>
+#[tauri::command]
+async fn product_add(app: tauri::AppHandle, p: NewProduct) -> Result<PosResult<Product>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_add_core(&state, p).await)
+}
+async fn product_update_core(state: &DbState, id: String, patch: ProductPatch) -> PosResult<Product>
+#[tauri::command]
+async fn product_update(app: tauri::AppHandle, id: String, patch: ProductPatch) -> Result<PosResult<Product>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_update_core(&state, id, patch).await)
+}
+async fn product_get_core(state: &DbState, id: String) -> PosResult<Option<Product>>
+#[tauri::command]
+async fn product_get(app: tauri::AppHandle, id: String) -> Result<PosResult<Option<Product>>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_get_core(&state, id).await)
+}
+async fn stock_in_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Product>
+#[tauri::command]
+async fn stock_in(app: tauri::AppHandle, product_id: String, qty: f64) -> Result<PosResult<Product>, String> {
+    let state = app.state::<DbState>();
+    Ok(stock_in_core(&state, product_id, qty).await)
+}
+async fn customer_list_core(state: &DbState) -> PosResult<Vec<Customer>>
+#[tauri::command]
+async fn customer_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Customer>>, String> {
+    let state = app.state::<DbState>();
+    Ok(customer_list_core(&state).await)
+}
+async fn payment_record_core(state: &DbState, customer_id: String, amount_paise: i64, note: Option<String>) -> PosResult<KhataEntry>
+#[tauri::command]
+async fn payment_record(app: tauri::AppHandle, customer_id: String, amount_paise: i64, note: Option<String>) -> Result<PosResult<KhataEntry>, String> {
+    let state = app.state::<DbState>();
+    Ok(payment_record_core(&state, customer_id, amount_paise, note).await)
+}
+async fn khata_list_core(state: &DbState, customer_id: String) -> PosResult<Vec<KhataEntry>>
+#[tauri::command]
+async fn khata_list(app: tauri::AppHandle, customer_id: String) -> Result<PosResult<Vec<KhataEntry>>, String> {
+    let state = app.state::<DbState>();
+    Ok(khata_list_core(&state, customer_id).await)
+}
+async fn cart_list_core(state: &DbState) -> PosResult<Vec<CartItem>>
+#[tauri::command]
+async fn cart_list(app: tauri::AppHandle) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_list_core(&state).await)
+}
+async fn cart_add_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Vec<CartItem>>
+#[tauri::command]
+async fn cart_add(app: tauri::AppHandle, product_id: String, qty: f64) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_add_core(&state, product_id, qty).await)
+}
+async fn cart_update_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Vec<CartItem>>
+#[tauri::command]
+async fn cart_update(app: tauri::AppHandle, product_id: String, qty: f64) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_update_core(&state, product_id, qty).await)
+}
+async fn cart_remove_core(state: &DbState, product_id: String) -> PosResult<Vec<CartItem>>
+#[tauri::command]
+async fn cart_remove(app: tauri::AppHandle, product_id: String) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_remove_core(&state, product_id).await)
+}
+async fn cart_clear_core(state: &DbState) -> PosResult<()>
+#[tauri::command]
+async fn cart_clear(app: tauri::AppHandle) -> Result<PosResult<()>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_clear_core(&state).await)
+}
+async fn held_bill_list_core(state: &DbState) -> PosResult<Vec<HeldBill>>
+#[tauri::command]
+async fn held_bill_list(app: tauri::AppHandle) -> Result<PosResult<Vec<HeldBill>>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_list_core(&state).await)
+}
+async fn held_bill_hold_core(state: &DbState, label: String, customer_id: Option<String>) -> PosResult<HeldBill>
+#[tauri::command]
+async fn held_bill_hold(app: tauri::AppHandle, label: String, customer_id: Option<String>) -> Result<PosResult<HeldBill>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_hold_core(&state, label, customer_id).await)
+}
+async fn held_bill_recall_core(state: &DbState, id: String) -> PosResult<HeldBill>
+#[tauri::command]
+async fn held_bill_recall(app: tauri::AppHandle, id: String) -> Result<PosResult<HeldBill>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_recall_core(&state, id).await)
+}
+async fn held_bill_delete_core(state: &DbState, id: String) -> PosResult<()>
+#[tauri::command]
+async fn held_bill_delete(app: tauri::AppHandle, id: String) -> Result<PosResult<()>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_delete_core(&state, id).await)
+}
+async fn checkout_core(state: &DbState, input: CheckoutInput) -> PosResult<Invoice>
+#[tauri::command]
+async fn checkout(app: tauri::AppHandle, input: CheckoutInput) -> Result<PosResult<Invoice>, String> {
+    let state = app.state::<DbState>();
+    Ok(checkout_core(&state, input).await)
+}
+async fn insights_list_core(state: &DbState) -> PosResult<Vec<StockInsight>>
+#[tauri::command]
+async fn insights_list(app: tauri::AppHandle) -> Result<PosResult<Vec<StockInsight>>, String> {
+    let state = app.state::<DbState>();
+    Ok(insights_list_core(&state).await)
+}
+```
+
+### 3.4 Concrete SQLite migration DDL — `apps/pos/src-tauri/migrations/0001_init.sql`
+```sql
+PRAGMA foreign_keys = ON;
+
+CREATE TABLE IF NOT EXISTS products (
+  id TEXT PRIMARY KEY,
+  name TEXT NOT NULL,
+  sku TEXT UNIQUE NOT NULL,
+  unit TEXT NOT NULL,
+  unit_price_paise INTEGER NOT NULL,
+  mrp_paise INTEGER NOT NULL,
+  gst_rate_bps INTEGER NOT NULL,
+  stock_qty REAL NOT NULL DEFAULT 0,
+  low_threshold REAL NOT NULL DEFAULT 0,
+  cost_paise INTEGER NOT NULL DEFAULT 0,
+  updated_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS stock_ledger (
+  id TEXT PRIMARY KEY,
+  product_id TEXT NOT NULL REFERENCES products(id),
+  delta_qty REAL NOT NULL,
+  kind TEXT NOT NULL CHECK (kind IN ('purchase','sale','return','adjustment','wastage')),
+  ref_id TEXT,
+  created_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS customers (
+  id TEXT PRIMARY KEY,
+  name TEXT NOT NULL,
+  phone TEXT NOT NULL,
+  credit_balance_paise INTEGER NOT NULL DEFAULT 0,
+  updated_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS khata_ledger (
+  id TEXT PRIMARY KEY,
+  customer_id TEXT NOT NULL REFERENCES customers(id),
+  amount_paise INTEGER NOT NULL,
+  kind TEXT NOT NULL CHECK (kind IN ('charge','payment')),
+  note TEXT NOT NULL,
+  created_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS invoices (
+  id TEXT PRIMARY KEY,
+  subtotal_paise INTEGER NOT NULL,
+  gst_paise INTEGER NOT NULL,
+  cgst_paise INTEGER NOT NULL,
+  sgst_paise INTEGER NOT NULL,
+  total_paise INTEGER NOT NULL,
+  round_off_paise INTEGER NOT NULL,
+  discount_paise INTEGER NOT NULL,
+  payment_mode TEXT NOT NULL,
+  customer_id TEXT REFERENCES customers(id),
+  created_at TEXT NOT NULL,
+  device_id TEXT NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS invoice_items (
+  id TEXT PRIMARY KEY,
+  invoice_id TEXT NOT NULL REFERENCES invoices(id),
+  product_id TEXT NOT NULL REFERENCES products(id),
+  qty REAL NOT NULL,
+  unit_price_paise INTEGER NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS cart_items (
+  product_id TEXT PRIMARY KEY REFERENCES products(id),
+  qty REAL NOT NULL,
+  unit_price_paise INTEGER NOT NULL
+);
+
+CREATE TABLE IF NOT EXISTS held_bills (
+  id TEXT PRIMARY KEY,
+  label TEXT NOT NULL,
+  items_json TEXT NOT NULL,
+  customer_id TEXT REFERENCES customers(id),
+  created_at TEXT NOT NULL
+);
+```
+
+### 3.5 Concrete usage (checkout atomic transaction)
+```rust
+let mut tx = pool.begin().await?;
+// 1. Read active lines from cart_items joined with products inside the tx.
+let lines = sqlx::query_as(/* cart_items JOIN products */).fetch_all(&mut tx).await?;
+if lines.is_empty() { tx.rollback().await?; return empty_cart error; }
+
+// 2. Compute totals server-side using locked b-01 formulas.
+let mut subtotal_paise: i64 = 0;
+let mut gst_paise: i64 = 0;
+for line in &lines {
+    let gross = line_gross_paise(line);              // round(unit_price_paise * qty)
+    let gst = line_gst_paise(gross, product.gst_rate_bps); // round(gross * bps / (10000 + bps))
+    subtotal_paise += gross;
+    gst_paise += gst;
+    insert_invoice_item(&mut tx, invoice_id, line)?;
+    insert_stock_ledger(&mut tx, line.product_id, -line.qty, 'sale', invoice_id, ...)?;
+    decrement_stock_qty(&mut tx, line.product_id, line.qty)?;
+}
+let cgst_paise = (gst_paise as f64 / 2.0).floor() as i64;  // cgst = floor(gst/2)
+let sgst_paise = gst_paise - cgst_paise;                   // sgst = gst - cgst
+let total_paise = (subtotal_paise - input.discount_paise + input.round_off_paise).max(0); // total = max(0, subtotal - discount + roundOff)
+
+// 3. Insert invoice with computed totals.
+
+// 4. charge_khata ONLY when payment_mode == CreditKhata:
+if input.payment_mode == PaymentMode::CreditKhata {
+    insert_khata_ledger(&mut tx, customer_id, total_paise, 'charge', ...)?;
+    increment_customer_credit(&mut tx, customer_id, total_paise)?;
+}
+// never on Cash or Upi even if customer_id is Some(_).
+
+clear_cart(&mut tx)?;
+tx.commit().await?;   // single atomic commit; any error → rollback
+```
+
+### 3.6 stock_ledger write rules
+- `addProduct` with `stockQty > 0` records an `'adjustment'` entry (`delta_qty = +stockQty`).
+- `stock_in` records a `'purchase'` entry (`delta_qty = +qty`) and updates `products.stock_qty`.
+- `checkout` records a `'sale'` entry (`delta_qty = -qty`, `ref_id = invoice.id`) per line and decrements
+  `products.stock_qty` inside the atomic transaction.
+
+---
+
+## 4. Paired Assertion Airlocks & Bounded Error Cases
+
+**Internal seam asserts (programming errors, never for untrusted input):**
+- `assert!(migration_version <= MAX_MIGRATION_VERSION)` post-migration
+- `assert!(tx.in_transaction())` before checkout commit
+- Paired pre/post: `assert!(foreign_keys_on)` after connect (via `SqliteConnectOptions::foreign_keys(true)`, every pooled connection); `assert!(journal_mode_wal)` only for file-backed DBs — in-memory (`:memory:`) pools skip WAL and assert journal == `memory` instead (B1)
+- `MAX_MIGRATION_VERSION: i64 = 1` (const, Section 3)
+
+**Bounded untrusted inputs → typed `Error PosApiErrorCode` (never assert):**
+
+| Bound | Error code | Condition |
+|-------|-----------|-----------|
+| `max_cart_items` (200) | `max_cart_items` | cart would exceed 200 distinct lines |
+| `max_held_bills` (3) | `max_held_bills` | held bills would exceed 3 |
+| `max_products` (10000) | `max_products` | product catalog would exceed 10000 |
+| qty <= 0 or !qty.is_finite() | `invalid_qty` | stock_in / cart_add / cart_update qty <= 0 or non-finite |
+| qty.fract() != 0.0 when unit == "pcs" | `invalid_qty` | fractional qty for piece-unit product |
+| amount <= 0 | `invalid_amount` | recordPayment amount_paise <= 0 (overpayment allowed → negative advance balance) |
+| discountPaise < 0 | `invalid_amount` | checkout discount_paise < 0 |
+| roundOffPaise | — | signed i64 (negative/zero/positive allowed) |
+| unitPrice/mrp/cost < 0 or unitPrice > mrp | `invalid_amount` | addProduct/updateProduct price validation |
+| gstRateBps not in {0,500,1200,1800,2800} | `invalid_gst_rate` | add/update product |
+| paymentMode not in {cash,upi,credit_khata} | `invalid_payment_mode` | checkout |
+| missing entity | `not_found` (except `getProduct`, which returns `Ok(null)`) | getCustomer/recall/delete held bill / holdBill missing customerId; `getProduct` missing → `Result<Product \| null>` with `value: null` (Option A, locked b-01 contract — getProduct is the sole nullable lookup; all other missing-entity paths return `not_found`) |
+| empty cart at checkout | `empty_cart` | checkout with no cart items (read from cart_items inside tx); holdBill with empty cart |
+| credit checkout without customer | `customer_required` | checkout paymentMode=credit_khata without customerId |
+
+`MAX_INVOICES = 1000` clarification: SQLite retains full invoice history (never deletes real accounting
+records). `MAX_INVOICES = 1000` applies **only** to MockPosApi's localStorage ring buffer, not to SQLite.
+
+`daysLeft` (listInsights): `None` when trailing 30-day sales velocity is `0.0`; `Some(0.0)` when
+`stockQty <= 0.0` (never negative); otherwise `stockQty / velocityPerDay`.
+
+**backup_database:** validate `dest_path` (non-empty and not equal to `db_path`) and return a typed
+error if invalid; then execute `sqlx::query("VACUUM INTO ?").bind(dest_path)`. No raw file copy,
+no `assert!(backup_dest != source_path)`. Takes `state: &DbState` (Section 3.3) so cargo test can invoke it directly.
+
+---
+
+## 5. Sequential Atomic Execution Tasks
+
+**Task 1: Lock contracts + verify (`just check`)**
+- Add `sqlx`, `uuid`, `rust_decimal` to `apps/pos/src-tauri/Cargo.toml`.
+- Keep `posApi.ts` interfaces untouched; replace `TauriPosApi` stubs with `invoke()` delegation using
+  command names matching Rust `#[tauri::command]` names 1:1; wrap struct args `{ p }` / `{ input }`.
+- Run `just check` → `tsc --noEmit` green + `cargo check` green.
+
+**Task 2: Implement + airlocks + verify (`cargo check` + `cargo test`)**
+- Create `apps/pos/src-tauri/migrations/0001_init.sql` with exact DDL (Section 3.4).
+- `init_db()`: open SQLite, `PRAGMA foreign_keys = ON;`, `PRAGMA journal_mode = WAL;`, run migrations.
+- Define `DbState`, `MAX_MIGRATION_VERSION`, `PosResult<T>`, camelCase structs + snake_case enums.
+- Implement all 19 core async fns taking `&DbState`; each `#[tauri::command]` thin-wraps its core fn.
+- `stock_in`/`cart_add`/`cart_update`: `qty: f64`, validate `is_finite() && > 0.0`, `fract()==0.0` for pcs.
+- `checkout`: single atomic sqlx transaction (read cart lines inside tx; compute totals server-side;
+  stock_ledger sale entries; khata_ledger charge **only** for CreditKhata; clear cart).
+- `backup_database(state: &DbState, dest_path)`: validate dest_path, `VACUUM INTO ?`, never raw file copy.
+- Run `cargo check`.
+
+**Task 3: Verification suite (`just verify`)**
+- Rust unit + integration tests against in-memory/temp SQLite:
+  - migrations apply cleanly (PRAGMAs on, `MAX_MIGRATION_VERSION == 1`)
+  - atomic rollback on checkout error (cart preserved, no partial invoice)
+  - all `PosApiErrorCode` boundaries (max_* bounds, invalid qty/amount/gst/payment mode,
+    not_found, empty_cart, customer_required; f64 qty validation; pcs fract rule)
+  - integer GST/CGST/SGST parity: cgst = floor(gst/2), sgst = gst - cgst,
+    total = max(0, subtotal - discount + roundOff); roundOffPaise signed
+  - `list_insights` SQL analytics; `daysLeft` None when velocity=0.0, Some(0.0) when stockQty<=0.0
+  - `VACUUM INTO` backup + restore integrity verified **against the bundled SQLite version** in cargo test;
+    invalid dest_path returns typed error
+  - every one of the 19 handlers invoked directly via core fns taking `&DbState` (no Tauri runtime)
+- `just check`, `just test-e2e` (MockPosApi Playwright green), `just verify` all pass.
```

### `.agent/plan/INDEX.md` vs `c10ec8f3`
```diff
diff --git a/.agent/plan/INDEX.md b/.agent/plan/INDEX.md
new file mode 100644
index 0000000000..d07a5d97f4
--- /dev/null
+++ b/.agent/plan/INDEX.md
@@ -0,0 +1,4 @@
+| Batch ID | Scope | Status | Spec Path | Goldfish Path | Last Verified |
+|----------|-------|--------|-----------|---------------|---------------|
+| b-01 | Phase 1: Core POS & Inventory UI (MockPosApi + Astryx) | DONE | .agent/plan/b-01-spec.md | .agent/plan/b-01-goldfish.md | 2026-12-11 — final review PASS, ZERO DRIFT; just check/build+doctor/verify passed (56 Playwright tests) |
+| b-02 | Phase 2: Rust sqlx + SQLite Persistence & TauriPosApi | AWAITING_GOLDFISH | .agent/plan/b-02-spec.md | .agent/plan/b-02-goldfish.md | 2026-12-11 — implementation complete, audit packet regenerated for re-review |
```
