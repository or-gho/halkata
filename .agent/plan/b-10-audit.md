# Audit Receipt: b-10
Verdict: PASS
Round: 3

## Blocking Findings (Must Fix)
- None

## Hygiene Findings (Logged Follow-Up)
- H1 [Check #3/design]: `apps/pos/tests/b10.spec.ts:37-40` mock "tampered" key is structurally malformed (mock parser is structural); cryptographic Ed25519 tamper proof rests on cargo `b10_ed25519_roundtrip_and_compiled_key_verifies_fixture` and `b10_verify_tampered_and_bound_errors_write_zero_rows` (T2 exit=0).
- H2 [design]: `apps/pos/src/App.tsx:986-1016` expired/rollback gate offers only "Retry license check", no re-activation key-entry path.
- H3 [Check #4]: Spec §3.4 groups deleted key under LICENSE_EXPIRED while §4.3 maps no row to deleted-key ENTITLEMENT_REQUIRED; clarify mapping later (credit_khata gate covered by B2 test).
- H4 [design]: Optional `licenseRefresh` has no raw Rust/TN runtime exercise; `MockPosApi.licenseRefresh` delegates to `licenseVerify` (`posApi.ts:2110-2112`).
- H5 [Check #1]: `apps/pos/test-results/.last-run.json:1-6` is a stale `failed` artifact despite T5 raw exit=0; clean untracked test-results before close.

## Verification Evidence Summary
- Spec vs. Impl Drift: ZERO (B5 resolved: T5 runs `tests/b09.spec.ts` + `tests/b10.spec.ts` raw exit=0, 48 passed; B6 resolved: `parseIsoUtcMs` `posApi.ts:1152-1159` accepts optional `.sssZ`, `toIsoSecUtc` `:1161-1163` normalizes `last_seen` writes at `:2041-2043,:2073-2077,:2099-2102`; B6 test `b10.spec.ts:554-610` passes exit=0. Round 1 B1-B4 intact: B1 `b10.spec.ts:376-400` exit=0, B2 `:453-509` exit=0, B3 `:402-451` exit=0, B4 `:511-552` exit=0).
- Round 2 B5/B6: RESOLVED (T5 exit=0 48 passed: b09 D1 round-off :49, b09 D2 receipt :88, b10 D9 :346; B6 :554 pass in both projects). `b09.spec.ts:50` `test.setTimeout(60_000)` adds only timeout; all D1 assertions (50/-50/100/0.5/abc) intact.
- Locked Decisions Enforced: 9/9 (D1-D9 raw exit=0 in T5/T2/TN).
- Test-Hygiene Linter: PASS (manual; no configured linter; no shadowed dups, empty passes, or sleeps; no weakened assertions).
- Property Tests: N/A (no new property tests; existing fast-check; no property runner configured per AGENTS.md).
- Integration Harnesses: T2 `cargo test --lib` exit=0 (81 passed, incl. b10 Ed25519/epoch/migration/checkout-gate); T5 `VITE_POS_MODE=mock npx playwright test tests/b09.spec.ts tests/b10.spec.ts` exit=0 (48 passed); T1/T3/T4/TN exit=0 (build/doctor 25/0/0, `just check` exit=0, TN greps exit=0). `lib.rs` skipped by 200KB cap — verified via T2 cargo output + TN greps (`LICENSE_PUBLIC_KEY`, `license_check_core`, `license_verify_core`).
