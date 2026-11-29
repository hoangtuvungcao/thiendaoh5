# Triển khai H5 bằng Docker Compose

Chạy từ clone riêng của repo H5. `Dockerfile` tự build frontend bằng Node 22 và backend Rust, nhúng `database.sql` cùng repo; không cần workspace cha hay Tu Tiên Pixel. Image chứa `web/dist` và toàn bộ `web/assets` (khoảng 5 GB hiện tại); cần đủ dung lượng cho build cache và image. Game, trang `/admin`, API và WebSocket dùng cùng origin.

`compose.yaml` đặt tên project mặc định `thiendaoh5`, tạo PostgreSQL 16 riêng, volume `thiendaoh5_h5-postgres-data` và network riêng. PostgreSQL không publish cổng ra host. Game publish `127.0.0.1:3000` mặc định; đặt TLS reverse proxy trên host để phục vụ origin HTTPS. Có thể đổi tên project bằng `docker compose -p <tên-riêng> ...`; tên volume/network sẽ đổi theo project. Không dùng chung DB hay secret với game khác, và chỉ chạy một tiến trình H5 cho mỗi database vì startup giữ quyền ghi PostgreSQL độc quyền.

## Cấu hình

Cần Docker Engine với BuildKit, Docker Compose v2 trở lên, OpenSSL và tên miền HTTPS đã trỏ về reverse proxy. Tạo cấu hình và khóa riêng trên máy triển khai:

```sh
cp .env.example .env
install -d -m 700 .secrets
(set -C; umask 077; openssl rand -hex 32 > .secrets/h5_postgres_password)
(set -C; umask 077; openssl rand -hex 32 > .secrets/h5_admin_token)
chmod 0444 .secrets/h5_postgres_password .secrets/h5_admin_token
```

Hai lệnh tạo khóa dùng chế độ từ chối ghi đè file đã tồn tại; khi triển khai lại phải giữ khóa PostgreSQL của volume đang dùng. Thư mục `0700` bảo vệ file trên host; mode `0444` cho phép user không đặc quyền trong container đọc Compose file secret. `.env` và `.secrets/` đã bị loại khỏi Git/build context. Khóa quản trị không được đặt trong frontend, URL hoặc hình chụp màn hình.

Sửa `H5_PUBLIC_ORIGIN` thành origin HTTPS thật, không có path hoặc dấu `/` cuối; đặt `H5_CORS_ALLOWED_ORIGINS` thành danh sách origin HTTPS ngăn bởi dấu phẩy và chứa chính xác origin đó. Giữ `H5_BIND_ADDRESS=127.0.0.1` khi reverse proxy chạy trên host; đổi `H5_PUBLISHED_PORT` nếu cổng 3000 đã dùng. Đặt `WS_MAX_CONNECTIONS` tường minh theo tải đã đo trên đúng release, hai database và VPS đích; chưa có số đo phù hợp thì chưa mở production. Đây là giới hạn kết nối, không phải CCU. `H5_POSTGRES_DB` và `H5_POSTGRES_USER` chỉ dùng chữ ASCII, số, `_`, `-`; password tạo ở trên là chuỗi hex phù hợp URL PostgreSQL. Entrypoint đọc secret file rồi truyền `ADMIN_TOKEN`/`DATABASE_URL` cho Rust.

Ví dụ Caddy trên host, thay bằng tên miền thật và cổng đã chọn:

```caddyfile
h5.example.com {
    reverse_proxy 127.0.0.1:3000
}
```

Caddy cấp TLS và chuyển tiếp WebSocket. Với reverse proxy khác, phải hỗ trợ nâng cấp WebSocket cho `/ws/` và chuyển tiếp cả API, static asset, `/admin`. Trước khi nhận người chơi hay callback SePay thật, xác minh HTTPS hoạt động từ bên ngoài. SePay khởi tạo ở trạng thái tắt và được quản lý riêng qua bảng quản trị/SQL.

## Kiểm tra cấu hình và vận hành

Lệnh chỉ phân tích Compose, không tạo image/container/volume hoặc kết nối database:

```sh
WS_MAX_CONNECTIONS=1 docker compose --env-file .env.example -p h5-config-check config --quiet
sh -n deploy/entrypoint.sh
```

Lệnh trên chỉ kiểm tra cú pháp Compose bằng giới hạn giả lập `1`; đó không phải cấu hình tải để triển khai. Lượt rà soát ngày 28/11/2026 cũng đối chiếu các field đã render: H5 DB/secret riêng, build context trong repo, origin HTTPS, loopback publish, DB không publish cổng và filesystem game chỉ đọc. Đây là kiểm tra cấu hình; lượt đó không build image hoặc chạy dịch vụ Docker của repo.

