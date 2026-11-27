// Thiên Kiếp Lục — src/game/ui/parts.kd.js
const encounterIcons = /* @__PURE__ */ new Set(["kn-ho-tien", "kn-kim-than", "kn-bai-trung", "kn-bat-tu", "kn-linh-dien", "kn-tinh-khu", "kn-thanh-phong", "kn-tam-bao", "kn-dan-dao", "kn-thien-chuy", "kn-thu-trieu", "kn-trich-tinh", "kn-huyet-nguyet", "kn-pha-van", "kn-nhat-kiem", "kn-hac-minh"]);
import "../core/rolldownRuntime.kd.js";
import { n as e } from "../data/artIndex.kd.js";
import { t } from "../core/preloadHelper.kd.js";
import { _ as n, v as r, w as i } from "../core/t.kd.js";
import { t as a } from "../core/art.kd2.js";
import { n as o, t as s } from "../core/brands.kd.js";
import { i as c } from "../engine/dpr.js";
import { t as l } from "../engine/phaser.kd.js";
import { J as u, U as d, Z as f, a as p, i as m, n as h, nt as g, r as _, st as v } from "./node.kd.js";
l();
var y = [`#e0453a`, `#f08a24`, `#e3b52b`, `#4cb85a`, `#3a8fe0`, `#9b5de5`], b = (e2) => y[(e2 - 1) % y.length], x = `#1a2440`, S = (e2) => Math.max(0, Math.min(1, e2));
function C(e2, t2, n2) {
  let r2 = n2 > 0 ? Math.max(1, Math.ceil(e2 / n2)) : 0, i2 = S(e2 / (t2 || 1));
  return { left: r2, total: i2, pct: r2 ? S((e2 - (r2 - 1) * n2) / n2) : i2 };
}
function w(e2, t2 = f.navy800, n2 = false, r2 = false) {
  if (encounterIcons.has(e2)) return { key: `kd-modern:ic:${e2}`, url: `/assets/icon/${e2}.webp` };
  let i2 = s[e2] ?? o[e2] ?? T?.[e2], c2 = n2 ? null : r2 ? a.tile(e2) ?? a.sticker(e2) : a.sticker(e2) ?? (i2 || !T ? null : a.tile(e2));
  if (c2) return { key: `kd-modern:ic:${e2}`, url: c2 };
  if (!i2) return T || D(), null;
  let l2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="128" height="128" fill="${t2}" color="${t2}">${i2}</svg>`;
  return { key: `kd-modern:ic:${e2}:${t2}`, url: `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(l2)))}`, svg: true };
}
var T = null, E = null, D = () => E ??= t(() => import("../shared/virtualGameIcons.kd.js").then((e2) => {
  T = e2.default;
}), []), O = class extends p {
  color;
  vector;
  tileFirst;
  constructor(e2, t2, n2 = ``, r2, i2 = false, a2 = false) {
    super(e2, { w: t2, h: t2 }), this.color = r2, this.vector = i2, this.tileFirst = a2, this.name(n2);
  }
  name(t2, n2 = this.color) {
    if (this.color = n2, this.want = t2, t2.includes(`/`)) return this.src(`kd-modern:ui:${t2}`, e(t2));
    let r2 = t2 ? w(t2, this.color, this.vector, this.tileFirst) : null;
    return t2 && !r2 && !T && D().then(() => {
      this.want === t2 && this.c.active && this.name(t2, this.color);
    }), this.src(r2?.key ?? ``, r2?.url);
  }
  want = ``;
};
function k(e2, t2, n2, r2, i2) {
  let a2 = `kd-modern:ui:seg${t2}@${n2}x${r2}`;
  if (!e2.textures.exists(a2)) {
    let o2 = e2.textures.createCanvas(a2, n2, r2), s2 = o2.context;
    s2.fillStyle = `rgba(20, 30, 60, 0.28)`;
    for (let e3 = 1; e3 < t2; e3++) s2.fillRect(Math.round(n2 * e3 / t2) - Math.max(1, Math.round(i2 * 0.5)), 0, Math.max(1, Math.round(i2 * 0.5)), r2);
    o2.refresh();
  }
  return a2;
}
var A = class extends _ {
  track;
  fill = null;
  fsk = null;
  label;
  want = 0;
  now = 0;
  seg = null;
  segments = 0;
  kind;
  ins = 2;
  constructor(e2, t2, n2, r2 = false, i2 = false) {
    super(e2, t2), this.kind = n2, this.ins = i2 ? 1 : 2, this.track = this.add(new m(e2, { abs: { x: 0, y: 0 } }, `track${i2 ? `L` : ``}${t2.h}`, i2 ? d.trackLight(t2.h) : d.track(t2.h))), this.label = r2 ? this.add(new h(e2, { abs: { x: 0, y: 0 } }, i2 ? { px: e2.fs(`micro`), weight: 900, color: f.ink900, halo: `rgba(255,255,255,0.85)`, stroke: 2.5, shadowY: 0, align: `center` } : { px: e2.fs(`micro`), weight: 900, color: `#ffffff`, halo: f.navy900, stroke: 2.5, shadowY: 1, align: `center` })) : null;
  }
  set value(e2) {
    this.want = Math.max(0, Math.min(1, Number.isFinite(e2) ? e2 : 0));
  }
  glow = null;
  pulseOn = false;
  set pulse(e2) {
    if (e2 !== this.pulseOn) {
      if (this.pulseOn = e2, !this.glow) {
        let e3 = this.kind === `hp` ? `rgba(224,64,64,0.85)` : this.kind === `tv` ? `rgba(242,177,52,0.95)` : this.kind === `boss` ? `rgba(255,60,40,0.75)` : `rgba(58,123,224,0.85)`, t2 = u(this.scene, `bar-glow-${this.kind}`, { r: g.pill, h: this.lay.h, fill: `rgba(255,255,255,0.01)`, drop: [[0, 8, e3]] }, this.k);
        this.glow = this.scene.add.nineslice(-t2.pad, -t2.pad, t2.key, void 0, Math.round(this.w * this.k) + t2.pad * 2, t2.h, t2.l, t2.r, 0, 0).setOrigin(0, 0).setAlpha(0), this.c.addAt(this.glow, 0);
      }
      this.scene.tweens.killTweensOf(this.glow), this.glow.setAlpha(0), e2 && !c() && this.scene.tweens.add({ targets: this.glow, alpha: 1, duration: 700, yoyo: true, repeat: 7, ease: `Sine.easeInOut` });
    }
  }
  intrinsic() {
    return [this.lay.w ?? 60, this.lay.h];
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of [this.track, this.label]) e3 && (e3.lay.w = n2, e3.lay.h = r2, e3.measure());
    super.arrange(e2, t2, n2, r2);
    let i2 = this.k, a2 = this.ins, o2 = this.lyr?.left ? b(this.lyr.left) : ``;
    if (this.fsk = o2 ? u(this.scene, `fill-L${o2}${r2 - a2 * 2}`, { ...d.fill(this.kind, r2 - a2 * 2), fill: [[0, v(o2, 45, `#ffffff`)], [0.55, o2], [1, v(o2, 70, `#000000`)]] }, i2) : u(this.scene, `fill-${this.kind}${r2 - a2 * 2}`, d.fill(this.kind, r2 - a2 * 2), i2), (!this.fill || this.fill.texture.key !== this.fsk.key) && (this.fill?.destroy(), this.fill = this.scene.add.nineslice(Math.round(a2 * i2), Math.round(a2 * i2), this.fsk.key, void 0, 1, this.fsk.h, this.fsk.l, this.fsk.r, 0, 0).setOrigin(0, 0), this.c.addAt(this.fill, this.under ? this.c.getIndex(this.under) + 1 : 1)), this.segments > 0) {
      let e3 = k(this.scene, this.segments, Math.round((n2 - 4) * i2), Math.round((r2 - 4) * i2), i2);
      this.seg || (this.seg = this.scene.add.image(0, 0, e3).setOrigin(0, 0), this.c.addAt(this.seg, 2)), this.seg.setTexture(e3).setPosition(Math.round(a2 * i2), Math.round(a2 * i2));
    }
    this.paintLayers(), this.now = -1, this.tick();
  }
  lyr = null;
  under = null;
  strip = null;
  layers(e2, t2, n2 = []) {
    let r2 = this.lyr?.left ?? 0;
    if (this.lyr = e2 > 0 ? { left: e2, total: t2, ticks: n2 } : null, r2 !== e2 && this.w) {
      this.arrange(this.x, this.y, this.w, this.h);
      return;
    }
    this.paintLayers();
  }
  paintLayers() {
    let e2 = this.lyr, t2 = this.k, n2 = this.w - 4, r2 = this.h - 4, i2 = e2 && e2.left > 1 ? v(b(e2.left - 1), 62, x) : ``;
    if (i2) {
      let e3 = u(this.scene, `bar-under${i2}${r2}`, { r: g.pill, h: r2, fill: i2, gloss: [0.45, `rgba(255,255,255,0.45)`, `rgba(255,255,255,0.12)`] }, t2);
      (!this.under || this.under.texture.key !== e3.key) && (this.under?.destroy(), this.under = this.scene.add.nineslice(Math.round(2 * t2), Math.round(2 * t2), e3.key, void 0, 1, e3.h, e3.l, e3.r, 0, 0).setOrigin(0, 0), this.c.addAt(this.under, this.fill ? this.c.getIndex(this.fill) : 1)), this.under.setSize(Math.round(n2 * t2), e3.h).setVisible(true);
    } else this.under?.setVisible(false);
    if (!e2) {
      if (this.strip) {
        this.strip.bg.setVisible(false), this.strip.fg.setVisible(false);
        for (let e3 of this.strip.ticks) e3.setVisible(false);
      }
      return;
    }
    let a2 = r2 / 2, o2 = a2 - 1.5, s2 = a2 - Math.sqrt(Math.max(0, a2 * a2 - o2 * o2)), c2 = 2 + s2, l2 = n2 - s2 * 2;
    if (!this.strip) {
      let e3 = u(this.scene, `bar-strip-bg`, { r: g.pill, h: 3, fill: `rgba(10,16,36,0.55)` }, t2), n3 = u(this.scene, `bar-strip-fg`, { r: g.pill, h: 3, fill: `rgba(255,255,255,0.85)` }, t2);
      this.strip = { bg: this.scene.add.nineslice(0, 0, e3.key, void 0, 1, e3.h, e3.l, e3.r, 0, 0).setOrigin(0, 0), fg: this.scene.add.nineslice(0, 0, n3.key, void 0, 1, n3.h, n3.l, n3.r, 0, 0).setOrigin(0, 0), ticks: [], x: 0, w: 0 }, this.c.add([this.strip.bg, this.strip.fg]), this.label && this.c.bringToTop(this.label.c);
    }
    let d2 = this.strip, f2 = Math.round((2 + r2 - 3) * t2);
    d2.x = c2, d2.w = l2, d2.bg.setPosition(Math.round(c2 * t2), f2).setSize(Math.max(d2.bg.leftWidth + d2.bg.rightWidth, Math.round(l2 * t2)), d2.bg.height).setVisible(true);
    let p2 = Math.round(l2 * t2 * e2.total);
    for (d2.fg.setPosition(Math.round(c2 * t2), f2).setVisible(p2 >= 2).setSize(Math.max(d2.fg.leftWidth + d2.fg.rightWidth, p2), d2.fg.height); d2.ticks.length < e2.ticks.length; ) {
      let e3 = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setTint(1911368);
      d2.ticks.push(e3), this.c.add(e3);
    }
    d2.ticks.forEach((r3, i3) => {
      let a3 = e2.ticks[i3];
      r3.setVisible(a3 !== void 0), a3 !== void 0 && r3.setPosition(Math.round((2 + a3 * n2 - 1) * t2), f2).setDisplaySize(Math.max(1, Math.round(2 * t2)), Math.round(3 * t2));
    });
  }
  tick(e2 = 16) {
    if (!this.fill || !this.fsk) return;
    let t2 = this.now < 0 ? this.want : this.now + (this.want - this.now) * Math.min(1, e2 / 60);
    if (Math.abs(t2 - this.now) < 5e-4 && this.now >= 0) return;
    this.now = Math.abs(t2 - this.want) < 1e-3 ? this.want : t2;
    let n2 = this.k, r2 = Math.round((this.w - this.ins * 2) * n2), i2 = Math.round(r2 * this.now), a2 = this.fsk.l + this.fsk.r;
    this.fill.setVisible(i2 >= 1), i2 >= a2 ? this.fill.setScale(1, 1).setSize(i2, this.fsk.h) : i2 >= 1 && this.fill.setSize(a2, this.fsk.h).setScale(i2 / a2, 1);
  }
}, j = { r: g.pill, border: [2, `#ffffff`], fill: [[0, `#ff7766`], [0.55, f.rose500], [1, f.rose700]], drop: [[1, 2, `rgba(90,10,10,0.35)`]] }, M = class extends m {
  constructor(e2, t2 = {}) {
    super(e2, { w: 15, h: 15, ...t2 }, `red-dot2`, j);
  }
}, N = () => r.narrow ? 16 : 19, P = class extends m {
  n;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, justify: `center`, ...t2, h: N(), minW: N(), pad: [0, 4] }, `badge2`, j), this.n = this.add(new h(e2, {}, { px: e2.fs(`xs`), weight: 900, color: `#ffffff`, align: `center`, halo: f.rose700, stroke: 2 }));
  }
  v;
  set count(e2) {
    if (e2 === this.v) return;
    this.v = e2;
    let t2 = e2 === true || typeof e2 == `number` && e2 > 9;
    this.shown = !!e2, this.n.text = t2 ? `` : String(e2 || ``), this.lay.minW = this.lay.h = t2 ? 15 : N(), this.root.dirty();
  }
}, F = { xs: `xs`, sm: `xs`, md: `xs`, lg: `xs`, xl: `xs`, x2: `md`, x3: `lg` }, I = class extends _ {
  v;
  u;
  ch;
  chGap;
  sw;
  constructor(e2, t2, a2 = `sm`) {
    let o2 = e2.fs(a2);
    super(e2, { dir: `row`, align: `center`, ...t2 });
    let s2 = this.sw = 1.5;
    this.ch = this.add(new h(e2, {}, { px: r.short ? o2 * 0.95 : o2, weight: 900, italic: true, color: f.gold700, halo: `#ffffff`, stroke: s2, shadowY: 0 }, n(`ui.power.short`))), this.c.once(`destroy`, i(() => {
      this.ch.text = n(`ui.power.short`);
    })), this.chGap = this.add(new _(e2, { w: 0.3 * o2 / e2.k, h: 1 })), this.v = this.add(new h(e2, {}, { px: o2, weight: 900, color: f.navy800, halo: `#ffffff`, stroke: s2, shadowY: 0 }));
    let c2 = r.short ? o2 * 0.66 : e2.fs(F[a2]), l2 = o2 / e2.k, u2 = c2 / e2.k;
    this.lay.h = this.lay.h ?? l2 + 12, this.u = this.add(new h(e2, { pad: [0, 0, 0, 0.22 * u2], dy: (l2 + 12) / 2 - 1.2 * u2 }, { px: c2, weight: 900, color: f.navy800, halo: `#ffffff`, stroke: s2 * 0.8, shadowY: 0 }));
  }
  role(e2) {
    typeof e2 == `number` && (this.lay.h = e2 / this.root.k + 12);
    let t2 = typeof e2 == `number` ? e2 : this.root.fs(e2), n2 = typeof e2 == `number` ? e2 * 0.65 : r.short ? t2 * 0.66 : this.root.fs(F[e2]);
    this.ch.style({ px: r.short ? t2 * 0.95 : t2 }), this.v.style({ px: t2 }), this.u.style({ px: n2, stroke: this.sw * 0.8 }), this.u.lay.pad = [0, 0, 0, 0.22 * n2 / this.root.k], this.u.lay.dy = (t2 / this.root.k + 12) / 2 - 1.2 * n2 / this.root.k;
  }
  dark(e2, t2 = false, n2) {
    let r2 = e2 && t2 ? 4 : this.sw;
    this.ch.style({ color: n2 ?? (e2 ? f.gold300 : f.gold700), halo: e2 ? f.navy900 : `#ffffff`, stroke: r2 });
    for (let t3 of [this.v, this.u]) t3.style({ color: e2 ? `#ffffff` : f.navy800, halo: e2 ? f.navy900 : `#ffffff`, stroke: t3 === this.u ? r2 * 0.8 : r2 });
    return this;
  }
  set bare(e2) {
    this.ch.shown = this.chGap.shown = !e2;
  }
  set value(e2) {
    let t2 = e2.match(/^(.*?\d)\s*(\D*)$/);
    this.v.text = t2 ? t2[1] : e2, this.u.text = t2?.[2] ?? ``, this.u.shown = !!t2?.[2];
  }
};
export { M as a, C as c, I as i, A as n, w as o, O as r, D as s, P as t };
