# Kiểm tra map, quái và boss — 28/11/2026

Kiểm tra trực tiếp seed SQL của hai game và catalog client/Rust được loader sử dụng. Không đọc, sửa hay import database đang chạy. Các số dưới đây là nội dung trong mã nguồn; catalog được quản trị viên tùy chỉnh ở PostgreSQL có thể khác.

## Thiên Kiếp Lục H5

| Nội dung | Số lượng xác nhận |
|---|---:|
| Map độc lập | 69 |
| Map công khai, không phải instance | 44 |
| Map phiêu lưu công khai | 26 |
| Map sơn môn tân thủ | 16 |
| Định nghĩa quái | 1.227 |
| Định nghĩa boss | 59 |
| Nhóm spawn tĩnh | 220 |
| Tổng quái đặt sẵn nếu tạo một room của mỗi map | 2.556 |
| Nhóm boss tĩnh | 32 |
| Nhóm boss tĩnh công khai | 31 |
| Bí cảnh trong catalog | 7 |

Cả 26 map phiêu lưu đều có quái thường và boss. Hai map công khai còn lại là làng mở đầu và trấn an toàn. Cả 44 map công khai kết nối được theo đồ thị portal, có giải quyết đích `sonMon` theo 16 môn phái. Điều này xác nhận liên kết catalog sau khi đáp ứng tiến trình; không có nghĩa nhân vật mới bỏ qua được cổng nhiệm vụ/cảnh giới, và không chứng minh mọi ô địa hình thủ tục đều đi được.

69 định nghĩa map SQL và map client khớp hoàn toàn, bao gồm spawn, cổng, kích thước và vị trí. Các catalog mặc định tách riêng `maps`, `monsters`, `quests`, `npcs`, `dungeons` cũng khớp với tài liệu gameplay tổng hợp mà server đọc. Tất cả vùng spawn nằm trong map, tổng `camps` khớp `count`, art map có sẵn, tham chiếu quái/nhiệm vụ/cổng/bí cảnh đều tồn tại.

Không thêm quái vào các map an toàn, nhà riêng, sân đấu hay các instance vốn nạp quái theo sự kiện. Boss không đặt sẵn có thể thuộc bí cảnh, đợt quái, thủ lĩnh hoặc sự kiện; không thể coi một định nghĩa chưa xuất hiện trong `spawns` là nội dung bị bỏ quên. Không tăng mật độ H5 một cách cơ học khi các map thường đã có khoảng 60–119 thực thể đặt sẵn mỗi room và mục tiêu đồng thời là giảm tài nguyên VPS.

Đối chiếu lại bằng audit chỉ đọc ngày 29/11/2026: `node thiendaoh5/scripts/audit-world-content.mjs --json` trả `hpPreviewDiscrepancies: 0` và `rawLegacyHpDifferencesBeforeBootstrap: 1162`. Audit chụp giá trị HP thô từ `maps.js`, sau đó áp dụng cùng cập nhật mà `nov22Content.js` lấy từ `worldMapsAndMonstersCatalog.js`; ứng dụng nạp plugin này trước `applicationBootstrap.js` trong `bootstrapLatest.js`. Vì vậy, **1.162** ở snapshot lịch sử `game2-h5-world-current3-20261129.json` là chênh lệch của dữ liệu client legacy *trước bootstrap*, không phải HP preview đang chạy lệch SQL. Các ví dụ trong snapshot cũ cũng là giá trị thô. Với seed hiện được đóng gói, HP client sau bootstrap khớp HP SQL; snapshot server vẫn có thẩm quyền cho trạng thái chiến đấu. Audit chỉ so sánh seed trong repo, không đọc catalog admin trên PostgreSQL đang chạy; không có căn cứ để cân bằng hàng loạt từ con số legacy này.

## Tu Tiên Pixel

Catalog có **53 entry nhưng chỉ 39 map độc lập** vì các alias dùng cùng `id`; không cộng alias thành map mới. Có 106 định nghĩa quái. Bản mở rộng PvE hiện có ở `src/state_world_population.rs` được gọi từ `daily_map`, và `find_map_def` dùng map sau materialize cho server/client.

Đợt mở rộng thứ nhất đã có trước lần chỉnh sửa này thêm **40 quái thường và 3 điểm boss trên 10 map**, tổng spawn tĩnh **189 → 232**, boss tĩnh **8 → 11**. Đợt thứ hai thực hiện trong lần chỉnh sửa này thêm **16 quái thường và 2 điểm boss**, nâng tổng tiếp **232 → 250**, boss **11 → 13**. Số map giữ nguyên 39; không thêm map chỉ có tên mà chưa có đường vào hoặc cơ chế chơi.

