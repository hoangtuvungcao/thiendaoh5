# Xác minh Thiên Kiếp Lục H5 — 2026-11-29

[Kiểm toán cuối trên đúng source/release](capacity-evidence/2026-11-29/game2-final-current15-audit-20261129.json) xác nhận các nhóm fingerprint nguồn/frontend/tooling, checksum và các bản sao bằng chứng, kiểm tra riêng tư và cả hai lượt tải `current15` đều đạt. [Chỉ mục checksum kiểm toán](capacity-evidence/2026-11-29/SHA256SUMS.final-current15-audit) giữ SHA256 của báo cáo; phạm vi kết luận vẫn theo từng gate bên dưới.

Báo cáo ghi lại các lượt kiểm thử đã hoàn tất trong vòng sửa lỗi ngày 29/11/2026. Mỗi kết quả chỉ áp dụng cho source, Cargo, SQL và binary của snapshot được ghi rõ; các mục lịch sử không xác nhận mã hiện tại sau khi có thay đổi. Không cộng những snapshot khác nhau thành một tổng mới và không coi kiểm thử là cam kết phần mềm không còn lỗi.

[Ma trận đối chiếu gameplay](../../artifacts/verification/gameplay-logic-2026-11-29/COMPLETION_COVERAGE.md) ghi nguồn và hồi quy theo bảy nhóm chức năng. Tinh Vực có `on:false` trong `web/src/game/data/tinhVuc.js` và giao diện ẩn lối vào; handler legacy không đáp ứng hợp đồng native `vucs/seats/open/me/rows`, vì vậy báo cáo không chứng nhận tính năng này đã hoàn thiện. `crossHome` còn phụ thuộc federation bên ngoài.

## Backend `current11` và kiểm thử tích hợp ngày 29/11/2026

Lượt Rust `current11` chạy lúc **04:04:33–04:05:47 ngày 29/11/2026** (Asia/Ho_Chi_Minh): **1.081/1.081 đạt**, 0 thất bại, 72,69 giây chạy test. Toàn bộ 168 đầu vào Rust/Cargo/SQL không đổi trước/sau; canonical SHA256 là `bda085751e81a5ee203d23765e87bed1b3d2e078db3ff1f1fb214221189951fe`. Xem [log, kết quả và manifest](capacity-evidence/2026-11-29/SHA256SUMS.h5-current11-tests).

PostgreSQL thật lúc **04:05:47–04:05:58** đạt **2/2**, gồm import atomic/idempotent/rollback và quyền sở hữu writer/fail-closed, trên database dùng một lần. Release build lúc **04:05:58–04:08:33** đạt exit 0 với cùng 168 đầu vào; binary SHA256 là `dbd3c0d6946752b90090d0280abd9dafb76c7cc06f99b2d8d12bc3b2f2c8177d`. Xem [bằng chứng PostgreSQL](capacity-evidence/2026-11-29/SHA256SUMS.h5-current11-postgres) và [bằng chứng release](capacity-evidence/2026-11-29/SHA256SUMS.h5-current11-release).

Đúng binary này đã vượt qua `verify-projects.mjs thiendaoh5 --browser --assets`, `verify-basic-audit.mjs thiendaoh5` và `verify-admin.mjs thiendaoh5 --browser` lúc **04:09:36–04:10:27**. Cả ba lệnh đạt exit 0; fingerprint source và binary giữ nguyên trước/sau. Các bước kiểm tra trình duyệt/tài nguyên thật, đăng nhập/nhân vật/WebSocket, tổ đội/lời mời, API và thao tác quản trị, lưu rồi khởi động lại bằng tài khoản và PostgreSQL tạm. [Log và kết quả tích hợp](capacity-evidence/2026-11-29/SHA256SUMS.h5-current11-integration) ghi từng lệnh và checksum.

