# Thiên Kiếp Lục — Máy Chủ Rust Độc Lập 100% (Standalone Authoritative Server)

## Chạy và kiểm tra hiện tại

```sh
cd thiendaoh5 # từ thư mục workspace game2
npm --prefix web ci
make fe-build
make run
# Web: http://127.0.0.1:3000 ; quản trị: http://127.0.0.1:3000/admin
```

Server mặc định chỉ bind `127.0.0.1`. API quản trị yêu cầu biến môi trường `ADMIN_TOKEN` ít nhất 32 ký tự do người vận hành tự tạo. Không đặt khóa trong frontend. Save runtime nằm ở `data/runtime_db.json`; SQLite trong `database/` không phải kho ghi giao dịch của tiến trình hiện tại. Tắt server bằng Ctrl+C/SIGTERM để lưu trạng thái trước khi thoát.

Nạp SePay được cấu hình tại `/admin` → **Nạp tiền SePay**, gồm ngân hàng, tài khoản/VA, hệ số thưởng và khóa xác thực webhook. Xem [hướng dẫn SePay H5](../SEPAY_H5.md) để thiết lập webhook, thử giao dịch mô phỏng và sao lưu dữ liệu. Chưa có thông tin ngân hàng/khóa thì hệ thống giữ nạp tiền ở trạng thái tắt.

`make test` chạy kiểm tra Rust và frontend. Từ workspace, `make smoke-browser` kiểm tra cả hai game trên dữ liệu tạm, gồm HTTP, WebSocket, restart và Chrome. Xem `AUDIT_2026-11-27.md` và `AUDIT_BACKEND_2026-11-27.md` để biết trạng thái đã xác minh. Danh sách hệ thống bên dưới mô tả các module/giao diện hiện có, không phải cam kết mọi nhánh gameplay đều hoàn chỉnh.

Máy chủ **Thiên Kiếp Lục** viết hoàn toàn bằng **Rust** (Axum + Tokio + Colyseus WebSocket), hoạt động **độc lập 100% (Offline / Standalone)** với toàn bộ mã nguồn logic nằm tại `src/` và hơn **19.160 file tài nguyên gốc** (`.webp`, `.png`, `.mp3`, `.woff2`, `.woff`, `.css`, `.js`) nằm tại `web/`. Không còn bất kỳ kết nối hay sự phụ thuộc nào vào máy chủ cũ.

---

## 1. Cấu Trúc Mã Nguồn Logic Server (`src/`) — Dễ Dàng Tùy Chỉnh

Toàn bộ logic máy chủ được chia tách theo từng hệ thống rõ ràng để bạn có thể chỉnh sửa công thức, tỷ lệ, phần thưởng hoặc thêm tính năng mới bất cứ lúc nào:

- **[data/server_config.json](data/server_config.json)** & **[src/config.rs](src/config.rs)**:
  - File cấu hình trung tâm (có thể sửa trực tiếp bằng tay hoặc qua API `/api/admin/server-config`):
    - `rates.tu_vi_kill_multiplier`: Hệ số nhân Tu Vi khi tiêu diệt quái.
    - `rates.tu_vi_meditate_multiplier`: Hệ số nhân Tu Vi khi Đả Tọa (`[T]`).
    - `rates.linh_thach_drop_multiplier`: Hệ số nhân Linh Thạch rơi ra.
    - `rates.item_drop_chance_multiplier`: Hệ số nhân tỷ lệ rơi trang bị/nguyên liệu.
    - `rates.enhance_success_bonus`: Cộng thêm tỷ lệ thành công khi Cường Hóa trang bị (`+1..+15`).
    - `rates.breakthrough_chance_bonus`: Cộng thêm tỷ lệ thành công khi Đột Phá Cảnh Giới.
    - `starter.*`: Quà khởi tạo khi tạo nhân vật mới (`linh_thach`, `ngoc`, `khoa`, `phieu`, `realm`, `layer`, `skill_points`, `attr_points`, `items`).

- **[src/systems/combat.rs](src/systems/combat.rs)** — **Hệ Thống Chiến Đấu & Ngũ Hành Tương Khắc**:
  - Công thức sát thương Vật Lý (`patk`) & Phép Thuật (`matk`), Giảm trừ Phòng Ngự/Kháng Phép (`def`/`res`), Xuyên Giáp (`pen`), Bạo Kích (`crit`/`critDmg`), Hút Máu (`lifesteal`), Kỹ năng đánh đơn & đánh lan AoE (`circle`, `line`).
  - Vòng tương khắc Ngũ Hành (`Kim -> Mộc -> Thổ -> Thủy -> Hỏa -> Kim`) và Dị Linh Căn (`Lôi`, `Băng`, `Phong`).
  - Xử lý rơi đồ, thưởng Tu Vi, Linh Thạch và tự động cập nhật tiến độ nhiệm vụ diệt quái.

