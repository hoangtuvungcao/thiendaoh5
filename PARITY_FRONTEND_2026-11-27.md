# Đối chiếu frontend H5 local với public — 27/11/2026

## Kết luận có thể chứng minh

Frontend local giữ phần lớn giao diện và dữ liệu tĩnh của client public hiện tại. Luồng vào game chính dùng **client 154**, khớp `/api/client-version` public; không có cơ sở gọi đây là client 149 hay 155 chỉ vì trong cây mã còn nhiều phiên bản. Danh sách 75 bộ nạp HUD/cửa sổ trùng public, và các giá trị hằng ở cả 75 module đầu vào này cũng khớp sau khi bỏ khác biệt đóng gói. Bốn catalog bản đồ/quái/nhiệm vụ hiện hành và bản cập nhật tháng 11 khớp giá trị hằng. Sau đợt audit ban đầu, đã sửa lỗi ping tổng hợp, khóa các hợp đồng mail/Gia Viên/chợ/xếp hạng bằng test frontend, và cập nhật một số handler Rust theo các hợp đồng này; xem báo cáo backend để biết phần gameplay còn thiếu.

Điều đó **chưa chứng minh gameplay tương đương**. Local thay thư viện Colyseus public bằng adapter JSON riêng, nên wire protocol, schema patch và một số ngữ nghĩa lifecycle vẫn khác. Lỗi ping giả đã được sửa và có test server im lặng, pong trễ, abnormal close. Các handler backend đã được chỉnh cho mail, Gia Viên, chợ và bảng hạng, nhưng chỉ một phần hạng được hỗ trợ và nhiều giao dịch/gameplay chưa hoàn chỉnh; xem `PARITY_BACKEND_2026-11-27.md`.

Đợt so sánh public ban đầu là **đọc và báo cáo**. Các sửa local sau đó giới hạn trong adapter, test, giftcode helper và backend Rust; không đăng nhập/tạo tài khoản public, không thanh toán và không ghi trạng thái từ xa.

## Nguồn và phạm vi

- Thời gian hiện tại của môi trường: 27/11/2026, Asia/Ho_Chi_Minh. Snapshot công khai chuẩn bắt đầu **2026-11-27T01:43:26.798Z** (08:43:26 giờ Việt Nam).
- Snapshot do công cụ đọc công khai trong workspace tạo: `../artifacts/parity/public/thiendaoh5/manifest.json`. Manifest ghi URL gốc/cuối, HTTP status, loại nội dung, số byte, SHA-256 và tên file đã lưu.
- Snapshot cuối đợt có **829 tài nguyên, 72.408.143 byte**: 822 HTTP 200 và 7 HTTP 404. Bao gồm import tĩnh, `import()` dùng chuỗi/template literal không có biểu thức và danh sách phụ thuộc Vite. Không coi đây là mọi URL có thể sinh ra khi chơi.
- Trang `https://thiendaoh5.fun/` trả HTTP 200, 18.899 byte, tiêu đề “Thiên Kiếp Lục — Thế giới tu tiên”; SHA-256 `243f8c55e8dcce5912a8c975bbb74be8ad61c1aafe0169d980499fa3d53fe1bd`.
- `/api/client-version` trả `client:154`, revision `f90e571928f70909eedc9d211fa5b2cb43fae4c0081deb30d731c9537dcfbc0e`. File snapshot: `045b5662d880f85b.json`.
- Thêm GET công khai không xác thực lúc khoảng 01:35–01:43Z để xác nhận bootstrap, server list và lịch sự kiện. Không kiểm chứng tính năng public cần tài khoản/nhân vật hoặc kết quả giao dịch thật.

Các đường dẫn `web/...` bên dưới tính từ thư mục `thiendaoh5/`; đường dẫn snapshot tính từ thư mục workspace `game2/`.

Chứng cứ máy đọc được đã lưu riêng:

- `../artifacts/parity/thiendaoh5-frontend-comparison.json`: đủ 75 cặp đường dẫn public/local, hash source, số lượng/hash luồng literal, bốn cặp catalog, quy tắc chuẩn hóa và giới hạn phép so sánh.
- `../artifacts/parity/thiendaoh5-transport-probe.json`: bước thử adapter, hash source được thử, số pong phía server/client, ping, event đóng socket và packet đã gửi; ghi rõ không chạy vòng rejoin ngoài `net.js`.

