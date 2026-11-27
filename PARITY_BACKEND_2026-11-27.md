# Thiên Đạo H5 — kiểm toán chức năng backend và mức tương thích giao thức

Ngày: 2026-11-27. Phạm vi: chỉ đọc mã nguồn, đối chiếu giao thức frontend công khai đã thu thập, chạy bộ kiểm thử Rust cô lập hiện có, và đọc kết quả thăm dò giao thức cục bộ trên bộ dữ liệu tạm do tác nhân chính thực hiện. Đợt kiểm toán này chỉ thêm báo cáo; không thay đổi mã nguồn, tài nguyên, danh mục dữ liệu, tài khoản thật, bản lưu hay trạng thái trò chơi.

## Kết luận và giới hạn chứng cứ

Backend Rust đã triển khai một phần lõi trò chơi có thể sử dụng, nhưng **chưa** triển khai đầy đủ chức năng mà frontend native đang hoạt động cung cấp. Những điểm chặn lớn nhất là các hệ tu luyện/rèn đồ đang đóng, giao dịch xã hội/sự kiện chưa có, phản hồi Gia Viên/thư/chợ không đúng cấu trúc, và bộ thực thi chiến đấu chưa xử lý nhiều trường đã có trong chính danh mục kỹ năng. Vì vậy, biên dịch được và vượt qua kiểm thử chưa chứng minh hai phía đã tương thích đầy đủ về chức năng.

Báo cáo **không** khẳng định đã khớp với logic nội bộ của máy chủ công khai gốc. Không có mã nguồn backend công khai, cơ sở dữ liệu vận hành có tính thẩm quyền hay dấu vết chơi thật đã xác thực trên máy chủ công khai để đối chiếu. Chứng cứ công khai chỉ xác định giao thức frontend và các quy tắc hiển thị. Xác suất phía máy chủ, chính sách chống gian lận, giới hạn ẩn, lịch phát thưởng và cân bằng chính xác vẫn chưa được xác minh.

Bản thu thập công khai được dùng là `../artifacts/parity/public/thiendaoh5/manifest.json`, thu ngày 2026-11-27. Tài nguyên client-version (`045b5662d880f85b.json`) báo client **154**, revision `f90e571928f70909eedc9d211fa5b2cb43fae4c0081deb30d731c9537dcfbc0e`. Không dùng các bundle version155 đã lưu cục bộ để suy ra hành vi đang hoạt động.

Chuỗi đang hoạt động đã thu được là `main-C6xetgb-.js` → `net-CHUdFVDj.js` → `net-DX_zDr3B.js`. Tệp cuối được lưu thành `dc58471d351023e6.js`, SHA256 `43d5f0248205b6175dfd60cf01ae9014f2ffc224eaba6bc5cd4a7c22ed47a104`. Bản cục bộ dễ đọc tương ứng là `web/src/game/network/net.js`, được tái xuất qua `net.v3.js:2–3`. Các kết luận dưới đây không dựa vào nhánh `net.v4.js`/`net.v5.js`. Kết quả đối chiếu mới tại `../artifacts/parity/thiendaoh5-frontend-comparison.json` xác nhận đã thu và so khớp bằng nhau luồng literal của **75/75 mô-đun đầu vào giao diện**. Kết quả đó xác nhận phạm vi thu thập và phép so khớp literal đã thực hiện; không chứng minh toàn bộ thuật toán frontend, cây phụ thuộc hay backend gốc đã tương đương.

## Các phát hiện

### H5-B01 — P1: phần lớn vòng phát triển nhân vật native đang bị đóng rõ ràng

`src/systems/cultivation.rs:151–164` từ chối **54** lệnh native bằng thông báo “Tính năng chưa mở: máy chủ chưa có đủ luật xử lý.” Các lệnh gồm thức tỉnh/tinh luyện Linh Căn, Công Pháp, Kinh Mạch, Mật Tịch, Luyện Thể, Nguyên Thần/Pháp Tướng, Đạo Vực, Lôi Kiếp, Tinh Tú, Đạo Quả, chọn truyền kỳ và trang/hoàn điểm Tâm Pháp. Trong mô-đun này chỉ có `breakthrough` được triển khai (`:50–149`).

