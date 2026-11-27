// Thiên Kiếp Lục — src/game/core/ltThuong.js
import { r as e } from "./rolldownRuntime.js";
import { _ as t, d as n, v as r } from "./i18nTranslator.js";
import { r as i } from "./gameSessionStore.js";
import { d as a } from "./windowManagerStore.js";
import { g as o, o as s, qo as c, ti as l, v as u, y as d } from "../network/net.js";
import { t as f } from "../engine/phaser.js";
import { n as p, r as m, tt as h } from "../ui/canvasFlexLayoutNode.js";
import { I as g } from "../ui/layout.js";
import { c as _, f as v, s as y } from "../ui/pop.js";
import { a as b } from "../ui/scroll.js";
import { O as x, T as S, t as C } from "../ui/canvasButtonsAndInputs.js";
import { J as w, Rt as T, k as E, x as D, y as O } from "../ui/window.js";
import { hi as k } from "../data/itemsAndEquipmentCatalog.js";
import { t as A } from "../data/money.js";
import { w as j } from "./userSettingsStore.js";
var M = e(f(), 1);
function N(e2, t2, n2) {
  let i2 = n2.min ?? 1, a2 = Math.max(i2, n2.max), o2 = Math.min(a2, Math.max(i2, n2.value));
  return x(e2, t2, (t3, s2, c2) => {
    let l2 = !r.narrow, u2 = S(e2, l2 ? 400 : 320) - 28;
    t3.lay.gap = l2 ? 10 : 8;
    let { col: d2, tw: f2 } = D(t3, c2, u2, { icon: A.ltThuong }, n2.title);
    n2.note && d2.add(E(c2, f2, n2.note, h.body));
    let p2 = t3.add(new m(c2, { dir: `row`, justify: `end` })).add(new k(c2, {}, { value: o2, min: i2, max: a2, showMax: true, disabled: n2.max < 1 }, (e3) => {
      o2 = e3, g2 && (g2.text = n2.preview(e3));
    }));
    p2.kids[1].lay.w = 110;
    let g2 = n2.preview ? t3.add(E(c2, u2, n2.preview(o2), h.title, { weight: 700 })) : null, { acts: _2 } = O(s2, c2, void 0, () => y(c2));
    _2.add(new C(c2, {}, { size: r.ctl, variant: `primary`, text: n2.confirmLabel, disabled: n2.max < 1, reason: n2.empty }, () => {
      y(c2), n2.onconfirm(o2);
    }));
  }, { width: 320, place: n2.place ?? `side`, over: v(e2, t2) });
}
function P(e2, r2) {
  let a2 = c.wallet.ltThuong ?? 0, o2 = i.linhThach ?? 0;
  return N(e2, r2, { title: t(`ui.ltThuong.convertTitle`), value: a2, max: a2, note: t(`ui.ltThuong.convertNote`), confirmLabel: t(`ui.ltThuong.convertGo`), preview: (e3) => t(`ui.ltThuong.convertPreview`, { from: n(o2), to: n(o2 + e3) }), empty: t(`ui.ltThuong.none`), onconfirm: (e3) => {
    l(), s(`ltThuongConvert`, { amount: e3 });
  } });
}
function F(e2, n2, i2 = o() ?? `gamota`) {
  x(e2, n2, (n3, o2, s2) => {
    let c2 = !r.narrow, l2 = S(e2, c2 ? 400 : 320) - 28;
    n3.lay.gap = c2 ? 10 : 8;
    let f2 = n3.add(new m(s2, { dir: `row`, align: `center`, gap: 8, pad: [0, 24, 0, 0] }));
    f2.add(new w(s2, {}, { size: c2 ? 46 : 34, icon: `padlock`, ring: `silver` })), f2.add(new p(s2, { shrink: 1 }, { px: s2.fs(c2 ? `xl` : `lg`), weight: 800, color: h.title }, t(`ui.money.ltThuong`)));
    let g2 = i2 === `gamota` ? t(`ui.ltThuong.lockGamota`) : i2 === `vip` ? t(`ui.ltThuong.lockVip`, { n: u.vip }) : d(i2);
    n3.add(E(s2, l2, g2, h.title, { px: s2.fs(c2 ? `md` : `sm`), weight: 700 })), (i2 === `gamota` || i2 === `vip`) && o2.add(new m(s2, { grow: 1 })), i2 === `gamota` && o2.add(new C(s2, {}, { size: r.ctl, variant: `gold`, icon: `cog`, text: t(`ui.win.settings`) }, () => {
      _(), j(`account`), a(`settings`, true);
    })), i2 === `vip` && o2.add(new C(s2, {}, { size: r.ctl, variant: `gold`, icon: `cut-diamond`, text: t(`ui.win.topup`) }, () => {
      _(), a(`topup`, true);
    }));
  }, { width: r.narrow ? 320 : 400, place: `side`, over: v(e2, n2) });
}
var I = class extends T {
  constructor(e2, n2 = {}, i2 = {}) {
    super(e2, n2, { flat: true, glyph: A.ltThuong, label: t(`ui.money.ltThuong`), amount: 0, pic: i2.pic });
    let a2 = () => !(c.wallet.ltThuong ?? 0) && o() ? F(this.scene, b(this)) : P(this.scene, b(this));
    this.onTap(a2);
    let s2 = this.tail.add(new C(e2, i2.go ? { w: i2.go, h: i2.go } : {}, { size: r.row, variant: `soft`, round: true, icon: `cycle`, iconSize: i2.goIcon, tip: t(`ui.ltThuong.convertTitle`) }, a2)), l2 = g(() => {
      let e3 = c.wallet.ltThuong ?? 0;
      this.shown = e3 > 0 || u.marketLt, this.set({ amount: e3, label: t(`ui.money.ltThuong`) }), s2.set({ tip: t(`ui.ltThuong.convertTitle`) });
    });
    this.c.once(M.GameObjects.Events.DESTROY, l2);
  }
};
export { F as n, I as t };
