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

Kiểm tra: `make -C thiendaoh5 test`. Suite shop chạy riêng bằng `npm --prefix thiendaoh5/web run test:shop`. Lượt rà soát hiện tại có 8 test Rust đang lỗi; xem bảng H5 trong [tình trạng dự án](../PROJECT_STATUS.md) trước khi dùng kết quả cũ làm chứng nhận.

## Cấu trúc mã hiện tại

- `src/main.rs`, `src/routes/`, `src/ws.rs`: khởi tạo server, REST và kết nối/gameplay WebSocket.
- `src/systems/`: các hệ thống Rust tách theo miền. Các điểm bắt đầu thường dùng là `combat.rs`, `combat_effects.rs`, `combat_payloads.rs`, `combat_zones.rs`, `skill_pipeline.rs`, `cultivation.rs`, `progression.rs`, `progression_late.rs`, `inventory_smith.rs`, `social_economy.rs`, `social_activities.rs`, `social_world.rs` và `social_trade.rs`. Một phần xử lý được tách thành module con cùng thư mục.
- `web/src/`: frontend React/Vite hiện được phát triển; `web/dist/` là output build; `web/assets/` chứa tài nguyên game. Không giả định mọi cửa sổ frontend đều có consumer server tương ứng.
- `database/tables/*.json`: catalog và dữ liệu tĩnh của game.
- `data/server_config.json`: cấu hình server; `data/runtime_db.json`: dữ liệu runtime được lưu bởi server hiện tại. Không chỉnh kho đang chạy bằng tay.

## Phát triển

- Sửa giao diện trong `web/src/`, sau đó chạy `make fe-build`.
- Sửa luật/data gameplay trong `src/systems/` hoặc các file catalog; kiểm tra handler và persistence liên quan, rồi chạy test phù hợp và `make build`.
- Thay đổi catalog có thể cần khởi động lại tiến trình để nạp dữ liệu mới. Hãy dùng dữ liệu tạm khi kiểm thử giao dịch.
- Module có tên hoặc handler tồn tại không đồng nghĩa mọi trường hợp đã parity với game public. Trạng thái/gaps đã đối chiếu nằm trong [PROJECT_STATUS.md](../PROJECT_STATUS.md).

## Quản trị và SePay

Trang quản trị là `/admin`, dùng `ADMIN_TOKEN` của đúng tiến trình server. Thao tác quản trị ảnh hưởng dữ liệu thật của tiến trình đó; kiểm thử nên dùng fixture. SePay được cấu hình riêng trong mục **Nạp tiền SePay** và mặc định không nhận tiền khi thiếu ngân hàng, tài khoản nhận, secret hoặc webhook public. Xem [hướng dẫn SePay](../SEPAY_H5.md) trước khi kết nối dịch vụ thật.
