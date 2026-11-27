// Thiên Kiếp Lục — src/game/windows/HomesteadCaveWindow.js
import { U as e, V as t, rt as n, tt as r } from "../core/client.js";
import { An as i, Ar as a, Bi as o, Di as s, Er as c, Gi as l, Ia as u, Jn as d, Jr as f, Ki as p, Mn as m, Ni as h, Pn as g, Qs as _, Ri as v, Rr as y, Ui as b, Vi as x, Wn as S, Yi as C, Yn as w, Zn as T, _n as E, af as D, bf as O, dr as k, gr as A, hr as ee, if as te, ii as ne, kn as re, kr as ie, mr as ae, pi as oe, pr as se, tr as ce, uf as le, vi as ue, vr as de, zi as fe } from "../data/maps.js";
import { Si as pe } from "../data/tinhVuc.js";
import { S as me } from "../data/activityDrops.js";
import { n as he, o as ge } from "../data/artIndex.js";
import { S as _e, _ as j, a as M, d as N, g as ve, n as ye, r as be, v as P, y as xe } from "../core/i18nTranslator.js";
import { c as F, r as I, t as Se } from "../core/gameSessionStore.js";
import { l as Ce } from "../engine/tex.js";
import { d as we, f as Te, u as Ee } from "../core/windowManagerStore.js";
import { at as De, rt as Oe, st as ke } from "../hud/BossDamageRankingHud.js";
import { t as L } from "../data/vietnameseDisplayNames.js";
import { a as Ae, n as je } from "../data/shared.js";
import { a as Me } from "../core/indexClient.js";
import { Ao as Ne, Fo as Pe, Jo as Fe, Mo as Ie, Po as Le, So as Re, To as ze, bo as Be, fo as Ve, o as R, ot as He, qo as Ue, uo as We, wo as z, zo as Ge } from "../network/net.js";
import { h as Ke } from "../hud/PartyAndTargetFramesHud.js";
import { C as qe, _ as Je, v as Ye } from "../ui/copy.js";
import "../core/assets.js";
import { Q as B, a as Xe, dt as V, i as H, n as U, ot as Ze, r as W, rt as G, tt as K } from "../ui/canvasFlexLayoutNode.js";
import { r as q } from "../ui/parts.js";
import { I as Qe, N as $e, P as et } from "../ui/layout.js";
import { E as tt, F as nt, M as rt, S as it, _ as at, c as ot, k as st, m as ct, s as lt, x as ut, y as dt } from "../ui/pop.js";
import { a as ft } from "../ui/scroll.js";
import { t as pt } from "../ui/portrait.js";
import { O as mt, _ as ht, c as gt, f as _t, g as vt, i as yt, m as bt, o as xt, t as J, u as St } from "../ui/canvasButtonsAndInputs.js";
import { A as Ct, Bt as wt, F as Tt, H as Et, Ht as Dt, J as Ot, K as kt, O as At, Q as jt, U as Mt, V as Nt, X as Pt, Z as Ft, _t as It, at as Lt, d as Rt, it as zt, jt as Bt, k as Vt, kt as Ht, o as Ut, ot as Wt, p as Gt, t as Kt, vt as qt, yt as Jt, z as Yt, zt as Xt } from "../ui/window.js";
import { Dt as Zt, i as Qt, li as $t, ui as en } from "../data/itemsAndEquipmentCatalog.js";
import { t as tn } from "../core/art.js";
import { T as nn } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as rn, i as an, n as on } from "../ui/pct.js";
import { a as sn, t as cn } from "../data/money.js";
import { t as ln } from "../ui/bar.js";
import { E as Y, a as un } from "../data/cultivationFormulasCatalog.js";
import { c as dn } from "../engine/char.js";
import { a as fn, d as pn, f as mn, r as hn } from "../data/companion.js";
import { t as gn } from "../ui/card.js";
import { s as _n } from "../core/combat.js";
import { C as vn, S as yn } from "../ui/social.js";
import { $ as bn, A as xn, B as Sn, C as Cn, D as wn, E as Tn, F as En, G as Dn, H as On, I as kn, J as An, K as jn, L as Mn, M as Nn, N as Pn, O as Fn, P as In, Q as Ln, R as Rn, S as zn, T as Bn, U as Vn, V as Hn, W as Un, X as Wn, Y as Gn, Z as Kn, _ as qn, a as Jn, at as Yn, b as Xn, c as Zn, ct as Qn, d as $n, dt as er, et as tr, f as nr, ft as rr, g as ir, h as ar, ht as or, i as sr, it as cr, j as lr, k as ur, l as dr, lt as fr, m as pr, mt as mr, n as hr, nt as gr, o as _r, ot as vr, p as yr, pt as br, q as xr, r as Sr, rt as Cr, s as X, st as wr, t as Tr, tt as Er, u as Dr, ut as Or, v as kr, w as Ar, x as jr, y as Mr, z as Nr } from "../core/garden.js";
import { o as Pr } from "../data/sectMartialSkillsCatalog.js";
import { f as Fr, o as Ir } from "../shared/exchange.js";
import { s as Lr } from "../shared/npc.js";
import { o as Rr, r as zr } from "../core/forge.js";
import { t as Br } from "../ui/chipPick.js";
import { n as Vr } from "../shared/locked.js";
import { y as Hr } from "../shared/stage.js";
import { a as Z, i as Ur, n as Wr, o as Q, r as Gr, s as Kr, t as qr } from "../shared/stage.v2.js";
import { a as Jr, i as $, n as Yr, o as Xr, t as Zr } from "../shared/panel.js";
import { j as Qr } from "../core/common.v2.js";
var $r = class {
  r;
  stops = [];
  fns = [];
  live = [];
  footSig = null;
  dead = false;
  asleep = false;
  w;
  host;
  nap;
  constructor(e2, t2) {
    this.w = e2, this.host = t2, this.r = e2.root, this.nap = new qt(e2.scene, null);
  }
  build(e2) {
    this.nap.run(e2);
  }
  watch(t2) {
    if (this.dead) return;
    let n2 = () => {
      if (!this.dead) try {
        this.nap.run(t2);
      } catch (t3) {
        e(() => this.w.crash(t3));
      }
    };
    this.fns.push(n2), this.asleep || this.live.push(Qe(n2));
  }
  onDispose(e2) {
    this.stops.push(e2);
  }
  setFoot(t2, n2) {
    if (this.asleep) {
      this.footSig = null;
      return;
    }
    let r2 = n2 ? t2 : ``;
    r2 !== this.footSig && (this.footSig = r2, this.clearFoot(), n2 && e(() => n2(this.w.foot, this.r)), this.w.syncFoot());
  }
  pending() {
    let e2 = new Ke();
    return this.onDispose(() => e2.done()), e2;
  }
  sleep() {
    this.dead || this.asleep || (this.asleep = true, this.live.forEach((e2) => e2()), this.live = [], this.nap.sleep(), this.footSig = null, this.clearFoot(), this.w.syncFoot());
  }
  wake() {
    if (!this.dead && this.asleep) {
      this.asleep = false;
      for (let e2 of this.fns) this.live.push(Qe(e2));
      this.nap.wake();
    }
  }
  clearFoot() {
    let e2 = this.w.foot;
    for (let t2 of e2.kids.slice(2)) e2.remove(t2);
  }
  dispose() {
    this.dead || (this.dead = true, this.live.forEach((e2) => e2()), this.live = [], this.fns = [], this.stops.forEach((e2) => e2()), this.stops = [], this.nap.drop(), this.asleep || this.clearFoot(), this.host.clear(), this.w.syncFoot());
  }
}, ei = { danPhong: { x: 27, y: 55.7, w: 21 }, tinhThat: { x: 56, y: 47.7, w: 11.6 }, ngocTuyen: { x: 78, y: 56, w: 15.5 }, linhDien: { x: 50, y: 62, w: 9.5 }, hoVien: { x: 88.5, y: 65.8, w: 8.5 } }, ti = { danPhong: { x: 22.5, y: 50.6, w: 24 }, tinhThat: { x: 53, y: 44, w: 15.3 }, ngocTuyen: { x: 77.5, y: 51.3, w: 19 }, linhDien: { x: 48.6, y: 57.8, w: 15 }, hoVien: { x: 85, y: 59.3, w: 11.5 } }, ni = { d: { url: `bg/dong-phu-tam-d`, ar: 4 / 3, box: 1.28, fy: 0.5, beds: [0.141, 0.724, 0.894, 0.806], spot: (e2) => ei[e2] }, m: { url: `bg/dong-phu-tam-m`, ar: 0.75, box: 0.8, fy: 1, beds: [0.06, 0.708, 0.94, 0.784], spot: (e2) => ti[e2] }, old: { url: `bg/dong-phu`, ar: 2.5, box: 2.5, fy: 0.5, beds: null, spot: Qn } }, ri = (e2, t2 = `#ffffff`, n2 = 800) => ({ px: e2, weight: n2, color: t2, halo: B.navy900, stroke: Math.max(3, Math.round(e2 * 0.2)), shadowY: 0 }), ii = (e2) => ({ px: e2, weight: 800, color: K.title, halo: `#ffffff`, stroke: Math.max(3, Math.round(e2 * 0.22)), shadowY: 0 }), ai = `#ffe58a`, oi = class extends W {
  bg;
  beds;
  spots;
  plates;
  over;
  pins = [];
  bedRect = null;
  yd;
  edgeOf;
  widthOf;
  capOf;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, {}), this.yd = t2, this.edgeOf = n2, this.widthOf = r2, this.capOf = i2, this.bg = this.add(new dt(e2, { abs: { x: 0, y: 0 } }, he(t2.url), { focus: [0.5, t2.fy] })), this.beds = this.add(new ci(e2)), this.spots = this.add(new W(e2, { abs: { x: 0, y: 0 } })), this.plates = this.add(new W(e2, { abs: { x: 0, y: 0 } })), this.over = this.add(new W(e2, { abs: { x: 0, y: 0 } }));
  }
  pin(e2, t2) {
    return this.over.add(e2), this.pins.push([e2, t2]), e2;
  }
  dims() {
    let [e2, t2, n2] = this.edgeOf(), r2 = this.widthOf() + e2 + t2;
    return [r2, Math.max(160, Math.min(r2 / this.yd.box, this.capOf() + n2))];
  }
  intrinsic() {
    let [e2, t2, n2] = this.edgeOf(), [r2, i2] = this.dims();
    for (let t3 of [this.bg, this.spots, this.plates, this.over]) t3.lay.abs = { x: -e2, y: 0 }, t3.lay.w = r2, t3.lay.h = i2;
    return super.intrinsic(), [r2 - e2 - t2, i2 - n2];
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2, o2] = this.edgeOf(), s2 = n2 + i2 + a2, c2 = r2 + o2;
    for (let e3 of [this.bg, this.spots, this.plates, this.over]) e3.lay.abs = { x: -i2, y: 0 }, e3.lay.w = s2, e3.lay.h = c2, e3.measure();
    let l2 = Math.max(s2, c2 * this.yd.ar), u2 = l2 / this.yd.ar, d2 = (s2 - l2) / 2, f2 = (c2 - u2) * this.yd.fy;
    for (let e3 of this.spots.kids) if (e3 instanceof hr) {
      e3.place(l2, u2);
      let t3 = e3.lay.abs;
      e3.lay.abs = { x: (t3.x ?? 0) + d2, y: (t3.y ?? 0) + f2 }, e3.measure();
    }
    let p2 = this.yd.beds;
    if (this.bedRect = p2 ? [d2 + p2[0] * l2, f2 + p2[1] * u2, (p2[2] - p2[0]) * l2, (p2[3] - p2[1]) * u2] : null, this.beds.shown = !!this.bedRect, this.bedRect) {
      let [e3, t3, n3, r3] = this.bedRect;
      this.beds.lay.abs = { x: e3 - i2, y: t3 }, this.beds.lay.w = n3, this.beds.lay.h = r3, this.beds.measure();
    }
    for (let [e3, t3] of this.pins) {
      if (!e3.shown) continue;
      e3.measure();
      let [n3, r3] = t3(s2, c2, e3);
      e3.lay.abs = { x: n3, y: r3 };
    }
    super.arrange(e2, t2, n2, r2);
  }
}, si = [`prop/gvBug`, `prop/gvDry`, `vfx/gvTaKhi`], ci = class extends it {
  beds = [];
  constructor(e2) {
    super(e2, { abs: { x: 0, y: 0 } }, (e3, t2, n2, r2) => {
      let i2 = this.beds.length;
      if (!i2) return;
      let a2 = n2 / i2, o2 = Math.max(5 * t2, a2 * 0.075);
      for (let n3 = 1; n3 < i2; n3++) {
        let i3 = n3 * a2 - o2 / 2, s2 = e3.createLinearGradient(i3, 0, i3 + o2, 0);
        s2.addColorStop(0, `#f1f2f4`), s2.addColorStop(1, `#c9ced7`), e3.fillStyle = s2, e3.strokeStyle = `#3a4560`, e3.lineWidth = Math.max(1, 1.4 * t2), e3.beginPath(), e3.roundRect(i3, -2 * t2, o2, r2 + 4 * t2, o2 * 0.35), e3.fill(), e3.stroke();
      }
      this.beds.forEach((t3, n3) => {
        let i3 = n3 * a2 + o2 / 2, s2 = a2 - o2, c2 = (t4, n4, i4, a3 = 0.97) => {
          let o3 = t4 ? tt(t4) : null;
          if (!o3) return;
          let s3 = i4 / o3.height, c3 = o3.width * s3;
          e3.drawImage(o3, n4 - c3 / 2, r2 * a3 - i4, c3, i4);
        };
        t3.herb && (t3.mark ? c2(t3.herb, i3 + s2 / 2, r2 * 0.92) : (c2(t3.herb, i3 + s2 * 0.3, r2 * 0.9), c2(t3.herb, i3 + s2 * 0.7, r2 * 0.9))), t3.mark && c2(t3.mark, i3 + s2 * 0.55, r2 * 0.55, 0.85);
      });
    }, 0);
  }
  set(e2) {
    this.beds = e2;
    let t2 = e2.flatMap((e3) => [e3.herb, e3.mark]).filter(Boolean).filter((e3) => !tt(e3));
    this.update(`${JSON.stringify(e2)}|${t2.length}`);
    for (let e3 of new Set(t2)) Ce(e3).then(() => {
      this.c.active && this.update(`${JSON.stringify(this.beds)}|${this.beds.flatMap((e4) => [e4.herb, e4.mark]).filter((e4) => e4 && !tt(e4)).length}`);
    });
  }
}, li = class extends W {
  text;
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `center` });
    let r2 = this.add(new H(e2, { dir: `row`, align: `center`, justify: `center`, pad: [Q(e2, P.narrow ? 2 : 4), Q(e2, P.narrow ? 10 : 16)] }, `gv-bubble`, { r: G.pill, fill: `#ffffff`, drop: [[2, 0, V(0.25)]] }));
    this.text = r2.add(new U(e2, {}, { px: t2, weight: 800, color: K.title }, ``)), this.add(new it(e2, { w: n2 * 2, h: n2 }, (e3, t3, n3, r3) => {
      e3.fillStyle = `#ffffff`, e3.beginPath(), e3.moveTo(0, 0), e3.lineTo(n3, 0), e3.lineTo(n3 / 2, r3), e3.closePath(), e3.fill();
    }));
  }
};
function ui(e2, t2) {
  let n2 = e2.root, { b: r2, lv: i2, realm: o2 } = t2, s2 = a(o2), c2 = i2 < 20 ? i2 + 1 : 0, l2 = !P.narrow, u2 = l2 ? Lt(n2, 16) : n2.fs(`sm`), d2 = e2.add(new W(n2, { dir: `row`, align: `center`, gap: 12 }));
  d2.add(new Xe(n2, { w: l2 ? 56 : 48, h: l2 ? 56 : 48, shrink: 0 })).src(`gv:${ir(r2, i2)}`, ir(r2, i2));
  let f2 = d2.add(new W(n2, { dir: `col`, align: `stretch`, gap: 3, grow: 1, shrink: 1 }));
  f2.add(new rt(n2, {}, { px: l2 ? Lt(n2, 22) : n2.fs(`lg`), weight: 800, color: K.title }, 1.25, 0, L.gvBuilding(r2)));
  let p2 = f2.add(new $t(n2, {}, 6, 2));
  p2.add(new U(n2, {}, { px: u2, weight: 800, color: K.link }, j(`ui.gv.lvCap`, { n: i2, cap: Math.max(s2, i2) }))), p2.add(new U(n2, {}, { px: u2, weight: 600, color: K.body }, `· ${j(`ui.gv.capRealm`, { realm: L.realm(o2) })}`));
  let m2 = t2.plots;
  if (m2) {
    let t3 = e2.add(new W(n2, { dir: `row`, align: `stretch`, gap: 6 }));
    for (let [e3, r3] of [[`ripe`, `herbs-bundle`], [`care`, `flowers`], [`grow`, `falling-leaf`], [`empty`, `khai-hoang-lenh`]]) {
      let i3 = t3.add(new H(n2, { dir: `row`, align: `center`, justify: `center`, gap: 3, grow: 1, basis0: true, pad: [5, 3] }, `gv-plot-cell`, { r: G.md, fill: B.sky100 }));
      i3.add(new Xt(n2, r3, l2 ? 24 : 20));
      let a2 = i3.add(new W(n2, { dir: `col`, align: `center` })), [o3, s3] = j(`ui.gv.bf.${e3}`, { n: `\0` }).split(`\0`);
      a2.add(new U(n2, {}, { px: l2 ? Lt(n2, 17) : n2.fs(`md`), weight: 900, color: K.title }, N(m2[e3]))), a2.add(new U(n2, {}, { px: l2 ? Lt(n2, 12.5) : n2.fs(`xs`), weight: 600, color: K.body }, `${o3 ?? ``}${s3 ?? ``}`.trim()));
    }
  }
  t2.qg && e2.add(Y(n2, t2.qg, { fs: `xs`, w: 600, c: K.body, wrap: true }));
  let h2 = (t3, r3, i3) => {
    let a2 = e2.add(new W(n2, { dir: `row`, align: `center`, gap: 8, pad: [0, 4] }));
    a2.add(new Jt(n2, { grow: 1, shrink: 1 }, { px: u2, weight: 500, color: K.title }, t3, 1.3)), a2.add(new U(n2, { shrink: 0 }, { px: u2, weight: 800, color: K.title }, r3)), i3 && a2.add(new U(n2, { shrink: 0 }, { px: u2, weight: 800, color: K.up }, `→ ${i3}`));
  };
  for (let [e3, t3, n3] of kr(r2, i2)) h2(e3, t3, n3);
  h2(j(`ui.gv.fx.lu`), `+${10 * i2}`, c2 ? `+${10 * c2}` : ``);
  let g2 = qn(r2, i2, o2);
  g2.length ? e2.add(Y(n2, `${j(`ui.gv.next.label`)}${be()}${g2.join(` · `)}`, { fs: `xs`, c: K.body, wrap: true })) : i2 >= 20 && e2.add(Y(n2, j(`ui.gv.maxed`), { fs: `xs`, c: K.body, wrap: true }));
}
function di(e2, t2) {
  let n2 = v(I.gv.lv), r2 = x(n2), i2 = ee[r2 + 1], a2 = P.narrow && !P.short, o2 = P.short, s2 = (e3, t3, n3 = t3) => o2 ? n3 : a2 ? t3 : e3;
  t2.lay.gap = Q(e2, s2(6, 5, 3));
  let c2 = t2.add(new W(e2, { dir: `row`, align: `center`, gap: Q(e2, s2(16, 14, 10)) }));
  c2.add(new U(e2, { shrink: 0 }, ri(Z(e2, s2(26, 21, 16)), `#ffffff`, 900), j(`ui.gv.luN`, { n: N(n2) })));
  let l2 = c2.add(new W(e2, { dir: `row`, align: `center`, gap: Q(e2, s2(10, 9, 6)) }));
  l2.add(new U(e2, { shrink: 0 }, ri(Z(e2, s2(20, 16, 13)), ai, 900), L.gvTier(r2))), l2.add(new Mt(e2, {}, j(`ui.gv.luHelp`), An(), Q(e2, s2(26, 22, 20))));
  let u2 = i2 ? j(`ui.gv.luNext`, { tier: L.gvTier(r2 + 1), n: N(i2.at) }) : j(`ui.gv.luMax`), d2 = new ln(e2, { w: Q(e2, s2(384, 228, 200)), shrink: 0 }, Q(e2, s2(14, 9, 8)), [B.gold200, B.gold400], [`#f4f6fa`, `#e2e7ef`]);
  d2.value = i2 ? (n2 - ee[r2].at) / Math.max(1, i2.at - ee[r2].at) : 1;
  let f2 = new U(e2, { shrink: 0 }, ri(Z(e2, s2(17, 12.6, 11))), u2);
  if (a2 || o2) {
    let n3 = t2.add(new W(e2, { dir: `row`, align: `center`, gap: Q(e2, 9) }));
    n3.add(d2), n3.add(f2);
  } else t2.add(d2), t2.add(f2);
}
function fi(e2, t2) {
  let n2 = v(I.gv.lv), r2 = o(n2);
  t2.lay.gap = Q(e2, 11);
  for (let [i2, a2] of [[`heart-plus`, j(`ui.gc.fx`, { a: rn(r2.maxHpPct ?? 0) })], [`meditation`, j(`ui.gv.luFx2`, { b: an(fe(n2)) })]]) {
    let n3 = t2.add(new W(e2, { dir: `row`, align: `center`, gap: Q(e2, 8) }));
    n3.add(new Xt(e2, i2, Q(e2, 26))), n3.add(new U(e2, { shrink: 0 }, ii(Z(e2, 17.6)), a2));
  }
}
function pi(e2, t2) {
  let n2 = [], r2 = (e3) => {
    for (let t3 of e3.kids) t3 instanceof U && n2.push([t3, t3.px0 ??= t3.fontPx]), r2(t3);
  };
  r2(e2);
  let i2 = e2.kids.flatMap((e3) => [e3, ...e3.kids]).filter((e3) => e3 instanceof ln).map((e3) => [e3, e3.w0 ??= e3.lay.w ?? 0]);
  for (let [e3, t3] of n2) e3.style({ px: t3 });
  for (let [e3, t3] of i2) e3.lay.w = t3;
  if (e2.measure(), e2.mw <= t2) return;
  let a2 = Math.max(0.7, t2 / e2.mw);
  for (let [e3, t3] of n2) e3.style({ px: t3 * a2 });
  e2.measure();
  let o2 = e2.mw - t2;
  if (o2 > 0) for (let [e3, t3] of i2) e3.lay.w = Math.max(t3 * 0.4, t3 - o2);
  e2.measure();
}
function mi(t2) {
  let { w: n2, r: r2, host: i2 } = t2, a2 = P.narrow, o2 = P.short, s2 = a2 && !o2, c2 = t2.pending(), l2 = t2.pending(), u2 = `linhDien`, d2 = null, f2 = null, p2 = ``, m2 = null;
  t2.setFoot(``, null);
  let h2 = o2 || !ge(ni.d.url) ? ni.old : s2 ? ge(ni.m.url) ? ni.m : ni.old : ni.d, g2 = !o2, _2 = () => {
    if (!g2) return [0, 0, 0];
    let e2 = Kt();
    return [e2[3], e2[1], e2[2]];
  }, x2 = i2.add(new W(r2, { dir: `col`, align: `stretch`, gap: o2 ? 6 : 0 })), S2 = x2.add(new oi(r2, h2, _2, () => n2.inner(), () => Hr(n2, S2))), C2 = /* @__PURE__ */ new Map();
  for (let e2 of nr) {
    let t3 = o2 ? 0.2 : s2 && e2 === `linhDien` ? 0.8 : s2 && e2 === `hoVien` ? -0.3 : 0.42;
    C2.set(e2, S2.spots.add(new hr(r2, { img: ir(e2, I.gv.lv[e2]), name: ``, layer: S2.plates, plateFs: Z(r2, o2 ? 11 : s2 ? 9 : 16), plateIn: t3, ...h2 === ni.old ? Qn(e2) : h2.spot(e2) }, (t4) => re2(e2, t4))));
  }
  n2.scene.data.set(`gvDongPhu`, { pick: (e2) => re2(e2, C2.get(e2)), up: () => ue2(ne2) });
  let w2 = (e2, t3, n3 = t3) => o2 ? n3 : s2 ? t3 : e2, T2 = ``, E2 = S2.pin(new W(r2, { dir: `col`, align: `start` }), (e2, t3, n3) => {
    let i3 = e2 - 2 * Q(r2, w2(19, 14, 10)) - (D2 ? D2.mw + Q(r2, 16) : 0), a3 = `${me2}|${Math.round(i3)}`;
    return a3 !== T2 && (T2 = a3, pi(n3, i3)), [Q(r2, w2(19, 14, 10)), Q(r2, w2(14, 15, 6))];
  }), D2 = !s2 && !o2 ? S2.pin(new W(r2, { dir: `col`, align: `end` }), (e2, t3, n3) => [e2 - n3.mw - Q(r2, 9), Q(r2, 12)]) : null, O2 = h2.beds ? S2.pin(new li(r2, Z(r2, s2 ? 9.5 : 16.5), Q(r2, s2 ? 5 : 7)), (e2, t3, n3) => {
    let i3 = S2.bedRect;
    return [i3[0] + (i3[2] - n3.mw) / 2, i3[1] - n3.mh + Q(r2, s2 ? 1 : 2)];
  }) : null, k2 = s2 ? { h: 54, w: 0, gap: 2.5 } : { h: o2 ? 0 : 65, w: 203, gw: 191, gap: 9 }, A2 = o2 ? x2.add(new W(r2, { dir: `row`, align: `center`, gap: 8 })) : S2.pin(new W(r2, s2 ? { dir: `col`, align: `stretch`, gap: Q(r2, 10) } : { dir: `row`, align: `center`, gap: Q(r2, 9) }), (e2, t3, n3) => s2 ? (n3.lay.w = e2 - Q(r2, 6) - Q(r2, 6.5), n3.measure(), [Q(r2, 6), t3 - n3.mh - Q(r2, 8)]) : (n3.lay.w = e2 - Q(r2, 14) - Q(r2, 7.5), n3.measure(), [Q(r2, 14), t3 - n3.mh - Q(r2, 25)])), ee2 = A2.add(new rt(r2, s2 ? {} : { grow: 1, shrink: 1, w: 0 }, o2 ? { px: Z(r2, 12), weight: 800, color: K.title } : { ...ri(Z(r2, w2(17, 14.5, 12))), ...s2 && { align: `center` } }, 1.2, 2, ``)), te2 = A2.add(new W(r2, { dir: `row`, align: `center`, gap: Q(r2, k2.gap), shrink: 0 })), ne2 = te2;
  function re2(e2, t3) {
    let n3 = u2 === e2 && d2 && ct() === d2 ? d2 : null;
    if (u2 = e2, ve2(), n3) {
      lt(n3), d2 = null, f2 = null, m2 = null;
      return;
    }
    f2 = t3, p2 = ``, oe2();
  }
  let ae2 = null;
  function oe2() {
    if (!f2 || !ae2) return;
    if (d2 && !d2.top.c.active) {
      d2 = null, f2 = null, m2 = null;
      return;
    }
    let e2 = ae2, t3 = u2, r3 = X(t3, e2.lv[t3], e2.realm, t3 === `linhDien` ? [e2.plots, e2.qg] : ``, e2.fw, e2.busy);
    if (r3 === p2) return;
    p2 = r3;
    let i3 = (n3, r4, i4) => {
      ui(n3, { b: t3, lv: e2.lv[t3], realm: e2.realm, plots: t3 === `linhDien` ? e2.plots : null, qg: t3 === `linhDien` ? e2.qg : `` }), t3 === `linhDien` && r4.add(new W(i4, { dir: `row`, justify: `center`, grow: 1 })).add(new J(i4, {}, { size: P.ctl, variant: e2.fw ? `gold` : `line`, ...e2.fw && { skin: Et, ink: B.navy900 }, icon: e2.fw ? void 0 : `herbs-bundle`, busy: c2.on, text: j(`ui.gv.toField`), ...!P.narrow && { dims: { minW: 184 } } }, se2));
    };
    if (m2) {
      let { scroll: e3, foot: t4 } = m2, n3 = e3.pos;
      e3.content.clear(), t4.clear(), i3(e3.content, t4, e3.root), t4.shown = t4.kids.length > 0, e3.restore(n3);
      return;
    }
    let a3 = ft(f2), l3 = (f2.tag?.mh || 24) * 0.5 * f2.k, h3 = o2 ? { ...a3, x: a3.x - a3.w * 0.8, w: a3.w * 2.6 } : { ...a3, h: a3.h + l3 };
    d2 = Ut(n2.scene, h3, { title: j(`ui.gv.tab.dongPhu`), icon: `gia-vien`, width: P.narrow ? 320 : 384, place: s2 ? `down` : o2 ? `side` : `pin`, tail: !o2 }, (e3, t4, n3, r4, a4) => {
      m2 = { scroll: a4, foot: t4 }, i3(e3, t4, n3);
    });
  }
  let se2 = () => or(c2, true), ce2 = () => or(c2);
  function le2() {
    let e2 = u2, t3 = I.gv.lv[e2];
    l2.run(() => R(`gvUp`, { b: e2 }), { until: () => (I.gv?.lv[e2] ?? t3) !== t3 });
  }
  function ue2(e2) {
    let t3 = Ne(u2);
    if (t3.why === `lt`) {
      Ct(n2.scene, ft(e2), t3.lt, t3.cost.lt);
      return;
    }
    if (t3.why === `herbs`) {
      mt(n2.scene, ft(e2), (e3, n3, r3) => {
        e3.lay.gap = 8, e3.add(Vt(r3, 272, j(`ui.gv.up.lackHerbs`, { n: t3.cost.herbs - t3.herbs }), K.down, { weight: 700 })), e3.add(At(r3, { src: [{ icon: `gia-vien`, text: j(`ui.gv.toField`), run: se2 }] }));
      }, { width: 300, place: `side` });
      return;
    }
    t3.why || le2();
  }
  function de2(e2, t3, n3) {
    let i3 = Q(r2, k2.h), a3 = Z(r2, s2 ? 13 : 18), o3 = Z(r2, s2 ? 17 : 20), c3 = Q(r2, s2 ? 20 : 22), u3 = new J(r2, { w: n3, h: i3, shrink: 0 }, { variant: t3 ? `gold` : `line`, text: ` `, rect: true, busy: l2.on, dims: { h: i3, w: n3 } }, () => ue2(u3));
    u3.label.shown = false;
    let d3 = u3.add(new W(r2, { dir: `col`, align: `center`, justify: `center`, gap: Q(r2, 1) }));
    d3.add(new U(r2, { shrink: 1 }, { px: o3, weight: 800, color: B.navy950 }, j(`ui.gv.up.go`, { n: e2.to })));
    let f3 = d3.add(new W(r2, { dir: `row`, align: `center`, gap: Q(r2, 5) }));
    return f3.add(new Xt(r2, `herbs-bundle`, c3)), f3.add(new U(r2, {}, { px: a3, weight: 800, color: e2.herbs < e2.cost.herbs ? K.down : B.navy950 }, N(e2.cost.herbs))), f3.add(new U(r2, {}, { px: a3, weight: 800, color: B.navy950 }, `·`)), f3.add(new Xt(r2, cn.linhThach, c3)), f3.add(new U(r2, {}, { px: a3, weight: 800, color: e2.lt < e2.cost.lt ? K.down : B.navy950 }, N(e2.cost.lt))), d3.c.setAlpha(+!l2.on), qr(u3, i3);
  }
  let fe2 = ``;
  function pe2(e2, t3, i3, a3) {
    let d3 = X(u2, e2.from, e2.to, e2.why, e2.herbs >= e2.cost.herbs, e2.lt >= e2.cost.lt, t3, i3, c2.on, l2.on, a3, I.gv.lv[u2]);
    if (d3 === fe2) return;
    fe2 = d3;
    let f3 = I.gv.lv[u2], [p3, m3] = kr(u2, f3)[0];
    ee2.text = [L.gvBuilding(u2), j(`ui.gv.lvCap`, { n: f3, cap: Math.max(e2.cap, f3) }), `${p3} ${m3}`].join(` · `), te2.clear();
    let h3 = !e2.why, g3 = !t3 && !i3 ? `home` : `field`, _3 = !t3 && h3, v2 = s2 ? Math.floor((n2.inner() + Kt()[1] + Kt()[3] - Q(r2, 6) - Q(r2, 6.5) - Q(r2, k2.gap)) / 2) : Q(r2, k2.w), y2 = s2 ? v2 : Q(r2, k2.gw ?? k2.w);
    if (e2.why === `maxed`) {
      if (o2) te2.add(new ht(r2, {}, { tone: `success`, icon: `check-mark`, text: j(`ui.gv.maxed`) }));
      else {
        let e3 = te2.add(new W(r2, { dir: `row`, align: `center`, justify: `center`, gap: Q(r2, 6), w: v2, h: Q(r2, k2.h), shrink: 0 }));
        e3.add(new q(r2, Q(r2, s2 ? 18 : 24), `check-mark`, B.jade500, true)), e3.add(new U(r2, { shrink: 1 }, ri(Z(r2, s2 ? 13 : 18)), j(`ui.gv.maxed`)));
      }
    } else ne2 = e2.why === `cap` ? te2.add(qr(new J(r2, {}, { size: P.ctl, variant: `line`, icon: `lightning-helix`, text: j(`ui.tl.goRealm`), ...!o2 && { dims: { h: Q(r2, k2.h), w: v2 }, px: Z(r2, s2 ? 13 : 18) } }, () => Ee(`canhGioi`)), o2 ? 0 : Q(r2, k2.h))) : te2.add(o2 ? new J(r2, {}, { size: P.ctl, variant: _3 ? `gold` : `line`, busy: l2.on, text: j(`ui.gv.up.go`, { n: e2.to }) }, () => ue2(ne2)) : de2(e2, _3, v2));
    let b2 = !_3;
    te2.add(qr(new J(r2, {}, { size: P.ctl, variant: b2 ? `gold` : `line`, icon: `gia-vien`, busy: c2.on, text: j(g3 === `home` ? `ui.gv.home` : `ui.gv.toField`), ...!o2 && { dims: { h: Q(r2, k2.h), w: y2 }, px: Z(r2, s2 ? 17.6 : 21) } }, g3 === `home` ? ce2 : se2), o2 ? 0 : Q(r2, k2.h))), !s2 && !o2 ? ee2.setWrap(Math.max(120, n2.inner() + Kt()[1] + Kt()[3] - Q(r2, 14) - Q(r2, 7.5) - v2 - y2 - 2 * Q(r2, k2.gap))) : s2 && ee2.setWrap(n2.inner());
  }
  let me2 = ``, _e2 = ``;
  t2.watch(() => ve2());
  function ve2() {
    let t3 = z.pick;
    t3 && (u2 = t3, e(() => {
      z.pick = ``;
    }));
    let n3 = I.gv, i3 = n3.lv, a3 = I.realm ?? 0, o3 = Me.sec, s3 = Le(), d3 = s3 ? ie(s3.g, n3, o3) : null, f3 = Yn(s3, o3), p3 = wn(f3), m3 = (n3.qg ?? 0) > o3 ? j(`ui.gv.qgOn`, { date: M(n3.qg) }) : ``, g3 = Ne(u2), _3 = Ie(), x3 = [c2.on, l2.on];
    for (let [e2, t4] of C2) t4.set(ir(e2, i3[e2]), j(`ui.gv.lvPlate`, { name: L.gvBuilding(e2), n: i3[e2] })), t4.selected = u2 === e2, t4.badge = wr(e2, d3);
    let w3 = X(v(i3));
    if (w3 !== me2 && (me2 = w3, E2.clear(), di(r2, E2), D2 && (D2.clear(), fi(r2, D2))), h2.beds) {
      let e2 = [];
      if (s3) for (let t5 = 0; t5 < 12; t5++) {
        if (!Ge(s3, t5)) continue;
        let n4 = s3.g.plots[t5], r3 = n4 ? Be(n4) : null, i4 = r3 ? b(r3, o3) : null, a4 = r3 && y(r3, o3) ? r3.ev.k : -1;
        e2.push({ herb: n4 && i4 ? he(`prop/gvHerb-${n4.herb}-${i4 === `sprout` ? 0 : i4 === `grow` ? 1 : 2}`) : ``, mark: a4 >= 0 ? he(si[a4]) : `` });
      }
      let t4 = JSON.stringify(e2);
      if (t4 !== _e2 && (_e2 = t4, S2.beds.set(e2)), O2) {
        let e3 = f3 ? [`ripe`, `care`, `empty`].filter((e4) => f3[e4]).map((e4) => j(`ui.gv.bf.${e4}`, { n: f3[e4] })) : [], t5 = e3.length ? e3.join(` · `) : f3?.grow ? j(`ui.gv.bf.grow`, { n: f3.grow }) : ``;
        O2.text.text !== t5 && (O2.text.text = t5), O2.shown = !!t5;
      }
    }
    pe2(g3, p3, _3, a3), ae2 = { lv: { ...i3 }, realm: a3, plots: f3, qg: m3, fw: p3, busy: x3.join() }, oe2();
  }
  t2.onDispose(() => {
    d2 && lt(d2);
  });
}
function hi(e2, t2, n2, r2) {
  let i2 = t2.add(new W(e2, { dir: `row`, align: `center`, gap: 6 })), a2 = j(`ui.gv.dp.hiOdds`, { p: on((n2[2] ?? 0) + (n2[3] ?? 0)) }), o2 = new (P.short ? gt : Mt)(e2, { shrink: 0 }, j(`ui.gv.dp.odds`), [n2.map((e3, t3) => `${vr(t3)} ${on(e3)}`).join(` · `), j(`ui.gv.dp.avg`, { n: Ln(n2).toLocaleString(_e.locale, { maximumFractionDigits: 1 }) })]);
  if (P.dev !== `tablet`) {
    let t3 = P.narrow, n3 = i2.add(new H(e2, { dir: `row`, align: `center`, gap: t3 ? 3 : 6, pad: t3 ? [4, 7] : [5, 14], shrink: 1 }, `dp-odds`, xi));
    n3.add(new q(e2, t3 ? 14 : 20, `sparkles`));
    let s2 = n3.add(new rt(e2, { shrink: 1 }, { px: e2.fs(t3 ? `sm` : `md`), weight: 800, color: `#7a4a00` }, 1.2, 2, a2));
    t3 && r2 && (o2.measure(), s2.setWrap(r2() - o2.mw - 6 - 14 - 3 - 14));
  } else i2.add(new ht(e2, {}, { tone: `warn`, icon: `sparkles`, soft: true, text: a2 }));
  i2.add(o2);
}
function gi(e2, t2, n2) {
  let r2 = !P.narrow && !P.short;
  if (r2) wi(t2, j(`ui.gv.dp.total`));
  else {
    let n3 = t2.add(new W(e2, { dir: `row`, align: `center`, gap: 6, pad: [0, 0, 6, 0] }));
    n3.add(new q(e2, 18, `lo-dan`)), n3.add(Y(e2, j(`ui.gv.dp.total`), { fs: `sm`, w: 700, c: B.jade700 }));
  }
  let i2 = t2.add(new Rt(e2, {}, r2 ? { cols: () => Math.max(3, Math.floor((n2() + 6) / 88)), gap: 6, rowGap: 6, width: n2 } : { min: 96, gap: 10, rowGap: 8, width: n2 }));
  for (let [t3, n3, a2] of Tn()) {
    let o2 = Zt[t3] ?? Zt[t3.replace(/Pct$/, ``)] ?? `lo-dan`;
    if (r2) {
      let r3 = i2.add(new H(e2, { dir: `col`, align: `stretch`, gap: 1, pad: [6, 4] }, `dp-total`, Ci)), s3 = r3.add(new W(e2, { dir: `col`, align: `center`, gap: 1 }));
      s3.add(new q(e2, 26, o2)), s3.add(Si(Y(e2, Ye(t3, n3)), e2.fs(`md`))), r3.add(new Jt(e2, {}, { px: e2.fs(`xs`), weight: 600, color: K.body, align: `center` }, Je(t3), 1.2)), vn(r3, L.gvLine(a2));
      continue;
    }
    let s2 = i2.add(new W(e2, { dir: `col`, align: `stretch` })), c2 = s2.add(new W(e2, { dir: `row`, align: `center`, gap: 5 }));
    c2.add(new q(e2, 18, o2)), c2.add(Y(e2, Ye(t3, n3), { fs: `md`, w: 700 })), s2.add(Y(e2, Je(t3), { fs: `xs`, c: K.body, wrap: true })), vn(s2, L.gvLine(a2));
  }
}
var _i = { r: G.pill, fill: [[0, `#ffffff`], [1, `#e3ecf8`]], drop: [[2, 0, V(0.2)], [3, 4, V(0.1)]] }, vi = { r: G.pill, fill: [[0, `#fff7dc`], [1, `#ffdf86`]], drop: [[2, 0, V(0.2)], [3, 4, V(0.1)]] }, yi = { r: G.pill, fill: `rgba(255,249,236,0.9)`, drop: [[1, 0, V(0.08)]] }, bi = { r: G.pill, fill: [[0, `#fff6d8`], [1, `#ffe39a`]], drop: [[1, 0, V(0.1)]] }, xi = { r: G.pill, fill: [[0, `#fff3c4`], [1, `#f6d77a`]], drop: [[1, 0, V(0.14)]] };
function Si(e2, t2, n2 = 800) {
  return e2.style({ px: t2, weight: n2 }), e2;
}
var Ci = { r: G.md, fill: [[0, `#f3f8ff`], [1, `#d9e9fb`]], drop: [[1, 0, V(0.12)], [2, 4, V(0.08)]] };
function wi(e2, t2) {
  jt(e2, t2, P.short ? 13 : void 0);
}
function Ti(t2) {
  let { w: n2, r: r2, host: i2 } = t2, a2 = P.short, o2 = t2.pending(), l2 = t2.pending(), u2 = (e2) => or(l2, true, e2), f2 = () => I.gv, p2 = e(() => ur(Nn(Me.sec))), m2 = e(Fn), g2 = `van`, v2 = ``, y2 = ``, b2 = () => n2.inner() <= 560, x2 = P.dev === `tablet` && !b2() && n2.bodyMax() >= 600, S2 = !a2 && P.dev !== `tablet`, C2 = S2 && !P.narrow, T2 = S2 && P.narrow, E2 = P.dev !== `tablet`, D2 = P.narrow, O2 = x2 ? i2.add(new W(r2, { dir: `col`, align: `stretch`, gap: 12 })) : T2 ? i2.add(new W(r2, { dir: `col`, align: `stretch`, gap: $(r2, 8) })) : i2, ee2 = x2 ? O2.add(new W(r2, { dir: `col`, align: `stretch` })) : null, te2 = T2 ? O2.add(new W(r2, { dir: `col`, align: `stretch` })) : null, ne2 = O2.add(new W(r2, { dir: b2() ? `col` : `row`, align: b2() ? `stretch` : `start`, gap: a2 ? 8 : C2 ? 13 : T2 ? $(r2, 10) : 12, ...C2 && { pad: [13, 0, 0, 0] } })), re2 = a2 ? 232 : C2 ? 360 : T2 ? $(r2, 157) : E2 ? 262 : 240, ie2 = ne2.add(new W(r2, { dir: `col`, align: `stretch`, gap: 12, ...b2() ? {} : { w: re2, shrink: 0 } })), ae2 = ne2.add(new W(r2, { dir: `col`, align: `stretch`, gap: a2 ? 8 : C2 ? 0 : 12, grow: 1, shrink: 1, ...C2 && { minH: 541 } }));
  if (!b2() && !C2) for (let e2 of [ie2, ae2]) n2.body.hold(e2);
  let se2 = ie2.add(new W(r2, { dir: `col`, align: `stretch` })), le2 = (P.narrow ? O2 : ie2).add(new W(r2, { dir: `col`, align: `stretch` })), ue2 = C2 ? ae2.add(new W(r2, { dir: `col`, align: `stretch` })) : null, de2 = ae2.add(new W(r2, { dir: `col`, align: `stretch`, gap: a2 ? 5 : 8 })), fe2 = x2 ? O2.add(new W(r2, { dir: `col`, align: `stretch` })) : ae2.add(new W(r2, { dir: `col`, align: `stretch` }));
  C2 && ae2.add(new W(r2, { grow: 1 }));
  let pe2 = S2 ? ae2.add(new W(r2, { dir: `row`, align: `center`, gap: 8, pad: C2 ? [12, 0, 0, 0] : [$(r2, 7), 0, 0, 0] })) : null, me2 = () => b2() ? n2.inner() : n2.inner() - re2 - (a2 ? 8 : C2 ? 13 : T2 ? $(r2, 10) : 12), he2 = () => x2 ? n2.inner() : me2(), ge2 = (ee2 ?? de2).add(new Rt(r2, {}, { cols: 3, gap: 8, width: he2 }));
  ge2.shown = !T2, C2 && (de2.lay.gap = 10);
  let _e2 = de2.add(new W(r2, { dir: `col`, align: `stretch`, gap: a2 ? 5 : 8 })), M2 = de2.add(new W(r2, { dir: `col`, align: `stretch`, gap: a2 ? 5 : C2 ? 10 : 8 })), ve2 = [], be2 = 0, xe2 = 0, Se2 = /* @__PURE__ */ new Set(), Ce2 = {}, we2 = (e2, t3) => Ce2[e2] !== t3 && (Ce2[e2] = t3, true);
  function Te2(e2) {
    let t3 = Nn(Me.sec);
    if (t3[p2].st !== `empty`) {
      let e3 = t3.find((e4) => e4.st === `empty`);
      e3 && (p2 = e3.i);
    }
    m2 = e2, We2();
  }
  function Oe2(e2) {
    let t3 = p2, n3 = m2, r3 = v2, i3 = g2;
    ot(), o2.run(() => R(`gvBrew`, { line: n3, n: e2, fire: i3, ...r3 ? { sub: r3 } : {}, lo: t3 }), { key: `brew`, until: () => !!I.gv?.fur[t3] });
  }
  let Ae2 = () => o2.run(() => R(`gvTake`, {}), { key: `take`, until: () => !I.gv?.fur.some((e2) => e2 && Me.sec >= e2.ends) });
  function je2(e2) {
    let t3 = p2;
    ot(), o2.run(() => R(`gvTamMuoi`, { lo: t3, pay: e2 }), { key: `tm`, until: () => {
      let e3 = I.gv?.fur[t3];
      return !e3 || Me.sec >= e3.ends;
    } });
  }
  function Ne2(e2) {
    let t3 = Xn(m2, v2);
    if (t3 < 2) return Oe2(1);
    let r3 = m2, i3 = v2, a3 = g2, o3 = f2().lv.danPhong;
    Tt(n2.scene, ft(e2), { title: j(`ui.gv.dp.brewTitle`, { line: L.gvLine(r3) }), icon: $n[r3], qty: t3, max: Math.max(1, t3), confirmLabel: j(`ui.gv.dp.brew`), body: (e3, t4, n3) => {
      let c2 = e3.add(new $t(t4, {}, 8, 6));
      c2.add(new wt(t4, {}, { item: Gn(r3), have: F(Gn(r3)), need: 3 * n3, compact: true })), c2.add(new wt(t4, {}, { item: A, have: F(A), need: n3, compact: true })), i3 && c2.add(new wt(t4, {}, { item: i3, have: F(i3), need: n3, compact: true })), a3 === `van` && e3.add(Y(t4, j(`ui.gv.dp.doneAt`, { time: ye(Me.sec + s(o3)) }), { fs: `xs`, c: K.body }));
    }, onconfirm: (e3) => Oe2(e3) });
  }
  function Fe2() {
    let e2 = I.realm ?? 0, t3 = P.narrow || P.dev === `tablet`;
    se2.clear();
    let n3;
    E2 ? (wi(se2, j(`ui.gv.dp.lines`)), n3 = { rows: se2.add(new W(r2, { dir: `col`, align: `stretch` })) }) : n3 = se2.add(new _t(r2, {}, { label: j(`ui.gv.dp.lines`), icon: `lo-dan`, tone: B.jade700 }));
    for (let i3 of w) {
      let o3 = Un(i3), s2 = lr(i3), c2 = Ar(i3), l3 = zn(i3), u3 = new W(r2, { dir: `row`, align: `center`, gap: o3 ? 3 : 6 });
      if (o3) u3.add(new q(r2, 12, `padlock`)), u3.add(Y(r2, e2 < d[i3].from ? L.realm(d[i3].from) : j(`ui.gv.dp.ldShort`, { n: k[Gn(i3)].ld }), { fs: `xs`, c: K.off }));
      else if (E2) {
        let e3 = u3.add(new ln(r2, { grow: 1, shrink: 1 }, 9, [B.jade400, B.jade600]));
        e3.value = c2 / Math.max(1, l3);
        let t4 = u3.add(new W(r2, { dir: `row`, align: `center`, gap: 1, shrink: 0 }));
        t4.add(Si(Y(r2, N(c2), { c: Ze(c2, l3, false) }), r2.fs(`xs`), 800)), t4.add(Si(Y(r2, `/${N(l3)}`, { c: K.sub }), r2.fs(`xs`), 600));
      } else {
        u3.add(new un(r2, { grow: 1, shrink: 1 }, { value: c2 / Math.max(1, l3) }));
        let e3 = u3.add(new W(r2, { dir: `row`, align: `center`, gap: 1, shrink: 0 }));
        e3.add(Y(r2, N(c2), { fs: `xs`, w: 700, c: Ze(c2, l3, false) })), e3.add(Y(r2, `/${N(l3)}`, { fs: `xs`, c: K.sub }));
      }
      let f3 = n3.rows.add(new It(r2, {}, { icon: $n[i3], iconSize: a2 ? 22 : E2 ? D2 ? Math.round(zt(36, r2)) : 40 : 28, title: L.gvLine(i3), wrap: t3, highlight: m2 === i3, muted: !!o3, subNode: u3, value: o3 || s2 ? `` : `×${Xn(i3)}`, tip: o3 ? () => [o3, ``] : void 0 }, () => {
        o3 && f3.pinTip(), Te2(i3);
      }));
      E2 && (f3.ti.style({ px: r2.fs(a2 ? `xs` : `md`), weight: 800 }), f3.value.style({ px: r2.fs(`md`), weight: 800 })), !o3 && s2 && f3.trail.add(E2 ? Si(Y(r2, j(`ui.gv.dp.full`), { c: K.up }), r2.fs(a2 ? `xs` : `md`)) : new ht(r2, {}, { tone: `success`, text: j(`ui.gv.dp.full`) }));
    }
  }
  function Ie2(e2) {
    if (ge2.clear(), ve2.length = 0, T2) return ze2(e2);
    let t3 = Math.max(92, Math.min(150, (he2() - 16) / 3 - 8)), i3 = a2 ? 60 : C2 ? 79 : E2 ? D2 ? Math.round(zt(78, r2)) : 86 : Math.round(Math.min(t3, 92 + be2)), o3 = a2 ? 12 : C2 ? 4 : E2 ? 12 : 22 + Math.min(56, Math.max(0, be2 - (i3 - 92)));
    xe2 = a2 || E2 ? 0 : i3 - 92 + o3 - 22;
    for (let t4 of e2) {
      let e3 = t4.st === `lock`, a3 = p2 === t4.i, s2 = ge2.add(new W(r2, { dir: `col`, align: `stretch`, gap: 2 }));
      s2.onTap(() => {
        p2 = t4.i, We2(), e3 && at(n2.scene, ft(s2), j(`ui.gv.dp.lockFur`, { n: t4.i === 1 ? 7 : 14 }));
      });
      let c2 = s2.add(new zr(r2, { dir: `row`, justify: `center`, align: `end`, h: i3 + o3 }));
      c2.dim = !a3, c2.ring = a3 && !e3;
      let l3 = c2.add(new Rr(r2, { w: i3 }, { art: t4.st === `done` ? `lo-dan-mo` : `lo-dan`, size: i3, h: i3 + 4 }));
      l3.hot = t4.st === `busy`;
      let u3 = s2.add(new W(r2, { dir: `row`, align: `center`, justify: `center`, gap: 3, minH: 20 })), d2 = null, f3 = null;
      if (e3) u3.add(new q(r2, 12, `padlock`)), u3.add(Y(r2, j(`ui.gv.dp.ldDan`, { n: t4.i === 1 ? 7 : 14 }), { fs: `xs`, wrap: true, lay: { shrink: 1 } }));
      else if (t4.st === `empty`) u3.add(Y(r2, j(`ui.gv.dp.empty`, { i: t4.i + 1 }), { fs: `xs`, w: a3 ? 700 : 500, c: a3 ? K.title : K.body }));
      else if (t4.st === `busy`) d2 = u3.add(new ut(r2, { w: 14, h: 14 }, { width: 14, track: B.sky300 })), f3 = u3.add(Y(r2, ``, { fs: `xs`, w: 700 }));
      else if (u3.add(new ht(r2, {}, { tone: `success`, text: j(`ui.gv.dp.done`) })), E2) {
        let e4 = (he2() - 16) / 3;
        Re2(t4, c2, l3, i3, (t5) => {
          t5.lay.abs = { x: (e4 - t5.mw) / 2, y: 0 };
        }, e4 - 6);
      }
      e3 && s2.c.setAlpha(0.55), ve2.push({ wb: l3, label: u3, ring: d2, time: f3 });
    }
  }
  function Le2(e2, t3, n3, i3, a3, o3) {
    let s2 = (e3, t4, a4 = K.title) => n3.add(new rt(r2, { shrink: 1 }, { px: i3, weight: t4, color: a4, align: `center` }, 1.2, 0, e3));
    return e2.st === `lock` ? (n3.add(new q(r2, a3, `padlock`)), s2(j(`ui.gv.dp.ldDan`, { n: e2.i === 1 ? 7 : 14 }), 700, K.body).setWrap(o3 - (T2 ? 0 : a3 + $(r2, 2))), { ring: null, time: null }) : e2.st === `empty` ? (s2(j(`ui.gv.dp.empty`, { i: e2.i + 1 }), t3 ? 800 : 700).setWrap(o3), { ring: null, time: null }) : e2.st === `busy` ? { ring: n3.add(new ut(r2, { w: a3, h: a3 }, { width: a3, track: B.sky300 })), time: s2(``, 800) } : (n3.add(new ht(r2, {}, { tone: `success`, text: j(`ui.gv.dp.done`) })), { ring: null, time: null });
  }
  function Re2(e2, t3, n3, i3, a3, o3) {
    let s2 = t3.add(new rt(r2, {}, { ...nt(r2.fs(`sm`), `#ffffff`, 3), weight: 900, align: `center` }, 1.15, 0, j(`ui.gv.dp.out`)));
    s2.setWrap(o3), s2.measure(), a3(s2);
    let c2 = `${e2.i}|${e2.b?.at}`;
    Se2.has(c2) || (Se2.add(c2), queueMicrotask(() => mn(n3, i3, i3, { color: B.gold400, flash: { box: [-0.25, -0.25, -0.25, -0.25], mixW: 80, ms: 160, shape: `std` }, wave: { x: 0, y: 0, w: 1, border: 3, ms: 600 } })));
  }
  function ze2(e2) {
    te2.clear();
    let t3 = $(r2, 174), i3 = $(r2, 80), a3 = te2.add(new Zr(r2, {}, t3, 0)), o3 = [0.3, 0.497, 0.698];
    for (let s2 of e2) {
      let e3 = s2.st === `lock`, c2 = p2 === s2.i, l3 = o3[s2.i] ?? 0.5, u3 = Xr(a3, l3, t3 * 0.745, i3, { art: s2.st === `done` ? `lo-dan-mo` : `lo-dan`, halo: c2 && !e3 });
      e3 && u3.c.setAlpha(0.55);
      let d2 = Math.min($(r2, 92), Math.floor(n2.inner() * 0.2) - $(r2, 2)), f3 = a3.put(new W(r2, { w: d2, dir: `col`, align: `center` }), l3, t3 * 0.775, d2), m3 = f3.add(new H(r2, { dir: e3 ? `col` : `row`, align: `center`, justify: `center`, gap: $(r2, 2), pad: [$(r2, 2), $(r2, 4)], shrink: 1 }, c2 && !e3 ? `dp-fur-on` : `dp-fur`, c2 && !e3 ? bi : yi)), h2 = Le2(s2, c2, m3, Jr(r2, 8.6), $(r2, 10), d2 - $(r2, 8)), g3 = () => {
        p2 = s2.i, We2(), e3 && at(n2.scene, ft(f3), j(`ui.gv.dp.lockFur`, { n: s2.i === 1 ? 7 : 14 }));
      };
      u3.onTap(g3), f3.onTap(g3), s2.st === `done` && Re2(s2, a3, u3, i3, (e4) => a3.put(e4, l3, t3 * 0.745 - i3, e4.mw), d2), ve2.push({ wb: u3, label: m3, ...h2 });
    }
  }
  function Be2(e2) {
    ie2.clear();
    let t3 = e2[p2], i3 = ie2.add(new Zr(r2, { w: re2 }, 512, 84)), a3 = Xr(i3, 0.49, 411.136, 234, { art: t3.st === `done` ? `lo-dan-mo` : `lo-dan` });
    t3.st === `lock` && a3.c.setAlpha(0.55), i3.band.lay.gap = 2, i3.band.add(Yr(r2, Jr(r2, 26.5), 900, L.gvLine(m2))), i3.band.add(Yr(r2, Jr(r2, 19), 800, j(`ui.gv.dp.ldDan`, { n: f2().lv.danPhong }), K.body));
    let o3 = i3.put(new W(r2, { dir: `row`, align: `center`, gap: 6, h: 38 }), 0.5, 10, w.length * 44 - 6);
    for (let e3 of w) {
      let t4 = Un(e3), i4 = e3 === m2, a4 = o3.add(new H(r2, { w: 38, h: 38, dir: `row`, align: `center`, justify: `center` }, i4 ? `dp-disc-on` : `dp-disc`, i4 ? vi : _i));
      a4.add(new Xt(r2, $n[e3], 30)), t4 && (a4.c.setAlpha(0.6), a4.add(new q(r2, 14, `padlock`)).lay.abs = { r: -2, y: -2 }), a4.onTap(() => {
        Te2(e3), t4 && at(n2.scene, ft(a4), L.gvLine(e3), t4);
      });
    }
  }
  function Ve2() {
    let e2 = ue2, t3 = Un(m2), i3 = Ar(m2), a3 = zn(m2), o3 = lr(m2);
    e2.clear();
    let s2 = e2.add(new W(r2, { dir: `row`, align: `center`, gap: 8 }));
    if (s2.add(new U(r2, { shrink: 1 }, { px: Jr(r2, 20), weight: 800, color: K.title }, L.gvLine(m2))), s2.add(new W(r2, { grow: 1 })), Tn().length) {
      let e3 = s2.add(new J(r2, { shrink: 0 }, { size: `sm`, variant: `line`, icon: `lo-dan`, text: j(`ui.gv.dp.total`) }, () => Pr(n2.scene, ft(e3), (e4, t4, n3, r3) => gi(n3, e4, () => r3), { width: 320, place: `side` })));
    }
    let c2 = e2.add(new W(r2, { dir: `row`, align: `center`, gap: 10, pad: [2, 44, 0, 0], minH: 26 }));
    if (t3) {
      c2.add(new q(r2, 16, `padlock`)), c2.add(new U(r2, { shrink: 1 }, { px: Jr(r2, 13), weight: 700, color: K.body }, t3));
      return;
    }
    let l3 = c2.add(new W(r2, { dir: `row`, align: `center`, gap: 1, shrink: 0 }));
    l3.add(new U(r2, {}, { px: Jr(r2, 17.5), weight: 800, color: Ze(i3, a3, false) }, N(i3))), l3.add(new U(r2, {}, { px: Jr(r2, 17.5), weight: 600, color: K.sub }, `/${N(a3)}`));
    let u3 = c2.add(new ln(r2, { grow: 1, shrink: 1 }, 12, [B.jade400, B.jade600]));
    u3.value = i3 / Math.max(1, a3), c2.add(new U(r2, { shrink: 0 }, { px: Jr(r2, 17.5), weight: 800, color: o3 ? K.up : K.title }, o3 ? j(`ui.gv.dp.full`) : `×${Xn(m2)}`));
  }
  function He2() {
    _e2.clear();
    let e2 = I.realm ?? 0, t3 = Ar(m2), n3 = zn(m2), i3 = f2().store[m2];
    if (E2) {
      let e3 = Ft(_e2, { lead: $n[m2], glyph: true, name: L.gvLine(m2), sub: Kn(m2, t3) || j(`ui.gv.dp.noMods`), help: [L.gvLine(m2), Bn()], ...C2 && { fit: { cap: 0, name: Jr(r2, 17), sub: Jr(r2, 10.8), coin: 25.5, gap: 10 } } });
      D2 && (e3.name.style({ px: r2.fs(a2 ? `lg` : `xl`) }), e3.sub?.style({ px: r2.fs(`xs`) })), i3 && e3.row.add(new ht(r2, { shrink: 0 }, { tone: `muted`, icon: `lo-dan`, text: j(`ui.gv.dp.store`, { n: N(i3) }) }));
      return;
    }
    let o3 = _e2.add(new W(r2, { dir: `col`, align: `stretch`, gap: 1 })), s2 = o3.add(new W(r2, { dir: `row`, align: `center`, gap: 6 }));
    s2.add(new Xt(r2, $n[m2], 26)), s2.add(Y(r2, L.gvLine(m2), { fs: `lg`, w: 700, lh: 1.25 })), s2.add(new gt(r2, {}, L.gvLine(m2), Bn())), o3.add(Y(r2, Kn(m2, t3) || j(`ui.gv.dp.noMods`), { fs: `xs`, c: K.body, wrap: true }));
    let c2 = _e2.add(new W(r2, { dir: `row`, align: `center`, gap: 8 }));
    c2.add(new hn(r2, { grow: 1, shrink: 1 }, B.jade500)).set(t3 / Math.max(1, n3), j(`ui.gv.dp.cap`, { a: N(t3), b: N(n3), realm: L.realm(e2) })), i3 && c2.add(new ht(r2, { shrink: 0 }, { tone: `muted`, icon: `lo-dan`, text: j(`ui.gv.dp.store`, { n: N(i3) }) }));
  }
  function Ue2(e2, t3) {
    M2.clear();
    let i3 = f2().lv.danPhong, o3 = oe(i3, e2.b?.fire ?? g2, (e2.b ? e2.b.sub : v2) || void 0);
    if (e2.st === `lock`) {
      M2.add(Jn(r2, j(`ui.gv.dp.lockFur`, { n: e2.i === 1 ? 7 : 14 }), `muted`, `sm`));
      return;
    }
    if (e2.st === `done` && e2.b) {
      let n3 = fr(t3), i4 = e2.b, o4 = n3.g.dl[i4.line] ?? 0, s2 = M2.add(Y(r2, j(`ui.gv.dp.tray`, { i: e2.i + 1, line: L.gvLine(i4.line), fire: j(i4.fire === `vo` ? `ui.gv.dp.vo` : `ui.gv.dp.van`), n: i4.n }), { fs: `xs`, wrap: true }));
      E2 && s2.style({ px: r2.fs(a2 ? `xs` : `md`), weight: 800 });
      let c2 = M2.add(new $t(r2, {}, 4, 4)), l3 = Cr(i4), u3 = E2 ? Math.max(30, Math.min(42, Math.floor((me2() - 4 * (l3.length - 1)) / Math.max(1, l3.length)))) : 0;
      for (let e3 of l3) {
        let t4 = c2.add(new st(r2, {}, a2 ? 32 : E2 ? u3 : 40));
        t4.setIcon($n[i4.line]), t4.plate = nn(e3 + 1), t4.corner = `+${ce[e3]}`;
      }
      let d3 = M2.add(Y(r2, j(`ui.gv.dp.after`, { took: N(n3.took[i4.line] ?? 0), a: N(Ar(i4.line)), b: N(o4), cap: N(zn(i4.line)) }) + (n3.stored[i4.line] ? ` · ${j(`ui.gv.dp.toStore`, { n: N(n3.stored[i4.line] ?? 0) })}` : ``), { fs: E2 ? `sm` : `xs`, wrap: true }));
      if (E2) {
        d3.style({ weight: 700 });
        let e3 = M2.add(new ln(r2, {}, 12, [B.gold300, B.gold500]));
        e3.value = o4 / Math.max(1, zn(i4.line));
      }
      return;
    }
    if (e2.st === `busy` && e2.b) {
      M2.add(Y(r2, j(`ui.gv.dp.running`, { n: e2.b.n, fire: j(e2.b.fire === `vo` ? `ui.gv.dp.vo` : `ui.gv.dp.van`), time: ye(e2.b.ends) }) + (e2.b.sub ? ` · ${L.item(e2.b.sub)}` : ``), { fs: `sm`, wrap: true })), hi(r2, M2, o3, me2);
      return;
    }
    let d2 = M2.add(new $t(r2, {}, 8, 6)), p3 = (e3, t4) => {
      let n3 = d2.add(new wt(r2, {}, { item: e3, have: F(e3), need: t4, compact: a2, go: () => u2(e3), busy: l2.at(e3) }));
      E2 && Pt(n3);
    };
    p3(Gn(m2), 3), p3(A, 1), v2 && p3(v2, 1);
    let y3 = f2().lv.linhDien, b3 = M2.add(new W(r2, { dir: `row`, align: `center`, gap: C2 ? 4 : 8 })), x3 = b3.add(Y(r2, j(`ui.gv.dp.subAdd`), { fs: `xs`, w: 700, c: K.body, lay: { shrink: 0 } })), S3 = b3.add(new Br(r2, {}, { ...T2 && { rowGap: 7 }, value: v2, width: () => me2() - x3.mw - (C2 ? 0 : 8), options: [[``, j(`ui.gv.dp.subNone`), `cross-mark`], ...yr.map((e3) => [e3, h(e3, y3) ? N(F(e3)) : j(`ui.gv.dp.ldShort`, { n: k[e3].ld }), _[e3]?.icon, h(e3, y3) ? void 0 : K.sub])] }, (e3) => {
      e3 && !h(e3, y3) ? at(n2.scene, ft(b3), L.item(e3), j(`ui.gv.herbLock`, { n: k[e3].ld, herb: L.item(e3) })) : v2 = e3, We2();
    }));
    if (T2) for (let e3 of S3.kids) e3.tapFloor = false, e3.tapMin = 26;
    v2 && M2.add(Y(r2, `${L.item(v2)} · ${j(`ui.gv.dp.sub.${v2}`)}`, { fs: `xs`, c: K.body, wrap: true }));
    let w2 = c(f2(), m2);
    if (w2) M2.add(Jn(r2, j(`ui.gv.dp.blocked`), `jade`));
    else if (lr(m2)) {
      let e3 = M2.add(new W(r2, { dir: `row`, align: `center`, gap: 8 }));
      e3.add(Jn(r2, j(`ui.gv.dp.fullNote`, { realm: L.realm(I.realm ?? 0), n: N(f2().store[m2] ?? 0) }), `jade`, `xs`, { grow: 1, shrink: 1 })), e3.add(new J(r2, { shrink: 0 }, { size: P.row, variant: `line`, icon: `lightning-helix`, text: j(`ui.tl.goRealm`) }, () => Ee(`canhGioi`)));
    }
    if (w2) return;
    if (E2) {
      let e3 = $(r2, 21), t4 = $(r2, 5), n3 = M2.add(new kt(r2, T2 ? { dir: `col`, align: `stretch`, gap: t4 } : {}, [[`vo`, j(`ui.gv.dp.voNow`), `flame`], [`van`, j(`ui.gv.dp.vanIn`, { t: qe(s(i3)) }), `hourglass`]], g2, (e4) => {
        g2 = e4, We2();
      }, T2 ? { fit: { px: Jr(r2, 8.6), h: e3, pad: $(r2, 6), gap: $(r2, 3), icon: $(r2, 11) } } : D2 ? { size: `sm`, scroll: true } : C2 ? { wrap: true, fit: { px: Jr(r2, 12.8), h: 30, pad: 8, gap: 4, icon: 17 } } : void 0));
      if (T2) for (let e4 of n3.kids) e4.tapFloor = false, e4.tapMin = 26;
    } else M2.add(new vt(r2, {}, { variant: `seg`, items: [[`vo`, j(`ui.gv.dp.voNow`), { icon: `flame` }], [`van`, j(`ui.gv.dp.vanIn`, { t: qe(s(i3)) }), { icon: `hourglass` }]], value: g2 }, (e3) => {
      g2 = e3, We2();
    }));
    hi(r2, M2, o3, me2);
    let O3 = f2().pity;
    M2.add(new fn(r2)).set(Math.min(O3, 12), 12, O3 >= 12 ? j(`ui.gv.dp.pityNow`) : j(`ui.gv.dp.pity`, { n: 13 - O3 }));
  }
  function We2() {
    let i3 = Me.sec, s2 = Nn(i3), u3 = s2[p2], d2 = u3.b ? `${p2}|${u3.b.at}` : `${p2}`;
    d2 !== y2 && (y2 = d2, u3.b && (m2 = u3.b.line));
    let h2 = s2[p2], _2 = I.realm ?? 0, O3 = f2(), k2 = w.map((e2) => [F(Gn(e2)), Ar(e2), zn(e2)]);
    e(() => {
      !C2 && we2(`lines`, X(m2, _2, O3.lv, k2, F(`thanhTamThao`), O3.dl, O3.store)) && Fe2(), we2(`furs`, X(s2.map((e3) => [e3.st, e3.b?.at]), p2)) && Ie2(s2), C2 && we2(`stage`, X(h2.st, h2.b?.at, p2, m2, _2, O3.lv, w.map((e3) => [Un(e3), lr(e3)]))) && Be2(s2), C2 && we2(`top`, X(m2, O3.dl[m2], _2, O3.lv, k2, Tn().length > 0)) && Ve2(), s2.forEach((e3, t3) => {
        let n3 = ve2[t3];
        n3?.ring && e3.b && (n3.ring.set((i3 - e3.b.at) / Math.max(1, e3.b.ends - e3.b.at)), n3.time && (n3.time.text = De(ke(e3.b.ends, i3))));
      }), we2(`head`, X(m2, O3.dl[m2], _2, O3.store[m2])) && He2(), we2(`body`, X(h2.st, p2, h2.b?.at, m2, v2, g2, O3.pity, O3.dl, _2, O3.lv, [Gn(m2), `thanhTamThao`, v2].map((e3) => e3 ? F(e3) : 0), l2.on, h2.st === `done` ? O3.store : 0)) && Ue2(h2, s2);
      let e2 = br(Tn().length), u4 = e2 === `left` && !P.narrow && !b2();
      if (!C2 && we2(`total`, X(e2, O3.dl, _2, u4 && [Ce2.furs, Ce2.head, Ce2.body, Math.round(n2.bodyMax() / 8)]))) {
        le2.clear(), fe2.clear();
        let t3 = (e3) => {
          let t4 = e3 === `left` ? le2 : fe2;
          return gi(r2, t4, () => e3 === `left` ? re2 : b2() || x2 ? n2.inner() : n2.inner() - re2 - (a2 ? 8 : 12)), t4;
        };
        if (u4) {
          let e3 = t3(`right`);
          e3.measure(), e3.mh > Hr(n2, fe2) && (fe2.clear(), t3(`left`));
        } else if (e2) t3(e2);
        else if (P.narrow && Tn().length) {
          let e3 = le2.add(new W(r2, { dir: `row`, pad: [8, 0, 0, 0] })).add(new J(r2, {}, { size: P.row, variant: `line`, icon: `lo-dan`, text: j(`ui.gv.dp.total`) }, () => Pr(n2.scene, ft(e3), (e4, t4, n3, r3) => gi(n3, e4, () => r3), { width: 320, place: `side` })));
        }
      }
      if (!a2 && !E2 && !b2()) {
        ie2.measure(), ae2.measure(), ee2?.measure();
        let e3 = Math.max(0, Math.min(240, Math.floor(ee2 ? Hr(n2, ee2) - (ee2.mh - xe2) : ie2.mh - (ae2.mh - xe2))));
        Math.abs(e3 - be2) >= 8 && (be2 = e3, Ie2(s2), Ce2.furs = X(s2.map((e4) => [e4.st, e4.b?.at]), p2));
      }
      let d3 = s2.filter((e3) => e3.st === `done`).length, f3 = Or(i3), y3 = Xn(m2, v2), A2 = ar(m2, v2), te3 = c(O3, m2), ne3 = d3 > 1 ? j(`ui.gv.dp.takeN`, { n: d3 }) : j(`ui.gv.dp.take`), oe2 = X(h2.st, h2.b?.fire, h2.b?.line, d3, f3, y3, A2, te3, o2.on), se3 = (e3, t3) => {
        e3.add(new W(t3, { grow: 1 }));
        let r3 = { variant: `gold`, ...a2 ? { dims: { h: 36, minW: 120, pad: [0, 16] }, px: Wt(t3, 15) } : C2 ? { dims: { h: 43, minW: 212 }, px: Jr(t3, 18), iconSize: 24 } : T2 ? { dims: { h: $(t3, 44), minW: $(t3, 120) }, px: Jr(t3, 15), iconSize: $(t3, 24) } : !D2 && { dims: { minW: 172 } } };
        if (h2.st === `lock`) e3.add(new J(t3, {}, { size: P.ctl, variant: `line`, icon: `gia-vien`, text: j(`ui.gv.dp.upDan`) }, () => Pe(`dongPhu`, `danPhong`)));
        else if (h2.st === `busy`) {
          if (h2.b?.fire === `van`) {
            let r4 = e3.add(new J(t3, {}, { size: P.ctl, variant: `line`, icon: `tam-muoi-hoa-phu`, busy: o2.at(`tm`), text: j(`ui.gv.dp.tm`) }, () => Tt(n2.scene, ft(r4), { title: j(`ui.gv.dp.tmTitle`), icon: `tam-muoi-hoa-phu`, price: f3.price, cur: f3.pay, have: f3.have, confirmLabel: j(`ui.gv.dp.tmGo`), body: (e4, t4, n3, r5) => {
              e4.add(Jn(t4, f3.bound ? j(`ui.gv.dp.tmBound`, { n: Math.max(0, 5 - f3.tk) }) : j(`ui.gv.dp.tmMore`), `muted`, `xs`, { w: r5 }));
            }, onconfirm: () => je2(f3.pay) })));
            r4.add(new Dt(t3, {}, { amount: f3.price, cur: f3.pay, size: `sm`, have: f3.have }));
          }
          d3 && e3.add(new J(t3, {}, { size: P.ctl, ...r3, icon: `dan-thien-cuong`, busy: o2.at(`take`), text: ne3 }, Ae2));
        } else if (h2.st === `done`) e3.add(new J(t3, {}, { size: P.ctl, ...r3, icon: $n[h2.b.line], busy: o2.at(`take`), text: ne3 }, Ae2));
        else if (d3 && e3.add(new J(t3, {}, { size: P.ctl, variant: `line`, icon: `dan-thien-cuong`, busy: o2.at(`take`), text: ne3 }, Ae2)), te3) e3.add(new J(t3, {}, { size: P.ctl, ...r3, icon: `gia-vien`, text: j(`ui.gv.tab.dongPhu`) }, () => Pe(`dongPhu`)));
        else {
          let n3 = e3.add(new J(t3, {}, { size: P.ctl, ...r3, icon: `lo-dan`, busy: o2.at(`brew`), disabled: !!A2, reason: A2, text: y3 >= 2 ? j(`ui.gv.dp.brewN`, { n: y3 }) : j(`ui.gv.dp.brew`) }, () => Ne2(n3)));
        }
        if (S2) for (let n3 of e3.kids) n3 instanceof J && n3.variant === `gold` && (qr(n3, C2 ? 43 : $(t3, 44)), T2 && (n3.lay.grow = 1, e3.kids[0].lay.grow = 0));
      };
      S2 ? (t2.setFoot(``, null), we2(`foot`, oe2) && (pe2.clear(), se3(pe2, r2))) : t2.setFoot(oe2, se3);
    });
  }
  t2.watch(() => {
    let t3 = z.lo;
    t3 >= 0 && (p2 = t3, e(() => {
      z.lo = -1;
    })), I.gv, I.realm, I.inventory, Me.sec, l2.on, o2.on, We2();
  });
}
var Ei = class extends W {
  bar;
  s;
  names = [];
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `row`, align: `start`, ...t2 }), this.s = r2;
    let i2 = de.length, a2 = p(n2), o2 = de[a2], s2 = de[a2 + 1], c2 = !P.narrow && !P.short;
    this.bar = this.add(new un(e2, { abs: { x: 0, y: 0 }, h: c2 ? 8 : 6 }, { value: (a2 + (s2 === void 0 ? 0 : (n2 - o2) / (s2 - o2))) / (i2 - 1), color: B.jade500 })), de.forEach((t3, n3) => {
      let i3 = this.add(new W(e2, { dir: `col`, align: `center`, gap: 2, grow: 1, basis0: true })), o3 = n3 <= a2, s3 = i3.add(new H(e2, { w: r2, h: r2, dir: `row`, align: `center`, justify: `center` }, `ps-seal-${o3}-${r2}`, { r: G.pill, fill: o3 ? B.jade500 : `#c9d1dd`, drop: [[1.5, 0, V(0.16)]] }));
      if (c2 && s3.add(new q(e2, Math.round(r2 * 0.6), `gia-cu`, `#ffffff`)), i3.add(new U(e2, {}, { px: c2 ? Lt(e2, 15) : P.narrow && !P.short ? Z(e2, 8.9) : e2.fs(`xs`), weight: 800, color: n3 === a2 ? B.jade700 : o3 ? K.title : K.body }, N(t3))), c2) {
        let t4 = i3.add(new Jt(e2, { maxW: r2 }, { px: Lt(e2, 13), weight: n3 === a2 ? 800 : 600, color: n3 === a2 ? B.jade700 : K.body, align: `center` }, j(`ui.gvPs.${n3}`), 1.2));
        t4.fit = 0.85, this.names.push(t4);
      }
    });
  }
  arrange(e2, t2, n2, r2) {
    let i2 = n2 / de.length, a2 = this.bar.lay.h ?? 6, o2 = Math.max(1, Math.floor(i2) - 2);
    for (let e3 of this.names) e3.lay.maxW !== o2 && (e3.lay.maxW = o2, e3.measure());
    this.bar.lay.abs = { x: i2 / 2, y: this.s / 2 - a2 / 2 }, this.bar.lay.w = n2 - i2, this.bar.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Di = { 1: { r: G.lg, fill: [[0, `#f5fbf1`], [1, `#dcefd2`]], drop: [[1, 0, V(0.12)], [2, 5, V(0.07)]] }, 2: { r: G.lg, fill: [[0, `#f2f8ff`], [1, `#d8e9fb`]], drop: [[1, 0, V(0.12)], [2, 5, V(0.07)]] }, 3: { r: G.lg, fill: [[0, `#f8f2ff`], [1, `#e4d7f8`]], drop: [[1, 0, V(0.12)], [2, 5, V(0.07)]] }, 4: { r: G.lg, fill: [[0, `#fff8ec`], [1, `#f7e2c0`]], drop: [[1, 0, V(0.12)], [2, 5, V(0.07)]] } }, Oi = { 1: B.ink500, 2: B.blue500, 3: `#8a4fd1`, 4: `#d07a12` };
function ki(e2, t2, n2 = false) {
  let r2 = e2.root, i2 = e2.add(new H(r2, { dir: `col`, align: `center`, gap: 2, pad: [8, 6, 8, 6] }, `gc-face-${t2.tier}`, Di[t2.tier] ?? Di[1]));
  i2.add(new tn(r2, { w: 58, h: 56 }, he(`prop/${t2.art}`), { pos: [0.5, 1] }));
  let a2 = (e3, t3) => P.narrow ? Wt(r2, t3) : Lt(r2, e3);
  return i2.add(new Jt(r2, { maxWPct: 1 }, { px: a2(16, 12), weight: 800, color: K.title, align: `center` }, L.giaCu(t2.id), 1.15)), n2 && i2.add(new U(r2, {}, { px: a2(13, 10), weight: 700, color: Oi[t2.tier] ?? K.sub }, j(`ui.gc.tier.` + t2.tier))), i2;
}
function Ai(e2) {
  let { w: t2, r: n2, host: r2 } = e2, a2 = P.narrow, o2 = P.short, s2 = a2 || P.dev === `tablet`, c2 = a2 && !o2, u2 = e2.pending(), d2 = e2.pending(), f2 = e2.pending(), m2 = e2.pending(), h2 = e2.pending(), g2 = `themes`, _2 = Cn(), v2 = r2.add(new W(n2, { dir: `col`, align: `stretch`, gap: o2 ? 6 : 10 })), y2 = v2.add(new W(n2, { dir: `col`, align: `stretch`, gap: 4 })), b2 = v2.add(new W(n2, { dir: `col`, align: `stretch` })), x2 = v2.add(new W(n2, { dir: `col`, align: `stretch` })), C2 = /* @__PURE__ */ new Map(), w2 = x2, T2 = o2 ? 200 : 243, E2 = o2 ? 8 : a2 ? 12 : 24, k2 = c2 || t2.inner() - T2 - E2 < 400, A2 = () => k2 ? t2.inner() : t2.inner() - T2 - E2, ee2 = (e3) => h2.run(() => R(`gvTheme`, { id: e3 }), { key: e3, until: () => Cn() === e3 }), ne2 = (e3) => {
    ot(), e3 === `seal` ? z.tab = `duocHoi` : Fe(`home`);
  };
  function re2(e3, t3) {
    y2.clear();
    let r3 = p(e3), i2 = de[r3 + 1], s3 = l(e3), u3 = !a2 && !o2, d3 = y2.add(new W(n2, { dir: `row`, align: `center`, gap: o2 ? 10 : 14 })), f3 = d3.add(new W(n2, { dir: o2 ? `row` : `col`, align: `center`, gap: o2 ? 6 : 2, shrink: 0 })), m3 = a2 && !o2;
    f3.add(new U(n2, {}, { px: m3 ? Z(n2, 24) : n2.fs(o2 ? `xl` : `x2`), weight: 900, color: K.title }, N(e3))), o2 || f3.add(new U(n2, {}, { px: m3 ? Z(n2, 8.9) : n2.fs(`xs`), weight: 600, color: K.body }, j(`ui.gc.psShort`)));
    let h3 = f3.add(new H(n2, { dir: `row`, align: `center`, gap: 4, pad: u3 ? [4, 12, 4, 6] : [2, 8, 2, 4] }, `gc-ps-tier`, { r: G.pill, fill: B.jade600 }));
    m3 || h3.add(new q(n2, u3 ? 20 : 14, `gia-cu`)), h3.add(new U(n2, {}, { px: u3 ? Z(n2, 16) : m3 ? Z(n2, 9.7) : n2.fs(`xs`), weight: 800, color: `#ffffff` }, j(`ui.gvPs.${r3}`)));
    let g3 = new W(n2, { dir: `col`, align: `stretch`, gap: u3 ? 6 : 3, grow: 1, shrink: 1 });
    g3.add(new Ei(n2, {}, e3, o2 ? 12 : u3 ? 30 : 16)), i2 !== void 0 && g3.add(new W(n2, { dir: `row`, justify: u3 ? `center` : `start` })).add(new U(n2, {}, { px: u3 ? Lt(n2, 14) : m3 ? Z(n2, 8.9) : n2.fs(`xs`), weight: 700, color: u3 ? K.title : B.jade700 }, j(`ui.gc.nextLeft`, { n: N(i2 - e3), tier: j(`ui.gvPs.${r3 + 1}`) })));
    let _3 = new W(n2, { dir: `col`, align: c2 ? `stretch` : u3 ? `center` : `end`, gap: 2, ...c2 ? { grow: 1, shrink: 1 } : { shrink: 0 } }), v3 = new Mt(n2, { shrink: 0 }, j(`ui.gc.psHelp`), Rn(), u3 ? 28 : 24);
    u3 && _3.add(v3), _3.add(new U(n2, {}, { px: u3 ? Lt(n2, 14) : m3 ? Z(n2, 9.9) : n2.fs(`xs`), weight: 700, color: K.title }, j(`ui.gc.fx`, { a: rn(s3.maxHpPct ?? 0) }))), _3.add(new U(n2, {}, { px: u3 ? Lt(n2, 14) : m3 ? Z(n2, 9.5) : n2.fs(`xs`), weight: u3 ? 700 : 500, color: u3 ? K.title : K.body }, j(`ui.gc.slots`, { n: t3 }))), c2 ? (d3.add(_3), d3.add(v3), y2.add(g3)) : (d3.add(g3), d3.add(_3), u3 || d3.add(v3));
  }
  let ie2 = (e3) => [[`themes`, j(`ui.gc.themeTab`), `gia-vien`], [`kho`, e3 ? `${j(`ui.gc.kho`)} ${N(e3)}` : j(`ui.gc.kho`), `gia-cu`], [`craft`, j(`ui.gc.craft`), `anvil-impact`]], oe2 = null, ce2 = (e3) => {
    b2.clear(), oe2 = b2.add(new kt(n2, {}, ie2(e3), g2, (e4) => {
      g2 = e4, ve2();
    }, { size: `md`, wrap: c2 }));
  };
  function ue2(e3, t3) {
    if (Cn() === t3.id) {
      e3.add(pn(n2, {}, { text: j(`ui.gc.themeOn`), tone: `success`, icon: `check-mark` }));
      return;
    }
    let r3 = rr(t3.id), i2 = P.ctl, s3 = !a2 && !o2, c3 = { size: i2, variant: `gold`, skin: Et, ink: B.navy900, ...s3 && { dims: { minW: 143 } } };
    if (gr(t3.id)) e3.add(new J(n2, {}, { ...c3, busy: h2.at(t3.id), text: j(`ui.gc.themeUse`) }, () => ee2(t3.id)));
    else if (r3) e3.add(new J(n2, {}, { ...c3, text: j(`ui.item.use`) }, () => R(`useItem`, { uid: r3.uid })));
    else {
      let r4 = e3.add(new J(n2, {}, { ...c3, icon: t3.src.by === `seal` ? `duoc-hoi` : `treasure-pavilion`, text: j(cr(t3)) }, () => ne2(t3.src.by))), i3 = er(t3);
      i3 && r4.add(new Dt(n2, {}, { ...i3, size: s3 ? `md` : `sm` }));
    }
  }
  function fe2(e3, t3) {
    let r3 = O(t3.id), i2 = !a2 && !o2, s3 = i2 ? Z(n2, 11.5) : n2.fs(`xs`);
    if (e3.add(new U(n2, {}, { px: s3, weight: 600, color: K.body }, `${j(`ui.gc.tier.` + t3.tier)}${r3 ? ` · +${N(r3)}` : ``}`)), Cn() === t3.id) {
      e3.add(new W(n2, { dir: `row`, justify: `end` })).add(new U(n2, {}, { px: s3, weight: 800, color: B.jade700 }, `${j(`ui.gc.themeOn`)} ✓`));
      return;
    }
    if (gr(t3.id)) {
      e3.add(new U(n2, {}, { px: s3, weight: 700, color: K.up }, j(`ui.gc.have`)));
      return;
    }
    if (rr(t3.id)) {
      e3.add(new U(n2, {}, { px: s3, weight: 700, color: K.up }, j(`ui.gc.tokShort`)));
      return;
    }
    let c3 = er(t3);
    if (!c3) return;
    if (k2) {
      e3.add(new W(n2, { dir: `row` })).add(new H(n2, { dir: `row`, align: `center`, gap: 3, pad: [1, 6, 1, 6], shrink: 1 }, `gc-src-pill`, { ...Nt, r: G.pill })).add(new Dt(n2, {}, { ...c3, size: `sm`, label: void 0, ...a2 && !o2 && { px: Z(n2, 10) } }));
      return;
    }
    let l2 = e3.add(new $t(n2, {}, 3, 0));
    i2 && l2.add(new U(n2, {}, { px: Z(n2, 11), weight: 700, color: K.title }, j(cr(t3)))), l2.add(new Dt(n2, {}, { ...c3, size: `sm`, label: void 0, ...i2 && { px: Z(n2, 14) } }));
  }
  function pe2() {
    let e3 = le.find((e4) => e4.id === _2) ?? le[0], i2 = w2.add(new W(n2, { dir: k2 ? `col` : `row`, align: k2 ? `stretch` : `start`, gap: E2 })), s3 = i2.add(new Gt(n2, k2 ? {} : { grow: 1, shrink: 1 }, { url: he(`art/gv-theme-${e3.id}`), minH: o2 ? 150 : 200, pad: o2 ? [8, 12, 8, 0] : [12, 12, 10, 0], align: `stretch`, crisp: G.lg })), l2 = () => {
      let e4 = 0;
      for (let t3 of r2.parent?.kids ?? []) {
        if (t3 === r2) break;
        t3.shown && (e4 += t3.mh);
      }
      return e4;
    };
    s3.fill = () => k2 ? Math.min(A2() / 1.6, 400) : t2.bodyMax() - l2() - y2.mh - b2.mh - 2 * (v2.lay.gap ?? 0) - (o2 ? 0 : 28);
    let u3 = s3.content.add(new W(n2, { dir: `row`, align: `end`, gap: 10 })), d3 = u3.add(Lr(n2, { dir: `col`, align: `start`, gap: 2, shrink: 1, pad: o2 ? [4, 18, 4, 10] : [8, 28, 8, 16] }));
    u3.add(new W(n2, { grow: 1 }));
    let f3 = !a2 && !o2;
    d3.add(new U(n2, {}, { px: f3 ? Z(n2, 17.5) : n2.fs(`xl`), weight: 900, color: `#ffffff` }, L.gvTheme(e3.id)));
    let p2 = O(e3.id);
    if (d3.add(new U(n2, {}, { px: f3 ? Z(n2, 14) : n2.fs(o2 ? `sm` : `md`), weight: 700, color: `#ffffff` }, j(`ui.gc.tier.` + e3.tier) + (p2 ? ` · ${j(`ui.gc.psPlus`, { n: p2 })}` : ``))), e3.map) {
      let e4 = d3.add(pn(n2, { pad: [2, 0, 0, 0] }, { text: j(`ui.gc.ownMap`), tone: `accent`, icon: `scroll-quill` }));
      e4.onTap(() => at(t2.scene, ft(e4), j(`ui.gc.themeMapNote`)));
    }
    ue2(u3.add(new W(n2, { dir: `row`, align: `end`, shrink: 0, pad: [0, 0, o2 ? 0 : 2, 0] })), e3);
    let m3 = k2 ? i2.add(new Rt(n2, {}, { cols: c2 ? 2 : 3, gap: 8, width: () => t2.inner() })) : i2.add(new W(n2, { dir: `col`, align: `stretch`, gap: o2 ? 4 : 6, w: T2, shrink: 0 }));
    if (!k2) for (let e4 of [s3, m3]) t2.body.hold(e4);
    for (let e4 of le) {
      let t3 = !k2 && !o2, r3 = m3.add(new gn(n2, t3 ? { pad: [6, 8, 6, 10] } : {}, { variant: `tile`, pick: true, selected: e4.id === _2 }, () => {
        _2 !== e4.id && (_2 = e4.id, ve2());
      })).body.add(new W(n2, { dir: `row`, align: `center`, gap: t3 ? 12 : 8 })), i3 = o2 ? 56 : k2 ? 72 : 82;
      r3.add(new Tr(n2, { shrink: 0 }, he(`art/gv-theme-${e4.id}`), { width: () => i3, ratio: 1.6, r: 4 }));
      let a3 = r3.add(new W(n2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1 }));
      a3.add(t3 ? new Jt(n2, {}, { px: Z(n2, 13), weight: 800, color: K.title }, L.gvTheme(e4.id), 1.2) : Y(n2, L.gvTheme(e4.id), { fs: `sm`, w: 800, wrap: true })), fe2(a3, e4);
    }
  }
  function me2() {
    let e3 = I.gv.gc ?? {}, r3 = te.filter((t3) => (e3[t3.id] ?? 0) > 0), i2 = Mn();
    if (!r3.length) {
      let e4 = w2.add(new W(n2, { dir: `row`, align: `center`, gap: 8, pad: [6, 0] }));
      e4.add(Y(n2, j(`ui.gc.khoEmpty`), { fs: `sm`, c: K.body, wrap: true, lay: { grow: 1, shrink: 1 } })), e4.add(new J(n2, { shrink: 0 }, { size: P.row, variant: `line`, icon: `anvil-impact`, text: j(`ui.gc.craft`) }, () => {
        g2 = `craft`, ve2();
      }));
      return;
    }
    if (!o2) {
      if (jt(w2, `${j(`ui.gc.kho`)} · ${j(`ui.gc.khoN`, { n: N(r3.reduce((t3, n3) => t3 + (e3[n3.id] ?? 0), 0)) })}`), a2) {
        let t3 = w2.add(new W(n2, { dir: `col`, align: `stretch`, gap: 6 }));
        for (let a3 of r3) {
          let r4 = t3.add(new H(n2, { dir: `row`, align: `center`, gap: 10, pad: [5, 12, 5, 8] }, `gc-face-${a3.tier}`, Di[a3.tier] ?? Di[1]));
          r4.add(new tn(n2, { w: zt(46, n2), h: zt(44, n2), shrink: 0 }, he(`prop/${a3.art}`), { pos: [0.5, 1] }));
          let o4 = r4.add(new W(n2, { dir: `col`, align: `start`, gap: 1, grow: 1, shrink: 1 }));
          o4.add(new U(n2, {}, { px: Wt(n2, 15), weight: 800, color: K.title }, L.giaCu(a3.id))), o4.add(new U(n2, {}, { px: Wt(n2, 11.5), weight: 700, color: Oi[a3.tier] ?? K.sub }, `${j(`ui.gc.tier.` + a3.tier)} · ${j(`ui.gc.psPlus`, { n: D[a3.tier] })}`));
          let s4 = o4.add(new W(n2, { dir: `row`, align: `center`, gap: 4 }));
          s4.add(new q(n2, zt(13, n2), `gia-cu`)), s4.add(new U(n2, {}, { px: Wt(n2, 11.5), weight: 600, color: K.sub }, j(`ui.gc.placed`, { n: i2.get(a3.id) ?? 0 }))), r4.add(new U(n2, { shrink: 0 }, { px: Wt(n2, 17), weight: 900, color: `#ffffff`, halo: B.navy900, stroke: 3, shadowY: 0 }, `×${e3[a3.id] ?? 0}`)), vn(r4, L.giaCu(a3.id), j(`ui.gc.slotTip`, { tier: j(`ui.gc.tier.` + a3.tier), n: D[a3.tier], k: i2.get(a3.id) ?? 0 }));
        }
        return;
      }
      let o3 = w2.add(new Rt(n2, {}, { cols: 5, gap: 8, rowGap: 8, width: () => t2.inner() }));
      for (let t3 of r3) {
        let r4 = ki(o3, t3);
        r4.add(new U(n2, { abs: { r: 6, y: 4 } }, { px: Lt(n2, 16), weight: 900, color: `#ffffff`, halo: B.navy900, stroke: 3, shadowY: 0 }, `×${e3[t3.id] ?? 0}`)), r4.add(new U(n2, {}, { px: Lt(n2, 13), weight: 600, color: K.sub }, j(`ui.gc.placed`, { n: i2.get(t3.id) ?? 0 }))), vn(r4, L.giaCu(t3.id), j(`ui.gc.slotTip`, { tier: j(`ui.gc.tier.` + t3.tier), n: D[t3.tier], k: i2.get(t3.id) ?? 0 }));
      }
      return;
    }
    let s3 = w2.add(new $t(n2, { pad: [6, 0] }, 6, 6));
    for (let t3 of r3) {
      let r4 = s3.add(new st(n2, {}, o2 ? 44 : 52));
      sr(r4, he(`prop/${t3.art}`), 0.82), r4.count = String(e3[t3.id] ?? 0), vn(r4, L.giaCu(t3.id), j(`ui.gc.slotTip`, { tier: j(`ui.gc.tier.` + t3.tier), n: D[t3.tier], k: i2.get(t3.id) ?? 0 }));
    }
  }
  function ge2() {
    let e3 = new Map(Pn.map((e4) => [e4.id, kn(e4)])), r3 = Nr(e3.values()), c3 = En(), l2 = I.linhThach ?? 0;
    if (r3) {
      let e4 = Zn[r3], t3 = w2.add(new Sr(n2, { dir: `row`, align: `center`, gap: 6, pad: [6, 0, 2, 0] }, `bottom`, B.gold500));
      t3.add(new Xt(n2, dr[r3], 18)), t3.add(Y(n2, j(`ui.gc.lackAll.${r3}`), { fs: `xs`, w: 700, c: K.body, wrap: true, lay: { shrink: 1 } })), t3.add(new J(n2, { shrink: 0 }, { size: P.row, variant: `line`, icon: e4.icon, busy: m2.at(``), text: j(e4.label) }, () => In(r3, m2, ``)));
    }
    if (!o2) {
      let o3 = w2.add(new Rt(n2, {}, { cols: a2 ? 3 : 5, gap: 8, rowGap: 8, width: () => t2.inner() }));
      for (let a3 of Pn) {
        let s3 = ki(o3, a3, true);
        if (s3.add(new U(n2, {}, { px: Lt(n2, 13), weight: 600, color: K.sub }, j(`ui.gc.psPlus`, { n: D[a3.tier] }))), a3.src.by !== `craft`) {
          s3.add(new W(n2, { abs: { r: 6, y: 6 } })).add(new q(n2, 22, `padlock`)), s3.add(new W(n2, { grow: 1 })), s3.add(new J(n2, {}, { size: P.row, variant: `line`, icon: `duoc-hoi`, text: j(`ui.gc.toShop`), ...P.short && { px: Lt(n2, 14) } }, () => z.tab = `duocHoi`));
          continue;
        }
        let d4 = a3.src, f4 = e3.get(a3.id) ?? null, p3 = s3.add(new W(n2, { dir: `col`, align: `center`, gap: 2 }));
        p3.add(new wt(n2, {}, { glyph: `herbs-bundle`, label: j(`ui.exchange.herbs`), have: c3, need: d4.herbs, compact: true })), p3.add(new wt(n2, {}, { item: se, have: F(se), need: d4.moc, compact: true })), d4.ngu && p3.add(new wt(n2, {}, { item: ae, have: F(ae), need: d4.ngu, compact: true })), d4.camLy && p3.add(new wt(n2, {}, { item: i, have: F(i), need: d4.camLy, compact: true })), s3.add(new Dt(n2, {}, { amount: xr(a3), short: true, size: `sm`, have: l2 })), s3.add(new W(n2, { grow: 1 }));
        let h4 = !f4, g4;
        g4 = s3.add(new J(n2, {}, { size: P.row, variant: h4 ? `gold` : `line`, icon: h4 ? `anvil-impact` : `compass`, busy: h4 ? u2.at(a3.id) : m2.at(a3.id), text: j(h4 ? `ui.gc.make` : `ui.kit.goFind`), dims: { minW: 110 }, ...P.short && { dims: { h: 34, minW: 110 }, px: Lt(n2, 16) } }, () => {
          if (f4) f4.k === r3 ? (_r(g4), at(t2.scene, ft(g4), f4.why)) : In(f4.k, m2, a3.id);
          else {
            let e4 = I.gv?.gc?.[a3.id] ?? 0;
            u2.run(() => R(`gvCraft`, { id: a3.id, n: 1 }), { key: a3.id, until: () => (I.gv?.gc?.[a3.id] ?? 0) > e4 });
          }
        }));
      }
      return;
    }
    let d3 = w2.add(new W(n2, { dir: `col`, align: `stretch` })), f3 = (i2) => {
      let a3 = e3.get(i2.id) ?? null, o3;
      return o3 = a3 && a3.k === r3 ? new J(n2, {}, { size: P.row, variant: `gold`, text: j(`ui.gc.make`) }, () => {
        _r(o3), at(t2.scene, ft(o3), a3.why);
      }) : a3 ? new J(n2, {}, { size: P.row, variant: `line`, icon: `compass`, busy: m2.at(i2.id), text: j(`ui.kit.goFind`) }, () => In(a3.k, m2, i2.id)) : new J(n2, {}, { size: P.row, variant: `gold`, busy: u2.at(i2.id), text: j(`ui.gc.make`) }, () => {
        let e4 = I.gv?.gc?.[i2.id] ?? 0;
        u2.run(() => R(`gvCraft`, { id: i2.id, n: 1 }), { key: i2.id, until: () => (I.gv?.gc?.[i2.id] ?? 0) > e4 });
      }), o3;
    }, p2 = [];
    Pn.forEach((e4, t3) => {
      if (e4.src.by !== `craft`) return;
      let r4 = e4.src, a3 = new st(n2, {}, o2 ? 40 : 46);
      sr(a3, he(`prop/${e4.art}`), 0.82);
      let u3 = new W(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 });
      u3.add(Y(n2, L.giaCu(e4.id), { fs: `sm`, w: 700 })), u3.add(Y(n2, `${j(`ui.gc.tier.` + e4.tier)} · ${j(`ui.gc.psPlus`, { n: D[e4.tier] })}`, { fs: `xs`, c: K.body }));
      let m3 = r4.ngu ? new wt(n2, {}, { item: ae, have: F(ae), need: r4.ngu, compact: true }) : r4.camLy ? new wt(n2, {}, { item: i, have: F(i), need: r4.camLy, compact: true }) : null, h4 = new wt(n2, {}, { glyph: `herbs-bundle`, label: j(`ui.exchange.herbs`), have: c3, need: r4.herbs, compact: true }), g4 = new wt(n2, {}, { item: se, have: F(se), need: r4.moc, compact: true }), _3 = new W(n2, { dir: `row`, align: `center`, justify: `end` });
      _3.add(new Dt(n2, {}, { amount: xr(e4), short: true, size: `sm`, have: l2 }));
      let v3 = f3(e4), y3 = s2 ? null : new W(n2, { dir: `row`, justify: `end`, shrink: 0 });
      y3?.add(v3);
      let b3 = d3.add(new Sr(n2, { dir: s2 ? `col` : `row`, align: s2 ? `stretch` : `center`, gap: s2 ? 4 : 8, pad: [6, 0] }, t3 ? `top` : ``, B.gold500));
      if (p2.push({ cells: [m3, h4, g4, _3], nm: u3, btn: v3, btnBox: y3 }), s2) {
        let e5 = b3.add(new W(n2, { dir: `row`, align: `center`, gap: 8 }));
        e5.add(a3), e5.add(u3), e5.add(v3);
        let t4 = b3.add(new W(n2, { dir: `row`, gap: 8 }));
        t4.add(new W(n2, { w: a3.px, shrink: 0 }));
        let r5 = t4.add(new $t(n2, { grow: 1, shrink: 1 }, 4, 4));
        for (let e6 of [h4, g4, m3, _3]) e6 && r5.add(e6);
      } else {
        b3.add(a3), b3.add(u3);
        for (let e5 of [m3, h4, g4, _3]) e5 && b3.add(e5);
        b3.add(y3);
      }
    });
    let h3 = w2.add(new $t(n2, {}, 8, 8));
    if (h3.add(Y(n2, j(`ui.gc.more`), { fs: `xs`, c: K.body, wrap: true })), h3.add(new J(n2, {}, { size: P.row, variant: `line`, icon: `duoc-hoi`, text: j(`ui.gc.toShop`), ...P.short && { px: Lt(n2, 14) } }, () => z.tab = `duocHoi`)), s2) return;
    let g3 = [0, 0, 0, 0, 0];
    for (let e4 of p2) e4.cells.forEach((e5, t3) => {
      e5 && (e5.measure(), g3[t3] = Math.max(g3[t3], e5.mw));
    }), e4.btn.measure(), g3[4] = Math.max(g3[4], e4.btn.mw);
    for (let e4 of p2) e4.cells.forEach((e5, t3) => {
      e5 && (e5.lay.w = g3[t3]);
    }), e4.btnBox.lay.w = g3[4];
  }
  let _e2 = {}, M2 = (e3, t3) => _e2[e3] !== t3 && (_e2[e3] = t3, true);
  function ve2() {
    let r3 = I.gv, s3 = r3.ps ?? 0, c3 = Cn(), l2 = [F(se), F(ae), F(i), En(), Qr(I.linhThach ?? 0, ...Pn.map(xr))], p2 = Re(), v3 = r3.ex ?? 0, y3 = S[v3], b3 = Ue.wallet.ngoc, T3 = r3.gc ?? {}, E3 = [...Mn()], D2 = te.reduce((e3, t3) => e3 + (T3[t3.id] ?? 0), 0);
    M2(`ps`, X(s3, p2)) && re2(s3, p2), M2(`tabs`, X(D2)) && ce2(D2), oe2.value = g2;
    let O2 = g2 === `themes` ? X(_2, c3, r3.th, le.map((e3) => !!rr(e3.id)), l2, h2.on) : g2 === `kho` ? X(T3, E3) : X(l2, T3, u2.on, m2.on), k3 = C2.get(g2);
    k3 || (k3 = { node: x2.add(new W(n2, { dir: `col`, align: `stretch`, gap: o2 ? 6 : 10 })), sig: `` }, C2.set(g2, k3));
    for (let [e3, t3] of C2) t3.node.shown = e3 === g2;
    k3.sig !== O2 && (k3.sig = O2, w2 = k3.node, w2.clear(), (g2 === `themes` ? pe2 : g2 === `kho` ? me2 : ge2)()), e2.setFoot(X(v3, y3, b3, f2.on, d2.on), (e3, r4) => {
      let i2 = Q(n2, a2 ? 44 : 35);
      if (v3 < 2 && y3) {
        let s5 = e3.add(new J(r4, {}, { size: P.ctl, variant: `line`, busy: f2.on, text: j(`ui.gc.ex`), ink: B.navy900, ...!o2 && { px: Z(r4, a2 ? 11.5 : 14), dims: { h: i2, pad: [0, Q(n2, a2 ? 12 : 14)] } } }, () => Tt(t2.scene, ft(s5), { title: j(`ui.gc.ex`), icon: `gia-cu`, price: y3, cur: `ngoc`, have: b3, confirmLabel: j(`ui.gc.ex`), body: (e4, t3, n3, r5) => {
          e4.add(Y(t3, j(`ui.gc.exNote`, { n: 4, max: 2 }), { fs: `xs`, c: K.body, wrap: true, lay: { maxW: r5 } }));
        }, onconfirm: () => {
          ot();
          let e4 = v3;
          f2.run(() => R(`gvExpand`, {}), { until: () => (I.gv?.ex ?? 0) > e4 });
        } })));
        s5.add(new Dt(r4, {}, { amount: y3, cur: `ngoc`, size: `sm`, have: b3, ...!o2 && { px: Z(r4, a2 ? 11.5 : 14) } })), o2 || qr(s5, i2);
      }
      e3.add(new W(r4, { grow: 1 }));
      let s4 = e3.add(new J(r4, {}, { size: P.ctl, variant: `gold`, skin: Et, ink: B.navy900, icon: `gia-cu`, busy: d2.on, text: j(`ui.gc.edit`), ...!o2 && { px: Z(r4, a2 ? 14 : 15.5), iconSize: Q(n2, 24), dims: { h: i2, minW: Q(n2, a2 ? 140 : 131) } } }, () => {
        ze() && d2.run(() => R(`gvHome`, {}), { until: Ie, ms: 8e3 });
      }));
      o2 || qr(s4, i2);
    });
  }
  e2.watch(ve2);
}
var ji = { r: 0, fill: `#e4e9f0` }, Mi = { r: G.md, fill: [[0, `#f1f6fc`], [1, `#dfeaf6`]], drop: [[1, 0, V(0.08)], [2, 5, V(0.1)]] };
function Ni(e2) {
  let { w: t2, r: n2, host: r2 } = e2, i2 = P.narrow, a2 = P.short, o2 = e2.pending(), s2 = e2.pending(), c2 = Z(n2, a2 ? 12 : i2 ? 10 : 16), l2 = Z(n2, a2 ? 11 : i2 ? 8.5 : 15.5), d2 = Q(n2, a2 ? 28 : i2 ? 30 : 48), f2 = Z(n2, a2 ? 11 : i2 ? 9.3 : 17.5), p2 = Q(n2, i2 ? 17 : 24), h2 = Z(n2, a2 ? 11 : i2 ? 10 : 15), g2 = Q(n2, a2 ? 28 : i2 ? 40 : 35), v2 = r2.add(new W(n2, { dir: `col`, align: `stretch`, gap: 0 })), y2 = Gr(v2), b2 = v2.add(new W(n2, { dir: `col`, align: `stretch`, pad: [0, Q(n2, i2 ? 8 : 6)] })), x2 = v2.add(new W(n2, { dir: `row`, align: `center`, gap: Q(n2, i2 ? 8 : 14), pad: [Q(n2, i2 ? 14 : 18), Q(n2, i2 ? 10 : 6), Q(n2, i2 ? 10 : 12), Q(n2, i2 ? 10 : 6)] }));
  i2 && x2.add(new Xt(n2, `duoc-hoi`, Q(n2, 30))), x2.add(new U(n2, { shrink: 1 }, { px: Z(n2, a2 ? 12 : i2 ? 10.3 : 20), weight: 800, color: K.title }, j(`ui.gc.toShop`)));
  let S2 = x2.add(new Dt(n2, {}, { amount: 0, glyph: `bach-thao-lenh`, label: L.item(re), size: `lg`, px: Z(n2, i2 ? 9.3 : 18) })), C2 = () => Ut(t2.scene, ft(x2), { width: 420, title: j(`ui.gc.toShop`), icon: `duoc-hoi` }, (e3, n3) => Ir(e3, `bachThao`, { foot: n3, fail: (e4) => t2.crash(e4), art: `art/win-giaVien`, pop: !a2 }));
  if (i2 && x2.add(new Yt(n2, {}, `right`, C2, { size: Q(n2, 30) })), x2.onTap(C2), Ht(x2, () => S2.set({ amount: F(re) }), (e3) => t2.crash(e3)), !a2) {
    let e3 = Q(n2, i2 ? 50 : 76), r3 = Q(n2, i2 ? 10 : 11), a3 = v2.add(new W(n2, { dir: `row`, align: `center`, gap: r3, pad: [0, Q(n2, i2 ? 10 : 6)] })), o3 = Math.max(1, Math.floor((t2.inner() - Q(n2, i2 ? 20 : 12) + r3) / (e3 + r3)));
    for (let [t3] of Fr(`bachThao`).filter(([e4]) => _[e4.id]).slice(0, o3)) {
      let r4 = a3.add(new H(n2, { w: e3, h: e3, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `gv-shelf-tile`, Mi));
      r4.add(new Xt(n2, _[t3.id].icon || `herbs-bundle`, Math.round(e3 * 0.78))), r4.onTap(C2);
    }
  }
  let w2 = ``, T2 = ``, E2 = (e3) => e3.add(new H(n2, { h: 1 }, `gv-ord-rule`, ji));
  e2.watch(() => {
    let e3 = Me.sec, r3 = u(e3), f3 = Er(e3);
    I.gv && !f3 && w2 !== r3 && (w2 = r3, R(`gvOpen`, {}));
    let p3 = Ae(I), m2 = Ue.wallet.khoa, v3 = X(f3, p3, m2, f3?.list.map((e4) => e4.need.map((e5) => F(e5.item))), o2.on, s2.on);
    if (v3 === T2) return;
    if (T2 = v3, b2.clear(), y2.left.clear(), y2.right.clear(), !f3) {
      b2.add(new xt(n2, {}, { glyph: `duoc-hoi`, title: j(`ui.gv.ord.loading`), hint: j(`ui.gv.ord.loadingHint`) }));
      return;
    }
    let x3 = f3.list.filter((e4) => !e4.done).length, S3 = f3.swap ?? 0, C3 = ue(S3);
    Wr(y2.left, ``, String(x3), j(`ui.gv.ord.leftCap`)), x3 && Wr(y2.left, cn.linhThach, Oe(f3.list.reduce((e4, t3) => e4 + (t3.done ? 0 : me(t3, p3)), 0)), j(`ui.gv.ord.payCap`), void 0, true);
    let k2 = y2.right.add(new W(n2, { dir: `row`, align: `center`, gap: Q(n2, i2 ? 8 : 12) }));
    k2.add(Ur(k2, j(`ui.gv.ord.newAt`))), k2.add(new Mt(n2, {}, j(`ui.gv.ord.group`), [[`herbs-bundle`, j(`ui.gv.ord.wayField`)], [`linh-ngu`, j(`ui.gv.ord.wayFish`)], [`cycle`, j(`ui.gv.ord.loadingHint`)]], Q(n2, a2 || i2 ? 22 : 29)));
    let A2 = b2.add(new W(n2, { dir: `col`, align: `stretch` })), ee2 = !f3.list.some((e4) => e4.big), te2 = (e4, t3) => {
      let r4 = e4.add(new W(n2, { dir: `row`, align: `center`, gap: Q(n2, 5) }));
      r4.add(new q(n2, Q(n2, i2 ? 16 : 22), `check-mark`, B.success)), r4.add(new U(n2, {}, { px: c2, weight: 800, color: K.up }, t3));
    };
    if (!x3) {
      te2(A2.add(new W(n2, { dir: `row`, align: `center`, gap: 8, pad: [Q(n2, i2 ? 10 : 12), 0] })), j(`ui.gv.ord.doneAll`, { n: f3.list.length })), ee2 && (E2(A2), O2(A2, f3.list[0]));
      return;
    }
    f3.list.forEach((e4, r4) => {
      let u2 = bn(e4), f4 = tr(e4, r4);
      if (r4 && E2(A2), e4.done) {
        let t3 = A2.add(new W(n2, { dir: `row`, align: `center`, gap: Q(n2, i2 ? 14 : 40), pad: [Q(n2, 10), 0] })), r5 = t3.add(new U(n2, { minW: i2 ? 0 : Q(n2, 80) }, { px: c2, weight: 800, color: K.sub }, f4));
        te2(t3, j(`ui.gv.ord.doneTag`)), t3.add(new W(n2, { grow: 1 }));
        let a3 = t3.add(D2(e4, p3));
        r5.c.setAlpha(0.8), a3.c.setAlpha(0.6);
        return;
      }
      let v4 = A2.add(new W(n2, { dir: `col`, align: `stretch`, gap: Q(n2, i2 ? 4 : 0), pad: [Q(n2, i2 ? 10 : 6), 0] }));
      i2 && v4.add(new U(n2, {}, { px: c2, weight: 800, color: K.title }, f4));
      let y3 = v4.add(new en(n2, {}, { width: () => t2.inner() - Q(n2, i2 ? 16 : 12), gap: Q(n2, i2 ? 4 : 14), rowGap: 6, endLast: true }));
      i2 || y3.add(new U(n2, { minW: Q(n2, 80) }, { px: c2, weight: 800, color: K.title }, f4));
      let b3 = y3.add(new W(n2, { dir: `row`, align: `end`, gap: Q(n2, i2 ? 6 : 30) }));
      for (let t3 of e4.need) {
        let e5 = F(t3.item), r5 = b3.add(new W(n2, { dir: `col`, align: `center`, gap: 0 })), i3 = r5.add(new Xt(n2, _[t3.item]?.icon || `herbs-bundle`, d2));
        i3.onTap(() => Qt(i3.scene, i3, { item: { uid: `need-${t3.item}`, id: t3.item, qty: 1 } }));
        let a3 = r5.add(new W(n2, { dir: `row`, align: `center`, gap: 1 }));
        a3.add(new U(n2, {}, { px: l2, weight: 800, color: Ze(e5, t3.qty) }, sn(e5))), a3.add(new U(n2, {}, { px: l2, weight: 600, color: K.sub }, `/${sn(t3.qty)}`));
      }
      let x4 = y3.add(new W(n2, { dir: `row`, align: `center`, gap: Q(n2, i2 ? 6 : 12) }));
      if (i2 && x4.add(new H(n2, { w: 2, h: Q(n2, 34), shrink: 0 }, `gv-ord-div`, { r: 1, fill: B.sky300 })), x4.add(D2(e4, p3)), C3 !== null) {
        let e5 = !!C3 && m2 < C3, t3 = i2 && !a2, s3 = x4.add(new J(n2, {}, { size: P.row, variant: `line`, ...!t3 && { icon: `cycle`, iconSize: Q(n2, i2 ? 13 : 18) }, text: t3 ? j(`ui.gv.ord.swapShort`) : C3 ? ` ` : ``, ...t3 && { px: h2, ink: B.navy900 }, dims: { h: t3 ? g2 : Q(n2, i2 ? 24 : 35), pad: [0, Q(n2, i2 ? 5 : 14)], gap: Q(n2, i2 ? 3 : 5) }, busy: o2.at(`swap${r4}`), disabled: e5, reason: j(`ui.gv.ord.swapPoor`, { n: C3 }), tip: j(`ui.gv.ord.swap`) }, () => {
          let e6 = S3;
          o2.run(() => R(`gvOrder`, { op: `swap`, i: r4 }), { key: `swap${r4}`, until: () => (I.gv?.ord?.swap ?? 0) !== e6 });
        }));
        qr(s3, g2), s3.label.shown = t3, C3 && (s3.add(new Xt(n2, cn.khoa, Q(n2, i2 ? 12 : 20))), s3.add(new U(n2, { shrink: 0 }, { px: h2, weight: 800, color: e5 ? K.down : K.title }, N(C3))));
      }
      let w3 = { h: g2, minW: Q(n2, i2 ? 60 : 108), pad: [0, Q(n2, i2 ? 6 : 12)] };
      if (u2.length) {
        let e5 = Vn(u2);
        qr(x4.add(new J(n2, {}, { size: P.row, variant: `line`, ink: B.navy900, busy: s2.at(r4), text: j(e5 ? `ui.gv.toField` : `ui.gv.home`), tip: Wn(u2), dims: w3, px: h2 }, () => or(s2, e5, r4))), g2);
      } else qr(x4.add(new J(n2, {}, { size: P.row, variant: `gold`, skin: Et, ink: B.navy900, busy: o2.at(`turn${r4}`), text: j(`ui.gv.ord.turn`), dims: w3, px: h2 }, () => o2.run(() => R(`gvOrder`, { op: `turn`, i: r4 }), { key: `turn${r4}`, until: () => !!I.gv?.ord?.list[r4]?.done }))), g2);
    }), ee2 && (E2(A2), O2(A2, f3.list[0])), E2(A2);
  });
  function D2(e3, t3) {
    let r3 = new W(n2, { dir: `row`, align: `center`, gap: Q(n2, i2 ? 4 : 22) });
    for (let [i3, a3] of [[me(e3, t3), cn.linhThach], [e3.seal, `bach-thao-lenh`]]) {
      let e4 = r3.add(new W(n2, { dir: `row`, align: `center`, gap: Q(n2, 4) }));
      e4.add(new Xt(n2, a3, p2)), e4.add(new U(n2, {}, { px: f2, weight: 800, color: K.title }, a3 === cn.linhThach ? Oe(i3) : N(i3)));
    }
    return r3;
  }
  function O2(e3, t3) {
    let r3 = e3.add(new W(n2, { dir: `row`, align: `center`, gap: Q(n2, i2 ? 10 : 24), pad: [Q(n2, i2 ? 12 : 14), 0] }));
    r3.add(new U(n2, { shrink: 1 }, { px: c2, weight: 800, color: K.sub }, j(`ui.gv.ord.big`))), r3.add(new W(n2, { grow: 1 })), r3.add(D2({ ...t3, h: m, seal: 40 }, Ae(I))).c.setAlpha(0.7), r3.add(new U(n2, {}, { px: Z(n2, i2 ? 9.3 : 16.5), weight: 700, color: K.sub }, j(`ui.gv.ord.bigSoon`)));
  }
}
var Pi = class {
  p = new Ke();
  #e = n(``);
  get who() {
    return t(this.#e);
  }
  set who(e2) {
    r(this.#e, e2, true);
  }
  #t = ``;
  go(e2) {
    this.#t = Se.instance, this.p.run(() => R(`gvVisit`, { name: e2 }), { ms: 8e3, until: () => {
      let e3 = Ie() && Se.instance !== this.#t;
      return e3 && (Te.windows.giaVien = false), e3;
    } }) && (this.who = e2);
  }
  busy = (e2) => this.p.on && this.who === e2;
  done() {
    this.p.done();
  }
}, Fi = { friend: K.title, enemy: K.title };
function Ii(e2, t2, n2, r2, i2) {
  let a2 = On(n2.name), o2 = i2.busy(n2.name), s2 = P.narrow, c2 = s2 && !P.short, l2 = yn(a2 ?? {}, j(`ui.gv.bh.rel.${n2.rel}`)), u2 = jr(n2, r2), d2 = Mr(n2, r2), f2 = n2.stealAt > r2, p2 = t2.add(new St(e2, {}, { chevron: false }, () => i2.go(n2.name)));
  p2.set({ name: n2.name, sect: a2?.sect, gender: mr(a2), realm: a2?.realm, online: a2?.online, ...l2, note: c2 ? `` : l2.note }), P.short || (p2.name.style({ px: Z(e2, s2 ? 11.3 : 17), weight: 800, color: K.title }), p2.sub.style({ px: Z(e2, s2 ? 9.7 : 14) }), p2.note.style({ px: Z(e2, s2 ? 9.7 : 14) }));
  let m2 = p2.trail;
  m2.lay.gap = s2 ? 6 : 12;
  let h2 = c2 && (l2.note || u2 || d2 || f2) ? p2.name.parent.add(new en(e2, {}, { gap: 6, rowGap: 2, size: `fit` })) : m2;
  if (c2 && l2.note && h2.add(Y(e2, l2.note, { fs: `xs`, c: K.sub })), u2 && h2.add(new ht(e2, {}, { tone: `warn`, icon: `footprint`, text: j(`ui.gv.bh.stealNow`) })), d2) h2.add(new ht(e2, {}, { tone: `success`, icon: `herbs-bundle`, sep: u2, text: j(`ui.gv.bh.careNow`) }));
  else if (!u2 && f2) {
    let t3 = (e3) => j(`ui.gv.bh.stealIn`, { t: qe(Math.max(0, n2.stealAt - e3)) }), i3 = h2.add(Y(e2, t3(r2), { fs: s2 ? `xs` : `sm`, c: K.sub }));
    Ht(i3, () => {
      let e3 = t3(Me.sec);
      i3.text !== e3 && (i3.text = e3);
    });
  }
  let g2 = s2 && !c2 && u2 && d2, _2 = m2.add(new J(e2, {}, { size: P.row, variant: `line`, icon: `gia-vien`, busy: o2, text: g2 ? `` : j(`ui.gv.bh.visit`), tip: j(`ui.gv.bh.visit`), ink: B.navy900, ...!P.short && { px: Z(e2, s2 ? 9.7 : 13), dims: { h: Q(e2, s2 ? 20 : 30), minW: Q(e2, s2 ? 0 : 93) } } }, () => i2.go(n2.name)));
  return !P.short && !g2 && qr(_2, Q(e2, s2 ? 20 : 30)), p2;
}
function Li(e2) {
  let { r: t2, host: n2 } = e2, r2 = () => R(`gvFriends`, {});
  r2(), R(`gvTop`, {}), e2.onDispose($e(6e4, () => {
    r2(), R(`gvTop`, {});
  }));
  let i2 = e2.pending(), a2 = new Pi();
  e2.onDispose(() => a2.done());
  let o2 = false, s2 = n2.add(new W(t2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 })), c2 = s2.add(new W(t2, { dir: `col`, align: `stretch` })), l2 = s2.add(new W(t2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 })), u2 = s2.add(new W(t2, { dir: `col`, align: `stretch` })), d2 = { top: ``, list: ``, tops: `` };
  e2.watch(() => {
    let e3 = Me.sec, n3 = Sn(e3), o3 = Le()?.g.open === `all`, s3 = z.friends, u3 = z.top, p2 = xn(e3), m2 = a2.p.on ? a2.who : ``, h2 = X(n3, o3, i2.on);
    if (h2 !== d2.top) {
      d2.top = h2, c2.clear();
      let e4 = Gr(c2), r3 = Kr(e4.left) ? B.rose200 : K.down;
      Wr(e4.left, `herbs-bundle`, `${n3.care}/10`, j(`ui.gv.bh.careCap`), n3.care ? void 0 : r3, false, true), Wr(e4.left, `footprint`, `${n3.steal}/10`, j(`ui.gv.bh.stealCap`), n3.steal ? void 0 : r3, false, true);
      let a3 = e4.right.add(new W(t2, { dir: `row`, align: `center`, gap: Q(t2, P.narrow ? 8 : 12) }));
      a3.add(Ur(a3, j(`ui.gv.bh.reset`))), a3.add(new Mt(t2, {}, j(`ui.gv.bh.help`), [[o3 ? `world` : `padlock`, j(o3 ? `ui.gv.bh.openAll` : `ui.gv.bh.openBan`)], ...pr()], Q(t2, P.narrow ? 24 : 36)));
      let s4 = (P.narrow ? c2.add(new W(t2, { dir: `row`, pad: [Q(t2, 10), Q(t2, 10), 0, Q(t2, 10)] })) : e4.right).add(new J(t2, { shrink: 0 }, { size: P.row, variant: `line`, icon: P.narrow && !P.short ? void 0 : o3 ? `padlock` : `world`, busy: i2.on, text: j(o3 ? `ui.gv.bh.closeBtn` : `ui.gv.bh.openBtn`), ink: B.navy900, ...!P.short && { px: Z(t2, P.narrow ? 9.7 : 14.5), dims: { h: Q(t2, P.narrow ? 24 : 36), pad: [0, Q(t2, 14)] } } }, () => {
        let e5 = o3 ? `ban` : `all`;
        i2.run(() => R(`gvAccess`, { open: e5 }), { until: () => Le()?.g.open === `all` == (e5 === `all`) });
      }));
      P.short || qr(s4, Q(t2, P.narrow ? 24 : 36));
    }
    let g2 = s3 === null ? `wait` : X(p2.map((t3) => t3.rows.map((t4) => [t4.name, t4.rel, jr(t4, e3), Mr(t4, e3), t4.stealAt > e3, On(t4.name)])), m2);
    if (g2 !== d2.list && (d2.list = g2, l2.clear(), l2.lay.grow = +(s3 !== null && !p2.length), s3 === null ? l2.add(new bt(t2, {}, { rows: 5, avatar: true, flush: true, retry: r2 })) : p2.length ? p2.forEach((n4) => {
      let r3 = l2.add(new _t(t2, {}, { label: `${n4.label} · ${n4.rows.length}`, icon: n4.icon, tone: B.gold400, bare: true }));
      P.short || r3.title?.style({ px: Z(t2, P.narrow ? 9.7 : 13.3), weight: 800, color: Fi[n4.key] });
      for (let i3 of n4.rows) Ii(t2, r3.rows, i3, e3, a2);
    }) : l2.add(new W(t2, { dir: `col`, align: `stretch`, justify: `center`, grow: 1 })).add(new xt(t2, {}, { icon: `three-friends`, title: j(`ui.gv.bh.none`), hint: j(`ui.gv.bh.noneHint`) })).act.add(new J(t2, {}, { size: P.ctl, variant: `line`, icon: `three-friends`, text: j(`ui.win.friends`) }, () => we(`friends`, true))), p2.length)) {
      let e4 = l2.add(new W(t2, { dir: `row`, align: `center`, gap: 10, pad: [4, 0, 0, 0] }));
      e4.add(Y(t2, j(`ui.gv.bh.noneHint`), { fs: `xs`, c: K.sub, wrap: true, lay: { grow: 1, shrink: 1 } })), e4.add(new J(t2, { shrink: 0 }, { size: P.row, variant: `line`, icon: `three-friends`, ink: B.navy900, text: j(`ui.win.friends`) }, () => we(`friends`, true)));
    }
    let _2 = X(u3, m2, u3?.map((e4) => On(e4.name)));
    _2 !== d2.tops && (d2.tops = _2, f2());
  });
  function f2() {
    u2.clear();
    let e3 = z.top;
    if (!e3?.length) return;
    let n3 = u2.add(new _t(t2, {}, { label: j(`ui.gv.bh.top`), icon: `laurels`, tone: B.gold500, flush: true, bold: true }));
    e3.slice(0, o2 ? void 0 : 5).forEach((e4, r3) => {
      let i3 = On(e4.name), o3 = e4.name === I.name, s3 = a2.busy(e4.name), c3 = _n(n3.rows, { rank: r3 + 1, name: e4.name, sect: i3?.sect, gender: mr(i3), realm: i3?.realm, sub: j(`ui.gv.bh.nk`, { n: N(e4.n) }), selected: o3, chevron: !o3 && !s3 }, o3 ? void 0 : () => a2.go(e4.name));
      s3 && c3.trail.add(new q(t2, 16, `hourglass`));
    }), e3.length > 5 && n3.rows.add(new J(t2, {}, { size: P.row, variant: `line`, text: j(o2 ? `ui.gv.bh.topLess` : `ui.gv.bh.topMore`, { n: e3.length }) }, () => {
      o2 = !o2, f2();
    }));
  }
}
var Ri = 4, zi = [32, 14, 44, 17, 8, 22];
function Bi(e2, t2) {
  let n2 = !P.narrow, r2 = new H(e2, { dir: `row`, align: `center`, justify: `center`, pad: n2 ? [Q(e2, 4), Q(e2, 9)] : [Q(e2, 2), Q(e2, 6)], minW: P.short ? 44 : Q(e2, n2 ? 51 : 35), shrink: 0 }, `gv-hour`, { r: G.pill, fill: [[0, B.jade500], [1, B.jade600]], drop: [[1.5, 0, V(0.18)]] });
  return r2.add(new U(e2, {}, { px: P.short ? e2.fs(`xs`) : Z(e2, n2 ? 15 : 9.3), weight: 800, color: `#ffffff` }, ye(t2))), r2;
}
var Vi = class extends W {
  seals = [];
  bar;
  constructor(e2) {
    super(e2, { abs: { x: 0, y: 0 } }), this.bar = this.add(new H(e2, { abs: { x: 0, y: 0 } }, `gv-rail`, { r: G.pill, fill: B.jade500 }));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.seals.filter((e3) => e3.shown).map((e3) => {
      let t3 = e3.w / 2, n3 = e3.h / 2;
      for (let r3 = e3; r3 && r3 !== this.parent; r3 = r3.parent) t3 += r3.x, n3 += r3.y;
      return [t3, n3];
    }), a2 = P.narrow ? 2 : 3;
    if (this.bar.shown = i2.length > 1, i2.length > 1) {
      let [e3, t3] = i2[0], n3 = i2.at(-1)[1];
      this.bar.lay.abs = { x: e3 - a2 / 2, y: t3 }, this.bar.lay.w = a2, this.bar.lay.h = n3 - t3, this.bar.measure();
    }
    super.arrange(e2, t2, n2, r2);
  }
};
function Hi(e2, t2, n2) {
  let r2 = On(t2);
  return new pt(e2, { shrink: 0 }, { name: t2, sect: r2?.sect, gender: mr(r2), realm: r2?.realm, size: n2, ring: `none` });
}
var Ui = (e2) => {
  P.short || e2.title?.style({ px: Z(e2.root, P.narrow ? 11.3 : 17.4), weight: 800 });
};
function Wi(t2) {
  let { w: n2, r: r2, host: i2 } = t2, a2 = () => R(`gvOpen`, { seen: true }), o2 = () => R(`gvTop`, {});
  a2(), z.friends === null && R(`gvFriends`, {});
  let s2 = new Pi();
  t2.onDispose(() => s2.done());
  let c2 = false, l2 = ``, u2 = i2.add(new W(r2, { dir: `col`, align: `stretch`, gap: 10 })), d2 = i2.add(new W(r2, { dir: `col`, align: `stretch`, pad: [10, 0, 0, 0] })), f2 = (e2, t3 = false) => e2.add(new J(r2, {}, { size: t3 ? P.row : P.ctl, variant: `line`, icon: `three-friends`, text: j(`ui.gv.tab.banHuu`), ...!P.narrow && { dims: { minW: 110 } } }, () => z.tab = `banHuu`)), p2 = ``, m2 = () => {
    p2 = ``;
  };
  n2.scene.events.on(`wake`, m2), t2.onDispose(() => n2.scene.events.off(`wake`, m2)), t2.watch(() => {
    let t3 = Le(), n3 = !!t3 && t3.g.log.length <= 3 && z.friends?.length === 0, r3 = n3 ? `${I.name}|${Se.epoch}` : ``;
    r3 !== p2 && (p2 = r3, n3 && e(o2));
  });
  function h2() {
    u2.clear();
    let e2 = Le(), t3 = Me.sec, i3 = e2 ? Dn(e2, t3) : [], o3 = !!e2 && !e2.g.book?.length && e2.g.open !== `all`, d3 = (e3) => jr(e3, t3) || Mr(e3, t3), p3 = e2 && e2.g.log.length <= 3 ? xn(t3).flatMap((e3) => e3.rows).sort((e3, t4) => Number(d3(t4)) - Number(d3(e3))).slice(0, 3) : [], m3 = e2 && e2.g.log.length <= 3 && z.friends?.length === 0 ? z.top?.filter((e3) => e3.name !== I.name).slice(0, 3) ?? null : [], g3 = !!p3.length || !!m3?.length, _2 = () => {
      let e3 = u2.add(new W(r2, { dir: `col`, align: `stretch`, gap: 4, pad: [4, 0, 0, 0] }));
      if (i3.length) {
        let t5 = e3.add(new $t(r2, {}, 8, 6));
        t5.add(new Jt(r2, {}, { px: P.short ? r2.fs(`sm`) : Z(r2, P.narrow ? 9.7 : 15), weight: 600, color: K.sub }, j(`ui.gv.log.quiet`), 1.35)), !o3 && !g3 && f2(t5, true);
        return;
      }
      let t4 = e3.add(new W(r2, { dir: `row`, align: `center`, gap: 8 }));
      t4.add(new q(r2, P.narrow ? 22 : 30, `gia-vien`)), t4.add(Y(r2, j(i3.length ? `ui.gv.log.quiet` : `ui.gv.log.empty`), { fs: P.narrow ? `md` : `lg`, w: 800, c: B.navy800 }));
      let n3 = e3.add(new $t(r2, { pad: P.narrow ? [0, 0, 0, 30] : [0, 0, 0, 38] }, 8, 6));
      n3.add(Y(r2, j(`ui.gv.log.emptyHint`), { fs: `sm`, c: K.body, wrap: true })), !o3 && !g3 && f2(n3, true);
    }, v2 = Gr(u2, e2 && !i3.some((e3) => e3.key === `today`) ? j(`ui.gv.log.today`) : ``);
    if (e2) {
      let n3 = i3.find((e3) => e3.key === `today`)?.rows ?? [], r3 = (e3) => n3.filter((t4) => t4.k === e3), a3 = r3(`steal`), o4 = r3(`care`).length;
      Wr(v2.left, Dr.steal, N(a3.length), j(`ui.gv.log.cSteal`, { q: N(a3.reduce((e3, t4) => e3 + (t4.qty ?? 0), 0)) }), void 0, false, true, zi), Wr(v2.left, Dr.care, N(o4), j(`ui.gv.log.cCare`, { n: N(o4) }), void 0, false, true, zi), Wr(v2.left, `bell-shield`, N(r3(`repel`).length), j(`ui.gv.log.cRepel`), void 0, false, true, zi);
      let s3 = e2.g.nk?.all ?? 0;
      s3 && Wr(v2.aside, `laurels`, N(ne(e2.g, pe(t3))), j(`ui.gv.log.nkCap`, { all: N(s3) }), void 0, false, true, zi);
    }
    if (!e2) {
      u2.add(new bt(r2, {}, { rows: 5, retry: a2 }));
      return;
    }
    if (!i3.length) _2();
    else {
      let n3 = new Set(I.gv?.rv ?? []), a3 = Q(r2, P.narrow ? 20 : 34), o4 = P.short ? {} : { ink: B.navy900, px: Z(r2, P.narrow ? 9.7 : 13), dims: { h: a3, minW: Q(r2, P.narrow ? 52 : 93) } };
      for (let e3 of i3) {
        let i4 = u2.add(new _t(r2, {}, { label: e3.label, tone: e3.key === `today` ? B.jade700 : B.sky700, bare: true }));
        Ui(i4);
        let c3 = i4.title?.parent?.kids[0];
        c3 && c3 !== i4.title && (c3.shown = false);
        let l3 = i4.rows.add(new Vi(r2));
        for (let c4 of e3.rows) {
          let u3 = !P.narrow, d4 = new W(r2, { dir: `row`, align: `center`, gap: P.short ? 6 : u3 ? 12 : 8 });
          l3.seals.push(d4.add(Bi(r2, c4.at))), P.short || d4.add(Hi(r2, c4.name, u3 ? 46 : 32)), d4.add(new q(r2, P.short ? 22 : u3 ? 30 : 26, Dr[c4.k]));
          let f3 = i4.rows.add(new It(r2, {}, { lead: d4, title: jn(c4), sub: e3.key === `old` ? M(c4.at) : ``, wrap: true }));
          if (P.short || f3.ti.style({ px: Z(r2, u3 ? 12.8 : 10), weight: 700, color: K.title }), c4.k === `steal` && n3.has(c4.at)) f3.trail.add(Y(r2, j(`ui.gv.log.revenged`), { fs: `xs`, c: K.up }));
          else if (c4.k === `steal` && c4.at + 864e5 <= t3) f3.trail.add(Y(r2, j(`ui.gv.log.expired`), { fs: `xs`, c: K.off }));
          else if (c4.k === `steal`) {
            let e4 = f3.trail.add(new J(r2, {}, { size: P.row, variant: `line`, icon: `crossed-swords`, busy: s2.busy(c4.name), text: j(`ui.gv.log.revenge`), ...o4 }, () => s2.go(c4.name)));
            P.short || qr(e4, a3);
          } else {
            let e4 = f3.trail.add(new J(r2, {}, { size: P.row, variant: `line`, icon: `gia-vien`, busy: s2.busy(c4.name), text: j(`ui.gv.bh.visit`), ...o4 }, () => s2.go(c4.name)));
            P.short || qr(e4, a3);
          }
        }
      }
      e2.g.log.length <= 3 && _2();
    }
    let y2 = [...e2.g.book ?? []].reverse(), b2 = u2.add(new _t(r2, {}, { label: j(`ui.gv.log.book`), icon: `scroll-quill`, tone: B.gold500, bare: true }));
    if (Ui(b2), y2.length) {
      let e3 = b2.rows.add(new Rt(r2, { pad: [4, 0, 0, 0] }, { min: 240, gap: 10, width: () => n2.inner() }));
      for (let t4 of y2.slice(0, c2 ? void 0 : Ri)) {
        let n3 = !P.narrow, i4 = e3.add(new H(r2, { dir: `row`, align: `center`, gap: n3 ? 12 : 8, pad: P.short ? [6, 8] : [10, 12] }, `gv-note`, { r: G.md, fill: `#ffffff`, drop: [[1, 0, V(0.08)], [2, 6, V(0.08)]] }));
        P.short || i4.add(Hi(r2, t4.name, n3 ? 48 : 36));
        let a3 = i4.add(new W(r2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 })), o4 = a3.add(new W(r2, { dir: `row`, align: `center`, gap: 6 }));
        o4.add(Y(r2, t4.name, { fs: n3 ? `md` : `sm`, w: 800, c: B.navy800, lay: { grow: 1 } })), o4.add(new yt(r2, {}, { size: P.row, icon: `cross-mark`, confirm: j(`ui.gv.log.bookDelOk`) }, () => R(`gvBookDel`, { at: t4.at }))), a3.add(Y(r2, `“${t4.text}”`, { fs: `sm`, wrap: true })), a3.add(Y(r2, `${M(t4.at)} ${ye(t4.at)}`, { fs: `xs`, c: K.sub }));
      }
      y2.length > Ri && b2.rows.add(new J(r2, {}, { size: P.row, variant: `line`, text: j(c2 ? `ui.gv.bh.topLess` : `ui.gv.log.bookMore`, { n: y2.length }) }, () => {
        c2 = !c2, l2 = ``, h2();
      }));
    } else {
      let e3 = b2.rows.add(new $t(r2, { pad: [2, 0, 0, 0] }, 8, 6));
      e3.add(new Jt(r2, {}, { px: P.short ? r2.fs(`xs`) : Z(r2, P.narrow ? 8.5 : 12.5), weight: 500, color: K.sub }, j(o3 ? `ui.gv.log.bookClosed` : `ui.gv.log.bookNone`), 1.35)), o3 && f2(e3, true);
    }
    if (p3.length) {
      let e3 = u2.add(new _t(r2, {}, { label: j(`ui.gv.log.visitNow`), icon: `three-friends`, tone: B.jade700, bare: true, aside: !o3 }));
      Ui(e3), e3.aside && f2(e3.aside, true);
      for (let n3 of p3) Ii(r2, e3.rows, n3, t3, s2);
    }
  }
  let g2 = ``;
  t2.watch(() => {
    let e2 = Le(), t3 = !!e2 && e2.g.log.length <= 3 && z.friends?.length === 0, n3 = !!e2 && !e2.g.book?.length && e2.g.open !== `all`, i3 = t3 ? z.top?.filter((e3) => e3.name !== I.name).slice(0, 3) ?? null : [], a3 = X(t3, n3, i3, i3?.map((e3) => On(e3.name)), s2.p.on ? s2.who : ``, _e.locale, Se.epoch);
    if (a3 !== g2 && (g2 = a3, d2.clear(), d2.shown = t3 && (i3 === null || !!i3.length), d2.shown)) {
      let e3 = d2.add(new _t(r2, {}, { label: j(`ui.gv.bh.top`), icon: `three-friends`, tone: B.jade700, bare: true, aside: !n3 && !!i3?.length }));
      if (e3.aside && f2(e3.aside, true), i3 === null) e3.rows.add(new bt(r2, {}, { rows: 2, avatar: true, flush: true, retry: o2 }));
      else for (let t4 of i3) {
        let n4 = On(t4.name), i4 = s2.busy(t4.name), a4 = e3.rows.add(new St(r2, {}, { chevron: !i4 }, () => s2.go(t4.name)));
        a4.set({ name: t4.name, sect: n4?.sect, gender: mr(n4), realm: n4?.realm, sub: j(`ui.gv.bh.nk`, { n: N(t4.n) }) }), i4 && a4.trail.add(new q(r2, 16, `hourglass`));
      }
    }
  }), t2.watch(() => {
    let e2 = Le(), t3 = Me.sec, n3 = X(e2?.g.log, e2?.g.book, e2?.g.nk, e2?.g.open, I.gv?.rv, Math.floor(t3 / 6e4), s2.p.on ? s2.who : ``, c2, z.friends?.map((e3) => [e3, On(e3.name)]), I.name, z.top, _e.locale);
    n3 !== l2 && (l2 = n3, h2());
  });
}
var Gi = { id: `giaVien`, title: () => j(`ui.win.giaVien`), icon: `gia-vien`, width: 760, phoneFrame: 634, make: Zi }, Ki = { dongPhu: `gia-vien`, danPhong: `lo-dan`, giaCu: `gia-cu`, duocHoi: `duoc-hoi`, banHuu: `three-friends`, nhatKy: `scroll-quill` }, qi = [`dongPhu`, `danPhong`, `giaCu`, `duocHoi`, `banHuu`, `nhatKy`], Ji = { dongPhu: mi, danPhong: Ti, giaCu: Ai, duocHoi: Ni, banHuu: Li, nhatKy: Wi }, Yi = /* @__PURE__ */ new Set([`banHuu`, `nhatKy`]);
function Xi(e2, t2, n2) {
  let r2 = e2.root, i2 = Ae(I), a2 = i2 >= T, s2 = !!I.quests?.active?.kp_1, c2 = f(20), l2 = v(c2), u2 = o(l2), d2 = (e3, t3 = 20) => (n3) => new dn(n3, {}, E(e3).realm, t3);
  t2.add(new Vr(r2, { art: `bg/dong-phu`, fy: 0.6, icon: `gia-vien`, lock: !a2, kicker: j(`ui.gv.locked.kicker`), name: j(`ui.gv.locked.name`), sub: j(s2 ? `ui.gv.locked.hintKp` : `ui.gv.locked.sub`), gains: { cap: j(`ui.gv.locked.gain`, { tier: L.gvTier(ee.length - 1) }), lines: [[j(`ui.gv.locked.fxHp`), Ye(`maxHpPct`, u2.maxHpPct ?? 0)], [j(`ui.gv.locked.fxSit`), ve(Math.round(fe(l2) * 1e3) / 10)], [j(`ui.gv.locked.fxTt`, { n: 20 }), ve(Math.round(C(20) * 1e3) / 10)]] }, extra: { cap: j(`ui.gv.locked.builds`), build: (e3, t3) => {
    let n3 = P.narrow ? 44 : 58, r3 = Math.round(n3 * 0.74), i3 = { px: t3.fs(P.narrow ? `sm` : `xs`), weight: 500, color: K.body, align: `center` }, a3 = g.map((e4) => ({ id: e4, label: new Jt(t3, {}, i3, L.gvBuilding(e4), 1.25) })), o2 = n3 + 6;
    for (let { label: e4 } of a3) {
      let t4 = e4.fontCtx();
      for (let n4 of e4.text.split(/[^\S\u00a0]+/)) o2 = Math.max(o2, Math.ceil(t4.measureText(n4).width / e4.k) + 4);
    }
    let s3 = e3.add(new Rt(t3, {}, { min: o2, gap: 6, rowGap: 8, fit: true, even: true }));
    for (let { id: e4, label: i4 } of a3) {
      let a4 = s3.add(new W(t3, { dir: `col`, align: `stretch`, gap: 3 }));
      a4.add(new W(t3, { dir: `row`, justify: `center` })).add(new Ot(t3, {}, { size: n3, node: new tn(t3, { w: r3, h: r3 }, ir(e4, 1)), ring: `silver` })), a4.add(i4);
    }
  } }, gate: { cap: j(`ui.tl.lock.gate`), rows: [{ lead: d2(i2, P.narrow ? 24 : 30), text: j(`ui.tl.lock.now`, { realm: je(i2) }) }, a2 ? { text: j(`ui.lock.enough`, { realm: je(T) }), tone: `ok` } : { lead: d2(T), text: j(`ui.tl.lock.need`, { realm: je(T) }), tone: `need` }] }, acts: (t3, r3) => {
    if (!a2) {
      We(`activity`) && t3.add(new J(r3, {}, { size: P.ctl, variant: `line`, icon: `calendar`, text: j(`ui.road.title`) }, () => {
        Te.activityTab = `roadmap`, Ve(`activity`, true);
      })), t3.add(new J(r3, {}, { size: P.ctl, variant: `gold`, icon: `lightning-helix`, text: j(`ui.tl.goRealm`) }, () => Ee(`canhGioi`)));
      return;
    }
    if (s2) {
      t3.add(new J(r3, {}, { size: P.ctl, variant: `gold`, icon: `footprint`, text: j(`ui.gv.locked.goKp`) }, () => {
        Te.windows.giaVien = false, He(`kp_1`);
      }));
      return;
    }
    let i3 = t3.add(new J(r3, {}, { size: P.ctl, variant: `gold`, icon: `gia-vien`, text: j(`ui.gv.locked.go`) }, () => n2.run(() => R(`gvHome`, {}), { until: Ie, ms: 8e3 })));
    Ht(i3, () => {
      i3.set({ busy: n2.on });
    }, (t4) => e2.crash(t4));
  } }, { width: () => e2.inner(), minH: () => P.short ? 0 : 380, stack: xe.w < 360 }));
}
function Zi(t2) {
  let n2 = t2.root, r2 = e(() => z.tab) ?? `dongPhu`;
  e(() => {
    z.tab = null;
  });
  let i2 = new Ke();
  t2.onDispose(() => i2.done()), t2.onOpen(() => {
    I.gv && R(`gvOpen`, {});
  });
  let a2 = t2.body.content.add(new W(n2, { dir: `col`, align: `stretch`, grow: 1 })), o2 = null, s2 = ``, c2 = null, l2 = () => {
    let e2 = Hn(Me.sec), t3 = { danPhong: e2.brewDone, duocHoi: e2.ordN, nhatKy: e2.unseen };
    return qi.map((e3) => [e3, j(`ui.gv.tab.${e3}`), { icon: Ki[e3], badge: t3[e3] ?? 0 }]);
  }, u2 = /* @__PURE__ */ new Map(), d2 = (e2) => {
    let t3 = u2.get(e2);
    t3 && (u2.delete(e2), t3.scope.dispose(), c2?.c.active && c2.remove(t3.node));
  }, f2 = () => {
    for (let e2 of [...u2.keys()]) d2(e2);
  }, p2 = () => {
    let m2 = !!I.gv, h2 = m2 ? `${r2}|${_e.locale}` : `locked`;
    if (h2 === s2) return;
    if (m2 && s2.split(`|`)[1] !== _e.locale && f2(), s2 = h2, ot(), !m2) {
      f2(), o2 &&= (t2.body.unpin(o2), a2.remove(o2), null), c2 &&= (a2.remove(c2), null), a2.clear(), Xi(t2, a2, i2);
      return;
    }
    o2 || (a2.clear(), o2 = a2.add(new vt(n2, {}, { items: e(l2), value: r2 }, (e2) => et(n2, () => {
      r2 = e2, p2();
    }))), t2.body.pin(o2), c2 = a2.add(new W(n2, { dir: `col`, align: `stretch` }))), o2.value = r2, c2.lay.grow = +!!Yi.has(r2);
    for (let e2 of u2.values()) e2.node.shown && (e2.pos = t2.body.pos, e2.scope.sleep(), e2.node.shown = false);
    let g2 = u2.get(r2);
    if (g2) {
      u2.delete(r2), u2.set(r2, g2), g2.node.shown = true, g2.scope.wake(), t2.body.restore(g2.pos);
      return;
    }
    let _2 = c2.add(new W(n2, { dir: `col`, align: `stretch`, grow: 1 })), v2 = new $r(t2, _2);
    for (u2.set(r2, { node: _2, scope: v2, pos: 0 }); u2.size > Bt(); ) d2(u2.keys().next().value);
    t2.body.toStart(), e(() => v2.build(() => Ji[r2](v2)));
  };
  t2.watch(() => {
    let t3 = z.tab;
    t3 && (r2 = t3, e(() => {
      z.tab = null;
    })), I.gv, _e.locale;
    let n3 = I.gv ? l2() : null;
    e(() => {
      p2(), o2 && n3 && (o2.items = n3);
    });
  }), t2.onDispose(() => {
    f2(), ot();
  });
}
export { Gi as win };