Đây là những thao tác thật trong giao diện native, ví dụ `CultivationSystemsWindow.js:251–263` (`cpUp/cpLearn/cpEquip`), `:715` (`mtUp`), `:898` (`kmOpen`), `:1298` (`ltUp`), `:1820` (`dqPick`), `:2125` (`ntUp`), `:3076` (`rootRefine`), `:3937` (`dvUp`), `:4273` (`lkStart`), và `:4479/:4681` (`ttDraw/ttLight`). Dữ liệu lệnh đột phá native tại `:2802` dùng đúng trường `usePill`; một lớp bọc dịch vụ riêng không được dùng không phải bằng chứng cho lỗi dữ liệu lệnh của giao diện native.

`src/systems/inventory_smith.rs:154–161` cũng đóng **31** lệnh rèn đồ/kho: cường hóa/tinh luyện/thăng cấp, đúc lại, kế thừa, chuyển thuộc tính, mở lỗ/ngọc, chế tạo/phân giải, mở rộng túi/nhận đồ tràn, hộp/bộ đồ và chuyển/mở rộng kho. Những nơi gọi native gồm `NpcDialogAndSmithWindow.js:332–339,366,468,521,604,784,996,1068,1348–1373`, và `InventoryBagWindow.js:339`.

Tác động: người chơi không thể hoàn tất các hệ này qua giao diện hiện có. Cách từ chối khi chưa đủ luật xử lý an toàn hơn bộ khung cũ từng cấp thưởng miễn phí, nhưng vẫn phải được phân loại là chức năng chưa triển khai. Phép thăm dò trên dữ liệu tạm xác nhận `cpLearn` trả lỗi đóng tính năng trước khi diễn giải ID vật phẩm.

### H5-B02 — P1: phản hồi Gia Viên sai tên sự kiện và cấu trúc dữ liệu

`src/systems/companion_home.rs:35–45` trả cả `gvOpen` lẫn `gvHome` bằng sự kiện **`gv`**, với dữ liệu là trực tiếp `character.gv`, hoặc `{theme,buildings,plots:{},decor}` nếu chưa có. Frontend đang hoạt động đăng ký **`garden`** tại `web/src/game/network/net.js:2967–2970`. Bundle công khai đã thu `dc58471d351023e6.js` cũng đăng ký `garden:e=>Lc(e)`.

Chỉ đổi tên sự kiện vẫn chưa sửa đủ hợp đồng giao thức: phía nhận dùng các trường bao ngoài `name`, `aid`, và **`g`**, trong đó `g.plots` phải là mảng (`net.js:128–146,156–169`). Giá trị dự phòng của máy chủ thiếu lớp bao ngoài và đặt `plots` thành đối tượng. Lệnh native được gửi tại `HomesteadCaveWindow.js:932,954`; do đó trạng thái chờ tải/chỉnh sửa không thể hoàn tất với phản hồi hiện tại.

Cách tái hiện: trong một phiên phòng tạm hợp lệ, gửi `{"_op":"msg","type":"gvHome","data":{}}`. Bộ dữ liệu tạm do tác nhân chính chạy đã ghi nhận `type:"gv"` cùng dữ liệu nhà dự phòng không có lớp bao ngoài. Điều này chứng minh sai giao thức; báo cáo không khẳng định trình duyệt bị lỗi từ một sự kiện hiện đang bị bỏ qua. Các thao tác Gia Viên khác như `gvUp/gvBrew/gvTake/gvCraft/gvExpand/gvOrder/gvVisit/gvAccess` không có nhánh triển khai và nhận lỗi lệnh chưa được hỗ trợ.

### H5-B03 — P1: phản hồi thư không thỏa điều kiện tải hộp thư native

`src/ws.rs:2085–2089` gửi trực tiếp mảng thư làm dữ liệu sự kiện `mail`; thao tác nhận/xóa thư cũng trả dạng đó tại `:2134–2138`. Phía nhận native cần **`{unread,list}`**: `net.js:517–518` đọc `e.unread` và chỉ đánh dấu hộp thư đã tải khi có `e.list`. Bundle net công khai đang hoạt động đã thu cũng có đúng đoạn nhận này; có thể tìm bằng `function rd(e){ed.mail.unread=e.unread`.