- **[src/systems/cultivation.rs](src/systems/cultivation.rs)** — **11 Hệ Thống Tu Luyện, Võ Công & Tâm Pháp**:
  1. **Cảnh Giới (`breakthrough`)**: 11 Đại Cảnh Giới × 9 Tầng (`Luyện Khí` -> `Trúc Cơ` -> `Kim Đan` -> `Nguyên Anh` -> `Hóa Thần` -> `Luyện Hư` -> `Hợp Thể` -> `Đại Thừa` -> `Độ Kiếp` -> `Chân Tiên` -> `Kim Tiên`).
  2. **Linh Căn (`rootAwaken`, `rootRefine`, `rootMutate`, `rootSongOpen`)**: Tẩy độ thuần 5 hệ, dị biến `Lôi`/`Băng`/`Phong`, mở Song Linh Căn.
  3. **Công Pháp (`cpLearn`, `cpUp`, `cpEquip`, `cpSwap`, `cpSalvage`)**: Lĩnh ngộ và nâng cấp 20 bộ Công Pháp (`Sát`, `Hộ`, `Thân`).
  4. **Kinh Mạch (`kmOpen`, `kmRefine`, `kmTalent`)**: Đả thông Kỳ Kinh Bát Mạch × 9 huyệt đạo.
  5. **Mật Tịch (`mtUp`, `mtQuyet`)**: Tu luyện trấn phái Mật Tịch và 3 tầng Quyết.
  6. **Luyện Thể (`ltUp`, `ltRoll`, `ltKeep`)**: Tôi luyện nhục thân và tẩy Phách.
  7. **Nguyên Thần & Pháp Tướng (`ntUp`, `ptDraw`, `ptPick`, `ptStar`)**: Tu luyện Nguyên Thần 50 cấp và 5 Pháp Tướng Thần Thú (`Thanh Long`, `Bạch Hổ`, `Chu Tước`, `Huyền Vũ`, `Kỳ Lân`).
  8. **Đạo Vực (`dv*`), Lôi Kiếp (`lk*`), Tinh Tú (`tt*`), Đạo Quả (`dq*`)**: Toàn bộ các hệ thống tu luyện cao cấp.
  9. **Tâm Pháp & Biến Thức (`tpApply`, `tpReset`, `bienThuc`, `legendUp`)**: Cây thiên phú 3 nhánh (`Mạch Sát`, `Mạch Hộ`, `Mạch Thuật`).

- **[src/systems/inventory_smith.rs](src/systems/inventory_smith.rs)** — **Lò Rèn (`Lư Thiết Thủ`), Luyện Đan & Túi Đồ**:
  - Cường hóa trang bị (`+1..+15`), Tinh luyện (`★1..★20`), Thăng phẩm (`q: 0..4`), Tẩy luyện dòng thuộc tính (`reforge`), Kế thừa trang bị (`inherit`), Đục lỗ & Khảm/Hợp ngọc (`socketOpen`, `gemSet`, `gemTake`, `gemFuse`), Chế tạo & Luyện đan (`craft`, `smithCraft`), Phân giải (`salvage`), Mở rương (`openBox`), Mở rộng túi & Kho đồ (`bagExpand`, `bank*`).

- **[src/systems/companion_home.rs](src/systems/companion_home.rs)** — **Linh Thú, Phi Kiếm, Gia Viên Động Phủ & Ngoại Quan**:
  - **Linh Thú (`pet*`)**: Xuất chiến, cho ăn tăng cấp, tiến hóa tăng sao, bồi linh.
  - **Phi Kiếm (`swordUp`, `swordSkin`, `swordKq`, `ride`)**: Nâng cấp 30 thanh Phi Kiếm, mở khóa ngoại hình kiếm, cưỡi kiếm phi hành.
  - **Gia Viên / Động Phủ (`gv*`)**: Nâng cấp 5 công trình (`Linh Điền`, `Đan Phòng`, `Ngọc Tuyền`, `Tĩnh Thất`, `Hộ Viện`), trồng và thu hoạch linh thảo, câu cá, đốn gỗ, đổi cảnh sắc Động Phủ.
  - **Ngoại Quan (`title`, `avatar`, `cos`, `mlWashWish`)**: Danh hiệu, Khung ảnh, Thời trang.

- **[src/systems/social_economy.rs](src/systems/social_economy.rs)** — **Thương Hội, Tông Môn, Bí Cảnh, Luận Kiếm Đài & Phúc Lợi**:
  - **Thương Hội (`market*`)**: Đăng bán, mua vật phẩm, lịch sử giá giữa người chơi.
  - **Tông Môn (`guild*`)**: Lập tông môn, cống hiến, hoạt động tông môn.
  - **Bí Cảnh & Đấu Trường (`vault*`, `arena*`, `tinhVuc*`, `hoangLang*`, `thiDau*`)**: Khiêu chiến & càn quét Bí Cảnh, Luận Kiếm Đài PvP.
  - **Phúc Lợi & Kỳ Duyên (`claim*`, `kdDraw`, `wheelSpin`, `ltExchange`)**: Nhận quà đăng nhập/online, quay Kỳ Duyên, Vòng Quay.

- **[src/state.rs](src/state.rs)**, **[src/ws.rs](src/ws.rs)** & **[src/main.rs](src/main.rs)**:
  - Quản lý trạng thái thế giới 20Hz, AI quái vật tự động hồi sinh, tự động đánh quái (`[R]`), đả tọa (`[T]`), hệ thống 235 nhiệm vụ, SePay & Bảng Quản Trị Admin (`/admin`, `/sepay`).

---

## 2. Cách Chỉnh Sửa & Biên Dịch Lại Máy Chủ
1. Chỉnh sửa thông số nhanh tại [data/server_config.json](data/server_config.json) hoặc sửa code Rust trong [src/systems/](src/systems/).
2. Biên dịch và khởi chạy:
```bash
cd /home/vantrong/Downloads/game2/thiendaoh5
make run
```
3. Mở trình duyệt tại: **`http://127.0.0.1:3000/`**
