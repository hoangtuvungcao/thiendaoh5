// Thiên Kiếp Lục — src/game/core/ml.kd.js
import { Ks as e, Ws as t, as as n, ds as r, hs as i } from "../data/tinhVuc.kd.js";
import { n as a, o } from "../data/artIndex.kd.js";
import { _ as s, v as c } from "./t.kd.js";
import "../data/shared.kd.js";
import { i as l } from "../engine/dpr.js";
import "./assets.kd.js";
import { Z as u, a as d, et as f, i as p, k as m, n as h, nt as g, r as _, st as v, ut as y } from "../ui/node.kd.js";
import { S as b, k as x, o as S } from "../ui/pop.kd.js";
import { E as C, _ as ee } from "../ui/controls.kd.js";
import { Dt as w, c as T, q as E } from "../ui/window.kd.js";
import { Ot as D, ui as O } from "../data/item.kd.js";
import { t as k } from "./art.kd.js";
import { T as A } from "../ui/tipModel.kd.js";
import { a as j, i as M } from "../ui/pct.kd.js";
import { E as N, r as te } from "../data/cultivate.js";
import { U as ne, V as P, W as F, _ as I, m as L, v as re } from "../data/companion.kd.js";
import { F as R, H as ie, I as ae, U as oe, X as z, Z as B, b as V, j as H, x as U } from "../ui/upgradeSparkleAnimation.js";
import { i as W, l as G, o as K, r as se, s as ce } from "./soPage.kd.js";
var le = (e2) => v(L(e2), 55, u.ink900), q = (e2, t2) => ({ name: ie(e2), val: oe(e2, t2), r: e2.r, red: n(e2), icon: $(e2.k) });
function ue(e2, t2, r2, i2) {
  let l2 = H() || c.short, d2 = l2 ? Math.round(V(e2, 40, 49)) : c.narrow ? 46 : 56, m2 = new _(e2, { dir: `col`, align: `center`, gap: l2 ? V(e2, 2, 3) : 1 }), v2 = m2.add(new x(e2, {}, d2));
  v2.plate = A(t2.q), v2.tint = L(z(t2.q));
  let b2 = r2.selected;
  typeof b2 == `function` ? w(v2, () => {
    v2.selected = b2();
  }) : v2.selected = b2, r2.worn && (v2.mark = `check-mark`), r2.fresh && (v2.corner = s(`ui.item.new`)), o(`ml/wheel-${t2.q}`) ? re(v2, a(`ml/wheel-${t2.q}`), 0.84) : v2.setIcon(`menh-luan`), v2.onTap(() => i2(m2));
  let S2 = t2.lines.filter(n).length;
  return S2 && v2.add(new h(e2, { abs: l2 ? { r: 3, b: 0 } : r2.worn ? { x: 4, y: 2 } : { r: 4, y: 2 } }, { px: e2.fs(`md`), weight: 900, color: f.down, halo: `#ffffff`, stroke: 3, shadowY: 0 }, String(S2))), (l2 ? m2 : v2.add(new _(e2, { abs: { x: -16, b: -4 }, w: d2 + 32, dir: `row`, justify: `center` }))).add(new p(e2, { dir: `row`, pad: [0, l2 ? V(e2, 6, 7) : 6] }, `ml-cell-n`, { r: g.pill, fill: u.navy800, drop: [[1, 2, y(0.25)]] })).add(new h(e2, {}, { px: l2 ? U(e2, 11, 12) : e2.fs(`xs`), weight: 800, color: `#ffffff` }, s(`ui.ml.linesN`, { n: t2.lines.length }))), m2;
}
var de = (e2, t2) => new T(e2, {}, H() ? { cols: 5, gap: V(e2, 0, 4), rowGap: V(e2, 0, 9), stretch: true, width: t2 } : c.short ? { min: R(e2, 64), gap: R(e2, 4), rowGap: R(e2, 8), stretch: true, width: t2 } : { min: 72, gap: 6, rowGap: 8, stretch: false, width: t2 });
function J(e2, t2, n2) {
  let i2 = M(r({ ...t2, lines: [] }, n2).maxHpPct ?? 0), [a2 = ``, o2 = ``] = s(`ui.ml.mainLine`, { hp: i2 }).split(i2), c2 = new O(e2, {}, 4, 2);
  return a2.trim() && c2.add(N(e2, a2.trim(), { fs: `xs`, c: f.sub, wrap: true })), c2.add(N(e2, i2, { fs: `xs`, c: f.up, w: 800 })), o2.trim() && c2.add(N(e2, o2.trim(), { fs: `xs`, c: f.sub, wrap: true })), c2;
}
function Y(e2, t2 = false) {
  let n2 = t2 ? `wheel` : `ring`;
  for (; e2 > 0; e2--) if (o(`ml/${n2}-${e2}`)) return `ml/${n2}-${e2}`;
  return ``;
}
function X(e2, t2, n2, r2, i2, o2, s2) {
  let c2 = Math.round(s2?.s ?? Math.min(n2 * 0.78, r2 * 0.55)), u2 = t2.add(new _(e2, { abs: { x: n2 / 2, y: r2 * (s2?.y ?? 0.4) }, w: 0, h: 0 }));
  if (!i2) return u2;
  let f2 = u2.add(new d(e2, { abs: { x: -c2 / 2, y: -c2 / 2 }, w: c2, h: c2 }).src(`kd-modern:ui:${i2}`, a(i2)));
  if (o2 && !l()) {
    f2.img.setRenderNodeRole(`BatchHandler`, `BatchHandlerQuadSingle`);
    let t3 = e2.scene.tweens.add({ targets: f2.img, angle: 360, duration: 4e4, repeat: -1 });
    f2.img.once(`destroy`, () => t3.remove());
  }
  return u2;
}
function Z(e2, t2, n2 = 0, r2 = false) {
  let i2 = ae(e2)?.grade, l2 = i2?.s ?? (c.narrow ? 44 : 50), u2 = new Q(e2, t2, l2);
  for (let t3 of [1, 2, 3, 4, 5]) {
    let c2 = o(`ml/wheel-${t3}`) ? new k(e2, { w: l2 * 0.86, h: l2 * 0.86 }, a(`ml/wheel-${t3}`)) : void 0, d2 = u2.add(new _(e2, { dir: `col`, align: `center`, gap: i2?.gap ?? 2 }));
    d2.add(new E(e2, {}, { size: l2, node: c2, icon: c2 ? void 0 : `menh-luan`, face: c2 ? `none` : `sky`, sel: t3 === n2, lock: r2, label: B(t3), labelPx: i2?.pill, labelPad: i2?.pillPad })), d2.add(new h(e2, {}, { px: i2?.lines ?? e2.fs(`xs`), weight: 700, color: f.body }, s(`ui.ml.linesN`, { n: t3 })));
  }
  return u2;
}
function fe(e2, t2, n2 = 0) {
  let r2 = H(), i2 = Math.round(V(e2, 46, 32.5)), c2 = new Q(e2, t2, i2, r2 ? void 0 : [`rgba(186,198,220,0.9)`, `rgba(186,198,220,0.9)`], r2 ? 4 : 2);
  for (let t3 of [1, 2, 3, 4, 5]) {
    let r3 = o(`ml/wheel-${t3}`) ? new k(e2, { w: i2 * 0.86, h: i2 * 0.86 }, a(`ml/wheel-${t3}`)) : void 0, l2 = c2.add(new _(e2, { dir: `col`, align: `center`, gap: V(e2, 0, 1) }));
    l2.add(new E(e2, {}, { size: i2, node: r3, icon: r3 ? void 0 : `menh-luan`, face: r3 ? `none` : `sky`, sel: t3 === n2, label: B(t3), labelPx: U(e2, 14, 12.3), labelPad: [0, V(e2, 5, 4)] })), l2.add(new h(e2, {}, { px: U(e2, 13.5, 12.3), weight: 600, color: f.body }, s(`ui.ml.linesN`, { n: t3 })));
  }
  return c2;
}
var Q = class extends _ {
  rail;
  width;
  s;
  rh;
  constructor(e2, t2, n2, r2 = [u.gold300, u.gold500], i2 = 4) {
    super(e2, { dir: `row`, align: `start`, justify: `between` }), this.width = t2, this.s = n2, this.rh = i2, this.rail = this.add(new b(e2, { abs: { x: 0, y: 0 }, w: 10, h: i2 }, (e3, t3, n3, i3) => {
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
}, $ = (e2) => D[e2] ?? D[e2 === `atk` ? `patk` : e2.replace(/Pct$/, ``)];
function pe(n2, r2, a2, o2) {
  let l2 = a2.worn;
  if (!l2) return;
  let d2 = c.narrow, v2 = n2.scale.height, y2 = m(), b2 = d2 && !c.short && r2.h > 0 ? Math.min(v2 * 0.72 / y2, Math.max(r2.y, v2 - r2.y - r2.h) / y2 - 16) : void 0, x2 = K(L(z(l2.q), `#9b7fe0`));
  C(n2, r2, (n3, r3, c2) => {
    n3.lay.gap = d2 ? 6 : 8;
    let m2 = d2 ? 144 : 200, v3 = c2.fs(`x3`) * (d2 ? 1.3 : 1), y3 = c2.fs(`lg`) * (d2 ? 1.2 : 1), b3 = n3.add(new se(c2, { dir: `col`, align: `stretch`, gap: 6, pad: [2, 0, 2, 0] }, { edge: () => [0, 0, 0, 0], tint: x2, clouds: [`bl`], cloudW: d2 ? 64 : 84 }));
    b3.paperOn = false;
    let C2 = b3.add(new _(c2, { dir: `col`, align: `stretch`, pad: [0, S(c2), 0, S(c2)] }));
    ce(c2, C2, s(`ui.ml.named`, { q: B(l2.q) }), x2, v3, { orn: `wheel`, knot: v3 * 1.8 }), b3.add(new _(c2, { dir: `row`, justify: `center` })).add(new p(c2, { dir: `row`, align: `center`, h: Math.round(y3 * 1.9), pad: [0, 14] }, `so-sub-${x2.tag}`, { r: g.pill, fill: x2.tag })).add(new h(c2, {}, { px: y3, weight: 800, color: x2.ink }, s(`ui.ml.wornLv`, { lv: a2.lv, max: i(o2) }))), X(c2, b3.add(new _(c2, { dir: `row`, justify: `center`, pad: [2, 0, 0, 0] })).add(new W(c2, m2, x2, void 0, G(l2.q))), m2, m2, Y(l2.q, true), true, { s: Math.round(m2 * 0.866), y: 0.49 });
    let w2 = n3.add(new _(c2, { dir: `col`, align: `stretch`, gap: 4, pad: [2, 2, 0, 2] }));
    for (let e2 of l2.lines) w2.add(I(c2, { ...q(e2, l2.q), icon: $(e2.k) }, void 0, { iconSize: d2 ? 22 : 26 }));
    n3.add(J(c2, l2, a2.lv));
    let T2 = a2.nurture ?? 0;
    if (!T2) return;
    let E2 = n3.add(new _(c2, { dir: `row`, align: `center`, gap: 10, pad: [4, 2, 0, 2] }));
    E2.add(new te(c2, { shrink: 0 }, d2 ? 34 : 40, { name: s(`ui.ml.tab.nur`), glyph: `icon/${P(`ml`)}`, tone: `core`, on: true }));
    let D2 = E2.add(new _(c2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 })), k2 = D2.add(new _(c2, { dir: `row`, align: `center`, gap: 6 }));
    k2.add(N(c2, `${s(`ui.ml.tab.nur`)} · ${s(`ui.nurture.level`, { lv: T2 })}`, { fs: `sm`, w: `b`, lay: { grow: 1, shrink: 1 } })), k2.add(new ee(c2, {}, { text: s(`ui.nurture.stage`, { n: e(T2) }), color: u.gold600, icon: P(`ml`) }));
    let A2 = t(`ml`, T2), M2 = D2.add(new O(c2, {}, 10, 2));
    for (let e2 of F(`ml`)) {
      let t2 = M2.add(new _(c2, { dir: `row`, align: `center`, gap: 4 }));
      t2.add(N(c2, ne(`ml`, e2), { fs: `xs`, c: f.sub, wrap: true, lay: { shrink: 1 } })), t2.add(N(c2, j(A2[e2] ?? 0), { fs: `xs`, c: f.up, w: 800, lay: { shrink: 0 } }));
    }
  }, { width: 400, place: c.short ? `side` : `down`, maxH: b2, pad: [14, 14, 12, 14] });
}
export { J as a, de as c, le as d, fe as i, X as l, pe as n, Y as o, Z as r, ue as s, $ as t, q as u };
