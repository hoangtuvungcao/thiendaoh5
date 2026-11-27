// Thiên Kiếp Lục — src/game/windows/FortuitousEncounterWindow.js
import { $ as e, U as t } from "../core/client.js";
import { Ct as n, Z as r, dn as i, fn as a, ln as o, mn as s, wt as c } from "../data/nguyenThan.js";
import { Dg as l, Qs as u, dg as d, fl as f, hg as p, lg as m, ll as h, m as g, tg as _ } from "../data/maps.js";
import { $r as v, La as y, Va as b, Wa as x, cs as S, mo as ee } from "../data/tinhVuc.js";
import { Cr as te, Yr as ne, br as re } from "../data/activityDrops.js";
import { Nt as C, jt as ie } from "../data/traits.js";
import { d as ae } from "../data/cosmetic.js";
import { a as oe, c as se, l as ce, n as le, o as ue, t as de } from "../data/bestiary.js";
import { n as w, o as T, r as fe } from "../data/artIndex.js";
import { S as pe, _ as E, a as me, d as D, l as he, r as ge, v as O, y as _e } from "../core/i18nTranslator.js";
import { a as ve, r as k } from "../core/gameSessionStore.js";
import { d as ye, u as be, v as xe } from "../core/responsiveUiScaler.js";
import { y as Se } from "../hud/social.js";
import { d as Ce, f as we, o as Te, u as Ee } from "../core/windowManagerStore.js";
import { lt as De } from "../hud/BossDamageRankingHud.js";
import { t as A } from "../data/vietnameseDisplayNames.js";
import { d as Oe } from "../data/shared.js";
import { a as ke } from "../core/indexClient.js";
import { Jo as Ae, Yo as je, bn as Me, da as Ne, fa as Pe, it as Fe, lt as Ie, o as Le, qo as Re, sa as ze, uo as Be } from "../network/net.js";
import { d as Ve, f as He, s as Ue } from "../hud/PartyAndTargetFramesHud.js";
import { _ as We, g as Ge, v as Ke, w as qe } from "../ui/copy.js";
import { P as Je } from "../core/assets.js";
import { $ as Ye, L as Xe, M as Ze, P as Qe, Q as j, R as $e, U as et, W as tt, ct as nt, dt as rt, i as M, n as N, ot as it, r as P, rt as F, tt as I, ut as at, z as ot } from "../ui/canvasFlexLayoutNode.js";
import { r as L, t as st } from "../ui/parts.js";
import { D as ct, t as lt } from "../ui/layout.js";
import { I as ut, M as dt, N as ft, S as pt, _ as mt, c as ht, k as gt, y as _t } from "../ui/pop.js";
import { a as R } from "../ui/scroll.js";
import { O as z, T as vt, _ as yt, a as bt, c as xt, f as B, i as St, n as Ct, o as wt, r as Tt, t as V, y as Et } from "../ui/canvasButtonsAndInputs.js";
import { t as Dt } from "../ui/factionMark.js";
import { $ as Ot, Dt as H, Et as kt, J as At, Jt as jt, K as Mt, Kt as Nt, Mt as Pt, St as Ft, U as It, _t as U, at as Lt, bt as Rt, ct as zt, d as W, f as G, gt as Bt, ht as Vt, it as K, kt as q, lt as Ht, x as Ut, xt as Wt, y as Gt, yt as J, zt as Kt } from "../ui/window.js";
import { Cr as qt, Dt as Jt, Et as Yt, Sr as Xt, St as Zt, Tt as Qt, _t as $t, at as en, ci as tn, ct as nn, dt as rn, ft as an, ht as on, it as sn, li as cn, lt as ln, mt as un, nt as dn, ot as fn, pt as pn, rt as mn, st as hn, t as gn, tt as _n, wt as vn } from "../data/itemsAndEquipmentCatalog.js";
import { r as yn, t as bn } from "../core/art.js";
import { v as xn, x as Sn } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as Cn } from "../ui/pct.js";
import { i as wn } from "../data/reward.js";
import { i as Tn, t as En } from "../ui/mauPick.js";
import { l as Dn, n as On, s as kn, u as An } from "../data/collection.js";
import { t as jn } from "../ui/bar.js";
import { r as Mn } from "../ui/actionGuide.js";
import { t as Nn } from "../ui/beckon.js";
import { n as Pn } from "../ui/plate.js";
import { a as Fn, r as In, u as Ln } from "../engine/char.js";
import { r as Rn } from "../data/companion.js";
import { t as zn } from "../core/guildEmblem.js";
import { C as Bn } from "../ui/social.js";
import { t as Vn } from "../core/sectTraits.js";
import { l as Hn, o as Un, s as Wn } from "../ui/asks.js";
import "../ui/parts.v3.js";
var Gn = () => O.dev === `phone` && !O.short, Y = (e2, t2) => $e(t2, e2) ?? t2 * et() * e2.tz / (Gn() ? ye() * xe() : 1) * Qe(t2), Kn = (e2, t2) => $e(t2, e2) ?? (Gn() ? t2 * et() * Ze() / (ye() * e2.k) * Qe(t2) : Y(e2, t2)), X = (e2, t2) => -0.05 * t2 / e2.k, Z = (e2, t2) => Xe(e2, t2) ?? K(t2, e2) / (Gn() ? be() : 1), qn = () => !O.short;
function Jn(e2, t2) {
  if (!qn()) return;
  let n2 = (t3) => Z(e2, t3), r2 = (t3) => Y(e2, t3), i2 = (t3) => Z(e2, t3) / ct();
  if (Gn()) return t2 === `me` ? { r: 0, f: 0, cell: lt.gear, gap: n2(8), dy: n2(4), name: r2(16), realm: r2(11), power: r2(20.5), arrow: n2(23.5), arrowDist: n2(149), arrowY: n2(-40), railGap: n2(8), rail: { disc: n2(20), icon: n2(14.5), label: r2(9), pill: [n2(83), n2(24), n2(20), n2(14.5), r2(9)] }, fill: true, realmInk: `#ffffff`, titleDrop: 0.09 } : { r: 0, f: 0, cell: lt.gear, gap: n2(8), dy: n2(18), name: r2(17.5), realm: r2(10.5), power: r2(20), arrow: n2(22), arrowDist: n2(81), arrowY: 0, railGap: n2(34), rail: { disc: n2(22.4), icon: n2(15.5), label: r2(12) }, noBadge: true, fill: true, realmInk: `#ffffff`, titleDrop: 0.09, corners: { at: [n2(14), n2(6)], chipGap: n2(6), ch: r2(11.5), val: r2(20), d: r2(10) } };
  let a2 = t2 === `me` ? { r: 0, f: 0, cell: i2(67), gap: n2(18.5), dy: n2(68), name: r2(26), realm: r2(18.75), power: r2(30), arrow: n2(34), arrowDist: n2(197), arrowY: n2(-43), railGap: n2(47), rail: { disc: n2(46), icon: n2(30), label: r2(16.7) }, fill: true, realmInk: `#ffffff`, titleK: 1.27 } : { r: 0, f: 0, cell: i2(67), gap: n2(18.5), dy: n2(68), name: r2(26), realm: r2(18.75), power: r2(30), arrow: n2(34), arrowDist: n2(126), arrowY: 0, railGap: n2(47), rail: { disc: n2(46), icon: n2(30), label: r2(16.7) }, noBadge: true, fill: true, bodyMax: n2(370), realmInk: `#ffffff`, corners: { at: [n2(20), n2(14)], chipGap: n2(10), ch: r2(16.7), val: r2(30), d: r2(12) } };
  return O.dev === `tablet` && e2.scene.scale.height > e2.scene.scale.width ? (a2.railGap = n2(12), a2.rail = { ...a2.rail, label: r2(13) }, t2 === `me` && (a2.arrowDist = n2(140), a2.titleK = 1)) : O.dev === `tablet` && t2 === `me` && (a2.gap = n2(8)), a2;
}
function Yn(e2, n2, r2) {
  let i2 = e2.root, a2 = (t2) => e2.crash(t2), o2 = Jn(i2, `me`), s2 = /* @__PURE__ */ new Map(), c2 = n2.add(new P(i2, { dir: `col`, align: `stretch`, gap: 6, ...r2.grow ? { grow: 1, shrink: 1 } : {} })), l2 = null, u2 = c2.add(new Fn(i2, r2.grow ? { grow: 1, shrink: 1 } : {}, { artBelow: () => l2?.shown ? l2.h + 6 : 0, under: r2.sect && qn() && !Gn() ? (t2) => $n(e2, t2, r2.sect) : void 0, mau: o2 && r2.flush ? { ...o2, r: [0, 0, 0, F.xl - 5] } : o2, variant: `showcase`, grow: r2.grow, ontitle: r2.onTitle, live: `me`, cell: (e3) => ({ drag: `equip:${e3}`, onuse: () => Le(`unequip`, { slot: e3 }), ondropitem: Xt, onselect: () => {
    let t2 = u2.cell(e3);
    t2.item || ar(t2, e3, s2);
  } }), corner: (e3) => {
    let t2 = e3.add(new V(i2, {}, { size: O.ctl, variant: `soft`, round: true, icon: `chan-dung`, iconSize: O.narrow ? 20 : 24, tip: E(`ui.win.avatar`) }, () => Ce(`avatar`))), n3 = e3.add(new st(i2, { abs: { r: -2, y: -2 } }));
    q(t2, () => {
      n3.count = Ue().length > 0;
    }, a2);
  }, special: (e3) => {
    let t2 = e3.add(new V(i2, {}, { size: O.ctl, variant: `soft`, round: true, icon: `menh-luan`, iconSize: O.narrow ? 20 : 24 }, () => rr(t2))), n3 = Gn(), r3 = n3 ? Z(i2, 15) : 14, o3 = Z(i2, 12) - r3 / 2, s3 = e3.add(new L(i2, r3, `padlock`));
    s3.lay.abs = n3 ? { x: o3, y: o3 } : { r: -3, b: -3 };
    let c3 = false, l3 = t2.arrange.bind(t2);
    t2.arrange = (e4, n4, r4, i3) => {
      l3(e4, n4, r4, i3), t2.c.setAlpha(c3 ? 0.5 : 1);
    }, q(t2, () => {
      let e4 = Be(`menhLuan`), n4 = e4 ? S(k.ml) : 0;
      t2.icon.c.setAlpha(n4 ? 1 : 0.5), c3 = !e4, s3.shown = c3, t2.c.setAlpha(c3 ? 0.5 : 1);
    }, a2);
  }, jade: { actions: rn, empty: ir }, badges: (e3) => {
    let t2 = e3.add(new P(i2, { dir: `row`, align: `center`, gap: 5 }));
    t2.add(new L(i2, 14, `hearts`));
    let n3 = t2.add(new N(i2, {}, { px: i2.fs(`xs`), weight: 700, color: j.pink600 }));
    q(t2, () => {
      n3.text = k.partner ?? ``, t2.shown = !!k.partner;
    }, a2);
  } })), f2 = 0, p2 = 0, m2 = t(() => k.power ?? 0);
  e2.onDispose(() => clearTimeout(p2));
  let h2 = () => u2.set({ sect: k.sect, gender: k.appearance?.gender, realm: k.realm ?? 0, layer: k.layer ?? 1, outfit: Ve(`outfit`), bg: Ve(`bg`), back: Ve(`back`), spirit: Ve(`spirit`), ml: S(k.ml), name: k.name, title: r2.title ? r2.title() : k.titles?.on, power: k.power ?? 0, delta: f2 || void 0, equipment: k.equipment ?? {}, legacyGearSlots: k.legacyGearSlots });
  return q(u2, () => {
    let e3 = k.power ?? 0;
    t(() => {
      m2 && e3 !== m2 && (f2 += e3 - m2, clearTimeout(p2), p2 = window.setTimeout(() => {
        f2 = 0, h2();
      }, 3e3)), m2 = e3;
    }), h2();
  }, a2), q(c2, () => {
    k.sect, k.equipment, k.power, k.inventory, k.realm, k.layer, k.legacyGearSlots, t(() => {
      s2 = fn(), u2.setBetterSlots(s2);
      for (let e3 of d) u2.cell(e3).set({ actions: $t(e3, k.equipment?.[e3] ?? null, s2) });
    });
  }, a2), r2.tv && (l2 = Xn(e2, c2, true)), { doll: u2, wrap: c2 };
}
function Xn(e2, t2, n2 = false, r2) {
  if (qn()) return Qn(e2, t2, n2, r2 ?? (() => n2));
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = t2.add(new P(i2, { dir: `col`, align: `stretch`, pad: [0, 2] })), s2 = o2.add(new Rn(i2, {}, j.gold500, n2 ? { px: i2.fs(O.narrow && !O.short ? `xs` : `sm`), weight: 700, color: `#ffffff`, halo: j.navy900, stroke: 3, shadowY: 1 } : void 0)), c2 = false;
  return o2.onTap(() => {
    c2 && Ee(`canhGioi`);
  }), q(o2, () => {
    let e3 = Pe(k);
    c2 = e3.ready, o2.sound = e3.ready, s2.set(e3.value, e3.label);
  }, a2), o2;
}
var Zn = class extends pt {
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
function Qn(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = (e3) => Z(i2, e3), s2 = (e3) => Y(i2, e3), c2 = { px: s2(19.5), weight: 800, color: `#ffffff`, halo: j.navy900, stroke: 4, shadowY: 0 }, l2 = n2 ? { px: s2(16.7), weight: 800, color: j.ink900, halo: void 0, stroke: void 0 } : { px: s2(8.5), weight: 800, color: j.ink900 }, u2 = t2.add(new P(i2, n2 ? { dir: `col`, align: `stretch`, gap: o2(7), pad: [0, o2(12), o2(10), o2(12)] } : { dir: `row`, align: `center`, pad: [o2(4), o2(1), o2(4), o2(1)] })), d2 = null, f2 = new N(i2, { shrink: 1 }, l2), p2 = new N(i2, { shrink: 0 }, l2), m2 = new Zn(i2, n2 ? { h: o2(12) } : { h: o2(5.4), grow: 1, shrink: 1 }, n2);
  if (n2) {
    let e3 = u2.add(new P(i2, { dir: `row`, align: `center`, pad: [0, o2(3), 0, o2(2)] }));
    e3.add(f2), d2 = e3.add(new P(i2, { grow: 1 })), e3.add(p2), u2.add(m2);
  } else u2.add(f2), u2.add(new P(i2, { w: o2(9) })), u2.add(m2), u2.add(new P(i2, { w: o2(20) })), u2.add(p2);
  let h2 = false, g2 = null;
  return u2.onTap(() => {
    h2 && Ee(`canhGioi`);
  }), q(u2, () => {
    let e3 = Pe(k), [t3, i3] = Nt(e3.label);
    h2 = e3.ready, u2.sound = e3.ready, f2.text = O.touch ? t3.replace(/\s*[(（](?:key\s+)?B[)）]\s*$/u, ``) : t3, p2.text = i3, p2.shown = !!i3, m2.set(e3.value), d2?.parent && (d2.shown = !!i3, d2.parent.lay.justify = i3 ? `start` : `center`);
    let a3 = n2 && r2();
    if (a3 !== g2) {
      g2 = a3;
      for (let e4 of [f2, p2]) e4.style(a3 ? c2 : l2);
      n2 && (u2.lay.pad = a3 ? [o2(2), o2(20), o2(19), o2(16)] : [o2(4), o2(11), 0, o2(10)]);
    }
  }, a2), u2;
}
function $n(e2, t2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = (e3) => Z(i2, e3), s2 = t2.add(new P(i2, { dir: `row`, align: `center`, gap: o2(10), pad: [o2(2), 0, 0, 0] })), l2 = o2(O.dev === `tablet` ? 30 : 50), u2 = s2.add(new bn(i2, { w: l2, h: l2 }, ``)), d2 = s2.add(new N(i2, { shrink: 1 }, { px: Y(i2, O.dev === `tablet` ? 16 : 18), weight: 800, color: `#ffffff`, halo: j.navy900, stroke: 4, shadowY: 0 }));
  q(s2, () => {
    let e3 = k.sect, i3 = e3 ? c[e3] : void 0, a3 = r2() && !!i3;
    s2.shown = a3, t2.realm.badge && (t2.realm.badge.shown = !a3), a3 && e3 && i3 && (u2.shown = T(`sect/crest-${e3}`), u2.shown && u2.src(w(`sect/crest-${e3}`)), d2.text = `${A.sect(e3)} · ${he(`content.faction.${i3.faction}.name`, n[i3.faction])}`);
  }, a2);
}
function er(e2, t2, n2, r2, i2) {
  let a2 = O.narrow, o2 = e2.add(new P(t2, { dir: `row`, align: `center`, gap: 10, pad: [0, 26, 0, 0] }));
  o2.add(new At(t2, { shrink: 0 }, { size: O.short ? K(58) : a2 ? 40 : 48, icon: n2, glyph: true }));
  let s2 = o2.add(new P(t2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, w: 0 }));
  s2.add(new dt(t2, {}, { px: t2.fs(O.short ? `lg` : `xl`), weight: 800, color: I.title }, 1.2, 2, r2)), i2 && s2.add(new dt(t2, {}, { px: t2.fs(`xs`), weight: 600, color: I.sub }, 1.3, 2, i2));
}
function tr(e2, t2, n2, r2, i2, a2) {
  let o2 = t2.fs(O.short ? `xs` : `md`), s2 = e2.add(new P(t2, { dir: `row`, align: `start`, gap: 8 }));
  s2.add(new P(t2, { pad: [2, 0, 0, 0] })).add(new Kt(t2, n2, Math.round(o2 * 1.5))), s2.add(new dt(t2, { grow: 1, shrink: 1 }, { px: o2, weight: a2 ? 800 : 600, color: a2 ? I.down : I.body }, 1.4, 0, r2)).setWrap(i2 - Math.round(o2 * 1.5) - 8);
}
var nr = (e2, t2) => (t2.lay.grow = 1, e2.add(t2), O.short && t2.set({ dims: { h: K(38) }, px: Lt(t2.root, 15) }), t2);
function rr(e2) {
  let t2 = Be(`menhLuan`), n2 = t2 ? S(k.ml) : 0, r2 = vt(e2.scene, 320) - 28;
  z(e2.scene, R(e2), (e3, i2, a2) => {
    e3.lay.gap = 10, er(e3, a2, `menh-luan`, n2 ? E(`ui.ml.wornNamed`, { q: A.rarity(n2) }) : E(`ui.win.menhLuan`)), tr(e3, a2, `lotus`, E(`ui.ml.lockedSub`), r2), t2 ? nr(i2, new V(a2, {}, { size: O.ctl, variant: `line`, icon: `menh-luan`, text: E(`ui.char.openMl`) }, () => {
      Ce(`menhLuan`, true), ht();
    })) : (tr(e3, a2, `padlock`, E(`ui.ml.locked`, { level: A.level(54) }), r2, `need`), nr(i2, new V(a2, {}, { size: O.ctl, variant: `line`, icon: `lotus`, text: E(`ui.win.tuLuyen`) }, () => {
      Ee(`canhGioi`), ht();
    })));
  }, { width: 320 });
}
function ir(e2) {
  z(e2.scene, R(e2), (t2, n2, r2) => {
    t2.lay.gap = 10, er(t2, r2, `mac-ngoc-g1`, E(`ui.char.jadeSlot`)), tr(t2, r2, `lotus`, E(`ui.char.jadeSlotEmpty`), vt(e2.scene, 320) - 28);
  }, { width: 320 });
}
function ar(e2, t2, n2) {
  let r2 = n2.get(t2), i2 = E(`ui.char.emptySlot`, { slot: A.slot(t2) }), a2 = O.narrow;
  z(e2.scene, R(e2), (t3, n3, o2) => {
    if (t3.lay.gap = 10, er(t3, o2, r2 && tn(r2.it).icon || `robe`, i2), r2) {
      let e3 = t3.add(new P(o2, { dir: `row`, align: `center`, gap: 10 })), i3 = e3.add(new gn(o2, {}, { size: a2 ? 52 : 60, still: true }));
      i3.item = r2.it;
      let s2 = e3.add(new P(o2, { dir: `col`, gap: 4, grow: 1, shrink: 1, w: 0 })), c2 = m[r2.it.q ?? 0];
      s2.add(new dt(o2, {}, { px: o2.fs(O.short ? `xs` : `md`), weight: 800, color: c2 ? nt(c2.color, 72, j.navy900) : j.ink900 }, 1.2, 2, A.item(r2.it.id))), c2 && s2.add(new yt(o2, {}, { text: A.rarity(r2.it.q ?? 0), color: c2.color, solid: true }));
      let l2 = s2.add(new P(o2, { dir: `row`, align: `center`, gap: 4 }));
      l2.add(new Kt(o2, `crossed-swords`, a2 ? 18 : 22)), l2.add(new N(o2, {}, { px: o2.fs(O.short ? `xs` : `sm`), weight: 800, color: I.up }, E(`ui.char.powerGain`, { n: D(r2.gain) }))), nr(n3, new V(o2, {}, { size: O.ctl, variant: `gold`, icon: `robe`, text: E(`ui.item.equip`) }, () => {
        qt(r2.it), ht();
      }));
    } else tr(t3, o2, `present`, E(`ui.char.emptyHint`), vt(e2.scene, 320) - 28), nr(n3, new V(o2, {}, { size: O.ctl, variant: `line`, icon: `knapsack`, text: E(`ui.char.openBag`) }, () => {
      Ce(`inventory`, true), ht();
    }));
  }, { width: 320 });
}
var or = () => k.kyNgo?.met ?? {}, sr = () => new Set(k.kyNgo?.ripe ?? []);
function cr() {
  let e2 = or(), t2 = sr(), n2 = je(), r2 = (r3, i2) => t2.has(r3) && !e2[r3] ? 0 : e2[r3] ? 1 : n2 >= i2 ? 2 : 3;
  return [...ie].sort((e3, t3) => r2(e3.id, e3.vip) - r2(t3.id, t3.vip) || e3.vip - t3.vip || h[t3.id].tier - h[e3.id].tier);
}
var lr = () => ie.filter((e2) => or()[e2.id]).length, ur = (e2) => e2 < C[2] ? C[2] : e2 < C[3] ? C[3] : C[4], dr = () => {
  Re.topupTab = `vip`, Ce(`topup`, true);
}, fr = (e2) => Ge(h[e2].mods).join(` · `), pr = () => ({ bestiary: k.bestiary }), mr = f.filter((e2) => e2.stat === `dex`), hr = (e2) => mr.find((t2) => e2 < t2.at), gr = (e2) => mr.filter((t2) => e2 >= t2.at).at(-1)?.at ?? 0, _r = (e2) => Math.max(0, ((k.effects ?? []).find((e3) => e3.id === `theBachYeu`)?.ends ?? 0) - e2), vr = (e2) => (k.bestiary?.[e2] ?? 0) > 0, yr = (e2, t2) => t2.reduce((t3, n2) => t3 + se(e2, n2), 0), br = () => le.some((e2) => e2.mons.some(vr)), xr = (e2) => le.filter((t2) => !ue(e2, t2) && (t2.map === k.map || t2.mons.some(vr))), Sr = (e2) => {
  we.windows.character = false, Ie(e2);
}, Cr = () => {
  Ae(`card`);
}, wr = (e2) => le.find((t2) => t2.mons.includes(e2)).map, Tr = le[0].mons[0], Er = { head: 16.5, title: 14.3, sub: 12, sect: 17.8 };
function Dr(e2) {
  if (!qn() || O.dev === `phone`) return;
  let t2 = e2.root, n2 = (e3) => Y(t2, e3), r2 = (e3) => {
    e3 instanceof U && (e3.ti.style({ px: n2(Er.title), weight: 800 }), e3.sb?.style({ px: n2(Er.sub), weight: 500 })), e3 instanceof B && e3.title && e3.title.style({ px: n2(Er.head) });
    for (let t3 of e3.kids) r2(t3);
  };
  r2(e2);
}
var Or = { head: [23, 25], id: [49, 20, 15.6, 60], feat: [39, 21, 16.7, 55], feHead: [22, 30], trait: [20.5, 27, 16.3, 16.5, 17.5], swap: [130, 116, 31, 15.6, 22] }, kr = { head: [15, 19], id: [29, 12, 10, 38], feat: [25, 14, 10.5, 40], feHead: [15, 21], trait: [14, 19.5, 11.5, 11, 10.2], swap: [99, 81, 26, 10.5, 15], sp: { banner: 182, boxTop: 2, gap: 12, rowTop: [6.9, 4.7, 5.9], bullet: 0, marks: 14.2 } }, Ar = () => qn() ? O.dev === `phone` ? kr : Or : null;
function jr(e2, t2) {
  let n2 = e2.root, r2 = (e3) => Z(n2, e3), i2 = (e3) => Y(n2, e3);
  Xr(e2, i2(t2.feHead[0]), r2(t2.feHead[1]), false), t2.sp && O.dev === `phone` && (e2.rows.lay.pad = [r2(t2.sp.rowTop[1]), 0, 0, 0]);
  let a2 = (e3) => {
    if (e3 instanceof W && (e3.opts = { rowGap: 0 }), e3 instanceof Vt) {
      let [a3, o2] = e3.kids;
      a3 instanceof L && (a3.lay.w = a3.lay.h = r2(t2.feat[0]), a3.c.setAlpha(1));
      let [s2, c2] = o2.kids;
      s2.style({ px: i2(t2.feat[1]), weight: 800, color: I.title, ls: X(n2, i2(t2.feat[1])) }), c2.style({ px: i2(t2.feat[2]), weight: 500, ls: X(n2, i2(t2.feat[2])) }), e3.lay.minH = r2(t2.feat[3]);
    }
    for (let t3 of e3.kids) a2(t3);
  };
  a2(e2);
}
function Mr(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = O.narrow, o2 = Ar();
  o2 && O.dev === `phone` && t2.add(new Ir(e2));
  let s2 = O.dev === `phone` ? o2?.sp : void 0;
  s2 && (t2.lay.gap = 0);
  let l2 = t2.add(new P(r2, { dir: `col`, align: `stretch`, gap: s2 ? Z(r2, s2.gap) : o2 ? Z(r2, 12) : 12, grow: 1, ...s2 ? { pad: [Z(r2, s2.boxTop), 0, 0, 0] } : o2 && { pad: [Z(r2, 11), 0, 0, 0] } })), u2 = !o2 && O.narrow && !O.short, d2 = () => {
    let e3 = ve();
    return { bosses: k.record?.bosses ?? 0, pvp: k.record?.pvpKills ?? 0, tower: k.tower ?? { solo: 0, party: 0 }, titles: k.titles?.own?.length ?? 0, cos: e3 ? ae(e3) : 0, dao: k.dq?.vi ?? 0 };
  };
  H(l2, () => JSON.stringify([k.sect, k.origin, k.originPending, k.root, k.partner, Se.guild?.name, Se.guild?.emblem, !!k.dq?.vi, k.equipment ? Object.values(k.equipment).map((e3) => e3?.id) : null, u2 && [k.titles?.on, k.titles?.own?.length, lr(), Be(`kyNgo`)]]), () => {
    let t3 = k.sect, f2 = Se.guild, p2 = (e3) => Nr(r2, e3, o2);
    if (t3 && !o2) {
      let e3 = Br(r2, l2, t3);
      p2(a2 ? l2.add(new cn(r2, {}, 6, 6)) : e3.parent.parent.add(new P(r2, { dir: `col`, align: `stretch`, gap: 6, shrink: 0 })));
    }
    let m2 = O.dev === `tablet` && r2.scene.scale.height > r2.scene.scale.width;
    Vr(r2, l2, { sect: t3, origin: k.originPending ? void 0 : k.origin, root: k.root, guild: f2?.name, emblem: f2?.emblem, partner: k.partner }, { root: () => Ee(`linhCan`), guild: () => Ce(`guild`, true), partner: () => {
      Ne.view = `partner`, Ce(`companion`, true);
    } }, void 0, kt(2, true), o2 ? { z: o2, aside: t3 && O.dev !== `phone` && !m2 ? p2 : void 0, rowTop: s2?.rowTop[0] } : void 0), o2 && t3 && m2 && p2(l2.add(new cn(r2, {}, 6, 6)));
    let h2 = l2.add(new Bt(r2, {}, { ...d2(), columns: 3, onTitles: n2.onTitles, onCos: () => Ce(`avatar`, true) }));
    o2 && jr(h2, o2), q(h2, () => h2.setCounts(d2(), !!o2), i2), t3 && c[t3] && (o2 ? Fr(l2.add(new Vn(r2, {}, t3, { cols: 2, side: true, fit: Pr(r2, o2) })), o2) : Hr(r2, l2, t3)), l2.add(new Wt(r2, {}, k.equipment ?? {})), u2 && l2.add(new Rr(r2, zr(r2, e2.inner() - 100, n2.onTitles))), o2 || Dr(l2);
  }, i2);
}
function Nr(e2, t2, n2) {
  let r2 = (r3, i2, a2, o2) => {
    if (!n2) {
      let n3 = t2.add(new Ct(e2, {}, { text: r3, icon: i2, size: `sm` }, () => o2(n3)));
      return;
    }
    let s2 = (t3) => Z(e2, t3), c2 = t2.add(new V(e2, { shrink: 0 }, { variant: `line`, icon: i2, text: r3 }, () => o2(c2)));
    $(c2, { w: s2(n2.swap[a2]), h: s2(n2.swap[2]), px: Y(e2, n2.swap[3]), icon: s2(n2.swap[4]) });
  };
  r2(E(`ui.item.sectSwapTitle`), u[te]?.icon, 0, (t3) => Hn(e2.scene, R(t3))), r2(E(`ui.char.genderSwap`), u[re]?.icon, 1, (t3) => Wn(e2.scene, R(t3), re, (n3) => Un(e2.scene, R(t3), n3)));
}
function Pr(e2, t2) {
  let n2 = O.dev === `phone`, r2 = (t3) => Z(e2, t3);
  return { text: Y(e2, t2.trait[2]), head: Y(e2, t2.trait[0]), mark: Y(e2, t2.trait[3]), cycle: Y(e2, t2.trait[4]), ls: n2 ? 0 : X(e2, Y(e2, t2.trait[2])), ...n2 && { weight: 700 }, deep: { pad: n2 ? [r2(1.5), r2(5)] : [r2(4), r2(12)] } };
}
function Fr(e2, t2) {
  let n2 = O.dev === `phone` ? t2.sp : { rowTop: [0, 0, 7], bullet: 7, marks: 9 }, r2 = (t3) => Z(e2.root, t3), i2 = (a2) => {
    a2 instanceof B && a2.title && (Xr(a2, Y(e2.root, t2.trait[0]), r2(t2.trait[1]), false), n2 && (a2.rows.lay.pad = [r2(n2.rowTop[2]), 0, 0, 0], a2.rows.lay.gap = r2(n2.bullet)));
    for (let e3 of a2.kids) i2(e3);
  };
  i2(e2), n2 && (e2.lay.gap = (e2.lay.gap ?? 8) + r2(n2.marks));
}
var Ir = class extends P {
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
  constructor(e2) {
    let r2 = e2.root, i2 = (t2) => e2.crash(t2), a2 = (e3) => Z(r2, e3), o2 = (e3) => Y(r2, e3);
    super(r2, { h: a2(kr.sp?.banner ?? 162), shrink: 0 }), this.HB = a2(235), this.bg = this.add(new Ln(r2, { abs: { x: 0, y: 0 } })), this.bg.card = { r: 0, f: 0 }, this.bg.wash = true, this.bg.frame = () => ({ zoom: 1.5, at: [1, 0.25] }), this.heroBox = this.add(new P(r2, { abs: { x: 0, y: 0 } })), this.plate = this.add(new P(r2, { abs: { x: a2(15), y: a2(7.5) } }));
    let s2 = { color: `#ffffff`, halo: j.navy900, shadowY: 0 };
    this.text = this.add(new P(r2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: 0 })), this.nm = this.text.add(new N(r2, {}, { px: o2(24.5), weight: 900, stroke: 5, ...s2 })), this.rl = this.text.add(new N(r2, {}, { px: o2(13.5), weight: 800, stroke: 4, ...s2 }));
    let l2 = this.text.add(new P(r2, { dir: `row`, align: `center`, gap: a2(5), pad: [a2(4), 0, 0, 0] }));
    this.crest = l2.add(new bn(r2, { w: a2(42), h: a2(42) }, ``));
    let u2 = l2.add(new P(r2, { dir: `col`, align: `start`, gap: 0 }));
    this.sn = u2.add(new N(r2, {}, { px: o2(13.5), weight: 900, stroke: 5, ...s2 })), this.fac = u2.add(new P(r2, { dir: `row`, align: `center`, gap: a2(3) }));
    let d2 = this.fac.add(new P(r2, { w: a2(11), h: a2(11) })), f2;
    this.facL = this.fac.add(new N(r2, {}, { px: o2(10.5), weight: 800, color: j.jade700, halo: `#ffffff`, stroke: 3, shadowY: 0 })), this.role = this.fac.add(new N(r2, {}, { px: o2(10.5), weight: 800, color: j.navy900, halo: `#ffffff`, stroke: 3, shadowY: 0 })), this.btns = this.add(new P(r2, { abs: { r: a2(16), b: a2(10) }, dir: `row`, align: `center`, gap: a2(8) })), Nr(r2, this.btns, kr), q(this, () => {
      let e3 = k.sect, i3 = e3 ? c[e3] : void 0;
      this.bg.set(fe(Ve(`bg`), e3), e3 ? c[e3]?.colors.accent : void 0), this.nm.text = k.name ?? ``, this.rl.text = A.realmAt(k.realm ?? 0, k.layer ?? 1), this.btns.shown = !!e3, this.crest.shown = !!e3 && T(`sect/crest-${e3}`), e3 && this.crest.shown && this.crest.src(w(`sect/crest-${e3}`)), this.sn.text = e3 ? A.sect(e3) : ``, this.fac.shown = !!i3, f2 !== i3?.faction && (f2 = i3?.faction, d2.clear(), f2 && d2.add(new Dt(r2, {}, f2, a2(11)))), i3 && (this.facL.text = he(`content.faction.${i3.faction}.name`, n[i3.faction]), this.facL.style({ color: i3.faction === `chinh` ? j.jade700 : j.rose700 }), this.role.text = `· ${he(`content.sect.${e3}.role`, i3.role).split(` · `)[0]}`);
      let o3 = { ...He() }, s3 = JSON.stringify(o3), l3 = k.titles?.on ?? ``;
      t(() => {
        s3 !== this.sig && (this.sig = s3, this.setHero(o3)), l3 !== this.plateId && (this.plateId = l3, this.plate.clear(), l3 && this.plate.add(Dn(r2, {}, l3, a2(14), false)));
      });
    }, i2);
  }
  setHero(e2) {
    let t2 = this.hero;
    if (this.hero = this.heroBox.add(new jt(this.root, { abs: { x: 0, y: 0 } }, e2, this.HB, 0, void 0, { cosmeticsOnly: true, liveOnly: true })), t2) {
      let e3 = t2;
      this.hero.ready.then(() => e3.parent?.remove(e3), () => e3.parent?.remove(e3));
    }
    this.root.dirty();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = (e3) => Z(this.root, e3), a2 = this.HB;
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.heroBox.lay.abs = { x: i2(84) - a2 * 0.47, y: i2(107) - a2 * 0.433 };
    let o2 = n2 - i2(148), s2 = (e3) => Y(this.root, e3);
    if (Lr([this.nm], s2(24.5), o2), Lr([this.rl], s2(13.5), o2), Lr([this.sn], s2(13.5), o2 - i2(47)), this.fac.shown) {
      let e3 = o2 - i2(64), t3 = Lr([this.facL, this.role], s2(10.5), e3) <= e3 + 0.5;
      this.role.shown !== t3 && (this.role.shown = t3);
    }
    this.text.measure(), this.text.lay.abs = { x: Math.max(i2(140), Math.min(n2 - this.text.mw - i2(8), i2(238) - this.text.mw / 2)), y: i2(16) }, super.arrange(e2, t2, n2, r2);
  }
};
function Lr(e2, t2, n2) {
  let r2 = e2.reduce((e3, n3) => e3 + n3.boxW / n3.k * t2 / n3.fontPx, 0), i2 = r2 > n2 ? Math.max(0.7, n2 / r2) : 1, a2 = e2.reduce((e3, t3) => e3 + t3.boxW / t3.k, 0) > n2 + 0.5;
  for (let n3 of e2) Math.abs(n3.fontPx - t2 * i2) > (a2 ? 0.01 : 0.3) && n3.style({ px: t2 * i2 });
  return e2.reduce((e3, t3) => e3 + t3.boxW / t3.k, 0);
}
var Rr = class extends P {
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
function zr(e2, t2, n2) {
  let r2 = k.titles?.on, i2 = new B(e2, {}, { bare: true }), a2 = i2.rows.add(new Rt(e2, {}, 1, i2));
  return a2.add(new U(e2, {}, r2 ? { lead: new G(e2, {}, { size: 30, icon: `laurels`, tone: `gold` }), title: E(`ui.title.wearing`), subNode: Dn(e2, {}, r2, 30, false, t2), chevron: true } : { lead: new G(e2, {}, { size: 30, icon: `laurels` }), title: E(`ui.char.titles`), sub: E(`ui.title.count`, { n: (k.titles?.own ?? []).length, max: pn().length }), muted: true, chevron: true }, n2)), Be(`kyNgo`) && a2.add(new U(e2, {}, { lead: new G(e2, {}, { size: 30, icon: `ky-ngo` }), title: E(`ui.win.kyNgo`), value: `${lr()}/${ie.length}`, chevron: true }, () => Te(`book`))), i2;
}
function Br(e2, t2, r2, i2, a2) {
  let o2 = c[r2], s2 = o2?.colors.accent ?? j.sky700, l2 = O.narrow, u2 = t2.add(new P(e2, { dir: `row`, align: `center`, gap: a2 ? a2.gap : l2 ? 10 : 14 })), d2 = a2 ? a2.crest : l2 ? 52 : 68;
  T(`sect/crest-${r2}`) && u2.add(new bn(e2, { w: d2, h: d2 }, w(`sect/crest-${r2}`), { shadows: [[2, 3, rt(0.3)]] }));
  let f2 = u2.add(new P(e2, { dir: `col`, align: `stretch`, gap: 3, grow: 1, shrink: 1 }));
  f2.add(new J(e2, {}, { px: i2 ?? e2.fs(`xl`), weight: 800, color: nt(s2, 50, j.navy900) }, A.sect(r2), 1.2));
  let p2 = f2.add(new cn(e2, {}, 6, 2));
  if (!o2) return p2;
  let m2 = p2.add(new P(e2, { dir: `row`, align: `center`, gap: 4 }));
  return m2.add(new Dt(e2, {}, o2.faction, a2 ? Math.round(a2.sub * 1.1 / e2.k) : l2 ? 14 : 16)), m2.add(new N(e2, {}, { px: a2 ? a2.sub : e2.fs(`xs`), weight: 700, color: o2.faction === `chinh` ? j.jade700 : j.rose700 }, he(`content.faction.${o2.faction}.name`, n[o2.faction]))), p2.add(new J(e2, {}, { px: a2 ? a2.sub : e2.fs(`xs`), weight: 500, color: I.body }, he(`content.sect.${r2}.role`, o2.role), 1.25)), p2;
}
function Vr(e2, t2, n2, r2, l2, u2 = kt(2, true), d2) {
  let f2 = n2.sect && c[n2.sect]?.colors.accent || j.sky700, p2 = (t3) => Z(e2, t3), m2 = d2 ? p2(d2.z.id[0]) : O.narrow ? 30 : 36, h2 = d2 ? { minH: p2(d2.z.id[3]), pad: [0, 0] } : !O.narrow && !O.touch ? { minH: 0, pad: [4, 0] } : {}, g2 = t2.add(new B(e2, {}, { label: E(`ui.char.identity`), icon: `person`, tone: f2, bare: true, aside: !!d2?.aside }));
  d2 && g2.title?.style({ color: nt(f2, 22, j.navy800) }), d2 && (Xr(g2, Y(e2, d2.z.head[0]), p2(d2.z.head[1]), d2.line ?? false), d2.aside && g2.aside && (g2.aside.lay.gap = p2(8), d2.aside(g2.aside)), d2.rowTop && (g2.rows.lay.pad = [p2(d2.rowTop), 0, 0, 0]));
  let _2 = g2.rows.add(new Rt(e2, {}, u2, g2));
  if (d2 && (_2.noSep = true), n2.origin && _2.add(new U(e2, h2, { lead: new G(e2, {}, { size: m2, icon: Sn[n2.origin] }), title: A.origin(n2.origin), sub: E(`ui.create.step.origin`), wrap: true })), n2.root) {
    let t3 = n2.root, c2 = a(t3), u3 = i(t3), f3 = b(t3), g3 = new cn(e2, {}, d2 ? p2(2) : 6, 0);
    g3.add(new J(e2, {}, { px: d2 ? Y(e2, d2.z.id[2]) : e2.fs(`xs`), weight: 500, color: I.sub, ...d2 && { ls: X(e2, Y(e2, d2.z.id[2])) } }, E(`ui.char.rootLine`, { mark: A.mark(s(t3)), n: o(t3, c2) }), 1.25)), f3 && g3.add(new N(e2, {}, { px: d2 ? Y(e2, d2.z.id[2] * 0.8) : e2.fs(`sm`), weight: 700, color: j.gold500, ...d2 && { ls: 2.5 * X(e2, Y(e2, d2.z.id[2] * 0.8)) } }, `★`.repeat(f3))), _2.add(new U(e2, h2, { lead: new G(e2, {}, { size: m2, icon: xn[c2] }), title: Oe(t3), titleColor: u3.startsWith(`#`) ? nt(u3, 62, j.ink900) : void 0, subNode: g3, wrap: true, chevron: !!r2, tip: l2 ? () => [Oe(t3), l2()] : void 0 }, r2?.root));
  }
  if (_2.add(new U(e2, h2, { lead: n2.guild ? new zn(e2, {}, { emblem: n2.emblem, size: m2 }) : new G(e2, {}, { size: m2, icon: `pagoda` }), title: n2.guild || E(`ui.pmenu.noGuild`), sub: E(`ui.win.guild`), muted: !n2.guild, wrap: true, chevron: !!r2 }, r2?.guild)), (r2 || n2.partner) && _2.add(new U(e2, h2, { lead: new G(e2, {}, { size: m2, icon: `hearts`, tone: `gold` }), title: n2.partner || E(`ui.char.noPartner`), titleColor: n2.partner ? nt(j.pink600, 62, j.ink900) : void 0, sub: E(`ui.friend.bond`), muted: !n2.partner, wrap: true, chevron: !!r2 }, r2?.partner)), d2) for (let t3 of _2.kids) t3 instanceof U && (t3.ti.style({ px: Y(e2, d2.z.id[1]), weight: 800, ls: X(e2, Y(e2, d2.z.id[1])) }), t3.sb?.style({ px: Y(e2, d2.z.id[2]), weight: 500, ls: X(e2, Y(e2, d2.z.id[2])) }));
}
function Hr(e2, t2, n2) {
  if (!O.narrow || O.short) {
    t2.add(new Vn(e2, {}, n2, { cols: 2 }));
    return;
  }
  let r2 = t2.add(new P(e2, { dir: `col`, align: `stretch`, gap: 8 })), i2 = r2.add(new Ft(e2, {}, `row`, [1, 1], 12));
  for (let [t3, r3, a2, o2] of [[`ui.sectTraits.good`, `sparkles`, j.jade600, A.sectStrengths(n2)], [`ui.sectTraits.bad`, `bleeding-wound`, j.rose600, A.sectWeaknesses(n2)]]) {
    let s2 = i2.add(new B(e2, {}, { label: E(t3), icon: r3, tone: a2, bare: true })).rows.add(new U(e2, {}, { title: o2[0], wrap: true, chevron: true }, () => Ur(s2, n2)));
  }
  r2.add(new Vn(e2, {}, n2, { list: false }));
}
function Ur(e2, t2) {
  z(e2.scene, R(e2), (e3, n2, r2) => {
    e3.lay.gap = 10;
    let i2 = e3.add(new P(r2, { dir: `row`, align: `center`, gap: 10, pad: [0, 26, 0, 0] })), a2 = T(`sect/crest-${t2}`) ? new bn(r2, { w: K(48), h: K(48) }, w(`sect/crest-${t2}`)) : void 0;
    i2.add(new At(r2, { shrink: 0 }, { size: K(62), ...a2 ? { node: a2 } : { icon: `yin-yang` } })), i2.add(new J(r2, { grow: 1, shrink: 1, w: 0 }, { px: r2.fs(O.short ? `lg` : `xl`), weight: 800, color: I.title }, A.sect(t2), 1.2));
    let o2 = e3.add(new Ft(r2, {}, `row`, [1, 1], 8));
    for (let [e4, n3, i3, a3, s2] of [[`ui.sectTraits.good`, `sparkles`, j.jade600, [j.jade100, `#f2fbf5`], A.sectStrengths(t2)], [`ui.sectTraits.bad`, `bleeding-wound`, j.rose600, [j.rose100, `#fff5f5`], A.sectWeaknesses(t2)]]) {
      let t3 = o2.add(new M(r2, { dir: `col`, align: `stretch`, gap: 6, pad: [8, 8, 10, 8] }, `traits-${e4}`, { r: F.lg, fill: [[0, a3[0]], [1, a3[1]]] })), c2 = t3.add(new P(r2, { dir: `row`, align: `center`, justify: `center`, gap: 4 }));
      c2.add(new Kt(r2, n3, K(16))), c2.add(new N(r2, {}, { px: Lt(r2, 16), weight: 800, color: nt(i3, 80, j.navy900) }, E(e4))), c2.add(new Kt(r2, n3, K(16)));
      for (let e5 of s2) {
        let i4 = t3.add(new P(r2, { dir: `row`, align: `start`, gap: 6 }));
        i4.add(new P(r2, { pad: [2, 0, 0, 0] })).add(new Kt(r2, n3, K(14))), i4.add(new J(r2, { grow: 1, shrink: 1, w: 0 }, { px: Lt(r2, 13), weight: 600, color: I.title }, e5, 1.3));
      }
    }
    e3.add(new Vn(r2, {}, t2, { list: false }));
  }, { width: 420, place: `down` });
}
var Wr = { head: 21, coin: 30, coinN: 15.5, band: 12.5, help: 28, hGap: 13, cardH: 72, cardGap: [14, 6], cardR: 10, icon: 50, cPad: 14, cGap: 10, name: 15.5, val: 18.5, gain: 12.5, plus: 28, plusR: 12, sIcon: 25.5, sLbl: 17, sVal: 18.5, sRow: 30, sGap: 19, sCol: [17, 26], sTop: 11, tlIcon: 31.5, tlHead: 19.8, medal: 64, medalLbl: 17.5, tlTop: 8, fBtn: [105, 35, 14.6], fGold: [200, 43.5, 20.5, 26], fPlan: 14.5, pick: [37, 16.5], mGap: 8, dLeft: 11, fSave: [132, 35, 15.5], fPow: 17 }, Gr = { head: 12, coin: 22, coinN: 11, band: 10, help: 21.7, hGap: 7, cardH: 45.5, cardGap: [6, 4], cardR: 5, icon: 29, cPad: 8.3, cGap: 10.5, name: 10.5, val: 13.5, gain: 9, plus: 22, plusR: 7, sIcon: 13, sLbl: 10.5, sVal: 11, sRow: 17, sGap: 6, sCol: [5.4, 6], sTop: 6, tlIcon: 13.4, tlHead: 10.5, medal: 33, medalLbl: 10, tlTop: 5, fBtn: [80, 29, 11], fGold: [109, 29, 13.5, 15], fPlan: 8.5, pick: [28, 12.5], mGap: 5, dLeft: 0, fSave: [74, 29, 11], fPow: 11.5 }, Kr = { ...Wr, icon: 38, cPad: 8, cGap: 6, plus: 24, plusR: 6, mGap: 5, name: 14, val: 17, gain: 11, sIcon: 20, sLbl: 14, sVal: 16.5, sGap: 8, sCol: [6, 8] }, qr = { ...Kr, sIcon: 18, sLbl: 13, sVal: 15, sGap: 6, sCol: [4, 4] }, Q = () => qn() ? O.dev === `phone` ? Gr : O.dev === `tablet` ? _e.w > _e.max ? Kr : qr : Wr : null, Jr = class extends N {
  px0;
  fitKey = ``;
  short = ``;
  constructor(e2, t2, n2, r2 = ``) {
    super(e2, { shrink: 1, ...t2 }, n2, r2), this.px0 = n2.px ?? e2.fs(`md`);
  }
  arrange(e2, t2, n2, r2) {
    let i2 = `${Math.round(n2)}|${this.text}`;
    n2 > 0 && this.text && i2 !== this.fitKey && (this.fitKey = i2, this.style({ px: this.px0 }), ft(this, this.px0, n2, 0.75), this.short && this.text !== this.short && this.boxW / this.k > n2 + 0.5 && (this.text = this.short)), super.arrange(e2, t2, n2, r2);
  }
};
function $(e2, t2) {
  let n2 = e2.set.bind(e2);
  return e2.set = (r2) => (n2(r2), e2.lay.h = t2.h, e2), e2.set({ px: t2.px, dims: { minW: t2.w, h: t2.h }, ...t2.icon ? { iconSize: t2.icon } : {} }), t2.icon && (e2.icon.lay.w = e2.icon.lay.h = t2.icon), e2;
}
function Yr(e2, t2) {
  let n2 = Q();
  if (!n2) {
    Zr(e2, t2);
    return;
  }
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), s2 = (e3) => Z(r2, e3), c2 = s2(n2.medal), l2 = t2.add(new B(r2, { pad: [s2(n2.tlTop), 0, 0, 0] }, { label: E(`ui.win.tuLuyen`), icon: `lotus`, tone: j.jade500, bare: true }));
  Xr(l2, Y(r2, n2.tlHead), s2(n2.tlIcon));
  let u2 = l2.rows.add(new W(r2, {}, { cols: 5, gap: 4, rowGap: 8, width: () => l2.rows.w || t2.w || e2.inner() })), d2 = (e3, t3, i3, a2, o2, l3) => {
    let d3 = u2.add(new P(r2, { dir: `col`, align: `stretch`, gap: s2(2), pad: [s2(2), 0] })), f2 = d3.add(new P(r2, { dir: `row`, justify: `center` })).add(new P(r2, {}));
    f2.add(new G(r2, {}, { size: c2, icon: e3, iconSize: c2 * 0.72 })), o2 && (f2.add(new st(r2, { abs: { r: -2, y: -2 } })).count = true), a2 || f2.c.setAlpha(0.55), d3.add(new J(r2, {}, { px: Y(r2, n2.medalLbl), weight: 800, color: a2 ? I.title : I.off, align: `center`, ls: X(r2, Y(r2, n2.medalLbl)) }, t3, 1.2)), d3.onTap(a2 ? l3 : () => mt(d3.scene, R(d3), t3, i3)), i3 && Bn(d3, t3, i3);
  };
  H(u2, () => JSON.stringify([Zt(), ze(k, Me()), k.root, pe.locale]), () => {
    let e3 = ze(k, Me());
    for (let t4 of Zt()) d2(_n[t4.k], E(`ui.tl.tab.${t4.k}`), t4.sub, t4.open, t4.open && e3[t4.k] > 0, () => Ee(t4.k));
    let t3 = k.root;
    if (t3) {
      let e4 = a(t3);
      d2(xn[e4], E(`ui.tl.tab.linhCan`), `${Oe(t3)} · ${E(`ui.root.pure`)} ${Cn(o(t3, e4) / 100)} · ${E(`ui.char.rootTier`, { n: ee(t3, e4), max: y.length })}`, true, false, () => Ee(`linhCan`));
    }
  }, i2);
}
function Xr(e2, t2, n2, r2 = true) {
  let i2 = e2.title?.parent;
  if (e2.title?.style({ px: t2 }), !i2) return;
  let a2 = i2.kids[0];
  if (n2 !== void 0 && a2 instanceof L && (n2 ? a2.lay.w = a2.lay.h = n2 : a2.shown = false), !r2 && e2.title) {
    let t3 = i2.kids[i2.kids.indexOf(e2.title) + 1];
    t3 && t3 !== e2.aside && t3.c.setAlpha(0);
  }
}
function Zr(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = t2.add(new B(n2, {}, { label: E(`ui.win.tuLuyen`), icon: `lotus`, tone: j.jade500, bare: true })), c2 = i2.rows.add(new W(n2, {}, { cols: 2, gap: 12, rowGap: 12, width: () => i2.rows.w || t2.w || e2.inner() }));
  H(c2, () => JSON.stringify([Zt(), ze(k, Me())]), () => {
    let e3 = ze(k, Me());
    for (let t3 of Zt()) {
      let r3 = new G(n2, {}, { size: O.touch ? 44 : 52, icon: _n[t3.k], iconSize: O.touch ? 32 : 38 }), i3 = c2.add(new U(n2, { pad: [4, 0] }, { lead: r3, title: E(`ui.tl.tab.${t3.k}`), sub: t3.sub, wrap: true, chevron: t3.open, muted: !t3.open }, () => t3.open ? Ee(t3.k) : mt(i3.scene, R(i3), E(`ui.tl.tab.${t3.k}`), t3.sub)));
      t3.open && e3[t3.k] > 0 && (i3.trail.add(new st(n2, {})).count = true);
    }
    Dr(i2);
  }, r2);
  let l2 = i2.rows.add(new P(n2, { dir: `col`, align: `stretch` }));
  H(l2, () => JSON.stringify([k.root, pe.locale]), () => {
    let e3 = k.root;
    if (l2.shown = !!e3, !e3) return;
    let t3 = a(e3), r3 = ee(e3, t3), i3 = s(e3), c3 = O.touch ? 44 : 52, u2 = `${Oe(e3)} · ${E(`ui.root.pure`)} ${Cn(o(e3, t3) / 100)} · ${E(`ui.root.markTag`, { label: A.mark(i3) })} ${Cn(i3.chance * x(e3))}`, d2 = l2.add(new U(n2, { pad: [4, 0] }, { lead: new G(n2, {}, { size: c3, icon: xn[t3], iconSize: c3 * 0.72 }), title: E(`ui.tl.tab.linhCan`), sub: u2, wrap: true, chevron: true }, () => Ee(`linhCan`))).trail.add(new P(n2, { dir: `row`, align: `center`, gap: 10, pad: [0, 6, 0, 0] })), f2 = E(`ui.root.talents`, { name: E(`ui.rootTalent.${t3}`) });
    y.forEach((i4, a2) => {
      let o2 = d2.add(new P(n2, { dir: `row`, align: `center`, gap: 3 }));
      o2.add(new L(n2, 14, r3 > a2 ? `check-mark` : `padlock`)), o2.add(new N(n2, {}, { px: n2.fs(`sm`), weight: 700, color: r3 > a2 ? j.jade700 : j.ink500 }, E(`ui.root.tierAt`, { p: i4 }))), Bn(o2, `${f2} · ${E(`ui.root.tierAt`, { p: i4 })}`, qe(t3, a2, e3.variant));
    }), Dr(l2);
  }, r2);
}
function Qr(e2, t2, n2, r2) {
  let i2 = t2.root, a2 = (t3) => e2.crash(t3);
  ei(e2, t2.add(new P(i2, { dir: `row`, align: `center`, shrink: 0 })), n2);
  let o2 = Q();
  if (!O.narrow || o2) {
    r2 && t2.add(new P(i2, { grow: 1 }));
    let s2 = (r2 ?? t2).add(new P(i2, { grow: 1, shrink: 1, w: 0, dir: `row`, align: `center` })), c2 = o2 ? s2.add(new Jr(i2, { grow: 1, w: 0, pad: [0, 0, 0, Z(i2, O.dev === `phone` ? 4 : 5)] }, { px: Y(i2, o2.fPlan), weight: 500, color: I.body, ls: X(i2, Y(i2, o2.fPlan)) })) : s2.add(new J(i2, { grow: 1, shrink: 1 }, { px: i2.fs(`xs`), weight: 500, color: I.body }));
    O.dev !== `phone` && $r(e2, s2.add(new P(i2, { grow: 1, w: 0, dir: `row`, align: `center`, justify: `end` })), n2), q(c2, () => {
      let e3 = k.attrFree ?? 0;
      c2.shown = e3 > 0 && !n2.drafted, s2.shown = e3 > 0 || !(o2 && O.dev === `phone`), c2.text = E(`ui.char.planLine`, { plan: on(mn(e3, k.sect)) });
    }, a2);
  } else t2.add(new P(i2, { grow: 1 }));
  gi(e2, t2.add(new P(i2, { dir: `row`, align: `center`, gap: 8, shrink: 0 })), n2);
}
function $r(e2, n2, r2) {
  let i2 = n2.root, a2 = Q(), o2 = a2 ? Y(i2, a2.fPow) : i2.fs(`md`), s2 = n2.add(new Jr(i2, { grow: 1, w: 0 }, { px: o2, weight: 900, color: I.up, align: `right`, ...a2 && { ls: X(i2, o2) } }, ``));
  q(n2, () => {
    let e3 = r2.shown, i3 = r2.drafted ? t(() => hn(e3)?.dp ?? 0) : 0;
    s2.text = E(`ui.char.powerGain`, { n: D(i3) }), n2.shown = i3 > 0;
  }, (t2) => e2.crash(t2));
}
function ei(e2, t2, n2) {
  let r2 = t2.root, i2 = (t3) => e2.crash(t3), a2 = Q(), o2 = (e3) => a2 ? $(e3, { w: Z(r2, a2.fBtn[0]), h: Z(r2, a2.fBtn[1]), px: Y(r2, a2.fBtn[2]) }) : e3;
  H(t2, () => JSON.stringify([sn() > 0, !!vn(), !(k.attrFree ?? 0)]), () => {
    let e3 = !!a2 && O.dev === `phone` && !(k.attrFree ?? 0);
    if (t2.lay.grow = t2.lay.shrink = +!!e3, e3 ? t2.lay.w = 0 : delete t2.lay.w, t2.shown = sn() > 0, !t2.shown) return;
    let s2 = (t3) => (e3 && (t3.lay.grow = 1, t3.lay.shrink = 1, t3.lay.w = 0), t3);
    if (vn()) {
      let e4 = a2 ? (e5) => {
        c2.set({ variant: e5 ? `danger` : `line` }), e5 && mt(c2.scene, R(c2), E(`ui.char.washConfirm`));
      } : void 0, c2 = s2(o2(t2.add(new St(r2, {}, { size: O.ctl, variant: `line`, text: E(`ui.char.wash`), confirm: E(`ui.char.washConfirm`), armHint: e4 }, () => n2.wash()))));
      q(c2, () => c2.set({ busy: n2.washP.on }), i2);
    } else s2(o2(t2.add(new V(r2, {}, { size: O.ctl, variant: `line`, disabled: true, reason: Qt(), text: E(`ui.char.wash`) }))));
  }, i2);
}
function ti(e2, n2, i2) {
  let a2 = n2.root, o2 = (t2) => e2.crash(t2), s2 = O.narrow, c2 = O.short, l2 = (e3) => Math.round(e3 * ot() * ye() / a2.k), u2 = Q(), d2 = (e3) => Z(a2, e3), f2 = (e3) => Y(a2, e3), p2 = n2.add(new P(a2, { dir: `row`, align: `center`, gap: 8 }));
  p2.add(new N(a2, { grow: 1, shrink: 1 }, { px: u2 ? f2(u2.head) : a2.fs(c2 ? `x2` : `xl`), weight: 900, color: I.title }, E(`ui.char.potential`)));
  let m2 = u2 ? d2(u2.coin) : c2 ? l2(36) : s2 ? 32 : 36, h2 = p2.add(new P(a2, { dir: `row`, align: `center`, shrink: 0 })), g2 = h2.add(new M(a2, { minW: m2, h: m2, pad: [0, Math.round(m2 * 0.16)], shrink: 0, dir: `row`, align: `center`, justify: `center` }, `tn-coin`, { r: F.pill, fill: [[0, j.gold200], [0.55, j.gold400], [1, j.gold500]], border: [2, j.gold700], inset: [[2, `rgba(255,255,255,0.65)`]], drop: [[1.5, 3, rt(0.2)]] })), _2 = g2.add(new N(a2, {}, { px: u2 ? f2(u2.coinN) : c2 ? Math.round(m2 * 0.42) : a2.fs(`lg`), weight: 900, color: I.title }, `0`)), v2 = h2.add(new M(a2, { dir: `row`, align: `center`, pad: [3, 12, 3, Math.round(m2 * 0.3)], dx: -Math.round(m2 * 0.22) }, `tn-band`, { r: F.pill, fill: [[0, `#fff8e2`], [1, `#fde9b6`]], drop: [[1, 2, rt(0.08)]] })), y2 = v2.add(new P(a2, { dir: `col`, align: `start` }));
  y2.add(new N(a2, {}, { px: u2 ? f2(u2.band) : a2.fs(`md`), weight: 800, color: j.gold900 }, E(`ui.char.freePoints`).replace(/[:：]\s*$/u, ``)));
  let b2 = u2?.dLeft ? y2.add(new N(a2, {}, { px: f2(u2.dLeft), weight: 600, color: j.gold900 }, ``)) : null, x2 = u2 ? h2.add(new M(a2, { minW: m2, h: m2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `tn-coin0`, { r: F.pill, fill: `#d3d6de`, inset: [[1.5, `rgba(255,255,255,0.7)`]] })) : null;
  x2?.add(new N(a2, {}, { px: f2(u2.coinN), weight: 900, color: I.title }, `0`));
  let S2 = u2 ? h2.add(new M(a2, { dir: `row`, align: `center`, pad: [3, 12, 3, Math.round(m2 * 0.3)], dx: -Math.round(m2 * 0.22) }, `tn-band0`, { r: F.pill, fill: `#eff1f5` })) : null;
  if (S2?.add(new N(a2, {}, { px: f2(u2.band), weight: 800, color: `#5e667d` }, E(`ui.char.freePoints`).replace(/[:：]\s*$/u, ``))), h2.c.bringToTop(g2.c), x2 && h2.c.bringToTop(x2.c), p2.add(new xt(a2, u2 ? { w: d2(u2.help), h: d2(u2.help) } : c2 ? { w: l2(26), h: l2(26) } : s2 ? { w: 26, h: 26 } : { w: 28, h: 28 }, E(`ui.char.attrs`), [E(`ui.char.helpPoints`, { a: 4, b: 8 }), ...r.map((e3) => [Yt[e3], `${A.attr(e3)}${ge()}${A.attrDesc(e3)}`]), ...O.touch ? [] : [E(`ui.char.addFive`)], E(`ui.char.helpWash`)])), q(_2, () => {
    let e3 = k.attrFree ?? 0, t2 = i2.drafted, n3 = t2 ? `${D(e3 - t2)} / ${D(e3)}` : D(e3);
    if (_2.text = n3, b2 && (b2.shown = t2 > 0, b2.text = E(`ui.char.draftLeft`, { n: D(e3 - t2), m: D(t2) })), x2 && S2) {
      let e4 = !(k.attrFree ?? 0);
      x2.shown = S2.shown = e4, g2.shown = v2.shown = !e4;
    }
    let r2 = D(e3).length > 3;
    _2.style({ px: u2 ? f2(u2.coinN * (r2 ? 0.76 : 1)) : c2 ? Math.round(m2 * (r2 ? 0.34 : 0.42)) : a2.fs(r2 ? `md` : `lg`) });
  }, o2), ri(e2, n2, i2), u2) {
    ai(e2, n2, u2, i2);
    return;
  }
  let ee2 = n2.add(new B(a2, {}, { bare: true })), te2 = r.map((e3, t2) => {
    t2 && ee2.rows.add(new bt(a2));
    let n3 = ee2.rows.add(new P(a2, { dir: `row`, align: `center`, gap: 10, pad: [6, 0] }));
    n3.add(new L(a2, c2 ? l2(40) : s2 ? 36 : 44, Yt[e3]));
    let r2 = n3.add(new P(a2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }));
    r2.add(new N(a2, {}, { px: a2.fs(c2 ? `x2` : `md`), weight: 900, color: I.title }, A.attr(e3)));
    let o3 = r2.add(new J(a2, {}, { px: a2.fs(c2 ? `lg` : `xs`), weight: 600, color: I.sub }, ``, 1.25));
    n3.onTap(() => mt(n3.scene, R(n3), A.attr(e3), en(e3)));
    let u3 = s2 ? 92 : 104, d3 = n3.add(new P(a2, { dir: `col`, align: `center`, gap: 0, shrink: 0, w: u3 })), f3 = d3.add(new N(a2, {}, { px: a2.fs(c2 ? `x3` : `lg`), weight: 900, color: I.title }, `0`)), p3 = d3.add(new J(a2, { w: u3 }, { px: a2.fs(c2 ? `md` : `xs`), weight: 600, color: I.sub, align: `center` }, ``, 1.2)), m3 = n3.add(new V(a2, { shrink: 0 }, { size: c2 ? `lg` : O.ctl, round: true, variant: `line`, text: `−`, allowRapidTaps: true, ...c2 && { dims: { w: l2(36), h: l2(36) } } }, () => i2.sub(e3, ni(m3))));
    m3.label.style({ weight: 900, ...c2 && { px: a2.fs(`x3`) } });
    let h3 = n3.add(new Nn(a2, { shrink: 0 }, new V(a2, {}, { size: c2 ? `lg` : O.ctl, round: true, variant: `gold`, text: `+`, allowRapidTaps: true, ...c2 && { dims: { w: l2(36), h: l2(36) } } }, () => i2.add(e3, ni(g3))), true)), g3 = h3.child, _3 = () => {
      g3.label.style({ weight: 900, ...c2 && { px: a2.fs(`x3`) } });
    };
    return Mn(g3, `attrAdd`, () => e3 === un(k.sect) && !i2.drafted), _3(), { k: e3, value: f3, sub: p3, gain: o3, plus: g3, minus: m3, bk: h3, ink: _3 };
  });
  q(ee2, () => {
    k.stats, k.attrs, k.sect, pe.locale;
    let e3 = t(dn);
    for (let { k: t2, gain: n3 } of te2) {
      let r2 = e3.get(t2);
      n3.text = r2 ? `+1: ${r2.split(` · `).slice(0, 2).join(` · `)}` : A.attrDesc(t2);
    }
  }, o2);
  let re2 = -1;
  q(ee2, () => {
    let e3 = k.attrFree ?? 0, t2 = k.stats, n3 = k.sect && k.origin && k.attrs ? ne(k) : null, r2 = i2.shown, a3 = e3 - i2.drafted, o3 = i2.saveP.on, s3 = new Set(mn(a3, k.sect).map(([e4]) => e4)), c3 = e3 > re2;
    re2 = e3;
    for (let { k: l3, value: u3, sub: d3, plus: f3, minus: p3, bk: m3, ink: h3 } of te2) {
      let g3 = Math.round((t2?.attrs[l3] ?? 0) - (n3?.[l3] ?? 0)), _3 = k.attrs?.[l3] ?? 0, v3 = Math.round(t2?.attrs[l3] ?? 0), y3 = r2[l3] ?? 0;
      u3.text = y3 ? `${D(v3)} → ${D(v3 + y3)}` : D(v3), u3.style({ color: y3 ? I.up : I.title }), p3.shown = e3 > 0, p3.set({ disabled: !i2.draft[l3] || o3 }), d3.text = [_3 ? E(`ui.char.attrSpent`, { n: D(_3) }) : ``, g3 > 0 ? E(`ui.char.attrGear`, { n: D(g3) }) : ``].filter(Boolean).join(`
`), d3.shown = !!d3.text, m3.shown = e3 > 0, e3 > 0 && f3.set({ reason: () => nn(l3), disabled: a3 <= 0 || o3 });
      let b3 = a3 > 0 && s3.has(l3);
      f3.variant !== (b3 ? `gold` : `line`) && (f3.set({ variant: b3 ? `gold` : `line` }), h3()), m3.set(b3 && !i2.drafted), b3 && c3 && m3.pulse();
    }
  }, o2);
}
var ni = (e2) => !!e2.scene.input.activePointer.event?.shiftKey;
function ri(e2, t2, n2) {
  let r2 = t2.root, i2 = Q(), a2 = (e3) => Z(r2, e3), o2 = t2.add(new P(r2, { dir: `row`, align: `stretch`, gap: i2 ? a2(i2.cardGap[0]) : 8, pad: i2 ? [a2(i2.hGap * 0.6), 0, 0, 0] : [6, 0, 0, 0] })), s2 = i2 ? a2(i2.pick[0]) : O.touch ? 40 : 34, c2 = i2 ? Y(r2, i2.pick[1]) : r2.fs(`md`), l2 = (t3, l3, u2, d2) => {
    let f2 = o2.add(new M(r2, { grow: 1, w: 0, h: s2, dir: `row`, align: `center`, justify: `center`, gap: a2(6), pad: [0, a2(6)] }, ...Tn(false)));
    f2.add(new L(r2, i2 ? a2(i2.pick[1] * 1.35) : 22, l3));
    let p2 = f2.add(new N(r2, { shrink: 1 }, { px: c2, weight: 800, color: I.title, ls: X(r2, c2) }));
    f2.onTap(d2), q(f2, () => {
      f2.setSkin(...Tn(n2.pick === t3)), p2.text = E(u2);
    }, (t4) => e2.crash(t4));
  };
  l2(`manual`, `tap-hand`, `ui.char.manual`, () => n2.manual()), l2(`recommend`, `sparkles`, `ui.char.auto`, () => n2.recommend()), q(o2, () => {
    o2.shown = (k.attrFree ?? 0) > 0;
  }, (t3) => e2.crash(t3));
}
var ii = (e2) => ({ ...tt.white, r: e2 });
function ai(e2, n2, i2, a2) {
  let o2 = n2.root, s2 = (t2) => e2.crash(t2), c2 = (e3) => Z(o2, e3), l2 = (e3) => Y(o2, e3), u2 = O.dev === `phone`, d2 = n2.add(new W(o2, { pad: [c2(i2.hGap), 0, 0, 0] }, { cols: 2, gap: c2(i2.cardGap[0]), rowGap: c2(i2.cardGap[1]), width: () => n2.w || e2.inner() })), f2 = ii(c2(i2.cardR)), p2 = r.map((e3) => {
    let t2 = d2.add(new M(o2, { dir: `row`, align: `center`, gap: c2(i2.cGap), h: c2(i2.cardH), pad: [0, c2(i2.plusR), 0, c2(i2.cPad)] }, `attr-card-${c2(i2.cardR)}`, f2));
    t2.add(new L(o2, c2(i2.icon), Yt[e3]));
    let n3 = t2.add(new P(o2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1, w: 0 })), r2 = n3.add(new P(o2, { dir: `col`, align: `stretch` }));
    r2.add(new Jr(o2, {}, { px: l2(i2.name), weight: 800, color: I.title, ls: X(o2, l2(i2.name)) }, A.attr(e3)));
    let s3 = r2.add(new P(o2, { dir: `row`, align: `center`, gap: c2(4) })), u3 = s3.add(new N(o2, { shrink: 0 }, { px: l2(i2.val), weight: 900, color: I.title, ls: X(o2, l2(i2.val)) }, `0`)), p3 = s3.add(new Jr(o2, { grow: 1, w: 0 }, { px: l2(i2.val), weight: 900, color: I.up, ls: X(o2, l2(i2.val)) }, ``)), m3 = n3.add(new Jr(o2, {}, { px: l2(i2.gain), weight: 500, color: I.body, ls: X(o2, l2(i2.gain)) }, ``));
    t2.onTap(() => ci(t2, e3, a2));
    let h3 = t2.add(new V(o2, { abs: { r: 0, y: 0 } }, { size: O.ctl, round: true, variant: `line`, text: `−`, allowRapidTaps: true }, () => a2.sub(e3, ni(h3)))), g2 = t2.add(new Nn(o2, { abs: { r: 0, y: 0 } }, new V(o2, {}, { size: O.ctl, round: true, variant: `line`, text: `+`, allowRapidTaps: true }, () => a2.add(e3, ni(_2))), true)), _2 = g2.child;
    Mn(_2, `attrAdd`, () => e3 === un(k.sect) && !a2.drafted);
    let v2 = (e4, t3) => {
      $(e4, { w: c2(i2.plus), h: c2(i2.plus), px: l2(i2.val) }), e4.lay.w = c2(i2.plus), e4.label.style({ weight: 900, color: t3 ? `#ffffff` : j.navy900 });
    };
    return v2(_2, false), v2(h3, false), { k: e3, value: u3, after: p3, gain: m3, plus: _2, minus: h3, bk: g2, ink: v2, card: t2, mid: n3, top: r2 };
  }), m2 = Math.max(c2(i2.cardH), ...p2.map((e3) => (e3.mid.measure(), e3.mid.mh + c2(8))));
  for (let e3 of p2) {
    e3.card.lay.h = m2, e3.bk.measure(), e3.minus.measure();
    let t2 = (m2 - c2(i2.plus)) / 2 - m2 * 0.08, n3 = e3.bk.mw, r2 = c2(i2.mGap);
    e3.bk.lay.abs = { r: c2(i2.plusR), y: t2 }, e3.minus.lay.abs = { r: c2(i2.plusR) + n3 + r2, y: t2 }, e3.top.lay.pad = [0, n3 + r2 + e3.minus.mw, 0, 0];
  }
  q(d2, () => {
    k.stats, k.attrs, k.sect, pe.locale;
    let e3 = t(dn);
    for (let { k: t2, gain: n3 } of p2) {
      let r2 = e3.get(t2)?.split(` · `)[0] ?? ``;
      n3.text = r2 ? `+1: ${r2}` : `${E(`ui.pmenu.view`)} ›`, n3.short = r2;
    }
  }, s2);
  let h2 = -1;
  q(d2, () => {
    let e3 = k.attrFree ?? 0, t2 = k.stats, n3 = a2.shown, r2 = e3 - a2.drafted, o3 = a2.saveP.on, s3 = e3 > h2;
    h2 = e3, d2.lay.pad = [c2(e3 > 0 ? i2.cardGap[1] : i2.hGap), 0, 0, 0];
    let l3 = new Set(mn(r2, k.sect).map(([e4]) => e4)), f3 = un(k.sect);
    for (let { k: i3, value: c3, after: d3, plus: m3, minus: h3, bk: g2, ink: _2 } of p2) {
      let p3 = Math.round(t2?.attrs[i3] ?? 0), v2 = n3[i3] ?? 0;
      c3.text = D(p3), d3.text = v2 ? u2 ? `→ ${D(p3 + v2)}` : `→ ${D(p3 + v2)} (+${D(v2)})` : ``, d3.shown = v2 > 0, g2.shown = h3.shown = e3 > 0, e3 > 0 && m3.set({ reason: () => nn(i3), disabled: r2 <= 0 || o3 }), h3.set({ disabled: !a2.draft[i3] || o3 });
      let y2 = r2 > 0 && l3.has(i3);
      m3.variant !== (y2 ? `green` : `line`) && (m3.set({ variant: y2 ? `green` : `line` }), _2(m3, y2)), g2.set(r2 > 0 && !a2.drafted && i3 === f3), g2.on && s3 && g2.pulse();
    }
  }, s2);
}
var oi = { w: 316, medal: 67.5, name: 23, val: 27, gain: 16, icon: 21, lbl: 16.5, row: 27, indent: 0, right: 0, desc: 13.5, btn: [268, 39, 22.5], pad: [9, 15, 14, 21] }, si = { w: 343, medal: 49, name: 19, val: 20, gain: 13, icon: 14.5, lbl: 12, row: 16.6, indent: 15.5, right: 38, desc: 10, btn: [195, 30, 15], pad: [8, 15, 6, 15.5] };
function ci(e2, n2, r2) {
  let i2 = e2.root, a2 = O.dev === `phone` ? si : oi, o2 = a2 === si, s2 = (e3) => Z(i2, e3) * xe();
  z(e2.scene, R(e2), (e3, i3, s3) => {
    let c2 = (e4) => Z(s3, e4), l2 = (e4) => Kn(s3, e4);
    e3.lay.gap = 0;
    let u2 = e3.add(new P(s3, { dir: `row`, align: `center`, gap: c2(o2 ? 9 : 12), pad: [0, c2(30), c2(o2 ? 2 : 6), 0] }));
    u2.add(new At(s3, { shrink: 0 }, { size: c2(a2.medal), icon: Yt[n2] }));
    let d2 = u2.add(new P(s3, { dir: `col`, align: `start`, gap: 0, grow: 1, shrink: 1, w: 0 }));
    d2.add(new N(s3, {}, { px: l2(a2.name), weight: 900, color: I.title, ls: X(s3, l2(a2.name)) }, A.attr(n2)));
    let f2 = d2.add(new N(s3, {}, { px: l2(a2.val), weight: 900, color: I.title }, ``));
    e3.add(new N(s3, { pad: [c2(2), 0, c2(4), 0] }, { px: l2(a2.gain), weight: 900, color: I.up, ls: X(s3, l2(a2.gain)) }, `+1 ${A.attr(n2)}`));
    let p2 = e3.add(new P(s3, { dir: `col`, align: `stretch`, pad: [0, c2(a2.right), 0, c2(a2.indent)] })), m2 = e3.add(new J(s3, { pad: [c2(o2 ? 2 : 4), 0, 0, c2(a2.indent)] }, { px: l2(a2.desc), weight: 500, color: I.body }, ``, 1.25)), h2 = i3.add(new V(s3, {}, { size: O.ctl, variant: `green`, text: E(`ui.char.addAttr`, { name: A.attr(n2) }) }, () => r2.add(n2, ni(h2))));
    $(h2, { w: c2(a2.btn[0]), h: c2(a2.btn[1]), px: l2(a2.btn[2]) }), i3.lay.justify = `center`, q(e3, () => {
      f2.text = D(Math.round(k.stats?.attrs[n2] ?? 0)), h2.shown = (k.attrFree ?? 0) - r2.drafted > 0, m2.text = A.attrDesc(n2), p2.clear();
      let e4 = t(() => ln(n2)), i4 = [], u3 = (e5, t2, n3, r3) => {
        let u4 = p2.add(new P(s3, { dir: `row`, align: `center`, gap: c2(o2 ? 9 : 10), h: c2(a2.row) }));
        u4.add(e5), u4.add(new N(s3, { grow: 1, shrink: 1, w: 0 }, { px: l2(a2.lbl), weight: 600, color: I.sub, ls: X(s3, l2(a2.lbl)) }, t2)), n3 && u4.add(new N(s3, { shrink: 0 }, { px: l2(a2.lbl), weight: 500, color: I.sub }, `${n3} → `)), i4.push(u4.add(new N(s3, { shrink: 0 }, { px: l2(a2.lbl * 1.08), weight: 900, color: I.up }, r3)));
      };
      for (let t2 of e4?.rows ?? []) u3(new L(s3, c2(a2.icon), Jt[t2.key] ?? Yt[n2]), t2.label, typeof t2.o == `number` ? D(t2.o) : t2.o, typeof t2.v == `number` ? D(t2.v) : t2.v);
      e4 && e4.dp > 0 && u3(new Kt(s3, `crossed-swords`, c2(a2.icon)), E(`ui.power.title`), ``, `+${D(e4.dp)}`);
      let d3 = Math.max(0, ...i4.map((e5) => (e5.measure(), e5.mw)));
      for (let e5 of i4) e5.lay.w = d3;
    }, () => {
    });
  }, { width: s2(a2.w), tail: o2, cloud: false, pad: [s2(a2.pad[0]), s2(a2.pad[1]), s2(a2.pad[2]), s2(a2.pad[3])] });
}
function li(e2, t2, n2) {
  let r2 = Q(), i2 = (t3) => Z(e2, t3), a2 = r2 ? Math.min(6, r2.sGap / 2) : 6, o2 = t2.add(new P(e2, r2 ? { dir: `row`, align: `center`, gap: i2(a2), h: i2(r2.sRow), pad: [0, i2(r2.sCol[1]), 0, i2(r2.sCol[0])] } : { dir: `row`, align: `center`, gap: 6 }));
  o2.add(new L(e2, r2 ? i2(r2.sIcon) : 22, Jt[n2.key])), r2 && r2.sGap > 2 * a2 && o2.add(new P(e2, { w: i2(r2.sGap - 2 * a2), shrink: 0 })), o2.add(r2 ? new Jr(e2, { grow: 1, w: 0 }, { px: Y(e2, r2.sLbl), weight: 500, color: I.sub, ls: X(e2, Y(e2, r2.sLbl)) }, n2.label) : new N(e2, { grow: 1, shrink: 1 }, { px: e2.fs(`sm`), weight: 500, color: I.sub }, n2.label));
  let s2 = (e3) => typeof e3 == `number` ? D(e3) : e3, c2 = { px: r2 ? Y(e2, r2.sVal) : e2.fs(`md`), weight: 800, ...r2 && { ls: X(e2, Y(e2, r2.sVal)) } }, l2 = o2.add(new N(e2, { shrink: 0 }, { ...c2, color: n2.tone === `warn` ? I.warn : I.title })), u2 = o2.add(new N(e2, { shrink: 0, pad: [0, 0, 0, r2 ? Z(e2, 4) : 4] }, { ...c2, color: I.up }));
  return u2.shown = false, n2.title && (Bn(o2, n2.label, n2.title), r2 && (o2.tapFloor = false)), (e3, t3) => {
    l2.text = s2(t3 ? t3.o : e3.value), u2.text = t3 ? `→ ${s2(t3.v)}` : ``, u2.shown = !!t3;
  };
}
function ui(e2, n2, r2) {
  let i2 = e2.root, a2 = (t2) => e2.crash(t2), o2 = Q(), s2 = O.dev === `phone` || !!o2;
  o2 && (n2.lay.gap = 0), ti(e2, n2, r2);
  let l2 = n2.add(new P(i2, { dir: `col`, align: `stretch`, gap: s2 ? 0 : 12, pad: o2 ? [Z(i2, o2.sTop), 0, 0, 0] : s2 ? [4, 0, 4, 0] : [6, 0, 10, 0] })), u2 = () => an(k.stats, k.sect);
  H(l2, () => {
    let e3 = u2();
    return JSON.stringify(s2 ? e3.map(({ key: e4, label: t2, title: n3, tone: r3 }) => [e4, t2, n3, r3]) : e3);
  }, () => {
    let d2 = u2();
    l2.shown = d2.length > 0;
    let f2 = [`maxHp`, c[k.sect]?.dmgType === `phys` ? `patk` : `matk`, `def`, `crit`], p2 = f2.flatMap((e3) => d2.filter((t2) => t2.key === e3)), m2 = d2.filter((e3) => !f2.includes(e3.key));
    for (let c2 of s2 ? [true] : [true, false]) {
      let h2 = l2.add(new W(i2, {}, { ...s2 ? { cols: 2 } : { min: 100, fit: true, even: true }, gap: o2 ? Z(i2, o2.cardGap[0]) : s2 ? 16 : 12, rowGap: o2 ? 0 : s2 ? 6 : c2 ? 12 : 8, width: () => l2.w || n2.w || e2.inner(), stretch: s2 })), g2 = [`maxHp`, `def`, `maxMp`, `crit`, `res`, `critDmg`, f2[1], `dodge`], _2 = (e3) => {
        let t2 = g2.indexOf(e3 ?? ``);
        return t2 < 0 ? 99 : t2;
      }, v2 = s2 ? o2 && O.dev !== `phone` ? [...d2].sort((e3, t2) => _2(e3.key) - _2(t2.key)) : [...p2, ...m2] : c2 ? p2 : m2;
      if (s2) {
        let e3 = new Map(v2.map((e4) => [e4.key, li(i2, h2, e4)]));
        q(h2, () => {
          let n3 = u2(), i3 = r2.shown, a3 = new Map(Object.keys(i3).length ? (t(() => hn(i3))?.rows ?? []).map((e4) => [e4.key, e4]) : []);
          for (let t2 of n3) e3.get(t2.key)?.(t2, a3.get(t2.key));
        }, a2);
        continue;
      }
      let y2 = 100;
      for (let e3 of v2) {
        let t2 = h2.add(new P(i2, { dir: `row`, align: `center`, gap: 6 })), n3 = c2 ? 32 : 24;
        t2.add(new L(i2, n3, Jt[e3.key]));
        let r3 = t2.add(new P(i2, { dir: `col`, shrink: 1, gap: 1, align: `stretch` })), a3 = r3.add(new N(i2, {}, { px: i2.fs(c2 ? `xl` : `md`), weight: c2 ? 800 : 700, color: e3.tone === `warn` ? I.warn : I.title }, typeof e3.value == `number` ? D(e3.value) : e3.value));
        a3.measure(), y2 = Math.max(y2, n3 + 6 + Math.ceil(a3.mw) + 2);
        let o3 = r3.add(new J(i2, {}, { px: i2.fs(`xs`), weight: 500, color: I.sub }, e3.label));
        if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(e3.label)) {
          let t3 = o3.fontCtx(), r4 = Math.max(...e3.label.split(/\s+/u).map((e4) => t3.measureText(e4).width));
          y2 = Math.max(y2, n3 + 6 + Math.ceil(r4 / i2.k) + 2);
        }
        e3.title && Bn(t2, e3.label, e3.title);
      }
      s2 || (h2.opts = { min: y2 }), c2 && !s2 && l2.add(new M(i2, { h: 1 }, `attr-summary-line`, { r: 0, fill: j.sky200 }));
    }
  }, a2), O.dev === `phone` && o2 && $r(e2, n2.add(new P(i2, { dir: `row`, align: `center`, justify: `end`, pad: [Z(i2, 3), Z(i2, o2.sCol[1]), 0, 0] })), r2), Yr(e2, n2);
}
function di(e2, t2, n2) {
  let r2 = t2.add(new V(t2.root, {}, { size: O.ctl, variant: `line`, icon: `cycle`, text: E(`ui.gearSet.title`) }, () => z(e2.scene, R(r2), (t3, r3, i3) => {
    let a2 = mi();
    if (a2) {
      let e3 = t3.add(new P(i3, { dir: `row`, align: `center`, gap: Z(i3, a2.medalGap), pad: [0, 30, 0, 0] }));
      e3.add(new At(i3, { shrink: 0 }, { size: Z(i3, a2.medal), icon: `cycle` })), e3.add(new N(i3, {}, { px: Kn(i3, a2.title), weight: 900, color: I.title }, E(`ui.gearSet.title`)));
    } else t3.add(new N(i3, { pad: [0, 24, 0, 0] }, { px: i3.fs(`lg`), weight: 700, color: I.title }, E(`ui.gearSet.title`)));
    hi(e2, t3, r3, n2);
  }, { width: O.narrow ? 440 : 540, ...mi() && { cloud: false } }))), i2 = Q();
  return i2 && $(r2, { w: Z(r2.root, i2.fBtn[0]), h: Z(r2.root, i2.fBtn[1]), px: Y(r2.root, i2.fBtn[2]) }), q(r2, () => r2.set({ text: E(`ui.gearSet.title`) }), (t3) => e2.crash(t3)), r2;
}
var fi = { medal: 56, medalGap: 12, title: 27, cardH: 50, cardGap: 11, cardIcon: 25, name: 18, sub: 13.5, cell: 64, cellGap: 19, btn: [131, 35, 19], btnGap: 22 }, pi = { medal: 43, medalGap: 9, title: 20, cardH: 34, cardGap: 6, cardIcon: 16, name: 12, sub: 11, cell: 47, cellGap: 8, btn: [119, 30, 16], btnGap: 23 }, mi = () => qn() ? O.dev === `phone` ? pi : fi : null;
function hi(e2, t2, n2, r2) {
  let i2 = t2.root, a2 = (t3) => e2.crash(t3), o2 = mi(), s2 = (e3) => Z(i2, e3), c2 = (e3) => Kn(i2, e3), u2 = (e3) => {
    let t3 = k.gearSets?.[e3];
    return Object.fromEntries(In.flatMap((e4) => t3?.[e4] ? [[e4, t3[e4]]] : []));
  }, d2 = (e3) => Object.keys(e3).length > 0 && In.every((t3) => !e3[t3] || k.equipment?.[t3]?.uid === e3[t3]), f2 = Math.max(0, (k.gearSets ?? []).findIndex((e3, t3) => d2(u2(t3)))), m2 = t2.add(new P(i2, { dir: `col`, align: `stretch` })), h2 = m2.add(new W(i2, o2 ? { pad: [s2(6), 0, 0, 0] } : {}, { cols: 3, gap: o2 ? s2(o2.cardGap) : O.narrow ? 6 : 10, width: () => m2.w || 412 })), g2 = () => {
    h2.clear();
    for (let e3 = 0; e3 < 3; e3++) {
      let t3 = u2(e3), n3 = Object.keys(t3).length, r3 = d2(t3), [a3, l2] = Tn(e3 === f2), p2 = o2 ? s2(o2.cardIcon) : 24, m3 = h2.add(new M(i2, { dir: `row`, align: `center`, gap: o2 ? s2(o2.cardIcon * 0.45) : 8, pad: o2 ? [0, s2(8), 0, s2(o2.cardIcon * 0.5)] : O.narrow ? [6, 6] : [8, 10], minH: o2 ? s2(o2.cardH) : O.touch ? 44 : 50 }, a3, l2));
      r3 ? m3.add(new M(i2, { w: p2, h: p2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `gs-on`, { r: F.pill, fill: j.jade500, drop: [[1, 0, rt(0.2)]] })).add(new L(i2, Math.round(p2 * 0.58), `check-mark`, `#ffffff`)) : n3 ? m3.add(new L(i2, p2, `cycle`)) : m3.add(new M(i2, { w: p2 * 0.92, h: p2 * 0.92, shrink: 0 }, `gs-empty`, { r: F.pill, fill: [[0, `#ffffff`], [1, j.sky200]], border: [1.5, `#b4bccd`] }));
      let g3 = m3.add(new P(i2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
      g3.add(new N(i2, {}, { px: o2 ? c2(o2.name) : i2.fs(`sm`), weight: 800, color: I.title }, E(`ui.gearSet.name`, { n: e3 + 1 }))), g3.add(new J(i2, {}, { px: o2 ? c2(o2.sub) : i2.fs(`xs`), weight: 500, color: I.body }, r3 ? E(`ui.gearSet.wearing`) : n3 ? E(`ui.gearSet.count`, { n: n3 }) : E(`ui.gearSet.empty`), 1.2)), m3.onTap(() => {
        f2 !== e3 && (f2 = e3, x2());
      });
    }
  }, y2 = m2.add(new P(i2, { dir: `col`, align: `stretch`, gap: 8, pad: o2 ? [s2(o2.cellGap), 0, s2(4), 0] : [8, 0, 0, 0] })), b2 = n2.add(new P(i2, { dir: `row`, align: `center`, justify: o2 ? `center` : `end`, gap: o2 ? s2(o2.btnGap) : 8, grow: 1 })), x2 = () => {
    y2.clear(), b2.clear(), g2();
    let e3 = f2, t3 = u2(e3), n3 = Object.keys(t3).length, h3 = d2(t3), x3 = h3 ? E(`ui.gearSet.wearing`) : n3 ? E(`ui.gearSet.count`, { n: n3 }) : `${E(`ui.gearSet.empty`)} · ${E(`ui.gearSet.emptySub`)}`;
    o2 ? n3 || y2.add(new J(i2, {}, { px: c2(o2.sub), weight: 500, color: I.body, align: `center` }, E(`ui.gearSet.emptySub`))) : y2.add(new J(i2, {}, { px: i2.fs(`sm`), weight: n3 ? 700 : 500, color: h3 ? j.jade700 : j.ink700 }, x3));
    let S2 = o2 ? s2(o2.cell) : O.touch ? 44 : 56, ee2 = o2 ? s2(Math.min(10, o2.cellGap)) : 8, te2 = y2.add(new W(i2, {}, { cols: In.length / 2, gap: ee2, rowGap: ee2, width: () => m2.w || 412, stretch: false })), ne2 = v(k), re2 = [...Object.values(k.equipment ?? {}), ...k.inventory ?? []];
    for (let e4 of In) {
      let n4 = t3[e4], r3 = n4 ? re2.find((e5) => e5?.uid === n4) ?? null : null, a3 = te2.add(new P(i2, { dir: `row`, align: `center`, justify: `center` })), s3 = !n4 && !l(e4, ne2, k.legacyGearSlots) ? A.slotLock(e4) : void 0, c3 = a3.add(new gn(i2, {}, { size: S2, ...o2 ? { k: 1 } : {}, compare: false, still: !r3 && !s3, emptyLock: s3, placeholder: A.slot(e4), ghost: e4 === `weapon` ? p[k.sect]?.icon : _[e4].icon }));
      c3.item = r3, n4 && !r3 && Bn(c3, A.slot(e4), E(`ui.gearSet.missingItem`));
    }
    let C2 = b2.add(n3 ? new St(i2, {}, { size: O.ctl, variant: `line`, text: E(`ui.gearSet.save`), confirm: E(`ui.gearSet.overwrite`, { name: E(`ui.gearSet.name`, { n: e3 + 1 }) }) }, () => r2.gearSave(e3)) : new V(i2, {}, { size: O.ctl, variant: `gold`, skin: En, ink: j.ink900, text: E(`ui.gearSet.save`) }, () => r2.gearSave(e3)));
    if (o2 && $(C2, { w: s2(o2.btn[0]), h: s2(o2.btn[1]), px: c2(o2.btn[2]) }), q(C2, () => C2.set({ busy: r2.gearP.at(`save:${e3}`), disabled: r2.gearP.on && !r2.gearP.at(`save:${e3}`) }), a2), n3 && !h3) {
      let t4 = b2.add(new V(i2, {}, { size: O.ctl, variant: `gold`, skin: En, ink: j.ink900, dims: O.narrow ? void 0 : { minW: 120 }, text: E(`ui.gearSet.use`) }, () => r2.gearUse(e3)));
      o2 && $(t4, { w: s2(o2.btn[0]), h: s2(o2.btn[1]), px: c2(o2.btn[2]) }), q(t4, () => t4.set({ busy: r2.gearP.at(`use:${e3}`), disabled: r2.gearP.on && !r2.gearP.at(`use:${e3}`) }), a2);
    }
  };
  H(y2, () => JSON.stringify([k.gearSets, k.equipment, k.inventory, k.realm, k.layer, k.legacyGearSlots]), x2, a2);
}
function gi(e2, t2, n2) {
  let r2 = t2.root, i2 = (t3) => e2.crash(t3), a2 = Q(), o2 = (e3) => a2 ? $(e3, { w: Z(r2, a2.fGold[0]), h: Z(r2, a2.fGold[1]), px: Y(r2, a2.fGold[2]), icon: Z(r2, a2.fGold[3]) }) : e3, s2 = (e3) => a2 ? $(e3, { w: Z(r2, a2.fSave[0]), h: Z(r2, a2.fSave[1]), px: Y(r2, a2.fSave[2]) }) : e3;
  H(t2, () => JSON.stringify([n2.drafted > 0, (k.attrFree ?? 0) > 0, k.sect, Pe(k).ready]), () => {
    let e3 = k.attrFree ?? 0, c2 = !!a2 && O.dev === `phone` && e3 === 0;
    if (n2.drafted > 0) {
      let e4 = s2(t2.add(new V(r2, {}, { size: O.ctl, variant: `line`, text: E(`ui.char.discard`) }, () => n2.discard()))), a3 = t2.add(new Nn(r2, {}, new V(r2, {}, { size: O.ctl, variant: `gold`, skin: En, ink: j.ink900, text: E(`ui.gearSet.save`) }, () => n2.save()))), o3 = Mn(s2(a3.child), `attrSave`, () => !n2.saveP.on);
      a3.set(true), a3.pulse(), q(o3, () => {
        let t3 = n2.saveP.on;
        o3.set({ busy: t3 }), e4.set({ disabled: t3 });
      }, i2);
    } else if (e3 === 0 && Pe(k).ready) {
      let e4 = t2.add(new Nn(r2, { shrink: 0 }, new V(r2, {}, { size: O.ctl, variant: `gold`, skin: En, ink: j.ink900, icon: `lotus`, text: E(`ui.bt.go`) }, () => Ee(`canhGioi`))));
      o2(e4.child), c2 && $(e4.child, { w: Z(r2, 131), h: Z(r2, a2.fGold[1]), px: Y(r2, 11), icon: Z(r2, 16) }), e4.set(true), e4.pulse();
    } else e3 === 0 && !O.narrow && t2.add(new Tt(r2, {}, { text: E(`ui.char.noPoints`), ready: () => false }, () => {
    }));
  }, i2);
}
function _i(e2, t2, n2) {
  z(e2.scene, R(e2.foot), (r2, i2, a2) => {
    Ut(r2, a2, vt(e2.scene, 340) - 28, { icon: `sparkles` }, E(`ui.char.draftAsk`, { n: D(t2.drafted) }));
    let { acts: o2 } = Gt(i2, a2, void 0, null);
    o2.add(new V(a2, {}, { size: O.ctl, variant: `line`, text: E(`ui.char.discard`) }, () => {
      ht(), t2.discard(), n2();
    })), o2.add(new V(a2, {}, { size: O.ctl, variant: `gold`, text: E(`ui.gearSet.save`) }, () => {
      ht(), t2.save(), n2();
    }));
  }, { width: 340, place: `center`, cloud: false });
}
var vi = { r: F.md, fill: j.gold100 }, yi = { ...tt.white, r: F.lg }, bi = 505;
function xi(e2, t2) {
  let n2 = e2.root;
  H(t2, () => JSON.stringify([k.kyNgo, Re.wallet.topupVnd]), () => {
    let r2 = je(), i2 = or(), a2 = sr(), o2 = cr(), s2 = !O.short && T(Si), c2 = E(`ui.kyNgo.count`, { n: lr(), max: ie.length });
    s2 && (t2.lay.gap = Z(n2, O.dev === `phone` ? 6 : 4));
    let l2 = O.dev === `phone`, u2 = t2.add(s2 ? new Ci(n2, Z(n2, l2 ? 77 : 88), Z(n2, l2 ? 10 : 18), Z(n2, l2 ? 12 : 13)) : new P(n2, { dir: `row`, align: `center`, justify: `between`, gap: 6 }));
    if (s2) {
      let e3 = Y(n2, l2 ? 15 : 23);
      u2.count = [u2.add(new N(n2, { shrink: 1 }, { px: e3, weight: 900, color: `#ffffff`, halo: j.navy900, stroke: l2 ? 3.5 : 4.5, shadowY: 1 }, c2)), e3], u2.add(new P(n2, { grow: 1 }));
    } else u2.add(new N(n2, { shrink: 1 }, { px: n2.fs(`lg`), weight: 700, color: I.title }, c2));
    let d2 = u2.add(new P(n2, { dir: `row`, align: `center`, gap: 6, ...s2 ? { pad: [0, Z(n2, l2 ? 8 : 12), 0, 0] } : {} }));
    if (r2 < C[4]) {
      let e3 = d2.add(new V(n2, {}, { size: O.row, variant: `line`, icon: `vip-crown`, text: E(`ui.kyNgo.goVip`, { n: ur(r2) }) }, dr));
      s2 && $(e3, { w: 0, h: Z(n2, l2 ? 26 : 30), px: Y(n2, l2 ? 11 : 16), icon: Z(n2, l2 ? 15 : 20) });
    }
    d2.add(new It(n2, {}, E(`ui.kyNgo.tab.book`), [[`sparkles`, E(`ui.kyNgo.rule1`)], [`vip-crown`, E(`ui.kyNgo.ruleVip`, { a: C[2], b: C[3], c: C[4] })], [`scroll-unfurled`, E(`ui.kyNgo.rule2`)], [`envelope`, E(`ui.kyNgo.rule3`)]], s2 ? Z(n2, l2 ? 22 : 30) : void 0));
    let f2 = O.dev === `phone`, p2 = (r3, i3) => {
      let a3 = r3.add(new W(n2, {}, { min: 260, gap: 16, rowGap: s2 ? Z(n2, l2 ? 4 : 0) : 12, width: () => t2.w || e2.inner() }));
      return !f2 && i3 % 2 && (a3.opts = { span: (e3) => e3 === a3.kids[a3.kids.length - 1] ? 2 : 1 }), a3;
    }, m2 = (e3, t3) => {
      let r3 = e3.title?.parent;
      if (!r3) return;
      r3.lay.pad = [Z(n2, l2 ? 4 : 3), 0, Z(n2, 1), 0];
      let i3 = r3.add(Ot(n2, Z(n2, l2 ? 9 : 10), t3));
      r3.kids.unshift(r3.kids.pop()), r3.c.moveTo(i3.c, 0);
    }, h2 = o2.filter((e3) => i2[e3.id] || a2.has(e3.id) || r2 >= e3.vip);
    for (let [e3, r3, a3] of [[E(`ui.kyNgo.metHead`), h2.filter((e4) => i2[e4.id]), j.jade500], [E(`ui.kyNgo.waitHead`), h2.filter((e4) => !i2[e4.id]), j.navy800]]) {
      if (!r3.length) continue;
      let i3 = t2.add(new B(n2, {}, { label: e3, bare: true }));
      if (s2) {
        Xr(i3, Y(n2, l2 ? 14 : 18), void 0, false), i3.title?.style({ color: I.title });
        let e4 = i3.title?.parent;
        e4 && (e4.kids[0].shown = false), m2(i3, l2 ? void 0 : a3);
      }
      let o3 = p2(i3.rows, r3.length);
      for (let e4 of r3) g2(o3, e4.id);
    }
    for (let e3 of [...new Set(o2.filter((e4) => !h2.includes(e4)).map((e4) => e4.vip))].sort((e4, t3) => e4 - t3)) {
      let r3 = t2.add(new B(n2, {}, { label: E(`ui.kyNgo.needVip`, { n: e3 }), icon: `padlock`, tone: s2 ? `#dde2ea` : j.gold500, bare: true }));
      s2 && (Xr(r3, Y(n2, l2 ? 14 : 17), Z(n2, l2 ? 14 : 20)), r3.title?.style({ color: I.title }), m2(r3, l2 ? void 0 : j.navy800));
      let i3 = o2.filter((t3) => !h2.includes(t3) && t3.vip === e3), a3 = p2(r3.rows, i3.length);
      for (let e4 of i3) g2(a3, e4.id);
    }
    function g2(r3, o3) {
      let s3 = ie.find((e3) => e3.id === o3), c3 = !!i2[o3], l3 = !c3 && a2.has(o3), u3 = r3.add(new wi(n2));
      O.short || (u3.lay.pad = [0, 4], u3.body.lay.gap = f2 ? 0 : -Z(n2, 3));
      let d3 = !O.short, p3 = f2 && !d3 ? u3.body.add(new cn(n2, {}, 8, 4, `between`)) : u3.center(), m3 = t2.w || e2.inner(), h3 = Math.max(1, Math.floor((m3 + 16) / 276)), g3 = (m3 - 16 * (h3 - 1)) / h3 - 8, _2 = p3.add(Dn(n2, {}, o3, d3 ? Z(n2, f2 ? 25 : 30) : O.touch ? 34 : 36, !c3 && !l3, f2 ? Math.min(e2.inner() - 16, g3) : 284));
      f2 && h3 > 1 && (_2.measure(), _2.mw > g3 + 0.5 && (r3.opts = { cols: 1 }));
      let v2 = f2 && !d3 ? p3 : u3.center();
      (c3 || l3) && v2.add(new N(n2, f2 && !d3 ? { w: 96 } : {}, { px: d3 ? Y(n2, f2 ? 10 : 14.6) : n2.fs(`xs`), weight: d3 ? f2 ? 600 : 800 : 700, color: c3 ? j.jade700 : j.blue500, align: f2 && !d3 ? `right` : `center` }, c3 ? E(`ui.kyNgo.metOn`, { date: me(i2[o3]) }) : E(`ui.kyNgo.ripe`, { n: s3.vip }))), f2 && (u3.tapFloor = false), u3.onTap(() => {
        let e3 = z(n2.scene, R(u3), (e4, t3, n3) => Ei(e4, t3, n3, o3), { width: bi, bleed: true, cloud: false, place: O.dev === `phone` ? `down` : `side` });
        An(u3, e3, (e4) => u3.sel(e4));
      });
    }
  }, (t3) => e2.crash(t3));
}
var Si = `art/win-kyNgo-book`, Ci = class extends P {
  art;
  bl;
  br;
  count;
  fk = ``;
  constructor(e2, t2, n2 = 0, r2 = 0) {
    super(e2, { h: t2, dir: `row`, align: `end`, pad: [0, r2, 10, 12 + n2] }), this.bl = n2, this.br = r2, this.art = this.add(new _t(e2, { abs: { x: 0, y: 0 } }, w(Si), { focus: [0.5, 0.45] }));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = n2 + this.bl + this.br;
    if (this.art.lay.w = i2, this.art.lay.h = r2, this.art.measure(), this.count) {
      let [e3, t3] = this.count, r3 = this.kids.reduce((t4, n3) => n3 === e3 || n3 === this.art || !n3.shown ? t4 : (n3.measure(), t4 + n3.mw), 0), i3 = `${e3.text}|${Math.round(n2 - r3)}`;
      i3 !== this.fk && (this.fk = i3, e3.style({ px: t3 }), ft(e3, t3, n2 - 12 - r3, 0.75));
    }
    super.arrange(e2 - this.bl, t2, i2, r2);
  }
}, wi = class extends M {
  body;
  constructor(e2) {
    super(e2, { dir: `col`, align: `stretch`, justify: `end`, pad: [6, 4] }, ``, null), this.body = this.add(new P(e2, { dir: `col`, align: `stretch`, gap: 3 }));
  }
  center() {
    return this.body.add(new Ti(this.root, { dir: `row`, justify: `center`, align: `center` }));
  }
  sel(e2) {
    this.setSkin(e2 ? `ky-sel` : ``, e2 ? vi : null);
  }
}, Ti = class extends P {
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.kids.filter((e3) => e3.shown && !e3.lay.abs), a2 = i2.reduce((e3, t3) => e3 + t3.w, 0) + (this.lay.gap ?? 0) * Math.max(0, i2.length - 1);
    if (a2 <= n2 + 0.5) return;
    let o2 = (n2 - a2) / 2;
    for (let e3 of i2) e3.arrange(o2, e3.y, e3.w, e3.h), o2 += e3.w + (this.lay.gap ?? 0);
  }
};
function Ei(e2, t2, n2, r2) {
  let i2 = ie.find((e3) => e3.id === r2), a2 = or(), o2 = sr(), s2 = je(), c2 = !a2[r2] && s2 < i2.vip, l2 = O.narrow, u2 = vt(n2.scene, bi), d2 = (e3, t3) => l2 ? t3 : e3, f2 = a2[r2] ? E(`ui.kyNgo.metOn`, { date: me(a2[r2]) }) : c2 && o2.has(r2) ? E(`ui.kyNgo.ripe`, { n: i2.vip }) : c2 ? E(`ui.kyNgo.needVipLong`, { n: i2.vip }) : E(`ui.kyNgo.notYet`);
  e2.lay.gap = 10, e2.lay.pad = [12, 14, 4, 14];
  let p2 = e2.add(new P(n2, { dir: `row`, align: `center`, gap: 12, pad: [0, 28, 0, 4] })), m2 = Z(n2, d2(109, 81)), g2 = i2.mon?.[0];
  p2.add(new At(n2, { shrink: 0 }, g2 && T(Je(g2)) ? { size: m2, node: new bn(n2, { w: m2 * 0.78, h: m2 * 0.78 }, w(Je(g2)), { pos: [0.5, 0.6] }) } : { size: m2, icon: `lotus`, glyph: true }));
  let _2 = p2.add(new P(n2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, w: 0 }));
  _2.add(new J(n2, {}, { px: Y(n2, d2(28, 17)), weight: 800, color: I.title }, A.title(r2), 1.2)), _2.add(new J(n2, {}, { px: Y(n2, d2(19.5, 12)), weight: 700, color: a2[r2] ? I.up : I.off }, f2, 1.25));
  let v2 = Z(n2, d2(84, 62)), y2 = e2.add(new P(n2, { w: u2 - 28, h: v2, shrink: 0, dir: `row`, align: `center`, justify: `center` }));
  y2.add(new pt(n2, { abs: { x: 0, y: 0 }, w: u2 - 28, h: v2 }, (e3, t3, n3, r3) => {
    e3.save(), e3.translate(n3 / 2, r3 * 0.5), e3.scale(1, r3 * 0.6 / (n3 * 0.5));
    let i3 = e3.createRadialGradient(0, 0, 0, 0, 0, n3 * 0.5);
    i3.addColorStop(0, at(j.gold200, 1)), i3.addColorStop(0.38, at(j.gold100, 0.9)), i3.addColorStop(0.66, at(j.sky300, 0.45)), i3.addColorStop(1, at(j.sky300, 0)), e3.fillStyle = i3, e3.fillRect(-n3 / 2, -n3 / 2, n3, n3), e3.restore();
  })).update(`1`), y2.add(Dn(n2, {}, r2, Z(n2, d2(60, 43)), !a2[r2] && !o2.has(r2), u2 - 48)), e2.add(new P(n2, { dir: `row`, justify: `center`, pad: [0, 10] })).add(new J(n2, { maxW: u2 - 48 }, { px: Y(n2, d2(18, 12)), weight: 600, color: I.body, italic: true, align: `center` }, A.titleDesc(r2), 1.35));
  let b2 = Object.entries(h[r2]?.mods ?? {}).filter(([, e3]) => e3);
  if (b2.length) {
    let t3 = e2.add(new P(n2, { dir: `row`, justify: `center`, pad: [0, 10] })).add(new cn(n2, { maxW: u2 - 40 }, 10, 8, `center`));
    for (let [e3, r3] of b2) {
      let i3 = t3.add(new M(n2, { dir: `row`, align: `center`, gap: 6, pad: [0, 12, 0, 8], h: Z(n2, d2(41, 36)) }, `ky-stat-w`, yi));
      i3.add(new Kt(n2, Jt[e3] ?? `sparkles`, Z(n2, d2(27, 22)))), i3.add(new N(n2, {}, { px: Y(n2, d2(18, 12.5)), weight: 700, color: I.sub }, We(e3))), i3.add(new N(n2, {}, { px: Y(n2, d2(19, 13.5)), weight: 800, color: I.up }, Ke(e3, r3)));
    }
  }
  let x2 = () => {
    l2 && e2.add(new M(n2, { h: 1, pad: 0 }, `ky-pop-rule`, { r: 0, fill: `#e3e7ef` }));
  };
  x2();
  let S2 = Z(n2, d2(111, 72)), ee2 = e2.add(new P(n2, { dir: `row`, justify: `center` })).add(new wn(n2, { gap: Z(n2, d2(24, 14)) }, i2.reward, S2, { exact: true })), te2 = [...(i2.reward.items ?? []).map((e3) => e3.qty > 1 ? `×${D(e3.qty)}` : `×1`), ...i2.reward.khoa ? [De(i2.reward.khoa)] : [], ...i2.reward.tuVi ? [De(i2.reward.tuVi)] : [], ...i2.reward.linhThach ? [De(i2.reward.linhThach)] : []];
  ee2.cells.forEach((e3, t3) => {
    let r3 = e3.kids.find((e4) => e4 instanceof gt);
    r3 && te2[t3] && (r3.count = ``, e3.add(new N(n2, { abs: { r: Math.round(S2 * 0.06), b: Math.round(S2 * 0.02) } }, { px: Y(n2, d2(24, 14)), weight: 900, color: `#ffffff`, halo: j.navy900, stroke: 3.5, shadowY: 1 }, te2[t3])));
  }), a2[r2] && x2(), a2[r2] && e2.add(new P(n2, { dir: `row`, justify: `center` })).add(new J(n2, {}, { px: Y(n2, d2(21, 14.5)), weight: 800, color: I.up, align: `center` }, E(`ui.kyNgo.gotMail`), 1.3)), c2 && (t2.add(new P(n2, { grow: 1 })), t2.add(new V(n2, {}, { size: O.ctl, variant: `gold`, icon: `vip-crown`, text: E(`ui.kyNgo.goVip`, { n: i2.vip }), dims: { h: Z(n2, d2(50, 40)), minW: Math.round(u2 * 0.7) } }, () => {
    ht(), dr();
  })), t2.add(new P(n2, { grow: 1 })));
}
var Di = () => {
  let e2 = pr();
  return le.map((t2) => t2.mons.map((t3) => `${+vr(t3)}${se(e2, t3)}`).join(``)).join(`|`);
};
function Oi(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = O.narrow, o2 = (e3) => {
    ht(), Sr(e3);
  }, s2 = t2.add(new P(r2, { dir: `col`, align: `stretch`, gap: 6 }));
  H(s2, () => JSON.stringify([Di(), Math.ceil(_r(ke.sec) / 864e5)]), () => {
    let e3 = pr(), t3 = ce(e3), n3 = hr(t3), i3 = gr(t3), o3 = _r(ke.sec), c3 = !O.short, l3 = O.dev === `phone`, u2 = (e4) => Z(r2, e4), d2 = (e4) => Y(r2, e4);
    if (c3 && T(ki)) {
      let e4 = s2.add(new Ai(r2, u2(l3 ? 77 : 94), u2(l3 ? 10 : 18), u2(l3 ? 12 : 13))), a3 = u2(l3 ? 33 : 47), c4 = new P(r2, { dir: `col`, align: `center` });
      ft(c4.add(new N(r2, {}, { px: d2(l3 ? 14 : 22), weight: 900, color: I.title }, D(t3))), d2(l3 ? 14 : 22), a3 * 0.74, 0.6), e4.add(new At(r2, { shrink: 0 }, { size: a3, node: c4, face: `gold` })), e4.add(new N(r2, { shrink: 1 }, { px: d2(l3 ? 15 : 23), weight: 900, color: `#ffffff`, halo: j.navy900, stroke: l3 ? 3.5 : 4.5, shadowY: 1 }, E(`ui.dex.total`, { n: t3, max: de }))), e4.add(new It(r2, {}, E(`ui.kyNgo.tab.dex`), [[`crossed-swords`, E(`ui.dex.hint`)], [`present`, E(`ui.dex.pageGift`, { n: 10 })], [`card-bachyeu-7`, E(`ui.dex.cardRule`)]], u2(l3 ? 20 : 27)));
      let f3 = l3 ? s2.add(new P(r2, { dir: `row`, justify: `end` })) : e4;
      if (l3 || e4.add(new P(r2, { grow: 1 })), o3 > 0 ? f3.add(new yt(r2, {}, { text: E(`ui.dex.card`, { n: Math.ceil(o3 / 864e5) }), tone: `success`, icon: `card-bachyeu-7` })) : $(f3.add(new V(r2, {}, { size: O.ctl, variant: `line`, icon: `card-bachyeu-7`, text: E(`ui.dex.buyCard`) }, Cr)), { w: u2(l3 ? 130 : 161), h: u2(l3 ? 22 : 34), px: d2(l3 ? 11 : 15), icon: u2(l3 ? 15 : 22) }), !br()) return;
      if (!n3) {
        s2.add(new N(r2, {}, { px: d2(l3 ? 12 : 14), weight: 800, color: I.up }, E(`ui.dex.allTitles`)));
        return;
      }
      let p3 = new N(r2, { shrink: 0 }, { px: d2(l3 ? 12 : 14), weight: 800, color: I.title }, E(`ui.dex.nextAt`, { title: A.title(n3.id), n: D(n3.at) })), m3 = l3 || O.touch;
      m3 && s2.add(p3);
      let g3 = s2.add(new P(r2, { dir: `row`, align: `center`, gap: u2(l3 ? 5 : 6) }));
      m3 || g3.add(p3);
      for (let [e5, t4] of Object.entries(h[n3.id]?.mods ?? {}).filter(([, e6]) => e6)) g3.add(new M(r2, { dir: `row`, align: `center`, h: u2(l3 ? 16 : 25), pad: [0, u2(l3 ? 5 : 6)], shrink: 0 }, `dex-mod-chip`, { r: F.md, fill: [[0, `#e6f6e3`], [1, `#f2faef`]], border: [1, `#d3e2d4`] })).add(new N(r2, {}, { px: d2(l3 ? 10 : 12.5), weight: 800, color: I.up }, `${We(e5)} ${Ke(e5, t4)}`));
      g3.add(new P(r2, { grow: 1 })), g3.add(new jn(r2, { w: u2(l3 ? 97 : 91), shrink: 1, minW: u2(24) }, u2(l3 ? 7 : 11))).value = (t3 - i3) / Math.max(1, n3.at - i3);
      let _3 = g3.add(new P(r2, { dir: `row`, align: `center`, shrink: 0 }));
      _3.add(new N(r2, {}, { px: d2(l3 ? 11 : 14), weight: 800, color: it(t3, n3.at, false) }, D(t3))), _3.add(new N(r2, {}, { px: d2(l3 ? 11 : 14), weight: 800, color: I.sub }, `/${D(n3.at)}`));
      return;
    }
    let f2 = s2.add(new P(r2, { dir: `row`, align: `center`, gap: c3 ? u2(l3 ? 9 : 14) : a2 ? 8 : 12 })), p2 = c3 ? u2(l3 ? 41.5 : 64) : a2 ? 58 : 72, m2 = new P(r2, { dir: `col`, align: `center`, gap: -2 });
    m2.add(new L(r2, Math.round(p2 * 0.4), `star-formation`)), ft(m2.add(new N(r2, {}, { px: Math.round(p2 * 0.3), weight: 900, color: I.title }, D(t3))), Math.round(p2 * 0.3), p2 * 0.72, 0.6), f2.add(new At(r2, {}, { size: p2, node: m2, face: `gold` }));
    let g2 = f2.add(new P(r2, { dir: `col`, align: `stretch`, gap: c3 ? u2(l3 ? 4 : 6) : 6, grow: 1, shrink: 1, w: 0 })), _2 = g2.add(new P(r2, { dir: `row`, align: `center`, gap: 8 }));
    if (_2.add(new N(r2, { shrink: 1 }, { px: c3 ? d2(l3 ? 12 : 19) : Lt(r2, a2 ? 19 : 28), weight: 800, color: I.title }, E(`ui.dex.total`, { n: t3, max: de }))), _2.add(new It(r2, {}, E(`ui.kyNgo.tab.dex`), [[`crossed-swords`, E(`ui.dex.hint`)], [`present`, E(`ui.dex.pageGift`, { n: 10 })], [`card-bachyeu-7`, E(`ui.dex.cardRule`)]], c3 ? u2(l3 ? 17 : 27) : a2 ? 24 : 28)), _2.add(new P(r2, { grow: 1 })), o3 > 0) _2.add(new yt(r2, {}, { text: E(`ui.dex.card`, { n: Math.ceil(o3 / 864e5) }), tone: `success`, icon: `card-bachyeu-7` }));
    else {
      let e4 = _2.add(new V(r2, {}, { size: O.ctl, variant: `line`, icon: `card-bachyeu-7`, text: E(`ui.dex.buyCard`) }, Cr));
      c3 && $(e4, { w: u2(l3 ? 133 : 205), h: u2(l3 ? 20.5 : 30), px: d2(l3 ? 11 : 16.7), icon: u2(l3 ? 14.5 : 20) });
    }
    if (!n3) {
      g2.add(new N(r2, {}, { px: r2.fs(`sm`), weight: 700, color: I.up }, E(`ui.dex.allTitles`)));
      return;
    }
    let v2 = g2.add(new P(r2, { dir: `row`, align: `center`, gap: 10 }));
    v2.add(new jn(r2, { grow: 1, shrink: 1, w: 0 }, a2 ? 12 : 16)).value = (t3 - i3) / Math.max(1, n3.at - i3);
    let y2 = v2.add(Pn(r2, { gap: 2, shrink: 0 }));
    y2.add(new N(r2, {}, { px: Lt(r2, a2 ? 11.5 : 17), weight: 800, color: I.title }, `${A.title(n3.id)} · ${D(n3.at)} ★`)), y2.add(new N(r2, {}, { px: Lt(r2, a2 ? 11 : 13), weight: 700, color: I.up }, fr(n3.id)));
  }, i2);
  let c2 = t2.add(new P(r2, { dir: `col`, align: `stretch`, gap: 10 })), l2 = false;
  H(c2, () => JSON.stringify([Di(), k.map, n2.view]), () => {
    if (!br()) {
      if (!O.short) {
        let n4 = O.dev === `phone`, i4 = (e3) => Z(r2, e3), a3 = (e3) => Y(r2, e3), s4 = 0, l3 = (e3) => {
          let t3 = Math.max(1, Math.floor(e3) - 24);
          t3 !== s4 && (s4 = t3, Et(d3, t3), Et(f3, t3));
        }, u3 = c2.add(new kn(r2, { dir: `col`, align: `center`, gap: i4(n4 ? 6 : 8), pad: [i4(n4 ? 40 : 34), 12, 12, 12] }, l3));
        u3.add(new L(r2, i4(n4 ? 165 : 210), `bach-yeu`));
        let d3 = u3.add(new dt(r2, {}, { px: a3(n4 ? 20 : 28), weight: 900, color: I.title, align: `center` }, 1.2, 0, E(`ui.dex.emptyTitle`))), f3 = u3.add(new dt(r2, {}, { px: a3(n4 ? 11.5 : 17), weight: 700, color: I.sub, align: `center` }, 1.35, 0, E(`ui.dex.emptyHint`)));
        l3(t2.w || e2.inner()), Fe(Tr) && u3.add(new V(r2, { dy: i4(n4 ? 10 : 8) }, { size: `lg`, variant: `gold`, icon: `crossed-swords`, text: E(`ui.dex.hunt`), dims: { h: i4(n4 ? 40 : 46), minW: i4(n4 ? 160 : 180) } }, () => o2(Tr)));
        return;
      }
      let n3 = c2.add(new wt(r2, {}, { icon: `bach-yeu`, title: E(`ui.dex.emptyTitle`), hint: E(`ui.dex.emptyHint`) }));
      Fe(Tr) && n3.act.add(new V(r2, {}, { size: O.ctl, variant: `gold`, icon: `crossed-swords`, text: E(`ui.dex.hunt`) }, () => o2(Tr)));
      return;
    }
    let i3 = pr(), s3 = xr(i3), u2 = n2.view ?? (s3.length ? `todo` : `all`), d2 = u2 === `all` ? le : s3, f2 = !O.short, p2 = O.dev === `phone`, m2 = (e3) => Z(r2, e3), h2 = (e3) => Y(r2, e3);
    c2.add(new Mt(r2, {}, [[`todo`, E(`ui.dex.view.todo`), `stars-stack`], [`all`, E(`ui.dex.view.all`), `checklist`]], u2, (e3) => {
      n2.view = e3;
    }, { size: a2 ? `md` : `lg` })), d2.length || c2.add(new wt(r2, {}, { icon: `bach-yeu`, title: E(`ui.dex.todoDone`) })).act.add(new V(r2, {}, { size: O.ctl, variant: `line`, icon: `open-book`, text: E(`ui.dex.seeAll`) }, () => {
      n2.view = `all`;
    }));
    let g2 = () => t2.w || e2.inner(), _2 = c2.add(new W(r2, {}, { ...f2 && p2 ? { cols: 1 } : { min: 260 }, gap: a2 ? 10 : 16, rowGap: f2 ? m2(p2 ? 6 : 12) : a2 ? 12 : 16, stretch: !!(f2 && p2), width: g2 })), v2 = null;
    for (let e3 of d2) {
      let t3 = ue(i3, e3), n3 = _2.add(new P(r2, { dir: `col`, align: `stretch`, gap: 6 }));
      e3.map === k.map && (v2 = n3);
      let s4 = n3.add(new ji(r2, e3.map, f2 ? m2(p2 ? 20 : 28.5) : a2 ? 40 : 46)).add(new P(r2, { dir: `row`, align: `center`, gap: 6, grow: 1, pad: [0, 4, 0, 10] }));
      e3.map === k.map && s4.add(new L(r2, a2 ? 18 : 20, `compass`)), s4.add(new dt(r2, { shrink: 1 }, { px: f2 ? h2(p2 ? 14 : 20) : Lt(r2, a2 ? 15 : 22), weight: 800, color: `#ffffff`, halo: j.navy900, stroke: 4, shadowY: 0 }, 1.1, 1, A.map(e3.map))), s4.add(new P(r2, { grow: 1 })), s4.add(new N(r2, { shrink: 0 }, { px: f2 ? h2(p2 ? 13 : 18) : Lt(r2, a2 ? 13 : 19), weight: 800, color: `#ffffff`, halo: j.navy900, stroke: 3.5, shadowY: 0 }, `${D(yr(i3, e3.mons))}/${D(e3.mons.length * 3)} ★`));
      let c3 = s4.add(new At(r2, { shrink: 0 }, { size: f2 ? m2(p2 ? 22 : 30) : a2 ? 34 : 40, icon: `present`, ...t3 ? { done: true } : { lock: true } }));
      Bn(c3, t3 ? E(`ui.dex.pageDone`) : E(`ui.dex.pageGift`, { n: 10 }));
      let l3 = O.short ? Math.min(132, Math.ceil(Math.max(0, ...e3.mons.flatMap((e4) => (vr(e4) ? A.monster(e4) : E(`ui.dex.unseen`)).split(/\s+/u).map((e5) => ut(`800 ${r2.fs(`sm`)}px ${Ye}`, e5)))) * 0.75) + 6) : 0, u3 = n3.add(new W(r2, { pad: [0, 2] }, f2 && p2 ? { cols: Math.max(3, e3.mons.length), gap: m2(6), rowGap: m2(6), stretch: true } : f2 ? { cols: Math.max(3, e3.mons.length), gap: m2(4), rowGap: m2(4), stretch: true } : { min: Math.max(a2 ? 74 : 84, l3), gap: a2 ? 6 : 8, stretch: false }));
      for (let t4 of e3.mons) {
        let n4 = vr(t4), a3 = n4 ? A.monster(t4) : E(`ui.dex.unseen`), s5 = (e4) => Mi(e4, t4, n4, o2);
        if (f2 && p2) {
          u3.add(new On(r2, {}, { mob: t4, name: a3, stars: se(i3, t4), seen: n4, mau: true, faceW: m2(e3.mons.length > 3 ? 74 : 89), cut: [m2(37), h2(11), h2(10)] }, s5));
          continue;
        }
        u3.add(new On(r2, {}, { mob: t4, name: a3, stars: se(i3, t4), seen: n4, mau: true, ...f2 ? { cut: [m2(48), h2(15), h2(13)] } : {} }, s5));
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
var ki = `art/win-kyNgo-dex`, Ai = class extends P {
  art;
  bl;
  br;
  constructor(e2, t2, n2, r2) {
    super(e2, { h: t2, dir: `row`, align: `center`, gap: Z(e2, O.dev === `phone` ? 5 : 9), pad: [t2 * 0.52, r2 + Z(e2, 8), Z(e2, 6), n2 + Z(e2, O.dev === `phone` ? 4 : 12)] }), this.bl = n2, this.br = r2, this.art = this.add(new _t(e2, { abs: { x: 0, y: 0 } }, w(ki), { focus: [0.5, 0.4] }));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = n2 + this.bl + this.br;
    this.art.lay.w = i2, this.art.lay.h = r2, this.art.measure(), super.arrange(e2 - this.bl, t2, i2, r2);
  }
}, ji = class extends P {
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, h: n2 });
    let r2 = T(`map/${t2}`) ? w(`map/${t2}`) : ``;
    this.add(new yn(e2, { abs: { x: 0, y: 0 } }, r2, { corners: [F.lg, F.lg, F.lg, F.lg], focus: [0.5, 0.55] })), this.add(new M(e2, { abs: { x: 0, y: 0 } }, `dex-strip-veil`, { r: F.lg, fill: [[0, `rgba(30,50,90,0.35)`], [0.55, `rgba(30,50,90,0.08)`], [1, `rgba(255,255,255,0.25)`]], drop: [[1, 3, rt(0.16)]] }));
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of this.kids.slice(0, 2)) e3.lay.w = n2, e3.lay.h = r2, e3.measure();
    super.arrange(e2, t2, n2, r2);
  }
};
function Mi(e2, t2, n2, r2) {
  let i2 = e2.scene;
  z(i2, R(e2), (e3, a2, o2) => {
    let s2 = O.narrow, c2 = vt(i2, Ni), l2 = Math.round(c2 * (s2 ? 0.49 : 0.55)), u2 = k.bestiary?.[t2] ?? 0, d2 = se(pr(), t2), f2 = oe(t2), p2 = wr(t2), m2 = zt(o2, e3, c2, l2, T(`map/${p2}`) ? w(`map/${p2}`) : ``, [0.5, 0.62]), h2 = Math.round(l2 * 0.7), _2 = Math.round(h2 * 1.2), v2 = m2.add(new bn(o2, { abs: { x: Math.round(c2 * 0.56 - _2 / 2), y: Math.round(l2 * 0.92) - h2 }, w: _2, h: h2 }, w(Je(t2)), { shadows: [[6, 8, rt(0.32)]], pos: [0.5, 1], ...n2 ? {} : { filter: `saturate(0)` } }));
    n2 || v2.c.setAlpha(0.55);
    let y2 = Ht(o2, m2, c2, n2 ? A.monster(t2) : E(`ui.dex.unseen`), A.level(g[t2].level)).parent.add(new P(o2, { dir: `row`, gap: 2, pad: [2, 0, 0, 0] }));
    for (let e4 = 0; e4 < 3; e4++) y2.add(new N(o2, {}, { px: Math.round(o2.fs(s2 ? `x2` : `x3`) * 1.15), weight: 800, color: e4 < d2 ? j.gold300 : `rgba(255,255,255,0.92)`, halo: j.navy900, stroke: 4, shadowY: 0 }, `★`));
    let b2 = e3.add(new P(o2, { dir: `col`, align: `stretch`, gap: 4, pad: [0, 14] })), x2 = b2.add(new P(o2, { dir: `row`, align: `center`, gap: 6 }));
    x2.add(new L(o2, Z(o2, s2 ? 15 : 20), `compass`)), x2.add(new N(o2, { shrink: 1 }, { px: Y(o2, s2 ? 12 : 16), weight: 700, color: I.sub }, E(`ui.dex.where`, { map: A.map(p2) }))), b2.add(new J(o2, {}, { px: Y(o2, s2 ? 13 : 16), weight: 800, color: I.title, align: `center` }, `${E(`ui.dex.count`, { n: D(u2) })} · ${d2 < 3 ? E(`ui.dex.left`, { n: D(f2[d2] - u2), s: d2 + 1 }) : E(`ui.dex.full`)}`, 1.3)), b2.add(new Fi(o2, f2, u2));
    let S2 = b2.add(s2 ? new P(o2, { dir: `row` }) : new Pi(o2));
    f2.forEach((e4, t3) => {
      let n3 = (s2 ? S2.add(new P(o2, { dir: `row`, justify: `end`, grow: 1, basis0: true, w: 0 })) : S2).add(new P(o2, { dir: s2 ? `row` : `col`, align: `center`, gap: s2 ? 3 : 0 })), r3 = Y(o2, s2 ? 13 : 19);
      n3.add(new N(o2, {}, { px: s2 ? r3 : Y(o2, 21), weight: 800, color: t3 < d2 ? j.gold300 : `#ffffff`, halo: j.navy800, stroke: 2.5, shadowY: 0 }, `★`)), n3.add(new N(o2, {}, { px: r3, weight: 900, color: t3 < d2 ? I.title : I.off }, D(e4)));
    }), Fe(t2) && (a2.add(new P(o2, { grow: 1 })), a2.add(new V(o2, {}, { size: O.ctl, variant: `gold`, icon: `crossed-swords`, text: E(`ui.dex.hunt`), ...s2 ? { iconSize: Z(o2, 22), dims: { h: Z(o2, 32), minW: Math.round(c2 * 0.6) }, px: Y(o2, 17) } : { iconSize: 26, dims: { h: 40, minW: Math.round(c2 * 0.5) }, px: Y(o2, 19) } }, () => r2(t2))), a2.add(new P(o2, { grow: 1 })));
  }, { width: Ni, bleed: true, cloud: false, place: O.dev === `phone` ? `down` : `side` });
}
var Ni = 330, Pi = class extends P {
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
}, Fi = class extends pt {
  constructor(e2, t2, n2) {
    let r2 = O.narrow ? 17 : 16;
    super(e2, { h: r2 + 8 }, (e3, i2, a2, o2) => {
      let s2 = r2 * i2, c2 = (o2 - s2) / 2, l2 = s2 / 2, u2 = t2.length, d2 = a2 / u2;
      e3.save(), e3.beginPath(), e3.roundRect(0, c2, a2, s2, l2), e3.clip(), e3.fillStyle = j.sky200, e3.fillRect(0, c2, a2, s2), t2.forEach((r3, i3) => {
        let a3 = i3 ? t2[i3 - 1] : 0, o3 = Math.max(0, Math.min(1, (n2 - a3) / Math.max(1, r3 - a3)));
        o3 > 0 && (e3.fillStyle = j.gold400, e3.fillRect(i3 * d2, c2, d2 * o3, s2));
      }), e3.fillStyle = `rgba(255,255,255,0.45)`, e3.fillRect(0, c2, a2, s2 * 0.35), e3.restore(), e3.beginPath(), e3.roundRect(0.75 * i2, c2, a2 - 1.5 * i2, s2, l2), e3.lineWidth = 1.5 * i2, e3.strokeStyle = at(j.navy800, 0.55), e3.stroke(), e3.fillStyle = j.navy800;
      for (let t3 = 1; t3 < u2; t3++) e3.fillRect(Math.round(t3 * d2 - i2), c2 - 3 * i2, 2 * i2, s2 + 6 * i2);
    }), this.update(`${t2.join(`,`)}|${n2}`);
  }
};
function Ii() {
  return e({ view: null });
}
var Li = () => [[`book`, E(`ui.kyNgo.tab.book`), { icon: `ky-ngo` }], [`dex`, E(`ui.kyNgo.tab.dex`), { icon: `bach-yeu` }]], Ri = () => we.kyNgoTab ?? `book`, zi = (e2) => {
  we.kyNgoTab = e2;
};
function Bi(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = Ii(), a2 = t2.add(new P(n2, { dir: `col`, align: `stretch`, gap: 10 })), o2 = !O.narrow && !O.touch && !O.short, s2 = O.dev === `phone` && qn(), c2 = o2 ? { h: Z(n2, 22), pad: Z(n2, 9), gap: Z(n2, 4), icon: Z(n2, 15), px: n2.fs(`xs`) } : s2 ? { h: Z(n2, 21), pad: Z(n2, 8), gap: Z(n2, 4), icon: Z(n2, 12), px: Y(n2, 10) } : void 0, l2 = a2.add(new P(n2, { dir: `row` })).add(new Mt(n2, {}, Li().map(([e3, t3, n3]) => [e3, t3, n3.icon]), Ri(), zi, { size: `sm`, ...c2 && { fit: c2 } }));
  q(l2, () => {
    l2.value = Ri();
  }, r2);
  let u2 = a2.add(new P(n2, { dir: `col`, align: `stretch`, gap: 10 }));
  Pt(u2, Ri, (t3, n3) => {
    n3 === `book` ? xi(e2, t3) : Oi(e2, t3, i2);
  }, { sc: e2.body, fail: r2 });
}
export { Jn as _, di as a, qn as b, Qr as c, Mr as d, Hr as f, Y as g, Z as h, _i as i, jr as l, Yn as m, Jr as n, $ as o, Br as p, ui as r, Xr as s, Bi as t, Vr as u, X as v, Xn as y };