`MailboxWindow.js:240–245` gửi `mailList` và giữ nhánh đang tải cho tới khi `mail.loaded` được đặt. Vì thế ngay cả `[]` cũng cần nằm trong trường `list`; thêm thư hợp lệ vào dữ liệu không khắc phục được sai giao thức. Phép thăm dò tích hợp tạm xác nhận thư chào mừng mặc định **không rỗng** (`id:"tuTamAn:first"`) được trả trực tiếp bằng `data:[...]`, thiếu lớp bao `list`. Sai lệch phụ nằm ở `mailDelete`: phía gọi native gửi `id` hoặc `id` kèm `more` (`MailboxWindow.js:50,56`), nhưng `ws.rs:2098–2102` bỏ qua các đích này và xóa **toàn bộ** thư đã nhận. Xử lý thưởng tại `:2116–2131` hiện chỉ xử lý vật phẩm đính kèm; cần xác định riêng hợp đồng cho tiền tệ/loại thưởng khác trước khi coi chức năng này hoàn chỉnh.

### H5-B04 — P1: cấu trúc phản hồi chợ đưa mọi tìm kiếm vào sai kho trạng thái frontend

`src/systems/social_economy.rs:17–27` xử lý `marketSearch` và `marketMine` giống nhau: trả toàn bộ tin đăng đã lưu, một **mảng `mine`**, và `open:false`; bỏ qua dữ liệu truy vấn/bộ lọc/trang. Phía nhận đang hoạt động tại `net.js:513–515` cần `{rows,total,page,mine:<boolean>}` và rẽ nhánh theo `e.mine`. Do ngay cả `[]` cũng được coi là đúng trong điều kiện JavaScript, mọi `marketSearch` hiện cập nhật `ed.mine`, còn `ed.search` chưa được đánh dấu đã tải. Phản hồi cũng thiếu `total` và `page`. Bundle công khai `dc58471d351023e6.js` có cùng đoạn nhận ngay trước bộ xử lý thư.

Phép thăm dò cục bộ tạm với `q:"audit_no_match",page:99` trả `{mine:[],open:false,rows:[]}`. Bộ dữ liệu trống chứng minh sai cấu trúc/định tuyến, chưa chứng minh kết quả lọc trên dữ liệu có tin đăng; việc hàm xử lý bỏ qua `_data` xác lập thiếu xử lý bộ lọc qua đọc mã nguồn. Các giao dịch chợ native (`MarketAuctionWindow.js:119,254`, hủy/mua) chưa được hỗ trợ, nên đây chưa phải chợ giao dịch người chơi hoạt động đầy đủ.

### H5-B05 — P1: thực thi kỹ năng chưa áp dụng cơ chế chiến đấu đã khai báo trong danh mục

Máy chủ nạp `mechanics.skills` vào `skills_catalog` (`src/state.rs:450–457`), sau đó `execute_skill_cast` luôn yêu cầu một **quái** mục tiêu chính còn sống (`src/systems/combat.rs:101–126`) và kiểm tra `range` của kỹ năng theo quái đó (`:132–135`). Hàm không rẽ nhánh theo `needTarget:false` hay `shape.at:"self"` trước khi kiểm tra mục tiêu/tầm đánh.

Ví dụ cụ thể theo khóa JSON trong `data/tkl_full_mechanics.json:1`:

- `tl_phatQuang`: `range:0`, không cần mục tiêu, vùng tròn tâm bản thân bán kính5, `heal:0.22`, bless/regen lên đồng minh. Nếu không có quái, hàm trả về; nếu có quái ở khoảng cách gần thông thường, kỹ năng không vượt qua kiểm tra tầm0.35. Nếu đứng chồng lên quái, hàm đi theo xử lý gây sát thương chung thay vì hồi máu/gia trì đã khai báo.
- `th_kiemTran`: `range:0`, vùng tròn tâm bản thân bán kính2.5, đánh3 lần. Kỹ năng gặp cùng lỗi mục tiêu/tầm đánh; phép tính vùng ảnh hưởng tại `combat.rs:187–207` lấy tâm ở quái chính thay vì theo `shape.at`.
- `th_phiKiem`: `hits:3`, các lần đánh có độ trễ, kèm hiệu ứng swordMark. Hàm chỉ áp dụng một lần sát thương thông thường cho mỗi quái được chọn (`:321–359`) và không đọc các trường `hits`, `hitDelayMs` hay `effects`.

