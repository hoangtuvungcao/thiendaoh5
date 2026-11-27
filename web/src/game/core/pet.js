// Thiên Kiếp Lục — src/game/core/pet.js
import { gp as e, lp as t, up as n, zp as r } from "../data/maps.kd.js";
import { Dd as i, Sd as a, bd as o } from "../data/tongVan.kd.js";
import { n as s } from "../data/artIndex.kd.js";
import { _ as c, d as l, p as u, v as d } from "./t.kd.js";
import { d as f, u as p } from "./uiScale.kd.js";
import { t as m } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { _ as h, v as g } from "../ui/copy.kd.js";
import { L as _, R as v } from "./assets.kd.js";
import { F as y, P as b, V as x, Z as S, et as C, i as w, j as T, n as E, nt as D, r as O, st as k, ut as ee } from "../ui/node.kd.js";
import { M as te, N as A, k as j } from "../ui/pop.kd.js";
import { B as M } from "../ui/controls.kd.js";
import { Lt as ne, _t as N, c as re, nt as P, rt as F } from "../ui/window.kd.js";
import { Ot as ie } from "../data/item.kd.js";
import { t as ae } from "./art.kd.js";
import { v as oe } from "../ui/tipModel.kd.js";
import { T as se, Y as ce, et as le, m as ue, v as de } from "../data/companion.kd.js";
import { a as fe, c as pe, i as me, u as I } from "./soPage.kd.js";
import { t as L } from "./divine.kd.js";
var he = `#c97a3e`, R = (e2, t2, n2) => b(e2, d.narrow ? n2 : t2) ?? F((d.narrow ? n2 : t2) / p(), e2), z = (e2, t2) => {
  let n2 = d.narrow ? t2 : e2;
  return y(n2) ?? n2 * x() / f() * T(n2);
}, B = (e2) => ({ px: z(16, 13), h: R(e2, 26, 18) });
function V(e2, t2, n2, i2) {
  let a2 = t2.add(new O(e2, { dir: `col`, align: `stretch`, gap: R(e2, 8, 6) })), o2 = U(e2, a2, n2, void 0, () => a2.w || t2.w || 320, true);
  i2 && r(i2.skill) && (a2.add(new O(e2, { dir: `row`, pad: [R(e2, 4, 4), 0, 0, 0] })).add(I(e2, `${c(`ui.companion.god.title`)} · ${m.petSkill(i2.skill)} · ${i2.rank}`, o2, B(e2))), a2.add(new N(e2, {}, { px: z(14, 11), weight: 500, color: C.body }, L(i2.skill, i2.rank))));
}
function H(e2, t2, n2) {
  let r2 = e2.scene;
  M(r2, { x: r2.scale.width / 2, y: r2.scale.height / 2, w: 0, h: 0 }, { title: c(`ui.inspect.pet`), icon: `paw-heart`, width: 480 }, (e3, r3, i2, a2) => {
    e3.lay.gap = 0;
    let o2 = e3.add(new O(i2, { dir: `col`, align: `stretch`, gap: R(i2, 8, 8) }));
    U(i2, o2, t2, n2, () => o2.w || a2, d.narrow, d.short);
  });
}
function U(r2, f2, p2, y2, b2, x2, T2 = false) {
  let M2 = t[p2.sp], F2 = pe(p2), L2 = d.narrow, V2 = ue(n[p2.apt]?.color), H2 = (e2, t2) => x2 && !L2 ? Math.max(z(e2, t2), r2.fs(`sm`)) : z(e2, t2), U2 = (e2, t2, n2 = true) => e2.add(new O(r2, { dir: `row`, pad: [n2 ? R(r2, 8, 8) : 0, 0, R(r2, 4, 4), 0] })).add(I(r2, t2, F2, B(r2))), W = L2 && !T2, ge = R(r2, 11, 5), G = f2.add(new O(r2, { dir: T2 ? `col` : `row`, align: `center`, gap: ge })), K = Math.min(R(r2, 173, 126), W ? Math.floor(b2() * 0.33) : 1 / 0);
  G.add(new me(r2, K, F2, Math.round(K * 0.07), fe(p2.apt))).body.add(new ae(r2, { w: Math.round(K * 0.9), h: Math.round(K * 0.86) }, v(p2, true), { pos: [0.5, 1] }));
  let q = G.add(new O(r2, { dir: `col`, align: `stretch`, gap: R(r2, 5, 4), ...T2 ? { w: b2() } : { grow: 1, shrink: 1, w: 0 } }));
  q.add(new N(r2, {}, { px: z(26, 22), weight: 900, color: F2.ink }, m.petName(p2), 1.15));
  let _e = [p2.name && p2.name !== m.companion(p2.sp) ? p2.evo ? m.petEvo(p2.sp) : m.companion(p2.sp) : ``, y2 ? c(`ui.rank.petOwner`, { name: y2 }) : ``].filter(Boolean).join(` · `);
  _e && q.add(new N(r2, {}, { px: z(16, 11.5), weight: 700, color: C.sub }, _e, 1.2));
  let ve = q.add(new O(r2, { dir: `row`, align: `center`, gap: R(r2, 10, 7) })), [ye, be] = L2 ? [[[0, k(V2, 40, `#ffffff`)], [1, k(V2, 62, `#ffffff`)]], k(V2, 28, S.ink900)] : [F2.tag, F2.ink];
  if (ve.add(new w(r2, { dir: `row`, align: `center`, justify: `center`, shrink: 0, pad: [0, R(r2, 18, 12)], h: R(r2, 28, 21) }, `ipet-apt-${L2 ? V2 : F2.tag}`, { r: D.pill, fill: ye })).add(new E(r2, {}, { px: z(17, 13), weight: 800, color: be }, u({ $: `petApt`, id: p2.apt }))), p2.star) {
    let e2 = ve.add(new O(r2, { dir: `row`, gap: 1 }));
    for (let t2 = 0; t2 < p2.star; t2++) e2.add(new E(r2, {}, { px: z(22, 17), weight: 900, color: `#ffd23f`, halo: `#c8891c`, stroke: 2 }, `★`));
  }
  let xe = { px: z(17, 12.5), icon: R(r2, 24, 17), h: R(r2, 32, 22), pad: [0, R(r2, 14, 10), 0, R(r2, 7, 5)], gap: R(r2, 6, 5) }, Se = q.add(new O(r2, { dir: `row`, align: `center`, gap: R(r2, 8, 10) }));
  M2 && Se.add(P(r2, se[M2.role], c(`ui.companion.role.${M2.role}`), {}, `md`, xe)), M2?.element && Se.add(P(r2, oe[M2.element], m.element(M2.element), {}, `md`, xe));
  let Ce = c(`ui.companion.level`, { n: p2.lv }), we = `${c(`ui.rank.petPower`)} ${l(o(p2))}`, J = z(18.5, 14), Y = (e2) => e2.replace(/ /g, ` `);
  if (L2) {
    let e2 = (W ? f2 : q).add(new O(r2, { dir: `row`, align: `center`, justify: `between`, gap: 6 }));
    e2.add(new E(r2, {}, { px: J, weight: 900, color: C.title }, Ce)), e2.add(new E(r2, { shrink: 1 }, { px: J, weight: 900, color: C.title }, we));
  } else q.add(new N(r2, {}, { px: J, weight: 900, color: C.title }, `${Y(Ce)} · ${Y(we)}`, 1.2));
  let Te = R(r2, 6, 8), X = Math.round(Math.min(R(r2, 191, 191), b2() * 0.42)), Ee = () => x2 ? b2() : b2() - X - Te, De = f2.add(new O(r2, { dir: x2 ? `col` : `row`, align: x2 ? `stretch` : `start`, gap: Te, pad: [R(r2, 4, 2), 0, 0, 0] })), Z = De.add(new O(r2, { dir: `col`, align: `stretch`, gap: 0, ...x2 ? {} : { w: X, shrink: 0 } })), Q = x2 ? Z : De.add(new O(r2, { dir: `col`, align: `stretch`, gap: R(r2, 8, 6), grow: 1, shrink: 1, w: 0 })), Oe = () => {
    let e2 = Object.entries(ce(p2)).filter(([, e3]) => e3);
    if (e2.length) {
      U2(Z, c(`ui.companion.masterBuff`), false);
      for (let [t2, n2] of e2) {
        let e3 = R(r2, 6, 12), i2 = Math.round(R(r2, 19, 15)), a2 = R(r2, 2, 21), o2 = R(r2, 8, 23), s2 = H2(10.5, 10.5), c2 = Z.add(new O(r2, { dir: `row`, align: `center`, gap: e3, minH: R(r2, 22.5, 19.5), pad: [0, a2, 0, o2] }));
        c2.add(new ne(r2, ie[t2] ?? `sparkles`, i2));
        let l2 = c2.add(new E(r2, { grow: 1, shrink: 1 }, { px: s2, weight: 800, color: C.sub }, h(t2))), u2 = c2.add(new E(r2, { shrink: 0 }, { px: H2(12.5, 12.5), weight: 800, color: C.up }, g(t2, n2)));
        u2.measure(), A(l2, s2, (x2 ? b2() : X) - o2 - a2 - i2 - 2 * e3 - u2.mw, 0.75);
      }
    }
  }, ke = () => {
    U2(Z, c(`ui.companion.innate`));
    let e2 = (e3, t3, n3) => {
      let i2 = Z.add(new O(r2, { dir: `row`, align: `start`, gap: R(r2, 10, 12), pad: [R(r2, 4, 4), 0, 0, R(r2, 2, 10)] }));
      i2.add(e3);
      let a2 = i2.add(new O(r2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, w: 0 }));
      a2.add(new E(r2, {}, { px: H2(13, 12.5), weight: 800, color: C.title }, t3)), a2.add(new N(r2, {}, { px: H2(11, 10.3), weight: 500, color: C.body }, n3, 1.2));
    }, t2 = Math.round(R(r2, 51, 46)), n2 = new j(r2, {}, t2);
    if (n2.setIcon(`thien-phu`), n2.tint = p2.evo ? S.gold500 : S.jade500, e2(n2, m.petInnate(p2.sp), m.petInnateDesc(p2.sp)), M2?.ult) {
      let n3 = new j(r2, {}, t2);
      n3.setIcon(`​`), de(n3, s(_(p2)), 0.86), n3.tint = S.gold500, e2(n3, `${m.petUlt(p2.sp)} · ${c(`ui.companion.ultTag`)}`, m.petUltDesc(p2.sp));
    }
  }, $ = () => {
    let t2 = (p2.skills ?? []).filter((t3) => e[t3]);
    if (U2(Q, c(`ui.companion.skills`, { n: t2.length, max: i(p2) }), x2), !t2.length) {
      Q.add(new E(r2, {}, { px: z(15, 12), weight: 600, color: C.sub }, c(`ui.rank.petNoSkill`)));
      return;
    }
    let n2 = L2, o2 = R(r2, 4, 10), s2 = Q.add(new re(r2, n2 ? { pad: [R(r2, 0, 4), 0, 0, R(r2, 0, 6)] } : {}, { cols: 2, gap: o2, rowGap: R(r2, 8, 14), width: () => Ee() - (n2 ? R(r2, 0, 6) : 0) })), l2 = (Ee() - (n2 ? R(r2, 0, 6) : 0) - o2) / 2;
    for (let i2 of t2) {
      let t3 = a(p2, i2), o3 = e[i2], u2 = n2 ? 0 : R(r2, 5, 0), d2 = s2.add(new w(r2, { dir: `row`, align: `start`, gap: R(r2, 5, 9), pad: u2 }, n2 ? `` : `ipet-skill`, n2 ? null : { r: D.lg, fill: [[0, `#f6f8fb`], [1, `#eef2f8`]], drop: [[1, 2, ee(0.1)]] })), f3 = Math.round(R(r2, 46, 36)), h2 = d2.add(new j(r2, {}, f3));
      h2.setIcon(o3.icon ?? ``), h2.tint = o3.kind === `passive` ? S.jade500 : he, t3 > 1 && !n2 && (h2.star = t3);
      let g2 = d2.add(new O(r2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1, w: 0 })), _2 = g2.add(new O(r2, { dir: `row`, align: `center`, gap: R(r2, 4, 6) })), v2 = H2(11.5, 11.5), y3 = _2.add(new te(r2, { shrink: 1 }, { px: v2, weight: 800, color: C.title }, 1.15, 2, m.petSkill(i2))), b3 = t3 > 1 && n2 ? new E(r2, { shrink: 0 }, { px: z(14, 13), weight: 900, color: `#ffd23f`, halo: `#c8891c`, stroke: 2 }, `★${t3}`) : null;
      b3?.measure();
      let x3 = l2 - f3 - R(r2, 5, 9) - 2 * u2 - (b3 ? b3.mw + R(r2, 4, 6) : 0);
      A(y3, v2, x3, 0.75), y3.setWrap(x3);
      let T3 = x3, k2 = _2.arrange.bind(_2);
      _2.arrange = (e2, t4, n3, i3) => {
        let a2 = n3 - (b3 ? b3.mw + R(r2, 4, 6) : 0);
        n3 > 0 && Math.abs(a2 - T3) > 0.5 && (T3 = a2, y3.style({ px: v2 }), A(y3, v2, a2, 0.75), y3.setWrap(a2)), k2(e2, t4, n3, i3);
      }, b3 && _2.add(b3), g2.add(new E(r2, {}, { px: H2(10, 10), weight: 600, color: C.sub }, o3.kind === `passive` ? c(`ui.companion.skillPassive`) : c(`ui.companion.skillActive`))), g2.add(new N(r2, { maxW: Math.max(50, l2 - f3 - R(r2, 5, 9) - 2 * u2) }, { px: H2(10, 10), weight: 600, color: C.body }, le(i2, t3), 1.2));
    }
  };
  return Oe(), x2 ? ($(), ke()) : (ke(), $()), F2;
}
export { H as n, V as t };