## Luồng chạy thật và các module cũ

### Public

1. HTML nạp `/local/bootstrap.js?v=<revision>`.
2. Bootstrap GET `/api/client-version`, chọn `bootstrap-latest.js` khi `client===154`; nhánh khác chọn `bootstrap-v149.js`.
3. Latest nạp `nov22-content.js`, `test-calendar.js`, PWA, rồi `/assets/main-C6xetgb-.js`.
4. Main gọi `/assets/boot-Djs2TwiP.js`; boot dùng wrapper `/assets/net-CHUdFVDj.js` → `/assets/net-DX_zDr3B.js`.
5. Network chính gọi `joinOrCreate("map", {...,v:154,...})`.

Snapshot chủ chốt: bootstrap `23d8ececfd5405e8.js`; latest `165c4653dc301061.js`; main `a1f06e24913ab4bb.js`; boot `e4431bb500a9c1e8.js`; network wrapper `62ca66c0a8d75180.js`; network chính `dc58471d351023e6.js`.

### Local

1. `web/src/main.jsx:155–159` nạp plugin thanh toán/cập nhật, trực tiếp `bootstrapLatest.js`, rồi mount lớp React bổ sung.
2. `web/src/game/plugins/bootstrapLatest.js:2–10` giữ content patch, test calendar, PWA và main; thêm `devSdk.js`.
3. `web/src/game/core/worldEntryBoot.js:34` nạp `network/net.v3.js`.
4. `web/src/game/network/net.v3.js:2–3` trỏ `net.js`; `net.js:2748` gửi **v:154**.

`network/net.v4.js:2` trỏ `net.v5.js` gửi 149, nhưng **không phải network của luồng vào game chính**. `plugins/wsPing.js:2` có default import nhánh cũ này, song `windows/Minimap.js:2,108–111` chủ động truyền connection từ `net.js`; public Minimap cũng truyền đúng connection chính. Vì vậy không gán mặc định legacy của plugin thành lỗi HUD đang dùng sai phiên bản.

Local không chạy bộ chọn build 154/149 ở startup; nó là một build latest cố định. Đây là khác biệt cơ chế triển khai, chưa phải bằng chứng tính năng đang hỏng. Revision local trong HTML cũng khác public; revision khác không tự chứng minh catalog hoặc tính năng khác.

## So sánh nội dung tĩnh

Đã phân tích AST bằng `@babel/parser`/`@babel/traverse` hiện có trong `web/node_modules`; đọc chuỗi giá trị literal theo thứ tự duyệt. Chuẩn hóa `!0/!1` thành boolean, kiểu viết số, string/template literal; bỏ import paths, đường dẫn module và khai báo/lời gọi `__vite__mapDeps`. Không bỏ ID vật phẩm, số HP, giá, phần thưởng, văn bản hay tên lệnh. Đây là phép so sánh **giá trị hằng**, không phải chứng minh toàn bộ AST, thuật toán hoặc hiệu ứng runtime giống nhau.

| Public → snapshot | Local | Số literal chuẩn hóa | Kết quả |
| --- | --- | ---: | --- |
| `maps-DGWcegGg.js` → `85576d8caf160601.js` | `web/src/game/data/maps.js` | 62.305 | Khớp toàn bộ luồng literal |
| `maps-D5W-OxRt.js` → `8cc67ab3c35bdc91.js` | `web/src/game/data/worldMapsAndMonstersCatalog.js` | 62.530 | Khớp toàn bộ luồng literal |
| `tinhVuc-BeEa7mzU.js` → `361e614ccb08d4a4.js` | `web/src/game/data/tinhVuc.js` | 9.366 | Khớp toàn bộ luồng literal |
| `tinhVuc-D5X0-aXw.js` → `44f84a59efefff8d.js` | `web/src/game/data/tinhVuc.v2.js` | 9.387 | Khớp toàn bộ luồng literal |
| `api-DVCXKonM.js` → `50a872fbec76f42f.js` | `web/src/game/network/api.js` | 93 | Khớp endpoints/giá trị hằng |
| 75 module lấy từ 75 loader public/local | 38 HUD + 37 window entry module | 101.233 | 75/75 khớp; không thiếu module snapshot |