Bộ thực thi đã kiểm tra quyền sở hữu kỹ năng, MP, hồi chiêu, quan hệ ngũ hành, sát thương thường và hút máu theo chỉ số; phát hiện này không phủ nhận những kiểm soát đã có. Tuy nhiên, hàm **chưa** thực thi các cơ chế hồi máu/khiên/hồi phục/choáng/dấu ấn/vùng tồn tại/lướt/đánh nhiều lần của kỹ năng trong danh mục. Hỗ trợ linh thú hiện cố định bằng35% sát thương đòn của người chơi ở mỗi combo thứ hai (`:371–389`), chưa thực thi chỉ số/kỹ năng của linh thú được chọn. `legendSkills` và `artifactSkills` là các tập danh mục riêng, không được nạp bởi `state.rs:450–457`.

Luồng này cũng chưa có xử lý gây sát thương lên người chơi: mục tiêu người chơi không nằm trong `room.monsters`, nên bị thay bằng quái gần nhất. Kết hợp với các giao dịch đấu trường/bang hội/sự kiện đang đóng, PvP chưa hoàn chỉnh. Không suy ra công thức sát thương chính xác của máy chủ công khai từ những khoảng trống này.

Một lỗi chiến đấu đã biết trước đó vẫn còn tại `ws.rs:3098–3116`: vùng báo chiêu của boss lấy bán kính hoặc chiều dài rồi kiểm tra khoảng cách hình tròn cho mọi hình dạng. Hướng, bề rộng đường thẳng/hình nón và bán kính trong của vành khuyên không quyết định đối tượng bị trúng, dù gói FX có gửi hình dạng và hướng gốc (`:3088–3095`).

### H5-B06 — P2: số tiền nhận khi bán trang bị lệch giá xem trước native

Hàm tính giá bán native `web/src/game/data/tinhVuc.js:358–361` (xuất dưới tên `Ic`) dùng `floor(price * 0.25 * rarity.mult)` cho trang bị. Hàm được dùng ở xác nhận bán cho NPC (`ui/asks.js:38–41`) và tổng bán nhanh (`InventoryBagWindow.js:33,48`). Bundle đang hoạt động đã thu `tinhVuc-BeEa7mzU.js` (`361e614ccb08d4a4.js`, SHA256 `cb3f13a98c75aa7b712e3cab2425019dfa15fb61dc3a8ea7202dcfd00b4dd441`) có cùng công thức, tìm bằng `Math.floor(t.price*.25*`.

Backend dùng phép chia nguyên `catalog.price / 4`, bỏ qua `item.q`/phẩm chất (`inventory_smith.rs:68–83`). Vật phẩm `wp_thaiHu_1` trong danh mục có giá60; `mechanics.rarities[5].mult` bằng1.7. Với một món `wp_thaiHu_1` thuộc sở hữu người chơi có `q:5`, giao diện xem trước **25 LT** nhưng máy chủ cấp **15 LT**. Với q1(hệ số1.1), xem trước16 còn thực nhận15. Đây là đối chiếu công thức xác định, không phải giao dịch bán trên tài khoản thật. Mã đã kiểm tra vật phẩm thiếu/trùng/khóa/số lượng vượt sở hữu và tràn số; đây không phải bằng chứng về lỗ hổng tạo tiền miễn phí.

### H5-B07 — P2: bảng xếp hạng bỏ qua loại được yêu cầu và không sắp xếp

`src/ws.rs:2270–2285` phản hồi lại `kind` nhưng không dùng trường này để tính hay lọc xếp hạng. Hàm duyệt `PersistentDb.characters`, là `HashMap` (`state.rs:64–67`), gán hạng `idx+1`, rồi đặt cả `power` lẫn **`val`** bằng lực chiến nhân vật. Các dòng không được sắp xếp. Quy tắc loại/yêu cầu/định dạng native gồm realm/power/sect/pet/cos/root/v.v. (`web/src/game/ui/social.js:37,46,52–54`); kho trạng thái native giữ nguyên các dòng nhận được (`hud/social.js:24–27`, được nối tại `net.js:2959`). Bộ định dạng xếp hạng native dùng **`row.value`**, không dùng `val`.

