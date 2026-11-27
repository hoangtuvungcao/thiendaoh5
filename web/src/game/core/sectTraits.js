// Thiên Kiếp Lục — src/game/core/sectTraits.js
import { an as e, in as t, on as n, wt as r } from "../data/nguyenThan.js";
import { Bh as i, fm as a } from "../data/maps.js";
import { _ as o, v as s } from "./i18nTranslator.js";
import { t as c } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { Q as l, ct as u, i as d, n as f, r as p, rt as m, tt as h } from "../ui/canvasFlexLayoutNode.js";
import { M as g, _ } from "../ui/pop.js";
import { a as v } from "../ui/scroll.js";
import { f as y } from "../ui/canvasButtonsAndInputs.js";
import { St as b, mt as x, yt as S } from "../ui/window.js";
import { ui as C } from "../data/itemsAndEquipmentCatalog.js";
import { t as w } from "../ui/pct.js";
import { t as T } from "../ui/prettyText.js";
var E = (e2) => {
  let n2 = r[e2];
  return [...new Map([t(n2.element, n2.variant), ...i(e2).filter((e3) => e3.type !== `passive` && e3.power).map((e3) => t(e3.element, e3.variant))].map((e3) => [e3.label, e3])).values()];
};
function D(e2, t2, n2, r2, i2, a2, o2 = 500) {
  let s2 = i2 ?? e2.fs(`sm`), c2 = new p(e2, { dir: `row`, align: `start`, gap: 8, pad: i2 ? [2, 0] : [5, 0] });
  c2.add(new p(e2, { pad: [s2 * 0.4 / e2.k, 2, 0, 2] })).add(new x(e2, {}, t2));
  let l2 = { px: s2, weight: o2, color: h.title, ...a2 && { ls: a2 } };
  return r2 ? c2.add(new T(e2, { shrink: 1 }, l2, n2, 1.3)).wrapTo(r2 - 21) : c2.add(new S(e2, { grow: 1 }, l2, n2, 1.3)), c2;
}
var O = class extends p {
  constructor(t2, i2, x2, T2 = {}) {
    super(t2, { dir: `col`, align: `stretch`, gap: 8, ...i2 });
    let O2 = r[x2], k = T2.cols === 2;
    if (T2.list !== false) {
      let e2 = k ? this.add(s.dev === `phone` && !T2.side ? new p(t2, { dir: `col`, align: `stretch`, gap: 8 }) : new b(t2, {}, `row`, [1, 1], 16)) : null;
      for (let [n2, r2, i3, a2, s2] of [[`ui.sectTraits.good`, `sparkles`, l.jade600, `success`, c.sectStrengths(x2)], [`ui.sectTraits.bad`, `bleeding-wound`, l.rose600, `danger`, c.sectWeaknesses(x2)]]) {
        let c2;
        e2 ? c2 = e2.add(new y(t2, {}, { label: o(n2), icon: r2, tone: i3, bare: true })).rows : (c2 = this.add(new p(t2, { dir: `col`, align: `stretch` })), c2.add(new g(t2, {}, { px: T2.fit?.head ?? t2.fs(`xs`), weight: T2.fit ? 800 : 700, color: u(i3, 60, l.navy900) }, 1.3, 0, o(n2))));
        for (let n3 of s2) c2.add(D(t2, a2, n3, e2 ? void 0 : T2.w, T2.fit?.text, T2.fit?.ls, T2.fit?.weight));
      }
    }
    let A = this.add(new C(t2, {}, { width: T2.w && !k ? () => T2.w : void 0, gap: 6, size: `fit` }));
    for (let e2 of E(x2)) {
      let n2 = a[e2.effect].color, r2 = T2.fit?.deep, i3 = A.add(new d(t2, { dir: `row`, align: `center`, pad: r2 ? r2.pad : [1, 8] }, `mark${n2}${r2 ? `d` : ``}`, { r: m.sm, fill: u(n2, r2 ? 30 : 18, `#ffffff`) }));
      i3.add(new f(t2, {}, { px: T2.fit?.mark ?? t2.fs(`md`), weight: r2 ? 800 : 700, color: r2 ? u(n2, 50, l.gold900) : u(n2, 70, l.navy900), ...T2.fit?.ls && { ls: T2.fit.ls } }, `${c.mark(e2)} ${w(e2.chance)}`)), i3.onTap(() => _(this.scene, v(i3), ``, c.markDesc(e2))), i3.sound = false;
    }
    A.add(new S(t2, {}, { px: T2.fit?.cycle ?? T2.fit?.mark ?? t2.fs(`md`), weight: 500, color: T2.fit ? h.title : h.sub, ...T2.fit?.ls && { ls: T2.fit.ls } }, o(`ui.sectTraits.cycle`, { a: c.element(O2.element), b: c.element(n(O2.element)), c: c.element(e(O2.element)) }), 1.3));
  }
};
export { E as n, O as t };
