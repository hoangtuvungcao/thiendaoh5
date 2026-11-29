# Phát hành frontend có kiểm tra phiên bản

Vite giữ `app/main.js` và `app/admin.js` để tương thích entry web/native. Chunk nội bộ, worker và media do Vite sinh có hash nội dung trong tên. `app/chunks/windowManagerStore.js` và `app/chunks/phaserSceneBridge.js` chỉ là alias export cho công cụ smoke hiện có; game import trực tiếp chunk có hash.

Mỗi build sinh `dist/frontend-release.json`: danh sách file output, CSS công khai, service worker, icon và web manifest, kèm số byte và SHA-256 của từng file. `releaseSha256` là digest của danh sách này, không dùng timestamp nên cùng byte tạo cùng mã bản phát hành. Kho art/audio nhiều GB nằm ngoài inventory này và tiếp tục dùng gate asset hiện có. Đây là kiểm tra tính đồng bộ của artifact, không phải chữ ký xác thực nguồn phát hành.

Build cũng sinh `dist/client-revision.json` và đóng cùng mã nội dung vào HTML/service worker. Mã này được tính trước khi nén và lập inventory, với các dấu phiên bản được chuẩn hóa để tránh vòng lặp digest; nó khác `releaseSha256`. Máy chủ đọc file nhỏ này cho `/api/client-version` và luồng `/api/client-updates`, kiểm tra thay đổi mỗi 30 giây ngay cả khi chỉ đổi frontend. Các kết nối chia sẻ cache đọc file trong một giây. Client đang mở sẽ nhận thông báo tải lại khi bản thay đổi; backend không cần sửa tay hằng revision cho mỗi web build. Bundle lịch sử thiếu metadata vẫn dùng revision dự phòng của backend.

Build tạo sẵn `.br` (Brotli quality 5) và `.gz` (gzip level 6) cho JS/CSS do Vite sinh và CSS trong `styles/` được khai báo `extraPaths`, với kích thước ít nhất 1 KiB; chỉ giữ bản nén nhỏ hơn file gốc. Sidecar cũng có trong inventory; file gốc luôn được giữ cho client không hỗ trợ encoding hoặc cần Range. Build xử lý từng file, không sửa CSS gốc, không nén kho art/audio hoặc JS cũ ngoài output. Sidecar bị xóa khi file mới nhỏ, nén không còn lợi, hoặc CSS gốc đã bị bỏ. Máy chủ Rust thương lượng `Accept-Encoding`, trả `Vary: Accept-Encoding` và stream bản phù hợp; bản nén cũ hơn file gốc không được dùng. Hash tên file dùng bảng ký tự hex nhất quán cho output thường và worker.

## Build và xác minh

Từ thư mục repo `thiendaoh5`, dùng Node theo `.nvmrc` của workspace hoặc yêu cầu `engines` của frontend:

```sh
npm --prefix web ci
npm --prefix web run build
node web/tooling/frontend-release.mjs --verify web/dist
node web/tooling/check-dist-closure.mjs web/dist --require-release-manifest
```

Gate build kiểm tra cả inventory và closure local, bao gồm import thường, import động, URL worker và CSS. Generated HTML có marker yêu cầu inventory; không bỏ `frontend-release.json` khi copy artifact. Sửa trực tiếp CSS, HTML hoặc JS trong artifact sau build làm gate thất bại; sửa source rồi build lại. Electron/Capacitor đóng gói vỏ kết nối riêng, theo [native-shell.md](native-shell.md); triển khai game web lên máy chủ vẫn phải đi qua gate build này.

## Đổi bản và rollback

1. Build trong cây staging riêng, không chạy Vite với `emptyOutDir: true` ngay trên thư mục đang phục vụ người chơi. Lưu artifact cùng `releaseSha256`, phiên bản backend và kết quả smoke.
2. Chuẩn bị bản mới đầy đủ và chạy hai lệnh xác minh trên đường dẫn staging. Publish các URL có hash theo kiểu thêm file; không ghi đè byte khác vào một tên đã có hash.
3. Giữ chunk, worker và media có hash của các bản còn phiên chơi đang mở hoặc còn trong cửa sổ rollback. Chuyển thư mục/container/reverse-proxy sang bản mới bằng thao tác atomic đã được hạ tầng hỗ trợ. Bản mới phải vẫn phục vụ được các URL có hash cũ; riêng việc đổi symlink/container không tự đảm bảo điều đó.
4. Đổi cùng bộ HTML, entry cố định, CSS công khai, service worker, `client-revision.json`, web manifest và inventory. Nếu CDN được dùng, HTML, entry cố định và alias cần revalidate; `frontend-release.json` và `client-revision.json` dùng `no-store`. Chỉ URL bất biến có hash mới phù hợp với cache `immutable`. CSS công khai vẫn dùng tên cố định và cần revalidate.
5. Smoke đăng nhập, vào map, mở cửa sổ lazy và tải worker trên bản đã publish. Nếu lỗi, chuyển cả artifact frontend và backend tương thích về bản đã lưu, rồi kiểm tra inventory và smoke lại. Giữ asset có hash mới đủ lâu để các tab đã mở bản mới hoàn tất hoặc reconnect.

Việc build và `check-dist-closure` không tự publish, đổi reverse proxy, giữ artifact cũ hay rollback máy chủ. Retention và thao tác switch phải được triển khai trong hạ tầng thực tế; không dùng `rsync --delete` trên kho hash đang phục vụ phiên cũ. Service worker dùng cache-first cho JS/CSS có hash, giữ lại các chunk không đổi qua bản cập nhật và giới hạn mỗi cache ở 96 entry. Entry và CSS tên cố định luôn revalidate, chỉ dùng cache dự phòng khi mất mạng. API không được cache; game vẫn cần kết nối máy chủ để chơi.

Bundle lịch sử chưa có marker/inventory vẫn có thể được checker đọc khi không truyền `--require-release-manifest`, phục vụ chẩn đoán/rollback. Bản phát hành mới luôn phải qua gate bắt buộc inventory.

## Test nhỏ, không copy kho art

```sh
cd web
node --test tests/frontend-release.test.mjs tests/dist-closure.test.mjs
```

Fixture Vite kiểm tra entry cố định, hash của chunk/lazy/worker, alias tương thích và inventory. Các test integrity kiểm tra thiếu inventory, thiếu file, trộn JS/HTML/CSS, digest sai, traversal và symlink. Chúng không thay thế smoke browser, tải điện thoại hoặc kiểm thử tải thật.