Tác động: ngay cả hạng lực chiến cũng theo thứ tự duyệt bản đồ băm; các loại khác hiển thị lực chiến dưới tên chỉ số khác, bỏ qua phạm vi môn phái/liên máy chủ được yêu cầu và thiếu trường giá trị mong đợi. Cách kiểm tra trên dữ liệu tạm: tạo ba nhân vật có lực chiến/cảnh giới khác nhau, truy vấn `rank` với `realm`, `power`, `sect`, rồi kiểm tra thứ tự, giá trị, phạm vi và các khóa đầu ra. Báo cáo không suy ra chính sách xếp hạng/xử lý đồng hạng chính xác trên môi trường công khai.

### H5-B08 — P2: đổi tên bỏ qua phí/hồi chiêu được hiển thị; push báo thành công nhưng không đăng ký

Đổi tên: `src/routes/auth.rs:636–668` xác thực và kiểm tra tên duy nhất, nhưng chỉ thay `character.name` rồi lưu. Hàm không trừ tiền hay ghi `rename.n/rename.at`. Quy tắc frontend đang hoạt động tại `data/activityDrops.js:333` là lần đầu miễn phí, các lần sau tốn300 ngọc và cách nhau7 ngày; bundle đã thu `activityDrops-CeZsDP6W.js` (`c2239bf3d63338db.js`, SHA256 `e01ad098771e4aaed332d2527a691cf47a7129bb5052f10140f5ffd61b248cb9`) có cùng quy tắc `rename?.n?300:0`. `userSettingsStore.js:77,81–86` dùng quy tắc đó và tải lại sau thành công. Người gọi API trực tiếp có thể đổi tên lặp lại mà không chịu các giới hạn hiển thị. Thực thể trong phòng hiện có cũng không được cập nhật; chat dùng `room.players[].name` (`ws.rs:2220–2230`), nên phiên đang kết nối có thể giữ tên cũ trong thế giới/chat tới khi vào lại. Việc giao diện thường tự tải lại giúp giảm biểu hiện, nhưng không thực thi bất biến này ở phía máy chủ.

Push: `main.rs:98–99` ánh xạ cả đăng ký và hủy đăng ký sang `api_push_post`; `routes/auth.rs:677–679` không nhận xác thực, nội dung yêu cầu hay trạng thái, và luôn trả `{ok:true}`. Không có đăng ký nhận thông báo nào được lưu/xóa, và không tìm thấy luồng gửi push trong mã Rust. Trong khi đó, native `net.js:2552–2562` coi HTTP thành công là đăng ký thành công, và `userSettingsStore.js:57` hiển thị thông báo đã bật. Đây là xác nhận thành công không có thao tác tương ứng, chưa phải dịch vụ thông báo hoạt động. Hàm GET còn trả một khóa công khai VAPID cố định (`auth.rs:671–674`); có khóa công khai không chứng minh máy chủ sở hữu khóa riêng tương ứng hoặc gửi được thông báo.

### H5-B09 — P2: lỗi lưu chỉ được ghi nhật ký sau xác nhận thành công và không truyền về nơi gọi

`AppState::save_db` đã tuần tự hóa các lần lưu bằng khóa, lấy ảnh chụp dữ liệu sau khi giữ khóa, ghi tệp tạm, đồng bộ xuống đĩa rồi đổi tên (`src/state.rs:551–568`). Không thể mô tả đây là cách ghi trực tiếp thiếu tính nguyên tử. Tuy nhiên, kiểu trả về là `()` và lỗi chỉ được ghi nhật ký (`:571–573`), nên nơi gọi không phân biệt được lưu thành công với lỗi đĩa. Một số thao tác gửi `me`/thành công trước khi lưu, ví dụ bán đồ (`inventory_smith.rs:142–146`), đột phá (`cultivation.rs:142–148`), mua NPC (`ws.rs:2072–2080`), giftcode (`:2194–2204`), và ngoại trang (`companion_home.rs:132–136`).

