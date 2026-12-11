# apps/pos/src-tauri

## Owns
Rust backend: Tauri IPC commands, sqlx/SQLite persistence, and rust_decimal monetary math.

## Does Not Do
Does not render UI; frontend communicates exclusively via typed IPC commands over `src/services/posApi.ts`.

## Depends On
`tauri`, `sqlx` (SQLite), `rust_decimal`, `serde`/`serde_json`, `log`, `tauri-plugin-log`.

## File Index
- `Cargo.toml` — crate manifest
- `tauri.conf.json` — Tauri shell config
- `build.rs` — tauri-build
- `src/main.rs` — binary entry (calls lib)
- `src/lib.rs` — Tauri Builder setup and command registration
- `capabilities/default.json` — Tauri capability scope
