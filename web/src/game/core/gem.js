// Thiên Kiếp Lục — src/game/core/gem.js
import { r as e } from "./rolldownRuntime.js";
import { v as t } from "../network/track.js";
import { _ as n, v as r } from "./i18nTranslator.js";
import { m as i } from "../engine/tex.js";
import { t as a } from "./art.v2.js";
import { na as o, ra as s } from "../network/net.js";
import { n as c } from "../engine/motion.js";
import { t as l } from "../engine/phaser.js";
import { $ as u, G as d, P as f, Q as p, U as m, a as h, ct as g, d as _, dt as v, i as y, n as b, r as x, rt as S, ut as C, z as density } from "../ui/canvasFlexLayoutNode.js";
import { o as w, t as T } from "../ui/parts.js";
import { n as E, t as D } from "../hud/autoMode.js";
import { n as O, y as k } from "../ui/layout.js";
import { M as A, N as j, _ as M, i as N, x as P } from "../ui/pop.js";
import { a as F } from "./hubSurface.js";
import { t as I } from "./coach.js";
var L = e(l(), 1), R = { r: S.pill, radial: { cx: 0.5, cy: 0.5, stops: [[0, `rgba(255,238,176,0.95)`], [0.55, `rgba(255,226,140,0.62)`], [1, `rgba(255,226,140,0)`]] } }, z = (e2) => ({ r: S.pill, radial: { cx: 0.5, cy: 0.5, stops: [[0, `${e2}cc`], [0.55, `${e2}77`], [1, `${e2}00`]] } }), B = 1.3, V = 0.9, H = 1, U = (e2, t2) => t2 * m() * f(t2) * e2.tz, W = (e2) => r.dev === `desktop` || r.dev === `laptop` ? U(e2, 12) : e2.fs(`xs`), G = 3, K = 0.07;
function q(e2, t2, n2) {
  e2.style({ px: t2, ls: 0 });
  let r2 = [...e2.text].length - 1, i2 = e2.boxW - n2 * e2.k;
  return i2 > 0 && r2 > 0 && e2.setLetterSpacing(-Math.min(K * t2, i2 / r2)), j(e2, t2, n2);
}
var J = /* @__PURE__ */ new Set();
function Y() {
  let e2 = Math.min(...[...J].map((e3) => e3.natural).filter((e3) => e3 > 0));
  if (Number.isFinite(e2)) for (let t2 of J) t2.capPx = e2;
}
var X = class extends x {
  face;
  pic;
  ring = null;
  timer = null;
  badge;
  coin = null;
  edgeBase = F() ? 0 : H;
  mode_ = null;
  set mode(e2) {
    e2 !== this.mode_ && (this.mode_ = e2, e2 && !this.coin && (this.coin = this.add(new E(this.root, Math.round(this.size * 0.46)))), this.coin && (this.coin.shown = !!e2, e2 && (this.coin.mode = e2)), this.syncFace(), this.st.active && this.spin(true), this.root.dirty());
  }
  kbdTag = null;
  captionLabel = null;
  st = { selected: false, active: false, glow: false, disabled: false };
  halo_ = false;
  set halo(e2) {
    if (e2 === this.halo_) return;
    this.halo_ = e2, this.fit();
    let t2 = this.iconName;
    this.iconName = ``, this.icon = t2, this.count = this.cnt;
  }
  get ico() {
    return this.halo_ ? B : this.brand_ ? V * V : V;
  }
  fit() {
    let e2 = this.size, t2 = this.brand_ ? -(e2 * 0.09999999999999998) / 2 : this.disc_ ? 0 : Math.round(e2 * (this.ico - 1) / 2) + 8;
    this.face.lay.abs = { x: -t2, y: -t2 }, this.face.lay.w = this.face.lay.h = e2 + 2 * t2;
  }
  brand_ = false;
  set brand(e2) {
    if (e2 === this.brand_) return;
    this.brand_ = e2, this.disc_ = e2 || this.disc_, this.edgeBase = e2 || F() ? 0 : H, this.fit(), this.syncFace();
    let t2 = this.iconName;
    this.iconName = ``, this.icon = t2, this.root.dirty();
  }
  disc_ = false;
  set disc(e2) {
    e2 !== this.disc_ && (this.disc_ = e2, this.fit(), this.syncFace(), this.root.dirty());
  }
  iconName = ``;
  size;
  setTimer(e2) {
    if (!e2) {
      this.timer && (this.timer.shown = false);
      return;
    }
    if (!this.timer) {
      let e3 = Math.round(this.size * 0.12);
      this.timer = this.add(new P(this.root, { abs: { x: -e3, y: -e3 }, w: this.size + 2 * e3, h: this.size + 2 * e3 }, { color: p.gold500, width: 5, track: `rgba(255,255,255,0.35)` }));
    }
    this.timer.shown = true, this.timer.set(e2.frac, e2.warn, 96);
  }
  tip = () => [``, ``];
  act = () => {
  };
  constructor(e2, t2, n2, i2) {
    if (super(e2, { w: t2, h: t2 }), this.size = t2, this.face = this.add(new y(e2, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, `menu-halo`, null)), this.pic = this.add(new h(e2, { abs: { x: 0, y: 0 }, w: t2, h: t2 })), this.pic.sticker = this.edgeBase, this.fit(), this.badge = this.add(new T(e2, { abs: { r: 1, y: 1 } })), this.badge.count = 0, i2 && !r.touch) {
      let t3 = this.add(new y(e2, { minW: 19, pad: [2.5, 5], dir: `row`, justify: `center` }, `kbd`, { r: S.sm, fill: [[0, p.navy700], [1, p.navy900]], inset: [[0.5, `rgba(255,255,255,0.22)`]], drop: [[2, 0, `rgba(20,30,60,0.25)`]] }));
      t3.add(new b(e2, {}, { px: U(e2, 13), weight: 800, color: `#ffffff` }, i2)), this.kbdTag = t3;
    }
    this.icon = n2, this.onTap(() => {
      if (this.st.disabled) {
        M(this.scene, N(this), ``, this.st.disabled);
        return;
      }
      this.act();
    }, () => {
      let [e3, t3] = this.tip();
      M(this.scene, N(this), e3, t3);
    });
  }
  on(e2, t2) {
    return this.act = e2, this.tip = t2, this;
  }
  get captionText() {
    return this.capText;
  }
  capText = ``;
  caption(e2, t2 = {}) {
    let n2 = r.dev === `phone`, i2 = r.short, a2 = (i2 ? this.root.fs(`xs`) : W(this.root)) * (r.narrow ? O : 1), o2 = t2.width ?? (n2 || r.touch && t2.floating ? 0 : this.size + 14), s2 = o2 ? o2 - (i2 ? 6 : G) : this.size * (t2.floating ? 2 : i2 ? 1.5 : 1.7);
    r.touch && (a2 = Math.max(a2, 12 * density()));
    if (!this.captionLabel) {
      let e3 = !r.narrow;
      this.captionLabel = this.add(new A(this.root, {}, { px: a2, weight: 800, color: e3 || !i2 ? `#ffffff` : p.gold100, halo: p.navy950, stroke: e3 ? 3.5 : i2 ? 2 : 3, shadowY: 1, align: `center` }, 1.2, 1));
    }
    let c2 = this.captionLabel;
    this.capText = e2, c2.lay = {}, c2.shown = !!e2, c2.text = e2;
    if (r.touch) {
      // One long label must not make every combat and menu caption smaller.
      J.delete(this), c2.max = t2.floating ? 1 : 2, c2.style({ px: a2, ls: 0, maxLines: c2.max }), c2.setWrap(Math.max(1, s2)), this.nat_ = e2 ? this.capPx_ = a2 : 0, c2.measure();
      return this.lay.h = t2.floating ? this.size : e2 ? this.size - 2 + Math.ceil(c2.mh) : this.size + k(), this;
    }
    return c2.max = 1, c2.setWrap(0), this.nat_ = e2 ? this.capPx_ = i2 ? j(c2, a2, s2) : q(c2, a2, s2) : 0, J.add(this), Y(), r.short ? (this.lay.h = t2.floating ? this.size : this.size + k(), this) : (c2.measure(), this.lay.h = t2.floating ? this.size : e2 ? this.size - 2 + Math.ceil(c2.mh) : this.size + k(), this);
  }
  capPx_ = 0;
  capNudge = [0, 0];
  get natural() {
    return this.nat_;
  }
  nat_ = 0;
  set capPx(e2) {
    this.captionLabel?.shown && e2 !== this.capPx_ && (this.capPx_ = e2, this.captionLabel.style({ px: e2 }), this.root.dirty());
  }
  get captionOver() {
    let e2 = this.captionLabel;
    return e2?.shown ? (e2.measure(), Math.max(0, (e2.mw - this.size) / 2)) : 0;
  }
  set icon(e2) {
    if (e2 === this.iconName) return;
    this.iconName = e2;
    let t2 = a.sticker(e2), n2 = this.size, r2 = this.ico, i2 = t2 ? { key: `ic:${e2}`, url: t2 } : w(e2);
    this.pic.lay.w = this.pic.lay.h = n2 * r2, this.pic.lay.abs = { x: (n2 - n2 * r2) / 2, y: (n2 - n2 * r2) / 2 }, this.pic.src(i2?.key ?? ``, i2?.url), this.root.dirty();
  }
  get icon() {
    return this.iconName;
  }
  badgeLeft = false;
  set count(e2) {
    let t2 = `${e2}|${this.halo_}|${this.badgeLeft}|${this.size}`;
    if (t2 === this.cntSig) return;
    this.cntSig = t2;
    let n2 = e2 === true || typeof e2 == `number` && e2 > 9, r2 = typeof e2 == `number` && typeof this.cnt == `number` && e2 > this.cnt && this.cnt > 0;
    this.cnt = e2, this.badge.count = e2, r2 && this.st.glow && this.beckon(true);
    let i2 = this.halo_ ? Math.round(this.size * 0.30000000000000004 / 2) - 2 : 0;
    this.badge.lay.minW = n2 ? 15 : 18, this.badge.lay.h = n2 ? 15 : 18;
    let a2 = n2 ? -1 - i2 : -5 - i2, o2 = n2 ? -1 - i2 : -6 - i2;
    this.badge.lay.abs = this.badgeLeft ? { x: a2, y: o2 } : { r: a2, y: o2 }, this.root.dirty(), n2 && !this.dotOn && (this.dotOn = true, c() || this.scene.tweens.add({ targets: this.badge.c, alpha: 0.45, duration: 1200, yoyo: true, repeat: 3, ease: `Sine.easeInOut` })), n2 || (this.dotOn = false, this.scene.tweens.killTweensOf(this.badge.c), this.badge.c.setAlpha(1));
  }
  dotOn = false;
  cnt = 0;
  cntSig = ``;
  set state(e2) {
    let t2 = { selected: !!e2.selected, active: !!e2.active, glow: !!e2.glow, disabled: e2.disabled || false }, n2 = this.st;
    (t2.selected !== n2.selected || t2.active !== n2.active || t2.glow !== n2.glow || t2.disabled !== n2.disabled) && (this.st = t2, this.syncFace(), this.pic.img.setTint(t2.disabled ? 9079434 : 16777215), t2.active !== n2.active && this.spin(t2.active), t2.glow !== n2.glow && this.beckon(t2.glow));
  }
  beckon(e2) {
    let t2 = this.scene.tweens, n2 = this.face.c, r2 = this.pic;
    t2.killTweensOf([n2, this.bob]), n2.setAlpha(1), this.bob.o = 0, r2.c.y = Math.round(r2.y * this.k), e2 && !c() && (t2.add({ targets: n2, alpha: 0.35, duration: 520, yoyo: true, repeat: 5, ease: `Sine.easeInOut` }), t2.add({ targets: this.bob, o: -5, duration: 260, yoyo: true, repeat: 5, repeatDelay: 520, ease: `Cubic.easeOut`, onUpdate: () => {
      r2.c.y = Math.round((r2.y + this.bob.o) * this.k);
    }, onComplete: () => {
      r2.c.y = Math.round(r2.y * this.k);
    } }));
  }
  bob = { o: 0 };
  syncFace() {
    let e2 = this.st, t2 = e2.glow || e2.selected || e2.active, n2 = e2.active ? this.mode_ : null, r2 = n2 && !this.disc_ ? D[n2].color : `#ffffff`, i2 = n2 && !this.disc_ ? 1.5 : this.edgeBase;
    if (r2 !== this.pic.stickerInk || i2 !== this.pic.sticker) {
      this.pic.stickerInk = r2, this.pic.sticker = i2;
      let e3 = this.iconName;
      this.iconName = ``, this.icon = e3;
    }
    this.disc_ ? this.face.setSkin(n2 ? `gemOn-${n2}` : t2 ? `gemOn` : `gem`, n2 ? { ...d.gemOn, fill: [[0, `#ffffff`], [1, g(D[n2].color, 30, `#ffffff`)]] } : t2 ? d.gemOn : d.gem) : this.face.setSkin(n2 ? `menu-halo-${n2}` : t2 ? `menu-halo-on` : `menu-halo`, n2 ? z(D[n2].color) : t2 ? R : null);
  }
  spin(e2) {
    if (!e2) {
      this.ring && (this.scene.tweens.killTweensOf(this.ring), this.ring.setVisible(false));
      return;
    }
    let t2 = this.mode_ ? D[this.mode_].color : p.gold400, n2 = this.k, r2 = Math.round((this.size * this.ico + 10) * n2), i2 = `ui:gemring@${r2}${t2}`;
    if (!this.scene.textures.exists(i2)) {
      let e3 = this.scene.textures.createCanvas(i2, r2 + 2, r2 + 2), a2 = e3.context, o2 = 2.5 * n2;
      a2.strokeStyle = t2, a2.lineWidth = o2, a2.setLineDash([3 * o2, 2 * o2]), a2.beginPath(), a2.arc(r2 / 2 + 1, r2 / 2 + 1, r2 / 2 - o2 / 2, 0, Math.PI * 2), a2.stroke(), e3.refresh();
    }
    this.ring || (this.ring = this.scene.add.image(0, 0, i2), this.c.add(this.ring)), this.ring.setTexture(i2).setVisible(true).setAngle(0), this.place(), this.scene.tweens.killTweensOf(this.ring), c() || this.scene.tweens.add({ targets: this.ring, angle: 360, duration: 3200, repeat: -1 });
  }
  place() {
    this.ring?.setPosition(Math.round(this.size * this.k / 2), Math.round(this.size * this.k / 2));
  }
  arrange(e2, t2, n2, r2) {
    if (this.coin) {
      let e3 = this.halo_ ? Math.round(this.size * 0.30000000000000004 / 2) : 0, t3 = this.coin.size;
      this.coin.lay.abs = { x: this.size - t3 * 0.7 + e3, y: -t3 * 0.3 - e3 };
    }
    this.kbdTag && (this.kbdTag.measure(), this.kbdTag.lay.abs = this.captionLabel ? { x: -3, y: 0 } : { x: (n2 - this.kbdTag.mw) / 2, b: -7 });
    let i2 = this.captionLabel;
    if (i2?.shown && (i2.measure(), i2.lay.abs = { x: (this.size - i2.mw) / 2 + this.capNudge[0], y: this.size - 2 + this.capNudge[1] }), super.arrange(e2, t2, n2, r2), i2?.shown) {
      let e3 = 4 * m(), t3 = i2.c.getWorldTransformMatrix().tx, n3 = i2.mw * this.k;
      i2.c.x += Math.max(e3, Math.min(this.scene.scale.width - e3 - n3, t3)) - t3;
    }
    this.place();
  }
  destroy() {
    this.scene.tweens.killTweensOf([this.badge.c, this.face.c, this.bob, ...this.ring ? [this.ring] : []]), J.delete(this), super.destroy(), Y();
  }
}, Z = { r: S.x2, fill: [[0, `#ffffff`], [1, g(p.gold100, 12, `#ffffff`)]], drop: [[1, 2, v(0.08)], [3, 8, v(0.18)]] }, Q = class extends y {
  constructor(e2, t2) {
    super(e2, t2, `menu-tray-paper-a`, Z), this.c.setInteractive(new L.Geom.Rectangle(0, 0, 1, 1), L.Geom.Rectangle.Contains);
    let n2 = (e3, t3, n3, r2) => r2.stopPropagation();
    this.c.on(`pointerdown`, n2).on(`pointerup`, n2);
  }
};
function $(e2, t2, n2, r2 = t2.size) {
  let i2 = t2.scene, a2 = { rect: () => (n2(), I(i2, t2)), hide: (e3) => t2.c.setAlpha(+!e3), land: () => {
    t2.c.active && (t2.c.setScale(1.25), i2.tweens.add({ targets: t2.c, scale: 1, duration: 320, ease: `Back.easeOut` }));
  }, fly: (e3, n3, i3) => ee(t2, r2, e3, a2, n3, i3) };
  return o.set(e2, a2), () => {
    o.get(e2) === a2 && o.delete(e2);
  };
}
function ee(e2, o2, c2, l2, d2, f2) {
  let h2 = e2.scene, g2 = h2.scene.get(`hudTop`), v2 = g2?.sys.isActive() ? g2 : h2, y2 = Math.round(o2 * e2.k), b2 = r.narrow ? 3.2 : 5, x2 = Math.round(y2 * b2), S2 = `fly:face3:${x2}`, w2 = `fly:rib:${x2}:${n(`ui.changelog.new`)}`;
  if (!v2.textures.exists(S2)) {
    let t2 = Math.round(x2 * 1.7), n2 = v2.textures.createCanvas(S2, t2, t2), r2 = n2.context, i2 = t2 / 2, a2 = x2 / 2, o3 = e2.k * b2, s2 = r2.createRadialGradient(i2, i2, a2 * 0.6, i2, i2, i2);
    s2.addColorStop(0, `rgba(255,226,140,0.75)`), s2.addColorStop(1, `rgba(255,226,140,0)`), r2.fillStyle = s2, r2.fillRect(0, 0, t2, t2);
    let c3 = r2.createLinearGradient(0, i2 - a2, 0, i2 + a2);
    c3.addColorStop(0, `#fff1a8`), c3.addColorStop(0.45, `#f4c13c`), c3.addColorStop(1, `#c98a14`), r2.fillStyle = `rgba(20,30,60,0.28)`, r2.beginPath(), r2.arc(i2, i2 + 2 * o3, a2, 0, Math.PI * 2), r2.fill(), r2.fillStyle = c3, r2.beginPath(), r2.arc(i2, i2, a2, 0, Math.PI * 2), r2.fill(), r2.strokeStyle = `#8a5a00`, r2.lineWidth = 1.2 * o3, r2.stroke();
    let l3 = a2 * 0.86, u2 = r2.createRadialGradient(i2, i2 - l3 * 0.3, 0, i2, i2, l3);
    u2.addColorStop(0, `#ffffff`), u2.addColorStop(1, `#cfe2f8`), r2.fillStyle = u2, r2.beginPath(), r2.arc(i2, i2, l3, 0, Math.PI * 2), r2.fill(), r2.strokeStyle = `#8a5a00`, r2.lineWidth = 0.8 * o3, r2.stroke(), r2.strokeStyle = `rgba(255,255,255,0.75)`, r2.lineWidth = 1.2 * o3, r2.beginPath(), r2.arc(i2, i2, a2 - 1.6 * o3, Math.PI * 1.1, Math.PI * 1.75), r2.stroke(), n2.refresh();
  }
  if (!v2.textures.exists(w2)) {
    let t2 = Math.round(x2 * 1.7), r2 = v2.textures.createCanvas(w2, t2, t2), i2 = r2.context, a2 = t2 / 2, o3 = x2 / 2, s2 = e2.k * b2, c3 = n(`ui.changelog.new`), l3 = Math.round(o3 * 0.36);
    i2.font = `900 ${l3}px ${u}`;
    let d3 = Math.max(o3 * 0.9, i2.measureText(c3).width + l3 * 1.4), f3 = l3 * 1.45, p2 = a2 + o3 * 0.62;
    i2.fillStyle = `#fbf3dc`, i2.strokeStyle = `#d8a743`, i2.lineWidth = 1.5 * s2, i2.beginPath(), i2.roundRect(a2 - d3 / 2, p2 - f3 / 2, d3, f3, f3 / 2), i2.fill(), i2.stroke(), i2.fillStyle = `#d6453a`, i2.textAlign = `center`, i2.textBaseline = `middle`, i2.fillText(c3, a2, p2 + l3 * 0.05), r2.refresh();
  }
  let T2 = c2 ?? a.tile(e2.icon ?? ``), E2 = T2 ? `fly:${T2}` : ``, D2 = () => {
    let t2 = e2.c.getWorldTransformMatrix();
    return [t2.tx + e2.w * e2.k / 2, t2.ty + (e2 instanceof X ? e2.size : e2.h) * e2.k / 2];
  }, O2 = v2.add.container(v2.scale.width / 2, v2.scale.height * 0.42).setDepth(1e4).setAlpha(0).setScale(1.2);
  O2.add([v2.add.image(0, 0, S2).setScale(1 / b2), v2.add.image(0, 0, w2).setScale(1 / b2)]), E2 && i(v2, E2, T2).then((e3) => {
    if (e3 && O2.active) {
      let e4 = v2.add.image(0, 0, E2);
      e4.setScale(y2 * 0.9 / Math.max(e4.width, e4.height)), O2.addAt(e4, 1);
    }
  }), c2 || l2.hide(true), t.sfx(`whoosh`), v2.tweens.add({ targets: O2, alpha: 1, scale: b2, duration: 234, ease: `Back.easeOut` });
  let k2 = { f: 0 }, A2 = O2.x, j2 = O2.y;
  if (d2) {
    let t2 = m() * e2.root.tz, n2 = j2 + x2 * 0.62 + 8 * e2.k, i2 = d2.search(/[:：]/), a2 = i2 > 0 ? d2.slice(0, i2).trim() : ``, o3 = i2 > 0 ? d2.slice(i2 + 1).trim() : d2, c3 = (n3, r2, i3, a3) => {
      let o4 = _({ px: r2, color: i3, halo: p.navy900, stroke: 6, shadowY: 2 }, t2), s2 = v2.add.text(A2, a3 + 6 * e2.k, n3, { fontFamily: u, fontSize: `${Math.round(r2 * 10) / 10}px`, fontStyle: `900`, color: i3, align: `center`, stroke: p.navy900, strokeThickness: o4.sw, shadow: { offsetX: 0, offsetY: o4.sy, color: C(p.navy900, 0.6), blur: o4.blur, stroke: true, fill: true }, padding: { x: 4 * t2 + o4.glow, y: 4 * t2 + o4.glow }, wordWrap: { width: v2.scale.width * 0.86, useAdvancedWrap: true } }).setDepth(1e4).setAlpha(0).setData(`g`, o4.glow);
      return s2.setOrigin(0.5, o4.glow / s2.height);
    }, l3 = (e3) => e3.height - 2 * e3.getData(`g`), h3 = a2 ? c3(a2, e2.root.fs(r.narrow ? `md` : `x2`), p.gold200, n2) : null, g3 = c3(o3, e2.root.fs(`x3`) * (r.narrow ? 1.2 : 1.7), `#ffffff`, h3 ? n2 + l3(h3) * 0.85 : n2), y3 = (h3 ? n2 + l3(h3) * 0.85 : n2) + l3(g3) * 0.92, b3 = f2 ? c3(f2, e2.root.fs(r.narrow ? `md` : `xl`), p.gold100, y3) : null;
    for (let [e3, t3] of [[h3, n2], [g3, h3 ? n2 + l3(h3) * 0.85 : n2], [b3, y3]]) e3 && (v2.tweens.add({ targets: e3, alpha: 1, y: t3, duration: 234, ease: `Cubic.easeOut` }), v2.tweens.add({ targets: e3, alpha: 0, delay: s(f2), duration: 160, ease: `Quad.easeIn`, onComplete: () => e3.destroy() }));
  }
  v2.tweens.add({ targets: k2, f: 1, delay: s(f2), duration: 715, ease: `Cubic.easeInOut`, onUpdate: () => {
    let [e3, t2] = D2();
    O2.setPosition(A2 + (e3 - A2) * k2.f, j2 + (t2 - j2) * k2.f).setScale(b2 - (b2 - 1) * k2.f);
  }, onComplete: () => {
    O2.destroy(), l2.hide(false), l2.land();
    let [t2, n2] = D2(), r2 = `fly:ring:${y2}`;
    if (!v2.textures.exists(r2)) {
      let t3 = v2.textures.createCanvas(r2, y2 + 4, y2 + 4), n3 = t3.context;
      n3.strokeStyle = p.gold400, n3.lineWidth = 3 * e2.k, n3.beginPath(), n3.arc((y2 + 4) / 2, (y2 + 4) / 2, y2 / 2 - 1.5 * e2.k, 0, Math.PI * 2), n3.stroke(), t3.refresh();
    }
    let i2 = v2.add.image(t2, n2, r2).setDepth(1e4).setAlpha(0.9);
    v2.tweens.add({ targets: i2, scale: 1.9, alpha: 0, duration: 560, ease: `Quad.easeOut`, onComplete: () => i2.destroy() });
  } });
}
export { U as i, Q as n, $ as r, X as t };
