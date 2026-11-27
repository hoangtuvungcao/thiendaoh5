// Thiên Kiếp Lục — src/game/core/target.js
import "./client.js";
import { Wt as e, sn as t, tn as n, wt as r } from "../data/nguyenThan.js";
import { fm as i, m as a } from "../data/maps.js";
import { Ci as o } from "../data/tinhVuc.js";
import { s } from "./settings.js";
import { _ as c } from "./i18nTranslator.js";
import { r as l } from "./gameSessionStore.js";
import { i as u } from "./phaserSceneBridge.js";
import { g as d } from "../hud/BossDamageRankingHud.js";
import { t as f } from "../data/vietnameseDisplayNames.js";
import { a as p } from "../data/shared.js";
import { S as m } from "../ui/itemAndSkillTooltipBuilder.js";
var h = (e2) => !!e2 && e2.kind === `player` && e2.name !== l.name && !e2.foe && e2.hp > 0, g = () => h(u.target) && !d() ? u.target : null, _ = () => s.targetPlate && u.target && !h(u.target) && u.target.name !== l.name && (u.target.boss || u.target.kind === `player`) ? u.target : null;
function v(s2, u2) {
  let d2 = s2.kind === `player`, h2 = d2 ? r[s2.sect]?.element : s2.element, g2 = r[l.sect]?.element, _2 = h2 && g2 ? t(g2, h2) : 1, v2 = !s2.boss || !(s2.maxHp > 0) ? 0 : (() => {
    let e2 = s2.maxHp / 40, t2 = 10 ** Math.floor(Math.log10(e2));
    return [1, 2, 5, 10].map((e3) => e3 * t2).find((t3) => t3 >= e2);
  })();
  return { foe: d2, tEl: h2, edge: _2, layer: v2, dead: s2.action === o.DEAD || s2.hp <= 0, casting: s2.action === o.CAST, pct: Math.ceil(s2.hp / (s2.maxHp || 1) * 100), enraged: s2.effects.some((e2) => e2.id === `enrage`), ticks: s2.boss && s2.type ? a[s2.type]?.boss?.phases.map((e2) => e2.at) ?? [] : [], elColor: h2 ? n[h2]?.color : void 0, nameColor: d2 ? `var(--rose-600)` : m(s2.level - p(l)), lvlColor: d2 ? e[s2.realm ?? 0]?.color : void 0, fx: s2.effects.filter((e2) => e2.id !== `enrage`).sort((e2, t2) => (i[e2.id].kind === `debuff` ? 0 : 1) - (i[t2.id].kind === `debuff` ? 0 : 1)), fxMax: u2 ? 3 : 4, rank: s2.boss ? null : s2.rare ? { icon: `gems`, c: `#9b5de5`, tip: c(`ui.target.rare`) } : s2.elite ? { icon: `crown`, c: `#d98a00`, tip: c(`ui.target.elite`) } : null, layersLeft: v2 ? Math.max(1, Math.ceil(s2.hp / v2)) : 0, elTip: h2 ? _2 === 1 ? f.element(h2) : `${f.element(h2)} — ${c(_2 > 1 ? `ui.target.strong` : `ui.target.weak`, { name: f.element(h2) })}` : `` };
}
export { _ as n, v as r, g as t };
