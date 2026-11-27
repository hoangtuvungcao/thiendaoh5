# H5 — Biến Thức: hợp đồng public và phần runtime còn thiếu

Ngày đối chiếu: 27/11/2026. Đây là báo cáo audit mã và dữ liệu trong workspace, không phải xác nhận Biến Thức hoặc toàn bộ chiến đấu đã đạt parity public.

## Kết luận thực thi

**Giữ `bienThuc` đóng.** Không thêm handler chỉ lưu lựa chọn và không thêm helper biến đổi định nghĩa đứng riêng. Công thức lựa chọn/biến đổi đã công khai đầy đủ; trở ngại mới xác nhận là các consumer gameplay nền chưa có và pipeline định nghĩa kỹ năng hiện chưa chạy đủ. Sửa JSON trong bản clone chưa khiến triệu hồi, vùng kỹ năng hoặc thiên thạch thực sự hoạt động.

Trong đợt audit này không sửa nguồn Rust, catalog, cấu hình hoặc dữ liệu tài khoản; không chạy Cargo. Tài liệu này là thay đổi duy nhất của đợt audit Biến Thức. Kết luận được đối chiếu độc lập bởi hai agent.

## Phần hợp đồng public đã xác định

Nguồn chính:

- `web/src/game/data/traits.js:7–15`, export tại `:315`: ngưỡng mở ô, eligibility, phân nhóm, tám dạng và hàm áp dụng.
- `web/src/game/data/activityDrops.js:172–195`: tag kỹ năng và phép biến đổi các trường.
- `web/src/game/core/info.js:301–302`, `:460`, `:509–520`: điều kiện UI, giới hạn ô, đổi/tắt dạng và command thật.
- `web/src/game/network/net.js:16–17`, `:452–459`: alias và thứ tự pipeline định nghĩa dùng trong client public.
- Bản lưu public tương ứng: `artifacts/parity/public/thiendaoh5/9d2167d64b3e3487.js`, `5797089ca063d385.js`, `dc58471d351023e6.js`.

### Lựa chọn

Command là `bienThuc {id, v}`, với ba giá trị UI `v = -1, 0, 1`. `-1` tắt bằng cách bỏ entry khỏi `character.bienThuc`; không phải lưu một dạng thứ ba.

Điều kiện UI public:

- Là kỹ năng thường đã học, level kỹ năng lớn hơn 0.
- Không thuộc bảng artifact (`contentRef.F`) hoặc legend (`contentRef.B`).
- `type !== "passive"`, không có `basic`, và có ít nhất một payload truthy trong `power`, `zone`, `summon`, `raise`, `meteors`.
- Số ô bằng `2 × số mốc cấp nhân vật đã đạt trong [50, 60, 70, 90]`, tương ứng 0/2/4/6/8 ô.
- Số đã dùng tính theo `Object.keys(bienThuc).length`. UI chặn thêm khi kỹ năng chưa có lựa chọn và đã đầy ô; **vẫn cho đổi 0 ↔ 1 trên kỹ năng đang dùng khi đầy ô**.

Khi triển khai server phải lấy catalog, môn phái, cấp và kỹ năng đã học từ trạng thái authoritative; không nhận level, nhóm, rule hoặc map lựa chọn thay thế do client gửi. Các giá trị sai kiểu/ngoài miền phải bị từ chối trước mutation. Đây là yêu cầu xác thực server, không phải một công thức public còn bí mật.

### Nhóm và phép biến đổi

Phân nhóm ưu tiên `ult > summon > aoe > single`. `ultimate` thắng các nhóm khác; `summon` hoặc `raise` tạo tag summon; direct power dạng circle/line/cone, hoặc `zone`/`meteors`, tạo tag aoe. Không được phân nhóm chỉ bằng tên hoặc môn phái.

| Nhóm | Dạng 0 | Dạng 1 |
| --- | --- | --- |
| single | power ×1,22; cooldown ×1,30 | power ×0,80; cooldown ×0,80 |
| aoe | area ×0,75; power ×1,05 | area ×1,35; power ×0,85 |
| summon | duration ×1,30; power ×0,77 | power ×1,12; duration ×0,80 |
| ult | power ×1,20; cooldown ×1,25 | power ×0,80; cooldown ×0,80 |

Các field path chính xác của rule engine public:

| Rule | Field được biến đổi | Field không được tự ý biến đổi |
| --- | --- | --- |
| `power` | `skill.power`, `zone.power`, `summon.power`, `raise.power`, `leap.power` theo điều kiện tồn tại/truthy trong helper gốc | `heal`, DOT `effects[*].power` |
| `area` | `shape.radius` nếu circle; `shape.length` nếu line/cone; `zone.radius`; `meteors.radius` | line/cone width, cast range, meteor impact |
| `cd` | `cooldownMs = Math.round(cooldownMs × multiplier)` | MP, global attack lock |
| `summonDur` | `summon.durationMs` khi có duration; `raise.durationMs`, đều `Math.round` | thời gian zone, DOT hoặc buff |

Helper public clone định nghĩa cùng các object con được chỉnh, không mutation raw catalog. Biến Thức áp dụng **sau** các transform khác. Quy tắc đầy đủ không chỉ là nhân direct damage cuối cùng.

## Critical gap 1 — chưa có consumer gameplay cho năm payload

Đối chiếu toàn bộ `src` và đặc biệt `src/systems/combat.rs`, `pvp.rs`, `combat_effects.rs` không thấy consumer kỹ năng cho các field sau:

