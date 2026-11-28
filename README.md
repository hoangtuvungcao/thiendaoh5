# Thiên Kiếp Lục H5

## Chạy và kiểm tra

Từ thư mục workspace:

```sh
npm --prefix thiendaoh5/web ci
make -C thiendaoh5 build CARGO_TARGET_DIR="$PWD/tutienpixel/target"
make -C thiendaoh5 fe-build
make -C thiendaoh5 run CARGO_TARGET_DIR="$PWD/tutienpixel/target"
```

Game ở `http://127.0.0.1:3000`; trang quản trị ở `/admin`. Trong `thiendaoh5/`, các lệnh tương đương là `make build`, `make fe-build`, `make run`. Mặc định server chỉ bind loopback. Đặt `ADMIN_TOKEN` ít nhất 32 ký tự trong môi trường server để dùng API quản trị; không đặt khóa trong frontend hoặc URL.

`APP_ENV=production` và `staging` hiện vẫn bị từ chối có chủ ý. Server đã có PostgreSQL adapter/migrations và một công cụ import legacy có backup, nhưng gameplay vẫn thay đổi `PersistentDb` trong bộ nhớ rồi ghi lại snapshot toàn bộ; nhiều handler còn dùng save best-effort, nên chưa có bảo chứng transaction/concurrency cho mọi giao dịch. Không coi đây là production-ready và không bật production bằng cách chỉ đặt `DATABASE_URL`.

Ở development, không đặt `DATABASE_URL` để tiếp tục dùng `data/runtime_db.json`. Với database PostgreSQL thử nghiệm, đặt `DATABASE_URL`; migrations chạy khi khởi động. Nếu PostgreSQL trống nhưng file runtime hiện có tài khoản/nhân vật, server dừng và không tự import. Chuyển dữ liệu chỉ bằng lệnh tường minh sau khi dừng game và chọn đúng database:

```sh
DATABASE_URL='postgres://…' cargo run --bin thiendaoh5-server -- \
  --import-runtime-json --source data/runtime_db.json --dry-run

# Chỉ sau khi kiểm tra báo cáo, dùng backup path mới trong thư mục đã tồn tại.
DATABASE_URL='postgres://…' cargo run --bin thiendaoh5-server -- \
  --import-runtime-json --source data/runtime_db.json --apply \
  --backup /safe-backups/runtime_db.before-postgres.json
```

Import chỉ nhận PostgreSQL chưa có runtime data, kiểm tra snapshot, hash mật khẩu legacy trước khi ghi, tạo backup không ghi đè và ghi dữ liệu cùng receipt trong một transaction. Source không bị xóa. Bản adapter hiện vẫn giữ một số payload JSONB cho cấu trúc gameplay động và vẫn ghi lại snapshot lớn; đây là cầu chuyển đổi, không phải schema cuối cùng. `database/schema.sql`, `seed.sql` và SQLite là dữ liệu/schema legacy, không dùng làm nguồn runtime production; `seed.sql` có thông tin đăng nhập mẫu. Runtime/config nhạy cảm đã bị bỏ khỏi Git index nhưng vẫn được giữ trên máy hiện tại.

Kiểm tra: `make -C thiendaoh5 test`; PostgreSQL import/rollback thật trên container dùng một lần: `make -C thiendaoh5 test-postgres-import`. Suite shop chạy riêng bằng `npm --prefix thiendaoh5/web run test:shop`. Cần kiểm thử thiết bị và vận hành thật trước phát hành.

## Cấu trúc mã hiện tại

- `src/main.rs`, `src/routes/`, `src/ws.rs`: khởi tạo server, REST và kết nối/gameplay WebSocket.
- `src/systems/`: các hệ thống Rust tách theo miền. Các điểm bắt đầu thường dùng là `combat.rs`, `combat_effects.rs`, `combat_payloads.rs`, `combat_zones.rs`, `skill_pipeline.rs`, `cultivation.rs`, `progression.rs`, `progression_late.rs`, `inventory_smith.rs`, `social_economy.rs`, `social_activities.rs`, `social_world.rs` và `social_trade.rs`. Một phần xử lý được tách thành module con cùng thư mục.
- `web/src/`: frontend React/Vite hiện được phát triển; `web/dist/` là output build; `web/assets/` chứa tài nguyên game. Không giả định mọi cửa sổ frontend đều có consumer server tương ứng.
- `database/tables/*.json`: catalog và dữ liệu tĩnh của game.
- `data/server_config.json`: cấu hình server legacy; `data/runtime_db.json`: save runtime của development/nguồn import. Ở PostgreSQL mode, cấu hình/runtime được nạp từ SQL; không chỉnh trực tiếp bất kỳ kho đang chạy nào.

## Phát triển

- Desktop Linux/Windows: `make desktop`. Android debug APK: `make android`.
- iOS: `make ios-open` trên macOS có Xcode; mở project để archive/ký release.
- Capacitor dùng URL emulator cho development. Khi đồng bộ native với máy chủ thật, đặt `GAME_SERVER_URL` là URL HTTPS; nếu đặt `APP_ENV=production` mà thiếu URL HTTPS, cấu hình sẽ từ chối build/sync. APK hiện là debug; ký Android/iOS release và kiểm thử thiết bị cần cấu hình/chứng chỉ riêng.

GitHub Actions có workflow thủ công **iOS build** trên runner macOS. Tạo repository secret `GAME_SERVER_URL` (HTTPS), vào **Actions → iOS build → Run workflow**; artifact trả về là app iOS Simulator chưa ký. IPA cho thiết bị/TestFlight vẫn cần Apple certificate và provisioning profile.

- Sửa giao diện trong `web/src/`, sau đó chạy `make fe-build`.
- Sửa luật/data gameplay trong `src/systems/` hoặc các file catalog; kiểm tra handler và persistence liên quan, rồi chạy test phù hợp và `make build`.
- Thay đổi catalog có thể cần khởi động lại tiến trình để nạp dữ liệu mới. Hãy dùng dữ liệu tạm khi kiểm thử giao dịch.
- Module có tên hoặc handler tồn tại không đồng nghĩa mọi trường hợp đã parity với game public. Trạng thái/gaps đã đối chiếu nằm trong [PROJECT_STATUS.md](../PROJECT_STATUS.md).

## Quản trị và SePay

Trang quản trị là `/admin`, dùng `ADMIN_TOKEN` của đúng tiến trình server. Thao tác quản trị ảnh hưởng dữ liệu thật của tiến trình đó; kiểm thử nên dùng fixture. SePay được cấu hình riêng trong mục **Nạp tiền SePay** và mặc định không nhận tiền khi thiếu ngân hàng, tài khoản nhận, secret hoặc webhook public. Xem [hướng dẫn SePay](../SEPAY_H5.md) trước khi kết nối dịch vụ thật.
