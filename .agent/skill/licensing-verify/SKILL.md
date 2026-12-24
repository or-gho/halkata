---
name: licensing-verify
description: Concrete verification playbook for b-10 license key/lease: Ed25519 signature verification, monotonic/clock-rollback guard, 402/403 typed errors, neutral anti-steering UI.
---

# License-Verify — b-10 Licensing Gate

## Scope, Freshness & Budget
- **Applies To:** `apps/pos/src-tauri/src/lib.rs`, `apps/pos/src-tauri/migrations/0010_b10_license_lease.sql`, `apps/pos/src/services/posApi.ts`, `apps/pos/src/App.tsx`, `apps/pos/tests/b10.spec.ts`
- **Invalidate When:** migration 0010, Ed25519 public key, license/lease table schema, license error codes, or /bill gate logic change
- **Run Command:** `bash -c 'cd apps/pos/src-tauri && cargo test --lib && cd .. && VITE_POS_MODE=mock npx playwright test tests/b10.spec.ts'`
- **Budget Cap:** deterministic cases only; timeout 300s — halt with VERIFIER_TIMEOUT if exceeded
- **Determinism & Isolation:** in-memory/temp SQLite per test; fixed Ed25519 key pair; fixed epochs (clock-backward → CLOCK_ROLLBACK, forward → valid); no shared state

## Required Verification Pattern (Rung 3 — Real-Boundary Integration Harness)
1. **Failing-Check First:** write each boundary test first; confirm it fails pre-b-10 before implementing.
2. **Fixture & Harness Setup:** ephemeral sqlx `:memory:` pool + migration 0010; fixed Ed25519 keypair fixture; Playwright mock clears localStorage per test.
3. **Mandatory Invariants, Weak Properties & Absences:**
   - **Strong Invariant (verify):** valid signed license → `valid` status, bill creation allowed; tampered key → `invalid_amount` "Invalid license key signature", 0 rows written.
   - **Strong Invariant (lease):** monotonic `last_seen` enforced; clock backward → `CLOCK_ROLLBACK`, bill blocked; `now >= expires_at` → `LICENSE_EXPIRED`; missing key → `ENTITLEMENT_REQUIRED`.
   - **Weak Properties:** never panics on malformed key; `license_check` on empty DB returns `ENTITLEMENT_REQUIRED`; compiled-in public key verifies known-good fixture.
   - **Absences & Bounds:** key >1024 chars rejected; `expires_at` ≤ `issued_at` rejected; lease >14 days rejected; `LICENSE_EXPIRED`/`ENTITLEMENT_REQUIRED`/`CLOCK_ROLLBACK` exact codes; neutral copy contains ZERO prices/URLs/CTA; History/Stock/Khata/Drive/Offline Backup open without license.
   - **Anti-mock lock:** never mock SQLite constraints, signature verification, or clock comparison — a mock of the invariant proves nothing.

## Hard Anti-Cheating Locks (Five Trust Laws)
1. **Atomicity of Check:** one invariant per harness function; never bundle unrelated assertions.
2. **No Unestablished Premises:** do not mock Ed25519 verification, SQLite UNIQUE/CHECK, or monotonic clock.
3. **Detached Oracles:** `tests/b10.spec.ts` is forbidden to T2–T4 (only T5 edits tests); Workers may not loosen assertions, shrink ranges, or add skip/xfail without approved Decision + pinned counterexample seed.
4. **Live Counterexample Halting:** failing seed/trace pinned as permanent regression test; on timeout halt `VERIFIER_TIMEOUT` — never shrink bounds.
5. **Freshness & Scope Expiry:** this skill is b-10 domain-specific; stale if license schema/codes change. ≤15 rules.
