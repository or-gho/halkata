set shell := ["bash", "-euo", "pipefail", "-c"]

app_dir := "apps/pos"

default:
    @just --list

install:
    cd {{app_dir}} && npm install

dev-web:
    cd {{app_dir}} && VITE_POS_MODE=mock npm run dev -- --port 1420 --strictPort

dev-desktop:
    cd {{app_dir}} && cargo tauri dev

dev-android:
    cd {{app_dir}} && cargo tauri android dev

check:
    cd {{app_dir}} && npx tsc --noEmit
    cd {{app_dir}}/src-tauri && cargo check

test-e2e:
    cd {{app_dir}} && VITE_POS_MODE=mock npx playwright test

verify: check test-e2e
    cd {{app_dir}}/src-tauri && cargo test

build-apk:
    cd {{app_dir}} && cargo tauri android build --apk