| Payload | Dữ liệu public đã có | Thiếu trong server hiện tại |
| --- | --- | --- |
| `skill.zone` | radius, durationMs, tickMs, power, effects; ví dụ `vh_hoaLien`, `tl_phapDan` | tạo vùng authoritative, tick/expiry và áp damage/effects/heal theo vùng |
| `skill.summon` | kind, power/duration và các định nghĩa khôi/thi public; ví dụ `tc_mocHo`, `nt_thiVuong` | thực thể triệu hồi của người chơi, lifecycle, mục tiêu và đòn đánh của thực thể |
| `skill.raise` | power, durationMs và dữ liệu gọi thi; ví dụ `nt_khoiThi`, `nt_vanThiTrieu` | consumer gọi thi và lifecycle chiến đấu tương ứng |
| `skill.meteors` | count, radius, impact, delayMs; ví dụ `vh_cuuThien` | lịch thiên thạch/điểm rơi, hit theo impact và kết thúc |
| `skill.leap` | payload nhảy đánh; ví dụ `nt_bachThi` | chuyển động/đòn đánh bằng payload leap |

Catalog `data/tkl_full_mechanics.json.skills` hiện có **125** kỹ năng thường qua eligibility Biến Thức; **25** trong số này có ít nhất một payload ở bảng trên. Các nhóm chồng lấn: 15 zone, 7 summon, 2 raise, 1 meteors, 1 leap. Số còn lại là 100 kỹ năng không chứa năm payload này; con số đó **không** chứng minh 100 kỹ năng đã parity đầy đủ.

`MapRoom.zones` tồn tại tại `src/state.rs:369`, được khởi tạo rỗng tại `:1319` và chỉ được đọc để serialize snapshot trong `src/ws.rs:99–106`. Chỉ có container/snapshot không chứng minh đã có tạo vùng hoặc tick sát thương vùng.

`src/ws.rs` có `summon_monsters` cho phase/ability của **boss**. Đường đó không phải consumer `skill.summon`/`skill.raise` của người chơi và không thể dùng làm bằng chứng phần triệu hồi kỹ năng đã xong.

Không tự suy ra toàn bộ lifecycle/targeting từ mỗi hệ số catalog. Muốn hoàn thiện cần đọc và port consumer gameplay public tương ứng, rồi kiểm chứng trường hợp PvE, PvP, đổi map, chết, hủy và expiry. Audit này chưa xác nhận đầy đủ các consumer public đó.

## Critical gap 2 — pipeline trước Biến Thức chưa được áp vào runtime server

`network/net.js:459` xác định thứ tự cho kỹ năng thường:

1. Base skill; thay bằng Ma override nếu có và trạng thái Ma đang hoạt động.
2. Skill traits đã mở theo level (`traits.n`, `traits.r`).
3. Các rule Tâm Pháp đang có hiệu lực (`activityDrops.fa`).
4. Biến Thức (`traits.Rt`) cuối cùng.

`traits.js:289–313` đã công khai mốc mở trait và các phép đổi power/heal/cooldown/area/hits/buff khác. `activityDrops.js:167–195` đã có cách lấy active Tâm Pháp rules và bộ áp rule. Ba file runtime server nêu trên chưa gọi pipeline đó. Vì vậy ngay cả một skill chỉ gây direct damage cũng chưa được bảo đảm đúng khi trait/Tâm Pháp/Ma cần hiệu lực; nhân thêm Biến Thức lên raw catalog chưa bằng pipeline public.

Điểm tích hợp cần kiểm tra khi làm đầy đủ:

- `src/systems/combat.rs:1179`: resolve PvE/support và delayed PvE pulse hiện lấy raw `skills_catalog`.
- `src/systems/pvp.rs:138`: cast PvP chính hiện lấy raw catalog.
- `src/systems/pvp.rs:349`: delayed PvP pulse lấy raw catalog riêng, dễ bỏ sót nếu chỉ sửa cast đầu.
- PvE resolver cũng chuyển AoE sang `apply_pvp_hits`; định nghĩa đã biến đổi phải nhất quán trên đường này, không nhân hai lần.
- `arena.rs` có đọc metadata để chọn chiêu nhưng cast thật qua combat/PvP. Audit này không sửa arena; tích hợp tương lai phải phối hợp chủ sở hữu file nếu cần thay metadata theo pipeline.

Runtime đang có gồm direct power/shape, hits và delayed pulses, effects/DOT/shields cùng support. Không được mô tả các đường đã có đó là consumer hoàn chỉnh cho những payload đang thiếu.

## Điều kiện để mở lại

Chỉ mở handler sau khi selection được lưu atomic bằng đường persistence có rollback và định nghĩa đã biến đổi thực sự được dùng ở mọi cast/pulse consumer phù hợp. Cần kiểm thử eligibility, cap/add/switch/clear, dữ liệu sai và lỗi lưu; từng rule/group, rounding và raw catalog bất biến; cast thật PvE/PvP/AoE/pulse; cùng gameplay zone/summon/raise/meteors/leap khi các consumer nền được hoàn thiện. Không dùng unit test clone JSON thay cho kiểm thử tác dụng gameplay.

Hiện `src/systems/cultivation.rs:700–703` vẫn từ chối `bienThuc`. Đây là trạng thái chủ ý và an toàn cho phạm vi đã xác minh; không phải tính năng đã hoàn thành.
