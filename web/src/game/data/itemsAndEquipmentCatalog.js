// Thiên Kiếp Lục — src/game/data/itemsAndEquipmentCatalog.js
import { updateItemCountOnly as localBagCount } from "../plugins/bagPerformance.js";
import { purchaseRequestId, shopEntryAvailable } from "../core/shopPurchase.js";
import { socketPreview as localSocketPreview, wornItem as localWornItem, gearPreview as localGearPreview } from "../core/localGemPreview.js";
import { i as localPreviewHero } from "../core/gameSessionStore.js";
import { tideView as localTideView } from "../core/tideView.js";
import { t as localTideLines } from "../hud/lines.js";
const __vite__mapDeps = () => [];
import { r as e } from "../core/rolldownRuntime.js";
import { $ as t, U as n, V as r, at as i, rt as a, tt as o } from "../core/client.js";
import { u as s } from "../core/toastNoticeStore.js";
import { Z as c, at as l, ct as u, dt as d, fn as f, ft as p, it as m, lt as h, mt as g, ot as _, rt as v, st as y, ut as b, wt as ee } from "./nguyenThan.js";
import { n as x } from "../engine/geometry.js";
import { $c as te, $p as ne, Al as re, As as ie, Bl as ae, Br as oe, Cg as se, Dg as ce, Ds as le, Fc as ue, Fr as de, Hc as fe, Hp as pe, Hr as me, Ia as he, Ip as ge, Jc as _e, Jp as ve, Kc as ye, Kl as be, Ls as xe, Lu as Se, Ma as Ce, Na as we, Nu as Te, Oa as Ee, Om as De, Pa as Oe, Pc as S, Pu as ke, Qi as Ae, Ql as je, Qp as Me, Qs as C, Ri as Ne, Rr as Pe, Rt as Fe, Sa as Ie, St as Le, Ta as Re, Tn as ze, Vc as Be, Vi as Ve, Vp as He, Wc as Ue, Wo as We, Wp as Ge, Xl as Ke, Zi as qe, Zn as Je, _f as Ye, _g as Xe, _n as Ze, am as Qe, as as $e, au as et, cl as tt, cu as nt, dg as rt, dl as it, ds as at, ea as ot, fl as st, fm as ct, h as lt, hf as ut, hl as dt, ho as ft, ic as pt, io as mt, jl as ht, lg as gt, ll as _t, m as vt, ma as yt, nl as bt, no as xt, nu as St, oa as Ct, oc as wt, og as Tt, os as Et, pg as Dt, qc as Ot, rm as kt, ro as At, sl as jt, sn as w, su as Mt, t as Nt, tc as Pt, tf as Ft, to as It, vt as Lt, wa as Rt, wc as zt, xa as Bt, xg as Vt, zl as Ht, zr as Ut } from "./maps.js";
import { Br as Wt, C as Gt, F as Kt, H as qt, Ha as Jt, Ia as Yt, Jn as Xt, Kr as Zt, Lr as Qt, Mt as $t, N as en, Ot as tn, Qt as nn, Rn as rn, V as an, Wr as on, Xn as sn, Xt as cn, _o as ln, _t as un, ao as dn, br as fn, dt as pn, fi as mn, fn as hn, gr as gn, jt as _n, kt as vn, n as yn, oo as bn, t as T, u as xn } from "./tongVan.js";
import { D as Sn, E as Cn, F as wn, L as Tn, O as En, P as Dn, a as On } from "./contentRef.js";
import { $r as kn, $s as An, Ac as jn, Ec as Mn, Ic as Nn, Il as Pn, Js as Fn, Kc as In, Lc as Ln, Lr as Rn, Sn as zn, Tl as Bn, Vr as Vn, Wc as Hn, Ys as Un, _t as Wn, au as Gn, bc as Kn, da as qn, dc as Jn, di as Yn, dr as Xn, fc as Zn, fr as Qn, gc as $n, hc as er, hi as tr, ic as nr, jt as rr, kl as ir, mc as ar, nc as or, oo as sr, ou as cr, pi as lr, pl as ur, pr as dr, pu as fr, qs as pr, ri as mr, tc as hr, tl as gr, tu as _r, ul as vr, wl as yr, xc as br } from "./tinhVuc.js";
import { Ei as xr, Er as Sr, Fi as Cr, Gt as wr, Kt as Tr, Or as Er, Pi as Dr, Yn as Or, at as kr, br as Ar, d as jr, dr as Mr, g as Nr, gr as Pr, hn as Fr, hr as Ir, ht as Lr, ir as Rr, jr as zr, mn as Br, rr as Vr, u as Hr, vi as Ur, vr as Wr, vt as Gr } from "./activityDrops.js";
import { L as Kr, h as qr, z as Jr } from "./traits.js";
import { a as Yr, f as Xr, u as Zr } from "./cosmetic.js";
import { Bt as Qr, D as $r, Dt as ei, F as ti, I as ni, It as ri, K as ii, Ot as ai, Rt as oi, T as si, b as ci, cn as li, f as ui, g as di, in as fi, j as pi, ot as mi, pt as hi, un as gi, ut as _i, x as vi, y as yi, yt as bi, zt as xi } from "./liveops.js";
import { M as Si, T as Ci, g as wi, h as Ti, j as Ei, m as Di, p as Oi, t as ki } from "./tuTam.js";
import { G as Ai } from "./liveContent.js";
import { M as ji, c as Mi, m as Ni } from "./thiDau.js";
import { M as Pi, S as Fi, _ as Ii, h as Li, n as Ri, p as zi, z as Bi } from "./hoangLang.js";
import { a as Vi, c as Hi, h as Ui, i as Wi, s as Gi, u as Ki } from "../hud/PkModeSelectorHud.js";
import { d as qi, o as Ji } from "../network/track.js";
import { i as Yi, n as Xi, o as Zi, r as Qi } from "./artIndex.js";
import { t as $i } from "../core/preloadHelper.v3.js";
import { _ as E, c as ea, d as D, f as ta, i as na, l as ra, n as O, r as ia, s as aa, v as k, y as oa } from "../core/i18nTranslator.js";
import { c as sa, i as ca, l as la, r as A, t as j, u as ua } from "../core/gameSessionStore.js";
import { a as da, i as fa, o as pa } from "../core/phaserSceneBridge.js";
import { a as ma, r as ha } from "../core/store.js";
import { c as ga, d as _a, u as va } from "../core/responsiveUiScaler.js";
import { a as ya } from "../screens/LoginAndServerGateScreen.js";
import { t as ba } from "./activityArt.v2.js";
import { y as xa } from "../hud/social.js";
import { a as M, c as Sa, d as N, f as P, l as Ca, o as wa, u as F } from "../core/windowManagerStore.js";
import { $ as Ta, L as Ea, Q as Da, X as Oa, _t as ka, at as Aa, b as ja, et as Ma, ft as Na, ht as Pa, j as Fa, k as Ia, lt as La, nt as Ra, ot as za, p as Ba, st as I, tt as L, v as Va, x as Ha, y as Ua } from "../hud/BossDamageRankingHud.js";
import { n as Wa, t as R } from "./vietnameseDisplayNames.js";
import { a as Ga, n as Ka, o as qa, s as Ja, t as Ya } from "./shared.js";
import { a as z } from "../core/indexClient.js";
import { A as Xa, An as Za, Bn as Qa, Bo as $a, Bt as eo, C as to, Ci as no, Ct as ro, E as io, F as ao, Fo as oo, Ho as so, I as co, Io as lo, Jn as uo, Jo as fo, Ko as po, M as mo, Mo as ho, Nn as go, Oo as _o, P as vo, Rn as yo, S as bo, Sa as xo, Si as So, Tt as Co, Yn as wo, Yo as To, a as Eo, ar as Do, bo as Oo, ct as ko, da as Ao, dn as jo, dt as Mo, ft as No, go as Po, gt as Fo, ha as Io, ho as Lo, ir as Ro, it as zo, j as Bo, jo as Vo, jt as Ho, k as Uo, kn as Wo, lr as Go, lt as Ko, ma as qo, mo as Jo, o as B, oa as Yo, ot as Xo, pt as Zo, qo as V, rr as Qo, st as $o, ti as es, uo as ts, vo as ns, w as rs, wo as is, wt as as, xa as os, xi as ss, xt as cs, ya as ls, yt as us, zo as ds } from "../network/net.js";
import { n as fs, t as ps } from "../engine/motion.js";
import { h as ms } from "../hud/PartyAndTargetFramesHud.js";
import { C as H, _ as U, a as hs, c as gs, d as _s, g as vs, h as ys, l as bs, m as xs, n as Ss, r as Cs, u as ws, v as Ts, x as Es } from "../ui/copy.js";
import { P as Ds, u as Os } from "../core/assets.js";
import { t as ks } from "../engine/phaser.js";
import { $ as As, F as js, L as Ms, Q as W, R as Ns, U as Ps, V as Fs, c as Is, ct as Ls, dt as Rs, ft as zs, i as Bs, k as Vs, n as Hs, nt as Us, r as G, rt as Ws, s as Gs, tt as K, y as Ks, z as qs } from "../ui/canvasFlexLayoutNode.js";
import { r as Js } from "../ui/parts.js";
import { r as Ys } from "../engine/canvasFilter.js";
import { D as Xs, M as Zs, m as Qs, v as $s } from "../ui/layout.js";
import { I as q, M as J, O as ec, S as tc, _ as nc, c as rc, h as ic, k as ac, m as oc, n as sc, o as cc, s as lc, t as uc, u as dc } from "../ui/pop.js";
import { a as fc, c as pc, d as mc, n as hc, r as gc, u as _c } from "../ui/scroll.js";
import { M as vc, _ as yc, b as bc, i as xc, j as Sc, t as Cc } from "../ui/canvasButtonsAndInputs.js";
import { C as wc, c as Tc, i as Ec, r as Dc, v as Oc, w as kc, y as Ac } from "../ui/itemAndSkillTooltipBuilder.js";
import { i as jc, n as Y, t as Mc } from "../ui/pct.js";
var X = e(ks(), 1), Nc = () => k.touch && k.narrow, Pc = typeof navigator > `u` ? null : navigator.virtualKeyboard ?? null, Z = null, Fc = { position: `fixed`, left: `0px`, top: `0px`, width: `1px`, height: `1px`, minHeight: `0`, boxSizing: `border-box`, opacity: `0`, border: `0`, padding: `0`, margin: `0`, outline: `none`, boxShadow: `none`, flex: ``, minWidth: `0`, background: `transparent`, color: `transparent`, caretColor: `transparent`, fontSize: `16px`, pointerEvents: `none`, zIndex: `1`, borderRadius: `0` }, Ic = { position: `static`, width: `auto`, height: `44px`, minHeight: `44px`, boxSizing: `border-box`, opacity: `1`, border: `1.5px solid ${W.gold500}`, padding: `0 10px`, margin: `0`, outline: `none`, flex: `1 1 0`, minWidth: `min(160px, 42vw)`, background: `#ffffff`, color: W.ink900, caretColor: W.ink900, fontSize: `16px`, fontWeight: `700`, fontFamily: As, pointerEvents: `auto`, borderRadius: `${Ws.md}px`, boxShadow: `inset 0 2px 3px ${Rs(0.16)}` };
function Lc() {
  if (Z) return Z;
  let e2 = document.createElement(`div`), t2 = document.createElement(`span`), n2 = document.createElement(`button`);
  Object.assign(e2.style, { position: `fixed`, left: `0`, right: `0`, top: `0`, display: `none`, alignItems: `center`, gap: `8px`, zIndex: `60`, boxSizing: `border-box`, padding: `8px max(10px, env(safe-area-inset-right)) 8px max(10px, env(safe-area-inset-left))`, background: `#ffffff`, borderRadius: `10px 10px 0 0`, boxShadow: `0 -4px 14px ${Rs(0.18)}`, fontFamily: As, touchAction: `manipulation` }), Object.assign(t2.style, { flex: `0 1 auto`, minWidth: `0`, maxWidth: `38%`, height: `30px`, lineHeight: `30px`, padding: `0 11px`, borderRadius: `999px`, background: `#ffffff`, color: W.navy900, fontSize: `12.5px`, fontWeight: `700`, whiteSpace: `nowrap`, overflow: `hidden`, textOverflow: `ellipsis`, boxShadow: `0 2px 0 ${W.navy200}, 0 1px 5px ${Rs(0.14)}` }), Object.assign(n2.style, { flex: `0 0 auto`, height: `44px`, minHeight: `44px`, boxSizing: `border-box`, minWidth: `76px`, padding: `0 4px`, color: W.navy900, fontFamily: As, fontSize: `14px`, fontWeight: `800`, whiteSpace: `nowrap`, background: `transparent`, borderStyle: `solid`, borderWidth: `0 14px`, borderImage: `url(${Xi(`ui/btn-primary`)}) 0 40 fill / 0 14px`, cursor: `pointer` }), n2.type = `button`, e2.append(t2, n2);
  for (let t3 of [`pointerdown`, `mousedown`]) e2.addEventListener(t3, (e3) => {
    e3.target !== Q && e3.preventDefault();
  });
  return n2.addEventListener(`click`, () => {
    if (!$) return;
    let e3 = Vc;
    $.enter(), Vc === e3 && Q?.blur();
  }), document.body.appendChild(e2), Z = { box: e2, chip: t2, ok: n2 };
}
var Rc = () => Z && Z.box.style.display !== `none` ? Z.box.offsetHeight : 0;
function zc() {
  if (!Z || Z.box.style.display === `none`) return;
  let e2 = typeof visualViewport > `u` || !visualViewport ? 0 : visualViewport.offsetTop;
  Z.box.style.top = `${Math.round(Math.max(e2, e2 + oa.vv - Z.box.offsetHeight))}px`;
}
var Q = null, $ = null;
function Bc(e2) {
  $ !== e2 && ($?.lose(), $ = e2);
}
var Vc = 0, Hc = /* @__PURE__ */ new Set();
function Uc() {
  if (Q) return Q;
  Q = document.createElement(`input`), Q.type = `text`, Q.setAttribute(`autocomplete`, `off`), Q.setAttribute(`autocapitalize`, `off`), Q.setAttribute(`autocorrect`, `off`), Q.spellcheck = false, Q.setAttribute(`enterkeyhint`, `done`), Object.assign(Q.style, Fc), Q.addEventListener(`keydown`, (e3) => {
    e3.stopPropagation(), $ && !e3.isComposing && (e3.key === `Enter` ? (e3.preventDefault(), $.enter()) : e3.key === `Escape` ? (e3.preventDefault(), Q.blur()) : e3.key === `Tab` && (e3.preventDefault(), $.tab(e3.shiftKey ? -1 : 1)));
  }), Q.addEventListener(`blur`, () => {
    $?.lose(), Z && (Z.box.style.display = `none`);
  }), Q.addEventListener(`beforeinput`, (e3) => {
    e3.data && !e3.isComposing && $?.insert(e3.data);
  }), Q.addEventListener(`compositionstart`, () => $?.compose(true)), Q.addEventListener(`compositionend`, () => $?.compose(false)), document.body.appendChild(Q);
  let e2 = -1;
  addEventListener(`pointerdown`, (t3) => {
    if (e2 = -1, !$ || t3.target === Q || !(t3.target instanceof HTMLCanvasElement)) return;
    let n2 = $.cssRect();
    (t3.clientX < n2.x || t3.clientY < n2.y || t3.clientX > n2.x + n2.w || t3.clientY > n2.y + n2.h) && (e2 = Vc);
  }, { capture: true });
  let t2 = () => {
    let t3 = e2;
    e2 = -1, t3 >= 0 && $ && Vc === t3 && Q.blur();
  };
  for (let e3 of [`touchend`, `touchcancel`, `mouseup`]) addEventListener(e3, t2);
  return Q;
}
var Wc = `ui:caret`, Gc = `ui:sel`, Kc = `#8390ab`;
function qc(e2) {
  for (let [t2, n2] of [[Wc, W.ink900], [Gc, W.blue500]]) {
    if (e2.textures.exists(t2)) continue;
    let r2 = e2.textures.createCanvas(t2, 4, 4);
    r2.context.fillStyle = n2, r2.context.fillRect(0, 0, 4, 4), r2.refresh();
  }
}
var Jc = (e2, t2, n2, r2, i2, a2) => {
  e2.roundRect(t2, n2, r2, i2, Math.max(0, Math.min(a2, r2 / 2, i2 / 2)));
};
function Yc(e2, t2, n2, r2, i2 = Ws.md) {
  let a2 = `ui:well2${n2 ? `F` : ``}${r2 ? `B` : ``}${i2 === Ws.md ? `` : `r${i2.toFixed(1)}`}@${t2.toFixed(3)}`, o2 = Math.max(8, i2), s2 = Math.ceil(2 * t2) + 1, c2 = s2 + Math.ceil(o2 * t2), l2 = Math.ceil(o2 * t2) * 2 + 4, u2 = l2 + s2 * 2;
  if (e2.textures.exists(a2)) return { key: a2, pad: s2, e: c2 };
  let d2 = e2.textures.createCanvas(a2, u2, u2), f2 = d2.context, p2 = i2 * t2;
  f2.clearRect(0, 0, u2, u2);
  let m2 = 1.5 * t2;
  f2.fillStyle = n2 ? W.gold500 : `#a9c0e2`, f2.beginPath(), Jc(f2, s2 - m2, s2 - m2, l2 + 2 * m2, l2 + 2 * m2, p2 + m2), f2.fill(), f2.fillStyle = r2 ? W.rose500 : `#ffffff`, f2.beginPath(), Jc(f2, s2, s2, l2, l2, p2), f2.fill();
  let h2 = s2 + t2, g2 = l2 - 2 * t2, _2 = p2 - t2;
  return r2 && (f2.fillStyle = `#ffffff`, f2.beginPath(), Jc(f2, h2, h2, g2, g2, _2), f2.fill()), f2.save(), f2.beginPath(), Jc(f2, h2, h2, g2, g2, _2), f2.clip(), f2.fillStyle = `rgba(20, 30, 60, 0.06)`, f2.beginPath(), Jc(f2, h2, h2, g2, g2, _2), Jc(f2, h2 + t2, h2 + t2, g2 - 2 * t2, g2 - 2 * t2, _2 - t2), f2.fill(`evenodd`), f2.shadowColor = `rgba(20, 30, 60, 0.16)`, f2.shadowBlur = 3 * t2, f2.shadowOffsetY = 2 * t2, f2.fillStyle = `#000`, f2.beginPath(), f2.rect(h2 - 40 * t2, h2 - 40 * t2, g2 + 80 * t2, g2 + 80 * t2), Jc(f2, h2, h2, g2, g2, _2), f2.fill(`evenodd`), f2.restore(), d2.refresh(), { key: a2, pad: s2, e: c2 };
}
var Xc = class extends G {
  ns = null;
  st = { focus: false, bad: false };
  set(e2, t2) {
    (e2 !== this.st.focus || t2 !== this.st.bad) && (this.st = { focus: e2, bad: t2 }, this.paint());
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  paint() {
    if (super.paint(), this.w <= 0 || this.h <= 0) return;
    let e2 = this.k, t2 = Yc(this.scene, e2, this.st.focus, this.st.bad), n2 = Math.round(this.w * e2) + t2.pad * 2, r2 = Math.round(this.h * e2) + t2.pad * 2;
    this.ns?.texture.key === t2.key ? this.ns.setSize(n2, r2) : (this.ns?.destroy(), this.ns = this.scene.add.nineslice(-t2.pad, -t2.pad, t2.key, void 0, n2, r2, t2.e, t2.e, t2.e, t2.e).setOrigin(0, 0), this.c.addAt(this.ns, 0));
  }
}, Zc = class extends G {
  o;
  face;
  txt;
  selTxt;
  caret;
  sel;
  under;
  v = ``;
  a = 0;
  b = 0;
  comp = null;
  dead = false;
  padL;
  padR;
  font;
  px;
  weight;
  tp;
  cnt = null;
  padEnd = 0;
  shift = 0;
  blink = null;
  dragFrom = -1;
  lifted = null;
  vvSeen = 0;
  onUpdate = () => {
    this.sync(), Z?.box.style.display === `flex` ? zc() : k.touch && oa.vv !== this.vvSeen && (this.vvSeen = oa.vv, this.lift());
  };
  onResize = () => {
    this.scene.time.delayedCall(150, () => this.lift());
  };
  constructor(e2, t2, n2 = {}) {
    let r2 = n2.size ?? `md`, i2 = k.touch, a2 = k.narrow, o2 = r2 === `sm`, s2 = o2 ? a2 ? 30 : 36 : a2 ? 34 : 40, c2 = n2.h ?? (i2 ? Math.max(44 * Os / e2.k, r2 === `lg` ? 48 : s2 * Ps() * e2.tz / e2.k) : o2 ? 28 : r2 === `lg` ? 48 : 38);
    super(e2, { h: c2, minW: 40, ...t2 }), this.o = n2, qc(this.scene), this.face = this.add(new Xc(e2, { abs: { x: 0, y: 0 } })), n2.bare && (this.face.shown = false);
    let l2 = n2.icon ? this.add(new Js(e2, Qs(e2, o2 ? 13 : 16), n2.icon, W.navy400)) : null;
    if (this.padL = n2.padX ?? (l2 ? o2 ? i2 ? 30 : 28 : 34 : o2 ? i2 ? 10 : 8 : 12), this.padR = n2.padX ?? (o2 ? i2 ? 10 : 8 : 12), this.padEnd = this.padR, n2.count) {
      let t3 = n2.count.px ?? e2.fs(`xs`);
      this.cnt = this.scene.add.text(0, 0, ``, { fontFamily: As, fontSize: `${t3}px`, fontStyle: `700`, color: K.sub }).setOrigin(1, 0.5), this.padR += q(`700 ${t3}px ${As}`, `${n2.count.max}/${n2.count.max}`) / e2.k + 8;
    }
    l2 && (l2.lay.abs = { x: o2 ? 8 : 11, y: (c2 - l2.lay.h) / 2 }), this.px = n2.px ?? e2.fs(n2.fs ?? (o2 ? `sm` : r2 === `lg` ? `xl` : `md`)), this.weight = n2.weight ?? 700, this.font = `${Gs(this.weight)} ${this.px}px ${As}`, this.tp = Math.ceil(2 * Ps());
    let u2 = this.scene, d2 = { fontFamily: As, fontSize: `${this.px}px`, fontStyle: String(this.weight), color: W.ink900, padding: { x: this.tp, y: this.tp } };
    this.sel = u2.add.image(0, 0, Gc).setOrigin(0, 0).setVisible(false), this.under = u2.add.image(0, 0, Wc).setOrigin(0, 0).setVisible(false), this.txt = u2.add.text(0, 0, ``, d2).setOrigin(0, 0), this.selTxt = u2.add.text(0, 0, ``, { ...d2, color: `#ffffff` }).setOrigin(0, 0).setVisible(false), this.caret = u2.add.image(0, 0, Wc).setOrigin(0, 0).setVisible(false), n2.ink && this.caret.setTexture(`__WHITE`).setTint(X.Display.Color.HexStringToColor(n2.ink[0]).color), this.c.add([this.sel, this.under, this.txt, this.selTxt, this.caret]), this.cnt && this.c.add(this.cnt), this.v = n2.value ?? ``, this.face.set(false, !!n2.invalid), this.c.setInteractive(new X.Geom.Rectangle(0, 0, 1, 1), X.Geom.Rectangle.Contains), this.c.on(X.Input.Events.GAMEOBJECT_POINTER_DOWN, (e3, t3, n3, r3) => {
      if (this.root.onPointerDown?.(), r3.stopPropagation(), this.o.disabled) return;
      let i3 = this.indexAt(t3);
      this.o.selectAll && $ !== this ? this.focus(0, this.v.length) : this.focus(i3, i3), !e3.wasTouch && !this.o.selectAll && (this.dragFrom = i3), e3.wasTouch && this.scene.time.delayedCall(500, () => {
        e3.isDown && $ === this && this.paste();
      });
    }), this.c.on(X.Input.Events.GAMEOBJECT_POINTER_UP, () => {
      $ !== this && !this.o.disabled && this.focus(), this.dragFrom = -1;
    }), u2.input.on(X.Input.Events.POINTER_MOVE, this.onMove, this), Hc.add(this), this.c.once(X.GameObjects.Events.DESTROY, () => {
      this.dead = true, Hc.delete(this), u2.input?.off(X.Input.Events.POINTER_MOVE, this.onMove, this);
      let e3 = $ === this;
      this.lose(), e3 && Q?.blur();
    }), this.draw();
  }
  get value() {
    return this.v;
  }
  set value(e2) {
    if (e2 !== this.v) {
      if (this.v = e2, this.a = this.b = Math.min(this.b, e2.length), $ === this && Q && Q.value !== e2) {
        Q.value = e2;
        try {
          Q.setSelectionRange(this.a, this.b);
        } catch {
        }
      }
      this.draw();
    }
  }
  set placeholder(e2) {
    this.o.placeholder = e2, this.draw();
  }
  setPx(e2) {
    if (!(Math.abs(e2 - this.px) < 0.05)) {
      this.px = e2, this.font = `${Gs(this.weight)} ${e2}px ${As}`;
      for (let t2 of [this.txt, this.selTxt]) t2.setFontSize(`${e2}px`);
      this.draw();
    }
  }
  get invalid() {
    return !!this.o.invalid;
  }
  set invalid(e2) {
    this.o.invalid = e2, this.face.set($ === this, e2);
  }
  get disabled() {
    return !!this.o.disabled;
  }
  set disabled(e2) {
    this.o.disabled = e2, e2 && this.blur();
  }
  get focused() {
    return $ === this;
  }
  set padRight(e2) {
    e2 !== this.padR && (this.padR = e2, this.draw());
  }
  focus(e2 = this.v.length, t2 = e2) {
    if (this.o.disabled) return;
    let n2 = Uc();
    Vc++, Bc(this), n2.maxLength = this.o.maxlength ?? 524288, n2.inputMode = this.o.numeric ? `numeric` : `text`, n2.value !== this.v && (n2.value = this.v);
    let r2 = Nc();
    this.dock(r2), this.place(), n2.focus({ preventScroll: true });
    try {
      n2.setSelectionRange(e2, t2);
    } catch {
    }
    if (this.face.set(true, !!this.o.invalid), this.scene.events.off(X.Scenes.Events.UPDATE, this.onUpdate), this.scene.events.on(X.Scenes.Events.UPDATE, this.onUpdate), this.blink?.remove(), this.blink = fs() ? null : this.scene.time.addEvent({ delay: 530, loop: true, callback: () => this.caret.setVisible(!this.caret.visible && this.a === this.b) }), this.scene.scale.off(`resize`, this.onResize), k.touch && !r2) {
      for (let e3 of [350, 700]) this.scene.time.delayedCall(e3, () => this.lift());
      this.scene.scale.on(`resize`, this.onResize);
    }
    this.sync(true);
  }
  dock(e2) {
    let t2 = Q;
    if (Pc && (Pc.overlaysContent = e2), !e2) {
      t2.parentElement !== document.body && document.body.appendChild(t2), Object.assign(t2.style, Fc), Z && (Z.box.style.display = `none`);
      return;
    }
    let n2 = Lc();
    t2.parentElement !== n2.box && n2.box.insertBefore(t2, n2.ok), Object.assign(t2.style, Ic), t2.style.textAlign = this.o.align === `center` ? `center` : `left`, this.barLabel = this.o.barLabel ?? ``, n2.ok.textContent = this.o.barOk ?? E(`ui.kit.confirm`), n2.box.style.display = `flex`;
    let r2 = (this.o.placeholder ?? ``).split(` · `), i2 = t2.clientWidth - 20;
    for (; r2.length > 1 && i2 > 0 && q(`700 16px "M PLUS Rounded 1c", system-ui, sans-serif`, r2.join(` · `)) > i2; ) r2.pop();
    t2.placeholder = r2.join(` · `), zc();
  }
  set barLabel(e2) {
    this.o.barLabel = e2, $ === this && Z && (Z.chip.textContent = e2, Z.chip.style.display = e2 ? `` : `none`);
  }
  blur() {
    $ === this && Q?.blur();
  }
  lose() {
    if ($ === this) {
      if ($ = null, this.scene?.events.off(X.Scenes.Events.UPDATE, this.onUpdate), this.scene?.scale?.off(`resize`, this.onResize), this.blink?.remove(), this.blink = null, this.comp = null, this.lifted) {
        let e2 = hc.get(this.lifted.c);
        e2 ? e2(0) : this.lifted.c.y = this.lifted.y, this.lifted = null;
      }
      !this.dead && this.c.active && this.scene?.sys?.displayList && (this.face.set(false, !!this.o.invalid), this.caret.setVisible(false), this.a = this.b = this.v.length, this.draw(), this.o.onBlur?.(this.v));
    }
  }
  enter() {
    this.o.onEnter?.(this.v);
  }
  tab(e2) {
    let t2 = _c(this), n2 = (e3) => {
      for (; e3; e3 = e3.parent) if (!e3.shown) return false;
      return true;
    }, r2 = [...Hc].filter((e3) => e3 === this || !e3.o.disabled && e3.c.active && n2(e3) && _c(e3) === t2 && mc(e3).w > 0);
    if (r2.length < 2) return;
    let i2 = r2[(r2.indexOf(this) + e2 + r2.length) % r2.length];
    i2.focus(0, i2.v.length);
  }
  compose(e2) {
    this.comp = e2 ? [Q?.selectionStart ?? this.a, Q?.selectionStart ?? this.a] : null, this.sync(true);
  }
  insert(e2) {
    this.o.onInsert?.(e2);
  }
  async paste() {
    let e2 = await navigator.clipboard?.readText?.().catch(() => ``);
    if (!e2 || $ !== this || !Q) return;
    let t2 = e2.replace(/\s+/g, ` `);
    Q.setRangeText(t2, Q.selectionStart ?? this.v.length, Q.selectionEnd ?? this.v.length, `end`), this.insert(t2), Q.dispatchEvent(new Event(`input`));
  }
  cssRect() {
    let e2 = mc(this), t2 = this.scene.game.canvas.getBoundingClientRect(), n2 = t2.width / this.scene.game.canvas.width;
    return { x: t2.left + e2.x * n2, y: t2.top + e2.y * n2, w: e2.w * n2, h: e2.h * n2 };
  }
  place() {
    if (!Q || Q.parentElement !== document.body) return;
    let e2 = this.cssRect();
    Q.style.left = `${e2.x}px`, Q.style.top = `${e2.y}px`, Q.style.width = `${Math.max(1, e2.w)}px`, Q.style.height = `${Math.max(1, e2.h)}px`;
  }
  sync(e2 = false) {
    if ($ !== this || !Q) return;
    let t2 = Q.value, n2 = Q.selectionStart ?? t2.length, r2 = Q.selectionEnd ?? n2;
    this.comp && Q.selectionStart !== null && (this.comp = [Math.min(this.comp[0], n2), n2]);
    let i2 = t2 !== this.v;
    if (!e2 && !i2 && n2 === this.a && r2 === this.b) {
      this.place();
      return;
    }
    this.v = t2, this.a = n2, this.b = r2, this.caret.setVisible(n2 === r2), this.draw(), this.place(), i2 && this.o.onInput?.(t2);
  }
  onMove(e2) {
    if (this.dragFrom < 0 || !e2.isDown || $ !== this || !Q) return;
    let t2 = this.c.getWorldTransformMatrix(), n2 = mc(this), r2 = this.indexAt((e2.x - n2.x) / Math.max(0.01, t2.scaleX));
    try {
      Q.setSelectionRange(Math.min(this.dragFrom, r2), Math.max(this.dragFrom, r2), r2 < this.dragFrom ? `backward` : `forward`);
    } catch {
    }
  }
  offX(e2, t2) {
    return this.o.align === `center` ? Math.max(0, (e2 - q(this.font, t2)) / 2) : 0;
  }
  indexAt(e2) {
    let t2 = (this.w - this.padL - this.padR) * this.k, n2 = this.v, r2 = e2 - this.padL * this.k - this.offX(t2, n2) + this.shift, i2 = 0, a2 = n2.length;
    for (; i2 < a2; ) {
      let e3 = i2 + a2 >> 1;
      q(this.font, n2.slice(0, e3 + 1)) - q(this.font, n2.slice(e3, e3 + 1)) / 2 < r2 ? i2 = e3 + 1 : a2 = e3;
    }
    return i2;
  }
  lift() {
    if ($ !== this || this.dead) return;
    pc(this);
    let e2 = this.cssRect(), t2 = Math.min(oa.h, oa.vv) - 8;
    if (e2.y + e2.h <= t2) return;
    let n2 = _c(this), r2 = hc.get(n2);
    this.lifted ??= { c: n2, y: n2.y, px: 0 }, this.lifted.px += Math.min(e2.y - 8, e2.y + e2.h - t2) * (this.scene.game.canvas.width / this.scene.game.canvas.getBoundingClientRect().width), r2 ? r2(this.lifted.px) : n2.y = this.lifted.y - this.lifted.px, this.place();
  }
  intrinsic() {
    for (let e2 of this.kids) e2.measure();
    return [this.lay.w ?? 120, this.lay.h];
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure(), super.arrange(e2, t2, n2, r2), this.draw();
  }
  draw() {
    if (!this.w || this.dead) return;
    let e2 = this.k, t2 = Math.max(1, (this.w - this.padL - this.padR) * e2), n2 = !this.v, r2 = this.tp, i2 = $ === this, a2 = n2 ? this.o.placeholder ?? `` : this.v;
    if (this.cnt && this.o.count) {
      let t3 = [...this.v].length;
      this.cnt.setText(`${t3}/${this.o.count.max}`).setColor(t3 > this.o.count.max ? W.danger : W.ink500).setPosition(Math.round((this.w - this.padEnd) * e2), Math.round(this.h * e2 / 2));
    }
    this.txt.setText(a2).setColor(n2 ? this.o.ink?.[1] ?? Kc : this.o.ink?.[0] ?? W.ink900).setFontStyle(String(n2 ? 600 : this.weight));
    let o2 = n2 ? 0 : q(this.font, this.v.slice(0, this.b));
    o2 - this.shift > t2 - 2 && (this.shift = o2 - t2 + 2), o2 - this.shift < 0 && (this.shift = Math.max(0, o2)), (n2 || q(this.font, a2) <= t2) && (this.shift = 0);
    let s2 = this.shift ? 0 : this.offX(t2, a2), c2 = Math.round(this.padL * e2 + s2), l2 = this.txt.height, u2 = Math.round((this.h * e2 - l2) / 2), d2 = this.shift ? this.shift + r2 : 0, f2 = t2 - s2 + (this.shift ? 0 : r2);
    this.txt.setPosition(c2 - this.shift - r2, u2).setCrop(d2, 0, f2, l2);
    let p2 = Math.round(this.px * 1.25), m2 = Math.round((this.h * e2 - p2) / 2);
    if (this.caret.setPosition(Math.round(c2 + o2 - this.shift), m2).setDisplaySize(Math.max(1, Math.round(Os)), p2), i2 || this.caret.setVisible(false), this.a !== this.b && i2) {
      let n3 = q(this.font, this.v.slice(0, this.a)) - this.shift, i3 = q(this.font, this.v.slice(0, this.b)) - this.shift, a3 = Math.max(0, n3), o3 = Math.min(t2 - s2, i3), d3 = Math.round(this.px * 1.45);
      this.sel.setVisible(o3 > a3).setPosition(c2 + a3, Math.round((this.h * e2 - d3) / 2)).setDisplaySize(Math.max(1, o3 - a3), d3), this.selTxt.setText(this.v).setVisible(o3 > a3).setPosition(this.txt.x, u2).setCrop(a3 + this.shift + r2, 0, Math.max(1, o3 - a3), l2);
    } else this.sel.setVisible(false), this.selTxt.setVisible(false);
    if (this.comp && i2 && this.comp[1] > this.comp[0]) {
      let n3 = q(this.font, this.v.slice(0, this.comp[0])) - this.shift, r3 = q(this.font, this.v.slice(0, this.comp[1])) - this.shift;
      this.under.setVisible(true).setPosition(c2 + Math.max(0, n3), Math.round((this.h * e2 + p2) / 2)).setDisplaySize(Math.max(1, Math.min(t2, r3) - Math.max(0, n3)), Math.max(1, Math.round(Os)));
    } else this.under.setVisible(false);
  }
}, Qc = (e2, t2, n2) => Math.min(n2, Math.max(t2, Math.round(e2))), $c = (e2) => parseInt(e2, 10), el = (e2, t2, n2) => Math.min(1, Math.max(0, (e2 - t2) / (n2 - t2 || 1))), tl = (e2, t2, n2, r2) => {
  let i2 = t2 + Math.round(Math.min(1, Math.max(0, e2)) * (n2 - t2) / (r2 || 1)) * (r2 || 1);
  return Math.min(n2, Math.max(t2, Number(i2.toFixed(6))));
}, nl = (e2, t2, n2, r2, i2, a2) => {
  e2.roundRect(t2, n2, r2, i2, Math.max(0, Math.min(a2, r2 / 2, i2 / 2)));
}, rl = (e2, t2, n2, r2, i2, a2) => {
  e2.beginPath(), nl(e2, t2, n2, r2, i2, a2);
}, il = (e2, t2, n2, r2) => {
  e2.beginPath(), e2.arc(t2, n2, Math.max(0, r2), 0, Math.PI * 2);
};
function al(e2, t2, n2, r2, i2, a2) {
  e2.save(), e2.beginPath(), n2(), e2.clip(), e2.shadowColor = a2, e2.shadowBlur = i2 * t2, e2.shadowOffsetY = r2 * t2, e2.fillStyle = `#000`;
  let o2 = e2.canvas.width, s2 = e2.canvas.height;
  e2.beginPath(), e2.rect(-o2, -s2, o2 * 3, s2 * 3), n2(), e2.fill(`evenodd`), e2.restore();
}
function ol(e2) {
  let { width: t2, height: n2 } = e2.canvas, r2 = e2.getImageData(0, 0, t2, n2);
  Ys(r2.data, `saturate(0.2)`), e2.putImageData(r2, 0, 0);
}
function sl(e2) {
  e2.root.dirty();
}
var cl = class extends J {
  fs;
  font;
  ww = 0;
  lhe;
  constructor(e2, t2, n2, r2 = ``, i2 = 1.45) {
    super(e2, t2, n2, i2, 0, r2), this.fs = this.fontPx, this.font = `${n2.weight ?? 700} ${this.fs}px ${As}`, this.lhe = i2;
  }
  wrapTo(e2) {
    e2 > 0 && this.text.includes(` `) && this.text.split(/[ \t\n]+/).some((t2) => q(this.font, t2) / this.k > e2) && (this.text = this.text.replace(/\u00a0/g, ` `)), this.ww = e2, this.setWrap(e2);
  }
  configureText(e2) {
    if (!this.ww) return;
    let t2 = e2.style, n2 = Ks(this.text) ? 0 : q(this.font, ` `), r2 = Math.max(Math.round(this.ww) * this.k + n2, this.fs * 1.5);
    e2.lineSpacing = Math.max(0, this.lhe * this.fs - (t2.metrics?.fontSize ?? this.fs * 1.18)) - this.strokePx, t2.wordWrapWidth = r2, t2.wordWrapUseAdvanced = true;
    let i2 = e2.getWrappedText(this.text).map((e3) => e3.trim()).filter(Boolean), a2 = i2[i2.length - 1], o2 = i2[i2.length - 2];
    i2.length >= 2 && a2 && o2 && !a2.includes(` `) && o2.includes(` `) && (t2.wordWrapWidth = Math.max(q(this.font, o2.slice(0, o2.lastIndexOf(` `))) + n2 + 1, this.fs * 1.5), e2.getWrappedText(this.text).map((e3) => e3.trim()).filter(Boolean).length !== i2.length && (t2.wordWrapWidth = r2));
  }
}, ll = class extends cl {
  at = -1;
  base;
  constructor(e2, t2, n2, r2, i2, a2 = 1.45) {
    super(e2, { shrink: 0 }, { px: t2, weight: n2, color: r2 }, i2, a2), this.base = t2;
  }
  fitPx(e2) {
    if (e2 <= 0 || Ks(this.text)) return this.base;
    let t2 = this.font.replace(/[\d.]+px/, `${this.base}px`), n2 = Math.max(0, ...this.text.split(/\s+/).map((e3) => q(t2, e3) / this.k));
    return n2 > e2 ? Math.max(this.base * 0.8, this.base * e2 / n2) : this.base;
  }
  sizes() {
    let e2 = this.k;
    return [q(this.font, this.text) / e2, Math.max(...this.text.split(/\s+/).map((t2) => q(this.font, t2) / e2))];
  }
  flow(e2) {
    let t2 = Is(this.fitPx(e2)), n2 = t2 !== this.fs;
    n2 && (this.fs = t2, this.font = this.font.replace(/[\d.]+px/, `${t2}px`), this.style({ px: t2 }));
    let [r2, i2] = this.sizes(), a2 = r2 <= e2 + 0.5 ? 0 : Math.ceil(Math.max(e2, i2));
    return a2 === this.at && !n2 ? false : (this.at = a2, this.wrapTo(a2), true);
  }
};
function ul(e2, t2) {
  !k.touch && e2.c.input && (e2.c.on(`pointerover`, () => t2(true)), e2.c.on(`pointerout`, () => t2(false)));
}
function dl(e2, t2, n2 = {}) {
  return new Hs(e2, { shrink: 0, ...n2 }, { px: e2.fs(`xs`), weight: 700, color: K.body }, t2);
}
function fl(e2, t2, n2, r2, i2) {
  let a2 = r2 / 2;
  i2 && (e2.save(), e2.shadowColor = `rgba(76, 203, 138, 0.6)`, e2.shadowBlur = 8 * t2, e2.fillStyle = `#fff`, rl(e2, 0, 0, n2, r2, a2), e2.fill(), e2.restore()), e2.fillStyle = `#fff`, rl(e2, 0, 0, n2, r2, a2), e2.fill();
  let o2 = 2 * t2, s2 = e2.createLinearGradient(0, o2, 0, r2 - o2);
  s2.addColorStop(0, i2 ? W.jade400 : W.sky100), s2.addColorStop(1, i2 ? W.jade500 : W.sky200);
  let c2 = () => nl(e2, o2, o2, n2 - 2 * o2, r2 - 2 * o2, a2 - o2);
  e2.fillStyle = s2, e2.beginPath(), c2(), e2.fill(), al(e2, t2, c2, 2, 3, i2 ? `rgba(20, 30, 60, 0.2)` : `rgba(20, 30, 60, 0.18)`);
}
function pl(e2, t2, n2, r2, i2) {
  let a2 = i2 / 2, o2 = n2 + a2, s2 = r2 + a2;
  e2.fillStyle = `rgba(20, 30, 60, 0.25)`, il(e2, o2, s2 + 2 * t2, a2), e2.fill(), e2.fillStyle = W.gold700, il(e2, o2, s2, a2 + t2), e2.fill();
  let c2 = e2.createRadialGradient(n2 + i2 * 0.35, r2 + i2 * 0.3, 0, n2 + i2 * 0.35, r2 + i2 * 0.3, i2 * 0.955);
  c2.addColorStop(0, W.gold100), c2.addColorStop(0.65, W.gold400), c2.addColorStop(1, W.gold600), e2.fillStyle = c2, il(e2, o2, s2, a2), e2.fill();
  let l2 = Math.max(2.5 * t2, i2 * 0.16);
  e2.fillStyle = W.navy700, e2.beginPath(), e2.moveTo(o2, s2 - l2), e2.lineTo(o2 + l2, s2), e2.lineTo(o2, s2 + l2), e2.lineTo(o2 - l2, s2), e2.closePath(), e2.fill();
}
var ml = class extends G {
  offT;
  onT;
  knob;
  dis;
  tx;
  on;
  off;
  tw = [];
  fn;
  z;
  constructor(e2, t2, n2, r2 = () => {
  }) {
    super(e2, { dir: `row`, align: `center`, gap: 10, ...k.touch ? { minH: vc(e2, 28, 32) } : {}, ...t2 }), this.tapMin = 26, this.on = !!n2.checked, this.off = !!n2.disabled, this.fn = r2;
    let i2 = this.z = Math.max(n2.k ?? 1, k.narrow ? (k.short ? 20 : 24) * qs() / e2.k / 24 : 0), a2 = 46 * i2, o2 = 24 * i2, s2 = 18 * i2, c2 = 3 * i2, l2 = this.add(new G(e2, { w: a2, h: o2 }));
    this.offT = l2.add(new tc(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3, n3, r3) => fl(e3, t3, n3, r3, false), 2)), this.onT = l2.add(new tc(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3, n3, r3) => fl(e3, t3, n3, r3, true), 10)), this.knob = l2.add(new tc(e2, { abs: { x: c2, y: c2 }, w: s2, h: s2 }, (e3, t3, n3) => pl(e3, t3, 0, 0, n3), 3)), this.dis = l2.add(new tc(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3, n3, r3) => {
      fl(e3, t3, n3, r3, this.on), pl(e3, t3, (this.on ? 25 : 3) * i2 * t3, c2 * t3, s2 * t3), ol(e3);
    }, 10)), this.tx = this.add(new ll(e2, n2.px ?? e2.fs(`md`), 500, K.title, n2.text)), this.onTap(() => {
      this.off ? n2.reason && nc(this.scene, fc(this), n2.reason) : (this.checked = !this.on, this.fn(this.on));
    }), this.c.once(X.GameObjects.Events.DESTROY, () => this.tw.forEach((e3) => e3.remove())), this.paintState(false);
  }
  get checked() {
    return this.on;
  }
  set checked(e2) {
    e2 !== this.on && (this.on = e2, this.paintState(!fs() && !this.off));
  }
  get disabled() {
    return this.off;
  }
  set disabled(e2) {
    e2 !== this.off && (this.off = e2, this.paintState(false));
  }
  arrange(e2, t2, n2, r2) {
    this.tx.flow(n2 - 46 * this.z - 10) && sl(this), super.arrange(e2, t2, n2, r2);
  }
  paintState(e2) {
    this.tw.forEach((e3) => e3.remove()), this.tw = [];
    let t2 = (this.on ? 25 : 3) * this.z, n2 = this.k, r2 = this.off;
    this.knob.lay.abs = { x: t2, y: 3 * this.z }, this.tx.style({ color: r2 ? K.off : K.title }), this.dis.shown = r2, this.dis.c.setAlpha(0.6), this.dis.update(`${this.on}`), this.offT.shown = this.onT.shown = this.knob.shown = !r2, e2 && this.knob.w ? (this.tw.push(this.scene.tweens.add({ targets: this.knob.c, x: Math.round(t2 * n2), duration: ps.pop, ease: `Cubic.easeOut`, onComplete: () => this.root.dirty() })), this.tw.push(this.scene.tweens.add({ targets: this.onT.c, alpha: +!!this.on, duration: ps.pop }))) : (this.onT.c.setAlpha(+!!this.on), this.root.dirty());
  }
}, hl = (e2, t2) => (n2, r2, i2, a2) => {
  let o2 = a2 / 2, s2 = 2 * r2;
  n2.fillStyle = `#fff`, rl(n2, 0, 0, i2, a2, o2), n2.fill();
  let c2 = i2 - 2 * s2, l2 = a2 - 2 * s2, u2 = Math.min(1, Math.max(0, e2)), d2 = () => nl(n2, s2, s2, c2, l2, o2 - s2), f2 = n2.createLinearGradient(0, s2, 0, s2 + l2);
  if (f2.addColorStop(0, W.sky100), f2.addColorStop(1, W.sky200), n2.fillStyle = f2, n2.beginPath(), d2(), n2.fill(), u2 > 0) {
    n2.save(), n2.beginPath(), n2.rect(0, 0, (2 + u2 * (i2 / r2 - 4 - t2) + t2 / 2) * r2, a2), n2.clip();
    let e3 = n2.createLinearGradient(0, s2, 0, s2 + l2);
    e3.addColorStop(0, W.gold200), e3.addColorStop(0.5, W.gold400), e3.addColorStop(1, W.gold600), n2.fillStyle = e3, n2.beginPath(), d2(), n2.fill(), n2.fillStyle = `rgba(255,255,255,0.45)`, n2.beginPath(), nl(n2, s2 + o2 * 0.4, s2 + l2 * 0.12, Math.max(0, c2 * u2 - o2 * 0.4), l2 * 0.3, l2 * 0.15), n2.fill(), n2.restore();
  }
  al(n2, r2, d2, 2, 2, `rgba(20, 30, 60, 0.2)`);
}, gl = class extends G {
  rail;
  bead;
  hit;
  tx;
  sl;
  rw = 160;
  v;
  o;
  drag = null;
  fn;
  th;
  ts;
  constructor(e2, t2, n2, r2 = () => {
  }) {
    let i2 = k.touch;
    super(e2, { dir: `row`, align: `center`, justify: `between`, gap: 12, ...i2 ? { minH: vc(e2, 28, 32) } : {}, ...t2 }), this.o = { min: n2.min ?? 0, max: n2.max ?? 100, step: n2.step ?? 1 }, this.v = n2.value ?? 0, this.fn = r2, this.th = i2 ? 18 : 14, this.ts = i2 ? 28 : 24, this.tx = this.add(new ll(e2, e2.fs(`md`), 500, K.title, n2.text));
    let a2 = this.sl = this.add(new G(e2, { w: 160, h: this.th }));
    this.rail = a2.add(new tc(e2, { abs: { x: 0, y: 0 }, w: 160, h: this.th }, hl(this.frac, this.ts), 1)), this.bead = a2.add(new tc(e2, { abs: { x: 0, y: 0 }, w: this.ts, h: this.ts }, (e3, t3, n3) => pl(e3, t3, t3, 0, n3 - 2 * t3), 4));
    let o2 = Math.max(this.ts, this.th) + 8;
    this.hit = a2.add(new G(e2, { abs: { x: -4, y: (this.th - o2) / 2 }, w: 168, h: o2 })), this.hit.c.setInteractive(new X.Geom.Rectangle(0, 0, 1, 1), X.Geom.Rectangle.Contains), this.hit.c.on(X.Input.Events.GAMEOBJECT_POINTER_DOWN, (e3, t3, n3, r3) => {
      r3.stopPropagation();
      let i3 = this.hit.c.getWorldTransformMatrix().scaleX * (e3.camera?.zoom ?? 1);
      this.drag = { lx: t3 / this.k - 4, px: e3.x, s: i3 }, this.at(this.drag.lx);
    });
    let s2 = (e3) => {
      this.drag && e3.isDown && this.at(this.drag.lx + (e3.x - this.drag.px) / (this.drag.s * this.k));
    }, c2 = () => {
      this.drag = null;
    }, l2 = this.scene.input;
    l2.on(X.Input.Events.POINTER_MOVE, s2), l2.on(X.Input.Events.POINTER_UP, c2), l2.on(X.Input.Events.POINTER_UP_OUTSIDE, c2), this.c.once(X.GameObjects.Events.DESTROY, () => {
      l2.off(X.Input.Events.POINTER_MOVE, s2), l2.off(X.Input.Events.POINTER_UP, c2), l2.off(X.Input.Events.POINTER_UP_OUTSIDE, c2);
    }), this.place();
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2] = this.tx.sizes(), o2 = i2 + 12 + 160 - n2, s2 = i2, c2 = 160;
    o2 > 0 && (s2 = i2 - o2 * i2 / (i2 + 160), c2 = 160 - o2 * 160 / (i2 + 160), s2 < a2 && (s2 = a2, c2 = n2 - 12 - s2), c2 < 132 && (c2 = 132, s2 = Math.max(a2, n2 - 12 - c2)));
    let l2 = this.tx.flow(s2);
    Math.abs(c2 - this.rw) > 0.5 && (this.rw = c2, this.sl.lay.w = this.rail.lay.w = c2, this.hit.lay.w = c2 + 8, this.sl.measure(), this.place(), l2 = true), l2 && sl(this), super.arrange(e2, t2, n2, r2);
  }
  get frac() {
    return el(this.v, this.o.min, this.o.max);
  }
  get value() {
    return this.v;
  }
  set value(e2) {
    e2 !== this.v && (this.v = e2, this.place());
  }
  at(e2) {
    let t2 = tl((e2 - 2 - this.ts / 2) / (this.rw - 4 - this.ts), this.o.min, this.o.max, this.o.step);
    t2 !== this.v && (this.v = t2, this.place(), this.fn(t2));
  }
  place() {
    let e2 = this.frac;
    this.rail.update(e2.toFixed(4), hl(e2, this.ts)), this.bead.lay.abs = { x: 2 + e2 * (this.rw - 4 - this.ts), y: (this.th - this.ts) / 2 }, this.root.dirty();
  }
}, _l = class extends G {
  o;
  v;
  less;
  more;
  top;
  num;
  fn;
  constructor(e2, t2, n2, r2 = () => {
  }) {
    super(e2, { dir: `row`, align: `center`, gap: 4, ...t2 }), this.o = { min: n2.min ?? 1, max: n2.max ?? 1 / 0, step: n2.step ?? 1, disabled: !!n2.disabled, maxWhy: n2.maxWhy }, this.v = n2.value ?? this.o.min, this.fn = r2;
    let i2 = k.ctl, a2 = bc(e2, i2), o2 = (t3, n3) => {
      let r3 = this.add(new Cc(e2, { w: a2 }, { size: i2, text: t3, variant: `line`, round: true, allowRapidTaps: true }, () => this.set(this.v + n3 * this.o.step)));
      return r3.label.style({ px: e2.fs(`xl`), weight: 800 }), r3;
    };
    this.less = o2(`−`, -1), this.num = this.add(new Zc(e2, { w: 56 }, { h: a2, padX: 4, fs: `md`, weight: 800, align: `center`, numeric: true, selectAll: true, value: String(this.v), barLabel: E(`ui.kit.qty`), onInsert: n2.onTyped && ((e3) => {
      Number.isFinite($c(e3)) && n2.onTyped?.();
    }), onInput: (e3) => {
      let t3 = $c(e3);
      Number.isFinite(t3) && (n2.onTyped?.(), this.set(t3), t3 > this.o.max && (this.num.value = String(this.v)));
    }, onBlur: () => {
      this.num.value = String(this.v);
    } })), this.more = o2(`+`, 1), this.top = n2.showMax && Number.isFinite(this.o.max) ? this.add(new Cc(e2, {}, { size: i2, variant: `line`, text: E(`ui.kit.max`) }, () => this.set(this.o.max))) : null, this.sync();
  }
  get value() {
    return this.v;
  }
  refreshLocale() {
    this.top?.set({ text: E(`ui.kit.max`) });
  }
  set value(e2) {
    this.v = Qc(e2, this.o.min, this.o.max), this.sync();
  }
  set max(e2) {
    this.o.max = e2, this.v === Qc(this.v, this.o.min, e2) ? this.sync() : this.set(this.v);
  }
  set disabled(e2) {
    this.o.disabled = e2, this.sync();
  }
  set(e2) {
    let t2 = Qc(e2, this.o.min, this.o.max);
    if (t2 === this.v) {
      this.sync();
      return;
    }
    this.v = t2, this.sync(), this.fn(t2);
  }
  sync() {
    let e2 = this.o.disabled;
    this.num.focused || (this.num.value = String(this.v)), this.num.disabled = e2, this.num.c.setAlpha(e2 ? 0.5 : 1), this.less.set({ disabled: e2 || this.v <= this.o.min });
    let t2 = !e2 && this.v >= this.o.max ? this.o.maxWhy : void 0;
    this.more.set({ disabled: e2 || this.v >= this.o.max, reason: t2 }), this.top?.set({ disabled: e2 || this.v >= this.o.max, reason: t2 });
  }
}, vl = class extends tc {
  n = [0, 0];
  big;
  constructor(e2, t2, n2, r2, i2 = false) {
    super(e2, { h: i2 ? 12 : 5, ...t2 }, (e3, t3, n3, r3) => {
      let [i3, a2] = this.n;
      if (this.big) {
        let o2 = 3 * t3, s2 = (n3 - o2 * (a2 - 1)) / a2, c2 = r3, l2 = 0.75 * t3;
        e3.lineWidth = 1.5 * t3;
        for (let n4 = 0; n4 < a2; n4++) rl(e3, n4 * (s2 + o2) + l2, l2, s2 - 2 * l2, c2 - 2 * l2, Ws.sm * t3), e3.fillStyle = n4 < i3 ? W.gold400 : `#ffffff`, e3.fill(), e3.strokeStyle = n4 < i3 ? W.navy800 : Us, e3.globalAlpha = n4 < i3 ? 1 : 0.35, e3.stroke(), e3.globalAlpha = 1;
        return;
      }
      for (let n4 = 0; n4 < a2; n4++) e3.fillStyle = n4 < i3 ? W.jade500 : W.sky400, rl(e3, n4 * 11 * t3, 0, 9 * t3, 5 * t3, Ws.sm * t3), e3.fill();
    }), this.big = i2, this.set(n2, r2);
  }
  set(e2, t2) {
    this.n = [e2, t2], this.big || (this.lay.w = Math.max(0, t2 * 9 + (t2 - 1) * 2)), this.update(`${e2}/${t2}`), this.root.dirty();
  }
}, yl = class extends G {
  o;
  used = 1 / 0;
  fix = null;
  src;
  constructor(e2, t2, n2) {
    super(e2, t2), this.o = n2;
  }
  lines(e2) {
    let t2 = [], n2 = [], r2 = 0;
    for (let i2 of this.kids) {
      if (!i2.shown || i2.lay.abs) continue;
      let a2 = Math.min(i2.mw, e2);
      n2.length && r2 + this.o.gap + a2 > e2 + 0.5 && (t2.push(n2), n2 = [], r2 = 0), r2 += (n2.length ? this.o.gap : 0) + a2, n2.push(i2);
    }
    return n2.length && t2.push(n2), t2;
  }
  lineW(e2, t2) {
    return e2.reduce((e3, n2, r2) => e3 + Math.min(n2.mw, t2) + (r2 ? this.o.gap : 0), 0);
  }
  intrinsic() {
    let e2 = this.o.width?.() ?? this.lay.w;
    e2 !== this.src && (this.src = e2, this.fix = null);
    let t2 = this.used = this.fix ?? e2 ?? 1 / 0;
    for (let e3 of this.kids) e3.shown && e3.measure();
    let n2 = this.lines(t2), r2 = this.o.rowGap ?? this.o.gap, i2 = this.o.size ?? `fill`;
    return [!Number.isFinite(t2) || i2 === `fit` || i2 === `shrink` && n2.length <= 1 ? Math.max(0, ...n2.map((e3) => this.lineW(e3, t2))) : t2, n2.reduce((e3, t3, n3) => e3 + Math.max(...t3.map((e4) => e4.mh)) + (n3 ? r2 : 0), 0)];
  }
  arrange(e2, t2, n2, r2) {
    this.x = e2, this.y = t2, this.w = n2, this.h = r2;
    let i2 = this.k, a2 = this.o.gap, o2 = this.o.justify ?? `start`;
    this.c.setPosition(Math.round((e2 + (this.lay.dx ?? 0)) * i2), Math.round((t2 + (this.lay.dy ?? 0)) * i2)), Math.abs(n2 - this.used) > 0.5 && (this.fix = n2, sl(this));
    let s2 = this.lines(n2), c2 = this.o.rowGap ?? a2, l2 = this.kids.filter((e3) => e3.shown && !e3.lay.abs).at(-1), u2 = 0;
    for (let e3 of s2) {
      let t3 = Math.max(...e3.map((e4) => e4.mh)), r3 = Math.max(0, n2 - this.lineW(e3, n2)), i3 = e3.reduce((e4, t4) => e4 + (t4.lay.grow ?? 0), 0), s3 = i3 ? 0 : o2 === `end` ? r3 : o2 === `center` ? r3 / 2 : 0, d2 = o2 === `between` && !i3 && e3.length > 1 ? r3 / (e3.length - 1) : 0;
      for (let o3 of e3) {
        let e4 = Math.min(o3.mw, n2) + (i3 ? r3 * (o3.lay.grow ?? 0) / i3 : 0), c3 = this.o.endLast && o3 === l2 && !i3 ? n2 - e4 : s3;
        o3.arrange(c3, u2 + (this.o.align === `start` ? 0 : (t3 - o3.mh) / 2), e4, o3.mh), s3 += e4 + a2 + d2;
      }
      u2 += t3 + c2;
    }
    for (let e3 of this.kids) {
      let t3 = e3.lay.abs;
      e3.shown && t3 && e3.arrange(t3.x ?? (t3.r === void 0 ? 0 : n2 - t3.r - e3.mw), t3.y ?? (t3.b === void 0 ? 0 : r2 - t3.b - e3.mh), e3.mw, e3.mh);
    }
    this.paint();
  }
}, bl = class extends yl {
  constructor(e2, t2, n2, r2 = n2, i2 = `start`) {
    super(e2, t2, { gap: n2, rowGap: r2, justify: i2, size: `fit` });
  }
}, xl = (e2 = 0) => e2 >= 13 ? 3 : e2 >= 10 ? 2 : +(e2 >= 7), Sl = (e2) => {
  let t2 = ut(e2), n2 = Ye(e2);
  return t2 && Ft[t2] ? `prop/${Ft[t2].art}` : n2 ? `art/gv-theme-${n2}` : void 0;
}, Cl = `#f9c95f`, wl = `#e04040`, Tl = [`#ff6b8a`, Cl, `#7ee3ad`, `#5aa8f0`, `#c06be0`], El = (e2, t2) => {
  let n2 = (e3, t3, n3) => ({ colors: e3, n: t3, ms: n3 });
  return e2 >= 10 ? { aura: 3, run: n2(Tl, 3, 1700) } : e2 >= 9 ? { aura: 3, run: n2([wl, Cl], 2, 2e3) } : e2 >= 8 ? { aura: 1, run: n2([t2, Cl], 2, 2300) } : e2 >= 7 ? { aura: 1, run: n2([Cl], 1, 2400) } : e2 >= 6 ? { aura: 0, run: n2([t2, Cl], 1, 2700) } : e2 >= 5 ? { aura: 0, run: n2([t2], 1, 3200) } : { aura: 0 };
}, Dl = { glow: false, aura: 0, locked: false, bound: false };
function Ol(e2) {
  if (!e2) return Dl;
  let t2 = C[e2.id], n2 = t2?.kind === `gear` ? gt[e2.q ?? t2.fixedRarity ?? 0] : void 0, r2 = t2?.gem ? Me(t2.gem.el).color : void 0;
  return { icon: Sl(e2.id) ?? t2?.icon, color: n2?.color ?? r2 ?? (t2 ? Ac[t2.kind] : void 0), tint: n2?.color, plate: kc(e2), glow: !!n2 && n2 === gt.at(-1), aura: xl(e2.plus), ...t2?.gem && El(t2.gem.grade, r2), corner: e2.plus ? `+${e2.plus}` : void 0, pips: e2.sock?.length ? e2.sock.map((e3) => e3 !== ``) : void 0, star: e2.star, locked: !!e2.locked, bound: !!e2.bound, seal: kl(e2), count: e2.qty > 1 ? e2.qty : void 0 };
}
var kl = (e2) => {
  let t2 = S(e2.id) ? e2.tam ?? [] : [], n2 = ``, r2 = 0;
  for (let e3 of t2) {
    let i2 = t2.filter((t3) => t3 === e3).length;
    i2 >= r2 && (r2 = i2, n2 = e3);
  }
  return n2 ? `jade-tam-${n2}` : void 0;
}, Al = (e2) => !(e2.noPin || e2.select && !e2.actions && !e2.touch), jl = { thanhLong: [[30, 12], [38, 6], [46, 10], [44, 20], [52, 16], [58, 8], [66, 12], [64, 24], [56, 32], [46, 36], [36, 40], [26, 44], [18, 50], [16, 60], [22, 68], [32, 70], [42, 66], [52, 62], [62, 60], [72, 62], [80, 66], [84, 74], [80, 82], [72, 86], [64, 90], [72, 95], [82, 93], [90, 88]], huyenVu: [[76, 20], [70, 12], [62, 8], [54, 10], [46, 14], [38, 22], [34, 32], [36, 42], [42, 36], [50, 32], [58, 32], [66, 36], [68, 44], [60, 50], [50, 52], [40, 50], [30, 50], [20, 52], [12, 58], [16, 66], [24, 72], [34, 74], [44, 74], [54, 72], [62, 68], [70, 60], [78, 50], [86, 42]], bachHo: [[10, 24], [16, 16], [24, 14], [22, 24], [18, 34], [14, 44], [20, 52], [28, 48], [12, 62], [8, 70], [16, 74], [26, 68], [34, 58], [40, 50], [48, 46], [56, 44], [62, 40], [70, 34], [76, 28], [80, 22], [86, 20], [92, 28], [90, 36], [84, 40], [80, 50], [84, 58], [90, 64], [94, 70]], chuTuoc: [[6, 30], [12, 20], [20, 12], [28, 18], [34, 26], [40, 34], [46, 30], [52, 22], [56, 14], [60, 8], [66, 10], [64, 20], [70, 26], [78, 18], [86, 12], [94, 18], [90, 28], [82, 36], [72, 40], [62, 44], [56, 52], [50, 60], [42, 66], [34, 74], [44, 80], [54, 86], [66, 84], [76, 90]] }, Ml = { thanhLong: `ho`, huyenVu: `thuat`, bachHo: `core`, chuTuoc: `sat` }, Nl = la(() => ({ qt: false })), Pl = `locked-chest`, Fl = (e2) => {
  V.welfareTab = `level`, V.welfareGift = e2 ?? -1, N(`welfare`, true);
}, Il = 2, Ll = (e2) => e2.slice(0, Il).join(` · `) + (e2.length > Il ? ` +${e2.length - Il}` : ``), Rl = (e2, t2) => [...e2].sort((e3, n2) => Math.abs((vt[e3]?.level ?? 0) - t2) - Math.abs((vt[n2]?.level ?? 0) - t2)), zl = (e2) => e2.toLowerCase().match(/[\p{L}\p{N}+]+/gu) ?? [];
function Bl(e2, t2) {
  let n2 = new Set(zl(t2)), r2 = zl(e2);
  return r2.length > 0 && r2.filter((e3) => n2.has(e3)).length / r2.length >= 0.6;
}
function Vl(e2) {
  let t2 = C[e2];
  if (!t2 || t2.kind === `gear`) return null;
  let n2 = ca(), r2 = n2 ? w(n2) : 0, i2 = Di(e2), a2 = Oi(e2), o2 = n2?.quests?.done ?? [], s2 = i2.quests.filter((e3) => !o2.includes(e3)), c2 = a2.quests.filter((e3) => !o2.includes(e3)), l2 = [], u2;
  (!Ti(e2) || t2.kind === `quest`) && (i2.system && (l2.push(E(`ui.itemInfo.use.${i2.system.key}`)), u2 = i2.system.go), i2.brew.length && l2.push(E(`ui.itemInfo.use.brew`, { names: Ll(i2.brew.map((e3) => R.item(e3))) })), i2.craft && l2.push(E(`ui.itemInfo.use.craft`)), s2.length && l2.push(E(`ui.itemInfo.use.quest`, { names: Ll(s2.map((e3) => R.quest(e3))) })), !u2 && (i2.brew.length || i2.craft) && (u2 = { npc: i2.brew.length ? `alchemist` : `smith` }));
  let d2 = t2.desc ? R.itemDesc(e2) : ``, p2 = d2 ? l2.filter((e3) => !Bl(e3, d2)) : l2, m2 = [], h2 = (e3, t3) => m2.push({ icon: e3, text: t3 });
  a2.npcs.length && h2(`shop`, E(`ui.itemInfo.src.npc`, { names: Ll(a2.npcs.map((e3) => R.npc(e3))) }));
  let g2 = e2.startsWith(`tinhPhach_`) ? e2.slice(10) : void 0, _2 = !!n2 && !!g2 && f(n2.root) === g2, v2 = g2 ? a2.acts.filter((t3) => t3 !== `gboss` || _2 && (Nr(r2, g2)[e2] ?? 0) > 0) : a2.acts, y2 = _2 ? at.findIndex((e3, t3) => e3.phach && !((n2.welfare?.level ?? 0) & 1 << t3)) : -1, b2 = y2 >= 0 ? at[y2] : void 0, ee2 = b2 && r2 >= b2.level ? b2.phach : void 0, x2 = b2 && { icon: `locked-chest`, text: `${E(`ui.win.welfare`)} › ${E(`ui.welfare.tab.level`)} ${R.level(b2.level)}` };
  a2.shop && h2(`treasure-pavilion`, g2 && It.some((t3) => t3.pay.includes(`khoa`) && t3.give.items?.some((t4) => t4.id === e2)) ? E(`ui.lc.srcShopKhoa`) : E(`ui.itemInfo.src.shop`)), x2 && !ee2 && m2.push(x2), a2.bosses.length && h2(`crowned-skull`, E(`ui.itemInfo.src.boss`, { names: Ll(Rl(a2.bosses, r2).map((e3) => R.monster(e3))) })), a2.elites.length && h2(`daemon-skull`, E(`ui.itemInfo.src.elite`, { names: Ll(Rl(a2.elites, r2).map((e3) => R.monster(e3))) }));
  let te2 = a2.mobs.filter(zo);
  te2.length && h2(`crossed-swords`, E(`ui.itemInfo.src.mob`, { names: Ll(Rl(te2, r2).map((e3) => R.monster(e3))) })), a2.brewed && h2(`cauldron`, E(`ui.itemInfo.src.brew`)), a2.thiDau && h2(`sword-clash`, E(`ui.itemInfo.src.thiDau`)), a2.fieldLeader && h2(`crowned-skull`, E(`ui.itemInfo.src.fieldLeader`)), a2.tongVan && h2(`an-tong-van`, E(`ui.itemInfo.src.tongVan`)), a2.war && h2(`an-chinh-ta`, E(`ui.itemInfo.src.war`)), a2.tinhVuc && h2(`tinh-vuc`, E(`ui.itemInfo.src.tinhVuc`)), a2.mentor && h2(`three-friends`, E(`ui.itemInfo.src.mentor`)), a2.guild && h2(`pagoda`, E(`ui.itemInfo.src.guild`, { n: a2.guild })), a2.topup && h2(`cut-diamond`, E(`ui.itemInfo.src.topup`, { n: a2.topup })), a2.firstGift && h2(`hop-tien-binh`, E(`ui.win.soDuyen`)), a2.vanThu && h2(`noan-than-thu`, `${E(`ui.win.kyDuyen`)} › ${E(`ui.kd.tab.thu`)}`), a2.firsts && h2(`trophy`, E(`ui.win.race`)), a2.fund && h2(`cut-diamond`, `${E(`ui.win.topup`)} › ${E(`ui.topup.tab.fund`)}`), a2.fuse && h2(`treasure-map`, E(`ui.itemInfo.src.fuse`, { n: a2.fuse, item: R.item(`tangBaoDo`) })), a2.garden && h2(`gia-vien`, E(`ui.itemInfo.src.garden`)), a2.salvage && h2(`anvil-impact`, E(`ui.itemInfo.src.salvage`)), a2.stoneSalvage && h2(`anvil-impact`, E(`ui.itemInfo.src.stoneSalvage`, { tier: 10 })), a2.hoaTinh && h2(`flame`, E(`ui.itemInfo.src.hoaTinh`)), a2.payMilestone && h2(`tien-ngoc`, E(`ui.itemInfo.src.payMilestone`)), a2.release && h2(`paw-heart`, E(`ui.itemInfo.src.release`)), a2.petGod && h2(`book-aura`, E(`ui.itemInfo.src.petGod`, { n: 100, item: R.item(ge) })), v2.length && h2(`flag-objective`, E(`ui.itemInfo.src.acts`, { names: Ll(v2.map((e3) => E(`ui.itemInfo.act.${e3}`))) })), a2.activity && h2(`open-treasure-chest`, E(`ui.itemInfo.src.activity`)), a2.auction && gn(Ct(Date.now())).some((t3) => t3.id === e2) && h2(`two-coins`, E(`ui.itemInfo.src.auction`)), a2.vip.length && h2(`vip-crown`, E(`ui.itemInfo.src.vip`, { n: a2.vip[0] })), a2.events.length && h2(`calendar`, E(`ui.itemInfo.src.event`, { names: Ll(a2.events.map((e3) => R.event(e3))) })), a2.exchanges.length && h2(`swap-bag`, E(`ui.itemInfo.src.exchange`)), c2.length && h2(`scroll-quill`, c2.length <= 2 ? E(`ui.itemInfo.src.quest`, { names: Ll(c2.map((e3) => R.quest(e3))) }) : E(`ui.itemInfo.src.questMany`));
  let ne2 = [...Rl(a2.elites, r2), ...Rl(a2.mobs, r2)].find(zo);
  if (!p2.length && !m2.length && !u2) return null;
  x2 && ee2 && m2.unshift(x2);
  let re2 = m2.slice(0, 4);
  return { uses: p2, src: re2, sources: re2.map((e3) => e3.text), useGo: u2, hunt: ne2, ...ee2 ? { free: ee2 } : {}, ...b2 ? { gift: y2 } : {} };
}
var Hl = (e2) => Pn.find((t2) => t2.role === e2)?.id;
function Ul(e2) {
  if (`win` in e2) {
    if (e2.event || e2.win === `events`) {
      ls(e2.event);
      return;
    }
    e2.nur && (e2.win === `companion` ? Ao.view = `nurture` : e2.win === `sword` ? P.swordTab = `nur` : e2.win === `menhLuan` && (P.mlTab = `nur`)), e2.kdTab && (V.kdTab = e2.kdTab), e2.tvTab && (P.tinhVucTab = e2.tvTab), e2.win === `tamPhap` ? Ca() : e2.win === `giaVien` ? oo() : N(e2.win, true);
  } else if (`tu` in e2) e2.qt && (Nl.qt = true), F(e2.tu);
  else {
    e2.view && no(`socket`, e2.view);
    let t2 = Hl(e2.npc);
    t2 && ko(t2);
  }
}
function Wl(e2, t2) {
  let n2 = { arena: () => N(`arena`, true), thiDau: () => N(`thiDau`, true), race: () => {
    P.raceTab = `counter`, N(`race`, true);
  }, tongVan: () => {
    P.tongVanView = `shop`, M(`tongVan`);
  }, fieldLeader: () => {
    P.bossesTab = `shop`, N(`bosses`, true);
  }, giaVien: () => oo() };
  if (n2[e2]) return n2[e2];
  if (cr.includes(e2)) return () => {
    V.kdTab = `hon`, N(`kyDuyen`, true);
  };
  let r2 = Gn[e2]?.npc;
  return r2 ? () => {
    ko(r2), t2?.();
  } : void 0;
}
function Gl(e2) {
  let t2 = Vl(e2), n2 = [];
  if (t2?.useGo) {
    let e3 = t2.useGo;
    n2.push({ label: E(`ui.itemInfo.goUse`), icon: `compass`, run: () => Ul(e3) });
  } else {
    let t3 = Di(e2).exchange, r2 = t3 ? Wl(t3) : void 0;
    r2 && n2.push({ label: E(`ui.itemInfo.goUse`), icon: `compass`, run: r2 });
  }
  if (t2?.hunt) {
    let e3 = t2.hunt;
    n2.push({ label: E(`ui.itemInfo.goHunt`), icon: `crossed-swords`, run: () => Ko(e3) });
  }
  return n2;
}
function Kl() {
  let e2 = [...A.bank?.items ?? []];
  return Mn(e2), e2;
}
var ql = (e2) => e2 < 200 ? (8 - e2 % 8) % 8 || 8 : 0, Jl = (e2, t2) => t2 !== `put` || C[e2.id]?.kind !== `quest` && !Kn(e2.id), Yl = (e2, t2, n2) => B(e2 === `put` ? `bankPut` : `bankTake`, { uid: t2, qty: n2 });
function Xl(e2, t2, n2) {
  let r2 = n2 - t2.length;
  return e2.filter((e3) => C[e3.id]?.kind === `material` ? t2.some((t3) => t3.id === e3.id && !!t3.bound == !!e3.bound) ? true : r2-- > 0 : false);
}
var Zl = la(() => ({ uid: ``, tab: `od` })), Ql = (e2, t2 = `od`) => {
  Zl.uid = e2, Zl.tab = t2, N(`jade`, true);
}, $l = `ngocTuy`, eu = (e2) => C[e2?.id ?? ``]?.icon ?? `mac-ngoc-g1`, tu = { ho: W.jade500, sat: W.rose600, linh: W.purple600 }, nu = (e2) => E(`ui.jade.dir.${e2}`);
function ru(e2, t2) {
  let n2 = [e2.equipment?.jade, ...e2.inventory ?? []].filter((e3) => !!e3 && S(e3.id));
  return n2.find((e3) => e3.uid === t2) ?? n2[0];
}
function iu(e2) {
  let t2 = {}, n2;
  for (let r2 of e2 ?? []) t2[r2] = (t2[r2] ?? 0) + 1, (!n2 || t2[r2] >= t2[n2]) && (n2 = r2);
  return n2;
}
function au(e2, t2 = false) {
  let n2 = (e2.effect?.durationMs ?? 0) / 1e3, r2 = t2 ? D(n2) : Math.round(n2), i2 = e2.effect, a2 = i2 ? R.effect(i2.id) : ``, o2 = i2?.id === `shield` ? E(`ui.jade.fx.shield`, { pct: Math.round((i2.shieldPct ?? 0) * 100), sec: r2 }) : e2.bonus ? E(`ui.jade.fx.strike`, { pct: Math.round(e2.bonus * 100) }) : e2.heal ? E(`ui.jade.fx.heal`, { pct: Math.round(e2.heal * 100) }) : i2?.id === `bless` ? E(`ui.jade.fx.bless`, { sec: r2 }) : i2?.to === `target` ? E(e2.on === `hurt` ? `ui.jade.fx.attacker` : `ui.jade.fx.target`, { eff: a2, sec: r2 }) : E(`ui.jade.fx.self`, { eff: a2, sec: r2 });
  return E(`ui.jade.proc`, { on: E(`ui.jade.on.${e2.on}`, { chance: Math.round(e2.chance * 100) }), what: o2, cd: Math.round(e2.icd / 1e3) });
}
var ou = (e2, t2) => Pt[e2][t2], su = (e2, t2) => E(`ui.jade.node.${ou(e2, t2).id}`);
function cu(e2) {
  let t2 = ye(e2);
  return t2 ? t2.kind === `thuan` ? { name: E(`ui.jade.res.thuan`, { dir: nu(t2.dir) }), sub: E(`ui.jade.res.thuanSub`, { dir: nu(t2.dir) }) } : { name: E(`ui.jade.res.tamTai`), sub: E(`ui.jade.res.tamTaiSub`) } : null;
}
function lu(e2, t2 = 0) {
  let n2 = Object.keys(C[e2.id]?.base ?? {}), r2 = { ...e2, aff: [], sock: [], tam: [] }, i2 = Zn(r2), a2 = Zn({ ...r2, od: (e2.od ?? 0) + t2 });
  return n2.map((e3) => [e3, i2[e3] ?? 0, a2[e3] ?? 0]);
}
var uu = () => `jade`, du = (e2) => Gr(A, uu(), e2), fu = (e2) => du(e2) < (Lr(uu())?.cap ?? 0), pu = (e2, t2) => dr(e2, du(t2), t2);
function mu(e2, t2, n2, r2, i2) {
  let a2 = Xn(e2, t2, n2, r2, i2), o2 = Qn(e2);
  return a2 === `tuy` ? E(`ui.smith.craft.why.mats`, { item: R.item($l), qty: o2.tuy - t2 }) : a2 === `money` ? E(`ui.smith.craft.why.money`) : a2 === `level` ? E(`ui.jade.od.level`, { level: R.level(Ue(Be((e2.od ?? 0) + 1))) }) : a2 === `today` ? E(`ui.jade.od.why.today`) : a2 === `full` ? E(`ui.jade.od.why.full`) : a2 === `early` ? E(`ui.jade.od.early`, { n: 5 }) : a2 === `notJade` ? E(`ui.jade.none`) : null;
}
var hu = (e2) => `mn_${e2}`, gu = (e2) => e2 === `atk` ? E(`ui.ml.atk`) : U(e2), _u = (e2, t2) => Ts(e2.k === `atk` ? `patkPct` : e2.k, _e(e2, t2)), vu = () => [[`all`, E(`ui.kind.all`), { icon: `knapsack` }], [`gear`, E(`ui.kind.gear`), { icon: `crossed-swords` }], [`consumable`, E(`ui.kind.consumable`), { icon: `health-potion` }], [`material`, E(`ui.kind.material`), { icon: `herbs-bundle` }], [`quest`, E(`ui.win.quests`), { icon: `scroll-quill` }]], yu = { all: `quests`, gear: `bosses`, consumable: `treasure`, material: `activity`, quest: `quests` }, bu = i(() => hr(A, fi(V.wallet.topupVnd).bagSlots)), xu = () => r(bu), Su = (e2) => (A.inventory ?? []).filter((t2) => e2 === `all` || C[t2.id]?.kind === e2), Cu = () => P.npc?.kind === `shop`, wu = wi, Tu = (e2) => e2.qty > 1 && (!!C[e2.id]?.use || wu(e2.id)) && !C[e2.id]?.use?.hpPct && !C[e2.id]?.use?.mpPct && !Qe[e2.id];
function Eu(e2, t2) {
  C[e2.id]?.use?.treasure && es(), B(`useItem`, t2 ? { uid: e2.uid, n: Math.min(t2, 999) } : { uid: e2.uid });
}
function Du(e2) {
  let t2 = A.hotbar?.findIndex((e3) => e3 === null) ?? -1;
  Ec(t2 >= 0 ? t2 : 11, `item:${e2.uid}`);
}
function Ou(e2) {
  let t2 = C[e2.id]?.slot;
  if (se(t2)) return E(`msg.inv.slotRetired`);
  let n2 = kn(A);
  return t2 && !S(e2.id) && !ce(t2, n2, A.legacyGearSlots) ? R.slotLock(t2) : void 0;
}
function ku(e2) {
  let t2 = Ou(e2);
  t2 ? s(t2, `error`) : B(`equip`, { uid: e2.uid });
}
function Au(e2, t2) {
  let n2 = C[e2.id];
  if (Cu()) {
    P.npc && t2.sell(e2);
    return;
  }
  n2?.slot ? ku(e2) : n2?.box ? t2.box(e2) : n2?.keep && !n2?.use?.soulBanner ? t2.seal(e2) : (n2?.use || wu(e2.id)) && Eu(e2);
}
var ju = null, Mu = (e2) => {
  ju = e2;
}, Nu = () => {
  let e2 = ju;
  return ju = null, e2;
};
function Pu(e2) {
  let t2 = C[e2.id], n2 = [];
  if (t2?.unique && !Vn(e2)) {
    let t3 = Ge(e2.tg ?? 0);
    n2.push({ label: E(`ui.item.tgUp`), icon: `crystal-growth`, disabled: sa(He) < t3, tip: sa(`thanKhiTinh`) < t3 ? E(`ui.why.need`, { item: { $: `item`, id: He }, n: t3, have: sa(He) }) : void 0, confirm: E(`ui.item.tgConfirm`, { n: t3 }), run: () => B(`uniqueAscend`, { uid: e2.uid }) });
  }
  let r2 = A.sect ? Rn(e2, A.sect) : null;
  return r2 && n2.push({ label: E(`ui.item.sectWeapon`), icon: C.hoanBinhPhu?.icon ?? `scroll-unfurled`, disabled: sa(zn) < 1, tip: sa(`hoanBinhPhu`) < 1 ? E(`ui.item.sectWeaponNeed`, { item: { $: `item`, id: zn } }) : void 0, confirm: E(`ui.item.sectWeaponConfirm`, { item: { $: `item`, id: r2.id }, phu: { $: `item`, id: zn } }), run: () => B(`weaponSect`, { uid: e2.uid }) }), n2;
}
function Fu(e2, t2) {
  let n2 = C[e2.id];
  if (!n2) return [];
  let r2 = [], i2 = e2.locked ? E(`ui.item.lockedWhy`) : void 0;
  if (Cu()) return n2.kind !== `quest` && !n2.keep && r2.push({ label: E(`ui.item.sell`), icon: `two-coins`, variant: `primary`, disabled: !!e2.locked, tip: i2, run: () => Au(e2, t2) }), r2;
  if (P.npc?.kind === `bank` && Jl(e2, `put`) && r2.push({ label: E(`ui.bank.put`), icon: `locked-chest`, variant: `primary`, run: () => t2.bank(e2) }), n2.slot) {
    let t3 = Ou(e2);
    r2.push({ label: E(`ui.item.equip`), icon: `robe`, variant: `success`, disabled: !!t3, tip: t3, run: () => ku(e2) });
  }
  S(e2.id) && r2.push({ label: E(`ui.item.jadeOpen`), icon: eu(e2), variant: `primary`, tip: E(`ui.item.jadeOpenTip`), run: () => Ql(e2.uid) }), n2.slot && r2.push({ label: E(`ui.item.toSmith`), icon: `anvil-impact`, tip: E(`ui.item.toSmithTip`), run: () => {
    ss(e2.uid), Ul({ npc: `smith` });
  } }), n2.slot && e2.aff?.length && !n2.unique && !S(e2.id) && r2.push({ label: E(`ui.smith.tab.transfer`), icon: `recycle`, run: () => {
    So(e2.uid), Ul({ npc: `smith` });
  } }), n2.box && r2.push({ label: E(`ui.item.openBox`), icon: `open-treasure-chest`, variant: `success`, run: () => t2.box(e2) }), n2.keep && !n2.use?.soulBanner && r2.push({ label: E(`ui.item.use`), variant: `success`, run: () => t2.seal(e2) }), n2.use ? r2.push({ label: E(`ui.item.use`), variant: `success`, run: () => Eu(e2) }, { label: E(`ui.item.toHotbar`), run: () => Du(e2) }) : wu(e2.id) && r2.push({ label: E(`ui.item.use`), variant: `success`, run: () => B(`useItem`, { uid: e2.uid }) }), r2.push(...Gl(e2.id)), r2.push(...Pu(e2));
  let a2 = e2.id === `tangBaoDo` || e2.id === `tangBaoDoCC` ? Math.floor(sa(`tangBaoDo`) / 5) : 0;
  a2 >= 1 && r2.push({ label: E(`ui.item.treasureFuse`, { n: 5 }), icon: `treasure-map`, run: () => B(`treasureFuse`, {}) }), a2 >= 2 && r2.push({ label: E(`ui.item.treasureFuseMany`), icon: `treasure-map`, variant: `primary`, run: () => t2.fuse(e2) });
  let o2 = xa.guild;
  o2 && Yt(o2.exp, `kho`) && Hn(e2) && !e2.locked && r2.push({ label: E(`ui.item.stashPut`), icon: `pagoda`, confirm: E(`ui.item.stashConfirm`, { n: e2.qty, c: Jt(e2, o2.me.stashed ?? 0, o2.me.donateCap).contrib }), run: () => B(`guildStashPut`, { uid: e2.uid }) }), Tu(e2) ? r2.push({ label: E(`ui.item.useMany`), run: () => t2.use(e2) }) : e2.id === `chuyenMonLenh` ? r2.push({ label: E(`ui.item.use`), variant: `success`, run: () => t2.swap(e2) }) : e2.id === `tayCanDan` ? r2.push({ label: E(`ui.item.use`), variant: `success`, run: () => t2.root(e2) }) : e2.id === `amDuongDan` && r2.push({ label: E(`ui.item.use`), variant: `success`, confirm: E(`ui.item.genderSwapConfirm`, { gender: E(A.appearance?.gender === `nu` ? `ui.create.gender.nam` : `ui.create.gender.nu`).toLowerCase(), item: { $: `item`, id: Ar } }), run: () => B(`useItem`, { uid: e2.uid }) }), n2.kind === `gear` && !S(e2.id) && r2.push({ label: e2.locked ? E(`ui.item.unlock`) : E(`ui.item.lock`), icon: e2.locked ? `padlock-open` : `padlock`, iconOnly: true, tip: e2.locked ? E(`ui.item.unlockTip`) : E(`ui.item.lockTip`), run: () => B(`lock`, { uid: e2.uid }) }), r2.push({ label: E(`ui.item.show`), icon: `chat-bubble`, iconOnly: true, tip: E(`ui.item.showTip`), run: () => Tc(e2.uid) });
  let s2 = vr(e2).length > 0;
  return Kn(e2.id) || r2.push({ label: E(`ui.item.destroy`), icon: `trash-can`, variant: `danger`, iconOnly: true, disabled: !!e2.locked || s2, tip: i2 ?? (s2 ? E(`ui.item.destroyGemmed`) : void 0), run: () => t2.destroy(e2) }), r2;
}
function Iu(e2) {
  let [t2, n2 = ``] = e2.split(`:`);
  if (t2 !== `item` || !n2) return;
  let r2 = A.inventory?.find((e3) => e3.uid === n2);
  r2 && ku(r2);
}
function Lu(e2, t2) {
  let n2 = ca(), r2 = n2 ? ci(n2, e2, t2) : null, i2 = te(C[e2]?.box?.q ?? 0), a2 = n2 ? vi(n2, e2, t2) : null, o2 = n2 ? yi(n2, e2, t2) : null, s2 = null;
  if (n2 && a2 && Ya(a2.at) === Ya(w(n2))) {
    let e3 = -n2.tuVi;
    for (let t3 = w(n2); t3 < a2.at; t3++) e3 += ze(t3);
    s2 = Math.max(0, e3);
  }
  return { pick: r2, q: i2, qi: C[e2]?.box?.q ?? 0, next: a2, low: o2, soon: s2 };
}
var Ru = class {
  #e = a(null);
  get seen() {
    return r(this.#e);
  }
  set seen(e2) {
    o(this.#e, e2, true);
  }
  key = () => `tt.bagSeen.${A.name ?? ``}`;
  save() {
    if (!this.seen) return;
    let e2 = new Set((A.inventory ?? []).map((e3) => e3.uid));
    ma(this.key(), [...this.seen].filter((t2) => e2.has(t2)));
  }
  load() {
    if (this.seen || !A.name || !A.inventory) return;
    let e2 = ha(this.key(), null);
    this.seen = new Set(Array.isArray(e2) ? e2 : A.inventory.map((e3) => e3.uid)), Array.isArray(e2) || this.save();
  }
  isNew(e2) {
    return !!this.seen && !this.seen.has(e2);
  }
  look(e2) {
    this.seen && !this.seen.has(e2) && (this.seen = new Set(this.seen).add(e2), this.save());
  }
  flush() {
    this.seen && (this.seen = /* @__PURE__ */ new Set([...this.seen, ...(A.inventory ?? []).map((e2) => e2.uid)]), this.save());
  }
}, zu = () => ns.list.find((e2) => e2.event && !e2.fieldLeader && e2.id !== `yeuVuongTranMon`);
function Bu(e2, t2) {
  let n2 = !!A.effects?.some((e3) => e3.id === `theSanBoss`), r2 = fi(V.wallet.topupVnd).bossExtra;
  return { left: Sn(A, e2, t2, n2, r2), max: Cn(n2, r2), first: e2 === Kt.capKey && En(A, e2, t2) === 0 };
}
function Vu(e2, t2) {
  let n2 = e2 === `wb` ? zu() : void 0;
  return Bu(e2 === `fieldLeader` ? Kt.capKey : n2 ? vt[n2.id]?.capKey ?? n2.id : `worldBoss`, t2);
}
function Hu(e2, t2 = ` · `) {
  let n2 = E(`ui.bosses.rewardsLeft`, { n: e2.left, max: e2.max });
  return e2.first ? `${n2}${t2}${E(`ui.bosses.flFirst`, { mult: Kt.firstMult })}` : n2;
}
function Uu(e2, t2) {
  let n2 = Bu(e2 === `leader` ? `tuongBinhThongLinh` : Ri, t2), r2 = E(e2 === `leader` ? `ui.hoangLang.rewardLeader` : `ui.hoangLang.rewardVault`);
  return { ...n2, text: `${r2} · ${Hu(n2)}` };
}
function Wu(e2) {
  let t2 = T.baoPerDay, n2 = Math.min(t2, En(A, yn, e2));
  return { n: n2, max: t2, text: E(`ui.tongVan.baoToday`, { n: n2, max: t2 }) };
}
function Gu(e2, t2, n2) {
  if (e2 !== `tienMinh` && e2 !== `thanTuong` && e2 !== `siege`) return;
  let r2 = n2 ? bo(e2, t2) : void 0;
  return r2 === void 0 ? { text: E(e2 === `siege` ? `ui.siege.rewards` : `ui.contest.rewardMail`) } : { text: `${E(`ui.win.mail`)} · ${E(`ui.bosses.rewardsLeft`, { n: +!r2, max: 1 })}`, exhausted: r2 };
}
function Ku(e2) {
  return Gu(e2, z.sec, true)?.text ?? ``;
}
function qu(e2, t2, n2, r2 = ` · `) {
  let i2 = Gu(e2, t2, n2);
  if (i2) return [i2];
  if (!n2) return [];
  if (e2 === `wb` || e2 === `fieldLeader`) {
    let n3 = Vu(e2, t2);
    return [{ text: Hu(n3, r2), exhausted: n3.left === 0 }];
  }
  if (e2 === `hoangLang` && Ga(A) >= 9) return [`leader`, `vault`].map((e3) => {
    let n3 = Uu(e3, t2);
    return { text: n3.text, exhausted: n3.left === 0 };
  });
  if (e2 === `tongVan`) {
    let e3 = Wu(t2);
    return [{ text: e3.text, exhausted: e3.n >= e3.max }];
  }
  return [];
}
function Ju(e2) {
  return { n: kr(A, e2).left, max: 5 + Gr(A, `arena`, e2) };
}
function Yu() {
  let e2 = zu();
  if (e2) return e2.map;
  let t2 = w(A), n2 = lt.filter((e3) => e3.worldBoss).sort((e3, n3) => Math.abs(e3.level - t2) - Math.abs(n3.level - t2))[0];
  return Object.values(Nt).find((e3) => e3.spawns.some((e4) => e4.monster === n2?.id))?.id ?? ``;
}
function Xu(e2, t2) {
  if (e2 === `wb`) {
    let e3 = zu();
    if (e3) return e3.alive && e3.endsAt ? E(`ui.activity.wbLive`, { time: O(e3.endsAt) }) : E(`ui.activity.wbNext`, { time: O(e3.respawnAt), left: H(e3.respawnAt - t2) });
    let n2 = un(t2);
    return n2.phase === `live` ? E(`ui.activity.wbLive`, { time: O(n2.endsAt) }) : E(`ui.activity.wbNext`, { time: O(n2.startsAt), left: H(n2.startsAt - t2) });
  }
  if (e2 === `war`) {
    let e3 = Ha.msg ?? rr(t2);
    return e3.phase === `live` ? E(`ui.activity.wmLive`, { time: O(e3.endsAt) }) : E(`ui.activity.wmNext`, { time: O(e3.startsAt), left: H(e3.startsAt - t2) });
  }
  if (e2 === `tide`) {
    let e3 = vo.msg ?? Mr(t2);
    return e3.phase === `live` ? E(`ui.activity.tideLive`, { time: O(e3.endsAt) }) : E(`ui.activity.tideNext`, { time: O(e3.startsAt), left: H(e3.startsAt - t2) });
  }
  return E(`ui.activity.arenaLine`, Ju(t2));
}
function Zu(e2, t2 = 3, n2) {
  let r2 = w(A);
  return { ...Hr(e2, A.root ? f(A.root) : void 0, t2), gearIcon: C[`robe_${Vt(r2)}`]?.icon ?? `crossed-swords`, tuViRun: jr(e2, r2, n2) };
}
var Qu = (e2) => ({ label: E(`ui.contest.win`), icon: `pagoda`, run: () => M(e2) }), $u = (e2) => e2.split(` · `).map((e3) => e3.replaceAll(` `, ` `)).join(` · `), ed = () => B(`eventLeave`, {});
function td(e2) {
  bo(e2, z.sec) === void 0 && (e2 === `siege` ? B(`siegeInfo`, {}) : B(`contestInfo`, { id: e2 }));
}
var nd = () => {
  mo() === null && !j.instance && Ga(A) >= 9 && B(`hoangLangInfo`, {});
}, rd = () => {
  !Xa() && !j.instance && Ga(A) >= Mi && B(`thiDauInfo`, {});
}, id = class {
  #e = a(0);
  get at() {
    return r(this.#e);
  }
  set at(e2) {
    o(this.#e, e2, true);
  }
  get armed() {
    return z.now < this.at;
  }
  tap(e2) {
    z.now < this.at ? (this.at = 0, e2()) : this.at = z.now + 3e3;
  }
}, ad = `#2fa866`, od = `#4f8fe0`, sd = `#e14b62`;
function cd(e2) {
  let t2 = Nt[j.mapId]?.vault && ao.msg ? ao.msg : null, n2 = t2 ? _r[t2.vault] : null;
  if (!t2 || !n2) return null;
  if (t2.survival) return ud(t2, e2);
  let r2 = t2.phase === `won` || t2.phase === `lost`, i2 = I(t2.phase === `prep` ? t2.startsAt : t2.endsAt, z.sec), a2 = t2.steps === 0, o2 = t2.phase === `wave` ? n2.waves[t2.step - 1]?.kind : void 0, s2 = t2.phase === `prep` ? E(`ui.vault.prep`) : t2.phase === `won` ? E(`ui.vault.done`) : t2.phase === `lost` ? a2 ? E(`ui.vault.towerEnd`, { n: t2.step - 1 }) : E(`ui.vault.failed`) : o2 === `guard` ? E(`ui.vault.guard`, { step: n2.waves.slice(0, t2.step).filter((e3) => e3.kind === `guard`).length, total: n2.waves.filter((e3) => e3.kind === `guard`).length }) : o2 === `collapse` ? E(`ui.vault.collapse`) : o2 === `escort` ? E(`ui.vault.kieu.ph${n2.waves.slice(0, t2.step).filter((e3) => e3.kind === `escort`).length === 1 ? 1 : 2}`) : a2 ? E(t2.phase === `boss` ? `ui.vault.floorBoss` : `ui.vault.floor`, { n: t2.step }) : t2.phase === `boss` ? E(`ui.vault.guardian`) : E(`ui.vault.wave`, { step: t2.step, total: t2.steps - 1 }), c2 = Nt[j.mapId]?.vault?.pillars, l2 = t2.pillars?.length && c2?.length === t2.pillars.length ? t2.pillars.map((e3, t3) => ({ hp: e3, side: Fr(c2, t3), x: c2[t3][0] })) : null, u2 = l2?.filter((e3) => e3.hp > 0 && e3.hp < 30).sort((e3, t3) => e3.hp - t3.hp)[0], d2 = l2?.filter((e3) => e3.hp > 0).length ?? 0, f2 = t2.phase === `lost` && !!l2 && !d2, p2 = t2.phase === `wave` && o2 === `collapse`, m2 = dd(t2, n2, o2), h2 = m2?.alert || (p2 && fa.floorWarn ? E(`ui.vault.floorWarn`) : u2 ? E(`ui.vault.pillarWeak`, { side: E(`ui.vault.side.${u2.side}`) }) : ``), g2 = a2 || t2.phase === `prep` ? null : r2 ? t2.phase === `won` ? 1 : null : t2.phase === `boss` ? 1 : Math.max(0, (t2.step - 1) / Math.max(1, t2.steps - 1)), _2 = a2 && !r2, v2 = () => {
    e2.run(() => B(`vaultLeave`, {}), { until: () => Eo.traveling });
  }, y2 = t2.phase === `prep` ? E(`ui.vault.firstIn`, { sec: i2 }) : t2.phase === `won` ? E(`ui.vault.backInReward`, { sec: i2 }) : t2.phase === `lost` ? E(`ui.vault.backIn`, { sec: i2 }) : ``, b2 = E(`ui.vault.leave`), ee2 = { glyph: m2 ? `tinh-toa` : `castle`, accent: r2 ? t2.phase === `won` ? `var(--jade-500)` : `var(--rose-600)` : `var(--sky-500)`, title: `${R.vault(t2.vault)}${t2.diff ? ` · ${E(`ui.vault.${t2.diff}`)}` : ``}`, sub: h2 || m2?.sub || (f2 ? E(`ui.vault.pillarsLost`) : p2 ? E(`ui.vault.chip.collapse`) : s2), subTone: m2?.tone ?? (h2 || t2.phase === `lost` ? `danger` : t2.phase === `won` ? `success` : void 0), secs: i2, warn: !r2 && i2 <= 60 && t2.phase !== `prep`, progress: g2, progressLabel: a2 ? `` : s2, stats: t2.phase === `wave` || t2.phase === `boss` ? [...a2 ? [{ icon: `pagoda`, value: String(t2.step), tip: E(`ui.vault.floor`, { n: t2.step }) }] : [], { icon: `daemon-skull`, value: String(t2.left), tip: E(`ui.actCard.monsters`) }, ...l2 && !r2 ? [{ icon: `tinh-tru`, value: `${d2}/${l2.length}`, tip: E(`ui.vault.pillarsUp`), tone: d2 === 1 ? `danger` : void 0 }] : [], ...m2?.stat ? [m2.stat] : []] : [], lines: [...h2 || p2 || m2?.sub ? [{ text: s2 }] : [], ...m2?.lines ?? [], ...t2.level && !n2.tower && !n2.guild ? [{ text: E(`ui.vault.mobLevel`, { level: Ka(t2.level) }), tone: `accent` }] : [], ...l2 ? l2.map((e3) => ({ text: e3.hp ? E(`ui.vault.pillarLine`, { side: E(`ui.vault.side.${e3.side}`), pct: e3.hp }) : E(`ui.vault.pillarFell`, { side: E(`ui.vault.side.${e3.side}`) }), tone: e3.hp ? e3.hp < 30 ? `danger` : void 0 : `muted` })) : [], ...y2 ? [{ text: y2 }] : [], ...t2.members ? [{ text: E(`ui.vault.inside`, { n: t2.members }) }] : []], tip: o2 === `guard` ? E(`ui.vault.chip.guard`) : m2?.rule, act: _2 ? void 0 : { label: b2, run: v2 } }, x2 = _2 ? { label: b2, icon: `exit-door`, confirm: E(`ui.vault.leaveTower`), run: v2, busy: e2.on } : null, te2 = l2 && !r2 ? [...l2].sort((e3, t3) => e3.x - t3.x).map((e3) => {
    let t3 = E(`ui.vault.side.${e3.side}`), n3 = e3.hp > 0 && e3.hp < 30;
    return { icon: `tinh-tru`, frac: e3.hp / 100, color: n3 ? sd : ad, name: t3, value: e3.hp ? ta(e3.hp) : ``, tone: n3 ? sd : ad, down: !e3.hp, alert: n3, tip: e3.hp ? E(`ui.vault.pillarLine`, { side: t3, pct: e3.hp }) : E(`ui.vault.pillarFell`, { side: t3 }) };
  }) : null, ne2 = n2.waves.length;
  return { card: ee2, towerLeave: x2, strip: te2, waves: !a2 && !l2 && !m2 && (t2.phase === `wave` || t2.phase === `boss`) && ne2 > 0 && ne2 <= 4 ? [...n2.waves.map((e3, n3) => {
    let r3 = n3 + 1, i3 = t2.phase === `boss` || r3 < t2.step, a3 = t2.phase === `wave` && r3 === t2.step, o3 = e3.mobs.reduce((e4, t3) => e4 + t3.count, 0);
    return { icon: `daemon-skull`, frac: i3 ? 1 : a3 ? Math.max(0.08, 1 - t2.left / Math.max(1, o3)) : 0, color: i3 ? ad : od, name: E(`ui.vault.waveN`, { n: r3 }), dim: !i3 && !a3, done: i3, tip: E(`ui.vault.wave`, { step: r3, total: ne2 }) };
  }), { icon: `crowned-skull`, frac: +(t2.phase === `boss`), color: sd, name: ``, dim: t2.phase !== `boss`, tip: E(`ui.vault.guardian`) }] : null, route: m2?.route ?? null, boons: [], votes: [], choiceNote: `` };
}
var ld = { attack: `crossed-swords`, guard: `shield`, heal: `heart-plus` };
function ud(e2, t2) {
  let n2 = e2.survival, r2 = !!n2.until, i2 = !!n2.dead, a2 = n2.until || n2.guardUntil || (e2.phase === `prep` ? e2.startsAt : e2.endsAt), o2 = Math.min(5, Math.max(1, e2.step)), s2 = () => {
    t2.run(() => B(`vaultLeave`, {}), { until: () => Eo.traveling });
  }, c2 = r2 && !i2 ? Tr.map((t3) => ({ label: `${t3 === `attack` ? `+` : t3 === `guard` ? `−` : ``}${Math.round(wr[t3] * 100)}%`, tip: E(`ui.phongLo.${t3}`), icon: ld[t3], variant: n2.chose === t3 ? `primary` : `soft`, disabled: t3 !== `heal` && n2[t3] >= 2, run: () => B(`vaultChoice`, { id: e2.id, stage: n2.stage, boon: t3 }) })) : [], l2 = n2.voting && !i2 ? [{ label: E(`ui.phongLo.deeper`, { votes: n2.votes, needed: n2.needed }), variant: n2.vote === true ? `primary` : `soft`, run: () => B(`vaultChoice`, { id: e2.id, stage: n2.stage, vote: true }) }, { label: E(`ui.phongLo.withdraw`), variant: n2.vote === false ? `primary` : `soft`, run: () => B(`vaultChoice`, { id: e2.id, stage: n2.stage, vote: false }) }] : [], u2 = I(a2, z.sec), d2 = n2.outcome && E(`ui.phongLo.result.${n2.outcome}`), f2 = n2.missed?.stage === n2.stage && n2.missed, p2 = f2 ? E(f2.reason === `dead` ? `ui.phongLo.missedDead` : `ui.phongLo.missedScore`, { n: f2.stage }) : ``, m2 = n2.banked ? E(`ui.phongLo.banked`, { n: n2.banked }) : n2.training ? E(`ui.phongLo.training`) : d2 && !p2 ? E(`ui.phongLo.noBank`) : ``, h2 = !r2 && !d2 && !n2.saving && n2.contribution !== void 0 ? n2.contribution : void 0, g2 = h2 === void 0 ? `` : E(`ui.phongLo.contribution`, { n: h2, max: 3 }), _2 = r2 ? p2 : ``;
  return { card: { glyph: `anvil-impact`, accent: n2.outcome === `cleared` ? ad : d2 && n2.outcome !== `withdraw` ? sd : `var(--gold-500)`, title: E(`ui.phongLo.name`), secs: u2, warn: !d2 && u2 <= 15, sub: d2 || (i2 ? E(`ui.phongLo.spectate`) : n2.saving ? E(`ui.phongLo.saving`) : r2 ? E(`ui.phongLo.rest`) : e2.phase === `prep` ? E(`ui.vault.prep`) : E(`ui.phongLo.stage${o2}`)), ...d2 ? { subTone: n2.outcome === `cleared` ? `success` : n2.outcome === `withdraw` ? `gold` : `danger` } : {}, stats: [{ icon: `crossed-swords`, value: `${o2}/5`, tip: E(`ui.phongLo.stage`, { n: o2 }) }, ...e2.pillars ? [{ icon: `tinh-tru`, value: `${e2.pillars.filter(Boolean).length}/${e2.pillars.length}`, tip: E(`ui.vault.pillarsUp`) }] : [], ...h2 === void 0 ? n2.banked ? [{ icon: `envelope`, value: String(n2.banked), tip: m2 }] : [] : [{ icon: `envelope`, value: `${h2}/3`, tip: g2 }]], lines: [...m2 ? [{ text: m2, tone: `success` }] : [], ...p2 ? [{ text: p2, tone: `danger` }] : [], ...g2 ? [{ text: g2 }] : [], { text: E(`ui.phongLo.rewards`) }], tip: E(`ui.phongLo.rule`), ...d2 ? { act: { label: E(`ui.vault.leave`), run: s2 } } : {} }, towerLeave: d2 || c2.length ? null : { label: E(`ui.vault.leave`), icon: `exit-door`, confirm: E(`ui.phongLo.leaveRun`), run: s2, busy: t2.on, disabled: n2.saving }, strip: !r2 && !d2 ? e2.pillars?.map((e3, t3) => ({ icon: `tinh-tru`, frac: e3 / 100, color: e3 < 30 ? sd : ad, name: String(t3 + 1), value: ta(e3), down: !e3, alert: e3 < 30, tip: E(`ui.vault.pillarsUp`) })) ?? [1, 2, 3, 4, 5].map((e3) => ({ icon: e3 === 5 ? `crowned-skull` : `daemon-skull`, frac: e3 <= n2.stage ? 1 : e3 === o2 ? 0.35 : 0, color: e3 < o2 ? ad : od, name: String(e3), done: e3 <= n2.stage, dim: e3 > o2, tip: E(`ui.phongLo.stage`, { n: e3 }) })) : null, waves: null, route: null, boons: c2, votes: l2, choiceNote: _2 };
}
function dd(e2, t2, n2) {
  let r2 = Nt[j.mapId]?.vault?.path, i2 = Nt[j.mapId]?.vault?.stop;
  if (!r2 || !t2.waves.some((e3) => e3.kind === `escort`)) return null;
  let a2 = e2.toa, o2 = a2?.hp ?? 100, s2 = e2.phase === `boss` || e2.phase === `won` ? 100 : a2?.at ?? 0, c2 = Br(r2), l2 = i2 !== void 0 && c2 ? Math.round(Br(r2.slice(0, i2 + 1)) / c2 * 100) : null, u2 = t2.waves.flatMap((e3) => e3.mobs).find((e3) => vt[e3.monster]?.elite)?.monster, d2 = u2 ? R.monster(u2) : ``, f2 = fa.toaBite, p2 = e2.phase === `wave` || e2.phase === `boss`, m2 = l2 !== null && (e2.phase === `boss` || e2.phase === `won` || s2 > l2), h2 = e2.phase === `lost` && o2 <= 0, g2 = p2 ? o2 < 30 ? E(`ui.vault.kieu.weak`) : f2 ? E(e2.phase === `boss` ? `ui.vault.kieu.bite` : `ui.vault.kieu.ambush`, { mob: R.monster(f2) }) : n2 === `escort` && a2?.blocked === `elite` ? E(`ui.vault.kieu.elite`, { mob: d2 }) : n2 === `escort` && a2?.blocked === `mob` ? E(`ui.vault.kieu.mob`) : `` : ``, _2 = !g2 && n2 === `escort` && a2?.blocked === `alone`, v2 = h2 ? E(`ui.vault.kieu.broken`) : e2.phase === `won` ? E(`ui.vault.kieu.won`) : g2 ? `` : _2 ? E(`ui.vault.kieu.alone`) : n2 === `escort` ? E(`ui.vault.kieu.walk`) : ``, y2 = E(`ui.vault.kieu.toa`, { pct: o2 });
  return { alert: g2, sub: v2, tone: g2 || h2 ? `danger` : _2 ? `gold` : e2.phase === `won` ? `success` : void 0, stat: { icon: `tinh-toa`, value: `${o2}%`, tip: y2, tone: o2 < 30 ? `danger` : void 0 }, lines: [{ text: y2, tone: o2 < 30 ? `danger` : void 0 }, { text: E(`ui.vault.kieu.road`, { pct: s2 }) }, ...d2 && l2 !== null ? [{ text: m2 ? E(`ui.vault.kieu.stopDown`, { mob: d2 }) : E(`ui.vault.kieu.stop`, { mob: d2, pct: l2 }), tone: m2 ? `muted` : void 0 }] : []], rule: E(`ui.vault.kieu.rule`, { near: 5, block: 3, mob: d2 }), route: { at: s2 / 100, rider: `tinh-toa`, riderTip: y2, alert: !!g2 && p2, idle: _2 || h2, label: p2 && s2 < 100 ? ta(s2) : ``, pins: u2 && l2 !== null ? [{ at: l2 / 100, head: Ds(u2), ring: sd, done: m2, label: m2 ? `` : ta(l2), tip: m2 ? E(`ui.vault.kieu.stopDown`, { mob: d2 }) : E(`ui.vault.kieu.stop`, { mob: d2, pct: l2 }) }] : [], end: `kieu-gay`, endOn: e2.phase === `won`, endTip: E(`ui.vault.kieu.end`) } };
}
function fd() {
  let e2 = fa.mech;
  if (!e2) return null;
  let t2 = I(e2.ends, z.sec), n2 = R.monster(e2.boss);
  if (e2.kind === `khien`) {
    let r3 = De(e2.el);
    return { card: { glyph: Oc[e2.el], accent: `var(--sky-500)`, title: E(`ui.mech.khien`, { el: R.element(e2.el) }), sub: E(`ui.mech.khienBreak`, { el: R.element(r3) }), subTone: `accent`, secs: t2, warn: t2 <= 10, secsTip: R.effect(`yvKhien`), stats: [{ icon: Oc[r3], value: E(`ui.mech.khienX`, { k: 3 }), tip: E(`ui.mech.breaker`, { el: R.element(r3) }) }], lines: [{ text: n2 }, { text: R.effectDesc(`yvKhien`), tone: `muted` }] }, vuc: null };
  }
  let r2 = e2.eyes.length || 3, i2 = e2.eyes.filter(Boolean).length, a2 = i2 === r2;
  return { card: { glyph: ct.yvVuc.icon, accent: `var(--gold-500)`, title: R.effect(`yvVuc`), sub: a2 ? E(`ui.mech.vucHolding`) : A.dv ? E(`ui.mech.dao`) : E(`ui.mech.vucNeed`, { n: r2 }), subTone: a2 ? `success` : `danger`, secs: t2, warn: true, secsTip: R.effect(`yvVuc`), lines: [{ text: n2 }, { text: `${E(`ui.mech.eyes`)} · ${i2}/${r2}` }, ...A.dv && !a2 ? [{ text: E(`ui.mech.vucNeed`, { n: r2 }) }] : [], { text: R.effectDesc(`yvVuc`), tone: `muted` }], tip: A.dv ? E(`ui.mech.dao`) : void 0 }, vuc: { eyes: e2.eyes, held: i2, n: r2, all: a2, hold: e2.hold, pct: ta(Math.round(e2.hold * 100)), tip: E(`ui.mech.eyes`) } };
}
var pd = { chinh: `chienSuChinh`, ta: `chienSuTa` }, md = (e2) => e2?.length ? [{ text: E(`ui.xwar.board`), tone: `muted` }, ...e2.map((e3) => ({ text: `[${e3.tag}] ${E(`ui.xwar.pts`, { pts: e3.pts })}` }))] : [{ text: E(`ui.xwar.notCounted`), tone: `muted` }];
function hd() {
  let e2 = Nt[j.mapId]?.war ? Ha.msg : null;
  if (!e2) return null;
  let t2 = ja(), n2 = I(e2.phase === `live` ? e2.endsAt : e2.startsAt, z.sec), r2 = Ba(), i2 = Ua(e2, `chinh`) + Ua(e2, `ta`), a2 = { glyph: t2 ? `stars-stack` : `crossed-swords`, accent: t2 ? `var(--purple-600)` : `var(--rose-600)`, title: t2 ? E(`ui.tv.title`) : Ia() ? E(`ui.xwar.title`) : E(`ui.lfgGoal.war`), sub: e2.phase === `live` ? e2.side ? E(`ui.war.leftSide`, { side: Va(e2.side) }) : E(`ui.war.left`) : e2.last ? e2.last.winner === `draw` ? E(`ui.war.draw`) : E(`ui.war.won`, { name: Va(e2.last.winner) }) : E(`ui.war.ended`), secs: e2.phase === `live` ? n2 : null, warn: n2 <= 60, act: { label: E(`ui.vault.leave`), run: () => t2 ? B(`eventLeave`, {}) : ya.xinfo.home ? B(`crossHome`, {}) : ko(pd[r2 ?? `chinh`]) } }, o2 = e2.me ? R.warRank(e2.me.rank ?? 1) : ``;
  return a2.stats = [...[`chinh`, `ta`].map((t3) => {
    let n3 = e2.vuc?.sides[t3];
    return { icon: n3 ? `flag:${n3}` : `fac:${t3}`, value: D(Ua(e2, t3)), tip: Va(t3), note: E(`ui.war.players`, { n: e2.online[t3] }).replace(/[()（）]/g, ``), tone: r2 === t3 ? `gold` : void 0 };
  }), ...e2.me ? [{ icon: `stars-stack`, value: String(e2.me.points), tip: E(`ui.war.points`), note: o2, tone: (e2.me.rank ?? 1) >= 4 ? `gold` : void 0 }] : []], a2.lines = [...e2.me ? [{ text: [o2, (e2.me.streak ?? 0) >= 2 ? E(`ui.war.streak`, { n: e2.me.streak ?? 0 }) : ``, (e2.morale ?? 1) > 1 ? E(`ui.war.morale`, { k: D(e2.morale ?? 1) }) : ``].filter(Boolean).join(` · `), tone: `accent` }] : [], ...e2.phase !== `live` && e2.last && Ia() ? md(e2.last.servers) : []], a2.tip = e2.flags ? E(`ui.war.flagsTip`) : void 0, { card: a2, mine: r2, frac: i2 ? Ua(e2, `chinh`) / i2 : 0.5, ends: [`chinh`, `ta`].map((t3) => e2.vuc?.sides[t3] ? `flag:${e2.vuc.sides[t3]}` : `fac:${t3}`), flags: e2.flags ?? null, tuong: e2.tuong ?? null };
}
function gd() {
  let e2 = rs();
  if (!e2) return null;
  let t2 = to.msg[e2.id], n2 = t2 ? I(t2.phase === `live` ? t2.endsAt : t2.startsAt, z.sec) : 0, r2 = e2.id === `tienMinh` ? t2?.bosses?.[0] : void 0, i2 = r2 && !r2.dead ? Zt(r2.hp) : 1, a2 = e2.id === `thanTuong` ? t2?.bosses ?? [] : [], o2 = t2?.phase === `live`, s2 = o2 && r2?.lead ? `${r2.dead ? E(`ui.contest.hud.bossDown`) : E(`ui.contest.hud.bossLead`)}: «${r2.lead}»` : ``;
  return { card: { glyph: e2.id === `tienMinh` ? `tien-minh` : `than-tuong`, accent: `var(--gold-500)`, title: Ss(e2.id), go: Qu(e2.id), onDetail: () => td(e2.id), sub: `${t2?.tier === void 0 ? `` : Cs(e2.id, t2.tier)}${t2?.phase === `announce` ? E(`ui.contest.hud.announceSoon`) : ``}`, secs: n2, warn: o2 && n2 <= 60, stats: o2 ? [{ icon: `stars-stack`, value: za(t2.me?.pts ?? 0), tip: L(E(`ui.contest.capMyPts`)), note: E(`ui.contest.hud.rank`, { n: t2.me?.rank ?? `—` }), tone: `gold` }, { icon: `pagoda`, value: za(t2.guild?.pts ?? 0), tip: L(E(`ui.contest.capGuildPts`)), note: E(`ui.contest.hud.rank`, { n: t2.guild?.rank ?? `—` }), tone: `accent` }, ...r2 && !r2.dead ? [{ icon: `tien-minh`, value: `×${i2}`, tip: E(`ui.contest.hud.multTip`), tone: i2 >= 3 ? `danger` : i2 >= 2 ? `gold` : void 0 }] : []] : [], lines: [...s2 ? [{ text: s2, tone: `muted` }] : [], ...o2 ? t2.top.slice(0, 3).map((e3, n3) => ({ text: `${E(`ui.contest.hud.rank`, { n: n3 + 1 })} · ${e3.name} · ${za(e3.pts)}`, tone: e3.name === t2.guild?.name ? `accent` : `muted` })) : [], ...t2?.phase === `announce` ? [{ text: E(`ui.contest.hud.waiting`) }] : [], { text: Ku(e2.id) }], act: { label: E(`ui.contest.leave`), run: ed }, ...o2 && r2 && !r2.dead ? { progress: r2.hp, progressIcon: `tien-minh`, progressLabel: E(`ui.contest.hud.multTip`) } : {} }, gens: o2 ? a2.map((e3) => ({ id: e3.id, dead: !!e3.dead, art: Zi(`mob/${e3.id}`) ? `mob/${e3.id}` : ``, tip: e3.lead ? `${e3.dead ? E(`ui.contest.hud.genEaten`) : E(`ui.contest.hud.genLead`)}: «${e3.lead}»` : `` })) : [] };
}
function _d() {
  return !Nt[j.mapId]?.sectTrial || !A.sect ? null : { card: { glyph: `yin-yang`, accent: `var(--gold-500)`, title: E(`ui.sectTrial.card`, { sect: R.sect(A.sect) }), sub: E(`ui.sectTrial.cardSub`), tip: E(`ui.sectTrial.rule`), act: { label: E(`ui.story.sectTrial`), icon: `yin-yang`, run: () => {
    P.npc = { id: `chuyenMonSu`, kind: `sectTrial` };
  } } } };
}
function vd(e2) {
  let t2 = e2.tcTake ?? 0, n2 = Math.min(e2.tcGive ?? 0, 3), r2 = { take: t2, takes: 2, give: n2, gives: 3 }, i2 = t2 > 0 || !!e2.tcUp, a2 = n2 > 0 || !!e2.tcDown;
  return !i2 && !a2 ? e2.near ? E(`ui.daoHoa.tcNone`, { gap: 4 }) : `` : (!i2 || t2 >= r2.takes) && (!a2 || n2 >= r2.gives) ? E(`ui.daoHoa.tcDone`) : E(i2 && a2 ? `ui.daoHoa.tcLine` : i2 ? `ui.daoHoa.tcTakeOnly` : `ui.daoHoa.tcGiveOnly`, r2);
}
function yd() {
  let e2 = io() ? to.daoHoa : null;
  if (!e2) return null;
  let t2 = I(e2.phase === `live` ? e2.endsAt : e2.startsAt, z.sec), n2 = e2.phase === `live`, r2 = null;
  if (n2) for (let t3 = 0; t3 < 5; t3++) {
    let n3 = on(e2.startsAt, t3);
    if (z.sec < n3 + 3e4) {
      r2 = { i: t3, at: n3 };
      break;
    }
  }
  let i2 = e2.bonus >= 1 - 1e-9, a2 = n2 && !e2.near ? E(`ui.daoHoa.comeCloser`) : ``, o2 = n2 ? vd(e2) : ``, s2 = n2 && r2 ? z.sec >= r2.at ? E(`ui.daoHoa.qOpen`, { i: r2.i + 1, n: 5 }) : E(`ui.daoHoa.qSoon`, { i: r2.i + 1, n: 5, time: Aa(Math.ceil((r2.at - z.sec) / 1e3)) }) : ``, c2 = !!r2 && z.sec >= r2.at;
  return { card: { glyph: `dao-hoa`, accent: `var(--rose-500)`, title: Ss(`daoHoa`), sub: a2 || (c2 ? s2 : ``) || (n2 ? E(`ui.daoHoa.stoking`) : e2.phase === `announce` ? E(`ui.daoHoa.stokingSoon`) : E(`ui.daoHoa.burntOut`)), subTone: a2 ? `danger` : c2 ? `gold` : void 0, secs: t2, warn: n2 && t2 <= 60, go: Qu(`daoHoa`), act: { label: E(`ui.contest.leave`), run: ed }, stats: n2 ? [{ icon: `dao-hoa`, value: `+${Math.round(e2.bonus * 100)}%`, tip: L(E(`ui.daoHoa.capFire`)), tone: `gold` }, { icon: `linh-moc`, value: String(e2.stokers), tip: L(E(`ui.daoHoa.capStokers`)) }, { icon: `lightning-helix`, value: La(e2.gained), tip: L(E(`ui.daoHoa.capGained`)), note: D(e2.gained) }] : [], lines: [...a2 ? [{ text: a2, tone: `danger` }] : [], ...s2 ? [{ text: s2, tone: `gold` }] : [], ...o2 ? [{ text: o2 }] : []] }, fire: n2 ? Math.max(0, Math.min(1, e2.bonus / 1)) : null, stoked: n2 && e2.stoked ? E(`ui.daoHoa.stokedNote`) : ``, stoke: n2 && !e2.stoked && !i2 ? { label: E(`ui.daoHoa.stoke`, { cost: D(e2.cost) }), icon: `tien-ngoc`, variant: `primary`, run: () => B(`daoHoaStoke`, {}) } : null };
}
function bd() {
  let e2 = mo(), t2 = Bo.msg, n2 = z.sec, r2 = (e3) => Aa(Math.max(0, e3) / 1e3), i2 = E(`ui.hoangLang.tip`, { mult: D(Ii) }), a2 = D(t2?.me?.kills ?? 0);
  if (e2 !== null && e2 > 0) {
    let o2 = Uu(`leader`, n2), s2 = t2?.gate && t2.gate.endsAt > n2 ? t2.gate : null, c2 = !!s2 && !!da.me && x(da.me, s2) <= 3, l2 = t2 ? I(t2.endsAt, n2) : null, u2 = Math.floor(Math.max(0, t2?.left ?? 0) / 1e3), d2 = l2 !== null && u2 < l2, f2 = d2 ? u2 : l2, p2 = [];
    s2 && p2.push({ text: E(`ui.hoangLang.card.gate`, { x: Math.round(s2.x), y: Math.round(s2.y), secs: I(s2.endsAt, n2) }), tone: `gold` }), t2?.leader ? p2.push({ text: E(`ui.hoangLang.card.leaderUp`, { x: t2.leader.x, y: t2.leader.y }), tone: `danger` }) : (t2?.coolUntil ?? 0) > n2 && p2.push({ text: E(`ui.hoangLang.card.leaderCool`, { time: r2(t2.coolUntil - n2) }), tone: `muted` });
    let m2 = t2?.leader;
    return { card: { glyph: `an-hoang-lang`, accent: `var(--gold-500)`, title: E(`ui.hoangLang.floor.${e2}`), secs: f2, warn: f2 !== null && f2 <= 60, sub: p2[0]?.text, subTone: p2[0]?.tone, secsTip: E(d2 ? `ui.actCard.quota` : `ui.actCard.langClose`), stats: [d2 ? { icon: `hourglass`, value: Aa(l2 ?? 0), tip: E(`ui.actCard.langClose`) } : { icon: `hourglass`, value: r2(t2?.left ?? 0), tip: E(`ui.actCard.quota`) }, { icon: `crossed-swords`, value: a2, tip: E(`ui.actCard.kills`) }, { icon: `locked-chest`, value: `${o2.left}/${o2.max}`, tip: o2.text, tone: o2.left ? void 0 : `muted` }], lines: p2.slice(1), progress: t2?.leader || (t2?.coolUntil ?? 0) > n2 ? null : t2?.meter ?? 0, progressLabel: E(`ui.hoangLang.card.meter`), go: m2 ? { label: E(`ui.bosses.go`), icon: `footprint`, run: () => $o({ map: j.mapId, x: m2.x, y: m2.y, label: R.monster(`tuongBinhThongLinh`) }) } : void 0, act: { label: E(`ui.hoangLang.card.leave`), run: ed }, tip: i2 }, foot: s2 ? c2 ? { label: E(`ui.hoangLang.card.enterGate`), icon: `portal`, variant: `primary`, run: () => B(`hoangLangGate`, {}) } : { label: E(`ui.hoangLang.card.goGate`), icon: `footprint`, variant: `soft`, run: () => $o({ map: j.mapId, x: s2.x, y: s2.y, label: E(`ui.hoangLang.card.vault`) }) } : null };
  }
  if (e2 === 0) {
    let e3 = Uu(`vault`, n2), o2 = t2?.vault && t2.vault.safeUntil > n2 ? E(`ui.hoangLang.card.safe`, { secs: I(t2.vault.safeUntil, n2) }) : ``;
    return { card: { glyph: `locked-chest`, accent: `var(--rose-500)`, title: E(`ui.hoangLang.card.vault`), secs: t2?.vault ? I(t2.vault.endsAt, n2) : null, warn: !!t2?.vault && I(t2.vault.endsAt, n2) <= 60, sub: o2 || void 0, subTone: `success`, stats: [{ icon: `hourglass`, value: r2((t2?.vault?.nextWaveAt ?? n2) - n2), tip: E(`ui.actCard.nextWave`) }, { icon: `crossed-swords`, value: a2, tip: E(`ui.actCard.kills`) }, { icon: `locked-chest`, value: `${e3.left}/${e3.max}`, tip: e3.text, tone: e3.left ? void 0 : `muted` }], tip: i2 }, foot: { label: E(`ui.hoangLang.card.leaveVault`), icon: `exit-door`, confirm: E(`ui.hoangLang.card.leaveConfirm`), run: ed } };
  }
  return !(e2 === null && !j.instance && Ga(A) >= 9 && t2 && (t2.phase === `live` || t2.phase === `announce`) && t2.left > 0) || !t2 ? null : { card: { glyph: `an-hoang-lang`, accent: `var(--gold-500)`, title: E(`ui.hoangLang.title`), secs: I(t2.phase === `live` ? t2.endsAt : t2.startsAt, n2), sub: $u(t2.phase === `live` ? E(`ui.hoangLang.card.remind`) : E(`ui.hoangLang.card.remindSoon`)), go: { label: E(`ui.bosses.go`), icon: `footprint`, run: () => ko(zi) }, tip: i2 }, foot: null };
}
var xd = { thien: `thien-nhan`, dia: `dia-nhan`, nhan: `nhan-nhan` }, Sd = { ally: `var(--jade-500)`, foe: `var(--rose-500)`, npc: `var(--silver-500)` }, Cd = { phaTranLoi: `pha-tran-loi`, hoMachPhu: `ho-mach-phu`, chienKy: `chien-ky` };
function wd() {
  let e2 = Pa.msg, t2 = ka() ? e2?.room : void 0, n2 = e2 ? I(e2.phase === `live` ? e2.endsAt : e2.startsAt, z.sec) : 0;
  if (t2 && e2) {
    let r3 = t2.structs.filter((e3) => e3.kind === `pillar`), i2 = t2.structs.filter((e3) => e3.kind === `gate`), a2 = (e3) => ea(`ui.siege.gateShort.${e3.key}`) ? E(`ui.siege.gateShort.${e3.key}`) : e3.key, o2 = (e3) => ea(`ui.siege.gate.${e3.key}`) ? E(`ui.siege.gate.${e3.key}`) : Nt[j.mapId]?.siege?.gates.find((t3) => t3.key === e3.key)?.name ?? e3.key, s2 = (e3) => {
      let n3 = Na(e3.owner);
      return n3 === `ally` ? E(`ui.siege.hud.ownerAlly`) : n3 === `npc` ? E(`ui.siege.hud.ownerNpc`) : E(`ui.siege.hud.ownerFoe`, { guild: t2.guilds.find((t3) => t3.gid === e3.owner)?.name ?? `` });
    }, c2 = xa.guild?.id ?? 0, l2 = [...t2.guilds].sort((e3, t3) => t3.pillars - e3.pillars)[0], u2 = r3.filter((e3) => e3.owner === c2).length, d2 = t2.sallyAt === void 0 ? 0 : I(t2.sallyAt, z.sec), f2 = t2.sallyAt === void 0 ? [] : i2.filter((e3) => e3.hp > 0 && !e3.open), p2 = l2 && l2.pillars ? { ally: l2.gid === c2, text: l2.gid === c2 ? E(`ui.siege.hud.leadMe`, { n: u2 }) : E(`ui.siege.hud.lead`, { guild: l2.name, n: l2.pillars }) } : null, m2 = { glyph: `dia-mach`, accent: t2.defending ? `var(--jade-500)` : `var(--rose-500)`, title: R.territory(t2.terr), go: Qu(`siege`), onDetail: () => td(`siege`), sub: `${t2.defending ? E(`ui.siege.hud.defend`) : E(`ui.siege.hud.attack`)}${e2.phase === `announce` ? ` · ${E(`ui.siege.hud.soon`)}` : ``}`, secs: n2, warn: e2.phase === `live` && n2 <= 60, stats: e2.phase === `live` ? [{ icon: `dia-nhan`, value: `${u2}/${r3.length}`, tip: E(`ui.actCard.eyes`), tone: p2?.ally ? `success` : void 0 }, { icon: `stars-stack`, value: za(t2.me.pts), tip: E(`ui.siege.hud.merit`), note: E(`ui.contest.hud.rank`, { n: t2.me.rank || `—` }), tone: `gold` }, { icon: `crossed-swords`, value: `${t2.me.kills}/${t2.me.deaths}`, tip: E(`ui.siege.hud.kd`) }] : [], lines: [...e2.phase === `live` ? p2 ? [{ text: p2.text, tone: p2.ally ? `success` : `danger` }] : [] : [{ text: E(`ui.siege.hud.waiting`) }], { text: Ku(`siege`) }], act: { label: E(`ui.contest.leave`), run: ed } }, h2 = E(`ui.siege.hud.sallyTip`, { secs: tn / 1e3 }), g2 = E(`ui.siege.hud.sally`);
    return { card: m2, remind: false, live: e2.phase === `live`, pip: k.narrow ? 26 : i2.length >= 4 ? 28 : 32, slot: k.narrow ? 28 : 34, gates: i2.map((e3) => ({ key: e3.key, name: i2.length > 1 ? a2(e3) : ``, down: e3.hp <= 0, open: !!e3.open, frac: e3.hp, ring: e3.open ? `var(--gold-400)` : Sd[Na(e3.owner)], text: E(`ui.siege.hud.pipGate`, { name: o2(e3), state: e3.hp <= 0 ? E(`ui.siege.hud.gateDown`) : e3.open ? E(`ui.siege.hud.gateOpen`) : `${Math.ceil(e3.hp * 100)}%` }) })), eyes: r3.map((e3) => ({ key: e3.key, glyph: xd[e3.key], side: Na(e3.owner), frac: e3.hp, ring: Sd[Na(e3.owner)], name: R.monster(vn[e3.key]), text: E(`ui.siege.hud.pipEye`, { name: R.monster(vn[e3.key]), owner: s2(e3), hp: Math.ceil(e3.hp * 100) }) })), kit: $t.flatMap((e3) => {
      let n3 = t2.kit[e3];
      if (!n3 || e3 === `chienKy` && n3.have <= 0) return [];
      let r4 = Math.max(0, I(n3.readyAt ?? 0, z.sec)), i3 = n3.have > 0 && n3.left > 0 && r4 <= 0;
      return [{ id: e3, icon: Cd[e3], count: r4 > 0 ? void 0 : n3.have, dim: !n3.have || n3.left <= 0, cd: r4 > 0 ? Math.min(1, r4 / (_n[e3].cdMs / 1e3)) : 0, cdText: r4 > 0 ? String(r4) : ``, ok: i3, tip: E(`ui.siege.kit.${e3}`, { have: n3.have, left: n3.left }), name: R.item(e3), run: () => {
        i3 && B(`siegeUse`, { id: e3 });
      } }];
    }), sally: t2.sallyAt === void 0 || !f2.length ? null : d2 > 0 ? { wait: { frac: Math.min(1, d2 / 180), text: String(d2) }, gates: [], tip: h2, name: g2 } : { wait: null, gates: f2.map((e3) => ({ key: e3.key, corner: i2.length > 1 ? a2(e3) : ``, label: `${g2} ${a2(e3)}`, run: () => B(`siegeGate`, { key: e3.key }) })), tip: h2, name: g2 } };
  }
  let r2 = e2?.mine?.target ?? nn.find((t3) => {
    let n3 = e2?.terrs.find((e3) => e3.id === t3);
    return !!n3?.attackers.length && n3.owner?.gid === e2?.mine?.gid;
  });
  return ka() || j.instance || !xa.guild || !r2 || e2?.phase !== `live` && e2?.phase !== `announce` || !e2 || !r2 ? null : { card: { glyph: `dia-mach`, accent: `var(--rose-500)`, title: E(`ui.gact.siegeName`), sub: `${R.territory(r2)} · ${e2.phase === `live` ? E(`ui.contest.stateLive`) : E(`ui.contest.stateSoon`)} · ${E(`ui.contest.goIn`)}`, secs: n2, go: Qu(`siege`), tip: E(`ui.siege.hud.remindTip`), lines: [{ text: Ku(`siege`) }], onDetail: () => td(`siege`) }, live: false, pip: 0, slot: 0, gates: [], eyes: [], kit: [], sally: null, remind: true };
}
function Td(e2) {
  let t2 = (e3) => e3 === j.mapId ? `here` : `away`, n2 = (e3) => Math.round(e3 * 100), r2 = Da(), i2 = !!Ta(), a2 = !!r2 && r2.map === j.mapId, o2 = Wu(z.sec), s2 = !!r2 && (i2 || a2) && t2(r2.map) === e2, c2 = r2 ? xn[r2.tier] : null;
  if (s2 && r2 && c2) {
    let e3 = T.marks.find((e4) => r2.hp > e4), t3;
    t3 = i2 && !a2 ? E(`ui.tongVan.remote`, { map: R.map(r2.map), state: r2.phase === `rally` ? E(`ui.tongVan.stateRally`) : E(`ui.tongVan.stateGo`) }) : i2 ? r2.phase === `rally` ? E(`ui.tongVan.rallySub`, { have: r2.have ?? 0, need: r2.need ?? c2.minEscort }) : r2.stop > 0 ? E(`ui.tongVan.station`, { st: r2.st, s: r2.stop }) : r2.escorts ? E(`ui.tongVan.rolling`, { st: r2.st }) : E(`ui.tongVan.stalled`, { r: T.escortR }) : r2.phase === `rally` ? E(`ui.tongVan.robRally`, { tier: R.tongVanTier(r2.tier) }) : e3 === void 0 ? E(`ui.tongVan.robDone`, { tier: R.tongVanTier(r2.tier) }) : E(`ui.tongVan.robSub`, { tier: R.tongVanTier(r2.tier), mk: n2(e3), n: T.baoPerMark });
    let s3 = i2 || r2.phase === `rally` ? I(r2.ends, z.sec) : null, l3 = i2 && a2 && r2.phase === `go` && r2.credit !== void 0 ? r2.credit : null, u3 = i2 && a2 && r2.phase === `go` && en(Ga(A), r2.map), d3 = pa.scene?.ctrl.pos, f3 = l3 !== null && !!d3 && Math.hypot(d3.x - r2.x, d3.y - r2.y) > T.creditR, p3 = u3 ? E(`ui.tongVan.highHud`) : f3 ? E(`ui.tongVan.far`) : ``, m3 = l3 !== null && !p3 ? [{ icon: `hand`, value: `${n2(l3)}%`, tip: E(`ui.tongVan.credit`, { pct: n2(l3), need: n2(T.credit) }), tone: l3 < T.credit ? `danger` : `success` }] : [];
    i2 && a2 && r2.phase === `go` && !r2.stop && r2.escorts && m3.push({ icon: `three-friends`, value: String(r2.escorts), tip: E(`ui.tongVan.escortsN`, { n: r2.escorts }) }), a2 && r2.phase === `go` && Ga(A) >= T.minLevel && m3.push({ icon: `tieu-bao`, value: `${o2.n}/${o2.max}`, tip: o2.text, tone: o2.n >= o2.max ? `muted` : void 0 });
    let h3 = () => {
      B(`tongVanList`, {}), $o({ map: r2.map, x: r2.x, y: r2.y, cart: r2.gid, labelKey: `ui.tongVan.cartLabel` });
    };
    return { card: { glyph: `an-tong-van`, accent: i2 ? `var(--jade-500)` : `var(--rose-500)`, tone: i2 ? `gold` : `navy`, title: i2 ? E(`ui.tongVan.hudTitle`, { tier: R.tongVanTier(r2.tier) }) : E(`ui.tongVan.robTitle`, { guild: Wa(r2.guild) }), sub: p3 || t3, subTone: p3 ? `danger` : void 0, stats: m3, lines: p3 ? [{ text: t3 }] : [], secs: s3, warn: !!s3 && r2.phase === `go` && s3 <= 120, progress: r2.phase === `go` && (a2 || i2) ? r2.hp : null, progressLabel: E(`ui.tongVan.hp`, { pct: n2(r2.hp) }), ticks: [...T.marks], progressIcon: `tieu-bao`, progressText: `${n2(r2.hp)}%`, progressTone: r2.hp < 0.3 ? `danger` : `success`, go: { label: E(`ui.bosses.go`), icon: `footprint`, run: h3 }, tip: E(`ui.tongVan.hudTip`) }, res: null };
  }
  let l2 = r2 && (i2 || a2) ? null : Ma(), u2 = l2 && t2(l2.map) === e2 ? l2 : null, d2 = u2 ? xn[u2.tier] : null;
  if (!u2 || !d2) return null;
  let f2 = u2.mine ? E(u2.outcome === `arrive` ? `ui.tongVan.resArrive` : u2.outcome === `late` ? `ui.tongVan.resLate` : `ui.tongVan.resBroken`) : E(`ui.tongVan.resRob`, { guild: Wa(u2.guild), state: E(u2.outcome === `arrive` ? `ui.tongVan.resRobArrive` : u2.outcome === `late` ? `ui.tongVan.resRobLate` : `ui.tongVan.resRobBroken`) }), p2;
  if (!u2.mine) p2 = E(`ui.tongVan.resBao`, { n: u2.bao ?? 0, today: o2.n, max: o2.max });
  else {
    let e3 = n2(u2.mine.part), t3 = R.tongVanTier(u2.tier);
    p2 = u2.outcome === `arrive` ? E(`ui.tongVan.resSubArrive`, { tier: t3, hp: n2(u2.hp), part: e3 }) : u2.outcome === `late` ? E(`ui.tongVan.resSubLate`, { tier: t3, share: n2(u2.share), part: e3 }) : E(`ui.tongVan.resSubBroken`, { tier: t3, part: e3 });
  }
  let m2 = u2.mine && u2.prev !== void 0 && u2.outcome === `arrive` ? E(u2.hp >= u2.prev ? `ui.tongVan.resPrevUp` : `ui.tongVan.resPrevDown`, { pct: n2(u2.prev) }) : ``, h2 = u2.mine, g2 = !!h2?.mail && !!os.mail.list.find((e3) => e3.id === h2.mail)?.claimed, _2 = [];
  h2?.chest && (h2.contrib && _2.push({ icon: `hand`, value: `+${h2.contrib}`, tip: E(`ui.tongVan.contrib`, { n: h2.contrib }), tone: `accent` }), h2.guildExp && _2.push({ icon: `pagoda`, value: `+${La(h2.guildExp)}`, tip: E(`ui.tongVan.guildExp`, { n: D(h2.guildExp) }) }), h2.lots && _2.push({ icon: `dau-bao`, value: String(h2.lots), tip: E(`ui.tongVan.lots`, { n: h2.lots }), tone: `accent` })), u2.bao && _2.push({ icon: `tieu-bao`, value: `+${u2.bao}`, tip: E(`ui.tongVan.resBaoTag`, { n: u2.bao }) });
  let v2 = h2 && !h2.chest && h2.why ? E(`ui.tongVan.resNo.${h2.why}`, { need: n2(T.credit) }) : ``, y2 = [];
  return h2?.chest && h2.mail ? y2.push({ claim: true, ready: !g2, label: E(g2 ? `ui.tongVan.resClaimed` : `ui.tongVan.resClaim`), run: () => {
    h2.mail && (es(), B(`mailClaim`, { id: h2.mail }));
  } }) : h2?.chest && y2.push({ label: E(`ui.tongVan.resMail`), icon: `envelope`, variant: `primary`, run: () => N(`mail`, true) }), h2?.lots && y2.push({ label: E(`ui.tongVan.resLots`), icon: `dau-bao`, variant: `soft`, run: () => M(`dauBao`) }), { card: { glyph: `an-tong-van`, accent: u2.mine ? u2.outcome === `arrive` ? `var(--jade-500)` : `var(--rose-500)` : `var(--gold-500)`, tone: u2.mine ? `gold` : `navy`, title: f2, sub: m2 || v2 || void 0, subTone: m2 ? u2.hp >= (u2.prev ?? 0) ? `success` : `danger` : v2 ? `danger` : void 0, stats: _2.slice(0, 3), lines: [{ text: p2 }, ..._2.slice(3).map((e3) => ({ text: e3.tip }))], close: { label: E(`ui.tongVan.resClose`), run: () => {
    Oa.result = null;
  } }, go: Gn.tongVan.offers.length ? { label: E(`ui.tongVan.shop`), icon: `an-tong-van`, run: () => {
    P.tongVanView = `shop`, M(`tongVan`);
  } } : void 0 }, res: { chest: h2?.chest ?? null, foot: y2 } };
}
function Ed() {
  let e2 = Ao.wedding && Ao.wedding.ends > z.sec ? Ao.wedding : null;
  if (!e2) return null;
  let t2 = e2.a === A.name || e2.b === A.name;
  return { card: { glyph: `hearts`, accent: `#e9416f`, title: `${E(`ui.story.wedding`)} · ${E(`ui.wedding.tier.${e2.tier}`)}`, sub: `${e2.a} ♥ ${e2.b}`, subTone: `love`, secs: I(e2.ends, z.sec), progress: e2.guests ? Math.min(1, e2.blessed / e2.guests) : 0, progressIcon: `hearts`, progressText: `${e2.blessed}/${e2.guests}`, progressLabel: E(`ui.wedding.blessedN`, { n: e2.blessed, g: e2.guests }), act: t2 ? void 0 : { label: E(`ui.wedding.bless`), icon: `hearts`, run: () => B(`weddingBless`, {}) } } };
}
function Dd(e2) {
  let t2 = Fa.msg;
  if (!t2 || Xa()) return null;
  let n2 = z.now >= t2.startsAt, r2 = t2.outAt ? Math.max(0, Math.ceil((t2.outAt - z.now) / 1e3)) : 0;
  return { card: { glyph: `crossed-swords`, tone: `navy`, accent: t2.outAt ? `var(--rose-500)` : `var(--gold-500)`, title: E(`ui.spar.title`), sub: n2 ? t2.outAt ? E(`ui.spar.out`, { n: r2 }) : E(`ui.spar.rule`) : E(`ui.spar.ready`), subTone: n2 ? `danger` : void 0, secs: n2 ? I(t2.endsAt, z.sec) : null, warn: !!t2.outAt || n2 && t2.endsAt - z.now < 3e4, act: { label: e2.armed ? E(`ui.spar.quitAsk`) : E(`ui.spar.quit`), icon: `flag-objective`, run: () => e2.tap(() => B(`sparQuit`, {})) }, tip: E(`ui.spar.tip`) } };
}
function Od(e2) {
  let t2 = Xa(), n2 = Uo.msg, r2 = z.sec;
  if (t2) {
    let t3 = Fa.msg, i2 = !!t3, a2 = n2?.me?.state ?? `queue`, o2 = i2 && t3 ? z.now < t3.startsAt ? t3.startsAt : t3.endsAt : n2?.stageEnds, s2 = t3?.outAt ? Math.max(0, Math.ceil((t3.outAt - z.now) / 1e3)) : 0, c2 = i2 && t3?.outAt ? E(`ui.spar.out`, { n: s2 }) : i2 && t3 && z.now < t3.startsAt ? E(`ui.thiDau.card.prep`, { foe: t3.foe }) : i2 && t3 ? E(`ui.thiDau.card.vs`, { foe: t3.foe }) : n2?.me ? a2 === `fight` || a2 === `ready` ? E(`ui.thiDau.card.vs`, { foe: n2.me.foe ?? `—` }) : E(a2 === `out` ? `ui.thiDau.card.out` : a2 === `wait` ? `ui.thiDau.card.wait` : `ui.thiDau.card.queue`) : E(`ui.thiDau.card.enter`);
    return { card: { glyph: `crossed-swords`, tone: `navy`, accent: `var(--gold-500)`, title: E(`ui.thiDau.title`), sub: c2, subTone: i2 || a2 === `fight` || a2 === `ready` ? `danger` : void 0, secs: o2 ? I(o2, r2) : null, warn: !!t3?.outAt || !!o2 && I(o2, r2) <= 30, go: { label: E(`ui.thiDau.title`), icon: `crossed-swords`, run: () => N(`thiDau`, true) }, tip: `${E(`ui.thiDau.stage.${n2?.stage ?? `qual`}`)} — ${E(`ui.thiDau.rule1`)}`, stats: n2?.me ? [{ icon: `podium-winner`, value: String(n2.me.rank), tip: L(E(`ui.thiDau.capRank`)), tone: `gold` }, { icon: `stars-stack`, value: String(n2.me.pts), tip: L(E(`ui.thiDau.capPts`)) }, { icon: `crossed-swords`, value: `${n2.me.win}–${n2.me.lose}`, tip: L(E(`ui.thiDau.capWl`)) }] : [], act: { label: i2 ? e2.armed ? E(`ui.spar.quitAsk`) : E(`ui.spar.quit`) : E(`ui.thiDau.card.leave`), icon: i2 ? `flag-objective` : `exit-door`, run: () => {
      i2 ? e2.tap(() => B(`sparQuit`, {})) : ed();
    } } }, fighting: i2 };
  }
  return !(!j.instance && Ga(A) >= Mi && n2?.unlocked && (n2.phase === `live` || n2.phase === `announce`) && n2.stage !== `honor` && !Uo.result && (n2.room || n2.phase === `announce` || n2.stage === `qual`)) || !n2 ? null : { card: { glyph: `crossed-swords`, accent: `var(--gold-500)`, title: E(`ui.thiDau.title`), secs: I(n2.phase === `live` ? n2.stageEnds ?? n2.endsAt : n2.startsAt, r2), sub: n2.room ? E(`ui.thiDau.card.back`) : n2.phase === `live` ? E(`ui.thiDau.card.remind`) : E(`ui.thiDau.card.soon`), go: { label: E(`ui.thiDau.title`), icon: `crossed-swords`, run: () => N(`thiDau`, true) }, tip: E(`ui.thiDau.rule3`, { n: 3 }) }, fighting: false };
}
var kd = { hac: `prop/gvHac`, thuongLu: `prop/gvThuongLu`, loc: `prop/gvLoc`, yeu: `prop/gvYeu` };
function Ad(e2) {
  if (!ho()) return null;
  let t2 = Vo(), n2 = !t2 || t2.name === A.name, r2 = z.sec, i2 = t2?.g.plots ?? [], a2 = i2.filter((e3) => e3 && r2 >= e3.ripe).length, o2 = i2.filter((e3) => e3 && Pe(Oo(e3), r2)).length, s2 = t2 ? i2.map((e3, n3) => !e3 && ds(t2, n3) ? n3 : -1).filter((e3) => e3 >= 0) : [], c2 = i2.reduce((e3, t3) => t3 && r2 < t3.ripe && (!e3 || t3.ripe < e3) ? t3.ripe : e3, 0), l2 = i2.filter((e3) => e3 && r2 >= e3.ripe + 18e5 && !e3.stolen && !e3.tien).length, u2 = i2.findIndex((e3) => e3 && r2 < e3.ripe), d2 = Ne((n2 ? A.gv?.lv : void 0) ?? t2?.g.lv ?? { linhDien: 1, danPhong: 1, ngocTuyen: 1, tinhThat: 1, hoVien: 1 }), f2 = t2?.guests ? E(`ui.gv.card.guests`, { n: t2.guests, max: 8 }) : ``, p2 = de(A.gv?.day, he(r2)), m2 = Math.max(0, 10 - p2.care), h2 = Math.max(0, 10 - p2.steal), g2 = !!t2 && !n2 && $a(t2, r2), _2 = n2 ? lo(r2) : 0, v2 = n2 && A.gv ? me(A.gv.lv.ngocTuyen, p2.fb ?? 0) - (p2.fish ?? 0) : 0, y2 = n2 && t2 ? oe(Ut(t2.aid, he(r2), qe(r2)), r2, p2.ev ?? 0) : [], b2 = t2 && !n2 ? ot(p2, t2.aid) : `done`, ee2 = t2 && !n2 ? Ae(p2, t2.aid) : `done`, x2 = !!ee2, te2 = !t2 || n2 ? E(`ui.gv.card.title`, { tier: R.gvTier(Ve(d2)) }) : E(g2 ? `ui.gv.card.revenge` : `ui.gv.card.guest`, { name: t2.name }), ne2 = t2 && n2 && !a2 && c2 && c2 - r2 < 36e5 ? I(c2, r2) : null, re2 = t2 ? n2 ? a2 || o2 ? `` : s2.length ? E(`ui.gv.card.empty`, { n: s2.length }) : c2 ? ne2 === null ? E(`ui.gv.card.next`, { time: O(c2) }) : E(`ui.gv.card.nextSoon`) : `` : g2 ? E(l2 ? `ui.gv.card.revengeSub` : `ui.gv.card.revengeNone`) : t2.guest?.tour ? E(`ui.gv.card.tourSub`) : t2.home ? E(`ui.gv.card.ownerHome`) : !m2 && !h2 ? E(`ui.gv.card.noTurns`) : `` : E(e2.waitLong ? `ui.gv.card.waitLong` : `ui.gv.card.wait`), ie2 = y2.length ? E(`ui.gv.evName.${y2[0].k}`) : ``, ae2 = n2 ? a2 ? { claim: true, ready: a2 > 0, icon: `herbs-bundle`, label: E(`ui.gv.card.harvest`, { n: a2 }), run: () => B(`gvHarvest`, { plot: -1 }) } : s2.length ? { label: E(`ui.gv.card.sow`, { n: s2.length }), icon: `herbs-bundle`, variant: `soft`, busy: e2.p.on, data: `sowAll`, run: () => {
    let t3 = so(s2);
    e2.p.run(() => B(`gvPlant`, { list: t3 }), { until: () => t3.every((e3) => !!Vo()?.g.plots[e3.plot]) });
  } } : _2 ? { label: E(`ui.gv.card.order`, { n: _2 }), icon: `duoc-hoi`, variant: `soft`, data: `cardOrder`, run: () => oo(`duocHoi`) } : v2 > 0 ? { label: E(`ui.gv.card.fish`, { n: v2 }), icon: `linh-ngu`, variant: `soft`, data: `cardFish`, run: () => pa.scene?.gardenFish() } : u2 >= 0 ? { label: E(sa(`thucLinhPhu`) ? `ui.gv.card.thucFree` : `ui.gv.card.thuc`), icon: `thuc-linh-phu`, variant: `soft`, data: `cardThuc`, run: () => {
    is.sel = u2, is.selD = 99;
  } } : null : null, se2 = !n2 && t2 ? { like: { label: E(`ui.gv.card.like`), icon: `heart-plus`, variant: `soft`, busy: e2.lp.on, disabled: !!b2, tip: E(b2 ? `ui.gv.card.like.${b2}` : `ui.gv.card.like`), data: `like`, run: () => {
    let t3 = p2.lk ?? 0;
    e2.lp.run(() => B(`gvLike`, {}), { until: () => (de(A.gv?.day, he(z.sec)).lk ?? 0) > t3 });
  } }, book: { label: E(`ui.gv.card.book`), icon: `scroll-quill`, variant: `soft`, busy: e2.bp.on, disabled: x2, tip: ee2 === `cap` ? E(`ui.gv.card.bookCap`, { n: 10 }) : E(x2 ? `ui.gv.card.bookDone` : `ui.gv.card.book`), data: `book`, run: () => {
  } }, snap: { label: E(`ui.gv.card.snap`), icon: `mountains`, variant: `soft`, tip: E(`ui.gv.card.snap`), run: () => pa.scene?.snapshotGarden() }, booked: x2, owner: t2.name, aid: t2.aid } : null;
  return { card: { glyph: `gia-vien`, accent: g2 ? `var(--rose-500)` : `var(--jade-500)`, title: te2, sub: re2 || void 0, secs: ne2, tip: E(n2 ? `ui.gv.card.tip` : `ui.gv.card.guestTip`), stats: t2 && !n2 && !t2.guest?.tour ? [{ icon: `heart-plus`, value: `${m2}/10`, tip: L(E(`ui.gv.bh.careCap`)), tone: m2 ? `success` : `muted` }, { icon: `hand`, value: `${h2}/10`, tip: L(E(`ui.gv.bh.stealCap`)), tone: h2 ? g2 ? `danger` : void 0 : `muted` }] : t2 && n2 ? [...a2 ? [{ icon: `herbs-bundle`, value: String(a2), tip: E(`ui.gv.card.ripe`, { n: a2 }), tone: `success` }] : [], ...o2 ? [{ icon: `sparkles`, value: String(o2), tip: E(`ui.gv.card.ev`, { d: o2 }), tone: `danger` }] : [], ...t2.guests ? [{ icon: `three-friends`, value: `${t2.guests}/8`, tip: f2.replace(/^\s*·\s*/, ``) }] : []] : [], go: e2.waitLong ? { label: E(`ui.kit.retry`), icon: `cycle`, run: () => {
    B(`gvOpen`, {}), e2.retry();
  } } : { label: E(`ui.win.giaVien`), icon: `gia-vien`, run: () => oo(n2 ? `dongPhu` : `banHuu`) }, act: { label: E(`ui.gv.card.leave`), run: ed } }, mine: n2, btn: ae2, guest: se2, ev: ie2 ? { art: kd[y2[0].k], tip: E(`ui.gv.card.visitorTip`, { who: ie2 }) } : null };
}
var jd = () => Po(), Md = () => k.narrow ? 20 : 22, Nd = (e2, t2 = 0) => t2 >= ir(e2);
function Pd(e2, t2, n2) {
  let r2 = Ja(e2, t2, A.sect, A.root?.song?.el, n2);
  return k.touch ? r2.replace(/\s*[(（][^()（）]*\b[A-Z]\b[^()（）]*[)）]/g, ``) : r2;
}
var Fd = { equip: `knapsack`, skill: `spell-book`, realm: `lightning-helix` }, Id = (e2, t2) => {
  if (lr(e2, t2)) return `footprint`;
  let n2 = e2.objectives.find((e3, n3) => !Nd(e3, t2[n3]));
  return n2?.kind === `killBoss` && n2.songEl && !A.root?.song ? `song-can` : Fd[n2?.kind ?? ``] ?? `footprint`;
}, Ld = (e2) => e2 && us(e2.map) !== null ? e2 : null;
function Rd() {
  if (jd()) return [];
  let e2 = A.sect;
  return Object.keys(A.quests?.active ?? {}).map((e3) => ({ id: e3, q: yr[e3] })).filter((e3) => !!e3.q).sort((e3, t2) => (e3.q.type === `main` ? -1 : 0) - (t2.q.type === `main` ? -1 : 0)).map(({ id: t2, q: n2 }) => {
    let r2 = A.quests?.active[t2] ?? [], i2 = n2.type === `main`, a2 = Id(n2, r2);
    return { id: t2, main: i2, ready: lr(n2, r2), title: R.quest(t2), chapter: i2 ? R.questChapter(t2) : void 0, turnIn: E(`ui.qtrack.turnIn`, { name: qa(n2.turnIn, e2) }), objs: n2.objectives.map((e3, n3) => {
      let i3 = r2[n3] ?? 0;
      return { text: Pd(e3, i3, t2), done: Nd(e3, i3), n: i3, need: ir(e3) };
    }), icon: a2, tp: a2 === `footprint` ? Ld(Fo(t2)) : null, go: () => Xo(t2) };
  });
}
function zd(e2) {
  if (jd() || e2 || !A.quests) return;
  let t2 = Bn.filter((e3) => !Yn(e3) && tr(e3, { quests: A.quests, realm: A.realm ?? 0, layer: A.layer ?? 1, tuVi: 0 }) === `available`).sort((e3, t3) => (e3.type === `main` ? -1 : 0) - (t3.type === `main` ? -1 : 0))[0];
  if (!t2) return;
  let n2 = Zo({ kind: `talk`, npc: t2.giver });
  return { id: t2.id, main: t2.type === `main`, title: R.quest(t2.id), accept: E(`ui.qtrack.accept`, { name: qa(t2.giver, A.sect) }), to: n2, tp: Ld(n2) };
}
function Bd(e2) {
  let t2 = e2.minLevel - Ga(A);
  if (t2 > 1) return E(`ui.qtrack.lockedLayers`, { n: t2, level: R.level(e2.minLevel), quest: R.quest(e2.id) });
  let n2 = Ze(e2.minLevel).realm === Ze(Ga(A)).realm;
  return E(n2 ? `ui.qtrack.lockedTuVi` : `ui.qtrack.locked`, { level: R.level(e2.minLevel), quest: R.quest(e2.id) });
}
function Vd() {
  let e2 = jd() ? void 0 : Mo();
  return e2 ? Bd(e2) : ``;
}
var Hd = (e2) => ({ label: E(`ui.contest.win`), icon: `pagoda`, run: () => M(e2) });
function Ud() {
  let e2 = [], t2 = Ga(A);
  if (xa.guild && !j.instance) for (let n3 of [...[`tienMinh`, `thanTuong`].map((e3) => ({ tab: e3, glyph: e3 === `tienMinh` ? `tien-minh` : `than-tuong`, name: Ss(e3), m: to.msg[e3], map: rn[e3].map })), { tab: `daoHoa`, glyph: `dao-hoa`, name: Ss(`daoHoa`), m: to.daoHoa, map: Xt }]) {
    let r3 = n3.m;
    if (!r3 || r3.phase !== `live` && r3.phase !== `announce` || j.mapId === n3.map || `closed` in r3 && r3.closed?.includes(Qt(n3.tab, t2))) continue;
    let i3 = r3.phase === `live`, a3 = Ku(n3.tab), o3 = n3.tab;
    e2.push({ key: `ev-${n3.tab}`, glyph: n3.glyph, accent: `var(--gold-500)`, title: n3.name, sub: E(i3 ? `ui.contest.stateLive` : `ui.contest.stateSoon`), subTone: i3 ? `success` : void 0, secs: I(i3 ? r3.endsAt : r3.startsAt, z.sec), progress: null, go: Hd(n3.tab), tip: i3 ? void 0 : E(`ui.contest.tipSoon`), ...a3 && o3 !== `daoHoa` ? { lines: [{ text: a3 }], onDetail: () => td(o3) } : {} });
  }
  let n2 = !j.instance && to.auction?.can ? to.auction.lots.filter((e3) => e3.can) : [];
  if (n2.length) {
    let t3 = n2.filter((e3) => e3.mine).length, r3 = I(Math.min(...n2.map((e3) => e3.endsAt)), z.sec);
    e2.push({ key: `dauBao`, glyph: `dau-bao`, accent: `var(--rose-500)`, title: Ss(`dauBao`), secs: r3, warn: r3 <= 60, secsTip: E(`ui.actCard.lotEnds`), progress: null, stats: [{ icon: `locked-chest`, value: String(n2.length), tip: E(`ui.actCard.lots`) }, ...t3 ? [{ icon: `hand`, value: String(t3), tip: E(`ui.actCard.lotsMine`), tone: `gold` }] : []], go: Hd(`dauBao`) });
  }
  let r2 = !j.instance && t2 >= Kt.minLevel ? qt(z.sec) : null;
  if (r2 && r2.phase !== `idle`) {
    let t3 = Vu(`fieldLeader`, z.sec), { left: n3 } = t3, i3 = I(r2.phase === `live` ? r2.endsAt : r2.startsAt, z.sec), a3 = r2.phase === `announce`;
    e2.push({ key: `fieldLeader`, glyph: `an-thu-linh`, accent: `var(--gold-500)`, title: E(`ui.bosses.fieldLeader`), secs: i3, warn: !a3 && i3 <= 60, progress: null, sub: E(a3 ? `ui.fieldLeader.soon` : n3 ? `ui.fieldLeader.where` : `ui.fieldLeader.capped`), subTone: !a3 && !n3 ? `muted` : void 0, stats: a3 ? [] : [{ icon: `locked-chest`, value: `${n3}/${t3.max}`, tip: Hu(t3), tone: n3 ? void 0 : `muted` }], go: { label: E(`ui.win.bosses`), icon: `an-thu-linh`, run: () => {
      !n3 && Gn.fieldLeader.offers.length && (P.bossesTab = `shop`), N(`bosses`, true);
    } }, tip: gs() });
  }
  let i2 = !j.instance && Nt[j.mapId] && Pr(Nt[j.mapId]) ? localTideView(vo.msg, z.sec, j.mapId, localTideLines.line) : null;
  if (i2) {
    let t3 = Rr.find((e3) => e3.pts > i2.pts)?.pts, n3 = I(i2.endsAt, z.sec), r3 = i2.tran ? { text: E(`ui.tide.tranLine`, { x: Math.round(i2.tran.x), y: Math.round(i2.tran.y), secs: i2.tran.left }).replace(/(\d) (?=\p{L})/gu, `$1 `), at: { map: j.mapId, x: i2.tran.x, y: i2.tran.y, label: E(`ui.tide.variant.tran`) } } : null;
    const leader = i2.leader;
    const bossText = leader ? `${R.monster(leader.kind)} · ${Math.round(leader.pct * 100)}% · ${Aa(leader.left)}` : ``;
    const bossAt = leader && Number.isFinite(leader.x) && Number.isFinite(leader.y)
      ? { map: j.mapId, x: leader.x, y: leader.y, label: R.monster(leader.kind) } : null;
    const goAt = r3?.at ?? bossAt;
    e2.push({
      key: `tide`, glyph: `wolf-howl`, tone: `navy`, accent: `var(--gold-500)`,
      title: `${E(`ui.tide.title`)} · ${E(`ui.tide.variant.${i2.variant ?? Wr(i2.startsAt)}`)}`,
      secs: n3, warn: n3 <= 60,
      sub: r3 ? r3.text : bossText || (t3 === void 0 ? E(`ui.tide.allDone`) : E(`ui.tide.next`, { n: D(t3) })),
      subTone: r3 || bossText ? `gold` : t3 === void 0 ? `success` : void 0,
      stats: [
        { icon: `stars-stack`, value: D(i2.pts), tip: L(E(`ui.contest.capMyPts`)) },
        ...i2.rank ? [{ icon: `podium-winner`, value: String(i2.rank), tip: E(`ui.rank.yourRank`) }] : [],
        ...i2.tran ? [{ icon: `flag-objective`, value: `${Math.round(i2.tran.prog * 100)}%`, tip: E(`ui.tide.variant.tran`) }]
          : i2.tranDone > 0 ? [{ icon: `flag-objective`, value: D(i2.tranDone), tip: E(`ui.actCard.tran`) }] : [],
      ],
      progress: t3 === void 0 ? 1 : i2.pts / t3, progressIcon: `locked-chest`, progressEnd: true,
      progressDone: t3 === void 0, progressText: t3 === void 0 ? void 0 : D(t3),
      lines: [
        ...(r3 || bossText) && t3 !== void 0 ? [{ text: E(`ui.tide.next`, { n: D(t3) }) }] : [],
        ...bossText ? [{ text: bossText }] : [],
        { text: E(`ui.activity.tideLive`, { time: Aa(n3) }) },
        ...i2.top?.length ? [{ text: E(`ui.tide.top`, { list: i2.top.map((e3, t4) => `${t4 + 1}. ${e3.name} ${D(e3.pts)}`).join(` · `) }) }] : [],
      ],
      go: goAt ? { label: E(`ui.bosses.go`), icon: `footprint`, run: () => $o(goAt) }
        : { label: E(`ui.activity.tab.cal`), icon: `wolf-howl`, run: () => {
          P.activityTab = `cal`, N(`activity`, true);
        } },
    });
  }
  A.trial?.lk ? e2.push(Kd(A.trial.lk, A.trial.ends)) : A.trial && e2.push({ key: `trial`, glyph: `lightning-helix`, accent: `var(--purple-600)`, title: E(`ui.trial.title`), sub: E(`ui.trial.sub`), subTone: `danger`, secs: I(A.trial.ends, z.sec), warn: true, progress: null, tip: E(`ui.trial.tip`) });
  let a2 = A.treasure;
  if (!jd() && a2?.map) {
    let t3 = { map: a2.map, x: a2.x, y: a2.y, clue: a2.clue ?? 0, cc: !!a2.cc }, n3 = 10 - Ei(A, Math.floor(z.sec / 6e4) * 6e4);
    e2.push({ key: `dig`, glyph: `treasure-map`, accent: `var(--gold-400)`, title: E(`ui.dig.title`), secs: null, progress: null, sub: E(`ui.dig.where`, { map: R.map(t3.map), x: Math.round(t3.x), y: Math.round(t3.y) }), subTone: t3.cc ? `danger` : void 0, stats: [...t3.cc ? [] : [{ icon: `spade`, value: `${n3}/10`, tip: E(`ui.actCard.digLeft`) }], ...t3.clue ? [{ icon: `footprint`, value: String(t3.clue), tip: L(E(`ui.dig.clue`, { n: t3.clue })) }] : []], lines: t3.cc ? [{ text: E(`ui.dig.cc`), tone: `danger` }] : [], go: { label: E(`ui.bosses.go`), icon: `footprint`, run: () => $o({ map: t3.map, x: t3.x, y: t3.y, label: E(`ui.dig.title`) }) }, discard: { label: E(`ui.dig.drop`), consequence: E(`ui.dig.dropConsequence`, { item: R.item(t3.cc ? `tangBaoDoCC` : `tangBaoDo`) }), run: () => {
      let e3 = A.treasure;
      e3?.map === t3.map && e3.x === t3.x && e3.y === t3.y && (e3.clue ?? 0) === t3.clue && !!e3.cc === t3.cc && B(`treasureDrop`, {});
    } }, foot: j.mapId === t3.map && !j.instance ? { icon: `spade`, label: E(`ui.dig.dig`), run: () => B(`treasureDig`, {}) } : void 0 });
  }
  let o2 = Xd();
  return o2 && e2.push(o2), e2;
}
function Wd() {
  ts(`race`) && !jd() && B(`raceMine`, {});
}
var Gd = 0;
function Kd(e2, t2) {
  let n2 = Cr(e2.k), r2 = Dr(A.lk?.tl), i2 = n2.dmg * xr(e2.guards) * (1 - r2), a2 = I(t2, z.sec), o2 = n2.bolts.map((e3) => E(`ui.lk.bolt.${e3}`)).join(` · `), s2 = fa.trialHp >= 0 ? fa.trialHp : 1, c2 = (A.hp ?? 0) <= (A.stats?.maxHp ?? 0) * i2, l2 = z.sec - Gd < 3e3, u2 = `${D(Math.round(r2 * 1e4) / 100)}%`;
  return { key: `lk`, glyph: `loi-kiep`, accent: `var(--rose-500)`, title: E(e2.lx ? `ui.lk.card.luyen` : `ui.lk.card.title`, { n: e2.k + 1 }), sub: c2 ? E(`ui.lk.card.low`, { pct: Math.round(i2 * 100) }) : E(`ui.lk.card.sub`, { bolt: o2 }), subTone: c2 ? `danger` : void 0, secs: a2, warn: a2 < 15, stats: [{ icon: `three-friends`, value: String(e2.guards), tip: E(`ui.lk.card.guards`) }, { icon: `lk-xich`, value: u2, tip: E(`ui.lk.res`) }], progress: s2, progressIcon: `lk-tam-ma`, progressText: `${Math.round(s2 * 100)}%`, progressLabel: E(`ui.lk.card.hp`), progressTone: s2 < 0.3 ? `success` : void 0, act: { label: E(l2 ? `ui.lk.card.quit` : `ui.vault.leave`), icon: `exit-door`, run: () => {
    z.sec - Gd < 3e3 ? (Gd = 0, B(`lkQuit`, {})) : Gd = z.sec;
  } }, lines: [{ text: E(`ui.lk.kiepOf`, { n: e2.k + 1, max: 81 }) }, { text: E(`ui.lk.stage`, { lv: n2.level, pct: Math.round(i2 * 100), secs: Ur / 1e3 }) }, { text: `${E(`ui.lk.card.guards`)}${ia()}${e2.guards} · ${E(`ui.lk.res`)} ${u2}` }], tip: E(`ui.lk.card.tip`) };
}
function qd() {
  if (jd() || j.instance || Ga(A) < 15) return null;
  let e2 = Or(A, he(z.sec)), t2 = e2?.step ?? 0;
  if (t2 >= 10) return null;
  let n2 = e2?.task;
  if (n2 && e2) {
    let t3 = ir(n2), r2 = Zo(n2);
    return { key: `th`, glyph: `scroll-unfurled`, accent: te(e2.q).color, title: E(`ui.th.stepTitle`, { n: e2.step + 1, max: 10, q: E(`ui.th.q.${e2.q}`) }), sub: Pd(n2, e2.prog), secs: null, progress: t3 > 1 ? e2.prog / t3 : null, go: r2 ? { label: E(`ui.bosses.go`), icon: `footprint`, run: () => $o(r2) } : void 0, tip: E(`ui.th.tip`) };
  }
  return { key: `th`, glyph: `scroll-unfurled`, accent: `var(--gold-500)`, title: E(`ui.th.title`), secs: null, progress: null, stats: [{ icon: `scroll-unfurled`, value: `${t2}/10`, tip: E(`ui.actCard.thSteps`) }], lines: [{ text: E(`ui.th.offer`, { n: 10 - t2 }) }], tip: E(`ui.th.tip`), foot: { icon: `scroll-unfurled`, label: E(`ui.th.take`), run: () => B(`thStart`, {}) } };
}
function Jd() {
  if (jd() || j.instance) return null;
  let e2 = jo();
  return e2 ? { key: `soon`, soon: e2, quiet: true, glyph: e2.icon, accent: `var(--sky-600)`, title: E(`ui.soon.title`, { name: e2.name }), sub: E(`ui.soon.at`, { level: R.level(e2.level) }), secs: null, lines: e2.why ? [{ text: e2.why }] : [], go: { label: E(`ui.soon.go`), icon: `lightning-helix`, run: () => F(`canhGioi`) } } : null;
}
function Yd() {
  let e2 = A.lichLuyen;
  if (jd() || j.instance || !e2) return null;
  let t2 = { kind: `kill`, monster: e2.m, count: e2.need }, n2 = Zo(t2);
  return { key: `ll`, glyph: `crossed-swords`, accent: `var(--jade-500)`, title: E(`ui.ll.title`), sub: Pd(t2, e2.n), secs: null, progress: e2.n / e2.need, go: n2 ? { label: E(`ui.bosses.go`), icon: `footprint`, run: () => $o(n2) } : void 0, tip: E(`ui.ll.tip`) };
}
function Xd() {
  if (jd() || j.instance || !ts(`race`)) return null;
  let e2 = z.sec, t2 = go(yo(e2), e2).flatMap(([, e3]) => e3), n2 = Jr(t2, V.mine, e2), r2 = n2 ? bn[n2] : void 0;
  if (!r2 || Qa(r2, e2) !== `live` || V.trackHide === Ie(e2)) return null;
  let i2 = V.mine[r2.id], a2 = ni(r2, e2).to - e2, o2 = yt(e2);
  if (!(o2 >= 1 && o2 <= 14) && !(a2 <= 864e5 && (i2?.pos || Kr(i2)))) return null;
  let s2 = t2.filter((t3) => t3.count && t3.count === r2.count && Qa(t3, e2) === `live`), c2 = [];
  i2?.pos && c2.push({ icon: `podium-winner`, value: E(`ui.race.myPos`, { pos: D(i2.pos) }), tip: E(`ui.rank.yourRank`), tone: `gold` }), i2 && i2.v > 0 && c2.push({ icon: Za(r2), value: uo(r2, i2.v), tip: E(`ui.race.what`, { what: wo(r2) }) });
  let l2 = Ie(e2), u2 = a2 <= 72e5;
  return !u2 && a2 <= 864e5 && c2.push({ icon: `hourglass`, value: H(a2), tip: E(`ui.race.closesIn`, { left: H(a2) }), tone: `danger` }), { key: `race`, glyph: Za(r2), accent: `var(--gold-500)`, title: `${R.event(r2.id)}${s2.length > 1 ? ` ×${s2.length}` : ``}`, sub: Wo(r2, { me: i2 ?? null }, e2).sub, subTone: i2?.nx ? `success` : void 0, secs: u2 ? Math.ceil(a2 / 1e3) : null, warn: u2, stats: c2, progress: i2?.nx ? i2.v / (i2.v + i2.nx[1]) : null, lines: s2.length > 1 ? [{ text: E(`ui.race.sameCount`, { list: s2.filter((e3) => e3.id !== r2.id).map((e3) => R.event(e3.id)).join(` · `) }) }] : void 0, go: { label: E(`ui.race.open`), icon: `podium-winner`, run: () => {
    P.raceSel = r2.id, P.raceTab = `race`, P.raceFrom = `tracker`, N(`race`, true);
  } }, ...u2 ? {} : { close: { label: E(`ui.race.hideToday`), run: () => {
    po(l2), Ji(`race_action`, { board_type: r2.id, action: `hide`, source: `tracker` });
  } } }, tip: E(`ui.race.what`, { what: wo(r2) }) };
}
function Zd() {
  xa.guild && (B(`contestInfo`, { id: `tienMinh` }), B(`contestInfo`, { id: `thanTuong` }), B(`daoHoaInfo`, {}), B(`siegeInfo`, {}), B(`auctionList`, {}));
}
var Qd = (e2, t2) => [...e2].sort((e3, n2) => Number(t2(n2)) - Number(t2(e3)) || n2.points - e3.points)[0], $d = (e2, t2) => e2.filter((e3) => t2 < e3.end).sort((e3, t3) => e3.at - t3.at)[0], ef = () => A, tf = () => {
  B(`bossList`, {}), B(`warInfo`, {}), B(`vaultInfo`, {}), B(`tideInfo`, {}), B(`contestInfo`, { id: `tienMinh` }), B(`contestInfo`, { id: `thanTuong` }), B(`daoHoaInfo`, {}), B(`hoangLangInfo`, {}), B(`siegeInfo`, {}), B(`thiDauInfo`, {}), B(`tongVanList`, {});
}, nf = (e2) => A.welfare?.act?.day === he(e2) ? A.welfare.act : void 0, rf = (e2) => ui(ef(), e2), af = () => We.filter((e2) => !e2.gate || _o() && w(ef()) >= Je), of = () => {
  P.windows.activity = false, P.windows.events = false;
}, sf = () => {
  P.activityTab = `cal`, N(`activity`, true), P.windows.events = false;
}, cf = (e2, t2) => {
  ko(e2), t2();
}, lf = (e2) => cf(e2, of), uf = (e2, t2, n2) => {
  P.npc = { id: e2, kind: t2 }, n2();
}, df = (e2, t2) => uf(e2, t2, of), ff = () => {
  let e2 = w(ef()), t2 = Si(e2), n2 = t2.filter((e3) => !No(e3.id)), r2 = (n2.length ? n2 : t2).sort((e3, t3) => (Ci(t3)?.[1] ?? 0) - (Ci(e3)?.[1] ?? 0))[0], i2 = r2 ? Ir(r2).sort((e3, t3) => t3.level - e3.level) : [], a2 = i2.find((t3) => t3.level <= e2) ?? i2.at(-1), o2 = a2 && r2.spawns.find((e3) => e3.monster === a2.id);
  r2 && o2 && ($o({ map: r2.id, x: o2.x + o2.w / 2, y: o2.y + o2.h / 2, label: R.map(r2.id), fight: true }), of());
}, pf = () => (vo.msg ?? Mr(z.sec)).phase === `live` ? ff() : sf();
function mf(e2) {
  let t2 = (t3) => cf(t3, e2), n2 = (t3, n3) => uf(t3, n3, e2);
  return { daily: () => N(`quests`, true), vault: () => n2(`biCanhSu`, `vault`), worldBoss: () => N(`bosses`, true), war: () => t2(`chienSu`), boss: () => N(`bosses`, true), craft: () => t2(`danSu`), enhance: () => t2(`luuThietThu`), market: () => N(`market`, true), sign: () => N(`welfare`, true), guildSign: () => N(`guild`, true), arena: () => N(`arena`, true), tower: () => n2(`tranThapSu`, `tower`), hoangLang: () => t2(`thuLangLao`), giaVien: () => {
    e2(), B(`gvHome`, {});
  }, tide: pf, tidePts: pf, kill: ff, arenaWin: () => N(`arena`, true), warKill: () => t2(`chienSu`), refine: () => t2(`luuThietThu`), craftGear: () => t2(`luuThietThu`), treasure: () => N(`inventory`, true), gboss: () => N(`guild`, true), thuongHoi: () => {
    let t3 = qd();
    (t3?.go ?? t3?.foot)?.run(), e2();
  }, tienMinh: () => M(`tienMinh`), thanTuong: () => M(`thanTuong`), daoHoa: () => M(`daoHoa`), siege: () => M(`siege`), boiLinh: () => {
    Ao.view = `nurture`, N(`companion`, true);
  }, onKiem: () => {
    P.swordTab = `nur`, N(`sword`, true);
  }, boiLuan: () => {
    P.mlTab = `nur`, N(`menhLuan`, true);
  }, cosStar: () => N(`avatar`, true), hongMong: () => {
    no(`socket`, `fuse`), t2(`luuThietThu`);
  }, lkTuy: () => F(`loiKiep`), ttTuy: () => F(`tinhTu`), tuTam: () => {
    let t3 = (A.inventory ?? []).find((e3) => e3.id === ki);
    t3 ? (Mu(t3.uid), N(`inventory`, true)) : N(`mail`, true), e2();
  }, thuDraw: () => {
    V.kdTab = `thu`, N(`kyDuyen`, true);
  }, kdDraw: () => {
    V.kdTab = `xam`, N(`kyDuyen`, true);
  } };
}
var hf = mf(of), gf = Rt(`${Math.floor(T.openFrom / 60)}:${T.openFrom % 60}`, T.openTo - T.openFrom, 0);
function _f(e2) {
  let t2 = zu(), n2 = qt(e2), r2 = Ha.msg ?? rr(e2), i2 = vo.msg ?? Mr(e2), a2 = Bo.msg ?? Fi(e2), o2 = Uo.msg ?? ji(e2), s2 = co(w(ef())), c2 = Vu(`fieldLeader`, e2);
  return [{ key: `wb`, glyph: `crowned-skull`, title: `${E(`ui.lfgGoal.worldBoss`)}${t2 ? ` · ${R.monster(t2.id)}` : ``}`, live: t2 ? !!t2.alive : un(e2).phase === `live`, sub: Xu(`wb`, e2), go: () => N(`bosses`, true), goLabel: E(`ui.win.bosses`) }, { key: `tranMon`, glyph: `crowned-skull`, title: R.monster(Lt), live: ro(e2).phase === `live`, sub: as(e2), tip: E(`ui.tranMon.rules`), go: Co() ? void 0 : cs, goLabel: E(`ui.tranMon.gate`) }, ...w(ef()) < Kt.minLevel ? [] : [{ key: `fieldLeader`, glyph: `an-thu-linh`, title: E(`ui.bosses.fieldLeader`), live: n2.phase === `live`, sub: n2.phase === `live` ? `${E(`ui.activity.flLive`, { time: O(n2.endsAt) })}${c2.left ? `` : ` · ${E(`ui.activity.flCapped`)}`}` : E(`ui.activity.flNext`, { time: O(n2.startsAt), left: H(n2.startsAt - e2) }), go: () => N(`bosses`, true), goLabel: E(`ui.win.bosses`) }], { key: `war`, glyph: `yin-yang`, title: E(`ui.lfgGoal.war`), live: r2.phase === `live`, sub: Xu(`war`, e2), go: () => lf(`chienSu`), goLabel: E(`ui.activity.go`) }, ...ya.xinfo.go && w(ef()) >= 9 ? [(() => {
    let t3 = Bi(e2), n3 = !!ya.xinfo.signed && t3.phase !== `idle`;
    return { key: `xwar`, glyph: `crossed-swords`, title: E(`ui.xwar.title`), tag: E(`ui.xwar.tag`), live: t3.phase !== `idle`, sub: t3.phase === `live` ? E(`ui.xwar.live`, { time: O(t3.endsAt) }) : n3 ? E(`ui.xwar.signed`, { time: O(t3.startsAt) }) : t3.phase === `announce` ? E(`ui.xwar.soon`, { time: O(t3.startsAt) }) : E(`ui.xwar.next`, { day: Sf(t3.startsAt), time: O(t3.startsAt), left: H(t3.startsAt - e2) }), tip: E(`ui.xwar.rule`, { days: Pi.map((e3) => E(`ui.weekday.${we(e3)}`)).join(` · `), at: Ce(Pi[0]), min: Pi[0].durationMs / 6e4 }), go: () => {
      P.windows.activity = false, B(`crossGo`, {});
    }, goLabel: t3.phase === `live` ? E(`ui.war.signupNow`) : n3 ? E(`ui.war.signedBtn`, { time: H(t3.startsAt - e2) }) : E(`ui.war.signup`) };
  })()] : [], { key: `hoangLang`, glyph: `an-hoang-lang`, title: E(`ui.hoangLang.title`), live: a2.phase === `live`, sub: a2.phase === `live` ? E(`ui.hoangLang.live`, { time: O(a2.endsAt) }) : a2.phase === `announce` ? E(`ui.hoangLang.soon`, { time: O(a2.startsAt) }) : E(`ui.hoangLang.next`, { time: O(a2.startsAt), left: H(a2.startsAt - e2) }), go: () => lf(`thuLangLao`), goLabel: E(`ui.activity.go`) }, ...w(ef()) < 9 ? [] : [{ key: `tide`, glyph: `wolf-howl`, title: E(`ui.tide.title`), live: i2.phase === `live`, sub: Xu(`tide`, e2), tip: E(`ui.activity.tideRule`, { h: Vr.periodMs / 36e5, m: Vr.durationMs / 6e4 }), go: ff, goLabel: E(`ui.activity.toField`) }], ...[[`tienMinh`, `tien-minh`, Ss(`tienMinh`)], [`thanTuong`, `than-tuong`, Ss(`thanTuong`)], [`daoHoa`, `dao-hoa`, Ss(`daoHoa`)]].map(([t3, n3, r3]) => {
    let i3 = t3 === `daoHoa` ? to.daoHoa ?? Wt(e2) : to.msg[t3] ?? fn(e2, rn[t3].slots);
    return { key: t3, glyph: n3, title: r3, live: i3.phase === `live` || i3.phase === `announce`, sub: i3.phase === `live` ? E(`ui.contest.liveEnds`, { time: O(i3.endsAt) }) : i3.phase === `announce` ? E(`ui.contest.soonOpens`, { time: O(i3.startsAt) }) : E(`ui.contest.nextGuild`, { time: O(i3.startsAt), left: H(i3.startsAt - e2) }), go: () => {
      P.windows.activity = false, M(t3);
    }, goLabel: E(`ui.activity.go`) };
  }), (() => {
    let t3 = Pa.msg ?? hn(e2), n3 = t3.phase === `live` || t3.phase === `announce`;
    return { key: `siege`, glyph: `dia-mach`, title: E(`ui.gact.siegeName`), live: n3, sub: t3.phase === `live` ? E(`ui.contest.liveEnds`, { time: O(t3.endsAt) }) : t3.phase === `announce` ? E(`ui.contest.soonOpens`, { time: O(t3.startsAt) }) : E(`ui.contest.nextGuild`, { time: O(t3.startsAt), left: H(t3.startsAt - e2) }), go: () => {
      P.windows.activity = false, M(`siege`);
    }, goLabel: E(`ui.activity.go`) };
  })(), ...w(ef()) < T.minLevel ? [] : (() => {
    let t3 = Oa.listAt ? Oa.list.runs : [], n3 = xa.guild?.id, r3 = Re(e2, gf), i3 = { key: `tongVan`, glyph: `an-tong-van`, title: E(`ui.tongVan.title`), live: !!n3 && !Oa.list.done && Gt(e2), sub: r3.phase === `live` ? E(`ui.contest.liveEnds`, { time: O(r3.endsAt) }) : E(`ui.contest.nextAt`, { time: O(r3.startsAt), left: H(r3.startsAt - e2) }), tip: n3 ? E(`ui.tongVan.calIdle`, { state: Oa.list.done ? E(`ui.tongVan.calDone`) : E(`ui.tongVan.calNot`) }) : E(`ui.tongVan.calNoGuild`), go: () => {
      P.windows.activity = false, M(`tongVan`);
    }, goLabel: E(`ui.activity.go`) }, a3 = (e3) => mr(e3, ef()) && !en(w(ef()), e3), o3 = [...t3].sort((e3, t4) => Number(t4.gid === n3) - Number(e3.gid === n3) || Number(a3(t4.map)) - Number(a3(e3.map)) || t4.tier - e3.tier);
    return [i3, ...o3.slice(0, 3).map((e3) => ({ key: `tongVan-${e3.gid}`, glyph: `an-tong-van`, title: E(`ui.tongVan.calRun`, { guild: e3.guild, tier: R.tongVanTier(e3.tier) }), live: !No(e3.map), sub: (e3.phase === `rally` ? E(`ui.tongVan.runRally`, { map: R.map(e3.map) }) : E(`ui.tongVan.runRow`, { map: R.map(e3.map), pct: Math.round(e3.hp * 100), st: e3.st })) + (No(e3.map) ? ` · ${E(`ui.map.needLevel`, { level: No(e3.map) })}` : ``), ...No(e3.map) ? {} : { go: () => {
      P.windows.activity = false, $o({ map: e3.map, x: e3.x, y: e3.y, cart: e3.gid, labelKey: `ui.tongVan.cartLabel` });
    }, goLabel: E(`ui.chat.goThere`) } })), ...o3.length > 3 ? [{ key: `tongVan-more`, glyph: `an-tong-van`, title: E(`ui.tongVan.calMore`, { n: o3.length - 3 }), sub: ``, live: true, go: () => {
      P.windows.activity = false, M(`tongVan`);
    }, goLabel: E(`ui.activity.go`) }] : []];
  })(), { key: `thiDau`, glyph: `crossed-swords`, title: E(`ui.thiDau.title`), live: o2.phase === `live`, sub: o2.phase === `live` ? E(`ui.contest.liveEnds`, { time: O(o2.endsAt) }) : o2.phase === `announce` ? E(`ui.contest.soonOpens`, { time: O(o2.startsAt) }) : E(`ui.thiDau.next`, { time: O(o2.startsAt), left: H(o2.startsAt - e2) }), go: () => N(`thiDau`, true), goLabel: E(`ui.activity.go`) }, { key: `arena`, glyph: `sword-clash`, title: E(`ui.win.arena`), live: false, sub: Xu(`arena`, e2), go: () => N(`arena`, true), goLabel: E(`ui.activity.go`), ...ya.xinfo.go ? { tag: E(`ui.xwar.tag`) } : {} }, { key: `vault`, glyph: `locked-chest`, title: `${E(`ui.lfgGoal.vault`)}${ao.list[0] ? ` · ${R.vault(ao.list[0].id)}` : ``}`, live: false, sub: ao.list.length ? E(`ui.activity.vaultLine`, { n: s2 }) : E(`ui.loading.loading`), go: () => df(`biCanhSu`, `vault`), goLabel: E(`ui.activity.go`) }, { key: `hunt`, glyph: `scroll-quill`, title: E(`ui.activity.hunt`), live: false, sub: E(`ui.activity.huntNote`), go: () => N(`quests`, true), goLabel: E(`ui.win.quests`) }, ...dn.filter((t3) => {
    if (t3.kind !== `boost`) return false;
    let n3 = ni(t3, e2);
    return n3.live || n3.from > e2 && n3.from - e2 < 12096e5;
  }).map((t3) => {
    let n3 = ni(t3, e2);
    return { key: t3.id, glyph: `war-drum`, title: R.event(t3.id), live: n3.live, sub: `${R.eventDesc(t3.id)} ${n3.live ? E(`ui.activity.endsIn`, { left: H(n3.to - e2) }) : E(`ui.activity.startsIn`, { left: H(n3.from - e2) })}` };
  })];
}
var vf = 864e5, yf = [[`hoangLang`, Li], [`war`, Wn], [`xwar`, Pi], [`tienMinh`, rn.tienMinh.slots], [`thanTuong`, rn.thanTuong.slots], [`daoHoa`, sn], [`siege`, cn], [`thiDau`, Ni], [`tranMon`, [Le]], [`tongVan`, [gf]]], bf = [[`wb`, pn], [`fieldLeader`, an], [`tide`, [Vr]]], xf = new Set([...yf, ...bf].map(([e2]) => e2)), Sf = (e2) => E(`ui.weekday.${new Date(e2 + Ee()).getUTCDay()}`), Cf = (e2) => Ie(e2), wf = (e2, t2, n2) => e2.flatMap(([e3, r2]) => n2(e3) ? r2.flatMap((n3) => Oe(n3, t2, t2 + vf).map((t3) => ({ key: e3, at: t3, end: t3 + n3.durationMs, ann: n3.announceMs }))) : []).sort((e3, t3) => e3.at - t3.at), Tf = (e2, t2, n2) => t2 ? n2 >= e2.end ? `past` : n2 >= e2.at ? `live` : e2.at - n2 <= e2.ann ? `soon` : `next` : `day`, Ef = (e2, t2, n2, r2) => n2 === `live` ? t2.sub : n2 === `past` ? E(`ui.cal.past`) : n2 === `soon` ? E(`ui.contest.soonOpens`, { time: O(e2.at) }) : n2 === `next` ? E(`ui.cal.in`, { left: H(e2.at - r2) }) : ``;
function Df(e2, t2, n2) {
  let r2 = new Map(e2.map((e3) => [e3.key, e3])), i2 = (e3) => r2.has(e3), a2 = Cf(n2) + t2 * vf, o2 = t2 === 0, s2 = wf(yf, a2, i2), c2 = (e3) => {
    let t3 = Tf(e3, o2, n2);
    return e3.key === `tranMon` && t3 === `live` && !r2.get(e3.key)?.live ? `past` : t3;
  };
  return { by: r2, day0: a2, isToday: o2, line: s2, phase: c2, past: s2.filter((e3) => c2(e3) === `past`), ahead: s2.filter((e3) => c2(e3) !== `past`), repeat: bf.filter(([e3]) => i2(e3)).map(([e3]) => ({ key: e3, slots: wf(bf.filter(([t3]) => t3 === e3), a2, i2) })), allDay: e2.filter((e3) => !xf.has(e3.key) && !e3.key.startsWith(`tongVan-`)), carts: e2.filter((e3) => e3.key.startsWith(`tongVan-`)) };
}
var Of = { wb: `worldBoss`, fieldLeader: `fieldLeader`, war: `war`, xwar: `war`, hoangLang: `hoangLang`, tide: `tide`, tienMinh: `contest`, thanTuong: `contest`, daoHoa: `daoHoa`, siege: `siege`, tongVan: `tongVan`, thiDau: `thiDau`, arena: `arena`, vault: `vault`, hunt: `daily` }, kf = (e2, t2) => {
  let n2 = e2.split(`-`)[0], r2 = Of[n2];
  return r2 ? Zu(r2, t2 ? 2 : 3, rn[n2] ? n2 : void 0) : null;
}, Af = (e2) => {
  let t2 = (e2 === `wb` ? Zi(`art/win-worldBoss`) ? `art/win-worldBoss` : `map/${Yu()}` : ba[e2]) ?? (e2.startsWith(`tongVan`) ? `map/huyetTrach` : dn.find((t3) => t3.id === e2)?.art ?? `art/win-activity`);
  return Zi(t2) ? t2 : `art/win-activity`;
}, jf = { worldBoss: `wb`, war: `war`, hoangLang: `hoangLang`, tide: `tide` }, Mf = (e2, t2) => jf[t2] ? e2.find((e3) => e3.key === jf[t2]) : void 0;
function Nf(e2, t2) {
  let n2 = nf(t2), r2 = af(), i2 = (e3) => (n2?.n[e3.key] ?? 0) >= e3.need, a2 = (e3, t3) => Number(i2(e3)) - Number(i2(t3));
  return { timed: r2.filter((e3) => jf[e3.key]).sort((t3, n3) => a2(t3, n3) || Number(!!Mf(e2, n3.key)?.live) - Number(!!Mf(e2, t3.key)?.live)), allDay: r2.filter((e3) => !jf[e3.key]).sort(a2), best: Qd(r2.filter((t3) => !i2(t3) && hf[t3.key] && (!jf[t3.key] || Mf(e2, t3.key)?.live)), (e3) => !!jf[e3.key])?.key };
}
var Pf = (e2) => dn.filter((t2) => t2.kind === `rank` && !et(t2) && ni(t2, e2).live).length, Ff = (e2) => e2.count === `festSpend` && (!Ai().enabled || w(ef()) < Ai().minLevel), If = (e2) => dn.filter((t2) => {
  if (t2.kind === `rank` || Ff(t2)) return false;
  let n2 = ni(t2, e2);
  return n2.live || n2.from > e2 && n2.from - e2 < 12096e5 || e2 > n2.to && e2 - n2.to < 864e5 && !!t2.tiers;
}).sort((t2, n2) => Number(ni(n2, e2).live) - Number(ni(t2, e2).live)), Lf = (e2, t2) => t2.some((t3) => t3.ev === e2.id), Rf = (e2, t2, n2, r2 = 1) => {
  let i2 = In(A.inventory ?? []);
  return jn(i2, e2, t2) && ei(i2, n2, Math.random, true, r2, hr(A, fi(V.wallet.topupVnd).bagSlots));
}, zf = (e2) => It.find((t2) => t2.pass === e2.id), Bf = (e2, t2) => E(e2.count === `points` || e2.count === `evChest` ? `ui.activity.pointsN` : e2.count === `spend` || e2.count === `festSpend` ? `ui.topup.ngoc` : `ui.activity.needCount`, { n: D(t2) });
function Vf(e2, t2 = Date.now()) {
  if (!e2) return E(`ui.why.evClosed`);
  let n2 = e2.event ? bn[e2.event] : void 0;
  if (!n2) return ``;
  let r2 = ni(n2, t2);
  return r2.live ? `` : Number.isFinite(r2.from) && r2.from > t2 ? E(`ui.cos.shopReopen`, { event: R.event(n2.id), left: H(r2.from - t2) }) : E(`ui.why.evClosed`);
}
var Hf = () => F(`canhGioi`), Uf = () => N(`character`, true), Wf = () => ls(Io.focus), Gf = (e2) => {
  let t2 = bn[e2]?.kind;
  return t2 === `topup` || t2 === `spend`;
}, Kf = { 1: 0, 2: 1, 3: 3, 4: 4, 5: 5 }, qf = [`all`, `own`, `locked`], Jf = (e2) => Qi(e2, A.sect), Yf = (e2) => e2 && Zi(`bg/${e2}`) ? Yi(`bg/${e2}`) : Jf(e2), Xf = [...ht.map((e2) => ({ at: e2.at, mods: e2.mods, title: `` })), ...jt.map(([e2, t2]) => ({ at: t2, mods: {}, title: e2 }))].sort((e2, t2) => e2.at - t2.at), Zf = (e2) => Xf.find((t2) => t2.at > e2), Qf = (e2) => {
  let t2 = Zf(e2);
  return t2 ? t2.title ? E(`ui.cos.nextTitle`, { at: t2.at, title: R.title(t2.title) }) : E(`ui.cos.next`, { at: t2.at, mods: vs(t2.mods).join(` · `) }) : E(`ui.cos.maxed`);
}, $f = (e2) => {
  let t2 = ae.find((t3) => t3.at > e2);
  return t2 ? E(`ui.cos.festNext`, { n: e2, at: t2.at, mods: vs(t2.mods).join(` · `) }) : E(`ui.cos.festMaxed`, { n: e2 });
}, ep = { free: `check-mark`, realm: `yin-yang`, title: `trophy`, shop: `tien-ngoc`, event: `present` }, tp = (e2) => e2.unlock.by === `shop` ? xt[Se(e2.id)] : void 0;
function np(e2) {
  let t2 = e2.unlock;
  return t2.by === `free` ? E(`ui.avatar.free`) : t2.by === `realm` ? E(`ui.avatar.byRealm`, { realm: R.realm(t2.at) }) : t2.by === `title` ? E(`ui.avatar.byTitle`, { title: R.title(t2.id) }) : t2.by === `shop` ? E(`ui.avatar.byShop`) : E(`ui.avatar.byEvent`);
}
function rp(e2, t2, n2) {
  if (!e2) return t2 === `` ? [E(`ui.avatar.inUse`), `soft`, true] : [E(`ui.avatar.use`), `success`, false];
  if (t2 === e2.id) return [E(`ui.avatar.inUse`), `soft`, true];
  if (n2.owned(e2.id)) return [E(`ui.avatar.use`), `success`, false];
  if (e2.unlock.by === `event`) return n2.bag(`hoaTuongHop`) ? [E(`ui.avatar.useBox`), `primary`, false] : [E(`ui.avatar.locked`), `soft`, true];
  if (e2.unlock.by === `shop`) {
    if (n2.bag(Se(e2.id))) return [E(`ui.avatar.useScroll`), `primary`, false];
    let t3 = Vf(tp(e2));
    return [E(`ui.avatar.buy`), `primary`, !!t3, t3];
  }
  return [E(`ui.avatar.locked`), `soft`, true];
}
function ip(e2, t2) {
  let n2 = e2?.unlock;
  return !n2 || t2.owned(e2.id) ? `` : n2.by === `realm` ? E(`ui.avatar.now`, { now: R.realm(A.realm ?? 0) }) : n2.by === `title` ? _t[n2.id] ? R.titleDesc(n2.id) : `` : n2.by === `event` ? E(`ui.avatar.eventHint`) : ``;
}
var ap = (e2, t2) => e2 && { icon: t2.owned(e2.id) ? `check-mark` : ep[e2.unlock.by], text: np(e2), ok: t2.owned(e2.id), price: t2.owned(e2.id) ? void 0 : tp(e2)?.price, have: V.wallet.ngoc }, op = (e2, t2) => !e2 || t2.owned(e2.id) ? void 0 : e2.unlock.by === `realm` ? Hf : e2.unlock.by === `title` ? Uf : e2.unlock.by === `event` && !t2.bag(`hoaTuongHop`) ? Wf : void 0, sp = (e2, t2, n2) => t2[1] === `primary` && e2?.unlock.by === `shop` && !n2.bag(Se(e2.id)) ? `tien-ngoc` : void 0;
function cp(e2, t2, n2, r2, i2) {
  if (!e2) {
    r2(() => B(`avatar`, { id: `` }), () => n2() === ``);
    return;
  }
  let a2 = e2.id;
  if (t2.owned(a2)) {
    r2(() => B(`avatar`, { id: a2 }), () => n2() === a2);
    return;
  }
  let o2 = t2.bag(e2.unlock.by === `event` ? ke : Se(a2));
  if (o2) {
    r2(() => B(`useItem`, { uid: o2.uid }), () => t2.owned(a2));
    return;
  }
  e2.unlock.by === `shop` && i2();
}
var lp = (e2) => e2 ? k.short ? 80 : k.narrow ? 84 : 112 : k.short ? 116 : k.narrow ? 112 : 150, up = /* @__PURE__ */ new Set([`rank`, `first`, `acc`, `pass`, `event`, `title`]), dp = (e2, t2) => re.filter((n2) => n2.slot === e2 && (!t2 || Yr(t2, n2)) && Xr(n2, ua(), !!t2 && Zr(t2, n2.id)) && (_o() || n2.src.by !== `seal` || n2.src.at !== `giaVien`)).sort(pp), fp = new Map(re.map((e2, t2) => [e2.id, t2])), pp = (e2, t2) => t2.tier - e2.tier || je(t2.src) - je(e2.src) || fp.get(t2.id) - fp.get(e2.id), mp = (e2) => e2.src.by === `shop` || e2.src.by === `phieu` ? xt[Ke(e2.id)] : void 0, hp = (e2) => e2.src.by === `phieu` ? `phieu` : `ngoc`, gp = (e2) => hp(e2) === `phieu` ? V.wallet.phieu ?? 0 : V.wallet.ngoc;
function _p(e2) {
  if (e2.src.by !== `seal`) return;
  let t2 = Gn[e2.src.at], n2 = t2.offers.findIndex((t3) => t3.id === Ke(e2.id));
  return n2 < 0 ? void 0 : { ex: t2.id, i: n2, token: t2.token, cost: e2.src.cost, have: fr(t2, (e3) => sa(e3)) };
}
var vp = (e2) => {
  let t2 = _p(e2);
  return !!t2 && t2.have >= t2.cost;
}, yp = (e2) => bn[e2] ? R.event(e2) : e2;
function bp(e2) {
  let t2 = e2.src;
  switch (t2.by) {
    case `free`:
      return E(`ui.avatar.free`);
    case `realm`:
      return E(`ui.avatar.byRealm`, { realm: R.realm(t2.at) });
    case `title`:
      return E(`ui.avatar.byTitle`, { title: R.title(t2.id) });
    case `shop`:
      return E(`ui.cos.src.shop`);
    case `seal`: {
      let n2 = _p(e2);
      return E(`ui.cos.src.seal`, { where: E(`ui.cos.where.${t2.at}`), cost: D(t2.cost), token: Gn[t2.at].herbs ? E(`ui.exchange.herbs`) : R.item(Gn[t2.at].token), have: D(n2?.have ?? 0) });
    }
    case `guild`:
      return E(`ui.cos.src.guild`, { cost: D(t2.cost), lv: t2.lv });
    case `event`:
      return E(`ui.cos.src.event`, { event: yp(t2.ev), cost: D(t2.cost) });
    case `pass`:
      return E(t2.dx ? `ui.cos.src.passDx` : t2.premium ? `ui.cos.src.passPremium` : `ui.cos.src.pass`, { event: yp(t2.ev) });
    case `rank`:
      return t2.top === 1 ? E(`ui.cos.src.rank1`, { event: yp(t2.ev) }) : E(`ui.cos.src.rankTop`, { event: yp(t2.ev), n: t2.top });
    case `first`:
      return E(`ui.cos.src.first`, { goal: R.first(t2.id) });
    case `vip`:
      return E(`ui.cos.src.vip`, { n: t2.at });
    case `acc`:
      return ln(t2.ev) ? E(`ui.profession.milestone`, { n: t2.need }) : E(`ui.cos.src.acc`, { event: yp(t2.ev), amount: D(li(t2.need)) });
    case `boss`:
      return E(`ui.cos.src.boss`, { boss: R.monster(t2.boss) });
    case `gacha`:
      return E(`ui.cos.src.gacha`, { banner: nt[t2.banner] ? R.kyDuyen(t2.banner) : t2.banner });
    case `phieu`:
      return E(`ui.cos.src.phieu`);
    case `fest`:
      return E(St(e2) ? `ui.cos.src.festPaid` : `ui.cos.src.fest`, { month: `${Number(e2.fest.slice(5, 7))}/${e2.fest.slice(0, 4)}` });
  }
}
var xp = { free: `check-mark`, realm: `yin-yang`, title: `trophy`, shop: `tien-ngoc`, seal: `wax-seal`, guild: `pagoda`, event: `present`, pass: `scroll-unfurled`, rank: `podium-winner`, first: `laurels`, vip: `vip-crown`, acc: `present`, boss: `crowned-skull`, gacha: `ky-duyen-thiem`, phieu: `kim-phieu`, fest: `present` };
function Sp(e2, t2) {
  if (!e2 || t2.owned(e2.id)) return ``;
  if (e2.src.by === `acc` && ln(e2.src.ev)) return R.cosDesc(e2.id);
  let n2 = e2.src.by, r2 = be(e2);
  return r2 ? E(`ui.cos.hint.legend.${r2}`) : wp(e2) ? E(`ui.cos.hint.fest`) : n2 === `phieu` ? E(`ui.cos.hint.phieu`) : n2 === `vip` ? E(`ui.cos.hint.vip`) : n2 === `boss` ? E(`ui.cos.hint.boss`) : n2 === `gacha` ? E(`ui.cos.hint.gacha`) : n2 === `acc` ? E(`ui.cos.hint.acc`) : n2 === `rank` || n2 === `first` ? E(`ui.cos.hint.rank`) : e2.src.by === `seal` ? E(Gn[e2.src.at].herbs ? `ui.cos.hint.herbs` : `ui.cos.hint.seal`) : n2 === `event` ? E(Cp(e2) ? `ui.cos.hint.eventFest` : `ui.cos.hint.event`) : n2 === `guild` ? E(`ui.cos.hint.guild`) : n2 === `pass` ? E(`ui.cos.hint.pass`) : n2 === `realm` ? E(`ui.avatar.now`, { now: R.realm(A.realm ?? 0) }) : ``;
}
var Cp = (e2) => {
  let t2 = Ai();
  return t2.enabled && t2.events.some((t3) => t3.offers.some((t4) => t4.id === e2.id));
}, wp = (e2) => e2.src.by === `fest` || e2.src.by === `rank` && et({ id: e2.src.ev });
function Tp(e2, t2, n2) {
  if (!e2) return t2 ? [E(`ui.cos.useDefault`), `success`, false] : [E(`ui.avatar.inUse`), `soft`, true];
  if (t2 === e2.id) return [E(`ui.cos.takeOff`), `soft`, false];
  if (n2.owned(e2.id)) return [E(`ui.cos.use`), `success`, false];
  if (n2.bag(e2.id)) return [E(`ui.cos.useToken`), `primary`, false];
  if (e2.src.by === `shop` || e2.src.by === `phieu`) {
    let t3 = Vf(mp(e2));
    return [E(`ui.avatar.buy`), `primary`, !!t3, t3];
  }
  return vp(e2) ? [E(`ui.cos.exchange`), `primary`, false] : wp(e2) ? [E(`ui.cos.openFest`), `primary`, false] : e2.src.by === `rank` || e2.src.by === `first` || e2.src.by === `seal` && e2.src.at === `race` ? [E(`ui.cos.openRace`), `primary`, false] : e2.src.by === `vip` ? [E(`ui.cos.openVip`, { n: e2.src.at }), `primary`, false] : e2.src.by === `acc` && ln(e2.src.ev) ? [E(`ui.cos.openRace`), `primary`, false] : e2.src.by === `acc` ? [Gf(e2.src.ev) ? E(`ui.cos.openAcc`) : E(`ui.codex.openWin`, { name: E(`ui.win.events`) }), `primary`, false] : e2.src.by === `boss` ? [E(`ui.cos.findMarket`), `primary`, false] : e2.src.by === `gacha` ? [E(`ui.cos.openKd`), `primary`, false] : be(e2) ? [E(`ui.cos.openKdHon`), `primary`, false] : [E(`ui.avatar.locked`), `soft`, true];
}
var Ep = (e2, t2, n2) => t2[1] === `primary` && (e2?.src.by === `shop` || e2?.src.by === `phieu`) && !n2.bag(e2.id) ? e2.src.by === `phieu` ? `kim-phieu` : `tien-ngoc` : void 0;
function Dp(e2, t2) {
  if (!e2 || t2.owned(e2.id) || t2.bag(e2.id)) return;
  let n2 = e2.src;
  if (n2.by === `realm`) return Hf;
  if (n2.by === `title`) return Uf;
  if (n2.by === `event` || n2.by === `pass`) return () => ls(n2.ev);
  if (n2.by === `guild`) return () => {
    P.guildTab = `shop`, N(`guild`, true);
  };
  if (n2.by === `seal` && !vp(e2) && !be(e2) && n2.at !== `race`) return Wl(n2.at, () => {
    k.touch && (P.windows.avatar = false);
  });
}
var Op = (e2, t2) => e2 && { icon: t2.owned(e2.id) ? `check-mark` : xp[e2.src.by], text: bp(e2), ok: t2.owned(e2.id), price: t2.owned(e2.id) ? void 0 : mp(e2)?.price, have: gp(e2), cur: hp(e2) };
function kp(e2, t2, n2, r2, i2, a2, o2, s2) {
  if (!e2) {
    i2(() => B(`cos`, { slot: t2, id: `` }), () => s2() === ``);
    return;
  }
  let c2 = e2.id;
  if (r2.owned(c2)) {
    let e3 = n2 === c2 ? `` : c2;
    i2(() => B(`cos`, { slot: t2, id: e3 }), () => s2() === e3);
    return;
  }
  let l2 = r2.bag(c2);
  if (l2) {
    i2(() => B(`useItem`, { uid: l2.uid }), () => r2.owned(c2));
    return;
  }
  if (e2.src.by === `shop` || e2.src.by === `phieu`) a2();
  else if (vp(e2)) {
    let t3 = _p(e2);
    o2(t3.ex, t3.i, c2);
  } else wp(e2) ? (Io.focus = qo(e2.id), Wf()) : e2.src.by === `rank` || e2.src.by === `first` || e2.src.by === `seal` && e2.src.at === `race` ? N(`race`) : e2.src.by === `vip` ? (V.vipView = e2.src.at, N(`topup`, true)) : e2.src.by === `acc` ? ln(e2.src.ev) ? N(`race`, true) : Gf(e2.src.ev) ? (V.topupTab = `acc`, N(`topup`, true)) : ls(e2.src.ev) : e2.src.by === `gacha` ? N(`kyDuyen`) : be(e2) ? (V.kdTab = `hon`, N(`kyDuyen`)) : e2.src.by === `boss` && xo(C[Ke(e2.id)] ? R.item(Ke(e2.id)) : R.cos(e2.id), () => N(`market`));
}
function Ap(e2) {
  return e2.tier === 5 ? { kind: `excl`, text: E(`ui.avatar.tier.5`) } : be(e2) ? { kind: `legend`, text: E(`ui.cos.legend`) } : e2.src.by === `vip` ? { kind: `vip`, text: String(e2.src.at), full: E(`ui.vip.lv`, { n: e2.src.at }) } : e2.src.by === `boss` ? { kind: `legend`, text: E(`ui.cos.limited`) } : e2.fest ? { kind: `legend`, text: E(`ui.festSet.tag`) } : e2.src.by === `gacha` ? { kind: `legend`, text: E(`ui.cos.gachaTag`) } : e2.src.by === `phieu` ? { kind: `excl`, text: E(`ui.cos.phieuTag`) } : void 0;
}
var jp = (e2) => k.short || k.narrow ? 150 : k.dev === `tablet` ? 300 : e2 === `bg` ? 220 : 240, Mp = () => k.short ? 84 : k.narrow ? 86 : 124, Np = (e2) => e2 > 0 ? jc(e2) : Y(Math.abs(e2));
function Pp(e2, t2, n2 = false) {
  let r2 = ee[t2]?.dmgType === `phys`, i2 = [{ key: `maxHp`, label: U(`maxHp`), value: e2.maxHp }, { key: `maxMp`, label: U(`maxMp`), value: e2.maxMp }, { key: r2 ? `patk` : `matk`, label: U(r2 ? `patk` : `matk`), value: r2 ? e2.patk : e2.matk, tone: `warn` }, { key: r2 ? `matk` : `patk`, label: U(r2 ? `matk` : `patk`), value: r2 ? e2.matk : e2.patk, tone: `faint` }, { key: `def`, label: U(`def`), value: e2.def }, { key: `res`, label: U(`res`), value: e2.res }, { key: `crit`, label: U(`crit`), value: Y(e2.crit) }, { key: `critDmg`, label: U(`critDmg`), value: Y(e2.critDmg) }, { key: `dodge`, label: U(`dodge`), value: Y(e2.dodge) }, { key: `aspdPct`, label: U(`aspdPct`), value: `×${D(Math.round(e2.aspd * 100) / 100)}` }, { key: `speedPct`, label: U(`speedPct`), value: D(Math.round(e2.speed * 10) / 10) }], a2 = [[`lifesteal`, e2.lifesteal, Y(e2.lifesteal)], [`dmgPct`, e2.dmgPct, jc(e2.dmgPct)], [`cdr`, e2.cdr, Y(e2.cdr)], [`dmgTakenPct`, e2.dmgTakenPct, Np(e2.dmgTakenPct)], [`reflect`, e2.reflect, Y(e2.reflect)], [`healPct`, e2.healPct, jc(e2.healPct)], [`hpRegen`, e2.hpRegen, D(Math.round(e2.hpRegen))], [`mpRegen`, e2.mpRegen, D(Math.round(e2.mpRegen))], ...zp.map((t3) => [t3, e2[t3] ?? 0, Y(e2[t3] ?? 0)]), [`pvpDmgPct`, e2.pvpDmgPct, jc(e2.pvpDmgPct)], [`pvpTakenPct`, e2.pvpTakenPct, Np(e2.pvpTakenPct)]];
  for (let [e3, t3, r3] of a2) (n2 || t3) && i2.push({ key: e3, label: xs(e3, t3), value: r3, tone: t3 ? void 0 : `faint` });
  return i2;
}
function Fp(e2, t2, n2 = false) {
  return Pp(e2, t2, n2).map((e3) => ({ ...e3, title: Ip(e3.key) }));
}
var Ip = (e2) => E(`ui.statTip.${On[e2]}`, { cap: Y(e2 === `crit` ? l : e2 === `reflect` ? b : e2 === `dodge` ? y : e2 === `lifesteal` ? u : v), base: Y(_), sec: Y(h), pvp: Y(Ki), calm: D(Fe.calmMs / 1e3), hp: Y(Fe.hp), safe: Y(Fe.safe), med: Y(Fe.med), mp: Y(Fe.mp) }) + (e2 === `healOut` || e2 === `healPct` ? ` ${Rp()}` : ``) + (e2 in d ? ` ${E(`ui.statTip.capLine`, { cap: Y(d[e2]), gem: Y(d[e2] * pr) })}` : ``), Lp = (e2) => [U(e2), Ip(e2)], Rp = () => E(`ui.statTip.pkHeal`, { engage: D(Wi / 1e3), heal: Y(Gi), cd: D(Ui / 1e3), share: Y(Hi), from: D(Vi / 1e3) }), zp = [`hit`, `pen`, `critRes`, `critDmgRes`, `elemAtk`, `elemRes`, `effHit`, `effRes`, `dotPct`, `healOut`], Bp = { patk: `broadsword`, matk: `concentration-orb`, crit: `eye-target`, critDmg: `bleeding-wound`, aspdPct: `lightning-helix`, dmgPct: `enrage`, lifesteal: `fangs`, maxHp: `khi-huyet`, def: `shield-reflect`, res: `bell-shield`, dodge: `feather`, maxHpPct: `khi-huyet`, defPct: `shield-reflect`, resPct: `bell-shield`, patkPct: `broadsword`, matkPct: `concentration-orb`, maxMpPct: `water-drop`, maxMp: `water-drop`, speedPct: `run`, cdr: `hourglass`, dmgTakenPct: `layered-armor`, reflect: `shield-bounces`, healPct: `healing`, hpRegen: `sinh-khi`, mpRegen: `meditation`, pvpDmgPct: `crossed-swords`, pvpTakenPct: `shield`, hit: `stat-hit`, pen: `stat-pen`, critRes: `stat-critRes`, critDmgRes: `stat-critDmgRes`, elemAtk: `stat-elemAtk`, elemRes: `stat-elemRes`, effHit: `stat-effHit`, effRes: `stat-effRes`, dotPct: `stat-dot`, healOut: `stat-healOut` }, Vp = (e2) => Bp[e2] ?? Bp[e2.replace(/Pct$/, ``)], Hp = { canCot: `shield`, lucDao: `crossed-swords`, thanPhap: `sprint`, linhThuc: `yin-yang` }, Up = { congPhap: `cong-phap`, kinhMach: `kinh-mach`, luyenThe: `luyen-the`, nguyenThan: `nguyen-than` };
function Wp() {
  let e2 = Yo(A.tuLuyen);
  return Object.keys(Up).map((t2) => ({ k: t2, open: Lo(t2), sub: Lo(t2) ? e2[t2].text : Jo(t2, E(`ui.tl.tab.${t2}`)) }));
}
var Gp = (e2, t2) => e2 && t2 ? Fp(e2, t2).filter((e3) => e3.tone !== `faint`).slice(0, 8) : [], Kp = { 1: `#3fae74`, 2: `#3a86d8`, 3: `#8a52d8`, 4: `#d8962a`, 5: `#d8409a` };
function qp(e2) {
  let t2 = /* @__PURE__ */ new Map(), n2 = ua();
  for (let r2 of e2 ?? []) {
    let e3 = C[r2.id]?.use?.title;
    if (!e3) continue;
    let i2 = t2.get(e3);
    (_t[e3]?.profession ? (r2.titleUntil ?? 0) > Math.max(n2, i2?.titleUntil ?? 0) : !i2) && t2.set(e3, r2);
  }
  return t2;
}
var Jp = (e2) => ie.findIndex((t2) => t2.gift.items?.some((t3) => C[t3.id]?.use?.title === e2));
function Yp() {
  let e2 = {}, t2 = ca(), n2 = ua();
  if (!t2) return e2;
  for (let r2 of pi(t2, V.wallet, n2)) {
    let i2 = si(t2, V.wallet, n2, r2);
    if (i2.err === null) for (let t3 of i2.reward.items ?? []) {
      let n3 = C[t3.id]?.use?.title;
      n3 && (e2[n3] ??= r2);
    }
  }
  return e2;
}
function Xp(e2, t2, n2) {
  let r2 = A.titles?.on;
  return (i2) => r2 === i2 ? 3 : e2.has(i2) ? 2 : t2.has(i2) || n2[i2] ? 1 : 0;
}
var Zp = new Map([...Object.entries(Ht).map(([e2, t2]) => [t2.title, e2]), ...bt.map((e2) => [e2, Object.keys(Ht).sort()[0] ?? ``])]), Qp = (e2) => {
  let t2 = Zp.get(e2);
  return !t2 || Xr({ fest: t2 }, ua(), !!A.titles?.own.includes(e2));
}, $p = new Set(Mt.map((e2) => e2.prem?.title).filter((e2) => e2 !== void 0)), em = (e2) => !$p.has(e2) || !V.geoOff.includes(`kdSetReward`) || !!A.titles?.own.includes(e2), tm = () => it.filter((e2) => Bt(e2) && Qp(e2.id) && em(e2.id)), nm = (e2) => tm().sort((t2, n2) => e2(n2.id) - e2(t2.id) || n2.tier - t2.tier), rm = {};
for (let e2 of dn) if (e2.kind === `topup` || e2.kind === `spend`) for (let t2 of e2.tiers ?? []) for (let n2 of t2.reward.items ?? []) {
  let r2 = C[n2.id]?.use?.title;
  r2 && (rm[r2] ??= { ev: e2, need: t2.need });
}
var im = { bosses: [`ui.win.bosses`, () => N(`bosses`, true)], realm: [`ui.win.tuLuyen`, () => F(`canhGioi`)], love: [`ui.win.companion`, () => {
  Ao.view = `partner`, N(`companion`, true);
}], rootPure: [`ui.win.tuLuyen`, () => F(`linhCan`)], rootAwake: [`ui.win.tuLuyen`, () => F(`linhCan`)], mentor: [`ui.win.friends`, () => N(`friends`, true)], dex: [`ui.kyNgo.tab.dex`, () => wa(`dex`)], cos: [`ui.win.avatar`, () => N(`avatar`, true)], lt: [`ui.win.tuLuyen`, () => F(`luyenThe`)], kmHuyet: [`ui.win.tuLuyen`, () => F(`kinhMach`)], kmCanh: [`ui.win.tuLuyen`, () => F(`kinhMach`)], ptStars: [`ui.win.tuLuyen`, () => F(`nguyenThan`)] }, am = /* @__PURE__ */ new Map();
{
  let e2 = mf(() => {
    P.windows.character = false;
  }), t2 = (e3, t3) => {
    for (let n3 of e3) n3 && !am.has(n3) && am.set(n3, t3);
  }, n2 = (e3) => e3.flatMap((e4) => ((e4 && `reward` in e4 ? e4.reward : e4)?.items ?? []).map((e5) => C[e5.id]?.use?.title)), r2 = (e3) => () => {
    P.raceTab = e3, N(`race`, true);
  };
  t2([`dao10`, `dao50`, `dao100`], [`ui.win.tuLuyen`, () => F(`canhGioi`)]), t2([`thap10`, `thap25`, `thap50`, `thap100`, `thapChu`, `thapHao`, `thapKiet`], [`ui.codex.act.tower.t`, e2.tower]), t2([`kiemTon`, `kiemHao`, `kiemKhach`, `thienBangKiem`], [`ui.win.arena`, e2.arena]), t2([...dt.map((e3) => e3[0]), ...st.filter((e3) => e3.stat === `pvp`).map((e3) => e3.id)], [`ui.lfgGoal.war`, e2.war]), t2([...tt.flatMap(([e3]) => [`dsh_${e3}`, `dst_${e3}`]), `thuTichDeTu`], [`ui.win.thiDau`, () => N(`thiDau`, true)]), t2(it.filter((e3) => e3.seat).map((e3) => e3.id), [`ui.win.tinhVuc`, () => Ea(`rank`)]), t2(n2(dn.flatMap((e3) => e3.kind === `rank` && !et(e3) ? e3.rank?.top ?? [] : [])), [`ui.win.race`, r2(`race`)]), t2(n2(Dn.flatMap((e3) => [e3.first, e3.rest])), [`ui.win.race`, r2(`firsts`)]), t2(n2($e), [`ui.win.soDuyen`, () => N(`soDuyen`, true)]), t2(n2(Object.values(Et).flatMap((e3) => e3.tiers)), [`ui.topup.tab.fund`, () => {
    V.topupTab = `fund`, N(`topup`, true);
  }]), t2(Mt.map((e3) => e3.prem?.title), [`ui.win.kyDuyen`, () => {
    V.kdTab = `xam`, N(`kyDuyen`, true);
  }]), t2([...Object.values(Ht).map((e3) => e3.title), ...bt], [`ui.win.events`, Wf]);
  for (let e3 of dn) for (let n3 of e3.kind === `rank` ? [] : e3.tiers ?? []) for (let r3 of n3.reward.items ?? []) {
    let n4 = C[r3.id]?.use?.title;
    n4 && !am.has(n4) && t2([n4], [`ui.win.events`, () => ls(e3.id)]);
  }
  t2([`lienDauBaChu`], [`ui.win.rank`, () => Sa(`xwar`)]);
}
function om(e2) {
  if (e2 === `lienDauBaChu` && !ya.xinfo.go && !ya.xinfo.home) return;
  let t2 = st.find((t3) => t3.id === e2);
  if (t2?.stat === `alchemy` || t2?.stat === `smith`) {
    let e3 = t2.stat === `alchemy`;
    return { label: E(e3 ? `ui.alchemy.craftTitle` : `ui.smith.tab.craft`), run: () => {
      P.windows.character = false, ko(e3 ? `danSu` : `luuThietThu`);
    } };
  }
  let n2 = (t2 && im[t2.stat]) ?? am.get(e2);
  return n2 ? { label: E(`ui.codex.openWin`, { name: E(n2[0]) }), run: n2[1] } : void 0;
}
function sm(e2) {
  let t2 = st.find((t3) => t3.id === e2);
  if (t2?.stat === `alchemy` || t2?.stat === `smith`) {
    let e3 = (t2.stat === `alchemy` ? A.record?.alchemyBatches : A.smithCrafted) ?? 0;
    return E(`ui.title.progress`, { have: D(Math.min(e3, t2.at)), need: D(t2.at) });
  }
  let n2 = rm[e2];
  if (!n2 || !ni(n2.ev, z.sec).live) return ``;
  let r2 = (e3) => D(n2.ev.kind === `topup` ? li(e3) : e3);
  return E(`ui.title.progress`, { have: r2(Math.min(V.wallet.events[n2.ev.id] ?? 0, n2.need)), need: E(`ui.topup.ngoc`, { n: r2(n2.need) }) });
}
var cm = (e2) => e2 && ee[e2]?.dmgType === `phys` ? `lucDao` : `linhThuc`, lm = (e2, t2) => p(e2, cm(t2)), um = (e2) => e2.map(([e3, t2]) => `${R.attr(e3)} +${t2}`).join(` · `);
function dm(e2) {
  let t2 = pm(e2);
  return t2 ? E(`ui.char.attrGain`, { name: R.attr(e2), list: t2 }) : ``;
}
function fm(e2) {
  if (!e2) return ``;
  let t2 = e2.rows.map((e3) => typeof e3.v == `number` && typeof e3.o == `number` ? `${e3.label} +${D(e3.v - e3.o)}` : `${e3.label} ${e3.o} → ${e3.v}`);
  return e2.dp > 0 && t2.push(E(`ui.char.powerGain`, { n: D(e2.dp) })), t2.join(` · `);
}
var pm = (e2) => fm(hm(e2));
function mm() {
  let e2 = _m();
  return new Map(c.map((t2) => [t2, fm(e2?.({ [t2]: 1 }) ?? null)]));
}
var hm = (e2) => gm({ [e2]: 1 });
function gm(e2) {
  return _m()?.(e2) ?? null;
}
function _m() {
  let e2 = ca(), t2 = A.sect;
  if (!e2 || !t2) return null;
  let n2 = Er(e2), r2 = Sr(e2, {}, 1, n2), i2 = new Map(Pp(r2, t2).map((e3) => [e3.key, e3.value])), a2 = g(r2);
  return (r3) => {
    let o2 = { ...e2.attrs };
    for (let [e3, t3] of Object.entries(r3)) o2[e3] = (o2[e3] ?? 0) + t3;
    let s2 = Sr({ ...e2, attrs: o2 }, {}, 1, n2);
    return { rows: Pp(s2, t2).flatMap((e3) => {
      let t3 = i2.get(e3.key);
      return t3 === void 0 || e3.tone === `faint` || t3 === e3.value ? [] : [{ key: e3.key, label: e3.label, o: t3, v: e3.value }];
    }), dp: Math.round(g(s2) - a2) };
  };
}
var vm = (e2) => `${dm(e2)} — ${R.attrDesc(e2)}`, ym = () => c.reduce((e2, t2) => e2 + (A.attrs?.[t2] ?? 0), 0), bm = () => (A.inventory ?? []).find((e2) => e2.id === `tayTuyDan`);
function xm() {
  let e2 = Vl(`tayTuyDan`)?.sources.join(` · `);
  return e2 ? E(`ui.char.washNeed`, { src: e2 }) : E(`ui.char.washNone`);
}
var Sm = null, Cm = null;
function wm(e2, t2) {
  let { sect: n2, equipment: r2, stats: i2, power: a2 } = A, o2 = C[e2.id], s2 = o2?.slot;
  if (!n2 || !r2 || !i2 || !s2 || S(e2.id) || o2.sect && o2.sect !== n2) return null;
  let c2 = r2[s2]?.id;
  if (ue(c2) && o2.set !== C[c2]?.set) return null;
  let l2 = Cm?.k;
  (!l2 || l2[0] !== n2 || l2[1] !== r2 || l2[2] !== a2) && (Cm = { k: [n2, r2, a2], g: /* @__PURE__ */ new Map(), pw: null, base: 0 });
  let u2 = Cm, d2 = JSON.stringify(e2), f2 = u2.g.get(d2);
  return f2 === void 0 && (u2.pw || (u2.pw = zr({ ...A }), u2.base = u2.pw(r2, t2)), u2.g.set(d2, f2 = Math.round(u2.pw({ ...r2, [s2]: e2 }, t2) - u2.base))), f2;
}
function Tm() {
  let { sect: e2, equipment: t2, stats: n2, inventory: r2, power: i2, legacyGearSlots: a2 } = A, o2 = kn(A), s2 = Sm?.k;
  if (s2 && s2[0] === e2 && s2[1] === t2 && s2[2] === i2 && s2[3] === r2 && s2[4] === o2 && s2[5] === a2) return Sm.v;
  let c2 = /* @__PURE__ */ new Map();
  if (!e2 || !t2 || !n2 || !r2) return c2;
  let l2 = /* @__PURE__ */ new Map(), u2 = (e3) => {
    let t3 = l2.get(e3);
    return t3 || (t3 = Zn(e3), l2.set(e3, t3)), t3;
  };
  for (let t3 of r2) {
    let n3 = C[t3.id]?.slot;
    if (!n3 || or(t3, e2, o2, a2)) continue;
    let r3 = wm(t3, u2);
    r3 !== null && r3 > 0 && r3 > (c2.get(n3)?.gain ?? 0) && c2.set(n3, { it: t3, gain: r3 });
  }
  return Sm = { k: [e2, t2, i2, r2, o2, a2], v: c2 }, c2;
}
var Em = (e2) => [{ label: E(`ui.item.jadeOpen`), icon: eu(e2), variant: `primary`, tip: E(`ui.item.jadeOpenTip`), run: () => Ql(e2.uid) }, { label: E(`ui.item.toSmith`), icon: `anvil-impact`, tip: E(`ui.item.toSmithTip`), run: () => Ul({ npc: `smith` }) }];
function Dm(e2, t2, n2) {
  let r2 = n2.get(e2), i2 = [];
  return r2 && i2.push({ label: E(`ui.char.wearBetter`), icon: `robe`, variant: `success`, tip: E(`ui.char.wearBetterTip`, { name: R.item(r2.it.id), n: D(r2.gain) }), run: () => ku(r2.it) }), t2 && i2.push({ label: E(`ui.item.toSmith`), icon: `anvil-impact`, tip: E(`ui.item.toSmithTip`), run: () => Ul({ npc: `smith` }) }, ...Pu(t2)), i2.push({ label: E(`ui.item.unequip`), icon: `exit-door`, run: () => B(`unequip`, { slot: e2 }) }), i2;
}
var Om = class {
  tp = new ms();
  washP = new ms();
  gearP = new ms();
  saveP = new ms();
  #e = a(``);
  get tpId() {
    return r(this.#e);
  }
  set tpId(e2) {
    o(this.#e, e2, true);
  }
  #t = a(t({}));
  get draft() {
    return r(this.#t);
  }
  set draft(e2) {
    o(this.#t, e2, true);
  }
  #n = a(`manual`);
  get pick() {
    return r(this.#n);
  }
  set pick(e2) {
    o(this.#n, e2, true);
  }
  #r = a(null);
  get sent() {
    return r(this.#r);
  }
  set sent(e2) {
    o(this.#r, e2, true);
  }
  added = false;
  constructor() {
    (A.attrFree ?? 0) > 0 && qi(`TUT-10`, `attrAdd`, `show`);
  }
  get shown() {
    return Object.keys(this.draft).length ? this.draft : this.sent && ym() === this.sent.spent ? this.sent.d : {};
  }
  get drafted() {
    return Object.values(this.shown).reduce((e2, t2) => e2 + (t2 ?? 0), 0);
  }
  get dirty() {
    return Object.keys(this.draft).length > 0;
  }
  add(e2, t2) {
    let n2 = Math.min(t2 ? 5 : 1, (A.attrFree ?? 0) - this.drafted);
    n2 <= 0 || this.saveP.on || (this.draft = { ...this.draft, [e2]: (this.draft[e2] ?? 0) + n2 }, this.pick = `manual`, this.added || (this.added = true, qi(`TUT-10`, `attrAdd`, `complete`), qi(`TUT-11`, `attrSave`, `show`)));
  }
  sub(e2, t2) {
    let n2 = this.draft[e2] ?? 0, r2 = Math.min(t2 ? 5 : 1, n2);
    if (r2 <= 0) return;
    let i2 = { ...this.draft, [e2]: n2 - r2 };
    i2[e2] || delete i2[e2], this.draft = i2, this.pick = `manual`;
  }
  recommend() {
    this.saveP.on || (this.draft = Object.fromEntries(lm(A.attrFree ?? 0, A.sect)), this.pick = `recommend`);
  }
  manual() {
    this.pick === `recommend` && (this.draft = {}), this.pick = `manual`;
  }
  discard() {
    this.dirty && qi(`TUT-11`, `attrSave`, `skip`), this.draft = {}, this.pick = `manual`;
  }
  save() {
    let e2 = this.draft, t2 = this.drafted, n2 = ym();
    !t2 || t2 > (A.attrFree ?? 0) || this.saveP.run(() => {
      for (let [t3, n3] of Object.entries(e2)) for (let e3 = n3; e3 > 0; e3 -= 999) B(`attr`, { key: t3, n: Math.min(999, e3) });
    }, { until: () => ym() >= n2 + t2, then: (t3) => {
      t3 && Ho(`attr`) && !Ho(`attrAction`) && eo(qr(`attrAction`)), !t3 && !this.dirty && ym() === n2 && (this.draft = e2), this.sent = null;
    } }) && (qi(`TUT-11`, `attrSave`, `complete`, { choice: this.pick, points: t2 }), this.sent = { d: e2, spent: n2 }, this.draft = {}, this.pick = `manual`);
  }
  wear(e2, t2) {
    this.tpId = e2, this.tp.run(() => B(`title`, { id: t2 ? `` : e2 }), { until: () => (A.titles?.on ?? ``) === (t2 ? `` : e2) });
  }
  useToken(e2, t2) {
    this.tpId = e2, this.tp.run(() => B(`useItem`, { uid: t2.uid }), { until: () => (A.titles?.own ?? []).includes(e2) });
  }
  wash() {
    let e2 = bm();
    e2 && this.washP.run(() => B(`useItem`, { uid: e2.uid }), { until: () => ym() === 0 });
  }
  gearSave(e2) {
    this.gearP.run(() => B(`gearSave`, { i: e2 }), { key: `save:${e2}` });
  }
  gearUse(e2) {
    this.gearP.run(() => B(`gearUse`, { i: e2 }), { key: `use:${e2}` });
  }
  done() {
    this.discard(), this.tp.done(), this.saveP.done(), this.washP.done(), this.gearP.done();
  }
}, km = (e2) => {
  if (S(e2.id)) return A.equipment?.jade;
  let t2 = C[e2.id]?.slot;
  return t2 ? A.equipment?.[t2] : void 0;
}, Am = (e2, t2, n2 = []) => {
  let r2 = n2.map((e3) => ct[e3.id]);
  return [e2 || r2.some((e3) => e3.dot) ? E(`ui.create.profile.satThuong`) : ``, r2.some((e3) => e3.shield || (e3.mods?.dmgTakenPct ?? 0) < 0) ? E(`ui.char.defense`) : ``, t2 || r2.some((e3) => e3.hot) ? E(`ui.skill.stat.heal`) : ``, r2.some((e3) => e3.stun || e3.root || e3.silence || e3.id === `charm` || e3.id === `slow`) ? E(`ui.create.profile.khongChe`) : ``].filter(Boolean).join(` / `) || E(`ui.create.profile.hoTro`);
};
export function localGemEffectText(gem, host) {
  const hero = localPreviewHero(), actual = hero && localSocketPreview(hero, host.item, host.at, gem);
  return actual === null || !hero ? `` : `Khi mặc: ${vs(actual).join(aa()) || `Không tăng thêm chỉ số`}`;
}
function jm(e2, t2 = {}) {
  let r2 = C[e2.id];
  if (!r2) return null;
  let i2 = e2.q ?? r2.fixedRarity ?? 0, a2 = te(i2), o2 = !t2.shop, s2 = ur(e2.id), c2 = r2.kind === `gear` ? { text: r2.unique ? E(`ui.smith.unique`) : E(`ui.smith.rarityOf`, { name: R.rarity(i2) }), color: a2.color } : r2.gem ? { text: s2 ? E(`ui.tip.gemNamed`, { grade: R.gemGrade(r2.gem.grade - 1) }) : E(`ui.tip.gem`, { el: r2.gem.el === `thai` ? E(`ui.gemEl.thai`) : R.element(r2.gem.el), grade: R.gemGrade(r2.gem.grade - 1) }), color: Me(r2.gem.el).color } : { text: r2.use?.treasure || r2.use?.title ? E(`ui.kind.token`) : r2.kind === `consumable` ? E(`ui.kind.consumable`) : r2.kind === `quest` ? E(`ui.tip.questItem`) : E(`ui.kind.material`), color: wc(e2) }, l2 = { item: e2, band: r2.kind === `gear` ? a2.color : r2.gem ? Me(r2.gem.el).color : void 0, title: `${R.item(e2.id)}${e2.plus ? ` +${e2.plus}` : ``}${e2.star ? ` ★${e2.star}` : ``}${e2.tg ? ` · ${e2.tg}` : ``}`, titleColor: r2.kind === `material` ? void 0 : wc(e2), locked: !!e2.locked, tag: c2, kindRest: r2.kind === `gear` ? `${S(e2.id) ? E(`ui.char.jadeSlot`) : r2.slot ? R.slot(r2.slot) : ``}${r2.sect ? ` · ${R.sect(r2.sect)}` : ``}` : ``, kindSet: r2.kind === `gear` && r2.set ? R.set(r2.set) : void 0, bound: !!e2.bound, mods: [], notes: [], affixes: [], sockets: [], procs: [], skills: [], desc: r2.kind !== `gear` && r2.desc ? R.itemDesc(e2.id) : ``, lore: r2.kind === `gear` && r2.desc ? R.itemDesc(e2.id) : void 0, uses: [], src: [] }, u2 = r2.use?.title ? _t[r2.use.title] : void 0;
  if (u2?.profession && u2.mods && (l2.mods = vs(u2.mods), l2.notes.push(e2.titleUntil ? E(`ui.profession.titleExpiry`, { date: na(e2.titleUntil, true) }) : E(`ui.profession.titleTerm`, { n: 30 })), l2.notes.push(E(`ui.profession.titleBestOnly`))), r2.gem) {
    let host = t2.gemHost, hostItem = host?.item, hostDef = hostItem ? C[hostItem.id] : host, n2 = hostDef?.slot, i3 = hostDef ? hostDef.tier ?? 1 : Vt(kn(A)), hero = localPreviewHero(), actual = hostItem && hero ? localSocketPreview(hero, hostItem, host.at, e2.id) : null;
    let row = (slot) => ({ label: `${R.slot(slot)}:`, text: _s(e2.id, slot, i3) });
    l2.gem = { rows: (actual !== null ? [{ label: `${R.slot(n2)} (khi mặc):`, text: vs({ ...Object.fromEntries(Object.keys(C[e2.id].gem.mods[ne(n2)] ?? {}).map((k2) => [k2, 0])), ...actual }).join(aa()) }] : n2 ? [row(n2)] : rt.map(row)).filter((x2) => x2.text), hint: s2 ? E(`ui.tip.gemNamedHint`, { slots: rt.filter((e3) => ne(e3) === s2).map(R.slot).join(aa()), tier: i3 }) : E(`ui.tip.socketHint`, { tier: i3 }) };
  }
  if (r2.kind === `gear`) {
    let i3 = S(e2.id), hero = localPreviewHero(), slot = r2.slot, hasGems = !!e2.sock?.some(Boolean), compare = t2.compare && slot && !i3 && (!r2.sect || r2.sect === A.sect), worn = slot && A.equipment?.[slot], otherGems = !!worn?.sock?.some(Boolean), preview = hero && o2 && (hasGems || otherGems) && (compare || worn?.uid === e2.uid), diff = preview && compare && worn?.uid !== e2.uid ? localGearPreview(hero, e2) : null, a3 = preview && hasGems ? localWornItem(hero, e2) : o2 && i3 ? Zn({ ...e2, aff: [], jv: [] }) : o2 ? Zn(e2) : r2.base ?? {}, s3 = [.../* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(diff ?? {})])].filter((k2) => a3[k2] || diff?.[k2]).map((k2) => [k2, a3[k2] ?? 0]);
    if (preview) l2.notes.push(`Chỉ số ngọc tính khi mặc, gồm trần và chuyển đổi Danh Ngọc.`);
    l2.mods = s3.map(([e3, t3]) => bs(e3, t3)), e2.star && l2.notes.push(E(`ui.tip.refined`, { n: e2.star, pct: Math.round((Fn * Math.min(e2.star, 10) + Un * Math.max(0, e2.star - 10)) * 100) })), e2.tg && l2.notes.push(E(`ui.tip.tg`, { n: e2.tg, max: 5, pct: Math.round(e2.tg * pe * 100) })), o2 && (l2.affixes = Jn(e2).map(([t3, n2], a4) => {
      let o3 = r2.fixedAff?.[a4]?.[0] === t3 ? r2.fixedAff[a4][1] : 0, s4 = o3 ? br(e2, t3, n2) : n2;
      return { text: `✦ ${bs(t3, i3 ? $n(e2, [t3, n2]) : Xe(r2.slot, s4), i3)}`, ql: Math.round((o3 ? Math.abs(s4 / o3) : An(t3, n2, r2.tier ?? 1, r2.slot)) * 100) };
    })), o2 && S(e2.id) && e2.jv?.length && (l2.affixes = [...l2.affixes, ...e2.jv.map((t3) => ({ text: `◈ ${gu(t3.k)} ${_u(t3, e2.q ?? 3)}`, ql: t3.r }))]), o2 && e2.sock?.length && (l2.sockets = e2.sock.map((gem, at2) => ({ gem: gem && C[gem]?.gem ? gem : null, host: { item: e2, at: at2 } })));
    let c3 = Ot(e2.id), u3 = r2.procs?.length ?? 0;
    if (l2.procs = (o2 ? er(e2) : r2.procs ?? []).flatMap((t3, n2) => [c3 && n2 >= u3 ? `⚡ ${nu(e2.tam[n2 - u3])}${ia()}${au(t3)}` : `⚡ ${n2 < u3 ? ra(`content.item.${e2.id}.proc.${n2}.desc`, t3.desc) : au(t3)}`, ...t3.effect && ct[t3.effect.id] ? [hs(t3.effect.id, t3.effect.durationMs ?? 0)] : []]), r2.slot === `artifact` && !S(e2.id)) {
      l2.skillsHead = E(`ui.tip.artifactSkill`);
      let t3 = Tn(e2.id), n2 = t3 ? wn[t3] : void 0, r3 = n2 ? Dc(n2.id, e2) : null;
      n2 && r3 && l2.skills.push({ summary: `${E(`ui.skill.type.active`)} · ${Am(n2.power, n2.heal, n2.effects)}`, tone: n2.power ? `accent` : n2.heal || n2.effects?.some((e3) => ct[e3.id].shield || (ct[e3.id].mods?.dmgTakenPct ?? 0) < 0) ? `success` : `warn`, tip: r3 });
    }
    if (r2.kind === `gear` && !S(e2.id) && l2.procs.length) {
      l2.skillsHead ??= E(`ui.skill.stat.effects`);
      for (let t3 of o2 ? er(e2) : r2.procs ?? []) {
        let e3 = t3.effect, n2 = e3 && ct[e3.id], i4 = e3 ? R.effect(e3.id) : E(t3.heal ? `ui.skill.stat.heal` : `ui.create.profile.satThuong`), a4 = `${E(`ui.skill.type.passive`)} · ${Am(t3.bonus, t3.heal, e3 ? [e3] : [])}`, o3 = [{ text: au(e3 ? { ...t3, bonus: void 0, heal: void 0 } : t3, true), tone: `muted` }];
        e3 && t3.bonus && o3.push({ text: E(`ui.tip.power`, { pct: Mc(t3.bonus) }), tone: `accent` }), (e3 || t3.bonus) && t3.heal && o3.push({ text: E(`ui.tip.heal`, { pct: Mc(t3.heal) }), tone: `success` }), e3?.shieldPct && o3.push({ text: `${E(`ui.skill.stat.shield`)}${ia()}${Mc(e3.shieldPct)}`, tone: `accent` }), e3 && (e3.stacks ?? 1) > 1 && o3.push({ text: `${R.effect(e3.id)} ×${D(e3.stacks)}`, tone: `warn` }), e3?.power && o3.push({ text: n2?.dot ? E(`ui.tip.dotPower`, { pct: Mc(e3.power), sec: D((n2.tickMs ?? 1e3) / 1e3) }) : E(`ui.tip.power`, { pct: Mc(e3.power) }), tone: `accent` }), e3 && n2 && o3.push({ text: hs(e3.id, e3.durationMs ?? 0) }), l2.skills.push({ summary: a4, tone: t3.bonus || n2?.dot ? `accent` : t3.heal || n2?.shield || n2?.hot ? `success` : `warn`, tip: { head: { icon: e3?.id === `flameShield` ? `skx-proc-flameShield` : n2?.icon ?? r2.icon, title: i4, sub: a4 }, lines: o3 } });
      }
      l2.procs = [];
    }
    c3 && (l2.jade = `${E(`ui.tip.jadeStage`, { n: c3, max: pt })}${c3 < pt ? ` · ${E(`ui.tip.jadeNext`)}` : ``}`), c3 && e2.od && l2.notes.push(E(`ui.tip.jadeOd`, { n: e2.od, max: fe(c3), pct: ta(e2.od * wt * 100) }));
    let d2 = r2.set ? zt[r2.set] : void 0;
    if (d2) {
      l2.kindSet = void 0;
      let e3 = Ln(A.equipment ?? {})[r2.set] ?? 0;
      if (l2.set = { title: `${R.set(r2.set)} (${e3}/${rt.length})`, icon: `set-bonus-${r2.set}`, pieces: rt.map((e4) => ({ text: R.slot(e4), on: C[A.equipment?.[e4]?.id ?? ``]?.set === r2.set })), bonuses: d2.bonuses.map((t3) => ({ n: t3.n, text: `(${E(`ui.tip.setPieces`, { n: t3.n })}) ${Object.entries(t3.mods).map(([e4, t4]) => bs(e4, t4)).join(aa())}`, on: e3 >= t3.n })) }, r2.slot === `wrist` || r2.slot === `ring`) {
        d2.boss && l2.src.push({ icon: `crowned-skull`, text: R.monster(d2.boss) });
        let e4 = kt.find((e5) => e5.id === d2.id), t3 = e4 && `${e4.box}_${r2.tier}`;
        t3 && C[t3] && l2.src.push({ icon: C[t3].icon, text: R.item(t3) });
      }
    }
    let f3 = r2.slot && !S(e2.id) && !A.legacyGearSlots?.includes(r2.slot) ? Dt[r2.slot] : 0, p2 = se(r2.slot);
    if (p2) l2.req = { text: E(`msg.inv.slotRetired`), lack: true };
    else if (r2.reqLevel !== void 0 || f3) {
      let e3 = Math.max(f3, r2.reqLevel ?? 0);
      l2.req = { text: E(`ui.tip.reqLevel`, { level: R.level(e3) }), lack: kn(A) < e3 };
    }
    let m2 = !p2 && t2.compare && (!r2.sect || r2.sect === A.sect), h2 = m2 ? km(e2) : void 0;
    if (h2 && h2.uid !== e2.uid && (l2.worn = h2), m2 && h2?.uid !== e2.uid) {
      let t3 = n(() => wm(e2)), r3 = l2.worn, i4 = r3 ? preview && r3.sock?.some(Boolean) ? localWornItem(hero, r3) : S(r3.id) ? Zn({ ...r3, aff: [], jv: [] }) : Zn(r3) : null, a4 = (e3, t4) => ys(e3) ? Ts(e3, -Math.abs(t4)) : Ts(e3, Math.abs(t4)).replace(/^\+/, ``), o3 = diff ? s3.map(([key, value]) => {
        const change = diff[key] ?? 0;
        return change ? { up: ys(key) ? change < 0 : change > 0, n: a4(key, change) } : null;
      }) : i4 ? s3.map(([e3, t4]) => {
        let n2 = i4[e3] ?? 0, r4 = t4 - n2;
        return n2 ? r4 ? { up: ys(e3) ? r4 < 0 : r4 > 0, n: a4(e3, r4) } : null : { up: ys(e3) ? t4 < 0 : t4 > 0, n: `` };
      }) : [];
      (t3 !== null || o3.some(Boolean)) && (l2.vs = { power: t3, mods: o3 });
    }
  }
  let f2 = Vl(e2.id);
  return f2 && (l2.uses = f2.uses, l2.src = f2.src, f2.uses.length && (l2.desc = ``)), o2 && r2.price && r2.kind !== `quest` && (l2.sell = Nn(e2)), t2.shop && (l2.shopPrice = E(`ui.quest.linhThach`, { n: D(r2.price) })), l2;
}
var Mm = (e2, t2, n2 = 99) => Math.max(1, Math.min(n2, Math.floor(e2 / Math.max(1, t2)))), Nm = (e2) => It.find((t2) => !t2.name && !t2.event && !t2.fund && !t2.offer && t2.give.items?.length === 1 && t2.give.items[0].id === e2), Pm = (e2, t2) => {
  let n2 = Nm(e2);
  n2 ? fo(n2.tab, e2) : t2();
}, Fm = (e2, t2) => (n2) => ({ "treasure-pavilion": () => Do(e2, () => Pm(e2, t2)), "crowned-skull": () => N(`bosses`, true), "two-coins": () => M(`dauBao`), "an-tong-van": () => M(`tongVan`), "flag-objective": () => {
  P.activityTab = `cal`, N(`activity`, true);
}, "open-treasure-chest": () => {
  P.activityTab = `daily`, N(`activity`, true);
}, "tinh-vuc": () => N(`tinhVuc`, true), "three-friends": () => N(`friends`, true), pagoda: () => N(`guild`, true), "cut-diamond": () => N(`topup`, true), "treasure-map": () => N(`inventory`, true), "hop-tien-binh": () => N(`soDuyen`, true), "noan-than-thu": () => {
  V.kdTab = `thu`, N(`kyDuyen`, true);
}, trophy: () => N(`race`, true) })[n2];
function Im(e2) {
  let t2 = Vl(e2), n2 = t2?.hunt, r2 = Ro(e2), i2 = Fm(e2, () => N(`treasure`, true));
  return { item: e2, src: (t2?.src ?? []).slice(0, 3).map((e3) => ({ ...e3, run: i2(e3.icon) })), go: [...r2 ? [{ label: E(`ui.offer.lackGo`, { x: Qo(r2.e) }), icon: `tien-thuong-ganh`, run: () => Go(r2.k, `need`) }] : [], ...n2 ? [{ label: E(`ui.itemInfo.goHunt`), icon: `crossed-swords`, run: () => Ko(n2) }] : []] };
}
function Lm(e2, t2) {
  let n2 = Im(e2);
  return { ...n2, src: n2.src.filter((e3) => e3.icon !== `treasure-pavilion`), go: [...n2.go ?? [], { label: E(`ui.win.treasure`), icon: `treasure-pavilion`, run: () => Pm(e2, t2) }] };
}
var Rm = () => ({ src: [{ icon: `crossed-swords`, text: E(`ui.why.ltHunt`), run: () => N(`map`, true) }, { icon: `open-treasure-chest`, text: E(`ui.why.ltDaily`), run: () => {
  P.activityTab = `daily`, N(`activity`, true);
} }, { icon: `knapsack`, text: E(`ui.why.ltSell`), run: () => N(`inventory`, true) }, { icon: `treasure-pavilion`, text: E(`ui.why.ltTreasure`), run: () => N(`treasure`, true) }] }), zm = (e2 = () => N(`market`, true)) => ({ src: [{ icon: `crowned-skull`, text: E(`ui.bosses.tabHunt`), run: () => N(`bosses`, true) }, { icon: `two-coins`, text: E(`ui.ltThuong.waySell`), run: e2 }] }), Bm = () => A.welfare?.bt && A.welfare.bt.until > z.sec ? A.welfare.bt : void 0, Vm = (e2) => !!e2.offer && !!_i(A, e2.offer, z.sec, e2.id), Hm = (e2) => {
  if (e2.pass && !e2.passLv) {
    let t3 = bn[e2.pass];
    return !t3 || !ti(A, t3, z.sec)?.pass;
  }
  if (!e2.passLv || e2.pass) return true;
  let t2 = mi(z.sec);
  return !!t2 && !!ti(A, t2, z.sec)?.pass && bi(A, t2, z.sec) >= 100;
}, Um = () => kn(A), Wm = new Map(le.filter((e2) => e2.items).map((e2) => [`pack:${e2.id}`, e2])), Gm = (e2) => Wm.get(e2.id), Km = (e2) => {
  let t2 = Gm(e2);
  return !!t2 && !hi(t2);
}, qm = () => [...Wm].filter(([, e2]) => !e2.geo || !V.geoOff.includes(e2.geo)).map(([e2, t2]) => ({ id: e2, tab: `gear`, give: { items: t2.items }, price: xe(t2), pay: [`phieu`], limit: { per: `day`, n: 1 }, unlimited: true })), Jm = (e2) => e2.tab !== `hot` && (At.includes(e2.id) || !!e2.afterOf && At.includes(e2.afterOf));
function Ym(e2) {
  let t2 = z.sec, n2 = Bm();
  return [...e2 === `gear` ? qm() : [], ...It.filter((r2) => !r2.npc && (r2.tab === e2 || e2 === `hot` && Jm(r2)) && xi(r2, t2) && (!r2.event || !!r2.pass || !!r2.passLv || !bn[r2.event]?.to) && (r2.bt === void 0 || n2?.r === r2.bt) && (!r2.offer || Vm(r2)) && Hm(r2) && (!r2.gender || r2.gender === (A.appearance?.gender ?? `nam`)) && (!r2.root || !A.root || sr(A.root).includes(r2.root) && (r2.root === f(A.root) || !qn(V.shop.buys, r2.root, f(A.root)))) && (!r2.gv || _o() && kn(A) >= Je) && (!r2.fund || kn(A) >= ii(r2.id)) && kn(A) >= oi(r2) && (!r2.back || di(A, t2)) && fh(r2) && !ph(r2) && !(ai(r2) && V.geoOff.includes(`quanTinhPaid`))).sort((t3, n3) => +(n3.bt !== void 0 || Vm(n3)) - (t3.bt !== void 0 || Vm(t3)) || (e2 === `hot` ? +Jm(n3) - Jm(t3) : 0) || (t3.vip ?? 0) - (n3.vip ?? 0))].filter((entry) => shopEntryAvailable(V.shop, entry.id));
}
function Xm(e2) {
  let t2 = [], n2 = /* @__PURE__ */ new Map();
  for (let r2 of e2) {
    let e3 = r2.kin ? n2.get(r2.kin) : void 0;
    if (e3) {
      e3.list.push(r2);
      continue;
    }
    let i2 = { key: r2.kin ? `kin:${r2.kin}` : r2.id, list: [r2] };
    r2.kin && n2.set(r2.kin, i2), t2.push(i2);
  }
  return t2;
}
var Zm = (e2) => Math.round((C[e2.give.items?.[0]?.id ?? ``]?.use?.effect?.durationMs ?? 0) / 864e5), Qm = (e2) => wh(e2).split(/\s*[·・]\s*/)[0], $m = (e2) => !e2.name && e2.give.items?.length === 1 && !e2.give.khoa && !e2.give.linhThach ? e2.give.items[0] : void 0, eh = new Map(re.map((e2) => [Ke(e2.id), e2])), th = (e2) => {
  let t2 = $m(e2)?.id ?? ``, n2 = eh.get(t2);
  if (n2) return { cos: n2 };
  let r2 = t2.startsWith(`hoaTuong_`) ? t2.slice(9) : ``;
  return r2 && Te[r2] ? { avatar: r2 } : null;
}, nh = (e2) => {
  let t2 = $m(e2)?.id ?? ``, n2 = ut(t2), r2 = Ye(t2) ?? (e2.id.startsWith(`boDongPhu_`) ? e2.id.slice(10) : void 0);
  return n2 && Ft[n2] ? { src: `prop/${Ft[n2].art}`, wide: false } : r2 && Zi(`art/gv-theme-${r2}`) ? { src: `art/gv-theme-${r2}`, wide: true } : null;
}, rh = (e2) => ft(e2, Um()), ih = (e2) => E(`ui.treasure.period.${e2}`), ah = (e2) => ri(e2, To()), oh = (e2) => V.shop.buys[e2.id] ?? 0, sh = (e2) => e2.unlimited ? 1 / 0 : e2.chest ? $r(e2, V.shop.buys) : Math.max(0, ah(e2) - oh(e2)), ch = (e2) => e2.ramp ? Qr(e2, To(), oh(e2)) : null, lh = (e2) => ch(e2)?.price ?? e2.price, uh = (e2) => {
  let t2 = ch(e2);
  return t2 ? t2.end - oh(e2) : sh(e2);
}, dh = (e2) => {
  let t2 = C[e2.give.items?.[0]?.id ?? ``]?.box;
  return t2 ? E(t2.set ? `ui.treasure.boxSet` : `ui.treasure.boxLine`, { q: R.rarity(t2.q), tier: Vt(Um()) }) : ``;
}, fh = (e2) => !e2.give.items?.some((e3) => e3.id === `daoVucChau`) || mn(A.dv, nr(A.inventory ?? [], `daoVucChau`) + nr(A.bank?.items ?? [], `daoVucChau`)) > 0;
function ph(e2) {
  let t2 = z.sec;
  if (e2.firstOf) return !sh(e2);
  if (e2.afterOf) {
    let n2 = xt[e2.afterOf];
    if (n2 && xi(n2, t2) && sh(n2) > 0) return true;
  }
  return It.some((n2) => n2.firstOf === e2.id && xi(n2, t2) && sh(n2) > 0 || n2.afterOf === e2.id && xi(n2, t2) && !sh(e2));
}
var mh = (e2) => e2.stock ? Math.max(0, e2.stock.n - (V.shop.sold[e2.id] ?? 0)) : 1 / 0, hh = (e2, t2) => e2.pay.includes(t2) ? t2 : e2.pay[0], gh = (e2) => e2 === `ngoc` ? V.wallet.ngoc : e2 === `phieu` ? V.wallet.phieu ?? 0 : V.wallet.khoa;
function _h(e2) {
  return e2.vip && To() < e2.vip ? E(`ui.treasure.needVip`, { n: e2.vip }) : sh(e2) ? mh(e2) ? `` : E(`ui.treasure.outOfStock`) : E(`ui.treasure.noRuns`);
}
var vh = (e2, t2) => gh(hh(e2, t2)) < lh(e2);
function yh(e2, t2) {
  let n2 = e2.find((e3) => !_h(e3) && vh(e3, t2) && hh(e3, t2) === t2), r2 = n2 ? hh(n2, t2) : null, i2 = r2 ? e2.filter((e3) => !_h(e3) && vh(e3, t2) && hh(e3, t2) === r2).sort((e3, t3) => lh(e3) - lh(t3))[0] : void 0;
  return { short: r2, item: i2, by: i2 && r2 ? lh(i2) - gh(r2) : 0 };
}
var bh = (e2) => e2.short ? gh(e2.short) <= 0 ? E(e2.short === `ngoc` ? `ui.treasure.noNgoc` : `ui.treasure.noKhoa`) : E(e2.short === `ngoc` ? `ui.treasure.needNgoc` : `ui.treasure.needKhoa`, { n: D(e2.by), item: e2.item ? wh(e2.item) : `` }) : ``, xh = (e2) => {
  V.vipView = e2, N(`topup`, true);
}, Sh = (e2) => !!e2.vip && To() < e2.vip, Ch = (e2) => Number.isFinite(e2) ? H(e2) : ``;
function wh(e2) {
  if (e2.name) return ra(`content.shop.${e2.id}.name`, e2.name);
  let t2 = e2.give.items?.length === 1 && !e2.give.khoa && !e2.give.linhThach ? e2.give.items[0] : void 0;
  return t2 ? `${R.item(t2.id)}${t2.qty > 1 ? ` ×${D(t2.qty)}` : ``}` : Es(rh(e2));
}
var Th = { doiLt10k: `open-treasure-chest` }, Eh = (e2) => Th[e2.id] ?? e2.icon ?? C[e2.give.items?.[0]?.id ?? ``]?.icon ?? `present`, Dh = { card: `violet`, vip: `gold`, limit: `gold`, gear: `violet`, mat: `jade`, pill: `jade`, home: `jade` }, Oh = { TuLuyen: `blue`, UyThac: `jade`, PhucDuyen: `gold`, SanBoss: `violet`, BachYeu: `jade` }, kh = { thuHon: `violet`, thuHonNgoc: `violet`, hoPhu: `gold`, doiLt1k: `blue` }, Ah = (e2) => {
  if (kh[e2.id]) return kh[e2.id];
  if (e2.name) return `gold`;
  let t2 = th(e2), n2 = t2 ? `cos` in t2 ? t2.cos.tier : Te[t2.avatar].tier : 0;
  return n2 ? n2 >= 4 ? `gold` : n2 === 3 ? `violet` : `blue` : e2.kin && Oh[e2.kin] || (Dh[e2.tab] ?? `blue`);
}, jh = { jade: 1, blue: 2, violet: 3, gold: 4 }, Mh = (e2) => {
  let t2 = `quality/shelf-${jh[e2]}`, n2 = `quality/stage-${jh[e2]}`;
  return Zi(t2) ? Xi(t2) : Zi(n2) ? Xi(n2) : ``;
}, Nh = (e2) => e2.was && gi(e2) ? { tone: `gold`, text: E(`ui.offer.worth`, { n: Ra(e2.was) }) } : e2.was ? { tone: `rose`, text: `−${ta(Math.round((1 - e2.price / e2.was) * 100))}` } : e2.stock ? { tone: `gold`, text: E(`ui.treasure.tab.limit`) } : null, Ph = (e2, t2) => Mm(gh(hh(e2, t2)), lh(e2), Math.min(99, Km(e2) ? 1 : uh(e2), mh(e2))), Fh = { gear: `hop-tien-khi`, hot: `noi-bat`, card: `jade-card`, pack: `present`, pet: `linh-thu`, sword: `phi-kiem`, avatar: `person`, home: `gia-vien`, vip: `vip-crown`, mat: `metal-bar`, pill: `medicine-pills`, limit: `hourglass` }, Ih = (e2) => e2 === `home` && !(_o() && kn(A) >= Je), Lh = (e2) => {
  V.topupView = `fund`, V.topupFund = e2, N(`topup`, true);
}, Rh = (e2) => N(e2 === `khoa` ? `welfare` : `topup`, true), zh = /* @__PURE__ */ new Map();
for (let e2 of It) {
  let t2 = $m(e2)?.id;
  if (t2) {
    let n2 = zh.get(t2);
    n2 || zh.set(t2, n2 = /* @__PURE__ */ new Set()), n2.add(e2.tab);
  }
}
function Bh(e2) {
  let t2 = zh.get(e2);
  if (t2) for (let { id: n2 } of mt) {
    if (!t2.has(n2)) continue;
    let r2 = Ym(n2).find((t3) => $m(t3)?.id === e2 && !t3.fund && !Gm(t3) && !_h(t3));
    if (r2) return r2;
  }
}
var Vh = (e2) => e2.pay.includes(`khoa`) && gh(`khoa`) >= lh(e2) ? `khoa` : e2.pay.includes(`ngoc`) ? `ngoc` : e2.pay[0], Hh = class {
  p = new ms();
  #e = a(``);
  get id() {
    return r(this.#e);
  }
  set id(e2) {
    o(this.#e, e2, true);
  }
  buy(e2, t2, n2) {
    let r2 = oh(e2), i2 = gh(n2);
    this.id = e2.id;
    let a2 = Gm(e2), requestId = purchaseRequestId();
    this.p.run(() => {
      es(``, `buy`), a2 ? B(`packBuy`, { pkg: a2.id, n: t2 }) : B(`shopBuy`, { entry: e2.id, qty: t2, pay: n2, requestId });
    }, { until: () => oh(e2) > r2 || gh(n2) < i2 });
  }
  busy = (e2) => this.p.on && this.id === e2.id;
  done() {
    this.p.done();
  }
}, Uh = (e2) => {
  if (!e2.startsWith(`#`)) return false;
  let t2 = parseInt(e2.slice(1, 7), 16), n2 = [t2 >> 16 & 255, t2 >> 8 & 255, t2 & 255];
  return Math.max(...n2) - Math.min(...n2) < 24;
}, Wh = class extends ac {
  it = null;
  o;
  lastTap = 0;
  hover = null;
  constructor(e2, t2, n2 = {}) {
    super(e2, t2, n2.size ?? 46, false, `plain`, n2.k ?? Xs()), this.o = n2, this.ghost = n2.ghost, this.placeholder = n2.placeholder, n2.emptyLock && (this.mark = `padlock`), !n2.still && (this.onTap(() => this.tap()), this.onRight(() => {
      this.it && this.o.onuse && !this.scene.input.activePointer.wasTouch && (this.unhover(), this.o.onuse());
    }), this.dragData = () => this.it && this.o.drag ? this.o.drag : ``, this.wireDrop(), this.c.on(`pointerover`, (e3) => {
      if (Vs()) {
        this.onDrop && (this.over = true);
        return;
      }
      Gh(this, e3) && this.showHover(e3);
    }), this.c.on(`pointermove`, (e3) => this.moveHover(e3)), this.c.on(`pointerout`, () => {
      this.over = false, this.unhover();
    }), this.c.on(`pointerdown`, () => this.unhover()), this.c.on(`pointerup`, () => {
      this.over = false;
    }), this.c.once(X.GameObjects.Events.DESTROY, () => this.unhover()));
  }
  get item() {
    return this.it;
  }
  set item(e2) {
    if (localBagCount(this, e2, La)) return;
    this.it = e2;
    let t2 = Ol(e2);
    this.setIcon(t2.icon ?? ``, t2.color ? zs(t2.color) : W.ink700), this.tint = t2.tint, this.plate = t2.plate, this.glow = t2.glow, this.aura = t2.aura, this.run = t2.run, this.corner = t2.corner ?? ``, this.pips = t2.pips, this.star = t2.star, this.bound = t2.bound, this.markFrom(t2), this.o.emptyLock && !this.o.still && this.wireDrop(), this.count = !this.o.still && t2.count ? La(t2.count) : ``, this.hover && this.unhover();
  }
  up = false;
  set better(e2) {
    e2 !== this.up && (this.up = e2, this.markFrom(Ol(this.it)));
  }
  markFrom(e2) {
    let t2 = this.it ? !this.o.still && !this.o.worn && e2.locked : !!this.o.emptyLock;
    this.mark = this.up && this.it ? `upgrade` : t2 ? `padlock` : e2.seal ?? ``;
  }
  set(e2) {
    Object.assign(this.o, e2), `ghost` in e2 && (this.ghost = e2.ghost), `placeholder` in e2 && (this.placeholder = e2.placeholder), `worn` in e2 && this.it && (this.item = this.it), `emptyLock` in e2 && this.markFrom(Ol(this.it)), (`ondropitem` in e2 || `emptyLock` in e2) && this.wireDrop();
  }
  wireDrop() {
    this.onDrop = this.o.emptyLock && !this.it ? null : this.o.ondropitem ?? null;
  }
  tap() {
    let e2 = this.scene.input.activePointer, t2 = performance.now();
    if (this.it && this.o.drag && e2.event?.shiftKey) {
      Tc(this.it.uid);
      return;
    }
    if (this.it && this.o.onuse && t2 - this.lastTap < 400) {
      this.lastTap = 0, rc(), this.o.onuse();
      return;
    }
    if (this.lastTap = t2, !this.it && this.o.emptyLock) {
      nc(this.scene, fc(this), ``, this.o.emptyLock);
      return;
    }
    if (this.o.onselect?.(), !this.it || this.o.noPin) return;
    let n2 = typeof this.o.actions == `function` ? this.o.actions() : this.o.actions;
    Al({ select: !!this.o.onselect, actions: n2?.length ?? 0, touch: e2.wasTouch }) && (mg(this.scene, this, { item: this.it, compare: this.o.compare, actions: n2, gemHost: this.o.gemHost, short: this.o.short?.() }), this.o.onuse && this.armDouble());
  }
  armDouble() {
    let e2 = this.scene.game.canvas, t2 = fc(this), n2 = (n3) => {
      r2();
      let i3 = e2.getBoundingClientRect(), a2 = (n3.clientX - i3.left) * e2.width / i3.width, o2 = (n3.clientY - i3.top) * e2.height / i3.height;
      a2 >= t2.x && o2 >= t2.y && a2 <= t2.x + t2.w && o2 <= t2.y + t2.h && setTimeout(() => {
        this.c.active && this.it && (this.lastTap = 0, rc(), this.o.onuse?.());
      });
    }, r2 = () => {
      clearTimeout(i2), e2.removeEventListener(`pointerdown`, n2, true);
    }, i2 = setTimeout(r2, 400);
    e2.addEventListener(`pointerdown`, n2, true);
  }
  showHover(e2) {
    let t2 = this.it;
    if (!t2) {
      (this.o.ghost || this.o.emptyLock) && this.o.placeholder && this.hoverText(e2);
      return;
    }
    let n2 = jm(t2, { compare: this.o.compare, gemHost: this.o.gemHost });
    n2 && (this.hover = Kh(this.scene, e2, (e3) => dg(e3.top, e3, n2, { pinned: false }), $h()));
  }
  hoverText(e2) {
    this.hover = Kh(this.scene, e2, (e3, t2) => {
      let n2 = e3.top.add(new Bs(e3, { dir: `col`, align: `stretch`, gap: 4, w: t2, pad: [11, 13] }, `pop-face`, uc));
      n2.add(new J(e3, {}, { px: e3.fs(`lg`), weight: 800, color: K.title }, 1.25, 0, this.o.placeholder ?? ``)).setWrap(t2 - 26), n2.add(new J(e3, {}, { px: e3.fs(`sm`), weight: 500, color: K.body }, 1.45, 0, this.o.emptyLock ?? E(`ui.slot.emptyDrop`))).setWrap(t2 - 26);
    }, $h());
  }
  moveHover(e2) {
    this.hover && Yh(this.hover, e2);
  }
  unhover() {
    qh(this.hover), this.hover = null;
  }
}, Gh = (e2, t2) => !t2.wasTouch && (!oc() || oc() === e2.root);
function Kh(e2, t2, n2, r2) {
  let i2 = new Zs(e2, { depth: 9e3, lay: { w: r2 }, place: () => [0, 0] });
  return n2(i2, r2), Yh(i2, t2), ic(i2), i2;
}
var qh = (e2) => e2?.destroy();
function Jh(e2, t2) {
  let n2 = null, r2 = () => {
    qh(n2), n2 = null;
  };
  e2.c.on(`pointerover`, (i2) => {
    if (Vs() || !Gh(e2, i2)) return;
    let a2 = jm(t2);
    a2 && (r2(), n2 = Kh(e2.scene, i2, (e3) => dg(e3.top, e3, a2, { pinned: false }), $h()));
  }), e2.c.on(`pointermove`, (e3) => {
    n2 && Yh(n2, e3);
  }), e2.c.on(`pointerout`, r2), e2.c.on(`pointerdown`, r2), e2.c.once(X.GameObjects.Events.DESTROY, r2);
}
function Yh(e2, t2) {
  e2.layout();
  let { k: n2, top: r2, scene: i2 } = e2, [a2, o2] = Xh(n2, t2, i2.scale.width / n2, i2.scale.height / n2, r2.w, r2.h);
  e2.holder.setPosition(Math.round(a2 * n2), Math.round(o2 * n2));
}
function Xh(e2, t2, n2, r2, i2, a2) {
  let o2 = 14 * qs() / e2, s2 = 8 * qs() / e2, c2 = t2.x / e2, l2 = t2.y / e2, u2 = c2 + o2, d2 = l2 + o2;
  return u2 + i2 > n2 - s2 && (u2 = c2 - i2 - o2), d2 + a2 > r2 - s2 && (d2 = Math.max(s2, r2 - s2 - a2)), [Math.max(s2, u2), d2];
}
var Zh = null;
function Qh(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
  Zh ??= document.createElement(`canvas`).getContext(`2d`);
  let l2 = Zh;
  l2.font = `${a2} ${Math.round(i2 * 10) / 10}px ${As}`;
  let u2 = (t3) => l2.measureText(t3).width / e2.k, d2 = [[]], f2 = c2;
  for (let e3 of r2) for (let t3 of e3.text.match(/[^ ]* |[^ ]+$/g) ?? []) {
    let n3 = u2(t3), r3 = d2[d2.length - 1];
    f2 + u2(t3.trimEnd()) > s2 && (r3.length || d2.length > 1 || c2 > 0) && f2 > 0 && (d2.push([]), f2 = 0);
    let i3 = d2[d2.length - 1], a3 = i3[i3.length - 1];
    !i3.length && d2.length > 1 && !t3.trim() || (a3 && a3.color === e3.color ? a3.text += t3 : i3.push({ text: t3, color: e3.color }), f2 += n3);
  }
  d2.forEach((r3, s3) => {
    let c3 = s3 === 0 ? n2 : t2.add(new G(e2, { dir: `row`, align: `center` }));
    r3.forEach((t3, n3) => c3.add(new J(e2, { shrink: 1 }, { px: i2, weight: a2, color: t3.color }, o2, 0, n3 === r3.length - 1 ? t3.text.trimEnd() : t3.text)));
  });
}
function $h() {
  let e2 = oa.w / ga(), t2 = k.narrow ? Math.min(420, e2 * 0.82) : k.touch ? Fs(Math.max(320, Math.min(oa.w * 0.4, 400))) : Math.max(264, Math.min(e2 * 0.24, 320));
  return Math.min(t2, e2 - 16);
}
function eg(e2, t2, n2 = W.blue500) {
  let r2 = k.narrow, i2 = r2 ? 10 : 12, a2 = $h(), o2 = a2 - i2 * 2 - 2;
  return dc(e2.scene, fc(e2), (e3, s2) => {
    let c2 = e3.add(new Bs(s2, { dir: `col`, align: `stretch`, w: a2, grow: 1 }, `pop-face`, uc)), l2 = c2.add(new gc(s2, { shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 6, pad: [12, i2] }, max: () => (k.narrow ? s2.scene.scale.height / s2.k * (k.short ? 0.86 : 0.72) : s2.scene.scale.height / s2.k - 16) - 2 }));
    l2.hintW = a2;
    let u2 = l2.content.add(new G(s2, { dir: `row`, align: `center`, gap: 8, pad: [0, 26, 0, 0] })), d2 = r2 ? 40 : 44;
    t2.head.icon && u2.add(new ac(s2, {}, d2, false, `plain`, 1)).setIcon(t2.head.icon);
    let f2 = u2.add(new G(s2, { dir: `col`, align: `stretch`, grow: 1, gap: 2 }));
    f2.add(new J(s2, {}, { px: s2.fs(`lg`), weight: 800, color: n2 }, 1.25, 0, t2.head.title)).setWrap(o2 - d2 - 34), t2.head.right && f2.add(new J(s2, {}, { px: s2.fs(`xs`), weight: 700, color: W.warn }, 1.45, 0, typeof t2.head.right == `function` ? t2.head.right() : t2.head.right)).setWrap(o2 - d2 - 34), t2.head.sub && l2.content.add(new J(s2, {}, { px: s2.fs(`xs`), weight: 600, color: n2 }, 1.45, 0, t2.head.sub)).setWrap(o2);
    for (let e4 of t2.lines) {
      let t3 = e4.tone === W.danger ? K.down : e4.tone === `accent` ? W.blue500 : e4.tone === `success` ? K.up : e4.tone === `warn` ? K.warn : e4.tone === `faint` ? K.sub : K.body;
      l2.content.add(new J(s2, {}, { px: s2.fs(`sm`), weight: e4.tone === `accent` || e4.tone === `success` || e4.tone === W.danger ? 700 : 500, color: t3 }, 1.45, 0, e4.text)).setWrap(o2);
    }
    c2.add(new sc(s2, { abs: { r: 4, y: 4 } }, () => lc(s2)));
  }, a2, { over: e2.root, screen: false });
}
var tg = { m: { px: 6.5, hr: 3.5, py: 8, cell: 37, cellGap: 4.3, title: 10.5, lock: 15, tag: 8.5, worn: 9, kind: 8, chien: 10.5, val: 16.5, tri: [10, 8.7], triGap: [8, 6], arrow: 11, aTri: [7.5, 6], aGap: 4, aText: 0, mods: 9.6, modsLh: 1.35, affix: 9.3, affixLh: 1.35, pct: 8.5, rest: 8.8, restLh: 1.55, lore: 8.3, socket: 24, band: 3, rule: 1, sell: 11, gap: 2, sec: 6, tagPad: 5, srcIc: 15, btnH: 26, btnW: 55, btnPx: 11, btnGap: 3.5, badGap: 5, colGap: 3.6, cardGap: 4.3, pill: false }, m1: { px: 9, hr: 5, py: 9, cell: 48, cellGap: 6, title: 13, lock: 15, tag: 9.5, worn: 9, kind: 9.5, chien: 10.5, val: 16.5, tri: [10, 8.7], triGap: [8, 6], arrow: 11, aTri: [7.5, 6], aGap: 4, aText: 0, mods: 10.5, modsLh: 1.4, affix: 10.5, affixLh: 1.4, pct: 9.5, rest: 10.8, restLh: 1.45, lore: 10.8, socket: 24, band: 3, rule: 0, sell: 12, gap: 3, sec: 6, tagPad: 5, srcIc: 19, btnH: 28, btnW: 84, btnPx: 12, btnGap: 3.5, badGap: 5, colGap: 5, cardGap: 4.3, pill: false }, d: { px: 12, hr: 9, py: 10, cell: 52, cellGap: 8, title: 18, lock: 19, tag: 11, worn: 12, kind: 12.3, chien: 17, val: 23, tri: [15.75, 12.75], triGap: [12, 10.5], arrow: 14.5, aTri: [12.75, 9.5], aGap: 7, aText: 9.5, mods: 16.5, modsLh: 1.45, affix: 15.5, affixLh: 1.45, pct: 15.5, rest: 16, restLh: 1.6, lore: 15.5, socket: 40, band: 8, rule: 0, sell: 20, gap: 2, sec: 8, tagPad: 5.5, srcIc: 20, btnH: 42, btnW: 118, btnPx: 17, btnGap: 10, badGap: 7, colGap: 10.5, cardGap: 10.5, pill: true } }, ng = `#e4e6eb`, rg = false, ig;
function ag(e2) {
  let t2 = k.narrow, n2 = t2 && !k.short ? rg ? tg.m1 : tg.m : !k.touch && !k.short ? tg.d : null;
  if (!n2) {
    let n3 = e2.fs(t2 ? `sm` : `lg`), r3 = e2.fs(t2 ? `xs` : `sm`);
    return { mau: false, px: t2 ? 10 : 12, hr: t2 ? 10 : 12, py: t2 ? 8 : 10, cell: t2 ? 44 : 52, cellGap: 6, title: e2.fs(t2 ? `lg` : `x2`), lock: $s(13), tag: e2.fs(`xs`), worn: e2.fs(`xs`), kind: r3, chien: n3, val: e2.fs(t2 ? `xl` : `x2`), tri: [10, 8], triGap: [6, 5], arrow: r3, aTri: [8, 6], aGap: 3, aText: 6, mods: n3, modsLh: 1.45, affix: n3, affixLh: 1.45, pct: r3, rest: n3, restLh: 1.45, lore: r3, socket: t2 ? 34 : 38, band: 8, rule: 0, sell: $s(12), gap: 4, sec: 0, tagPad: 8, srcIc: $s(15), btnH: 0, btnW: t2 ? 88 : 92, btnPx: 0, btnGap: 6, badGap: 0, colGap: 6, cardGap: t2 ? 6 : 10, pill: false };
  }
  let r2 = (n3) => Ns(n3, e2) ?? (t2 ? n3 * Ps() / _a() : n3 * e2.k * js(n3)), i2 = (n3) => Ms(e2, n3) ?? (t2 ? n3 * Ps() / e2.k / va() : n3), a2 = Math.max(i2(n2.btnH), k.narrow && !k.short ? Sc(e2, `sm`) : 0), o2 = a2 / i2(n2.btnH);
  return { mau: true, px: i2(n2.px), hr: i2(n2.hr), py: i2(n2.py), cell: i2(n2.cell), cellGap: i2(n2.cellGap), title: r2(n2.title), lock: i2(n2.lock), tag: r2(n2.tag), worn: r2(n2.worn), kind: r2(n2.kind), chien: r2(n2.chien), val: r2(n2.val), tri: [i2(n2.tri[0]), i2(n2.tri[1])], triGap: [i2(n2.triGap[0]), i2(n2.triGap[1])], arrow: r2(n2.arrow), aTri: [i2(n2.aTri[0]), i2(n2.aTri[1])], aGap: i2(n2.aGap), aText: i2(n2.aText), mods: r2(n2.mods), modsLh: n2.modsLh, affix: r2(n2.affix), affixLh: n2.affixLh, pct: r2(n2.pct), rest: r2(n2.rest), restLh: n2.restLh, lore: r2(n2.lore), socket: i2(n2.socket), band: n2.band, rule: i2(n2.rule), sell: i2(n2.sell), gap: i2(n2.gap), sec: i2(n2.sec), tagPad: i2(n2.tagPad), srcIc: i2(n2.srcIc), btnH: a2, btnW: i2(n2.btnW) * Math.min(o2, 1.3), btnPx: r2(n2.btnPx), btnGap: i2(n2.btnGap), badGap: i2(n2.badGap), colGap: i2(n2.colGap), cardGap: i2(n2.cardGap), pill: n2.pill };
}
function og(e2, t2, n2, r2, i2) {
  return new tc(e2, { w: t2, h: n2, shrink: 0 }, (e3, t3, n3, a2) => {
    let o2 = Math.max(1, 1.2 * t3);
    e3.fillStyle = e3.strokeStyle = i2, e3.lineJoin = `round`, e3.lineWidth = o2 * 2, e3.beginPath(), r2 ? (e3.moveTo(n3 / 2, o2), e3.lineTo(n3 - o2, a2 - o2), e3.lineTo(o2, a2 - o2)) : (e3.moveTo(o2, o2), e3.lineTo(n3 - o2, o2), e3.lineTo(n3 / 2, a2 - o2)), e3.closePath(), e3.fill(), e3.stroke();
  });
}
function sg(e2, t2, n2) {
  let r2 = n2.up ? K.up : K.down, i2 = new G(e2, { dir: `row`, align: `center`, gap: t2.aGap, shrink: 0 });
  return i2.add(og(e2, t2.aTri[0], t2.aTri[1], n2.up, r2)), n2.n && i2.add(new J(e2, {}, { px: t2.arrow, weight: 800, color: r2 }, 1.2, 0, n2.n)), i2;
}
function cg(e2, t2, n2) {
  return new tc(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, r2) => {
    let i2 = r2 / 2;
    if (n2) {
      e3.fillStyle = `#e3e7ec`, e3.beginPath(), e3.roundRect(0, 0, r2, r2, r2 * 0.24), e3.fill();
      let t4 = e3.createLinearGradient(0, r2 * 0.15, 0, r2 * 0.85);
      t4.addColorStop(0, `#6ea1c7`), t4.addColorStop(1, `#29517a`);
      let n3 = e3.createLinearGradient(0, r2 * 0.2, 0, r2 * 0.8);
      n3.addColorStop(0, `#ffffff`), n3.addColorStop(1, `#ebedef`), e3.fillStyle = n3, e3.beginPath(), e3.arc(i2, i2, r2 * 0.33, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = t4, e3.lineWidth = r2 * 0.09, e3.beginPath(), e3.arc(i2, i2, r2 * 0.33, 0, Math.PI * 2), e3.stroke();
      return;
    }
    let a2 = r2 * 0.4, o2 = e3.createLinearGradient(0, 0, 0, r2);
    o2.addColorStop(0, `#dfe4ec`), o2.addColorStop(1, `#9ba6b9`), e3.fillStyle = `#f6f7fa`, e3.beginPath(), e3.arc(i2, i2, a2, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = o2, e3.lineWidth = r2 * 0.12, e3.beginPath(), e3.arc(i2, i2, a2, 0, Math.PI * 2), e3.stroke(), e3.fillStyle = `#c9d0dc`, e3.strokeStyle = `#97a1b4`, e3.lineWidth = Math.max(1, 0.8 * t3);
    for (let t4 = 0; t4 < 4; t4++) {
      let n3 = t4 * Math.PI / 2 - Math.PI / 2;
      e3.beginPath(), e3.arc(i2 + a2 * Math.cos(n3), i2 + a2 * Math.sin(n3), r2 * 0.075, 0, Math.PI * 2), e3.fill(), e3.stroke();
    }
  });
}
function lg(e2, t2, n2, r2) {
  let i2 = ag(t2), a2 = i2.mau && k.narrow, o2 = i2.py, s2 = i2.px, c2 = e2.lay.w ?? 300, l2 = c2 - s2 * 2 - 2, u2 = e2.add(new Bs(t2, { dir: `col`, align: `stretch`, w: c2, pad: 1, grow: 1 }, `pop-face`, uc));
  u2.cloudIf = () => false;
  let d2 = i2.rest, f2 = i2.lore, p2 = (e3, n3, r3 = {}, a3 = l2) => {
    if (!n3) return e3.add(new G(t2, { h: 0, w: 1 }));
    let o3 = e3.add(new J(t2, {}, { px: r3.px ?? d2, weight: r3.weight ?? 500, color: r3.color ?? K.title }, r3.lh ?? i2.restLh, 0, n3));
    return o3.setWrap(a3), o3;
  }, m2 = (e3, n3) => {
    if (!i2.mau) return p2(e3, n3, { px: f2, weight: 800, color: K.body });
    let r3 = e3.add(new G(t2, { dir: `row`, align: `center`, gap: i2.gap * 1.5 }));
    return p2(r3, `◆`, { px: d2 * 0.85, weight: 800, color: W.blue500 }, l2), p2(r3, n3, { px: d2 * 1.1, weight: 800, color: K.title }, l2 - d2);
  }, h2 = (e3) => {
    i2.rule && e3.add(new G(t2, { pad: [i2.gap, 0, i2.gap, 0] })).add(new Bs(t2, { h: i2.rule }, `tip-rule`, { r: 0, fill: ng }));
  }, g2 = n2.band ?? W.sky300, _2 = r2.pinned ? u2.add(new gc(t2, { shrink: 1 }, { content: { dir: `col`, align: `stretch` }, max: () => {
    let e3 = t2.scene.scale.height / t2.k;
    return (k.narrow ? e3 * (k.short ? 0.8 : 0.72) : e3 - 16) - 2;
  } })) : null, v2 = _2 ? _2.content : u2, y2 = r2.worn ? void 0 : n2.vs, b2 = v2.add(new Bs(t2, { dir: `col`, align: `stretch`, gap: i2.mau ? a2 ? i2.py : i2.gap : 0, pad: [o2, i2.hr, i2.mau && !a2 && y2 && y2.power !== null ? 3 : 8, s2] }, `tip-head${g2}@${i2.band}`, { r: Ws.lg - 1, flat: `bottom`, fill: Ls(g2, i2.band, `#ffffff`) }));
  !r2.worn && !n2.worn && _2?.pin(b2);
  let ee2 = b2.add(new G(t2, { dir: `row`, gap: i2.cellGap, align: `center` })), x2 = v2.add(new G(t2, { dir: `col`, align: `stretch`, gap: i2.gap, pad: [6, s2, o2, s2] })), te2 = i2.cell, ne2 = ee2.add(new Wh(t2, {}, { size: te2, still: true, k: 1 }));
  ne2.slotFont(t2.fs(k.narrow ? `micro` : `microSm`)), ne2.item = n2.item, i2.mau && n2.item.qty > 1 && (ne2.count = La(n2.item.qty));
  let re2 = c2 - 2 - s2 - i2.hr, ie2 = re2 - te2 - i2.cellGap, ae2 = r2.pinned && !r2.worn ? Math.max(cc(t2), Sc(t2, `lg`), 26 * qs() / t2.k) : 0, oe2 = ie2 - ae2 - (n2.locked ? i2.lock + 6 : 0), se2 = (r2.worn || !!n2.worn) && oe2 < 6 * Is(i2.title) / t2.k, ce2 = se2 ? b2 : ee2.add(new G(t2, { dir: `col`, gap: i2.mau ? i2.gap : 4, grow: 1, align: `stretch` })), le2 = ce2.add(new G(t2, { dir: `row`, align: `center`, gap: 6, justify: `between`, pad: [0, se2 ? 0 : ae2, 0, 0] })), ue2 = le2.add(new G(t2, { dir: `row`, align: `center`, gap: 6, shrink: 1 })), de2 = ue2.add(new J(t2, { shrink: 1 }, { px: i2.title, weight: 800, color: n2.titleColor && !Uh(n2.titleColor) ? zs(n2.titleColor) : K.title }, 1.25, 0, n2.title)), fe2 = r2.worn ? new yc(t2, {}, { text: E(`ui.smith.worn`), color: W.success, soft: true }) : null;
  fe2?.tx.style({ px: i2.worn }), fe2?.measure();
  let pe2 = !!fe2 && !se2 && ie2 - ae2 - fe2.mw - 6 >= 110;
  de2.setWrap((se2 ? re2 : oe2) - (pe2 ? fe2.mw + 6 : 0)), n2.locked && (se2 ? ee2 : ue2).add(new ec(t2, i2.lock, `padlock`, W.ink500)), pe2 ? le2.add(fe2) : fe2 && ce2.add(new G(t2, { dir: `row` })).add(fe2);
  let me2 = Is(i2.kind), he2 = 1.6 * me2 / t2.k, ge2 = !se2 && ie2 - ae2 >= 8 * me2 / t2.k, _e2 = ge2 ? ce2 : b2, ve2 = ge2 ? ie2 - ae2 : re2, ye2 = _e2.add(new G(t2, { dir: `col`, align: `start`, gap: i2.mau ? i2.gap : 0, pad: [1, 0, 0, 0] })), be2 = ye2.add(new G(t2, { dir: `row`, align: `center`, gap: 0, minH: he2 + 2 })), xe2 = be2.add(new yc(t2, { minH: he2 + 2 }, { text: n2.tag.text, color: n2.tag.color, soft: true }));
  xe2.tx.style({ px: i2.tag }), i2.mau && (xe2.lay.pad = [1, i2.tagPad]), xe2.tx instanceof J && xe2.tx.setWrap(Math.max(1, ve2 - 2 * (i2.mau ? i2.tagPad : 8)));
  let Se2 = [...n2.kindRest ? [{ text: ` ${n2.kindRest}`, color: K.sub }] : [], ...n2.kindSet ? [{ text: ` · `, color: K.sub }, { text: n2.kindSet, color: W.warn }] : []];
  if (Se2.length) {
    xe2.measure(), Zh ??= document.createElement(`canvas`).getContext(`2d`), Zh.font = `500 ${Math.round(me2 * 10) / 10}px ${As}`;
    let e3 = Zh.measureText(Se2.map((e4) => e4.text).join(``)).width / t2.k;
    xe2.mw + 4 + e3 <= ve2 ? (be2.add(new G(t2, { w: 4, h: 1 })), Qh(t2, ye2, be2, Se2, me2, 500, 1.6, ve2, xe2.mw + 4)) : Qh(t2, ye2, ye2.add(new G(t2, { dir: `row`, align: `center` })), [{ ...Se2[0], text: Se2[0].text.trimStart() }, ...Se2.slice(1)], me2, 500, 1.6, ve2, 0);
  }
  let Ce2 = i2.mau && C[n2.item.id]?.kind !== `gear` && !r2.worn ? sa(n2.item.id) : 0;
  if (Ce2 > 0 && (a2 ? ce2 : b2).add(new J(t2, {}, { px: i2.title, weight: 800, color: K.title }, 1.25, 0, `${E(`ui.hoaTinh.have`)} ${D(Ce2)}`)), y2 && y2.power !== null) {
    let e3 = y2.power, n3 = e3 > 0 ? K.up : e3 < 0 ? K.down : K.body, r3 = b2.add(new G(t2, { dir: `row`, align: `center` })).add(i2.pill ? new Bs(t2, { dir: `row`, align: `center`, gap: i2.triGap[0], pad: [2, 10, 2, 8] }, `tip-chien-pill`, { r: Ws.lg, fill: `rgba(255,255,255,0.82)` }) : new G(t2, { dir: `row`, align: `center`, gap: i2.triGap[0] }));
    r3.add(new J(t2, {}, { px: i2.chien, weight: 700, color: K.sub }, 1.2, 0, E(`ui.power.short`)));
    let a3 = r3.add(new G(t2, { dir: `row`, align: `center`, gap: i2.triGap[1] }));
    e3 && a3.add(og(t2, i2.tri[0], i2.tri[1], e3 > 0, n3)), a3.add(new J(t2, {}, { px: i2.val, weight: 800, color: n3 }, 1.15, 0, D(Math.abs(e3))));
  }
  if (h2(x2), n2.bound) {
    let e3 = x2.add(new G(t2, { dir: `row`, align: `start`, gap: 4 }));
    e3.add(new G(t2, { pad: [2, 0, 0, 0], shrink: 0 })).add(new ec(t2, $s(11), `linked-rings`, W.warn)), p2(e3, E(`ui.tip.bound`), { px: f2, color: K.warn }, l2 - $s(11) - 4);
  }
  if (n2.gem) {
    let e3 = x2.add(new G(t2, { dir: `col`, align: `stretch` }));
    for (let t3 of n2.gem.rows) p2(e3, `${t3.label} ${t3.text}`, { px: i2.mods, lh: 1.45 });
    p2(x2, n2.gem.hint, { px: f2, color: K.sub });
  }
  let we2 = y2?.mods.some(Boolean) ? y2.mods : null;
  if (n2.mods.length && we2) {
    let e3 = x2.add(new G(t2, { dir: `col`, align: `stretch` }));
    n2.mods.forEach((n3, r3) => {
      let o3 = we2[r3], s3 = e3.add(new G(t2, { dir: `row`, align: `center`, gap: i2.aText, justify: a2 ? `between` : `start` })), c3 = s3.add(new J(t2, { shrink: 1 }, { px: i2.mods, weight: 700, color: K.title }, i2.modsLh, 0, n3));
      if (!o3) {
        c3.setWrap(l2);
        return;
      }
      let u3 = s3.add(sg(t2, i2, o3));
      u3.measure(), c3.setWrap(l2 - u3.mw - Math.max(i2.aText, 4));
    });
  } else n2.mods.length && p2(x2, n2.mods.join(`
`), { px: i2.mods, weight: 700, lh: i2.modsLh });
  n2.mods.length && (n2.affixes.length || n2.notes.length) && h2(x2);
  for (let e3 of n2.notes) p2(x2, e3, { px: f2, color: K.body });
  if (n2.affixes.length) {
    let e3 = x2.add(new G(t2, { dir: `col`, align: `stretch` }));
    for (let r3 of n2.affixes) {
      let n3 = e3.add(new G(t2, { dir: `row`, align: `end`, gap: 4, justify: a2 ? `between` : `start` })), o3 = n3.add(new J(t2, { shrink: 1 }, { px: i2.affix, weight: i2.mau ? 700 : 500, color: W.blue500 }, i2.affixLh, 0, r3.text)), s3 = n3.add(new J(t2, {}, { px: i2.pct, weight: 500, color: r3.ql >= 95 ? W.warn : K.sub }, i2.affixLh, 0, `${r3.ql}%`));
      s3.measure(), o3.setWrap(l2 - s3.mw - (a2 ? 8 : 4));
    }
    h2(x2);
  }
  if (n2.sockets.length) {
    let e3 = Math.max(i2.socket, Sc(t2, `lg`) || 26 * qs() / t2.k), r3 = x2.add(new G(t2, { pad: [2, 0] })).add(new bl(t2, { w: l2 }, 6));
    for (let o3 of n2.sockets) {
      let n3 = r3.add(new G(t2, { w: e3, h: e3, dir: `row`, align: `center`, justify: `center` }));
      if (!o3.gem && i2.mau) {
        n3.add(cg(t2, i2.socket, a2));
        continue;
      }
      n3.add(new Wh(t2, {}, { size: i2.socket, k: 1, still: !o3.gem, compare: false, gemHost: o3.host })).item = o3.gem ? { uid: ``, id: o3.gem, qty: 1 } : null;
    }
  }
  if (n2.procs.length && p2(x2, n2.procs.join(`
`), { color: W.warn }), n2.skills.length) {
    n2.skillsHead && p2(x2, n2.skillsHead, { px: f2, weight: 700, color: K.body });
    for (let e3 of n2.skills) {
      let n3 = e3.tone === `accent` ? W.blue500 : e3.tone === `success` ? W.success : W.warn, a3 = x2.add(new G(t2, { dir: `row`, align: `center`, gap: 8 })), o3 = i2.socket, s3 = a3.add(new ac(t2, {}, o3, false, `plain`, 1));
      s3.setIcon(e3.tip.head.icon ?? ``);
      let c3 = a3.add(new G(t2, { dir: `col`, grow: 1, align: `stretch`, gap: 2 }));
      p2(c3, e3.tip.head.title, { weight: 700, color: n3 }, l2 - o3 - 8), p2(c3, e3.summary, { px: f2, color: Ls(n3, 65, W.ink700) }, l2 - o3 - 8), r2.pinned && a3.onTap(() => eg(s3, { ...e3.tip, head: { ...e3.tip.head, sub: e3.summary } }, n3));
    }
  }
  if (n2.jade && p2(x2, n2.jade, { color: K.body }), n2.set) {
    let e3 = n2.set, r3 = k.narrow ? 26 : 30, i3 = x2.add(new G(t2, { dir: `row`, align: `center`, gap: 6, pad: [4, 0, 0, 0] }));
    i3.add(new ac(t2, {}, r3, false, `plain`, 1)).setIcon(e3.icon), p2(i3, e3.title, { weight: 700, color: W.warn }, l2 - r3 - 6);
    for (let t3 of e3.bonuses) p2(x2, t3.text, { px: f2, weight: t3.on ? 700 : 500, color: t3.on ? K.up : K.off });
    let a3 = x2.add(new bl(t2, { w: l2 }, 8, 2));
    for (let n3 of e3.pieces) a3.add(new J(t2, { maxW: l2 }, { px: f2, weight: 500, color: n3.on ? K.up : K.off }, 1.45, 0, n3.text));
  }
  if (i2.sec && (n2.req || n2.sell !== void 0 || n2.lore) && x2.add(new G(t2, { h: i2.sec, w: 1 })), n2.req && p2(x2, n2.req.text, { color: n2.req.lack ? K.down : K.body }), n2.desc && p2(x2, n2.desc, { color: K.body }), n2.uses.length) {
    let e3 = x2.add(new G(t2, { dir: `col`, align: `stretch`, gap: 1 }));
    m2(e3, E(`ui.itemInfo.uses`));
    for (let t3 of n2.uses) p2(e3, t3, { px: f2, color: K.body });
  }
  if (n2.src.length) {
    let e3 = x2.add(new G(t2, { dir: `col`, align: `stretch`, gap: 1 }));
    m2(e3, E(`ui.itemInfo.from`));
    let r3 = e3.add(new G(t2, { dir: `col`, align: `stretch`, gap: i2.mau ? i2.gap * 1.3 : 2 })), a3 = i2.srcIc, o3 = a3 + (i2.mau ? a3 * 0.35 : 5);
    for (let e4 of n2.src) {
      let n3 = r3.add(new G(t2, { dir: `row`, align: i2.mau ? `center` : `start`, gap: 0 }));
      n3.add(new G(t2, { w: o3, h: a3 + 1, pad: [1, 0, 0, 0] })).add(new ec(t2, a3, e4.icon)), p2(n3, e4.text, { px: f2, color: K.body, lh: i2.mau ? 1.3 : void 0 }, l2 - o3);
    }
  }
  if (n2.sell !== void 0 && ig === void 0) {
    let e3 = x2.add(new G(t2, { dir: `row`, align: `center`, gap: 4 }));
    p2(e3, E(`ui.tip.sell`), { color: K.sub }), e3.add(new ec(t2, i2.sell, `gems`)), p2(e3, D(n2.sell), { color: K.value, weight: 700 });
  }
  if (n2.shopPrice) {
    let e3 = x2.add(new G(t2, { dir: `row`, align: `center`, gap: 4 }));
    e3.add(new ec(t2, i2.sell, `gems`)), p2(e3, n2.shopPrice, { color: K.value }, l2 - 20);
  }
  if (n2.lore && p2(x2, n2.lore, { px: f2, color: K.sub }), r2.pinned && !r2.worn && b2.add(new sc(t2, { abs: { r: 4, y: 4 } }, () => lc(t2))), r2.pinned && r2.inline?.length) {
    u2.add(new G(t2, { pad: [0, s2] })).add(new Bs(t2, { h: 1 }, `tip-rule`, { r: 0, fill: ng }));
    let e3 = u2.add(new G(t2, { dir: `row`, justify: `center`, gap: i2.btnGap, pad: [o2, s2, o2, s2] })), n3 = Math.round(c2 * (k.narrow ? 0.66 : 0.55) / r2.inline.length);
    for (let a3 of r2.inline) e3.add(new Cc(t2, { w: n3 }, { size: k.narrow && !k.short ? `md` : `lg`, variant: `line`, text: a3.label, disabled: a3.disabled, reason: a3.tip, ...i2.mau ? { px: i2.btnPx } : {} }, () => {
      rc(), a3.run();
    }));
  }
}
function ug(e2, t2) {
  let n2 = ag(e2), r2 = new G(e2, { dir: `col`, align: `stretch`, gap: n2.btnGap, minW: n2.mau ? n2.btnW : k.narrow && !k.short ? void 0 : n2.btnW, maxW: n2.btnW * 2 }), i2 = (e3) => {
    rc(), e3.run();
  }, a2 = t2.find((e3) => e3.variant === `success` || e3.variant === `primary`) ?? (n2.mau ? t2.find((e3) => e3.icon === `compass`) : void 0), o2 = (t3) => {
    let r3 = { size: k.narrow && !k.short ? `sm` : `lg`, variant: t3 === a2 ? `gold` : `line`, text: t3.label, disabled: t3.disabled, reason: t3.tip, ink: t3.variant === `danger` ? W.danger : void 0, ...t3 === a2 && t3.icon === `compass` && { icon: `compass` }, ...n2.mau ? { px: n2.btnPx } : {} }, o3 = n2.mau ? { h: n2.btnH * (rg && k.narrow && t3 === a2 && r3.icon ? 1.25 : 1) } : {}, s3 = t3.confirm ? new xc(e2, o3, { ...r3, confirm: t3.confirm, armHint: (n3) => {
      n3 && nc(e2.scene, fc(s3), t3.confirm);
    } }, () => i2(t3)) : new Cc(e2, o3, r3, () => i2(t3));
    if (t3 === a2 && t3.icon === `two-coins` && ig !== void 0 && n2.mau) {
      let t4 = n2.btnH * 1.45, r4 = s3.add(new G(e2, { abs: { x: 0, y: t4 * 0.5 }, w: n2.btnW, dir: `row`, align: `center`, justify: `center`, gap: 3 }));
      r4.add(new ec(e2, n2.sell, `gems`)), r4.add(new J(e2, {}, { px: n2.btnPx, weight: 800, color: W.navy900 }, 1.2, 0, D(ig))), s3.lay.h = t4, s3.label.lay.dy = -t4 * 0.2;
    }
    return s3;
  }, s2 = t2.filter((e3) => e3.variant === `danger`);
  for (let e3 of [...a2 ? [a2] : [], ...t2.filter((e4) => e4 !== a2 && e4.variant !== `danger`)]) r2.add(o2(e3));
  if (s2.length) {
    if (n2.mau) {
      let t3 = r2.add(new G(e2, { dir: `col`, align: `stretch`, gap: n2.btnGap, pad: [n2.badGap, 0, 0, 0] }));
      for (let e3 of s2) t3.add(o2(e3));
    } else {
      r2.add(new G(e2, { w: 1, h: 4 }));
      for (let e3 of s2) r2.add(o2(e3));
    }
  }
  return r2;
}
function dg(e2, t2, n2, r2) {
  rg = C[n2.item.id]?.kind !== `gear` && !(r2.pinned && n2.worn), ig = r2.pinned && r2.actions?.some((e3) => e3.icon === `two-coins` && e3.variant === `primary`) ? n2.sell : void 0;
  try {
    fg(e2, t2, n2, r2);
  } finally {
    rg = false, ig = void 0;
  }
}
function fg(e2, t2, n2, r2) {
  let i2 = ag(t2), a2 = i2.cardGap, o2 = t2.scene.scale.width / t2.k;
  e2.lay = { dir: `row`, align: `start`, gap: i2.colGap };
  let s2 = e2.add(new G(t2, { dir: `row`, align: `stretch`, gap: a2 })), c2 = r2.actions?.filter((e3) => !e3.inline) ?? [], l2 = r2.actions?.filter((e3) => e3.inline), u2 = r2.pinned && c2.length ? e2.add(ug(t2, c2)) : null;
  u2?.measure();
  let d2 = o2 - (rg && i2.mau && k.narrow ? 25 : 16) - (u2 ? u2.mw + i2.colGap : 0), f2 = Math.min($h(), d2), p2 = r2.pinned && n2.worn ? jm(n2.worn, { compare: false }) : null, m2 = p2 ? Math.min(f2, (d2 - a2) / 2) : f2, h2 = (e3, n3) => lg(s2.add(new G(t2, { dir: `col`, align: `stretch`, w: m2 })), t2, e3, { pinned: r2.pinned, worn: n3, inline: n3 ? void 0 : l2 });
  p2 && h2(p2, true), h2(n2, false);
}
var pg = () => $h();
function mg(e2, t2, n2, r2 = {}) {
  let i2 = jm(n2.item, { compare: n2.compare, shop: r2.shop, gemHost: n2.gemHost });
  if (!i2) return null;
  let a2 = t2 instanceof G ? fc(t2) : t2, o2 = n2.item.id, s2 = n2.short ?? (sa(o2) > 0 ? 0 : 1), c2 = n2.actions ?? (!r2.shop && sa(o2) > 0 ? Gl(o2) : void 0), l2 = !r2.shop && s2 > 0 && Bh(o2) ? [...c2 ?? [], { label: E(`ui.kit.quickBuy`), icon: `treasure-pavilion`, variant: `primary`, run: () => void $i(() => import("../shared/shopAsk.v2.js").then((t3) => t3.quickBuy(e2, a2, o2, s2)), []) }] : c2, u2 = null, d2 = 1, f2 = $h(), p2 = () => {
    let t3 = d2, n3 = e2.scale.width / t3, r3 = e2.scale.height / t3, o3 = u2?.mw ?? f2, s3 = u2?.mh ?? 0, c3 = a2.x / t3, l3 = a2.y / t3, p3 = (a2.x + a2.w) / t3, m2 = (a2.y + a2.h) / t3, h2 = 14 * qs() / t3, g2 = Math.max(8, 8 * qs() / t3), _2 = (e3) => Math.max(g2, Math.min(e3, r3 - g2 - s3));
    if (i2.worn) return { x: Math.max(g2, (n3 - o3) / 2), y: _2((r3 - s3) / 2) };
    let v2 = p3 + h2 + o3 <= n3 - g2, y2 = c3 - h2 - o3 >= g2;
    return v2 || y2 ? { x: v2 ? p3 + h2 : c3 - h2 - o3, y: _2(l3) } : { x: Math.max(g2, Math.min((c3 + p3) / 2 - o3 / 2, n3 - g2 - o3)), y: m2 + h2 + s3 <= r3 - g2 ? m2 + h2 : l3 - h2 - s3 >= g2 ? l3 - h2 - s3 : _2(l3) };
  };
  return dc(e2, { get x() {
    return (p2().x + (u2?.mw ?? f2) / 2) * d2;
  }, get y() {
    return (p2().y - 6) * d2;
  }, w: 0, h: 0 }, (e3, t3) => {
    u2 = e3, d2 = t3.k, dg(e3, t3, i2, { pinned: true, actions: l2 });
  }, f2, { over: t2 instanceof G ? t2.root : void 0 });
}
export { Om as $, fd as $n, Xl as $r, Qf as $t, lh as A, Cf as An, lu as Ar, Lp as At, Ah as B, zd as Bn, du as Br, ip as Bt, sh as C, If as Cn, ku as Cr, Jp as Ct, Gm as D, Nf as Dn, Eu as Dr, Bp as Dt, Ph as E, mf as En, Nu as Er, Hp as Et, yh as F, Wd as Fn, Zl as Fr, lp as Ft, Xm as G, qd as Gn, Ql as Gr, Ep as Gt, wh as H, Rd as Hn, uu as Hr, kp as Ht, $m as I, jd as In, gu as Ir, rp as It, Fm as J, rd as Jn, hu as Jr, jp as Jt, Mm as K, id as Kn, au as Kr, Mp as Kt, Ch as L, Vd as Ln, _u as Lr, sp as Lt, Bh as M, $d as Mn, ou as Mr, up as Mt, Ym as N, Ud as Nn, eu as Nr, Kf as Nt, hh as O, Bf as On, tu as Or, Vp as Ot, bh as P, Zd as Pn, ru as Pr, cp as Pt, Lm as Q, bd as Qn, Yl as Qr, Zf as Qt, uh as R, Yd as Rn, iu as Rr, op as Rt, Qm as S, Rc as Si, kf as Sn, Iu as Sr, Wp as St, th as T, wf as Tn, Au as Tr, xm as Tt, Mh as U, Md as Un, pu as Ur, Ap as Ut, ch as V, Pd as Vn, fu as Vr, tp as Vt, Sh as W, Jd as Wn, mu as Wr, Tp as Wt, Rm as X, yd as Xn, ql as Xr, Op as Xt, Im as Y, gd as Yn, Kl as Yr, Sp as Yt, zm as Z, Ad as Zn, Jl as Zr, dp as Zt, Rh as _, il as _i, Rf as _n, Cu as _r, Dm as _t, Hh as a, jl as ai, Yf as an, cd as ar, vm as at, Ih as b, dl as bi, Pf as bn, vu as br, qp as bt, _h as c, Ol as ci, hf as cn, Xu as cr, dm as ct, Bm as d, ml as di, Af as dn, Bu as dr, Em as dt, Pl as ei, mp as en, _d as er, Kp as et, ah as f, ll as fi, Df as fn, qu as fr, Gp as ft, Lh as g, cl as gi, tf as gn, Mu as gr, Yp as gt, rh as h, _l as hi, Lf as hn, yu as hr, um as ht, mg as i, Vl as ii, Jf as in, Td as ir, ym as it, Vh as j, Sf as jn, nu as jr, qf as jt, ih as k, ff as kn, $l as kr, Fp as kt, oh as l, bl as li, yf as ln, Zu as lr, hm as lt, Zm as m, gl as mi, _f as mn, Ru as mr, cm as mt, Jh as n, Ul as ni, gp as nn, Dd as nr, mm as nt, Fh as o, Ml as oi, vf as on, hd as or, Tm as ot, Nh as p, vl as pi, Mf as pn, Yu as pr, tm as pt, Pm as q, nd as qn, cu as qr, Dp as qt, pg as r, Gl as ri, hp as rn, Od as rr, lm as rt, gh as s, Nl as si, bf as sn, Ed as sr, gm as st, Wh as t, Fl as ti, $f as tn, wd as tr, Up as tt, dh as u, yl as ui, nf as un, Ju as ur, sm as ut, xh as v, ul as vi, zf as vn, xu as vr, om as vt, Vm as w, Ef as wn, Fu as wr, bm as wt, Eh as x, Zc as xi, sf as xn, Lu as xr, nm as xt, nh as y, sl as yi, rf as yn, Su as yr, Xp as yt, mh as z, Bd as zn, su as zr, ap as zt };
export { jm as localItemTooltip, mg as localShowItemTooltip };
