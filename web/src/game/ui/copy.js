// Thiên Kiếp Lục — src/game/ui/copy.js
import { tt as e } from "../data/nguyenThan.js";
import { Ma as t, Na as n, Qs as r, dm as i, fm as a, tm as o } from "../data/maps.js";
import { F as s, J as c, Kn as l, Q as u, Rn as d, Z as f } from "../data/tongVan.js";
import { a as p, o as m } from "../data/contentRef.js";
import { ll as h, pl as g, po as _ } from "../data/tinhVuc.js";
import { jt as v } from "../data/liveops.js";
import { _ as y, d as b, f as x, g as S, h as C, r as w, s as T } from "../core/i18nTranslator.js";
import { t as E } from "../data/vietnameseDisplayNames.js";
var D = { dmgTakenPct: `ui.mod.dmgTakenLess`, pvpTakenPct: `ui.mod.pvpTakenLess` }, O = (e2) => y(D[e2] ?? `ui.mod.${p[e2]}`), k = (e2, t2) => D[e2] && t2 > 0 ? y(`ui.mod.${p[e2]}`) : O(e2), A = (e2) => !!D[e2], j = (e2) => m[e2];
function M(e2, t2, n2 = false) {
  let r2 = Math.abs(t2) < 0.01 ? 2 : 1;
  if (D[e2]) {
    if (n2) return t2 > 0 ? S(-t2 * 100) : `${b(-t2 * 100)}%`;
    let e3 = Number((-t2 * 100).toFixed(r2));
    return e3 < 0 ? S(e3) : x(e3);
  }
  return N(e2, t2, n2);
}
var N = (e2, t2, n2 = false) => {
  if (n2) return j(e2) ? S(t2 * 100) : C(t2);
  let r2 = Math.abs(t2) < 0.01 ? 2 : 1;
  return j(e2) ? S(Number((t2 * 100).toFixed(r2))) : C(t2 && !Math.round(t2) ? Number(t2.toFixed(Math.abs(t2) < 0.1 ? 2 : 1)) : Math.round(t2));
}, P = (e2, t2, n2 = false) => y(`ui.mod.line`, { name: k(e2, t2), v: D[e2] && t2 > 0 ? N(e2, t2, n2) : M(e2, t2, n2) }), F = [`longUy`, `lienKich`, `hanKhi`];
function I(t2, n2 = {}) {
  let r2 = a[t2];
  if (!r2) return ``;
  let o2 = [];
  return r2.stun ? o2.push(y(`ui.effRule.stun`)) : r2.root ? o2.push(y(`ui.effRule.root`)) : r2.silence && o2.push(y(`ui.effRule.silence`)), r2.dot && o2.push(y(`ui.effRule.dot`, { s: b((r2.tickMs ?? 1e3) / 1e3) })), r2.hot && o2.push(y(`ui.effRule.hot`, { pct: x(r2.hot * 100), s: b((r2.tickMs ?? 1e3) / 1e3) })), r2.shield && o2.push(y(`ui.effRule.shield`)), r2.mods && n2.mods !== false && o2.push(H(r2.mods).join(T()) + (r2.perStack ? ` ${y(`ui.effRule.perStack`)}` : ``)), F.includes(t2) ? o2.push(y(`ui.effRule.dynCap`)) : (r2.maxStacks ?? 1) > 1 ? o2.push(y(`ui.effRule.stacks`, { n: r2.maxStacks })) : r2.kind === `debuff` && o2.push(y(`ui.effRule.refresh`)), i.includes(t2) && o2.push(y(`ui.effRule.boss`, { pct: x(e * 100) })), o2.join(` · `);
}
var L = [`burn`, `poison`, `bleed`, `slow`, `root`, `stun`, `silence`, `charm`, `armorBreak`, `weaken`];
function R(e2) {
  let t2 = a[e2.effect];
  if (!t2) return ``;
  let n2 = t2.stun ? y(`ui.effRule.stun`) : t2.root ? y(`ui.effRule.root`) : t2.silence ? y(`ui.effRule.silence`) : t2.dot ? y(`ui.root.markDot`) : t2.mods ? H(t2.mods).join(T()) : ``;
  return y(`ui.root.markGist`, { rule: n2.charAt(0).toUpperCase() + n2.slice(1), s: b(Math.round(e2.durationMs / 100) / 10) });
}
var z = (e2) => L.filter((t2) => e2.includes(E.effect(t2))).map((e3) => `${E.effect(e3)}${w()}${I(e3)}`), B = (e2, t2, n2) => y(`ui.effRule.full`, { name: n2 && n2 !== E.effect(e2) ? y(`ui.effRule.alias`, { label: n2, name: E.effect(e2) }) : E.effect(e2), s: b(Math.round(t2 / 100) / 10), rule: I(e2) });
function V(e2, t2) {
  let n2 = t2 ? e2[t2 - 1].upTo + 1 : 1, r2 = e2[t2].upTo;
  return n2 === r2 ? y(`ui.activity.rankOne`, { n: n2 }) : y(`ui.activity.rankRange`, { from: n2, to: r2 });
}
var H = (e2) => Object.entries(e2).filter(([, e3]) => e3).map(([e3, t2]) => P(e3, t2));
function U(e2, t2, n2 = 1) {
  let i2 = r[e2]?.gem;
  return i2 ? t2 ? Object.entries(h(i2, t2, n2)).map(([e3, t3]) => P(e3, t3, true)).join(T()) : W(i2, g(e2) ?? `weapon`, n2) : ``;
}
var W = (e2, t2, n2) => Object.entries(o(e2, t2, n2)).map(([e3, t3]) => P(e3, t3)).join(T()), G = (e2, t2, n2) => Object.entries(_(e2, t2, n2)).map(([e3, t3]) => P(e3, t3)).join(T());
function K(e2) {
  let t2 = Math.max(0, Math.round(e2 / 6e4)), n2 = Math.floor(t2 / 1440), r2 = Math.floor(t2 % 1440 / 60);
  return n2 ? r2 ? y(`ui.span.daysHours`, { d: n2, h: r2 }) : y(`ui.span.days`, { d: n2 }) : r2 ? t2 % 60 ? y(`ui.span.hours`, { h: r2, m: t2 % 60 }) : y(`ui.span.hoursOnly`, { h: r2 }) : y(`ui.span.minutes`, { m: t2 });
}
function q(e2) {
  let t2 = Math.max(0, Math.ceil(e2 / 1e3)), n2 = Math.floor(t2 / 86400), r2 = Math.floor(t2 % 86400 / 3600), i2 = Math.floor(t2 % 3600 / 60), a2 = t2 % 60;
  return n2 ? y(`ui.span.clockD`, { d: n2, h: r2, m: i2, s: a2 }) : r2 ? y(`ui.span.clockH`, { h: r2, m: i2, s: a2 }) : i2 ? y(`ui.span.clockM`, { m: i2, s: a2 }) : y(`ui.span.seconds`, { n: a2 });
}
var J = (e2, t2, n2) => () => ({ kind: `text`, text: y(`ui.why.need`, { item: e2, n: b(n2), have: b(t2) }) }), Y = (...e2) => {
  let t2 = e2.find(([, e3, t3]) => e3 < t3);
  return t2 ? J(...t2) : void 0;
}, X = (e2, t2) => () => ({ kind: `text`, text: y(e2, t2) }), Z = (e2) => y(`ui.contest.name.${e2}`);
function Q(e2, t2) {
  return d[e2].allLevels ? y(`ui.contest.tierAll`) : l[t2] ? y(`ui.contest.roomN`, { n: t2 + 1, of: l.length }) : ``;
}
function $(e2) {
  let t2 = l[e2];
  return t2 ? `${E.level(t2[0])} – ${E.level(t2[1])}` : ``;
}
function ee(e2) {
  let r2 = /* @__PURE__ */ new Map();
  for (let i2 of e2) {
    let e3 = t(i2), a2 = r2.get(e3) ?? [];
    i2.periodMs > 864e5 && a2.push(n(i2)), r2.set(e3, a2);
  }
  return [...r2].map(([e3, t2]) => t2.length ? `${e3} (${t2.sort((e4, t3) => (e4 || 7) - (t3 || 7)).map((e4) => y(`ui.weekday.${e4}`)).join(T())})` : e3);
}
var te = () => y(`ui.bosses.flRule`, { cap: 3, pct: f * 100, party: u * 100, mult: s.firstMult, chests: s.chestsPerDay, gap: 8, r2: c(2) * 100, r4: c(4) * 100, r11: c(11) * 100 }), ne = (e2, t2 = 1) => [...v(e2, t2).map((e3) => `${E.item(e3.id)}${e3.qty > 1 ? ` ×${b(e3.qty)}` : ``}`), ...e2.khoa ? [y(`ui.welfare.khoa`, { n: b(e2.khoa * t2) })] : [], ...e2.linhThach ? [y(`ui.quest.linhThach`, { n: b(e2.linhThach * t2) })] : []].join(` · `);
export { K as C, ee as S, X as T, O as _, B as a, V as b, te as c, U as d, Y as f, H as g, A as h, $ as i, P as l, k as m, Z as n, z as o, R as p, Q as r, I as s, q as t, W as u, M as v, G as w, ne as x, J as y };