| Map | Spawn trước → sau | Boss thêm |
|---|---:|---|
| Rừng Trúc | 26 → 32 | — |
| Thảo Dược Cốc | 14 → 21 | Xích Mãng Vương |
| Hang Động | 16 → 21 | Thạch Mạch Vương |
| Miếu Hoang | 4 → 7 | — |
| Miếu Ông Trường Con | 15 → 19 | — |
| Bãi Đá | 18 → 22 | — |
| Mỏ Linh Thạch | 11 → 14 → 19 | Thạch Mạch Vương ở đợt 2 |
| Thung Lũng | 4 → 8 → 12 | — |
| Long Uyên Cốc | 8 → 12 | U Minh Cự Mãng |
| Hắc Phong Lĩnh | 12 → 15 → 19 | — |
| Hồ Tây | 21 → 21 → 26 | U Minh Cự Mãng ở đợt 2 |

Đợt hai tập trung vào bốn map chung đã có đường vào, art và cơ chế chơi: Mỏ Linh Thạch thêm 4 Thạch Ma và 1 Thạch Mạch Vương trong các nhánh phụ; Thung Lũng thêm 4 Xuyên Sơn Giáp; Hắc Phong Lĩnh thêm 4 Hắc Phong Tà Tu thường, không đụng nhóm phục kích yêu cầu giai đoạn 33; Hồ Tây thêm 4 quái bản địa trên bờ và 1 U Minh Cự Mãng ở bờ phía bắc, tránh Lão Ngư Ông và điểm vào phía nam. Không đặt quái mới xuống vùng nước cần cơ chế bơi/ngự kiếm. Rừng Trúc dùng để đo tải giữ nguyên 32 spawn và toàn bộ ID/vị trí đợt một.

Hai boss đợt hai dùng nguyên chỉ số, thưởng, kỹ năng và hồi sinh 1 giờ của các loại đã có. Các ID đợt một giữ nguyên thứ tự; thêm cuối danh sách để một map đã materialize từ bản cũ chỉ nhận các điểm còn thiếu, lặp lại không sinh trùng. Tổng hai đợt là **56 quái thường + 5 boss = 61 điểm thêm** trên 11 map.

Script đọc chính danh sách khai báo trong Rust thay vì chép thêm một danh sách spawn độc lập. Chữ ký FNV của từng danh sách gốc SQL khớp điều kiện bảo vệ trong Rust; vì vậy mở rộng áp dụng được với seed gốc hiện tại. Các vị trí thêm không trùng, đều tham chiếu quái có sẵn, là ô đi được, có đường đi bộ từ điểm vào map, tránh props/decor/NPC/portal/mục tiêu nhiệm vụ. Boss dùng chu kỳ hồi sinh 3.600 giây có sẵn. Cổng nhiệm vụ/cảnh giới vẫn được giữ nguyên.

Catalog admin tùy chỉnh, danh sách spawn cố ý để trống hoặc `populationExpansion: false` tiếp tục được cơ chế Rust hiện có bảo vệ bằng chữ ký danh sách gốc. Không ghi SQL hay reset catalog. Đợt hai bổ sung vào cùng khai báo Rust được bảo vệ, không chạy một bộ nạp spawn độc lập khác.

## Tái lập

Từ thư mục gốc chứa hai game:

```sh
node thiendaoh5/scripts/audit-world-content.mjs
node tutienpixel/scripts/audit-world-content.mjs
# Dạng JSON để đính kèm CI/báo cáo:
node thiendaoh5/scripts/audit-world-content.mjs --json
node tutienpixel/scripts/audit-world-content.mjs --json
# Kiểm chứng thêm loader/room thật, idempotency, catalog tùy chỉnh bằng Rust:
node tutienpixel/scripts/audit-world-content.mjs --runtime-tests
```

Hai lệnh audit mặc định chỉ đọc file và đã chạy đạt với tổng mới. Pixel `--runtime-tests` đã chạy đạt **6/6 bài**: số lượng/cân bằng, vị trí/đường đi, nâng cấp từ đợt một giữ nguyên ID/cổng cốt truyện/Rừng Trúc, lặp an toàn/alias, tạo cả hai boss mới trong room thật, bảo vệ catalog tùy chỉnh/map sự kiện. Nó bỏ các biến cấu hình database triển khai trước khi gọi Cargo và cần Rust/build backend thành công. Không lấy kết quả đếm nội dung này làm số CCU hay chứng nhận FPS/sức tải; các spawn sự kiện và số room thực sự được kích hoạt cần đo riêng. Phép đo sức tải Rừng Trúc trước đợt hai không được gọi là phép đo cho hai khu có boss mới; cần smoke lại bản release cuối sau build.
