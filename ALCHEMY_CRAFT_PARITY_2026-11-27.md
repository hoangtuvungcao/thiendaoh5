# H5 luyện đan và đơn thi nghề — 27/11/2026

Trạng thái: craft đã xử lý 19 công thức public, luyện thường và đơn thi nghề hợp lệ trong src/systems/inventory_smith.rs và inventory_profession.rs. Báo cáo cũ từ chối mọi order không còn phản ánh runtime. Phạm vi này không chứng nhận toàn bộ backend giống server public.

## Nguồn contract

- web/src/game/data/activityDrops.js, Fo/Po/Io: chín recipe thường, mười recipe đột phá, hai nguyên liệu mỗi recipe, phí/cấp tối thiểu/mốc tay nghề. Lo = round((fee + perLevel×level)×Ze(level)).
- maps.js, Ef: Ze(level) = 1.055^max(0, level−15) × 0.7^(min(8, max(0, level−44))/8). Phí đan không nhân thêm 50.000 và ramp thu nhập giờ của Df.
- activityDrops.js, zo: thượng phẩm 15%; recipe không đột phá tăng lên 20% từ 30 mẻ đã luyện. Mỗi mẻ thượng phẩm ra hai viên thay vì một.
- shared/panel.js, ct/lt/dt/pt và craft: packet {npc, id, batch, order?}, batch thường 1–10; đột phá chỉ recipe cảnh giới kế tiếp. Đơn thi chỉ một mẻ, recipe phải có skillAt. UI chờ lượng đan tăng trong snapshot để kết thúc trạng thái bận.
- core/characterLabels.js: đan luyện ra luôn liên kết; tay nghề hiển thị bằng số mẻ, không phải số viên kết quả.
- data/traits.js, nt/rt/it (exports U/V/H): đợt đang mở, ngày/lượt, ba đơn/ngày, cấp 9, ít nhất 10 mẻ, Năng động 20 hôm nay; mỗi đơn một điểm, lần đổi recipe đầu tiên trong ngày thêm một điểm.
- data/liveops.js, U/Y/kr: lịch UTC+7; Năng động là tổng điểm nhiệm vụ ngày đã đạt yêu cầu; điểm sự kiện nằm trong welfare.ev[eventId].n cùng thời điểm at.
- data/tkl_full_mechanics.json, liveopsEvents: lịch local tranhBaLuyenDan hiện là 13–15/11/2026; /api/test-calendar công bố cùng đợt cho client. Luyện thường dùng được ngoài đợt thi.

## Xử lý đã nối runtime

Server whitelist 19 ID, kiểm tra batch nguyên, cấp, mastery, catalog đan/nguyên liệu và cảnh giới đột phá. Phí, lượng ra, binding, xác suất hay preview tự gửi không quyết định kết quả. Nguyên liệu tiêu liên kết trước từ cuối túi; bỏ qua stack khóa.

Mỗi mẻ roll độc lập, so sánh nghiêm ngặt <0.15 hoặc <0.20. Đan liên kết được chèn qua helper sở hữu/stack/dung lượng, UID server tạo. record.alchemyBatches tăng theo số mẻ; thượng phẩm không tăng gấp đôi tay nghề. Record khác và đan không liên kết đang có được giữ nguyên.

Đơn thi phải khớp order.round/day/used với server. Sau mỗi đơn lưu {day, used+1, last, advanced?}. Khi đổi recipe, chuỗi điểm trong ngày là 1, 2, 1; tối đa 4 điểm từ 3 đơn. Gửi lại cursor cũ bị từ chối trước RNG/thanh toán. Ngày mới reset lượt/bonus nhưng giữ điểm đợt; đợt mới không dùng điểm/lượt cũ.

Thanh toán, output, mastery và điểm/lượt dựng trên nhân vật ứng viên, commit cùng nhau qua mutate_persisted. Thiếu vật liệu, túi đầy, RNG lỗi hoặc ghi file lỗi không tiêu tài nguyên/lượt. Handler phát wallet/me sau lưu thành công. Transport craft kiểm tra Đan Sư thật, role và vị trí, nhân vật sống; không tin npc tự khai.

## Giới hạn cụ thể

- Batch thường bắt đầu dưới 30 nhưng kết thúc trên 30 vẫn yêu cầu chia mẻ. Client chỉ hiển thị rate tại đầu request, chưa phân biệt endpoint fixed-rate cả lô hay cập nhật sau từng mẻ. Kết thúc đúng 30 được nhận; request sau dùng 20%. Đơn thi một mẻ không có vấn đề này.
- Lịch đơn thi hỗ trợ event absolute đang có. Kiểu weekly/rotate/cycle/open/regions khác bị từ chối rõ ràng. Đổi đợt phải đồng bộ catalog và lịch gửi client.
- Đã chứng minh craft/điểm/lượt lưu bền, chưa chứng minh truy vấn BXH, nhận mốc hoặc chốt/phát thưởng cuối đợt; phải kiểm thử các luồng welfare/ranking riêng.
- Counter và mutation được port theo helper/UI public; không có trace endpoint public để khẳng định backend parity tuyệt đối.

## Kiểm chứng

Ngày 27/11/2026 chạy cargo test --bin thiendaoh5-server systems::inventory_smith:: -- --nocapture: **72/72 đạt**, gồm tám regression alchemy và tám profession. Log ../artifacts/implementation/h5-smith-audit-final-2026-11-27.log.

Bao phủ toàn bộ 19 recipe/phí/nguyên liệu, biên 15%/20%, level/mastery/realm, stack 999, túi đầy/khóa/RNG lỗi, đơn thi/Năng động/replay/reset ngày/đợt, điểm gắn output và rollback lỗi lưu. Chỉ dùng DB tạm, không sửa tài khoản/save runtime. Scoped rustfmt đạt. Không build/ghi đè binary đang phục vụ; full build/test thuộc tích hợp chung, không suy ra từ kết quả scoped này.
