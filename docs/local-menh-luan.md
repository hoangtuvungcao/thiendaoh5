# Mệnh Luân server authority

The eight commands emitted by `shared/tabs.js` now resolve in `systems/menh_luan.rs`.
Public `tinhVuc.js` formulas determine forge weights, quality caps, 25/60 pity,
level costs and caps, line keys and scaling, 40-wash pity, 200-base-unit wish,
feed thresholds and salvage output. Materials resolve through the client's
map exports: luanPhach, menhTinh, luanVanThach and tayLuanThach.

The character must be level 54, alive, in the authenticated physical room and
outside breakthrough/tribulation/trial. The server owns rolls and UIDs;
client costs, results and destination overrides are ignored. Public mlFeed
feeds the equipped wheel. Lists are bounded at 50. Duplicate, missing, worn,
locked and pending source wheels are rejected before costs are committed.

A wash produces a durable pending candidate. `mlKeep {keep:true}` discards it;
false accepts it. Locked lines remain byte-for-byte. The first wash of each
Vietnam day discounts one physical stone, while wish progress uses the full
base cost as the client specifies. Pending results block another wash/wish
and consumption of the affected wheel. All costs, pity, candidates and item
removal are committed atomically. Failed persistence emits no success save.

Equipped base and line bonuses are consumed by native stat recalculation.
Mệnh Luân nurture stays in its existing owner and is not added twice. Tests
cover all eight actual handlers with storage failure, retry and reopen,
plus formulas, caps, lock validation, wish progression and equipment bonuses.
This documents repository client parity, not certification of private public
server internals.
