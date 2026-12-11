# apps/pos/src

## Owns
React 19 + Meta Astryx UI views, components, and client-side state for the POS.

## Does Not Do
Never calls `__TAURI__` / Tauri IPC directly; all backend access goes through `src/services/posApi.ts`.

## Depends On
`src/services/posApi.ts`, `@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@stylexjs/stylex`, `react`.

## Local Skills
.agent/skill/pos-ui-astryx/SKILL.md

## File Index
- `App.tsx` — root component
- `main.tsx` — React entry point
- `services/posApi.ts` — typed POS API boundary (planned; the only frontend->backend contract)
