# Ghép đá H5: nguồn luật và phạm vi kiểm chứng — 27/11/2026

Phạm vi: nhánh gemFuse trong systems::inventory_smith và các chỉnh tích hợp do root thực hiện trong ws.rs. Báo cáo này phân biệt công thức nhìn thấy trong client public với quy tắc backend public chưa quan sát được; không chứng nhận toàn game giống 100%.

## Nguồn công khai lưu trong repo

- [NpcDialogAndSmithWindow.js](web/src/game/windows/NpcDialogAndSmithWindow.js), fuse khoảng dòng 599–604: gửi gemFuse với npc, gem và n tùy chọn; n là số viên kết quả cần ghép, không phải số viên nguyên liệu.
- [tinhVuc.js](web/src/game/data/tinhVuc.js), khoảng dòng 86: er là số viên cần; tr là tỉ lệ phí theo một giờ Linh Thạch. Khoảng dòng 117–127: gr/_r chỉ cho grade < 10 và tạo cùng hệ ở grade + 1; vr là hongMongTinh; yr/br là mốc liên kết; xr xác định phí và xúc tác.
- [maps.js](web/src/game/data/maps.js), Df export lo: thu nhập giờ là 50000 × min(1,(max(0,level)+2)/20) × 1.055^max(0,level−15) × 0.7^(min(8,max(0,level−44))/8). Gem generator Nr/Pr đặt stack 99.
- [network/net.js](web/src/game/network/net.js), Mf khoảng dòng 912: số lần “ghép tất cả” là min(floor(gem/need), floor(money/fee), floor(catalyst/cat)); bỏ giới hạn xúc tác khi cat bằng 0.
- [tinhVuc.js](web/src/game/data/tinhVuc.js), Ci/Ti khoảng dòng 432–448: helper tiêu nguyên liệu ưu tiên liên kết, lấy từ cuối túi rồi mới đến không liên kết, và trả số nguyên liệu liên kết đã dùng.

## Công thức đã đưa vào server

| Phẩm nguồn | Đá cần / viên ra | Phí / viên ra | Hồng Mông Tinh / viên ra | Liên kết nếu cấp nhỏ hơn |
| --- | --- | --- | --- | --- |
| 1 | 3 | round(0.02 × Df(level)) | 0 | 0 |
| 2 | 4 | round(0.06 × Df(level)) | 0 | 30 |
| 3 | 5 | round(0.20 × Df(level)) | 0 | 50 |
| 4 | 3 | round(0.30 × Df(level)) | 1 | 65 |
| 5 | 3 | round(0.50 × Df(level)) | 3 | 80 |
| 6 | 3 | round(0.80 × Df(level)) | 3 | 85 |
| 7 | 3 | round(1.20 × Df(level)) | 3 | 90 |
| 8 | 3 | round(1.80 × Df(level)) | 3 | 93 |
| 9 | 3 | round(2.50 × Df(level)) | 3 | 96 |

Phẩm 10 bị từ chối; không có RNG, pity hoặc tỉ lệ thành công tự đặt. Cấp dùng tính phí là realm × 9 + layer − 1; không dùng tier trang bị. Mã xác minh catalog phẩm kế tiếp cùng hệ trước khi trừ nguyên liệu.

## Tính toàn vẹn và tích hợp

- fuse_gems tính ứng viên trên bản sao, chỉ thay nhân vật sau khi thanh toán và chèn kết quả thành công. Handler đi qua AppState::mutate_persisted, khôi phục DB bộ nhớ khi lỗi nghiệp vụ hoặc ghi file.
- Từ chối n bằng 0, âm, không nguyên, sai kiểu hoặc làm tràn phí/số lượng; mặc định một lần khi n vắng mặt. Bỏ qua vật liệu đang khóa. UID kết quả do server tạo.
- Giữ liên kết của nguyên liệu/xúc tác đã tiêu; áp dụng thêm mốc yr/br. Kết quả mới tuân thủ stack 99 và kiểm tra dung lượng sau khi tiêu nguyên liệu. Các stack legacy vượt 99 không bị cắt mất số lượng.
- Root bổ sung gemFuse vào service smith trong [ws.rs](src/ws.rs). near_npc_role dùng vị trí phòng và NPC do server quản lý, yêu cầu người chơi còn sống và cách thợ rèn tối đa 5 đơn vị; trường npc do client gửi không thể cấp quyền từ xa.
- Vai trò smith khớp UI: NpcDialogAndSmithWindow case smith gọi Yc với NPC ID; Xc giữ ID đó trong c.npc và fuse gửi đi. Catalog có luuThietThu role smith tại lacPhong (43.5,13.5). vuongPhu là role shop tại (48.5,13.5), không phải thợ rèn.

## Kiểm tra đã chạy / giới hạn

Ngày 27/11/2026 chạy lại cargo test --bin thiendaoh5-server systems::inventory_smith:: -- --nocapture: **72/72 đạt**, gồm chín regression ghép đá. Log ../artifacts/implementation/h5-smith-audit-final-2026-11-27.log. Số 17 cũ không phải tổng hiện hành. Các ca gồm toàn bộ công thức, phí ở cấp 31, batch/danh ngọc, biên mốc liên kết, nguyên liệu liên kết/khóa, liên kết xúc tác, số lượng không hợp lệ/tràn, túi đầy, batch 100 tách 99 + 1, giữ phần còn lại của stack legacy và rollback khi ghi thất bại. Test chỉ dùng DB tạm tạo từ catalog bất biến.

Root bổ sung hai regression WebSocket: từ chối ghép đá ở xa trước khi sửa túi và tách slot artifact thường khỏi jade. Audit đọc mã xác nhận phép thử remote dùng phòng vanKhe và yêu cầu giả npc vuongPhu; kiểm tra giá mua trực tiếp khác dùng vuongPhu bán hoiKhiDan giá 10, ba viên từ 100 còn 70. Đọc mã các test này không thay cho kết quả full suite của root.

Giới hạn chưa chứng minh từ backend public: khi một batch trộn nguyên liệu liên kết/không liên kết, hoặc xúc tác liên kết, client không xuất phép phân bổ liên kết cho từng viên kết quả của endpoint gemFuse. Bản local liên kết cả lô nếu có nguyên liệu/xúc tác liên kết đã tiêu, bảo toàn tính liên kết; chưa thể khẳng định backend public cũng gộp cả lô thay vì tách số viên liên kết. Tương tự, ngưỡng khoảng cách 5 là kiểm tra server local hiện có, chưa có trace chứng minh đúng ngưỡng backend public. Cần luồng tham chiếu server để xác nhận hai chi tiết này.
