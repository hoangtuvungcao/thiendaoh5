// Thiên Kiếp Lục — src/game/core/xam.kd.js
import { tn as e, xt as t } from "../data/nguyenThan.kd.js";
import { Cp as n, El as r, Ep as i, Ia as a, Ml as o, Mu as s, Nu as c, Op as l, Qs as u, Tp as d, Tu as f, gp as p, ku as m, lp as h, qf as g, ql as _, su as v, vu as y } from "../data/maps.kd.js";
import { Ar as b, Ju as x, Vi as ee } from "../data/tongVan.kd.js";
import { cu as S } from "../data/tinhVuc.kd.js";
import { A as C, C as w, F as T, H as E, I as te, J as D, K as O, M as k, P as A, R as ne, U as j, W as re, _ as M, c as ie, g as N, j as P, l as F, n as ae, o as oe, p as se, q as ce, t as le, u as ue, x as I, z as de } from "../data/kyDuyen.kd.js";
import { t as fe } from "./audio.js";
import { a as pe, c as L, i as me, n as R, o as z } from "../data/artIndex.kd.js";
import { S as he, _ as B, d as V, r as ge, v as H } from "./t.kd.js";
import { c as _e, r as U } from "./session.js";
import { l as W } from "../engine/tex.kd.js";
import { f as ve, p as ye } from "./windows.kd.js";
import { t as G } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { a as K } from "./indexClient.kd.js";
import { h as be, n as xe } from "../data/reward.kd.js";
import { o as Se } from "../network/net.kd.js";
import { i as Ce } from "../engine/dpr.js";
import { l as we, p as Te } from "../hud/faces.kd.js";
import { C as Ee, g as De } from "../ui/copy.kd.js";
import { B as Oe } from "./assets.kd.js";
import { Z as q, at as ke, et as J, i as Ae, lt as je, n as Me, nt as Ne, r as Y, ut as Pe } from "../ui/node.kd.js";
import { r as Fe } from "../ui/parts.kd.js";
import { I as Ie } from "../ui/layout.kd.js";
import { F as Le, M as X, N as Re, S as ze, c as Be, y as Ve } from "../ui/pop.kd.js";
import { a as He } from "../ui/scroll.kd.js";
import { B as Ue, _ as We, n as Ge, t as Ke, v as qe } from "../ui/controls.kd.js";
import { Bt as Je, Kt as Ye, Lt as Xe, Z as Ze, rt as Qe, st as $e, xt as et } from "../ui/window.kd.js";
import { bi as tt, i as nt, li as rt, ui as it } from "../data/item.kd.js";
import { n as at, t as Z } from "./art.kd.js";
import { t as ot } from "../data/money.kd.js";
import { a as st, t as ct } from "../data/reward.kd2.js";
import { n as lt, r as ut } from "../ui/plate.kd.js";
import { d as dt, o as ft, p as pt } from "../engine/char.kd.js";
import { st as mt } from "../data/companion.kd.js";
import { C as ht } from "../ui/social.kd.js";
import { _ as gt, c as _t, d as vt, f as yt, g as bt, h as xt, i as St, l as Ct, m as wt, o as Tt, s as Et, u as Q, v as Dt } from "../ui/parts.kd2.js";
import { C as Ot, E as kt, S as At, _ as jt, a as Mt, g as Nt, i as Pt, n as Ft, v as It, w as Lt, x as Rt, y as zt } from "./kd.kd.js";
import { a as Bt, c as Vt, i as Ht, l as Ut, n as Wt, o as Gt, s as Kt, t as qt } from "./act.js";
import { a as Jt, c as Yt, d as Xt, f as Zt, h as Qt, i as $t, m as en, n as tn, o as nn, p as rn, r as $, s as an, t as on, u as sn } from "./pops.kd.js";
import { n as cn, t as ln } from "./reveal.kd.js";
var un = u.vanThuHuong?.icon ?? `paw-heart`, dn = () => R(z(`bg/kd-vanThu`) ? `bg/kd-vanThu` : `bg/${v[0].bg}`), fn = dn;
function pn(e2, t2) {
  let n2 = mn();
  wt(e2, He(t2), B(`ui.vt.oddsTitle`), n2.rows, n2.note, 300, 700, n2.extra);
}
function mn() {
  let e2 = de(), t2 = ce(U), n2 = JSON.stringify(e2.paid) === JSON.stringify(e2.free), r2 = (e3) => {
    let t3 = e3.reward.items?.[0];
    return { name: t3 ? `${G.item(t3.id)} ×${V(t3.qty)}` : `${B(`ui.kd.lt`)} ${V(e3.reward.linhThach ?? 0)}`, pct: At(e3.pct), icon: t3 ? u[t3.id]?.icon ?? `present` : `gems` };
  }, i2 = [{ name: G.companion(t2), gold: true, pct: At(e2.than), icon: `paw-heart` }, ...e2.di.map((e3) => ({ name: G.companion(e3.sp), gold: true, pct: At(e3.pct), icon: `paw-heart` })), ...e2.paid.map((e3) => n2 ? r2(e3) : { ...r2(e3), name: `${r2(e3).name} · ${B(`ui.vt.paidPool`)}` })];
  n2 || i2.push(...e2.free.map((e3) => ({ ...r2(e3), name: `${r2(e3).name} · ${B(`ui.vt.freePool`)}` })));
  let a2 = O(U);
  return { rows: i2, note: gn(), extra: { groups: [`${B(`ui.companion.tier.than`)} · ${B(`ui.companion.tier.di`)}`, B(`ui.kd.grpNormal`)], pity: { text: B(`ui.vt.pity`, { n: Math.max(1, 200 - a2.pity), name: G.companion(t2) }), done: a2.pity, max: 200 }, facts: [[`kd-diem`, B(`ui.vt.factPts`, { n: V(50) })], [ot.ngoc, B(`ui.kd.factPrice`, { p: V(y.thu), p10: V(y.thu10) })]] } };
}
var hn = () => [[`paw-heart`, gn()]], gn = () => B(`ui.vt.rules`, { pity: 200, pityDi: 20, spark: 50, price: y.thu, price10: y.thu10, free: 80, dupDi: m.di, dupThan: m.than, sparkThan: c, thanWeek: 3 }), _n = (t2) => e[h[t2]?.element ?? `kim`]?.color ?? q.gold300, vn = (e2) => `${mt(e2)} · ${B(`ui.companion.role.${h[e2].role}`)} · ${B(`ui.vt.element`, { el: G.element(h[e2].element) })}`, yn = (e2) => [`${G.petInnate(e2)}${ge()}${G.petInnateDesc(e2)}`, ...h[e2]?.ult ? [`${G.petUlt(e2)}${ge()}${G.petUltDesc(e2)}`] : []], bn = class extends Y {
  halo;
  art;
  tw = [];
  mode = `idle`;
  hue = q.gold300;
  constructor(e2) {
    super(e2, {}), this.halo = this.add(new ze(e2, { abs: { x: 0, y: 0 } }, (e3, t2, n2, r2) => {
      let i2 = e3.createRadialGradient(n2 / 2, r2 * 0.62, 0, n2 / 2, r2 * 0.62, Math.min(n2, r2) / 2);
      i2.addColorStop(0, je(`#ffffff`, 0.75)), i2.addColorStop(0.45, je(this.hue, 0.45)), i2.addColorStop(1, je(this.hue, 0)), e3.fillStyle = i2, e3.fillRect(0, 0, n2, r2);
    })), this.art = this.add(new Z(e2, { abs: { x: 0, y: 0 } }, ``, { shadows: [[4, 6, `rgba(18, 38, 74, 0.3)`]] })), this.c.once(`destroy`, () => this.stop());
  }
  show(e2) {
    this.art.src(Pt(e2)), this.hue = _n(e2), this.halo.update(e2);
  }
  showArt(e2) {
    this.art.src(R(L(e2) ? `${e2}.big` : e2)), this.hue = q.gold300, this.halo.update(e2);
  }
  fit(e2, t2) {
    this.halo.lay = { abs: { x: 0, y: 0 }, w: e2, h: t2 };
    let n2 = Math.min(e2, t2) * 0.96;
    this.art.lay = { abs: { x: (e2 - n2) / 2, y: t2 - n2 }, w: n2, h: n2 };
  }
  stop() {
    for (let e2 of this.tw) e2.remove();
    this.tw = [];
  }
  set phase(e2) {
    if (e2 === this.mode || (this.mode = e2, this.stop(), Dt(this.art), Dt(this.halo), Ce() || e2 !== `shake`)) return;
    let t2 = { f: 0 }, n2 = { f: 0 };
    this.tw.push(this.scene.tweens.add({ targets: t2, f: 1, duration: 140, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => Dt(this.art, { tx: -2 + 4 * t2.f, ox: 0.5, oy: 1 }) })), this.tw.push(this.scene.tweens.add({ targets: n2, f: 1, duration: 480, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => Dt(this.halo, { sx: 1 + 0.08 * n2.f, sy: 1 + 0.08 * n2.f, a: 0.75 + 0.25 * n2.f }) }));
  }
}, xn = (e2) => !!U.pets?.list.some((t2) => t2.sp === e2), Sn = class {
  root;
  ctx;
  run = new Ft(`thu`, (e2) => Lt(e2));
  reveal = new cn(() => this.run, () => this.root.c.active, (e2) => this.openReveal(e2));
  oddChip = null;
  constructor(e2, t2) {
    this.ctx = e2;
    let r2 = e2.w, i2 = r2.root, o2 = H.short, s2 = H.narrow;
    e2.onDrop(() => {
      this.run.done(), this.reveal.close();
    }), this.root = t2.add(new Y(i2, { dir: `col`, align: `stretch`, gap: 6 }));
    let c2 = s2 && !o2, l2 = !s2 && !o2, u2 = (e3, t3, n2) => o2 ? n2 : vt(i2, c2 ? t3 : e3), d2 = (e3, t3, n2) => o2 ? n2 : Q(i2, c2 ? t3 : e3), f2 = o2 ? 252 : c2 ? _t(i2) : 500, p2 = (e3, t3 = 800) => ({ px: e3, weight: t3, color: `#ffffff`, halo: q.navy900 }), m2 = o2 ? `` : `art/kd-vanthu-tam-${c2 ? `m` : `d`}`, h2 = !!m2 && z(m2), g2 = h2 && c2, _2 = xt(i2, h2 ? R(m2) : dn(), g2 || h2 ? [0, 0.5] : [c2 ? 0.62 : 0, 0.62], o2 ? [] : c2 ? [[0, 0.45], [0.08, 0.35], [0.3, 0], [0.69, 0], [0.75, 0.5], [0.82, 0.66], [0.86, 0.8], [1, 0.86]] : [[0, 0.5], [0.2, 0.25], [0.36, 0], [0.64, 0], [0.7, 0.3], [0.775, 0.6], [0.86, 0.8], [1, 0.86]], true, g2 ? 1.05 : 1), v2 = new Y(i2, { dir: `col`, align: `start`, gap: d2(3, 6, 2) }), y2 = v2.add(new Y(i2, { dir: `row`, align: `center`, gap: d2(10, 6, 6) })), x2 = y2.add(new X(i2, { shrink: 1 }, p2(u2(36, 21.5, i2.fs(`xl`))), 1.2)), S2 = y2.add(new Me(i2, { shrink: 0 }, p2(u2(26, 15, i2.fs(`md`))), `▼`));
    y2.onTap(() => {
      fe.sfx(`click`, { gain: 0.5 }), this.aimPop();
    });
    let C2 = v2.add(new X(i2, {}, p2(u2(16.5, 11.2, i2.fs(`xs`)), 700), 1.35)), w2 = new Wt(i2, un, `kd-diem`, (e3) => this.buyPop(e3), { px: u2(20, 11.6, i2.fs(`sm`)), ic: d2(31, 20, 16), plusW: d2(44, 20, 22), plusH: d2(32, 18, 18), pad: c2 ? [d2(0, 3, 3), d2(0, 16, 8)] : [d2(9, 0, 3), d2(15, 0, 8)], rad: d2(26, 14, 8), gap: d2(16, 3, 6) }, c2), T2 = w2.n, E2 = w2.pts, te2 = w2.buy;
    c2 && E2.style({ color: `#ffffff` });
    let D2 = new bn(i2);
    D2.onTap(() => this.infoPop(D2, ce(U)));
    let k2 = new Z(i2, { abs: { x: 0, y: 0 } }, R(`icon/festival-censer`), { shadows: [[4, 6, Pe(0.3)]] });
    k2.shown = c2 && !h2;
    let A2 = new X(i2, {}, { ...p2(u2(17, 12.2, i2.fs(`xs`))), color: q.gold300, align: `right` }, 1.3);
    A2.onTap(() => {
      ne(U, K.sec) || (ye.activityTab = `daily`, ve(`activity`, true));
    });
    let j2 = new X(i2, {}, { ...p2(u2(17, 12, i2.fs(`xs`)), 700), align: `right` }, 1.3), re2 = o2 ? void 0 : { px: u2(22, 15.4, 0), cpx: u2(22, 15, 0), pic: d2(26, 18, 0) }, M2 = new qt(i2, false, un, G.item(n), re2), ie2 = new qt(i2, true, un, G.item(n), re2);
    M2.btn.press(() => ne(U, K.sec) ? this.run.draw(1, true) : this.run.draw(1)), ie2.btn.press(() => this.run.draw(10));
    let N2 = new Y(i2, { dir: c2 ? `col` : `row`, align: c2 ? `start` : `center`, gap: d2(13, 6, 8) }), P2 = { px: u2(15, 12.2, i2.fs(`sm`)), ic: d2(30, 18, 16), under: l2 }, F2 = (e3, t3, n2 = true) => {
      n2 && !c2 && N2.add(new Me(i2, {}, { ...p2(P2.px, 500), color: `rgba(255,255,255,0.75)` }, `│`));
      let [r3, a2] = Bt(i2, e3, P2, (e4) => {
        fe.sfx(`click`, { gain: 0.5 }), t3(e4);
      }, c2);
      return [N2.add(r3), a2];
    }, [oe2, se2] = F2(`scroll-unfurled`, (e3) => this.more(e3), false), [, le2] = F2(`cycle`, () => this.sparkPop()), [, ue2] = F2(`calendar`, (e3) => this.logPop(e3)), [I2, de2] = c2 ? F2(`knapsack`, () => ve(`inventory`, true), false) : Bt(i2, `knapsack`, P2, () => {
      fe.sfx(`click`, { gain: 0.5 }), ve(`inventory`, true);
    });
    this.oddChip = oe2;
    let pe2 = 0, L2 = !o2, me2 = new Y(i2, { dir: `col`, align: `start` }), ge2 = 0, _e2 = ``, W2 = this.root.add(new Tt(i2, { h: f2 }, () => r2.inner(), (t3, n2) => {
      e2.fit(_2, t3, n2);
      let r3 = o2 ? 0 : e2.edge()[0], a2 = o2 ? 10 : d2(23, 14, 0) - r3, s3 = d2(14, 16, 6);
      w2.measure(), S2.measure(), w2.lay.abs = { r: o2 ? 10 : d2(9, 5, 0) - r3, y: d2(11, 13, 6) }, v2.lay.abs = { x: a2, y: s3 };
      let u3 = Math.max(80, t3 - a2 - w2.mw - d2(24, 12, 22)), f3 = Math.max(60, u3 - S2.mw - d2(10, 6, 6));
      gt(x2, yt(x2) <= f3 + 0.5 ? 0 : f3), yt(C2) <= u3 ? gt(C2, 0) : qe(C2, u3), v2.measure(), N2.measure();
      let p3 = d2(73.5, 52, Ct(i2)), m3 = d2(14, 8, 8), h3 = d2(22, 6, 6), g3 = o2 ? 10 : d2(13, 5, 0) - r3, y3 = c2 ? Math.min(d2(0, 122, 0), (t3 - g3 - (a2 + N2.mw + d2(0, 10, 0)) - m3) / 2) : o2 ? Math.min(150, (t3 * 0.6 - m3) / 2) : d2(218, 0, 0);
      M2.size(y3, p3), ie2.size(y3, p3), ie2.lay.abs = { r: g3, b: h3 }, M2.lay.abs = { r: g3 + y3 + m3, b: h3 };
      let b2 = y3 * 2 + m3, ee2 = o2 ? g3 : d2(55, 13, 0) - r3;
      if (j2.setWrap(b2), j2.measure(), j2.lay.w = b2, A2.setWrap(b2), A2.measure(), A2.lay.w = b2, j2.shown = !L2, j2.lay.abs = { r: ee2, b: h3 + p3 + d2(10.5, 11, 4) }, A2.lay.abs = { r: ee2, b: h3 + p3 + d2(10.5, 11, 4) + (L2 ? 0 : j2.mh + d2(10, 5, 2)) }, L2) {
        let e3 = t3 * (c2 ? 0.56 : 0.55), n3 = t3 - e3 - (c2 ? d2(0, 8, 0) : d2(9, 5, 0) - r3);
        me2.lay.abs = { x: e3, y: d2(11, 13, 6) + w2.mh + d2(16, 12, 0) }, Math.round(n3) !== Math.round(ge2) && (ge2 = n3, queueMicrotask(() => this.sync()));
      }
      if (l2) {
        N2.lay.dir !== `col` && (pe2 = N2.mw);
        let e3 = d2(28, 0, 0) - r3 + pe2 + d2(10, 0, 0) > t3 - g3 - y3 * 2 - m3;
        if (e3 !== (N2.lay.dir === `col`)) {
          N2.lay.dir = e3 ? `col` : `row`, N2.lay.align = e3 ? `start` : `center`, N2.lay.gap = e3 ? d2(4, 0, 0) : d2(13, 6, 8);
          for (let t4 of N2.kids) t4 instanceof Me && (t4.shown = !e3);
          N2.measure();
        }
      }
      N2.lay.abs = c2 ? { x: d2(0, 12.5, 0) - r3, b: d2(0, 0, 0) } : { x: o2 ? 8 : d2(28, 0, 0) - r3, b: Math.max(2, h3 + (p3 - N2.mh) / 2 - d2(16, 0, 0)) }, c2 || (I2.measure(), I2.lay.abs = { x: N2.lay.abs.x, b: N2.lay.abs.b + N2.mh + d2(6, 0, 4) });
      let T3 = s3 + v2.mh + 4;
      if (o2) {
        let e3 = t3 * 0.36;
        D2.lay = { abs: { x: t3 * 0.5 - e3 / 2, y: T3 }, w: e3, h: Math.max(60, n2 - 4 - T3) }, D2.fit(e3, Math.max(60, n2 - 4 - T3));
      } else {
        let e3 = Math.min(d2(345, 250, 0) / 0.96 * (L2 ? c2 ? 0.78 : 0.88 : 1), n2 - (c2 ? T3 : d2(8, 0, 0)) - d2(173, 159, 0)), r4 = t3 * (L2 ? c2 ? 0.33 : 0.42 : c2 ? 0.586 : 0.5125);
        D2.lay = { abs: { x: r4 - e3 / 2, y: n2 - d2(173, 159, 0) - e3 }, w: e3, h: e3 }, D2.fit(e3, e3);
      }
      if (c2) {
        let e3 = d2(0, 98, 0), t4 = e3 / 0.711;
        k2.lay = { abs: { x: d2(0, 48.6, 0) - r3 - e3 / 2, y: n2 - d2(0, 227, 0) - t4 }, w: e3, h: t4 };
      }
    }));
    W2.add(_2), W2.add(k2), W2.add(D2), L2 && W2.add(me2), W2.add(v2), W2.add(w2), W2.add(A2), W2.add(j2), W2.add(M2), W2.add(ie2), W2.add(N2), c2 || W2.add(I2), W2.fill = bt(e2, new Y(i2, {}), 6, true);
    let xe2 = ``, Se2 = ``;
    this.sync = () => {
      let e3 = K.sec, t3 = U, r3 = O(t3), o3 = ce(t3), s3 = ne(t3, e3), c3 = be.wallet.ngoc, l3 = this.run;
      x2.text = G.companion(o3), C2.text = vn(o3).split(` · `).map((e4) => e4.replace(/ /g, ` `)).join(` · `), Se2 !== o3 && (Se2 = o3, D2.show(o3)), T2.text = V(l3.held), E2.text = `${V(r3.pts)} ${B(`ui.vt.ptsShort`)}`, se2.text = B(`ui.kd.detail`), le2.text = B(`ui.kd.sparkLink`), ue2.text = B(`ui.vt.log`), de2.text = B(`ui.win.inventory`), j2.text = B(`ui.vt.pity`, { n: Math.max(1, 200 - r3.pity), name: G.companion(o3) });
      let u3 = b(t3, e3);
      A2.text = !s3 && r3.day !== a(e3) && u3 < 80 ? B(`ui.vt.freeNeed`, { n: u3, at: 80 }) : ``, A2.shown = !!A2.text;
      let d3 = l3.phase !== `idle`, f3 = l3.lack(1), p3 = l3.lack(10), m3 = G.item(n);
      M2.set(B(`ui.vt.draw1`), s3 || f3 ? null : l3.cost(1), c3, f3 ? B(`ui.vt.bagRoom`, { lack: f3 }) : s3 ? B(`ui.kd.freeToday`) : ``, d3 && l3.lastN === 1, !!s3, m3), ie2.set(B(`ui.vt.draw10`), p3 ? null : l3.cost(10), c3, p3 ? B(`ui.vt.bagRoom`, { lack: p3 }) : ``, d3 && l3.lastN === 10, !s3, m3), M2.btn.set({ disabled: !!f3, reason: f3 ? B(`ui.vt.bagRoomTip`, { n: 1, lack: f3 }) : `` }), ie2.btn.set({ disabled: !!p3, reason: p3 ? B(`ui.vt.bagRoomTip`, { n: 10, lack: p3 }) : `` }), I2.shown = !!(f3 || p3);
      let h3 = l3.khoa, g3 = be.shop.loaded;
      if (te2.set({ text: ``, tip: g3 && h3.left ? `${B(`ui.kd.buyFor`, { n: h3.KE.price })} · ${B(`ui.kd.khoaRow`, { left: h3.left, max: h3.limit })}` : ``, disabled: !g3 || !h3.left, busy: l3.buyP.on, reason: g3 ? h3.left ? B(`ui.kd.khoaRow`, { left: h3.left, max: h3.limit }) : B(`ui.kd.khoaOut`, { time: Ee(ee(h3.KE.limit.per, e3) - e3) }) : B(`ui.kit.loadLate`) }), D2.phase = l3.phase, L2 && ge2) {
        let e4 = [o3, ae.map((e5) => +xn(e5)).join(``), j2.text, he.locale, Math.round(ge2)].join(`|`);
        e4 !== _e2 && (_e2 = e4, Yt(i2, me2, { tag: B(`ui.companion.tier.than`), icon: `icon/paw-heart`, line: B(`ui.vt.pity`, { n: Math.max(1, 200 - r3.pity), name: G.companion(o3).replace(/ /g, ` `) }), w: ge2, cell: [76, 76], cells: ae.map((e5) => ({ art: (t4, n2, r4) => {
          let a2 = Math.min(n2, r4);
          t4.add(new Z(i2, { abs: { x: (n2 - a2) / 2, y: r4 - a2 }, w: a2, h: a2 }, R(Oe(e5))));
        }, have: xn(e5), on: e5 === o3, tag: e5 === o3 ? B(`ui.vt.aim`) : void 0, tap: () => {
          e5 !== o3 && this.run.aim(e5);
        } })) }), W2.replace());
      }
      let _3 = [x2.text, C2.text, E2.text, T2.text, j2.text, A2.text, I2.shown, he.locale].join(`|`);
      _3 !== xe2 && (xe2 = _3, W2.replace()), l3.sync(), this.reveal.sync();
    }, e2.watch(() => this.sync());
  }
  sync = () => {
  };
  tapReveal() {
    this.reveal.tap();
  }
  openWish() {
    this.aimPop();
  }
  openOdds() {
    this.oddChip && this.oddsPop(this.oddChip);
  }
  openMore() {
    this.oddChip && this.more(this.oddChip);
  }
  openSpark() {
    this.sparkPop();
  }
  openBuy() {
    this.oddChip && this.buyPop(this.oddChip);
  }
  openReveal(e2) {
    return wn(this.ctx.w.scene, this.run, e2);
  }
  more(e2) {
    Gt(this.ctx.w.scene, e2, { title: B(`ui.kd.tab.thu`), rules: hn(), feed: true, oddsTab: mn(), build: (e3, t2, n2) => {
      let r2 = O(U);
      e3.add(new X(t2, {}, { px: t2.fs(`sm`), weight: 700, color: J.title }, 1.4, 0, B(`ui.vt.pityDi`, { n: Math.max(1, 20 - r2.pityDi) }))).setWrap(n2);
      let i2 = Kt(t2, e3, B(`ui.vt.v2.each`)).add(new it(t2, { w: n2 }, 6, 6, `start`)), a2 = /* @__PURE__ */ new Set();
      for (let e4 of de().paid) {
        let n3 = e4.reward.items?.[0], r3 = e4.reward.linhThach, o2 = n3 ? n3.id : r3 ? `lt` : ``;
        o2 && !a2.has(o2) && (a2.add(o2), n3 ? Vt(t2, i2, n3, 34, `vt-pool-${n3.id}`) : Ut(t2, i2, new ct(t2, {}, { glyph: ot.linhThach, amount: r3, name: B(`ui.money.linhThach`) }, 34), B(`ui.money.linhThach`)));
      }
    } });
  }
  aimPop() {
    let e2 = this.ctx.w.scene;
    an(e2, { title: B(`ui.companion.tier.than`), icon: `paw-heart`, w: [694, 357], gap: [12, 8], pad: [[0, 0], [0, 0], [13, 9], [0, 0]] }, (e3, t2, n2) => {
      let r2 = H.narrow, i2 = Q(t2, $([14, 6])), a2 = n2 - 2 * i2, o2 = e3.add(new et(t2, { w: n2, h: sn(n2, [0.3, 0.42]), shrink: 0 })), s2 = r2 ? 3 : 5, c2 = Q(t2, $([9, 4])), l2 = Math.min(Q(t2, 157), Math.floor((a2 - (s2 - 1) * c2) / s2)), u2 = Math.round(l2 * 1.19), d2 = e3.add(new Y(t2, { dir: `col`, align: `center`, gap: Q(t2, $([12, 6])), pad: [0, i2, Q(t2, $([4, 2])), i2] })), f2 = ae.map((e4) => [e4, new tn(t2, l2, u2, { bg: me(`bg/kd-vanThu`), img: R(Oe(e4)), focus: [0.62, 0.7] }, G.companion(e4), () => {
        (e4 === ce(U) || this.run.aim(e4)) && h2(e4);
      })]);
      for (let e4 = 0; e4 < f2.length; e4 += s2) {
        let n3 = d2.add(new Y(t2, { dir: `row`, gap: c2 }));
        for (let [, t3] of f2.slice(e4, e4 + s2)) n3.add(t3);
      }
      let p2 = ``, m2 = ``, h2 = (e4 = p2 || ce(U)) => {
        let r3 = U, i3 = ce(r3);
        p2 = e4;
        for (let [t3, n3] of f2) n3.set(t3 === e4, t3 === i3, t3 === i3 ? B(`ui.vt.aim`) : ``, xn(t3));
        let a3 = `${e4}|${i3}|${xn(e4)}|${O(r3).pity}|${he.locale}`;
        a3 !== m2 && (m2 = a3, o2.replace((a4) => Promise.all(Xt(t2, a4, n2, { bg: pe(`bg/kd-vanThu`), tag: B(`ui.companion.tier.than`), icon: `icon/paw-heart`, name: G.companion(e4), h: [0.3, 0.42], lines: [vn(e4).split(` · `).slice(1).join(` · `), e4 === i3 ? B(`ui.vt.pity`, { n: Math.max(1, 200 - O(r3).pity), name: G.companion(e4).replace(/ /g, ` `) }) : xn(e4) ? B(`ui.kd.owned`) : ``].filter(Boolean), art: (n3, r4, i4) => {
          let a5 = Math.min(i4 * 1.02, r4 * 0.48);
          return n3.add(new Z(t2, { abs: { x: Math.max(0, r4 * 0.23 - a5 / 2), y: i4 - a5 }, w: a5, h: a5 }, R(Oe(e4)), { shadows: [[6, 8, Pe(0.3)]] })).loaded;
        } })), (e5) => this.ctx.w.crash(e5))), t2.dirty();
      };
      h2(ce(U)), e3.c.once(`destroy`, Ie(() => h2()));
    });
  }
  sparkPop() {
    let e2 = [], t2 = null;
    rn(this.ctx.w.scene, { title: `${B(`ui.kd.sparkLink`)} · ${B(`ui.companion.tier.di`)}`, sub: B(`ui.vt.sparkTitle`, { n: 50 }), n: le.length, pts: () => `${V(O(U).pts)} ${B(`ui.vt.ptsShort`)}`, cards: (t3, n2) => (e2 = le.map((e3) => {
      let r2 = new on(t3, n2, () => this.infoPop(r2, e3), () => this.run.sparkThu(e3, j(e3))), i2 = Math.min(r2.aw, r2.ah);
      return r2.art.add(new Z(t3, { abs: { x: (r2.aw - i2) / 2, y: r2.ah - i2 }, w: i2, h: i2 }, R(Oe(e3)))), [e3, r2];
    })).map(([, e3]) => e3), foot: (e3, n2, r2) => {
      let i2 = e3.add(new Y(n2, { dir: `row`, align: `center`, justify: `center`, gap: 10 }));
      t2 = i2.add(new X(n2, { shrink: 1 }, { px: vt(n2, $([15, 11])), weight: 700, color: J.sub }, 1.3, 1, ``)), i2.add(new Ke(n2, {}, { size: H.row, variant: `line`, icon: `kd-diem`, text: B(`ui.vt.shopTitle`) }, () => {
        Be(), this.shopPop();
      }));
    }, paint: () => {
      let n2 = U, r2 = O(n2), i2 = K.sec;
      t2 && (t2.text = B(`ui.kd.wishOwned`, { n: le.filter(xn).length, max: le.length }));
      for (let [t3, a2] of e2) {
        let e3 = re(n2, t3, i2), o2 = j(t3);
        a2.fill({ name: G.companion(t3), cost: o2, pts: r2.pts, have: e3 === `maxed`, on: false, why: e3 && e3 !== `maxed` && r2.pts >= o2 ? B(`ui.vt.why.${e3}`, { n: o2, have: r2.pts }) : ``, busy: this.run.sparkP.on });
      }
    } });
  }
  infoPop(e2, t2) {
    let n2 = this.ctx.w.scene, r2 = H.narrow, i2 = !r2 && !H.short, a2 = r2 && !H.short;
    Ue(n2, He(e2), { title: G.companion(t2), icon: Oe(t2), width: r2 ? 380 : 560, place: `side`, pad: [0, 0, 8, 0], cloud: false }, (e3, n3, r3, o2) => {
      let s2 = o2 - 28, c2 = Math.round(o2 * (i2 ? 0.4 : a2 ? 0.36 : 0.5)), l2 = $e(r3, e3, o2, c2, fn()), u2 = Math.round(c2 * 0.98), d2 = Math.round(o2 * 0.52), f2 = i2 ? { r: 14 } : { x: 14 };
      l2.add(new Z(r3, { abs: i2 ? { x: 2, y: c2 - u2 } : { x: o2 - u2 - 2, y: c2 - u2 } }, R(Oe(t2)))).lay = { abs: i2 ? { x: 2, y: c2 - u2 } : { x: o2 - u2 - 2, y: c2 - u2 }, w: u2, h: u2 };
      let p2 = l2.add(new it(r3, { abs: { ...f2, y: Math.round(c2 * 0.33) }, w: d2 }, 4, 4, i2 ? `end` : `start`));
      [...new Set(vn(t2).split(` · `))].forEach((e4, t3) => {
        p2.add(new Ae(r3, { dir: `row`, align: `center`, pad: i2 ? [4, 14] : [1, 8] }, t3 === 0 ? `vt-tag-gold` : `vt-tag`, t3 === 0 ? { r: Ne.pill, fill: [[0, `#fff6d8`], [1, `#ffe39a`]], drop: [[1, 0, `rgba(20,30,60,0.18)`]] } : { r: Ne.pill, fill: [[0, `#ffffff`], [1, q.sky100]], drop: [[1, 0, `rgba(20,30,60,0.18)`]] })).add(new Me(r3, {}, { px: r3.fs(`sm`), weight: 800, color: t3 === 0 ? q.gold800 : q.ink900 }, e4));
      }), e3.add(new Y(r3, { dir: `col`, align: `stretch`, pad: i2 ? [6, 24, 0, 24] : [4, 14, 0, 14] })), Ze(e3.kids[e3.kids.length - 1], B(`ui.companion.innate`), a2 ? 13.5 : void 0);
      for (let n4 of yn(t2)) {
        let t3 = n4.indexOf(ge()), o3 = t3 > 0 ? n4.slice(0, t3) : ``, c3 = t3 > 0 ? n4.slice(t3 + ge().length) : n4, l3 = e3.add(new Y(r3, { dir: `row`, align: `center`, gap: i2 ? 16 : 10, pad: i2 ? [4, 24] : [0, 14] })), u3 = i2 ? Qe(84, r3) : a2 ? Qe(44, r3) : 40, d3 = l3.add(new Ae(r3, { w: u3, h: u3, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `vt-innate`, { r: Ne.lg, fill: [[0, `#ffffff`], [1, q.sky100]], drop: [[1, 0, `rgba(20,30,60,0.18)`]] }));
        d3.add(new Fe(r3, Math.round(u3 * 0.8), `thien-phu`)), st([d3], 1.5);
        let f3 = l3.add(new Y(r3, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }));
        o3 && f3.add(new Me(r3, {}, { px: r3.fs(`md`), weight: 800, color: J.title }, o3)), f3.add(new X(r3, {}, { px: r3.fs(`sm`), weight: 500, color: J.body }, 1.45, 0, c3)).setWrap(s2 - (i2 ? 20 : 0) - u3 - (i2 ? 16 : 10));
      }
      if (xn(t2) && e3.add(new Y(r3, { pad: [0, 14] })).add(new We(r3, {}, { text: B(`ui.kd.owned`), tone: `success`, icon: `check-mark` })), !le.includes(t2)) return;
      let m2 = U, h2 = j(t2), g2 = re(m2, t2, K.sec), _2 = O(m2).pts, v2 = g2 ? B(`ui.vt.why.${g2}`, { n: h2, have: _2 }) : ``;
      v2 && e3.add(new Y(r3, { pad: i2 ? [4, 24] : [0, 14] })).add(new X(r3, {}, { px: r3.fs(`sm`), weight: 800, color: J.down, align: `center` }, 1.4, 0, v2)).setWrap(s2 - (i2 ? 20 : 0));
      let y2 = n3.add(new Ae(r3, { dir: `row`, align: `center`, gap: i2 ? 8 : 5, pad: i2 ? [6, 22] : [3, 12], shrink: 0 }, `vt-cost`, { r: Ne.pill, fill: [[0, `#ffffff`], [1, q.sky100]], border: [1.5, q.sky400], drop: [[2, 0, `rgba(20,30,60,0.14)`]] })), b2 = r3.fs(`lg`);
      y2.add(new Xe(r3, `kd-diem`, i2 ? 30 : 22)), y2.add(new Me(r3, {}, { px: b2, weight: 800, color: ke(_2, h2) }, V(_2))), y2.add(new Me(r3, {}, { px: b2, weight: 700, color: J.sub }, `/ ${V(h2)}`)), n3.add(new Y(r3, { grow: 1 })), n3.add(new Ke(r3, {}, { size: H.ctl, variant: g2 ? `grey` : `gold`, icon: `kd-diem`, text: B(`ui.vt.sparkBtn`), disabled: !!g2, busy: this.run.sparkP.on, reason: v2 }, () => {
        Be(), this.run.sparkThu(t2, h2);
      }));
    });
  }
  oddsPop(e2) {
    pn(this.ctx.w.scene, e2);
  }
  buyPop(e2) {
    let t2 = this.run.khoa;
    be.shop.loaded && t2.left && Jt(this.ctx.w.scene, { title: G.item(n), icon: un, price: t2.KE.price, left: t2.left, limit: t2.limit, unit: B(`ui.kd.unit.huong`), onBuy: (e3) => {
      Be(), this.run.buy(e3);
    } });
  }
  logPop(e2) {
    let t2 = (O(U).log ?? []).map(([e3, t3, n2]) => ({ name: `${h[t3] ? G.companion(t3) : t3 === `lt` ? B(`ui.kd.lt`) : G.item(t3)}${n2 ? `` : ` · ${B(`ui.vt.freePool`)}`}`, gold: !!h[t3], pct: Ee(Math.max(6e4, K.sec - e3)) }));
    wt(this.ctx.w.scene, He(e2), B(`ui.vt.log`), t2.length ? t2 : [{ name: B(`ui.vt.logEmpty`), pct: `` }], B(`ui.vt.logNote`, { n: 30 }), H.narrow ? 300 : 380, 700, void 0, { medal: `hourglass` });
  }
  shopPop() {
    let e2 = U, t2 = K.sec, n2 = s.filter((e3) => d(e3.id)), r2 = (e3) => n2.find((t3) => p[d(t3.id)].kind === e3)?.pts ?? 0, i2 = s.filter((e3) => l(e3.give.items?.[0]?.id ?? ``)), a2 = s.filter((e3) => !d(e3.id) && !i2.includes(e3)).map((e3) => this.shopWare(e3));
    a2.push({ key: `books`, item: { id: n2[0].id, qty: 1 }, name: B(`ui.vt.books`), sub: `${B(`ui.vt.booksSub`, { a: r2(`passive`), b: r2(`active`) })} · ${B(`ui.vt.shopPaid`)}`, btn: B(`ui.vt.bookPick`), go: () => {
      Be(), this.bookPop();
    } });
    let o2 = ce(e2), u2 = i2.find((t3) => E(e2, t3.id) !== `owned`);
    this.warePop(B(`ui.vt.shopTitle`), `${V(O(e2).pts)} ${B(`ui.vt.ptsShort`)}`, [...i2.length ? [{ head: `${B(`ui.companion.skin`)} · ${V(i2[0].pts)} ${B(`ui.vt.ptsShort`)}`, wares: i2.map((e3) => this.shopWare(e3)) }] : [], { head: B(`ui.vt.sparkThanTitle`, { n: c, left: Math.max(0, 3 - D(e2, t2)), max: 3 }), wares: ae.map((e3) => this.petWare(e3)) }, { head: B(`ui.vt.sparkTitle`, { n: 50 }), wares: le.map((e3) => this.petWare(e3)) }, { head: B(`ui.vt.shopHint`, { paid: O(e2).paid ?? 0 }), wares: a2 }], u2 ? u2.id : ae.includes(o2) ? o2 : ae[0]);
  }
  bookPop() {
    let e2 = s.filter((e3) => d(e3.id));
    this.warePop(B(`ui.vt.books`), `${V(O(U).paid ?? 0)} ${B(`ui.vt.ptsShort`)} · ${B(`ui.vt.shopPaid`)}`, [{ head: ``, wares: e2.map((e3) => ({ ...this.shopWare(e3, B(p[d(e3.id)].kind === `passive` ? `ui.companion.skillPassive` : `ui.companion.skillActive`)), cell: G.petSkill(d(e3.id)) })) }], e2[0].id);
  }
  petWare(e2) {
    let t2 = U, n2 = j(e2), r2 = re(t2, e2, K.sec), a2 = O(t2).pts;
    return { key: e2, pet: e2, name: G.companion(e2), sub: `${B(`ui.companion.role.${h[e2].role}`)} · ${G.petInnate(e2)} · ${B(`ui.vt.eggs`, { n: _e(i(e2)) })}`, cost: n2, have: a2, why: r2 ? B(`ui.vt.why.${r2}`, { n: n2, have: a2 }) : ``, go: () => {
      Be(), this.run.sparkThu(e2, n2);
    } };
  }
  shopWare(e2, t2 = ``) {
    let n2 = U, r2 = e2.give.items[0], i2 = E(n2, e2.id), a2 = e2.paid ? O(n2).paid ?? 0 : O(n2).pts, o2 = l(r2.id), s2 = i2 === `owned` ? B(`ui.kd.owned`) : void 0;
    return { key: e2.id, item: { id: r2.id, qty: r2.qty }, art: o2 && z(`pet/skin-${o2}`) ? `pet/skin-${o2}` : void 0, name: G.item(r2.id), sub: [t2, e2.paid ? B(`ui.vt.shopPaid`) : ``].filter(Boolean).join(` · `), cost: s2 ? void 0 : e2.pts, have: a2, done: s2, btn: s2, why: i2 ? B(`ui.vt.why.${i2}`, { n: e2.pts, have: a2 }) : ``, go: () => {
      Be(), this.run.vtShop(e2.id);
    } };
  }
  warePop(e2, t2, n2, r2) {
    let i2 = this.ctx.w.scene, a2 = H.narrow;
    Ue(i2, { x: i2.scale.width / 2, y: i2.scale.height / 2, w: 0, h: 0 }, { title: e2, icon: `treasure-pavilion`, width: 720, pad: [0, 0, 8, 0], cloud: false }, (e3, o2, s2, c2) => {
      let l2 = c2 - 28, u2 = Math.round(c2 * (H.short ? 0.43 : a2 ? 0.54 : 0.36)), d2 = $e(s2, e3, c2, u2, fn()), f2 = Math.round(u2 * 0.86), p2 = Math.round(f2 * 1.1), m2 = d2.add(new bn(s2));
      m2.lay = { abs: { x: Math.round((c2 - p2) / 2), y: u2 - f2 }, w: p2, h: f2 }, m2.fit(p2, f2);
      let h2 = Math.round(u2 * 0.5), g2 = d2.add(new Y(s2, { abs: { x: Math.round((c2 - h2) / 2), y: Math.round(u2 * 0.52 - h2 / 2) }, w: h2, h: h2 })), _2 = { uid: ``, id: ``, qty: 1, bound: true };
      g2.onTap(() => nt(i2, g2, { item: _2 })), m2.onTap(() => {
        _2.id && nt(i2, m2, { item: _2 });
      });
      let v2 = d2.add(ut(s2, { abs: { r: 10, y: 9 }, gap: 4 }));
      v2.add(new Xe(s2, `kd-diem`, a2 ? 18 : 22)), v2.add(new Me(s2, {}, { px: s2.fs(a2 ? `sm` : `md`), weight: 800, color: q.navy900 }, t2));
      let y2 = o2.add(new Y(s2, { dir: a2 ? `col` : `row`, justify: `between`, align: `center`, gap: a2 ? 4 : 8, grow: 1, shrink: 1, w: 0 })), b2 = y2.add(lt(s2, { shrink: 1, align: `center`, ...a2 && { w: l2 } }, `ribbon`)), x2 = b2.add(new X(s2, {}, { px: s2.fs(a2 ? `lg` : `xl`), weight: 800, color: J.title, align: `center` }, 1.2, 2, ``)), ee2 = b2.add(new X(s2, {}, { px: s2.fs(`xs`), weight: 600, color: J.sub, align: `center` }, 1.3, 2, ``)), S2 = y2.add(ut(s2, { shrink: 0, gap: a2 ? 6 : 10, pad: a2 ? [3, 4, 3, 10] : [4, 5, 4, 14] })), C2 = e3.add(new Y(s2, { dir: `col`, align: `stretch`, gap: 6, pad: [0, 14] })), w2 = [];
      for (let e4 of n2) {
        e4.head && (C2.add(new X(s2, { pad: [4, 0, 0, 0] }, { px: s2.fs(`lg`), weight: 800, color: J.title }, 1.3, 0, e4.head)).setWrap(l2), C2.add(new Ae(s2, { h: 1.5 }, `vt-head-rule`, { r: 0, fill: q.sky300 })));
        let t3 = Math.min(e4.wares.length, a2 ? 6 : 7), n3 = Math.min(112, Math.floor((l2 - 6 * (t3 - 1)) / t3)), r3 = Math.round(Math.min(n3 - 10, 72) * 0.86), i3 = C2.add(new it(s2, { w: l2 }, 6, 6, `center`));
        for (let t4 of e4.wares) {
          let e5 = i3.add(new St(s2, { w: n3, pad: [6, 3, 5, 3] }, () => T2(t4), true));
          t4.pet ? e5.add(new Z(s2, { w: r3, h: r3 }, R(Oe(t4.pet)))) : t4.art ? e5.add(new Z(s2, { w: r3, h: r3 }, R(t4.art))) : e5.add(Cn(s2, t4.item, r3)), t4.cell && e5.add(new X(s2, {}, { px: s2.fs(`xs`), weight: 700, color: J.title, align: `center` }, 1.15, 2, t4.cell)).setWrap(n3 - 6), e5.add(new Y(s2, { grow: 1 })), t4.cost == null ? t4.done && e5.add(new Me(s2, {}, { px: s2.fs(`sm`), weight: 800, color: J.up }, t4.done)) : e5.add(new Je(s2, {}, { glyph: `kd-diem`, amount: t4.cost, have: t4.have, size: `md` })), w2.push([t4.key, e5]);
        }
        let o3 = i3.kids;
        for (let e5 of o3) e5.measure();
        let c3 = Math.max(...o3.map((e5) => e5.mh));
        for (let e5 of o3) e5.lay.h = c3;
      }
      let T2 = (e4) => {
        for (let [t4, n3] of w2) n3.on = t4 === e4.key;
        m2.shown = !!(e4.pet || e4.art), g2.shown = !m2.shown, _2 = { uid: `vt-ware-big-${e4.key}`, id: e4.item?.id ?? ``, qty: e4.item?.qty ?? 1, bound: true }, e4.pet ? (m2.show(e4.pet), m2.hue = _n(e4.pet)) : e4.art ? m2.showArt(e4.art) : (g2.clear(), g2.add(Cn(s2, _2, h2)));
        let t3 = a2 ? l2 - 26 : Math.max(110, l2 - 238);
        x2.text = e4.name, x2.setWrap(t3), ee2.text = e4.sub, ee2.setWrap(t3), S2.clear(), e4.cost != null && S2.add(new Je(s2, {}, { glyph: `kd-diem`, amount: e4.cost, have: e4.have, size: `lg` })), S2.add(new Ke(s2, {}, { size: H.ctl, variant: e4.why ? `grey` : `gold`, text: e4.btn ?? B(`ui.vt.sparkBtn`), disabled: !!e4.why, busy: this.run.sparkP.on || this.run.shopP.on, reason: e4.why ?? `` }, e4.go)), s2.dirty();
      };
      T2(n2.flatMap((e4) => e4.wares).find((e4) => e4.key === r2) ?? n2[0].wares[0]);
    });
  }
};
function Cn(e2, t2, n2) {
  let r2 = new Y(e2, { w: n2, h: n2 });
  return r2.add(new Fe(e2, n2, rt(t2).icon ?? t2.id)).lay.abs = { x: 0, y: 0 }, t2.qty > 1 && r2.add(new X(e2, { abs: { r: -2, b: -2 } }, Le(H.short ? Math.max(10, Math.round(n2 * 0.3)) : e2.fs(`sm`), `#ffffff`, 3), 1, 1, V(t2.qty))), r2;
}
function wn(e2, t2, r2) {
  let i2 = !!t2.sparkCards, a2 = t2.lastN, o2 = () => {
    i2 ? t2.sparkCards = null : t2.cards = null;
  };
  return new ln(e2, { cards: r2, title: B(i2 ? `ui.vt.sparkGot` : a2 === 100 ? `ui.vt.got100` : a2 === 1 ? `ui.vt.got1` : `ui.vt.got10`), splash: B(i2 ? `ui.kd.splashSpark` : `ui.vt.splash`), onclose: o2, strip: { bg: fn(), art: (e3, t3, n2, r3) => {
    let i3 = r3 * 0.86, a3 = i3 * 0.711;
    e3.add(new Z(t3, { abs: { x: (n2 - a3) / 2, y: r3 - i3 }, w: a3, h: i3 }, R(`icon/festival-censer`), { shadows: [[3, 5, Pe(0.3)]] }));
  } }, tag: (e3) => e3.rank === `major` ? B(`ui.companion.tier.than`) : ``, extra: () => {
    let e3 = U.inventory ?? [], t3 = [...r2].sort((e4, t4) => +(t4.rank === `major`) - (e4.rank === `major`)).map((t4) => t4.egg && e3.find((e4) => e4.id === t4.egg)).find((e4) => !!e4);
    if (!t3) return null;
    let n2 = U.pets?.list.length ?? 0, i3 = u[t3.id]?.icon ?? `sparkles`, a3 = x(U);
    return n2 >= a3 ? { text: B(`ui.vt.penFull`, { n: n2, max: a3 }), icon: i3, disabled: true, reason: B(`ui.vt.penFullTip`, { max: a3 }), go: () => {
    } } : { text: B(`ui.vt.hatchNow`), icon: i3, go: () => {
      xe(B(`ui.companion.hatch`), `hatch`), Se(`useItem`, { uid: t3.uid, n: 1 }), o2(), ve(`companion`, true);
    } };
  }, again: i2 ? void 0 : { text: B(a2 === 100 ? `ui.vt.again100` : a2 === 1 ? `ui.vt.again1` : `ui.vt.again10`), glyph: un, label: G.item(n), cost: () => t2.cost(a2), go: () => Ht(e2, null, t2, a2, () => {
    t2.cards = null;
  }) } });
}
var Tn = { cols: 6, rows: 5, fps: 12, still: 20, w: 400, h: 225 }, En = () => !be.geoOff.includes(`kdSetReward`), Dn = (e2) => {
  if (!e2.prem) return B(`ui.kd.oddsNote`, { pity: 100, outfit: k(e2.outfit), price: y.xam, price10: y.xam10 });
  let t2 = { pity: 100, outfit: k(e2.outfit), title: G.title(e2.prem.title), price: y.xam, price10: y.xam10, cap: V(k(e2.outfit) * y.xam10 / 10) };
  return En() ? B(`ui.kd.oddsNotePrem`, t2) : B(`ui.kd.oddsNotePremNoTitle`, t2);
};
function On() {
  let e2 = te(U, K.sec), t2 = S[ue(K.sec)].token, n2 = A(U);
  return { b: e2, rows: N(e2).xam.map((n3) => {
    if (`excl` in n3) {
      let t3 = C(e2, n3.excl);
      return { name: `${It(t3)} · ${Ot(n3.excl, t3)}`, gold: true, pct: At(n3.pct), icon: n3.excl === `frame` ? `frame/${t3}` : n3.excl === `bg` ? `mountains` : n3.excl === `outfit` ? `robe` : `sparkles` };
    }
    if (`hon` in n3) return { name: `${G.item(t2)} ×${n3.hon}`, gold: true, pct: At(n3.pct), icon: u[t2]?.icon ?? `present` };
    let r2 = n3.reward.items?.[0];
    return { name: r2 ? `${G.item(r2.id)} ×${V(r2.qty)}` : `${B(`ui.kd.lt`)} ${V(n3.reward.linhThach ?? 0)}`, pct: At(n3.pct), icon: r2 ? u[r2.id]?.icon ?? `present` : `gems` };
  }), note: `${Dn(e2)} ${B(`ui.kd.oddsReal`, { pct: At(w(e2).pct), n: w(e2).every })}`, extra: { groups: [B(`ui.kd.grpExcl`), B(`ui.kd.grpNormal`)], pity: { text: B(`ui.kd.pityTiny`, { n: Math.max(1, 100 - n2.pity) }), done: n2.pity, max: 100 }, facts: [[`kd-diem`, B(`ui.kd.factPts`, { n: V(k(e2.outfit)) })], [ot.ngoc, B(`ui.kd.factPrice`, { p: V(y.xam), p10: V(y.xam10) })], [`linked-rings`, B(`ui.kd.factBound`)], [`dice-six-faces-five`, B(`ui.kd.factReal`, { pct: At(w(e2).pct) })]] } };
}
function kn() {
  let e2 = On(), t2 = e2.b, n2 = S[ue(K.sec)].token, r2 = w(t2);
  return { rows: N(t2).xam.map((e3) => {
    if (`excl` in e3) {
      let n3 = C(t2, e3.excl);
      return { name: e3.excl === `outfit` ? `${Ot(e3.excl, n3)} · ${G.cos(n3)}` : Ot(e3.excl, n3), gold: true, pct: At(e3.pct), icon: e3.excl === `frame` ? `frame/${n3}` : e3.excl === `bg` ? `mountains` : e3.excl === `outfit` ? `robe` : `sparkles` };
    }
    if (`hon` in e3) return { name: `${B(`ui.kd.tab.hon`)} ×${V(e3.hon)}`, gold: true, pct: At(e3.pct), icon: u[n2]?.icon ?? `present` };
    let r3 = e3.reward.items?.[0];
    return { name: r3 ? r3.qty > 1 ? `${G.item(r3.id)} ×${V(r3.qty)}` : G.item(r3.id) : `${V(e3.reward.linhThach ?? 0)} ${B(`ui.money.linhThach`).toLocaleLowerCase(he.locale)}`, pct: At(e3.pct), icon: r3 ? u[r3.id]?.icon ?? `present` : `gems` };
  }), note: B(`ui.kd.oddsRealShort`, { pct: At(r2.pct), n: r2.every }), extra: { pity: e2.extra.pity, groups: [B(`ui.kd.grpExclLong`), B(`ui.vt.v2.each`)] } };
}
function An(e2, t2) {
  let n2 = On();
  wt(e2, He(t2), B(`ui.kd.oddsTitle`, { name: G.kyDuyen(n2.b.id) }), n2.rows, n2.note, 300, 700, n2.extra);
}
var jn = () => [[`ky-duyen`, B(`ui.kd.wishNote`)], [`ky-duyen-thiem`, Dn(te(U, K.sec))]], Mn = () => ({ sect: U.sect, gender: U.appearance?.gender, realm: U.realm ?? 0, layer: U.layer ?? 1 }), Nn = () => `${U.sect}|${U.appearance?.gender}|${U.realm ?? 0}`, Pn = 171 / 260, Fn = class extends Y {
  halo;
  cyl;
  stick;
  table;
  ar = { cyl: 0.5, stick: 0.2, table: 2 };
  tw = [];
  mode = `idle`;
  tint = q.gold300;
  tray;
  constructor(e2, t2 = false) {
    super(e2, {}), this.tray = t2, this.halo = this.add(new ze(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n2, r2) => {
      let i2 = e3.createRadialGradient(n2 / 2, r2 / 2, 0, n2 / 2, r2 / 2, Math.min(n2, r2) / 2);
      i2.addColorStop(0, je(q.gold200, 0.7)), i2.addColorStop(0.55, je(this.tint, 0.25)), i2.addColorStop(1, je(this.tint, 0)), e3.fillStyle = i2, e3.fillRect(0, 0, n2, r2);
    })), this.halo.c.setAlpha(0.55), this.table = this.add(new Z(e2, { abs: { x: 0, y: 0 } }, R(`art/kd-altar`), { shadows: [[4, 6, Pe(0.35)]], ...t2 ? { top: Pn } : {} })), this.cyl = this.add(new Z(e2, { abs: { x: 0, y: 0 } }, R(`art/kd-tube`), { shadows: [[4, 5, Pe(0.3)]] })), this.stick = this.add(new Z(e2, { abs: { x: 0, y: 0 } }, R(`art/kd-stick`), { shadows: [[3, 4, Pe(0.35)]] })), this.stick.shown = false, this.c.once(`destroy`, () => this.stop());
  }
  fit(e2, t2, n2 = 1, r2) {
    let i2 = H.short, a2 = H.narrow, o2 = i2 ? 104 : a2 ? 130 : 168, s2 = i2 ? Math.min(176, e2) : Math.min(270, e2 * 0.92), c2 = Math.max(s2 / this.ar.table, o2 + s2 / this.ar.table - 0.22 * e2), l2 = Math.min(n2, Math.max(1, t2 - 10) / Math.max(1, c2)), u2 = r2 ? r2.ch : o2 * l2, d2 = r2 ? r2.tw : s2 * l2, f2 = d2 / this.ar.table * (this.tray ? Pn : 1), p2 = u2 * this.ar.cyl, m2 = t2 - f2, h2 = m2 + (r2 ? 0.239 * d2 : 0.22 * e2 * l2);
    this.table.lay = { abs: { x: (e2 - d2) / 2, y: m2 }, w: d2, h: f2 }, this.cyl.lay = { abs: { x: (e2 - p2) / 2, y: h2 - u2 }, w: p2, h: u2 };
    let g2 = Math.min(e2 * 0.92, t2 * 0.9);
    this.halo.lay = { abs: { x: (e2 - g2) / 2, y: Math.max(0, t2 * 0.82 - g2) }, w: g2, h: g2 };
    let _2 = t2 * 0.32, v2 = _2 * this.ar.stick, y2 = Math.max(t2 * 0.48 - _2, 8 + Math.hypot(_2, v2) / 2 - _2 * 0.1);
    this.stick.lay = { abs: { x: (e2 - v2) / 2, y: y2 }, w: v2, h: _2 };
  }
  stop() {
    for (let e2 of this.tw) e2.remove();
    this.tw = [];
  }
  set phase(e2) {
    if (e2 === this.mode) return;
    this.mode = e2, this.stop();
    let t2 = this.scene, n2 = Ce();
    if (this.stick.shown = e2 === `pop`, Dt(this.cyl), this.halo.c.setAlpha(0.55), Dt(this.halo, { a: 0.55 }), !n2) {
      if (e2 === `shake`) {
        let e3 = { f: 0 }, n3 = { f: 0 };
        this.tw.push(t2.tweens.add({ targets: e3, f: 1, duration: 160, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => Dt(this.cyl, { rot: -9 + 18 * e3.f, tx: -3 + 6 * e3.f, ty: -3 * e3.f, ox: 0.5, oy: 0.92 }) })), this.tw.push(t2.tweens.add({ targets: n3, f: 1, duration: 500, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => Dt(this.halo, { sx: 1 + 0.1 * n3.f, sy: 1 + 0.1 * n3.f, a: 0.55 + 0.45 * n3.f }) }));
      } else if (e2 === `pop`) {
        let e3 = { f: 0 };
        this.tw.push(t2.tweens.add({ targets: e3, f: 1, duration: 420, ease: `Back.easeOut`, onUpdate: () => Dt(this.cyl, { rot: 6 * (1 - e3.f), ox: 0.5, oy: 0.92 }) }));
        let n3 = { f: 0 }, r2 = this.stick;
        this.tw.push(t2.tweens.add({ targets: n3, f: 1, duration: 420, ease: `Cubic.easeOut`, onUpdate: () => Dt(r2, { tx: r2.w * 0.1 * n3.f, ty: r2.h * (0.5 - 0.9 * n3.f), rot: 26 * n3.f, ox: 0.5, oy: 0.5, a: Math.min(1, n3.f / 0.3) }) }));
      }
    }
  }
};
function In(e2, t2, n2, r2, i2, a2) {
  t2.clear(), (n2 === `outfit` || n2 === `layer` && Nt(r2)) && U.sect ? t2.add(new Ye(e2, { abs: { x: (i2 - a2 * 0.95) / 2, y: (a2 - a2 * 1.18) / 2 } }, { ...Mn(), outfit: r2 }, a2)) : n2 === `bg` ? t2.add(new Ve(e2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, me(`bg/${r2}`), { r: Q(e2, 10) })) : t2.add(new Z(e2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, n2 === `frame` ? R(`frame/${r2}`) : n2 === `mount` ? Mt(r2) : Rt(r2)));
}
var Ln = (e2) => e2.prem?.peak ? 0 : e2.prem ? 1 : 2, Rn = [[`ui.kd.tierPeak`, `icon/lotus`], [`ui.kd.premTag`, `icon/moon`], [`ui.kd.tierNormal`, `prop/cloudBank`]], zn = (e2) => ({ px: e2, weight: 800, color: `#ffffff`, halo: q.navy900 }), Bn = (e2) => {
  let t2 = P(e2), n2 = t2.filter((t3) => jt(C(e2, t3))).length;
  return B(`ui.kd.wishOwned`, { n: n2, max: t2.length }) + (e2.prem && En() ? ` · ${B(`ui.kd.setHint`)}` : ``);
}, Vn = /* @__PURE__ */ new Map();
function Hn(e2, t2, n2, r2, i2, a2) {
  let o2 = `${t2}|${n2.px}|${n2.weight}|${r2}|${Math.round(i2)}|${a2}`, s2 = Vn.get(o2);
  if (s2 !== void 0) return s2;
  let c2 = new X(e2, {}, n2, r2, 0, t2);
  $t(c2, n2.px, i2, a2), c2.measure();
  let l2 = c2.mh;
  return c2.destroy(), Vn.set(o2, l2), l2;
}
function Un(e2, t2, n2) {
  let r2 = { x0: t2 * $([0.42, 0.445]), rp: Q(e2, $([30, 33])), ty: Q(e2, $([18, 9])), th: Q(e2, $([35, 17.3])), tpx: vt(e2, $([20, 9.8])), g1: Q(e2, $([8, 5])), npx: vt(e2, $([39, 16.5])) * $([1.6, 1.15]), g2: Q(e2, $([2, 1])), lpx: vt(e2, $([19.5, 9.4])), g3: Q(e2, $([10, 6])), cw: Q(e2, $([77, 46])), ch: Q(e2, $([79, 44])), cg: Q(e2, $([6, 6.5])), rg: Q(e2, $([6, 5.4])), g4: Q(e2, $([8, 5])), spx: vt(e2, $([16, 10.5])) }, i2 = t2 - r2.x0 - r2.rp, a2 = Math.max(2, Math.floor((i2 + r2.cg + 0.5) / (r2.cw + r2.cg))), o2 = t2 - r2.x0 - r2.rp, s2 = t2 - r2.x0 - Q(e2, $([30, 8])), c2 = Math.max(...n2.map((t3) => Hn(e2, G.kyDuyen(t3.id), zn(r2.npx), 1.2, o2, 0.6))), l2 = Math.max(...n2.map((t3) => Hn(e2, Bn(t3), zn(r2.lpx), 1.3, o2, 0.7))), u2 = Hn(e2, B(`ui.kd.wishSub`), { ...zn(r2.spx), weight: 700 }, 1.3, s2, 0.75), d2 = a2 >= 6 ? 6 : Math.ceil(6 / Math.ceil(6 / a2)), f2 = Math.ceil(6 / d2), p2 = r2.ty + r2.th + r2.g1 + c2 + r2.g2 + l2 + r2.g3 + f2 * r2.ch + (f2 - 1) * r2.rg + r2.g4 + u2;
  return { ...r2, room: i2, maxCols: a2, tw: o2, sw: s2, H: Math.round(Math.max(t2 * $([0.28, H.short ? 0.26 : 0.486]), p2 + Q(e2, $([10, 8])))) };
}
function Wn(e2, t2, n2, r2, i2) {
  let a2 = i2.H, o2 = [W(pe(`bg/${n2.bg}`)).catch(() => {
  })];
  t2.add(new Ve(e2, { abs: { x: 0, y: 0 }, w: r2, h: a2 }, pe(`bg/${n2.bg}`), { focus: [0.5, 0.55] }));
  let s2 = pt(n2.outfit, Mn().gender);
  if (s2) {
    let n3 = r2 * $([0.39, 0.51]), i3 = n3 * 16 / 9, c3 = -0.033 * i3 + Q(e2, 2), l3 = Math.min(i3, a2 - c3);
    o2.push(t2.add(new dt(e2, { abs: { x: r2 * $([0.25, 0.245]) - n3 / 2, y: c3 }, w: n3, h: l3 }, s2, l3 / i3, false)).loaded);
  } else if (U.sect) {
    let i3 = Math.round(a2 * 0.8);
    o2.push(t2.add(new Ye(e2, { abs: { x: r2 * 0.23 - i3 * 0.475, b: Math.round(a2 * 0.04) } }, { ...Mn(), outfit: n2.outfit }, i3)).ready);
  }
  let c2 = zn, l2 = t2.add(new Y(e2, { abs: { x: i2.x0, y: i2.ty }, dir: `col`, align: `start` })), u2 = i2.tw, d2 = Ln(n2), f2 = l2.add(new Y(e2, { dir: `row`, gap: Q(e2, $([8, 4])) }));
  f2.add(Qt(e2, B(Rn[d2][0]), i2.tpx, i2.th, `cream`, Rn[d2][1])), se(n2, K.sec) && f2.add(Qt(e2, B(`ui.avatar.new`), i2.tpx, i2.th, `rose`)), l2.add(new Y(e2, { h: i2.g1 })), $t(l2.add(new X(e2, {}, c2(i2.npx), 1.2, 0, G.kyDuyen(n2.id))), i2.npx, u2, 0.6), l2.add(new Y(e2, { h: i2.g2 }));
  let p2 = P(n2);
  $t(l2.add(new X(e2, {}, c2(i2.lpx), 1.3, 0, Bn(n2))), i2.lpx, u2, 0.7), l2.add(new Y(e2, { h: i2.g3 }));
  let m2 = p2.length <= i2.maxCols ? p2.length : Math.ceil(p2.length / Math.ceil(p2.length / i2.maxCols)), h2 = l2.add(new Y(e2, { dir: `col`, gap: i2.rg })), g2 = null;
  return p2.forEach((t3, r3) => {
    r3 % m2 === 0 && (g2 = h2.add(new Y(e2, { dir: `row`, gap: i2.cg }))), Gn(e2, g2, n2, t3, i2.cw, i2.ch);
  }), l2.add(new Y(e2, { h: i2.g4 })), $t(l2.add(new X(e2, {}, { ...c2(i2.spx), weight: 700 }, 1.3, 0, B(`ui.kd.wishSub`))), i2.spx, i2.sw, 0.75), o2;
}
function Gn(e2, t2, n2, r2, i2, a2, o2 = false, s2) {
  let c2 = C(n2, r2), l2 = nn(e2, t2, i2, a2, { art: (t3, n3, i3) => In(e2, t3, r2, c2, n3, i3), have: jt(c2), on: o2, tap: s2 ?? (() => {
  }) });
  return s2 || ht(l2, `${It(c2)} · ${Ot(r2, c2)}`), l2;
}
var Kn = class {
  root;
  ctx;
  run = new Ft(`xam`, (e2) => kt(e2));
  wishBtn = null;
  pick = `outfit`;
  pickFor = ``;
  reveal = new cn(() => this.run, () => this.root.c.active, (e2) => this.openReveal(e2));
  constructor(e2, t2) {
    this.ctx = e2;
    let n2 = e2.w, i2 = n2.root, a2 = H.short, o2 = H.narrow;
    e2.onDrop(() => {
      this.sync = () => {
      }, this.run.done(), this.reveal.close();
    }), this.root = t2.add(new Y(i2, { dir: `col`, align: `stretch`, gap: 6 }));
    let s2 = o2 && !a2, c2 = !o2 && !a2, l2 = (e3, t3, n3) => a2 ? n3 : vt(i2, s2 ? t3 : e3), u2 = (e3, t3, n3) => a2 ? n3 : Q(i2, s2 ? t3 : e3), d2 = a2 ? 252 : s2 ? _t(i2) : 500, p2 = (e3, t3 = 800) => ({ px: e3, weight: t3, color: `#ffffff`, halo: q.navy900 }), m2 = xt(i2, ``, [0.5, 0.62], a2 ? [] : s2 ? [[0.67, 0], [0.74, 0.45], [0.8, 0.82], [1, 0.86]] : [[0.66, 0], [0.78, 0.5], [0.87, 0.82], [1, 0.86]]), h2 = new Y(i2, { dir: `row`, align: `center`, gap: u2(14, 6, 6) }), g2 = h2.add(new Et(i2, { h: u2(31, 18, 18), minW: u2(94, 50, 40), justify: `center` }, `gold`, B(`ui.kd.wish`), [0, u2(14, 8, 8)], l2(19.5, 11, i2.fs(`xs`)), u2(15.5, 9, 6))), _2 = h2.add(new Y(i2, { dir: `row`, align: `center`, gap: u2(8, 4, 4), shrink: 1 })), v2 = l2(27, 16, i2.fs(`xl`)), y2 = _2.add(new X(i2, { shrink: 1 }, p2(v2), 1.2)), b2 = _2.add(new Me(i2, { shrink: 0 }, p2(l2(18, 11, i2.fs(`md`))), `▼`));
    _2.onTap(() => {
      fe.sfx(`click`, { gain: 0.5 }), this.wishPop(_2);
    }), this.wishBtn = _2;
    let x2 = h2.add(new Et(i2, {}, `gold`, B(`ui.avatar.new`))), S2 = new Wt(i2, `ky-duyen-thiem`, `kd-diem`, (e3) => this.buyPop(e3), { px: l2(19, 11.5, i2.fs(`sm`)), ic: u2(31, 14, 16), plusW: u2(44, 16, 22), plusH: u2(32, 16, 18), pad: s2 ? [u2(0, 4, 3), u2(0, 8, 8)] : [u2(9, 0, 3), u2(15, 0, 8)], rad: u2(26, 8, 8), gap: u2(16, 3, 6) }, s2), w2 = S2.n, T2 = S2.pts, E2 = S2.buy;
    s2 && T2.style({ color: `#ffffff` });
    let D2 = new Ke(i2, {}, { size: H.row, variant: `line`, icon: `sparkles`, text: B(`ui.kd.fxSkinBtn`) }, () => this.skinPop(D2, te(U, K.sec))), O2 = new et(i2, { dir: `col`, align: `center`, justify: `end` }), k2 = !a2, ne2 = new et(i2, {}), j2 = new Y(i2, { dir: `col`, align: `start` }), re2 = 0, M2 = 0, ie2 = 0, N2 = new Fn(i2, c2), ae2 = new X(i2, {}, { ...p2(l2(19.5, 13.5, i2.fs(`sm`)), 800), align: `center` }, 1.3), oe2 = a2 ? void 0 : { px: l2(27, 19, 0), cpx: l2(23, 17, 0), pic: u2(30, 22, 0) }, ce2 = new qt(i2, false, `ky-duyen-thiem`, G.item(f), oe2), le2 = new qt(i2, true, `ky-duyen-thiem`, G.item(f), oe2);
    ce2.btn.press(() => F(U, K.sec) ? this.run.draw(1, true) : this.run.draw(1)), le2.btn.press(() => this.run.draw(10));
    let ue2 = { px: l2(19.5, 13.5, i2.fs(`sm`)), ic: u2(30, 19, 16), under: c2 }, [I2, de2] = Bt(i2, `scroll-unfurled`, ue2, (e3) => {
      fe.sfx(`click`, { gain: 0.5 }), this.more(e3);
    }), [L2, me2] = Bt(i2, `cycle`, ue2, (e3) => {
      fe.sfx(`click`, { gain: 0.5 }), this.sparkPop(e3);
    }), R2 = new Me(i2, {}, { ...p2(l2(19.5, 13.5, i2.fs(`sm`)), 500), color: `rgba(255,255,255,0.75)` }, `│`);
    R2.shown = !s2, this.oddChip = I2;
    let z2 = this.root.add(new Tt(i2, { h: d2 }, () => n2.inner(), (t3, n3) => {
      e2.fit(m2, t3, n3);
      let r2 = c2 ? e2.edge()[0] : 0, o3 = u2(17, 13, 10) - (c2 ? u2(12, 0, 0) : 0), l3 = u2(15, 8, 6), f2 = t3 - o3 * 2;
      g2.measure(), x2.measure(), b2.measure(), S2.measure(), D2.measure();
      let p3 = c2 ? u2(21, 0, 0) - r2 : s2 ? u2(0, 7, 0) : o3;
      S2.lay.abs = { r: p3, y: l3 - u2(4, 4, 0) }, D2.lay.abs = { r: p3, y: l3 + S2.mh + 6 }, h2.lay.abs = { x: s2 ? u2(0, 2, 0) : o3, y: l3 };
      let ee2 = h2.lay.gap, C2 = _2.lay.gap, w3 = Math.max(60, f2 - S2.mw - u2(16, 6, 8) - g2.mw - ee2 - b2.mw - C2 - (x2.shown ? x2.mw + ee2 : 0) - 2);
      y2.style({ px: v2 });
      let T3 = yt(y2);
      T3 > w3 + 0.5 && (y2.style({ px: Math.max(v2 * 0.75, v2 * w3 / T3) }), T3 = yt(y2)), gt(y2, T3 <= w3 + 0.5 ? 0 : w3);
      let E3 = u2(71, 47, Ct(i2)), A2 = u2(15, 12, 8), P2 = s2 ? (f2 - A2) / 2 : Math.min(a2 ? 150 : u2(211, 0, 0), (t3 * 0.62 - A2) / 2);
      ce2.size(P2, E3), le2.size(P2, E3), I2.measure(), L2.measure(), R2.measure(), ae2.setWrap(s2 ? f2 : P2 * 2 + A2), ae2.measure();
      let F2;
      if (s2) I2.lay.abs = { x: o3 - 2, b: u2(0, 12, 0) }, L2.lay.abs = { r: o3 - 2, b: u2(0, 12, 0) }, F2 = u2(0, 12, 0) + Math.max(I2.mh, L2.mh) + u2(0, 10, 0), ce2.lay.abs = { x: o3, b: F2 }, le2.lay.abs = { r: o3, b: F2 }, ae2.lay.abs = { x: o3, b: F2 + E3 + u2(0, 10, 0) }, ae2.lay.w = f2;
      else {
        F2 = u2(23, 0, 6);
        let e3 = a2 ? 10 : u2(19.5, 0, 0) - r2;
        le2.lay.abs = { r: e3, b: F2 }, ce2.lay.abs = { r: e3 + P2 + A2, b: F2 }, ae2.lay.abs = { r: e3, b: F2 + E3 + u2(12, 0, 6) }, ae2.lay.w = P2 * 2 + A2;
        let n4 = Math.max(2, F2 + (E3 - I2.mh) / 2 - (a2 ? 0 : u2(16, 0, 0))), i3 = u2(16, 0, 8), s3 = c2 && o3 + I2.mw + i3 * 2 + R2.mw + L2.mw + u2(8, 0, 0) > t3 - e3 - P2 * 2 - A2;
        if (R2.shown = !s3, s3) {
          let e4 = u2(4, 0, 0), t4 = Math.max(2, F2 + (E3 - I2.mh - L2.mh - e4) / 2);
          L2.lay.abs = { x: o3, b: t4 }, I2.lay.abs = { x: o3, b: t4 + L2.mh + e4 };
        } else I2.lay.abs = { x: o3, b: n4 }, R2.lay.abs = { x: o3 + I2.mw + i3, b: n4 + (I2.mh - R2.mh) / 2 }, L2.lay.abs = { x: o3 + I2.mw + i3 * 2 + R2.mw, b: n4 };
      }
      let oe3 = F2 + E3 + u2(12, 10, 6) + ae2.mh;
      h2.measure();
      let se2 = 0;
      if (k2) {
        ne2.lay = { abs: { x: 0, y: 0 }, w: t3, h: n3 };
        let e3 = t3 * (s2 ? 0.51 : 0.432), i3 = t3 - e3 - (s2 ? u2(0, 10, 0) : u2(21, 0, 0) - r2), a3 = l3 + S2.mh + 6 + (s2 && D2.shown ? D2.mh + u2(0, 8, 0) : 0);
        j2.lay.abs = { x: e3, y: a3 }, j2.measure(), se2 = a3 + j2.mh, (t3 !== re2 || n3 !== M2 || Math.round(i3) !== Math.round(ie2)) && (re2 = t3, M2 = n3, ie2 = i3, queueMicrotask(() => this.sync()));
      }
      let ue3 = l3 + Math.max(h2.mh, S2.mh) + 6, de3 = Math.max(a2 ? 4 : 10, oe3 - u2(91, 11, 0)), fe2 = a2 ? 0.24 : k2 ? s2 ? 0.26 : 0.215 : s2 ? 0.352 : 0.3575, pe2 = t3 * (a2 ? 0.4 : k2 ? s2 ? 0.5 : 0.4 : s2 ? 0.72 : 0.62), me3 = t3 * fe2 - pe2 / 2, z3 = this.pick === `layer` || this.pick === `spirit` || this.pick === `all`, he2 = z3 ? 1.62 : te(U, K.sec).prem ? 1.3 : 1.1, B2 = Math.min(1.5, Math.max(1, n3 / d2)), V2 = Math.round(a2 || z3 ? Math.max(40, Math.min((a2 ? 150 : u2(400, 262, 0)) * B2, (n3 - ue3 - de3 - 8) / he2, pe2 / (z3 ? 1.65 : 0.95))) : Math.max(40, Math.min(u2(406, 254, 0), (n3 - de3 - u2(20, 10, 0)) / 1.18, k2 ? pe2 / 1.05 : 1 / 0))), ge3 = a2 ? n3 - ue3 - de3 : Math.max(n3 - ue3 - de3, V2 * 1.18);
      if (O2.lay = { dir: `col`, align: `center`, justify: `end`, abs: { x: me3, y: n3 - de3 - ge3 }, w: pe2, h: ge3 }, V2 !== ye2 && (ye2 = V2, queueMicrotask(() => this.sync())), a2) {
        let e3 = Math.max(ue3, n3 * 0.3), r3 = Math.max(4, oe3 + 2), i3 = t3 * 0.24;
        N2.lay = { abs: { x: t3 * 0.42, y: e3 }, w: i3, h: Math.max(40, n3 - e3 - r3) }, N2.fit(i3, Math.max(40, n3 - e3 - r3), B2);
      } else {
        let e3 = k2 ? { tw: u2(270, 113, 0), ch: u2(146, 75, 0) } : { tw: u2(315, 144, 0), ch: u2(191, 91, 0) }, r3 = oe3 + (k2 ? u2(29, 8, 0) : u2(29, 38, 0)), i3 = (c2 ? 0.09 : 0.261) * e3.tw + e3.ch + u2(30, 20, 0), a3 = n3 - r3 - Math.max(ue3, se2 + u2(6, 4, 0)), o4 = k2 ? Math.max(0.6, Math.min(1, a3 / i3)) : 1, l4 = { tw: e3.tw * o4, ch: e3.ch * o4 }, d3 = l4.tw + u2(16, 8, 0), f3 = i3 * o4, p4 = Math.max(ue3, n3 - r3 - f3), m3 = Math.max(40, n3 - p4 - r3);
        N2.lay = { abs: { x: t3 * (k2 ? s2 ? 0.72 : 0.71 : s2 ? 0.757 : 0.721) - d3 / 2, y: p4 }, w: d3, h: m3 }, N2.fit(d3, m3, B2, l4);
      }
    }));
    z2.add(m2), k2 && z2.add(ne2), z2.add(O2), z2.add(N2), k2 && z2.add(j2), z2.add(h2), z2.add(S2), z2.add(D2), z2.add(ae2), z2.add(ce2), z2.add(le2), z2.add(I2), z2.add(R2), z2.add(L2), z2.fill = bt(e2, new Y(i2, {}), 6, true);
    let ge2 = ``, _e2 = ``, W2 = ``, ve2 = ``, ye2 = a2 ? 118 : s2 ? 280 : 300;
    this.sync = () => {
      let e3 = K.sec, t3 = U, o3 = te(t3, e3), c3 = A(t3), l3 = F(t3, e3), u3 = be.wallet.ngoc, d3 = this.run;
      m2.src(pe(`bg/${o3.bg}`)), N2.tint = o3.tint ?? q.gold300, y2.text = G.kyDuyen(o3.id), x2.shown = se(o3, e3), g2.tx.text = B(`ui.kd.wish`), x2.tx.text = B(`ui.avatar.new`), de2.text = B(`ui.kd.detail`), me2.text = B(`ui.kd.sparkLink`), D2.set({ text: B(`ui.kd.fxSkinBtn`) }), D2.shown = !!r[o3.outfit]?.fxSkin && En();
      let f2 = P(o3), p3 = o3.prem ? [`all`, ...f2] : f2, _3 = pt(o3.outfit, Mn().gender);
      o3.id !== this.pickFor && (this.pickFor = o3.id, this.pick = o3.prem && !(k2 && _3) ? `all` : `outfit`), p3.includes(this.pick) || (this.pick = `outfit`), w2.text = V(d3.held), T2.text = `${V(c3.pts)} ${B(`ui.kd.ptsShort`)}`;
      let v3 = `${this.pick}|${o3.id}|${Nn()}|${ye2}`;
      if (v3 !== ge2 && (ge2 = v3, O2.replace((e4) => {
        if (e4.lay.align = `center`, e4.lay.justify = `end`, !(k2 && this.pick === `outfit` && _3)) {
          if (this.pick === `all` && o3.prem && U.sect) {
            let t5 = o3.prem, n3 = ye2, r2 = Math.round(O2.lay.w ?? n3 * 1.65), s3 = Math.round(n3 * 1.35), c4 = Math.round(s3 / 1.73), l4 = e4.add(new Y(i2, { w: r2, h: Math.round(n3 * 1.62) }));
            l4.add(new Z(i2, { abs: { x: 0, b: Math.round(n3 * 0.08) }, w: s3, h: c4 }, Mt(t5.mount)));
            let u4 = Te(o3, `all`, Mn()), d4 = Math.round((r2 - n3 * 0.95) / 2 + n3 * 0.08);
            l4.add(new Ye(i2, { abs: { x: d4, b: 0 } }, u4, n3, 0, void 0, { cosmeticsOnly: true, frame: () => [z2, 0, 0, z2.w, z2.h], ceil: () => h2 })).breathe(400);
            let f3 = Math.round(n3 * (a2 ? 0.4 : 0.35));
            l4.add(new Y(i2, { abs: { x: Math.max(0, d4 - f3), b: Math.round(n3 * 0.18) }, w: f3, h: f3 })).add(new ft(i2, { abs: { x: 0, y: 0 } }, { ...Mn(), size: f3, avatar: we(), frame: o3.frame, outfit: o3.outfit, motion: true }));
          } else if (this.pick === `frame`) {
            let t5 = a2 ? 86 : 150;
            e4.add(new Y(i2, { w: t5, h: t5 })).add(new ft(i2, { abs: { x: 0, y: 0 } }, { ...Mn(), size: t5, avatar: we(), frame: o3.frame, outfit: o3.outfit, motion: true }));
          } else if (this.pick === `mount`) {
            let t5 = Math.round(Math.min(O2.lay.w ?? ye2 * 1.15, ye2 * 1.8) * 0.9);
            e4.add(new Y(i2, { pad: [0, 0, 22, 0] })).add(new Z(i2, { w: t5, h: Math.round(t5 / 1.2) }, Mt(C(o3, `mount`))));
          } else if (this.pick === `outfit` && pt(o3.outfit, Mn().gender)) {
            let t5 = Math.round(ye2 * 1.15);
            e4.add(new Y(i2, { pad: [0, 0, Math.round(ye2 * 0.22), 0] })).add(new dt(i2, { w: Math.round(t5 * 9 / 16), h: t5 }, pt(o3.outfit, Mn().gender)));
          } else if (U.sect) {
            let t5 = this.pick === `layer` || this.pick === `spirit` ? C(o3, this.pick) : void 0, n3 = t5 ? r[t5]?.slot : void 0, a3 = Te(o3, this.pick, Mn());
            n3 === `spirit` ? e4.add(new Y(i2, { w: Math.round(ye2 * 1.35), h: Math.round(ye2 * 1.18) })).add(new Ye(i2, { abs: { x: 0, y: 0 } }, a3, ye2, 0, void 0, { cosmeticsOnly: true, frame: () => [z2, 0, 0, z2.w, z2.h], ceil: () => h2 })).breathe(400) : e4.add(new Ye(i2, {}, a3, ye2, 0, void 0, { cosmeticsOnly: true, frame: () => [z2, 0, 0, z2.w, z2.h], ceil: () => h2 })).breathe(400);
          }
        }
        let t4 = (e5) => [...e5 instanceof Ye || e5 instanceof ft ? [e5.ready] : e5 instanceof Z || e5 instanceof dt ? [e5.loaded] : [], ...e5.kids.flatMap(t4)];
        return Promise.all(t4(e4));
      }, (e4) => n2.crash(e4))), k2) {
        let t4 = _3 && re2 ? _3 : ``, r2 = `${t4}|${re2}|${M2}`;
        ne2.shown = this.pick === `outfit`, r2 !== W2 && (W2 = r2, ne2.replace((e4) => {
          if (!t4) return;
          let n3 = M2 * (s2 ? 1.1 : 1.44), r3 = n3 * 9 / 16, a4 = M2 * (s2 ? 0.06 : 0.067) - 0.033 * n3, o4 = Math.min(n3, M2 - a4);
          return e4.add(new dt(i2, { abs: { x: Math.max(-0.06 * r3, re2 * (s2 ? 0.29 : 0.25) - r3 / 2), y: a4 }, w: r3, h: o4 }, t4, o4 / n3)).loaded;
        }, (e4) => n2.crash(e4)));
        let a3 = [o3.id, P(o3).map((e4) => +jt(C(o3, e4))).join(``), this.pick, se(o3, e3), he.locale, Math.round(ie2), En()].join(`|`);
        a3 !== ve2 && ie2 && (ve2 = a3, Yt(i2, j2, { tag: B(Rn[Ln(o3)][0]), icon: Rn[Ln(o3)][1], fresh: se(o3, e3) ? B(`ui.avatar.new`) : ``, line: Bn(o3), w: ie2, cells: f2.map((e4) => {
          let t5 = C(o3, e4);
          return { art: (n3, r3, a4) => In(i2, n3, e4, t5, r3, a4), have: jt(t5), on: e4 === this.pick, tap: () => {
            this.pick = e4, this.sync();
          } };
        }) }), z2.replace());
      }
      ae2.text = B(a2 ? `ui.kd.pityTiny` : `ui.kd.pityShort`, { n: Math.max(1, 100 - c3.pity) });
      let b3 = d3.phase !== `idle`;
      ce2.set(B(`ui.kd.draw1`), l3 ? null : d3.cost(1), u3, l3 ? B(`ui.kd.freeToday`) : ``, b3 && d3.lastN === 1, !!l3), le2.set(B(`ui.kd.draw10`), d3.cost(10), u3, ``, b3 && d3.lastN === 10, !l3);
      let S3 = d3.khoa, oe3 = be.shop.loaded;
      E2.set({ text: ``, tip: oe3 && S3.left ? `${B(`ui.kd.buyFor`, { n: S3.KE.price })} · ${B(`ui.kd.khoaRow`, { left: S3.left, max: S3.limit })}` : ``, disabled: !oe3 || !S3.left, busy: d3.buyP.on, reason: oe3 ? S3.left ? B(`ui.kd.khoaRow`, { left: S3.left, max: S3.limit }) : B(`ui.kd.khoaOut`, { time: Ee(ee(S3.KE.limit.per, e3) - e3) }) : B(`ui.kit.loadLate`) }), N2.phase = d3.phase;
      let ue3 = [G.kyDuyen(o3.id), T2.text, w2.text, x2.shown, D2.shown, this.pick, !!o3.prem, g2.tx.text, he.locale, !!l3].join(`|`);
      ue3 !== _e2 && (_e2 = ue3, z2.replace()), d3.sync(), this.reveal.sync();
    }, e2.watch(() => this.sync());
  }
  sync = () => {
  };
  sparkPop(e2) {
    let t2 = te(U, K.sec), n2 = P(t2), r2 = [], i2 = null, a2 = ``, o2 = () => {
      let e3 = A(U), o3 = n2.filter((e4) => jt(C(t2, e4))).length;
      i2 && (i2.text = B(`ui.kd.wishOwned`, { n: o3, max: n2.length }) + (t2.prem && En() ? ` · ${B(`ui.kd.setHint`)}` : ``));
      let s2 = Nn();
      for (let [n3, i3] of r2) {
        let r3 = C(t2, n3);
        s2 !== a2 && In(i3.root, i3.art, n3, r3, i3.aw, i3.ah), i3.fill({ name: Ot(n3, r3), cost: k(r3) ?? 0, pts: e3.pts, have: jt(r3), on: n3 === this.pick, why: g[r3] && !U.sword ? B(`ui.kd.needSwordRide`) : `` });
      }
      a2 = s2;
    };
    rn(this.ctx.w.scene, { title: `${B(`ui.kd.sparkLink`)} · ${G.kyDuyen(t2.id)}`, sub: B(`ui.kd.sparkSub`), n: n2.length, pts: () => `${V(A(U).pts)} ${B(`ui.kd.ptsShort`)}`, cards: (e3, t3) => (r2 = n2.map((n3) => [n3, new on(e3, t3, () => {
      this.pick = n3, this.sync(), o2(), e3.dirty();
    }, () => this.spark(n3))])).map(([, e4]) => e4), foot: (e3, t3, n3) => {
      i2 = en(t3, e3, n3, [15, 11], ``);
    }, paint: o2 });
  }
  spark(e2) {
    if (e2 === `all`) return;
    let t2 = te(U, K.sec), n2 = C(t2, e2);
    this.run.spark(n2, k(n2), () => jt(n2), () => kt({ id: n2, slot: e2, dup: 0 }));
  }
  more(e2) {
    let n2 = K.sec, i2 = te(U, n2), a2 = S[ue(n2)].token, s2 = P(i2), c2 = this.pick;
    Gt(this.ctx.w.scene, e2, { title: G.kyDuyen(i2.id), lore: G.kyDuyenDesc(i2.id), feed: true, oddsTab: kn(), rules: [[`ky-duyen`, B(`ui.kd.wishNote`)], [`ky-duyen-thiem`, Dn(i2)]], build: (e3, l2, u2) => {
      let d2, f2, p2;
      if (c2 === `all`) {
        let e4 = s2.map((e5) => C(i2, e5)), n3 = e4.filter(jt).length;
        d2 = `${G.kyDuyen(i2.id)} · ${B(`ui.kd.wishOwned`, { n: n3, max: e4.length })}`, f2 = [...De(t(e4.map((e5) => g[e5]?.mods ?? (r[e5] ? _(r[e5]) : {})))), ...i2.prem && En() ? [B(`ui.kd.fullSetTitle`, { title: G.title(i2.prem.title) })] : []].join(` · `), p2 = n3 === e4.length;
      } else {
        let e4 = C(i2, c2), t2 = r[e4], n3 = g[e4];
        d2 = `${It(e4)} · ${Ot(c2, e4)}`, f2 = n3 ? De(n3.mods ?? {}).join(` · `) : [...De(_(t2)), B(`ui.kd.points`, { n: o[t2.tier] ?? 0 })].join(` · `), p2 = jt(e4);
      }
      let m2 = Kt(l2, e3, d2);
      if (m2.add(new X(l2, {}, { px: l2.fs(`xs`), weight: 500, color: J.up }, 1.45, 0, f2)).setWrap(u2), p2 && m2.add(new Y(l2, { dir: `row` })).add(new We(l2, {}, { text: B(`ui.kd.owned`), tone: `success`, icon: `check-mark` })), r[i2.outfit]?.fxSkin && En() && (c2 === `all` || c2 === `outfit`)) {
        m2.add(new X(l2, {}, { px: l2.fs(`xs`), weight: 700, color: q.purple600 }, 1.45, 0, B(`ui.kd.fxSkin`))).setWrap(u2);
        let e4 = m2.add(new Y(l2, { dir: `row` })).add(new Ke(l2, {}, { size: H.row, variant: `line`, icon: `sparkles`, text: B(`ui.kd.fxSkinBtn`) }, () => {
          Be(), this.skinPop(e4, i2);
        }));
      }
      let h2 = Kt(l2, e3, B(`ui.vt.v2.each`)), v2 = h2.add(new it(l2, { w: u2 }, 6, 6, `start`));
      for (let e4 of I(i2)) {
        if (`excl` in e4) continue;
        let t2 = `hon` in e4 ? { id: a2, qty: e4.hon } : e4.reward.items?.[0], n3 = `reward` in e4 ? e4.reward.linhThach ?? 0 : 0;
        t2 ? Vt(l2, v2, t2, 34, `kd-xam-${t2.id}`) : n3 && Ut(l2, v2, new ct(l2, {}, { glyph: ot.linhThach, amount: n3, name: B(`ui.money.linhThach`) }, 34), B(`ui.money.linhThach`));
      }
      h2.add(new X(l2, {}, { px: l2.fs(`xs`), weight: 600, color: J.body }, 1.45, 0, `${B(`ui.kd.honWeek`, { name: G.item(a2) })} · ${Ee(T(n2) - n2)}`)).setWrap(u2);
    } });
  }
  skinPop(e2, t2) {
    let n2 = t2.gender ?? (U.appearance?.gender === `nam` ? `nam` : `nu`), r2 = this.ctx.w.scene;
    Ue(r2, { x: r2.scale.width / 2, y: r2.scale.height / 2, w: 0, h: 0 }, { title: B(`ui.kd.fxSkinBtn`), icon: `sparkles`, width: 640, pad: [0, 0, 8, 0], cloud: false }, (e3, r3, i2, a2) => {
      let o2 = a2 - 28, [s2, c2] = zt(t2), l2 = e3.add(new Y(i2, { w: a2, h: Math.round(a2 * Tn.h / Tn.w), shrink: 0 })), u2 = l2.add(new at(i2, { abs: { x: 0, y: 0 }, w: a2, h: l2.lay.h }, Tn)), d2 = e3.add(new Y(i2, { dir: `col`, align: `stretch`, gap: 6, pad: [2, 14] }));
      d2.add(new X(i2, {}, { px: i2.fs(`md`), weight: 800, color: J.title }, 1.25, 0, G.kyDuyen(t2.id))).setWrap(o2);
      let f2 = d2.add(new Y(i2, { dir: `row`, gap: 6 })), p2 = d2.add(new X(i2, {}, { px: i2.fs(`sm`), weight: 500, color: J.body }, 1.45, 0, ``));
      p2.setWrap(o2), d2.add(new X(i2, {}, { px: i2.fs(`sm`), weight: 700, color: s2 >= c2 ? J.up : J.title }, 1.45, 0, s2 >= c2 ? B(`ui.kd.fxSkinDone`) : B(`ui.kd.fxSkinHave`, { n: s2, max: c2 }))).setWrap(o2);
      let m2 = (e4) => {
        n2 = e4, g2.forEach((t3, n3) => t3.set({ on: h2[n3] === e4 })), u2.src(R(`art/skin-${t2.outfit}-${e4}`)), p2.text = B(e4 === `nu` ? `ui.kd.fxSkinNu` : `ui.kd.fxSkinNam`), tt(p2);
      }, h2 = [`nu`, `nam`].filter((e4) => !t2.gender || e4 === t2.gender), g2 = h2.map((e4) => f2.add(new Ge(i2, {}, { text: B(`ui.kd.fxSkinGen.${e4}`), on: e4 === n2 }, () => m2(e4))));
      m2(n2);
    });
  }
  openWish() {
    this.wishBtn && this.wishPop(this.wishBtn);
  }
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
  openReveal(e2) {
    return qn(this.ctx.w.scene, this.run, e2);
  }
  oddsPop(e2) {
    An(this.ctx.w.scene, e2);
  }
  wishPop(e2) {
    let t2 = te(U, K.sec), n2 = this.ctx.w.scene, r2 = K.sec, i2 = v.filter((e3) => M(e3, r2) && ie(U, e3)).sort(oe);
    an(n2, { title: B(`ui.kd.wishTitle`), icon: `lotus`, w: [940, 357], gap: [12, 8], pad: [[0, 0], [0, 0], [13, 9], [0, 0]] }, (e3, n3, a2, o2) => {
      let s2 = H.narrow, c2 = Q(n3, $([14, 6])), l2 = a2 - 2 * c2, u2 = Un(n3, a2, i2), d2 = e3.add(new et(n3, { w: a2, h: u2.H, shrink: 0 })), f2 = /* @__PURE__ */ new Map(), p2 = (e4, t3, r3) => {
        let i3 = new tn(n3, t3, r3, { bg: me(`bg/${e4.bg}`), look: U.sect ? { ...Mn(), outfit: e4.outfit } : null }, G.kyDuyen(e4.id), () => N2(e4), { pic: [0.7, 0.675], px: [14.5, 11.5] });
        return f2.set(e4.id, i3), i3;
      }, m2 = (e4) => ({ k: e4, xs: i2.filter((t3) => Ln(t3) === e4) }), h2 = (e4) => Qt(n3, B(Rn[e4][0]), vt(n3, $([16.5, 10.5])), Q(n3, $([28.5, 17.3])), `cream`, Rn[e4][1]), g2 = Q(n3, $([5, 3])), _2 = Q(n3, $([18, 13.7])), v2 = s2 ? Math.round(l2 * 0.257) : Q(n3, 158), y2 = s2 ? Math.round(l2 * 0.26) : Q(n3, 126), b2 = H.short, x2 = b2 ? 4 : 5, ee2 = (e4, t3, r3, i3, a3, o3) => {
        let s3 = e4.add(new Y(n3, { dir: `col`, align: `stretch`, gap: Q(n3, $([8, 6.5])), ...o3 ? { w: o3, shrink: 0 } : { grow: 1 } })), c3 = s3.add(new Y(n3, { dir: `row`, align: `center`, gap: Q(n3, $([10, 5])) })), u3 = c3.add(h2(t3.k)), d3 = u3.kids[1], f3 = vt(n3, $([16.5, 10.5]));
        u3.measure(), u3.mw > (o3 ?? l2) && Re(d3, f3, Math.max(1, d3.mw - (u3.mw - (o3 ?? l2))), 0.7), a3 && (c3.add(Zt(n3)).lay.grow = 1);
        let m3 = s3.add(new Y(n3, { dir: `col`, gap: g2 }));
        t3.xs.forEach((e5, t4) => {
          t4 % x2 === 0 && m3.add(new Y(n3, { dir: `row`, gap: g2 })), m3.kids.at(-1).add(p2(e5, r3, b2 ? Math.round(r3 * 1.35) : i3));
        });
      }, S2 = m2(0), w2 = m2(1), T2 = m2(2), E2 = e3.add(new Y(n3, { dir: `col`, align: `stretch`, gap: Q(n3, $([12, 9])), pad: [0, c2] })), te2 = (e4, t3) => Math.floor((l2 - (Math.max(t3, e4) - 1) * g2) / Math.max(t3, e4));
      if (!b2 && S2.xs.length && w2.xs.length && S2.xs.length * 1.45 + w2.xs.length <= 5.8) {
        let e4 = (l2 - _2 - (S2.xs.length - 1 + w2.xs.length - 1) * g2) / (S2.xs.length * 1.45 + w2.xs.length), t3 = Math.floor(e4 * 1.45), r3 = E2.add(new Y(n3, { dir: `row`, align: `stretch`, gap: _2 / 2 }));
        ee2(r3, S2, t3, v2, false, S2.xs.length * t3 + (S2.xs.length - 1) * g2), r3.add(new Ae(n3, { w: Math.max(1, Q(n3, 1.5)), shrink: 0 }, `kd-wish-sep`, { r: 1, fill: `#e3e8f0` })), ee2(r3, w2, Math.floor(e4), v2, true);
      } else for (let e4 of [S2, w2]) e4.xs.length && ee2(E2, e4, te2(Math.min(e4.xs.length, x2), x2), v2, true);
      T2.xs.length && ee2(E2, T2, te2(Math.min(T2.xs.length, x2), x2), y2, true);
      let D2 = o2.add(new Y(n3, { dir: `row`, align: `center`, justify: `between`, gap: Q(n3, 12), grow: 1, shrink: 1, w: 0, pad: [0, c2] })), O2 = D2.add(new Y(n3, { dir: s2 ? `col` : `row`, align: s2 ? `start` : `center`, gap: Q(n3, $([16, 2])), shrink: 1 })), k2 = vt(n3, $([21, 14])), A2 = O2.add(new X(n3, {}, { px: k2, weight: 800, color: J.title }, 1.2, 0));
      s2 || O2.add(new Me(n3, {}, { px: vt(n3, 21), weight: 500, color: `#c3cad8` }, `│`));
      let ne2 = O2.add(new Me(n3, {}, { px: vt(n3, $([16, 11])), weight: 700, color: J.sub })), j2 = Q(n3, $([219, 139])), re2 = D2.add(new Ke(n3, { h: Q(n3, $([45, 37])) }, { variant: `gold`, text: B(`ui.kd.wishThis`), dims: { w: j2 }, px: vt(n3, $([21, 15.5])) }, () => {
        Be(), this.run.wish(M2.id);
      })), M2 = t2, ie2 = (e4) => P(e4).filter((t3) => jt(C(e4, t3))).length, N2 = (e4) => {
        M2 = e4;
        for (let n4 of i2) {
          let i3 = ie2(n4), a3 = P(n4).length;
          f2.get(n4.id)?.set(n4.id === e4.id, n4.id === t2.id, n4.id === t2.id ? B(`ui.vt.aim`) : ``, i3 >= a3, { count: `${i3}/${a3}`, hot: se(n4, r2) ? B(`ui.avatar.new`) : `` });
        }
        d2.replace((t3) => Promise.all(Wn(n3, t3, e4, a2, u2)), (e5) => this.ctx.w.crash(e5)), A2.text = G.kyDuyen(e4.id), ne2.text = B(`ui.kd.wishOwned`, { n: ie2(e4), max: P(e4).length });
        let o3 = s2 ? 0 : (O2.kids[1].measure(), ne2.measure(), O2.kids[1].mw + ne2.mw + 2 * Q(n3, 16));
        $t(A2, k2, l2 - j2 - Q(n3, 24) - o3), re2.set({ variant: e4.id === t2.id ? `line` : `gold`, text: e4.id === t2.id ? B(`ui.vt.aim`) : B(`ui.kd.wishThis`), disabled: e4.id === t2.id }), n3.dirty();
      };
      N2(t2);
    });
  }
  buyPop(e2) {
    let t2 = this.run.khoa;
    be.shop.loaded && t2.left && Jt(this.ctx.w.scene, { title: G.item(f), icon: `ky-duyen-thiem`, price: t2.KE.price, left: t2.left, limit: t2.limit, unit: B(`ui.kd.unit.thiem`), onBuy: (e3) => {
      Be(), this.run.buy(e3);
    } });
  }
};
function qn(e2, t2, n2) {
  let r2 = !!t2.sparkCards, i2 = t2.lastN, a2 = te(U, K.sec), o2 = n2.length + n2.reduce((e3, t3) => e3 + (t3.dup ?? 0), 0);
  return new ln(e2, { cards: n2, title: r2 ? B(`ui.kd.sparkGot`) : B(`ui.kd.gotN`, { n: n2.length }), splash: B(r2 ? `ui.kd.splashSpark` : `ui.kd.splashXam`), onclose: () => {
    r2 ? t2.sparkCards = null : t2.cards = null;
  }, strip: { bg: pe(`bg/${a2.bg}`), art: (e3, t3, n3, r3) => {
    let i3 = e3.add(new Fn(t3)), o3 = Math.min(n3 * 0.46, r3 * 1.7);
    i3.lay = { abs: { x: (n3 - o3) / 2, y: 0 }, w: o3, h: r3 }, i3.fit(o3, r3), i3.tint = a2.tint ?? q.gold300, i3.phase = `pop`;
  } }, line: r2 ? void 0 : () => `${B(`ui.kd.dupShort`, { n: V(o2) })} · ${B(`ui.kd.pityTiny`, { n: Math.max(1, 100 - A(U).pity) })}`, tag: (e3) => e3.rank !== `small` && !e3.icon ? B(`ui.kd.exclusive`) : ``, again: r2 ? void 0 : { text: B(i2 === 100 ? `ui.kd.again100` : i2 === 1 ? `ui.kd.again1` : `ui.kd.again10`), glyph: `ky-duyen-thiem`, label: G.item(f), cost: () => t2.cost(i2), go: () => Ht(e2, null, t2, i2, () => {
    t2.cards = null;
  }) } });
}
export { Mn as a, Sn as c, hn as d, pn as f, An as i, dn as l, Kn as n, qn as o, jn as r, bn as s, Fn as t, wn as u };
