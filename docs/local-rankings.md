# Bảng xếp hạng máy chủ nội bộ

`src/systems/rankings.rs` phục vụ cửa sổ BXH đang được giao diện sử dụng
(`web/src/game/windows/Rank.js` → `web/src/game/ui/social.kd.js`). Hàm `view`
chỉ đọc `PersistentDb` đã được máy chủ xác nhận; mở cửa sổ không ghi lại nhân vật,
không trao thưởng, không đặt lại tuần và không nhận điểm do client gửi lên.

## Phạm vi và gói tin

- Có dữ liệu máy chủ cho 20 mục nội bộ trong 21 mục chính của giao diện:
  `topup`, `realm`, `power`, `sword`, `root`, `luyenThe`, `kinhMach`,
  `nguyenThan`, `menhLuan`, `loiKiep`, `tinhTu`, `alchemy`, `smith`, `sect`,
  `pk`, `hiep`, `pet`, `love`, `cos`, `guild`.
- `war` cũng được phục vụ từ điểm chiến trường tuần đã lưu. BXH `arena` giữ
  nguyên đường xử lý chuyên biệt của đấu trường.
- `xwar` cần thẩm quyền liên máy chủ chưa tồn tại trong bản local. Nó trả
  `open:false`, `rows:[]`, `total:0`, `me:null`; không dựng điểm máy chủ khác.
  Các bảng mới yêu cầu `x:true` cũng đóng rõ ràng. Ba bảng cũ
  `power`/`realm`/`sect` giữ cách xử lý yêu cầu trước đây và trả `x:false`.
- Khung gói tin giữ `kind`, `sect`, `x`, `open`, `rows`, `total`, `me`.
  Ba bảng cũ vẫn trả toàn bộ hàng khi không truyền phân trang. Các bảng mới
  mặc định tối đa 50 hàng. `page` bắt đầu từ 1; `per` được giới hạn 1–100.
  `rank`, `total` và vị trí `me` luôn là thứ hạng toàn bảng, kể cả khi người
  chơi nằm ngoài trang đang xem.
- Không gửi account ID, ví, túi đồ hoặc bản sao nhân vật trong hàng BXH.
  `topup.value` là tổng tiền nạp công khai dùng để xếp hạng, không phải số dư.
  Các trường `score`, `value`, `rows`, `wallet` giả trong yêu cầu bị bỏ qua.

## Nguồn điểm

Các công thức dưới đây sử dụng dữ liệu đã lưu, không dùng cấp độ giả chung
cho mọi mục. Phép cộng nhân số nguyên bão hòa ở giới hạn để tránh tràn.

| Mục | Dữ liệu và công thức |
| --- | --- |
| `power`, `sect` | `power`; `sect` lọc đúng phái được yêu cầu. |
| `realm` | Giữ biểu diễn cũ: `realm*10 + clamp(layer,1,9)`; bằng nhau xét `tuVi`. |
| `topup` | `wallet.topupVnd`, được ghi khi thanh toán đã xác nhận. |
| `sword` | Cấp phi kiếm `sword.lv` qua helper điểm liveops hiện có. |
| `root` | `root.awake*1000 + độ tinh thuần nguyên tố chính`; thiếu độ tinh thuần của linh căn đã có dùng mặc định 20 theo public, giới hạn 20–100. |
| `luyenThe` | `tuLuyen.lt.s*10` cộng từng dòng phách theo `[1,2,4,8,16,32,64][q]`; phẩm chất ngoài 0–6 không có điểm. |
| `kinhMach` | `sum(km.n)*10 + sum(km.c)*40`; dữ liệu hàng/cột hỗ trợ mảng hoặc object. |
| `nguyenThan` | `sum(nt.forms)*100 + nt.lv*10`. |
| `menhLuan` | Chỉ dùng vật phẩm `ml.on` đang trang bị thật trong `ml.list`: `[0,100,250,600,1500,4000][q] + round(sum(line.r*base/500)) + ml.lv*20 + ml.nurture*5`. |
| `loiKiep` | Thành tích tuần `{wk,k,ms}`: `k*100000 + 99999 - min(ms,99999)`; ưu tiên cấp cao, sau đó thời gian thấp. |
| `tinhTu` | Tổng sao bốn thánh thú `*1000 + tt.luc`; bằng điểm xét thời điểm đạt `tt.at` nếu đã có. |
| `alchemy` | `record.alchemyBatches`, số mẻ luyện đan thực tế. |
| `smith` | `smithCrafted`, số lần chế tạo đã ghi. |
| `pk` | `record.pkKills`, số hạ gục người chơi ngoài thế giới do máy chủ xác nhận kể từ khi tính năng được triển khai. |
| `hiep` | `record.hiepKills`, hạ người đỏ hoặc nhận thưởng truy nã trong cùng một lần hạ gục; thỏa cả hai chỉ cộng một. |
| `pet` | Helper liveops hiện có chọn linh thú mạnh nhất từ cấp, tư chất, sao, tiến hóa và kỹ năng hợp lệ theo catalog. |
| `cos` | Helper điểm thời trang liveops hiện có: sở hữu/mở khóa thật, đúng giới tính, không tính mẫu sự kiện bị loại theo quy tắc catalog, không cộng trùng ID sở hữu. |
| `war` | `warWk.pts` của tuần đang xem; hỗ trợ `warWk.last` nếu đúng tuần. |
| `guild` | EXP bang thật trong `db.guilds`, tên bang/biểu trưng/cấp hiện có và số thành viên có lưu nhân vật khớp ID bang. |
| `love` | Cặp đôi có tên bạn đời đối ứng trong cả hai bản lưu; một hàng cho một cặp. Điểm dùng `min(svPartner.love hai bên)` để bản lưu lệch không làm tăng điểm. |

