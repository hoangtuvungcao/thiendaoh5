// Thiên Kiếp Lục — src/game/ui/backdrop.js
import "../core/rolldownRuntime.js";
import { a as e } from "../data/artIndex.js";
import { v as t, y as n } from "../core/i18nTranslator.js";
import { m as r } from "../core/responsiveUiScaler.js";
import { i, n as a } from "../engine/warmArt.js";
import { p as o, t as s } from "../engine/tex.js";
import { n as c } from "../engine/motion.js";
import { t as l } from "../engine/phaser.js";
import { Q as u, h as d } from "./canvasFlexLayoutNode.js";
import { E as f } from "./pop.js";
l();
var p = class {
  scene;
  o;
  sky;
  arts = [];
  mists = [];
  motes = [];
  veil;
  depth;
  tws = [];
  gone = false;
  request = 0;
  constructor(t2, n2, r2 = 0) {
    this.scene = t2, this.depth = r2, this.o = { veil: `center`, motes: `#ffe39a`, mirror: false, narrowFocus: [0.5, 0.5], shiftX: 0, still: false, ...n2, art: n2.art }, this.sky = t2.add.image(0, 0, this.tex(`sky`, (e2, t3, n3) => {
      let r3 = e2.createLinearGradient(0, 0, 0, n3);
      r3.addColorStop(0, u.sky100), r3.addColorStop(1, u.navy200), e2.fillStyle = r3, e2.fillRect(0, 0, t3, n3);
    }, 4, 256)).setOrigin(0, 0).setDepth(r2);
    let i2 = a(), o2 = e(this.o.art), s2 = !!i2 && i2 !== o2;
    s2 && this.show(i2, false), this.show(o2, s2 || !f(o2)), c() || this.makeMist(), this.makeMotes(), this.veil = t2.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setDepth(r2 + 0.5), this.paintVeil(), this.resize();
  }
  get W() {
    return this.scene.scale.width;
  }
  coverW(e2) {
    let t2 = Math.min(1, 2 / Math.max(1, window.devicePixelRatio || 1)), n2 = /-m(\.s)?\.webp/.test(e2) ? 3 / 4 : 16 / 9;
    return Math.ceil(Math.max(this.W * t2 + this.o.shiftX * t2, this.H * t2 * n2) * 1.05);
  }
  get H() {
    return this.scene.scale.height;
  }
  tex(e2, t2, n2, r2) {
    let i2 = `bd:${e2}`;
    if (this.scene.textures.exists(i2)) return i2;
    let a2 = this.scene.textures.createCanvas(i2, n2, r2);
    return t2(a2.context, n2, r2), a2.refresh(), i2;
  }
  show(e2, t2) {
    let n2 = ++this.request, r2 = `bd:art:${e2}`, a2 = this.scene, o2 = () => {
      if (this.gone || n2 !== this.request || !a2.textures.exists(r2)) return;
      let o3 = a2.add.image(0, 0, r2).setDepth(this.depth + 0.1 + this.arts.length * 1e-3), s2 = { im: o3, url: e2, tw: null };
      this.arts.push(s2), i(e2), this.fit(s2), this.drift(s2), t2 && this.arts.length > 1 && !c() ? (o3.setAlpha(0), a2.tweens.add({ targets: o3, alpha: 1, duration: this.o.fadeMs ?? 700, onComplete: () => this.dropOld(s2) })) : t2 && !c() ? (o3.setAlpha(0), a2.tweens.add({ targets: o3, alpha: 1, duration: 450, ease: `Cubic.easeOut` })) : this.dropOld(s2);
    }, l2 = f(e2);
    a2.textures.exists(r2) ? o2() : !t2 && l2 ? (a2.textures.addImage(r2, l2), o2()) : s(e2, 0, 0, this.coverW(e2)).then((e3) => {
      if (!e3 || this.gone || n2 !== this.request || a2.textures.exists(r2)) {
        e3 && !this.gone && n2 === this.request && o2();
        return;
      }
      d({ scene: a2, flushPend: () => (!this.gone && n2 === this.request ? (a2.textures.exists(r2) || a2.textures.addImage(r2, e3), o2()) : e3 instanceof HTMLCanvasElement && (e3.width = e3.height = 0), true) });
    });
  }
  dropOld(e2) {
    let t2 = this.arts.findIndex((t3) => t3.im === e2.im);
    for (let e3 of this.arts.splice(0, Math.max(0, t2))) e3.tw?.remove(), e3.im.destroy(), this.release(e3.url);
  }
  release(e2) {
    let t2 = `bd:art:${e2}`, n2 = this.scene.textures;
    if (this.arts.some((t3) => t3.url === e2) || !n2.exists(t2)) return;
    let r2 = n2.get(t2).source[0]?.image;
    o(this.scene, t2), !n2.exists(t2) && r2 instanceof HTMLCanvasElement && (r2.width = r2.height = 0);
  }
  fit(e2) {
    let t2 = e2.im, i2 = t2.frame.realWidth || 1, a2 = t2.frame.realHeight || 1, o2 = this.scene.scale.width / Math.max(1, n.w) * r(), s2 = this.o.shiftX * o2, c2 = this.W + s2, l2 = this.H, u2 = Math.max(c2 / i2, l2 / a2), [d2, f2] = this.o.focus ?? (n.w <= 1160 ? this.o.narrowFocus : [0.5, 0.5]), p2 = i2 * u2, m = a2 * u2, h = this.o.mirror ? 0.5 : 0.62;
    t2.setOrigin(0.5, 0.5).setDisplaySize(p2, m).setFlipX(this.o.mirror);
    let g = -s2 + (c2 - p2) * d2, _ = (l2 - m) * f2;
    t2.base = { x: g + p2 / 2, y: _ + m / 2, s: u2, ox: -s2 + c2 * h, oy: l2 * 0.4 }, this.place(t2, 0);
  }
  place(e2, t2) {
    let n2 = e2.base;
    if (!n2) return;
    let r2 = 1 + 0.08 * t2, i2 = this.W, a2 = this.H;
    e2.setScale(n2.s * r2), e2.setPosition(n2.ox + (n2.x - n2.ox) * r2 + i2 * 0.01 * t2, n2.oy + (n2.y - n2.oy) * r2 + a2 * 5e-3 * t2);
  }
  drift(e2) {
    if (e2.tw?.remove(), e2.tw = null, c() || this.o.still) {
      this.place(e2.im, 0);
      return;
    }
    let t2 = { f: 1 };
    e2.tw = this.scene.tweens.add({ targets: t2, f: 0, duration: 46e3, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => this.place(e2.im, t2.f) });
  }
  makeMist() {
    let e2 = this.tex(`mist`, (e3, t2, n2) => {
      e3.save(), e3.translate(t2 / 2, n2 / 2), e3.scale(t2 / 2, n2 / 2);
      let r2 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
      r2.addColorStop(0, `rgba(220,232,255,0.14)`), r2.addColorStop(0.65, `rgba(220,232,255,0)`), e3.fillStyle = r2, e3.fillRect(-1, -1, 2, 2), e3.restore();
    }, 512, 128);
    for (let [t2, n2, r2, i2] of [[0.12, 4e4, 1, 1], [-0.1, 58e3, 0.8, -1]]) {
      let a2 = this.scene.add.image(0, 0, e2).setOrigin(0.5, 1).setDepth(this.depth + 0.2).setAlpha(r2);
      a2.bottom = t2, this.mists.push(a2);
      let o2 = { f: i2 > 0 ? 0 : 1 };
      this.tws.push(this.scene.tweens.add({ targets: o2, f: +(i2 > 0), duration: n2, yoyo: true, repeat: -1, ease: `Linear`, onUpdate: () => {
        a2.x = this.W / 2 + this.W * 1.6 * (-0.06 + 0.12 * o2.f);
      } }));
    }
  }
  makeMotes() {
    for (let e3 of this.motes) e3.destroy();
    this.motes = [];
    let e2 = this.o.motes;
    if (!e2 || c()) return;
    let i2 = this.tex(`mote${e2}`, (t2, n2) => {
      let r2 = t2.createRadialGradient(n2 / 2, n2 / 2, 0, n2 / 2, n2 / 2, n2 / 2);
      r2.addColorStop(0, e2), r2.addColorStop(0.45, e2), r2.addColorStop(1, `rgba(255,255,255,0)`), t2.fillStyle = r2, t2.beginPath(), t2.arc(n2 / 2, n2 / 2, n2 / 2, 0, Math.PI * 2), t2.fill();
    }, 32, 32), a2 = t.touch ? 6 : 24, o2 = this.scene.scale.width / Math.max(1, n.w) * r();
    for (let e3 = 0; e3 < a2; e3++) {
      let t2 = e3 * 37 % 100 / 100, n2 = e3 * 1.7 % 9, r2 = 8 + e3 % 5 * 1.7, a3 = 2 + e3 % 3, s2 = this.scene.add.image(0, 0, i2).setDepth(this.depth + 0.3).setDisplaySize(a3 * 2.6 * o2, a3 * 2.6 * o2).setAlpha(0);
      this.motes.push(s2);
      let c2 = { t: 1 - n2 / r2 }, l2 = () => {
        let e4 = c2.t, n3 = this.W, r3 = this.H;
        s2.setPosition(n3 * t2 + 40 * o2 * e4, r3 + 10 * o2 - (r3 * 0.95 + 10 * o2) * e4).setAlpha(e4 < 0.15 ? e4 / 0.15 * 0.9 : 0.9 * (1 - (e4 - 0.15) / 0.85));
      };
      l2(), this.tws.push(this.scene.tweens.add({ targets: c2, t: 1, duration: r2 * 1e3 * (1 - c2.t), onUpdate: l2, onComplete: () => {
        c2.t = 0, this.gone || this.tws.push(this.scene.tweens.add({ targets: c2, t: 1, duration: r2 * 1e3, repeat: -1, onUpdate: l2 }));
      } }));
    }
  }
  paintVeil() {
    let e2 = this.o.veil;
    if (e2 === `none`) {
      this.veil.setVisible(false);
      return;
    }
    let t2 = this.tex(`veil-${e2}`, (t3, n2, r2) => {
      if (e2 === `column`) {
        t3.save(), t3.translate(n2 * 0.24, r2 * 0.76), t3.scale(n2 * 0.28, r2 * 0.3);
        let e3 = t3.createRadialGradient(0, 0, 0, 0, 0, 1);
        e3.addColorStop(0, `rgba(255,255,255,0.42)`), e3.addColorStop(0.6, `rgba(255,255,255,0.2)`), e3.addColorStop(1, `rgba(255,255,255,0)`), t3.fillStyle = e3, t3.fillRect(-1, -1, 2, 2), t3.restore();
      } else if (e2 === `haze`) {
        t3.fillStyle = `rgba(246,244,238,0.32)`, t3.fillRect(0, 0, n2, r2), t3.save(), t3.translate(n2 / 2, r2 * 0.56), t3.scale(n2 * 0.72, r2 * 0.7);
        let e3 = t3.createRadialGradient(0, 0, 0, 0, 0, 1);
        e3.addColorStop(0, `rgba(246,244,238,0)`), e3.addColorStop(0.7, `rgba(246,244,238,0.18)`), e3.addColorStop(1, `rgba(246,244,238,0.4)`), t3.fillStyle = e3, t3.fillRect(-2, -2, 4, 4), t3.restore();
      } else if (e2 === `left`) {
        let e3 = t3.createLinearGradient(0, 0, n2, 0);
        e3.addColorStop(0, `rgba(0,0,0,0.28)`), e3.addColorStop(0.36, `rgba(0,0,0,0.096)`), e3.addColorStop(0.58, `rgba(0,0,0,0)`), t3.fillStyle = e3, t3.fillRect(0, 0, n2, r2);
      } else if (e2 === `sides`) {
        let e3 = t3.createLinearGradient(0, 0, n2, 0);
        for (let [t4, n3] of [[0, 0.3], [0.2, 0.1], [0.34, 0], [0.5, 0], [0.62, 0.2], [1, 0.36]]) e3.addColorStop(t4, `rgba(29,42,72,${n3})`);
        t3.fillStyle = e3, t3.fillRect(0, 0, n2, r2);
      } else if (e2 === `center`) {
        t3.save(), t3.translate(n2 / 2, r2 * 0.55), t3.scale(n2 * 0.75, r2 * 0.75);
        let e3 = t3.createRadialGradient(0, 0, 0, 0, 0, 1);
        e3.addColorStop(0, `rgba(10,14,30,0.15)`), e3.addColorStop(0.75, `rgba(10,14,30,0.7)`), e3.addColorStop(1, `rgba(10,14,30,0.7)`), t3.fillStyle = e3, t3.fillRect(-2, -2, 4, 4), t3.restore();
        let i2 = t3.createLinearGradient(0, r2, 0, 0);
        i2.addColorStop(0, `rgba(10,14,30,0.85)`), i2.addColorStop(0.45, `rgba(10,14,30,0)`), t3.fillStyle = i2, t3.fillRect(0, 0, n2, r2);
      } else {
        let e3 = t3.createLinearGradient(0, 0, 0, r2);
        e3.addColorStop(0, `rgba(232,240,254,0.35)`), e3.addColorStop(0.3, `rgba(232,240,254,0)`), e3.addColorStop(0.7, `rgba(232,240,254,0)`), e3.addColorStop(1, `rgba(232,240,254,0.45)`), t3.fillStyle = e3, t3.fillRect(0, 0, n2, r2);
      }
    }, 256, 256);
    this.veil.setTexture(t2).setVisible(true);
  }
  set(t2) {
    let n2 = this.o.art, r2 = this.o.veil;
    if (Object.assign(this.o, t2), t2.still !== void 0) for (let e2 of this.arts) this.drift(e2);
    t2.art !== void 0 && t2.art !== n2 && this.show(e(t2.art), true), t2.veil !== void 0 && t2.veil !== r2 && this.paintVeil(), (t2.shiftX !== void 0 || t2.mirror !== void 0 || t2.narrowFocus !== void 0 || t2.focus !== void 0) && this.resize();
  }
  resize() {
    let e2 = this.W, t2 = this.H;
    this.sky.setDisplaySize(e2, t2), this.veil.setDisplaySize(e2, t2);
    for (let e3 of this.arts) this.fit(e3);
    for (let n2 of this.mists) n2.setDisplaySize(e2 * 1.6, t2 * 0.45).setPosition(n2.x || e2 / 2, t2 * (1 - n2.bottom));
  }
  destroy() {
    this.gone = true;
    for (let e2 of this.arts) e2.tw?.remove(), this.scene.tweens.killTweensOf(e2.im), e2.im.destroy();
    for (let e2 of this.arts.splice(0)) this.release(e2.url);
    for (let e2 of this.tws) e2.remove();
    for (let e2 of [...this.mists, ...this.motes]) e2.destroy();
    this.sky.destroy(), this.veil.destroy();
  }
};
export { p as t };