Tác động: client có thể thấy giao dịch có vẻ đã lưu thành công nhưng bị mất sau khởi động lại nếu hệ thống tệp hết chỗ/không ghi được. Đây là đánh giá trường hợp lỗi, không phải khẳng định lưu bình thường làm mất cập nhật. Kiểm thử lưu đồng thời hiện có đã đạt và chỉ bao phủ các lần lưu thành công. Kiểm thử lỗi lưu sau này cần dùng bộ dữ liệu tạm cô lập và xác minh đúng cam kết thất bại/hoàn tất giao dịch của API.

## Ma trận lệnh native → mức hỗ trợ backend hiện tại

Ý nghĩa trạng thái: **có lõi** là đã có triển khai thật, chưa có nghĩa khớp hoàn toàn máy chủ gốc; **một phần** là mới có một tập chức năng/cấu trúc; **đóng** là trả lời từ chối rõ ràng; **dữ liệu khung** là truy vấn trả dữ liệu cố định/rỗng; **chưa hỗ trợ** là đi tới `ws.rs:2318`. Kiểm tra phiên/tài khoản/bản đồ được thực hiện trước khi chuyển tới các mô-đun nghiệp vụ tại `ws.rs:1045–1083`.

| Tính năng/nơi gọi native tiêu biểu | Lệnh | Đường xử lý/trạng thái Rust |
|---|---|---|
| Thế giới/di chuyển/mục tiêu/tự động | `pos,target,auto,autoCfg,meditate,cast,portal,teleport,lineList,lineGo` | `ws.rs:1115–1275,1521–1724`; **có lõi/một phần**, còn giới hạn chiến đấu nêu trên |
| Nhiệm vụ/NPC/xuất thân | `originPick,talk,questAccept,questTurnIn,questAbandon` | `ws.rs:1277–1518`; **có lõi**, kiểm thử thưởng/điều kiện đã đạt |
| Cửa sổ tu luyện native | `breakthrough` | `cultivation.rs:50–149`; **có lõi**, đã kiểm tra tầng/tu vi/nguyên liệu |
| Cửa sổ tu luyện native | 54 lệnh tại `cultivation.rs:154–162` | **đóng**; H5-B01 |
| Túi/trang bị | `equip,unequip,sortBag,attr,learn,hotbar` | `ws.rs:1726–1816,1908–2045`; **có lõi**, chưa khẳng định khớp đầy đủ cách tính chỉ số |
| Dùng vật phẩm/native `itemsAndEquipmentCatalog.js:823–824` | `useItem` | `ws.rs:1819–1904`; **một phần**, chỉ vật phẩm hồi HP/MP theo phần trăm; vật phẩm native tạo hiệu ứng/tẩy điểm/đổi giới tính/kho báu bị từ chối. Nhánh này không kiểm tra `reqLevel` (danh mục yêu cầu cấp9 cho `daiHoanDan/ichLinhDan`) |
| Bán đồ NPC/túi | `sell,sellMany,destroy,lock` | `inventory_smith.rs:115–150`; **có lõi**, kiểm tra sở hữu/số lượng, còn sai công thức giá H5-B06 |
| Rèn đồ/kho/hộp | 31 lệnh tại `inventory_smith.rs:154–159` | **đóng**; H5-B01 |
| `NpcDialogAndSmithWindow.js:1573`; cửa sổ Trân Bảo Các | `buy`; `shopBuy` | NPC `buy`: **có lõi**, kiểm tra khoảng cách người bán/danh mục/số dư `ws.rs:2054–2080`; `shopBuy`: **đóng** tại `:2050–2052` |
| Ngoại trang/hiển thị linh thú | `title,avatar,cos,swordSkin,ride,petOut` | `companion_home.rs:56–137`; **một phần**, chọn hiển thị có kiểm tra sở hữu; chưa triển khai phát triển/chiến đấu linh thú |
| `CompanionPetWindow.js:684,918–1140,1329` | `petName,petGuard,petLearn,petForget,petRelease,petEvolve,petInherit,petStar,petGift` | **chưa hỗ trợ**; không có nhánh xử lý nghiệp vụ, về nhánh mặc định `ws.rs:2318` |
| `HomesteadCaveWindow.js:319,445–447,720,862,926,997,1032,1077,1206` | nâng cấp/luyện đan/nhận/đổi chủ đề/chế tạo/mở rộng/đơn hàng/thăm/quyền truy cập/xóa sổ Gia Viên | **chưa hỗ trợ**; `gvOpen/gvHome` **sai giao thức** H5-B02; `gvFriends/gvTop` trả dữ liệu khung rỗng `companion_home.rs:48–54` |
| `MarketAuctionWindow.js:119,142,254` | `marketSearch,marketMine`; `marketBuy,marketCancel` | Truy vấn **dữ liệu khung/sai giao thức** `social_economy.rs:17–27`; giao dịch **chưa hỗ trợ** |
| `MailboxWindow.js:46–62,240` | `mailList,mailClaim,mailClaimAll,mailDelete` | **một phần/sai giao thức** `ws.rs:2085–2140`; H5-B03 |
| Thao tác giftcode native trong `shared/tabs.v2.js` | `giftcode` | **có lõi** `ws.rs:2143–2213`; kiểm thử nhận một lần được tuần tự hóa đã đạt. Không phân loại giftcode là chưa hỗ trợ |
| Giao diện bạn bè/xã hội | `friendList,bountyList,mentorBoard,partnerInfo,lfgList` | **Dữ liệu khung** cố định rỗng/null `social_economy.rs:30–34`; thay đổi quan hệ/đạo lữ **chưa hỗ trợ** |
| `PlayerTradeWindow.js:128,174,216,279–280` | `tradeTake,tradePut,tradeLt,tradeLock,tradeConfirm` | **chưa hỗ trợ** |
| Cửa sổ bang hội/sự kiện native | `guildCreate,guildApply,guildTaskClaim,guildBoss,guildDonate,guildBuy,guildInvite,contestJoin,daoHoaJoin,siegeJoin,tongVanOpen,auctionBid` | **chưa hỗ trợ**; không có nhánh trong mô-đun được ủy quyền hoặc phần điều phối còn lại |
| Giao diện đấu trường/bí cảnh/tinh vực/thi đấu | `arenaInfo,vaultInfo,tinhVucInfo,hoangLangInfo,thiDauInfo,tongVanList,shopInfo` | **dữ liệu khung đóng** `social_economy.rs:35–47`; `arenaFight,vaultEnter,vaultSweep,tinhVucSign,thiDauJoin,hoangLangJoin` **chưa hỗ trợ** |
| Truy vấn khả năng khi khởi động | `ltExchangeInfo,soulInfo` | Trả rõ `enabled:false` tại `ws.rs:1092–1113`; **đóng**, không phải xác nhận giả rằng đã bật |
| Chat/hồ sơ/xếp hạng | `chat,pkMode,walletGet,bossList,rank,inspect` | `ws.rs:2215–2315`; **có lõi/một phần**; xếp hạng H5-B07; pkMode nhận chuỗi bất kỳ và chưa phải triển khai PvP |
| `ui/claim.js:12,23`; cửa sổ hoạt động vận hành/quay thưởng | `claim,claimAll,wheelSpin` và các lệnh hoạt động vận hành khác | **chưa hỗ trợ** trừ lệnh có nhánh triển khai rõ ở bộ điều phối đã liệt kê; có giao diện/danh mục chưa chứng minh máy chủ hỗ trợ |