Nguồn công thức public đã đối chiếu trực tiếp trong tài sản local:

- `web/src/game/data/maps.kd.js`: trọng số phách đủ bảy phẩm chất và hàm
  điểm Luyện Thể. `maps.js` có cùng công thức.
- `web/src/game/data/nguyenThan.js`: độ tinh thuần mặc định và điểm Nguyên Thần.
- `web/src/game/data/tinhVuc.js`: điểm Kinh Mạch, Mệnh Luân và `warWk`.
- `web/src/game/data/activityDrops.kd.js`: đọc `lk.best`/`lk.last`, mã hóa điểm
  Lôi Kiếp và quy tắc chọn cấp cao hơn hoặc cùng cấp nhanh hơn.
- `src/systems/liveops.rs`, `src/systems/liveops_ranks.rs`: helper linh thú,
  phi kiếm, tinh tú và thời trang đang được backend dùng chung.

Điểm EXP bang và cặp đôi đối ứng là quy tắc tổng hợp local được ghi rõ ở đây;
không có dữ liệu để giả lập bảng liên máy chủ hoặc khôi phục tổng cũ.
Thành viên bang trùng, không có nhân vật hoặc đã rời bang không được tính.
Tên trưởng bang lấy từ nhân vật thật có quyền trưởng bang, không tin tên sao
chép trong danh sách thành viên. Hai người trong một cặp và mọi thành viên
thật cùng bang đều nhận cùng vị trí `me` của nhóm.

Các bảng nhân vật mới bỏ hàng có điểm không dương. Bảng bang vẫn có thể hiển
thị một bang đang hoạt động chưa có EXP. Tất cả trường hợp bằng điểm có thứ
tự cuối cùng ổn định theo ID nội bộ; ID đó không xuất ra client. Bản lưu
Tinh Tú cũ thiếu thời điểm dùng thứ tự ID ổn định, không bịa thời gian đạt.

## Tuần và Lôi Kiếp

Tuần dùng `quest_progress::periods(now)`: thứ Hai theo UTC+7. Reader chấp nhận
cả `WYYYY-MM-DD` đang dùng và khóa ngày cũ không có tiền tố `W`. Chỉ lấy
`lk.best` của tuần khớp, hoặc `lk.last` nếu đó mới là tuần khớp. Dữ liệu
tuần cũ không lọt vào tuần mới.

Writer ở đường hoàn thành Lôi Kiếp ghi thành tích sau khi cuộc thử thách
thực sự thành công. Luyện lại tại giới hạn cảnh giới hoặc khi đã đạt 81
vẫn là một cuộc thử thách thật và có thể lập thành tích tuần; không tăng
`lk.n` lần nữa khi luyện lại. Không dựng thời gian giả từ `lk.n` đã có.

## Ghi nhận PK/Hiệp

`record_overworld_kill(state, db, room, killer, victim, now, bounty_claimed)`
được gọi trong giao dịch hạ gục thực tế, trước khi hệ thống hồn phách sửa
`pkColor` của nạn nhân. Chấp nhận đồng thời các điều kiện:

- Hai account khác nhau, khác 0, có nhân vật thật và thực thể đúng phòng.
- Map tồn tại, cho phép PK, không phải map bảo vệ, đấu trường, hoạt động
  bang hoặc map có `instanced:true`; `room.arena` phải rỗng.
- Địa chỉ phòng đúng `room_<map>_<line>`, không có instance riêng; hai bản
  lưu nhân vật đều không ở instance và khớp map của phòng.
- Session thực thể chưa bị session đăng nhập mới thay thế.
- Nạn nhân thực sự `hp==0` và `dead_at==now`, không phải xác cũ hoặc gọi lại
  với thời điểm bất kỳ.

Receipt `svRankDeathAt` nằm trên **nạn nhân**, không nằm riêng trên người
đánh. Cùng một lần chết không được nhận điểm hai lần qua đường sát thương
trực tiếp/phản đòn/DOT hoặc chuyển sang người đánh khác. Receipt được lưu
cùng `PersistentDb`, nên khởi động lại không làm mất tính idempotent. Một
lần chết thật kế tiếp được tính mà không thêm cooldown tùy ý.

PK tăng một cho mỗi lần hợp lệ; Hiệp tăng một khi nạn nhân đỏ **hoặc** có
thưởng truy nã vừa được máy chủ giải quyết. Helper không trả tiền/vật phẩm,
không sửa màu PK và không chấp nhận cờ nhận thưởng từ gói tin client.
Không suy đoán lại số hạ gục trong quá khứ từ nhiệm vụ, log rời rạc hoặc
điểm chiến trường; các bộ đếm mới bắt đầu từ dữ liệu đã được ghi thật.

## Kiểm tra

`src/systems/rankings_tests.rs` có 15 bài kiểm tra tập trung cho gói tin cũ,
công thức cấp cao gồm phách q6, dữ liệu mặc định, quy tắc thời trang, tuần,
bang/cặp đôi, phân trang, tính riêng tư, payload giả, khởi động lại và các
điều kiện xác thực hạ gục. Các bài tích hợp hạ gục/Lôi Kiếp thuộc module
chủ quản kiểm tra thêm đường ghi thực tế và giao dịch bị rollback.

Lệnh kiểm tra tập trung: `cargo test rankings::tests -- --nocapture`.
