# Kế thừa cường hóa H5: nguồn luật và phạm vi kiểm chứng — 27/11/2026

Phạm vi thay đổi: `src/systems/inventory_smith.rs`, nhánh wire `inherit`. Đây là một luồng rèn deterministic được đối chiếu với client public lưu trong repo; báo cáo không chứng nhận toàn game giống backend public 100%.

## Nguồn nhìn thấy trong client public

- `web/src/game/data/tinhVuc.js:942–958`: `$` lấy catalog gear có slot; `Kc` kiểm tra hai UID khác nhau, cùng slot, loại Mặc Ngọc, đích có tier cao hơn nguồn, đích chưa có plus và kết quả phải lớn hơn 0. `Uc` tính công cường hóa kỳ vọng; `Wc = 0.4`; `Gc` tính cấp cộng được giữ lại theo công và tier. Alias export: `Kc as or`, `Gc as sr`, `Wc as Tn`.
- `web/src/game/data/maps.js`: `wu`, export `Ys`, là `[1,1,1,0.95,0.9,0.85,0.75,0.65,0.55,0.45,0.38,0.3,0.24,0.18,0.12]`; `tinhVuc.js` import thành `qe`. `kf`, export `go`, import thành `b`, là `Df(m[tier-1])`. `m` là mốc tier `[0,4,9,13,18,20,24,28,33,37,42,47,52,56,61,65,70,74,79,83,88,92,97]`. `Ml`, export `Pc`, import thành `_`, nhận diện Mặc Ngọc qua `jl`.
- `web/src/game/network/net.js:939–943`: `zf`, export `Ai`, dùng `Kc` ở cả hai chiều để liệt kê cặp kế thừa và dùng `Gc` để preview kết quả. Hàm chỉ cảnh báo liên kết cho đích chưa liên kết; không có cảnh báo liên kết nguồn.
- `web/src/game/windows/NpcDialogAndSmithWindow.js:345–367`: import `net.Ai as Tn`, `tinhVuc.Tn as De`; hiển thị phần trăm, cấp nhận và xác nhận rồi gửi duy nhất `inherit` với `{npc, from: UID, to: UID}`. Không hiển thị phí tiền/nguyên liệu trong phần kế thừa.
- `web/src/game/core/characterLabels.js`: `inheritRule` nói giữ phần trăm công cường hóa; `inheritLose` là “Mất +{plus} của {item}?”; `inheritLoseBind` thêm “món nhận liên kết”; `inheritBinds` nói đích thành liên kết và không bán được ở Thương Hội.

## Công thức và xử lý đã triển khai

Với `p` là plus nguồn:

`effort(p) = sum(n=0..p-1, 0.02 × (n+1) / (enhanceRates[n] ?? 1))`.

`retained = 0.4 × effort(p) × hourly_linh_thach(tierLevel[fromTier-1])`.

Cấp nhận là số nguyên `q` lớn nhất, không quá `p`, sao cho `effort(q) × hourly_linh_thach(tierLevel[toTier-1]) <= retained`. Không lấy `floor(0.4 × p)`, không cộng bonus cấu hình thành công và không có RNG. Ví dụ tier 1 +15 sang tier 2 nhận +8; tier 2 +15 sang tier 3 nhận +10; tier 1 +15 sang tier 23 không đủ cho +1 và bị từ chối.

Server tìm cả hai UID trong túi hoặc equipment do server lưu, đọc id/tier/slot/plus từ dữ liệu sở hữu và catalog. Dữ liệu preview/cấp cộng/tier/tài nguyên phụ do packet tự thêm không quyết định kết quả. Nhánh chỉ đặt `plus` nguồn về 0, đặt plus suy ra cho đích và liên kết đích; giữ cả hai vật phẩm, UID, vị trí, affix, star, socket, chất lượng và các thuộc tính khác. Không trừ hay tạo tiền/nguyên liệu.

Ngoài điều kiện public `Kc`, server giữ quy tắc khóa vật phẩm của module rèn và từ chối dữ liệu cường hóa/tier/rate sai kiểu hoặc ngoài miền hợp lệ. Mọi kiểm tra diễn ra trước khi thay nhân vật; ứng viên hoàn chỉnh được gán một lần. Handler đi qua `AppState::mutate_persisted`, tính lại stats và gửi `wallet`, `me` khi lưu thành công. Lỗi ghi khôi phục DB bộ nhớ và giữ file trước đó.

## Kiểm tra đã chạy

Ngày 27/11/2026 chạy lại cargo test --bin thiendaoh5-server systems::inventory_smith:: -- --nocapture: **72/72 đạt**, gồm năm regression kế thừa. Log ../artifacts/implementation/h5-smith-audit-final-2026-11-27.log. Tổng cũ không phải số hiện hành. Test dùng DB tạm, không sửa tài khoản/save runtime:

- 60 giá trị tham chiếu từ công thức public ở bốn cặp tier; biên không đủ công; miền plus/tier; fallback rate vắng mặt và từ chối rate hỏng.
- Cả túi→túi, equipment→túi và túi→equipment; không tự thêm điều kiện cùng môn phái; kiểm tra toàn bộ JSON ngoài hai plus và bound đích giữ nguyên.
- Packet thiếu/sai UID, cùng UID, không sở hữu, UID chỉ ở bank, gear sai catalog/kind/slot/tier, khóa, Mặc Ngọc, plus không đủ/đích đã có plus, plus sai kiểu hoặc ngoài giới hạn: không đổi bất cứ dữ liệu nào.
- Preview giả không tăng kết quả; dùng lại cặp đã kế thừa bị từ chối; không có tài nguyên được tạo.
- Handler lưu đúng kết quả, gửi snapshot đúng và rollback khi cố ý làm bước ghi file thất bại.

## Giới hạn phải giữ rõ

Client public cung cấp đầy đủ hàm preview/eligibility deterministic, nhưng snapshot này không có mã endpoint backend hay trace phản hồi một lần kế thừa public. Việc đặt plus nguồn về 0, giữ vật phẩm nguồn, liên kết đích và không thu phí được suy ra từ contract xác nhận/preview/UI và packet tối thiểu nêu trên; không được trình bày là đã quan sát trực tiếp mutation backend public. Nếu có trace public hợp lệ, cần đối chiếu ba chi tiết mutation/fee đó.

`ws.rs` hiện xếp `inherit` vào service `smith`; UI truyền npc của cửa sổ thợ rèn. Transport kiểm tra nhân vật sống và NPC/map/vị trí thật trước mutation. Scoped tests chứng minh toán học/quyền sở hữu/lưu bền; không thay cho kiểm chứng riêng toàn bộ transport. Khoảng cách local chưa được chứng minh là đúng ngưỡng backend public.

craft/smithCraft, salvage/boxSalvage và gearSave/gearUse đã có runtime/test riêng, không còn đồng loạt đóng như audit đầu. [Báo cáo hệ rèn](SMITH_REMAINING_CONTRACT_GAPS_2026-11-27.md) ghi trạng thái/luật local/phần còn lại. smithTransfer và các nhánh nâng cao ngoài phạm vi không được chứng nhận hoàn tất bởi kế thừa.
