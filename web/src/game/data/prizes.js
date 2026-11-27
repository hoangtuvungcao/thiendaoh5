// Thiên Kiếp Lục — src/game/data/prizes.js
import { _ as e, v as t } from "../core/t.kd.js";
import { Z as n, et as r, i, lt as a, n as o, nt as s, r as c, ut as l } from "../ui/node.kd.js";
import { S as u } from "../ui/pop.kd.js";
import { _ as d, c as f } from "../ui/controls.kd.js";
import { H as p, Lt as m, Z as h, _t as g, d as _, it as v, lt as y } from "../ui/window.kd.js";
import { di as b, ui as x } from "./item.kd.js";
import { a as S, i as C } from "./reward.kd2.js";
import { t as w } from "./collection.kd.js";
import { n as T } from "../ui/plate.kd.js";
import { t as E } from "../core/rankBadge.kd.js";
var D = [[n.gold200, n.gold500, n.gold800], [`#f7f9fc`, `#c9d3e3`, `#4f5d78`], [`#ffeede`, `#f0b886`, `#8a4a1c`], [`#e9fbfa`, `#8fd9d4`, `#226f6b`]];
function O(e2, t2, n2, r2) {
  let [a2, c2, u2] = D[Math.min(t2, 3)], d2 = new i(e2, { h: r2, minW: r2, dir: `row`, align: `center`, justify: `center`, pad: [0, Math.round(r2 * 0.2)], shrink: 0 }, `prz-rg-${Math.min(t2, 3)}`, { r: s.pill, fill: [[0, a2], [1, c2]], border: [2, `#ffffff`], inset: [[1.5, u2]], drop: [[2, 0, l(0.22)]] });
  return d2.add(new o(e2, {}, { px: v(e2, Math.round(r2 * 0.42)), weight: 900, color: u2 }, n2)), d2;
}
var k = (e2) => e2 ? { r: s.lg, fill: a(n.gold300, 0.3) } : null, A = (e2) => new u(e2, { h: 1 }, (e3, t2, n2) => {
  e3.fillStyle = `rgba(181,195,223,0.9)`;
  for (let r2 = 0; r2 < n2; r2 += 6 * t2) e3.fillRect(r2, 0, 3 * t2, Math.max(1, t2));
});
function j(a2, l2) {
  let D2 = a2.root, j2 = !t.narrow, M = j2 ? l2.cell ?? 44 : 36, N = a2.add(new c(D2, { dir: `col`, align: `stretch`, gap: j2 ? 8 : 6 })), P = l2.section ? l2.title ? h(N, l2.title) : void 0 : N.add(new x(D2, { pad: [0, 44, 0, 0] }, 8, 4));
  if (!l2.section && P && (P.add(new m(D2, `present`, j2 ? 32 : 26)), P.add(new o(D2, {}, { px: j2 ? v(D2, 25) : D2.fs(`xl`), weight: 800, color: n.rose700 }, l2.title)), l2.time)) {
    let e2 = y(D2, l2.time.tone ?? `live`);
    e2.text.text = l2.time.text, P.add(e2.seal);
  }
  if (l2.help && P && P.add(j2 ? new p(D2, {}, l2.help[0], l2.help[1], 26) : new f(D2, { w: 26, h: 26 }, l2.help[0], l2.help[1])), l2.note || l2.time && l2.section) {
    let e2 = N.add(new c(D2, { dir: `row`, align: `center`, gap: 6 }));
    if (l2.note ? (e2.add(new m(D2, `envelope`, j2 ? 20 : 16)), e2.add(new g(D2, { shrink: 1, grow: 1 }, { px: j2 ? v(D2, 15) : D2.fs(`xs`), weight: 600, color: r.body }, l2.note, 1.35))) : e2.add(new c(D2, { grow: 1 })), l2.time && l2.section) {
      let t2 = y(D2, l2.time.tone ?? `live`);
      t2.text.text = l2.time.text, e2.add(t2.seal);
    }
  }
  if (l2.cabinet && l2.cabinetArt) {
    let e2 = N.add(new w(D2, { dir: `col`, align: `stretch`, pad: j2 ? [10, 18] : [8, 10] }));
    e2.add(new _(D2, { abs: { x: 0, y: 0 } }, { url: l2.cabinetArt, r: s.lg, key: `prz-cab-${l2.cabinetArt}`, focus: [0.5, 0.55], over: (e3, t2, n2) => {
      let r2 = e3.createLinearGradient(0, 0, 0, n2);
      r2.addColorStop(0, `rgba(255,255,255,0.1)`), r2.addColorStop(1, `rgba(255,255,255,0.7)`), e3.fillStyle = r2, e3.fillRect(0, 0, t2, n2);
    } })), l2.cabinet(e2);
  } else l2.cabinet && l2.cabinet(N.add(T(D2, { dir: `col`, align: `stretch`, pad: j2 ? [8, 14] : [6, 8] })));
  let F = [], I = l2.rail === void 0 ? null : N.add(new c(D2, { dir: `row`, align: `stretch`, gap: j2 ? 6 : 4 }));
  if (I) {
    let e2 = l2.rail;
    I.add(new u(D2, { w: j2 ? 14 : 12, shrink: 0 }, (t2, r2, i2, a3) => {
      let o2 = i2 / 2, s2 = (e3) => (e3.y + e3.h / 2) * r2, c2 = F[0] ? s2(F[0]) : 6 * r2, l3 = e2 < 0 ? c2 : e2 < F.length ? s2(F[e2]) : a3 - 6 * r2;
      t2.lineCap = `round`, t2.lineWidth = 4 * r2, t2.strokeStyle = `rgba(181,195,223,0.9)`, t2.beginPath(), t2.moveTo(o2, c2), t2.lineTo(o2, a3 - 6 * r2), t2.stroke(), t2.strokeStyle = n.jade500, t2.beginPath(), t2.moveTo(o2, l3), t2.lineTo(o2, a3 - 6 * r2), t2.stroke(), F.forEach((i3, a4) => {
        let c3 = s2(i3), l4 = a4 === e2, u2 = (l4 ? 6 : 4) * r2;
        t2.beginPath(), t2.arc(o2, c3, u2, 0, Math.PI * 2), t2.fillStyle = l4 || a4 > e2 ? n.jade500 : `#ffffff`, t2.fill(), t2.lineWidth = 2 * r2, t2.strokeStyle = l4 ? `#ffffff` : a4 > e2 ? n.jade600 : `rgba(151,166,196,1)`, t2.stroke();
      }), e2 >= F.length && (t2.beginPath(), t2.arc(o2, a3 - 6 * r2, 6 * r2, 0, Math.PI * 2), t2.fillStyle = n.rose500, t2.fill(), t2.lineWidth = 2 * r2, t2.strokeStyle = `#ffffff`, t2.stroke());
    }));
  }
  let L = (I ?? N).add(new c(D2, { dir: `col`, align: `stretch`, ...I ? { grow: 1, shrink: 1, w: 0 } : {} }));
  if (l2.tiers.forEach((e2, n2) => {
    n2 && L.add(A(D2));
    let a3 = L.add(new i(D2, { dir: `col`, align: `stretch`, gap: 4, pad: j2 ? l2.section ? [3, 8] : [6, 8] : [5, 4] }, `prz-${e2.mine ? `on` : `off`}`, k(!!e2.mine)));
    F.push(a3), e2.mine && l2.onMine?.(a3);
    let o2 = a3.add(new c(D2, { dir: `row`, align: `center`, gap: j2 ? 12 : 8 })), s2 = j2 ? l2.section ? 34 : 44 : 36, u2 = e2.mark === void 0 ? void 0 : String(e2.mark);
    o2.add(new c(D2, { minW: Math.round(s2 * 2.2), dir: `row`, justify: `center`, align: `center`, shrink: 0 })).add(u2?.includes(`-`) ? O(D2, n2, u2, s2) : new E(D2, {}, s2, e2.place + 1, u2));
    let d2 = o2.add(new c(D2, { dir: `col`, align: `start`, gap: 2, ...l2.section || e2.lead ? { grow: 1, shrink: 1 } : { w: j2 ? 132 : 92, shrink: 0 } }));
    e2.lead ? d2.add(e2.lead) : d2.add(new g(D2, { maxWPct: 1 }, { px: j2 ? v(D2, 18) : D2.fs(`sm`), weight: 800, color: r.title }, e2.title, 1.2)), e2.sub && d2.add(new g(D2, { maxWPct: 1 }, { px: j2 ? v(D2, 13) : D2.fs(`xs`), weight: 600, color: r.sub }, e2.sub, 1.25));
    for (let t2 of e2.badges ?? []) d2.add(t2);
    let f2 = (l2.section && (!j2 || t.touch && !t.short && l2.rail !== void 0) ? a3.add(new c(D2, { dir: `row`, pad: [0, 0, 0, Math.round(s2 * 2.2) + (j2 ? 12 : 8)] })) : o2).add(new C(D2, { gap: l2.cellGap ?? (j2 ? 6 : 4), shrink: 1 }, e2.reward, M));
    S(f2.cells), e2.extra?.(o2), e2.tags && e2.tags(a3.add(new b(D2, { pad: [0, 0, 0, Math.round(s2 * 2.2) + (j2 ? 12 : 8)] }, { gap: 6, rowGap: 4 })));
  }), l2.me) {
    let t2 = N.add(new i(D2, { dir: `row`, align: `center`, gap: 10, pad: j2 ? [8, 12] : [6, 8] }, `prz-me`, k(true)));
    t2.add(new d(D2, {}, { text: e(`ui.guild.you`), color: n.rose600, solid: true })), t2.add(new g(D2, { shrink: 1, grow: 1 }, { px: j2 ? v(D2, 17) : D2.fs(`sm`), weight: 700, color: r.title }, l2.me, 1.3));
  }
  return N;
}
export { j as t };