Frontend được chạy riêng bằng Node.js 22.23.4 lúc **03:20:51–03:20:55 ngày 29/11/2026**: **80/80 test đạt**, 0 thất bại/bỏ qua, exit 0. Cả 863 đầu vào source/test/config/lockfile không đổi trước/sau; manifest SHA256 là `280aba42997431e612ef26d2e97dbe26f4aa4c4b3a8dab7f66b5ca5d0e24ed8f`. [Kết quả và đường dẫn log](capacity-evidence/2026-11-29/thiendaoh5-frontend-tests-current-2026-11-28T20-20-51.571Z.result.json) ghi rõ phạm vi loại trừ assets/public, dependencies và đầu ra generated/native. [Đối chiếu lúc 04:10:02](capacity-evidence/2026-11-29/thiendaoh5-frontend-current11-equivalence.json) xác nhận không đầu vào nào trong 863 tệp đó thay đổi hoặc bị xóa so với lượt test. Không cộng lượt này với các bộ test frontend lịch sử bên dưới.

[Tooling H5 sau sửa severity](capacity-evidence/2026-11-29/SHA256SUMS.h5-tooling-final-severity) chạy riêng bằng Node.js 22.23.4 lúc **05:03:51–05:03:53**, đạt **88/88**, 0 thất bại/bỏ qua. Cả 27 đầu vào script không đổi, SHA256 `047edba112c66ec73ad62131a3e9145c658cc712792efd8e6290fec40cfe1f53`; chỉ mục giữ cả lượt regression severity 32 test, không cộng lượt lồng nhau này vào 88. Bộ gồm kiểm tra harness tải đồng thời và fingerprint. [Lượt tooling 86/86 trước đó](capacity-evidence/2026-11-29/SHA256SUMS.h5-tooling-final) là lịch sử; không cộng với backend/frontend hoặc các snapshot lặp lại.

`current10` và các snapshot cũ bên dưới là bằng chứng lịch sử. [Bài tải đồng thời `current15`](capacity-dual-2026-11-29.md) đã đạt smoke 1+1/30 giây và workload 5 H5 + 10 Pixel/180 giây trên đúng hai release, provenance không đổi; kết quả này chưa chứng minh trần CCU production.

## Lượt gameplay `gameplay-current8` độc lập trên cùng source

Lượt toàn bộ ngày **29/11/2026, 04:02:43–04:04:55** (Asia/Ho_Chi_Minh) đạt **1.081/1.081 test**, 0 thất bại, 68,00 giây chạy test. Cả 168 đầu vào giữ nguyên trước/sau; canonical source SHA256 là `bda085751e81a5ee203d23765e87bed1b3d2e078db3ff1f1fb214221189951fe`. Các bài SQL tự bỏ qua khi không có URL trong lượt này được kiểm tra thật bằng lượt PostgreSQL riêng.

PostgreSQL dùng một lần đạt **2/2** cho import nguyên tử/idempotent/rollback và quyền sở hữu writer/fail-closed. Release build **04:05:35–04:08:33** đạt với cùng source; binary SHA256 là `dbd3c0d6946752b90090d0280abd9dafb76c7cc06f99b2d8d12bc3b2f2c8177d`. Đúng binary đó tiếp tục vượt qua browser/assets, basic protocol và admin/browser **04:09:42–04:10:33**, gồm đăng nhập, nhân vật, WebSocket, tổ đội, quản trị, lưu và khởi động lại. Cả source lẫn binary không đổi trước/sau chuỗi này. [Log, manifest và checksum](capacity-evidence/2026-11-29/SHA256SUMS.h5-gameplay-current8) lưu riêng từng bước.

Lượt này bao phủ thêm các nhánh giao diện/native của kho, luận bàn, Mệnh Luân, vật phẩm tiêu hao, hồi quy/lễ hội và chiến đấu linh thú. Hút máu đã dùng chung cơ sở sát thương thực giữa chủ nhân và linh thú ở PvE/PvP/đấu trường; chỉ số chủ nhân có trần 30%, các cấp linh thú giữ tỷ lệ riêng, DOT không hút máu, hồi máu khi đánh người chơi giảm một nửa. Ngân sách cơ sở 5% HP tối đa/giây được lưu qua reconnect; cửa sổ trượt 1.000 ms là chính sách local được ghi rõ tại [hợp đồng hút máu](local-shared-drain.md), không giả nhận đó là thuật toán backend public riêng.

Frontend gần nhất đạt **80/80**, production build và closure **361 file**; các gate frontend và backend có manifest riêng. Các snapshot `current10`/`current4` bên dưới là lịch sử trước lần sửa hút máu dùng chung này. Các phép thử trên không thay thế federation, dịch vụ thanh toán/email thật, phát hành native hoặc bài tải đồng thời.

