# Hướng Dẫn Phát Triển & Tùy Biến Nhanh (Developer Guide) — Thiên Kiếp Lục

Toàn bộ dự án tại `/home/vantrong/Downloads/game2/thiendaoh5` đã được cấu trúc lại thành dạng **dễ dev nhất** với các module tách biệt rõ ràng cho cả **Frontend (`frontend/src/`)**, **Backend (`backend/routes/` & `backend/systems/`)**, **Database (`database/tables/`)** và **Admin (`admin/index.html`)**.

---

## 1. Cấu Trúc Thư Mục Dễ Dev

```text
thiendaoh5/
├── Makefile                        # Lệnh chạy nhanh: make run, make build, make fe-clean, make db-check
├── Cargo.toml                      # Cấu hình Rust crate thiendaoh5-server
├── DEV_GUIDE.md                    # Tài liệu hướng dẫn phát triển này
│
├── frontend/ (web/)                # MÃ NGUỒN FRONTEND ĐA NỀN TẢNG
│   ├── index.html                  # Trang chính của game (http://127.0.0.1:3000/)
│   ├── admin.html                  # Trang Web Admin & Database Editor (http://127.0.0.1:3000/admin)
│   ├── ARCHITECTURE_MAP.md         # Bản đồ chi tiết toàn bộ 597 module FE (301.955 dòng code)
│   ├── src/                        # CÂY MÃ NGUỒN SẠCH THEO DOMAIN (KHÔNG MÃ HASH)
│   │   ├── index.js                # Khởi tạo Developer SDK toàn cục (window.TKL)
│   │   ├── core/                   # session.js, bridge.js, boot.js, settings.js, notices.js, windows.js
│   │   ├── network/                # net.js (gửi gói WS), api.js (gọi REST), colyseus.js
│   │   ├── data/                   # catalog.js (truy cập monsters, items, quests, maps, skills)
│   │   ├── windows/                # 29 cửa sổ tính năng (Inventory.js, TuLuyen.js, Guild.js, Arena.js...)
│   │   └── plugins/                # custom-hooks.js (viết thêm phím tắt, UI, tính năng mới tại đây)
│   ├── local/                      # Các plugin nội bộ (game-admin-latest.js, sepay-checkout.js, ws-ping.js...)
│   └── assets/                     # 597 module .js đã giải mã AST + 18.335 tài nguyên đồ họa/âm thanh
│
├── backend/ (src/)                 # MÃ NGUỒN RUST BACKEND CHIA MODULE RÕ RÀNG
│   ├── main.rs                     # Điểm vào máy chủ (~150 dòng): Khởi tạo AppState & gắn Router
│   ├── config.rs                   # Cấu hình tỷ lệ Server (đọc/ghi data/server_config.json)
│   ├── state.rs                    # AppState, nạp dữ liệu từ database/tables/*.json & tính lực chiến
│   ├── ws.rs                       # Kết nối Colyseus WebSocket, vòng lặp thế giới 10Hz & lệnh chat GM
│   ├── routes/                     # TÁCH RIÊNG TỪNG NHÓM REST API
│   │   ├── mod.rs                  # Helper xác thực Bearer token & đồng bộ người chơi đang online
│   │   ├── auth.rs                 # Đăng ký, Đăng nhập, Tạo nhân vật, Chọn Server (/api/login, /api/character...)
│   │   ├── payment.rs              # Thanh toán SePay & tạo đơn nạp Kim Phiếu (/api/payments/sepay/*)
│   │   ├── admin.rs                # Toàn bộ API Quản trị Tiên Giới (/api/admin/*)
│   │   ├── database.rs             # API duyệt & sửa trực tiếp bảng Database (/api/admin/db/*)
│   │   └── static_files.rs         # Phát file tĩnh Frontend từ ổ cứng cục bộ
│   └── systems/                    # 5 HỆ THỐNG NGHIỆP VỤ GAME CỐT LÕI
│       ├── mod.rs
│       ├── combat.rs               # Chiến đấu Ngũ Hành, sát thương, bạo kích, rơi đồ, nhiệm vụ
│       ├── cultivation.rs          # 11 hệ thống Tu Luyện (Cảnh giới, Kinh Mạch, Công Pháp, Nguyên Thần...)
│       ├── inventory_smith.rs      # Túi đồ, Trang bị, Cường hóa +15, Tinh luyện ★20, Khảm ngọc, Luyện chế
│       ├── companion_home.rs       # Linh thú, 30 Phi kiếm, Gia Viên Động Phủ, Trồng dược thảo, Câu cá
│       └── social_economy.rs       # Thương Hội, Tông Môn, Tổ Đội, Hảo Hữu, Bí Cảnh, Luận Kiếm Đài, Phúc Lợi
│
├── database/                       # CƠ SỞ DỮ LIỆU GAME (SQLITE + 19 BẢNG JSON)
│   ├── thiendaoh5.sqlite           # Cơ sở dữ liệu SQLite đầy đủ
│   ├── schema.sql                  # Cấu trúc bảng SQL
│   ├── seed.sql                    # Dữ liệu khởi tạo SQL
│   └── tables/                     # 19 bảng JSON tách rời (items.json, monsters.json, skills.json, maps.json...)
│
└── data/                           # CẤU HÌNH & DỮ LIỆU RUNTIME
    ├── server_config.json          # Chỉnh tỷ lệ EXP/Drop/Cường hóa/Đột phá/Quà tân thủ
    └── runtime_db.json             # Lưu tài khoản, nhân vật, túi đồ, đơn nạp, giftcode
```

