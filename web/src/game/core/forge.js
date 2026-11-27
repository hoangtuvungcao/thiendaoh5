// Thiên Kiếp Lục — src/game/core/forge.js
import { r as e } from "./rolldownRuntime.js";
import { _ as t, v as n } from "./i18nTranslator.js";
import { n as r } from "../engine/motion.js";
import { t as i } from "../engine/phaser.js";
import { Q as a, a as o, ct as s, dt as c, ft as l, i as u, n as d, r as f, rt as p, tt as m, ut as h } from "../ui/canvasFlexLayoutNode.js";
import { o as g } from "../ui/parts.js";
import { A as _, S as v } from "../ui/pop.js";
import { yi as y } from "../data/itemsAndEquipmentCatalog.js";
var b = e(i(), 1), x = class extends f {
  on;
  pic;
  size;
  face;
  minH;
  floatTw = null;
  fy = 0;
  constructor(e2, t2, n2) {
    super(e2, { h: n2.h, ...t2 }), this.size = n2.size, this.face = n2.face, this.minH = n2.h, this.pic = this.add(new o(e2, { abs: { x: 0, y: 0 }, w: n2.size, h: n2.size }));
    let i2 = g(n2.art);
    if (_(this.pic, i2?.key ?? ``, i2?.url, n2.size * this.k, 0, 4 * this.k), this.on = this.add(new f(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: 1 })), n2.float && !r()) {
      let e3 = { y: 0 };
      this.floatTw = this.scene.tweens.add({ targets: e3, y: -5, duration: 2300, ease: `Sine.easeInOut`, yoyo: true, repeat: -1, onUpdate: () => {
        this.fy = e3.y, this.on.c.y = Math.round((this.on.y + this.fy) * this.k);
      } }), this.c.once(b.GameObjects.Events.DESTROY, () => this.floatTw?.remove());
    }
  }
  set hot(e2) {
  }
  intrinsic() {
    return this.on.measure(), this.pic.measure(), this.face !== void 0 && (this.lay.h = Math.max(this.minH, Math.ceil(this.on.mh + this.size * (1 - this.face) - 5))), [this.lay.w ?? this.size, this.lay.h];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.size;
    this.pic.lay.abs = { x: (n2 - i2) / 2, y: r2 - i2 + 5 }, this.on.lay.abs = { x: (n2 - this.on.mw) / 2, y: this.face === void 0 ? 0 : Math.max(0, r2 - i2 + 5 + i2 * this.face - this.on.mh) }, super.arrange(e2, t2, n2, r2), this.fy && (this.on.c.y = Math.round((this.on.y + this.fy) * this.k));
  }
}, S = class extends f {
  bg;
  faint = false;
  sel = false;
  constructor(e2, t2) {
    super(e2, t2), this.bg = this.add(new v(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n2, r2) => {
      let i2 = this.faint ? 0.3 : 1, o2 = n2 / 2, s2 = r2 * 0.55, c2 = Math.min(s2, r2 - s2), l2 = Math.min(n2 / 2, c2 * 1.3);
      e3.save(), e3.translate(o2, r2 * 0.9), e3.scale(1, 0.22);
      let u2 = e3.createRadialGradient(0, 0, 0, 0, 0, l2 * 0.7);
      if (u2.addColorStop(0, `rgba(0,0,0,${0.3 * i2 * 0.85})`), u2.addColorStop(0.6, `rgba(0,0,0,${0.14 * i2 * 0.85})`), u2.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = u2, e3.fillRect(-l2, -l2, l2 * 2, l2 * 2), e3.restore(), this.faint || !this.sel) return;
      let d2 = Math.min(n2 / 2 - 2 * t3, l2 * 0.95), f2 = Math.min(d2 * 0.2, r2 * 0.08);
      e3.save(), e3.beginPath(), e3.ellipse(o2, r2 - f2 - 2 * t3, d2, f2, 0, 0, Math.PI * 2), e3.fillStyle = h(a.gold300, 0.35), e3.fill(), e3.restore();
    }));
  }
  set dim(e2) {
    e2 !== this.faint && (this.faint = e2, this.bg.update(`${e2}|${this.sel}`));
  }
  set ring(e2) {
    e2 !== this.sel && (this.sel = e2, this.bg.update(`${this.faint}|${e2}`));
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2);
  }
}, C = class extends v {
  constructor(e2, t2, n2 = `right`, r2 = `grad`) {
    let i2 = n2 === `down`, o2 = r2 === `fat`;
    super(e2, { w: i2 ? o2 ? 34 : 14 : o2 ? 46 : 26, h: i2 ? o2 ? 46 : 26 : o2 ? 34 : 14, ...t2 }, (e3, t3, n3, r3) => {
      let s2 = o2 ? 3 * t3 : 0, c2 = (i2 ? r3 : n3) - 2 * s2, l2 = (i2 ? n3 : r3) - 2 * s2, u2 = i2 ? e3.createLinearGradient(0, 0, 0, r3) : e3.createLinearGradient(0, 0, n3, 0);
      u2.addColorStop(0, a.sky500), u2.addColorStop(1, a.gold500);
      let d2 = (e4, t4) => i2 ? [s2 + l2 - t4 * l2, s2 + e4 * c2] : [s2 + e4 * c2, s2 + t4 * l2], f2 = o2 ? [d2(0, 0.3), d2(0.55, 0.3), d2(0.55, 0), d2(1, 0.5), d2(0.55, 1), d2(0.55, 0.7), d2(0, 0.7)] : [d2(0, 0.35), d2(0.6, 0.35), d2(0.6, 0), d2(1, 0.5), d2(0.6, 1), d2(0.6, 0.65), d2(0, 0.65)];
      if (e3.beginPath(), f2.forEach(([t4, n4], r4) => r4 ? e3.lineTo(t4, n4) : e3.moveTo(t4, n4)), e3.closePath(), !o2) {
        e3.fillStyle = u2, e3.fill();
        return;
      }
      e3.save(), e3.shadowColor = `rgba(120,50,0,0.45)`, e3.shadowOffsetY = 2 * t3, e3.shadowBlur = 3 * t3, e3.fillStyle = `#ffffff`, e3.fill(), e3.restore(), e3.lineJoin = `round`, e3.lineWidth = 2.5 * t3, e3.strokeStyle = `#f08a1c`, e3.stroke();
    }, o2 ? 4 : 0);
  }
}, w = class extends v {
  constructor(e2, t2, n2) {
    super(e2, { h: 8, ...t2 }, (e3, t3, r2, i2) => {
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, r2, i2, i2 / 2), e3.clip();
      let o2 = 0;
      n2.forEach(([n3, a2], c2) => {
        let l2 = r2 * n3, u2 = e3.createLinearGradient(0, 0, 0, i2);
        u2.addColorStop(0, s(a2, 55, `#ffffff`)), u2.addColorStop(1, a2), e3.fillStyle = u2, e3.fillRect(o2, 0, l2, i2), c2 && (e3.fillStyle = `#ffffff`, e3.fillRect(o2, 0, t3, i2)), o2 += l2;
      }), e3.restore(), e3.beginPath(), e3.roundRect(t3 / 2, t3 / 2, r2 - t3, i2 - t3, (i2 - t3) / 2), e3.strokeStyle = a.navy800, e3.lineWidth = t3, e3.stroke();
    }), this.update(n2.map((e3) => e3.join(`:`)).join(`|`));
  }
}, T = class extends f {
  constructor(e2, n2) {
    super(e2, { dir: `col`, align: `center`, pad: [4, 14] });
    let r2 = n2.ok ? m.up : m.down;
    this.add(new u(e2, { abs: { x: 0, y: 0 } }, `forge-stamp-${n2.ok}`, { r: p.md, fill: `rgba(255,252,236,0.96)`, drop: [[3, 0, c(0.3)]] })), this.add(new d(e2, {}, { px: e2.fs(`x2`), weight: 900, color: r2 }, n2.title ?? (n2.ok ? t(`ui.smith.stamp.ok`) : t(`ui.smith.stamp.fail`)))), n2.sub && this.add(new d(e2, {}, { px: e2.fs(`lg`), weight: 800, color: r2, align: `center` }, n2.sub));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids[0];
    i2.lay.w = n2, i2.lay.h = r2, i2.measure(), super.arrange(e2, t2, n2, r2);
  }
}, E = class extends f {
  glow;
  a = 1;
  sig = ``;
  base = 1;
  constructor(e2, t2 = 1) {
    super(e2, { dir: `col`, align: `center`, justify: `center` }), this.a = this.base = t2, this.glow = this.add(new v(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n2, r2) => {
      e3.save(), e3.translate(n2 / 2, r2 / 2), e3.scale(1, r2 / n2);
      let i2 = e3.createRadialGradient(0, 0, 0, 0, 0, n2 / 2);
      i2.addColorStop(0, `rgba(0,0,0,${0.24 * this.a * 0.85})`), i2.addColorStop(0.55, `rgba(0,0,0,${0.13 * this.a * 0.85})`), i2.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = i2, e3.beginPath(), e3.arc(0, 0, n2 / 2, 0, Math.PI * 2), e3.fill(), e3.restore();
    }));
  }
  set dim(e2) {
    let t2 = (e2 ? 0.65 : 1) * this.base;
    t2 !== this.a && (this.a = t2, this.sig = ``, this.root.dirty());
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.kids.find((e3) => e3 !== this.glow && e3.shown && !e3.lay.abs);
    if (!i2) {
      this.glow.shown = false;
      return;
    }
    this.glow.shown = true;
    let a2 = Math.max(12, i2.w * 0.78), o2 = Math.max(5, Math.min(i2.w, i2.h) * 0.17), s2 = i2.x + (i2.w - a2) / 2, c2 = i2.y + i2.h - o2 * 0.6, l2 = `${this.a}|${Math.round(a2)}|${Math.round(o2)}`;
    this.glow.lay.abs = { x: s2, y: c2 }, this.glow.lay.w = a2, this.glow.lay.h = o2, this.glow.measure(), l2 !== this.sig && (this.sig = l2, this.glow.update(l2)), this.glow.arrange(s2, c2, a2, o2);
  }
}, D = (e2, t2 = false) => e2.fs(n.short ? t2 ? `x2` : `xl` : t2 ? `x3` : `x2`) * (n.short ? 1 : n.narrow ? 1.3 : 1.6), O = (e2, t2, n2, r2) => new d(e2, {}, { px: D(e2), weight: 900, color: n2 ? l(n2) : a.navy900 }, t2), k = class extends f {
  on;
  out;
  glow;
  anvil;
  lv = null;
  fx;
  o;
  small;
  constructor(e2, t2, n2 = {}) {
    let r2 = !!n2.narrow, i2 = !!n2.short, a2 = !r2 && !i2 && !!e2.framed && !n2.compact, o2 = !r2 && !i2 && !!n2.compact && !!n2.tight;
    super(e2, { dir: `row`, align: `stretch`, gap: i2 || r2 ? 6 : 10, minH: i2 ? n2.tight ? 80 : 106 : r2 ? 132 : a2 ? 250 : o2 ? 132 : 150, pad: i2 ? [2, 12, 0, 2] : r2 ? [4, 10, 2, 4] : [6, 18, 4, 8], ...t2 }), this.o = n2, this.small = r2 || i2, this.anvil = this.add(new f(e2, { w: n2.anvilW ?? (i2 ? n2.tight ? 96 : 112 : r2 ? 120 : a2 ? 230 : o2 ? 140 : 176), dir: `col`, justify: `center`, align: `center`, gap: i2 ? 2 : 6, shrink: 0 })), this.glow = this.anvil.add(new E(e2)), this.on = this.glow.add(new f(e2, { dir: `col`, align: `center`, gap: 1 })), this.out = this.add(new f(e2, { dir: `col`, justify: `center`, align: `stretch`, grow: 1, shrink: 1 })), this.fx = this.add(new f(e2, { abs: { x: 0, y: 0 } }));
  }
  intrinsic() {
    return this.o.width && (this.lay.w = this.o.width()), this.glow.shown = this.on.kids.length > 0, super.intrinsic();
  }
  set hot(e2) {
    this.glow.dim = e2;
  }
  label(e2, t2, n2) {
    if (!e2) {
      this.lv &&= (this.anvil.remove(this.lv), null);
      return;
    }
    this.lv ? (this.lv.text = e2, this.lv.style({ color: t2 ? l(t2) : a.navy900 })) : this.lv = this.anvil.add(O(this.root, e2, t2, !!this.o.short)), n2 && this.lv.style({ px: n2 });
  }
  showTo(e2, n2) {
    let r2 = this.root, i2 = this.small, o2 = n2.fit;
    this.out.clear();
    let s2 = this.out.add(new f(r2, { dir: `row`, align: `center`, gap: o2?.gap ?? (i2 ? 10 : 24) }));
    n2.bare || s2.add(new C(r2, o2?.arrow ?? (i2 ? { w: 40, h: 30 } : { w: 60, h: 44 }), `right`, `fat`));
    let c2 = s2.add(new f(r2, { dir: `col`, align: `center`, gap: o2?.stGap ?? (this.o.short ? 2 : 6) }));
    if ((n2.bare ? c2 : c2.add(new E(r2))).add(e2), n2.toLabel) {
      let e3 = c2.add(O(r2, n2.toLabel, n2.toColor, !!this.o.short));
      n2.toPx && e3.style({ px: n2.toPx });
    }
    if (n2.aside) {
      s2.add(new f(r2, { grow: 1 })), s2.add(n2.aside);
      return;
    }
    if (n2.rate === void 0) return;
    o2 || s2.add(new f(r2, { grow: 1 }));
    let l2 = s2.add(new f(r2, { dir: `col`, align: `center`, gap: 2, shrink: +!!o2, ...o2 && { grow: 1, dy: o2.rateDy ?? 0 } }));
    l2.add(new d(r2, {}, { px: o2?.rate[0] ?? D(r2, true), weight: 900, color: n2.rate >= 0.8 ? m.up : n2.rate >= 0.5 ? m.warn : m.down }, `${Math.round(n2.rate * 100)}%`)), l2.add(new d(r2, {}, { px: o2?.rate[1] ?? r2.fs(i2 ? `sm` : `lg`), weight: 700, color: o2 ? a.ink600 : m.sub }, t(`ui.smith.rate`))), o2?.under && l2.add(o2.under);
  }
  play(e2) {
    let t2 = this.root, n2 = this.fx, i2 = this.scene, o2 = this.k;
    n2.clear();
    let c2 = this.w, l2 = this.h;
    if (e2.ok && !r()) {
      let e3 = this.anvil.x + this.anvil.w / 2, r2 = this.anvil.y + this.glow.y + this.glow.h / 2;
      for (let s2 = 0; s2 < 12; s2++) {
        let c3 = n2.add(new v(t2, { abs: { x: e3 - 3, y: r2 - 3 }, w: 6, h: 6 }, (e4, t3, n3, r3) => {
          let i3 = e4.createRadialGradient(n3 / 2, r3 / 2, 0, n3 / 2, r3 / 2, n3 / 2);
          i3.addColorStop(0, `#ffffff`), i3.addColorStop(0.6, a.gold400), i3.addColorStop(1, h(a.gold400, 0)), e4.fillStyle = i3, e4.fillRect(0, 0, n3, r3);
        })), l3 = s2 * 30 * Math.PI / 180, u3 = 40 + s2 % 3 * 14, d3 = { p: 0 };
        i2.tweens.add({ targets: d3, p: 1, duration: 750, ease: `Cubic.easeOut`, onUpdate: () => {
          c3.c.setPosition(Math.round((e3 - 3 + Math.cos(l3) * u3 * d3.p) * o2), Math.round((r2 - 3 + Math.sin(l3) * u3 * d3.p) * o2)).setScale(1.3 - d3.p).setAlpha(1 - d3.p);
        } });
      }
    }
    if (e2.wave && !r()) {
      let r2 = n2.add(new v(t2, { abs: { x: c2 / 2 - 60, y: l2 / 2 - 60 }, w: 120, h: 120 }, (t3, n3, r3, i3) => {
        t3.beginPath(), t3.arc(r3 / 2, i3 / 2, r3 / 2 - 2 * n3, 0, Math.PI * 2), t3.strokeStyle = s(e2.wave, 75, `#ffffff`), t3.lineWidth = 3 * n3, t3.stroke();
      })), a2 = { p: 0 };
      i2.tweens.add({ targets: a2, p: 1, delay: 120, duration: 1e3, ease: `Cubic.easeOut`, onUpdate: () => {
        let e3 = 0.4 + 2.2 * a2.p;
        r2.c.setScale(e3).setAlpha(0.9 * (1 - a2.p)).setPosition(Math.round((c2 / 2 - 60 * e3) * o2), Math.round((l2 / 2 - 60 * e3) * o2));
      } });
    }
    let u2 = n2.add(new T(t2, e2));
    u2.measure(), u2.lay.abs = { x: (c2 - u2.mw) / 2, y: (l2 - u2.mh) / 2 }, y(this);
    let d2 = { p: 0 }, f2 = 2600, p2 = () => {
      let e3 = d2.p, t3 = e3 < 0.12 ? 1.8 - 0.86 * e3 / 0.12 : e3 < 0.18 ? 0.94 + 0.06 * (e3 - 0.12) / 0.06 : 1, n3 = e3 < 0.12 ? e3 / 0.12 : e3 > 0.85 ? 1 - (e3 - 0.85) / 0.15 : 1, r2 = u2.mw, i3 = u2.mh, a2 = (c2 - r2) / 2 + r2 / 2, s2 = (l2 - i3) / 2 + i3 / 2, f3 = -8 * Math.PI / 180, p3 = -r2 / 2 * t3, m2 = -i3 / 2 * t3;
      u2.c.setRotation(f3).setScale(t3).setAlpha(n3).setPosition(Math.round((a2 + p3 * Math.cos(f3) - m2 * Math.sin(f3)) * o2), Math.round((s2 + p3 * Math.sin(f3) + m2 * Math.cos(f3)) * o2));
    };
    if (i2.events.once(b.Scenes.Events.POST_UPDATE, p2), r()) {
      d2.p = 0.5, i2.time.delayedCall(f2, () => {
        u2.c.active && u2.c.setAlpha(0);
      }), i2.events.once(b.Scenes.Events.POST_UPDATE, p2);
      return;
    }
    i2.tweens.add({ targets: d2, p: 1, duration: f2, onUpdate: p2 });
  }
};
export { w as a, O as c, E as i, k as n, x as o, S as r, D as s, C as t };