SHA-256 của luồng literal (JSON `[typeof value,value]`) cho bốn catalog lần lượt:

```text
maps current: 3d319d7ec8adbc62413caa70f3117e7c01a8d073c64fe968f7e3bd0331318c4c
maps updated: d41550856e401d443babd2edf049c530cc2b77161dd3fd82339ed06d400bafa1
quests current: ef01cf775e54014585c87bfa612e6c155bd840d139086adc7d1731dad2d7ed76
quests updated: ffe8d42269362d275c15c496daa1d495f8ae4040a7c1222525ba8dc8c2f88e66
```

Danh sách loader được lấy trực tiếp từ public `game.svelte-TSc2GTpK.js` (snapshot `9c343a595ef266d5.js`, SHA-256 `b318893a73b91511812c3125b293d90bb8e12ff28100bbe352aa8caca94dec37`) và local `web/src/game/core/gameWorldController.js:3589,3745`. Có đúng 75 key cùng thứ tự: 38 HUD, 37 cửa sổ. SHA-256 của mảng JSON `{key,literals}` sau khi so sánh 75 cặp là `c09d322f82490581d0d743c8ae495a1c695879e4e68c17132c19dc5cd492bde9`.

`nov22Content.js:7–16` và public `/local/nov22-content.js` cùng cập nhật HP quái, thay bốn nhiệm vụ `c1_hocVo`, `c1_thuYeu`, `c1_yeuHo`, `c1_binhCanh`, đồng bộ lịch mở map. `testCalendar.js` giữ cơ chế GET `/api/test-calendar`, refresh 15 giây khi đang hiển thị/focus và patch lịch/phần thưởng. Public GET đã thấy `realmOpening.full=false`, không có reward override, lịch luyện khí 27–29/11/2026. Chỉ mô tả kết quả snapshot, không mặc định cấu hình sự kiện local cũng bằng public.

## Phát hiện và khác biệt

### F01 — Ping HUD và chẩn đoán từng đo thời gian local, không phải mạng (P1, đã sửa)

- Bản audit ban đầu phát hiện `web/src/game/network/colyseus.js` tự tạo `pong` và đo timer local. Đã bỏ nhánh tổng hợp; `Room.ping(callback)` hiện gửi ping có tag/sequence, chỉ callback khi nhận pong tương ứng, và bỏ pending sau 3 giây.
- `web/src/game/plugins/wsPing.js:39–51,72` tính số ms HUD từ chính `pong` này. `Minimap.js:108–111` dùng active `net.js`, nên hiện tượng có thể tác động HUD chính; không chỉ là code chết.
- `web/src/game/network/connDiag.js:126` và các biến thể gọi `room.ping` để ghi chẩn đoán, nên dữ liệu chẩn đoán cũng không đại diện RTT.

Đã thêm `web/tests/network-adapter.test.mjs`: pong trễ đo thời gian sau phản hồi; ping không callback khi server im lặng; pong sau hạn 3 giây không hồi sinh ping; abnormal close gọi `onDrop` rồi `onLeave` một lần; leave chủ động không phát `onDrop`. `npm run test:network` đạt 4/4. Probe cập nhật: `../artifacts/parity/thiendaoh5-transport-probe.json`. Không kết nối server public.

### F02 — Adapter JSON riêng chưa có wire/protocol parity với Colyseus public (khoảng trống kiến trúc)

