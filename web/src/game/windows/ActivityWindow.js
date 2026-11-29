// Thiên Kiếp Lục — src/game/windows/ActivityWindow.js
import { U as e } from "../core/client.js";
import { s as t } from "../core/toastNoticeStore.js";
import { Wt as n } from "../data/nguyenThan.js";
import { Ia as r, Ko as i, ca as a, h as o, ha as s, ka as c, la as l, ma as u, oa as d, sa as f } from "../data/maps.js";
import { oo as p, pt as m } from "../data/tongVan.js";
import { _ as h, v as g } from "../data/contentRef.js";
import { d as _ } from "../data/liveops.js";
import { a as v, n as y, o as b } from "../data/artIndex.js";
import { S as x, _ as S, d as C, i as w, n as T, t as E, v as D, y as O } from "../core/i18nTranslator.js";
import { r as k, u as A } from "../core/gameSessionStore.js";
import { n as ee } from "../core/responsiveUiScaler.js";
import { a as te } from "../screens/LoginAndServerGateScreen.js";
import { f as j } from "../core/windowManagerStore.js";
import { t as M } from "../data/vietnameseDisplayNames.js";
import { a as N, u as P } from "../data/shared.js";
import { F, I as ne, b as I, fo as re, o as L, ya as R } from "../network/net.js";
import { n as ie } from "../engine/motion.js";
import "../core/assets.js";
import { G as ae, M as oe, Q as z, W as se, ct as ce, i as B, n as V, r as H, rt as U, tt as W, ut as le, z as ue } from "../ui/canvasFlexLayoutNode.js";
import { r as de } from "../ui/parts.js";
import { I as fe, N as pe } from "../ui/layout.js";
import { F as me, M as G, N as he, S as ge, _ as _e, c as ve, k as ye, s as be, y as K } from "../ui/pop.js";
import { a as q } from "../ui/scroll.js";
import { t as xe } from "../ui/portrait.js";
import { O as Se, S as Ce, T as we, _ as Te, c as Ee, g as De, l as Oe, m as ke, o as Ae, t as J, y as je } from "../ui/canvasButtonsAndInputs.js";
import { $ as Me, At as Ne, Dt as Pe, K as Fe, M as Ie, Mt as Le, Q as Re, U as ze, at as Be, ct as Ve, d as Y, kt as He, l as Ue, m as We, t as Ge, tt as Ke, w as qe, yt as Je, zt as Ye } from "../ui/window.js";
import { An as Xe, Dn as Ze, Mn as Qe, Sn as $e, cn as et, dn as tt, fn as nt, fr as rt, gi as it, gn as at, jn as ot, mn as X, on as st, pn as ct, t as lt, un as ut, ur as dt, wn as ft, xi as pt, yn as mt } from "../data/itemsAndEquipmentCatalog.js";
import { i as ht } from "../data/reward.js";
import { i as gt } from "../ui/mauPick.js";
import { E as _t } from "../data/cultivationFormulasCatalog.js";
import { c as vt } from "../engine/char.js";
import { a as Z, o as yt, s as bt, t as xt } from "../ui/claim.js";
import { n as St, t as Ct } from "../shared/ctx.v2.js";
import { t as wt } from "../shared/ctx.js";
import { n as Q, r as $, t as Tt } from "../shared/parts.js";
import { u as Et } from "../shared/bosses.js";
import { touchUnits } from "../ui/touchUiMetrics.js";

function reserveMobileActivityTask(row, action) {
  if (!D.touch || !D.narrow || !action) return row;
  row.lay.minH = touchUnits(row.root, 44, ue(), row.lay.minH ?? 0);
  row.tapFloor = true;
  row.tapMin = Math.max(row.tapMin ?? 0, 44);
  return row;
}