## Lịch sử backend `current10` và kiểm thử tích hợp ngày 29/11/2026

Lượt Rust `current10` hoàn tất lúc **03:44:46 ngày 29/11/2026** (Asia/Ho_Chi_Minh): **1.072/1.072 đạt**, 64,81 giây chạy test. Toàn bộ 167 đầu vào Rust/Cargo/SQL không đổi trước/sau; canonical SHA256 là `44ac7e475d6a02dfa287c5581554a862a08eab8f2b4415d27cdf7daa4eec4cfc`. Xem [log và manifest](capacity-evidence/2026-11-29/SHA256SUMS.h5-current10-tests).

PostgreSQL thật tiếp theo đạt **2/2**, gồm import atomic/idempotent/rollback và quyền sở hữu writer/fail-closed, trên database dùng một lần. Release build lúc **03:44:58–03:46:35** đạt exit 0 với cùng 167 đầu vào; binary SHA256 là `354af8bf0e5220bb9fe25f290683b7c11decd152322fb04325717b1179942fa5`. Xem [bằng chứng PostgreSQL](capacity-evidence/2026-11-29/SHA256SUMS.h5-current10-postgres) và [bằng chứng release](capacity-evidence/2026-11-29/SHA256SUMS.h5-current10-release).

Đúng binary này đã vượt qua `verify-projects.mjs thiendaoh5 --browser --assets`, `verify-basic-audit.mjs thiendaoh5` và `verify-admin.mjs thiendaoh5 --browser` lúc **03:47:31–03:48:07**. Các bước bao gồm trình duyệt/tài nguyên thật, đăng nhập/nhân vật/WebSocket, tổ đội/lời mời, API và thao tác quản trị, lưu rồi khởi động lại. Fingerprint source và binary vẫn giữ nguyên; [log và kết quả tích hợp](capacity-evidence/2026-11-29/SHA256SUMS.h5-current10-integration) ghi từng lệnh/exit code. Các bước dùng tài khoản và PostgreSQL tạm.

Lượt `current9` trước đó đạt 1.071 test nhưng đầu vào thay đổi trong lúc chạy; release sau `current8` cũng bị từ chối vì nguồn đổi khi biên dịch. Các bộ [current9 không ổn định](capacity-evidence/2026-11-29/SHA256SUMS.h5-current9-unstable) và [release không ổn định](capacity-evidence/2026-11-29/SHA256SUMS.h5-current8-release-unstable) được giữ làm lịch sử, không dùng thay bản `current10`. Bài tải đồng thời với Pixel là gate riêng tại [báo cáo tải chung](capacity-dual-2026-11-29.md); không suy ra CCU an toàn từ các lượt trên.

## Lịch sử gameplay `current4` ngày 29/11/2026

Lượt lịch sử này bao phủ snapshot của Chính Tà, Hoàng Lăng/Bí Khố, BXH, PK/Hiệp Nghĩa, Lôi Kiếp/Tinh Tú và các đường sát thương Pháp Tướng. [Chỉ mục kiểm thử toàn bộ](capacity-evidence/2026-11-29/SHA256SUMS.h5-final-tests) và [chỉ mục log bổ sung](capacity-evidence/2026-11-29/SHA256SUMS.h5-gameplay-current4-extra) giữ checksum của log, manifest và dữ liệu audit trong repo; phạm vi từng gate được ghi bên dưới.

