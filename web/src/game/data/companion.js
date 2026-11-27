// Thiên Kiếp Lục — src/game/data/companion.js
import { r as e } from "../core/rolldownRuntime.js";
import { u as t } from "../core/toastNoticeStore.js";
import { wt as n, xt as r } from "./nguyenThan.js";
import { Ia as i, Ml as a, Qs as o, fm as s, gp as c, mp as l, no as u, os as d, sp as f } from "./maps.js";
import { $r as p, Fa as m, Hs as h, Ps as g, Rs as _, Vs as ee, Ws as v, zs as y } from "./tinhVuc.js";
import { A as b, At as x, F as S, I as C, J as w, M as T, O as E, Ut as D, Wt as O, X as k, _t as te, d as ne, f as re, i as A, n as ie, q as j, r as M, s as N, vt as ae } from "./companion.v2.js";
import { C as oe } from "./cosmetic.js";
import { X as P, q as F } from "./liveops.js";
import { n as se, o as ce } from "./artIndex.js";
import { _ as I, d as L, f as le, l as ue, p as R, r as de, v as z } from "../core/i18nTranslator.js";
import { c as fe, r as pe } from "../core/gameSessionStore.js";
import { y as B } from "../hud/social.js";
import { f as me } from "../core/windowManagerStore.js";
import "../hud/BossDamageRankingHud.js";
import { t as V } from "./vietnameseDisplayNames.js";
import "./shared.js";
import { Jo as he, a as ge, ar as _e, da as H, o as ve } from "../network/net.js";
import { n as ye } from "../engine/motion.js";
import { h as be } from "../hud/PartyAndTargetFramesHud.js";
import { C as xe, _ as Se, g as Ce, l as we, y as Te } from "../ui/copy.js";
import "../core/assets.js";
import { t as Ee } from "../engine/phaser.js";
import { Q as U, ct as De, dt as Oe, i as W, n as G, r as K, rt as ke, tt as q, ut as Ae } from "../ui/canvasFlexLayoutNode.js";
import { a as je, r as Me } from "../ui/parts.js";
import { N as Ne, S as Pe, _ as Fe, c as Ie, f as Le, s as Re } from "../ui/pop.js";
import { a as J } from "../ui/scroll.js";
import { O as ze, T as Be, _ as Ve, c as He, f as Ue, i as We, n as Ge, t as Y } from "../ui/canvasButtonsAndInputs.js";
import { $ as Ke, Bt as qe, E as Je, Kt as Ye, U as Xe, X as Ze, _t as Qe, at as X, d as $e, it as et, kt as tt, qt as nt, wt as rt, x as it, y as at, yt as Z, zt as ot } from "../ui/window.js";
import { Dt as st, J as ct, g as lt, ii as ut, li as dt, pi as ft } from "./itemsAndEquipmentCatalog.js";
import { t as pt } from "../core/art.js";
import { v as mt } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as Q } from "../ui/pct.js";
import { i as ht } from "./money.js";
import { n as gt, t as _t } from "../ui/mauPick.js";
import { E as vt, a as yt, c as bt } from "./cultivationFormulasCatalog.js";
import { u as xt } from "../engine/char.js";
var St = e(Ee(), 1), Ct = (e3) => [[`pet`, I(`ui.companion.tab.pet`), { icon: `wolf-howl`, badge: e3.pet }], [`nurture`, I(`ui.nurture.pet`), { icon: `boi-linh`, badge: e3.nurture }], [`ally`, I(`ui.companion.tab.ally`), { icon: `sword-clash` }], [`partner`, I(`ui.companion.tab.partner`), { icon: `linked-rings`, badge: e3.partner }]], wt = [`partner`, `friend`, `guild`, `peer`], Tt = (e3) => [...e3].sort((e4, t2) => wt.indexOf(e4.kind) - wt.indexOf(t2.kind) || t2.power - e4.power), Et = { partner: `danger`, guild: `warn`, friend: `accent`, peer: `faint` }, Dt = (e3) => {
  let t2 = e3.gender ?? (H.partner?.partner?.name === e3.name ? H.partner.partner.gender : void 0) ?? B.friends?.find((t3) => t3.name === e3.name)?.gender ?? B.guild?.members.find((t3) => t3.name === e3.name)?.gender;
  return t2 === `nam` || t2 === `nu` ? t2 : void 0;
}, Ot = (e3) => ie.includes(e3) ? { icon: `hearts`, text: I(`ui.companion.allyHealFx`, { pct: Math.round(A * 100), s: M / 1e3 }) } : { icon: mt[n[e3]?.element ?? `kim`], text: I(`ui.companion.allyHitFx`, { el: V.element(n[e3]?.element ?? `kim`), pct: Math.round(N * 100) }) };
function kt(e3, t2) {
  let n2 = i(t2), r2 = e3?.day === n2 ? e3 : H.allies?.day.day === n2 ? H.allies.day : void 0, a2 = r2?.used ?? 0;
  return { used: a2, partnerUsed: !!r2?.partner, left: Math.max(0, 3 - a2) };
}
var At = (e3) => {
  let t2 = f[e3];
  return t2?.tier ? t2.tier === `than` ? `${I(`ui.companion.tier.than`)} · ${I(`ui.companion.chung.${t2.chung ?? `hongHoang`}`)}` : `${I(`ui.companion.tier.di`)} · ${I(`ui.companion.role.${t2.role}`)}` : I(`ui.companion.role.${t2?.role ?? `cong`}`);
}, jt = { cong: `crossed-swords`, ho: `bell-shield`, khong: `knockout`, tro: `sinh-khi`, bao: `two-coins` }, Mt = (e3) => {
  let t2 = f[e3];
  return t2?.tier && t2.tier === `than` ? `${I(`ui.companion.role.${t2.role}`)} · ${At(e3)}` : At(e3);
}, Nt = (e3, t2, n2) => Math.min(e3, n2 - t2), Pt = (e3) => e3.filter((e4) => e4.apt <= 2 && !e4.star && !(e4.skills ?? []).length && !f[e4.sp]?.tier).map((e4) => e4.uid), Ft = (e3) => {
  let t2 = ae(e3.lv);
  return Math.max(1, Math.ceil((t2 - e3.exp) / Math.ceil(t2 * b)));
}, It = (e3) => r([x(e3), D(e3)]), Lt = (e3) => Object.fromEntries(Object.entries(x(e3)).map(([e4, t2]) => [e4, t2 * T]));
function Rt(e3, t2) {
  if (!t2 || t2.uid === e3.uid) return [];
  let n2 = It(t2), r2 = It(e3);
  return [.../* @__PURE__ */ new Set([...Object.keys(n2), ...Object.keys(r2)])].map((e4) => ({ k: e4, d: (r2[e4] ?? 0) - (n2[e4] ?? 0) })).filter((e4) => Math.abs(e4.d) > 1e-6);
}
var zt = (e3) => I(e3 === 1 ? `ui.companion.slotAt.apt3` : e3 === 2 ? `ui.companion.slotAt.apt5` : `ui.companion.slotAt.star`);
function Bt(e3, t2 = 1) {
  let n2 = O(e3, t2);
  if (l[e3]?.kind === `passive`) return Object.entries(n2.mods).map(([e4, t3]) => we(e4, t3)).join(` · `);
  let r2 = L(n2.chance * 100);
  switch (e3) {
    case `lietDiem`:
      return I(`ui.companion.effect.lietDiem`, { pct: r2, mult: L(C.lietDiemMult) });
    case `hanBang`:
      return I(`ui.companion.effect.hanBang`, { pct: r2, s: L(C.hanBangMs / 1e3) });
    case `phaGiap`:
      return I(`ui.companion.effect.phaGiap`, { pct: r2, s: L(C.phaGiapMs / 1e3), cut: L(-100 * s.armorBreak.mods.defPct) });
    case `doanSinh`:
      return I(`ui.companion.effect.doanSinh`, { pct: r2, s: L(C.doanSinhMs / 1e3), cut: L(-100 * s.doanSinh.mods.healPct) });
    case `hapHuyet`:
      return I(`ui.companion.effect.hapHuyet`, { pct: L(n2.healPct * 100) });
    case `hoChu`:
      return I(`ui.companion.effect.hoChu`, { hp: L(C.hoChuHp * 100), pct: L(n2.shieldPct * 100), s: L(C.hoChuCdMs / 1e3) });
    default:
      return V.petSkillDesc(e3);
  }
}
var Vt = (e3, t2 = 0, n2) => [`${V.petSkill(e3)} · ${l[e3]?.kind === `passive` ? I(`ui.companion.skillPassive`) : I(`ui.companion.skillActive`)} · ${V.element(l[e3]?.element ?? ``)}`, (t2 ? `${I(`ui.companion.skillLv`, { lv: t2 })}/3: ` : ``) + Bt(e3, t2 || 1) + (t2 && t2 < 3 ? `
${I(`ui.companion.skillLv`, { lv: t2 + 1 })}${de()}${Bt(e3, t2 + 1)}` : ``) + (n2 ? `
${I(`ui.companion.skillRes`, { own: V.element(n2), pct: Math.round(S.skill * 100) })}` : ``)];
function Ht(e3, t2, n2) {
  let r2 = te(e3), i2 = e3.star ?? 0, a2 = !r2.length && t2 >= E.eggs && n2 >= E.pearls;
  return { lack: r2, ready: a2, why: r2.includes(`star`) ? I(`ui.companion.evoReqStar`, { n: E.star, cur: i2 }) : r2.includes(`lv`) ? I(`ui.companion.evoReqLv`, { n: E.lv, cur: e3.lv }) : r2.includes(`apt`) ? I(`ui.companion.evoReqApt`, { apt: R({ $: `petApt`, id: E.apt }), cur: R({ $: `petApt`, id: e3.apt }) }) : t2 < E.eggs ? I(`ui.companion.evoReqEggs`, { item: V.item(`thuNoan`), n: E.eggs, have: t2 }) : void 0, tip: `${I(`ui.companion.evoTip`, { level: E.lv, apt: R({ $: `petApt`, id: E.apt }) })}${a2 ? `` : `
${I(`ui.companion.evoLockTip`)}`}`, reqs: [[!r2.includes(`star`), I(`ui.companion.evoReqStar`, { n: E.star, cur: i2 })], [!r2.includes(`lv`), I(`ui.companion.evoReqLv`, { n: E.lv, cur: e3.lv })], [!r2.includes(`apt`), I(`ui.companion.evoReqApt`, { apt: R({ $: `petApt`, id: E.apt }), cur: R({ $: `petApt`, id: e3.apt }) })], [t2 >= E.eggs, I(`ui.companion.evoReqEggs`, { item: V.item(`thuNoan`), n: E.eggs, have: t2 })]] };
}
var Ut = (e3) => e3 ? [e3, m[e3]] : [], Wt = (e3, t2) => {
  let n2 = [...new Set(e3)].filter((e4) => c[e4]), i2 = n2.reduce((e4, t3) => e4 + (a[c[t3].tier] ?? 0), 0);
  return [I(`ui.companion.skinBonus`, { n: n2.length, pts: i2 }), ...Ce(r(n2.map((e4) => oe(e4, t2(e4)))))].join(` · `);
}, Gt = (e3) => e3.src === `tide` ? I(`ui.companion.skinFromTide`) : e3.src === `boss` ? I(`ui.companion.skinFromBoss`) : e3.src === `acc` ? I(`ui.companion.skinFromAcc`, { event: e3.ev ? V.event(e3.ev) : `` }) : e3.src === `vt` ? I(`ui.companion.skinFromVt`) : I(`ui.companion.skinFromShop`), Kt = [``, `nhanDongTam`, `nhanKimDuyen`, `nhanThienDuyen`], qt = [``, `ring`, `engagement-ring`, `big-diamond-ring`], Jt = (e3) => I(`ui.companion.cs.${e3}`), Yt = (e3) => e3 === `dongSinh` ? I(`ui.companion.cs.dongSinhDesc`, { n: 20, hp: Math.round(ne.hp * 100), min: ne.cdMs / 6e4 }) : e3 === `songKiem` ? I(`ui.companion.cs.songKiemDesc`, { n: j.range, sec: j.ms / 1e3, min: j.cdMs / 6e4 }) : I(`ui.companion.cs.tamYDesc`), Xt = (e3) => [[`yin-yang`, I(`ui.companion.dongTam`, { n: 20, dmg: we(`dmgPct`, (re.dmgPct ?? 0) * e3), hp: we(`maxHpPct`, (re.maxHpPct ?? 0) * e3) })], [`meditation`, I(`ui.companion.songTu`, { n: Math.round(w * 100) })], [`sword-clash`, I(`ui.companion.freeCall`)]], Zt = (e3) => [[`hearts`, I(`ui.companion.loveNote2`, { a: 1, b: 3, gift: 10 })], ...Xt(e3).map(([e4, t2]) => [e4, t2.replace(/^◆\s*/, ``)])], Qt = () => [[`hearts`, I(`ui.companion.steps.1`, { n: 520 })], [`knot`, I(`ui.companion.steps.2`, { npc: V.npc(k) })], [`three-friends`, I(`ui.companion.steps.3`, { level: V.level(9) })]];
function $t() {
  let e3 = new Set((B.party?.members ?? []).map((e4) => e4.name));
  return { mates: e3, list: (B.friends ?? []).filter((e4) => e4.online && !e4.bond).sort((t2, n2) => Number(e3.has(n2.name)) - Number(e3.has(t2.name)) || (n2.intimacy ?? 0) - (t2.intimacy ?? 0)) };
}
var en = (e3, t2, n2) => e3 ? t2 < 520 ? I(`ui.companion.intimacy`, { n: t2, need: 520 }) : n2 ? I(`ui.companion.ask`) : I(`ui.companion.noRing`, { npc: V.npc(k) }) : I(`ui.companion.needParty`), tn = (e3) => Object.keys(g[e3].cap).filter((t2) => e3 !== `ml` || t2 !== `matkPct`), nn = (e3, t2) => e3 === `ml` && t2 === `patkPct` ? I(`ui.ml.atk`) : Se(t2), rn = (e3) => e3 === `pet` ? `boi-linh` : e3 === `sword` ? `on-kiem` : `menh-luan`, an = (e3) => e3 === `ml` ? `mat` : e3, on = (e3) => (ut(g[e3].item)?.src ?? []).map((e4) => [e4.icon, e4.text]), sn = (e3) => I(e3 === `sword` ? `ui.nurture.upSword` : `ui.nurture.up`), cn = (e3, t2) => I(e3 === `sword` ? `ui.nurture.upSwordN` : `ui.nurture.upN`, { n: t2 });
function ln(e3, t2) {
  let n2 = v(t2) * 10;
  return { goalLv: n2, mods: h(e3, n2), qty: Array.from({ length: n2 - t2 }, (e4, n3) => y(t2 + n3)).reduce((e4, t3) => e4 + t3, 0) };
}
var un = [1, 2, 3], dn = [``, `red-envelope`, `knot`, `party-popper`], fn = [0, 3, 4, 5];
function pn(e3) {
  return e3.bonded ? e3.live ? `${I(`ui.wedding.live`, { a: e3.live.a, b: e3.live.b })} · ${I(`ui.wedding.left`, { time: xe(e3.live.ends - e3.now) })}` : e3.held >= e3.tier ? I(`ui.wedding.held`) : e3.item ? e3.have > 0 ? `` : I(`ui.smith.craft.why.mats`, { item: { $: `item`, id: e3.item }, qty: 1 }) : e3.lt >= e3.fee ? `` : I(`ui.smith.craft.why.money`) : I(`ui.wedding.needPartner`);
}
var mn = (e3) => e3?.()?.text, hn = (e3, t2 = U.navy400) => e3 && e3.startsWith(`#`) ? e3 : t2, gn = class extends K {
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
}, _n = (e3) => e3 instanceof Y && [`primary`, `success`, `danger`, `gold`, `green`].includes(e3.o.variant ?? ``), vn = /* @__PURE__ */ new WeakSet(), yn = (e3) => (vn.add(e3), e3), $ = (e3) => !!e3.lay.grow && !e3.kids.length, bn = (e3, t2) => e3.fontCtx().measureText(t2).width / e3.k, xn = class e2 extends K {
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
    t2.set({ text: r2 ? e2.short(n2.full) : n2.full }), t2.onTap(() => t2.tap(), r2 ? () => Fe(t2.scene, J(t2), n2.full) : i2 ? () => Fe(t2.scene, J(t2), i2) : void 0);
  }
  plan(t2) {
    let n2 = this.vis();
    for (let e3 of n2) e3.measure();
    let r2 = [], i2 = n2.flatMap((e3) => e3 instanceof qe ? e3.kids.filter((e4) => e4.shown) : [e3]);
    for (let t3 of i2) {
      if (!(t3 instanceof Y) || t3 instanceof We || _n(t3) || vn.has(t3) || !t3.icon.shown) continue;
      let n3 = this.sec.get(t3);
      if (n3 && t3.label.text !== (n3.on ? e2.short(n3.full) : n3.full) && (n3.full = t3.label.text, n3.on = false), !n3) {
        if (!t3.label.text) continue;
        n3 = { full: t3.label.text, w: t3.mw, on: false }, this.sec.set(t3, n3);
      }
      n3.on || (n3.w = t3.mw), r2.push(t3);
    }
    let a2 = (t3) => {
      let n3 = this.sec.get(t3), r3 = e2.short(n3.full);
      return r3 ? bn(t3.label, n3.full) - bn(t3.label, r3) : n3.w - t3.mh;
    }, o2 = (e3) => r2.filter((t3) => t3 === e3 || t3.parent === e3), s2 = (e3) => $(e3) ? 0 : e3 instanceof Y && r2.includes(e3) ? this.sec.get(e3).w : e3.mw + o2(e3).reduce((e4, t3) => e4 + (this.sec.get(t3).on ? a2(t3) : 0), 0), c2 = (e3) => s2(e3) - o2(e3).reduce((e4, t3) => e4 + a2(t3), 0), l2 = false;
    if (t2 && r2.length && e2.rowW(n2.map(s2)) > t2 + 0.5) {
      let i3 = r2.filter((e3) => n2.includes(e3));
      l2 = e2.rowW(n2.map(c2)) <= t2 + 0.5 || !i3.length || e2.rowW(i3.map(s2)) > t2 + 0.5;
    }
    for (let e3 of r2) this.fold(e3, this.sec.get(e3), l2);
  }
  lines(e3) {
    let t2 = this.vis(), n2 = t2.filter((e4) => e4 instanceof Y && this.sec.has(e4)), r2 = t2.filter((e4) => !n2.includes(e4)), i2 = (t3) => $(t3) ? 0 : Math.min(t3.mw, e3), a2 = [], o2 = [], s2 = 0;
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
}, Sn = class extends K {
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
}, Cn = class extends K {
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
    super(e3, t2), this.hFn = n2, this.bg = this.add(new xt(e3, { abs: { x: 0, y: 0 } })), this.box = this.add(new K(e3, { abs: { x: 0, y: 0 } })), this.fx = this.add(new K(e3, { abs: { x: 0, y: 0 } })), this.tl = this.add(new K(e3, { abs: { x: 10, y: 8 }, dir: `row` })), this.tr = this.add(new K(e3, { abs: { r: 10, y: 8 }, dir: `row` })), this.plate = this.add(new K(e3, { abs: { x: 10, b: 10 }, dir: `col`, align: `stretch` })), this.name = this.plate.add(new G(e3, {}, { px: e3.fs(`xl`), weight: 700, color: `#ffffff`, halo: U.navy900, align: `center` })), this.sub = this.plate.add(new Z(e3, {}, { px: e3.fs(`sm`), weight: 700, color: U.gold200, halo: U.navy900, align: `center` }, ``, 1.25));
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
}, wn = class extends K {
  bar;
  label;
  num;
  need;
  col;
  plain;
  constructor(e3, t2, n2 = U.sky500, r2) {
    super(e3, { dir: `col`, align: `stretch`, gap: 3, ...t2 }), this.col = n2;
    let i2 = this.add(new K(e3, { dir: `row`, align: `end`, gap: 8 }));
    this.plain = !r2, this.label = i2.add(new Z(e3, { grow: 1, shrink: 1, w: 0 }, r2 ?? { px: e3.fs(`xs`), weight: 700, color: q.sub }, ``, 1.35));
    let a2 = i2.add(new K(e3, { dir: `row`, align: `end`, gap: 3, shrink: 0 }));
    this.num = a2.add(new G(e3, { shrink: 0 }, r2 ? { ...r2, weight: 800 } : { px: e3.fs(`xs`), weight: 800, color: q.title })), this.need = a2.add(new G(e3, { shrink: 0 }, r2 ? { ...r2, weight: 800 } : { px: e3.fs(`xs`), weight: 700, color: q.sub })), this.bar = this.add(new yt(e3, {}, { value: 0, color: n2 }));
  }
  set(e3, t2, n2 = this.col) {
    let [r2, i2] = Ye(t2);
    this.col = n2, this.bar.set({ value: Math.max(0, Math.min(1, e3)), color: n2 });
    let a2 = i2.indexOf(` / `);
    this.label.text = r2, this.num.text = a2 < 0 ? i2 : i2.slice(0, a2), this.num.shown = !!i2, this.need.text = a2 < 0 ? `` : i2.slice(a2 + 1), this.need.shown = a2 >= 0, this.plain && this.num.style({ color: e3 >= 1 ? q.up : q.title });
  }
}, Tn = class extends K {
  tx;
  bar;
  constructor(e3, t2 = {}, n2, r2 = U.gold500, i2 = {}) {
    super(e3, { dir: `col`, align: `stretch`, gap: 3, ...t2 }), this.tx = this.add(new Z(e3, {}, n2 ?? { px: e3.fs(`xs`), weight: 700, color: q.title }, ``, 1.45)), this.bar = this.add(new yt(e3, i2, { value: 0, color: r2 }));
  }
  set(e3, t2, n2) {
    this.bar.set({ value: t2 > 0 ? Math.max(0, Math.min(1, e3 / t2)) : 0 }), this.tx.text = n2;
  }
};
function En(e3, t2, n2, r2 = {}) {
  let i2 = ut(t2)?.src ?? [], a2 = kn(t2);
  if (!i2.length && !a2) return null;
  let o2 = r2.wrap ?? ((e4) => e4), s2 = (e4) => {
    let t3 = n2(e4);
    return t3 && o2(t3);
  }, c2 = (e4) => o2(() => lt(e4)), l2 = new K(e3, { dir: `col`, align: `stretch`, gap: r2.head ? r2.head.pip * 0.6 : 4, pad: [4, 0, 0, 0] });
  if (r2.head) {
    let t3 = l2.add(new K(e3, { dir: `row`, align: `center`, gap: r2.head.pip * 0.7 }));
    t3.add(Ke(e3, r2.head.pip)), t3.add(new G(e3, { shrink: 1 }, { px: r2.head.px, weight: 800, color: q.title }, r2.head.text));
  } else r2.head !== false && l2.add(vt(e3, `${V.item(t2)} · ${I(`ui.itemInfo.from`)}`, { fs: `xs`, w: `b`, c: q.body }));
  if (r2.chips) {
    let t3 = l2.add(new dt(e3, {}, 6, 6));
    for (let n3 of i2) {
      let r3 = s2(n3.icon), i3 = nt(n3.text), a3 = () => Fe(o3.scene, J(o3), i3, i3 === n3.text ? `` : n3.text), o3 = t3.add(new Ge(e3, {}, { text: i3, icon: n3.icon, size: `sm` }, r3 ?? a3));
      r3 && i3 !== n3.text && o3.onTap(r3, a3);
    }
    return a2 && t3.add(new Ge(e3, {}, { text: ue(`content.shop.${a2}.name`, u[a2].name), icon: u[a2].icon, size: `sm` }, c2(a2))), l2;
  }
  let d2 = l2.add(new Ue(e3, {}, { bare: true }));
  r2.card && (d2.rows.lay.gap = 6);
  let f2 = (t3) => (r2.rowPx && t3.ti.style({ px: r2.rowPx.title, weight: 800 }), r2.card ? d2.rows.add(new W(e3, { dir: `col`, align: `stretch`, pad: [0, 8] }, `src-card`, { r: ke.lg, fill: `#ffffff`, drop: [[2, 0, `rgba(31,42,68,0.10)`], [0, 6, `rgba(31,42,68,0.08)`]] })).add(t3) : r2.rowPx ? (d2.rows.kids.length && r2.rule !== false && d2.rows.add(new W(e3, { h: 1 }, `src-hr`, { r: 0, fill: `#e6ebf2` })), d2.rows.add(new K(e3, { dir: `col`, align: `stretch` })).add(t3)) : d2.rows.add(t3), t3);
  for (let t3 of i2) {
    let n3 = s2(t3.icon), i3 = nt(t3.text), a3 = i3 === t3.text ? void 0 : () => [i3, t3.text], o3 = f2(new Qe(e3, {}, { icon: t3.icon, iconSize: r2.rowPx?.icon, title: i3, wrap: true, chevron: !!n3 && !r2.btn, tip: a3 }, n3));
    n3 && a3 && o3.onTap(n3, () => o3.pinTip()), n3 && r2.btn && o3.add(new Y(e3, { shrink: 0 }, { size: `sm`, variant: `line`, text: I(`ui.nurture.goSrc`) }, n3));
  }
  return a2 && f2(new Qe(e3, {}, { icon: u[a2].icon, iconSize: r2.rowPx?.icon, title: `${ue(`content.shop.${a2}.name`, u[a2].name)} · ${I(`ui.win.topup`)}`, wrap: true, chevron: true }, c2(a2))), l2;
}
var Dn = (e3) => !!ut(e3)?.src?.length || !!kn(e3);
function On(e3, t2) {
  return (n2) => {
    if (!Dn(e3)) {
      Je(n2.scene, n2, e3);
      return;
    }
    let r2 = n2.scene, i2 = J(n2);
    ze(r2, i2, (n3, r3, i3) => {
      n3.add(En(i3, e3, t2, { wrap: (e4) => () => {
        Ie(), e4();
      } }));
    }, { width: 320, place: `side`, over: Le(r2, i2) });
  };
}
var kn = (e3) => P(p(pe)).find((t2) => t2 !== `quyTruongThanh` && !F(pe, t2) && d[t2].tiers.some((t3) => t3.reward.items?.some((t4) => t4.id === e3))), An = class extends K {
  constructor(e3, t2 = {}) {
    super(e3, { dir: `col`, align: `stretch`, gap: 4, ...t2 });
  }
};
function jn(e3, t2, n2, r2) {
  if (ye() || t2 <= 0 || n2 <= 0) return;
  let i2 = e3.root, a2 = hn(r2.color), o2 = (e4, t3, n3, r3) => {
    e4.c.setScale(t3), e4.lay.dx = n3 * (1 - t3) / 2, e4.lay.dy = r3 * (1 - t3) / 2, e4.c.setPosition(Math.round((e4.x + e4.lay.dx) * i2.k), Math.round((e4.y + e4.lay.dy) * i2.k));
  }, s2 = (e4) => {
    e4.parent && e4.parent.remove(e4), e4.destroy();
  };
  if (r2.flash) {
    let c3 = r2.flash, l3 = t2 * (1 - c3.box[0] - c3.box[2]), u3 = n2 * (1 - c3.box[1] - c3.box[3]), d3 = e3.add(new Pe(i2, { abs: { x: t2 * c3.box[0], y: n2 * c3.box[1] }, w: l3, h: u3 }, (e4, t3, n3, r3) => {
      e4.save(), e4.beginPath(), e4.ellipse(n3 / 2, r3 / 2, n3 / 2, r3 / 2, 0, 0, Math.PI * 2), e4.clip();
      let i3 = Math.hypot(n3 / 2, r3 / 2), o3 = e4.createRadialGradient(n3 / 2, r3 / 2, 0, n3 / 2, r3 / 2, i3);
      o3.addColorStop(0, De(a2, c3.mixW, `#ffffff`)), o3.addColorStop(0.7, Ae(a2, 0)), e4.fillStyle = o3, e4.fillRect(0, 0, n3, r3), e4.restore();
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
function Mn(e3, t2, n2 = 0.86, r2) {
  let i2 = e3.px * n2;
  return e3.add(new pt(e3.root, { abs: { x: (e3.px - i2) / 2, y: (e3.px - i2) / 2 }, w: i2, h: i2 }, t2, r2 ? { shadows: r2 } : {}));
}
function Nn(e3, t2, n2, r2 = {}) {
  let i2 = t2.red ? U.danger : q.title, a2 = r2.mau && !z.narrow, o2 = r2.fit, s2 = z.narrow && !z.short, c2 = new G(e3, { grow: 1, shrink: 1 }, { px: o2?.name ?? (a2 ? X(e3, 15) : s2 ? X(e3, 13.5) : e3.fs(`sm`)), weight: t2.red ? 800 : o2?.weight ?? (r2.mau ? 700 : 500), color: i2 }, t2.name), l2 = new G(e3, { shrink: 0 }, { px: o2?.val ?? (a2 ? X(e3, 17) : s2 ? X(e3, r2.mau ? 15 : 14) : e3.fs(`sm`)), weight: t2.red ? 800 : 700, color: i2 }, t2.val), u2 = new K(e3, { w: o2?.bar ?? 40, minH: 20, dir: `col`, align: `stretch`, justify: `center`, shrink: 0 });
  if (u2.add(new yt(e3, {}, { value: t2.r / 100, color: t2.red ? U.danger : U.sky500 })), u2.onTap(() => Fe(u2.scene, J(u2), `${le(t2.r)} · ${I(`ui.ml.rTip`, { red: 95 })}`)), r2.stack && r2.mau) {
    let n3 = new K(e3, { dir: `col`, align: `stretch`, gap: 2, minH: 40 }), o3 = n3.add(new K(e3, { dir: `row`, align: `center`, gap: 6 }));
    t2.icon && o3.add(new Me(e3, a2 ? 22 : 18, t2.icon)), o3.add(new Z(e3, { grow: 1, shrink: 1, w: 0 }, { px: a2 ? X(e3, 15) : s2 ? X(e3, 13.5) : e3.fs(`sm`), weight: t2.red ? 800 : 700, color: i2 }, t2.name, 1.2));
    let c3 = n3.add(new K(e3, { dir: `row`, align: `center`, gap: 6, pad: [0, 0, 0, t2.icon ? a2 ? 28 : 24 : 0] }));
    c3.add(l2), r2.vs !== void 0 && r2.vs !== t2.r && c3.add(rt(e3, t2.r - r2.vs));
    let u3 = n3.add(new K(e3, { dir: `col`, align: `stretch`, pad: [0, 0, 0, t2.icon ? a2 ? 28 : 24 : 0] }));
    return u3.add(new yt(e3, {}, { value: t2.r / 100, color: t2.red ? U.danger : U.sky500 })).onTap(() => Fe(u3.scene, J(u3), `${le(t2.r)} · ${I(`ui.ml.rTip`, { red: 95 })}`)), n3;
  }
  if (r2.stack) {
    let n3 = new K(e3, { dir: `col`, align: `stretch`, gap: 1, minH: 26 });
    n3.add(c2);
    let i3 = n3.add(new K(e3, { dir: `row`, align: `center`, gap: 6 }));
    return i3.add(l2), r2.vs !== void 0 && r2.vs !== t2.r && i3.add(rt(e3, t2.r - r2.vs)), i3.add(new K(e3, { grow: 1 })), i3.add(u2), n3;
  }
  let d2 = new K(e3, { dir: `row`, align: `center`, gap: o2?.gap ?? 8, minH: o2?.minH ?? 26 });
  return n2 && d2.add(new Ge(e3, {}, { text: ``, size: `sm`, icon: n2.on ? `padlock` : `padlock-open`, on: n2.on }, n2.toggle)), t2.icon && d2.add(new Me(e3, r2.iconSize ?? 18, t2.icon)), d2.add(c2), d2.add(l2), d2.add(u2), d2;
}
var Pn = class extends K {
  btn;
  name;
  nameL;
  subL = null;
  constructor(e3, t2, n2, r2) {
    let i2 = n2.ring !== void 0 && n2.d ? Math.max(3, Math.round(n2.d * 0.085)) : 0;
    super(e3, { dir: `col`, align: `stretch`, gap: (n2.d ? Math.round(n2.d * 0.08) : 2) + i2, grow: 1, w: 0, ...i2 ? { pad: [i2, 0, 0, 0] } : {}, ...t2 }), this.name = n2.label;
    let a2 = this.add(new K(e3, { dir: `row`, justify: `center` })).add(new K(e3, { dir: `row` })), { d: o2, px: s2, ring: c2, sub: l2, subPx: u2, ...d2 } = n2;
    if (this.btn = a2.add(new Y(e3, o2 ? { w: o2, h: o2 } : {}, { size: z.short ? `md` : `lg`, variant: `soft`, round: true, iconSize: o2 ? Math.round(o2 * 0.66) : z.short ? 22 : 30, ...d2 }, r2)), i2 && o2) {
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
      a2.add(new W(e3, { abs: { r: o2 ? -Math.round(o2 * 0.16) : -8, y: o2 ? -Math.round(o2 * 0.1) : -5 }, h: r3, minW: r3, pad: [0, o2 ? Math.round(r3 * 0.25) : 4], dir: `row`, align: `center`, justify: `center` }, t3 ? `seal-chip-gold` : `seal-chip`, { r: ke.pill, fill: t3 ? [[0, U.gold100], [1, U.gold300]] : `#ffffff` })).add(new G(e3, {}, { px: s2 ? s2 * 0.95 : e3.fs(`micro`), weight: 800, color: t3 ? U.gold900 : U.ink900 }, n2.corner));
    }
    n2.dot && a2.add(new je(e3, { abs: { r: -3, y: -3 } })), this.nameL = this.add(n2.halo ? new G(e3, { shrink: 1 }, { px: s2 ?? e3.fs(`xs`), weight: 800, color: `#ffffff`, halo: U.navy900, stroke: s2 ? Math.max(3, s2 * 0.2) : 3, align: `center` }, n2.label) : s2 ? new G(e3, { shrink: 1 }, { px: s2, weight: 800, color: n2.lock || n2.disabled ? q.off : q.title, align: `center` }, n2.label) : new Z(e3, {}, { px: e3.fs(n2.fs ?? (z.short ? `xs` : `sm`)), weight: 700, color: n2.lock || n2.disabled ? q.off : q.title, align: `center` }, n2.label, 1.15)), l2 && (this.subL = this.add(new G(e3, { shrink: 1, dy: -Math.round((this.lay.gap ?? 2) * 0.6) }, { px: u2 ?? (s2 ? s2 * 0.78 : e3.fs(`xs`)), weight: 600, color: q.sub, align: `center` }, l2)));
  }
};
function Fn(e3, t2, n2) {
  let r2 = new W(e3, { dir: `row`, ...t2 }, `cp-art-tag`, { r: ke.sm, fill: `#ffffff` });
  return r2.add(new Ve(e3, {}, { ...n2, soft: true })), r2;
}
var In = () => ce(`art/pet-bg`) ? `art/pet-bg` : `bg/nenDaoNguyen`;
function Ln(e3, t2, n2, r2, i2 = true, a2, s2, c2 = {}) {
  if (c2.mau) {
    Bn(e3, t2, n2, r2, c2.mau, a2, s2);
    return;
  }
  let l2 = e3.root, u2 = (t3) => e3.crash(t3), d2 = g[r2].item, f2 = rn(r2), p2 = tn(r2), m2 = () => ee(pe, r2), _2 = t2.add(new K(l2, { dir: `col`, align: `stretch`, gap: 6 })), y2 = z.short ? 46 : 64, b2 = _2.add(new K(l2, { dir: `row`, align: `center`, gap: 10 }));
  b2.add(new pt(l2, { w: y2, h: y2, shrink: 0 }, se(`icon/${f2}`), { shadows: [[3, 3, Oe(0.25)]] }));
  let x2 = b2.add(new K(l2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), S2 = x2.add(new K(l2, { dir: `row`, align: `center`, gap: 6 })), C2 = S2.add(new G(l2, {}, { px: l2.fs(`xl`), weight: 700, color: q.title })), w2 = S2.add(new K(l2, {}));
  S2.add(new K(l2, { grow: 1 })), S2.add(new He(l2, {}, I(`ui.nurture.${r2}`), () => [[f2, I(`ui.nurture.${r2}Note`)], [o[d2]?.icon ?? f2, I(`ui.nurture.${r2}Src`)], ...s2?.() ?? []]));
  let T2 = x2.add(new ft(l2, {}, 0, 10)), E2 = _2.add(new An(l2)), D2 = _2.add(new K(l2, { dir: `col`, align: `stretch`, gap: 4 }));
  if (i2 === true && z.dev !== `phone`) {
    let e4 = En(l2, d2, ct(d2, () => {
      he(an(r2));
    }));
    e4 && _2.add(e4);
  }
  let O2 = -1;
  tt(_2, () => {
    let e4 = m2();
    C2.text = I(`ui.nurture.level`, { lv: e4 }), O2 >= 0 && e4 > O2 && !ye() && (C2.c.setScale(0.8), l2.scene.tweens.add({ targets: C2.c, scale: 1, duration: 600, ease: `Back.easeOut` })), O2 = e4, w2.clear(), w2.add(new Ve(l2, {}, { text: I(`ui.nurture.stage`, { n: v(e4) }), color: U.gold600, icon: f2 })), T2.set(e4 % 10, 10);
    let t3 = h(r2, e4), n3 = h(r2, e4 + 1);
    E2.clear();
    for (let e5 of p2) E2.add(new bt(l2, {}, { label: nn(r2, e5), value: t3[e5] ? Q(t3[e5]) : le(0), next: Q(n3[e5] ?? 0) }));
    let i3 = ln(r2, e4);
    D2.clear();
    let a3 = D2.add(new K(l2, { dir: `row`, align: `center`, gap: 6 }));
    a3.add(vt(l2, I(`ui.nurture.stageGoal`, { n: v(e4), lv: i3.goalLv }), { w: `b`, lay: { shrink: 1 } })), a3.add(new K(l2, { grow: 1 }));
    let s3 = a3.add(new K(l2, { dir: `row`, align: `center`, gap: 4 }));
    s3.add(vt(l2, I(`ui.nurture.stageLeft`, { n: i3.goalLv - e4, qty: L(i3.qty) }), { fs: `xs`, c: q.body, lay: { shrink: 0 } })), s3.add(new ot(l2, o[d2]?.icon ?? f2, 18));
    let c3 = D2.add(new dt(l2, {}, 12, 1));
    for (let e5 of p2) {
      let t4 = c3.add(new K(l2, { dir: `row`, align: `center`, gap: 3 }));
      t4.add(vt(l2, nn(r2, e5), { fs: `xs`, c: q.sub, lay: { shrink: 0 } })), t4.add(vt(l2, Q(i3.mods[e5] ?? 0), { fs: `xs`, w: 700, c: q.up, lay: { shrink: 0 } }));
    }
  }, u2), Vn(e3, t2, n2, r2, i2, a2);
}
var Rn = `#1f8a35`, zn = class extends Pe {
  v = 0;
  constructor(e3, t2, n2 = 1) {
    super(e3, { h: 18 * n2, ...t2 }, (e4, t3, r2, i2) => {
      let a2 = 7 * t3 * n2, o2 = i2 / 2, s2 = (e5) => a2 + e5 * (r2 - a2 * 2) / 9;
      e4.fillStyle = U.sky200, e4.fillRect(a2, o2 - 1.5 * t3 * n2, r2 - a2 * 2, 3 * t3 * n2), this.v > 0 && (e4.fillStyle = U.gold400, e4.fillRect(a2, o2 - 1.5 * t3 * n2, s2(this.v) - a2, 3 * t3 * n2));
      for (let r3 = 0; r3 < 10; r3++) {
        let i3 = r3 < this.v, a3 = r3 === this.v;
        e4.beginPath(), e4.arc(s2(r3), o2, (a3 ? 6.5 : 5) * t3 * n2, 0, Math.PI * 2), e4.fillStyle = i3 ? U.jade400 : `#ffffff`, e4.fill(), e4.lineWidth = (a3 ? 2.6 : 1.4) * t3 * n2, e4.strokeStyle = i3 ? U.jade700 : a3 ? U.gold500 : U.sky300, e4.stroke();
      }
    });
  }
  set(e3) {
    this.v = e3, this.update(String(e3));
  }
};
function Bn(e3, n2, r2, i2, a2, s2, c2) {
  let l2 = e3.root, u2 = (t2) => e3.crash(t2), d2 = g[i2].item, f2 = rn(i2), p2 = tn(i2), m2 = o[d2]?.icon ?? f2, b2 = z.dev === `phone` && !z.short, x2 = () => ee(pe, i2), S2 = On(d2, ct(d2, () => {
    he(an(i2));
  })), C2 = n2.add(new K(l2, { dir: `col`, align: `stretch`, gap: a2.pl(14, 9) })), w2 = C2.add(new K(l2, { dir: `row`, align: `center`, gap: a2.pl(10, 7) }));
  b2 && w2.add(new pt(l2, { w: a2.pl(0, 30), h: a2.pl(0, 30), shrink: 0 }, se(`icon/${f2}`)));
  let T2 = a2.pt(27, 22), E2 = w2.add(new G(l2, { shrink: 0 }, { px: T2, weight: 800, color: q.title }, ``));
  w2.add(new G(l2, { shrink: 0 }, { px: T2, weight: 900, color: Rn }, `→`));
  let D2 = w2.add(new G(l2, { shrink: 0 }, { px: T2, weight: 800, color: Rn }, ``));
  w2.add(new K(l2, { grow: 1 })), w2.add(new Xe(l2, { shrink: 0 }, I(`ui.nurture.${i2}`), () => [[f2, I(`ui.nurture.${i2}Note`)], [m2, I(`ui.nurture.${i2}Src`)], ...c2?.() ?? []], a2.pl(31.5, 24)));
  let O2 = C2.add(new K(l2, { dir: `row`, align: `center`, gap: a2.pl(8, 5) })), k2 = C2.add(new K(l2, { dir: b2 ? `col` : `row`, align: b2 ? `stretch` : `center`, gap: a2.pl(12, 4) })), te2 = b2 ? k2.add(new zn(l2, {}, a2.pl(1, 1))) : null, ne2 = b2 ? null : k2.add(new ft(l2, { w: 110, shrink: 0 }, 0, 10));
  b2 || k2.add(new K(l2, { grow: 1 }));
  let re2 = k2.add(new K(l2, { dir: `row`, align: `center`, justify: `end`, gap: a2.pl(6, 5), shrink: 0 })), A2 = C2.add(new K(l2, { dir: `col`, align: `stretch` }));
  b2 && C2.add(new W(l2, { h: 1 }, `nur-rule`, { r: 0, fill: `#dbe2ee` }));
  let ie2 = C2.add(new K(l2, { dir: `col`, align: `stretch`, gap: a2.pl(4, 2) })), j2 = -1;
  tt(C2, () => {
    let e4 = x2(), t2 = v(e4), n3 = ln(i2, e4);
    E2.text = I(`ui.nurture.level`, { lv: e4 }), D2.text = I(`ui.nurture.level`, { lv: e4 + 1 }), j2 >= 0 && e4 > j2 && !ye() && (D2.c.setScale(0.8), l2.scene.tweens.add({ targets: D2.c, scale: 1, duration: 600, ease: `Back.easeOut` })), j2 = e4, O2.clear();
    let r3 = a2.pt(16.5, 12.5), o2 = a2.pl(10, 6), s3 = [];
    for (let e5 = Math.max(1, t2 - 2), n4 = e5; n4 < e5 + 5; n4++) s3.push(O2.add(new W(l2, { dir: `row`, align: `center`, justify: `center`, h: a2.pl(37, 24), pad: [0, o2], grow: 1, shrink: 1, w: 0 }, n4 === t2 ? `nur-stage-on` : gt.key, n4 === t2 ? { r: ke.pill, fill: [[0, `#fff8e2`], [0.5, `#fbedc9`], [1, `#ffe2a6`]], drop: [[1, 4, `rgba(200,140,30,0.3)`]] } : gt.spec)).add(new G(l2, { shrink: 1 }, { px: r3, weight: 800, color: q.title }, I(`ui.nurture.stage`, { n: n4 }))));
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
    l2.scene.events.once(`postupdate`, c3), te2?.set(e4 % 10), ne2?.set(e4 % 10, 10), re2.clear(), re2.add(new G(l2, { shrink: 0 }, { px: a2.pt(16.5, 13), weight: 700, color: q.title }, I(`ui.nurture.stageLeft`, { n: n3.goalLv - e4, qty: L(n3.qty) }))), re2.add(new ot(l2, m2, a2.pl(22, 18)));
    let u3 = h(i2, e4), d3 = h(i2, e4 + 1), f3 = a2.pt(18, 15), g2 = [];
    A2.clear();
    for (let e5 of p2) {
      let t3 = A2.add(new K(l2, { dir: `row`, align: `center`, h: a2.pl(30, 25), gap: a2.pl(10, 7) })), n4 = st[e5];
      n4 && t3.add(new Me(l2, a2.pl(21, 17), n4)), g2.push(t3.add(new G(l2, { grow: 1, shrink: 1 }, { px: f3, weight: 700, color: q.sub }, nn(i2, e5)))), t3.add(new G(l2, { shrink: 0 }, { px: f3, weight: 800, color: u3[e5] ? q.up : q.off }, u3[e5] ? Q(u3[e5]) : le(0))), t3.add(new G(l2, { shrink: 0 }, { px: f3, weight: 900, color: Rn }, `→`)), t3.add(new G(l2, { shrink: 0, minW: a2.pl(66, 54) }, { px: f3, weight: 800, color: Rn, align: `right` }, Q(d3[e5] ?? 0)));
    }
    let _2 = () => {
      if (!g2[0]?.c.active) return;
      if (A2.w <= 0) {
        l2.scene.events.once(`postupdate`, _2);
        return;
      }
      let e5 = Math.min(...g2.map((e6) => {
        let t3 = e6.parent;
        return Ne(e6, f3, A2.w - t3.kids.filter((t4) => t4 !== e6).reduce((e7, n4) => e7 + n4.mw + (t3.lay.gap ?? 0), 0), 0.7);
      }));
      for (let t3 of g2) t3.style({ px: e5 });
    };
    l2.scene.events.once(`postupdate`, _2), ie2.clear(), ie2.add(new G(l2, {}, { px: a2.pt(19.5, 16), weight: 800, color: q.title }, I(`ui.nurture.stageGoal`, { n: t2, lv: n3.goalLv }))), ie2.add(new Z(l2, {}, { px: a2.pt(16, 12.5), weight: 500, color: q.sub }, p2.map((e5) => `${nn(i2, e5)} ${Q(n3.mods[e5] ?? 0)}`).join(` · `), 1.35));
  }, u2);
  let M2 = s2 ?? new be(), N2 = `nurture:${i2}:one`, ae2 = (e4) => `nurture:${i2}:${e4}`;
  s2 || n2.c.once(St.GameObjects.Events.DESTROY, () => M2.done());
  let oe2 = (e4) => {
    if (M2.on) return;
    if (me.connection !== `ok` || !ge.room) {
      t(I(`ui.api.offline`), `error`);
      return;
    }
    let n3 = x2();
    M2.run(() => ve(`nurture`, e4 ? { kind: i2, n: e4 } : { kind: i2 }), { key: e4 ? ae2(e4) : N2, until: () => x2() !== n3 });
  }, P2 = z.short, F2 = r2.add(new xn(l2)), ce2 = a2.pl(P2 ? 36 : 43, 38), ue2 = a2.pl(P2 ? 36 : 55, 42), R2 = { size: `md`, variant: `line`, dims: { h: ce2, pad: [0, a2.pl(12, 10)] }, px: a2.pt(P2 ? 17 : 16, 13.5) }, de2 = F2.add(new Y(l2, { shrink: 0 }, { ...R2, icon: m2, text: I(`ui.itemInfo.from`) }, () => S2(de2)));
  de2.lay.h = ce2, F2.add(new K(l2, { grow: 1 }));
  let B2 = F2.add(new Y(l2, { shrink: 0 }, { ...R2, text: `` }, () => oe2(_(x2(), fe(d2), 1e3).n))), V2 = F2.add(new Y(l2, { shrink: 0 }, { size: `lg`, variant: `gold`, icon: m2, text: sn(i2), dims: { h: ue2, pad: [0, a2.pl(14, 12)], gap: a2.pl(P2 ? 8 : 10, 7) }, px: a2.pt(P2 ? 17 : 20, 16.5), iconSize: a2.pl(P2 ? 20 : 28, 25) }, () => {
    fe(d2) < y(x2()) ? S2(V2) : oe2();
  })), _e2 = a2.pt(P2 ? 15 : 19, 15.5), H2 = new K(l2, { dir: `row`, align: `center`, gap: a2.pl(5, 4), shrink: 0 }), xe2 = H2.add(new G(l2, {}, { px: _e2, weight: 800, color: q.title }, ``)), Se2 = H2.add(new G(l2, {}, { px: _e2, weight: 800, color: q.title }, ``));
  V2.add(H2), V2.kids.splice(V2.kids.indexOf(H2), 1), V2.kids.splice(V2.kids.indexOf(V2.label), 0, H2), P2 && (V2.kids.splice(V2.kids.indexOf(V2.label), 1), V2.kids.unshift(V2.label)), tt(F2, () => {
    let e4 = x2(), t2 = fe(d2), n3 = y(e4), r3 = _(e4, t2, 1e3).n, a3 = me.connection !== `ok`;
    xe2.text = L(t2), xe2.style({ color: t2 < n3 ? q.down : q.title }), Se2.text = `/ ${L(n3)}`;
    let o2 = M2.on && !M2.at(ae2(r3)), s3 = M2.on && !M2.at(N2);
    B2.shown = r3 >= 2, B2.set({ text: cn(i2, r3), busy: M2.at(ae2(r3)), disabled: a3 || o2, reason: a3 ? I(`ui.api.offline`) : o2 ? I(`ui.kit.loadLate`) : void 0 }), V2.set({ busy: M2.at(N2), disabled: a3 || s3, reason: a3 ? I(`ui.api.offline`) : s3 ? I(`ui.kit.loadLate`) : void 0 }), V2.label.shown = r3 < 2 || P2, H2.c.setAlpha(+!M2.at(N2)), B2.lay.h = ce2, V2.lay.h = ue2;
  }, u2);
}
function Vn(e3, n2, r2, i2, a2 = true, o2, s2 = {}) {
  let c2 = e3.root, l2 = (t2) => e3.crash(t2), u2 = g[i2].item, d2 = () => ee(pe, i2), f2 = o2 ?? new be(), p2 = `nurture:${i2}:one`, m2 = (e4) => `nurture:${i2}:${e4}`;
  o2 || n2.c.once(St.GameObjects.Events.DESTROY, () => f2.done());
  let h2 = (e4) => {
    if (f2.on) return;
    if (me.connection !== `ok` || !ge.room) {
      t(I(`ui.api.offline`), `error`);
      return;
    }
    let n3 = d2();
    f2.run(() => ve(`nurture`, e4 ? { kind: i2, n: e4 } : { kind: i2 }), { key: e4 ? m2(e4) : p2, until: () => d2() !== n3 });
  }, v2 = r2.add(new xn(c2)), b2 = z.dev === `phone` ? a2 === true ? On(u2, ct(u2, () => {
    he(an(i2));
  })) : typeof a2 == `function` ? On(u2, a2) : void 0 : void 0, x2 = v2.add(new qe(c2, {}, { item: u2, have: 0, need: 1, compact: true, go: b2 }));
  if (s2.mau && Ze(x2), s2.chip?.(x2), a2 === `tip`) {
    let e4 = on(i2);
    e4.length && v2.add(new He(c2, {}, `${V.item(u2)} · ${I(`ui.itemInfo.from`)}`, e4));
  }
  v2.add(new K(c2, { grow: 1 }));
  let S2 = s2.mau && !z.narrow && !z.short, C2 = S2 ? { h: 40, minW: 118 } : void 0;
  s2.lone || v2.add(new Y(c2, {}, { size: z.ctl, variant: s2.mau ? `line` : `soft`, dims: C2, icon: `treasure-pavilion`, text: I(`ui.nurture.buy`) }, () => _e(u2, () => {
    he(an(i2));
  })));
  let w2 = v2.add(new Y(c2, {}, { size: z.ctl, variant: s2.mau ? `line` : `soft`, dims: C2, icon: `upgrade`, text: `` }, () => h2(_(d2(), fe(u2), 1e3).n))), T2 = v2.add(new Y(c2, {}, { size: z.ctl, variant: s2.mau ? `gold` : `success`, ...s2.mau && !s2.lone && { skin: _t, ink: U.ink900 }, dims: S2 ? { h: 40, minW: 136 } : void 0, icon: `upgrade`, text: sn(i2), ...s2.main }, () => h2()));
  tt(v2, () => {
    let e4 = d2(), t2 = fe(u2), n3 = y(e4), r3 = _(e4, t2, 1e3).n;
    x2.set({ have: t2, need: n3 });
    let a3 = f2.on && !f2.at(m2(r3)), o3 = f2.on && !f2.at(p2), c3 = me.connection !== `ok`;
    w2.shown = r3 >= 2, w2.set({ text: cn(i2, r3), busy: f2.at(m2(r3)), disabled: c3 || a3, reason: c3 ? I(`ui.api.offline`) : a3 ? I(`ui.kit.loadLate`) : void 0 }), T2.set({ disabled: c3 || o3 || t2 < n3, reason: c3 ? I(`ui.api.offline`) : o3 ? I(`ui.kit.loadLate`) : t2 < n3 ? mn(Te(V.item(u2), t2, n3)) : void 0, busy: f2.at(p2), ...s2.lone && { offLive: t2 < n3, text: t2 < n3 && ht([V.item(u2), t2, n3]) || sn(i2) } }), s2.main?.dims?.h && (T2.lay.h = s2.main.dims.h);
  }, l2);
}
var Hn = class extends $e {
  constructor(e3, t2, n2, r2, i2) {
    super(e3, t2, { cols: r2, gap: 12, rowGap: 3, stretch: false, width: i2 });
    for (let t3 of n2) {
      let n3 = this.add(new K(e3, { dir: `row`, align: `center`, gap: 12 }));
      n3.add(new G(e3, { grow: 1, shrink: 1 }, { px: e3.fs(`sm`), weight: 500, color: q.sub }, t3.label)), n3.add(new G(e3, { shrink: 0 }, { px: e3.fs(`sm`), weight: 700, color: t3.color ?? q.title }, t3.value));
    }
  }
};
function Un(e3, t2, n2, r2, i2) {
  let a2 = { ...n2 }, o2 = null, s2 = null, c2 = null, l2 = () => {
    if (!o2) return;
    let e4 = a2.price, t3 = !!e4 && e4.have < e4.amount;
    e4 && s2?.set(e4), e4 && c2?.set({ have: e4.have, need: e4.amount });
    let n3 = t3 ? I(`ui.why.need`, { item: e4.label, n: L(e4.amount), have: L(e4.have) }) : ``;
    o2.set({ text: a2.label, variant: a2.danger ? `danger` : a2.success ? `green` : `gold`, busy: !!a2.busy, disabled: t3 || !!a2.blocked, reason: a2.blocked && a2.why ? a2.why : n3 });
  }, u2 = ze(e3, t2, (t3, a3, d2) => {
    let f2 = Be(e3, n2.width ?? 300) - 28;
    t3.lay.gap = 8;
    let p2 = it(t3, d2, f2, { icon: n2.icon, medal: n2.medal }, n2.title, n2.medal ? X(d2, z.narrow ? 22 : 30) : void 0);
    n2.kicker && (p2.col.add(new G(d2, {}, { px: X(d2, z.narrow ? 15 : 20), weight: 700, color: q.sub }, n2.kicker)), p2.col.kids.unshift(p2.col.kids.pop()), p2.col.lay.gap = 0), n2.sub?.(p2.col, d2), r2(t3.add(new K(d2, { dir: `col`, align: `stretch`, gap: 4 })), d2, f2);
    let m2 = n2.chip && n2.price ? a3.add(new K(d2, { dir: `row`, align: `center`, gap: z.narrow ? 6 : 10, grow: 1 })) : null;
    m2 && n2.price && (c2 = m2.add(Ze(new qe(d2, {}, { item: n2.chip, have: n2.price.have, need: n2.price.amount, compact: true, go: void 0, size: Math.round(et(z.narrow ? 28 : 40)), fs: z.narrow ? `xl` : `x2` }))));
    let h2 = at(m2 ?? a3, d2, m2 ? void 0 : n2.price, m2 && z.short ? null : () => Re(u2));
    if (s2 = h2.sum, o2 = h2.acts.add(new Y(d2, {}, { size: z.ctl, variant: n2.danger ? `danger` : n2.success ? `green` : `gold`, text: n2.label }, i2)), m2 && !z.short) {
      let e4 = z.narrow, t4 = X(d2, e4 ? 14 : 22);
      for (let n3 of h2.acts.kids) n3 instanceof Y && n3.set({ dims: { h: et(e4 ? 36 : 51), minW: et(n3 === o2 ? e4 ? 118 : 230 : e4 ? 76 : 155) }, px: t4 });
      e4 && (h2.acts.o.gap = 6);
    }
    l2();
  }, { width: n2.width ?? 300, place: `center`, over: Le(e3, t2), cloud: n2.cloud });
  return { root: u2, get ok() {
    return o2;
  }, set(e4) {
    a2 = { ...a2, ...e4 }, l2();
  } };
}
export { Pt as $, kt as A, Nt as B, Et as C, dn as D, jt as E, Jt as F, tn as G, rn as H, Ht as I, cn as J, an as K, Ut as L, en as M, Ct as N, un as O, Yt as P, Lt as Q, Ft as R, mn as S, Kt as T, ln as U, Zt as V, nn as W, It as X, Qt as Y, Rt as Z, Ln as _, Tn as a, zt as at, En as b, Hn as c, At as ct, Fn as d, Mt as et, jn as f, yn as g, hn as h, In as i, Gt as it, Ot as j, fn as k, An as l, pn as lt, Dn as m, xn as n, Vt as nt, Pn as o, Tt as ot, Un as p, sn as q, wn as r, Wt as rt, Cn as s, $t as st, gn as t, Bt as tt, Sn as u, Nn as v, qt as w, On as x, Mn as y, Dt as z };
