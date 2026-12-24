# Hal-Khata — Agent Verification Recipes

## Top-Level Pipeline Rule (mandatory order, every batch)

Global skills (`~/.agents/skills/<name>/SKILL.md`) are **referenced by name at
the stage that owns them**; every handoff/task prompt must cite the skill(s),
spec section, and verify skill for that stage. Roles: `worker-ant`,
`worker-horse`, `goldfish`, `auditor`, `doctor`, `evolver` (custom, in
`~/.config/opencode/opencode.jsonc`) + defaults `build`/`plan`/`explore`/
`general`. There is **no CLI architect and no custom scout** — architect runs
externally in Google AI Mode per `.agent/roles/google-ai-search.md` §4, and
scouting uses the default `explore` role.

1. **Bootstrap** — `@sthapna-bootstrap` (once per repo / when stale, never
   destructive): toolchain, `just` recipes, lint-spec wiring, `.agent/` tree.
2. **Spec** — `@sutra`: Stage-0 scout (`explore`, read-only, ≤80-line digest
   `.agent/plan/<batch>-scout.md`) → locked spec §§1–4 in `<batch>-spec.md`.
3. **Verify-for-spec** — `@pramana` triage on the spec: if any trigger fires
   (conserved state, concurrency, hostile input, irreversible migration,
   auth, numeric/temporal), generate/update `.agent/skill/<domain>-verify/
   SKILL.md`, cite it in `referenced_skills`, set `verify_triage: triggered:…`;
   if none fire, `verify_triage: exempt:<reason>` and standard tests only.
4. **Spec review** — `@goldfish` **always via agy CLI** (`goldfish` agent is
   only a cheap launcher that toolcalls `agy` plan/sandbox; the audit runs on
   external Gemini, never on an OpenCode model, to save rate limits — no
   fallback). Reads only its Handoff Box. `PASS` → human `approve`;
   `REVISE` → patch spec (echo each blocked decision verbatim), re-run
   lint-spec, repeat goldfish fresh. No worker ever starts before PASS.
5. **Factoring** — `@mimansa`: split spec into T1 shared (interface/oracle
   locks) + isolated slices with disjoint `allowed_paths` (+ final seam task
   when ≥2 slices), §5 tasks, `python3 ~/.agents/scripts/lint-spec.py` PASS.
6. **Verify-for-tasks** — `@pramana` **per task, before dispatch**: for each
   high-risk slice generate/reuse a local verify skill (existing:
   `customer-settings-verify`, `khata-supplier-verify`, `pos-ui-astryx`, or a
   new `<domain>-verify`; ≤60 lines, ≤15 rules, 5 trust laws, single Run
   Command). **A worker-ant handoff is always the pair {task + how to verify
   that task}** = spec slice + verify-skill path + exact run command.
   Triggered slice without a verify skill ⇒ `BLOCKED`, do not dispatch.
   Multiple verify skills coexist — one per domain/task, cited per task.
7. **Build** — `worker-ant` executes one slice per fresh call (parallel only
   for disjoint slices, sequential when dependent), failing-test-first,
   following the cited verify skill; ant pool fallback per its profile,
   escalate to `worker-horse` (agy CLI) only when ant fails/is too slow or
   slice is large. Worker never sets `DONE`.
8. **Stage 3.5 scout + packet** — default `explore` (read-only) checks the
   packet; the packet itself is built deterministically by
   `python3 ~/.agents/scripts/build-audit-packet.py --repo-root /home/m/hal-khata --batch-id <batch>`
   (fresh every round, never LLM-transcribed).
9. **Audit** — `@audit` via `auditor` agent launching **agy CLI** read-only
   (packet + spec + AGENTS.md only). `PASS` (hygiene-only still passes) →
   step 11. `NEEDS FIXES` → step 10.
10. **Fix loop** — `@nidana` via `doctor`: deterministic failing reproduction
    first, surgical fix (locked-interface / >2-module change ⇒ `BLOCKED` back
    to sutra/architect-external), keep regression pinned, re-run the slice's
    verify command + `just verify`, rebuild packet, **re-audit fresh**.
11. **Close** — only the orchestrator, only after an audit artifact with
    `Verdict: PASS` exists, sets `DONE` in spec + `.agent/plan/INDEX.md`.
12. **Learn (optional)** — `@evolve` via `evolver` when friction occurred:
    log to `.agent/EXPERIENCE.md`; local skill edits need human approval.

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
- **Configured Scout model:** none (no custom scout role). Stage-0 scout and Stage-3.5 scout both use the built-in default `explore` agent (read-only); see Top-Level Pipeline Rule steps 2 and 8.

## Spec Linter
- **Path:** `python3 ~/.agents/scripts/lint-spec.py` (global, passed self-test: 13/13)
- **just target:** `lint-spec` → `python3 ~/.agents/scripts/lint-spec.py .agent/plan/<batch-id>-spec.md`