| Phạm vi | Kết quả thực tế | Bằng chứng và giới hạn |
| --- | --- | --- |
| Rust toàn bộ `current4` | `cargo test --all-targets`: 927 đạt, 0 thất bại, 47,35 giây. | [Log đầy đủ](capacity-evidence/2026-11-29/game2-h5-gameplay-current4-20261129.log). Các bài PostgreSQL tự trả về khi không có URL fixture; SQL thật được chạy riêng bên dưới. |
| Build backend `current4` | Debug build đạt trong 39,73 giây; còn 30 cảnh báo compiler. | [Log build](capacity-evidence/2026-11-29/game2-h5-gameplay-build4-20261129.log). Không phải release/native build. |
| Browser/assets `current4` | Tất cả bước integration đã chọn đạt. | [Log browser](capacity-evidence/2026-11-29/game2-h5-browser-current4-20261129.log): HTML + 42 tài nguyên local, auth/token, nhân vật/WebSocket, restart, Chrome tải game/F8 và không tạo JSON persistence. |
| Basic audit `current4` | Cả bốn kiểm tra tổ đội/lời mời/chiêu mộ/restart đạt. | [Log basic](capacity-evidence/2026-11-29/game2-h5-basic-current4-20261129.log), dùng ba tài khoản fixture mới. |
| PostgreSQL `current4` | Import atomic/idempotent đạt 1/1 trong 3,82 giây; authority đạt riêng 1/1 trong 3,97 giây. | [Log SQL thật](capacity-evidence/2026-11-29/game2-h5-postgres-current4-20261129.log), PostgreSQL 16 dùng một lần; mỗi lượt lọc 926 test khác. |
| Dữ liệu thế giới `current3` | 69 map seed, 1.227 định nghĩa quái, 59 định nghĩa boss, 2.556 vị trí đặt, 235 nhiệm vụ và 119 định nghĩa NPC; các tham chiếu được xét hợp lệ. | [JSON audit](capacity-evidence/2026-11-29/game2-h5-world-current3-20261129.json). Không phải số quái đồng thời hoặc chứng minh mọi đường nhiệm vụ/ô địa hình; map Bí Khố đăng ký runtime nằm ngoài 69 map seed. |

136 tệp Rust và sáu đầu vào Cargo/SQL/frontend/script PostgreSQL giống nhau trước/sau lượt toàn bộ; các đầu vào đó được kiểm tra lại sau build. Xem [source trước](capacity-evidence/2026-11-29/game2-h5-gameplay-current4-src-before-20261129.sha256), [source sau](capacity-evidence/2026-11-29/game2-h5-gameplay-current4-src-after-20261129.sha256), [đầu vào khác trước](capacity-evidence/2026-11-29/game2-h5-gameplay-current4-deps-before-20261129.sha256) và [sau](capacity-evidence/2026-11-29/game2-h5-gameplay-current4-deps-after-20261129.sha256).

Binary debug SHA256 `2ee989eb867caabd9ece8ae1c8cd90f5ccca87f2e49ed3ce004946bbec7cf4d4` không đổi trước/sau [browser](capacity-evidence/2026-11-29/game2-h5-browser-binaryhash-current4-20261129.log), [basic](capacity-evidence/2026-11-29/game2-h5-basic-binaryhash-current4-20261129.log) và [PostgreSQL](capacity-evidence/2026-11-29/game2-h5-postgres-binaryhash-current4-20261129.log). Các harness dùng database/tài khoản tạm, không dùng dữ liệu vận hành.

Release backend của snapshot lịch sử `current4` được build ngày 29/11/2026 lúc 02:29:43.106–02:32:18.344 (Asia/Ho_Chi_Minh), exit code 0, wall time 155,238 giây. Cả 141 đầu vào giữ nguyên trước/sau; canonical manifest SHA256 là `f5ef0b5e4dc39ebf9f59abe190ebb85d9887cd5be28468a8ced36c10345a6bde`, binary release là `65ba1cb116f6a8414cdf07cec5c5dd20e26e67e0dce824c035956624e6c41a89`. Xem [kết quả](capacity-evidence/2026-11-29/thiendaoh5-release-2026-11-28T19-29-43-106Z.result.json), [manifest trước](capacity-evidence/2026-11-29/thiendaoh5-release-2026-11-28T19-29-43-106Z.before.json), [manifest sau](capacity-evidence/2026-11-29/thiendaoh5-release-2026-11-28T19-29-43-106Z.after.json), [build log](capacity-evidence/2026-11-29/thiendaoh5-release-2026-11-28T19-29-43-106Z.build.log) và [checksum artifact](capacity-evidence/2026-11-29/SHA256SUMS.h5-final-release). Hash canonical mô tả tập đầu vào bên trong manifest, khác hash byte của chính tệp JSON.

Lượt trước đạt 925/926 nhưng fixture bảng điểm giả định đổi cảnh giới sẽ tạo phòng mới khi phòng đầu chưa đủ 40 người. Đã sửa riêng dữ liệu fixture để thật sự tạo hai phòng, giữ kiểm tra cách ly và luật production. [Log thất bại](capacity-evidence/2026-11-29/game2-h5-gameplay-current3-attempt1-20261129.log) được giữ. Lượt 927 test cuối còn bao gồm ca tung chiêu thật và liên kích ngọc vượt ngưỡng boss: pha triệu hồi chỉ được native AI xử lý và checkpoint qua restart.

