// Thiên Kiếp Lục — src/game/ui/mauPick.js
import { v as e } from "../core/i18nTranslator.js";
import "../hud/BossDamageRankingHud.js";
import { $ as t, dt as n, i as r, n as i, r as a, rt as o, tt as s } from "./canvasFlexLayoutNode.js";
import "./parts.js";
import { I as c } from "./pop.js";
import { at as l } from "./window.js";
var u = { r: o.lg, fill: [[0, `#ffffff`], [0.55, `#eef6fd`], [1, `#e4e8f6`]], border: [1.5, `#c6cddd`], inset: [[1, `rgba(255,255,255,0.9)`]], drop: [[2, 3, n(0.16)]] }, d = { r: o.lg, fill: [[0, `#fff8e2`], [0.5, `#fbedc9`], [1, `#ffe2a6`]], inset: [[1.5, `rgba(255,247,186,0.95)`]], drop: [[0, 9, `rgba(255,176,50,0.5)`]] };
function f(e2) {
  return e2 ? [`mau-pick-on`, d] : [`mau-pick-off`, u];
}
var p = { key: `mau-gold-rect-lt`, spec: { r: 8, lipCurve: true, inset: [[1, `rgba(255,252,215,0.95)`]], fill: [[0, `#fffac8`], [0.45, `#fde58e`], [1, `#fdb824`]], lip: [3, [[0, `#e69a1e`], [1, `#b27115`]]], drop: [[2.5, 3, `rgba(60,55,50,0.24)`]] } }, m = { key: `mau-line-pill`, spec: { r: o.pill, inset: [[1, `#ffffff`]], fill: [[0, `#ffffff`], [0.5, `#f9fbfe`], [1, `#eef3fa`]], shade: [0.42, `rgba(150,170,205,0.3)`], drop: [[1, 4, n(0.14)]] } }, h = (e2) => {
  let [t2, n2] = f(e2);
  return { key: t2, spec: n2 };
};
function g(e2, n2, r2, i2) {
  let a2 = /* @__PURE__ */ new WeakSet(), o2 = (a3) => c(`800 ${r2}px ${t}`, a3) / e2.k > (n2 - 6) / 2 - i2;
  return { span: (e3) => a2.has(e3) ? 2 : 1, long: o2, mark: (e3, t2) => (o2(t2) && a2.add(e3), e3), order: (e3, t2) => [...e3].sort((e4, n3) => +o2(t2(e4)) - o2(t2(n3))) };
}
function _(t2, n2, c2, u2, d2) {
  let f2 = e.narrow, p2 = new a(t2, { dir: `col`, align: `center`, gap: d2?.gap ?? 3, grow: 1, w: 0 });
  return p2.add(new r(t2, { dir: `row`, justify: `center`, pad: d2?.pad ?? (f2 ? [1, 8] : [2, 12]), minW: d2?.minW ?? (f2 ? 44 : 60) }, `mau-odds-${c2}`, { r: o.pill, fill: c2 })).add(new i(t2, {}, { px: d2?.pill ?? (f2 ? l(t2, 12.5) : t2.fs(`sm`)), weight: 800, color: `#ffffff` }, n2)), p2.add(new i(t2, {}, { px: d2?.pct ?? l(t2, f2 ? 15 : 17), weight: 800, color: s.title }, u2)), p2;
}
export { h as a, f as i, m as n, g as o, _ as r, p as t };
