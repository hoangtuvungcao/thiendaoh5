// Thiên Kiếp Lục — src/game/data/collection.js
import { n as e } from "./artIndex.js";
import { v as t } from "../core/i18nTranslator.js";
import { h as n } from "../engine/tex.js";
import { P as r } from "../core/assets.js";
import { $ as i, Q as a, ct as o, i as s, n as c, r as l, rt as u, tt as d, ut as f } from "../ui/canvasFlexLayoutNode.js";
import { o as p } from "../engine/canvasFilter.js";
import { M as m, P as h, S as g, k as _, m as v } from "../ui/pop.js";
import { at as y, it as b } from "../ui/window.js";
import { pi as x } from "./itemsAndEquipmentCatalog.js";
import { i as S } from "../ui/mauPick.js";
import { t as C } from "../ui/plate.v2.js";
var w = class extends s {
  pinCover = true;
  cover;
  win;
  constructor(e2, t2 = {}) {
    super(e2.root, { dir: `col`, align: `stretch`, ...t2 }, ``, null), this.win = e2, this.cover = this.add(new s(e2.root, { abs: { x: 0, y: 0 } }, `pin-bg`, { r: 0, fill: a.sky50 }));
  }
  placeY(e2) {
    super.placeY(e2), this.cover?.c.setVisible(e2 > this.y + 0.5);
  }
  arrange(e2, n2, r2, i2) {
    let a2 = (t.narrow ? 8 : 12) + this.win.body.pinPad;
    this.cover.lay.abs = { x: 0, y: -a2 }, this.cover.lay.w = r2, this.cover.lay.h = i2 + a2, this.cover.measure(), super.arrange(e2, n2, r2, i2);
  }
};
function T(e2, t2, n2) {
  n2(true);
  let r2 = e2.scene.events, i2 = () => {
    v() === t2 && e2.c.active || (r2.off(`postupdate`, i2), e2.c.active && n2(false));
  };
  r2.on(`postupdate`, i2);
}
function E(e2) {
  let t2 = e2.scene.events;
  t2.once(`postupdate`, () => t2.once(`postupdate`, () => e2.root.dirty()));
}
var D = class extends l {
  fn;
  constructor(e2, t2, n2) {
    super(e2, t2), this.fn = n2;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.fn(n2);
  }
}, O = class extends l {
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids[0];
    i2 && (i2.lay.w = n2, i2.lay.h = r2, i2.measure()), super.arrange(e2, t2, n2, r2);
  }
}, k = class extends l {
  soft = null;
  base = 0;
  floor = 0;
  room;
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `stretch`, ...t2 }), this.room = n2;
  }
  soften(e2, t2) {
    this.soft = e2, this.base = e2.lay.h ?? 0, this.floor = t2;
  }
  measure() {
    this.soft && (this.soft.lay.h = this.base), super.measure();
    let e2 = this.soft ? Math.ceil(this.mh - this.room()) : 0;
    e2 > 0 && this.base - e2 >= this.floor && (this.soft.lay.h = this.base - e2, super.measure());
  }
}, A = class extends g {
  v = 0;
  constructor(e2, t2, n2 = 5, r2 = a.sky500) {
    super(e2, { h: n2, ...t2 }, (e3, t3, n3, i2) => {
      let s2 = Math.min(u.sm * t3, i2 / 2);
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, n3, i2, s2), e3.clip(), e3.fillStyle = a.sky100, e3.fillRect(0, 0, n3, i2);
      let c2 = n3 * this.v;
      if (c2 > 0.5) {
        let t4 = e3.createLinearGradient(0, 0, 0, i2);
        t4.addColorStop(0, o(r2, 60, `#ffffff`)), t4.addColorStop(1, r2), e3.fillStyle = t4, e3.fillRect(0, 0, c2, i2);
      }
      e3.shadowColor = `rgba(20, 30, 60, 0.28)`, e3.shadowBlur = 3 * t3, e3.shadowOffsetY = t3, e3.beginPath(), e3.rect(-20 * t3, -20 * t3, n3 + 40 * t3, i2 + 40 * t3), e3.roundRect(0, 0, n3, i2, s2), e3.fillStyle = `#000`, e3.fill(`evenodd`), e3.restore();
    }), this.update(`0`);
  }
  set value(e2) {
    let t2 = Math.max(0, Math.min(1, Number.isFinite(e2) ? e2 : 0));
    t2 !== this.v && (this.v = t2, this.update(`${t2}`));
  }
};
function j(e2, t2, n2, r2, i2, a2 = 1 / 0) {
  return new C(e2, t2, n2, r2, a2, 0, i2);
}
var M = class extends l {
  constructor(i2, o2, u2, f2) {
    super(i2, { dir: `col`, align: `center`, gap: 3, pad: [4, 0], ...o2 });
    let h2 = u2.cut ? Math.round(u2.cut[0]) : u2.mau ? t.narrow ? Math.round(b(52, i2)) : 66 : 48, v2 = Math.max(h2, u2.faceW ?? h2), C2 = u2.mau ? this.add(u2.bare ? new s(i2, { w: v2, h: h2 }, ``, null) : new s(i2, { w: v2, h: h2 }, ...S(false))) : null, w2 = C2 ? C2.add(new _(i2, { abs: { x: (v2 - h2) / 2, y: 0 } }, h2)) : this.add(new _(i2, {}, 48)), T2 = w2.px, E2 = e(r(u2.mob));
    C2 && w2.c.setAlpha(0), w2.setIcon(`\0`);
    let D2 = null, O2 = (C2 ?? w2).add(new g(i2, { abs: { x: C2 ? (v2 - h2) / 2 : 0, y: 0 }, w: T2, h: T2 }, (e2, t2, n2, r2) => {
      if (!D2) return;
      let i3 = Math.min(n2 / D2.width, r2 / D2.height), a2 = D2.width * i3, o3 = D2.height * i3;
      e2.globalAlpha = u2.seen ? 1 : 0.4, e2.drawImage(u2.seen ? D2 : p(D2, `saturate(0)`), (n2 - a2) / 2, (r2 - o3) / 2, a2, o3), e2.globalAlpha = 1;
    }));
    if (O2.blank = true, n(E2, (e2) => {
      this.c.active && (D2 = e2, O2.blank = false, O2.update(`${E2}|1`));
    }), this.px0 = u2.cut ? u2.cut[1] : u2.mau ? t.narrow ? i2.fs(`sm`) : y(i2, 15) : i2.fs(`xs`), this.nm = this.add(new m(i2, {}, { px: this.px0, weight: u2.mau ? 800 : 500, color: d.title, align: `center` }, 1.2, 0, u2.name)), u2.mau) {
      let e2 = this.add(new l(i2, { dir: `row`, gap: 1 }));
      for (let n2 = 0; n2 < 3; n2++) e2.add(new c(i2, {}, { px: u2.cut ? u2.cut[2] : t.narrow ? i2.fs(`lg`) : y(i2, 17), weight: 800, color: n2 < u2.stars ? a.gold300 : `#d3dae6`, halo: n2 < u2.stars ? a.gold700 : `#aab4c6`, stroke: 1.5, shadowY: 0 }, `★`));
    } else this.add(new x(i2, {}, u2.stars, 3));
    this.onTap(() => f2(this));
  }
  nm;
  px0;
  fitW = 0;
  intrinsic() {
    let e2 = this.lay.w;
    return e2 && (e2 !== this.fitW && (this.fitW = e2, h(this.nm, this.px0, e2, 0.7)), this.nm.setWrap(e2)), super.intrinsic();
  }
  arrange(e2, t2, n2, r2) {
    !this.lay.w && n2 > 0 && Math.round(n2) !== this.fitW && (this.fitW = Math.round(n2), h(this.nm, this.px0, n2, 0.7), this.nm.setWrap(n2)), super.arrange(e2, t2, n2, r2);
  }
}, N = 66, P = 16, F = class extends g {
  constructor(e2, t2, n2, r2, s2, c2, l2 = {}) {
    let u2 = c2 / 2 - 4, d2 = c2 / 2, p2 = l2.side ?? N, m2 = l2.px ?? e2.fs(`xs`), h2 = l2.px ? Math.max(P, m2 / e2.k * (l2.wrap ? 1.6 : 0.9)) : P;
    super(e2, { w: c2 + p2 * 2, h: c2 + h2 * 2, ...t2 }, (e3, t3) => {
      let c3 = (e4, r3) => {
        let i2 = -Math.PI / 2 + e4 / n2.length * Math.PI * 2;
        return [(p2 + d2 + Math.cos(i2) * r3) * t3, (h2 + d2 + Math.sin(i2) * r3) * t3];
      }, g2 = (t4) => {
        e3.beginPath(), n2.forEach((n3, r3) => {
          let [i2, a2] = c3(r3, t4(r3));
          r3 ? e3.lineTo(i2, a2) : e3.moveTo(i2, a2);
        }), e3.closePath();
      };
      e3.lineWidth = t3;
      for (let t4 = 1; t4 <= 5; t4++) g2(() => u2 * t4 / 5), e3.strokeStyle = t4 === 5 ? a.sky600 : a.sky400, e3.stroke();
      n2.forEach((n3, r3) => {
        let [i2, o2] = c3(r3, u2);
        e3.beginPath(), e3.moveTo(p2 * t3 + d2 * t3, h2 * t3 + d2 * t3), e3.lineTo(i2, o2), e3.strokeStyle = a.sky400, e3.stroke();
      });
      let _2 = o(s2, 55, a.navy800);
      g2((e4) => u2 * (n2[e4] ?? 0) / 5), e3.fillStyle = f(s2, 0.55), e3.fill(), e3.lineWidth = 2.5 * t3, e3.lineJoin = `round`, e3.strokeStyle = _2, e3.stroke(), n2.forEach((n3, r3) => {
        let [i2, a2] = c3(r3, u2 * (n3 ?? 0) / 5);
        e3.beginPath(), e3.arc(i2, a2, 3.2 * t3, 0, Math.PI * 2), e3.fillStyle = `#fff`, e3.fill(), e3.lineWidth = 2 * t3, e3.strokeStyle = _2, e3.stroke();
      }), e3.font = `700 ${m2}px ${i}`, e3.fillStyle = l2.px ? a.ink900 : a.ink700, e3.textBaseline = `middle`, r2.forEach((r3, i2) => {
        let [a2, o2] = c3(i2, u2 + 7), s3 = Math.cos(-Math.PI / 2 + i2 / n2.length * Math.PI * 2);
        e3.textAlign = s3 > 0.2 ? `left` : s3 < -0.2 ? `right` : `center`;
        let d3 = r3.indexOf(` `, Math.floor(r3.length / 2) - 2);
        if (!(l2.wrap && Math.abs(s3) > 0.2 && d3 > 0 && e3.measureText(r3).width > (p2 - 9) * t3)) {
          e3.fillText(r3, a2, o2);
          return;
        }
        let f2 = m2 * 1.1;
        e3.fillText(r3.slice(0, d3), a2, o2 - f2 / 2), e3.fillText(r3.slice(d3 + 1), a2, o2 + f2 / 2);
      });
    }, 20), this.update(`${n2.join()}|${r2.join()}|${s2}|${m2}|${p2}`);
  }
};
export { A as a, E as c, w as i, j as l, M as n, F as o, k as r, D as s, O as t, T as u };