Thưởng Bí Khố giữ tu vi/đá/ngọc/trang bị native; nhánh vật phẩm hoạt động không có thưởng nền chỉ xét token exchange đang mở. Test đối chiếu module client chạy 1.704 trường hợp lịch/level/RNG. Các công thức public và lựa chọn local được phân biệt tại [Chính Tà](local-war-rules.md), [Bí Khố](local-hoang-lang-secret.md) và [BXH](local-rankings.md); `xwar` chưa giả lập liên server. Các gate gameplay và release backend này không thay thế kiểm chứng tải production, tiền/email thật hoặc mọi thiết bị native.

## Các sửa lỗi đã được kiểm thử tập trung

| Phạm vi | Kết quả đã hoàn tất | Nội dung được kiểm tra |
| --- | --- | --- |
| Thú Triều | 13 test đạt | Điểm từ chiến đấu thật; điều kiện góp sát thương boss; sinh lực và biên nhận thưởng qua khởi động lại; thời gian giữ Trận Nhãn do server quan sát; phát thưởng top 3 một lần, kể cả người chơi offline; rollback khi lưu thất bại. |
| Tàng Bảo Đồ/Yêu Vương | 12 test đạt | Luồng đào bản đồ và trận Yêu Vương thật; đúng chủ sở hữu, bản đồ, line và phiên bản encounter; giữ sinh lực qua khởi động lại; đòn kết liễu không nhân đôi rương; lỗi lưu không phát gói thành công. |
| Bộ nhớ ghi âm | 7 test đạt | Xác thực upload, kích thước clip, clip mới nhất theo tài khoản, TTL, giới hạn tổng byte/số clip và phản hồi HTTP khi clip hết hạn. |
| Snapshot frontend 80 test lịch sử | 80/80 test đạt | Hợp đồng UI/server, gửi lại giao dịch, luồng mạng, Thú Triều/Tâm Ma, cấu hình mobile, tài nguyên giao diện và giữ/xóa phe cùng quân hàm trong sparse patch chiến trường. [Log và build web](capacity-evidence/2026-11-29/game2-h5-gameplay-frontend-20261129.log). Lượt 80/80 đối chiếu với `current11` được ghi riêng ở đầu báo cáo. |
| Network adapter sau sửa fixture | 5/5 test đạt riêng | Lượt Node.js 22 cuối xác minh bộ test bị ảnh hưởng bởi assertion phe `ws`; không cộng với snapshot 80 test. [Log cuối](capacity-evidence/2026-11-29/game2-h5-network-adapter-final-20261129.log). |
| Build frontend | Đạt | Vite build thành công; kiểm tra 361 tệp đầu ra, các import và tham chiếu HTML/CSS nội bộ đều phân giải được. |
| Phụ thuộc npm | 0 lỗ hổng được `npm audit` báo cáo | Đã chạy audit toàn bộ, gồm công cụ phát triển/native; `npm audit --omit=dev` cũng trả 0. Kết quả chỉ áp dụng cho lockfile và cơ sở advisory tại thời điểm kiểm tra. |

Các nhóm Rust trong bảng là các lượt chạy tập trung. Không cộng các số này để suy ra tổng test của dự án; một số bộ lọc có thể bao phủ cùng mã nguồn.

Lượt frontend 80 test và Vite production build hoàn tất lúc 01:57 ngày 29/11/2026, dùng Node.js 22.23.4. Hai manifest của 852 đầu vào client giống nhau tại lượt đó, SHA256 `b8aa4ffe420d6c4d7f3b3107157d0df5f7c55b8d8caaec24f3143ba7193dbdf9`. Sau đó chỉ fixture test network thay đổi; 851/852 đầu vào giữ nguyên, gồm toàn bộ mã client production. Closure bản build có 361 tệp và không thiếu import/tham chiếu local. [Chỉ mục checksum](capacity-evidence/2026-11-29/SHA256SUMS.h5-current-frontend) giữ log và hai manifest. [Lượt adapter 5/5 sau sửa assertion phe `ws`](capacity-evidence/2026-11-29/game2-h5-war-ws-frontend-20261129.log) được giữ làm lịch sử; lượt Node.js 22 cuối chạy lại riêng bộ bị ảnh hưởng đạt [5/5](capacity-evidence/2026-11-29/game2-h5-network-adapter-final-20261129.log). Snapshot 80 test và lượt 5 test cuối là hai bằng chứng riêng, không phải một lượt toàn bộ 85 test.