function Dt(e3, t2, n2) {
  let r2 = e3.length;
  if (!r2 || t2 >= e3[r2 - 1]) return 1;
  for (let i2 = 0; i2 < r2; i2++) if (t2 < e3[i2]) {
    let r3 = i2 ? e3[i2 - 1] : 0, a2 = i2 ? n2[i2 - 1] : 0, o2 = n2[i2];
    return a2 + Math.max(0, t2 - r3) / (e3[i2] - r3) * (o2 - a2);
  }
  return 1;
}
var Ot = (e3, t2, n2) => n2 && t2 < e3.need ? `${Math.min(t2, e3.need)}/${e3.need} · ${n2.sub}` : `${Math.min(t2, e3.need)}/${e3.need}`, kt = () => D.narrow && !D.short, At = { color: `#ffffff`, halo: z.navy900, stroke: 4, shadowY: 1 }, jt = { m: { artH: 180, tx: 12, ty: 35.5, tpx: 12.5, ny: 53, npx: 20, nr: 7.6, ncy: 44.4, npx2: 11, coin: 23, col: 65, foot: 149, sizes: [32, 31.5, 32, 32.5, 37], rcy: 153.4, rh: 9.5, knob: 9.5, lcy: 167, lpx: 10.5, fade: 0.05 }, d: { artH: 262, tx: 19.5, ty: 68, tpx: 18, ny: 96, npx: 27, nr: 7, ncy: 61, npx2: 15, coin: 32, col: 154, foot: 206, sizes: [50, 52, 53, 56, 68], rcy: 216, rh: 13, knob: 19, lcy: 240, lpx: 15, fade: 0.06 } }, Mt = (e3, t2) => new ge(e3, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, (e4, t3, n2, r2) => {
  let i2 = e4.createRadialGradient(n2 / 2, r2 / 2, 0, n2 / 2, r2 / 2, n2 / 2);
  i2.addColorStop(0, `rgba(255,226,96,1)`), i2.addColorStop(0.5, le(z.gold400, 0.95)), i2.addColorStop(0.75, le(z.gold400, 0.55)), i2.addColorStop(1, le(z.gold400, 0)), e4.fillStyle = i2, e4.fillRect(0, 0, n2, r2);
}, 0, () => `act-ready-glow2`);
function Nt(e3, t2, n2, r2, i2, a2) {
  return new ge(e3, { abs: { x: 0, y: 0 } }, (e4, o2, s2, c2) => {
    let l2 = Dt(t2, n2, r2), u2 = t2.map((e5) => n2 >= e5), d2 = c2 * 0.7, f2 = (c2 - d2) / 2, p2 = d2 / 2, m2 = Math.max(1, 1.5 * o2), [h2, g2, _2, v2] = a2 ? [`#5f8f68`, `#bfeccc`, `#14a066`, `#06764b`] : [`#1d5a46`, `#a3f3d4`, `#52d6a6`, `#2bb385`];
    e4.beginPath(), e4.roundRect(0, f2, s2, d2, p2), e4.fillStyle = h2, e4.fill();
    let y2 = e4.createLinearGradient(0, f2, 0, f2 + d2);
    y2.addColorStop(0, g2), y2.addColorStop(0.35, _2), y2.addColorStop(1, v2), e4.beginPath(), e4.roundRect(m2, f2 + m2, s2 - m2 * 2, d2 - m2 * 2, p2 - m2), e4.fillStyle = y2, e4.fill();
    let b2 = (s2 - m2 * 2) * l2;
    if (b2 > 0) {
      let t3 = e4.createLinearGradient(0, f2, 0, f2 + d2);
      t3.addColorStop(0, z.gold200), t3.addColorStop(1, z.gold500), e4.beginPath(), e4.roundRect(m2, f2 + m2, Math.max(d2 - m2 * 2, b2), d2 - m2 * 2, p2 - m2), e4.fillStyle = t3, e4.fill();
    }
    let x2 = Math.min(c2 / 2, i2 * o2 / 2);
    r2.forEach((t3, n3) => {
      let r3 = Math.min(s2 - x2, Math.max(x2, t3 * s2));
      e4.beginPath(), e4.arc(r3, c2 / 2, x2, 0, Math.PI * 2), e4.fillStyle = a2 ? `#3d7a52` : h2, e4.fill(), e4.beginPath(), e4.arc(r3, c2 / 2, x2 - m2, 0, Math.PI * 2), e4.fillStyle = u2[n3] ? z.gold300 : a2 ? `#fcefb4` : `#8deec4`, e4.fill(), e4.beginPath(), e4.arc(r3 - x2 * 0.25, c2 / 2 - x2 * 0.3, x2 * 0.35, 0, Math.PI * 2), e4.fillStyle = `rgba(255,255,255,0.7)`, e4.fill();
    });
  });
}
function Pt(e3, t2, n2, r2, i2) {
  let a2 = kt(), o2 = a2 ? { w: 207, chest: 34, t: 11, s: 9, cell: 34, gap: 7, hg: 8 } : { w: 278, chest: 52, t: 18, s: 13.5, cell: 46.5, gap: 13.5, hg: 12 }, s2 = e3.root;
  Se(e3.scene, q(e3), (e4, s3, c2) => {
    e4.lay.gap = Q(c2, a2 ? 5 : 8);
    let l2 = e4.add(new H(c2, { dir: `row`, align: `center`, gap: Q(c2, o2.hg), pad: [0, 30, 0, 0] }));
    l2.add(new Ye(c2, i2 ? `open-treasure-chest` : `locked-chest`, Q(c2, o2.chest)));
    let u2 = l2.add(new H(c2, { dir: `col`, align: `start`, gap: Q(c2, 2) }));
    u2.add(new V(c2, {}, { px: $(c2, o2.t), weight: 900, color: W.title }, t2)), !i2 && r2 > 0 && u2.add(new V(c2, {}, { px: $(c2, o2.s), weight: 800, color: W.down }, S(`ui.activity.lackPts`, { n: r2 })));
    let d2 = e4.add(new Ue(c2, {}, { gap: Q(c2, o2.gap) })), f2 = new ht(c2, {}, n2 ?? {}, Q(c2, o2.cell));
    for (let e5 of f2.cells) f2.detach(e5), d2.add(e5);
    f2.destroy();
  }, { width: Q(s2, o2.w), place: `down`, tail: true, fit: true });
}
var Ft = class extends H {
  placeFn;
  artH;
  top;
  constructor(e3, t2, n2, r2) {
    super(e3, {}), this.placeFn = r2, this.artH = t2, this.top = n2;
  }
  intrinsic() {
    return this.lay.h = Math.max(0, this.artH - this.top()), super.intrinsic(), [0, this.lay.h];
  }
  arrange(e3, t2, n2, r2) {
    this.placeFn(n2);
    for (let e4 of this.kids) e4.shown && e4.measure();
    super.arrange(e3, t2, n2, r2);
  }
};
function activityResetInset(e3, t2, n2) {
  return D.touch && !kt() ? Math.max(n2, Math.max(0, 44 * ue() / e3.k - t2) / 2 + ue() / e3.k) : n2;
}
function activityForegroundTop(top, titleY, resetY, resetRow) {
  if (!D.touch || !kt()) return top;
  resetRow.measure();
  // Only the artwork may extend into the pinned tabs' complete touch band.
  return Math.min(top, titleY, resetY - resetRow.mh / 2);
}
function It(e3, t2, n2) {
  let r2 = e3.r, a2 = e3.sec(), o2 = ut(a2), s2 = mt(a2), c2 = kt(), l2 = c2 ? jt.m : jt.d, u2 = k, d2 = (e4) => Q(r2, e4 * n2) / (c2 ? ee : 1), f2 = (e4) => $(r2, e4), p2 = () => e3.top?.() ?? 0, [, m2, , h2] = Ge(), g2 = d2(l2.artH), v2 = Ze(X(a2), a2), x2 = [...v2.timed, ...v2.allDay].reduce((e4, t3) => e4 + t3.points, 0), w2 = i.map((t3, n3) => {
    let r3 = { k: `act`, i: n3 }, i2 = yt(r3);
    return { at: t3.need, req: r3, key: i2, got: !!xt(o2?.got, n3), ready: e3.can(r3), reward: _(u2, n3), label: S(`ui.activity.pointsN`, { n: t3.need }) };
  }), T2 = (e4) => d2(l2.sizes[e4]) * (w2[e4].ready && !w2[e4].got ? 1.15 : 1), E2 = 2.1, D2 = (e4) => {
    let t3 = e4 / g2 > 2.8 ? `art/act-hero-tam-d` : `art/act-hero-tam-m`;
    return b(t3) ? t3 : `art/win-activity`;
  }, foregroundTop = () => activityForegroundTop(p2(), d2(l2.ty), d2(l2.ncy), M2), O2 = t2.add(new Ft(r2, g2, foregroundTop, (e4) => {
    let t3 = foregroundTop(), n3 = (e5) => d2(e5) - h2;
    A2.lay.abs = { x: -h2, y: -p2() }, A2.lay.w = e4 + h2 + m2 + 8, A2.lay.h = g2 + p2() - t3, A2.src(y(D2(e4))), te2.lay.abs = { x: n3(l2.tx), y: d2(l2.ty) - t3 }, j2.lay.abs = { x: n3(l2.tx), y: d2(l2.ny) - t3 }, M2.measure(), M2.lay.abs = { r: activityResetInset(r2, activityHelp.mw, d2(l2.nr)) - m2, y: d2(l2.ncy) - t3 - M2.mh / 2 };
    let r3 = c2 ? Math.min(d2(l2.col), e4 / w2.length) : d2(l2.col), i2 = (t4) => e4 / 2 + (t4 - (w2.length - 1) / 2) * r3;
    w2.forEach((e5, n4) => {
      let r4 = T2(n4), a4 = ne2[n4];
      a4.lay.abs = { x: i2(n4) - r4 / 2, y: d2(l2.foot) - t3 - r4 }, F2[n4] && (F2[n4].lay.abs = { x: i2(n4) - r4 * E2 / 2, y: d2(l2.foot) - t3 - r4 / 2 - r4 * E2 / 2 });
      let o4 = I2[n4];
      o4.measure(), o4.lay.abs = { x: i2(n4) - o4.mw / 2, y: d2(l2.lcy) - t3 - o4.mh / 2 };
    });
    let a3 = c2 ? i2(0) - r3 / 2 : i2(0) - d2(l2.rh) / 2, o3 = (c2 ? i2(w2.length - 1) + r3 / 2 : i2(w2.length - 1) + d2(l2.rh) / 2) - a3, u3 = d2(Math.max(l2.rh / 0.7, l2.knob));
    P2.lay.abs = { x: a3, y: d2(l2.rcy) - t3 - u3 / 2 }, P2.lay.w = o3, P2.lay.h = u3, N2.splice(0, N2.length, ...w2.map((e5, t4) => (i2(t4) - a3) / o3)), P2.update(`${Math.round(o3)}x${Math.round(u3)}|${s2}`);
  })), A2 = O2.add(new K(r2, { abs: { x: 0, y: 0 } }, ``, { focus: [0.5, c2 ? 0.55 : 0.6], overlay: (e4, t3, n3) => qe(e4, t3, n3, l2.fade) })), te2 = O2.add(new V(r2, {}, { px: f2(l2.tpx), weight: 800, ...At }, c2 ? S(`ui.activity.pointsToday`).replace(/[:：]\s*$/, ``) : S(`ui.activity.pointsToday`))), j2 = O2.add(new H(r2, { dir: `row`, align: `end` }));
  j2.add(new V(r2, {}, { px: f2(l2.npx), weight: 900, ...At, color: c2 ? `#ffffff` : `#ffd84a` }, String(s2))), j2.add(new V(r2, {}, { px: f2(l2.npx), weight: 900, ...At }, ` / ${x2}`));
  let M2 = O2.add(new H(r2, { dir: `row`, align: `center`, gap: d2(c2 ? 6 : 8) }));
  M2.add(new V(r2, {}, { px: f2(l2.npx2), weight: 800, ...At, stroke: 3.5 }, S(`ui.activity.resetAt`)));
  let activityHelp = M2.add(new ze(r2, {}, () => S(`ui.activity.tab.daily`), () => [[`checklist`, S(`ui.activity.help`)]], Math.round(d2(l2.coin))));
  activityHelp.tapFloor = !c2;
  let N2 = [], P2 = O2.add(Nt(r2, w2.map((e4) => e4.at), s2, N2, d2(l2.knob), c2)), F2 = [], ne2 = [], I2 = [];
  return w2.forEach((t3, n3) => {
    let i2 = T2(n3), a3 = t3.ready && !t3.got, o3 = a3 ? O2.add(Mt(r2, i2 * E2)) : null;
    F2.push(o3);
    let u3 = O2.add(new H(r2, { w: i2, h: i2 })), d3 = u3.add(new Ye(r2, t3.got ? `open-treasure-chest` : `locked-chest`, i2));
    t3.got && d3.c.setAlpha(0.75);
    let p3 = u3.add(new de(r2, Math.round(i2 * 0.4), `cycle`, z.gold800));
    if (p3.lay.abs = { x: i2 * 0.3, y: i2 * 0.3 }, ne2.push(u3), e3.bind(() => {
      p3.shown = e3.eventAction.at(t3.key);
    }), o3 && !ie()) {
      let t4 = { o: 0 }, n4 = [e3.w.scene.tweens.add({ targets: o3.c, alpha: 0.7, duration: 700, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }), e3.w.scene.tweens.add({ targets: t4, o: -6, duration: 700, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => {
        u3.c.y = Math.round((u3.y + t4.o) * u3.k);
      } })];
      o3.c.once(`destroy`, () => n4.forEach((e4) => e4.remove()));
    }
    let m3 = () => Pt(u3, t3.label, t3.reward, t3.at - s2, t3.got);
    u3.onTap(() => {
      let n4 = e3.eventAction.at(t3.key), r3 = !!Z() || e3.eventAction.on && !n4;
      a3 && !n4 && !r3 ? bt(e3.eventAction, t3.req) : m3();
    }, m3), I2.push(O2.add(new V(r2, {}, { px: f2(l2.lpx), weight: 800, ...At, stroke: 3.5, color: s2 >= t3.at ? `#ffd84a` : `#ffffff` }, c2 ? C(t3.at) : t3.label)));
  }), O2;
}
var Lt = { key: (e3) => {
  let t2 = e3.sec(), n2 = ut(t2), r2 = X(t2), a2 = Ze(r2, t2), o2 = [...a2.timed, ...a2.allDay].map((e4) => +((n2?.n[e4.key] ?? 0) >= e4.need)).join(``);
  return JSON.stringify([o2, n2?.got, mt(t2), a2.best, a2.timed.map((e4) => e4.key), a2.allDay.map((e4) => e4.key), a2.timed.map((e4) => ct(r2, e4.key)?.live), i.map((t3, n3) => e3.can({ k: `act`, i: n3 })), kt()]);
}, build(e3, t2) {
  let n2 = e3.r, r2 = e3.sec(), i2 = ut(r2), a2 = X(r2), o2 = Ze(a2, r2), s2 = kt(), c2 = s2 ? 1 : Math.min(1, e3.inner() / Q(n2, 876), D.short ? 0.72 : 1), l2 = (e4) => Q(n2, e4 * c2), u2 = (e4) => $(n2, e4);
  It(e3, t2, c2);
  let d2 = s2 ? 0 : l2(14.5), f2 = l2(40), p2 = t2.add(new H(n2, { dir: `col`, align: `stretch`, gap: l2(s2 ? 4 : 6), pad: [l2(s2 ? 3 : 2), 0, l2(s2 ? 4 : 6), 0] })), m2 = () => e3.inner() - d2 * 2, h2 = () => !s2 && m2() >= 612 ? 2 : 1, g2 = () => (m2() - (h2() - 1) * f2) / h2(), _2 = l2(s2 ? 58.5 : 70), v2 = l2(s2 ? 24.5 : 27), y2 = l2(s2 ? 8 : 9), b2 = [], x2 = (e4, t3, r3 = false) => {
    let c3 = i2?.n[t3.key] ?? 0, d3 = c3 >= t3.need, f3 = d3 ? void 0 : et[t3.key], p3 = ct(a2, t3.key), m3 = !d3 && t3.key === o2.best, h3 = Math.round(l2(s2 ? 16 : 22)), x3 = d3 ? (h3 - y2) / 2 : 0, C3 = l2(s2 ? 8.3 : 6), w3 = m3 ? l2(s2 ? 3.6 : 7) : l2(s2 ? 14 : 10) - x3, T3 = new H(n2, { dir: `row`, align: `center`, gap: m3 ? l2(s2 ? 8 : 10.5) : l2(s2 ? 14 : 16) - x3 });
    if (T3.add(new V(n2, {}, { px: u2(s2 ? 15 : 16.5), weight: 800, color: d3 ? W.up : W.value }, `+${t3.points}`)), m3 && f3) {
      let e5 = T3.add(new J(n2, { shrink: 0 }, { size: D.ctl, variant: `gold`, icon: `compass`, text: S(`ui.activity.go`), px: u2(s2 ? 11 : 13), dims: { minW: _2 } }, f3));
      e5.lay.h = v2, e5.tapFloor = !s2;
    } else if (d3) T3.add(new B(n2, { w: h3, h: h3, dir: `row`, align: `center`, justify: `center` }, `act-ok`, { r: U.pill, inset: [[2, `#ffffff`]], fill: z.jade500, drop: [[2, 0, `rgba(20,30,60,0.3)`]] })).add(new de(n2, Math.round(h3 * 0.54), `check-mark`, `#ffffff`));
    else {
      let e5 = T3.add(new H(n2, { w: y2, h: y2 * 1.4, dir: `row`, align: `center`, justify: `center` }));
      f3 && e5.add(new Oe(n2, { w: 12, h: 12 }, Ce(n2.scene, ce(z.sky700, 70, z.navy800), e5.k)));
    }
    let E3 = e4.add(new Tt(n2, { pad: [0, w3, 0, C3], minH: l2(s2 ? m3 ? 33 : r3 ? 25.7 : 23.8 : r3 ? 34 : 30) }, { icon: t3.icon, iconSize: Math.round(l2(s2 ? 22.5 : r3 ? 32 : 30)), title: M.liveops(t3.key, t3.name), titleLines: 2, titlePx: u2(s2 ? 10.5 : 14), sub: Ot(t3, c3, p3), subLines: 9, subPx: u2(s2 ? 9.5 : 11.6), ...!d3 && p3?.live && { subColor: W.warn, subWeight: 700 }, width: () => g2() - (w3 - C3) - l2(s2 ? 4 : 8), highlight: m3, lh: [1.15, 1.1], titleFit: 0.85 }, f3));
    E3.lay.gap = l2(s2 ? 9.5 : 12), E3.tapFloor = !s2, reserveMobileActivityTask(E3, f3), E3.trail.add(T3), b2.push([E3, t3]);
  }, C2 = (e4, t3) => {
    let r3 = e4.add(new H(n2, { dir: `row`, align: `center`, gap: l2(s2 ? 5 : 7), pad: [0, 0, 0, l2(3)] }));
    r3.add(Me(n2, Math.round(l2(s2 ? 7.5 : 11)))), r3.add(new V(n2, { shrink: 1 }, { px: u2(s2 ? 13 : 17.5), weight: 800, color: ce(z.blue500, 72, z.navy900) }, t3));
  }, w2 = nt(a2, 0, r2), T2 = (e4) => {
    let t3 = ct(a2, e4.key)?.key;
    return [...w2.line, ...w2.repeat.flatMap((e5) => e5.slots)].filter((e5) => e5.key === t3 && r2 < e5.end).reduce((e5, t4) => Math.min(e5, t4.at), 1 / 0);
  }, E2 = (e4) => (i2?.n[e4.key] ?? 0) >= e4.need, O2 = [...o2.timed].sort((e4, t3) => Number(E2(e4)) - Number(E2(t3)) || T2(e4) - T2(t3)), k2 = [...o2.allDay].sort((e4, t3) => Number(t3.key === o2.best) - Number(e4.key === o2.best) || Number(E2(e4)) - Number(E2(t3))), A2 = [[S(`ui.activity.timed`), O2], [S(`ui.activity.allDay`), k2]];
  O2.every(E2) && A2.reverse();
  for (let [e4, t3] of A2) {
    if (!t3.length) continue;
    let r3 = p2.add(new H(n2, { dir: `col`, align: `stretch`, gap: l2(s2 ? 2 : 3) }));
    C2(r3, e4);
    let i3 = r3.add(new H(n2, { dir: `col`, align: `stretch`, pad: [0, d2, 0, d2] })).add(new Y(n2, {}, { cols: h2, gap: f2, rowGap: 0, width: m2 }));
    t3.forEach((e5, r4) => {
      r4 === t3.length - 1 && t3.length % 2 && h2() === 2 && i3.add(new H(n2, {})), x2(i3, e5, t3 === O2);
    });
  }
  e3.bind(() => {
    let t3 = e3.sec(), n3 = ut(t3), r3 = X(t3);
    for (let [e4, t4] of b2) e4.setSub(Ot(t4, n3?.n[t4.key] ?? 0, ct(r3, t4.key)));
  });
} }, Rt = () => D.narrow && !D.short, zt = { color: `#ffffff`, halo: z.navy900, stroke: 4, shadowY: 1 }, Bt = { r: 8, border: [1, `#dfe3e8`], fill: [[0, `#f4f5f7`], [1, `#e9ecf0`]] };
function Vt(e3, t2) {
  let n2 = /* @__PURE__ */ new Map();
  for (let t3 of [...e3.line, ...e3.repeat.flatMap((e4) => e4.slots)]) n2.set(t3.key, [...n2.get(t3.key) ?? [], t3]);
  let r2 = (n3) => {
    if (!e3.isToday) return [0, n3[0].at];
    let r3 = n3.find((e4) => t2 >= e4.at && t2 < e4.end), i2 = n3.find((e4) => t2 < e4.at);
    return r3 ? [0, r3.at] : i2 ? [1, i2.at] : [2, n3[0].at];
  };
  return [...n2].filter(([t3]) => e3.by.has(t3)).map(([t3, n3]) => ({ key: t3, cr: e3.by.get(t3), slots: n3.sort((e4, t4) => e4.at - t4.at) })).sort((e4, t3) => {
    let [n3, i2] = r2(e4.slots), [a2, o2] = r2(t3.slots);
    return n3 - a2 || i2 - o2;
  });
}
function Ht(e3, t2, n2, r2 = 9) {
  let i2 = $e(t2.key, D.narrow), a2 = new H(e3, { dir: `row`, align: `center`, gap: Math.round(n2 * 0.22) });
  if (!i2) return a2;
  let o2 = i2.items.slice(0, r2);
  o2.length && a2.add(new ht(e3, {}, { items: o2.map((e4) => ({ id: e4, qty: 1 })) }, n2, { exact: true }));
  let s2 = r2 - o2.length;
  if (i2.gear && s2-- > 0) {
    let t3 = a2.add(new ye(e3, {}, n2));
    t3.setIcon(i2.gearIcon), t3.onTap(() => _e(t3.scene, q(t3), S(`ui.kind.gear`)));
  }
  if (s2 > 0) {
    if (i2.tuViRun) {
      let t3 = a2.add(new ht(e3, {}, { tuVi: i2.tuViRun.n }, n2, { exact: true })), r3 = S(i2.tuViRun.pvp ? `ui.activity.tuViTipPvp` : `ui.activity.tuViTip`, { x: C(Math.round(i2.tuViRun.x * 10) / 10) });
      t3.onTap(() => _e(t3.scene, q(t3), r3));
    } else if (i2.tuVi) {
      let t3 = a2.add(new ye(e3, {}, n2));
      t3.setIcon(`lightning-helix`), t3.onTap(() => _e(t3.scene, q(t3), S(`ui.money.tuVi`)));
    }
  }
  return a2;
}
function Ut(e3, t2, n2, r2, i2, a2) {
  let o2 = Rt(), s2 = e3.r, c2 = e3.sec(), l2 = e3.ui.dayOff === 0, u2 = o2 ? { w: 0, band: 54, name: 20, sub: 14, pill: [18, 11], cell: 34, cgap: 7, tip: 9.5, btn: [299, 31, 14, 18], pad: 12 } : { w: 424, band: 105, name: 31, sub: 18, pill: [25, 16], cell: 58.5, cgap: 19, tip: 13.5, btn: [389, 45, 20, 26], pad: 21 };
  Se(e3.w.scene, q(t2), (t3, d2, f2) => {
    let p2 = (e4) => Q(f2, e4), m2 = (e4) => $(f2, e4);
    t3.lay.gap = p2(o2 ? 6 : 10);
    let h2 = t3.add(new H(f2, { h: p2(u2.band), shrink: 0, dir: `col`, justify: `center`, align: o2 ? `start` : `center`, pad: [0, p2(o2 ? 40 : 30), 0, p2(o2 ? 10 : 160)] })), g2 = h2.add(new K(f2, { abs: { x: 0, y: 0 } }, y(tt(n2.key)), { focus: [0.5, 0.5] }));
    if (h2.arrange = /* @__PURE__ */ ((e4) => (t4, n3, r3, i3) => {
      g2.lay.w = r3, g2.lay.h = i3, g2.measure(), e4(t4, n3, r3, i3);
    })(h2.arrange.bind(h2)), h2.add(new V(f2, {}, { px: m2(u2.name), weight: 900, ...zt, stroke: 5 }, n2.title)), i2) {
      let t4 = h2.add(new V(f2, {}, { px: m2(u2.sub), weight: 800, ...zt, color: `#ffe066` }, typeof i2 == `string` ? i2 : i2()));
      typeof i2 == `function` && He(t4, () => {
        let e4 = i2();
        e4 !== t4.text && (t4.text = e4);
      }, (t5) => e3.w.crash(t5));
    }
    let _2 = t3.add(new H(f2, { dir: `col`, align: `stretch`, gap: p2(o2 ? 6 : 10), pad: [0, p2(u2.pad), 0, p2(u2.pad)] }));
    if (r2.length) {
      let e4 = l2 ? r2.find((e5) => c2 < e5.at) : void 0, t4 = _2.add(new Y(f2, {}, { cols: 2, gap: p2(o2 ? 20 : 25), rowGap: p2(o2 ? 5 : 8) }));
      for (let n3 of r2) {
        let r3 = l2 ? c2 >= n3.end ? `past` : c2 >= n3.at ? `live` : n3 === e4 ? `next` : `later` : `later`;
        t4.add(Gt(f2, `${T(n3.at)} – ${T(n3.end)}`, r3, m2(u2.pill[1]), p2(u2.pill[0]), p2(8)));
      }
    }
    let v2 = Ht(f2, n2, p2(u2.cell));
    v2.lay.gap = p2(u2.cgap), v2.kids.length ? _2.add(new H(f2, { dir: `row`, justify: o2 ? `start` : `center` })).add(v2) : v2.destroy();
    let b2 = () => rt(n2.key, e3.sec(), l2 && Xe(e3.sec()) === Xe(c2));
    for (let [t4, n3] of b2().entries()) {
      let r3 = _2.add(new G(f2, {}, { px: f2.fs(`sm`), weight: 700, color: n3.exhausted ? W.warn : W.body }, 1.3, 0, n3.text));
      r3.setWrap(we(e3.w.scene, u2.w ? Q(s2, u2.w) : 300) - 2 * p2(u2.pad)), He(r3, () => {
        let e4 = b2()[t4];
        r3.shown = !!e4, e4 && r3.text !== e4.text && (r3.text = e4.text, r3.style({ color: e4.exhausted ? W.warn : W.body }));
      }, (t5) => e3.w.crash(t5));
    }
    if (n2.tip && _2.add(new G(f2, {}, { px: m2(u2.tip), weight: 500, color: W.sub, align: o2 ? `left` : `center` }, 1.3, 0, n2.tip)).setWrap(we(e3.w.scene, u2.w ? Q(s2, u2.w) : 300) - 2 * p2(u2.pad)), a2 && n2.go) {
      d2.lay.justify = `center`;
      let e4 = d2.add(new J(f2, {}, { size: D.ctl, variant: `gold`, icon: `compass`, text: n2.goLabel ?? S(`ui.activity.go`), px: m2(u2.btn[2]), iconSize: p2(u2.btn[3]), dims: { minW: p2(u2.btn[0]), h: p2(u2.btn[1]) } }, n2.go));
      e4.lay.h = p2(u2.btn[1]);
    }
  }, { ...u2.w ? { width: Q(s2, u2.w) } : {}, place: o2 ? `down` : `side`, bleed: true, cloud: !o2 });
}
function Wt(e3, t2) {
  let n2 = e3.sec(), r2 = Xe(n2), i2 = Rt(), a2 = e3.r, o2 = i2 ? { w: 0, title: 14, icon: 18, note: 10, pill: [26, 11], gap: 7 } : { w: 340, title: 17, icon: 22, note: 11.5, pill: [26, 13], gap: 8 }, s2 = Se(e3.w.scene, q(t2), (t3, n3, a3) => {
    let c2 = (e4) => Q(a3, e4), l2 = (e4) => $(a3, e4);
    t3.lay.gap = c2(i2 ? 8 : 12);
    let u2 = t3.add(new H(a3, { dir: `row`, align: `center`, gap: c2(6), pad: [0, c2(30), 0, 0] }));
    u2.add(new de(a3, c2(o2.icon), `calendar`)), u2.add(new V(a3, { shrink: 1 }, { px: l2(o2.title), weight: 900, color: W.title }, S(`ui.cal.week`))), u2.add(new B(a3, { w: Math.max(1, c2(1)), h: c2(o2.title * 0.9), shrink: 0 }, `cal-week-sep`, { r: 0, fill: `#c9cfdb` })), u2.add(new V(a3, { shrink: 0 }, { px: l2(o2.note), weight: 600, color: W.sub }, S(`ui.cal.serverTime`)));
    let d2 = t3.add(new Y(a3, {}, { cols: 4, gap: c2(o2.gap), rowGap: c2(o2.gap) }));
    for (let t4 = 0; t4 < 7; t4++) {
      let n4 = e3.ui.dayOff === t4, i3 = n4 ? se.gold : se.white, u3 = d2.add(new B(a3, { h: c2(o2.pill[0]), dir: `row`, align: `center`, justify: `center`, pad: [0, c2(4)] }, `cal-day-${n4 ? `on` : `off`}`, { ...i3, r: Math.round(c2(o2.pill[0]) * 0.42) }));
      u3.add(new V(a3, { shrink: 1 }, { px: l2(o2.pill[1]), weight: n4 ? 900 : 700, color: z.ink900 }, t4 === 0 ? S(`ui.cal.today`) : ot(r2 + t4 * st))), u3.onTap(() => {
        e3.ui.dayOff = t4, e3.ui.showPast = false, be(s2);
      });
    }
  }, { ...o2.w ? { width: Q(a2, o2.w) } : {}, place: `down` });
}
function Gt(e3, t2, n2, r2, i2, a2) {
  let o2 = n2 === `live` ? se.gold : n2 === `past` || n2 === `more` ? Bt : se.white, s2 = new B(e3, { h: i2, dir: `row`, align: `center`, justify: `center`, pad: [0, a2], shrink: 0 }, `cal-chip-${n2}`, { ...o2, r: Math.round(i2 * 0.42) });
  return s2.add(new V(e3, {}, { px: r2, weight: n2 === `next` || n2 === `live` ? 800 : 600, color: n2 === `next` ? z.rose600 : n2 === `past` || n2 === `more` ? z.ink400 : z.ink900 }, t2)), s2;
}
var Kt = class e2 extends H {
  all;
  past;
  more;
  budget = -1;
  widthOf;
  gapX;
  px;
  padX;
  constructor(e3, t2, n2, r2, i2, a2, o2, s2) {
    super(e3, { dir: `row`, align: `center`, gap: a2 }), this.all = t2, this.past = n2, this.more = r2, this.widthOf = i2, this.gapX = a2, this.px = o2, this.padX = s2;
    for (let e4 of t2) this.add(e4);
    this.add(r2);
  }
  static label(e3) {
    return e3.kids.find((e4) => e4 instanceof V);
  }
  size(t2) {
    for (let n2 of [...this.all, this.more]) n2.lay.pad = [0, this.padX * (t2 < 1 ? 0.4 : 1)], e2.label(n2).style({ px: this.px * t2 });
  }
  intrinsic() {
    let t2 = this.widthOf();
    if (Math.abs(t2 - this.budget) > 0.5) {
      this.budget = t2;
      let n2 = this.all.length, r2 = [], i2 = (n3, i3, a3) => {
        let o3 = 0;
        for (let e3 = n3; e3 < i3; e3++) o3 += r2[e3] + (e3 > n3 ? this.gapX : 0);
        return a3 && (e2.label(this.more).text = `+${a3}`, this.more.measure(), o3 += this.gapX + this.more.mw), o3 <= t2;
      }, a2 = (e3) => {
        this.size(e3), r2 = this.all.map((e4) => (e4.measure(), e4.mw));
      };
      a2(1);
      let o2 = 0, s2 = n2;
      if (!i2(0, n2, 0) && (a2(0.88), !i2(0, n2, 0))) for (o2 = this.past; s2 > o2 + 1 && !i2(o2, s2, n2 - (s2 - o2)); ) s2--;
      this.all.forEach((e3, t3) => {
        e3.shown = t3 >= o2 && t3 < s2;
      });
      let c2 = n2 - (s2 - o2);
      this.more.shown = c2 > 0, c2 && (e2.label(this.more).text = `+${c2}`);
    }
    return super.intrinsic();
  }
}, qt = class extends V {
  px0;
  widthOf;
  at = -1;
  was = ``;
  wrapped = false;
  get twoLine() {
    return this.wrapped;
  }
  constructor(e3, t2, n2, r2) {
    super(e3, { shrink: 1 }, t2, n2), this.px0 = t2.px, this.widthOf = r2;
  }
  intrinsic() {
    let e3 = Math.max(40, this.widthOf());
    if (Math.abs(e3 - this.at) > 0.5 || this.text !== this.was) {
      this.at = e3, this.was = this.text, this.wrapped && (this.wrapped = false, this.style({ wrap: 0 })), this.style({ px: this.px0 });
      let [t2] = super.intrinsic();
      t2 > e3 && (this.style({ px: this.px0 * Math.max(0.75, e3 / t2) }), [t2] = super.intrinsic()), t2 > e3 && (this.wrapped = true, this.style({ wrap: e3 }));
    }
    return super.intrinsic();
  }
};
function Jt(e3, t2) {
  if (e3.key === `arena`) return S(`ui.cal.arenaLeft`, dt(t2));
  if (e3.key === `vault` && F.list.length) return S(`ui.cal.vaultLeft`, { n: ne(N(k)) });
  let n2 = p[e3.key]?.kind === `boost` ? M.eventDesc(e3.key) : ``;
  return n2 && e3.sub.startsWith(n2) ? e3.sub.slice(n2.length).trim() : e3.sub;
}
var Yt = class extends H {
  placeFn;
  artH;
  top;
  constructor(e3, t2, n2, r2) {
    super(e3, {}), this.placeFn = r2, this.artH = t2, this.top = n2;
  }
  intrinsic() {
    return this.lay.h = Math.max(0, this.artH() - this.top()), super.intrinsic(), [0, this.lay.h];
  }
  arrange(e3, t2, n2, r2) {
    this.placeFn(n2);
    for (let e4 of this.kids) e4.shown && e4.measure();
    super.arrange(e3, t2, n2, r2);
  }
};
function Xt(e3, t2) {
  let n2 = e3.r, r2 = Rt(), i2 = new J(n2, { shrink: 0 }, { size: D.ctl, variant: `line`, icon: `calendar`, text: S(`ui.cal.week`), px: $(n2, (r2 ? 11 : 13) * t2), dims: { minW: Q(n2, (r2 ? 69 : 100) * t2) } }, () => Wt(e3, i2));
  return i2.lay.h = Q(n2, (r2 ? 20 : 31) * t2), i2;
}
function Zt(e3, t2, n2, r2) {
  let i2 = e3.r, a2 = e3.sec(), o2 = Rt(), s2 = D.short, c2 = (e4) => Q(i2, e4 * r2), l2 = (e4) => $(i2, e4), u2 = n2.isToday ? Qe([...n2.line, ...n2.repeat.flatMap((e4) => e4.slots).filter((e4) => !(a2 >= e4.at && n2.by.get(e4.key)?.live === false))], a2) : n2.ahead[0], [, d2, , f2] = Ge(), p2 = o2 ? () => 0 : () => e3.top?.() ?? 0, m2 = () => !o2 && D.dev === `tablet` && O.max > O.w ? Math.max(0, p2() + c2(4) - c2(50)) : 0, h2 = c2(19), g2 = c2(7), _2 = c2(5), v2 = c2(12), b2 = () => {
    N2.measure(), F2.measure(), I2?.measure(), L2.measure(), R2?.measure();
    let e4 = N2.mh + _2 + F2.mh + (I2 ? _2 + I2.mh : 0);
    return Math.max(Q(i2, 78), 2 * g2 + Math.max(e4, L2.mh, R2?.mh ?? 0));
  }, x2 = () => s2 ? p2() + b2() : c2(o2 ? 131 : 188) + m2(), C2 = u2 ? n2.by.get(u2.key) : void 0, w2 = u2 ? n2.phase(u2) : `day`, E2 = w2 === `live` || w2 === `soon` || w2 === `next`;
  if (!C2 || !u2) {
    o2 && t2.add(new H(i2, { dir: `row`, justify: `end`, pad: [0, 0, c2(4), 0] })).add(Xt(e3, r2));
    return;
  }
  let k2 = t2.add(new Yt(i2, x2, p2, (e4) => {
    let t3 = p2() - m2(), n3 = (e5) => c2(e5) - f2, r3 = !s2 && I2 && re2 ? (I2.measure(), re2.twoLine ? I2.mh / 2 : 0) : 0;
    if (A2.lay.abs = { x: -f2, y: -p2() }, A2.lay.w = e4 + f2 + d2 + 8, A2.lay.h = x2(), o2) ee2 && (ee2.lay.abs = { r: c2(6.5) - d2, y: c2(6.5) - t3 }), N2.lay.abs = { x: n3(9.4), y: c2(74) - t3 - r3 }, F2.lay.abs = { x: n3(9.4), y: c2(92.5) - t3 - r3 }, I2 && (I2.lay.abs = { x: n3(9.4), y: c2(108.5) - t3 - r3 }), L2.lay.abs = { x: n3(184.5), y: c2(89) - t3 }, R2 && (R2.lay.abs = { r: c2(6.5) - d2, y: c2(88) - t3 }), L2.shown = !R2 || e4 >= c2(342);
    else if (s2) {
      let e5 = g2 + N2.mh + _2;
      N2.lay.abs = { x: h2, y: g2 }, F2.lay.abs = { x: h2, y: e5 }, I2 && (I2.lay.abs = { x: h2, y: e5 + F2.mh + _2 });
      let t4 = (x2() - p2()) / 2;
      L2.lay.abs = { r: v2 + (R2 ? R2.mw + v2 : 0), y: t4 - L2.mh / 2 }, R2 && (R2.lay.abs = { r: v2, y: t4 - R2.mh / 2 });
    } else {
      let e5 = n3(496);
      N2.lay.abs = { x: e5, y: c2(50) - t3 - r3 }, F2.lay.abs = { x: e5 + c2(7.5), y: c2(82) - t3 - r3 }, I2 && (I2.lay.abs = { x: e5 + c2(5), y: c2(104) - t3 - r3 }), L2.lay.abs = { x: n3(527), y: c2(131) - t3 }, R2 && (R2.lay.abs = { x: n3(648), y: c2(137) - t3 });
    }
  })), A2 = k2.add(new K(i2, { abs: { x: 0, y: 0 } }, y(tt(C2.key)), { focus: o2 ? [0.5, 0.5] : [1, 0.5], overlay: (e4, t3, n3) => qe(e4, t3, n3, 0.04) })), ee2 = o2 ? k2.add(Xt(e3, r2)) : null, j2 = () => (L2.measure(), R2?.measure(), e3.inner() - h2 - 2 * v2 - L2.mw - (R2 ? R2.mw + v2 : 0)), M2 = { px: l2(o2 ? 16.6 : 27), weight: 900, ...zt }, N2 = k2.add(s2 ? new qt(i2, M2, C2.title, j2) : new V(i2, {}, M2, C2.title)), P2 = c2(o2 ? 172 : 390);
  s2 || ((e4, t3) => {
    e4.measure(), e4.mw > P2 && e4.style({ px: t3 * Math.max(0.7, P2 / e4.mw) });
  })(N2, M2.px);
  let F2 = k2.add(new V(i2, {}, { px: l2(o2 ? 13.7 : 18), weight: 800, ...zt }, `${T(u2.at)} – ${T(u2.end)}`)), ne2 = ft(u2, C2, w2, a2), I2 = null, re2 = null;
  if (ne2) {
    I2 = k2.add(new H(i2, { dir: `row`, align: `center`, gap: c2(5) })), o2 || I2.add(new de(i2, Math.round(c2(17)), `hourglass`));
    let t3 = re2 = I2.add(new qt(i2, { px: l2(o2 ? 13.7 : 16.5), weight: 800, ...zt, color: `#ffd84a` }, ne2, () => (s2 ? j2() : P2) - c2(o2 ? 4 : 22)));
    e3.bind(() => {
      let r3 = e3.sec(), i3 = X(r3).find((e4) => e4.key === u2.key) ?? C2, a3 = ft(u2, i3, n2.phase(u2), r3);
      t3.text !== a3 && (t3.text = a3);
    });
  }
  let L2 = k2.add(Ht(i2, C2, Math.round(c2(o2 ? 32 : 49)), 2));
  L2.lay.gap = c2(o2 ? 4 : 11), Ke(L2);
  let R2 = null;
  if (E2 && n2.isToday && C2.go) {
    let e4 = C2.key === `xwar` && !!te.xinfo.signed;
    R2 = k2.add(new J(i2, { shrink: 0 }, { size: D.ctl, variant: e4 ? `green` : `gold`, ...e4 ? { icon: `check-mark` } : o2 ? { icon: `compass` } : {}, text: C2.key === `xwar` ? C2.goLabel ?? S(`ui.activity.go`) : S(`ui.activity.go`), px: l2(o2 ? 13 : 18), dims: { minW: c2(o2 ? 92 : 110) } }, C2.go)), R2.lay.h = c2(o2 ? 32.5 : 43);
  }
}
var Qt = { key: (e3) => {
  let t2 = e3.sec(), n2 = X(t2), r2 = nt(n2, e3.ui.dayOff, t2);
  return JSON.stringify([e3.ui.dayOff, Xe(t2), n2.map((e4) => [e4.key, e4.title, e4.live, e4.tip, e4.tag, e4.goLabel]), [...r2.line, ...r2.repeat.flatMap((e4) => e4.slots)].map((e4) => [e4.key, e4.at, r2.phase(e4)]), Rt(), D.narrow, k.realm, k.layer, !!te.xinfo.signed]);
}, build(e3, t2) {
  let n2 = e3.r, r2 = e3.sec(), i2 = X(r2), a2 = nt(i2, e3.ui.dayOff, r2), o2 = Rt(), s2 = o2 ? 1 : Math.min(1, e3.inner() / Q(n2, 876), D.short ? 0.72 : 1), c2 = (e4) => Q(n2, e4 * s2), l2 = (e4) => $(n2, e4);
  !o2 && e3.aside && (e3.aside.clear(), e3.aside.add(Xt(e3, s2))), Zt(e3, t2, a2, s2);
  let u2 = t2.add(new H(n2, { dir: `col`, align: `stretch`, gap: c2(o2 ? 6 : 8), pad: [c2(o2 ? 6 : 4), 0, c2(6), 0] })), d2 = [], f2 = (e4, t3) => {
    let r3 = u2.add(new H(n2, { dir: `row`, align: `center`, gap: c2(o2 ? 5 : 9), pad: [0, c2(o2 ? 2 : 0), 0, c2(o2 ? 2 : 0)] }));
    return r3.add(Me(n2, Math.round(c2(o2 ? 7.5 : 15)))), r3.add(new V(n2, { shrink: 1 }, { px: l2(o2 ? 13 : 23), weight: 800, color: ce(z.blue500, 72, z.navy900) }, e4)), t3 && (o2 ? r3.add(new H(n2, { grow: 1 })) : r3.add(new H(n2, { w: c2(19) })), r3.add(new V(n2, {}, { px: l2(o2 ? 9.7 : 15.5), weight: 500, color: W.sub }, t3))), r3;
  }, p2 = () => !o2 && e3.inner() >= 612, m2 = c2(32), h2 = () => p2() ? (e3.inner() - m2) / 2 : e3.inner(), g2 = (t3) => {
    let r3 = p2() ? 2 : 1, i3 = Math.ceil(t3 / r3), a3 = u2.add(new Y(n2, {}, { cols: () => p2() ? 2 : 1, gap: m2, rowGap: 0, width: () => e3.inner() })), o3 = Array.from({ length: r3 }, () => a3.add(new H(n2, { dir: `col`, align: `stretch` })));
    return (e4) => o3[Math.floor(e4 / i3)];
  }, _2 = (e4, t3, r3, i3, a3 = false) => {
    let s3 = c2(o2 ? 82 : a3 ? 127 : 121), u3 = c2(o2 ? 25 : a3 ? 51 : 42), d3 = c2(o2 ? 10 : 12), f3 = c2(o2 ? 9 : 10), p3 = e4.add(new H(n2, { dir: `row`, align: `center`, gap: f3, minH: c2(o2 ? 33 : a3 ? 56 : 55), pad: [c2(o2 ? 1.5 : 2), c2(o2 ? 3 : 0), c2(o2 ? 1.5 : 2), 0] }));
    p3.add(new K(n2, { w: s3, h: u3, shrink: 0 }, y(tt(t3.key)), { r: U.md, focus: [0.5, 0.45] }));
    let m3 = p3.add(new H(n2, { dir: `col`, align: `start`, gap: c2(o2 ? 2.5 : 4), w: 0, grow: 1, shrink: 1 })), g3 = m3.add(new H(n2, { dir: `row`, align: `center`, gap: 6, shrink: 1 })), _3 = () => h2() - s3 - f3 * 2 - d3 - c2(o2 ? 3 : 0) - (D.short ? 40 : 0), v3 = { px: l2(o2 ? a3 ? 11.5 : 10.8 : a3 ? 18 : 16.5), weight: 800, color: W.title };
    g3.add(new qt(n2, v3, t3.title, () => _3() - (t3.tag ? 60 : 0))), t3.tag && g3.add(new Te(n2, {}, { tone: `accent`, text: t3.tag, soft: true })), m3.add(r3(_3));
    let b3 = p3.add(new H(n2, { w: d3, dir: `row`, justify: `end`, align: `center`, shrink: 0 }));
    return b3.add(new Oe(n2, { w: 12, h: 12 }, Ce(n2.scene, ce(z.sky700, 70, z.navy800), b3.k))), p3.onTap(() => i3(p3)), p3.tapFloor = !o2, p3;
  }, v2 = Vt(a2, r2);
  f2(a2.isToday ? S(`ui.cal.today`) : ot(a2.day0), S(`ui.cal.serverTime`)), v2.length || u2.add(new G(n2, {}, { px: l2(o2 ? 9.7 : 13.5), weight: 500, color: W.sub }, 1.3, 0, S(`ui.cal.none`)));
  let b2 = g2(v2.length), x2 = c2(o2 ? 13.4 : 19.5), C2 = l2(o2 ? 10 : 13), w2 = c2(o2 ? 6 : 8), E2 = c2(o2 ? 4.3 : 4);
  if (v2.forEach((t3, i3) => {
    let s3 = a2.isToday ? t3.slots.find((e4) => a2.phase(e4) === `live`) : void 0, u3 = a2.isToday ? t3.slots.find((e4) => r2 < e4.at) : void 0, f3 = a2.isToday ? t3.slots.filter((e4) => r2 >= e4.end).length : 0, p3 = (e4) => e4 === s3 ? `live` : e4 === u3 ? `next` : a2.isToday && r2 >= e4.end ? `past` : `later`, m3 = a2.isToday && (!!s3 || !!u3), h3 = b2(i3);
    if (_2(h3, t3.cr, (r3) => {
      let i4 = new Kt(n2, t3.slots.map((e4) => Gt(n2, T(e4.at), p3(e4), C2, x2, w2)), f3, Gt(n2, `+0`, `more`, C2, x2, w2), r3, E2, C2, w2), s4 = () => rt(t3.key, e3.sec(), a2.isToday, o2 || D.short ? ` · ` : `
`), u4 = s4();
      if (!u4.length) return i4;
      let m4 = new H(n2, { dir: `col`, align: `start`, gap: c2(3) });
      m4.add(i4);
      for (let [e4, t4] of u4.entries()) {
        let i5 = m4.add(new qt(n2, { px: l2(o2 ? 9.4 : 13), weight: 600, color: W.sub }, t4.text, r3));
        d2.push([i5, () => s4()[e4]?.text ?? ``]);
      }
      return m4;
    }, (n3) => {
      let r3 = e3.sec(), i4 = X(r3).find((e4) => e4.key === t3.key) ?? t3.cr;
      Ut(e3, n3, i4, t3.slots, s3 ? i4.sub : u3 ? ft(u3, i4, a2.phase(u3), r3) : a2.isToday ? S(`ui.cal.past`) : ``, m3);
    }), t3.key === `tongVan` && s3) for (let t4 of a2.carts) _2(h3, t4, (r3) => {
      let i4 = new qt(n2, { px: l2(o2 ? 9.4 : 13.5), weight: 600, color: t4.live ? W.warn : W.sub }, t4.sub, r3);
      return d2.push([i4, () => X(e3.sec()).find((e4) => e4.key === t4.key)?.sub ?? t4.sub]), i4;
    }, () => t4.go?.());
  }), a2.allDay.length) {
    f2(S(`ui.activity.allDay`));
    let t3 = g2(a2.allDay.length);
    a2.allDay.forEach((i3, a3) => {
      _2(t3(a3), i3, (t4) => {
        let a4 = new qt(n2, { px: l2(o2 ? 9.4 : 15), weight: 500, color: W.sub }, Jt(i3, r2), t4);
        return d2.push([a4, () => {
          let t5 = e3.sec();
          return Jt(X(t5).find((e4) => e4.key === i3.key) ?? i3, t5);
        }]), a4;
      }, (t4) => Ut(e3, t4, i3, [], () => X(e3.sec()).find((e4) => e4.key === i3.key)?.sub ?? i3.sub, true), true);
    });
  }
  e3.bind(() => {
    for (let [e4, t3] of d2) {
      let n3 = t3();
      e4.text !== n3 && (e4.text = n3);
    }
  });
} };
function $t(e3) {
  let t2 = s() ?? null;
  return [...new Set(n.map((e4, t3) => f(t3)))].map((r2) => {
    let i2 = n.flatMap((e4, t3) => f(t3) === r2 ? [t3] : []), o2 = i2.at(-1);
    return { day: r2, realms: i2, realm: o2, at: t2 === null ? null : a(o2), opened: !l(o2, e3) };
  });
}
var en = (e3) => e3.realms.length === 1 ? M.realm(e3.realm) : S(`ui.road.initial`, { from: M.realm(e3.realms[0]), to: M.realm(e3.realm) }), tn = (e3, t2 = false) => t2 ? `${w(e3)} ${T(e3)}` : w(e3), nn = (e3, t2 = false) => e3.at === null ? S(`ui.road.day`, { day: e3.day }) : S(`ui.road.dayAt`, { day: e3.day, at: tn(e3.at, t2) }), rn = { key: (e3) => JSON.stringify([s(), u(e3.sec()), d(e3.sec()), c(), k.sect, x.locale, D.narrow, D.short]), build(e3, t2) {
  let n2 = e3.r, r2 = e3.sec(), i2 = s(), a2 = $t(r2), c2 = a2.find((e4) => !e4.opened), l2 = c2 ?? a2.at(-1), f2 = !D.short, p2 = t2.add(new H(n2, { dir: `col`, align: `stretch`, gap: 8, pad: [f2 ? 0 : 8, 0, 0, 0] })), h2 = D.short, g2 = D.narrow && !h2, _2 = new H(n2, { dir: `row`, align: `center`, gap: D.narrow ? 8 : 12, pad: h2 ? [6, 10, 0, 10] : [10, 14, 0, 14] }), v2 = i2 !== void 0 && r2 >= i2;
  if (g2 && !f2) {
    let e4 = p2.add(new H(n2, { dir: `col`, align: `stretch`, gap: 2, pad: [0, 4] })), t3 = e4.add(new H(n2, { dir: `row`, align: `start`, gap: 6 }));
    t3.add(new Je(n2, { grow: 1, shrink: 1 }, { px: n2.fs(`md`), weight: 800, color: W.title }, v2 ? S(`ui.road.current`, { day: u(r2), realm: M.realm(d(r2)) }) : i2 === void 0 ? S(`ui.road.unlimited`) : S(`ui.road.before`, { at: tn(i2, true) }), 1.25)), t3.add(new Ee(n2, { w: 36, h: 36 }, () => S(`ui.road.title`), () => [S(`ui.road.scope`), S(`ui.road.rule`), S(`ui.road.bossRule`)])), v2 && e4.add(new Je(n2, {}, { px: n2.fs(`sm`), weight: 800, color: W.warn }, c2 ? S(`ui.road.next`, { realm: en(c2), at: nn(c2, true) }) : S(`ui.road.allOpen`), 1.25));
  }
  if (!g2 || f2) {
    f2 && (_2.lay.align = `start`, g2 && (_2.lay.dir = `col`, _2.lay.gap = 0)), v2 && _2.add(new V(n2, {}, me(f2 ? $(n2, g2 ? 20 : 30) : n2.fs(h2 ? `xl` : `x2`)), S(`ui.road.day`, { day: u(r2) })));
    let t3 = _2.add(new H(n2, f2 && g2 ? { dir: `col`, align: `stretch`, gap: 1, w: e3.inner() - Q(n2, 60) } : { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1, w: 0 }));
    t3.add(new Je(n2, { maxWPct: 1 }, me(f2 ? $(n2, g2 ? 13 : 17) : n2.fs(h2 ? `sm` : `lg`)), i2 === void 0 ? S(`ui.road.unlimited`) : v2 ? S(`ui.road.openNow`, { realm: M.realm(d(r2)) }) : S(`ui.road.before`, { at: tn(i2, true) }), 1.2)), v2 && t3.add(new Je(n2, { maxWPct: 1 }, me(f2 ? $(n2, g2 ? 11 : 14) : n2.fs(h2 ? `xs` : `sm`), z.gold200, 3), c2 ? S(`ui.road.next`, { realm: en(c2), at: nn(c2, !D.narrow) }) : S(`ui.road.allOpen`), 1.25)), _2.add(new ze(n2, { ...f2 && g2 && { abs: { r: Q(n2, 10), y: Q(n2, 6) } } }, () => S(`ui.road.title`), () => [S(`ui.road.scope`), S(`ui.road.rule`), S(`ui.road.bossRule`)], Math.round(Q(n2, g2 ? 23 : 32))));
  }
  let b2 = new Ue(n2, {}, { gap: 8, width: e3.inner }), C2 = new J(n2, {}, { size: D.ctl, variant: `gold`, icon: `crowned-skull`, text: S(`ui.road.seeLoot`) }, () => E2(l2, w2)), w2 = f2 ? C2 : b2.add(C2);
  f2 || b2.add(new J(n2, {}, { size: D.ctl, variant: g2 ? `line` : `soft`, icon: `hourglass`, text: S(`ui.activity.tab.cal`) }, () => {
    e3.ui.tab = `cal`;
  })), g2 && !f2 && p2.add(b2);
  let T2 = a2.filter((e4) => e4.opened).at(-1);
  if (f2 && (w2.set({ px: $(n2, g2 ? 15 : 21), iconSize: Q(n2, g2 ? 24 : 34), dims: { h: Q(n2, g2 ? 36 : 50), minW: Q(n2, g2 ? 150 : 210) } }), w2.lay.h = Q(n2, g2 ? 36 : 50)), p2.add(new on(n2, a2, T2, e3.inner(), (e4, t3) => E2(e4, t3), _2, f2 ? { top: () => e3.top?.() ?? 0, see: w2 } : void 0)), !g2 && !f2 && p2.add(b2), f2) {
    let e4 = p2.add(new H(n2, { dir: `row`, align: `center`, gap: Q(n2, g2 ? 5 : 7), pad: [0, 0, 0, Q(n2, 3)] }));
    e4.add(Me(n2, Math.round(Q(n2, g2 ? 7.5 : 11)))), e4.add(new V(n2, { shrink: 1 }, { px: $(n2, g2 ? 13 : 17.5), weight: 800, color: ce(z.blue500, 72, z.navy900) }, S(`ui.road.lootAt`, { realm: en(l2) })));
  } else p2.add(_t(n2, S(`ui.road.lootAt`, { realm: en(l2) }), { w: `b`, wrap: true }));
  O2(p2, n2, l2);
  function E2(t3, r3) {
    let i3 = we(n2.scene, D.narrow ? 360 : 460), a3 = D.short ? 92 : D.narrow ? 124 : 118;
    Se(n2.scene, q(r3), (n3, r4, s2) => {
      let c3 = Ve(s2, n3, i3, a3, y(`art/road-bg`), [0.5, 0.35]), l3 = n3.add(new H(s2, { dir: `col`, align: `stretch`, gap: 10, pad: [0, 14, 0, 14] })), u2 = c3.add(new H(s2, { abs: { x: 0, y: 0 }, w: i3, dir: `row`, align: `center`, gap: 10, pad: [10, 44, 0, 12] }));
      Pe(u2, () => x.locale, () => {
        let e4 = D.short ? 52 : D.narrow ? 72 : 64;
        u2.add(new vt(s2, {}, t3.realm, e4));
        let n4 = u2.add(new H(s2, { dir: `col`, align: `start`, gap: 2, shrink: 1 }));
        n4.add(new V(s2, {}, me(s2.fs(`x2`), `#ffffff`, 5), en(t3))), t3.at !== null && n4.add(new V(s2, {}, me(s2.fs(D.short ? `xs` : `sm`), z.gold200, 3.5), nn(t3, true))), n4.add(new B(s2, { dir: `row`, align: `center`, pad: [2, 12] }, `road-pop-${t3.opened ? `on` : `off`}`, t3.opened ? { r: U.md, fill: z.jade500 } : { r: U.md, fill: `#e9edf3` })).add(new V(s2, {}, { px: D.narrow ? s2.fs(`xs`) : Be(s2, 15), weight: 800, color: t3.opened ? `#ffffff` : z.ink700 }, t3.opened ? S(`ui.road.opened`) : S(`ui.realm.locked`)));
      }, (t4) => e3.w.crash(t4)), Pe(l3, () => x.locale, () => {
        let e4 = t3.at ?? A(), n4 = () => l3.w || we(s2.scene, 420) - 28, r5 = D.narrow ? Math.max(26, Math.floor((i3 - 20 - 48 - 8 - 21) / 8)) : 42;
        D.narrow && (l3.lay.pad = [0, 10, 0, 10]), o.filter((e5) => e5.worldBoss).forEach((t4) => ee2(l3, s2, t4.id, e4, true, r5, n4, 8));
      }, (t4) => e3.w.crash(t4));
      let d2 = r4.add(new J(s2, { grow: 1 }, { size: D.ctl, variant: `gold`, icon: `crowned-skull`, text: S(`ui.win.bosses`) }, () => {
        ve(), re(`bosses`, true);
      }));
      He(d2, () => {
        d2.set({ text: S(`ui.win.bosses`) });
      });
    }, { width: i3, bleed: true, place: D.short ? `side` : D.narrow ? `center` : `down`, ...D.narrow && !D.short && { maxH: n2.scene.scale.height / oe() * 0.85 } });
  }
  function O2(t3, n3, r3) {
    let i3 = D.narrow && !D.short, a3 = i3 ? 1 : 3, s2 = r3.at ?? A(), c3 = t3.add(new Y(n3, {}, { cols: a3, gap: i3 ? 10 : 16, width: e3.inner }));
    for (let t4 of o.filter((e4) => e4.worldBoss)) ee2(c3, n3, t4.id, s2, false, i3 ? 46 : 48, () => (e3.inner() - 16 * (a3 - 1)) / a3);
  }
  function ee2(e4, t3, n3, r3, i3, a3, o2, s2) {
    let c3 = m(n3, r3), l3 = Et(n3, N(k), r3);
    if (!l3) return;
    let u2 = i3 ? D.narrow ? 48 : 54 : 0;
    if (u2) {
      let e5 = o2;
      o2 = () => e5() - u2 - 10;
    }
    let d2 = u2 ? e4.add(new H(t3, { dir: `row`, align: `start`, gap: 10 })) : e4;
    u2 && d2.add(new xe(t3, { shrink: 0 }, { mob: n3, size: u2, tone: `gold` }));
    let f3 = d2.add(new H(t3, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), p3 = f3.add(i3 ? new H(t3, { dir: `col`, align: `start`, gap: 0 }) : new Ue(t3, {}, { gap: 6, rowGap: 0, width: o2, align: `center` })), h3 = p3.add(_t(t3, M.monster(n3), { w: `b`, ...i3 && !D.narrow && { fs: `lg` } }));
    !i3 && D.narrow && !D.short && h3.style({ px: $(t3, 11) }), p3.add(new Je(t3, { maxWPct: 1 }, { px: t3.fs(`xs`), weight: 600, color: W.body }, S(`ui.road.bossTier`, { level: M.level(c3.level), tier: l3.gear?.tier ?? 1 }), 1.2));
    let g3 = f3.add(s2 ? new Y(t3, { pad: [2, 0, 0, 0] }, { cols: s2, even: true, gap: 4, rowGap: 6, width: o2 }) : new Ue(t3, { pad: [2, 0, 0, 0] }, { gap: 8, rowGap: 6, width: o2 })), _3 = [...l3.uniques, ...l3.set ? [{ item: l3.set.pieces[0], tag: l3.set.chance }] : [], ...i3 ? l3.limited : []];
    for (let e5 of _3) {
      if (!e5.item) continue;
      let n4 = g3.add(new H(t3, { dir: `col`, align: `center`, gap: 2 })), r4 = n4.add(new lt(t3, {}, { size: a3 }));
      r4.item = e5.item, n4.add(new V(t3, {}, { px: t3.fs(`xs`), weight: 600, color: W.title }, String(e5.tag)));
    }
  }
} }, an = (e3) => {
  let t2 = new B(e3, { dir: `row`, align: `center`, pad: [1, 8] }, `road-off`, { r: U.pill, fill: [[0, `#f6f7fa`], [1, `#e2e6ee`]], border: [1.5, `#a9b2c2`] });
  return t2.add(new V(e3, {}, { px: e3.fs(`xs`), weight: 700, color: z.ink700 }, S(`ui.realm.locked`))), t2;
}, on = class extends H {
  fit;
  bleed = null;
  constructor(e3, t2, n2, r2, i2, a2, o2) {
    let s2 = D.short, c2 = D.narrow && !s2, l2 = t2.length, u2 = c2 || r2 < 800 ? 3 : Math.ceil(l2 / 2), d2 = Math.ceil(l2 / u2), f2 = (s2 ? 108 : c2 ? 176 : 158) - (!s2 && t2[0]?.at === null ? 14 : 0), p2 = s2 ? 8 : 20, m2 = d2 * f2 + p2 + (o2 ? Q(e3, c2 ? 30 : 36) : 0);
    super(e3, { dir: `col`, align: `stretch`, w: r2 });
    let h2 = this.add(new K(e3, { abs: { x: 0, y: 0 }, w: r2 }, y(`art/road-bg`), o2 ? { focus: [0.5, 0.45], overlay: (e4, t3, n3) => qe(e4, t3, n3, 0.06) } : { r: U.lg, focus: [0.5, 0.5], overlay: Ie }));
    this.bleed = o2 ?? null, o2 && (a2.lay.pad = [Q(e3, c2 ? 6 : 10), Q(e3, c2 ? 10 : 18), 0, Q(e3, c2 ? 10 : 18)]), this.add(a2);
    let g2 = this.add(new H(e3, { w: r2, h: m2 })), _2 = c2 ? 0.17 : 0.1, v2 = r2 * (1 - 2 * _2) / Math.max(1, u2 - 1), b2 = s2 ? 36 : c2 ? 56 : 60, x2 = [], S2 = (e4) => {
      let t3 = Math.floor(e4 / u2), n3 = e4 % u2, i3 = Math.min(u2, l2 - t3 * u2);
      return [r2 * (_2 + (i3 === 1 ? 0.5 - _2 : (1 - 2 * _2) * n3 / (i3 - 1))), (s2 ? 6 : 14) + t3 * f2 + b2 / 2 + 6 + (n3 % 2 ? 10 : -4)];
    }, C2 = g2.add(new ge(e3, { abs: { x: 0, y: 0 }, w: r2 }, (e4, t3) => {
      for (let n3 of x2) {
        let i3 = [[0, n3[0][1] + 12], ...n3, [r2, n3.at(-1)[1] + 12]], a3 = () => {
          e4.beginPath(), e4.moveTo(i3[0][0] * t3, i3[0][1] * t3);
          for (let n4 = 1; n4 < i3.length; n4++) {
            let [r3, a4] = i3[n4 - 1], [o3, s3] = i3[n4];
            e4.bezierCurveTo((r3 + (o3 - r3) / 2) * t3, a4 * t3, (r3 + (o3 - r3) / 2) * t3, s3 * t3, o3 * t3, s3 * t3);
          }
        };
        e4.lineCap = `round`, e4.lineJoin = `round`, a3(), e4.lineWidth = (s2 ? 13 : 17) * t3, e4.strokeStyle = `rgba(150,110,60,0.55)`, e4.stroke(), a3(), e4.lineWidth = (s2 ? 9 : 12) * t3, e4.strokeStyle = `#f6e9cc`, e4.stroke();
      }
    })), w2 = t2.map((t3, a3) => {
      let o3 = g2.add(new sn(e3, t3, t3 === n2, b2, s2, v2 - 8));
      o3.measure();
      let [c3, l3] = S2(a3);
      return o3.lay.abs = { x: Math.round(Math.min(r2 - o3.mw - 4, Math.max(4, c3 - o3.mw / 2))), y: Math.round(l3 - b2 / 2) }, o3.onTap(() => i2(t3, o3)), o3;
    });
    if (s2) {
      let t3 = 8 * ue() / e3.k;
      g2.lay.h = Math.max(m2, ...w2.map((e4) => e4.lay.abs.y + e4.mh + t3));
    }
    o2 && (o2.see.lay.abs = { r: Q(e3, c2 ? 8 : 14), b: Q(e3, c2 ? 8 : 12) }, this.add(o2.see)), this.fit = (e4) => {
      if (x2.length = 0, t2.forEach((e5, t3) => {
        (x2[Math.floor(t3 / u2)] ??= []).push(S2(t3));
      }), this.bleed) {
        let t3 = this.bleed.top(), [, n3, , i3] = Ge();
        h2.lay.abs = { x: -i3, y: -t3 }, h2.lay.w = r2 + i3 + n3, h2.lay.h = e4 + t3;
      } else h2.lay.h = e4;
      h2.measure(), C2.lay.h = g2.lay.h, C2.measure();
    };
  }
  arrange(e3, t2, n2, r2) {
    this.fit(r2), super.arrange(e3, t2, n2, r2);
  }
}, sn = class extends H {
  constructor(e3, t2, n2, r2, i2, a2) {
    let o2 = D.narrow && !i2, s2 = o2 ? 1.4 : 1.15;
    super(e3, { dir: `col`, align: `center`, gap: i2 ? 0 : o2 ? 2 : 1 });
    let c2 = this.add(new H(e3, { w: r2, h: r2 }));
    c2.add(new ge(e3, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, (e4, r3, i3) => {
      let a3 = i3 / 2;
      if (n2) {
        let t3 = e4.createRadialGradient(a3, a3, a3 * 0.5, a3, a3, a3);
        t3.addColorStop(0, `rgba(255,214,102,0.95)`), t3.addColorStop(1, `rgba(255,214,102,0)`), e4.fillStyle = t3, e4.fillRect(0, 0, i3, i3);
      }
      e4.beginPath(), e4.arc(a3, a3, a3 * 0.8, 0, Math.PI * 2), e4.fillStyle = `#ffffff`, e4.fill(), e4.lineWidth = 2.5 * r3, e4.strokeStyle = n2 ? z.gold500 : t2.opened ? z.gold400 : `#c4ccd8`, e4.stroke();
    }));
    let l2 = c2.add(new vt(e3, {}, t2.realm, Math.round(r2 * 0.66)));
    l2.lay.abs = { x: Math.round(r2 * 0.17), y: Math.round(r2 * 0.17) }, t2.opened || l2.c.setAlpha(0.7), D.narrow && !i2 && t2.opened && c2.add(new B(e3, { abs: { r: 0, b: Math.round(r2 * 0.08) }, w: 18, h: 18, dir: `row`, align: `center`, justify: `center` }, `road-done`, { r: U.pill, fill: z.jade500, border: [1.5, `#ffffff`] })).add(new de(e3, 12, `check-mark`, `#ffffff`, true));
    let u2 = (e4, t3, n3 = z.ink900) => ({ px: e4, weight: t3, color: n3, halo: `#ffffff`, stroke: 3, shadowY: 0 });
    this.add(new it(e3, {}, { ...u2(e3.fs(i2 ? `xs` : D.narrow ? `md` : `sm`), 800), align: `center` }, en(t2), s2)).wrapTo(a2);
    let d2 = t2.at !== null;
    if (D.narrow && !i2) {
      d2 && this.add(new it(e3, {}, { ...u2(e3.fs(`xs`), 700, z.ink900), stroke: 4, align: `center` }, S(`ui.road.day`, { day: t2.day }), s2)).wrapTo(a2), t2.opened ? this.add(new B(e3, { dir: `row`, align: `center`, pad: [1, 8] }, `road-${n2 ? `cur` : `on`}`, { r: U.pill, fill: n2 ? z.gold400 : z.jade500 })).add(new V(e3, {}, { px: e3.fs(`xs`), weight: 700, color: n2 ? z.gold900 : `#ffffff` }, S(`ui.road.opened`))) : this.add(an(e3));
      return;
    }
    if (!i2 && d2 && this.add(new V(e3, {}, { ...u2(e3.fs(`xs`), 700, z.ink900), stroke: 4 }, D.narrow ? S(`ui.road.day`, { day: t2.day }) : nn(t2))), !t2.opened) {
      i2 || this.add(an(e3));
      return;
    }
    this.add(new B(e3, { dir: `row`, align: `center`, pad: [1, 8] }, `road-${n2 ? `cur` : `on`}`, { r: U.pill, fill: n2 ? z.gold400 : z.jade500 })).add(new V(e3, {}, { px: e3.fs(`xs`), weight: 700, color: n2 ? z.gold900 : `#ffffff` }, S(`ui.road.opened`)));
  }
}, cn = Object.keys(h), ln = { vault: `portal`, worldBoss: `crowned-skull`, boss: `skull-crossed-bones`, war: `crossed-swords`, farm: `claw-slashes`, quest: `scroll-unfurled` }, un = (e3) => JSON.stringify([I.lfgLoaded, I.lfg.map((t2) => [t2.name, t2.members, t2.goal, t2.note, t2.map, E(e3.sec(), t2.at)]), k.name, e3.ui.lfgGoal, D.dev, !!Z()]);
function dn(e3, t2, n2) {
  let r2 = e3.r, i2 = D.dev === `phone`, a2 = i2 ? 1 : Math.min(1, e3.inner() / Q(r2, 881)), o2 = { ph: i2, L: (e4) => Q(r2, e4 * a2), F: (e4) => $(r2, Math.max(a2 < 1 ? 10 : 0, e4 * a2)) }, { L: s2 } = o2, c2 = t2.add(new H(r2, { dir: `col`, align: `stretch`, grow: 1 })), l2 = cn.filter((e4) => I.lfg.some((t3) => t3.goal === e4)), u2 = l2.includes(e3.ui.lfgGoal) ? e3.ui.lfgGoal : ``, d2 = D.short, f2 = d2 && I.lfgLoaded && !I.lfg.length;
  if (d2 || c2.add(vn(e3, i2)), l2.length > 1 || d2) {
    let t3 = d2 ? c2.add(new H(r2, { dir: `row`, align: `center`, justify: `end`, gap: 8 })) : c2;
    if (l2.length > 1) {
      let n3 = [[`all`, S(`ui.kind.all`), `three-friends`], ...l2.map((e4) => [e4, S(`ui.lfgGoal.${e4}`), ln[e4]])], a3 = t3.add(new Fe(r2, d2 ? { grow: 1, shrink: 1 } : {}, n3, u2 || `all`, (t4) => {
        e3.ui.lfgGoal = t4 === `all` ? `` : t4;
      }, { size: D.narrow ? `md` : `lg`, scroll: D.narrow, ...i2 && !d2 ? { fit: { px: r2.fs(`sm`), h: s2(22), pad: s2(5.5), gap: s2(3), icon: s2(11.5) } } : {} }));
      if (!i2 && !d2) {
        a3.lay.gap = s2(11);
        for (let e4 of a3.kids) e4.lay.grow = 1;
      }
    }
    d2 && t3.add(new ze(r2, { shrink: 0 }, () => S(`ui.activity.tab.lfg`), bn, 24)), c2.add(new H(r2, { h: s2(i2 ? 3 : 12) }));
  }
  f2 && Cn(e3, c2, o2);
  let p2 = c2.add(new H(r2, { dir: `col`, align: `stretch`, pad: [s2(i2 ? 4 : d2 ? 0 : 14.5), 0, 0, 0] }));
  if (!I.lfgLoaded && Z()) p2.add(new Ae(r2, {}, { icon: `three-friends`, title: Z() }));
  else if (!I.lfgLoaded) p2.add(new ke(r2, {}, { rows: 3, avatar: true, retry: () => {
    Z() || L(`lfgList`, {});
  } }));
  else if (!I.lfg.length) p2.add(new Ae(r2, {}, { icon: `three-friends`, title: S(`ui.lfg.empty`) }));
  else {
    let t3 = I.lfg.filter((e4) => !u2 || e4.goal === u2);
    i2 ? _n(e3, p2, t3, o2) : gn(e3, p2, e3.inner(), t3, o2);
  }
  n2 ? Cn(e3, n2, o2) : f2 || (c2.add(new H(r2, { grow: 1, minH: s2(i2 ? 7 : 25.5) })), Cn(e3, c2, o2));
}
var fn = (e3, t2) => t2.note ? S(`ui.lfg.noteQuote`, { note: t2.note }).replace(/^\s*·\s*/, ``) : E(e3.sec(), t2.at);
function pn(e3, n2, { ph: r2, L: i2, F: a2 }) {
  let o2 = e3.r;
  if (n2.name === k.name) return new Te(o2, {}, { tone: `success`, text: S(`ui.lfg.yours`) });
  if (n2.members >= 5) return new Te(o2, {}, { tone: `danger`, text: S(`ui.guild.full`) });
  let s2 = i2(r2 ? 24 : 31), c2 = new J(o2, { shrink: 0 }, { size: D.row, variant: `line`, text: S(`ui.guild.apply`), px: a2(r2 ? 11 : 14.5), dims: { minW: i2(r2 ? 62 : 82) } }, () => {
    let r3 = I.lfg.find((e4) => e4.name === n2.name);
    if (Z() || e3.eventAction.on || !r3 || r3.name === k.name || r3.members >= 5) return;
    let i3 = new Map(t.toasts.map((e4) => [e4.id, e4.n ?? 1]));
    e3.eventAction.run(() => L(`lfgApply`, { name: n2.name }), { key: `lfg:apply:${n2.name}`, until: () => t.toasts.some((e4) => e4.i18n?.k === `msg.grind.lfgApplied` && e4.i18n.p?.name === n2.name && (e4.n ?? 1) > (i3.get(e4.id) ?? 0)) });
  });
  return c2.lay.h = s2, e3.bind(() => {
    let t2 = e3.eventAction.at(`lfg:apply:${n2.name}`), r3 = Z();
    c2.set({ busy: t2, disabled: !!r3 || e3.eventAction.on && !t2, reason: r3 ?? (e3.eventAction.on ? S(`ui.kit.loading`) : void 0) }), c2.lay.h = s2;
  }), c2;
}
function mn(e3, t2, { ph: n2, L: r2, F: i2 }) {
  let a2 = new H(e3, { dir: `col`, align: `center`, gap: r2(n2 ? 0 : 3), shrink: 0 });
  return a2.add(new Sn(e3, t2.members, 5, r2(n2 ? 12 : 17.4), r2(n2 ? 0.65 : 2.6))), a2.add(new V(e3, {}, { px: i2(n2 ? 9.2 : 13), weight: 600, color: W.body }, S(`ui.lfg.seatsShort`, { n: t2.members, max: 5 }))), a2;
}
function hn(e3, t2, n2, r2, i2) {
  let a2 = e3.r, { ph: o2, L: s2, F: c2 } = i2, l2 = s2(o2 ? 36 : 57), u2 = s2(o2 ? 22 : 36), d2 = s2(o2 ? 10.4 : 7.5), f2 = t2.add(new H(a2, { dir: `row`, align: `center`, gap: d2 }));
  f2.add(new xe(a2, { shrink: 0 }, { name: n2.name, sect: n2.sect, gender: n2.gender, realm: n2.realm, size: l2, ring: `realm` }));
  let p2 = f2.add(new H(a2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })), m2 = p2.add(new G(a2, { shrink: 1 }, { px: c2(o2 ? 13 : 15), weight: 800, color: W.title }, 1.2, 2, n2.name)), h2 = P(n2), g2 = n2.map ? M.map(n2.map) : ``, _2 = p2.add(new G(a2, { shrink: 1 }, { px: c2(o2 ? 10 : 13), weight: 500, color: W.sub }, o2 ? 1.3 : 1.21, 2, g2 ? `${h2} · ${g2}` : h2)), v2 = Math.round(Math.min(s2(o2 ? 104 : 150), Math.max(s2(o2 ? 100 : 96), r2 * 0.34))), y2 = f2.add(new H(a2, { dir: `col`, align: `start`, minH: l2, pad: o2 ? [s2(2.5), s2(9.5), 0, 0] : [s2(10), s2(2), 0, 0], shrink: 0 }));
  je(y2.add(new G(a2, {}, { px: c2(o2 ? 10.5 : 13), weight: 500, color: W.body }, o2 ? 1.33 : 1.3, 3, fn(e3, n2))), v2), y2.measure();
  let b2 = r2 - l2 - d2 * 2 - y2.mw;
  xn(m2, b2, [c2(o2 ? 13 : 15), c2(o2 ? 11 : 13.5)]), g2 && _2.fontCtx().measureText(_2.text).width / _2.k > b2 && (_2.text = `${h2}
${g2}`, _2.setWrap(b2));
  let x2 = s2(o2 ? 7 : 10), C2 = t2.add(new H(a2, { dir: `row`, align: `center`, gap: x2, pad: [0, o2 ? s2(3) : 0, 0, s2(o2 ? 2 : 3)] }));
  C2.add(new Ye(a2, ln[n2.goal], u2));
  let w2 = c2(o2 ? 11 : 15), T2 = C2.add(new G(a2, { grow: 1, shrink: 1 }, { px: w2, weight: 800, color: W.title }, 1.2, 1, S(`ui.lfgGoal.${n2.goal}`))), E2 = C2.add(new H(a2, { dir: `row`, align: `center`, gap: s2(o2 ? 14.6 : 11.5), shrink: 0 }));
  E2.add(mn(a2, n2, i2)), E2.add(pn(e3, n2, i2)), E2.measure();
  let D2 = r2 - s2(o2 ? 2 : 3) - u2 - E2.mw - x2 * 2 - (o2 ? s2(3) : 0);
  he(T2, w2, D2, 0.75), T2.setWrap(D2);
}
function gn(e3, t2, n2, r2, i2) {
  let a2 = e3.r, { L: o2 } = i2, s2 = n2 >= 560, c2 = o2(13), l2 = [o2(8.5), o2(10), o2(11.5), o2(9)], u2 = !D.short, d2 = (s2 ? (n2 - c2) / 2 : n2) - l2[1] - l2[3], f2 = t2.add(new Y(a2, {}, { cols: s2 ? 2 : 1, gap: c2, rowGap: o2(u2 ? 9 : 15), width: () => n2 }));
  for (let t3 of r2) hn(e3, f2.add(new B(a2, { dir: `col`, align: `stretch`, gap: o2(8.5), pad: l2 }, u2 ? `` : `lfg-card`, u2 ? null : { ...ae.card, r: U.lg })), t3, d2, i2);
}
function _n(e3, t2, n2, r2) {
  let i2 = e3.r, { L: a2 } = r2, o2 = e3.inner(), s2 = [a2(4.3), 0, a2(6.5), a2(6.5)];
  for (let c2 of n2) hn(e3, t2.add(new H(i2, { dir: `col`, align: `stretch`, gap: -a2(1.5), pad: s2 })), c2, o2 - s2[3], r2), t2.add(new H(i2, { h: a2(1.1) }));
}
function vn(e3, t2) {
  let n2 = e3.r, r2 = (e4) => Q(n2, e4), i2 = (e4) => $(n2, e4), a2 = () => e3.top?.() ?? 0, [, o2, , s2] = Ge(), c2 = r2(t2 ? 117.5 : 199.5), l2 = !t2 && b(`art/lfg-strip`), u2 = new yn(n2, c2, a2, (e4) => {
    let n3 = a2();
    d2.lay.abs = { x: -s2, y: -n3 }, d2.lay.w = e4 + s2 + o2, d2.lay.h = c2, f2.measure(), f2.lay.abs = { x: r2(t2 ? 10 : 22) - s2, y: c2 - n3 - f2.mh - r2(t2 ? 6 : 12) }, p2.lay.abs = { r: r2(8) - o2, y: r2(t2 ? 34 : 18.5) - n3 };
  }), d2 = u2.add(new K(n2, { abs: { x: 0, y: 0 } }, v(l2 ? `art/lfg-strip` : `art/lfg-board`), { focus: [0.5, l2 ? 0.5 : 0.2], overlay: (e4, t3, n3) => qe(e4, t3, n3, 0.05) })), f2 = u2.add(new V(n2, {}, { px: i2(t2 ? 18 : 37), weight: 900, color: `#ffffff`, halo: z.navy900, stroke: 5, shadowY: 2 }, S(`ui.activity.tab.lfg`))), p2 = u2.add(new ze(n2, {}, () => S(`ui.activity.tab.lfg`), bn, Math.round(r2(t2 ? 22 : 50))));
  return p2.tapFloor = !t2, u2;
}
var yn = class extends H {
  placeFn;
  artH;
  top;
  constructor(e3, t2, n2, r2) {
    super(e3, {}), this.placeFn = r2, this.artH = t2, this.top = n2;
  }
  intrinsic() {
    return this.lay.h = Math.max(0, this.artH - this.top()), super.intrinsic(), [0, this.lay.h];
  }
  arrange(e3, t2, n2, r2) {
    this.placeFn(n2);
    for (let e4 of this.kids) e4.shown && e4.measure();
    super.arrange(e3, t2, n2, r2);
  }
}, bn = () => [[`three-friends`, S(`ui.lfg.helpPost`)], [`hourglass`, S(`ui.lfg.helpTtl`, { min: g / 6e4, max: 5 })]];
function xn(e3, t2, n2) {
  for (let r2 of n2) if (e3.style({ px: r2 }), e3.fontCtx().measureText(e3.text).width / e3.k <= t2) return;
  je(e3, t2);
}
var Sn = class extends ge {
  constructor(e3, t2, n2, r2, i2) {
    super(e3, { w: n2 * r2 + (n2 - 1) * i2, h: r2 }, (e4, a2) => {
      for (let o2 = 0; o2 < n2; o2++) {
        let n3 = (o2 * (r2 + i2) + r2 / 2) * a2;
        e4.fillStyle = o2 < t2 ? `#31ae5b` : `#d2d5dd`, e4.beginPath(), e4.arc(n3, r2 * 0.3 * a2, r2 * 0.22 * a2, 0, Math.PI * 2), e4.fill(), e4.beginPath(), e4.ellipse(n3, r2 * 0.86 * a2, r2 * 0.36 * a2, r2 * 0.3 * a2, 0, Math.PI, 0), e4.fill();
      }
    }), this.update(`${t2}/${n2}/${r2}/${i2}`);
  }
};
function Cn(e3, t2, { ph: n2, L: r2, F: i2 }) {
  let a2 = e3.r, o2 = e3.eventAction, s2 = { goal: `vault`, note: `` }, c2 = (e4, t3) => {
    if (Z() || o2.on) return false;
    let n3 = I.lfg;
    return o2.run(e4, { key: t3, until: () => I.lfg !== n3 });
  }, l2;
  if (n2) {
    let e4 = b(`art/lfg-fence`), n3 = t2.add(new wt(a2, { dir: `row`, align: `start`, justify: `center`, gap: 8, h: r2(42), pad: [r2(1), 0, 0, 0] }));
    n3.back(new We(a2, {}, { url: y(e4 ? `art/lfg-fence` : `art/lfg-board`), r: r2(7), flat: `top`, focus: [0.5, e4 ? 0.5 : 1], key: `lfg-foot-${+e4}-r2` })), l2 = n3;
  } else {
    let e4 = t2.add(new H(a2, { dir: `row`, align: `center`, gap: r2(24), pad: [0, r2(20.5), r2(23.5), r2(20.5)] })), n3 = () => e4.add(new B(a2, { h: r2(1.5), grow: 1 }, `lfg-rule`, { r: 1, fill: `#dce0ec` }));
    n3(), l2 = e4.add(new H(a2, { dir: `row`, align: `center`, gap: 8 })), n3();
  }
  let u2 = l2.add(new J(a2, {}, { size: D.ctl, variant: `line`, text: S(`ui.lfg.remove`) }, () => {
    c2(() => L(`lfgCancel`, {}), `lfg:remove`);
  })), d2 = r2(n2 ? 29.8 : 57), f2 = l2.add(new J(a2, {}, { size: `lg`, variant: `gold`, icon: `three-friends`, text: ``, px: i2(n2 ? 10.8 : 20.8), iconSize: Math.round(r2(n2 ? 17 : 30)), dims: { minW: r2(n2 ? 172 : 305.6) } }, () => {
    let e4 = I.lfg.find((e5) => e5.name === k.name);
    e4 && (s2.goal = e4.goal, s2.note = e4.note ?? ``);
    let t3 = () => I.mine ? S(`ui.lfg.update`) : S(`ui.lfg.post`), n3 = () => {
      c2(() => L(`lfgPost`, { goal: s2.goal, note: s2.note }), `lfg:post`) && ve();
    };
    Se(f2.scene, q(f2), (e5, r3, i3) => {
      let a3 = !D.narrow, c3 = !D.short, l3 = (e6) => Q(i3, e6), u3 = (e6) => $(i3, e6), d3 = e5.add(new H(i3, { dir: `row`, align: `center`, gap: 8, pad: [0, 30, 0, 0] }));
      d3.add(new Ye(i3, `three-friends`, c3 ? l3(a3 ? 40 : 32) : a3 ? 40 : 32));
      let f3 = d3.add(new G(i3, { shrink: 1 }, { px: c3 ? u3(a3 ? 27 : 16) : i3.fs(`xl`), weight: 800, color: W.title }, 1.2, 0, t3())), p2 = e5.add(new H(i3, { dir: `col`, align: `stretch`, gap: 8 })), m2 = Re(p2, S(`ui.lfg.goal`)).kids[1];
      c3 && m2.style({ px: u3(a3 ? 17 : 10.5) });
      let h2 = p2.add(new Y(i3, {}, { cols: 3, even: true, gap: 8, rowGap: 8, width: () => p2.w || (a3 ? 380 : 300) })), g2 = cn.map((e6) => {
        let t4 = h2.add(new B(i3, { dir: `col`, align: `center`, justify: `center`, gap: 4, minH: c3 ? l3(a3 ? 82 : 54) : a3 ? 78 : 66, pad: [6, 4] }, ...gt(e6 === s2.goal)));
        t4.add(new Ye(i3, ln[e6], c3 ? l3(a3 ? 37 : 29) : a3 ? 34 : 28));
        let n4 = t4.add(new Je(i3, { maxW: a3 ? 108 : 84 }, { px: c3 ? u3(a3 ? 19 : 9.5) : i3.fs(D.short ? `xs` : `sm`), weight: 800, color: W.title, align: `center` }, S(`ui.lfgGoal.${e6}`), 1.15));
        return t4.onTap(() => {
          s2.goal = e6;
          for (let [t5, n5] of g2) n5.setSkin(...gt(t5 === e6));
        }), [e6, t4, n4];
      }), _2 = Re(e5, S(`ui.lfg.note`)).kids[1];
      c3 && _2.style({ px: u3(a3 ? 17 : 10.5) });
      let v2 = e5.add(new pt(i3, {}, { value: s2.note, maxlength: 40, placeholder: S(`ui.lfg.notePlaceholder`), count: { max: 40, px: i3.fs(`xs`) }, onInput: (e6) => {
        s2.note = e6;
      }, onEnter: n3 })), y2 = r3.add(new J(i3, { grow: 1 }, { size: D.ctl, variant: `gold`, icon: `three-friends`, text: t3(), ...c3 && { px: u3(a3 ? 21 : 13), iconSize: l3(a3 ? 34 : 22), dims: { h: l3(a3 ? 51 : 29) } } }, n3));
      c3 && (y2.lay.h = l3(a3 ? 51 : 29));
      let b2 = fe(() => {
        f3.text = t3(), m2.text = S(`ui.lfg.goal`), _2.text = S(`ui.lfg.note`);
        for (let [e7, , t4] of g2) t4.text = S(`ui.lfgGoal.${e7}`);
        v2.placeholder = S(`ui.lfg.notePlaceholder`);
        let e6 = Z();
        y2.set({ text: t3(), disabled: !!e6 || o2.on, reason: e6 ?? (o2.on ? S(`ui.kit.loading`) : void 0) });
      });
      y2.c.once(`destroy`, b2);
    }, { width: D.narrow ? 320 : D.short ? 420 : Q(a2, 486) });
  }));
  e3.bind(() => {
    let e4 = I.mine, t3 = Z(), n3 = o2.at(`lfg:remove`), r3 = o2.at(`lfg:post`);
    u2.shown = e4, u2.set({ busy: n3, disabled: !!t3 || o2.on && !n3, reason: t3 ?? (o2.on ? S(`ui.kit.loading`) : void 0) }), f2.set({ text: S(e4 ? `ui.lfg.update` : `ui.lfg.post`), busy: r3, disabled: !!t3 || o2.on && !r3, reason: t3 ?? (o2.on ? S(`ui.kit.loading`) : void 0) }), f2.lay.h = d2, a2.dirty();
  }), f2.lay.h = d2;
}
var wn = { id: `activity`, title: () => S(`ui.win.activity`), icon: `drum`, width: 920, get tall() {
  return D.dev === `tablet`;
}, get maxHeight() {
  return D.dev === `tablet` ? 760 : void 0;
}, make: Dn }, Tn = { daily: Lt, cal: Qt, roadmap: rn, lfg: { key: un, build: dn } }, En = () => [[`daily`, S(`ui.activity.tab.daily`), { icon: `checklist` }], [`cal`, S(`ui.activity.tab.cal`), { icon: `calendar` }], [`roadmap`, S(`ui.road.title`), { icon: `lightning-helix` }], [`lfg`, S(`ui.activity.tab.lfg`), { icon: `three-friends` }]];
function Dn(t2) {
  let n2 = t2.root, i2 = St(j.activityTab ?? `daily`);
  e(() => {
    j.activityTab = null;
  });
  let { c: a2, own: o2 } = Ct(t2, i2, `activity`), s2 = (e3) => t2.crash(e3), c2 = ``;
  t2.onOpen(() => {
    c2 = r(a2.sec()), at();
  }), t2.watch(() => {
    let t3 = r(a2.sec());
    i2.tab === `cal` && t3 !== c2 && (c2 = t3, e(() => L(`contestInfo`, { id: `tienMinh` })));
  }), t2.onDispose(pe(1e4, () => {
    j.windows.activity && i2.tab === `lfg` && L(`lfgList`, {});
  }));
  let l2 = t2.body.content;
  l2.lay.gap = 0;
  let u2 = l2.add(new H(n2, { dir: `row`, align: `center`, gap: 8 })), d2 = u2.add(new De(n2, { grow: 1, shrink: 1 }, { items: En(), value: ``, rule: false }, (e3) => {
    e3 && (i2.tab = e3);
  })), f2 = a2.aside = u2.add(new H(n2, { dir: `row`, align: `center`, shrink: 0 }));
  t2.watch(() => {
    f2.shown = i2.tab === `cal` && !(D.narrow && !D.short);
  }), t2.watch(() => {
    let t3 = En();
    e(() => {
      d2.items = t3;
    });
  });
  let p2 = (e3) => {
    d2.h > 0 ? d2.value = e3 : t2.scene.events.once(`postupdate`, () => {
      d2.c.active && (d2.value = e3);
    });
  };
  t2.body.pin(u2);
  let m2 = l2.add(new H(n2, { dir: `col`, align: `stretch`, grow: 1 }));
  a2.top = () => Ge()[0] + u2.mh, t2.foot.lay.gap = 8, t2.watch(() => {
    let t3 = j.activityTab;
    t3 && e(() => {
      i2.tab = t3, j.activityTab = null;
    });
  }), t2.watch(() => {
    let t3 = j.activityLfgGoal;
    t3 && e(() => {
      i2.lfgGoal = t3, j.activityLfgGoal = null;
    });
  });
  let h2 = ``;
  t2.watch(() => {
    if (i2.tab === `events`) {
      e(() => {
        i2.tab = `daily`, j.windows.activity = false, R(i2.ev);
      });
      return;
    }
    let t3 = i2.tab;
    p2(t3), t3 !== h2 && t3 === `lfg` && e(() => L(`lfgList`, {})), h2 = t3;
  }), Le(m2, () => i2.tab === `events` ? `daily` : i2.tab, (e3, r2) => {
    let i3 = false, c3 = r2 === `lfg` && D.dev === `phone` ? Ne(t2, e3, new H(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 })) : void 0;
    Pe(e3, () => `${Tn[r2].key(a2)}#${x.locale}`, () => {
      let s3 = t2.body.pos, l3 = e3.add(new H(n2, { dir: `col`, align: `stretch`, gap: e3.lay.gap, grow: 1 }));
      c3?.clear(), o2(l3, () => {
        c3 ? dn(a2, l3, c3) : Tn[r2].build(a2, l3);
      }), c3 && t2.syncFoot(), i3 && t2.body.restore(s3), i3 = true;
    }, s2);
  }, { sc: t2.body, fail: s2, relabel: true });
}
export { wn as win };
