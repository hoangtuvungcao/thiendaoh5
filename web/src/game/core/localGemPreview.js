// Thiên Kiếp Lục — src/game/core/localGemPreview.js
import { Er as stats } from "../data/activityDrops.js";
import { Qs as items } from "../data/maps.js";
import { mc as gems, fc as base, sc as equipmentMods, gl as insert } from "../data/tinhVuc.js";
import { xt as merge, it as flatStats } from "../data/nguyenThan.js";
const finalStats = /* @__PURE__ */ new Set([...flatStats, "crit", "dodge", "lifesteal", "reflect", "cdr"]);
function delta(hero, before, after, oldMods, newMods) {
  const result = merge([newMods, Object.fromEntries(Object.entries(oldMods).map(([k, v]) => [k, -v]))]);
  const keys = [...finalStats].filter((k) => Math.abs(result[k] ?? 0) > 1e-10);
  if (keys.length) {
    const a = stats({ ...hero, equipment: before }), b = stats({ ...hero, equipment: after });
    for (const k of keys) result[k] = b[k] - a[k];
  }
  return Object.fromEntries(Object.entries(result).filter(([, v]) => Math.abs(v) > 1e-10));
}
function gemDelta(hero, slot, before, after) {
  const a = { ...hero.equipment, [slot]: before }, b = { ...hero.equipment, [slot]: after }, x = gems(a), y = gems(b);
  return delta(hero, a, b, merge([x.sum, x.fix]), merge([y.sum, y.fix]));
}
export function socketPreview(hero, item, at, gem) {
  const slot = items[item?.id]?.slot;
  if (!hero || !slot || !item.sock || !Number.isInteger(at) || at < 0 || at >= item.sock.length) return null;
  const a = { ...item, sock: [...item.sock] }, b = { ...item, sock: [...item.sock] };
  if (a.sock[at] === gem) a.sock[at] = "";
  else if (!insert(b, at, gem)) return null;
  return gemDelta(hero, slot, a, b);
}
export function wornItem(hero, item) {
  const slot = items[item.id]?.slot;
  if (!slot || !item.sock?.some(Boolean)) return base(item);
  const clean = { ...item, sock: [] };
  return merge([base(clean), gemDelta(hero, slot, clean, item)]);
}
export function gearPreview(hero, item) {
  const slot = items[item.id]?.slot;
  if (!slot) return {};
  const before = hero.equipment, after = { ...before, [slot]: item };
  return delta(hero, before, after, equipmentMods(before), equipmentMods(after));
}
