# Đối chiếu chiến đấu Thiên Đạo H5 — 2026-11-27

Đợt này sửa đường chiến đấu, hiệu ứng, nhận sát thương và vòng thế giới trong `src/systems/combat.rs`, `src/systems/combat_effects.rs`, `src/ws.rs`, cùng tích hợp PvP, Pháp Tướng và phòng Gia Viên. Báo cáo chỉ xác nhận các cơ chế và kiểm thử được nêu; không coi toàn bộ trò chơi là đã khớp máy chủ công khai.

## Nguồn công khai đã thu

Ánh xạ URL, SHA256 và tên tệp nằm trong `../artifacts/parity/public/thiendaoh5/manifest.json`.

- `c2239bf3d63338db.js` ← `https://thiendaoh5.fun/assets/activityDrops-CeZsDP6W.js`: hàm `_r` tính sát thương; công thức phòng ngự `def / (def + 60 + 12 * level)`, né trừ chính xác, xuyên phá kỹ năng và xuyên phá chỉ số nhân độc lập, biến thiên `0.92 + 0.16 * random`, kháng bạo kích và kháng sát thương bạo kích.
- `5797089ca063d385.js` ← `https://thiendaoh5.fun/assets/activityDrops-C4mlCtgz.js`: hàm `lr` giữ các công thức chung trên; bản này có thêm phần thưởng chính xác và sàn hiệu quả xuyên phá PvE. Phần bổ sung khác phiên bản này chưa được tự động coi là luật chung của các bundle.
- `ef166b4e8692c2de.js` ← `https://thiendaoh5.fun/assets/nguyenThan-I1gVz1J1.js`: `Me` chặn xác suất bạo kích thực tế ở 75%; `Ne` chỉ giảm phần sát thương thêm khi bị bạo kích; `Ie` và `Fe` xác định hiệu quả/kháng trạng thái và sàn thời gian khống chế 40% phía mục tiêu.
- `f1b798b9110904cb.js`: các chuỗi `ui.statTip.def`, `res`, `dodge`, `hit`, `critRes`, `critDmgRes`, `reflect`, `effHit`, `effRes`. Phản đòn dựa trên máu thực mất, không phản DOT. Giới hạn phản đòn 50% nằm trong module Nguyên Thần.
- `85576d8caf160601.js` ← `https://thiendaoh5.fun/assets/maps-DGWcegGg.js`: các danh mục kỹ năng/hiệu ứng, bao gồm DOT, Tục Mệnh và `bn_khaiHoa`. Bản dữ liệu cục bộ đọc cùng các trường từ `data/tkl_full_mechanics.json`.

## Cơ chế được sửa

- Chồng/refresh DOT và hồi phục theo thời gian giữ nguyên lượt tick đang chờ. Đánh liên tục hoặc tưới Tục Mệnh liên tục không thể trì hoãn tick vô hạn.
- Lưu `nextTick`, giữ pha sau chuyển bản đồ/kết nối lại, xử lý tối đa một tick đang sống thay vì tính một chuỗi sát thương/hồi máu khi offline.
- Nguồn DOT được giới hạn theo số tầng thật khi tải lại; giữ nguồn và cơ sở sát thương của từng đóng góp. Tử trận xóa hiệu ứng ngay, không tạo thêm tick/quyền nhận thưởng từ cùng xác chết.
- Đòn người chơi dùng phòng ngự theo cấp kẻ đánh, kháng phép nếu quái có trường riêng, chính xác/né, kháng bạo kích/kháng sát thương bạo kích, hiệu quả/kháng trạng thái và xác suất hiệu ứng đã khai báo. Những công thức dùng chung cũng được xuất thành hàm cho các đường nhận sát thương khác.
- Khai Hoa đã có hồi máu 4% khí huyết tối đa mỗi tầng trước hệ số kỹ năng/hồi phục, tiêu thụ toàn bộ tầng đang sống của đồng minh trong bán kính 6, kể cả khi đồng minh đã đầy máu. Kiểm thử mới xác minh đường cast thật và dữ liệu nhân vật được cập nhật.
- Đòn trực tiếp áp dụng hệ số linh căn chính theo export `un(root)` của Nguyên Thần; khắc ngược ngũ hành mặc định giảm 20% theo công thức dùng chung công khai.
- Quái đánh thường và kỹ năng dùng DEF/RES thật, chính xác/né, kháng bạo kích, ngũ hành, xuyên phá, chỉ số hiệu ứng và khiên. `onHit`, debuff và nguồn DOT lấy từ danh mục quái; kỹ năng không có `power` không tự gây một đòn sát thương giả. Kỹ năng chia sát thương đếm người thật trong vùng.
- Chỉ số nhận sát thương/hồi phục vĩnh viễn và tạm thời được cộng một lần trước khiên/HOT. Phản đòn dựa trên HP thực mất, giới hạn 50%, có thể hạ quái và nhận thưởng; DOT không tạo vòng phản đòn.
- DOT hạ người chơi dừng thiền, tự chiến và mục tiêu, đánh dấu tử trận, gửi thông báo đúng nguồn. Tăng chỉ số do tu luyện/vật phẩm giữ HP/MP đang sống trong phòng và chỉ hạ xuống khi tối đa giảm.
- Boss kích hoạt từng pha một lần, mở kỹ năng theo số pha đã qua, triệu hồi theo danh mục. Quái triệu hồi không trở thành điểm sinh vĩnh viễn sau khi chết.
- JOIN Gia Viên dùng chủ đã lưu trên máy chủ, tách phòng theo `g<aid>`, trả đầy đủ packet `garden` khi kết nối lại, kiểm tra chủ/theme và tối đa tám khách. Chuyển phòng hợp lệ không gửi lỗi hết phiên đăng nhập.
- PvP và Pháp Tướng có module thực thi riêng và được nối vào lệnh cast, pulse và vòng thế giới. Kiểm thử toàn bộ dưới đây bao gồm các module đó; báo cáo riêng của từng phần ghi chi tiết và các giới hạn còn lại.