Server tự kiểm tra điểm, thời gian giữ mục tiêu và quyền nhận thưởng; không nhận điểm, thời lượng hoặc kết quả hạ boss do client tự khai. Trạng thái boss, điểm và thư thưởng được lưu cùng giao dịch cần thiết, với kiểm tra phát lại và rollback. Mô tả luật đang dùng nằm tại [LOCAL_GAMEPLAY.md](LOCAL_GAMEPLAY.md).

## Chuỗi build web và native

Frontend yêu cầu Node.js từ 22.12; lượt kiểm tra phụ thuộc/build dùng Node.js 22.23.4. Các gói chính đã đồng bộ: Capacitor CLI/core/Android/iOS 7.6.11, Electron 45.5.0 và electron-builder 26.18.0. Override minimatch chỉ áp dụng cho dải bản bị ảnh hưởng `>=7 <11.0.1`, giữ nguyên API của các nhánh cũ không thuộc dải đó. CI có bước audit để lỗi advisory làm thất bại lượt kiểm tra.

| Đích | Kết quả | Giới hạn của bằng chứng |
| --- | --- | --- |
| Android | `cap sync android` và `assembleDebug` đạt; 85 tác vụ Gradle đã chạy; APK debug 26.932.118 byte. | JDK 21, SDK 35, Gradle 8.11.1; API tối thiểu 23. Đây là biên dịch debug sau nâng cấp phụ thuộc, chưa phải APK release đã ký hoặc kiểm thử gameplay trên thiết bị thật. |
| Linux Electron | Xác nhận runtime 45.5.0; build thư mục unpacked và AppImage đạt; AppImage kiểm chứng 173.848.854 byte. | Chưa xác nhận gameplay trên máy người dùng, ký hoặc phân phối. Artifact là sản phẩm kiểm chứng local, không phải bản phát hành. |
| Windows | Chưa chạy build cuối trong vòng này. | Không suy kết quả Windows từ build Linux. |
| iOS | Workflow đã cấu hình Node.js 22; chưa biên dịch trong môi trường Linux này. | Cần macOS/Xcode, kiểm thử simulator/thiết bị và chứng chỉ/provisioning cho bản phát hành. |

Các build native trên xác nhận tương thích công cụ sau nâng cấp. Chúng chưa xác nhận artifact bao gồm mọi thay đổi gameplay được chốt sau thời điểm build. Cảnh báo chia chunk Vite và metadata desktop không làm thất bại các lượt build nêu trên.

## Chuỗi xác minh đã hoàn tất và tải đồng thời

