#!/usr/bin/env bash
# Temporary helper: emit per-file scoped unified diffs vs base c10ec8f3 for Appendix C.
set -euo pipefail
cd /home/m/hal-khata
BASE=c10ec8f3
OUT=.agent/plan/.tmp-scoped-diffs
rm -rf "$OUT"
mkdir -p "$OUT"

emit() {
  local path="$1"
  local name
  name="$(printf '%s' "$path" | tr '/' '_')"
  {
    printf '### `%s` vs `c10ec8f3`\n' "$path"
    printf '```diff\n'
    jj --no-pager diff --from "$BASE" --to @ --git -- "$path"
    printf '```\n'
  } > "$OUT/$name.md"
  printf '%s -> %s lines\n' "$path" "$(wc -l < "$OUT/$name.md")"
}

emit ".agent/plan/INDEX.md"
emit ".agent/plan/b-02-spec.md"
emit "apps/pos/package-lock.json"
emit "apps/pos/package.json"
emit "apps/pos/src/services/posApi.ts"
emit "apps/pos/src-tauri/Cargo.lock"
emit "apps/pos/src-tauri/Cargo.toml"
emit "apps/pos/src-tauri/migrations/0001_init.sql"
emit "apps/pos/src-tauri/src/lib.rs"
