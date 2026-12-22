# Hal-Khata — Agent Verification Recipes

## Task Runner
- **Runner:** `just` (`/home/m/.nix-profile/bin/just`)
- **justfile:** `/home/m/hal-khata/justfile`

## Toolchain & Environment
- **VCS:** `.jj` (Jujutsu) detected at `/home/m/hal-khata/.jj` (primary), `.git` also present
- **Python 3:** `/usr/bin/python3` — Python 3.12.3
- **just:** `/home/m/.nix-profile/bin/just`
- **git:** `/usr/bin/git`
- **jj:** `/home/linuxbrew/.linuxbrew/bin/jj`
- **Commit signing:** GPG signing requires `pinentry`; in headless/CI environments use `GIT_EDITOR=true` / `jj --no-pager commit -m "..."` without interactive prompts.

## Verification Commands (copy-paste ready)
- **lint-spec:** `python3 ~/.agents/scripts/lint-spec.py .agent/plan/<batch-id>-spec.md`
- **lint-spec self-test:** `python3 ~/.agents/scripts/lint-spec.py --self-test`
- **typecheck (web):** `cd apps/pos && npx tsc --noEmit`  → `just check`
- **typecheck (desktop):** `cd apps/pos/src-tauri && cargo check`  → `just check`
- **unit tests (web/e2e):** `cd apps/pos && VITE_POS_MODE=mock npx playwright test`  → `just test-e2e`
- **unit tests (desktop):** `cd apps/pos/src-tauri && cargo test`  → `just verify` (runs check + test-e2e + cargo test)
- **full verify:** `just verify` (runs check, test-e2e, cargo test)
- **build:** `cd apps/pos && npm run build && npx astryx doctor --built dist`

## Test-Hygiene Linter
- **Command:** none configured yet (repo-native static linter for shadowed duplicate tests / dead code not yet wired)
- **Status:** Add `just lint` or equivalent after selecting a linter for the npm + Rust stack.

## Property-Testing Runner
- **Status:** MISSING (no hypothesis / fast-check / proptest / QuickCheck detected in this npm + Rust repo)

## Scout Model Settings
- **Configured Scout model:** none set yet — add to this section when `/sutra` Stage 0 Scout is first run.

## Spec Linter
- **Path:** `python3 ~/.agents/scripts/lint-spec.py` (global, passed self-test: 13/13)
- **just target:** `lint-spec` → `python3 ~/.agents/scripts/lint-spec.py .agent/plan/<batch-id>-spec.md`
