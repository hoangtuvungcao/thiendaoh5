// Thiên Kiếp Lục — src/game/ui/window.kd.js
const __vite__mapDeps = () => [];
import { r as e } from "../core/rolldownRuntime.kd.js";
import { U as t } from "../core/client.kd.js";
import { wt as n } from "../data/nguyenThan.kd.js";
import { El as r, Qs as i, Zl as a, _f as o, ao as s, dg as c, pg as l, rf as u, wc as d, yf as f } from "../data/maps.kd.js";
import { zc as p } from "../data/tinhVuc.kd.js";
import { t as m } from "../core/audio.js";
import { c as h, i as g, l as _, n as v, o as y } from "../data/artIndex.kd.js";
import { a as b, o as x } from "../core/memory.js";
import { t as S } from "../core/preloadHelper.kd.js";
import { S as C, _ as w, d as T, s as E, v as D } from "../core/t.kd.js";
import { r as O, t as ee } from "../core/session.js";
import { _ as k, v as A } from "../network/track.kd.js";
import { _ as te, c as ne, d as re, n as ie, v as ae } from "../core/uiScale.kd.js";
import { g as oe, l as se, n as ce, t as le, v as ue, y as de } from "../engine/tex.kd.js";
import { t as fe } from "../core/art.kd2.js";
import { f as pe, i as me, n as he, p as j } from "../core/windows.kd.js";
import { t as ge } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { h as _e } from "../data/reward.kd.js";
import { Kr as ve, Vr as ye, qr as be } from "../network/net.kd.js";
import { i as xe, r as Se } from "../engine/dpr.js";
import { l as Ce } from "./copy.kd.js";
import { $ as we, I as Te, T as Ee, U as De, c as Oe, d as ke, i as Ae, n as je, s as M, x as Me, y as Ne } from "../core/assets.kd.js";
import { t as Pe } from "../engine/phaser.kd.js";
import { n as Fe, r as Ie, t as Le } from "../engine/headAxis.kd.js";
import { A as Re, H as ze, K as Be, L as Ve, P as He, Q as Ue, R as We, V as Ge, W as Ke, Y as qe, Z as N, a as Je, at as Ye, et as P, g as Xe, i as F, k as Ze, lt as Qe, m as $e, n as I, nt as L, ot as et, p as tt, r as R, st as z, ut as B, z as nt } from "./node.kd.js";
import { r as V } from "./parts.kd.js";
import { o as rt } from "../engine/canvasFilter.kd.js";
import { D as it, F as at, I as H, N as ot, P as st, _ as ct, l as lt, t as ut, v as dt } from "./layout.kd.js";
import { C as ft, E as pt, F as mt, I as ht, M as U, N as gt, O as _t, P as vt, S as W, _ as yt, b as bt, c as xt, f as St, k as Ct, m as wt, o as Tt, s as Et } from "./pop.kd.js";
import { a as G, c as Dt, d as Ot, l as kt, n as At, o as jt, r as Mt } from "./scroll.kd.js";
import { t as Nt } from "./portrait.kd.js";
import { $ as Pt, A as Ft, B as It, F as Lt, G as Rt, H as zt, I as Bt, J as Vt, K as Ht, P as Ut, Q as Wt, R as Gt, T as Kt, U as qt, V as Jt, W as Yt, X as Xt, Y as Zt, Z as Qt, c as $t, d as en, f as tn, k as nn, l as rn, n as an, o as on, p as sn, q as cn, s as ln, t as K, v as un, w as dn, x as fn, y as pn, z as mn } from "./controls.kd.js";
import { At as hn, M as gn, Ot as _n, U as vn, X as yn, Y as bn, Z as xn, _i as Sn, bi as Cn, di as wn, gi as Tn, i as En, ii as Dn, mt as On, q as kn, t as An, ui as jn } from "../data/item.kd.js";
import { r as Mn } from "../core/art.kd.js";
import { b as Nn } from "./tipModel.kd.js";
import { touchUnits } from "./touchUiMetrics.js";
import { a as Pn, n as Fn, o as In, r as Ln, t as q } from "../data/money.kd.js";
import { a as Rn, s as zn } from "../data/reward.kd2.js";
var J = e(Pe(), 1);
function Bn(e3) {
  let t2 = [], n2 = (e4) => {
    for (let r2 of e4 instanceof Mt ? [...e4.kids, e4.content] : e4.kids) r2.shown && r2.c.visible && (r2.tappable && t2.push(r2), n2(r2));
  };
  return n2(e3), t2;
}
function Vn(e3, t2, n2) {
  if (!e3.length) return null;
  let r2 = t2 === null ? -1 : e3.indexOf(t2);
  return r2 < 0 ? e3[n2 > 0 ? 0 : e3.length - 1] : e3[(r2 + n2 + e3.length) % e3.length];
}
var Y = null, Hn = null, Un = false, Wn = () => {
  Un = true;
}, Gn = () => {
  Hn?.destroy(), Hn = null, Y = null;
}, Kn = (e3) => !!e3 && !!e3.c.scene && e3.shown && e3.c.visible;
function qn(e3) {
  Hn?.destroy();
  let t2 = e3.k, n2 = e3.w * t2, r2 = e3.h * t2, i2 = e3.tapRound ? Math.min(n2, r2) / 2 : Math.min(8 * t2, r2 / 2), a2 = 2 * t2;
  Hn = e3.scene.add.graphics();
  for (let [e4, o2] of [[11, 0.12], [8, 0.2], [5, 0.32]]) Hn.lineStyle(e4 * t2, 16761405, o2).strokeRoundedRect(-a2, -a2, n2 + 2 * a2, r2 + 2 * a2, i2 + a2);
  Hn.lineStyle(2.5 * t2, 16777215, 1).strokeRoundedRect(-a2, -a2, n2 + 2 * a2, r2 + 2 * a2, i2 + a2), e3.c.add(Hn);
}
function Jn(e3) {
  let t2 = () => wt()?.top ?? (Un ? e3() : null), n2 = (e4) => {
    if (e4.ctrlKey || e4.metaKey || e4.altKey || e4.isComposing) return;
    let n3 = document.activeElement;
    if (n3 instanceof HTMLInputElement || n3 instanceof HTMLTextAreaElement || n3 instanceof HTMLSelectElement) return;
    let r3 = t2();
    if (!r3) {
      Y && Gn();
      return;
    }
    if (e4.key === `Tab`) {
      let t3 = Bn(r3), n4 = Vn(t3, Kn(Y) && t3.includes(Y) ? Y : null, e4.shiftKey ? -1 : 1);
      if (e4.preventDefault(), e4.stopPropagation(), !n4) return Gn();
      Y = n4, qn(n4), Dt(n4);
    } else if ((e4.key === `Enter` || e4.key === ` `) && Y) {
      if (!Kn(Y) || !Bn(r3).includes(Y)) return Gn();
      e4.preventDefault(), e4.stopPropagation();
      let t3 = Y;
      t3.sound && m.sfx(`click`), t3.tapNow(), Kn(t3) || Gn();
    }
  }, r2 = () => {
    Un = false, Y && Gn();
  };
  return addEventListener(`keydown`, n2, { capture: true }), addEventListener(`pointerdown`, r2, { capture: true }), () => {
    removeEventListener(`keydown`, n2, { capture: true }), removeEventListener(`pointerdown`, r2, { capture: true }), Gn();
  };
}
var Yn = (e3) => Jt[e3] ? `ui/shell-${e3}` : Qt(e3), Xn = 2e4;
function Zn(e3, t2, n2) {
  let r2 = Object.assign(document.createElement(`canvas`), { width: t2, height: n2 }), i2 = r2.getContext(`2d`);
  return i2.imageSmoothingQuality = `high`, i2.drawImage(e3, 0, 0, r2.width, r2.height), r2;
}
var Qn = class extends F {
  art = null;
  key = ``;
  roof = null;
  paper = null;
  caps = [];
  identity;
  shell;
  requested = false;
  constructor(e3, t2, n2, r2, i2) {
    super(e3, t2, n2, r2), this.identity = i2, this.shell = i2 ? Jt[i2] : void 0;
  }
  load(e3) {
    this.requested = true;
    let t2 = this.shell, n2 = Yn(e3), r2 = v(n2), i2 = this.scene, a2 = i2.textures, o2 = t2 && this.k * Zt(t2, Ht(t2, this.w, D.narrow || D.short)) <= 0.5 ? zt(t2) : null, s2 = `kd-modern:ui:${n2.slice(3)}${o2 ? `:half` : ``}`, c2 = o2 ? o2.w >> 1 : 0, l2 = o2 ? o2.h >> 1 : 0, u2 = (e4) => {
      if (!a2.exists(s2)) {
        if (!e4) return false;
        let t3 = o2 && (e4.width !== c2 || e4.height !== l2) ? Zn(e4, c2, l2) : e4, n3 = a2.addImage(s2, t3);
        o2 && n3 && (n3.customData.tf = 0.5);
      }
      return this.key = s2, de(a2, s2), this.setSkin(`${s2}:ready`, null), true;
    };
    u2(o2 ? null : k(r2)) || (o2 ? le(r2, c2, l2) : se(r2)).then((e4) => {
      e4 && this.c.active && i2.sys?.textures && (u2(e4), this.root.dirty());
    });
  }
  cloudInset() {
    let e3 = this.shell;
    if (!this.key) return super.cloudInset();
    if (!e3) return [12, 12];
    let t2 = Ht(e3, this.w, D.narrow || D.short), [, n2, r2] = cn(e3, t2);
    return [Math.max(n2, Rt(e3, t2)[1]) + 2, r2 + 2];
  }
  setSkin(e3, t2) {
    super.setSkin(this.key ? `${this.key}:ready` : e3, this.key ? null : t2);
  }
  paint() {
    if (super.paint(), this.w < 1 || this.h < 1) return;
    if (!this.key) {
      this.identity && !this.requested && this.c.visible && Xe(this.c.parentContainer, /* @__PURE__ */ new Map()) && this.load(this.identity);
      return;
    }
    let e3 = this.scene.textures.get(this.key);
    if (this.shell) {
      this.paintShell(e3, this.shell);
      return;
    }
    let t2 = e3.getSourceImage(), n2 = 0.3, r2 = Math.round(t2.width * 0.22), i2 = Math.round(t2.height * 0.29), a2 = Math.round(t2.height * 0.24), o2 = Math.max(r2 * 2, this.w / n2), s2 = Math.max(i2 + a2, this.h / n2);
    this.art ? this.art.setSize(o2, s2) : (this.art = this.scene.add.nineslice(0, 0, this.key, void 0, o2, s2, r2, r2, i2, a2).setOrigin(0, 0), this.c.addAt(this.art, 0)), this.art.setScale(this.k * n2);
  }
  paintShell(e3, t2) {
    let n2 = zt(t2), r2 = t2.roof, i2 = t2.panel, a2 = t2.deco, o2 = e3.customData?.tf ?? 1, s2 = (e4) => Math.round(e4 * o2), c2 = (t3, n3, r3, i3, a3) => e3.add(t3, 0, s2(n3), s2(r3), s2(i3), s2(a3));
    e3.has(`paper`) || c2(`paper`, Math.round((i2.inner[0] + i2.inner[1]) / 2) - t2.body.x, n2.body + t2.cut.paper.y0 - t2.body.y + 8, 1 / o2, 1 / o2), e3.has(`body`) || (c2(`capL`, 0, n2.roof, t2.capL - r2.x, r2.h), c2(`tile`, t2.capL - r2.x, n2.roof, t2.P, r2.h), c2(`capR`, t2.capR - r2.x, n2.roof, r2.x + r2.w - t2.capR, r2.h), c2(`plaque`, 0, n2.plaque, t2.plaque.w, t2.plaque.h), c2(`body`, 0, n2.body, t2.body.w, t2.body.h), a2 && c2(`deco`, 0, n2.deco, a2.rect.w, a2.rect.h));
    let l2 = Zt(t2, Ht(t2, this.w, D.narrow || D.short)), u2 = this.k, d2 = this.scene, f2 = u2 * l2 / o2, p2 = (e4) => (e4 - i2.x0) * l2, m2 = (e4) => (e4 - i2.y0) * l2, h2 = p2(t2.body.x), g2 = m2(t2.body.y), _2 = this.w + (t2.body.x + t2.body.w - i2.x1) * l2 - h2, v2 = this.h + (t2.body.y + t2.body.h - i2.bottom) * l2 - g2;
    if (this.art) this.art.setSize(_2 / l2 * o2, v2 / l2 * o2);
    else {
      let e4 = t2.slice;
      this.paper = d2.add.image(0, 0, this.key, `paper`).setOrigin(0, 0), this.art = d2.add.nineslice(0, 0, this.key, `body`, _2 / l2 * o2, v2 / l2 * o2, s2(e4.l), s2(e4.r), s2(e4.t), s2(e4.b)).setOrigin(0, 0), this.roof = d2.add.tileSprite(0, 0, 1, 1, this.key, `tile`).setOrigin(0, 0);
      let n3 = a2 ? [d2.add.image(0, 0, this.key, `deco`).setOrigin(0, 0), d2.add.image(0, 0, this.key, `deco`).setOrigin(0, 0).setFlipX(true).setVisible(a2.mirror > 0)] : [];
      this.caps = [...[`capL`, `capR`, `plaque`].map((e5) => d2.add.image(0, 0, this.key, e5).setOrigin(0, 0)), ...n3], this.c.addAt([this.paper, this.art, ...n3, this.roof, ...this.caps.slice(0, 3)], 0);
    }
    let y2 = Ht(t2, this.w, D.narrow || D.short) / 2, b2 = p2(i2.inner[0]), x2 = (i2.x1 - i2.inner[1]) * l2, S2 = (i2.bottom - t2.cut.paper.y1) * l2;
    this.paper.setPosition(b2 * u2, y2 * u2).setDisplaySize(Math.max(1, (this.w - b2 - x2) * u2), Math.max(1, (this.h - y2 - S2) * u2)), this.art.setPosition(h2 * u2, g2 * u2).setScale(f2);
    let C2 = p2(t2.capL), w2 = this.w + (r2.x + r2.w - i2.x1) * l2 - (r2.x + r2.w - t2.capR) * l2, T2 = w2 - C2, E2 = T2 / (Math.max(1, Math.round(T2 / (t2.P * l2))) * t2.P * l2);
    this.roof.setPosition(Math.floor(C2 * u2) - 1, m2(r2.y) * u2).setSize(Math.ceil(T2 * u2) + 2, r2.h * l2 * u2).setTileScale(f2 * E2, f2).setTilePosition(-1 / (f2 * E2), 0);
    let [O2, ee2, k2, A2, te2] = this.caps;
    if (O2.setScale(f2).setPosition(p2(r2.x) * u2, m2(r2.y) * u2), ee2.setScale(f2).setPosition(w2 * u2, m2(r2.y) * u2), k2.setScale(f2).setPosition((this.w - t2.plaque.w * l2) / 2 * u2, m2(t2.plaque.y) * u2), a2 && A2 && te2) {
      let e4 = a2.rect, t3 = this.h - (i2.bottom - (e4.y + e4.h)) * l2, n3 = this.w - (i2.x1 - i2.inner[1]) * l2;
      A2.setScale(f2).setPosition(p2(e4.x) * u2, (t3 - e4.h * l2) * u2), te2.setScale(f2 * a2.mirror).setPosition((n3 - e4.w * l2 * a2.mirror) * u2, (t3 - e4.h * l2 * a2.mirror) * u2);
    }
  }
  destroy() {
    let e3 = this.key, t2 = this.scene.textures;
    this.key = ``, super.destroy(), e3 && setTimeout(() => ue(t2, e3), Xn);
  }
}, $n = [[0, false], [2, false], [1, false], [2, true]];
function er(e3, t2, n2, r2, i2 = false, a2 = false) {
  let o2 = t2 * r2 * Ie(e3), s2 = t2 / M.h;
  if (!e3.startsWith(`char/`)) return null;
  let c2 = e3.replace(/^char\//, `idle/`), l2 = y(c2) ? c2 : ``, u2 = l2 || e3.replace(/^char\//, `anim/`);
  if (!i2 && y(u2) && o2 <= M.h) {
    let e4 = _(u2) && o2 <= M.h * 0.5, t3 = e4 ? 0.5 : 1, r3 = l2 ? [ke.down, ke.up, ke.side][n2] ?? 0 : ([je.walk.down, je.walk.up, je.walk.side][n2] ?? 0) + 1, i3 = r3 % 4 * Ae.w + (Ae.w - M.w) / 2, a3 = Math.floor(r3 / 4) * Ae.h + Ae.h - M.h, c3 = (Ae.w - M.w) / 2 - 6, d2 = Ae.h - M.h - 2;
    return { url: v(e4 ? `${u2}.s` : u2), sx: (i3 - c3) * t3, sy: (a3 - d2) * t3, sw: (M.w + c3 * 2) * t3, sh: (M.h + d2) * t3, dx: -c3 * s2, dy: -d2 * s2, dw: (M.w + c3 * 2) * s2, dh: (M.h + d2) * s2, kind: u2.slice(0, u2.indexOf(`/`)), set: u2.slice(u2.indexOf(`/`) + 1) };
  }
  return { url: v(o2 > M.h && !a2 && h(e3) ? `${e3}.big` : e3), sx: -n2, sy: 0, sw: -1, sh: -1, dx: 0, dy: 0, dw: M.w * s2, dh: t2, kind: `char`, set: e3.slice(5) };
}
var tr = /* @__PURE__ */ new WeakSet(), nr = { t: 0.18, b: 0.12 }, rr = (e3, t2, n2 = 1) => Math.max(1, Math.floor(Math.min(t2, e3 / (1.18 + n2 - 1)))), ir = (e3, t2, n2 = 380, r2 = 1) => rr(t2, Math.min(n2, e3 / 0.95), r2 + nr.t + nr.b), ar = (e3, t2 = 1) => Math.floor(0.78 * e3 / t2), or = (e3) => e3.sect && e3.gender ? Fe(Me(e3.sect, e3.gender, e3.realm, e3.outfit)) : 1, sr = (e3) => {
  let t2 = 0, n2 = 0;
  for (let r2 = e3; r2; r2 = r2.parent) t2 += r2.c.x, n2 += r2.c.y;
  return [t2, n2];
};
function cr(e3, t2, n2 = 26, r2 = 1) {
  let i2 = e3 * t2 / (M.h / 4), a2 = n2 * i2 / (Te({ zoom: i2 / De(e3) }) * t2);
  return Math.max(0, Math.ceil(a2 + 6 - 0.02 * e3 + (r2 - 1) * e3));
}
var lr = class extends R {
  fig;
  back = null;
  bh;
  breath = null;
  live = null;
  bodyFit = x ? null : new bt();
  fitN = 0;
  filter = ``;
  wantLive = false;
  ready;
  constructor(e3, t2, i2, a2, o2 = 0, s2, c2, l2 = false) {
    super(e3, { ...t2, w: a2 * 0.95, h: a2 * 1.18 }), this.bh = a2;
    let [u2, d2] = $n[(o2 % 4 + 4) % 4];
    this.add(new W(e3, { abs: { x: 0, y: 0 }, w: a2 * 0.95, h: a2 * 1.18 }, (e4, t3, n2) => {
      e4.fillStyle = `rgba(20,30,60,0.15)`, e4.beginPath(), e4.ellipse(n2 / 2, a2 * t3 * 1.02, n2 * 0.28, a2 * t3 * 0.045, 0, 0, Math.PI * 2), e4.fill();
    }, 0, () => `hero-shadow`));
    let f2 = i2.sect && i2.sect in n && i2.gender ? Me(i2.sect, i2.gender, i2.realm, i2.outfit) : null, p2 = f2 ? er(f2, a2, u2, e3.k, !!c2 || l2, !!c2?.noBig) : null, m2 = p2 ? Ie(`${p2.kind}/${p2.set}`) : 1;
    if (p2 && m2 !== 1) {
      let e4 = a2 * M.w / M.h / 2;
      p2.dx = e4 + (p2.dx - e4) * m2, p2.dy = a2 + (p2.dy - a2) * m2, p2.dw *= m2, p2.dh *= m2;
    }
    let h2 = i2.back ? r[i2.back] : void 0, g2 = ``;
    for (let e4 = i2.ml ?? 0; e4 > 0 && !g2; e4--) y(`ml/ring-${e4}`) && (g2 = `ml/ring-${e4}`);
    let _2 = i2.back && h2?.slot === `back` && y(`back/${i2.back}`) ? `back/${i2.back}` : ``, b2 = f2 ? Ne(f2) : ``, x2 = i2.outfit ? r[i2.outfit]?.fx : void 0, C2 = we(!!_2, !!b2 || !!x2?.aura, i2.realm, i2.ml ?? 0), w2 = C2 === `back` ? _2 : C2 === `outfit` ? b2 : C2 === `ml` ? g2 : ``, T2 = w2.startsWith(`ml/`), E2 = u2 === 1 && !!w2 && !T2, D2 = a2 * M.w / M.h, O2 = (a2 * 0.95 - D2) / 2, ee2 = a2 * 1.18 - 0.16 * a2 - a2, k2 = null, A2 = null, te2 = 0, ne2 = a2 * 0.95, re2 = a2 * 1.18, ie2 = () => {
      if (!A2) return null;
      let e4 = E2 && !h2?.wing, t3 = (T2 ? a2 * Oe.mlW : a2 * Oe.backW * (h2?.size ?? 1)) * (e4 ? Oe.frontK : 1), n2 = t3 * A2.height / A2.width, r2 = O2 + D2 / 2 - (u2 === 2 ? a2 * Oe.backSide : 0), i3 = ee2 + a2 * (1 - (e4 ? Oe.frontY : Oe.backY + (T2 ? Oe.mlLift : h2?.lift ?? 0)));
      return { x: r2 - t3 / 2, y: i3 - n2 / 2, w: t3, h: n2 };
    };
    this.fig = this.add(new W(e3, { abs: { x: 0, y: 0 }, w: ne2, h: re2 }, (e4, t3) => {
      e4.save(), d2 && (e4.translate(ne2 * t3, 0), e4.scale(-1, 1)), e4.translate(te2 * t3, 0);
      let n2 = () => {
        let n3 = ie2();
        n3 && A2 && e4.drawImage(this.filter ? rt(A2, this.filter) : A2, n3.x * t3, n3.y * t3, n3.w * t3, n3.h * t3);
      };
      if (E2 || n2(), k2 && p2) {
        let { sy: n3 } = p2, { sx: r2, sw: i3, sh: a3 } = p2;
        i3 < 0 && (i3 = k2.width / 3, a3 = k2.height, r2 = -r2 * i3);
        let o3 = (O2 + p2.dx) * t3, s3 = (ee2 + p2.dy) * t3, c3 = p2.dw * t3, l3 = p2.dh * t3, u3 = !this.filter && this.bodyFit ? this.bodyFit.get(k2, c3 / i3, () => {
          this.c.active && this.fig.update(`fit${++this.fitN}`);
        }, [r2, n3, i3, a3]) : k2;
        u3 ? u3 === k2 ? e4.drawImage(this.filter ? rt(k2, this.filter) : k2, r2, n3, i3, a3, o3, s3, c3, l3) : e4.drawImage(u3, o3, s3, c3, l3) : ft.miss = true;
      }
      E2 && n2(), e4.restore();
    }, 0)), c2?.liveOnly ? (this.fig.c.setAlpha(0), this.kids[0].shown = false) : c2?.bodyless && this.fig.c.setAlpha(0), this.fig.blank = !!(p2 || w2);
    let ae2 = p2 ? Ee(p2.set) : ``, oe2 = () => Promise.all([p2 ? se(p2.url) : null, w2 ? se(v(w2)) : null, ae2 ? fetch(ae2).then((e4) => e4.ok ? e4.json() : null).catch(() => null) : null]).then(([e4, t3, n2]) => {
      if (!this.c.active) return;
      k2 = e4, A2 = t3, te2 = -Le(n2?.[p2.kind], u2) * (a2 / M.h) * m2, this.fig.blank = false;
      let r2 = 0;
      for (let t4 of [e4 && p2 ? { x: O2 + p2.dx, y: ee2 + p2.dy, w: p2.dw, h: p2.dh } : null, ie2()]) t4 && (r2 = Math.max(r2, -t4.x, t4.x + t4.w - ne2, -t4.y, t4.y + t4.h - re2));
      this.fig.out = r2 + Math.abs(te2) + 2, this.fig.update(`b${!!e4}|${+!!t3}`);
    });
    this.ready = l2 ? new Promise((e4) => $e({ scene: this.scene, flushPend: (t3) => this.c.active ? !this.c.visible || !Xe(this.c.parentContainer, t3) ? false : (e4(oe2()), true) : (e4(), true) })) : oe2(), this.wantLive = !!(c2 && f2), c2 && f2 && S(async () => {
      let { LiveHero: e4 } = await import("../data/liveHero.kd.js");
      return { LiveHero: e4 };
    }, []).then(({ LiveHero: e4 }) => {
      if (!this.c.active) return;
      let t3 = this.live = new e4(this.scene.game, i2, a2, this.k, !!c2.mine, o2, !!c2.cosmeticsOnly);
      t3.titleK = c2.titleK ?? 1, t3.titleDrop = c2.titleDrop ?? 0, t3.noBig = !!c2.noBig, t3.stillRealm = !!c2.stillRealm, t3.bodyless = !!c2.bodyless, t3.shown = () => {
        for (let e5 = this.c; e5; e5 = e5.parentContainer) if (!e5.visible) return false;
        return this.scene.sys.isVisible();
      }, t3.frame = () => {
        let e5 = c2.frame?.();
        if (!e5) {
          if (!this.back?.c.active) {
            this.back = null;
            for (let e6 = this.parent; e6 && !this.back; e6 = e6.parent) this.back = e6.kids.find((e7) => tr.has(e7)) ?? null;
          }
          this.back && (e5 = [this.back, 0, 0, this.back.w, this.back.h]);
        }
        if (!e5 || e5[3] <= 0 || e5[4] <= 0) return null;
        let [n3, r2, i3, a3, o3] = e5, [s3, l3] = sr(n3), [u3, d3] = sr(this), f3 = this.k;
        return [s3 - u3 + r2 * f3 + t3.ox, l3 - d3 + i3 * f3 + t3.oy, a3 * f3, o3 * f3];
      }, t3.ceil = () => {
        let e5 = c2.ceil?.();
        return !e5?.c.active || !e5.shown ? null : sr(e5)[1] - sr(this)[1] + e5.h * this.k + t3.oy;
      };
      let n2;
      t3.onBounds = ([e5, r2, i3, a3]) => {
        if (this.c.active) {
          if (!i3 || !a3) {
            n2?.setVisible(false);
            return;
          }
          n2 || (n2 = this.scene.add.image(0, 0, t3.key).setOrigin(0, 0), this.c.addAt(n2, this.c.getIndex(this.fig.c) + 1), this.fig.c.setAlpha(0)), n2.setTexture(t3.key).setPosition(e5 - t3.ox, r2 - t3.oy).setVisible(true);
        }
      };
    });
  }
  breathe(e3 = 0) {
    if (this.breath?.stop(), xe() || this.wantLive) return;
    let t2 = { f: 0 }, n2 = this.fig, r2 = this.scene.tweens.add({ targets: t2, f: 1, duration: 2600, delay: e3, yoyo: true, repeat: 1, ease: `Sine.easeInOut`, onUpdate: () => {
      n2.c.y = Math.round((n2.y + (n2.lay.dy ?? 0) - 4 * t2.f) * this.k);
    }, onComplete: () => {
      n2.c.y = Math.round((n2.y + (n2.lay.dy ?? 0)) * this.k);
    } });
    this.breath = { stop: () => r2.remove() };
  }
  get bodyH() {
    return this.bh;
  }
  destroy() {
    this.breath?.stop(), this.live?.destroy(), this.bodyFit?.destroy(), super.destroy();
  }
};
function ur(e3, t2, n2, r2 = 0) {
  let i2 = [];
  if (!t2) i2 = e3.split(`
`);
  else for (let r3 of e3.split(`
`)) {
    let e4 = [], a2 = ``;
    for (let i3 of r3.split(` `).filter(Boolean)) {
      let r4 = a2 ? `${a2} ${i3}` : i3;
      !a2 || n2(r4) <= t2 + 0.5 ? a2 = r4 : (e4.push(a2), a2 = i3);
    }
    e4.push(a2);
    let o2 = e4.length, s2 = e4[o2 - 1] ?? ``, c2 = e4[o2 - 2] ?? ``;
    if (o2 >= 2 && n2(s2) < t2 / 3 && c2.includes(` `)) {
      let r4 = c2.lastIndexOf(` `), i3 = c2.slice(0, r4), a3 = `${c2.slice(r4 + 1)} ${s2}`, l2 = (e5) => ((t2 - n2(e5)) / t2) ** 2, u2 = 0.217;
      n2(a3) <= t2 + 0.5 && l2(i3) + (n2(a3) < t2 / 3 ? u2 : 0) < l2(c2) + u2 && (e4[o2 - 2] = i3, e4[o2 - 1] = a3);
    }
    i2.push(...e4);
  }
  if (r2 && i2.length > r2) {
    i2 = i2.slice(0, r2);
    let e4 = i2[r2 - 1];
    for (; e4.length > 1 && n2(`${e4}…`) > t2 + 0.5; ) e4 = e4.slice(0, -1);
    i2[r2 - 1] = `${e4.trimEnd()}…`;
  }
  return i2;
}
var dr = String.raw`\d(?:[\d.,  ]*\d)?`, fr = new RegExp(String.raw`(${dr})\s*\/\s*(${dr})`);
function pr(e3) {
  let t2 = fr.exec(e3);
  return t2 ? [`${e3.slice(0, t2.index)} ${e3.slice(t2.index + t2[0].length)}`.replace(/\s+/g, ` `).replace(/([·—–]) [·—–]/g, `$1`).replace(/^[\s:：—–·-]+|[\s:：—–·-]+$/g, ``), `${t2[1]} / ${t2[2]}`] : [e3, ``];
}
function mr(e3) {
  let t2 = e3.search(/\s*(?:[（(:：、，]|,(?=\s))/);
  return t2 > 0 ? e3.slice(0, t2) : e3;
}
var hr = null, gr = (e3) => {
  hr = e3;
}, _r = 1, X = class extends _t {
  constructor(e3, t2, n2, r2 = false) {
    super(e3, fe.sticker(t2) ? n2 : dt(n2), t2, void 0, r2 && fe.sticker(t2) ? _r : 0);
  }
}, vr = { sm: `sm`, md: `md`, lg: `xl`, xl: `x2` }, yr = { sm: 2, md: 3, lg: 5, xl: 6 }, br = { ...Fn, xl: 30 }, xr = class extends R {
  o;
  pic;
  numL;
  key = ``;
  constructor(e3, t2, n2) {
    let r2 = n2.size ?? `md`;
    super(e3, { dir: `row`, align: `center`, gap: yr[r2], ...t2 }), this.o = n2, this.pic = this.add(new X(e3, n2.glyph ?? q[n2.cur ?? `linhThach`], n2.pic ?? br[r2])), this.numL = this.add(new U(e3, {}, { px: n2.px ?? e3.fs(D.short && r2 === `xl` ? `x3` : vr[r2]), weight: r2 === `xl` || n2.px ? 800 : 700, color: P.value }, 1)), this.paintAll();
  }
  get title() {
    return Ln(this.o.cur ?? `linhThach`, this.o.label);
  }
  set(e3) {
    Object.assign(this.o, e3), this.paintAll();
  }
  paintAll() {
    let e3 = this.o, t2 = e3.glyph ?? q[e3.cur ?? `linhThach`];
    t2 !== this.key && (this.key = t2, this.pic.name(t2)), this.numL.text = In(e3.amount, e3.short), this.numL.style({ color: e3.have !== void 0 && e3.have < e3.amount ? P.down : e3.ink ?? P.value });
  }
}, Sr = class extends R {
  tail;
  v;
  kL;
  o;
  constructor(e3, t2, n2) {
    super(e3, { dir: `row`, align: `center`, gap: n2.flat ? 4 : 6, ...t2 }), this.o = n2, this.add(new X(e3, n2.glyph, n2.pic ?? 24));
    let r2 = this.add(new R(e3, { dir: `col`, align: `start`, shrink: 1 }));
    this.kL = r2.add(new U(e3, { shrink: 1 }, { px: e3.fs(`xs`), weight: 700, color: P.sub }, 1.1, 0, n2.label)), this.kL.shown = !n2.flat, this.v = r2.add(new U(e3, {}, { px: n2.px ?? e3.fs(`md`), weight: n2.px ? 800 : 700, color: n2.dim ? P.sub : P.value }, 1.1, 0, T(n2.amount))), this.tail = this.add(new R(e3, { dir: `row`, align: `center`, gap: 4 })), (n2.flat || n2.tip) && this.onTap(() => yt(this.scene, G(this), this.o.tip?.[0] ?? ``, this.o.tip?.[1] ?? this.o.label));
  }
  set amount(e3) {
    this.v.text = T(e3);
  }
  set wait(e3) {
    e3 && (this.v.text = `…`);
  }
  set dim(e3) {
    this.v.style({ color: e3 ? P.sub : P.value });
  }
  numPx(e3) {
    return this.v.style({ px: e3, weight: 800 }), this;
  }
  keyPx(e3, t2) {
    return this.kL.style({ px: e3, color: t2 }), this;
  }
  set(e3) {
    Object.assign(this.o, e3), e3.label !== void 0 && (this.kL.text = e3.label), e3.amount !== void 0 && (this.amount = e3.amount), e3.wait !== void 0 && (this.wait = e3.wait), e3.dim !== void 0 && (this.dim = e3.dim);
  }
};
function Cr(e3) {
  if (!e3.c.active || !e3.scene.sys.isActive() || !e3.scene.sys.settings.visible) return false;
  for (let t3 = e3; t3; t3 = t3.parent) if (!t3.shown) return false;
  let t2 = Ot(e3);
  return t2.w > 2 && t2.h > 2;
}
var wr = /* @__PURE__ */ new Set();
function Tr(e3) {
  let t2 = null;
  for (let n2 of wr) s[n2.item] === e3 && Cr(n2) && (!t2 || n2.lacking && !t2.lacking) && (t2 = n2);
  return t2 ? { node: t2, item: t2.item } : null;
}
var Er = class extends F {
  o;
  haveL;
  needL;
  goBtn = null;
  txt;
  nm = null;
  mark = null;
  live = false;
  stop = null;
  get item() {
    return this.o.item;
  }
  get lacking() {
    return this.o.have < this.o.need;
  }
  constructor(e3, n2, r2) {
    let i2 = D.narrow, a2 = !!r2.compact, o2 = i2 ? 6 : a2 ? 5 : 8, c2 = i2 ? [3, 6, 3, 6] : a2 ? [3, 6, 3, 3] : [4, 6, 4, 6];
    if (super(e3, { dir: `row`, align: `center`, gap: o2, pad: c2.map((e4) => e4 + 1), ...n2 }, `mat-well`, { r: L.md, fill: `rgba(255,255,255,0.6)` }), this.o = r2, !(`go` in r2) && r2.cur === `linhThach`) this.o = r2 = { ...r2, go: () => void hr?.lt(this.scene, G(this), this.o.have, this.o.need) };
    else if (!(`go` in r2) && r2.item) {
      let e4 = r2.item;
      this.o = r2 = { ...r2, go: () => void hr?.item(this.scene, this, e4, Math.max(0, this.o.need - this.o.have)) };
    }
    let l2 = r2.cell ?? (D.short ? r2.size ?? (a2 ? 34 : 40) : r2.size !== void 0 && r2.size < 30 ? r2.size : ut.cost), u2 = r2.cell ? 1 : it();
    if (r2.item) {
      let t2 = this.add(new An(e3, {}, { size: l2, k: u2, compare: false, short: () => Math.max(0, this.o.need - this.o.have) }));
      if (t2.item = { uid: `need-${r2.item}`, id: r2.item, qty: 1 }, Object.hasOwn(s, r2.item)) {
        let t3 = l2 * u2;
        this.mark = this.add(new F(e3, { abs: { x: c2[3] + 1 + t3 - 14, y: -4 }, w: 20, h: 20, dir: `row`, align: `center`, justify: `center` }, `offer-mark`, qe(L.pill, { face: [N.gold100, N.gold300], lip: N.gold400 }))), this.mark.add(new V(e3, 14, `tien-thuong-ganh`)), this.mark.shown = false, wr.add(this);
      }
    } else (r2.cur || r2.glyph) && (r2.glyphBare ? this.add(new X(e3, r2.cur ? q[r2.cur] : r2.glyph, Math.round(l2 * 0.82))) : this.add(new Ct(e3, { shrink: 0 }, l2, false, `plain`, u2)).setIcon(r2.cur ? q[r2.cur] : r2.glyph));
    let d2 = this.txt = this.add(new R(e3, r2.inline && !a2 ? { dir: `row`, align: `center`, gap: 6, grow: 1, shrink: 1 } : { dir: `col`, align: `stretch`, grow: +!a2, shrink: 1 }));
    if (!a2) {
      this.nm = d2.add(new U(e3, {}, { px: e3.fs(r2.fs ?? `sm`), weight: 700, color: P.title }, 1.15, 2, this.title)), this.nm.setWrap(Math.max(40, (n2.w ?? 200) - c2[1] - c2[3] - 2 - l2 * u2 - o2));
      let t2 = this.nm.fontCtx(), i3 = this.title.split(/[^\S ]+/), a3 = (e4) => t2.measureText(e4).width, s2 = a3(this.title);
      for (let e4 = 1; e4 < i3.length; e4++) s2 = Math.min(s2, Math.max(a3(i3.slice(0, e4).join(` `) + ` `), a3(i3.slice(e4).join(` `))));
      d2.lay.minW = Math.ceil(s2 / this.nm.k) + 2;
    }
    let f2 = d2.add(new jn(e3, {}, 3, 0)), p2 = !!(r2.fs || r2.qtyPx);
    this.haveL = f2.add(new U(e3, { shrink: 0 }, { px: r2.qtyPx ?? e3.fs(r2.fs ?? `sm`), weight: p2 ? 800 : 700, color: P.up }, 1.45)), this.needL = f2.add(new U(e3, { shrink: 0 }, { px: r2.qtyPx ?? e3.fs(r2.fs ?? `sm`), weight: p2 ? 700 : 500, color: P.sub }, 1.45)), this.paintAll(), this.mark ? this.stop = H(() => {
      let e4 = !!ve(r2.item);
      t(() => {
        e4 !== this.live && (this.live = e4, this.paintAll());
      });
    }) : r2.cur === `linhThach` && r2.have === t(() => O.linhThach ?? 0) && (this.stop = H(() => {
      let e4 = O.linhThach ?? 0;
      t(() => {
        e4 !== this.o.have && this.set({ have: e4 });
      });
    })), (this.mark || r2.go) && this.onTap(() => {
      this.lacking && be(this.o.item, () => this.o.go?.(this));
    });
  }
  destroy() {
    wr.delete(this), this.stop?.(), super.destroy();
  }
  get title() {
    let e3 = this.o;
    return e3.label ?? (e3.item ? ge.item(e3.item) : e3.cur ? Ln(e3.cur) : ``);
  }
  set(e3) {
    Object.assign(this.o, e3), this.paintAll();
  }
  paintAll() {
    let e3 = this.o, t2 = e3.have >= e3.need, n2 = e3.need <= 0;
    this.haveL.text = Pn(e3.have), this.haveL.style({ color: n2 ? P.title : Ye(e3.have, e3.need) }), this.needL.text = `/ ${Pn(e3.need)}`, this.needL.shown = !n2;
    let r2 = !!e3.go && !t2 && !e3.bare;
    if (r2 && !this.goBtn) {
      let t3 = e3.goLabel ?? (e3.compact ? `` : w(`ui.kit.goFind`)), n3 = D.row, r3 = n3 === `xs` ? D.touch ? 10 : 8 : D.narrow ? 9 : D.touch ? 12 : 10, i2 = t3 ? { shrink: 0 } : { shrink: 0, minW: r3 * 2 + dt(n3 === `xs` ? 12 : 14) + 6 + 2 };
      this.goBtn = this.add(new K(this.root, i2, { size: n3, variant: `soft`, icon: `compass`, text: t3, busy: e3.busy, tip: t3 ? void 0 : w(`ui.kit.goFind`) }, () => be(this.o.item, () => this.o.go?.(this))));
    }
    this.goBtn && (this.goBtn.shown = r2, r2 && this.goBtn.set({ busy: !!e3.busy })), this.mark && (this.mark.shown = this.live && !t2), this.sound = !t2;
  }
  arrange(e3, t2, n2, r2) {
    super.arrange(e3, t2, n2, r2), this.nm && this.txt.w > 0 && Math.abs(this.txt.w - (this.wrapAt ?? 0)) > 0.5 && (this.wrapAt = this.txt.w, this.nm.setWrap(Math.max(40, Math.ceil(this.txt.w))), this.scene.events.once(`prerender`, () => this.root.dirty()));
  }
  wrapAt = null;
}, Dr = class extends R {
  tail;
  nL;
  constructor(e3, t2, n2) {
    super(e3, { dir: `row`, align: `center`, gap: n2.big ? 6 : 5, ...t2 }), this.add(new _t(e3, dt(n2.big ? 16 : 14), `sparkles`, N.gold600)), this.add(new U(e3, {}, { px: e3.fs(`sm`), weight: 700, color: N.gold800 }, 1.45, 0, n2.label));
    let r2 = n2.big ? e3.fs(D.narrow ? `lg` : `xl`) : e3.fs(`md`);
    this.nL = this.add(new U(e3, {}, { px: r2, weight: 800, color: N.jade700 }, n2.big ? 1 : 1.45)), this.tail = this.add(new R(e3, { dir: `row`, align: `center`, gap: 5 })), this.n = n2.n;
  }
  set n(e3) {
    this.nL.text = T(e3);
    let t2 = e3 > 0;
    this.nL.style({ color: t2 ? N.gold700 : N.jade700 });
    let n2 = this.nL.t, r2 = Ge();
    t2 ? (n2.setPadding(Math.ceil(9 * r2)), n2.setShadow(0, 0, N.gold300, 8 * r2, false, true)) : n2.setShadow(0, 0, `rgba(0,0,0,0)`, 0, false, false), this.root.dirty();
  }
}, Z = class extends Sn {
  at = -1;
  nat = 0;
  px0;
  fit = 0;
  constructor(e3, t2, n2, r2 = ``, i2 = 1.45) {
    super(e3, { shrink: 1, ...t2 }, n2, r2, i2), this.px0 = n2.px;
  }
  intrinsic() {
    let [e3, t2] = super.intrinsic();
    return this.at <= 0 && (this.nat = e3), [Math.ceil(this.nat), t2];
  }
  arrange(e3, t2, n2, r2) {
    let i2 = this.nat <= n2 + 0.5 ? 0 : Math.max(8, Math.floor(n2));
    i2 !== this.at && (this.at = i2, this.fit && (this.fitting = true, vt(this, this.px0, i2 || 1 / 0, this.fit), this.fitting = false), this.wrapTo(i2), Cn(this)), super.arrange(e3, t2, n2, r2);
  }
  set text(e3) {
    e3 !== super.text && (this.at > 0 && this.wrapTo(0), this.at = -1), super.text = e3;
  }
  fitting = false;
  style(e3) {
    e3.px !== void 0 && !this.fitting && e3.px !== this.px0 && (this.px0 = e3.px, this.fit && this.at > 0 && (this.wrapTo(0), this.at = -1)), super.style(e3);
  }
  get text() {
    return super.text;
  }
}, Or = class extends en {
  ti;
  sb;
  subRow = null;
  big = false;
  leadNode;
  tipFn;
  constructor(e3, t2, n2, r2) {
    super(e3, t2, { icon: n2.lead ? void 0 : n2.icon, iconSize: n2.iconSize, value: n2.value, valueColor: n2.valueColor, chevron: n2.chevron, highlight: n2.highlight }, r2);
    let i2 = this.title.parent;
    this.leadNode = n2.lead ?? this.lead, n2.lead && (this.add(n2.lead), this.kids.splice(this.kids.indexOf(n2.lead), 1), this.kids.splice(1, 0, n2.lead)), this.big = !!n2.big && !D.narrow;
    let a2 = { px: e3.fs(this.big ? `lg` : `md`), weight: this.big ? 800 : 700, color: n2.titleColor ?? (n2.muted ? P.sub : P.title) }, o2 = { px: e3.fs(this.big ? `sm` : `xs`), weight: this.big ? 600 : 400, color: P.sub };
    this.ti = i2.add(n2.wrap ? Object.assign(new Z(e3, {}, a2, n2.title ?? ``, 1.25), { fit: 0.75 }) : new I(e3, { shrink: 1 }, a2, n2.title ?? ``)), this.ti.shown = !!n2.title, n2.subNode ? (this.sb = null, i2.add(n2.subNode)) : n2.subParts ? (this.sb = null, this.subRow = i2.add(new R(e3, { dir: `row`, align: `center` })), this.parts(n2.subParts)) : (this.sb = i2.add(n2.wrap ? Object.assign(new Z(e3, {}, o2, n2.sub ?? ``, 1.25), { fit: 0.75 }) : new I(e3, { shrink: 1 }, o2, n2.sub ?? ``)), this.sb.shown = !!n2.sub), n2.muted && (this.leadNode?.c.setAlpha(0.55), this.value.c.setAlpha(0.55)), this.value.lay.shrink = 0, this.tipFn = n2.tip, n2.tip && !r2 && (this.onTap(() => this.pinTip()), this.sound = false);
  }
  pinTip() {
    let e3 = this.tipFn?.();
    e3 && yt(this.scene, G(this.ti.shown ? this.ti : this), e3[0], e3[1]);
  }
  parts(e3) {
    let t2 = this.root, n2 = this.subRow;
    n2.clear();
    for (let [r2, i2, a2] of e3) n2.add(new I(t2, {}, { px: t2.fs(this.big ? `sm` : `xs`), weight: a2, color: i2 }, r2));
    n2.shown = e3.length > 0;
  }
  set(e3) {
    if (e3.title !== void 0 && (this.ti.text = e3.title, this.ti.shown = !!e3.title), e3.sub !== void 0 && this.sb && (this.sb.text = e3.sub, this.sb.shown = !!e3.sub), e3.subParts && this.subRow && this.parts(e3.subParts), e3.value !== void 0 && (this.value.text = e3.value, this.value.shown = e3.value !== ``), e3.valueColor !== void 0 && this.value.style({ color: e3.valueColor || P.title }), e3.muted !== void 0) {
      let t2 = e3.muted ? 0.55 : 1;
      this.leadNode?.c.setAlpha(t2), this.value.c.setAlpha(t2), this.ti.style({ color: e3.muted ? P.sub : P.title });
    }
    return e3.tip !== void 0 && (this.tipFn = e3.tip), e3.highlight !== void 0 && this.kids[0].setSkin(e3.highlight ? `row-hl` : ``, e3.highlight ? { r: L.lg, fill: Qe(N.gold300, 0.3) } : null), this;
  }
  measure() {
    this.trail.shown = this.trail.kids.some((e3) => e3.shown), super.measure();
  }
  arrange(e3, t2, n2, r2) {
    let i2 = this.value;
    i2.shown && this.trail.kids.some((e4) => e4.shown) && (i2.lay.minW = 3.6 * ht(`700 ${this.root.fs(`lg`)}px ${Ue}`, `0`) / this.k, i2.style({ align: `right` })), super.arrange(e3, t2, n2, r2);
  }
}, kr = (e3, t2 = false) => e3 === 2 && D.dev === `phone` && !t2 ? 1 : e3, Ar = class extends R {
  cols;
  noSep = false;
  sep;
  constructor(e3, t2, n2, r2) {
    super(e3, t2), this.cols = n2, this.sep = r2?.sepColor ?? z(N.sky700, 28, `#ffffff`);
  }
  get colGap() {
    return this.cols > 1 ? D.narrow ? 8 + 4 * (3 - this.cols) : 20 : 0;
  }
  rows() {
    let e3 = this.kids.filter((e4) => e4.shown), t2 = [];
    for (let n2 = 0; n2 < e3.length; n2 += this.cols) t2.push(e3.slice(n2, n2 + this.cols));
    return t2;
  }
  intrinsic() {
    for (let e4 of this.kids) e4.shown && e4.measure();
    let e3 = 0, t2 = 0;
    for (let n2 of this.rows()) e3 = Math.max(e3, n2.reduce((e4, t3) => e4 + t3.mw, 0) + this.colGap * (n2.length - 1)), t2 += Math.max(...n2.map((e4) => e4.mh));
    return [e3, t2];
  }
  arrange(e3, t2, n2, r2) {
    this.x = e3, this.y = t2, this.w = n2, this.h = r2, this.c.setPosition(Math.round(e3 * this.k), Math.round(t2 * this.k));
    let i2 = this.colGap, a2 = (n2 - i2 * (this.cols - 1)) / this.cols, o2 = this.rows(), s2 = 0;
    o2.forEach((e4, t3) => {
      let n3 = Math.max(...e4.map((e5) => e5.mh));
      e4.forEach((e5, r3) => {
        let c2 = t3 === o2.length - 1;
        `sep` in e5 && (e5.sep = !c2 && !this.noSep, e5.sepColor = this.sep), e5.arrange(r3 * (a2 + i2), s2, a2, n3);
      }), s2 += n3;
    });
  }
}, jr = { success: N.jade500, danger: N.rose500, mid: N.gold500, warn: z(N.gold500, 55, N.rose500), faint: N.ink400 }, Mr = class extends W {
  constructor(e3, t2, n2) {
    super(e3, { w: 9, h: 9, ...t2 }, (e4, t3, r2) => {
      let i2 = r2 / 2;
      e4.fillStyle = `#ffffff`, e4.beginPath(), e4.arc(i2, i2, i2 + 2 * t3, 0, Math.PI * 2), e4.fill(), e4.fillStyle = jr[n2], e4.beginPath(), e4.arc(i2, i2, i2, 0, Math.PI * 2), e4.fill();
    }, 2);
  }
}, Nr = [`patk`, `matk`, `crit`, `critDmg`, `aspdPct`, `dmgPct`, `lifesteal`, `hit`, `pen`, `pvpDmgPct`], Pr = [`maxHp`, `def`, `res`, `dodge`, `dmgTakenPct`, `reflect`, `critRes`, `critDmgRes`, `pvpTakenPct`], Fr = [`elemAtk`, `elemRes`, `effHit`, `effRes`, `dotPct`], Ir = (e3) => typeof e3.value == `number` ? T(e3.value) : e3.value;
function Lr(e3, t2, n2 = {}) {
  return new Or(e3, n2, { icon: _n[t2.key], title: t2.label, titleColor: P.sub, wrap: true, value: Ir(t2), valueColor: t2.color ?? (t2.tone === `warn` ? P.warn : t2.tone === `faint` ? P.sub : void 0), highlight: t2.tone === `warn`, tip: t2.title ? () => [t2.label, t2.title] : void 0 });
}
function Rr(e3, t2, n2, r2, i2, a2, o2 = e3.fs(`xs`)) {
  n2 !== r2 && i2 && (a2 ? t2.set({ sub: r2 }) : t2.trail.add(new I(e3, {}, { px: o2, weight: 500, color: P.sub }, r2)), t2.trail.add(zr(e3, i2, o2)));
}
var zr = (e3, t2, n2 = e3.fs(`xs`)) => new I(e3, {}, { px: n2, weight: 800, color: t2 > 0 ? N.danger : N.sky700 }, t2 > 0 ? `▲` : `▼`), Br = (e3, t2) => new I(e3, {}, { px: e3.fs(`xs`), weight: 800, color: t2 > 0 ? N.jade600 : N.rose600 }, t2 > 0 ? `▲` : `▼`), Vr = (e3, t2) => t2 === `aspdPct` ? e3.aspd : t2 === `speedPct` ? e3.speed : e3[t2] ?? 0, Hr = /* @__PURE__ */ new Set([`dmgTakenPct`, `pvpTakenPct`]);
function Ur(e3, t2, n2) {
  let r2 = new Map(hn(t2, n2, true).map((e4) => [e4.key, Ir(e4)]));
  return (n3) => {
    let i2 = Vr(e3, n3.key) - Vr(t2, n3.key);
    return [r2.get(n3.key) ?? ``, Hr.has(n3.key) ? -i2 : i2];
  };
}
function Wr(e3, t2) {
  let n2 = hn(e3, t2, true), r2 = new Set(Nr), i2 = new Set(Pr), a2 = new Set(Fr);
  return [{ label: w(`ui.char.offense`), icon: `crossed-swords`, tone: N.rose500, rows: n2.filter((e4) => r2.has(e4.key)) }, { label: w(`ui.char.defense`), icon: `shield`, tone: N.sky700, rows: n2.filter((e4) => i2.has(e4.key)) }, { label: w(`ui.char.elemental`), icon: `yin-yang`, tone: N.jade700, rows: n2.filter((e4) => a2.has(e4.key)) }, { label: w(`ui.char.special`), icon: `sparkles`, tone: N.gold500, rows: n2.filter((e4) => !r2.has(e4.key) && !i2.has(e4.key) && !a2.has(e4.key)) }];
}
var Gr = class extends R {
  constructor(e3, t2, n2) {
    super(e3, { dir: `col`, align: `stretch`, ...t2 });
    let r2 = Object.entries(p(n2)).map(([e4, t3]) => ({ set: d[e4], n: t3 }));
    if (this.shown = r2.length > 0, !r2.length) return;
    let a2 = this.add(new sn(e3, {}, w(`ui.set.title`)));
    for (let { set: t3, n: o2 } of r2) {
      let r3 = a2.body.add(new R(e3, { dir: `row`, align: `start`, gap: 10 })), s2 = [`robe`, ...l].map((e4) => n2[e4]).find((e4) => !!e4 && i[e4.id]?.set === t3.id);
      if (s2) {
        let t4 = r3.add(new An(e3, { shrink: 0 }, { size: D.narrow ? 38 : 46, still: true }));
        t4.item = s2;
      }
      let c2 = r3.add(new R(e3, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1, w: 0 })), u2 = c2.add(new R(e3, { dir: `row`, align: `center`, gap: 4 }));
      u2.add(new I(e3, { shrink: 1 }, { px: e3.fs(`md`), weight: 700, color: N.warn }, ge.set(t3.id))), u2.add(new I(e3, {}, { px: e3.fs(`md`), weight: 700, color: P.sub }, `(${o2}/${l.length})`));
      for (let n3 of t3.bonuses) {
        let t4 = `(${n3.n}) ${Object.entries(n3.mods).map(([e4, t5]) => Ce(e4, t5)).join(E())}`;
        c2.add(new Z(e3, {}, { px: e3.fs(`xs`), weight: 500, color: o2 >= n3.n ? P.up : P.off }, t4));
      }
    }
  }
}, Kr = { sm: [20, `md`], md: [26, `lg`], lg: [30, `xl`] }, qr = class extends R {
  icon;
  value;
  constructor(e3, t2, n2) {
    super(e3, { dir: n2.stack ? `col` : `row`, align: `center`, gap: n2.stack ? D.short ? 0 : 2 : 6, ...t2 });
    let [r2, i2] = Kr[n2.size];
    (this.icon = this.add(new V(e3, n2.stack ? r2 + (n2.size === `sm` ? 12 : 18) : r2, n2.icon))).c.setAlpha(n2.on ? 1 : 0.55);
    let a2 = this.add(new R(e3, { dir: `col`, align: n2.stack ? `center` : `stretch`, gap: 0, shrink: 1 })), o2 = D.short, s2 = this.value = a2.add(new I(e3, {}, { px: e3.fs(n2.stack ? n2.size === `sm` ? o2 ? `x2` : `lg` : o2 ? `x3` : `xl` : i2), weight: 800, color: n2.on ? P.title : P.off }, n2.value)), c2 = a2.add(new Jr(e3, {}, { px: e3.fs(o2 && n2.stack ? `lg` : `xs`), weight: 500, color: P.sub, ...n2.stack ? { align: `center` } : {} }, n2.label, o2 && n2.stack ? 2 : 0));
    n2.stack && (this.lb = c2, this.head = [this.kids[0], s2]);
  }
  setValue(e3, t2) {
    let n2 = t2 ? P.title : P.off;
    this.value.textStyle.color !== n2 && this.value.style({ color: n2 }), this.value.text = e3, this.icon.c.setAlpha(t2 ? 1 : 0.55);
  }
  lb = null;
  head = [];
  intrinsic() {
    let [e3, t2] = super.intrinsic();
    return this.lb ? [Math.min(e3, Math.max(...this.head.map((e4) => e4.mw))), t2] : [e3, t2];
  }
  arrange(e3, t2, n2, r2) {
    this.lb && Math.abs((this.lb.lay.maxW ?? -1) - n2) > 0.5 && (this.lb.lay.maxW = n2, Cn(this)), super.arrange(e3, t2, n2, r2);
  }
}, Jr = class extends Z {
  raw;
  constructor(e3, t2, n2, r2, i2 = 0) {
    super(e3, t2, n2, r2, 1.2), this.raw = r2, this.max = i2;
  }
  arrange(e3, t2, n2, r2) {
    let i2 = this.raw.match(/\([^)]*\)/)?.[0], a2 = i2 && ht(this.font, i2) <= n2 * this.k ? this.raw.replace(i2, i2.replace(/ /g, ` `)) : this.raw;
    a2 !== this.text && (this.text = a2), super.arrange(e3, t2, n2, r2);
  }
}, Yr = (e3) => [e3.bosses, e3.pvp, e3.tower.solo, e3.tower.party, e3.titles, e3.cos, e3.dao], Xr = (e3, t2) => e3 === 4 ? `${t2}/${On().length}` : T(t2), Zr = class extends tn {
  cells = /* @__PURE__ */ new Map();
  constructor(e3, t2, n2) {
    super(e3, t2, { label: w(`ui.inspect.feats`), icon: `laurels`, tone: N.gold600, bare: true });
    let r2 = D.narrow, i2 = this.rows.add(new Wi(e3, {}, { ...n2.columns || r2 && !D.short ? { cols: n2.columns ?? 3 } : { min: 92, fit: true }, even: true, gap: 8, rowGap: r2 ? 8 : 12 })), a2 = [[`crowned-skull`, w(`ui.rank.bosses`)], [`crossed-swords`, w(`ui.rank.pvp`)], [`castle`, w(`ui.rank.towerSolo`)], [`three-friends`, w(`ui.rank.towerParty`)], [`laurels`, w(`ui.char.titles`), n2.onTitles], [`khung-lenh`, w(`ui.rank.cos`), n2.onCos]];
    n2.dao && a2.push([`yin-yang`, w(`ui.dq.vi`)]);
    let o2 = Yr(n2);
    for (let [t3, [s2, c2, l2]] of a2.entries()) {
      let a3 = o2[t3];
      if (n2.hideZero && a3 <= 0) continue;
      let u2 = i2.add(new qr(e3, {}, { icon: s2, label: c2, value: Xr(t3, a3), on: a3 > 0, size: r2 ? `md` : `lg` }));
      this.cells.set(t3, u2), l2 && (u2.onTap(l2), u2.add(new I(e3, {}, { px: e3.fs(`sm`), weight: 700, color: P.link }, `›`)));
    }
    n2.hideZero && this.cells.size < a2.length && (i2.opts = { ...i2.opts, cols: void 0, min: 120, fit: true }, i2.add(new R(e3, { dir: `row`, align: `center`, minH: r2 ? 40 : 48 })).add(new I(e3, {}, { px: e3.fs(`sm`), weight: 500, color: P.sub }, w(`ui.inspect.featsMore`))));
  }
  setCounts(e3, t2 = false) {
    for (let [n2, r2] of Yr(e3).entries()) this.cells.get(n2)?.setValue(Xr(n2, r2), t2 || r2 > 0);
  }
}, Qr = class extends R {
  fr;
  constructor(e3, t2, n2, r2, i2) {
    super(e3, { ...t2, dir: n2, gap: i2 }), this.fr = r2;
  }
  arrange(e3, t2, n2, r2) {
    this.x = e3, this.y = t2, this.w = n2, this.h = r2, this.c.setPosition(Math.round(e3 * this.k), Math.round(t2 * this.k));
    let i2 = this.lay.dir === `row`, a2 = this.kids.filter((e4) => e4.shown && !e4.lay.abs), o2 = this.lay.gap ?? 0, s2 = a2.reduce((e4, t3, n3) => e4 + (this.fr[n3] ? 0 : i2 ? t3.mw : t3.mh), 0), c2 = a2.reduce((e4, t3, n3) => e4 + (this.fr[n3] ?? 0), 0), l2 = Math.max(0, (i2 ? n2 : r2) - s2 - o2 * (a2.length - 1)), u2 = 0;
    a2.forEach((e4, t3) => {
      let a3 = this.fr[t3] ?? 0, s3 = a3 ? l2 * a3 / (c2 || 1) : i2 ? e4.mw : e4.mh;
      i2 ? e4.arrange(u2, 0, s3, r2) : e4.arrange(0, u2, n2, s3), u2 += s3 + o2;
    });
  }
}, Q = null, $r = /* @__PURE__ */ new WeakSet();
function ei(e3) {
  let t2 = e3.tweens, n2 = e3.time, r2 = (e4) => {
    let t3 = e4;
    return !!t3 && (t3.repeat === -1 || t3.loop === -1 || t3.loop === true);
  };
  if (t2 && !$r.has(t2)) {
    $r.add(t2);
    let e4 = t2.add.bind(t2), n3 = t2.addCounter.bind(t2), i2 = (e5) => Q?.keep({ on: () => e5.isPlaying(), pause: () => e5.pause(), resume: () => e5.resume() });
    t2.add = ((t3) => {
      let n4 = e4(t3);
      return Q && r2(t3) && i2(n4), n4;
    }), t2.addCounter = ((e5) => {
      let t3 = n3(e5);
      return Q && r2(e5) && i2(t3), t3;
    });
  }
  if (n2 && !$r.has(n2)) {
    $r.add(n2);
    let e4 = n2.addEvent.bind(n2);
    n2.addEvent = ((t3) => {
      let n3 = e4(t3);
      return Q && r2(t3) && Q.keep({ on: () => !n3.paused && !n3.hasDispatched, pause: () => {
        n3.paused = true;
      }, resume: () => {
        n3.paused = false;
      } }), n3;
    });
  }
}
var ti = class {
  off = false;
  dirty = /* @__PURE__ */ new Set();
  loops = /* @__PURE__ */ new Set();
  held = /* @__PURE__ */ new Set();
  kids = /* @__PURE__ */ new Set();
  up;
  constructor(e3, t2 = Q) {
    this.up = t2, t2?.kids.add(this), ei(e3);
  }
  get asleep() {
    return this.off || !!this.up?.asleep;
  }
  run(e3) {
    let t2 = Q;
    Q = this;
    try {
      return e3();
    } finally {
      Q = t2;
    }
  }
  keep(e3) {
    if (this.loops.size > 16) for (let e4 of this.loops) !e4.on() && !this.held.has(e4) && this.loops.delete(e4);
    this.loops.add(e3), this.asleep && this.hold();
  }
  later(e3) {
    this.dirty.add(e3);
  }
  forget(e3) {
    this.dirty.delete(e3);
  }
  sleep() {
    this.off || (this.off = true, this.hold());
  }
  wake() {
    this.off && (this.off = false, this.flush());
  }
  drop() {
    this.up?.kids.delete(this), this.dirty.clear(), this.loops.clear(), this.held.clear();
  }
  hold() {
    for (let e3 of this.loops) e3.on() && (e3.pause(), this.held.add(e3));
    for (let e3 of this.kids) e3.hold();
  }
  flush() {
    if (this.asleep) return;
    for (let e4 of this.held) e4.resume();
    this.held.clear();
    let e3 = [...this.dirty];
    this.dirty.clear();
    for (let t2 of e3) t2();
    for (let e4 of this.kids) e4.flush();
  }
};
function ni(e3, t2, n2) {
  let r2 = Q, i2 = () => {
    try {
      t2();
    } catch (e4) {
      if (n2) n2(e4);
      else throw e4;
    }
  };
  if (!r2) {
    e3.c.once(`destroy`, H(i2));
    return;
  }
  let a2 = false, o2 = () => {
  }, s2 = () => {
    a2 || (o2(), o2 = H(c2));
  }, c2 = () => {
    r2.asleep ? r2.later(s2) : r2.run(i2);
  };
  o2 = H(c2), e3.c.once(`destroy`, () => {
    a2 = true, o2(), r2.forget(s2);
  });
}
function ri(e3, n2, r2, i2) {
  let a2 = null;
  ni(e3, () => {
    let i3 = n2();
    if (i3 !== a2) {
      let n3 = a2 !== null;
      a2 = i3, t(() => {
        e3.clear(), r2(), n3 && tt(e3);
      });
    }
  }, i2);
}
var ii = () => x ? 3 : D.touch ? 5 : 12;
function ai(e3, n2, r2, i2 = {}) {
  let a2 = /* @__PURE__ */ new Map(), o2 = i2.keep ?? ii(), s2 = (t2) => {
    e3.remove(t2.page), t2.nap.drop();
  }, c2 = null, l2 = C.locale, u2 = false;
  ni(e3, () => {
    let d2 = n2(), f2 = C.locale;
    f2 !== l2 && (l2 = f2, i2.relabel || t(() => {
      for (let e4 of a2.values()) s2(e4);
      a2.clear(), c2 = null;
    })), d2 !== c2 && t(() => {
      let t2 = c2 === null ? void 0 : a2.get(c2);
      t2 && (t2.pos = i2.sc?.pos ?? 0, t2.page.shown = false, t2.nap.sleep(), oi.get(t2.page)?.forEach((e4) => e4(false))), c2 = d2;
      let n3 = a2.get(d2);
      if (n3) {
        a2.delete(d2), a2.set(d2, n3), n3.page.shown = true, oi.get(n3.page)?.forEach((e4) => e4(true)), n3.nap.wake(), i2.sc?.restore(n3.pos);
        return;
      }
      let l3 = e3.add(new R(e3.root, { dir: e3.lay.dir ?? `col`, align: e3.lay.align ?? `stretch`, justify: e3.lay.justify, gap: e3.lay.gap, grow: 1 })), f3 = new ti(e3.scene);
      a2.set(d2, { page: l3, pos: 0, nap: f3 });
      for (let [e4, t3] of a2) {
        if (a2.size <= o2) break;
        e4 !== d2 && (a2.delete(e4), s2(t3));
      }
      f3.run(() => r2(l3, d2)), u2 && tt(l3), u2 = true, i2.sc?.toStart();
    });
  }, i2.fail), e3.c.once(`destroy`, () => {
    for (let e4 of a2.values()) e4.nap.drop();
  });
}
var oi = /* @__PURE__ */ new WeakMap();
function si(e3, t2, n2) {
  e3.foot.add(n2);
  let r2 = oi.get(t2) ?? [];
  return oi.set(t2, r2), r2.push((t3) => {
    n2.shown = t3, e3.syncFoot();
  }), t2.c.once(`destroy`, () => {
    e3.foot.c.active && (n2.c.active && e3.foot.remove(n2), e3.syncFoot());
  }), n2;
}
function ci(e3, t2) {
  e3.h > 0 ? t2() : e3.scene.events.once(`postupdate`, () => {
    e3.c.active && t2();
  });
}
var li = class extends R {
  current = null;
  pending = null;
  cancelPending() {
    this.pending &&= (this.remove(this.pending), null);
  }
  replace(e3, t2) {
    this.cancelPending();
    let n2 = this.add(new R(this.root, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch`, w: this.w, h: this.h }));
    this.pending = n2, n2.c.setVisible(!this.current);
    let r2 = () => {
      this.c.active && this.pending === n2 && (this.current && (this.remove(this.current), tt(n2)), this.current = n2, this.pending = null, n2.c.setVisible(true));
    };
    try {
      let i2 = e3(n2);
      i2 ? i2.then(r2, (e4) => {
        this.c.active && this.pending === n2 && (this.remove(n2), this.pending = null, t2(e4));
      }) : r2();
    } catch (e4) {
      this.remove(n2), this.pending = null, t2(e4);
    }
  }
  arrange(e3, t2, n2, r2) {
    for (let e4 of this.kids) e4.lay.w = n2, e4.lay.h = r2, e4.measure();
    super.arrange(e3, t2, n2, r2);
  }
}, ui = (e3, t2) => e3.fs(et(t2)), di = (e3, t2) => e3 * Ge() / t2.k * Re(), $ = (e3, t2) => t2 ? He(t2, e3) ?? e3 * Ge() / t2.k * Re() : e3 * re() / ne(), fi = (e3, t2) => e3.fs(et(t2, true)), pi = class e2 extends $t {
  static size = (e3) => (D.narrow && !D.short ? 28 : 26) * Ve() / e3.k;
  constructor(t2, n2, r2, i2, a2 = 24, o2) {
    let s2 = e2.size(t2);
    super(t2, { w: s2, h: s2, ...n2 }, r2, i2);
    let c2 = this.kids.find((e3) => e3 instanceof F);
    c2.setSkin(`mau-help-${Math.round(s2)}`, ln), c2.kids[0].style({ px: ui(t2, s2 * 0.58), weight: 900, color: N.navy950 }), o2 && this.onTap(() => o2(this));
  }
}, mi = { gold: { on: { ...ze.goldSoft, r: L.lg }, off: { ...ze.white, r: L.lg }, ink: [N.ink900, N.navy800] }, ink: { on: { ...ze.goldSoft, r: L.lg }, off: { ...ze.white, r: L.lg }, ink: [N.ink900, N.navy800] }, ring: { on: { r: 10, fill: [[0, `#ffffff`], [1, `#eaedf3`]], border: [2, `#f0b23c`], drop: [[0, 7, `rgba(255, 186, 60, 0.55)`]] }, off: { r: 10, fill: [[0, `#ffffff`], [1, `#e6eef7`]], drop: [[1, 0, B(0.1)], [2, 3, B(0.14)]] }, ink: [N.ink900, N.ink900] }, soft: { on: { ...ze.goldSoft, r: L.pill }, off: { ...ze.white, r: L.pill }, ink: [N.navy950, N.navy900] } }, hi = { r: L.xl, fill: `rgba(255,255,255,0.6)`, border: [1.5, `rgba(255,255,255,0.9)`], drop: [[2, 8, B(0.18)]] };
function gi(e3, t2) {
  let n2 = D.narrow, r2 = D.short;
  return t2 === `lg` ? { lay: { h: r2 ? 28 : n2 ? 30 : 40, minW: r2 ? 70 : n2 ? 72 : 104, pad: [0, n2 || r2 ? 12 : 16] }, px: e3.fs(`lg`) } : t2 === `md` ? { lay: { shrink: 0, pad: n2 ? [5, 10] : [6, 16], minW: n2 ? 0 : 96, minH: D.touch ? Ft(e3, 28, 36) : 0 }, px: e3.fs(`sm`) } : { lay: { shrink: 0, h: r2 ? 24 : 26, pad: [0, n2 ? 9 : 12] }, px: e3.fs(r2 ? `sm` : `xs`) };
}
var _i = class extends F {
  pills = [];
  scroller;
  cur;
  look;
  joined = false;
  rr;
  constructor(e3, t2, n2, r2, i2, a2 = {}) {
    let o2 = a2.size ?? `md`, s2 = a2.look ?? `gold`;
    super(e3, a2.scroll || a2.wrap ? { dir: `col`, align: `stretch`, ...t2 } : { dir: `row`, align: `center`, gap: a2.track ? 4 : a2.joined ? 0 : 6, pad: a2.track ? 4 : 0, ...t2 }, a2.track ? `mau-pill-track` : a2.joined ? `mau-pill-join-${s2}` : ``, a2.track ? hi : a2.joined ? { ...mi[s2].off, r: L.pill } : null), this.cur = r2, this.look = s2, this.joined = !!a2.joined, this.rr = a2.r;
    let c2 = this;
    a2.scroll ? (this.tablist = true, this.scroller = this.add(new Mt(e3, { shrink: 1 }, { axis: `x`, bar: false, content: { dir: `row`, gap: 6, pad: [2, 2, 9, 2], align: `center` } })), c2 = this.scroller.content) : a2.wrap && (c2 = this.add(new wn(e3, {}, { gap: t2.gap ?? 6, rowGap: 16 * Ve() / e3.k, size: `fit` })));
    let l2 = a2.fit, { lay: u2, px: d2 } = gi(e3, o2), f2 = l2?.px ?? d2, p2 = Math.max(f2, e3.fs(`sm`)), m2 = p2 / f2, h2 = Math.round((l2?.icon ?? f2 * 1.25) * Math.min(m2, 1.3)), g2 = Math.max(p2 / e3.k * 2.1, nn(e3, `xs`)), _2 = p2 / e3.k * 0.5, v2 = Math.max(l2?.h ?? u2.h ?? 0, g2), y2 = Math.round(Math.min(Math.max(h2, v2 * 0.55), p2 / e3.k * 1.7)), b2 = l2 ? { ...u2, h: Math.max(l2.h, g2), minH: 0, ...l2.w && { minW: l2.w * Math.min(m2, 1.3) }, ...l2.pad !== void 0 && { pad: [0, Math.max(l2.pad * Math.min(m2, 1.2), _2)] }, ...l2.gap !== void 0 && { gap: l2.gap } } : { ...u2, ...u2.h === void 0 ? { minH: Math.max(u2.minH ?? 0, g2) } : { h: Math.max(u2.h, g2) } };
    for (let [t3, r3, o3] of n2) {
      a2.bar && this.pills.length && c2.add(new F(e3, { w: 1.5, h: Math.round(p2 / e3.k * 0.95), dx: 3, shrink: 0 }, `mau-pill-bar`, { r: 1, fill: mi[s2].ink[1] }));
      let n3 = c2.add(new F(e3, { dir: `row`, align: `center`, justify: `center`, gap: 4, ...b2 }, ``, null));
      o3 && n3.add(a2.iconNode?.(o3, y2) ?? new V(e3, y2, o3));
      let l3 = n3.add(new I(e3, {}, { px: p2, weight: 800, color: mi[s2].ink[1] }, r3));
      n3.tapMin = D.narrow ? 40 : 26, n3.onTap(() => {
        this.cur !== t3 && (this.value = t3, i2(t3));
      }), this.pills.push([t3, n3, l3]);
    }
    this.showSel(), a2.rule && this.add(new F(e3, { h: 1 }, `mau-pill-rule`, { r: 0, fill: N.sky300 }));
  }
  revealCurrent() {
    let e3 = this.pills.find(([e4]) => e4 === this.cur)?.[1];
    e3 && this.scroller?.snapReveal(e3, this.pills.map(([, e4]) => e4));
  }
  showSel() {
    let e3 = mi[this.look];
    for (let [t2, n2, r2] of this.pills) {
      let i2 = t2 === this.cur;
      this.joined ? n2.setSkin(i2 ? `mau-pill-${this.look}-on-pill` : ``, i2 ? { ...e3.on, r: L.pill } : null) : n2.setSkin(`mau-pill-${this.look}-${i2 ? `on` : `off`}${this.rr === void 0 ? `` : `-r${this.rr}`}`, this.rr === void 0 ? i2 ? e3.on : e3.off : { ...i2 ? e3.on : e3.off, r: this.rr }), r2.style({ color: e3.ink[+!i2] });
    }
  }
  get value() {
    return this.cur;
  }
  set value(e3) {
    e3 !== this.cur && (this.cur = e3, this.showSel());
  }
}, vi = { ...ze.white, r: L.lg };
function yi(e3, t2, n2, r2 = {}, i2 = `md`, a2) {
  let o2 = D.narrow, s2 = D.short, c2 = i2 === `sm` || o2, l2 = new F(e3, { dir: `row`, align: `center`, gap: a2?.gap ?? (i2 === `sm` && !o2 ? 4 : 6), pad: a2?.pad ?? (c2 ? [3, 9, 3, 4] : [4, 14, 4, 6]), ...a2 && { h: a2.h }, ...r2 }, `mau-chip`, vi);
  return l2.add(new V(e3, a2?.icon ?? (s2 ? 18 : c2 ? 22 : 28), t2)), l2.add(new Z(e3, { shrink: 1 }, { px: a2?.px ?? (o2 ? e3.fs(`sm`) : ui(e3, c2 ? 12.5 : 15)), weight: 700, color: N.ink900 }, n2, 1.3)), l2;
}
function bi(e3, t2, n2, r2, i2) {
  let a2 = e3.root, o2 = D.narrow, s2 = D.short, c2 = i2?.between ?? (o2 ? 6 : 10), l2 = e3.add(new wn(a2, {}, { width: r2, gap: c2, rowGap: i2?.rowGap ?? 8, align: `center` }));
  t2.slice(0, -1).forEach(([e4, t3]) => l2.add(yi(a2, e4, t3, {}, `md`, i2)));
  let u2 = t2.length ? l2.add(new R(a2, { dir: `row`, align: `center`, gap: c2 })) : l2, d2 = t2[t2.length - 1];
  return d2 && u2.add(yi(a2, d2[0], d2[1], {}, `md`, i2)), u2.add(new pi(a2, {}, n2[0], n2[1], i2?.coin ?? (s2 ? 28 : o2 ? 30 : 34))), l2;
}
var xi = (e3, t2, n2) => new W(e3, { w: t2, h: t2, shrink: 0 }, (e4, t3, r2, i2) => {
  let a2 = e4.createLinearGradient(0, 0, r2, i2);
  a2.addColorStop(0, n2 ?? N.blue500), a2.addColorStop(1, n2 ?? z(N.blue500, 72, N.navy900)), e4.fillStyle = a2, e4.beginPath(), e4.moveTo(r2 / 2, 0), e4.lineTo(r2, i2 / 2), e4.lineTo(r2 / 2, i2), e4.lineTo(0, i2 / 2), e4.closePath(), e4.fill();
});
function Si(e3, t2, n2, r2) {
  let i2 = e3.root, a2 = D.narrow, o2 = z(N.blue500, 72, N.navy900), s2 = r2?.pip ?? (n2 ? Math.round(n2 * 0.8) : 12), c2 = e3.add(new R(i2, { dir: `row`, align: `center`, gap: 7 }));
  return c2.add(xi(i2, s2)), c2.add(new I(i2, { shrink: 1 }, { px: r2?.px ?? (n2 ? fi(i2, n2) : a2 ? i2.fs(`lg`) : ui(i2, 19)), weight: 800, color: o2 }, t2)), c2.add(new W(i2, { grow: 1, h: 2, minW: 12 }, (e4, t3, n3, r3) => {
    let i3 = e4.createLinearGradient(0, 0, n3, 0);
    i3.addColorStop(0, N.sky400), i3.addColorStop(1, `rgba(181,195,223,0)`), e4.fillStyle = i3, e4.fillRect(0, 0, n3, r3);
  })), c2;
}
function Ci(e3, t2, n2, r2 = D.narrow ? 14 : 20, i2 = 6, a2 = false) {
  let o2 = Math.max(1, Math.min(n2, i2));
  return new W(e3, { w: o2 * r2 + (o2 - 1) * 3, h: r2 }, (e4, n3, i3, s2) => {
    let c2 = s2 / 2;
    for (let i4 = 0; i4 < o2; i4++) {
      let o3 = c2 + i4 * (r2 + 3) * n3, s3 = i4 < t2, l2 = e4.createRadialGradient(o3 - c2 * 0.3, c2 * 0.65, c2 * 0.1, o3, c2, c2), [u2, d2, f2] = a2 ? [N.gold200, N.gold400, N.gold600] : [N.jade300, N.jade500, N.jade600];
      l2.addColorStop(0, s3 ? u2 : `#ffffff`), l2.addColorStop(0.65, s3 ? d2 : N.sky300), l2.addColorStop(1, s3 ? f2 : N.sky500), e4.fillStyle = l2, e4.beginPath(), e4.arc(o3, c2, c2 - 0.75 * n3, 0, Math.PI * 2), e4.fill(), e4.strokeStyle = s3 ? f2 : N.sky500, e4.lineWidth = 1.2 * n3, e4.stroke(), e4.fillStyle = `rgba(255,255,255,0.75)`, e4.beginPath(), e4.ellipse(o3 - c2 * 0.28, c2 * 0.5, c2 * 0.32, c2 * 0.2, -0.5, 0, Math.PI * 2), e4.fill();
    }
  });
}
function wi(...e3) {
  let t2 = (e4) => {
    e4 instanceof Ct ? e4.glass = true : (zn(e4), e4.kids.forEach(t2));
  };
  e3.forEach(t2);
}
var Ti = `#f3d888`, Ei = `#a38f55`, Di = { key: `mau-gold-rect`, spec: { r: 8, lipCurve: true, inset: [[1, `rgba(255,240,170,0.9)`]], fill: [[0, `#feeb7f`], [0.5, `#ffc839`], [1, `#fcb01c`]], lip: [3, [[0, `#f09e1c`], [1, `#c07312`]]], drop: [[2, 3, B(0.16)]] } }, Oi = { r: 8, fill: `#ffffff`, border: [1, `#e4e9f1`], drop: [[1, 0, B(0.07)], [2, 7, B(0.09)]] }, ki = { r: 9, fill: [[0, `#ffffff`], [0.55, `#f5f9fc`], [1, `#e6eefa`]], border: [1.5, `#c9d2e2`], lip: [2, `#b8c1d1`], drop: [[2, 3, B(0.1)]] };
function Ai(e3, t2 = `plain`) {
  e3.setSkin(t2 === `sky` ? `mau-cost-sky` : `mau-cost`, t2 === `sky` ? ki : Oi), D.narrow || (e3.lay.pad = [4, 14, 4, 4]);
  let n2 = e3.kids.find((e4) => e4 instanceof Ct);
  return n2 && Rn([n2], 1.5), e3;
}
var ji = { gold: [`#fff1a8`, `#f4c13c`, `#c98a14`, `#8a5a00`], silver: [`#ffffff`, `#d7deea`, `#a7b2c6`, `#6f7c95`], blue: [`#e9f3ff`, `#8fc0f4`, `#4d86d6`, `#2c4474`] }, Mi = { sky: [`#ffffff`, `#cfe2f8`], gold: [`#fff6d8`, `#ffd77a`], none: null }, Ni = class extends R {
  o;
  disc;
  pic;
  lockN;
  pill;
  pillL;
  constructor(e3, t2, n2) {
    let r2 = n2.size;
    super(e3, { dir: `col`, align: `center`, gap: -Math.round(r2 * 0.16), shrink: 0, ...t2 }), this.o = n2;
    let i2 = this.add(new R(e3, { w: r2, h: r2, dir: `row`, align: `center`, justify: `center` }));
    this.disc = i2.add(new W(e3, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, (e4, t3, n3) => this.draw(e4, t3, n3), Math.ceil(r2 * 0.25))), this.pic = n2.node ? i2.add(n2.node) : n2.icon ? i2.add(n2.glyph ? new X(e3, n2.icon, Math.round(r2 * 0.62)) : new V(e3, Math.round(r2 * 0.62), n2.icon)) : null;
    let a2 = Math.round(r2 * 0.34);
    this.lockN = i2.add(new F(e3, { abs: { r: -3, y: -3 }, w: a2, h: a2, dir: `row`, align: `center`, justify: `center` }, `mau-medal-lock`, { r: L.pill, fill: N.navy800, border: [1.5, `#ffffff`] })), this.lockN.add(new V(e3, Math.round(a2 * 0.66), `padlock`, `#ffffff`, true)), this.pill = this.add(new F(e3, { dir: `row`, align: `center`, justify: `center`, pad: n2.labelPad ?? [1, 8] }, ``, null)), this.pillL = this.pill.add(new I(e3, {}, { px: n2.labelPx ?? e3.fs(D.narrow ? `xs` : `sm`), weight: 800, color: `#ffffff` }, ``)), this.set({});
  }
  set(e3) {
    this.o = { ...this.o, ...e3 };
    let { lock: t2, label: n2, labelOn: r2 } = this.o;
    return this.disc.update(JSON.stringify([this.o.ring, this.o.face, t2, this.o.done, this.o.sel])), this.pic && this.pic.c.setAlpha(t2 ? this.o.lockAlpha ?? 0.5 : 1), this.lockN.shown = !!t2, this.pill.shown = !!n2, n2 && (this.pillL.text = n2, this.pill.setSkin(r2 ? `mau-medal-pill-on` : `mau-medal-pill`, r2 ? { r: L.pill, fill: [[0, N.gold200], [1, N.gold400]], border: [1.5, N.gold700] } : { r: L.pill, fill: N.navy800, border: [1.5, `rgba(255,255,255,0.85)`] }), this.pillL.style({ color: r2 ? N.ink900 : `#ffffff` })), this;
  }
  draw(e3, t2, n2) {
    let { ring: r2 = `gold`, face: i2 = `sky`, lock: a2, done: o2, sel: s2 } = this.o, c2 = n2 / 2, l2 = n2 * 0.09, [u2, d2, f2, p2] = ji[a2 ? `silver` : r2];
    if (s2) {
      let t3 = e3.createRadialGradient(c2, c2, c2 * 0.8, c2, c2, c2 * 1.25);
      t3.addColorStop(0, `rgba(255,214,90,0.75)`), t3.addColorStop(1, `rgba(255,214,90,0)`), e3.fillStyle = t3, e3.fillRect(-n2 * 0.25, -n2 * 0.25, n2 * 1.5, n2 * 1.5);
    }
    let m2 = e3.createLinearGradient(0, 0, 0, n2);
    m2.addColorStop(0, u2), m2.addColorStop(0.45, d2), m2.addColorStop(1, f2), e3.fillStyle = m2, e3.beginPath(), e3.arc(c2, c2, c2 - 0.75 * t2, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = p2, e3.lineWidth = 1.5 * t2, e3.stroke();
    let h2 = Mi[a2 ? `sky` : i2];
    if (h2) {
      let n3 = e3.createRadialGradient(c2, c2 * 0.7, 0, c2, c2, c2 - l2);
      n3.addColorStop(0, h2[0]), n3.addColorStop(1, a2 ? `#c9d0dc` : h2[1]), e3.fillStyle = n3, e3.beginPath(), e3.arc(c2, c2, c2 - l2, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = p2, e3.lineWidth = 1 * t2, e3.stroke();
    }
    if (e3.strokeStyle = `rgba(255,255,255,0.7)`, e3.lineWidth = 1.2 * t2, e3.beginPath(), e3.arc(c2, c2, c2 - 2.2 * t2, Math.PI * 1.1, Math.PI * 1.75), e3.stroke(), o2 && !a2) {
      let r3 = n2 * 0.3, i3 = n2 - r3 * 0.55, a3 = r3 * 0.55;
      e3.fillStyle = N.jade500, e3.strokeStyle = `#ffffff`, e3.lineWidth = 1.5 * t2, e3.beginPath(), e3.arc(i3, a3, r3 / 2, 0, Math.PI * 2), e3.fill(), e3.stroke(), e3.lineWidth = r3 * 0.14, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(i3 - r3 * 0.22, a3), e3.lineTo(i3 - r3 * 0.05, a3 + r3 * 0.17), e3.lineTo(i3 + r3 * 0.24, a3 - r3 * 0.16), e3.stroke();
    }
  }
};
function Pi(e3, t2) {
  let n2 = e3.root, r2 = D.narrow, i2 = r2 ? 40 : 48, a2 = t2.fit, o2 = e3.add(new R(n2, { dir: `row`, align: `center`, gap: a2?.gap ?? (r2 ? 8 : 10) })), s2 = typeof t2.lead == `string` ? o2.add(new Ni(n2, {}, { size: i2, icon: t2.lead, glyph: t2.glyph })) : t2.lead ? o2.add(t2.lead) : null, c2 = o2.add(new R(n2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1 })), l2 = t2.cap === void 0 ? null : c2.add(new Z(n2, {}, { px: a2?.cap ?? n2.fs(r2 ? `xs` : `sm`), weight: 700, color: P.sub }, t2.cap, 1.25)), u2 = c2.add(new Z(n2, {}, { px: a2?.name ?? n2.fs(D.short ? `x2` : `xl`), weight: 800, color: t2.color ?? P.title }, t2.name, 1.15)), d2 = t2.sub === void 0 ? null : c2.add(new Z(n2, {}, { px: a2?.sub ?? n2.fs(r2 ? `xs` : `sm`), weight: a2?.subWeight ?? 500, color: P.sub }, t2.sub, 1.3));
  return t2.help && o2.add(new pi(n2, { shrink: 0 }, t2.help[0], t2.help[1], a2?.coin)), { row: o2, lead: s2, cap: l2, name: u2, sub: d2 };
}
var Fi = { white: { r: L.pill, fill: [[0, `#ffffff`], [1, N.sky200]], border: [1.5, N.sky400], drop: [[2, 0, B(0.14)]] }, gold: { r: L.pill, fill: [[0, N.gold200], [0.55, N.gold300], [1, N.gold400]], border: [1.5, N.gold600], inset: [[1.5, `rgba(255,255,255,0.6)`]], drop: [[2, 0, B(0.16)]] }, cream: { r: L.pill, fill: [[0, `#fffbe6`], [0.6, `#f8eed6`], [1, `#f1dcb0`]], border: [2.5, `#d09a3c`], drop: [[2, 0, B(0.22)]] }, sq: { r: L.md, fill: [[0, `#ffffff`], [1, `#e9f0f9`]], border: [1.5, `#d3deec`], drop: [[2, 0, B(0.16)]] } }, Ii = class extends F {
  on = true;
  tone;
  constructor(e3, t2, n2, r2, i2 = {}) {
    let a2 = i2.size ?? (D.narrow ? 30 : 32), o2 = i2.tone === `sq` ? Math.round(a2 * (D.narrow ? 1.55 : 1.15)) : a2;
    super(e3, { w: o2, h: a2, shrink: 0, ...t2 }, ``, null), this.tone = i2.tone ?? `white`, this.add(new W(e3, { abs: { x: 0, y: 0 }, w: o2, h: a2 }, (e4, t3, r3, a3) => {
      if (i2.glyph === `block`) {
        let i3 = r3 / 2, o4 = a3 / 2, s3 = a3 * 0.36, c3 = a3 * 0.27, l2 = a3 * 0.11, u2 = a3 * 0.17, d2 = n2 === `left` ? -1 : 1;
        e4.beginPath(), e4.moveTo(i3 + d2 * s3, o4), e4.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 - c3), e4.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 - l2), e4.lineTo(i3 - d2 * s3, o4 - l2), e4.lineTo(i3 - d2 * s3, o4 + l2), e4.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 + l2), e4.lineTo(i3 + d2 * (s3 - u2 * 1.9), o4 + c3), e4.closePath();
        let f2 = e4.createLinearGradient(0, o4 - c3, 0, o4 + c3);
        f2.addColorStop(0, `#ffe680`), f2.addColorStop(1, N.gold500), e4.fillStyle = f2, e4.fill(), e4.lineJoin = `round`, e4.strokeStyle = N.gold800, e4.lineWidth = 1.4 * t3, e4.stroke();
        return;
      }
      let o3 = r3 / 2, s2 = r3 * 0.13, c2 = n2 === `left` ? 1 : -1;
      if (i2.glyph === `tri`) {
        let t4 = r3 * 0.2, n3 = -c2 * r3 * 0.03;
        e4.fillStyle = `#1c2c59`, e4.beginPath(), e4.moveTo(o3 + n3 - c2 * t4, o3), e4.lineTo(o3 + n3 + c2 * t4 * 0.75, o3 - t4), e4.lineTo(o3 + n3 + c2 * t4 * 0.75, o3 + t4), e4.closePath(), e4.fill();
        return;
      }
      e4.strokeStyle = this.tone === `gold` ? N.ink900 : N.navy800, e4.lineWidth = r3 * 0.12, e4.lineCap = `round`, e4.lineJoin = `round`, e4.beginPath(), e4.moveTo(o3 + s2 * c2 * 0.6, o3 - s2 * 1.3), e4.lineTo(o3 - s2 * c2 * 0.8, o3), e4.lineTo(o3 + s2 * c2 * 0.6, o3 + s2 * 1.3), e4.stroke();
    })), this.tapMin = D.narrow ? 40 : 30, this.onTap(() => {
      this.on && r2();
    }), this.look();
  }
  look() {
    this.setSkin(`mau-arrow-${this.tone}`, Fi[this.tone]), this.kids[0].update(this.tone), this.c.setAlpha(this.on ? 1 : 0.5), this.sound = this.on;
  }
  state(e3, t2 = this.tone) {
    (e3 !== this.on || t2 !== this.tone) && (this.on = e3, this.tone = t2, this.look());
  }
}, Li = class extends R {
  prev;
  next;
  l;
  page = 1;
  pages = 1;
  sq;
  constructor(e3, t2, n2) {
    super(e3, { dir: `row`, align: `center`, gap: D.narrow ? 8 : 12, ...t2 });
    let r2 = n2.text ?? ((e4, t3) => `${e4}/${t3}`), i2 = this.sq = n2.look === `sq`, a2 = i2 ? { tone: `sq`, glyph: `block`, size: n2.size } : {};
    this.prev = this.add(new Ii(e3, {}, `left`, () => n2.turn(this.page - 1), a2));
    let o2 = { px: n2.px ?? e3.fs(D.narrow ? `md` : `lg`), weight: 800, color: i2 ? P.title : P.body }, s2 = i2 && D.narrow ? this.add(new F(e3, { pad: [2, 14] }, `mau-pager-pill`, Fi.sq)) : this;
    this.l = s2.add(new I(e3, {}, o2, ``)), this.next = this.add(new Ii(e3, {}, `right`, () => n2.turn(this.page + 1), a2)), this.fmt = r2, this.set(n2.page, n2.pages);
  }
  fmt;
  set(e3, t2) {
    this.page = e3, this.pages = Math.max(1, t2), this.l.text = this.fmt(e3, this.pages);
    let n2 = e3 > 1, r2 = e3 < this.pages;
    return this.sq ? (this.prev.state(n2), this.next.state(r2)) : (this.prev.state(n2, n2 ? `gold` : `white`), this.next.state(r2, r2 ? `gold` : `white`)), this;
  }
};
function Ri(e3, t2, n2, r2, i2, a2 = [0.5, 0.6]) {
  let o2 = t2.add(new R(e3, { w: n2, h: r2, shrink: 0 })), s2 = Math.round(r2 * 0.22);
  return o2.add(new Mn(e3, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, i2, { corners: [L.lg, L.lg, 0, 0], focus: a2 })), o2.add(new F(e3, { abs: { x: 0, y: r2 - s2 }, w: n2, h: s2 }, `kd-pop-fade`, { r: 0, fill: [[0, `rgba(255,255,255,0)`], [1, `#ffffff`]] })), o2;
}
function zi(e3, t2, n2 = {}) {
  let r2 = t2 === `live` ? N.rose600 : t2 === `soon` ? N.sky700 : N.ink500, i2 = D.short || D.narrow, a2 = new F(e3, { dir: `row`, align: `center`, gap: 5, pad: [3, 12, 3, 10], shrink: 0, ...n2.lay }, `ev-seal-${t2}`, { r: L.pill, fill: r2, drop: [[2, 3, `rgba(20,30,60,0.25)`]] });
  return a2.add(new V(e3, n2.icon ?? (i2 ? 14 : 18), `hourglass`, `#ffffff`)), { seal: a2, text: a2.add(new I(e3, {}, { px: e3.fs(n2.fs ?? (i2 ? `xs` : `sm`)), weight: 700, color: `#ffffff` }, ``)) };
}
function Bi(e3, t2) {
  let n2 = e3.root, r2 = D.narrow, i2 = t2.size === `lg`, a2 = e3.add(new R(n2, { dir: `col`, align: t2.align ?? `start`, gap: 0, shrink: 0 })), o2 = t2.top ? a2.add(new I(n2, {}, mt(r2 ? n2.fs(`xs`) : ui(n2, 15), `#ffffff`, 3.5), t2.top)) : null, s2 = a2.add(new R(n2, { dir: `row`, align: `center`, gap: 6 })), c2 = D.short ? n2.fs(i2 ? `x3` : `x2`) : n2.fs(i2 ? `x2` : `xl`);
  return t2.icon && s2.add(t2.glyph ? new X(n2, t2.icon, Math.round(c2 * 1.05)) : new V(n2, Math.round(c2 * 0.95), t2.icon)), { col: a2, top: o2, value: s2.add(new I(n2, {}, { ...mt(c2, t2.color ?? `#ffffff`, r2 ? 4 : 5), weight: 900 }, t2.value)), cap: t2.cap ? a2.add(new I(n2, {}, mt(r2 ? n2.fs(`xs`) : ui(n2, 14), `#ffffff`, 3.5), t2.cap)) : null };
}
var Vi = (e3, t2) => new W(e3, { w: t2, h: t2, shrink: 0 }, (e4, t3, n2) => {
  let r2 = 2 * t3, i2 = e4.createLinearGradient(0, 0, 0, n2);
  i2.addColorStop(0, `#ff6b5e`), i2.addColorStop(1, `#d42d24`), e4.fillStyle = i2, e4.lineJoin = `round`, e4.strokeStyle = i2, e4.lineWidth = 3 * t3, e4.beginPath(), e4.moveTo(n2 / 2, r2 + n2 * 0.06), e4.lineTo(n2 - r2, n2 - r2 - n2 * 0.08), e4.lineTo(r2, n2 - r2 - n2 * 0.08), e4.closePath(), e4.fill(), e4.stroke(), e4.fillStyle = `#ffffff`, e4.beginPath(), e4.roundRect(n2 / 2 - n2 * 0.055, n2 * 0.34, n2 * 0.11, n2 * 0.3, n2 * 0.05), e4.fill(), e4.beginPath(), e4.arc(n2 / 2, n2 * 0.74, n2 * 0.065, 0, Math.PI * 2), e4.fill();
});
function Hi(e3, t2 = {}, n2 = {}) {
  let r2 = D.narrow, i2 = n2.px ?? (r2 ? e3.fs(`sm`) : ui(e3, 16)), a2 = new F(e3, { dir: `row`, align: `center`, gap: r2 ? 6 : 8, pad: r2 ? [5, 10, 5, 8] : [7, 16, 7, 12], ...t2 }, `mau-warn`, { r: L.lg, fill: [[0, `#ffffff`], [1, `#ffe4e2`]], border: [1.5, `#f2b3ad`], drop: [[2, 4, B(0.14)]] });
  a2.add(Vi(e3, Math.round(i2 * 1.45)));
  let o2 = a2.add(new U(e3, { shrink: 1 }, { px: i2, weight: 800, color: `#b3261e` }, 1.3, n2.lines ?? 2, ``));
  return n2.wrap && o2.setWrap(n2.wrap), { chip: a2, text: o2 };
}
function Ui(e3, t2, n2) {
  return new W(e3, { w: n2, h: n2, shrink: 0 }, (e4, n3, r2) => {
    let i2 = r2 / 2;
    if (!t2) {
      e4.fillStyle = `#ffffff`, e4.strokeStyle = `#b9c3d6`, e4.lineWidth = 2 * n3, e4.beginPath(), e4.arc(i2, i2, i2 - 1.5 * n3, 0, Math.PI * 2), e4.fill(), e4.stroke();
      return;
    }
    let a2 = e4.createRadialGradient(i2 * 0.7, i2 * 0.6, 0, i2, i2, i2);
    a2.addColorStop(0, `#fff3b8`), a2.addColorStop(0.55, `#f6c445`), a2.addColorStop(1, `#d4901a`), e4.fillStyle = a2, e4.beginPath(), e4.arc(i2, i2, i2 - 0.5 * n3, 0, Math.PI * 2), e4.fill(), e4.strokeStyle = `#ffffff`, e4.lineWidth = 2.6 * n3, e4.lineCap = `round`, e4.lineJoin = `round`, e4.beginPath(), e4.moveTo(r2 * 0.28, r2 * 0.52), e4.lineTo(r2 * 0.44, r2 * 0.68), e4.lineTo(r2 * 0.73, r2 * 0.36), e4.stroke();
  }, 1, () => `mau-coin|${t2}|${n2}`);
}
var Wi = class extends R {
  o;
  src;
  fix;
  used = 0;
  rowsH = [];
  constructor(e3, t2, n2) {
    super(e3, t2), this.o = { gap: 8, stretch: true, ...n2 };
  }
  set opts(e3) {
    Object.assign(this.o, e3), this.root.dirty();
  }
  colsAt(e3, t2) {
    let n2 = this.o.gap, r2 = this.o.cols, i2 = r2 === void 0 ? Math.max(1, Math.floor((e3 + n2) / ((this.o.min ?? 100) + n2))) : typeof r2 == `function` ? r2() : r2;
    return this.o.fit && t2 > 0 && (i2 = Math.min(i2, t2)), this.o.even && t2 > i2 && (i2 = Math.ceil(t2 / Math.ceil(t2 / i2))), Math.max(1, i2);
  }
  flow() {
    return this.kids.filter((e3) => e3.shown && !e3.lay.abs);
  }
  place(e3, t2) {
    let n2 = [], r2 = 0, i2 = 0;
    for (let a2 of e3) {
      let e4 = Math.min(t2, Math.max(1, this.o.span?.(a2) ?? 1));
      i2 + e4 > t2 && (r2++, i2 = 0), n2.push([r2, i2, e4]), i2 += e4, i2 >= t2 && (r2++, i2 = 0);
    }
    return n2;
  }
  intrinsic() {
    let e3 = this.o.width?.() ?? this.lay.w;
    e3 !== this.src && (this.src = e3, this.fix = void 0);
    let t2 = this.used = this.fix ?? e3 ?? (this.w || 400), n2 = this.flow(), r2 = this.colsAt(t2, n2.length), i2 = this.o.gap, a2 = this.o.rowGap ?? i2, o2 = (t2 - i2 * (r2 - 1)) / r2;
    this.rowsH = [], this.place(n2, r2).forEach(([e4, , t3], r3) => {
      let a3 = n2[r3];
      a3.lay.w = o2 * t3 + i2 * (t3 - 1), a3.measure(), this.rowsH[e4] = Math.max(this.rowsH[e4] ?? 0, a3.mh);
    });
    for (let e4 of this.kids) e4.shown && e4.lay.abs && e4.measure();
    return [t2, this.rowsH.reduce((e4, t3, n3) => e4 + t3 + (n3 ? a2 : 0), 0)];
  }
  arrange(e3, t2, n2, r2) {
    this.x = e3, this.y = t2, this.w = n2, this.h = r2;
    let i2 = this.k;
    this.c.setPosition(Math.round((e3 + (this.lay.dx ?? 0)) * i2), Math.round((t2 + (this.lay.dy ?? 0)) * i2)), Math.abs(n2 - this.used) > 0.5 && (this.fix = n2, Cn(this));
    let a2 = this.flow(), o2 = this.colsAt(n2, a2.length), s2 = this.o.gap, c2 = this.o.rowGap ?? s2, l2 = (n2 - s2 * (o2 - 1)) / o2, u2 = [];
    this.rowsH.forEach((e4, t3) => {
      u2[t3] = t3 ? u2[t3 - 1] + this.rowsH[t3 - 1] + c2 : 0;
    }), this.place(a2, o2).forEach(([e4, t3, n3], r3) => {
      let i3 = a2[r3], o3 = this.rowsH[e4] ?? i3.mh;
      i3.arrange(t3 * (l2 + s2), u2[e4] ?? 0, l2 * n3 + s2 * (n3 - 1), this.o.stretch ? o3 : i3.mh);
    });
    for (let e4 of this.kids) if (e4.shown && e4.lay.abs) {
      let t3 = e4.lay.abs;
      e4.arrange(t3.x ?? (t3.r === void 0 ? 0 : n2 - t3.r - e4.mw), t3.y ?? (t3.b === void 0 ? 0 : r2 - t3.b - e4.mh), e4.mw, e4.mh);
    }
    this.paint();
  }
  get rows() {
    return this.rowsH.length;
  }
}, Gi = class extends wn {
  constructor(e3, t2, n2 = {}) {
    super(e3, t2, { gap: n2.gap ?? 4, rowGap: n2.rowGap ?? n2.gap ?? 4, width: n2.width, justify: n2.justify, align: n2.align, size: `shrink` });
  }
}, Ki = (e3) => {
  let t2 = `quality/stage-${e3}`;
  return y(t2) ? v(t2) : ``;
}, qi = (e3) => {
  let t2 = `quality/shelf-${e3}`;
  return y(t2) ? v(t2) : Ki(e3);
}, Ji = (e3, t2, n2) => {
  e3.fillStyle = N.sky100, e3.fillRect(0, 0, t2, n2);
}, Yi = class extends W {
  pic = null;
  url = ``;
  constructor(e3, t2, n2 = {}) {
    super(e3, t2, (e4, t3, r2, i2) => {
      if (n2.r) {
        let a3 = Math.min(n2.r * t3, r2 / 2, i2 / 2), o2 = n2.flat, s2 = o2 === `top` ? [0, 0, a3, a3] : o2 === `bottom` ? [a3, a3, 0, 0] : o2 === `right` ? [a3, 0, 0, a3] : [a3, a3, a3, a3];
        e4.beginPath(), e4.roundRect(0, 0, r2, i2, s2), e4.clip();
      }
      (n2.under ?? Ji)(e4, r2, i2, t3);
      let a2 = this.pic;
      a2 && ce(e4, a2, r2, i2, n2.focus ?? [0.5, 0.62]), n2.over?.(e4, r2, i2, t3);
    }, 0, () => (n2.under || n2.over) && n2.key === void 0 ? `` : `stage|${n2.key ?? ``}|${this.url}|${+!!this.pic}|${n2.r ?? 0}|${n2.flat ?? ``}|${n2.focus ?? ``}`), this.src(n2.url ?? ``), this.haloSiblings = !!n2.over;
  }
  src(e3) {
    return e3 === this.url ? this : (this.url = e3, this.pic = e3 ? pt(e3) : null, this.blank = !!e3 && !this.pic, this.pic ? (this.update(`${e3}|1`), this) : (this.update(`${e3}|0`), e3 && se(e3).then((t2) => {
      this.url === e3 && this.c.active && (this.pic = t2, this.blank = false, this.update(`${e3}|1`));
    }), this));
  }
}, Xi = { jade: `#dff3e3`, blue: `#dbecfb`, violet: `#e9e2fb`, gold: `#fbeecd` };
function Zi(e3, t2, n2) {
  return new Yi(e3, { abs: { x: 0, y: 0 } }, { url: vn(t2), r: L.lg, key: `tbc-${n2 ? `card` : `cell`}-${t2}`, under: (e4, n3, r2) => {
    e4.fillStyle = Xi[t2], e4.fillRect(0, 0, n3, r2);
  }, ...n2 && { focus: [0.5, 0.35], over: (e4, t3, n3) => {
    let r2 = e4.createLinearGradient(0, n3 * 0.08, 0, n3);
    r2.addColorStop(0, `rgba(255,255,255,0)`), r2.addColorStop(0.45, `rgba(255,255,255,0.68)`), r2.addColorStop(1, `rgba(255,255,255,0.84)`), e4.fillStyle = r2, e4.fillRect(0, 0, t3, n3);
  } } });
}
var Qi = class extends R {
  l;
  bar;
  constructor(e3, t2, n2) {
    super(e3, { dir: `row` });
    let r2 = n2 ?? { px: e3.fs(`xs`), weight: 500, color: N.ink700 };
    this.l = this.add(new U(e3, {}, r2, n2 ? 1.2 : 1.45, 0, t2)), this.bar = this.add(new F(e3, { abs: { x: 0, y: 0 }, h: n2 ? 1.5 : 1 }, n2 ? `tbc-strike-${r2.color}` : `tbc-strike-in`, { r: 0, fill: r2.color }));
  }
  arrange(e3, t2, n2, r2) {
    super.arrange(e3, t2, n2, r2);
    let i2 = this.l, a2 = this.bar.lay.h ?? 1;
    this.bar.lay.w = i2.w, this.bar.measure(), this.bar.arrange(i2.x, Math.round(r2 / 2), i2.w, a2);
  }
}, $i = class extends F {
  tx;
  constructor(e3, t2, n2, r2) {
    super(e3, { dir: `row`, align: `center`, pad: [1, 8], ...t2 }, `tagflag-${n2}`, n2 === `gold` ? { r: L.sm, fill: [[0, N.gold200], [0.6, N.gold400], [1, N.gold500]], drop: [[2, 0, B(0.25)]] } : { r: L.sm, fill: [[0, N.rose500], [1, N.rose700]], drop: [[2, 0, B(0.25)]] }), this.tx = this.add(new U(e3, {}, { px: e3.fs(`xs`), weight: 800, color: n2 === `gold` ? N.gold900 : `#ffffff` }, 1.5, 0, r2));
  }
}, ea = { blue: { r: L.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, `#ffffff`], [1, z(N.sky300, 82, `#ffffff`)]] }, drop: [[3, 0, B(0.3)]] }, gold: { r: L.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, N.gold100], [1, z(N.gold400, 79, N.gold100)]] }, drop: [[3, 0, `rgba(120,80,0,0.35)`]] }, navy: { r: L.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, N.navy400], [1, z(N.navy900, 74, N.navy400)]] }, drop: [[3, 0, B(0.3)]] } }, ta = class extends R {
  icon;
  num;
  numL;
  constructor(e3, t2, n2) {
    let r2 = n2.size, i2 = n2.tone ?? `blue`, a2 = n2.iconSize ?? dt(r2 * 0.55);
    super(e3, { w: r2, h: r2, dir: `row`, align: `center`, justify: `center`, shrink: 0, ...t2 }), this.add(new F(e3, { abs: { x: -1, y: -1 }, w: r2 + 2, h: r2 + 2 }, `medal-${i2}`, ea[i2])), this.icon = this.add(n2.glyph ? new X(e3, n2.icon ?? ``, a2) : new V(e3, a2, n2.icon ?? ``, n2.color ?? (i2 === `navy` ? `#ffffff` : void 0))), this.num = this.add(new F(e3, { abs: { r: -6, b: -4 }, minW: 22, h: 20, pad: [0, 5], dir: `row`, align: `center`, justify: `center` }, `medal-num`, { r: L.pill, border: [2, `#ffffff`], inset: [[1, N.gold700]], fill: [[0, N.gold200], [1, N.gold500]] })), this.numL = this.num.add(new I(e3, {}, { px: e3.fs(`xs`), weight: 800, color: N.gold900 }, ``)), this.badge = n2.badge;
  }
  set badge(e3) {
    let t2 = e3 !== void 0 && e3 !== ``;
    this.num.shown = t2, t2 && (this.numL.text = String(e3));
  }
}, na = null, ra = class extends W {
  text;
  xs;
  constructor(e3, t2, n2, r2 = `sm`) {
    super(e3, t2, (e4, t3, n3, r3) => {
      let i2 = this.root.fs(`xs`), a2 = 2 * t3, o2 = (this.xs ? -8 : -6) * Math.PI / 180;
      e4.translate(n3 / 2, r3 / 2), e4.rotate(o2), e4.translate(-n3 / 2, -r3 / 2), e4.beginPath(), e4.roundRect(a2 / 2, a2 / 2, n3 - a2, r3 - a2, L.md * t3), e4.fillStyle = `rgba(255,255,255,0.85)`, e4.fill(), e4.lineWidth = a2, e4.strokeStyle = N.rose600, e4.stroke(), e4.fillStyle = N.rose600, e4.font = `800 ${i2}px ${Ue}`, e4.textAlign = `center`, e4.textBaseline = `middle`, e4.fillText(this.text, n3 / 2, r3 / 2 + i2 * 0.05);
    }, 4), this.text = n2, this.xs = r2 === `xs`, this.update(n2);
  }
  intrinsic() {
    return na ??= document.createElement(`canvas`).getContext(`2d`), na.font = `800 ${this.root.fs(`xs`)}px ${Ue}`, [na.measureText(this.text).width / this.k + (this.xs ? 12 : 16) + 4, this.xs ? 24 : 26];
  }
}, ia = class extends R {
  constructor(e3, t2, n2 = {}) {
    super(e3, { dir: `row`, align: `center`, gap: D.narrow ? 8 : 16, shrink: 0, ...t2 });
    let r2 = this.add(new Sr(e3, {}, { flat: !n2.named, glyph: q.ngoc, label: w(`ui.money.ngoc`), amount: 0, tip: [w(`ui.money.ngoc`), w(`ui.money.ngocTip`)] }));
    n2.plus && (r2.tail.add(new K(e3, {}, { size: D.row, variant: `primary`, text: `+`, ...typeof n2.plus == `object` ? n2.plus : {} }, () => pe(`topup`, true))).tapMin = 26);
    let i2 = n2.khoa === false ? null : this.add(new Sr(e3, {}, { flat: !n2.named, glyph: q.khoa, label: w(`ui.money.khoa`), amount: 0, tip: [w(`ui.money.khoa`), w(`ui.money.khoaTip`)] })), a2 = n2.phieu ? this.add(new Sr(e3, {}, { flat: !n2.named, glyph: q.phieu, label: w(`ui.money.phieu`), amount: 0 })) : null;
    for (let e4 of [r2, i2, a2]) e4 && n2.numPx && e4.numPx(n2.numPx), e4 && n2.gapIn !== void 0 && (e4.lay.gap = n2.gapIn);
    let o2 = H(() => {
      let e4 = _e.wallet, t3 = !_e.walletLoaded;
      r2.set({ amount: e4.ngoc, label: w(`ui.money.ngoc`), tip: [w(`ui.money.ngoc`), w(`ui.money.ngocTip`)], wait: t3 }), i2?.set({ amount: e4.khoa, label: w(`ui.money.khoa`), tip: [w(`ui.money.khoa`), w(`ui.money.khoaTip`)], wait: t3 }), a2?.set({ amount: e4.phieu ?? 0, label: w(`ui.money.phieu`), wait: t3 });
    });
    this.c.once(J.GameObjects.Events.DESTROY, o2);
  }
};
function aa(e3, t2, n2, r2 = P.sub, i2 = {}) {
  let a2 = new U(e3, {}, { px: i2.px ?? e3.fs(`xs`), weight: i2.weight ?? 500, color: r2 }, 1.45, i2.max ?? 0, n2);
  return a2.setWrap(t2), a2;
}
var oa = class extends R {
  step;
  constructor(e3, t2, n2, r2) {
    if (super(e3, { dir: `row`, align: `center`, justify: n2.bare ? `center` : `between`, gap: 8 }), n2.bare) {
      this.step = this.add(new Tn(e3, {}, { value: n2.value, min: 1, max: n2.max, maxWhy: n2.maxWhy }, r2));
      return;
    }
    let i2 = this.add(ka(e3, w(`ui.kit.qty`))), a2 = this.add(new R(e3, { dir: `row`, align: `center`, justify: `end`, grow: 1, shrink: 1 }));
    this.step = a2.add(new Tn(e3, {}, { value: n2.value, min: 1, max: n2.max, showMax: true, maxWhy: n2.maxWhy }, r2)), i2.measure(), this.step.measure();
    let o2 = i2.mw + 8 + this.step.mw;
    o2 > t2 && (this.lay.gap = 4, o2 = i2.mw + 4 + this.step.mw), o2 > t2 && (this.lay.dir = `col`, this.lay.align = `stretch`, this.lay.justify = `start`, this.lay.gap = 6);
  }
  get value() {
    return this.step.value;
  }
  set value(e3) {
    this.step.value = e3;
  }
}, sa = () => D.narrow ? 70 : 64, ca = { r: L.pill, border: [2.5, `#d5dbe7`], fill: [[0, `#ffffff`], [1, `#eceff8`]], drop: [[1, 0, B(0.08)], [2, 6, B(0.12)]] }, la = `ui/paper-cloud`, ua = () => D.narrow ? `xl` : `lg`;
function da(e3, t2) {
  let n2 = new R(e3, { dir: `row`, align: `center`, justify: `center`, gap: 8, pad: [4, 0, 0, 0] }), r2 = (t3) => {
    y(la) && n2.add(new Je(e3, { w: 30, h: 19, shrink: 0 }).src(`kd-modern:ui:${la}`, v(la))).img.setFlipX(t3).setAlpha(0.7);
  };
  return r2(true), n2.add(new I(e3, { shrink: 1 }, { px: e3.fs(ua()), weight: 700, color: P.body }, t2)), r2(false), n2;
}
var fa = class extends R {
  constructor(e3, t2, n2) {
    super(e3, { dir: `col`, align: `stretch`, gap: 6, ...t2 });
    let r2 = n2.have < n2.need, i2 = this.add(new R(e3, { dir: `row`, align: `center`, gap: 10, pad: [2, 2] }));
    n2.item ? i2.add(new An(e3, { shrink: 0 }, { size: 32, compare: false, still: true })).item = { uid: `cost-${n2.item}`, id: n2.item, qty: 1 } : i2.add(new X(e3, n2.cur ? q[n2.cur] : n2.glyph ?? ``, 28));
    let a2 = e3.fs(ua()), o2 = n2.label ?? (n2.item ? ge.item(n2.item) : Ln(n2.cur ?? `linhThach`));
    i2.add(new I(e3, { grow: 1, shrink: 1 }, { px: a2, weight: 700, color: P.title }, o2));
    let s2 = i2.add(new R(e3, { dir: `row`, align: `center`, gap: 4, shrink: 0 }));
    if (s2.add(new I(e3, {}, { px: a2, weight: 800, color: Ye(n2.have, n2.need) }, Pn(n2.have))), s2.add(new I(e3, {}, { px: a2, weight: 600, color: P.sub }, `/ ${Pn(n2.need)}`)), !r2) return;
    let c2 = n2.go ? null : n2.cur === `linhThach` ? yn() : n2.item ? bn(n2.item) : null;
    if (!c2) {
      n2.go && i2.onTap(() => n2.go(this));
      return;
    }
    let l2 = this.add(new R(e3, { dir: `row`, align: `center`, justify: `center`, gap: 6 }));
    l2.add(new F(e3, { w: 18, h: 18, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `lack-dot`, { r: L.pill, fill: N.danger })).add(new I(e3, {}, { px: e3.fs(`xs`), weight: 900, color: `#ffffff` }, `!`)), l2.add(aa(e3, dn(e3.scene, 300) - 28 - 24, w(`ui.why.need`, { item: o2, n: T(n2.need), have: T(n2.have) }), P.down, { px: e3.fs(`lg`), weight: 700 })), this.add(xa(e3, c2));
  }
}, pa = { r: L.pill, border: [1, `#dbe2ec`], fill: [[0, `#ffffff`], [1, `#eef2f8`]], drop: [[1, 0, B(0.07)], [2, 6, B(0.1)]] }, ma = class extends F {
  constructor(e3, t2, n2) {
    super(e3, { dir: `row`, align: `center`, justify: `center`, gap: 6, pad: [5, 10, 5, 8], ...t2 }, `cost-chip`, pa);
    let r2 = n2.have < n2.need;
    n2.item ? this.add(new An(e3, { shrink: 0 }, { size: 32, compare: false, still: true })).item = { uid: `cost-${n2.item}`, id: n2.item, qty: 1 } : this.add(new X(e3, n2.cur ? q[n2.cur] : n2.glyph ?? ``, 30));
    let i2 = e3.fs(ua());
    if (this.add(new I(e3, { shrink: 0 }, { px: i2, weight: 800, color: Ye(n2.have, n2.need) }, Pn(n2.have))), this.add(new I(e3, { shrink: 0 }, { px: i2, weight: 600, color: P.sub }, `/ ${Pn(n2.need)}`)), !r2) return;
    let a2 = n2.go ?? (n2.cur === `linhThach` ? () => Oa(this.scene, G(this), n2.have, n2.need) : n2.item ? () => Ea(this.scene, this, n2.item, n2.need - n2.have) : void 0);
    a2 && this.onTap(() => a2(this));
  }
};
function ha(e3, t2, n2, r2, i2 = 0) {
  let a2 = e3.add(new R(t2, { dir: `row`, align: `center`, gap: 12, pad: [0, i2, 2, 0] })), o2 = r2.size ?? (D.narrow ? 56 : 48), s2 = r2.item ? a2.add(new An(t2, {}, { size: o2, compare: true, noPin: r2.noPin })) : null, c2 = r2.medal ? $(D.narrow ? 60 : 82) : sa();
  return s2 ? s2.item = r2.item : r2.icon && r2.medal ? a2.add(new Ni(t2, { shrink: 0 }, { size: c2, icon: r2.icon, glyph: true })) : r2.icon && a2.add(new F(t2, { w: c2, h: c2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `ask-disc`, ca)).add(new X(t2, r2.icon, Math.round(c2 * 0.72))), { head: a2, col: a2.add(new R(t2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), cell: s2, tw: n2 - i2 - (s2 ? o2 * it() + 12 : r2.icon ? c2 + 12 : 0) };
}
function ga(e3, t2, n2, r2, i2, a2) {
  let { head: o2, col: s2, cell: c2, tw: l2 } = ha(e3, t2, n2, r2, 22), u2 = s2.add(new U(t2, {}, { px: a2 ?? t2.fs(D.short ? `x3` : `xl`), weight: 800, color: P.title }, 1.25, 0, i2));
  return un(u2, l2), { head: o2, col: s2, cell: c2, title: u2, tw: l2 };
}
var _a = class extends wn {
  add(e3) {
    let t2 = D.narrow && !D.short;
    return e3 instanceof K && (e3.variant === `primary` && e3.set({ variant: `gold` }), D.short ? e3.set({ size: D.ctl }) : (e3.set({ size: `lg` }), e3.label.style({ px: e3.root.fs(ua()) }), e3.lay.minW = Math.max(e3.lay.minW ?? 0, t2 ? 108 : 104))), super.add(e3);
  }
}, va = class extends xr {
  have;
  amount;
  haveL;
  constructor(e3, t2, n2) {
    super(e3, {}, { ...n2, have: void 0, size: `lg`, ink: n2.have !== void 0 && n2.have < n2.amount ? P.sub : void 0 }), this.haveL = t2, this.have = n2.have, this.amount = n2.amount, this.sync();
  }
  set(e3) {
    `have` in e3 && (this.have = e3.have), e3.amount !== void 0 && (this.amount = e3.amount);
    let t2 = this.have !== void 0 && this.have < this.amount;
    super.set({ ...e3, have: void 0, ink: t2 ? P.sub : void 0 }), this.sync();
  }
  sync() {
    let e3 = this.have !== void 0 && this.have < this.amount;
    this.haveL.shown = e3, e3 && (this.haveL.text = `${T(this.have)} /`);
  }
};
function ya(e3, t2, n2, r2, i2, a2 = false) {
  let o2 = D.short, s2 = o2 && !a2;
  e3.parent instanceof F && (e3.parent.cloudIf = () => D.narrow && !D.short);
  let c2 = e3.add(new R(t2, { dir: s2 ? `row` : `col`, align: s2 ? `center` : `stretch`, gap: s2 ? 8 : 4, grow: 1 })), l2 = null;
  if (n2) {
    let e4 = c2.add(new R(t2, { dir: `row`, align: `center`, gap: 6, pad: [2, 0], ...s2 ? { grow: 1, shrink: 1, w: 0 } : {} }));
    e4.add(new I(t2, { shrink: 0 }, { px: t2.fs(ua()), weight: 700, color: P.sub }, w(`ui.kit.total`))), e4.add(new R(t2, { grow: 1 }));
    let r3 = e4.add(new U(t2, { shrink: 0 }, { px: t2.fs(`xl`), weight: 700, color: P.down }, 1));
    l2 = e4.add(new va(t2, r3, n2));
  } else s2 && c2.add(new R(t2, { grow: 1 }));
  let u2 = c2.add(new _a(t2, { ...n2 || o2 ? {} : { grow: 1 } }, { gap: 10, rowGap: 8, justify: D.narrow && !o2 ? `center` : `end`, size: `shrink` }));
  return r2 && u2.add(new K(t2, {}, { size: D.ctl, variant: `line`, text: w(`ui.kit.cancel`), ...i2 && { icon: i2 } }, r2)), { acts: u2, sum: l2 };
}
function ba(e3, t2) {
  let n2 = (e4) => () => {
    xt(), e4();
  }, r2 = new Set((t2.go ?? []).map((e4) => e4.icon)), i2 = t2.item && gn(t2.item) ? t2.item : ``, a2 = i2 ? [{ icon: `treasure-pavilion`, title: `${w(`ui.kit.quickBuy`)} · ${w(`ui.win.treasure`)}`, run: (n3) => Da(e3.scene, G(n3), i2, t2.short) }] : [], o2 = (e4) => !i2 || e4 !== `treasure-pavilion`;
  for (let e4 of t2.go ?? []) o2(e4.icon) && a2.push({ icon: e4.icon, title: e4.label, run: n2(e4.run) });
  for (let e4 of t2.src) {
    if (!o2(e4.icon)) continue;
    let t3 = r2.has(e4.icon) ? void 0 : e4.run;
    a2.push({ icon: e4.icon, title: e4.text, run: t3 ? n2(t3) : void 0 });
  }
  return a2;
}
function xa(e3, t2, n2 = [], r2) {
  let i2 = new R(e3, { dir: `col`, align: `stretch`, gap: 6 }), a2 = (r2 ?? dn(e3.scene, 300) - 28) - 26 - 12 - 12 - 24;
  for (let r3 of ba(e3, t2)) {
    if (n2.includes(r3.title)) continue;
    let t3 = i2.add(new F(e3, { dir: `row`, align: `center`, gap: 10, pad: r3.run ? [7, 12] : [2, 4], minH: r3.run ? Ft(e3, 44, 40) : 0 }, r3.run ? `way` : ``, r3.run ? qe(L.md, Ke) : null));
    r3.icon && t3.add(new V(e3, 26, r3.icon));
    let o2 = r3.run ? mr(r3.title) : r3.title;
    if (t3.add(new U(e3, { grow: 1, shrink: 1 }, { px: e3.fs(ua()), weight: r3.run ? 700 : 500, color: r3.run ? P.link : P.body }, 1.3, 0, o2)).setWrap(a2), r3.run) {
      let n3 = r3.run;
      t3.add(new rn(e3, { w: 12, h: 12, shrink: 0 }, fn(e3.scene, z(N.sky700, 70, N.navy800), e3.k))), t3.onTap(() => n3(t3), o2 === r3.title ? void 0 : () => yt(e3.scene, G(t3), o2, r3.title));
    }
  }
  return i2;
}
function Sa(e3, t2, n2 = 2, r2 = {}, i2) {
  let a2 = new R(e3, { dir: `row`, align: `center`, gap: 4, ...r2 });
  for (let r3 of ba(e3, t2).filter((e4) => e4.run).slice(0, n2)) {
    let t3 = mr(r3.title), n3 = r3.run;
    if (i2) {
      let o3 = a2.add(new K(e3, { shrink: 0 }, { variant: `line`, text: t3, tip: t3 === r3.title ? void 0 : r3.title, ...i2 }, () => n3(o3)));
      continue;
    }
    let o2 = a2.add(new an(e3, { shrink: 0 }, { text: t3, icon: r3.icon, size: `sm` }, () => n3(o2)));
    t3 !== r3.title && o2.onTap(() => n3(o2), () => yt(e3.scene, G(o2), t3, r3.title));
  }
  return a2;
}
function Ca(e3, t2, n2) {
  let r2 = e3.scene, i2 = G(e3);
  It(r2, i2, { width: 300, title: t2, icon: `compass`, place: `side`, over: St(r2, i2) }, (e4, t3, r3, i3) => {
    e4.lay.gap = 8, e4.add(xa(r3, n2, [], i3));
  });
}
var wa = (e3) => e3.charAt(0).toLocaleLowerCase() + e3.slice(1);
function Ta(e3, t2, n2) {
  let r2 = n2.price === void 0 || n2.onlack ? void 0 : n2.cur ?? (n2.glyph || n2.label ? void 0 : `linhThach`);
  r2 === `linhThach` ? n2.lackSrc || (n2 = { ...n2, lackSrc: yn() }) : r2 === `ltThuong` ? n2.lackSrc || (n2 = { ...n2, lackSrc: xn() }) : r2 && (n2 = { ...n2, lackLabel: n2.lackLabel ?? w(r2 === `khoa` ? `ui.win.welfare` : `ui.liveops.topup`), onlack: () => {
    xt(), pe(r2 === `khoa` ? `welfare` : `topup`, true);
  } });
  let a2 = (n2.cur === `ngoc` || n2.cur === `khoa` || n2.cur === `phieu`) && n2.price !== void 0 && !_e.walletLoaded;
  a2 && (n2 = { ...n2, blocked: true, why: w(`ui.kit.loading`) });
  let o2 = Math.max(1, n2.qty ?? 1), s2 = n2.max ?? 1, c2 = n2.r2 ? n2.r2.zoom ?? Kt() : 1, l2 = n2.icon ?? i[n2.inst?.id ?? n2.item ?? ``]?.icon ?? `check-mark`;
  return It(e3, t2, { title: n2.title, icon: l2, width: n2.width ?? 300, place: `side`, over: St(e3, t2), zoom: c2, cloud: !n2.r2 && void 0, pad: [12, 14, 6, 14] }, (e4, t3, r3, i2) => {
    e4.lay.gap = 8;
    let c3 = n2.r2 && !D.short ? n2.r2 : void 0, { col: l3, cell: u2, tw: d2 } = ha(e4, r3, i2, { item: n2.inst ?? (n2.item ? { uid: `confirm-${n2.item}`, id: n2.item, qty: o2 } : void 0), ...c3 && { size: $(c3.head ?? (D.narrow ? 60 : 72)) } });
    if (c3?.sub && c3.subLite) {
      let [e5, t4] = c3.sub(), n3 = r3.fs(D.narrow ? `xs` : `sm`);
      gt(l3.add(new I(r3, {}, { px: n3, weight: 500, color: t4 }, e5)), n3, d2, 0.8);
    } else if (c3?.sub) {
      let [e5, t4] = c3.sub();
      l3.add(new U(r3, {}, { px: r3.fs(D.narrow ? `md` : `lg`), weight: 800, color: t4 }, 1.25, 2, e5)).setWrap(d2);
    }
    if (c3?.qtyHead && u2?.parent) {
      let e5 = u2.parent, t4 = e5.add(new F(r3, { w: 1.5, h: $(D.narrow ? 46 : 58), shrink: 0 }, `ask-vsep`, { r: 1, fill: `#dcdee5` }));
      e5.kids.splice(e5.kids.indexOf(t4), 1), e5.kids.splice(e5.kids.indexOf(u2) + 1, 0, t4);
    }
    let f2 = (n2.wide ? e4 : l3).add(new R(r3, { dir: `col`, align: `stretch`, gap: 4 })), p2 = () => n2.price !== void 0 && n2.have !== void 0 && Math.floor(n2.have / Math.max(1, n2.price)) === s2 ? w(`ui.kit.maxMoney`, { n: s2 }) : w(`ui.kit.maxCap`, { n: s2 });
    (s2 > 1 || n2.stepper) && (c3?.qtyHead ? l3.add(new R(r3, { dir: `row`, align: `center` })).add(new Tn(r3, {}, { value: o2, min: 1, max: s2, showMax: true, maxWhy: p2 }, (e5) => {
      o2 = e5, n2.onqty?.(e5), k2();
    })) : e4.add(new oa(r3, i2, { value: o2, max: s2, maxWhy: p2, bare: n2.bareQty }, (e5) => {
      o2 = e5, n2.onqty?.(e5), k2();
    })));
    let m2 = n2.below ? e4.add(new R(r3, { dir: `col`, align: `stretch`, gap: 4 })) : null, h2 = e4.add(new R(r3, { dir: `col`, align: `stretch`, gap: 3 })), { acts: g2, sum: _2 } = ya(t3, r3, n2.price !== void 0 && !c3?.okPrice && !c3?.okInline ? { amount: n2.price, cur: n2.cur, glyph: n2.glyph, label: n2.label, have: n2.have } : void 0, c3?.cancel === false ? null : () => Et(r3), n2.icons ? `ui/ic-cancel` : void 0, n2.stackTotal), v2 = null, y2 = g2.add(new K(r3, {}, { size: D.ctl, variant: n2.danger ? `danger` : `gold`, text: n2.confirmLabel ?? w(`ui.kit.confirm`) }, () => {
      v2?.run ? v2.run(y2) : O2() && n2.onlack && !n2.blocked ? n2.onlack() : n2.onconfirm(o2);
    })), b2 = null, x2 = null, S2 = 0;
    if (c3 && (c3.okPrice || c3.okInline || c3.parts || c3.cancel === false)) {
      g2.lay.grow = 1, g2.lay.justify = `center`;
      let e5 = $(c3.okPrice || c3.parts ? D.narrow ? 46 : 54 : D.narrow ? 36 : 44);
      if (S2 = c3.cancel === false ? Math.round(i2 * (c3.okW ?? 1)) : Math.round(i2 * (c3.okW ?? 0.6)), y2.set({ dims: { h: e5, minW: S2 } }), c3.parts) {
        let t4 = c3.cancel === false ? i2 : Math.round(i2 * 0.6), n3 = y2.add(new R(r3, { abs: { x: 0, y: e5 * 0.5 }, w: t4, dir: `row`, align: `center`, justify: `center`, gap: 4 }));
        c3.parts().forEach(([e6, t5, i3], a3) => {
          a3 && n3.add(new I(r3, {}, { px: r3.fs(`md`), weight: 800, color: N.navy900 }, `·`)), n3.add(new X(r3, e6, Math.round($(D.narrow ? 14 : 18)))), n3.add(new I(r3, {}, { px: r3.fs(D.narrow ? `sm` : `md`), weight: 800, color: i3 ? N.danger : N.navy900 }, Pn(t5)));
        }), y2.label.lay.dy = -e5 * 0.2;
      }
      if (c3.okInline && n2.price !== void 0) {
        let e6 = n2.glyph ?? q[n2.cur ?? `linhThach`] ?? `gems`, t4 = $(D.narrow ? 36 : 44);
        y2.set({ text: ` `, dims: { h: t4, minW: S2 } }), b2 = y2.add(new R(r3, { abs: { x: 0, y: 0 }, w: S2, h: t4, dir: `row`, align: `center`, justify: `center`, gap: 6 })), b2.add(new I(r3, {}, { px: r3.fs(`lg`), weight: 900, color: N.navy900 }, n2.confirmLabel ?? w(`ui.kit.confirm`))), b2.add(new X(r3, e6, Math.round($(D.narrow ? 18 : 22)))), x2 = b2.add(new I(r3, {}, { px: r3.fs(`lg`), weight: 900, color: N.navy900 }, ``));
      } else if (c3.okPrice && n2.price !== void 0) {
        let t4 = n2.glyph ?? q[n2.cur ?? `linhThach`] ?? `gems`;
        b2 = y2.add(new R(r3, { abs: { x: 0, y: e5 * 0.52 }, w: S2, dir: `row`, align: `center`, justify: `center`, gap: 4 })), b2.add(new X(r3, t4, Math.round($(D.narrow ? 16 : 20)))), x2 = b2.add(new I(r3, {}, { px: r3.fs(D.narrow ? `md` : `lg`), weight: 800, color: N.navy900 }, ``)), y2.label.lay.dy = -e5 * 0.2;
      }
    }
    let C2 = n2.label ?? (n2.cur === `ltThuong` ? wa(Ln(`ltThuong`)) : Ln(n2.cur ?? `linhThach`)), E2 = () => n2.price === void 0 ? void 0 : n2.price * o2, O2 = () => {
      let e5 = E2();
      return e5 !== void 0 && n2.have !== void 0 && n2.have < e5;
    }, ee2 = ``, k2 = () => {
      f2.clear(), n2.body?.(f2, r3, o2, n2.wide ? i2 : d2), f2.shown = f2.kids.length > 0, m2 && (m2.clear(), n2.below(m2, r3, o2, i2), m2.shown = m2.kids.length > 0), n2.item && !n2.inst && u2 && (u2.item = { uid: `confirm-${n2.item}`, id: n2.item, qty: o2 });
      let e5 = E2(), t4 = O2();
      _2?.set({ amount: e5 ?? 0 });
      let s3 = t4 ? w(`ui.why.need`, { item: C2, n: T(e5), have: T(n2.have) }) : ``, l4 = t4 && !!n2.onlack && !n2.blocked, p3 = (t4 || !!n2.blocked) && !a2 && !!n2.lackSrc, g3 = p3 ? ba(r3, n2.lackSrc) : [];
      if (v2 = p3 && !l4 ? g3.find((e6) => e6.run) ?? null : null, b2 && x2 && c3?.okInline) b2.shown = !v2 && !l4, x2.text = T(e5 ?? 0), x2.style({ color: t4 || n2.blocked ? N.danger : N.navy900 });
      else if (b2 && x2) {
        b2.shown = !v2 && !l4, x2.text = T(e5 ?? 0), x2.style({ color: t4 ? N.danger : N.navy900 });
        let n3 = $(D.narrow ? 46 : 54);
        y2.set({ dims: { minW: S2, h: b2.shown ? n3 : $(D.narrow ? 35 : 44) } }), y2.label.lay.dy = b2.shown ? -n3 * 0.2 : 0;
      }
      c3?.icon && !v2 && y2.set({ icon: c3.icon }), y2.set({ ...n2.icons && { icon: v2?.icon ?? `` }, text: v2 ? v2.title : l4 ? n2.lackLabel ?? w(`ui.kit.confirm`) : c3?.okInline && b2?.shown ? ` ` : c3?.okText ? c3.okText(o2) : n2.confirmLabel ?? w(`ui.kit.confirm`), variant: v2 || l4 ? `gold` : n2.danger ? `danger` : `gold`, disabled: !v2 && !l4 && (t4 || !!n2.blocked || o2 < 1), reason: n2.blocked && n2.why ? n2.why : s3 });
      let k3 = [v2?.title ?? ``, l4 ? n2.lackLabel ?? `` : ``].filter(Boolean), A2 = g3.filter((e6) => !k3.includes(e6.title)), te2 = `${l4}|${t4 || !!n2.blocked}|${s3}|${k3.join(`|`)}|${A2.length}`;
      if (te2 !== ee2) {
        if (ee2 = te2, h2.clear(), t4 && s3 && !n2.blocked && h2.add(aa(r3, i2, s3, P.down, { px: r3.fs(ua()), weight: 700 })), p3) {
          let e6 = n2.blocked && n2.why ? n2.why : ``;
          e6 ? h2.add(aa(r3, i2, e6, P.title, { px: r3.fs(ua()), weight: 700 })) : A2.length && (c3 ? Si(h2, w(`ui.kit.goFind`)) : h2.add(da(r3, w(`ui.kit.goFind`)))), ye(n2.lackSrc.item, () => Et(r3)), A2.length && h2.add(xa(r3, n2.lackSrc, k3, i2));
        }
        h2.shown = h2.kids.length > 0;
      }
    };
    k2();
  });
}
gr({ lt: Oa, item: Ea });
function Ea(e3, t2, n2, r2 = 0) {
  if (gn(n2)) {
    Da(e3, G(t2), n2, r2);
    return;
  }
  kn(n2, () => En(e3, t2, { item: { uid: `find-${n2}`, id: n2, qty: 1 }, actions: Dn(n2) }));
}
var Da = (e3, t2, n2, r2 = 0) => void S(() => import("../shared/shopAsk.kd.js").then((i2) => i2.quickBuy(e3, t2, n2, r2)), []);
function Oa(e3, t2, n2, r2) {
  It(e3, t2, { width: 300, title: w(`ui.money.linhThach`), icon: `gems`, place: `side`, over: St(e3, t2) }, (e4, t3, i2, a2) => {
    e4.lay.gap = 8, e4.add(aa(i2, a2, w(`ui.why.need`, { item: w(`ui.money.linhThach`), n: T(r2), have: T(n2) }), P.down, { weight: 700 })), e4.add(xa(i2, yn(), [], a2));
  });
}
function ka(e3, t2) {
  return new I(e3, { shrink: 0 }, { px: e3.fs(`sm`), weight: 600, color: P.sub }, t2);
}
var Aa = (e3) => {
  let t2 = z(e3, 60, N.navy900);
  return (e4, n2, r2, i2) => {
    e4.fillStyle = t2, e4.fillRect(0, r2 - 2 * i2, n2, 2 * i2);
  };
};
function ja(e3, t2) {
  return new Yi(e3, { abs: { x: 0, y: 0 } }, { url: t2.url, r: L.lg, flat: `bottom`, key: t2.key, under: t2.under, over: Aa(t2.color) });
}
function Ma(e3, t2, n2, r2, i2) {
  let a2 = i2.split ? n2.indexOf(` · `) : -1, o2 = r2 === `ware`;
  return { kd: a2 > 0 || i2.hold ? t2.add(new U(e3, {}, { px: e3.fs(`xs`), weight: 500, color: P.sub, align: `center` }, 1.2, 1, a2 > 0 ? n2.slice(0, a2) : ` `)) : null, nm: t2.add(new R(e3, o2 ? { dir: `col`, align: `center`, minH: (a2 > 0 ? 1.2 : 2.4) * e3.fs(`sm`) / e3.k } : { dir: `col`, align: `center`, justify: `center`, grow: 1, minH: 2.4 * e3.fs(`sm`) / e3.k })).add(new U(e3, {}, { px: e3.fs(`sm`), weight: 700, color: P.title, align: `center` }, 1.2, o2 ? 2 : 3, a2 > 0 ? n2.slice(a2 + 3) : n2)) };
}
var Na = (e3) => D.narrow && !D.short ? Math.round($(52, e3)) : 66, Pa = { r: L.lg, fill: [[0, `#f6fbff`], [1, `#dcecfc`]], drop: [[1, 0, B(0.12)], [2, 6, B(0.08)]] }, Fa = { r: L.lg, fill: [[0, `#f3f4f7`], [1, `#e1e4ea`]], drop: [[1, 0, B(0.1)]] }, Ia = { r: L.md, fill: [[0, `#ffffff`], [1, `#e3f0fd`]], border: [2, N.sky400], drop: [[1, 0, B(0.12)]] }, La = { r: L.pill, fill: [[0, `#fff7d6`], [1, `#f7dd8a`]], drop: [[1, 0, B(0.14)]] }, Ra = { r: L.pill, fill: [[0, `#f1f2f5`], [1, `#dfe2e8`]], drop: [[1, 0, B(0.1)]] }, za = (e3) => Math.round(Math.min(104, Math.max(72, e3 * 0.46))), Ba = class extends R {
  priceBox;
  nm;
  kd = null;
  splitName;
  pic;
  art;
  ph = 72;
  aw = -1;
  mau;
  cell = null;
  cnt = null;
  gc;
  mk;
  row;
  constructor(e3, t2, n2, s2) {
    super(e3, n2.mau && n2.row ? { dir: `row`, align: `center`, gap: 10, pad: [5, 10, 5, 6], ...t2 } : { dir: `col`, align: `stretch`, ...t2 }), this.mau = !!n2.mau, this.row = !!(n2.mau && n2.row), this.gc = n2.cell ?? Na(e3);
    let l2 = n2.cos ? r[n2.cos] : void 0, d2 = i[n2.id], p2 = l2 ? `${w(`ui.cos.tab.${l2.slot}`)} · ${ge.cos(l2.id)}` : ge.item(n2.id);
    this.add(new F(e3, { abs: { x: 0, y: 0 } }, n2.mau ? n2.held ? `good-face-mau-off` : n2.face?.[0] ?? `good-face-mau` : `good-face`, n2.mau ? n2.held ? Fa : n2.face?.[1] ?? Pa : { r: L.lg, fill: `#ffffff`, drop: [[2, 0, B(0.22)], [2, 8, B(0.1)]] }));
    let m2 = o(n2.id), h2 = f(n2.id), g2 = m2 && u[m2] ? { src: `prop/${u[m2].art}`, wide: false } : h2 ? { src: `art/gv-theme-${h2}`, wide: true } : null, _2 = l2 ? l2.tier : d2 ? d2.kind === `gear` && d2.fixedRarity !== void 0 ? d2.fixedRarity : Nn[d2.kind] ?? 0 : 0, y2 = this.pic = this.add(new R(e3, { h: 72, dir: `row`, align: `center`, justify: `center`, pad: n2.mau ? [8, 0, 0, 0] : [0, 0, 6, 0], ...this.row && { w: this.gc, shrink: 0, pad: [4, 0, 0, 0] } }));
    n2.mau ? n2.bare || (this.cell = y2.add(new F(e3, { abs: { x: 0, y: 8 }, w: this.gc, h: this.gc }, `good-cell-mau`, Ia))) : y2.add(ja(e3, { url: qi(_2), key: `good-${_2}`, color: c[_2]?.color ?? N.sky400 })), this.art = y2.add(new R(e3, { dir: `row`, align: `center`, justify: `center` }));
    let b2 = g2 ? void 0 : l2 ?? r[a(n2.id) ?? ``];
    if (this.mk = (t3, n3) => g2 ? new Ha(e3, g2.wide ? { w: n3 - 12, h: t3 - 6 } : { w: t3 - 10, h: t3 - 10 }, v(g2.src), g2.wide) : Va(e3, b2, t3, n3) ?? new X(e3, d2?.icon ?? `present`, Math.round(48 * (t3 + 6) / 72)), n2.count && n2.count > 1) {
      let t3 = this.cnt = y2.add(new I(e3, { abs: { r: 6, b: 4 } }, { px: e3.fs(n2.mau ? `sm` : `xs`), weight: 900, color: `#ffffff`, halo: N.navy900, stroke: 3, shadowY: 0 }, `×${n2.count}`));
      t3.lay.abs = { r: 6, b: 4 };
    }
    y2.onTap(() => s2(this), d2 ? () => En(this.scene, y2, { item: { uid: `shop-${n2.id}`, id: n2.id, qty: 1 }, compare: true }, { shop: true }) : void 0);
    let x2 = this.add(new R(e3, this.row ? { dir: `col`, align: `start`, gap: 2, grow: 1, shrink: 1, w: 0 } : { dir: `col`, align: `center`, gap: 4, pad: [4, 4, 0, 4], grow: 1 }));
    this.splitName = !n2.id.startsWith(`gem_`);
    let S2 = Ma(e3, x2, p2, `good`, { split: this.splitName, hold: !n2.mau && n2.kindRow });
    if (this.kd = S2.kd, this.nm = S2.nm, n2.mau) {
      let t3 = D.narrow && !D.short, r2 = { weight: 800, px: n2.px?.[0] ?? (t3 ? fi(e3, 13) : e3.fs(`md`)), color: P.title, ...this.row && { align: `left` } };
      S2.nm.style(r2), S2.kd?.style(r2);
      let i2 = S2.nm.parent;
      i2.lay.minH = void 0, this.row && (i2.lay.align = `start`), n2.sub && x2.add(new U(e3, {}, { px: n2.px?.[1] ?? (t3 ? fi(e3, 10.5) : e3.fs(`xs`)), weight: 600, color: P.sub, align: this.row ? `left` : `center` }, 1.2, 1, n2.sub)), x2.lay.pad = this.row ? [0, 0, 0, 0] : [2, 6, 10, 6];
    }
    this.priceBox = (this.row ? this : x2).add(n2.mau ? new F(e3, { dir: `col`, align: `center`, justify: `center`, minH: 34, gap: 1, pad: [3, 10], ...this.row && { shrink: 0 } }, n2.held ? `good-price-mau-off` : `good-price-mau`, n2.held ? Ra : La) : new F(e3, { dir: `col`, align: `center`, justify: `center`, minH: 28, gap: 1, pad: [2, 0] }, `good-price`, { r: L.lg, flat: `top`, fill: N.gold100 })), n2.price(this.priceBox), x2.onTap(() => s2(this)), n2.held ? this.c.setAlpha(0.55) : n2.lack && this.c.setAlpha(0.82);
  }
  refreshName(e3) {
    let t2 = this.splitName ? e3.indexOf(` · `) : -1;
    this.kd && (this.kd.text = t2 > 0 ? e3.slice(0, t2) : ` `), this.nm.text = this.kd && t2 > 0 ? e3.slice(t2 + 3) : e3;
  }
  intrinsic() {
    let e3 = this.lay.w ?? 140;
    e3 !== this.aw && (this.aw = e3, this.ph = this.pic.lay.h = this.mau ? this.gc + 10 : za(e3), this.art.clear(), this.art.add(this.mau ? this.mk(this.gc + 4, this.gc) : this.mk(this.ph - 6, e3)));
    let t2 = this.row ? Math.round(Math.max(96, e3 * 0.32)) : 0, n2 = this.row ? e3 - this.gc - t2 - 36 : e3 - 8;
    un(this.nm, n2), this.kd?.setWrap(n2), this.priceBox.lay.w = this.row ? t2 : this.mau ? Math.round(e3 * 0.82) : e3;
    let r2 = this.priceBox.lay.w - 4;
    if (!this.mau && !this.row) for (let e4 of this.priceBox.kids) {
      if (!e4.shown || e4.lay.abs) continue;
      e4.measure();
      let t3 = e4 instanceof I ? e4 : e4.kids.find((e5) => e5 instanceof I && e5.shown);
      e4.mw > r2 + 0.5 && t3 && /\s/.test(t3.text.trim()) && t3.style({ wrap: Math.max(24, t3.mw - (e4.mw - r2)), align: `center` });
    }
    return super.intrinsic();
  }
  arrange(e3, t2, n2, r2) {
    let i2 = this.kids[0];
    if (i2.lay.w = n2, i2.lay.h = r2, i2.measure(), this.cell) {
      let e4 = this.gc;
      this.cell.lay.abs = { x: this.row ? 0 : (n2 - e4) / 2, y: this.row ? 4 : 8 }, this.cell.measure(), this.cnt && (this.cnt.lay.abs = { r: this.row ? -4 : (n2 - e4) / 2 - 4, b: -2 });
    } else this.pic.kids[0].lay.w = n2, this.pic.kids[0].lay.h = this.ph, this.pic.kids[0].measure(), this.mau && this.cnt && (this.cnt.lay.abs = { r: (n2 - this.gc) / 2 - 4, b: -2 });
    super.arrange(e3, t2, n2, r2);
  }
};
function Va(e3, t2, n2, r2) {
  if (!t2) return null;
  if (t2.slot === `frame`) {
    if (!y(`frame/${t2.id}`)) return null;
    let r3 = Math.round(n2 * 34 / 66), i2 = new R(e3, { w: r3, h: r3 });
    return i2.add(new Nt(e3, { abs: { x: 0, y: 0 } }, { name: O.name, sect: O.sect, gender: O.appearance?.gender, realm: O.realm ?? 0, size: r3, noFrame: true })), i2.add(new Je(e3, { abs: { x: -0.45 * r3, y: -0.45 * r3 }, w: r3 * 1.9, h: r3 * 1.9 }).src(`kd-modern:ui:frame/${t2.id}`, v(`frame/${t2.id}`))), i2;
  }
  return t2.slot === `bg` ? y(`bg/${t2.id}`) ? new Ha(e3, { w: r2 - 12, h: n2 - 6 }, g(`bg/${t2.id}`), true) : null : t2.slot === `back` || t2.slot === `spirit` ? y(`${t2.slot}/${t2.id}`) ? new Ha(e3, { w: n2 - 8, h: n2 - 8 }, v(`${t2.slot}/${t2.id}`), false) : null : y(`char/fit-${t2.artOf ?? t2.id}-${O.appearance?.gender ?? `nam`}`) ? new lr(e3, {}, { sect: O.sect, gender: O.appearance?.gender, realm: O.realm ?? 0, layer: O.layer ?? 1, outfit: t2.id }, Math.round(n2 * 54 / 66), 0, void 0, void 0, true) : null;
}
var Ha = class extends W {
  im = null;
  constructor(e3, t2, n2, r2) {
    super(e3, t2, (e4, t3, n3, i2) => {
      let a2 = this.im;
      if (!a2) return;
      let o2 = r2 ? Math.max(n3 / a2.width, i2 / a2.height) : Math.min(n3 / a2.width, i2 / a2.height), s2 = a2.width * o2, c2 = a2.height * o2;
      r2 && (e4.beginPath(), e4.roundRect(0, 0, n3, i2, L.sm * t3), e4.clip()), e4.drawImage(a2, (n3 - s2) / 2, (i2 - c2) / 2, s2, c2);
    }), oe(n2, (e4) => {
      this.c.active && (this.im = e4, this.update(n2));
    });
  }
};
function Ua(e3, t2, n2, r2 = 0.04) {
  e3.save(), e3.globalCompositeOperation = `destination-in`;
  let i2 = e3.createLinearGradient(0, 0, 0, n2);
  i2.addColorStop(0, `#000`), i2.addColorStop(1 - r2, `#000`), i2.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = i2, e3.fillRect(0, 0, t2, n2), e3.restore();
}
function Wa(e3, t2, n2) {
  Ka(e3, t2, n2, [true, true, true]);
}
var Ga = (e3) => (e3.root.innerR ?? 0) * e3.k;
function Ka(e3, t2, n2, r2, i2 = 0) {
  e3.save(), e3.globalCompositeOperation = `destination-in`;
  let a2 = e3.createLinearGradient(0, 0, t2, 0);
  a2.addColorStop(0, r2[0] ? `rgba(0,0,0,0)` : `#000`), a2.addColorStop(0.09, `#000`), a2.addColorStop(0.91, `#000`), a2.addColorStop(1, r2[2] ? `rgba(0,0,0,0)` : `#000`), e3.fillStyle = a2, e3.fillRect(0, 0, t2, n2);
  let o2 = e3.createLinearGradient(0, 0, 0, n2);
  if (o2.addColorStop(0, r2[1] ? `rgba(0,0,0,0)` : `#000`), o2.addColorStop(0.06, `#000`), o2.addColorStop(0.96, `#000`), o2.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = o2, e3.fillRect(0, 0, t2, n2), i2 > 0) {
    e3.globalCompositeOperation = `destination-out`, e3.fillStyle = `#000`;
    let n3 = (t3, n4) => {
      e3.beginPath(), e3.moveTo(t3, 0), e3.lineTo(t3 + n4 * i2, 0), e3.arc(t3 + n4 * i2, i2, i2, -Math.PI / 2, n4 > 0 ? Math.PI : 0, n4 > 0), e3.closePath(), e3.fill();
    };
    !r2[0] && !r2[1] && n3(0, 1), !r2[2] && !r2[1] && n3(t2, -1);
  }
  e3.restore();
}
var qa = class extends R {
  content;
  bg = null;
  im = null;
  out = [0, 0, 0];
  baseH;
  fill;
  constructor(e3, t2, n2) {
    let r2 = !!n2.url;
    super(e3, { dir: `col`, justify: `end`, align: n2.align ?? `start`, ...r2 ? { minH: n2.minH, pad: n2.pad } : {}, ...t2 }), this.baseH = n2.minH, r2 && (this.bg = this.add(new W(e3, { abs: { x: 0, y: 0 } }, (e4, t3, r3, i2) => {
      let a2 = this.im;
      if (a2) {
        if (n2.crisp !== void 0) {
          e4.save(), e4.beginPath(), e4.roundRect(0, 0, r3, i2, n2.crisp * t3), e4.clip(), ce(e4, a2, r3, i2, n2.focus), e4.restore();
          return;
        }
        ce(e4, a2, r3, i2, n2.focus), Ka(e4, r3, i2, [!this.out[0], !this.out[1], !this.out[2]], Ga(this));
      }
    })), oe(n2.url, (e4) => {
      this.c.active && (this.im = e4, this.bg?.update(`1`));
    })), this.content = this.add(new R(e3, { dir: `col`, align: `stretch` }));
  }
  measure() {
    this.bg && (this.lay.minH = this.fill ? Math.max(this.baseH, Math.floor(this.fill())) : this.baseH), super.measure();
  }
  arrange(e3, t2, n2, r2) {
    if (this.bg) {
      let [i2, a2, o2] = this.out = eo(this, e3, t2, n2);
      this.bg.lay.abs = { x: -i2, y: -a2 }, this.bg.lay.w = n2 + i2 + o2, this.bg.lay.h = r2 + a2, this.bg.measure(), this.im && this.bg.update(`1|${i2}|${a2}|${o2}`);
    }
    super.arrange(e3, t2, n2, r2);
  }
};
function Ja() {
  let e3 = getComputedStyle(document.documentElement), t2 = (t3) => parseFloat(e3.getPropertyValue(t3)) || 0;
  return { t: t2(`--safe-top`), b: t2(`--safe-bottom`), l: t2(`--safe-left`), r: t2(`--safe-right`) };
}
var Ya = class {
  k = Ze() * ae();
  tz = ae();
  shell;
  framed = true;
  scene;
  top;
  body;
  nav;
  bad = true;
  pos = null;
  moved = false;
  py = null;
  locked = false;
  tabH = 0;
  tabFor = ``;
  overHud = false;
  maxH = 0;
  hugs = false;
  f = 1;
  lift = 0;
  deferBodyPaint = false;
  onFail = () => {
  };
  fitShell = () => {
  };
  innerR = 0;
  insetX = 0;
  o;
  constructor(e3, t2) {
    this.scene = e3, this.o = t2;
  }
  fs(e3) {
    return We(e3, this.tz);
  }
  onPointerDown() {
    me(this.o.id), this.locked = true, Wn();
  }
  dirty() {
    this.bad = true;
  }
  layout() {
    if (!this.bad) return;
    let e3 = this.locked && this.pos ? { ...this.pos } : null;
    try {
      for (let t2 = 0; this.bad && t2 < 8; t2++) e3 && (this.pos = { ...e3 }), this.bad = false, this.place();
    } catch (e4) {
      this.onFail(e4);
    }
    this.deferBodyPaint = false, this.bad ? ++this.stuck === 30 && console.error(`[ui-bố cục] cửa sổ ${this.o.id} không lắng sau 8 lượt xếp, 30 khung liền`) : this.stuck = 0;
  }
  stuck = 0;
  frameW() {
    let e3 = this.k, t2 = this.scene.scale.width / e3, n2 = ne() * this.tz, r2 = Ja(), i2 = this.o.width ?? 420;
    return D.short ? Math.min(Math.max(i2, t2 * 0.84), t2 - 2 * (16 + Math.max(r2.l, r2.r) / n2)) : D.narrow ? D.short ? t2 - 16 / n2 : (t2 - 16 / n2) * (this.o.phoneK ?? 1) : Math.min(nt(i2), t2 - (D.dev === `tablet` ? 2 * (24 + Math.max(r2.l, r2.r)) / n2 : 16));
  }
  hasTabs(e3) {
    return e3.tablist || e3.kids.some((e4) => this.hasTabs(e4)) || e3 instanceof Mt && this.hasTabs(e3.content);
  }
  place() {
    let e3 = this.k, t2 = this.scene.scale.width / e3, n2 = this.scene.scale.height / e3, r2 = ne() * this.tz, i2 = Ja(), a2 = this.top, o2 = this.o.width ?? 420, s2, c2, l2, u2, d2 = false, f2 = this.o.placement === `hud` && !D.touch && !D.narrow && !this.overHud && t2 >= Math.min(o2, t2 - 16) + ct().cornerL + ct().sideW + 40, p2 = f2 ? Math.max(76, lt() + 12) : D.touch ? 8 : 76, m2 = f2 ? 60 : 10;
    if (D.short) {
      let e4 = 16 + Math.max(i2.l, i2.r) / r2;
      s2 = Math.min(Math.max(o2, t2 * 0.84), t2 - 2 * e4), c2 = (t2 - s2) / 2, l2 = 10 + i2.t / r2, u2 = n2 - 20 - (i2.t + i2.b) / r2;
    } else if (D.narrow) s2 = (t2 - 16 / r2) * (this.o.phoneK ?? 1), c2 = (t2 - s2) / 2, l2 = i2.t / r2, u2 = Math.min(n2 - (24 + i2.t + i2.b) / r2, Math.max(n2 * Math.min(this.o.phoneH ?? 0.78, 0.78), (this.o.phoneFrame ?? 0) * ie / r2));
    else {
      s2 = this.frameW();
      let e4 = D.touch;
      ({ x: c2, y: l2 } = this.moved && this.pos ? this.pos : { x: f2 ? Math.max(this.homeX(t2, s2), ct().cornerL + ct().sideW + 24) : this.homeX(t2, s2), y: p2 }), u2 = this.o.tall ? e4 ? n2 - 18 : n2 - p2 - m2 : n2 - l2 - m2;
    }
    if (this.shell) {
      let e4 = Math.ceil(Vt(this.shell, Ht(this.shell, s2, D.narrow || D.short))) + 2 + i2.t / r2 - l2;
      e4 > 0 && (l2 += e4, u2 -= e4);
    }
    let h2 = D.dev === `tablet` && n2 > t2, g2 = this.hugs = D.dev === `phone` || h2 && !this.o.tall;
    d2 = !!this.o.tall && D.touch && !g2;
    let _2 = this.hasTabs(this.body.content) || !!this.nav && this.hasTabs(this.nav);
    D.dev === `tablet` && (u2 = Math.min(u2, this.o.maxHeight ?? (this.o.tall || h2 ? Math.max(680, n2 * 0.78) : 580)));
    let v2 = _2 && !D.touch && !D.narrow && !D.short && !this.o.hugTabs;
    _2 && !d2 && !h2 && (t2 >= n2 || !D.narrow) && (u2 = Math.min(u2, v2 ? this.o.fillDesk ? u2 : Math.max(680, n2 * 0.78) : 680)), !D.touch && !D.narrow && this.o.maxHeight && (u2 = Math.min(u2, this.o.maxHeight));
    let y2 = this.locked && !this.moved ? g2 ? this.py : v2 ? this.pos?.y : null : null;
    if (y2 != null && (u2 = Math.min(u2, n2 - (g2 ? 12 + i2.b / r2 : m2) - y2)), this.maxH = u2, this.fitShell(s2), this.body.parent) for (let e4 of this.body.parent.kids) e4 !== this.body && e4.shown && e4.measure();
    this.body.hintW = s2 - this.insetX, a2.lay.w = s2, a2.lay.h = void 0, a2.measure();
    let b2 = (e4) => e4.shown && (e4 instanceof Mt && (e4.content.mh > e4.mh + 1 || b2(e4.content)) || e4.kids.some(b2));
    if (f2 && !this.moved && (a2.mh > u2 + 1 || b2(this.body))) return this.overHud = true, this.place();
    let x2 = d2 || _2 && !g2 && !this.o.hugTabs && !v2 ? u2 : Math.min(u2, a2.mh), S2 = v2 && this.locked && !!this.pos;
    if (g2 && _2 && !this.o.shrinkTabs) {
      let e4 = `${s2}|${u2}`;
      e4 !== this.tabFor && (this.tabFor = e4, this.tabH = 0), x2 = this.tabH = Math.max(x2, this.tabH);
    }
    if (g2) {
      let e4 = i2.t / r2, t3 = n2 - i2.b / r2, a3 = e4 + Math.max(0, (t3 - e4 - x2) / 2);
      (this.py === null || !this.locked) && (this.py = a3), l2 = Math.max(e4 + 6 / r2, Math.min(this.py, t3 - 12 / r2 - x2));
    }
    D.short && !this.moved && (l2 = Math.max(l2, i2.t / r2 + (n2 - (i2.t + i2.b) / r2 - x2) / 2)), D.narrow || (!this.moved && !g2 && (l2 = S2 ? Math.max(p2, Math.min(this.pos.y, n2 - m2 - x2)) : p2 + Math.max(0, (n2 - p2 - m2 - x2) / 2)), this.o.tall && l2 + x2 > n2 - 10 && (l2 = Math.max(p2, n2 - 10 - x2)), c2 + s2 > t2 - 8 && (c2 = Math.max(8, t2 - 8 - s2)));
    D.touch && this.shell && (l2 = Math.max(l2, Math.ceil(Vt(this.shell, Ht(this.shell, s2, D.narrow || D.short))) + 2 + i2.t / r2));
    D.narrow || (this.pos = { x: c2, y: l2 }), a2.lay.h = x2, a2.mh = x2, a2.arrange(c2, l2, s2, x2), this.apply();
  }
  homeX(e3, t2) {
    let n2 = (e3 - t2) / 2;
    if (!this.o.side || D.touch) return n2;
    let r2 = this.scene.game.scene.getScenes(true).find((e4) => e4.win?.o.side && e4.win.o.side !== this.o.side && (e4.definition.open?.() ?? j.windows[e4.win.o.id]))?.win;
    if (!r2 || r2.root.moved) return n2;
    let i2 = r2.root.frameW(), a2 = t2 + i2 + 12;
    if (a2 > e3 - 28) return n2;
    let o2 = (e3 - a2) / 2, s2 = o2 + (this.o.side === `right` ? i2 + 12 : 0), c2 = o2 + (this.o.side === `left` ? t2 + 12 : 0);
    return r2.root.pos?.x !== c2 && r2.root.dirty(), s2;
  }
  shift(e3, t2) {
    this.moved = true, this.pos = { x: e3, y: t2 }, this.top.x = e3, this.top.y = t2, this.apply();
  }
  apply() {
    let e3 = this.top, t2 = this.k, n2 = 0.97 + 0.03 * this.f;
    e3.c.setScale(n2).setAlpha(this.f), e3.c.setPosition(Math.round((e3.x + e3.w * (1 - n2) / 2) * t2), Math.round((e3.y + e3.h * (1 - n2) / 2) * t2 - this.lift));
  }
};
function Xa(e3, t2, n2, r2, rowH = t2) {
  let i2 = Zt(e3, t2), a2 = Math.max(D.dev === `phone` ? 0 : -n2 / 2, (e3.panel.x1 - e3.closeX) * i2 - n2 / 2), o2 = Math.max(6, Math.round(a2));
  if (r2) {
    let dy = (e3.cut.close.cy - (e3.panel.y0 + e3.panel.paper) / 2) * i2, room = Math.max(0, (rowH - n2) / 2);
    r2.lay.dx = o2 - a2, r2.lay.dy = D.touch ? Math.max(-room, Math.min(room, dy)) : dy;
  }
  return o2;
}
var Za = (e3, t2, n2) => Math.max(0, Math.ceil((e3.cut.close.cy - (e3.panel.y0 + e3.panel.paper) / 2) * Zt(e3, t2) + (n2 - t2) / 2 + 2)), Qa = class extends R {
  im = null;
  art;
  focus;
  max;
  key = ``;
  out = [0, 0, 0];
  arrange(e3, t2, n2, r2) {
    this.out = eo(this, e3, t2, n2), super.arrange(e3, t2, n2, r2);
  }
  constructor(e3, t2, n2 = [0.5, 0.48], r2 = 170) {
    super(e3, { grow: 0 }), this.art = t2, this.focus = n2, this.max = r2;
  }
  avail() {
    let e3 = this.parent;
    if (!e3) return 400;
    let t2 = e3.lay.pad, n2 = t2 === void 0 ? 0 : typeof t2 == `number` ? t2 * 2 : t2.length === 2 ? t2[1] * 2 : t2[1] + t2[3];
    return e3.lay.w === void 0 ? e3.w ? e3.w - n2 : 400 : e3.lay.w - n2;
  }
  intrinsic() {
    return [0, Math.min(this.max, this.avail() / 6.2)];
  }
  paint() {
    super.paint();
    let [e3, t2, n2] = this.out, r2 = Math.round((this.w + e3 + n2) * this.k), i2 = Math.round((this.h + t2) * this.k);
    if (r2 < 2 || i2 < 2) return;
    let a2 = `art:${this.art}@${r2}x${i2}|${e3 > 0}${t2 > 0}${n2 > 0}`;
    if (a2 === this.key) return;
    this.key = a2;
    let o2 = () => {
      this.c.active && this.key === a2 && (this.im ??= this.scene.add.image(0, 0, a2).setOrigin(0, 0), this.c.add(this.im), this.im.setTexture(a2).setPosition(-Math.round(e3 * this.k), -Math.round(t2 * this.k)));
    };
    if (this.scene.textures.exists(a2)) return o2();
    oe(v(this.art), (s2) => {
      if (!this.c.active) return;
      if (this.scene.textures.exists(a2)) return o2();
      let c2 = this.scene.textures.createCanvas(a2, r2, i2), l2 = c2.context;
      ce(l2, s2, r2, i2, this.focus), Ka(l2, r2, i2, [!e3, !t2, !n2], Ga(this)), c2.refresh(), o2();
    });
  }
}, $a = () => D.narrow ? [8, 8, 10, 8] : [12, 14, 14, 14];
function eo(e3, t2, n2, r2) {
  let i2 = e3.root, a2 = i2.shell ? i2.body : void 0, o2 = a2?.content;
  if (!a2 || !o2) return [0, 0, 0];
  let s2 = true;
  for (let r3 = e3, i3 = r3.parent ?? kt(r3); r3 !== o2; r3 = i3, i3 = r3.parent ?? kt(r3)) {
    if (!i3) return [0, 0, 0];
    if (i3.lay.dir !== `row`) for (let e4 of i3.kids) {
      if (e4 === r3) break;
      e4.shown && !e4.lay.abs && !a2.isPin(e4) && (s2 = false);
    }
    i3 !== o2 && (t2 += i3.x, n2 += i3.y);
  }
  let c2 = o2.lay.pad, l2 = typeof c2 == `number` ? c2 : c2?.length === 4 ? c2[3] : c2?.[1] ?? 0, u2 = typeof c2 == `number` ? c2 : c2?.[1] ?? 0;
  return [Math.abs(t2 - l2) < 0.5 ? t2 : 0, s2 ? n2 : 0, Math.abs(o2.w - u2 - t2 - r2) < 0.5 ? o2.w - t2 - r2 : 0];
}
Mt.edgeOf = eo;
var to = class {
  scene;
  root;
  frame;
  nav;
  body;
  foot;
  o;
  titleL = null;
  titleStop = null;
  shell;
  headH = 38;
  headerH(closeSize = 0) {
    return D.touch ? touchUnits(this.root, 44, Ve(), Math.max(this.headH, closeSize)) : this.headH;
  }
  closeSz = `xs`;
  closeBtn;
  drop = 0;
  padTop = 0;
  stops = [];
  failed = false;
  onBack(e3) {
    this.onDispose(he(this.o.id, e3));
  }
  constructor(e3, t2) {
    this.scene = e3, this.o = t2;
    let n2 = this.root = new Ya(e3, t2), r2 = D.narrow, i2 = !!t2.bleed, a2 = Pt(t2.id, j.npc?.kind), o2 = D.narrow || D.short;
    this.shell = a2 ? Jt[a2] : void 0, this.headH = this.shell ? Ht(this.shell, n2.frameW(), o2) : !a2 && r2 && !D.short ? Bt.h : Wt(a2, o2), n2.shell = this.shell, n2.onFail = (e4) => this.crash(e4);
    D.touch && !this.shell && (this.headH = touchUnits(n2, 44, Ve(), this.headH));
    let s2 = jt(e3), [c2, l2] = this.shell ? [Be, `win-face`] : [Ut, `win-hub`];
    this.frame = n2.top = new Qn(n2, { dir: `col`, align: `stretch` }, l2, t2.cloud === false ? { ...c2, cloud: 0 } : c2, a2), s2.give(this.frame.c, s2.main), At.set(this.frame.c, (e4) => {
      n2.lift = e4, n2.apply();
    }), this.frame.c.setInteractive(new J.Geom.Rectangle(0, 0, 1, 1), J.Geom.Rectangle.Contains), this.titleBar(t2, r2);
    let u2 = (e4) => cn(e4, this.headH), [d2, f2, p2] = this.shell ? u2(this.shell) : [5, 5, 5], m2 = this.frame.add(new R(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, pad: [0, f2, p2, d2] }));
    this.shell || (n2.insetX = d2 + f2);
    let h2 = this.frame.kids[0];
    if (this.shell) {
      let t3 = s2.over(), n3 = () => {
        this.frame.c.cameraFilter = ~(s2.main.id | t3.id);
        for (let e4 of this.frame.c.list) e4.cameraFilter = e4 === h2.c ? 0 : t3.id;
        for (let e4 of h2.c.list) e4.cameraFilter = e4 === this.closeBtn?.c ? 0 : t3.id;
      };
      e3.events.on(J.Scenes.Events.PRE_RENDER, n3), this.stops.push(() => e3.events?.off(J.Scenes.Events.PRE_RENDER, n3));
    }
    n2.fitShell = (e4) => {
      if (!this.shell) return;
      this.headH = Ht(this.shell, e4, D.narrow || D.short);
      let [t3, r3, a3] = u2(this.shell);
      n2.innerR = (this.shell.innerR ?? 0) * Zt(this.shell, this.headH);
      let [o3, s3] = Rt(this.shell, this.headH), c3 = this.foot?.lay.pad, l3 = D.narrow ? 8 : 12;
      c3 && (c3[1] = Math.max(l3, s3 - r3), c3[3] = Math.max(l3, o3 - t3)), this.closeSz = D.narrow || D.short ? `sm` : qt(this.shell, this.headH), this.closeBtn?.set({ size: this.closeSz });
      let d3 = D.narrow || D.short ? Tt(n2) : pn(n2, this.closeSz);
      this.closeBtn && (D.narrow || D.short) && (this.closeBtn.lay.w = this.closeBtn.lay.h = d3);
      h2.lay.h = this.headerH(d3);
      D.touch && this.titleL && (this.titleL.lay.dy = (this.headH - h2.lay.h) / 2);
      let f3 = Xa(this.shell, this.headH, d3, this.closeBtn, h2.lay.h);
      this.drop = i2 || D.touch ? 0 : Za(this.shell, this.headH, d3), m2.lay.pad = [0, r3, a3, t3], n2.insetX = t3 + r3, this.body.pinPad = this.drop;
      let p3 = this.pad();
      this.body.content.lay.pad = [Math.max(this.padTop, this.drop), p3[1], p3[2], p3[3]], h2.lay.pad = [0, f3, 0, 12], h2.kids[0].lay.w = Math.max(0, f3 + d3 - 12), this.fitTitle();
    };
    let g2 = this.pad();
    t2.fixedNav && (this.nav = n2.nav = m2.add(new R(n2, { dir: `col`, align: `stretch`, pad: [g2[0], g2[1], 0, g2[3]] }))), this.body = n2.body = m2.add(new Mt(n2, { grow: 1, shrink: 1 }, { gutter: !i2, content: { dir: `col`, align: `stretch`, gap: i2 ? 0 : 10, pad: g2 } })), this.body.hintW = n2.frameW() - d2 - f2, this.padTop = this.pad()[0], t2.art && !D.short && !i2 && this.body.content.add(new Qa(n2, t2.art, t2.artFocus));
    let _2 = this.shell ? [r2 ? 7 : 9, r2 ? 8 : 12, r2 ? 8 : 12, r2 ? 8 : 12] : a2 ? [r2 ? 7 : 9, r2 ? 8 : 14, 14, r2 ? 8 : 14] : r2 ? [7, 8, 8, 8] : [9, 14, 10, 14];
    this.foot = m2.add(new F(n2, { dir: `row`, align: `center`, gap: 6, minH: pn(n2, D.ctl) + _2[0] + _2[2], pad: _2 }, `win-foot`, a2 ? null : { r: L.xl - 5, flat: `top`, fill: `#ffffff` })), this.frame.cloudIf = () => (!!a2 || D.short) && this.foot.shown && !oo(this.foot, this.frame, this.frame.cloudLeft()), this.shell && (this.body.barEnd = () => Math.max(0, Yt(this.shell, this.headH) - (this.foot.shown ? this.foot.h : 0))), this.foot.add(new F(n2, { abs: { x: 0, y: 0 }, h: 1 }, `win-foot-l`, { r: 0, fill: N.sky400 })).shown = !a2, this.foot.add(new F(n2, { abs: { x: 0, y: 1 }, h: 1 }, `win-foot-w`, { r: 0, fill: `#ffffff` })).shown = !a2, this.foot.shown = false;
  }
  pad() {
    let e3 = this.body?.content.lay.pad ?? (this.o.bleed ? 0 : $a());
    return typeof e3 == `number` ? [e3, e3, e3, e3] : e3.length === 2 ? [e3[0], e3[1], e3[0], e3[1]] : e3;
  }
  titleBar(e3, t2) {
    let n2 = this.root, r2 = this.scene, i2 = Pt(e3.id, j.npc?.kind), a2 = this.headH, o2 = this.shell, s2 = !o2 && !i2 && D.narrow && !D.short, c2 = o2 ? D.narrow || D.short ? `sm` : qt(o2, a2) : s2 ? `sm` : `xs`, l2 = o2 ? D.narrow || D.short ? Tt(n2) : pn(n2, c2, false) : 0;
    this.closeSz = c2;
    let u2 = o2 ? Xa(o2, a2, l2) : 6, d2 = this.frame.add(new F(n2, { dir: `row`, align: `center`, gap: 8, h: this.headerH(l2), pad: [0, u2, 0, 8] }, i2 ? `win-title` : s2 ? `win-hub-title-p` : `win-hub-title`, i2 ? null : s2 ? { ...Lt, h: a2 } : Lt));
    i2 && d2.add(new R(n2, { w: o2 ? Math.max(0, u2 + l2 - 12) : 30 })), e3.icon && !i2 && d2.add(s2 ? Gt(n2, e3.icon, Bt.icon, Bt.medal, a2) : Gt(n2, e3.icon, dt(20))), this.titleL = d2.add(new I(n2, { grow: 1, shrink: 1 }, o2 ? { px: n2.fs(D.narrow || D.short ? `xl` : `x2`), weight: 800, color: `#ffffff`, halo: N.navy950, stroke: 3, shadowY: 1, align: `center` } : s2 ? { ...mn(n2), px: Bt.px * Ge() * n2.tz / (re() * ae()) } : mn(n2), e3.title)), this.titleL.setLetterSpacing(0.01 * n2.fs(`lg`)), this.titleFull = e3.title, this.titleRole = D.narrow || D.short ? `xl` : `x2`, this.fitTitle();
    o2 && D.touch && (this.titleL.lay.dy = (a2 - d2.lay.h) / 2);
    let f2 = o2 ? l2 : Tt(n2);
    if (this.closeBtn = d2.add(new K(n2, { w: f2, h: f2 }, { variant: `seal`, size: c2, icon: `cross-mark`, round: true, disc: !!o2 }, () => this.close())), o2 && Xa(o2, a2, l2, this.closeBtn, d2.lay.h), !t2) {
      d2.c.setInteractive(new J.Geom.Rectangle(0, 0, 1, 1), J.Geom.Rectangle.Contains);
      let e4 = null;
      d2.c.on(J.Input.Events.GAMEOBJECT_POINTER_DOWN, (t4) => {
        let r3 = n2.k;
        e4 = { dx: t4.x / r3 - (n2.pos?.x ?? 0), dy: t4.y / r3 - (n2.pos?.y ?? 0) };
      });
      let t3 = (t4) => {
        if (!e4 || !t4.isDown || !n2.pos) return;
        let i4 = n2.k, a3 = r2.scale.width / i4, o3 = r2.scale.height / i4;
        n2.shift(Math.max(14, Math.min(a3 - 80, t4.x / i4 - e4.dx)), Math.max(8, Math.min(o3 - 40, t4.y / i4 - e4.dy)));
      }, i3 = () => {
        e4 && (e4 = null, n2.dirty());
      };
      r2.input.on(J.Input.Events.POINTER_MOVE, t3), r2.input.on(J.Input.Events.POINTER_UP, i3), r2.input.on(J.Input.Events.POINTER_UP_OUTSIDE, i3), this.stops.push(() => {
        r2.input?.off(J.Input.Events.POINTER_MOVE, t3), r2.input?.off(J.Input.Events.POINTER_UP, i3), r2.input?.off(J.Input.Events.POINTER_UP_OUTSIDE, i3);
      });
    }
  }
  set title(e3) {
    this.titleStop?.(), this.titleStop = null, this.writeTitle(e3);
  }
  bindTitle(e3) {
    this.titleStop?.();
    let t2 = H(() => {
      if (!this.failed) try {
        this.writeTitle(e3());
      } catch (e4) {
        this.crash(e4);
      }
    });
    this.titleStop = t2, this.stops.push(t2);
  }
  writeTitle(e3) {
    this.titleFull = e3, this.shell ? this.fitTitle() : this.titleL && (this.titleL.text = e3);
  }
  titleFull = ``;
  titleRole = `x2`;
  fitTitle() {
    let e3 = this.shell, t2 = this.titleL;
    if (!e3 || !t2) return;
    let n2 = this.root, r2 = this.titleFull, i2 = t2.k, a2 = Xt(e3, this.headH);
    t2.t;
    let o2 = t2.fontCtx(), s2 = n2.fs(this.titleRole), c2 = 0.01 * n2.fs(`lg`) / i2, l2 = (e4, t3) => o2.measureText(e4).width / i2 * n2.fs(t3) / s2 + e4.length * c2, u2 = [`x2`, `xl`, `lg`, `md`, `xs`].slice(D.narrow || D.short ? 1 : 0), d2 = r2.lastIndexOf(` · `), f2 = d2 > 0 && !u2.some((e4) => l2(r2, e4) <= a2) ? r2.slice(d2 + 3) : r2, p2 = u2.find((e4) => l2(f2, e4) <= a2) ?? `md`, m2 = f2;
    if (l2(f2, p2) > a2) {
      let e4 = f2.length;
      for (; e4 > 1 && l2(`${f2.slice(0, e4).trimEnd()}…`, p2) > a2; ) e4--;
      m2 = `${f2.slice(0, e4).trimEnd()}…`;
    }
    p2 !== this.titleRole && (t2.style({ px: n2.fs(p2) }), this.titleRole = p2), t2.text = m2;
  }
  watch(e3) {
    this.failed || this.stops.push(H(() => {
      if (!this.failed) try {
        e3();
      } catch (e4) {
        this.crash(e4);
      }
    }));
  }
  onOpen(e3, n2) {
    this.watch(() => {
      ee.epoch, t(e3);
    }), n2 && this.stops.push(ot(n2, e3));
  }
  get broken() {
    return this.failed;
  }
  onDispose(e3) {
    this.stops.push(e3);
  }
  inner() {
    let e3 = this.pad();
    return (this.body.hintW ?? this.body.w) - e3[1] - e3[3];
  }
  bodyMax(e3) {
    let t2 = this.pad(), n2 = this.foot.shown ? this.foot.mh : 0, r2 = this.shell ? cn(this.shell, this.headH)[2] : 5, i2 = 0;
    for (let t3 = e3 ?? null; t3 && t3 !== this.body.content; t3 = t3.parent) {
      let e4 = t3.parent;
      if (!e4) {
        i2 = 0;
        break;
      }
      if (e4.lay.dir === `row`) continue;
      let n3 = e4.lay.pad, r3 = typeof n3 == `number` ? n3 : n3 ? n3[0] : 0;
      e4 !== this.body.content && (i2 += r3);
      for (let n4 of e4.kids) {
        if (n4 === t3) break;
        n4.shown && !n4.lay.abs && (i2 += n4.mh + (e4.lay.gap ?? 0));
      }
    }
    return Math.max(80, this.root.maxH - (this.frame.kids[0]?.lay.h ?? this.headerH()) - r2 - n2 - (this.nav?.mh ?? 0) - t2[0] - t2[2] - i2);
  }
  roomBelow(e3) {
    return this.bodyMax() - (this.body.offsetOf(e3) - this.pad()[0]);
  }
  fillBelow(e3) {
    return this.root.hugs ? 0 : this.roomBelow(e3);
  }
  syncFoot() {
    let e3 = this.foot.kids.some((e4, t2) => t2 > 1 && e4.shown);
    e3 !== this.foot.shown && (this.foot.shown = e3);
  }
  close() {
    this.o.close ? this.o.close() : j.windows[this.o.id] = false;
  }
  crash(e3) {
    if (console.error(`[window ${this.o.id}]`, e3), this.failed) return;
    typeof reportError == `function` && reportError(e3), this.failed = true, this.stops.forEach((e4) => e4()), this.stops = [];
    let t2 = this.body.content;
    for (let e4 of [...t2.kids]) e4 instanceof Qa || t2.remove(e4);
    this.foot.shown = false, t2.add(new on(this.root, {}, { icon: `scroll-unfurled`, title: w(`ui.crash.title`), hint: w(`ui.crash.note`) })).act.add(new K(this.root, {}, { size: D.ctl, variant: `line`, icon: `cycle`, text: w(`ui.crash.retry`) }, () => this.scene.rebuild()));
  }
  destroy() {
    at(this.root, false), this.stops.forEach((e3) => e3()), this.stops = [], this.frame.destroy();
  }
  update(e3) {
    let t2 = this.root;
    t2.bad && !this.failed && this.syncFoot(), t2.layout(), wt()?.layout(), jt(this.scene).tick(e3);
  }
}, no = (e3) => [560, 620, 700, 800, 900, 1e3, 1020].map((t2) => Math.sign(e3 - t2)).join(`,`), ro = class extends J.Scene {
  win = null;
  def;
  closing = false;
  opening = false;
  widthKey = ``;
  get definition() {
    return this.def;
  }
  constructor(e3) {
    super({ key: `win:${e3.id}` }), this.def = e3;
  }
  create() {
    this.cameras.main.setScroll(0, 0), this.build(), this.input.on(J.Input.Events.POINTER_DOWN, (e4) => {
      let t3 = this.win?.frame;
      if (!t3) return;
      let n3 = t3.c.getWorldTransformMatrix(), r2 = t3.k;
      e4.x >= n3.tx && e4.y >= n3.ty && e4.x <= n3.tx + t3.w * r2 && e4.y <= n3.ty + t3.h * r2 && this.win.root.onPointerDown();
    }), this.scale.on(`resize`, this.resized, this);
    let e3 = false, t2 = () => {
      e3 || (e3 = true, this.scale?.off(`resize`, this.resized, this), this.win?.destroy(), this.win = null);
    };
    if (this.events.once(J.Scenes.Events.SHUTDOWN, t2), this.events.once(J.Scenes.Events.DESTROY, t2), !this.def.layoutAfterWatch) {
      this.open();
      return;
    }
    let n2 = this.win;
    this.opening = true, n2.root.f = 0, n2.root.apply(), queueMicrotask(() => {
      this.opening = false, this.win === n2 && !this.closing && this.open(false);
    });
  }
  resized() {
    let e3 = this.win, t2 = e3?.root;
    if (!e3 || !t2) return;
    let n2 = no(e3.inner() + t2.frameW() - t2.top.w);
    if (D.dev === `tablet` && this.def.saveLayoutState && n2 !== this.widthKey) {
      queueMicrotask(() => {
        this.win === e3 && this.rebuild(this.def, true);
      });
      return;
    }
    t2.pos = null, t2.moved = false, t2.dirty();
  }
  rebuild(e3 = this.def, t2 = false) {
    let n2 = t2 && this.win ? this.def.saveLayoutState?.(this.win) : void 0;
    this.def = e3;
    let r2 = this.win?.root.moved ? this.win.root.pos : null;
    this.win?.destroy(), this.win = null;
    let i2 = this.build(n2);
    i2.root.f = 1, r2 && !D.narrow && (i2.root.pos = r2, i2.root.moved = true), i2.root.layout();
  }
  build(e3) {
    let t2 = this.def, n2 = new to(this, { ...t2, title: t2.title() });
    this.win = n2, e3?.(n2);
    try {
      st(n2.root, () => {
        n2.bindTitle(t2.title), t2.make(n2);
      });
    } catch (e4) {
      n2.crash(e4);
    }
    return this.widthKey = no(n2.inner()), n2;
  }
  anim(e3, t2, n2) {
    let r2 = this.win?.root;
    if (!r2) return n2?.();
    if (this.tweens.killTweensOf(r2), xe() || t2 <= 0) return r2.f = e3, r2.apply(), n2?.();
    this.tweens.add({ targets: r2, f: e3, duration: t2, ease: e3 ? `Cubic.easeOut` : `Cubic.easeIn`, onUpdate: () => r2.apply(), onComplete: () => n2?.() });
  }
  open(e3 = true) {
    let t2 = e3 ? 0 : Math.min(1e3 / 60, Se.win), n2 = this.win?.root;
    n2 && (n2.f = 1 - (1 - t2 / Se.win) ** 3, n2.deferBodyPaint = !e3, n2.py = null, n2.locked = false, n2.tabH = 0, n2.overHud = false, n2.dirty(), e3 && n2.layout(), n2.apply()), this.anim(1, Se.win - t2);
  }
  close(e3) {
    this.closing || (this.closing = true, xt(), this.anim(0, Se.win * 0.7, e3));
  }
  wakeUp() {
    this.closing = false;
    let e3 = this.win?.root;
    e3 && at(e3, false), this.open();
  }
  update(e3, t2) {
    this.opening || this.win?.update(t2);
  }
}, io = () => `${D.dev}|${D.narrow}|${D.short}|${ne()}|${te()}|${Ge()}|${A.n}`;
function ao(e3, n2) {
  let r2 = /* @__PURE__ */ new Map(), i2 = (e4) => `win:${e4}`, a2 = () => [...r2.keys()].sort((e4, t2) => (j.z[e4] ?? 0) - (j.z[t2] ?? 0)), o2 = [`hudTop`, `loading`], s2 = () => {
    if (e3.scene) {
      for (let t2 of a2()) e3.scene.getScene(i2(t2)) && e3.scene.bringToTop(i2(t2));
      for (let t2 of o2) e3.scene.getScene(t2) && e3.scene.bringToTop(t2);
    }
  }, c2 = (t2) => {
    e3.scene?.getScene(t2) && e3.scene.remove(t2);
  }, l2 = x ? 1 : D.narrow && b ? 3 : 5, u2 = /* @__PURE__ */ new Map(), d2 = /* @__PURE__ */ new Map(), f2 = /* @__PURE__ */ new Set(), p2 = /* @__PURE__ */ new Map(), m2 = (e4) => {
    let t2 = u2.get(e4);
    return u2.delete(e4), t2;
  }, h2 = (t2, n3) => {
    if (d2.get(t2) === n3) {
      if (d2.delete(t2), f2.delete(t2)) {
        c2(i2(t2));
        return;
      }
      if (e3.scene?.getScene(i2(t2)) === n3) for (document.activeElement instanceof HTMLInputElement && document.activeElement.blur(), e3.scene.sleep(i2(t2)), n3.win?.root && at(n3.win.root, true), u2.set(t2, n3); u2.size > l2; ) {
        let e4 = u2.keys().next().value;
        m2(e4), c2(i2(e4));
      }
    }
  }, g2 = () => {
    for (let e4 of [...u2.keys()]) m2(e4), c2(i2(e4));
  }, _2 = (t2, n3) => {
    let a3 = d2.get(t2.id) ?? m2(t2.id);
    if (a3 && e3.scene.getScene(i2(t2.id)) === a3) {
      let o4 = f2.delete(t2.id);
      d2.delete(t2.id), r2.set(t2.id, a3), e3.scene.isSleeping(i2(t2.id)) && e3.scene.wake(i2(t2.id)), (o4 || a3.definition !== t2 || (p2.get(t2.id) ?? ``) !== n3 || a3.win?.broken) && a3.rebuild(t2), a3.wakeUp();
      return;
    }
    c2(i2(t2.id));
    let o3 = new ro(t2);
    r2.set(t2.id, o3), e3.scene.add(i2(t2.id), o3, true);
  }, v2 = (e4) => {
    let t2 = r2.get(e4);
    t2 && (r2.delete(e4), d2.set(e4, t2), t2.close(() => h2(e4, t2)));
  }, y2 = ``, S2 = /* @__PURE__ */ new Map(), C2 = H(() => {
    let e4 = typeof n2 == `function` ? n2() : n2, i3 = io(), a3 = y2 !== `` && i3 !== y2;
    y2 = i3;
    let o3 = e4.map((e5) => e5.open ? e5.open() : !!j.windows[e5.id]), c3 = e4.map((e5) => e5.sig?.() ?? ``);
    for (let e5 of r2.keys()) j.z[e5];
    t(() => {
      if (a3) {
        g2();
        for (let e5 of d2.keys()) f2.add(e5);
      }
      e4.forEach((e5, t2) => {
        let n3 = o3[t2];
        if (n3 && r2.has(e5.id) && (a3 || r2.get(e5.id).definition !== e5)) {
          let t3 = r2.get(e5.id);
          a3 && t3.win && (t3.win.root.pos = null, t3.win.root.moved = false), t3.rebuild(e5, a3);
        } else n3 && r2.has(e5.id) && S2.get(e5.id) !== c3[t2] && r2.get(e5.id).rebuild();
        S2.set(e5.id, c3[t2]), n3 && !r2.has(e5.id) && _2(e5, c3[t2]), n3 && p2.set(e5.id, c3[t2]), !n3 && r2.has(e5.id) && v2(e5.id);
      });
      for (let e5 of r2.values()) e5.win?.root.dirty();
      s2();
    });
  }), w2 = (e4) => {
    let t2 = e4.sys.settings.key;
    return t2.startsWith(`win:`) && !e4.sys.isSleeping() || o2.includes(t2);
  }, T2 = () => {
    if (!r2.size) return;
    let t2 = e3.scene.scenes, n3 = -1, i3 = t2.length;
    t2.forEach((e4, t3) => {
      w2(e4) ? i3 = Math.min(i3, t3) : n3 = t3;
    }), n3 > i3 && s2();
  };
  e3.events.on(J.Core.Events.POST_STEP, T2);
  let E2 = Jn(() => {
    let e4 = a2().at(-1);
    return e4 && r2.get(e4)?.win?.frame || null;
  });
  return () => {
    C2(), E2(), e3.events.off(J.Core.Events.POST_STEP, T2);
    for (let e4 of [...r2.keys()]) r2.delete(e4), c2(i2(e4));
    for (let e4 of [...d2.keys()]) d2.delete(e4), c2(i2(e4));
    g2();
  };
}
function oo(e3, t2, n2) {
  if (!e3.shown || e3.tappable) return false;
  if (e3 instanceof I) {
    let r2 = e3.x + e3.w;
    for (let n3 = e3.parent; n3 && n3 !== t2; n3 = n3.parent) r2 += n3.x;
    return r2 > n2;
  }
  return e3.kids.some((e4) => oo(e4, t2, n2));
}
export { Ci as $, cr as $t, Wa as A, ai as At, vi as B, xr as Bt, Ga as C, Rr as Ct, aa as D, ni as Dt, xa as E, ci as Et, Ki as F, zr as Ft, _i as G, mr as Gt, pi as H, Cr as Ht, Ca as I, Sr as It, Bi as J, rr as Jt, Ei as K, lr as Kt, ba as L, X as Lt, Ma as M, Ur as Mt, qi as N, Wr as Nt, Oa as O, si as Ot, Ta as P, Lr as Pt, xi as Q, ar as Qt, Ii as R, Er as Rt, Ua as S, Br as St, Sa as T, ri as Tt, mi as U, ur as Ut, Di as V, Tr as Vt, Li as W, pr as Wt, Pi as X, tr as Xt, Ai as Y, or as Yt, Si as Z, ir as Zt, da as _, Z as _t, fa as a, fi as at, Va as b, Qr as bt, Wi as c, bi as ct, Yi as d, Vi as dt, Qn as en, wi as et, ra as f, Mr as ft, ya as g, ti as gt, ia as h, Or as ht, ma as i, ui as it, Zi as j, Ir as jt, Da as k, ii as kt, ta as l, zi as lt, $i as m, Zr as mt, eo as n, yi as nt, Gi as o, Ui as ot, Qi as p, qr as pt, Ni as q, nr as qt, ao as r, $ as rt, Ba as s, Ri as st, $a as t, di as tt, qa as u, Hi as ut, ga as v, Ar as vt, Ea as w, kr as wt, Ka as x, li as xt, ha as y, Gr as yt, Ti as z, Dr as zt };