| Lượt/phạm vi | Kết quả đã đối chiếu | Cách hiểu kết quả |
| --- | --- | --- |
| Snapshot `r4`: Rust H5 | 825/825 test đạt. | Đây là toàn bộ registry tại thời điểm lượt này biên dịch. |
| Snapshot `r4`: web và tooling H5 | 79/79 frontend; 55/55 scripts/tooling; build backend và frontend đạt. | Frontend cuối được chạy riêng lại và vẫn đạt 79/79. Build web kiểm tra closure 361 tệp thành công. |
| SQL chung hai game | 7/7 bước xác minh đạt. | Bao gồm khởi tạo độc lập, cách ly schema, chạy seed lại, nâng cấp schema cũ, giữ tài khoản/cấu hình và không làm sống lại tài khoản đã xóa. |
| PostgreSQL H5 | 2/2 lượt integration đạt. | Chạy trên database dùng một lần; không dùng tài khoản vận hành. Không cộng vào 825 để tạo tổng dự án mới. |
| Registry H5 bổ sung 829 test | Lượt đầu đạt 828, lỗi 1 fixture chọn map PvP; sau sửa fixture, bộ lọc PvP đạt 2/2 và lượt đầy đủ chạy lại đạt 829/829 trong 51,95 giây. | Fixture cũ lấy map đầu tiên từ `HashMap`, có thể trúng map được bảo vệ/sự kiện. Bản sửa chọn map hợp lệ theo thứ tự xác định. Lượt đầy đủ này diễn ra trước thay đổi production về cadence bên dưới. |
| Snapshot gameplay sau sửa cadence, trước đợt production 01:41 | **834/834 test đạt**, 61,87 giây; build backend đạt. | Manifest Rust/Cargo trước và sau giữ nguyên tại lượt này. Một fixture telegraph được sửa để khởi tạo trạng thái ngự kiếm trước khi gán HP tổng hợp; không thay đổi production để né kiểm thử. Đây là bằng chứng lịch sử trước các thay đổi production tiếp theo. |
| Browser/basic/PostgreSQL trên binary của snapshot 834 test | Tất cả đạt, exit code 0. | Chrome tải game, auth/WebSocket/restart/F8; tổ đội ba tài khoản và lời mời cũ; import và authority PostgreSQL dùng một lần đạt 2/2. SHA256 binary debug trước/sau giữ nguyên: `5c80777f5bc0ef989c0bf610319b3b5aad4603e006b73a77616a7a668dad4b67`. Không xác nhận source production thêm sau snapshot này. |
| Source H5 sau đợt production bắt đầu khoảng 01:41 ngày 29/11 | Gate gameplay `current4`: 927/927, debug build, browser/basic và PostgreSQL thật đạt; release backend của snapshot này build thành công. | Xem mục lịch sử `current4` phía trên và bằng chứng release có 141 đầu vào giữ nguyên trước/sau. Các build native lịch sử vẫn có giới hạn riêng. |
| Production authority | Cả H5 và Pixel đạt. | Kiểm tra quyền ghi PostgreSQL độc quyền, readiness/admission sau khi thu hồi quyền, dừng tiến trình cũ và khởi động lại từ dữ liệu đã giữ. |
| Browser/game/assets | Cả hai game đạt. | Đăng ký/đăng nhập, xoay token, cách ly admin, tạo nhân vật, WebSocket thật và khôi phục sau restart; H5 Chrome giải mã 97 ảnh runtime và tải game xong. Inventory 21.016 resource H5 không thiếu tệp; có 2 registry legacy không có consumer và 32 trường hợp head tracking tùy chọn không có dữ liệu. |
| H5 admin | API và Chrome đạt. | Tìm/chi tiết người chơi, cấp tiền offline/live, cấu hình, giftcode, khóa/mở tài khoản, audit và khôi phục sau restart; thao tác nhập liệu thật và layout desktop/mobile. |
| SePay H5 | API, webhook và checkout Chrome đạt. | Kiểm tra chữ ký, quyền sở hữu đơn, gửi lại callback, tranh chấp webhook/manual, khôi phục và cấp thưởng đúng một lần; không dùng đơn hoặc cấu hình thanh toán thật. |
| Basic audit H5 | Đạt. | Mời ba tài khoản lập tổ đội, chống phục hồi lời mời cũ sau đổi đội trưởng, bảng chiêu mộ và restart. |

Chuỗi `make verify` ở snapshot `r4` dừng khi fixture production chưa đặt `WS_MAX_CONNECTIONS` theo yêu cầu fail-fast mới. Sau khi bổ sung giới hạn 8 cho fixture dùng một lần, lượt production authority riêng đã đạt cho cả hai game. Browser/game/assets và H5 admin cũng đạt ở lượt tiếp theo; lỗi timeout khởi tạo admin Pixel và lượt chạy lại của nó được ghi trong báo cáo Pixel. Không diễn giải các bước chạy tiếp này thành một log `make verify` duy nhất có exit code 0.

Thay đổi cadence trong `src/ws.rs` là thay đổi production. Rà soát phát hiện gate một giây đã kéo đòn linh thú 1.500 ms và cảnh báo Lôi Kiếp 1.300 ms thành khoảng 2.080 ms trên nhịp world 80 ms. Bản sửa đưa progression/Lôi Kiếp, linh thú và chuyển trạng thái ngự kiếm vào giao dịch combat 80 ms đang có; không tạo thêm giao dịch 80 ms. Test hành vi xác nhận đòn linh thú ở 1.520 ms, sát thương Lôi Kiếp ở 1.360 ms, xuống kiếm ở tick combat kế tiếp và lên kiếm sau đúng deadline. Regen vẫn giữ guard một giây nội bộ, không hồi bù offline; bộ đếm phút online giữ phần thời gian chưa đủ phút.

