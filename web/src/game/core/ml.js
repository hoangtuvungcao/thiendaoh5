// Thiên Kiếp Lục — src/game/core/ml.js
import { Hs as e, Ws as t, ls as n, ps as r, rs as i } from "../data/tinhVuc.js";
import { n as a, o } from "../data/artIndex.js";
import { _ as s, v as c } from "./i18nTranslator.js";
import "../data/shared.js";
import { n as l } from "../engine/motion.js";
import "./assets.js";
import { Q as u, a as d, ct as f, dt as p, i as m, n as h, r as g, rt as _, tt as v } from "../ui/canvasFlexLayoutNode.js";
import { S as y, k as b, t as x } from "../ui/pop.js";
import { O as S, _ as ee } from "../ui/canvasButtonsAndInputs.js";
import { J as C, d as w, kt as T } from "../ui/window.js";
import { Dt as E } from "../data/itemsAndEquipmentCatalog.js";
import { t as D } from "./art.js";
import { T as O } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as k, i as A } from "../ui/pct.js";
import { E as j, r as te } from "../data/cultivationFormulasCatalog.js";
import { G as M, H as N, W as P, h as F, v as ne, y as re } from "../data/companion.js";
import { A as I, F as ie, H as ae, P as L, V as R, X as z, Y as B, b as V, x as H } from "../shared/upA.js";
import { i as U, l as W, o as G, r as K, s as q } from "./soPage.js";
var oe = (e2) => f(F(e2), 55, u.ink900), J = (e2, t2) => ({ name: R(e2), val: ae(e2, t2), r: e2.r, red: i(e2), icon: $(e2.k) });
function se(e2, t2, n2, r2) {
  let l2 = I() || c.short, d2 = l2 ? Math.round(V(e2, 40, 49)) : c.narrow ? 46 : 56, f2 = new g(e2, { dir: `col`, align: `center`, gap: l2 ? V(e2, 2, 3) : 1 }), y2 = f2.add(new b(e2, {}, d2));
  y2.plate = O(t2.q), y2.tint = F(B(t2.q));
  let x2 = n2.selected;
  typeof x2 == `function` ? T(y2, () => {
    y2.selected = x2();
  }) : y2.selected = x2, n2.worn && (y2.mark = `check-mark`), n2.fresh && (y2.corner = s(`ui.item.new`)), o(`ml/wheel-${t2.q}`) ? re(y2, a(`ml/wheel-${t2.q}`), 0.84) : y2.setIcon(`menh-luan`), y2.onTap(() => r2(f2));
  let S2 = t2.lines.filter(i).length;
  return S2 && y2.add(new h(e2, { abs: l2 ? { r: 3, b: 0 } : n2.worn ? { x: 4, y: 2 } : { r: 4, y: 2 } }, { px: e2.fs(`md`), weight: 900, color: v.down, halo: `#ffffff`, stroke: 3, shadowY: 0 }, String(S2))), (l2 ? f2 : y2.add(new g(e2, { abs: { x: -16, b: -4 }, w: d2 + 32, dir: `row`, justify: `center` }))).add(new m(e2, { dir: `row`, pad: [0, l2 ? V(e2, 6, 7) : 6] }, `ml-cell-n`, { r: _.pill, fill: u.navy800, drop: [[1, 2, p(0.25)]] })).add(new h(e2, {}, { px: l2 ? H(e2, 11, 12) : e2.fs(`xs`), weight: 800, color: `#ffffff` }, s(`ui.ml.linesN`, { n: t2.lines.length }))), f2;
}
var ce = (e2, t2) => new w(e2, {}, I() ? { cols: 5, gap: V(e2, 0, 4), rowGap: V(e2, 0, 9), stretch: true, width: t2 } : c.short ? { min: L(e2, 64), gap: L(e2, 4), rowGap: L(e2, 8), stretch: true, width: t2 } : { min: 72, gap: 6, rowGap: 8, stretch: false, width: t2 });
function Y(e2, t2 = false) {
  let n2 = t2 ? `wheel` : `ring`;
  for (; e2 > 0; e2--) if (o(`ml/${n2}-${e2}`)) return `ml/${n2}-${e2}`;
  return ``;
}
function X(e2, t2, n2, r2, i2, o2, s2) {
  let c2 = Math.round(s2?.s ?? Math.min(n2 * 0.78, r2 * 0.55)), u2 = t2.add(new g(e2, { abs: { x: n2 / 2, y: r2 * (s2?.y ?? 0.4) }, w: 0, h: 0 }));
  if (!i2) return u2;
  let f2 = u2.add(new d(e2, { abs: { x: -c2 / 2, y: -c2 / 2 }, w: c2, h: c2 }).src(`ui:${i2}`, a(i2)));
  if (o2 && !l()) {
    f2.img.setRenderNodeRole(`BatchHandler`, `BatchHandlerQuadSingle`);
    let t3 = e2.scene.tweens.add({ targets: f2.img, angle: 360, duration: 4e4, repeat: -1 });
    f2.img.once(`destroy`, () => t3.remove());
  }
  return u2;
}
function Z(e2, t2, n2 = 0, r2 = false) {
  let i2 = ie(e2)?.grade, l2 = i2?.s ?? (c.narrow ? 44 : 50), u2 = new Q(e2, t2, l2);
  for (let t3 of [1, 2, 3, 4, 5]) {
    let c2 = o(`ml/wheel-${t3}`) ? new D(e2, { w: l2 * 0.86, h: l2 * 0.86 }, a(`ml/wheel-${t3}`)) : void 0, d2 = u2.add(new g(e2, { dir: `col`, align: `center`, gap: i2?.gap ?? 2 }));
    d2.add(new C(e2, {}, { size: l2, node: c2, icon: c2 ? void 0 : `menh-luan`, face: c2 ? `none` : `sky`, sel: t3 === n2, lock: r2, label: z(t3), labelPx: i2?.pill, labelPad: i2?.pillPad })), d2.add(new h(e2, {}, { px: i2?.lines ?? e2.fs(`xs`), weight: 700, color: v.body }, s(`ui.ml.linesN`, { n: t3 })));
  }
  return u2;
}
function le(e2, t2, n2 = 0) {
  let r2 = I(), i2 = Math.round(V(e2, 46, 32.5)), c2 = new Q(e2, t2, i2, r2 ? void 0 : [`rgba(186,198,220,0.9)`, `rgba(186,198,220,0.9)`], r2 ? 4 : 2);
  for (let t3 of [1, 2, 3, 4, 5]) {
    let r3 = o(`ml/wheel-${t3}`) ? new D(e2, { w: i2 * 0.86, h: i2 * 0.86 }, a(`ml/wheel-${t3}`)) : void 0, l2 = c2.add(new g(e2, { dir: `col`, align: `center`, gap: V(e2, 0, 1) }));
    l2.add(new C(e2, {}, { size: i2, node: r3, icon: r3 ? void 0 : `menh-luan`, face: r3 ? `none` : `sky`, sel: t3 === n2, label: z(t3), labelPx: H(e2, 14, 12.3), labelPad: [0, V(e2, 5, 4)] })), l2.add(new h(e2, {}, { px: H(e2, 13.5, 12.3), weight: 600, color: v.body }, s(`ui.ml.linesN`, { n: t3 })));
  }
  return c2;
}
var Q = class extends g {
  rail;
  width;
  s;
  rh;
  constructor(e2, t2, n2, r2 = [u.gold300, u.gold500], i2 = 4) {
    super(e2, { dir: `row`, align: `start`, justify: `between` }), this.width = t2, this.s = n2, this.rh = i2, this.rail = this.add(new y(e2, { abs: { x: 0, y: 0 }, w: 10, h: i2 }, (e3, t3, n3, i3) => {
      let a2 = e3.createLinearGradient(0, 0, 0, i3);
      a2.addColorStop(0, r2[0]), a2.addColorStop(1, r2[1]), e3.fillStyle = a2, e3.fillRect(0, 0, n3, i3);
    }));
  }
  intrinsic() {
    return this.lay.w = this.width(), super.intrinsic();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = n2 - this.s;
    this.rail.lay.w = Math.max(1, i2), this.rail.lay.abs = { x: this.s / 2, y: this.s / 2 - this.rh / 2 }, this.rail.measure(), this.rail.update(String(Math.round(i2))), super.arrange(e2, t2, n2, r2);
  }
}, $ = (e2) => E[e2] ?? E[e2 === `atk` ? `patk` : e2.replace(/Pct$/, ``)];
function ue(i2, a2, o2, l2) {
  let d2 = o2.worn;
  if (!d2) return;
  let f2 = c.narrow, p2 = G(F(B(d2.q), `#9b7fe0`));
  S(i2, a2, (i3, a3, c2) => {
    i3.lay.gap = 8;
    let y2 = f2 ? 176 : 200, b2 = c2.fs(`x3`) * (f2 ? 1.3 : 1), x2 = c2.fs(`lg`) * (f2 ? 1.2 : 1), S2 = i3.add(new K(c2, { dir: `col`, align: `stretch`, gap: 6, pad: [2, 0, 2, 0] }, { edge: () => [0, 0, 0, 0], tint: p2, clouds: [`bl`], cloudW: f2 ? 64 : 84 }));
    S2.paperOn = false, q(c2, S2.add(new g(c2, { dir: `col`, align: `stretch`, pad: [0, f2 ? 28 : 36, 0, f2 ? 28 : 36] })), s(`ui.ml.named`, { q: z(d2.q) }), p2, b2, { orn: `wheel`, knot: b2 * 1.8 }), S2.add(new g(c2, { dir: `row`, justify: `center` })).add(new m(c2, { dir: `row`, align: `center`, h: Math.round(x2 * 1.9), pad: [0, 14] }, `so-sub-${p2.tag}`, { r: _.pill, fill: p2.tag })).add(new h(c2, {}, { px: x2, weight: 800, color: p2.ink }, s(`ui.ml.wornLv`, { lv: o2.lv, max: r(l2) }))), X(c2, S2.add(new g(c2, { dir: `row`, justify: `center`, pad: [2, 0, 0, 0] })).add(new U(c2, y2, p2, void 0, W(d2.q))), y2, y2, Y(d2.q, true), true, { s: Math.round(y2 * 0.866), y: 0.49 });
    let C2 = i3.add(new g(c2, { dir: `col`, align: `stretch`, gap: 4, pad: [2, 2, 0, 2] }));
    for (let e2 of d2.lines) C2.add(ne(c2, { ...J(e2, d2.q), icon: $(e2.k) }, void 0, { iconSize: f2 ? 22 : 26 }));
    i3.add(j(c2, s(`ui.ml.mainLine`, { hp: A(n(d2, o2.lv).maxHpPct ?? 0) }), { fs: `xs`, c: v.sub, wrap: true, lay: { pad: [0, 2] } }));
    let w2 = o2.nurture ?? 0;
    if (!w2) return;
    let T2 = i3.add(new g(c2, { dir: `row`, align: `center`, gap: 10, pad: [4, 2, 0, 2] }));
    T2.add(new te(c2, { shrink: 0 }, f2 ? 34 : 40, { name: s(`ui.ml.tab.nur`), glyph: `icon/${N(`ml`)}`, tone: `core`, on: true }));
    let E2 = T2.add(new g(c2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 })), D2 = E2.add(new g(c2, { dir: `row`, align: `center`, gap: 6 }));
    D2.add(j(c2, `${s(`ui.ml.tab.nur`)} · ${s(`ui.nurture.level`, { lv: w2 })}`, { fs: `sm`, w: `b`, lay: { grow: 1, shrink: 1 } })), D2.add(new ee(c2, {}, { text: s(`ui.nurture.stage`, { n: t(w2) }), color: u.gold600, icon: N(`ml`) }));
    let O2 = e(`ml`, w2);
    E2.add(j(c2, M(`ml`).map((e2) => `${P(`ml`, e2)} ${k(O2[e2] ?? 0)}`).join(` · `), { fs: `xs`, c: v.body, wrap: true }));
  }, { width: 400, face: { key: `pop-face-so-${p2.paper}`, spec: { ...x, fill: p2.paper, cloud: 0 } } });
}
export { Y as a, X as c, le as i, J as l, ue as n, se as o, Z as r, ce as s, $ as t, oe as u };
