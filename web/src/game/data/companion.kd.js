// Thiên Kiếp Lục — src/game/data/companion.kd.js
import { r as e } from "../core/rolldownRuntime.kd.js";
import { u as t } from "../core/notices.kd.js";
import { wt as n, xt as r } from "./nguyenThan.kd.js";
import { Ia as i, Ml as a, Qs as o, gp as s, lp as c, mm as l, no as u, os as d, vp as f } from "./maps.kd.js";
import { Au as p, Cd as m, Du as h, Gl as g, Il as _, Kl as v, Ll as y, Ou as b, Qu as x, Rl as ee, Vl as S, Zu as C, cu as w, di as te, fu as ne, gu as T, hu as E, jc as re, mi as ie, ud as D, uu as O, wd as ae } from "./tongVan.kd.js";
import { $r as oe, Bs as se, Ia as ce, Is as le, Ks as ue, Us as de, Vs as fe, Ws as k } from "./tinhVuc.kd.js";
import { n as pe, o as A } from "./artIndex.kd.js";
import { _ as j, d as M, f as me, l as N, p as P, r as he, v as F } from "../core/t.kd.js";
import { c as ge, r as _e } from "../core/session.js";
import { y as I } from "../hud/social.kd.js";
import { p as ve } from "../core/windows.kd.js";
import "../hud/dmgRank.kd.js";
import { t as L } from "./names.kd.js";
import "./shared.kd.js";
import { g as ye, s as R } from "./reward.kd.js";
import { a as be, o as xe, qr as z } from "../network/net.kd.js";
import { i as Se } from "../engine/dpr.js";
import { h as Ce } from "../hud/faces.kd.js";
import { C as we, _ as B, l as V, y as Te } from "../ui/copy.kd.js";
import "../core/assets.kd.js";
import { t as Ee } from "../engine/phaser.kd.js";
import { Z as H, et as U, i as W, lt as De, n as G, nt as Oe, r as K, st as ke, ut as Ae } from "../ui/node.kd.js";
import { a as je, r as Me } from "../ui/parts.kd.js";
import { N as Ne, S as Pe, _ as Fe, c as Ie, f as Le, s as Re } from "../ui/pop.kd.js";
import { a as q } from "../ui/scroll.kd.js";
import { B as ze, _ as Be, c as Ve, f as He, i as Ue, n as We, t as J } from "../ui/controls.kd.js";
import { Dt as Ge, Gt as Ke, H as qe, Lt as Je, Q as Ye, Rt as Xe, St as Ze, Wt as Qe, Y as $e, _t as Y, g as et, ht as tt, it as X, q as nt, rt, w as it } from "../ui/window.kd.js";
import { J as at, Ot as ot, ai as st, g as ct, mi as lt, ui as ut } from "./item.kd.js";
import { t as dt } from "../core/art.kd.js";
import { v as ft } from "../ui/tipModel.kd.js";
import { a as Z } from "../ui/pct.kd.js";
import { i as pt } from "./money.kd.js";
import { n as mt, t as ht } from "../ui/mauPick.kd.js";
import { E as gt, a as _t, c as vt } from "./cultivate.js";
import { u as yt } from "../engine/char.kd.js";
var bt = e(Ee(), 1), xt = (e3) => [[`pet`, j(`ui.companion.tab.pet`), { icon: `wolf-howl`, badge: e3.pet }], [`nurture`, j(`ui.nurture.pet`), { icon: `boi-linh`, badge: e3.nurture }], [`ally`, j(`ui.companion.tab.ally`), { icon: `sword-clash` }], [`partner`, j(`ui.companion.tab.partner`), { icon: `linked-rings`, badge: e3.partner }]], St = [`partner`, `friend`, `guild`, `peer`], Ct = (e3) => [...e3].sort((e4, t2) => St.indexOf(e4.kind) - St.indexOf(t2.kind) || t2.power - e4.power), wt = { partner: `danger`, guild: `warn`, friend: `accent`, peer: `faint` }, Tt = (e3) => {
  let t2 = e3.gender ?? (R.partner?.partner?.name === e3.name ? R.partner.partner.gender : void 0) ?? I.friends?.find((t3) => t3.name === e3.name)?.gender ?? I.guild?.members.find((t3) => t3.name === e3.name)?.gender;
  return t2 === `nam` || t2 === `nu` ? t2 : void 0;
}, Et = (e3) => _.includes(e3) ? { icon: `hearts`, text: j(`ui.companion.allyHealFx`, { pct: Math.round(ee * 100), s: y / 1e3 }) } : { icon: ft[n[e3]?.element ?? `kim`], text: j(`ui.companion.allyHitFx`, { el: L.element(n[e3]?.element ?? `kim`), pct: Math.round(S * 100) }) };
function Dt(e3, t2) {
  let n2 = i(t2), r2 = e3?.day === n2 ? e3 : R.allies?.day.day === n2 ? R.allies.day : void 0, a2 = r2?.used ?? 0;
  return { used: a2, partnerUsed: !!r2?.partner, left: Math.max(0, 3 - a2) };
}
var Ot = (e3) => {
  let t2 = c[e3];
  return t2?.tier ? t2.tier === `than` ? `${j(`ui.companion.tier.than`)} · ${j(`ui.companion.chung.${t2.chung ?? `hongHoang`}`)}` : `${j(`ui.companion.tier.di`)} · ${j(`ui.companion.role.${t2.role}`)}` : j(`ui.companion.role.${t2?.role ?? `cong`}`);
}, kt = { cong: `crossed-swords`, ho: `bell-shield`, khong: `knockout`, tro: `sinh-khi`, bao: `two-coins` }, At = (e3) => {
  let t2 = c[e3];
  return t2?.tier && t2.tier === `than` ? `${j(`ui.companion.role.${t2.role}`)} · ${Ot(e3)}` : Ot(e3);
}, jt = (e3, t2, n2) => Math.min(e3, n2 - t2), Mt = (e3) => e3.filter((e4) => e4.apt <= 2 && !e4.star && !(e4.skills ?? []).length && !c[e4.sp]?.tier).map((e4) => e4.uid), Nt = (e3) => {
  let t2 = x(e3.lv);
  return Math.max(1, Math.ceil((t2 - e3.exp) / Math.ceil(t2 * O)));
}, Pt = (e3) => r([D(e3), m(e3)]), Ft = (e3) => Object.fromEntries(Object.entries(D(e3)).map(([e4, t2]) => [e4, t2 * ne]));
function It(e3, t2) {
  if (!t2 || t2.uid === e3.uid) return [];
  let n2 = Pt(t2), r2 = Pt(e3);
  return [.../* @__PURE__ */ new Set([...Object.keys(n2), ...Object.keys(r2)])].map((e4) => ({ k: e4, d: (r2[e4] ?? 0) - (n2[e4] ?? 0) })).filter((e4) => Math.abs(e4.d) > 1e-6);
}
var Lt = (e3) => j(e3 === 1 ? `ui.companion.slotAt.apt3` : e3 === 2 ? `ui.companion.slotAt.apt5` : `ui.companion.slotAt.star`);
function Rt(e3, t2 = 1) {
  let n2 = ae(e3, t2);
  if (s[e3]?.kind === `passive`) return Object.entries(n2.mods).map(([e4, t3]) => V(e4, t3)).join(` · `);
  let r2 = M(n2.chance * 100);
  switch (e3) {
    case `lietDiem`:
      return j(`ui.companion.effect.lietDiem`, { pct: r2, mult: M(T.lietDiemMult) });
    case `hanBang`:
      return j(`ui.companion.effect.hanBang`, { pct: r2, s: M(T.hanBangMs / 1e3) });
    case `phaGiap`:
      return j(`ui.companion.effect.phaGiap`, { pct: r2, s: M(T.phaGiapMs / 1e3), cut: M(-100 * l.armorBreak.mods.defPct) });
    case `doanSinh`:
      return j(`ui.companion.effect.doanSinh`, { pct: r2, s: M(T.doanSinhMs / 1e3), cut: M(-100 * l.doanSinh.mods.healPct) });
    case `hapHuyet`:
      return j(`ui.companion.effect.hapHuyet`, { pct: M(n2.healPct * 100) });
    case `hoChu`:
      return j(`ui.companion.effect.hoChu`, { hp: M(T.hoChuHp * 100), pct: M(n2.shieldPct * 100), s: M(T.hoChuCdMs / 1e3) });
    default:
      return L.petSkillDesc(e3);
  }
}
var zt = (e3, t2 = 0, n2) => [`${L.petSkill(e3)} · ${s[e3]?.kind === `passive` ? j(`ui.companion.skillPassive`) : j(`ui.companion.skillActive`)} · ${L.element(s[e3]?.element ?? ``)}`, (t2 ? `${j(`ui.companion.skillLv`, { lv: t2 })}/3: ` : ``) + Rt(e3, t2 || 1) + (t2 && t2 < 3 ? `
${j(`ui.companion.skillLv`, { lv: t2 + 1 })}${he()}${Rt(e3, t2 + 1)}` : ``) + (n2 ? `
${j(`ui.companion.skillRes`, { own: L.element(n2), pct: Math.round(E.skill * 100) })}` : ``)];
function Bt(e3, t2, n2) {
  let r2 = C(e3), i2 = e3.star ?? 0, a2 = !r2.length && t2 >= w.eggs && n2 >= w.pearls;
  return { lack: r2, ready: a2, why: r2.includes(`star`) ? j(`ui.companion.evoReqStar`, { n: w.star, cur: i2 }) : r2.includes(`lv`) ? j(`ui.companion.evoReqLv`, { n: w.lv, cur: e3.lv }) : r2.includes(`apt`) ? j(`ui.companion.evoReqApt`, { apt: P({ $: `petApt`, id: w.apt }), cur: P({ $: `petApt`, id: e3.apt }) }) : t2 < w.eggs ? j(`ui.companion.evoReqEggs`, { item: L.item(`thuNoan`), n: w.eggs, have: t2 }) : void 0, tip: `${j(`ui.companion.evoTip`, { level: w.lv, apt: P({ $: `petApt`, id: w.apt }) })}${a2 ? `` : `
${j(`ui.companion.evoLockTip`)}`}`, reqs: [[!r2.includes(`star`), j(`ui.companion.evoReqStar`, { n: w.star, cur: i2 })], [!r2.includes(`lv`), j(`ui.companion.evoReqLv`, { n: w.lv, cur: e3.lv })], [!r2.includes(`apt`), j(`ui.companion.evoReqApt`, { apt: P({ $: `petApt`, id: w.apt }), cur: P({ $: `petApt`, id: e3.apt }) })], [t2 >= w.eggs, j(`ui.companion.evoReqEggs`, { item: L.item(`thuNoan`), n: w.eggs, have: t2 })]] };
}
var Vt = (e3) => e3 ? [e3, ce[e3]] : [], Ht = (e3, t2) => {
  let n2 = [...new Set(e3)].filter((e4) => f[e4]), i2 = n2.reduce((e4, t3) => e4 + (a[f[t3].tier] ?? 0), 0);
  return { n: n2.length, pts: i2, mods: r(n2.map((e4) => re(e4, t2(e4)))) };
}, Ut = (e3) => e3.src === `tide` ? j(`ui.companion.skinFromTide`) : e3.src === `boss` ? j(`ui.companion.skinFromBoss`) : e3.src === `acc` ? j(`ui.companion.skinFromAcc`, { event: e3.ev ? L.event(e3.ev) : `` }) : e3.src === `vt` ? j(`ui.companion.skinFromVt`) : j(`ui.companion.skinFromShop`), Wt = [``, `nhanDongTam`, `nhanKimDuyen`, `nhanThienDuyen`], Gt = [``, `ring`, `engagement-ring`, `big-diamond-ring`], Kt = (e3) => j(`ui.companion.cs.${e3}`), qt = (e3) => e3 === `dongSinh` ? j(`ui.companion.cs.dongSinhDesc`, { n: 20, hp: Math.round(g.hp * 100), min: g.cdMs / 6e4 }) : e3 === `songKiem` ? j(`ui.companion.cs.songKiemDesc`, { n: h.range, sec: h.ms / 1e3, min: h.cdMs / 6e4 }) : j(`ui.companion.cs.tamYDesc`), Jt = (e3) => [[`yin-yang`, j(`ui.companion.dongTam`, { n: 20, dmg: V(`dmgPct`, (v.dmgPct ?? 0) * e3), hp: V(`maxHpPct`, (v.maxHpPct ?? 0) * e3) })], [`meditation`, j(`ui.companion.songTu`, { n: Math.round(b * 100) })], [`sword-clash`, j(`ui.companion.freeCall`)]], Yt = (e3) => [[`hearts`, j(`ui.companion.loveNote2`, { a: 1, b: 3, gift: 10 })], ...Jt(e3).map(([e4, t2]) => [e4, t2.replace(/^◆\s*/, ``)])], Xt = () => [[`hearts`, j(`ui.companion.steps.1`, { n: 520 })], [`knot`, j(`ui.companion.steps.2`, { npc: L.npc(p) })], [`three-friends`, j(`ui.companion.steps.3`, { level: L.level(9) })]];
function Zt() {
  let e3 = new Set((I.party?.members ?? []).map((e4) => e4.name));
  return { mates: e3, list: (I.friends ?? []).filter((e4) => e4.online && !e4.bond).sort((t2, n2) => Number(e3.has(n2.name)) - Number(e3.has(t2.name)) || (n2.intimacy ?? 0) - (t2.intimacy ?? 0)) };
}
var Qt = (e3, t2, n2) => e3 ? t2 < 520 ? j(`ui.companion.intimacy`, { n: t2, need: 520 }) : n2 ? j(`ui.companion.ask`) : j(`ui.companion.noRing`, { npc: L.npc(p) }) : j(`ui.companion.needParty`), $t = (e3) => Object.keys(le[e3].cap).filter((t2) => e3 !== `ml` || t2 !== `matkPct`), en = (e3, t2) => e3 === `ml` && t2 === `patkPct` ? j(`ui.ml.atk`) : B(t2), tn = (e3) => e3 === `pet` ? `boi-linh` : e3 === `sword` ? `on-kiem` : `menh-luan`, Q = (e3) => e3 === `ml` ? `mat` : e3, nn = (e3) => (st(le[e3].item)?.src ?? []).map((e4) => [e4.icon, e4.text]), rn = (e3) => j(e3 === `sword` ? `ui.nurture.upSword` : `ui.nurture.up`), an = (e3, t2) => j(e3 === `sword` ? `ui.nurture.upSwordN` : `ui.nurture.upN`, { n: t2 });
function on(e3, t2) {
  let n2 = ue(t2) * 10;
  return { goalLv: n2, mods: k(e3, n2), qty: Array.from({ length: n2 - t2 }, (e4, n3) => fe(t2 + n3)).reduce((e4, t3) => e4 + t3, 0) };
}
var sn = [1, 2, 3], cn = [``, `red-envelope`, `knot`, `party-popper`], ln = [0, 3, 4, 5];
function un(e3) {
  return e3.bonded ? e3.live ? `${j(`ui.wedding.live`, { a: e3.live.a, b: e3.live.b })} · ${j(`ui.wedding.left`, { time: we(e3.live.ends - e3.now) })}` : e3.held >= e3.tier ? j(`ui.wedding.held`) : e3.item ? e3.have > 0 ? `` : j(`ui.smith.craft.why.mats`, { item: { $: `item`, id: e3.item }, qty: 1 }) : e3.lt >= e3.fee ? `` : j(`ui.smith.craft.why.money`) : j(`ui.wedding.needPartner`);
}
var dn = (e3) => e3?.()?.text, fn = (e3, t2 = H.navy400) => e3 && e3.startsWith(`#`) ? e3 : t2, pn = class extends K {
  fr;
  width;
  constructor(e3, t2, n2, r2, i2) {
    super(e3, { dir: `row`, align: `start`, gap: r2, ...t2 }), this.fr = n2, this.width = i2;
  }
  measure() {
    let e3 = this.kids.filter((e4) => e4.shown && !e4.lay.abs), t2 = this.lay.gap ?? 0, n2 = e3.reduce((e4, t3, n3) => e4 + (this.fr[n3] ?? 1), 0), r2 = Math.max(0, this.width() - t2 * (e3.length - 1));
    e3.forEach((e4, t3) => {
      e4.lay.w = r2 * (this.fr[t3] ?? 1) / (n2 || 1), e4.lay.shrink = 0;
    }), super.measure();
  }
}, mn = (e3) => e3 instanceof J && [`primary`, `success`, `danger`, `gold`, `green`].includes(e3.o.variant ?? ``), hn = /* @__PURE__ */ new WeakSet(), gn = (e3) => (hn.add(e3), e3), $ = (e3) => !!e3.lay.grow && !e3.kids.length, _n = (e3, t2) => e3.fontCtx().measureText(t2).width / e3.k, vn = class e2 extends K {
  constructor(e3, t2 = {}) {
    super(e3, { dir: `row`, align: `center`, gap: 8, grow: 1, ...t2 }), this.shown = false;
  }
  add(e3) {
    let t2 = super.add(e3);
    return this.shown = true, t2;
  }
  remove(e3) {
    super.remove(e3), this.shown = this.kids.length > 0;
  }
  wrapW = 0;
  sec = /* @__PURE__ */ new WeakMap();
  ls = null;
  vis() {
    return this.kids.filter((e3) => e3.shown && !e3.lay.abs);
  }
  static rowW(e3) {
    return e3.reduce((e4, t2, n2) => e4 + t2 + (n2 ? 8 : 0), 0);
  }
  static short(e3) {
    return /×\s*[\d.,]+\s*$/.exec(e3)?.[0].replace(/\s+/g, ``) ?? ``;
  }
  fold(t2, n2, r2) {
    if (n2.on === r2) return;
    n2.on = r2;
    let i2 = t2.o.tip;
    t2.set({ text: r2 ? e2.short(n2.full) : n2.full }), t2.onTap(() => t2.tap(), r2 ? () => Fe(t2.scene, q(t2), n2.full) : i2 ? () => Fe(t2.scene, q(t2), i2) : void 0);
  }
  plan(t2) {
    let n2 = this.vis();
    for (let e3 of n2) e3.measure();
    let r2 = [], i2 = n2.flatMap((e3) => e3 instanceof Xe ? e3.kids.filter((e4) => e4.shown) : [e3]);
    for (let t3 of i2) {
      if (!(t3 instanceof J) || t3 instanceof Ue || mn(t3) || hn.has(t3) || !t3.icon.shown) continue;
      let n3 = this.sec.get(t3);
      if (n3 && t3.label.text !== (n3.on ? e2.short(n3.full) : n3.full) && (n3.full = t3.label.text, n3.on = false), !n3) {
        if (!t3.label.text) continue;
        n3 = { full: t3.label.text, w: t3.mw, on: false }, this.sec.set(t3, n3);
      }
      n3.on || (n3.w = t3.mw), r2.push(t3);
    }
    let a2 = (t3) => {
      let n3 = this.sec.get(t3), r3 = e2.short(n3.full);
      return r3 ? _n(t3.label, n3.full) - _n(t3.label, r3) : n3.w - t3.mh;
    }, o2 = (e3) => r2.filter((t3) => t3 === e3 || t3.parent === e3), s2 = (e3) => $(e3) ? 0 : e3 instanceof J && r2.includes(e3) ? this.sec.get(e3).w : e3.mw + o2(e3).reduce((e4, t3) => e4 + (this.sec.get(t3).on ? a2(t3) : 0), 0), c2 = (e3) => s2(e3) - o2(e3).reduce((e4, t3) => e4 + a2(t3), 0), l2 = false;
    if (t2 && r2.length && e2.rowW(n2.map(s2)) > t2 + 0.5) {
      let i3 = r2.filter((e3) => n2.includes(e3));
      l2 = e2.rowW(n2.map(c2)) <= t2 + 0.5 || !i3.length || e2.rowW(i3.map(s2)) > t2 + 0.5;
    }
    for (let e3 of r2) this.fold(e3, this.sec.get(e3), l2);
  }
  lines(e3) {
    let t2 = this.vis(), n2 = t2.filter((e4) => e4 instanceof J && this.sec.has(e4)), r2 = t2.filter((e4) => !n2.includes(e4)), i2 = (t3) => $(t3) ? 0 : Math.min(t3.mw, e3), a2 = [], o2 = [], s2 = 0;
    for (let t3 = r2.length - 1; t3 >= 0; t3--) {
      let n3 = r2[t3], c2 = i2(n3);
      o2.length && s2 + 8 + c2 > e3 + 0.5 && (a2.push(o2), o2 = [], s2 = 0), s2 += (o2.length ? 8 : 0) + c2, o2.unshift(n3);
    }
    o2.length && a2.push(o2), o2 = [], s2 = 0;
    for (let t3 of n2) {
      let n3 = i2(t3);
      o2.length && s2 + 8 + n3 > e3 + 0.5 && (a2.push(o2), o2 = [], s2 = 0), s2 += (o2.length ? 8 : 0) + n3, o2.push(t3);
    }
    return o2.length && a2.push(o2), a2;
  }
  intrinsic() {
    let e3 = this.wrapW;
    this.plan(e3);
    let [t2, n2] = super.intrinsic();
    if (!e3 || t2 <= e3 + 0.5) return this.ls = null, [t2, n2];
    let r2 = this.ls = this.lines(e3);
    return [e3, r2.reduce((e4, t3) => e4 + Math.max(...t3.map((e5) => e5.mh)), 0) + 8 * (r2.length - 1)];
  }
  arrange(t2, n2, r2, i2) {
    if (Math.abs(r2 - this.wrapW) > 0.5) {
      this.wrapW = r2, this.plan(r2);
      for (let e3 of this.vis()) e3.measure();
      this.ls = e2.rowW(this.vis().map((e3) => $(e3) ? 0 : e3.mw)) <= r2 + 0.5 ? null : this.lines(r2), this.root.dirty();
    }
    if (e2.rowW(this.vis().map((e3) => $(e3) ? 0 : e3.mw)) <= r2 + 0.5) return super.arrange(t2, n2, r2, i2);
    this.ls ??= this.lines(r2), this.x = t2, this.y = n2, this.w = r2, this.h = i2, this.c.setPosition(Math.round(t2 * this.k), Math.round(n2 * this.k));
    let a2 = this.vis(), o2 = a2[a2.length - 1], s2 = 0;
    for (let t3 of this.ls) {
      let n3 = Math.max(...t3.map((e3) => e3.mh)), i3 = t3.map((e3) => $(e3) ? 0 : Math.min(e3.mw, r2)), a3 = Math.max(0, r2 - e2.rowW(i3)), c2 = t3.filter($).length, l2 = !c2 && (t3.includes(o2) || this.sec.has(t3[0]) || this.lay.justify === `end`) ? a3 : 0;
      t3.forEach((e3, t4) => {
        e3.arrange(l2, s2 + (n3 - e3.mh) / 2, i3[t4], e3.mh), l2 += i3[t4] + ($(e3) && c2 ? a3 / c2 : 0) + 8;
      }), s2 += n3 + 8;
    }
  }
}, yn = class extends K {
  o;
  two = false;
  constructor(e3, t2, n2 = {}) {
    super(e3, t2), this.o = { gap: n2.gap ?? 6, rowGap: n2.rowGap ?? 2, end: !!n2.end };
  }
  fits(e3) {
    let [t2, n2] = this.kids;
    return !n2?.shown || t2.mw + this.o.gap + n2.mw <= e3 + 0.5;
  }
  intrinsic() {
    for (let e4 of this.kids) e4.measure();
    let [e3, t2] = this.kids, n2 = this.lay.w ?? this.w;
    return this.two = !!n2 && !this.fits(n2), t2?.shown ? this.two ? [Math.max(e3.mw, t2.mw), e3.mh + this.o.rowGap + t2.mh] : [e3.mw + this.o.gap + t2.mw, Math.max(e3.mh, t2.mh)] : [e3.mw, e3.mh];
  }
  arrange(e3, t2, n2, r2) {
    this.x = e3, this.y = t2, this.w = n2, this.h = r2, this.c.setPosition(Math.round(e3 * this.k), Math.round(t2 * this.k));
    let [i2, a2] = this.kids, o2 = !this.fits(n2);
    if (o2 !== this.two && (this.two = o2, this.root.dirty()), !a2?.shown) {
      i2.arrange(0, 0, Math.min(i2.mw, n2), i2.mh);
      return;
    }
    if (o2) i2.arrange(0, 0, Math.min(i2.mw, n2), i2.mh), a2.arrange(this.o.end ? n2 - a2.mw : 0, i2.mh + this.o.rowGap, Math.min(a2.mw, n2), a2.mh);
    else {
      let e4 = Math.max(i2.mh, a2.mh);
      i2.arrange(0, (e4 - i2.mh) / 2, i2.mw, i2.mh), a2.arrange(n2 - a2.mw, (e4 - a2.mh) / 2, a2.mw, a2.mh);
    }
  }
}, bn = class extends K {
  bg;
  fx;
  tl;
  tr;
  name;
  sub;
  plate;
  box;
  hFn;
  sig = ``;
  built = ``;
  build = null;
  constructor(e3, t2, n2) {
    super(e3, t2), this.hFn = n2, this.bg = this.add(new yt(e3, { abs: { x: 0, y: 0 } })), this.box = this.add(new K(e3, { abs: { x: 0, y: 0 } })), this.fx = this.add(new K(e3, { abs: { x: 0, y: 0 } })), this.tl = this.add(new K(e3, { abs: { x: 10, y: 8 }, dir: `row` })), this.tr = this.add(new K(e3, { abs: { r: 10, y: 8 }, dir: `row` })), this.plate = this.add(new K(e3, { abs: { x: 10, b: 10 }, dir: `col`, align: `stretch` })), this.name = this.plate.add(new G(e3, {}, { px: e3.fs(`xl`), weight: 700, color: `#ffffff`, halo: H.navy900, align: `center` })), this.sub = this.plate.add(new Y(e3, {}, { px: e3.fs(`sm`), weight: 700, color: H.gold200, halo: H.navy900, align: `center` }, ``, 1.25));
  }
  art(e3, t2) {
    this.build = t2, e3 !== this.sig && (this.sig = e3, this.built = ``, this.root.dirty());
  }
  get stage() {
    return this.box;
  }
  measure() {
    let e3 = this.lay.w ?? this.w;
    e3 && (this.plate.lay.w = Math.max(0, e3 - 20)), super.measure(), this.mh = this.hFn();
  }
  arrange(e3, t2, n2, r2) {
    for (let e4 of [this.bg, this.box, this.fx]) e4.lay.w = n2, e4.lay.h = r2;
    this.plate.lay.w !== Math.max(0, n2 - 20) && (this.plate.lay.w = Math.max(0, n2 - 20), this.plate.measure());
    let i2 = `${this.sig}|${Math.round(n2)}x${Math.round(r2)}`;
    if (i2 !== this.built && this.build && n2 > 0) {
      this.built = i2, this.box.clear(), this.build(this.box, n2, r2);
      for (let e4 of this.box.kids) e4.measure();
    }
    super.arrange(e3, t2, n2, r2);
  }
}, xn = class extends K {
  bar;
  label;
  num;
  need;
  col;
  plain;
  constructor(e3, t2, n2 = H.sky500, r2) {
    super(e3, { dir: `col`, align: `stretch`, gap: 3, ...t2 }), this.col = n2;
    let i2 = this.add(new K(e3, { dir: `row`, align: `end`, gap: 8 }));
    this.plain = !r2, this.label = i2.add(new Y(e3, { grow: 1, shrink: 1, w: 0 }, r2 ?? { px: e3.fs(`xs`), weight: 700, color: U.sub }, ``, 1.35));
    let a2 = i2.add(new K(e3, { dir: `row`, align: `end`, gap: 3, shrink: 0 }));
    this.num = a2.add(new G(e3, { shrink: 0 }, r2 ? { ...r2, weight: 800 } : { px: e3.fs(`xs`), weight: 800, color: U.title })), this.need = a2.add(new G(e3, { shrink: 0 }, r2 ? { ...r2, weight: 800 } : { px: e3.fs(`xs`), weight: 700, color: U.sub })), this.bar = this.add(new _t(e3, {}, { value: 0, color: n2 }));
  }
  set(e3, t2, n2 = this.col) {
    let [r2, i2] = Qe(t2);
    this.col = n2, this.bar.set({ value: Math.max(0, Math.min(1, e3)), color: n2 });
    let a2 = i2.indexOf(` / `);
    this.label.text = r2, this.num.text = a2 < 0 ? i2 : i2.slice(0, a2), this.num.shown = !!i2, this.need.text = a2 < 0 ? `` : i2.slice(a2 + 1), this.need.shown = a2 >= 0, this.plain && this.num.style({ color: e3 >= 1 ? U.up : U.title });
  }
}, Sn = class extends K {
  tx;
  bar;
  constructor(e3, t2 = {}, n2, r2 = H.gold500, i2 = {}) {
    super(e3, { dir: `col`, align: `stretch`, gap: 3, ...t2 }), this.tx = this.add(new Y(e3, {}, n2 ?? { px: e3.fs(`xs`), weight: 700, color: U.title }, ``, 1.45)), this.bar = this.add(new _t(e3, i2, { value: 0, color: r2 }));
  }
  set(e3, t2, n2) {
    this.bar.set({ value: t2 > 0 ? Math.max(0, Math.min(1, e3 / t2)) : 0 }), this.tx.text = n2;
  }
};
function Cn(e3, t2, n2, r2 = {}) {
  let i2 = st(t2)?.src ?? [], a2 = En(t2);
  if (!i2.length && !a2) return null;
  let o2 = r2.wrap ?? ((e4) => e4), s2 = (e4) => {
    let t3 = n2(e4);
    return t3 && o2(t3);
  }, c2 = (e4) => o2(() => ct(e4)), l2 = new K(e3, { dir: `col`, align: `stretch`, gap: r2.head ? r2.head.pip * 0.6 : 4, pad: [4, 0, 0, 0] });
  if (r2.head) {
    let t3 = l2.add(new K(e3, { dir: `row`, align: `center`, gap: r2.head.pip * 0.7 }));
    t3.add(Ye(e3, r2.head.pip)), t3.add(new G(e3, { shrink: 1 }, { px: r2.head.px, weight: 800, color: U.title }, r2.head.text));
  } else r2.head !== false && l2.add(gt(e3, `${L.item(t2)} · ${j(`ui.itemInfo.from`)}`, { fs: `xs`, w: `b`, c: U.body }));
  if (r2.chips) {
    let t3 = l2.add(new ut(e3, {}, 6, 6));
    for (let n3 of i2) {
      let r3 = s2(n3.icon), i3 = Ke(n3.text), a3 = () => Fe(o3.scene, q(o3), i3, i3 === n3.text ? `` : n3.text), o3 = t3.add(new We(e3, {}, { text: i3, icon: n3.icon, size: `sm` }, r3 ?? a3));
      r3 && i3 !== n3.text && o3.onTap(r3, a3);
    }
    return a2 && t3.add(new We(e3, {}, { text: N(`content.shop.${a2}.name`, u[a2].name), icon: u[a2].icon, size: `sm` }, c2(a2))), l2;
  }
  let d2 = l2.add(new He(e3, {}, { bare: true }));
  r2.card && (d2.rows.lay.gap = 6);
  let f2 = (t3) => (r2.rowPx && t3.ti.style({ px: r2.rowPx.title, weight: 800 }), r2.card ? d2.rows.add(new W(e3, { dir: `col`, align: `stretch`, pad: [0, 8] }, `src-card`, { r: Oe.lg, fill: `#ffffff`, drop: [[2, 0, `rgba(31,42,68,0.10)`], [0, 6, `rgba(31,42,68,0.08)`]] })).add(t3) : r2.rowPx ? (d2.rows.kids.length && r2.rule !== false && d2.rows.add(new W(e3, { h: 1 }, `src-hr`, { r: 0, fill: `#e6ebf2` })), d2.rows.add(new K(e3, { dir: `col`, align: `stretch` })).add(t3)) : d2.rows.add(t3), t3), p2 = r2.rowPx?.minH ? { minH: r2.rowPx.minH } : {};
  for (let t3 of i2) {
    let n3 = s2(t3.icon), i3 = Ke(t3.text), a3 = i3 === t3.text ? void 0 : () => [i3, t3.text], o3 = f2(new tt(e3, p2, { icon: t3.icon, iconSize: r2.rowPx?.icon, title: i3, wrap: true, chevron: !!n3 && !r2.btn, tip: a3 }, n3));
    n3 && a3 && o3.onTap(n3, () => o3.pinTip()), n3 && r2.btn && o3.add(new J(e3, { shrink: 0 }, { size: `sm`, variant: `line`, text: j(`ui.nurture.goSrc`) }, n3));
  }
  return a2 && f2(new tt(e3, p2, { icon: u[a2].icon, iconSize: r2.rowPx?.icon, title: `${N(`content.shop.${a2}.name`, u[a2].name)} · ${j(`ui.win.topup`)}`, wrap: true, chevron: true }, c2(a2))), l2;
}
var wn = (e3) => !!st(e3)?.src?.length || !!En(e3);
function Tn(e3, t2) {
  return (n2) => {
    if (!wn(e3)) {
      it(n2.scene, n2, e3);
      return;
    }
    let r2 = n2.scene, i2 = q(n2);
    ze(r2, i2, { title: () => `${L.item(e3)} · ${j(`ui.itemInfo.from`)}`, icon: o[e3]?.icon ?? `compass`, width: 320, place: `side`, over: Le(r2, i2) }, (n3, r3, i3) => {
      n3.add(Cn(i3, e3, t2, { head: false, wrap: (e4) => () => {
        Ie(), e4();
      } }));
    });
  };
}
var En = (e3) => ie(oe(_e)).find((t2) => t2 !== `quyTruongThanh` && !te(_e, t2) && d[t2].tiers.some((t3) => t3.reward.items?.some((t4) => t4.id === e3))), Dn = class extends K {
  constructor(e3, t2 = {}) {
    super(e3, { dir: `col`, align: `stretch`, gap: 4, ...t2 });
  }
};
function On(e3, t2, n2, r2) {
  if (Se() || t2 <= 0 || n2 <= 0) return;
  let i2 = e3.root, a2 = fn(r2.color), o2 = (e4, t3, n3, r3) => {
    e4.c.setScale(t3), e4.lay.dx = n3 * (1 - t3) / 2, e4.lay.dy = r3 * (1 - t3) / 2, e4.c.setPosition(Math.round((e4.x + e4.lay.dx) * i2.k), Math.round((e4.y + e4.lay.dy) * i2.k));
  }, s2 = (e4) => {
    e4.parent && e4.parent.remove(e4), e4.destroy();
  };
  if (r2.flash) {
    let c3 = r2.flash, l3 = t2 * (1 - c3.box[0] - c3.box[2]), u3 = n2 * (1 - c3.box[1] - c3.box[3]), d3 = e3.add(new Pe(i2, { abs: { x: t2 * c3.box[0], y: n2 * c3.box[1] }, w: l3, h: u3 }, (e4, t3, n3, r3) => {
      e4.save(), e4.beginPath(), e4.ellipse(n3 / 2, r3 / 2, n3 / 2, r3 / 2, 0, 0, Math.PI * 2), e4.clip();
      let i3 = Math.hypot(n3 / 2, r3 / 2), o3 = e4.createRadialGradient(n3 / 2, r3 / 2, 0, n3 / 2, r3 / 2, i3);
      o3.addColorStop(0, ke(a2, c3.mixW, `#ffffff`)), o3.addColorStop(0.7, De(a2, 0)), e4.fillStyle = o3, e4.fillRect(0, 0, n3, r3), e4.restore();
    }));
    d3.c.setAlpha(0);
    let f2 = { t: 0 };
    e3.scene.time.delayedCall(0, () => o2(d3, 0.4, l3, u3)), e3.scene.tweens.add({ targets: f2, t: 1, delay: c3.delay ?? 0, duration: c3.ms, ease: `Quad.easeOut`, onUpdate: () => {
      o2(d3, 0.4 + 0.85 * f2.t, l3, u3);
      let e4 = f2.t;
      d3.c.setAlpha(c3.shape === `ml` ? e4 < 0.12 ? 0.9 * e4 / 0.12 : e4 < 0.3 ? 0.9 - 0.6 * (e4 - 0.12) / 0.18 : 0.3 * (1 - (e4 - 0.3) / 0.7) : e4 < 0.25 ? e4 / 0.25 : 1 - (e4 - 0.25) / 0.75);
    }, onComplete: () => s2(d3) });
  }
  let c2 = r2.wave, l2 = t2 * c2.w, u2 = e3.add(new Pe(i2, { abs: { x: t2 * c2.x, y: n2 * c2.y }, w: l2, h: l2 }, (e4, t3, n3) => {
    e4.lineWidth = c2.border * t3, e4.strokeStyle = a2, e4.beginPath(), e4.arc(n3 / 2, n3 / 2, n3 / 2 - c2.border * t3 / 2, 0, Math.PI * 2), e4.stroke();
  }, 2));
  u2.c.setAlpha(0);
  let d2 = { t: 0 };
  e3.scene.time.delayedCall(0, () => o2(u2, 0.4, l2, l2)), e3.scene.tweens.add({ targets: d2, t: 1, delay: c2.delay ?? 0, duration: c2.ms, ease: `Cubic.easeOut`, onUpdate: () => {
    o2(u2, 0.4 + 2.2 * d2.t, l2, l2), u2.c.setAlpha(0.9 * (1 - d2.t));
  }, onComplete: () => s2(u2) });
}
function kn(e3, t2, n2 = 0.86, r2) {
  let i2 = e3.px * n2;
  return e3.add(new dt(e3.root, { abs: { x: (e3.px - i2) / 2, y: (e3.px - i2) / 2 }, w: i2, h: i2 }, t2, r2 ? { shadows: r2 } : {}));
}
function An(e3, t2, n2, r2 = {}) {
  let i2 = t2.red ? H.danger : U.title, a2 = r2.mau && !F.narrow, o2 = r2.fit, s2 = F.narrow && !F.short, c2 = new G(e3, { grow: 1, shrink: 1 }, { px: o2?.name ?? (a2 ? X(e3, 15) : s2 ? X(e3, 13.5) : e3.fs(`sm`)), weight: t2.red ? 800 : o2?.weight ?? (r2.mau ? 700 : 500), color: i2 }, t2.name), l2 = new G(e3, { shrink: 0 }, { px: o2?.val ?? (a2 ? X(e3, 17) : s2 ? X(e3, r2.mau ? 15 : 14) : e3.fs(`sm`)), weight: t2.red ? 800 : 700, color: i2 }, t2.val), u2 = new K(e3, { w: o2?.bar ?? 40, minH: 20, dir: `col`, align: `stretch`, justify: `center`, shrink: 0 });
  if (u2.add(new _t(e3, {}, { value: t2.r / 100, color: t2.red ? H.danger : H.sky500 })), u2.onTap(() => Fe(u2.scene, q(u2), `${me(t2.r)} · ${j(`ui.ml.rTip`, { red: 95 })}`)), r2.stack && r2.mau) {
    let n3 = new K(e3, { dir: `col`, align: `stretch`, gap: 2, minH: 40 }), o3 = n3.add(new K(e3, { dir: `row`, align: `center`, gap: 6 }));
    t2.icon && o3.add(new Me(e3, a2 ? 22 : 18, t2.icon)), o3.add(new Y(e3, { grow: 1, shrink: 1, w: 0 }, { px: a2 ? X(e3, 15) : s2 ? X(e3, 13.5) : e3.fs(`sm`), weight: t2.red ? 800 : 700, color: i2 }, t2.name, 1.2));
    let c3 = n3.add(new K(e3, { dir: `row`, align: `center`, gap: 6, pad: [0, 0, 0, t2.icon ? a2 ? 28 : 24 : 0] }));
    c3.add(l2), r2.vs !== void 0 && r2.vs !== t2.r && c3.add(Ze(e3, t2.r - r2.vs));
    let u3 = n3.add(new K(e3, { dir: `col`, align: `stretch`, pad: [0, 0, 0, t2.icon ? a2 ? 28 : 24 : 0] }));
    return u3.add(new _t(e3, {}, { value: t2.r / 100, color: t2.red ? H.danger : H.sky500 })).onTap(() => Fe(u3.scene, q(u3), `${me(t2.r)} · ${j(`ui.ml.rTip`, { red: 95 })}`)), n3;
  }
  if (r2.stack) {
    let n3 = new K(e3, { dir: `col`, align: `stretch`, gap: 1, minH: 26 });
    n3.add(c2);
    let i3 = n3.add(new K(e3, { dir: `row`, align: `center`, gap: 6 }));
    return i3.add(l2), r2.vs !== void 0 && r2.vs !== t2.r && i3.add(Ze(e3, t2.r - r2.vs)), i3.add(new K(e3, { grow: 1 })), i3.add(u2), n3;
  }
  let d2 = new K(e3, { dir: `row`, align: `center`, gap: o2?.gap ?? 8, minH: o2?.minH ?? 26 });
  return n2 && d2.add(new We(e3, {}, { text: ``, size: `sm`, icon: n2.on ? `padlock` : `padlock-open`, on: n2.on }, n2.toggle)), t2.icon && d2.add(new Me(e3, r2.iconSize ?? 18, t2.icon)), d2.add(c2), d2.add(l2), d2.add(u2), d2;
}
var jn = class extends K {
  btn;
  name;
  nameL;
  subL = null;
  constructor(e3, t2, n2, r2) {
    let i2 = n2.ring !== void 0 && n2.d ? Math.max(3, Math.round(n2.d * 0.085)) : 0;
    super(e3, { dir: `col`, align: `stretch`, gap: (n2.d ? Math.round(n2.d * 0.08) : 2) + i2, grow: 1, w: 0, ...i2 ? { pad: [i2, 0, 0, 0] } : {}, ...t2 }), this.name = n2.label;
    let a2 = this.add(new K(e3, { dir: `row`, justify: `center` })).add(new K(e3, { dir: `row` })), { d: o2, px: s2, ring: c2, sub: l2, subPx: u2, ...d2 } = n2;
    if (this.btn = a2.add(new J(e3, o2 ? { w: o2, h: o2 } : {}, { size: F.short ? `md` : `lg`, variant: `soft`, round: true, iconSize: o2 ? Math.round(o2 * 0.66) : F.short ? 22 : 30, ...d2 }, r2)), i2 && o2) {
      let t3 = Math.max(0, Math.min(1, c2 ?? 0)), n3 = a2.add(new Pe(e3, { abs: { x: -i2, y: -i2 }, w: o2 + i2 * 2, h: o2 + i2 * 2 }, (e4, n4, r3) => {
        let a3 = i2 * n4, o3 = r3 / 2 - a3 / 2;
        if (e4.lineWidth = a3, e4.lineCap = `round`, e4.strokeStyle = `#dde5ef`, e4.beginPath(), e4.arc(r3 / 2, r3 / 2, o3, 0, Math.PI * 2), e4.stroke(), t3 > 0) {
          let n5 = e4.createLinearGradient(0, 0, 0, r3);
          n5.addColorStop(0, `#f9d466`), n5.addColorStop(1, `#eba530`), e4.strokeStyle = n5, e4.beginPath(), e4.arc(r3 / 2, r3 / 2, o3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * t3), e4.stroke();
        }
      }));
      n3.update(`${t3}`), a2.c.sendToBack(n3.c);
    }
    if (n2.lock && (this.btn.icon.c.setAlpha(0.45), a2.add(new Me(e3, o2 ? Math.round(o2 * 0.34) : 16, `padlock`)).lay.abs = { r: -3, b: -2 }), n2.corner) {
      let t3 = n2.cornerTone === `gold`, r3 = o2 ? Math.round(o2 * 0.42) : 18;
      a2.add(new W(e3, { abs: { r: o2 ? -Math.round(o2 * 0.16) : -8, y: o2 ? -Math.round(o2 * 0.1) : -5 }, h: r3, minW: r3, pad: [0, o2 ? Math.round(r3 * 0.25) : 4], dir: `row`, align: `center`, justify: `center` }, t3 ? `seal-chip-gold` : `seal-chip`, { r: Oe.pill, fill: t3 ? [[0, H.gold100], [1, H.gold300]] : `#ffffff` })).add(new G(e3, {}, { px: s2 ? s2 * 0.95 : e3.fs(`micro`), weight: 800, color: t3 ? H.gold900 : H.ink900 }, n2.corner));
    }
    n2.dot && a2.add(new je(e3, { abs: { r: -3, y: -3 } })), this.nameL = this.add(n2.halo ? new G(e3, { shrink: 1 }, { px: s2 ?? e3.fs(`xs`), weight: 800, color: `#ffffff`, halo: H.navy900, stroke: s2 ? Math.max(3, s2 * 0.2) : 3, align: `center` }, n2.label) : s2 ? new G(e3, { shrink: 1 }, { px: s2, weight: 800, color: n2.lock || n2.disabled ? U.off : U.title, align: `center` }, n2.label) : new Y(e3, {}, { px: e3.fs(n2.fs ?? (F.short ? `xs` : `sm`)), weight: 700, color: n2.lock || n2.disabled ? U.off : U.title, align: `center` }, n2.label, 1.15)), l2 && (this.subL = this.add(new G(e3, { shrink: 1, dy: -Math.round((this.lay.gap ?? 2) * 0.6) }, { px: u2 ?? (s2 ? s2 * 0.78 : e3.fs(`xs`)), weight: 600, color: U.sub, align: `center` }, l2)));
  }
};
function Mn(e3, t2, n2) {
  let r2 = new W(e3, { dir: `row`, ...t2 }, `cp-art-tag`, { r: Oe.sm, fill: `#ffffff` });
  return r2.add(new Be(e3, {}, { ...n2, soft: true })), r2;
}
var Nn = () => A(`art/pet-bg`) ? `art/pet-bg` : `bg/nenDaoNguyen`;
function Pn(e3, t2, n2, r2, i2 = true, a2, s2, c2 = {}) {
  if (c2.mau) {
    Ln(e3, t2, n2, r2, c2.mau, a2, s2);
    return;
  }
  let l2 = e3.root, u2 = (t3) => e3.crash(t3), d2 = le[r2].item, f2 = tn(r2), p2 = $t(r2), m2 = () => de(_e, r2), h2 = t2.add(new K(l2, { dir: `col`, align: `stretch`, gap: 6 })), g2 = F.short ? 46 : 64, _2 = h2.add(new K(l2, { dir: `row`, align: `center`, gap: 10 }));
  _2.add(new dt(l2, { w: g2, h: g2, shrink: 0 }, pe(`icon/${f2}`), { shadows: [[3, 3, Ae(0.25)]] }));
  let v2 = _2.add(new K(l2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), y2 = v2.add(new K(l2, { dir: `row`, align: `center`, gap: 6 })), b2 = y2.add(new G(l2, {}, { px: l2.fs(`xl`), weight: 700, color: U.title })), x2 = y2.add(new K(l2, {}));
  y2.add(new K(l2, { grow: 1 })), y2.add(new Ve(l2, {}, j(`ui.nurture.${r2}`), () => [[f2, j(`ui.nurture.${r2}Note`)], [o[d2]?.icon ?? f2, j(`ui.nurture.${r2}Src`)], ...s2?.() ?? []]));
  let ee2 = v2.add(new lt(l2, {}, 0, 10)), S2 = h2.add(new Dn(l2)), C2 = h2.add(new K(l2, { dir: `col`, align: `stretch`, gap: 4 }));
  if (i2 === true && F.dev !== `phone`) {
    let e4 = Cn(l2, d2, at(d2, () => {
      ye(Q(r2));
    }));
    e4 && h2.add(e4);
  }
  let w2 = -1;
  Ge(h2, () => {
    let e4 = m2();
    b2.text = j(`ui.nurture.level`, { lv: e4 }), w2 >= 0 && e4 > w2 && !Se() && (b2.c.setScale(0.8), l2.scene.tweens.add({ targets: b2.c, scale: 1, duration: 600, ease: `Back.easeOut` })), w2 = e4, x2.clear(), x2.add(new Be(l2, {}, { text: j(`ui.nurture.stage`, { n: ue(e4) }), color: H.gold600, icon: f2 })), ee2.set(e4 % 10, 10);
    let t3 = k(r2, e4), n3 = k(r2, e4 + 1);
    S2.clear();
    for (let e5 of p2) S2.add(new vt(l2, {}, { label: en(r2, e5), value: t3[e5] ? Z(t3[e5]) : me(0), next: Z(n3[e5] ?? 0) }));
    let i3 = on(r2, e4);
    C2.clear();
    let a3 = C2.add(new K(l2, { dir: `row`, align: `center`, gap: 6 }));
    a3.add(gt(l2, j(`ui.nurture.stageGoal`, { n: ue(e4), lv: i3.goalLv }), { w: `b`, lay: { shrink: 1 } })), a3.add(new K(l2, { grow: 1 }));
    let s3 = a3.add(new K(l2, { dir: `row`, align: `center`, gap: 4 }));
    s3.add(gt(l2, j(`ui.nurture.stageLeft`, { n: i3.goalLv - e4, qty: M(i3.qty) }), { fs: `xs`, c: U.body, lay: { shrink: 0 } })), s3.add(new Je(l2, o[d2]?.icon ?? f2, 18));
    let c3 = C2.add(new ut(l2, {}, 12, 1));
    for (let e5 of p2) {
      let t4 = c3.add(new K(l2, { dir: `row`, align: `center`, gap: 3 }));
      t4.add(gt(l2, en(r2, e5), { fs: `xs`, c: U.sub, lay: { shrink: 0 } })), t4.add(gt(l2, Z(i3.mods[e5] ?? 0), { fs: `xs`, w: 700, c: U.up, lay: { shrink: 0 } }));
    }
  }, u2), Rn(e3, t2, n2, r2, i2, a2);
}
var Fn = `#1f8a35`, In = class extends Pe {
  v = 0;
  constructor(e3, t2, n2 = 1) {
    super(e3, { h: 18 * n2, ...t2 }, (e4, t3, r2, i2) => {
      let a2 = 7 * t3 * n2, o2 = i2 / 2, s2 = (e5) => a2 + e5 * (r2 - a2 * 2) / 9;
      e4.fillStyle = H.sky200, e4.fillRect(a2, o2 - 1.5 * t3 * n2, r2 - a2 * 2, 3 * t3 * n2), this.v > 0 && (e4.fillStyle = H.gold400, e4.fillRect(a2, o2 - 1.5 * t3 * n2, s2(this.v) - a2, 3 * t3 * n2));
      for (let r3 = 0; r3 < 10; r3++) {
        let i3 = r3 < this.v, a3 = r3 === this.v;
        e4.beginPath(), e4.arc(s2(r3), o2, (a3 ? 6.5 : 5) * t3 * n2, 0, Math.PI * 2), e4.fillStyle = i3 ? H.jade400 : `#ffffff`, e4.fill(), e4.lineWidth = (a3 ? 2.6 : 1.4) * t3 * n2, e4.strokeStyle = i3 ? H.jade700 : a3 ? H.gold500 : H.sky300, e4.stroke();
      }
    });
  }
  set(e3) {
    this.v = e3, this.update(String(e3));
  }
};
function Ln(e3, n2, r2, i2, a2, s2, c2) {
  let l2 = e3.root, u2 = (t2) => e3.crash(t2), d2 = le[i2].item, f2 = tn(i2), p2 = $t(i2), m2 = o[d2]?.icon ?? f2, h2 = F.dev === `phone` && !F.short, g2 = () => de(_e, i2), _2 = Tn(d2, at(d2, () => {
    ye(Q(i2));
  })), v2 = n2.add(new K(l2, { dir: `col`, align: `stretch`, gap: a2.pl(14, 9) })), y2 = (e4, t2) => (a2.ptm ?? a2.pt)(e4, t2), b2 = v2.add(new K(l2, { dir: `row`, align: `center`, gap: a2.pl(10, 7) }));
  h2 && b2.add(new dt(l2, { w: a2.pl(0, 30), h: a2.pl(0, 30), shrink: 0 }, pe(`icon/${f2}`)));
  let x2 = a2.pt(27, 22), ee2 = b2.add(new G(l2, { shrink: 0 }, { px: x2, weight: 800, color: U.title }, ``));
  b2.add(new G(l2, { shrink: 0 }, { px: x2, weight: 900, color: Fn }, `→`));
  let S2 = b2.add(new G(l2, { shrink: 0 }, { px: x2, weight: 800, color: Fn }, ``));
  b2.add(new K(l2, { grow: 1 })), b2.add(new qe(l2, { shrink: 0 }, j(`ui.nurture.${i2}`), () => [[f2, j(`ui.nurture.${i2}Note`)], [m2, j(`ui.nurture.${i2}Src`)], ...c2?.() ?? []], a2.pl(31.5, 24)));
  let C2 = v2.add(new K(l2, { dir: `row`, align: `center`, gap: a2.pl(8, 5) })), w2 = v2.add(new K(l2, { dir: h2 ? `col` : `row`, align: h2 ? `stretch` : `center`, gap: a2.pl(12, 4) })), te2 = h2 ? w2.add(new In(l2, {}, a2.pl(1, 1))) : null, ne2 = h2 ? null : w2.add(new lt(l2, { w: 110, shrink: 0 }, 0, 10));
  h2 || w2.add(new K(l2, { grow: 1 }));
  let T2 = w2.add(new K(l2, { dir: `row`, align: `center`, justify: `end`, gap: a2.pl(6, 5), shrink: 0 })), E2 = v2.add(new K(l2, { dir: `col`, align: `stretch` }));
  h2 && v2.add(new W(l2, { h: 1 }, `nur-rule`, { r: 0, fill: `#dbe2ee` }));
  let re2 = v2.add(new W(l2, { dir: `row`, align: `center`, gap: a2.pl(18, 12), pad: [a2.pl(8, 6), a2.pl(16, 12)] }, `nur-goal-card`, { r: Oe.xl, fill: `#fdf3d6` })), ie2 = v2.add(new K(l2, { dir: `col`, align: `stretch`, gap: a2.pl(4, 2), pad: [0, a2.pl(16, 12)] })), D2 = -1;
  Ge(v2, () => {
    let e4 = g2(), t2 = ue(e4), n3 = on(i2, e4);
    ee2.text = j(`ui.nurture.level`, { lv: e4 }), S2.text = j(`ui.nurture.level`, { lv: e4 + 1 }), D2 >= 0 && e4 > D2 && !Se() && (S2.c.setScale(0.8), l2.scene.tweens.add({ targets: S2.c, scale: 1, duration: 600, ease: `Back.easeOut` })), D2 = e4, C2.clear();
    let r3 = a2.pt(16.5, 12.5), o2 = a2.pl(10, 6), s3 = [];
    for (let e5 = Math.max(1, t2 - 2), n4 = e5; n4 < e5 + 5; n4++) s3.push(C2.add(new W(l2, { dir: `row`, align: `center`, justify: `center`, h: a2.pl(37, 24), pad: [0, o2], grow: 1, shrink: 1, w: 0 }, n4 === t2 ? `nur-stage-on` : mt.key, n4 === t2 ? { r: Oe.pill, fill: [[0, `#fff8e2`], [0.5, `#fbedc9`], [1, `#ffe2a6`]], drop: [[1, 4, `rgba(200,140,30,0.3)`]] } : mt.spec)).add(new G(l2, { shrink: 1 }, { px: r3, weight: 800, color: U.title }, j(`ui.nurture.stage`, { n: n4 }))));
    let c3 = () => {
      if (!s3[0]?.c.active) return;
      let e5 = s3[0].parent.w;
      if (e5 <= 0) {
        l2.scene.events.once(`postupdate`, c3);
        return;
      }
      let t3 = Math.min(...s3.map((t4) => Ne(t4, r3, e5 - 2 * o2, 0.7)));
      for (let e6 of s3) e6.style({ px: t3 });
    };
    l2.scene.events.once(`postupdate`, c3), te2?.set(e4 % 10), ne2?.set(e4 % 10, 10), T2.clear(), T2.add(new G(l2, { shrink: 0 }, { px: a2.pt(16.5, 13), weight: 700, color: U.title }, j(`ui.nurture.stageLeft`, { n: n3.goalLv - e4, qty: M(n3.qty) }))), T2.add(new Je(l2, m2, a2.pl(22, 18)));
    let u3 = k(i2, e4), d3 = k(i2, e4 + 1), _3 = a2.pt(18, 15), v3 = [];
    E2.clear();
    for (let e5 of p2) {
      let t3 = E2.add(new K(l2, { dir: `row`, align: `center`, h: a2.pl(30, 25), gap: a2.pl(10, 7) })), n4 = ot[e5];
      n4 && t3.add(new Me(l2, a2.pl(21, 17), n4)), v3.push(t3.add(new G(l2, { grow: 1, shrink: 1 }, { px: _3, weight: 700, color: U.sub }, en(i2, e5)))), t3.add(new G(l2, { shrink: 0 }, { px: _3, weight: 800, color: u3[e5] ? U.up : U.off }, u3[e5] ? Z(u3[e5]) : me(0))), t3.add(new G(l2, { shrink: 0 }, { px: _3, weight: 900, color: Fn }, `→`)), t3.add(new G(l2, { shrink: 0, minW: a2.pl(66, 54) }, { px: _3, weight: 800, color: Fn, align: `right` }, Z(d3[e5] ?? 0)));
    }
    let b3 = () => {
      if (!v3[0]?.c.active) return;
      if (E2.w <= 0) {
        l2.scene.events.once(`postupdate`, b3);
        return;
      }
      let e5 = Math.min(...v3.map((e6) => {
        let t3 = e6.parent;
        return Ne(e6, _3, E2.w - t3.kids.filter((t4) => t4 !== e6).reduce((e7, n4) => e7 + n4.mw + (t3.lay.gap ?? 0), 0), 0.7);
      }));
      for (let t3 of v3) t3.style({ px: e5 });
    };
    l2.scene.events.once(`postupdate`, b3), re2.clear(), re2.add(new nt(l2, { shrink: 0 }, { size: a2.pl(54, 42), icon: f2, glyph: true, face: `gold`, ring: `gold`, label: j(`ui.nurture.stage`, { n: t2 }), labelOn: true, labelPx: y2(13, 11), labelPad: [a2.pl(1, 0.5), a2.pl(8, 6)] }));
    let x3 = re2.add(new K(l2, { dir: `col`, align: `stretch`, gap: a2.pl(2, 1), grow: 1, shrink: 1, w: 0 }));
    if (x3.add(new G(l2, {}, { px: y2(16.5, 12.5), weight: 700, color: U.sub }, j(`ui.nurture.stageGoal`, { n: t2, lv: n3.goalLv }))), x3.add(new Y(l2, {}, { px: y2(22, 16), weight: 900, color: U.up }, p2.map((e5) => `${en(i2, e5)} ${Z(n3.mods[e5] ?? 0)}`).join(` · `), 1.25)), ie2.clear(), !h2) for (let e5 of [t2 + 1, t2 + 2]) {
      let t3 = e5 * 10, n4 = k(i2, t3), r4 = ie2.add(new K(l2, { dir: `row`, align: `center`, gap: a2.pl(10, 7), h: a2.pl(32, 26) }));
      r4.add(Ye(l2, a2.pl(10, 8), H.sky300)), r4.add(new G(l2, { shrink: 0 }, { px: y2(16.5, 12.5), weight: 700, color: U.sub }, j(`ui.nurture.stageGoal`, { n: e5, lv: t3 }))), r4.add(new K(l2, { grow: 1 })), r4.add(new G(l2, { shrink: 1 }, { px: y2(16.5, 12.5), weight: 800, color: U.up }, p2.map((e6) => Z(n4[e6] ?? 0)).join(` · `)));
    }
  }, u2);
  let O2 = s2 ?? new Ce(), ae2 = `nurture:${i2}:one`, oe2 = (e4) => `nurture:${i2}:${e4}`;
  s2 || n2.c.once(bt.GameObjects.Events.DESTROY, () => O2.done());
  let ce2 = (e4) => {
    if (O2.on) return;
    if (ve.connection !== `ok` || !be.room) {
      t(j(`ui.api.offline`), `error`);
      return;
    }
    let n3 = g2();
    O2.run(() => xe(`nurture`, e4 ? { kind: i2, n: e4 } : { kind: i2 }), { key: e4 ? oe2(e4) : ae2, until: () => g2() !== n3 });
  }, A2 = F.short, N2 = r2.add(new vn(l2)), P2 = a2.pl(A2 ? 36 : 43, 38), he2 = a2.pl(A2 ? 36 : 55, 42), I2 = { size: `md`, variant: `line`, dims: { h: P2, pad: [0, a2.pl(12, 10)] }, px: a2.pt(A2 ? 17 : 16, 13.5) }, L2 = N2.add(new J(l2, { shrink: 0 }, { ...I2, icon: m2, text: j(`ui.itemInfo.from`) }, () => _2(L2)));
  L2.lay.h = P2, N2.add(new K(l2, { grow: 1 }));
  let R2 = N2.add(new J(l2, { shrink: 0 }, { ...I2, text: `` }, () => ce2(se(g2(), ge(d2), 1e3).n))), z2 = N2.add(new J(l2, { shrink: 0 }, { size: `lg`, variant: `gold`, icon: m2, text: rn(i2), dims: { h: he2, pad: [0, a2.pl(14, 12)], gap: a2.pl(A2 ? 8 : 10, 7) }, px: a2.pt(A2 ? 17 : 20, 16.5), iconSize: a2.pl(A2 ? 20 : 28, 25) }, () => {
    ge(d2) < fe(g2()) ? _2(z2) : ce2();
  })), we2 = a2.pt(A2 ? 15 : 19, 15.5), B2 = new K(l2, { dir: `row`, align: `center`, gap: a2.pl(5, 4), shrink: 0 }), V2 = B2.add(new G(l2, {}, { px: we2, weight: 800, color: U.title }, ``)), Te2 = B2.add(new G(l2, {}, { px: we2, weight: 800, color: U.title }, ``));
  z2.add(B2), z2.kids.splice(z2.kids.indexOf(B2), 1), z2.kids.splice(z2.kids.indexOf(z2.label), 0, B2), A2 && (z2.kids.splice(z2.kids.indexOf(z2.label), 1), z2.kids.unshift(z2.label)), Ge(N2, () => {
    let e4 = g2(), t2 = ge(d2), n3 = fe(e4), r3 = se(e4, t2, 1e3).n, a3 = ve.connection !== `ok`;
    V2.text = M(t2), V2.style({ color: t2 < n3 ? U.down : U.title }), Te2.text = `/ ${M(n3)}`;
    let o2 = O2.on && !O2.at(oe2(r3)), s3 = O2.on && !O2.at(ae2);
    R2.shown = r3 >= 2, R2.set({ text: an(i2, r3), busy: O2.at(oe2(r3)), disabled: a3 || o2, reason: a3 ? j(`ui.api.offline`) : o2 ? j(`ui.kit.loadLate`) : void 0 }), z2.set({ busy: O2.at(ae2), disabled: a3 || s3, reason: a3 ? j(`ui.api.offline`) : s3 ? j(`ui.kit.loadLate`) : void 0 }), z2.label.shown = r3 < 2 || A2, B2.c.setAlpha(+!O2.at(ae2)), R2.lay.h = P2, z2.lay.h = he2;
  }, u2);
}
function Rn(e3, n2, r2, i2, a2 = true, o2, s2 = {}) {
  let c2 = e3.root, l2 = (t2) => e3.crash(t2), u2 = le[i2].item, d2 = () => de(_e, i2), f2 = o2 ?? new Ce(), p2 = `nurture:${i2}:one`, m2 = (e4) => `nurture:${i2}:${e4}`;
  o2 || n2.c.once(bt.GameObjects.Events.DESTROY, () => f2.done());
  let h2 = (e4) => {
    if (f2.on) return;
    if (ve.connection !== `ok` || !be.room) {
      t(j(`ui.api.offline`), `error`);
      return;
    }
    let n3 = d2();
    f2.run(() => xe(`nurture`, e4 ? { kind: i2, n: e4 } : { kind: i2 }), { key: e4 ? m2(e4) : p2, until: () => d2() !== n3 });
  }, g2 = r2.add(new vn(c2)), _2 = F.dev === `phone` ? a2 === true ? Tn(u2, at(u2, () => {
    ye(Q(i2));
  })) : typeof a2 == `function` ? Tn(u2, a2) : void 0 : void 0, v2 = g2.add(new Xe(c2, {}, { item: u2, have: 0, need: 1, compact: true, go: _2 }));
  if (s2.mau && $e(v2), s2.chip?.(v2), a2 === `tip`) {
    let e4 = nn(i2);
    e4.length && g2.add(new Ve(c2, {}, `${L.item(u2)} · ${j(`ui.itemInfo.from`)}`, e4));
  }
  g2.add(new K(c2, { grow: 1 }));
  let y2 = s2.mau && !F.narrow && !F.short, b2 = y2 ? { h: 40, minW: 118 } : void 0;
  s2.lone || g2.add(new J(c2, {}, { size: F.ctl, variant: s2.mau ? `line` : `soft`, dims: b2, icon: `treasure-pavilion`, text: j(`ui.nurture.buy`) }, () => z(u2, () => {
    ye(Q(i2));
  })));
  let x2 = g2.add(new J(c2, {}, { size: F.ctl, variant: s2.mau ? `line` : `soft`, dims: b2, icon: `upgrade`, text: `` }, () => h2(se(d2(), ge(u2), 1e3).n))), ee2 = g2.add(new J(c2, {}, { size: F.ctl, variant: s2.mau ? `gold` : `success`, ...s2.mau && !s2.lone && { skin: ht, ink: H.ink900 }, dims: y2 ? { h: 40, minW: 136 } : void 0, icon: `upgrade`, text: rn(i2), ...s2.main }, () => h2()));
  Ge(g2, () => {
    let e4 = d2(), t2 = ge(u2), n3 = fe(e4), r3 = se(e4, t2, 1e3).n;
    v2.set({ have: t2, need: n3 });
    let a3 = f2.on && !f2.at(m2(r3)), o3 = f2.on && !f2.at(p2), c3 = ve.connection !== `ok`;
    x2.shown = r3 >= 2, x2.set({ text: an(i2, r3), busy: f2.at(m2(r3)), disabled: c3 || a3, reason: c3 ? j(`ui.api.offline`) : a3 ? j(`ui.kit.loadLate`) : void 0 }), ee2.set({ disabled: c3 || o3 || t2 < n3, reason: c3 ? j(`ui.api.offline`) : o3 ? j(`ui.kit.loadLate`) : t2 < n3 ? dn(Te(L.item(u2), t2, n3)) : void 0, busy: f2.at(p2), ...s2.lone && { offLive: t2 < n3, text: t2 < n3 && pt([L.item(u2), t2, n3]) || rn(i2) } }), s2.main?.dims?.h && (ee2.lay.h = s2.main.dims.h);
  }, l2);
}
function zn(e3, t2, n2, r2, i2) {
  let a2 = { ...n2 }, o2 = null, s2 = null, c2 = null, l2 = () => {
    if (!o2) return;
    let e4 = a2.price, t3 = !!e4 && e4.have < e4.amount;
    e4 && s2?.set(e4), e4 && c2?.set({ have: e4.have, need: e4.amount });
    let n3 = t3 ? j(`ui.why.need`, { item: e4.label, n: M(e4.amount), have: M(e4.have) }) : ``;
    o2.set({ text: a2.label, variant: a2.danger ? `danger` : a2.success ? `green` : `gold`, busy: !!a2.busy, disabled: t3 || !!a2.blocked, reason: a2.blocked && a2.why ? a2.why : n3 });
  }, u2 = ze(e3, t2, { width: n2.width ?? 300, title: n2.title, icon: n2.icon ?? `check-mark`, over: Le(e3, t2), cloud: n2.cloud, pad: [12, 14, 6, 14] }, (e4, t3, a3, d2) => {
    if (e4.lay.gap = 8, n2.kicker || n2.sub || n2.medal && n2.icon) {
      let t4 = e4.add(new K(a3, { dir: `row`, align: `center`, gap: 10 }));
      n2.medal && n2.icon && t4.add(new nt(a3, { shrink: 0 }, { size: rt(F.narrow ? 60 : 82), icon: n2.icon, glyph: true }));
      let r3 = t4.add(new K(a3, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
      n2.kicker && r3.add(new G(a3, {}, { px: X(a3, F.narrow ? 15 : 20), weight: 700, color: U.sub }, n2.kicker)), n2.sub?.(r3, a3);
    }
    r2(e4.add(new K(a3, { dir: `col`, align: `stretch`, gap: 4 })), a3, d2);
    let f2 = n2.chip && n2.price ? t3.add(new K(a3, { dir: `row`, align: `center`, gap: F.narrow ? 6 : 10, grow: 1 })) : null;
    f2 && n2.price && (c2 = f2.add($e(new Xe(a3, {}, { item: n2.chip, have: n2.price.have, need: n2.price.amount, compact: true, go: void 0, size: Math.round(rt(F.narrow ? 28 : 40)), fs: F.narrow ? `xl` : `x2` }))));
    let p2 = et(f2 ?? t3, a3, f2 ? void 0 : n2.price, f2 && F.short ? null : () => Re(u2));
    if (s2 = p2.sum, o2 = p2.acts.add(new J(a3, {}, { size: F.ctl, variant: n2.danger ? `danger` : n2.success ? `green` : `gold`, text: n2.label }, i2)), f2 && !F.short) {
      let e5 = F.narrow, t4 = X(a3, e5 ? 14 : 22);
      for (let n3 of p2.acts.kids) n3 instanceof J && n3.set({ dims: { h: rt(e5 ? 36 : 51), minW: rt(n3 === o2 ? e5 ? 118 : 230 : e5 ? 76 : 155) }, px: t4 });
      e5 && (p2.acts.o.gap = 6);
    }
    l2();
  });
  return { root: u2, get ok() {
    return o2;
  }, set(e4) {
    a2 = { ...a2, ...e4 }, l2();
  } };
}
export { At as $, Et as A, Yt as B, Gt as C, sn as D, cn as E, Bt as F, Q as G, on as H, Vt as I, Xt as J, rn as K, Nt as L, xt as M, qt as N, ln as O, Kt as P, Mt as Q, Tt as R, wt as S, kt as T, en as U, tn as V, $t as W, It as X, Pt as Y, Ft as Z, An as _, Sn as a, Ct as at, Tn as b, Dn as c, un as ct, On as d, Rt as et, zn as f, Pn as g, gn as h, Nn as i, Lt as it, Qt as j, Dt as k, yn as l, fn as m, vn as n, Ht as nt, jn as o, Zt as ot, wn as p, an as q, xn as r, Ut as rt, bn as s, Ot as st, pn as t, zt as tt, Mn as u, kn as v, Wt as w, dn as x, Cn as y, jt as z };
