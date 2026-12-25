# Role: Swarm Coordination (`coordinator` / `cally` / `bruse`)

This document records how Hal-Khata uses `/swarm` to coordinate CLI agents, external web AI (Claude / Google AI Studio / Google AI Mode), and the human in the loop while preserving quota.

## Topology & Communication

- **`coordinator` (orchestrator):** Talks to the user, splits work into pure (2–3 file) vs. effectful/CLI tasks with non-overlapping scopes, delegates to `cally`, `bruse`, and the user, judges returned outputs, and updates `.agent/plan/` / `INDEX.md`. Never does heavy coding/test runs inline.
- **`cally` (CLI delegation + post-audit refactoring):** Runs repository CLI workflows, delegates effect-based/CLI tasks to the right CLI agent/model per `AGENTS.md` (below), and handles **refactoring/fixes after the audit** (`NEEDS FIXES` / cleanup items) before re-audit. Reports concise results + exact commands/exit codes back to `@coordinator`.
- **`bruse` (browser / web-prompt relay + refactor-to-fit):** Handles pure-functional or small, self-contained tasks touching only **2–3 files**. To save quota and heavy write tokens (avoiding expensive DOM reading / tab driving and offloading greenfield code generation to external web models), `bruse` uses a **human-in-the-loop prompt relay + refactoring** workflow:
  1. Receive a scoped 2–3 file task from `@coordinator`.
  2. Return a compact, self-contained **paste-ready prompt** for Claude or Google AI Studio (including exact file paths, signatures, constraints, and expected output format).
  3. Wait for the user (directly or via `@coordinator`) to paste back the web model's code.
  4. **Refactor and integrate** the pasted code so it fits cleanly into the existing codebase (imports, types, conventions, error handling, wiring), verify no unrelated files were touched, and report `[done]` back to `@coordinator`.
  - When explicitly instructed to browse a live page and quota allows, `bruse` can inspect/interact directly; otherwise stay in prompt-relay mode.
- **Why this 2-worker split saves tokens:** Heavy write tokens are offloaded to Claude / Google AI Studio (via `bruse`) and CLI agents (via `cally`), while Gemini Helium tokens are spent mainly on **reading and refactoring**, which is cheaper and much more cache-efficient.
- **User (human in the loop):** Primarily talks to `coordinator`, may talk directly to `bruse` during prompt relay, pastes prompts into Claude / Google AI Studio / Google AI Mode, and pastes responses back to save browser/DOM token cost.

## Updated Practical Model Routing (Dec 2026)

| Task Type | Runner |
| --- | --- |
| **Pure-functional 2–3 file chunks** | `bruse` (prompt relay to Claude / Google AI Studio → refactor to fit) |
| **Light tasks / Stage-0 scout** | OpenCode `nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b` |
| **Goldfish & Audit reviews** | `pi --provider openai-codex --model gpt-6-luna --tools read` |
| **Core / multi-file implementation & post-audit fixes** | `cally` directly (no dependency on unavailable OpenCode coding CLIs) |

## CLI Task Routing (from `AGENTS.md` & `.agent/roles/google-ai-search.md`)

`cally` routes CLI tasks according to the Hal-Khata pipeline:

| Stage / Task Type | Tool / Role | Notes |
| --- | --- | --- |
| Scout (Stage 0 & Stage 3.5) | `explore` (read-only) | ≤80-line digest `.agent/plan/<batch>-scout.md` or packet sanity check |
| Spec drafting (`@sutra`) & verify triage (`@pramana`) | Orchestrator / spec workflow | Locks §§1–4; generates/cites `.agent/skill/<domain>-verify/SKILL.md` |
| External research & Architect | Google AI Mode (human relay) | Per `.agent/roles/google-ai-search.md` (Hydrogen default, Neon quick lookup, Helium deep synthesis). No CLI architect. |
| Spec review (`@goldfish`) | `agy` CLI (plan/sandbox) | Reviews Handoff Box only; `PASS` before any worker starts |
| Isolated slice build (small/normal) | `worker-ant` | One slice per fresh call; paired with verify skill + run command |
| Isolated slice build (large / ant fallback) | `worker-horse` (`agy` CLI) | Escalate only when `worker-ant` fails/is too slow or slice is large |
| Audit packet generation | `python3 ~/.agents/scripts/build-audit-packet.py --repo-root /home/m/hal-khata --batch-id <batch>` | Deterministic, fresh every round; never LLM-transcribed |
| Audit (`@audit`) | `auditor` (`agy` CLI read-only) | Packet + spec + `AGENTS.md` only; `PASS` required before `DONE` |
| Fix loop (`@nidana`) | `doctor` | Failing repro first, surgical fix, re-run verify + `just verify`, re-audit fresh |
| Learning (`@evolve`) | `evolver` | Optional; logs friction to `.agent/EXPERIENCE.md` |

## Standard Verification Commands

- `lint-spec`: `python3 ~/.agents/scripts/lint-spec.py .agent/plan/<batch-id>-spec.md`
- `just check`: `cd apps/pos && npx tsc --noEmit` + `cd apps/pos/src-tauri && cargo check`
- `just test-e2e`: `cd apps/pos && VITE_POS_MODE=mock npx playwright test`
- `cargo test`: `cd apps/pos/src-tauri && cargo test`
- `just verify`: runs `check` + `test-e2e` + `cargo test`
- `build + doctor`: `cd apps/pos && npm run build && npx astryx doctor --built dist`

## Guardrails

- Never edit the same file from two workers in parallel; assign explicit `allowed_paths`.
- Never mark a batch `DONE` without a `Verdict: PASS` audit artifact.
- Prefer short `PASTE-BACK` / prompt-relay blocks over raw web dumps or unnecessary browser DOM reads.