Danh sách lệnh đang đóng được dẫn tới đầy đủ phần mã nguồn tương ứng, không suy ra bí danh chưa hỗ trợ từ các tệp dịch vụ React có tên tương tự. Lệnh chưa xử lý nhận thông báo lỗi; không âm thầm tạo phần thưởng.

## Kiểm thử và các phép thăm dò tái hiện tối thiểu

Đã chạy trong đợt kiểm toán: `cargo test --all-targets` tại `thiendaoh5` ngày 2026-11-27: **33 đạt, 0 lỗi**, cộng `sync_assets`0 kiểm thử. Có sẵn5 cảnh báo biên dịch liên quan biến/trường không dùng. Bộ khởi tạo kiểm thử tại `src/state.rs:190–204` chép danh mục chỉ đọc vào thư mục tạm mới; không nạp tài khoản thật/bản lưu runtime. Phạm vi đã kiểm tra gồm cô lập xác thực/phiên, thẩm quyền mua/bán/nhiệm vụ/sở hữu kỹ năng, từ chối các bộ khung chưa đủ luật, lưu đồng thời và vào phòng qua WebSocket thật. Bộ kiểm thử chưa xác minh mọi cấu trúc phản hồi native, mọi cơ chế kỹ năng hay mức tương thích chức năng đầy đủ.

