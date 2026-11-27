// Thiên Kiếp Lục — src/game/data/item.kd.js
const __vite__mapDeps = () => [];
import { r as e } from "../core/rolldownRuntime.kd.js";
import { $ as t, U as n, V as r, at as i, rt as a, tt as o } from "../core/client.kd.js";
import { u as s } from "../core/notices.kd.js";
import { Z as c, at as l, ct as u, dt as d, fn as f, ft as p, lt as m, mt as h, ot as g, rt as _, st as v, ut as y, wt as ee } from "./nguyenThan.kd.js";
import { n as te } from "../engine/geometry.kd.js";
import { $c as b, Al as x, Am as S, As as ne, Bl as C, Br as re, Cg as ie, Ds as ae, Fc as oe, Fr as se, Fu as ce, Hc as le, Hr as ue, Ia as de, Iu as fe, Jc as pe, Kc as me, Kl as he, Kp as ge, Ls as _e, Ma as ve, Na as ye, Oa as be, Pa as xe, Pc as w, Qi as Se, Ql as Ce, Qs as T, Ri as we, Rp as Te, Rr as Ee, Rt as De, Sa as Oe, St as ke, Ta as Ae, Tg as je, Tn as Me, Up as Ne, Vc as Pe, Vi as Fe, Wc as Ie, Wo as Le, Wp as Re, Xl as ze, Xp as Be, Zi as Ve, Zn as He, _f as Ue, _n as We, am as Ge, an as Ke, as as qe, au as Je, cg as Ye, cl as Xe, cu as Ze, dg as Qe, dl as $e, ds as et, ea as tt, em as nt, fl as rt, h as it, hg as at, hl as ot, ho as st, ic as ct, io as lt, jl as ut, kg as dt, ll as ft, m as pt, ma as mt, mm as ht, nl as gt, no as _t, nu as vt, oa as yt, oc as bt, os as xt, pg as St, ps as Ct, qc as wt, rf as Tt, ro as Et, sl as Dt, sm as Ot, sn as E, su as kt, t as At, tc as jt, tm as Mt, to as Nt, vt as Pt, wa as Ft, wc as It, xa as Lt, yf as Rt, yg as zt, zl as Bt, zr as Vt, zu as Ht } from "./maps.kd.js";
import { $ as Ut, $r as Wt, Ar as Gt, C as Kt, Cl as qt, Ct as Jt, Ea as Yt, F as Xt, Gi as Zt, Gn as Qt, Gr as $t, H as en, Ki as tn, Li as nn, Lr as rn, Lt as an, Mf as on, N as sn, Oa as cn, Oi as ln, Pr as un, Rr as dn, Sa as fn, Uf as pn, Ur as mn, V as hn, Vn as gn, Xa as _n, Yr as vn, _l as yn, _r as bn, bc as xn, cr as Sn, dr as Cn, ea as wn, ei as Tn, et as En, hr as Dn, ia as On, jf as kn, ji as An, ln as jn, n as Mn, na as Nn, nt as Pn, oo as Fn, pc as In, ra as Ln, rt as Rn, t as D, u as zn, ui as Bn, us as Vn, vc as Hn, wi as Un, xi as Wn, xn as Gn, xt as Kn, yn as qn, zr as Jn } from "./tongVan.kd.js";
import { D as Yn, E as Xn, F as Zn, L as Qn, O as $n, P as er, a as tr } from "./contentRef.kd.js";
import { $r as nr, Cc as rr, Dl as ir, Is as ar, Jc as or, Kc as sr, Lr as cr, Mc as lr, Ml as ur, Oc as dr, Ol as fr, Rc as pr, Sc as mr, Sn as hr, Vr as gr, Xs as _r, Ys as vr, Zs as yr, _c as br, _t as xr, cu as Sr, di as Cr, dl as wr, dr as Tr, fa as Er, fl as Dr, fr as Or, gl as kr, gu as Ar, hi as jr, ic as Mr, iu as Nr, jt as Pr, lu as Fr, mc as Ir, oc as Lr, pc as Rr, pi as zr, pl as Br, pr as Vr, rc as Hr, ri as Ur, so as Wr, tc as Gr, ua as Kr, vc as qr, ya as Jr, zc as Yr, zl as Xr } from "./tinhVuc.kd.js";
import { L as Zr, h as Qr, z as $r } from "./traits.kd.js";
import { $r as ei, Er as ti, Gt as ni, Kt as ri, Li as ii, Or as ai, Qr as oi, Ri as si, Xa as ci, Yn as li, at as ui, br as di, d as fi, dr as pi, ei as mi, g as hi, gr as gi, hn as _i, hr as vi, ht as yi, ir as bi, jr as xi, ki as Si, mn as Ci, rr as wi, u as Ti, vr as Ei, vt as Di, xi as Oi } from "./activityDrops.kd.js";
import { M as ki, T as Ai, g as ji, h as Mi, j as Ni, m as Pi, p as Fi, t as Ii } from "./tuTam.kd.js";
import { K as Li } from "./liveContent.kd.js";
import { M as Ri, c as zi, m as Bi } from "./thiDau.kd.js";
import { M as Vi, S as Hi, _ as Ui, h as Wi, n as Gi, p as Ki, z as qi } from "./hoangLang.kd.js";
import { D as Ji, M as Yi, S as Xi, T as Zi, w as Qi, x as $i } from "../ui/lines.kd.js";
import { i as ea, n as ta, o as na, r as ra } from "./artIndex.kd.js";
import { t as ia } from "../core/preloadHelper.kd.js";
import { _ as O, c as aa, d as k, f as oa, i as sa, l as ca, n as A, r as la, s as ua, v as j, y as da } from "../core/t.kd.js";
import { c as fa, i as pa, l as ma, r as M, t as N, u as ha } from "../core/session.js";
import { C as ga, S as _a, d as va, o as ya, x as ba } from "../network/track.kd.js";
import { a as xa, r as Sa } from "../core/store.kd.js";
import { c as Ca, d as wa, u as Ta } from "../core/uiScale.kd.js";
import { a as Ea } from "../screens/gate.kd.js";
import { t as Da } from "./activityArt.kd.js";
import { y as Oa } from "../hud/social.kd.js";
import { a as P, d as F, f as I, l as ka, p as L, s as Aa, u as ja } from "../core/windows.kd.js";
import { $ as Ma, L as Na, Q as Pa, X as Fa, _t as Ia, at as La, b as Ra, et as za, ft as Ba, ht as Va, j as Ha, k as Ua, lt as Wa, nt as Ga, ot as Ka, p as qa, st as R, tt as Ja, v as Ya, x as Xa, y as Za } from "../hud/dmgRank.kd.js";
import { n as Qa, t as z } from "./names.kd.js";
import { a as $a, n as eo, o as to, s as no, t as ro } from "./shared.kd.js";
import { a as B } from "../core/indexClient.kd.js";
import { g as io, h as V, j as ao, m as oo, n as so, s as co } from "./reward.kd.js";
import { $n as lo, A as uo, Ao as fo, At as po, Bo as mo, D as ho, Dt as go, E as _o, Eo as vo, F as yo, Fn as bo, Gn as xo, Gr as So, Gt as Co, H as wo, I as To, Ia as Eo, Io as Do, Jo as Oo, Kr as ko, Lt as Ao, Ma as jo, Mo, N as No, O as Po, P as Fo, Pn as Io, Po as Lo, Qo as Ro, R as zo, Ra as Bo, Rn as Vo, St as Ho, Tt as Uo, Un as Wo, V as Go, Wo as Ko, Zo as qo, Zr as Jo, _t as Yo, a as Xo, ar as Zo, er as Qo, ft as $o, gn as es, ht as ts, is as ns, ja as rs, jo as is, jt as as, kt as os, mt as ss, ns as cs, o as H, or as ls, pt as us, qo as ds, qr as fs, sr as ps, ts as ms, ut as hs, vt as gs, wa as _s, wo as vs, yt as ys, za as bs } from "../network/net.kd.js";
import { i as xs, r as Ss, t as Cs } from "../engine/dpr.js";
import { h as ws } from "../hud/faces.kd.js";
import { C as U, _ as Ts, a as Es, c as Ds, d as Os, g as ks, h as As, l as js, m as Ms, n as Ns, r as Ps, u as Fs, v as Is, x as Ls } from "../ui/copy.kd.js";
import { M as Rs } from "../core/assets.kd.js";
import { t as zs } from "../engine/phaser.kd.js";
import { E as Bs, F as Vs, L as Hs, M as Us, P as Ws, Q as Gs, V as Ks, Z as W, c as qs, dt as Js, et as G, i as Ys, n as Xs, nt as Zs, r as K, s as Qs, st as $s, tt as ec, ut as tc, v as nc, z as rc } from "../ui/node.kd.js";
import { r as ic } from "../ui/parts.kd.js";
import { r as ac } from "../engine/canvasFilter.kd.js";
import { D as oc, M as sc, m as cc, v as lc } from "../ui/layout.kd.js";
import { I as q, M as J, O as uc, S as dc, _ as fc, c as pc, h as mc, k as hc, m as gc, n as _c, o as vc, s as yc, t as bc, u as xc } from "../ui/pop.kd.js";
import { a as Sc, c as Cc, d as wc, n as Tc, r as Ec, u as Dc } from "../ui/scroll.kd.js";
import { A as Oc, _ as kc, i as Ac, k as jc, t as Mc, y as Nc } from "../ui/controls.kd.js";
import { C as Pc, c as Fc, i as Ic, r as Lc, v as Rc, w as zc, y as Bc } from "../ui/tipModel.kd.js";
import { i as Vc, n as Y, t as Hc } from "../ui/pct.kd.js";
var X = e(zs(), 1), Uc = () => j.touch && j.narrow, Wc = typeof navigator > `u` ? null : navigator.virtualKeyboard ?? null, Z = null, Gc = { position: `fixed`, left: `0px`, top: `0px`, width: `1px`, height: `1px`, opacity: `0`, border: `0`, padding: `0`, margin: `0`, outline: `none`, boxShadow: `none`, flex: ``, background: `transparent`, color: `transparent`, caretColor: `transparent`, fontSize: `16px`, pointerEvents: `none`, zIndex: `1`, borderRadius: `0` }, Kc = { position: `static`, width: `auto`, height: `40px`, opacity: `1`, border: `1.5px solid ${W.gold500}`, padding: `0 10px`, margin: `0`, outline: `none`, flex: `1 1 0`, minWidth: `0`, background: `#ffffff`, color: W.ink900, caretColor: W.ink900, fontSize: `16px`, fontWeight: `700`, fontFamily: Gs, pointerEvents: `auto`, borderRadius: `${Zs.md}px`, boxShadow: `inset 0 2px 3px ${tc(0.16)}` };
function qc() {
  if (Z) return Z;
  let e2 = document.createElement(`div`), t2 = document.createElement(`span`), n2 = document.createElement(`button`);
  Object.assign(e2.style, { position: `fixed`, left: `0`, right: `0`, top: `0`, display: `none`, alignItems: `center`, gap: `8px`, zIndex: `60`, boxSizing: `border-box`, padding: `8px max(10px, env(safe-area-inset-right)) 8px max(10px, env(safe-area-inset-left))`, background: `#ffffff`, borderRadius: `10px 10px 0 0`, boxShadow: `0 -4px 14px ${tc(0.18)}`, fontFamily: Gs, touchAction: `manipulation` }), Object.assign(t2.style, { flex: `0 1 auto`, maxWidth: `38%`, height: `30px`, lineHeight: `30px`, padding: `0 11px`, borderRadius: `999px`, background: `#ffffff`, color: W.navy900, fontSize: `11.5px`, fontWeight: `700`, whiteSpace: `nowrap`, overflow: `hidden`, textOverflow: `ellipsis`, boxShadow: `0 2px 0 ${W.navy200}, 0 1px 5px ${tc(0.14)}` }), Object.assign(n2.style, { flex: `0 0 auto`, height: `40px`, minWidth: `76px`, padding: `0 4px`, color: W.navy900, fontFamily: Gs, fontSize: `13px`, fontWeight: `800`, whiteSpace: `nowrap`, background: `transparent`, borderStyle: `solid`, borderWidth: `0 14px`, borderImage: `url(${ta(`ui/btn-primary`)}) 0 40 fill / 0 14px`, cursor: `pointer` }), n2.type = `button`, e2.append(t2, n2);
  for (let t3 of [`pointerdown`, `mousedown`]) e2.addEventListener(t3, (e3) => {
    e3.target !== Q && e3.preventDefault();
  });
  return n2.addEventListener(`click`, () => {
    if (!$) return;
    let e3 = Zc;
    $.enter(), Zc === e3 && Q?.blur();
  }), document.body.appendChild(e2), Z = { box: e2, chip: t2, ok: n2 };
}
var Jc = () => Z && Z.box.style.display !== `none` ? Z.box.offsetHeight : 0;
function Yc() {
  if (!Z || Z.box.style.display === `none`) return;
  let e2 = typeof visualViewport > `u` || !visualViewport ? 0 : visualViewport.offsetTop;
  Z.box.style.top = `${Math.round(e2 + da.vv - Z.box.offsetHeight)}px`;
}
var Q = null, $ = null;
function Xc(e2) {
  $ !== e2 && ($?.lose(), $ = e2);
}
var Zc = 0, Qc = /* @__PURE__ */ new Set();
function $c() {
  if (Q) return Q;
  Q = document.createElement(`input`), Q.type = `text`, Q.setAttribute(`autocomplete`, `off`), Q.setAttribute(`autocapitalize`, `off`), Q.setAttribute(`autocorrect`, `off`), Q.spellcheck = false, Q.setAttribute(`enterkeyhint`, `done`), Object.assign(Q.style, Gc), Q.addEventListener(`keydown`, (e3) => {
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
    (t3.clientX < n2.x || t3.clientY < n2.y || t3.clientX > n2.x + n2.w || t3.clientY > n2.y + n2.h) && (e2 = Zc);
  }, { capture: true });
  let t2 = () => {
    let t3 = e2;
    e2 = -1, t3 >= 0 && $ && Zc === t3 && Q.blur();
  };
  for (let e3 of [`touchend`, `touchcancel`, `mouseup`]) addEventListener(e3, t2);
  return Q;
}
var el = `kd-modern:ui:caret`, tl = `kd-modern:ui:sel`, nl = `#8390ab`;
function rl(e2) {
  for (let [t2, n2] of [[el, W.ink900], [tl, W.blue500]]) {
    if (e2.textures.exists(t2)) continue;
    let r2 = e2.textures.createCanvas(t2, 4, 4);
    r2.context.fillStyle = n2, r2.context.fillRect(0, 0, 4, 4), r2.refresh();
  }
}
var il = (e2, t2, n2, r2, i2, a2) => {
  e2.roundRect(t2, n2, r2, i2, Math.max(0, Math.min(a2, r2 / 2, i2 / 2)));
};
function al(e2, t2, n2, r2, i2 = Zs.md) {
  let a2 = `kd-modern:ui:well2${n2 ? `F` : ``}${r2 ? `B` : ``}${i2 === Zs.md ? `` : `r${i2.toFixed(1)}`}@${t2.toFixed(3)}`, o2 = Math.max(8, i2), s2 = Math.ceil(2 * t2) + 1, c2 = s2 + Math.ceil(o2 * t2), l2 = Math.ceil(o2 * t2) * 2 + 4, u2 = l2 + s2 * 2;
  if (e2.textures.exists(a2)) return { key: a2, pad: s2, e: c2 };
  let d2 = e2.textures.createCanvas(a2, u2, u2), f2 = d2.context, p2 = i2 * t2;
  f2.clearRect(0, 0, u2, u2);
  let m2 = 1.5 * t2;
  f2.fillStyle = n2 ? W.gold500 : `#a9c0e2`, f2.beginPath(), il(f2, s2 - m2, s2 - m2, l2 + 2 * m2, l2 + 2 * m2, p2 + m2), f2.fill(), f2.fillStyle = r2 ? W.rose500 : `#ffffff`, f2.beginPath(), il(f2, s2, s2, l2, l2, p2), f2.fill();
  let h2 = s2 + t2, g2 = l2 - 2 * t2, _2 = p2 - t2;
  return r2 && (f2.fillStyle = `#ffffff`, f2.beginPath(), il(f2, h2, h2, g2, g2, _2), f2.fill()), f2.save(), f2.beginPath(), il(f2, h2, h2, g2, g2, _2), f2.clip(), f2.fillStyle = `rgba(20, 30, 60, 0.06)`, f2.beginPath(), il(f2, h2, h2, g2, g2, _2), il(f2, h2 + t2, h2 + t2, g2 - 2 * t2, g2 - 2 * t2, _2 - t2), f2.fill(`evenodd`), f2.shadowColor = `rgba(20, 30, 60, 0.16)`, f2.shadowBlur = 3 * t2, f2.shadowOffsetY = 2 * t2, f2.fillStyle = `#000`, f2.beginPath(), f2.rect(h2 - 40 * t2, h2 - 40 * t2, g2 + 80 * t2, g2 + 80 * t2), il(f2, h2, h2, g2, g2, _2), f2.fill(`evenodd`), f2.restore(), d2.refresh(), { key: a2, pad: s2, e: c2 };
}
var ol = class extends K {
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
    let e2 = this.k, t2 = al(this.scene, e2, this.st.focus, this.st.bad), n2 = Math.round(this.w * e2) + t2.pad * 2, r2 = Math.round(this.h * e2) + t2.pad * 2;
    this.ns?.texture.key === t2.key ? this.ns.setSize(n2, r2) : (this.ns?.destroy(), this.ns = this.scene.add.nineslice(-t2.pad, -t2.pad, t2.key, void 0, n2, r2, t2.e, t2.e, t2.e, t2.e).setOrigin(0, 0), this.c.addAt(this.ns, 0));
  }
}, sl = class extends K {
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
    this.sync(), Z?.box.style.display === `flex` ? Yc() : j.touch && da.vv !== this.vvSeen && (this.vvSeen = da.vv, this.lift());
  };
  onResize = () => {
    this.scene.time.delayedCall(150, () => this.lift());
  };
  constructor(e2, t2, n2 = {}) {
    let r2 = n2.size ?? `md`, i2 = j.touch, a2 = j.narrow, o2 = r2 === `sm`, s2 = o2 ? a2 ? 30 : 36 : a2 ? 34 : 40, c2 = n2.h ?? (i2 && r2 !== `lg` ? s2 * Ks() * e2.tz / e2.k : o2 ? 28 : r2 === `lg` ? 48 : 38);
    super(e2, { h: c2, minW: 40, ...t2 }), this.o = n2, rl(this.scene), this.face = this.add(new ol(e2, { abs: { x: 0, y: 0 } })), n2.bare && (this.face.shown = false);
    let l2 = n2.icon ? this.add(new ic(e2, cc(e2, o2 ? 13 : 16), n2.icon, W.navy400)) : null;
    if (this.padL = n2.padX ?? (l2 ? o2 ? i2 ? 30 : 28 : 34 : o2 ? i2 ? 10 : 8 : 12), this.padR = n2.padX ?? (o2 ? i2 ? 10 : 8 : 12), this.padEnd = this.padR, n2.count) {
      let t3 = n2.count.px ?? e2.fs(`xs`);
      this.cnt = this.scene.add.text(0, 0, ``, { fontFamily: Gs, fontSize: `${t3}px`, fontStyle: `700`, color: G.sub }).setOrigin(1, 0.5), this.padR += q(`700 ${t3}px ${Gs}`, `${n2.count.max}/${n2.count.max}`) / e2.k + 8;
    }
    l2 && (l2.lay.abs = { x: o2 ? 8 : 11, y: (c2 - l2.lay.h) / 2 }), this.px = n2.px ?? e2.fs(n2.fs ?? (o2 ? `sm` : r2 === `lg` ? `xl` : `md`)), this.weight = n2.weight ?? 700, this.font = `${Qs(this.weight)} ${this.px}px ${Gs}`, this.tp = Math.ceil(2 * Ks());
    let u2 = this.scene, d2 = { fontFamily: Gs, fontSize: `${this.px}px`, fontStyle: String(this.weight), color: W.ink900, padding: { x: this.tp, y: this.tp } };
    this.sel = u2.add.image(0, 0, tl).setOrigin(0, 0).setVisible(false), this.under = u2.add.image(0, 0, el).setOrigin(0, 0).setVisible(false), this.txt = u2.add.text(0, 0, ``, d2).setOrigin(0, 0), this.selTxt = u2.add.text(0, 0, ``, { ...d2, color: `#ffffff` }).setOrigin(0, 0).setVisible(false), this.caret = u2.add.image(0, 0, el).setOrigin(0, 0).setVisible(false), n2.ink && this.caret.setTexture(`__WHITE`).setTint(X.Display.Color.HexStringToColor(n2.ink[0]).color), this.c.add([this.sel, this.under, this.txt, this.selTxt, this.caret]), this.cnt && this.c.add(this.cnt), this.v = n2.value ?? ``, this.face.set(false, !!n2.invalid), this.c.setInteractive(new X.Geom.Rectangle(0, 0, 1, 1), X.Geom.Rectangle.Contains), this.c.on(X.Input.Events.GAMEOBJECT_POINTER_DOWN, (e3, t3, n3, r3) => {
      if (this.root.onPointerDown?.(), r3.stopPropagation(), this.o.disabled) return;
      let i3 = this.indexAt(t3);
      this.o.selectAll && $ !== this ? this.focus(0, this.v.length) : this.focus(i3, i3), !e3.wasTouch && !this.o.selectAll && (this.dragFrom = i3), e3.wasTouch && this.scene.time.delayedCall(500, () => {
        e3.isDown && $ === this && this.paste();
      });
    }), this.c.on(X.Input.Events.GAMEOBJECT_POINTER_UP, () => {
      $ !== this && !this.o.disabled && this.focus(), this.dragFrom = -1;
    }), u2.input.on(X.Input.Events.POINTER_MOVE, this.onMove, this), Qc.add(this), this.c.once(X.GameObjects.Events.DESTROY, () => {
      this.dead = true, Qc.delete(this), u2.input?.off(X.Input.Events.POINTER_MOVE, this.onMove, this);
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
      this.px = e2, this.font = `${Qs(this.weight)} ${e2}px ${Gs}`;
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
    let n2 = $c();
    Zc++, Xc(this), n2.maxLength = this.o.maxlength ?? 524288, n2.inputMode = this.o.numeric ? `numeric` : `text`, n2.value !== this.v && (n2.value = this.v);
    let r2 = Uc();
    this.dock(r2), this.place(), n2.focus({ preventScroll: true });
    try {
      n2.setSelectionRange(e2, t2);
    } catch {
    }
    if (this.face.set(true, !!this.o.invalid), this.scene.events.off(X.Scenes.Events.UPDATE, this.onUpdate), this.scene.events.on(X.Scenes.Events.UPDATE, this.onUpdate), this.blink?.remove(), this.blink = xs() ? null : this.scene.time.addEvent({ delay: 530, loop: true, callback: () => this.caret.setVisible(!this.caret.visible && this.a === this.b) }), this.scene.scale.off(`resize`, this.onResize), j.touch && !r2) {
      for (let e3 of [350, 700]) this.scene.time.delayedCall(e3, () => this.lift());
      this.scene.scale.on(`resize`, this.onResize);
    }
    this.sync(true);
  }
  dock(e2) {
    let t2 = Q;
    if (Wc && (Wc.overlaysContent = e2), !e2) {
      t2.parentElement !== document.body && document.body.appendChild(t2), Object.assign(t2.style, Gc), Z && (Z.box.style.display = `none`);
      return;
    }
    let n2 = qc();
    t2.parentElement !== n2.box && n2.box.insertBefore(t2, n2.ok), Object.assign(t2.style, Kc), t2.style.textAlign = this.o.align === `center` ? `center` : `left`, this.barLabel = this.o.barLabel ?? ``, n2.ok.textContent = this.o.barOk ?? O(`ui.kit.confirm`), n2.box.style.display = `flex`;
    let r2 = (this.o.placeholder ?? ``).split(` · `), i2 = t2.clientWidth - 20;
    for (; r2.length > 1 && i2 > 0 && q(`700 16px "M PLUS Rounded 1c", system-ui, sans-serif`, r2.join(` · `)) > i2; ) r2.pop();
    t2.placeholder = r2.join(` · `), Yc();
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
        let e2 = Tc.get(this.lifted.c);
        e2 ? e2(0) : this.lifted.c.y = this.lifted.y, this.lifted = null;
      }
      !this.dead && this.c.active && this.scene?.sys?.displayList && (this.face.set(false, !!this.o.invalid), this.caret.setVisible(false), this.a = this.b = this.v.length, this.draw(), this.o.onBlur?.(this.v));
    }
  }
  enter() {
    this.o.onEnter?.(this.v);
  }
  tab(e2) {
    let t2 = Dc(this), n2 = (e3) => {
      for (; e3; e3 = e3.parent) if (!e3.shown) return false;
      return true;
    }, r2 = [...Qc].filter((e3) => e3 === this || !e3.o.disabled && e3.c.active && n2(e3) && Dc(e3) === t2 && wc(e3).w > 0);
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
    let e2 = wc(this), t2 = this.scene.game.canvas.getBoundingClientRect(), n2 = t2.width / this.scene.game.canvas.width;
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
    let t2 = this.c.getWorldTransformMatrix(), n2 = wc(this), r2 = this.indexAt((e2.x - n2.x) / Math.max(0.01, t2.scaleX));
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
    Cc(this);
    let e2 = this.cssRect(), t2 = Math.min(da.h, da.vv) - 8;
    if (e2.y + e2.h <= t2) return;
    let n2 = Dc(this), r2 = Tc.get(n2);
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
    this.txt.setText(a2).setColor(n2 ? this.o.ink?.[1] ?? nl : this.o.ink?.[0] ?? W.ink900).setFontStyle(String(n2 ? 600 : this.weight));
    let o2 = n2 ? 0 : q(this.font, this.v.slice(0, this.b));
    o2 - this.shift > t2 - 2 && (this.shift = o2 - t2 + 2), o2 - this.shift < 0 && (this.shift = Math.max(0, o2)), (n2 || q(this.font, a2) <= t2) && (this.shift = 0);
    let s2 = this.shift ? 0 : this.offX(t2, a2), c2 = Math.round(this.padL * e2 + s2), l2 = this.txt.height, u2 = Math.round((this.h * e2 - l2) / 2), d2 = this.shift ? this.shift + r2 : 0, f2 = t2 - s2 + (this.shift ? 0 : r2);
    this.txt.setPosition(c2 - this.shift - r2, u2).setCrop(d2, 0, f2, l2);
    let p2 = Math.round(this.px * 1.25), m2 = Math.round((this.h * e2 - p2) / 2);
    if (this.caret.setPosition(Math.round(c2 + o2 - this.shift), m2).setDisplaySize(Math.max(1, Math.round(Cs)), p2), i2 || this.caret.setVisible(false), this.a !== this.b && i2) {
      let n3 = q(this.font, this.v.slice(0, this.a)) - this.shift, i3 = q(this.font, this.v.slice(0, this.b)) - this.shift, a3 = Math.max(0, n3), o3 = Math.min(t2 - s2, i3), d3 = Math.round(this.px * 1.45);
      this.sel.setVisible(o3 > a3).setPosition(c2 + a3, Math.round((this.h * e2 - d3) / 2)).setDisplaySize(Math.max(1, o3 - a3), d3), this.selTxt.setText(this.v).setVisible(o3 > a3).setPosition(this.txt.x, u2).setCrop(a3 + this.shift + r2, 0, Math.max(1, o3 - a3), l2);
    } else this.sel.setVisible(false), this.selTxt.setVisible(false);
    if (this.comp && i2 && this.comp[1] > this.comp[0]) {
      let n3 = q(this.font, this.v.slice(0, this.comp[0])) - this.shift, r3 = q(this.font, this.v.slice(0, this.comp[1])) - this.shift;
      this.under.setVisible(true).setPosition(c2 + Math.max(0, n3), Math.round((this.h * e2 + p2) / 2)).setDisplaySize(Math.max(1, Math.min(t2, r3) - Math.max(0, n3)), Math.max(1, Math.round(Cs)));
    } else this.under.setVisible(false);
  }
}, cl = (e2, t2, n2) => Math.min(n2, Math.max(t2, Math.round(e2))), ll = (e2) => parseInt(e2, 10), ul = (e2, t2, n2) => Math.min(1, Math.max(0, (e2 - t2) / (n2 - t2 || 1))), dl = (e2, t2, n2, r2) => {
  let i2 = t2 + Math.round(Math.min(1, Math.max(0, e2)) * (n2 - t2) / (r2 || 1)) * (r2 || 1);
  return Math.min(n2, Math.max(t2, Number(i2.toFixed(6))));
}, fl = (e2, t2, n2, r2, i2, a2) => {
  e2.roundRect(t2, n2, r2, i2, Math.max(0, Math.min(a2, r2 / 2, i2 / 2)));
}, pl = (e2, t2, n2, r2, i2, a2) => {
  e2.beginPath(), fl(e2, t2, n2, r2, i2, a2);
}, ml = (e2, t2, n2, r2) => {
  e2.beginPath(), e2.arc(t2, n2, Math.max(0, r2), 0, Math.PI * 2);
};
function hl(e2, t2, n2, r2, i2, a2) {
  e2.save(), e2.beginPath(), n2(), e2.clip(), e2.shadowColor = a2, e2.shadowBlur = i2 * t2, e2.shadowOffsetY = r2 * t2, e2.fillStyle = `#000`;
  let o2 = e2.canvas.width, s2 = e2.canvas.height;
  e2.beginPath(), e2.rect(-o2, -s2, o2 * 3, s2 * 3), n2(), e2.fill(`evenodd`), e2.restore();
}
function gl(e2) {
  let { width: t2, height: n2 } = e2.canvas, r2 = e2.getImageData(0, 0, t2, n2);
  ac(r2.data, `saturate(0.2)`), e2.putImageData(r2, 0, 0);
}
function _l(e2) {
  e2.root.dirty();
}
var vl = class extends J {
  fs;
  font;
  ww = 0;
  lhe;
  constructor(e2, t2, n2, r2 = ``, i2 = 1.45) {
    super(e2, t2, n2, i2, 0, r2), this.fs = this.fontPx, this.font = `${n2.weight ?? 700} ${this.fs}px ${Gs}`, this.lhe = i2;
  }
  wrapTo(e2) {
    e2 > 0 && this.text.includes(` `) && this.text.split(/[ \t\n]+/).some((t2) => q(this.font, t2) / this.k > e2) && (this.text = this.text.replace(/\u00a0/g, ` `)), this.ww = e2, this.setWrap(e2);
  }
  configureText(e2) {
    if (!this.ww) return;
    let t2 = e2.style, n2 = nc(this.text) ? 0 : q(this.font, ` `), r2 = Math.max(Math.round(this.ww) * this.k + n2, this.fs * 1.5);
    e2.lineSpacing = Math.max(0, this.lhe * this.fs - (t2.metrics?.fontSize ?? this.fs * 1.18)) - this.strokePx, t2.wordWrapWidth = r2, t2.wordWrapUseAdvanced = true;
    let i2 = e2.getWrappedText(this.text).map((e3) => e3.trim()).filter(Boolean), a2 = i2[i2.length - 1], o2 = i2[i2.length - 2];
    i2.length >= 2 && a2 && o2 && !a2.includes(` `) && o2.includes(` `) && (t2.wordWrapWidth = Math.max(q(this.font, o2.slice(0, o2.lastIndexOf(` `))) + n2 + 1, this.fs * 1.5), e2.getWrappedText(this.text).map((e3) => e3.trim()).filter(Boolean).length !== i2.length && (t2.wordWrapWidth = r2));
  }
}, yl = new Intl.Segmenter(void 0, { granularity: `word` }), bl = class extends vl {
  at = -1;
  base;
  constructor(e2, t2, n2, r2, i2, a2 = 1.45) {
    super(e2, { shrink: 0 }, { px: t2, weight: n2, color: r2 }, i2, a2), this.base = t2;
  }
  fitPx(e2) {
    if (e2 <= 0 || nc(this.text)) return this.base;
    let t2 = this.font.replace(/[\d.]+px/, `${this.base}px`), n2 = Math.max(0, ...this.text.split(/\s+/).map((e3) => q(t2, e3) / this.k));
    return n2 > e2 ? Math.max(this.base * 0.8, this.base * e2 / n2) : this.base;
  }
  sizes() {
    let e2 = this.k, t2 = nc(this.text) ? [...yl.segment(this.text)].map((e3) => e3.segment).filter((e3) => e3.trim()) : this.text.split(/\s+/);
    return [q(this.font, this.text) / e2, Math.max(...t2.map((t3) => q(this.font, t3) / e2))];
  }
  flow(e2) {
    let t2 = qs(this.fitPx(e2)), n2 = t2 !== this.fs;
    n2 && (this.fs = t2, this.font = this.font.replace(/[\d.]+px/, `${t2}px`), this.style({ px: t2 }));
    let [r2, i2] = this.sizes(), a2 = r2 <= e2 + 0.5 ? 0 : Math.ceil(Math.max(e2, i2));
    return a2 === this.at && !n2 ? false : (this.at = a2, this.wrapTo(a2), true);
  }
};
function xl(e2, t2) {
  !j.touch && e2.c.input && (e2.c.on(`pointerover`, () => t2(true)), e2.c.on(`pointerout`, () => t2(false)));
}
function Sl(e2, t2, n2 = {}) {
  return new Xs(e2, { shrink: 0, ...n2 }, { px: e2.fs(`xs`), weight: 700, color: G.body }, t2);
}
function Cl(e2, t2, n2, r2, i2) {
  let a2 = r2 / 2;
  i2 && (e2.save(), e2.shadowColor = `rgba(76, 203, 138, 0.6)`, e2.shadowBlur = 8 * t2, e2.fillStyle = `#fff`, pl(e2, 0, 0, n2, r2, a2), e2.fill(), e2.restore()), e2.fillStyle = `#fff`, pl(e2, 0, 0, n2, r2, a2), e2.fill();
  let o2 = 2 * t2, s2 = e2.createLinearGradient(0, o2, 0, r2 - o2);
  s2.addColorStop(0, i2 ? W.jade400 : W.sky100), s2.addColorStop(1, i2 ? W.jade500 : W.sky200);
  let c2 = () => fl(e2, o2, o2, n2 - 2 * o2, r2 - 2 * o2, a2 - o2);
  e2.fillStyle = s2, e2.beginPath(), c2(), e2.fill(), hl(e2, t2, c2, 2, 3, i2 ? `rgba(20, 30, 60, 0.2)` : `rgba(20, 30, 60, 0.18)`);
}
function wl(e2, t2, n2, r2, i2) {
  let a2 = i2 / 2, o2 = n2 + a2, s2 = r2 + a2;
  e2.fillStyle = `rgba(20, 30, 60, 0.25)`, ml(e2, o2, s2 + 2 * t2, a2), e2.fill(), e2.fillStyle = W.gold700, ml(e2, o2, s2, a2 + t2), e2.fill();
  let c2 = e2.createRadialGradient(n2 + i2 * 0.35, r2 + i2 * 0.3, 0, n2 + i2 * 0.35, r2 + i2 * 0.3, i2 * 0.955);
  c2.addColorStop(0, W.gold100), c2.addColorStop(0.65, W.gold400), c2.addColorStop(1, W.gold600), e2.fillStyle = c2, ml(e2, o2, s2, a2), e2.fill();
  let l2 = Math.max(2.5 * t2, i2 * 0.16);
  e2.fillStyle = W.navy700, e2.beginPath(), e2.moveTo(o2, s2 - l2), e2.lineTo(o2 + l2, s2), e2.lineTo(o2, s2 + l2), e2.lineTo(o2 - l2, s2), e2.closePath(), e2.fill();
}
var Tl = class extends K {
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
    super(e2, { dir: `row`, align: `center`, gap: 10, ...j.touch ? { minH: Oc(e2, 28, 32) } : {}, ...t2 }), this.tapMin = 26, this.on = !!n2.checked, this.off = !!n2.disabled, this.fn = r2;
    let i2 = this.z = Math.max(n2.k ?? 1, j.narrow ? (j.short ? 20 : 24) * Hs() / e2.k / 24 : 0), a2 = 46 * i2, o2 = 24 * i2, s2 = 18 * i2, c2 = 3 * i2, l2 = this.add(new K(e2, { w: a2, h: o2 }));
    this.offT = l2.add(new dc(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3, n3, r3) => Cl(e3, t3, n3, r3, false), 2)), this.onT = l2.add(new dc(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3, n3, r3) => Cl(e3, t3, n3, r3, true), 10)), this.knob = l2.add(new dc(e2, { abs: { x: c2, y: c2 }, w: s2, h: s2 }, (e3, t3, n3) => wl(e3, t3, 0, 0, n3), 3)), this.dis = l2.add(new dc(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3, n3, r3) => {
      Cl(e3, t3, n3, r3, this.on), wl(e3, t3, (this.on ? 25 : 3) * i2 * t3, c2 * t3, s2 * t3), gl(e3);
    }, 10)), this.tx = this.add(new bl(e2, n2.px ?? e2.fs(`md`), 500, G.title, n2.text)), this.onTap(() => {
      this.off ? n2.reason && fc(this.scene, Sc(this), n2.reason) : (this.checked = !this.on, this.fn(this.on));
    }), this.c.once(X.GameObjects.Events.DESTROY, () => this.tw.forEach((e3) => e3.remove())), this.paintState(false);
  }
  get checked() {
    return this.on;
  }
  set checked(e2) {
    e2 !== this.on && (this.on = e2, this.paintState(!xs() && !this.off));
  }
  get disabled() {
    return this.off;
  }
  set disabled(e2) {
    e2 !== this.off && (this.off = e2, this.paintState(false));
  }
  arrange(e2, t2, n2, r2) {
    this.tx.flow(n2 - 46 * this.z - 10) && _l(this), super.arrange(e2, t2, n2, r2);
  }
  paintState(e2) {
    this.tw.forEach((e3) => e3.remove()), this.tw = [];
    let t2 = (this.on ? 25 : 3) * this.z, n2 = this.k, r2 = this.off;
    this.knob.lay.abs = { x: t2, y: 3 * this.z }, this.tx.style({ color: r2 ? G.off : G.title }), this.dis.shown = r2, this.dis.c.setAlpha(0.6), this.dis.update(`${this.on}`), this.offT.shown = this.onT.shown = this.knob.shown = !r2, e2 && this.knob.w ? (this.tw.push(this.scene.tweens.add({ targets: this.knob.c, x: Math.round(t2 * n2), duration: Ss.pop, ease: `Cubic.easeOut`, onComplete: () => this.root.dirty() })), this.tw.push(this.scene.tweens.add({ targets: this.onT.c, alpha: +!!this.on, duration: Ss.pop }))) : (this.onT.c.setAlpha(+!!this.on), this.root.dirty());
  }
}, El = (e2, t2) => (n2, r2, i2, a2) => {
  let o2 = a2 / 2, s2 = 2 * r2;
  n2.fillStyle = `#fff`, pl(n2, 0, 0, i2, a2, o2), n2.fill();
  let c2 = i2 - 2 * s2, l2 = a2 - 2 * s2, u2 = Math.min(1, Math.max(0, e2)), d2 = () => fl(n2, s2, s2, c2, l2, o2 - s2), f2 = n2.createLinearGradient(0, s2, 0, s2 + l2);
  if (f2.addColorStop(0, W.sky100), f2.addColorStop(1, W.sky200), n2.fillStyle = f2, n2.beginPath(), d2(), n2.fill(), u2 > 0) {
    n2.save(), n2.beginPath(), n2.rect(0, 0, (2 + u2 * (i2 / r2 - 4 - t2) + t2 / 2) * r2, a2), n2.clip();
    let e3 = n2.createLinearGradient(0, s2, 0, s2 + l2);
    e3.addColorStop(0, W.gold200), e3.addColorStop(0.5, W.gold400), e3.addColorStop(1, W.gold600), n2.fillStyle = e3, n2.beginPath(), d2(), n2.fill(), n2.fillStyle = `rgba(255,255,255,0.45)`, n2.beginPath(), fl(n2, s2 + o2 * 0.4, s2 + l2 * 0.12, Math.max(0, c2 * u2 - o2 * 0.4), l2 * 0.3, l2 * 0.15), n2.fill(), n2.restore();
  }
  hl(n2, r2, d2, 2, 2, `rgba(20, 30, 60, 0.2)`);
}, Dl = class extends K {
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
    let i2 = j.touch;
    super(e2, { dir: `row`, align: `center`, justify: `between`, gap: 12, ...i2 ? { minH: Oc(e2, 28, 32) } : {}, ...t2 }), this.o = { min: n2.min ?? 0, max: n2.max ?? 100, step: n2.step ?? 1 }, this.v = n2.value ?? 0, this.fn = r2, this.th = i2 ? 18 : 14, this.ts = i2 ? 28 : 24, this.tx = this.add(new bl(e2, e2.fs(`md`), 500, G.title, n2.text));
    let a2 = this.sl = this.add(new K(e2, { w: 160, h: this.th }));
    this.rail = a2.add(new dc(e2, { abs: { x: 0, y: 0 }, w: 160, h: this.th }, El(this.frac, this.ts), 1)), this.bead = a2.add(new dc(e2, { abs: { x: 0, y: 0 }, w: this.ts, h: this.ts }, (e3, t3, n3) => wl(e3, t3, t3, 0, n3 - 2 * t3), 4));
    let o2 = Math.max(this.ts, this.th) + 8;
    this.hit = a2.add(new K(e2, { abs: { x: -4, y: (this.th - o2) / 2 }, w: 168, h: o2 })), this.hit.c.setInteractive(new X.Geom.Rectangle(0, 0, 1, 1), X.Geom.Rectangle.Contains), this.hit.c.on(X.Input.Events.GAMEOBJECT_POINTER_DOWN, (e3, t3, n3, r3) => {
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
    Math.abs(c2 - this.rw) > 0.5 && (this.rw = c2, this.sl.lay.w = this.rail.lay.w = c2, this.hit.lay.w = c2 + 8, this.sl.measure(), this.place(), l2 = true), l2 && _l(this), super.arrange(e2, t2, n2, r2);
  }
  get frac() {
    return ul(this.v, this.o.min, this.o.max);
  }
  get value() {
    return this.v;
  }
  set value(e2) {
    e2 !== this.v && (this.v = e2, this.place());
  }
  at(e2) {
    let t2 = dl((e2 - 2 - this.ts / 2) / (this.rw - 4 - this.ts), this.o.min, this.o.max, this.o.step);
    t2 !== this.v && (this.v = t2, this.place(), this.fn(t2));
  }
  place() {
    let e2 = this.frac;
    this.rail.update(e2.toFixed(4), El(e2, this.ts)), this.bead.lay.abs = { x: 2 + e2 * (this.rw - 4 - this.ts), y: (this.th - this.ts) / 2 }, this.root.dirty();
  }
}, Ol = class extends K {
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
    let i2 = j.ctl, a2 = Nc(e2, i2), o2 = (t3, n3) => {
      let r3 = this.add(new Mc(e2, { w: a2 }, { size: i2, text: t3, variant: `line`, round: true, allowRapidTaps: true }, () => this.set(this.v + n3 * this.o.step)));
      return r3.label.style({ px: e2.fs(`xl`), weight: 800 }), r3;
    };
    this.less = o2(`−`, -1), this.num = this.add(new sl(e2, { w: 56 }, { h: a2, padX: 4, fs: `md`, weight: 800, align: `center`, numeric: true, selectAll: true, value: String(this.v), barLabel: O(`ui.kit.qty`), onInsert: n2.onTyped && ((e3) => {
      Number.isFinite(ll(e3)) && n2.onTyped?.();
    }), onInput: (e3) => {
      let t3 = ll(e3);
      Number.isFinite(t3) && (n2.onTyped?.(), this.set(t3), t3 > this.o.max && (this.num.value = String(this.v)));
    }, onBlur: () => {
      this.num.value = String(this.v);
    } })), this.more = o2(`+`, 1), this.top = n2.showMax && Number.isFinite(this.o.max) ? this.add(new Mc(e2, {}, { size: i2, variant: `line`, text: O(`ui.kit.max`) }, () => this.set(this.o.max))) : null, this.sync();
  }
  get value() {
    return this.v;
  }
  refreshLocale() {
    this.top?.set({ text: O(`ui.kit.max`) });
  }
  set value(e2) {
    this.v = cl(e2, this.o.min, this.o.max), this.sync();
  }
  set max(e2) {
    this.o.max = e2, this.v === cl(this.v, this.o.min, e2) ? this.sync() : this.set(this.v);
  }
  set disabled(e2) {
    this.o.disabled = e2, this.sync();
  }
  set(e2) {
    let t2 = cl(e2, this.o.min, this.o.max);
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
}, kl = class extends dc {
  n = [0, 0];
  big;
  constructor(e2, t2, n2, r2, i2 = false) {
    super(e2, { h: i2 ? 12 : 5, ...t2 }, (e3, t3, n3, r3) => {
      let [i3, a2] = this.n;
      if (this.big) {
        let o2 = 3 * t3, s2 = (n3 - o2 * (a2 - 1)) / a2, c2 = r3, l2 = 0.75 * t3;
        e3.lineWidth = 1.5 * t3;
        for (let n4 = 0; n4 < a2; n4++) pl(e3, n4 * (s2 + o2) + l2, l2, s2 - 2 * l2, c2 - 2 * l2, Zs.sm * t3), e3.fillStyle = n4 < i3 ? W.gold400 : `#ffffff`, e3.fill(), e3.strokeStyle = n4 < i3 ? W.navy800 : ec, e3.globalAlpha = n4 < i3 ? 1 : 0.35, e3.stroke(), e3.globalAlpha = 1;
        return;
      }
      for (let n4 = 0; n4 < a2; n4++) e3.fillStyle = n4 < i3 ? W.jade500 : W.sky400, pl(e3, n4 * 11 * t3, 0, 9 * t3, 5 * t3, Zs.sm * t3), e3.fill();
    }), this.big = i2, this.set(n2, r2);
  }
  set(e2, t2) {
    this.n = [e2, t2], this.big || (this.lay.w = Math.max(0, t2 * 9 + (t2 - 1) * 2)), this.update(`${e2}/${t2}`), this.root.dirty();
  }
}, Al = class extends K {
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
    this.c.setPosition(Math.round((e2 + (this.lay.dx ?? 0)) * i2), Math.round((t2 + (this.lay.dy ?? 0)) * i2)), Math.abs(n2 - this.used) > 0.5 && (this.fix = n2, _l(this));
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
}, jl = class extends Al {
  constructor(e2, t2, n2, r2 = n2, i2 = `start`) {
    super(e2, t2, { gap: n2, rowGap: r2, justify: i2, size: `fit` });
  }
}, Ml = (e2 = 0) => e2 >= 13 ? 3 : e2 >= 10 ? 2 : +(e2 >= 7), Nl = (e2) => {
  let t2 = Ue(e2), n2 = Rt(e2);
  return t2 && Tt[t2] ? `prop/${Tt[t2].art}` : n2 ? `art/gv-theme-${n2}` : void 0;
}, Pl = `#f9c95f`, Fl = `#e04040`, Il = [`#ff6b8a`, Pl, `#7ee3ad`, `#5aa8f0`, `#c06be0`], Ll = (e2, t2) => {
  let n2 = (e3, t3, n3) => ({ colors: e3, n: t3, ms: n3 });
  return e2 >= 10 ? { aura: 3, run: n2(Il, 3, 1700) } : e2 >= 9 ? { aura: 3, run: n2([Fl, Pl], 2, 2e3) } : e2 >= 8 ? { aura: 1, run: n2([t2, Pl], 2, 2300) } : e2 >= 7 ? { aura: 1, run: n2([Pl], 1, 2400) } : e2 >= 6 ? { aura: 0, run: n2([t2, Pl], 1, 2700) } : e2 >= 5 ? { aura: 0, run: n2([t2], 1, 3200) } : { aura: 0 };
}, Rl = { glow: false, aura: 0, locked: false, bound: false };
function zl(e2) {
  if (!e2) return Rl;
  let t2 = T[e2.id], n2 = t2?.kind === `gear` ? Qe[e2.q ?? t2.fixedRarity ?? 0] : void 0, r2 = t2?.gem ? nt(t2.gem.el).color : void 0;
  return { icon: Nl(e2.id) ?? t2?.icon, color: n2?.color ?? r2 ?? (t2 ? Bc[t2.kind] : void 0), tint: n2?.color, plate: zc(e2), glow: !!n2 && n2 === Qe.at(-1), aura: Ml(e2.plus), ...t2?.gem && Ll(t2.gem.grade, r2), corner: e2.plus ? `+${e2.plus}` : void 0, pips: e2.sock?.length ? e2.sock.map((e3) => e3 !== ``) : void 0, star: e2.star, locked: !!e2.locked, bound: !!e2.bound, seal: Bl(e2), count: e2.qty > 1 ? e2.qty : void 0 };
}
var Bl = (e2) => {
  let t2 = w(e2.id) ? e2.tam ?? [] : [], n2 = ``, r2 = 0;
  for (let e3 of t2) {
    let i2 = t2.filter((t3) => t3 === e3).length;
    i2 >= r2 && (r2 = i2, n2 = e3);
  }
  return n2 ? `jade-tam-${n2}` : void 0;
}, Vl = (e2) => !(e2.noPin || e2.select && !e2.actions && !e2.touch), Hl = { thanhLong: [[30, 12], [38, 6], [46, 10], [44, 20], [52, 16], [58, 8], [66, 12], [64, 24], [56, 32], [46, 36], [36, 40], [26, 44], [18, 50], [16, 60], [22, 68], [32, 70], [42, 66], [52, 62], [62, 60], [72, 62], [80, 66], [84, 74], [80, 82], [72, 86], [64, 90], [72, 95], [82, 93], [90, 88]], huyenVu: [[76, 20], [70, 12], [62, 8], [54, 10], [46, 14], [38, 22], [34, 32], [36, 42], [42, 36], [50, 32], [58, 32], [66, 36], [68, 44], [60, 50], [50, 52], [40, 50], [30, 50], [20, 52], [12, 58], [16, 66], [24, 72], [34, 74], [44, 74], [54, 72], [62, 68], [70, 60], [78, 50], [86, 42]], bachHo: [[10, 24], [16, 16], [24, 14], [22, 24], [18, 34], [14, 44], [20, 52], [28, 48], [12, 62], [8, 70], [16, 74], [26, 68], [34, 58], [40, 50], [48, 46], [56, 44], [62, 40], [70, 34], [76, 28], [80, 22], [86, 20], [92, 28], [90, 36], [84, 40], [80, 50], [84, 58], [90, 64], [94, 70]], chuTuoc: [[6, 30], [12, 20], [20, 12], [28, 18], [34, 26], [40, 34], [46, 30], [52, 22], [56, 14], [60, 8], [66, 10], [64, 20], [70, 26], [78, 18], [86, 12], [94, 18], [90, 28], [82, 36], [72, 40], [62, 44], [56, 52], [50, 60], [42, 66], [34, 74], [44, 80], [54, 86], [66, 84], [76, 90]] }, Ul = { thanhLong: `ho`, huyenVu: `thuat`, bachHo: `core`, chuTuoc: `sat` }, Wl = ma(() => ({ qt: false })), Gl = `locked-chest`, Kl = `crowned-skull`, ql = (e2) => {
  V.welfareTab = `level`, V.welfareGift = e2 ?? -1, I(`welfare`, true);
}, Jl = 2, Yl = (e2) => e2.slice(0, Jl).join(` · `) + (e2.length > Jl ? ` +${e2.length - Jl}` : ``), Xl = (e2, t2) => [...e2].sort((e3, n2) => Math.abs((pt[e3]?.level ?? 0) - t2) - Math.abs((pt[n2]?.level ?? 0) - t2)), Zl = (e2) => e2.toLowerCase().match(/[\p{L}\p{N}+]+/gu) ?? [];
function Ql(e2, t2) {
  let n2 = new Set(Zl(t2)), r2 = Zl(e2);
  return r2.length > 0 && r2.filter((e3) => n2.has(e3)).length / r2.length >= 0.6;
}
var $l = (e2) => e2.startsWith(`tinhPhach_`) ? e2.slice(10) : void 0;
function eu(e2) {
  let t2 = $l(e2), n2 = pa()?.root;
  return !!t2 && !!n2 && (!Wr(n2).includes(t2) || t2 !== f(n2) && Er(V.shop.buys, t2, f(n2)));
}
function tu(e2) {
  let t2 = T[e2];
  if (!t2 || t2.kind === `gear`) return null;
  let n2 = pa(), r2 = n2 ? E(n2) : 0, i2 = Pi(e2), a2 = Fi(e2), o2 = n2?.quests?.done ?? [], s2 = i2.quests.filter((e3) => !o2.includes(e3)), c2 = a2.quests.filter((e3) => !o2.includes(e3)), l2 = [], u2;
  (!Mi(e2) || t2.kind === `quest`) && (i2.system && (l2.push(O(`ui.itemInfo.use.${i2.system.key}`)), u2 = i2.system.go), i2.brew.length && l2.push(O(`ui.itemInfo.use.brew`, { names: Yl(i2.brew.map((e3) => z.item(e3))) })), i2.craft && l2.push(O(`ui.itemInfo.use.craft`)), s2.length && l2.push(O(`ui.itemInfo.use.quest`, { names: Yl(s2.map((e3) => z.quest(e3))) })), !u2 && (i2.brew.length || i2.craft) && (u2 = { npc: i2.brew.length ? `alchemist` : `smith` }));
  let d2 = t2.desc ? z.itemDesc(e2) : ``, p2 = d2 ? l2.filter((e3) => !Ql(e3, d2)) : l2, m2 = [], h2 = (e3, t3) => m2.push({ icon: e3, text: t3 });
  a2.npcs.length && h2(`shop`, O(`ui.itemInfo.src.npc`, { names: Yl(a2.npcs.map((e3) => z.npc(e3))) }));
  let g2 = $l(e2), _2 = !!n2 && !!g2 && f(n2.root) === g2, v2 = n2?.root?.song, y2 = !!g2 && (_2 && (hi(r2, g2)[e2] ?? 0) > 0 || !!v2 && (v2.got ?? 0) < Kr && Jr(v2, e2) > Lr(n2?.inventory ?? [], e2)), ee2 = g2 ? a2.acts.filter((e3) => e3 !== `gboss`) : a2.acts, te2 = _2 ? et.findIndex((e3, t3) => e3.phach && !((n2.welfare?.level ?? 0) & 1 << t3)) : -1, b2 = te2 >= 0 ? et[te2] : void 0, x2 = b2 && r2 >= b2.level ? b2.phach : void 0, S2 = b2 && { icon: `locked-chest`, text: `${O(`ui.win.welfare`)} › ${O(`ui.welfare.tab.level`)} ${z.level(b2.level)}` };
  y2 && a2.acts.includes(`gboss`) && h2(Kl, O(`ui.itemInfo.act.gboss`)), a2.shop && h2(`treasure-pavilion`, eu(e2) ? `${O(`ui.win.treasure`)} · ${O(`ui.treasure.tab.pack`)}` : g2 && Nt.some((t3) => t3.pay.includes(`khoa`) && t3.give.items?.some((t4) => t4.id === e2)) ? O(`ui.lc.srcShopKhoa`) : O(`ui.itemInfo.src.shop`)), S2 && !x2 && m2.push(S2), a2.bosses.length && h2(`crowned-skull`, O(`ui.itemInfo.src.boss`, { names: Yl(Xl(a2.bosses, r2).map((e3) => z.monster(e3))) })), a2.elites.length && h2(`daemon-skull`, O(`ui.itemInfo.src.elite`, { names: Yl(Xl(a2.elites, r2).map((e3) => z.monster(e3))) }));
  let ne2 = a2.mobs.filter(hs);
  ne2.length && h2(`crossed-swords`, O(`ui.itemInfo.src.mob`, { names: Yl(Xl(ne2, r2).map((e3) => z.monster(e3))) })), a2.brewed && h2(`cauldron`, O(`ui.itemInfo.src.brew`)), a2.thiDau && h2(`sword-clash`, O(`ui.itemInfo.src.thiDau`)), a2.fieldLeader && h2(`crowned-skull`, O(`ui.itemInfo.src.fieldLeader`)), a2.tongVan && h2(`an-tong-van`, O(`ui.itemInfo.src.tongVan`)), a2.war && h2(`an-chinh-ta`, O(`ui.itemInfo.src.war`)), a2.tinhVuc && h2(`tinh-vuc`, O(`ui.itemInfo.src.tinhVuc`)), a2.mentor && h2(`three-friends`, O(`ui.itemInfo.src.mentor`)), a2.guild && h2(`pagoda`, O(`ui.itemInfo.src.guild`, { n: a2.guild })), a2.topup && h2(`cut-diamond`, O(`ui.itemInfo.src.topup`, { n: a2.topup })), a2.firstGift && h2(`hop-tien-binh`, O(`ui.win.soDuyen`)), a2.vanThu && h2(`noan-than-thu`, `${O(`ui.win.kyDuyen`)} › ${O(`ui.kd.tab.thu`)}`), a2.firsts && h2(`trophy`, O(`ui.win.race`)), a2.fund && h2(`cut-diamond`, `${O(`ui.win.topup`)} › ${O(`ui.topup.tab.fund`)}`), a2.fuse && h2(`treasure-map`, O(`ui.itemInfo.src.fuse`, { n: a2.fuse, item: z.item(`tangBaoDo`) })), a2.garden && h2(`gia-vien`, O(`ui.itemInfo.src.garden`)), a2.salvage && h2(`anvil-impact`, O(`ui.itemInfo.src.salvage`)), a2.stoneSalvage && h2(`anvil-impact`, O(`ui.itemInfo.src.stoneSalvage`, { tier: 10 })), a2.hoaTinh && h2(`flame`, O(`ui.itemInfo.src.hoaTinh`)), a2.payMilestone && (e2 === ar.pet.item ? h2(`receive-money`, O(`ui.topup.totalTitle`)) : h2(`tien-ngoc`, O(`ui.itemInfo.src.payMilestone`))), a2.release && h2(`paw-heart`, O(`ui.itemInfo.src.release`)), a2.petGod && h2(`book-aura`, O(`ui.itemInfo.src.petGod`, { n: 100, item: z.item(Te) })), ee2.length && h2(`flag-objective`, O(`ui.itemInfo.src.acts`, { names: Yl(ee2.map((e3) => O(`ui.itemInfo.act.${e3}`))) })), a2.activity && h2(`open-treasure-chest`, O(`ui.itemInfo.src.activity`)), a2.auction && gn(yt(Date.now())).some((t3) => t3.id === e2) && h2(`two-coins`, O(`ui.itemInfo.src.auction`)), a2.vip.length && h2(`vip-crown`, O(`ui.itemInfo.src.vip`, { n: a2.vip[0] })), a2.events.length && h2(`calendar`, O(`ui.itemInfo.src.event`, { names: Yl(a2.events.map((e3) => z.event(e3))) })), a2.exchanges.length && h2(`swap-bag`, O(`ui.itemInfo.src.exchange`)), c2.length && h2(`scroll-quill`, c2.length <= 2 ? O(`ui.itemInfo.src.quest`, { names: Yl(c2.map((e3) => z.quest(e3))) }) : O(`ui.itemInfo.src.questMany`));
  let C2 = [...Xl(a2.elites, r2), ...Xl(a2.mobs, r2)].find(hs);
  if (!p2.length && !m2.length && !u2) return null;
  S2 && x2 && m2.unshift(S2);
  let re2 = m2.slice(0, 4);
  return { uses: p2, src: re2, sources: re2.map((e3) => e3.text), useGo: u2, hunt: C2, ...x2 ? { free: x2 } : {}, ...b2 ? { gift: te2 } : {} };
}
var nu = (e2) => Xr.find((t2) => t2.role === e2)?.id;
function ru(e2) {
  if (`win` in e2) {
    if (e2.event || e2.win === `events`) {
      Eo(e2.event);
      return;
    }
    e2.nur && (e2.win === `companion` ? co.view = `nurture` : e2.win === `sword` ? L.swordTab = `nur` : e2.win === `menhLuan` && (L.mlTab = `nur`)), e2.kdTab && (V.kdTab = e2.kdTab), e2.tvTab && (L.tinhVucTab = e2.tvTab), e2.win === `tamPhap` ? ja() : e2.win === `giaVien` ? qo() : I(e2.win, true);
  } else if (`tu` in e2) e2.qt && (Wl.qt = true), F(e2.tu);
  else {
    e2.view && ps(`socket`, e2.view);
    let t2 = nu(e2.npc);
    t2 && ss(t2);
  }
}
function iu(e2, t2) {
  let n2 = { arena: () => I(`arena`, true), thiDau: () => I(`thiDau`, true), race: () => {
    L.raceTab = `counter`, I(`race`, true);
  }, tongVan: () => {
    L.tongVanView = `shop`, P(`tongVan`);
  }, fieldLeader: () => {
    L.bossesTab = `shop`, I(`bosses`, true);
  }, giaVien: () => qo() };
  if (n2[e2]) return n2[e2];
  if (Fr.includes(e2)) return () => {
    V.kdTab = `hon`, I(`kyDuyen`, true);
  };
  let r2 = Sr[e2]?.npc;
  return r2 ? () => {
    ss(r2), t2?.();
  } : void 0;
}
function au(e2) {
  let t2 = tu(e2), n2 = [];
  if (t2?.useGo) {
    let e3 = t2.useGo;
    n2.push({ label: O(`ui.itemInfo.goUse`), icon: `compass`, run: () => ru(e3) });
  } else {
    let t3 = Pi(e2).exchange, r2 = t3 ? iu(t3) : void 0;
    r2 && n2.push({ label: O(`ui.itemInfo.goUse`), icon: `compass`, run: r2 });
  }
  if (t2?.hunt) {
    let e3 = t2.hunt;
    n2.push({ label: O(`ui.itemInfo.goHunt`), icon: `crossed-swords`, run: () => ts(e3) });
  }
  return n2;
}
function ou() {
  let e2 = [...M.bank?.items ?? []];
  return dr(e2), e2;
}
var su = (e2) => e2 < 200 ? (8 - e2 % 8) % 8 || 8 : 0, cu = (e2, t2) => t2 !== `put` || T[e2.id]?.kind !== `quest` && !mr(e2.id), lu = (e2, t2, n2) => H(e2 === `put` ? `bankPut` : `bankTake`, { uid: t2, qty: n2 });
function uu(e2, t2, n2) {
  let r2 = n2 - t2.length;
  return e2.filter((e3) => T[e3.id]?.kind === `material` ? t2.some((t3) => t3.id === e3.id && !!t3.bound == !!e3.bound) ? true : r2-- > 0 : false);
}
var du = ma(() => ({ uid: ``, tab: `od` })), fu = (e2, t2 = `od`) => {
  du.uid = e2, du.tab = t2, I(`jade`, true);
}, pu = `ngocTuy`, mu = (e2) => T[e2?.id ?? ``]?.icon ?? `mac-ngoc-g1`, hu = { ho: W.jade500, sat: W.rose600, linh: W.purple600 }, gu = (e2) => O(`ui.jade.dir.${e2}`);
function _u(e2, t2) {
  let n2 = [e2.equipment?.jade, ...e2.inventory ?? []].filter((e3) => !!e3 && w(e3.id));
  return n2.find((e3) => e3.uid === t2) ?? n2[0];
}
function vu(e2) {
  let t2 = {}, n2;
  for (let r2 of e2 ?? []) t2[r2] = (t2[r2] ?? 0) + 1, (!n2 || t2[r2] >= t2[n2]) && (n2 = r2);
  return n2;
}
function yu(e2, t2 = false) {
  let n2 = (e2.effect?.durationMs ?? 0) / 1e3, r2 = t2 ? k(n2) : Math.round(n2), i2 = e2.effect, a2 = i2 ? z.effect(i2.id) : ``, o2 = i2?.id === `shield` ? O(`ui.jade.fx.shield`, { pct: Math.round((i2.shieldPct ?? 0) * 100), sec: r2 }) : e2.bonus ? O(`ui.jade.fx.strike`, { pct: Math.round(e2.bonus * 100) }) : e2.heal ? O(`ui.jade.fx.heal`, { pct: Math.round(e2.heal * 100) }) : i2?.id === `bless` ? O(`ui.jade.fx.bless`, { sec: r2 }) : i2?.to === `target` ? O(e2.on === `hurt` ? `ui.jade.fx.attacker` : `ui.jade.fx.target`, { eff: a2, sec: r2 }) : O(`ui.jade.fx.self`, { eff: a2, sec: r2 });
  return O(`ui.jade.proc`, { on: O(`ui.jade.on.${e2.on}`, { chance: Math.round(e2.chance * 100) }), what: o2, cd: Math.round(e2.icd / 1e3) });
}
var bu = (e2, t2) => jt[e2][t2], xu = (e2, t2) => O(`ui.jade.node.${bu(e2, t2).id}`);
function Su(e2) {
  let t2 = me(e2);
  return t2 ? t2.kind === `thuan` ? { name: O(`ui.jade.res.thuan`, { dir: gu(t2.dir) }), sub: O(`ui.jade.res.thuanSub`, { dir: gu(t2.dir) }) } : { name: O(`ui.jade.res.tamTai`), sub: O(`ui.jade.res.tamTaiSub`) } : null;
}
function Cu(e2, t2 = 0) {
  let n2 = Object.keys(T[e2.id]?.base ?? {}), r2 = { ...e2, aff: [], sock: [], tam: [] }, i2 = Ir(r2), a2 = Ir({ ...r2, od: (e2.od ?? 0) + t2 });
  return n2.map((e3) => [e3, i2[e3] ?? 0, a2[e3] ?? 0]);
}
var wu = () => `jade`, Tu = (e2) => Di(M, wu(), e2), Eu = (e2) => Tu(e2) < (yi(wu())?.cap ?? 0), Du = (e2, t2) => Vr(e2, Tu(t2), t2);
function Ou(e2, t2, n2, r2, i2) {
  let a2 = Tr(e2, t2, n2, r2, i2), o2 = Or(e2);
  return a2 === `tuy` ? O(`ui.smith.craft.why.mats`, { item: z.item(pu), qty: o2.tuy - t2 }) : a2 === `money` ? O(`ui.smith.craft.why.money`) : a2 === `level` ? O(`ui.jade.od.level`, { level: z.level(Ie(Pe((e2.od ?? 0) + 1))) }) : a2 === `today` ? O(`ui.jade.od.why.today`) : a2 === `full` ? O(`ui.jade.od.why.full`) : a2 === `early` ? O(`ui.jade.od.early`, { n: 5 }) : a2 === `notJade` ? O(`ui.jade.none`) : null;
}
var ku = (e2) => `mn_${e2}`, Au = (e2) => e2 === `atk` ? O(`ui.ml.atk`) : Ts(e2), ju = (e2, t2) => Is(e2.k === `atk` ? `patkPct` : e2.k, pe(e2, t2)), Mu = () => [[`all`, O(`ui.kind.all`), { icon: `knapsack` }], [`gear`, O(`ui.kind.gear`), { icon: `crossed-swords` }], [`consumable`, O(`ui.kind.consumable`), { icon: `health-potion` }], [`material`, O(`ui.kind.material`), { icon: `herbs-bundle` }], [`quest`, O(`ui.win.quests`), { icon: `scroll-quill` }]], Nu = { all: `quests`, gear: `bosses`, consumable: `treasure`, material: `activity`, quest: `quests` }, Pu = i(() => Hr(M, fn(V.wallet.topupVnd).bagSlots)), Fu = () => r(Pu), Iu = (e2) => (M.inventory ?? []).filter((t2) => e2 === `all` || T[t2.id]?.kind === e2), Lu = () => L.npc?.kind === `shop`, Ru = ji, zu = (e2) => e2.qty > 1 && (!!T[e2.id]?.use || Ru(e2.id)) && !T[e2.id]?.use?.hpPct && !T[e2.id]?.use?.mpPct && !Ot[e2.id];
function Bu(e2, t2) {
  T[e2.id]?.use?.treasure && so(), H(`useItem`, t2 ? { uid: e2.uid, n: Math.min(t2, 999) } : { uid: e2.uid });
}
function Vu(e2) {
  let t2 = M.hotbar?.findIndex((e3) => e3 === null) ?? -1;
  Ic(t2 >= 0 ? t2 : 11, `item:${e2.uid}`);
}
function Hu(e2) {
  let t2 = T[e2.id]?.slot;
  if (je(t2)) return O(`msg.inv.slotRetired`);
  let n2 = nr(M);
  return t2 && !w(e2.id) && !dt(t2, n2, M.legacyGearSlots) ? z.slotLock(t2) : void 0;
}
function Uu(e2) {
  let t2 = Hu(e2);
  t2 ? s(t2, `error`) : H(`equip`, { uid: e2.uid });
}
function Wu(e2, t2) {
  let n2 = T[e2.id];
  if (Lu()) {
    L.npc && t2.sell(e2);
    return;
  }
  n2?.slot ? Uu(e2) : n2?.box ? t2.box(e2) : n2?.keep && !n2?.use?.soulBanner ? t2.seal(e2) : (n2?.use || Ru(e2.id)) && Bu(e2);
}
var Gu = null, Ku = (e2) => {
  Gu = e2;
}, qu = () => {
  let e2 = Gu;
  return Gu = null, e2;
};
function Ju(e2) {
  let t2 = T[e2.id], n2 = [];
  if (t2?.unique && !gr(e2)) {
    let t3 = ge(e2.tg ?? 0);
    n2.push({ label: O(`ui.item.tgUp`), icon: `crystal-growth`, disabled: fa(Ne) < t3, tip: fa(`thanKhiTinh`) < t3 ? O(`ui.why.need`, { item: { $: `item`, id: Ne }, n: t3, have: fa(Ne) }) : void 0, confirm: O(`ui.item.tgConfirm`, { n: t3 }), run: () => H(`uniqueAscend`, { uid: e2.uid }) });
  }
  let r2 = M.sect ? cr(e2, M.sect) : null;
  return r2 && n2.push({ label: O(`ui.item.sectWeapon`), icon: T.hoanBinhPhu?.icon ?? `scroll-unfurled`, disabled: fa(hr) < 1, tip: fa(`hoanBinhPhu`) < 1 ? O(`ui.item.sectWeaponNeed`, { item: { $: `item`, id: hr } }) : void 0, confirm: O(`ui.item.sectWeaponConfirm`, { item: { $: `item`, id: r2.id }, phu: { $: `item`, id: hr } }), run: () => H(`weaponSect`, { uid: e2.uid }) }), n2;
}
function Yu(e2, t2) {
  let n2 = T[e2.id];
  if (!n2) return [];
  let r2 = [], i2 = e2.locked ? O(`ui.item.lockedWhy`) : void 0;
  if (Lu()) return n2.kind !== `quest` && !n2.keep && r2.push({ label: O(`ui.item.sell`), icon: `two-coins`, variant: `primary`, disabled: !!e2.locked, tip: i2, run: () => Wu(e2, t2) }), r2;
  if (L.npc?.kind === `bank` && cu(e2, `put`) && r2.push({ label: O(`ui.bank.put`), icon: `locked-chest`, variant: `primary`, run: () => t2.bank(e2) }), n2.slot) {
    let t3 = Hu(e2);
    r2.push({ label: O(`ui.item.equip`), icon: `robe`, variant: `success`, disabled: !!t3, tip: t3, run: () => Uu(e2) });
  }
  w(e2.id) && r2.push({ label: O(`ui.item.jadeOpen`), icon: mu(e2), variant: `primary`, tip: O(`ui.item.jadeOpenTip`), run: () => fu(e2.uid) }), n2.slot && r2.push({ label: O(`ui.item.toSmith`), icon: `anvil-impact`, tip: O(`ui.item.toSmithTip`), run: () => {
    Zo(e2.uid), ru({ npc: `smith` });
  } }), n2.slot && e2.aff?.length && !n2.unique && !w(e2.id) && r2.push({ label: O(`ui.smith.tab.transfer`), icon: `recycle`, run: () => {
    ls(e2.uid), ru({ npc: `smith` });
  } }), n2.box && r2.push({ label: O(`ui.item.openBox`), icon: `open-treasure-chest`, variant: `success`, run: () => t2.box(e2) }), n2.keep && !n2.use?.soulBanner && r2.push({ label: O(`ui.item.use`), variant: `success`, run: () => t2.seal(e2) }), n2.use ? r2.push({ label: O(`ui.item.use`), variant: `success`, run: () => Bu(e2) }, { label: O(`ui.item.toHotbar`), run: () => Vu(e2) }) : Ru(e2.id) && r2.push({ label: O(`ui.item.use`), variant: `success`, run: () => H(`useItem`, { uid: e2.uid }) }), r2.push(...au(e2.id)), r2.push(...Ju(e2));
  let a2 = e2.id === `tangBaoDo` || e2.id === `tangBaoDoCC` ? Math.floor(fa(`tangBaoDo`) / 5) : 0;
  a2 >= 1 && r2.push({ label: O(`ui.item.treasureFuse`, { n: 5 }), icon: `treasure-map`, run: () => H(`treasureFuse`, {}) }), a2 >= 2 && r2.push({ label: O(`ui.item.treasureFuseMany`), icon: `treasure-map`, variant: `primary`, run: () => t2.fuse(e2) });
  let o2 = Oa.guild;
  o2 && yn(o2.exp, `kho`) && sr(e2) && !e2.locked && r2.push({ label: O(`ui.item.stashPut`), icon: `pagoda`, confirm: O(`ui.item.stashConfirm`, { n: e2.qty, c: qt(e2, o2.me.stashed ?? 0, o2.me.donateCap).contrib }), run: () => H(`guildStashPut`, { uid: e2.uid }) }), zu(e2) ? r2.push({ label: O(`ui.item.useMany`), run: () => t2.use(e2) }) : e2.id === `chuyenMonLenh` ? r2.push({ label: O(`ui.item.use`), variant: `success`, run: () => t2.swap(e2) }) : e2.id === `tayCanDan` ? r2.push({ label: O(`ui.item.use`), variant: `success`, run: () => t2.root(e2) }) : e2.id === `amDuongDan` && r2.push({ label: O(`ui.item.use`), variant: `success`, confirm: O(`ui.item.genderSwapConfirm`, { gender: O(M.appearance?.gender === `nu` ? `ui.create.gender.nam` : `ui.create.gender.nu`).toLowerCase(), item: { $: `item`, id: di } }), run: () => H(`useItem`, { uid: e2.uid }) }), n2.kind === `gear` && !w(e2.id) && r2.push({ label: e2.locked ? O(`ui.item.unlock`) : O(`ui.item.lock`), icon: e2.locked ? `padlock-open` : `padlock`, iconOnly: true, tip: e2.locked ? O(`ui.item.unlockTip`) : O(`ui.item.lockTip`), run: () => H(`lock`, { uid: e2.uid }) }), r2.push({ label: O(`ui.item.show`), icon: `chat-bubble`, iconOnly: true, tip: O(`ui.item.showTip`), run: () => Fc(e2.uid) });
  let s2 = Br(e2).length > 0;
  return mr(e2.id) || r2.push({ label: O(`ui.item.destroy`), icon: `trash-can`, variant: `danger`, iconOnly: true, disabled: !!e2.locked || s2, tip: i2 ?? (s2 ? O(`ui.item.destroyGemmed`) : void 0), run: () => t2.destroy(e2) }), r2;
}
function Xu(e2) {
  let [t2, n2 = ``] = e2.split(`:`);
  if (t2 !== `item` || !n2) return;
  let r2 = M.inventory?.find((e3) => e3.uid === n2);
  r2 && Uu(r2);
}
function Zu(e2, t2) {
  let n2 = pa(), r2 = n2 ? dn(n2, e2, t2) : null, i2 = b(T[e2]?.box?.q ?? 0), a2 = n2 ? Jn(n2, e2, t2) : null, o2 = n2 ? rn(n2, e2, t2) : null, s2 = null;
  if (n2 && a2 && ro(a2.at) === ro(E(n2))) {
    let e3 = -n2.tuVi;
    for (let t3 = E(n2); t3 < a2.at; t3++) e3 += Me(t3);
    s2 = Math.max(0, e3);
  }
  return { pick: r2, q: i2, qi: T[e2]?.box?.q ?? 0, next: a2, low: o2, soon: s2 };
}
var Qu = class {
  #e = a(null);
  get seen() {
    return r(this.#e);
  }
  set seen(e2) {
    o(this.#e, e2, true);
  }
  key = () => `tt.bagSeen.${M.name ?? ``}`;
  save() {
    if (!this.seen) return;
    let e2 = new Set((M.inventory ?? []).map((e3) => e3.uid));
    xa(this.key(), [...this.seen].filter((t2) => e2.has(t2)));
  }
  load() {
    if (this.seen || !M.name || !M.inventory) return;
    let e2 = Sa(this.key(), null);
    this.seen = new Set(Array.isArray(e2) ? e2 : M.inventory.map((e3) => e3.uid)), Array.isArray(e2) || this.save();
  }
  isNew(e2) {
    return !!this.seen && !this.seen.has(e2);
  }
  look(e2) {
    this.seen && !this.seen.has(e2) && (this.seen = new Set(this.seen).add(e2), this.save());
  }
  flush() {
    this.seen && (this.seen = /* @__PURE__ */ new Set([...this.seen, ...(M.inventory ?? []).map((e2) => e2.uid)]), this.save());
  }
}, $u = () => Lo.list.find((e2) => e2.event && !e2.fieldLeader && e2.id !== `yeuVuongTranMon`);
function ed(e2, t2) {
  let n2 = !!M.effects?.some((e3) => e3.id === `theSanBoss`), r2 = fn(V.wallet.topupVnd).bossExtra;
  return { left: Yn(M, e2, t2, n2, r2), max: Xn(n2, r2), first: e2 === Xt.capKey && $n(M, e2, t2) === 0 };
}
function td(e2, t2) {
  let n2 = e2 === `wb` ? $u() : void 0;
  return ed(e2 === `fieldLeader` ? Xt.capKey : n2 ? pt[n2.id]?.capKey ?? n2.id : `worldBoss`, t2);
}
function nd(e2, t2 = ` · `) {
  let n2 = O(`ui.bosses.rewardsLeft`, { n: e2.left, max: e2.max });
  return e2.first ? `${n2}${t2}${O(`ui.bosses.flFirst`, { mult: Xt.firstMult })}` : n2;
}
function rd(e2, t2) {
  let n2 = ed(e2 === `leader` ? `tuongBinhThongLinh` : Gi, t2), r2 = O(e2 === `leader` ? `ui.hoangLang.rewardLeader` : `ui.hoangLang.rewardVault`);
  return { ...n2, text: `${r2} · ${nd(n2)}` };
}
function id(e2) {
  let t2 = D.baoPerDay, n2 = Math.min(t2, $n(M, Mn, e2));
  return { n: n2, max: t2, text: O(`ui.tongVan.baoToday`, { n: n2, max: t2 }) };
}
function ad(e2, t2, n2) {
  if (e2 !== `tienMinh` && e2 !== `thanTuong` && e2 !== `siege`) return;
  let r2 = n2 ? _o(e2, t2) : void 0;
  return r2 === void 0 ? { text: O(e2 === `siege` ? `ui.siege.rewards` : `ui.contest.rewardMail`) } : { text: `${O(`ui.win.mail`)} · ${O(`ui.bosses.rewardsLeft`, { n: +!r2, max: 1 })}`, exhausted: r2 };
}
function od(e2) {
  return ad(e2, B.sec, true)?.text ?? ``;
}
function sd(e2, t2, n2, r2 = ` · `) {
  let i2 = ad(e2, t2, n2);
  if (i2) return [i2];
  if (!n2) return [];
  if (e2 === `wb` || e2 === `fieldLeader`) {
    let n3 = td(e2, t2);
    return [{ text: nd(n3, r2), exhausted: n3.left === 0 }];
  }
  if (e2 === `hoangLang` && $a(M) >= 9) return [`leader`, `vault`].map((e3) => {
    let n3 = rd(e3, t2);
    return { text: n3.text, exhausted: n3.left === 0 };
  });
  if (e2 === `tongVan`) {
    let e3 = id(t2);
    return [{ text: e3.text, exhausted: e3.n >= e3.max }];
  }
  return [];
}
function cd(e2) {
  return { n: ui(M, e2).left, max: 5 + Di(M, `arena`, e2) };
}
function ld() {
  let e2 = $u();
  if (e2) return e2.map;
  let t2 = E(M), n2 = it.filter((e3) => e3.worldBoss).sort((e3, n3) => Math.abs(e3.level - t2) - Math.abs(n3.level - t2))[0];
  return Object.values(At).find((e3) => e3.spawns.some((e4) => e4.monster === n2?.id))?.id ?? ``;
}
function ud(e2, t2) {
  if (e2 === `wb`) {
    let e3 = $u();
    if (e3) return e3.alive && e3.endsAt ? O(`ui.activity.wbLive`, { time: A(e3.endsAt) }) : O(`ui.activity.wbNext`, { time: A(e3.respawnAt), left: U(e3.respawnAt - t2) });
    let n2 = Fn(t2);
    return n2.phase === `live` ? O(`ui.activity.wbLive`, { time: A(n2.endsAt) }) : O(`ui.activity.wbNext`, { time: A(n2.startsAt), left: U(n2.startsAt - t2) });
  }
  if (e2 === `war`) {
    let e3 = Xa.msg ?? Pr(t2);
    return e3.phase === `live` ? O(`ui.activity.wmLive`, { time: A(e3.endsAt) }) : O(`ui.activity.wmNext`, { time: A(e3.startsAt), left: U(e3.startsAt - t2) });
  }
  if (e2 === `tide`) {
    let e3 = zo.msg ?? pi(t2);
    return e3.phase === `live` ? O(`ui.activity.tideLive`, { time: A(e3.endsAt) }) : O(`ui.activity.tideNext`, { time: A(e3.startsAt), left: U(e3.startsAt - t2) });
  }
  return O(`ui.activity.arenaLine`, cd(t2));
}
function dd(e2, t2 = 3, n2) {
  let r2 = E(M);
  return { ...Ti(e2, M.root ? f(M.root) : void 0, t2), gearIcon: T[`robe_${ie(r2)}`]?.icon ?? `crossed-swords`, tuViRun: fi(e2, r2, n2) };
}
var fd = (e2) => ({ label: O(`ui.contest.win`), icon: `pagoda`, run: () => P(e2) }), pd = (e2) => e2.split(` · `).map((e3) => e3.replaceAll(` `, ` `)).join(` · `), md = () => H(`eventLeave`, {});
function hd(e2) {
  _o(e2, B.sec) === void 0 && (e2 === `siege` ? H(`siegeInfo`, {}) : H(`contestInfo`, { id: e2 }));
}
var gd = () => {
  To() === null && !N.instance && $a(M) >= 9 && H(`hoangLangInfo`, {});
}, _d = () => {
  !Fo() && !N.instance && $a(M) >= zi && H(`thiDauInfo`, {});
}, vd = class {
  #e = a(0);
  get at() {
    return r(this.#e);
  }
  set at(e2) {
    o(this.#e, e2, true);
  }
  get armed() {
    return B.now < this.at;
  }
  tap(e2) {
    B.now < this.at ? (this.at = 0, e2()) : this.at = B.now + 3e3;
  }
}, yd = `#2fa866`, bd = `#4f8fe0`, xd = `#e14b62`;
function Sd(e2) {
  let t2 = At[N.mapId]?.vault && Go.msg ? Go.msg : null, n2 = t2 ? Nr[t2.vault] : null;
  if (!t2 || !n2) return null;
  if (t2.survival) return wd(t2, e2);
  let r2 = t2.phase === `won` || t2.phase === `lost`, i2 = R(t2.phase === `prep` ? t2.startsAt : t2.endsAt, B.sec), a2 = t2.steps === 0, o2 = t2.phase === `wave` ? n2.waves[t2.step - 1]?.kind : void 0, s2 = t2.phase === `prep` ? O(`ui.vault.prep`) : t2.phase === `won` ? O(`ui.vault.done`) : t2.phase === `lost` ? a2 ? O(`ui.vault.towerEnd`, { n: t2.step - 1 }) : O(`ui.vault.failed`) : o2 === `guard` ? O(`ui.vault.guard`, { step: n2.waves.slice(0, t2.step).filter((e3) => e3.kind === `guard`).length, total: n2.waves.filter((e3) => e3.kind === `guard`).length }) : o2 === `collapse` ? O(`ui.vault.collapse`) : o2 === `escort` ? O(`ui.vault.kieu.ph${n2.waves.slice(0, t2.step).filter((e3) => e3.kind === `escort`).length === 1 ? 1 : 2}`) : a2 ? O(t2.phase === `boss` ? `ui.vault.floorBoss` : `ui.vault.floor`, { n: t2.step }) : t2.phase === `boss` ? O(`ui.vault.guardian`) : O(`ui.vault.wave`, { step: t2.step, total: t2.steps - 1 }), c2 = At[N.mapId]?.vault?.pillars, l2 = t2.pillars?.length && c2?.length === t2.pillars.length ? t2.pillars.map((e3, t3) => ({ hp: e3, side: _i(c2, t3), x: c2[t3][0] })) : null, u2 = l2?.filter((e3) => e3.hp > 0 && e3.hp < 30).sort((e3, t3) => e3.hp - t3.hp)[0], d2 = l2?.filter((e3) => e3.hp > 0).length ?? 0, f2 = t2.phase === `lost` && !!l2 && !d2, p2 = t2.phase === `wave` && o2 === `collapse`, m2 = Td(t2, n2, o2), h2 = m2?.alert || (p2 && ba.floorWarn ? O(`ui.vault.floorWarn`) : u2 ? O(`ui.vault.pillarWeak`, { side: O(`ui.vault.side.${u2.side}`) }) : ``), g2 = a2 || t2.phase === `prep` ? null : r2 ? t2.phase === `won` ? 1 : null : t2.phase === `boss` ? 1 : Math.max(0, (t2.step - 1) / Math.max(1, t2.steps - 1)), _2 = a2 && !r2, v2 = () => {
    e2.run(() => H(`vaultLeave`, {}), { until: () => Xo.traveling });
  }, y2 = t2.phase === `prep` ? O(`ui.vault.firstIn`, { sec: i2 }) : t2.phase === `won` ? O(`ui.vault.backInReward`, { sec: i2 }) : t2.phase === `lost` ? O(`ui.vault.backIn`, { sec: i2 }) : ``, ee2 = O(`ui.vault.leave`), te2 = { glyph: m2 ? `tinh-toa` : `castle`, accent: r2 ? t2.phase === `won` ? `var(--jade-500)` : `var(--rose-600)` : `var(--sky-500)`, title: `${z.vault(t2.vault)}${t2.diff ? ` · ${O(`ui.vault.${t2.diff}`)}` : ``}`, sub: h2 || m2?.sub || (f2 ? O(`ui.vault.pillarsLost`) : p2 ? O(`ui.vault.chip.collapse`) : s2), subTone: m2?.tone ?? (h2 || t2.phase === `lost` ? `danger` : t2.phase === `won` ? `success` : void 0), secs: i2, warn: !r2 && i2 <= 60 && t2.phase !== `prep`, progress: g2, progressLabel: a2 ? `` : s2, stats: t2.phase === `wave` || t2.phase === `boss` ? [...a2 ? [{ icon: `pagoda`, value: String(t2.step), tip: O(`ui.vault.floor`, { n: t2.step }) }] : [], { icon: `daemon-skull`, value: String(t2.left), tip: O(`ui.actCard.monsters`) }, ...l2 && !r2 ? [{ icon: `tinh-tru`, value: `${d2}/${l2.length}`, tip: O(`ui.vault.pillarsUp`), tone: d2 === 1 ? `danger` : void 0 }] : [], ...m2?.stat ? [m2.stat] : []] : [], lines: [...h2 || p2 || m2?.sub ? [{ text: s2 }] : [], ...m2?.lines ?? [], ...t2.level && !n2.tower && !n2.guild ? [{ text: O(`ui.vault.mobLevel`, { level: eo(t2.level) }), tone: `accent` }] : [], ...l2 ? l2.map((e3) => ({ text: e3.hp ? O(`ui.vault.pillarLine`, { side: O(`ui.vault.side.${e3.side}`), pct: e3.hp }) : O(`ui.vault.pillarFell`, { side: O(`ui.vault.side.${e3.side}`) }), tone: e3.hp ? e3.hp < 30 ? `danger` : void 0 : `muted` })) : [], ...y2 ? [{ text: y2 }] : [], ...t2.members ? [{ text: O(`ui.vault.inside`, { n: t2.members }) }] : []], tip: o2 === `guard` ? O(`ui.vault.chip.guard`) : m2?.rule, act: _2 ? void 0 : { label: ee2, run: v2 } }, b2 = _2 ? { label: ee2, icon: `exit-door`, confirm: O(`ui.vault.leaveTower`), run: v2, busy: e2.on } : null, x2 = l2 && !r2 ? [...l2].sort((e3, t3) => e3.x - t3.x).map((e3) => {
    let t3 = O(`ui.vault.side.${e3.side}`), n3 = e3.hp > 0 && e3.hp < 30;
    return { icon: `tinh-tru`, frac: e3.hp / 100, color: n3 ? xd : yd, name: t3, value: e3.hp ? oa(e3.hp) : ``, tone: n3 ? xd : yd, down: !e3.hp, alert: n3, tip: e3.hp ? O(`ui.vault.pillarLine`, { side: t3, pct: e3.hp }) : O(`ui.vault.pillarFell`, { side: t3 }) };
  }) : null, S2 = n2.waves.length;
  return { card: te2, towerLeave: b2, strip: x2, waves: !a2 && !l2 && !m2 && (t2.phase === `wave` || t2.phase === `boss`) && S2 > 0 && S2 <= 4 ? [...n2.waves.map((e3, n3) => {
    let r3 = n3 + 1, i3 = t2.phase === `boss` || r3 < t2.step, a3 = t2.phase === `wave` && r3 === t2.step, o3 = e3.mobs.reduce((e4, t3) => e4 + t3.count, 0);
    return { icon: `daemon-skull`, frac: i3 ? 1 : a3 ? Math.max(0.08, 1 - t2.left / Math.max(1, o3)) : 0, color: i3 ? yd : bd, name: O(`ui.vault.waveN`, { n: r3 }), dim: !i3 && !a3, done: i3, tip: O(`ui.vault.wave`, { step: r3, total: S2 }) };
  }), { icon: `crowned-skull`, frac: +(t2.phase === `boss`), color: xd, name: ``, dim: t2.phase !== `boss`, tip: O(`ui.vault.guardian`) }] : null, route: m2?.route ?? null, boons: [], votes: [], choiceNote: `` };
}
var Cd = { attack: `crossed-swords`, guard: `shield`, heal: `heart-plus` };
function wd(e2, t2) {
  let n2 = e2.survival, r2 = !!n2.until, i2 = !!n2.dead, a2 = n2.until || n2.guardUntil || (e2.phase === `prep` ? e2.startsAt : e2.endsAt), o2 = Math.min(5, Math.max(1, e2.step)), s2 = () => {
    t2.run(() => H(`vaultLeave`, {}), { until: () => Xo.traveling });
  }, c2 = r2 && !i2 ? ri.map((t3) => ({ label: `${t3 === `attack` ? `+` : t3 === `guard` ? `−` : ``}${Math.round(ni[t3] * 100)}%`, tip: O(`ui.phongLo.${t3}`), icon: Cd[t3], variant: n2.chose === t3 ? `primary` : `soft`, disabled: t3 !== `heal` && n2[t3] >= 2, run: () => H(`vaultChoice`, { id: e2.id, stage: n2.stage, boon: t3 }) })) : [], l2 = n2.voting && !i2 ? [{ label: O(`ui.phongLo.deeper`), variant: n2.vote === true ? `primary` : `soft`, run: () => H(`vaultChoice`, { id: e2.id, stage: n2.stage, vote: true }) }, { label: O(`ui.phongLo.withdraw`, { votes: n2.votes, needed: n2.needed }), variant: n2.vote === false ? `primary` : `soft`, run: () => H(`vaultChoice`, { id: e2.id, stage: n2.stage, vote: false }) }] : [], u2 = R(a2, B.sec), d2 = n2.outcome && O(`ui.phongLo.result.${n2.outcome}`), f2 = n2.missed?.stage === n2.stage && n2.missed, p2 = f2 ? O(f2.reason === `dead` ? `ui.phongLo.missedDead` : `ui.phongLo.missedScore`, { n: f2.stage }) : ``, m2 = n2.banked ? O(`ui.phongLo.banked`, { n: n2.banked }) : n2.training ? O(`ui.phongLo.training`) : d2 && !p2 ? O(`ui.phongLo.noBank`) : ``, h2 = !r2 && !d2 && !n2.saving && n2.contribution !== void 0 ? n2.contribution : void 0, g2 = h2 === void 0 ? `` : O(`ui.phongLo.contribution`, { n: h2, max: 3 }), _2 = r2 ? p2 : ``;
  return { card: { glyph: `anvil-impact`, accent: n2.outcome === `cleared` ? yd : d2 && n2.outcome !== `withdraw` ? xd : `var(--gold-500)`, title: O(`ui.phongLo.name`), secs: u2, warn: !d2 && u2 <= 15, sub: d2 || (i2 ? O(`ui.phongLo.spectate`) : n2.saving ? O(`ui.phongLo.saving`) : r2 ? O(`ui.phongLo.rest`) : e2.phase === `prep` ? O(`ui.vault.prep`) : O(`ui.phongLo.stage${o2}`)), ...d2 ? { subTone: n2.outcome === `cleared` ? `success` : n2.outcome === `withdraw` ? `gold` : `danger` } : {}, stats: [{ icon: `crossed-swords`, value: `${o2}/5`, tip: O(`ui.phongLo.stage`, { n: o2 }) }, ...e2.pillars ? [{ icon: `tinh-tru`, value: `${e2.pillars.filter(Boolean).length}/${e2.pillars.length}`, tip: O(`ui.vault.pillarsUp`) }] : [], ...h2 === void 0 ? n2.banked ? [{ icon: `envelope`, value: String(n2.banked), tip: m2 }] : [] : [{ icon: `envelope`, value: `${h2}/3`, tip: g2 }]], lines: [...m2 ? [{ text: m2, tone: `success` }] : [], ...p2 ? [{ text: p2, tone: `danger` }] : [], ...g2 ? [{ text: g2 }] : [], { text: O(`ui.phongLo.rewards`) }], tip: O(`ui.phongLo.rule`), ...d2 ? { act: { label: O(`ui.vault.leave`), run: s2 } } : {} }, towerLeave: d2 || c2.length ? null : { label: O(`ui.vault.leave`), icon: `exit-door`, confirm: O(`ui.phongLo.leaveRun`), run: s2, busy: t2.on, disabled: n2.saving }, strip: !r2 && !d2 ? e2.pillars?.map((e3, t3) => ({ icon: `tinh-tru`, frac: e3 / 100, color: e3 < 30 ? xd : yd, name: String(t3 + 1), value: oa(e3), down: !e3, alert: e3 < 30, tip: O(`ui.vault.pillarsUp`) })) ?? [1, 2, 3, 4, 5].map((e3) => ({ icon: e3 === 5 ? `crowned-skull` : `daemon-skull`, frac: e3 <= n2.stage ? 1 : e3 === o2 ? 0.35 : 0, color: e3 < o2 ? yd : bd, name: String(e3), done: e3 <= n2.stage, dim: e3 > o2, tip: O(`ui.phongLo.stage`, { n: e3 }) })) : null, waves: null, route: null, boons: c2, votes: l2, choiceNote: _2 };
}
function Td(e2, t2, n2) {
  let r2 = At[N.mapId]?.vault?.path, i2 = At[N.mapId]?.vault?.stop;
  if (!r2 || !t2.waves.some((e3) => e3.kind === `escort`)) return null;
  let a2 = e2.toa, o2 = a2?.hp ?? 100, s2 = e2.phase === `boss` || e2.phase === `won` ? 100 : a2?.at ?? 0, c2 = Ci(r2), l2 = i2 !== void 0 && c2 ? Math.round(Ci(r2.slice(0, i2 + 1)) / c2 * 100) : null, u2 = t2.waves.flatMap((e3) => e3.mobs).find((e3) => pt[e3.monster]?.elite)?.monster, d2 = u2 ? z.monster(u2) : ``, f2 = ba.toaBite, p2 = e2.phase === `wave` || e2.phase === `boss`, m2 = l2 !== null && (e2.phase === `boss` || e2.phase === `won` || s2 > l2), h2 = e2.phase === `lost` && o2 <= 0, g2 = p2 ? o2 < 30 ? O(`ui.vault.kieu.weak`) : f2 ? O(e2.phase === `boss` ? `ui.vault.kieu.bite` : `ui.vault.kieu.ambush`, { mob: z.monster(f2) }) : n2 === `escort` && a2?.blocked === `elite` ? O(`ui.vault.kieu.elite`, { mob: d2 }) : n2 === `escort` && a2?.blocked === `mob` ? O(`ui.vault.kieu.mob`) : `` : ``, _2 = !g2 && n2 === `escort` && a2?.blocked === `alone`, v2 = h2 ? O(`ui.vault.kieu.broken`) : e2.phase === `won` ? O(`ui.vault.kieu.won`) : g2 ? `` : _2 ? O(`ui.vault.kieu.alone`) : n2 === `escort` ? O(`ui.vault.kieu.walk`) : ``, y2 = O(`ui.vault.kieu.toa`, { pct: o2 });
  return { alert: g2, sub: v2, tone: g2 || h2 ? `danger` : _2 ? `gold` : e2.phase === `won` ? `success` : void 0, stat: { icon: `tinh-toa`, value: `${o2}%`, tip: y2, tone: o2 < 30 ? `danger` : void 0 }, lines: [{ text: y2, tone: o2 < 30 ? `danger` : void 0 }, { text: O(`ui.vault.kieu.road`, { pct: s2 }) }, ...d2 && l2 !== null ? [{ text: m2 ? O(`ui.vault.kieu.stopDown`, { mob: d2 }) : O(`ui.vault.kieu.stop`, { mob: d2, pct: l2 }), tone: m2 ? `muted` : void 0 }] : []], rule: O(`ui.vault.kieu.rule`, { near: 5, block: 3, mob: d2 }), route: { at: s2 / 100, rider: `tinh-toa`, riderTip: y2, alert: !!g2 && p2, idle: _2 || h2, label: p2 && s2 < 100 ? oa(s2) : ``, pins: u2 && l2 !== null ? [{ at: l2 / 100, head: Rs(u2), ring: xd, done: m2, label: m2 ? `` : oa(l2), tip: m2 ? O(`ui.vault.kieu.stopDown`, { mob: d2 }) : O(`ui.vault.kieu.stop`, { mob: d2, pct: l2 }) }] : [], end: `kieu-gay`, endOn: e2.phase === `won`, endTip: O(`ui.vault.kieu.end`) } };
}
function Ed() {
  let e2 = ba.mech;
  if (!e2) return null;
  let t2 = R(e2.ends, B.sec), n2 = z.monster(e2.boss);
  if (e2.kind === `khien`) {
    let r3 = S(e2.el);
    return { card: { glyph: Rc[e2.el], accent: `var(--sky-500)`, title: O(`ui.mech.khien`, { el: z.element(e2.el) }), sub: O(`ui.mech.khienBreak`, { el: z.element(r3) }), subTone: `accent`, secs: t2, warn: t2 <= 10, secsTip: z.effect(`yvKhien`), stats: [{ icon: Rc[r3], value: O(`ui.mech.khienX`, { k: 3 }), tip: O(`ui.mech.breaker`, { el: z.element(r3) }) }], lines: [{ text: n2 }, { text: z.effectDesc(`yvKhien`), tone: `muted` }] }, vuc: null };
  }
  let r2 = e2.eyes.length || 3, i2 = e2.eyes.filter(Boolean).length, a2 = i2 === r2;
  return { card: { glyph: ht.yvVuc.icon, accent: `var(--gold-500)`, title: z.effect(`yvVuc`), sub: a2 ? O(`ui.mech.vucHolding`) : M.dv ? O(`ui.mech.dao`) : O(`ui.mech.vucNeed`, { n: r2 }), subTone: a2 ? `success` : `danger`, secs: t2, warn: true, secsTip: z.effect(`yvVuc`), lines: [{ text: n2 }, { text: `${O(`ui.mech.eyes`)} · ${i2}/${r2}` }, ...M.dv && !a2 ? [{ text: O(`ui.mech.vucNeed`, { n: r2 }) }] : [], { text: z.effectDesc(`yvVuc`), tone: `muted` }], tip: M.dv ? O(`ui.mech.dao`) : void 0 }, vuc: { eyes: e2.eyes, held: i2, n: r2, all: a2, hold: e2.hold, pct: oa(Math.round(e2.hold * 100)), tip: O(`ui.mech.eyes`) } };
}
var Dd = { chinh: `chienSuChinh`, ta: `chienSuTa` }, Od = (e2) => e2?.length ? [{ text: O(`ui.xwar.board`), tone: `muted` }, ...e2.map((e3) => ({ text: `[${e3.tag}] ${O(`ui.xwar.pts`, { pts: e3.pts })}` }))] : [{ text: O(`ui.xwar.notCounted`), tone: `muted` }];
function kd() {
  let e2 = At[N.mapId]?.war ? Xa.msg : null;
  if (!e2) return null;
  let t2 = Ra(), n2 = R(e2.phase === `live` ? e2.endsAt : e2.startsAt, B.sec), r2 = qa(), i2 = Za(e2, `chinh`) + Za(e2, `ta`), a2 = { glyph: t2 ? `stars-stack` : `crossed-swords`, accent: t2 ? `var(--purple-600)` : `var(--rose-600)`, title: t2 ? O(`ui.tv.title`) : Ua() ? O(`ui.xwar.title`) : O(`ui.lfgGoal.war`), sub: e2.phase === `live` ? e2.side ? O(`ui.war.leftSide`, { side: Ya(e2.side) }) : O(`ui.war.left`) : e2.last ? e2.last.winner === `draw` ? O(`ui.war.draw`) : O(`ui.war.won`, { name: Ya(e2.last.winner) }) : O(`ui.war.ended`), secs: e2.phase === `live` ? n2 : null, warn: n2 <= 60, act: { label: O(`ui.vault.leave`), run: () => t2 ? H(`eventLeave`, {}) : Ea.xinfo.home ? H(`crossHome`, {}) : ss(Dd[r2 ?? `chinh`]) } }, o2 = e2.me ? z.warRank(e2.me.rank ?? 1) : ``;
  return a2.stats = [...[`chinh`, `ta`].map((t3) => {
    let n3 = e2.vuc?.sides[t3];
    return { icon: n3 ? `flag:${n3}` : `fac:${t3}`, value: k(Za(e2, t3)), tip: Ya(t3), note: O(`ui.war.players`, { n: e2.online[t3] }).replace(/[()（）]/g, ``), tone: r2 === t3 ? `gold` : void 0 };
  }), ...e2.me ? [{ icon: `stars-stack`, value: String(e2.me.points), tip: O(`ui.war.points`), note: o2, tone: (e2.me.rank ?? 1) >= 4 ? `gold` : void 0 }] : []], a2.lines = [...e2.me ? [{ text: [o2, (e2.me.streak ?? 0) >= 2 ? O(`ui.war.streak`, { n: e2.me.streak ?? 0 }) : ``, (e2.morale ?? 1) > 1 ? O(`ui.war.morale`, { k: k(e2.morale ?? 1) }) : ``].filter(Boolean).join(` · `), tone: `accent` }] : [], ...e2.phase !== `live` && e2.last && Ua() ? Od(e2.last.servers) : []], a2.tip = e2.flags ? O(`ui.war.flagsTip`) : void 0, { card: a2, mine: r2, frac: i2 ? Za(e2, `chinh`) / i2 : 0.5, ends: [`chinh`, `ta`].map((t3) => e2.vuc?.sides[t3] ? `flag:${e2.vuc.sides[t3]}` : `fac:${t3}`), flags: e2.flags ?? null, tuong: e2.tuong ?? null };
}
function Ad() {
  let e2 = Po();
  if (!e2) return null;
  let t2 = ho.msg[e2.id], n2 = t2 ? R(t2.phase === `live` ? t2.endsAt : t2.startsAt, B.sec) : 0, r2 = e2.id === `tienMinh` ? t2?.bosses?.[0] : void 0, i2 = r2 && !r2.dead ? bn(r2.hp) : 1, a2 = e2.id === `thanTuong` ? t2?.bosses ?? [] : [], o2 = t2?.phase === `live`, s2 = o2 && r2?.lead ? `${r2.dead ? O(`ui.contest.hud.bossDown`) : O(`ui.contest.hud.bossLead`)}: «${r2.lead}»` : ``;
  return { card: { glyph: e2.id === `tienMinh` ? `tien-minh` : `than-tuong`, accent: `var(--gold-500)`, title: Ns(e2.id), go: fd(e2.id), onDetail: () => hd(e2.id), sub: `${t2?.tier === void 0 ? `` : Ps(e2.id, t2.tier)}${t2?.phase === `announce` ? O(`ui.contest.hud.announceSoon`) : ``}`, secs: n2, warn: o2 && n2 <= 60, stats: o2 ? [{ icon: `stars-stack`, value: Ka(t2.me?.pts ?? 0), tip: Ja(O(`ui.contest.capMyPts`)), note: O(`ui.contest.hud.rank`, { n: t2.me?.rank ?? `—` }), tone: `gold` }, { icon: `pagoda`, value: Ka(t2.guild?.pts ?? 0), tip: Ja(O(`ui.contest.capGuildPts`)), note: O(`ui.contest.hud.rank`, { n: t2.guild?.rank ?? `—` }), tone: `accent` }, ...r2 && !r2.dead ? [{ icon: `tien-minh`, value: `×${i2}`, tip: O(`ui.contest.hud.multTip`), tone: i2 >= 3 ? `danger` : i2 >= 2 ? `gold` : void 0 }] : []] : [], lines: [...s2 ? [{ text: s2, tone: `muted` }] : [], ...o2 ? t2.top.slice(0, 3).map((e3, n3) => ({ text: `${O(`ui.contest.hud.rank`, { n: n3 + 1 })} · ${e3.name} · ${Ka(e3.pts)}`, tone: e3.name === t2.guild?.name ? `accent` : `muted` })) : [], ...t2?.phase === `announce` ? [{ text: O(`ui.contest.hud.waiting`) }] : [], { text: od(e2.id) }], act: { label: O(`ui.contest.leave`), run: md }, ...o2 && r2 && !r2.dead ? { progress: r2.hp, progressIcon: `tien-minh`, progressLabel: O(`ui.contest.hud.multTip`) } : {} }, gens: o2 ? a2.map((e3) => ({ id: e3.id, dead: !!e3.dead, art: na(`mob/${e3.id}`) ? `mob/${e3.id}` : ``, tip: e3.lead ? `${e3.dead ? O(`ui.contest.hud.genEaten`) : O(`ui.contest.hud.genLead`)}: «${e3.lead}»` : `` })) : [] };
}
function jd() {
  return !At[N.mapId]?.sectTrial || !M.sect ? null : { card: { glyph: `yin-yang`, accent: `var(--gold-500)`, title: O(`ui.sectTrial.card`, { sect: z.sect(M.sect) }), sub: O(`ui.sectTrial.cardSub`), tip: O(`ui.sectTrial.rule`), act: { label: O(`ui.story.sectTrial`), icon: `yin-yang`, run: () => {
    L.npc = { id: `chuyenMonSu`, kind: `sectTrial` };
  } } } };
}
function Md(e2) {
  let t2 = e2.tcTake ?? 0, n2 = Math.min(e2.tcGive ?? 0, 3), r2 = { take: t2, takes: 2, give: n2, gives: 3 }, i2 = t2 > 0 || !!e2.tcUp, a2 = n2 > 0 || !!e2.tcDown;
  return !i2 && !a2 ? e2.near ? O(`ui.daoHoa.tcNone`, { gap: 4 }) : `` : (!i2 || t2 >= r2.takes) && (!a2 || n2 >= r2.gives) ? O(`ui.daoHoa.tcDone`) : O(i2 && a2 ? `ui.daoHoa.tcLine` : i2 ? `ui.daoHoa.tcTakeOnly` : `ui.daoHoa.tcGiveOnly`, r2);
}
function Nd() {
  let e2 = uo() ? ho.daoHoa : null;
  if (!e2) return null;
  let t2 = R(e2.phase === `live` ? e2.endsAt : e2.startsAt, B.sec), n2 = e2.phase === `live`, r2 = null;
  if (n2) for (let t3 = 0; t3 < 5; t3++) {
    let n3 = Dn(e2.startsAt, t3);
    if (B.sec < n3 + 3e4) {
      r2 = { i: t3, at: n3 };
      break;
    }
  }
  let i2 = e2.bonus >= 1 - 1e-9, a2 = n2 && !e2.near ? O(`ui.daoHoa.comeCloser`) : ``, o2 = n2 ? Md(e2) : ``, s2 = n2 && r2 ? B.sec >= r2.at ? O(`ui.daoHoa.qOpen`, { i: r2.i + 1, n: 5 }) : O(`ui.daoHoa.qSoon`, { i: r2.i + 1, n: 5, time: La(Math.ceil((r2.at - B.sec) / 1e3)) }) : ``, c2 = !!r2 && B.sec >= r2.at;
  return { card: { glyph: `dao-hoa`, accent: `var(--rose-500)`, title: Ns(`daoHoa`), sub: a2 || (c2 ? s2 : ``) || (n2 ? O(`ui.daoHoa.stoking`) : e2.phase === `announce` ? O(`ui.daoHoa.stokingSoon`) : O(`ui.daoHoa.burntOut`)), subTone: a2 ? `danger` : c2 ? `gold` : void 0, secs: t2, warn: n2 && t2 <= 60, go: fd(`daoHoa`), act: { label: O(`ui.contest.leave`), run: md }, stats: n2 ? [{ icon: `dao-hoa`, value: `+${Math.round(e2.bonus * 100)}%`, tip: Ja(O(`ui.daoHoa.capFire`)), tone: `gold` }, { icon: `linh-moc`, value: String(e2.stokers), tip: Ja(O(`ui.daoHoa.capStokers`)) }, { icon: `lightning-helix`, value: Wa(e2.gained), tip: Ja(O(`ui.daoHoa.capGained`)), note: k(e2.gained) }] : [], lines: [...a2 ? [{ text: a2, tone: `danger` }] : [], ...s2 ? [{ text: s2, tone: `gold` }] : [], ...o2 ? [{ text: o2 }] : []] }, fire: n2 ? Math.max(0, Math.min(1, e2.bonus / 1)) : null, stoked: n2 && e2.stoked ? O(`ui.daoHoa.stokedNote`) : ``, stoke: n2 && !e2.stoked && !i2 ? { label: O(`ui.daoHoa.stoke`, { cost: k(e2.cost) }), icon: `tien-ngoc`, variant: `primary`, run: () => H(`daoHoaStoke`, {}) } : null };
}
function Pd() {
  let e2 = To(), t2 = yo.msg, n2 = B.sec, r2 = (e3) => La(Math.max(0, e3) / 1e3), i2 = O(`ui.hoangLang.tip`, { mult: k(Ui) }), a2 = k(t2?.me?.kills ?? 0);
  if (e2 !== null && e2 > 0) {
    let o2 = rd(`leader`, n2), s2 = t2?.gate && t2.gate.endsAt > n2 ? t2.gate : null, c2 = !!s2 && !!_a.me && te(_a.me, s2) <= 3, l2 = t2 ? R(t2.endsAt, n2) : null, u2 = Math.floor(Math.max(0, t2?.left ?? 0) / 1e3), d2 = l2 !== null && u2 < l2, f2 = d2 ? u2 : l2, p2 = [];
    s2 && p2.push({ text: O(`ui.hoangLang.card.gate`, { x: Math.round(s2.x), y: Math.round(s2.y), secs: R(s2.endsAt, n2) }), tone: `gold` }), t2?.leader ? p2.push({ text: O(`ui.hoangLang.card.leaderUp`, { x: t2.leader.x, y: t2.leader.y }), tone: `danger` }) : (t2?.coolUntil ?? 0) > n2 && p2.push({ text: O(`ui.hoangLang.card.leaderCool`, { time: r2(t2.coolUntil - n2) }), tone: `muted` });
    let m2 = t2?.leader;
    return { card: { glyph: `an-hoang-lang`, accent: `var(--gold-500)`, title: O(`ui.hoangLang.floor.${e2}`), secs: f2, warn: f2 !== null && f2 <= 60, sub: p2[0]?.text, subTone: p2[0]?.tone, secsTip: O(d2 ? `ui.actCard.quota` : `ui.actCard.langClose`), stats: [d2 ? { icon: `hourglass`, value: La(l2 ?? 0), tip: O(`ui.actCard.langClose`) } : { icon: `hourglass`, value: r2(t2?.left ?? 0), tip: O(`ui.actCard.quota`) }, { icon: `crossed-swords`, value: a2, tip: O(`ui.actCard.kills`) }, { icon: `locked-chest`, value: `${o2.left}/${o2.max}`, tip: o2.text, tone: o2.left ? void 0 : `muted` }], lines: p2.slice(1), progress: t2?.leader || (t2?.coolUntil ?? 0) > n2 ? null : t2?.meter ?? 0, progressLabel: O(`ui.hoangLang.card.meter`), go: m2 ? { label: O(`ui.bosses.go`), icon: `footprint`, run: () => us({ map: N.mapId, x: m2.x, y: m2.y, label: z.monster(`tuongBinhThongLinh`) }) } : void 0, act: { label: O(`ui.hoangLang.card.leave`), run: md }, tip: i2 }, foot: s2 ? c2 ? { label: O(`ui.hoangLang.card.enterGate`), icon: `portal`, variant: `primary`, run: () => H(`hoangLangGate`, {}) } : { label: O(`ui.hoangLang.card.goGate`), icon: `footprint`, variant: `soft`, run: () => us({ map: N.mapId, x: s2.x, y: s2.y, label: O(`ui.hoangLang.card.vault`) }) } : null };
  }
  if (e2 === 0) {
    let e3 = rd(`vault`, n2), o2 = t2?.vault && t2.vault.safeUntil > n2 ? O(`ui.hoangLang.card.safe`, { secs: R(t2.vault.safeUntil, n2) }) : ``;
    return { card: { glyph: `locked-chest`, accent: `var(--rose-500)`, title: O(`ui.hoangLang.card.vault`), secs: t2?.vault ? R(t2.vault.endsAt, n2) : null, warn: !!t2?.vault && R(t2.vault.endsAt, n2) <= 60, sub: o2 || void 0, subTone: `success`, stats: [{ icon: `hourglass`, value: r2((t2?.vault?.nextWaveAt ?? n2) - n2), tip: O(`ui.actCard.nextWave`) }, { icon: `crossed-swords`, value: a2, tip: O(`ui.actCard.kills`) }, { icon: `locked-chest`, value: `${e3.left}/${e3.max}`, tip: e3.text, tone: e3.left ? void 0 : `muted` }], tip: i2 }, foot: { label: O(`ui.hoangLang.card.leaveVault`), icon: `exit-door`, confirm: O(`ui.hoangLang.card.leaveConfirm`), run: md } };
  }
  return !(e2 === null && !N.instance && $a(M) >= 9 && t2 && (t2.phase === `live` || t2.phase === `announce`) && t2.left > 0) || !t2 ? null : { card: { glyph: `an-hoang-lang`, accent: `var(--gold-500)`, title: O(`ui.hoangLang.title`), secs: R(t2.phase === `live` ? t2.endsAt : t2.startsAt, n2), sub: pd(t2.phase === `live` ? O(`ui.hoangLang.card.remind`) : O(`ui.hoangLang.card.remindSoon`)), go: { label: O(`ui.bosses.go`), icon: `footprint`, run: () => ss(Ki) }, tip: i2 }, foot: null };
}
var Fd = { thien: `thien-nhan`, dia: `dia-nhan`, nhan: `nhan-nhan` }, Id = { ally: `var(--jade-500)`, foe: `var(--rose-500)`, npc: `var(--silver-500)` }, Ld = { phaTranLoi: `pha-tran-loi`, hoMachPhu: `ho-mach-phu`, chienKy: `chien-ky` };
function Rd() {
  let e2 = Va.msg, t2 = Ia() ? e2?.room : void 0, n2 = e2 ? R(e2.phase === `live` ? e2.endsAt : e2.startsAt, B.sec) : 0;
  if (t2 && e2) {
    let r3 = t2.structs.filter((e3) => e3.kind === `pillar`), i2 = t2.structs.filter((e3) => e3.kind === `gate`), a2 = (e3) => aa(`ui.siege.gateShort.${e3.key}`) ? O(`ui.siege.gateShort.${e3.key}`) : e3.key, o2 = (e3) => aa(`ui.siege.gate.${e3.key}`) ? O(`ui.siege.gate.${e3.key}`) : At[N.mapId]?.siege?.gates.find((t3) => t3.key === e3.key)?.name ?? e3.key, s2 = (e3) => {
      let n3 = Ba(e3.owner);
      return n3 === `ally` ? O(`ui.siege.hud.ownerAlly`) : n3 === `npc` ? O(`ui.siege.hud.ownerNpc`) : O(`ui.siege.hud.ownerFoe`, { guild: t2.guilds.find((t3) => t3.gid === e3.owner)?.name ?? `` });
    }, c2 = Oa.guild?.id ?? 0, l2 = [...t2.guilds].sort((e3, t3) => t3.pillars - e3.pillars)[0], u2 = r3.filter((e3) => e3.owner === c2).length, d2 = t2.sallyAt === void 0 ? 0 : R(t2.sallyAt, B.sec), f2 = t2.sallyAt === void 0 ? [] : i2.filter((e3) => e3.hp > 0 && !e3.open), p2 = l2 && l2.pillars ? { ally: l2.gid === c2, text: l2.gid === c2 ? O(`ui.siege.hud.leadMe`, { n: u2 }) : O(`ui.siege.hud.lead`, { guild: l2.name, n: l2.pillars }) } : null, m2 = { glyph: `dia-mach`, accent: t2.defending ? `var(--jade-500)` : `var(--rose-500)`, title: z.territory(t2.terr), go: fd(`siege`), onDetail: () => hd(`siege`), sub: `${t2.defending ? O(`ui.siege.hud.defend`) : O(`ui.siege.hud.attack`)}${e2.phase === `announce` ? ` · ${O(`ui.siege.hud.soon`)}` : ``}`, secs: n2, warn: e2.phase === `live` && n2 <= 60, stats: e2.phase === `live` ? [{ icon: `dia-nhan`, value: `${u2}/${r3.length}`, tip: O(`ui.actCard.eyes`), tone: p2?.ally ? `success` : void 0 }, { icon: `stars-stack`, value: Ka(t2.me.pts), tip: O(`ui.siege.hud.merit`), note: O(`ui.contest.hud.rank`, { n: t2.me.rank || `—` }), tone: `gold` }, { icon: `crossed-swords`, value: `${t2.me.kills}/${t2.me.deaths}`, tip: O(`ui.siege.hud.kd`) }] : [], lines: [...e2.phase === `live` ? p2 ? [{ text: p2.text, tone: p2.ally ? `success` : `danger` }] : [] : [{ text: O(`ui.siege.hud.waiting`) }], { text: od(`siege`) }], act: { label: O(`ui.contest.leave`), run: md } }, h2 = O(`ui.siege.hud.sallyTip`, { secs: Ut / 1e3 }), g2 = O(`ui.siege.hud.sally`);
    return { card: m2, remind: false, live: e2.phase === `live`, pip: j.narrow ? 26 : i2.length >= 4 ? 28 : 32, slot: j.narrow ? 28 : 34, gates: i2.map((e3) => ({ key: e3.key, name: i2.length > 1 ? a2(e3) : ``, down: e3.hp <= 0, open: !!e3.open, frac: e3.hp, ring: e3.open ? `var(--gold-400)` : Id[Ba(e3.owner)], text: O(`ui.siege.hud.pipGate`, { name: o2(e3), state: e3.hp <= 0 ? O(`ui.siege.hud.gateDown`) : e3.open ? O(`ui.siege.hud.gateOpen`) : `${Math.ceil(e3.hp * 100)}%` }) })), eyes: r3.map((e3) => ({ key: e3.key, glyph: Fd[e3.key], side: Ba(e3.owner), frac: e3.hp, ring: Id[Ba(e3.owner)], name: z.monster(En[e3.key]), text: O(`ui.siege.hud.pipEye`, { name: z.monster(En[e3.key]), owner: s2(e3), hp: Math.ceil(e3.hp * 100) }) })), kit: Rn.flatMap((e3) => {
      let n3 = t2.kit[e3];
      if (!n3 || e3 === `chienKy` && n3.have <= 0) return [];
      let r4 = Math.max(0, R(n3.readyAt ?? 0, B.sec)), i3 = n3.have > 0 && n3.left > 0 && r4 <= 0;
      return [{ id: e3, icon: Ld[e3], count: r4 > 0 ? void 0 : n3.have, dim: !n3.have || n3.left <= 0, cd: r4 > 0 ? Math.min(1, r4 / (Pn[e3].cdMs / 1e3)) : 0, cdText: r4 > 0 ? String(r4) : ``, ok: i3, tip: O(`ui.siege.kit.${e3}`, { have: n3.have, left: n3.left }), name: z.item(e3), run: () => {
        i3 && H(`siegeUse`, { id: e3 });
      } }];
    }), sally: t2.sallyAt === void 0 || !f2.length ? null : d2 > 0 ? { wait: { frac: Math.min(1, d2 / 180), text: String(d2) }, gates: [], tip: h2, name: g2 } : { wait: null, gates: f2.map((e3) => ({ key: e3.key, corner: i2.length > 1 ? a2(e3) : ``, label: `${g2} ${a2(e3)}`, run: () => H(`siegeGate`, { key: e3.key }) })), tip: h2, name: g2 } };
  }
  let r2 = e2?.mine?.target ?? Jt.find((t3) => {
    let n3 = e2?.terrs.find((e3) => e3.id === t3);
    return !!n3?.attackers.length && n3.owner?.gid === e2?.mine?.gid;
  });
  return Ia() || N.instance || !Oa.guild || !r2 || e2?.phase !== `live` && e2?.phase !== `announce` || !e2 || !r2 ? null : { card: { glyph: `dia-mach`, accent: `var(--rose-500)`, title: O(`ui.gact.siegeName`), sub: `${z.territory(r2)} · ${e2.phase === `live` ? O(`ui.contest.stateLive`) : O(`ui.contest.stateSoon`)} · ${O(`ui.contest.goIn`)}`, secs: n2, go: fd(`siege`), tip: O(`ui.siege.hud.remindTip`), lines: [{ text: od(`siege`) }], onDetail: () => hd(`siege`) }, live: false, pip: 0, slot: 0, gates: [], eyes: [], kit: [], sally: null, remind: true };
}
function zd(e2) {
  let t2 = (e3) => e3 === N.mapId ? `here` : `away`, n2 = (e3) => Math.round(e3 * 100), r2 = Pa(), i2 = !!Ma(), a2 = !!r2 && r2.map === N.mapId, o2 = id(B.sec), s2 = !!r2 && (i2 || a2) && t2(r2.map) === e2, c2 = r2 ? zn[r2.tier] : null;
  if (s2 && r2 && c2) {
    let e3 = D.marks.find((e4) => r2.hp > e4), t3;
    t3 = i2 && !a2 ? O(`ui.tongVan.remote`, { map: z.map(r2.map), state: r2.phase === `rally` ? O(`ui.tongVan.stateRally`) : O(`ui.tongVan.stateGo`) }) : i2 ? r2.phase === `rally` ? O(`ui.tongVan.rallySub`, { have: r2.have ?? 0, need: r2.need ?? c2.minEscort }) : r2.stop > 0 ? O(`ui.tongVan.station`, { st: r2.st, s: r2.stop }) : r2.escorts ? O(`ui.tongVan.rolling`, { st: r2.st }) : O(`ui.tongVan.stalled`, { r: D.escortR }) : r2.phase === `rally` ? O(`ui.tongVan.robRally`, { tier: z.tongVanTier(r2.tier) }) : e3 === void 0 ? O(`ui.tongVan.robDone`, { tier: z.tongVanTier(r2.tier) }) : O(`ui.tongVan.robSub`, { tier: z.tongVanTier(r2.tier), mk: n2(e3), n: D.baoPerMark });
    let s3 = i2 || r2.phase === `rally` ? R(r2.ends, B.sec) : null, l3 = i2 && a2 && r2.phase === `go` && r2.credit !== void 0 ? r2.credit : null, u3 = i2 && a2 && r2.phase === `go` && sn($a(M), r2.map), d3 = ga.scene?.ctrl.pos, f3 = l3 !== null && !!d3 && Math.hypot(d3.x - r2.x, d3.y - r2.y) > D.creditR, p3 = u3 ? O(`ui.tongVan.highHud`) : f3 ? O(`ui.tongVan.far`) : ``, m3 = l3 !== null && !p3 ? [{ icon: `hand`, value: `${n2(l3)}%`, tip: O(`ui.tongVan.credit`, { pct: n2(l3), need: n2(D.credit) }), tone: l3 < D.credit ? `danger` : `success` }] : [];
    i2 && a2 && r2.phase === `go` && !r2.stop && r2.escorts && m3.push({ icon: `three-friends`, value: String(r2.escorts), tip: O(`ui.tongVan.escortsN`, { n: r2.escorts }) }), a2 && r2.phase === `go` && $a(M) >= D.minLevel && m3.push({ icon: `tieu-bao`, value: `${o2.n}/${o2.max}`, tip: o2.text, tone: o2.n >= o2.max ? `muted` : void 0 });
    let h3 = () => {
      H(`tongVanList`, {}), us({ map: r2.map, x: r2.x, y: r2.y, cart: r2.gid, labelKey: `ui.tongVan.cartLabel` });
    };
    return { card: { glyph: `an-tong-van`, accent: i2 ? `var(--jade-500)` : `var(--rose-500)`, tone: i2 ? `gold` : `navy`, title: i2 ? O(`ui.tongVan.hudTitle`, { tier: z.tongVanTier(r2.tier) }) : O(`ui.tongVan.robTitle`, { guild: Qa(r2.guild) }), sub: p3 || t3, subTone: p3 ? `danger` : void 0, stats: m3, lines: p3 ? [{ text: t3 }] : [], secs: s3, warn: !!s3 && r2.phase === `go` && s3 <= 120, progress: r2.phase === `go` && (a2 || i2) ? r2.hp : null, progressLabel: O(`ui.tongVan.hp`, { pct: n2(r2.hp) }), ticks: [...D.marks], progressIcon: `tieu-bao`, progressText: `${n2(r2.hp)}%`, progressTone: r2.hp < 0.3 ? `danger` : `success`, go: { label: O(`ui.bosses.go`), icon: `footprint`, run: h3 }, tip: O(`ui.tongVan.hudTip`) }, res: null };
  }
  let l2 = r2 && (i2 || a2) ? null : za(), u2 = l2 && t2(l2.map) === e2 ? l2 : null, d2 = u2 ? zn[u2.tier] : null;
  if (!u2 || !d2) return null;
  let f2 = u2.mine ? O(u2.outcome === `arrive` ? `ui.tongVan.resArrive` : u2.outcome === `late` ? `ui.tongVan.resLate` : `ui.tongVan.resBroken`) : O(`ui.tongVan.resRob`, { guild: Qa(u2.guild), state: O(u2.outcome === `arrive` ? `ui.tongVan.resRobArrive` : u2.outcome === `late` ? `ui.tongVan.resRobLate` : `ui.tongVan.resRobBroken`) }), p2;
  if (!u2.mine) p2 = O(`ui.tongVan.resBao`, { n: u2.bao ?? 0, today: o2.n, max: o2.max });
  else {
    let e3 = n2(u2.mine.part), t3 = z.tongVanTier(u2.tier);
    p2 = u2.outcome === `arrive` ? O(`ui.tongVan.resSubArrive`, { tier: t3, hp: n2(u2.hp), part: e3 }) : u2.outcome === `late` ? O(`ui.tongVan.resSubLate`, { tier: t3, share: n2(u2.share), part: e3 }) : O(`ui.tongVan.resSubBroken`, { tier: t3, part: e3 });
  }
  let m2 = u2.mine && u2.prev !== void 0 && u2.outcome === `arrive` ? O(u2.hp >= u2.prev ? `ui.tongVan.resPrevUp` : `ui.tongVan.resPrevDown`, { pct: n2(u2.prev) }) : ``, h2 = u2.mine, g2 = !!h2?.mail && !!Bo.mail.list.find((e3) => e3.id === h2.mail)?.claimed, _2 = [];
  h2?.chest && (h2.contrib && _2.push({ icon: `hand`, value: `+${h2.contrib}`, tip: O(`ui.tongVan.contrib`, { n: h2.contrib }), tone: `accent` }), h2.guildExp && _2.push({ icon: `pagoda`, value: `+${Wa(h2.guildExp)}`, tip: O(`ui.tongVan.guildExp`, { n: k(h2.guildExp) }) }), h2.lots && _2.push({ icon: `dau-bao`, value: String(h2.lots), tip: O(`ui.tongVan.lots`, { n: h2.lots }), tone: `accent` })), u2.bao && _2.push({ icon: `tieu-bao`, value: `+${u2.bao}`, tip: O(`ui.tongVan.resBaoTag`, { n: u2.bao }) });
  let v2 = h2 && !h2.chest && h2.why ? O(`ui.tongVan.resNo.${h2.why}`, { need: n2(D.credit) }) : ``, y2 = [];
  return h2?.chest && h2.mail ? y2.push({ claim: true, ready: !g2, label: O(g2 ? `ui.tongVan.resClaimed` : `ui.tongVan.resClaim`), run: () => {
    h2.mail && (so(), H(`mailClaim`, { id: h2.mail }));
  } }) : h2?.chest && y2.push({ label: O(`ui.tongVan.resMail`), icon: `envelope`, variant: `primary`, run: () => I(`mail`, true) }), h2?.lots && y2.push({ label: O(`ui.tongVan.resLots`), icon: `dau-bao`, variant: `soft`, run: () => P(`dauBao`) }), { card: { glyph: `an-tong-van`, accent: u2.mine ? u2.outcome === `arrive` ? `var(--jade-500)` : `var(--rose-500)` : `var(--gold-500)`, tone: u2.mine ? `gold` : `navy`, title: f2, sub: m2 || v2 || void 0, subTone: m2 ? u2.hp >= (u2.prev ?? 0) ? `success` : `danger` : v2 ? `danger` : void 0, stats: _2.slice(0, 3), lines: [{ text: p2 }, ..._2.slice(3).map((e3) => ({ text: e3.tip }))], close: { label: O(`ui.tongVan.resClose`), run: () => {
    Fa.result = null;
  } }, go: Sr.tongVan.offers.length ? { label: O(`ui.tongVan.shop`), icon: `an-tong-van`, run: () => {
    L.tongVanView = `shop`, P(`tongVan`);
  } } : void 0 }, res: { chest: h2?.chest ?? null, foot: y2 } };
}
function Bd() {
  let e2 = co.wedding && co.wedding.ends > B.sec ? co.wedding : null;
  if (!e2) return null;
  let t2 = e2.a === M.name || e2.b === M.name;
  return { card: { glyph: `hearts`, accent: `#e9416f`, title: `${O(`ui.story.wedding`)} · ${O(`ui.wedding.tier.${e2.tier}`)}`, sub: `${e2.a} ♥ ${e2.b}`, subTone: `love`, secs: R(e2.ends, B.sec), progress: e2.guests ? Math.min(1, e2.blessed / e2.guests) : 0, progressIcon: `hearts`, progressText: `${e2.blessed}/${e2.guests}`, progressLabel: O(`ui.wedding.blessedN`, { n: e2.blessed, g: e2.guests }), act: t2 ? void 0 : { label: O(`ui.wedding.bless`), icon: `hearts`, run: () => H(`weddingBless`, {}) } } };
}
function Vd(e2) {
  let t2 = Ha.msg;
  if (!t2 || Fo()) return null;
  let n2 = B.now >= t2.startsAt, r2 = t2.outAt ? Math.max(0, Math.ceil((t2.outAt - B.now) / 1e3)) : 0;
  return { card: { glyph: `crossed-swords`, tone: `navy`, accent: t2.outAt ? `var(--rose-500)` : `var(--gold-500)`, title: O(`ui.spar.title`), sub: n2 ? t2.outAt ? O(`ui.spar.out`, { n: r2 }) : O(`ui.spar.rule`) : O(`ui.spar.ready`), subTone: n2 ? `danger` : void 0, secs: n2 ? R(t2.endsAt, B.sec) : null, warn: !!t2.outAt || n2 && t2.endsAt - B.now < 3e4, act: { label: e2.armed ? O(`ui.spar.quitAsk`) : O(`ui.spar.quit`), icon: `flag-objective`, run: () => e2.tap(() => H(`sparQuit`, {})) }, tip: O(`ui.spar.tip`) } };
}
function Hd(e2) {
  let t2 = Fo(), n2 = No.msg, r2 = B.sec;
  if (t2) {
    let t3 = Ha.msg, i2 = !!t3, a2 = n2?.me?.state ?? `queue`, o2 = i2 && t3 ? B.now < t3.startsAt ? t3.startsAt : t3.endsAt : n2?.stageEnds, s2 = t3?.outAt ? Math.max(0, Math.ceil((t3.outAt - B.now) / 1e3)) : 0, c2 = i2 && t3?.outAt ? O(`ui.spar.out`, { n: s2 }) : i2 && t3 && B.now < t3.startsAt ? O(`ui.thiDau.card.prep`, { foe: t3.foe }) : i2 && t3 ? O(`ui.thiDau.card.vs`, { foe: t3.foe }) : n2?.me ? a2 === `fight` || a2 === `ready` ? O(`ui.thiDau.card.vs`, { foe: n2.me.foe ?? `—` }) : O(a2 === `out` ? `ui.thiDau.card.out` : a2 === `wait` ? `ui.thiDau.card.wait` : `ui.thiDau.card.queue`) : O(`ui.thiDau.card.enter`);
    return { card: { glyph: `crossed-swords`, tone: `navy`, accent: `var(--gold-500)`, title: O(`ui.thiDau.title`), sub: c2, subTone: i2 || a2 === `fight` || a2 === `ready` ? `danger` : void 0, secs: o2 ? R(o2, r2) : null, warn: !!t3?.outAt || !!o2 && R(o2, r2) <= 30, go: { label: O(`ui.thiDau.title`), icon: `crossed-swords`, run: () => I(`thiDau`, true) }, tip: `${O(`ui.thiDau.stage.${n2?.stage ?? `qual`}`)} — ${O(`ui.thiDau.rule1`)}`, stats: n2?.me ? [{ icon: `podium-winner`, value: String(n2.me.rank), tip: Ja(O(`ui.thiDau.capRank`)), tone: `gold` }, { icon: `stars-stack`, value: String(n2.me.pts), tip: Ja(O(`ui.thiDau.capPts`)) }, { icon: `crossed-swords`, value: `${n2.me.win}–${n2.me.lose}`, tip: Ja(O(`ui.thiDau.capWl`)) }] : [], act: { label: i2 ? e2.armed ? O(`ui.spar.quitAsk`) : O(`ui.spar.quit`) : O(`ui.thiDau.card.leave`), icon: i2 ? `flag-objective` : `exit-door`, run: () => {
      i2 ? e2.tap(() => H(`sparQuit`, {})) : md();
    } } }, fighting: i2 };
  }
  return !(!N.instance && $a(M) >= zi && n2?.unlocked && (n2.phase === `live` || n2.phase === `announce`) && n2.stage !== `honor` && !No.result && (n2.room || n2.phase === `announce` || n2.stage === `qual`)) || !n2 ? null : { card: { glyph: `crossed-swords`, accent: `var(--gold-500)`, title: O(`ui.thiDau.title`), secs: R(n2.phase === `live` ? n2.stageEnds ?? n2.endsAt : n2.startsAt, r2), sub: n2.room ? O(`ui.thiDau.card.back`) : n2.phase === `live` ? O(`ui.thiDau.card.remind`) : O(`ui.thiDau.card.soon`), go: { label: O(`ui.thiDau.title`), icon: `crossed-swords`, run: () => I(`thiDau`, true) }, tip: O(`ui.thiDau.rule3`, { n: 3 }) }, fighting: false };
}
var Ud = { hac: `prop/gvHac`, thuongLu: `prop/gvThuongLu`, loc: `prop/gvLoc`, yeu: `prop/gvYeu` };
function Wd(e2) {
  if (!Oo()) return null;
  let t2 = ds(), n2 = !t2 || t2.name === M.name, r2 = B.sec, i2 = t2?.g.plots ?? [], a2 = i2.filter((e3) => e3 && r2 >= e3.ripe).length, o2 = i2.filter((e3) => e3 && Ee(Do(e3), r2)).length, s2 = t2 ? i2.map((e3, n3) => !e3 && ms(t2, n3) ? n3 : -1).filter((e3) => e3 >= 0) : [], c2 = i2.reduce((e3, t3) => t3 && r2 < t3.ripe && (!e3 || t3.ripe < e3) ? t3.ripe : e3, 0), l2 = i2.filter((e3) => e3 && r2 >= e3.ripe + 18e5 && !e3.stolen && !e3.tien).length, u2 = i2.findIndex((e3) => e3 && r2 < e3.ripe), d2 = we((n2 ? M.gv?.lv : void 0) ?? t2?.g.lv ?? { linhDien: 1, danPhong: 1, ngocTuyen: 1, tinhThat: 1, hoVien: 1 }), f2 = t2?.guests ? O(`ui.gv.card.guests`, { n: t2.guests, max: 8 }) : ``, p2 = se(M.gv?.day, de(r2)), m2 = Math.max(0, 10 - p2.care), h2 = Math.max(0, 10 - p2.steal), g2 = !!t2 && !n2 && cs(t2, r2), _2 = n2 ? Ro(r2) : 0, v2 = n2 && M.gv ? ue(M.gv.lv.ngocTuyen, p2.fb ?? 0) - (p2.fish ?? 0) : 0, y2 = n2 && t2 ? re(Vt(t2.aid, de(r2), Ve(r2)), r2, p2.ev ?? 0) : [], ee2 = t2 && !n2 ? tt(p2, t2.aid) : `done`, te2 = t2 && !n2 ? Se(p2, t2.aid) : `done`, b2 = !!te2, x2 = !t2 || n2 ? O(`ui.gv.card.title`, { tier: z.gvTier(Fe(d2)) }) : O(g2 ? `ui.gv.card.revenge` : `ui.gv.card.guest`, { name: t2.name }), S2 = t2 && n2 && !a2 && c2 && c2 - r2 < 36e5 ? R(c2, r2) : null, ne2 = t2 ? n2 ? a2 || o2 ? `` : s2.length ? O(`ui.gv.card.empty`, { n: s2.length }) : c2 ? S2 === null ? O(`ui.gv.card.next`, { time: A(c2) }) : O(`ui.gv.card.nextSoon`) : `` : g2 ? O(l2 ? `ui.gv.card.revengeSub` : `ui.gv.card.revengeNone`) : t2.guest?.tour ? O(`ui.gv.card.tourSub`) : t2.home ? O(`ui.gv.card.ownerHome`) : !m2 && !h2 ? O(`ui.gv.card.noTurns`) : `` : O(e2.waitLong ? `ui.gv.card.waitLong` : `ui.gv.card.wait`), C2 = y2.length ? O(`ui.gv.evName.${y2[0].k}`) : ``, ie2 = n2 ? a2 ? { claim: true, ready: a2 > 0, icon: `herbs-bundle`, label: O(`ui.gv.card.harvest`, { n: a2 }), run: () => H(`gvHarvest`, { plot: -1 }) } : s2.length ? { label: O(`ui.gv.card.sow`, { n: s2.length }), icon: `herbs-bundle`, variant: `soft`, busy: e2.p.on, data: `sowAll`, run: () => {
    let t3 = ns(s2);
    e2.p.run(() => H(`gvPlant`, { list: t3 }), { until: () => t3.every((e3) => !!ds()?.g.plots[e3.plot]) });
  } } : _2 ? { label: O(`ui.gv.card.order`, { n: _2 }), icon: `duoc-hoi`, variant: `soft`, data: `cardOrder`, run: () => qo(`duocHoi`) } : v2 > 0 ? { label: O(`ui.gv.card.fish`, { n: v2 }), icon: `linh-ngu`, variant: `soft`, data: `cardFish`, run: () => ga.scene?.gardenFish() } : u2 >= 0 ? { label: O(fa(`thucLinhPhu`) ? `ui.gv.card.thucFree` : `ui.gv.card.thuc`), icon: `thuc-linh-phu`, variant: `soft`, data: `cardThuc`, run: () => {
    mo.sel = u2, mo.selD = 99;
  } } : null : null, ae2 = !n2 && t2 ? { like: { label: O(`ui.gv.card.like`), icon: `heart-plus`, variant: `soft`, busy: e2.lp.on, disabled: !!ee2, tip: O(ee2 ? `ui.gv.card.like.${ee2}` : `ui.gv.card.like`), data: `like`, run: () => {
    let t3 = p2.lk ?? 0;
    e2.lp.run(() => H(`gvLike`, {}), { until: () => (se(M.gv?.day, de(B.sec)).lk ?? 0) > t3 });
  } }, book: { label: O(`ui.gv.card.book`), icon: `scroll-quill`, variant: `soft`, busy: e2.bp.on, disabled: b2, tip: te2 === `cap` ? O(`ui.gv.card.bookCap`, { n: 10 }) : O(b2 ? `ui.gv.card.bookDone` : `ui.gv.card.book`), data: `book`, run: () => {
  } }, snap: { label: O(`ui.gv.card.snap`), icon: `mountains`, variant: `soft`, tip: O(`ui.gv.card.snap`), run: () => ga.scene?.snapshotGarden() }, booked: b2, owner: t2.name, aid: t2.aid } : null;
  return { card: { glyph: `gia-vien`, accent: g2 ? `var(--rose-500)` : `var(--jade-500)`, title: x2, sub: ne2 || void 0, secs: S2, tip: O(n2 ? `ui.gv.card.tip` : `ui.gv.card.guestTip`), stats: t2 && !n2 && !t2.guest?.tour ? [{ icon: `heart-plus`, value: `${m2}/10`, tip: Ja(O(`ui.gv.bh.careCap`)), tone: m2 ? `success` : `muted` }, { icon: `hand`, value: `${h2}/10`, tip: Ja(O(`ui.gv.bh.stealCap`)), tone: h2 ? g2 ? `danger` : void 0 : `muted` }] : t2 && n2 ? [...a2 ? [{ icon: `herbs-bundle`, value: String(a2), tip: O(`ui.gv.card.ripe`, { n: a2 }), tone: `success` }] : [], ...o2 ? [{ icon: `sparkles`, value: String(o2), tip: O(`ui.gv.card.ev`, { d: o2 }), tone: `danger` }] : [], ...t2.guests ? [{ icon: `three-friends`, value: `${t2.guests}/8`, tip: f2.replace(/^\s*·\s*/, ``) }] : []] : [], go: e2.waitLong ? { label: O(`ui.kit.retry`), icon: `cycle`, run: () => {
    H(`gvOpen`, {}), e2.retry();
  } } : { label: O(`ui.win.giaVien`), icon: `gia-vien`, run: () => qo(n2 ? `dongPhu` : `banHuu`) }, act: { label: O(`ui.gv.card.leave`), run: md } }, mine: n2, btn: ie2, guest: ae2, ev: C2 ? { art: Ud[y2[0].k], tip: O(`ui.gv.card.visitorTip`, { who: C2 }) } : null };
}
var Gd = () => Mo(), Kd = () => j.narrow ? 20 : 22, qd = (e2, t2 = 0) => t2 >= ur(e2);
function Jd(e2, t2, n2) {
  let r2 = no(e2, t2, M.sect, M.root?.song?.el, n2);
  return j.touch ? r2.replace(/\s*[(（][^()（）]*\b[A-Z]\b[^()（）]*[)）]/g, ``) : r2;
}
var Yd = { equip: `knapsack`, skill: `spell-book`, realm: `lightning-helix` }, Xd = (e2, t2) => {
  if (zr(e2, t2)) return `footprint`;
  let n2 = e2.objectives.find((e3, n3) => !qd(e3, t2[n3]));
  return n2?.kind === `killBoss` && n2.songEl && !M.root?.song ? `song-can` : Yd[n2?.kind ?? ``] ?? `footprint`;
}, Zd = (e2) => e2 && Uo(e2.map) !== null ? e2 : null;
function Qd() {
  if (Gd()) return [];
  let e2 = M.sect;
  return Object.keys(M.quests?.active ?? {}).map((e3) => ({ id: e3, q: ir[e3] })).filter((e3) => !!e3.q).sort((e3, t2) => (e3.q.type === `main` ? -1 : 0) - (t2.q.type === `main` ? -1 : 0)).map(({ id: t2, q: n2 }) => {
    let r2 = M.quests?.active[t2] ?? [], i2 = n2.type === `main`, a2 = Xd(n2, r2);
    return { id: t2, main: i2, ready: zr(n2, r2), title: z.quest(t2), chapter: i2 ? z.questChapter(t2) : void 0, turnIn: O(`ui.qtrack.turnIn`, { name: to(n2.turnIn, e2) }), objs: n2.objectives.map((e3, n3) => {
      let i3 = r2[n3] ?? 0;
      return { text: Jd(e3, i3, t2), done: qd(e3, i3), n: i3, need: ur(e3) };
    }), icon: a2, tp: a2 === `footprint` ? Zd(Ho(t2)) : null, go: () => $o(t2) };
  });
}
function $d(e2) {
  if (Gd() || e2 || !M.quests) return;
  let t2 = fr.filter((e3) => !Cr(e3) && jr(e3, { quests: M.quests, realm: M.realm ?? 0, layer: M.layer ?? 1, tuVi: 0 }) === `available`).sort((e3, t3) => (e3.type === `main` ? -1 : 0) - (t3.type === `main` ? -1 : 0))[0];
  if (!t2) return;
  let n2 = ys({ kind: `talk`, npc: t2.giver });
  return { id: t2.id, main: t2.type === `main`, title: z.quest(t2.id), accept: O(`ui.qtrack.accept`, { name: to(t2.giver, M.sect) }), to: n2, tp: Zd(n2) };
}
function ef(e2) {
  let t2 = e2.minLevel - $a(M);
  if (t2 > 1) return O(`ui.qtrack.lockedLayers`, { n: t2, level: z.level(e2.minLevel), quest: z.quest(e2.id) });
  let n2 = We(e2.minLevel).realm === We($a(M)).realm;
  return O(n2 ? `ui.qtrack.lockedTuVi` : `ui.qtrack.locked`, { level: z.level(e2.minLevel), quest: z.quest(e2.id) });
}
function tf() {
  let e2 = Gd() ? void 0 : Yo();
  return e2 ? ef(e2) : ``;
}
var nf = (e2) => ({ label: O(`ui.contest.win`), icon: `pagoda`, run: () => P(e2) });
function rf() {
  let e2 = [], t2 = $a(M);
  if (Oa.guild && !N.instance) for (let n3 of [...[`tienMinh`, `thanTuong`].map((e3) => ({ tab: e3, glyph: e3 === `tienMinh` ? `tien-minh` : `than-tuong`, name: Ns(e3), m: ho.msg[e3], map: jn[e3].map })), { tab: `daoHoa`, glyph: `dao-hoa`, name: Ns(`daoHoa`), m: ho.daoHoa, map: qn }]) {
    let r3 = n3.m;
    if (!r3 || r3.phase !== `live` && r3.phase !== `announce` || N.mapId === n3.map || `closed` in r3 && r3.closed?.includes(Sn(n3.tab, t2))) continue;
    let i3 = r3.phase === `live`, a3 = od(n3.tab), o3 = n3.tab;
    e2.push({ key: `ev-${n3.tab}`, glyph: n3.glyph, accent: `var(--gold-500)`, title: n3.name, sub: O(i3 ? `ui.contest.stateLive` : `ui.contest.stateSoon`), subTone: i3 ? `success` : void 0, secs: R(i3 ? r3.endsAt : r3.startsAt, B.sec), progress: null, go: nf(n3.tab), tip: i3 ? void 0 : O(`ui.contest.tipSoon`), ...a3 && o3 !== `daoHoa` ? { lines: [{ text: a3 }], onDetail: () => hd(o3) } : {} });
  }
  let n2 = !N.instance && ho.auction?.can ? ho.auction.lots.filter((e3) => e3.can) : [];
  if (n2.length) {
    let t3 = n2.filter((e3) => e3.mine).length, r3 = R(Math.min(...n2.map((e3) => e3.endsAt)), B.sec);
    e2.push({ key: `dauBao`, glyph: `dau-bao`, accent: `var(--rose-500)`, title: Ns(`dauBao`), secs: r3, warn: r3 <= 60, secsTip: O(`ui.actCard.lotEnds`), progress: null, stats: [{ icon: `locked-chest`, value: String(n2.length), tip: O(`ui.actCard.lots`) }, ...t3 ? [{ icon: `hand`, value: String(t3), tip: O(`ui.actCard.lotsMine`), tone: `gold` }] : []], go: nf(`dauBao`) });
  }
  let r2 = !N.instance && t2 >= Xt.minLevel ? en(B.sec) : null;
  if (r2 && r2.phase !== `idle`) {
    let t3 = td(`fieldLeader`, B.sec), { left: n3 } = t3, i3 = R(r2.phase === `live` ? r2.endsAt : r2.startsAt, B.sec), a3 = r2.phase === `announce`;
    e2.push({ key: `fieldLeader`, glyph: `an-thu-linh`, accent: `var(--gold-500)`, title: O(`ui.bosses.fieldLeader`), secs: i3, warn: !a3 && i3 <= 60, progress: null, sub: O(a3 ? `ui.fieldLeader.soon` : n3 ? `ui.fieldLeader.where` : `ui.fieldLeader.capped`), subTone: !a3 && !n3 ? `muted` : void 0, stats: a3 ? [] : [{ icon: `locked-chest`, value: `${n3}/${t3.max}`, tip: nd(t3), tone: n3 ? void 0 : `muted` }], go: { label: O(`ui.win.bosses`), icon: `an-thu-linh`, run: () => {
      !n3 && Sr.fieldLeader.offers.length && (L.bossesTab = `shop`), I(`bosses`, true);
    } }, tip: Ds() });
  }
  let i2 = !N.instance && At[N.mapId] && gi(At[N.mapId]) && zo.msg?.phase === `live` ? zo.msg : null;
  if (i2) {
    let t3 = bi.find((e3) => e3.pts > i2.pts)?.pts, n3 = R(i2.endsAt, B.sec), r3 = i2.tran ? { text: O(`ui.tide.tranLine`, { x: Math.round(i2.tran.x), y: Math.round(i2.tran.y), secs: i2.tran.left }).replace(/(\d) (?=\p{L})/gu, `$1 `), at: { map: N.mapId, x: i2.tran.x, y: i2.tran.y, label: O(`ui.tide.variant.tran`) } } : null;
    e2.push({ key: `tide`, glyph: `wolf-howl`, tone: `navy`, accent: `var(--gold-500)`, title: `${O(`ui.tide.title`)} · ${O(`ui.tide.variant.${Ei(i2.startsAt)}`)}`, secs: n3, warn: n3 <= 60, sub: r3 ? r3.text : t3 === void 0 ? O(`ui.tide.allDone`) : O(`ui.tide.next`, { n: k(t3) }), subTone: r3 ? `gold` : t3 === void 0 ? `success` : void 0, stats: [{ icon: `stars-stack`, value: k(i2.pts), tip: Ja(O(`ui.contest.capMyPts`)) }, ...i2.rank ? [{ icon: `podium-winner`, value: String(i2.rank), tip: O(`ui.rank.yourRank`) }] : [], ...i2.tran ? [{ icon: `flag-objective`, value: `${Math.round(i2.tran.prog * 100)}%`, tip: O(`ui.actCard.tran`) }] : []], progress: t3 === void 0 ? 1 : i2.pts / t3, progressIcon: `locked-chest`, progressEnd: true, progressDone: t3 === void 0, progressText: t3 === void 0 ? void 0 : k(t3), lines: [...r3 && t3 !== void 0 ? [{ text: O(`ui.tide.next`, { n: k(t3) }) }] : [], { text: O(`ui.activity.tideLive`, { time: La(n3) }) }, ...i2.top?.length ? [{ text: O(`ui.tide.top`, { list: i2.top.map((e3, t4) => `${t4 + 1}. ${e3.name} ${k(e3.pts)}`).join(` · `) }) }] : []], go: r3 ? { label: O(`ui.bosses.go`), icon: `footprint`, run: () => us(r3.at) } : { label: O(`ui.activity.tab.cal`), icon: `wolf-howl`, run: () => {
      L.activityTab = `cal`, I(`activity`, true);
    } } });
  }
  M.trial?.lk ? e2.push(sf(M.trial.lk, M.trial.ends)) : M.trial && e2.push({ key: `trial`, glyph: `lightning-helix`, accent: `var(--purple-600)`, title: O(`ui.trial.title`), sub: O(`ui.trial.sub`), subTone: `danger`, secs: R(M.trial.ends, B.sec), warn: true, progress: null, tip: O(`ui.trial.tip`) });
  let a2 = M.treasure;
  if (!Gd() && a2?.map) {
    let t3 = { map: a2.map, x: a2.x, y: a2.y, clue: a2.clue ?? 0, cc: !!a2.cc }, n3 = 10 - Ni(M, Math.floor(B.sec / 6e4) * 6e4);
    e2.push({ key: `dig`, glyph: `treasure-map`, accent: `var(--gold-400)`, title: O(`ui.dig.title`), secs: null, progress: null, sub: O(`ui.dig.where`, { map: z.map(t3.map), x: Math.round(t3.x), y: Math.round(t3.y) }), subTone: t3.cc ? `danger` : void 0, stats: [...t3.cc ? [] : [{ icon: `spade`, value: `${n3}/10`, tip: O(`ui.actCard.digLeft`) }], ...t3.clue ? [{ icon: `footprint`, value: String(t3.clue), tip: Ja(O(`ui.dig.clue`, { n: t3.clue })) }] : []], lines: t3.cc ? [{ text: O(`ui.dig.cc`), tone: `danger` }] : [], go: { label: O(`ui.bosses.go`), icon: `footprint`, run: () => us({ map: t3.map, x: t3.x, y: t3.y, label: O(`ui.dig.title`) }) }, discard: { label: O(`ui.dig.drop`), consequence: O(`ui.dig.dropConsequence`, { item: z.item(t3.cc ? `tangBaoDoCC` : `tangBaoDo`) }), run: () => {
      let e3 = M.treasure;
      e3?.map === t3.map && e3.x === t3.x && e3.y === t3.y && (e3.clue ?? 0) === t3.clue && !!e3.cc === t3.cc && H(`treasureDrop`, {});
    } }, foot: N.mapId === t3.map && !N.instance ? { icon: `spade`, label: O(`ui.dig.dig`), run: () => H(`treasureDig`, {}) } : void 0 });
  }
  let o2 = hf();
  return o2 && e2.push(o2), e2;
}
function af() {
  vo(`race`) && !Gd() && H(`raceMine`, {});
}
var of = 0;
function sf(e2, t2) {
  let n2 = si(e2.k), r2 = ii(M.lk?.tl), i2 = n2.dmg * Si(e2.guards) * (1 - r2), a2 = R(t2, B.sec), o2 = n2.bolts.map((e3) => O(`ui.lk.bolt.${e3}`)).join(` · `), s2 = ba.trialHp >= 0 ? ba.trialHp : 1, c2 = (M.hp ?? 0) <= (M.stats?.maxHp ?? 0) * i2, l2 = B.sec - of < 3e3, u2 = `${k(Math.round(r2 * 1e4) / 100)}%`;
  return { key: `lk`, glyph: `loi-kiep`, accent: `var(--rose-500)`, title: O(e2.lx ? `ui.lk.card.luyen` : `ui.lk.card.title`, { n: e2.k + 1 }), sub: c2 ? O(`ui.lk.card.low`, { pct: Math.round(i2 * 100) }) : O(`ui.lk.card.sub`, { bolt: o2 }), subTone: c2 ? `danger` : void 0, secs: a2, warn: a2 < 15, stats: [{ icon: `three-friends`, value: String(e2.guards), tip: O(`ui.lk.card.guards`) }, { icon: `lk-xich`, value: u2, tip: O(`ui.lk.res`) }], progress: s2, progressIcon: `lk-tam-ma`, progressText: `${Math.round(s2 * 100)}%`, progressLabel: O(`ui.lk.card.hp`), progressTone: s2 < 0.3 ? `success` : void 0, act: { label: O(l2 ? `ui.lk.card.quit` : `ui.vault.leave`), icon: `exit-door`, run: () => {
    B.sec - of < 3e3 ? (of = 0, H(`lkQuit`, {})) : of = B.sec;
  } }, lines: [{ text: O(`ui.lk.kiepOf`, { n: e2.k + 1, max: 81 }) }, { text: O(`ui.lk.stage`, { lv: n2.level, pct: Math.round(i2 * 100), secs: Oi / 1e3 }) }, { text: `${O(`ui.lk.card.guards`)}${la()}${e2.guards} · ${O(`ui.lk.res`)} ${u2}` }], tip: O(`ui.lk.card.tip`) };
}
function cf() {
  if (Gd() || N.instance || $a(M) < 15) return null;
  let e2 = li(M, de(B.sec)), t2 = e2?.step ?? 0;
  if (t2 >= 10) return null;
  let n2 = e2?.task;
  if (n2 && e2) {
    let t3 = ur(n2), r2 = ys(n2);
    return { key: `th`, glyph: `scroll-unfurled`, accent: b(e2.q).color, title: O(`ui.th.stepTitle`, { n: e2.step + 1, max: 10, q: O(`ui.th.q.${e2.q}`) }), sub: Jd(n2, e2.prog), secs: null, progress: t3 > 1 ? e2.prog / t3 : null, go: r2 ? { label: O(`ui.bosses.go`), icon: `footprint`, run: () => us(r2) } : void 0, tip: O(`ui.th.tip`) };
  }
  return { key: `th`, glyph: `scroll-unfurled`, accent: `var(--gold-500)`, title: O(`ui.th.title`), secs: null, progress: null, stats: [{ icon: `scroll-unfurled`, value: `${t2}/10`, tip: O(`ui.actCard.thSteps`) }], lines: [{ text: O(`ui.th.offer`, { n: 10 - t2 }) }], tip: O(`ui.th.tip`), foot: { icon: `scroll-unfurled`, label: O(`ui.th.take`), run: () => H(`thStart`, {}) } };
}
function lf() {
  if (Gd() || N.instance) return null;
  let e2 = es();
  return e2 ? { key: `soon`, soon: e2, quiet: true, glyph: e2.icon, accent: `var(--sky-600)`, title: O(`ui.soon.title`, { name: e2.name }), sub: O(`ui.soon.at`, { level: z.level(e2.level) }), secs: null, lines: e2.why ? [{ text: e2.why }] : [], go: { label: O(`ui.soon.go`), icon: `lightning-helix`, run: () => F(`canhGioi`) } } : null;
}
var uf = `c1_binhCanh`, df = (() => {
  let e2 = ir[uf]?.chapter, t2 = fr.filter((t3) => t3.type === `main` && t3.chapter === e2);
  return t2.slice(0, t2.findIndex((e3) => e3.id === uf) + 1).map((e3) => e3.id);
})();
function ff() {
  let e2 = M.quests, t2 = df[0];
  if (Gd() || N.instance || !e2 || !t2 || (M.realm ?? 0) > 0 || e2.done.includes(`c1_binhCanh`) || !e2.done.includes(t2)) return null;
  let n2 = df.findIndex((t3) => !e2.done.includes(t3)), r2 = df.map((t3, r3) => ({ id: t3, title: z.quest(t3), done: e2.done.includes(t3), now: r3 === n2 })), i2 = Ke(1, 1), a2 = et.findIndex((e3) => e3.level === i2), o2 = et[a2], s2 = Math.max(1, M.welfare?.login?.n ?? 0), c2 = Ct[s2];
  return { stages: r2, done: r2.filter((e3) => e3.done).length, gift: M.root ? Wn({ root: M.root }, a2) : o2?.reward, login: c2 ? { day: s2 + 1, reward: c2 } : void 0 };
}
function pf() {
  let e2 = ff();
  if (!e2) return null;
  let t2 = e2.stages.length, n2 = Object.keys(M.quests?.active ?? {}).find((e3) => ir[e3]?.type === `main`);
  return { key: `day1`, day1: e2, glyph: `flag-objective`, accent: `var(--gold-500)`, title: O(`ui.day1.title`), secs: null, sub: O(`ui.day1.sub`, { n: t2 - e2.done, realm: z.realm(1) }), progress: e2.done / t2, progressIcon: `locked-chest`, progressEnd: true, progressText: `${e2.done}/${t2}`, go: { label: O(`ui.day1.go`), icon: `footprint`, run: () => n2 ? $o(n2) : F(`canhGioi`) }, tip: O(`ui.day1.tip`, { quest: z.quest(uf), realm: z.realm(1), list: Object.entries(vs).filter(([, e3]) => !e3.quest && e3.level === Ke(1, 1)).map(([e3]) => O(`ui.win.${e3}`)).join(` · `) }) };
}
function mf() {
  let e2 = M.lichLuyen;
  if (Gd() || N.instance || !e2) return null;
  let t2 = { kind: `kill`, monster: e2.m, count: e2.need }, n2 = ys(t2);
  return { key: `ll`, glyph: `crossed-swords`, accent: `var(--jade-500)`, title: O(`ui.ll.title`), sub: Jd(t2, e2.n), secs: null, progress: e2.n / e2.need, go: n2 ? { label: O(`ui.bosses.go`), icon: `footprint`, run: () => us(n2) } : void 0, tip: O(`ui.ll.tip`) };
}
function hf() {
  if (Gd() || N.instance || !vo(`race`)) return null;
  let e2 = B.sec, t2 = Vo(Wo(e2), e2).flatMap(([, e3]) => e3), n2 = $r(t2, V.mine, e2), r2 = n2 ? on[n2] : void 0;
  if (!r2 || xo(r2, e2) !== `live` || V.trackHide === Oe(e2)) return null;
  let i2 = V.mine[r2.id], a2 = Tn(r2, e2).to - e2, o2 = mt(e2);
  if (!(o2 >= 1 && o2 <= 14) && !(a2 <= 864e5 && (i2?.pos || Zr(i2)))) return null;
  let s2 = t2.filter((t3) => t3.count && t3.count === r2.count && xo(t3, e2) === `live`), c2 = [];
  i2?.pos && c2.push({ icon: `podium-winner`, value: O(`ui.race.myPos`, { pos: k(i2.pos) }), tip: O(`ui.rank.yourRank`), tone: `gold` }), i2 && i2.v > 0 && c2.push({ icon: bo(r2), value: lo(r2, i2.v), tip: O(`ui.race.what`, { what: Qo(r2) }) });
  let l2 = Oe(e2), u2 = a2 <= 72e5;
  return !u2 && a2 <= 864e5 && c2.push({ icon: `hourglass`, value: U(a2), tip: O(`ui.race.closesIn`, { left: U(a2) }), tone: `danger` }), { key: `race`, glyph: bo(r2), accent: `var(--gold-500)`, title: `${z.event(r2.id)}${s2.length > 1 ? ` ×${s2.length}` : ``}`, sub: Io(r2, { me: i2 ?? null }, e2).sub, subTone: i2?.nx ? `success` : void 0, secs: u2 ? Math.ceil(a2 / 1e3) : null, warn: u2, stats: c2, progress: i2?.nx ? i2.v / (i2.v + i2.nx[1]) : null, lines: s2.length > 1 ? [{ text: O(`ui.race.sameCount`, { list: s2.filter((e3) => e3.id !== r2.id).map((e3) => z.event(e3.id)).join(` · `) }) }] : void 0, go: { label: O(`ui.race.open`), icon: `podium-winner`, run: () => {
    L.raceSel = r2.id, L.raceTab = `race`, L.raceFrom = `tracker`, I(`race`, true);
  } }, ...u2 ? {} : { close: { label: O(`ui.race.hideToday`), run: () => {
    oo(l2), ya(`race_action`, { board_type: r2.id, action: `hide`, source: `tracker` });
  } } }, tip: O(`ui.race.what`, { what: Qo(r2) }) };
}
function gf() {
  Oa.guild && (H(`contestInfo`, { id: `tienMinh` }), H(`contestInfo`, { id: `thanTuong` }), H(`daoHoaInfo`, {}), H(`siegeInfo`, {}), H(`auctionList`, {}));
}
var _f = (e2, t2) => [...e2].sort((e3, n2) => Number(t2(n2)) - Number(t2(e3)) || n2.points - e3.points)[0], vf = (e2, t2) => e2.filter((e3) => t2 < e3.end).sort((e3, t3) => e3.at - t3.at)[0], yf = () => M, bf = () => {
  H(`bossList`, {}), H(`warInfo`, {}), H(`vaultInfo`, {}), H(`tideInfo`, {}), H(`contestInfo`, { id: `tienMinh` }), H(`contestInfo`, { id: `thanTuong` }), H(`daoHoaInfo`, {}), H(`hoangLangInfo`, {}), H(`siegeInfo`, {}), H(`thiDauInfo`, {}), H(`tongVanList`, {});
}, xf = (e2) => M.welfare?.act?.day === de(e2) ? M.welfare.act : void 0, Sf = (e2) => Gt(yf(), e2), Cf = () => Le.filter((e2) => !e2.gate || Ko() && E(yf()) >= He), wf = () => {
  L.windows.activity = false, L.windows.events = false;
}, Tf = () => {
  L.activityTab = `cal`, I(`activity`, true), L.windows.events = false;
}, Ef = (e2, t2) => {
  ss(e2), t2();
}, Df = (e2) => Ef(e2, wf), Of = (e2, t2, n2) => {
  L.npc = { id: e2, kind: t2 }, n2();
}, kf = (e2, t2) => Of(e2, t2, wf), Af = () => {
  let e2 = E(yf()), t2 = ki(e2), n2 = t2.filter((e3) => !gs(e3.id)), r2 = (n2.length ? n2 : t2).sort((e3, t3) => (Ai(t3)?.[1] ?? 0) - (Ai(e3)?.[1] ?? 0))[0], i2 = r2 ? vi(r2).sort((e3, t3) => t3.level - e3.level) : [], a2 = i2.find((t3) => t3.level <= e2) ?? i2.at(-1), o2 = a2 && r2.spawns.find((e3) => e3.monster === a2.id);
  r2 && o2 && (us({ map: r2.id, x: o2.x + o2.w / 2, y: o2.y + o2.h / 2, label: z.map(r2.id), fight: true }), wf());
}, jf = () => (zo.msg ?? pi(B.sec)).phase === `live` ? Af() : Tf();
function Mf(e2) {
  let t2 = (t3) => Ef(t3, e2), n2 = (t3, n3) => Of(t3, n3, e2);
  return { daily: () => I(`quests`, true), vault: () => n2(`biCanhSu`, `vault`), worldBoss: () => I(`bosses`, true), war: () => t2(`chienSu`), boss: () => I(`bosses`, true), craft: () => t2(`danSu`), enhance: () => t2(`luuThietThu`), market: () => I(`market`, true), sign: () => I(`welfare`, true), guildSign: () => I(`guild`, true), arena: () => I(`arena`, true), tower: () => n2(`tranThapSu`, `tower`), hoangLang: () => t2(`thuLangLao`), giaVien: () => {
    e2(), H(`gvHome`, {});
  }, tide: jf, tidePts: jf, kill: Af, arenaWin: () => I(`arena`, true), warKill: () => t2(`chienSu`), refine: () => t2(`luuThietThu`), craftGear: () => t2(`luuThietThu`), treasure: () => I(`inventory`, true), gboss: () => I(`guild`, true), thuongHoi: () => {
    let t3 = cf();
    (t3?.go ?? t3?.foot)?.run(), e2();
  }, tienMinh: () => P(`tienMinh`), thanTuong: () => P(`thanTuong`), daoHoa: () => P(`daoHoa`), siege: () => P(`siege`), boiLinh: () => {
    co.view = `nurture`, I(`companion`, true);
  }, onKiem: () => {
    L.swordTab = `nur`, I(`sword`, true);
  }, boiLuan: () => {
    L.mlTab = `nur`, I(`menhLuan`, true);
  }, cosStar: () => I(`avatar`, true), hongMong: () => {
    ps(`socket`, `fuse`), t2(`luuThietThu`);
  }, lkTuy: () => F(`loiKiep`), ttTuy: () => F(`tinhTu`), tuTam: () => {
    let t3 = (M.inventory ?? []).find((e3) => e3.id === Ii);
    t3 ? (Ku(t3.uid), I(`inventory`, true)) : I(`mail`, true), e2();
  }, thuDraw: () => {
    V.kdTab = `thu`, I(`kyDuyen`, true);
  }, kdDraw: () => {
    V.kdTab = `xam`, I(`kyDuyen`, true);
  } };
}
var Nf = Mf(wf), Pf = Ft(`${Math.floor(D.openFrom / 60)}:${D.openFrom % 60}`, D.openTo - D.openFrom, 0);
function Ff(e2) {
  let t2 = $u(), n2 = en(e2), r2 = Xa.msg ?? Pr(e2), i2 = zo.msg ?? pi(e2), a2 = yo.msg ?? Hi(e2), o2 = No.msg ?? Ri(e2), s2 = wo(E(yf())), c2 = td(`fieldLeader`, e2);
  return [{ key: `wb`, glyph: `crowned-skull`, title: `${O(`ui.lfgGoal.worldBoss`)}${t2 ? ` · ${z.monster(t2.id)}` : ``}`, live: t2 ? !!t2.alive : Fn(e2).phase === `live`, sub: ud(`wb`, e2), go: () => I(`bosses`, true), goLabel: O(`ui.win.bosses`) }, { key: `tranMon`, glyph: `crowned-skull`, title: z.monster(Pt), live: os(e2).phase === `live`, sub: po(e2), tip: O(`ui.tranMon.rules`), go: as() ? void 0 : go, goLabel: O(`ui.tranMon.gate`) }, ...E(yf()) < Xt.minLevel ? [] : [{ key: `fieldLeader`, glyph: `an-thu-linh`, title: O(`ui.bosses.fieldLeader`), live: n2.phase === `live`, sub: n2.phase === `live` ? `${O(`ui.activity.flLive`, { time: A(n2.endsAt) })}${c2.left ? `` : ` · ${O(`ui.activity.flCapped`)}`}` : O(`ui.activity.flNext`, { time: A(n2.startsAt), left: U(n2.startsAt - e2) }), go: () => I(`bosses`, true), goLabel: O(`ui.win.bosses`) }], { key: `war`, glyph: `yin-yang`, title: O(`ui.lfgGoal.war`), live: r2.phase === `live`, sub: ud(`war`, e2), go: () => Df(`chienSu`), goLabel: O(`ui.activity.go`) }, ...Ea.xinfo.go && E(yf()) >= 9 ? [(() => {
    let t3 = qi(e2), n3 = !!Ea.xinfo.signed && t3.phase !== `idle`;
    return { key: `xwar`, glyph: `crossed-swords`, title: O(`ui.xwar.title`), tag: O(`ui.xwar.tag`), live: t3.phase !== `idle`, sub: t3.phase === `live` ? O(`ui.xwar.live`, { time: A(t3.endsAt) }) : n3 ? O(`ui.xwar.signed`, { time: A(t3.startsAt) }) : t3.phase === `announce` ? O(`ui.xwar.soon`, { time: A(t3.startsAt) }) : O(`ui.xwar.next`, { day: Bf(t3.startsAt), time: A(t3.startsAt), left: U(t3.startsAt - e2) }), tip: O(`ui.xwar.rule`, { days: Vi.map((e3) => O(`ui.weekday.${ye(e3)}`)).join(` · `), at: ve(Vi[0]), min: Vi[0].durationMs / 6e4 }), go: () => {
      L.windows.activity = false, H(`crossGo`, {});
    }, goLabel: t3.phase === `live` ? O(`ui.war.signupNow`) : n3 ? O(`ui.war.signedBtn`, { time: U(t3.startsAt - e2) }) : O(`ui.war.signup`) };
  })()] : [], { key: `hoangLang`, glyph: `an-hoang-lang`, title: O(`ui.hoangLang.title`), live: a2.phase === `live`, sub: a2.phase === `live` ? O(`ui.hoangLang.live`, { time: A(a2.endsAt) }) : a2.phase === `announce` ? O(`ui.hoangLang.soon`, { time: A(a2.startsAt) }) : O(`ui.hoangLang.next`, { time: A(a2.startsAt), left: U(a2.startsAt - e2) }), go: () => Df(`thuLangLao`), goLabel: O(`ui.activity.go`) }, ...E(yf()) < 9 ? [] : [{ key: `tide`, glyph: `wolf-howl`, title: O(`ui.tide.title`), live: i2.phase === `live`, sub: ud(`tide`, e2), tip: O(`ui.activity.tideRule`, { h: wi.periodMs / 36e5, m: wi.durationMs / 6e4 }), go: Af, goLabel: O(`ui.activity.toField`) }], ...[[`tienMinh`, `tien-minh`, Ns(`tienMinh`)], [`thanTuong`, `than-tuong`, Ns(`thanTuong`)], [`daoHoa`, `dao-hoa`, Ns(`daoHoa`)]].map(([t3, n3, r3]) => {
    let i3 = t3 === `daoHoa` ? ho.daoHoa ?? Cn(e2) : ho.msg[t3] ?? Qt(e2, jn[t3].slots);
    return { key: t3, glyph: n3, title: r3, live: i3.phase === `live` || i3.phase === `announce`, sub: i3.phase === `live` ? O(`ui.contest.liveEnds`, { time: A(i3.endsAt) }) : i3.phase === `announce` ? O(`ui.contest.soonOpens`, { time: A(i3.startsAt) }) : O(`ui.contest.nextGuild`, { time: A(i3.startsAt), left: U(i3.startsAt - e2) }), go: () => {
      L.windows.activity = false, P(t3);
    }, goLabel: O(`ui.activity.go`) };
  }), (() => {
    let t3 = Va.msg ?? an(e2), n3 = t3.phase === `live` || t3.phase === `announce`;
    return { key: `siege`, glyph: `dia-mach`, title: O(`ui.gact.siegeName`), live: n3, sub: t3.phase === `live` ? O(`ui.contest.liveEnds`, { time: A(t3.endsAt) }) : t3.phase === `announce` ? O(`ui.contest.soonOpens`, { time: A(t3.startsAt) }) : O(`ui.contest.nextGuild`, { time: A(t3.startsAt), left: U(t3.startsAt - e2) }), go: () => {
      L.windows.activity = false, P(`siege`);
    }, goLabel: O(`ui.activity.go`) };
  })(), ...E(yf()) < D.minLevel ? [] : (() => {
    let t3 = Fa.listAt ? Fa.list.runs : [], n3 = Oa.guild?.id, r3 = Ae(e2, Pf), i3 = { key: `tongVan`, glyph: `an-tong-van`, title: O(`ui.tongVan.title`), live: !!n3 && !Fa.list.done && Kt(e2), sub: r3.phase === `live` ? O(`ui.contest.liveEnds`, { time: A(r3.endsAt) }) : O(`ui.contest.nextAt`, { time: A(r3.startsAt), left: U(r3.startsAt - e2) }), tip: n3 ? O(`ui.tongVan.calIdle`, { state: Fa.list.done ? O(`ui.tongVan.calDone`) : O(`ui.tongVan.calNot`) }) : O(`ui.tongVan.calNoGuild`), go: () => {
      L.windows.activity = false, P(`tongVan`);
    }, goLabel: O(`ui.activity.go`) }, a3 = (e3) => Ur(e3, yf()) && !sn(E(yf()), e3), o3 = [...t3].sort((e3, t4) => Number(t4.gid === n3) - Number(e3.gid === n3) || Number(a3(t4.map)) - Number(a3(e3.map)) || t4.tier - e3.tier);
    return [i3, ...o3.slice(0, 3).map((e3) => ({ key: `tongVan-${e3.gid}`, glyph: `an-tong-van`, title: O(`ui.tongVan.calRun`, { guild: e3.guild, tier: z.tongVanTier(e3.tier) }), live: !gs(e3.map), sub: (e3.phase === `rally` ? O(`ui.tongVan.runRally`, { map: z.map(e3.map) }) : O(`ui.tongVan.runRow`, { map: z.map(e3.map), pct: Math.round(e3.hp * 100), st: e3.st })) + (gs(e3.map) ? ` · ${O(`ui.map.needLevel`, { level: gs(e3.map) })}` : ``), ...gs(e3.map) ? {} : { go: () => {
      L.windows.activity = false, us({ map: e3.map, x: e3.x, y: e3.y, cart: e3.gid, labelKey: `ui.tongVan.cartLabel` });
    }, goLabel: O(`ui.chat.goThere`) } })), ...o3.length > 3 ? [{ key: `tongVan-more`, glyph: `an-tong-van`, title: O(`ui.tongVan.calMore`, { n: o3.length - 3 }), sub: ``, live: true, go: () => {
      L.windows.activity = false, P(`tongVan`);
    }, goLabel: O(`ui.activity.go`) }] : []];
  })(), { key: `thiDau`, glyph: `crossed-swords`, title: O(`ui.thiDau.title`), live: o2.phase === `live`, sub: o2.phase === `live` ? O(`ui.contest.liveEnds`, { time: A(o2.endsAt) }) : o2.phase === `announce` ? O(`ui.contest.soonOpens`, { time: A(o2.startsAt) }) : O(`ui.thiDau.next`, { time: A(o2.startsAt), left: U(o2.startsAt - e2) }), go: () => I(`thiDau`, true), goLabel: O(`ui.activity.go`) }, { key: `arena`, glyph: `sword-clash`, title: O(`ui.win.arena`), live: false, sub: ud(`arena`, e2), go: () => I(`arena`, true), goLabel: O(`ui.activity.go`), ...Ea.xinfo.go ? { tag: O(`ui.xwar.tag`) } : {} }, { key: `vault`, glyph: `locked-chest`, title: `${O(`ui.lfgGoal.vault`)}${Go.list[0] ? ` · ${z.vault(Go.list[0].id)}` : ``}`, live: false, sub: Go.list.length ? O(`ui.activity.vaultLine`, { n: s2 }) : O(`ui.loading.loading`), go: () => kf(`biCanhSu`, `vault`), goLabel: O(`ui.activity.go`) }, { key: `hunt`, glyph: `scroll-quill`, title: O(`ui.activity.hunt`), live: false, sub: O(`ui.activity.huntNote`), go: () => I(`quests`, true), goLabel: O(`ui.win.quests`) }, ...kn.filter((t3) => {
    if (t3.kind !== `boost`) return false;
    let n3 = Tn(t3, e2);
    return n3.live || n3.from > e2 && n3.from - e2 < 12096e5;
  }).map((t3) => {
    let n3 = Tn(t3, e2);
    return { key: t3.id, glyph: `war-drum`, title: z.event(t3.id), live: n3.live, sub: `${z.eventDesc(t3.id)} ${n3.live ? O(`ui.activity.endsIn`, { left: U(n3.to - e2) }) : O(`ui.activity.startsIn`, { left: U(n3.from - e2) })}` };
  })];
}
var If = 864e5, Lf = [[`hoangLang`, Wi], [`war`, xr], [`xwar`, Vi], [`tienMinh`, jn.tienMinh.slots], [`thanTuong`, jn.thanTuong.slots], [`daoHoa`, Gn], [`siege`, Kn], [`thiDau`, Bi], [`tranMon`, [ke]], [`tongVan`, [Pf]]], Rf = [[`wb`, _n], [`fieldLeader`, hn], [`tide`, [wi]]], zf = new Set([...Lf, ...Rf].map(([e2]) => e2)), Bf = (e2) => O(`ui.weekday.${new Date(e2 + be()).getUTCDay()}`), Vf = (e2) => Oe(e2), Hf = (e2, t2, n2) => e2.flatMap(([e3, r2]) => n2(e3) ? r2.flatMap((n3) => xe(n3, t2, t2 + If).map((t3) => ({ key: e3, at: t3, end: t3 + n3.durationMs, ann: n3.announceMs }))) : []).sort((e3, t3) => e3.at - t3.at), Uf = (e2, t2, n2) => t2 ? n2 >= e2.end ? `past` : n2 >= e2.at ? `live` : e2.at - n2 <= e2.ann ? `soon` : `next` : `day`, Wf = (e2, t2, n2, r2) => n2 === `live` ? t2.sub : n2 === `past` ? O(`ui.cal.past`) : n2 === `soon` ? O(`ui.contest.soonOpens`, { time: A(e2.at) }) : n2 === `next` ? O(`ui.cal.in`, { left: U(e2.at - r2) }) : ``;
function Gf(e2, t2, n2) {
  let r2 = new Map(e2.map((e3) => [e3.key, e3])), i2 = (e3) => r2.has(e3), a2 = Vf(n2) + t2 * If, o2 = t2 === 0, s2 = Hf(Lf, a2, i2), c2 = (e3) => {
    let t3 = Uf(e3, o2, n2);
    return e3.key === `tranMon` && t3 === `live` && !r2.get(e3.key)?.live ? `past` : t3;
  };
  return { by: r2, day0: a2, isToday: o2, line: s2, phase: c2, past: s2.filter((e3) => c2(e3) === `past`), ahead: s2.filter((e3) => c2(e3) !== `past`), repeat: Rf.filter(([e3]) => i2(e3)).map(([e3]) => ({ key: e3, slots: Hf(Rf.filter(([t3]) => t3 === e3), a2, i2) })), allDay: e2.filter((e3) => !zf.has(e3.key) && !e3.key.startsWith(`tongVan-`)), carts: e2.filter((e3) => e3.key.startsWith(`tongVan-`)) };
}
var Kf = { wb: `worldBoss`, fieldLeader: `fieldLeader`, war: `war`, xwar: `war`, hoangLang: `hoangLang`, tide: `tide`, tienMinh: `contest`, thanTuong: `contest`, daoHoa: `daoHoa`, siege: `siege`, tongVan: `tongVan`, thiDau: `thiDau`, arena: `arena`, vault: `vault`, hunt: `daily` }, qf = (e2, t2) => {
  let n2 = e2.split(`-`)[0], r2 = Kf[n2];
  return r2 ? dd(r2, t2 ? 2 : 3, jn[n2] ? n2 : void 0) : null;
}, Jf = (e2) => {
  let t2 = (e2 === `wb` ? na(`art/win-worldBoss`) ? `art/win-worldBoss` : `map/${ld()}` : Da[e2]) ?? (e2.startsWith(`tongVan`) ? `map/huyetTrach` : kn.find((t3) => t3.id === e2)?.art ?? `art/win-activity`);
  return na(t2) ? t2 : `art/win-activity`;
}, Yf = { worldBoss: `wb`, war: `war`, hoangLang: `hoangLang`, tide: `tide` }, Xf = (e2, t2) => Yf[t2] ? e2.find((e3) => e3.key === Yf[t2]) : void 0;
function Zf(e2, t2) {
  let n2 = xf(t2), r2 = Cf(), i2 = (e3) => (n2?.n[e3.key] ?? 0) >= e3.need, a2 = (e3, t3) => Number(i2(e3)) - Number(i2(t3));
  return { timed: r2.filter((e3) => Yf[e3.key]).sort((t3, n3) => a2(t3, n3) || Number(!!Xf(e2, n3.key)?.live) - Number(!!Xf(e2, t3.key)?.live)), allDay: r2.filter((e3) => !Yf[e3.key]).sort(a2), best: _f(r2.filter((t3) => !i2(t3) && Nf[t3.key] && (!Yf[t3.key] || Xf(e2, t3.key)?.live)), (e3) => !!Yf[e3.key])?.key };
}
var Qf = (e2) => e2.count === `festSpend` && (!Li().enabled || E(yf()) < Li().minLevel), $f = (e2) => kn.filter((t2) => {
  if (t2.kind === `rank` || Qf(t2)) return false;
  let n2 = Tn(t2, e2);
  return n2.live || n2.from > e2 && n2.from - e2 < 12096e5 || e2 > n2.to && e2 - n2.to < 864e5 && !!t2.tiers;
}).sort((t2, n2) => Number(Tn(n2, e2).live) - Number(Tn(t2, e2).live)), ep = (e2, t2) => t2.some((t3) => t3.ev === e2.id), tp = (e2, t2, n2, r2 = 1) => {
  let i2 = or(M.inventory ?? []);
  return lr(i2, e2, t2) && Zt(i2, n2, Math.random, true, r2, Hr(M, fn(V.wallet.topupVnd).bagSlots));
}, np = (e2) => Nt.find((t2) => t2.pass === e2.id), rp = (e2, t2) => O(e2.count === `points` || e2.count === `evChest` ? `ui.activity.pointsN` : e2.count === `spend` || e2.count === `festSpend` ? `ui.topup.ngoc` : `ui.activity.needCount`, { n: k(t2) });
function ip(e2, t2 = Date.now()) {
  if (!e2) return O(`ui.why.evClosed`);
  let n2 = e2.event ? on[e2.event] : void 0;
  if (!n2) return ``;
  let r2 = Tn(n2, t2);
  return r2.live ? `` : Number.isFinite(r2.from) && r2.from > t2 ? O(`ui.cos.shopReopen`, { event: z.event(n2.id), left: U(r2.from - t2) }) : O(`ui.why.evClosed`);
}
var ap = () => F(`canhGioi`), op = () => I(`character`, true), sp = () => Eo(jo.focus), cp = (e2) => {
  let t2 = on[e2]?.kind;
  return t2 === `topup` || t2 === `spend`;
}, lp = { 1: 0, 2: 1, 3: 3, 4: 4, 5: 5 }, up = [`all`, `own`, `locked`], dp = (e2) => ra(e2, M.sect), fp = (e2) => e2 && na(`bg/${e2}`) ? ea(`bg/${e2}`) : dp(e2), pp = [...ut.map((e2) => ({ at: e2.at, mods: e2.mods, title: `` })), ...Dt.map(([e2, t2]) => ({ at: t2, mods: {}, title: e2 }))].sort((e2, t2) => e2.at - t2.at), mp = (e2) => pp.find((t2) => t2.at > e2), hp = (e2) => {
  let t2 = mp(e2);
  return t2 ? t2.title ? O(`ui.cos.nextTitle`, { at: t2.at, title: z.title(t2.title) }) : O(`ui.cos.next`, { at: t2.at, mods: ks(t2.mods).join(` · `) }) : O(`ui.cos.maxed`);
}, gp = (e2) => {
  let t2 = C.find((t3) => t3.at > e2);
  return t2 ? O(`ui.cos.festNext`, { n: e2, at: t2.at, mods: ks(t2.mods).join(` · `) }) : O(`ui.cos.festMaxed`, { n: e2 });
}, _p = { free: `check-mark`, realm: `yin-yang`, title: `trophy`, shop: `tien-ngoc`, event: `present` }, vp = (e2) => e2.unlock.by === `shop` ? _t[Ht(e2.id)] : void 0;
function yp(e2) {
  let t2 = e2.unlock;
  return t2.by === `free` ? O(`ui.avatar.free`) : t2.by === `realm` ? O(`ui.avatar.byRealm`, { realm: z.realm(t2.at) }) : t2.by === `title` ? O(`ui.avatar.byTitle`, { title: z.title(t2.id) }) : t2.by === `shop` ? O(`ui.avatar.byShop`) : O(`ui.avatar.byEvent`);
}
function bp(e2, t2, n2) {
  if (!e2) return t2 === `` ? [O(`ui.avatar.inUse`), `soft`, true] : [O(`ui.avatar.use`), `success`, false];
  if (t2 === e2.id) return [O(`ui.avatar.inUse`), `soft`, true];
  if (n2.owned(e2.id)) return [O(`ui.avatar.use`), `success`, false];
  if (e2.unlock.by === `event`) return n2.bag(`hoaTuongHop`) ? [O(`ui.avatar.useBox`), `primary`, false] : [O(`ui.avatar.locked`), `soft`, true];
  if (e2.unlock.by === `shop`) {
    if (n2.bag(Ht(e2.id))) return [O(`ui.avatar.useScroll`), `primary`, false];
    let t3 = ip(vp(e2));
    return [O(`ui.avatar.buy`), `primary`, !!t3, t3];
  }
  return [O(`ui.avatar.locked`), `soft`, true];
}
function xp(e2, t2) {
  let n2 = e2?.unlock;
  return !n2 || t2.owned(e2.id) ? `` : n2.by === `realm` ? O(`ui.avatar.now`, { now: z.realm(M.realm ?? 0) }) : n2.by === `title` ? ft[n2.id] ? z.titleDesc(n2.id) : `` : n2.by === `event` ? O(`ui.avatar.eventHint`) : ``;
}
var Sp = (e2, t2) => e2 && { icon: t2.owned(e2.id) ? `check-mark` : _p[e2.unlock.by], text: yp(e2), ok: t2.owned(e2.id), price: t2.owned(e2.id) ? void 0 : vp(e2)?.price, have: V.wallet.ngoc }, Cp = (e2, t2) => !e2 || t2.owned(e2.id) ? void 0 : e2.unlock.by === `realm` ? ap : e2.unlock.by === `title` ? op : e2.unlock.by === `event` && !t2.bag(`hoaTuongHop`) ? sp : void 0, wp = (e2, t2, n2) => t2[1] === `primary` && e2?.unlock.by === `shop` && !n2.bag(Ht(e2.id)) ? `tien-ngoc` : void 0;
function Tp(e2, t2, n2, r2, i2) {
  if (!e2) {
    r2(() => H(`avatar`, { id: `` }), () => n2() === ``);
    return;
  }
  let a2 = e2.id;
  if (t2.owned(a2)) {
    r2(() => H(`avatar`, { id: a2 }), () => n2() === a2);
    return;
  }
  let o2 = t2.bag(e2.unlock.by === `event` ? fe : Ht(a2));
  if (o2) {
    r2(() => H(`useItem`, { uid: o2.uid }), () => t2.owned(a2));
    return;
  }
  e2.unlock.by === `shop` && i2();
}
var Ep = (e2) => e2 ? j.short ? 80 : j.narrow ? 84 : 112 : j.short ? 116 : j.narrow ? 112 : 150, Dp = /* @__PURE__ */ new Set([`rank`, `first`, `acc`, `pass`, `event`, `title`]), Op = (e2, t2) => x.filter((n2) => n2.slot === e2 && (!t2 || In(t2, n2)) && xn(n2, ha(), !!t2 && Hn(t2, n2.id)) && (Ko() || n2.src.by !== `seal` || n2.src.at !== `giaVien`)).sort(Ap), kp = new Map(x.map((e2, t2) => [e2.id, t2])), Ap = (e2, t2) => t2.tier - e2.tier || Ce(t2.src) - Ce(e2.src) || kp.get(t2.id) - kp.get(e2.id), jp = (e2) => e2.src.by === `shop` || e2.src.by === `phieu` ? _t[ze(e2.id)] : void 0, Mp = (e2) => e2.src.by === `phieu` ? `phieu` : `ngoc`, Np = (e2) => Mp(e2) === `phieu` ? V.wallet.phieu ?? 0 : V.wallet.ngoc;
function Pp(e2) {
  if (e2.src.by !== `seal`) return;
  let t2 = Sr[e2.src.at], n2 = t2.offers.findIndex((t3) => t3.id === ze(e2.id));
  return n2 < 0 ? void 0 : { ex: t2.id, i: n2, token: t2.token, cost: e2.src.cost, have: Ar(t2, (e3) => fa(e3)) };
}
var Fp = (e2) => {
  let t2 = Pp(e2);
  return !!t2 && t2.have >= t2.cost;
}, Ip = (e2) => on[e2] ? z.event(e2) : e2;
function Lp(e2) {
  let t2 = e2.src;
  switch (t2.by) {
    case `free`:
      return O(`ui.avatar.free`);
    case `realm`:
      return O(`ui.avatar.byRealm`, { realm: z.realm(t2.at) });
    case `title`:
      return O(`ui.avatar.byTitle`, { title: z.title(t2.id) });
    case `shop`:
      return O(`ui.cos.src.shop`);
    case `seal`: {
      let n2 = Pp(e2);
      return O(`ui.cos.src.seal`, { where: O(`ui.cos.where.${t2.at}`), cost: k(t2.cost), token: Sr[t2.at].herbs ? O(`ui.exchange.herbs`) : z.item(Sr[t2.at].token), have: k(n2?.have ?? 0) });
    }
    case `guild`:
      return O(`ui.cos.src.guild`, { cost: k(t2.cost), lv: t2.lv });
    case `event`:
      return O(`ui.cos.src.event`, { event: Ip(t2.ev), cost: k(t2.cost) });
    case `pass`:
      return O(t2.dx ? `ui.cos.src.passDx` : t2.premium ? `ui.cos.src.passPremium` : `ui.cos.src.pass`, { event: Ip(t2.ev) });
    case `rank`:
      return t2.top === 1 ? O(`ui.cos.src.rank1`, { event: Ip(t2.ev) }) : O(`ui.cos.src.rankTop`, { event: Ip(t2.ev), n: t2.top });
    case `first`:
      return O(`ui.cos.src.first`, { goal: z.first(t2.id) });
    case `vip`:
      return O(`ui.cos.src.vip`, { n: t2.at });
    case `acc`:
      return pn(t2.ev) ? O(`ui.profession.milestone`, { n: t2.need }) : O(`ui.cos.src.acc`, { event: Ip(t2.ev), amount: k(Yt(t2.need)) });
    case `boss`:
      return O(`ui.cos.src.boss`, { boss: z.monster(t2.boss) });
    case `gacha`:
      return O(`ui.cos.src.gacha`, { banner: Ze[t2.banner] ? z.kyDuyen(t2.banner) : t2.banner });
    case `phieu`:
      return O(`ui.cos.src.phieu`);
    case `fest`:
      return O(vt(e2) ? `ui.cos.src.festPaid` : `ui.cos.src.fest`, { month: `${Number(e2.fest.slice(5, 7))}/${e2.fest.slice(0, 4)}` });
  }
}
var Rp = { free: `check-mark`, realm: `yin-yang`, title: `trophy`, shop: `tien-ngoc`, seal: `wax-seal`, guild: `pagoda`, event: `present`, pass: `scroll-unfurled`, rank: `podium-winner`, first: `laurels`, vip: `vip-crown`, acc: `present`, boss: `crowned-skull`, gacha: `ky-duyen-thiem`, phieu: `kim-phieu`, fest: `present` };
function zp(e2, t2) {
  if (!e2 || t2.owned(e2.id)) return ``;
  if (e2.src.by === `acc` && pn(e2.src.ev)) return z.cosDesc(e2.id);
  let n2 = e2.src.by, r2 = he(e2);
  return r2 ? O(`ui.cos.hint.legend.${r2}`) : Vp(e2) ? O(`ui.cos.hint.fest`) : n2 === `phieu` ? O(`ui.cos.hint.phieu`) : n2 === `vip` ? O(`ui.cos.hint.vip`) : n2 === `boss` ? O(`ui.cos.hint.boss`) : n2 === `gacha` ? O(`ui.cos.hint.gacha`) : n2 === `acc` ? O(`ui.cos.hint.acc`) : n2 === `rank` || n2 === `first` ? O(`ui.cos.hint.rank`) : e2.src.by === `seal` ? O(Sr[e2.src.at].herbs ? `ui.cos.hint.herbs` : `ui.cos.hint.seal`) : n2 === `event` ? O(Bp(e2) ? `ui.cos.hint.eventFest` : `ui.cos.hint.event`) : n2 === `guild` ? O(`ui.cos.hint.guild`) : n2 === `pass` ? O(`ui.cos.hint.pass`) : n2 === `realm` ? O(`ui.avatar.now`, { now: z.realm(M.realm ?? 0) }) : ``;
}
var Bp = (e2) => {
  let t2 = Li();
  return t2.enabled && t2.events.some((t3) => t3.offers.some((t4) => t4.id === e2.id));
}, Vp = (e2) => e2.src.by === `fest` || e2.src.by === `rank` && Je({ id: e2.src.ev });
function Hp(e2, t2, n2) {
  if (!e2) return t2 ? [O(`ui.cos.useDefault`), `success`, false] : [O(`ui.avatar.inUse`), `soft`, true];
  if (t2 === e2.id) return [O(`ui.cos.takeOff`), `soft`, false];
  if (n2.owned(e2.id)) return [O(`ui.cos.use`), `success`, false];
  if (n2.bag(e2.id)) return [O(`ui.cos.useToken`), `primary`, false];
  if (e2.src.by === `shop` || e2.src.by === `phieu`) {
    let t3 = ip(jp(e2));
    return [O(`ui.avatar.buy`), `primary`, !!t3, t3];
  }
  return Fp(e2) ? [O(`ui.cos.exchange`), `primary`, false] : Vp(e2) ? [O(`ui.cos.openFest`), `primary`, false] : e2.src.by === `rank` || e2.src.by === `first` || e2.src.by === `seal` && e2.src.at === `race` ? [O(`ui.cos.openRace`), `primary`, false] : e2.src.by === `vip` ? [O(`ui.cos.openVip`, { n: e2.src.at }), `primary`, false] : e2.src.by === `acc` && pn(e2.src.ev) ? [O(`ui.cos.openRace`), `primary`, false] : e2.src.by === `acc` ? [cp(e2.src.ev) ? O(`ui.cos.openAcc`) : O(`ui.codex.openWin`, { name: O(`ui.win.events`) }), `primary`, false] : e2.src.by === `boss` ? [O(`ui.cos.findMarket`), `primary`, false] : e2.src.by === `gacha` ? [O(`ui.cos.openKd`), `primary`, false] : he(e2) ? [O(`ui.cos.openKdHon`), `primary`, false] : [O(`ui.avatar.locked`), `soft`, true];
}
var Up = (e2, t2, n2) => t2[1] === `primary` && (e2?.src.by === `shop` || e2?.src.by === `phieu`) && !n2.bag(e2.id) ? e2.src.by === `phieu` ? `kim-phieu` : `tien-ngoc` : void 0;
function Wp(e2, t2) {
  if (!e2 || t2.owned(e2.id) || t2.bag(e2.id)) return;
  let n2 = e2.src;
  if (n2.by === `realm`) return ap;
  if (n2.by === `title`) return op;
  if (n2.by === `event` || n2.by === `pass`) return () => Eo(n2.ev);
  if (n2.by === `guild`) return () => {
    L.guildTab = `shop`, I(`guild`, true);
  };
  if (n2.by === `seal` && !Fp(e2) && !he(e2) && n2.at !== `race`) return iu(n2.at, () => {
    j.touch && (L.windows.avatar = false);
  });
}
var Gp = (e2, t2) => e2 && { icon: t2.owned(e2.id) ? `check-mark` : Rp[e2.src.by], text: Lp(e2), ok: t2.owned(e2.id), price: t2.owned(e2.id) ? void 0 : jp(e2)?.price, have: Np(e2), cur: Mp(e2) };
function Kp(e2, t2, n2, r2, i2, a2, o2, s2) {
  if (!e2) {
    i2(() => H(`cos`, { slot: t2, id: `` }), () => s2() === ``);
    return;
  }
  let c2 = e2.id;
  if (r2.owned(c2)) {
    let e3 = n2 === c2 ? `` : c2;
    i2(() => H(`cos`, { slot: t2, id: e3 }), () => s2() === e3);
    return;
  }
  let l2 = r2.bag(c2);
  if (l2) {
    i2(() => H(`useItem`, { uid: l2.uid }), () => r2.owned(c2));
    return;
  }
  if (e2.src.by === `shop` || e2.src.by === `phieu`) a2();
  else if (Fp(e2)) {
    let t3 = Pp(e2);
    o2(t3.ex, t3.i, c2);
  } else Vp(e2) ? (jo.focus = rs(e2.id), sp()) : e2.src.by === `rank` || e2.src.by === `first` || e2.src.by === `seal` && e2.src.at === `race` ? I(`race`) : e2.src.by === `vip` ? (V.vipView = e2.src.at, I(`topup`, true)) : e2.src.by === `acc` ? pn(e2.src.ev) ? I(`race`, true) : cp(e2.src.ev) ? (V.topupTab = `acc`, I(`topup`, true)) : Eo(e2.src.ev) : e2.src.by === `gacha` ? I(`kyDuyen`) : he(e2) ? (V.kdTab = `hon`, I(`kyDuyen`)) : e2.src.by === `boss` && bs(T[ze(e2.id)] ? z.item(ze(e2.id)) : z.cos(e2.id), () => I(`market`));
}
function qp(e2) {
  return e2.tier === 5 ? { kind: `excl`, text: O(`ui.avatar.tier.5`) } : he(e2) ? { kind: `legend`, text: O(`ui.cos.legend`) } : e2.src.by === `vip` ? { kind: `vip`, text: String(e2.src.at), full: O(`ui.vip.lv`, { n: e2.src.at }) } : e2.src.by === `boss` ? { kind: `legend`, text: O(`ui.cos.limited`) } : e2.fest ? { kind: `legend`, text: O(`ui.festSet.tag`) } : e2.src.by === `gacha` ? { kind: `legend`, text: O(`ui.cos.gachaTag`) } : e2.src.by === `phieu` ? { kind: `excl`, text: O(`ui.cos.phieuTag`) } : void 0;
}
var Jp = (e2) => j.short || j.narrow ? 150 : j.dev === `tablet` ? 300 : e2 === `bg` ? 220 : 240, Yp = () => j.short ? 84 : j.narrow ? 86 : 124, Xp = (e2) => e2 > 0 ? Vc(e2) : Y(Math.abs(e2));
function Zp(e2, t2, n2 = false) {
  let r2 = ee[t2]?.dmgType === `phys`, i2 = [{ key: `maxHp`, label: Ts(`maxHp`), value: e2.maxHp }, { key: `maxMp`, label: Ts(`maxMp`), value: e2.maxMp }, { key: r2 ? `patk` : `matk`, label: Ts(r2 ? `patk` : `matk`), value: r2 ? e2.patk : e2.matk, tone: `warn` }, { key: r2 ? `matk` : `patk`, label: Ts(r2 ? `matk` : `patk`), value: r2 ? e2.matk : e2.patk, tone: `faint` }, { key: `def`, label: Ts(`def`), value: e2.def }, { key: `res`, label: Ts(`res`), value: e2.res }, { key: `crit`, label: Ts(`crit`), value: Y(e2.crit) }, { key: `critDmg`, label: Ts(`critDmg`), value: Y(e2.critDmg) }, { key: `dodge`, label: Ts(`dodge`), value: Y(e2.dodge) }, { key: `aspdPct`, label: Ts(`aspdPct`), value: `×${k(Math.round(e2.aspd * 100) / 100)}` }, { key: `speedPct`, label: Ts(`speedPct`), value: k(Math.round(e2.speed * 10) / 10) }], a2 = [[`lifesteal`, e2.lifesteal, Y(e2.lifesteal)], [`dmgPct`, e2.dmgPct, Vc(e2.dmgPct)], [`cdr`, e2.cdr, Y(e2.cdr)], [`dmgTakenPct`, e2.dmgTakenPct, Xp(e2.dmgTakenPct)], [`reflect`, e2.reflect, Y(e2.reflect)], [`healPct`, e2.healPct, Vc(e2.healPct)], [`hpRegen`, e2.hpRegen, k(Math.round(e2.hpRegen))], [`mpRegen`, e2.mpRegen, k(Math.round(e2.mpRegen))], ...nm.map((t3) => [t3, e2[t3] ?? 0, Y(e2[t3] ?? 0)]), [`pvpDmgPct`, e2.pvpDmgPct, Vc(e2.pvpDmgPct)], [`pvpTakenPct`, e2.pvpTakenPct, Xp(e2.pvpTakenPct)]];
  for (let [e3, t3, r3] of a2) (n2 || t3) && i2.push({ key: e3, label: Ms(e3, t3), value: r3, tone: t3 ? void 0 : `faint` });
  return i2;
}
function Qp(e2, t2, n2 = false) {
  return Zp(e2, t2, n2).map((e3) => ({ ...e3, title: $p(e3.key) }));
}
var $p = (e2) => O(`ui.statTip.${tr[e2]}`, { cap: Y(e2 === `crit` ? l : e2 === `reflect` ? y : e2 === `dodge` ? v : e2 === `lifesteal` ? u : _), base: Y(g), sec: Y(m), pvp: Y(Ji), calm: k(De.calmMs / 1e3), hp: Y(De.hp), safe: Y(De.safe), med: Y(De.med), mp: Y(De.mp), hitK: k(ci.hit), hitMax: Y(ci.hitMax), penK: k(ci.pen) }) + (e2 === `healOut` || e2 === `healPct` ? ` ${tm()}` : ``) + (e2 in d ? ` ${O(`ui.statTip.capLine`, { cap: Y(d[e2]), gem: Y(d[e2] * vr) })}` : ``), em = (e2) => [Ts(e2), $p(e2)], tm = () => O(`ui.statTip.pkHeal`, { engage: k($i / 1e3), heal: Y(Qi), cd: k(Yi / 1e3), share: Y(Zi), from: k(Xi / 1e3) }), nm = [`hit`, `pen`, `critRes`, `critDmgRes`, `elemAtk`, `elemRes`, `effHit`, `effRes`, `dotPct`, `healOut`], rm = { patk: `broadsword`, matk: `concentration-orb`, crit: `eye-target`, critDmg: `bleeding-wound`, aspdPct: `lightning-helix`, dmgPct: `enrage`, lifesteal: `fangs`, maxHp: `khi-huyet`, def: `shield-reflect`, res: `bell-shield`, dodge: `feather`, maxHpPct: `khi-huyet`, defPct: `shield-reflect`, resPct: `bell-shield`, patkPct: `broadsword`, matkPct: `concentration-orb`, maxMpPct: `water-drop`, maxMp: `water-drop`, speedPct: `run`, cdr: `hourglass`, dmgTakenPct: `layered-armor`, reflect: `shield-bounces`, healPct: `healing`, hpRegen: `sinh-khi`, mpRegen: `meditation`, pvpDmgPct: `crossed-swords`, pvpTakenPct: `shield`, hit: `stat-hit`, pen: `stat-pen`, critRes: `stat-critRes`, critDmgRes: `stat-critDmgRes`, elemAtk: `stat-elemAtk`, elemRes: `stat-elemRes`, effHit: `stat-effHit`, effRes: `stat-effRes`, dotPct: `stat-dot`, healOut: `stat-healOut` }, im = (e2) => rm[e2] ?? rm[e2.replace(/Pct$/, ``)], am = { canCot: `shield`, lucDao: `crossed-swords`, thanPhap: `sprint`, linhThuc: `yin-yang` }, om = { congPhap: `cong-phap`, kinhMach: `kinh-mach`, luyenThe: `luyen-the`, nguyenThan: `nguyen-than` };
function sm() {
  let e2 = _s(M.tuLuyen);
  return Object.keys(om).map((t2) => ({ k: t2, open: is(t2), sub: is(t2) ? e2[t2].text : fo(t2, O(`ui.tl.tab.${t2}`)) }));
}
var cm = (e2, t2) => e2 && t2 ? Qp(e2, t2).filter((e3) => e3.tone !== `faint`).slice(0, 8) : [], lm = { 1: `#3fae74`, 2: `#3a86d8`, 3: `#8a52d8`, 4: `#d8962a`, 5: `#d8409a` };
function um(e2) {
  let t2 = /* @__PURE__ */ new Map(), n2 = ha();
  for (let r2 of e2 ?? []) {
    let e3 = T[r2.id]?.use?.title;
    if (!e3) continue;
    let i2 = t2.get(e3);
    (ft[e3]?.profession ? (r2.titleUntil ?? 0) > Math.max(n2, i2?.titleUntil ?? 0) : !i2) && t2.set(e3, r2);
  }
  return t2;
}
var dm = (e2) => ne.findIndex((t2) => t2.gift.items?.some((t3) => T[t3.id]?.use?.title === e2));
function fm() {
  let e2 = {}, t2 = pa(), n2 = ha();
  if (!t2) return e2;
  for (let r2 of vn(t2, V.wallet, n2)) {
    let i2 = mn(t2, V.wallet, n2, r2);
    if (i2.err === null) for (let t3 of i2.reward.items ?? []) {
      let n3 = T[t3.id]?.use?.title;
      n3 && (e2[n3] ??= r2);
    }
  }
  return e2;
}
function pm(e2, t2, n2) {
  let r2 = M.titles?.on;
  return (i2) => r2 === i2 ? 3 : e2.has(i2) ? 2 : t2.has(i2) || n2[i2] ? 1 : 0;
}
var mm = new Map([...Object.entries(Bt).map(([e2, t2]) => [t2.title, e2]), ...gt.map((e2) => [e2, Object.keys(Bt).sort()[0] ?? ``])]), hm = (e2) => {
  let t2 = mm.get(e2);
  return !t2 || xn({ fest: t2 }, ha(), !!M.titles?.own.includes(e2));
}, gm = new Set(kt.map((e2) => e2.prem?.title).filter((e2) => e2 !== void 0)), _m = (e2) => !gm.has(e2) || !V.geoOff.includes(`kdSetReward`) || !!M.titles?.own.includes(e2), vm = () => $e.filter((e2) => Lt(e2) && hm(e2.id) && _m(e2.id)), ym = (e2) => vm().sort((t2, n2) => e2(n2.id) - e2(t2.id) || n2.tier - t2.tier), bm = {};
for (let e2 of kn) if (e2.kind === `topup` || e2.kind === `spend`) for (let t2 of e2.tiers ?? []) for (let n2 of t2.reward.items ?? []) {
  let r2 = T[n2.id]?.use?.title;
  r2 && (bm[r2] ??= { ev: e2, need: t2.need });
}
var xm = { bosses: [`ui.win.bosses`, () => I(`bosses`, true)], realm: [`ui.win.tuLuyen`, () => F(`canhGioi`)], love: [`ui.win.companion`, () => {
  co.view = `partner`, I(`companion`, true);
}], rootPure: [`ui.win.tuLuyen`, () => F(`linhCan`)], rootAwake: [`ui.win.tuLuyen`, () => F(`linhCan`)], mentor: [`ui.win.friends`, () => I(`friends`, true)], dex: [`ui.kyNgo.tab.dex`, () => Aa(`dex`)], cos: [`ui.win.avatar`, () => I(`avatar`, true)], lt: [`ui.win.tuLuyen`, () => F(`luyenThe`)], kmHuyet: [`ui.win.tuLuyen`, () => F(`kinhMach`)], kmCanh: [`ui.win.tuLuyen`, () => F(`kinhMach`)], ptStars: [`ui.win.tuLuyen`, () => F(`nguyenThan`)] }, Sm = /* @__PURE__ */ new Map();
{
  let e2 = Mf(() => {
    L.windows.character = false;
  }), t2 = (e3, t3) => {
    for (let n3 of e3) n3 && !Sm.has(n3) && Sm.set(n3, t3);
  }, n2 = (e3) => e3.flatMap((e4) => ((e4 && `reward` in e4 ? e4.reward : e4)?.items ?? []).map((e5) => T[e5.id]?.use?.title)), r2 = (e3) => () => {
    L.raceTab = e3, I(`race`, true);
  };
  t2([`dao10`, `dao50`, `dao100`], [`ui.win.tuLuyen`, () => F(`canhGioi`)]), t2([`thap10`, `thap25`, `thap50`, `thap100`, `thapChu`, `thapHao`, `thapKiet`], [`ui.codex.act.tower.t`, e2.tower]), t2([`kiemTon`, `kiemHao`, `kiemKhach`, `thienBangKiem`], [`ui.win.arena`, e2.arena]), t2([...ot.map((e3) => e3[0]), ...rt.filter((e3) => e3.stat === `pvp`).map((e3) => e3.id)], [`ui.lfgGoal.war`, e2.war]), t2([...Xe.flatMap(([e3]) => [`dsh_${e3}`, `dst_${e3}`]), `thuTichDeTu`], [`ui.win.thiDau`, () => I(`thiDau`, true)]), t2($e.filter((e3) => e3.seat).map((e3) => e3.id), [`ui.win.tinhVuc`, () => Na(`rank`)]), t2(n2(kn.flatMap((e3) => e3.kind === `rank` && !Je(e3) ? e3.rank?.top ?? [] : [])), [`ui.win.race`, r2(`race`)]), t2(n2(er.flatMap((e3) => [e3.first, e3.rest])), [`ui.win.race`, r2(`firsts`)]), t2(n2(qe), [`ui.win.soDuyen`, () => I(`soDuyen`, true)]), t2(n2(Object.values(xt).flatMap((e3) => e3.tiers)), [`ui.topup.tab.fund`, () => {
    V.topupTab = `fund`, I(`topup`, true);
  }]), t2(kt.map((e3) => e3.prem?.title), [`ui.win.kyDuyen`, () => {
    V.kdTab = `xam`, I(`kyDuyen`, true);
  }]), t2([...Object.values(Bt).map((e3) => e3.title), ...gt], [`ui.win.events`, sp]);
  for (let e3 of kn) for (let n3 of e3.kind === `rank` ? [] : e3.tiers ?? []) for (let r3 of n3.reward.items ?? []) {
    let n4 = T[r3.id]?.use?.title;
    n4 && !Sm.has(n4) && t2([n4], [`ui.win.events`, () => Eo(e3.id)]);
  }
  t2([`lienDauBaChu`], [`ui.win.rank`, () => ka(`xwar`)]);
}
function Cm(e2) {
  if (e2 === `lienDauBaChu` && !Ea.xinfo.go && !Ea.xinfo.home) return;
  let t2 = rt.find((t3) => t3.id === e2);
  if (t2?.stat === `alchemy` || t2?.stat === `smith`) {
    let e3 = t2.stat === `alchemy`;
    return { label: O(e3 ? `ui.alchemy.craftTitle` : `ui.smith.tab.craft`), run: () => {
      L.windows.character = false, ss(e3 ? `danSu` : `luuThietThu`);
    } };
  }
  let n2 = (t2 && xm[t2.stat]) ?? Sm.get(e2);
  return n2 ? { label: O(`ui.codex.openWin`, { name: O(n2[0]) }), run: n2[1] } : void 0;
}
function wm(e2) {
  let t2 = rt.find((t3) => t3.id === e2);
  if (t2?.stat === `alchemy` || t2?.stat === `smith`) {
    let e3 = (t2.stat === `alchemy` ? M.record?.alchemyBatches : M.smithCrafted) ?? 0;
    return O(`ui.title.progress`, { have: k(Math.min(e3, t2.at)), need: k(t2.at) });
  }
  let n2 = bm[e2];
  if (!n2 || !Tn(n2.ev, B.sec).live) return ``;
  let r2 = (e3) => k(n2.ev.kind === `topup` ? Yt(e3) : e3);
  return O(`ui.title.progress`, { have: r2(Math.min(V.wallet.events[n2.ev.id] ?? 0, n2.need)), need: O(`ui.topup.ngoc`, { n: r2(n2.need) }) });
}
var Tm = (e2) => e2 && ee[e2]?.dmgType === `phys` ? `lucDao` : `linhThuc`, Em = (e2, t2) => p(e2, Tm(t2)), Dm = (e2) => e2.map(([e3, t2]) => `${z.attr(e3)} +${t2}`).join(` · `);
function Om(e2) {
  let t2 = Am(e2);
  return t2 ? O(`ui.char.attrGain`, { name: z.attr(e2), list: t2 }) : ``;
}
function km(e2) {
  if (!e2) return ``;
  let t2 = e2.rows.map((e3) => typeof e3.v == `number` && typeof e3.o == `number` ? `${e3.label} +${k(e3.v - e3.o)}` : `${e3.label} ${e3.o} → ${e3.v}`);
  return e2.dp > 0 && t2.push(O(`ui.char.powerGain`, { n: k(e2.dp) })), t2.join(` · `);
}
var Am = (e2) => km(Mm(e2));
function jm() {
  let e2 = Pm();
  return new Map(c.map((t2) => [t2, km(e2?.({ [t2]: 1 }) ?? null)]));
}
var Mm = (e2) => Nm({ [e2]: 1 });
function Nm(e2) {
  return Pm()?.(e2) ?? null;
}
function Pm() {
  let e2 = pa(), t2 = M.sect;
  if (!e2 || !t2) return null;
  let n2 = ai(e2), r2 = ti(e2, {}, 1, n2), i2 = new Map(Zp(r2, t2).map((e3) => [e3.key, e3.value])), a2 = h(r2);
  return (r3) => {
    let o2 = { ...e2.attrs };
    for (let [e3, t3] of Object.entries(r3)) o2[e3] = (o2[e3] ?? 0) + t3;
    let s2 = ti({ ...e2, attrs: o2 }, {}, 1, n2);
    return { rows: Zp(s2, t2).flatMap((e3) => {
      let t3 = i2.get(e3.key);
      return t3 === void 0 || e3.tone === `faint` || t3 === e3.value ? [] : [{ key: e3.key, label: e3.label, o: t3, v: e3.value }];
    }), dp: Math.round(h(s2) - a2) };
  };
}
var Fm = (e2) => `${Om(e2)} — ${z.attrDesc(e2)}`, Im = () => c.reduce((e2, t2) => e2 + (M.attrs?.[t2] ?? 0), 0), Lm = () => (M.inventory ?? []).find((e2) => e2.id === `tayTuyDan`);
function Rm() {
  let e2 = tu(`tayTuyDan`)?.sources.join(` · `);
  return e2 ? O(`ui.char.washNeed`, { src: e2 }) : O(`ui.char.washNone`);
}
var zm = null, Bm = null;
function Vm(e2, t2) {
  let { sect: n2, equipment: r2, stats: i2, power: a2 } = M, o2 = T[e2.id], s2 = o2?.slot;
  if (!n2 || !r2 || !i2 || !s2 || w(e2.id) || o2.sect && o2.sect !== n2) return null;
  let c2 = r2[s2]?.id;
  if (oe(c2) && o2.set !== T[c2]?.set) return null;
  let l2 = Bm?.k;
  (!l2 || l2[0] !== n2 || l2[1] !== r2 || l2[2] !== a2) && (Bm = { k: [n2, r2, a2], g: /* @__PURE__ */ new Map(), pw: null, base: 0 });
  let u2 = Bm, d2 = JSON.stringify(e2), f2 = u2.g.get(d2);
  return f2 === void 0 && (u2.pw || (u2.pw = xi({ ...M }), u2.base = u2.pw(r2, t2)), u2.g.set(d2, f2 = Math.round(u2.pw({ ...r2, [s2]: e2 }, t2) - u2.base))), f2;
}
function Hm() {
  let { sect: e2, equipment: t2, stats: n2, inventory: r2, power: i2, legacyGearSlots: a2 } = M, o2 = nr(M), s2 = zm?.k;
  if (s2 && s2[0] === e2 && s2[1] === t2 && s2[2] === i2 && s2[3] === r2 && s2[4] === o2 && s2[5] === a2) return zm.v;
  let c2 = /* @__PURE__ */ new Map();
  if (!e2 || !t2 || !n2 || !r2) return c2;
  let l2 = /* @__PURE__ */ new Map(), u2 = (e3) => {
    let t3 = l2.get(e3);
    return t3 || (t3 = Ir(e3), l2.set(e3, t3)), t3;
  };
  for (let t3 of r2) {
    let n3 = T[t3.id]?.slot;
    if (!n3 || Mr(t3, e2, o2, a2)) continue;
    let r3 = Vm(t3, u2);
    r3 !== null && r3 > 0 && r3 > (c2.get(n3)?.gain ?? 0) && c2.set(n3, { it: t3, gain: r3 });
  }
  return zm = { k: [e2, t2, i2, r2, o2, a2], v: c2 }, c2;
}
var Um = (e2) => [{ label: O(`ui.item.jadeOpen`), icon: mu(e2), variant: `primary`, tip: O(`ui.item.jadeOpenTip`), run: () => fu(e2.uid) }, { label: O(`ui.item.toSmith`), icon: `anvil-impact`, tip: O(`ui.item.toSmithTip`), run: () => ru({ npc: `smith` }) }];
function Wm(e2, t2, n2) {
  let r2 = n2.get(e2), i2 = [];
  return r2 && i2.push({ label: O(`ui.char.wearBetter`), icon: `robe`, variant: `success`, tip: O(`ui.char.wearBetterTip`, { name: z.item(r2.it.id), n: k(r2.gain) }), run: () => Uu(r2.it) }), t2 && i2.push({ label: O(`ui.item.toSmith`), icon: `anvil-impact`, tip: O(`ui.item.toSmithTip`), run: () => ru({ npc: `smith` }) }, ...Ju(t2)), i2.push({ label: O(`ui.item.unequip`), icon: `exit-door`, run: () => H(`unequip`, { slot: e2 }) }), i2;
}
var Gm = class {
  tp = new ws();
  washP = new ws();
  gearP = new ws();
  saveP = new ws();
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
    (M.attrFree ?? 0) > 0 && va(`TUT-10`, `attrAdd`, `show`);
  }
  get shown() {
    return Object.keys(this.draft).length ? this.draft : this.sent && Im() === this.sent.spent ? this.sent.d : {};
  }
  get drafted() {
    return Object.values(this.shown).reduce((e2, t2) => e2 + (t2 ?? 0), 0);
  }
  get dirty() {
    return Object.keys(this.draft).length > 0;
  }
  add(e2, t2) {
    let n2 = Math.min(t2 ? 5 : 1, (M.attrFree ?? 0) - this.drafted);
    n2 <= 0 || this.saveP.on || (this.draft = { ...this.draft, [e2]: (this.draft[e2] ?? 0) + n2 }, this.pick = `manual`, this.added || (this.added = true, va(`TUT-10`, `attrAdd`, `complete`), va(`TUT-11`, `attrSave`, `show`)));
  }
  sub(e2, t2) {
    let n2 = this.draft[e2] ?? 0, r2 = Math.min(t2 ? 5 : 1, n2);
    if (r2 <= 0) return;
    let i2 = { ...this.draft, [e2]: n2 - r2 };
    i2[e2] || delete i2[e2], this.draft = i2, this.pick = `manual`;
  }
  recommend() {
    this.saveP.on || (this.draft = Object.fromEntries(Em(M.attrFree ?? 0, M.sect)), this.pick = `recommend`);
  }
  manual() {
    this.pick === `recommend` && (this.draft = {}), this.pick = `manual`;
  }
  discard() {
    this.dirty && va(`TUT-11`, `attrSave`, `skip`), this.draft = {}, this.pick = `manual`;
  }
  save() {
    let e2 = this.draft, t2 = this.drafted, n2 = Im();
    !t2 || t2 > (M.attrFree ?? 0) || this.saveP.run(() => {
      for (let [t3, n3] of Object.entries(e2)) for (let e3 = n3; e3 > 0; e3 -= 999) H(`attr`, { key: t3, n: Math.min(999, e3) });
    }, { until: () => Im() >= n2 + t2, then: (t3) => {
      t3 && Ao(`attr`) && !Ao(`attrAction`) && Co(Qr(`attrAction`)), !t3 && !this.dirty && Im() === n2 && (this.draft = e2), this.sent = null;
    } }) && (va(`TUT-11`, `attrSave`, `complete`, { choice: this.pick, points: t2 }), this.sent = { d: e2, spent: n2 }, this.draft = {}, this.pick = `manual`);
  }
  wear(e2, t2) {
    this.tpId = e2, this.tp.run(() => H(`title`, { id: t2 ? `` : e2 }), { until: () => (M.titles?.on ?? ``) === (t2 ? `` : e2) });
  }
  useToken(e2, t2) {
    this.tpId = e2, this.tp.run(() => H(`useItem`, { uid: t2.uid }), { until: () => (M.titles?.own ?? []).includes(e2) });
  }
  wash() {
    let e2 = Lm();
    e2 && this.washP.run(() => H(`useItem`, { uid: e2.uid }), { until: () => Im() === 0 });
  }
  gearSave(e2) {
    this.gearP.run(() => H(`gearSave`, { i: e2 }), { key: `save:${e2}` });
  }
  gearUse(e2) {
    this.gearP.run(() => H(`gearUse`, { i: e2 }), { key: `use:${e2}` });
  }
  done() {
    this.discard(), this.tp.done(), this.saveP.done(), this.washP.done(), this.gearP.done();
  }
};
function Km(e2, t2) {
  if (!e2.uid) return false;
  let n2 = (t3) => t3.uid === e2.uid;
  return M.equipment?.[t2]?.uid === e2.uid || !!(M.inventory?.some(n2) || M.overflow?.some(n2) || M.bank?.items.some(n2));
}
function qm(e2) {
  let t2 = Dr(e2);
  return z.slot(e2) + (t2 < 1 ? ` (${oa(t2 * 100)} ${z.gemGroup(Mt(e2))})` : ``);
}
function Jm(e2, t2) {
  let r2 = T[t2.item.id], i2 = r2?.slot, a2 = T[e2]?.gem;
  if (!i2 || !a2) return { lines: [], text: ``, applied: false };
  let o2 = wr(a2, i2, r2.tier ?? 1);
  if (!Object.keys(o2).length) return { lines: [], text: ``, applied: false };
  let s2 = n(() => {
    let n2 = pa();
    return n2 && (t2.preview || Km(t2.item, i2)) ? mi(n2, t2.item, t2.at, e2) : null;
  }), c2 = s2 ? { ...Object.fromEntries(Object.keys(o2).map((e3) => [e3, 0])), ...s2 } : o2, l2 = Fs(c2);
  return { lines: l2, text: l2.map((e3) => e3.text).join(ua()), applied: s2 !== null };
}
var Ym = (e2) => {
  if (w(e2.id)) return M.equipment?.jade;
  let t2 = T[e2.id]?.slot;
  return t2 ? M.equipment?.[t2] : void 0;
}, Xm = (e2, t2, n2 = []) => {
  let r2 = n2.map((e3) => ht[e3.id]);
  return [e2 || r2.some((e3) => e3.dot) ? O(`ui.create.profile.satThuong`) : ``, r2.some((e3) => e3.shield || (e3.mods?.dmgTakenPct ?? 0) < 0) ? O(`ui.char.defense`) : ``, t2 || r2.some((e3) => e3.hot) ? O(`ui.skill.stat.heal`) : ``, r2.some((e3) => e3.stun || e3.root || e3.silence || e3.id === `charm` || e3.id === `slow`) ? O(`ui.create.profile.khongChe`) : ``].filter(Boolean).join(` / `) || O(`ui.create.profile.hoTro`);
};
function Zm(e2, t2 = {}) {
  let r2 = T[e2.id];
  if (!r2) return null;
  let i2 = e2.q ?? r2.fixedRarity ?? 0, a2 = b(i2), o2 = !t2.shop, s2 = kr(e2.id), c2 = r2.kind === `gear` ? { text: r2.unique ? O(`ui.smith.unique`) : O(`ui.smith.rarityOf`, { name: z.rarity(i2) }), color: a2.color } : r2.gem ? { text: s2 ? O(`ui.tip.gemNamed`, { grade: z.gemGrade(r2.gem.grade - 1) }) : O(`ui.tip.gem`, { el: r2.gem.el === `thai` ? O(`ui.gemEl.thai`) : z.element(r2.gem.el), grade: z.gemGrade(r2.gem.grade - 1) }), color: nt(r2.gem.el).color } : { text: r2.use?.treasure || r2.use?.title ? O(`ui.kind.token`) : r2.kind === `consumable` ? O(`ui.kind.consumable`) : r2.kind === `quest` ? O(`ui.tip.questItem`) : O(`ui.kind.material`), color: Pc(e2) }, l2 = { item: e2, band: r2.kind === `gear` ? a2.color : r2.gem ? nt(r2.gem.el).color : void 0, title: `${z.item(e2.id)}${e2.plus ? ` +${e2.plus}` : ``}${e2.star ? ` ★${e2.star}` : ``}${e2.tg ? ` · ${e2.tg}` : ``}`, titleColor: r2.kind === `material` ? void 0 : Pc(e2), locked: !!e2.locked, tag: c2, kindRest: r2.kind === `gear` ? `${w(e2.id) ? O(`ui.char.jadeSlot`) : r2.slot ? z.slot(r2.slot) : ``}${r2.sect ? ` · ${z.sect(r2.sect)}` : ``}` : ``, kindSet: r2.kind === `gear` && r2.set ? z.set(r2.set) : void 0, bound: !!e2.bound, mods: [], notes: [], affixes: [], sockets: [], procs: [], skills: [], desc: r2.kind !== `gear` && r2.desc ? z.itemDesc(e2.id) : ``, lore: r2.kind === `gear` && r2.desc ? z.itemDesc(e2.id) : void 0, uses: [], src: [] }, u2 = r2.use?.title ? ft[r2.use.title] : void 0;
  if (u2?.profession && u2.mods && (l2.mods = ks(u2.mods), l2.notes.push(e2.titleUntil ? O(`ui.profession.titleExpiry`, { date: sa(e2.titleUntil, true) }) : O(`ui.profession.titleTerm`, { n: 30 })), l2.notes.push(O(`ui.profession.titleBestOnly`))), r2.gem) {
    let n2 = t2.gemHost && T[t2.gemHost.item.id], r3 = n2?.slot, i3 = n2 ? n2.tier ?? 1 : ie(nr(M)), a3 = (e3, t3) => ({ label: e3 + la().trimEnd(), text: t3 }), o3 = t2.gemHost && Jm(e2.id, t2.gemHost);
    l2.gem = { rows: (r3 && o3?.text ? [a3(qm(r3), o3.text)] : [...Be.flatMap((t3) => {
      let n3 = St.filter((e3) => Mt(e3) === t3 && Dr(e3) === 1), r4 = n3[0];
      return r4 ? [a3(n3.map(z.slot).join(ua()), Os(e2.id, r4, i3))] : [];
    }), ...Ye.map((t3) => a3(qm(t3), Os(e2.id, t3, i3)))]).filter((e3) => e3.text), effect: o3?.lines.length ? o3.lines : void 0, applied: o3?.applied, hint: s2 ? O(`ui.tip.gemNamedHint`, { slots: St.filter((e3) => Mt(e3) === s2).map(z.slot).join(ua()), tier: i3 }) : O(`ui.tip.socketHint`, { tier: i3 }) };
  }
  if (r2.kind === `gear`) {
    let i3 = w(e2.id), a3 = r2.slot, s3 = je(a3), c3 = !s3 && t2.compare && (!r2.sect || r2.sect === M.sect), u3 = c3 ? Ym(e2) : void 0, d3 = !!e2.sock?.some(Boolean), f2 = !!(d3 || u3?.sock?.some(Boolean)), p2 = o2 && !i3 && a3 && f2 && (c3 || Km(e2, a3)) ? n(pa) : null, m2 = p2 && c3 && u3?.uid !== e2.uid ? n(() => oi(p2, e2)) : null, h2 = p2 && d3 ? n(() => ei(p2, e2)) : o2 && i3 ? Ir({ ...e2, aff: [], jv: [] }) : o2 ? Ir(e2) : r2.base ?? {}, g2 = [.../* @__PURE__ */ new Set([...Object.keys(h2), ...Object.keys(m2 ?? {})])].filter((e3) => h2[e3] || m2?.[e3]).map((e3) => [e3, h2[e3] ?? 0]);
    l2.mods = g2.map(([e3, t3]) => js(e3, t3, f2)), p2 && (d3 || m2) && l2.notes.push(O(`ui.tip.gemWorn`)), e2.star && l2.notes.push(O(`ui.tip.refined`, { n: e2.star, pct: Math.round((_r * Math.min(e2.star, 10) + yr * Math.max(0, e2.star - 10)) * 100) })), e2.tg && l2.notes.push(O(`ui.tip.tg`, { n: e2.tg, max: 5, pct: Math.round(e2.tg * Re * 100) })), o2 && (l2.affixes = Rr(e2).map(([t3, n2], a4) => {
      let o3 = r2.fixedAff?.[a4]?.[0] === t3 ? r2.fixedAff[a4][1] : 0, s4 = o3 ? rr(e2, t3, n2) : n2;
      return { text: `✦ ${js(t3, i3 ? qr(e2, [t3, n2]) : zt(r2.slot, s4), i3)}`, ql: Math.round((o3 ? Math.abs(s4 / o3) : Gr(t3, n2, r2.tier ?? 1, r2.slot)) * 100) };
    })), o2 && w(e2.id) && e2.jv?.length && (l2.affixes = [...l2.affixes, ...e2.jv.map((t3) => ({ text: `◈ ${Au(t3.k)} ${ju(t3, e2.q ?? 3)}`, ql: t3.r }))]), o2 && e2.sock?.length && (l2.sockets = e2.sock.map((t3, n2) => ({ gem: t3 && T[t3]?.gem ? t3 : null, host: { item: e2, at: n2 } })));
    let _2 = wt(e2.id), v2 = r2.procs?.length ?? 0;
    if (l2.procs = (o2 ? br(e2) : r2.procs ?? []).flatMap((t3, n2) => [_2 && n2 >= v2 ? `⚡ ${gu(e2.tam[n2 - v2])}${la()}${yu(t3)}` : `⚡ ${n2 < v2 ? ca(`content.item.${e2.id}.proc.${n2}.desc`, t3.desc) : yu(t3)}`, ...t3.effect && ht[t3.effect.id] ? [Es(t3.effect.id, t3.effect.durationMs ?? 0)] : []]), r2.slot === `artifact` && !w(e2.id)) {
      l2.skillsHead = O(`ui.tip.artifactSkill`);
      let t3 = Qn(e2.id), n2 = t3 ? Zn[t3] : void 0, r3 = n2 ? Lc(n2.id, e2) : null;
      n2 && r3 && l2.skills.push({ summary: `${O(`ui.skill.type.active`)} · ${Xm(n2.power, n2.heal, n2.effects)}`, tone: n2.power ? `accent` : n2.heal || n2.effects?.some((e3) => ht[e3.id].shield || (ht[e3.id].mods?.dmgTakenPct ?? 0) < 0) ? `success` : `warn`, tip: r3 });
    }
    if (r2.kind === `gear` && !w(e2.id) && l2.procs.length) {
      l2.skillsHead ??= O(`ui.skill.stat.effects`);
      for (let t3 of o2 ? br(e2) : r2.procs ?? []) {
        let e3 = t3.effect, n2 = e3 && ht[e3.id], i4 = e3 ? z.effect(e3.id) : O(t3.heal ? `ui.skill.stat.heal` : `ui.create.profile.satThuong`), a4 = `${O(`ui.skill.type.passive`)} · ${Xm(t3.bonus, t3.heal, e3 ? [e3] : [])}`, o3 = [{ text: yu(e3 ? { ...t3, bonus: void 0, heal: void 0 } : t3, true), tone: `muted` }];
        e3 && t3.bonus && o3.push({ text: O(`ui.tip.power`, { pct: Hc(t3.bonus) }), tone: `accent` }), (e3 || t3.bonus) && t3.heal && o3.push({ text: O(`ui.tip.heal`, { pct: Hc(t3.heal) }), tone: `success` }), e3?.shieldPct && o3.push({ text: `${O(`ui.skill.stat.shield`)}${la()}${Hc(e3.shieldPct)}`, tone: `accent` }), e3 && (e3.stacks ?? 1) > 1 && o3.push({ text: `${z.effect(e3.id)} ×${k(e3.stacks)}`, tone: `warn` }), e3?.power && o3.push({ text: n2?.dot ? O(`ui.tip.dotPower`, { pct: Hc(e3.power), sec: k((n2.tickMs ?? 1e3) / 1e3) }) : O(`ui.tip.power`, { pct: Hc(e3.power) }), tone: `accent` }), e3 && n2 && o3.push({ text: Es(e3.id, e3.durationMs ?? 0) }), l2.skills.push({ summary: a4, tone: t3.bonus || n2?.dot ? `accent` : t3.heal || n2?.shield || n2?.hot ? `success` : `warn`, tip: { head: { icon: e3?.id === `flameShield` ? `skx-proc-flameShield` : n2?.icon ?? r2.icon, title: i4, sub: a4 }, lines: o3 } });
      }
      l2.procs = [];
    }
    _2 && (l2.jade = `${O(`ui.tip.jadeStage`, { n: _2, max: ct })}${_2 < ct ? ` · ${O(`ui.tip.jadeNext`)}` : ``}`), _2 && e2.od && l2.notes.push(O(`ui.tip.jadeOd`, { n: e2.od, max: le(_2), pct: oa(e2.od * bt * 100) }));
    let y2 = r2.set ? It[r2.set] : void 0;
    if (y2) {
      l2.kindSet = void 0;
      let e3 = Yr(M.equipment ?? {})[r2.set] ?? 0;
      if (l2.set = { title: `${z.set(r2.set)} (${e3}/${St.length})`, icon: `set-bonus-${r2.set}`, pieces: St.map((e4) => ({ text: z.slot(e4), on: T[M.equipment?.[e4]?.id ?? ``]?.set === r2.set })), bonuses: y2.bonuses.map((t3) => ({ n: t3.n, text: `(${O(`ui.tip.setPieces`, { n: t3.n })}) ${Object.entries(t3.mods).map(([e4, t4]) => js(e4, t4)).join(ua())}`, on: e3 >= t3.n })) }, r2.slot === `wrist` || r2.slot === `ring`) {
        y2.boss && l2.src.push({ icon: `crowned-skull`, text: z.monster(y2.boss) });
        let e4 = Ge.find((e5) => e5.id === y2.id), t3 = e4 && `${e4.box}_${r2.tier}`;
        t3 && T[t3] && l2.src.push({ icon: T[t3].icon, text: z.item(t3) });
      }
    }
    let ee2 = r2.slot && !w(e2.id) && !M.legacyGearSlots?.includes(r2.slot) ? at[r2.slot] : 0;
    if (s3) l2.req = { text: O(`msg.inv.slotRetired`), lack: true };
    else if (r2.reqLevel !== void 0 || ee2) {
      let e3 = Math.max(ee2, r2.reqLevel ?? 0);
      l2.req = { text: O(`ui.tip.reqLevel`, { level: z.level(e3) }), lack: nr(M) < e3 };
    }
    if (u3 && u3.uid !== e2.uid && (l2.worn = u3), c3 && u3?.uid !== e2.uid) {
      let t3 = n(() => Vm(e2)), r3 = l2.worn, i4 = r3 ? w(r3.id) ? Ir({ ...r3, aff: [], jv: [] }) : Ir(r3) : null, a4 = (e3, t4) => Is(e3, As(e3) ? -Math.abs(t4) : Math.abs(t4), f2).replace(/^\+/, ``), o3 = (e3, t4) => ({ up: As(e3) ? t4 < 0 : t4 > 0, n: a4(e3, t4) }), s4 = m2 ? g2.map(([e3]) => m2[e3] ? o3(e3, m2[e3]) : null) : i4 ? g2.map(([e3, t4]) => {
        let n2 = i4[e3] ?? 0, r4 = t4 - n2;
        return n2 ? r4 ? o3(e3, r4) : null : { up: As(e3) ? t4 < 0 : t4 > 0, n: `` };
      }) : [];
      (t3 !== null || s4.some(Boolean)) && (l2.vs = { power: t3, mods: s4 });
    }
  }
  let d2 = tu(e2.id);
  return d2 && (l2.uses = d2.uses, l2.src = d2.src, d2.uses.length && (l2.desc = ``)), o2 && r2.price && r2.kind !== `quest` && (l2.sell = pr(e2)), t2.shop && (l2.shopPrice = O(`ui.quest.linhThach`, { n: k(r2.price) })), l2;
}
var Qm = (e2, t2, n2 = 99) => Math.max(1, Math.min(n2, Math.floor(e2 / Math.max(1, t2)))), $m = (e2) => Nt.find((t2) => !t2.name && !t2.event && !t2.fund && !t2.offer && t2.give.items?.length === 1 && t2.give.items[0].id === e2), eh = (e2, t2) => {
  let n2 = $m(e2);
  n2 ? io(n2.tab, e2) : t2();
}, th = (e2, t2) => (n2) => ({ [Gl]: () => ql(tu(e2)?.gift), "treasure-pavilion": () => eu(e2) ? io(`pack`) : fs(e2, () => eh(e2, t2)), [Kl]: () => {
  if (!e2.startsWith(`tinhPhach_`)) {
    I(`bosses`, true);
    return;
  }
  L.guildTab = `act`, I(`guild`, true);
}, "two-coins": () => P(`dauBao`), "an-tong-van": () => P(`tongVan`), "flag-objective": () => {
  L.activityTab = `cal`, I(`activity`, true);
}, "open-treasure-chest": () => {
  L.activityTab = `daily`, I(`activity`, true);
}, "tinh-vuc": () => I(`tinhVuc`, true), "three-friends": () => I(`friends`, true), pagoda: () => I(`guild`, true), "cut-diamond": () => I(`topup`, true), "receive-money": () => {
  V.topupAcc = `week`, I(`topup`, true);
}, "treasure-map": () => I(`inventory`, true), "hop-tien-binh": () => I(`soDuyen`, true), "noan-than-thu": () => {
  V.kdTab = `thu`, I(`kyDuyen`, true);
}, trophy: () => I(`race`, true) })[n2];
function nh(e2) {
  let t2 = tu(e2), n2 = t2?.hunt, r2 = ko(e2), i2 = th(e2, () => I(`treasure`, true));
  return { item: e2, src: (t2?.src ?? []).slice(0, 3).map((e3) => ({ ...e3, run: i2(e3.icon) })), go: [...r2 ? [{ label: O(`ui.offer.lackGo`, { x: So(r2.e) }), icon: `tien-thuong-ganh`, run: () => Jo(r2.k, `need`) }] : [], ...n2 ? [{ label: O(`ui.itemInfo.goHunt`), icon: `crossed-swords`, run: () => ts(n2) }] : []] };
}
function rh(e2, t2) {
  let n2 = nh(e2);
  return { ...n2, src: n2.src.filter((e3) => e3.icon !== `treasure-pavilion`), go: [...n2.go ?? [], { label: O(`ui.win.treasure`), icon: `treasure-pavilion`, run: () => eh(e2, t2) }] };
}
var ih = () => ({ src: [{ icon: `crossed-swords`, text: O(`ui.why.ltHunt`), run: () => I(`map`, true) }, { icon: `open-treasure-chest`, text: O(`ui.why.ltDaily`), run: () => {
  L.activityTab = `daily`, I(`activity`, true);
} }, { icon: `knapsack`, text: O(`ui.why.ltSell`), run: () => I(`inventory`, true) }, { icon: `treasure-pavilion`, text: O(`ui.why.ltTreasure`), run: () => I(`treasure`, true) }] }), ah = (e2 = () => I(`market`, true)) => ({ src: [{ icon: `crowned-skull`, text: O(`ui.bosses.tabHunt`), run: () => I(`bosses`, true) }, { icon: `two-coins`, text: O(`ui.ltThuong.waySell`), run: e2 }] }), oh = () => M.welfare?.bt && M.welfare.bt.until > B.sec ? M.welfare.bt : void 0, sh = (e2) => !!e2.offer && !!ln(M, e2.offer, B.sec, e2.id), ch = (e2) => {
  if (e2.pass && !e2.passLv) {
    let t3 = on[e2.pass];
    return !t3 || !Wt(M, t3, B.sec)?.pass;
  }
  if (!e2.passLv || e2.pass) return true;
  let t2 = Un(B.sec);
  return !!t2 && !!Wt(M, t2, B.sec)?.pass && nn(M, t2, B.sec) >= 100;
}, lh = () => nr(M), uh = new Map(ae.filter((e2) => e2.items).map((e2) => [`pack:${e2.id}`, e2])), dh = (e2) => uh.get(e2.id), fh = (e2) => {
  let t2 = dh(e2);
  return !!t2 && !An(t2);
}, ph = () => [...uh].filter(([, e2]) => !e2.geo || !V.geoOff.includes(e2.geo)).map(([e2, t2]) => ({ id: e2, tab: `gear`, give: { items: t2.items }, price: _e(t2), pay: [`phieu`], limit: { per: `day`, n: 1 }, unlimited: true })), mh = (e2) => e2.tab !== `hot` && (Et.includes(e2.id) || !!e2.afterOf && Et.includes(e2.afterOf));
function hh(e2) {
  let t2 = B.sec, n2 = oh();
  return [...e2 === `gear` ? ph() : [], ...Nt.filter((r2) => !r2.npc && (r2.tab === e2 || e2 === `hot` && mh(r2)) && Ln(r2, t2) && (!r2.event || !!r2.pass || !!r2.passLv || !on[r2.event]?.to) && (r2.bt === void 0 || n2?.r === r2.bt) && (!r2.offer || sh(r2)) && ch(r2) && (!r2.gender || r2.gender === (M.appearance?.gender ?? `nam`)) && (!r2.root || !M.root || Wr(M.root).includes(r2.root) && (r2.root === f(M.root) || !Er(V.shop.buys, r2.root, f(M.root)))) && (!r2.gv || Ko() && nr(M) >= He) && (!r2.fund || nr(M) >= Bn(r2.id)) && nr(M) >= Nn(r2) && (!r2.back || un(M, t2)) && Mh(r2) && !Nh(r2) && !(tn(r2) && V.geoOff.includes(`quanTinhPaid`))).sort((t3, n3) => +(n3.bt !== void 0 || sh(n3)) - (t3.bt !== void 0 || sh(t3)) || (e2 === `hot` ? +mh(n3) - mh(t3) : 0) || (t3.vip ?? 0) - (n3.vip ?? 0))];
}
function gh(e2) {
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
var _h = (e2) => Math.round((T[e2.give.items?.[0]?.id ?? ``]?.use?.effect?.durationMs ?? 0) / 864e5), vh = (e2) => Wh(e2).split(/\s*[·・]\s*/)[0], yh = (e2) => !e2.name && e2.give.items?.length === 1 && !e2.give.khoa && !e2.give.linhThach ? e2.give.items[0] : void 0, bh = new Map(x.map((e2) => [ze(e2.id), e2])), xh = (e2) => {
  let t2 = yh(e2)?.id ?? ``, n2 = bh.get(t2);
  if (n2) return { cos: n2 };
  let r2 = t2.startsWith(`hoaTuong_`) ? t2.slice(9) : ``;
  return r2 && ce[r2] ? { avatar: r2 } : null;
}, Sh = (e2) => {
  let t2 = yh(e2)?.id ?? ``, n2 = Ue(t2), r2 = Rt(t2) ?? (e2.id.startsWith(`boDongPhu_`) ? e2.id.slice(10) : void 0);
  return n2 && Tt[n2] ? { src: `prop/${Tt[n2].art}`, wide: false } : r2 && na(`art/gv-theme-${r2}`) ? { src: `art/gv-theme-${r2}`, wide: true } : null;
}, Ch = (e2) => st(e2, lh()), wh = (e2) => O(`ui.treasure.period.${e2}`), Th = (e2) => wn(e2, ao()), Eh = (e2) => V.shop.buys[e2.id] ?? 0, Dh = (e2) => e2.unlimited ? 1 / 0 : e2.chest ? $t(e2, V.shop.buys) : Math.max(0, Th(e2) - Eh(e2)), Oh = (e2) => e2.ramp ? On(e2, ao(), Eh(e2)) : null, kh = (e2) => Oh(e2)?.price ?? e2.price, Ah = (e2) => {
  let t2 = Oh(e2);
  return t2 ? t2.end - Eh(e2) : Dh(e2);
}, jh = (e2) => {
  let t2 = T[e2.give.items?.[0]?.id ?? ``]?.box;
  return t2 ? O(t2.set ? `ui.treasure.boxSet` : `ui.treasure.boxLine`, { q: z.rarity(t2.q), tier: ie(lh()) }) : ``;
}, Mh = (e2) => !e2.give.items?.some((e3) => e3.id === `daoVucChau`) || Vn(M.dv, Lr(M.inventory ?? [], `daoVucChau`) + Lr(M.bank?.items ?? [], `daoVucChau`)) > 0;
function Nh(e2) {
  let t2 = B.sec;
  if (e2.firstOf) return !Dh(e2);
  if (e2.afterOf) {
    let n2 = _t[e2.afterOf];
    if (n2 && Ln(n2, t2) && Dh(n2) > 0) return true;
  }
  return Nt.some((n2) => n2.firstOf === e2.id && Ln(n2, t2) && Dh(n2) > 0 || n2.afterOf === e2.id && Ln(n2, t2) && !Dh(e2));
}
var Ph = (e2) => e2.stock ? Math.max(0, e2.stock.n - (V.shop.sold[e2.id] ?? 0)) : 1 / 0, Fh = (e2, t2) => e2.pay.includes(t2) ? t2 : e2.pay[0], Ih = (e2) => e2 === `ngoc` ? V.wallet.ngoc : e2 === `phieu` ? V.wallet.phieu ?? 0 : V.wallet.khoa;
function Lh(e2) {
  return e2.vip && ao() < e2.vip ? O(`ui.treasure.needVip`, { n: e2.vip }) : Dh(e2) ? Ph(e2) ? `` : O(`ui.treasure.outOfStock`) : O(`ui.treasure.noRuns`);
}
var Rh = (e2, t2) => Ih(Fh(e2, t2)) < kh(e2);
function zh(e2, t2) {
  let n2 = e2.find((e3) => !Lh(e3) && Rh(e3, t2) && Fh(e3, t2) === t2), r2 = n2 ? Fh(n2, t2) : null, i2 = r2 ? e2.filter((e3) => !Lh(e3) && Rh(e3, t2) && Fh(e3, t2) === r2).sort((e3, t3) => kh(e3) - kh(t3))[0] : void 0;
  return { short: r2, item: i2, by: i2 && r2 ? kh(i2) - Ih(r2) : 0 };
}
var Bh = (e2) => e2.short ? Ih(e2.short) <= 0 ? O(e2.short === `ngoc` ? `ui.treasure.noNgoc` : `ui.treasure.noKhoa`) : O(e2.short === `ngoc` ? `ui.treasure.needNgoc` : `ui.treasure.needKhoa`, { n: k(e2.by), item: e2.item ? Wh(e2.item) : `` }) : ``, Vh = (e2) => {
  V.vipView = e2, I(`topup`, true);
}, Hh = (e2) => !!e2.vip && ao() < e2.vip, Uh = (e2) => Number.isFinite(e2) ? U(e2) : ``;
function Wh(e2) {
  if (e2.name) return ca(`content.shop.${e2.id}.name`, e2.name);
  let t2 = e2.give.items?.length === 1 && !e2.give.khoa && !e2.give.linhThach ? e2.give.items[0] : void 0;
  return t2 ? `${z.item(t2.id)}${t2.qty > 1 ? ` ×${k(t2.qty)}` : ``}` : Ls(Ch(e2));
}
var Gh = { doiLt10k: `open-treasure-chest` }, Kh = (e2) => Gh[e2.id] ?? e2.icon ?? T[e2.give.items?.[0]?.id ?? ``]?.icon ?? `present`, qh = { card: `violet`, vip: `gold`, limit: `gold`, gear: `violet`, mat: `jade`, pill: `jade`, home: `jade` }, Jh = { TuLuyen: `blue`, UyThac: `jade`, PhucDuyen: `gold`, SanBoss: `violet`, BachYeu: `jade` }, Yh = { thuHon: `violet`, thuHonNgoc: `violet`, hoPhu: `gold`, doiLt1k: `blue` }, Xh = (e2) => {
  if (Yh[e2.id]) return Yh[e2.id];
  if (e2.name) return `gold`;
  let t2 = xh(e2), n2 = t2 ? `cos` in t2 ? t2.cos.tier : ce[t2.avatar].tier : 0;
  return n2 ? n2 >= 4 ? `gold` : n2 === 3 ? `violet` : `blue` : e2.kin && Jh[e2.kin] || (qh[e2.tab] ?? `blue`);
}, Zh = { jade: 1, blue: 2, violet: 3, gold: 4 }, Qh = (e2) => {
  let t2 = `quality/shelf-${Zh[e2]}`, n2 = `quality/stage-${Zh[e2]}`;
  return na(t2) ? ta(t2) : na(n2) ? ta(n2) : ``;
}, $h = (e2) => e2.was && cn(e2) ? { tone: `gold`, text: O(`ui.offer.worth`, { n: Ga(e2.was) }) } : e2.was ? { tone: `rose`, text: `−${oa(Math.round((1 - e2.price / e2.was) * 100))}` } : e2.stock ? { tone: `gold`, text: O(`ui.treasure.tab.limit`) } : null, eg = (e2, t2) => Qm(Ih(Fh(e2, t2)), kh(e2), Math.min(99, fh(e2) ? 1 : Ah(e2), Ph(e2))), tg = { gear: `hop-tien-khi`, hot: `noi-bat`, card: `jade-card`, pack: `present`, pet: `linh-thu`, sword: `phi-kiem`, avatar: `person`, home: `gia-vien`, vip: `vip-crown`, mat: `metal-bar`, pill: `medicine-pills`, limit: `hourglass` }, ng = (e2) => e2 === `home` && !(Ko() && nr(M) >= He), rg = (e2) => {
  V.topupView = `fund`, V.topupFund = e2, I(`topup`, true);
}, ig = (e2) => I(e2 === `khoa` ? `welfare` : `topup`, true), ag = /* @__PURE__ */ new Map();
for (let e2 of Nt) {
  let t2 = yh(e2)?.id;
  if (t2) {
    let n2 = ag.get(t2);
    n2 || ag.set(t2, n2 = /* @__PURE__ */ new Set()), n2.add(e2.tab);
  }
}
function og(e2) {
  let t2 = ag.get(e2);
  if (t2) for (let { id: n2 } of lt) {
    if (!t2.has(n2)) continue;
    let r2 = hh(n2).find((t3) => yh(t3)?.id === e2 && !t3.fund && !dh(t3) && !Lh(t3));
    if (r2) return r2;
  }
}
var sg = (e2) => e2.pay.includes(`khoa`) && Ih(`khoa`) >= kh(e2) ? `khoa` : e2.pay.includes(`ngoc`) ? `ngoc` : e2.pay[0], cg = class {
  p = new ws();
  #e = a(``);
  get id() {
    return r(this.#e);
  }
  set id(e2) {
    o(this.#e, e2, true);
  }
  buy(e2, t2, n2) {
    let r2 = Eh(e2), i2 = Ih(n2);
    this.id = e2.id;
    let a2 = dh(e2);
    this.p.run(() => {
      so(``, `buy`), a2 ? H(`packBuy`, { pkg: a2.id, n: t2 }) : H(`shopBuy`, { entry: e2.id, qty: t2, pay: n2 });
    }, { until: () => Eh(e2) > r2 || Ih(n2) < i2 });
  }
  busy = (e2) => this.p.on && this.id === e2.id;
  done() {
    this.p.done();
  }
}, lg = (e2) => {
  if (!e2.startsWith(`#`)) return false;
  let t2 = parseInt(e2.slice(1, 7), 16), n2 = [t2 >> 16 & 255, t2 >> 8 & 255, t2 & 255];
  return Math.max(...n2) - Math.min(...n2) < 24;
}, ug = class extends hc {
  it = null;
  o;
  lastTap = 0;
  hover = null;
  constructor(e2, t2, n2 = {}) {
    super(e2, t2, n2.size ?? 46, false, `plain`, n2.k ?? oc()), this.o = n2, this.ghost = n2.ghost, this.placeholder = n2.placeholder, n2.emptyLock && (this.mark = `padlock`), !n2.still && (this.onTap(() => this.tap()), this.onRight(() => {
      this.it && this.o.onuse && !this.scene.input.activePointer.wasTouch && (this.unhover(), this.o.onuse());
    }), this.dragData = () => this.it && this.o.drag ? this.o.drag : ``, this.wireDrop(), this.c.on(`pointerover`, (e3) => {
      if (Bs()) {
        this.onDrop && (this.over = true);
        return;
      }
      dg(this, e3) && this.showHover(e3);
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
    this.it = e2;
    let t2 = zl(e2);
    this.setIcon(t2.icon ?? ``, t2.color ? Js(t2.color) : W.ink700), this.tint = t2.tint, this.plate = t2.plate, this.glow = t2.glow, this.aura = t2.aura, this.run = t2.run, this.corner = t2.corner ?? ``, this.pips = t2.pips, this.star = t2.star, this.bound = t2.bound, this.markFrom(t2), this.o.emptyLock && !this.o.still && this.wireDrop(), this.count = !this.o.still && t2.count ? Wa(t2.count) : ``, this.hover && this.unhover();
  }
  up = false;
  set better(e2) {
    e2 !== this.up && (this.up = e2, this.markFrom(zl(this.it)));
  }
  markFrom(e2) {
    let t2 = this.it ? !this.o.still && !this.o.worn && e2.locked : !!this.o.emptyLock;
    this.mark = this.up && this.it ? `upgrade` : t2 ? `padlock` : e2.seal ?? ``;
  }
  set(e2) {
    Object.assign(this.o, e2), `ghost` in e2 && (this.ghost = e2.ghost), `placeholder` in e2 && (this.placeholder = e2.placeholder), `worn` in e2 && this.it && (this.item = this.it), `emptyLock` in e2 && this.markFrom(zl(this.it)), (`ondropitem` in e2 || `emptyLock` in e2) && this.wireDrop();
  }
  wireDrop() {
    this.onDrop = this.o.emptyLock && !this.it ? null : this.o.ondropitem ?? null;
  }
  tap() {
    let e2 = this.scene.input.activePointer, t2 = performance.now();
    if (this.it && this.o.drag && e2.event?.shiftKey) {
      Fc(this.it.uid);
      return;
    }
    if (this.it && this.o.onuse && t2 - this.lastTap < 400) {
      this.lastTap = 0, pc(), this.o.onuse();
      return;
    }
    if (this.lastTap = t2, !this.it && this.o.emptyLock) {
      fc(this.scene, Sc(this), ``, this.o.emptyLock);
      return;
    }
    if (this.o.onselect?.(), !this.it || this.o.noPin) return;
    let n2 = typeof this.o.actions == `function` ? this.o.actions() : this.o.actions;
    Vl({ select: !!this.o.onselect, actions: n2?.length ?? 0, touch: e2.wasTouch }) && (Pg(this.scene, this, { item: this.it, compare: this.o.compare, actions: n2, gemHost: this.o.gemHost, short: this.o.short?.() }), this.o.onuse && this.armDouble());
  }
  armDouble() {
    let e2 = this.scene.game.canvas, t2 = Sc(this), n2 = (n3) => {
      r2();
      let i3 = e2.getBoundingClientRect(), a2 = (n3.clientX - i3.left) * e2.width / i3.width, o2 = (n3.clientY - i3.top) * e2.height / i3.height;
      a2 >= t2.x && o2 >= t2.y && a2 <= t2.x + t2.w && o2 <= t2.y + t2.h && setTimeout(() => {
        this.c.active && this.it && (this.lastTap = 0, pc(), this.o.onuse?.());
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
    let n2 = Zm(t2, { compare: this.o.compare, gemHost: this.o.gemHost });
    n2 && (this.hover = fg(this.scene, e2, (e3) => jg(e3.top, e3, n2, { pinned: false }), yg()));
  }
  hoverText(e2) {
    this.hover = fg(this.scene, e2, (e3, t2) => {
      let n2 = e3.top.add(new Ys(e3, { dir: `col`, align: `stretch`, gap: 4, w: t2, pad: [11, 13] }, `pop-face`, bc));
      n2.add(new J(e3, {}, { px: e3.fs(`lg`), weight: 800, color: G.title }, 1.25, 0, this.o.placeholder ?? ``)).setWrap(t2 - 26), n2.add(new J(e3, {}, { px: e3.fs(`sm`), weight: 500, color: G.body }, 1.45, 0, this.o.emptyLock ?? O(`ui.slot.emptyDrop`))).setWrap(t2 - 26);
    }, yg());
  }
  moveHover(e2) {
    this.hover && hg(this.hover, e2);
  }
  unhover() {
    pg(this.hover), this.hover = null;
  }
}, dg = (e2, t2) => !t2.wasTouch && (!gc() || gc() === e2.root);
function fg(e2, t2, n2, r2) {
  let i2 = new sc(e2, { depth: 9e3, lay: { w: r2 }, place: () => [0, 0] });
  return n2(i2, r2), hg(i2, t2), mc(i2), i2;
}
var pg = (e2) => e2?.destroy();
function mg(e2, t2) {
  let n2 = null, r2 = () => {
    pg(n2), n2 = null;
  };
  e2.c.on(`pointerover`, (i2) => {
    if (Bs() || !dg(e2, i2)) return;
    let a2 = Zm(t2);
    a2 && (r2(), n2 = fg(e2.scene, i2, (e3) => jg(e3.top, e3, a2, { pinned: false }), yg()));
  }), e2.c.on(`pointermove`, (e3) => {
    n2 && hg(n2, e3);
  }), e2.c.on(`pointerout`, r2), e2.c.on(`pointerdown`, r2), e2.c.once(X.GameObjects.Events.DESTROY, r2);
}
function hg(e2, t2) {
  e2.layout();
  let { k: n2, top: r2, scene: i2 } = e2, [a2, o2] = gg(n2, t2, i2.scale.width / n2, i2.scale.height / n2, r2.w, r2.h);
  e2.holder.setPosition(Math.round(a2 * n2), Math.round(o2 * n2));
}
function gg(e2, t2, n2, r2, i2, a2) {
  let o2 = 14 * Hs() / e2, s2 = 8 * Hs() / e2, c2 = t2.x / e2, l2 = t2.y / e2, u2 = c2 + o2, d2 = l2 + o2;
  return u2 + i2 > n2 - s2 && (u2 = c2 - i2 - o2), d2 + a2 > r2 - s2 && (d2 = Math.max(s2, r2 - s2 - a2)), [Math.max(s2, u2), d2];
}
var _g = null;
function vg(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
  _g ??= document.createElement(`canvas`).getContext(`2d`);
  let l2 = _g;
  l2.font = `${a2} ${Math.round(i2 * 10) / 10}px ${Gs}`;
  let u2 = (t3) => l2.measureText(t3).width / e2.k, d2 = [[]], f2 = c2;
  for (let e3 of r2) for (let t3 of e3.text.match(/[^ ]* |[^ ]+$/g) ?? []) {
    let n3 = u2(t3), r3 = d2[d2.length - 1];
    f2 + u2(t3.trimEnd()) > s2 && (r3.length || d2.length > 1 || c2 > 0) && f2 > 0 && (d2.push([]), f2 = 0);
    let i3 = d2[d2.length - 1], a3 = i3[i3.length - 1];
    !i3.length && d2.length > 1 && !t3.trim() || (a3 && a3.color === e3.color ? a3.text += t3 : i3.push({ text: t3, color: e3.color }), f2 += n3);
  }
  d2.forEach((r3, s3) => {
    let c3 = s3 === 0 ? n2 : t2.add(new K(e2, { dir: `row`, align: `center` }));
    r3.forEach((t3, n3) => c3.add(new J(e2, { shrink: 1 }, { px: i2, weight: a2, color: t3.color }, o2, 0, n3 === r3.length - 1 ? t3.text.trimEnd() : t3.text)));
  });
}
function yg() {
  let e2 = da.w / Ca(), t2 = j.narrow ? Math.min(420, e2 * 0.82) : j.touch ? rc(Math.max(320, Math.min(da.w * 0.4, 400))) : Math.max(264, Math.min(e2 * 0.24, 320));
  return Math.min(t2, e2 - 16);
}
function bg(e2, t2, n2 = W.blue500) {
  let r2 = j.narrow, i2 = r2 ? 10 : 12, a2 = yg(), o2 = a2 - i2 * 2 - 2;
  return xc(e2.scene, Sc(e2), (e3, s2) => {
    let c2 = e3.add(new Ys(s2, { dir: `col`, align: `stretch`, w: a2, grow: 1 }, `pop-face`, bc)), l2 = c2.add(new Ec(s2, { shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 6, pad: [12, i2] }, max: () => (j.narrow ? s2.scene.scale.height / s2.k * (j.short ? 0.86 : 0.72) : s2.scene.scale.height / s2.k - 16) - 2 }));
    l2.hintW = a2;
    let u2 = l2.content.add(new K(s2, { dir: `row`, align: `center`, gap: 8, pad: [0, 26, 0, 0] })), d2 = r2 ? 40 : 44;
    t2.head.icon && u2.add(new hc(s2, {}, d2, false, `plain`, 1)).setIcon(t2.head.icon);
    let f2 = u2.add(new K(s2, { dir: `col`, align: `stretch`, grow: 1, gap: 2 }));
    f2.add(new J(s2, {}, { px: s2.fs(`lg`), weight: 800, color: n2 }, 1.25, 0, t2.head.title)).setWrap(o2 - d2 - 34), t2.head.right && f2.add(new J(s2, {}, { px: s2.fs(`xs`), weight: 700, color: W.warn }, 1.45, 0, typeof t2.head.right == `function` ? t2.head.right() : t2.head.right)).setWrap(o2 - d2 - 34), t2.head.sub && l2.content.add(new J(s2, {}, { px: s2.fs(`xs`), weight: 600, color: n2 }, 1.45, 0, t2.head.sub)).setWrap(o2);
    for (let e4 of t2.lines) {
      let t3 = e4.tone === W.danger ? G.down : e4.tone === `accent` ? W.blue500 : e4.tone === `success` ? G.up : e4.tone === `warn` ? G.warn : e4.tone === `faint` ? G.sub : G.body;
      l2.content.add(new J(s2, {}, { px: s2.fs(`sm`), weight: e4.tone === `accent` || e4.tone === `success` || e4.tone === W.danger ? 700 : 500, color: t3 }, 1.45, 0, e4.text)).setWrap(o2);
    }
    c2.add(new _c(s2, { abs: { r: 4, y: 4 } }, () => yc(s2)));
  }, a2, { over: e2.root, screen: false });
}
var xg = { m: { px: 6.5, hr: 3.5, py: 8, cell: 37, cellGap: 4.3, title: 10.5, lock: 15, tag: 8.5, worn: 9, kind: 8, chien: 10.5, val: 16.5, tri: [10, 8.7], triGap: [8, 6], arrow: 11, aTri: [7.5, 6], aGap: 4, aText: 0, mods: 9.6, modsLh: 1.35, affix: 9.3, affixLh: 1.35, pct: 8.5, rest: 8.8, restLh: 1.55, lore: 8.3, socket: 24, band: 3, rule: 1, sell: 11, gap: 2, sec: 6, tagPad: 5, srcIc: 15, btnH: 26, btnW: 55, btnPx: 11, btnGap: 3.5, badGap: 5, colGap: 3.6, cardGap: 4.3, pill: false }, m1: { px: 9, hr: 5, py: 9, cell: 48, cellGap: 6, title: 13, lock: 15, tag: 9.5, worn: 9, kind: 9.5, chien: 10.5, val: 16.5, tri: [10, 8.7], triGap: [8, 6], arrow: 11, aTri: [7.5, 6], aGap: 4, aText: 0, mods: 10.5, modsLh: 1.4, affix: 10.5, affixLh: 1.4, pct: 9.5, rest: 10.8, restLh: 1.45, lore: 10.8, socket: 24, band: 3, rule: 0, sell: 12, gap: 3, sec: 6, tagPad: 5, srcIc: 19, btnH: 28, btnW: 84, btnPx: 12, btnGap: 3.5, badGap: 5, colGap: 5, cardGap: 4.3, pill: false }, d: { px: 12, hr: 9, py: 10, cell: 52, cellGap: 8, title: 18, lock: 19, tag: 11, worn: 12, kind: 12.3, chien: 17, val: 23, tri: [15.75, 12.75], triGap: [12, 10.5], arrow: 14.5, aTri: [12.75, 9.5], aGap: 7, aText: 9.5, mods: 16.5, modsLh: 1.45, affix: 15.5, affixLh: 1.45, pct: 15.5, rest: 16, restLh: 1.6, lore: 15.5, socket: 40, band: 8, rule: 0, sell: 20, gap: 2, sec: 8, tagPad: 5.5, srcIc: 20, btnH: 42, btnW: 118, btnPx: 17, btnGap: 10, badGap: 7, colGap: 10.5, cardGap: 10.5, pill: true } }, Sg = `#e4e6eb`, Cg = false, wg;
function Tg(e2) {
  let t2 = j.narrow, n2 = t2 && !j.short ? Cg ? xg.m1 : xg.m : !j.touch && !j.short ? xg.d : null;
  if (!n2) {
    let n3 = e2.fs(t2 ? `sm` : `lg`), r3 = e2.fs(t2 ? `xs` : `sm`);
    return { mau: false, px: t2 ? 10 : 12, hr: t2 ? 10 : 12, py: t2 ? 8 : 10, cell: t2 ? 44 : 52, cellGap: 6, title: e2.fs(t2 ? `lg` : `x2`), lock: lc(13), tag: e2.fs(`xs`), worn: e2.fs(`xs`), kind: r3, chien: n3, val: e2.fs(t2 ? `xl` : `x2`), tri: [10, 8], triGap: [6, 5], arrow: r3, aTri: [8, 6], aGap: 3, aText: 6, mods: n3, modsLh: 1.45, affix: n3, affixLh: 1.45, pct: r3, rest: n3, restLh: 1.45, lore: r3, socket: t2 ? 34 : 38, band: 8, rule: 0, sell: lc(12), gap: 4, sec: 0, tagPad: 8, srcIc: lc(15), btnH: 0, btnW: t2 ? 88 : 92, btnPx: 0, btnGap: 6, badGap: 0, colGap: 6, cardGap: t2 ? 6 : 10, pill: false };
  }
  let r2 = (n3) => Vs(n3, e2) ?? (t2 ? n3 * Ks() / wa() : n3 * e2.k * Us(n3)), i2 = (n3) => Ws(e2, n3) ?? (t2 ? n3 * Ks() / e2.k / Ta() : n3), a2 = Math.max(i2(n2.btnH), j.narrow && !j.short ? jc(e2, `sm`) : 0), o2 = a2 / i2(n2.btnH);
  return { mau: true, px: i2(n2.px), hr: i2(n2.hr), py: i2(n2.py), cell: i2(n2.cell), cellGap: i2(n2.cellGap), title: r2(n2.title), lock: i2(n2.lock), tag: r2(n2.tag), worn: r2(n2.worn), kind: r2(n2.kind), chien: r2(n2.chien), val: r2(n2.val), tri: [i2(n2.tri[0]), i2(n2.tri[1])], triGap: [i2(n2.triGap[0]), i2(n2.triGap[1])], arrow: r2(n2.arrow), aTri: [i2(n2.aTri[0]), i2(n2.aTri[1])], aGap: i2(n2.aGap), aText: i2(n2.aText), mods: r2(n2.mods), modsLh: n2.modsLh, affix: r2(n2.affix), affixLh: n2.affixLh, pct: r2(n2.pct), rest: r2(n2.rest), restLh: n2.restLh, lore: r2(n2.lore), socket: i2(n2.socket), band: n2.band, rule: i2(n2.rule), sell: i2(n2.sell), gap: i2(n2.gap), sec: i2(n2.sec), tagPad: i2(n2.tagPad), srcIc: i2(n2.srcIc), btnH: a2, btnW: i2(n2.btnW) * Math.min(o2, 1.3), btnPx: r2(n2.btnPx), btnGap: i2(n2.btnGap), badGap: i2(n2.badGap), colGap: i2(n2.colGap), cardGap: i2(n2.cardGap), pill: n2.pill };
}
function Eg(e2, t2, n2, r2, i2) {
  return new dc(e2, { w: t2, h: n2, shrink: 0 }, (e3, t3, n3, a2) => {
    let o2 = Math.max(1, 1.2 * t3);
    e3.fillStyle = e3.strokeStyle = i2, e3.lineJoin = `round`, e3.lineWidth = o2 * 2, e3.beginPath(), r2 ? (e3.moveTo(n3 / 2, o2), e3.lineTo(n3 - o2, a2 - o2), e3.lineTo(o2, a2 - o2)) : (e3.moveTo(o2, o2), e3.lineTo(n3 - o2, o2), e3.lineTo(n3 / 2, a2 - o2)), e3.closePath(), e3.fill(), e3.stroke();
  });
}
function Dg(e2, t2, n2) {
  let r2 = n2.up ? G.up : G.down, i2 = new K(e2, { dir: `row`, align: `center`, gap: t2.aGap, shrink: 0 });
  return i2.add(Eg(e2, t2.aTri[0], t2.aTri[1], n2.up, r2)), n2.n && i2.add(new J(e2, {}, { px: t2.arrow, weight: 800, color: r2 }, 1.2, 0, n2.n)), i2;
}
function Og(e2, t2, n2) {
  return new dc(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, r2) => {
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
function kg(e2, t2, n2, r2) {
  let i2 = Tg(t2), a2 = i2.mau && j.narrow, o2 = i2.py, s2 = i2.px, c2 = e2.lay.w ?? 300, l2 = c2 - s2 * 2 - 2, u2 = r2.pinned, d2 = e2.add(new Ys(t2, { dir: `col`, align: `stretch`, w: c2, pad: 1, grow: 1 }, `pop-face`, bc));
  d2.cloudIf = () => false;
  let f2 = i2.rest, p2 = i2.lore, m2 = (e3, n3, r3 = {}, a3 = l2) => {
    if (!n3) return e3.add(new K(t2, { h: 0, w: 1 }));
    let o3 = e3.add(new J(t2, {}, { px: r3.px ?? f2, weight: r3.weight ?? 500, color: r3.color ?? G.title }, r3.lh ?? i2.restLh, 0, n3));
    return o3.setWrap(a3), o3;
  }, h2 = (e3, n3) => {
    if (!i2.mau) return m2(e3, n3, { px: p2, weight: 800, color: G.body });
    let r3 = e3.add(new K(t2, { dir: `row`, align: `center`, gap: i2.gap * 1.5 }));
    return m2(r3, `◆`, { px: f2 * 0.85, weight: 800, color: W.blue500 }, l2), m2(r3, n3, { px: f2 * 1.1, weight: 800, color: G.title }, l2 - f2);
  }, g2 = (e3) => {
    i2.rule && e3.add(new K(t2, { pad: [i2.gap, 0, i2.gap, 0] })).add(new Ys(t2, { h: i2.rule }, `tip-rule`, { r: 0, fill: Sg }));
  }, _2 = T[n2.item.id]?.kind, v2 = !n2.gem && n2.desc && (_2 === `consumable` || _2 === `material`) ? lg(n2.tag.color) ? W.blue500 : n2.tag.color : void 0, y2 = n2.band ?? v2 ?? W.sky300, ee2 = n2.gem || v2 ? Math.max(12, i2.band) : i2.band, te2 = u2 ? d2.add(new Ec(t2, { shrink: 1 }, { content: { dir: `col`, align: `stretch` }, max: () => {
    let e3 = t2.scene.scale.height / t2.k;
    return (j.narrow ? e3 * (j.short ? 0.8 : 0.72) : e3 - 16) - 2 - (r2.foot?.mh ?? 0);
  } })) : null, b2 = te2 ? te2.content : d2, x2 = r2.worn ? void 0 : n2.vs, S2 = b2.add(new Ys(t2, { dir: `col`, align: `stretch`, gap: i2.mau ? a2 ? i2.py : i2.gap : 0, pad: [o2, i2.hr, i2.mau && !a2 && x2 && x2.power !== null ? 3 : 8, s2] }, `tip-head${y2}@${ee2}`, { r: Zs.lg - 1, flat: `bottom`, fill: $s(y2, ee2, `#ffffff`) }));
  !r2.worn && !n2.worn && te2?.pin(S2);
  let ne2 = S2.add(new K(t2, { dir: `row`, gap: i2.cellGap, align: `center` })), C2 = b2.add(new K(t2, { dir: `col`, align: `stretch`, gap: i2.gap, pad: [6, s2, o2, s2] })), re2 = i2.cell, ie2 = ne2.add(new ug(t2, {}, { size: re2, still: true, k: 1 }));
  ie2.slotFont(t2.fs(j.narrow ? `micro` : `microSm`)), ie2.item = n2.item, i2.mau && n2.item.qty > 1 && (ie2.count = Wa(n2.item.qty));
  let ae2 = c2 - 2 - s2 - i2.hr, oe2 = ae2 - re2 - i2.cellGap, se2 = u2 && !r2.worn ? Math.max(vc(t2), jc(t2, `lg`), 26 * Hs() / t2.k) : 0, ce2 = oe2 - se2 - (n2.locked ? i2.lock + 6 : 0), le2 = (r2.worn || !!n2.worn) && ce2 < 6 * qs(i2.title) / t2.k, ue2 = le2 ? S2 : ne2.add(new K(t2, { dir: `col`, gap: i2.mau ? i2.gap : 4, grow: 1, align: `stretch` })), de2 = ue2.add(new K(t2, { dir: `row`, align: `center`, gap: 6, justify: `between`, pad: [0, le2 ? 0 : se2, 0, 0] })), fe2 = de2.add(new K(t2, { dir: `row`, align: `center`, gap: 6, shrink: 1 })), pe2 = fe2.add(new J(t2, { shrink: 1 }, { px: i2.title, weight: 800, color: n2.titleColor && !lg(n2.titleColor) ? Js(n2.titleColor) : G.title }, 1.25, 0, n2.title)), me2 = r2.worn ? new kc(t2, {}, { text: O(`ui.smith.worn`), color: W.success, soft: true }) : null;
  me2?.tx.style({ px: i2.worn }), me2?.measure();
  let he2 = !!me2 && !le2 && oe2 - se2 - me2.mw - 6 >= 110;
  pe2.setWrap((le2 ? ae2 : ce2) - (he2 ? me2.mw + 6 : 0)), n2.locked && (le2 ? ne2 : fe2).add(new uc(t2, i2.lock, `padlock`, W.ink500)), he2 ? de2.add(me2) : me2 && ue2.add(new K(t2, { dir: `row` })).add(me2);
  let ge2 = qs(i2.kind), _e2 = 1.6 * ge2 / t2.k, ve2 = !le2 && oe2 - se2 >= 8 * ge2 / t2.k, ye2 = ve2 ? ue2 : S2, be2 = ve2 ? oe2 - se2 : ae2, xe2 = ye2.add(new K(t2, { dir: `col`, align: `start`, gap: i2.mau ? i2.gap : 0, pad: [1, 0, 0, 0] })), w2 = xe2.add(new K(t2, { dir: `row`, align: `center`, gap: 0, minH: _e2 + 2 })), Se2 = _2 === `material` && !n2.gem ? W.navy700 : v2 ?? n2.tag.color, Ce2 = w2.add(new kc(t2, { minH: _e2 + 2 }, { text: n2.tag.text, color: Se2, soft: true }));
  Ce2.tx.style({ px: i2.tag }), i2.mau && (Ce2.lay.pad = [1, i2.tagPad]), Ce2.tx instanceof J && Ce2.tx.setWrap(Math.max(1, be2 - 2 * (i2.mau ? i2.tagPad : 8)));
  let we2 = [...n2.kindRest ? [{ text: ` ${n2.kindRest}`, color: G.sub }] : [], ...n2.kindSet ? [{ text: ` · `, color: G.sub }, { text: n2.kindSet, color: W.warn }] : []];
  if (we2.length) {
    Ce2.measure(), _g ??= document.createElement(`canvas`).getContext(`2d`), _g.font = `500 ${Math.round(ge2 * 10) / 10}px ${Gs}`;
    let e3 = _g.measureText(we2.map((e4) => e4.text).join(``)).width / t2.k;
    Ce2.mw + 4 + e3 <= be2 ? (w2.add(new K(t2, { w: 4, h: 1 })), vg(t2, xe2, w2, we2, ge2, 500, 1.6, be2, Ce2.mw + 4)) : vg(t2, xe2, xe2.add(new K(t2, { dir: `row`, align: `center` })), [{ ...we2[0], text: we2[0].text.trimStart() }, ...we2.slice(1)], ge2, 500, 1.6, be2, 0);
  }
  let Te2 = i2.mau && _2 !== `gear` && !r2.worn ? fa(n2.item.id) : 0;
  if (Te2 > 0 && (a2 ? ue2 : S2).add(new J(t2, {}, { px: i2.title, weight: 800, color: G.title }, 1.25, 0, `${O(`ui.hoaTinh.have`)} ${k(Te2)}`)), x2 && x2.power !== null) {
    let e3 = x2.power, n3 = e3 > 0 ? G.up : e3 < 0 ? G.down : G.body, r3 = S2.add(new K(t2, { dir: `row`, align: `center` })).add(i2.pill ? new Ys(t2, { dir: `row`, align: `center`, gap: i2.triGap[0], pad: [2, 10, 2, 8] }, `tip-chien-pill`, { r: Zs.lg, fill: `rgba(255,255,255,0.82)` }) : new K(t2, { dir: `row`, align: `center`, gap: i2.triGap[0] }));
    r3.add(new J(t2, {}, { px: i2.chien, weight: 700, color: G.sub }, 1.2, 0, O(`ui.power.short`)));
    let a3 = r3.add(new K(t2, { dir: `row`, align: `center`, gap: i2.triGap[1] }));
    e3 && a3.add(Eg(t2, i2.tri[0], i2.tri[1], e3 > 0, n3)), a3.add(new J(t2, {}, { px: i2.val, weight: 800, color: n3 }, 1.15, 0, k(Math.abs(e3))));
  }
  if (g2(C2), n2.bound) {
    let e3 = C2.add(new K(t2, { dir: `row`, align: `start`, gap: 4 }));
    e3.add(new K(t2, { pad: [2, 0, 0, 0], shrink: 0 })).add(new uc(t2, lc(11), `linked-rings`, W.warn)), m2(e3, O(`ui.tip.bound`), { px: p2, color: G.warn }, l2 - lc(11) - 4);
  }
  if (n2.gem) {
    let e3 = l2 - 18, r3 = C2.add(new Ys(t2, { dir: `col`, align: `stretch`, gap: Math.max(4, i2.gap), pad: [7, 9] }, `tip-gem-bonuses${y2}`, { r: Zs.md, fill: $s(y2, 8, `#ffffff`) }));
    if (n2.gem.effect) {
      let t3 = n2.gem.rows[0];
      m2(r3, t3.label.replace(/[:：]$/, ``), { px: f2, weight: 800, color: $s(y2, 45, G.title) }, e3);
      for (let t4 of n2.gem.effect) m2(r3, t4.text, { px: i2.mods, weight: 800, color: t4.direction > 0 ? W.jade700 : t4.direction < 0 ? G.down : G.off }, e3);
      n2.gem.applied && m2(r3, O(`ui.tip.gemWorn`), { px: p2, color: G.sub }, e3);
    } else for (let t3 of n2.gem.rows) m2(r3, t3.label.replace(/[:：]$/, ``), { px: p2, weight: 800, color: $s(y2, 45, G.title) }, e3), m2(r3, t3.text, { px: i2.mods, weight: 700, color: W.jade700 }, e3);
    m2(C2, n2.gem.hint, { px: p2, color: G.sub });
  }
  let Ee2 = x2?.mods.some(Boolean) ? x2.mods : null;
  if (n2.mods.length && Ee2) {
    let e3 = C2.add(new K(t2, { dir: `col`, align: `stretch` }));
    n2.mods.forEach((n3, r3) => {
      let o3 = Ee2[r3], s3 = e3.add(new K(t2, { dir: `row`, align: `center`, gap: i2.aText, justify: a2 ? `between` : `start` })), c3 = s3.add(new J(t2, { shrink: 1 }, { px: i2.mods, weight: 700, color: G.title }, i2.modsLh, 0, n3));
      if (!o3) {
        c3.setWrap(l2);
        return;
      }
      let u3 = s3.add(Dg(t2, i2, o3));
      u3.measure(), c3.setWrap(l2 - u3.mw - Math.max(i2.aText, 4));
    });
  } else n2.mods.length && m2(C2, n2.mods.join(`
`), { px: i2.mods, weight: 700, lh: i2.modsLh });
  n2.mods.length && (n2.affixes.length || n2.notes.length) && g2(C2);
  for (let e3 of n2.notes) m2(C2, e3, { px: p2, color: G.body });
  if (n2.affixes.length) {
    let e3 = C2.add(new K(t2, { dir: `col`, align: `stretch` }));
    for (let r3 of n2.affixes) {
      let n3 = e3.add(new K(t2, { dir: `row`, align: `end`, gap: 4, justify: a2 ? `between` : `start` })), o3 = n3.add(new J(t2, { shrink: 1 }, { px: i2.affix, weight: i2.mau ? 700 : 500, color: W.blue500 }, i2.affixLh, 0, r3.text)), s3 = n3.add(new J(t2, {}, { px: i2.pct, weight: 500, color: r3.ql >= 95 ? W.warn : G.sub }, i2.affixLh, 0, `${r3.ql}%`));
      s3.measure(), o3.setWrap(l2 - s3.mw - (a2 ? 8 : 4));
    }
    g2(C2);
  }
  if (n2.sockets.length) {
    let e3 = Math.max(i2.socket, jc(t2, `lg`) || 26 * Hs() / t2.k), r3 = C2.add(new K(t2, { pad: [2, 0] })).add(new jl(t2, { w: l2 }, 6));
    for (let o3 of n2.sockets) {
      let n3 = r3.add(new K(t2, { w: e3, h: e3, dir: `row`, align: `center`, justify: `center` }));
      if (!o3.gem && i2.mau) {
        n3.add(Og(t2, i2.socket, a2));
        continue;
      }
      n3.add(new ug(t2, {}, { size: i2.socket, k: 1, still: !o3.gem, compare: false, gemHost: o3.host })).item = o3.gem ? { uid: ``, id: o3.gem, qty: 1 } : null;
    }
  }
  if (n2.procs.length > 1 && a2 && u2) {
    let e3 = m2(C2, `⚡ ${n2.procs.map((e4) => e4.replace(/^⚡\s*/, ``).split(/[:：]/)[0].trim()).join(` · `)} ›`, { color: W.warn, weight: 700 }), r3 = m2(C2, n2.procs.join(`
`), { color: W.warn });
    r3.shown = false, e3.onTap(() => {
      e3.shown = false, r3.shown = true, t2.dirty();
    });
  } else n2.procs.length && m2(C2, n2.procs.join(`
`), { color: W.warn });
  if (n2.skills.length) {
    n2.skillsHead && m2(C2, n2.skillsHead, { px: p2, weight: 700, color: G.body });
    for (let e3 of n2.skills) {
      let n3 = e3.tone === `accent` ? W.blue500 : e3.tone === `success` ? W.success : W.warn, r3 = C2.add(new K(t2, { dir: `row`, align: `center`, gap: 8 })), a3 = i2.socket, o3 = r3.add(new hc(t2, {}, a3, false, `plain`, 1));
      o3.setIcon(e3.tip.head.icon ?? ``);
      let s3 = r3.add(new K(t2, { dir: `col`, grow: 1, align: `stretch`, gap: 2 }));
      m2(s3, e3.tip.head.title, { weight: 700, color: n3 }, l2 - a3 - 8), m2(s3, e3.summary, { px: p2, color: $s(n3, 65, W.ink700) }, l2 - a3 - 8), u2 && r3.onTap(() => bg(o3, { ...e3.tip, head: { ...e3.tip.head, sub: e3.summary } }, n3));
    }
  }
  if (n2.jade && m2(C2, n2.jade, { color: G.body }), n2.set) {
    let e3 = n2.set, r3 = j.narrow ? 26 : 30, i3 = l2 - 16, a3 = C2.add(new Ys(t2, { dir: `col`, align: `stretch`, gap: 3, pad: [5, 8, 7, 8] }, `tip-set-bonuses`, { r: Zs.md, fill: $s(W.gold200, 19, `#ffffff`) })), o3 = a3.add(new K(t2, { dir: `row`, align: `center`, gap: 6 }));
    o3.add(new hc(t2, {}, r3, false, `plain`, 1)).setIcon(e3.icon), m2(o3, e3.title, { weight: 800, color: G.value }, i3 - r3 - 6);
    for (let t3 of e3.bonuses) m2(a3, t3.text, { px: p2, weight: t3.on ? 700 : 500, color: t3.on ? W.jade700 : G.off }, i3);
    let s3 = a3.add(new jl(t2, { w: i3 }, 8, 2));
    for (let n3 of e3.pieces) s3.add(new J(t2, { maxW: i3 }, { px: p2, weight: n3.on ? 700 : 500, color: n3.on ? W.jade700 : G.off }, 1.45, 0, n3.text));
  }
  if (i2.sec && (n2.req || n2.sell !== void 0 || n2.lore) && C2.add(new K(t2, { h: i2.sec, w: 1 })), n2.req && m2(C2, n2.req.text, { color: n2.req.lack ? G.down : G.body }), v2 ? m2(C2.add(new Ys(t2, { dir: `col`, align: `stretch`, pad: [6, 8] }, `tip-item-desc${v2}`, { r: Zs.md, fill: $s(v2, 8, `#ffffff`) })), n2.desc, { color: G.body }, l2 - 16) : n2.desc && !n2.gem && m2(C2, n2.desc, { color: G.body }), n2.uses.length) {
    let e3 = C2.add(new K(t2, { dir: `col`, align: `stretch`, gap: 1 }));
    h2(e3, O(`ui.itemInfo.uses`));
    for (let t3 of n2.uses) m2(e3, t3, { px: p2, color: G.body });
  }
  if (n2.src.length) {
    let e3 = C2.add(new K(t2, { dir: `col`, align: `stretch`, gap: 1 }));
    h2(e3, O(`ui.itemInfo.from`));
    let r3 = e3.add(new K(t2, { dir: `col`, align: `stretch`, gap: i2.mau ? i2.gap * 1.3 : 2 })), a3 = i2.srcIc, o3 = a3 + (i2.mau ? a3 * 0.35 : 5);
    for (let e4 of n2.src) {
      let n3 = r3.add(new K(t2, { dir: `row`, align: i2.mau ? `center` : `start`, gap: 0 }));
      n3.add(new K(t2, { w: o3, h: a3 + 1, pad: [1, 0, 0, 0] })).add(new uc(t2, a3, e4.icon)), m2(n3, e4.text, { px: p2, color: G.body, lh: i2.mau ? 1.3 : void 0 }, l2 - o3);
    }
  }
  if (n2.sell !== void 0 && wg === void 0) {
    let e3 = C2.add(new K(t2, { dir: `row`, align: `center`, gap: 4 }));
    m2(e3, O(`ui.tip.sell`), { color: G.sub }), e3.add(new uc(t2, i2.sell, `gems`)), m2(e3, k(n2.sell), { color: G.value, weight: 700 });
  }
  if (n2.shopPrice) {
    let e3 = C2.add(new K(t2, { dir: `row`, align: `center`, gap: 4 }));
    e3.add(new uc(t2, i2.sell, `gems`)), m2(e3, n2.shopPrice, { color: G.value }, l2 - 20);
  }
  if (n2.lore && m2(C2, n2.lore, { px: p2, color: G.sub }), n2.gem && n2.desc && m2(C2, n2.desc, { px: p2, color: G.sub }), u2 && !r2.worn && S2.add(new _c(t2, { abs: { r: 4, y: 4 } }, () => yc(t2))), u2 && r2.inline?.length) {
    d2.add(new K(t2, { pad: [0, s2] })).add(new Ys(t2, { h: 1 }, `tip-rule`, { r: 0, fill: Sg }));
    let e3 = d2.add(new K(t2, { dir: `row`, justify: `center`, gap: i2.btnGap, pad: [o2, s2, o2, s2] })), n3 = Math.round(c2 * (j.narrow ? 0.66 : 0.55) / r2.inline.length);
    for (let a3 of r2.inline) e3.add(new Mc(t2, { w: n3 }, { size: j.narrow && !j.short ? `md` : `lg`, variant: `line`, text: a3.label, disabled: a3.disabled, reason: a3.tip, ...i2.mau ? { px: i2.btnPx } : {} }, () => {
      pc(), a3.run();
    }));
  }
  r2.foot && d2.add(r2.foot);
}
function Ag(e2, t2, n2) {
  let r2 = Tg(e2), i2 = n2 === void 0 ? new K(e2, { dir: `col`, align: `stretch`, gap: r2.btnGap, minW: r2.mau ? r2.btnW : j.narrow && !j.short ? void 0 : r2.btnW, maxW: r2.btnW * 2 }) : new jl(e2, { w: n2 }, Math.max(8, r2.btnGap), 8, `end`), a2 = (e3) => {
    pc(), e3.run();
  }, o2 = t2.find((e3) => e3.variant === `success` || e3.variant === `primary`) ?? (r2.mau ? t2.find((e3) => e3.icon === `compass`) : void 0), s2 = (t3) => {
    let n3 = { size: j.narrow && !j.short ? `sm` : `lg`, variant: t3 === o2 ? `gold` : `line`, text: t3.label, disabled: t3.disabled, reason: t3.tip, ink: t3.variant === `danger` ? W.danger : void 0, ...t3 === o2 && t3.icon === `compass` && { icon: `compass` }, ...r2.mau ? { px: r2.btnPx } : {} }, i3 = r2.mau ? { h: r2.btnH * (Cg && j.narrow && t3 === o2 && n3.icon ? 1.25 : 1) } : {}, s3 = t3.confirm ? new Ac(e2, i3, { ...n3, confirm: t3.confirm, armHint: (n4) => {
      n4 && fc(e2.scene, Sc(s3), t3.confirm);
    } }, () => a2(t3)) : new Mc(e2, i3, n3, () => a2(t3));
    if (t3 === o2 && t3.icon === `two-coins` && wg !== void 0 && r2.mau) {
      let t4 = r2.btnH * 1.45, n4 = s3.add(new K(e2, { abs: { x: 0, y: t4 * 0.5 }, w: r2.btnW, dir: `row`, align: `center`, justify: `center`, gap: 3 }));
      n4.add(new uc(e2, r2.sell, `gems`)), n4.add(new J(e2, {}, { px: r2.btnPx, weight: 800, color: W.navy900 }, 1.2, 0, k(wg))), s3.lay.h = t4, s3.label.lay.dy = -t4 * 0.2;
    }
    return s3;
  }, c2 = t2.filter((e3) => e3.variant === `danger`);
  for (let e3 of [...o2 ? [o2] : [], ...t2.filter((e4) => e4 !== o2 && e4.variant !== `danger`)]) i2.add(s2(e3));
  if (c2.length) {
    if (r2.mau) {
      let t3 = i2.add(new K(e2, { dir: `col`, align: `stretch`, gap: r2.btnGap, pad: [r2.badGap, 0, 0, 0] }));
      for (let e3 of c2) t3.add(s2(e3));
    } else {
      i2.add(new K(e2, { w: 1, h: 4 }));
      for (let e3 of c2) i2.add(s2(e3));
    }
  }
  return i2;
}
function jg(e2, t2, n2, r2) {
  Cg = T[n2.item.id]?.kind !== `gear` && !(r2.pinned && n2.worn), wg = r2.pinned && r2.actions?.some((e3) => e3.icon === `two-coins` && e3.variant === `primary`) ? n2.sell : void 0;
  try {
    Mg(e2, t2, n2, r2);
  } finally {
    Cg = false, wg = void 0;
  }
}
function Mg(e2, t2, n2, r2) {
  let i2 = Tg(t2), a2 = i2.cardGap, o2 = t2.scene.scale.width / t2.k;
  e2.lay = { dir: `row`, align: `start`, gap: i2.colGap };
  let s2 = e2.add(new K(t2, { dir: `row`, align: `stretch`, gap: a2 })), c2 = r2.actions?.filter((e3) => !e3.inline) ?? [], l2 = r2.actions?.filter((e3) => e3.inline), u2 = r2.pinned && n2.worn ? Zm(n2.worn, { compare: false }) : null, d2 = r2.pinned && Cg && c2.length > 0 && c2.length <= 2 && c2.every((e3) => e3.variant !== `danger`), f2 = r2.pinned && c2.length && !d2 ? e2.add(Ag(t2, c2)) : null;
  f2?.measure();
  let p2 = o2 - (Cg && i2.mau && j.narrow ? 25 : 16) - (f2 ? f2.mw + i2.colGap : 0), m2 = Math.min(yg(), p2), h2 = u2 ? Math.min(m2, (p2 - a2) / 2) : m2, g2 = d2 ? new K(t2, { dir: `row`, justify: `end`, pad: [4, 8, 8, 8] }) : void 0;
  g2?.add(Ag(t2, c2, h2 - 18)), g2?.measure();
  let _2 = (e3, n3) => kg(s2.add(new K(t2, { dir: `col`, align: `stretch`, w: h2 })), t2, e3, { pinned: r2.pinned, worn: n3, ...n3 ? {} : { foot: g2, inline: l2 } });
  u2 && _2(u2, true), _2(n2, false);
}
var Ng = () => yg();
function Pg(e2, t2, n2, r2 = {}) {
  let i2 = Zm(n2.item, { compare: n2.compare, shop: r2.shop, gemHost: n2.gemHost });
  if (!i2) return null;
  let a2 = t2 instanceof K ? Sc(t2) : t2, o2 = n2.item.id, s2 = n2.short ?? (fa(o2) > 0 ? 0 : 1), c2 = n2.actions ?? (!r2.shop && fa(o2) > 0 ? au(o2) : void 0), l2 = !r2.shop && s2 > 0 && og(o2) ? [...c2 ?? [], { label: O(`ui.kit.quickBuy`), icon: `treasure-pavilion`, variant: `primary`, run: () => void ia(() => import("../shared/shopAsk.kd.js").then((t3) => t3.quickBuy(e2, a2, o2, s2)), []) }] : c2, u2 = null, d2 = 1, f2 = yg(), p2 = () => {
    let t3 = d2, n3 = e2.scale.width / t3, r3 = e2.scale.height / t3, o3 = u2?.mw ?? f2, s3 = u2?.mh ?? 0, c3 = a2.x / t3, l3 = a2.y / t3, p3 = (a2.x + a2.w) / t3, m2 = (a2.y + a2.h) / t3, h2 = 14 * Hs() / t3, g2 = Math.max(8, 8 * Hs() / t3), _2 = (e3) => Math.max(g2, Math.min(e3, r3 - g2 - s3));
    if (i2.worn) return { x: Math.max(g2, (n3 - o3) / 2), y: _2((r3 - s3) / 2) };
    let v2 = p3 + h2 + o3 <= n3 - g2, y2 = c3 - h2 - o3 >= g2;
    return v2 || y2 ? { x: v2 ? p3 + h2 : c3 - h2 - o3, y: _2(l3) } : { x: Math.max(g2, Math.min((c3 + p3) / 2 - o3 / 2, n3 - g2 - o3)), y: m2 + h2 + s3 <= r3 - g2 ? m2 + h2 : l3 - h2 - s3 >= g2 ? l3 - h2 - s3 : _2(l3) };
  };
  return xc(e2, { get x() {
    return (p2().x + (u2?.mw ?? f2) / 2) * d2;
  }, get y() {
    return (p2().y - 6) * d2;
  }, w: 0, h: 0 }, (e3, t3) => {
    u2 = e3, d2 = t3.k, jg(e3, t3, i2, { pinned: true, actions: l2 });
  }, f2, { over: t2 instanceof K ? t2.root : void 0 });
}
export { Jm as $, Wd as $n, cu as $r, mp as $t, kh as A, Vf as An, hu as Ar, Qp as At, Xh as B, mf as Bn, vu as Br, Sp as Bt, Dh as C, Jc as Ci, $f as Cn, Zu as Cr, sm as Ct, dh as D, Zf as Dn, Wu as Dr, am as Dt, eg as E, Mf as En, Yu as Er, Rm as Et, zh as F, af as Fn, mu as Fr, Tp as Ft, gh as G, Kd as Gn, Du as Gr, Hp as Gt, Wh as H, $d as Hn, Tu as Hr, vp as Ht, yh as I, Gd as In, _u as Ir, Ep as It, th as J, vd as Jn, yu as Jr, Wp as Jt, Qm as K, lf as Kn, Ou as Kr, Up as Kt, Uh as L, ff as Ln, du as Lr, bp as Lt, og as M, vf as Mn, Cu as Mr, up as Mt, hh as N, rf as Nn, gu as Nr, Dp as Nt, Fh as O, rp as On, qu as Or, rm as Ot, Bh as P, gf as Pn, bu as Pr, lp as Pt, rh as Q, Nd as Qn, su as Qr, Op as Qt, Ah as R, pf as Rn, Au as Rr, wp as Rt, vh as S, sl as Si, qf as Sn, Mu as Sr, ym as St, xh as T, Hf as Tn, Uu as Tr, Lm as Tt, Qh as U, Jd as Un, Eu as Ur, Kp as Ut, Oh as V, ef as Vn, xu as Vr, xp as Vt, Hh as W, Qd as Wn, wu as Wr, qp as Wt, ih as X, _d as Xn, ku as Xr, zp as Xt, nh as Y, gd as Yn, Su as Yr, Jp as Yt, ah as Z, Ad as Zn, ou as Zr, Gp as Zt, ig as _, vl as _i, bf as _n, Nu as _r, fm as _t, cg as a, tu as ai, dp as an, Hd as ar, Im as at, ng as b, _l as bi, Sf as bn, Fu as br, pm as bt, Lh as c, Wl as ci, Rf as cn, kd as cr, Nm as ct, oh as d, Al as di, xf as dn, dd as dr, wm as dt, lu as ei, hp as en, Pd as er, Gm as et, Th as f, Tl as fi, Jf as fn, cd as fr, Um as ft, rg as g, Ol as gi, ep as gn, Qu as gr, Dm as gt, Ch as h, Dl as hi, Ff as hn, ld as hr, Tm as ht, Pg as i, au as ii, Mp as in, Vd as ir, Em as it, sg as j, Bf as jn, pu as jr, em as jt, wh as k, Af as kn, Bu as kr, im as kt, Eh as l, zl as li, Nf as ln, Bd as lr, Om as lt, _h as m, kl as mi, Xf as mn, sd as mr, vm as mt, mg as n, ql as ni, gp as nn, jd as nr, om as nt, tg as o, Hl as oi, fp as on, zd as or, Fm as ot, $h as p, bl as pi, Gf as pn, ed as pr, cm as pt, eh as q, cf as qn, fu as qr, Yp as qt, Ng as r, ru as ri, Np as rn, Rd as rr, jm as rt, Ih as s, Ul as si, If as sn, Sd as sr, Hm as st, ug as t, uu as ti, jp as tn, Ed as tr, lm as tt, jh as u, jl as ui, Lf as un, ud as ur, Mm as ut, Vh as v, ml as vi, tp as vn, Ku as vr, Wm as vt, sh as w, Wf as wn, Xu as wr, dm as wt, Kh as x, Sl as xi, Tf as xn, Iu as xr, um as xt, Sh as y, xl as yi, np as yn, Lu as yr, Cm as yt, Ph as z, tf as zn, ju as zr, Cp as zt };
