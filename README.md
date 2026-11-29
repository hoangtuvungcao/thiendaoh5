# Thiên Kiếp Lục H5

> Game nhập vai tu tiên 2D trên trình duyệt. Client React/Vite kết nối thời gian thực tới máy chủ Rust; PostgreSQL lưu trạng thái và cấu hình game.

| Chơi thử trên trình duyệt | Bảng điều hành web |
| --- | --- |
| <img src="docs/images/gameplay-smoke.png" alt="Ảnh chơi thử Thiên Kiếp Lục trên trình duyệt, ở đoạn hội thoại mở đầu" width="560"> | <img src="docs/images/admin-overview.png" alt="Bảng điều hành web Thiên Kiếp Lục với dữ liệu kiểm thử" width="560"> |

Ảnh game và bảng điều hành là ảnh chụp từ browser smoke test, dùng tài khoản/dữ liệu kiểm thử; ảnh game đang hiển thị hội thoại mở đầu, không phải ảnh server production.

Bản tái tạo dựa trên client public, với luật server do dự án triển khai cho các tương tác còn thiếu. Có nhiệm vụ, tu luyện, kỹ năng/PvP, Đạo Vực, trang bị/rèn, linh sủng/đồng hành, gia viên, boss/bí cảnh, bang hội, chợ, sự kiện, thư và quản trị. Xem [luật chơi của bản này](docs/LOCAL_GAMEPLAY.md) để biết điều kiện và cách dùng các hệ thống vừa hoàn thiện.

**Công nghệ:** Rust, React, Vite, PostgreSQL, WebSocket; có vỏ desktop Electron và mobile Capacitor.

Repo có thể build và chạy độc lập. [`database.sql`](database.sql) cùng cấp README chứa schema `h5`, catalog và cấu hình mặc định an toàn; không chứa tài khoản hoặc trạng thái người chơi đã chuyển từ môi trường cũ. Source Rust nhúng file này bằng `include_str!("../database.sql")` từ `src/`, nên không cần thư mục workspace cha hoặc repo khác.

## Chạy và kiểm tra

Yêu cầu Node.js 22.12 trở lên, npm, Rust/Cargo và PostgreSQL. Chạy từ thư mục repo `thiendaoh5/`:

```sh
npm --prefix web ci
make build fe-build
export DATABASE_URL='postgres://user:password@127.0.0.1:5432/thiendaoh5'
make run
```

Tạo database và tài khoản PostgreSQL tương ứng trước khi chạy, rồi thay URL ví dụ bằng thông tin local. Game ở `http://127.0.0.1:3000`; trang quản trị ở `/admin`. Mặc định server chỉ bind loopback. Đặt `ADMIN_TOKEN` ít nhất 32 ký tự trong môi trường server để dùng API quản trị; không đặt khóa trong frontend hoặc URL.

Mọi lần chạy binary server đều cần `DATABASE_URL` PostgreSQL. Runtime, catalog, luật gameplay, cấu hình server và SePay đọc/ghi SQL trong schema `h5`. `APP_ENV=staging` và `production` yêu cầu `DATABASE_URL`, `ADMIN_TOKEN` tối thiểu 32 ký tự, `PUBLIC_ORIGIN` HTTPS và `CORS_ALLOWED_ORIGINS` liệt kê chính xác các origin HTTPS, bao gồm `PUBLIC_ORIGIN`. Giao dịch lưu thành công trước khi công bố thay đổi; server giữ quyền ghi độc quyền trên database và từ chối tiếp tục ghi khi mất quyền này.

Server tự áp dụng `database.sql` của repo bằng một transaction khi khởi động; các connection luôn đặt `search_path=h5,public`. Khởi tạo mới không tạo sẵn người chơi; SePay mặc định tắt. Có thể chuẩn bị SQL thủ công trước khi chạy server:

```sh
psql "$DATABASE_URL" --set=ON_ERROR_STOP=1 --single-transaction --file database.sql
```

Chạy lệnh trên từ thư mục repo và chọn đúng database. Seed không ghi đè runtime, catalog hoặc cấu hình đã có. Database H5 cũ trong schema `public` được nhận diện và chuyển sang `h5` trong cùng transaction; nếu có bảng xung đột, quá trình dừng để bảo vệ dữ liệu. Không cần cờ import hoặc file dữ liệu JSON khi chạy. Catalog bắt buộc bị thiếu hoặc không hợp lệ khiến startup thất bại rõ ràng. JSONB vẫn được dùng cho dữ liệu gameplay có cấu trúc linh hoạt; dữ liệu đó nằm trong PostgreSQL, không phải file JSON. Sao lưu database trước khi nâng cấp; không dùng database vận hành cho test.

