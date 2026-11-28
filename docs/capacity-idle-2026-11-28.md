# Đo tải phiên H5 kết nối — 28/11/2026

Bản dựng SHA-256 `39267d543148db96410616fbcd56c781a4c033472464c1e572e3bfd6face620a` đạt đủ 5, 10, 25 và 50 phiên đăng nhập trên 5 kênh, mỗi mức đo 60 giây. Đây là bản dựng trung gian trước các cập nhật gameplay cuối ngày; số liệu chỉ áp dụng cho chính binary này. Tải chơi thật được ghi riêng trong [báo cáo gameplay](capacity-h5-2026-11-28.md).

## Môi trường và thao tác

Rust H5 và PostgreSQL 16 Bookworm cùng nằm trong một cgroup giới hạn 2 CPU, 1792 MiB RAM, không swap. 256 MiB còn lại của VPS 2 GiB là phần dự trù cho hệ điều hành. Lab riêng `thiendaoh5-capacity-lab` chỉ mở `127.0.0.1:3182`; SQL không mở port ra host và dùng volume dùng một lần. Không sử dụng tài khoản, database hoặc dịch vụ đang vận hành. Driver Node 20 chạy bên ngoài cgroup; máy host và ổ đĩa không phải phần cứng VPS mục tiêu.

Runner tạo tài khoản/nhân vật thật qua API, xác nhận native welcome cùng kênh được chọn, rồi gửi application ping 1 Hz. Không gửi lệnh di chuyển hoặc chiến đấu. Kết nối phân đều trên 5 kênh. Chuẩn bị tài khoản và warmup 5 giây nằm ngoài khoảng đo. Dân số lưu trữ tăng theo các mức 5/10/25/50; đây không phải so sánh tối ưu với dân số cố định.

## Kết quả

Khoảng chạy UTC: `2026-11-28T13:24:03.907Z`–`13:28:39.636Z` (20:24–20:28 giờ Việt Nam).

| Phiên | Ready / có đủ pong | Ping p95 / p99 / max (ms) | CPU trung bình (core) | RAM đỉnh mẫu (MiB) | Kết quả |
| ---: | ---: | ---: | ---: | ---: | --- |
| 5 | 5 / 5 | 5 / 44 / 46,66 | 0,151 | 424,12 | Đạt |
| 10 | 10 / 10 | 5 / 523 / 923,77 | 0,225 | 485,50 | Đạt |
| 25 | 25 / 25 | 43 / 47 / 62,98 | 0,476 | 488,63 | Đạt |
| 50 | 50 / 50 | 75 / 360 / 586,90 | 0,686 | 504,10 | Đạt |

Mỗi client nhận ít nhất 59 pong trong khoảng đo 60 giây. Không ghi nhận lỗi admission/protocol/parse, mất kết nối, ping timeout, phiên đứng, lỗi đọc cgroup, OOM hoặc CPU throttling. Driver dùng 0,020–0,039 core; event-loop p95 1–3 ms. 279 mẫu giữ đúng quota 2 CPU/1792 MiB. RAM lifetime cao nhất 504,31 MiB.

Đạt yêu cầu p95 ≤200 ms không có nghĩa mọi tương tác dưới 200 ms: mức 10 và 50 có spike ở p99. Mức 50 có 2987 pong/2986 ping vì một ping từ warmup trả lời sau khi reset bộ đếm. Kiểm tra pong của từng client vẫn đủ. Khoảng lấy mẫu tài nguyên bắt đầu sớm hơn khoảng đo 7–998 ms, nên trung bình CPU bao phủ thêm phần thời gian đó.

50 là mức cao nhất đã thử đạt cho **phiên kết nối không thao tác**, chưa xác định điểm quá tải. Mỗi kênh chỉ có 10 người, thấp hơn cap native 100. Số liệu không thay thế tải đánh quái/boss/sự kiện, đăng nhập dồn, FPS trình duyệt, mạng Internet, chạy lâu hoặc hai game cùng trên một VPS. Không cộng kết quả riêng hai game để suy ra tổng CCU.

## Tái chạy

Trong repo `thiendaoh5`, build frontend trước (`cd web && npm run build`). Sau đó:

```sh
H5_LAB_ACK=disposable H5_LAB_PORT=3182 bash scripts/capacity-lab.sh start
H5_LAB_PORT=3182 node --experimental-websocket scripts/load-test.mjs \
  --url http://127.0.0.1:3182 --lab-ack disposable \
  --scenario distributed --rooms 5 --stages 5,10,25,50 \
  --duration 60 --warmup 5 --signup-rate 5 --connect-rate 10 \
  --out /tmp/h5-idle-distributed.json
H5_LAB_ACK=disposable H5_LAB_PORT=3182 bash scripts/capacity-lab.sh stop
```

Lab build lại source của lần chạy và ghi fingerprint mới; lệnh này không tự khôi phục bản dựng trung gian bên trên. Node 22 không cần cờ `--experimental-websocket`.

[JSON tổng hợp](capacity-idle-2026-11-28.json) giữ số liệu, thời gian và fingerprint, không chứa token/mật khẩu. SHA-256 báo cáo gốc: `87606b78a5b980e1a9b94fd2c55514eab4bf3b021904aa7d78b315d2d3d5aa62`. Bản tổng hợp đã được tính lại từ các mẫu gốc và đối chiếu verdict của cả bốn mức.