- Public `colyseus-BxbXZ722.js` (snapshot `33f88133945c59a7.js`, 162.892 byte) có protocol `JOIN_ROOM=10`, `ROOM_STATE=14`, `ROOM_STATE_PATCH=15`, `PING=18` cùng codec/schema và cơ chế tái kết nối của thư viện.
- Local `network/colyseus.js:363–378` mở trực tiếp `/ws/map`, gửi JSON `{_op:"join",room,options}`, chỉ parse JSON; `:383–422` xử lý các packet `_op:welcome/state/patch/msg/error`. Đây là giao thức của server Rust local, không phải cùng protocol chỉ nhờ tên lớp/thuộc tính giống Colyseus.
- `onDrop`/`onReconnect` API vẫn không tự retry trong adapter; abnormal close hiện phát `onDrop` rồi `onLeave`, để vòng rejoin ở `net.js` xử lý. `reconnection.maxRetries` không được adapter thực thi.
- Tuy nhiên `network/net.js:3031–3052` **có vòng rejoin bên ngoài**: chờ `/readyz`, kiểm tra cập nhật rồi gọi vào world lại với resume ID. Không kết luận “local hoàn toàn không tự nối lại”. Khoảng trống là cơ chế reconnect trong room, schema patches, event lifecycle và semantics resume chưa tương đương.

Test abnormal close cho kết quả `onDrop=1`, `onLeave=1`; không tự mở socket thứ hai trong adapter. Bản local có thể hoạt động với backend JSON của nó; không thể dùng bundle UI giống public làm bằng chứng server đã có cùng simulation/authoritative rules, hoặc đổi endpoint sang public là tương thích.

### F03 — Hợp đồng phản hồi Gia Viên đã được sửa; gameplay vẫn chưa đầy đủ (P1)

`windows/HomesteadCaveWindow.js:932,954,1032` gửi các lệnh thật `gvHome`, `gvOpen`, `gvVisit`. Active handler trong `network/net.js:2967` nghe **`garden`** và gọi `Lc`; `Lc` tại `:128–132` đọc `name`, `aid`, `g.decor` và các trường liên quan.

Backend `src/systems/companion_home.rs:35–95` hiện trả `garden` với envelope `{name,aid,g}` và chuẩn hóa các trường collection/lv mà client dùng, giữ lại dữ liệu đã lưu. Hợp đồng event/envelope đã khớp; đây chưa phải bằng chứng các thao tác trồng, chăm, thu hoạch, chế tạo hay lưu bền đều có gameplay server hoàn chỉnh.

### F04 — Lớp API React bổ sung lệch lệnh native ở nhiều thao tác (P2, rủi ro API được công bố)

`web/src/main.jsx:125–142` công bố helpers qua `window.TKL_REACT.services`; `services/socketService.js:8–12` chuyển nguyên tên lệnh/payload vào active sender. Một số ví dụ:

| Helper React local | Lệnh mà UI native thật sử dụng |
| --- | --- |
| `inventoryService.js:31,35`: `bankIn`, `bankOut` | `data/itemsAndEquipmentCatalog.js:787`: `bankPut`, `bankTake` |
| `inventoryService.js:61`: `inheritGear` | `windows/NpcDialogAndSmithWindow.js:366`: `inherit` với `npc,from,to` |
| `inventoryService.js:65,73`: `gemIn`, `gemOut` | `NpcDialogAndSmithWindow.js:468,521`: `gemTake`, `gemSet` với `npc,uid,at,gem` |
| `socketService.js:32`: `switchLine` | `windows/Minimap.js:101`: `lineGo` |

Helpers không phải các cửa sổ Phaser chính, nên đây **không phải** bằng chứng các nút native này sai. Backend có thể có alias cho một số helper; cần contract tests từng helper trước khi gọi API bổ sung là đã chuẩn hóa đầy đủ. Không sửa lệnh native theo tên helper.

### F05 — Danh mục giftcode hardcode đã được gỡ (P2, đã sửa)

`web/src/game/shared/tabs.v2.js` không còn quảng bá danh sách mã/phần thưởng hardcode; nội dung hiện chỉ hướng dẫn dùng mã do máy chủ cung cấp. Đây là helper ngoài entry-module parity, nên cần giữ riêng trong ghi chú audit.

Luồng nhận mã thật vẫn gửi `giftcode` và chờ kết quả server.

### F06 — Nút Discord mở Zalo ở cả public và local (P2, lỗi kế thừa)

