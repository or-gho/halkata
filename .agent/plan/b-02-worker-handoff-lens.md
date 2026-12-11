### Worker Handoff — b-02 Lens Audit Fixes (Run in your chosen Worker thread / ACP tab)

Batch ID: b-02 | Status: IN_PROGRESS (AWAITING_GOLDFISH) | Scope: Rust sqlx + SQLite Persistence & TauriPosApi
Repo: /home/m/hal-khata
Verification: `just verify` (just check + just test-e2e + cargo test) must pass

---

## Fix 1: lib.rs — Capacity checks must be transactional (Lens #2)

**Files:** `apps/pos/src-tauri/src/lib.rs`

**Problem:** `cart_add_core` checks `count >= MAX_CART_ITEMS` then writes to `cart_items` — check and write are NOT in the same transaction. `held_bill_hold_core` checks `held_count >= MAX_HELD_BILLS` then writes to `held_bills` — same issue. Concurrent commands can exceed caps.

**Fix:** Wrap each check-and-mutate sequence in a single sqlx transaction using `state.pool.begin_with("BEGIN IMMEDIATE").await`:

```rust
// cart_add_core — wrap in tx with BEGIN IMMEDIATE
let mut tx = state.pool.begin_with("BEGIN IMMEDIATE").await?;
let count: i64 = ...fetch cart count...;
if count >= MAX_CART_ITEMS { tx.rollback().await?; return Err(max_cart_items); }
let res = sqlx::query("INSERT INTO cart_items ...").execute(&mut *tx).await?;
tx.commit().await?;

// held_bill_hold_core — wrap in tx with BEGIN IMMEDIATE
let mut tx = state.pool.begin_with("BEGIN IMMEDIATE").await?;
let held_count: i64 = ...fetch held_bills count...;
if held_count >= MAX_HELD_BILLS { tx.rollback().await?; return Err(max_held_bills); }
let r = sqlx::query("INSERT INTO held_bills ...").execute(&mut *tx).await?;
tx.commit().await?;
```

**Add regression test** `capacity_checks_are_atomic`:
- Spawn concurrent `cart_add` calls for the same product; verify cart never exceeds MAX_CART_ITEMS distinct lines
- Spawn concurrent `held_bill_hold` calls; verify held_bills never exceeds MAX_HELD_BILLS

---

## Fix 2: lib.rs — checkout pre-commit error mapping (Lens #2)

**File:** `apps/pos/src-tauri/src/lib.rs` — `checkout_core` around line 2115-2320

**Problem:** Checkout errors during the transaction (e.g., stock_ledger FK violation, invoice insert FK violation) may surface as raw SQLite errors mapped to `invalid_amount` instead of the correct `PosApiErrorCode`, or panic instead of returning a typed error.

**Fix:** Ensure every `sqlx::query`/`sqlx::query_as` call inside the checkout transaction maps errors to the correct `PosApiErrorCode`:
- product not found → `not_found`
- stock_ledger FK violation → `not_found` (product missing)
- invoice_items FK violation → `not_found` (product/invoice missing)
- customers FK violation → `not_found` (customer missing)
- Any unexpected SQL error → `db_err` (typed, not panic)

Add regression test `checkout_precommit_error_paths`:
- Checkout with product deleted mid-transaction → `not_found`, cart preserved, no invoice written
- Checkout with customer deleted mid-transaction → `not_found`, cart preserved, no invoice written

---

## Fix 3: Audit packet — add IPC/bridge contract coverage (Lens #5)

**File:** `.agent/plan/b-02-audit-packet.md`

**Problem:** Packet reports `just test-e2e` (58 Playwright tests using MockPosApi) and `cargo test` (24 Rust unit tests on core handlers) but neither exercises the live frontend-to-Tauri IPC bridge.

**Fix:** Add to Section 1 (Verification commands) and Appendix B:
1. Add verbatim `@tauri-apps/api` grep output:
   ```
   grep -rn "@tauri-apps/api" apps/pos/src/
   # Expected: only apps/pos/src/services/posApi.ts:1 imports @tauri-apps/api/core
   # No UI component under apps/pos/src/ imports @tauri-apps/api
   ```