Kiểm tra source hiện tại: `make test`; PostgreSQL import/rollback trên container dùng một lần: `make test-postgres-import` (cần Docker). Suite shop: `npm --prefix web run test:shop`. [Báo cáo xác minh ngày 29/11](docs/VERIFICATION.md) ghi rõ các snapshot test/build/SQL/browser đã đạt, lỗi fixture đã sửa và giới hạn của chuỗi chạy tiếp. [Bài tải đồng thời hai game đúng ngân sách](docs/capacity-dual-2026-11-29.md) đã đạt workload 5 H5 + 10 Pixel trong 180 giây trên đúng release; chưa suy ra trần CCU production. [Báo cáo tải H5 ngày 28/11](docs/capacity-h5-2026-11-28.md) chỉ là bằng chứng của đúng snapshot/ngân sách được nêu.

Backend `current11` ngày **29/11/2026**, từ **04:04:33 đến 04:10:27** (Asia/Ho_Chi_Minh), đạt **1.081/1.081 test**, PostgreSQL thật **2/2**, release build và cả ba nhóm browser/assets, basic audit, quản trị. Cả 168 đầu vào Rust/Cargo/SQL giữ nguyên; source SHA256 là `bda085751e81a5ee203d23765e87bed1b3d2e078db3ff1f1fb214221189951fe`, binary release là `dbd3c0d6946752b90090d0280abd9dafb76c7cc06f99b2d8d12bc3b2f2c8177d`. Xem [xác minh đầy đủ](docs/VERIFICATION.md), [test](docs/capacity-evidence/2026-11-29/SHA256SUMS.h5-current11-tests), [PostgreSQL](docs/capacity-evidence/2026-11-29/SHA256SUMS.h5-current11-postgres), [release](docs/capacity-evidence/2026-11-29/SHA256SUMS.h5-current11-release) và [tích hợp](docs/capacity-evidence/2026-11-29/SHA256SUMS.h5-current11-integration). Frontend đạt riêng **80/80 test**; 863 đầu vào source/test/config của lượt này được [đối chiếu lại không đổi lúc 04:10:02](docs/capacity-evidence/2026-11-29/thiendaoh5-frontend-current11-equivalence.json). `current10` là snapshot lịch sử. Tooling H5 đạt riêng **88/88**. Bài tải đồng thời được ghi ở báo cáo riêng; các gate này không chứng nhận mọi môi trường production hoặc phần mềm tuyệt đối không còn lỗi.

## Docker Compose độc lập

Repo có [`Dockerfile`](Dockerfile), [`compose.yaml`](compose.yaml) và [`.env.example`](.env.example) để build/chạy H5 với PostgreSQL riêng. Image tự build frontend/backend và chứa tài nguyên game; không phụ thuộc repo Pixel hoặc SQL ở workspace cha. Compose mặc định publish game trên `127.0.0.1:3000`, giữ cổng PostgreSQL bên trong network và yêu cầu origin HTTPS qua reverse proxy.

Xem [hướng dẫn triển khai](docs/DEPLOYMENT.md) để tạo secret, cấu hình HTTPS, backup/restore và nâng cấp. `compose.vps-small.yaml` phân bổ tài nguyên khi chạy cả H5 và Pixel trên một VPS 2 CPU/2 GiB; mỗi repo vẫn có PostgreSQL, user, network và volume riêng. Build image trên máy build/CI trước khi chuyển lên VPS nhỏ.

`WS_MAX_CONNECTIONS` giới hạn tổng kết nối WebSocket đang mở, kể cả kết nối đang xác thực; nhận số nguyên 1–10000. Dev/test giữ mặc định 512; `staging`/`production` phải đặt rõ giới hạn đã đo cho đúng release, database và VPS, nếu không server dừng trước khi mở cổng. Đây là chặn admission chứ không phải số CCU đã chứng minh. Đầy giới hạn trả HTTP 503; socket chưa xác thực hết hạn sau 10 giây. `/health` kiểm tra tiến trình; `/readyz` kiểm tra SQL và quyền ghi.

## Cấu trúc mã hiện tại

- `src/main.rs`, `src/routes/`, `src/ws.rs`: khởi tạo server, REST và kết nối/gameplay WebSocket.
- `src/systems/`: các hệ thống Rust tách theo miền. Các điểm bắt đầu thường dùng là `combat.rs`, `combat_effects.rs`, `combat_payloads.rs`, `combat_zones.rs`, `skill_pipeline.rs`, `cultivation.rs`, `progression.rs`, `progression_late.rs`, `inventory_smith.rs`, `social_economy.rs`, `social_activities.rs`, `social_world.rs` và `social_trade.rs`. Một phần xử lý được tách thành module con cùng thư mục.
- `web/src/`: frontend React/Vite; `web/tooling/`: mã nguồn hỗ trợ build và kiểm tra closure; `web/assets/`: tài nguyên game được server phục vụ trực tiếp.
- `web/dist/`, `web/release/`, `web/build/` và `web/.cache/`: output/cache sinh tự động, không chứa source. `web/build/ios/` dành cho Xcode DerivedData; Vite dùng `web/.cache/vite/`.
- `database.sql`: schema `h5`, seed catalog và cấu hình mặc định của game. Bảng `editable_catalogs` lưu tài liệu luật/catalog; các hệ thống đồng bộ nhận cache đã được nạp và kiểm tra từ SQL trước khi server phục vụ request.

