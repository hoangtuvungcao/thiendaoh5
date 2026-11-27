# H5 salvage and boxSalvage implementation notes

Date: 2026-11-27. Scope: `src/systems/inventory_salvage.rs` and its persisted dispatch in `inventory_smith.rs`. Both commands are enabled; the earlier closed-branch survey is obsolete.

This module implements the public client packet shapes and observable formulas listed below. Where the public client does not establish a backend rule, this document identifies the chosen local rule. Those local choices are not a claim of verified public-server equivalence.

## Public contract used

- `salvage` accepts `uids` and the smith window's `npc`; `inventory_action` validates a real catalog smith in the character's current map at distance at most five before calling the module. `boxSalvage` accepts `{id,n}` with no NPC requirement. The five-unit threshold is a local server rule.
- Salvage rejects shop gear and Mac Ngoc gear. Socketed gems are returned. Public preview makes `thanHoaTinh` bound.
- Base essence is `round((1+q)*(1+tier*0.5))`; enhancement stones are `floor(plus/3)+max(q-2,0)`.
- For the first ten refinement levels, `honNguyenThach` is half the sum of `(i+1)/refineRate[i]`, rounded down. For refinement above ten, `thanHoaTinh` is `max(1,floor(40*a*(a+1)/110))`, where `a=star-10`.
- Unique gear yields `thanKhiTinh`: `1+floor(tier/6)+tg*(tg+1)/2`.
- Daily essence cap is 25 times the equipment tier unlocked by character level. `salvDay={day,n}` follows the public day cursor.
- Nonunique quality-five gear of tier at least ten can give advanced materials once character level is at least 37: `0.04*0.8^(23-tier)` for `thienDaoTinh` and `0.015*0.8^(23-tier)` for `canKhonTinh`. Each material is limited to ten per day.
- Each salvaged gear has gem chance `min(0.06,0.006*(q+1))`.
- Box conversion unlocks at level 54: `hopThienKhi` gives four `luanPhach`; `hopBoTrang` gives eight; `hopTienKhi` and `hopTienBinh` each give ten plus one `menhTinh`; `hopThanKhi` gives fifteen plus three `menhTinh`.

Public evidence: `web/src/game/data/tinhVuc.js` (salvage formulas, refinement rates, daily caps, advanced odds, boxes), `web/src/game/network/net.js` (preview eligibility and rewards), `windows/NpcDialogAndSmithWindow.js` (salvage packet), `shared/tabs.js` (box packet), `windows/DestinyWheelWindow.js` (level gate), and `maps.js` (tier thresholds and unique progression formulas).

## Explicit local rules

- Only inventory items may be salvaged; equipped items, locked items, invalid or duplicated UIDs, nonunique ownership, malformed numeric attributes, unknown returned gems, and invalid gear definitions are rejected. One request accepts at most 200 UIDs. A failed request consumes nothing.
- The saved essence cursor counts essence actually awarded; raw essence above the daily cap does not increment it. Day boundaries use UTC+7 calendar dates.
- Ordinary rewards retain the source gear's binding. `thanHoaTinh` remains bound as in the public preview.
- Advanced drops use independent rolls per eligible gear and the local persistence schema `salvageBonusDay={day,n:{thienDaoTinh,canKhonTinh}}`. Capped advanced drops do not block other rewards.
- The public client establishes a random gem chance but does not establish the authoritative gem pool in the inspected source. This implementation uniformly chooses a grade-one gem from `gem_kim_1`, `gem_moc_1`, `gem_thuy_1`, `gem_hoa_1`, and `gem_tho_1`.
- Box consumption is bound-first, scanning from the end of the inventory, consistent with the inspected generic public consumption helper. Bound and unbound source quantities produce separately bound and unbound rewards; mixing source stacks cannot remove binding. Locked stacks are excluded.
- Counts and aggregated rewards use checked arithmetic. RNG values must be finite and in `[0,1)`. Capacity is checked after removing consumed sources, allowing their freed slots to hold rewards.
- All module mutations stage a cloned character and commit only after complete validation and reward insertion. Persistence and cross-account isolation remain the outer handler's responsibility.

## Verification and integrated runtime

- All seven module tests cover public base/refinement/unique/socket rewards, advanced quotas/reset, essence cap/reset, malformed UIDs/gear/RNG, capacity rollback, mixed-binding boxes, five recipes, level and lock gates.
- Both commands dispatch through inventory_action and mutate_persisted, with recalculated wallet/me only after successful save. Failed storage restores memory and publishes no success.
- Handler tests prove source consumption and rewards on disk, account isolation and save-fault rollback. The box case has no NPC field or map and remains valid.
- A handler regression rejects missing NPC, shop NPC, a remote correct smith and a smith absent from the current map, before inventory or disk changes.
- cargo test --bin thiendaoh5-server systems::inventory_smith:: -- --nocapture passed **72/72** on 2026-11-27, including seven salvage module tests and three salvage/preset handler tests. Log ../artifacts/implementation/h5-smith-audit-final-2026-11-27.log. Scoped rustfmt passed. Tests use temporary databases; no runtime save was edited or serving binary rebuilt.
