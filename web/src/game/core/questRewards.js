// Thiên Kiếp Lục — src/game/core/questRewards.js
import { $c as e, Qs as t, hg as n, tg as r } from "../data/maps.js";
import { Nl as i, jl as a } from "../data/tinhVuc.js";
import { _ as o, d as s } from "./i18nTranslator.js";
import { nt as c } from "../hud/BossDamageRankingHud.js";
import { t as l } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
function u(u2, d, f) {
  let p = u2.rewards, m = { realm: f.realm ?? 0, layer: f.layer ?? 1, tuVi: f.tuVi ?? 0, dq: f.dq, quests: f.quests }, h = i(u2, m), g = a(u2, m);
  return [...h ? [{ icon: `lotus`, label: o(`ui.quest.tuVi`, { n: c(h) }), cur: { gift: { tuVi: h }, name: o(`ui.money.tuVi`) } }] : [], ...g ? [{ icon: `two-coins`, label: o(`ui.quest.linhThach`, { n: s(g) }), cur: { gift: { linhThach: g }, name: o(`ui.money.linhThach`) } }] : [], ...(p.items ?? []).map((e2) => ({ icon: t[e2.id]?.icon ?? `swap-bag`, label: l.item(e2.id), count: e2.qty > 1 ? e2.qty : void 0, id: t[e2.id] ? e2.id : void 0 })), ...(p.gear ?? []).map((i2) => {
    let a2 = i2.slot === `weapon` ? n[d] : r[i2.slot], o2 = i2.slot === `weapon` ? `wp_${d}_${i2.tier}` : `${i2.slot}_${i2.tier}`;
    return { icon: a2.icon, label: `${t[o2] ? l.item(o2) : l.slot(i2.slot)} (${l.rarity(i2.rarity)})`, color: e(i2.rarity).color, q: i2.rarity, id: t[o2] ? o2 : void 0 };
  }), ...p.skillPoints ? [{ icon: `spell-book`, label: o(`ui.quest.skillPoints`, { n: p.skillPoints }) }] : []];
}
export { u as t };
