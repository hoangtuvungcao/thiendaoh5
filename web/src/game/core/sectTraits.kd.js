// Thiên Kiếp Lục — src/game/core/sectTraits.kd.js
import { an as e, in as t, on as n, wt as r } from "../data/nguyenThan.kd.js";
import { Hh as i, mm as a } from "../data/maps.kd.js";
import { _ as o, v as s } from "./t.kd.js";
import { t as c } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { Z as l, et as u, i as d, n as f, nt as p, r as m, st as h } from "../ui/node.kd.js";
import { M as g, _ } from "../ui/pop.kd.js";
import { a as v } from "../ui/scroll.kd.js";
import { f as y } from "../ui/controls.kd.js";
import { _t as b, bt as x, ft as S } from "../ui/window.kd.js";
import { di as C } from "../data/item.kd.js";
import { t as w } from "../ui/pct.kd.js";
import { t as T } from "../ui/prettyText.kd.js";
var E = (e2) => {
  let n2 = r[e2];
  return [...new Map([t(n2.element, n2.variant), ...i(e2).filter((e3) => e3.type !== `passive` && e3.power).map((e3) => t(e3.element, e3.variant))].map((e3) => [e3.label, e3])).values()];
};
function D(e2, t2, n2, r2, i2, a2, o2 = 500) {
  let s2 = i2 ?? e2.fs(`sm`), c2 = new m(e2, { dir: `row`, align: `start`, gap: 8, pad: i2 ? [2, 0] : [5, 0] });
  c2.add(new m(e2, { pad: [s2 * 0.4 / e2.k, 2, 0, 2] })).add(new S(e2, {}, t2));
  let l2 = { px: s2, weight: o2, color: u.title, ...a2 && { ls: a2 } };
  return r2 ? c2.add(new T(e2, { shrink: 1 }, l2, n2, 1.3)).wrapTo(r2 - 21) : c2.add(new b(e2, { grow: 1 }, l2, n2, 1.3)), c2;
}
var O = class extends m {
  constructor(t2, i2, S2, T2 = {}) {
    super(t2, { dir: `col`, align: `stretch`, gap: 8, ...i2 });
    let O2 = r[S2], k = T2.cols === 2;
    if (T2.list !== false) {
      let e2 = k ? this.add(s.dev === `phone` && !T2.side ? new m(t2, { dir: `col`, align: `stretch`, gap: 8 }) : new x(t2, {}, `row`, [1, 1], 16)) : null;
      for (let [n2, r2, i3, a2, s2] of [[`ui.sectTraits.good`, `sparkles`, l.jade600, `success`, c.sectStrengths(S2)], [`ui.sectTraits.bad`, `bleeding-wound`, l.rose600, `danger`, c.sectWeaknesses(S2)]]) {
        let c2;
        e2 ? c2 = e2.add(new y(t2, {}, { label: o(n2), icon: r2, tone: i3, bare: true })).rows : (c2 = this.add(new m(t2, { dir: `col`, align: `stretch` })), c2.add(new g(t2, {}, { px: T2.fit?.head ?? t2.fs(`xs`), weight: T2.fit ? 800 : 700, color: h(i3, 60, l.navy900) }, 1.3, 0, o(n2))));
        for (let n3 of s2) c2.add(D(t2, a2, n3, e2 ? void 0 : T2.w, T2.fit?.text, T2.fit?.ls, T2.fit?.weight));
      }
    }
    let A = this.add(new C(t2, {}, { width: T2.w && !k ? () => T2.w : void 0, gap: 6, size: `fit` }));
    for (let e2 of E(S2)) {
      let n2 = a[e2.effect].color, r2 = T2.fit?.deep, i3 = A.add(new d(t2, { dir: `row`, align: `center`, pad: r2 ? r2.pad : [1, 8] }, `mark${n2}${r2 ? `d` : ``}`, { r: p.sm, fill: h(n2, r2 ? 30 : 18, `#ffffff`) }));
      i3.add(new f(t2, {}, { px: T2.fit?.mark ?? t2.fs(`md`), weight: r2 ? 800 : 700, color: r2 ? h(n2, 50, l.gold900) : h(n2, 70, l.navy900), ...T2.fit?.ls && { ls: T2.fit.ls } }, `${c.mark(e2)} ${w(e2.chance)}`)), i3.onTap(() => _(this.scene, v(i3), ``, c.markDesc(e2))), i3.sound = false;
    }
    A.add(new b(t2, {}, { px: T2.fit?.cycle ?? T2.fit?.mark ?? t2.fs(`md`), weight: 500, color: T2.fit ? u.title : u.sub, ...T2.fit?.ls && { ls: T2.fit.ls } }, o(`ui.sectTraits.cycle`, { a: c.element(O2.element), b: c.element(n(O2.element)), c: c.element(e(O2.element)) }), 1.3));
  }
};
export { E as n, O as t };
