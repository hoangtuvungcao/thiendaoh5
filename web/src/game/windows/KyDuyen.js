// Thiên Kiếp Lục — src/game/windows/KyDuyen.js
import { U as e } from "../core/client.kd.js";
import { Eu as t, Gf as n, Ml as r, Qs as i, Yf as a, qf as o, ql as s, vu as c, xu as l } from "../data/maps.kd.js";
import { Vi as u } from "../data/tongVan.kd.js";
import { G as d, J as f, K as p, V as m, nt as h, tt as g, z as _ } from "../data/contentRef.kd.js";
import { lu as v, uu as y, zl as b } from "../data/tinhVuc.kd.js";
import { D as x, P as S, R as ee, g as C, l as w, u as T, w as E } from "../data/kyDuyen.kd.js";
import { t as D } from "../core/audio.js";
import { a as O, i as te, n as k, o as ne } from "../data/artIndex.kd.js";
import { S as re, _ as A, d as j, v as M } from "../core/t.kd.js";
import { r as N } from "../core/session.js";
import { l as P } from "../engine/tex.kd.js";
import { f as ie } from "../core/windows.kd.js";
import { t as F } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { a as ae } from "../core/indexClient.kd.js";
import { h as oe } from "../data/reward.kd.js";
import { Oo as se, mt as I, o as L } from "../network/net.kd.js";
import { i as ce } from "../engine/dpr.js";
import { h as le, m as ue } from "../hud/faces.kd.js";
import { C as R, g as de } from "../ui/copy.kd.js";
import "../core/assets.kd.js";
import { Z as z, at as fe, et as B, i as V, lt as H, n as pe, nt as me, r as U, ut as he } from "../ui/node.kd.js";
import { r as W } from "../ui/parts.kd.js";
import { P as ge, v as G } from "../ui/layout.kd.js";
import { M as K, S as _e, c as q, y as J } from "../ui/pop.kd.js";
import { a as ve } from "../ui/scroll.kd.js";
import { B as ye, _ as be, g as xe, i as Se, r as Ce, t as we, v as Y } from "../ui/controls.kd.js";
import { Kt as Te, Lt as Ee, kt as De, t as Oe, xt as ke } from "../ui/window.kd.js";
import { ui as X } from "../data/item.kd.js";
import { a as Ae, t as Z } from "../core/art.kd.js";
import { _ as je, a as Q, c as Me, d as Ne, f as Pe, g as Fe, h as Ie, i as Le, l as Re, m as ze, n as Be, o as Ve, s as He, u as Ue, v as We } from "../ui/parts.kd2.js";
import { S as Ge, T as Ke, a as $, d as qe, f as Je, h as Ye, l as Xe, m as Ze, n as Qe, o as $e, p as et, t as tt, u as nt } from "../core/kd.kd.js";
import { a as rt, c as it, i as at, n as ot, o as st, s as ct, t as lt } from "../core/act.js";
import { a as ut, c as dt, d as ft, m as pt, n as mt, p as ht, r as gt, s as _t, t as vt, u as yt } from "../core/pops.kd.js";
import { n as bt, t as xt } from "../core/reveal.kd.js";
import { c as St, n as Ct } from "../core/xam.kd.js";
var wt = () => new Set(N.sword?.owned ?? []), Tt = (e2) => !!o[e2]?.hidden && !wt().has(e2), Et = (e2) => o[e2]?.hidden ? l.hidden : l.blind, Dt = class extends U {
  halo;
  pouch;
  open;
  burst;
  tw = [];
  mode = `idle`;
  constructor(e2) {
    super(e2, {});
    let t2 = (e3, t3) => (n3, r2, i2, a2) => {
      let o2 = n3.createRadialGradient(i2 / 2, a2 / 2, 0, i2 / 2, a2 / 2, Math.min(i2, a2) / 2);
      o2.addColorStop(0, e3), t3 && o2.addColorStop(0.55, t3), o2.addColorStop(1, H(z.gold200, 0)), n3.fillStyle = o2, n3.fillRect(0, 0, i2, a2);
    };
    this.halo = this.add(new _e(e2, { abs: { x: 0, y: 0 } }, t2(H(z.gold200, 0.75), null))), this.halo.c.setAlpha(0.55);
    let n2 = [[6, 8, he(0.35)]];
    this.pouch = this.add(new Z(e2, { abs: { x: 0, y: 0 } }, k(`art/kd-bag`), { shadows: n2, pos: [0.5, 1] })), this.open = this.add(new Z(e2, { abs: { x: 0, y: 0 } }, k(`art/kd-bag-open`), { shadows: n2, pos: [0.5, 1] })), this.open.shown = false, this.burst = this.add(new _e(e2, { abs: { x: 0, y: 0 } }, t2(H(z.gold100, 0.85), H(z.gold200, 0.4)))), this.burst.shown = false, this.c.once(`destroy`, () => this.stop());
  }
  fit(e2, t2) {
    let n2 = Math.min(t2, e2);
    for (let r3 of [this.pouch, this.open]) r3.lay = { abs: { x: (e2 - n2) / 2, y: Math.max(0, t2 - n2) }, w: n2, h: n2 };
    let r2 = e2 * 0.96, i2 = e2 * 1.1;
    this.halo.lay = { abs: { x: (e2 - r2) / 2, y: t2 * 0.9 - r2 }, w: r2, h: r2 }, this.burst.lay = { abs: { x: (e2 - i2) / 2, y: t2 * 0.7 - i2 / 2 }, w: i2, h: i2 };
  }
  stop() {
    for (let e2 of this.tw) e2.remove();
    this.tw = [];
  }
  set phase(e2) {
    if (e2 === this.mode) return;
    this.mode = e2, this.stop();
    let t2 = this.scene;
    if (this.pouch.shown = e2 !== `pop`, this.open.shown = e2 === `pop`, this.burst.shown = e2 === `pop`, We(this.pouch), We(this.open), We(this.halo, { a: 0.55 }), ce()) {
      this.burst.shown = false;
      return;
    }
    if (e2 === `shake`) {
      let e3 = { f: 0 }, n2 = { f: 0 };
      this.tw.push(t2.tweens.add({ targets: e3, f: 1, duration: 140, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => We(this.pouch, { rot: -6 + 12 * e3.f, sx: 1 - 0.03 * e3.f, sy: 0.97 + 0.06 * e3.f, ox: 0.5, oy: 0.92 }) })), this.tw.push(t2.tweens.add({ targets: n2, f: 1, duration: 450, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => We(this.halo, { sx: 1 + 0.12 * n2.f, sy: 1 + 0.12 * n2.f, a: 0.55 + 0.45 * n2.f }) }));
    } else if (e2 === `pop`) {
      let e3 = { f: 0 }, n2 = { f: 0 }, r2 = Ae(0.3, 1.6, 0.5, 1);
      this.tw.push(t2.tweens.add({ targets: e3, f: 1, duration: 500, ease: `Linear`, onUpdate: () => {
        let t3 = r2(e3.f), n3 = t3 < 0.5 ? 0.9 + 0.4 * t3 : 1.1 - 0.2 * (t3 - 0.5) * 2;
        We(this.open, { sx: n3, sy: n3, ox: 0.5, oy: 0.92 });
      } })), this.tw.push(t2.tweens.add({ targets: n2, f: 1, duration: 600, ease: `Quad.easeOut`, onUpdate: () => {
        let e4 = n2.f, t3 = 0.4 + 0.9 * e4;
        We(this.burst, { sx: t3, sy: t3, a: e4 < 0.4 ? e4 / 0.4 : 1 - (e4 - 0.4) / 0.6 });
      }, onComplete: () => {
        this.burst.shown = false;
      } }));
    }
  }
};
function Ot(e2, t2, n2, r2) {
  let i2 = Tt(n2), a2 = t2.aw, o2 = t2.ah;
  t2.art.clear(), t2.art.add(new Z(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, $(n2), i2 ? { filter: `brightness(0)`, shadows: [[0, 4, z.gold300]] } : { shadows: [[2, 2, he(0.25)]] })).c.setAlpha(i2 ? 0.6 : 1), i2 && t2.art.add(new pe(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, { px: e2.fs(`x2`), weight: 700, color: z.gold200, align: `center` }, `?`)).t.setShadow(0, 2, he(0.8), 6), r2 && t2.art.add(new He(e2, { abs: { x: 0, y: 0 } }, `gold`, A(`ui.kd.huntTag`), [0, 5]));
}
var kt = class {
  root;
  ctx;
  s = x();
  run;
  pick;
  reveal = new bt(() => this.run, () => this.root.c.active, (e2) => this.openReveal(e2));
  sync = () => {
  };
  tapReveal() {
    this.reveal.tap();
  }
  openOdds() {
    this.oddChip && this.oddsPop(this.oddChip);
  }
  openMore() {
    this.oddChip && this.more(this.oddChip);
  }
  openSpark() {
    this.oddChip && this.sparkPop(this.oddChip);
  }
  openBuy() {
    this.oddChip && this.buyPop(this.oddChip);
  }
  oddChip = null;
  constructor(e2, r2) {
    this.ctx = e2;
    let i2 = e2.w, s2 = i2.root, c2 = M.short, l2 = M.narrow, d2 = this.s, f2 = a(d2.id), p2 = l2 && !c2, m2 = !l2 && !c2;
    this.run = new Qe(`tui`, (e3) => Ke(e3, F.kyDuyen(d2.id))), this.pick = d2.items[0], e2.onDrop(() => {
      this.sync = () => {
      }, this.run.done(), this.reveal.close();
    }), this.root = r2.add(new U(s2, { dir: `col`, align: `stretch`, gap: 6 }));
    let h2 = (e3, t2, n2) => c2 ? n2 : Ne(s2, p2 ? t2 : e3), g2 = (e3, t2, n2) => c2 ? n2 : Ue(s2, p2 ? t2 : e3), _2 = c2 ? 252 : p2 ? Me(s2) : 500, v2 = (e3, t2 = 800) => ({ px: e3, weight: t2, color: `#ffffff`, halo: z.navy900 }), y2 = c2 ? `` : `art/kd-tui-bg-tam-${p2 ? `m` : `d`}`, b2 = !!y2 && ne(y2), x2 = b2 && p2, ee2 = Ie(s2, k(b2 ? y2 : `art/kd-tui-bg`), x2 ? [0.5, 0] : b2 ? [0.5, 1] : [0.5, 0.7], c2 ? [] : p2 ? [[0.67, 0], [0.74, 0.45], [0.8, 0.82], [1, 0.86]] : [[0.66, 0], [0.78, 0.5], [0.87, 0.82], [1, 0.86]], true, x2 ? 1.05 : b2 ? 1.07 : 1), C2 = h2(35, 19, s2.fs(`xl`)), w2 = new K(s2, { shrink: 1 }, v2(C2), 1.2, 0, F.kyDuyen(d2.id)), T2 = new ot(s2, `tui-mu-linh-lung`, `kd-diem`, (e3) => this.buyPop(e3), { px: h2(20, 11, s2.fs(`sm`)), ic: g2(31, 14, 16), plusW: g2(44, 16, 22), plusH: g2(32, 15, 18), pad: p2 ? [g2(0, 5, 3), g2(0, 10, 8)] : [g2(9, 0, 3), g2(15, 0, 8)], rad: g2(26, 7, 8), gap: g2(16, 10, 6) }, p2);
    p2 && (T2.lay.gap = g2(0, 3.6, 0), T2.pts.style({ color: `#ffffff` }));
    let E2 = T2.n, O2 = T2.pts, te2 = T2.buy, P2 = new ke(s2, {}), ie2 = new Dt(s2), I2 = new K(s2, {}, { ...v2(h2(21.5, 12.6, s2.fs(`sm`))), align: `center` }, 1.2), L2 = new K(s2, {}, { ...v2(h2(19.5, 12.3, s2.fs(`sm`)), p2 ? 600 : 800), align: p2 ? `center` : `right` }, 1.25), ce2 = c2 ? void 0 : { px: h2(22.5, 16.5, 0), cpx: h2(20, 16.5, 0), pic: g2(24, 17, 0) }, le2 = new lt(s2, false, `tui-mu-linh-lung`, F.item(t), ce2), fe2 = new lt(s2, true, `tui-mu-linh-lung`, F.item(t), ce2);
    le2.btn.press(() => this.run.draw(1)), fe2.btn.press(() => this.run.draw(10));
    let B2 = new U(s2, { dir: `row`, align: `center` }), V2 = B2.add(new Ce(s2, {}, { text: A(`ui.kd.needSwordBtn`), ready: () => false }, () => {
    })), H2 = B2.add(new we(s2, {}, { size: M.ctl, variant: `line`, icon: `phi-kiem`, text: A(`ui.win.sword`) }, () => se(`sword`))), me2 = { px: h2(16.5, 11.5, s2.fs(`sm`)), ic: g2(26, 17, 16), under: m2 }, [W2, ge2] = rt(s2, `scroll-unfurled`, me2, (e3) => {
      D.sfx(`click`, { gain: 0.5 }), this.more(e3);
    }, p2), [G2, _e2] = rt(s2, `cycle`, me2, (e3) => {
      D.sfx(`click`, { gain: 0.5 }), this.sparkPop(e3);
    }, p2), q2 = new pe(s2, {}, { ...v2(h2(16.5, 11.5, s2.fs(`sm`)), 500), color: `rgba(255,255,255,0.75)` }, `│`);
    q2.shown = !p2, this.oddChip = W2;
    let J2 = !c2, ve2 = new U(s2, { dir: `col`, align: `start` }), ye2 = 0, be2 = ``, xe2 = ``, Se2 = g2(200, 141, 60), Ee2 = g2(400, 226, 96), De2 = { h: 0, mh: 0 }, Oe2 = null, X2 = null, Ae2 = null, Q2 = this.root.add(new Ve(s2, { h: _2 }, () => i2.inner(), (t2, n2) => {
      e2.fit(ee2, t2, n2);
      let r3 = g2(12, 8, 10), i3 = g2(14, 20, 6);
      if (T2.measure(), T2.lay.abs = { r: g2(1, 0, 10), y: g2(8, 14, 6) }, w2.lay.abs = { x: r3, y: i3 }, w2.shown = !(J2 && m2), J2) {
        let e3 = t2 * (p2 ? 0.51 : 0.5), n3 = p2 ? t2 - e3 - g2(0, 8, 0) : Math.min(g2(401, 0, 0), t2 - e3 - g2(22, 0, 0));
        ve2.lay.abs = { x: e3, y: g2(8, 14, 6) + T2.mh + g2(10, 8, 0) }, Math.round(n3) !== Math.round(ye2) && (ye2 = n3, queueMicrotask(() => this.sync()));
      }
      let a2 = Math.max(60, t2 - r3 - T2.mw - g2(16, 8, 16));
      w2.style({ px: C2 });
      let o2 = Pe(w2);
      o2 > a2 + 0.5 && (w2.style({ px: Math.max(C2 * 0.75, C2 * a2 / o2) }), o2 = Pe(w2)), je(w2, o2 <= a2 + 0.5 ? 0 : a2), w2.measure();
      let l3 = g2(73, 50, Re(s2)), u2 = g2(14, 10, 8), d3 = g2(-4, 2, 10), f3 = g2(21, 10.5, 6);
      W2.measure(), G2.measure(), q2.measure();
      let h3 = c2 ? Math.min(150, (t2 * 0.6 - u2) / 2) : g2(222, 114, 0), _3 = c2 ? h3 : g2(222, 131, 0);
      if (p2) {
        let e3 = Math.min(1, (t2 - d3 - u2 - g2(0, 13.5, 0) - Math.max(W2.mw, G2.mw)) / (h3 + _3));
        h3 *= e3, _3 *= e3;
      }
      if (le2.size(h3, l3), fe2.size(_3, l3), fe2.lay.abs = { r: d3, b: f3 }, le2.lay.abs = { r: d3 + _3 + u2, b: f3 }, B2.lay.gap = u2, V2.lay.w = h3, H2.lay.w = _3, B2.measure(), B2.lay.abs = { r: d3, b: f3 + (l3 - B2.mh) / 2 }, p2) W2.lay.abs = { x: g2(0, 5.5, 0), b: g2(0, 48.5, 0) - W2.mh / 2 }, G2.lay.abs = { x: g2(0, 5.5, 0), b: g2(0, 24.5, 0) - G2.mh / 2 };
      else {
        let e3 = c2 ? f3 + l3 / 2 : g2(39.5, 0, 0), n3 = g2(9, 0, 8), r4 = g2(17, 0, 8);
        if (W2.lay.abs = { x: n3, b: e3 - W2.mh / 2 }, c2) q2.lay.abs = { x: n3 + W2.mw + r4, b: e3 - q2.mh / 2 }, G2.lay.abs = { x: n3 + W2.mw + r4 * 2 + q2.mw, b: e3 - G2.mh / 2 };
        else {
          let t3 = Math.max(g2(128.5, 0, 0) - q2.mw / 2, n3 + W2.mw + r4);
          q2.lay.abs = { x: t3, b: e3 - q2.mh / 2 }, G2.lay.abs = { x: Math.max(g2(145, 0, 0), t3 + q2.mw + r4), b: e3 - G2.mh / 2 };
        }
        let i4 = !c2 && G2.lay.abs.x + G2.mw + g2(8, 0, 0) > t2 - d3 - _3 - u2 - h3;
        if (q2.shown = !i4, i4) {
          let t3 = g2(4, 0, 0), r5 = Math.max(2, e3 - (W2.mh + G2.mh + t3) / 2);
          G2.lay.abs = { x: n3, b: r5 }, W2.lay.abs = { x: n3, b: r5 + G2.mh + t3 };
        }
      }
      I2.setWrap(0), I2.measure();
      let v3 = c2 ? t2 * 0.23 : g2(258, 114, 0), y3 = c2 ? f3 + Math.max(l3, W2.mh) + 6 : g2(129, 137, 0);
      I2.lay.abs = { x: Math.max(g2(4, 4, 4), v3 - I2.mw / 2), b: y3 };
      let b3 = p2 ? t2 - g2(0, 8, 0) : t2 - (v3 + I2.mw / 2) - g2(30, 0, 16) - Math.max(0, d3);
      L2.text = xe2, L2.setWrap(0), L2.measure(), L2.mw > b3 && (L2.text = xe2.replace(` · `, `
`), L2.measure()), L2.mw > b3 && (Y(L2, b3), L2.measure()), L2.shown = !J2, p2 ? L2.lay.abs = { x: (t2 - L2.mw) / 2, b: g2(0, 77.5, 0) } : L2.lay.abs = { r: g2(13, 0, 10), b: c2 ? f3 + l3 + 6 : g2(109, 0, 0) };
      let x3, S2, E3, D2;
      if (c2) {
        D2 = y3 + I2.mh - 4;
        let e3 = n2 - (i3 + w2.mh + 4) - D2;
        x3 = Math.max(30, Math.min(e3 / 1.85, t2 * 0.42 / 1.75)), S2 = x3 * 1.6, E3 = t2 * 0.23;
      } else x3 = g2(200, 141, 0), S2 = g2(400, 226, 0), E3 = g2(263, 121, 0), D2 = g2(89, 122, 0);
      if (x3 = Math.round(x3), S2 = Math.round(S2), (x3 !== Se2 || S2 !== Ee2) && (Se2 = x3, Ee2 = S2, queueMicrotask(() => this.sync())), P2.lay = { abs: { x: 0, y: 0 }, w: t2, h: n2 }, Ae2) {
        let e3 = De2.mh * 1.6, t3 = 1.02 * De2.h + 0.52 * De2.mh;
        Ae2.lay.abs = { x: E3 - e3 / 2, y: n2 - D2 - t3 };
      }
      Oe2 && (Oe2.lay = { abs: { x: E3 - S2 * 0.8, y: n2 - D2 - S2 }, w: S2 * 1.6, h: S2 }), X2 && (X2.lay = { abs: { x: E3 - S2 * 0.8, y: n2 - D2 - S2 }, w: S2 * 1.6, h: S2 });
      let O3 = c2 ? Math.min(t2 * 0.2, n2 - 40 - D2) : J2 ? g2(124, 85, 0) : g2(262, 146, 0), te3 = c2 ? t2 * 0.55 : J2 ? t2 * (p2 ? 0.56 : 0.74) : g2(693, 289, 0), k2 = c2 ? D2 : J2 ? g2(100, 88, 0) : g2(201, 145.5, 0);
      ie2.lay = { abs: { x: te3 - O3 / 2, y: n2 - k2 - O3 }, w: O3, h: O3 }, ie2.fit(O3, O3);
    }));
    Q2.add(ee2), Q2.add(P2), J2 && Q2.add(ve2), Q2.add(ie2), Q2.add(I2), Q2.add(w2), Q2.add(T2), Q2.add(L2), Q2.add(le2), Q2.add(fe2), Q2.add(B2), Q2.add(W2), Q2.add(q2), Q2.add(G2), Q2.fill = Fe(e2, new U(s2, {}), 6, true);
    let Le2 = ``, ze2 = ``;
    this.sync = () => {
      let e3 = ae.sec, r3 = S(N), a2 = wt(), l3 = this.run, p3 = oe.wallet.ngoc, h3 = this.pick, g3 = o[h3], _3 = Tt(h3);
      w2.text = F.kyDuyen(d2.id), ge2.text = A(`ui.kd.detail`), _e2.text = A(`ui.kd.sparkLink`), V2.btn.set({ text: A(`ui.kd.needSwordBtn`) }), H2.set({ text: A(`ui.win.sword`) }), E2.text = j(l3.held), O2.text = `${j(r3.pts)} ${A(`ui.kd.ptsShort`)}`;
      let v3 = ue(N), y3 = `${h3}|${_3}|${Se2}|${Ee2}|${JSON.stringify(v3)}`;
      if (y3 !== Le2) {
        Le2 = y3;
        let e4 = Se2, t2 = Ee2;
        P2.replace((n2) => {
          if (Ae2 = null, Oe2 = null, X2 = null, _3) {
            let e5 = Oe2 = n2.add(new Z(s2, { abs: { x: 0, y: 0 } }, $(h3), { filter: `brightness(0)`, shadows: [[0, 10, z.gold300]], pos: [0.5, 1] }));
            return e5.c.setAlpha(0.7), X2 = n2.add(new pe(s2, { abs: { x: 0, y: 0 } }, { px: s2.fs(c2 ? `x2` : `x3`), weight: 700, color: z.gold200, align: `center` }, `?`)), X2.t.setShadow(0, 2, he(0.8), 6), e5.loaded;
          }
          let r4 = Math.round(t2 * 1.6), i3 = Math.round(1.02 * e4 - 0.48 * t2);
          De2 = { h: e4, mh: t2 };
          let a3 = Ae2 = n2.add(new U(s2, { abs: { x: 0, y: 0 }, w: r4, h: Math.round(1.02 * e4 + 0.52 * t2) })), o2 = a3.add(new Z(s2, { abs: { x: 0, y: i3 }, w: r4, h: t2 }, $(h3), { shadows: [[8, 10, he(0.3)]], pos: [0.5, 1] }));
          if (!v3.sect) return o2.loaded;
          let l4 = a3.add(new Te(s2, { abs: { x: (r4 - e4 * 0.95) / 2, y: 0 } }, v3, e4, 0, void 0, { cosmeticsOnly: true }));
          return l4.breathe(400), Promise.all([o2.loaded, l4.ready]).then(() => {
          });
        }, (e5) => i2.crash(e5)), Q2.replace();
      }
      I2.text = `${_3 ? A(`ui.kd.hidden`) : F.sword(g3.id)} · ${A(a2.has(h3) ? `ui.kd.owned` : `ui.kd.notOwned`)}`;
      let b3 = f2.filter((e4) => a2.has(e4)).length, x3 = de(n[d2.id] ?? {}).join(` · `);
      if (xe2 = b3 >= f2.length ? A(`ui.kd.setDone`, { max: f2.length, mods: x3 }) : A(`ui.kd.tui.setLine`, { n: b3, max: f2.length }), J2 && ye2) {
        let e4 = [...d2.items, d2.hidden], t2 = [e4.map((e5) => +a2.has(e5)).join(``), h3, xe2, re.locale, Math.round(ye2)].join(`|`);
        t2 !== be2 && (be2 = t2, dt(s2, ve2, { tag: F.kyDuyen(d2.id), icon: `icon/tui-mu-linh-lung`, line: xe2, w: ye2, paper: m2, cell: [95, 82], cells: e4.map((e5) => ({ art: (t3, n2, r4) => {
          let i3 = Tt(e5);
          t3.add(new Z(s2, { abs: { x: 0, y: 0 }, w: n2, h: r4 }, $(e5), i3 ? { filter: `brightness(0)` } : {})).c.setAlpha(i3 ? 0.55 : 1), i3 && t3.add(new pe(s2, { abs: { x: 0, y: 0 }, w: n2, h: r4 }, { px: s2.fs(`xl`), weight: 800, color: `#ffffff`, halo: z.navy900, align: `center` }, `?`));
        }, have: a2.has(e5), on: e5 === h3, tap: () => {
          this.pick = e5, this.sync();
        } })) }), Q2.replace());
      }
      let ee3 = !!N.sword, C3 = l3.phase !== `idle`, T3 = F.item(t);
      le2.shown = fe2.shown = ee3, B2.shown = !ee3, le2.set(A(`ui.kd.open1`), l3.cost(1), p3, ``, C3 && l3.lastN === 1, false, T3), fe2.set(A(`ui.kd.open10`), l3.cost(10), p3, ``, C3 && l3.lastN === 10, true, T3), V2.sync();
      let D2 = l3.khoa, k2 = oe.shop.loaded;
      te2.set({ text: ``, tip: k2 && D2.left ? `${A(`ui.kd.buyFor`, { n: D2.KE.price })} · ${A(`ui.kd.khoaRowTui`, { left: D2.left, max: D2.limit })}` : ``, disabled: !k2 || !D2.left, busy: l3.buyP.on, reason: k2 ? D2.left ? A(`ui.kd.khoaRowTui`, { left: D2.left, max: D2.limit }) : A(`ui.kd.khoaOut`, { time: R(u(D2.KE.limit.per, e3) - e3) }) : A(`ui.kit.loadLate`) }), ie2.phase = l3.phase;
      let ne2 = [w2.text, O2.text, E2.text, I2.text, xe2, ee3, re.locale].join(`|`);
      ne2 !== ze2 && (ze2 = ne2, Q2.replace()), l3.sync(), this.reveal.sync();
    }, e2.watch(() => this.sync());
  }
  sparkPop(e2) {
    let t2 = this.s, n2 = [...t2.items, t2.hidden], r2 = a(t2.id), i2 = [], s2 = null, c2 = null, l2 = null, u2 = null, d2 = ``, f2 = () => {
      let e3 = S(N), t3 = wt(), n3 = E(N), a2 = this.pick, f3 = o[a2], p2 = t3.has(a2);
      s2 && (s2.text = A(`ui.kd.setTitle`, { n: r2.filter((e4) => t3.has(e4)).length, max: r2.length }));
      let m2 = `${[...t3].join(`,`)}|${n3}`;
      for (let [r3, o2] of i2) m2 !== d2 && Ot(o2.root, o2, r3, n3 === r3 && !t3.has(r3)), o2.fill({ name: Tt(r3) ? A(`ui.kd.hidden`) : F.sword(r3), cost: Et(r3), pts: e3.pts, have: t3.has(r3), on: r3 === a2, why: N.sword ? `` : A(`ui.kd.needSword`) });
      d2 = m2, c2 && l2 && u2 && (c2.shown = !p2 && !f3.hidden && n3 === a2, l2.shown = !p2 && !f3.hidden && n3 !== a2, l2.set({ busy: this.run.pickP.on }), u2.shown = c2.shown || l2.shown);
    };
    ht(this.ctx.w.scene, { title: `${A(`ui.kd.sparkLink`)} · ${F.kyDuyen(t2.id)}`, sub: A(`ui.kd.sparkSubTui`), n: n2.length, pts: () => `${j(S(N).pts)} ${A(`ui.kd.ptsShort`)}`, cards: (e3, t3) => (i2 = n2.map((n3) => [n3, new vt(e3, t3, () => {
      this.pick = n3, this.sync(), f2(), e3.dirty();
    }, () => this.spark(n3))])).map(([, e4]) => e4), foot: (e3, t3, n3) => {
      s2 = pt(t3, e3, n3, [15, 11], ``), u2 = e3.add(new U(t3, { dir: `row`, align: `center`, justify: `center`, gap: 10 })), c2 = u2.add(new be(t3, {}, { text: A(`ui.kd.hunting`), tone: `warn`, icon: `eye-target` })), l2 = u2.add(new we(t3, {}, { size: M.row, variant: `line`, icon: `eye-target`, text: A(`ui.kd.hunt`) }, () => this.run.hunt(this.pick)));
    }, paint: f2 });
  }
  buyPop(e2) {
    let n2 = this.run.khoa;
    oe.shop.loaded && n2.left && ut(this.ctx.w.scene, { title: F.item(t), icon: `tui-mu-linh-lung`, price: n2.KE.price, left: n2.left, limit: n2.limit, unit: A(`ui.kd.unit.tui`), onBuy: (e3) => {
      q(), this.run.buy(e3);
    } });
  }
  spark(e2) {
    this.run.spark(e2, Et(e2), () => wt().has(e2), () => Ke({ id: e2, hidden: !!o[e2]?.hidden, dup: 0 }, F.kyDuyen(this.s.id)));
  }
  more(e2) {
    let t2 = this.s, r2 = wt(), i2 = this.pick, s2 = o[i2], c2 = Tt(i2), l2 = a(t2.id), u2 = l2.filter((e3) => r2.has(e3)).length;
    st(this.ctx.w.scene, e2, { title: F.kyDuyen(t2.id), lore: F.kyDuyenDesc(t2.id), feed: true, oddsTab: { rows: this.oddsRows(), note: this.oddsNote() }, rules: [[`tui-mu-linh-lung`, this.oddsNote()]], build: (e3, a2, o2) => {
      let d2 = ct(a2, e3, c2 ? A(`ui.kd.hidden`) : F.sword(s2.id));
      d2.add(new K(a2, {}, { px: a2.fs(`xs`), weight: 500, color: c2 ? B.body : B.up }, 1.45, 0, c2 ? A(`ui.kd.hiddenDesc`) : de(s2.mods ?? {}).join(` · `))).setWrap(o2), r2.has(i2) && d2.add(new U(a2, { dir: `row` })).add(new be(a2, {}, { text: A(`ui.kd.owned`), tone: `success`, icon: `check-mark` }));
      let f2 = ct(a2, e3, A(`ui.kd.tui.inBag`)).add(new X(a2, { w: o2 }, 6, 6, `start`));
      for (let e4 of C().tuiMats.flatMap((e5) => e5.reward.items?.[0] ?? [])) it(a2, f2, e4, 34, `kd-tui-${e4.id}`);
      let p2 = ct(a2, e3, A(`ui.kd.setTitle`, { n: u2, max: l2.length }));
      p2.add(new K(a2, {}, { px: a2.fs(`xs`), weight: 700, color: u2 >= l2.length ? B.up : B.value }, 1.45, 0, A(u2 >= l2.length ? `ui.kd.setDone` : `ui.kd.setBonus`, { max: l2.length, mods: de(n[t2.id] ?? {}).join(` · `) }))).setWrap(o2);
      let m2 = p2.add(new U(a2, { dir: `row`, align: `center`, gap: 4 }));
      for (let e4 of l2) m2.add(new Z(a2, { w: 44, h: 28 }, k(`ride/${e4}`), { shadows: [[1, 2, he(0.2)]] })).c.setAlpha(r2.has(e4) ? 1 : 0.45);
    } });
  }
  openReveal(e2) {
    let n2 = this.run, r2 = !!n2.sparkCards, i2 = n2.lastN;
    return new xt(this.ctx.w.scene, { cards: e2, title: A(r2 ? `ui.kd.sparkGot` : i2 === 100 ? `ui.kd.gotTui100` : i2 === 1 ? `ui.kd.gotTui1` : `ui.kd.gotTui10`), splash: A(r2 ? `ui.kd.splashSpark` : `ui.kd.splashTui`), onclose: () => {
      r2 ? n2.sparkCards = null : n2.cards = null;
    }, strip: { bg: k(`art/kd-tui-bg`), art: (e3, t2, n3, r3) => {
      let i3 = r3 * 0.92;
      e3.add(new Z(t2, { abs: { x: (n3 - i3) / 2, y: r3 - i3 }, w: i3, h: i3 }, k(`art/kd-bag-open`), { pos: [0.5, 1], shadows: [[3, 5, he(0.3)]] }));
    } }, line: r2 ? void 0 : () => A(`ui.kd.dupShort`, { n: j(e2.length + e2.reduce((e3, t2) => e3 + (t2.dup ?? 0), 0)) }), tag: (e3) => e3.rank === `major` ? A(`ui.kd.hidden`) : ``, again: r2 ? void 0 : { text: A(i2 === 100 ? `ui.kd.reopen100` : i2 === 1 ? `ui.kd.reopen1` : `ui.kd.reopen10`), glyph: `tui-mu-linh-lung`, label: F.item(t), cost: () => n2.cost(i2), go: () => at(this.ctx.w.scene, null, n2, i2, () => {
      n2.cards = null;
    }) } });
  }
  oddsRows() {
    let e2 = this.s, t2 = E(N), n2 = wt(), r2 = C();
    return [...r2.tui.map((r3) => {
      let i2 = r3.id !== e2.hidden && !!t2 && !n2.has(t2);
      return { name: r3.id === e2.hidden ? A(`ui.kd.hidden`) : i2 ? A(`ui.kd.oddsRide`, { name: F.sword(t2) }) : A(`ui.kd.oddsRideAny`), gold: true, pct: Ge(r3.pct), icon: i2 ? `ride/${t2}` : `hud-ride` };
    }), ...r2.tuiMats.map((e3) => {
      let t3 = e3.reward.items?.[0];
      return { name: t3 ? `${F.item(t3.id)} ×${j(t3.qty)}` : A(`ui.kd.lt`), pct: Ge(e3.pct), icon: t3 ? i[t3.id]?.icon ?? `present` : `gems` };
    })];
  }
  oddsNote() {
    return A(`ui.kd.oddsTuiNote`, { blind: l.blind, hidden: l.hidden, price: c.tui, price10: c.tui10 });
  }
  oddsPop(e2) {
    ze(this.ctx.w.scene, ve(e2), A(`ui.kd.oddsTui`, { name: F.kyDuyen(this.s.id) }), this.oddsRows(), this.oddsNote(), 280, 800);
  }
}, At = (e2) => e2.src.by === `seal` ? e2.src.cost : 0, jt = (e2) => ({ sect: N.sect, gender: tt[e2].outfit.gender, realm: N.realm ?? 0, layer: N.layer ?? 1, outfit: tt[e2].outfit.id }), Mt = (e2) => i[Ze(e2)]?.icon ?? `kd-diem`, Nt = (e2) => {
  e2 && (oe.cosView = e2.id, ie(`avatar`, true));
}, Pt = { vuongLam: { text: () => A(`ui.kd.hon.src.vuongLam`, { n: 1 }), go: () => {
  let e2 = b.find((e3) => e3.role === `tower`);
  e2 && I(e2.id);
} }, lyMoUyen: { text: () => A(`ui.kd.hon.src.lyMoUyen`, { n: 1 }), go: () => ie(`activity`, true) }, tieuPham: { text: () => A(`ui.kd.hon.src.tieuPham`, { a: y[1], b: y[2] }), go: () => ie(`activity`, true) }, tuyetKy: { text: () => A(`ui.kd.hon.src.tuyetKy`, { n: 1 }), go: () => ie(`arena`, true) } };
function Ft(e2, t2) {
  let n2 = N.realm ?? 0;
  return f(e2, n2) ? t2 < 1 ? A(`ui.kd.hon.skPick`) : t2 >= 4 ? A(`ui.kd.hon.skMax`) : t2 >= h(n2) ? A(`ui.kd.hon.skCap`, { n: t2 + 1, realm: F.realm(d[t2] ?? 0) }) : A(`ui.kd.hon.skUp`, { n: t2 + 1, cost: j(p[t2] ?? 0) }) : A(`ui.kd.hon.skOpen`, { realm: F.realm(_[e2] ?? 0) });
}
function It(e2, t2, n2, r2, i2, a2) {
  if (n2.slot === `bg`) {
    let r3 = te(`bg/${n2.id}`);
    return t2.add(new J(e2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, r3, { r: me.sm, eager: true })), P(r3);
  }
  if (n2.slot === `frame`) return t2.add(new Z(e2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, k(`frame/${n2.id}`))).loaded;
  if (N.sect) return t2.add(new Te(e2, { abs: { x: (i2 - a2 * 0.95) / 2, y: (a2 - a2 * 1.18) / 2 } }, jt(r2), a2)).ready;
}
var Lt = class extends Le {
  slot;
  art;
  ok;
  lb;
  cost;
  bar;
  go;
  fail;
  key = ``;
  d;
  constructor(e2, t2, n2, r2) {
    let i2 = M.short, a2 = M.narrow, o2 = i2 ? 56 : a2 ? 84 : 112, s2 = i2 ? 44 : a2 ? 66 : 88, c2 = i2 ? `xs` : a2 ? `lg` : `md`;
    super(e2, { gap: i2 ? 2 : 4, pad: i2 ? [5, 4] : [10, 6], grow: 1, basis0: true }, n2, true), this.fail = r2, this.slot = t2;
    let l2 = this.add(new U(e2, { w: o2, h: s2 }));
    this.art = l2.add(new ke(e2, { abs: { x: 0, y: 0 }, w: o2, h: s2 })), this.ok = l2.add(new W(e2, G(a2 ? 16 : 14), `check-mark`, z.jade600)), this.ok.lay.abs = { r: 0, b: 0 }, this.lb = this.add(new K(e2, {}, { px: e2.fs(c2), weight: 800, color: B.title, align: `center` }, 1.1, 0, A(`ui.kd.slot.${t2}`))), this.cost = this.add(new K(e2, {}, { px: e2.fs(c2), weight: 800, color: B.title, align: `center` }, 1.1)), this.bar = this.add(new Q(e2, { w: o2 }, z.gold500, i2 ? 3 : 6)), this.go = this.add(new we(e2, {}, { size: i2 ? `xs` : `sm`, variant: `green`, text: A(`ui.vt.sparkBtn`) }, () => {
      q(), Nt(this.d);
    }));
  }
  set(e2, t2, n2, r2) {
    this.on = n2, this.d = t2;
    let i2 = `${t2.id}|${N.sect}|${N.realm ?? 0}`;
    i2 !== this.key && (this.key = i2, this.art.replace((n3) => It(this.root, n3, t2, e2, this.art.lay.w, this.art.lay.h), this.fail));
    let a2 = $e(t2.id), o2 = At(t2), s2 = t2.slot !== `outfit` || t2.gender === N.appearance?.gender, c2 = !a2 && s2 && o2 > 0 && r2 >= o2;
    this.ok.shown = a2, this.lb.text = A(`ui.kd.slot.${this.slot}`), this.cost.text = a2 ? A(`ui.kd.owned`) : A(`ui.kd.hon.cost`, { n: `${j(Math.min(r2, o2))}/${j(o2)}` }), this.cost.style({ color: a2 ? B.up : fe(r2, o2, false) }), this.bar.set(o2 ? Math.min(1, r2 / o2) : 0), this.cost.shown = this.bar.shown = !c2, this.bar.c.setAlpha(+!a2), this.go.shown = c2;
  }
}, Rt = class {
  root;
  infoLink = null;
  more = () => {
  };
  openMore() {
    this.infoLink && this.more(this.infoLink);
  }
  openWish = () => {
  };
  constructor(e2, t2) {
    let n2 = e2.w, i2 = n2.root, a2 = M.short, o2 = M.narrow, c2 = o2 && !a2, l2 = !o2 && !a2, u2 = (e3, t3, n3) => a2 ? n3 : Ne(i2, c2 ? t3 : e3), d2 = (e3, t3, n3) => a2 ? n3 : Ue(i2, c2 ? t3 : e3), f2 = a2 ? 252 : c2 ? Me(i2) : 500, p2 = (e3, t3 = 800) => ({ px: e3, weight: t3, color: `#ffffff`, halo: z.navy900 }), h2 = new le();
    e2.onDrop(() => h2.done());
    let _2 = `vuongLam`, y2 = null;
    this.root = t2.add(new U(i2, { dir: `col`, align: `stretch`, gap: 6 }));
    let b2 = l2 ? Ie(i2, ``, [0.5, 1], [[0.66, 0], [0.78, 0.5], [0.87, 0.82], [1, 0.86]], true, 1.15) : Ie(i2, ``, [0.5, 0.6], a2 ? [] : [[0.67, 0], [0.74, 0.45], [0.8, 0.82], [1, 0.86]]), x2 = new U(i2, { dir: `row`, align: `center`, gap: d2(16, 7, 6) }), ee2 = x2.add(new He(i2, { h: d2(30, 19, 18), minW: d2(129, 0, 0), justify: `center` }, `gold`, A(`ui.cos.legend`), [0, d2(14, 9, 8)], u2(16, 9.6, i2.fs(`xs`)), d2(15, 9.5, 6))), C2 = x2.add(new U(i2, { dir: `row`, align: `center`, gap: d2(10, 5, 4), shrink: 1 })), w2 = u2(24, 13.5, i2.fs(`xl`)), E2 = C2.add(new K(i2, { shrink: 1 }, p2(w2), 1.2)), ne2 = C2.add(new pe(i2, { shrink: 0 }, p2(u2(18, 12, i2.fs(`md`))), `▼`));
    C2.onTap(() => {
      D.sfx(`click`, { gain: 0.5 }), Ze2();
    });
    let P2 = new ot(i2, Mt(_2), `kd-diem`, (e3) => this.more(e3), { px: u2(16, 12.5, i2.fs(`sm`)), ic: d2(32, 20, 16), plusW: d2(44, 15, 22), plusH: d2(32, 14, 18), pad: c2 ? [d2(0, 3, 3), d2(0, 8, 8)] : [d2(7, 0, 3), d2(15, 0, 8)], rad: d2(24, 10, 8), gap: d2(18, 3, 6) }, c2), oe2 = P2.n, se2 = P2.pts, I2 = P2.buy;
    c2 && se2.style({ color: `#ffffff` });
    let L2 = (e3) => e3 instanceof Ee ? e3 : e3.kids.map(L2).find(Boolean), ce2 = L2(P2), ue2 = new ke(i2, {}), R2 = new ke(i2, {}), fe2 = null, V2 = new K(i2, {}, { ...p2(u2(16, 10.5, i2.fs(`sm`)), 800), align: `center` }, 1.3), H2 = new U(i2, { dir: c2 ? `col` : `row`, align: c2 ? `start` : `center`, gap: d2(18, 0, 8) }), me2 = { px: u2(15, 11.5, i2.fs(`sm`)), ic: d2(30, 25, 16), under: l2 }, he2 = [], ge2 = (e3, t3) => {
      H2.kids.length && !c2 && he2.push(H2.add(new pe(i2, {}, { ...p2(u2(15, 10, i2.fs(`sm`)), 500), color: `rgba(255,255,255,0.75)` }, `│`)));
      let [n3, r2] = rt(i2, e3, me2, (e4) => {
        D.sfx(`click`, { gain: 0.5 }), t3(e4);
      }, c2);
      return H2.add(n3), [n3, r2];
    }, [G2, _e2] = ge2(`scroll-unfurled`, (e3) => this.more(e3)), [, J2] = ge2(`cycle`, () => Qe2()), [, xe2] = ge2(`open-book`, (e3) => it2(e3));
    this.infoLink = G2;
    let Ce2 = new U(i2, {}), Y2 = null, De2 = ``, X2 = d2(373, 197.5, 230), Ae2 = d2(57, 50, 40), Le2 = () => {
      if (Y2 && !a2) {
        let e3 = Y2.lay.h;
        Y2.lay.w = X2, Y2.lay.minW = X2, Y2.lay.h = Ae2, e3 !== Ae2 && Y2.refresh(), Y2.measure();
      }
    }, Re2 = (e3) => {
      let t3 = S(N).pts;
      et(h2, e3, Xe(e3, t3), t3);
    }, ze2 = 0, Be2 = !a2, We2 = new U(i2, { dir: `col`, align: `start` }), Ge2 = 0, Ke2 = ``, $2 = this.root.add(new Ve(i2, { h: f2 }, () => n2.inner(), (t3, n3) => {
      e2.fit(b2, t3, n3);
      let [r2] = e2.edge(), i3 = Oe()[2], o3 = l2 ? Math.max(i3, e2.room() - n3 + i3) : i3, s2 = (e3, t4, n4) => a2 ? n4 : d2(e3, t4, 0) - r2, u3 = (e3, t4, n4) => a2 ? n4 : d2(e3, t4, 0) - o3, f3 = d2(15, 8, 6), p3 = t3 - s2(17, 9, 10) - s2(16, 3.6, 10);
      ee2.measure(), ne2.measure(), P2.measure(), P2.lay.abs = { r: s2(16, 3.6, 10), y: a2 ? f3 : d2(31.3, 29.7, 0) - P2.mh / 2 }, x2.lay.abs = { x: s2(17, 9, 10), y: f3 };
      let m2 = Math.max(60, p3 - P2.mw - d2(16, 6, 8) - ee2.mw - x2.lay.gap - ne2.mw - C2.lay.gap - 2);
      E2.style({ px: w2 });
      let h3 = Pe(E2);
      h3 > m2 + 0.5 && (E2.style({ px: Math.max(w2 * 0.75, w2 * m2 / h3) }), h3 = Pe(E2)), je(E2, h3 <= m2 + 0.5 ? 0 : m2), x2.measure(), a2 || (x2.lay.abs = { x: s2(17, 9, 10), y: d2(30, 25.5, 0) - x2.mh / 2 });
      let g2 = s2(16, 10.5, 10), v2 = u3(34, 9, 6);
      X2 = a2 ? Math.round(Math.min(230, t3 * 0.42)) : d2(373, 197.5, 0), Ae2 = d2(57, 50, 40), Le2(), Ce2.lay = { abs: { r: g2, b: v2 }, w: X2 }, Ce2.measure();
      let y3 = Ce2.mh || Ae2;
      if (V2.setWrap(Math.max(X2, t3 * (c2 ? 0.6 : 0.5))), V2.measure(), V2.lay.abs = { r: Math.max(g2 - d2(4, 4, 0), g2 + (X2 - V2.mw) / 2), b: v2 + y3 + d2(8, 8, 6) }, V2.shown = !Be2, Be2) {
        let e3 = t3 * (c2 ? 0.56 : 0.555), n4 = t3 - e3 - s2(30, 8, 0);
        We2.lay.abs = { x: e3, y: P2.lay.abs.y + P2.mh + d2(40, 26, 0) }, Math.round(n4) !== Math.round(Ge2) && (Ge2 = n4, queueMicrotask(bt2));
      }
      if (c2) {
        for (let e3 of H2.kids) e3.measure();
        H2.lay.gap = Math.max(-6, d2(0, 24.5, 0) - G2.mh);
      }
      H2.measure();
      let S2 = false;
      if (l2 && (H2.lay.dir !== `col` && (ze2 = H2.mw), S2 = s2(20, 0, 8) + ze2 + d2(12, 0, 0) > t3 - g2 - X2, S2 !== (H2.lay.dir === `col`))) {
        H2.lay.dir = S2 ? `col` : `row`, H2.lay.align = S2 ? `start` : `center`, H2.lay.gap = S2 ? d2(4, 0, 0) : d2(18, 0, 8);
        for (let e3 of he2) e3.shown = !S2;
        H2.measure();
      }
      H2.lay.abs = c2 ? { x: s2(0, 9, 0), b: u3(0, 5, 0) } : { x: s2(20, 0, 8), b: S2 ? Math.max(d2(4, 0, 0), v2 + (y3 - H2.mh) / 2) : v2 + (y3 - H2.mh) / 2 };
      let T2 = n3 - (v2 + y3 + d2(8, 8, 6) + (Be2 ? 0 : V2.mh)), D2 = Math.max(x2.lay.abs.y + x2.mh, P2.lay.abs.y + P2.mh) + 6;
      if (a2) {
        let e3 = Math.round(Math.max(80, Math.min(t3 * 0.42, n3 * 0.76, T2 + 10 - 2)));
        R2.lay = { abs: { x: t3 - e3 - 4, y: Math.max(2, T2 + 10 - e3) }, w: e3, h: e3 };
      } else if (Be2) {
        let e3 = d2(44, 48, 0), n4 = Math.round(Math.max(80, Math.min(t3 * (c2 ? 0.55 : 0.48), T2 + d2(60, 70, 0) - e3)));
        R2.lay = { abs: { x: Math.max(0, t3 * (c2 ? 0.28 : 0.3) - n4 / 2), y: e3 }, w: n4, h: n4 };
      } else {
        let e3 = d2(30, 41.6, 0), t4 = Math.round(Math.max(80, Math.min(d2(471, 239, 0), T2 + d2(55, 100, 0) - e3)));
        R2.lay = { abs: { x: s2(383, 126, 0) + (d2(471, 239, 0) - t4), y: e3 }, w: t4, h: t4 };
      }
      fe2 && (fe2.lay = { abs: { x: 0, y: 0 }, w: R2.lay.w, h: R2.lay.h }), ut2 !== _2 && queueMicrotask(bt2);
      let O2 = a2 ? T2 - 2 : n3 + o3 - d2(187.5, 122, 0), te2 = Math.round(Math.max(40, Math.min(a2 ? n3 * 0.5 : d2(279, 175, 0) * (Be2 ? 0.62 : 1), (O2 - D2) / 0.96))), k2 = a2 ? t3 * 0.24 : Be2 ? t3 * (c2 ? 0.2 : 0.42) : s2(247.5, 98.6, 0);
      ue2.lay = { abs: { x: k2 - te2 * 0.475, y: O2 - te2 * 1.02 }, w: te2 * 0.95, h: te2 * 1.18 }, te2 !== vt2 && (vt2 = te2, queueMicrotask(bt2));
    }));
    $2.add(b2), $2.add(R2), $2.add(ue2), Be2 && $2.add(We2), $2.add(x2), $2.add(P2), $2.add(V2), $2.add(Ce2), $2.add(H2), $2.fill = Fe(e2, new U(i2, {}), 6, true), this.more = (e3) => {
      let t3 = _2, i3 = tt[t3], a3 = Je(t3), o3 = y2 ?? a3?.slot ?? `outfit`, c3 = i3.items.find((e4) => e4.slot === o3);
      st(n2.scene, e3, { title: A(`ui.kd.hon.title`), lore: A(`ui.kd.hon.note`, { pts: 2 }), rules: [], build: (e4, n3, i4) => {
        let a4 = ct(n3, e4, `${F.cos(c3.id)} · ${A(`ui.kd.slot.${o3}`)}`);
        a4.add(new K(n3, {}, { px: n3.fs(`xs`), weight: 500, color: B.body }, 1.45, 0, F.cosDesc(c3.id))).setWrap(i4), a4.add(new K(n3, {}, { px: n3.fs(`xs`), weight: 600, color: B.up }, 1.45, 0, [...de(s(c3)), A(`ui.kd.points`, { n: r[c3.tier] ?? 0 })].join(` · `))).setWrap(i4), $e(c3.id) && a4.add(new U(n3, { dir: `row` })).add(new be(n3, {}, { text: A(`ui.kd.owned`), tone: `success`, icon: `check-mark` }));
        let l3 = e4.add(new U(n3, { dir: `row`, align: `center`, gap: 8 }));
        l3.add(new Ee(n3, Mt(t3), 22)), l3.add(new K(n3, { shrink: 1 }, { px: n3.fs(`sm`), weight: 700, color: B.link }, 1.45, 0, A(`ui.kd.hon.free`, { src: Pt[t3].text() }))).setWrap(i4 - 50), l3.add(new pe(n3, { shrink: 0 }, { px: n3.fs(`md`), weight: 800, color: B.link }, `›`)), l3.onTap(() => {
          q(), Pt[t3].go();
        });
      } });
    };
    let Ze2 = () => {
      let e3 = T(ae.sec);
      _t(n2.scene, { title: A(`ui.kd.hon.title`), icon: `sparkles`, w: [900, 357], gap: [12, 8], pad: [[0, 0], [0, 0], [13, 9], [0, 0]] }, (t3, r2, i3) => {
        let a3 = M.narrow, o3 = Ue(r2, gt([14, 6])), s2 = i3 - 2 * o3, c3 = t3.add(new ke(r2, { w: i3, h: yt(i3), shrink: 0 })), l3 = Ue(r2, gt([9, 4])), u3 = Math.floor((s2 - 3 * l3) / 4), d3 = Math.round(u3 * (a3 ? 1.42 : 1.15)), f3 = t3.add(new U(r2, { dir: `row`, gap: l3, justify: `center`, pad: [0, o3, Ue(r2, gt([4, 2])), o3] })), p3 = (e4) => tt[e4].items.filter((e5) => [`frame`, `bg`, `outfit`].includes(e5.slot) && $e(e5.id)).length, m2 = v.map((e4) => [e4, f3.add(new mt(r2, u3, d3, { bg: te(`bg/${tt[e4].bg.id}`), look: N.sect ? jt(e4) : null }, F.cos(tt[e4].outfit.id), () => h3(e4), { pic: [0.7, 0.66], px: [14.5, 11.5] }))]), h3 = (t4) => {
          t4 !== _2 && (_2 = t4, y2 = null, bt2());
          for (let [n3, r3] of m2) r3.set(n3 === t4, false, ``, p3(n3) >= 3, { count: `${p3(n3)}/3`, hot: e3 === n3 ? A(`ui.kd.tab.xam`) : `` });
          let a4 = tt[t4], o4 = [`frame`, `bg`, `outfit`].map((e4) => a4.items.find((t5) => t5.slot === e4)).filter((e4) => !!e4);
          c3.replace((n3) => Promise.all(ft(r2, n3, i3, { bg: O(`bg/${a4.bg.id}`), tag: A(`ui.cos.legend`), icon: `icon/${Mt(t4)}`, hot: e3 === t4 ? A(`ui.kd.tab.xam`) : ``, name: F.cos(a4.outfit.id), lines: [`${A(`ui.kd.wishOwned`, { n: p3(t4), max: 3 })} · ${A(`ui.kd.hon.cost`, { n: j(nt(t4)) })}`], art: (e4, n4, i4) => {
            let a5 = Math.min(i4 * 1.05, n4 * 0.46);
            return e4.add(new Z(r2, { abs: { x: Math.max(0, n4 * 0.22 - a5 / 2), y: i4 - a5 }, w: a5, h: a5 }, k(`cutin/${t4}`), { pos: [0.5, 0] })).loaded;
          }, cells: o4.map((e4) => ({ art: (n4, i4, a5) => {
            It(r2, n4, e4, t4, i4, a5);
          }, have: $e(e4.id), tip: `${F.cos(e4.id)} · ${A(`ui.kd.slot.${e4.slot}`)}` })) })), (e4) => n2.crash(e4)), r2.dirty();
        };
        h3(_2);
      });
    };
    this.openWish = Ze2;
    let Qe2 = () => {
      let e3 = _2, t3 = tt[e3], r2 = [], i3 = null, a3 = () => {
        let n3 = nt(e3), a4 = Je(e3), o3 = y2 ?? a4?.slot ?? `outfit`;
        i3 && (i3.text = A(`ui.kd.wishOwned`, { n: t3.items.filter((e4) => $e(e4.id)).length, max: t3.items.length }));
        for (let i4 of r2) i4.set(e3, t3.items.find((e4) => e4.slot === i4.slot), i4.slot === o3, n3), i4.root.dirty();
      };
      ht(n2.scene, { title: `${A(`ui.kd.hon.setHead`)} · ${F.cos(t3.outfit.id)}`, glyph: Mt(e3), sub: A(`ui.kd.hon.rate`, { pts: 2 }), n: 3, pts: () => A(`ui.kd.hon.cost`, { n: j(nt(e3)) }), cards: (e4) => r2 = [`frame`, `bg`, `outfit`].map((t4) => new Lt(e4, t4, () => {
        y2 = t4, a3();
      }, (e5) => n2.crash(e5))), foot: (e4, t4, n3) => {
        i3 = pt(t4, e4, n3, [15, 11], ``);
      }, paint: a3 });
    }, it2 = (e3) => {
      let t3 = m.find((e4) => e4.legend === _2), r2 = g(N, t3.id);
      ye(n2.scene, ve(e3), { title: A(`ui.kd.hon.skHead`), icon: t3.icon, width: 380, place: `side`, cloud: false, tail: true }, (e4, n3, i3, a3) => {
        let o3 = e4.add(new U(i3, { dir: `row`, align: `center`, gap: 10 }));
        o3.add(new W(i3, 56, t3.icon, void 0, false, true));
        let s2 = o3.add(new U(i3, { dir: `col`, align: `stretch`, gap: 3, grow: 1, shrink: 1 }));
        s2.add(new K(i3, {}, { px: i3.fs(`lg`), weight: 800, color: B.title }, 1.25, 0, F.skill(t3.id))).setWrap(a3 - 66);
        let c3 = s2.add(new U(i3, { dir: `row`, align: `center`, gap: 6 }));
        c3.add(new Q(i3, { grow: 1, minW: 30 }, z.sky500, 5)).set(r2 / 4), c3.add(new pe(i3, {}, { px: i3.fs(`sm`), weight: 700, color: B.body }, A(`ui.kd.hon.skTier`, { n: r2, max: 4 }))), e4.add(new K(i3, {}, { px: i3.fs(`sm`), weight: 600, color: B.body }, 1.4, 0, Ft(t3.id, r2))).setWrap(a3), n3.add(new we(i3, {}, { variant: `line`, icon: `open-book`, text: A(`ui.win.skills`) }, () => {
          q(), ie(`skills`, true);
        }));
      });
    }, at2 = ``, lt2 = ``, ut2 = ``, vt2 = a2 ? 118 : 260, bt2 = () => {
      if (!this.root.c.active) return;
      let e3 = S(N).pts, t3 = tt[_2], r2 = nt(_2);
      b2.src(O(`bg/${t3.bg.id}`)), E2.text = F.cos(t3.outfit.id), ee2.tx.text = A(`ui.cos.legend`), _e2.text = A(`ui.kd.detail`), J2.text = A(`ui.kd.hon.setHead`), xe2.text = A(`ui.kd.hon.skHead`), ce2.name(Mt(_2)), oe2.text = A(`ui.kd.hon.cost`, { n: j(r2) }), se2.text = `${j(e3)} ${A(`ui.kd.ptsShort`)}`, I2.set({ text: ``, tip: A(`ui.kd.hon.free`, { src: Pt[_2].text() }), ...a2 ? {} : { px: u2(20, 14, 0) } });
      let o3 = `${_2}|${N.sect}|${N.realm ?? 0}|${vt2}`;
      if (o3 !== at2) {
        at2 = o3;
        let e4 = jt(_2), r3 = vt2, s3 = t3.items.find((e5) => e5.slot === `frame`), [l4, u3, d3] = a2 ? [1, 0, -0.01] : c2 ? [0.89, 0.06, -0.123] : [0.98, 0.041, -0.075], f4 = r3 * l4;
        ue2.replace((t4) => {
          if (!e4.sect) return;
          let n3 = s3 ? t4.add(new Z(i2, { abs: { x: r3 * (0.475 + u3) - f4 / 2, y: r3 * d3 }, w: f4, h: f4 }, k(`frame/${s3.id}`))) : null, a3 = t4.add(new Te(i2, { abs: { x: 0, y: 0 } }, e4, r3, 0, void 0, { cosmeticsOnly: true, frame: () => [$2, 0, 0, $2.w, $2.h], ceil: () => x2 }));
          return a3.breathe(400), Promise.all([a3.ready, n3?.loaded]);
        }, (e5) => n2.crash(e5));
      }
      if (R2.lay.w && ut2 !== _2) {
        ut2 = _2;
        let e4 = _2;
        R2.replace((t4) => (fe2 = t4.add(new Z(i2, { abs: { x: 0, y: 0 }, w: R2.lay.w, h: R2.lay.h }, k(`cutin/${e4}`), { pos: [0.5, 0] }))).loaded, (e5) => n2.crash(e5));
      }
      let s2 = Je(_2);
      if (V2.text = [s2 ? A(`ui.kd.hon.nextLine`, { slot: A(`ui.kd.slot.${s2.slot}`), n: `${j(Math.min(r2, At(s2)))}/${j(At(s2))}` }) : A(`ui.kd.hon.done`), A(`ui.kd.hon.rate`, { pts: 2 })].join(` · `), Be2 && Ge2) {
        let e4 = y2 ?? s2?.slot ?? `outfit`, n3 = [`frame`, `bg`, `outfit`].map((e5) => t3.items.find((t4) => t4.slot === e5)).filter((e5) => !!e5), r3 = [_2, n3.map((e5) => +$e(e5.id)).join(``), e4, V2.text, re.locale, Math.round(Ge2), N.sect].join(`|`);
        if (r3 !== Ke2) {
          Ke2 = r3;
          let t4 = _2;
          dt(i2, We2, { tag: A(`ui.cos.legend`), icon: `icon/${Mt(t4)}`, line: V2.text.replace(A(`ui.kd.hon.rate`, { pts: 2 }), A(`ui.kd.hon.rate`, { pts: 2 }).replace(/ /g, ` `)), w: Ge2, cell: [100, 100], cells: n3.map((n4) => ({ art: (e5, r4, a3) => {
            It(i2, e5, n4, t4, r4, a3);
          }, have: $e(n4.id), on: n4.slot === e4, tap: () => {
            y2 = n4.slot, bt2();
          } })) }), $2.replace();
        }
      }
      let l3 = Xe(_2, e3), f3 = s2 && !qe(_2) ? `open` : l3 < 1 ? `lack` : s2 ? `fill` : `swap`, p3 = f3 === `open` ? A(`ui.kd.hon.open`) : f3 === `fill` ? l3 < Ye(_2) ? A(`ui.kd.hon.fillMax`, { n: j(l3) }) : A(`ui.kd.hon.fill`, { n: j(l3) }) : A(`ui.kd.hon.swap`, { n: j(Math.max(1, l3)), pts: j(Math.max(1, l3) * 2) }), m2 = `${f3}|${p3}|${_2}`;
      if (m2 !== De2) {
        De2 = m2, Y2 && Ce2.remove(Y2);
        let e4 = _2, t4 = { size: a2 ? M.ctl : `lg`, variant: `gold`, icon: c2 ? void 0 : f3 === `open` ? `y-lenh` : Mt(e4), iconSize: a2 ? void 0 : d2(30, 0, 0), text: p3, px: u2(22, 16.5, i2.fs(`md`)) }, n3 = a2 ? { w: X2 } : { h: Ae2 };
        Y2 = Ce2.add(f3 === `fill` && l3 > 10 ? new Se(i2, n3, { ...t4, confirm: A(`ui.kd.hon.confirm`, { pts: j(l3 * 2) }) }, () => Re2(e4)) : new we(i2, n3, t4, () => f3 === `open` ? Nt(Je(e4)) : Re2(e4))), Le2();
      }
      Y2.set({ busy: h2.at(_2), disabled: f3 === `lack`, reason: A(`ui.kd.hon.lack`, { need: j(2), have: j(e3) }) });
      let g2 = [E2.text, oe2.text, se2.text, V2.text, ut2, ee2.tx.text, _e2.text, J2.text, xe2.text].join(`|`);
      g2 !== lt2 && (lt2 = g2, $2.replace());
    };
    e2.watch(bt2);
  }
}, zt = { id: `kyDuyen`, title: () => A(`ui.win.kyDuyen`), icon: `ky-duyen`, width: 920, bleed: true, phoneFrame: 634, get tall() {
  return M.dev === `tablet`;
}, get maxHeight() {
  return M.dev === `tablet` ? 760 : void 0;
}, make: Ht }, Bt = () => {
  let e2 = Oe();
  return !M.narrow && !M.short ? [e2[0] + 5, e2[1], e2[2], e2[3]] : e2;
}, Vt = class extends V {
  cover;
  constructor(e2) {
    super(e2.root, { dir: `col`, align: `stretch` }, ``, null), this.cover = this.add(new V(e2.root, { abs: { x: 0, y: 0 } }, `kd-pin`, { r: 0, fill: z.sky50 }));
  }
  arrange(e2, t2, n2, r2) {
    let [i2, , , a2] = Bt();
    this.cover.lay.abs = { x: -a2, y: -i2 }, this.cover.lay.w = n2 + a2 * 2, this.cover.lay.h = r2 + i2, this.cover.measure(), super.arrange(e2, t2, n2, r2);
  }
  placeY(e2) {
    super.placeY(e2), this.cover?.c.setVisible(e2 > this.y + 0.5);
  }
};
function Ht(t2) {
  let n2 = t2.root;
  t2.onOpen(() => {
    L(`shopInfo`, {}), L(`walletGet`, {});
  }), t2.body.content.lay.pad = Bt();
  let r2 = t2.body.content.add(new U(n2, { dir: `col`, align: `stretch`, grow: 1 })), i2 = r2.add(new Vt(t2)), a2 = (e2, t3 = false) => [[`xam`, A(`ui.kd.tab.xam`), { icon: `ky-duyen-thiem`, badge: e2 }], [`tui`, A(`ui.kd.tab.tui`), { icon: `tui-mu-linh-lung` }], [`hon`, A(`ui.kd.tab.hon`), { icon: `an-vuong-lam` }], [`thu`, A(`ui.kd.tab.thu`), { icon: `paw-heart`, badge: t3 }]], o2 = i2.add(new xe(n2, {}, { items: a2(false), value: ``, rule: false }, (e2) => f2(e2))), s2 = false;
  t2.scene.events.once(`postupdate`, () => {
    s2 = true;
    let e2 = oe.kdTab;
    e2 && (oe.kdTab = ``, f2(e2)), u2 && (o2.value = u2.tab);
  }), t2.body.pin(i2);
  let c2 = r2.add(new U(n2, { dir: `col`, align: `stretch`, grow: 1 })), l2 = /* @__PURE__ */ new Map(), u2 = null, d2 = (e2) => {
    let t3 = l2.get(e2);
    t3 && (l2.delete(e2), t3.ctx.drop(), c2.c.active && c2.remove(t3.node));
  }, f2 = (e2) => ge(n2, () => {
    if (u2?.tab === e2) return;
    u2 && (u2.pos = t2.body.pos, u2.ctx.sleep(), u2.node.shown = false);
    let r3 = l2.get(e2);
    if (r3) l2.delete(e2), l2.set(e2, r3), u2 = r3, r3.node.shown = true, r3.ctx.wake(), t2.body.restore(r3.pos);
    else {
      let r4 = c2.add(new U(n2, { dir: `col`, align: `stretch`, grow: 1 })), a3 = new Be(t2);
      for (a3.room = () => t2.bodyMax() - i2.mh, a3.edge = () => {
        let [e3, t3, n3] = Bt();
        return [t3, i2.mh + e3, n3 + 48];
      }, u2 = { ctx: a3, tab: e2, node: r4, pos: 0, view: a3.nap.run(() => e2 === `xam` ? new Ct(a3, r4) : e2 === `tui` ? new kt(a3, r4) : e2 === `thu` ? new St(a3, r4) : new Rt(a3, r4)) }, l2.set(e2, u2); l2.size > De(); ) d2(l2.keys().next().value);
      t2.body.toStart();
    }
    s2 && (o2.value = e2);
  });
  t2.onDispose(() => {
    for (let e2 of [...l2.keys()]) d2(e2);
    u2 = null;
  }), f2(`xam`), t2.watch(() => {
    let t3 = oe.kdTab;
    t3 && s2 && e(() => {
      oe.kdTab = ``, queueMicrotask(() => f2(t3));
    });
  }), t2.watch(() => {
    o2.items = a2(w(N, ae.sec), ee(N, ae.sec));
  }), t2.scene.data.set(`kd`, { tab: (e2) => f2(e2), draw: (e2) => {
    let t3 = u2?.view;
    (t3 instanceof Ct || t3 instanceof kt || t3 instanceof St) && t3.run.draw(e2);
  }, wish: () => {
    let e2 = u2?.view;
    (e2 instanceof Ct || e2 instanceof Rt || e2 instanceof St) && e2.openWish();
  }, tap: () => {
    let e2 = u2?.view;
    (e2 instanceof Ct || e2 instanceof kt || e2 instanceof St) && e2.tapReveal();
  }, odds: () => {
    let e2 = u2?.view;
    (e2 instanceof Ct || e2 instanceof kt || e2 instanceof St) && e2.openOdds();
  }, more: () => {
    u2?.view?.openMore?.();
  }, spark: () => {
    u2?.view?.openSpark?.();
  }, buy: () => {
    u2?.view?.openBuy?.();
  } });
}
export { zt as win };
