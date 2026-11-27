// Thiên Kiếp Lục — src/game/ui/strip.js
import { v as e } from "../core/t.kd.js";
import { u as t } from "../core/uiScale.kd.js";
import { F as n, M as r, P as i, V as a, r as o } from "./node.kd.js";
import { s } from "../engine/canvasFilter.kd.js";
import { M as c, N as l, y as u } from "./pop.kd.js";
import { H as d, rt as f } from "./window.kd.js";
var p = () => e.dev === `phone`, m = (e2, t2) => n(t2, e2) ?? (p() ? t2 * a() * e2.tz / 0.81 : t2 * e2.k * e2.tz) * r(t2), h = (e2, n2) => i(e2, n2) ?? (p() ? f(n2 / t(), e2) : n2), g = class extends o {
  title;
  art;
  o;
  vw = -1;
  fk = ``;
  px;
  room;
  b;
  up;
  constructor(e2, t2) {
    let n2 = (t3) => h(e2, t3), r2 = n2(t2.bleed ?? 0), i2 = n2(t2.lift ?? 0), a2 = n2(t2.padX) - r2;
    if (super(e2, { h: Math.round(n2(t2.h) - i2), dir: `col`, justify: `end`, align: `start`, pad: [0, a2, n2(t2.padB), a2] }), this.o = t2, this.b = r2, this.up = i2, this.px = m(e2, t2.px), this.room = n2(t2.padX) * 2 + (t2.coin ? n2(t2.coin.d + t2.coin.r + 6) : 0) - 2 * r2, this.art = this.add(new u(e2, { abs: { x: -r2, y: -i2 } }, t2.url, { r: n2(t2.r), focus: t2.focus ?? [0.5, 0.5], ...t2.zoom ? { zoom: t2.zoom } : {}, overlay: (e3, r3, i3) => {
      let a3 = r3 / Math.max(1, this.art.w || r3), o2 = (n2(t2.padX) + this.title.mw) * a3, c2 = i3 - (n2(t2.padB) + this.title.mh) * a3, l2 = c2 - n2(14) * a3, u2 = Math.min(r3, o2 * 1.45);
      s(e3, r3, i3, (e4) => {
        let t3 = e4.createLinearGradient(0, 0, u2, 0);
        t3.addColorStop(0, `#000`), t3.addColorStop(o2 * 0.9 / u2, `#000`), t3.addColorStop(1, `rgba(0,0,0,0)`), e4.fillStyle = t3, e4.fillRect(0, Math.max(0, l2), u2, i3), e4.globalCompositeOperation = `destination-in`;
        let s2 = e4.createLinearGradient(0, l2, 0, c2 + n2(8) * a3);
        s2.addColorStop(0, `rgba(0,0,0,0)`), s2.addColorStop(1, `#000`), e4.fillStyle = s2, e4.fillRect(0, 0, r3, i3), e4.globalCompositeOperation = `source-over`;
      }, { tint: 0.3, amount: 16 });
    } })), this.title = this.add(new c(e2, { shrink: 1 }, { px: this.px, weight: 800, color: `#ffffff`, halo: `#1a2852`, stroke: 3, shadowY: 1, ...t2.ls ? { ls: t2.ls } : {} }, 1.15, 1, t2.title())), t2.coin) {
      let a3 = Math.round(n2(t2.coin.d)), o2 = this.add(new d(e2, {}, t2.coin.title, t2.coin.rules, a3)), s2 = Math.max(0, ((o2.lay.minW ?? a3) - a3) / 2);
      o2.lay.abs = { r: n2(t2.coin.r) - r2 - s2, y: n2(t2.coin.y) - i2 - s2 }, p() && (o2.tapMin = 40);
    }
  }
  sync() {
    let e2 = this.o.title();
    this.title.text !== e2 && (this.title.text = e2, this.root.dirty());
  }
  arrange(e2, t2, n2, r2) {
    let i2 = `${this.title.text}|${Math.round(n2)}`;
    i2 !== this.fk && (this.fk = i2, this.title.style({ px: this.px }), l(this.title, this.px, Math.max(40, n2 - this.room), 0.6), this.title.measure()), this.art.lay.w = n2 + 2 * this.b, this.art.lay.h = r2 + this.up, this.art.measure(), super.arrange(e2, t2, n2, r2);
    let a2 = Math.round(this.title.mw);
    a2 !== this.vw && (this.vw = a2, this.art.update(`${this.o.url}|veil|${a2}|${Math.round(this.title.mh)}|${Math.round(n2)}`));
  }
};
export { p as i, h as n, m as r, g as t };
