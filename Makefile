.PHONY: run build build-release release fe-build fe-dev desktop android ios-open db-check test test-postgres-import

CARGO_TARGET_DIR ?= $(CURDIR)/target
PORT ?= 3000

## Khởi chạy máy chủ Rust + Web Frontend + Admin tại http://127.0.0.1:3000
run:
	CARGO_TARGET_DIR="$(CARGO_TARGET_DIR)" PORT="$(PORT)" cargo run --locked --bin thiendaoh5-server

## Biên dịch nhanh máy chủ Rust
build:
	CARGO_TARGET_DIR="$(CARGO_TARGET_DIR)" cargo build --locked --bin thiendaoh5-server

## Build máy chủ tối ưu, giữ nguyên phiên bản dependency trong Cargo.lock
build-release:
	CARGO_TARGET_DIR="$(CARGO_TARGET_DIR)" cargo build --locked --release --bin thiendaoh5-server

## Build máy chủ release và frontend đã qua kiểm tra tham chiếu production
release: build-release fe-build

## Kiểm tra backend, hợp đồng UI/server, mạng và tài nguyên frontend
test:
	CARGO_TARGET_DIR="$(CARGO_TARGET_DIR)" env -u DATABASE_URL -u THIENDAOH5_TEST_DATABASE_URL -u GAME2_TEST_DATABASE_URL cargo test --locked --all-targets
	cd web && npm test
	node --test scripts/*.test.mjs scripts/dual-capacity/*.test.mjs

## Chạy kiểm thử import/rollback PostgreSQL trong container dùng một lần (cần Docker)
test-postgres-import:
	bash ./scripts/test-postgres-import.sh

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
	cd web && ( [ -d android ] || npm run android:add ) && ANDROID_HOME="$${ANDROID_HOME:-$${ANDROID_SDK_ROOT:-$$HOME/Android/Sdk}}" npm run android:build

## Mở project iOS trong Xcode (cần macOS/Xcode; archive/sign release trong Xcode).
ios-open:
	@if [ "$$(uname -s)" != "Darwin" ]; then echo "iOS build requires macOS and Xcode." >&2; exit 2; fi
	cd web && ( [ -d ios ] || npm run ios:add ) && npm run ios:open

## Kiểm tra thống kê PostgreSQL của H5 (chỉ đọc DATABASE_URL đã cấu hình)
db-check:
	@test -n "$$DATABASE_URL" || { printf '%s\n' 'DATABASE_URL is required.' >&2; exit 2; }
	psql "$$DATABASE_URL" --no-psqlrc --set ON_ERROR_STOP=1 --command "SELECT 'accounts' AS kind, COUNT(*) FROM h5.accounts UNION ALL SELECT 'characters', COUNT(*) FROM h5.characters UNION ALL SELECT 'catalogs', COUNT(*) FROM h5.editable_catalogs UNION ALL SELECT 'sepay_orders', COUNT(*) FROM h5.sepay_orders;"
