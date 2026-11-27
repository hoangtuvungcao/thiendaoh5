// Thiên Kiếp Lục — src/game/ui/copy.kd.js
import { tt as e } from "../data/nguyenThan.kd.js";
import { Ma as t, Na as n, Qs as r, mm as i, pm as a } from "../data/maps.kd.js";
import { F as o, Fa as s, Ia as c, J as l, Yi as u, _n as d, ln as f } from "../data/tongVan.kd.js";
import { a as p, o as m } from "../data/contentRef.kd.js";
import { dl as h, mo as g } from "../data/tinhVuc.kd.js";
import { _, d as v, f as y, g as b, h as x, r as S, s as C } from "../core/t.kd.js";
import { t as w } from "../data/names.kd.js";
var T = { dmgTakenPct: `ui.mod.dmgTakenLess`, pvpTakenPct: `ui.mod.pvpTakenLess` }, E = (e2) => _(T[e2] ?? `ui.mod.${p[e2]}`), D = (e2, t2) => T[e2] && t2 > 0 ? _(`ui.mod.${p[e2]}`) : E(e2), O = (e2) => !!T[e2], k = (e2) => m[e2];
function A(e2, t2, n2 = false) {
  let r2 = Math.abs(t2) < 0.01 ? 2 : 1;
  if (T[e2]) {
    if (n2) return t2 > 0 ? b(-t2 * 100) : `${v(-t2 * 100)}%`;
    let e3 = Number((-t2 * 100).toFixed(r2));
    return e3 < 0 ? b(e3) : y(e3);
  }
  return j(e2, t2, n2);
}
var j = (e2, t2, n2 = false) => {
  if (n2) return k(e2) ? b(t2 * 100) : x(t2);
  let r2 = Math.abs(t2) < 0.01 ? 2 : 1;
  return k(e2) ? b(Number((t2 * 100).toFixed(r2))) : x(t2 && !Math.round(t2) ? Number(t2.toFixed(Math.abs(t2) < 0.1 ? 2 : 1)) : Math.round(t2));
}, M = (e2, t2, n2 = false) => _(`ui.mod.line`, { name: D(e2, t2), v: T[e2] && t2 > 0 ? j(e2, t2, n2) : A(e2, t2, n2) }), N = [`longUy`, `lienKich`, `hanKhi`];
function P(t2, n2 = {}) {
  let r2 = i[t2];
  if (!r2) return ``;
  let o2 = [];
  return r2.stun ? o2.push(_(`ui.effRule.stun`)) : r2.root ? o2.push(_(`ui.effRule.root`)) : r2.silence && o2.push(_(`ui.effRule.silence`)), r2.dot && o2.push(_(`ui.effRule.dot`, { s: v((r2.tickMs ?? 1e3) / 1e3) })), r2.hot && o2.push(_(`ui.effRule.hot`, { pct: y(r2.hot * 100), s: v((r2.tickMs ?? 1e3) / 1e3) })), r2.shield && o2.push(_(`ui.effRule.shield`)), r2.mods && n2.mods !== false && o2.push(B(r2.mods).join(C()) + (r2.perStack ? ` ${_(`ui.effRule.perStack`)}` : ``)), N.includes(t2) ? o2.push(_(`ui.effRule.dynCap`)) : (r2.maxStacks ?? 1) > 1 ? o2.push(_(`ui.effRule.stacks`, { n: r2.maxStacks })) : r2.kind === `debuff` && o2.push(_(`ui.effRule.refresh`)), a.includes(t2) && o2.push(_(`ui.effRule.boss`, { pct: y(e * 100) })), o2.join(` · `);
}
var F = [`burn`, `poison`, `bleed`, `slow`, `root`, `stun`, `silence`, `charm`, `armorBreak`, `weaken`];
function I(e2) {
  let t2 = i[e2.effect];
  if (!t2) return ``;
  let n2 = t2.stun ? _(`ui.effRule.stun`) : t2.root ? _(`ui.effRule.root`) : t2.silence ? _(`ui.effRule.silence`) : t2.dot ? _(`ui.root.markDot`) : t2.mods ? B(t2.mods).join(C()) : ``;
  return _(`ui.root.markGist`, { rule: n2.charAt(0).toUpperCase() + n2.slice(1), s: v(Math.round(e2.durationMs / 100) / 10) });
}
var L = (e2) => F.filter((t2) => e2.includes(w.effect(t2))).map((e3) => `${w.effect(e3)}${S()}${P(e3)}`), R = (e2, t2, n2) => _(`ui.effRule.full`, { name: n2 && n2 !== w.effect(e2) ? _(`ui.effRule.alias`, { label: n2, name: w.effect(e2) }) : w.effect(e2), s: v(Math.round(t2 / 100) / 10), rule: P(e2) });
function z(e2, t2) {
  let n2 = t2 ? e2[t2 - 1].upTo + 1 : 1, r2 = e2[t2].upTo;
  return n2 === r2 ? _(`ui.activity.rankOne`, { n: n2 }) : _(`ui.activity.rankRange`, { from: n2, to: r2 });
}
var B = (e2) => Object.entries(e2).filter(([, e3]) => e3).map(([e3, t2]) => M(e3, t2));
function V(e2) {
  return Object.entries(e2).map(([e3, t2]) => ({ text: M(e3, t2, true), direction: Math.sign(O(e3) ? -t2 : t2) }));
}
function H(e2, t2, n2) {
  let i2 = r[e2]?.gem;
  return i2 ? V(h(i2, t2, n2)).map((e3) => e3.text).join(C()) : ``;
}
var U = (e2, t2, n2) => Object.entries(g(e2, t2, n2)).map(([e3, t3]) => M(e3, t3)).join(C());
function W(e2) {
  let t2 = Math.max(0, Math.round(e2 / 6e4)), n2 = Math.floor(t2 / 1440), r2 = Math.floor(t2 % 1440 / 60);
  return n2 ? r2 ? _(`ui.span.daysHours`, { d: n2, h: r2 }) : _(`ui.span.days`, { d: n2 }) : r2 ? t2 % 60 ? _(`ui.span.hours`, { h: r2, m: t2 % 60 }) : _(`ui.span.hoursOnly`, { h: r2 }) : _(`ui.span.minutes`, { m: t2 });
}
function G(e2) {
  let t2 = Math.max(0, Math.ceil(e2 / 1e3)), n2 = Math.floor(t2 / 86400), r2 = Math.floor(t2 % 86400 / 3600), i2 = Math.floor(t2 % 3600 / 60), a2 = t2 % 60;
  return n2 ? _(`ui.span.clockD`, { d: n2, h: r2, m: i2, s: a2 }) : r2 ? _(`ui.span.clockH`, { h: r2, m: i2, s: a2 }) : i2 ? _(`ui.span.clockM`, { m: i2, s: a2 }) : _(`ui.span.seconds`, { n: a2 });
}
var K = (e2, t2, n2) => () => ({ kind: `text`, text: _(`ui.why.need`, { item: e2, n: v(n2), have: v(t2) }) }), q = (...e2) => {
  let t2 = e2.find(([, e3, t3]) => e3 < t3);
  return t2 ? K(...t2) : void 0;
}, J = (e2, t2) => () => ({ kind: `text`, text: _(e2, t2) }), Y = (e2) => _(`ui.contest.name.${e2}`);
function X(e2, t2) {
  return f[e2].allLevels ? _(`ui.contest.tierAll`) : d[t2] ? _(`ui.contest.roomN`, { n: t2 + 1, of: d.length }) : ``;
}
function Z(e2) {
  let t2 = d[e2];
  return t2 ? `${w.level(t2[0])} – ${w.level(t2[1])}` : ``;
}
function Q(e2) {
  let r2 = /* @__PURE__ */ new Map();
  for (let i2 of e2) {
    let e3 = t(i2), a2 = r2.get(e3) ?? [];
    i2.periodMs > 864e5 && a2.push(n(i2)), r2.set(e3, a2);
  }
  return [...r2].map(([e3, t2]) => t2.length ? `${e3} (${t2.sort((e4, t3) => (e4 || 7) - (t3 || 7)).map((e4) => _(`ui.weekday.${e4}`)).join(C())})` : e3);
}
var $ = () => _(`ui.bosses.flRule`, { cap: 3, pct: s * 100, party: c * 100, mult: o.firstMult, chests: o.chestsPerDay, gap: 8, r2: l(2) * 100, r4: l(4) * 100, r11: l(11) * 100 }), ee = (e2, t2 = 1) => [...u(e2, t2).map((e3) => `${w.item(e3.id)}${e3.qty > 1 ? ` ×${v(e3.qty)}` : ``}`), ...e2.khoa ? [_(`ui.welfare.khoa`, { n: v(e2.khoa * t2) })] : [], ...e2.linhThach ? [_(`ui.quest.linhThach`, { n: v(e2.linhThach * t2) })] : []].join(` · `);
export { W as C, Q as S, J as T, E as _, R as a, z as b, $ as c, H as d, q as f, B as g, O as h, Z as i, M as l, D as m, Y as n, L as o, I as p, X as r, P as s, G as t, V as u, A as v, U as w, ee as x, K as y };