Log local đã đối chiếu: `/tmp/game2-final-verify-20261129-r4.log`, `/tmp/game2-h5-all-final-20261129.log`, `/tmp/game2-h5-all-final2-20261129.log`, `/tmp/game2-h5-frontend-final-20261129.log`, `/tmp/game2-final-smoke-20261129.log` và `/tmp/game2-final-sepay-basic-20261129.log`. Mười test cadence tập trung nằm trong `/tmp/game2-h5-fast-world-20261129.log`, `/tmp/game2-h5-world-tick-regression-20261129.log`, `/tmp/game2-h5-sword-runtime-regression-20261129.log` và `/tmp/game2-h5-progression-cadence-20261129.log`. Các số test lồng nhau hoặc thuộc snapshot khác nhau không được cộng thành một tổng mới.

**Snapshot gameplay lịch sử đã kiểm chứng:** lượt đầy đủ 834 test, build backend và browser/basic/PostgreSQL tiếp theo xác nhận source H5 sau sửa cadence nhưng trước các thay đổi production bắt đầu khoảng 01:41 ngày 29/11/2026 (Asia/Ho_Chi_Minh). Log của snapshot này mang hậu tố `current2-20261129`; hash manifest và đối chiếu release được giữ tại [bằng chứng ngày 29/11 trong repo](capacity-dual-2026-11-29.md#bằng-chứng-đã-có). Binary H5 lịch sử `310bcf877a85c94097f9650ff8f9422a7a74b494d4f7447f931821f05f7fb7b8` đã được thay bởi release biên dịch ngày 29/11/2026, 01:02:33–01:05:06, với 134 đầu vào Rust/Cargo/SQL giữ nguyên trước/sau build; SHA256 release lịch sử là `f84c626cbfece8b9eac0c9de7e20538e492fd164ac58decc698cd305befed8eb`. Release và sidecar đó chỉ chứng minh snapshot lịch sử; các thay đổi production mới không thuộc phép đối chiếu fixture `#[cfg(test)]`. Gate gameplay `current4` 927/927, debug build và release backend 02:29–02:32 cũng là lịch sử; H5 `current11` được ghi ở đầu báo cáo. Pixel 700/700 là kết quả lịch sử; trạng thái kiểm chứng mới nhất được ghi ở phần đầu báo cáo tương ứng. Các bằng chứng gameplay này chưa phải kết quả tải đồng thời.

**Tải đồng thời đã đo:** [workload H5 và Pixel đúng ngân sách](capacity-dual-2026-11-29.md) đạt **5 H5 + 10 Pixel trong 180 giây**, **05:42:38–05:45:38 ngày 29/11/2026** (Asia/Ho_Chi_Minh), trên hai release đã ghi ở đầu báo cáo. Hai game và hai PostgreSQL riêng giữ tổng 2 CPU/1.536 MiB RAM, không swap; CPU trung bình 0,1462 core, đỉnh RAM tổng theo mẫu 830,29 MiB, không OOM. Cả 15 tài khoản được xác thực/nạp nhân vật native khớp SQL sau restart; provenance không thêm/xóa/đổi và lab dọn sạch. Giới hạn admission không phải trần sức tải; phần dự trù 512 MiB của máy 2 GiB cho host/TLS còn cần đo trên VPS đích.

[Báo cáo tải H5 ngày 28/11](capacity-h5-2026-11-28.md) và [phép đo idle](capacity-idle-2026-11-28.md) là dữ kiện của snapshot/ngân sách được ghi trong từng báo cáo; không dùng thay cho phép đo hai game trên ngân sách mới.

Các lệnh kiểm tra từ thư mục repo H5:

```sh
make test
make test-postgres-import
make build fe-build
npm --prefix web audit --audit-level=low
```

Ký native, kiểm thử thiết bị, HTTPS, sao lưu/khôi phục và kiểm tra trên VPS đích vẫn là các bước triển khai riêng. Chuỗi bằng chứng trên không phải xác nhận native release hay lời đảm bảo “100% không còn lỗi”.
