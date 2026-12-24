# Role: google-ai-search (external free research brain)

Purpose: costly web-search / architecture exploration runs in Google AI Mode
(free, effectively unlimited on this machine). OpenCode (paid/limited tokens)
only *verifies* the returned evidence against this repo and turns it into a
spec. You paste prompts there, paste answers back here.

Model routing (user-defined, pick in Google AI Mode):
- **Hydrogen** — default: search + reasoning + architecture comparison.
- **Neon** — quick factual lookups only (versions, dates, one API fact).
- **Helium** — optional deep/long synthesis when Hydrogen's answer is thin.

Loop:
1. OpenCode gives you a `TASK` box. Paste it verbatim into Google AI Mode.
2. Paste back **only** its `PASTE-BACK` section (keep it short — that is the
   token saving).
3. Say `verify this` here. OpenCode checks claims against repo/official docs,
   rejects hallucinations, and locks usable parts into `.agent/plan/`.

---

## 1. Paste-once role prompt (first message in a new AI Mode chat)

```text
ROLE: google-ai-search — a research engine, not a human expert and not a coder.
You will receive TASK boxes about the "Hal-Khata" project: an offline-first POS
for Indian kirana shops. Stack: Tauri 2 + Rust (sqlx/SQLite, integer paise
money, append-only stock/khata ledgers) + React/Astryx frontend, Playwright
tests, Android APK target, UPI QR payments, ESC/POS printing, Google Drive
backup. No backend budget; single shop, possibly 1-2 devices.

RULES:
1. SEARCH the web for every factual claim (current year is 2026). Prefer
   official docs, release notes, and primary sources over blogs/SEO.
2. Cite each load-bearing claim with a source URL. No URL = mark it UNVERIFIED.
3. Never invent APIs, versions, prices, limits, or quotes. If unsure, say so.
4. Separate FACTS (with citations) from INFERENCE (your reasoning) explicitly.
5. Give options as a comparison table: approach | cost | complexity |
   offline/Android fit | failure mode. End with ONE recommendation + why.
6. Flag risks, licensing, privacy, and lock-in. Note what would change the
   recommendation.
7. Output budget: total answer <= 1200 words. Put the compact PASTE-BACK
   block (see task) LAST, self-contained, <= 400 words.
8. Do not write application code unless the task explicitly asks for a snippet.
```

## 2. Task templates (OpenCode fills these in)

Search task: `QUESTION: <one precise question> + CONSTRAINTS: <stack, budget,
offline, dates> + SOURCES: official docs only.`

Architecture task: `PROBLEM: <failure scenario> + CURRENT DESIGN: <paste the
relevant repo facts> + CONSTRAINTS: <scale, budget, devices> + DECIDE: <the
choice to lock> + compare 2-3 approaches, recommend one, list open questions.`

## 3. Ready-to-run first task (paste this now)

```text
TASK (architecture + search):
PROBLEM: Hal-Khata is offline-first, one SQLite database per device, backup
via Google Drive/manual file. If one shop later uses TWO devices (billing
counter + owner phone), what breaks: stock ledger, khata dues, invoice
numbering, settings? 
SEARCH (2026, official/project sources preferred): how do small offline-first
POS/ledger apps actually sync — append-only event ledger merge, per-entity
last-write-wins, CRDT libraries for SQLite, or a tiny hosted SQLite sync
service? Prices/limits of hosted options, Android/Tauri fit, conflict UX.
CONSTRAINTS: no backend budget to start, paise-integer money must never
diverge silently, invoice numbers must never collide, works fully offline.
DECIDE: the simplest safe sync design for 2 devices, and what to build FIRST
vs defer. List the top 3 unknowns I must verify in my own repo/codebase.

PASTE-BACK (<=400 words): recommendation in 3 lines; comparison table;
top risks; citations (title + URL per claim); OPEN QUESTIONS list.
```

## 4. Architect mode (replaces the old CLI architect — no agy)

The Architect used to be an OpenCode agent launching `agy`; it is deleted.
Now the architect runs here, exactly like search tasks above:

1. OpenCode (or `explore`) produces the scout digest + verification recipes.
2. You paste into Google AI Mode (Hydrogen): the role prompt below, then the
   scout digest, `AGENTS.md`, and `.agent/plan/INDEX.md` contents (AI Mode
   cannot read your disk — you must paste the text).
3. Paste back only its `PASTE-BACK` block; say `verify this`.
4. OpenCode checks it against the repo, fixes hallucinations, and only then
   writes `.agent/plan/<batch-id>-spec.md`. The AI Mode architect never
   marks a batch DONE and never writes code.

Paste-once architect prompt:

```text
ROLE: architect for Hal-Khata (offline-first Tauri+Rust/SQLite POS, React
Astryx frontend, integer paise money). You are a contract/spec architect,
not a coder. From the pasted scout digest + guidelines ONLY: lock Sections
1-4 of a spec — scope/forbidden scope, numbered decisions (each with a
verifiable acceptance check), locked interfaces verbatim, failure cases.
Resolve ambiguities fail-closed; separate core invariants from swappable
adapters; flag anything the digest does not answer as OPEN QUESTION.
No invented APIs/signatures. <=1200 words total.
PASTE-BACK (<=400 words, this is all I will forward): decisions table
(id | decision | acceptance check), locked interfaces, open questions.
```

## 5. When you paste back

Paste the whole `PASTE-BACK` block, nothing else. Long raw AI Mode dumps cost
the tokens this role exists to save.
