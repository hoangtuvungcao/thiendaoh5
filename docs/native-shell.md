# Bản cài đặt trực tuyến gọn nhẹ

Game chạy và tải tài nguyên từ máy chủ. Electron và Capacitor chỉ cần vỏ ứng dụng, biểu tượng và trang kết nối lại khi mất mạng. Bản cài đặt không chứa máy chủ Rust và cần Internet để chơi.

`web/tooling/prepare-native-shell.mjs` tạo riêng hai thư mục được bỏ qua bởi Git:

- `web/build/native-shell/desktop`: Electron entry, cấu hình máy chủ, manifest không có npm dependency, biểu tượng và trang kết nối lại.
- `web/build/native-shell/mobile`: biểu tượng và trang kết nối lại, dùng làm `webDir` cho Capacitor.

Các lệnh build native không chạy lại Vite. Bản web trên máy chủ vẫn phải được build, kiểm tra và triển khai bằng quy trình web hiện có. Bản native giữ nguyên tài nguyên và độ phân giải của bản web; thay đổi này giảm dữ liệu đóng gói trùng lặp.

## Build

Chạy từ `web`, đặt URL HTTPS thật khi chuẩn bị bản phát hành:

```sh
APP_ENV=production GAME_SERVER_URL=https://game.example.com npm run desktop:build
APP_ENV=production GAME_SERVER_URL=https://game.example.com npm run mobile:sync
```

URL ví dụ cần được thay bằng máy chủ của người vận hành. `APP_ENV=production` từ chối URL thiếu, URL HTTP và URL chứa thông tin đăng nhập. Electron nhận `TKL_SERVER_URL` hoặc `GAME_SERVER_URL`; Capacitor nhận `GAME_SERVER_URL`. Khi phát triển, mặc định Electron là `http://127.0.0.1:3000`, Android emulator là `http://10.0.2.2:3000`.

Electron đóng gói ASAR, dùng compression `maximum` và chỉ giữ locale Chromium `vi`/`en-US`; các ngôn ngữ của game vẫn được tải từ máy chủ. Hook `native-shell-dependencies.cjs` xác nhận vỏ không có npm dependency và ngăn electron-builder thu gom dependency từ dự án web. Nếu sau này cần module native cho Electron, phải cập nhật quy trình này có chủ đích.

Capacitor dùng `server.errorPath` để hiển thị trang kết nối lại cục bộ. Electron xử lý lỗi tải trang chính tương tự, giữ giới hạn điều hướng theo origin và sandbox. Bộ nhớ đệm trình duyệt được giữ để tái sử dụng tài nguyên game giữa các lần chơi.

PWA trên trình duyệt là lựa chọn cài đặt nhỏ nhất vì dùng Chromium/WebKit có sẵn trên thiết bị. Electron vẫn phải mang theo Chromium riêng.

## Số đo kiểm tra ngày 2026-11-29

| Thành phần | Artifact cũ có sẵn | Build kiểm tra mới |
| --- | ---: | ---: |
| Electron `app.asar` | 218.60 MB | 0.58 MB |
| Tài nguyên web được chép vào Android | 70.87 MB | 0.58 MB |
| Linux AppImage | 151.44 MB | 100.04 MB |
| Windows NSIS | 111.19 MB | 114.16 MB |
| Android debug APK | Chưa có số đo đối chiếu cùng phiên bản | 4.65 MB |

Đơn vị MB ở bảng là 1.000.000 byte. Artifact cũ dùng phiên bản Electron/Capacitor trước đó; chênh lệch toàn bộ installer còn phản ánh cập nhật runtime. Bộ cài Windows mới tăng dung lượng dù phần payload game được loại bỏ. ASAR mới của cả Linux và Windows chỉ có 8 entry, không chứa `node_modules` hoặc `dist`. Ảnh/âm thanh gốc không bị biến đổi.

Kích thước APK/installer là dung lượng tệp tải về, không phải dung lượng sau cài đặt hoặc sau nhiều phiên chơi. Bộ nhớ đệm tài nguyên tăng theo nội dung người chơi đã mở; vỏ nhỏ vẫn cần Internet và máy chủ game hoạt động.

Artifact kiểm tra được tạo riêng trong `web/release/native-lightweight-validation/`; APK ở `web/android/app/build/outputs/apk/debug/app-debug.apk`. Các bản này dùng URL local/emulator để kiểm tra đóng gói, chưa phải bản phát hành tới người chơi. Windows chưa ký chứng thư phát hành; APK dùng chứng thư Android Debug.

Đã qua 17 kiểm tra cấu hình, đóng gói, bảo mật; build Linux AppImage, Windows NSIS và Android debug APK. `apksigner verify` thành công. Đã chạy Linux Electron 45.5.0 thật với profile tạm để kiểm tra trang mất kết nối, nút thử lại khi máy chủ hoạt động trở lại, điều hướng cùng origin, chặn chuyển hướng khác origin và chặn popup `file:`. Không dùng `--no-sandbox` trong kiểm tra này.

Chưa kiểm tra chạy GUI Windows, iOS/Xcode hoặc cài lên điện thoại thật; các số đo đóng gói không phải số đo FPS, pin hoặc độ ổn định chơi lâu dài. Không có bản nào được tải lên hoặc phát hành trong bước kiểm tra.
