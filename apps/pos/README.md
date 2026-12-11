# apps/pos

## Owns
The Hal-Khata POS application as a whole: the React 19 frontend (`src/`) and the Tauri shell/backend (`src-tauri/`).

## Does Not Do
Does not own shared libraries, design tokens, or deployment tooling outside this app.

## Depends On
`@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@stylexjs/stylex`, `react`, `react-dom` (frontend); `tauri` crate (backend).

## File Index
- `package.json` — dependencies and Vite scripts
- `vite.config.ts` — Vite build config
- `tsconfig.json` — TypeScript config
- `index.html` — app entry HTML
- `theme.template.ts` — Astryx theme wiring
- `playwright.config.ts` — Playwright config
- `src/` — React frontend (see src/README.md)
- `src-tauri/` — Rust backend (see src-tauri/README.md)
- `tests/` — app-level tests