---

## 2. Cách Chỉnh Sửa Nhanh Từng Phần

### A. Sửa Vật Phẩm, Quái Vật, Kỹ Năng, Bản Đồ, Cảnh Giới
- **Cách 1 (Ngay trên Web Admin)**: Mở `http://127.0.0.1:3000/admin` -> chọn tab **`🗄️ Cơ Sở Dữ Liệu Game (SQLite & JSON)`** -> sửa trực tiếp JSON của bất kỳ bản ghi nào và bấm **`💾 Lưu JSON`**.
- **Cách 2 (Sửa file JSON)**: Mở trực tiếp file tương ứng trong `database/tables/` (ví dụ `database/tables/items.json`, `database/tables/monsters.json`, `database/tables/skills.json`).

### B. Sửa Tỷ Lệ Server (EXP, Rơi Đồ, Cường Hóa, Đột Phá, Quà Tân Thủ)
- Sửa trực tiếp tại `http://127.0.0.1:3000/admin` (tab **`⚙️ Cấu Hình Tỷ Lệ Server`**) hoặc sửa file `data/server_config.json`. Áp dụng ngay lập tức mà không cần khởi động lại server.

### C. Viết Thêm Tính Năng Frontend Mới
- Mở `frontend/src/plugins/custom-hooks.js` để thêm phím tắt, sự kiện hoặc UI tùy chỉnh.
- Trong trình duyệt (DevTools Console) hoặc trong mọi module `frontend/src/`, sử dụng đối tượng toàn cục `window.TKL`:
  - `TKL.character` / `TKL.me`: Thông tin nhân vật đang chơi.
  - `TKL.net.send("cast", { id: "kiemKhi" })`: Gửi gói tin thời gian thực lên Rust server.
  - `TKL.windows.open("inventory")`: Mở bất kỳ cửa sổ nào trong game.
  - `TKL.admin.openInGame()`: Mở cửa sổ Quản trị tiên giới 7 tab ngay trong game (hoặc bấm phím `F9`).

### D. Viết Thêm Logic Backend Rust Mới
- **Thêm REST API mới**: Thêm hàm vào `src/routes/auth.rs` hoặc `src/routes/admin.rs` và khai báo route trong `src/main.rs`.
- **Thêm gói tin WebSocket mới**: Thêm nhánh xử lý trong `src/systems/combat.rs`, `cultivation.rs`, `inventory_smith.rs`, `companion_home.rs`, hoặc `social_economy.rs`, sau đó chạy `make build && make run`.
