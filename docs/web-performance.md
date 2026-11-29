# Build, tải và chơi web

Ưu tiên PWA để cài nhẹ nhất: trình duyệt → menu cài ứng dụng/thêm vào màn hình chính. PWA dùng trình duyệt sẵn có; Electron phải mang Chromium riêng. APK và desktop hiện là vỏ kết nối máy chủ, xem [native-shell.md](native-shell.md).

Các tối ưu giữ nguyên byte ảnh WebP, âm thanh và độ phân giải render:

- Build tạo sẵn Brotli/gzip cho mã JS/CSS; máy chủ stream bản client hỗ trợ, không nén lại trong từng request. `ETag`/`Last-Modified` cho phép trả 304 thay vì gửi lại file.
- Chunk có hash được HTTP cache và service worker tái sử dụng qua các phiên. HTML, entry và CSS tên cố định luôn kiểm tra bản mới. Mỗi cache mã có tối đa 96 entry; API không được lưu.
- Mỗi build sinh mã phiên bản từ nội dung; máy chủ tự phát hiện khi đổi artifact web và báo client đang chơi tải lại, tránh lệ thuộc vào revision sửa tay.
- Bảng quản trị chỉ nạp khi mở. Lớp React nối transport sau bootstrap, giữ nguyên kết quả gọi đồng bộ của service.
- Gói tài nguyên native đầy đủ chuyển sang tải tùy chọn; vào game không tự tải thêm hàng trăm MB. Tải thủ công dùng một request ưu tiên thấp, đọc stream và tạm dừng khi ẩn/mất mạng.
- Nạp/giải mã hiệu ứng âm thanh tối đa hai tác vụ đồng thời, ưu tiên hiệu ứng đang cần; request trùng được gộp, lỗi tạm thời có thể thử lại.

## Số đo ngày 2026-11-29

| Hạng mục | Trước | Sau |
| --- | ---: | ---: |
| Tổng JS/CSS của artifact, gồm mọi ngôn ngữ | Chưa có HTTP compression | 68,52 MB gốc → 14,92 MB Brotli / 16,91 MB gzip hoặc gốc khi file nhỏ |
| Import tĩnh của `app/main.js` | 36 tệp / 3,99 MB | 15 tệp / 0,71 MB |
| Electron ASAR | 218,60 MB | 0,58 MB |
| Dữ liệu web nhúng vào Android | 70,87 MB | 0,58 MB |
| APK debug mới | — | 4,65 MB |

MB = 1.000.000 byte. Dung lượng JS/CSS toàn artifact không phải lượng tải ở lần mở đầu: locale, cửa sổ và nội dung vẫn nạp động. Import tĩnh nhỏ hơn giúp bootstrap bắt đầu sớm; một số mã vẫn cần nạp sau đó. Số liệu không chứng minh mức tăng FPS. Kho ảnh/hoạt ảnh khoảng 5 GiB vẫn nằm trên máy chủ và chỉ lấy tài nguyên cần dùng.

Dung lượng APK là kích thước tệp tải xuống; dung lượng sau cài và cache khi chơi sẽ lớn hơn. Vỏ nhỏ/PWA vẫn cần Internet để chơi và tải nội dung chưa có trong cache.

Thư mục `dist` trên máy chủ chứa cả bản gốc và hai bản nén nên dung lượng lưu trữ tăng; mỗi request chỉ nhận một representation. Native không đóng kèm thư mục này. Giữ sidecar và file gốc cùng một artifact khi triển khai, theo [frontend-releases.md](frontend-releases.md).

Artifact đã đối chiếu có 995 tệp kể cả inventory, 624 sidecar nén. Toàn bộ sidecar giải nén khớp byte gốc. `releaseSha256` của artifact đo là `2ef0238782e1807b76e0a945f4fc8ce21c48b6a2679736af2c90905a2edb3107`; client revision là `d2bba5598d3888d5090758f7a397040149e13f1b92e38e7ed6f113e0fde5b0de`.

## Kiểm tra trước phát hành

Kết quả đợt tối ưu ngày 29/11/2026:

- Node 22.23.4: **221/221 kiểm thử frontend đạt**, production build và closure 995 tệp đạt. Lượt `lightweight-web-checked` có tests/build exit 0; wrapper ghi `sourceStable:false` vì công cụ độc lập `tooling/verify-portrait-render.mjs` được sửa đồng thời. Đối chiếu trước/sau không thấy thay đổi trong `src`, cấu hình Vite hay plugin build của lượt này.
- Rust: 12 kiểm thử static delivery và 3 kiểm thử revision/cache/luồng cập nhật đạt; binary debug build thành công.
- Chrome trên PostgreSQL/tài khoản tạm: đăng nhập, tạo nhân vật, WebSocket, vào map và khôi phục sau restart đạt; người chơi không nhận giao diện quản trị. Trình duyệt giải mã 97 ảnh runtime từ 198 lựa chọn catalog, không báo lỗi asset/JavaScript trong lượt đạt cuối.
- Inventory 21.016 tài nguyên không thiếu tệp. Có 32 head-tracking tùy chọn chưa có dữ liệu, dùng vị trí sprite thông thường; hai mục registry legacy không có consumer.
- Kiểm tra gói native và giới hạn thiết bị được ghi riêng trong [native-shell.md](native-shell.md). Chưa deploy hoặc phát hành các artifact native dùng URL local/emulator.

Lượt Chrome trước đó trùng lúc một tiến trình khác build lại `dist` nên lấy HTML nguồn chưa được chèn bootstrap; lượt đó thất bại ở kiểm tra ảnh. Lượt đạt cuối được chạy sau khi artifact hoàn chỉnh. Không build trực tiếp vào thư mục đang phục vụ người chơi.

```sh
cd web
npm test
npm run build
node tooling/frontend-release.mjs --verify dist
```

Từ thư mục workspace, chạy browser smoke bằng máy chủ và PostgreSQL tạm:

```sh
node scripts/verify-projects.mjs thiendaoh5 --browser --assets
```

Trang `?perf` có `window.TKL_STARTUP.snapshot()` để xem các mốc khởi động, long task và byte mà Resource Timing báo cáo. `navigationToFirstWorldMs` có cả thời gian đăng nhập/chọn nhân vật, không phải chỉ thời gian tải mã; transfer bằng 0 có thể do cache hoặc thiếu thông tin timing. Headless Chrome dùng phần mềm để render chỉ kiểm tra được chức năng, không đại diện FPS trên điện thoại.

Các kiểm tra build/cache không thay thế đo trên máy thật. Trước khi đặt mục tiêu FPS, cần đo cùng thiết bị, viewport, mạng và cảnh chiến đấu; so sánh tải lạnh, tải lại, frame time, bộ nhớ sau nhiều lần đổi map và độ ổn định phiên dài.