Sau khi chỉnh `.env`, chuẩn bị HTTPS và sao lưu database đang có dữ liệu, người vận hành có thể build/chạy stack:

```sh
docker compose config --quiet
docker compose up --detach --build --wait --wait-timeout 180
docker compose ps
curl --fail http://127.0.0.1:3000/readyz
```

Điều chỉnh cổng trong lệnh `curl` nếu đổi `H5_PUBLISHED_PORT`. `/readyz` xác nhận đã nạp SQL và còn quyền ghi PostgreSQL; `/health` chỉ là kiểm tra HTTP sống. Server tự khởi tạo schema `h5`/catalog bằng SQL nhúng; không bind snapshot SQL cũ hoặc file data runtime vào image. Game chạy UID/GID 10001, root filesystem chỉ đọc; trạng thái game/cấu hình nằm trong PostgreSQL, không có volume save JSON riêng.

`docker compose down` dừng/xóa container và network, giữ volume PostgreSQL và secret trên host. `docker compose down --volumes` xóa database của stack; chỉ dùng cho DB bỏ đi sau khi đã sao lưu và kiểm tra đúng project. Khi đổi mật khẩu PostgreSQL của DB đã tồn tại, cần đổi trong PostgreSQL rồi cập nhật secret tương ứng; sửa file secret đơn thuần không đổi password trong volume cũ.

## Sao lưu và diễn tập khôi phục

Sao lưu khi PostgreSQL của đúng Compose project đang chạy; chỉ định thư mục lưu trữ đã được tạo và bảo vệ quyền truy cập, không lưu archive trong repo. Archive custom-format chứa tài khoản, trạng thái chơi và cấu hình thanh toán nhạy cảm. Lệnh từ thư mục repo:

```sh
./scripts/backup-compose-db.sh /secure/backups/h5-2026-11-29.dump
./scripts/restore-rehearsal.sh /secure/backups/h5-2026-11-29.dump
```

Backup script từ chối ghi đè file đã tồn tại, ghi file tạm mode `0600`, xác minh archive bằng `pg_restore --list` trong container PostgreSQL rồi mới công bố nguyên tử; đầu ra gồm SHA-256 để lưu cùng hồ sơ backup. Bảo vệ bản sao khỏi truy cập trái phép, mã hóa khi chuyển/lưu off-host và kiểm tra checksum sau khi chuyển. Không gửi file này vào Git, ticket hay kênh chat.

Restore rehearsal không đọc `.env`, không gọi Compose, không mount volume/host path, không publish port và chạy PostgreSQL 16 mới với `--network none`, RAM/CPU giới hạn cùng filesystem tạm. Nó chỉ khôi phục vào database cố định vừa tạo trong container disposable, xác nhận có bảng ứng dụng rồi xóa container. Vì vậy đây là kiểm tra khả năng đọc và khôi phục archive trong môi trường cách ly, không phải quy trình cutover, không xác nhận backup off-host, TLS, VPS hay khôi phục production. Khi khôi phục vận hành, hãy dùng một máy/staging riêng và database mới đã xác minh; không khôi phục đè lên volume hoặc database đang phục vụ người chơi. Không xóa bản backup cũ cho đến khi có bản sao off-host và diễn tập phục hồi theo RPO/RTO vận hành.

## Chia VPS 2 vCPU / 2 GiB với Pixel

Áp dụng thêm `compose.vps-small.yaml` cho từng repo để giới hạn mỗi game ở 0,75 CPU/512 MiB và mỗi PostgreSQL ở 0,25 CPU/256 MiB, không swap. Tổng hai stack là 2 CPU/1.536 MiB, để lại 512 MiB cho hệ điều hành và reverse proxy. PostgreSQL dùng 64 MiB shared buffers, tối đa 32 connection và work memory 2 MiB. Giữ database, user, secret, network và volume riêng ở cả hai repo.

```sh
docker compose -f compose.yaml -f compose.vps-small.yaml config --quiet
docker compose -f compose.yaml -f compose.vps-small.yaml up --detach --wait
```

Đây là ngân sách tài nguyên có thể tái lập, không phải cam kết CCU. Build image trên máy build/CI rồi chuyển lên VPS; build đồng thời frontend/Rust trên RAM 2 GiB có thể chiếm hết tài nguyên phục vụ. Kiểm tra lại mức sử dụng thực tế trước khi tăng giới hạn người chơi.

Build/config thành công không chứng nhận tải production hoặc vận hành trên thiết bị thật. Dùng kiểm thử logic, PostgreSQL, browser/SePay và kiểm thử tải với ngân sách tài nguyên triển khai trước khi công bố năng lực phục vụ.
