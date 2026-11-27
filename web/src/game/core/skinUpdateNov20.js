// Thiên Kiếp Lục — src/game/core/skinUpdateNov20.js
import * as updated from "../data/worldMapsAndMonstersCatalog.js";
import * as current from "../data/maps.js";
import * as online from "../data/maps.v5.js";
import * as november from "../data/maps.v3.js";
import * as legacy from "../data/maps.v4.js";
import * as art from "../data/artIndex.js";
const ids = ["ngheThuong", "coThan"];
const sets = ids.map((id) => updated.cu[id]);
const cosmetics = Object.values(updated.El).filter((row) => ids.includes(row.src?.banner));
const titles = sets.map((set) => updated.ll[set.prem.title]);
const mounts = sets.map((set) => updated.qf[set.prem.mount]);
const add = (list, rows) => {
  for (const row of rows) if (!list.some((x) => x.id === row.id)) list.push(structuredClone(row));
};
const seen = /* @__PURE__ */ new Set();
for (const namespace of [current, online, november, legacy]) for (const value of Object.values(namespace)) {
  if (!value || typeof value !== "object" || seen.has(value)) continue;
  seen.add(value);
  if (Array.isArray(value)) {
    if (value.some((row) => row?.id === "yCuuVi" && row.slot === "outfit")) add(value, cosmetics);
    if (value.some((row) => row?.id === "cuuVi" && row.prem)) add(value, sets);
    if (value.some((row) => row?.id === "cuuViHoChu")) add(value, titles);
    if (value.some((row) => row?.id === "cuuViHoPhien")) add(value, mounts);
  } else {
    if (value.yCuuVi) for (const row of cosmetics) value[row.id] = structuredClone(row);
    if (value.cuuVi?.prem) for (const row of sets) value[row.id] = structuredClone(row);
    if (value.cuuViHoChu) for (const row of titles) value[row.id] = structuredClone(row);
    if (value.cuuViHoPhien) for (const row of mounts) value[row.id] = structuredClone(row);
  }
}
const keys = [{ "key": "vfx/p-feather", "atlas": false, "small": false }, { "key": "act/fit-yCoThan-nam", "atlas": true, "small": true }, { "key": "act/fit-yNgheThuong-nu", "atlas": true, "small": true }, { "key": "anim/fit-yCoThan-nam", "atlas": false, "small": true }, { "key": "anim/fit-yNgheThuong-nu", "atlas": false, "small": true }, { "key": "art/illus-yCoThan-nam", "atlas": false, "small": true }, { "key": "art/illus-yNgheThuong-nu", "atlas": false, "small": true }, { "key": "art/skin-yCoThan-nam", "atlas": false, "small": false }, { "key": "art/skin-yNgheThuong-nu", "atlas": false, "small": false }, { "key": "atk/fit-yCoThan-nam", "atlas": true, "small": true }, { "key": "atk/fit-yNgheThuong-nu", "atlas": true, "small": true }, { "key": "atkv/fit-yCoThan-nam", "atlas": true, "small": true }, { "key": "atkv/fit-yNgheThuong-nu", "atlas": true, "small": true }, { "key": "back/hqCoThan", "atlas": false, "small": false }, { "key": "back/hqNgheThuong", "atlas": false, "small": false }, { "key": "bg/nenCoThan", "atlas": false, "small": true }, { "key": "bg/nenCoThan.thumb", "atlas": false, "small": false }, { "key": "bg/nenNgheThuong", "atlas": false, "small": true }, { "key": "bg/nenNgheThuong.thumb", "atlas": false, "small": false }, { "key": "char/fit-yCoThan-nam", "atlas": false, "small": false }, { "key": "char/fit-yNgheThuong-nu", "atlas": false, "small": false }, { "key": "frame/khungCoThan", "atlas": false, "small": false }, { "key": "frame/khungNgheThuong", "atlas": false, "small": false }, { "key": "hq/hqCoThan", "atlas": false, "small": false }, { "key": "hq/hqNgheThuong", "atlas": false, "small": false }, { "key": "icon/fx-co-than", "atlas": false, "small": false }, { "key": "icon/fx-nghe-thuong", "atlas": false, "small": false }, { "key": "idle/fit-yCoThan-nam", "atlas": false, "small": true }, { "key": "idle/fit-yNgheThuong-nu", "atlas": false, "small": true }, { "key": "ride/coThanKimTruong", "atlas": false, "small": false }, { "key": "ride/ngheThuongVuChu", "atlas": false, "small": false }, { "key": "spirit/lkCoThan", "atlas": false, "small": false }, { "key": "spirit/lkNgheThuong", "atlas": false, "small": false }, { "key": "vfx/prem-coThan-floor", "atlas": false, "small": false }, { "key": "vfx/prem-ngheThuong-floor", "atlas": false, "small": false }, { "key": "vfx/skCtBladeAnim", "atlas": true, "small": false }, { "key": "vfx/skCtCutAnim", "atlas": true, "small": false }, { "key": "vfx/skCtDragonAnim", "atlas": true, "small": false }, { "key": "vfx/skCtFanAnim", "atlas": true, "small": false }, { "key": "vfx/skCtGiantAnim", "atlas": true, "small": false }, { "key": "vfx/skCtMark", "atlas": false, "small": false }, { "key": "vfx/skCtOrbAnim", "atlas": true, "small": false }, { "key": "vfx/skCtRingAnim", "atlas": true, "small": false }, { "key": "vfx/skCtShardAnim", "atlas": true, "small": false }, { "key": "vfx/skNtBloomAnim", "atlas": true, "small": false }, { "key": "vfx/skNtBurstAnim", "atlas": true, "small": false }, { "key": "vfx/skNtGoddess", "atlas": false, "small": false }, { "key": "vfx/skNtGoddessRiseAnim", "atlas": true, "small": false }, { "key": "vfx/skNtGoddessSweepAnim", "atlas": true, "small": false }, { "key": "vfx/skNtHaloAnim", "atlas": true, "small": false }, { "key": "vfx/skNtMark", "atlas": false, "small": false }, { "key": "vfx/skNtMoonAnim", "atlas": true, "small": false }, { "key": "vfx/skNtOrbAnim", "atlas": true, "small": false }, { "key": "vfx/skNtShardAnim", "atlas": true, "small": false }, { "key": "vfx/skNtSigilAnim", "atlas": true, "small": false }, { "key": "vfx/skNtSweepAnim", "atlas": true, "small": false }, { "key": "walk/fit-yCoThan-nam", "atlas": true, "small": true }, { "key": "walk/fit-yNgheThuong-nu", "atlas": true, "small": true }];
for (const row of keys) {
  art._.add(row.key);
  if (row.atlas) art.y.add(row.key);
  if (row.small) art.b.add(row.key);
}
export { sets, cosmetics, mounts, titles };
export function grantSkinTitles(character) {
  const d = character.data;
  if (!d?.cos || !d.sword) return;
  for (const set of sets) if (set.gender === character.appearance?.gender && [set.outfit, set.frame, set.bg, set.layer, set.prem.spirit].every((id) => d.cos.own?.includes(id)) && d.sword.owned?.includes(set.prem.mount)) {
    d.titles ??= { own: [], on: "" };
    d.titles.own ??= [];
    if (!d.titles.own.includes(set.prem.title)) d.titles.own.push(set.prem.title);
  }
}