`web/src/game/hud/MainActionMenuBarHud.js:22,81` gắn nút Discord vào export `t` của `core/community.js`. File `community.js:3–6` đặt cả hai URL cùng `https://zalo.me/g/lwriby190`. Public `community-CNWcq2qU.js` (snapshot `c8b5ec92076891ad.js`) có chính hai URL này; public MenuBar cũng gắn giống local. Vì vậy đây là vấn đề nhãn/đích chung của cả hai bản, không phải regression riêng local. Cần URL cộng đồng chính thức trước khi sửa đích.

### F07 — Thanh toán chưa cấu hình được chặn có chủ ý (khác biệt an toàn)

Local `plugins/sepayCheckout.js:8–11` thêm xử lý `enabled===false`, tắt `__tklSepayReady` và hiện lỗi cấu hình. Public `/local/sepay-checkout.js` không có nhánh này; cả hai vẫn kiểm tra method `sepay|xu` và chuyển checkout tương ứng. Không ghi việc tắt thanh toán khi chưa có cấu hình là thiếu gameplay, và không yêu cầu bật thanh toán để đạt parity. Chưa thực hiện giao dịch, webhook hay nạp tiền trong audit.

## Ma trận tính năng: đã có frontend không có nghĩa backend đã đủ

Các nhóm dưới đây đều có loader hiện hành; lệnh lấy từ import active `net.js`, không lấy tên từ helpers React.

| Nhóm | Bằng chứng nút/lệnh native (ví dụ) | Điều đã kiểm chứng trong audit frontend |
| --- | --- | --- |
| Vào game, bản đồ, đổi kênh | `worldEntryBoot.js:34–40`; `Minimap.js:94–101`: `lineList`,`lineGo` | Client154 và wiring khớp public; transport local khác |
| Túi/kho/rèn | `InventoryBagWindow.js:37,310–339`: `sellMany`,`walletGet`,`sortBag`,`claimOverflow`; `NpcDialogAndSmithWindow.js:366,468,521,996`: `inherit`,`gemTake`,`gemSet`,`smithCraft` | Có thao tác thật; cần đối chiếu giá, điều kiện, material debit và persistence backend |
| Tu luyện/kỹ năng | `CultivationSystemsWindow.js:251–267,2802,3076`: `cpUp`,`cpLearn`,`cpEquip`,`cpSalvage`,`breakthrough`,`rootRefine`; `MartialSkillsWindow.js:1196,1303`: `tpApply`,`tpReset` | Entry literals khớp; không xác minh mọi nhánh progression qua tài khoản public |
| Đồng hành/linh thú | `CompanionPetWindow.js:642,684,932,1060,1101`: `petOut`,`petName`,`petLearn`,`petEvolve`,`petInherit` | Có UI/lệnh; danh sách/validation/reward server phải được chứng minh riêng |
| Gia Viên | `HomesteadCaveWindow.js:319,445,447,862,954`: `gvUp`,`gvBrew`,`gvTake`,`gvCraft`,`gvOpen` | Envelope `garden`/`{name,aid,g}` đã khớp; mutations và persistence vẫn cần gameplay verification |
| Tông môn/sự kiện | `SectGuildWindow.js:543–545,740,932`: `guildList`,`guildCreate`,`guildApply`,`guildBoss`; `StarRealmWarWindow.js:245,250,875`: `tinhVucInfo`,`tinhVucSign`,`tinhVucPick` | Loader/catalog/UI có; không coi empty reply hoặc có tên handler là event hoàn chỉnh |
| Chợ/giao dịch | `MarketAuctionWindow.js:119,142,254`: `marketCancel`,`marketMine`,`marketBuy`; `PlayerTradeWindow.js:174,216,279–280`: `tradePut`,`tradeLt`,`tradeLock`,`tradeConfirm` | `market` reply giờ có cờ `mine` boolean và đúng phân trang/lọc; mutations/sale atomicity cần đối chiếu backend report |
| Phúc lợi/quà/sự kiện đặc biệt | `shared/tabs.v2.js`: `giftcode`,`recallClaim`,`wheelSpin`; `SpecialEventsWindow.js:255,305,729`: `shopBuy`,`exchange`,`eventRank` | Có lệnh thật và danh mục; một phần local hardcode; chưa kiểm chứng thưởng public có tài khoản |
| Nạp/VIP | `TopupAndVipWindow.js:510–512`; `sepayCheckout.js` | Có checkout wiring; bị chặn khi operator chưa cấu hình là đúng hành vi local |

