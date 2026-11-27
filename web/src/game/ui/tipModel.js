// Thiên Kiếp Lục — src/game/ui/tipModel.js
import { in as e } from "../data/nguyenThan.js";
import { Ah as t, Ch as n, Fh as r, Mh as i, Nh as a, Ph as o, Th as s, Uc as c, Us as l, em as u, gh as d, jh as f, kh as p, ph as m } from "../data/maps.v2.js";
import { qr as h, ri as g, yi as _ } from "../data/tongVan.v2.js";
import { F as v, N as y, P as b, R as x } from "../data/contentRef.v2.js";
import { hr as S, pr as C } from "../data/activityDrops.v2.js";
import { n as w } from "../data/traits.v2.js";
import { _ as T, d as E } from "../core/t.js";
import { c as D, r as O, u as k } from "../core/gameSessionStore.js";
import { t as A } from "../data/names.js";
import { a as j } from "../data/shared.v2.js";
import { Ci as M, Di as N, Si as P, Ti as F } from "../network/net.v2.js";
import { a as I, l as L, s as R, t as z } from "./copy.v2.js";
import { o as B } from "../core/palette.js";
import { n as V, t as H } from "./pct.v2.js";
function U(c2, l2) {
  if (c2 === `daoVuc`) return W();
  let h2 = M(c2);
  if (!h2) return null;
  let g2 = l2 && v(l2.id) === c2 ? b(l2) : F(c2), _2 = Math.max(1, g2), D2 = g2 ? y[c2] || x[c2] ? T(`ui.tip.skillLevel`, { n: g2, max: h2.maxLevel }) : T(`ui.tip.skillTier`, { n: g2, max: h2.maxLevel }) : y[c2] ? T(`ui.tip.noArtifact`) : x[c2] ? T(`ui.skill.legendNotPicked`) : T(`ui.tip.notLearned`), k2 = y[c2] ? T(`ui.tip.artifactSkill`) : x[c2] ? T(`ui.skill.legend`) : h2.basic ? T(`ui.skill.type.basic`) : h2.type === `passive` ? T(`ui.skill.type.passive`) : h2.type === `ultimate` ? T(`ui.skill.type.ultimate`) : T(`ui.skill.type.active`), N2 = [{ text: A.skillDesc(c2), tone: `muted` }];
  if (h2.power && N2.push({ text: T(`ui.tip.power`, { pct: H(r(h2, _2)) }) + (h2.hits ? T(`ui.tip.hits`, { n: h2.hits }) : ``) + (g2 && g2 < h2.maxLevel ? T(`ui.tip.powerNext`, { pct: H(r(h2, _2 + 1)) }) : ``), tone: l2 ? `accent` : void 0 }), h2.zone) {
    let e2 = h2.zone.power;
    N2.push({ text: `${T(`ui.tip.power`, { pct: H(e2 * t(h2, _2)) })} ${T(`ui.tip.every`, { n: E(h2.zone.tickMs / 1e3) })}${g2 && g2 < h2.maxLevel ? T(`ui.tip.powerNext`, { pct: H(e2 * t(h2, _2 + 1)) }) : ``}` });
  }
  if (h2.basic && N2.push({ text: `${T(`ui.skill.stat.pen`)} ${H(d(h2, _2))} · ${T(`ui.skill.stat.finisher`, { n: h2.basic.combo })} ×${E(h2.basic.finisher)}` }), h2.heal && N2.push({ text: T(`ui.tip.heal`, { pct: V(f(h2, _2)) }), tone: l2 ? `success` : void 0 }), h2.passive) {
    for (let [e2, t2] of Object.entries(n(h2, _2))) N2.push({ text: L(e2, t2) });
    h2.passive.lowHp && N2.push({ text: T(`ui.tip.lowHp`, { pct: H(S) }), tone: `faint` }), h2.passive.fullHp && N2.push({ text: T(`ui.tip.fullHp`, { pct: H(C) }), tone: `faint` }), h2.passive.vs && N2.push({ text: T(`ui.tip.vs`, { pct: V(s(h2, _2)), list: h2.passive.vs.ids.map((e2) => A.effect(e2)).join(` / `) }) }), (h2.passive.procs ?? []).forEach((e2, t2) => {
      N2.push({ text: `⚡ ${A.skillProc(c2, t2, e2.desc)}`, tone: `warn` }), e2.effect && u[e2.effect.id] && N2.push({ text: I(e2.effect.id, e2.effect.durationMs ?? 0), tone: `faint` });
    });
  }
  for (let e2 of h2.effects ?? []) N2.push({ text: u[e2.id] ? `${I(e2.id, P(e2, _2))}${e2.chance ? ` (${H(e2.chance)})` : ``}` : e2.id });
  if (h2.type !== `passive` && (h2.power || h2.zone || h2.meteors)) {
    let t2 = e(h2.element, h2.variant);
    N2.push({ text: T(`ui.tip.affinity`, { pct: H(t2.chance), label: A.mark(t2) }), tone: u[t2.effect].color }), N2.push({ text: I(t2.effect, t2.durationMs, A.mark(t2)), tone: `faint` });
  }
  if (h2.type !== `passive` && N2.push({ text: T(`ui.tip.mp`, { mp: o(h2, _2, j(O)), cd: E(Math.round(p(h2, O.stats?.cdr ?? 0) / 100) / 10) }) + (h2.castMs ? T(`ui.tip.cast`, { n: E(h2.castMs / 1e3) }) : ``), tone: `faint` }), m[c2]) {
    let e2 = w(h2, g2);
    e2.length && N2.push({ text: T(`ui.tip.traits`, { list: e2.map((e3) => T(`ui.trait.${e3}`)).join(` · `) }), tone: `accent` });
    let t2 = i(h2, O.realm ?? 0);
    g2 && g2 < h2.maxLevel && N2.push({ text: g2 < t2 ? T(`ui.tip.nextCost`, { n: a(h2, g2 + 1) }) : T(`ui.tip.capNow`, { cap: t2, max: h2.maxLevel }), tone: `faint` });
  }
  return y[c2] ? N2.push({ text: `${T(g2 ? `ui.tip.artifactLevelNote` : `ui.tip.artifactWear`)} · ${T(`ui.tip.maxLevel`, { n: 5 })}`, tone: `muted` }) : g2 || N2.push({ text: T(`ui.tip.unlockAtLevel`, { level: A.levelShort(h2.unlock) }), tone: `muted` }), { head: { icon: h2.icon, tint: h2.type === `ultimate` ? `#e09a18` : void 0, title: A.skill(c2), right: D2, band: h2.type === `ultimate` ? `#f2b134` : void 0, sub: T(`ui.tip.skillMeta`, { kind: k2, el: h2.variant ? A.variant(h2.variant) : A.element(h2.element) }) }, lines: N2 };
}
function W() {
  let e2 = O.dv, t2 = M(g);
  if (!e2 || !t2?.zone) return null;
  let n2 = _(e2), r2 = [{ text: A.effectDesc(h[e2.el].id), tone: `muted` }];
  return e2.el2 && n2.sub && r2.push({ text: T(`ui.dv.subLine`, { name: N(e2.el2), n: n2.sub }), tone: `accent` }), r2.push({ text: T(`ui.dv.skillStats`, { r: E(t2.zone.radius), s: E(t2.zone.durationMs / 1e3), n: n2.main + n2.sub }) }), r2.push({ text: T(`ui.dv.bossHalf`), tone: `faint` }), r2.push({ text: T(`ui.tip.mp`, { mp: 0, cd: E(Math.round(p(t2, O.stats?.cdr ?? 0) / 100) / 10) }), tone: `faint` }), { head: { icon: t2.icon, title: N(e2.el), right: T(`ui.dv.tierN`, { n: e2.br + 1 }), sub: T(`ui.tl.tab.daoVuc`) }, lines: r2 };
}
function G(e2, t2, n2) {
  let r2 = u[e2];
  if (!r2) return null;
  let i2 = [{ text: A.effectDesc(e2), tone: `muted` }];
  if (r2.mods) for (let [e3, n3] of Object.entries(r2.mods)) i2.push({ text: L(e3, n3 * (r2.perStack ? t2 : 1)) });
  let a2 = R(e2, { mods: false });
  return a2 && i2.push({ text: a2, tone: `faint` }), { head: { icon: r2.icon, iconColor: r2.color, tint: r2.kind === `debuff` ? `#e04040` : void 0, title: `${A.effect(e2)}${t2 > 1 ? ` ×${t2}` : ``}`, titleColor: r2.color, band: r2.color, right: r2.aura ? void 0 : () => z(n2 - k()) }, lines: i2 };
}
function K(e2) {
  let t2 = l[e2];
  if (!t2) return null;
  let n2 = t2.fixedRarity ?? 0, r2 = B({ uid: ``, id: e2, qty: 1, q: n2, plus: 0, aff: [] }) ?? c(n2).color;
  return { head: { icon: t2.icon, title: A.item(e2), titleColor: r2, band: r2, right: `×${E(D(e2))}` }, lines: [{ text: A.itemDesc(e2), tone: `muted` }] };
}
export { G as n, U as r, K as t };
