# H5 hệ rèn: trạng thái thật và phần còn lại — 27/11/2026

Báo cáo này thay audit cũ ghi nhánh đã mở là còn đóng. Đã đọc mã public, runtime và bảy báo cáo liên quan; các mục đóng có lý do cụ thể. Không suy ra toàn game hoàn tất từ số handler/test.

## Các nhánh đang hoạt động

| Nhánh | Runtime hiện tại | Ranh giới public/local |
| --- | --- | --- |
| craft |19 recipe/phí/vật liệu/bonus 15–20%/binding/batch/mastery; đã có đơn thi và điểm/lượt|Chronology batch thường qua 30 còn giới hạn|
| smithCraft |Recipe thật, weighted affix, batch/focus, NPC, serial/result, thường + thi nghề, persist|506 recipe/44 pool/23 tier, roll public 55–100%, slot/socket; seed endpoint chưa biết|
| gearSave / gearUse |3 preset/8 slot UID, atomic swap/capacity/cấp/phái/khóa/rollback|UID mất reject cả bộ, slot vắng giữ đồ là edge policy local|
| salvage / boxSalvage |Đã dispatch/cấp reward, quota/ngày, 5 hạp, persist|Pool gem/binding/journal một phần là local; công thức/odds/bảng đổi public|
| gemFuse |9 công thức grade 1→10, phí/xúc tác/binding/stack 99, persist|Lô trộn nguyên liệu liên kết sẽ liên kết cả lô theo policy local|
| inherit |Giữ 40% công kỳ vọng, tier scaling, plus nguồn→0, plus/binding đích, persist|Preview public; mutation/phí suy từ UI, chưa thấy endpoint|

Mã: inventory_smith.rs, inventory_affixes.rs, inventory_forge.rs, inventory_profession.rs, inventory_gear_sets.rs, inventory_salvage.rs. Những nhánh này thật sự thay đổi tài nguyên sở hữu sau validate/lưu, không trả thành công rỗng.

## Sửa sau đối chiếu nguồn

- Generator bỏ local 70–100%, dùng base×(0.55+0.45×RNG), quarter-scale khi lưu wrist/ring, roll ngay mỗi key như H/U/zr, phẩm 4 có socket trống như Br.
- Stats affix thường wrist/ring dùng Ge nhân 2; fixed/gem riêng. Không sửa/migrate gear hay DB runtime cũ.
- traits.nt/rt/it có đủ round/day/3 lượt/readiness/điểm đổi recipe-slot. Đã port alchemy cấp 9/mastery 10/Năng động 20/recipe skillAt/batch=1; smith cấp 9/bậc cao nhất/n=1/Hỏa Tủy liên kết. Cursor cũ bị từ chối; điểm/lượt và tài nguyên commit atomic.
- inventory_action kiểm tra NPC smith thật trước salvage; boxSalvage không cần NPC. Có regression NPC thiếu/sai/ở xa/sai map, không tiêu gear hoặc đổi disk.
- Assertion disk forge chuẩn hóa JSON round-trip để so số thực sau serialization; vẫn giữ kiểm tra rollback tài nguyên/vật phẩm.

## Phần còn lại cụ thể

1. **Batch đan qua 30.** Request thường bắt đầu dưới 30 và kết thúc trên 30 còn yêu cầu chia mẻ. Client chỉ hiện rate đầu request, chưa phân biệt fixed-rate cả lô hay tính lại từng mẻ. Cần chọn/công khai luật local hoặc trace endpoint để mở trường hợp này.
2. **Lịch và thưởng nghề.** Order/điểm hỗ trợ event absolute trong catalog; weekly/rotate/cycle/open/regions khác từ chối. Đợt alchemy 13–15/11, smith 27–29/11/2026 khớp /api/test-calendar. BXH/nhận mốc/tie-rank/chốt-phát thưởng không được chứng minh hoàn tất bởi craft; cần kiểm thử welfare/ranking riêng.
3. **Local không đồng nghĩa parity endpoint.** Salvage chọn đều 5 gem grade 1, giữ binding nguồn, hạp trộn tách binding và quota cao cấp dùng salvageBonusDay. GearUse reject whole preset và gemFuse liên kết cả lô đã hoạt động theo policy local; không dùng chúng để ghi chức năng là chưa triển khai. Muốn parity cần trace các edge case đó.
4. **Dữ liệu cũ và nhánh khác.** Chưa migrate gear cũ sau sửa affix. ascend/uniqueAscend/pkUpgrade/weaponSect/reforge/reforgePick/smithTransfer/hoaTinh/hoaTinhBuy/hộp nâng cao cần audit và triển khai riêng theo handler; không đóng thay các mục đó ở báo cáo này.

## Nguồn đã đọc

- tinhVuc.js: salvage cu/Cl/Tr/Sl/uu/du/fu, hạp Gi/Uo, gem er/tr/yr/xr/_r, inherit Kc/Uc/Gc/Wc, generator H/U/zr/Br.
- maps.js: bl/Oc raw affix, Ge/_g effective affix, tier/slot/stack, fee/income/rates.
- tongVan.js Lt/Ft/Rt và sr/lr; traits.js nt/rt/it; liveops.js U/Y/kr.
- network/net.js, shared/panel.js, shared/tabs.js, NpcDialogAndSmithWindow.js, FortuitousEncounterWindow.js, DestinyWheelWindow.js: wire/preview/gates.
- GET public ngày 27/11/2026 xác nhận bundle generator; asset/hash ở [generator](SMITH_GENERATOR_LOCAL_RULES_2026-11-27.md). Không gọi mutation public.

## Kiểm chứng

cargo test --bin thiendaoh5-server systems::inventory_smith:: -- --nocapture ngày 27/11/2026: **72/72 đạt**. Bao phủ công thức/data, cost/batch/gate, khóa/binding/stack/capacity, order/replay/reset, persistence rollback/isolation và forge socket thật. Log ../artifacts/implementation/h5-smith-audit-final-2026-11-27.log. Scoped rustfmt đạt; không build/ghi đè binary phục vụ hay sửa DB runtime. Full-suite checkpoint khác được giữ riêng trong báo cáo generator, không suy ra full suite xanh từ scoped này.

Chi tiết: [luyện đan](ALCHEMY_CRAFT_PARITY_2026-11-27.md), [lưu/mặc bộ](GEAR_SAVE_PARITY_2026-11-27.md), [ghép ngọc](GEM_FUSION_PARITY_2026-11-27.md), [kế thừa](INHERITANCE_PARITY_2026-11-27.md), [phân giải](SALVAGE_LOCAL_RULES_2026-11-27.md), [generator](SMITH_GENERATOR_LOCAL_RULES_2026-11-27.md).
