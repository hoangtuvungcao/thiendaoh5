// Thiên Kiếp Lục — src/game/data/cultivationFormulasCatalog.js
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { Bt as n, E as r, Gt as i, P as a, Pt as o, Qt as s, Rt as c, T as l, U as u, Wt as d, p as f, rn as p, tn as m, xt as h } from "./nguyenThan.js";
import { Bd as g, Fh as _, Id as v, Ld as y, Pf as b, Qs as ee, Th as te, Tn as x, an as S, en as ne, hd as re, lo as ie, xd as ae, yd as oe } from "./maps.js";
import { $i as se, Gi as ce, Ki as le, yi as ue } from "./tongVan.js";
import { Fo as de, ro as fe } from "./tinhVuc.js";
import { Ir as C, La as pe, Li as me, Oi as he, ei as ge, ia as _e, oa as ve, ri as ye } from "./activityDrops.js";
import { Vn as be } from "./liveops.js";
import { g as xe, m as Se, v as Ce } from "../network/track.js";
import { n as w } from "./artIndex.js";
import { _ as T, d as E, v as D } from "../core/i18nTranslator.js";
import { c as we, i as Te } from "../core/gameSessionStore.js";
import { d as Ee, u as De, v as Oe } from "../core/responsiveUiScaler.js";
import { m as O } from "../engine/tex.js";
import { t as ke } from "../core/art.v2.js";
import { nt as Ae } from "../hud/BossDamageRankingHud.js";
import { t as k } from "./vietnameseDisplayNames.js";
import "./shared.js";
import { n as A, t as j } from "../engine/motion.js";
import { _ as je, v as M } from "../ui/copy.js";
import { i as Me, n as Ne, r as Pe, s as Fe } from "../core/assets.js";
import { t as Ie } from "../engine/phaser.js";
import { L as Le, N as Re, P as ze, Q as N, R as Be, U as Ve, V as He, ct as Ue, dt as P, i as F, nt as We, q as Ge, r as I, rt as L, tt as R, ut as z, z as Ke } from "../ui/canvasFlexLayoutNode.js";
import { o as B, r as V } from "../ui/parts.js";
import { o as qe, r as Je, t as H } from "../engine/canvasFilter.js";
import { M as Ye, v as Xe } from "../ui/layout.js";
import { C as Ze, M as U, N as Qe, S as W, T as $e, _ as et, b as tt, m as nt, s as rt, t as it, w as at } from "../ui/pop.js";
import { a as ot, r as st } from "../ui/scroll.js";
import { M as ct, O as lt, b as ut, c as dt, t as ft } from "../ui/canvasButtonsAndInputs.js";
import { M as pt, o as mt, yt as G } from "../ui/window.js";
import { At as ht, Ot as gt, li as _t, r as vt, yi as yt } from "./itemsAndEquipmentCatalog.js";
var bt = e(Ie(), 1), xt = (e2, t2 = 1) => Object.entries(e2).map(([e3, n2]) => `${je(e3)} ${M(e3, n2 * t2)}`).join(` · `), St = { moc: `ho`, kim: `core`, hoa: `sat`, thuy: `thuat`, tho: `tho` }, Ct = (e2) => {
  let t2 = b[e2];
  return `icon/bi-tich-${t2.el}-${t2.role}`;
};
function wt(e2, t2, n2, r2, i2) {
  let a2 = 0, o2 = e2, s2 = n2, c2 = r2, l2 = i2;
  for (; o2 > 0 && o2 < Math.min(12, t2); o2++, a2++) {
    let e3 = ce(o2 + 1);
    if (s2 < e3.kinhVan || c2 < e3.linhThach || l2 < e3.dupes) break;
    s2 -= e3.kinhVan, c2 -= e3.linhThach, l2 -= e3.dupes;
  }
  return a2;
}
function Tt(e2, t2, n2, r2) {
  return !e2 || t2.on.indexOf(n2) < 0 || r2 >= 12 ? 0 : C({ ...e2, tuLuyen: { ...e2.tuLuyen, cp: { ...t2, lv: { ...t2.lv, [n2]: r2 + 1 } } } }) - C(e2);
}
function Et(e2) {
  let t2 = e2?.tuLuyen?.cp;
  return !e2 || !t2?.on.some(Boolean) ? 0 : C(e2) - C({ ...e2, tuLuyen: { ...e2.tuLuyen, cp: { ...t2, on: [] } } });
}
function Dt(e2, t2, n2, r2) {
  let i2 = [...e2];
  for (; i2.length < t2; ) i2.push(``);
  let a2 = i2.indexOf(n2);
  return a2 >= 0 && (i2[a2] = i2[r2] ?? ``), i2[r2] = n2, i2;
}
function Ot(e2, t2) {
  let n2 = e2.map((e3) => e3 === t2 ? `` : e3);
  if (!n2[0]) {
    let e3 = n2.findIndex((e4) => e4);
    e3 > 0 && (n2[0] = n2[e3], n2[e3] = ``);
  }
  return n2;
}
var kt = { nham: [`ho`, `tpg-hoiXuan`], doc: [`sat`, `tpg-satY`], xung: [`thuat`, `tpg-thietBich`], doi: [`core`, `tpg-cuongKich`], amDuy: [`thuat`, `tpg-hoMenh`], duongDuy: [`sat`, `tpg-phaQuan`], amKieu: [`thuat`, `tpg-thanPhap`], duongKieu: [`ho`, `tpg-thanToc`] }, At = 0.89, jt = 34.5, Mt = (e2, t2) => {
  let n2 = (-90 + 45 * e2) * (Math.PI / 180);
  return { x: 50 + At * t2 * Math.cos(n2), y: 50 + At * t2 * Math.sin(n2) };
}, Nt = (e2, t2, n2) => Object.fromEntries(Object.entries(e2).map(([e3, r2]) => [e3, r2 * t2 / n2])), Pt = [`maxHpPct`, `defPct`, `resPct`, `dmgTakenPct`], Ft = (e2) => {
  let t2 = (-90 + 360 / ae.length * e2) * (Math.PI / 180);
  return { x: 50 + 35.6 * Math.cos(t2), y: 50 + 35.6 * Math.sin(t2) };
}, It = (e2) => Math.min(1, e2 / ((ae.length - 1) * 10)) * ((ae.length - 1) / ae.length);
function Lt(e2, t2, n2, r2, i2) {
  let a2 = 0, o2 = e2.s, s2 = r2, c2 = i2;
  for (; o2 < re && !v({ ...e2, s: o2 }, t2, n2); o2++, a2++) {
    let e3 = y(o2);
    if (s2 < e3.yeuHuyet || c2 < e3.linhThach) break;
    s2 -= e3.yeuHuyet, c2 -= e3.linhThach;
  }
  return a2;
}
var Rt = (e2, t2, n2) => e2 > t2 - 1 ? T(`ui.lt.needRealm`, { realm: k.realm(e2 + 1) }) : (oe[e2] ?? 0) > n2 ? T(`ui.lt.needTower`, { n: oe[e2] ?? 0 }) : ``, zt = (e2) => ge.indexOf(e2), Bt = (e2) => Math.max(0, e2 - 1) / 10, Vt = (e2, t2, n2) => {
  if (!t2) return;
  let r2 = M(n2, e2[n2] ?? 0), i2 = M(n2, t2[n2] ?? 0);
  return r2 === i2 ? void 0 : i2;
};
function Ht(e2, t2, n2, r2) {
  let i2 = 0, a2 = n2, o2 = r2;
  for (; e2 > 0 && e2 < t2; e2++, i2++) {
    let t3 = l(e2 + 1);
    if (a2 < t3.honTinh || o2 < t3.linhThach) break;
    a2 -= t3.honTinh, o2 -= t3.linhThach;
  }
  return i2;
}
var Ut = (e2, t2, n2, r2) => {
  if (e2 >= 5) {
    let t3 = a(e2);
    return !!t3 && n2 >= t3.hon && r2 >= t3.an;
  }
  return t2 || r2 >= u(e2);
}, Wt = (e2, t2, n2) => !t2 && e2.on && n2(e2.forms[e2.on] ?? 0) ? e2.on : e2.lv ? `nt` : `thanhLong`, Gt = (e2, t2) => {
  let n2 = f[e2], r2 = n2.items?.[0];
  return r2 ? { name: k.item(r2.id), sub: ``, qty: r2.qty, rank: n2.big ? `major` : r2.id === `thanTuongHon` ? `minor` : `small`, icon: ee[r2.id]?.icon ?? `present` } : { name: T(`ui.pt.draw.lt`), sub: ``, qty: Math.round((n2.ltHour ?? 0) * ie(t2) / 100) * 100, rank: `small`, icon: `gems` };
}, Kt = (e2, t2, n2) => e2 !== `khoa` || t2 >= n2 ? void 0 : t2 <= 0 ? T(`ui.pt.draw.khoaOut`, { week: 10 }) : T(`ui.pt.draw.khoaShort`, { n: t2 }), qt = (e2, t2) => {
  let n2 = S(e2, t2);
  return Math.round(x(n2) * ne(n2));
}, Jt = (e2, t2) => {
  let r2 = d[e2 + 1], i2 = qt(e2, t2);
  return [...r2?.tribulation ? [{ icon: `lightning-helix`, txt: `4 × ${Math.round(o * 100)}%`, tip: T(`ui.bt.tribulation`, { bolts: 4, pct: Math.round(o * 100) }) }] : [], we(`hoMachDan`) > 0 ? { icon: ee.hoMachDan?.icon ?? `lotus`, txt: `×${we(n)}`, tip: T(`ui.bt.risk.guarded`, { item: k.item(n), n: we(n) }) } : { icon: `lotus`, txt: `−${Ae(i2)}`, tip: `${T(`ui.bt.risk.tuvi`, { n: E(i2) })} · ${T(`ui.bt.risk.guardHint`, { item: k.item(n) })}` }, { icon: `khi-huyet`, txt: `${Math.round(c * 100)}%`, tip: T(`ui.bt.risk.hp`, { n: Math.round(c * 100) }) }];
}, Yt = (e2) => {
  let t2 = e2 + 1;
  return [{ icon: `upgrade`, txt: T(`ui.bt.gain.stats`, { pct: Math.round((i - 1) * 100) }), tip: T(`ui.bt.gain.total`, { realm: k.realm(t2), total: E(Math.round(s(t2) * 100) / 100) }) }, { icon: `upgrade`, txt: T(`ui.bt.gain.points`, { attr: 8, skill: 3 }), tip: `` }];
}, Xt = (e2) => T(`ui.bt.gain.tip`, { gain: E(i), realm: k.realm(e2 + 1), total: E(Math.round(s(e2 + 1) * 100) / 100) }), Zt = (e2) => {
  let t2 = -Math.PI / 2 + e2 / 5 * Math.PI * 2;
  return { x: 50 + 36 * Math.cos(t2), y: 44 + 31 * Math.sin(t2) };
}, Qt = (e2, t2) => e2?.variant && p[e2.variant].base === t2 ? p[e2.variant].color : m[t2].color;
function $t(e2, t2) {
  let n2 = t2.tuLuyen, i2 = se(n2?.cp);
  switch (e2) {
    case `congPhap`:
      return h([le(n2?.cp), i2 && !i2.lowHp ? i2.mods : void 0]);
    case `matTich`:
      return ye(t2.sect, n2?.mt, n2?.mq);
    case `kinhMach`:
      return de(n2?.km);
    case `luyenThe`:
      return g(n2?.lt);
    case `nguyenThan`:
      return r(n2?.nt);
    case `linhCan`:
      return fe(t2.root);
    case `daoVuc`:
      return ue(t2.dv);
    case `loiKiep`:
      return h([he(t2.lk?.n), me(t2.lk?.tl)]);
    case `tinhTu`:
      return be(t2.tt);
    case `daoQua`:
      return t2.dq?.pick.length ? pe(t2.dq) : {};
    case `tamPhap`:
      return _e(ve(t2.tamPhap), t2.sect);
    case `linhNgo`:
      return h(Object.entries(t2.skills).map(([e3, t3]) => {
        let n3 = te[e3];
        return n3?.passive && t3 > 0 && !n3.passive.lowHp ? _(n3, t3) : void 0;
      }));
    default:
      return {};
  }
}
function en(e2, t2) {
  let n2 = t2.tuLuyen ?? {};
  switch (e2) {
    case `canhGioi`:
      return { ...t2, realm: 0, layer: 1 };
    case `congPhap`:
    case `kinhMach`:
    case `luyenThe`:
    case `nguyenThan`:
      return { ...t2, tuLuyen: { ...n2, [{ congPhap: `cp`, kinhMach: `km`, luyenThe: `lt`, nguyenThan: `nt` }[e2]]: void 0 } };
    case `matTich`:
      return { ...t2, tuLuyen: { ...n2, mt: 0 } };
    case `linhCan`:
      return { ...t2, root: { ...t2.root, elements: [] } };
    case `daoVuc`:
      return { ...t2, dv: void 0 };
    case `loiKiep`:
      return { ...t2, lk: void 0 };
    case `tinhTu`:
      return { ...t2, tt: void 0 };
    case `daoQua`:
      return { ...t2, dq: void 0 };
    case `tamPhap`:
      return { ...t2, tamPhap: void 0 };
    case `linhNgo`:
      return { ...t2, skills: {} };
  }
}
var tn = (e2, t2) => C(t2) - C(en(e2, t2)), nn = (e2, t2) => [.../* @__PURE__ */ new Set([...Object.keys(t2), ...Object.keys(e2)])].filter((n2) => Math.abs((t2[n2] ?? 0) - (e2[n2] ?? 0)) > 1e-9), rn = (e2, t2) => nn(e2, t2).map((n2) => `${je(n2)} ${M(n2, (t2[n2] ?? 0) - (e2[n2] ?? 0))}`), an = (e2, t2) => t2.fail > e2.fail, on = () => D.narrow && !D.short, K = (e2, t2) => on() ? t2 : e2, q = (e2, t2) => Be(t2, e2) ?? t2 * Ve() * e2.tz / (Oe() * Ee()) * ze(t2), J = (e2, t2) => Le(e2, t2) ?? t2 * Ve() / e2.k * Re() / De(), sn = (e2) => T(e2 === `tamPhap` ? `ui.skill.tabTamPhap` : e2 === `linhNgo` ? `ui.skill.tabTree` : `ui.tl.tab.${e2}`), cn = (e2) => T(e2 === `linhCan` ? `ui.lc.newWhy` : e2 === `daoVuc` ? `ui.tl.lock.tag.daoVuc` : `ui.tlfb.what.${e2}`), ln = (e2) => {
  let n2 = Te(), r2 = n2 ? t(() => tn(e2, n2)) : 0;
  return r2 > 0 ? T(`ui.char.powerGain`, { n: E(r2) }) : ``;
}, un = class extends I {
  constructor(e2, t2, n2 = {}) {
    let r2 = J(e2, K(12, 8));
    if (super(e2, { dir: `row`, align: `center`, gap: J(e2, K(10, 6)), minH: J(e2, K(34, 30) + 4), pad: [0, r2, J(e2, 4), r2], ...n2 }), this.add(new V(e2, J(e2, K(22, 18)), t2.icon)), this.add(new U(e2, { grow: 1, shrink: 1 }, { px: q(e2, K(13, 10.5)), weight: 500, color: R.sub }, 1.25, 0, t2.what)), t2.total) {
      let n3 = this.add(new I(e2, { dir: `col`, align: `end`, shrink: 0 }));
      t2.cap && n3.add(new U(e2, {}, { px: q(e2, K(12, 9.5)), weight: 600, color: R.sub }, 1.2, 0, t2.cap)), n3.add(new U(e2, {}, { px: q(e2, K(15, 12)), weight: 800, color: R.value }, 1.2, 0, t2.total));
    }
    let i2 = t2.onTap ?? (t2.sys ? (e3) => dn(this.scene, e3, t2.sys) : null);
    i2 && (this.add(new U(e2, { shrink: 0 }, { px: q(e2, K(19, 15)), weight: 800, color: N.navy900 }, 1, 0, `›`)), this.onTap(() => i2(this)));
  }
};
function dn(e2, t2, n2) {
  let r2 = Te(), i2 = r2 ? $t(n2, r2) : {}, a2 = r2 ? tn(n2, r2) : 0, o2 = Object.keys(i2).filter((e3) => i2[e3]);
  lt(e2, ot(t2), (e3, t3, r3) => {
    e3.lay.gap = 8, e3.add(new U(r3, {}, { px: r3.fs(`x2`), weight: 800, color: R.title }, 1.3, 0, T(`ui.tlfb.sysTitle`, { name: sn(n2) })));
    for (let t4 of o2) {
      let n3 = e3.add(new I(r3, { dir: `row`, align: `center`, gap: 8 }));
      n3.add(new V(r3, 22, gt(t4) ?? `sparkles`)), n3.add(pn(new U(r3, { grow: 1, shrink: 1 }, { px: r3.fs(`md`), weight: 600, color: R.sub }, 1.3, 0, je(t4)), () => ht(t4))), n3.add(new U(r3, { shrink: 0 }, { px: r3.fs(`md`), weight: 800, color: R.up }, 1.3, 0, M(t4, i2[t4])));
    }
    a2 > 0 && e3.add(new U(r3, {}, { px: r3.fs(`md`), weight: 800, color: R.value }, 1.3, 0, T(`ui.char.powerGain`, { n: E(a2) }))), !o2.length && a2 <= 0 && e3.add(new G(r3, {}, { px: r3.fs(`md`), weight: 600, color: R.body }, T(`ui.tlfb.sysNone`))), n2 === `linhCan` && e3.add(new G(r3, {}, { px: r3.fs(`sm`), weight: 500, color: R.sub }, T(`ui.tlfb.notPower`)));
  }, { place: `side`, tail: true, width: 320 });
}
var fn = class extends I {
  ul;
  label;
  constructor(e2, t2) {
    let n2 = e2.root;
    super(n2, { dir: `col`, align: `stretch`, grow: e2.lay.grow, shrink: e2.lay.shrink ?? 1 }), this.label = e2, e2.lay = { ...e2.lay, grow: void 0 }, this.add(e2), this.ul = this.add(new W(n2, { abs: { x: 0, y: 0 }, h: Math.max(1, J(n2, 1)) }, (e3, t3, n3, r3) => {
      e3.fillStyle = N.ink400;
      for (let i2 = 0; i2 < n3; i2 += 4 * t3) e3.fillRect(i2, 0, Math.min(2 * t3, n3 - i2), r3);
    }));
    let r2 = () => {
      let [e3, n3] = t2();
      et(this.scene, ot(this.label), e3, n3);
    };
    this.onTap(r2, r2), this.sound = false;
  }
  arrange(e2, t2, n2, r2) {
    this.ul.lay.w = Math.min(this.label.mw, n2), this.ul.lay.abs = { x: 0, y: this.label.mh - J(this.root, 2) }, this.ul.measure(), super.arrange(e2, t2, n2, r2);
  }
}, pn = (e2, t2) => new fn(e2, t2), mn = class extends F {
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center`, pad: [J(e2, 2), J(e2, 8)], shrink: 0 }, `gain-inc`, { r: L.pill, fill: N.jade100 }), this.add(new U(e2, {}, { px: n2 ?? e2.fs(`sm`), weight: 800, color: N.jade600 }, 1.25, 0, t2));
    let r2 = () => et(this.scene, ot(this), T(`ui.tlfb.incTip`));
    this.onTap(r2, r2), this.sound = false;
  }
}, hn = class extends F {
  arrange(e2, t2, n2, r2) {
    let i2 = this.parent;
    super.arrange(0, 0, i2?.w ?? n2, i2?.h ?? r2);
  }
};
function gn(e2, t2, n2 = false) {
  if (!e2.c.active || A() && !n2) return;
  let r2 = e2.add(new hn(e2.root, { abs: { x: 0, y: 0 } }, `gain-flash-${t2}`, { r: L.md, fill: t2 === `jade` ? N.jade200 : N.gold200 }));
  e2.c.sendToBack(r2.c), r2.c.setAlpha(0.6), n2 || e2.scene.tweens.add({ targets: r2.c, alpha: 0, duration: j.moment, ease: `Cubic.easeOut`, onComplete: () => {
    r2.parent?.remove(r2);
  } });
}
var _n = class extends I {
  constructor(e2, t2 = {}) {
    super(e2, { dir: `col`, align: `stretch`, ...t2 }), this.shown = false;
  }
  ok(e2) {
    if (this.clear(), !e2.length) return this;
    let t2 = this.root, n2 = Math.round(J(t2, K(10, 8)));
    return this.add(new F(t2, { dir: `col`, align: `stretch`, pad: [J(t2, K(8, 6)), J(t2, K(14, 10))] }, `gain-ok-${n2}`, { r: n2, fill: N.jade100 })).add(new G(t2, {}, { px: q(t2, K(15, 12.5)), weight: 800, color: R.up, align: `center`, maxLines: 2 }, `▲ ${e2.join(` · `)}`, 1.3)), this.shown = true, this;
  }
  keep(e2) {
    this.clear();
    let t2 = this.root, n2 = Math.round(J(t2, K(12, 10))), r2 = q(t2, K(14, 11.5)), i2 = this.add(new F(t2, { dir: `row`, align: `center`, gap: J(t2, K(16, 12)), pad: [J(t2, K(12, 10)), J(t2, K(16, 12))] }, `gain-keep-${n2}`, { r: n2, fill: N.gold100 }));
    e2.lead && i2.add(e2.lead);
    let a2 = i2.add(new I(t2, { dir: `col`, align: `stretch`, gap: J(t2, K(4, 3)), grow: 1, shrink: 1 }));
    a2.add(new G(t2, {}, { px: q(t2, K(17, 14)), weight: 800, color: R.title }, e2.head, 1.3));
    for (let n3 of e2.lines ?? []) a2.add(new G(t2, {}, { px: r2, weight: 600, color: R.body }, n3, 1.35));
    if (e2.pity || e2.next) {
      let n3 = a2.add(new I(t2, { dir: `row`, align: `center`, gap: J(t2, K(6, 5)), pad: [J(t2, 2), 0, 0, 0] })), i3 = J(t2, K(18, 14)), [o2, s2] = e2.pity ?? [0, 0];
      for (let e3 = 0; e3 < s2; e3++) n3.add(new F(t2, { w: i3, h: i3, shrink: 0 }, e3 < o2 ? `gain-pip-on` : `gain-pip-off`, e3 < o2 ? { r: L.pill, fill: N.gold400, drop: [[1, 2, P(0.18)]] } : { r: L.pill, fill: `#ffffff`, drop: [[1, 3, P(0.2)]] }));
      e2.next && n3.add(new G(t2, { grow: 1 }, { px: r2, weight: 600, color: R.body, align: s2 ? `right` : `left` }, e2.next, 1.35));
    }
    return this.shown = true, this;
  }
  clear() {
    return super.clear(), this.shown = false, this;
  }
}, vn = class {
  snap = null;
  st = null;
  cur = null;
  rows = /* @__PURE__ */ new Map();
  due = /* @__PURE__ */ new Map();
  o;
  constructor(e2) {
    this.o = e2;
  }
  take() {
    return t(() => ({ mods: { ...this.o.mods() }, main: this.o.main(), fail: this.o.fail?.() ?? 0 }));
  }
  arm = () => {
    this.snap = this.take();
  };
  then = (e2) => {
    let t2 = this.snap;
    if (this.snap = null, !e2 || !t2) return;
    let n2 = this.take();
    if (this.o.onFail && an(t2, n2)) return this.show({ keep: this.o.onFail(t2.main, n2.main) }, [`@fail`], `gold`);
    let r2 = this.o.headOf?.(t2.main, n2.main) ?? ``, i2 = [...r2 ? [r2] : [], ...rn(t2.mods, n2.mods)];
    this.show(i2.length ? { ok: i2 } : null, nn(t2.mods, n2.mods), `jade`);
  };
  strip(e2, t2 = {}) {
    let n2 = new _n(e2, t2);
    return this.cur = n2, this.paint(n2), n2;
  }
  row(e2, t2) {
    this.rows.set(e2, t2);
    let n2 = this.due.get(e2);
    return n2 && (this.due.delete(e2), performance.now() < n2.until && gn(t2, n2.tone)), t2;
  }
  clear() {
    this.st = null, this.due.clear(), this.paint(this.cur);
  }
  show(e2, t2, n2) {
    this.st = e2 ? { v: e2, key: this.o.key?.() } : null, this.paint(this.cur);
    let r2 = performance.now() + 1500;
    this.due.clear();
    for (let e3 of t2) {
      let t3 = this.rows.get(e3);
      t3?.c.active && t3.shown ? gn(t3, n2) : this.due.set(e3, { tone: n2, until: r2 });
    }
  }
  paint(e2) {
    if (!e2?.c.active) return;
    let t2 = this.st;
    if (!t2 || t2.key !== this.o.key?.()) {
      e2.clear();
      return;
    }
    `ok` in t2.v ? e2.ok(t2.v.ok) : e2.keep(t2.v.keep);
  }
  lab() {
    this.take();
  }
}, yn = (e2) => new vn(e2), Y = { body: 500, bold: 700 };
function bn(e2) {
  let t2 = { ...Y };
  Y.body = 700, Y.bold = 900;
  try {
    return e2();
  } finally {
    Object.assign(Y, t2);
  }
}
function X(e2, t2, n2 = {}) {
  let r2 = n2.c === R.body || n2.c === R.sub, i2 = { px: e2.fs(n2.fs ?? `sm`), weight: n2.w === `b` ? Y.bold : n2.w ?? (r2 ? 500 : Y.body), color: n2.c ?? R.title, italic: n2.italic };
  return n2.wrap ? new G(e2, n2.lay ?? {}, i2, t2, n2.lh ?? 1.45) : new U(e2, { shrink: 1, ...n2.lay }, i2, n2.lh ?? 1.45, 0, t2);
}
function xn(e2, t2, n2 = {}) {
  let r2 = new _t(e2, { grow: 1, shrink: 1, ...n2 }, 0, 0);
  for (let [n3, i2] of t2) for (let t3 of n3.match(/[^ ]* |[^ ]+$/g) ?? []) t3 && r2.add(X(e2, t3.replace(/ $/, ` `), { ...i2, lay: { shrink: 0 } }));
  return r2;
}
var Sn = (e2, t2, n2) => X(e2, t2, { fs: `xs`, w: 700, c: R.body, lay: n2 }), Cn = (e2, t2) => X(e2, t2, { fs: `xs`, c: R.body, wrap: true }), wn = (e2) => new I(e2, { grow: 1 });
function Tn(e2, t2, n2, r2 = {}, i2 = {}) {
  let a2 = new _t(e2, i2, 4, 0);
  return a2.add(X(e2, t2, { ...r2, wrap: true })), n2 && a2.add(X(e2, `→ ${n2}`, { ...r2, c: R.up, wrap: true })), a2;
}
var Z = class {
  wait = /* @__PURE__ */ new Set();
  bad = /* @__PURE__ */ new Set();
  ready;
  alive;
  constructor(e2, t2 = () => true) {
    this.ready = e2, this.alive = t2;
  }
  get(e2) {
    let t2 = $e(e2);
    return at(t2) ? t2 : this.bad.has(e2) || t2.complete && !Se(t2) ? (this.bad.add(e2), null) : (Ze.miss = true, this.wait.has(e2) || (this.wait.add(e2), xe(e2).then((t3) => {
      this.wait.delete(e2), t3 || this.bad.add(e2), this.alive() && this.ready();
    })), null);
  }
};
function Q(e2, t2, n2, r2, i2, a2) {
  let o2 = Math.min(i2 / t2.width, a2 / t2.height), s2 = t2.width * o2, c2 = t2.height * o2;
  e2.drawImage(t2, n2 + (i2 - s2) / 2, r2 + (a2 - c2) / 2, s2, c2);
}
function $(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = Math.max(1, Math.ceil(r2)), c2 = Math.max(1, Math.ceil(i2)), l2 = document.createElement(`canvas`);
  l2.width = s2, l2.height = c2;
  let u2 = l2.getContext(`2d`, { willReadFrequently: !H });
  if (o2(u2, s2, c2), H) {
    e2.save(), e2.filter = a2, e2.drawImage(l2, t2, n2), e2.restore();
    return;
  }
  let d2 = u2.getImageData(0, 0, s2, c2);
  Je(d2.data, a2), u2.putImageData(d2, 0, 0), e2.drawImage(l2, t2, n2);
}
function En(e2, t2, n2, r2, i2, a2, o2, s2) {
  let c2 = 1e5;
  e2.save(), e2.shadowColor = o2, e2.shadowBlur = s2, e2.shadowOffsetX = c2, Q(e2, t2, n2 - c2, r2, i2, a2), e2.restore();
}
function Dn(e2, t2, n2, r2, i2) {
  let a2 = i2 === Pn.core, o2 = i2 ? a2 ? { ink: `#4c2a22`, rim: `#ffc443`, line: `#efad1f`, face: `#fdc22f` } : { ink: N.navy900, rim: Ue(i2, 45, `#ffffff`), line: i2, face: Ue(i2, 70, `#ffffff`) } : { ink: `#464c6e`, rim: `#e9eef6`, line: `#aeb6c2`, face: `#d7dee9` }, s2 = 0.48 * n2, c2 = 0.4 * n2, l2 = 1.4 * r2;
  e2.save(), e2.shadowColor = z(N.navy900, 0.35), e2.shadowOffsetY = 2 * r2, e2.shadowBlur = 3 * r2, e2.fillStyle = o2.rim, e2.beginPath(), e2.arc(t2, t2, s2, 0, Math.PI * 2), e2.fill(), e2.restore(), e2.fillStyle = o2.face, e2.beginPath(), e2.arc(t2, t2, c2, 0, Math.PI * 2), e2.fill(), e2.lineWidth = 1.2 * r2, e2.strokeStyle = o2.line, e2.beginPath(), e2.arc(t2, t2, c2, 0, Math.PI * 2), e2.stroke(), e2.lineWidth = l2, e2.strokeStyle = o2.ink, e2.beginPath(), e2.arc(t2, t2, s2, 0, Math.PI * 2), e2.stroke();
  let u2 = 0.045 * n2, d2 = (s2 + c2) / 2;
  for (let n3 of [-Math.PI / 2, 0, Math.PI / 2, Math.PI]) e2.beginPath(), e2.arc(t2 + Math.cos(n3) * d2, t2 + Math.sin(n3) * d2, u2, 0, Math.PI * 2), e2.fillStyle = o2.rim, e2.fill(), e2.lineWidth = 1 * r2, e2.strokeStyle = o2.line, e2.stroke();
}
var On = { core: [`#ffe479`, `#fbc531`, `#d08a0c`], ho: [`#7be28a`, `#3dbb59`, `#1f8c42`], sat: [`#ff6a5c`, `#e7362a`, `#b3181b`], thuat: [`#62c3ff`, `#2a93e6`, `#1766bf`], tho: [`#f0ac5e`, `#d9853a`, `#9c5516`], off: [`#e3e8ef`, `#bcc6d2`, `#8f9bad`] };
function kn(e2, t2, n2, r2, i2) {
  let [a2, o2, s2] = On[i2], c2 = 0.47 * n2, l2 = c2 * 0.93;
  e2.save(), e2.shadowColor = z(N.navy900, 0.3), e2.shadowOffsetY = 2.5 * r2, e2.shadowBlur = 4 * r2, e2.fillStyle = s2, e2.beginPath(), e2.arc(t2, t2, c2, 0, Math.PI * 2), e2.fill(), e2.restore();
  let u2 = e2.createLinearGradient(0, t2 - l2, 0, t2 + l2);
  u2.addColorStop(0, a2), u2.addColorStop(0.55, o2), u2.addColorStop(1, o2), e2.fillStyle = u2, e2.beginPath(), e2.arc(t2, t2 - c2 * 0.06, l2, 0, Math.PI * 2), e2.fill(), e2.save(), e2.globalAlpha = 0.35, e2.strokeStyle = `#ffffff`, e2.lineWidth = 0.05 * n2, e2.lineCap = `round`, e2.beginPath(), e2.arc(t2, t2 - c2 * 0.06, l2 * 0.8, Math.PI * 1.12, Math.PI * 1.45), e2.stroke(), e2.restore();
}
function An(e2, t2, n2, r2) {
  let i2 = 0.47 * n2;
  e2.lineWidth = 2 * r2, e2.strokeStyle = N.navy800, e2.beginPath(), e2.arc(t2, t2, i2 + 6 * r2, 0, Math.PI * 2), e2.stroke(), e2.lineWidth = 3.5 * r2, e2.strokeStyle = `#ffffff`, e2.beginPath(), e2.arc(t2, t2, i2 + 3.25 * r2, 0, Math.PI * 2), e2.stroke();
}
function jn(e2, t2, n2, r2, i2, a2 = true) {
  e2.save(), e2.beginPath(), e2.rect(t2 - r2 * 4, n2 - r2 * 4, r2 * 8, r2 * 8), e2.arc(t2, n2, r2, 0, Math.PI * 2, true), e2.clip(`evenodd`), e2.shadowColor = `rgba(255, 196, 60, 0.55)`, e2.shadowBlur = 12 * i2, e2.fillStyle = `#000`, e2.beginPath(), e2.arc(t2, n2, r2, 0, Math.PI * 2), e2.fill(), e2.restore(), e2.lineWidth = (a2 ? 3 : 2) * i2, e2.strokeStyle = `#ffffff`, e2.beginPath(), e2.arc(t2, n2, r2 + 1.5 * i2, 0, Math.PI * 2), e2.stroke();
}
var Mn = class extends I {
  im = null;
  m = 1;
  a = 1;
  key = ``;
  size;
  constructor(e2, t2, n2) {
    super(e2, t2), this.size = n2;
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  src(e2, t2, n2) {
    if (e2 === this.key) {
      n2?.();
      return;
    }
    this.key = e2, O(this.scene, e2, t2).then((t3) => {
      t3 && this.key === e2 && this.c.active && (this.im ??= this.scene.add.image(0, 0, e2).setOrigin(0.5), this.im.parentContainer || this.c.add(this.im), this.im.setTexture(e2), this.apply(), n2?.());
    });
  }
  apply() {
    if (!this.im) return;
    let e2 = this.k, t2 = Math.max(1, this.size * e2 * this.m);
    this.im.setDisplaySize(t2, t2).setAlpha(this.a).setPosition(this.w * e2 / 2, this.h * e2 / 2);
  }
  paint() {
    super.paint(), this.apply();
  }
};
function Nn(e2, t2, n2) {
  let r2 = vt(), i2 = { x: n2.x, y: n2.y }, a2 = new Ye(e2, { depth: 9e3, lay: { w: r2 }, place: (e3, t3, n3, r3) => {
    let o3 = a2.k, s3 = 14 * Ke() / o3, c2 = 8 * Ke() / o3, l2 = i2.x / o3, u2 = i2.y / o3, d2 = l2 + s3, f2 = u2 + s3;
    return d2 + n3 > e3 - c2 && (d2 = l2 - n3 - s3), f2 + r3 > t3 - c2 && (f2 = Math.max(c2, t3 - c2 - r3)), [Math.max(c2, d2), f2];
  } }), o2 = new U(a2, {}, { px: a2.fs(`sm`), weight: 500, color: R.title }, 1.45, 0, t2), s2 = Math.min(r2, Math.ceil(o2.boxW / o2.k) + 26);
  return a2.top.lay.w = s2, a2.top.add(new F(a2, { dir: `col`, align: `stretch`, w: s2, pad: [10, 12] }, `pop-face`, it)).add(o2).setWrap(s2 - 24), a2.layout(true), a2;
}
var Pn = { sat: N.rose600, ho: N.jade500, thuat: N.sky600, core: N.gold500, tho: `#c97a3e` }, Fn = class extends I {
  o;
  S;
  B;
  medal;
  glow;
  aura;
  rk;
  rkL;
  wait;
  n = 0;
  breath = null;
  auraTw = [];
  pulse0;
  constructor(e2, t2, n2, r2, i2) {
    let a2 = Math.max(ct(e2, 28, 32), n2);
    if (super(e2, { w: a2, h: a2, ...t2 }), this.S = n2, this.B = a2, this.o = { tone: `core`, shape: `r`, on: true, tier: 0, segs: 0, lit: 0, ...r2 }, this.pulse0 = r2.pulse ?? 0, this.wait = new Z(() => {
      this.n++, this.redraw();
    }, () => this.c.active), this.aura = this.add(new Mn(e2, { abs: { x: 0, y: 0 }, w: a2, h: a2 }, a2 * 1.5)), this.glow = this.add(new W(e2, { abs: { x: 0, y: 0 }, w: a2, h: a2 }, (e3, t3, n3) => {
      let r3 = this.wait.get(w(this.baseKey()));
      this.o.sticker ? (e3.save(), e3.shadowColor = z(this.color(), 0.85), e3.shadowBlur = 8 * t3, e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, 0.45 * n3, 0, Math.PI * 2), e3.fill(), e3.restore()) : r3 && En(e3, r3, 0, 0, n3, n3, z(this.color(), 0.85), 8 * t3);
    }, 14)), this.glow.c.setAlpha(0), this.medal = this.add(new W(e2, { abs: { x: 0, y: 0 }, w: a2, h: a2 }, (e3, t3, n3) => this.draw(e3, t3, n3), Math.ceil(a2 * 0.4 + 24))), this.rk = this.add(new F(e2, { abs: { x: 0, y: 0 }, dir: `row`, justify: `center`, pad: [0, 4], minW: 26 }, `do-rk`, { r: L.sm, fill: N.navy800 })), this.rkL = this.rk.add(new U(e2, {}, { px: e2.fs(`xs`), weight: 800, color: N.gold100 }, 1.3)), i2 && this.onTap(() => i2(this)), i2 && !D.touch) {
      let e3 = null, t3 = () => {
        e3?.destroy(), e3 = null;
      };
      this.c.on(`pointerover`, (n3) => {
        n3.wasTouch || nt() || !this.o.name || (t3(), e3 = Nn(this.scene, this.o.name, n3));
      }), this.c.on(`pointerout`, t3), this.c.on(`pointerdown`, t3), this.c.once(bt.GameObjects.Events.DESTROY, t3);
    }
    this.c.once(bt.GameObjects.Events.DESTROY, () => {
      this.breath?.remove(), this.auraTw.forEach((e3) => e3.remove());
    }), this.apply(true);
  }
  rkStyle(e2, t2 = [1, 10], n2) {
    return this.rkL.style({ px: e2, ...n2 && { color: n2 } }), this.rk.lay.pad = t2, this;
  }
  at(e2, t2) {
    return this.lay.abs = { x: e2 - this.B / 2, y: t2 - this.B / 2 }, this;
  }
  get opts() {
    return this.o;
  }
  set(e2) {
    let t2 = this.o;
    return this.o = { ...t2, ...e2 }, JSON.stringify(t2) !== JSON.stringify(this.o) && this.apply(false, t2), this;
  }
  color() {
    return this.o.color ?? Pn[this.o.tone];
  }
  baseKey() {
    return `icon/tpb-${this.o.shape}-${this.o.on ? this.o.tone : `off`}`;
  }
  redraw() {
    let e2 = this.o;
    this.medal.update(`${JSON.stringify(e2)}|${this.n}`), this.glow.update(`${this.baseKey()}|${this.color()}|${this.n}`);
  }
  apply(e2, t2) {
    let n2 = this.o;
    this.redraw(), this.rkL.text = n2.label ?? ``, this.rk.shown = !!n2.label;
    let r2 = n2.tier ?? 0;
    if ((e2 || r2 !== t2?.tier || n2.tone !== t2?.tone) && (this.auraTw.forEach((e3) => e3.remove()), this.auraTw = [], this.aura.shown = r2 >= 2, r2 >= 2)) {
      this.aura.size = this.B * (r2 === 3 ? 1.68 : 1.5);
      let e3 = `vfx/tp-${r2 === 3 ? `wreath` : `ring`}-${n2.tone === `tho` ? `core` : n2.tone}`;
      this.aura.src(`do:${e3}`, w(e3), () => this.auraIn());
    }
    let i2 = !!n2.can && !A();
    i2 && !this.breath && (this.breath = this.scene.tweens.add({ targets: this.glow.c, alpha: 1, duration: 900, yoyo: true, repeat: -1, ease: `Sine.easeInOut` })), !i2 && this.breath && (this.breath.remove(), this.breath = null, this.glow.c.setAlpha(0));
    let a2 = n2.pulse ?? 0;
    a2 > this.pulse0 && a2 > 0 && this.burst(), this.pulse0 = a2;
  }
  auraIn() {
    let e2 = this.aura;
    if (this.auraTw.forEach((e3) => e3.remove()), this.auraTw = [], A()) {
      e2.m = 1, e2.a = 0.9, e2.apply();
      return;
    }
    let t2 = { f: 0 };
    this.auraTw.push(this.scene.tweens.add({ targets: t2, f: 1, duration: j.moment, ease: `Cubic.easeOut`, onUpdate: () => {
      let n2 = t2.f;
      e2.m = n2 < 0.6 ? 0.4 + 0.72 * n2 / 0.6 : 1.12 - 0.12 * (n2 - 0.6) / 0.4, e2.a = 0.9 * Math.min(1, n2 / 0.6), e2.apply();
    }, onComplete: () => {
      let t3 = { f: 0 };
      this.auraTw.push(this.scene.tweens.add({ targets: t3, f: 1, duration: 1600, yoyo: true, repeat: 2, ease: `Sine.easeInOut`, onUpdate: () => {
        e2.m = 1 + 0.06 * t3.f, e2.a = 0.9 - 0.08 * t3.f, e2.apply();
      } }));
    } }));
  }
  burst() {
    if (this.o.big && Ce.sfx(`root-talent`), A()) return;
    let e2 = this.k, t2 = this.B, n2 = this.color(), r2 = t2 * e2 / 2;
    this.o.big && O(this.scene, `do:vfx/tp-pillar`, w(`vfx/tp-pillar`)).then((n3) => {
      if (!n3 || !this.c.active) return;
      let i3 = this.scene.add.image(r2, r2 * 1.3, `do:vfx/tp-pillar`).setOrigin(0.5, 1).setAlpha(0);
      i3.setScale(t2 * 0.9 * e2 / (i3.width || 1), t2 * 3 * e2 / (i3.height || 1)), this.c.add(i3), this.scene.tweens.add({ targets: i3, alpha: { from: 0, to: 1 }, delay: 120, duration: 325, yoyo: true, hold: 300, ease: `Sine.easeOut`, onComplete: () => i3.destroy() });
    }), O(this.scene, `do:vfx/tp-burst`, w(`vfx/tp-burst`)).then((n3) => {
      if (!n3 || !this.c.active) return;
      let i3 = this.scene.add.image(r2, r2, `do:vfx/tp-burst`).setAlpha(0);
      this.c.add(i3);
      let a3 = t2 * 2.3 * e2 / (i3.width || 1), o2 = { f: 0 };
      this.scene.tweens.add({ targets: o2, f: 1, duration: j.moment, onUpdate: () => {
        let e3 = o2.f;
        i3.setScale(a3 * (e3 < 0.2 ? 0.3 + 3 * e3 : 0.9 + 0.35 * (e3 - 0.2) / 0.8)).setAlpha(e3 < 0.2 ? e3 / 0.2 : 1 - (e3 - 0.2) / 0.8);
      }, onComplete: () => i3.destroy() });
    });
    let i2 = `ui:doWave${n2}@${Math.round(t2 * e2)}`;
    if (!this.scene.textures.exists(i2)) {
      let r3 = Math.round(t2 * e2), a3 = this.scene.textures.createCanvas(i2, r3 + 4, r3 + 4), o2 = a3.context;
      o2.strokeStyle = n2, o2.lineWidth = 2 * e2, o2.beginPath(), o2.arc(r3 / 2 + 2, r3 / 2 + 2, r3 / 2 - e2, 0, Math.PI * 2), o2.stroke(), a3.refresh();
    }
    let a2 = this.scene.add.image(r2, r2, i2).setAlpha(0).setScale(0.7);
    this.c.add(a2), this.scene.tweens.add({ targets: a2, scale: 1.9, alpha: { from: 0.9, to: 0 }, delay: 50, duration: j.moment, ease: `Cubic.easeOut`, onComplete: () => a2.destroy() });
  }
  draw(e2, t2, n2) {
    let r2 = this.o, i2 = n2, a2 = i2 / 2, o2 = this.color(), s2 = r2.flat || r2.sticker ? null : this.wait.get(w(this.baseKey()));
    if (r2.flat ? Dn(e2, a2, i2, t2, r2.on ? r2.tone === `core` ? Pn.core : o2 : null) : r2.sticker && kn(e2, a2, i2, t2, r2.on ? r2.tone : `off`), s2 && (r2.tier === 1 && (e2.save(), e2.shadowColor = z(o2, 0.85), e2.shadowBlur = 5 * t2, Q(e2, s2, 0, 0, i2, i2), e2.restore()), e2.save(), e2.shadowColor = z(N.navy900, 0.45), e2.shadowOffsetY = 2 * t2, e2.shadowBlur = 2 * t2, Q(e2, s2, 0, 0, i2, i2), e2.restore()), r2.sel && r2.sticker ? An(e2, a2, i2, t2) : r2.sel && jn(e2, a2, a2, a2 + (r2.flat ? 8 : r2.shape === `h` ? 3 : 5) * t2, t2), r2.segs && r2.gold) {
      let n3 = r2.segs, o3 = (r2.flat ? 0.56 : 0.53) * i2, s3 = n3 > 1 ? 3 : 0, c3 = (r2.flat ? 0.08 : 0.1) * i2;
      e2.lineCap = `butt`;
      for (let i3 = 0; i3 < n3; i3++) {
        let l3 = (i3 / n3 * 360 + s3 / 2 - 90) * (Math.PI / 180), u3 = ((i3 + 1) / n3 * 360 - s3 / 2 - 90) * (Math.PI / 180), d3 = i3 < (r2.lit ?? 0);
        e2.beginPath(), e2.arc(a2, a2, o3, l3 - 0.012, u3 + 0.012), e2.lineWidth = c3 + 3 * t2, e2.strokeStyle = d3 ? N.navy800 : z(N.navy900, 0.3), e2.stroke(), e2.beginPath(), e2.arc(a2, a2, o3, l3, u3), e2.lineWidth = c3, e2.strokeStyle = d3 ? N.gold400 : `rgba(255,255,255,0.72)`, e2.stroke();
      }
    } else if (r2.segs) {
      let n3 = r2.segs, s3 = 0.5828 * i2, c3 = n3 > 1 ? 3 : 0;
      e2.lineWidth = 0.0744 * i2, e2.lineCap = `round`;
      for (let i3 = 0; i3 < n3; i3++) {
        let l3 = (i3 / n3 * 360 + c3 / 2 - 90) * (Math.PI / 180), u3 = ((i3 + 1) / n3 * 360 - c3 / 2 - 90) * (Math.PI / 180), d3 = i3 < (r2.lit ?? 0);
        e2.save(), d3 && (e2.shadowColor = o2, e2.shadowBlur = 2 * t2), e2.strokeStyle = d3 ? o2 : z(N.navy900, 0.4), e2.beginPath(), e2.arc(a2, a2, s3, l3, u3), e2.stroke(), e2.restore();
      }
    }
    let c2 = i2 * 0.56, l2 = a2 - c2 / 2, u2 = a2 - c2 / 2 + c2 * 0.03, d2 = r2.glyph ? w(r2.glyph) : r2.icon ? B(r2.icon)?.url : void 0, f2 = d2 ? this.wait.get(d2) : null;
    if (f2 && !r2.face && !(r2.lock && r2.lockMid) && (r2.on ? Q(e2, f2, l2, u2, c2, c2) : $(e2, l2, u2, c2, c2, r2.sticker ? `saturate(0) brightness(0.8)` : `brightness(0.82) saturate(0.55)`, (e3, t3, n3) => Q(e3, f2, 0, 0, t3, n3))), r2.face) {
      let t3 = r2.face, n3 = this.wait.get(w(t3.src));
      if (n3) {
        let r3 = i2 * 0.74, o3 = a2 - r3 / 2, s3 = a2 - r3 / 2, c3 = (e3, r4) => {
          if (e3.save(), e3.beginPath(), e3.arc(r4 / 2, r4 / 2, r4 / 2, 0, Math.PI * 2), e3.clip(), t3.own) {
            let t4 = Math.max(r4 / n3.width, r4 / n3.height);
            e3.drawImage(n3, (r4 - n3.width * t4) / 2, (r4 - n3.height * t4) / 2, n3.width * t4, n3.height * t4);
          } else {
            let t4 = r4 * 2.1, i3 = t4 * n3.height / n3.width;
            e3.drawImage(n3, (r4 - t4) * 0.5, (r4 - i3) * 0.1, t4, i3);
          }
          e3.restore();
        };
        t3.off ? $(e2, o3, s3, r3, r3, `saturate(0.3) brightness(0.85)`, (e3) => c3(e3, Math.ceil(r3))) : (e2.save(), e2.translate(o3, s3), c3(e2, r3), e2.restore());
      }
    }
    if (r2.lock && r2.lockMid) {
      let n3 = B(`padlock`, `#aeb5c0`, true), r3 = B(`padlock`, `#6f7889`, true), o3 = n3 ? this.wait.get(n3.url) : null, s3 = r3 ? this.wait.get(r3.url) : null, c3 = i2 * 0.46, l3 = a2 - c3 / 2, u3 = a2 - c3 / 2;
      if (s3) for (let [n4, r4] of [[-1, 0], [1, 0], [0, -1], [0, 1], [0, 2]]) Q(e2, s3, l3 + n4 * t2, u3 + r4 * t2, c3, c3);
      o3 && Q(e2, o3, l3, u3, c3, c3);
    } else if (r2.lock) {
      let n3 = (r2.bigLock ? Math.max(20, 0.24 * this.S) : Math.min(20, Math.max(14, 0.36 * this.S))) * t2, a3 = r2.bigLock ? i2 * 0.8 : i2 + 2 * t2 - n3 / 2;
      e2.fillStyle = N.navy800, e2.beginPath(), e2.arc(a3, a3, n3 / 2, 0, Math.PI * 2), e2.fill();
      let o3 = B(`padlock`, N.gold100), s3 = o3 ? this.wait.get(o3.url) : null;
      if (s3) {
        let i3 = r2.bigLock ? n3 * 0.6 : Math.min(n3 * 0.82, Xe(14) * t2);
        Q(e2, s3, a3 - i3 / 2, a3 - i3 / 2, i3, i3);
      }
    }
    if (r2.done && !r2.lock && !r2.dot) {
      let n3 = i2 * 0.32, r3 = i2 - n3 * 0.5, a3 = n3 * 0.5;
      e2.fillStyle = N.jade500, e2.strokeStyle = `#ffffff`, e2.lineWidth = 1.5 * t2, e2.beginPath(), e2.arc(r3, a3, n3 / 2, 0, Math.PI * 2), e2.fill(), e2.stroke(), e2.lineWidth = n3 * 0.14, e2.lineCap = `round`, e2.lineJoin = `round`, e2.beginPath(), e2.moveTo(r3 - n3 * 0.22, a3), e2.lineTo(r3 - n3 * 0.05, a3 + n3 * 0.17), e2.lineTo(r3 + n3 * 0.24, a3 - n3 * 0.16), e2.stroke();
    }
    if (r2.dot) {
      let n3 = 11 * t2, r3 = i2 - 0.02 * i2 - n3 / 2, a3 = 0.02 * i2 + n3 / 2;
      e2.fillStyle = `#ffffff`, e2.beginPath(), e2.arc(r3, a3, n3 / 2 + 2 * t2, 0, Math.PI * 2), e2.fill(), e2.fillStyle = N.rose500, e2.beginPath(), e2.arc(r3, a3, n3 / 2, 0, Math.PI * 2), e2.fill();
    }
  }
  arrange(e2, t2, n2, r2) {
    this.rk.shown && (this.rk.measure(), this.rk.lay.abs = { x: (n2 - this.rk.mw) / 2, y: r2 + 8 - this.rk.mh }), super.arrange(e2, t2, n2, r2);
  }
};
function In(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = Math.max(1, Math.round(n2)), c2 = Math.max(1, Math.round(r2)), l2 = Math.max(s2 / t2.width, c2 / t2.height), u2 = t2.width * l2, d2 = t2.height * l2, f2 = Object.assign(document.createElement(`canvas`), { width: s2, height: c2 }), p2 = f2.getContext(`2d`);
  p2.drawImage(t2, (s2 - u2) * i2, (c2 - d2) * a2, u2, d2), p2.globalCompositeOperation = `source-atop`, p2.fillStyle = o2.tint, p2.fillRect(0, 0, s2, c2), p2.globalCompositeOperation = `source-over`;
  let m2 = o2.fade;
  Ln(p2, 0, 0, s2, c2, [m2[0] * s2, m2[1] * c2, m2[2] * s2, m2[3] * c2]), e2.save(), e2.globalAlpha *= o2.a, e2.drawImage(f2, 0, 0), e2.restore();
}
function Ln(e2, t2, n2, r2, i2, a2) {
  e2.save(), e2.globalCompositeOperation = `destination-out`;
  let o2 = (t3, n3, r3, i3, a3, o3, s2, c2) => {
    let l2 = e2.createLinearGradient(t3, n3, r3, i3);
    l2.addColorStop(0, `rgba(0,0,0,1)`), l2.addColorStop(1, `rgba(0,0,0,0)`), e2.fillStyle = l2, e2.fillRect(a3, o3, s2, c2);
  };
  a2[0] > 0 && o2(t2, 0, t2 + a2[0], 0, t2, n2, a2[0], i2), a2[1] > 0 && o2(0, n2, 0, n2 + a2[1], t2, n2, r2, a2[1]), a2[2] > 0 && o2(t2 + r2, 0, t2 + r2 - a2[2], 0, t2 + r2 - a2[2], n2, a2[2], i2), a2[3] > 0 && o2(0, n2 + i2, 0, n2 + i2 - a2[3], t2, n2 + i2 - a2[3], r2, a2[3]), e2.restore();
}
var Rn = /* @__PURE__ */ new WeakMap(), zn = (e2, t2) => t2 - e2 > 4;
function Bn(e2, t2, n2, r2, i2, a2 = 1) {
  if (i2.url && !t2) return;
  let o2 = Math.max(1, Math.round(n2)), s2 = Math.max(1, Math.round(r2 * (i2.band ?? 1))), c2 = i2.alpha ?? 1, l2 = c2 === 1 ? null : Object.assign(document.createElement(`canvas`), { width: o2, height: s2 }), u2 = l2?.getContext(`2d`) ?? e2;
  if (u2.save(), u2.beginPath(), i2.card) {
    let e3 = i2.card * a2, t3 = i2.cardCorners ?? [true, true, true, true];
    u2.roundRect(0, 0, o2, s2, t3.map((t4) => t4 ? e3 : 0));
  } else u2.rect(0, 0, o2, s2);
  if (u2.clip(), i2.url && t2 && i2.ink) In(u2, t2, o2, s2, i2.fx ?? 0.5, i2.fy ?? 0.5, i2.ink);
  else if (i2.url && t2) {
    let e3 = Math.max(o2 / t2.width, s2 / t2.height), n3 = t2.width * e3, r3 = t2.height * e3;
    i2.filter && H && (u2.filter = i2.filter), u2.drawImage(i2.filter && !H ? qe(t2, i2.filter) : t2, (o2 - n3) * (i2.fx ?? 0.5), (s2 - r3) * (i2.fy ?? 0.5), n3, r3), i2.filter && H && (u2.filter = `none`);
  } else if (i2.glow) {
    let e3 = o2 * 0.62, t3 = s2 * 0.62;
    u2.save(), u2.translate(o2 / 2, s2 / 2), u2.scale(1, t3 / e3);
    let n3 = u2.createRadialGradient(0, 0, 0, 0, 0, e3);
    n3.addColorStop(0, z(i2.glow, 0.38)), n3.addColorStop(0.55, z(i2.glow, 0.22)), n3.addColorStop(1, z(i2.glow, 0)), u2.fillStyle = n3, u2.fillRect(-e3, -e3, e3 * 2, e3 * 2), u2.restore();
  }
  i2.veil?.(u2, o2, s2), i2.fade ? Ln(u2, 0, 0, o2, s2, [i2.fade[0] * o2, i2.fade[1] * s2, i2.fade[2] * o2, i2.fade[3] * s2]) : i2.card || pt(u2, o2, s2), u2.restore(), l2 && (e2.save(), e2.globalAlpha = c2, e2.drawImage(l2, 0, 0), e2.restore());
}
var Vn = class extends I {
  stage;
  cell;
  back;
  bk = null;
  bn = 0;
  bwait;
  bfit = new tt();
  key = void 0;
  cw = 0;
  ch = 0;
  side = null;
  sc = null;
  acts = null;
  sep = null;
  brief = null;
  S = 0;
  sw = 0;
  sh = 0;
  portraitStage = null;
  win;
  hooks;
  dSig = null;
  bSig = null;
  popAt = null;
  popR = null;
  popFoot = null;
  popSc = null;
  constructor(e2, t2, n2) {
    super(e2.root, { grow: 1, shrink: 1, ...t2 }), this.win = e2, this.hooks = n2;
    let r2 = e2.root, i2 = () => {
      this.back.c.active && (this.bn++, this.paintBack());
    };
    if (this.back = this.add(new W(r2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
      let a2 = this.bk;
      if (!a2) return;
      let o2 = a2.url ? this.bwait.get(w(a2.url)) : null, s2 = o2 ? this.bfit.get(o2, Math.max(n3 / o2.width, r3 * (a2.band ?? 1) / o2.height), i2) : null;
      if (o2 && !s2) {
        Ze.miss = true;
        return;
      }
      Bn(e3, s2, n3, r3, a2, t3);
    })), D.touch && (this.back.maxRasterK = 2), this.back.shown = false, this.bwait = new Z(i2, () => this.back.c.active), this.cell = this.add(new I(r2, { abs: { x: 0, y: 0 } })), this.stage = this.cell.add(new I(r2, { abs: { x: 0, y: 0 } })), D.narrow) n2.brief && (this.brief = this.add(new st(r2, { abs: { x: 0, y: 0 } }, { content: { dir: `col`, align: `stretch`, gap: D.short ? 6 : 10 } })));
    else {
      let e3 = this.side = this.add(new F(r2, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch` }, ``, null));
      this.sc = e3.add(new st(r2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 10, pad: 12 } })), this.sep = e3.add(new F(r2, { h: 1 }, `do-sep`, { r: 0, fill: N.sky300 })), this.acts = e3.add(new I(r2, { dir: `col`, align: `stretch`, gap: 8, pad: [8, 12, 12, 12] }));
    }
    this.c.once(bt.GameObjects.Events.DESTROY, () => {
      this.bfit.destroy(), this.popR && rt(this.popR);
    });
  }
  sync(e2, t2, n2) {
    let r2 = this.root, i2 = n2 === this.key ? this.sc?.pos : void 0, a2 = n2 === this.key ? this.brief?.pos : void 0;
    if (e2 !== this.dSig) {
      if (this.dSig = e2, this.sc && this.acts && this.sep) {
        this.sc.content.clear(), bn(() => this.hooks.detail(this.sc.content, r2)), this.acts.clear();
        let e3 = bn(() => !!this.hooks.acts?.(this.acts, r2));
        this.acts.shown = e3, this.sep.shown = e3 && !this.hooks.noSep, i2 !== void 0 && this.sc.restore(i2);
      }
      if (this.popR?.top.c.active && this.popAt) {
        if (n2 === this.key && this.popSc && this.popFoot) {
          let e3 = this.popSc, t3 = this.popFoot, n3 = e3.pos;
          e3.content.clear(), t3.clear(), this.fillPopup(e3, t3), t3.shown = t3.kids.length > 0, e3.restore(n3);
        } else nt() === this.popR && this.openPop(n2 === this.key);
      }
    }
    this.brief && t2 !== this.bSig && (this.bSig = t2, this.brief.content.clear(), this.hooks.brief?.(this.brief.content, r2), a2 !== void 0 && this.brief.restore(a2)), this.sc?.keyed(n2), this.brief?.keyed(n2), n2 !== this.key && (this.key = n2, this.paintBack());
  }
  paintBack() {
    let e2 = this.S, t2 = zn(e2, this.ch), n2 = e2 > 0 && (this.cw - e2 > 4 || t2) ? Rn.get(this.win)?.(this.key) ?? null : null;
    n2?.band && t2 && (n2 = null), this.bk = n2, this.back.shown = !!n2, n2 && this.back.update(`${n2.url ?? ``}|${n2.glow ?? ``}|${n2.fy}|${n2.band}|${n2.alpha}|${n2.filter ?? ``}|${!!n2.veil}|${n2.card ?? ``}|${n2.cardCorners ?? ``}|${n2.fade ?? ``}|${this.bn}`);
  }
  pop(e2) {
    D.narrow && (this.popAt = ot(e2), this.openPop());
  }
  fillPopup(e2, t2) {
    let n2 = e2.root;
    if (this.hooks.detail(e2.content, n2), this.hooks.acts) {
      let e3 = t2.add(new I(n2, { dir: `col`, align: `stretch`, gap: 8, grow: 1 }));
      this.hooks.acts(e3, n2) || t2.remove(e3);
    }
  }
  openPop(e2 = false) {
    let t2 = this.popAt, n2 = D.short, r2 = e2 ? this.popSc?.pos : void 0, i2 = (e3, t3) => {
      this.popSc = t3, this.fillPopup(t3, e3), r2 !== void 0 && t3.restore(r2);
    }, a2 = this.hooks.detailHeader?.();
    if (a2) {
      this.popR && nt() === this.popR && rt(this.popR), this.popR = mt(this.scene, t2, { ...a2, width: 340 }, (e3, t3, n3, r3, a3) => {
        e3.lay.gap = 10, this.popFoot = t3, i2(t3, a3);
      });
      return;
    }
    this.popFoot = null, this.popR = lt(this.scene, t2, (e3, t3, r3) => {
      let a3 = e3.add(new st(r3, {}, { content: { dir: `col`, align: `stretch`, gap: 10, pad: [0, 2, 0, 2] }, max: () => this.scene.scale.height / r3.k * (n2 ? 0.86 : 0.72) - 70 }));
      i2(t3, a3);
    }, { width: 320, place: n2 ? `side` : `down`, cloud: false });
  }
  hintW() {
    return this.w || this.win.inner();
  }
  keepStage(e2, t2) {
    let { k: n2, maxH: r2, locked: i2 } = this.win.root, a2 = this.portraitStage;
    return (!a2 || !i2 || a2.w !== e2 || a2.k !== n2 || a2.maxH !== r2) && (this.portraitStage = { w: e2, k: n2, maxH: r2, h: t2 }), this.portraitStage.h;
  }
  pick(e2) {
    if (D.narrow) return D.short ? `land` : `port`;
    let t2 = Math.max(He(200), this.hooks.stageMin ?? 0);
    return e2 >= He(this.hooks.sideW ?? 390) + 16 + t2 ? `wide` : `stack`;
  }
  intrinsic() {
    let e2 = this.hintW(), t2 = this.pick(e2);
    if (t2 === `port` && this.hooks.portCol) return [e2, 0];
    if (t2 === `port`) {
      let t3 = this.brief;
      return t3 && (t3.lay.w = e2, t3.lay.h = void 0, t3.measure()), [e2, Math.max(this.hooks.portFloor ?? 0, Math.min(e2, 380, this.portCap())) + (t3 ? 10 + t3.mh : 0)];
    }
    return [0, t2 === `wide` ? 280 : 0];
  }
  portCap() {
    return Math.max(this.hooks.stageMin ?? 0, Math.round(this.scene.scale.height / this.root.k * 0.3));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.pick(n2), a2 = n2, o2 = r2, s2 = (e3, t3, n3, r3, i3) => {
      e3 && (e3.lay.abs = { x: t3, y: n3 }, e3.lay.w = r3, e3.lay.h = i3, e3.measure());
    }, c2 = (e3) => this.sh > 0 && a2 === this.sw && Math.abs(e3 - this.sh) <= 6 ? this.sh : e3;
    if (i2 === `wide`) {
      let e3 = He(this.hooks.sideW ?? 390);
      a2 = n2 - e3 - 16, s2(this.side, n2 - e3, 0, e3, r2);
    } else if (i2 === `stack`) {
      let e3 = this.sc.content, t3 = this.acts;
      e3.lay.w = n2, e3.measure(), t3.shown && t3.measure(), o2 = Math.round(Math.min(n2, Math.max(this.hooks.stageMin ?? 0, r2 * 0.4, r2 - e3.mh - (t3.shown ? t3.mh + 1 : 0) - 12))), this.hooks.stableStage && (o2 = this.keepStage(n2, o2)), o2 = c2(o2), s2(this.side, 0, o2 + 12, n2, Math.max(0, r2 - o2 - 12));
    } else if (i2 === `land`) a2 = o2 = r2, s2(this.brief, r2 + 10, 0, Math.max(0, n2 - r2 - 10), r2);
    else if (this.hooks.portCol) a2 = Math.round(n2 * this.hooks.portCol), o2 = r2, s2(this.brief, a2 + 10, 0, Math.max(0, n2 - a2 - 10), r2);
    else {
      let e3 = this.brief?.content;
      e3 && (e3.lay.w = n2, e3.measure());
      let t3 = Math.max(this.portCap(), this.hooks.stageCap ?? 0);
      if (o2 = Math.min(t3, Math.max(this.hooks.stageMin ?? 0, Math.min(r2 * 0.4, t3), r2 - (e3?.mh ?? r2) - 10)), this.hooks.stableStage) {
        let i3 = this.win.foot.shown ? this.win.foot.mh : 0, a3 = Math.max(i3, ut(this.root, `lg`) * 2 + 24), s3 = Math.max(0, r2 + i3 - a3);
        o2 = this.keepStage(n2, Math.min(t3, Math.max(s3 * 0.4, s3 - (e3?.mh ?? s3) - 10)));
      }
      this.hooks.portFloor && (o2 = Math.max(o2, Math.min(r2, this.hooks.portFloor))), o2 = c2(o2), s2(this.brief, 0, o2 + 10, n2, Math.max(0, r2 - o2 - 10));
    }
    let l2 = Math.max(0, Math.floor(Math.min(a2, o2)));
    s2(this.cell, 0, 0, a2, o2);
    let u2 = this.hooks.bleed?.(a2, o2, n2, r2) ?? [0, 0, 0, 0];
    s2(this.back, -u2[0], -u2[1], a2 + u2[0] + u2[2], o2 + u2[1] + u2[3]), this.cw = a2, this.ch = o2, (l2 !== this.S || a2 !== this.sw || o2 !== this.sh) && l2 > 0 && (this.S = l2, this.sw = a2, this.sh = o2, this.stage.clear(), this.stage.lay.w = l2, this.stage.lay.h = l2, this.hooks.stage(this.stage, l2, a2, o2)), this.stage.lay.abs = { x: Math.floor((a2 - l2) / 2), y: Math.floor((o2 - l2) / 2) }, this.stage.measure(), this.paintBack(), super.arrange(e2, t2, n2, r2);
  }
}, Hn = (e2) => e2.includes(`/`) ? w(e2) : ke.sticker(e2) ?? B(e2)?.url ?? ``, Un = class extends W {
  wait;
  n = 0;
  constructor(e2, t2, n2, r2, i2 = {}) {
    super(e2, { w: r2, h: r2, shrink: 0, ...t2 }, (e3, t3, r3, a2) => {
      let o2 = this.wait.get(Hn(n2));
      if (o2) {
        if (i2.filter) return $(e3, 0, 0, r3, a2, i2.filter, (e4) => Q(e4, o2, 0, 0, r3, a2));
        i2.glow && En(e3, o2, 0, 0, r3, a2, i2.glow, (i2.blur ?? 12) * t3), Q(e3, o2, 0, 0, r3, a2);
      }
    }, i2.glow ? 14 : 0), this.wait = new Z(() => this.update(`${++this.n}`), () => this.c.active);
  }
}, Wn = class extends W {
  fit = new tt();
  constructor(e2, t2, n2, r2) {
    let i2 = Fe.w, a2 = Fe.h, o2 = Me.w, s2 = Me.h, c2 = (o2 - i2) / 2 - 6, l2 = s2 - a2 - 2, u2 = n2.replace(/^char\//, `anim/`), d2 = null, f2 = 0, p2 = () => {
      this.c.active && this.update(`${++f2}`);
    };
    super(e2, { w: r2 * i2 / a2, h: r2, shrink: 0, ...t2 }, (e3, t3, n3) => {
      let r3 = d2?.get(w(u2));
      if (!r3) return;
      let f3 = r3.naturalWidth / (o2 * 4), m2 = r3.naturalHeight >= r3.naturalWidth / 4 * (s2 / o2) * 5 - 2 ? Pe.sit : Ne.cast, h2 = m2 % 4 * o2 + (o2 - i2) / 2 - c2, g2 = Math.floor(m2 / 4) * s2 + s2 - a2 - l2, _2 = n3 / i2, v2 = i2 + 2 * c2, y2 = a2 + l2, b2 = this.fit.get(r3, Math.min(1, _2 / f3), p2, [h2 * f3, g2 * f3, v2 * f3, y2 * f3]);
      if (!b2) {
        Ze.miss = true;
        return;
      }
      b2 === r3 ? e3.drawImage(r3, h2 * f3, g2 * f3, v2 * f3, y2 * f3, -c2 * _2, -l2 * _2, v2 * _2, y2 * _2) : e3.drawImage(b2, -c2 * _2, -l2 * _2, v2 * _2, y2 * _2);
    }, Math.ceil(Math.max(c2, l2) * r2 / a2)), d2 = new Z(p2, () => this.c.active), this.update(`0`);
  }
  destroy() {
    this.fit.destroy(), super.destroy();
  }
}, Gn = class extends F {
  constructor(e2, t2, n2) {
    let r2 = !!n2.stacked;
    super(e2, { dir: r2 ? `col` : `row`, align: r2 ? `stretch` : `center`, gap: r2 ? 4 : 8, ...n2.emphasis ? { pad: [3, 0] } : {}, ...t2 }, ``, null);
    let i2 = r2 ? this.add(new I(e2, { dir: `row`, align: `center`, gap: 8 })) : this, a2 = n2.px?.icon ?? (n2.emphasis ? D.narrow ? 24 : 28 : 18), o2 = i2.add(new I(e2, { w: a2, h: a2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }));
    n2.icon ? o2.add(new V(e2, a2, n2.icon)) : o2.add(new F(e2, { w: 8, h: 8 }, `sl-dot`, { r: L.pill, fill: N.sky500 }));
    let s2 = X(e2, n2.label, { fs: n2.emphasis ? D.narrow ? `xl` : `lg` : `sm`, w: n2.emphasis ? 700 : void 0, wrap: true, lay: { grow: 1, shrink: 1 } });
    n2.px && s2.style({ px: n2.px.label }), i2.add(n2.tip ? pn(s2, n2.tip) : s2);
    let c2 = r2 ? this.add(new I(e2, { dir: `row`, align: `center`, justify: `end`, gap: 8 })) : this, l2 = n2.emphasis ? n2.valFs ?? `x2` : `sm`, u2 = n2.px?.value ?? e2.fs(l2);
    c2.add(new U(e2, { shrink: 0 }, { px: u2, weight: Y.bold, color: n2.tone === `success` ? R.up : R.title }, 1.45, 0, n2.value)), n2.inc ? c2.add(new mn(e2, n2.inc, u2)) : n2.next ? c2.add(new U(e2, { shrink: 0, minW: 54 }, { px: u2, weight: Y.bold, color: R.up, align: `right` }, 1.45, 0, `→ ${n2.next}`)) : n2.note && c2.add(X(e2, n2.note, { fs: `xs`, c: R.sub, lay: { shrink: 0 } }));
  }
}, Kn = class extends W {
  o;
  constructor(e2, t2, n2) {
    super(e2, { h: n2.height === `std` ? 8 : 5, ...t2 }, (e3, t3, n3, r2) => {
      let i2 = this.o, a2 = Math.min(L.sm * t3, r2 / 2), o2 = i2.color ?? N.sky500;
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, n3, r2, a2), e3.clip(), e3.fillStyle = N.sky100, e3.fillRect(0, 0, n3, r2);
      let s2 = n3 * Math.max(0, Math.min(1, i2.value));
      if (s2 > 0) {
        let t4 = e3.createLinearGradient(0, 0, 0, r2);
        t4.addColorStop(0, qn(o2)), t4.addColorStop(1, o2), e3.fillStyle = t4, e3.fillRect(0, 0, s2, r2);
      }
      e3.shadowColor = `rgba(20, 30, 60, 0.28)`, e3.shadowBlur = 3 * t3, e3.shadowOffsetY = t3, e3.beginPath(), e3.rect(-20 * t3, -20 * t3, n3 + 40 * t3, r2 + 40 * t3), e3.roundRect(0, 0, n3, r2, a2), e3.fillStyle = `#000`, e3.fill(`evenodd`), e3.restore(), e3.strokeStyle = We, e3.lineWidth = 1.25 * t3, e3.beginPath(), e3.roundRect(0.6 * t3, 0.6 * t3, n3 - 1.2 * t3, r2 - 1.2 * t3, a2), e3.stroke();
      for (let a3 of i2.ticks ?? []) i2.height === `std` ? (e3.fillStyle = `rgba(20, 30, 60, 0.28)`, e3.fillRect(a3 * n3 - 0.75 * t3, 2 * t3, 1.5 * t3, r2 - 4 * t3)) : (e3.fillStyle = N.navy700, e3.fillRect(a3 * n3 - t3, -2 * t3, 2 * t3, r2 + 4 * t3));
    }, 3), this.o = n2, this.update(JSON.stringify(n2));
  }
  set(e2) {
    this.o = { ...this.o, ...e2 }, this.update(JSON.stringify(this.o));
  }
}, qn = (e2) => {
  let t2 = parseInt(e2.slice(1, 7), 16), n2 = (e3) => Math.round((t2 >> e3 & 255) * 0.6 + 102);
  return `rgb(${n2(16)}, ${n2(8)}, ${n2(0)})`;
}, Jn = class extends I {
  constructor(e2, t2, n2, r2, i2 = {}) {
    super(e2, { dir: `row`, align: `center`, gap: i2.fs === `xs` ? 4 : 6, shrink: 1, ...t2 }), this.add(new V(e2, Xe(i2.size ?? 16), n2));
    let a2 = this.add(X(e2, r2, { fs: i2.fs ?? `sm`, w: i2.weight ?? 700, c: i2.color ?? R.body, wrap: true, lay: { shrink: 1 } }));
    i2.px && a2.style({ px: i2.px });
  }
}, Yn = { thietBo: `eff-ltThietBo`, hoiLong: `sinh-khi`, phanChan: `pet-sk-phanChan`, kimChung: `bell-shield`, batDong: `eff-ltBatDong`, huyetChien: `bloody-sword`, batDiet: `eff-ltKimThan`, longTuong: `tpg-cuongKich`, vanKiep: `diamond-hard`, tuThan: `concentration-orb`, truongTon: `hourglass`, khaiLinh: `healing`, thanUy: `sun`, quangVuc: `tpg-linhHai`, thanToc: `tpg-thanToc`, thanHo: `tpg-hoThe`, tramYeu: `crowned-skull`, tranHon: `tpg-tranHon`, duUy: `dragon-orb`, thanNo: `eff-ptThanNo`, hoChu: `eff-ptHoChu`, chanThan: `stars-stack`, giangLam: `tpg-kimCuong`, batHu: `sun-priest` }, Xn = (e2) => e2.icon ?? Yn[e2.id] ?? `sparkles`;
function Zn(e2) {
  let t2 = e2.findIndex((e3) => e3.open && e3.picked === void 0);
  if (t2 >= 0) return { g: t2, t: 0 };
  let n2 = e2.map((e3) => e3.open).lastIndexOf(true);
  return n2 >= 0 ? { g: n2, t: e2[n2].picked ?? 0 } : { g: 0, t: 0 };
}
var Qn = { face: [`#ffffff`, `#d8f1e3`], lip: `#9fd2b6` }, $n = { face: [`#eef7ff`, `#d3e8fb`], lip: N.sky600 }, er = { face: [`#f6f7f9`, `#e2e5ea`], lip: `#c3c8d0` }, tr = { face: [`#fffdf4`, `#fdf0c4`], lip: `#f3d37e` }, nr = { open: `#a9c8b8`, off: `#c3c8d0`, view: `#3d8fe6` };
function rr(e2, t2, n2, r2, i2, a2, o2 = false) {
  let s2 = 2 * t2, c2 = s2, l2 = s2, u2 = n2 - s2 * 2, d2 = r2 - 1.5 * t2 - s2, f2 = Math.min(L.lg * t2, d2 / 3), p2 = () => {
    e2.beginPath(), e2.roundRect(c2, l2, u2, d2, f2);
  };
  e2.save(), a2 === `on` ? (e2.shadowColor = `rgba(255, 196, 60, 0.55)`, e2.shadowBlur = 12 * t2) : a2 === `view` ? (e2.shadowColor = `rgba(80, 170, 255, 0.6)`, e2.shadowBlur = 10 * t2) : (e2.shadowColor = P(0.16), e2.shadowBlur = 3 * t2, e2.shadowOffsetY = 2 * t2), e2.fillStyle = i2.face[1], p2(), e2.fill(), e2.restore();
  let m2 = e2.createLinearGradient(0, l2, 0, l2 + d2);
  m2.addColorStop(0, i2.face[0]), m2.addColorStop(1, i2.face[1]), e2.fillStyle = m2, p2(), e2.fill(), e2.save(), p2(), e2.clip(), e2.fillStyle = i2.lip, e2.fillRect(0, l2 + d2 - 2.5 * t2, n2, 2.5 * t2);
  let h2 = e2.createRadialGradient(n2 / 2, l2 + d2 * 0.16, 0, n2 / 2, l2 + d2 * 0.16, u2 * 0.42);
  if (h2.addColorStop(0, `rgba(255,255,255,0.75)`), h2.addColorStop(1, `rgba(255,255,255,0)`), e2.fillStyle = h2, e2.fillRect(0, 0, n2, d2 * 0.5), e2.restore(), o2) {
    if (e2.save(), a2 === `on`) {
      let n3 = e2.createLinearGradient(0, l2, 0, l2 + d2);
      n3.addColorStop(0, `#ffd75a`), n3.addColorStop(1, `#e49a17`), e2.strokeStyle = n3, e2.lineWidth = 4 * t2, p2(), e2.stroke(), e2.strokeStyle = `rgba(255,248,205,0.9)`, e2.lineWidth = 1.2 * t2, p2(), e2.stroke();
    } else e2.strokeStyle = a2 === `view` ? nr.view : a2 === `off` ? nr.off : nr.open, e2.lineWidth = (a2 === `view` ? 3 : 1.5) * t2, p2(), e2.stroke();
    if (e2.restore(), a2 === `on`) {
      let r3 = (D.narrow ? 10 : 11) * t2, i3 = n2 - r3 * 0.9, a3 = r3 * 0.55, o3 = e2.createLinearGradient(0, a3 - r3, 0, a3 + r3);
      o3.addColorStop(0, `#ffe27a`), o3.addColorStop(1, `#e7a21e`), e2.save(), e2.shadowColor = P(0.2), e2.shadowBlur = 2 * t2, e2.shadowOffsetY = 1 * t2, e2.fillStyle = o3, e2.beginPath(), e2.arc(i3, a3, r3, 0, Math.PI * 2), e2.fill(), e2.restore(), e2.strokeStyle = `#a86a12`, e2.lineWidth = 1.3 * t2, e2.beginPath(), e2.arc(i3, a3, r3, 0, Math.PI * 2), e2.stroke(), e2.strokeStyle = `#ffffff`, e2.lineWidth = 2.4 * t2, e2.lineCap = `round`, e2.lineJoin = `round`, e2.beginPath(), e2.moveTo(i3 - r3 * 0.45, a3 + r3 * 0.02), e2.lineTo(i3 - r3 * 0.1, a3 + r3 * 0.38), e2.lineTo(i3 + r3 * 0.48, a3 - r3 * 0.36), e2.stroke();
    }
    return;
  }
  (a2 === `on` || a2 === `view`) && (e2.save(), e2.strokeStyle = a2 === `on` ? `#ffffff` : N.sky400, e2.lineWidth = (a2 === `on` ? 3 : 2.5) * t2, p2(), e2.stroke(), e2.restore());
}
var ir = { open: { r: L.lg, fill: [[0, `#ffffff`], [1, `#eef1f6`]], border: [1.5, `#c9d0dd`], drop: [[1, 3, P(0.1)]] }, view: { r: L.lg, fill: [[0, `#f7fbff`], [1, `#e2effc`]], border: [2, `#5aa3ea`], drop: [[1, 3, P(0.1)]] }, on: { r: L.lg, fill: [[0, `#fff8e2`], [0.5, `#fbedc9`], [1, `#ffe2a6`]], border: [2, `#d6a041`], drop: [[0, 6, `rgba(255,176,50,0.4)`]] }, off: { r: L.lg, fill: [[0, `#eef0f4`], [1, `#e2e5ec`]], border: [1.5, `#d3d8e2`] } }, ar = class extends I {
  face;
  nm;
  nmOff = 12;
  nmPx = 0;
  constructor(e2, t2, n2) {
    let r2 = D.narrow, i2 = !!t2.value && (D.dev === `tablet` && innerWidth >= innerHeight || D.short), a2 = t2.on ? t2.mau ? tr : Ge : t2.view ? $n : t2.dim ? er : Qn, o2 = t2.on ? `on` : t2.view ? `view` : t2.dim ? `off` : ``;
    if (t2.row && !t2.value && !r2) {
      super(e2, { dir: `row`, align: `center`, gap: 6, pad: [4, 8, 4, 6], w: 0, grow: 1, shrink: 1, minH: 46 }), this.face = this.add(new F(e2, { abs: { x: 0, y: 0 } }, `art-row-${o2 || `open`}`, ir[o2 || `open`])), this.add(new V(e2, 32, t2.icon)), this.add(new G(e2, { grow: 1, shrink: 1 }, { px: e2.fs(`lg`), weight: 800, color: t2.dim ? R.sub : t2.on ? N.gold900 : R.title, align: `center` }, t2.name, 1.15)), t2.on && (this.add(new V(e2, 18, `check-mark`)).lay.abs = { r: -2, y: -4 }), this.onTap(n2);
      return;
    }
    let s2 = r2 ? t2.value ? 86 : 70 : t2.value ? 78 : 70;
    super(e2, i2 ? { dir: `row`, align: `center`, justify: `center`, gap: 3, pad: [6, 6, 6, 6], w: 0, grow: 1, shrink: 1, minH: 52 } : { dir: `col`, align: `center`, justify: `center`, gap: 0, pad: t2.mau && !r2 ? [3, 8, 5, 8] : [2, 6, 7, 6], w: 0, grow: 1, shrink: 1, minH: s2 });
    let c2 = this.add(new W(e2, { abs: { x: 0, y: 0 } }, (e3, n3, r3, i3) => rr(e3, n3, r3, i3, a2, o2, t2.mau), 10));
    c2.update(`${o2}|${a2.face.join()}`), this.face = c2;
    let l2 = !!t2.mau && !r2 && !i2, u2 = !t2.value && D.short;
    if (this.add(new V(e2, i2 ? 24 : l2 ? 28 : t2.value ? r2 ? 42 : 36 : u2 ? 46 : r2 ? 34 : 36, t2.icon)), t2.value) {
      let n3 = i2 ? this.add(new I(e2, { dir: `col`, align: `start`, gap: 0, shrink: 1 })) : this;
      n3.add(new U(e2, {}, { px: e2.fs(i2 ? `md` : D.short ? `x2` : `xl`), weight: 900, color: t2.on ? N.gold900 : R.title, align: `center` }, 1.05, 1, t2.value));
      let r3 = n3.add(new G(e2, {}, { px: l2 ? e2.fs(`micro`) : e2.fs(`xs`), weight: t2.mau ? 800 : 600, color: t2.mau ? R.title : R.body, align: i2 ? `left` : `center` }, t2.short ?? t2.name, l2 ? 1.05 : 1.1));
      t2.mau && !i2 ? this.nm = r3 : i2 && (this.nm = r3, this.nmOff = 39, this.nmPx = e2.fs(`xs`));
    } else if (!u2) {
      let n3 = e2.fs(r2 ? `xs` : `sm`);
      this.nm = this.add(new G(e2, {}, { px: n3, weight: 800, color: t2.on ? N.gold900 : R.title, align: `center` }, t2.name, 1.2)), this.nmPx = n3;
    }
    t2.on && !t2.mau && (this.add(new V(e2, r2 ? 18 : 20, `check-mark`)).lay.abs = { r: -2, y: -4 }), this.c.setAlpha(t2.dim ? 0.6 : 1), this.onTap(n2);
  }
  arrange(e2, t2, n2, r2) {
    if (this.nm) {
      let e3 = Math.max(8, Math.floor(n2 - this.nmOff));
      this.nm.lay.maxW !== e3 && (this.nm.lay.maxW = e3, this.nmPx && or(this.nm, this.nmPx, e3), yt(this));
    }
    super.arrange(e2, t2, n2, r2), this.face.arrange(0, 0, n2, r2);
  }
};
function or(e2, t2, n2, r2 = 0.8) {
  for (let i2 = t2, a2 = 0; a2 < 6; a2++, i2 = Math.max(t2 * r2, i2 * 0.92)) {
    e2.style({ px: i2 });
    let a3 = e2.fontCtx(), o2 = (t3) => a3.measureText(t3).width / e2.k, s2 = o2(` `), c2 = 1, l2 = 0;
    for (let t3 of e2.text.trim().split(/ +/)) {
      let e3 = o2(t3);
      l2 && l2 + s2 + e3 > n2 - s2 ? (c2++, l2 = e3) : l2 += (l2 ? s2 : 0) + e3;
    }
    if (c2 <= 2 || i2 <= t2 * r2) return;
  }
}
var sr = class extends I {
  dots;
  labels = [];
  constructor(e2, t2) {
    super(e2, { dir: `col`, align: `stretch`, gap: t2 }), this.dots = this.add(new W(e2, { abs: { x: 0, y: 0 } }, (e3, t3) => {
      e3.fillStyle = N.ink400;
      for (let n2 = 0; n2 + 1 < this.labels.length; n2++) {
        let r2 = this.labels[n2], i2 = this.labels[n2 + 1], [a2, o2] = this.at(r2), [, s2] = this.at(i2), c2 = (a2 + r2.w / 2) * t3, l2 = (o2 + r2.h + 3) * t3, u2 = (s2 - 3) * t3;
        for (let n3 = l2; n3 <= u2; n3 += 4.5 * t3) e3.beginPath(), e3.arc(c2, n3, 1.2 * t3, 0, Math.PI * 2), e3.fill();
      }
    }, 2));
  }
  at(e2) {
    let t2 = 0, n2 = 0;
    for (let r2 = e2; r2 && r2 !== this; r2 = r2.parent) t2 += r2.x, n2 += r2.y;
    return [t2, n2];
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.dots.arrange(0, 0, n2, r2), this.dots.update(this.labels.map((e3) => `${this.at(e3).join(`:`)}|${e3.h}`).join(`,`));
  }
};
function cr(e2, t2, n2) {
  let r2 = D.narrow, { rows: i2, pending: a2, attempt: o2 } = n2, s2 = n2.view ?? a2 ?? Zn(i2), c2 = e2.add(new I(t2, { dir: `row`, align: `center`, gap: 8 }));
  c2.shown = !n2.noHead, c2.add(new V(t2, r2 ? 26 : 32, n2.icon)), c2.add(X(t2, n2.title, { fs: D.short ? `x2` : `xl`, w: 900, wrap: true, lay: { grow: 1, shrink: 1 } })), n2.note && !n2.lock && c2.add(new dt(t2, { shrink: 0 }, n2.title, [n2.note]));
  let l2 = e2.add(new sr(t2, 4)), u2 = i2.map((e3) => X(t2, e3.at, { fs: `xs`, w: 700, c: e3.open ? R.title : R.off })), d2 = r2 ? 30 : 24, f2 = Math.max(r2 ? 44 : 50, ...u2.map((e3) => (e3.measure(), Math.ceil(e3.mw) + 12)));
  i2.forEach((e3, i3) => {
    let a3 = l2.add(new I(t2, { dir: `row`, align: n2.stack ? `stretch` : `center`, gap: r2 ? 4 : 6 })), o3 = a3.add(new I(t2, { dir: `col`, align: `center`, justify: `center`, w: f2, shrink: 0 })).add(new I(t2, { dir: `col`, align: `center`, gap: 2 }));
    if (l2.labels.push(o3), n2.mau && !r2) {
      let n3 = e3.open ? s2.g === i3 ? `view` : `on` : `off`, r3 = { on: [[0, `#3c5488`], [1, `#22335c`]], view: [[0, `#5aa3ea`], [1, `#2f73c4`]], off: [[0, `#a3abb9`], [1, `#7f8899`]] }[n3], a4 = o3.add(new F(t2, { w: 46, h: 46, dir: `col`, align: `center`, justify: `center`, gap: 0 }, `kq-disk-${n3}`, { r: L.pill, fill: r3, border: [2, `rgba(255,255,255,0.9)`], drop: [[1, 3, P(0.25)]] }));
      e3.open ? a4.add(new U(t2, {}, { px: t2.fs(`x2`), weight: 900, color: `#ffffff` }, 1, 0, E(i3 + 1))) : a4.add(new V(t2, 18, `padlock`)), a4.add(u2[i3]).style({ px: t2.fs(`micro`), weight: 800, color: `#ffffff` }), Qe(u2[i3], t2.fs(`micro`), 40, 0.85);
    } else {
      let r3 = !!n2.mau && e3.open && e3.picked === void 0, a4 = o3.add(new F(t2, { w: d2, h: d2, dir: `row`, align: `center`, justify: `center` }, r3 ? `kq-n-free` : e3.open ? `tt-n` : `tt-n-off`, { r: L.pill, fill: r3 ? [[0, `#fff3cd`], [1, `#fedf86`]] : e3.open ? N.navy800 : `#9aa3b4` }));
      e3.open ? a4.add(new U(t2, {}, { px: t2.fs(`sm`), weight: 800, color: r3 ? R.title : `#ffffff` }, 1, 0, E(i3 + 1))) : a4.add(new V(t2, Math.round(d2 * 0.66), `padlock`)), o3.add(new F(t2, { dir: `row`, align: `center`, justify: `center`, pad: [1, 6] }, n2.mau ? `kq-at` : `tt-at`, { r: L.pill, fill: [[0, `#fffaf0`], [1, N.gold100]], ...n2.mau && { border: [1.25, `#c79a4a`] } })).add(u2[i3]);
    }
    e3.options.forEach((r3, o4) => a3.add(new ar(t2, { icon: Xn(r3), name: r3.name, value: r3.value, short: r3.short, on: e3.picked === o4, view: s2.g === i3 && s2.t === o4, dim: !e3.open, mau: n2.mau, row: n2.row }, () => {
      (n2.view?.g !== i3 || n2.view.t !== o4) && n2.onview({ g: i3, t: o4 });
    })));
  });
  let p2 = (e3) => i2[e3.g].options[e3.t].name, m2 = i2[s2.g], h2 = m2.options[s2.t], g2 = (e3) => e3?.g === s2.g && e3.t === s2.t;
  a2 && !g2(a2) && e2.add(X(t2, T(`ui.tl.art.pending`, { name: p2(a2) }), { fs: `xs`, w: 700, c: R.body, wrap: true }));
  let _2 = n2.mau || n2.row && !r2, v2 = (n2.detail ?? e2).add(_2 ? new F(t2, { dir: `row`, align: `center`, gap: 10, pad: r2 ? [6, 10] : [8, 14], ...n2.detail ? { grow: 1, shrink: 1 } : {} }, `kq-detail`, { r: L.lg, fill: [[0, `#ffffff`], [1, `#f6f9fd`]], border: [1.5, `#d5deeb`], drop: [[1, 4, P(0.08)]] }) : new I(t2, { dir: `row`, align: `center`, gap: 10, ...n2.detail ? { grow: 1, shrink: 1 } : {} })), y2 = n2.bigPick;
  v2.add(new V(t2, y2?.icon ?? (r2 ? 34 : 42), Xn(h2)));
  let b2 = v2.add(new I(t2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 })), ee2 = b2.add(X(t2, h2.name, { fs: _2 ? `xl` : `lg`, w: 800, wrap: true })), te2 = b2.add(X(t2, h2.desc, { fs: `sm`, c: R.body, wrap: true }));
  y2 && (ee2.style({ px: y2.name, weight: 900 }), te2.style({ px: y2.desc }));
  let x2 = y2 ? (n2.detail ?? e2).add(new I(t2, { dir: `row`, justify: `center`, pad: [6, 0, 0, 0] })) : v2.add(new I(t2, { dir: `col`, align: `end`, shrink: 0 }));
  if (g2(a2)) {
    let e3 = T(`ui.tl.art.pending`, { name: h2.name });
    x2.add(new ft(t2, {}, { size: D.row, variant: `ghost`, round: true, text: ``, busy: true, disabled: true, tip: e3 }, () => {
    }));
  } else m2.picked === s2.t && m2.open ? x2.add(new Jn(t2, {}, `check-mark`, T(`ui.tl.art.on`), { fs: `xs`, color: R.up, size: 14 })) : m2.open ? n2.lock || x2.add(new ft(t2, {}, { size: D.row, variant: _2 || y2 ? `gold` : `primary`, text: T(`ui.tl.art.pick`), disabled: !!a2, reason: a2 ? T(`ui.kit.loadLate`) : void 0, ...y2 ? { dims: { h: y2.h, minW: y2.w }, px: y2.px, icon: Xn(h2) } : _2 && { dims: { minW: r2 ? 72 : 96 }, ...D.short && { px: t2.fs(`lg`) } } }, () => n2.onpick(s2))) : x2.add(new Jn(t2, {}, `padlock`, m2.lock, { fs: `xs`, color: R.off, weight: 500, size: 14 }));
  let S2 = o2;
  !a2 && !n2.lock && S2 && i2[S2.g]?.open && i2[S2.g].picked !== S2.t && !g2(S2) && e2.add(new I(t2, { dir: `row`, justify: `end` })).add(new ft(t2, {}, { size: D.row, variant: `soft`, text: T(`ui.tl.art.retry`, { name: p2(S2) }) }, () => n2.onpick(S2))), n2.lock && e2.add(new Jn(t2, {}, `padlock`, n2.lock, { fs: `xs`, color: R.warn, weight: 500, size: 14 }));
}
var lr = `saturate(0.2) brightness(1.06)`, ur = class extends I {
  o;
  sky;
  ring;
  wait;
  n = 0;
  tw = null;
  constructor(e2, t2, n2) {
    super(e2, t2), this.o = n2, this.wait = new Z(() => {
      this.n++, this.redraw();
    }, () => this.c.active), this.sky = this.add(new W(e2, { abs: { x: 0, y: 0 }, w: t2.w, h: t2.h }, (e3, t3, n3, r2) => this.draw(e3, t3, n3, r2), 10)), this.ring = this.add(new W(e2, { abs: { x: 0, y: 0 }, w: t2.w, h: t2.h }, (e3, t3, n3, r2) => this.drawNext(e3, t3, n3, r2), 10)), this.c.once(bt.GameObjects.Events.DESTROY, () => this.tw?.remove()), this.redraw();
  }
  set(e2) {
    let t2 = JSON.stringify(this.o);
    return this.o = { ...this.o, ...e2 }, JSON.stringify(this.o) !== t2 && this.redraw(), this;
  }
  at(e2) {
    let t2 = this.o.pts[e2] ?? [50, 50];
    return [t2[0] / 100 * (this.lay.w ?? 0), t2[1] / 100 * (this.lay.h ?? 0)];
  }
  redraw() {
    let e2 = this.o;
    this.sky.update(`${e2.art ?? ``}|${e2.artAlpha}|${e2.lit}|${e2.next}|${e2.stone}|${e2.pts.length}|${this.n}`), this.ring.update(`${e2.next}|${e2.stone}`), this.tw?.remove(), this.tw = null, this.ring.c.setAlpha(1), e2.next >= 0 && !e2.stone && !A() && (this.tw = this.scene.tweens.add({ targets: this.ring.c, alpha: { from: 1, to: 0.35 }, duration: 900, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }));
  }
  draw(e2, t2, n2, r2) {
    let i2 = this.o, a2 = Math.min(n2, r2) / 100, o2 = i2.pts.map(([e3, t3]) => [e3 / 100 * n2, t3 / 100 * r2]), s2 = Math.max(1, i2.group), c2 = e2.createRadialGradient(n2 / 2, r2 / 2, 0, n2 / 2, r2 / 2, n2 * 0.55);
    c2.addColorStop(0, i2.stone ? `rgba(120,124,150,0.28)` : `rgba(76,56,160,0.42)`), c2.addColorStop(0.7, i2.stone ? `rgba(120,124,150,0.12)` : `rgba(96,74,180,0.2)`), c2.addColorStop(1, `rgba(96,74,180,0)`), e2.fillStyle = c2, e2.fillRect(0, 0, n2, r2);
    let l2 = i2.art ? this.wait.get(w(i2.art)) : null;
    l2 && (e2.globalAlpha = i2.artAlpha ?? 0.35, i2.stone ? $(e2, 0, 0, n2, r2, lr, (e3) => Q(e3, l2, 0, 0, n2, r2)) : Q(e2, l2, 0, 0, n2, r2), e2.globalAlpha = 1), e2.lineCap = `round`;
    for (let n3 = 1; n3 < o2.length; n3++) {
      let r3 = Math.floor(n3 / s2) === Math.floor((n3 - 1) / s2), c3 = !i2.stone && n3 < i2.lit;
      e2.save(), e2.beginPath(), e2.moveTo(o2[n3 - 1][0], o2[n3 - 1][1]), e2.lineTo(o2[n3][0], o2[n3][1]), c3 && i2.flat ? (e2.strokeStyle = `#f7bd3a`, e2.lineWidth = (r3 ? 0.95 : 0.6) * a2) : c3 ? (e2.shadowColor = `rgba(255,206,96,0.95)`, e2.shadowBlur = 7 * t2, e2.strokeStyle = `#ffe7a3`, e2.lineWidth = (r3 ? 0.75 : 0.5) * a2) : (e2.strokeStyle = `rgba(255,255,255,0.62)`, e2.lineWidth = (r3 ? 0.45 : 0.3) * a2, r3 || e2.setLineDash([1.2 * a2, 1.2 * a2])), e2.stroke(), e2.restore();
    }
    o2.forEach(([n3, r3], o3) => {
      let s3 = !i2.stone && o3 < i2.lit, c3 = !i2.stone && o3 === i2.next, l3 = (c3 ? 1.9 : s3 ? 1.45 : 1) * a2;
      e2.save(), (s3 || c3) && !i2.flat && (e2.shadowColor = c3 ? `rgba(255,190,60,1)` : `rgba(255,214,120,0.95)`, e2.shadowBlur = (c3 ? 16 : 10) * t2), e2.beginPath(), e2.arc(n3, r3, l3, 0, Math.PI * 2), e2.fillStyle = c3 ? N.gold300 : s3 ? `#fffbe9` : `rgba(255,255,255,0.78)`, e2.fill(), e2.restore(), e2.lineWidth = Math.max(1, 0.22 * a2), e2.strokeStyle = s3 || c3 ? z(N.gold700, 0.8) : z(N.navy800, 0.55), e2.beginPath(), e2.arc(n3, r3, l3, 0, Math.PI * 2), e2.stroke();
    });
  }
  drawNext(e2, t2, n2, r2) {
    let i2 = this.o, a2 = i2.pts[i2.next];
    if (!a2 || i2.stone) return;
    let o2 = Math.min(n2, r2) / 100, s2 = a2[0] / 100 * n2, c2 = a2[1] / 100 * r2;
    e2.save(), e2.shadowColor = `rgba(255,190,60,0.9)`, e2.shadowBlur = 10 * t2, e2.strokeStyle = N.gold300, e2.lineWidth = 0.6 * o2, e2.beginPath(), e2.arc(s2, c2, 3.4 * o2, 0, Math.PI * 2), e2.stroke(), e2.restore();
    let l2 = c2 - 5.6 * o2, u2 = 2.6 * o2;
    e2.beginPath(), e2.moveTo(s2 - u2, l2 - u2 * 1.3), e2.lineTo(s2 + u2, l2 - u2 * 1.3), e2.lineTo(s2, l2), e2.closePath(), e2.lineJoin = `round`, e2.lineWidth = Math.max(2 * t2, 0.6 * o2), e2.strokeStyle = N.navy800, e2.stroke(), e2.fillStyle = `#ffffff`, e2.fill();
  }
  fx(e2, t2, n2, r2) {
    A() || O(this.scene, `tt:${e2}`, w(e2)).then((i2) => {
      if (!i2 || !this.c.active) return;
      let a2 = this.scene.add.image(t2 * this.k, n2 * this.k, `tt:${e2}`);
      this.c.add(a2), r2(a2);
    });
  }
  flash(e2) {
    let t2 = this.k, [n2, r2] = this.at(e2), i2 = Math.min(this.lay.w ?? 0, this.lay.h ?? 0);
    if (this.fx(`vfx/tt-star`, n2, r2, (e3) => {
      let n3 = i2 * 0.2 * t2 / (e3.width || 1);
      e3.setScale(n3 * 0.35).setAlpha(1), this.scene.tweens.add({ targets: e3, scale: n3, alpha: 0, duration: j.moment, ease: `Cubic.easeOut`, onComplete: () => e3.destroy() });
    }), e2 + 1 >= this.o.pts.length) return;
    let [a2, o2] = this.at(e2 + 1), s2 = Math.hypot(a2 - n2, o2 - r2);
    this.fx(`vfx/tt-link`, n2, r2, (e3) => {
      e3.setOrigin(0, 0.5).setRotation(Math.atan2(o2 - r2, a2 - n2)).setScale(s2 * t2 / (e3.width || 1), i2 * 0.05 * t2 / (e3.height || 1)).setAlpha(0), this.scene.tweens.add({ targets: e3, alpha: { from: 0, to: 1 }, delay: 120, duration: 220, yoyo: true, hold: 160, onComplete: () => e3.destroy() });
    });
  }
  bloom(e2) {
    let t2 = this.lay.w ?? 0, n2 = this.lay.h ?? 0, r2 = this.k;
    this.fx(e2, t2 / 2, n2 / 2, (e3) => {
      let i2 = Math.min(t2, n2) * r2 / (e3.width || 1);
      e3.setScale(i2 * 0.55).setAlpha(0), this.scene.tweens.chain({ targets: e3, tweens: [{ alpha: 1, scale: i2 * 1.12, duration: 600, ease: `Back.easeOut` }, { alpha: 0, scale: i2, delay: 700, duration: 450, ease: `Sine.easeIn` }], onComplete: () => e3.destroy() });
    });
  }
  wave() {
    let e2 = this.lay.w ?? 0, t2 = this.lay.h ?? 0, n2 = this.k;
    this.fx(`vfx/tt-wave`, e2 / 2, t2 / 2, (r2) => {
      let i2 = Math.min(e2, t2) * 1.3 * n2 / (r2.width || 1);
      r2.setScale(i2 * 0.2).setAlpha(1), this.scene.tweens.add({ targets: r2, scale: i2, alpha: 0, duration: 1200, ease: `Cubic.easeOut`, onComplete: () => r2.destroy() });
    });
  }
};
export { Ft as $, ln as A, qt as B, jn as C, Tn as D, X as E, kt as F, Et as G, Tt as H, jt as I, Mt as J, Ot as K, Pt as L, pn as M, yn as N, mn as O, St as P, Lt as Q, Xt as R, Cn as S, zn as T, Ct as U, Jt as V, Dt as W, Rt as X, Nt as Y, It as Z, En as _, Kn as a, Wt as at, xn as b, Gn as c, Kt as ct, cr as d, $t as dt, xt as et, Zn as f, Q as g, $ as h, Z as i, Ut as it, cn as j, un as k, Un as l, Qt as lt, Bn as m, Vn as n, Vt as nt, Wn as o, Ht as ot, Rn as p, wt as q, Fn as r, zt as rt, ur as s, Gt as st, Yn as t, Bt as tt, Jn as u, Zt as ut, wn as v, Hn as w, Sn as x, In as y, Yt as z };
