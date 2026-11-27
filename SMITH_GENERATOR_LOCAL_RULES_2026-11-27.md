# H5 generator và luyện khí — 27/11/2026

smithCraft thường và đơn thi nghề đã nối runtime, lưu bền, trả đúng smithResult. Generator: inventory_affixes.rs + inventory_affix_data.json; wrapper: inventory_forge.rs; đơn thi: inventory_profession.rs; handler: inventory_smith.rs. Tên báo cáo giữ để liên kết cũ vẫn đúng. Người dùng đã cho phép luật local gần public khi backend không công khai; những luật đó được phân biệt bên dưới.

## Nguồn và dữ liệu

data/tongVan.js Lt/Ft/Rt (qo/Ho/Jo): weights phẩm 45/40/14.6/0.4 cho phẩm 1–4, recipe/phí/essence/điều kiện cấp/slot/phái. Dữ liệu nhúng gồm **506 recipe, 44 pool, 23 bộ base theo tier**. Bảy slot rèn thường weapon/robe/belt/boots/pendant/wrist/ring, không có artifact. Server đối chiếu catalog; packet weights/seed/giá/catalog không có quyền thay bảng.

data/tinhVuc.js:172–226 H/U/zr/Br: chọn key có trọng số không trùng, roll giá trị ngay sau mỗi key, focus dòng đầu, socket mặc định. maps.js bl/Oc cung cấp base/slot scale; wg/st làm tròn. GET nguồn public ngày 27/11/2026 xác nhận bundle:

- assets/tinhVuc-BeEa7mzU.js — SHA-256 cb3f13a98c75aa7b712e3cab2425019dfa15fb61dc3a8ea7202dcfd00b4dd441.
- assets/maps-DGWcegGg.js — SHA-256 e3b860b80b22397be5734a352d13e7a5afcc9aa8054c315e25c5f443afda633e.
- assets/tongVan-BpHGMn-K.js — SHA-256 c66ded2a82fbc4f73a70b8de7dcca33c44018393d62df5a5bc87c4a609ea5b5a.

## Generator và stats hiện hành

Roll public: roundPublic(base[tier, key]×slotScale×(0.55+0.45×RNG)), RNG hữu hạn trong [0, 1). Đã bỏ dải local 70–100% cũ. Wrist/ring lưu quarter-scale 0.25; slot thường 1. Focus chọn/roll trước, sau đó chọn và roll từng key còn lại theo đúng thứ tự RNG helper public. Số dòng là phẩm, giới hạn số key, không trùng và không placeholder.

Output crafted liên kết; phẩm 4 tự khóa và có một socket rỗng [""]; phẩm thấp []. Binding/khóa là chính sách service local bám UI, không tuyên bố quan sát mutation endpoint public. Generator thuần trả staged item; wrapper cấp UID khi chèn túi.

Stats public Yr→Ge/_g nhân 2 affix **không cố định** đã lưu trên wrist/ring. equipment_modifiers đã sửa theo đó; fixed affix và gem giữ nhánh riêng. Ví dụ maxHp lưu 20 đóng góp 40 trên wrist/ring và 20 trên robe. Không áp lần nữa scale 0.25 của gem lên affix thường.

## Wrapper, đơn thi, result và lưu bền

Packet {npc, slot, tier, n, key?, at, order?}. NPC phải là smith catalog thật trong map hiện tại, cách tối đa 5; transport kiểm tra living room actor. Kiểm tra cấp/phái/slot/tier; n=1 hoặc 3, mở ×3 từ 10 món; focus từ 30 món, tốn một hoaTuy mỗi món. Chi phí và capacity kiểm tra sau payment/tiêu nguyên liệu trước RNG; vật liệu khóa không dùng, liên kết tiêu trước.

Đơn thi dùng traits.nt/rt/it: cấp 9, một món bậc cao nhất, một Hỏa Tủy **liên kết** không khóa. Focus cùng đơn vẫn chỉ tốn một Hỏa Tủy. Lịch absolute mechanics_raw.liveopsEvents UTC+7; tranhBaLuyenKhi hiện 27–29/11/2026, khớp /api/test-calendar. Cursor round/day/used phải khớp; 3 đơn/ngày, mỗi đơn 1 điểm, lần đổi slot đầu tiên thêm 1. Điểm/lượt, output và mastery commit cùng nhau; bảng hạng/phát thưởng cần kiểm chứng riêng.

at phải khớp smithSerial (legacy vắng là 0); success tăng serial trong cùng transaction, gửi wallet/me rồi smithResult {at, ok, made}. Failure gửi result tương quan, kể cả lỗi proximity. Replay serial đã commit không craft/trừ tiền lại; đây là chống replay bằng serial, không phải phát lại output gốc. Error/binding/lock/serial là chính sách local rõ ràng.

## Kiểm chứng và tương thích

Kết quả scoped mới nhất ngày 27/11/2026: cargo test --bin thiendaoh5-server systems::inventory_smith:: -- --nocapture **72/72 đạt**. Bao phủ mọi 506 recipe, weights, 55%, slot/socket, focus/RNG order, cost/mastery/batch/capacity, contest/replay/reset, persistence rollback/isolation và real WebSocket wrong-NPC/far/success/replayed-serial. Log ../artifacts/implementation/h5-smith-audit-final-2026-11-27.log; scoped rustfmt đạt.

Mốc tích hợp trước: cargo test --no-run đạt, inventory 63 đạt, 4 Node test actual net receiver/jc/made updater đạt và skill pipeline 17 đạt. Full H5 ở mốc 268 test có 267 đạt/1 lỗi fixture market history, ghi tại INVENTORY_VERIFICATION_2026-11-27.log. Đó là mốc lịch sử, không được gọi full suite xanh; 72 test scoped mới cũng không thay cho full rerun chung.

Không migrate gear cũ hoặc sửa save runtime. Gear local cũ sinh wrist/ring chưa quarter-scale có thể cho stats khác sau sửa tính public; cần migration có backup riêng nếu phải giữ tương thích dữ liệu cũ. Không biết seed/chùm RNG endpoint public, nên không cam kết cùng kết quả ngẫu nhiên.
