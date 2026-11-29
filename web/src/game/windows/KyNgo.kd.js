// Thiên Kiếp Lục — src/game/windows/KyNgo.kd.js
import { $ as e, U as t } from "../core/client.kd.js";
import { Ct as n, Z as r, dn as i, fn as a, ln as o, mn as s, wt as c } from "../data/nguyenThan.kd.js";
import { Qs as l, _g as u, dg as d, fl as f, kg as p, ll as m, m as h, pg as g, rg as _ } from "../data/maps.kd.js";
import { yc as v } from "../data/tongVan.kd.js";
import { $r as y, Ga as b, Ha as x, Ra as S, ho as C, us as ee } from "../data/tinhVuc.kd.js";
import { Nt as w, jt as te } from "../data/traits.kd.js";
import { Cr as ne, Yr as re, br as ie } from "../data/activityDrops.kd.js";
import { a as ae, c as oe, l as se, n as ce, o as le, t as ue } from "../data/bestiary.kd.js";
import { n as T, o as de, r as fe } from "../data/artIndex.kd.js";
import { S as pe, _ as E, a as me, d as D, l as he, r as ge, v as O, y as _e } from "../core/t.kd.js";
import { a as ve, r as k } from "../core/session.js";
import { d as ye, u as be, v as xe } from "../core/uiScale.kd.js";
import { y as Se } from "../hud/social.kd.js";
import { d as A, f as Ce, p as we, s as Te } from "../core/windows.kd.js";
import { lt as Ee } from "../hud/dmgRank.kd.js";
import { t as j } from "../data/names.kd.js";
import { d as De } from "../data/shared.kd.js";
import { a as Oe } from "../core/indexClient.kd.js";
import { g as ke, h as Ae, j as je, s as Me } from "../data/reward.kd.js";
import { Eo as Ne, Ta as Pe, Tn as Fe, ht as Ie, ka as Le, o as Re, ut as ze } from "../network/net.kd.js";
import { d as Be, f as Ve, s as He } from "../hud/faces.kd.js";
import { _ as Ue, g as We, v as Ge, w as Ke } from "../ui/copy.kd.js";
import { M as qe } from "../core/assets.kd.js";
import { F as Je, H as Ye, I as Xe, L as Ze, P as Qe, Q as $e, V as et, Z as M, at as tt, c as nt, et as N, i as P, j as rt, k as it, lt as at, n as F, nt as I, r as L, st as ot, ut as st } from "../ui/node.kd.js";
import { r as R, t as ct } from "../ui/parts.kd.js";
import { D as lt, t as ut } from "../ui/layout.kd.js";
import { F as dt, I as ft, M as pt, N as mt, S as ht, _ as gt, c as _t, k as vt, o as yt, y as bt } from "../ui/pop.kd.js";
import { a as z } from "../ui/scroll.kd.js";
import { B as xt, E as St, _ as Ct, a as wt, c as Tt, f as B, i as Et, n as Dt, o as Ot, r as kt, t as V, v as At, w as jt } from "../ui/controls.kd.js";
import { t as Mt } from "../ui/factionMark.kd.js";
import { At as Nt, Dt as H, G as Pt, H as Ft, Kt as It, Lt, Q as Rt, Tt as U, Wt as zt, _t as W, bt as Bt, c as G, g as Vt, ht as K, it as Ht, l as q, mt as Ut, pt as Wt, q as Gt, rt as Kt, st as qt, vt as Jt, wt as Yt, yt as Xt } from "../ui/window.kd.js";
import { Ct as Zt, Dt as Qt, Et as $t, Ot as en, Tr as tn, Tt as nn, at as rn, ct as an, di as on, ft as sn, gt as cn, ht as ln, it as un, lt as dn, mt as fn, nt as pn, ot as mn, pt as hn, rt as gn, st as _n, t as vn, ui as yn, ut as bn, vt as xn, wr as Sn } from "../data/item.kd.js";
import { r as Cn, t as wn } from "../core/art.kd.js";
import { v as Tn, x as En } from "../ui/tipModel.kd.js";
import { t as Dn } from "../ui/pct.kd.js";
import { i as On } from "../data/reward.kd2.js";
import { i as kn, t as An } from "../ui/mauPick.kd.js";
import { l as jn, n as Mn, s as Nn, u as Pn } from "../data/collection.kd.js";
import { t as Fn } from "../ui/bar.kd.js";
import { r as In } from "../ui/actionGuide.kd.js";
import { t as Ln } from "../ui/beckon.kd.js";
import { n as Rn } from "../ui/plate.kd.js";
import { a as zn, r as Bn, u as Vn } from "../engine/char.kd.js";
import { r as Hn } from "../data/companion.kd.js";
import { t as Un } from "../core/guildEmblem.kd.js";
import { C as Wn } from "../ui/social.kd.js";
import { t as Gn } from "../core/sectTraits.kd.js";
import { l as Kn, o as qn, s as Jn } from "../ui/asks.kd.js";
import "../ui/parts.kd2.js";
var Yn = () => O.dev === `phone` && !O.short, J = (e2, t2) => Je(t2, e2) ?? t2 * et() * e2.tz / (Yn() ? ye() * xe() : 1) * rt(t2), Xn = (e2, t2) => Je(t2, e2) ?? (Yn() ? t2 * et() * it() / (ye() * e2.k) * rt(t2) : J(e2, t2)), Y = (e2, t2) => -0.05 * t2 / e2.k, X = (e2, t2) => Qe(e2, t2) ?? Kt(t2, e2) / (Yn() ? be() : 1), Z = () => !O.short;
function Zn(e2, t2) {
  if (!Z()) return;
  let n2 = (t3) => X(e2, t3), r2 = (t3) => J(e2, t3), i2 = (t3) => X(e2, t3) / lt();
  if (Yn()) return t2 === `me` ? { r: 0, f: 0, cell: ut.gear, gap: n2(8), dy: n2(4), name: r2(16), realm: r2(11), power: r2(20.5), arrow: n2(23.5), arrowDist: n2(149), arrowY: n2(-40), railGap: n2(8), rail: { disc: n2(20), icon: n2(14.5), label: r2(9), pill: [n2(83), n2(24), n2(20), n2(14.5), r2(9)] }, fill: true, realmInk: `#ffffff`, titleDrop: 0.09 } : { r: 0, f: 0, cell: ut.gear, gap: n2(8), dy: n2(18), name: r2(17.5), realm: r2(10.5), power: r2(20), arrow: n2(22), arrowDist: n2(81), arrowY: 0, railGap: n2(34), rail: { disc: n2(22.4), icon: n2(15.5), label: r2(12) }, noBadge: true, fill: true, realmInk: `#ffffff`, titleDrop: 0.09, corners: { at: [n2(14), n2(6)], chipGap: n2(6), ch: r2(11.5), val: r2(20), d: r2(10) } };
  let a2 = t2 === `me` ? { r: 0, f: 0, cell: i2(67), gap: n2(18.5), dy: n2(68), name: r2(26), realm: r2(18.75), power: r2(30), arrow: n2(34), arrowDist: n2(197), arrowY: n2(-43), railGap: n2(47), rail: { disc: n2(46), icon: n2(30), label: r2(16.7) }, fill: true, realmInk: `#ffffff`, titleK: 1.27 } : { r: 0, f: 0, cell: i2(67), gap: n2(18.5), dy: n2(68), name: r2(26), realm: r2(18.75), power: r2(30), arrow: n2(34), arrowDist: n2(126), arrowY: 0, railGap: n2(47), rail: { disc: n2(46), icon: n2(30), label: r2(16.7) }, noBadge: true, fill: true, bodyMax: n2(370), realmInk: `#ffffff`, corners: { at: [n2(20), n2(14)], chipGap: n2(10), ch: r2(16.7), val: r2(30), d: r2(12) } };
  return O.dev === `tablet` && e2.scene.scale.height > e2.scene.scale.width ? (a2.railGap = n2(12), a2.rail = { ...a2.rail, label: r2(13) }, t2 === `me` && (a2.arrowDist = n2(140), a2.titleK = 1)) : O.dev === `tablet` && t2 === `me` && (a2.gap = n2(8)), a2;
}
function Qn(e2, n2, r2) {
  let i2 = e2.root, a2 = (t2) => e2.crash(t2), o2 = Zn(i2, `me`), s2 = /* @__PURE__ */ new Map(), c2 = n2.add(new L(i2, { dir: `col`, align: `stretch`, gap: 6, ...r2.grow ? { grow: 1, shrink: 1 } : {} })), l2 = null, u2 = c2.add(new zn(i2, r2.grow ? { grow: 1, shrink: 1 } : {}, { artBelow: () => l2?.shown ? l2.h + 6 : 0, under: r2.sect && Z() && !Yn() ? (t2) => nr(e2, t2, r2.sect) : void 0, mau: o2 && r2.flush ? { ...o2, r: [0, 0, 0, I.xl - 5] } : o2, variant: `showcase`, grow: r2.grow, ontitle: r2.onTitle, live: `me`, cell: (e3) => ({ drag: `equip:${e3}`, onuse: () => Re(`unequip`, { slot: e3 }), ondropitem: Sn, onselect: () => {
    let t2 = u2.cell(e3);
    t2.item || sr(t2, e3, s2);
  } }), corner: (e3) => {
    let t2 = e3.add(new V(i2, {}, { size: O.ctl, variant: `soft`, round: true, icon: `chan-dung`, iconSize: O.narrow ? 20 : 24, tip: E(`ui.win.avatar`) }, () => Ce(`avatar`))), n3 = e3.add(new ct(i2, { abs: { r: -2, y: -2 } }));
    H(t2, () => {
      n3.count = He().length > 0;
    }, a2);
  }, special: (e3) => {
    let t2 = e3.add(new V(i2, {}, { size: O.ctl, variant: `soft`, round: true, icon: `menh-luan`, iconSize: O.narrow ? 20 : 24 }, () => ar(t2))), n3 = Yn(), r3 = n3 ? X(i2, 15) : 14, o3 = X(i2, 12) - r3 / 2, s3 = e3.add(new R(i2, r3, `padlock`));
    s3.lay.abs = n3 ? { x: o3, y: o3 } : { r: -3, b: -3 };
    let c3 = false, l3 = t2.arrange.bind(t2);
    t2.arrange = (e4, n4, r4, i3) => {
      l3(e4, n4, r4, i3), t2.c.setAlpha(c3 ? 0.5 : 1);
    }, H(t2, () => {
      let e4 = Ne(`menhLuan`), n4 = e4 ? ee(k.ml) : 0;
      t2.icon.c.setAlpha(n4 ? 1 : 0.5), c3 = !e4, s3.shown = c3, t2.c.setAlpha(c3 ? 0.5 : 1);
    }, a2);
  }, jade: { actions: sn, empty: or }, badges: (e3) => {
    let t2 = e3.add(new L(i2, { dir: `row`, align: `center`, gap: 5 }));
    t2.add(new R(i2, 14, `hearts`));
    let n3 = t2.add(new F(i2, {}, { px: i2.fs(`xs`), weight: 700, color: M.pink600 }));
    H(t2, () => {
      n3.text = k.partner ?? ``, t2.shown = !!k.partner;
    }, a2);
  } }));
  if (r2.onPower) {
    let e3 = u2.power;
    e3.onTap(r2.onPower, () => gt(e3.scene, z(e3), E(`ui.grow.tab`), E(`ui.grow.tip`)));
  }
  let d2 = 0, f2 = 0, p2 = t(() => k.power ?? 0);
  e2.onDispose(() => clearTimeout(f2));
  let m2 = () => u2.set({ sect: k.sect, gender: k.appearance?.gender, realm: k.realm ?? 0, layer: k.layer ?? 1, outfit: Be(`outfit`), bg: Be(`bg`), back: Be(`back`), spirit: Be(`spirit`), ml: ee(k.ml), name: k.name, title: r2.title ? r2.title() : k.titles?.on, power: k.power ?? 0, delta: d2 || void 0, equipment: k.equipment ?? {}, legacyGearSlots: k.legacyGearSlots });
  return H(u2, () => {
    let e3 = k.power ?? 0;
    t(() => {
      p2 && e3 !== p2 && (d2 += e3 - p2, clearTimeout(f2), f2 = window.setTimeout(() => {
        d2 = 0, m2();
      }, 3e3)), p2 = e3;
    }), m2();
  }, a2), H(c2, () => {
    k.sect, k.equipment, k.power, k.inventory, k.realm, k.layer, k.legacyGearSlots, t(() => {
      s2 = _n(), u2.setBetterSlots(s2);
      for (let e3 of g) u2.cell(e3).set({ actions: xn(e3, k.equipment?.[e3] ?? null, s2) });
    });
  }, a2), r2.tv && (l2 = $n(e2, c2, true)), { doll: u2, wrap: c2 };
}
function $n(e2, t2, n2 = false, r2) {
  if (Z()) return tr(e2, t2, n2, r2 ?? (() => n2));
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = t2.add(new L(i2, { dir: `col`, align: `stretch`, pad: [0, 2] })), s2 = o2.add(new Hn(i2, {}, M.gold500, n2 ? { px: i2.fs(O.narrow && !O.short ? `xs` : `sm`), weight: 700, color: `#ffffff`, halo: M.navy900, stroke: 3, shadowY: 1 } : void 0)), c2 = false;
  return o2.onTap(() => {
    c2 && A(`canhGioi`);
  }), H(o2, () => {
    let e3 = Le(k);
    c2 = e3.ready, o2.sound = e3.ready, s2.set(e3.value, e3.label);
  }, a2), o2;
}
var er = class extends ht {
  v = 0;
  constructor(e2, t2, n2) {
    super(e2, t2, (e3, t3, r2, i2) => {
      let a2 = i2 / 2;
      if (e3.beginPath(), e3.roundRect(0, 0, r2, i2, a2), e3.fillStyle = n2 ? `#12224a` : `#bec6da`, e3.fill(), n2 && (e3.lineWidth = t3, e3.strokeStyle = `rgba(5,12,32,0.9)`, e3.stroke()), this.v <= 0) return;
      let o2 = e3.createLinearGradient(0, 0, 0, i2);
      n2 ? (o2.addColorStop(0, `#ffeb8a`), o2.addColorStop(0.55, `#ffd25a`), o2.addColorStop(1, `#f0b940`)) : (o2.addColorStop(0, `#d29a3c`), o2.addColorStop(1, `#bf8a2c`)), e3.fillStyle = o2, e3.beginPath(), e3.roundRect(0, 0, Math.max(i2, r2 * this.v), i2, a2), e3.fill();
    });
  }
  set(e2) {
    e2 = Math.max(0, Math.min(1, e2)), e2 !== this.v && (this.v = e2, this.update(`${e2}`));
  }
};
function tr(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = (e3) => X(i2, e3), s2 = (e3) => J(i2, e3), c2 = { px: s2(19.5), weight: 800, color: `#ffffff`, halo: M.navy900, stroke: 4, shadowY: 0 }, l2 = n2 ? { px: s2(16.7), weight: 800, color: M.ink900, halo: void 0, stroke: void 0 } : { px: s2(8.5), weight: 800, color: M.ink900 }, u2 = t2.add(new L(i2, n2 ? { dir: `col`, align: `stretch`, gap: o2(7), pad: [0, o2(12), o2(10), o2(12)] } : { dir: `row`, align: `center`, pad: [o2(4), o2(1), o2(4), o2(1)] })), d2 = null, f2 = new F(i2, { shrink: 1 }, l2), p2 = new F(i2, { shrink: 0 }, l2), m2 = new er(i2, n2 ? { h: o2(12) } : { h: o2(5.4), grow: 1, shrink: 1 }, n2);
  if (n2) {
    let e3 = u2.add(new L(i2, { dir: `row`, align: `center`, pad: [0, o2(3), 0, o2(2)] }));
    e3.add(f2), d2 = e3.add(new L(i2, { grow: 1 })), e3.add(p2), u2.add(m2);
  } else u2.add(f2), u2.add(new L(i2, { w: o2(9) })), u2.add(m2), u2.add(new L(i2, { w: o2(20) })), u2.add(p2);
  let h2 = false, g2 = null;
  return u2.onTap(() => {
    h2 && A(`canhGioi`);
  }), H(u2, () => {
    let e3 = Le(k), [t3, i3] = zt(e3.label);
    h2 = e3.ready, u2.sound = e3.ready, f2.text = O.touch ? t3.replace(/\s*[(（](?:key\s+)?B[)）]\s*$/u, ``) : t3, p2.text = i3, p2.shown = !!i3, m2.set(e3.value), d2?.parent && (d2.shown = !!i3, d2.parent.lay.justify = i3 ? `start` : `center`);
    let a3 = n2 && r2();
    if (a3 !== g2) {
      g2 = a3;
      for (let e4 of [f2, p2]) e4.style(a3 ? c2 : l2);
      n2 && (u2.lay.pad = a3 ? [o2(2), o2(20), o2(19), o2(16)] : [o2(4), o2(11), 0, o2(10)]);
    }
  }, a2), u2;
}
function nr(e2, t2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = (e3) => X(i2, e3), s2 = t2.add(new L(i2, { dir: `row`, align: `center`, gap: o2(10), pad: [o2(2), 0, 0, 0] })), l2 = o2(O.dev === `tablet` ? 30 : 50), u2 = s2.add(new wn(i2, { w: l2, h: l2 }, ``)), d2 = s2.add(new F(i2, { shrink: 1 }, { px: J(i2, O.dev === `tablet` ? 16 : 18), weight: 800, color: `#ffffff`, halo: M.navy900, stroke: 4, shadowY: 0 }));
  H(s2, () => {
    let e3 = k.sect, i3 = e3 ? c[e3] : void 0, a3 = r2() && !!i3;
    s2.shown = a3, t2.realm.badge && (t2.realm.badge.shown = !a3), a3 && e3 && i3 && (u2.shown = de(`sect/crest-${e3}`), u2.shown && u2.src(T(`sect/crest-${e3}`)), d2.text = `${j.sect(e3)} · ${he(`content.faction.${i3.faction}.name`, n[i3.faction])}`);
  }, a2);
}
function rr(e2, t2, n2, r2, i2, a2) {
  let o2 = t2.fs(O.short ? `xs` : `md`), s2 = e2.add(new L(t2, { dir: `row`, align: `start`, gap: 8 }));
  s2.add(new L(t2, { pad: [2, 0, 0, 0] })).add(new Lt(t2, n2, Math.round(o2 * 1.5))), s2.add(new pt(t2, { grow: 1, shrink: 1 }, { px: o2, weight: a2 ? 800 : 600, color: a2 ? N.down : N.body }, 1.4, 0, r2)).setWrap(i2 - Math.round(o2 * 1.5) - 8);
}
var ir = (e2, t2) => (t2.lay.grow = 1, e2.add(t2), O.short && t2.set({ dims: { h: Kt(38) }, px: Ht(t2.root, 15) }), t2);
function ar(e2) {
  let t2 = Ne(`menhLuan`), n2 = t2 ? ee(k.ml) : 0, r2 = n2 ? E(`ui.ml.wornNamed`, { q: j.rarity(n2) }) : E(`ui.win.menhLuan`);
  xt(e2.scene, z(e2), { width: 320, title: r2, icon: `menh-luan` }, (e3, n3, r3, i2) => {
    e3.lay.gap = 10, rr(e3, r3, `lotus`, E(`ui.ml.lockedSub`), i2), t2 ? ir(n3, new V(r3, {}, { size: O.ctl, variant: `line`, icon: `menh-luan`, text: E(`ui.char.openMl`) }, () => {
      Ce(`menhLuan`, true), _t();
    })) : (rr(e3, r3, `padlock`, E(`ui.ml.locked`, { level: j.level(54) }), i2, `need`), ir(n3, new V(r3, {}, { size: O.ctl, variant: `line`, icon: `lotus`, text: E(`ui.win.tuLuyen`) }, () => {
      A(`canhGioi`), _t();
    })));
  });
}
function or(e2) {
  xt(e2.scene, z(e2), { width: 320, title: E(`ui.char.jadeSlot`), icon: `mac-ngoc-g1` }, (e3, t2, n2, r2) => {
    rr(e3, n2, `lotus`, E(`ui.char.jadeSlotEmpty`), r2);
  });
}
function sr(e2, t2, n2) {
  let r2 = n2.get(t2), i2 = E(`ui.char.emptySlot`, { slot: j.slot(t2) }), a2 = O.narrow, o2 = jt(e2.scene, 320) - 28;
  St(e2.scene, z(e2), (e3, t3, n3) => {
    if (e3.lay.gap = 10, e3.add(new pt(n3, {}, { px: n3.fs(O.short ? `sm` : `lg`), weight: 800, color: N.title }, 1.2, 0, i2)).setWrap(o2 - yt(n3)), r2) {
      let i3 = e3.add(new L(n3, { dir: `row`, align: `center`, gap: 10 })), o3 = i3.add(new vn(n3, {}, { size: a2 ? 52 : 60, still: true }));
      o3.item = r2.it;
      let s2 = i3.add(new L(n3, { dir: `col`, gap: 4, grow: 1, shrink: 1, w: 0 })), c2 = d[r2.it.q ?? 0];
      s2.add(new pt(n3, {}, { px: n3.fs(O.short ? `xs` : `md`), weight: 800, color: c2 ? ot(c2.color, 72, M.navy900) : M.ink900 }, 1.2, 2, j.item(r2.it.id))), c2 && s2.add(new Ct(n3, {}, { text: j.rarity(r2.it.q ?? 0), color: c2.color, solid: true }));
      let l2 = s2.add(new L(n3, { dir: `row`, align: `center`, gap: 4 }));
      l2.add(new Lt(n3, `crossed-swords`, a2 ? 18 : 22)), l2.add(new F(n3, {}, { px: n3.fs(O.short ? `xs` : `sm`), weight: 800, color: N.up }, E(`ui.char.powerGain`, { n: D(r2.gain) }))), ir(t3, new V(n3, {}, { size: O.ctl, variant: `gold`, icon: `robe`, text: E(`ui.item.equip`) }, () => {
        tn(r2.it), _t();
      }));
    } else rr(e3, n3, `present`, E(`ui.char.emptyHint`), o2), ir(t3, new V(n3, {}, { size: O.ctl, variant: `line`, icon: `knapsack`, text: E(`ui.char.openBag`) }, () => {
      Ce(`inventory`, true), _t();
    }));
  }, { width: 320, place: `center`, cloud: false });
}
var cr = () => k.kyNgo?.met ?? {}, lr = () => new Set(k.kyNgo?.ripe ?? []);
function ur() {
  let e2 = cr(), t2 = lr(), n2 = je(), r2 = (r3, i2) => t2.has(r3) && !e2[r3] ? 0 : e2[r3] ? 1 : n2 >= i2 ? 2 : 3;
  return [...te].sort((e3, t3) => r2(e3.id, e3.vip) - r2(t3.id, t3.vip) || e3.vip - t3.vip || m[t3.id].tier - m[e3.id].tier);
}
var dr = () => te.filter((e2) => cr()[e2.id]).length, fr = (e2) => e2 < w[2] ? w[2] : e2 < w[3] ? w[3] : w[4], pr = () => {
  Ae.topupTab = `vip`, Ce(`topup`, true);
}, mr = (e2) => We(m[e2].mods).join(` · `), hr = () => ({ bestiary: k.bestiary }), gr = f.filter((e2) => e2.stat === `dex`), _r = (e2) => gr.find((t2) => e2 < t2.at), vr = (e2) => gr.filter((t2) => e2 >= t2.at).at(-1)?.at ?? 0, yr = (e2) => Math.max(0, ((k.effects ?? []).find((e3) => e3.id === `theBachYeu`)?.ends ?? 0) - e2), br = (e2) => (k.bestiary?.[e2] ?? 0) > 0, xr = (e2, t2) => t2.reduce((t3, n2) => t3 + oe(e2, n2), 0), Sr = () => ce.some((e2) => e2.mons.some(br)), Cr = (e2) => ce.filter((t2) => !le(e2, t2) && (t2.map === k.map || t2.mons.some(br))), wr = (e2) => {
  we.windows.character = false, Ie(e2);
}, Tr = () => {
  ke(`card`);
}, Er = (e2) => ce.find((t2) => t2.mons.includes(e2)).map, Dr = ce[0].mons[0], Or = { head: 16.5, title: 14.3, sub: 12, sect: 17.8 };
function kr(e2) {
  if (!Z() || O.dev === `phone`) return;
  let t2 = e2.root, n2 = (e3) => J(t2, e3), r2 = (e3) => {
    e3 instanceof K && (e3.ti.style({ px: n2(Or.title), weight: 800 }), e3.sb?.style({ px: n2(Or.sub), weight: 500 })), e3 instanceof B && e3.title && e3.title.style({ px: n2(Or.head) });
    for (let t3 of e3.kids) r2(t3);
  };
  r2(e2);
}
var Ar = { head: [23, 25], id: [49, 20, 15.6, 60], feat: [39, 21, 16.7, 55], feHead: [22, 30], trait: [20.5, 27, 16.3, 16.5, 17.5], swap: [130, 116, 31, 15.6, 22] }, jr = { head: [15, 19], id: [29, 12, 10, 38], feat: [25, 14, 10.5, 40], feHead: [15, 21], trait: [14, 19.5, 11.5, 11, 10.2], swap: [99, 81, 26, 10.5, 15], sp: { banner: 182, boxTop: 2, gap: 12, rowTop: [6.9, 4.7, 5.9], bullet: 0, marks: 14.2 } }, Mr = () => Z() ? O.dev === `phone` ? jr : Ar : null;
function Nr(e2, t2) {
  let n2 = e2.root, r2 = (e3) => X(n2, e3), i2 = (e3) => J(n2, e3);
  Qr(e2, i2(t2.feHead[0]), r2(t2.feHead[1]), false), t2.sp && O.dev === `phone` && (e2.rows.lay.pad = [r2(t2.sp.rowTop[1]), 0, 0, 0]);
  let a2 = (e3) => {
    if (e3 instanceof G && (e3.opts = { rowGap: 0 }), e3 instanceof Wt) {
      let [a3, o2] = e3.kids;
      a3 instanceof R && (a3.lay.w = a3.lay.h = r2(t2.feat[0]), a3.c.setAlpha(1));
      let [s2, c2] = o2.kids;
      s2.style({ px: i2(t2.feat[1]), weight: 800, color: N.title, ls: Y(n2, i2(t2.feat[1])) }), c2.style({ px: i2(t2.feat[2]), weight: 500, ls: Y(n2, i2(t2.feat[2])) }), e3.lay.minH = r2(t2.feat[3]);
    }
    for (let t3 of e3.kids) a2(t3);
  };
  a2(e2);
}
function Pr(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = O.narrow, o2 = Mr();
  o2 && O.dev === `phone` && t2.add(new Rr(e2));
  let s2 = O.dev === `phone` ? o2?.sp : void 0;
  s2 && (t2.lay.gap = 0);
  let l2 = t2.add(new L(r2, { dir: `col`, align: `stretch`, gap: s2 ? X(r2, s2.gap) : o2 ? X(r2, 12) : 12, grow: 1, ...s2 ? { pad: [X(r2, s2.boxTop), 0, 0, 0] } : o2 && { pad: [X(r2, 11), 0, 0, 0] } })), u2 = !o2 && O.narrow && !O.short, d2 = () => {
    let e3 = ve();
    return { bosses: k.record?.bosses ?? 0, pvp: k.record?.pvpKills ?? 0, tower: k.tower ?? { solo: 0, party: 0 }, titles: k.titles?.own?.length ?? 0, cos: e3 ? v(e3) : 0, dao: k.dq?.vi ?? 0 };
  };
  U(l2, () => JSON.stringify([k.sect, k.origin, k.originPending, k.root, k.partner, Se.guild?.name, Se.guild?.emblem, !!k.dq?.vi, k.equipment ? Object.values(k.equipment).map((e3) => e3?.id) : null, u2 && [k.titles?.on, k.titles?.own?.length, dr(), Ne(`kyNgo`)]]), () => {
    let t3 = k.sect, f2 = Se.guild, p2 = (e3) => Fr(r2, e3, o2);
    if (t3 && !o2) {
      let e3 = Hr(r2, l2, t3);
      p2(a2 ? l2.add(new yn(r2, {}, 6, 6)) : e3.parent.parent.add(new L(r2, { dir: `col`, align: `stretch`, gap: 6, shrink: 0 })));
    }
    let m2 = O.dev === `tablet` && r2.scene.scale.height > r2.scene.scale.width;
    Ur(r2, l2, { sect: t3, origin: k.originPending ? void 0 : k.origin, root: k.root, guild: f2?.name, emblem: f2?.emblem, partner: k.partner }, { root: () => A(`linhCan`), guild: () => Ce(`guild`, true), partner: () => {
      Me.view = `partner`, Ce(`companion`, true);
    } }, void 0, Yt(2, true), o2 ? { z: o2, aside: t3 && O.dev !== `phone` && !m2 ? p2 : void 0, rowTop: s2?.rowTop[0] } : void 0), o2 && t3 && m2 && p2(l2.add(new yn(r2, {}, 6, 6)));
    let h2 = l2.add(new Ut(r2, {}, { ...d2(), columns: 3, onTitles: n2.onTitles, onCos: () => Ce(`avatar`, true) }));
    o2 && Nr(h2, o2), H(h2, () => h2.setCounts(d2(), !!o2), i2), t3 && c[t3] && (o2 ? Lr(l2.add(new Gn(r2, {}, t3, { cols: 2, side: true, fit: Ir(r2, o2) })), o2) : Wr(r2, l2, t3)), l2.add(new Xt(r2, {}, k.equipment ?? {})), u2 && l2.add(new Br(r2, Vr(r2, e2.inner() - 100, n2.onTitles))), o2 || kr(l2);
  }, i2);
}
function Fr(e2, t2, n2) {
  let r2 = (r3, i2, a2, o2) => {
    if (!n2) {
      let n3 = t2.add(new Dt(e2, {}, { text: r3, icon: i2, size: `sm` }, () => o2(n3)));
      return;
    }
    let s2 = (t3) => X(e2, t3), c2 = t2.add(new V(e2, { shrink: 0 }, { variant: `line`, icon: i2, text: r3 }, () => o2(c2)));
    $(c2, { w: s2(n2.swap[a2]), h: s2(n2.swap[2]), px: J(e2, n2.swap[3]), icon: s2(n2.swap[4]) });
  };
  r2(E(`ui.item.sectSwapTitle`), l[ne]?.icon, 0, (t3) => Kn(e2.scene, z(t3))), r2(E(`ui.char.genderSwap`), l[ie]?.icon, 1, (t3) => Jn(e2.scene, z(t3), ie, (n3) => qn(e2.scene, z(t3), n3)));
}
function Ir(e2, t2) {
  let n2 = O.dev === `phone`, r2 = (t3) => X(e2, t3);
  return { text: J(e2, t2.trait[2]), head: J(e2, t2.trait[0]), mark: J(e2, t2.trait[3]), cycle: J(e2, t2.trait[4]), ls: n2 ? 0 : Y(e2, J(e2, t2.trait[2])), ...n2 && { weight: 700 }, deep: { pad: n2 ? [r2(1.5), r2(5)] : [r2(4), r2(12)] } };
}
function Lr(e2, t2) {
  let n2 = O.dev === `phone` ? t2.sp : { rowTop: [0, 0, 7], bullet: 7, marks: 9 }, r2 = (t3) => X(e2.root, t3), i2 = (a2) => {
    a2 instanceof B && a2.title && (Qr(a2, J(e2.root, t2.trait[0]), r2(t2.trait[1]), false), n2 && (a2.rows.lay.pad = [r2(n2.rowTop[2]), 0, 0, 0], a2.rows.lay.gap = r2(n2.bullet)));
    for (let e3 of a2.kids) i2(e3);
  };
  i2(e2), n2 && (e2.lay.gap = (e2.lay.gap ?? 8) + r2(n2.marks));
}
var Rr = class extends L {
  bg;
  heroBox;
  text;
  btns;
  plate;
  plateId = ``;
  hero = null;
  sig = ``;
  nm;
  rl;
  crest;
  sn;
  fac;
  facL;
  role;
  HB;
  baseHeight;
  constructor(e2) {
    let r2 = e2.root, i2 = (t2) => e2.crash(t2), a2 = (e3) => X(r2, e3), o2 = (e3) => J(r2, e3), s2 = a2(jr.sp?.banner ?? 162);
    super(r2, { h: s2, shrink: 0 }), this.baseHeight = s2, this.HB = a2(235), this.bg = this.add(new Vn(r2, { abs: { x: 0, y: 0 } })), this.bg.card = { r: 0, f: 0 }, this.bg.wash = true, this.bg.frame = () => ({ zoom: 1.5, at: [1, 0.25] }), this.heroBox = this.add(new L(r2, { abs: { x: 0, y: 0 } })), this.plate = this.add(new L(r2, { abs: { x: a2(15), y: a2(7.5) } }));
    let l2 = { color: `#ffffff`, halo: M.navy900, shadowY: 0 };
    this.text = this.add(new L(r2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: 0 })), this.nm = this.text.add(new F(r2, {}, { px: o2(24.5), weight: 900, stroke: 5, ...l2 })), this.rl = this.text.add(new F(r2, {}, { px: o2(13.5), weight: 800, stroke: 4, ...l2 }));
    let u2 = this.text.add(new L(r2, { dir: `row`, align: `center`, gap: a2(5), pad: [a2(4), 0, 0, 0] }));
    this.crest = u2.add(new wn(r2, { w: a2(42), h: a2(42) }, ``));
    let d2 = u2.add(new L(r2, { dir: `col`, align: `start`, gap: 0 }));
    this.sn = d2.add(new F(r2, {}, { px: o2(13.5), weight: 900, stroke: 5, ...l2 })), this.fac = d2.add(new L(r2, { dir: `row`, align: `center`, gap: a2(3) }));
    let f2 = this.fac.add(new L(r2, { w: a2(11), h: a2(11) })), p2;
    this.facL = this.fac.add(new F(r2, {}, { px: o2(10.5), weight: 800, color: M.jade700, halo: `#ffffff`, stroke: 3, shadowY: 0 })), this.role = this.fac.add(new F(r2, {}, { px: o2(10.5), weight: 800, color: M.navy900, halo: `#ffffff`, stroke: 3, shadowY: 0 })), this.btns = this.add(new L(r2, { abs: { r: a2(16), b: a2(10) }, dir: `row`, align: `center`, gap: a2(8) })), Fr(r2, this.btns, jr), H(this, () => {
      let e3 = k.sect, i3 = e3 ? c[e3] : void 0;
      this.bg.set(fe(Be(`bg`), e3), e3 ? c[e3]?.colors.accent : void 0), this.nm.text = k.name ?? ``, this.rl.text = j.realmAt(k.realm ?? 0, k.layer ?? 1), this.btns.shown = !!e3, this.crest.shown = !!e3 && de(`sect/crest-${e3}`), e3 && this.crest.shown && this.crest.src(T(`sect/crest-${e3}`)), this.sn.text = e3 ? j.sect(e3) : ``, this.fac.shown = !!i3, p2 !== i3?.faction && (p2 = i3?.faction, f2.clear(), p2 && f2.add(new Mt(r2, {}, p2, a2(11)))), i3 && (this.facL.text = he(`content.faction.${i3.faction}.name`, n[i3.faction]), this.facL.style({ color: i3.faction === `chinh` ? M.jade700 : M.rose700 }), this.role.text = `· ${he(`content.sect.${e3}.role`, i3.role).split(` · `)[0]}`);
      let o3 = { ...Ve() }, s3 = JSON.stringify(o3), l3 = k.titles?.on ?? ``;
      t(() => {
        s3 !== this.sig && (this.sig = s3, this.setHero(o3)), l3 !== this.plateId && (this.plateId = l3, this.plate.clear(), l3 && this.plate.add(jn(r2, {}, l3, a2(14), false)));
      });
    }, i2);
  }
  setHero(e2) {
    let t2 = this.hero;
    if (this.hero = this.heroBox.add(new It(this.root, { abs: { x: 0, y: 0 } }, e2, this.HB, 0, void 0, { cosmeticsOnly: true, liveOnly: true })), t2) {
      let e3 = t2;
      this.hero.ready.then(() => e3.parent?.remove(e3), () => e3.parent?.remove(e3));
    }
    this.root.dirty();
  }
  intrinsic() {
    return [0, 0];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = (e3) => X(this.root, e3), a2 = this.HB;
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.heroBox.lay.abs = { x: i2(84) - a2 * 0.47, y: i2(107) - a2 * 0.433 };
    let o2 = n2 - i2(148), s2 = (e3) => J(this.root, e3);
    if (zr([this.nm], s2(24.5), o2), zr([this.rl], s2(13.5), o2), zr([this.sn], s2(13.5), o2 - i2(47)), this.fac.shown) {
      let e3 = o2 - i2(64), t3 = zr([this.facL, this.role], s2(10.5), e3) <= e3 + 0.5;
      this.role.shown !== t3 && (this.role.shown = t3);
    }
    this.text.measure();
    for (let e3 of this.kids) e3 !== this.text && e3.shown && e3.measure();
    let c2 = Math.max(i2(140), Math.min(n2 - this.text.mw - i2(8), i2(238) - this.text.mw / 2)), l2 = i2(15) + this.plate.mw + i2(5) > c2 ? i2(12.5) + this.plate.mh : i2(16);
    this.text.lay.abs = { x: c2, y: l2 };
    let u2 = this.btns.shown ? this.btns.mh + i2(10) : 0, d2 = Math.max(this.baseHeight, Math.ceil(l2 + this.text.mh + u2 + i2(5)));
    this.lay.h !== d2 && (this.lay.h = d2, this.root.dirty()), super.arrange(e2, t2, n2, r2);
  }
};
function zr(e2, t2, n2) {
  let r2 = e2.reduce((e3, n3) => e3 + n3.boxW / n3.k * t2 / n3.fontPx, 0), i2 = r2 > n2 ? Math.max(0.7, n2 / r2) : 1, a2 = e2.reduce((e3, t3) => e3 + t3.boxW / t3.k, 0) > n2 + 0.5;
  for (let n3 of e2) Math.abs(n3.fontPx - t2 * i2) > (a2 ? 0.01 : 0.3) && n3.style({ px: t2 * i2 });
  return e2.reduce((e3, t3) => e3 + t3.boxW / t3.k, 0);
}
var Br = class extends L {
  inner;
  constructor(e2, t2) {
    super(e2, { dir: `col`, align: `stretch`, grow: 1 }), this.inner = this.add(t2);
  }
  intrinsic() {
    return this.inner.measure(), [this.inner.mw, -(this.parent?.lay.gap ?? 0)];
  }
  arrange(e2, t2, n2, r2) {
    this.inner.shown = this.inner.mh <= r2 + 0.5, super.arrange(e2, t2, n2, r2);
  }
};
function Vr(e2, t2, n2) {
  let r2 = k.titles?.on, i2 = new B(e2, {}, { bare: true }), a2 = i2.rows.add(new Jt(e2, {}, 1, i2));
  return a2.add(new K(e2, {}, r2 ? { lead: new q(e2, {}, { size: 30, icon: `laurels`, tone: `gold` }), title: E(`ui.title.wearing`), subNode: jn(e2, {}, r2, 30, false, t2), chevron: true } : { lead: new q(e2, {}, { size: 30, icon: `laurels` }), title: E(`ui.char.titles`), sub: E(`ui.title.count`, { n: (k.titles?.own ?? []).length, max: fn().length }), muted: true, chevron: true }, n2)), Ne(`kyNgo`) && a2.add(new K(e2, {}, { lead: new q(e2, {}, { size: 30, icon: `ky-ngo` }), title: E(`ui.win.kyNgo`), value: `${dr()}/${te.length}`, chevron: true }, () => Te(`book`))), i2;
}
function Hr(e2, t2, r2, i2, a2) {
  let o2 = c[r2], s2 = o2?.colors.accent ?? M.sky700, l2 = O.narrow, u2 = t2.add(new L(e2, { dir: `row`, align: `center`, gap: a2 ? a2.gap : l2 ? 10 : 14 })), d2 = a2 ? a2.crest : l2 ? 52 : 68;
  de(`sect/crest-${r2}`) && u2.add(new wn(e2, { w: d2, h: d2 }, T(`sect/crest-${r2}`), { shadows: [[2, 3, st(0.3)]] }));
  let f2 = u2.add(new L(e2, { dir: `col`, align: `stretch`, gap: 3, grow: 1, shrink: 1 }));
  f2.add(new W(e2, {}, { px: i2 ?? e2.fs(`xl`), weight: 800, color: ot(s2, 50, M.navy900) }, j.sect(r2), 1.2));
  let p2 = f2.add(new yn(e2, {}, 6, 2));
  if (!o2) return p2;
  let m2 = p2.add(new L(e2, { dir: `row`, align: `center`, gap: 4 }));
  return m2.add(new Mt(e2, {}, o2.faction, a2 ? Math.round(a2.sub * 1.1 / e2.k) : l2 ? 14 : 16)), m2.add(new F(e2, {}, { px: a2 ? a2.sub : e2.fs(`xs`), weight: 700, color: o2.faction === `chinh` ? M.jade700 : M.rose700 }, he(`content.faction.${o2.faction}.name`, n[o2.faction]))), p2.add(new W(e2, {}, { px: a2 ? a2.sub : e2.fs(`xs`), weight: 500, color: N.body }, he(`content.sect.${r2}.role`, o2.role), 1.25)), p2;
}
function Ur(e2, t2, n2, r2, l2, u2 = Yt(2, true), d2) {
  let f2 = n2.sect && c[n2.sect]?.colors.accent || M.sky700, p2 = (t3) => X(e2, t3), m2 = d2 ? p2(d2.z.id[0]) : O.narrow ? 30 : 36, h2 = d2 ? { minH: p2(d2.z.id[3]), pad: [0, 0] } : !O.narrow && !O.touch ? { minH: 0, pad: [4, 0] } : {}, g2 = t2.add(new B(e2, {}, { label: E(`ui.char.identity`), icon: `person`, tone: f2, bare: true, aside: !!d2?.aside }));
  d2 && g2.title?.style({ color: ot(f2, 22, M.navy800) }), d2 && (Qr(g2, J(e2, d2.z.head[0]), p2(d2.z.head[1]), d2.line ?? false), d2.aside && g2.aside && (g2.aside.lay.gap = p2(8), d2.aside(g2.aside)), d2.rowTop && (g2.rows.lay.pad = [p2(d2.rowTop), 0, 0, 0]));
  let _2 = g2.rows.add(new Jt(e2, {}, u2, g2));
  if (d2 && (_2.noSep = true), n2.origin && _2.add(new K(e2, h2, { lead: new q(e2, {}, { size: m2, icon: En[n2.origin] }), title: j.origin(n2.origin), sub: E(`ui.create.step.origin`), wrap: true })), n2.root) {
    let t3 = n2.root, c2 = a(t3), u3 = i(t3), f3 = x(t3), g3 = new yn(e2, {}, d2 ? p2(2) : 6, 0);
    g3.add(new W(e2, {}, { px: d2 ? J(e2, d2.z.id[2]) : e2.fs(`xs`), weight: 500, color: N.sub, ...d2 && { ls: Y(e2, J(e2, d2.z.id[2])) } }, E(`ui.char.rootLine`, { mark: j.mark(s(t3)), n: o(t3, c2) }), 1.25)), f3 && g3.add(new F(e2, {}, { px: d2 ? J(e2, d2.z.id[2] * 0.8) : e2.fs(`sm`), weight: 700, color: M.gold500, ...d2 && { ls: 2.5 * Y(e2, J(e2, d2.z.id[2] * 0.8)) } }, `★`.repeat(f3))), _2.add(new K(e2, h2, { lead: new q(e2, {}, { size: m2, icon: Tn[c2] }), title: De(t3), titleColor: u3.startsWith(`#`) ? ot(u3, 62, M.ink900) : void 0, subNode: g3, wrap: true, chevron: !!r2, tip: l2 ? () => [De(t3), l2()] : void 0 }, r2?.root));
  }
  if (_2.add(new K(e2, h2, { lead: n2.guild ? new Un(e2, {}, { emblem: n2.emblem, size: m2 }) : new q(e2, {}, { size: m2, icon: `pagoda` }), title: n2.guild || E(`ui.pmenu.noGuild`), sub: E(`ui.win.guild`), muted: !n2.guild, wrap: true, chevron: !!r2 }, r2?.guild)), (r2 || n2.partner) && _2.add(new K(e2, h2, { lead: new q(e2, {}, { size: m2, icon: `hearts`, tone: `gold` }), title: n2.partner || E(`ui.char.noPartner`), titleColor: n2.partner ? ot(M.pink600, 62, M.ink900) : void 0, sub: E(`ui.friend.bond`), muted: !n2.partner, wrap: true, chevron: !!r2 }, r2?.partner)), d2) for (let t3 of _2.kids) t3 instanceof K && (t3.ti.style({ px: J(e2, d2.z.id[1]), weight: 800, ls: Y(e2, J(e2, d2.z.id[1])) }), t3.sb?.style({ px: J(e2, d2.z.id[2]), weight: 500, ls: Y(e2, J(e2, d2.z.id[2])) }));
}
function Wr(e2, t2, n2) {
  if (!O.narrow || O.short) {
    t2.add(new Gn(e2, {}, n2, { cols: 2 }));
    return;
  }
  let r2 = t2.add(new L(e2, { dir: `col`, align: `stretch`, gap: 8 })), i2 = r2.add(new Bt(e2, {}, `row`, [1, 1], 12));
  for (let [t3, r3, a2, o2] of [[`ui.sectTraits.good`, `sparkles`, M.jade600, j.sectStrengths(n2)], [`ui.sectTraits.bad`, `bleeding-wound`, M.rose600, j.sectWeaknesses(n2)]]) {
    let s2 = i2.add(new B(e2, {}, { label: E(t3), icon: r3, tone: a2, bare: true })).rows.add(new K(e2, {}, { title: o2[0], wrap: true, chevron: true }, () => Gr(s2, n2)));
  }
  r2.add(new Gn(e2, {}, n2, { list: false }));
}
function Gr(e2, t2) {
  xt(e2.scene, z(e2), { title: () => j.sect(t2), icon: `yin-yang`, width: 420, place: `down` }, (e3, n2, r2) => {
    e3.lay.gap = 10;
    let i2 = e3.add(new Bt(r2, {}, `row`, [1, 1], 8));
    for (let [e4, n3, a2, o2, s2] of [[`ui.sectTraits.good`, `sparkles`, M.jade600, [M.jade100, `#f2fbf5`], j.sectStrengths(t2)], [`ui.sectTraits.bad`, `bleeding-wound`, M.rose600, [M.rose100, `#fff5f5`], j.sectWeaknesses(t2)]]) {
      let t3 = i2.add(new P(r2, { dir: `col`, align: `stretch`, gap: 6, pad: [8, 8, 10, 8] }, `traits-${e4}`, { r: I.lg, fill: [[0, o2[0]], [1, o2[1]]] })), c2 = t3.add(new L(r2, { dir: `row`, align: `center`, justify: `center`, gap: 4 }));
      c2.add(new Lt(r2, n3, Kt(16))), c2.add(new F(r2, {}, { px: Ht(r2, 16), weight: 800, color: ot(a2, 80, M.navy900) }, E(e4))), c2.add(new Lt(r2, n3, Kt(16)));
      for (let e5 of s2) {
        let i3 = t3.add(new L(r2, { dir: `row`, align: `start`, gap: 6 }));
        i3.add(new L(r2, { pad: [2, 0, 0, 0] })).add(new Lt(r2, n3, Kt(14))), i3.add(new W(r2, { grow: 1, shrink: 1, w: 0 }, { px: Ht(r2, 13), weight: 600, color: N.title }, e5, 1.3));
      }
    }
    e3.add(new Gn(r2, {}, t2, { list: false }));
  });
}
var Kr = { head: 21, coin: 30, coinN: 15.5, band: 12.5, help: 28, hGap: 13, cardH: 72, cardGap: [14, 6], cardR: 10, icon: 50, cPad: 14, cGap: 10, name: 15.5, val: 18.5, gain: 12.5, plus: 28, plusR: 12, sIcon: 25.5, sLbl: 17, sVal: 18.5, sRow: 30, sGap: 19, sCol: [17, 26], sTop: 11, tlIcon: 31.5, tlHead: 19.8, medal: 64, medalLbl: 17.5, tlTop: 8, fBtn: [105, 35, 14.6], fGold: [200, 43.5, 20.5, 26], fPlan: 14.5, pick: [37, 16.5], mGap: 8, dLeft: 11, fSave: [132, 35, 15.5], fPow: 17 }, qr = { head: 12, coin: 22, coinN: 11, band: 10, help: 21.7, hGap: 7, cardH: 45.5, cardGap: [6, 4], cardR: 5, icon: 29, cPad: 8.3, cGap: 10.5, name: 10.5, val: 13.5, gain: 9, plus: 22, plusR: 7, sIcon: 13, sLbl: 10.5, sVal: 11, sRow: 17, sGap: 6, sCol: [5.4, 6], sTop: 6, tlIcon: 13.4, tlHead: 10.5, medal: 33, medalLbl: 10, tlTop: 5, fBtn: [80, 29, 11], fGold: [109, 29, 13.5, 15], fPlan: 8.5, pick: [28, 12.5], mGap: 5, dLeft: 0, fSave: [74, 29, 11], fPow: 11.5 }, Jr = { ...Kr, icon: 38, cPad: 8, cGap: 6, plus: 24, plusR: 6, mGap: 5, name: 14, val: 17, gain: 11, sIcon: 20, sLbl: 14, sVal: 16.5, sGap: 8, sCol: [6, 8] }, Yr = { ...Jr, sIcon: 18, sLbl: 13, sVal: 15, sGap: 6, sCol: [4, 4] }, Q = () => Z() ? O.dev === `phone` ? qr : O.dev === `tablet` ? _e.w > _e.max ? Jr : Yr : Kr : null, Xr = class extends F {
  px0;
  fitKey = ``;
  short = ``;
  constructor(e2, t2, n2, r2 = ``) {
    super(e2, { shrink: 1, ...t2 }, n2, r2), this.px0 = n2.px ?? e2.fs(`md`);
  }
  arrange(e2, t2, n2, r2) {
    let i2 = `${Math.round(n2)}|${this.text}`;
    n2 > 0 && this.text && i2 !== this.fitKey && (this.fitKey = i2, this.style({ px: this.px0 }), mt(this, this.px0, n2, 0.75), this.short && this.text !== this.short && this.boxW / this.k > n2 + 0.5 && (this.text = this.short)), super.arrange(e2, t2, n2, r2);
  }
};
function $(e2, t2) {
  let n2 = e2.set.bind(e2);
  return e2.set = (r2) => (n2(r2), e2.lay.h = t2.h, e2), e2.set({ px: t2.px, dims: { minW: t2.w, h: t2.h }, ...t2.icon ? { iconSize: t2.icon } : {} }), t2.icon && (e2.icon.lay.w = e2.icon.lay.h = t2.icon), e2;
}
function Zr(e2, t2) {
  let n2 = Q();
  if (!n2) {
    $r(e2, t2);
    return;
  }
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), s2 = (e3) => X(r2, e3), c2 = s2(n2.medal), l2 = t2.add(new B(r2, { pad: [s2(n2.tlTop), 0, 0, 0] }, { label: E(`ui.win.tuLuyen`), icon: `lotus`, tone: M.jade500, bare: true }));
  Qr(l2, J(r2, n2.tlHead), s2(n2.tlIcon));
  let u2 = l2.rows.add(new G(r2, {}, { cols: 5, gap: 4, rowGap: 8, width: () => l2.rows.w || t2.w || e2.inner() })), d2 = (e3, t3, i3, a2, o2, l3) => {
    let d3 = u2.add(new L(r2, { dir: `col`, align: `stretch`, gap: s2(2), pad: [s2(2), 0] })), f2 = d3.add(new L(r2, { dir: `row`, justify: `center` })).add(new L(r2, {}));
    f2.add(new q(r2, {}, { size: c2, icon: e3, iconSize: c2 * 0.72 })), o2 && (f2.add(new ct(r2, { abs: { r: -2, y: -2 } })).count = true), a2 || f2.c.setAlpha(0.55), d3.add(new W(r2, {}, { px: J(r2, n2.medalLbl), weight: 800, color: a2 ? N.title : N.off, align: `center`, ls: Y(r2, J(r2, n2.medalLbl)) }, t3, 1.2)), d3.onTap(a2 ? l3 : () => gt(d3.scene, z(d3), t3, i3)), i3 && Wn(d3, t3, i3);
  };
  U(u2, () => JSON.stringify([Zt(), Pe(k, Fe()), k.root, pe.locale]), () => {
    let e3 = Pe(k, Fe());
    for (let t4 of Zt()) d2(pn[t4.k], E(`ui.tl.tab.${t4.k}`), t4.sub, t4.open, t4.open && e3[t4.k] > 0, () => A(t4.k));
    let t3 = k.root;
    if (t3) {
      let e4 = a(t3);
      d2(Tn[e4], E(`ui.tl.tab.linhCan`), `${De(t3)} · ${E(`ui.root.pure`)} ${Dn(o(t3, e4) / 100)} · ${E(`ui.char.rootTier`, { n: C(t3, e4), max: S.length })}`, true, false, () => A(`linhCan`));
    }
  }, i2);
}
function Qr(e2, t2, n2, r2 = true) {
  let i2 = e2.title?.parent;
  if (e2.title?.style({ px: t2 }), !i2) return;
  let a2 = i2.kids[0];
  if (n2 !== void 0 && a2 instanceof R && (n2 ? a2.lay.w = a2.lay.h = n2 : a2.shown = false), !r2 && e2.title) {
    let t3 = i2.kids[i2.kids.indexOf(e2.title) + 1];
    t3 && t3 !== e2.aside && t3.c.setAlpha(0);
  }
}
function $r(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = t2.add(new B(n2, {}, { label: E(`ui.win.tuLuyen`), icon: `lotus`, tone: M.jade500, bare: true })), c2 = i2.rows.add(new G(n2, {}, { cols: 2, gap: 12, rowGap: 12, width: () => i2.rows.w || t2.w || e2.inner() }));
  U(c2, () => JSON.stringify([Zt(), Pe(k, Fe())]), () => {
    let e3 = Pe(k, Fe());
    for (let t3 of Zt()) {
      let r3 = new q(n2, {}, { size: O.touch ? 44 : 52, icon: pn[t3.k], iconSize: O.touch ? 32 : 38 }), i3 = c2.add(new K(n2, { pad: [4, 0] }, { lead: r3, title: E(`ui.tl.tab.${t3.k}`), sub: t3.sub, wrap: true, chevron: t3.open, muted: !t3.open }, () => t3.open ? A(t3.k) : gt(i3.scene, z(i3), E(`ui.tl.tab.${t3.k}`), t3.sub)));
      t3.open && e3[t3.k] > 0 && (i3.trail.add(new ct(n2, {})).count = true);
    }
    kr(i2);
  }, r2);
  let l2 = i2.rows.add(new L(n2, { dir: `col`, align: `stretch` }));
  U(l2, () => JSON.stringify([k.root, pe.locale]), () => {
    let e3 = k.root;
    if (l2.shown = !!e3, !e3) return;
    let t3 = a(e3), r3 = C(e3, t3), i3 = s(e3), c3 = O.touch ? 44 : 52, u2 = `${De(e3)} · ${E(`ui.root.pure`)} ${Dn(o(e3, t3) / 100)} · ${E(`ui.root.markTag`, { label: j.mark(i3) })} ${Dn(i3.chance * b(e3))}`, d2 = l2.add(new K(n2, { pad: [4, 0] }, { lead: new q(n2, {}, { size: c3, icon: Tn[t3], iconSize: c3 * 0.72 }), title: E(`ui.tl.tab.linhCan`), sub: u2, wrap: true, chevron: true }, () => A(`linhCan`))).trail.add(new L(n2, { dir: `row`, align: `center`, gap: 10, pad: [0, 6, 0, 0] })), f2 = E(`ui.root.talents`, { name: E(`ui.rootTalent.${t3}`) });
    S.forEach((i4, a2) => {
      let o2 = d2.add(new L(n2, { dir: `row`, align: `center`, gap: 3 }));
      o2.add(new R(n2, 14, r3 > a2 ? `check-mark` : `padlock`)), o2.add(new F(n2, {}, { px: n2.fs(`sm`), weight: 700, color: r3 > a2 ? M.jade700 : M.ink500 }, E(`ui.root.tierAt`, { p: i4 }))), Wn(o2, `${f2} · ${E(`ui.root.tierAt`, { p: i4 })}`, Ke(t3, a2, e3.variant));
    }), kr(l2);
  }, r2);
}
function ei(e2, t2, n2, r2) {
  let i2 = t2.root, a2 = (t3) => e2.crash(t3);
  ni(e2, t2.add(new L(i2, { dir: `row`, align: `center`, shrink: 0 })), n2);
  let o2 = Q();
  if (!O.narrow || o2) {
    r2 && t2.add(new L(i2, { grow: 1 }));
    let s2 = (r2 ?? t2).add(new L(i2, { grow: 1, shrink: 1, w: 0, dir: `row`, align: `center` })), c2 = o2 ? s2.add(new Xr(i2, { grow: 1, w: 0, pad: [0, 0, 0, X(i2, O.dev === `phone` ? 4 : 5)] }, { px: J(i2, o2.fPlan), weight: 500, color: N.body, ls: Y(i2, J(i2, o2.fPlan)) })) : s2.add(new W(i2, { grow: 1, shrink: 1 }, { px: i2.fs(`xs`), weight: 500, color: N.body }));
    O.dev !== `phone` && ti(e2, s2.add(new L(i2, { grow: 1, w: 0, dir: `row`, align: `center`, justify: `end` })), n2), H(c2, () => {
      let e3 = k.attrFree ?? 0;
      c2.shown = e3 > 0 && !n2.drafted, s2.shown = e3 > 0 || !(o2 && O.dev === `phone`), c2.text = E(`ui.char.planLine`, { plan: cn(un(e3, k.sect)) });
    }, a2);
  } else t2.add(new L(i2, { grow: 1 }));
  vi(e2, t2.add(new L(i2, { dir: `row`, align: `center`, gap: 8, shrink: 0 })), n2);
}
function ti(e2, n2, r2) {
  let i2 = n2.root, a2 = Q(), o2 = a2 ? J(i2, a2.fPow) : i2.fs(`md`), s2 = n2.add(new Xr(i2, { grow: 1, w: 0 }, { px: o2, weight: 900, color: N.up, align: `right`, ...a2 && { ls: Y(i2, o2) } }, ``));
  H(n2, () => {
    let e3 = r2.shown, i3 = r2.drafted ? t(() => an(e3)?.dp ?? 0) : 0;
    s2.text = E(`ui.char.powerGain`, { n: D(i3) }), n2.shown = i3 > 0;
  }, (t2) => e2.crash(t2));
}
function ni(e2, t2, n2) {
  let r2 = t2.root, i2 = (t3) => e2.crash(t3), a2 = Q(), o2 = (e3) => a2 ? $(e3, { w: X(r2, a2.fBtn[0]), h: X(r2, a2.fBtn[1]), px: J(r2, a2.fBtn[2]) }) : e3;
  U(t2, () => JSON.stringify([rn() > 0, !!nn(), !(k.attrFree ?? 0)]), () => {
    let e3 = !!a2 && O.dev === `phone` && !(k.attrFree ?? 0);
    if (t2.lay.grow = t2.lay.shrink = +!!e3, e3 ? t2.lay.w = 0 : delete t2.lay.w, t2.shown = rn() > 0, !t2.shown) return;
    let s2 = (t3) => (e3 && (t3.lay.grow = 1, t3.lay.shrink = 1, t3.lay.w = 0), t3);
    if (nn()) {
      let e4 = a2 ? (e5) => {
        c2.set({ variant: e5 ? `danger` : `line` }), e5 && gt(c2.scene, z(c2), E(`ui.char.washConfirm`));
      } : void 0, c2 = s2(o2(t2.add(new Et(r2, {}, { size: O.ctl, variant: `line`, text: E(`ui.char.wash`), confirm: E(`ui.char.washConfirm`), armHint: e4 }, () => n2.wash()))));
      H(c2, () => c2.set({ busy: n2.washP.on }), i2);
    } else s2(o2(t2.add(new V(r2, {}, { size: O.ctl, variant: `line`, disabled: true, reason: $t(), text: E(`ui.char.wash`) }))));
  }, i2);
}
function ri(e2, n2, i2) {
  let a2 = n2.root, o2 = (t2) => e2.crash(t2), s2 = O.narrow, c2 = O.short, l2 = (e3) => Math.round(e3 * Ze() * ye() / a2.k), u2 = Q(), d2 = (e3) => X(a2, e3), f2 = (e3) => J(a2, e3), p2 = n2.add(new L(a2, { dir: `row`, align: `center`, gap: 8 }));
  p2.add(new F(a2, { grow: 1, shrink: 1 }, { px: u2 ? f2(u2.head) : a2.fs(c2 ? `x2` : `xl`), weight: 900, color: N.title }, E(`ui.char.potential`)));
  let m2 = u2 ? d2(u2.coin) : c2 ? l2(36) : s2 ? 32 : 36, h2 = p2.add(new L(a2, { dir: `row`, align: `center`, shrink: 0 })), g2 = h2.add(new P(a2, { minW: m2, h: m2, pad: [0, Math.round(m2 * 0.16)], shrink: 0, dir: `row`, align: `center`, justify: `center` }, `tn-coin`, { r: I.pill, fill: [[0, M.gold200], [0.55, M.gold400], [1, M.gold500]], border: [2, M.gold700], inset: [[2, `rgba(255,255,255,0.65)`]], drop: [[1.5, 3, st(0.2)]] })), _2 = g2.add(new F(a2, {}, { px: u2 ? f2(u2.coinN) : c2 ? Math.round(m2 * 0.42) : a2.fs(`lg`), weight: 900, color: N.title }, `0`)), v2 = h2.add(new P(a2, { dir: `row`, align: `center`, pad: [3, 12, 3, Math.round(m2 * 0.3)], dx: -Math.round(m2 * 0.22) }, `tn-band`, { r: I.pill, fill: [[0, `#fff8e2`], [1, `#fde9b6`]], drop: [[1, 2, st(0.08)]] })), y2 = v2.add(new L(a2, { dir: `col`, align: `start` }));
  y2.add(new F(a2, {}, { px: u2 ? f2(u2.band) : a2.fs(`md`), weight: 800, color: M.gold900 }, E(`ui.char.freePoints`).replace(/[:：]\s*$/u, ``)));
  let b2 = u2?.dLeft ? y2.add(new F(a2, {}, { px: f2(u2.dLeft), weight: 600, color: M.gold900 }, ``)) : null, x2 = u2 ? h2.add(new P(a2, { minW: m2, h: m2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `tn-coin0`, { r: I.pill, fill: `#d3d6de`, inset: [[1.5, `rgba(255,255,255,0.7)`]] })) : null;
  x2?.add(new F(a2, {}, { px: f2(u2.coinN), weight: 900, color: N.title }, `0`));
  let S2 = u2 ? h2.add(new P(a2, { dir: `row`, align: `center`, pad: [3, 12, 3, Math.round(m2 * 0.3)], dx: -Math.round(m2 * 0.22) }, `tn-band0`, { r: I.pill, fill: `#eff1f5` })) : null;
  if (S2?.add(new F(a2, {}, { px: f2(u2.band), weight: 800, color: `#5e667d` }, E(`ui.char.freePoints`).replace(/[:：]\s*$/u, ``))), h2.c.bringToTop(g2.c), x2 && h2.c.bringToTop(x2.c), p2.add(new Tt(a2, u2 ? { w: d2(u2.help), h: d2(u2.help) } : c2 ? { w: l2(26), h: l2(26) } : s2 ? { w: 26, h: 26 } : { w: 28, h: 28 }, E(`ui.char.attrs`), () => [E(`ui.char.helpPoints`, { a: 4, b: 8 }), ...r.map((e3) => [Qt[e3], `${j.attr(e3)}${ge()}${j.attrDesc(e3)}`]), ...O.touch ? [] : [E(`ui.char.addFive`)], E(`ui.char.helpWash`)])), H(_2, () => {
    let e3 = k.attrFree ?? 0, t2 = i2.drafted, n3 = t2 ? `${D(e3 - t2)} / ${D(e3)}` : D(e3);
    if (_2.text = n3, b2 && (b2.shown = t2 > 0, b2.text = E(`ui.char.draftLeft`, { n: D(e3 - t2), m: D(t2) })), x2 && S2) {
      let e4 = !(k.attrFree ?? 0);
      x2.shown = S2.shown = e4, g2.shown = v2.shown = !e4;
    }
    let r2 = D(e3).length > 3;
    _2.style({ px: u2 ? f2(u2.coinN * (r2 ? 0.76 : 1)) : c2 ? Math.round(m2 * (r2 ? 0.34 : 0.42)) : a2.fs(r2 ? `md` : `lg`) });
  }, o2), ai(e2, n2, i2), u2) {
    si(e2, n2, u2, i2);
    return;
  }
  let C2 = n2.add(new B(a2, {}, { bare: true })), ee2 = r.map((e3, t2) => {
    t2 && C2.rows.add(new wt(a2));
    let n3 = C2.rows.add(new L(a2, { dir: `row`, align: `center`, gap: 10, pad: [6, 0] }));
    n3.add(new R(a2, c2 ? l2(40) : s2 ? 36 : 44, Qt[e3]));
    let r2 = n3.add(new L(a2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }));
    r2.add(new F(a2, {}, { px: a2.fs(c2 ? `x2` : `md`), weight: 900, color: N.title }, j.attr(e3)));
    let o3 = r2.add(new W(a2, {}, { px: a2.fs(c2 ? `lg` : `xs`), weight: 600, color: N.sub }, ``, 1.25));
    n3.onTap(() => gt(n3.scene, z(n3), j.attr(e3), mn(e3)));
    let u3 = s2 ? 92 : 104, d3 = n3.add(new L(a2, { dir: `col`, align: `center`, gap: 0, shrink: 0, w: u3 })), f3 = d3.add(new F(a2, {}, { px: a2.fs(c2 ? `x3` : `lg`), weight: 900, color: N.title }, `0`)), p3 = d3.add(new W(a2, { w: u3 }, { px: a2.fs(c2 ? `md` : `xs`), weight: 600, color: N.sub, align: `center` }, ``, 1.2)), m3 = n3.add(new V(a2, { shrink: 0 }, { size: c2 ? `lg` : O.ctl, round: true, variant: `line`, text: `−`, allowRapidTaps: true, ...c2 && { dims: { w: l2(36), h: l2(36) } } }, () => i2.sub(e3, ii(m3))));
    m3.label.style({ weight: 900, ...c2 && { px: a2.fs(`x3`) } });
    let h3 = n3.add(new Ln(a2, { shrink: 0 }, new V(a2, {}, { size: c2 ? `lg` : O.ctl, round: true, variant: `gold`, text: `+`, allowRapidTaps: true, ...c2 && { dims: { w: l2(36), h: l2(36) } } }, () => i2.add(e3, ii(g3))), true)), g3 = h3.child, _3 = () => {
      g3.label.style({ weight: 900, ...c2 && { px: a2.fs(`x3`) } });
    };
    return In(g3, `attrAdd`, () => e3 === ln(k.sect) && !i2.drafted), _3(), { k: e3, value: f3, sub: p3, gain: o3, plus: g3, minus: m3, bk: h3, ink: _3 };
  });
  H(C2, () => {
    k.stats, k.attrs, k.sect, pe.locale;
    let e3 = t(gn);
    for (let { k: t2, gain: n3 } of ee2) {
      let r2 = e3.get(t2);
      n3.text = r2 ? `+1: ${r2.split(` · `).slice(0, 2).join(` · `)}` : j.attrDesc(t2);
    }
  }, o2);
  let w2 = -1;
  H(C2, () => {
    let e3 = k.attrFree ?? 0, t2 = k.stats, n3 = k.sect && k.origin && k.attrs ? re(k) : null, r2 = i2.shown, a3 = e3 - i2.drafted, o3 = i2.saveP.on, s3 = new Set(un(a3, k.sect).map(([e4]) => e4)), c3 = e3 > w2;
    w2 = e3;
    for (let { k: l3, value: u3, sub: d3, plus: f3, minus: p3, bk: m3, ink: h3 } of ee2) {
      let g3 = Math.round((t2?.attrs[l3] ?? 0) - (n3?.[l3] ?? 0)), _3 = k.attrs?.[l3] ?? 0, v3 = Math.round(t2?.attrs[l3] ?? 0), y3 = r2[l3] ?? 0;
      u3.text = y3 ? `${D(v3)} → ${D(v3 + y3)}` : D(v3), u3.style({ color: y3 ? N.up : N.title }), p3.shown = e3 > 0, p3.set({ disabled: !i2.draft[l3] || o3 }), d3.text = [_3 ? E(`ui.char.attrSpent`, { n: D(_3) }) : ``, g3 > 0 ? E(`ui.char.attrGear`, { n: D(g3) }) : ``].filter(Boolean).join(`
`), d3.shown = !!d3.text, m3.shown = e3 > 0, e3 > 0 && f3.set({ reason: () => dn(l3), disabled: a3 <= 0 || o3 });
      let b3 = a3 > 0 && s3.has(l3);
      f3.variant !== (b3 ? `gold` : `line`) && (f3.set({ variant: b3 ? `gold` : `line` }), h3()), m3.set(b3 && !i2.drafted), b3 && c3 && m3.pulse();
    }
  }, o2);
}
var ii = (e2) => !!e2.scene.input.activePointer.event?.shiftKey;
function ai(e2, t2, n2) {
  let r2 = t2.root, i2 = Q(), a2 = (e3) => X(r2, e3), o2 = t2.add(new L(r2, { dir: `row`, align: `stretch`, gap: i2 ? a2(i2.cardGap[0]) : 8, pad: i2 ? [a2(i2.hGap * 0.6), 0, 0, 0] : [6, 0, 0, 0] })), s2 = i2 ? a2(i2.pick[0]) : O.touch ? 40 : 34, c2 = i2 ? J(r2, i2.pick[1]) : r2.fs(`md`), l2 = (t3, l3, u2, d2) => {
    let f2 = o2.add(new P(r2, { grow: 1, w: 0, h: s2, dir: `row`, align: `center`, justify: `center`, gap: a2(6), pad: [0, a2(6)] }, ...kn(false)));
    f2.add(new R(r2, i2 ? a2(i2.pick[1] * 1.35) : 22, l3));
    let p2 = f2.add(new F(r2, { shrink: 1 }, { px: c2, weight: 800, color: N.title, ls: Y(r2, c2) }));
    f2.onTap(d2), H(f2, () => {
      f2.setSkin(...kn(n2.pick === t3)), p2.text = E(u2);
    }, (t4) => e2.crash(t4));
  };
  l2(`manual`, `tap-hand`, `ui.char.manual`, () => n2.manual()), l2(`recommend`, `sparkles`, `ui.char.auto`, () => n2.recommend()), H(o2, () => {
    o2.shown = (k.attrFree ?? 0) > 0;
  }, (t3) => e2.crash(t3));
}
var oi = (e2) => ({ ...Ye.white, r: e2 });
function si(e2, n2, i2, a2) {
  let o2 = n2.root, s2 = (t2) => e2.crash(t2), c2 = (e3) => X(o2, e3), l2 = (e3) => J(o2, e3), u2 = O.dev === `phone`, d2 = u2, f2 = n2.add(new G(o2, { pad: [c2(i2.hGap), 0, 0, 0] }, { cols: 2, gap: c2(i2.cardGap[0]), rowGap: c2(i2.cardGap[1]), width: () => n2.w || e2.inner() })), p2 = oi(c2(i2.cardR)), m2 = r.map((e3) => {
    let t2 = f2.add(new P(o2, { dir: `row`, align: `center`, gap: c2(i2.cGap), h: c2(i2.cardH), pad: [0, c2(i2.plusR), 0, c2(i2.cPad)] }, `attr-card-${c2(i2.cardR)}`, p2)), n3 = new R(o2, c2(i2.icon), Qt[e3]);
    d2 || t2.add(n3);
    let r2 = t2.add(new L(o2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1, w: 0 })), s3 = r2.add(new L(o2, { dir: `col`, align: `stretch` })), u3 = d2 ? s3.add(new L(o2, { dir: `row`, align: `center`, gap: c2(i2.cGap) })) : s3;
    d2 && u3.add(n3), u3.add(new Xr(o2, {}, { px: l2(i2.name), weight: 800, color: N.title, ls: Y(o2, l2(i2.name)) }, j.attr(e3)));
    let m3 = s3.add(new L(o2, { dir: `row`, align: `center`, gap: c2(4) })), h3 = m3.add(new F(o2, { shrink: 0 }, { px: l2(i2.val), weight: 900, color: N.title, ls: Y(o2, l2(i2.val)) }, `0`)), g3 = m3.add(new Xr(o2, { grow: 1, w: 0 }, { px: l2(i2.val), weight: 900, color: N.up, ls: Y(o2, l2(i2.val)) }, ``)), _2 = r2.add(new Xr(o2, {}, { px: l2(i2.gain), weight: 500, color: N.body, ls: Y(o2, l2(i2.gain)) }, ``));
    t2.onTap(() => ui(t2, e3, a2));
    let v2 = t2.add(new V(o2, { abs: { r: 0, y: 0 } }, { size: O.ctl, round: true, variant: `line`, text: `−`, allowRapidTaps: true }, () => a2.sub(e3, ii(v2)))), y2 = t2.add(new Ln(o2, { abs: { r: 0, y: 0 } }, new V(o2, {}, { size: O.ctl, round: true, variant: `line`, text: `+`, allowRapidTaps: true }, () => a2.add(e3, ii(b2))), true)), b2 = y2.child;
    In(b2, `attrAdd`, () => e3 === ln(k.sect) && !a2.drafted);
    let x2 = (e4, t3) => {
      $(e4, { w: c2(i2.plus), h: c2(i2.plus), px: l2(i2.val) }), e4.lay.w = c2(i2.plus), e4.label.style({ weight: 900, color: t3 ? `#ffffff` : M.navy900 });
    };
    return x2(b2, false), x2(v2, false), { k: e3, value: h3, after: g3, gain: _2, plus: b2, minus: v2, bk: y2, ink: x2, card: t2, mid: r2, top: s3, name: u3, vr: m3 };
  });
  let layoutCards = () => {
    for (let e3 of m2) {
      e3.bk.measure(), e3.minus.measure();
      let t2 = d2 ? e3.vr : e3.top, n3 = !u2 || e3.bk.shown || e3.minus.shown;
      // Portrait names use the whole title row; hidden controls reserve no space.
      t2.lay.pad = [0, n3 ? e3.bk.mw + c2(i2.mGap) + e3.minus.mw : 0, 0, 0], d2 && (t2.lay.minH = n3 ? Math.max(e3.bk.mh, e3.minus.mh) : 0);
    }
    let h2 = Math.max(c2(i2.cardH), ...m2.map((e3) => (e3.mid.measure(), e3.mid.mh + c2(8))));
    for (let e3 of m2) {
      e3.card.lay.h = h2;
      let t2 = d2 ? (h2 - e3.mid.mh) / 2 + e3.name.mh + (e3.vr.mh - e3.bk.mh) / 2 : (h2 - c2(i2.plus)) / 2 - h2 * 0.08, n3 = e3.bk.mw, r2 = c2(i2.mGap);
      e3.bk.lay.abs = { r: c2(i2.plusR), y: t2 }, e3.minus.lay.abs = { r: c2(i2.plusR) + n3 + r2, y: t2 };
    }
  };
  layoutCards();
  H(f2, () => {
    k.stats, k.attrs, k.sect, pe.locale;
    let e3 = t(gn);
    for (let { k: t2, gain: n3 } of m2) {
      let r2 = e3.get(t2)?.split(` · `)[0] ?? ``;
      n3.text = r2 ? `+1: ${r2}` : `${E(`ui.pmenu.view`)} ›`, n3.short = r2;
    }
  }, s2);
  let g2 = -1;
  H(f2, () => {
    let e3 = k.attrFree ?? 0, t2 = k.stats, n3 = a2.shown, r2 = e3 - a2.drafted, o3 = a2.saveP.on, s3 = e3 > g2;
    g2 = e3, f2.lay.pad = [c2(e3 > 0 ? i2.cardGap[1] : i2.hGap), 0, 0, 0];
    let l3 = new Set(un(r2, k.sect).map(([e4]) => e4)), d3 = ln(k.sect);
    for (let { k: i3, value: c3, after: f3, plus: p3, minus: h3, bk: g3, ink: _2 } of m2) {
      let m3 = Math.round(t2?.attrs[i3] ?? 0), v2 = n3[i3] ?? 0;
      c3.text = D(m3), f3.text = v2 ? u2 ? `→ ${D(m3 + v2)}` : `→ ${D(m3 + v2)} (+${D(v2)})` : ``, f3.shown = v2 > 0, g3.shown = h3.shown = e3 > 0, e3 > 0 && p3.set({ reason: () => dn(i3), disabled: r2 <= 0 || o3 }), h3.set({ disabled: !a2.draft[i3] || o3 });
      let y2 = r2 > 0 && l3.has(i3);
      p3.variant !== (y2 ? `green` : `line`) && (p3.set({ variant: y2 ? `green` : `line` }), _2(p3, y2)), g3.set(r2 > 0 && !a2.drafted && i3 === d3), g3.on && s3 && g3.pulse();
    }
    u2 && layoutCards();
  }, s2);
}
var ci = { w: 340, val: 27, gain: 16, icon: 21, lbl: 16.5, row: 27, indent: 0, right: 0, desc: 13.5, btn: [268, 39, 22.5], pad: [9, 15, 14, 21] }, li = { w: 343, val: 20, gain: 13, icon: 14.5, lbl: 12, row: 16.6, indent: 10, right: 20, desc: 10, btn: [195, 30, 15], pad: [8, 15, 6, 15.5] };
function ui(e2, n2, r2) {
  let i2 = e2.root, a2 = O.dev === `phone` ? li : ci, o2 = a2 === li, s2 = (e3) => X(i2, e3) * xe();
  xt(e2.scene, z(e2), { width: s2(a2.w), title: j.attr(n2), icon: Qt[n2], tail: o2, place: `down`, cloud: false, pad: [s2(a2.pad[0]), s2(a2.pad[1]), s2(a2.pad[2]), s2(a2.pad[3])] }, (e3, i3, s3) => {
    let c2 = (e4) => X(s3, e4), l2 = (e4) => Xn(s3, e4);
    e3.lay.gap = 0;
    let u2 = e3.add(new F(s3, {}, { px: l2(a2.val), weight: 900, color: N.title }, ``));
    e3.add(new F(s3, { pad: [c2(2), 0, c2(4), 0] }, { px: l2(a2.gain), weight: 900, color: N.up, ls: Y(s3, l2(a2.gain)) }, `+1 ${j.attr(n2)}`));
    let d2 = e3.add(new L(s3, { dir: `col`, align: `stretch`, pad: [0, c2(a2.right), 0, c2(a2.indent)] })), f2 = e3.add(new W(s3, { pad: [c2(o2 ? 2 : 4), 0, 0, c2(a2.indent)] }, { px: l2(a2.desc), weight: 500, color: N.body }, ``, 1.25)), p2 = i3.add(new V(s3, {}, { size: O.ctl, variant: `green`, text: E(`ui.char.addAttr`, { name: j.attr(n2) }) }, () => r2.add(n2, ii(p2))));
    $(p2, { w: c2(a2.btn[0]), h: c2(a2.btn[1]), px: l2(a2.btn[2]) }), i3.lay.justify = `center`, H(e3, () => {
      u2.text = D(Math.round(k.stats?.attrs[n2] ?? 0)), p2.shown = (k.attrFree ?? 0) - r2.drafted > 0, f2.text = j.attrDesc(n2), d2.clear();
      let e4 = t(() => bn(n2)), i4 = [], m2 = (e5, t2, n3, r3) => {
        let u3 = d2.add(new L(s3, { dir: `row`, align: `center`, gap: c2(o2 ? 9 : 10), h: c2(a2.row) }));
        u3.add(e5), u3.add(new F(s3, { grow: 1, shrink: 1, w: 0 }, { px: l2(a2.lbl), weight: 600, color: N.sub, ls: Y(s3, l2(a2.lbl)) }, t2)), n3 && u3.add(new F(s3, { shrink: 0 }, { px: l2(a2.lbl), weight: 500, color: N.sub }, `${n3} → `)), i4.push(u3.add(new F(s3, { shrink: 0 }, { px: l2(a2.lbl * 1.08), weight: 900, color: N.up }, r3)));
      };
      for (let t2 of e4?.rows ?? []) m2(new R(s3, c2(a2.icon), en[t2.key] ?? Qt[n2]), t2.label, typeof t2.o == `number` ? D(t2.o) : t2.o, typeof t2.v == `number` ? D(t2.v) : t2.v);
      e4 && e4.dp > 0 && m2(new Lt(s3, `crossed-swords`, c2(a2.icon)), E(`ui.power.title`), ``, `+${D(e4.dp)}`);
      let h2 = Math.max(0, ...i4.map((e5) => (e5.measure(), e5.mw)));
      for (let e5 of i4) e5.lay.w = h2;
    }, () => {
    });
  });
}
function di(e2, t2, n2) {
  let r2 = Q(), i2 = (t3) => X(e2, t3), a2 = O.touch && !!n2.title, o2 = a2 ? 28 * Ze() / e2.k : 0, s2 = r2 ? Math.min(6, r2.sGap / 2) : 6, c2 = t2.add(new L(e2, { dir: `row`, align: `center`, gap: r2 ? i2(s2) : 6, minH: o2, ...r2 && { h: a2 ? void 0 : i2(r2.sRow), pad: [0, i2(r2.sCol[1]), 0, i2(r2.sCol[0])] } }));
  c2.add(new R(e2, r2 ? i2(r2.sIcon) : 22, en[n2.key] ?? `sparkles`)), r2 && r2.sGap > 2 * s2 && c2.add(new L(e2, { w: i2(r2.sGap - 2 * s2), shrink: 0 }));
  let l2 = r2 ? J(e2, r2.sLbl) : e2.fs(`sm`), u2 = { px: l2, weight: 500, color: a2 ? N.link : N.sub };
  a2 ? c2.add(new W(e2, { grow: 1, w: 0 }, u2, n2.label, 1.1)) : c2.add(r2 ? new Xr(e2, { grow: 1, w: 0 }, { ...u2, ls: Y(e2, l2) }, n2.label) : new F(e2, { grow: 1, shrink: 1 }, u2, n2.label));
  let d2 = (e3) => typeof e3 == `number` ? D(e3) : e3, f2 = { px: r2 ? J(e2, r2.sVal) : e2.fs(`md`), weight: 800, ...r2 && { ls: Y(e2, J(e2, r2.sVal)) } }, p2 = c2.add(new F(e2, { shrink: 0 }, { ...f2, color: n2.tone === `warn` ? N.warn : N.title })), m2 = c2.add(new F(e2, { shrink: 0, pad: [0, 0, 0, r2 ? X(e2, 4) : 4] }, { ...f2, color: N.up }));
  return m2.shown = false, n2.title && (Wn(c2, n2.label, n2.title), c2.tapFloor = !(a2 || r2)), (e3, t3) => {
    p2.text = d2(t3 ? t3.o : e3.value), m2.text = t3 ? `→ ${d2(t3.v)}` : ``, m2.shown = !!t3;
  };
}
function fi(e2, n2, r2) {
  let soulUpdate = () => {
  };
  const soulChanged = () => soulUpdate();
  window.addEventListener(`tkl-soul-status`, soulChanged);
  e2.onDispose(() => window.removeEventListener(`tkl-soul-status`, soulChanged));
  let i2 = e2.root, a2 = (t2) => e2.crash(t2), o2 = Q(), s2 = O.dev === `phone` || !!o2;
  o2 && (n2.lay.gap = 0), ri(e2, n2, r2);
  let l2 = n2.add(new L(i2, { dir: `col`, align: `stretch`, gap: s2 ? 0 : 12, pad: o2 ? [X(i2, o2.sTop), 0, 0, 0] : s2 ? [4, 0, 4, 0] : [6, 0, 10, 0] })), u2 = () => hn(k.stats, k.sect);
  U(l2, () => {
    let e3 = u2();
    return JSON.stringify(s2 ? e3.map(({ key: e4, label: t2, title: n3, tone: r3 }) => [e4, t2, n3, r3]) : e3);
  }, () => {
    let d2 = u2();
    l2.shown = d2.length > 0;
    let f2 = [`maxHp`, c[k.sect]?.dmgType === `phys` ? `patk` : `matk`, `def`, `crit`], p2 = f2.flatMap((e3) => d2.filter((t2) => t2.key === e3)), m2 = d2.filter((e3) => !f2.includes(e3.key));
    for (let c2 of s2 ? [true] : [true, false]) {
      let h2 = l2.add(new G(i2, {}, { ...s2 ? { cols: 2 } : { min: 100, fit: true, even: true }, gap: o2 ? X(i2, o2.cardGap[0]) : s2 ? 16 : 12, rowGap: o2 ? 0 : s2 ? 6 : c2 ? 12 : 8, width: () => l2.w || n2.w || e2.inner(), stretch: s2 })), g2 = [`maxHp`, `def`, `maxMp`, `crit`, `res`, `critDmg`, f2[1], `dodge`, `soulNghiep`], _2 = (e3) => {
        let t2 = g2.indexOf(e3 ?? ``);
        return t2 < 0 ? 99 : t2;
      }, v2 = s2 ? o2 && O.dev !== `phone` ? [...d2].sort((e3, t2) => _2(e3.key) - _2(t2.key)) : [...p2, ...m2] : c2 ? p2 : m2;
      if (s2) {
        let e3 = new Map(v2.map((e4) => [e4.key, di(i2, h2, e4)]));
        soulUpdate = () => {
          const row = u2().find((x2) => x2.key === `soulNghiep`);
          e3.get(`soulNghiep`)?.(row);
        };
        soulUpdate();
        H(h2, () => {
          let n3 = u2(), i3 = r2.shown, a3 = new Map(Object.keys(i3).length ? (t(() => an(i3))?.rows ?? []).map((e4) => [e4.key, e4]) : []);
          for (let t2 of n3) e3.get(t2.key)?.(t2, a3.get(t2.key));
        }, a2);
        continue;
      }
      let y2 = 100;
      for (let e3 of v2) {
        let t2 = h2.add(new L(i2, { dir: `row`, align: `center`, gap: 6 })), n3 = c2 ? 32 : 24;
        t2.add(new R(i2, n3, en[e3.key]));
        let r3 = t2.add(new L(i2, { dir: `col`, shrink: 1, gap: 1, align: `stretch` })), a3 = r3.add(new F(i2, {}, { px: i2.fs(c2 ? `xl` : `md`), weight: c2 ? 800 : 700, color: e3.tone === `warn` ? N.warn : N.title }, typeof e3.value == `number` ? D(e3.value) : e3.value));
        a3.measure(), y2 = Math.max(y2, n3 + 6 + Math.ceil(a3.mw) + 2);
        let o3 = r3.add(new W(i2, {}, { px: i2.fs(`xs`), weight: 500, color: N.sub }, e3.label));
        if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(e3.label)) {
          let t3 = o3.fontCtx(), r4 = Math.max(...e3.label.split(/\s+/u).map((e4) => t3.measureText(e4).width));
          y2 = Math.max(y2, n3 + 6 + Math.ceil(r4 / i2.k) + 2);
        }
        e3.title && Wn(t2, e3.label, e3.title);
      }
      s2 || (h2.opts = { min: y2 }), c2 && !s2 && l2.add(new P(i2, { h: 1 }, `attr-summary-line`, { r: 0, fill: M.sky200 }));
    }
  }, a2), O.dev === `phone` && o2 && ti(e2, n2.add(new L(i2, { dir: `row`, align: `center`, justify: `end`, pad: [X(i2, 3), X(i2, o2.sCol[1]), 0, 0] })), r2), Zr(e2, n2);
}
function pi(e2, t2, n2) {
  let r2 = t2.add(new V(t2.root, {}, { size: O.ctl, variant: `line`, icon: `cycle`, text: E(`ui.gearSet.title`) }, () => xt(e2.scene, z(r2), { width: O.narrow ? 440 : 540, title: E(`ui.gearSet.title`), icon: `cycle` }, (t3, r3) => {
    _i(e2, t3, r3, n2);
  }))), i2 = Q();
  return i2 && $(r2, { w: X(r2.root, i2.fBtn[0]), h: X(r2.root, i2.fBtn[1]), px: J(r2.root, i2.fBtn[2]) }), H(r2, () => r2.set({ text: E(`ui.gearSet.title`) }), (t3) => e2.crash(t3)), r2;
}
var mi = { cardH: 50, cardGap: 11, cardIcon: 25, name: 18, sub: 13.5, cell: 64, cellGap: 19, btn: [131, 35, 19], btnGap: 22 }, hi = { cardH: 34, cardGap: 6, cardIcon: 16, name: 12, sub: 11, cell: 47, cellGap: 8, btn: [119, 30, 16], btnGap: 23 }, gi = () => Z() ? O.dev === `phone` ? hi : mi : null;
function _i(e2, t2, n2, r2) {
  let i2 = t2.root, a2 = (t3) => e2.crash(t3), o2 = gi(), s2 = (e3) => X(i2, e3), c2 = (e3) => Xn(i2, e3), l2 = (e3) => {
    let t3 = k.gearSets?.[e3];
    return Object.fromEntries(Bn.flatMap((e4) => t3?.[e4] ? [[e4, t3[e4]]] : []));
  }, d2 = (e3) => Object.keys(e3).length > 0 && Bn.every((t3) => !e3[t3] || k.equipment?.[t3]?.uid === e3[t3]), f2 = Math.max(0, (k.gearSets ?? []).findIndex((e3, t3) => d2(l2(t3)))), m2 = t2.add(new L(i2, { dir: `col`, align: `stretch` })), h2 = m2.add(new G(i2, o2 ? { pad: [s2(6), 0, 0, 0] } : {}, { cols: 3, gap: o2 ? s2(o2.cardGap) : O.narrow ? 6 : 10, width: () => m2.w || 412 })), g2 = () => {
    h2.clear();
    for (let e3 = 0; e3 < 3; e3++) {
      let t3 = l2(e3), n3 = Object.keys(t3).length, r3 = d2(t3), [a3, u2] = kn(e3 === f2), p2 = o2 ? s2(o2.cardIcon) : 24, m3 = h2.add(new P(i2, { dir: `row`, align: `center`, gap: o2 ? s2(o2.cardIcon * 0.45) : 8, pad: o2 ? [0, s2(8), 0, s2(o2.cardIcon * 0.5)] : O.narrow ? [6, 6] : [8, 10], minH: o2 ? s2(o2.cardH) : O.touch ? 44 : 50 }, a3, u2));
      r3 ? m3.add(new P(i2, { w: p2, h: p2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `gs-on`, { r: I.pill, fill: M.jade500, drop: [[1, 0, st(0.2)]] })).add(new R(i2, Math.round(p2 * 0.58), `check-mark`, `#ffffff`)) : n3 ? m3.add(new R(i2, p2, `cycle`)) : m3.add(new P(i2, { w: p2 * 0.92, h: p2 * 0.92, shrink: 0 }, `gs-empty`, { r: I.pill, fill: [[0, `#ffffff`], [1, M.sky200]], border: [1.5, `#b4bccd`] }));
      let g3 = m3.add(new L(i2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
      g3.add(new F(i2, {}, { px: o2 ? c2(o2.name) : i2.fs(`sm`), weight: 800, color: N.title }, E(`ui.gearSet.name`, { n: e3 + 1 }))), g3.add(new W(i2, {}, { px: o2 ? c2(o2.sub) : i2.fs(`xs`), weight: 500, color: N.body }, r3 ? E(`ui.gearSet.wearing`) : n3 ? E(`ui.gearSet.count`, { n: n3 }) : E(`ui.gearSet.empty`), 1.2)), m3.onTap(() => {
        f2 !== e3 && (f2 = e3, C2());
      });
    }
  }, v2 = m2.add(new L(i2, { dir: `col`, align: `stretch`, gap: 8, pad: o2 ? [s2(o2.cellGap), 0, s2(4), 0] : [8, 0, 0, 0] })), b2 = n2.add(new L(i2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1, w: 0 })), x2 = b2.add(new W(i2, {}, { px: i2.fs(`sm`), weight: 800, color: N.down, align: `center` }, ``));
  x2.shown = false;
  let S2 = b2.add(new L(i2, { dir: `row`, align: `center`, justify: o2 ? `center` : `end`, gap: o2 ? s2(o2.btnGap) : 8 })), C2 = () => {
    v2.clear(), S2.clear(), g2(), x2.shown = false;
    let e3 = f2, t3 = l2(e3), n3 = Object.keys(t3).length, h3 = d2(t3), b3 = h3 ? E(`ui.gearSet.wearing`) : n3 ? E(`ui.gearSet.count`, { n: n3 }) : `${E(`ui.gearSet.empty`)} · ${E(`ui.gearSet.emptySub`)}`;
    o2 ? n3 || v2.add(new W(i2, {}, { px: c2(o2.sub), weight: 500, color: N.body, align: `center` }, E(`ui.gearSet.emptySub`))) : v2.add(new W(i2, {}, { px: i2.fs(`sm`), weight: n3 ? 700 : 500, color: h3 ? M.jade700 : M.ink700 }, b3));
    let C3 = o2 ? s2(o2.cell) : O.touch ? 44 : 56, ee2 = o2 ? s2(Math.min(10, o2.cellGap)) : 8, w2 = v2.add(new G(i2, {}, { cols: Bn.length / 2, gap: ee2, rowGap: ee2, width: () => m2.w || 412, stretch: false })), te2 = y(k), ne2 = [...Object.values(k.equipment ?? {}), ...k.inventory ?? []];
    for (let e4 of Bn) {
      let n4 = t3[e4], r3 = n4 ? ne2.find((e5) => e5?.uid === n4) ?? null : null, a3 = w2.add(new L(i2, { dir: `row`, align: `center`, justify: `center` })), s3 = !n4 && !p(e4, te2, k.legacyGearSlots) ? j.slotLock(e4) : void 0, c3 = a3.add(new vn(i2, {}, { size: C3, ...o2 ? { k: 1 } : {}, compare: false, still: !r3 && !s3, emptyLock: s3, placeholder: j.slot(e4), ghost: e4 === `weapon` ? u[k.sect]?.icon : _[e4].icon }));
      c3.item = r3, n4 && !r3 && Wn(c3, j.slot(e4), E(`ui.gearSet.missingItem`));
    }
    let re2 = E(`ui.gearSet.overwrite`, { name: E(`ui.gearSet.name`, { n: e3 + 1 }) }), ie2 = S2.add(n3 ? new Et(i2, {}, { size: O.ctl, variant: `line`, text: E(`ui.gearSet.save`), confirm: re2, armHint: (e4) => {
      ie2.set({ variant: e4 ? `danger` : `line` }), x2.text = re2, x2.shown = e4;
    } }, () => r2.gearSave(e3)) : new V(i2, {}, { size: O.ctl, variant: `gold`, skin: An, ink: M.ink900, text: E(`ui.gearSet.save`) }, () => r2.gearSave(e3)));
    if (o2 && $(ie2, { w: s2(o2.btn[0]), h: s2(o2.btn[1]), px: c2(o2.btn[2]) }), H(ie2, () => ie2.set({ busy: r2.gearP.at(`save:${e3}`), disabled: r2.gearP.on && !r2.gearP.at(`save:${e3}`) }), a2), n3 && !h3) {
      let t4 = S2.add(new V(i2, {}, { size: O.ctl, variant: `gold`, skin: An, ink: M.ink900, dims: O.narrow ? void 0 : { minW: 120 }, text: E(`ui.gearSet.use`) }, () => r2.gearUse(e3)));
      o2 && $(t4, { w: s2(o2.btn[0]), h: s2(o2.btn[1]), px: c2(o2.btn[2]) }), H(t4, () => t4.set({ busy: r2.gearP.at(`use:${e3}`), disabled: r2.gearP.on && !r2.gearP.at(`use:${e3}`) }), a2);
    }
  };
  U(v2, () => JSON.stringify([k.gearSets, k.equipment, k.inventory, k.realm, k.layer, k.legacyGearSlots]), C2, a2);
}
function vi(e2, t2, n2) {
  let r2 = t2.root, i2 = (t3) => e2.crash(t3), a2 = Q(), o2 = (e3) => a2 ? $(e3, { w: X(r2, a2.fGold[0]), h: X(r2, a2.fGold[1]), px: J(r2, a2.fGold[2]), icon: X(r2, a2.fGold[3]) }) : e3, s2 = (e3) => a2 ? $(e3, { w: X(r2, a2.fSave[0]), h: X(r2, a2.fSave[1]), px: J(r2, a2.fSave[2]) }) : e3;
  U(t2, () => JSON.stringify([n2.drafted > 0, (k.attrFree ?? 0) > 0, k.sect, Le(k).ready]), () => {
    let e3 = k.attrFree ?? 0, c2 = !!a2 && O.dev === `phone` && e3 === 0;
    if (n2.drafted > 0) {
      let e4 = s2(t2.add(new V(r2, {}, { size: O.ctl, variant: `line`, text: E(`ui.char.discard`) }, () => n2.discard()))), a3 = t2.add(new Ln(r2, {}, new V(r2, {}, { size: O.ctl, variant: `gold`, skin: An, ink: M.ink900, text: E(`ui.gearSet.save`) }, () => n2.save()))), o3 = In(s2(a3.child), `attrSave`, () => !n2.saveP.on);
      a3.set(true), a3.pulse(), H(o3, () => {
        let t3 = n2.saveP.on;
        o3.set({ busy: t3 }), e4.set({ disabled: t3 });
      }, i2);
    } else if (e3 === 0 && Le(k).ready) {
      let e4 = t2.add(new Ln(r2, { shrink: 0 }, new V(r2, {}, { size: O.ctl, variant: `gold`, skin: An, ink: M.ink900, icon: `lotus`, text: E(`ui.bt.go`) }, () => A(`canhGioi`))));
      o2(e4.child), c2 && $(e4.child, { w: X(r2, 131), h: X(r2, a2.fGold[1]), px: J(r2, 11), icon: X(r2, 16) }), e4.set(true), e4.pulse();
    } else e3 === 0 && !O.narrow && O.dev !== `tablet` && t2.add(new kt(r2, {}, { text: E(`ui.char.noPoints`), ready: () => false }, () => {
    }));
  }, i2);
}
function yi(e2, t2, n2) {
  xt(e2.scene, z(e2.foot), { width: 340, title: E(`ui.char.attrs`), icon: `sparkles` }, (e3, r2, i2) => {
    e3.add(new W(i2, {}, { px: i2.fs(`md`), weight: 700, color: N.body }, E(`ui.char.draftAsk`, { n: D(t2.drafted) })));
    let { acts: a2 } = Vt(r2, i2, void 0, null);
    a2.add(new V(i2, {}, { size: O.ctl, variant: `line`, text: E(`ui.char.discard`) }, () => {
      _t(), t2.discard(), n2();
    })), a2.add(new V(i2, {}, { size: O.ctl, variant: `gold`, text: E(`ui.gearSet.save`) }, () => {
      _t(), t2.save(), n2();
    }));
  });
}
var bi = { r: I.md, fill: M.gold100 }, xi = { ...Ye.white, r: I.lg }, Si = 505, Ci = (e2) => `kn${e2.slice(2).replace(/[A-Z]/g, (e3) => `-${e3.toLowerCase()}`)}`;
function wi(e2, t2) {
  let n2 = e2.root;
  U(t2, () => JSON.stringify([k.kyNgo, Ae.wallet.topupVnd]), () => {
    let r2 = je(), i2 = cr(), a2 = lr(), o2 = ur(), s2 = !O.short && de(Ti), c2 = E(`ui.kyNgo.count`, { n: dr(), max: te.length });
    s2 && (t2.lay.gap = X(n2, O.dev === `phone` ? 6 : 4));
    let l2 = O.dev === `phone`, u2 = O.short, d2 = t2.add(s2 ? new Ei(n2, X(n2, l2 ? 77 : 88), X(n2, l2 ? 10 : 18), X(n2, l2 ? 12 : 13)) : new on(n2, {}, { gap: 6, rowGap: 4, justify: `between`, endLast: true }));
    if (s2) {
      let e3 = J(n2, l2 ? 15 : 23);
      d2.count = [d2.add(new F(n2, { shrink: 1 }, { px: e3, weight: 900, color: `#ffffff`, halo: M.navy900, stroke: l2 ? 3.5 : 4.5, shadowY: 1 }, c2)), e3], d2.add(new L(n2, { grow: 1 }));
    } else d2.add(new W(n2, {}, { px: n2.fs(`lg`), weight: 700, color: N.title }, c2, 1.2));
    let f2 = d2.add(new L(n2, { dir: `row`, align: `center`, gap: 6, ...s2 ? { pad: [0, X(n2, l2 ? 8 : 12), 0, 0] } : {} }));
    if (r2 < w[4]) {
      let e3 = f2.add(new V(n2, {}, { size: O.row, variant: `line`, icon: `vip-crown`, text: E(`ui.kyNgo.goVip`, { n: fr(r2) }) }, pr));
      s2 && $(e3, { w: 0, h: X(n2, l2 ? 26 : 30), px: J(n2, l2 ? 11 : 16), icon: X(n2, l2 ? 15 : 20) });
    }
    f2.add(new Ft(n2, {}, E(`ui.kyNgo.tab.book`), [[`sparkles`, E(`ui.kyNgo.rule1`)], [`vip-crown`, E(`ui.kyNgo.ruleVip`, { a: w[2], b: w[3], c: w[4] })], [`scroll-unfurled`, E(`ui.kyNgo.rule2`)], [`envelope`, E(`ui.kyNgo.rule3`)]], s2 ? X(n2, l2 ? 22 : 30) : void 0));
    let p2 = O.dev === `phone`, m2 = (r3, i3, a3 = false) => {
      let o3 = r3.add(new G(n2, {}, { ...u2 || p2 && s2 ? { cols: 1 } : { min: a3 ? 300 : 260 }, gap: 16, rowGap: s2 ? X(n2, l2 ? 4 : 0) : 12, width: () => t2.w || e2.inner() }));
      return !p2 && !u2 && !a3 && i3 % 2 && (o3.opts = { span: (e3) => e3 === o3.kids[o3.kids.length - 1] ? 2 : 1 }), o3;
    }, h2 = (e3, t3) => {
      let r3 = e3.title?.parent;
      if (!r3) return;
      r3.lay.pad = [X(n2, l2 ? 4 : 3), 0, X(n2, 1), 0];
      let i3 = r3.add(Rt(n2, X(n2, l2 ? 9 : 10), t3));
      r3.kids.unshift(r3.kids.pop()), r3.c.moveTo(i3.c, 0);
    }, g2 = o2.filter((e3) => i2[e3.id] || a2.has(e3.id) || r2 >= e3.vip);
    for (let [e3, r3, a3] of [[E(`ui.kyNgo.metHead`), g2.filter((e4) => i2[e4.id]), M.jade500], [E(`ui.kyNgo.waitHead`), g2.filter((e4) => !i2[e4.id]), M.navy800]]) {
      if (!r3.length) continue;
      let o3 = t2.add(new B(n2, {}, { label: e3, bare: true }));
      if (s2) {
        Qr(o3, J(n2, l2 ? 14 : 18), void 0, false), o3.title?.style({ color: N.title });
        let e4 = o3.title?.parent;
        e4 && (e4.kids[0].shown = false), h2(o3, l2 ? void 0 : a3);
      }
      let c3 = m2(o3.rows, r3.length, r3.every((e4) => !i2[e4.id] && s2));
      for (let e4 of r3) _2(c3, e4.id);
    }
    for (let e3 of [...new Set(o2.filter((e4) => !g2.includes(e4)).map((e4) => e4.vip))].sort((e4, t3) => e4 - t3)) {
      let r3 = t2.add(new B(n2, {}, { label: E(`ui.kyNgo.needVip`, { n: e3 }), icon: `padlock`, tone: s2 ? `#dde2ea` : M.gold500, bare: true }));
      s2 && (Qr(r3, J(n2, l2 ? 14 : 17), X(n2, l2 ? 14 : 20)), r3.title?.style({ color: N.title }), h2(r3, l2 ? void 0 : M.navy800));
      let i3 = o2.filter((t3) => !g2.includes(t3) && t3.vip === e3), a3 = m2(r3.rows, i3.length, !!s2);
      for (let e4 of i3) _2(a3, e4.id);
    }
    function _2(o3, s3) {
      let c3 = te.find((e3) => e3.id === s3), l3 = !!i2[s3], u3 = !l3 && a2.has(s3), d3 = o3.add(new Di(n2));
      O.short || (d3.lay.pad = [0, 4], d3.body.lay.gap = p2 ? 0 : -X(n2, 3));
      let f3 = !O.short;
      if (!l3) {
        let e3 = !u3 && r2 < c3.vip, t3 = X(n2, p2 ? 46 : 52), i3 = d3.body.add(new L(n2, { dir: `row`, align: `center`, gap: X(n2, 12), minH: X(n2, p2 ? 50 : 58) }));
        i3.add(new Gt(n2, {}, { size: t3, ring: `silver`, face: `sky`, lock: e3, lockAlpha: 0.8, icon: Ci(s3) }));
        let a3 = i3.add(new L(n2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1, w: 0 }));
        a3.add(new W(n2, {}, { px: p2 ? J(n2, 18) : Xe(n2, 20), weight: 800, color: N.title }, j.title(s3), 1.15)).fit = 0.8, a3.add(new F(n2, { shrink: 1 }, { px: p2 ? J(n2, 14) : Xe(n2, 16), weight: 600, color: u3 ? M.blue500 : N.sub }, u3 ? E(`ui.kyNgo.ripe`, { n: c3.vip }) : e3 ? E(`ui.kyNgo.openAt`, { n: c3.vip }) : E(`ui.kyNgo.notYet`))), i3.add(new F(n2, {}, { px: p2 ? J(n2, 20) : Xe(n2, 22), weight: 800, color: N.sub }, `›`));
      }
      let m3 = l3 ? p2 && !f3 ? d3.body.add(new yn(n2, {}, 8, 4, `between`)) : d3.center() : null;
      if (m3) {
        let r3 = t2.w || e2.inner(), a3 = Math.max(1, Math.floor((r3 + 16) / 276)), h3 = (r3 - 16 * (a3 - 1)) / a3 - 8, g3 = m3.add(jn(n2, {}, s3, f3 ? X(n2, p2 ? 25 : 30) : O.touch ? 34 : 36, !l3 && !u3, p2 ? Math.min(e2.inner() - 16, h3) : 284));
        p2 && a3 > 1 && (g3.measure(), g3.mw > h3 + 0.5 && (o3.opts = { cols: 1 }));
        let _3 = p2 && !f3 ? m3 : d3.center();
        (l3 || u3) && _3.add(new F(n2, p2 && !f3 ? { w: 96 } : {}, { px: f3 ? J(n2, p2 ? 10 : 14.6) : n2.fs(`xs`), weight: f3 ? p2 ? 600 : 800 : 700, color: l3 ? M.jade700 : M.blue500, align: p2 && !f3 ? `right` : `center` }, l3 ? E(`ui.kyNgo.metOn`, { date: me(i2[s3]) }) : E(`ui.kyNgo.ripe`, { n: c3.vip })));
      }
      p2 && (d3.tapFloor = false), d3.onTap(() => {
        let e3 = xt(n2.scene, z(d3), { title: E(`ui.kyNgo.tab.book`), icon: Ci(s3), width: Si, place: O.dev === `phone` ? `down` : `side`, cloud: false }, (e4, t3, n3, r3) => ki(e4, t3, n3, s3, r3));
        Pn(d3, e3, (e4) => d3.sel(e4));
      });
    }
  }, (t3) => e2.crash(t3));
}
var Ti = `art/win-kyNgo-book`, Ei = class extends L {
  art;
  bl;
  br;
  count;
  fk = ``;
  constructor(e2, t2, n2 = 0, r2 = 0) {
    super(e2, { h: t2, dir: `row`, align: `end`, pad: [0, r2, 10, 12 + n2] }), this.bl = n2, this.br = r2, this.art = this.add(new bt(e2, { abs: { x: 0, y: 0 } }, T(Ti), { focus: [0.5, 0.45] }));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = n2 + this.bl + this.br;
    if (this.art.lay.w = i2, this.art.lay.h = r2, this.art.measure(), this.count) {
      let [e3, t3] = this.count, r3 = this.kids.reduce((t4, n3) => n3 === e3 || n3 === this.art || !n3.shown ? t4 : (n3.measure(), t4 + n3.mw), 0), i3 = `${e3.text}|${Math.round(n2 - r3)}`;
      i3 !== this.fk && (this.fk = i3, e3.style({ px: t3 }), mt(e3, t3, n2 - 12 - r3, 0.75));
    }
    super.arrange(e2 - this.bl, t2, i2, r2);
  }
}, Di = class extends P {
  body;
  constructor(e2) {
    super(e2, { dir: `col`, align: `stretch`, justify: `end`, pad: [6, 4] }, ``, null), this.body = this.add(new L(e2, { dir: `col`, align: `stretch`, gap: 3 }));
  }
  center() {
    return this.body.add(new Oi(this.root, { dir: `row`, justify: `center`, align: `center` }));
  }
  sel(e2) {
    this.setSkin(e2 ? `ky-sel` : ``, e2 ? bi : null);
  }
}, Oi = class extends L {
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.kids.filter((e3) => e3.shown && !e3.lay.abs), a2 = i2.reduce((e3, t3) => e3 + t3.w, 0) + (this.lay.gap ?? 0) * Math.max(0, i2.length - 1);
    if (a2 <= n2 + 0.5) return;
    let o2 = (n2 - a2) / 2;
    for (let e3 of i2) e3.arrange(o2, e3.y, e3.w, e3.h), o2 += e3.w + (this.lay.gap ?? 0);
  }
};
function ki(e2, t2, n2, r2, i2) {
  let a2 = te.find((e3) => e3.id === r2), o2 = cr(), s2 = lr(), c2 = je(), l2 = !o2[r2] && c2 < a2.vip, u2 = O.narrow, d2 = (e3, t3) => u2 ? t3 : e3, f2 = o2[r2] ? E(`ui.kyNgo.metOn`, { date: me(o2[r2]) }) : l2 && s2.has(r2) ? E(`ui.kyNgo.ripe`, { n: a2.vip }) : l2 ? E(`ui.kyNgo.needVipLong`, { n: a2.vip }) : E(`ui.kyNgo.notYet`);
  e2.lay.gap = 8, e2.add(new W(n2, {}, { px: J(n2, d2(19.5, 12)), weight: 700, color: o2[r2] ? N.up : N.sub, align: `center` }, f2, 1.25));
  let p2 = X(n2, d2(84, 62)), h2 = e2.add(new L(n2, { w: i2, h: p2, shrink: 0, dir: `row`, align: `center`, justify: `center` }));
  h2.add(new ht(n2, { abs: { x: 0, y: 0 }, w: i2, h: p2 }, (e3, t3, n3, r3) => {
    e3.save(), e3.translate(n3 / 2, r3 * 0.5), e3.scale(1, r3 * 0.6 / (n3 * 0.5));
    let i3 = e3.createRadialGradient(0, 0, 0, 0, 0, n3 * 0.5);
    i3.addColorStop(0, at(M.gold200, 1)), i3.addColorStop(0.38, at(M.gold100, 0.9)), i3.addColorStop(0.66, at(M.sky300, 0.45)), i3.addColorStop(1, at(M.sky300, 0)), e3.fillStyle = i3, e3.fillRect(-n3 / 2, -n3 / 2, n3, n3), e3.restore();
  })).update(`1`), h2.add(jn(n2, {}, r2, X(n2, d2(60, 43)), !o2[r2] && !s2.has(r2), i2 - 20)), e2.add(new L(n2, { dir: `row`, justify: `center`, pad: [0, 10] })).add(new W(n2, { maxW: i2 - 20 }, { px: J(n2, d2(18, 12)), weight: 600, color: N.body, italic: true, align: `center` }, j.titleDesc(r2), 1.35));
  let g2 = Object.entries(m[r2]?.mods ?? {}).filter(([, e3]) => e3);
  if (g2.length) {
    let t3 = e2.add(new L(n2, { dir: `row`, justify: `center`, pad: [0, 10] })).add(new yn(n2, { maxW: i2 - 12 }, 10, 8, `center`));
    for (let [e3, r3] of g2) {
      let i3 = t3.add(new P(n2, { dir: `row`, align: `center`, gap: 6, pad: [0, 12, 0, 8], h: X(n2, d2(41, 36)) }, `ky-stat-w`, xi));
      i3.add(new Lt(n2, en[e3] ?? `sparkles`, X(n2, d2(27, 22)))), i3.add(new F(n2, {}, { px: J(n2, d2(18, 12.5)), weight: 700, color: N.sub }, Ue(e3))), i3.add(new F(n2, {}, { px: J(n2, d2(19, 13.5)), weight: 800, color: N.up }, Ge(e3, r3)));
    }
  }
  let _2 = () => {
    u2 && e2.add(new P(n2, { h: 1, pad: 0 }, `ky-pop-rule`, { r: 0, fill: `#e3e7ef` }));
  };
  _2();
  let v2 = X(n2, d2(111, 72)), y2 = e2.add(new L(n2, { dir: `row`, justify: `center` })).add(new On(n2, { gap: X(n2, d2(24, 14)) }, a2.reward, v2, { exact: true })), b2 = [...(a2.reward.items ?? []).map((e3) => e3.qty > 1 ? `×${D(e3.qty)}` : `×1`), ...a2.reward.khoa ? [Ee(a2.reward.khoa)] : [], ...a2.reward.tuVi ? [Ee(a2.reward.tuVi)] : [], ...a2.reward.linhThach ? [Ee(a2.reward.linhThach)] : []];
  y2.cells.forEach((e3, t3) => {
    let r3 = e3.kids.find((e4) => e4 instanceof vt);
    r3 && b2[t3] && (r3.count = ``, e3.add(new F(n2, { abs: { r: Math.round(v2 * 0.06), b: Math.round(v2 * 0.02) } }, { px: J(n2, d2(24, 14)), weight: 900, color: `#ffffff`, halo: M.navy900, stroke: 3.5, shadowY: 1 }, b2[t3])));
  }), o2[r2] && _2(), o2[r2] && e2.add(new L(n2, { dir: `row`, justify: `center` })).add(new W(n2, {}, { px: J(n2, d2(21, 14.5)), weight: 800, color: N.up, align: `center` }, E(`ui.kyNgo.gotMail`), 1.3)), l2 && (t2.add(new L(n2, { grow: 1 })), t2.add(new V(n2, {}, { size: O.ctl, variant: `gold`, icon: `vip-crown`, text: E(`ui.kyNgo.goVip`, { n: a2.vip }), dims: { h: X(n2, d2(50, 40)), minW: Math.round(i2 * 0.7) } }, () => {
    _t(), pr();
  })), t2.add(new L(n2, { grow: 1 })));
}
var Ai = () => {
  let e2 = hr();
  return ce.map((t2) => t2.mons.map((t3) => `${+br(t3)}${oe(e2, t3)}`).join(``)).join(`|`);
};
function ji(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = O.narrow, o2 = (e3) => {
    _t(), wr(e3);
  }, s2 = t2.add(new L(r2, { dir: `col`, align: `stretch`, gap: 6 }));
  U(s2, () => JSON.stringify([Ai(), Math.ceil(yr(Oe.sec) / 864e5)]), () => {
    let e3 = hr(), t3 = se(e3), n3 = _r(t3), i3 = vr(t3), o3 = yr(Oe.sec), c3 = !O.short, l3 = O.dev === `phone`, u2 = (e4) => X(r2, e4), d2 = (e4) => J(r2, e4);
    if (c3 && de(Mi)) {
      let e4 = s2.add(new Ni(r2, u2(l3 ? 77 : 94), u2(l3 ? 10 : 18), u2(l3 ? 12 : 13))), a3 = u2(l3 ? 33 : 47), c4 = new L(r2, { dir: `col`, align: `center` });
      mt(c4.add(new F(r2, {}, { px: d2(l3 ? 14 : 22), weight: 900, color: N.title }, D(t3))), d2(l3 ? 14 : 22), a3 * 0.74, 0.6), e4.add(new Gt(r2, { shrink: 0 }, { size: a3, node: c4, face: `gold` })), e4.add(new F(r2, { shrink: 1 }, { px: d2(l3 ? 15 : 23), weight: 900, color: `#ffffff`, halo: M.navy900, stroke: l3 ? 3.5 : 4.5, shadowY: 1 }, E(`ui.dex.total`, { n: t3, max: ue }))), e4.add(new Ft(r2, {}, E(`ui.kyNgo.tab.dex`), [[`crossed-swords`, E(`ui.dex.hint`)], [`present`, E(`ui.dex.pageGift`, { n: 10 })], [`card-bachyeu-7`, E(`ui.dex.cardRule`)]], u2(l3 ? 20 : 27)));
      let f3 = l3 ? s2.add(new L(r2, { dir: `row`, justify: `end` })) : e4;
      if (l3 || e4.add(new L(r2, { grow: 1 })), o3 > 0 ? f3.add(new Ct(r2, {}, { text: E(`ui.dex.card`, { n: Math.ceil(o3 / 864e5) }), tone: `success`, icon: `card-bachyeu-7` })) : $(f3.add(new V(r2, {}, { size: O.ctl, variant: `line`, icon: `card-bachyeu-7`, text: E(`ui.dex.buyCard`) }, Tr)), { w: u2(l3 ? 130 : 161), h: u2(l3 ? 22 : 34), px: d2(l3 ? 11 : 15), icon: u2(l3 ? 15 : 22) }), !Sr()) return;
      if (!n3) {
        s2.add(new F(r2, {}, { px: d2(l3 ? 12 : 14), weight: 800, color: N.up }, E(`ui.dex.allTitles`)));
        return;
      }
      let p3 = new W(r2, {}, { px: d2(l3 ? 12 : 14), weight: 800, color: N.title }, E(`ui.dex.nextAt`, { title: j.title(n3.id), n: D(n3.at) }), 1.25), h3 = l3 || O.touch;
      h3 && s2.add(p3);
      let g3 = s2.add(new on(r2, {}, { gap: u2(l3 ? 5 : 6), rowGap: u2(4) }));
      h3 || g3.add(p3);
      for (let [e5, t4] of Object.entries(m[n3.id]?.mods ?? {}).filter(([, e6]) => e6)) g3.add(new P(r2, { dir: `row`, align: `center`, h: u2(l3 ? 16 : 25), pad: [0, u2(l3 ? 5 : 6)], shrink: 0 }, `dex-mod-chip`, { r: I.md, fill: [[0, `#e6f6e3`], [1, `#f2faef`]], border: [1, `#d3e2d4`] })).add(new F(r2, {}, { px: d2(l3 ? 10 : 12.5), weight: 800, color: N.up }, `${Ue(e5)} ${Ge(e5, t4)}`));
      let _3 = g3.add(new L(r2, { dir: `row`, align: `center`, gap: u2(6), grow: 1 }));
      _3.add(new Fn(r2, { w: u2(l3 ? 97 : 91), grow: 1, shrink: 1, minW: u2(24) }, u2(l3 ? 7 : 11))).value = (t3 - i3) / Math.max(1, n3.at - i3);
      let v3 = _3.add(new L(r2, { dir: `row`, align: `center`, shrink: 0 }));
      v3.add(new F(r2, {}, { px: d2(l3 ? 11 : 14), weight: 800, color: tt(t3, n3.at, false) }, D(t3))), v3.add(new F(r2, {}, { px: d2(l3 ? 11 : 14), weight: 800, color: N.sub }, `/${D(n3.at)}`));
      return;
    }
    let f2 = s2.add(new L(r2, { dir: `row`, align: `center`, gap: c3 ? u2(l3 ? 9 : 14) : a2 ? 8 : 12 })), p2 = c3 ? u2(l3 ? 41.5 : 64) : a2 ? 58 : 72, h2 = new L(r2, { dir: `col`, align: `center`, gap: -2 });
    h2.add(new R(r2, Math.round(p2 * 0.4), `star-formation`)), mt(h2.add(new F(r2, {}, { px: Math.round(p2 * 0.3), weight: 900, color: N.title }, D(t3))), Math.round(p2 * 0.3), p2 * 0.72, 0.6), f2.add(new Gt(r2, {}, { size: p2, node: h2, face: `gold` }));
    let g2 = f2.add(new L(r2, { dir: `col`, align: `stretch`, gap: c3 ? u2(l3 ? 4 : 6) : 6, grow: 1, shrink: 1, w: 0 })), _2 = g2.add(new on(r2, {}, { gap: 8, rowGap: 4, justify: `between`, endLast: true })), v2 = _2.add(new L(r2, { dir: `row`, align: `center`, gap: 8 }));
    if (v2.add(new W(r2, {}, { px: c3 ? d2(l3 ? 12 : 19) : Ht(r2, a2 ? 19 : 28), weight: 800, color: N.title }, E(`ui.dex.total`, { n: t3, max: ue }), 1.2)), v2.add(new Ft(r2, { shrink: 0 }, E(`ui.kyNgo.tab.dex`), [[`crossed-swords`, E(`ui.dex.hint`)], [`present`, E(`ui.dex.pageGift`, { n: 10 })], [`card-bachyeu-7`, E(`ui.dex.cardRule`)]], c3 ? u2(l3 ? 17 : 27) : a2 ? 24 : 28)), o3 > 0) _2.add(new Ct(r2, {}, { text: E(`ui.dex.card`, { n: Math.ceil(o3 / 864e5) }), tone: `success`, icon: `card-bachyeu-7` }));
    else {
      let e4 = _2.add(new V(r2, {}, { size: O.ctl, variant: `line`, icon: `card-bachyeu-7`, text: E(`ui.dex.buyCard`) }, Tr));
      c3 && $(e4, { w: u2(l3 ? 133 : 205), h: u2(l3 ? 20.5 : 30), px: d2(l3 ? 11 : 16.7), icon: u2(l3 ? 14.5 : 20) });
    }
    if (!n3) {
      g2.add(new F(r2, {}, { px: r2.fs(`sm`), weight: 700, color: N.up }, E(`ui.dex.allTitles`)));
      return;
    }
    let y2 = g2.add(new L(r2, { dir: `row`, align: `center`, gap: 10 }));
    y2.add(new Fn(r2, { grow: 1, shrink: 1, w: 0 }, a2 ? 12 : 16)).value = (t3 - i3) / Math.max(1, n3.at - i3);
    let b2 = y2.add(Rn(r2, { gap: 2, shrink: 0 }));
    b2.add(new F(r2, {}, { px: Ht(r2, a2 ? 11.5 : 17), weight: 800, color: N.title }, `${j.title(n3.id)} · ${D(n3.at)} ★`)), b2.add(new F(r2, {}, { px: Ht(r2, a2 ? 11 : 13), weight: 700, color: N.up }, mr(n3.id)));
  }, i2);
  let c2 = t2.add(new L(r2, { dir: `col`, align: `stretch`, gap: 10 })), l2 = false;
  U(c2, () => JSON.stringify([Ai(), k.map, n2.view]), () => {
    if (!Sr()) {
      if (!O.short) {
        let n4 = O.dev === `phone`, i4 = (e3) => X(r2, e3), a3 = (e3) => J(r2, e3), s4 = 0, l3 = (e3) => {
          let t3 = Math.max(1, Math.floor(e3) - 24);
          t3 !== s4 && (s4 = t3, At(d3, t3), At(f3, t3));
        }, u3 = c2.add(new Nn(r2, { dir: `col`, align: `center`, gap: i4(n4 ? 6 : 8), pad: [i4(n4 ? 40 : 34), 12, 12, 12] }, l3));
        u3.add(new R(r2, i4(n4 ? 165 : 210), `bach-yeu`));
        let d3 = u3.add(new pt(r2, {}, { px: a3(n4 ? 20 : 28), weight: 900, color: N.title, align: `center` }, 1.2, 0, E(`ui.dex.emptyTitle`))), f3 = u3.add(new pt(r2, {}, { px: a3(n4 ? 11.5 : 17), weight: 700, color: N.sub, align: `center` }, 1.35, 0, E(`ui.dex.emptyHint`)));
        l3(t2.w || e2.inner()), ze(Dr) && u3.add(new V(r2, { dy: i4(n4 ? 10 : 8) }, { size: `lg`, variant: `gold`, icon: `crossed-swords`, text: E(`ui.dex.hunt`), dims: { h: i4(n4 ? 40 : 46), minW: i4(n4 ? 160 : 180) } }, () => o2(Dr)));
        return;
      }
      let n3 = c2.add(new Ot(r2, {}, { icon: `bach-yeu`, title: E(`ui.dex.emptyTitle`), hint: E(`ui.dex.emptyHint`) }));
      ze(Dr) && n3.act.add(new V(r2, {}, { size: O.ctl, variant: `gold`, icon: `crossed-swords`, text: E(`ui.dex.hunt`) }, () => o2(Dr)));
      return;
    }
    let i3 = hr(), s3 = Cr(i3), u2 = n2.view ?? (s3.length ? `todo` : `all`), d2 = u2 === `all` ? ce : s3, f2 = !O.short, p2 = O.dev === `phone`, m2 = (e3) => X(r2, e3), h2 = (e3) => J(r2, e3);
    c2.add(new Pt(r2, {}, [[`todo`, E(`ui.dex.view.todo`), `stars-stack`], [`all`, E(`ui.dex.view.all`), `checklist`]], u2, (e3) => {
      n2.view = e3;
    }, { size: a2 ? `md` : `lg` })), d2.length || c2.add(new Ot(r2, {}, { icon: `bach-yeu`, title: E(`ui.dex.todoDone`) })).act.add(new V(r2, {}, { size: O.ctl, variant: `line`, icon: `open-book`, text: E(`ui.dex.seeAll`) }, () => {
      n2.view = `all`;
    }));
    let g2 = () => t2.w || e2.inner(), _2 = c2.add(new G(r2, {}, { ...f2 && p2 ? { cols: 1 } : { min: 260 }, gap: a2 ? 10 : 16, rowGap: f2 ? m2(p2 ? 6 : 12) : a2 ? 12 : 16, stretch: !!(f2 && p2), width: g2 })), v2 = null;
    for (let e3 of d2) {
      let t3 = le(i3, e3), n3 = _2.add(new L(r2, { dir: `col`, align: `stretch`, gap: 6 }));
      e3.map === k.map && (v2 = n3);
      let s4 = n3.add(new Pi(r2, e3.map, f2 ? m2(p2 ? 20 : 28.5) : a2 ? 40 : 46)).add(new L(r2, { dir: `row`, align: `center`, gap: 6, grow: 1, pad: [0, 4, 0, 10] }));
      e3.map === k.map && s4.add(new R(r2, a2 ? 18 : 20, `compass`)), s4.add(new pt(r2, { shrink: 1 }, { px: f2 ? h2(p2 ? 14 : 20) : Ht(r2, a2 ? 15 : 22), weight: 800, color: `#ffffff`, halo: M.navy900, stroke: 4, shadowY: 0 }, 1.1, 1, j.map(e3.map))), s4.add(new L(r2, { grow: 1 })), s4.add(new F(r2, { shrink: 0 }, { px: f2 ? h2(p2 ? 13 : 18) : Ht(r2, a2 ? 13 : 19), weight: 800, color: `#ffffff`, halo: M.navy900, stroke: 3.5, shadowY: 0 }, `${D(xr(i3, e3.mons))}/${D(e3.mons.length * 3)} ★`));
      let c3 = s4.add(new Gt(r2, { shrink: 0 }, { size: f2 ? m2(p2 ? 22 : 30) : a2 ? 34 : 40, icon: `present`, ...t3 ? { done: true } : { lock: true } }));
      Wn(c3, t3 ? E(`ui.dex.pageDone`) : E(`ui.dex.pageGift`, { n: 10 }));
      let l3 = nt(r2.fs(`sm`) * 0.7), u3 = O.short ? Math.min(180, Math.ceil(Math.max(0, ...e3.mons.flatMap((e4) => (br(e4) ? j.monster(e4) : E(`ui.dex.unseen`)).split(/\s+/u).map((e5) => ft(`800 ${l3}px ${$e}`, e5)))) * 1.04 / r2.k) + 6) : 0, d3 = n3.add(new G(r2, { pad: [0, 2] }, f2 && p2 ? { cols: Math.max(3, e3.mons.length), gap: m2(6), rowGap: m2(6), stretch: true } : f2 ? { cols: Math.max(3, e3.mons.length), gap: m2(4), rowGap: m2(4), stretch: true } : { min: Math.max(a2 ? 74 : 84, u3), gap: a2 ? 6 : 8, stretch: false }));
      for (let t4 of e3.mons) {
        let n4 = br(t4), a3 = n4 ? j.monster(t4) : E(`ui.dex.unseen`), s5 = (e4) => Fi(e4, t4, n4, o2);
        if (f2 && p2) {
          d3.add(new Mn(r2, {}, { mob: t4, name: a3, stars: oe(i3, t4), seen: n4, mau: true, faceW: m2(e3.mons.length > 3 ? 74 : 89), cut: [m2(37), h2(11), h2(10)] }, s5));
          continue;
        }
        d3.add(new Mn(r2, {}, { mob: t4, name: a3, stars: oe(i3, t4), seen: n4, mau: true, ...f2 ? { cut: [m2(48), h2(15), h2(13)] } : {} }, s5));
      }
    }
    let y2 = (t3) => {
      for (; t3?.parent; ) t3 = t3.parent;
      return t3 === e2.body.content;
    };
    if (v2 && !l2) {
      l2 = true;
      let t3 = v2;
      e2.scene.events.once(`postupdate`, () => e2.scene.events.once(`postupdate`, () => {
        t3.c.active && y2(t3) && e2.body.reveal(t3);
      }));
    }
  }, i2);
}
var Mi = `art/win-kyNgo-dex`, Ni = class extends L {
  art;
  bl;
  br;
  constructor(e2, t2, n2, r2) {
    super(e2, { h: t2, dir: `row`, align: `center`, gap: X(e2, O.dev === `phone` ? 5 : 9), pad: [t2 * 0.52, r2 + X(e2, 8), X(e2, 6), n2 + X(e2, O.dev === `phone` ? 4 : 12)] }), this.bl = n2, this.br = r2, this.art = this.add(new bt(e2, { abs: { x: 0, y: 0 } }, T(Mi), { focus: [0.5, 0.4] }));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = n2 + this.bl + this.br;
    this.art.lay.w = i2, this.art.lay.h = r2, this.art.measure(), super.arrange(e2 - this.bl, t2, i2, r2);
  }
}, Pi = class extends L {
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, h: n2 });
    let r2 = de(`map/${t2}`) ? T(`map/${t2}`) : ``;
    this.add(new Cn(e2, { abs: { x: 0, y: 0 } }, r2, { corners: [I.lg, I.lg, I.lg, I.lg], focus: [0.5, 0.55] })), this.add(new P(e2, { abs: { x: 0, y: 0 } }, `dex-strip-veil`, { r: I.lg, fill: [[0, `rgba(30,50,90,0.35)`], [0.55, `rgba(30,50,90,0.08)`], [1, `rgba(255,255,255,0.25)`]], drop: [[1, 3, st(0.16)]] }));
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of this.kids.slice(0, 2)) e3.lay.w = n2, e3.lay.h = r2, e3.measure();
    super.arrange(e2, t2, n2, r2);
  }
};
function Fi(e2, t2, n2, r2) {
  let i2 = e2.scene;
  xt(i2, z(e2), { title: n2 ? j.monster(t2) : E(`ui.dex.unseen`), icon: n2 && de(qe(t2)) ? qe(t2) : `compass`, width: Ii, pad: [0, 0, 8, 0], cloud: false, place: O.dev === `phone` ? `down` : `side` }, (e3, i3, a2, o2) => {
    let s2 = O.narrow, c2 = Math.round(o2 * (s2 ? 0.49 : 0.55)), l2 = k.bestiary?.[t2] ?? 0, u2 = oe(hr(), t2), d2 = ae(t2), f2 = Er(t2), p2 = qt(a2, e3, o2, c2, de(`map/${f2}`) ? T(`map/${f2}`) : ``, [0.5, 0.62]), m2 = Math.round(c2 * 0.7), g2 = Math.round(m2 * 1.2), _2 = p2.add(new wn(a2, { abs: { x: Math.round(o2 * 0.56 - g2 / 2), y: Math.round(c2 * 0.92) - m2 }, w: g2, h: m2 }, T(qe(t2)), { shadows: [[6, 8, st(0.32)]], pos: [0.5, 1], ...n2 ? {} : { filter: `saturate(0)` } }));
    n2 || _2.c.setAlpha(0.55);
    let v2 = p2.add(new L(a2, { abs: { x: 14, y: s2 ? 8 : 12 }, dir: `col`, align: `start`, gap: 2 }));
    v2.add(new pt(a2, {}, dt(a2.fs(s2 ? `sm` : `md`), M.gold200, 3.5), 1.3, 0, j.level(h[t2].level)));
    let y2 = v2.add(new L(a2, { dir: `row`, gap: 2 }));
    for (let e4 = 0; e4 < 3; e4++) y2.add(new F(a2, {}, { px: Math.round(a2.fs(s2 ? `x2` : `x3`) * 1.15), weight: 800, color: e4 < u2 ? M.gold300 : `rgba(255,255,255,0.92)`, halo: M.navy900, stroke: 4, shadowY: 0 }, `★`));
    let b2 = e3.add(new L(a2, { dir: `col`, align: `stretch`, gap: 4, pad: [0, 14] })), x2 = b2.add(new L(a2, { dir: `row`, align: `center`, gap: 6 }));
    x2.add(new R(a2, X(a2, s2 ? 15 : 20), `compass`)), x2.add(new W(a2, {}, { px: J(a2, s2 ? 12 : 16), weight: 700, color: N.sub }, E(`ui.dex.where`, { map: j.map(f2) }), 1.25)), b2.add(new W(a2, {}, { px: J(a2, s2 ? 13 : 16), weight: 800, color: N.title, align: `center` }, `${E(`ui.dex.count`, { n: D(l2) })} · ${u2 < 3 ? E(`ui.dex.left`, { n: D(d2[u2] - l2), s: u2 + 1 }) : E(`ui.dex.full`)}`, 1.3)), b2.add(new Ri(a2, d2, l2));
    let S2 = b2.add(s2 ? new L(a2, { dir: `row` }) : new Li(a2));
    d2.forEach((e4, t3) => {
      let n3 = (s2 ? S2.add(new L(a2, { dir: `row`, justify: `end`, grow: 1, basis0: true, w: 0 })) : S2).add(new L(a2, { dir: s2 ? `row` : `col`, align: `center`, gap: s2 ? 3 : 0 })), r3 = J(a2, s2 ? 13 : 19);
      n3.add(new F(a2, {}, { px: s2 ? r3 : J(a2, 21), weight: 800, color: t3 < u2 ? M.gold300 : `#ffffff`, halo: M.navy800, stroke: 2.5, shadowY: 0 }, `★`)), n3.add(new F(a2, {}, { px: r3, weight: 900, color: t3 < u2 ? N.up : t3 === u2 ? N.value : N.off }, D(e4)));
    }), ze(t2) && (i3.add(new L(a2, { grow: 1 })), i3.add(new V(a2, {}, { size: O.ctl, variant: `gold`, icon: `crossed-swords`, text: E(`ui.dex.hunt`), ...s2 ? { iconSize: X(a2, 22), dims: { h: X(a2, 32), minW: Math.round(o2 * 0.6) }, px: J(a2, 17) } : { iconSize: 26, dims: { h: 40, minW: Math.round(o2 * 0.5) }, px: J(a2, 19) } }, () => r2(t2))), i3.add(new L(a2, { grow: 1 })));
  });
}
var Ii = 330, Li = class extends L {
  constructor(e2) {
    super(e2, {});
  }
  measure() {
    for (let e2 of this.kids) e2.lay.abs ??= { x: 0, y: 0 }, e2.measure();
    this.lay.h = Math.max(0, ...this.kids.map((e2) => e2.mh)), super.measure();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids.length;
    this.kids.forEach((e3, t3) => {
      e3.lay.abs = { x: Math.max(0, Math.min(n2 - e3.mw, n2 * (t3 + 1) / i2 - e3.mw / 2)), y: 0 };
    }), super.arrange(e2, t2, n2, r2);
  }
}, Ri = class extends ht {
  constructor(e2, t2, n2) {
    let r2 = O.narrow ? 17 : 16;
    super(e2, { h: r2 + 8 }, (e3, i2, a2, o2) => {
      let s2 = r2 * i2, c2 = (o2 - s2) / 2, l2 = s2 / 2, u2 = t2.length, d2 = a2 / u2;
      e3.save(), e3.beginPath(), e3.roundRect(0, c2, a2, s2, l2), e3.clip(), e3.fillStyle = M.sky200, e3.fillRect(0, c2, a2, s2), t2.forEach((r3, i3) => {
        let a3 = i3 ? t2[i3 - 1] : 0, o3 = Math.max(0, Math.min(1, (n2 - a3) / Math.max(1, r3 - a3)));
        o3 > 0 && (e3.fillStyle = M.gold400, e3.fillRect(i3 * d2, c2, d2 * o3, s2));
      }), e3.fillStyle = `rgba(255,255,255,0.45)`, e3.fillRect(0, c2, a2, s2 * 0.35), e3.restore(), e3.beginPath(), e3.roundRect(0.75 * i2, c2, a2 - 1.5 * i2, s2, l2), e3.lineWidth = 1.5 * i2, e3.strokeStyle = at(M.navy800, 0.55), e3.stroke(), e3.fillStyle = M.navy800;
      for (let t3 = 1; t3 < u2; t3++) e3.fillRect(Math.round(t3 * d2 - i2), c2 - 3 * i2, 2 * i2, s2 + 6 * i2);
    }), this.update(`${t2.join(`,`)}|${n2}`);
  }
};
function zi() {
  return e({ view: null });
}
var Bi = () => [[`book`, E(`ui.kyNgo.tab.book`), { icon: `ky-ngo` }], [`dex`, E(`ui.kyNgo.tab.dex`), { icon: `bach-yeu` }]], Vi = () => we.kyNgoTab ?? `book`, Hi = (e2) => {
  we.kyNgoTab = e2;
};
function Ui(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = zi(), a2 = t2.add(new L(n2, { dir: `col`, align: `stretch`, gap: 10 })), o2 = !O.narrow && !O.touch && !O.short, s2 = O.dev === `phone` && Z(), c2 = o2 ? { h: X(n2, 22), pad: X(n2, 9), gap: X(n2, 4), icon: X(n2, 15), px: n2.fs(`xs`) } : s2 ? { h: X(n2, 21), pad: X(n2, 8), gap: X(n2, 4), icon: X(n2, 12), px: J(n2, 10) } : void 0, l2 = a2.add(new L(n2, { dir: `row` })).add(new Pt(n2, {}, Bi().map(([e3, t3, n3]) => [e3, t3, n3.icon]), Vi(), Hi, { size: `sm`, ...c2 && { fit: c2 } }));
  H(l2, () => {
    l2.value = Vi();
  }, r2);
  let u2 = a2.add(new L(n2, { dir: `col`, align: `stretch`, gap: 10 }));
  Nt(u2, Vi, (t3, n3) => {
    n3 === `book` ? wi(e2, t3) : ji(e2, t3, i2);
  }, { sc: e2.body, fail: r2 });
}
export { Zn as _, pi as a, Z as b, ei as c, Pr as d, Wr as f, J as g, X as h, yi as i, Nr as l, Qn as m, Xr as n, $ as o, Hr as p, fi as r, Qr as s, Ui as t, Ur as u, Y as v, $n as y };
