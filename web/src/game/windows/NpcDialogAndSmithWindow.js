// Thiên Kiếp Lục — src/game/windows/NpcDialogAndSmithWindow.js
import { localGemEffectText } from "../data/itemsAndEquipmentCatalog.js";
import { r as e } from "../core/rolldownRuntime.js";
import { $ as t, U as n } from "../core/client.js";
import { u as r } from "../core/toastNoticeStore.js";
import { Tt as i, an as a, fn as o, on as s, wt as c } from "../data/nguyenThan.js";
import { $c as l, $p as u, As as d, Dg as f, El as p, Ma as m, Pc as h, Qs as g, X as _, Xs as v, Zl as y, _g as b, _l as x, _n as S, da as C, dg as w, fa as T, fm as E, lg as D, m as ee, pa as O, pg as te, sn as ne, t as re, to as ie, xg as ae } from "../data/maps.js";
import { Ho as oe, Io as se, Jo as ce, Ko as le, Uo as ue } from "../data/tongVan.js";
import { T as de, a as fe, o as pe, w as me } from "../data/contentRef.js";
import { $ as he, $c as ge, $s as _e, Bn as ve, Cl as ye, Fl as be, Gr as xe, Hr as Se, Jr as Ce, Kc as we, Mc as Te, Or as Ee, Tn as De, Xt as Oe, Yl as ke, _t as Ae, al as je, au as Me, bi as Ne, cn as Pe, eu as Fe, fl as Ie, gc as Le, gt as Re, hu as ze, in as Be, jt as Ve, nu as He, pl as Ue, rc as We, rr as Ge, sl as Ke, sn as qe, tc as Je, tt as Ye, ui as Xe, yn as Ze, yt as Qe, zn as $e } from "../data/tinhVuc.js";
import { Vn as et, Y as tt, Z as nt, m as rt, p as it } from "../data/companion.v2.js";
import { Cn as at, Dn as ot, O as st, On as ct, Wt as lt, _n as ut, an as dt, bn as ft, gn as pt, in as mt, p as ht, rn as gt, vn as _t, vt, wn as yt, xn as bt } from "../data/activityDrops.js";
import { H as xt } from "../data/traits.js";
import { in as St } from "../data/liveops.js";
import { B as Ct, I as wt, L as Tt, P as Et, R as Dt, V as Ot } from "../data/tuTam.js";
import { E as kt, T as At, _ as jt, c as Mt, d as Nt, g as Pt, h as Ft, m as It, s as Lt, t as Rt, w as zt, x as Bt, y as Vt } from "../data/hoangLang.js";
import { n as Ht } from "../shared/actRecord.js";
import { v as Ut } from "../network/track.js";
import { c as Wt, n as Gt, o as Kt, p as qt } from "../data/artIndex.js";
import { S as Jt, _ as k, a as Yt, d as A, f as Xt, l as Zt, n as Qt, r as $t, s as en, v as j, y as tn } from "../core/i18nTranslator.js";
import { c as nn, r as M, t as rn, u as an } from "../core/gameSessionStore.js";
import { a as on } from "../core/phaserSceneBridge.js";
import { d as sn, u as cn, v as ln } from "../core/responsiveUiScaler.js";
import { h as un, l as dn } from "../engine/tex.js";
import { y as fn } from "../hud/social.js";
import { c as pn, d as mn, f as N, l as hn } from "../core/windowManagerStore.js";
import { at as gn, ct as _n, lt as vn, rt as yn, x as bn } from "../hud/BossDamageRankingHud.js";
import { t as P } from "../data/vietnameseDisplayNames.js";
import { a as xn, n as Sn } from "../data/shared.js";
import { a as Cn } from "../core/indexClient.js";
import { $i as wn, Ai as Tn, Bi as En, Di as Dn, Ei as On, F as kn, Fi as An, Gi as jn, Hi as Mn, Ii as Nn, Ji as Pn, Jo as Fn, Ki as In, Li as Ln, Mi as Rn, Ni as zn, Oi as Bn, Pi as Vn, Qi as Hn, R as Un, Ri as Wn, Ti as Gn, Ui as Kn, Vi as qn, Wi as Jn, Xi as Yn, Xn, Yi as Zn, Yo as Qn, Zi as $n, Zn as er, ar as tr, bi as nr, da as rr, ea as ir, fo as ar, ft as or, j as sr, ji as cr, ki as lr, o as F, qi as ur, qo as dr, t as fr, ta as pr, ti as mr, wi as hr, yi as gr, yo as _r, zi as vr } from "../network/net.js";
import { n as yr } from "../engine/motion.js";
import { h as br } from "../hud/PartyAndTargetFramesHud.js";
import { C as xr, _ as Sr, d as Cr, l as wr, v as Tr, x as Er } from "../ui/copy.js";
import { I as Dr, L as Or, P as kr } from "../core/assets.js";
import { t as Ar } from "../engine/phaser.js";
import { $ as jr, F as Mr, L as Nr, Q as I, R as Pr, U as Fr, W as Ir, at as Lr, ct as Rr, dt as zr, ft as Br, i as L, n as R, ot as Vr, r as z, rt as B, tt as V, z as Hr } from "../ui/canvasFlexLayoutNode.js";
import { r as Ur } from "../ui/parts.js";
import { c as Wr, r as Gr } from "../engine/canvasFilter.js";
import { D as Kr, t as qr, v as Jr } from "../ui/layout.js";
import { E as Yr, F as Xr, I as Zr, M as H, N as Qr, P as $r, S as ei, _ as ti, c as ni, k as ri, y as ii } from "../ui/pop.js";
import { a as ai, c as oi, r as si, s as ci } from "../ui/scroll.js";
import { O as li, T as ui, _ as di, c as fi, d as pi, f as mi, g as hi, i as gi, n as _i, o as vi, p as yi, r as bi, t as U } from "../ui/canvasButtonsAndInputs.js";
import { t as xi } from "../ui/factionMark.js";
import { $ as Si, A as Ci, Bt as wi, D as Ti, Dt as Ei, F as Di, Gt as Oi, Ht as ki, I as Ai, K as ji, L as Mi, Q as Ni, R as Pi, Rt as Fi, U as Ii, Y as Li, at as Ri, d as zi, et as Bi, f as Vi, ft as Hi, h as Ui, it as Wi, k as Gi, kt as W, l as Ki, m as qi, p as Ji, pt as Yi, st as Xi, ut as Zi, yt as G, zt as K } from "../ui/window.js";
import { $r as Qi, A as $i, C as ea, Dt as ta, Gr as na, K as ra, Nr as ia, Qr as aa, X as oa, Xr as sa, Y as ca, Yr as la, Zr as ua, a as da, ci as fa, di as pa, dr as ma, f as ha, i as ga, k as _a, li as va, n as ya, ni as ba, s as xa, t as Sa, ui as Ca, v as wa, vr as Ta, wr as Ea } from "../data/itemsAndEquipmentCatalog.js";
import { v as Da } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as Oa } from "../ui/pct.js";
import { a as ka, t as Aa } from "../data/money.js";
import { a as ja, i as Ma, r as Na, t as Pa } from "../data/reward.js";
import { i as Fa } from "../ui/mauPick.js";
import { t as Ia } from "../ui/bar.js";
import { c as La, n as Ra } from "../engine/char.js";
import { D as za, O as Ba, k as Va, l as Ha, lt as Ua } from "../data/companion.js";
import { n as Wa } from "../core/nav.js";
import { a as Ga } from "../ui/claim.js";
import { c as Ka, l as qa, n as Ja } from "../core/combat.js";
import { x as Ya } from "../ui/social.js";
import { n as Xa } from "../core/map.js";
import { o as Za } from "../data/sectMartialSkillsCatalog.js";
import { n as Qa, t as $a } from "../core/figure.js";
import { a as eo, c as to, d as no, f as ro, i as io, l as ao, n as oo, o as so, r as co, s as lo, t as uo, u as fo } from "../core/tower.js";
import { o as po, s as mo } from "../shared/liveops.js";
import { t as ho } from "../data/shopAsk.js";
import { t as go } from "../ui/prettyText.js";
import { a as _o, i as vo, o as yo, r as bo, t as xo } from "../core/pickGlow.js";
import { m as So, o as Co, r as wo, s as To } from "../shared/exchange.js";
import { d as Eo } from "../shared/parts.v3.js";
import { a as Do, c as Oo, i as ko, l as Ao, n as jo, s as Mo, t as No, u as Po } from "../shared/npc.js";
import { n as Fo, t as Io } from "../core/sectTraits.js";
import { a as Lo, c as Ro, i as zo, n as Bo, t as Vo } from "../core/forge.js";
import { a as Ho, n as Uo, o as Wo, r as Go } from "../ui/bag.js";
import { t as Ko } from "../ui/chipPick.js";
import { a as qo, c as Jo, d as Yo, f as Xo, n as Zo, r as Qo, u as $o } from "../ui/asks.js";
import { d as es, u as ts } from "../ui/parts.v3.js";
import { t as ns } from "../shared/parts.v5.js";
import { a as rs, i as is } from "../core/pops.js";
import { A as as, B as os, C as ss, D as cs, E as ls, F as us, H as ds, I as fs, L as q, M as J, N as Y, O as ps, P as ms, R as hs, S as gs, T as _s, U as vs, V as ys, _ as bs, b as xs, c as Ss, d as Cs, f as ws, g as Ts, h as Es, j as Ds, k as Os, l as ks, m as As, p as js, r as Ms, s as Ns, u as Ps, v as Fs, w as Is, x as Ls, y as Rs, z as zs } from "../shared/panel.js";
import { t as Bs } from "../data/tuTam.v2.js";
import { c as Vs, f as Hs } from "../core/worldMap.js";
import { A as Us, C as Ws, D as Gs, E as Ks, M as qs, O as Js, S as Ys, _ as Xs, a as Zs, b as Qs, c as $s, d as ec, f as tc, g as nc, h as rc, i as X, j as ic, k as ac, l as oc, m as sc, n as cc, o as lc, p as uc, r as dc, s as fc, t as pc, u as mc, v as hc, w as gc, x as _c, y as vc } from "../shared/gate.js";
import { a as yc, c as bc, i as xc, l as Sc, n as Cc, o as wc, r as Tc, s as Ec, t as Dc, u as Oc } from "../core/war.js";
var kc = e(Ar(), 1);
function Ac() {
  let e2 = jn(), n2 = Jn();
  return t({ group: e2?.group ?? `up`, up: e2?.up ?? (M.rfPend ? `reforge` : `enhance`), gem: e2?.gem ?? `set`, pick: (e2?.up === `transfer` ? n2 : M.rfPend?.uid ?? n2) ?? null, only: `all`, slot: `weapon`, tier: null, batch: 1, stat: void 0, made: [], donor: null, transferStat: void 0, transferred: null, smithing: new br(), gemPick: null, fusePick: null, marked: [], htPick: null, protect: true, line: 0, hq: false, upgrading: new br(), picking: new br(), trying: null });
}
function jc(e2, t2, n2) {
  let r2 = M.smithSerial ?? 0, i2 = Un.result, a2 = () => Un.result !== i2 && Un.result?.at === r2 ? Un.result : null;
  e2.smithing.run(() => t2(r2), { until: () => !!a2(), then: (e3) => {
    let t3 = a2();
    e3 && t3?.ok && n2(t3.made ?? []);
  } });
}
var Mc = class {
  node;
  c;
  mode;
  o;
  scene = null;
  sceneTight = false;
  rest;
  sig = ``;
  busy;
  picking;
  waitRf = null;
  flash = null;
  taking = null;
  foot = { btn: null, alt: null, keep: null, take: null, check: null, price: null };
  gon;
  checkBox;
  constructor(e2, t2, n2 = {}) {
    this.c = e2, this.mode = t2, this.o = n2, this.busy = e2.st.upgrading, this.picking = e2.st.picking, this.node = new z(e2.r, { dir: `col`, align: `stretch`, gap: 4 }), this.rest = this.node.add(new z(e2.r, { dir: `col`, align: `stretch`, gap: 4 })), this.gon = cs(), this.checkBox = this.node.add(new z(e2.r, { dir: `row`, align: `center`, pad: [J(e2.r, 26), 0, 0, J(e2.r, 3)] })), this.checkBox.shown = false;
  }
  focus() {
    return this.scene?.shown ? this.scene.on.kids[0] : void 0;
  }
  sync(e2) {
    let t2 = this.c, n2 = t2.st, r2 = this.mode, i2 = ur(r2, e2, n2.protect && nn(`hoPhuThach`) > 0, n2.hq), a2 = Hn(i2), o2 = this.busy.on, s2 = this.picking.on, c2 = M.linhThach ?? 0;
    if (n2.trying) {
      let t3 = Pn(n2.trying), i3 = n2.trying.uid === e2.uid && n2.trying.mode === r2;
      t3 !== null && (n2.trying = null, t3 && i3 && (this.scene?.play({ ok: t3.ok, sub: t3.sub, n: 0, ...t3.wave ? { wave: t3.wave } : {} }), Ut.sfx(t3.ok ? `forge-ok` : `forge-fail`)));
    }
    o2 || (n2.trying = null, this.waitRf = null);
    let l2 = Ln(e2), u2 = Nn(e2), d2 = l2 ? l2.line : Math.max(Ge(e2), Math.min(n2.line, Math.max(0, (e2.aff?.length ?? 1) - 1))), f2 = this.waitRf;
    f2 && e2.uid === f2.uid && l2 && (this.waitRf = null, this.flash = f2.line, Ut.sfx(`forge-ok`)), this.taking !== null && !s2 && (l2 || (this.scene?.play({ ok: true, sub: this.taking, n: 0 }), Ut.sfx(`forge-ok`)), this.taking = null);
    let p2 = !!i2 && i2.mats.every(([, e3, t3]) => e3 >= t3) && i2.lt <= c2 && (e2.aff?.length ?? 0) <= 3, m2 = !t2.narrow() && (r2 === `enhance` && Tn(e2, [...ir(), ...hr()]).length > 0 || r2 === `reforge` && !l2 && !j.short && !p2 || r2 === `ascend` && !j.short || !!i2 && !j.short && i2.mats.filter(([, e3, t3]) => e3 < t3).length >= 2), h2 = JSON.stringify([i2, e2, l2, u2?.uid, d2, c2 >= (i2?.lt ?? 0), this.flash, t2.narrow(), m2]);
    h2 !== this.sig && (this.sig = h2, this.build(e2, i2, l2, u2, d2, m2)), this.scene && (this.scene.hot = this.busy.at(this.actionKey(e2.uid))), this.o.have?.set(i2 ? [...i2.mats.map(([e3, , t3]) => [e3, t3]), ...r2 === `enhance` && (e2.plus ?? 0) >= 7 && !i2.mats.some(([e3]) => e3 === `hoPhuThach`) ? [[`hoPhuThach`, 0]] : []] : r2 === `enhance` ? [[`cuongHoaThach`, 0]] : [], i2?.lt ?? 0), this.o.have && ds() && i2 && (i2.mats.some(([, e3, t3]) => e3 < t3) || i2.lt > c2) && (this.o.have.shown = false), this.syncFoot(e2, i2, a2, l2, u2, d2);
  }
  build(e2, t2, n2, r2, i2, a2 = false) {
    let o2 = this.c, s2 = o2.r, c2 = this.mode, u2 = o2.rightW(), d2 = g[e2.id], f2 = l(e2.q ?? 0);
    if (this.rest.clear(), !t2) {
      if (this.gon && c2 === `enhance`) {
        (!this.scene || this.sceneTight) && (this.scene && this.node.remove(this.scene), this.scene = this.node.add(new Bo(s2, { pad: q([12, 0, 2, 20], [2, 4.5, 2, 4.5]).map((e3) => J(s2, e3)), gap: J(s2, q(24, 12)), minH: 0 }, { narrow: o2.narrow(), short: j.short, width: o2.rightW, compact: true, anvilW: J(s2, q(140, 100)) })), this.node.kids.splice(this.node.kids.indexOf(this.scene), 1), this.node.kids.unshift(this.scene), this.sceneTight = false);
        let t3 = this.scene;
        t3.shown = true, t3.on.clear(), t3.out.clear();
        let n3 = t3.on.add(new Sa(s2, {}, { size: J(s2, q(108, 84)), k: 1 }));
        n3.item = e2, n3.corner = ``, t3.label(`+${e2.plus ?? 0}`, I.gold700, Y(s2, q(34, 28))), t3.out.add(new R(s2, {}, { px: Y(s2, q(24, 14)), weight: 900, color: V.title, wrap: Math.max(80, u2 - J(s2, q(200, 110))) }, In(c2, e2)));
        return;
      }
      this.scene && (this.scene.shown = false), this.rest.add(fs(s2, u2, In(c2, e2), V.body, { px: s2.fs(`sm`) }));
      return;
    }
    this.scene && this.sceneTight !== a2 && (this.node.remove(this.scene), this.scene = null), this.sceneTight = a2;
    let p2 = this.gon, m2 = p2 ? J(s2, q(92, 70)) : 0, _2 = p2 ? { pad: q([12, 0, 2, 20], [2, 4.5, 2, 4.5]).map((e3) => J(s2, e3)), gap: J(s2, q(10, 6)), minH: 0 } : {};
    this.scene || (this.scene = this.node.add(new Bo(s2, _2, { narrow: o2.narrow(), short: j.short, width: o2.rightW, compact: true, tight: a2, ...p2 ? { anvilW: m2 + J(s2, q(33, 16)) } : {} })), this.node.kids.splice(this.node.kids.indexOf(this.scene), 1), this.node.kids.unshift(this.scene));
    let v2 = this.scene;
    v2.shown = true, v2.on.clear();
    let y2 = p2 ? m2 : j.short && a2 ? 44 : j.short || a2 ? 56 : o2.narrow() ? 84 : 108, x2 = v2.on.add(new Sa(s2, {}, { size: y2, ondropitem: this.o.ondrop, ...p2 ? { k: 1 } : {} }));
    if (x2.item = e2, p2 && c2 !== `socket` && c2 !== `reforge` && (x2.corner = ``), c2 === `reforge`) v2.label(void 0), this.rfOut(e2, d2.tier ?? 1, n2, i2);
    else if (c2 === `socket`) {
      v2.label(void 0);
      let n3 = p2 ? J(s2, q(69, 42)) : o2.narrow() || j.short ? 48 : 76, r3 = e2.sock ?? [], i3 = (t2.b.split(`/`)[1] ?? ``).trim(), a3 = Math.max(0, Number(i3) - r3.length - 1), c3 = new z(s2, { dir: `col`, align: `center`, gap: 6 }), l2 = c3.add(new z(s2, { dir: `row`, align: `center`, gap: p2 ? J(s2, q(19, 7)) : o2.narrow() ? 4 : 8 }));
      for (let e3 of r3) l2.add(os(s2, n3, e3, false));
      let u3 = l2.add(os(s2, n3, ``, true));
      u3.add(new R(s2, { abs: { x: 0, y: n3 * (p2 && ds() ? 0.1 : 0.2) }, w: n3 }, { px: Math.round(n3 * (p2 && ds() ? 0.36 : 0.42)), weight: 900, color: I.gold700, align: `center` }, `+`));
      let d3 = o2.narrow() || j.short;
      u3.add(new z(s2, { abs: { x: -20, y: n3 - (p2 && ds() ? J(s2, 7) : d3 ? 12 : 16) }, w: n3 + 40, dir: `row`, justify: `center` })).add(new L(s2, { pad: d3 ? [0, 5] : [1, 9] }, `smith-hole-tag`, { r: B.md, fill: I.navy800, drop: [[1, 0, zr(0.2)]] })).add(new R(s2, {}, { px: p2 ? Y(s2, q(15, 9.5)) : d3 ? s2.fs(`xs`) : Ri(s2, 15), weight: 800, color: `#ffffff` }, k(`ui.smith.holeN`, { n: r3.length + 1 })));
      for (let e3 = 0; e3 < a3; e3++) l2.add(os(s2, n3, ``, false));
      c3.add(new z(s2, { h: p2 ? J(s2, q(10, 4)) : o2.narrow() ? 4 : 8 })), c3.add(new R(s2, {}, { px: p2 ? Y(s2, q(18, 11.5)) : s2.fs(o2.narrow() || j.short ? `sm` : `lg`), weight: 700, color: V.sub }, k(`ui.smith.socketsN`, { n: r3.length, max: i3 }))), v2.showTo(c3, { rate: t2.rate, bare: !ds(), ...p2 && { fit: { gap: J(s2, q(28, 6)), arrow: { w: J(s2, 30), h: J(s2, 22), dy: 0 }, rate: [Y(s2, q(40, 31)), Y(s2, q(15, 11.5))], stGap: 0, rateDy: J(s2, q(-10, -6)) } } });
    } else {
      let n3 = c2 === `enhance`, r3 = p2 ? Y(s2, q(30, 24.9)) : void 0;
      v2.label(n3 ? `+${e2.plus ?? 0}` : t2.a, n3 ? void 0 : f2.color, r3);
      let i3 = new Sa(s2, {}, { size: y2, compare: false, ...p2 ? { k: 1 } : {} });
      i3.item = t2.to;
      let a3 = c2 === `refine`;
      p2 && (n3 || a3) && (i3.corner = ``), v2.showTo(i3, { toLabel: n3 ? `+${t2.to.plus ?? 0}` : t2.b, toColor: n3 || p2 && a3 ? V.up : t2.cb, rate: t2.rate, toPx: r3, ...p2 && { fit: { gap: J(s2, q(20, 10)), arrow: { w: J(s2, q(44, 30)), h: J(s2, q(32, 22)), dy: J(s2, q(-15, -10)) }, rate: [Y(s2, q(40, 31)), Y(s2, q(15, 11.5))], under: this.riskLine(e2, t2), stGap: J(s2, q(4, 2)), rateDy: J(s2, q(-10, -6)) } } });
    }
    let S2 = this.rest;
    if (c2 === `enhance` || c2 === `refine` || c2 === `ascend`) {
      let n3 = p2 ? S2.add(new z(s2, { dir: `col`, align: `stretch`, gap: J(s2, 4), pad: [J(s2, q(19, 9)), 0, 0, 0] })) : S2.add(new Ha(s2)), r3 = zn(e2, t2.to).map((e3) => [e3.k, Tr(e3.k, e3.a), Tr(e3.k, e3.b)]), i3 = r3.filter(([, e3, t3]) => e3 !== t3);
      for (let [e3, t3, a3] of i3.length ? i3 : r3) n3.add((p2 ? _s : ys)(s2, ta[e3] ?? `sparkles`, Sr(e3), t3, a3 === t3 ? void 0 : a3));
    }
    let C2 = (e3, t3, n3) => {
      let r3 = S2.add(new z(s2, { dir: `row`, align: `center`, gap: J(s2, q(8, 5)), pad: [J(s2, q(6, 3)), 0, 0, 0] }));
      r3.add(e3), r3.add(new H(s2, { shrink: 1 }, { px: Y(s2, q(16, 11)), weight: 700, color: n3 }, 1.3, 3, t3)).setWrap(u2 - J(s2, q(32, 20)));
    };
    if (c2 === `ascend` && (p2 ? C2(new Ur(s2, J(s2, q(22, 14)), `sparkles`), k(`ui.smith.ascendLine`, { from: t2.a, to: t2.b }), V.body) : S2.add(fs(s2, u2, k(`ui.smith.ascendLine`, { from: t2.a, to: t2.b })))), c2 === `ascend` && (e2.q ?? 0) >= 3 && (p2 ? C2(Yi(s2, J(s2, q(20, 13))), k(`ui.smith.ascendKeepNote`), V.warn) : S2.add(fs(s2, u2, k(`ui.smith.ascendKeepNote`), V.warn))), c2 === `reforge`) {
      if (r2) {
        let e3 = S2.add(new z(s2, { dir: `row`, align: `center`, gap: 8 }));
        e3.add(new R(s2, { grow: 1, shrink: 1 }, { px: s2.fs(`xs`), weight: 500, color: V.warn }, k(`ui.smith.rfElsewhere`, { item: P.item(r2.id) }))), e3.add(new U(s2, {}, { size: j.row, variant: `line`, icon: `cycle`, text: k(`ui.smith.rfGoto`) }, () => this.o.onpick?.(r2.uid)));
      }
      let t3 = !n2 && !Ee(e2) ? () => new ji(s2, {}, [[`basic`, k(`ui.smith.rfBasic`), `floating-crystal`], [`hq`, k(`ui.smith.rfHq`), `can-khon-tinh`]], this.c.st.hq ? `hq` : `basic`, (e3) => {
        this.c.st.hq = e3 === `hq`;
      }, { size: `sm`, ...this.gon && { fit: { px: Y(s2, q(17, 11)), h: J(s2, q(29, 21)), pad: J(s2, q(16, 7)), gap: J(s2, q(9, 4)), icon: J(s2, q(20, 14)) } } }) : null, a3 = !this.gon && !o2.narrow() && !j.short;
      t3 && !a3 && S2.add(new z(s2, { dir: `row`, ...this.gon && { pad: [J(s2, q(6, 3)), 0, J(s2, q(4, 2)), 0] } })).add(t3());
      let c3 = S2.add(new z(s2, { dir: `col`, align: `stretch`, gap: this.gon ? J(s2, q(3, 3.5)) : 6 }));
      if (this.gon) n2 && Ni(c3, k(`ui.smith.rfPick`), void 0, { px: Y(s2, q(17, 12)), pip: J(s2, q(13, 9)) });
      else {
        let e3 = Ni(c3, k(`ui.smith.rfPick`));
        t3 && a3 && e3.add(t3());
      }
      let l2 = Ge(e2), u3 = o2.narrow() || j.short, f3 = this.gon && ds(), p3 = this.gon && !u3, m3 = f3 ? Y(s2, 12.5) : u3 ? s2.fs(`sm`) : p3 ? Y(s2, 18) : Ri(s2, 18), g2 = h(e2.id);
      (e2.aff ?? []).forEach((t4, r3) => {
        let [a4, h2] = t4, _3 = Math.round(_e(a4, h2, d2.tier ?? 1, d2.slot) * 100), v3 = r3 < l2, y3 = r3 === i2 || this.flash === r3, x3 = !n2 && !this.busy.on && !v3, [S3, C3] = this.gon && !y3 ? [`smith-rf-row`, Fc] : Fa(y3), w3 = c3.add(new L(s2, { dir: `row`, align: `center`, gap: u3 ? 8 : 12, minH: f3 ? J(s2, 21) : u3 ? j.short ? 32 : 34 : p3 ? J(s2, 37) : 36, pad: [0, f3 ? J(s2, 8) : u3 ? 10 : 14] }, S3, C3)), T2 = f3 ? J(s2, 16) : u3 ? 20 : p3 ? J(s2, 26) : 24;
        w3.add((o2.narrow() || this.gon) && n2 && !y3 && !v3 ? new Ur(s2, T2, `padlock`) : Xi(s2, y3, T2)), w3.add(new R(s2, { grow: 1, shrink: 1 }, { px: m3, weight: 700, color: V.title }, wr(a4, g2 ? Le(e2, t4) : b(d2.slot, h2), g2))), w3.add(new L(s2, { dir: `row`, align: `center`, h: f3 ? J(s2, 17) : u3 ? 22 : p3 ? J(s2, 27) : 26, pad: [0, f3 ? J(s2, 7) : p3 ? J(s2, 13) : 10] }, f3 ? `smith-rf-q0` : `smith-rf-q`, f3 ? { r: B.pill } : { r: B.pill, fill: `#dcebfb` })).add(new R(s2, {}, { px: m3, weight: 800, color: !v3 && _3 >= 95 ? V.warn : I.navy800 }, v3 ? k(`ui.smith.rfFixed`) : `${_3}%`)), x3 && w3.onTap(() => {
          this.c.st.line = r3;
        }), (v3 || n2 && n2.line !== r3) && w3.c.setAlpha(0.55);
      });
    }
    let w2 = t2.mats.some(([, e3, t3]) => e3 < t3) || t2.lt > (M.linhThach ?? 0);
    if (p2 && w2 && ds() && !(c2 === `reforge` && n2)) {
      let n3 = S2.add(new z(s2, { dir: `col`, align: `stretch`, gap: J(s2, 4), pad: [J(s2, 4), 0, 0, 0] })), r3 = c2 === `enhance` && (e2.plus ?? 0) >= 7 && !t2.mats.some(([e3]) => e3 === `hoPhuThach`) && nn(`hoPhuThach`) < 1;
      for (let [e3, i3, a3] of r3 ? [...t2.mats, [`hoPhuThach`, 0, 1]] : t2.mats) {
        if (i3 >= a3) continue;
        let t3 = n3.add(new z(s2, { dir: `row`, align: `center`, gap: J(s2, 7), minH: J(s2, 30) }));
        t3.add(new K(s2, g[e3]?.icon ?? `gems`, J(s2, 22))), t3.add(new R(s2, { grow: 1, shrink: 1 }, { px: Y(s2, 12.5), weight: 700, color: V.title }, P.item(e3)));
        let r4 = t3.add(new z(s2, { dir: `row`, align: `center`, shrink: 0 }));
        r4.add(new R(s2, {}, { px: Y(s2, 13), weight: 800, color: V.down }, ka(i3))), r4.add(new R(s2, {}, { px: Y(s2, 13), weight: 800, color: V.sub }, ` / ${ka(a3)}`));
        let o3 = Pi(s2, { ...ca(e3), short: a3 - i3 }).find((e4) => e4.run);
        if (o3) {
          let e4 = t3.add(new U(s2, { shrink: 0 }, { variant: `line`, icon: o3.icon, text: o3.title.split(` · `)[0], tip: o3.title, px: Y(s2, 12.5), iconSize: J(s2, 18), dims: { h: J(s2, 30) } }, () => o3.run(e4)));
        }
      }
    }
    (!p2 || w2 && !this.o.have && !ds()) && (c2 !== `reforge` || !n2 || o2.narrow()) && S2.add(ms(s2, u2, t2.mats, t2.lt, { feeLabel: ss(), cap: 1, total: 2, flat: t2.mats.filter(([, e3, t3]) => e3 < t3).length >= 2, first: (e3) => e3 === `thanHoaTinh` ? [{ label: k(`ui.smith.toShop`), icon: `treasure-pavilion`, run: () => tr($e, () => {
      Fn(`gear`);
    }) }] : [] }));
  }
  rfOut(e2, t2, n2, r2) {
    let i2 = this.c.r, a2 = this.scene, o2 = e2.aff?.[r2], s2 = this.c.narrow() || j.short;
    if (a2.out.clear(), !o2) return;
    let c2 = this.gon, l2 = c2 ? Y(i2, q(17, 14)) : i2.fs(s2 ? `md` : `lg`), u2 = c2 ? Y(i2, q(13, 10)) : i2.fs(s2 ? `xs` : `md`), d2 = h(e2.id), f2 = (t3, r3, a3, o3 = ``) => {
      let [f3, p3] = a3, m3 = d2 ? Le(e2, a3) : b(g[e2.id]?.slot, p3), h2 = c2 && !n2, _3 = new L(i2, { dir: `col`, align: `stretch`, justify: `center`, gap: 2, ...h2 ? { minW: J(i2, q(238, 156)), minH: J(i2, q(67, 46)) } : { grow: 1, basis0: true }, pad: c2 ? [J(i2, q(9, 5)), J(i2, q(14, 8))] : s2 ? [5, 8] : [8, 14], shrink: 1 }, `smith-rf-${t3}`, t3 === `new` ? Pc : Nc), v3 = t3 === `new` ? V.up : V.title, y2 = (e3, t4) => new G(i2, {}, { ...e3, align: `center` }, t4, 1.15);
      return _3.add(y2({ px: h2 ? Y(i2, q(15, 11.5)) : u2, weight: 700, color: t3 === `new` ? I.jade700 : V.sub }, r3)), !s2 || h2 ? (_3.add(y2({ px: h2 ? Y(i2, q(19, 14)) : l2, weight: 800, color: v3 }, `${o3}${wr(f3, m3, d2)}`)), _3) : (_3.add(y2({ px: c2 ? Y(i2, 11) : i2.fs(`sm`), weight: 700, color: v3 }, `${o3}${Sr(f3)}`)), _3.add(new R(i2, {}, { px: c2 ? Y(i2, 17) : i2.fs(`xl`), weight: 900, color: v3 }, Tr(f3, m3, d2))), _3);
    }, p2 = c2 && !n2, m2 = a2.out.add(new z(i2, { dir: `col`, align: p2 || n2 ? `stretch` : `center`, gap: s2 ? 6 : c2 ? J(i2, q(8, 5)) : 12, ...p2 && { pad: [0, 0, 0, J(i2, q(35, 14))] } })), _2 = m2.add(new z(i2, { dir: `row`, align: `center`, gap: p2 ? J(i2, q(25, 17)) : s2 ? 6 : c2 ? J(i2, q(10, 6)) : 12 }));
    if (_2.add(new Vo(i2, p2 ? { w: J(i2, q(58, 26)), h: J(i2, q(42, 16.5)) } : c2 ? { w: J(i2, q(40, 22)), h: J(i2, q(30, 16)) } : s2 ? { w: 40, h: 30 } : { w: 60, h: 44 }, `right`, `fat`)), _2.add(f2(`old`, k(n2 ? `ui.smith.rfOld` : `ui.smith.rfPick`), o2)), !n2) {
      c2 || _2.add(new R(i2, {}, { px: i2.fs(s2 ? `xl` : `x2`), weight: 900, color: I.gold700 }, `?`));
      return;
    }
    _2.add(f2(`new`, k(`ui.smith.rfNew`), n2.aff, `▲ `));
    let v2 = An(e2);
    v2 && m2.add(new z(i2, { dir: `row`, justify: `center` })).add(new R(i2, {}, { px: c2 ? Y(i2, q(20, 14)) : i2.fs(j.short ? `lg` : `x2`), weight: 800, color: v2 > 0 ? V.up : V.down }, k(`ui.smith.rfPower`, { d: `${v2 > 0 ? `▲` : `▼`}${A(Math.abs(v2))}` })));
  }
  risk(e2, t2) {
    let n2 = e2.plus ?? 0, r2 = this.mode, i2 = this.c.st.protect && nn(`hoPhuThach`) > 0;
    return !t2 || t2.rate >= 1 ? [``, V.body, ``] : r2 === `enhance` && n2 >= 7 ? i2 ? [k(`ui.smith.riskProtected`, { n: n2 }), V.up, `safe`] : [k(`ui.smith.riskDrop`, { n: n2, to: n2 - 1 }), V.warn, `drop`] : r2 === `enhance` ? [k(`ui.smith.riskEnhanceKeep`, { n: n2 }), V.body, ``] : r2 === `refine` ? [k(`ui.smith.riskRefine`, { n: e2.star ?? 0 }), V.body, ``] : [``, V.body, ``];
  }
  riskLine(e2, t2) {
    let [n2, r2, i2] = this.risk(e2, t2), a2 = this.c.r;
    if (!n2) return;
    let o2 = new z(a2, { dir: `row`, align: `center`, gap: J(a2, 6), shrink: 1, pad: [J(a2, q(14, 9)), 0, 0, 0] });
    return i2 === `drop` ? o2.add(Yi(a2, J(a2, q(20, 14)))) : i2 === `safe` && o2.add(new Ur(a2, J(a2, q(20, 14.4)), `shield`)), o2.add(new H(a2, { shrink: 1 }, { px: Y(a2, q(16, 11.2)), weight: ds() ? 700 : 600, color: i2 === `safe` && !ds() ? V.body : r2 }, 1.3, 3, n2)).setWrap(J(a2, q(170, 116))), o2;
  }
  syncFoot(e2, t2, n2, r2, i2, a2) {
    let o2 = this.c, s2 = o2.r, c2 = this.mode, l2 = e2.plus ?? 0, u2 = this.o.next?.(), d2 = _r(`enhance`), f2 = nn(`hoPhuThach`), p2 = !!t2 && c2 === `enhance` && l2 >= 7, m2 = !!t2 && !n2 && (c2 === `enhance` && l2 < 6 || c2 === `refine` && Math.min(20, Math.floor((e2.star ?? 0) / 5) * 5 + 5) - (e2.star ?? 0) >= 2), h2 = t2 ? c2 === `reforge` ? r2 ? `pick` : i2 ? `discard` : `rf` : `go` : u2 ? `next:${u2.label}` : ``, g2 = this.foot, _2 = o2.st.hq && !Ee(e2) ? `ui.smith.rfHqGo` : `ui.smith.reforge`, v2 = { refine: 46, reforge: 51, socket: 48 }[c2] ?? 44, y2 = () => ls(s2, v2), b2 = this.gon, x2 = (e3, t3) => {
      let n3 = new xs(s2, J(s2, q(377, 176.5)), J(s2, q(78, 54.5)), { px: Y(s2, q(23, 15.6)), npx: Y(s2, q(18.5, 13.7)), ic: J(s2, q(30, 16.6)), gap: J(s2, q(12, 5)) }, t3);
      return g2.price = n3, g2.btn = n3.btn, n3.set(e3, [], false), n3;
    };
    o2.foot.use(`${c2}|${e2.uid}|${h2}|${p2}|${m2}|${p2 ? f2 : ``}|${_2}`, (t3) => {
      if (g2.btn = g2.alt = g2.keep = g2.take = null, g2.price = null, h2.startsWith(`next:`)) {
        let e3 = u2;
        g2.btn = t3.add(new U(s2, {}, { size: `lg`, variant: `gold`, ...b2 ? { px: Y(s2, q(21, 15.6)), iconSize: J(s2, q(30, 18)), dims: { minW: J(s2, q(295, 176.5)), h: J(s2, q(56, 40)) } } : y2(), icon: e3.icon, text: e3.label }, () => this.o.next?.()?.go())), b2 && (g2.btn.lay.h = J(s2, q(56, 40)));
        return;
      }
      if (h2 === `pick`) {
        let n4 = (e3) => b2 ? { px: Y(s2, q(21, 14)), iconSize: J(s2, q(28, 20)), dims: { minW: J(s2, q(e3, 0)), h: J(s2, q(51, 37)) } } : y2();
        g2.keep = t3.add(new U(s2, o2.narrow() ? { grow: 1 } : {}, { size: j.ctl, variant: `line`, text: k(`ui.smith.rfKeep`), ...n4(230) }, () => this.pickRf(e2, false))), g2.take = t3.add(new U(s2, o2.narrow() ? { grow: 1 } : {}, { size: `lg`, variant: `gold`, icon: `cycle`, text: k(`ui.smith.rfTake`), ...n4(270) }, () => this.pickRf(e2, true))), b2 && (g2.keep.lay.h = g2.take.lay.h = J(s2, q(51, 37)));
        return;
      }
      if (h2 === `discard`) {
        g2.btn = t3.add(new gi(s2, {}, { size: `lg`, variant: `gold`, ...y2(), icon: `cycle`, text: k(_2), confirm: k(`ui.smith.rfDiscard`) }, () => this.askBind(g2.btn, k(_2), () => this.reforge(a2))));
        return;
      }
      if (h2 === `rf` && b2) {
        t3.add(x2(k(_2), () => this.askBind(g2.btn, k(_2), () => this.reforge(this.lineNow()))));
        return;
      }
      if (h2 === `rf`) {
        g2.btn = t3.add(new U(s2, {}, { size: `lg`, variant: `gold`, ...y2(), icon: `cycle`, text: k(_2) }, () => this.askBind(g2.btn, k(_2), () => this.reforge(this.lineNow()))));
        return;
      }
      if (h2 !== `go`) return;
      m2 && (g2.alt = t3.add(new U(s2, {}, { size: j.ctl, variant: `line`, icon: `upgrade`, text: c2 === `refine` ? `Tinh luyện tới ★${Math.min(20, Math.floor((e2.star ?? 0) / 5) * 5 + 5)}` : k(`ui.smith.enhanceTo`, { n: 7 }), ...b2 && { px: Y(s2, q(17, 13)), iconSize: J(s2, q(22, 16)), dims: { h: J(s2, q(78, 54.5)), pad: [0, J(s2, q(12, 8))] } } }, () => this.askBind(g2.alt, c2 === `refine` ? `Tinh luyện tới ★${Math.min(20, Math.floor((e2.star ?? 0) / 5) * 5 + 5)}` : k(`ui.smith.enhanceTo`, { n: 7 }), () => this.attempt({ to: c2 === `refine` ? Math.min(20, Math.floor((e2.star ?? 0) / 5) * 5 + 5) : 7 }))))), m2 && b2 && (g2.alt.lay.h = J(s2, q(78, 54.5)));
      let [n3, r3] = gr[c2];
      b2 ? t3.add(x2(k(r3), () => this.askBind(g2.btn, k(r3), () => this.main()))) : g2.btn = t3.add(new U(s2, {}, { size: `lg`, variant: `gold`, ...y2(), icon: n3, text: k(r3) }, () => this.askBind(g2.btn, k(r3), () => this.main())));
    }, (e3) => {
      let t3 = b2 && !o2.narrow(), n3 = t3 ? this.checkBox : e3;
      t3 && (this.checkBox.clear(), this.checkBox.shown = p2), g2.check = p2 ? n3.add(new pa(s2, {}, { text: k(`ui.smith.protectFoot`, { n: f2 }), checked: o2.st.protect && f2 > 0, ...b2 && { px: Y(s2, q(16, 11.2)) }, reason: k(f2 ? `ui.smith.waitOther` : `ui.smith.protectNone`) }, (e4) => {
        o2.st.protect = e4;
      })) : null, p2 && !f2 && !b2 && n3.add(Ti(s2, { ...ca(`hoPhuThach`), short: 1 }, 1, { shrink: 0 }));
    });
    let S2 = this.busy.on || this.picking.on, C2 = S2 ? k(`ui.smith.waitOther`) : ``;
    if (g2.check && (g2.check.disabled = S2 || !f2, g2.check.checked = o2.st.protect && f2 > 0), g2.keep?.set({ busy: this.picking.at(`${e2.uid}:false`), disabled: S2, reason: C2 }), g2.take?.set({ busy: this.picking.at(`${e2.uid}:true`), disabled: S2, reason: C2 }), g2.alt?.set({ disabled: S2, reason: C2 }), h2 === `discard`) g2.btn?.set({ disabled: !!n2 || S2, busy: this.busy.at(this.actionKey(e2.uid)), reason: C2 || n2 || k(`ui.smith.rfDiscardTip`) });
    else if (g2.price && (h2 === `rf` || h2 === `go`)) {
      let r3 = this.busy.at(this.actionKey(e2.uid));
      g2.btn?.set({ disabled: h2 === `go` && !!d2 || !!n2 || S2, busy: r3, reason: C2 || (h2 === `go` ? d2 : ``) || n2 }), g2.price.set(t2 && us(t2.mats, t2.lt) || k(h2 === `rf` ? _2 : gr[c2][1]), t2 ? zs(t2.mats, t2.lt) : [], r3);
    } else h2 === `rf` ? g2.btn?.set({ disabled: !!n2 || S2, busy: this.busy.at(this.actionKey(e2.uid)), reason: C2 || n2, text: t2 && us(t2.mats, t2.lt) || k(_2) }) : h2 === `go` && g2.btn?.set({ disabled: !!d2 || !!n2 || S2, busy: this.busy.at(this.actionKey(e2.uid)), reason: C2 || d2 || n2, text: t2 && us(t2.mats, t2.lt) || k(gr[c2][1]) });
    let [w2, T2] = b2 ? [``, V.body] : this.risk(e2, t2);
    o2.foot.risk(w2, T2), this.cur = { item: e2, plan: t2, why: n2 };
  }
  cur = null;
  actionKey(e2) {
    return `${this.mode}:${e2}`;
  }
  lineNow() {
    let e2 = this.cur?.item, t2 = e2 ? Ln(e2) : null;
    return t2 ? t2.line : Math.max(e2 ? Ge(e2) : 0, Math.min(this.c.st.line, Math.max(0, (e2?.aff?.length ?? 1) - 1)));
  }
  askBind(e2, t2, n2) {
    let r2 = this.cur?.item;
    if (!r2 || r2.bound) {
      n2();
      return;
    }
    let i2 = this.cur?.plan;
    Di(e2.scene, ai(e2), { title: Bn(r2), inst: r2, confirmLabel: t2, width: 340, ...this.gon && i2 && { r2: { parts: () => zs(i2.mats, i2.lt) } }, body: (e3, t3, n3, r3) => {
      e3.add(Gi(t3, r3, k(`ui.smith.bindAsk`), V.title, { weight: 700 }));
    }, onconfirm: () => {
      ni(), n2();
    } });
  }
  main() {
    let e2 = this.cur;
    if (!e2?.plan || e2.why || this.picking.on) return;
    let t2 = e2.item.plus ?? 0, n2 = nn(`hoPhuThach`);
    this.attempt(this.mode === `enhance` ? { protect: t2 >= 7 && this.c.st.protect && n2 > 0 } : {});
  }
  attempt(e2) {
    let t2 = this.mode, n2 = this.cur?.item;
    if (t2 === `reforge` || !n2 || this.picking.on) return;
    let r2 = $n(t2, n2);
    this.busy.run(() => {
      this.c.st.trying = r2, F(nr[t2], { npc: this.c.npc, uid: n2.uid, ...e2 });
    }, { key: this.actionKey(n2.uid), until: () => Pn(r2) !== null });
  }
  reforge(e2) {
    let t2 = this.cur?.item;
    if (!t2?.aff?.[e2] || this.picking.on) return;
    let n2 = t2.uid, r2 = this.c.st.hq && !Ee(t2);
    this.busy.run(() => {
      this.waitRf = { uid: n2, line: e2 }, this.flash = null, F(`reforge`, { npc: this.c.npc, uid: n2, line: e2, ...r2 ? { hq: true } : {} });
    }, { key: this.actionKey(n2), until: () => M.rfPend?.uid === n2 });
  }
  pickRf(e2, t2) {
    let n2 = Ln(e2);
    if (!n2 || this.busy.on) return;
    let r2 = n2.uid;
    this.taking = t2 ? wr(n2.aff[0], b(g[e2.id]?.slot, n2.aff[1])) : null, this.flash = t2 ? n2.line : null, this.picking.run(() => F(`reforgePick`, { uid: r2, at: n2.at, take: t2 }), { key: `${r2}:${t2}`, until: () => M.rfPend?.uid !== r2 });
  }
}, Nc = { r: B.lg, fill: [[0, `#ffffff`], [1, `#f1f5fb`]], drop: [[2, 5, zr(0.16)]] }, Pc = { r: B.lg, fill: [[0, `#f6fff1`], [1, `#d8f4c8`]], drop: [[2, 5, zr(0.16)]] }, Fc = { r: B.lg, fill: [[0, `#fbfdfd`], [1, `#e6ebf4`]], drop: [[1, 2, zr(0.08)]] }, Ic = class {
  node;
  c;
  sig = ``;
  constructor(e2) {
    this.c = e2, this.node = new z(e2.r, { dir: `col`, align: `stretch`, gap: 4 });
  }
  sync(e2, t2) {
    let n2 = Tn(e2, t2), r2 = _r(`enhance`), i2 = JSON.stringify([n2.map((e3) => [e3.o.uid, e3.from.plus, e3.plus, e3.give, e3.bind, e3.o.q]), r2, e2.uid]);
    if (i2 === this.sig) return;
    this.sig = i2;
    let a2 = this.c.r, o2 = this.node;
    if (o2.clear(), o2.shown = n2.length > 0, !n2.length) return;
    Ni(o2, k(`ui.smith.inheritTitle`, { pct: Math.round(De * 100) }));
    let s2 = j.narrow, c2 = a2.fs(j.short ? `sm` : `lg`), u2 = a2.fs(j.short ? `md` : `lg`), d2 = cs();
    for (let e3 of n2) {
      let t3 = d2 ? o2.add(new z(a2, { dir: `row`, align: `center`, gap: J(a2, q(12, 8)), pad: [J(a2, 2), 0] })) : o2.add(new L(a2, { dir: `row`, align: `center`, gap: s2 ? 8 : 12, pad: s2 ? [5, 8] : [3, 14, 3, 10], minH: s2 ? 44 : 40 }, `smith-need`, Fs)), n3 = t3.add(new Sa(a2, {}, { size: d2 ? J(a2, q(40, 34)) : s2 ? 34 : 36, compare: false, ...d2 ? { k: 1 } : {} }));
      n3.item = e3.o;
      let i3 = t3.add(new z(a2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
      i3.add(new R(a2, { shrink: 1 }, { px: d2 ? Y(a2, q(16, 12)) : c2, weight: 800, color: Br(l(e3.o.q ?? 0).color) }, P.item(e3.o.id)));
      let f2 = i3.add(new R(a2, { shrink: 1 }, { px: d2 ? Y(a2, q(13, 10)) : a2.fs(`xs`), weight: 600, color: V.sub }, cr(e3))), p2 = s2 && !d2 ? i3.add(new va(a2, {}, 8, 4, `start`)) : t3, m2 = p2.add(new z(a2, { dir: `row`, align: `center`, gap: 6, shrink: 0 }));
      m2.add(new R(a2, {}, { px: u2, weight: 800, color: V.sub }, `+${e3.from.plus ?? 0}`)), m2.add(new R(a2, {}, { px: u2, weight: 800, color: V.sub }, `→`)), m2.add(new R(a2, {}, { px: u2, weight: 800, color: Lr(e3.from.plus ?? 0, e3.plus) }, `+${e3.plus}`));
      let h2 = k(e3.bind ? `ui.smith.inheritLoseBind` : `ui.smith.inheritLose`, { plus: e3.from.plus ?? 0, item: P.item(e3.from.id) });
      p2.add(new gi(a2, { shrink: 0 }, { size: j.row, variant: `line`, icon: `recycle`, text: k(`ui.smith.inheritGo`), disabled: !!r2, reason: r2, dims: s2 || d2 ? void 0 : { minW: 130 }, confirm: h2, ...d2 && { armHint: (t4) => {
        f2.text = t4 ? h2 : cr(e3), f2.style({ color: t4 ? V.down : V.sub });
      } } }, () => F(`inherit`, { npc: this.c.npc, from: e3.from.uid, to: e3.to.uid })));
    }
  }
}, Lc = (e2) => ({ set: [[`gems`, k(`ui.smith.socketHint`)]], socket: [[`anvil-impact`, k(`ui.smith.openSocketFail`)], [`padlock`, k(`ui.smith.upBinds`)]], fuse: [[`cycle`, `${k(`ui.smith.fuseNote`, { grade: P.gemGrade(9) })} ${k(`ui.smith.fuseCatNote`, { item: P.item(ge) })}`]] })[e2], Rc = class {
  pane;
  left;
  c;
  mode;
  next;
  body;
  sig = ``;
  p = new br();
  doing = ``;
  fusing = null;
  scene = null;
  fuseGrid = null;
  fuseList = null;
  fuseSig = ``;
  fuseHave = null;
  fusePrice = null;
  up = null;
  headBox = null;
  note = null;
  fb = { set: null, all: null, one: null };
  autoFor = ``;
  have;
  paneFoot = null;
  constructor(e2, t2, n2, r2 = null) {
    this.c = e2, this.mode = t2, this.next = n2, this.have = t2 === `socket` ? r2 : null;
    let i2 = e2.r;
    e2.host.onDispose(() => this.p.done()), t2 === `fuse` ? (this.left = new z(i2, { dir: `col`, align: `stretch`, gap: 6, w: e2.leftW(), shrink: 0 }), this.left.add(as(i2, k(`ui.smith.fuseList`), {}, e2.leftW())), cs() && !e2.narrow() ? this.fuseList = this.left.add(new z(i2, { dir: `col`, align: `stretch`, gap: J(i2, 7) })) : this.fuseGrid = Ls(e2, this.left, () => e2.leftW(), ds() ? [60, 8, 8] : void 0), cs() && (this.fuseHave = new bs(i2, false, true), e2.narrow() || (this.left.add(new z(i2, { h: J(i2, 18) })), this.left.add(this.fuseHave)))) : this.left = null, this.pane = new z(i2, { dir: `col`, align: `stretch`, gap: 6, grow: 1, shrink: 1 });
    let a2 = this.pane.add(new z(i2, { dir: `row`, align: `center`, gap: 6 })), o2 = cs();
    if (a2.add(new ji(i2, { grow: 1, shrink: 1, ...o2 && { gap: J(i2, q(7, 3.5)) } }, On().map(([e3, t3, n3]) => o2 ? [e3, t3, n3.icon] : [e3, t3]), t2, (t3) => {
      e2.st.gem = t3;
    }, { size: `sm`, ...o2 && { fit: { px: Y(i2, q(14, 9.8)), h: J(i2, q(34, 25)), pad: J(i2, q(8.5, 5)), gap: J(i2, q(6, 2.5)), icon: J(i2, q(24, 14.4)) } } })), a2.add(new Ii(i2, {}, On().find(([e3]) => e3 === t2)?.[1] ?? ``, Lc(t2), o2 ? J(i2, q(33, 19.5)) : e2.narrow() ? 22 : 26)), this.body = this.pane.add(new z(i2, { dir: `col`, align: `stretch`, gap: 6 })), this.have && e2.narrow() && this.pane.add(this.have), this.have && !e2.narrow()) {
      let t3 = this.paneFoot = this.pane.add(new Es(i2, () => e2.rightW()));
      Object.assign(t3.lay, { justify: `end`, pad: [0, 0, J(i2, 36), 0] }), t3.shown = false;
    }
  }
  gsig() {
    return `${(this.cur?.sock ?? []).join()}|${Dn().join()}`;
  }
  act(e2, t2) {
    let n2 = this.gsig();
    this.doing = e2, this.p.run(t2, { until: () => this.gsig() !== n2 });
  }
  cur = null;
  busyAt = (e2) => this.p.on && this.doing === e2;
  emptyArt = null;
  focus() {
    if (this.mode === `socket`) return this.up?.focus();
    let e2 = this.scene;
    return e2?.shown ? e2.on.kids[0] ?? this.emptyArt : void 0;
  }
  sync(e2) {
    this.cur = e2;
    let t2 = this.c, n2 = t2.st, r2 = t2.r, i2 = t2.rightW(), a2 = this.mode, o2 = Dn(), s2 = M.linhThach ?? 0, c2 = _r(`enhance`);
    if (n2.gemPick && !o2.some(([e3]) => e3 === n2.gemPick) && (n2.gemPick = null), a2 === `fuse`) return this.syncFuse(o2);
    if (!e2) {
      let e3 = `none`;
      e3 !== this.sig && (this.sig = e3, this.body.clear(), this.body.add(fs(r2, i2, k(`ui.smith.pickGear`), V.body, { px: r2.fs(`sm`) }))), t2.foot.use(``, () => {
      });
      return;
    }
    if (a2 === `socket`) {
      this.up ||= (this.headBox = this.body.add(new z(r2, { dir: `col`, align: `stretch` })), this.body.add(new zc(this.paneFoot ? { ...t2, foot: this.paneFoot } : t2, this.next, this.have)).view), this.headBox.clear(), this.headBox.add(ps(r2, e2)), this.up.sync(e2);
      return;
    }
    let l2 = g[e2.id], d2 = e2.sock ?? [], f2 = d2.indexOf(``), localHost = (at2) => ({ item: e2, at: at2, preview: true });
    f2 >= 0 && !n2.gemPick && this.autoFor !== e2.uid && (this.autoFor = e2.uid, n2.gemPick = o2.find(([t3]) => !Ie(e2, f2, t3))?.[0] ?? null);
    let p2 = n2.gemPick, m2 = p2 && f2 >= 0 ? Ie(e2, f2, p2) : null, _2 = p2 ? Ue(p2) : void 0, v2 = c2 || (p2 ? m2 === `group` ? k(`ui.smith.danhGroup`, { slots: w.filter((e3) => u(e3) === _2).map(P.slot).join(en()) }) : m2 === `one` ? k(`ui.smith.danhOne`) : `` : k(o2.length ? `ui.smith.socketGemNone` : `ui.smith.gemNoneShort`)), y2 = JSON.stringify([e2, o2, p2, s2, c2, this.p.on, this.doing, i2]);
    if (y2 !== this.sig) {
      this.sig = y2;
      let a3 = this.body;
      for (let e3 of [...a3.kids]) e3 !== this.scene && a3.remove(e3);
      let u2 = !t2.narrow() && !j.short, _3 = cs(), b3 = _3 ? J(r2, q(110, 79)) : j.short ? 56 : t2.narrow() ? 84 : 108, x3 = this.scene ??= a3.add(new Bo(r2, _3 ? { pad: q([12, 0, 2, 20], [2, 4.5, 2, 4.5]).map((e3) => J(r2, e3)), gap: J(r2, q(10, 6)), minH: 0 } : {}, { narrow: t2.narrow(), short: j.short, width: t2.rightW, compact: u2 || _3, ..._3 && { anvilW: b3 + J(r2, q(33, 16)) } }));
      a3.kids.splice(a3.kids.indexOf(x3), 1), a3.kids.unshift(x3);
      let S3 = a3.add(ps(r2, e2));
      a3.kids.splice(a3.kids.indexOf(S3), 1), a3.kids.unshift(S3), x3.on.clear(), x3.label(void 0), x3.on.add(new Sa(r2, {}, { size: b3 })).item = e2, x3.out.clear();
      let C2 = j.short ? 112 : t2.narrow() ? 120 : 176;
      if (!d2.length) x3.out.add(new R(r2, {}, { px: r2.fs(`sm`), weight: 700, color: V.body, wrap: Math.max(80, i2 - C2 - 44) }, k(h(e2.id) ? `ui.smith.jadeNoRefine` : `ui.smith.noSockets`)));
      else {
        let n3 = t2.narrow() || j.short, i3 = x3.out.add(new z(r2, { dir: `row`, align: `center`, gap: _3 ? J(r2, q(28, 12)) : n3 ? 10 : 24 }));
        i3.add(new Vo(r2, _3 ? { w: J(r2, q(54, 28)), h: J(r2, q(38, 20)) } : n3 ? { w: 40, h: 30 } : { w: 60, h: 44 }, `right`, `fat`));
        let a4 = i3.add(new z(r2, { dir: `col`, align: `center`, gap: _3 ? J(r2, q(4, 2)) : 4 })), o3 = a4.add(new z(r2, { dir: `row`, align: `start`, gap: _3 ? J(r2, q(30, 7.6)) : n3 ? 8 : 16 }));
        d2.forEach((t3, i4) => {
          let a5 = o3.add(new z(r2, { dir: `col`, align: `center`, gap: 2 })), s3 = i4 === f2 && !!p2 && !Ie(e2, i4, p2);
          (s3 ? a5.add(new zo(r2)) : a5).add(os(r2, _3 ? J(r2, q(79, 43)) : n3 ? 48 : 78, t3 || (s3 ? p2 : ``), s3)), a5.add(_3 ? new R(r2, {}, { px: Y(r2, q(37, 17.6)), weight: 900, color: V.title }, String(i4 + 1)) : Ro(r2, String(i4 + 1), void 0, !!j.short));
        }), a4.add(new R(r2, {}, { px: _3 ? Y(r2, q(20, 10.5)) : r2.fs(n3 ? `sm` : `lg`), weight: 700, color: V.sub }, k(`ui.smith.socketsN`, { n: d2.filter(Boolean).length, max: d2.length })));
      }
      if (d2.forEach((n3, o3) => {
        if (!n3) return;
        let d3 = _3 && u2, f3 = _3 ? J(r2, d3 ? 12 : 8) : 8, p3 = d3 ? J(r2, 15) : 0, m3 = _3 ? J(r2, d3 ? 34 : 30) : 36, h2 = d3 ? a3.add(new L(r2, { dir: `row`, align: `center`, gap: f3, minH: J(r2, 56), pad: [J(r2, 6), p3] }, `gem-cur`, { r: B.lg, fill: `#f3f6fb` })) : a3.add(new z(r2, { dir: `row`, align: `center`, gap: f3, ..._3 && { minH: J(r2, 34) } }));
        d3 ? h2.add(new K(r2, g[n3]?.icon ?? `gems`, m3)) : h2.add(new Sa(r2, {}, { size: m3, gemHost: localHost(o3) })).item = { uid: `s${o3}`, id: n3, qty: 1 };
        let v3 = h2.add(new z(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
        v3.add(new R(r2, { shrink: 1 }, { px: _3 ? Y(r2, q(20, 11.3)) : r2.fs(`sm`), weight: _3 ? 800 : 700, color: V.title }, P.item(n3)));
        let y3 = ye(n3).linhThach, b4 = h2.add(new U(r2, { shrink: 0 }, { size: j.row, variant: `line`, ...!_3 || !u2 ? { icon: `cancel` } : {}, text: k(`ui.smith.unsocket`), disabled: !!c2 || this.p.on, busy: this.busyAt(`take${o3}`), ..._3 && { px: Y(r2, q(19, 12)), iconSize: J(r2, 14), dims: { h: J(r2, q(30, 25)), minW: J(r2, q(140, 100)) } }, reason: c2 || k(`ui.smith.unsocketTip`, { name: P.item(n3) }) }, () => {
          if (s2 < y3) {
            Ci(r2.scene, ai(b4), s2, y3);
            return;
          }
          this.act(`take${o3}`, () => {
            mr(), F(`gemTake`, { npc: t2.npc, uid: e2.uid, at: o3 });
          });
        }));
        _3 && (b4.lay.h = J(r2, q(30, 25))), b4.add(new ki(r2, {}, { amount: y3, size: `sm`, have: s2, ..._3 && { px: Y(r2, q(19, 12)), pic: J(r2, q(20, 14)) } })), b4.measure();
        let x4 = Math.max(40, i2 - m3 - b4.mw - 2 * (f3 + p3));
        v3.add(fs(r2, x4, localGemEffectText(n3, localHost(o3)) || Cr(n3, l2.slot, l2.tier), V.up, _3 ? { px: Y(r2, q(16, 9)), weight: 600 } : {}));
      }), h(e2.id)) {
        let t3 = a3.add(new mi(r2, {}, { bare: true }));
        t3.rows.add(new pi(r2, {}, { icon: `anvil-impact`, title: k(`ui.smith.tab.enhance`), chevron: true }, () => {
          n2.group = `up`, n2.up = `enhance`;
        })), t3.rows.add(new pi(r2, {}, { icon: ia(e2), title: k(`ui.item.jadeOpen`), sub: k(`ui.item.jadeOpenTip`), chevron: true }, () => na(e2.uid)));
      } else if (o2.length && _3) {
        u2 ? Ni(a3, k(`ui.smith.gemPickLabel`), void 0, { px: Y(r2, 19.5), pip: J(r2, 13) }) : a3.add(new R(r2, {}, { px: Y(r2, 11.3), weight: 800, color: V.title }, k(`ui.smith.gemPickLabel`)));
        let t3 = (e3) => () => {
          n2.gemPick = n2.gemPick === e3 ? null : e3;
        }, s3 = u2 ? a3.add(new zi(r2, {}, { cols: 2, gap: J(r2, 14), width: () => i2 })) : a3.add(new Ca(r2, {}, { width: () => i2, gap: J(r2, 6) }));
        for (let [n3, i3] of o2) {
          let a4 = J(r2, u2 ? 66 : 47), o3 = u2 ? s3.add(new z(r2, { dir: `row`, align: `center`, gap: J(r2, 14) })) : s3, c3 = o3.add(new Sa(r2, {}, { size: a4, gemHost: localHost(f2), onselect: t3(n3) }));
          if (c3.item = { uid: `p_${n3}`, id: n3, qty: i3 }, c3.selected = p2 === n3, u2 && (c3.count = ``), c3.dim = !!Ie(e2, f2, n3), p2 === n3 && ja([c3], 3, `#f0b232`), !u2) continue;
          let d3 = o3.add(new z(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, gap: J(r2, 4) }));
          d3.add(new R(r2, { shrink: 1 }, { px: Y(r2, 19), weight: 800, color: V.title }, P.item(n3))), d3.add(new R(r2, {}, { px: Y(r2, 19), weight: 600, color: V.title }, `×${vn(i3)}`)), o3.onTap(t3(n3));
        }
        if (p2) {
          let e3 = a3.add(new z(r2, { dir: `row`, align: `center`, gap: J(r2, q(16, 8)), pad: [J(r2, q(6, 4)), 0, 0, J(r2, q(8, 4))] }));
          e3.add(new K(r2, g[p2]?.icon ?? `gems`, J(r2, q(38, 26))));
          let t4 = e3.add(new z(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
          t4.add(new R(r2, { shrink: 1 }, { px: Y(r2, q(21, 12)), weight: 800, color: V.title }, P.item(p2))), t4.add(new H(r2, { shrink: 1 }, { px: Y(r2, q(16.5, 9.5)), weight: 600, color: m2 ? V.warn : V.up }, 1.3, 0, m2 ? v2 : localGemEffectText(p2, localHost(f2)) || Cr(p2, l2.slot, l2.tier))).setWrap(i2 - J(r2, q(70, 40)));
        }
      } else if (o2.length) {
        a3.add(as(r2, k(`ui.smith.gemPickLabel`)));
        let t3 = a3.add(new z(r2, { dir: `col`, align: `stretch`, gap: 6 })), s3 = t3.add(new Ca(r2, { shrink: 0 }, { width: () => i2, gap: 4 }));
        for (let [t4, i3] of o2) {
          let a4 = s3.add(new Sa(r2, {}, { size: 46, gemHost: localHost(f2), onselect: () => {
            n2.gemPick = n2.gemPick === t4 ? null : t4;
          } }));
          a4.item = { uid: `p_${t4}`, id: t4, qty: i3 }, a4.selected = p2 === t4, a4.dim = !!Ie(e2, f2, t4), p2 === t4 && ja([a4], 3, `#f0b232`);
        }
        if (p2) {
          let e3 = i2 - 24, n3 = t3.add(new L(r2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, pad: [8, 12] }, `gem-read`, { r: B.lg, fill: [[0, `#ffffff`], [1, `#f7f9fc`]], drop: [[1, 3, zr(0.06)]] }));
          n3.add(new R(r2, { shrink: 1 }, { px: r2.fs(`md`), weight: 800, color: V.title }, P.item(p2))), n3.add(fs(r2, e3, m2 ? v2 : localGemEffectText(p2, localHost(f2)) || Cr(p2, l2.slot, l2.tier), m2 ? V.warn : V.up, { weight: 600 }));
        }
      } else d2.length && cs() ? a3.add(new R(r2, { pad: [J(r2, 4), 0] }, { px: Y(r2, t2.narrow() ? 14 : 22), weight: 900, color: V.title, align: `center`, wrap: i2 }, k(`ui.smith.gemNoneShort`))) : d2.length && x3.out.add(new R(r2, {}, { px: r2.fs(`sm`), weight: 700, color: V.body, wrap: Math.max(80, i2 - C2 - 44) }, k(`ui.smith.gemNoneShort`))), vs(a3, k(`ui.smith.fuseFrom`), [{ icon: `recycle`, title: k(`ui.smith.tab.salvage`), sub: k(`ui.smith.fuseFromSalvage`), go: () => {
        n2.group = `salvage`;
      } }, { icon: `treasure-pavilion`, title: k(`ui.win.treasure`), sub: k(`ui.smith.fuseFromShop`), go: () => {
        Fn(`mat`);
      } }], i2);
    }
    this.scene && (this.scene.hot = this.p.on);
    let b2 = !!_2 && (!e2.bound || !(M.inventory ?? []).some((e3) => e3.id === p2 && e3.bound)), x2 = f2 < 0 ? this.next() : void 0;
    t2.foot.use(`set|${e2.uid}|${f2}|${x2?.label ?? ``}|${b2}`, (e3) => {
      this.fb.set = null;
      let i3 = () => {
        let e4 = n2.gemPick, r3 = this.cur;
        !e4 || !r3 || f2 < 0 || this.act(`set`, () => F(`gemSet`, { npc: t2.npc, uid: r3.uid, at: f2, gem: e4 }));
      }, a3 = cs(), o3 = J(r2, q(52, 37)), s3 = a3 ? { px: Y(r2, q(22.5, 13.7)), iconSize: J(r2, q(34, 23)), dims: { minW: J(r2, q(252, 151)), h: o3 }, offLive: true } : ls(r2, 43), c3 = { size: `lg`, variant: `gold`, ...s3, icon: `gems`, text: k(`ui.smith.socketInto`, { n: f2 + 1 }) };
      if (f2 >= 0 ? this.fb.set = e3.add(b2 ? new gi(r2, {}, { ...c3, confirm: k(`ui.smith.danhConfirm`) }, i3) : new U(r2, {}, c3, i3)) : x2 && e3.add(new U(r2, {}, { size: `lg`, variant: `gold`, ...s3, icon: x2.icon, text: x2.label }, () => this.next()?.go())), a3) for (let t3 of e3.kids) t3 instanceof U && (t3.lay.h = o3);
    });
    let S2 = !o2.length && !h(e2.id);
    this.fb.set?.set({ disabled: !!v2 || S2, busy: this.busyAt(`set`), reason: S2 ? k(`ui.smith.gemNoneShort`) : v2, ...b2 ? {} : { text: S2 ? k(`ui.smith.gemNoneBtn`) : p2 ? k(`ui.smith.socketInto`, { n: f2 + 1 }) : k(`ui.smith.gemPickBtn`) } }), this.fb.set && (this.fb.set.shown = !S2), this.fb.set && j.dev === `tablet` && (t2.foot.shown = !S2);
  }
  syncFuse(e2) {
    let t2 = this.c, n2 = t2.st, r2 = t2.r, i2 = t2.rightW(), a2 = Gn(n2.fusePick), o2 = this.gsig();
    this.fusing && (o2 === this.fusing.was ? this.p.on || (this.fusing = null) : (this.scene?.play({ ok: true, sub: this.fusing.to, n: 0 }), this.fusing = null)), this.fuseGrid?.fill(a2.fusable.map(([e3, t3]) => ({ uid: `f_${e3}`, id: e3, qty: t3 })), (e3) => ({ selected: a2.fz?.[0] === e3.id, onselect: () => {
      n2.fusePick = e3.id;
    } }));
    let s2 = this.fuseList, c2 = JSON.stringify([a2.fusable, a2.fz?.[0]]);
    if (s2 && this.fuseSig !== c2) {
      this.fuseSig = c2, s2.clear();
      for (let [e3, t3] of a2.fusable) {
        let i3 = a2.fz?.[0] === e3, o3 = s2.add(new L(r2, { dir: `row`, align: `center`, gap: J(r2, 12), pad: [J(r2, 4), J(r2, 6)] }, i3 ? `fz-on` : `fz`, { r: B.md, fill: i3 ? I.gold100 : `rgba(255,255,255,0)` })), c3 = o3.add(new Sa(r2, {}, { size: J(r2, 52), still: true }));
        c3.item = { uid: `fl_${e3}`, id: e3, qty: t3 }, c3.count = ``;
        let l3 = o3.add(new z(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, gap: J(r2, 2) }));
        l3.add(new R(r2, { shrink: 1 }, { px: Y(r2, 15.5), weight: 800, color: V.title }, P.item(e3))), l3.add(new R(r2, {}, { px: Y(r2, 16), weight: 600, color: V.title }, `×${vn(t3)}`)), o3.onTap(() => {
          n2.fusePick = e3;
        });
      }
    }
    a2.fz && a2.fc ? this.fuseHave?.set(this.fuseMats(a2).map(([e3, , t3]) => [e3, t3]), a2.fc.linhThach) : this.fuseHave && (this.fuseHave.shown = false), this.left.shown = a2.fusable.length > 0;
    let l2 = JSON.stringify([a2.fz, a2.fc, a2.hm, (M.linhThach ?? 0) >= (a2.fc?.linhThach ?? 0), i2, e2.length]);
    if (l2 !== this.sig) {
      this.sig = l2;
      let e3 = this.body;
      for (let t3 of [...e3.kids]) t3 !== this.scene && e3.remove(t3);
      if (this.note &&= (this.scene?.remove(this.note), null), this.emptyArt &&= (this.scene?.remove(this.emptyArt), null), a2.fz && a2.fc) {
        let n3 = Ke(a2.fz[0]), o3 = e3.add(new z(r2, { dir: `col`, align: `stretch` })), s3 = cs();
        o3.add(new R(r2, { shrink: 1 }, { px: s3 ? Y(r2, q(23, 15.6)) : r2.fs(`lg`), weight: s3 ? 800 : 700, color: s3 ? `#b76410` : V.title }, n3 ? P.item(n3) : ``)), o3.add(new R(r2, { shrink: 1 }, { px: s3 ? Y(r2, q(18, 11.2)) : r2.fs(`xs`), weight: s3 ? 600 : 500, color: s3 ? V.body : V.sub }, `${k(`ui.smith.fuseLine`, { n: a2.fc.need, item: P.item(a2.fz[0]) })}${je(a2.fz[0], a2.lvl) ? ` · ${k(`ui.smith.fuseBinds`)}` : ``}`)), e3.kids.splice(e3.kids.indexOf(o3), 1), e3.kids.unshift(o3), this.scene ? (e3.kids.splice(e3.kids.indexOf(this.scene), 1), e3.kids.splice(1, 0, this.scene)) : this.scene = e3.add(this.fuseScene()), this.scene.shown = true, this.scene.on.clear();
        let c3 = s3 ? J(r2, q(95, 63)) : 56, l3 = this.scene.on.add(new Sa(r2, {}, { size: c3, compare: false }));
        if (l3.item = { uid: `fo_${a2.fz[0]}`, id: a2.fz[0], qty: a2.fz[1] }, this.scene.label(`×${a2.fc.need}`, void 0, s3 ? Y(r2, q(36, 22)) : void 0), n3) {
          let e4 = new Sa(r2, {}, { size: c3, compare: false });
          e4.item = { uid: `fz_${n3}`, id: n3, qty: 1 }, this.scene.showTo(e4, { rate: 1, ...s3 && { fit: { gap: J(r2, q(28, 14)), arrow: { w: J(r2, q(60, 30)), h: J(r2, q(32, 18)), dy: J(r2, q(-18, -10)) }, rate: [Y(r2, q(50.7, 31)), Y(r2, q(17, 11.5))], stGap: J(r2, q(4, 2)), rateDy: J(r2, q(-14, -6)) } } });
        } else this.scene.out.clear();
        s3 && t2.narrow() && this.fuseHave && e3.add(this.fuseHave), s3 || e3.add(ms(r2, i2, this.fuseMats(a2), a2.fc.linhThach, { feeLabel: ss(), first: (e4) => e4 === `hongMongTinh` ? [{ label: k(`ui.win.treasure`), icon: `treasure-pavilion`, run: () => {
          Fn(`gear`);
        } }] : [] }));
      } else {
        let i3 = this.scene ??= e3.add(this.fuseScene());
        i3.shown = true, i3.on.clear(), i3.label(void 0), i3.out.clear();
        let a3 = this.fuseW(), o3 = !t2.narrow() && !j.short, s3 = cs() && !j.short, c3 = s3 ? J(r2, o3 ? 130 : 110) : 0, l3 = s3 ? J(r2, o3 ? 56 : 24) : 0, u3 = s3 ? l3 + c3 + J(r2, o3 ? 22 : 14) : 0;
        s3 && ((this.emptyArt = i3.add(new Ur(r2, c3, `recycle`))).lay.abs = { x: (a3 - c3) / 2, y: l3 }), s3 && (i3.lay.minH = u3 + Y(r2, o3 ? 26 : 17) * 1.5 + J(r2, o3 ? 40 : 18)), this.note = i3.add(new R(r2, { abs: { x: 0, y: s3 ? u3 : o3 ? 96 : j.short ? 34 : Math.round(Wi(176, r2) * 0.36) }, w: a3 }, { px: s3 ? Y(r2, o3 ? 26 : 17) : o3 ? Ri(r2, 30) : r2.fs(`x2`), weight: 900, color: V.title, align: `center`, wrap: a3 - 24 }, k(`ui.smith.fuseNoneShort`))), vs(e3, k(`ui.smith.fuseFrom`), [{ icon: `recycle`, title: k(`ui.smith.tab.salvage`), sub: k(`ui.smith.fuseFromSalvage`), go: () => {
          n2.group = `salvage`;
        } }, { icon: `treasure-pavilion`, title: k(`ui.win.treasure`), sub: k(`ui.smith.fuseFromShop`), go: () => {
          Fn(`mat`);
        } }], a3);
      }
    }
    this.scene && (this.scene.hot = this.p.on);
    let u2 = a2.fc, d2 = a2.max >= 2 && !a2.lock;
    t2.foot.use(u2 ? `fuse|${a2.fz?.[0]}|${d2}|${u2.need}` : ``, (e3) => {
      if (this.fb.all = this.fb.one = null, !u2) return;
      let t3 = k(`ui.smith.fuseTip`, { n: u2.need, fee: A(u2.linhThach) }), i3 = cs(), o3 = J(r2, q(45, 36));
      if (d2 && (this.fb.all = e3.add(new U(r2, {}, { size: j.ctl, variant: `line`, text: k(`ui.smith.fuseAll`, { n: a2.max }), reason: t3, ...i3 && { px: Y(r2, q(18, 13.5)), dims: { minW: J(r2, q(165, 119)), h: o3 } } }, () => this.fuse(Gn(n2.fusePick).max)))), i3 && this.fb.all && (this.fb.all.lay.h = o3), this.fusePrice = null, i3) {
        let t4 = this.fusePrice = e3.add(new xs(r2, J(r2, q(324, 170)), J(r2, q(77, 50)), { px: Y(r2, q(23, 15.6)), npx: Y(r2, q(18.5, 13.7)), ic: J(r2, q(30, 16.6)), gap: J(r2, q(12, 5)) }, () => this.fuse()));
        this.fb.one = t4.btn;
      } else this.fb.one = e3.add(new U(r2, {}, { size: `lg`, variant: `gold`, ...ls(r2, 48), icon: `cycle`, text: k(`ui.smith.fuse`, { n: u2.need }) }, () => this.fuse()));
    }), this.fb.all?.set({ text: k(`ui.smith.fuseAll`, { n: a2.max }), busy: this.busyAt(`all`), disabled: this.p.on });
    let f2 = u2 && a2.fz && us(this.fuseMats(a2), u2.linhThach) || (u2 ? k(`ui.smith.fuse`, { n: u2.need }) : ``);
    this.fusePrice && u2 ? (this.fb.one?.set({ disabled: !!a2.why, busy: this.busyAt(`one`), reason: a2.why }), this.fusePrice.set(f2, zs(this.fuseMats(a2), u2.linhThach), this.busyAt(`one`))) : this.fb.one?.set({ disabled: !!a2.why, busy: this.busyAt(`one`), reason: a2.why, text: f2 });
  }
  fuseMats(e2) {
    return e2.fz && e2.fc ? [[e2.fz[0], e2.fz[1], e2.fc.need], ...e2.fc.cat ? [[ge, e2.hm, e2.fc.cat]] : []] : [];
  }
  fuseW() {
    return this.left?.shown === false ? this.c.host.inner() : this.c.rightW();
  }
  fuseScene() {
    let e2 = this.c.r;
    return this.fusable() && cs() ? new Bo(e2, { pad: q([12, 0, 2, 20], [2, 4.5, 2, 4.5]).map((t2) => J(e2, t2)), gap: J(e2, q(10, 6)), minH: 0 }, { narrow: this.c.narrow(), short: false, width: () => this.fuseW(), compact: true, anvilW: J(e2, q(128, 79)) }) : new Bo(e2, this.c.narrow() && !j.short ? { minH: Math.round(Wi(176, e2)) } : {}, { narrow: this.c.narrow(), short: j.short, width: () => this.fuseW() });
  }
  fusable() {
    return Gn(this.c.st.fusePick).fusable.length > 0;
  }
  fuse(e2) {
    let t2 = Gn(this.c.st.fusePick);
    if (!t2.fz) return;
    let n2 = t2.fz[0], r2 = Ke(n2);
    this.act(e2 ? `all` : `one`, () => {
      this.fusing = { was: this.gsig(), to: r2 ? P.item(r2) : `` }, mr(``, `forge-ok`), F(`gemFuse`, { npc: this.c.npc, gem: n2, ...e2 ? { n: e2 } : {} });
    });
  }
}, zc = class extends z {
  view;
  constructor(e2, t2, n2) {
    super(e2.r, { dir: `col`, align: `stretch` }), this.view = new Mc(e2, `socket`, { next: t2, ...n2 && { have: n2 } }), this.add(this.view.node);
  }
}, Bc = class {
  left;
  pane;
  empty;
  c;
  grid = null;
  unmark = null;
  bagL = null;
  scene = null;
  rest = null;
  sig = ``;
  g = false;
  sugBox = null;
  p = new br();
  go = null;
  constructor(e2, t2) {
    this.c = e2, e2.host.onDispose(() => this.p.done());
    let n2 = e2.r;
    if (!t2) {
      this.left = this.pane = null, (this.empty = new vi(n2, { grow: 1 }, { glyph: `recycle`, title: k(`ui.smith.noGear`), hint: k(`ui.smith.noGearHint`) })).act.add(new U(n2, {}, { size: j.ctl, variant: `line`, icon: `crossed-swords`, text: k(`ui.smith.goHunt`) }, () => mn(`bosses`, true)));
      return;
    }
    this.empty = null;
    let r2 = e2.st, i2 = this.g = cs(), a2 = ds();
    this.left = new z(n2, { dir: `col`, align: `stretch`, gap: i2 ? J(n2, q(8, 10)) : 6, w: e2.leftW(), shrink: 0 });
    let o2 = i2 && a2 ? this.left.add(new z(n2, { dir: `row`, align: `center`, gap: 6 })) : this.left;
    i2 && !a2 && (this.left.lay.pad = [J(n2, 6), 0, 0, 0]), this.bagL = o2.add(as(n2, k(`ui.smith.bagN`, { n: 0 }), i2 && a2 ? { grow: 1, shrink: 1 } : {}, e2.leftW())), i2 && a2 && this.bagL.style({ px: Y(n2, 14) });
    let s2 = () => new Ii(n2, {}, k(`ui.smith.salvage.title`), () => this.rules(), i2 ? J(n2, q(33, 21)) : e2.narrow() ? 22 : 26);
    if (i2) a2 && o2.add(s2());
    else {
      let t3 = this.left.add(new Ca(n2, {}, { width: () => e2.leftW(), gap: 4 }));
      this.unmark = t3.add(new U(n2, {}, { size: j.row, variant: `line`, text: k(`ui.smith.unmark`) }, () => {
        r2.marked = [];
      }));
    }
    i2 && !a2 && this.left.add(new z(n2, { h: J(n2, 3) })), this.grid = Ls(e2, this.left, () => e2.leftW(), hs(true), i2 && a2), i2 && (this.sugBox = this.left.add(new z(n2, { dir: `col`, align: `stretch`, gap: 0, pad: [J(n2, q(17, 3)), 0, 0, 0] }))), this.pane = new z(n2, { dir: `col`, align: `stretch`, gap: 6, grow: 1, shrink: 1 }), (!i2 || !a2) && this.pane.add(new z(n2, { dir: `row`, align: `center`, justify: `end`, gap: 6, pad: i2 ? [J(n2, 0.5), 0, 0, 0] : 0 })).add(s2()), i2 && !a2 && this.pane.add(new z(n2, { grow: 0.62 }));
    let c2 = i2 ? { anvilW: J(n2, q(204, 130)) } : {};
    this.scene = this.pane.add(new Bo(n2, i2 ? { pad: q([0, 0, 0, 12], [21, 0, 0, 2]).map((e3) => J(n2, e3)), gap: J(n2, q(10, 8)), minH: 0 } : {}, { narrow: e2.narrow(), short: j.short, width: e2.rightW, compact: true, ...c2 })), this.rest = this.pane.add(new z(n2, { dir: `col`, align: i2 ? `center` : `stretch`, gap: i2 ? J(n2, q(4, 4)) : 4 })), i2 && !a2 && this.pane.add(new z(n2, { grow: 1.38 }));
  }
  rules() {
    let e2 = [[`recycle`, k(`ui.smith.salvage.note`, { essence: P.item(`taiTaoTinh`) })], [`gems`, k(`ui.smith.salvage.oddsNote`, { a: { $: `item`, id: ve }, b: { $: `item`, id: Ze }, q: P.rarity(5), tier: 10, cap: 10 })]];
    if (!this.g) return e2;
    let t2 = this.list.filter((e3) => !Mn(e3) && !g[e3.id]?.unique).sort((e3, t3) => (g[t3.id]?.tier ?? 0) - (g[e3.id]?.tier ?? 0))[0];
    return t2 ? [...e2, [`anvil-impact`, k(`ui.smith.salvage.ladder`, { tier: g[t2.id]?.tier ?? 1 })], ...D.map((e3, n2) => k(`ui.smith.salvage.ladderRow`, { q: P.rarity(n2), items: Er(pr(qn([{ uid: `ladder-${n2}`, id: t2.id, qty: 1, q: n2 }]))) }))] : e2;
  }
  list = [];
  oldSig = ``;
  slot0 = null;
  focus() {
    return this.scene?.on.kids[0] ?? this.slot0;
  }
  sugLeft(e2, t2) {
    let n2 = this.c, r2 = n2.st, i2 = n2.r, a2 = this.sugBox, o2 = ds(), s2 = n2.leftW();
    a2.clear();
    let c2 = e2.length > 0 && e2.every((e3) => r2.marked.includes(e3.uid)), l2 = e2.length > 0 && !c2, u2 = l2 && t2 ? k(`ui.smith.salvage.sugPick`, { n: e2.length }) : t2 ? k(`ui.smith.unmark`) : ``, d2 = u2 ? new U(i2, { shrink: 0, h: J(i2, q(35, 27)) }, { variant: `line`, text: u2, px: Y(i2, q(17, 11.2)), dims: { pad: [0, J(i2, q(20, 9))], minW: J(i2, q(109, 60)) } }, () => {
      r2.marked = l2 ? [.../* @__PURE__ */ new Set([...r2.marked, ...e2.map((e3) => e3.uid)])] : [];
    }) : null, f2 = a2.add(new z(i2, { dir: `row`, align: `center`, gap: J(i2, q(9, 6)) }));
    f2.add(Si(i2, J(i2, q(14, 9.5))));
    let p2 = f2.add(new R(i2, { shrink: 0 }, { px: Y(i2, q(17, 12.2)), weight: 800, color: o2 ? V.title : Rr(I.blue500, 72, I.navy900) }, k(`ui.smith.salvage.sug`)));
    if (!e2.length && !d2) {
      a2.add(fs(i2, s2, k(`ui.smith.salvage.sugNone`), V.sub, { px: Y(i2, q(15, 9.8)) }));
      return;
    }
    let m2 = e2.length ? k(`ui.smith.salvage.sugWhy`, { n: e2.length }) : ``;
    if (o2) {
      p2.measure();
      let e3 = 0;
      d2 && (d2.measure(), e3 = d2.mw + J(i2, 6)), m2 ? f2.add(new H(i2, { grow: 1, shrink: 1 }, { px: Y(i2, 9.8), weight: 600, color: V.sub }, 1.25, 2, `· ${m2}`)).setWrap(Math.max(60, s2 - p2.mw - J(i2, 21.5) - e3)) : f2.add(new z(i2, { grow: 1 })), d2 && f2.add(d2);
      return;
    }
    m2 && (a2.add(fs(i2, s2, m2, V.sub, { px: Y(i2, 15), weight: 600 })).lay.pad = [J(i2, 10), 0, 0, 0]), d2 && a2.add(new z(i2, { dir: `row`, pad: [J(i2, 12), 0, 0, 0] })).add(d2);
  }
  sync(e2) {
    if (this.list = e2, this.bagL && (this.bagL.text = k(`ui.smith.bagN`, { n: e2.length })), !this.grid) return;
    let t2 = this.c, n2 = t2.st, i2 = t2.r, a2 = t2.rightW(), o2 = _r(`enhance`), s2 = (e3) => {
      n2.marked = n2.marked.includes(e3) ? n2.marked.filter((t3) => t3 !== e3) : [...n2.marked, e3];
    };
    this.grid.fill(e2, (e3) => {
      let t3 = Mn(e3);
      return { selected: n2.marked.includes(e3.uid), off: !!t3, onselect: () => {
        t3 ? r(t3) : s2(e3.uid);
      } };
    });
    let c2 = e2.filter((e3) => n2.marked.includes(e3.uid) && !Mn(e3)), l2 = En(e2);
    this.unmark && (this.unmark.shown = c2.length > 0);
    let u2 = this.g, d2 = ds(), f2 = JSON.stringify([c2.map((e3) => e3.uid), l2.map((e3) => e3.uid), n2.marked, a2]);
    if (f2 !== this.sig) {
      this.sig = f2;
      let e3 = this.scene, n3 = t2.narrow() || j.short;
      if (e3.on.clear(), this.slot0 = null, c2.length) {
        let t3 = u2 ? J(i2, q(113, 70)) : (n3 ? 56 : 80) * Kr(), r2 = u2 ? q(0.5, 0.45) : 0.55, a3 = u2 ? t3 * 0.09 : 0, o3 = Math.min(3, c2.length), s3 = e3.on.add(new z(i2, { w: t3 + (o3 - 1) * t3 * r2, h: t3 + 2 * a3 + (u2 ? J(i2, q(9, 22)) : 0) }));
        c2.slice(0, 3).forEach((e4, c3) => {
          let l3 = c3 - (o3 - 1) / 2, d3 = s3.add(new Sa(i2, { abs: { x: (l3 + (o3 - 1) / 2) * t3 * r2, y: a3 + Math.abs(l3) * 4 } }, u2 ? { size: t3, k: 1, still: true } : { size: n3 ? 56 : 80, still: true }));
          d3.item = e4, d3.c.setAngle(l3 * 10), c3 < o3 - 1 && (d3.star = 0, d3.corner = ``);
        });
      }
      if (e3.label(c2.length ? k(`ui.smith.salvage.count`, { n: c2.length }) : void 0, void 0, u2 ? Y(i2, q(41, 25.4)) : void 0), e3.out.clear(), c2.length) {
        let t3 = qn(c2), r2 = pr(t3), o3 = e3.out.add(new z(i2, { dir: `row`, align: `center`, gap: u2 ? J(i2, 10) : n3 ? 10 : 24 })), s3 = o3.add(new Vo(i2, u2 ? { w: J(i2, q(67, 32)), h: J(i2, q(52, 28.5)), ...d2 && { dy: J(i2, 5) } } : n3 ? { w: 40, h: 30 } : { w: 60, h: 44 }, `right`, `fat`)), l3 = t3.th ? o3.add(new z(i2, { dir: `col`, align: `center`, gap: 8 })) : u2 && !d2 ? o3.add(new z(i2, { dir: `row`, align: `start`, gap: J(i2, 18) })) : o3, f3 = l3.add(new z(i2, { dir: `col`, align: `center`, gap: u2 ? J(i2, q(10, 7)) : 4 }));
        if (f3.add(new R(i2, {}, { px: u2 ? Y(i2, q(22, 14.6)) : i2.fs(n3 ? `md` : `xl`), weight: 900, color: V.title }, k(`ui.smith.yield`))), t3.th) {
          let t4 = f3.add(new Ca(i2, {}, { width: () => Math.max(1, (e3.out.w || a2 / 2) - (s3.lay.w ?? 0) - (o3.lay.gap ?? 0)), gap: u2 ? J(i2, q(9, 8.3)) : 4, justify: `center`, size: `fit` })), c3 = u2 ? J(i2, q(87, 67)) / Kr() : n3 && !j.short ? 38 : 48;
          for (let e4 of r2.items) t4.add(new Ma(i2, {}, { items: [e4] }, c3, { bound: false, exact: u2 }));
        } else f3.add(new zo(i2)).add(u2 ? new Ma(i2, { gap: J(i2, q(9, 8.3)) }, r2, J(i2, q(87, 67)) / Kr(), { bound: false, exact: true }) : new Ma(i2, {}, r2, n3 ? 56 : 72, { bound: false }));
        let p3 = Wn(c2);
        p3 && f3.add(new G(i2, {}, { px: i2.fs(`xs`), weight: 700, color: V.warn }, p3));
        let m3 = vr(c2);
        if (this.rest.clear(), m3.length) {
          let e4 = (u2 && d2 ? this.rest : l3).add(new z(i2, { dir: `col`, align: `center`, gap: u2 ? J(i2, q(12, 9)) : 4, ...u2 && d2 && !t3.th && { dy: J(i2, -20) } }));
          e4.add(new R(i2, {}, { px: u2 ? Y(i2, q(18, 12.7)) : i2.fs(n3 ? `sm` : `lg`), weight: 700, color: V.sub }, k(`ui.smith.salvage.maybe`)));
          let r3 = e4.add(new z(i2, { dir: `row`, align: `start`, gap: u2 ? J(i2, 8) : 8 })), a3 = u2 ? J(i2, q(75, 55)) / Kr() : n3 ? 36 : 46;
          for (let e5 of m3) {
            let t4 = r3.add(new z(i2, u2 && d2 ? { dir: `row`, align: `center`, gap: J(i2, 13.7) } : { dir: `col`, align: `center`, gap: u2 ? J(i2, 3) : 3 }));
            if (e5.id) t4.add(new Na(i2, {}, { id: e5.id, qty: 1, bound: false }, a3));
            else {
              let e6 = a3 * Kr(), n4 = t4.add(new z(i2, { w: e6, h: e6 }));
              n4.add(new ri(i2, { abs: { x: 0, y: 0 } }, a3)).setIcon(`gems`), n4.onTap(() => ti(n4.scene, ai(n4), k(`ui.smith.salvage.gemAny`), k(`ui.smith.salvage.gemAnyWhy`)));
            }
            t4.add(new R(i2, {}, { px: u2 ? Y(i2, q(32, 24.4)) : i2.fs(j.short ? `lg` : `xl`), weight: 900, color: V.title }, Xt(e5.p * 100)));
          }
        }
      } else {
        this.rest.clear();
        let t3 = () => {
          let e4 = J(i2, q(111, 66)), t4 = this.slot0 = new L(i2, { w: e4, h: e4 }, `smith-pg0-slot-paper`, { r: J(i2, q(16, 10)), fill: [[0, `rgba(255,255,255,0.9)`], [1, `rgba(246,239,230,0.9)`]], drop: [[2, 5, `rgba(120,64,20,0.14)`]] }), n4 = t4.add(new Ur(i2, Math.round(e4 * 0.62), `recycle`));
          return n4.lay.abs = { x: e4 * 0.19, y: e4 * 0.19 }, n4.c.setAlpha(0.35), t4;
        };
        if (u2) {
          let e4 = this.rest.add(new z(i2, { dir: `col`, align: `center`, gap: J(i2, q(22, 14)), pad: [J(i2, q(70, 18)), 0, 0, 0] }));
          e4.add(t3()), e4.add(new R(i2, {}, { px: Y(i2, q(18, 12.2)), weight: 800, color: V.title, align: `center`, wrap: a2 }, k(`ui.smith.salvage.empty`)));
        } else e3.out.add(new R(i2, {}, { px: n3 ? i2.fs(`sm`) : Ri(i2, 18), weight: 700, color: V.body, wrap: Math.max(80, a2 - 200) }, k(`ui.smith.salvage.empty`)));
      }
      u2 && this.sugLeft(l2, c2.length > 0);
    }
    if (!u2 && f2 !== this.oldSig) {
      this.oldSig = f2;
      let r2 = t2.narrow() || j.short, o3 = this.rest;
      o3.clear();
      let c3 = o3.add(new z(i2, { dir: `row`, align: `center`, gap: 8 })), u3 = c3.add(new z(i2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
      Ni(u3, k(`ui.smith.salvage.sug`));
      let d3 = l2.length && !l2.every((e3) => n2.marked.includes(e3.uid));
      if (l2.length && u3.add(fs(i2, a2 - (d3 ? 170 : 0), k(`ui.smith.salvage.sugWhy`, { n: l2.length }), V.sub, { px: r2 ? i2.fs(`xs`) : Ri(i2, 14) })), d3 && c3.add(new U(i2, { shrink: 0 }, { size: j.row, variant: `line`, icon: `recycle`, text: k(`ui.smith.salvage.sugPick`, { n: l2.length }), dims: r2 ? void 0 : { minW: 140 } }, () => {
        n2.marked = [.../* @__PURE__ */ new Set([...n2.marked, ...l2.map((e3) => e3.uid)])];
      })), l2.length) {
        let e3 = r2 ? 36 : 46, t3 = o3.add(new z(i2, { dir: `row`, align: `center`, gap: 10 })), c4 = pr(qn(l2)).items.length * (e3 * Kr() + 4), u4 = t3.add(new Ca(i2, { shrink: 1 }, { width: () => Math.max(120, a2 - 34 - 20 - c4), gap: 4, size: `fit` }));
        for (let t4 of l2.slice(0, 8)) {
          let r3 = u4.add(new Sa(i2, {}, { size: e3, onselect: () => s2(t4.uid) }));
          r3.item = t4, r3.selected = n2.marked.includes(t4.uid);
        }
        l2.length > 8 && u4.add(new R(i2, {}, { px: i2.fs(`xs`), weight: 700, color: V.sub }, `+${l2.length - 8}`)), t3.add(new Vo(i2, { w: 30, h: 16 })), ja(t3.add(new Ma(i2, {}, pr(qn(l2)), e3, { bound: false })).cells, 1.5);
      } else o3.add(fs(i2, a2, k(`ui.smith.salvage.sugNone`)));
      let p3 = e2.filter((e3) => !Mn(e3) && !g[e3.id]?.unique).sort((e3, t3) => (g[t3.id]?.tier ?? 0) - (g[e3.id]?.tier ?? 0))[0];
      if (p3) {
        Ni(o3, k(`ui.smith.salvage.ladder`, { tier: g[p3.id]?.tier ?? 1 }));
        let e3 = o3.add(new Ca(i2, {}, { width: () => a2, gap: r2 ? 6 : 10, rowGap: 6 }));
        D.forEach((t3, n3) => {
          let a3 = e3.add(new z(i2, { dir: `col`, align: `stretch`, gap: 4 }));
          a3.add(new L(i2, { dir: `row`, align: `center`, justify: `center`, h: r2 ? 22 : 24, pad: [0, 10] }, `smith-q-${n3}`, { r: B.pill, fill: Rr(t3.color, 22, `#ffffff`) })).add(new R(i2, {}, { px: i2.fs(j.short ? `xs` : `md`), weight: 800, color: Rr(t3.color, 70, I.ink900) }, P.rarity(n3)));
          let o4 = a3.add(new Ma(i2, { justify: `center` }, pr(qn([{ uid: `ladder-${n3}`, id: p3.id, qty: 1, q: n3 }])), r2 ? 34 : 44, { bound: false }));
          ja(o4.cells, 1.5);
        });
      }
    }
    let p2 = u2 ? { w: J(i2, q(335, 170)), h: J(i2, q(61.5, 40)) } : {}, m2 = u2 ? { px: Y(i2, q(23, 16)), iconSize: q(34, 22) } : ls(i2, 50);
    t2.foot.use(`salvage|${c2.map((e3) => e3.uid).join()}|${!!o2}|${u2 && !c2.length ? l2.length : ``}`, (e3) => {
      if (u2 && !c2.length) {
        this.go = null, l2.length && e3.add(new U(i2, p2, { size: `lg`, variant: `gold`, icon: `checklist`, text: k(`ui.smith.salvage.sugPick`, { n: l2.length }), ...m2, disabled: !!o2, reason: o2 || void 0 }, () => {
          n2.marked = [.../* @__PURE__ */ new Set([...n2.marked, ...l2.map((e4) => e4.uid)])];
        }));
        return;
      }
      this.go = e3.add(new gi(i2, p2, { size: `lg`, variant: `gold`, icon: `anvil-impact`, text: c2.length ? k(`ui.smith.salvage.goN`, { n: c2.length }) : k(`ui.smith.salvage.go`), ...m2, ...u2 && { offLive: true }, disabled: !c2.length || !!o2, reason: o2 || (c2.length ? k(`ui.smith.salvage.confirm`, { n: c2.length }) : k(`ui.smith.salvage.empty`)), confirm: k(`ui.smith.salvage.confirm`, { n: c2.length }) }, () => {
        let e4 = c2.map((e5) => e5.uid);
        this.p.run(() => {
          mr(``, `forge-ok`), F(`salvage`, { npc: t2.npc, uids: e4 });
        }, { until: () => !this.list.some((t3) => e4.includes(t3.uid)) });
      }));
    }, (e3) => {
      if (!c2.length) return;
      let n3 = [...c2].sort((e4, t3) => (t3.plus ?? 0) - (e4.plus ?? 0) || (t3.q ?? 0) - (e4.q ?? 0)).map((e4) => `${P.item(e4.id)}${e4.plus ? ` +${e4.plus}` : ``}`), r2 = n3.slice(0, 2).join(en()), a3 = n3.length - 2, o3 = k(`ui.smith.salvage.lose`, { list: a3 > 0 ? k(`ui.smith.salvage.loseMore`, { list: r2, n: a3 }) : r2 });
      if (u2) {
        let n4 = e3.add(new z(i2, { dir: `row`, align: d2 ? `start` : `center`, gap: J(i2, q(10, 4)), shrink: 1, pad: [0, 0, 0, J(i2, q(6, 3))] }));
        n4.add(Yi(i2, J(i2, q(25, 13)))), n4.add(new H(i2, { shrink: 1 }, { px: Y(i2, q(17, 12.2)), weight: 800, color: V.down }, 1.3, 3, o3)).setWrap(Math.max(100, t2.host.inner() - J(i2, q(395, 196))));
        return;
      }
      let s3 = Hi(i2, { shrink: 1 }, { wrap: Math.max(120, t2.host.inner() - 300) });
      s3.text.text = o3, e3.add(s3.chip);
    }), this.go?.set({ busy: this.p.on });
  }
}, Vc = Object.keys(Et), Hc = { r: B.md, fill: I.gold100 }, Uc = { r: B.md, fill: `rgba(255,255,255,0)` }, Wc = { r: B.lg, fill: `#ffffff`, drop: [[2, 6, `rgba(23,36,68,0.08)`]] }, Gc = class {
  buyP = new br();
  left;
  pane;
  c;
  sig = ``;
  ph;
  list;
  stage;
  scene = null;
  shop;
  bal0;
  constructor(e2) {
    this.c = e2;
    let t2 = e2.r, n2 = this.ph = e2.narrow() && !j.short, r2 = () => new Ii(t2, { shrink: 0 }, k(`ui.hoaTinh.title`), [[`hoa-tinh-phan`, k(`ui.hoaTinh.intro`)], [`flame`, k(`ui.hoaTinh.tip`)]], n2 ? 26 : 34);
    if (n2) {
      this.left = new z(t2, { dir: `col`, align: `stretch`, gap: 6, w: e2.leftW(), shrink: 0 });
      let n3 = this.left.add(new z(t2, { dir: `row`, align: `center`, gap: 6 }));
      n3.add(Kc(t2, k(`ui.hoaTinh.burnPick`), { grow: 1, shrink: 1 })), n3.add(r2()), this.list = this.left.add(new z(t2, { dir: `col`, align: `stretch`, gap: 2 })), this.stage = this.left.add(new z(t2, { dir: `col`, align: `center`, gap: 6, pad: [4, 0, 0, 0] })), this.pane = new z(t2, { dir: `col`, align: `stretch`, gap: 4 }), this.pane.add(Kc(t2, k(`ui.hoaTinh.shop`))), this.shop = this.pane.add(new z(t2, { dir: `col`, align: `stretch`, gap: 2 }));
      return;
    }
    this.left = new z(t2, { dir: `col`, align: `stretch`, gap: 4, w: e2.leftW(), shrink: 0 }), this.left.add(Kc(t2, k(`ui.hoaTinh.burnPick`))), this.list = this.left.add(new z(t2, { dir: `col`, align: `stretch`, gap: 4 })), this.pane = new z(t2, { dir: `col`, align: `stretch`, gap: 8, grow: 1, shrink: 1 }), this.pane.add(new z(t2, { dir: `row`, justify: `end` })).add(r2()), this.stage = this.pane.add(new z(t2, { dir: `col`, align: `stretch` })), this.scene = this.stage.add(new Bo(t2, {}, { narrow: e2.narrow(), short: j.short, width: e2.rightW, compact: true })), this.bal0 = this.stage.add(new z(t2, { dir: `row`, align: `center`, justify: `center`, gap: 6, pad: [0, 0, J(t2, 14), 0] })), this.pane.add(Kc(t2, k(`ui.hoaTinh.shop`))), this.shop = this.pane.add(new zi(t2, {}, { cols: 5, gap: 8, width: e2.rightW }));
  }
  aim = null;
  focus() {
    return this.aim;
  }
  sync() {
    let e2 = this.c, t2 = e2.r, n2 = e2.st, r2 = this.ph, i2 = an(), a2 = nn(wt), o2 = M.hoaTinh?.frac ?? 0, s2 = j.short, c2 = Vc.filter((e3) => nn(e3) > 0), l2 = n2.htPick && c2.includes(n2.htPick) ? n2.htPick : c2[0] ?? null, u2 = JSON.stringify([Vc.map((e3) => nn(e3)), l2, a2, o2, Tt.map((e3, t3) => Ct(M, t3, i2)), e2.leftW(), e2.rightW(), this.buyP.on]);
    if (u2 === this.sig) return;
    this.sig = u2;
    let d2 = (e3, n3) => s2 ? t2.fs(e3 >= 30 ? `x2` : e3 >= 19 ? `md` : `xs`) : Y(t2, r2 ? n3 : e3), f2 = (e3, n3) => s2 ? Math.round(e3 * 0.6) : J(t2, r2 ? n3 : e3), p2 = this.list;
    p2.clear(), c2.length || p2.add(new vi(t2, {}, { glyph: `hoa-tinh-phan`, title: k(`ui.hoaTinh.none`), hint: k(`ui.hoaTinh.noneHint`), ...r2 && { px: [Y(t2, 14), Y(t2, 11)] } })).act.add(new U(t2, {}, { size: j.row, variant: `line`, icon: `recycle`, text: k(`ui.smith.tab.salvage`), ...r2 && { px: Y(t2, 13), iconSize: J(t2, 18), dims: { h: J(t2, 30), minW: J(t2, 104) } } }, () => {
      n2.group = `salvage`;
    }));
    for (let e3 of c2) {
      let i3 = nn(e3), a3 = e3 === l2, o3 = p2.add(new L(t2, { dir: `row`, align: `center`, gap: r2 ? 8 : 10, pad: r2 ? [3, 6] : [5, 8], ...r2 && !s2 && { minH: J(t2, 48) } }, a3 ? `ht-pick-on` : `ht-pick`, a3 ? Hc : Uc)), c3 = o3.add(new Sa(t2, {}, { size: f2(60, 40), still: true }));
      c3.item = { uid: `ht-${e3}`, id: e3, qty: i3 }, r2 || (c3.count = vn(i3));
      let u3 = o3.add(new z(t2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
      u3.add(new G(t2, {}, { px: d2(15.5, 13), weight: 800, color: V.title }, r2 ? `${P.item(e3)} ×${vn(i3)}` : P.item(e3), 1.2)), u3.add(new G(t2, {}, { px: d2(13, 11.5), weight: 500, color: V.body }, k(`ui.hoaTinh.rate`, { n: Et[e3] }), 1.2)), o3.add(new R(t2, { shrink: 0 }, { px: d2(22, 14), weight: 800, color: I.ink700 }, `›`)), o3.onTap(() => {
        n2.htPick = e3;
      });
    }
    let m2 = l2 ? Ot(l2, nn(l2), o2)?.phan ?? 0 : 0;
    if (r2) this.phoneScene(l2, m2, a2);
    else {
      let e3 = this.scene, n3 = f2(112, 58), r3 = new z(t2, { dir: `col`, align: `center`, gap: 0, shrink: 0 });
      if (r3.add(new R(t2, {}, { px: d2(25, 12), weight: 700, color: V.sub }, k(`ui.hoaTinh.have`))), r3.add(new R(t2, {}, { px: d2(62, 26), weight: 900, color: V.value }, A(a2))), e3.on.clear(), l2) {
        (this.aim = e3.on.add(new Sa(t2, {}, { size: n3, still: true }))).item = { uid: `ht-on-${l2}`, id: l2, qty: nn(l2) }, e3.label(`×${vn(nn(l2))}`, void 0, d2(44, 19));
        let i3 = new Sa(t2, {}, { size: n3, still: true });
        i3.item = { uid: `ht-to`, id: wt, qty: m2 }, e3.showTo(i3, { toLabel: `+${A(m2)}`, toColor: V.up, toPx: d2(44, 19), aside: r3 });
      } else e3.label(void 0), e3.out.clear();
      e3.shown = !!l2, this.bal0.clear(), this.bal0.shown = !l2, l2 || (this.bal0.add(new R(t2, {}, { px: d2(23, 12), weight: 700, color: V.sub }, k(`ui.hoaTinh.have`))), this.aim = this.bal0.add(new K(t2, `hoa-tinh-phan`, f2(64, 22))), this.bal0.add(new R(t2, {}, { px: d2(56, 20), weight: 900, color: V.value }, A(a2))));
    }
    e2.foot.use(l2 ? `ht|${l2}|${nn(l2)}|${o2}` : ``, (n3) => {
      let i3 = l2, a3 = nn(i3), c3 = n3.add(new U(t2, {}, { size: `lg`, variant: `gold`, icon: `flame`, text: k(`ui.hoaTinh.burnN`, { n: vn(a3) }), ...s2 ? ls(t2) : { offLive: true, px: Y(t2, r2 ? 15 : 21), iconSize: J(t2, r2 ? 20 : 28), dims: { minW: J(t2, r2 ? 147 : 298), h: J(t2, r2 ? 36 : 55) } } }, () => Di(t2.scene, ai(c3), { title: P.item(i3), item: i3, qty: a3, max: a3, confirmLabel: k(`ui.hoaTinh.burn`), danger: true, r2: { icon: `flame`, ...r2 ? { head: 42, zoom: 1.2 } : !s2 && { head: 48, zoom: 1 } }, body: (e3, t3, n4, r3) => {
        e3.add(Gi(t3, r3, k(`ui.hoaTinh.burnGet`, { n: Ot(i3, n4, o2)?.phan ?? 0, item: P.item(wt) }), V.title, { weight: 700 })), e3.add(Gi(t3, r3, k(`ui.hoaTinh.burnWarn`), V.warn));
      }, onconfirm: (t3) => {
        mr(``, `forge-ok`), F(`hoaTinh`, { npc: e2.npc, id: i3, qty: t3 }), ni();
      } })));
      s2 || (c3.lay.h = J(t2, r2 ? 36 : 55));
    });
    let h2 = this.shop;
    h2.clear(), Tt.forEach((n3, o3) => {
      let c3 = Ct(M, o3, i2), l3 = Dt(M, o3, i2), u3 = n3.give.items?.[0]?.id, f3 = u3 ? P.item(u3) : k(`ui.money.khoa`), p3 = n3.week === void 0 ? k(`ui.hoaTinh.grow`) : k(`ui.hoaTinh.left`, { n: n3.week - l3, max: n3.week }), m3 = n3.week !== void 0 && n3.week - l3 <= 0 ? V.down : V.sub, g2 = () => new ki(t2, {}, { amount: c3 ?? 0, glyph: `hoa-tinh-phan`, label: P.item(wt), size: r2 ? `md` : `lg`, have: a2, short: true, ...!s2 && { px: Y(t2, r2 ? 14 : 20), pic: J(t2, r2 ? 18 : 22) } }), _2;
      if (r2) {
        let e3 = _2 = h2.add(new z(t2, { dir: `row`, align: `center`, gap: 10, pad: [4, 2], minH: J(t2, 44) }));
        e3.add(new Ma(t2, {}, n3.give, J(t2, 40)));
        let r3 = e3.add(new z(t2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
        r3.add(new G(t2, {}, { px: Y(t2, 13), weight: 800, color: V.title }, f3, 1.2)), r3.add(new G(t2, {}, { px: Y(t2, 11), weight: 500, color: m3 }, p3, 1.2)), c3 !== null && e3.add(g2());
      } else {
        let e3 = _2 = h2.add(new L(t2, { dir: `col`, align: `stretch`, gap: s2 ? 2 : J(t2, 4), pad: s2 ? [8, 4, 8, 4] : [J(t2, 14), 4, J(t2, 12), 4] }, `ht-shelf`, Wc));
        e3.add(new z(t2, { dir: `row`, justify: `center` })).add(new Ma(t2, {}, n3.give, s2 ? 36 : J(t2, 62))), e3.add(new G(t2, {}, { px: d2(16.5, 13), weight: 800, color: V.title, align: `center` }, f3, 1.15)), e3.add(new G(t2, {}, { px: d2(14, 11), weight: 600, color: m3, align: `center` }, p3, 1.2)), c3 !== null && e3.add(new z(t2, { dir: `row`, justify: `center` })).add(g2());
      }
      c3 === null && _2.c.setAlpha(0.55), _2.onTap(() => {
        if (c3 === null) {
          ti(t2.scene, ai(_2), k(`ui.hoaTinh.capWeek`));
          return;
        }
        Di(t2.scene, ai(_2), { title: f3, ...u3 ? { item: u3 } : { icon: `ngoc-khoa` }, price: c3, glyph: `hoa-tinh-phan`, label: P.item(wt), have: a2, confirmLabel: k(`ui.hoaTinh.buy`), wide: true, blocked: a2 < c3, why: k(`ui.hoaTinh.need`, { n: A(Math.max(0, c3 - a2)) }), r2: { okInline: true, okW: 0.36, sub: () => [p3, m3], subLite: true, ...r2 ? { head: 38, zoom: 1.2 } : !s2 && { head: 46, zoom: 1 } }, body: (e3, t3, n4, i3) => {
          !s2 && a2 < c3 && e3.add(new H(t3, {}, { px: t3.fs(r2 ? `sm` : `md`), weight: 800, color: V.down, align: `center` }, 1.35, 0, k(`ui.hoaTinh.need`, { n: A(c3 - a2) }))).setWrap(i3);
        }, onconfirm: () => {
          ni(), !this.buyP.on && this.buyP.run(() => {
            mr(``, `buy`), F(`hoaTinhBuy`, { npc: e2.npc, i: o3 });
          }, { key: o3, until: () => Dt(M, o3, Date.now()) > l3 });
        } });
      });
    });
  }
  phoneScene(e2, t2, n2) {
    let r2 = this.c.r, i2 = this.stage, a2 = J(r2, 64);
    if (i2.clear(), this.aim = null, e2) {
      let n3 = i2.add(new z(r2, { dir: `row`, align: `start`, gap: 6 })), o3 = (e3, t3, i3) => {
        let o4 = n3.add(new z(r2, { dir: `col`, align: `center`, gap: 2 })), s2 = o4.add(new zo(r2)).add(new Sa(r2, {}, { size: a2, still: true }));
        s2.item = { uid: `ht-p-${e3}`, id: e3, qty: 1 }, this.aim ??= s2, o4.add(new R(r2, {}, { px: Y(r2, 19), weight: 900, color: i3 }, t3));
      };
      o3(e2, `×${vn(nn(e2))}`, V.title), n3.add(new z(r2, { h: a2, dir: `col`, justify: `center` })).add(new Vo(r2, { w: J(r2, 30), h: J(r2, 22) }, `right`, `fat`)), o3(wt, `+${A(t2)}`, V.up);
    }
    let o2 = i2.add(new z(r2, { dir: `row`, align: `center`, gap: 6 }));
    o2.add(new R(r2, {}, { px: Y(r2, 12), weight: 700, color: V.sub }, k(`ui.hoaTinh.have`))), o2.add(new K(r2, `hoa-tinh-phan`, J(r2, 22))), o2.add(new R(r2, {}, { px: Y(r2, 26), weight: 900, color: V.value }, A(n2)));
  }
}, Kc = (e2, t2, n2 = {}) => new G(e2, n2, { px: j.short ? e2.fs(`lg`) : Y(e2, j.narrow ? 13.5 : 21), weight: 800, color: V.title }, t2, 1.3), qc = class {
  left;
  pane;
  signature = ``;
  contest = false;
  focusOpen = false;
  focusNode = null;
  lastMade;
  c;
  constructor(e2) {
    this.c = e2, this.left = new z(e2.r, { dir: `col`, align: `stretch`, gap: 6, w: e2.leftW(), shrink: 0 }), this.pane = new z(e2.r, { dir: `col`, align: `stretch`, gap: 6, grow: 1, shrink: 1 });
  }
  focus() {
    return this.focusNode;
  }
  sync() {
    let { r: e2, st: t2, foot: n2, npc: r2, leftW: i2, rightW: a2, narrow: o2 } = this.c, s2 = er(`smith`);
    s2 || (this.contest = false);
    let c2 = this.contest ? s2 : void 0, u2 = xn(M), d2 = M.smithCrafted ?? 0, p2 = ae(u2), m2 = M.legacyGearSlots, h2 = c2 ? p2 : Math.min(t2.tier ?? 1 / 0, p2), g2 = M.sect && ce(h2, t2.slot, M.sect, u2, m2), _2 = !c2 && d2 >= 10 ? t2.batch : 1, y2 = d2 >= 30 && g2 && t2.stat && g2.keys.includes(t2.stat) ? t2.stat : void 0, b2 = (e3) => P.mod(e3) + (pe[e3] && g2 && g2.keys.some((t3) => !pe[t3] && fe[t3] === fe[e3]) ? ` (%)` : ``), S2 = g2 ? [[se, nn(se), g2.essence * _2]] : [], C2 = c2 ? (M.inventory ?? []).reduce((e3, t3) => e3 + (t3.id === `hoaTuy` && t3.bound ? t3.qty : 0), 0) : 0;
    (y2 || c2) && S2.push([v, c2 ? C2 : nn(v), _2]);
    let w2 = g2 ? g2.fee * _2 : null, T2 = c2 && !C2 ? k(`msg.profession.boundEmber`) : us(S2, w2), E2 = false;
    if (g2 && !T2) {
      let e3 = we(M.inventory ?? []);
      for (let [t3, , n3] of S2) c2 && t3 === `hoaTuy` ? Te(e3, t3, n3, true) : We(e3, t3, n3);
      E2 = e3.length + _2 > Je(M, St(dr.wallet.topupVnd).bagSlots);
    }
    let D2 = Ga() || _r(`smithCraft`), ee2 = Math.max(1, f(t2.slot, u2, m2) ? 0 : te[t2.slot]), O2 = D2 || (c2 ? Xn(`smith`, c2.left) : ``) || (g2 ? `` : k(`ui.soon.at`, { level: P.level(ee2) })) || T2 || (E2 ? k(`ui.smith.craft.why.bag`) : ``), ne2 = t2.smithing.on, re2 = JSON.stringify([t2.slot, h2, u2, d2, _2, y2, M.sect, S2, w2, O2, ne2, s2?.order.round, s2?.order.day, s2?.left, c2?.state, this.contest, this.focusOpen, M.legacyGearSlots, t2.made.map((e3) => e3.uid), i2(), a2()]);
    if (re2 === this.signature) return;
    this.signature = re2, this.left.clear(), this.pane.clear(), this.focusNode = null;
    let ie2 = Math.max(36, (j.short ? 36 : 42) / e2.k), le2 = Math.max(28, (j.short ? 32 : 38) / e2.k), de2 = Math.max(6, (j.touch ? 11 : 8) / e2.k);
    this.left.lay.gap = de2;
    let me2 = this.left.add(new z(e2, { dir: `row`, align: `center`, justify: `between`, gap: 6 }));
    me2.add(as(e2, P.slot(t2.slot), { grow: 1, shrink: 1 }, i2() - 40)), me2.add(new Ii(e2, {}, k(`ui.smith.tab.craft`), () => [k(`ui.smith.craft.bound`), k(`ui.smith.craft.batchAt`, { n: 10 }), k(`ui.smith.craft.focusAt`, { n: 30 })]));
    let he2 = Math.max(42, (j.short ? 36 : 40) / e2.k);
    this.left.add(new Uo(e2, {}, { width: i2, gap: 5, fit: Wo(he2, 5), make: (t3) => new Sa(e2, {}, { size: t3, k: 1, still: true }) })).sync(ue.length, (e3, n3) => {
      let r3 = ue[n3], i3 = r3 === `weapon` ? `wp_${M.sect}_${h2}` : `${r3}_${h2}`, a3 = !f(r3, u2, m2);
      e3.item = { id: i3, uid: `smith-slot-${r3}`, qty: 1 }, e3.selected = r3 === t2.slot, e3.dim = a3, e3.mark = a3 ? `padlock` : ``, ne2 || e3.onTap(() => {
        t2.slot !== r3 && (t2.slot = r3, t2.stat = void 0, t2.made = [], this.focusOpen = false, this.sync());
      });
    });
    let ge2 = this.left.add(new Ca(e2, {}, { width: i2, gap: j.short ? 7 / e2.k : 6, rowGap: de2 }));
    if (c2) ge2.add(as(e2, k(`ui.smith.craft.tierN`, { n: h2 })));
    else {
      let n3 = ge2.add(new Wa(e2, {}, { options: Array.from({ length: p2 }, (e3, t3) => [String(p2 - t3), k(`ui.smith.craft.tierN`, { n: p2 - t3 })]), value: String(h2) }, (e3) => {
        Number(e3) !== h2 && (t2.tier = Number(e3), t2.stat = void 0, t2.made = [], this.focusOpen = false, this.sync());
      }));
      ne2 && (n3.onTap(() => {
      }), n3.c.setAlpha(0.7));
    }
    if (!c2 && d2 >= 10) {
      let n3 = ge2.add(new z(e2, { dir: `row`, align: `center`, gap: (j.touch ? 10 : 6) / e2.k })), r3 = (j.short ? 28 : 32) / e2.k;
      for (let i3 of [1, 3]) n3.add(new _i(e2, { minW: r3 }, { size: `sm`, text: `×${i3}`, on: _2 === i3, disabled: ne2 }, () => {
        t2.batch = i3, this.sync();
      }));
    }
    let _e2 = this.left.add(new Ca(e2, {}, { width: i2, gap: 6, rowGap: de2 })), ve2 = x(`smith`, d2);
    if (d2 >= 30 && g2 && _e2.add(new U(e2, {}, { size: `sm`, variant: `line`, icon: `cog`, selected: this.focusOpen || !!y2, disabled: ne2, text: y2 ? b2(y2) : k(`ui.smith.craft.random`) }, () => {
      this.focusOpen = !this.focusOpen, this.sync();
    })), _e2.add(new U(e2, {}, { size: `sm`, variant: `line`, icon: `trophy`, text: `${A(Math.min(d2, ve2.at))}/${A(ve2.at)}` }, () => pn(`smith`))), s2 && _e2.add(new U(e2, {}, { size: `sm`, variant: `line`, selected: this.contest, disabled: ne2, text: `${k(`ui.profession.enter`)} · ${A(s2.left)}/3` }, () => {
      this.contest = !this.contest, this.focusOpen = false, t2.made = [], this.sync();
    })), this.focusOpen && !ne2 && d2 >= 30 && g2) {
      this.left.add(as(e2, k(`ui.smith.craft.focus`)));
      let n3 = this.left.add(new Ca(e2, {}, { width: i2, gap: 6, rowGap: de2 }));
      for (let r3 of [void 0, ...g2.keys]) n3.add(new _i(e2, { minW: ie2, minH: le2 }, { size: `sm`, text: r3 ? b2(r3) : k(`ui.smith.craft.random`), on: r3 === y2 }, () => {
        t2.stat = r3, this.focusOpen = false, t2.made = [], this.sync();
      }));
    }
    if (g2) {
      let n3 = t2.made[0]?.id === g2.id ? t2.made : [], r3 = n3[0], s3 = !o2() && !j.short;
      r3 ? this.pane.add(ps(e2, r3)) : this.pane.add(as(e2, P.item(g2.id), {}, a2())).style({ px: e2.fs(`lg`) });
      let c3 = this.pane.add(new Bo(e2, s3 ? { minH: 208, gap: 16 } : {}, { compact: true, tight: j.short, narrow: o2(), short: j.short, width: a2 })), u3 = c3.on.add(new Sa(e2, {}, { size: s3 ? 94 : j.short ? 60 : 66, compare: false }));
      if (u3.item = r3 ?? { id: g2.id, uid: `smith-preview`, qty: 1, bound: true }, this.focusNode = u3, c3.hot = ne2, r3) {
        if (c3.out.add(as(e2, k(`ui.smith.craft.made`), {}, a2() - u3.lay.w)), n3.length > 1) {
          let t3 = c3.out.add(new z(e2, { dir: `row`, align: `center`, gap: 5 }));
          for (let r4 of n3.slice(1)) t3.add(new Sa(e2, {}, { size: j.dev === `phone` ? 40 : 46, compare: false })).item = r4;
        }
        if (r3.uid !== this.lastMade) {
          this.lastMade = r3.uid;
          let e3 = Math.max(...n3.map((e4) => e4.q ?? 0));
          requestAnimationFrame(() => {
            c3.c.active && c3.play({ ok: true, n: 0, ...e3 >= 4 && { wave: l(e3).color } });
          });
        }
      } else {
        let t3 = Math.max(120, a2() - (j.short ? 116 : o2() ? 142 : 206));
        c3.out.add(fs(e2, t3, oe.map((e3, t4) => `${P.rarity(t4 + 1)} ${A(e3)}%`).join(` · `), V.body, { px: e2.fs(s3 ? `md` : `sm`), weight: 700 })), c3.out.add(new Lo(e2, { h: 8, maxW: t3 }, oe.map((e3, t4) => [e3 / 100, l(t4 + 1).color])));
      }
      (s3 ? this.left : this.pane).add(ms(e2, s3 ? i2() : a2(), S2, w2, { cap: 1, total: 2, first: (e3) => e3 === `taiTaoTinh` ? [{ label: k(`ui.smith.tab.salvage`), run: () => {
        t2.group = `salvage`;
      } }] : [{ label: k(`ui.phongLo.name`), run: () => {
        N.vaultAim = `phongLo`, ba({ npc: `vault` });
      } }] }));
    } else this.pane.add(fs(e2, a2(), O2, V.sub));
    let ye2 = T2 || (c2 ? k(`ui.profession.enterPoints`, { n: xt(c2.state, c2.order, t2.slot).points }) : _2 === 1 ? k(`ui.smith.craft.go`) : k(`ui.smith.craft.batch`, { n: _2 })), be2 = t2.slot;
    n2.use(JSON.stringify([`smith-craft`, O2, ne2, g2?.id || ``, _2, y2, ye2, c2?.order]), (n3) => {
      n3.add(new U(e2, {}, { size: `lg`, variant: `gold`, icon: `anvil-impact`, text: ye2, ...ls(e2), disabled: !!O2, reason: O2, busy: ne2 }, () => {
        !g2 || O2 || ne2 || D2 || (t2.made = [], this.focusOpen = false, jc(t2, (e3) => F(`smithCraft`, { npc: r2, slot: be2, tier: h2, n: _2, ...y2 && { key: y2 }, at: e3, ...c2 && { order: c2.order } }), (e3) => {
          t2.made = e3, e3.length && Ut.sfx(`forge-ok`);
        }), this.sync());
      }));
    }), n2.risk(D2 || (E2 ? O2 : ``));
  }
}, Jc = class {
  node;
  signature = ``;
  focusNode = null;
  c;
  constructor(e2) {
    this.c = e2, this.node = new z(e2.r, { dir: `col`, align: `stretch`, gap: 7, grow: 1 });
  }
  focus() {
    return this.focusNode;
  }
  sync(e2) {
    let { r: t2, st: n2, foot: r2, npc: i2, rightW: a2, narrow: o2 } = this.c, s2 = hr(), c2 = o2(), l2 = c2 ? [...ir(), ...s2] : [], u2 = e2 ? s2.flatMap((t3) => {
      let n3 = (e2.aff ?? []).flatMap(([n4]) => {
        let r3 = le(t3, e2, n4, M.rfPend?.uid);
        return r3 ? [{ key: n4, ...r3 }] : [];
      });
      return n3.length ? [{ item: t3, lines: n3 }] : [];
    }) : [], d2 = u2.find((e3) => e3.item.uid === n2.donor) ?? u2[0], f2 = d2?.lines.find((e3) => e3.key === n2.transferStat) ?? d2?.lines[0], p2 = f2 ? [[se, nn(se), f2.essence]] : [], m2 = us(p2, null), h2 = Ga() || _r(`smithTransfer`), _2 = h2 || m2 || (f2 ? `` : k(`ui.smith.transfer.none`)), v2 = !!(e2 && d2 && f2 && !e2.bound && (d2.item.bound || We(we(M.inventory ?? []), `taiTaoTinh`, f2.essence, false) > 0)), y2 = n2.smithing.on, x2 = JSON.stringify([e2, u2, d2?.item.uid, f2?.key, p2, _2, v2, y2, n2.transferred, a2(), l2.map((e3) => e3.uid)]);
    if (x2 === this.signature) return;
    this.signature = x2;
    let S2 = this.node;
    S2.clear(), this.focusNode = null;
    let C2 = (e3, n3, r3, i3, a3) => {
      if (r3.length < 2) return;
      let o3 = e3.add(new U(t2, { shrink: 0 }, { size: j.row, variant: `line`, icon: `cycle`, text: k(`ui.smith.transfer.change`), disabled: y2 }, () => {
        let e4 = ui(t2.scene, 360) - 28;
        li(t2.scene, ai(o3), (t3, o4, s3) => {
          t3.add(as(s3, n3)), t3.add(new Rs(s3, () => e4)).fill(r3, (e5) => ({ selected: e5.uid === i3, compare: false, noPin: true, onselect: () => {
            a3(e5), ni();
          } }));
        }, { width: 360 });
      }));
    };
    if (e2) {
      S2.add(as(t2, k(`ui.smith.transfer.target`)));
      let r3 = S2.add(new z(t2, { dir: `row`, align: `center`, gap: 8 })), i3 = r3.add(new Sa(t2, {}, { size: 52, compare: false }));
      i3.item = e2, this.focusNode = i3, r3.add(new z(t2, { dir: `col`, grow: 1, shrink: 1, w: 0 })).add(ps(t2, e2)), c2 && C2(r3, k(`ui.smith.transfer.target`), l2, e2.uid, (e3) => {
        n2.pick = e3.uid, n2.donor = null, n2.transferStat = void 0, n2.transferred = null;
      });
    }
    if (e2 && n2.transferred === e2.uid && S2.add(fs(t2, a2(), k(`ui.smith.transfer.done`), V.up)), !e2 || !d2 || !f2) {
      S2.add(fs(t2, a2(), k(`ui.smith.transfer.none`), V.sub)), r2.use(``, () => {
      });
      return;
    }
    S2.add(as(t2, k(`ui.smith.transfer.donor`)));
    let w2 = (e3) => {
      n2.donor = e3.uid, n2.transferStat = void 0, n2.transferred = null;
    };
    if (c2) {
      let e3 = S2.add(new z(t2, { dir: `row`, align: `center`, gap: 8 }));
      e3.add(new Sa(t2, {}, { size: 42, compare: false })).item = d2.item, e3.add(new z(t2, { dir: `col`, grow: 1, shrink: 1, w: 0 })).add(ps(t2, d2.item)), C2(e3, k(`ui.smith.transfer.donor`), u2.map((e4) => e4.item), d2.item.uid, w2);
    } else Ls(this.c, S2, a2, hs()).fill(u2.map((e3) => e3.item), (e3) => ({ selected: e3.uid === d2.item.uid, compare: false, onselect: () => w2(e3) })), S2.add(ps(t2, d2.item));
    d2.lines.length > 1 && S2.add(new Wa(t2, {}, { options: d2.lines.map((e3) => [e3.key, Sr(e3.key)]), value: f2.key }, (e3) => {
      n2.transferStat = e3, n2.transferred = null;
    }));
    let T2 = g[e2.id]?.slot;
    S2.add(_s(t2, `sparkles`, Sr(f2.key), Tr(f2.key, b(T2, f2.before)), Tr(f2.key, b(T2, f2.after)))), S2.add(ms(t2, a2(), p2, null, { cap: 1, first: (e3) => e3 === `taiTaoTinh` ? [{ label: k(`ui.smith.tab.salvage`), run: () => {
      n2.group = `salvage`;
    } }] : void 0 })), v2 && S2.add(fs(t2, a2(), k(`ui.smith.transfer.bind`), V.warn));
    let E2 = k(`ui.smith.transfer.confirm`, { item: P.item(d2.item.id) }) + (v2 ? ` ` + k(`ui.smith.transfer.bind`) : ``);
    r2.use(JSON.stringify([`smith-transfer`, e2.uid, d2.item.uid, f2, _2, y2, v2]), (a3) => {
      a3.add(new gi(t2, {}, { size: `lg`, variant: `gold`, icon: `recycle`, text: m2 || k(`ui.smith.tab.transfer`), ...ls(t2), confirm: E2, reason: _2, disabled: !!_2, busy: y2, armHint: (e3) => {
        r2.risk(e3 ? E2 : ``, V.warn);
      } }, () => {
        _2 || y2 || Ga() || (n2.transferred = null, jc(n2, (t3) => F(`smithTransfer`, { npc: i2, from: d2.item.uid, to: e2.uid, key: f2.key, before: f2.before, after: f2.after, at: t3 }), () => {
          n2.transferred = e2.uid, n2.donor = null, n2.transferStat = void 0, Ut.sfx(`forge-ok`);
        }));
      }));
    }), h2 && r2.risk(h2);
  }
};
function Yc(e2, t2, n2, r2 = {}) {
  let i2 = new Xc(e2, t2, n2, r2);
  e2.watch(() => i2.sync());
}
var Xc = class {
  c;
  cols;
  tabs;
  key = ``;
  tabSizeKey = ``;
  sizedTab;
  view = null;
  constructor(e2, t2, n2, r2) {
    let i2 = e2.root, a2 = Ac(), o2 = e2.foot.add(new Es(i2, () => e2.inner()));
    Is(e2.inner()), e2.onDispose(() => {
      a2.upgrading.done(), a2.picking.done(), a2.smithing.done();
    }), Object.assign(a2, Object.fromEntries(Object.entries(r2).filter(([, e3]) => e3))), o2.shown = false;
    let s2 = () => j.narrow && !j.short || e2.inner() <= 560, c2 = () => s2() ? e2.inner() : j.short && a2.group === `craft` ? Math.max(Ds(), 180 / i2.k) : Ds();
    this.c = { host: e2, r: i2, npc: n2, st: a2, foot: o2, narrow: s2, leftW: c2, rightW: () => s2() ? e2.inner() : cs() ? e2.inner() - c2() - 2 * gs(a2.group) - 1.5 : e2.inner() - c2() - gs() };
    let l2 = t2.add(new z(i2, { dir: `col`, align: `stretch`, gap: cs() ? J(i2, q(10, 6)) : 10 }));
    this.tabs = l2.add(new hi(i2, {}, { items: Kn(), value: a2.group, ...cs() && { rule: false, fill: ds() } }, (e3) => {
      a2.group = e3;
    })), this.cols = l2.add(new z(i2, { dir: s2() ? `col` : `row`, align: `stretch`, gap: s2() ? 10 : gs() }));
  }
  tabFit() {
    if (!cs()) return;
    let e2 = this.c.r, t2 = this.tabs.kids[0]?.content?.kids ?? [], n2 = J(e2, q(34, 30)), r2 = Y(e2, q(14, 11.2)), i2 = J(e2, q(6.5, 4.5)), a2 = [J(e2, q(11, 5)), J(e2, q(13.5, 5)), J(e2, q(8, 3.5)), J(e2, q(25, 15))], o2 = [n2, r2, i2, ...a2].join(`|`);
    if (o2 !== this.tabSizeKey || t2[0] !== this.sizedTab) {
      this.tabSizeKey = o2, this.sizedTab = t2[0], this.tabs.gapX = i2;
      for (let i3 of t2) i3.lay.minH !== n2 && (i3.lay.minH = n2, e2.dirty()), i3.tx?.style({ px: r2 }), i3.fitMau?.(...a2);
    }
  }
  zKey = 0;
  sync() {
    let e2 = this.c, t2 = e2.st;
    Is(e2.host.inner()) && this.zKey++, this.tabFit();
    let r2 = cs() && !e2.narrow() && (t2.group === `up` || t2.group === `salvage` || t2.group === `socket` && t2.gem === `socket`) ? Math.max(0, e2.host.bodyMax(this.cols) - 1) : void 0;
    this.cols.lay.minH !== r2 && (this.cols.lay.minH = r2, e2.r.dirty());
    let i2 = ir(), a2 = hr(), o2 = [...i2, ...a2], s2 = o2.find((e3) => e3.uid === t2.pick) ?? o2[0] ?? null, c2 = `${this.zKey}|${t2.group}|${t2.group === `up` ? t2.up : ``}|${t2.group === `socket` ? t2.gem : ``}|${t2.group === `salvage` ? !!a2.length : ``}|${s2 ? `c` : ``}|${s2?.uid ?? ``}`;
    c2 !== this.key && (this.key = c2, n(() => this.build(s2, a2))), this.view?.sync();
  }
  build(e2, t2) {
    let n2 = this.c, r2 = n2.st, i2 = n2.r, a2 = this.cols;
    a2.clear(), this.view = null, new Ts(i2, a2, () => this.view?.focus?.()), n2.foot.use(``, () => {
    }), n2.narrow() || (a2.lay.gap = gs(r2.group)), n2.foot.lay.pad = cs() && !n2.narrow() && r2.group === `salvage` ? [0, 0, J(i2, 16), 0] : void 0;
    let o2 = () => {
      let e3 = Vn(Rn(r2.group, r2.up, r2.gem), this.chosen());
      return e3 && { ...e3, go: () => {
        r2.group = e3.group, e3.group === `up` ? r2.up = e3.sub : r2.gem = e3.sub;
      } };
    };
    if (r2.group === `hoaTinh`) {
      let e3 = new Gc(n2);
      a2.add(e3.left), this.vline(), a2.add(e3.pane), this.view = e3;
      return;
    }
    if (r2.group === `craft`) {
      let e3 = new qc(n2);
      a2.add(e3.left), this.vline(), a2.add(e3.pane), this.view = e3;
      return;
    }
    if (r2.group === `salvage`) {
      let e3 = new Bc(n2, t2.length > 0);
      e3.empty ? a2.add(e3.empty) : (a2.add(e3.left), this.vline(), a2.add(e3.pane)), this.view = { sync: () => e3.sync(hr()), focus: () => e3.focus() };
      return;
    }
    if (!e2) {
      a2.add(new vi(i2, { grow: 1 }, { glyph: `anvil-impact`, title: k(`ui.smith.noGear`), hint: k(`ui.smith.noGearHint`) })).act.add(new U(i2, {}, { size: j.ctl, variant: `line`, icon: `crossed-swords`, text: k(`ui.smith.goHunt`) }, () => mn(`bosses`, true)));
      return;
    }
    let s2 = !n2.narrow(), c2 = cs() && (r2.group === `up` && r2.up !== `transfer` || r2.group === `socket` && r2.gem === `socket`) ? new bs(i2, !s2) : null, l2 = n2.narrow() && r2.group === `up` && r2.up === `transfer` || r2.group === `socket` && r2.gem === `fuse` ? null : this.pickColumn(s2 ? c2 : null);
    if (l2 && (a2.add(l2.node), this.vline()), r2.group === `socket`) {
      let e3 = new Rc(n2, r2.gem, o2, c2);
      e3.left && (a2.add(e3.left), this.vline()), a2.add(e3.pane), this.view = { sync: () => {
        l2?.sync(), e3.sync(this.chosen());
      }, focus: () => e3.focus() };
      return;
    }
    let u2 = cs(), d2 = a2.add(new z(i2, { dir: `col`, align: `stretch`, gap: u2 ? J(i2, q(10, 6)) : 6, grow: 1, shrink: 1 })), f2 = d2.add(new z(i2, { dir: `row`, align: `center`, gap: 6, ...u2 && { pad: [J(i2, q(0, 3)), 0, 0, 0] } }));
    if (f2.add(new ji(i2, { grow: 1, shrink: 1, ...u2 && { gap: J(i2, q(7, 3.5)) } }, Yn().map(([e3, t3, n3]) => [e3, t3, n3.icon]), r2.up, (e3) => {
      r2.up = e3;
    }, { size: `sm`, wrap: !j.short, scroll: j.short, ...u2 && { fit: { px: Y(i2, q(14, 10.5)), h: J(i2, q(34, 28)), pad: J(i2, q(8.5, 3.5)), gap: J(i2, q(6, 2.5)), icon: J(i2, q(24, 14.4)) } } })), r2.up === `transfer`) {
      let e3 = new Jc(n2);
      d2.add(e3.node), this.view = { sync: () => {
        l2?.sync(), e3.sync(this.chosen());
      }, focus: () => e3.focus() };
      return;
    }
    let p2 = f2.add(new z(i2, { shrink: 0, ...j.dev === `phone` ? { w: Math.ceil(40 * Hr() / i2.k), dir: `col`, align: `center` } : {} })), m2 = j.short, h2 = m2 ? f2.add(new z(i2, { dir: `row`, align: `center`, grow: 1, shrink: 1, justify: `end` })) : d2.add(new z(i2, { dir: `col`, align: `stretch` }));
    m2 && (f2.kids.splice(f2.kids.indexOf(h2), 1), f2.kids.splice(f2.kids.indexOf(p2), 0, h2));
    let g2 = c2 && s2 ? new Es(i2, () => n2.rightW()) : null, _2 = new Mc(g2 ? { ...n2, foot: g2 } : n2, r2.up, { ondrop: (e3) => this.dropOn(e3), next: o2, onpick: (e3) => {
      r2.pick = e3;
    }, ...c2 && { have: c2 } });
    d2.add(_2.node);
    let v2 = r2.up === `enhance` ? new Ic(n2) : null;
    v2 && d2.add(v2.node), c2 && !s2 && d2.add(c2), g2 && (d2.add(g2), Object.assign(g2.lay, { justify: `end`, pad: [0, 0, J(i2, 36), 0] }), g2.shown = false);
    let y2 = ``, b2 = ``;
    this.view = { focus: () => _2.focus(), sync: () => {
      let e3 = this.chosen();
      if (l2?.sync(), !e3) return;
      let t3 = Zn(r2.up, e3), a3 = JSON.stringify(t3);
      a3 !== y2 && (y2 = a3, p2.clear(), p2.add(new Ii(i2, {}, Yn().find(([e4]) => e4 === r2.up)?.[1] ?? ``, t3, u2 ? J(i2, q(33, 19.5)) : n2.narrow() ? 22 : 26)));
      let o3 = JSON.stringify([Bn(e3), lr(e3), e3.q]);
      o3 !== b2 && (b2 = o3, h2.clear(), h2.add(m2 ? Os(i2, e3) : ps(i2, e3))), _2.sync(e3), v2?.sync(e3, [...ir(), ...hr()]);
    } };
  }
  vline() {
    this.c.narrow() || this.cols.add(new L(this.c.r, { w: 1.5, shrink: 0 }, `smith-vline`, { r: 0, fill: [[0, `rgba(213,220,232,0)`], [0.06, `#d5dce8`], [0.94, `#d5dce8`], [1, `rgba(213,220,232,0)`]] }));
  }
  chosen() {
    let e2 = [...ir(), ...hr()];
    return e2.find((e3) => e3.uid === this.c.st.pick) ?? e2[0] ?? null;
  }
  dropOn(e2) {
    let [t2, n2] = e2.split(`:`), r2 = t2 === `item` ? n2 : t2 === `equip` ? M.equipment?.[n2]?.uid : void 0;
    r2 && [...ir(), ...hr()].some((e3) => e3.uid === r2) && (this.c.st.pick = r2);
  }
  pickColumn(e2 = null) {
    let t2 = this.c, n2 = t2.st, r2 = t2.r, i2 = t2.leftW, a2 = hs(), o2 = new z(r2, { dir: `col`, align: `stretch`, gap: cs() ? J(r2, q(7, 4)) : 6, w: i2(), shrink: 0 }), s2 = o2.add(as(r2, k(`ui.smith.worn`))), c2 = o2.add(new Rs(r2, i2, a2));
    cs() && !t2.narrow() && o2.add(new z(r2, { h: 0 }));
    let l2 = o2.add(as(r2, ``)), u2 = o2.add(new hi(r2, {}, { items: [[`all`, k(`ui.smith.fAll`), { icon: `checklist` }], [`can`, k(`ui.smith.fCan`), { icon: `check-mark` }]], value: n2.only, variant: `seg` }, (e3) => {
      n2.only = e3;
    })), d2 = Ls(t2, o2, i2, a2);
    e2 && (o2.add(new z(r2, { h: J(r2, 31) })), o2.add(e2));
    let f2 = n2.pick;
    return { node: o2, sync: () => {
      let e3 = Rn(n2.group, n2.up, n2.gem), r3 = ir(), i3 = hr(), a3 = [...r3, ...i3], o3 = a3.find((e4) => e4.uid === n2.pick) ?? a3[0] ?? null, p2 = i3.length > 12, m2 = p2 && n2.only === `can` ? i3.filter((t3) => !wn(e3, t3)) : i3, h2 = (t3) => ({ selected: o3?.uid === t3.uid, off: !!wn(e3, t3), drag: `item:${t3.uid}`, onselect: () => {
        n2.pick = t3.uid;
      } });
      s2.shown = c2.shown = r3.length > 0, c2.fill(r3, h2), l2.shown = d2.shown = i3.length > 0, l2.text = k(`ui.smith.bagN`, { n: i3.length }), u2.shown = p2, u2.value = n2.only, d2.fill(m2, h2);
      let g2 = f2 ? [...c2.cells, ...d2.cells].find((e4) => e4.item?.uid === f2) : void 0;
      g2 && (f2 = null, t2.host.scene.events.once(kc.Scenes.Events.POST_UPDATE, () => oi(g2, true)));
    } };
  }
};
function Zc(e2, t2) {
  let n2 = new bl(e2, t2);
  e2.watch(() => n2.sync()), e2.onDispose(() => n2.expanding.done());
}
function bankHelp(e2, t2, n2, r2) {
  let i2 = new Ii(e2, {}, t2, n2, r2);
  if (!j.touch || !j.short) return i2;
  let a2 = Math.ceil(44 * Hr() / e2.k), o2 = new z(e2, { w: a2, h: a2, shrink: 0, dir: `row`, align: `center`, justify: `center` });
  return o2.add(i2), o2;
}
var Qc = () => j.dev === `desktop` || j.dev === `laptop`, $c = () => j.dev === `phone` && !j.short, el = () => Qc() || $c(), Z = (e2, t2) => Nr(e2, t2) ?? ($c() ? Wi(t2, e2) / cn() : t2), tl = (e2, t2) => Pr(t2, e2) ?? ($c() ? t2 * Fr() / sn() : j.short ? t2 * Fr() * e2.tz : t2 * e2.k) * Mr(t2), nl = (e2, t2) => $c() ? t2 : e2, rl = `#0d1433`, il = 57, al = 6.6, ol = 4, sl = 279, cl = 2, ll = 8.7, ul = 42, dl = (e2, t2, n2, r2) => {
  if (!$c() || !r2) return Wo(t2, n2)(e2);
  let i2 = Ho(Math.max(t2, Z(r2, 42)), n2)(e2);
  return ul = Math.floor(Math.min(i2.size, Math.max(t2, Z(r2, 42) * 1.15)) * 100) / 100, { cols: i2.cols, size: ul };
}, fl = (e2) => Math.max(j.short ? 40 : Qc() ? il : $c() ? ul : qr.bag, j.touch && e2 ? Math.ceil(44 * Hr() / e2.k / pl()) : 0), pl = () => $c() ? 1 : Kr(), ml = (e2) => fl(e2) * pl(), hl = (e2) => Qc() ? al : $c() ? Z(e2, cl) : 3, gl = (e2) => Qc() ? ol : $c() ? Z(e2, cl) : 3, _l = class {
  node;
  btns;
  grid;
  bar;
  n;
  full = null;
  cap = null;
  constructor(e2, t2, n2, r2, i2, a2, o2 = {}) {
    let s2 = Qc(), c2 = el() && !r2;
    this.node = new z(e2, { dir: `col`, align: `stretch`, gap: c2 ? 0 : s2 ? 4.5 : 4 });
    let l2 = $c() ? Z(e2, 26.7) : 0, u2 = this.node.add(new z(e2, { dir: `row`, align: `center`, justify: `between`, gap: 4, ...l2 ? { h: l2 } : { minH: s2 ? 33 : 28 } }));
    u2.add(n2), this.btns = u2.add(new z(e2, { dir: `row`, align: `center`, gap: s2 ? 7 : $c() ? Z(e2, 7) : 3, ...l2 ? { h: l2 } : {} })), r2 && (n2.shown = false, this.btns.lay.grow = 1), c2 && this.node.add(new z(e2, { h: 3.75 }));
    let d2 = this.node.add(new z(e2, { dir: `row`, align: `center`, gap: s2 ? 10 : 8, ...c2 ? { h: 16 } : {} }));
    this.n = d2.add(new R(e2, {}, { px: s2 ? tl(e2, 20) : j.touch ? e2.fs(`sm`) : Ri(e2, 17), weight: 800, color: rl }, ``)), this.bar = d2.add(new Ia(e2, { w: c2 ? o2.rail ?? 150 : j.touch ? 96 : 150 }, j.narrow ? 8 : 11)), c2 && o2.full && (this.full = d2.add(new R(e2, { pad: [0, 0, 0, 3] }, { px: tl(e2, 20), weight: 800, color: V.down }, k(`ui.bank.full`))), this.full.shown = false), d2.shown = !r2, c2 && this.node.add(new z(e2, { h: 16.5 }));
    let f2 = ml(e2), p2 = hl(e2), m2 = gl(e2), h2 = (n3) => n3.add(new Uo(e2, {}, { width: t2, fit: (t3) => dl(t3, f2, p2, e2), gap: p2, rowGap: m2, center: i2, make: (t3) => new z(e2, { w: t3, h: t3 }) }));
    if (r2) this.grid = h2(this.node);
    else {
      let t3 = this.node.add(new si(e2, {}, { ...s2 ? { fade: false, bar: false } : {}, max: () => {
        let e3 = Math.max(0, Math.min(j.dev === `tablet` ? 520 : 320, a2() - u2.mh - d2.mh - 2 * (this.node.lay.gap ?? 0), this.cap?.() ?? 1 / 0));
        return s2 ? Math.min(sl, Math.max(f2, a2() - u2.mh - d2.mh - 3.75 - 16.5)) : e3;
      } }));
      o2.gridPad && (t3.content.lay.pad = [0, 0, 0, o2.gridPad]), this.grid = h2(t3.content);
    }
  }
  use(e2, t2, n2, r2 = false) {
    this.bar.value = t2 ? e2 / t2 : 0, this.bar.fill = n2 ? [I.rose200, I.danger] : r2 ? [I.gold300, I.warn] : [I.gold200, I.gold400], this.n.text = `${e2}/${t2}`, this.full && (this.full.shown = n2);
  }
}, vl = class extends z {
  constructor(e2) {
    super(e2, { dir: `col`, align: `stretch` });
  }
  intrinsic() {
    for (let e3 of this.kids) e3.measure();
    let [e2] = super.intrinsic();
    return [e2, Math.max(0, ...this.kids.map((e3) => e3.mh))];
  }
}, yl = class extends z {
  btn;
  inner;
  title;
  amt;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { w: t2, h: n2, shrink: 0 }), this.btn = this.add(new U(e2, { abs: { x: 0, y: 0 }, w: t2, h: n2, minW: t2 }, { variant: `gold`, text: ` `, rect: true }, i2)), this.inner = this.add(new z(e2, { abs: { x: 0, y: 0 }, w: t2, h: n2, dir: `col`, align: `center`, justify: `center`, gap: Z(e2, nl(2, 1)), pad: [0, 0, Z(e2, nl(5, 3)), 0] })), this.title = this.inner.add(new R(e2, {}, { px: r2.px, weight: 800, color: I.navy900 }, ``));
    let a2 = this.inner.add(new z(e2, { dir: `row`, align: `center`, gap: r2.gap }));
    a2.add(new K(e2, `gems`, r2.ic)), this.amt = a2.add(new R(e2, {}, { px: r2.npx, weight: 800, color: I.navy900 }, ``));
  }
  set(e2, t2, n2, r2) {
    this.title.text !== e2 && (this.title.text = e2);
    let i2 = yn(t2);
    this.amt.text !== i2 && (this.amt.text = i2), this.amt.style({ color: n2 ? I.danger : I.navy900 }), this.inner.shown = !r2, this.btn.set({ busy: r2 });
  }
}, bl = class {
  expanding = new br();
  host;
  r;
  bag;
  bank;
  dep;
  wd;
  bal;
  exp = null;
  expPrice = null;
  expTwo = null;
  cells = /* @__PURE__ */ new WeakMap();
  tabs = null;
  dir = `put`;
  tabSig = ``;
  pick = null;
  gridScroll = null;
  fixH = [];
  constructor(e2, t2) {
    this.host = e2;
    let n2 = this.r = e2.root, r2 = j.dev === `phone`, i2 = Qc(), a2 = $c(), o2 = el();
    o2 && (t2.lay.pad = 0, t2.lay.gap = 0);
    let s2 = () => r2 ? e2.inner() - (a2 ? 2 * Z(n2, ll) : 0) : (e2.inner() - (j.narrow ? 10 : 14) * 2 - 22) / 2, c2 = t2.kids.find((e3) => e3 instanceof jo);
    if (c2 && i2 ? c2.mau({ h: 128, out: [0, 0, 0], r: 0, fig: { x: 16, y: 7, h: 125 }, say: { px: tl(n2, 19.8), x: 38, b: 8, plain: true } }) : c2 && a2 && c2.mau({ h: Z(n2, 60), out: [0, 0, 0], r: 0 }), r2) {
      let r3 = ci(e2.scene)?.scrollers.find((e3) => e3.content === t2);
      this.pick = (e3) => {
        this.dir = e3, this.bag.grid.shown = e3 === `put`, this.bank.grid.shown = e3 === `take`, this.bag.node.shown = a2 || e3 === `put`, this.bank.node.shown = !a2 && e3 === `take`, this.tabSig = ``, this.tabRow(), this.gridScroll?.toStart(), r3?.toStart();
      }, this.tabs = t2.add(new z(n2, { dir: `row`, align: `stretch`, gap: a2 ? Z(n2, 5) : 0, ...a2 ? { pad: [Z(n2, 6), Z(n2, 6.5), 0, Z(n2, 6.5)] } : {} })), this.tabRow(), r3?.pin(this.tabs);
    }
    let l2 = t2.add(new z(n2, { dir: r2 ? `col` : `row`, align: r2 || o2 ? `stretch` : `start`, gap: a2 ? Z(n2, 7.6) : r2 ? 4 : o2 ? 0 : j.narrow ? 10 : 14, ...i2 ? { pad: [9.75, 10.5, 12, 19.5] } : a2 ? { pad: [Z(n2, 5), Z(n2, 6.5), 0, Z(n2, 6.5)] } : {} })), u2 = (e3) => {
      let t3 = new z(n2, { dir: `row`, align: `center`, gap: i2 ? 12.75 : 8, shrink: 0.05, pad: [0, 0, 0, i2 ? 1.5 : 3] });
      return t3.add(Si(n2, i2 ? 11 : 9)), t3.add(new R(n2, { shrink: 1 }, { px: i2 ? tl(n2, 24) : j.touch ? n2.fs(`md`) : Ri(n2, 22), weight: 800, color: rl }, e3)), t3;
    }, d2 = i2 ? 33 : a2 ? Z(n2, 26.7) : 0, f2 = (e3) => d2 ? { px: tl(n2, i2 ? 13.5 : 11.5), iconSize: Z(n2, i2 ? 22 : 20), dims: { h: d2, w: Z(n2, e3) } } : {}, p2 = i2 ? 29 : a2 ? Z(n2, 24) : j.touch ? 24 : 28, m2 = (e3) => (d2 && this.fixH.push([e3, d2]), e3);
    this.bag = new _l(n2, s2, u2(k(`ui.win.inventory`)), r2, r2, () => e2.bodyMax(l2), i2 ? { rail: 163 } : {}), i2 && (this.bag.node.lay.w = 376.5), this.dep = this.bag.btns.add(m2(new U(n2, {}, { size: j.row, variant: `line`, icon: `herbs-bundle`, text: k(`ui.bank.depositMats`), reason: k(`ui.bank.depositMatsTip`), ...f2(nl(169, 154)) }, () => this.depositMats()))), o2 || (this.bag.btns.add(m2(new U(n2, {}, { size: j.row, variant: `line`, icon: `sap-xep`, tip: k(`ui.item.sort`) }, () => F(`sortBag`, {})))), this.bag.btns.add(bankHelp(n2, k(`ui.win.inventory`), [[`knapsack`, k(`ui.bank.tapHint`)], [`herbs-bundle`, k(`ui.bank.depositMatsTip`)]], p2))), this.bank = new _l(n2, s2, u2(k(`ui.bank.title`)), r2, r2, () => e2.bodyMax(l2), i2 ? { rail: 137, full: true, gridPad: 25 } : {});
    let h2 = a2 ? this.bag.btns : this.bank.btns;
    this.wd = h2.add(m2(new U(n2, {}, { size: j.row, variant: `line`, icon: a2 ? `cycle` : `herbs-bundle`, text: k(`ui.bank.withdrawMats`), reason: k(`ui.bank.withdrawMatsTip`), ...f2(nl(160, 158.5)) }, () => this.withdrawMats())));
    let g2 = o2 ? [[`locked-chest`, k(`ui.bank.tapHint`)], [`herbs-bundle`, k(`ui.bank.depositMatsTip`)], [`cycle`, k(`ui.bank.withdrawMatsTip`)]] : [[`locked-chest`, k(`ui.bank.tapHint`)]];
    if (h2.add(bankHelp(n2, k(`ui.bank.title`), g2, p2)), r2) {
      let t3 = l2.add(new vl(n2));
      for (let e3 of [this.bag, this.bank]) e3.grid.parent.detach(e3.grid), t3.add(e3.node);
      a2 && (t3.lay.pad = [0, 0, 0, 0]), this.gridScroll = l2.add(new si(n2, {}, { max: () => {
        for (let e3 of [this.bag, this.bank]) e3.grid.measure();
        let r3 = ml(n2), i3 = r3 + gl(n2), a3 = Math.min(Math.max(this.bag.grid.mh, this.bank.grid.mh), e2.bodyMax(l2) - t3.mh - 4), o3 = Math.max(r3, Math.floor((a3 + gl(n2)) / i3) * i3 - gl(n2));
        return this.gridScroll.lay.minH = o3, o3;
      }, content: { dir: `col`, align: `stretch`, ...a2 ? { pad: [0, Z(n2, 2.1999999999999993), 0, Z(n2, 2.1999999999999993)] } : {} } })), this.gridScroll.content.add(this.bag.grid), this.gridScroll.content.add(this.bank.grid), this.bank.node.shown = this.bank.grid.shown = false;
    } else if (i2) l2.add(this.bag.node), l2.add(new z(n2, { w: 21, shrink: 0 })), l2.add(new L(n2, { w: 2, shrink: 0 }, `bank-vline`, { r: 1, fill: [[0, `rgba(216,222,232,0)`], [0.04, `#d8dee8`], [0.96, `#d8dee8`], [1, `rgba(216,222,232,0)`]] })), l2.add(new z(n2, { w: 19.5, shrink: 0 })), this.bank.node.lay.grow = 1, this.bank.node.lay.w = 0, l2.add(this.bank.node);
    else {
      for (let e3 of [this.bag, this.bank]) e3.node.lay.grow = 1, e3.node.lay.w = 0;
      l2.add(this.bag.node), l2.add(new z(n2, { dir: `col`, align: `center`, justify: `center`, shrink: 0, w: 22, pad: [80, 0, 0, 0] })).add(new R(n2, {}, { px: Ri(n2, 24), weight: 900, color: I.gold400, halo: I.navy800, stroke: 2.5 }, `»`)), l2.add(this.bank.node), this.bag.cap = () => (this.bank.grid.measure(), this.bank.grid.mh);
    }
    let _2 = e2.foot;
    if (o2) {
      for (let e3 of _2.kids.slice(0, 2)) e3.shown = false;
      _2.lay.pad = i2 ? [6, 16.5, 10, 19.5] : [Z(n2, 7), Z(n2, 4.3), Z(n2, 5.4), Z(n2, 7.6)], this.bal = _2.add(new Fi(n2, { grow: 1, gap: Z(n2, nl(10.5, 6.5)) }, { glyph: `gems`, label: k(`ui.money.linhThach`), amount: 0, px: tl(n2, nl(28, 20)), pic: Z(n2, nl(37.5, 26)) })), this.bal.keyPx(tl(n2, nl(15.6, 10.5)), rl), this.expTwo = _2.add(new yl(n2, Z(n2, nl(243, 182)), Z(n2, nl(61.5, 46.5)), { px: tl(n2, nl(18.75, 17)), npx: tl(n2, nl(22, 18)), ic: Z(n2, nl(25.5, 16)), gap: Z(n2, nl(6, 4)) }, () => this.askExpand(this.expTwo)));
      return;
    }
    this.bal = _2.add(new Fi(n2, { grow: 1 }, { glyph: `gems`, label: k(`ui.money.linhThach`), amount: 0 })), this.exp = _2.add(new U(n2, {}, { size: j.ctl, variant: `line`, icon: `locked-chest`, text: `${k(`ui.bank.expandN`, { n: 20 })} ·` }, () => this.askExpand(this.exp))), this.expPrice = this.exp.add(new ki(n2, {}, { amount: 0, size: `sm`, short: true }));
  }
  cell(e2, t2, n2) {
    let r2 = this.cells.get(e2);
    r2 || (e2.clear(), r2 = e2.add(new Sa(this.r, {}, { size: fl(this.r), k: pl(), compare: true })), this.cells.set(e2, r2)), r2.item !== t2 && (r2.item = t2);
    let i2 = r2;
    if (!t2) {
      i2.set({ onuse: void 0, actions: void 0 });
      return;
    }
    let a2 = ua(t2, n2) ? () => aa(n2, t2.uid, t2.qty) : void 0;
    i2.set({ onuse: a2, actions: n2 === `put` ? Ea(t2, this.ask(i2)) : a2 && [{ label: k(`ui.bank.take`), icon: `knapsack`, variant: `primary`, run: a2 }] });
  }
  ask(e2) {
    let t2 = this.host.scene, n2 = () => ai(e2);
    return { seal: (e3) => Bs(t2, n2(), e3), box: (e3) => Zo(t2, n2(), e3), use: (e3) => Xo(t2, n2(), e3), fuse: () => qo(t2, n2()), swap: (e3) => Yo(t2, n2(), e3), root: (e3) => Jo(t2, n2(), e3), sell: (e3) => $o(t2, n2(), e3), destroy: (e3) => Qo(t2, n2(), e3), bank: (e3) => aa(`put`, e3.uid, e3.qty) };
  }
  askExpand(e2) {
    let t2 = de(M), n2 = me(t2, ne(M)), r2 = M.linhThach ?? 0, i2 = Math.min(200, t2 + 20), a2 = () => {
      ni();
      let e3 = t2;
      this.expanding.run(() => F(`bankExpand`, {}), { until: () => de(M) > e3 });
    };
    if (!el()) {
      Di(this.host.scene, ai(e2), { icon: `locked-chest`, title: k(`ui.bank.title`), price: n2, have: r2, confirmLabel: k(`ui.bank.expandN`, { n: 20 }), lackSrc: oa(), body: (e3, n3, r3, a3) => {
        e3.add(Gi(n3, a3, k(`ui.bank.expandNote`, { from: t2, to: i2, max: 200 }), I.ink700));
      }, onconfirm: a2 });
      return;
    }
    let o2 = r2 < n2;
    js(this.host.scene, k(`ui.bank.expandTitle`, { n: i2 - t2 }), [480, 279], (e3, s2, c2) => {
      e3.lay.gap = 0, e3.lay.align = `center`, e3.add(new z(s2, { h: Ps(s2, 6, 5) }));
      let l2 = e3.add(new z(s2, { dir: `row`, align: `center`, gap: Ps(s2, 14, 8) })), u2 = Ns(s2, 46, 35);
      l2.add(new R(s2, {}, { px: u2, weight: 900, color: V.sub }, A(t2))), l2.add(new R(s2, {}, { px: u2, weight: 900, color: V.sub }, `→`)), l2.add(new R(s2, {}, { px: u2, weight: 900, color: V.up }, k(`ui.bank.slotsN`, { n: A(i2) }))), e3.add(new z(s2, { h: Ps(s2, 10, 8) }));
      let d2 = e3.add(new z(s2, { dir: `row`, align: `center`, gap: Ps(s2, 10, 7) }));
      d2.add(new R(s2, {}, { px: Ns(s2, 24, 17.5), weight: 800, color: V.sub }, `${k(`ui.bank.price`)}:`)), d2.add(new K(s2, `gems`, Ps(s2, 34, 25.6))), d2.add(new R(s2, {}, { px: Ns(s2, 26, 19), weight: 900, color: o2 ? V.down : V.value }, yn(n2))), e3.add(new z(s2, { h: Ps(s2, 4, 3) })), e3.add(new R(s2, {}, { px: Ns(s2, 26, 19), weight: 900, color: o2 ? V.down : V.sub }, k(`ui.bank.haveN`, { n: A(r2) }))), o2 && (e3.add(new z(s2, { h: Ps(s2, 12, 9) })), e3.add(Cs(s2, k(`ui.bank.findLt`), oa(), c2, [18, 13]))), e3.add(new z(s2, { h: Ps(s2, 18, 13) }));
      let f2 = Ps(s2, 64, 46), p2 = e3.add(new U(s2, { h: f2 }, { variant: `gold`, text: o2 ? k(`ui.bank.lackLt`) : k(`ui.bank.expandN`, { n: i2 - t2 }), dims: { w: Math.min(Ps(s2, 360, 211), c2), h: f2 }, px: Ns(s2, 25, 18) }, () => {
        o2 ? Mi(p2, k(`ui.money.linhThach`), oa()) : a2();
      }));
      p2.lay.h = f2;
    });
  }
  depositMats() {
    F(`bankPutMaterials`, {});
  }
  withdrawMats() {
    F(`bankTakeMaterials`, {});
  }
  tabItems() {
    return [[`put`, `${k(`ui.win.inventory`)} ${M.inventory?.length ?? 0}/${Ta()}`, `knapsack`], [`take`, `${k(`ui.bank.title`)} ${la().length}/${de(M)}`, `locked-chest`]];
  }
  tabRow() {
    let e2 = this.tabItems(), t2 = la().length >= de(M), n2 = JSON.stringify([e2, t2, this.dir]);
    if (!this.tabs || !this.pick || n2 === this.tabSig) return;
    this.tabSig = n2, this.tabs.clear();
    let r2 = this.r;
    if ($c()) {
      for (let [n3, i3, a2] of e2) {
        let e3 = this.tabs.add(new U(r2, { grow: 1, basis0: true }, { variant: `line`, selected: n3 === this.dir, icon: a2, text: i3, px: tl(r2, 11.5), iconSize: Z(r2, 23), dims: { h: Z(r2, 27), gap: Z(r2, 4.7) } }, () => this.pick(n3)));
        n3 === `take` && t2 && (e3.add(new R(r2, {}, { px: tl(r2, 11.5), weight: 800, color: rl }, `·`)), e3.add(new R(r2, {}, { px: tl(r2, 11.5), weight: 800, color: V.down }, k(`ui.bank.full`)))), e3.lay.h = Z(r2, 27);
      }
      return;
    }
    let i2 = this.tabs.add(new ji(r2, { grow: 1 }, e2, this.dir, this.pick, {}));
    for (let e3 of i2.kids) e3.lay.grow = 1;
  }
  sync() {
    let e2 = M.inventory ?? [], t2 = la(), n2 = de(M), r2 = me(n2, ne(M)), i2 = Ta(), a2 = M.linhThach ?? 0, o2 = sa(n2);
    this.tabRow();
    let s2 = Qi(e2, t2, n2).length, c2 = Qi(t2, e2, i2).length;
    this.dep.set({ disabled: !s2, reason: s2 ? k(`ui.bank.depositMatsTip`) : t2.length >= n2 ? k(`ui.bank.fullBank`) : k(`ui.bank.noMatsBag`) }), this.wd.set({ disabled: !c2, reason: c2 ? k(`ui.bank.withdrawMatsTip`) : e2.length >= i2 ? k(`ui.bank.fullBag`) : k(`ui.bank.noMatsBank`) }), this.bag.use(e2.length, i2, e2.length >= i2, e2.length >= i2 - 3), this.bank.use(t2.length, n2, t2.length >= n2), this.bag.grid.sync(Math.max(i2, e2.length), (t3, n3) => this.cell(t3, e2[n3] ?? null, `put`));
    let l2 = Math.max(n2, t2.length), u2 = this.tabs ? Math.max(o2, Math.min(200, Math.max(i2, e2.length)) - l2) : o2;
    this.bank.grid.sync(l2 + u2, (e3, n3) => {
      if (n3 < l2) {
        (!this.cells.get(e3) || e3.kids[0] instanceof Go) && (this.cells.delete(e3), e3.clear()), this.cell(e3, t2[n3] ?? null, `take`);
        return;
      }
      let i3 = e3.kids[0];
      i3 instanceof Go || (this.cells.delete(e3), e3.clear(), i3 = e3.add(new Go(this.r, ml(this.r), () => this.askExpand(e3)))), i3.poor = a2 < r2, i3.disabled = this.expanding.on;
    }), this.bal.amount = a2, this.expTwo ? (this.expTwo.shown = n2 < 200, this.expTwo.set(k(`ui.bank.expandN`, { n: 20 }), r2, a2 < r2, this.expanding.on)) : (this.exp.shown = n2 < 200, this.exp.set({ busy: this.expanding.on }), this.expPrice.set({ amount: r2, have: a2 }));
    for (let [e3, t3] of this.fixH) e3.lay.h = t3;
  }
}, xl = (e2) => (be[e2]?.shop ?? []).filter((e3) => !!g[e3] && (!g[e3].sect || C(g[e3].sect))), Sl = (e2) => be[e2] ? P.npc(e2) : e2, Cl = (e2) => {
  let t2 = be[e2];
  return t2?.greeting[0] ? Zt(`content.npc.${e2}.greeting.0`, t2.greeting[0]) : ``;
}, wl = (e2) => e2?.match(/^[\s\S]*?[.!?](?=\s)/)?.[0] ?? e2 ?? ``, Tl = (e2) => St(dr.wallet.topupVnd).freeTeleport ? 0 : et(e2 ? Xe(e2) : 50, M.sword), El = (e2) => e2.kind === `exchange` && ze(e2.id)?.herbs ? k(`ui.npc.title.herbs`, { name: Sl(e2.id) }) : k(`ui.npc.title.${e2.kind}`, { name: Sl(e2.id) }), Dl = (e2) => e2 === `shop` ? `shopping-bag` : e2 === `smith` ? `anvil-impact` : e2 === `alchemy` ? `mortar` : e2 === `war` ? `crossed-swords` : e2 === `vault` || e2 === `tower` ? `castle` : e2 === `hoangLang` ? `portal` : e2 === `sectTrial` ? `yin-yang` : e2 === `exchange` ? `swap-bag` : e2 === `bank` ? `locked-chest` : e2 === `wedding` ? `knot` : `portal`, Ol = (e2) => ie.filter((t2) => t2.npc === e2), kl = { vault: `art/win-vault`, tower: `art/win-tower`, tide: `art/win-tide`, arena: `art/win-arena`, race: `art/win-race`, hoangLang: `art/win-hoangLang`, giaVien: `art/win-giaVien`, war: `art/win-war` }, Al = { shop: `art/win-shop`, alchemy: `art/win-alchemy`, war: `art/win-war`, vault: `art/win-vault`, tower: `art/win-tower`, bank: `art/win-bank`, hoangLang: `art/win-hoangLang`, wedding: `art/win-wedding`, teleport: `art/win-teleport` }, jl = (e2) => e2.kind === `exchange` ? kl[ze(e2.id)?.id ?? ``] ?? `art/win-treasure` : Al[e2.kind];
function Ml(e2) {
  let t2 = [...xl(e2.id), ...Ol(e2.id)], n2 = e2.kind === `exchange` ? ze(e2.id) : void 0;
  return e2.kind === `shop` && t2.length <= 6 ? 730 : n2 && n2.offers.length <= 3 ? 440 : 0;
}
var Nl = (e2) => Ml(e2) || 920;
function Pl() {
  let e2 = M.sect, t2 = Ne(e2), n2 = (t3) => xe({ sect: e2, visited: M.visited ?? [] }, t3), r2 = Object.values(re).filter((t3) => !t3.hidden && !Ce(t3.id, e2)).sort((e3, n3) => +(n3.id === t2) - (e3.id === t2)), i2 = r2.filter((e3) => !n2(e3.id)).slice(0, 3), a2 = [];
  for (let e3 of r2) {
    if (!i2.includes(e3) && !n2(e3.id)) continue;
    let t3 = S(Se[e3.id] ?? 0).realm, r3 = a2.find((e4) => e4.realm === t3);
    r3 ? r3.maps.push(e3) : a2.push({ realm: t3, maps: [e3] });
  }
  return a2;
}
var Fl = () => j.narrow, Q = (e2, t2, n2) => ts(e2, Fl() ? n2 : t2), Il = (e2, t2, n2) => es(e2, Fl() ? n2 : t2), Ll = `#16234d`, Rl = (e2, t2) => ({ ...Xr(e2, `#ffffff`, t2), weight: 800, shadowY: 1 }), zl = { ...Ir.white, r: 10 }, Bl = { ...Ir.goldSoft, r: 12 }, Vl = { ...Ir.white, r: 10 }, Hl = class extends z {
  cover;
  fade = null;
  bust = null;
  greet;
  shadow;
  pic;
  name;
  desc;
  have;
  pill;
  pillGlyph;
  pillN;
  H;
  glyph = ``;
  fitKey = ``;
  constructor(e2, t2) {
    super(e2, {});
    let n2 = Fl();
    this.H = Q(e2, 198, 130);
    let r2 = `art/win-shop-tam-${n2 ? `m` : `d`}`, i2 = Kt(r2);
    this.cover = this.add(new ii(e2, { abs: { x: 0, y: 0 } }, Gt(i2 ? r2 : `art/win-shop`), { r: 0, focus: i2 ? [0.5, 0.5] : [0.5, n2 ? 0.5 : 0.42] })), n2 || (this.fade = this.add(new ei(e2, { abs: { x: 0, y: 0 } }, (t3, n3, r3, i3) => {
      let a2 = Q(e2, 7, 0) * n3, o2 = t3.createLinearGradient(0, i3 - a2, 0, i3);
      o2.addColorStop(0, `rgba(255,255,255,0)`), o2.addColorStop(1, `rgba(255,255,255,1)`), t3.fillStyle = o2, t3.fillRect(0, i3 - a2, r3, a2);
    }))), n2 || (this.bust = this.add(new hu(e2, { abs: { x: 0, y: 0 } }, Or(t2, M.sect ?? `thaiHu`), Q(e2, 250, 0), 0.03, 0.03 + Q(e2, 156, 0) / Q(e2, 250, 0)))), this.greet = this.add(new H(e2, { abs: { x: 0, y: 0 } }, Rl(Il(e2, 18.5, 11), n2 ? 2.2 : 3.5), 1.12, 0, ``)), this.shadow = this.add(new ei(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
      let i3 = e3.createRadialGradient(n3 / 2, r3 / 2, 0, n3 / 2, r3 / 2, n3 / 2);
      i3.addColorStop(0, `rgba(40,20,10,0.32)`), i3.addColorStop(1, `rgba(40,20,10,0)`), e3.fillStyle = i3, e3.beginPath(), e3.ellipse(n3 / 2, r3 / 2, n3 / 2, r3 / 2, 0, 0, Math.PI * 2), e3.fill();
    })), this.pic = this.add(new Ur(e2, Q(e2, 130, 83), ``)), this.name = this.add(new H(e2, { abs: { x: 0, y: 0 } }, Rl(Il(e2, 27.5, 17.5), n2 ? 2.6 : 4), 1.1, 0, ``)), this.desc = this.add(new H(e2, { abs: { x: 0, y: 0 } }, Rl(Il(e2, 16, 11.4), n2 ? 2 : 3.2), 1.15, 0, ``)), this.have = this.add(new H(e2, { abs: { x: 0, y: 0 } }, Rl(Il(e2, 16, 11), n2 ? 2 : 3.2), 1.15, 0, ``)), this.pill = this.add(new L(e2, { abs: { x: 0, y: 0 }, w: Q(e2, 140, 94), h: Q(e2, 35, 23.5), dir: `row`, align: `center`, justify: `center`, gap: Q(e2, 12, 7) }, `npc-shop-pill-${n2 ? `m` : `d`}`, Vl)), this.pillGlyph = this.pill.add(new K(e2, `gems`, Q(e2, 26, 18))), this.pillN = this.pill.add(new R(e2, {}, { px: Il(e2, 22, 16.5), weight: 900, color: Ll }, ``)), this.say(wl(Cl(t2)));
  }
  say(e2) {
    this.greet.text = e2;
  }
  show(e2) {
    let t2 = this.root;
    this.pic.name(fa({ uid: `shop-${e2.key}`, id: e2.id, qty: 1 }).icon ?? ``), this.name.text = P.item(e2.id), this.desc.text = wl(P.itemDesc(e2.id)), this.have.text = e2.ware ? k(`ui.treasure.stockLeft`, { left: ea(e2.ware), total: ha(e2.ware), period: _a(e2.ware.limit.per) }) : k(`ui.npc.have`, { n: A(nn(e2.id)) }), e2.glyph !== this.glyph && (this.glyph = e2.glyph, this.pillGlyph.name(e2.glyph)), this.pillN.text = A(e2.price()), t2.dirty();
  }
  intrinsic() {
    for (let e2 of this.kids) e2.measure();
    return [this.lay.w ?? 0, this.H];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.root, a2 = Fl(), o2 = (e3, t3) => Q(i2, e3, t3) * n2 / Q(i2, 718, 371);
    for (let e3 of [this.cover, this.fade]) e3 && (e3.lay.w = n2, e3.lay.h = r2, e3.measure());
    this.bust && (this.bust.lay.abs = { x: 0, y: Q(i2, 14, 0) }), this.greet.setWrap(a2 ? 0 : Q(i2, 118, 0)), this.greet.measure(), this.greet.lay.abs = a2 ? { x: o2(0, 17), y: Q(i2, 0, 7) } : { x: o2(121, 0), y: Q(i2, 78, 0) };
    let s2 = Q(i2, 130, 83), c2 = o2(354, 132), l2 = Q(i2, 112, 71.5);
    this.pic.lay.abs = { x: c2 - s2 / 2, y: l2 - s2 / 2 }, this.shadow.lay.w = s2 * 0.82, this.shadow.lay.h = s2 * 0.16, this.shadow.measure(), this.shadow.lay.abs = { x: c2 - s2 * 0.41, y: l2 + s2 * 0.4 };
    let u2 = o2(432, 177.6), d2 = o2(446, 183), f2 = n2 - d2 - Q(i2, 10, 6);
    if (this.fitKey !== `${n2}|${this.name.text}|${this.desc.text}|${this.have.text}`) {
      for (let [e3, t3] of [[this.name, Il(i2, 27.5, 17.5)], [this.desc, Il(i2, 16, 11.4)], [this.have, Il(i2, 16, 11)]]) is(e3, t3, e3 === this.name ? n2 - u2 - Q(i2, 10, 6) : f2, 0.7);
      this.fitKey = `${n2}|${this.name.text}|${this.desc.text}|${this.have.text}`;
    }
    this.name.lay.abs = { x: u2, y: Q(i2, 44, 25) }, this.desc.lay.abs = { x: d2, y: Q(i2, 82, 47) }, this.have.lay.abs = { x: d2, y: Q(i2, 109, 64) }, this.pill.lay.abs = { x: d2, y: Q(i2, 138, 84.5) }, super.arrange(e2, t2, n2, r2);
  }
}, Ul = class extends z {
  card;
  box;
  pill;
  constructor(e2, t2, n2) {
    super(e2, { w: Q(e2, 116, 0), h: Q(e2, 138, 0), shrink: 0 }), this.card = this.add(new L(e2, { abs: { x: 0, y: 0 }, w: Q(e2, 116, 0), h: Q(e2, 138, 0) }, `npc-shop-picked`, Bl)), this.box = this.add(new L(e2, { abs: { x: Q(e2, 7.5, 0), y: Q(e2, 1.5, 0) }, w: Q(e2, 101, 0), h: Q(e2, 97.5, 0) }, `npc-shop-box`, zl)), this.add(new Ur(e2, Q(e2, 84, 0), fa({ uid: `shop-${t2.key}`, id: t2.id, qty: 1 }).icon ?? ``)).lay.abs = { x: Q(e2, 16, 0), y: Q(e2, 8.5, 0) }, this.pill = this.add(new L(e2, { abs: { x: Q(e2, 0.5, 0), y: Q(e2, 101, 0) }, w: Q(e2, 115, 0), h: Q(e2, 35, 0), dir: `row`, align: `center`, justify: `center`, gap: Q(e2, 9, 0) }, `npc-shop-cellpill`, Vl)), this.pill.add(new K(e2, t2.glyph, Q(e2, 26, 0))), this.pill.add(new R(e2, {}, { px: Il(e2, 18.75, 0), weight: 900, color: Ll }, A(t2.price()))), this.onTap(n2), ya(this, { uid: `shop-${t2.key}`, id: t2.id, qty: 1 });
  }
  pick(e2) {
    this.card.shown = e2, this.box.shown = !e2, this.pill.lay.abs = { x: Q(this.root, e2 ? 3.75 : 0.5, 0), y: Q(this.root, e2 ? 99 : 101, 0) }, this.pill.lay.w = Q(this.root, e2 ? 108.5 : 115, 0), this.pill.measure();
  }
}, Wl = class extends z {
  face;
  on;
  constructor(e2, t2, n2) {
    super(e2, { w: Q(e2, 0, 78), h: Q(e2, 0, 81), shrink: 0, dir: `col`, align: `center`, pad: [Q(e2, 0, 4), 0, 0, 0], gap: Q(e2, 0, 1) }), this.face = this.add(new L(e2, { abs: { x: 0, y: 0 }, w: Q(e2, 0, 78), h: Q(e2, 0, 81) }, `npc-shop-cell-m`, { ...Ir.white, r: 8 })), this.on = this.add(new L(e2, { abs: { x: 0, y: 0 }, w: Q(e2, 0, 78), h: Q(e2, 0, 81) }, `npc-shop-cell-m-on`, { ...Ir.goldSoft, r: 8 })), this.add(new Ur(e2, Q(e2, 0, 54), fa({ uid: `shop-${t2.key}`, id: t2.id, qty: 1 }).icon ?? ``));
    let r2 = this.add(new z(e2, { dir: `row`, align: `center`, gap: Q(e2, 0, 4) }));
    r2.add(new K(e2, t2.glyph, Q(e2, 0, 18))), r2.add(new R(e2, {}, { px: Il(e2, 0, 14), weight: 900, color: Ll }, A(t2.price()))), this.onTap(n2);
  }
  pick(e2) {
    this.on.shown = e2, this.face.shown = !e2;
  }
}, Gl = class extends z {
  btn;
  top;
  glyph;
  amt;
  W;
  g = `gems`;
  constructor(e2, t2) {
    let n2 = Q(e2, 197, 105), r2 = Q(e2, 65, 42);
    super(e2, { w: n2, h: r2, shrink: 0 }), this.W = n2, this.btn = this.add(new U(e2, { abs: { x: 0, y: 0 }, w: n2, h: r2, minW: n2 }, { variant: `gold`, text: ` `, rect: true, dims: { w: n2, h: r2 } }, t2));
    let i2 = this.add(new z(e2, { abs: { x: 0, y: 0 }, w: n2, h: r2, dir: `col`, align: `center`, justify: `center`, gap: 0, pad: [0, 0, Q(e2, 4, 3), 0] }));
    this.top = i2.add(new R(e2, {}, { px: Il(e2, 19, 14), weight: 900, color: Ll }, ``));
    let a2 = i2.add(new z(e2, { dir: `row`, align: `center`, gap: Q(e2, 6, 3) }));
    this.glyph = a2.add(new K(e2, `gems`, Q(e2, 24, 16))), this.amt = a2.add(new R(e2, {}, { px: Il(e2, 19, 15.5), weight: 900, color: Ll }, ``));
  }
  set(e2, t2, n2, r2) {
    this.top.text = e2, Qr(this.top, Il(this.root, 19, 14), this.W - Q(this.root, 16, 8), 0.6), t2 !== this.g && (this.g = t2, this.glyph.name(t2)), this.amt.text = A(n2), this.amt.style({ color: r2 ? V.down : Ll }), this.root.dirty();
  }
};
function Kl(e2, t2) {
  let n2 = e2.root, r2 = e2.body.content, i2 = (t3) => e2.crash(t3), a2 = Fl(), o2 = new da(), s2 = Ol(t2);
  s2.length && (e2.onOpen(() => {
    F(`shopInfo`, {}), F(`walletGet`, {});
  }), e2.onDispose(() => o2.done()));
  let c2 = [...xl(t2).map((e3) => ({ key: e3, id: e3, price: () => g[e3].price, glyph: `gems` })), ...s2.map((e3) => ({ key: e3.id, id: e3.give.items[0].id, price: () => $i(e3), glyph: Aa.ngoc, ware: e3 }))], l2 = r2.kids.find((e3) => e3 instanceof jo);
  l2 && (l2.shown = false), r2.lay.pad = 0, r2.lay.gap = 0;
  let u2 = r2.add(new Hl(n2, t2));
  if (e2.watch(() => u2.say(wl(Cl(t2)))), !c2.length) return;
  let d2 = c2[0], f2 = () => M.linhThach ?? 0, p2 = (e3) => !e3.ware && f2() < e3.price(), m2 = r2.add(new z(n2, { dir: `row`, align: `center`, justify: `center`, gap: Q(n2, 6, 4), pad: [Q(n2, 10, 8), Q(n2, 16, 10), 0, Q(n2, 16, 10)] }));
  m2.add(new ei(n2, { w: Q(n2, 18, 13), h: Q(n2, 20, 15), shrink: 0 }, (e3, t3, n3, r3) => {
    e3.fillStyle = I.danger, e3.beginPath(), e3.moveTo(n3 / 2, 0), e3.lineTo(n3, r3 * 0.5), e3.lineTo(n3 * 0.68, r3 * 0.5), e3.lineTo(n3 * 0.68, r3), e3.lineTo(n3 * 0.32, r3), e3.lineTo(n3 * 0.32, r3 * 0.5), e3.lineTo(0, r3 * 0.5), e3.closePath(), e3.fill();
  }));
  let h2 = m2.add(new H(n2, { shrink: 1 }, { px: Il(n2, 15, 11.5), weight: 800, color: V.down }, 1.2, 0, ``));
  m2.onTap(() => Mi(m2, k(`ui.bank.findLt`), oa()));
  let _2 = Q(n2, 157, 88.5), v2 = () => Math.max(1, Math.min(c2.length, Math.floor((e2.inner() + _2 * 0.05) / _2))), y2 = r2.add(new z(n2, { dir: `row`, justify: `center`, pad: [Q(n2, 10, 8.7), 0, 0, 0] })).add(new zi(n2, {}, { cols: v2, gap: 0, rowGap: Q(n2, 10, 6), width: () => Math.min(e2.inner(), v2() * _2) })), b2 = [];
  for (let e3 of c2) {
    let t3 = y2.add(new z(n2, { dir: `row`, justify: `center` })).add(a2 ? new Wl(n2, e3, () => ee2(e3, true)) : new Ul(n2, e3, () => ee2(e3, true)));
    b2.push({ w: e3, c: t3 });
  }
  e2.foot.lay.pad = a2 ? [Q(n2, 0, 11.5), Q(n2, 0, 6), Q(n2, 0, 7), Q(n2, 0, 9.7)] : [Q(n2, 19, 0), Q(n2, 16, 0), Q(n2, 9, 0), Q(n2, 28, 0)], e2.foot.lay.gap = Q(n2, 19.5, 6.5);
  let x2 = e2.foot.add(new z(n2, { dir: `row`, align: `center`, gap: Q(n2, 13, 8), grow: 1, shrink: 1 }));
  x2.add(new K(n2, `gems`, Q(n2, 45, 25)));
  let S2 = x2.add(new z(n2, { dir: `col`, align: `stretch`, gap: 0, shrink: 1 })), C2 = S2.add(new R(n2, {}, { px: Il(n2, 23, 16), weight: 900, color: Ll }, ``)), w2 = S2.add(new R(n2, {}, { px: Il(n2, 14.2, 10.6), weight: 700, color: Ll }, ``)), T2 = e2.foot.add(new U(n2, {}, { variant: `line`, icon: `knapsack`, text: k(`ui.why.ltSell`), dims: { h: Q(n2, 48, 30), w: Q(n2, 268, 148) }, px: Il(n2, 18, 11.5) }, () => {
    N.windows.inventory = true;
  })), E2 = e2.foot.add(new Gl(n2, () => O2(E2.btn)));
  W(x2, () => {
    C2.text = A(f2()), w2.text = k(`ui.money.linhThach`), T2.set({ text: k(`ui.why.ltSell`) }), D2();
  }, i2);
  function D2() {
    let e3 = p2(d2), t3 = f2();
    u2.show(d2);
    for (let { w: e4, c: t4 } of b2) t4.pick(e4 === d2);
    m2.shown = e3, h2.text = k(`ui.bank.findLt`), E2.set(e3 ? k(`ui.gv.up.needLt`, { n: A(d2.price() - t3) }) : k(`ui.npc.buy`), d2.glyph, d2.price(), e3), n2.dirty();
  }
  function ee2(e3, t3) {
    if (t3 && e3 === d2) {
      O2(b2.find((t4) => t4.w === e3).c);
      return;
    }
    d2 = e3, D2();
  }
  function O2(e3) {
    let r3 = d2, i3 = r3.id, a3 = g[i3];
    if (r3.ware) {
      ea(r3.ware) ? ho(n2.scene, ai(e3), r3.ware, `ngoc`, o2) : ti(n2.scene, ai(e3), P.item(i3), k(`ui.treasure.noRuns`));
      return;
    }
    if (p2(r3)) {
      Mi(e3, k(`ui.bank.findLt`), oa());
      return;
    }
    let s3 = (e4) => {
      mr(``, `buy`), F(`buy`, { npc: t2, id: i3, qty: e4 }), ni();
    };
    if (a3.slot) {
      ga(n2.scene, e3, { item: { uid: `shop-${i3}`, id: i3, qty: 1 }, compare: true, actions: [{ label: `${k(`ui.npc.buy`)} · ${A(a3.price)}`, icon: `gems`, variant: `primary`, run: () => s3(1) }] }, { shop: true });
      return;
    }
    As(n2.scene, { title: k(`ui.kd.buyTitle`, { name: P.item(i3) }), icon: fa({ uid: `shop-${i3}`, id: i3, qty: 1 }).icon ?? ``, lines: [k(`ui.npc.priceEach`, { n: A(a3.price), cur: k(`ui.currency.linhThach`) }), k(`ui.npc.have`, { n: A(nn(i3)) })], glyph: `gems`, each: a3.price, have: f2, haveText: (e4) => k(`ui.bank.haveN`, { n: `${A(e4)} ${k(`ui.currency.linhThach`)}` }), max: a3.stack > 1 ? ra(f2(), a3.price) : 1, go: (e4) => k(`ui.npc.buyN`, { n: e4 }), onGo: s3, lackText: (e4) => k(`ui.gv.up.needLt`, { n: A(e4) }), findText: k(`ui.bank.findLt`), lack: oa() });
  }
  D2();
}
var ql = () => j.narrow, $ = (e2, t2, n2) => ts(e2, ql() ? n2 : t2), Jl = (e2, t2, n2) => es(e2, ql() ? n2 : t2), Yl = `#16234d`, Xl = `#c0272d`, Zl = `#1f8a4c`, Ql = (e2, t2) => ({ ...Xr(e2, `#ffffff`, t2), weight: 800, shadowY: 1 }), $l = { ...Ir.white, r: B.pill }, eu = class extends z {
  H;
  say;
  cover;
  fitW = -1;
  constructor(e2, t2, n2) {
    super(e2, {});
    let r2 = ql();
    this.H = $(e2, 123, 58), this.cover = this.add(new ii(e2, { abs: { x: 0, y: 0 } }, Gt(n2), { r: 0, focus: [0.5, 0.55] })), r2 || this.add(new hu(e2, { abs: { x: $(e2, 46, 0), y: $(e2, 3, 0) } }, Or(t2, M.sect ?? `thaiHu`), $(e2, 200, 0), 0.03, 0.03 + $(e2, 120, 0) / $(e2, 200, 0))), this.say = this.add(new H(e2, { abs: { x: 0, y: 0 } }, Ql(Jl(e2, 16.5, 9.4), r2 ? 2 : 3.2), 1.15, 0, ``)), this.add(new Ii(e2, { abs: { r: $(e2, 18, 5), y: $(e2, 14, 5) } }, () => k(`ui.map.teleport`), () => [[`compass`, k(`ui.map.note`)]], $(e2, 32, 27))), this.setSay(wl(Cl(t2)));
  }
  setSay(e2) {
    this.say.text = e2;
  }
  intrinsic() {
    for (let e2 of this.kids) e2.measure();
    return [this.lay.w ?? 0, this.H];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.root;
    this.cover.lay.w = n2, this.cover.lay.h = r2, this.cover.measure();
    let a2 = $(i2, 157, 5), o2 = Jl(i2, 16.5, 9.4), s2 = n2 - a2 - $(i2, 14, 4);
    Math.abs(n2 - this.fitW) > 0.5 && (this.fitW = n2, is(this.say, o2, s2, 0.5), this.say.setWrap(0), this.say.t.setWordWrapWidth(null), this.say.measure(), this.say.mw > s2 + 0.5 && qa(this.say, s2)), this.say.lay.abs = { x: a2, y: r2 - this.say.mh - $(i2, 15, 5) }, this.say.measure(), super.arrange(e2, t2, n2, r2);
  }
}, tu = class extends z {
  art;
  chip = null;
  ratio;
  subL;
  nameL;
  fitW = -1;
  constructor(e2, t2, n2, r2) {
    let i2 = ql(), a2 = $(e2, 10, 7);
    super(e2, { dir: `col`, align: `stretch`, justify: `end`, gap: $(e2, 2, 1), pad: i2 ? [0, $(e2, 0, 8), $(e2, 0, 4), $(e2, 0, 9)] : [0, $(e2, 12, 0), $(e2, 7, 0), $(e2, 14, 0)] }), this.ratio = i2 ? 361 / 46 : 283 / 105, this.art = this.add(Kt(`map/${t2}`) ? new ii(e2, { abs: { x: 0, y: 0 } }, Gt(`map/${t2}`), { r: a2 }) : new Xa(e2, { abs: { x: 0, y: 0 } }, { size: 44, art: Gt(`map/${t2}`), seen: !n2.lock, here: n2.here })), this.nameL = this.add(new H(e2, {}, Ql(Jl(e2, 22, 16), i2 ? 2.8 : 3.8), 1.2, 0, P.map(t2))), this.subL = this.add(new H(e2, {}, { ...Ql(Jl(e2, 15, 11.5), i2 ? 2.2 : 2.8), weight: 700 }, 1.25, 0, n2.sub));
    let o2 = $(e2, 28, 21), s2 = { abs: { r: $(e2, 7, 4), y: $(e2, 5, i2 ? 0 : 4) } }, c2 = (t3, n3, r3, a3) => {
      let c3 = this.add(new L(e2, { ...s2, dir: `row`, align: `center`, h: o2, pad: [0, $(e2, 11, 7), 0, $(e2, r3 ? 7 : 11, r3 ? 4 : 7)], gap: $(e2, 5, 3) }, `npc-tele-chip-${i2 ? `m` : `d`}`, $l));
      return r3 && c3.add(a3 ? new K(e2, r3, $(e2, 21, 15)) : new Ur(e2, $(e2, 18, 13), r3)), c3.add(new R(e2, {}, { px: Jl(e2, 18, 13.5), weight: 900, color: t3 }, n3)), c3;
    };
    this.chip = n2.here ? c2(Zl, k(`ui.servers.here`)) : n2.lock ? c2(Yl, k(`ui.npc.notSeen`), `padlock`) : n2.cost ? c2(n2.money < n2.cost ? Xl : Yl, A(n2.cost), `gems`, true) : c2(i2 ? Yl : Zl, k(n2.sm ? `ui.kit.free` : `ui.npc.freeVip`), i2 ? `sparkles` : void 0), this.onTap(r2);
  }
  intrinsic() {
    let e2 = this.lay.w ?? 0;
    if (e2 && Math.abs(e2 - this.fitW) > 0.5) {
      this.fitW = e2;
      let [, t3, , n2] = this.lay.pad, r2 = e2 - t3 - n2 - (ql() ? (this.chip?.mw ?? 0) + $(this.root, 0, 8) : 0);
      is(this.nameL, Jl(this.root, 22, 16), r2, 0.75), is(this.subL, Jl(this.root, 15, 11.5), e2 - t3 - n2, 0.75);
    }
    let [, t2] = super.intrinsic();
    return [e2, Math.max(t2, e2 / this.ratio)];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.art;
    i2 instanceof Xa ? i2.lay.abs = { x: (n2 - i2.mw) / 2, y: (r2 - i2.mh) / 2 } : (i2.lay.w = n2, i2.lay.h = r2, i2.measure()), super.arrange(e2, t2, n2, r2);
  }
};
function nu(e2, t2) {
  let n2 = ql(), r2 = new z(e2, { dir: `row`, align: `center`, gap: $(e2, 10, 6), pad: [0, 0, 0, $(e2, 0, 3)] });
  return r2.add(n2 ? Si(e2, $(e2, 0, 9)) : new La(e2, {}, t2, $(e2, 28, 0))), r2.add(new R(e2, { shrink: 1 }, { px: Jl(e2, 21, 15), weight: 800, color: n2 ? `#1f4fb8` : Yl }, P.realm(t2))), r2;
}
function ru(e2, t2) {
  let n2 = e2.root, r2 = e2.body.content, i2 = (t3) => e2.crash(t3), a2 = ql(), o2 = r2.kids.find((e3) => e3 instanceof jo);
  o2 && (o2.shown = false), r2.lay.pad = 0, r2.lay.gap = 0;
  let s2 = r2.add(new eu(n2, t2, `art/win-teleport`));
  e2.watch(() => s2.setSay(wl(Cl(t2))));
  let c2 = (e3) => {
    F(`teleport`, { npc: t2, map: e3 }), N.npc = null;
  }, l2 = $(n2, 16.5, 4), u2 = $(n2, 13, 4), d2 = $(n2, 10, 4), f2 = r2.add(new z(n2, { dir: `col`, align: `stretch`, gap: $(n2, 10, 4), pad: [$(n2, 4, 4), l2, $(n2, 6, 4), l2] }));
  Ei(f2, () => JSON.stringify([Jt.locale, Pl().map((e3) => [e3.realm, e3.maps.map((e4) => e4.id)]), M.visited, rn.mapId, Tl(), (M.linhThach ?? 0) >= Tl()]), () => {
    let t3 = M.linhThach ?? 0, r3 = a2 ? 1 : j.touch ? 2 : 3, i3 = () => (e2.inner() - 2 * l2 - (r3 - 1) * u2) / r3, o3 = (e3) => {
      let r4 = Hs(e3.id), a3 = e3.id === rn.mapId, o4 = a3 ? `` : or(e3.id), s4 = r4 && !a3 && !o4, l3 = Vs(e3.id), u3 = Tl(e3.id), d3 = () => {
        let e4 = M.linhThach ?? 0;
        return a3 ? `` : o4 ? k(`ui.map.needLevel`, { level: o4 }) : r4 ? e4 < u3 ? k(`ui.welfare.recallLackLt`, { n: A(u3 - e4) }) : `` : k(`ui.npc.notSeen`);
      }, f3 = new tu(n2, e3.id, { here: a3, lock: !a3 && !s4 ? o4 ? k(`ui.map.needLevel`, { level: o4 }) : k(`ui.npc.notSeen`) : ``, cost: u3, money: t3, sub: l3 ? k(`ui.map.sonMon`) : Zt(`content.map.${e3.id}.levelRange`, e3.levelRange ?? ``), sm: l3 }, () => {
        let t4 = d3();
        s4 && (M.linhThach ?? 0) >= u3 ? c2(e3.id) : t4 && ti(n2.scene, ai(f3), ``, t4);
      });
      return f3.lay.w = i3(), f3.lay.shrink = 1, f3;
    }, s3 = (e3, t4, r4) => {
      let i4 = t4.add(new z(n2, { dir: `col`, align: `start`, gap: $(n2, 7, 4), shrink: 1 }));
      i4.add(nu(n2, e3.realm));
      for (let t5 = 0; t5 < e3.maps.length; t5 += r4) {
        let s4 = i4.add(new z(n2, { dir: a2 ? `col` : `row`, align: `start`, gap: a2 ? d2 : u2, shrink: 1 }));
        for (let n3 of e3.maps.slice(t5, t5 + r4)) s4.add(o3(n3));
      }
      return i4;
    }, p3 = null, m3 = 0;
    for (let e3 of Pl()) {
      let t4 = e3.maps.length;
      if (!a2 && t4 < r3 && p3 && m3 + t4 <= r3) {
        s3(e3, p3, r3), m3 += t4;
        continue;
      }
      if (!a2 && t4 < r3) {
        p3 = f2.add(new z(n2, { dir: `row`, align: `start`, gap: u2 })), s3(e3, p3, r3), m3 = t4;
        continue;
      }
      p3 = null, m3 = 0, s3(e3, f2.add(new z(n2, { dir: `col`, align: `stretch`, gap: d2 })), r3);
    }
  }, i2), e2.foot.lay.pad = a2 ? [$(n2, 0, 6), $(n2, 0, 6), $(n2, 0, 8), $(n2, 0, 9)] : [$(n2, 6, 0), $(n2, 18, 0), $(n2, 14, 0), $(n2, 14, 0)];
  let p2 = e2.foot.add(new z(n2, { dir: `row`, align: `center`, gap: $(n2, 8, 5), grow: 1, shrink: 1 }));
  p2.add(new K(n2, `gems`, $(n2, 30, 27)));
  let m2 = p2.add(new R(n2, {}, { px: Jl(n2, 26, 22), weight: 900, color: Yl }, ``)), h2 = p2.add(new R(n2, {}, { px: Jl(n2, 15, 14.5), weight: 700, color: Yl }, ``)), g2 = e2.foot.add(new U(n2, {}, { variant: `line`, icon: `upgrade`, text: k(`ui.npc.findLt`), dims: { h: $(n2, 40, 31), minW: $(n2, 190, 148) }, px: Jl(n2, 17, 16) }, () => Mi(g2, k(`ui.bank.findLt`), oa())));
  W(p2, () => {
    let e3 = M.linhThach ?? 0, t3 = e3 < Tl();
    m2.text = A(e3), m2.style({ color: t3 ? Xl : Yl }), h2.text = k(`ui.money.linhThach`), g2.shown = t3, g2.set({ text: k(`ui.npc.findLt`) }), Qr(m2, Jl(n2, 26, 22), $(n2, 200, 120), 0.7);
  }, i2);
}
var iu = () => j.narrow && !j.short, au = (e2, t2) => Pr(t2, e2) ?? (iu() ? t2 * Fr() * e2.tz / (0.9 * ln()) : t2 * e2.k * e2.tz) * Mr(t2), ou = (e2, t2) => Nr(e2, t2) ?? (iu() ? Wi(t2 / cn(), e2) : t2), su = `#0c1440`, cu = (e2) => `rgba(0,0,0,${e2 * 0.6})`, lu = `#a63021`, uu = (e2, t2 = 2.5) => ({ px: e2, weight: 800, color: `#ffffff`, halo: I.navy950, stroke: t2, shadowY: 1 }), du = (e2) => e2 * e2 * (3 - 2 * e2);
function fu(e2, t2, n2, r2, i2, a2) {
  Wr(e2, t2, n2, (e3) => {
    let o2 = e3.createLinearGradient(0, 0, 0, n2);
    o2.addColorStop(r2, cu(0)), o2.addColorStop(i2, cu(a2)), o2.addColorStop(1, cu(a2)), e3.fillStyle = o2, e3.fillRect(0, n2 * r2, t2, n2 * (1 - r2));
  });
}
function pu(e2, t2, n2, r2, i2, a2, o2, s2) {
  Wr(e2, t2, n2, (e3) => {
    let c2 = Math.min(t2, o2 + s2), l2 = Math.min(1, o2 / c2);
    for (let t3 = Math.floor(n2 * r2); t3 < n2; t3++) {
      let o3 = t3 / n2, s3 = o3 < i2 ? a2 * du((o3 - r2) / (i2 - r2)) : a2, u2 = e3.createLinearGradient(0, 0, c2, 0);
      u2.addColorStop(0, cu(s3)), u2.addColorStop(l2, cu(s3)), u2.addColorStop(1, cu(0)), e3.fillStyle = u2, e3.fillRect(0, t3, c2, 1);
    }
  });
}
var mu = class extends z {
  say;
  title = null;
  cover;
  veil = null;
  plate;
  H;
  bleed;
  top;
  textAt;
  wide;
  constructor(e2, t2) {
    let n2 = iu(), r2 = t2.kind === `shop`, i2 = (t3) => ou(e2, t3);
    super(e2, {}), this.H = i2(n2 ? r2 ? 64 : 80 : r2 ? 99 : 122), this.bleed = n2 ? 0 : i2(r2 ? 8 : 10), this.top = i2(n2 ? r2 ? 2.3 : 0 : r2 ? 3.3 : 9), this.wide = t2.width, this.cover = this.add(new ii(e2, { abs: { x: 0, y: 0 } }, Gt(t2.art), { r: i2(n2 ? 7 : 12), focus: [0.5, 0.42] })), (!r2 || n2) && (this.veil = this.add(new ei(e2, { abs: { x: 0, y: 0 } }, (e3, t3, a2, o2) => {
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, a2, o2, i2(n2 ? 7 : 12) * t3), e3.clip(), r2 ? pu(e3, a2, o2, 0.5, 0.72, 0.86, Math.min(a2 * 0.42, (this.say.w + i2(18)) * t3), i2(40) * t3) : fu(e3, a2, o2, n2 ? 0.44 : 0.66, n2 ? 0.7 : 0.8, n2 ? 0.74 : 0.8), e3.restore();
    }))), n2 || this.add(new hu(e2, { abs: { x: i2(r2 ? 35 : 10), b: 0 } }, t2.bust, i2(r2 ? 181 : 160), r2 ? 0.036 : 0, r2 ? 0.036 + 102.3 / 181 : 0.6)), this.textAt = i2(n2 ? r2 ? 14 : 12 : r2 ? 144 : 147.5), this.plate = this.add(new z(e2, { abs: { x: 0, b: 0 }, dir: `col`, align: `start`, gap: i2(1), pad: n2 ? [0, i2(12), i2(r2 ? 4 : 6), 0] : r2 ? [i2(5.5), i2(16), i2(5.5), i2(10)] : [0, i2(14), i2(10), 0] })), r2 && !n2 && this.plate.add(new ei(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
      let a2 = Math.min(n3 * 0.4, i2(22) * t3), o2 = e3.createLinearGradient(0, 0, n3, 0);
      o2.addColorStop(0, cu(0.84)), o2.addColorStop(1 - a2 / n3, cu(0.84)), o2.addColorStop(1, cu(0)), e3.fillStyle = o2, e3.beginPath(), e3.roundRect(0, 0, n3, r3, [i2(12) * t3, 0, 0, i2(12) * t3]), e3.fill();
    })), !r2 && n2 && (this.title = this.plate.add(new H(e2, {}, { ...uu(au(e2, 15.5), 2.5), ls: -0.3 }, 1.15, 1, k(`ui.map.teleport`)))), this.say = this.plate.add(new H(e2, {}, { ...uu(au(e2, n2 ? r2 ? 11.5 : 8.8 : r2 ? 16.2 : 13), n2 ? 1.8 : 2.5), ls: n2 && !r2 ? -0.15 : 0 }, 1.2, 2, t2.say)), !r2 && n2 && this.add(new Ii(e2, { abs: { r: i2(4), y: i2(4) } }, () => k(`ui.map.teleport`), () => [[`compass`, k(`ui.map.note`)]], i2(22)));
  }
  setSay(e2) {
    this.say.text = e2, this.title && (this.title.text = k(`ui.map.teleport`));
  }
  intrinsic() {
    let e2 = this.wide() + this.bleed * 2, t2 = this.plate.lay.pad;
    this.say.setWrap(Math.max(40, e2 - this.textAt - t2[1] - t2[3]));
    for (let e3 of this.kids) e3.measure();
    return [0, this.H - this.top];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.bleed;
    e2 -= i2, n2 += i2 * 2, t2 -= this.top, r2 += this.top;
    for (let e3 of [this.cover, this.veil]) e3 && (e3.lay.w = n2, e3.lay.h = r2, e3.measure());
    this.plate.lay.abs = { x: this.textAt, b: 0 }, this.plate.measure();
    let a2 = this.plate.kids[0];
    a2 instanceof ei && (a2.lay.w = this.plate.mw, a2.lay.h = this.plate.mh, a2.measure()), super.arrange(e2, t2, n2, r2);
  }
}, hu = class extends ei {
  im = null;
  n;
  fh;
  a;
  b;
  constructor(e2, t2, n2, r2, i2, a2) {
    super(e2, t2, (e3, t3, n3, r3) => {
      let i3 = this.im;
      i3 && (e3.imageSmoothingQuality = `high`, e3.drawImage(i3, 0, i3.height * this.a, i3.width / this.n, i3.height * (this.b - this.a), 0, 0, n3, r3));
    }), this.n = Dr(n2), this.fh = r2, this.a = i2, this.b = a2;
    let o2 = Gt(n2);
    un(o2, (e3) => {
      this.c.active && (this.im = e3, this.update(o2), this.root.dirty());
    });
  }
  intrinsic() {
    let e2 = this.im;
    return [e2 ? e2.width / this.n * this.fh / e2.height : this.fh * 0.6, this.fh * (this.b - this.a)];
  }
};
function gu(e2, t2, n2) {
  let r2 = e2.body.content.kids.find((e3) => e3 instanceof jo), i2 = N.npc, a2 = i2 && jl(i2);
  if (!r2 || !a2) return;
  r2.shown = false;
  let o2 = e2.body.content.add(new mu(e2.root, { kind: n2, art: a2, bust: Or(t2, M.sect ?? `thaiHu`), say: wl(Cl(t2)), width: () => e2.inner() }));
  e2.watch(() => o2.setSay(wl(Cl(t2))));
}
function _u(e2, t2) {
  let n2 = e2.root, r2 = !j.short, i2 = iu(), a2 = (e3) => ou(n2, e3), o2 = e2.foot.add(new z(n2, { dir: `row`, align: `center`, gap: r2 ? a2(i2 ? 5 : 10) : 10, grow: 1, shrink: 1 })), s2 = o2.add(new Fi(n2, r2 ? { gap: a2(i2 ? 4 : 6) } : {}, { flat: true, glyph: `gems`, label: k(`ui.money.linhThach`), amount: M.linhThach ?? 0, tip: [k(`ui.money.linhThach`), k(`ui.money.ltTip`)], ...r2 && { px: au(n2, i2 ? 11 : 15), pic: a2(i2 ? 15 : 22) } }));
  r2 && s2.numPx(au(n2, i2 ? 11 : 15));
  let c2 = t2 && o2.add(new G(n2, {}, { px: r2 ? au(n2, i2 ? 9.5 : 12.2) : n2.fs(`xs`), weight: 700, color: V.down }));
  W(o2, () => {
    let e3 = M.linhThach ?? 0, n3 = (t2?.() ?? 0) - e3;
    s2.set({ amount: e3, label: k(`ui.money.linhThach`), tip: [k(`ui.money.linhThach`), k(`ui.money.ltTip`)] }), c2 && (c2.shown = n3 > 0, n3 > 0 && (c2.text = k(`ui.welfare.recallLackLt`, { n: A(n3) })));
  }, (t3) => e2.crash(t3));
}
function vu(e2, t2) {
  if (!j.short) return Kl(e2, t2);
  let n2 = e2.root, r2 = xl(t2), i2 = Ol(t2), a2 = (t3) => e2.crash(t3);
  gu(e2, t2, `shop`);
  let o2 = new da();
  i2.length && (e2.onOpen(() => {
    F(`shopInfo`, {}), F(`walletGet`, {});
  }), e2.onDispose(() => o2.done()));
  let s2 = !j.short, c2 = iu(), l2 = (e3) => ou(n2, e3), u2 = r2.length + i2.length, d2 = s2 ? l2(c2 ? 53 : 75) / Kr() : 52, f2 = s2 ? l2(c2 ? 90 : 137) : d2 + 14, p2 = () => Math.max(1, Math.min(u2, Math.floor((e2.inner() + f2 * 0.05) / f2))), m2 = e2.body.content.add(new z(n2, { dir: `row`, justify: `center` })).add(s2 ? new zi(n2, {}, { cols: p2, gap: 0, width: () => Math.min(e2.inner(), p2() * f2) }) : new zi(n2, {}, { min: f2, gap: 6, fit: true, width: () => e2.inner() })), h2 = s2 ? l2(c2 ? 3 : 4) : 2, _2 = s2 ? l2(c2 ? 15 : 22) : 14, v2 = s2 ? au(n2, c2 ? 10.5 : 17) : n2.fs(`sm`), y2 = s2 && c2 ? 3 : 4, b2 = s2 ? au(n2, c2 ? 9.8 : 14.9) : n2.fs(`xs`), x2 = () => new z(n2, { dir: `col`, align: `stretch`, gap: s2 ? l2(c2 ? 3 : 4) : 4, pad: [s2 ? l2(2) : 2, s2 ? l2(3) : 0, s2 ? l2(1) : 4, s2 ? l2(3) : 0] });
  if (Ei(m2, () => r2.map((e3) => +((M.linhThach ?? 0) >= g[e3].price)).join(``) + i2.map((e3) => `${ea(e3)}${+(xa(`ngoc`) >= $i(e3))}`).join(``), () => {
    let e3 = M.linhThach ?? 0;
    for (let i3 of r2) {
      let r3 = g[i3], o3 = e3 < r3.price, c3 = m2.add(x2()), u3 = () => Di(n2.scene, ai(c3), { title: P.item(i3), item: i3, price: r3.price, have: M.linhThach ?? 0, qty: 1, max: r3.stack > 1 ? ra(M.linhThach ?? 0, r3.price) : 1, confirmLabel: k(`ui.npc.buy`), lackSrc: oa(), body: (e4, t3, n3, r4) => {
        e4.add(Gi(t3, r4, P.itemDesc(i3), V.sub, { max: 2 })), e4.add(Gi(t3, r4, k(`ui.npc.have`, { n: A(nn(i3)) }), V.body));
      }, onconfirm: (e4) => {
        mr(``, `buy`), F(`buy`, { npc: t2, id: i3, qty: e4 }), ni();
      } }), f3 = c3.add(new z(n2, { dir: `row`, justify: `center` })).add(new Sa(n2, {}, { size: d2, noPin: true, compare: false, onselect: u3 }));
      f3.item = { uid: `shop-${i3}`, id: i3, qty: 1 }, ja([f3]);
      let p3 = f3.add(new z(n2, { abs: { x: 0, b: h2 }, w: f3.lay.w, dir: `row`, align: `center`, justify: `center`, gap: s2 ? l2(1) : 2 }));
      p3.add(new K(n2, `gems`, _2)), p3.add(new R(n2, {}, { ...Xr(v2, o3 ? I.rose200 : `#ffffff`, y2), weight: 900 }, A(r3.price)));
      let S3 = c3.add(new G(n2, {}, { px: b2, weight: 800, color: su, align: `center` }, P.item(i3), 1.2));
      S3.fit = 0.65, S3.onTap(u3), o3 && !s2 && c3.c.setAlpha(0.82), W(c3, () => {
        S3.text = P.item(i3);
      }, a2);
    }
    for (let e4 of i2) {
      let t3 = e4.give.items[0].id, r3 = !ea(e4), i3 = r3 || xa(`ngoc`) < $i(e4), u3 = m2.add(x2()), f3 = () => {
        r3 ? ti(n2.scene, ai(u3), P.item(t3), k(`ui.treasure.noRuns`)) : ho(n2.scene, ai(u3), e4, `ngoc`, o2);
      }, p3 = u3.add(new z(n2, { dir: `row`, justify: `center` })).add(new Sa(n2, {}, { size: d2, noPin: true, compare: false, onselect: f3 }));
      p3.item = { uid: `shop-${e4.id}`, id: t3, qty: 1 }, ja([p3]);
      let g2 = p3.add(new z(n2, { abs: { x: 0, b: h2 }, w: p3.lay.w, dir: `row`, align: `center`, justify: `center`, gap: s2 ? l2(1) : 2 }));
      g2.add(new K(n2, Aa.ngoc, _2)), g2.add(new R(n2, {}, { ...Xr(v2, i3 ? I.rose200 : `#ffffff`, y2), weight: 900 }, A($i(e4))));
      let S3 = u3.add(new G(n2, {}, { px: b2, weight: 800, color: su, align: `center` }, P.item(t3), 1.2));
      S3.fit = 0.65, S3.onTap(f3);
      let C2 = u3.add(new G(n2, {}, { px: s2 ? au(n2, c2 ? 8.5 : 12) : n2.fs(`xs`), weight: 700, color: r3 ? V.down : V.body, align: `center` }, ``, 1.2));
      i3 && !s2 && u3.c.setAlpha(0.82), W(u3, () => {
        S3.text = P.item(t3), C2.text = k(`ui.treasure.stockLeft`, { left: ea(e4), total: ha(e4), period: _a(e4.limit.per) });
      }, a2);
    }
  }, a2), j.short) _u(e2);
  else {
    let t3 = e2.foot.lay.pad;
    e2.foot.lay.pad = c2 ? [t3[0], l2(8), t3[2], l2(10)] : [l2(13.5), l2(18), l2(7.5), l2(18)];
    let r3 = e2.foot.add(new z(n2, { dir: `row`, align: `center`, gap: l2(c2 ? 6 : 7.5), grow: 1, shrink: 1 }));
    r3.add(new K(n2, `gems`, l2(c2 ? 25 : 40)));
    let i3 = r3.add(new z(n2, { dir: `col`, align: `start`, gap: 0 })), o3 = i3.add(new R(n2, {}, { px: au(n2, c2 ? 13 : 18.5), weight: 900, color: su }, ``)), s3 = i3.add(new R(n2, {}, { px: au(n2, c2 ? 10 : 13.5), weight: 700, color: V.title }, ``));
    W(r3, () => {
      o3.text = A(M.linhThach ?? 0), s3.text = k(`ui.money.linhThach`);
    }, a2);
  }
  let S2 = e2.foot.add(new U(n2, {}, { size: j.ctl, variant: `line`, icon: `knapsack`, text: k(`ui.why.ltSell`) }, () => {
    N.windows.inventory = true;
  }));
  e2.watch(() => S2.set({ text: k(`ui.why.ltSell`) }));
}
function yu(e2, t2) {
  if (!j.short) return ru(e2, t2);
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = j.short, a2 = iu(), o2 = (e3) => ou(n2, e3);
  gu(e2, t2, `teleport`);
  let s2 = e2.body.content.add(new z(n2, { dir: `col`, align: `stretch`, gap: i2 ? 10 : o2(a2 ? 8 : 14) })), c2 = (e3) => {
    F(`teleport`, { npc: t2, map: e3 }), N.npc = null;
  };
  Ei(s2, () => JSON.stringify([Jt.locale, Pl().map((e3) => [e3.realm, e3.maps.map((e4) => e4.id)]), M.visited, rn.mapId, Tl(), (M.linhThach ?? 0) >= Tl()]), () => {
    let t3 = M.linhThach ?? 0;
    for (let r3 of Pl()) {
      let l2;
      i2 ? l2 = s2.add(new yi(n2, {}, P.realm(r3.realm))).body : bu(l2 = s2.add(new z(n2, { dir: `col`, align: `stretch`, gap: o2(a2 ? 8 : 13) })), P.realm(r3.realm));
      let u2 = j.touch && !j.narrow, d2 = l2.add(new zi(n2, {}, a2 ? { cols: 1, gap: o2(6.5), width: () => e2.inner() } : i2 ? { min: 170, gap: 8, width: () => e2.inner() } : { cols: u2 ? 2 : 3, gap: o2(11), rowGap: o2(13), width: () => e2.inner() }));
      for (let e3 of r3.maps) {
        let r4 = Hs(e3.id), o3 = e3.id === rn.mapId, s3 = o3 ? `` : or(e3.id), l3 = r4 && !o3 && !s3, u3 = Vs(e3.id), f2 = Tl(e3.id), p2 = () => {
          let e4 = M.linhThach ?? 0;
          return o3 ? `` : s3 ? k(`ui.map.needLevel`, { level: s3 }) : r4 ? e4 < f2 ? k(`ui.welfare.recallLackLt`, { n: A(f2 - e4) }) : `` : k(`ui.npc.notSeen`);
        }, m2 = d2.add(new wu(n2, e3.id, { ratio: a2 ? 5.7 : i2 ? 2.2 : 1.78, here: o3, lock: !o3 && !l3 ? s3 ? i2 ? s3 : k(`ui.map.needLevel`, { level: s3 }) : k(`ui.npc.notSeen`) : ``, cost: f2, money: t3, sub: u3 ? k(`ui.map.sonMon`) : Zt(`content.map.${e3.id}.levelRange`, e3.levelRange), sm: u3 }, () => {
          let t4 = p2();
          l3 && (M.linhThach ?? 0) >= f2 ? c2(e3.id) : t4 && ti(n2.scene, ai(m2), ``, t4);
        }));
      }
    }
  }, r2), _u(e2, Tl);
}
function bu(e2, t2) {
  let n2 = e2.root, r2 = iu(), i2 = (e3) => ou(n2, e3), a2 = e2.add(new z(n2, { dir: `row`, align: `center`, gap: i2(7), pad: [0, 0, 0, i2(2)] }));
  a2.add(Si(n2, i2(r2 ? 9.5 : 15))), a2.add(new R(n2, { shrink: 1 }, { px: au(n2, r2 ? 12 : 16), weight: 800, color: Rr(V.link, 72, I.navy900) }, t2)), !r2 && (a2.add(new z(n2, { w: i2(23) })), a2.add(new ei(n2, { grow: 1, h: i2(2.5), minW: 12 }, (e3, t3, n3, r3) => {
    e3.fillStyle = `#bdd6f0`, e3.fillRect(0, 0, n3, r3);
  })));
}
var xu = { r: B.pill, fill: [[0, `#fffefa`], [1, `#fbf3e1`]], drop: [[1, 3, zr(0.16)]] }, Su = { r: B.pill, fill: `#ffffff`, drop: [[1, 3, zr(0.16)]] }, Cu = { r: B.pill, fill: `#dcfbe3`, drop: [[1, 3, zr(0.16)]] }, wu = class extends z {
  lockW = -1;
  ratio;
  face;
  art;
  veil;
  chip;
  lockL = null;
  padTop;
  side = false;
  subL;
  subPx;
  subW = -1;
  constructor(e2, t2, n2, r2) {
    let i2 = j.short, a2 = iu(), o2 = (t3) => ou(e2, t3), s2 = i2 ? B.lg : o2(a2 ? 7 : 12);
    super(e2, { dir: `col`, align: `stretch`, justify: `end`, gap: i2 ? 4 : o2(1), pad: a2 ? [o2(6), o2(10), o2(6), o2(11)] : i2 ? [30, 8, 6, 8] : [o2(38), o2(12), o2(9), o2(13)] }), this.ratio = n2.ratio, this.padTop = a2 ? o2(6) : i2 ? 30 : o2(38), this.side = a2, this.face = this.add(new L(e2, { abs: { x: 0, y: 0 } }, i2 ? `tele-card` : a2 ? `tele-card-m` : `tele-card-d`, { r: s2, fill: I.sky100, drop: [[2, 0, zr(0.22)], [2, 8, zr(0.1)]] })), this.art = this.add(Kt(`map/${t2}`) ? new ii(e2, { abs: { x: 0, y: 0 } }, Gt(`map/${t2}`), { r: s2, saturate: n2.lock ? 0.25 : 1 }) : new Xa(e2, { abs: { x: 0, y: 0 } }, { size: 44, art: Gt(`map/${t2}`), seen: !n2.lock, here: n2.here })), this.veil = this.add(new ei(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, n3, r3, s2 * t3), e3.clip(), a2 ? pu(e3, n3, r3, 0.1, 0.45, 0.8, n3 * 0.22, n3 * 0.33) : fu(e3, n3, r3, 0.45, 0.88, i2 ? 0.6 : 0.88), e3.restore();
    })), this.add(new G(e2, {}, { ...uu(i2 ? e2.fs(`lg`) : au(e2, a2 ? 11 : 17.5), i2 ? 3.5 : a2 ? 2 : 2.5), ...!i2 && { ls: a2 ? -0.4 : -1.4 } }, P.map(t2), 1.15)), this.subPx = i2 ? e2.fs(`xs`) : au(e2, a2 ? 9 : 14), this.subL = this.add(new H(e2, {}, { ...uu(this.subPx, i2 ? 3 : a2 ? 1.6 : 2), weight: 700, ...!i2 && { ls: a2 ? -0.2 : -0.8 } }, 1.25, 1, n2.sub));
    let c2 = (e3, t3) => a2 ? o2(t3) : i2 ? t3 : e3, l2 = (t3, n3, r3) => i2 ? e2.fs(r3) : au(e2, a2 ? n3 : t3), u2 = { abs: { r: c2(4, 4), y: c2(3.5, 3.5) } };
    if (n2.cost && !n2.here && !n2.lock) {
      let t3 = this.chip = this.add(new L(e2, { ...u2, dir: `row`, align: `center`, h: c2(31, 19), pad: [0, c2(15, 7), 0, c2(10, 4)], gap: c2(6, 3) }, `mau1411-tele-price`, xu));
      t3.add(new K(e2, `gems`, c2(24, 15))), t3.add(new R(e2, {}, { px: l2(18, 11.5, `sm`), weight: 900, color: n2.money < n2.cost ? lu : su }, A(n2.cost))), this.onTap(r2);
      return;
    }
    if (n2.here) (this.chip = this.add(new L(e2, { ...u2, dir: `row`, align: `center`, h: c2(23.5, 18), pad: [0, c2(9, 6)] }, `mau1411-tele-here`, Cu))).add(new R(e2, {}, { px: l2(14, 10.5, `xs`), weight: 800, color: `#176d47` }, k(`ui.servers.here`)));
    else if (n2.lock) {
      let t3 = this.chip = this.add(Po(e2, { ...u2, pad: [2, 7], gap: 4 }));
      t3.add(new Ur(e2, Jr(13), `padlock`)), this.lockL = t3.add(new H(e2, {}, { px: e2.fs(`xs`), weight: 700, color: V.body }, 1.3, i2 ? 0 : 3, n2.lock.replace(/\u00a0/g, ` `))), this.c.setAlpha(0.8);
    } else {
      let t3 = this.chip = this.add(new L(e2, { ...u2, dir: `row`, align: `center`, h: c2(22, 18), pad: [0, c2(6, 7), 0, c2(4, 5)], gap: c2(4, 3) }, `mau1411-tele-free`, Su));
      t3.add(new Ur(e2, c2(20, 14), `sparkles`)), t3.add(new R(e2, {}, { px: l2(15.5, 10.5, `xs`), weight: 800, color: `#1a429b` }, k(n2.sm ? `ui.kit.free` : `ui.npc.freeVip`)));
    }
    this.onTap(r2);
  }
  intrinsic() {
    if (this.lockL && this.lay.w) {
      let e3 = this.side ? this.lay.w * 0.45 : this.lay.w - 12 - 14 - Jr(13) - 4;
      Math.abs(e3 - this.lockW) > 0.5 && (this.lockW = e3, $r(this.lockL, this.root.fs(`xs`), e3, 0.75), this.lockL.setWrap(e3)), this.chip.measure();
      let [, t3, n3, r2] = this.lay.pad;
      this.side || (this.lay.pad = [Math.max(this.padTop, this.chip.mh + 10), t3, n3, r2]);
    }
    if (this.lay.w) {
      let [, e3, , t3] = this.lay.pad, n3 = this.lay.w - e3 - t3;
      Math.abs(n3 - this.subW) > 0.5 && (this.subW = n3, this.subL.setWrap(0), Qr(this.subL, this.subPx, n3, 0.8), this.subL.setWrap(n3));
    }
    let [e2, t2] = super.intrinsic(), n2 = this.lay.w ?? e2;
    return this.side && this.chip.measure(), [n2, Math.max(t2, n2 / this.ratio, this.side ? this.chip.mh + 12 : 0)];
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of [this.face, this.art, this.veil]) e3 instanceof Xa ? e3.lay.abs = { x: (n2 - e3.mw) / 2, y: (r2 - e3.mh) / 2 } : (e3.lay.w = n2, e3.lay.h = r2, e3.measure());
    super.arrange(e2, t2, n2, r2);
  }
}, Tu = { chinh: { icon: `sun`, tone: `blue`, c: I.blue500, lit: `#d4e8ff` }, ta: { icon: `moon`, tone: `navy`, c: I.purple600, lit: `#ecd6ff` } }, Eu = (e2) => gn(e2 / 1e3);
function Du(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = { result: null };
  if (e2.onOpen(() => F(`warInfo`, {}), 5e3), j.short) {
    let a2 = e2.body.content.add(new z(n2, { dir: `col`, align: `stretch` }));
    Ei(a2, () => Jt.locale, () => {
      Ou(e2, a2), ku(e2, a2, i2);
    }, r2), Uu(e2, t2, r2, null);
    return;
  }
  Wu(e2, t2, i2);
}
function Ou(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = j.narrow, a2 = j.short, o2 = a2 ? 6 : 10, s2 = Kt(`art/win-war-field`), c2 = t2.add(new Ji(n2, {}, { url: s2 ? Gt(`art/win-war-field`) : Kt(`art/win-war`) ? Gt(`art/win-war`) : ``, focus: [0.5, 0.5], minH: a2 ? 150 : i2 ? 240 : 300, pad: [o2, o2, o2, o2], align: `stretch` }));
  c2.content.lay.grow = 1, c2.content.lay.justify = `between`;
  let l2 = { body: c2.content.add(new z(n2, { dir: `col`, align: `stretch`, gap: 2, pad: a2 ? [0, 2] : [0, 4] })) }, u2 = c2.content.add(new z(n2, { dir: `col`, align: `stretch`, gap: 4, pad: a2 ? [0, 2] : [0, 4] })), d2 = () => e2.inner() - o2 * 2 - (a2 ? 4 : 8), f2 = () => {
    let e3 = Oc(), t3 = e3.msg;
    return JSON.stringify([Jt.locale, e3.mySide, e3.how, e3.live, t3?.phase, t3?.entry, t3?.signed, t3?.week, !!e3.sc, t3?.sides, t3?.online, t3?.me, t3?.last, e3.open]);
  };
  Ei(l2.body, f2, () => {
    let e3 = Oc(), t3 = e3.msg, i3 = l2.body.add(new Ca(n2, {}, { width: d2, gap: 10, rowGap: 6, justify: `between` })), a3 = i3.add(Mo(n2, { dir: `col`, align: `start`, gap: 0 })), o3 = () => {
      let e4 = bn.msg;
      return e4 ? Eu((e4.phase === `live` ? e4.endsAt : e4.startsAt) - Cn.sec) : ``;
    }, s3 = t3 ? t3.phase === `live` ? k(`ui.war.liveCap`) : t3.phase === `announce` ? k(`ui.war.announceCap`) : k(`ui.war.nextCap`, { when: Qt(t3.startsAt) }) : k(`ui.war.asking`), c3 = t3?.phase === `live` ? I.jade200 : t3?.phase === `announce` ? I.gold200 : `#ffffff`, u3 = Zs(a3, o3(), s3, c3, new Ur(n2, Jr(22), t3?.phase === `announce` ? `hourglass` : `crossed-swords`));
    W(u3, () => {
      u3.text = o3();
    }, r2);
    let f3 = i3.add(Mo(n2, { dir: `col`, align: `end`, gap: 2 }, `right`));
    f3.add(new fi(n2, {}, k(`ui.war.rules`), yc())), t3?.entry && $s(f3, `crossed-swords`, t3.entry.free > 0 ? k(`ui.war.entry.free`, { n: t3.entry.free }) : k(`ui.war.entry.freeUsed`), t3.entry.free > 0 ? I.jade200 : void 0), $s(f3, g.chinhTaLenh?.icon ?? `crossed-swords`, k(`ui.war.entry.tickets`, { n: e3.tickets }), e3.tickets > 0 ? I.gold200 : void 0), t3?.signed && e3.open && !e3.live && $s(f3, `three-friends`, k(`ui.war.signedCount`, { n: A(t3.signed) })), t3?.week !== void 0 && $s(f3, `podium-winner`, k(`ui.war.week`, { n: A(t3.week) }));
  }, r2), Ei(u2, f2, () => {
    let e3 = Oc(), t3 = e3.msg, r3 = u2.add(new z(n2, { dir: `row`, align: `center`, gap: i2 ? 6 : 10 }));
    if (Vu(r3, `chinh`, e3), r3.add(new K(n2, `crossed-swords`, i2 ? 28 : 56)), Vu(r3, `ta`, e3), e3.sc && u2.add(new Hu(n2, e3.share)), t3?.me) {
      let e4 = u2.add(new va(n2, { pad: [2, 0, 0, 0] }, 0, 0)), r4 = (t4, r5) => e4.add(new R(n2, {}, Xr(n2.fs(`xs`), r5, 3), t4));
      r4(P.warRank(t3.me.rank ?? 1), I.gold200), r4(` · ${k(`ui.war.points`)} `, `#ffffff`), r4(A(t3.me.points), I.gold200), r4(` · ${k(`ui.war.kills`)} `, `#ffffff`), r4(String(t3.me.kills), I.gold200), r4(` · ${k(`ui.war.assists`)} `, `#ffffff`), r4(String(t3.me.assists), I.gold200);
    } else t3?.last && t3.phase !== `live` && u2.add(new H(n2, {}, Xr(n2.fs(`xs`), I.gold200, 3), 1.45, 0, Au(t3.last)));
  }, r2);
}
function ku(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = j.narrow, o2 = ju() && !j.short, s2 = !a2, c2 = s2 ? t2.add(new z(r2, { dir: `row`, align: `start`, gap: 20, pad: [6, 4, 0, 4] })) : null, l2 = c2 ? c2.add(new z(r2, { dir: `col`, align: `stretch`, grow: 1, basis0: true, shrink: 1, gap: 6 })) : t2, u2 = c2 ? c2.add(new z(r2, { dir: `col`, align: `stretch`, grow: 1.3, basis0: true, shrink: 1, gap: 6 })) : t2, d2 = () => s2 ? (e2.inner() - 36) / 2 : e2.inner(), f2 = u2.add(new yi(r2, {}, k(`ui.war.rewardsMail`)));
  f2.title.lay.shrink = 0;
  let p2 = f2.head.add(new Fi(r2, {}, { glyph: g.chienHuan.icon ?? `gems`, label: P.item(Ye), amount: nn(Ye), flat: true }));
  W(p2, () => {
    p2.amount = nn(Ye);
  }, i2);
  let m2 = f2.head.add(new U(r2, {}, { size: j.row, variant: `line`, icon: `swap-bag`, ...j.narrow && !j.short ? { tip: k(`ui.guild.exchange`) } : { text: k(`ui.guild.exchange`) } }, () => {
    N.npc = { id: Me.war.npc, kind: `exchange` };
  }));
  j.narrow && !j.short && (p2.measure(), m2.measure(), Qr(f2.title, o2 ? Mu(r2, 9.9) : r2.fs(`lg`), d2() - 10 - 21 - p2.mw - m2.mw - 4, 0.8));
  let h2 = f2.body.add(new z(r2, { dir: `col`, align: `stretch`, gap: 6 })), _2 = h2.add(new Ca(r2, {}, { width: d2, gap: 6, rowGap: 4 })), v2 = _2.add(new ji(r2, {}, Dc().map(([e3, t3]) => [e3, t3]), n2.result ?? Oc().res0, (e3) => {
    n2.result = e3, x2();
  }, { size: a2 ? `md` : `lg`, ...o2 && { fit: { px: Mu(r2, 8.4), h: Nu(r2, 19.5), w: Nu(r2, 39) } } }));
  _2.add(new H(r2, {}, { px: o2 ? Mu(r2, 7.4) : r2.fs(`xs`), weight: 500, color: V.sub }, 1.45, 0, k(`ui.war.huanBonus`, { per: 4, max: 10 })));
  let y2 = h2.add(new z(r2, { dir: `row` })), b2 = ``, x2 = () => {
    let e3 = Oc(), t3 = n2.result ?? e3.res0, i3 = Ec(t3, e3), a3 = JSON.stringify([t3, i3]);
    if (v2.value = t3, a3 === b2) return;
    b2 = a3, y2.clear();
    let c3 = y2.add(new Ma(r2, {}, i3, o2 ? Nu(r2, i3.items.length <= 8 ? 36 : 30) : s2 ? i3.items.length <= 5 ? 60 : 44 : i3.items.length <= 8 ? 44 : 30, { bound: false, exact: o2 }));
    ja(c3.cells);
  };
  W(y2, x2, i2), Do(l2, { ...s2 && { chips: true, btn: `line` }, stats: () => s2 ? [{ icon: `bloody-sword`, value: A(M.record?.pvpKills ?? 0), label: k(`ui.act.pvpKills`) }, { icon: `podium-winner`, value: ``, label: ko(`pvp`) }, { icon: `flag-objective`, value: A(Ht(M.record, `war`).w), label: k(`ui.act.wins`) }] : [{ icon: `bloody-sword`, value: A(M.record?.pvpKills ?? 0), label: `${k(`ui.act.pvpKills`)} · ${ko(`pvp`)}` }, { icon: `podium-winner`, value: A(Ht(M.record, `war`).w), label: k(`ui.act.wins`) }, { icon: `cycle`, value: A(Ht(M.record, `war`).n), label: k(`ui.act.runs`) }], boards: [{ kind: `war`, label: k(`ui.war.weekBoard`), week: { tiers: () => {
    let e3 = wc();
    return Cc.map((t3, n3) => ({ title: k(`ui.arena.rank`, { n: t3.from === t3.top ? t3.top : `${t3.from}–${t3.top}` }), place: n3, mark: n3 + 1, reward: { items: [{ id: Ye, qty: t3.qty }] }, highlight: e3 !== void 0 && e3 >= t3.from && e3 <= t3.top, titleId: t3.from === t3.top ? Oe(t3.top) ?? void 0 : void 0, titleNote: t3.top === 1 ? k(`ui.war.titleWeek`) : void 0 }));
  }, settle: () => k(`ui.arena.settle`, { time: xr(Sc()) }) } }, { kind: `pvp`, label: k(`ui.rank.pvp`) }] });
  let S2 = l2.add(new z(r2, { dir: `row`, align: `center`, justify: `center`, gap: 8, pad: [4, 0, 0, 0] }));
  Ei(S2, () => JSON.stringify([Jt.locale, !!bn.msg?.entry?.auto]), () => {
    if (bn.msg?.entry?.auto) {
      let t4 = S2.add(new U(r2, {}, { size: j.row, variant: `line`, icon: `calendar`, text: k(`ui.war.auto`), ...o2 && { px: Mu(r2, 9), dims: { minW: Nu(r2, 100), h: Nu(r2, 27) } } }, () => Za(e2.scene, ai(t4), (e3, t5, n3, r3) => Bu(e3, r3), { width: 380 })));
    }
    let t3 = S2.add(new U(r2, {}, { size: j.row, variant: `line`, icon: `scroll-unfurled`, text: k(`ui.war.rules`), ...o2 && { px: Mu(r2, 9), dims: { minW: Nu(r2, 115), h: Nu(r2, 27) } } }, () => Za(e2.scene, ai(t3), (e3) => {
      e3.add(Oo(r2, {}, Tc(a2)));
      for (let t4 of bc()) e3.add(new G(r2, {}, { px: r2.fs(`sm`), weight: 500, color: V.body }, `• ${t4}`, 1.45));
    }, { width: 460 })));
  }, i2);
}
var Au = (e2) => k(`ui.war.last`, { result: e2.winner === `draw` ? k(`ui.war.drawResult`) : k(`ui.war.wonResult`, { name: xc(e2.winner) }), a: e2.scores.chinh, b: e2.scores.ta }), ju = () => j.dev === `phone`, Mu = (e2, t2) => Pr(t2, e2) ?? (ju() ? t2 * Fr() * e2.tz / (0.9 * ln()) : t2 * e2.k * e2.tz) * Mr(t2), Nu = (e2, t2) => Nr(e2, t2) ?? (ju() ? Wi(t2 / cn(), e2) : t2), Pu = (e2) => e2, Fu = (e2, t2) => (e2.lay.h = t2, e2), Iu = `art/win-war-stage`, Lu = () => Gt(Kt(Iu) ? Iu : `art/win-war`), Ru = { w: 170, h: 42.75, px: 20.5, pxLong: 14.5 }, zu = (e2) => e2.charAt(0).toLocaleUpperCase() + e2.slice(1);
function Bu(e2, t2) {
  let n2 = e2.root, r2 = bn.msg?.entry?.auto, i2 = Oc();
  if (!r2) return;
  let a2 = { s: [...r2.s], tk: !!r2.tk }, o2 = { disabled: !i2.levelOk, reason: i2.why }, s2 = () => F(`warAuto`, { s: a2.s, tk: a2.tk }), c2 = e2.add(new Ca(n2, {}, { width: () => t2 - 24, gap: 6, rowGap: 6 }));
  he.forEach((e3, t3) => c2.add(new pa(n2, {}, { text: e3, checked: a2.s.includes(t3), ...o2 }, (e4) => {
    a2.s = e4 ? [...a2.s, t3] : a2.s.filter((e5) => e5 !== t3), s2();
  }))), e2.add(new pa(n2, {}, { text: k(`ui.war.autoTicket`), checked: a2.tk, ...o2 }, (e3) => {
    a2.tk = e3, s2();
  }));
  for (let t3 of [`ui.war.autoHelp`, `ui.war.autoHelp2`, `ui.war.autoHelp3`]) e2.add(new G(n2, {}, { px: n2.fs(`xs`), weight: 500, color: V.sub }, k(t3), 1.45));
}
function Vu(e2, t2, n2) {
  let r2 = e2.root, i2 = j.narrow, a2 = n2.msg, o2 = n2.mySide === t2, s2 = e2.add(new z(r2, { dir: `row`, align: `center`, gap: i2 ? 6 : 8, grow: 1, basis0: true, shrink: 1 })), c2 = new Vi(r2, {}, { size: i2 ? 38 : 60, icon: Tu[t2].icon, tone: Tu[t2].tone, iconSize: Jr(i2 ? 20 : 32) }), l2 = new z(r2, { dir: `col`, align: t2 === `ta` ? `end` : `start`, grow: 1, shrink: 1 });
  l2.add(new R(r2, { shrink: 1 }, { ...Xr(r2.fs(j.short ? `sm` : `lg`), `#ffffff`, i2 ? 3 : 4.5), weight: o2 ? 900 : 800, align: t2 === `ta` ? `right` : `left` }, xc(t2)));
  let u2 = n2.live && a2?.sides ? `${k(`ui.war.players`, { n: a2.sides[t2] })}${o2 ? ` · ${k(`ui.war.yours`)}` : ``}` : n2.live && a2 ? k(`ui.war.players`, { n: a2.online[t2] }) : ``;
  u2 && l2.add(new R(r2, { shrink: 1 }, Xr(r2.fs(`xs`), I.gold200, 3.5), u2));
  let d2 = n2.sc ? new R(r2, {}, { ...Xr(r2.fs(j.short ? `xl` : `x2`), Tu[t2].lit, i2 ? 5 : 7), weight: 900 }, String(n2.sc[t2])) : null;
  for (let e3 of t2 === `ta` ? [d2, l2, c2] : [c2, l2, d2]) e3 && s2.add(e3);
}
var Hu = class extends ei {
  constructor(e2, t2) {
    super(e2, { h: 10 }, (e3, n2, r2, i2) => {
      let a2 = 4 * n2;
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, r2, i2, a2), e3.clip();
      let o2 = e3.createLinearGradient(0, 0, 0, i2);
      o2.addColorStop(0, `#ecd6ff`), o2.addColorStop(1, I.purple600), e3.fillStyle = o2, e3.fillRect(0, 0, r2, i2);
      let s2 = r2 * t2 / 100, c2 = e3.createLinearGradient(0, 0, 0, i2);
      c2.addColorStop(0, I.navy200), c2.addColorStop(1, I.blue500), e3.fillStyle = c2, e3.fillRect(0, 0, s2, i2), e3.fillStyle = `#ffffff`, e3.fillRect(s2 - n2, 0, n2, i2), e3.restore(), e3.strokeStyle = I.navy800, e3.lineWidth = n2, e3.beginPath(), e3.roundRect(n2 / 2, n2 / 2, r2 - n2, i2 - n2, a2), e3.stroke();
    }), this.update(t2.toFixed(2));
  }
};
function Uu(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = Ru, o2 = Pu(a2.h), s2 = new br();
  e2.onDispose(() => s2.done());
  let c2 = (e3, t3 = false) => r2 ? { ...e3, icon: void 0, px: Mu(i2, t3 ? a2.pxLong : a2.px), dims: { minW: a2.w, h: e3.variant === `gold` ? o2 : 36 } } : { size: j.short ? j.ctl : `lg`, ...e3 }, l2 = (e3, t3 = false) => c2({ variant: `gold`, ...e3 }, t3), u2 = () => {
    let e3 = fr();
    return s2.run(() => F(`warJoin`, { npc: t2 }), { until: () => e3() || bn.msg?.phase !== `live` && !!bn.msg?.entry?.entered });
  }, d2 = () => s2.run(() => F(`warLeave`, { npc: t2 }), { until: fr() }), f2 = e2.foot.add(new G(i2, { grow: 1, shrink: 1 }, { px: i2.fs(`xs`), weight: 500, color: V.sub }, ``, 1.45)), p2 = r2 ?? e2.foot.add(new z(i2, { dir: `row`, align: `center`, gap: 6 })), m2 = null, h2 = null, g2 = null, _2 = () => {
    r2 && m2 && Fu(m2, m2.variant === `gold` ? o2 : 36);
  };
  Ei(p2, () => {
    let e3 = Oc();
    return JSON.stringify([Jt.locale, e3.inWar, e3.open, e3.levelOk, e3.how, e3.live, e3.shut, !!e3.msg]);
  }, () => {
    let e3 = Oc();
    if (m2 = null, h2 = null, g2 = null, e3.inWar) m2 = p2.add(new U(i2, {}, c2({ variant: `line`, icon: `exit-door`, text: k(`ui.war.leave`), tip: k(`ui.war.leaveNote`, { pct: Qe * 100 }) }), d2));
    else if (e3.open && e3.levelOk && e3.how === `again` && !e3.live) r2 ? g2 = p2.add(new R(i2, { h: o2 }, { px: Mu(i2, a2.pxLong), weight: 800, color: I.jade200, align: `center` }, ``)) : h2 = p2.add(new bi(i2, {}, { size: j.ctl, icon: `hourglass`, text: ``, ready: () => false }, () => {
    }));
    else if (e3.shut) m2 = p2.add(new U(i2, {}, l2({ icon: `crossed-swords`, text: k(`ui.war.signup`), disabled: true, reason: e3.why }, true)));
    else if (e3.open && e3.levelOk) {
      let t3 = e3.how === `none` ? () => new U(i2, {}, c2({ variant: `line`, icon: `cut-diamond`, text: k(`ui.war.buyTicket`) }), () => {
        Fn(`hot`);
      }) : null;
      t3 && !r2 && p2.add(t3()), m2 = p2.add(new U(i2, {}, l2({ icon: `crossed-swords`, text: e3.how === `again` ? k(`ui.war.enter`) : e3.live ? k(`ui.war.signupNow`) : k(`ui.war.signup`), disabled: e3.how === `none`, reason: e3.why }), u2)), t3 && r2 && p2.add(Fu(t3(), 36));
    } else m2 = p2.add(new U(i2, {}, l2({ icon: `crossed-swords`, text: k(`ui.war.signup`), disabled: true, reason: e3.why }, e3.levelOk)));
    _2();
  }, n2), W(p2, () => {
    let e3 = Oc(), t3 = e3.msg, n3 = s2.on;
    if (f2.text = e3.note, f2.style({ color: !e3.levelOk && !e3.inWar ? V.down : e3.levelOk ? V.sub : V.title }), h2 || g2) {
      let e4 = k(`ui.war.signedBtn`, { time: Eu((t3?.startsAt ?? 0) - Cn.sec) });
      h2 && h2.btn.set({ text: e4 }), g2 && (g2.text = e4);
    } else m2 && e3.shut && e3.levelOk && t3 ? m2.set({ text: k(`ui.war.joinIn`, { time: Eu(Ve(t3.endsAt + 1e3).startsAt - Ae[0].announceMs - Cn.sec) }) }) : m2 && !e3.inWar && !(e3.open && e3.levelOk) && m2.set({ text: t3 && !e3.open && e3.levelOk ? k(`ui.war.joinIn`, { time: Eu(t3.startsAt - Ae[0].announceMs - Cn.sec) }) : k(`ui.war.signup`) });
    m2?.set({ busy: n3 }), _2();
  }, n2);
}
function Wu(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = e2.body.content, o2 = vc(e2), { P: s2, L: c2, F: l2 } = o2, u2 = new br();
  e2.onDispose(() => u2.done());
  let d2 = () => {
    let e3 = fr();
    return u2.run(() => F(`warJoin`, { npc: t2 }), { until: () => e3() || bn.msg?.phase !== `live` && !!bn.msg?.entry?.entered });
  }, f2 = () => u2.run(() => F(`warLeave`, { npc: t2 }), { until: fr() }), p2 = Ys({ stats: () => [{ icon: `bloody-sword`, value: A(M.record?.pvpKills ?? 0), label: `${k(`ui.act.pvpKills`)} · ${ko(`pvp`)}` }, { icon: `podium-winner`, value: A(Ht(M.record, `war`).w), label: k(`ui.act.wins`) }, { icon: `cycle`, value: A(Ht(M.record, `war`).n), label: k(`ui.act.runs`) }], boards: [{ kind: `war`, label: k(`ui.war.weekBoard`), week: { tiers: () => {
    let e3 = wc();
    return Cc.map((t3, n3) => ({ title: k(`ui.arena.rank`, { n: t3.from === t3.top ? t3.top : `${t3.from}–${t3.top}` }), place: n3, mark: n3 + 1, reward: { items: [{ id: Ye, qty: t3.qty }] }, highlight: e3 !== void 0 && e3 >= t3.from && e3 <= t3.top, titleId: t3.from === t3.top ? Oe(t3.top) ?? void 0 : void 0, titleNote: t3.top === 1 ? k(`ui.war.titleWeek`) : void 0 }));
  }, settle: () => k(`ui.arena.settle`, { time: xr(Sc()) }) } }, { kind: `pvp`, label: k(`ui.rank.pvp`) }] }), m2 = () => Ws(e2.scene, k(`ui.war.rules`), Tc(false), [...yc().map((e3) => e3[1]), ...bc()]), h2 = () => Gu(e2), _2 = () => {
    let e3 = bn.msg;
    return e3 ? Eu((e3.phase === `live` ? e3.endsAt : e3.startsAt) - Cn.sec) : `—`;
  }, v2 = (e3) => zu(e3 ? e3.phase === `live` ? k(`ui.war.liveCap`) : e3.phase === `announce` ? k(`ui.war.announceCap`) : k(`ui.war.nextCap`, { when: Qt(e3.startsAt) }) : k(`ui.war.asking`)), y2 = () => {
    let e3 = Oc(), t3 = e3.msg;
    return JSON.stringify([Jt.locale, e3.mySide, e3.how, e3.live, e3.tickets, e3.open, e3.shut, e3.inWar, e3.levelOk, t3?.phase, t3?.entry, t3?.signed, t3?.week, e3.sc, t3?.sides, t3?.online, t3?.me, t3?.last]);
  }, b2 = gc(a2, o2, { url: Lu(), h: s2 ? 500 : 440, focus: [0.5, s2 ? 0 : 0.12], ...s2 && { zoom: 1.1 } });
  b2.seal();
  let x2 = b2.put(new z(r2, { dir: `col`, align: `start`, gap: 0 }), () => [c2(s2 ? 28 : 33), c2(s2 ? 31 : 23) - fc(o2, s2 ? 62 : 64)]), S2 = b2.put(new z(r2, { dir: `col`, align: `end`, gap: 0 }), (e3, t3, n3) => [e3 - c2(s2 ? 124 : 90) - n3.mw, c2(s2 ? 39 : 37) - fc(o2, s2 ? 28 : 27)]);
  b2.put(_c(r2, c2(s2 ? 70 : 55), m2), (e3, t3, n3) => [e3 - c2(s2 ? 22 : 16) - (n3.lay.w ?? 0), c2(s2 ? 25 : 20)]);
  let C2 = b2.put(new z(r2, { dir: `row`, align: `end` }), (e3, t3, n3) => {
    let r3 = s2 ? c2(32) : Oc().sc ? c2(60) : 0, i3 = s2 ? c2(35) : r3;
    return n3.lay.w = e3 - r3 - i3, [r3, t3 - c2(s2 ? 27 : 42) - n3.mh];
  });
  Ei(C2, y2, () => {
    let t3 = Oc(), n3 = t3.msg, i3 = (e3) => {
      let r3 = t3.live && n3?.sides ? n3.sides[e3] : t3.live && n3 ? n3.online[e3] : void 0;
      return [r3 === void 0 ? `` : k(`ui.war.players`, { n: r3 }), t3.mySide === e3 ? k(`ui.war.yours`) : ``].filter(Boolean).join(` · `);
    }, a3 = (n4) => {
      let a4 = !s2 && !t3.sc, o4 = C2.add(new z(r2, { dir: `col`, align: a4 ? `center` : n4 === `ta` ? `end` : `start`, shrink: 1, ...a4 ? { w: c2(586) } : {} })), u3 = l2(s2 ? t3.sc ? 40 : 48 : 40), d3 = o4.add(new H(r2, {}, { ...X(u3, `#ffffff`, t3.mySide === n4 ? 900 : 800), align: n4 === `ta` ? `right` : `left` }, 1.1, 0, xc(n4)));
      t3.sc && is(d3, u3, (e2.inner() - c2(s2 ? 67 : 120)) * 0.28, 0.7);
      let f3 = i3(n4);
      f3 && o4.add(new R(r2, {}, X(l2(s2 ? t3.sc ? t3.mySide === n4 ? 26 : 30 : 36 : 28)), f3));
    };
    a3(`chinh`);
    let o3 = C2.add(new z(r2, { dir: `row`, align: `center`, justify: `center`, grow: 1, shrink: 0, gap: c2(s2 ? 22 : 18) }));
    t3.sc && (o3.add(new R(r2, {}, X(l2(s2 ? 74 : 62), `#ffffff`, 900), A(t3.sc.chinh))), o3.add(new K(r2, `crossed-swords`, c2(s2 ? 92 : 76))), o3.add(new R(r2, {}, X(l2(s2 ? 74 : 62), `#ffffff`, 900), A(t3.sc.ta)))), a3(`ta`);
  }, i2), Ei(x2, y2, () => {
    let e3 = Oc(), t3 = e3.msg, n3 = x2.add(new R(r2, {}, X(l2(s2 ? 62 : 64), `#ffffff`, 900), _2()));
    W(n3, () => {
      n3.text = _2();
    }, i2), x2.add(new H(r2, {}, X(l2(s2 ? 36 : 30)), 1.15, 0, v2(t3))).setWrap(c2(s2 ? 500 : 560)), t3?.signed && e3.open && !e3.live && x2.add(new R(r2, { pad: [c2(s2 ? 8 : 6), 0, 0, 0] }, X(l2(s2 ? 33 : 32)), k(`ui.war.signedCount`, { n: A(t3.signed) })));
    let a3 = t3?.me ? `${P.warRank(t3.me.rank ?? 1)} · ${k(`ui.war.points`)} ${A(t3.me.points)} · ${k(`ui.war.kills`)} ${t3.me.kills} · ${k(`ui.war.assists`)} ${t3.me.assists}` : t3?.last && t3.phase !== `live` ? Au(t3.last) : ``;
    a3 && x2.add(new R(r2, { pad: [c2(6), 0, 0, 0] }, X(l2(s2 ? 28 : 24), I.gold200), a3));
  }, i2), Ei(S2, y2, () => {
    let e3 = Oc(), t3 = e3.msg, n3 = (e4, t4 = `#ffffff`) => S2.add(new R(r2, { h: c2(s2 ? 41 : 40) }, X(l2(s2 ? 28 : 27), t4), e4));
    t3?.entry && n3(t3.entry.free > 0 ? k(`ui.war.entry.free`, { n: t3.entry.free }) : k(`ui.war.entry.freeUsed`)), n3(k(`ui.war.entry.tickets`, { n: e3.tickets }), e3.tickets > 0 ? I.gold200 : `#ffffff`), t3?.week !== void 0 && n3(k(`ui.war.week`, { n: A(t3.week) }));
  }, i2);
  let w2 = a2.add(new z(r2, s2 ? { dir: `col`, align: `stretch`, pad: [c2(21), c2(22), c2(25), c2(28)] } : { dir: `row`, align: `start`, pad: [c2(13), c2(21), c2(30), c2(36)] })), T2 = w2.add(new z(r2, { dir: `col`, align: `start`, gap: 0, ...s2 ? {} : { w: c2(610) } })), E2 = T2.add(new z(r2, { dir: `row`, align: `center`, gap: c2(12), ...s2 ? { w: e2.inner() - c2(50) } : { w: c2(610) } }));
  s2 || E2.add(Si(r2, c2(20)));
  let D2 = k(`ui.war.rewardsMail`), ee2 = s2 ? null : E2.add(new R(r2, { shrink: 1 }, { px: l2(27), weight: 800, color: qu }, D2));
  s2 ? E2.add(new G(r2, { grow: 1, w: 0 }, { px: l2(36), weight: 800, color: V.title }, D2, 1.15)) : E2.add(new z(r2, { grow: 1 })), E2.add(new K(r2, g.chienHuan.icon ?? `gems`, c2(s2 ? 53 : 33)));
  let O2 = E2.add(new R(r2, {}, { px: l2(s2 ? 36 : 27), weight: 800, color: V.value }, A(nn(Ye))));
  W(O2, () => {
    O2.text = A(nn(Ye));
  }, i2), E2.add(new z(r2, { w: c2(s2 ? 16 : 14) })), E2.add(Us(r2, c2(s2 ? 64 : 45), { icon: `swap-bag`, text: k(`ui.guild.exchange`), px: l2(s2 ? 36 : 24), w: c2(s2 ? 155 : 110) }, () => {
    N.npc = { id: Me.war.npc, kind: `exchange` };
  })), ee2 && Qr(ee2, l2(27), c2(345), 0.7);
  let te2 = T2.add(new z(r2, { pad: [c2(s2 ? 25 : 10), 0, 0, c2(s2 ? 4 : 23)] })).add(new ji(r2, { gap: c2(s2 ? 21 : 12) }, Dc().map(([e3, t3]) => [e3, t3]), n2.result ?? Oc().res0, (e3) => {
    n2.result = e3, ie2();
  }, { size: `lg`, fit: { px: l2(s2 ? 34 : 22), h: c2(s2 ? 64 : 48), w: c2(s2 ? 173 : 146), pad: c2(10) } })), ne2 = T2.add(new z(r2, { dir: `row`, pad: [c2(s2 ? 19 : 20), 0, 0, c2(s2 ? 4 : 21)] })), re2 = ``, ie2 = () => {
    let t3 = Oc(), i3 = n2.result ?? t3.res0, a3 = Ec(i3, t3), o3 = JSON.stringify([i3, a3]);
    if (te2.value = i3, o3 === re2) return;
    re2 = o3, ne2.clear();
    let u3 = c2(s2 ? 150 : 96), d3 = c2(s2 ? 23 : 18), f3 = s2 ? e2.inner() - c2(55) : c2(590), p3 = a3.items.length || 1;
    Qs(ne2, a3, Math.min(u3, (f3 - d3 * (p3 - 1)) / p3), d3, l2(s2 ? 40 : 30)), r2.dirty();
  };
  W(ne2, ie2, i2);
  let ae2 = s2 ? w2.add(new z(r2, { dir: `col`, align: `stretch`, gap: 0, pad: [c2(30), 0, 0, c2(2)] })) : w2.add(new z(r2, { dir: `col`, align: `end`, grow: 1, gap: 0, pad: [c2(15), 0, 0, 0] })), oe2 = ae2.add(new z(r2, { dir: `col`, align: `center`, gap: c2(s2 ? 10 : 8), ...s2 ? {} : { pad: [0, c2(30), 0, 0] } })), se2 = ae2.add(new z(r2, { dir: `row`, ...s2 ? {} : { justify: `end` } })), ce2 = c2(s2 ? 962 : 465), le2 = c2(s2 ? 150 : 100);
  Ei(oe2, () => {
    let e3 = Oc();
    return JSON.stringify([Jt.locale, e3.inWar, e3.open, e3.levelOk, e3.how, e3.live, e3.shut, !!e3.msg, !!bn.msg?.entry?.auto]);
  }, () => {
    let t3 = Oc(), n3 = t3.msg, a3 = !!n3?.entry?.auto, g2 = (t4, n4 = V.body) => {
      t4 && oe2.add(new H(r2, {}, { px: l2(s2 ? 32 : 24), weight: 600, color: n4, align: `center` }, 1.3, 0, t4)).setWrap(s2 ? e2.inner() - c2(60) : c2(560));
    }, _3 = false;
    if (t3.inWar) oe2.add(Fu(new U(r2, {}, { variant: `line`, icon: `exit-door`, text: k(`ui.war.leave`), px: l2(s2 ? 48 : 34), dims: { w: ce2, h: le2 } }, f2), le2));
    else if (!t3.levelOk) {
      let e3 = oe2.add(new z(r2, { dir: `row`, align: `center`, gap: c2(18), w: ce2 }));
      e3.add(new H(r2, { grow: 1, shrink: 1 }, { px: l2(s2 ? 38 : 27), weight: 800, color: Ju }, 1.3, 0, k(`ui.npc.needRealm`, { level: Sn(9), mine: Sn(t3.level) }))).setWrap(ce2 - c2(s2 ? 320 : 230)), e3.add(Us(r2, c2(s2 ? 95 : 70), { icon: `calendar`, text: k(`ui.road.title`), px: l2(s2 ? 40 : 28), w: c2(s2 ? 300 : 210) }, () => {
        N.activityTab = `roadmap`, ar(`activity`, true);
      }));
    } else if (t3.shut || !t3.open || t3.how === `again` && !t3.live) {
      _3 = true;
      let e3 = j.dev === `tablet`, n4 = t3.how === `again` && !t3.live, o3 = e3 || n4, u3 = e3 ? c2(330) : o3 ? ce2 - c2(44) : ce2 - c2(s2 ? 451 : 308), d3 = oe2.add(new L(r2, { w: e3 ? void 0 : ce2, minH: c2(s2 ? 212 : 150), dir: o3 ? `col` : `row`, align: `center`, gap: c2(16), pad: o3 ? [c2(16), c2(22)] : [c2(s2 ? 22 : 16), c2(s2 ? 24 : 22), c2(s2 ? 22 : 16), c2(s2 ? 48 : 40)] }, `gon-war-wait`, { ...Ir.goldSoft, r: c2(s2 ? 42 : 34) })), f3 = d3.add(new z(r2, { dir: `col`, align: `start`, grow: 1, shrink: 1, gap: c2(2) })), p3 = f3.add(new R(r2, { shrink: 1 }, { px: l2(s2 ? 44 : 32), weight: 800, color: I.navy950 }, ``)), m3 = f3.add(new R(r2, { shrink: 1 }, { px: l2(s2 ? 44 : 32), weight: 800, color: I.navy950 }, ``)), g3 = f3.add(new H(r2, { shrink: 1 }, { px: l2(s2 ? 30 : 23), weight: 700, color: `#8a7650` }, 1.3, 0, ``));
      n4 && g3.setWrap(u3), a3 && d3.add(Us(r2, c2(s2 ? 112 : 80), { icon: `calendar`, text: k(`ui.war.auto`), px: l2(s2 ? 38 : 26), w: c2(s2 ? 363 : 230) }, h2)), W(d3, () => {
        let e4 = bn.msg, i3 = Cn.sec;
        if (!e4) {
          p3.text = k(`ui.war.asking`), m3.text = g3.text = ``;
          return;
        }
        if (t3.how === `again` && !t3.live) p3.text = k(`ui.war.signedBtn`, { time: Eu(e4.startsAt - i3) }), m3.text = ``, g3.text = k(`ui.war.signedNote`);
        else {
          let n5 = t3.shut ? Ve(e4.endsAt + 1e3).startsAt : e4.startsAt, r3 = n5 - Ae[0].announceMs;
          p3.text = k(`ui.war.nextAt`, { time: _n(n5) }), m3.text = k(`ui.war.openIn`, { time: s2 && !o3 ? xr(Math.max(6e4, r3 - i3)) : Eu(r3 - i3) }), g3.text = k(`ui.war.openFrom`, { time: _n(r3) });
        }
        m3.shown = !!m3.text, g3.shown = !!g3.text;
        for (let e5 of n4 ? [p3] : [p3, m3, g3]) Qr(e5, e5.fontPx / r2.k * r2.k, u3, 0.7);
      }, i2);
    } else {
      let e3 = oe2.add(new dc(r2, ce2, le2, { top: l2(s2 ? 52 : 38), sub: l2(s2 ? 42 : 30), icon: c2(s2 ? 96 : 66) }, d2));
      W(e3, () => {
        let t4 = Oc();
        t4.how === `again` ? e3.set({ top: k(`ui.war.enter`), icon: `crossed-swords`, busy: u2.on }) : t4.how === `none` ? e3.set({ top: k(`ui.war.noneTop`), disabled: true, offLive: true, reason: t4.why }) : e3.set({ top: t4.live ? k(`ui.war.signupNow`) : k(`ui.war.signup`), sub: t4.how === `ticket` ? k(`ui.war.useTicket`) : t4.how === `free` ? k(`ui.war.useFree`) : void 0, busy: u2.on });
      }, i2), t3.how === `none` && oe2.add(new R(r2, {}, { px: l2(s2 ? 34 : 25), weight: 800, color: Ju }, `${k(`ui.war.buyTicket`)} ›`)).onTap(() => Fn(`hot`)), g2(t3.how === `free` ? k(`ui.war.absentOk`) : t3.how === `ticket` ? k(`ui.war.ticketNote`, { n: t3.tickets }) : t3.how === `again` && t3.live ? n3?.entry?.ticket ? k(`ui.war.ticketHuan`) : k(`ui.war.enteredNote`) : t3.how === `none` ? k(`ui.war.noneNote`) : ``);
    }
    se2.clear();
    let v3 = c2(s2 ? 75 : 49), y3 = l2(s2 ? 34 : 24), b3 = [p2.mark(Us(r2, v3, { icon: `podium-winner`, text: k(`ui.act.board`), px: y3, w: c2(s2 ? 0 : 212) }, (e3) => p2.board(e3))), a3 && !_3 ? Us(r2, v3, { icon: `calendar`, text: k(`ui.war.auto`), px: y3, w: c2(s2 ? 0 : 210) }, h2) : null, Us(r2, v3, { icon: `scroll-unfurled`, text: k(`ui.npc.rules`), px: y3, w: c2(s2 ? 0 : 127) }, m2)];
    if (s2) ic(se2, o2, b3, { gap: 20, even: false, pad: [30, 0, 0, 0] }).lay.grow = 1;
    else {
      se2.lay.pad = [c2(s2 ? 0 : 20), 0, 0, 0], se2.lay.gap = c2(17);
      for (let e3 of b3) e3 && se2.add(e3);
    }
    r2.dirty();
  }, i2);
}
function Gu(e2) {
  let t2 = bn.msg?.entry?.auto, n2 = Oc();
  if (!t2) return;
  let r2 = { s: [...t2.s], tk: !!t2.tk }, i2 = () => F(`warAuto`, { s: r2.s, tk: r2.tk });
  rs(e2.scene, { title: k(`ui.war.auto`), w: [520, 339], rad: [18, 12], tpx: [21, 15.5], gap: [12, 8], x: [[40, 25], [12, 5], [0, 0]], pad: [[18, 18], [12, 9], [16, 11], [20, 9]], band: [49, 33], left: [true, true] }, (e3, t3, a2) => {
    let o2 = (e4, n3) => ts(t3, j.narrow ? n3 : e4), s2 = (e4, n3) => es(t3, j.narrow ? n3 : e4), c2 = e3.add(new z(t3, { dir: `col`, align: `stretch`, gap: o2(12, 8) })), l2 = !n2.levelOk, u2 = () => {
      c2.clear();
      let e4 = c2.add(new z(t3, { dir: `row`, gap: o2(10, 9) }));
      he.forEach((n3, c3) => {
        let d3 = r2.s.includes(c3), f2 = (a2 - o2(20, 18)) / 3, p2 = e4.add(new L(t3, { w: f2, h: o2(46, 33), dir: `row`, align: `center`, justify: `center`, gap: o2(14, 12) }, `gon-auto-${+!!d3}`, { ...d3 ? Ir.goldSoft : Ir.white, r: B.lg }));
        p2.add(Ku(t3, o2(22, 17), d3)), p2.add(new R(t3, {}, { px: s2(20, 14.5), weight: 900, color: I.navy950 }, n3)), p2.onTap(() => {
          l2 || (r2.s = d3 ? r2.s.filter((e5) => e5 !== c3) : [...r2.s, c3], i2(), u2());
        });
      });
      let d2 = c2.add(new z(t3, { dir: `row`, align: `center`, gap: o2(12, 11), pad: [o2(4, 3), 0, 0, o2(10, 18)] }));
      d2.add(Ku(t3, o2(22, 19), r2.tk)), d2.add(new R(t3, { shrink: 1 }, { px: s2(18, 13), weight: 800, color: I.navy950 }, k(`ui.war.autoTicket`))), d2.onTap(() => {
        l2 || (r2.tk = !r2.tk, i2(), u2());
      });
      for (let e5 of [`ui.war.autoHelp`, `ui.war.autoHelp2`, `ui.war.autoHelp3`]) c2.add(new H(t3, {}, { px: s2(15, 11), weight: 600, color: V.body }, 1.4, 0, k(e5))).setWrap(a2 - o2(10, 8));
      l2 && c2.add(new H(t3, {}, { px: s2(15, 11), weight: 800, color: V.down }, 1.4, 0, n2.why)).setWrap(a2), t3.dirty();
    };
    u2();
  });
}
var Ku = (e2, t2, n2) => new ei(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, r2, i2) => {
  let a2 = 1.6 * t3;
  e3.beginPath(), e3.roundRect(a2 / 2, a2 / 2, r2 - a2, i2 - a2, 5 * t3), e3.fillStyle = `#ffffff`, e3.fill(), e3.lineWidth = a2, e3.strokeStyle = `#8f99ad`, e3.stroke(), n2 && (e3.beginPath(), e3.moveTo(r2 * 0.2, i2 * 0.5), e3.lineTo(r2 * 0.42, i2 * 0.74), e3.lineTo(r2 * 0.86, i2 * 0.18), e3.lineWidth = 3.6 * t3, e3.lineCap = `round`, e3.lineJoin = `round`, e3.strokeStyle = `#3aa845`, e3.stroke());
}, 2, () => `tick|${+!!n2}`), qu = Rr(I.blue500, 72, I.navy900), Ju = `#a8621a`, Yu = () => [[`normal`, k(`ui.vault.normal`), { icon: `broadsword` }], [`hard`, k(`ui.vault.hard`), { icon: `enrage` }], [`hell`, k(`ui.vault.hell`), { icon: `daemon-skull` }]], Xu = { normal: ``, hard: `ui.vault.hardHint`, hell: `ui.vault.hellHint` }, Zu = { normal: 1, hard: 3, hell: 5 }, Qu = (e2, t2) => e2 === He[0] || t2 >= e2.minLevel, $u = (e2) => [...He.filter((t2) => Qu(t2, e2)), ke], ed = (e2) => He.filter((t2) => !Qu(t2, e2)), td = () => kn.list.length > 0;
function nd(e2, t2, n2) {
  let r2 = pt(e2, t2), i2 = kn.list.find((t3) => t3.id === e2.id), a2 = e2.dailyRuns && !e2.survival ? St(dr.wallet.topupVnd).vaultRuns + vt(M, `vault:${e2.id}`, Cn.sec) : 0, o2 = e2.dailyRuns + a2;
  return { d: t2, k: ft(e2, t2), runLv: yt(e2, n2), minLevel: r2, levelOk: n2 >= r2, r: i2, total: o2, left: i2?.left ?? o2, boss: ee[e2.boss.monster] };
}
var rd = (e2, t2, n2) => {
  let r2 = bt(e2);
  return { items: [...st(r2, at(e2, 0, t2.runLv, t2.d)), ...ht(r2, _t(e2, n2, t2.runLv), ut(e2) * t2.k.loot, M.root ? o(M.root) : void 0)] };
}, id = (e2, t2, n2, r2) => {
  let i2 = ot(e2, t2, n2, r2);
  return { items: [...i2.items, ...ht(i2.drops.act, i2.drops.level, i2.drops.kills, M.root ? o(M.root) : void 0)], tuVi: i2.tuVi };
};
function ad() {
  let e2 = St(dr.wallet.topupVnd).vaultRuns, t2 = d.findIndex((t3, n2) => n2 > Qn() && t3.vaultRuns > e2);
  return t2 > 0 ? { vip: t2, n: d[t2].vaultRuns - e2 } : null;
}
function od() {
  let e2 = He.find((e3) => e3.of && e3.scale);
  return [k(`ui.vault.note`, { range: 12 }), [`hourglass`, k(`ui.vault.runOnEnter`)], [`three-friends`, k(`ui.vault.scaleNote`)], ...e2?.scale ? [[`crowned-skull`, k(`ui.vault.nightmareNote`, { min: Sn(e2.scale[0]), max: Sn(e2.scale[1]), n: e2.dailyRuns, hp: A(lt.hp), atk: A(lt.atk), loot: A(lt.loot) })]] : [], [`sands-of-time`, k(`ui.vault.fastBonus`, { pct: Math.round(dt * 100), bonus: Math.round(mt * 100) })], [`hourglass`, k(`ui.vault.exitNote`, { sec: gt / 1e3 })], [`skull-crossed-bones`, k(`ui.vault.deathNote`)], [`broom`, k(`ui.vault.sweepRule`, { n: 15 })]];
}
var sd = (e2) => [[`crossed-swords`, k(`ui.vault.waves`, { n: e2.waves.length })], [`three-friends`, k(`ui.vault.chip.scale`)], [`sands-of-time`, k(`ui.vault.chip.fast`, { bonus: Math.round(mt * 100) })], [`bell-shield`, k(`ui.vault.chip.noLoss`)], ...e2.waves.some((e3) => e3.kind === `guard`) ? [[`tinh-tru`, k(`ui.vault.chip.guard`)]] : [], ...e2.waves.some((e3) => e3.kind === `collapse`) ? [[`stone-block`, k(`ui.vault.chip.collapse`)]] : [], ...e2.waves.some((e3) => e3.kind === `escort`) ? [[`tinh-toa`, k(`ui.vault.chip.escort`)], [`daemon-skull`, k(`ui.vault.chip.clear`)]] : []], cd = () => Math.floor(Cn.sec / 6e4), ld = (e2) => [...ed(e2)].sort((e3, t2) => e3.minLevel - t2.minLevel), ud = (e2, t2) => {
  let n2 = $u(t2), r2 = e2 || kn.list.find((e3) => e3.resume)?.id;
  return n2.find((e3) => e3.id === r2) ?? n2[0];
}, dd = (e2) => e2.survival ? k(`ui.phongLo.name`) : P.vault(e2.id), fd = (e2) => $u(e2).map((e3) => [e3.id, dd(e3), e3.survival ? `hoa-tuy` : e3.of ? `bleeding-eye` : e3.waves.some((e4) => e4.kind === `escort`) ? `tinh-toa` : e3.waves.some((e4) => e4.kind) ? `stone-tablet` : `an-bi-canh`]), pd = () => {
  let e2 = N.vaultAim;
  return N.vaultAim = null, e2 ?? ``;
}, md = (e2, t2) => e2.watch(() => {
  N.npc?.kind === `vault` && N.vaultAim && n(() => t2(pd()));
}), hd = () => fn.party?.members.filter((e2) => e2.name !== M.name && e2.online && !e2.dead && on.partyNear.some((t2) => t2.name === e2.name && t2.d <= 12)) ?? [], gd = () => {
  N.activityTab = `lfg`, mn(`activity`, true);
};
function _d(e2, t2, n2, r2, i2, a2, o2, s2) {
  let c2 = e2.root, l2 = j.short, u2 = j.narrow, d2 = [k(`ui.phongLo.team`), k(`ui.vault.note`, { range: 12 }), k(`ui.phongLo.entryBoons`), k(`ui.phongLo.rewards`), k(`ui.vault.scaleNote`)], f2 = rc(t2, { url: qt(r2.map), focus: [0.55, 0.5], name: dd(r2), sub: k(`ui.phongLo.subtitle`), fig: new ns(c2, {}, r2.boss.monster, l2 ? 82 : u2 ? 100 : 148, false), mau: true, h: 200, phone: { h: 156, name: c2.fs(`xl`) } });
  i2.r ? Zs(f2.facts, `${A(Math.max(0, i2.left))}/${A(i2.total)}`, k(`ui.vault.runsToday`), i2.left > 0 ? `#ffffff` : I.rose200) : $s(f2.facts, `hourglass`, k(`ui.war.asking`)), Js(f2.facts, i2.minLevel, i2.levelOk), $s(f2.facts, `three-friends`, k(`ui.phongLo.team`));
  let p2 = u2 ? 8 : 14, m2 = t2.add(new z(c2, { dir: `col`, align: `stretch`, gap: l2 ? 6 : 9, pad: [6, p2, 10, p2] }));
  Zi(m2, [[`crossed-swords`, k(`ui.phongLo.stages`)], [`bell-shield`, k(`ui.phongLo.entryBoons`)]], [k(`ui.vault.rules`), d2], () => e2.inner() - 2 * p2);
  let h2 = m2.add(new z(c2, { dir: `row`, align: `center`, gap: 6 }));
  h2.add(new Ur(c2, l2 ? 24 : 30, `hoa-tuy`));
  let g2 = h2.add(new z(c2, { dir: `col`, grow: 1, shrink: 1 }));
  g2.add(new G(c2, {}, { px: c2.fs(`sm`), weight: 800, color: V.title }, `${k(`ui.kind.gear`)} · ${P.item(v)}`, 1.22)), g2.add(new G(c2, {}, { px: c2.fs(`xs`), weight: 600, color: V.body }, k(`ui.phongLo.rewards`), 1.3));
  let y2 = !i2.r?.resume && !i2.levelOk, b2 = () => !!i2.r && !i2.r.resume && (!fn.party || fn.party.leader === M.name && !hd().length), x2 = () => {
    if (y2) return k(`ui.vault.needLevel`, { level: Sn(i2.minLevel), mine: Sn(a2) });
    if (!i2.r) return Ga() ?? k(`ui.war.asking`);
    if (!i2.r.resume) {
      if (fn.party && fn.party.leader !== M.name) return k(`ui.vault.leadOnly`);
      if (!hd().length) return k(`ui.phongLo.entryNearby`, { range: 12 });
    }
    return Ga();
  }, S2 = () => {
    !x2() && !o2.on && s2();
  }, C2 = u2 && !l2, w2 = Math.max(100, e2.inner() - 18), T2 = n2.add(new z(c2, { w: w2, dir: C2 ? `col` : `row`, align: C2 ? `stretch` : `center`, gap: 6, grow: 1, shrink: 1 })), E2 = T2.add(new G(c2, { grow: 1, shrink: 1 }, { px: c2.fs(`xs`), weight: 700, color: V.warn }, ``, 1.3)), D2 = T2.add(new U(c2, { shrink: 0, ...C2 && { w: w2 } }, { size: j.ctl, variant: `gold` }, () => {
    y2 ? (N.activityTab = `roadmap`, ar(`activity`, true)) : b2() ? (N.activityLfgGoal = `vault`, gd()) : S2();
  })), ee2 = !!i2.r && i2.left <= 0 && !i2.r.resume;
  W(D2, () => {
    let e3 = x2(), t3 = !y2 && b2(), n3 = !y2 && !t3 && !!e3, r3 = [_(a2), ...hd().map((e4) => _(xn(e4)))], s3 = !i2.r?.resume && Math.min(...r3) < 0.5 * Math.max(...r3);
    D2.set({ icon: y2 ? `calendar` : t3 ? `three-friends` : `castle`, text: y2 ? k(`ui.road.title`) : t3 ? k(`ui.party.findTeam`) : i2.r?.resume ? k(`ui.conn.rejoin`) : k(ee2 ? `ui.phongLo.practiceGo` : `ui.vault.open`), disabled: n3, reason: n3 ? e3 : void 0, busy: o2.on }), E2.text = e3 ?? [ee2 ? k(`ui.phongLo.training`) : i2.r?.resume ? k(`ui.vault.resume`) : ``, s3 ? k(`ui.phongLo.levelGap`) : ``].filter(Boolean).join(` `), D2.measure(), E2.setWrap(C2 ? w2 : Math.max(80, w2 - D2.mw - 6)), E2.shown = !!E2.text, E2.style({ color: e3 || s3 ? V.warn : V.body });
  }, (t3) => e2.crash(t3));
}
function vd(e2, t2) {
  if (hc()) return xd(e2, t2);
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = e2.body.content, a2 = j.narrow, o2 = j.short, s2 = uc(), c2 = (e3) => ec(n2, e3), l2 = (e3) => tc(n2, e3);
  if (s2) {
    i2.lay.gap = c2(7);
    let e3 = lc(n2);
    i2.lay.pad = [e3[0], c2(12), e3[2], c2(10)];
  } else if (Ks()) {
    let e3 = lc(n2);
    i2.lay.pad = [e3[0], e3[1], e3[2] + 16, e3[3]];
  }
  e2.onOpen(() => F(`vaultInfo`, {}), 8e3);
  let u2 = {}, d2 = pd(), f2 = () => xn(M), p2 = () => ud(d2, f2()), m2 = (e3) => nd(e3, u2[e3.id] ?? `normal`, f2()), h2 = () => fn.party?.members.length ?? 1, g2 = () => !fn.party || fn.party.leader === M.name, _2 = new br();
  e2.onDispose(() => _2.done());
  let v2 = (e3, n3) => _2.run(() => F(`vaultEnter`, { npc: t2, vault: e3.id, diff: n3 }), { until: fr() }), y2 = i2.add(new z(n2, { dir: `col`, align: `stretch` })), b2 = $u(f2())[0], x2 = Kt(`art/win-vault`) ? Gt(`art/win-vault`) : ``, S2 = Ks() ? yd(y2, x2) : null, C2 = S2 ? null : rc(y2, { url: x2, focus: [0.5, 0.45], name: P.vault(b2.id), sub: P.vaultSubtitle(b2.id), fig: new ns(n2, {}, b2.boss.monster, o2 ? 112 : a2 ? 160 : 262, false), mau: true }), w2 = () => {
    let e3 = p2();
    return [...sd(e3), [`crowned-skull`, k(`ui.vault.guardianLine`, { name: P.monster(e3.boss.monster) })], ...od(), ...ld(f2()).slice(1).map((e4) => [`padlock`, `${P.vault(e4.id)} · ${k(`ui.map.needLevel`, { level: Sn(e4.minLevel) })}`])];
  }, T2 = i2.add(new z(n2, { dir: `col`, align: `stretch`, gap: s2 ? c2(7.5) : 10 })), E2 = e2.foot.add(new z(n2, { grow: 1, shrink: 1 })), D2 = () => {
    T2.clear(), O2(), ae2();
  };
  md(e2, (e3) => {
    d2 = e3, D2();
  }), Ei(T2, () => JSON.stringify([kn.list, f2(), fn.party, M.uses, cd()]), O2, r2);
  let ee2 = Do(i2, { stats: () => {
    let e3 = Ht(M.record, `vault`);
    return [{ icon: `an-bi-canh`, value: A(e3.w), label: `${k(`ui.act.clears`)} · ${ko(`vault`)}` }, { icon: `hourglass`, value: e3.fast ? gn(e3.fast) : `—`, label: k(`ui.act.fast`) }, { icon: `cycle`, value: A(e3.n), label: k(`ui.act.runs`) }];
  }, boards: [{ kind: `vault`, label: k(`ui.rank.vault`) }], btn: `cream` });
  s2 && ac(ee2);
  function O2() {
    let t3 = f2(), r3 = p2(), i3 = m2(r3);
    if (y2.shown = !r3.survival, E2.clear(), E2.shown = !!r3.survival, r3.survival) {
      T2.add(new Ko(n2, {}, { options: fd(t3), value: r3.id, width: () => e2.inner() }, (e3) => {
        d2 = e3, D2();
      })), _d(e2, T2, E2, r3, i3, t3, _2, () => v2(r3, `normal`));
      return;
    }
    C2?.foot?.clear();
    let g3 = C2?.foot ?? (a2 ? T2 : T2.add(new z(n2, { dir: `row`, justify: `end`, align: `center`, gap: 10, pad: [0, 11, 0, 0] })));
    S2 ? S2.paint(r3, i3) : C2 && (C2.name.text = P.vault(r3.id), C2.sub && (C2.sub.text = P.vaultSubtitle(r3.id)), C2.facts.clear(), td() ? r3.dailyRuns && Zs(C2.facts, `${Math.max(0, i3.left)}/${i3.total}`, k(`ui.vault.runsToday`), i3.left > 0 ? `#ffffff` : I.rose200, Bi(n2, Math.max(0, i3.left), i3.total)) : $s(C2.facts, `hourglass`, k(`ui.war.asking`)), Js(C2.facts, i3.minLevel, i3.levelOk), $s(C2.facts, `three-friends`, `${k(`ui.vault.maxPlayers`, { n: r3.maxPlayers })} · ${k(`ui.vault.minutes`, { n: r3.timeMs / 6e4 })}`)), T2.add(new Ko(n2, {}, { options: fd(t3), value: r3.id, width: () => e2.inner() }, (e3) => {
      d2 = e3, D2();
    }));
    let b3 = a2 ? T2.add(new Ca(n2, {}, { width: () => e2.inner(), gap: s2 ? c2(4) : 8, rowGap: 8, justify: `start`, ...s2 && { align: `center` } })) : g3;
    b3.add(new ji(n2, s2 ? { gap: c2(3.5) } : {}, Yu().map(([e3, t4]) => [e3, t4]), i3.d, (e3) => {
      u2[r3.id] = e3, D2();
    }, { size: `lg`, track: !s2, ...s2 && { fit: { px: l2(10), h: c2(20.75), pad: c2(6), w: c2(46.5) } } }));
    let x3 = ld(t3)[0];
    if (x3 && sc(b3, { mob: x3.boss.monster, title: P.vault(x3.id), sub: Sn(x3.minLevel), ...s2 && { fit: { face: c2(30), h: c2(33), title: l2(10), sub: l2(8.9), lock: c2(11) } } }), i3.k.loot !== 1) {
      let e3 = T2.add(new z(n2, { dir: `row`, align: `center`, gap: 6 }));
      e3.add(new G(n2, { grow: 1 }, { px: n2.fs(`xs`), weight: 500, color: V.warn }, k(`ui.vault.diffNote`, { hp: A(i3.k.hp), atk: A(i3.k.atk), loot: A(i3.k.loot), hint: i3.d === `normal` ? `` : k(Xu[i3.d]) }), 1.45)), h2() < Zu[i3.d] && e3.add(new U(n2, {}, { size: j.row, variant: `line`, icon: `three-friends`, text: k(`ui.party.findTeam`) }, gd));
    }
    if (td() && i3.left <= 0 && r3.dailyRuns && !r3.guild) {
      let t4 = T2.add(new Ca(n2, {}, { width: () => e2.inner(), gap: 6, rowGap: 4, justify: `between` })), i4 = ad();
      t4.add(new G(n2, {}, { px: n2.fs(`xs`), weight: 700, color: V.title }, `${k(`ui.vault.noRuns`)}${i4 ? ` ${k(`ui.vault.vipMore`, { vip: i4.vip, n: i4.n })}` : ``}`, 1.45)), t4.add(new Ja(n2, {}, `vault:${r3.id}`, () => F(`vaultInfo`, {})));
    }
    let ee3 = T2.add(new z(n2, { dir: `col`, align: `stretch`, gap: s2 ? c2(5) : a2 ? 6 : 8 }));
    Ni(ee3, k(`ui.vault.reward`), void 0, s2 ? { px: l2(11.8), pip: c2(7) } : void 0);
    let O3 = ee3.add(new z(n2, { dir: `row` })).add(new Ma(n2, { gap: s2 ? c2(7.5) : a2 ? 8 : 14 }, rd(r3, i3, t3), s2 ? mc(n2, 43.5) : o2 ? 36 : a2 ? 46 : 72, { bound: false, exact: s2 }));
    ja(O3.cells), Zi(T2, sd(r3), [k(`ui.vault.rules`), w2], () => e2.inner(), s2 ? pc(n2) : void 0);
  }
  let te2 = new br();
  e2.onDispose(() => te2.done());
  let ne2 = e2.foot.add(new U(n2, { shrink: 0 }, { size: j.row, variant: `line`, icon: `broom`, ...a2 ? { tip: k(`ui.vault.sweep`) } : { text: k(`ui.vault.sweep`) } }, () => re2(p2(), `free`))), re2 = (e3, t3) => {
    let r3 = Math.max(0, m2(e3).left), i3 = t3 === `free`, a3 = ct(e3, 1), o3 = dr.wallet.khoa >= a3 ? `khoa` : `ngoc`;
    r3 && !te2.on && Di(n2.scene, ai(ne2), { title: k(`ui.vault.sweepTitle`, { vault: P.vault(e3.id) }), icon: `broom`, wide: true, stepper: true, confirmLabel: k(`ui.vault.sweepGo`), ...i3 ? {} : { price: a3, cur: o3, have: dr.wallet[o3] }, qty: i3 ? r3 : 1, max: r3, body: (n3, r4, a4, s3) => {
      n3.add(new ji(r4, {}, [[`free`, k(`ui.vault.sweepFree`), `broom`], [`full`, k(`ui.vault.sweepFull`), o3 === `khoa` ? `ngoc-khoa` : `tien-ngoc`]], t3, (n4) => {
        n4 !== t3 && (ni(), re2(e3, n4));
      })), n3.add(Gi(r4, s3, k(i3 ? `ui.vault.sweepHalfNote` : `ui.vault.sweepFullNote`)));
      let c3 = id(e3, f2(), a4, i3), l3 = n3.add(new z(r4, { dir: `row`, align: `center`, gap: 6 }));
      c3.tuVi && l3.add(new Pa(r4, {}, { glyph: `lightning-helix`, amount: c3.tuVi, name: k(`ui.money.tuVi`) }, 38)), l3.add(new mo(r4, { grow: 1, shrink: 1 }, { items: c3.items }, 32, () => s3 - (c3.tuVi ? 44 : 0), { bound: true }));
    }, onconfirm: (t4) => {
      ni(), te2.run(() => F(`vaultSweep`, { vault: e3.id, n: t4, pay: i3 ? `free` : o3 }), { until: () => (kn.list.find((t5) => t5.id === e3.id)?.left ?? 0) < r3 });
    } });
  }, ie2 = e2.foot.add(new No(n2, { grow: 1, shrink: 1 }, k(`ui.vault.open`), () => {
    let e3 = p2();
    v2(e3, m2(e3).d);
  }, false, true));
  S2 && S2.dock(ie2), s2 && ie2.note?.style({ px: l2(10.5) }), S2 && (e2.foot.lay.minH = c2(s2 ? 34 : 53));
  let ae2 = () => {
    let t3 = p2(), n3 = m2(t3), r3 = !!n3.r?.sweep;
    if (ee2.shown = ie2.shown = !t3.survival, S2 && (e2.foot.lay.minH = t3.survival ? 0 : c2(s2 ? 34 : 53)), t3.survival) {
      ne2.shown = false;
      return;
    }
    ne2.shown = td() && !!t3.dailyRuns && !t3.guild && n3.levelOk, ne2.set({ icon: r3 ? `broom` : `padlock`, disabled: !r3 || n3.left <= 0 || te2.on, busy: te2.on, reason: r3 ? n3.left <= 0 ? k(`ui.vault.noRuns`) : void 0 : k(`ui.vault.sweepLocked`, { vault: P.vault(t3.id) }) }), ie2.sync({ minLevel: n3.minLevel, level: f2(), resume: !!n3.r?.resume, lead: g2(), left: n3.left, busy: _2.on, ready: k(`ui.vault.openFor`, { who: h2() > 1 ? k(`ui.vault.partySize`, { n: h2() }) : k(`ui.vault.solo`) }), party: fn.party && h2() > 1 ? fn.party.members.map((e3) => ({ name: e3.name, sect: e3.sect, gender: e3.gender, realm: e3.realm, online: e3.online, leader: e3.name === fn.party.leader })) : void 0 }), S2?.hold();
  };
  W(ie2, ae2, r2);
}
function yd(e2, t2) {
  let n2 = e2.root, r2 = uc(), i2 = (e3) => ec(n2, e3), a2 = (e3) => tc(n2, e3), o2 = e2.add(new cc(n2, i2(r2 ? 140 : 237.5), t2, r2 ? { bleed: true, focus: [0.5, 0.42], tail: 5.5 } : { r: 12, focus: [0.5, 0.45], tail: 9 })), s2 = (e3, t3 = `#ffffff`, n3 = 800) => ({ px: e3, weight: n3, color: t3, ...t3 === `#ffffff` || t3.startsWith(`#f`) || t3.startsWith(`rgba(255`) ? { halo: `#1a2852`, stroke: 3, shadowY: 0 } : {} }), c2, l2, u2, d2 = null;
  if (r2) {
    c2 = o2.put(new z(n2, { dir: `col`, align: `start`, gap: i2(1) }), () => [i2(13), i2(7)]), d2 = o2.put(new z(n2, { w: i2(112), h: i2(98) }), (e4, t3) => [i2(8), t3 - i2(98)]);
    let e3 = o2.put(new z(n2, { dir: `col`, align: `stretch`, w: i2(99) }), (e4) => [e4 - i2(107), i2(10)]);
    l2 = e3.add(new z(n2, { dir: `col`, align: `stretch`, gap: i2(1.2) })), e3.add(new z(n2, { dir: `row`, justify: `center`, pad: [i2(3), 0, i2(6.5), 0] })).add(qs(n2, i2(86), `rgba(40,62,110,0.55)`)), u2 = e3.add(new z(n2, { dir: `row`, justify: `center` }));
  } else {
    o2.put(nc(n2, 234, 188), () => [4, 48]), o2.put(nc(n2, 218, 217.5), (e4) => [e4 - 218, 13]), c2 = o2.put(new z(n2, { dir: `col`, align: `start`, w: 214 }), () => [29, 64]);
    let e3 = o2.put(new z(n2, { dir: `col`, align: `center`, w: 200 }), (e4) => [e4 - 210, 21]);
    l2 = e3.add(new z(n2, { dir: `col`, align: `center` })), u2 = e3.add(new z(n2, { dir: `row`, justify: `center`, pad: [14, 0, 0, 0] }));
  }
  let f2 = null, p2 = Xs(i2(r2 ? 25 : 41.25));
  return { dock(e3) {
    f2 = e3.btn, e3.plain = true, e3.detach(f2), u2.add(f2), f2.set({ dims: { w: i2(r2 ? 99 : 178), h: p2 }, px: a2(r2 ? 12 : 17) });
  }, hold() {
    f2 && Eo(f2, p2);
  }, paint(e3, t3) {
    c2.clear(), l2.clear();
    let o3 = td() && e3.dailyRuns, u3 = `${Math.max(0, t3.left)}/${t3.total}`, f3 = t3.left > 0 ? void 0 : I.rose200, p3 = `${k(`ui.vault.maxPlayers`, { n: e3.maxPlayers })} · ${k(`ui.vault.minutes`, { n: e3.timeMs / 6e4 })}`;
    if (r2) {
      c2.add(new R(n2, {}, { ...Xr(oc(n2, P.vault(e3.id), a2(14), i2(240)), `#ffffff`, 3), weight: 800 }, P.vault(e3.id))), c2.add(new G(n2, { w: i2(130) }, { ...Xr(a2(8.6), `#ffffff`, 2.5), weight: 800 }, P.vaultSubtitle(e3.id), 1.2)), d2.clear(), d2.add(new ns(n2, { abs: { x: 0, y: 0 }, w: i2(112), h: i2(98) }, e3.boss.monster, i2(106), false));
      let r3 = () => l2.add(new L(n2, { dir: `row`, align: `center`, gap: i2(4), pad: [i2(2), i2(4), i2(2), i2(5)], minH: i2(26.5) }, `vault-m-glass`, { r: i2(7), feather: i2(2.5), fill: `rgba(255,255,255,0.8)` })), o4 = (e4, t4, r4 = I.navy800) => e4.add(new G(n2, { shrink: 1 }, { px: a2(9), weight: 800, color: r4 }, t4, 1.08));
      if (!td()) o4(r3(), k(`ui.war.asking`));
      else if (e3.dailyRuns) {
        let e4 = r3();
        e4.add(Bi(n2, Math.max(0, t3.left), t3.total, i2(8.3)));
        let o5 = e4.add(new z(n2, { dir: `col`, align: `start`, gap: 0, shrink: 1 }));
        o5.add(new R(n2, {}, { px: a2(11.5), weight: 900, color: f3 ? I.rose600 : I.navy800 }, u3)), o5.add(new R(n2, {}, { px: a2(8.6), weight: 700, color: V.body }, k(`ui.vault.runsToday`)));
      }
      let s3 = r3();
      s3.add(new La(n2, {}, S(t3.minLevel).realm, i2(13))), o4(s3, `${Sn(t3.minLevel)}+`, t3.levelOk ? I.navy800 : I.rose600);
      let m3 = r3();
      m3.add(new L(n2, { w: i2(12.5), h: i2(12.5), dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `vault-m-ic`, { r: i2(3), fill: [[0, I.navy600], [1, I.navy800]] })).add(new Ur(n2, i2(9), `three-friends`, `#ffffff`, true)), o4(m3, p3);
      return;
    }
    c2.add(new R(n2, {}, s2(oc(n2, P.vault(e3.id), a2(22), 212)), P.vault(e3.id))), c2.add(new G(n2, { w: 196, dx: 5, pad: [11, 0, 0, 0] }, s2(a2(13.5), `#eef3ff`, 700), P.vaultSubtitle(e3.id), 1.3));
    let m2 = c2.add(new z(n2, { dir: `col`, align: `center`, w: 196, pad: [10, 0, 0, 0] }));
    m2.add(qs(n2, 174)), m2.add(new z(n2, { h: 20 })), td() ? o3 && (m2.add(new R(n2, {}, s2(a2(13), `#ffffff`, 700), bd(k(`ui.vault.runsToday`)))), m2.add(new R(n2, {}, s2(a2(29), f3 ?? `#ffffff`, 900), u3))) : m2.add(new R(n2, {}, s2(a2(12.5), `#ffffff`, 700), k(`ui.war.asking`)));
    let h2 = `${Sn(t3.minLevel)}+`, g2 = l2.add(new z(n2, { dir: `row`, align: `center`, gap: 5 }));
    g2.add(new La(n2, {}, S(t3.minLevel).realm, 22)), g2.add(new R(n2, {}, s2(oc(n2, h2, a2(18), 168), t3.levelOk ? `#ffffff` : I.rose200, 800), h2)), l2.add(new R(n2, { pad: [8, 0, 0, 0] }, s2(oc(n2, p3, a2(13.5), 196, 700), `#ffffff`, 700), p3)), l2.add(new z(n2, { pad: [5, 0, 5, 0] })).add(qs(n2, 176)), l2.add(new R(n2, {}, s2(a2(15), `#ffffff`, 700), k(`ui.vault.rewardShort`)));
    let _2 = rd(e3, t3, xn(M)), v2 = l2.add(new z(n2, { dir: `row`, pad: [7, 0, 0, 0] })).add(new Ma(n2, { gap: 12 }, { items: _2.items.slice(0, 3) }, mc(n2, 47.5), { bound: false, exact: true }));
    ja(v2.cells);
  } };
}
var bd = (e2) => e2.charAt(0).toLocaleUpperCase() + e2.slice(1);
function xd(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = e2.body.content, a2 = vc(e2), { P: o2, L: s2, F: c2 } = a2;
  e2.onOpen(() => F(`vaultInfo`, {}), 8e3);
  let l2 = {}, u2 = pd(), d2 = () => xn(M), f2 = () => ud(u2, d2()), p2 = (e3) => nd(e3, l2[e3.id] ?? `normal`, d2()), m2 = () => fn.party?.members.length ?? 1, h2 = () => !fn.party || fn.party.leader === M.name, g2 = new br(), _2 = new br();
  e2.onDispose(() => {
    g2.done(), _2.done();
  });
  let v2 = (e3, n3) => g2.run(() => F(`vaultEnter`, { npc: t2, vault: e3.id, diff: n3 }), { until: fr() }), y2 = Ys({ stats: () => {
    let e3 = Ht(M.record, `vault`);
    return [{ icon: `an-bi-canh`, value: A(e3.w), label: `${k(`ui.act.clears`)} · ${ko(`vault`)}` }, { icon: `hourglass`, value: e3.fast ? gn(e3.fast) : `—`, label: k(`ui.act.fast`) }, { icon: `cycle`, value: A(e3.n), label: k(`ui.act.runs`) }];
  }, boards: [{ kind: `vault`, label: k(`ui.rank.vault`) }] }), b2 = () => {
    let t3 = f2(), n3 = [k(`ui.vault.runOnEnter`), k(`ui.vault.leadOnly`), k(`ui.vault.deathShort`), k(`ui.vault.sweepShort`), k(`ui.vault.guardianLine`, { name: P.monster(t3.boss.monster) }), ...od().filter((e3) => (typeof e3 == `string` ? e3 : e3[1]) !== k(`ui.vault.runOnEnter`)), ...ld(d2()).map((e3) => `${P.vault(e3.id)} · ${k(`ui.map.needLevel`, { level: Sn(e3.minLevel) })}`)];
    Ws(e2.scene, k(`ui.vault.rules`), sd(t3), n3);
  }, x2 = Kt(`art/win-vault`) ? Gt(`art/win-vault`) : ``, C2 = gc(i2, a2, { url: x2, h: o2 ? 488 : 420, focus: [0.5, 0.42] }), w2 = C2.put(new z(n2, { w: s2(345), h: s2(o2 ? 330 : 395) }), (e3, t3, n3) => [s2(o2 ? 3 : 0), t3 - (n3.lay.h ?? 0)]);
  C2.seal();
  let T2 = C2.put(new z(n2, { dir: `col`, align: o2 ? `start` : `center`, gap: 0 }), o2 ? () => [s2(26), s2(36) - fc(a2, 44)] : (e3, t3, n3) => [s2(380) - n3.mw / 2, s2(26) - fc(a2, 50)]), E2 = C2.put(new z(n2, { dir: `col`, align: o2 ? `start` : `center`, gap: 0 }), o2 ? (e3) => [e3 - s2(293), s2(58) - fc(a2, 75)] : (e3, t3, n3) => [e3 - s2(171) - n3.mw / 2, s2(38) - fc(a2, 68)]);
  C2.put(_c(n2, s2(o2 ? 62 : 55), b2), (e3, t3, n3) => [e3 - s2(o2 ? 15 : 8) - (n3.lay.w ?? 0), s2(o2 ? 28 : 13)]);
  let D2 = ``, ee2 = (e3, t3) => {
    if (D2 !== e3.boss.monster && (D2 = e3.boss.monster, w2.clear(), w2.add(new ns(n2, { abs: { x: 0, y: 0 }, w: s2(345), h: w2.lay.h }, e3.boss.monster, w2.lay.h, false))), T2.clear(), E2.clear(), T2.add(new R(n2, {}, X(c2(o2 ? 44 : 50)), P.vault(e3.id))), T2.add(new H(n2, {}, { ...X(c2(o2 ? 30 : 27)), align: o2 ? `left` : `center` }, 1.2, 0, P.vaultSubtitle(e3.id))).setWrap(s2(o2 ? 440 : 335)), !td()) E2.add(new R(n2, {}, X(c2(o2 ? 34 : 27)), k(`ui.war.asking`)));
    else if (e3.dailyRuns) {
      let e4 = E2.add(new z(n2, { dir: `row`, align: `end`, gap: -s2(o2 ? 6 : 10) }));
      e4.add(new R(n2, {}, X(c2(o2 ? 75 : 68), t3.left > 0 ? `#ffffff` : Sd, 900), A(Math.max(0, t3.left)))), e4.add(new R(n2, {}, X(c2(o2 ? 75 : 68), `#ffffff`, 900), `/${t3.total}`)), E2.add(new R(n2, {}, X(c2(o2 ? 38 : 30)), k(`ui.vault.runsToday`)));
    }
    E2.add(new z(n2, { h: s2(o2 ? 10 : 12) }));
    let r3 = `${Sn(t3.minLevel)}+`, i3 = t3.levelOk ? `#ffffff` : Sd;
    if (o2) {
      let a3 = E2.add(new z(n2, { dir: `row`, align: `start`, gap: s2(6), pad: [0, 0, 0, s2(4)] }));
      a3.add(new La(n2, {}, S(t3.minLevel).realm, s2(36))), a3.add(Object.assign(new G(n2, { w: s2(246) }, X(c2(32), i3), r3, 1.15), { fit: 0.75 })), E2.add(new z(n2, { h: s2(8) })), E2.add(new z(n2, { pad: [0, 0, 0, s2(46)] })).add(new H(n2, {}, X(c2(32)), 1.15, 0, Td(e3).replace(` · `, ` ·
`))).setWrap(s2(246));
    } else Qr(E2.add(new R(n2, {}, X(c2(27), i3), r3)), c2(27), s2(320), 0.7), Qr(E2.add(new R(n2, {}, X(c2(27)), Td(e3))), c2(27), s2(320), 0.7);
  }, O2 = i2.add(new z(n2, { dir: `col`, align: `stretch`, gap: 0, pad: [0, 0, s2(o2 ? 25 : 28), 0] })), te2 = e2.foot.add(new z(n2, { grow: 1, shrink: 1 })), ne2 = () => {
    O2.clear(), re2(), n2.dirty();
  };
  md(e2, (e3) => {
    u2 = e3, ne2();
  }), Ei(O2, () => JSON.stringify([kn.list, d2(), fn.party, M.uses, cd()]), re2, r2);
  function re2() {
    let t3 = d2(), i3 = f2(), x3 = p2(i3), S2 = td() && !!i3.dailyRuns, w3 = !!x3.r?.resume;
    if (C2.shown = !i3.survival, te2.clear(), te2.shown = !!i3.survival, O2.add(new z(n2, { dir: `row`, justify: `center`, pad: [s2(10), s2(40), s2(4), s2(40)] })).add(new Ko(n2, {}, { options: fd(t3), value: i3.id, width: () => e2.inner() - s2(80) }, (e3) => {
      u2 = e3, ne2();
    })), i3.survival) {
      _d(e2, O2, te2, i3, x3, t3, g2, () => v2(i3, `normal`));
      return;
    }
    ee2(i3, x3);
    let T3 = !x3.levelOk && !w3, E3 = S2 && x3.left <= 0 && !w3 && !i3.guild, D3 = new ji(n2, { gap: s2(o2 ? 26 : 11) }, Yu().map(([e3, t4]) => [e3, t4]), x3.d, (e3) => {
      l2[i3.id] = e3, ne2();
    }, { size: `lg`, track: !o2, fit: { px: c2(o2 ? 36 : 24), h: s2(o2 ? 77 : 64), w: s2(o2 ? 286 : 189), pad: s2(14) } }), re3 = ld(t3)[0], ae2 = (t4) => {
      if (!re3) return null;
      let r3 = Ed(re3, i3), a3 = Sn(re3.minLevel), l3 = new L(n2, { dir: `row`, align: `center`, justify: `center`, gap: s2(o2 ? 20 : 12), h: s2(o2 ? 75 : 76), pad: [0, s2(20)], ...t4 ? {} : { minW: s2(257) } }, `gon-lock`, { ...Ir.white, r: B.lg });
      if (l3.add(new Ur(n2, s2(o2 ? 50 : 30), `padlock`)), t4) l3.add(new R(n2, { shrink: 1 }, { px: c2(36), weight: 800, color: V.title }, `${r3} · ${a3}`));
      else {
        let e3 = l3.add(new z(n2, { dir: `col`, align: `center`, shrink: 1 }));
        e3.add(new R(n2, { shrink: 1 }, { px: c2(24), weight: 800, color: V.title }, r3)), e3.add(new R(n2, { shrink: 1 }, { px: c2(19), weight: 700, color: V.body }, a3));
      }
      return l3.onTap(() => ti(e2.scene, ai(l3), P.vault(re3.id), k(`ui.map.needLevel`, { level: a3 }))), l3;
    };
    if (o2) {
      O2.add(new z(n2, { dir: `row`, justify: `center`, pad: [s2(13), 0, 0, 0] })).add(D3);
      let e3 = ae2(true);
      e3 && O2.add(new z(n2, { dir: `col`, align: `stretch`, pad: [s2(25), s2(52), 0, s2(56)] })).add(e3);
    } else {
      let e3 = O2.add(new z(n2, { dir: `row`, justify: `center`, align: `center`, gap: s2(18), pad: [0, 0, 0, s2(30)] }));
      e3.add(D3);
      let t4 = ae2(false);
      t4 && e3.add(t4);
    }
    x3.k.loot !== 1 && O2.add(new z(n2, { pad: [s2(10), s2(o2 ? 56 : 60), 0, s2(o2 ? 56 : 60)] })).add(new H(n2, {}, { px: c2(o2 ? 30 : 21), weight: 600, color: V.body, align: `center` }, 1.3, 0, k(`ui.vault.diffNote`, { hp: A(x3.k.hp), atk: A(x3.k.atk), loot: A(x3.k.loot), hint: x3.d === `normal` ? `` : k(Xu[x3.d]) }))).setWrap(e2.inner() - s2(o2 ? 112 : 120));
    let oe2 = rd(i3, x3, t3), se2 = (e3) => {
      let t4 = e3.add(new z(n2, { dir: `row`, align: `center`, gap: s2(o2 ? 20 : 14) }));
      t4.add(Si(n2, s2(o2 ? 23 : 22))), t4.add(new R(n2, { shrink: 1 }, { px: c2(o2 ? 38 : 29), weight: 800, color: Cd }, k(`ui.vault.reward`)));
    }, ce2 = (e3, t4) => {
      let n3 = s2(o2 ? 155 : 123), r3 = s2(o2 ? 25 : 40), i4 = oe2.items.length || 1, a3 = Math.min(n3, (t4 - r3 * (i4 - 1)) / i4);
      Qs(e3, oe2, a3, r3, c2(o2 ? 42 : 38));
    }, le2;
    if (o2) se2(O2.add(new z(n2, { dir: `col`, pad: [s2(26), s2(27), 0, s2(45)] }))), ce2(O2.add(new z(n2, { dir: `row`, pad: [s2(21), 0, 0, s2(85)] })), e2.inner() - s2(112)), le2 = O2.add(new z(n2, { dir: `col`, align: `stretch`, gap: s2(10), pad: [s2(40), s2(27), 0, s2(25)] }));
    else {
      let e3 = O2.add(new z(n2, { dir: `row`, align: `end`, pad: [s2(28), s2(38), 0, s2(55)] })), t4 = e3.add(new z(n2, { dir: `col`, align: `start`, gap: s2(16) }));
      se2(t4), ce2(t4.add(new z(n2, { dir: `row`, pad: [0, 0, 0, s2(7)] })), s2(488)), e3.add(new z(n2, { grow: 1 })), le2 = e3.add(new z(n2, { dir: `col`, align: `center`, gap: s2(8), w: s2(583) }));
    }
    if (T3) {
      let r3 = le2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(18) }));
      r3.add(new H(n2, { grow: 1, shrink: 1 }, { px: c2(o2 ? 38 : 27), weight: 800, color: wd }, 1.3, 0, k(`ui.npc.needRealm`, { level: Sn(x3.minLevel), mine: Sn(t3) }))).setWrap(o2 ? e2.inner() - s2(390) : s2(335)), r3.add(Us(n2, s2(o2 ? 95 : 70), { icon: `calendar`, text: k(`ui.road.title`), px: c2(o2 ? 40 : 28), w: s2(o2 ? 300 : 210) }, () => {
        N.activityTab = `roadmap`, ar(`activity`, true);
      }));
    } else if (E3) {
      let t4 = le2.add(new L(n2, { dir: `col`, align: `center`, gap: s2(o2 ? 14 : 8), pad: [s2(o2 ? 26 : 18), s2(24)] }, `gon-noruns`, { ...Ir.white, r: B.xl }));
      t4.add(new H(n2, {}, { px: c2(o2 ? 40 : 27), weight: 800, color: V.title, align: `center` }, 1.3, 0, k(`ui.vault.noRuns`).replace(/\([^()]*\)/g, (e3) => e3.replace(/ /g, ` `)))).setWrap(((o2 ? e2.inner() - s2(52) : s2(583)) - s2(48)) * 0.84);
      let r3 = ad();
      if (r3 && !i3.guild) {
        let e3 = t4.add(new z(n2, { dir: `row`, align: `center`, gap: s2(14) }));
        e3.add(new Ur(n2, s2(o2 ? 62 : 44), `jade-card`)), e3.add(new R(n2, { shrink: 1 }, { px: c2(o2 ? 36 : 25), weight: 800, color: wd }, `${k(`ui.vault.vipMore`, { vip: r3.vip, n: r3.n })} ›`)), e3.onTap(() => wa(r3.vip));
      }
      i3.guild || t4.add(new Ja(n2, {}, `vault:${i3.id}`, () => F(`vaultInfo`, {})));
    } else {
      let t4 = le2.add(new dc(n2, s2(o2 ? 966 : 583), s2(o2 ? 159 : 130), { top: c2(o2 ? 58 : 46), sub: c2(o2 ? 38 : 28) }, () => {
        let e3 = f2();
        v2(e3, p2(e3).d);
      }));
      (w3 ? le2.add(new H(n2, {}, { px: c2(o2 ? 32 : 22), weight: 600, color: V.body, align: `center` }, 1.3, 0, k(`ui.vault.resume`))) : null)?.setWrap(o2 ? e2.inner() - s2(52) : s2(583)), W(t4, () => {
        let e3 = f2(), n3 = p2(e3), r3 = m2() > 1 ? k(`ui.vault.partySize`, { n: m2() }) : k(`ui.vault.solo`), i4 = n3.r?.resume ? `` : h2() ? [k(`ui.vault.forWho`, { who: r3 }), e3.dailyRuns && td() ? k(`ui.vault.leftRuns`, { n: Math.max(0, n3.left) }) : ``].filter(Boolean).join(` · `) : k(`ui.vault.leadOpens`);
        t4.set({ top: n3.r?.resume ? k(`ui.conn.rejoin`) : k(`ui.vault.open`), sub: i4, busy: g2.on });
      }, r2);
    }
    let ue2 = s2(o2 ? 80 : 64), de2 = c2(o2 ? 34 : 28), fe2 = y2.mark(Us(n2, ue2, { icon: `podium-winner`, text: k(`ui.act.board`), px: de2 }, (e3) => y2.board(e3)));
    if (T3 || E3) {
      let e3 = O2.add(new z(n2, { dir: `row`, align: `center`, justify: `center`, gap: s2(o2 ? 50 : 40), pad: [s2(o2 ? 33 : 31), s2(20), 0, s2(20)] }));
      fe2.lay.minW = s2(o2 ? 500 : 380), e3.add(fe2), e3.add(_c(n2, s2(o2 ? 76 : 55), b2));
    } else {
      let e3 = !!x3.r?.sweep, t4 = S2 && !i3.guild && x3.levelOk ? Us(n2, ue2, { icon: e3 ? `broom` : `padlock`, text: k(`ui.vault.sweep`), px: de2 }, (e4) => ie2(e4)) : null, r3 = t4?.lay.h ?? ue2;
      t4?.set({ disabled: !e3 || x3.left <= 0 || _2.on, reason: e3 ? x3.left <= 0 ? k(`ui.vault.noRuns`) : void 0 : k(`ui.vault.sweepLocked`, { vault: P.vault(i3.id) }) }), t4 && Eo(t4, r3);
      let s3 = Us(n2, ue2, { icon: `three-friends`, text: k(`ui.party.findTeam`), px: de2 }, gd);
      ic(O2, a2, [t4, fe2, s3], o2 ? { gap: 22, pad: [33, 20, 0, 20] } : { gap: 0, even: true, pad: [31, 40, 0, 40] });
    }
  }
  let ie2 = (t3) => {
    let n3 = f2(), r3 = Math.max(0, p2(n3).left);
    if (!r3 || _2.on) return;
    let i3 = `free`, a3 = r3;
    rs(e2.scene, { title: k(`ui.vault.sweepTitle`, { vault: P.vault(n3.id) }), w: [532, 327], rad: [18, 12], tpx: [21.3, 15.5], gap: [14, 8], x: [[40, 25], [12, 5], [0, 0]], pad: [[21, 17], [13, 9], [14, 11], [22, 11.5]], band: [49, 33.6] }, (e3, t4, o3) => {
      let s3 = (e4, n4) => ts(t4, j.narrow ? n4 : e4), c3 = (e4, n4) => es(t4, j.narrow ? n4 : e4), l3 = e3.add(new z(t4, { dir: `col`, align: `stretch`, gap: s3(14, 9) })), u3 = () => {
        l3.clear();
        let e4 = l3.add(new z(t4, { dir: `row`, align: `stretch`, gap: s3(10, 8) }));
        for (let [n4, r4, a4] of [[`free`, `ui.vault.sweepFree`, `ui.vault.sweepHalfNote`], [`full`, `ui.vault.sweepFull`, `ui.vault.sweepFullNote`]]) {
          let l4 = n4 === i3, d4 = (o3 - s3(10, 8)) / 2, f4 = e4.add(new L(t4, { w: d4, dir: `col`, align: `center`, gap: s3(6, 3), pad: [s3(12, 7), s3(10, 6), s3(12, 8), s3(10, 6)] }, `gon-sweep-${l4 ? `on` : `off`}`, { ...l4 ? Ir.goldSoft : Ir.white, r: B.lg }));
          f4.add(new R(t4, { shrink: 1 }, { px: c3(20, 15), weight: 900, color: I.navy950 }, k(r4))), f4.add(new H(t4, {}, { px: c3(14, 11.5), weight: 700, color: l4 ? `#8a6a3a` : `#7a8499`, align: `center` }, 1.3, 0, k(a4))).setWrap(d4 - s3(20, 12)), f4.onTap(() => {
            i3 !== n4 && (i3 = n4, u3());
          });
        }
        let d3 = l3.add(new z(t4, { dir: `row`, align: `center`, justify: `center`, gap: s3(24, 22) }));
        d3.add(new R(t4, {}, { px: c3(19, 14.4), weight: 800, color: V.title }, k(`ui.vault.sweepCount`)));
        let f3 = d3.add(new z(t4, { dir: `row`, align: `center` })), p3 = s3(40, 30), m3 = (e5, n4) => f3.add(Eo(new U(t4, { shrink: 0 }, { variant: `line`, text: e5, px: c3(24, 18), dims: { w: s3(46, 35), h: p3 }, disabled: a3 + n4 < 1 || a3 + n4 > r3 }, () => {
          a3 = Math.max(1, Math.min(r3, a3 + n4)), u3();
        }), p3));
        m3(`−`, -1), f3.add(new L(t4, { w: s3(100, 76), h: p3, dir: `row`, align: `center`, justify: `center` }, `gon-qty`, { r: 0, fill: [[0, `#fff6d6`], [1, `#fdeab4`]] })).add(new R(t4, {}, { px: c3(21, 15), weight: 800, color: Ss }, A(a3))), m3(`+`, 1), l3.add(ws(t4, k(`ui.vault.sweepMail`), o3, `center`, ks, [15.5, 11.5]));
        let h3 = ct(n3, a3), g3 = dr.wallet.khoa >= h3 ? `khoa` : `ngoc`, v3 = i3 === `full` && dr.wallet[g3] < h3;
        l3.add(new z(t4, { dir: `row`, justify: `center` })).add(new dc(t4, o3 - s3(20, 6), s3(56, 46), { top: c3(23, 18), sub: c3(16, 12.5) }, () => {
          v3 || _2.on || (ni(), _2.run(() => F(`vaultSweep`, { vault: n3.id, n: a3, pay: i3 === `free` ? `free` : g3 }), { until: () => (kn.list.find((e5) => e5.id === n3.id)?.left ?? 0) < r3 }));
        })).set({ top: k(`ui.vault.sweepN`, { n: a3 }), ...i3 === `full` && { sub: A(h3), subIcon: Aa[g3], subColor: v3 ? I.danger : void 0 }, disabled: v3, offLive: v3, reason: v3 ? k(`ui.kit.lackN`, { n: A(h3 - dr.wallet[g3]), item: k(g3 === `khoa` ? `ui.money.khoa` : `ui.money.ngoc`) }) : void 0 }), t4.dirty();
      };
      u3();
    });
  };
}
var Sd = `#ff5a76`, Cd = Rr(I.blue500, 72, I.navy900), wd = `#a8621a`, Td = (e2) => `${k(`ui.vault.maxPlayers`, { n: e2.maxPlayers })} · ${k(`ui.vault.minutes`, { n: e2.timeMs / 6e4 })}`, Ed = (e2, t2) => {
  let n2 = P.vault(e2.id), r2 = P.vault(t2.id);
  return e2.of === t2.id && n2.startsWith(r2) && n2.slice(r2.length).replace(/^[\s·:\-–—]+/, ``) || n2;
};
function Dd(e2, t2) {
  if (hc()) return kd(e2, t2);
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = e2.body.content, a2 = Fe, o2 = j.narrow, s2 = j.short;
  e2.onOpen(() => {
    F(`vaultInfo`, {}), F(`rank`, { kind: `towerSolo` }), F(`rank`, { kind: `towerParty` });
  }, 8e3);
  let c2 = Kt(`art/win-tower`) ? Gt(`art/win-tower`) : ``, l2 = uc(), u2 = (e3) => ec(n2, e3);
  if (l2) {
    i2.lay.gap = u2(7);
    let e3 = lc(n2);
    i2.lay.pad = [e3[0], u2(12), e3[2], u2(10)];
  }
  let d2 = null, f2 = Ks() ? Od(i2, c2, (e3) => d2?.(e3)) : null, p2 = () => JSON.stringify([M.tower?.solo, M.tower?.party, ro().solo, xn(M) >= a2.minLevel]);
  if (f2) Ei(f2.key, p2, f2.paint, r2);
  else {
    let e3 = rc(i2, { url: c2, focus: [0.5, 0.3], name: P.vault(a2.id), sub: P.vaultSubtitle(a2.id), fig: new ns(n2, {}, a2.boss.monster, s2 ? 112 : o2 ? 150 : 210, false), mau: true, h: 236, facts: `veil` });
    Ei(e3.facts, p2, () => {
      let t3 = uo();
      Zs(e3.facts, t3 ? k(`ui.tower.floorN`, { n: t3 }) : k(`ui.tower.noClimb`), t3 ? k(`ui.tower.recordCap`) : ``, `#ffffff`, new Ur(n2, s2 ? 24 : o2 ? 30 : 36, `pagoda`)), Js(e3.facts, a2.minLevel, xn(M) >= a2.minLevel), $s(e3.facts, `three-friends`, `${k(`ui.vault.maxPlayers`, { n: a2.maxPlayers })} · ${k(`ui.tower.perFloor`, { n: a2.timeMs / 6e4 })}`);
    }, r2);
  }
  let m2 = (e3) => () => {
    let t3 = so(e3);
    return Pe.map((e4, n3) => ({ title: Ka(Pe, n3), place: n3, mark: n3 + 1, reward: { items: e4.items }, highlight: t3 !== void 0 && t3 <= e4.top && (n3 === 0 || t3 > Pe[n3 - 1].top) }));
  }, h2 = () => k(`ui.arena.settle`, { time: xr(ao()) }), g2 = (e3) => {
    let t3 = so(e3);
    return t3 ? k(`ui.arena.rank`, { n: t3 }) : `—`;
  }, _2 = Do(i2, { stats: () => {
    let e3 = M.tower?.solo ?? 0, t3 = M.tower?.party ?? 0, n3 = Ht(M.record, `tower`).n, r3 = [{ on: e3 > 0, icon: `castle`, value: k(`ui.tower.floorN`, { n: e3 }), label: k(`ui.rank.towerSoloShort`) }, { on: t3 > 0, icon: `three-friends`, value: k(`ui.tower.floorN`, { n: t3 }), label: k(`ui.rank.towerPartyShort`) }, { on: !!so(`towerSolo`), icon: `podium-winner`, value: g2(`towerSolo`), label: k(`ui.tower.weekSolo`) }, { on: !!so(`towerParty`), icon: `podium-winner`, value: g2(`towerParty`), label: k(`ui.tower.weekParty`) }, { on: n3 > 0, icon: `cycle`, value: A(n3), label: k(`ui.act.runs`) }], i3 = r3.filter((e4) => e4.on);
    return (i3.length ? i3 : r3.slice(0, 1)).map(({ on: e4, ...t4 }) => t4);
  }, boards: [{ kind: `towerSolo`, label: k(`ui.rank.towerSoloShort`), week: { tiers: m2(`towerSolo`), settle: h2 } }, { kind: `towerParty`, label: k(`ui.rank.towerPartyShort`), week: { tiers: m2(`towerParty`), settle: h2 } }, { kind: `towerBest`, label: k(`ui.act.towerBest`) }], btn: `cream`, inline: true, ...f2 && !l2 && { boardAt: (e3) => {
    d2 = e3;
  } } });
  l2 && ac(_2);
  let v2 = i2.add(new z(n2, { dir: `col`, align: `stretch`, gap: 4 }));
  Ei(v2, () => JSON.stringify([M.tower, uo()]), () => {
    let e3 = eo();
    Ni(v2, `${k(`ui.tower.next`, { n: e3 })}${qe[e3] ? ` · ${k(`ui.tower.nextTitle`, { title: P.title(qe[e3]) })}` : ``}`, void 0, l2 ? { px: tc(n2, 11.8), pip: u2(7) } : void 0), v2.add(new po(n2, {}, { value: uo(), items: io(), rail: `thick`, ...l2 ? { chest: u2(40), sizes: [u2(26), u2(29), u2(32), u2(38)], px: { label: tc(n2, 11), count: tc(n2, 10) } } : o2 ? {} : { chest: 52 } }));
  }, r2), Zi(i2, oo(), [P.vault(a2.id), [[`cycle`, k(`ui.tower.noLimit`)], [`pagoda`, k(`ui.tower.sealRecord`)], [`pagoda`, co()], [`pagoda`, k(`ui.tower.weekNote`)], [`skull-crossed-bones`, k(`ui.tower.deathNote`)]]], () => e2.inner(), l2 ? pc(n2, 18, 10.5, 15) : void 0);
  let y2 = new br();
  e2.onDispose(() => y2.done());
  let b2 = e2.foot.add(new No(n2, { grow: 1, shrink: 1 }, k(`ui.tower.enter`), () => y2.run(() => F(`vaultEnter`, { npc: t2, vault: a2.id }), { until: fr() }), false, true));
  f2 && (f2.dock(b2), e2.foot.lay.minH = u2(l2 ? 36 : 50)), l2 && b2.note?.style({ px: tc(n2, 10.5) }), W(b2, () => {
    let e3 = !fn.party || fn.party.leader === M.name, t3 = fn.party?.members.length ?? 1, n3 = t3 > 1 ? 1 : fo();
    b2.sync({ minLevel: a2.minLevel, level: xn(M), resume: to(), lead: true, ready: lo(e3, t3), busy: y2.on, ...n3 > 1 ? { label: k(`ui.tower.enterFrom`, { n: n3 }) } : {} }), f2?.hold();
  }, r2);
}
function Od(e2, t2, n2) {
  let r2 = e2.root, i2 = uc(), a2 = (e3) => ec(r2, e3), o2 = (e3) => tc(r2, e3), s2 = Fe, c2 = e2.add(new cc(r2, a2(i2 ? 137.5 : 245), t2, i2 ? { bleed: true, focus: [0.5, 0.3] } : { r: 14, focus: [0.5, 0.3], tail: 7 })), l2 = (e3, t3 = `#ffffff`, n3 = 800) => ({ px: e3, weight: n3, color: t3, ...t3 === `#ffffff` || t3.startsWith(`#f`) || t3.startsWith(`rgba(255`) ? { halo: `#1a2852`, stroke: 3, shadowY: 0 } : {} }), u2, d2, f2;
  if (i2) {
    c2.put(nc(r2, a2(150), a2(80), { soft: a2(26), rad: a2(18), a: 0.8, flush: { l: true, t: true }, edgeR: 0.01 }), () => [0, 0]), c2.put(new ns(r2, { w: a2(118), h: a2(92) }, s2.boss.monster, a2(100), false), (e4, t3) => [a2(10), t3 - a2(91)]), u2 = c2.put(new z(r2, { dir: `col`, align: `start`, gap: a2(1) }), () => [a2(14.5), a2(10)]), c2.put(nc(r2, a2(124), a2(126), { soft: a2(18), rad: a2(18), a: 0.88, flush: { r: true }, edgeR: 0.01 }), (e4) => [e4 - a2(124), a2(6)]);
    let e3 = c2.put(new z(r2, { dir: `col`, align: `stretch`, w: a2(104) }), (e4) => [e4 - a2(106), a2(14)]);
    d2 = e3.add(new z(r2, { dir: `col`, align: `stretch`, gap: a2(3) })), f2 = e3.add(new z(r2, { dir: `row`, justify: `center`, w: a2(96), pad: [a2(8), 0, 0, 0] }));
  } else {
    c2.put(nc(r2, 286, 212, { soft: 64, rad: 40, a: 0.86, flush: { l: true, b: true }, edgeR: 14 }), (e4, t3) => [0, t3 - 212]), c2.put(nc(r2, 262, 222, { soft: 60, rad: 40, a: 0.86, flush: { r: true, b: true }, edgeR: 14 }), (e4, t3) => [e4 - 262, t3 - 222]), u2 = c2.put(new z(r2, { dir: `col`, align: `start`, w: 210 }), () => [56, 57]);
    let e3 = c2.put(new z(r2, { dir: `col`, align: `start`, w: 214 }), (e4) => [e4 - 230, 52]);
    d2 = e3.add(new z(r2, { dir: `col`, align: `start` })), f2 = e3.add(new z(r2, { dir: `col`, align: `stretch`, w: 196, gap: 7, pad: [9, 0, 0, 7] }));
  }
  let p2 = null, m2 = Xs(a2(i2 ? 25.5 : 36.5));
  return { key: d2, dock(e3) {
    if (p2 = e3.btn, e3.plain = true, e3.detach(p2), f2.add(p2), p2.set({ dims: { w: a2(i2 ? 88 : 196), h: m2 }, px: o2(i2 ? 12.5 : 19) }), !i2) {
      let e4 = f2.add(new U(r2, {}, { variant: `line`, text: k(`ui.act.board`), px: o2(17.5), dims: { w: 196, h: 35 } }, () => n2(e4)));
      Eo(e4, 35);
    }
  }, hold() {
    p2 && Eo(p2, m2);
  }, paint() {
    u2.clear();
    let e3 = uo(), t3 = xn(M) >= s2.minLevel, n3 = `${Sn(s2.minLevel)}+`, c3 = `${k(`ui.vault.maxPlayers`, { n: s2.maxPlayers })} · ${k(`ui.tower.perFloor`, { n: s2.timeMs / 6e4 })}`, f3 = e3 ? k(`ui.tower.floorN`, { n: e3 }) : k(`ui.tower.noClimb`);
    if (i2) {
      u2.add(new R(r2, {}, { ...Xr(oc(r2, P.vault(s2.id), o2(13.5), a2(140)), `#ffffff`, 3), weight: 800 }, P.vault(s2.id))), u2.add(new G(r2, { w: a2(112) }, { ...Xr(o2(9), `#ffffff`, 2.5), weight: 800 }, P.vaultSubtitle(s2.id), 1.2));
      let e4 = d2.add(new z(r2, { dir: `row`, align: `center`, gap: a2(5) }));
      e4.add(new Ur(r2, a2(20), `pagoda`)), e4.add(new R(r2, {}, l2(oc(r2, f3, o2(12.5), a2(79))), f3));
      let i3 = (e5, t4, n4 = `#ffffff`) => {
        let i4 = d2.add(new z(r2, { dir: `row`, align: `center`, gap: a2(5) }));
        i4.add(e5), i4.add(Object.assign(new G(r2, { shrink: 1 }, l2(o2(10), n4, 700), t4, 1.2), { fit: 0.75 }));
      };
      i3(new La(r2, {}, S(s2.minLevel).realm, a2(14)), n3, t3 ? `#ffffff` : I.rose200), i3(Gs(r2, a2(13), `three-friends`), c3);
      return;
    }
    u2.add(new R(r2, {}, l2(oc(r2, P.vault(s2.id), o2(24), 210)), P.vault(s2.id))), u2.add(new G(r2, { w: 204, pad: [6, 0, 0, 0] }, l2(o2(13.5), `#eef3ff`, 700), P.vaultSubtitle(s2.id), 1.32)), u2.add(new z(r2, { h: 21 }));
    let p3 = u2.add(new z(r2, { dir: `row`, align: `center`, gap: 8, dx: 6 }));
    p3.add(Si(r2, 11, `#ffffff`)), p3.add(new R(r2, {}, l2(o2(15), `#ffffff`, 700), k(`ui.tower.weekSolo`))), u2.add(new z(r2, { h: 5 })), u2.add(new R(r2, { dx: 22 }, l2(o2(34), `#ffffff`, 900), k(`ui.tower.floorN`, { n: ro().solo }))), d2.add(new R(r2, { dx: 20 }, l2(o2(23)), f3)), e3 && d2.add(new R(r2, { dx: 20 }, l2(o2(12), I.gold200, 700), k(`ui.tower.recordCap`)));
    let m3 = (e4, t4, n4 = `#ffffff`) => {
      let i3 = d2.add(new z(r2, { dir: `row`, align: `center`, gap: 6, pad: [7, 0, 0, 0] }));
      i3.add(e4), i3.add(new R(r2, {}, l2(oc(r2, t4, o2(13.5), 180, 700), n4, 700), t4));
    };
    m3(Gs(r2, 22, `meditation`), n3, t3 ? `#ffffff` : I.rose200), m3(Gs(r2, 22, `three-friends`), c3);
  } };
}
function kd(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = e2.body.content, a2 = vc(e2), { P: o2, L: s2, F: c2 } = a2, l2 = Fe;
  e2.onOpen(() => {
    F(`vaultInfo`, {}), F(`rank`, { kind: `towerSolo` }), F(`rank`, { kind: `towerParty` });
  }, 8e3);
  let u2 = new br();
  e2.onDispose(() => u2.done());
  let d2 = (e3) => () => {
    let t3 = so(e3);
    return Pe.map((e4, n3) => ({ title: Ka(Pe, n3), place: n3, mark: n3 + 1, reward: { items: e4.items }, highlight: t3 !== void 0 && t3 <= e4.top && (n3 === 0 || t3 > Pe[n3 - 1].top) }));
  }, f2 = () => k(`ui.arena.settle`, { time: xr(ao()) }), p2 = Ys({ stats: () => [{ icon: `castle`, value: k(`ui.tower.floorN`, { n: M.tower?.solo ?? 0 }), label: k(`ui.rank.towerSoloShort`) }, { icon: `three-friends`, value: k(`ui.tower.floorN`, { n: M.tower?.party ?? 0 }), label: k(`ui.rank.towerPartyShort`) }, { icon: `cycle`, value: A(Ht(M.record, `tower`).n), label: k(`ui.act.runs`) }], boards: [{ kind: `towerSolo`, label: k(`ui.rank.towerSoloShort`), week: { tiers: d2(`towerSolo`), settle: f2 } }, { kind: `towerParty`, label: k(`ui.rank.towerPartyShort`), week: { tiers: d2(`towerParty`), settle: f2 } }, { kind: `towerBest`, label: k(`ui.act.towerBest`) }] }), m2 = () => Ws(e2.scene, k(`ui.tower.rules`), oo(), [k(`ui.tower.noLimit`), k(`ui.tower.sealRecord`), co(), k(`ui.tower.weekNote`), k(`ui.tower.deathNote`)]), h2 = () => {
    N.activityTab = `lfg`, mn(`activity`, true);
  }, g2 = Kt(`art/win-tower`) ? Gt(`art/win-tower`) : ``, _2 = gc(i2, a2, { url: g2, h: o2 ? 530 : 455, focus: [0.5, 0.35] });
  _2.put(new ns(n2, { w: s2(o2 ? 380 : 600), h: s2(o2 ? 320 : 300) }, l2.boss.monster, s2(o2 ? 320 : 300), false), (e3, t3) => [s2(o2 ? 30 : 0), t3 - s2(o2 ? 320 : 300)]), _2.seal();
  let v2 = _2.put(new z(n2, { dir: `col`, align: `start` }), () => [s2(o2 ? 28 : 53), s2(o2 ? 40 : 25) - fc(a2, o2 ? 48 : 60)]);
  v2.add(new R(n2, {}, X(c2(o2 ? 48 : 60)), P.vault(l2.id))), v2.add(new H(n2, {}, X(c2(30)), 1.08, 0, P.vaultSubtitle(l2.id))).setWrap(s2(o2 ? 380 : 410));
  let y2 = _2.put(new z(n2, { dir: `col`, align: `start`, gap: s2(o2 ? 10 : 8) }), o2 ? (e3) => [e3 - s2(318), s2(48) - fc(a2, 50)] : (e3) => [e3 - s2(407), s2(85) - fc(a2, 58)]);
  o2 || _2.put(_c(n2, s2(55), m2), (e3, t3, n3) => [e3 - s2(11) - (n3.lay.w ?? 0), s2(17)]), Ei(y2, () => JSON.stringify([M.tower?.solo, M.tower?.party, xn(M) >= l2.minLevel, Jt.locale]), () => {
    let e3 = uo(), t3 = xn(M) >= l2.minLevel, r3 = y2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(14), pad: [0, 0, s2(o2 ? 6 : 10), s2(o2 ? 0 : 15)] }));
    o2 && r3.add(new K(n2, `pagoda`, s2(70)));
    let i3 = r3.add(new z(n2, { dir: `col`, align: `start` })), a3 = i3.add(new R(n2, {}, X(c2(o2 ? 50 : 58)), e3 ? k(`ui.tower.floorN`, { n: e3 }) : k(`ui.tower.noClimb`)));
    o2 && Qr(a3, c2(50), s2(218), 0.6), e3 && i3.add(new R(n2, {}, X(c2(o2 ? 26 : 22)), k(`ui.tower.recordCap`)));
    let u3 = (e4, t4, r4 = `#ffffff`) => {
      let i4 = y2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(o2 ? 12 : 14) }));
      i4.add(e4), o2 ? i4.add(Object.assign(new G(n2, { w: s2(250) }, X(c2(30), r4), t4, 1.15), { fit: 0.75 })) : Qr(i4.add(new R(n2, {}, X(c2(27), r4), t4)), c2(27), s2(324), 0.75);
    };
    u3(new La(n2, {}, S(l2.minLevel).realm, s2(o2 ? 46 : 38)), `${Sn(l2.minLevel)}+`, t3 ? `#ffffff` : jd), u3(Gs(n2, s2(o2 ? 46 : 37), `three-friends`), `${k(`ui.vault.maxPlayers`, { n: l2.maxPlayers })} · ${k(`ui.tower.perFloor`, { n: l2.timeMs / 6e4 })}`), n2.dirty();
  }, r2);
  let b2 = i2.add(new z(n2, o2 ? { dir: `col`, align: `stretch`, pad: [s2(22), s2(20), s2(20), s2(20)] } : { dir: `row`, align: `start`, pad: [s2(14), s2(8), s2(22), s2(33)] })), x2 = b2.add(new z(n2, { dir: `col`, align: `stretch`, ...o2 ? {} : { w: s2(670) } }));
  Ei(x2, () => JSON.stringify([M.tower, uo(), Jt.locale]), () => {
    let t3 = eo(), r3 = uo(), i3 = x2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(o2 ? 14 : 12), pad: [0, 0, 0, s2(o2 ? 22 : 0)] }));
    i3.add(Si(n2, s2(o2 ? 26 : 22))), i3.add(new R(n2, { shrink: 1 }, { px: c2(o2 ? 40 : 30), weight: 800, color: Md }, `${k(`ui.tower.next`, { n: t3 })}${qe[t3] ? ` · ${k(`ui.tower.nextTitle`, { title: P.title(qe[t3]) })}` : ``}`)), x2.add(Ad(n2, a2, io(), r3, o2 ? e2.inner() - s2(40) : s2(670)));
  }, r2);
  let C2 = o2 ? b2 : b2.add(new z(n2, { dir: `col`, align: `stretch`, grow: 1, pad: [s2(55), 0, 0, s2(20)] })), w2 = new z(n2, { dir: `col`, align: `stretch`, gap: s2(10), ...o2 ? { pad: [s2(28), 0, 0, 0] } : {} }), T2 = new z(n2, { dir: `row`, align: `center`, gap: s2(o2 ? 22 : 20), ...o2 ? { pad: [s2(30), s2(40), 0, s2(60)] } : { pad: [s2(30), 0, 0, 0] } });
  o2 ? (C2.add(T2), C2.add(w2)) : (C2.add(w2), C2.add(T2));
  let E2 = s2(o2 ? 80 : 55), D2 = c2(o2 ? 38 : 28);
  T2.add(p2.mark(Us(n2, E2, { icon: `podium-winner`, text: k(`ui.act.board`), px: D2, w: s2(o2 ? 0 : 227) }, (e3) => p2.board(e3))));
  let ee2 = T2.add(Us(n2, E2, { icon: `three-friends`, text: k(`ui.party.findTeam`), px: D2, w: s2(o2 ? 0 : 158) }, h2));
  o2 && T2.add(new z(n2, { grow: 1 })), T2.add(_c(n2, s2(o2 ? 75 : 55), m2)), Ei(w2, () => JSON.stringify([xn(M) >= l2.minLevel, to(), Jt.locale]), () => {
    let i3 = xn(M), a3 = i3 >= l2.minLevel, d3 = to();
    if (ee2.shown = a3, !a3 && !d3) {
      let t3 = w2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(18) })), r3 = k(`ui.npc.needRealm`, { level: Sn(l2.minLevel), mine: Sn(i3) }), a4 = { px: c2(o2 ? 38 : 27), weight: 800, color: Nd };
      j.dev === `tablet` ? t3.add(new G(n2, { grow: 1, shrink: 1 }, a4, r3, 1.3)) : t3.add(new H(n2, { grow: 1, shrink: 1 }, a4, 1.3, 0, o2 ? r3.replace(` · `, ` ·
`) : r3)).setWrap(o2 ? e2.inner() - s2(358) : s2(262)), t3.add(Us(n2, s2(o2 ? 95 : 64), { icon: `calendar`, text: k(`ui.road.title`), px: c2(o2 ? 40 : 28), w: s2(o2 ? 280 : 190) }, () => {
        N.activityTab = `roadmap`, ar(`activity`, true);
      }));
      return;
    }
    let f3 = w2.add(new dc(n2, o2 ? e2.inner() - s2(40) : s2(480), s2(o2 ? 155 : 113), { top: c2(o2 ? 56 : 46), sub: c2(o2 ? 36 : 24), icon: s2(o2 ? 0 : 74) }, () => u2.run(() => F(`vaultEnter`, { npc: t2, vault: l2.id }), { until: fr() }))), p3 = w2.add(new H(n2, {}, { px: c2(o2 ? 30 : 22), weight: 600, color: V.body, align: `center` }, 1.3, 0, ``));
    W(f3, () => {
      let t3 = !fn.party || fn.party.leader === M.name, n3 = fn.party?.members.length ?? 1, r3 = n3 > 1 ? 1 : fo(), i4 = n3 > 1 ? k(`ui.vault.partySize`, { n: n3 }) : k(`ui.tower.solo`);
      f3.set({ top: to() ? k(`ui.conn.rejoin`) : r3 > 1 ? k(`ui.tower.enterFrom`, { n: r3 }) : k(`ui.tower.enter`), icon: o2 ? void 0 : `crossed-swords`, sub: to() ? `` : t3 ? k(`ui.tower.goSub`, { who: i4, gap: Be / 1e3 }) : k(`ui.vault.leadOpens`), busy: u2.on });
      let a4 = to() ? k(`ui.vault.resumeOn`) : n3 <= 1 && no() ? k(`ui.tower.sweepNote`, { n: no(), item: P.item(Me.tower.token) }) : ``;
      p3.text = a4, p3.shown = !!a4, p3.setWrap(o2 ? e2.inner() - s2(60) : s2(480));
    }, r2);
  }, r2);
}
function Ad(e2, t2, n2, r2, i2) {
  let { P: a2, L: o2, F: s2 } = t2, c2 = new z(e2, { dir: `row`, align: `start`, w: i2, pad: [o2(a2 ? 22 : 20), 0, 0, 0] }), l2 = o2(a2 ? 258 : 192), u2 = (i2 - l2) / Math.max(1, n2.length - 1);
  return c2.add(new ei(e2, { abs: { x: l2 - o2(a2 ? 40 : 0), y: o2(a2 ? 190 : 112) }, w: i2 - l2 + o2(a2 ? 40 : 0), h: o2(a2 ? 22 : 16) }, (e3, t3, r3, i3) => {
    e3.beginPath(), e3.roundRect(0, 0, r3, i3, i3 / 2), e3.fillStyle = `#dfe7f4`, e3.fill();
    for (let r4 = 1; r4 < n2.length; r4++) {
      let n3 = (a2 ? o2(40) : 0) * t3 + (r4 - 0.5) * u2 * t3;
      e3.beginPath(), e3.arc(n3, i3 / 2, i3 * 0.32, 0, Math.PI * 2), e3.fillStyle = `#ffffff`, e3.fill(), e3.lineWidth = 1.5 * t3, e3.strokeStyle = `#b9c6dc`, e3.stroke();
    }
  })), n2.forEach((t3, n3) => {
    let i3 = n3 === 0, d2 = c2.add(new z(e2, { dir: `col`, align: `center`, w: i3 ? l2 : u2, gap: o2(6) })), f2 = o2(i3 ? a2 ? 190 : 117 : a2 ? 95 : 60);
    i3 && !a2 && d2.add(new L(e2, { abs: { x: 0, y: f2 * 0.5 }, w: l2, h: o2(190) }, `gon-tower-next`, { r: B.lg, fill: [[0, `#fff6d9`], [1, `#fdeec4`]] }));
    let p2 = d2.add(new z(e2, { h: i3 ? f2 : o2(a2 ? 190 : 98), dir: `col`, align: `center`, justify: `end`, ...a2 && !i3 && { pad: [0, 0, o2(22), 0] } })).add(new K(e2, t3.got ? `open-treasure-chest` : `locked-chest`, f2));
    t3.got && p2.c.setAlpha(0.7);
    let m2 = Math.min(r2, t3.at), h2 = (n4, r3) => {
      let i4 = n4.add(new z(e2, { dir: `row`, align: `center`, gap: 1 }));
      i4.add(new R(e2, {}, { px: r3, weight: 800, color: Vr(m2, t3.at, false) }, A(m2))), i4.add(new R(e2, {}, { px: r3, weight: 600, color: V.sub }, `/${A(t3.at)}`));
    };
    if (a2) {
      i3 ? (d2.add(new L(e2, { w: l2, h: o2(60), dir: `row`, align: `center`, justify: `center` }, `gon-tower-pill`, { ...Ir.goldSoft, r: B.pill })).add(new R(e2, {}, { px: s2(38), weight: 900, color: I.navy950 }, t3.label)), h2(d2, s2(36))) : d2.add(new R(e2, { pad: [o2(12), 0, 0, 0] }, { px: s2(34), weight: 800, color: V.title }, t3.label));
      return;
    }
    let g2 = i3 ? d2.add(new z(e2, { w: l2, dir: `col`, align: `center`, gap: o2(6), pad: [o2(10), 0, o2(10), 0], dy: -o2(28) })) : d2;
    g2.add(new R(e2, {}, { px: s2(i3 ? 30 : 26), weight: 900, color: V.title }, t3.label));
    let _2 = t3.reward.items?.slice(0, 1) ?? [];
    _2.length && Qs(g2, { items: _2 }, o2(i3 ? 66 : 62), 0, s2(26)), h2(g2, s2(26));
  }), c2;
}
var jd = `#ff5a76`, Md = Rr(I.blue500, 72, I.navy900), Nd = `#a8621a`;
function Pd(e2) {
  let { left: t2, max: n2 } = ma(ee[e2]?.capKey ?? e2, Cn.sec);
  return { n: t2, max: n2 };
}
var Fd = () => Ft.map(m).join(en()), Id = () => A(jt), Ld = () => At(St(dr.wallet.topupVnd).hoangLangMins), Rd = (e2, t2) => k(`ui.hoangLang.floorNeed`, { stage: Sn(e2 * 9 + Lt[t2 - 1] - 1) });
function zd(e2) {
  let t2 = sr.msg, n2 = xn(M), r2 = n2 >= 9, i2 = kt(n2), a2 = t2?.phase === `live`, o2 = t2?.left ?? Ld(), s2 = e2 || Vt(n2) || 1;
  return { msg: t2, level: n2, levelOk: r2, realm: i2, live: a2, left: o2, floor: s2, canGo: a2 && r2 && o2 > 0 && Bt(n2, s2), why: r2 ? o2 <= 0 ? k(`ui.hoangLang.quotaNone`) : Bt(n2, s2) ? t2 ? `` : k(`ui.kit.loadLate`) : Rd(i2, s2) : k(`ui.hoangLang.needLevel`, { level: Sn(9), mine: Sn(n2) }) };
}
var Bd = () => [k(`ui.hoangLang.rule.pk`), k(`ui.hoangLang.rule.tuvi`, { mult: Id(), over: A(It) }), k(`ui.hoangLang.rule.death`, { secs: Re / 1e3 }), k(`ui.hoangLang.rule.leader`), k(`ui.hoangLang.rule.gate`, { mins: Rt.ms / 6e4 }), k(`ui.hoangLang.rule.quota`, { mins: Nt / 6e4, vip: d.findIndex((e2) => e2.hoangLangMins > 0), more: Math.max(...d.map((e2) => e2.hoangLangMins)) })], Vd = () => [[`crossed-swords`, k(`ui.hoangLang.chip.pk`)], [`lightning-helix`, k(`ui.hoangLang.chip.tuvi`, { mult: Id() })], [`bell-shield`, k(`ui.hoangLang.chip.noLoss`)], [`hourglass`, k(`ui.hoangLang.chip.quota`, { mins: Ld() / 6e4 })]], Hd = (e2) => gn(Math.max(0, e2) / 1e3), Ud = `tuongBinhThongLinh`, Wd = { r: B.lg, fill: [[0, `#ffffff`], [1, I.sky200]], border: [1.5, I.sky400], drop: [[2, 4, zr(0.1)]] }, Gd = { r: B.lg, fill: [[0, `#fffbea`], [1, `#ffefc0`]], border: [3, I.gold400], drop: [[0, 8, `rgba(242,177,52,0.35)`]] }, Kd = { r: B.lg, fill: [[0, `#eef0f5`], [1, `#dde2ea`]], border: [1.5, `#c9cfdb`] };
function qd(e2, t2) {
  if (hc()) return Xd(e2, t2);
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = e2.body.content, a2 = j.narrow, o2 = j.short;
  e2.onOpen(() => F(`hoangLangInfo`, {}), 5e3);
  let s2 = 0, c2 = () => {
  }, l2 = uc(), u2 = (e3) => ec(n2, e3), d2 = (e3) => tc(n2, e3);
  if (l2) {
    i2.lay.gap = u2(7);
    let e3 = lc(n2);
    i2.lay.pad = [e3[0], u2(10), e3[2], u2(10)];
  }
  let f2 = () => {
    let e3 = sr.msg;
    return e3 ? e3.phase === `live` ? k(`ui.hoangLang.live`, { time: Qt(e3.endsAt) }) : e3.phase === `announce` ? k(`ui.hoangLang.soon`, { time: Qt(e3.startsAt) }) : k(`ui.hoangLang.next`, { time: Qt(e3.startsAt), left: xr(e3.startsAt - Cn.sec) }) : k(`ui.war.asking`);
  }, p2 = null, m2 = Ks() ? Jd(i2, { url: Kt(`art/win-hoangLang`) ? Gt(`art/win-hoangLang`) : ``, status: f2, pick: () => s2, onPick: (e3) => {
    s2 = e3, y2(), c2();
  }, board: (e3) => p2?.(e3) }, r2) : null;
  m2 || h2();
  function h2() {
    let e3 = rc(i2, { url: Kt(`art/win-hoangLang`) ? Gt(`art/win-hoangLang`) : ``, focus: [0.5, 0.55], name: k(`ui.hoangLang.title`), sub: ``, fig: new ns(n2, {}, Ud, o2 ? 112 : a2 ? 150 : 250, false), mau: true, h: 250, facts: `glass` }), t3 = () => {
      let e4 = sr.msg?.phase;
      return e4 === `live` ? I.jade300 : e4 === `announce` ? I.gold200 : `#ffffff`;
    }, c3 = e3.sub ?? $s(e3.facts, `hourglass`, ``), l3 = null;
    if (e3.sub) {
      let t4 = e3.sub.parent, r3 = new z(n2, { dir: `row`, align: `center`, gap: 6 });
      t4.detach(e3.sub), t4.add(r3);
      let i3 = a2 ? 12 : 16;
      l3 = r3.add(new L(n2, { w: i3, h: i3, shrink: 0 }, `hl-live-dot`, { r: B.pill, radial: { cx: 0.38, cy: 0.35, stops: [[0, I.jade200], [1, I.jade500]] }, border: [2, `#ffffff`], drop: [[1, 2, zr(0.3)]] })), r3.add(e3.sub);
    }
    W(c3, () => {
      c3.text = f2();
      let e4 = sr.msg?.phase;
      l3 && (l3.shown = e4 === `live`), c3.style({ color: l3 ? e4 === `announce` ? I.gold200 : `#ffffff` : t3() });
    }, r2);
    let u3 = Zs(e3.facts, ``, k(`ui.hoangLang.quotaCap`));
    W(u3, () => {
      let e4 = zd(s2);
      u3.text = e4.left > 0 ? Hd(e4.left) : `0:00`, u3.style({ color: e4.left > 0 ? I.navy800 : I.rose500 });
    }, r2), o2 || $s(e3.facts, `sands-of-time`, k(`ui.hoangLang.slots`, { slots: Fd() }));
  }
  let _2 = i2.add(new zi(n2, {}, { cols: a2 ? 1 : 3, gap: a2 ? 6 : 10, width: () => e2.inner() })), v2 = (e3, t3, r3) => {
    let i3 = zt(e3, t3), a3 = Sn(i3), o3 = k(`ui.hoangLang.floorSub`, { level: a3, pct: Math.round(Mt[t3 - 1] * 100) }), s3 = new z(n2, { dir: `col`, align: `stretch`, gap: 1, shrink: 1 }), c3 = { px: l2 ? d2(10) : n2.fs(`xs`), weight: 500, color: V.sub }, u3 = o3.indexOf(a3), f3 = u3 < 0 ? -1 : o3.indexOf(` · `, u3 + a3.length);
    if (u3 < 0) s3.add(new G(n2, {}, c3, o3, 1.25));
    else {
      let e4 = s3.add(new va(n2, {}, 3, 0));
      o3.slice(0, u3).trim() && e4.add(new R(n2, {}, c3, o3.slice(0, u3).trim())), e4.add(new R(n2, {}, { ...c3, weight: 700, color: Ya(S(i3).realm) }, a3));
      let t4 = f3 < 0 ? o3.slice(u3 + a3.length).trim() : o3.slice(f3 + 3);
      t4 && s3.add(new G(n2, {}, c3, t4, 1.25));
    }
    return r3 || s3.add(new G(n2, {}, { ...c3, weight: 700, color: V.warn }, Rd(e3, t3), 1.25)), s3;
  }, y2 = () => {
    m2?.paint(), _2.clear();
    let e3 = zd(s2);
    for (let t3 of [1, 2, 3]) {
      let r3 = e3.levelOk && Bt(e3.level, t3), i3 = r3 && t3 === e3.floor, f3 = _2.add(new L(n2, { dir: `row`, align: `center`, gap: 8, pad: l2 ? [u2(4), u2(6), u2(4), u2(5)] : a2 ? 6 : [6, 8, 6, 6] }, `hl-floor-${i3 ? `on` : r3 ? `off` : `lock`}`, i3 ? Gd : r3 ? Wd : Kd)), p3 = l2 ? u2(31) : o2 ? 36 : a2 ? 44 : 56, m3 = f3.add(new z(n2, { w: p3, h: p3, shrink: 0 }));
      Kt(`map/hoangLang${t3}`) ? m3.add(new ii(n2, { abs: { x: 0, y: 0 }, w: p3, h: p3 }, Gt(`map/hoangLang${t3}`), { r: B.md, focus: [0.5, 0.5] })) : m3.add(new K(n2, `pagoda`, p3 - 12)), r3 || (m3.add(new L(n2, { abs: { x: 0, y: 0 }, w: p3, h: p3 }, `hl-floor-dim`, { r: B.md, fill: `rgba(40,46,64,0.55)` })), m3.add(new Ur(n2, Math.round(p3 * 0.42), `padlock`)).lay.abs = { x: p3 * 0.29, y: p3 * 0.29 });
      let h3 = f3.add(new z(n2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }));
      h3.add(new G(n2, {}, { px: l2 ? d2(11.5) : n2.fs(`sm`), weight: 800, color: r3 ? V.title : V.off }, k(`ui.hoangLang.floor.${t3}`), 1.2)), h3.add(v2(e3.realm, t3, r3)), r3 && f3.onTap(() => {
        s2 = t3, y2(), c2();
      });
    }
  };
  Ei(_2, () => {
    let e3 = zd(s2);
    return `${e3.level}|${e3.levelOk}|${e3.realm}`;
  }, y2, r2), Zi(i2, Vd(), [k(`ui.hoangLang.rules`), Bd], () => e2.inner(), l2 ? pc(n2, 18, 10, 14.5) : void 0);
  let b2 = g.longVanNgocBich?.icon ?? `gems`, x2 = i2.add(new z(n2, { dir: `col`, align: `stretch`, gap: a2 ? 6 : 8 })), C2 = Ni(x2, k(`ui.hoangLang.rewards`), void 0, l2 ? { px: d2(11.8), pip: u2(7) } : void 0), w2 = C2.add(new Fi(n2, {}, { glyph: b2, label: P.item(Pt), amount: nn(Pt), flat: true }));
  W(w2, () => {
    w2.amount = nn(Pt);
  }, r2), C2.add(new U(n2, {}, { size: j.row, variant: `line`, icon: `swap-bag`, text: k(`ui.guild.exchange`) }, () => {
    N.npc = { id: t2, kind: `exchange` };
  })), C2.add(new Ii(n2, {}, k(`ui.hoangLang.rewards`), [[b2, k(`ui.hoangLang.rewardNote`)], [`crowned-skull`, `${k(`ui.hoangLang.rewardLeader`)}${$t()}${k(`ui.hoangLang.rewardLeaderSub`, Pd(Ud))}`], [`locked-chest`, `${k(`ui.hoangLang.rewardVault`)}${$t()}${k(`ui.hoangLang.rewardVaultSub`, Pd(`thuaTuongTanHon`))}`]]));
  let T2 = x2.add(new zi(n2, {}, { cols: a2 ? 1 : 2, gap: a2 ? 6 : 10, width: () => e2.inner() }));
  Ei(T2, () => JSON.stringify([Pd(Ud), Pd(`thuaTuongTanHon`)]), () => {
    for (let [e3, t3, r3] of [[Ud, k(`ui.hoangLang.rewardLeader`), 4], [`thuaTuongTanHon`, k(`ui.hoangLang.rewardVault`), 6]]) {
      let i3 = l2 ? u2(32) : o2 ? 40 : a2 ? 52 : 68, s3 = Pd(e3), c3 = T2.add(new L(n2, { dir: `row`, align: `center`, gap: a2 ? 8 : 12, pad: a2 ? 6 : [6, 12, 6, 8] }, `hl-treasure`, Wd));
      c3.add(Kt(`mob/${e3}`) ? new $a(n2, {}, kr(e3), { size: i3, look: `gem`, ring: `#ffffff`, h: i3 * 1.9, crop: 0.55, from: 0.06 }) : new K(n2, `crowned-skull`, i3 - 8));
      let f3 = c3.add(new z(n2, { dir: `col`, align: `start`, gap: 3, grow: 1, shrink: 1 }));
      f3.add(new G(n2, {}, { px: l2 ? d2(11.5) : n2.fs(`sm`), weight: 800, color: V.title }, t3, 1.2)), f3.add(new G(n2, {}, { px: l2 ? d2(10) : n2.fs(`xs`), weight: 500, color: V.sub }, k(`ui.hoangLang.turns`, s3), 1.25));
      let p3 = f3.add(new Ma(n2, {}, { items: [{ id: Pt, qty: r3 }] }, l2 ? mc(n2, 27) : o2 ? 34 : a2 ? 40 : 50, l2 ? { exact: true } : {}));
      ja(p3.cells);
    }
  }, r2);
  let E2 = Do(i2, { stats: () => {
    let e3 = Ht(M.record, `hoangLang`);
    return [{ icon: `crowned-skull`, value: A(e3.sum), label: `${k(`ui.act.mobs`)} · ${ko(`hoangLang`)}` }, { icon: `podium-winner`, value: A(e3.best), label: k(`ui.act.best`) }, { icon: `cycle`, value: A(e3.n), label: k(`ui.act.runs`) }];
  }, boards: [{ kind: `hoangLang`, label: k(`ui.rank.hoangLang`) }], btn: `cream`, inline: true, ...m2 && !l2 && { boardAt: (e3) => {
    p2 = e3;
  } } });
  l2 && ac(E2);
  let D2 = new br();
  e2.onDispose(() => D2.done());
  let ee2 = e2.foot.add(new z(n2, { grow: 1, shrink: 1, dir: `row`, align: `center` })), O2 = ee2.add(new G(n2, { grow: 1 }, { px: n2.fs(`xs`), weight: 700, color: V.warn }, ``, 1.45)), te2 = ee2.add(new U(n2, {}, { size: j.row, variant: `line`, icon: `calendar`, text: k(`ui.road.title`) }, () => {
    N.activityTab = `roadmap`, ar(`activity`, true);
  })), ne2 = Xs(u2(l2 ? 25 : 34)), re2 = (m2 ? m2.slot : e2.foot).add(new U(n2, {}, m2 ? { variant: `gold`, text: ``, px: d2(l2 ? 12 : 17.5), dims: { w: u2(l2 ? 90 : 155), h: ne2 } } : { size: o2 ? j.ctl : `lg`, variant: `gold`, icon: `castle`, text: `` }, () => {
    let e3 = zd(s2);
    D2.run(() => F(`hoangLangJoin`, { npc: t2, floor: e3.floor }), { until: fr() });
  }));
  m2 && m2.boardBtn(), c2 = () => {
    let e3 = zd(s2), t3 = e3.msg;
    O2.text = e3.levelOk ? `` : k(`ui.hoangLang.needLevel`, { level: Sn(9), mine: Sn(e3.level) }), O2.shown = te2.shown = !!O2.text, re2.set({ text: t3 && !e3.live && e3.levelOk ? k(`ui.hoangLang.enterIn`, { time: Hd(t3.startsAt - Cn.sec) }) : k(`ui.hoangLang.enter`, { n: e3.floor }), disabled: !e3.canGo, reason: e3.why, busy: D2.on }), m2 && (Eo(re2, ne2), ee2.shown = !!O2.text);
  }, W(re2, c2, r2);
}
function Jd(e2, t2, n2) {
  let r2 = e2.root, i2 = uc(), a2 = (e3) => ec(r2, e3), o2 = (e3) => tc(r2, e3), s2 = e2.add(new cc(r2, a2(i2 ? 135 : 258), t2.url, { bleed: true, focus: [0.5, 0.55] })), c2 = (e3, t3 = `#ffffff`, n3 = 800) => ({ px: e3, weight: n3, color: t3, ...t3 === `#ffffff` || t3.startsWith(`#f`) || t3.startsWith(`rgba(255`) ? { halo: `#1a2852`, stroke: 3, shadowY: 0 } : {} }), l2, u2, d2 = null;
  i2 ? (s2.put(nc(r2, a2(148), a2(33), { soft: a2(10), rad: a2(10), a: 0.84, top: true }), () => [a2(6), a2(9)]), s2.put(new ns(r2, { w: a2(80), h: a2(62) }, Ud, a2(68), false), (e3, t3) => [a2(22), t3 - a2(62)]), s2.put(nc(r2, a2(104), a2(106), { soft: a2(12), rad: a2(12), a: 0.86 }), (e3) => [e3 - a2(108), a2(9)])) : (s2.put(nc(r2, 228, 200, { soft: 30, rad: 24 }), () => [33, 37]), s2.put(nc(r2, 214, 226, { soft: 28, rad: 24 }), (e3) => [e3 - 224, 18])), l2 = s2.put(new z(r2, { dir: `col`, align: `start` }), () => i2 ? [a2(13), a2(12)] : [52, 47]);
  let f2 = s2.put(new z(r2, { dir: `col`, align: i2 ? `start` : `center`, w: a2(i2 ? 92 : 190) }), (e3) => i2 ? [e3 - a2(101), a2(10)] : [e3 - 213, 42]), p2 = f2.add(new R(r2, {}, c2(o2(i2 ? 17.5 : 25.5), `#ffffff`, 900), ``));
  f2.add(new R(r2, {}, c2(oc(r2, k(`ui.hoangLang.quotaCap`), o2(i2 ? 9.6 : 12.4), a2(i2 ? 92 : 190), 700), `#ffffff`, 700), i2 ? k(`ui.hoangLang.quotaCap`) : Yd(k(`ui.hoangLang.quotaCap`))));
  let m2 = f2.add(new z(r2, { dir: `row`, align: `center`, gap: a2(i2 ? 6 : 9), pad: [a2(i2 ? 6 : 10), 0, 0, 0] }));
  m2.add(Gs(r2, a2(i2 ? 15 : 30), i2 ? `calendar` : `sands-of-time`)), m2.add(new G(r2, { w: a2(i2 ? 72 : 142) }, c2(o2(i2 ? 9.6 : 11.2), `#ffffff`, 700), k(`ui.hoangLang.slots`, { slots: Fd() }), 1.22)), u2 = f2.add(new z(r2, { dir: `col`, align: `stretch`, gap: 8, pad: [a2(i2 ? 9 : 14), 0, 0, 0] })), i2 || (d2 = u2), W(p2, () => {
    let e3 = zd(t2.pick());
    p2.text = e3.left > 0 ? Hd(e3.left) : `0:00`, p2.style({ color: e3.left > 0 ? `#ffffff` : I.rose200 });
  }, n2), l2.add(new R(r2, {}, c2(oc(r2, k(`ui.hoangLang.title`), o2(i2 ? 15 : 23), a2(i2 ? 140 : 205)), `#ffffff`, 800), k(`ui.hoangLang.title`)));
  let h2 = l2.add(new z(r2, { dir: `row`, align: `center`, gap: a2(i2 ? 4 : 8), pad: [a2(i2 ? 2 : 6), 0, 0, 0] })), g2 = a2(i2 ? 9 : 15), _2 = h2.add(new L(r2, { w: g2, h: g2, shrink: 0 }, `hl-live-dot-m`, { r: B.pill, radial: { cx: 0.38, cy: 0.35, stops: [[0, I.jade200], [1, I.jade500]] }, border: [1.5, `#ffffff`] })), v2 = h2.add(new R(r2, {}, c2(o2(i2 ? 10 : 14), `#ffffff`, 700), ``));
  W(v2, () => {
    v2.text = t2.status();
    let e3 = sr.msg?.phase;
    _2.shown = e3 === `live`, v2.style({ color: e3 === `announce` ? I.gold200 : `#ffffff` });
  }, n2);
  let y2 = i2 ? null : l2.add(new z(r2, { dir: `col`, align: `start`, pad: [14, 0, 0, 10] }));
  return { slot: u2, boardBtn() {
    if (!d2) return;
    let e3 = d2.add(new U(r2, {}, { variant: `line`, text: k(`ui.act.board`), px: o2(17.5), dims: { w: 155, h: 35 } }, () => t2.board(e3)));
    Eo(e3, 35);
  }, paint() {
    if (!y2) return;
    y2.clear();
    let e3 = zd(t2.pick()), n3 = e3.floor, i3 = zt(e3.realm, n3);
    y2.add(new R(r2, {}, c2(o2(15.5), `#ffffff`, 800), k(`ui.hoangLang.floor.${n3}`))), y2.add(new G(r2, { w: 196, pad: [5, 0, 0, 0] }, c2(o2(14), `#eef3ff`, 700), k(`ui.hoangLang.floorSub`, { level: Sn(i3), pct: Math.round(Mt[n3 - 1] * 100) }).replace(` · `, `
`), 1.3));
    let a3 = y2.add(new z(r2, { dir: `row`, align: `center`, gap: 11.5, pad: [16, 0, 0, 0] }));
    for (let i4 of [1, 2, 3]) {
      let o3 = e3.levelOk && Bt(e3.level, i4), s3 = 43.5, c3 = a3.add(new L(r2, { w: s3, h: s3, shrink: 0 }, `hl-thumb-${i4 === n3 ? `on` : `off`}`, { r: 7, fill: `#ffffff`, drop: [[2, 0, zr(0.3)]] })), l3 = c3.add(new z(r2, { abs: { x: 2, y: 2 }, w: 39.5, h: 39.5 }));
      Kt(`map/hoangLang${i4}`) ? l3.add(new ii(r2, { abs: { x: 0, y: 0 }, w: 39.5, h: 39.5 }, Gt(`map/hoangLang${i4}`), { r: 5, focus: [0.5, 0.5] })) : l3.add(new K(r2, `pagoda`, 31.5)), o3 ? c3.onTap(() => t2.onPick(i4)) : (l3.add(new L(r2, { abs: { x: 0, y: 0 }, w: 39.5, h: 39.5 }, `hl-thumb-dim`, { r: 5, fill: `rgba(40,46,64,0.55)` })), l3.add(new Ur(r2, 16, `padlock`)).lay.abs = { x: 23.5 / 2, y: 23.5 / 2 });
    }
  } };
}
var Yd = (e2) => e2.charAt(0).toLocaleUpperCase() + e2.slice(1);
function Xd(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = e2.body.content, a2 = vc(e2), { P: o2, L: s2, F: c2 } = a2;
  e2.onOpen(() => F(`hoangLangInfo`, {}), 5e3);
  let l2 = 0, u2 = new br();
  e2.onDispose(() => u2.done());
  let d2 = Ys({ stats: () => {
    let e3 = Ht(M.record, `hoangLang`);
    return [{ icon: `crowned-skull`, value: A(e3.sum), label: `${k(`ui.act.mobs`)} · ${ko(`hoangLang`)}` }, { icon: `podium-winner`, value: A(e3.best), label: k(`ui.act.best`) }, { icon: `cycle`, value: A(e3.n), label: k(`ui.act.runs`) }];
  }, boards: [{ kind: `hoangLang`, label: k(`ui.rank.hoangLang`) }] }), f2 = g.longVanNgocBich?.icon ?? `gems`, p2 = () => Ws(e2.scene, k(`ui.hoangLang.rules`), Vd(), [...Bd(), k(`ui.hoangLang.rewardNote`), `${k(`ui.hoangLang.rewardLeader`)}${$t()}${k(`ui.hoangLang.rewardLeaderSub`, Pd(Ud))}`, `${k(`ui.hoangLang.rewardVault`)}${$t()}${k(`ui.hoangLang.rewardVaultSub`, Pd(`thuaTuongTanHon`))}`]), m2 = () => {
    N.npc = { id: t2, kind: `exchange` };
  }, h2 = `art/win-hoangLang-tam-m`, _2 = Kt(h2) ? h2 : Kt(`art/win-hoangLang`) ? `art/win-hoangLang` : ``, v2 = gc(i2, a2, { url: _2 ? Gt(_2) : ``, h: o2 ? 470 : 420, focus: [0.5, _2 === h2 ? o2 ? 0.6 : 0.74 : 0.5] });
  v2.put(new ns(n2, { w: s2(o2 ? 330 : 320), h: s2(o2 ? 310 : 295) }, Ud, s2(o2 ? 310 : 295), false), (e3, t3) => [s2(o2 ? 5 : 48), t3 - s2(o2 ? 330 : 295)]), v2.seal();
  let y2 = v2.put(new z(n2, { dir: `col`, align: `start`, gap: s2(4) }), () => [s2(o2 ? 28 : 30), s2(o2 ? 30 : 32) - fc(a2, o2 ? 48 : 50)]);
  y2.add(new R(n2, {}, X(c2(o2 ? 48 : 50)), k(`ui.hoangLang.title`)));
  let b2 = y2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(12) })), x2 = b2.add(new L(n2, { w: s2(o2 ? 30 : 28), h: s2(o2 ? 30 : 28), shrink: 0 }, `hl-live-dot`, { r: B.pill, radial: { cx: 0.38, cy: 0.35, stops: [[0, I.jade200], [1, I.jade500]] }, border: [2, `#ffffff`], drop: [[1, 2, zr(0.3)]] })), S2 = b2.add(new Ur(n2, s2(o2 ? 34 : 30), `hourglass`)), C2 = b2.add(new R(n2, {}, X(c2(o2 ? 31 : 29)), ``));
  W(C2, () => {
    let e3 = sr.msg, t3 = e3?.phase;
    C2.text = e3 ? t3 === `live` ? k(`ui.hoangLang.live`, { time: Qt(e3.endsAt) }) : t3 === `announce` ? k(`ui.hoangLang.soon`, { time: Qt(e3.startsAt) }) : k(`ui.hoangLang.next`, { time: Qt(e3.startsAt), left: xr(e3.startsAt - Cn.sec) }) : k(`ui.war.asking`), x2.shown = t3 === `live`, S2.shown = t3 !== `live`;
  }, r2);
  let w2 = v2.put(new z(n2, { dir: `col`, align: `center` }), (e3, t3, n3) => [o2 ? e3 - s2(24) - n3.mw : e3 - s2(219) - n3.mw / 2, s2(o2 ? 33 : 30) - fc(a2, o2 ? 70 : 62)]), T2 = w2.add(new R(n2, {}, X(c2(o2 ? 70 : 62), `#ffffff`, 900), ``)), E2 = w2.add(new H(n2, {}, { ...X(c2(o2 ? 28 : 26)), align: `center` }, 1.2, 0, k(`ui.hoangLang.quotaCap`)));
  o2 && E2.setWrap(e2.inner() * 0.34), W(T2, () => {
    let e3 = zd(l2);
    T2.text = e3.left > 0 ? Hd(e3.left) : `0:00`, T2.style({ color: e3.left > 0 ? `#ffffff` : Zd });
  }, r2), o2 || v2.put(_c(n2, s2(56), p2), (e3, t3, n3) => [e3 - s2(18) - (n3.lay.w ?? 0), s2(18)]);
  let D2 = i2.add(new z(n2, { dir: `col`, align: `stretch`, pad: o2 ? [s2(10), s2(22), s2(22), s2(22)] : [s2(18), s2(13), s2(28), s2(13)] })), ee2 = D2.add(new z(n2, { dir: o2 ? `col` : `row`, align: `stretch`, gap: s2(o2 ? 20 : 15) })), O2 = () => {
    ee2.clear();
    let t3 = zd(l2), r3 = o2 ? e2.inner() - s2(44) : (e2.inner() - s2(56)) / 3, i3 = s2(o2 ? 115 : 90), a3 = s2(o2 ? 140 : 90);
    for (let e3 of [1, 2, 3]) {
      let u3 = t3.levelOk && Bt(t3.level, e3), d3 = u3 && e3 === t3.floor, f3 = ee2.add(new L(n2, { w: r3, minH: s2(o2 ? 145 : 112), dir: `row`, align: `center`, gap: s2(o2 ? 30 : 13), pad: [s2(o2 ? 15 : 11), s2(14), s2(o2 ? 15 : 11), s2(o2 ? 20 : 12)] }, `gon-hl-${d3 ? `on` : u3 ? `off` : `lock`}`, d3 ? { ...Ir.goldSoft, r: B.lg } : u3 ? { ...Ir.white, r: B.lg } : { r: B.lg, fill: [[0, `#eef1f6`], [1, `#e1e6ee`]], drop: [[1, 3, zr(0.08)]] })), p3 = f3.add(new z(n2, { w: a3, h: i3, shrink: 0 }));
      Kt(`map/hoangLang${e3}`) ? p3.add(new ii(n2, { abs: { x: 0, y: 0 }, w: a3, h: i3 }, Gt(`map/hoangLang${e3}`), { r: B.md, focus: [0.5, 0.5] })) : p3.add(new K(n2, `pagoda`, i3 - 12)), u3 || (p3.add(new L(n2, { abs: { x: 0, y: 0 }, w: a3, h: i3 }, `hl-floor-dim`, { r: B.md, fill: `rgba(40,46,64,0.55)` })), p3.add(new Ur(n2, Math.round(i3 * 0.5), `padlock`)).lay.abs = { x: (a3 - i3 * 0.5) / 2, y: i3 * 0.25 });
      let m3 = f3.add(new z(n2, { dir: `col`, align: `stretch`, gap: s2(4), grow: 1, shrink: 1 })), h3 = r3 - a3 - s2(o2 ? 64 : 39), g2 = m3.add(new H(n2, {}, { px: c2(o2 ? 36 : 28), weight: 800, color: u3 ? V.title : V.off }, 1.2, 0, k(`ui.hoangLang.floor.${e3}`)));
      is(g2, c2(o2 ? 36 : 28), h3, 0.82);
      let _3 = u3 ? k(`ui.hoangLang.floorSub`, { level: Sn(zt(t3.realm, e3)), pct: Math.round(Mt[e3 - 1] * 100) }) : Rd(t3.realm, e3);
      m3.add(new H(n2, {}, { px: c2(o2 ? 31 : 23.5), weight: 600, color: u3 ? `#4f5d78` : V.sub }, 1.3, 0, _3)).setWrap(h3), u3 && f3.onTap(() => {
        l2 !== e3 && (l2 = e3, O2(), ce2());
      });
    }
    n2.dirty();
  };
  Ei(ee2, () => {
    let e3 = zd(l2);
    return `${e3.level}|${e3.levelOk}|${e3.realm}|${Jt.locale}`;
  }, O2, r2);
  let te2 = D2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(o2 ? 18 : 22), pad: [s2(o2 ? 40 : 35), 0, 0, s2(o2 ? 10 : 25)] })), ne2 = te2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(o2 ? 14 : 12) }));
  ne2.add(new K(n2, f2, s2(o2 ? 100 : 95)));
  let re2 = ne2.add(new R(n2, {}, { px: c2(o2 ? 36 : 34), weight: 800, color: V.value }, A(nn(Pt))));
  W(re2, () => {
    re2.text = A(nn(Pt));
  }, r2), ne2.add(Us(n2, s2(o2 ? 60 : 55), { icon: ``, text: k(`ui.guild.exchange`), px: c2(o2 ? 34 : 28), w: s2(o2 ? 120 : 108) }, m2));
  let ie2 = () => te2.add(new L(n2, { w: 1.5, h: s2(o2 ? 140 : 110), shrink: 0 }, `gon-hl-vbar`, { r: 1, fill: `#e3e8f0` })), ae2 = new z(n2, { dir: `row`, align: `center`, gap: s2(o2 ? 18 : 22), grow: 1, shrink: 1 });
  Ei(ae2, () => JSON.stringify([Pd(Ud), Pd(`thuaTuongTanHon`), Jt.locale]), () => {
    for (let [e3, [t3, r3]] of [[Ud, k(`ui.hoangLang.rewardLeader`)], [`thuaTuongTanHon`, k(`ui.hoangLang.rewardVault`)]].entries()) {
      e3 && ae2.add(new L(n2, { w: 1.5, h: s2(o2 ? 140 : 110), shrink: 0 }, `gon-hl-vbar`, { r: 1, fill: `#e3e8f0` }));
      let i3 = s2(o2 ? 125 : 115), a3 = ae2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(o2 ? 14 : 16), grow: 1, basis0: true, shrink: 1 }));
      a3.add(Kt(`mob/${t3}`) ? new $a(n2, {}, kr(t3), { size: i3, look: `gem`, ring: `#ffffff`, h: i3 * 1.9, crop: 0.55, from: 0.06 }) : new K(n2, `crowned-skull`, i3 - 8));
      let l3 = a3.add(new z(n2, { dir: `col`, align: `start`, gap: s2(2), grow: 1, shrink: 1 })), u3 = s2(o2 ? 195 : 270), d3 = l3.add(new H(n2, {}, { px: c2(28), weight: 800, color: V.title }, 1.15, 0, r3));
      o2 ? d3.setWrap(u3) : is(d3, c2(28), u3, 0.82), l3.add(new H(n2, {}, { px: c2(27), weight: 600, color: `#4f5d78` }, 1.2, 0, k(`ui.hoangLang.turns`, Pd(t3)))).setWrap(u3);
    }
    n2.dirty();
  }, r2), ie2(), te2.add(ae2), o2 || D2.add(new z(n2, { pad: [s2(35), s2(25), 0, s2(25)] })).add(new L(n2, { h: 1.5, grow: 1 }, `gon-hl-rule`, { r: 1, fill: `#e6ebf2` }));
  let oe2 = D2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(o2 ? 35 : 30), pad: [s2(o2 ? 50 : 18), 0, 0, s2(10)] }));
  oe2.add(d2.mark(Us(n2, s2(o2 ? 65 : 55), { icon: `podium-winner`, text: k(`ui.act.board`), px: c2(o2 ? 36 : 30), w: s2(o2 ? 365 : 272) }, (e3) => d2.board(e3)))), oe2.add(_c(n2, s2(o2 ? 68 : 58), p2));
  let se2 = o2 ? e2.foot.add(new z(n2, { dir: `col`, grow: 1, shrink: 1, align: `center`, gap: s2(14) })) : (oe2.add(new z(n2, { grow: 1 })), oe2.add(new z(n2, { dir: `col`, align: `center`, gap: s2(10) }))), ce2 = () => {
  };
  Ei(se2, () => {
    let e3 = zd(l2);
    return JSON.stringify([e3.levelOk, e3.live, e3.left > 0, Jt.locale]);
  }, () => {
    let i3 = zd(l2), a3 = o2 ? e2.inner() - s2(54) : s2(395), d3 = s2(o2 ? 120 : 85);
    if (ce2 = () => {
    }, !i3.levelOk) {
      let e3 = se2.add(new z(n2, { dir: `row`, align: `center`, gap: s2(16), w: a3 }));
      e3.add(new H(n2, { grow: 1, shrink: 1 }, { px: c2(o2 ? 36 : 26), weight: 800, color: Qd }, 1.3, 0, k(`ui.npc.needRealm`, { level: Sn(9), mine: Sn(i3.level) }))).setWrap(a3 - s2(o2 ? 300 : 190)), e3.add(Us(n2, s2(o2 ? 90 : 60), { icon: `calendar`, text: k(`ui.road.title`), px: c2(o2 ? 38 : 26), w: s2(o2 ? 280 : 170) }, () => {
        N.activityTab = `roadmap`, ar(`activity`, true);
      }));
      return;
    }
    if (i3.live && i3.left <= 0) {
      let t3 = se2.add(new L(n2, { w: a3, h: d3, dir: `row`, align: `center`, justify: `center`, pad: [0, s2(30)] }, `gon-hl-out`, { ...Ir.goldSoft, r: B.pill })), r3 = t3.add(new R(n2, { shrink: 1 }, { px: c2(o2 ? 36 : 26), weight: 800, color: I.navy950 }, k(`ui.hoangLang.outTop`, { n: Math.round(Ld() / 6e4) })));
      Qr(r3, c2(o2 ? 36 : 26), a3 - s2(60), 0.6), t3.onTap(() => ti(e2.scene, ai(t3), k(`ui.hoangLang.title`), k(`ui.hoangLang.quotaNone`)));
      let i4 = se2.add(Us(n2, s2(o2 ? 70 : 52), { icon: ``, text: k(`ui.guild.exchange`), px: c2(o2 ? 38 : 28), w: s2(o2 ? 210 : 170) }, m2));
      i4.add(new z(n2, { w: s2(10) })), i4.add(new K(n2, f2, s2(o2 ? 50 : 38))), i4.add(new R(n2, {}, { px: c2(o2 ? 38 : 28), weight: 900, color: I.navy950 }, A(nn(Pt))));
      return;
    }
    let p3 = se2.add(new dc(n2, a3, d3, { top: c2(o2 ? 58 : 46), sub: c2(o2 ? 30 : 20) }, () => {
      let e3 = zd(l2);
      u2.run(() => F(`hoangLangJoin`, { npc: t2, floor: e3.floor }), { until: fr() });
    }));
    ce2 = () => {
      let e3 = zd(l2), t3 = e3.msg;
      t3 && !e3.live ? p3.set({ top: k(`ui.hoangLang.enterIn`, { time: Hd(t3.startsAt - Cn.sec) }), sub: k(`ui.hoangLang.slots`, { slots: Fd() }), disabled: true, offLive: true, reason: e3.why || k(`ui.hoangLang.slots`, { slots: Fd() }) }) : p3.set({ top: k(`ui.hoangLang.enter`, { n: e3.floor }), disabled: !e3.canGo, reason: e3.why, busy: u2.on });
    }, W(p3, () => ce2(), r2);
  }, r2);
}
var Zd = `#ff5a76`, Qd = `#a8621a`;
function $d(e2, t2) {
  let n2 = null, r2 = () => !!rr.partner?.partner, i2 = () => rr.partner?.wedding ?? 0, a2 = () => rr.wedding && rr.wedding.ends > Cn.now ? rr.wedding : null, o2 = () => n2 ?? Math.min(3, i2() + 1), s2 = () => {
    let e3 = nt[o2()];
    return e3.item ? { item: e3.item, have: nn(e3.item), need: 1 } : { cur: `linhThach`, have: M.linhThach ?? 0, need: e3.fee };
  }, c2 = () => {
    let e3 = nt[o2()];
    return Ua({ bonded: r2(), live: a2(), now: Cn.now, held: i2(), tier: o2(), item: e3.item, fee: e3.fee, have: e3.item ? nn(e3.item) : 0, lt: M.linhThach ?? 0 });
  }, l2 = new br();
  return e2.onDispose(() => l2.done()), { bonded: r2, held: i2, liveW: a2, tier: o2, fee: s2, why: c2, holding: l2, hold: () => {
    let e3 = o2();
    l2.run(() => F(`weddingHold`, { npc: t2, tier: e3 }), { until: () => !!a2() });
  }, get pick() {
    return n2;
  }, set pick(e3) {
    n2 = e3;
  } };
}
function ef(e2, t2) {
  e2.onOpen(() => F(`partnerInfo`, {}));
  let n2 = $d(e2, t2);
  j.short ? tf(e2, t2, n2) : sf(e2, t2, n2);
}
function tf(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = e2.body.content, o2 = j.short, s2 = j.narrow, { bonded: c2, held: l2, liveW: u2, tier: d2, fee: f2, why: p2 } = n2, m2 = o2 ? 112 : s2 ? 150 : 210, h2 = Or(t2, M.sect ?? `thaiHu`), _2 = new Qa(r2, {}, Wt(h2) ? `${h2}.big` : h2, m2), v2 = rc(a2, { url: Kt(`art/win-wedding`) ? Gt(`art/win-wedding`) : ``, focus: [0.5, 0.55], name: ``, sub: ``, fig: _2, nameAt: `bottom` });
  v2.box.lay.pad = [0, 0, 0, Math.round(m2 * (s2 ? 0.9 : 0.3))], !s2 && !o2 && (v2.name.style(Xr(r2.fs(`x2`), `#ffffff`, 6)), v2.sub?.style(Xr(r2.fs(`sm`), `#ffffff`, 4))), v2.box.add(new Ii(r2, { abs: { r: 0, y: 0 } }, k(`ui.companion.wedding`), [[`knot`, k(`ui.wedding.intro`, { min: tt / 6e4, pct: Math.round(rt * 100), hy: it / 6e4, level: P.level(9) })]]));
  let y2 = a2.add(new z(r2, { dir: `col`, align: `stretch`, gap: o2 ? 6 : 10 })), b2 = () => {
    y2.clear(), x2(), E2();
  };
  Ei(y2, () => {
    let e3 = u2();
    return JSON.stringify([c2(), l2(), !!e3, e3?.blessed, e3 ? xr(e3.ends - Cn.now) : ``]);
  }, () => x2(), i2);
  function x2() {
    let e3 = u2(), t3 = d2(), i3 = nt[t3];
    v2.name.text = k(`ui.wedding.tier.${t3}`), v2.sub && (v2.sub.text = k(`ui.wedding.tierDesc.${t3}`)), v2.facts.clear();
    let a3 = v2.facts.add(s2 && !o2 ? new z(r2, { dir: `col`, align: `end`, gap: 4 }) : new va(r2, {}, o2 ? 14 : 18, 4, `end`));
    if (nf(a3, `red-envelope`, A(i3.pool), k(`ui.wedding.poolCap`)), nf(a3, `three-friends`, String(i3.guests), k(`ui.wedding.guestsCap`)), i3.rose && $s(v2.facts, new K(r2, g.hoaHong?.icon ?? `rose`, 20), k(`ui.wedding.rose`, { item: P.item(`hoaHong`) })), e3) {
      let t4 = y2.add(new va(r2, {}, 6, 4));
      t4.add(new K(r2, `knot`, 24)), t4.add(new R(r2, {}, { px: r2.fs(`sm`), weight: 700, color: V.title }, `${e3.a} ♥ ${e3.b}`)), t4.add(new di(r2, {}, { text: k(`ui.wedding.tier.${e3.tier}`), tone: `danger` })), t4.add(new R(r2, {}, { px: r2.fs(`xs`), weight: 500, color: V.sub }, `${k(`ui.wedding.left`, { time: xr(e3.ends - Cn.now) })} · ${k(`ui.wedding.blessedN`, { n: e3.blessed, g: e3.guests })}`));
    }
    let f3 = y2.add(new z(r2, { dir: `row`, align: `start`, justify: `center`, gap: o2 ? 18 : s2 ? 20 : 44, pad: [o2 ? 0 : 4, 0, 0, 0] }));
    for (let e4 of Ba) f3.add(new rf(r2, e4, t3 === e4, l2() >= e4, o2 ? 62 : s2 ? 76 : 120)).onTap(() => {
      n2.pick !== e4 && (n2.pick = e4, b2());
    });
    let p3 = !s2 && !o2, m3 = (e4, t4) => {
      let n3 = y2.add(new va(r2, {}, p3 ? 10 : 6, 4, p3 ? `center` : void 0));
      return n3.add(new Ur(r2, p3 ? 26 : Jr(16), e4 ? `check-mark` : `cross-mark`, e4 ? I.success : I.danger)), n3.add(new R(r2, {}, { px: r2.fs(`sm`), weight: 700, color: e4 ? V.up : V.down }, t4)), n3;
    }, h3 = m3(c2(), k(`ui.wedding.needPartner`));
    c2() || h3.add(new U(r2, {}, { size: j.row, variant: `line`, icon: `linked-rings`, text: k(`ui.wedding.goBond`) }, () => {
      rr.view = `partner`, mn(`companion`, true);
    })), l2() >= t3 && m3(false, k(`ui.wedding.held`)), e3 && m3(false, `${k(`ui.wedding.live`, { a: e3.a, b: e3.b })} · ${k(`ui.wedding.left`, { time: xr(e3.ends - Cn.now) })}`);
  }
  let S2 = n2.holding, C2 = e2.foot.add(new z(r2, { dir: `row`, align: `center`, grow: 1, shrink: 1 })), w2 = e2.foot.add(new U(r2, {}, { size: `lg`, variant: `gold`, icon: `red-envelope`, text: `` }, n2.hold)), T2 = ``, E2 = () => {
    let e3 = p2(), t3 = f2(), n3 = JSON.stringify(`cur` in t3 ? { ...t3, have: t3.have >= t3.need } : t3);
    w2.set({ text: `${k(`ui.wedding.hold`)} · ${k(`ui.wedding.tier.${d2()}`)}`, disabled: !!e3, reason: e3, busy: S2.on }), n3 !== T2 && (T2 = n3, C2.clear(), C2.add(new wi(r2, { maxW: 260, shrink: 1 }, { ...t3, compact: true })));
  };
  W(w2, E2, i2);
}
function nf(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = j.short;
  if (!a2 && !j.narrow) {
    Li(e2, { icon: t2, glyph: true, value: n2, cap: r2, size: `lg`, align: `end` });
    return;
  }
  let o2 = e2.add(new z(i2, { dir: `col`, align: `end` })), s2 = o2.add(new z(i2, { dir: `row`, align: `center`, gap: 6 }));
  s2.add(new K(i2, t2, a2 ? 22 : 30)), s2.add(new R(i2, {}, Xr(i2.fs(a2 ? `xl` : `x2`), `#ffffff`, 4), n2)), o2.add(new G(i2, { maxW: a2 ? 110 : 140 }, { ...Xr(i2.fs(`xs`), I.gold200, 3), align: `right` }, r2, 1.2));
}
var rf = class extends z {
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { dir: `col`, align: `center`, gap: 4 });
    let a2 = this.add(new z(e2, { w: i2, h: i2, dir: `row`, align: `center`, justify: `center` }));
    n2 && a2.add(new L(e2, { abs: { x: -5, y: -5 }, w: i2 + 10, h: i2 + 10 }, `wd-seal-on`, { r: B.pill, border: [4, I.gold300], inset: [[1.5, `rgba(255,255,255,0.8)`]], drop: [[0, 12, `rgba(242,177,52,0.55)`]] })), a2.add(new qi(e2, { abs: { x: 0, y: 0 }, w: i2, h: i2 }, { url: Ai(Va[t2]), r: i2 / 2, focus: [0.5, 0.5] })), a2.add(new K(e2, za[t2], Math.round(i2 * 0.66))), r2 && a2.add(new Ui(e2, { abs: { r: -10, b: -2 } }, k(`ui.wedding.held`), `xs`)), this.add(new R(e2, {}, { px: e2.fs(`md`), weight: 800, color: n2 ? I.gold800 : I.navy800, align: `center` }, k(`ui.wedding.tier.${t2}`)));
  }
}, af = `art/win-wedding-stage`, of = () => Gt(Kt(af) ? af : `art/win-wedding`);
function sf(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = e2.body.content, o2 = vc(e2), { P: s2, L: c2, F: l2 } = o2, { bonded: u2, held: d2, liveW: f2, tier: p2, fee: m2, why: h2 } = n2, _2 = () => Ws(e2.scene, k(`ui.companion.wedding`), [], [k(`ui.wedding.intro`, { min: tt / 6e4, pct: Math.round(rt * 100), hy: it / 6e4, level: P.level(9) })]), v2 = new br();
  e2.onDispose(() => v2.done());
  let y2 = gc(a2, o2, { url: of(), h: s2 ? 548 : 428, focus: [0.5, s2 ? 0.5 : 0.42] }), b2 = Or(t2, M.sect ?? `thaiHu`), x2 = c2(s2 ? 385 : 470);
  y2.put(new Qa(r2, {}, Wt(b2) ? `${b2}.big` : b2, x2, s2 ? 1 : 0.6), (e3, t3, n3) => [c2(s2 ? 10 : 0), t3 - n3.mh]), y2.seal();
  let S2 = y2.put(new z(r2, { dir: `col`, align: `start` }), () => [c2(s2 ? 255 : 153), c2(s2 ? 53 : 36) - fc(o2, 52)]), C2 = y2.put(new z(r2, { dir: `col`, align: `center`, gap: c2(s2 ? 6 : 4) }), (e3, t3, n3) => [e3 - c2(s2 ? 130 : 166) - n3.mw / 2, c2(s2 ? 183 : 95) - fc(o2, s2 ? 52 : 50)]);
  y2.put(_c(r2, c2(s2 ? 78 : 55), _2), (e3, t3, n3) => [e3 - c2(s2 ? 50 : 24) - (n3.lay.w ?? 0), c2(s2 ? 38 : 18)]);
  let w2 = () => {
    S2.clear(), C2.clear();
    let e3 = f2(), t3 = p2(), n3 = nt[t3], a3 = (e4, t4, n4, i3 = `#ffffff`) => {
      e4.add(new R(r2, {}, X(l2(s2 ? 52 : 50), i3, 900), t4)), e4.add(new H(r2, {}, { ...X(l2(s2 ? 31 : 30)), align: `center` }, 1.1, 0, n4)).setWrap(c2(300));
    };
    if (e3) {
      S2.add(new R(r2, {}, X(l2(s2 ? 44 : 50)), k(`ui.wedding.liveHead`))), S2.add(new H(r2, {}, X(l2(s2 ? 33 : 28)), 1.2, 0, `${e3.a} ♥ ${e3.b}`)).setWrap(c2(s2 ? 440 : 520));
      let t4 = S2.add(new R(r2, {}, X(l2(s2 ? 33 : 28), I.gold200), k(`ui.wedding.left`, { time: xr(e3.ends - Cn.now) })));
      W(t4, () => {
        t4.text = k(`ui.wedding.left`, { time: xr(Math.max(0, e3.ends - Cn.now)) });
      }, i2), a3(C2, `${e3.blessed}/${e3.guests}`, k(`ui.wedding.blessedCap`));
    } else S2.add(new R(r2, {}, X(l2(52)), k(`ui.wedding.tier.${t3}`))), S2.add(new H(r2, {}, X(l2(s2 ? 33 : 28)), 1.18, 0, k(`ui.wedding.tierDesc.${t3}`))).setWrap(c2(s2 ? 480 : 365)), a3(C2, A(n3.pool), k(`ui.wedding.poolCap`)), C2.add(new z(r2, { h: c2(s2 ? 8 : 6) })), a3(C2, String(n3.guests), k(`ui.wedding.guestsCap`));
    r2.dirty();
  };
  Ei(S2, () => {
    let e3 = f2();
    return JSON.stringify([Jt.locale, p2(), !!e3, e3?.blessed]);
  }, () => {
    C2.clear(), w2();
  }, i2);
  let T2 = a2.add(new z(r2, s2 ? { dir: `col`, align: `stretch`, pad: [c2(20), c2(25), c2(25), c2(25)] } : { dir: `row`, align: `start`, pad: [c2(10), c2(40), c2(22), c2(62)] })), E2 = () => {
    T2.clear();
    let t3 = f2(), a3 = p2(), o3 = !!t3 && (t3.a === M.name || t3.b === M.name), _3 = T2.add(new z(r2, { dir: `row`, align: `center`, justify: s2 ? `center` : `start`, gap: c2(s2 ? 35 : 11), ...s2 ? {} : { w: c2(600) } }));
    for (let e3 of Ba) {
      let t4 = c2(s2 ? 250 : 192), i3 = a3 === e3, [o4, u3] = i3 ? [`#fdf0b4`, `#fbdf7f`] : e3 === 3 ? [`#fdeaf0`, `#fbdbe5`] : [`#f1eefa`, `#e6e1f4`], f3 = _3.add(new z(r2, { w: t4, h: t4, dir: `col`, align: `center`, justify: `center` }));
      f3.add(new L(r2, { abs: { x: 0, y: 0 }, w: t4, h: t4 }, `gon-wd-seal-${e3}-${+!!i3}-${Math.round(t4)}`, { r: B.pill, fill: [[0, o4], [1, u3]], drop: i3 ? [[3, 10, zr(0.16)]] : [[2, 6, zr(0.08)]] })), f3.add(new K(r2, za[e3], t4 * 0.56)), is(f3.add(new H(r2, {}, { px: l2(s2 ? 38 : 32), weight: 900, color: I.navy950, align: `center` }, 1.1, 0, k(`ui.wedding.tier.${e3}`))), l2(s2 ? 38 : 32), t4 * 0.92), d2() >= e3 && f3.add(new Ui(r2, { abs: { r: -c2(4), b: c2(4) } }, k(`ui.wedding.held`), `xs`)), f3.onTap(() => {
        n2.pick !== e3 && (n2.pick = e3, w2(), E2());
      });
    }
    let y3 = s2 ? T2 : T2.add(new z(r2, { dir: `col`, align: `center`, grow: 1, gap: c2(10), pad: [c2(4), 0, 0, c2(20)] })), b3 = u2(), x3 = s2 ? y3.add(new L(r2, { dir: `row`, align: `center`, gap: c2(30), h: c2(90), pad: [0, c2(30), 0, c2(60)] }, `gon-wd-req`, { r: B.lg, fill: [[0, `#f1f3f9`], [1, `#e9edf6`]] })) : y3.add(new z(r2, { dir: `row`, align: `center`, gap: c2(14) }));
    s2 && (x3.lay.pad = [0, c2(30), 0, c2(60)], x3.parent.lay.gap = 0), x3.add(new Ur(r2, c2(s2 ? 46 : 38), b3 ? `check-mark` : `cross-mark`, b3 ? I.success : I.danger)), is(x3.add(new H(r2, { shrink: 1 }, { px: l2(s2 ? 36 : 28), weight: 700, color: V.title }, 1.25, 0, k(b3 ? `ui.wedding.partnerOk` : `ui.wedding.needPartner`))), l2(s2 ? 36 : 28), s2 ? e2.inner() - c2(200) : c2(420), 0.8), s2 && y3.add(new z(r2, { h: c2(40) }));
    let S3 = s2 ? e2.inner() - c2(50) : c2(480), C3 = c2(s2 ? 175 : 115), D2 = y3.add(new dc(r2, S3, C3, { top: l2(s2 ? 50 : 40), sub: l2(s2 ? 48 : 42), icon: c2(s2 ? 90 : 70) }, () => {
      if (!u2()) {
        rr.view = `partner`, mn(`companion`, true);
        return;
      }
      if (t3 && !o3) {
        v2.run(() => F(`weddingBless`, {}), { until: () => (f2()?.blessed ?? 0) > t3.blessed });
        return;
      }
      n2.hold();
    })), ee2 = y3.add(new z(r2, { dir: `row`, align: `center`, justify: `center`, gap: c2(14), pad: [c2(s2 ? 20 : 6), 0, 0, 0] })), O2 = ee2.add(new R(r2, {}, { px: l2(s2 ? 38 : 30), weight: 800, color: `#6b7891` }, ``)), te2 = m2(), ne2 = `cur` in te2 ? Aa.linhThach : g[te2.item]?.icon ?? `gems`;
    ee2.add(new K(r2, ne2, c2(s2 ? 56 : 42))), W(D2, () => {
      let e3 = h2(), t4 = m2(), r3 = t4.have < t4.need, i3 = f2();
      !u2() && !(i3 && i3.a !== M.name && i3.b !== M.name) ? D2.set({ top: k(`ui.wedding.goBond`), icon: `linked-rings` }) : i3 ? D2.set(i3.a === M.name || i3.b === M.name ? { top: k(`ui.wedding.blessedN`, { n: i3.blessed, g: i3.guests }), disabled: true, offLive: true, reason: k(`ui.wedding.live`, { a: i3.a, b: i3.b }) } : { top: k(`ui.wedding.bless`), icon: `hearts`, busy: v2.on }) : D2.set({ top: `${k(`ui.wedding.hold`)} · ${k(`ui.wedding.tier.${p2()}`)}`, sub: A(t4.need), subIcon: ne2, subColor: r3 ? I.danger : void 0, disabled: !!e3, offLive: r3, reason: e3, busy: n2.holding.on }), O2.text = k(`ui.wedding.have`, { n: A(t4.have) }), O2.style({ color: r3 ? V.down : `#6b7891` }), ee2.shown = !i3;
    }, i2), r2.dirty();
  };
  Ei(T2, () => {
    let e3 = f2();
    return JSON.stringify([Jt.locale, p2(), u2(), d2(), !!e3, e3?.blessed]);
  }, E2, i2);
}
var cf = class extends z {
  ring;
  lock;
  nameL;
  glow;
  fb = null;
  sel = false;
  f = 0;
  lift = 0;
  tw = null;
  img = null;
  d;
  sealed;
  mark;
  ink;
  plain;
  goldSel;
  constructor(e2, t2, n2, r2) {
    let i2 = j.narrow;
    super(e2, { dir: `col`, align: `center`, gap: i2 ? 3 : 5, pad: i2 ? [2, 0] : [4, 2], w: n2.w, ...t2 }), this.d = n2.d, this.sealed = !!n2.sealed, this.plain = !!n2.plain, this.ink = !!n2.ink, this.goldSel = !!n2.gold, this.glow = n2.plain ? this.add(new bo(e2, { cy: 0.32 })) : null;
    let a2 = Kt(`sect/crest-${n2.id}`), o2 = a2 || Kt(`sect/${n2.id}`), s2 = i2 ? 2 : 3, l2 = c[n2.id].colors.accent;
    if (this.ring = this.add(new ei(e2, { w: n2.d, h: n2.d }, (e3, t3, r3) => {
      let i3 = 1 + 0.12 * this.f, c2 = r3 / 2, u3 = r3 / 2 - this.lift * t3, d3 = r3 / 2 * i3, f3 = this.sel, p3 = (t4, n3 = u3) => {
        e3.beginPath(), e3.arc(c2, n3, t4, 0, Math.PI * 2);
      };
      if (n2.plain) {
        if (_o(e3, this.img, c2, u3, r3), this.sealed) {
          let t4 = e3.getImageData(0, 0, e3.canvas.width, e3.canvas.height);
          Gr(t4.data, f3 ? `saturate(0.65)` : `saturate(0.3) brightness(1.05)`), e3.putImageData(t4, 0, 0);
        }
        return;
      }
      let m3 = n2.gold ? `#ffb347` : l2;
      f3 && (e3.save(), e3.shadowColor = m3, e3.shadowBlur = 18 * t3, e3.fillStyle = m3, p3(d3), e3.fill(), e3.restore()), e3.fillStyle = zr(0.3), p3(d3 + (f3 ? 2 : 1) * t3, u3 + 3 * t3), e3.fill(), e3.fillStyle = f3 && n2.gold ? I.gold400 : I.navy800, p3(d3 + (f3 ? n2.gold ? 3 : 2 : 1) * t3), e3.fill(), e3.fillStyle = `#ffffff`, p3(d3), e3.fill();
      let h3 = d3 - s2 * t3 * i3;
      e3.save(), p3(h3), e3.clip(), a2 ? (e3.fillStyle = `#ffffff`, e3.fillRect(c2 - h3, u3 - h3, h3 * 2, h3 * 2)) : o2 || (e3.fillStyle = `#ffffff`, e3.fillRect(c2 - h3, u3 - h3, h3 * 2, h3 * 2));
      let g3 = this.img;
      if (g3) {
        let t4 = a2 ? Math.min(h3 * 2 / g3.width, h3 * 2 / g3.height) : Math.max(h3 * 2 / g3.width, h3 * 2 / g3.height) * 1.4;
        e3.drawImage(g3, c2 - g3.width * t4 / 2, u3 - g3.height * t4 / 2, g3.width * t4, g3.height * t4);
      }
      e3.restore();
      let _3 = this.sealed ? f3 ? `saturate(0.65)` : `saturate(0.3) brightness(1.05)` : !a2 && !f3 ? `saturate(0.8)` : ``;
      if (_3) {
        let t4 = e3.getImageData(0, 0, e3.canvas.width, e3.canvas.height);
        Gr(t4.data, _3), e3.putImageData(t4, 0, 0);
      }
    }, 24)), !o2) {
      let t3 = this.ring.add(new Ur(e2, 28, Da[c[n2.id].element], c[n2.id].colors.trim));
      t3.lay.abs = { x: (n2.d - 28) / 2, y: (n2.d - 28) / 2 };
    }
    let u2 = Gt(a2 ? `sect/crest-${n2.id}` : `sect/${n2.id}`);
    this.img = o2 ? Yr(u2) : null, o2 && !this.img && dn(u2).then((e3) => {
      this.c.active && (this.img = e3, this.ring.update(this.sig()));
    });
    let d2 = i2 ? 18 : 22;
    this.lock = n2.sealed ? this.add(new L(e2, { abs: { x: 0, y: 0 }, w: d2, h: d2, dir: `row`, align: `center`, justify: `center` }, `medal-lock`, { r: 999, fill: `#ffffff`, drop: [[2, 0, zr(0.25)]] })) : null, this.lock?.add(new Ur(e2, 14, `padlock`, I.ink700)), this.mark = this.add(new xi(e2, { abs: { x: 0, y: 0 } }, c[n2.id].faction, Math.round(Math.max(14, n2.d * 0.38))));
    let f2 = n2.plain && !n2.ink ? { ...vo(e2.fs(`xs`), 800), align: `center` } : n2.plain ? { px: e2.fs(`xs`), weight: 800, color: this.nameColor(false), align: `center` } : { px: e2.fs(i2 ? `xs` : `sm`), weight: 700, color: this.nameColor(false), ...n2.ink ? {} : { halo: I.navy900 }, align: `center` }, p2 = P.sect(n2.id), m2 = n2.w - (i2 ? 0 : 4), h2 = m2 * e2.k - 6, g2 = (e3) => Oi(p2, h2, (t3) => Zr(`${f2.weight ?? 700} ${e3}px ${jr}`, t3)).length, _2 = f2.px;
    for (let e3 = 0.95; n2.name && e3 > 0.74 && g2(f2.px) > 2; e3 -= 0.05) f2.px = _2 * e3;
    this.nameL = n2.name ? this.add(new go(e2, {}, f2, p2, 1.15)) : null, this.nameL?.wrapTo(m2), this.onTap(r2), this.glow && (this.fb = yo(this, this.glow, () => this.sel)), this.c.once(kc.GameObjects.Events.DESTROY, () => this.tw?.remove());
  }
  nameColor(e2) {
    return this.plain && !this.ink ? e2 ? xo : `#ffffff` : this.ink ? e2 ? this.goldSel ? `#e07b12` : I.gold700 : I.ink900 : e2 ? I.gold200 : `#ffffff`;
  }
  sig() {
    return `${!!this.img}|${this.sel}|${this.f.toFixed(3)}|${this.lift}`;
  }
  get selected() {
    return this.sel;
  }
  set selected(e2) {
    if (e2 === this.sel) return;
    if (this.sel = e2, this.lift = 0, this.nameL?.style({ color: this.nameColor(e2) }), this.fb?.(), this.tw?.remove(), this.tw = null, yr()) {
      this.f = +!!e2, this.ring.update(this.sig());
      return;
    }
    let t2 = { f: this.f };
    this.tw = this.scene.tweens.add({ targets: t2, f: +!!e2, duration: 200, ease: `Cubic.easeOut`, onUpdate: () => {
      this.f = t2.f, this.ring.update(this.sig());
    } }), this.ring.update(this.sig());
  }
  pick(e2) {
    return this.sel = e2, this.f = +!!e2, this.nameL?.style({ color: this.nameColor(e2) }), this.fb?.(), this.ring.update(this.sig()), this;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.glow?.arrange(0, 0, n2, r2);
    let i2 = this.mark.lay.w, a2 = this.d / 2, o2 = n2 / 2 + a2 * 0.72, s2 = this.ring.y + a2 + a2 * 0.72;
    if (this.mark.arrange(o2 - i2 / 2, s2 - i2 / 2, i2, i2), this.lock) {
      let e3 = j.narrow, t3 = this.lock.lay.w, r3 = n2 / 2 + this.d / 2 + (e3 ? 6 : 4) - t3;
      this.lock.arrange(r3, 0, t3, t3);
    }
  }
};
function lf(e2) {
  if (hc()) return uf(e2);
  let t2 = e2.root, n2 = (t3) => e2.crash(t3), r2 = e2.body.content, a2 = j.narrow, o2 = j.short, s2 = j.dev === `phone` && !o2, l2 = (e3) => ec(t2, e3), u2 = (e3) => tc(t2, e3 * 0.87), d2 = (e3) => O(e3, Date.now()), f2 = () => M.sect, p2 = f2(), m2 = () => {
  }, h2 = new br();
  e2.onDispose(() => h2.done());
  let g2 = r2.add(new z(t2, { dir: `row`, align: `center`, gap: 8 })), _2 = s2 ? l2(22) : a2 ? 20 : 26;
  g2.add(new ei(t2, { w: _2, h: _2, shrink: 0 }, (e3, t3, n3) => {
    let r3 = e3.createLinearGradient(0, 0, 0, n3);
    r3.addColorStop(0, I.gold200), r3.addColorStop(1, I.gold400), e3.fillStyle = r3, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2 - t3, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = I.gold800, e3.lineWidth = 1.5 * t3, e3.stroke(), e3.fillStyle = I.navy950, e3.beginPath(), e3.roundRect(n3 / 2 - n3 * 0.065, n3 * 0.2, n3 * 0.13, n3 * 0.4, n3 * 0.06), e3.fill(), e3.beginPath(), e3.arc(n3 / 2, n3 * 0.75, n3 * 0.075, 0, Math.PI * 2), e3.fill();
  })), g2.add(new G(t2, { grow: 1, shrink: 1 }, { px: s2 ? u2(14) : t2.fs(`sm`), weight: s2 ? 700 : 600, color: V.title }, k(`ui.sectTrial.rule`), 1.45)), g2.add(new Ii(t2, {}, k(`ui.npc.title.sectTrial`, { name: P.npc(`chuyenMonSu`) }), [[`cycle`, k(`ui.sectTrial.help.swap`)], [`crossed-swords`, k(`ui.sectTrial.help.dummy`)], [`padlock`, k(`ui.sectTrial.help.lock`)]], s2 ? l2(26) : a2 ? 26 : 28));
  let v2 = r2.add(new z(t2, { dir: `col`, align: `stretch` })), y2 = [`chinh`, `ta`].map((e3) => i.filter((t3) => C(t3) && c[t3].faction === e3)), b2 = a2 && o2 ? [y2.flat()] : y2, x2 = Math.max(...b2.map((e3) => e3.length)), S2 = !a2 && j.dev !== `tablet`, w2 = s2 ? l2(4) : a2 ? 3 : 2, E2 = s2 ? l2(32) : a2 ? 42 : S2 ? 80 : 60, D2 = s2 ? l2(32) : a2 ? 38 : 52, ee2 = Math.min(E2, Math.floor((e2.inner() + w2) / x2) - w2), te2 = Math.min(D2, Math.round(D2 * ee2 / E2)), ne2 = /* @__PURE__ */ new Map();
  for (let e3 of b2) {
    let n3 = r2.add(new Ki(t2, {}, { gap: w2, rowGap: s2 ? l2(8) : 2, justify: `center`, align: `start`, width: () => x2 * (ee2 + w2) - w2 }));
    for (let r3 of e3) ne2.set(r3, n3.add(new cf(t2, {}, { id: r3, w: ee2, d: te2, name: S2, sealed: d2(r3), ink: true, gold: true }, () => {
      p2 = r3, ae2();
    })));
  }
  let re2 = r2.add(new Ki(t2, {}, { gap: s2 ? l2(4) : 6, rowGap: 4, width: () => e2.inner() }));
  Ei(re2, () => `${M.skillFree ?? 0}|${M.attrFree ?? 0}`, () => {
    let e3 = M.skillFree ?? 0, n3 = M.attrFree ?? 0;
    re2.add(new R(t2, {}, { px: s2 ? u2(12) : t2.fs(`xs`), weight: s2 ? 700 : 600, color: s2 ? V.title : V.body }, k(`ui.sectTrial.next`)));
    let r3 = (e4, n4, r4) => re2.add(new U(t2, {}, { size: j.row, variant: `line`, icon: e4, text: n4, ...s2 && { px: u2(11.6), iconSize: l2(13), dims: { h: l2(30), pad: [0, l2(5)], gap: l2(3) } } }, r4));
    e3 > 0 && r3(`scroll-unfurled`, k(`ui.sectTrial.nextSkills`, { n: e3 }), () => mn(`skills`, true)), n3 > 0 && r3(`sparkles`, k(`ui.sectTrial.nextAttrs`, { n: n3 }), () => {
      N.charTab = `attrs`, mn(`character`, true);
    }), r3(`yin-yang`, k(`ui.sectTrial.nextTp`), hn);
  }, n2);
  let ie2 = r2.add(new z(t2, { dir: `col`, align: `stretch`, gap: 6 }));
  function ae2() {
    for (let [e3, t3] of ne2) t3.selected = e3 === p2;
    let n3 = c[p2];
    v2.clear();
    let r3 = p2 === f2() ? k(`ui.sectTrial.current`) : d2(p2) ? k(`ui.sectTrial.opens`, { date: Yt(T(p2)) }) : ``, i2 = `${xc(n3.faction)} · ${P.element(n3.element)}${r3 ? ` · ${r3}` : ``}`, h3 = !a2 && !o2, g3 = new Ra(t2, {}, { sect: p2, gender: M.appearance?.gender ?? `nam`, realm: 0, layer: 1 }, o2 ? 112 : s2 ? l2(176) : a2 ? 150 : 232), _3 = rc(v2, { url: Kt(`art/sect-${p2}`) ? Gt(`art/sect-${p2}`) : ``, focus: [0.5, 0.55], name: P.sect(p2), fig: g3, mau: true, h: 226, nameInset: 160, facts: `glass`, ...s2 && { phone: { h: l2(218), name: u2(22) } } });
    if (h3 && (_3.facts.lay.w = 300), a2 || (g3.lay.abs = { ...g3.lay.abs, b: (g3.lay.abs?.b ?? 0) - 24 }), o2) $s(_3.facts, `yin-yang`, i2);
    else {
      let e3 = _3.name.parent.add(new z(t2, { dir: `row`, align: `center`, gap: 6, pad: [4, 0, 0, 0] })), i3 = (n4, r4, i4, o3) => {
        let c2 = e3.add(new L(t2, { dir: `row`, align: `center`, gap: 4, pad: a2 ? [2, 8] : [3, 10] }, n4, { r: B.md, fill: r4, border: [1, `rgba(255,255,255,0.7)`] }));
        o3 && c2.add(new Ur(t2, a2 ? 14 : 18, o3)), c2.add(new G(t2, { shrink: 1 }, { px: s2 ? u2(12) : t2.fs(`xs`), weight: 800, color: `#ffffff`, halo: I.navy900, stroke: 3 }, i4, 1.2));
      };
      i3(`st-pill-sect`, [[0, `rgba(98,132,214,0.82)`], [1, `rgba(60,92,170,0.82)`]], `${xc(n3.faction)} · ${P.element(n3.element)}`), r3 && (p2 === f2() ? i3(`st-pill-on`, [[0, `rgba(76,203,138,0.9)`], [1, `rgba(38,139,85,0.9)`]], r3, `check-mark`) : i3(`st-pill-seal`, [[0, `rgba(242,177,52,0.92)`], [1, `rgba(196,133,18,0.92)`]], r3, `padlock`));
    }
    if (h3) for (let [e3, n4, r4, i3] of [[`ui.sectTraits.good`, I.jade400, I.gold300, P.sectStrengths(p2)], [`ui.sectTraits.bad`, I.rose500, I.rose200, P.sectWeaknesses(p2)]]) {
      let a3 = _3.facts.add(new z(t2, { dir: `row`, align: `center`, gap: 4 }));
      for (let e4 = 0; e4 < 3; e4++) a3.add(new L(t2, { w: 13, h: 13, shrink: 0 }, `st-dot${n4}`, { r: B.pill, radial: { cx: 0.38, cy: 0.35, stops: [[0, `#ffffff`], [0.35, n4], [1, n4]] }, border: [1.5, `#ffffff`] }));
      a3.add(new z(t2, { w: 4 })), a3.add(new G(t2, {}, { px: t2.fs(`md`), weight: 800, color: V.title }, k(e3), 1.15)), e3 === `ui.sectTraits.good` && (i3.length > 3 || P.sectWeaknesses(p2).length > 3) && a3.add(new fi(t2, {}, P.sect(p2), [...P.sectStrengths(p2).map((e4) => [`check-mark`, e4]), ...P.sectWeaknesses(p2).map((e4) => [`cross-mark`, e4])]));
      for (let e4 of i3.slice(0, 3)) {
        let n5 = _3.facts.add(new z(t2, { dir: `row`, align: `center`, gap: 6 }));
        n5.add(new L(t2, { w: 9, h: 9, shrink: 0 }, `dot${r4}`, { r: 999, border: [2, `#ffffff`], fill: r4 })), n5.add(new G(t2, { shrink: 1 }, { px: t2.fs(`xs`), weight: 600, color: V.title }, e4, 1.2));
      }
    }
    ie2.clear(), ie2.add(new Io(t2, {}, p2, { w: e2.inner(), list: a2 || o2, ...s2 && { fit: { text: u2(14.5), head: u2(15), mark: u2(14) } } })), m2();
  }
  let oe2 = e2.foot.add(new gi(t2, {}, { size: j.short ? j.ctl : `lg`, variant: `line`, icon: `exit-door`, text: k(`ui.sectTrial.leave`), confirm: ``, ...s2 && { px: u2(16.5), dims: { w: l2(215), h: l2(40) } } }, () => {
    F(`eventLeave`, {}), N.npc = null;
  }));
  e2.foot.add(new z(t2, { grow: 1 }));
  let se2 = e2.foot.add(new U(t2, {}, { size: j.short ? j.ctl : `lg`, variant: `gold`, icon: `castle`, text: `` }, () => {
    let e3 = p2;
    h2.run(() => F(`trialSect`, { sect: e3 }), { until: () => M.sect === e3 });
  })), ce2 = e2.foot.add(new R(t2, {}, { px: s2 ? u2(16.5) : t2.fs(j.short ? `sm` : `md`), weight: s2 ? 800 : 700, color: s2 ? V.title : V.sub }, k(`ui.sectTrial.pick`)));
  e2.foot.kids.splice(e2.foot.kids.indexOf(ce2), 1), e2.foot.kids.splice(e2.foot.kids.indexOf(se2), 0, ce2), m2 = () => {
    oe2.confirm = k(`ui.sectTrial.leaveConfirm`, { sect: P.sect(f2()) }), se2.shown = p2 !== f2(), ce2.shown = !se2.shown;
    let e3 = p2 !== f2() && !d2(p2);
    se2.set({ text: p2 === f2() ? k(`ui.sectTrial.pick`) : k(`ui.item.sectSwapGo`, { sect: P.sect(p2) }), disabled: !e3, busy: h2.on, reason: d2(p2) ? k(`ui.item.sectSealed`, { sect: P.sect(p2), date: Yt(T(p2)) }) : void 0 });
  }, Ei(ie2, () => M.sect ?? ``, ae2, n2), W(se2, m2, n2);
}
function uf(e2) {
  let t2 = e2.root, n2 = (t3) => e2.crash(t3), r2 = e2.body.content, o2 = vc(e2), { P: l2, L: u2, F: d2 } = o2, f2 = !l2 && j.dev === `tablet` && tn.max > tn.w, p2 = (e3) => O(e3, Date.now()), m2 = () => M.sect, h2 = m2(), g2 = new br();
  e2.onDispose(() => g2.done());
  let _2 = () => Ws(e2.scene, k(`ui.npc.title.sectTrial`, { name: P.npc(`chuyenMonSu`) }), [[`cycle`, k(`ui.sectTrial.help.swap`)], [`crossed-swords`, k(`ui.sectTrial.help.dummy`)], [`padlock`, k(`ui.sectTrial.help.lock`)]], [k(`ui.sectTrial.rule`)]), v2 = () => rs(e2.scene, { title: k(`ui.sectTrial.leave`), w: [460, 310], rad: [18, 12], tpx: [21, 15], gap: [14, 10], x: [[40, 25], [12, 5], [0, 0]], pad: [[22, 18], [16, 11], [16, 14], [22, 11]], band: [49, 33.6] }, (e3, t3, n3) => {
    let r3 = (e4, n4) => ts(t3, j.narrow ? n4 : e4), i2 = (e4, n4) => es(t3, j.narrow ? n4 : e4), a2 = e3.add(new z(t3, { dir: `row`, justify: `center`, align: `center` })), [o3, s2] = k(`ui.sectTrial.lockQ`, { sect: `\0` }).split(`\0`);
    o3 && a2.add(new R(t3, {}, { px: i2(23, 17), weight: 900, color: I.navy950 }, o3)), a2.add(new R(t3, {}, { px: i2(23, 17), weight: 900, color: `#ffd84a`, halo: I.navy900, stroke: 3 }, P.sect(m2()))), s2 && a2.add(new R(t3, {}, { px: i2(23, 17), weight: 900, color: I.navy950 }, s2)), e3.add(new H(t3, {}, { px: i2(16, 12.3), weight: 600, color: `#6b7891`, align: `center` }, 1.35, 0, k(`ui.sectTrial.lockNote`))).setWrap(n3 - r3(20, 10));
    let c2 = e3.add(new z(t3, { dir: `row`, justify: `center`, gap: r3(14, 10), pad: [r3(4, 4), 0, 0, 0] })), l3 = (n3 - r3(14, 10)) / 2, u3 = r3(54, 48);
    c2.add(new U(t3, { h: u3 }, { variant: `line`, text: k(`ui.sectTrial.stay`), px: i2(21, 15.5), dims: { w: l3, h: u3 } }, () => ni())), c2.add(new U(t3, { h: u3 }, { variant: `gold`, text: k(`ui.sectTrial.lock`), px: i2(21, 15.5), dims: { w: l3, h: u3 } }, () => {
      ni(), F(`eventLeave`, {}), N.npc = null;
    }));
  }), y2 = r2.add(new z(t2, { dir: `col`, align: `stretch` })), b2 = r2.add(new z(t2, l2 ? { dir: `col`, align: `stretch`, pad: [u2(20), u2(22), u2(25), u2(22)] } : { dir: `col`, align: `stretch`, pad: [u2(8), u2(16), u2(30), u2(18)] })), x2 = /* @__PURE__ */ new Map(), S2 = l2 ? e2.foot.add(new z(t2, { dir: `row`, align: `center`, grow: 1, shrink: 1 })) : null, w2 = l2 && Math.min(tn.h, tn.vv) <= 720, D2 = l2 ? w2 ? 430 : 690 : 335, ee2 = () => {
    y2.clear(), b2.clear(), x2.clear(), S2?.clear();
    let r3 = c[h2], O2 = h2 === m2() ? k(`ui.sectTrial.current`) : p2(h2) ? k(`ui.sectTrial.opens`, { date: Yt(T(h2)) }) : ``, te2 = gc(y2, o2, { url: Kt(`art/sect-${h2}`) ? Gt(`art/sect-${h2}`) : ``, h: D2, focus: [0.5, l2 ? 0.5 : 0.45] }), ne2 = u2(l2 ? w2 ? 400 : 520 : 310);
    te2.put(new Ra(t2, {}, { sect: h2, gender: M.appearance?.gender ?? `nam`, realm: 0, layer: 1 }, ne2), (e3, t3, n3) => [w2 ? e3 * 0.56 : u2(l2 ? 80 : 50), t3 - n3.mh + u2(l2 ? 10 : 6)]), te2.seal();
    let re2 = te2.put(new z(t2, { dir: `col`, align: `start`, gap: u2(4) }), () => [u2(l2 ? 28 : 260), u2(l2 ? 34 : 40) - fc(o2, 52)]);
    if (re2.add(new R(t2, {}, X(d2(52)), P.sect(h2))), re2.add(new R(t2, {}, X(d2(l2 ? 34 : 32)), `${xc(r3.faction)} · ${P.element(r3.element)}`)), O2) {
      let e3 = re2.add(new z(t2, { dir: `row`, align: `center`, gap: u2(8) }));
      e3.add(new Ur(t2, u2(l2 ? 40 : 36), h2 === m2() ? `check-mark` : `padlock`, h2 === m2() ? I.success : void 0)), e3.add(new R(t2, {}, X(d2(l2 ? 34 : 32), h2 === m2() ? `#c8f5a0` : I.gold200), O2));
    }
    te2.put(_c(t2, u2(l2 ? 74 : 52), _2), (e3, t3, n3) => [e3 - u2(l2 ? 18 : 11) - (n3.lay.w ?? 0), u2(l2 ? 25 : 8)]);
    let ie2 = b2.add(new z(t2, { dir: l2 ? `col` : `row`, align: `stretch`, gap: u2(l2 ? 26 : 20) })), ae2 = ie2.add(new z(t2, { dir: `col`, align: `start`, gap: u2(l2 ? 18 : 12), ...l2 ? {} : { w: u2(780) } })), oe2 = [`chinh`, `ta`].map((e3) => i.filter((t3) => C(t3) && c[t3].faction === e3)), se2 = Math.max(...oe2.map((e3) => e3.length)), ce2 = l2 ? (e2.inner() - u2(44)) / se2 : u2(95), le2 = u2(l2 ? 105 : 75);
    for (let n3 of oe2) {
      let r4 = ae2.add(new z(t2, { dir: `row`, align: `start`, ...l2 ? { w: e2.inner() - u2(44) } : {} }));
      for (let e3 of n3) {
        let n4 = e3 === h2, i2 = r4.add(new L(t2, { w: ce2, dir: `col`, align: `center`, gap: u2(4), pad: [u2(l2 ? 0 : 6), 0, u2(l2 ? 0 : 8), 0] }, n4 && !l2 ? `gon-sect-on` : ``, n4 && !l2 ? { r: B.lg, fill: [[0, `#fff3d0`], [1, `#fde6a8`]] } : null)), a2 = i2.add(new cf(t2, {}, { id: e3, w: le2, d: le2, name: false, sealed: p2(e3), ink: true, gold: true }, () => {
          h2 = e3, ee2();
        }));
        a2.selected = n4, l2 || i2.add(Object.assign(new G(t2, { w: ce2 - u2(f2 ? 10 : 2) }, { px: d2(22), weight: n4 ? 800 : 700, color: n4 ? `#b8781c` : V.title, align: `center` }, P.sect(e3), 1.12), { fit: 0.7 })), i2.onTap(() => {
          h2 !== e3 && (h2 = e3, ee2());
        }), x2.set(e3, i2);
      }
    }
    let ue2 = (n3) => {
      let r4 = M.skillFree ?? 0, i2 = M.attrFree ?? 0, a2 = l2 ? n3.add(new z(t2, { dir: `col`, align: `stretch`, gap: u2(8), w: e2.inner() - u2(44) })) : n3, o3 = new R(t2, {}, { px: d2(l2 ? 36 : 27), weight: 800, color: df }, k(`ui.sectTrial.next`));
      l2 && a2.add(o3);
      let s2 = l2 ? a2.add(new Ca(t2, {}, { width: () => e2.inner() - u2(44), gap: u2(10), rowGap: u2(10) })) : a2.add(new z(t2, { dir: `row`, align: `center`, gap: u2(14), pad: [u2(18), 0, 0, 0] }));
      l2 || s2.add(o3);
      let c2 = u2(l2 ? 66 : 50), f3 = d2(l2 ? 30 : 25);
      if (r4 > 0 && (s2.add(Us(t2, c2, { icon: `scroll-unfurled`, text: k(`ui.sectTrial.nextSkills`, { n: r4 }), px: f3, w: u2(l2 ? 0 : 203) }, () => mn(`skills`, true))).lay.w = l2 ? void 0 : u2(203)), i2 > 0 && (s2.add(Us(t2, c2, { icon: `sparkles`, text: k(`ui.sectTrial.nextAttrs`, { n: i2 }), px: f3, w: u2(l2 ? 0 : 242) }, () => {
        N.charTab = `attrs`, mn(`character`, true);
      })).lay.w = l2 ? void 0 : u2(242)), s2.add(Us(t2, c2, { icon: `yin-yang`, text: k(`ui.sectTrial.nextTp`), px: f3, w: u2(l2 ? 0 : 162) }, hn)).lay.w = l2 ? void 0 : u2(162), l2) for (let e3 of s2.kids) e3.lay.grow = 1;
    };
    l2 || ue2(ae2);
    let de2 = l2 ? ie2.add(new z(t2, { dir: `col`, align: `stretch`, gap: u2(8), pad: [0, 0, 0, u2(18)] })) : (ie2.add(new L(t2, { w: 1.5, shrink: 0 }, `gon-sect-vbar`, { r: 1, fill: `#e3e8f0` })), ie2.add(new z(t2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, gap: u2(4), pad: [0, 0, 0, u2(10)] }))), fe2 = e2.inner() - u2(864) - 1.5, pe2 = l2 ? e2.inner() - u2(102) : f2 ? Math.min(u2(310), fe2 - u2(26) - 2) : u2(310), me2 = [];
    for (let [e3, n3, r4, i2] of [[`ui.sectTraits.good`, `#3d9a3a`, `#3faa3a`, P.sectStrengths(h2)], [`ui.sectTraits.bad`, `#c8323f`, `#d84a56`, P.sectWeaknesses(h2)]]) {
      de2.add(new R(t2, { pad: [u2(e3 === `ui.sectTraits.bad` ? 14 : 0), 0, u2(2), 0] }, { px: d2(l2 ? 42 : 32), weight: 900, color: n3 }, k(e3)));
      for (let e4 of i2.slice(0, 3)) {
        let n4 = de2.add(new z(t2, { dir: `row`, align: l2 ? `start` : `center`, gap: u2(l2 ? 18 : 12) }));
        n4.add(new z(t2, { pad: [l2 ? u2(14) : 0, 0, 0, 0] })).add(new L(t2, { w: u2(l2 ? 18 : 14), h: u2(l2 ? 18 : 14), shrink: 0 }, `gon-sect-dot-${r4}`, { r: B.pill, fill: r4 }));
        let i3 = n4.add(new H(t2, { shrink: 1 }, { px: d2(l2 ? 36 : 25), weight: 600, color: V.title }, 1.25, 0, e4));
        is(i3, d2(l2 ? 36 : 25), pe2, 0.8), me2.push(i3);
      }
      i2.length > 3 && (de2.lay.gap = u2(4));
    }
    let he2 = Math.min(...me2.map((e3) => e3.fontPx));
    for (let e3 of me2) is(e3, he2, pe2, 1), f2 && e3.setWrap(pe2);
    if (!l2) {
      let n3 = f2 ? Math.min(u2(345), fe2 - 2) : u2(345), i2 = de2.add(new H(t2, { pad: [u2(12), 0, u2(6), 0] }, { px: d2(26), weight: 700, color: `#3b5c9e` }, 1.25, 0, k(`ui.sectTraits.cycle`, { a: P.element(r3.element), b: P.element(s(r3.element)), c: P.element(a(r3.element)) })));
      is(i2, d2(26), n3, 0.75), f2 && i2.setWrap(n3);
      let o3 = de2.add(new Ki(t2, { pad: [0, 0, 0, u2(18)] }, { gap: u2(16), rowGap: u2(10), align: `center` }));
      for (let n4 of Fo(h2)) {
        let r4 = E[n4.effect].color, i3 = o3.add(new L(t2, { dir: `row`, align: `center`, h: u2(46), pad: [0, u2(16)] }, `gon-mark-${r4}`, { r: B.md, fill: [[0, Rr(r4, 14, `#fffaf0`)], [1, Rr(r4, 24, `#fdeccf`)]], drop: [[1, 3, zr(0.1)]] }));
        i3.add(new R(t2, {}, { px: d2(26), weight: 800, color: Rr(r4, 50, I.gold900) }, `${P.mark(n4)} ${Oa(n4.chance)}`)), i3.onTap(() => ti(e2.scene, ai(i3), ``, P.markDesc(n4)));
      }
    }
    l2 && h2 === m2() && ue2(b2.add(new z(t2, { dir: `col`, pad: [u2(20), 0, 0, 0] })));
    let ge2 = (S2 ?? b2).add(new z(t2, { dir: `row`, align: `center`, justify: `end`, gap: u2(l2 ? 18 : 20), pad: [l2 ? 0 : u2(20), 0, 0, 0], ...l2 && { grow: 1 } })), _e2 = h2 !== m2(), ve2 = l2 ? e2.inner() - u2(44) : 0, ye2 = ge2.add(Us(t2, u2(l2 ? 110 : 75), { icon: `castle`, text: k(`ui.sectTrial.leave`), px: d2(l2 ? 38 : 34), w: l2 ? _e2 ? u2(400) : ve2 : u2(377) }, () => v2()));
    if (l2 && _e2 && (ye2.lay.grow = 0), _e2) {
      let e3 = ge2.add(new dc(t2, l2 ? ve2 - u2(418) : u2(480), u2(l2 ? 110 : 75), { top: d2(l2 ? 44 : 34), sub: d2(20) }, () => {
        let e4 = h2;
        g2.run(() => F(`trialSect`, { sect: e4 }), { until: () => M.sect === e4 });
      }));
      W(e3, () => e3.set({ top: k(`ui.item.sectSwapGo`, { sect: P.sect(h2) }), disabled: p2(h2), reason: p2(h2) ? k(`ui.item.sectSealed`, { sect: P.sect(h2), date: Yt(T(h2)) }) : void 0, busy: g2.on }), n2);
    }
    t2.dirty();
  };
  Ei(y2, () => `${M.sect ?? ``}|${M.skillFree ?? 0}|${M.attrFree ?? 0}|${Jt.locale}`, () => {
    h2 ||= m2(), ee2();
  }, n2);
}
var df = Rr(I.blue500, 72, I.navy900), ff = (e2, t2, n2 = `#ffffff`) => ({ ...Xr(e2, n2, t2), weight: 800, shadowY: 1 });
function pf(e2) {
  let t2 = p[y(e2) ?? ``];
  return { sub: t2 ? `${k(`ui.cos.tab.${t2.slot}`)} · ${k(`ui.avatar.tier.${t2.tier}`)}` : ``, name: t2 ? P.cos(t2.id) : P.item(e2), desc: t2 ? P.cosLook(t2.id) : P.itemDesc(e2), cos: t2 };
}
function mf(e2, t2, n2) {
  let r2 = e2.root, i2 = e2.body.content, a2 = i2.kids.find((e3) => e3 instanceof jo);
  a2 && (a2.shown = false), i2.lay.gap = 0, wo(i2, n2, { art: N.npc && jl(N.npc) || `art/win-treasure`, fail: (t3) => e2.crash(t3), ask: (e3) => {
    if (e3.held || e3.out) return;
    let { def: t3, glyph: i3, label: a3 } = So(n2), o2 = pf(e3.id), s2 = Math.max(1, e3.max ?? 1);
    As(r2.scene, { title: k(`ui.npc.swapTitle`, { name: o2.name }), icon: fa({ uid: `ex-${e3.id}`, id: e3.id, qty: 1 }).icon ?? ``, art: (t4) => To(r2, e3.id, t4, false), tag: o2.sub ? (e4) => new H(e4, {}, ff(es(e4, j.narrow ? 13 : 19), 2.6, I.gold200), 1.15, 0, o2.sub) : void 0, lines: [k(`ui.npc.price`, { n: A(e3.cost), cur: a3 }), o2.cos ? k(`ui.npc.cosOnce`) : e3.note || k(`ui.npc.have`, { n: A(nn(e3.id)) })], glyph: i3, each: e3.cost, have: () => So(n2).have, haveText: (e4) => k(`ui.bank.haveN`, { n: `${A(e4)} ${a3}` }), haveAt: `left`, max: e3.up || o2.cos ? 1 : s2, go: () => k(e3.up ? `ui.exchange.upgrade` : `ui.guild.exchange`), onGo: (t4) => {
      e3.go?.(t4), ni();
    }, lackText: (e4) => k(`ui.exchange.lack`, { n: `${A(e4)} ${a3}` }), findText: `${a3} · ${k(`ui.itemInfo.from`)}`, lack: ca(t3.token) });
  }, again: true, deco: (e3, n3) => {
    let i3 = e3.add(new hu(r2, { abs: { x: 0, y: 0 } }, Or(t2, M.sect ?? `thaiHu`), n3 * 0.94 / 0.72, 0.03, 0.75));
    return (e4, t3, r3) => {
      i3.lay.abs = { x: e4 * 0.03 - t3, y: n3 - i3.mh - r3 };
    };
  } });
}
var hf = { id: `npc`, title: () => N.npc ? El(N.npc) : ``, get icon() {
  return Dl(N.npc?.kind);
}, get width() {
  return N.npc ? N.npc.kind === `exchange` && !j.short ? 920 : N.npc.kind === `alchemy` && !j.narrow && !j.short ? 860 : Nl(N.npc) : 600;
}, get side() {
  return N.npc?.kind === `shop` ? `left` : void 0;
}, get phoneFrame() {
  return N.npc?.kind === `smith` || N.npc?.kind === `war` ? 634 : void 0;
}, get tall() {
  return j.dev === `tablet` && N.npc?.kind !== `vault` && gf(N.npc?.kind);
}, get maxHeight() {
  return j.dev === `tablet` && gf(N.npc?.kind) ? 760 : void 0;
}, open: () => !!N.npc, sig: () => `${N.npc?.id}|${N.npc?.kind}`, close: () => {
  N.npc = null;
}, make: _f }, gf = (e2) => e2 === `tower` || e2 === `war` || e2 === `hoangLang` || e2 === `vault` || e2 === `sectTrial` || e2 === `wedding`;
function _f(e2) {
  let t2 = N.npc;
  if (!t2) return;
  let n2 = e2.root, r2 = e2.body.content;
  Ao(e2);
  let i2 = jl(t2);
  if (be[t2.id] && i2 && !j.short && !gf(t2.kind)) {
    let a2 = Cl(t2.id), o2 = r2.add(new jo(n2, {}, { art: i2, bust: Or(t2.id, M.sect ?? `thaiHu`), say: wl(a2), width: () => e2.inner() }));
    e2.watch(() => o2.setGreeting(wl(Cl(t2.id))));
  }
  switch (t2.kind) {
    case `shop`:
      return vu(e2, t2.id);
    case `teleport`:
      return yu(e2, t2.id);
    case `smith`:
      return Yc(e2, r2, t2.id);
    case `alchemy`:
      return Ms(e2, r2, t2.id);
    case `bank`:
      return Zc(e2, r2);
    case `war`:
      return Du(e2, t2.id);
    case `vault`:
      return vd(e2, t2.id);
    case `tower`:
      return Dd(e2, t2.id);
    case `hoangLang`:
      return qd(e2, t2.id);
    case `wedding`:
      return ef(e2, t2.id);
    case `sectTrial`:
      return lf(e2);
    case `exchange`: {
      let i3 = ze(t2.id);
      if (!i3) return;
      if (i3.id === `giaVien`) {
        let t3 = e2.foot.add(new U(n2, {}, { size: j.ctl, variant: `line`, icon: `exit-door`, text: k(`ui.gv.leaveCave`) }, () => {
          F(`eventLeave`, {}), N.npc = null;
        }));
        e2.watch(() => t3.set({ text: k(`ui.gv.leaveCave`) })), e2.foot.add(new z(n2, { grow: 1 }));
      }
      return j.short ? Co(r2, i3.id, { foot: e2.foot, fail: (t3) => e2.crash(t3), room: () => (e2.foot.measure(), e2.bodyMax() - (e2.foot.shown ? 0 : e2.foot.mh)) }) : mf(e2, t2.id, i3.id);
    }
  }
}
export { hf as win };