Visibility không đồng nghĩa thiếu module: `network/net.js:244–250` chặn phần lớn cửa sổ khi liên server, giữ `map/settings/bosses/inspect/rank`, rồi áp dụng cấp/nhiệm vụ và điều kiện `soDuyen`/Gamota. `soDuyen` và Gamota có HUD riêng; không kết luận thiếu chỉ vì không nằm trong 37 window keys.

## Assets, build và phạm vi 404

`web/vite.config.mjs:8–10` xác định `web/assets/` khoảng 4,8 GB không copy vào dist mà server Rust phục vụ riêng; build tạo JS/CSS ở `/app/...` với tên dễ đọc. Public dùng `/assets/<hashed>.js`. Đây là khác biệt bố trí build, không tự chứng minh thiếu tài nguyên. `web/package.json` Electron đóng gói `dist/**/*` và loại `dist/assets/**`; không coi package này là bản offline chứa mọi ảnh/âm thanh.

Đợt này chưa tải và đối chiếu hash toàn bộ binary atlas/ảnh/âm thanh. Không khẳng định “assets khớp 100%”, không coi module artIndex tồn tại là mọi file art đều tồn tại. Các sửa resolver/screen-art của đợt trước được ghi trong `AUDIT_2026-11-27.md`, không sửa lại trong audit này.

Snapshot public có bảy reference HTTP404 dưới `/assets/kd-ui-20261124/`: `screenArt-Ctl40p94.js`, `loginCast-BXHw200p.js`, `colyseus-BxbXZ722.js`, `screenView-81oQ8qPM.js`, `warmArt-B1qN4udt.js`, `gamota.svelte--AX2EDOc.js`, `gamota-C6pfoYRq.js`. Manifest giữ từng URL và response. Đây là các **reference tìm được trong graph**; chưa có runtime trace chứng minh current screen chạm cả bảy đường dẫn. Không gán chúng thành bảy màn hình local đang hỏng.

## Xác minh sau các sửa frontend

- `npm run test:network`: 4/4; có ping match, server im lặng, pong trễ sau timeout, abnormal close và leave chủ động.
- `npm run test:contracts`: 4/4; khóa envelope mail, garden, market và rank; trường market `mine` chỉ nhận boolean `true` để chọn danh sách của mình.
- `npm run test:security`: 7/7; `npm run test:assets`: 4/4.
- `npm run build`: thành công. Vite còn cảnh báo `net.v4.js` vừa import động vừa import tĩnh qua plugin ping; chưa đổi vì nhánh đó không thuộc active flow được audit.
- Browser smoke trên preview local: document `complete`, 1 canvas, không JS exception/console error/resource-load error. API trả 500 vì dev proxy đang nhắm `127.0.0.1:3000` và backend không chạy trong smoke; đây không phải round-trip backend thành công. Không gửi thông tin đăng nhập.
- Transport evidence sau sửa: `../artifacts/parity/thiendaoh5-transport-probe.json`; không kết nối public.

## Thứ tự hoàn thiện đề nghị sau audit

1. Sửa measurement adapter: bỏ synthetic pong/RTT, thêm bài thử silent server và delayed pong.
2. Khóa hợp đồng native UI ↔ backend theo event name/envelope, trước hết `garden`; kiểm tra giá/chi phí/reward/persistence theo backend report.
3. Kiểm chứng các nhóm có nhiều lệnh UI bằng round trip state thực, thay vì đếm file/handler; tách trạng thái implemented/partial/unsupported rõ ràng.
4. Đồng bộ hoặc đánh dấu helpers React và giftcode catalog local theo nguồn server hiện hành.
5. Kiểm thử asset requests thực ở màn hình được mở và các gói cài có backend; chỉ xử lý các 404 có đường chạy chứng minh.

Không đưa việc đổi toàn bộ assets/gameplay, bật thanh toán hay thay protocol server vào một sửa nhỏ. Cần giữ các tùy biến local được yêu cầu và bổ sung bằng chứng cho từng hệ thống trước khi công bố parity toàn bộ.
