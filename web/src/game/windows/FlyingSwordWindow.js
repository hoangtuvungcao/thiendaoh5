// Thiên Kiếp Lục — src/game/windows/FlyingSwordWindow.js
import { $ as e, U as t, V as n, at as r, dt as i, rt as a, tt as o } from "../core/client.js";
import { xt as s } from "../data/nguyenThan.js";
import { Gf as c, Kf as l, Qs as u, _n as d, eu as f, lg as ee } from "../data/maps.js";
import { Gn as p, Jn as m, Kn as h, Ln as g, Mn as _, Pn as v, Yn as y, Zn as b, qn as x } from "../data/companion.v2.js";
import { Ir as S } from "../data/activityDrops.js";
import { T as C, f as w, h as T, i as E, p as D } from "../data/cosmetic.js";
import { v as te } from "../network/track.js";
import { n as O } from "../data/artIndex.js";
import { S as k, _ as A, d as j, s as M, v as N, y as ne } from "../core/i18nTranslator.js";
import { a as P, c as F, r as I, u as L } from "../core/gameSessionStore.js";
import { a as re, d as ie, f as ae } from "../core/windowManagerStore.js";
import { dt as R, nt as oe } from "../hud/BossDamageRankingHud.js";
import { t as se } from "../data/vietnameseDisplayNames.js";
import { a as ce, n as le } from "../data/shared.js";
import { Jo as ue, o as de, qo as z, ua as fe } from "../network/net.js";
import { h as pe } from "../hud/PartyAndTargetFramesHud.js";
import { _ as me, l as he } from "../ui/copy.js";
import "../core/assets.js";
import { Q as B, U as ge, ct as _e, dt as ve, i as V, n as H, ot as ye, r as U, rt as W, tt as G } from "../ui/canvasFlexLayoutNode.js";
import { r as K } from "../ui/parts.js";
import { r as be } from "../engine/canvasFilter.js";
import { N as xe, S as Se, _ as Ce } from "../ui/pop.js";
import { a as we } from "../ui/scroll.js";
import { P as Te, _ as Ee, g as De, t as Oe } from "../ui/canvasButtonsAndInputs.js";
import { A as ke, At as Ae, Dt as q, I as je, Mt as Me, U as Ne, d as Pe, kt as J, m as Fe, t as Ie, zt as Le } from "../ui/window.js";
import { Dt as Re, J as ze, vi as Be } from "../data/itemsAndEquipmentCatalog.js";
import { t as Ve } from "../core/art.js";
import { i as Y } from "../ui/pct.js";
import { t as He } from "../data/money.js";
import { E as Ue, d as We } from "../data/cultivationFormulasCatalog.js";
import { c as Ge } from "../engine/char.js";
import { _ as Ke, f as qe, h as Je, n as Ye, s as Xe, x as Ze } from "../data/companion.js";
import { D as Qe, E as $e, s as et } from "../shared/upA.js";
import { i as tt, l as nt, n as rt, o as it, r as at, s as ot, u as st } from "../core/soPage.js";
import { t as ct } from "./AvatarWindow.js";
import { r as lt } from "../shared/locked.js";
import { a as X, i as Z, n as ut, o as dt, r as ft, s as pt, t as mt } from "../shared/stage.v3.js";
var ht = (e2) => e2.src === `tier` ? Math.min(5, (e2.tier ?? 0) + 1) : e2.src === `shop` || e2.src === `blind` && !e2.hidden ? 4 : 5, gt = (e2) => e2 < 4 ? l.find((t2) => t2.src === `tier` && t2.tier === e2 + 1) : void 0, _t = [`maxHpPct`, `dmgPct`, `defPct`], vt = { lv: 1, skin: l[0].id, owned: [] }, yt = (e2, t2 = false) => {
  let n2 = c[e2];
  return n2.src === `tier` ? A(`ui.sword.src.tier`, { n: n2.tier + 1 }) : n2.src === `shop` ? A(`ui.sword.src.shop`) : n2.src === `blind` ? A(t2 ? `ui.kd.tab.tui` : `ui.sword.src.blind`) : n2.src === `gacha` ? t2 ? A(`ui.kd.tab.xam`) : `${A(`ui.win.kyDuyen`)} · ${A(`ui.kd.tab.xam`)}` : n2.src === `lord` ? A(t2 ? `ui.siege.tab` : `ui.sword.src.lord`) : n2.src === `rank` && n2.fest ? t2 ? se.event(f(n2.fest)) : A(`ui.sword.src.festBoard`) : n2.src === `pet` ? A(`ui.sword.src.pet`, { skin: se.petSkin(n2.pet) }) : A(`ui.sword.src.event`);
}, bt = (e2, t2) => e2?.find((e3) => e3.id === `kiemPho_${t2}`);
function xt(e2, t2, n2) {
  let r2 = 0, i2 = t2, a2 = n2;
  for (let t3 = e2; r2 < 100; t3++, r2++) {
    let e3 = b(t3);
    if (i2 < e3.kiemTinh || a2 < e3.linhThach) break;
    i2 -= e3.kiemTinh, a2 -= e3.linhThach;
  }
  return r2;
}
var St = (e2, t2) => {
  try {
    return S({ ...e2, sword: t2 });
  } catch {
    return 0;
  }
}, Ct = (e2, t2) => t2 ? Math.max(0, St(e2, t2) - St(e2, void 0)) : 0, wt = (e2, t2) => e2 ? l.filter((n2) => m(e2, n2.id, t2)) : [], Tt = (e2) => Object.entries(s(e2.map((e3) => e3.mods ?? {}))).filter(([, e3]) => e3).map(([e3, t2]) => he(e3, t2)).join(M()), Et = (e2) => e2.mods ? Object.entries(e2.mods).map(([e3, t2]) => he(e3, t2)).join(M()) : ``, Dt = () => {
  let e2 = p(vt);
  return _t.filter((t2) => Math.round((e2[t2] ?? 0) * 1e3) > 0).map((t2) => [t2, e2[t2] ?? 0]);
}, Ot = (e2) => A(`ui.sword.kq.${e2.kind}`, { v: e2.kind === `calm` ? (e2.v / 1e3).toLocaleString(k.locale) : Math.round(e2.v * 100) }), kt = (e2, t2, n2) => e2 ? [[`up`, A(`ui.sword.upgrade`), { icon: `upgrade`, badge: t2.up }], [`nur`, A(`ui.nurture.sword`), { icon: `on-kiem` }], [`kq`, A(`ui.sword.kq`), { icon: `open-book`, ...t2.kq ? { badge: t2.kq } : {} }], [`col`, A(`ui.sword.collection`), { icon: `phi-kiem`, count: n2, badge: t2.col || void 0 }]] : [[`up`, A(`ui.sword.upgrade`), { icon: `upgrade` }], [`col`, A(`ui.sword.collection`), { icon: `phi-kiem` }]], At = class {
  #e = a(e({ tab: `up`, pick: null, hover: null, gain: 0, upMany: false, kq: null }));
  get ui() {
    return n(this.#e);
  }
  set ui(e2) {
    o(this.#e, e2, true);
  }
  #t = r(() => I.sword);
  get s() {
    return n(this.#t);
  }
  set s(e2) {
    o(this.#t, e2);
  }
  #n = r(() => R(I.name));
  get lord() {
    return n(this.#n);
  }
  set lord(e2) {
    o(this.#n, e2);
  }
  #r = r(() => this.s ? x(this.s, this.lord) : `thanhPhong`);
  get using() {
    return n(this.#r);
  }
  set using(e2) {
    o(this.#r, e2);
  }
  #i = r(() => this.ui.hover ?? (this.ui.tab === `col` ? this.ui.pick : null) ?? this.using);
  get shown() {
    return n(this.#i);
  }
  set shown(e2) {
    o(this.#i, e2);
  }
  #a = r(() => c[this.shown]);
  get def() {
    return n(this.#a);
  }
  set def(e2) {
    o(this.#a, e2);
  }
  #o = r(() => this.s ? y(this.s.lv) : 0);
  get tier() {
    return n(this.#o);
  }
  set tier(e2) {
    o(this.#o, e2);
  }
  #s = r(() => this.s ? { ...this.s, lv: this.s.lv + 1 } : null);
  get next() {
    return n(this.#s);
  }
  set next(e2) {
    o(this.#s, e2);
  }
  #c = r(() => this.s ? b(this.s.lv) : { kiemTinh: 0, linhThach: 0 });
  get cost() {
    return n(this.#c);
  }
  set cost(e2) {
    o(this.#c, e2);
  }
  #l = r(() => F(_));
  get kt() {
    return n(this.#l);
  }
  set kt(e2) {
    o(this.#l, e2);
  }
  #u = r(() => !!this.next && y(this.next.lv) > this.tier);
  get ascend() {
    return n(this.#u);
  }
  set ascend(e2) {
    o(this.#u, e2);
  }
  #d = r(() => !!this.next && this.kt >= this.cost.kiemTinh && (I.linhThach ?? 0) >= this.cost.linhThach);
  get can() {
    return n(this.#d);
  }
  set can(e2) {
    o(this.#d, e2);
  }
  #f = r(() => this.s ? xt(this.s.lv, this.kt, I.linhThach ?? 0) : 0);
  get ups() {
    return n(this.#f);
  }
  set ups(e2) {
    o(this.#f, e2);
  }
  #p = r(() => gt(this.tier));
  get nextTier() {
    return n(this.#p);
  }
  set nextTier(e2) {
    o(this.#p, e2);
  }
  #m = r(() => ce(I));
  get myLv() {
    return n(this.#m);
  }
  set myLv(e2) {
    o(this.#m, e2);
  }
  #h = r(() => p(this.s));
  get mods() {
    return n(this.#h);
  }
  set mods(e2) {
    o(this.#h, e2);
  }
  #g = r(() => this.next ? p(this.next) : null);
  get nextMods() {
    return n(this.#g);
  }
  set nextMods(e2) {
    o(this.#g, e2);
  }
  #_ = r(() => wt(this.s, this.lord));
  get ownList() {
    return n(this.#_);
  }
  set ownList(e2) {
    o(this.#_, e2);
  }
  #v = r(() => this.s ? v.filter((e2, t2) => this.tier >= t2 && this.s.kq?.[t2] == null).length : 0);
  get kqFree() {
    return n(this.#v);
  }
  set kqFree(e2) {
    o(this.#v, e2);
  }
  #y = r(() => ({ ...fe(), kq: this.kqFree > 0 }));
  get dots() {
    return n(this.#y);
  }
  set dots(e2) {
    o(this.#y, e2);
  }
  #b = r(() => {
    let e2 = I.sword;
    return e2?.lv, e2?.nurture, e2?.owned?.length, I.power, I.equipment, t(() => e2 ? Ct(I, i(e2)) : 0);
  });
  get pw() {
    return n(this.#b);
  }
  set pw(e2) {
    o(this.#b, e2);
  }
}, jt = () => {
  ue(`sword`);
}, Q = (e2, t2) => {
  t2 > 0 && e2.add(new U(e2.root, { h: t2, shrink: 0 }));
};
function Mt(e2, t2, n2, r2 = 0.6) {
  let i2 = () => {
    let a2 = e2[0];
    if (!a2?.c.active) return;
    let o2 = n2();
    if (o2 <= 0) {
      a2.scene.events.once(`postupdate`, i2);
      return;
    }
    for (let n3 of e2) n3.style({ px: t2 });
    let s2 = e2.reduce((e3, t3) => e3 + t3.t.width / t3.k, 0);
    if (s2 > o2) {
      let n3 = Math.max(t2 * r2, t2 * o2 / s2);
      for (let t3 of e2) t3.style({ px: n3 });
    }
  };
  e2[0]?.scene.events.once(`postupdate`, i2);
}
function Nt(e2, t2, n2, r2, i2) {
  let a2 = new Ne(e2, { shrink: 0 }, t2, n2, r2);
  a2.tapMin = 40;
  let o2 = a2.kids.find((e3) => e3 instanceof V)?.kids[0];
  return o2 instanceof H && o2.style({ px: i2 }), a2;
}
function Pt(e2, t2, n2, r2 = e2.v.ui.tab) {
  r2 === `nur` && e2.v.s ? Ke(e2.w, t2, n2, `sword`, true, e2.pending.nurture, void 0, { mau: { pt: X, pl: (t3, n3) => Z(e2.w.root, t3, n3) } }) : r2 === `kq` && e2.v.s ? zt(e2, t2, n2) : r2 === `col` ? Bt(e2, t2, n2) : Ft(e2, t2, n2);
}
function Ft(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = i2.ui, o2 = pt(), s2 = (e3, t3) => Z(r2, e3, t3), c2 = Ie(), f2 = e2.pending.up, ee2 = (e3) => {
    let t3 = i2.s?.lv ?? 0;
    f2.run(() => de(`swordUp`, e3 ? { n: e3 } : {}), { until: () => (I.sword?.lv ?? 0) !== t3 }) && (a2.upMany = !!e3);
  }, p2 = t2.add(new U(r2, { dir: `col`, align: `stretch` }));
  q(p2, () => JSON.stringify([!!i2.s, i2.s?.lv, i2.myLv, i2.nextTier?.id, i2.using]), () => {
    let t3 = i2.s, n3 = e2.tint();
    if (!t3) {
      let e3 = (e4) => (t4) => new Ge(t4, {}, d(e4).realm, 20);
      Q(p2, s2(16, 10)), lt(p2, r2, { icon: `phi-kiem`, lock: true, kicker: A(`ui.tl.lock.kicker`), name: A(`ui.win.sword`), sub: A(`ui.sword.lockedSub`), gains: { cap: A(`ui.sword.preview`), lines: [[A(`ui.sword.speed`), Y(h(vt))], ...Dt().slice(0, 2).map(([e4, t4]) => [me(e4), Y(t4)])] }, gate: { cap: A(`ui.tl.lock.gate`), rows: [{ lead: e3(i2.myLv), text: A(`ui.tl.lock.now`, { realm: le(i2.myLv) }) }, { lead: e3(15), text: A(`ui.tl.lock.need`, { realm: le(15) }), tone: i2.myLv >= 15 ? `ok` : `need` }] } });
      return;
    }
    o2 || (Q(p2, s2(18.5, 0) - e2.top), p2.add(st(r2, A(`ui.companion.secLevel`), n3, { px: X(18, 0), h: s2(28, 0), rule: true })), Q(p2, s2(8, 0)));
    let c3 = p2.add(new U(r2, { dir: `row`, align: `center`, h: s2(34.5, 27) })), u2 = X(27.6, 22.8), f3 = s2(0, 13), ee3 = (o2 ? c3.add(new V(r2, { dir: `row`, align: `center`, h: s2(0, 26), pad: [0, f3], shrink: 0 }, `sw-lv-${n3.tag}`, { r: W.pill, fill: n3.tag })) : c3).add(new H(r2, { shrink: 0 }, { px: u2, weight: 800, color: G.title }, A(`ui.sword.level`, { lv: t3.lv })));
    c3.add(new U(r2, { w: s2(16, 11.5), shrink: 0 }));
    let m2 = c3.add(new H(r2, { shrink: 0 }, { px: u2, weight: 900, color: G.sub }, `→`));
    c3.add(new U(r2, { w: s2(16, 9), shrink: 0 }));
    let _2 = c3.add(new H(r2, { shrink: 0 }, { px: u2, weight: 800, color: G.up }, A(`ui.sword.level`, { lv: t3.lv + 1 })));
    c3.add(new U(r2, { grow: 1 })), c3.add(Nt(r2, A(`ui.win.sword`), [[`ngu-kiem`, A(`ui.sword.speedNote`, { lv: 50 })], [`phi-kiem`, A(`ui.sword.passive`, { lv: 50, pct: `${Math.round(g * 100)}%` })]], s2(34.5, 26), X(19, 15))), Mt([ee3, m2, _2], u2, () => c3.w - s2(34.5, 26) - s2(16, 11.5) - s2(16, 9) - s2(8, 6) - (o2 ? 2 * f3 : 0)), Q(p2, s2(14, 7));
    let v2 = i2.next, y2 = i2.mods, b2 = i2.nextMods, x2 = [[`ngu-kiem`, A(`ui.sword.speed`), Y(h(t3)), v2 && h(v2) > h(t3) ? Y(h(v2)) : void 0], ..._t.filter((e3) => y2[e3] || b2?.[e3]).map((e3) => [Re[e3] ?? `phi-kiem`, me(e3), Y(y2[e3] ?? 0), b2 && Y(b2[e3] ?? 0) !== Y(y2[e3] ?? 0) ? Y(b2[e3] ?? 0) : void 0])], S2 = X(17.2, 15.6), C2 = X(19.7, 15.7), w2 = C2, T2 = [], E2 = [];
    for (let [e3, t4, n4, i3] of x2) {
      let a3 = p2.add(new U(r2, { dir: `row`, align: `center`, h: s2(34, 26.7) }));
      a3.add(new K(r2, s2(25.5, 23.5), e3)), a3.add(new U(r2, { w: s2(15, 10.5), shrink: 0 })), T2.push(a3.add(new H(r2, { grow: 1, shrink: 1 }, { px: S2, weight: o2 ? 800 : 700, color: G.sub }, t4))), a3.add(new H(r2, { shrink: 0 }, { px: C2, weight: 800, color: i3 ? G.sub : G.title }, n4)), i3 && (a3.add(new U(r2, { w: s2(12.75, 6), shrink: 0 })), a3.add(new H(r2, { shrink: 0 }, { px: w2, weight: 900, color: G.sub }, `→`)), a3.add(new U(r2, { w: s2(7.5, 8), shrink: 0 })), a3.add(new H(r2, { shrink: 0, minW: s2(51, 43.7) }, { px: C2, weight: 800, color: G.up, align: `right` }, i3))), E2.push(a3);
    }
    let D2 = () => {
      if (!T2[0]?.c.active) return;
      if ((E2[0]?.w ?? 0) <= 0) {
        r2.scene.events.once(`postupdate`, D2);
        return;
      }
      let e3 = Math.min(...T2.map((e4, t4) => {
        let n4 = E2[t4];
        return xe(e4, S2, n4.w - n4.kids.filter((t5) => t5 !== e4).reduce((e5, t5) => e5 + t5.mw, 0), 0.7);
      }));
      for (let t4 of T2) t4.style({ px: e3 });
    };
    r2.scene.events.once(`postupdate`, D2), o2 ? Q(p2, s2(0, 9)) : (Q(p2, s2(14.5, 0)), p2.add(st(r2, A(`ui.sword.road`), n3, { px: X(18.5, 0), h: s2(30, 0) })), Q(p2, s2(22.5, 0)));
    let te2 = p2.add(new U(r2, { dir: `row`, align: `start` })), O2 = s2(51, 47.7);
    l.filter((e3) => e3.src === `tier`).forEach((e3, t4) => {
      let n4 = e3.tier, c4 = A(`ui.sword.level`, { lv: n4 * 10 + 1 });
      if (t4) {
        let e4 = n4 < i2.tier;
        te2.add(new U(r2, { dir: `col`, justify: `center`, align: `stretch`, grow: 1, shrink: 1, w: 0, h: O2, pad: [0, s2(2, 0), 0, s2(2, 0)] })).add(new V(r2, { h: s2(4.5, 4.3) }, `sw-road-bar-${o2 ? `m` : e4 ? `on` : `off`}`, { r: W.pill, fill: o2 ? `#b5d0ee` : e4 ? `#6db994` : `#c5cbc7` }));
      }
      let l2 = te2.add(new U(r2, { dir: `col`, align: `center`, shrink: 0 })), u3 = l2.add(new It(r2, e3.id, Je(e3.trail, B.sky500), { done: n4 < i2.tier, cur: n4 === i2.tier, lock: n4 > i2.tier }));
      o2 ? (Q(l2, s2(0, 1.8)), l2.add(new H(r2, {}, { px: X(13.8, 11), weight: 800, color: G.title, ls: -0.04 * X(13.8, 11) / ge() }, c4))) : (l2.add(new V(r2, { w: s2(3, 3), h: s2(6.75, 6.75) }, `sw-road-stub`, { r: W.pill, fill: `#d3d8d9` })), l2.add(new V(r2, { dir: `row`, align: `center`, justify: `center`, h: s2(22.5, 19), minW: s2(54, 53), pad: [0, s2(7, 7)] }, `sw-road-pill`, { r: W.pill, fill: B.navy800 })).add(new H(r2, {}, { px: X(14.5, 11), weight: 800, color: `#ffffff`, ls: -0.05 * X(14.5, 11) / ge() }, c4))), J(u3, () => {
        u3.set({ sel: a2.hover === e3.id });
      }), l2.onTap(() => {
        a2.hover = a2.hover === e3.id ? null : e3.id;
      }), Be(l2, (t5) => {
        a2.hover = t5 ? e3.id : null;
      });
    });
    let k2 = i2.nextTier;
    if (k2) {
      Q(p2, s2(28, 11));
      let [e3 = ``, t4 = ``] = A(`ui.sword.nextTier`, { lv: k2.tier * 10 + 1, n: k2.tier + 1, name: `` }).split(``), i3 = p2.add(new V(r2, { dir: `row`, align: `center`, justify: o2 ? `center` : `start`, h: s2(38, 21.7), pad: [0, s2(12, 10), 0, s2(18, 10)] }, `sw-band-${N.dev}-${o2 ? n3.tag : ``}`, o2 ? { r: W.pill, fill: n3.tag } : { r: s2(10, 10), fill: [[0, `#fdf4d5`], [1, `#fee8b6`]] }));
      o2 || (i3.add(new K(r2, s2(30, 30), `phi-kiem`)), i3.add(new U(r2, { w: s2(13, 13), shrink: 0 })));
      let a3 = X(15.3, 12.7), c4 = { px: a3, weight: o2 ? 800 : 700, color: G.title };
      Mt([i3.add(new H(r2, { shrink: 0 }, c4, e3)), i3.add(new H(r2, { shrink: 0 }, { ...c4, weight: 800, color: ut(Je(k2.trail, B.navy500)) }, se.sword(k2.id))), ...t4 ? [i3.add(new H(r2, { shrink: 0 }, c4, t4))] : []], a3, () => i3.w - s2(30, 20) - (o2 ? 0 : s2(43, 0))), i3.onTap(() => Ce(i3.scene, we(i3), se.sword(k2.id), A(`ui.sword.tierGain`))), i3.tapMin = 40;
    }
  }, (t3) => e2.w.crash(t3)), q(n2, () => JSON.stringify([!!i2.s && !!i2.next, i2.cost, i2.kt, (I.linhThach ?? 0) >= (i2.cost?.linhThach ?? 0), i2.ups, i2.ascend, i2.myLv, k.locale]), () => {
    if (!i2.s) {
      if (i2.myLv >= 15) {
        let claim = n2.add(new Oe(r2, { shrink: 0 }, { size: N.ctl, variant: `gold`, icon: `phi-kiem`, text: A(`ui.welfare.claim`) }, () => ee2()));
        J(claim, () => {
          claim.set({ busy: f2.on });
        });
      }
      return;
    }
    if (!i2.next) return;
    let t3 = i2.kt, o3 = i2.cost, l2 = !e2.one && !N.short, d2 = e2.footWin;
    e2.footWin || (n2.lay.gap = 0, n2.lay.pad = [s2(12, 20), -s2(5.25, 7.2), Math.max(0, s2(39, 10.6) - c2[2]), l2 ? -s2(45.5, 0) : 0]);
    let p3 = n2.add(new U(r2, { dir: `row`, align: `center`, grow: 1 })), m2 = d2 ? r2.fs(`sm`) : X(15.8, 12.8);
    p3.add(new Le(r2, He.linhThach, d2 ? 24 : s2(34, 26))), p3.add(new U(r2, { w: s2(8, 5.4), shrink: 0 }));
    let h2 = p3.add(new H(r2, { shrink: 0 }, { px: m2, weight: 700, color: G.title }, ``));
    p3.add(new H(r2, { shrink: 0 }, { px: m2, weight: 700, color: G.sub }, ` / ${j(o3.linhThach)}`)), J(h2, () => {
      let e3 = I.linhThach ?? 0;
      h2.text = j(e3), h2.style({ color: ye(e3, o3.linhThach) });
    }), p3.add(new U(r2, { grow: 1, minW: s2(8, 2) }));
    let g2 = s2(55, 41.5);
    if (i2.ups >= 2) {
      let e3 = i2.ups, t4 = s2(43, 34), n3 = p3.add(new Oe(r2, { shrink: 0 }, { size: N.ctl, variant: `line`, icon: `upgrade`, text: A(`ui.sword.upgradeN`, { n: e3 }), ...d2 ? {} : { dims: { h: t4, pad: [0, s2(12, 10)] }, px: X(16, 13) } }, () => ee2(e3)));
      J(n3, () => {
        n3.set({ busy: f2.on && a2.upMany }), d2 || (n3.lay.h = t4);
      }), p3.add(new U(r2, { w: s2(8, 6), shrink: 0 }));
    }
    let v2 = u.kiemTinh?.icon ?? `upgrade`, y2 = p3.add(new Oe(r2, { shrink: 0 }, { size: d2 ? N.ctl : `lg`, variant: `gold`, icon: v2, text: i2.ascend ? A(`ui.sword.ascend`) : A(`ui.sword.upgrade`), ...d2 ? {} : { dims: { h: g2, minW: s2(244, 214), pad: [0, s2(12.5, 14)], gap: s2(16.5, 8) }, px: X(20.3, 17.1), iconSize: s2(28, 27) } }, () => {
      i2.kt < o3.kiemTinh ? Ze(_, ze(_, jt))(y2) : (I.linhThach ?? 0) < o3.linhThach ? ke(y2.scene, we(y2), I.linhThach ?? 0, o3.linhThach) : ee2();
    })), b2 = d2 ? r2.fs(`md`) : X(15.8, 14.7), x2 = new U(r2, { dir: `row`, align: `center`, gap: s2(5, 4), shrink: 0 });
    x2.add(new H(r2, {}, { px: b2, weight: 800, color: t3 < o3.kiemTinh ? G.down : G.title }, j(t3))), x2.add(new H(r2, {}, { px: b2, weight: 800, color: G.title }, `/ ${j(o3.kiemTinh)}`)), y2.add(x2), y2.kids.splice(y2.kids.indexOf(x2), 1), y2.kids.splice(y2.kids.indexOf(y2.label), 0, x2), d2 || (p3.measure(), p3.mw > e2.infoW() + s2(5.25, 7.2) + (l2 ? s2(45.5, 0) : 0) + 0.5 && (y2.lay.shrink = 1, y2.set({ dims: { h: g2, minW: 0, pad: [0, s2(12.5, 14)], gap: s2(16.5, 8) } }))), J(y2, () => {
      let e3 = f2.on && !a2.upMany;
      y2.set({ busy: e3 }), d2 || (y2.lay.h = g2), x2.c.setAlpha(+!e3);
    });
  }, (t3) => e2.w.crash(t3));
}
var It = class extends U {
  sk;
  o;
  constructor(e2, t2, n2, r2) {
    let i2 = pt(), a2 = Z(e2, 52, 51.6), o2 = Z(e2, 51, 47.7);
    super(e2, { w: a2, h: o2, shrink: 0 }), this.o = r2, this.sk = this.add(new Se(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (t3, r3, a3, o3) => {
      let s3 = Z(e2, 9, 7) * r3, c2 = this.o;
      c2.sel && (t3.save(), t3.shadowColor = `rgba(255,190,60,0.7)`, t3.shadowBlur = 10 * r3, t3.fillStyle = `#ffffff`, t3.beginPath(), t3.roundRect(-2.5 * r3, -2.5 * r3, a3 + 5 * r3, o3 + 5 * r3, s3 + 2.5 * r3), t3.fill(), t3.restore());
      let [l2, u2] = c2.cur ? i2 ? [`#fff3cd`, `#fedf86`] : [`#fff3d4`, `#fde09c`] : i2 ? c2.done ? [`#def1fc`, `#c7e9f9`] : [`#e5ecf9`, `#d4e3f5`] : [_e(n2, 45, `#ffffff`), _e(n2, 68, `#ffffff`)];
      t3.save(), t3.shadowColor = ve(i2 ? 0.16 : 0.2), t3.shadowBlur = (i2 ? 3 : 5) * r3, t3.shadowOffsetY = 2 * r3, i2 && (t3.fillStyle = c2.cur ? `#c5914c` : c2.done ? `#9da9c0` : `#a7b4c4`, t3.beginPath(), t3.roundRect(0, 0, a3, o3, s3), t3.fill()), t3.restore();
      let d2 = i2 ? 1.5 * r3 : 0, f2 = t3.createLinearGradient(0, d2, 0, o3 - d2 - (i2 ? 2 * r3 : 0));
      f2.addColorStop(0, l2), f2.addColorStop(1, u2), t3.fillStyle = f2, t3.beginPath(), t3.roundRect(d2, d2, a3 - 2 * d2, o3 - 2 * d2 - (i2 ? 2 * r3 : 0), Math.max(0, s3 - d2)), t3.fill(), i2 || (t3.save(), t3.strokeStyle = `rgba(255,255,255,0.8)`, t3.lineWidth = 1.5 * r3, t3.beginPath(), t3.roundRect(0.75 * r3, 0.75 * r3, a3 - 1.5 * r3, o3 - 1.5 * r3, s3), t3.stroke(), t3.restore());
    }, 14));
    let s2 = this.add(new Ve(e2, { abs: { x: a2 * 0.07, y: o2 * 0.1 }, w: a2 * 0.86, h: o2 * 0.72 }, O(`ride/${t2}`), { shadows: [[2, 2, ve(0.2)]], ...r2.lock ? { filter: `saturate(0.55)` } : {} }));
    if (r2.lock && s2.c.setAlpha(0.75), r2.done || r2.lock) {
      let t3 = Z(e2, 22, 16.6), n3 = Z(e2, 6, 7.5), i3 = Z(e2, 7, 8.6);
      this.add(new V(e2, { abs: { r: n3 - t3 / 2, y: i3 - t3 / 2 }, w: t3, h: t3, dir: `row`, align: `center`, justify: `center` }, r2.done ? `sw-road-done` : `sw-road-lock`, { r: W.pill, fill: r2.done ? B.jade500 : B.navy800 })).add(new K(e2, Math.round(t3 * 0.62), r2.done ? `check-mark` : `padlock`, `#ffffff`, true));
    }
  }
  set(e2) {
    return e2.sel !== this.o.sel && (this.o = { ...this.o, ...e2 }, this.sk.update(String(e2.sel))), this;
  }
}, Lt = { speed: `ngu-kiem`, calm: `hourglass`, regen: `heart-plus`, tp: `portal` }, Rt = (e2) => e2.kind === `calm` ? A(`ui.span.seconds`, { n: (e2.v / 1e3).toLocaleString(k.locale) }) : `${e2.kind === `tp` ? `−` : `+`}${Math.round(e2.v * 100)}%`;
function zt(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = i2.ui, o2 = t2.add(new U(r2, { dir: `col`, align: `stretch`, gap: 8 }));
  q(o2, () => JSON.stringify([i2.tier, i2.s?.kq, a2.kq]), () => {
    let e3 = i2.s, t3 = i2.tier;
    n2.clear(), We(o2, r2, { detail: n2, icon: `open-book`, title: A(`ui.sword.kq`), view: a2.kq, onview: (e4) => {
      a2.kq = e4;
    }, rows: v.map((n3, r3) => ({ at: A(`ui.sword.level`, { lv: r3 * 10 + 1 }), open: t3 >= r3, lock: A(`ui.sword.kqLocked`, { lv: r3 * 10 + 1 }), picked: e3.kq?.[r3], options: n3.map((e4) => ({ id: e4.kind, icon: Lt[e4.kind], name: Ot(e4), desc: A(`ui.sword.kqDesc.${e4.kind}`), value: Rt(e4), short: A(`ui.sword.kqName.${e4.kind}`) })) })), onpick: (e4) => de(`swordKq`, { tier: e4.g, pick: e4.t }), note: A(`ui.sword.kqNote`), stack: true, mau: true });
  }, (t3) => e2.w.crash(t3));
}
function Bt(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = i2.ui, o2 = pt(), s2 = (e3, t3) => Z(r2, e3, t3), c2 = Ie(), u2 = e2.pending.skin, d2 = new pe();
  e2.w.onDispose(() => d2.done());
  let f2 = (e3) => u2.run(() => de(`swordSkin`, { id: e3 }), { key: `skin:${e3}`, until: () => I.sword?.skin === e3 }), ee2 = (e3) => {
    let t3 = bt(I.inventory, e3);
    t3 && u2.run(() => de(`useItem`, { uid: t3.uid }), { key: `scroll:${e3}`, until: () => !bt(I.inventory, e3) });
  }, p2 = () => l.filter((e3) => w(e3, L(), !!i2.s && m(i2.s, e3.id, i2.lord)));
  t2 = t2.add(new U(r2, { dir: `col`, align: `stretch` })), Q(t2, o2 ? s2(0, 4) : s2(14, 0) - e2.top);
  let h2 = t2.add(new U(r2, { dir: `row`, align: `center`, h: s2(35, 23.5) }));
  if (!o2) {
    let e3 = s2(12.5, 12.5);
    h2.add(new Se(r2, { w: e3, h: e3, shrink: 0 }, (e4, t3, n3, r3) => {
      e4.fillStyle = `#3666ba`, e4.beginPath(), e4.moveTo(n3 / 2, 0), e4.lineTo(n3, r3 / 2), e4.lineTo(n3 / 2, r3), e4.lineTo(0, r3 / 2), e4.closePath(), e4.fill();
    })), h2.add(new U(r2, { w: s2(10.5, 0), shrink: 0 }));
  }
  let g2 = h2.add(new H(r2, { shrink: 0 }, { px: X(22.5, 13.7), weight: 800, color: G.title }, ``));
  h2.add(new U(r2, { grow: 1 })), h2.add(Nt(r2, A(`ui.sword.collection`), () => {
    let e3 = Tt(i2.ownList);
    return [[`phi-kiem`, A(`ui.sword.collectionNote`)], ...e3 ? [[`upgrade`, A(`ui.sword.colBonus`, { list: e3 })]] : []];
  }, s2(35, 23.5), X(20, 13.5))), Q(t2, s2(16.25, 5.4));
  let _2 = t2.add(new U(r2, { dir: `row`, align: `start`, pad: e2.footWin ? 0 : [0, -s2(7.5, 8.7), 0, -s2(1.5, 8.3)] }));
  q(_2, () => JSON.stringify([i2.ownList.map((e3) => e3.id), i2.using, !!i2.s, (I.inventory ?? []).filter((e3) => e3.id.startsWith(`kiemPho_`)).map((e3) => e3.id), k.locale]), () => {
    let t3 = i2.s, n3 = p2();
    g2.text = `${A(`ui.sword.collection`)} ${i2.ownList.length}/${n3.length}`;
    let o3 = _2.add(new Pe(r2, { shrink: 0 }, { cols: 5, gap: s2(4.5, 3.6), rowGap: s2(14, 3.6), stretch: true, width: () => e2.infoW() + (e2.footWin ? 0 : s2(9, 17)) }));
    for (let e3 of n3) {
      let n4 = !!t3 && m(t3, e3.id, i2.lord), s3 = e3.src === `blind` && !!e3.hidden && !n4, c3 = !!t3 && i2.using === e3.id;
      o3.add(new Vt(r2, e3.id, ht(e3), { own: n4, veiled: s3, inUse: c3, sel: () => (a2.pick ?? i2.using) === e3.id }, () => {
        a2.pick = e3.id;
      }, (t4) => {
        a2.hover = t4 ? e3.id : null;
      }));
    }
  }, (t3) => e2.w.crash(t3)), q(n2, () => JSON.stringify([a2.pick, i2.using, i2.ownList.length, !!i2.s, a2.pick ? !!bt(I.inventory, a2.pick) : false, D(I, a2.pick ?? i2.using), k.locale]), () => {
    let t3 = l.find((e3) => e3.id === (a2.pick ?? i2.using)), p3 = i2.s;
    if (!t3) return;
    e2.footWin || (n2.lay.gap = 0, n2.lay.pad = [s2(12, 0), -s2(5.25, 5.4), Math.max(0, s2(24, 8) - c2[2]), 0]);
    let h3 = !!p3 && m(p3, t3.id, i2.lord), g3 = s2(55.5, 34), _3 = e2.footWin;
    n2.add(new U(r2, { grow: 1 }));
    let v2 = P(), y2 = D(I, t3.id);
    if (h3 && v2 && E(v2, t3.id)) {
      let i3 = s2(43, 30), a3 = n2.add(new Oe(r2, { shrink: 0 }, { size: N.ctl, variant: `line`, text: A(`ui.cos.starN`, { n: y2 }), tip: A(`ui.cos.starTitle`), ..._3 ? {} : { dims: { h: i3, pad: [0, s2(12, 10)] }, px: X(16, 13) } }, () => ct(e2.w, a3, C(t3.id), d2)));
      _3 || (a3.lay.h = i3), n2.add(new U(r2, { w: s2(8, 6), shrink: 0 }));
    }
    let b2 = (e3, t4, i3) => {
      let a3 = n2.add(new Oe(r2, { shrink: 0 }, { size: _3 ? N.ctl : `lg`, variant: `gold`, ...e3 ? { icon: e3, ..._3 ? {} : { iconSize: s2(28, 20) } } : {}, text: t4, ..._3 ? {} : { dims: { h: g3, minW: s2(217.5, 121), pad: [0, s2(16, 12)], gap: s2(10, 6) }, px: X(25.3, 15.6) } }, i3));
      return _3 || (a3.lay.h = g3), a3;
    }, x2 = (e3, t4) => (J(e3, () => {
      let n3 = u2.at(t4), r3 = u2.on && !n3;
      e3.set({ busy: n3, disabled: r3, reason: r3 ? A(`msg.liveops.retryMoment`) : void 0 }), _3 || (e3.lay.h = g3);
    }), e3);
    if (p3 && i2.using === t3.id) {
      let e3 = n2.add(new Ee(r2, {}, { text: A(`ui.sword.inUse`), tone: `accent`, icon: `check-mark` }));
      o2 && e3.tx.style({ px: X(0, 12.5) });
    } else if (h3) x2(b2(void 0, A(`ui.sword.use`), () => f2(t3.id)), `skin:${t3.id}`);
    else if (p3 && bt(I.inventory, t3.id)) x2(b2(void 0, A(`ui.sword.useScroll`), () => ee2(t3.id)), `scroll:${t3.id}`);
    else if (t3.src === `blind`) b2(`tui-mu-linh-lung`, A(`ui.kd.tab.tui`), () => {
      z.kdTab = `tui`, ie(`kyDuyen`, true);
    });
    else if (t3.src === `gacha`) b2(`ky-duyen`, A(`ui.kd.tab.xam`), () => {
      z.kdTab = `xam`, ie(`kyDuyen`, true);
    });
    else if (t3.src === `lord`) b2(`dia-mach`, A(`ui.siege.tab`), () => {
      ae.windows.sword = false, re(`siege`);
    });
    else if (t3.src === `shop`) b2(`treasure-pavilion`, A(`ui.sword.src.shop`), jt);
    else {
      let e3 = n2.add(new U(r2, { dir: `row`, align: `center`, gap: 3, h: g3 }));
      e3.add(new K(r2, 14, `padlock`)), e3.add(Ue(r2, yt(t3.id), { fs: `xs`, c: G.body, lay: { shrink: 0 } }));
    }
  }, (t3) => e2.w.crash(t3));
}
var Vt = class extends U {
  bed;
  gold;
  im;
  constructor(e2, t2, n2, r2, i2, a2) {
    let o2 = (t3, n3) => Z(e2, t3, n3), s2 = o2(9, 7);
    super(e2, { h: o2(73.5, 53.8) }), this.bed = this.add(new Fe(e2, { abs: { x: 0, y: 0 } }, { url: je(n2), r: s2, focus: [0.5, 0.6], key: r2.own ? `own` : `gray`, over: r2.own ? void 0 : (e3, t3, n3) => {
      let r3 = e3.getImageData(0, 0, Math.round(t3), Math.round(n3));
      be(r3.data, `saturate(0.6)`), e3.putImageData(r3, 0, 0);
    } })), this.gold = this.add(new V(e2, { abs: { x: 0, y: 0 } }, `sw-tile-on-${N.dev}`, { r: s2, fill: [[0, `#f6e8ae`], [1, `#f6d68b`]], border: [1.5, `#e3c483`] })), this.im = this.add(new Ve(e2, { abs: { x: 0, y: 0 } }, O(`ride/${t2}`), { shadows: [[3, 3, ve(0.25)]], ...r2.veiled ? { filter: `brightness(0)` } : r2.own ? {} : { filter: `saturate(0)` } })), r2.veiled ? this.im.c.setAlpha(0.35) : r2.own || this.im.c.setAlpha(0.7), r2.veiled && this.add(new H(e2, { abs: { x: 0, y: 0 } }, { px: X(26, 20), weight: 900, color: `#ece8f2`, halo: `#5b5668`, stroke: 3, align: `center` }, `?`)), r2.own || (this.add(new K(e2, o2(16, 12), `padlock`)).lay.abs = { r: o2(3, 3), y: o2(4, 4) }), r2.inUse && (this.add(new K(e2, o2(15, 18), `check-mark`, `#3cb34a`)).lay.abs = { r: o2(5, 6), y: o2(4, 4) });
    let c2 = r2.sel(), l2 = () => {
      this.gold.shown = c2, this.bed.shown = !c2;
    };
    l2(), J(this, () => {
      let e3 = r2.sel();
      e3 !== c2 && (c2 = e3, l2());
    }), this.onTap(i2), Be(this, a2);
  }
  arrange(e2, t2, n2, r2) {
    this.bed.lay.w = this.gold.lay.w = n2, this.bed.lay.h = this.gold.lay.h = r2;
    let i2 = n2 * 0.88, a2 = r2 * 0.74;
    this.im.lay.w = i2, this.im.lay.h = a2, this.im.lay.abs = { x: (n2 - i2) / 2, y: (r2 - a2) / 2 };
    let o2 = this.kids.find((e3) => e3 instanceof H);
    o2 && (o2.measure(), o2.lay.abs = { x: (n2 - o2.mw) / 2, y: (r2 - o2.mh) / 2 });
    for (let e3 of [this.bed, this.gold, this.im]) e3.measure();
    super.arrange(e2, t2, n2, r2);
  }
}, Ht = { id: `sword`, title: () => A(`ui.win.sword`), icon: `phi-kiem`, width: 760, phoneFrame: 634, make: Wt }, $ = (e2) => it(ut(Je(c[e2]?.trail ?? ``, B.sky500))), Ut = class extends U {
  min = () => 0;
  measure() {
    super.measure(), this.mh = Math.max(this.mh, this.min());
  }
};
function Wt(e2) {
  let n2 = e2.root, r2 = new At(), i2 = r2.ui, a2 = (t2) => e2.crash(t2), o2 = N.dev === `tablet`, c2 = o2 && ne.max > ne.w, l2 = N.dev === `phone` || o2 && e2.inner() < 700 || c2, u2 = N.short, d2 = pt(), f2 = u2 || c2, p2 = (e3, t2) => Z(n2, e3, t2), h2 = Ie(), g2 = e2.body.content.lay.gap ?? 10, _2 = e2.body.content.add(new at(n2, { dir: `col`, align: `stretch` }, { tint: $(r2.using), edge: () => [h2[3], h2[0], h2[1], 0] }));
  e2.body.pin(_2);
  let v2 = _2.add(new U(n2, { dir: `col`, align: `stretch` }));
  q(v2, () => String(!!r2.s), () => {
    let e3 = v2.add(new De(n2, {}, { items: kt(!!r2.s, r2.dots, r2.ownList.length), value: i2.tab }, (e4) => {
      i2.tab = e4;
    }));
    J(e3, () => {
      e3.items = kt(!!r2.s, r2.dots, r2.ownList.length), e3.value = i2.tab;
    }, a2);
  }, a2), e2.watch(() => {
    let e3 = ae.swordTab;
    e3 && t(() => {
      i2.tab = e3, ae.swordTab = ``;
    });
  }), e2.watch(() => {
    !r2.s && (i2.tab === `nur` || i2.tab === `kq`) && t(() => {
      i2.tab = `up`;
    });
  }), e2.watch(() => {
    i2.tab !== `col` && t(() => {
      i2.pick = null;
    });
  });
  let y2 = () => _2.mh, b2 = Math.max(0, g2 - p2(1.5, 3.6)), x2 = () => i2.tab === `col` ? 200 : i2.tab === `kq` ? 148 : i2.tab === `nur` ? 216 : 271, S2 = () => l2 ? o2 && !d2 ? c2 ? 356 : 400 : p2(216, x2()) - b2 : Math.max(u2 ? 200 : 360, e2.bodyMax() - y2() - g2), w2 = l2 ? 0 : u2 ? Math.round(0.42 * e2.inner()) : Math.min(p2(372, 0) - h2[3], Math.round(0.52 * e2.inner())), E2 = e2.body.content.add(new at(n2, { dir: l2 ? `col` : `row`, align: l2 ? `stretch` : `start`, gap: l2 ? c2 ? 10 : 0 : u2 ? 10 : p2(8, 0) }, { tint: $(r2.using), edge: () => {
    let t2 = y2();
    return [h2[3], Math.max(0, e2.body.offsetOf(E2) - t2 - (t2 ? h2[0] : 0)), h2[1], h2[2]];
  }, fill: () => e2.roomBelow(E2) }));
  e2.foot.setSkin(`win-foot-so`, { r: W.xl - 5, flat: `top`, fill: rt });
  let O2 = E2.add(new Xe(n2, l2 ? {} : { w: w2, shrink: 0 }, S2)), j2 = E2.add(new Ut(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, ...l2 ? {} : { w: 0 }, pad: d2 ? [0, p2(0, 13) - h2[1], 0, p2(0, 12.6) - h2[3]] : l2 || u2 ? 0 : [0, -p2(2.5, 0), 0, 0] }));
  l2 || (j2.min = S2), u2 && e2.body.hold(O2), O2.bg.shown = O2.name.shown = O2.sub.shown = O2.plate.shown = false;
  let M2 = O2.tl;
  M2.lay.gap = p2(15.75, 0), M2.lay.align = `start`;
  let P2 = d2 ? M2.add(new et(n2, { white: false, tint: $(r2.using), h: p2(0, 41.5), padX: p2(0, 10), px: [X(0, 12), X(0, 16)], label: A(`ui.power.title`), two: true, icon: p2(0, 25) })) : null;
  P2?.icon.add(new K(n2, p2(0, 25), `broadsword`));
  let F2 = null, L2 = null;
  if (!P2) {
    M2.add(new K(n2, p2(35, 0), `broadsword`));
    let e3 = M2.add(new U(n2, { dir: `col`, align: `start`, gap: -p2(1, 0) }));
    e3.add(new H(n2, {}, ft(X(15.2, 0)), A(`ui.power.title`)));
    let t2 = e3.add(new U(n2, { dir: `row`, align: `center`, gap: p2(6, 0) }));
    F2 = t2.add(new H(n2, {}, ft(X(21.7, 0)), ``)), L2 = t2.add(new H(n2, {}, ft(X(14, 0), B.jade300), ``));
  }
  q(O2.tr, () => `${!!r2.s}|${r2.s?.off ?? false}`, () => {
    r2.s && O2.tr.add(new mt(n2, {}, A(`ui.sword.autoShort`), !r2.s.off, A(`ui.sword.auto`), (e3) => de(`ride`, { on: e3 })));
  }, a2);
  let re2 = () => {
  }, ie2 = null;
  J(O2, () => {
    let e3 = r2.def, t2 = r2.s, a3 = i2.tab === `col`, o3 = I.sect && I.appearance && t2 ? { sect: I.sect, gender: I.appearance.gender, realm: I.realm ?? 0, layer: I.layer ?? 1 } : null, f3 = $(r2.using), g3 = $(r2.shown);
    E2.setTint(f3), _2.setTint(f3), P2?.retint(f3);
    let v3 = !!t2 && m(t2, e3.id, r2.lord), y3 = e3.src === `blind` && e3.hidden && !v3 ? A(`ui.kd.hidden`) : se.sword(e3.id), x3 = ht(e3), S3 = ``;
    if (a3) {
      let n3 = D(I, e3.id), i3 = e3.mods && n3 > 0 ? s([e3.mods, T(C(e3.id), n3)]) : e3.mods;
      S3 = [t2 && r2.using === e3.id ? A(`ui.sword.inUse`) : v3 ? A(`ui.sword.owned`) : ``, i3 ? Et({ ...e3, mods: i3 }) : v3 && e3.src === `tier` ? `` : yt(e3.id)].filter(Boolean).join(` · `);
    }
    let w3 = !!t2 && !a3, te2 = r2.tier;
    O2.art(JSON.stringify([r2.shown, o3, !t2, y3, S3, w3 && [x3, te2], g3.base, k.locale]), (e4, i3, a4) => {
      let s2 = p2, m2 = l2 || u2 ? 0 : h2[2], _3 = a4 + b2 + m2, v4 = d2 ? Math.min(1, (a4 + b2) / s2(0, 271)) : u2 ? Math.min(1, _3 / s2(585, 0)) : 1, C2 = (e5, t3) => s2(e5, t3) * v4, T2 = Math.max(0.7, v4), D2 = l2 ? (i3 + h2[1] - h2[3]) / 2 : (i3 - h2[3]) / 2, k2 = l2 ? i3 + h2[1] + h2[3] : i3 + h2[3], j3 = D2 - k2 / 2, N2 = -b2, ne2 = e4.add(new U(n2, { abs: { x: j3 + s2(8, 54), y: N2 + C2(18.5, 7.3) }, w: k2 - 2 * s2(8, 54), dir: `col`, align: `stretch`, gap: C2(2, 2) }));
      if (ot(n2, ne2, y3, g3, X(33, 24) * T2, { orn: `sword`, knot: C2(60, 45) }), (w3 || S3) && v4 >= 0.7) {
        let e5 = ne2.add(new U(n2, { dir: `row`, align: `center`, justify: `center`, gap: C2(18, 6) }));
        if (w3) {
          let t3 = Je(ee[x3]?.color ?? ``, B.navy800), r3 = ut(t3);
          e5.add(new V(n2, { dir: `row`, justify: `center`, align: `center`, h: C2(25.5, 16.5), minW: C2(73.5, 47), pad: [0, C2(12, 8)], shrink: 0 }, `sw-plate-q-${x3}`, { r: W.pill, fill: [[0, _e(t3, 75, r3)], [1, _e(t3, 55, r3)]], drop: [[1, 2, ve(0.2)]] })).add(new H(n2, {}, { px: X(17, 11.5) * T2, weight: 800, color: `#ffffff`, halo: _e(t3, 45, B.ink900), stroke: 2 }, se.rarity(x3))), e5.add(new H(n2, { shrink: 0 }, { px: X(22, 13.5) * T2, weight: 800, color: g3.ink }, `${d2 ? `· ` : ``}${A(`ui.sword.tier`, { n: te2 + 1 })}`));
        } else e5.add(new H(n2, { shrink: 1 }, { px: X(17, 12.5) * T2, weight: 700, color: g3.ink, align: `center` }, S3));
      }
      ie2 = ne2;
      let P3 = N2 + C2(c2 ? 110 : 127.5, 65), F3 = Math.round(Math.min(C2(346.5, 215), k2 * 0.95, Math.max(s2(120, 80), _3 - (P3 - N2) - s2(20, 0))));
      e4.add(new tt(n2, F3, g3, void 0, t2 ? nt(x3) : void 0)).lay.abs = { x: D2 - F3 / 2, y: P3 };
      let I2 = F3 / C2(346.5, 215);
      re2 = dt(e4, 2 * D2, a4, { blade: r2.shown, look: o3, locked: !t2, bw: C2(307, 200) * I2, fh: C2(232, 128) * I2, y: P3 + F3 * (d2 ? 0.65 : 0.77) }), M2.measure(), O2.tr.measure();
      let L3 = !d2 && (M2.shown ? M2.mw : 0) + O2.tr.mw + s2(8, 0) > F3, ae2 = L3 ? s2(8, 0) : 0;
      O2.tl.lay.abs = d2 ? { x: j3 + s2(0, 19), y: P3 + C2(0, 23) } : { x: L3 ? j3 + ae2 : D2 - F3 / 2 + s2(1.5, 0), y: P3 + C2(4, 0) }, O2.tr.lay.abs = d2 ? { r: i3 - (j3 + k2 - s2(0, 11.5)), y: P3 + C2(0, 27) } : { r: i3 - (L3 ? j3 + k2 - ae2 : D2 + F3 / 2 - s2(4, 0)), y: P3 + C2(6, 0) };
      let R3 = s2(90, 58);
      if ($e(e4, f3, R3, d2 ? j3 + k2 - R3 - 2 : j3 + s2(21, 0), d2 ? N2 + C2(0, 38) : a4 + m2 - Math.round(R3 * 0.62) - s2(30, 0), !d2), !l2) {
        let t3 = E2.lay.gap ?? 0;
        e4.add(Qe(n2, i3 + t3 / 2, N2 + s2(18.5, 0), Math.max(0, a4 + m2 - N2 - s2(18.5, 0) - s2(97, 0))));
      }
    }), M2.shown = !!t2 && !a3, O2.tr.shown = !a3, P2 && P2.set(oe(r2.pw), i2.gain || void 0, oe), F2 && L2 && (F2.text = oe(r2.pw), L2.shown = !!i2.gain, i2.gain && (L2.text = `▲ ${oe(i2.gain)}`)), O2.root.dirty();
  }, a2), e2.watch(() => {
    i2.tab, t(() => n2.dirty());
  });
  let R2 = 0, ce2 = -1, le2 = -1;
  e2.watch(() => {
    let n3 = r2.s?.lv ?? 0, i3 = r2.tier, a3 = r2.ownList.length;
    t(() => {
      R2 && n3 > R2 && e2.scene.events.once(`postupdate`, () => re2());
      let t2 = ce2 >= 0 && i3 > ce2;
      (t2 || !t2 && le2 >= 0 && a3 > le2) && (te.sfx(t2 ? `forge-ok` : `claim`), e2.scene.events.once(`postupdate`, () => {
        qe(O2.fx, O2.w, O2.h, { color: r2.def.trail, flash: t2 ? { box: [0.1, 0.22, 0.1, 0.22], mixW: 35, ms: 1100, delay: 300 } : { box: [0.1, 0.22, 0.1, 0.22], mixW: 35, ms: 600 }, wave: t2 ? { x: 0.35, y: 0.38, w: 0.3, border: 4, ms: 1200, delay: 350 } : { x: 0.35, y: 0.38, w: 0.3, border: 3, ms: 900, delay: 80 } }), t2 && ie2?.c.active && Te(ie2, 1300, 0.9, 300);
      })), R2 = n3, ce2 = i3, le2 = a3;
    });
  });
  let ue2 = 0, z2 = -1;
  e2.watch(() => {
    let e3 = r2.pw;
    t(() => {
      z2 >= 0 && e3 > z2 && (i2.gain = e3 - z2, clearTimeout(ue2), ue2 = window.setTimeout(() => i2.gain = 0, 2500)), z2 = e3;
    });
  }), e2.onDispose(() => clearTimeout(ue2));
  let fe2 = { up: new pe(), skin: new pe(), nurture: new pe() };
  e2.onDispose(() => {
    for (let e3 of Object.values(fe2)) e3.done();
  });
  let me2 = j2.add(new U(n2, { dir: `col`, align: `stretch`, grow: 1 })), he2 = j2.add(new U(n2, { dir: `col`, align: `stretch` })), ge2 = f2 ? e2 : { foot: he2, syncFoot: () => {
  } }, ye2 = d2 ? p2(0, 13) - h2[1] + p2(0, 12.6) - h2[3] : 0, G2 = { w: e2, v: r2, top: b2, one: l2, footWin: f2, pending: fe2, tint: () => $(r2.using), infoW: () => (j2.w || (l2 ? e2.inner() : e2.inner() - w2 - (E2.lay.gap ?? 0))) - ye2 };
  q(me2, () => String(!!r2.s), () => {
    let t2 = me2.add(new U(n2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 })), r3 = (e3) => !f2 && (e3 === `up` || e3 === `col`), o3 = (t3) => d2 && (t3 === `nur` || t3 === `kq`) ? e2 : ge2;
    Me(t2, () => i2.tab, (e3, t3) => Pt(G2, e3, Ae(o3(t3), e3, r3(t3) ? new U(n2, { dir: `row`, align: `center` }) : new Ye(n2)), t3), { sc: e2.body, fail: a2 });
  }, a2);
}
export { $ as swordTint, Ht as win };
