// Thiên Kiếp Lục — src/game/core/art.kd.js
import "./rolldownRuntime.kd.js";
import { g as e, l as t } from "../engine/tex.kd.js";
import { i as n } from "../engine/dpr.js";
import { t as r } from "../engine/phaser.kd.js";
import { r as i } from "../ui/node.kd.js";
import { c as a, o, r as s } from "../engine/canvasFilter.kd.js";
import { E as c, S as l } from "../ui/pop.kd.js";
r();
function u(e2, t2, n2, r2) {
  let i2 = 3 * e2, a2 = 3 * (n2 - e2) - i2, o2 = 1 - i2 - a2, s2 = 3 * t2, c2 = 3 * (r2 - t2) - s2, l2 = 1 - s2 - c2, u2 = (e3) => ((o2 * e3 + a2) * e3 + i2) * e3, d2 = (e3) => ((l2 * e3 + c2) * e3 + s2) * e3, f2 = (e3) => (3 * o2 * e3 + 2 * a2) * e3 + i2;
  return (e3) => {
    if (e3 <= 0) return 0;
    if (e3 >= 1) return 1;
    let t3 = e3;
    for (let n3 = 0; n3 < 8; n3++) {
      let n4 = u2(t3) - e3, r3 = f2(t3);
      if (Math.abs(n4) < 1e-5 || !r3) break;
      t3 -= n4 / r3;
    }
    return d2(Math.min(1, Math.max(0, t3)));
  };
}
var d = { std: u(0.2, 0.8, 0.2, 1), out: u(0, 0, 0.58, 1), css: u(0.25, 0.1, 0.25, 1), pop: u(0.2, 1.5, 0.4, 1), hero: u(0.2, 1.4, 0.4, 1), slam: u(0.3, 1.3, 0.5, 1), wave: u(0.2, 0.7, 0.3, 1), linear: (e2) => e2 }, f = /* @__PURE__ */ new WeakMap();
function p(e2) {
  let t2 = f.get(e2);
  return t2 && (t2.tw.remove(), f.delete(e2), e2.lay.dx = t2.base[0], e2.lay.dy = t2.base[1]), [e2.lay.dx ?? 0, e2.lay.dy ?? 0];
}
function m(e2, t2) {
  let r2 = e2.c, i2 = p(e2), a2 = t2.scale0 ?? 1, o2 = t2.dy0 ?? 0, s2 = t2.alpha0 ?? 0, c2 = t2.ease ?? d.std, l2 = (t3) => {
    let n2 = c2(t3), l3 = a2 + (1 - a2) * n2;
    r2.setScale(l3).setAlpha(Math.max(0, Math.min(1, s2 + (1 - s2) * Math.min(1, t3 === 1 ? 1 : n2)))), e2.lay.dx = i2[0] + e2.w * (1 - l3) / 2, e2.lay.dy = i2[1] + e2.h * (1 - l3) / 2 + o2 * (1 - n2), e2.root.dirty();
  };
  if (n()) return l2(1), null;
  let u2 = { f: 0 };
  l2(0);
  let m2 = e2.scene.tweens.add({ targets: u2, f: 1, duration: t2.ms, delay: t2.delay ?? 0, ease: `Linear`, onUpdate: () => l2(u2.f), onComplete: () => {
    f.delete(e2), l2(1);
  } });
  return f.set(e2, { tw: m2, base: i2 }), m2;
}
var h = (e2, t2, n2 = 0) => m(e2, { ms: t2, delay: n2, ease: d.css });
function g(e2, t2, r2 = 160) {
  if (n()) return;
  let i2 = { f: 0 }, a2 = () => e2.lay.dy ?? 0, o2 = 0;
  e2.scene.tweens.add({ targets: i2, f: 1, duration: r2, delay: t2, ease: `Linear`, onUpdate: () => {
    let t3 = d.out(i2.f), n2 = 3 * (t3 < 0.4 ? t3 / 0.4 : (1 - t3) / 0.6);
    e2.lay.dy = a2() - o2 + n2, o2 = n2, e2.root.dirty();
  }, onComplete: () => {
    e2.lay.dy = a2() - o2, o2 = 0, e2.root.dirty();
  } });
}
var _ = 15e3;
function v(e2, t2, n2) {
  let r2 = new Set(e2.tweens.getTweens());
  n2();
  let i2 = e2.tweens.getTweens().filter((e3) => !r2.has(e3));
  if (t2 > 0) for (let e3 of i2) e3.seek(Math.min(t2, _), void 0, true);
  return i2;
}
function y(e2, t2, r2, i2, a2) {
  if (n() || !t2) return a2(t2), () => {
  };
  let o2 = { v: 0 };
  a2(0);
  let s2 = e2.tweens.add({ targets: o2, v: t2, duration: r2, delay: i2, ease: `Linear`, onUpdate: () => a2(o2.v), onComplete: () => a2(t2) });
  return () => s2.remove();
}
function b(e2, t2) {
  if (!t2) return;
  let n2 = e2.getContext(`2d`), r2 = n2.getImageData(0, 0, e2.width, e2.height);
  s(r2.data, t2), n2.putImageData(r2, 0, 0);
}
var x = (e2, t2) => Object.assign(document.createElement(`canvas`), { width: Math.max(1, Math.ceil(e2)), height: Math.max(1, Math.ceil(t2)) }), S = class extends l {
  loaded = Promise.resolve();
  pic = null;
  url = ``;
  o;
  constructor(e2, t2, n2 = ``, r2 = {}) {
    let i2 = Math.max(0, ...(r2.shadows ?? []).map(([e3, t3]) => Math.abs(e3) + t3 * 1.5));
    super(e2, t2, (e3, t3, n3, r3) => {
      let a2 = this.pic;
      if (!a2) return;
      let o2 = a2.height * (this.o.top ?? 1), s2 = this.o.fit === `width` ? n3 / a2.width : Math.min(n3 / a2.width, r3 / o2), c2 = a2.width * s2, l2 = o2 * s2, [u2, d2] = this.o.pos ?? [0.5, 0.5], f2 = (n3 - c2) * u2, p2 = (r3 - l2) * d2, m2 = this.o.shadows ?? [], h2 = Math.ceil(i2 * t3);
      if (this.o.flip && (e3.translate(n3, 0), e3.scale(-1, 1)), !m2.length && !this.o.filter) {
        e3.drawImage(a2, 0, 0, a2.width, o2, f2, p2, c2, l2);
        return;
      }
      let g2 = x(n3 + h2 * 2, r3 + h2 * 2);
      g2.getContext(`2d`).drawImage(a2, 0, 0, a2.width, o2, h2 + f2, h2 + p2, c2, l2), b(g2, this.o.filter ?? ``);
      for (let [e4, n4, r4] of m2) {
        let i3 = x(g2.width, g2.height), a3 = i3.getContext(`2d`);
        a3.shadowColor = r4, a3.shadowBlur = n4 * t3, a3.shadowOffsetY = e4 * t3, a3.drawImage(g2, 0, 0), g2 = i3;
      }
      e3.drawImage(g2, -h2, -h2);
    }, i2, () => this.pic ? `art|${this.url}|${JSON.stringify(this.o)}` : ``), this.o = r2, this.src(n2);
  }
  src(e2) {
    return e2 === this.url ? this : (this.url = e2, this.pic = e2 ? c(e2) : null, this.blank = !!e2 && !this.pic, this.pic ? (this.update(`${e2}|1`), this.loaded = Promise.resolve(), this) : (this.update(`${e2}|0`), this.loaded = e2 ? t(e2).then((t2) => {
      this.url === e2 && this.c.active && (this.pic = t2, this.blank = false, this.update(`${e2}|1`));
    }) : Promise.resolve(), this));
  }
}, C = class extends i {
  img;
  url = ``;
  key = ``;
  i = 0;
  ev = null;
  o;
  constructor(e2, t2, n2) {
    super(e2, t2), this.o = n2, this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add(this.img);
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  src(t2) {
    return t2 === this.url ? this : (this.url = t2, this.ev?.remove(), this.ev = null, this.img.setVisible(false), e(t2, (e2) => {
      if (this.url !== t2 || !this.c.active) return;
      let { cols: r2, rows: i2, fps: a2 } = this.o, o2 = r2 * i2, s2 = Math.floor(e2.width / r2), c2 = Math.floor(e2.height / i2), l2 = this.scene.textures;
      if (this.drop(), this.key = `kd-modern:ui:clip|${t2}`, !l2.exists(this.key)) {
        let t3 = l2.addImage(this.key, e2);
        for (let e3 = 0; e3 < o2; e3++) t3.add(e3, 0, e3 % r2 * s2, Math.floor(e3 / r2) * c2, s2, c2);
      }
      this.i = n() ? this.o.still ?? 0 : 0, this.img.setTexture(this.key, this.i).setVisible(true), this.fit(), n() || (this.ev = this.scene.time.addEvent({ delay: 1e3 / a2, loop: true, callback: () => {
        this.i = (this.i + 1) % o2, this.img.setFrame(this.i);
      } }));
    }), this);
  }
  fit() {
    this.key && this.img.setDisplaySize(this.w * this.k, this.h * this.k);
  }
  drop() {
    this.key && this.scene.textures.exists(this.key) && this.scene.textures.remove(this.key), this.key = ``;
  }
  paint() {
    super.paint(), this.fit();
  }
  destroy() {
    this.ev?.remove(), this.img.setVisible(false), this.drop(), super.destroy();
  }
}, w = 0, T = class extends i {
  img;
  key = `kd-modern:ui:scene${++w}`;
  pic = null;
  src0 = null;
  url = ``;
  o;
  waveS = null;
  t0 = 0;
  lastDraw = -1e9;
  drawnSig = ``;
  constructor(t2, n2, r2, i2 = {}) {
    super(t2, n2), this.o = i2, this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add(this.img), this.url = r2, this.t0 = performance.now(), r2 && e(r2, (e2) => {
      this.url === r2 && this.c.active && (this.pic = e2, this.src0 = null, this.drawnSig = ``, this.redraw(true));
    });
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  restart(e2 = 0) {
    this.t0 = performance.now() - e2, this.drawnSig = ``;
  }
  wave(e2) {
    this.waveS = e2, this.drawnSig = ``;
  }
  lastSize = ``;
  paint() {
    super.paint();
    let e2 = `${this.w}x${this.h}`;
    this.redraw(e2 !== this.lastSize), this.lastSize = e2;
  }
  tick() {
    this.redraw(false);
  }
  state(e2) {
    let t2 = n() ? 1e9 : e2 - this.t0, r2 = this.o.pan, i2 = r2 ? Math.min(1, t2 / r2.ms) : 1, a2 = r2 ? r2.from + (1 - r2.from) * d.out(i2) : 1, o2 = null, s2 = false, c2 = this.waveS;
    if (c2) {
      let e3 = (t2 - c2.delay) / c2.ms;
      if (e3 >= 0 && e3 < 1) {
        let t3 = d.wave(e3), n2 = 0.4 + 2.2 * t3, r3 = c2.border - (c2.border - 1) * t3;
        o2 = { r: (c2.size / 2 - r3 / 2) * n2, bw: r3 * n2, a: 0.9 * (1 - t3) };
      }
      s2 = e3 < 1;
    }
    return { s: a2, wave: o2, moving: i2 < 1 || s2 };
  }
  redraw(e2) {
    if (this.w <= 0 || this.h <= 0) return;
    let t2 = performance.now(), n2 = this.state(t2);
    if (n2.moving && !e2 && t2 - this.lastDraw < 32) return;
    let r2 = n2.moving ? 0.5 : 1, i2 = this.k * r2, a2 = Math.max(1, Math.round(this.w * i2)), o2 = Math.max(1, Math.round(this.h * i2)), s2 = n2.moving ? `${t2}` : `${a2}x${o2}|${!!this.pic}`;
    if (s2 === this.drawnSig) return;
    this.drawnSig = s2, this.lastDraw = t2;
    let c2 = n2.moving ? `${this.key}l` : this.key, l2 = this.scene.textures, u2 = l2.exists(c2) ? l2.get(c2) : null;
    u2 && (u2.width !== a2 || u2.height !== o2) && u2.setSize(a2, o2), u2 ??= l2.createCanvas(c2, a2, o2);
    let d2 = u2.context;
    d2.clearRect(0, 0, a2, o2), this.draw(d2, a2, o2, i2, n2.s, n2.wave), u2.refresh(), this.img.setTexture(c2).setScale(1 / r2).setVisible(true);
  }
  draw(e2, t2, n2, r2, i2, s2) {
    let [c2, l2, u2, d2] = (this.o.corners ?? [0, 0, 0, 0]).map((e3) => Math.min(e3 * r2, t2 / 2, n2 / 2));
    e2.save(), e2.beginPath(), e2.moveTo(c2, 0), e2.arcTo(t2, 0, t2, n2, l2), e2.arcTo(t2, n2, 0, n2, u2), e2.arcTo(0, n2, 0, 0, d2), e2.arcTo(0, 0, t2, 0, c2), e2.closePath(), e2.clip();
    let f2 = this.pic;
    if (f2) {
      let r3 = this.o.pan?.from ?? 1, [a2, s3] = this.o.focus ?? [0.5, 0.5], c3 = Math.round(this.w * this.k), l3 = Math.round(this.h * this.k);
      if (!this.src0 || this.src0.W !== c3 || this.src0.H !== l3) {
        let e3 = Math.max(c3 / f2.width, l3 / f2.height) * r3, t3 = x(f2.width * e3, f2.height * e3);
        t3.getContext(`2d`).drawImage(o(f2, this.o.filter ?? ``), 0, 0, t3.width, t3.height), this.src0 = { cv: t3, W: c3, H: l3 };
      }
      let u3 = this.src0.cv, d3 = Math.max(t2 / u3.width, n2 / u3.height) * r3, p3 = u3.width * d3, m2 = u3.height * d3, h2 = (t2 - p3) * a2, g2 = (n2 - m2) * s3;
      e2.drawImage(u3, t2 / 2 + (h2 - t2 / 2) * i2, n2 / 2 + (g2 - n2 / 2) * i2, p3 * i2, m2 * i2);
    }
    if (this.o.shade?.length) {
      let r3 = this.o.shade;
      a(e2, t2, n2, (e3, t3, n3) => {
        let i3 = e3.createLinearGradient(0, 0, 0, n3);
        for (let [e4, t4] of r3) i3.addColorStop(e4, `rgba(0,0,0,${t4 * 0.6})`);
        e3.fillStyle = i3, e3.fillRect(0, 0, t3, n3);
      });
    }
    if (this.o.pool) {
      let [r3, i3, a2] = this.o.pool, o2 = t2 * 0.4;
      e2.save(), e2.translate(t2 * r3, n2 * i3), e2.scale(1, 0.42);
      let s3 = e2.createRadialGradient(0, 0, 0, 0, 0, o2);
      s3.addColorStop(0, `rgba(0,0,0,${a2 * 0.6})`), s3.addColorStop(0.55, `rgba(0,0,0,${a2 * 0.6 * 0.6})`), s3.addColorStop(1, `rgba(0,0,0,0)`), e2.fillStyle = s3, e2.fillRect(-o2, -o2, o2 * 2, o2 * 2), e2.restore();
    }
    let p2 = this.waveS;
    s2 && p2 && (e2.globalAlpha = s2.a, e2.strokeStyle = p2.color, e2.lineWidth = s2.bw * r2, e2.beginPath(), e2.arc(t2 * p2.x, n2 * p2.y, s2.r * r2, 0, Math.PI * 2), e2.stroke(), e2.globalAlpha = 1), e2.restore();
  }
  destroy() {
    let e2 = this.scene?.textures;
    super.destroy();
    for (let t2 of [this.key, `${this.key}l`]) e2?.exists(t2) && e2.remove(t2);
  }
};
export { u as a, h as c, d as i, v as l, C as n, y as o, T as r, m as s, S as t, g as u };
