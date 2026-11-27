.PHONY: run build fe-build fe-dev desktop android db-check test

CARGO_TARGET_DIR ?= $(CURDIR)/target
PORT ?= 3000

## Khởi chạy máy chủ Rust + Web Frontend + Admin tại http://127.0.0.1:3000
run:
	CARGO_TARGET_DIR="$(CARGO_TARGET_DIR)" PORT="$(PORT)" cargo run --bin thiendaoh5-server

## Biên dịch nhanh máy chủ Rust
build:
	CARGO_TARGET_DIR="$(CARGO_TARGET_DIR)" cargo build --bin thiendaoh5-server

## Kiểm tra backend, hợp đồng UI/server, mạng và tài nguyên frontend
test:
	CARGO_TARGET_DIR="$(CARGO_TARGET_DIR)" cargo test --all-targets
	cd web && npm run test:admin && npm run test:sepay && npm run test:security && npm run test:network && npm run test:contracts && npm run test:assets

## Build frontend React (Vite) -> web/dist (máy chủ Rust tự phục vụ web/dist)
fe-build:
	cd web && npm run build

## Chạy Vite dev server (http://127.0.0.1:5173, proxy API/WS sang máy chủ Rust :3000)
fe-dev:
	cd web && npm run dev

## Đóng gói Desktop (Electron: Linux AppImage + Windows NSIS) -> web/release/
desktop:
	cd web && npm run desktop:build

## Build APK Android debug (Capacitor) -> web/android/app/build/outputs/apk/
android:
	cd web && ( [ -d android ] || npx cap add android ) && npm run android:build

## Kiểm tra thống kê Cơ sở dữ liệu SQLite (database/thiendaoh5.sqlite)
db-check:
	sqlite3 database/thiendaoh5.sqlite "SELECT 'accounts', COUNT(*) FROM accounts UNION ALL SELECT 'characters', COUNT(*) FROM characters UNION ALL SELECT 'items', COUNT(*) FROM items UNION ALL SELECT 'monsters', COUNT(*) FROM monsters UNION ALL SELECT 'skills', COUNT(*) FROM skills UNION ALL SELECT 'quests', COUNT(*) FROM quests UNION ALL SELECT 'maps', COUNT(*) FROM maps;"
