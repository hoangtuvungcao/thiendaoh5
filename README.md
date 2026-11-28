# Thiên Kiếp Lục H5

> Game nhập vai tu tiên 2D trên trình duyệt. Client React/Vite kết nối thời gian thực tới máy chủ Rust; PostgreSQL lưu trạng thái và cấu hình game.

| Thế giới game | Bảng điều hành |
| --- | --- |
| <img src="web/assets/art/worldmap-bac.webp" alt="Bản đồ thế giới Thiên Kiếp Lục" width="560"> | <img src="docs/images/admin-overview.png" alt="Dashboard quản trị Thiên Kiếp Lục với dữ liệu minh họa" width="560"> |

Ảnh quản trị dùng dữ liệu minh họa từ môi trường kiểm thử.

Các hệ thống hiện có bao gồm tu luyện/tiến triển, chiến đấu, trang bị và rèn, hoạt động, giao dịch cùng quản trị người chơi. SePay là tùy chọn do người vận hành cấu hình; test mô phỏng không xác nhận đã nhận tiền thật. Đây là mô tả phạm vi runtime hiện tại, không phải cam kết parity đầy đủ với game public.

**Công nghệ:** Rust, React, Vite, PostgreSQL, WebSocket; có vỏ desktop Electron và mobile Capacitor.

Repo có thể build và chạy độc lập. [`database.sql`](database.sql) cùng cấp README chứa schema `h5`, catalog và cấu hình mặc định an toàn; không chứa tài khoản hoặc trạng thái người chơi đã chuyển từ môi trường cũ. Source Rust nhúng file này bằng `include_str!("../database.sql")` từ `src/`, nên không cần thư mục workspace cha hoặc repo khác.

## Chạy và kiểm tra

Yêu cầu Node.js 20.10 trở lên, npm, Rust/Cargo và PostgreSQL. Chạy từ thư mục repo `thiendaoh5/`:

```sh
npm --prefix web ci
make build fe-build
export DATABASE_URL='postgres://user:password@127.0.0.1:5432/thiendaoh5'
make run
```

Tạo database và tài khoản PostgreSQL tương ứng trước khi chạy, rồi thay URL ví dụ bằng thông tin local. Game ở `http://127.0.0.1:3000`; trang quản trị ở `/admin`. Mặc định server chỉ bind loopback. Đặt `ADMIN_TOKEN` ít nhất 32 ký tự trong môi trường server để dùng API quản trị; không đặt khóa trong frontend hoặc URL.

Mọi lần chạy binary server đều cần `DATABASE_URL` PostgreSQL; thiếu DB server sẽ dừng. Runtime, catalog, luật gameplay, cấu hình server và SePay đều đọc/ghi SQL trong schema `h5`. `APP_ENV=production` và `staging` hiện vẫn bị từ chối có chủ ý. Gameplay vẫn thay đổi `PersistentDb` trong bộ nhớ rồi ghi snapshot bằng một transaction SQL; nhiều handler còn dùng save best-effort, nên chưa có bảo chứng transaction/concurrency cho mọi giao dịch.

Server tự áp dụng `database.sql` của repo bằng một transaction khi khởi động; các connection luôn đặt `search_path=h5,public`. Khởi tạo mới không tạo sẵn người chơi; SePay mặc định tắt. Có thể chuẩn bị SQL thủ công trước khi chạy server:

```sh
psql "$DATABASE_URL" --set=ON_ERROR_STOP=1 --single-transaction --file database.sql
```

Chạy lệnh trên từ thư mục repo và chọn đúng database. Seed không ghi đè runtime, catalog hoặc cấu hình đã có. Database H5 cũ trong schema `public` được nhận diện và chuyển sang `h5` trong cùng transaction; nếu có bảng xung đột, quá trình dừng để bảo vệ dữ liệu. Không cần cờ import hoặc file dữ liệu JSON khi chạy. Catalog bắt buộc bị thiếu hoặc không hợp lệ khiến startup thất bại rõ ràng. JSONB vẫn được dùng cho dữ liệu gameplay có cấu trúc linh hoạt; dữ liệu đó nằm trong PostgreSQL, không phải file JSON. Sao lưu database trước khi nâng cấp; không dùng database vận hành cho test.

