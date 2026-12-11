#!/usr/bin/env python3
"""Temporary helper: rebuild Appendix C of the b-02 audit packet from the
regenerated per-path scoped unified diffs (jj diff --from c10ec8f3 --to @ --git)."""
import pathlib

ROOT = pathlib.Path("/home/m/hal-khata")
PACKET = ROOT / ".agent/plan/b-02-audit-packet.md"
DIFFDIR = ROOT / ".agent/plan/.tmp-scoped-diffs"

# (packet heading path, generated file basename) in the order used by the packet.
ORDER = [
    ("apps/pos/src-tauri/Cargo.toml", "apps_pos_src-tauri_Cargo.toml.md"),
    ("apps/pos/src-tauri/migrations/0001_init.sql", "apps_pos_src-tauri_migrations_0001_init.sql.md"),
    ("apps/pos/src-tauri/src/lib.rs", "apps_pos_src-tauri_src_lib.rs.md"),
    ("apps/pos/src/services/posApi.ts", "apps_pos_src_services_posApi.ts.md"),
    ("apps/pos/package.json", "apps_pos_package.json.md"),
    ("apps/pos/package-lock.json", "apps_pos_package-lock.json.md"),
    ("apps/pos/src-tauri/Cargo.lock", "apps_pos_src-tauri_Cargo.lock.md"),
    (".agent/plan/b-02-spec.md", ".agent_plan_b-02-spec.md.md"),
    (".agent/plan/INDEX.md", ".agent_plan_INDEX.md.md"),
]

text = PACKET.read_text(encoding="utf-8")
marker = "## Appendix C — Full scoped diff vs explicit base `c10ec8f3`"
idx = text.index(marker)
head = text[:idx]

intro = (
    marker
    + "\n"
    + "Base: `qzkswmkx c10ec8f3` \"chore: bootstrap hal-khata\" — the sole parent commit in `jj` history "
    + "(verified via `jj log`). There is no committed b-01 checkpoint, so this scoped diff (the 9 b-02 "
    + "implementation/lifecycle paths below, `jj diff --git` vs that base) is cumulative for shared files "
    + "(`posApi.ts`, `lib.rs` vs their bootstrap stubs); **b-02-only isolation remains UNVERIFIED** (see §2). "
    + "This appendix provides the complete scoped diff so the exact b-02-relevant changes are auditable "
    + "line-by-line against that explicit base.\n"
    + "\n"
    + "Generated with `jj --no-pager diff --from c10ec8f3 --to @ --git -- <path>` per path, after the "
    + "Lens-audit fix round (`checkout_core` customer_id pre-check restructure + new "
    + "`checkout_unknown_customer_rejected_any_mode` regression test in `apps/pos/src-tauri/src/lib.rs`). "
    + "All 9 b-02 paths are included below.\n"
)

parts = [head, intro]
for heading_path, fname in ORDER:
    body = (DIFFDIR / fname).read_text(encoding="utf-8")
    # The generated files already carry their own "### `path` vs `c10ec8f3`" heading.
    assert body.startswith("### "), fname
    parts.append("\n" + body)

PACKET.write_text("".join(parts), encoding="utf-8")
print("Appendix C rebuilt; packet lines =", len(PACKET.read_text(encoding='utf-8').splitlines()))