2. Add a note: `just test-e2e` runs MockPosApi (no Tauri runtime); `cargo test` runs core handlers directly (no Tauri runtime). Neither exercises the live Tauri command IPC bridge. Recommend adding a Playwright test that invokes all 19 `#[tauri::command]` handlers through the real Tauri bridge (not MockPosApi) — OR accept as known limitation documented in §7.

---

## Fix 4: Audit packet — provide b-01 baseline for b-02-only diff (Lens #6)

**File:** `.agent/plan/b-02-audit-packet.md`

**Problem:** Packet states b-02-only delta is UNVERIFIED because no committed b-01 checkpoint exists in jj history (sole parent is `qzkswmkx c10ec8f3` "chore: bootstrap hal-khata").

**Fix:**
1. Create a b-01 baseline checkpoint in jj:
   ```
   jj new  # create working copy from current state
   # OR identify a commit that represents b-01 completion
   ```
2. Run `jj diff --from <b-01-baseline> --to @ --stat -- apps/pos/src-tauri/Cargo.toml apps/pos/src-tauri/Cargo.lock apps/pos/src-tauri/migrations/0001_init.sql apps/pos/src-tauri/src/lib.rs apps/pos/src/services/posApi.ts apps/pos/package.json apps/pos/package-lock.json .agent/plan/INDEX.md .agent/plan/b-02-spec.md`
3. Update §2 and Appendix B with this b-02-only diff (should be ~9 files, not 25)
4. Keep scope status as UNVERIFIED until a true b-01 baseline commit exists; OR if you create one, update §7 to reflect VERIFIED scope for b-02-only changes

---

## Fix 5: spec.md — align getProduct nullability (DECISION REQUIRED) (Lens #6)

**File:** `.agent/plan/b-02-spec.md`

**Problem:** Spec §3.2 says `getProduct(id: string): Promise<Result<Product | null>>` (nullable return for not found). But §4 boundary error table says missing entity → `not_found` (which implies returning an error, not null).

**Decision needed — choose ONE:**

**Option A:** Keep `getProduct` returning `Result<Product | null>` (null for not found).
- Update §4 boundary table: change "missing entity → not_found" to "missing entity → null return value"
- Update MockPosApi `getProduct` to return `Result<Product | null>` (already does)
- Update TauriPosApi `getProduct` to return `Result<Product | null>` (already does)

**Option B:** Change `getProduct` to return `Result<Product>` (not_found error for missing).
- Update §3.2 TypeScript contract: remove `| null` → `getProduct(id: string): Promise<Result<Product>>`
- Update MockPosApi `getProduct` to return `not_found` error when product missing
- Update TauriPosApi `getProduct` to return `not_found` error when product missing
- Update Rust `product_get_core` to return `not_found` when product missing (already does)
- Update integration tests that expect `null` to expect `not_found` error instead

**Required:** Choose Option A or B, apply consistently to spec.md + posApi.ts, document your choice in the Worker Fix Receipt.

---

## Verification

After all fixes, run `cd /home/m/hal-khata/apps/pos && just verify` and confirm:
- `just check`: tsc --noEmit clean + cargo check clean
- `just test-e2e`: 58 Playwright tests pass (including new bridge-contract test if added)
- `cargo test`: 24+ Rust tests pass (including new capacity/rollback tests)
- `git diff --check` passes
- `git diff --stat` over b-02 paths shows only expected changes

## Output

Return a **Worker Fix Receipt** with:
1. **Modified Files** — list all files changed
2. **Airlocks/Bounds** — what validation/airlocks were added (capacity atomicity, pre-commit error mapping, serialization error propagation)
3. **Test Status** — `just verify` result (tsc + cargo check + 58 Playwright + cargo test count)
4. **Decision made** — which option you chose for getProduct nullability (Option A or B) and why

Work in `/home/m/hal-khata`. Do not commit or create branches. Do not use `jj abandon`, `jj squash`, or `jj git push`.

---

**STOP.** The Worker Handoff Box is ready at `.agent/plan/b-02-worker-handoff-lens.md`. Awaiting the Worker Fix Receipt via `@thread <Worker>`.