Tệp kết quả tích hợp đã được cung cấp và đọc: `../artifacts/parity/local-feature-probes.json`, `completed:true`, `generatedAt:2026-11-27T01:49:17.857Z`. Chín quan sát H5 dùng tài khoản tạm cục bộ và danh mục được sao chép; tệp cũng ghi SHA256 truy xuất nguồn gốc của binary/danh mục trong bộ dữ liệu tạm. Kết quả xác nhận:

| Loại yêu cầu/dữ liệu | Kết quả cục bộ quan sát được |
|---|---|
| `cpLearn {id:"audit_nonexistent_skill"}` | thông báo lỗi đóng tính năng do chưa đủ luật xử lý |
| `shopBuy {id:"audit_nonexistent_item"}` | thông báo rõ “Trân Bảo Các chưa mở.” |
| `marketBuy {id:"audit_nonexistent_listing"}` | thông báo lệnh chưa được hỗ trợ |
| `gvHome {}` | sự kiện `gv` với dữ liệu nhà dự phòng thiếu lớp bao ngoài |
| `mailList {}` | sự kiện `mail`, mảng trực tiếp không rỗng chứa thư chào mừng `tuTamAn:first`, thiếu lớp bao `list/unread` |
| `marketSearch {q:"audit_no_match",page:99}` | sự kiện `market`, `mine:[]`, `open:false`, không có phân trang |
| `vaultInfo {}` | danh sách rỗng và `open:false` |
| `ltExchangeInfo {}` | `enabled:false` |
| `soulInfo {}` | `enabled:false`, danh sách markers rỗng |

Các phép thăm dò này là ví dụ, chưa phải ma trận kiểm thử mọi lệnh hay quan sát chơi trên máy chủ từ xa. Những kiểm tra cô lập nên bổ sung gồm tải hộp thư bằng trình duyệt với phản hồi đã ghi; đối chiếu số tiền bán trang bị q0/q5 với giá xem trước; xếp hạng ba nhân vật được kiểm soát; dùng kỹ năng hồi máu/tâm bản thân/đánh nhiều lần với vị trí quái cố định; đổi tên lặp lại khi có sẵn metadata đổi tên; và lưu vào đích tạm không ghi được. Các kiểm tra xuyên suốt bổ sung đó **chưa được chạy** trong đợt này; không được trình bày phát hiện tĩnh ở trên như kết quả chạy thực tế của chúng.

## Thứ tự ưu tiên hoàn thiện

1. Sửa tên sự kiện/cấu trúc bao và thêm kiểm thử hợp đồng cho garden/mail/market/rank trước khi coi giao diện hiện tại đã hoạt động.
2. Xác định các hệ đang đóng sẽ thuộc bản chơi tiếp theo; triển khai điều kiện/chi phí/thưởng/lưu dữ liệu có thẩm quyền cho từng hệ rồi mới mở cổng giao diện. Không thay từ chối rõ ràng bằng xác nhận thành công giả.
3. Tạo đường thực thi có thẩm quyền riêng cho kỹ năng tâm bản thân/hồi máu/hiệu ứng/đánh nhiều lần/vùng tồn tại/PvP theo các trường đã mô tả trong danh mục; kiểm thử cơ chế, không chỉ quyền sử dụng/hồi chiêu.
4. Thống nhất quy tắc giá bán/đổi tên giữa hiển thị và backend, triển khai hoặc đóng rõ đăng ký push, và truyền lỗi lưu bền vững theo chính sách giao dịch được xác định.

Không thực hiện thay đổi triển khai nào trong nhiệm vụ kiểm toán chỉ đọc này.