Kiểm tra: `make test`; PostgreSQL import/rollback thật trên container dùng một lần: `make test-postgres-import` (cần Docker). Suite shop chạy riêng bằng `npm --prefix web run test:shop`. Cần kiểm thử thiết bị và vận hành thật trước phát hành.

## Cấu trúc mã hiện tại

- `src/main.rs`, `src/routes/`, `src/ws.rs`: khởi tạo server, REST và kết nối/gameplay WebSocket.
- `src/systems/`: các hệ thống Rust tách theo miền. Các điểm bắt đầu thường dùng là `combat.rs`, `combat_effects.rs`, `combat_payloads.rs`, `combat_zones.rs`, `skill_pipeline.rs`, `cultivation.rs`, `progression.rs`, `progression_late.rs`, `inventory_smith.rs`, `social_economy.rs`, `social_activities.rs`, `social_world.rs` và `social_trade.rs`. Một phần xử lý được tách thành module con cùng thư mục.
- `web/src/`: frontend React/Vite hiện được phát triển; `web/dist/` là output build; `web/assets/` chứa tài nguyên game. Không giả định mọi cửa sổ frontend đều có consumer server tương ứng.
- `database.sql`: schema `h5`, seed catalog và cấu hình mặc định của game. Bảng `editable_catalogs` lưu tài liệu luật/catalog; các hệ thống đồng bộ nhận cache đã được nạp và kiểm tra từ SQL trước khi server phục vụ request.

## Phát triển

- Desktop Linux/Windows: `make desktop`. Android debug APK: `make android`.
- iOS: `make ios-open` trên macOS có Xcode; mở project để archive/ký release.
- Capacitor dùng URL emulator cho development. Khi đồng bộ native với máy chủ thật, đặt `GAME_SERVER_URL` là URL HTTPS; nếu đặt `APP_ENV=production` mà thiếu URL HTTPS, cấu hình sẽ từ chối build/sync. APK hiện là debug; ký Android/iOS release và kiểm thử thiết bị cần cấu hình/chứng chỉ riêng.

GitHub Actions có workflow thủ công **iOS build** trên runner macOS. Tạo repository secret `GAME_SERVER_URL` (HTTPS), vào **Actions → iOS build → Run workflow**; artifact trả về là app iOS Simulator chưa ký. IPA cho thiết bị/TestFlight vẫn cần Apple certificate và provisioning profile.

- Sửa giao diện trong `web/src/`, sau đó chạy `make fe-build`.
- Sửa luật gameplay trong `src/systems/`; sửa catalog qua trang quản trị hoặc SQL. Cập nhật seed tương ứng trong `database.sql` của repo cho deployment mới, kiểm tra handler/persistence liên quan, rồi chạy test phù hợp và `make build`.
- Thay đổi catalog có thể cần khởi động lại tiến trình để nạp dữ liệu mới. Hãy dùng dữ liệu tạm khi kiểm thử giao dịch.
- Không suy từ tên module hoặc handler rằng mọi trường hợp đã parity với game public; cần đối chiếu handler, dữ liệu và test của từng luồng.

## Quản trị và SePay

Trang quản trị là `/admin`, dùng `ADMIN_TOKEN` của đúng tiến trình server. Thao tác quản trị ảnh hưởng dữ liệu thật của tiến trình đó; kiểm thử nên dùng fixture. SePay được cấu hình riêng trong mục **Nạp tiền SePay** và mặc định không nhận tiền khi thiếu ngân hàng, tài khoản nhận, secret hoặc webhook HTTPS công khai. Trước khi kết nối dịch vụ thật, cần thử callback trên môi trường tạm và xác minh giao dịch trực tiếp tại ngân hàng.
