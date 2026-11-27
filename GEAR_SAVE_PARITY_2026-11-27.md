# H5 lưu và mặc bộ trang bị — 27/11/2026

Cả gearSave {i} và gearUse {i} đã nối handler lưu bền trong src/systems/inventory_smith.rs và inventory_gear_sets.rs. Ba bộ lưu UID vật phẩm do server quản lý; không sao chép vật phẩm hoặc tin equipment client tự gửi. Trạng thái gearUse còn đóng trong audit trước đã lỗi thời.

## Contract public

- web/src/game/data/itemsAndEquipmentCatalog.js:1856–1861: hai packet chỉ gửi {i}.
- windows/FortuitousEncounterWindow.js:703–731: ba preset, xác nhận lưu đè, yêu cầu mặc đồ rồi bấm Lưu. Map slot→UID; UID mất có cảnh báo. Slot không lưu không tham gia kiểm tra bộ đang mặc.
- engine/char.js, Me/export r, và data/maps.js, Re/Fe/Ie: tám slot weapon/robe/boots/belt/pendant/wrist/ring/artifact. Legacy head/earring và jade không thuộc preset public.

## Lưu bộ

gearSave chỉ nhận số nguyên 0/1/2, snapshot UID chuỗi không rỗng từ tám slot equipment server. Lưu rỗng được dùng để xóa preset. Equipment/gearSets/uid/phí tự thêm vào packet bị bỏ qua. Không tạo/chuyển/tiêu/bind/khóa item, không thay stats hoặc tiền.

Chỉ preset được chọn thay đổi. Array ngắn bổ sung map rỗng; preset khác và dữ liệu mở rộng sau preset thứ ba giữ nguyên. Equipment/gearSets container hỏng bị từ chối. Handler mutate_persisted chỉ phát me sau lưu; lỗi ghi khôi phục bộ nhớ/file.

## Mặc bộ: luật local đã công khai

Wire/preset có nguồn public; các edge semantics chưa quan sát endpoint được thực hiện theo chính sách local:

- Preflight toàn bộ trước khi chuyển: UID mất/trùng trong túi hoặc equipment, một UID dùng cho nhiều ô, sai kiểu hoặc bộ rỗng làm thất bại cả request.
- Chỉ tìm túi/equipment, không tự lấy kho. Kiểm tra gear đúng slot/cấp/phái/slot mở; hỗ trợ legacyGearSlots.
- Slot vắng trong preset giữ đồ đang mặc. UID đã mặc đúng giữ nguyên. Khóa bảo vệ thao tác phá hủy, không ngăn mặc; UID/bound/locked/plus/star/socket/affix giữ nguyên.
- Dung lượng tính sau khi lấy toàn bộ món sắp mặc ra khỏi túi và cộng món tháo. Túi đầy vẫn đổi tám slot khi dung lượng cuối hợp lệ. Không overflow/thành công một phần.
- Sau swap ghi equip event, tính lại stats và persist. Lỗi lưu khôi phục inventory/equipment/stats và không đụng tài khoản khác.

## Kiểm chứng

Ngày 27/11/2026: cargo test --bin thiendaoh5-server systems::inventory_smith:: -- --nocapture đạt **72/72**. Log ../artifacts/implementation/h5-smith-audit-final-2026-11-27.log.

Regression bao phủ tám slot, packet giả, lưu đè/rỗng, index/container, UID mất/trùng, cấp/phái/slot, túi đầy, giữ owned instance, disk rollback/cô lập account. Lưu preset rỗng rồi mặc bị từ chối mà không thay equipment/inventory/disk. Các tổng 187/236 cũ không phải số hiện hành. Chỉ DB tạm; không tuyên bố edge rules local là trace backend public.
