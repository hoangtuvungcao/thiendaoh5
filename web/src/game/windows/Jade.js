// Thiên Kiếp Lục — src/game/windows/Jade.js
import { r as e } from "../core/rolldownRuntime.js";
import { $ as t, U as n, V as r, at as i, rt as a, tt as o } from "../core/client.js";
import { $c as s, Bc as c, Gc as l, Hc as u, Ia as d, Jc as f, Qs as p, Tc as m, Vc as h, Wc as g, Yc as _, cc as v, ec as y, gc as b, ic as x, mc as S, nc as C, oc as w, pc as T, qc as ee, sc as E } from "../data/maps.js";
import { Bn as te, On as ne, br as re, dr as ie, fr as ae, lr as oe, ur as se } from "../data/tinhVuc.js";
import { ht as ce } from "../data/activityDrops.js";
import { v as le } from "../network/track.js";
import { c as ue, n as de } from "../data/artIndex.js";
import { _ as D, d as fe, f as pe, v as O } from "../core/i18nTranslator.js";
import { c as me, r as he } from "../core/gameSessionStore.js";
import { d as ge, u as _e } from "../core/windowManagerStore.js";
import { t as k } from "../data/vietnameseDisplayNames.js";
import { a as ve } from "../data/shared.js";
import { a as ye } from "../core/indexClient.js";
import { Jo as be, o as xe } from "../network/net.js";
import { n as Se } from "../engine/motion.js";
import { h as Ce } from "../hud/PartyAndTargetFramesHud.js";
import { _ as we, l as Te } from "../ui/copy.js";
import "../core/assets.js";
import { t as Ee } from "../engine/phaser.js";
import { Q as A, X as De, a as Oe, at as ke, ct as Ae, dt as je, i as j, n as Me, q as Ne, r as M, rt as N, tt as P } from "../ui/canvasFlexLayoutNode.js";
import { r as F } from "../ui/parts.js";
import "../engine/canvasFilter.js";
import { M as I, S as Pe, _ as Fe, c as Ie } from "../ui/pop.js";
import { a as Le } from "../ui/scroll.js";
import { O as Re, T as ze, f as Be, g as Ve, n as He, t as L } from "../ui/canvasButtonsAndInputs.js";
import { At as Ue, Bt as We, Dt as R, H as Ge, J as Ke, Mt as qe, O as Je, U as Ye, X as Xe, Z as Ze, _t as Qe, at as $e, d as et, kt as z, qt as tt, t as nt, yt as B, zt as V } from "../ui/window.js";
import { Ar as rt, Br as it, Fr as H, Hr as at, Ir as U, J as ot, Jr as st, Kr as ct, Lr as lt, Mr as ut, Nr as W, Or as G, Pr as dt, Rr as ft, Ur as pt, Vr as mt, Wr as ht, Y as gt, ii as _t, jr as K, kr as q, ni as vt, pi as yt, qr as bt, zr as xt } from "../data/itemsAndEquipmentCatalog.js";
import { t as St } from "../core/art.js";
import { t as Ct } from "../data/money.js";
import { a as wt, o as Tt } from "../ui/mauPick.js";
import { E as Et, S as Dt, v as J } from "../data/cultivationFormulasCatalog.js";
import { a as Ot, f as kt, h as At, p as jt, s as Mt, x as Nt } from "../data/companion.js";
import { n as Pt } from "../core/combat.js";
import { a as Y, c as X, d as Ft, f as It, i as Lt, l as Z, n as Rt, o as Q, p as zt, r as Bt, s as Vt, t as Ht, u as Ut } from "../core/mau.js";
import { d as Wt, f as Gt, k as Kt, y as qt } from "../shared/upA.js";
import { i as Jt, l as Yt, n as Xt, o as Zt, r as Qt, s as $t, u as en } from "../core/soPage.js";
import { t as tn } from "../core/ml.js";
import { r as nn } from "../shared/locked.js";
import { j as rn } from "../core/common.v2.js";
var an = class {
  #e = a(t({ pick: null, node: null, peek: null, locks: [] }));
  get ui() {
    return r(this.#e);
  }
  set ui(e2) {
    o(this.#e, e2, true);
  }
  #t = i(() => dt(he, H.uid));
  get it() {
    return r(this.#t);
  }
  set it(e2) {
    o(this.#t, e2);
  }
  #n = i(() => this.it ? ee(this.it.id) : 0);
  get n() {
    return r(this.#n);
  }
  set n(e2) {
    o(this.#n, e2);
  }
  #r = i(() => this.it?.od ?? 0);
  get od() {
    return r(this.#r);
  }
  set od(e2) {
    o(this.#r, e2);
  }
  #i = i(() => u(this.n));
  get max() {
    return r(this.#i);
  }
  set max(e2) {
    o(this.#i, e2);
  }
  #a = i(() => this.it ? pt(this.it, ye.sec) : 0);
  get left() {
    return r(this.#a);
  }
  set left(e2) {
    o(this.#a, e2);
  }
  #o = i(() => it(ye.sec));
  get bought() {
    return r(this.#o);
  }
  set bought(e2) {
    o(this.#o, e2);
  }
  #s = i(() => mt(ye.sec));
  get canBuy() {
    return r(this.#s);
  }
  set canBuy(e2) {
    o(this.#s, e2);
  }
  #c = i(() => this.it?.tam ?? []);
  get tam() {
    return r(this.#c);
  }
  set tam(e2) {
    o(this.#c, e2);
  }
  #l = i(() => me(q));
  get tuy() {
    return r(this.#l);
  }
  set tuy(e2) {
    o(this.#l, e2);
  }
  #u = i(() => he.linhThach ?? 0);
  get lt() {
    return r(this.#u);
  }
  set lt(e2) {
    o(this.#u, e2);
  }
  #d = i(() => ve(he));
  get lv() {
    return r(this.#d);
  }
  set lv(e2) {
    o(this.#d, e2);
  }
  #f = i(() => !!this.it && !ie(this.it, this.tuy, this.lt, this.lv, 1));
  get afford() {
    return r(this.#f);
  }
  set afford(e2) {
    o(this.#f, e2);
  }
  #p = i(() => me(m));
  get stones() {
    return r(this.#p);
  }
  set stones(e2) {
    o(this.#p, e2);
  }
  #m = i(() => !!this.it && this.it.jvf !== d(ye.sec));
  get free() {
    return r(this.#m);
  }
  set free(e2) {
    o(this.#m, e2);
  }
  get tamWait() {
    let e2 = this.tam.length;
    return e2 < C.length && this.n >= C[e2] ? e2 : -1;
  }
  get tamAt() {
    return this.ui.node?.[0] ?? (this.tamWait >= 0 ? this.tamWait : Math.max(0, this.tam.length - 1));
  }
}, on = e(Ee(), 1), sn = () => O.narrow ? {} : { skin: Ge, ink: A.navy900 }, cn = (e2) => e2 === `crowned-skull` || e2 === `flag-objective` ? () => ge(`bosses`, true) : void 0;
function ln(e2) {
  let t2 = new Ce();
  return e2.c.once(on.GameObjects.Events.DESTROY, () => t2.done()), t2;
}
var un = (e2) => JSON.stringify([e2?.id, e2?.od, e2?.tam, e2?.tz]);
function dn(e2, t2, n2, r2) {
  let i2 = e2.v.n, a2 = (e3) => D(`ui.jade.road.stage`, { n: e3, name: k.item(c(e3)) }), o2 = (e3) => (t3) => new V(t3, W({ id: c(e3) }), 28);
  nn(t2, e2.w.root, { ...r2, icon: W(e2.v.it), lock: true, kicker: D(`ui.tl.lock.kicker`), gate: { cap: D(`ui.tl.lock.gate`), rows: [{ lead: o2(i2), text: D(`ui.tl.lock.now`, { realm: a2(i2) }) }, { lead: o2(n2), text: D(`ui.tl.lock.need`, { realm: a2(n2) }), tone: `need` }] }, ways: { cap: D(`ui.jade.tab.road`), rows: [{ icon: W({ id: c(i2 + 1) }), text: D(`ui.jade.road.nextTitle`, { n: i2 + 1, name: k.item(c(i2 + 1)) }), sub: D(`ui.jade.od.nextSub`), go: () => {
    H.tab = `road`;
  } }] } });
}
function fn(e2, t2, n2, r2 = H.tab) {
  let i2 = e2.w.root;
  if (!e2.v.it) {
    t2.add(new B(i2, { pad: [X(i2, 16), 0, 0, 0] }, { px: Z(i2, O.narrow ? 15 : 20), weight: 800, color: Q }, D(`ui.jade.none`), 1.3));
    return;
  }
  ({ od: pn, tam: yn, wash: Tn, road: An })[r2](e2, t2, n2);
}
function pn(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = ln(t2), o2 = Ut(), s2 = (e3) => X(r2, e3), d2 = (e3) => Z(r2, e3), f2 = O.dev === `phone`, m2 = t2.add(new M(r2, { dir: `col`, align: `stretch` })), _2 = (e3) => {
    e3 > 0 && m2.add(new M(r2, { h: s2(e3) }));
  }, v2 = (e3, t3, n3, i3 = 700) => new B(r2, { grow: 1, shrink: 1, w: 0 }, { px: d2(t3), weight: i3, color: n3 }, e3, 1.3), y2 = () => g(h(i2.od + 1)), b2 = (e3) => {
    if (e3 >= x) return;
    let t3 = l(e3 + 1);
    _2(o2.gSrc), m2.add(new Qe(r2, {}, { icon: W({ id: c(e3 + 1) }), iconSize: 36, title: D(`ui.jade.road.nextTitle`, { n: e3 + 1, name: k.item(c(e3 + 1)) }), sub: t3 ? D(`ui.jade.road.odMore`, { n: e3 + 1, m: t3, cap: u(e3 + 1) }) : D(`ui.jade.od.nextSub`), chevron: true, wrap: true }, () => {
      H.tab = `road`;
    }));
  }, S2 = () => {
    let t3 = _t(`ngocTuy`)?.src ?? [];
    if (!t3.length) return;
    _2(o2.gSrc);
    let n3 = (t4) => cn(t4.icon) ?? (() => Fe(e2.w.scene, Le(m2), tt(t4.text), t4.text));
    if (f2) {
      let e3 = t3[0], i3 = m2.add(new M(r2, { dir: `col`, align: `stretch`, pad: [0, s2(5), 0, s2(4)] })).add(new j(r2, { dir: `row`, align: `center`, h: s2(o2.srcH), gap: s2(9.5), pad: [0, s2(9.5), 0, s2(12)] }, `jade-src-card`, mn));
      i3.add(new V(r2, p.ngocTuy?.icon ?? `ngoc-tuy`, s2(o2.srcIc)));
      let a3 = i3.add(new M(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 }));
      a3.add(new I(r2, {}, { px: d2(o2.cap), weight: 800, color: Q }, 1.25, 1, `${k.item(q)} · ${D(`ui.itemInfo.from`)}`)), a3.add(new I(r2, {}, { px: d2(o2.srcSub), weight: 700, color: Y }, 1.25, 1, t3.map((e4) => tt(e4.text)).join(` · `))), i3.add(Vt(r2, s2(o2.chevW), s2(o2.chevH))), i3.onTap(n3(e3));
      return;
    }
    m2.add(new M(r2, { dir: `row`, pad: [0, 0, 0, s2(o2.padL)] })).add(en(r2, `${k.item(q)} · ${D(`ui.itemInfo.from`)}`, e2.tint, { px: d2(o2.cap), h: s2(31) })), _2(o2.gCap);
    for (let e3 of t3) m2.add(_n(r2, { icon: e3.icon, ic: s2(o2.srcIc), title: tt(e3.text), tpx: d2(o2.src), h: s2(o2.srcH), gap: s2(14), pad: [s2(5), s2(10)], chev: [s2(o2.chevW), s2(o2.chevH)] }, n3(e3)));
  };
  R(m2, () => JSON.stringify([i2.n, i2.od, i2.max, i2.it?.q, i2.it?.plus, i2.it?.star, i2.lv >= y2(), i2.left, i2.canBuy, i2.afford]), () => {
    let t3 = i2.it, n3 = i2.n, a3 = i2.max;
    if (n3 < 5) {
      let n4 = l(5), r3 = `+${pe(Math.round(w * 1e3 * n4) / 10)}`;
      dn(e2, m2, 5, { name: D(`ui.jade.od.early`, { n: 5 }), sub: D(`ui.jade.od.earlySub`, { n: 5, quest: k.quest(st(5)), m: n4, pct: pe(w * 100) }), gains: { cap: D(`ui.jade.od.gainCap`, { n: 5, m: n4 }), lines: rt(t3).slice(0, 3).map(([e3]) => [we(e3), r3]) } });
      return;
    }
    _2(o2.gTop);
    let c2 = i2.od >= a3, u2 = m2.add(new M(r2, { dir: `row`, align: `center`, minH: s2(o2.headH), gap: s2(o2.barGap), pad: [0, s2(o2.padR), 0, s2(o2.padL)] }));
    u2.add(en(r2, D(`ui.jade.od.title`, { n: i2.od, max: a3 }), e2.tint, { px: d2(o2.head), h: s2(o2.headH) })), a3 <= 10 ? u2.add(new yt(r2, {}, i2.od, a3)) : u2.add(Ft(r2, s2(o2.barW), s2(o2.barH), i2.od / a3, !f2)), u2.add(J(r2));
    let h2 = u2.add(new Ye(r2, { shrink: 0 }, D(`ui.jade.tab.od`), [[W(t3), D(`ui.jade.od.rule1`, { pct: pe(w * 100) })], [`upgrade`, D(`ui.jade.od.rule2`)], [`calendar`, D(`ui.jade.od.rule4`, { n: 1, cap: ce(at())?.cap ?? 0 })], [p.ngocTuy?.icon ?? `ngoc-tuy`, D(`ui.jade.od.rule3`)]], s2(o2.coin))).kids.find((e3) => e3 instanceof j);
    h2?.setSkin(`jade-od-help-${o2.coin}`, Bt), h2?.kids[0]?.style({ px: d2(o2.coin * 0.62), weight: 900, color: Q }), _2(o2.gRows);
    for (let [e3, n4, i3] of rt(t3, +!c2)) {
      let t4 = m2.add(new M(r2, { dir: `row`, align: `center`, minH: s2(o2.pitch), pad: [0, s2(o2.rowR), 0, s2(o2.dotX)] }));
      t4.add(new F(r2, s2(o2.dot), tn(e3) ?? `upgrade`)), t4.add(new M(r2, { w: s2(o2.nameGap), shrink: 0 })), t4.add(v2(we(e3), o2.name, Q)), t4.add(new I(r2, { shrink: 0 }, { px: d2(o2.val), weight: 800, color: !c2 && i3 !== n4 ? P.sub : Q }, 1.3, 1, fe(n4))), !c2 && i3 !== n4 && (t4.add(new M(r2, { w: s2(o2.nextGap), shrink: 0 })), t4.add(new I(r2, { shrink: 0, minW: s2(o2.nextW) }, { px: d2(o2.val), weight: 800, color: ke(n4, i3), align: `right` }, 1.3, 1, `→ ${fe(i3)}`)));
    }
    if (!c2 && i2.lv < y2()) _2(o2.gToday), m2.add(new M(r2, { dir: `row`, pad: [0, 0, 0, s2(4)] })).add(v2(D(`ui.jade.od.level`, { level: k.level(y2()) }), o2.today, Q, 800)), m2.add(new M(r2, { dir: `row`, pad: [s2(4), 0, 0, s2(4)] })).add(v2(D(`ui.jade.od.levelSub`), o2.cap, Y));
    else if (!c2 && n3 >= 5) {
      _2(o2.gToday);
      let e3 = m2.add(new M(r2, { dir: `row`, align: `center`, gap: 8, pad: [0, 0, 0, s2(4)] }));
      e3.add(v2(i2.left ? D(`ui.jade.od.today`, { n: i2.left }) : D(`ui.jade.od.todayNone`), o2.today, i2.left ? P.title : P.down)), !i2.left && i2.canBuy && i2.afford && e3.add(new Pt(r2, { shrink: 0 }, at()));
      let t4 = !i2.left && i2.canBuy && !i2.afford ? ht(i2.it, i2.tuy, i2.lt, i2.lv, 1) ?? `` : !i2.left && !i2.canBuy ? D(`ui.jade.od.todayBack`, { n: 1 }) : ``;
      t4 && m2.add(new M(r2, { dir: `row`, pad: [s2(4), 0, 0, s2(4)] })).add(v2(t4, o2.cap, Y));
    }
    c2 && (_2(o2.gToday), m2.add(new M(r2, { dir: `row`, pad: [0, 0, 0, s2(4)] })).add(v2(D(`ui.jade.od.full`, { max: a3 }), o2.today, Q, 800)), m2.add(new M(r2, { dir: `row`, pad: [s2(4), 0, 0, s2(4)] })).add(v2(n3 < x ? D(`ui.jade.od.fullSub`, { quest: k.quest(st(n3 + 1)) }) : D(`ui.jade.od.maxSub`), o2.cap, Y))), !c2 && ae(t3).tuy && S2(), b2(n3), f2 && _2(8);
  }, (t3) => e2.w.crash(t3)), R(n2, () => JSON.stringify([i2.n, i2.od, i2.max, i2.tuy, rn(i2.lt, i2.it && i2.n >= 5 ? ae(i2.it).linhThach : void 0), i2.lv, i2.left]), () => {
    let e3 = i2.it;
    if (i2.n < 5 || i2.od >= i2.max) return;
    let t3 = ae(e3), c2 = ht(e3, i2.tuy, i2.lt, i2.lv, i2.left), l2 = !O.narrow, u2 = O.short, f3 = (e4, t4, r3) => {
      if (l2) {
        e4.setSkin(Rt.key, Rt.spec);
        let i3 = n2.add(It(e4, d2(o2.chip), [t4, s2(o2.chipIc)]));
        i3.lay.pad = [0, s2(13), 0, s2(12)], i3.lay.gap = s2(6), i3.lay.h = s2(o2.chipH), i3.lay.minW = s2(r3);
      } else n2.add(u2 ? e4 : It(e4, d2(o2.chip), [t4, s2(o2.chipIc)]));
    }, m3 = p.ngocTuy?.icon ?? `ngoc-tuy`;
    t3.tuy && f3(new We(r2, {}, { glyph: m3, have: i2.tuy, need: t3.tuy, compact: true, glyphBare: l2 || u2, go: Nt(q, cn), ...!l2 && !u2 && { bare: true, cell: s2(o2.chipIc) } }), m3, o2.chipW[0]), f3(new We(r2, {}, { cur: `linhThach`, have: i2.lt, need: t3.linhThach, compact: true, glyphBare: true, ...!l2 && !u2 && { bare: true } }), Ct.linhThach, o2.chipW[1]), n2.add(J(r2));
    let h2 = t3.tuy > 0 && i2.tuy < t3.tuy, g2 = h2 ? null : c2, _3 = n2.add(new L(r2, u2 ? {} : { h: s2(o2.btnH) }, { variant: `gold`, size: `lg`, ...sn(), icon: `upgrade`, text: D(`ui.jade.od.go`), disabled: !!g2, reason: g2 ?? void 0, ...!u2 && { iconSize: s2(o2.btnIc), px: d2(o2.btn), dims: { minW: s2(o2.btnW), pad: [0, s2(l2 ? 20 : 12)], gap: s2(l2 ? 10 : 7) } } }, () => {
      if (h2) {
        Nt(q, cn)(_3);
        return;
      }
      let t4 = un(i2.it);
      a2.run(() => xe(`jadeNurture`, { uid: e3.uid }), { until: () => un(i2.it) !== t4 });
    }));
    z(_3, () => {
      _3.set({ busy: a2.on }), u2 || (_3.lay.h = s2(o2.btnH));
    });
  }, (t3) => e2.w.crash(t3));
}
var mn = { r: 7, fill: [[0, `#ffffff`], [1, `#f3f6fb`]], border: [1, `#e2e7f0`], drop: [[1, 4, je(0.07)]] }, $ = (e2, t2) => O.dev === `desktop` ? e2 : O.narrow ? t2 : e2 * 0.9, hn = (e2) => new j(e2, { h: 1 }, `jade-soft-rule`, { r: 0, fill: `#e4e8ef` });
function gn(e2, t2, n2, r2, i2) {
  let a2 = new Ye(e2, { shrink: 0 }, r2, i2, t2), o2 = a2.kids.find((e3) => e3 instanceof j);
  return o2?.setSkin(`jade-od-help-${t2}`, Bt), o2?.kids[0]?.style({ px: n2, weight: 900, color: Q }), a2;
}
function _n(e2, t2, n2) {
  let r2 = new M(e2, { dir: `row`, align: `center`, minH: t2.h, gap: t2.gap, pad: [0, t2.pad[1], 0, t2.pad[0]] });
  r2.add(new F(e2, t2.ic, t2.icon));
  let i2 = r2.add(new M(e2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 }));
  return i2.add(new B(e2, {}, { px: t2.tpx, weight: 800, color: Q }, t2.title, 1.25)), t2.sub && i2.add(new B(e2, {}, { px: t2.spx, weight: 600, color: Y }, t2.sub, 1.3)), r2.add(Vt(e2, t2.chev[0], t2.chev[1])), r2.onTap(n2), r2;
}
function vn(e2, t2, n2, r2) {
  let i2 = O.short, a2 = !O.narrow, o2 = new L(e2, i2 ? {} : { h: t2.h }, { variant: `gold`, size: `lg`, ...sn(), icon: t2.icon, text: t2.text, disabled: t2.disabled, reason: t2.reason, ...!i2 && { iconSize: t2.ic, px: t2.px, dims: { minW: t2.w, pad: [0, X(e2, a2 ? 22 : 14)], gap: X(e2, a2 ? 10 : 8) } } }, r2);
  return z(o2, () => {
    o2.set({ busy: n2.on }), i2 || (o2.lay.h = t2.h);
  }), o2;
}
function yn(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = i2.ui, o2 = ln(t2), s2 = (e3) => X(r2, e3), c2 = (e3) => Z(r2, e3), l2 = (e3, t3) => {
    let n3 = i2.it, r3 = un(n3);
    o2.run(() => xe(`jadeHeart`, { uid: n3.uid, at: e3, dir: t3 }), { until: () => un(i2.it) !== r3 });
  }, u2 = t2.add(new M(r2, { dir: `col`, align: `stretch` })), d2 = (e3) => {
    e3 > 0 && u2.add(new M(r2, { h: s2(e3) }));
  }, f2 = (e3) => (a2.node?.[0] === e3 ? a2.node[1] : null) ?? (e3 === i2.tamWait ? a2.pick : null) ?? i2.tam[e3] ?? null;
  R(u2, () => JSON.stringify([i2.n, i2.tam, i2.tamAt, a2.pick, a2.node]), () => {
    let t3 = i2.it, n3 = i2.tamWait;
    d2($(8, 4));
    let o3 = u2.add(new M(r2, { dir: `row`, align: `center`, minH: s2($(40, 28)), gap: s2($(12, 8)), pad: [0, s2($(2, 4)), 0, s2($(4, 4))] }));
    o3.add(new I(r2, { shrink: 0 }, { px: c2($(27, 17)), weight: 800, color: Q }, 1.2, 1, D(`ui.jade.tab.tam`))), o3.add(J(r2)), o3.add(gn(r2, s2($(33, 22)), c2($(20.5, 13.5)), D(`ui.jade.tab.tam`), [[W(t3), D(`ui.jade.tam.help1`, { a: C[0], b: C[1], c: C[2] })], [`scroll-unfurled`, D(`ui.jade.tam.help2`)]]));
    let l3 = (e3) => {
      let t4 = u2.add(new j(r2, { dir: `row`, align: `center`, gap: s2($(10, 8)), h: s2($(30, 26)), pad: [0, s2($(12, 10))] }, `jade-tam-lock`, { r: N.lg, fill: [[0, `#eef2f8`], [1, `#e4eaf3`]] }));
      t4.add(new F(r2, s2($(18, 14)), `padlock`)), t4.add(new B(r2, { grow: 1, shrink: 1, w: 0 }, { px: c2($(14, 10.5)), weight: 700, color: Q }, D(`ui.jade.tam.locked`, { at: e3 }), 1.2));
    }, f3 = s2($(46, 32)), p2 = s2($(24, 16)), m2 = s2($(12, 8)), h2 = (e3, t4) => {
      let n4 = new M(r2, { dir: `col`, align: `start`, gap: 0, shrink: 0 });
      n4.add(new I(r2, {}, { px: c2($(16.5, 11.5)), weight: 800, color: Q }, 1.2, 1, D(`ui.jade.tam.mark`, { i: e3 + 1, at: C[e3] })));
      for (let e4 of t4) n4.add(new I(r2, {}, { px: c2($(19.5, 13.5)), weight: 800, color: G[e4] }, 1.2, 1, K(e4)));
      return n4;
    }, g2 = h2(C.length - 1, y);
    g2.measure();
    let _2 = e2.infoW(), v2 = _2 - g2.mw - f3 - p2 - 5 * m2 < _2 * 0.4;
    g2.destroy();
    let b2 = (e3, t4) => {
      let n4 = u2.add(new j(r2, { dir: `row`, align: `center`, gap: m2, minH: s2($(76, 48)), pad: [s2($(6, 4)), s2($(12, 8))] }, `jade-tam-row`, { r: N.lg, fill: [[0, `#ffffff`], [1, `#f2f6fb`]], drop: [[1, 4, je(0.12)]] }));
      n4.add(new V(r2, `jade-tam-${t4}`, f3));
      let i3 = h2(e3, [t4]), o4 = v2 ? n4.add(new M(r2, { dir: `col`, align: `stretch`, gap: s2(2), grow: 1, shrink: 1, w: 0 })) : n4;
      o4.add(i3), o4.add(new B(r2, v2 ? {} : { grow: 1, shrink: 1, w: 0 }, { px: c2($(14, 10.5)), weight: 600, color: Q }, ct(ut(t4, e3).proc), 1.3)), n4.add(new F(r2, p2, `check-mark`)), n4.onTap(() => {
        a2.node = [e3, t4];
      }), d2($(8, 5));
    };
    if (n3 >= 0) {
      u2.add(new M(r2, { dir: `row`, pad: [s2(2), 0, 0, s2(4)] })).add(new B(r2, { grow: 1, shrink: 1, w: 0 }, { px: c2($(14.5, 10.5)), weight: 600, color: Y }, D(`ui.jade.tam.lead`), 1.3)), d2($(10, 6));
      let e3 = u2.add(new M(r2, { dir: `row`, align: `stretch`, gap: s2($(10, 7)) }));
      for (let t4 of y) {
        let i3 = a2.pick === t4, o4 = e3.add(new j(r2, { dir: `col`, align: `stretch`, gap: s2($(3, 3)), grow: 1, w: 0, pad: [s2($(10, 9)), s2($(6, 5)), s2($(12, 11)), s2($(6, 5))] }, `jade-tam-card-${i3}`, De(N.lg, i3 ? Ne : void 0)));
        o4.add(new M(r2, { dir: `row`, justify: `center` })).add(new V(r2, `jade-tam-${t4}`, s2($(55, 52)))), o4.add(new B(r2, {}, { px: c2($(19.5, 15)), weight: 800, color: G[t4], align: `center` }, K(t4), 1.15)), o4.add(new B(r2, {}, { px: c2($(14, 11)), weight: 600, color: Q, align: `center` }, Object.entries(ut(t4, n3).mods).map(([e4, t5]) => Te(e4, t5)).join(` · `), 1.25)), o4.onTap(() => {
          a2.pick = t4, a2.node = [n3, t4];
        });
      }
      a2.pick && (d2($(8, 5)), u2.add(new M(r2, { dir: `row`, pad: [0, s2(4), 0, s2(4)] })).add(new B(r2, { grow: 1, shrink: 1, w: 0 }, { px: c2($(13.5, 10)), weight: 600, color: Y }, ct(ut(a2.pick, n3).proc), 1.3))), d2($(12, 9));
      for (let e4 = 0; e4 < n3; e4++) i2.tam[e4] && b2(e4, i2.tam[e4]);
      for (let e4 = n3 + 1; e4 < C.length; e4++) l3(C[e4]), d2($(6, 4));
    } else d2($(8, 5)), C.forEach((e3, t4) => {
      let n4 = i2.tam[t4];
      if (!n4) {
        l3(e3), d2($(8, 5));
        return;
      }
      b2(t4, n4);
    });
    {
      let e3 = bt(i2.tam), t4 = i2.tam.length === C.length && new Set(i2.tam).size === 1 ? i2.tam[0] : void 0, n4 = u2.add(new M(r2, { dir: `row`, align: `center`, gap: s2($(8, 6)), pad: [s2(4), s2($(4, 6)), 0, s2($(4, 6))] }));
      e3 ? (n4.add(new I(r2, { shrink: 0 }, { px: c2($(18, 13)), weight: 800, color: t4 ? G[t4] : Lt }, 1.2, 1, e3.name)), n4.add(new B(r2, { grow: 1, shrink: 1, w: 0 }, { px: c2($(14, 10)), weight: 600, color: Y }, `— ${e3.sub}`, 1.3))) : n4.add(new B(r2, { grow: 1, shrink: 1, w: 0 }, { px: c2($(14, 10.5)), weight: 600, color: Y }, D(`ui.jade.res.none`), 1.3));
    }
    O.dev === `phone` && d2(8);
  }, (t3) => e2.w.crash(t3)), R(n2, () => JSON.stringify([i2.n, i2.tam, i2.tamAt, a2.pick, a2.node, i2.tuy, rn(i2.lt, i2.it ? se(i2.it).linhThach : void 0)]), () => {
    let t3 = i2.tamAt, u3 = i2.tamWait, d3 = { w: s2($(171, 112)), h: s2($(49, 43)), px: c2($(17.8, 11.5)), ic: s2($(30, 20)) };
    if (t3 === u3) {
      n2.add(J(r2));
      let e3 = a2.pick;
      e3 ? n2.add(vn(r2, { ...d3, w: s2($(171, 160)), px: c2($(17.8, 14.4)), icon: `jade-tam-${e3}`, text: D(`ui.jade.tam.pick`, { dir: K(e3) }) }, o2, () => {
        l2(t3, e3), a2.pick = null, a2.node = null;
      })) : n2.add(new M(r2, { dir: `row`, align: `center`, minH: d3.h, shrink: 1 })).add(new B(r2, { shrink: 1 }, { px: c2($(15, 12)), weight: 700, color: Y, align: `center` }, D(`ui.jade.tam.pickWhy`), 1.3)), n2.add(J(r2));
      return;
    }
    if (t3 >= i2.tam.length) return;
    let p2 = se(i2.it), m2 = f2(t3), h2 = [...p2.tuy ? [{ item: q, have: i2.tuy, need: p2.tuy }] : [], ...p2.linhThach ? [{ cur: `linhThach`, have: i2.lt, need: p2.linhThach }] : []];
    n2.add(J(r2)), h2.length || n2.add(bn(r2, D(`ui.jade.tam.swapFree`)));
    let g2 = n2.add(Gt(r2, { w: [220, 170], h: [62, 45], px: [19, 14], cpx: [16, 12], ic: [20, 15] }, { variant: `line`, text: D(`ui.jade.tam.wash`), costs: h2, isBusy: () => o2.on }, () => Sn(e2, g2, t3, l2, m2 && m2 !== i2.tam[t3] ? m2 : void 0)));
    z(g2, () => {
      g2.set({ busy: o2.on });
    }), n2.add(J(r2));
  }, (t3) => e2.w.crash(t3));
}
function bn(e2, t2) {
  let n2 = new M(e2, { dir: `row`, align: `center`, gap: X(e2, $(6, 4)), shrink: 1 });
  return n2.add(new F(e2, X(e2, $(18, 14)), `check-mark`)), n2.add(new B(e2, { shrink: 1 }, { px: Z(e2, $(14, 10.5)), weight: 800, color: P.up }, t2, 1.2)), n2;
}
function xn(e2, t2, n2, r2, i2 = true) {
  let a2 = ut(n2, r2), o2 = t2.add(new M(e2, { dir: `row`, align: `center`, gap: 8 }));
  i2 && o2.add(new V(e2, `jade-tam-${n2}`, O.short ? 20 : 26)), o2.add(Et(e2, `${xt(n2, r2)} · ${K(n2)}`, { w: `b`, c: G[n2], lay: { shrink: 0 } })), o2.add(Et(e2, Object.entries(a2.mods).map(([e3, t3]) => Te(e3, t3)).join(` · `), { fs: `sm`, w: 700, wrap: true, lay: { grow: 1, shrink: 1 } })), t2.add(Dt(e2, ct(a2.proc)));
}
function Sn(e2, t2, n2, r2, i2) {
  let a2 = e2.v, o2 = a2.it, s2 = a2.tam[n2], c2 = y.filter((e3) => e3 !== s2), l2 = i2 && c2.includes(i2) ? i2 : c2[0], u2 = se(o2), d2 = () => {
    let e3 = oe(o2, n2, l2, a2.tuy, a2.lt);
    return e3 === `tuy` ? D(`ui.smith.craft.why.mats`, { item: k.item(q), qty: u2.tuy - a2.tuy }) : e3 === `money` ? D(`ui.smith.craft.why.money`) : ``;
  }, f2 = jt(t2.scene, Le(t2), { title: D(`ui.jade.tam.swapTitle`, { i: n2 + 1 }), icon: W(o2), label: D(`ui.jade.tam.swapGo`, { dir: K(l2) }), blocked: !!d2(), why: d2() || void 0 }, (e3, t3) => {
    let r3 = e3.add(new M(t3, { dir: `row`, align: `center`, gap: 6 })), i3 = e3.add(new M(t3, { dir: `col`, align: `stretch`, gap: 2 })), o3 = () => {
      r3.clear(), i3.clear();
      for (let e4 of c2) r3.add(new He(t3, {}, { text: K(e4), on: e4 === l2, color: G[e4] }, () => {
        l2 = e4, o3(), f2.set({ label: D(`ui.jade.tam.swapGo`, { dir: K(l2) }), blocked: !!d2(), why: d2() || void 0 });
      }));
      xn(t3, i3, l2, n2);
    };
    if (o3(), e3.add(Dt(t3, D(`ui.jade.tam.swapKeep`))), !u2.tuy && !u2.linhThach) e3.add(Et(t3, D(`ui.jade.tam.swapFree`), { fs: `sm`, w: 700, c: A.success, wrap: true }));
    else {
      let n3 = e3.add(new M(t3, { dir: `row`, align: `center`, gap: 8 }));
      u2.tuy && n3.add(new We(t3, {}, { item: q, have: a2.tuy, need: u2.tuy, compact: true })), n3.add(new We(t3, {}, { cur: `linhThach`, have: a2.lt, need: u2.linhThach, compact: true }));
    }
  }, () => {
    r2(n2, l2), Ie();
  });
}
var Cn = () => {
  be(`mat`);
}, wn = (e2) => JSON.stringify([e2?.jv, e2?.jvp, e2?.jvt, e2?.jvn, e2?.jvf]);
function Tn(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = i2.ui, o2 = ln(t2), s2 = (e3) => X(r2, e3), c2 = (e3) => Z(r2, e3), l2 = O.dev === `phone`, u2 = (e3, t3) => {
    let n3 = wn(i2.it);
    o2.run(() => xe(e3, { ...t3, uid: i2.it?.uid }), { until: () => wn(i2.it) !== n3 });
  }, d2 = (e3) => {
    let t3 = i2.it?.jv?.length ?? 0, n3 = a2.locks;
    a2.locks = n3.includes(e3) ? n3.filter((t4) => t4 !== e3) : n3.length + 1 < t3 ? [...n3, e3] : n3;
  }, p2 = t2.add(new M(r2, { dir: `col`, align: `stretch` })), h2 = (e3) => {
    e3 > 0 && p2.add(new M(r2, { h: s2(e3) }));
  };
  R(p2, () => JSON.stringify([i2.n, i2.it?.q, wn(i2.it), a2.locks]), () => {
    let t3 = i2.it, n3 = t3.q ?? 3, o3 = t3.jv ?? [], g2 = t3.jvp;
    if (!o3.length) {
      let t4 = [...b].map((e3) => ({ k: e3, r: 100 })).sort((e3, t5) => f(t5, 5) - f(e3, 5)).slice(0, 3);
      dn(e2, p2, 5, { name: D(`ui.jade.wash.early`, { n: 5 }), sub: D(`ui.jade.wash.earlySub`, { n: 5, a: _(3), b: _(4), c: _(5) }), gains: { cap: D(`ui.tc.lock.gainLines`, { q: k.rarity(5) }), lines: t4.map((e3) => [U(e3.k), lt(e3, 5)]) } });
      return;
    }
    h2($(6, 2));
    let v2 = p2.add(new M(r2, { dir: `col`, align: `stretch`, pad: [0, s2($(3, 4)), 0, s2($(3, 4))] })), y2 = [D(`ui.jade.tab.wash`), [[`anvil-impact`, D(`ui.jade.wash.smith`, { item: { $: `item`, id: te } })], [Dn, D(`ui.jade.wash.rule1`, { costs: [0, 1, 2, 3, 4].map((e3) => re(e3, false)).join(` · `) })], [`calendar`, D(`ui.jade.wash.rule2`)], [`dice-six-faces-five`, D(`ui.jade.wash.odds`, { pct: pe(Math.round(ne * 1e3) / 10), red: 95 })], [W(t3), D(`ui.jade.wash.rule4`, { n: 150 })]]], x2 = s2($(62, 40)), C2 = Ze(v2, { lead: new Ke(r2, {}, { size: x2, face: `sky`, node: new V(r2, W(t3), Math.round(x2 * 0.66)) }), cap: D(`ui.jade.wash.lines`, { n: o3.length }), name: k.item(t3.id).split(` · `).pop(), help: y2, fit: { cap: c2($(13.5, 10.5)), name: c2($(18, 13)), sub: c2(14), coin: s2($(29, 22)), gap: s2($(11, 8)) } }).row.kids.find((e3) => e3 instanceof Ye)?.kids.find((e3) => e3 instanceof j);
    C2?.setSkin(`jade-od-help-${s2($(29, 22))}`, Bt), C2?.kids[0]?.style({ px: c2($(17, 13)), weight: 900, color: Q });
    let w2 = (e3) => ({ name: U(e3.k), val: lt(e3, n3), r: e3.r, red: e3.r >= 95, icon: `jade-tam-${S[e3.k]}` });
    if (g2) {
      h2(10), p2.add(qt(r2, o3.map(w2), g2.map(w2), [D(`ui.lt.ph.old`), D(`ui.jade.wash.new`)], e2.infoW())), h2($(12, 8)), p2.add(new B(r2, {}, { px: c2($(13, 10.5)), weight: 600, color: Y }, D(`ui.jade.wash.pendHint`), 1.3));
      return;
    }
    h2($(8, 5)), o3.forEach((e3, t4) => p2.add(En(r2, e3, n3, { on: a2.locks.includes(t4), toggle: () => d2(t4) }))), h2($(7, 4)), p2.add(hn(r2));
    let T2 = t3.jvt, ee2 = !!T2 && o3.some((e3, t4) => a2.locks.includes(t4) && e3.k === T2), E2 = p2.add(_n(r2, { icon: T2 ? `jade-tam-${S[T2]}` : W(t3), ic: s2($(30, 26)), title: D(`ui.jade.wash.wish`), tpx: c2($(18, 11.5)), sub: T2 ? U(T2) : D(`ui.jade.wash.wishNone`, { n: 150 }), spx: c2($(14.2, 10.5)), h: s2($(64, 42)), gap: s2($(12, 9)), pad: [s2($(15, 4)), s2($(6, 4))], chev: [s2($(8, 6)), s2($(14, 10))] }, () => kn(e2, E2, u2)));
    if (T2 && !ee2 ? p2.add(new Ot(r2, { pad: [0, s2(6), s2(6), s2(6)] }, { px: c2($(15, 11)), weight: 700, color: Q }, A.gold500, { h: s2($(10, 7)) })).set(t3.jvn ?? 0, 150, D(`ui.jade.wash.pity`, { n: 150 - (t3.jvn ?? 0), stat: U(T2) })) : ee2 && p2.add(new M(r2, { dir: `row`, pad: [0, s2(6), s2(6), s2(6)] })).add(new B(r2, { grow: 1, shrink: 1, w: 0 }, { px: c2($(15, 11)), weight: 600, color: Y }, D(`ui.jade.wash.wishHeld`), 1.3)), (_t(`tayNgocThach`)?.src ?? []).length) {
      p2.add(hn(r2)), h2($(11, 6));
      let e3 = p2.add(new M(r2, { dir: `row`, align: `center`, gap: s2(10), minH: s2($(36, 30)), pad: [0, 0, 0, s2($(5, 4))] }));
      l2 && e3.add(new V(r2, Dn, s2(22))), e3.add(new I(r2, l2 ? { grow: 1, shrink: 1 } : { shrink: 1 }, { px: c2($(16, 12)), weight: 700, color: Ht }, 1.3, 1, `${k.item(m)} · ${D(`ui.itemInfo.from`)}`)), e3.add(Vt(r2, s2($(9, 6)), s2($(14, 10)))), e3.onTap(() => Nt(m, ot(m, Cn))(e3));
    }
    l2 && h2(8);
  }, (t3) => e2.w.crash(t3)), R(n2, () => JSON.stringify([!!i2.it?.jv?.length, !!i2.it?.jvp, a2.locks.length, i2.free, i2.stones]), () => {
    if (!i2.it?.jv?.length) return;
    if (i2.it.jvp) {
      n2.add(J(r2));
      let e4 = (e5) => ({ size: `md`, variant: e5 ? `gold` : `line`, dims: { h: s2($(46, 38)), minW: s2(e5 ? $(162, 141) : $(124, 110)) }, px: c2($(18, 14)) }), t4 = n2.add(new L(r2, { shrink: 0 }, { ...e4(false), text: D(`ui.jade.wash.keep`) }, () => u2(`jadeWashKeep`, { take: false }))), i3 = n2.add(new L(r2, { shrink: 0 }, { ...e4(true), text: D(`ui.jade.wash.take`) }, () => u2(`jadeWashKeep`, { take: true })));
      z(i3, () => {
        t4.set({ busy: o2.on }), i3.set({ busy: o2.on });
      });
      return;
    }
    let e3 = i2.stones, t3 = re(a2.locks.length, i2.free), l3 = e3 < t3, d3 = n2.add(It(Xe(new We(r2, {}, { item: m, have: e3, need: t3, compact: true, go: Nt(m, ot(m, Cn)), bare: O.narrow })), c2($(16, 12))));
    O.short || (d3.lay.h = s2($(46, 40)), d3.lay.pad = [0, s2($(14, 10)), 0, s2($(8, 6))], d3.lay.gap = s2($(10, 8))), i2.free && n2.add(bn(r2, D(`ui.jade.wash.free`))), n2.add(J(r2));
    let f2 = n2.add(vn(r2, { icon: Dn, text: D(`ui.jade.wash.go`), w: s2($(200, 150)), h: s2($(49, 43)), px: c2($(17.8, 13)), ic: s2($(30, 20)) }, o2, () => {
      l3 ? On(f2, t3 - e3) : u2(`jadeWash`, { locks: a2.locks });
    }));
    if (t3) {
      let n3 = new M(r2, { dir: `row`, align: `center`, gap: s2(4), shrink: 0 });
      n3.add(new Me(r2, {}, { px: c2($(17.8, 13)), weight: 800, color: l3 ? A.danger : Lt }, fe(e3))), n3.add(new Me(r2, {}, { px: c2($(17.8, 13)), weight: 800, color: Q }, `/ ${fe(t3)}`)), f2.add(n3), f2.kids.splice(f2.kids.indexOf(n3), 1), f2.kids.splice(f2.kids.indexOf(f2.label), 0, n3), z(n3, () => {
        n3.c.setAlpha(+!o2.on);
      });
    }
  }, (t3) => e2.w.crash(t3));
}
function En(e2, t2, n2, r2) {
  let i2 = (t3) => X(e2, t3), a2 = (t3) => Z(e2, t3), o2 = t2.r >= 95, s2 = o2 ? A.danger : Q, c2 = new M(e2, { dir: `row`, align: `center`, minH: i2($(38, 30)), pad: [0, i2($(2, 4)), 0, i2($(3, 4))] });
  if (O.narrow && !O.short) {
    let t3 = c2.add(new j(e2, { w: i2(26), h: i2(26), shrink: 0, dir: `row`, align: `center`, justify: `center` }, `jade-wash-lock-${r2.on}`, De(N.md, r2.on ? Ne : void 0)));
    t3.add(new F(e2, i2(16), r2.on ? `padlock` : `padlock-open`)), t3.tapFloor = false, t3.tapMin = 30, t3.onTap(r2.toggle);
  } else c2.add(new He(e2, {}, { text: ``, size: `sm`, icon: r2.on ? `padlock` : `padlock-open`, on: r2.on }, r2.toggle));
  c2.add(new M(e2, { w: i2($(10, 8)), shrink: 0 })), c2.add(new F(e2, i2($(20, 17)), `jade-tam-${S[t2.k]}`)), c2.add(new M(e2, { w: i2($(11, 8)), shrink: 0 })), c2.add(new B(e2, { grow: 1, shrink: 1, w: 0 }, { px: a2($(14, 13)), weight: o2 ? 800 : 700, color: s2 }, U(t2.k), 1.25)), c2.add(new I(e2, { shrink: 0 }, { px: a2($(14.5, 13)), weight: 800, color: s2 }, 1.3, 1, lt(t2, n2))), c2.add(new M(e2, { w: i2($(14, 9)), shrink: 0 }));
  let l2 = c2.add(new M(e2, { w: i2($(52, 38)), dir: `col`, align: `stretch`, justify: `center`, shrink: 0, minH: i2(16) }));
  return l2.add(Ft(e2, i2($(52, 38)), i2($(6, 4.5)), t2.r / 100, false, o2 ? `#d9473a` : `#8fb0e6`)), l2.onTap(() => Fe(l2.scene, Le(l2), `${pe(t2.r)} · ${D(`ui.ml.rTip`, { red: 95 })}`)), c2;
}
var Dn = p.tayNgocThach?.icon ?? `tay-ngoc-thach`;
function On(e2, t2) {
  Re(e2.scene, Le(e2), (e3, n2, r2) => {
    let i2 = e3.add(new M(r2, { dir: `row`, align: `center`, gap: 8, pad: [0, 24, 0, 0] }));
    i2.add(new V(r2, Dn, O.narrow ? 32 : 40)), i2.add(Et(r2, D(`ui.smith.craft.why.mats`, { item: k.item(m), qty: t2 }), { fs: O.narrow ? `lg` : `xl`, w: 800, wrap: true, lay: { grow: 1, shrink: 1 } })), e3.add(Je(r2, gt(m)));
  }, { width: 340 });
}
function kn(e2, t2, n2) {
  let r2 = e2.v.it?.jvt;
  Re(t2.scene, Le(t2), (i2, a2, o2) => {
    let s2 = O.narrow, c2 = ze(t2.scene, 400) - 28, l2 = i2.add(new M(o2, { dir: `row`, align: `center`, gap: 8, pad: [0, 26, 0, 0] }));
    l2.add(new Ke(o2, {}, { size: s2 ? 36 : 44, icon: Dn, glyph: true })), l2.add(Et(o2, D(`ui.jade.wash.wishPick`), { fs: s2 ? `lg` : `xl`, w: 800, wrap: true, lay: { shrink: 1 } })), l2.add(new Ye(o2, { shrink: 0 }, D(`ui.jade.wash.wish`), [[W(e2.v.it), D(`ui.jade.wash.rule4`, { n: 150 })]], s2 ? 24 : 26));
    for (let e3 of [`sat`, `linh`, `ho`]) {
      let t3 = i2.add(new M(o2, { dir: `row`, align: `center`, gap: 6, pad: [6, 0, 0, 0] }));
      t3.add(new V(o2, `jade-tam-${e3}`, s2 ? 20 : 24)), t3.add(Et(o2, K(e3), { fs: s2 ? `sm` : `md`, w: 800, c: G[e3] }));
      let a3 = $e(o2, O.short ? 13 : 14), l3 = Tt(o2, c2, a3, (s2 ? 18 : 20) + 16), u2 = i2.add(new et(o2, {}, { cols: 2, gap: 6, rowGap: 6, stretch: true, width: () => c2, span: l3.span }));
      for (let t4 of l3.order(b.filter((t5) => S[t5] === e3), U)) u2.add(l3.mark(new L(o2, {}, { size: O.ctl, variant: `soft`, skin: wt(t4 === r2), ink: A.ink900, icon: tn(t4), iconSize: s2 ? 18 : 20, text: U(t4), dims: { h: s2 ? 34 : 36, pad: [0, 6], gap: 4 }, px: a3 }, () => {
        n2(`jadeWashWish`, { key: t4 }), Ie();
      }), U(t4)));
    }
    r2 && a2.add(new L(o2, { grow: 1 }, { size: O.ctl, variant: `line`, icon: `cancel`, text: D(`ui.jade.wash.wishClear`) }, () => {
      n2(`jadeWashWish`, { key: null }), Ie();
    }));
  }, { width: 400 });
}
function An(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = i2.ui, o2 = (e3) => X(r2, e3), s2 = (e3) => Z(r2, e3), d2 = !O.narrow, f2 = O.short, m2 = t2.add(new M(r2, { dir: `col`, align: `stretch` })), h2 = (e3) => {
    e3 > 0 && m2.add(new M(r2, { h: o2(e3) }));
  };
  R(m2, () => JSON.stringify([i2.n, i2.it?.plus, i2.it?.q, i2.tuy, i2.lv, a2.peek]), () => {
    let t3 = i2.n, n3 = a2.peek, f3 = n3 ?? Math.min(t3 + 1, x), g2 = (e3, t4) => {
      let n4 = new M(r2, { dir: `row`, align: `center`, gap: o2($(8, 6)), minH: o2($(24, 18)), pad: [0, o2($(9, 4)), 0, o2($(2, 4))] });
      return n4.add(jn(r2, o2($(10, 8)))), n4.add(new B(r2, t4 ? { grow: 1, shrink: 1, w: 0 } : { shrink: 1 }, { px: s2($(15.5, 13)), weight: 800, color: P.title }, e3, 1.2)), t4 && n4.add(gn(r2, o2($(27, 20)), s2($(16, 12.5)), D(`ui.jade.tab.road`), [[`anvil-impact`, D(`ui.jade.road.smithSub`)]])), n4;
    }, _2 = (e3, t4) => m2.add(g2(e3, t4)), y2 = () => {
      d2 || (h2(6), m2.add(hn(r2)), h2(4));
    }, b2 = (e3) => {
      let t4 = [v[e3] ? D(`ui.jade.road.qUp`, { rarity: k.rarity(v[e3]) }) : ``, l(e3) ? D(`ui.jade.road.odMore`, { n: e3, m: l(e3), cap: u(e3) }) : ``].filter(Boolean);
      if (!t4.length) return;
      d2 ? h2(12) : y2();
      let n4 = m2.add(new M(r2, { dir: `row`, align: `center`, gap: o2($(10, 7)), pad: [0, 0, 0, o2($(4, 4))] }));
      n4.add(zt(r2, o2($(24, 17)))), n4.add(new B(r2, { grow: 1, shrink: 1, w: 0 }, { px: s2($(15.6, 10.5)), weight: 800, color: P.warn }, t4.join(` · `), 1.25));
    }, S2 = (e3) => {
      v[e3] && m2.add(new B(r2, { pad: [0, 0, 0, o2($(22, 6))] }, { px: s2($(14, 10)), weight: 700, color: P.up }, D(`ui.jade.road.qUp`, { rarity: k.rarity(v[e3]) }), 1.3)), l(e3) && m2.add(new B(r2, { pad: [0, 0, 0, o2($(22, 6))] }, { px: s2($(13.5, 9.5)), weight: 600, color: Y }, D(`ui.jade.road.odMore`, { n: e3, m: l(e3), cap: u(e3) }), 1.3));
    };
    if (h2($(4, 2)), m2.add(new Mn(r2, e2.infoW(), t3, n3, (e3) => {
      a2.peek = e3 === t3 || e3 === n3 ? null : e3;
    }, void 0)), d2 ? h2(10) : y2(), f3 === t3 + 1) {
      _2(D(`ui.jade.road.nextTitle`, { n: f3, name: k.item(c(f3)) }), true), h2($(6, 4));
      let e3 = m2.add(new M(r2, d2 ? { dir: `row`, align: `center`, gap: o2(30), pad: [0, 0, 0, o2(18)] } : { dir: `col`, align: `stretch`, gap: o2(4), pad: [0, 0, 0, o2(6)] }));
      e3.add(new M(r2, { dir: `row`, shrink: 0 })).add(new V(r2, W({ id: c(f3) }), o2($(80, 44))));
      let n4 = e3.add(new M(r2, { dir: `col`, align: `stretch`, gap: o2($(2, 2)), grow: 1, shrink: 1, w: 0 })), a3 = p[c(f3)]?.reqLevel ?? 0, l2 = E[t3 - 1] ?? 0, u2 = T[t3 - 1] ?? 0, g3 = (e4, t4, i3) => {
        let a4 = n4.add(new M(r2, { dir: `row`, align: `start`, gap: o2($(10, 7)), ...i3 && { minH: o2($(28, 22)) } }));
        i3 && a4.onTap(i3), a4.add(new M(r2, { dir: `row`, pad: [o2($(1, 1)), 0, 0, 0] })).add(new V(r2, e4 === null ? W({ id: c(f3) }) : e4 ? `check-mark` : `cross-mark`, o2($(19, 14)))), a4.add(new B(r2, i3 ? { shrink: 1 } : { grow: 1, shrink: 1, w: 0 }, { px: s2($(14.8, 10.5)), weight: e4 === false ? 700 : 600, color: Q }, t4, 1.3)), i3 && a4.add(new M(r2, { dir: `row`, pad: [o2($(4, 3)), 0, 0, 0] })).add(Vt(r2, o2($(8, 6)), o2($(13, 10))));
      };
      g3(i2.lv >= a3, D(`ui.jade.road.req.level`, { level: k.level(a3) }), i2.lv >= a3 ? void 0 : () => _e(`canhGioi`)), l2 && g3((i2.it?.plus ?? 0) >= l2, D(`ui.jade.road.req.plus`, { plus: l2, now: i2.it?.plus ?? 0 })), u2 && g3(i2.tuy >= u2, D(`ui.jade.road.req.tuy`, { tuy: u2, have: i2.tuy })), g3(null, D(`ui.jade.road.req.quest`, { quest: k.quest(st(f3)) })), b2(f3);
    } else {
      _2(D(`ui.jade.road.stage`, { n: f3, name: k.item(c(f3)) }), true);
      let e3 = m2.add(new M(r2, { dir: `col`, align: `stretch`, gap: o2(4), pad: [o2(4), o2(6), 0, o2($(22, 6))] })), n4 = p[c(f3)]?.desc ? k.itemDesc(c(f3)) : ``;
      n4 && e3.add(new B(r2, {}, { px: s2($(14, 10)), weight: 500, color: Y, italic: true }, n4, 1.35)), e3.add(new B(r2, {}, { px: s2($(13, 9.5)), weight: 700, color: f3 === t3 ? t3 >= x ? P.up : P.title : P.off }, D(f3 < t3 ? `ui.jade.road.passed` : f3 === t3 ? t3 >= x ? `ui.jade.road.done` : `ui.jade.road.here` : `ui.jade.road.notYet`), 1.3)), S2(f3);
    }
    let C2 = Array.from({ length: Math.min(3, x - f3) }, (e3, t4) => f3 + 1 + t4);
    if (C2.length) {
      h2($(12, 8));
      let e3 = m2.add(new M(r2, { dir: `row`, align: `center`, gap: o2($(10, 7)), minH: o2($(34, 28)), pad: [0, 0, 0, o2($(4, 4))] }));
      e3.add(new F(r2, o2($(24, 18)), `upgrade`)), e3.add(new I(r2, { shrink: 1 }, { px: s2($(16, 12)), weight: 800, color: P.link }, 1.2, 1, D(`ui.jade.road.ahead`))), e3.add(Vt(r2, o2($(8, 6)), o2($(13, 10)))), e3.onTap(() => {
        a2.peek = C2[0];
      });
    }
    if (t3 >= x && !C2.length) {
      h2($(10, 6));
      let e3 = m2.add(new Be(r2, {}, { bare: true })), t4 = (t5, n4, i3, a3) => e3.rows.add(new Qe(r2, {}, { icon: n4, iconSize: o2($(30, 24)), title: i3, sub: a3, wrap: true, chevron: true }, () => {
        H.tab = t5;
      }));
      t4(`od`, W(i2.it), D(`ui.jade.tab.od`), D(`ui.jade.od.title`, { n: i2.od, max: i2.max })), t4(`tam`, i2.tam[0] ? `jade-tam-${i2.tam[0]}` : `upgrade`, D(`ui.jade.tab.tam`), i2.tam.map(K).join(` · `)), t4(`wash`, Dn, D(`ui.jade.tab.wash`), D(`ui.jade.wash.lines`, { n: i2.it?.jv?.length ?? 0 }));
    }
    O.dev === `phone` && h2(8);
  }, (t3) => e2.w.crash(t3)), R(n2, () => JSON.stringify([i2.n, i2.tuy]), () => {
    let e3 = i2.n < x ? T[i2.n - 1] ?? 0 : 0;
    if (e3) {
      let t3 = n2.add(It(Xe(new We(r2, {}, { item: q, have: i2.tuy, need: e3, compact: true, go: Nt(q, cn), bare: O.narrow })), s2($(18, 12.5))));
      f2 || (t3.lay.h = o2($(46, 40)), t3.lay.pad = [0, o2($(12, 10)), 0, o2($(7, 6))], t3.lay.gap = o2($(8, 7)));
    }
    n2.add(J(r2)), n2.add(new L(r2, { shrink: 0 }, { size: `md`, variant: `line`, icon: `anvil-impact`, text: D(`ui.item.toSmith`), dims: { h: o2($(46, 40)), minW: o2($(150, 110)), pad: [0, o2($(14, 10))] }, px: s2($(18, 13)) }, () => vt({ npc: `smith` })));
  }, (t3) => e2.w.crash(t3));
}
var jn = (e2, t2) => new Pe(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, n2) => {
  let r2 = e3.createLinearGradient(0, 0, 0, n2);
  r2.addColorStop(0, `#4f8ef0`), r2.addColorStop(1, `#2457c5`), e3.fillStyle = r2, e3.beginPath(), e3.moveTo(n2 / 2, 0), e3.lineTo(n2, n2 / 2), e3.lineTo(n2 / 2, n2), e3.lineTo(0, n2 / 2), e3.closePath(), e3.fill();
}), Mn = class extends M {
  rail;
  constructor(e2, t2, n2, r2, i2, a2) {
    let o2 = O.short, s2 = O.narrow && !o2, l2 = 1.5, u2 = (e3) => (e3 - 0 * (x - 1)) / (x - 1 + l2), d2 = u2(t2), f2 = Math.floor(Math.min(o2 ? 34 : 46, d2 * 1.25)), p2 = Math.floor(Math.min(o2 ? 44 : 60, d2 * l2 * 1.2)), m2 = new j(e2, { dir: `row`, align: `center`, pad: o2 ? [1, 6] : [2, 9] }, `jade-here-pill`, { r: N.pill, fill: [[0, `#ffad3d`], [1, `#f08a18`]], border: [1, `#dc700c`], drop: [[1, 0, je(0.18)]] });
    m2.add(new Me(e2, {}, { px: s2 ? Z(e2, 10.5) : e2.fs(o2 ? `micro` : `sm`), weight: 800, color: `#ffffff`, align: `center` }, D(`ui.jade.road.here`))), m2.measure();
    let h2 = o2 ? Math.ceil(m2.mh) + 2 : 30, g2 = o2 ? 12 : 18;
    super(e2, { dir: `row`, align: `start`, gap: 0, pad: [0, 0, 2, 0] });
    let _2 = (e3, t3) => {
      let r3 = u2(e3), i3 = (e4) => e4 === n2 ? r3 * l2 : r3, a3 = 0;
      for (let e4 = 1; e4 < t3; e4++) a3 += i3(e4) + 0;
      return a3 + i3(t3) / 2;
    }, v2 = h2 + 2 + p2 + 2 + g2 / 2;
    this.rail = this.add(new Pe(e2, { abs: { x: 0, y: 0 } }, (e3, t3, r3) => {
      let i3 = _2(r3 / t3, 1) * t3, a3 = _2(r3 / t3, n2) * t3, s3 = _2(r3 / t3, x) * t3, c2 = v2 * t3;
      e3.lineCap = `round`, e3.lineWidth = (o2 ? 4 : 6) * t3, e3.strokeStyle = A.sky300, e3.beginPath(), e3.moveTo(a3, c2), e3.lineTo(s3, c2), e3.stroke();
      let l3 = e3.createLinearGradient(0, c2 - 3 * t3, 0, c2 + 3 * t3);
      l3.addColorStop(0, `#ffe08a`), l3.addColorStop(1, `#e9a920`), e3.strokeStyle = l3, e3.beginPath(), e3.moveTo(i3, c2), e3.lineTo(a3, c2), e3.stroke(), e3.fillStyle = A.sky400;
      for (let i4 = n2 + 1; i4 <= x; i4++) e3.beginPath(), e3.arc(_2(r3 / t3, i4) * t3, c2, 3.5 * t3, 0, Math.PI * 2), e3.fill();
      let u3 = (o2 ? 6 : 8.5) * t3;
      for (let i4 = 1; i4 < n2; i4++) {
        let n3 = _2(r3 / t3, i4) * t3;
        e3.fillStyle = `#3fae49`, e3.strokeStyle = `#ffffff`, e3.lineWidth = 1.5 * t3, e3.beginPath(), e3.arc(n3, c2, u3, 0, Math.PI * 2), e3.fill(), e3.stroke(), e3.lineWidth = 2.2 * t3, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(n3 - u3 * 0.45, c2 + u3 * 0.02), e3.lineTo(n3 - u3 * 0.1, c2 + u3 * 0.38), e3.lineTo(n3 + u3 * 0.48, c2 - u3 * 0.36), e3.stroke();
      }
    }));
    for (let t3 = 1; t3 <= x; t3++) {
      let a3 = t3 === n2, u3 = a3 ? p2 : f2, d3 = r2 === t3, _3 = this.add(new M(e2, { dir: `col`, align: `center`, gap: 2, grow: a3 ? l2 : 1, basis0: true })), v3 = _3.add(new M(e2, { h: h2, dir: `col`, align: `center`, justify: `start` }));
      a3 && (v3.add(m2), o2 || v3.add(new Pe(e2, { w: 10, h: 5 }, (e3, t4, n3) => {
        e3.fillStyle = `#f08a18`, e3.beginPath(), e3.moveTo(0, 0), e3.lineTo(n3, 0), e3.lineTo(n3 / 2, 5 * t4), e3.closePath(), e3.fill();
      })));
      let y2 = _3.add(new M(e2, { w: u3, h: p2 }));
      a3 ? y2.add(new Pe(e2, { abs: { x: -8, y: (p2 - u3) / 2 - 8 }, w: u3 + 16, h: u3 + 16 }, (e3, t4, n3) => {
        let r3 = n3 / 2, i3 = e3.createRadialGradient(r3, r3, 0, r3, r3, r3);
        i3.addColorStop(0, `rgba(255, 246, 205, 0.95)`), i3.addColorStop(0.6, `rgba(255, 214, 110, 0.7)`), i3.addColorStop(1, `rgba(255, 200, 80, 0)`), e3.fillStyle = i3, e3.beginPath(), e3.arc(r3, r3, r3, 0, Math.PI * 2), e3.fill();
      })) : d3 && y2.add(new Pe(e2, { abs: { x: -3, y: (p2 - u3) / 2 - 3 }, w: u3 + 6, h: u3 + 6 }, (e3, t4, n3) => {
        e3.fillStyle = `rgba(255,255,255,0.85)`, e3.strokeStyle = A.sky500, e3.lineWidth = 2.5, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2 - 2, 0, Math.PI * 2), e3.fill(), e3.stroke();
      }));
      let b2 = (p2 - u3) / 2 + (a3 ? 0 : 4), x2 = y2.add(new St(e2, { abs: { x: 0, y: b2 }, w: u3, h: u3 }, de(`icon/${W({ id: c(t3) })}`), t3 > n2 ? { filter: `saturate(0) brightness(1.75)` } : {}));
      if (t3 > n2) {
        x2.c.setAlpha(0.7);
        let t4 = Math.round(u3 * 0.5);
        y2.add(new St(e2, { abs: { x: Math.round((u3 - t4) / 2 - u3 * 0.06), y: Math.round(b2 + u3 * 0.3) }, w: t4, h: t4 }, de(`icon/padlock`), { filter: `saturate(0) brightness(0.5)` }));
      }
      _3.add(new M(e2, { h: g2, w: g2 })), a3 ? _3.add(new j(e2, { dir: `row`, align: `center`, justify: `center`, minW: o2 ? 18 : 28, h: o2 ? 18 : 28, pad: [0, 4] }, `jade-here-n`, { r: N.pill, fill: `#fdf1cf`, border: [1, `#efd79c`], drop: [[1, 0, je(0.12)]] })).add(new Me(e2, {}, { px: e2.fs(o2 ? `xs` : `lg`), weight: 800, color: A.ink900, align: `center` }, String(t3))) : _3.add(new Me(e2, {}, { px: s2 ? Z(e2, 10.5) : e2.fs(o2 ? `micro` : `md`), weight: d3 ? 800 : 700, color: t3 > n2 ? P.off : P.title, align: `center` }, String(t3))), _3.onTap(() => i2(t3));
    }
    a2 && (a2.lay.abs = { x: 0, y: 0 }, this.add(a2));
  }
  arrange(e2, t2, n2, r2) {
    this.rail.lay.w = n2, this.rail.lay.h = r2, super.arrange(e2, t2, n2, r2);
  }
}, Nn = (e2, t2, n2, r2, i2) => e2.add(new Oe(e2.root, { abs: { x: t2, y: n2 }, w: r2, h: r2 }).src(`ui:${i2}`, de(i2))), Pn = [[0.24, -0.378, 0.235], [0.347, 0.265, 0.235], [-0.398, -0.016, 0.255]], Fn = [[0, -0.354, 0.2], [0.346, 0.135, 0.19], [-0.333, 0.135, 0.2]];
function In(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = a2.k, s2 = Se();
  e2.add(new Jt(a2, r2, i2.tint, void 0, i2.grade)).lay.abs = { x: t2 - r2 / 2, y: n2 - r2 / 2 };
  let c2 = Math.round(r2 * (i2.tall ? 0.57 : 0.69)), l2 = t2 + r2 * (i2.tall ? 8e-3 : 0.01), u2 = n2 + r2 * (i2.tall ? 0.024 : 0.01), d2 = r2 * 0.47, f2 = r2 * 0.06, p2 = n2 + r2 * 0.316;
  e2.add(new Pe(a2, { abs: { x: l2 - d2 / 2, y: p2 - f2 / 2 }, w: d2, h: f2 }, (e3, t3, n3, r3) => {
    let i3 = e3.createRadialGradient(n3 / 2, n3 / 2, 0, n3 / 2, n3 / 2, n3 / 2);
    i3.addColorStop(0, `rgba(38,72,60,0.42)`), i3.addColorStop(0.7, `rgba(38,72,60,0.18)`), i3.addColorStop(1, `rgba(38,72,60,0)`), e3.save(), e3.scale(1, r3 / n3), e3.fillStyle = i3, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2, 0, Math.PI * 2), e3.fill(), e3.restore();
  }));
  let m2 = Nn(e2, l2 - c2 / 2, u2 - c2 / 2, c2, ue(`icon/${i2.icon}`) ? `icon/${i2.icon}.big` : `icon/${i2.icon}`);
  i2.dim && (m2.c.setAlpha(0.55), m2.img.setTint(13160668));
  let h2 = i2.tall ? Fn : Pn, g2 = [];
  if (i2.seals.forEach((a3, o3) => {
    let s3 = h2[o3];
    if (!s3) return;
    let c3 = Math.round(r2 * s3[2]), l3 = Nn(e2, t2 + r2 * s3[0] - c3 / 2, n2 + r2 * s3[1] - c3 / 2, c3, `icon/jade-tam-${a3 ?? `linh`}`);
    a3 || (l3.img.setTint(15326400), l3.c.setAlpha(0.8)), i2.tap && (l3.tapMin = 40, l3.onTap(() => i2.tap(o3))), g2.push(l3);
  }), s2) return;
  let _2 = { t: 0 }, v2 = e2.scene.tweens.add({ targets: _2, t: 1, duration: 4e3, repeat: -1, ease: `Linear`, onUpdate: () => {
    if (!m2.c.active) return;
    let e3 = _2.t * Math.PI * 2;
    m2.img.y = (c2 / 2 - 3 - 3 * Math.sin(e3)) * o2, g2.forEach((t3, n3) => {
      t3.img.y = (t3.lay.h / 2 - 1.5 * Math.sin(e3 + 1.3 + n3 * 2.1)) * o2;
    });
  } });
  m2.c.once(on.GameObjects.Events.DESTROY, () => v2.remove());
}
var Ln = { id: `jade`, title: () => D(`ui.win.jade`), get icon() {
  return W(dt(he, H.uid));
}, width: 920, phoneFrame: 634, get tall() {
  return Kt();
}, get maxHeight() {
  return Kt() ? 680 : void 0;
}, make: zn }, Rn = () => [[`od`, D(`ui.jade.tab.od`), { icon: `ngoc-tuy` }], [`tam`, D(`ui.jade.tab.tam`), { icon: `jade-tam-linh` }], [`wash`, D(`ui.jade.tab.wash`), { icon: `tay-ngoc-thach` }], [`road`, D(`ui.jade.tab.road`), { icon: `lightning-helix` }]];
function zn(e2) {
  let t2 = e2.root, r2 = new an(), i2 = (t3) => e2.crash(t3), a2 = O.dev === `tablet`, o2 = O.dev === `phone` || a2 && e2.inner() < 700, l2 = O.short, u2 = O.dev === `phone` && !l2, d2 = (e3, n2, r3 = X(t2, e3) * 0.6) => l2 ? r3 : X(t2, u2 ? n2 : e3), f2 = (e3, n2, r3 = t2.fs(`lg`)) => l2 ? r3 : Z(t2, u2 ? n2 : e3), p2 = Zt(A.jade500);
  if (O.dev === `desktop`) {
    let n2 = e2.body.content.lay.pad ?? 0, r3 = typeof n2 == `number` ? [n2, n2, n2, n2] : n2.length === 2 ? [n2[0], n2[1], n2[0], n2[1]] : n2;
    e2.body.content.lay.pad = [r3[0] - X(t2, 2.5), r3[1], r3[2], r3[3]], e2.body.content.lay.gap = X(t2, 6);
  }
  let m2 = e2.body.content.lay.pad ?? 0, h2 = typeof m2 == `number` ? [m2, m2, m2, m2] : m2.length === 2 ? [m2[0], m2[1], m2[0], m2[1]] : m2, g2 = e2.body.content.add(new Qt(t2, { dir: `col`, align: `stretch` }, { tint: p2, edge: () => [h2[3], h2[0], h2[1], 0] }));
  e2.body.pin(g2);
  let _2 = () => e2.foot.setSkin(`win-foot-so-${p2.paper}`, { r: N.xl - 5, flat: `top`, fill: p2.paper });
  _2();
  let v2 = g2.add(new Ve(t2, {}, { items: Rn(), value: H.tab }, (e3) => {
    H.tab = e3, r2.ui.peek = null, r2.ui.node = null, r2.ui.locks = [];
  }));
  z(v2, () => {
    v2.value = H.tab;
  }, i2), e2.scene.data.set(`jade`, { tab: (e3) => {
    H.tab = e3;
  } });
  let y2 = e2.body.content.add(new Qt(t2, { dir: o2 ? `col` : `row`, align: `stretch`, grow: 1, gap: o2 ? 0 : d2(12, 0, 8) }, { tint: p2, clouds: [o2 ? `tr` : `bl`], cloudW: d2(146, 66, 80), cloudY: o2 ? d2(0, 58, 0) : 0, edge: () => [h2[3], Math.max(0, e2.body.offsetOf(y2) - h2[0] - g2.mh), h2[1], h2[2]], fill: () => e2.roomBelow(y2) })), b2 = Math.round(e2.inner() * (l2 ? 0.42 : 0.495)), S2 = y2.add(new Mt(t2, o2 ? {} : { w: b2, shrink: 0 }, () => o2 ? d2(479, 291) : Math.max(l2 ? 200 : 360, e2.roomBelow(y2))));
  S2.bg.shown = false, S2.name.shown = S2.sub.shown = false, l2 && e2.body.hold(S2), o2 || y2.add(new j(t2, { w: 1, shrink: 0 }, `jade-so-rule`, { r: 0, fill: Ae(A.jade500, 16, Xt) }));
  let w2 = y2.add(new M(t2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, ...o2 ? {} : { w: 0, pad: [d2(8, 0, 4), 0, 0, 0] } })), T2 = { cx: 0, cy: 0, D: 0 }, ee2 = () => {
    let e3 = ft(r2.tam);
    return e3 ? G[e3] : At(s(r2.it?.q ?? 3).color);
  };
  z(S2, () => {
    let e3 = r2.it, n2 = H.tab, i3 = n2 === `road` ? r2.ui.peek : null, s2 = i3 && i3 !== r2.n ? i3 : null, l3 = W(s2 ? { id: c(s2) } : e3), m3 = r2.tamWait, h3 = s2 ? [] : n2 === `tam` ? C.map((e4, t3) => r2.tam[t3] ?? (t3 === m3 ? r2.ui.pick : null)) : [...r2.tam], v3 = n2 === `tam` ? (e4) => {
      r2.ui.node = [e4, r2.tam[e4] ?? (e4 === r2.tamWait ? r2.ui.pick : null) ?? `ho`];
    } : void 0, b3 = s2 ? k.item(c(s2)) : e3 ? `${k.item(e3.id)}${e3.plus ? ` +${e3.plus}` : ``}${e3.star ? ` ★${e3.star}` : ``}` : D(`ui.win.jade`), w3 = e3 ? s2 ? D(`ui.jade.stagePeek`, { n: s2, max: x, state: s2 < r2.n ? D(`ui.jade.road.passed`) : D(`ui.jade.road.notYet`) }) : D(`ui.jade.stageSub`, { n: r2.n, max: x, rarity: k.rarity(e3.q ?? 3) }) : ``, E3 = !!s2 && s2 > r2.n || !e3, te3 = ee2();
    te3 !== p2.base && (Object.assign(p2, Zt(te3)), g2.setTint(p2), y2.setTint(p2), _2()), S2.art(JSON.stringify([l3, h3, E3, b3, w3, !!v3, te3]), (n3, r3, i4) => {
      let s3 = a2 ? 0.82 : 1, c2 = d2(11, 5, 4), m4 = n3.add(new M(t2, { abs: { x: 0, y: c2 }, w: r3, dir: `col`, align: `stretch`, gap: d2(4, 2, 2) * s3 }));
      $t(t2, m4, b3, p2, f2(31, 18.7, t2.fs(`x2`)) * s3, {}), w3 && m4.add(new M(t2, { dir: `row`, justify: `center` })).add(u2 ? new Me(t2, {}, { px: Z(t2, 12.5), weight: 800, color: P.sub }, w3) : en(t2, w3, p2, { px: f2(21, 0, t2.fs(`md`)) * s3, h: d2(35, 0, 26) * s3 })), m4.measure();
      let g3 = c2 + m4.mh + d2(8, 6, 4), _3 = Math.round(Math.max(80, Math.min(d2(367, 223), r3 * (o2 ? 0.66 : 0.88), i4 - g3 - d2(8, 2, 4))));
      T2 = { cx: r3 / 2, cy: g3 + _3 / 2, D: _3 }, In(n3, r3 / 2, g3 + _3 / 2, _3, { icon: l3, seals: h3, tint: p2, grade: e3 ? Yt(e3.q ?? 3) : void 0, tall: u2, dim: E3, tap: v3 });
    });
  }, i2);
  let E2 = ``;
  e2.watch(() => {
    let t3 = JSON.stringify([r2.it?.uid, r2.od, r2.tam]);
    n(() => {
      let [n2] = E2 ? JSON.parse(E2) : [``];
      if (E2 && n2 === r2.it?.uid && t3 !== E2) {
        le.sfx(`forge-ok`);
        let t4 = S2.w, n3 = S2.h, { cx: r3, cy: i3, D: a3 } = T2, o3 = a3 * 0.25;
        a3 && e2.scene.events.once(`postupdate`, () => kt(S2.fx, t4, n3, { color: ee2(), flash: { box: [(r3 - a3 * 0.38) / t4, (i3 - a3 * 0.4) / n3, 1 - (r3 + a3 * 0.38) / t4, 1 - (i3 + a3 * 0.4) / n3], mixW: 35, ms: 700 }, wave: { x: (r3 - o3 / 2) / t4, y: (i3 - o3 / 2) / n3, w: o3 / t4, border: 3, ms: 900, delay: 80 } }));
      }
      E2 = t3;
    });
  });
  let te2 = { w: e2, v: r2, tint: p2, infoW: () => w2.w || (o2 ? e2.inner() : e2.inner() - b2 - 2 * (y2.lay.gap ?? 0) - 1) }, ne2 = { one: true, short: l2, pd: nt() };
  R(w2, () => r2.it?.uid ?? ``, () => {
    let n2 = w2.add(new M(t2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 }));
    qe(n2, () => H.tab, (n3, r3) => fn(te2, n3, Ue(e2, n3, new Wt(t2, ne2)), r3), { sc: e2.body, fail: i2 });
  }, i2);
}
export { Ln as win };