## Phát triển

Xem [build nhẹ, tải và chơi web](docs/web-performance.md) để chọn PWA hoặc bản cài đặt; [native shell](docs/native-shell.md) mô tả gói nhỏ chỉ kết nối máy chủ. Game web được build/triển khai riêng theo [frontend releases](docs/frontend-releases.md).

- Desktop Linux/Windows: `make desktop`. Android debug APK: `make android`.
- Android dùng Capacitor 7, JDK 21 và Android SDK 35; hỗ trợ thiết bị từ Android 6 (API 23). Gradle 8.11.1 được tải qua wrapper trong repo.
- iOS: `make ios-open` trên macOS có Xcode; mở project để archive/ký release.
- Capacitor dùng URL emulator cho development. Khi đồng bộ native với máy chủ thật, đặt `GAME_SERVER_URL` là URL HTTPS; nếu đặt `APP_ENV=production` mà thiếu URL HTTPS, cấu hình sẽ từ chối build/sync. APK mặc định là debug. Android Release đọc `ANDROID_KEYSTORE_PATH`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` và `ANDROID_KEY_PASSWORD` từ môi trường; task `assembleRelease`/`bundleRelease` từ chối chạy nếu thiếu một giá trị hoặc đường dẫn keystore không tồn tại. Không commit keystore/mật khẩu; quản lý chúng bằng secret store và sao lưu keystore riêng an toàn. iOS vẫn cần Apple certificate/provisioning profile do nhà phát hành cung cấp.

Ví dụ đóng gói Android AAB đã đồng bộ với server HTTPS production (sau khi cung cấp đủ bốn biến ký trong môi trường bảo mật):

```sh
cd web
APP_ENV=production GAME_SERVER_URL=https://h5.example.com npm run mobile:sync -- android
cd android
./gradlew bundleRelease
```

AAB nằm dưới `web/android/app/build/outputs/bundle/release/`; không phát hành trước khi xác minh chữ ký, URL server, versioning và cài/chạy thử trên thiết bị thật.

GitHub Actions tự chạy test, build và kiểm tra PostgreSQL dùng một lần khi push/PR (`.github/workflows/ci.yml`). Workflow này không đo tải production. Workflow thủ công **iOS build** chạy trên runner macOS: tạo repository secret `GAME_SERVER_URL` (HTTPS), vào **Actions → iOS build → Run workflow**; artifact trả về là app iOS Simulator chưa ký. IPA cho thiết bị/TestFlight vẫn cần Apple certificate và provisioning profile.

- Sửa giao diện trong `web/src/`, sau đó chạy `make fe-build`.
- Chuẩn bị bản phát hành bằng `make release`: backend dùng `cargo build --locked --release`, frontend dùng cùng gate kiểm tra closure cho web/desktop/mobile và từ chối source map trong output. `make build` vẫn là bản debug để phát triển; deployment Docker tự build release.
- Sửa luật gameplay trong `src/systems/`; sửa catalog qua trang quản trị hoặc SQL. Cập nhật seed tương ứng trong `database.sql` của repo cho deployment mới, kiểm tra handler/persistence liên quan, rồi chạy test phù hợp và `make build`.
- Thay đổi catalog có thể cần khởi động lại tiến trình để nạp dữ liệu mới. Hãy dùng dữ liệu tạm khi kiểm thử giao dịch.
- Luật chơi được kiểm soát ở server; thêm tính năng phải kiểm tra cả thao tác giao diện, tiến trình nhiệm vụ và rollback/gửi lại khi lưu SQL thất bại.

## Quản trị và SePay

Trang quản trị là `/admin`, dùng `ADMIN_TOKEN` của đúng tiến trình server. Thao tác quản trị ảnh hưởng dữ liệu thật của tiến trình đó; kiểm thử nên dùng fixture. SePay được cấu hình riêng trong mục **Nạp tiền SePay** và mặc định không nhận tiền khi thiếu ngân hàng, tài khoản nhận, secret hoặc webhook HTTPS công khai. Trước khi kết nối dịch vụ thật, cần thử callback trên môi trường tạm và xác minh giao dịch trực tiếp tại ngân hàng.

Đăng nhập/liên kết tài khoản Gamota có thể dùng song song với SePay; xem [cấu hình và kiểm tra Gamota](docs/GAMOTA.md). Tính năng này mặc định tắt đến khi có đủ cấu hình SDK do Gamota cấp. Bật Gamota không chuyển checkout sang SDK Gamota và không tự gộp nhân vật giữa các tài khoản.