## Kiểm thử

### Bổ sung Sinh Sinh Bất Tức

Đã nối quyền học `sect=biNgan`, `skills.bn_sinhSinh>0` của **người chữa** vào đường hồi trực tiếp dùng chung PvE/PvP. Nếu HP của người nhận trước hồi nhỏ hơn đúng 35% tối đa, lượng hồi được nhân 1,25 sau khi kết hợp các hệ số hồi hiện có một lần. So sánh ngưỡng dùng số nguyên mở rộng, không làm tròn 34,9% thành 35%. Khai Hoa đi qua cùng helper; HOT, DOT, khiên, hút máu và pulse Pháp Tướng không bị nhân nhầm. Chưa có công thức tăng theo cấp trong nguồn nên chỉ dùng bonus cố định public đã xác minh.

Ba regression mới kiểm tra ownership và biên 349/350/351 trên 1.000 HP, cast Khai Hoa thật với hai tầng, HOT/DOT giữ nguyên, quyền học của người chữa so với người nhận và tổ hợp healOut/healPct. Kết quả toàn bộ mã hiện tại được ghi riêng trong [verification](../VERIFICATION_2026-11-27.md); số 103 ở đoạn kế tiếp là mốc tích hợp lịch sử trước các bổ sung sau đó.

Đã chạy tại `thiendaoh5`:

```sh
cargo test --all-targets -- --nocapture
```

Kết quả sau tích hợp: **103 đạt, 0 lỗi**. Gồm 21 kiểm thử WS, 20 kiểm thử chiến đấu/hiệu ứng, 5 PvP, 6 Pháp Tướng và các kiểm thử tu luyện, Gia Viên, giao dịch, lưu dữ liệu và xác thực. Đường Gia Viên được kiểm tra qua WebSocket TCP thật. Kiểm thử boss xác minh pha không lặp, khóa kỹ năng theo pha và xóa quái triệu hồi không hồi sinh. Các tệp Rust đã được định dạng bằng `rustfmt --edition 2021`.

## Chưa đủ chứng cứ để khẳng định parity

- Mô tả Khai Hoa công khai nêu cánh hoa gây sát thương quanh từng đồng minh và tương tác tưới đàn; danh mục không nêu hệ số sát thương hay bán kính nổ. Đợt này không tự đặt các hệ số đó.
- DOT hiện có công thức theo cơ sở công, `power`, `dotPct`, số tầng và hấp thụ khiên/hiệu ứng nhận sát thương. Chưa có nguồn xác minh toàn bộ luật bạo kích, phòng ngự/cấp, ngũ hành hay các điều chỉnh đặc thù của từng loại DOT phía máy chủ gốc.
- Công thức public được trích từ mã JavaScript chia sẻ và tooltip. Chưa có phép đối chứng lượt đánh cùng trạng thái trên máy chủ từ xa; không suy từ các unit test thành bằng chứng toàn bộ hành vi máy chủ khớp nhau.
- Số lượng vị trí của kỹ năng quái kiểu `at:"random", count:N`, loot bộ/trang bị độc nhất/pity và các ngân sách rơi tài nguyên nâng cao chưa được đối chứng đầy đủ. Không tự thay bằng tỷ lệ rơi tùy đặt.
- Phần tích Thần Lực tự nhiên theo đòn đánh và giảm khi rời giao tranh chưa lộ hệ số máy chủ trong nguồn đã thu; có kích hoạt từ đủ 100 Thần Lực và các hiệu ứng Pháp Tướng đã xác minh không chứng minh đường tích điểm đã khớp.
