// Thiên Kiếp Lục — src/game/windows/StarRealmWarWindow.js
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { wt as n } from "../data/nguyenThan.js";
import { Ea as r, Ht as i, Ia as a, Na as o, Pa as s, Qs as c, Sa as l, Ta as u, Tt as d, Ut as f, gn as p, rn as m, wl as h, xl as g } from "../data/maps.js";
import { H as _, I as v, Si as y, T as b, a as x, c as S, d as C, gt as ee, h as w, i as te, j as ne, l as re, m as ie, n as T, r as ae, t as E, u as oe, x as D, y as se, yt as ce } from "../data/tinhVuc.js";
import { a as le, l as ue } from "../core/tinhVucHall.js";
import { a as de, n as fe, o as O, p as pe } from "../data/artIndex.js";
import { _ as k, d as A, i as me, n as j, v as M } from "../core/i18nTranslator.js";
import { c as he, l as ge, r as N, t as _e, u as ve } from "../core/gameSessionStore.js";
import { u as ye } from "../core/responsiveUiScaler.js";
import { h as be } from "../engine/tex.js";
import { o as xe, s as Se } from "../screens/LoginAndServerGateScreen.js";
import { f as Ce } from "../core/windowManagerStore.js";
import { G as we, H as Te, I as P, P as Ee, U as De, V as F, W as I, at as Oe, lt as ke } from "../hud/BossDamageRankingHud.js";
import { t as Ae } from "../data/vietnameseDisplayNames.js";
import { a as je, u as Me } from "../data/shared.js";
import { a as L } from "../core/indexClient.js";
import { o as R, qo as Ne, t as Pe } from "../network/net.js";
import { n as Fe } from "../engine/motion.js";
import { h as Ie } from "../hud/PartyAndTargetFramesHud.js";
import { C as Le } from "../ui/copy.js";
import "../core/assets.js";
import { t as Re } from "../engine/phaser.js";
import { F as ze, G as Be, L as Ve, Q as z, R as He, U as Ue, ct as We, dt as Ge, i as B, lt as Ke, n as V, nt as qe, r as H, rt as U, tt as W } from "../ui/canvasFlexLayoutNode.js";
import { r as G } from "../ui/parts.js";
import { s as Je } from "../engine/canvasFilter.js";
import { v as Ye } from "../ui/layout.js";
import { M as K, N as Xe, P as Ze, S as q, _ as Qe, c as $e, k as et, m as tt, y as nt } from "../ui/pop.js";
import { a as rt, i as it, r as at } from "../ui/scroll.js";
import { t as ot } from "../ui/portrait.js";
import { M as st, O as ct, T as lt, _ as ut, c as dt, f as ft, g as pt, j as mt, m as ht, o as gt, p as _t, r as vt, t as J, u as yt, y as bt } from "../ui/canvasButtonsAndInputs.js";
import { $ as xt, Dt as St, K as Ct, Rt as wt, U as Tt, _ as Et, _t as Dt, at as Ot, dt as kt, h as At, it as jt, k as Mt, kt as Y, ot as Nt, x as Pt, y as Ft, yt as It, zt as Lt } from "../ui/window.js";
import { li as Rt, ui as zt, xi as Bt } from "../data/itemsAndEquipmentCatalog.js";
import { t as Vt } from "../core/art.js";
import { a as Ht } from "../data/reward.js";
import { t as Ut } from "../ui/plate.v2.js";
import { n as Wt, t as Gt } from "../ui/bar.js";
import { r as Kt, t as qt } from "../core/seatSeal.js";
import { f as Jt } from "../data/companion.js";
import { r as Yt } from "../core/nav.js";
import { t as Xt } from "../core/rankBadge.js";
import { n as Zt, r as Qt } from "../core/rankRow.js";
import { b as $t, f as en, p as tn, s as nn, x as rn, y as an } from "../ui/social.js";
import { o as on } from "../data/sectMartialSkillsCatalog.js";
import { n as sn } from "../core/tinhVucEnd.js";
import { r as cn } from "../ui/parts.v4.js";
import { t as ln } from "./CharacterEquipmentWindow.js";
import { t as un } from "../ui/chipPick.js";
import { n as dn } from "../shared/locked.js";
import { i as X, n as Z, r as fn, t as pn } from "../shared/strip.js";
import { t as mn } from "../shared/prizes.js";
import { t as hn } from "../core/war.js";
var gn = e(Re(), 1), _n = 864e5, vn = 6e4, yn = 15 * vn, bn = (e2) => Math.round(e2 * 100), xn = w / _n, Sn = ie[0].durationMs / vn;
function Cn(e2) {
  let t2 = [], n2 = /* @__PURE__ */ new Map();
  for (let r2 of ie) {
    let i2 = j(u(e2, r2).startsAt);
    r2.periodMs <= _n ? t2.push(k(`ui.tv.timeDaily`, { time: i2 })) : n2.set(i2, [...n2.get(i2) ?? [], o(r2)]);
  }
  for (let [e3, r2] of n2) t2.push(`${e3} ${r2.sort((e4, t3) => e4 - t3).map((e4) => k(`ui.weekday.${e4}`)).join(` · `)}`);
  return t2;
}
function Q(e2) {
  let t2 = F.msg, n2 = P(), i2 = r(e2, ie), o2 = je(N), c2 = !!t2 && t2.id === i2.id && t2.signed, u2 = b(N, i2.id), d2 = ne(N, a(i2.id)), f2 = o2 < re ? `level` : n2 ? t2 ? i2.phase === `live` ? _e.mapId === `tinhVucChien` ? `inMatch` : u2 ? `rejoin` : d2 > 0 ? `late` : `used` : d2 <= 0 ? `used` : i2.phase === `announce` ? c2 ? `signed` : `sign` : `idle` : `loading` : `pick`, p2 = n2 ? t2?.vucs.find((e3) => e3.v === n2) : void 0, m2 = v(p2?.streak ?? 0), h2 = n2 && t2?.last && a(t2.last.id) === a(e2) ? t2.last : void 0, g2 = h2 ? h2.result === `draw` ? k(`ui.tv.card.lastDraw`, { time: j(h2.id) }) : k(`ui.tv.card.lastWin`, { time: j(h2.id), vuc: I(h2.result === `win` ? n2 : h2.foe) }) : ``, y2 = l(e2) + _n, x2 = Math.min(...ie.flatMap((e3) => s(e3, y2, y2 + _n)));
  return { m: t2, v: n2, c: i2, level: o2, act: f2, signed: c2, left: d2, protect: m2, lastText: g2, leftToday: ne(N, a(e2)), signAt: j(i2.startsAt - yn), tomorrow: Number.isFinite(x2) ? j(x2) : ``, buffUntil: D(N), trial: _(N, e2), trialDays: N.tinhVuc ? Math.max(1, Math.ceil((N.tinhVuc.at + w - e2) / _n)) : 0 };
}
function wn(e2, t2) {
  let n2 = Math.round(f(t2, d.tinhVuc[e2]) * i), r2 = p(t2) * m(t2) * Sn;
  return { tuVi: n2, x: r2 > 0 ? n2 / r2 : 0, huy: E[e2], buff: e2 === `win` };
}
var Tn = () => k(`ui.tv.card.huyTip`, { k: 30, cap: 10 }), En = () => ({ a: bn(x), b: bn(x), h: te / 36e5 }), Dn = () => k(`ui.tv.card.rewardCond`, { p: 30, pct: bn(ce) }), On = () => [k(`ui.tv.card.rule.1`, { n: 15 }), k(`ui.tv.card.rule.2`), k(`ui.tv.card.rule.3`, { max: 40 }), k(`ui.tv.card.rule.4`), k(`ui.tv.card.rule.5`, { step: bn(C), cap: bn(oe) }), k(`ui.tv.card.rule.6`, { ...En(), d: xn }), k(`ui.tv.card.rule.7`, { p: 30, pct: bn(ce) }), k(`ui.tv.card.rule.8`, { w: E.win, dr: E.draw, l: E.lose, k: 30, cap: 10 }), k(`ui.tv.card.rule.9`, { s: ee / 1e3 }), k(`ui.away.pvpRule`)];
function kn(e2, t2) {
  let n2 = [...e2].sort((e3, t3) => t3.won - e3.won || t3.pts - e3.pts || t3.n7 - e3.n7).map((e3, t3) => ({ ...e3, rank: t3 + 1 }));
  return [...n2.filter((e3) => e3.v === t2), ...n2.filter((e3) => e3.v !== t2)];
}
var An = { 1: 1, 2: 2, 3: 4 };
function jn(e2) {
  let t2 = [];
  for (let n2 of [1, 2, 3]) {
    let r2 = e2.seats.filter((e3) => e3.k === n2 && !e3.gone);
    for (let i2 = 0; i2 < An[n2]; i2++) {
      let a2 = r2[i2];
      t2.push(a2 ? { k: n2, i: i2, state: `held`, seat: a2 } : { k: n2, i: i2, state: i2 < (e2.open[n2] ?? 0) ? `empty` : `lock` });
    }
  }
  return t2;
}
function Mn(e2, t2) {
  for (let n2 = 1; n2 <= 2e3; n2++) if (ue(n2)[e2] > t2) return n2;
  return 1 / 0;
}
var Nn = () => Math.max(Mn(1, 0), Mn(2, An[2] - 1), Mn(3, An[3] - 1)), Pn = (e2) => e2.seats.filter((e3) => !e3.gone).length, Fn = 864e5, In = (e2) => ({ time: e2 ? j(e2) : ``, day: k(`ui.weekday.1`) }), Ln = () => M.dev === `phone`, Rn = (e2, t2) => He(t2, e2) ?? (Ln() ? t2 * Ue() * e2.tz / 0.81 : t2 * e2.k * e2.tz) * ze(t2), zn = (e2, t2) => Ve(e2, t2) ?? (Ln() ? jt(t2 / ye(), e2) : t2), Bn = `#0f1838`, Vn = `#28324f`, Hn = `#5dc69a`, Un = { color: `#ffffff`, halo: `#16224a`, stroke: 1.5, shadowY: 1 };
function Wn() {
  let e2 = F.hall, t2 = e2?.settleAt ?? 0;
  return [...e2 ? [Gn(e2, L.sec)] : [], k(`ui.tvh.help.seat.1`, In(t2)), k(`ui.tvh.help.seat.2`, { trial: w / Fn, d: 3, floor: A(600) }), k(`ui.tvh.help.seat.3`, { full: Nn() })];
}
function Gn(e2, t2, n2 = false) {
  let i2 = e2.me, a2 = Le(Kn(e2, t2));
  return i2.need > 0 && i2.trialUntil && i2.trialUntil > t2 ? k(`ui.tvh.nextTrial`, { date: me(i2.trialUntil) }) : i2.pts <= 0 ? k(`ui.tvh.nextZero`, { time: j(r(t2, ie).startsAt) }) : i2.why === `days` || i2.need > 0 && i2.days < i2.need ? k(`ui.tvh.nextDays`, { r: i2.pos || `—`, have: i2.days, need: i2.need }) : i2.why === `floor` || i2.pts < 600 ? k(`ui.tvh.nextFloor`, { floor: A(600), pts: A(i2.pts) }) : i2.next ? n2 ? k(`ui.tvh.nextInBrief`, { seat: Kt(i2.next), left: a2 }) : k(`ui.tvh.nextIn`, { r: i2.pos, pts: A(i2.pts), seat: Kt(i2.next), left: a2 }) : n2 ? k(`ui.tvh.nextOutBrief`, { left: a2 }) : k(`ui.tvh.nextOut`, { r: i2.pos || `—`, pts: A(i2.pts), left: a2 });
}
var Kn = (e2, t2) => Math.max(0, e2.settleAt > t2 ? e2.settleAt - t2 : e2.settleAt + 7 * Fn - t2), qn = (e2) => e2.charAt(0).toLocaleUpperCase() + e2.slice(1);
function Jn(e2, n2) {
  let r2 = e2.r, i2 = e2.fail, a2 = Ln(), o2 = (e3) => zn(r2, e3), s2 = (e3) => Rn(r2, e3), c2 = n2.add(new H(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, pad: a2 ? [o2(6), 0, o2(12), 0] : [o2(7), o2(5), 0, o2(6)] })), l2 = c2.add(new Yn(r2, e2, a2, o2, s2)), u2 = c2.add(new H(r2, { dir: `col`, align: `stretch`, gap: o2(a2 ? 12 : 31), pad: a2 ? [o2(14), o2(4), 0, o2(4)] : [o2(13), 0, 0, 0], ...a2 ? { grow: 1, justify: `center` } : {} })), d2 = c2.add(new H(r2, { dir: `row`, justify: `end`, pad: a2 ? [o2(10), o2(10), 0, 0] : [o2(18), o2(16), 0, 0] })), f2 = d2.add(new H(r2, { dir: `row`, align: `center`, gap: o2(4) })), p2 = f2.add(new V(r2, {}, { px: s2(a2 ? 11 : 14), weight: 700, color: z.navy600 }, ``));
  f2.add(new V(r2, {}, { px: s2(a2 ? 13 : 16), weight: 800, color: z.navy600 }, `›`)), f2.onTap(() => e2.go(`mem`, { filter: `seat` }));
  let m2 = null;
  Y(u2, () => {
    let n3 = F.hall, r3 = n3 ? JSON.stringify([n3.seats, n3.open, n3.n, n3.online, n3.members, n3.vucRank, n3.me.pts, n3.settleAt]) : ``;
    r3 !== m2 && (m2 = r3, t(() => {
      l2.set(n3), Xn(u2, e2, n3, a2, o2, s2), d2.shown = !!n3 && Pn(n3) > 0, n3 && (p2.text = k(`ui.tvh.allSeats`, { n: A(Pn(n3)) }));
    }));
  }, i2), Y(l2, () => {
    let e3 = F.hall;
    l2.left.text = e3 ? Le(Kn(e3, L.sec)) : ``;
  }, i2);
  let h2 = new Ie();
  n2.c.once(`destroy`, () => h2.done());
  let g2 = () => {
    let e3 = Pe();
    h2.run(() => R(`tinhVucSign`, {}), { until: () => e3() || !!F.msg?.signed });
  }, _2 = ``;
  Y(l2, () => {
    let e3 = Q(L.sec).act, n3 = e3 === `sign` ? k(`ui.tv.signup`) : e3 === `late` ? k(`ui.tv.card.joinLive`) : e3 === `rejoin` ? k(`ui.tv.card.rejoin`) : ``, i3 = `${n3}|${h2.on}`;
    i3 !== _2 && (_2 = i3, t(() => {
      l2.phase(n3, n3 ? g2 : null, h2.on), r2.dirty();
    }));
  }, i2);
}
var Yn = class extends H {
  left;
  art;
  veilS;
  lcol;
  rcol;
  crest;
  head;
  next;
  lw = 0;
  online;
  members;
  rank;
  pts;
  phone;
  L;
  F;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { h: r2(n2 ? 202 : 301) }), this.phone = n2, this.L = r2, this.F = i2;
    let a2 = t2.v, o2 = O(`art/tinh-dien-banner`), s2 = o2 ? de(`art/tinh-dien-banner`) : O(`art/tinh-dien`) ? de(`art/tinh-dien`) : ``;
    this.art = this.add(new nt(e2, { abs: { x: 0, y: 0 } }, s2, { overlay: (e3, t3, n3) => Je(e3, t3, n3, (e4) => this.veil(e4, t3 / Math.max(1, this.art.w), t3, n3), { tint: 0.28, amount: 16 }), focus: o2 ? [0.5, n2 ? 0.5 : 0.25] : n2 ? [0, 0.62] : [0, 0.5], zoom: o2 ? 1 : n2 ? 1.55 : 1.3, ...n2 ? {} : { r: r2(7) } })), this.veilS = this.add(new q(e2, { abs: { x: 0, y: 0 } }, () => {
    }));
    let c2 = this.lcol = this.add(new H(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `start` }));
    this.head = c2.add(new V(e2, {}, { px: i2(n2 ? 18 : 21.5), weight: 800, ...Un }, I(a2))), c2.add(new H(e2, { h: r2(n2 ? 5 : 6) }));
    let l2 = n2 ? c2.add(new B(e2, { dir: `row`, align: `center`, pad: [r2(1.5), r2(8)] }, `tvo-pill`, { r: U.pill, fill: `rgba(255,255,255,0.2)` })) : c2;
    this.online = l2.add(new V(e2, {}, { px: i2(n2 ? 9.5 : 14.5), weight: 700, ...Un }, ``)), c2.add(new H(e2, { h: r2(n2 ? 6 : 8) })), this.members = c2.add(new V(e2, {}, { px: i2(n2 ? 10.5 : 14.5), weight: 700, ...Un }, ``)), c2.add(new H(e2, { h: r2(n2 ? 3 : 7) })), this.rank = c2.add(new V(e2, {}, { px: i2(n2 ? 10.5 : 14.5), weight: 700, ...Un }, ``)), c2.add(new H(e2, { h: r2(n2 ? 6 : 9) })), c2.add(new B(e2, { w: r2(n2 ? 70 : 152), h: r2(n2 ? 1 : 1.5) }, `tvo-rule`, { r: 0, fill: `rgba(196,210,240,0.55)` })), c2.add(new H(e2, { h: r2(n2 ? 6 : 10) })), c2.add(new V(e2, {}, { px: i2(n2 ? 9.5 : 16), weight: 700, ...Un }, k(`ui.tvh.mem.sortCong`)));
    let u2 = c2.add(new H(e2, { dir: `row`, align: `center`, gap: r2(n2 ? 5 : 10), pad: [r2(n2 ? 1 : 2), 0, 0, r2(n2 ? 0 : 4)] }));
    u2.add(new G(e2, r2(n2 ? 22 : 38), `stars-stack`)), this.pts = u2.add(new V(e2, {}, { px: i2(n2 ? 21 : 44), weight: 900, ...Un, stroke: 2 }, ``)), c2.onTap(() => t2.go(`rank`, { sub: `vuc` }));
    let d2 = r2(n2 ? 100 : 148), f2 = this.crest = this.add(new H(e2, { abs: { x: 0, y: 0 }, w: d2, h: d2 }));
    f2.add(new q(e2, { abs: { x: d2 * 0.02, y: d2 * 0.88 }, w: d2 * 0.96, h: d2 * 0.14 }, (e3, t3, n3, r3) => {
      e3.save(), e3.translate(n3 / 2, r3 / 2), e3.scale(n3 / 2, r3 / 2);
      let i3 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
      i3.addColorStop(0, `rgba(48,40,60,0.42)`), i3.addColorStop(0.6, `rgba(48,40,60,0.26)`), i3.addColorStop(1, `rgba(48,40,60,0)`), e3.fillStyle = i3, e3.beginPath(), e3.arc(0, 0, 1, 0, Math.PI * 2), e3.fill(), e3.restore();
    }, 8)), f2.add(new Vt(e2, { abs: { x: 0, y: 0 }, w: d2, h: d2 }, fe(O(`tv/crest-${a2}`) ? `tv/crest-${a2}` : `tv/crest-none`)));
    let p2 = Math.round(d2 * 0.45);
    f2.add(new q(e2, { abs: { x: d2 * 0.67, y: d2 * 0.63 }, w: p2, h: Math.round(p2 * 2 / 3) }, (e3, t3, n3, r3) => {
      e3.save(), e3.shadowColor = `rgba(20,24,48,0.35)`, e3.shadowBlur = 3 * t3, e3.shadowOffsetY = 1.5 * t3, e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(-2.5 * t3, -2.5 * t3, n3 + 5 * t3, r3 + 5 * t3, 3.5 * t3), e3.fill(), e3.restore(), Ee(e3, a2, 0, 0, n3, r3);
    }, 6)).update(a2);
    let m2 = this.rcol = this.add(new H(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, w: r2(n2 ? 113 : 152) }));
    this.next = m2.add(new V(e2, {}, { px: i2(n2 ? 11 : 18.5), weight: 800, ...Un }, k(`ui.tvh.next`))), this.next.measure(), Xe(this.next, i2(n2 ? 11 : 18.5), r2(n2 ? 113 : 152), 0.7), m2.add(new H(e2, { h: r2(n2 ? 6 : 11) }));
    let h2 = m2.add(new H(e2, { dir: `row`, align: `center`, gap: r2(n2 ? 5 : 10) }));
    h2.add(new Tt(e2, {}, k(`ui.tvh.next`), Wn, r2(n2 ? 18 : 26))), this.left = h2.add(new V(e2, {}, { px: i2(n2 ? 11 : 15.5), weight: 700, ...Un }, ``)), m2.add(new H(e2, { h: r2(n2 ? 8 : 7) }));
    let g2 = r2(n2 ? 31 : 55), _2 = r2(n2 ? 21 : 43), v2 = this.war = m2.add(new J(e2, { h: g2 }, { size: M.ctl, variant: `gold`, text: k(`ui.tvh.nav.war`), px: i2(n2 ? 11.5 : 21), dims: { w: r2(n2 ? 113 : 152), pad: [0, r2(n2 ? 4 : 6)] } }, () => this.run()));
    m2.add(new H(e2, { h: r2(n2 ? 4 : 10) }));
    let y2 = m2.add(new J(e2, { h: _2 }, { size: M.ctl, variant: `line`, text: k(`ui.tvh.nav.rank`), px: i2(n2 ? 10.5 : 19.5), dims: { w: r2(n2 ? 78 : 152) } }, () => t2.go(`rank`, { sub: `week` })));
    if (v2.lay.h = g2, y2.lay.h = _2, n2) for (let e3 of [v2, y2]) e3.tapFloor = false, e3.tapMin = 30;
    this.goWar = () => t2.go(`war`), this.run = this.goWar;
  }
  war;
  goWar;
  run;
  phase(e2, t2, n2) {
    this.run = t2 ?? this.goWar, this.war.set({ text: e2 || k(`ui.tvh.nav.war`), busy: n2 }), this.war.label.measure(), Xe(this.war.label, this.F(this.phone ? 11.5 : 21), this.L(this.phone ? 105 : 140), 0.7);
  }
  set(e2) {
    this.online.text = e2 ? `● ${k(`ui.tvh.online`, { n: A(e2.online) })}` : ``, this.members.text = e2 ? k(`ui.tvh.members`, { n: A(e2.members) }) : ``, this.rank.text = e2 ? `${qn(k(`ui.tvh.rankIn`, { r: e2.vucRank || `—` }))} ›` : ``, this.pts.text = e2 ? A(e2.me.pts) : `—`;
    let t2 = this.L(this.phone ? 116 : 250);
    for (let e3 of [this.head, this.online, this.members, this.rank]) e3.measure(), Xe(e3, e3 === this.head ? this.F(this.phone ? 18 : 21.5) : this.F(this.phone ? e3 === this.online ? 9.5 : 10.5 : 14.5), t2, 0.72);
    this.root.dirty();
  }
  veil(e2, t2, n2, r2) {
    let i2 = this.L, a2 = this.phone, o2 = n2 / t2;
    e2.save(), a2 || (e2.beginPath(), e2.roundRect(0, 0, n2, r2, i2(7) * t2), e2.clip());
    let s2 = (n3, r3, i3, a3, o3, s3) => {
      e2.save(), e2.shadowColor = `rgba(0,0,0,0.86)`, e2.shadowBlur = s3 * t2, e2.shadowOffsetX = 2e4, e2.fillStyle = `#000`, e2.beginPath(), e2.roundRect(n3 * t2 - 2e4, r3 * t2, i3 * t2, a3 * t2, o3 * t2), e2.fill(), e2.restore();
    };
    a2 ? (s2(-i2(6), i2(37), this.lw + i2(6), i2(152), i2(10), i2(14)), s2(o2 - i2(116), i2(54), i2(122), i2(136), i2(10), i2(14))) : (s2(-i2(6), i2(46), this.lw + i2(6), i2(211), i2(14), i2(16)), s2(o2 - i2(193), i2(46), i2(196), i2(211), i2(14), i2(16))), e2.restore();
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.L, a2 = this.phone, o2 = (e3, t3, n3) => {
      e3.measure(), e3.arrange(t3, n3, e3.mw, e3.mh);
    };
    this.art.lay.w = n2, this.art.lay.h = r2, this.art.measure(), this.art.arrange(0, 0, n2, r2);
    let s2 = i2(a2 ? 10 : 18), c2 = (n2 - this.crest.lay.w) / 2 + i2(a2 ? 6 : 1);
    o2(this.lcol, s2, i2(a2 ? 38 : 55)), this.lw = Math.min(c2 - i2(4), Math.max(i2(a2 ? 92 : 179), s2 + this.lcol.mw + i2(a2 ? 8 : 14))), this.veilS.lay.w = n2, this.veilS.lay.h = r2, this.veilS.measure(), this.veilS.arrange(0, 0, n2, r2), this.art.update(`tv-veil|${Math.round(n2)}|${Math.round(r2)}|${Math.round(this.lw)}`), o2(this.crest, c2, i2(a2 ? 78 : 122)), o2(this.rcol, n2 - i2(a2 ? 7 : 15) - this.rcol.lay.w, i2(a2 ? 56 : 62));
  }
};
function Xn(e2, t2, n2, r2, i2, a2) {
  let o2 = t2.r;
  if (e2.clear(), !n2) {
    e2.add(new ht(o2, {}, { rows: 2, retry: () => qr() }));
    return;
  }
  let s2 = (Yr(t2.w) ? t2.w.inner() : t2.w.inner() - 180) - i2(r2 ? 8 : 11), c2 = !n2.seats.length && n2.n === 0;
  c2 && e2.add(new K(o2, {}, { px: a2(r2 ? 11 : 15), weight: 700, color: Bn, align: `center` }, 1.35, 3, k(`ui.tvh.firstWeek`, { vuc: I(t2.v), ...In(n2.settleAt) }))).setWrap(Math.min(s2 - i2(24), i2(700)));
  let l2 = jn(n2).map((e3) => c2 ? { ...e3, state: `empty` } : e3), u2 = [[[l2[1], l2[0], l2[2]], r2 ? null : i2(218)], [l2.slice(3, 7), null]];
  for (let [c3, l3] of u2) {
    let u3 = e2.add(new H(o2, { dir: `row`, justify: `center`, align: r2 ? `start` : `center` })), d2 = l3 ?? s2 / c3.length;
    for (let e3 of c3) u3.add(new H(o2, l3 ? { w: l3, dir: `row`, justify: `center` } : { grow: 1, w: 0, basis0: true, dir: `row`, justify: `center` })).add(Zn(t2, e3, n2, r2, i2, a2, d2));
  }
}
function Zn(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = e2.r, c2 = t2.seat, l2 = i2(r2 ? 50 : 70), u2 = !!c2 && c2.name === N.name, d2 = new H(s2, r2 ? { dir: `col`, align: `center`, gap: i2(4) } : { dir: `row`, align: `center`, gap: i2(12) }), f2 = d2.add(new H(s2, { w: l2, h: l2, shrink: 0 }));
  if (c2) {
    let e3 = f2.add(new ot(s2, { abs: { x: 0, y: 0 } }, { name: c2.name, sect: c2.sect, gender: c2.gender, realm: c2.realm, size: l2, bare: true }));
    c2.online || e3.c.setAlpha(0.7);
  } else f2.add(new q(s2, { abs: { x: 0, y: 0 }, w: l2, h: l2 }, (e3, t3, n3) => {
    let r3 = n3 / 2;
    e3.save(), e3.globalAlpha = 0.55, e3.shadowColor = `rgba(31,42,68,0.2)`, e3.shadowBlur = 4 * t3, e3.shadowOffsetY = 1.5 * t3, e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(r3, r3, r3 - 1.5 * t3, 0, Math.PI * 2), e3.fill(), e3.restore(), e3.save(), e3.globalAlpha = 0.55, e3.fillStyle = `#e4e8f4`, e3.beginPath(), e3.arc(r3, r3, r3 - 5 * t3, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = `#9aa8c6`, e3.lineWidth = 1.5 * t3, e3.beginPath(), e3.arc(r3, r3, r3 - 1.5 * t3, 0, Math.PI * 2), e3.stroke(), e3.restore();
  }, 4)), t2.state === `lock` && (f2.add(new G(s2, l2 * 0.42, `padlock`)).lay.abs = { x: l2 * 0.29, y: l2 * 0.29 });
  let p2 = d2.add(new H(s2, { dir: `col`, align: r2 ? `center` : `start`, gap: i2(r2 ? 1 : 3), shrink: 1 })), m2 = r2 ? o2 - i2(6) : o2 - l2 - i2(18), h2 = p2.add(new H(s2, { dir: `row`, align: `center`, gap: i2(r2 ? 3 : 5), maxW: m2 }));
  if (c2?.online && h2.add(new B(s2, { w: i2(r2 ? 7 : 9), h: i2(r2 ? 7 : 9), shrink: 0 }, `tvo-on`, { r: U.pill, fill: Hn })), h2.add(new K(s2, { shrink: 1 }, { px: a2(r2 ? 12 : 16), weight: 800, color: c2 ? Bn : W.sub }, 1.25, 1, c2 ? c2.name : t2.state === `lock` ? k(`ui.tvh.seatLock`) : k(`ui.tvh.seatEmpty`))).setWrap(m2 - (c2?.online ? i2(14) : 0)), u2) {
    let e3 = p2.add(new Et(s2, {}, `gold`, c2.keep >= 2 ? k(`ui.tvh.held`, { n: c2.keep }) : Kt(t2.k)));
    e3.tx.measure(), Xe(e3.tx, s2.fs(`xs`), m2 - 16, 0.7), e3.tx.measure(), e3.tx.mw > m2 - 16 + 0.5 && e3.tx.setWrap(m2 - 16);
  } else p2.add(new K(s2, {}, { px: a2(r2 ? 10.5 : 14), weight: 600, color: c2 ? Vn : W.sub }, 1.25, 1, Kt(t2.k))).setWrap(m2);
  if (c2) d2.onTap(() => an(d2, c2.name));
  else {
    let e3 = t2.state === `lock` ? k(`ui.tvh.seatLockTip`, { n: Mn(t2.k, t2.i), have: A(n2.n) }) : k(`ui.tvh.seatEmptyTip`, { pts: A(600), d: 3 });
    d2.onTap(() => Qe(d2.scene, rt(d2), Kt(t2.k), e3));
  }
  return d2;
}
var Qn = `win`, $n = () => M.dev === `phone`, er = (e2, t2) => He(t2, e2) ?? ($n() ? t2 * Ue() * e2.tz / 0.81 : t2 * e2.k * e2.tz) * ze(t2), tr = (e2, t2) => Ve(e2, t2) ?? ($n() ? jt(t2 / ye(), e2) : t2), nr = `#0f1838`, rr = { color: `#ffffff`, halo: `#16224a`, stroke: 1.5, shadowY: 1 }, ir = `rgba(214,226,250,0.6)`, ar = { idle: `rgba(36,48,86,0.84)`, soon: z.sky700, live: z.rose600 };
function or(e2, n2) {
  let r2 = e2.r, i2 = e2.fail, a2 = $n(), o2 = !a2, s2 = () => L.sec, l2 = (e3) => tr(r2, e3), u2 = (e3) => er(r2, e3);
  R(`tinhVucInfo`, {});
  let d2 = n2.add(new at(r2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch`, pad: a2 ? [l2(6), 0, l2(10), 0] : [l2(7), l2(5), l2(12), l2(6)] } })).content, f2 = new Ie();
  n2.c.once(`destroy`, () => f2.done());
  let p2 = d2.add(new dr(r2, e2, a2, l2, u2, () => {
    let e3 = Pe();
    f2.run(() => R(`tinhVucSign`, {}), { until: () => e3() || !!F.msg?.signed });
  })), m2 = ``;
  Y(p2, () => {
    let e3 = Q(L.sec), n3 = `${e3.c.id}|${e3.c.phase}`;
    m2 && n3 !== m2 && e3.m && t(() => R(`tinhVucInfo`, {})), m2 = n3, p2.sync(e3, L.sec, f2.on);
  }, i2);
  let h2 = d2.add(new H(r2, { dir: `col`, align: `stretch`, gap: l2(a2 ? 5 : 10), pad: a2 ? [l2(10), l2(12), 0, l2(12)] : [l2(18), l2(4), 0, l2(4)] })), g2 = o2 ? h2.add(new H(r2, { dir: `row`, align: `start`, gap: 18 })) : h2, _2 = (e3) => (a2 && (e3.title.style({ px: u2(13) }), e3.lay.gap = l2(3)), e3), v2 = a2 ? { pad: [l2(1.5), 0], minH: 0, gap: l2(6) } : {}, y2 = (e3) => (a2 && (e3.ti.style({ px: u2(11), weight: 700 }), e3.sb?.style({ px: u2(9.5), weight: 500 })), e3), b2 = a2 ? { iconSize: l2(15) } : {}, x2 = _2(g2.add(new _t(r2, o2 ? { grow: 1, shrink: 1, w: 0 } : {}, k(`ui.tv.card.mine`))));
  St(x2.body, () => String(!!F.msg), () => {
    if (!F.msg) {
      x2.body.add(new ht(r2, {}, { rows: 3, flush: true, retry: () => R(`tinhVucInfo`, {}) }));
      return;
    }
    a2 && (x2.body.lay.gap = 0);
    let t2 = y2(x2.body.add(new Dt(r2, v2, { icon: `crossed-swords`, ...b2 }))), n3 = o2 ? x2.body.add(new B(r2, { dir: `col`, align: `stretch`, pad: [2, 10] }, `tv-buff-chip`, sr)) : x2.body, s3 = y2(n3.add(new Dt(r2, v2, { icon: `sparkles`, ...b2 }))), c2 = y2(x2.body.add(new Dt(r2, v2, { icon: `stars-stack`, ...b2 }))), d3 = y2(x2.body.add(new Dt(r2, v2, { icon: `shield`, ...b2 })));
    t2.sep = true, s3.sep = !o2;
    let f3 = c2.trail.add(new J(r2, a2 ? { h: l2(23) } : {}, { size: M.row, variant: `line`, icon: `trophy`, text: k(`ui.tvh.nav.rank`), ...a2 && { px: u2(10.5), dims: { minW: l2(73) } } }, () => e2.go(`rank`, { sub: `week` })));
    a2 && (f3.lay.h = l2(23)), Y(x2.body, () => {
      let e3 = L.sec, n4 = Q(e3), r3 = n4.m, i3 = En(), a3 = r3 && r3.id === n4.c.id && n4.c.phase !== `idle` && r3.nSigned ? k(`ui.tv.card.nSigned`, { n: A(r3.nSigned) }) : ``;
      t2.shown = !o2 || !!a3, t2.set({ title: n4.leftToday > 0 ? k(`ui.tv.card.turn`, { n: n4.leftToday }) : k(`ui.tv.card.turnUsed`), sub: a3 }), n4.buffUntil > e3 ? s3.set({ title: k(`ui.tv.card.buff`, i3), sub: k(`ui.tv.card.buffLeft`, { left: Le(n4.buffUntil - e3) }) }) : n4.trial ? s3.set({ title: k(`ui.tv.card.buffTrial`, { n: n4.trialDays }), sub: k(`ui.tv.card.buffTrialSub`) }) : s3.set({ title: k(`ui.tv.card.buffNone`), sub: k(`ui.tv.card.buffNoneSub`, i3) });
      let l3 = n4.v ? I(n4.v) : ``;
      c2.set({ title: k(`ui.tv.card.merit`, { n: A(r3?.wk ?? 0) }), sub: r3?.pos ? k(`ui.tv.card.meritPos`, { r: r3.pos, vuc: l3 }) : r3?.wk ? k(`ui.tv.card.meritOut`, { vuc: l3 }) : k(`ui.tv.card.meritNone`) });
      let u3 = n4.lastText || (n4.protect ? k(`ui.tv.card.protect`, { p: Math.round(n4.protect * 100) }) : ``);
      c2.sep = !!u3, d3.shown = !!u3, u3 && (d3.set({ title: u3 }), d3.lead?.name(n4.lastText ? `flag-objective` : `shield`));
    }, i2);
  }, i2);
  let S2 = _2(g2.add(new _t(r2, o2 ? { grow: 1, shrink: 1, w: 0 } : {}, k(`ui.tv.card.rewardHead`)))), C2 = c[T], ee2 = S2.head.add(new J(r2, {}, { size: M.row, variant: `line`, icon: `checklist`, text: k(`ui.tv.card.lastMatch`) }, () => {
    sn();
  }));
  Y(ee2, () => {
    ee2.shown = !!F.end;
  }, i2), a2 && S2.head.add(new Tt(r2, {}, k(`ui.tv.card.rulesTitle`), On, Math.round(l2(18)))), S2.body.add(new Ct(r2, {}, hn().map(([e3, t2, n3]) => [e3, t2, n3.icon]), Qn, (e3) => {
    Qn = e3, te2();
  }, a2 ? { fit: { px: u2(10.5), h: l2(25), pad: l2(10), gap: l2(4), icon: Math.round(l2(13)) } } : {}));
  let w2 = S2.body.add(new H(r2, { dir: `row`, align: `center`, justify: `center`, gap: l2(a2 ? 9 : 10), pad: [l2(a2 ? 2 : 4), 0] }));
  S2.body.add(new It(r2, {}, { px: a2 ? u2(9) : r2.fs(`xs`), weight: 500, color: W.sub }, Dn(), 1.35));
  let te2 = () => {
    w2.clear();
    let e3 = wn(Qn, je(N)), t2 = a2 ? l2(46) : 72, n3 = (e4, n4, i3, a3) => {
      let o3 = w2.add(new et(r2, {}, t2));
      o3.setIcon(e4), o3.count = n4, o3.onTap(() => Qe(o3.scene, rt(o3), i3, a3)), Ht([o3]);
    };
    n3(`lightning-helix`, ke(e3.tuVi), k(`ui.money.tuVi`), `${A(e3.tuVi)} · ${k(`ui.activity.tuViTipPvp`, { x: A(Math.round(e3.x * 10) / 10) })}`), n3(C2?.icon ?? `tinh-huy`, `${e3.huy}+`, Ae.item(T), Tn()), e3.buff && n3(`sparkles`, ``, k(`ui.tv.card.buffCell`), Q(s2()).trial ? k(`ui.tv.card.trialTip`, { d: xn }) : k(`ui.tv.card.buffTip`, En()));
  };
  te2();
}
var sr = { r: U.lg, fill: [[0, `#effcf4`], [1, z.jade100]], drop: [[1, 0, Ge(0.1)]] };
function cr(e2, t2) {
  let n2 = (e3) => Oe(Math.max(0, Math.ceil((e3 - t2) / 1e3)));
  switch (e2.act) {
    case `loading`:
      return { text: k(`ui.contest.scheduleLoading`), tone: `idle` };
    case `sign`:
      return { text: k(`ui.tv.card.stSignup`, { left: n2(e2.c.startsAt) }), tone: `soon` };
    case `signed`:
      return { text: k(`ui.tv.card.stSigned`, { left: n2(e2.c.startsAt) }), tone: `soon` };
    case `rejoin`:
      return { text: k(`ui.tv.card.stLiveOut`, { left: n2(e2.c.endsAt) }), tone: `live` };
    case `used`:
      return { text: k(`ui.tv.card.stUsed`, { time: e2.tomorrow }), tone: `idle` };
    default:
      return e2.c.phase === `live` ? { text: k(`ui.market.left`, { time: n2(e2.c.endsAt) }), tone: `live` } : e2.c.phase === `announce` ? { text: k(`ui.contest.announce`, { time: n2(e2.c.startsAt) }), tone: `soon` } : { text: k(`ui.contest.nextAt`, { time: j(e2.c.startsAt), left: Le(Math.max(0, e2.c.startsAt - t2)) }), tone: `idle` };
  }
}
function lr(e2, t2) {
  let n2 = (e3) => Oe(Math.max(0, Math.ceil((e3 - t2) / 1e3)));
  switch (e2.act) {
    case `sign`:
      return { text: k(`ui.tv.signup`), on: true, why: `` };
    case `late`:
      return { text: k(`ui.tv.card.joinLive`), on: true, why: `` };
    case `rejoin`:
      return { text: k(`ui.tv.card.rejoin`), on: true, why: `` };
    case `signed`:
      return { text: k(`ui.tv.card.signed`), on: false, why: k(`ui.tv.card.stSigned`, { left: n2(e2.c.startsAt) }) };
    case `used`:
      return { text: k(`ui.tv.signup`), on: false, why: k(`ui.tv.card.stUsed`, { time: e2.tomorrow }) };
    case `inMatch`:
      return null;
    default:
      return e2.act === `loading` ? { text: k(`ui.tv.signup`), on: false, why: k(`ui.contest.scheduleLoading`) } : { text: k(`ui.tv.card.signOpenAt`, { time: e2.signAt }), on: false, why: k(`ui.tv.card.signAt`, { time: e2.signAt }) };
  }
}
function ur(e2, t2, n2) {
  let r2 = new q(e2, { w: n2, h: Math.round(n2 * 2 / 3) }, (e3, n3, r3, i2) => {
    e3.save(), e3.shadowColor = `rgba(20,24,48,0.35)`, e3.shadowBlur = 3 * n3, e3.shadowOffsetY = 1.5 * n3, e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(-2 * n3, -2 * n3, r3 + 4 * n3, i2 + 4 * n3, 3 * n3), e3.fill(), e3.restore(), Ee(e3, t2, 0, 0, r3, i2);
  }, 6);
  return r2.update(t2), r2;
}
var dr = class extends H {
  art;
  veilS;
  lcol;
  rcol;
  mid;
  seal = null;
  sealTx = null;
  turns;
  pts;
  rank;
  goBtn;
  lw = 0;
  key = ``;
  phone;
  L;
  F;
  constructor(e2, t2, n2, r2, i2, a2) {
    super(e2, n2 ? {} : { h: r2(301) }), this.phone = n2, this.L = r2, this.F = i2;
    let o2 = t2.v, s2 = L.sec, c2 = O(`art/tinh-do`), l2 = c2 ? de(`art/tinh-do`) : O(`map/tinhVucChien`) ? pe(S) : ``;
    this.art = this.add(new nt(e2, { abs: { x: 0, y: 0 } }, l2, { overlay: (e3, t3, n3) => Je(e3, t3, n3, (e4) => this.veil(e4, t3 / Math.max(1, this.art.w), t3, n3), { tint: 0.28, amount: 16 }), focus: c2 ? n2 ? [0, 0.9] : [0.5, 0.95] : [0.5, 0.4], zoom: c2 && n2 ? 1.6 : 1, ...n2 ? {} : { r: r2(7) } })), this.veilS = this.add(new q(e2, { abs: { x: 0, y: 0 } }, () => {
    }));
    let u2 = this.lcol = this.add(new H(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `start` })), d2 = u2.add(new H(e2, { dir: `row`, align: `center`, gap: r2(8) })), f2 = d2.add(new V(e2, {}, { px: i2(n2 ? 15.5 : 21.5), weight: 800, ...rr }, k(`ui.tv.title`)));
    n2 || d2.add(new Tt(e2, {}, k(`ui.tv.card.rulesTitle`), On, r2(22))), f2.measure(), Xe(f2, i2(n2 ? 15.5 : 21.5), r2(n2 ? 112 : 240), 0.72), u2.add(new H(e2, { h: r2(n2 ? 2 : 4) })), M.short || u2.add(new K(e2, {}, { px: i2(n2 ? 9.5 : 14.5), weight: 700, ...rr }, n2 ? 1.3 : 1.2, 0, k(`ui.tv.card.tagline`))).setWrap(r2(n2 ? 156 : 242));
    let p2 = [...Cn(s2), k(`ui.tv.card.period`, { min: Sn })];
    if (n2) {
      let t3 = () => u2.add(new B(e2, { w: r2(101), h: r2(1) }, `tvw-rule-m`, { r: 0, fill: ir }));
      u2.add(new H(e2, { h: r2(4) })), p2.forEach((n3, a3) => {
        t3();
        let o3 = u2.add(new H(e2, { dir: `row`, align: `center`, gap: r2(7), pad: [r2(3.5), 0] }));
        o3.add(new G(e2, Math.round(r2(14)), a3 === p2.length - 1 ? `hourglass` : `calendar`)), o3.add(new K(e2, {}, { px: i2(9.5), weight: 700, ...rr }, 1.25, 0, n3)).setWrap(r2(96));
      });
    } else {
      u2.add(new H(e2, { h: r2(16) })), p2.forEach((t4, n3) => {
        n3 && u2.add(new H(e2, { h: r2(8) }));
        let a3 = u2.add(new B(e2, { dir: `row`, align: `center`, gap: r2(5), h: r2(22), pad: [0, r2(11), 0, r2(5)] }, `tvw-pill`, { r: r2(10), fill: `rgba(255,255,255,0.95)`, drop: [[2, 0, Ge(0.25)]] }));
        a3.add(new Lt(e2, `sun-priest`, Math.round(r2(15)))), a3.add(new V(e2, {}, { px: i2(15), weight: 700, color: nr }, t4));
      });
      let t3 = this.seal = this.add(new B(e2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: r2(6), h: r2(25), pad: [0, r2(12), 0, r2(9)] }, `tvw-seal-idle`, { r: U.pill, fill: ar.idle }));
      t3.add(new G(e2, Math.round(r2(18)), `hourglass`)), this.sealTx = t3.add(new V(e2, {}, { px: i2(16), weight: 800, color: `#ffffff` }, ``));
    }
    let m2 = r2(n2 ? 80 : 136), h2 = this.mid = this.add(new H(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, w: r2(n2 ? 120 : 180) })), g2 = h2.add(new H(e2, { w: m2, h: m2 }));
    g2.add(new Vt(e2, { abs: { x: 0, y: 0 }, w: m2, h: m2 }, fe(O(`tv/crest-${o2}`) ? `tv/crest-${o2}` : `tv/crest-none`), { shadows: [[3, 2, Ge(0.3)]] }));
    let _2 = Math.round(n2 ? r2(24) : m2 * 0.51), v2 = g2.add(ur(e2, o2, _2));
    v2.lay.abs = n2 ? { x: (m2 - _2) / 2, y: m2 - r2(12) } : { x: m2 * 0.7, y: m2 * 0.7 }, h2.add(new H(e2, { h: r2(n2 ? 6 : 10) })), h2.add(new B(e2, { dir: `row`, align: `center`, justify: `center`, h: r2(n2 ? 18 : 28), pad: [0, r2(n2 ? 12 : 16)], minW: r2(n2 ? 86 : 120) }, `tvw-plate-${n2 ? `m` : `d`}`, { r: r2(n2 ? 9 : 8), fill: [[0, `#ffffff`], [1, `#fbf6ea`]], drop: [[2, 0, Ge(0.25)]] })).add(new V(e2, {}, { px: i2(n2 ? 12.5 : 17), weight: 800, color: z.gold900 }, I(o2))), n2 ? h2.add(new B(e2, { dir: `row`, align: `center`, h: r2(11.5), pad: [0, r2(9)] }, `tvw-nation`, { r: U.pill, fill: `#2b3a68` })).add(new V(e2, {}, { px: i2(8.5), weight: 700, color: `#ffffff` }, we(o2))) : (h2.add(new H(e2, { h: r2(2) })), h2.add(new V(e2, {}, { px: i2(14.5), weight: 800, ...rr, stroke: 3 }, we(o2))));
    let y2 = this.rcol = this.add(new H(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, w: r2(n2 ? 92 : 150) })), b2 = (t3) => {
      let a3 = y2.add(new V(e2, {}, { px: i2(n2 ? 9.5 : 14.5), weight: 700, ...rr }, t3));
      return a3.measure(), Xe(a3, i2(n2 ? 9.5 : 14.5), r2(n2 ? 90 : 146), 0.72), a3;
    }, x2 = () => y2.add(new V(e2, {}, { px: i2(n2 ? 18 : 28.5), weight: 900, ...rr, stroke: 2 }, ``)), C2 = () => {
      y2.add(new H(e2, { h: r2(1) })), y2.add(new B(e2, { w: r2(n2 ? 80 : 121), h: r2(n2 ? 1 : 1.5) }, `tvw-rule`, { r: 0, fill: ir })), y2.add(new H(e2, { h: r2(n2 ? 2 : 3) }));
    };
    b2(k(`ui.companion.runsToday`)), this.turns = x2(), C2(), b2(k(`ui.tvh.mem.sortCong`)), this.pts = x2(), C2(), b2(k(`ui.tvh.nav.rank`)), this.rank = x2(), y2.add(new H(e2, { h: r2(n2 ? 5 : 4) }));
    let ee2 = r2(n2 ? 29 : 43);
    this.goBtn = y2.add(new J(e2, { h: ee2 }, { size: M.ctl, variant: `gold`, text: k(`ui.tv.signup`), px: i2(n2 ? 10.5 : 20), dims: { minW: r2(n2 ? 80 : 139), pad: [0, r2(n2 ? 4 : 7)] } }, a2)), this.goBtn.lay.h = ee2;
  }
  sync(e2, t2, n2) {
    let r2 = e2.m, i2 = this.seal ? cr(e2, t2) : null, a2 = lr(e2, t2), o2 = JSON.stringify([e2.leftToday, r2?.wk ?? 0, r2?.pos ?? 0, i2, a2?.text, a2?.on, n2]);
    o2 !== this.key && (this.key = o2, this.turns.text = String(e2.leftToday), this.pts.text = A(r2?.wk ?? 0), this.rank.text = r2?.pos ? String(r2.pos) : k(`ui.act.unranked`), this.rank.style({ px: this.F(r2?.pos ? this.phone ? 18 : 28.5 : this.phone ? 9.5 : 14.5), weight: r2?.pos ? 900 : 700 }), i2 && this.seal && this.sealTx && (this.seal.setSkin(`tvw-seal-${i2.tone}`, { r: U.pill, fill: ar[i2.tone], drop: [[2, 3, `rgba(20,30,60,0.25)`]] }), this.sealTx.text = i2.text), this.goBtn.shown = !!a2, a2 && (this.goBtn.set({ text: a2.text, disabled: !a2.on, reason: () => lr(Q(L.sec), L.sec)?.why ?? ``, busy: n2 }), this.goBtn.label.measure(), Xe(this.goBtn.label, this.F(this.phone ? 10.5 : 20), this.L(this.phone ? 84 : 140), 0.7)), this.root.dirty());
  }
  veil(e2, t2, n2, r2) {
    let i2 = this.L, a2 = this.phone, o2 = n2 / t2, s2 = r2 / t2;
    e2.save(), a2 || (e2.beginPath(), e2.roundRect(0, 0, n2, r2, i2(7) * t2), e2.clip());
    let c2 = (n3, r3, i3, a3, o3, s3) => {
      e2.save(), e2.shadowColor = `rgba(0,0,0,0.86)`, e2.shadowBlur = s3 * t2, e2.shadowOffsetX = 2e4, e2.fillStyle = `#000`, e2.beginPath(), e2.roundRect(n3 * t2 - 2e4, r3 * t2, i3 * t2, a3 * t2, o3 * t2), e2.fill(), e2.restore();
    };
    a2 ? (c2(i2(10), i2(32), this.lw - i2(10), this.lcol.mh + i2(8), i2(8), i2(8)), c2(o2 - i2(104), i2(33), i2(98), i2(144), i2(8), i2(8))) : (c2(-i2(6), i2(46), this.lw + i2(6), i2(211), i2(14), i2(16)), c2(o2 - i2(156), i2(46), i2(176), s2, i2(14), i2(16))), e2.restore();
  }
  intrinsic() {
    let [e2, t2] = super.intrinsic();
    if (!this.phone) return [e2, t2];
    let n2 = this.L;
    return [e2, Math.max(n2(202), n2(36) + this.lcol.mh, n2(38) + this.rcol.mh, n2(88) + this.mid.mh) + n2(8)];
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.L, a2 = this.phone, o2 = (e3, t3, n3) => {
      e3.measure(), e3.arrange(t3, n3, e3.mw, e3.mh);
    };
    this.art.lay.w = n2, this.art.lay.h = r2, this.art.measure(), this.art.arrange(0, 0, n2, r2);
    let s2 = i2(a2 ? 17 : 23);
    o2(this.lcol, s2, i2(a2 ? 36 : 70)), this.mid.measure();
    let c2 = (n2 - this.mid.mw) / 2;
    this.lw = Math.min(c2 + i2(a2 ? 22 : 24), Math.max(i2(a2 ? 113 : 179), s2 + this.lcol.mw + i2(a2 ? 8 : 2))), this.veilS.lay.w = n2, this.veilS.lay.h = r2, this.veilS.measure(), this.veilS.arrange(0, 0, n2, r2), this.art.update(`tv-veil|${Math.round(n2)}|${Math.round(r2)}|${Math.round(this.lw)}|${Math.round(this.lcol.mh)}`), o2(this.mid, c2, i2(a2 ? 88 : 70)), this.seal && o2(this.seal, s2 - i2(1), r2 - i2(8) - i2(25)), this.rcol.measure(), o2(this.rcol, n2 - i2(a2 ? 55 : 86) - this.rcol.lay.w / 2, i2(a2 ? 38 : 54));
  }
}, fr = `#0f1838`, pr = `#e1e5ee`;
function mr(e2 = false) {
  let t2 = F.hall?.settleAt ?? 0;
  return [k(`ui.tvh.help.cong`, In(t2)), k(`ui.tvh.help.seat.1`, In(t2)), k(`ui.tvh.help.seat.2`, { trial: w / 864e5, d: 3, floor: A(600) }), ...e2 ? [k(`ui.tvh.help.seat.3`, { full: Nn() })] : []];
}
function hr(e2, t2, n2, r2) {
  let i2 = X(), a2 = O(`art/tinh-dien-strip`), o2 = a2 ? `art/tinh-dien-strip` : O(`art/tinh-dien-banner`) ? `art/tinh-dien-banner` : `art/tinh-dien`, s2 = i2 ? r2 ? { h: 67.5, padX: 11, padB: 4, coin: [20.2, 6.5, 3.4] } : { h: 60.3, padX: 12.6, padB: 4, coin: [20, 5.6, 2.5] } : r2 ? { h: 103.5, padX: 16, padB: 12, coin: [31.5, 6.75, 4] } : { h: 87, padX: 18, padB: 8, coin: [31, 12, 8.5] }, [c2, l2, u2] = s2.coin;
  return new pn(e2, { url: O(o2) ? de(o2) : ``, focus: [0.5, a2 ? r2 || i2 ? 0.3 : 0.12 : 0.25], title: () => t2, h: s2.h, r: i2 ? 7 : 10, px: i2 ? 14.5 : 26.5, padX: s2.padX, padB: s2.padB, veil: `28,52,108`, ...i2 ? { bleed: 4 } : {}, coin: { d: c2, r: l2, y: u2, title: () => t2, rules: n2 } });
}
function gr(e2) {
  return X() && !M.short && e2.kids.find((e3) => e3 instanceof V)?.style({ px: fn(e2.root, 9.7), weight: 900 }), e2;
}
var _r = class extends H {
  rule;
  rx;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `stretch`, gap: 10 }), this.rx = t2 ?? 0, this.rule = t2 === null ? null : this.add(new B(e2, { abs: { x: t2, y: 0 }, h: Math.max(1, Z(e2, 1)) }, `tvm-rule`, { r: 0, fill: pr }));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.rule;
    i2 && (i2.lay.w = Math.max(0, n2 - this.rx), i2.lay.abs = { x: this.rx, y: r2 - (i2.lay.h ?? 1) }, i2.measure()), super.arrange(e2, t2, n2, r2);
  }
};
function vr(e2, r2) {
  let i2 = e2.r, a2 = e2.fail, o2 = $, s2 = M.short, c2 = !Yr(e2.w) && M.dev !== `tablet`, l2 = !s2, u2 = l2 && X(), d2 = (e3) => Z(i2, e3), f2 = r2.add(new H(i2, { dir: `col`, align: `stretch`, gap: l2 ? 0 : 4, grow: 1, shrink: 1, pad: s2 ? [6, 10, 6, 10] : [12, 14, 10, 14] })), p2 = f2.add(new Rt(i2, {}, s2 ? 6 : 8, 6)), m2 = () => {
    let e3 = F.hall;
    return [[`on`, k(`ui.tvh.mem.on`, { n: A(e3?.online ?? 0) }), { icon: `compass` }], [`all`, k(`ui.tvh.mem.all`, { n: A(e3?.members ?? 0) }), { icon: `checklist` }], [`seat`, k(`ui.tvh.mem.seated`, { n: A(e3 ? Pn(e3) : 0) }), { icon: `co-an` }]];
  };
  if (l2) {
    let e3 = () => m2().map(([e4, t3, n2]) => [e4, t3, n2.icon]), t2 = p2.add(new H(i2, { dir: `row`, shrink: 0 }));
    St(t2, () => JSON.stringify([e3(), Vr()]), () => {
      t2.add(new Ct(i2, {}, e3(), Vr(), (e4) => {
        o2.filter = e4, o2.page = 0;
      }));
    }, a2);
  } else {
    let e3 = p2.add(new pt(i2, { shrink: 0 }, { items: m2(), value: Vr(), variant: `seg`, size: `sm` }, (e4) => {
      o2.filter = e4, o2.page = 0;
    })), n2 = ``;
    Y(e3, () => {
      let r3 = m2(), i3 = JSON.stringify(r3);
      e3.value = Vr(), i3 !== n2 && (n2 = i3, t(() => {
        e3.items = r3;
      }));
    }, a2);
  }
  let h2 = [[`cong`, k(`ui.tvh.mem.sortCong`), `stars-stack`], [`power`, k(`ui.tvh.mem.sortPower`), `crossed-swords`], [`all`, k(`ui.tvh.mem.sortAll`), `stone-tablet`]], g2 = (e3) => {
    o2.q = e3, o2.page = 0;
  }, _2 = null, v2 = new J(i2, {}, { size: M.row, variant: `line`, icon: `magnifying-glass`, tip: k(`ui.tvh.mem.find`) }, () => ct(v2.scene, rt(v2), (e3, t2, n2) => {
    e3.add(new Bt(n2, {}, { value: o2.q, size: `sm`, icon: `person`, placeholder: k(`ui.tvh.mem.find`), maxlength: 24, onInput: g2 }));
  }, { width: 260, place: `side` }));
  Y(v2, () => {
    v2.set({ text: o2.q.trim() });
  }, a2), l2 ? u2 ? (p2.add(new H(i2, { grow: 1 })), p2.add(v2)) : _2 = v2 : p2.add(v2);
  let y2 = p2.add(new H(i2, { dir: `row`, align: `center`, gap: 6, ...M.narrow && !s2 && { w: e2.w.inner() - 28 } }));
  s2 || y2.add(new V(i2, { shrink: 0 }, { px: l2 ? Ot(i2, 15) : i2.fs(`xs`), weight: l2 ? 600 : 500, color: W.sub }, k(`ui.tvh.mem.sort`))), l2 ? (y2.add(new Ct(i2, M.narrow ? { shrink: 1 } : { shrink: 0 }, h2, o2.sort, (e3) => {
    o2.sort = e3, o2.page = 0;
  }, { scroll: M.narrow })), _2 && (p2.add(new H(i2, { grow: 1 })), p2.add(_2))) : y2.add(new un(i2, { shrink: 1 }, { options: h2, value: o2.sort }, (e3) => {
    o2.sort = e3, o2.page = 0;
  })), l2 && (f2.add(new H(i2, { h: d2(u2 ? 7 : 12) })), f2.add(hr(i2, k(`ui.tvh.nav.mem`), () => mr(), false)), f2.add(new H(i2, { h: d2(u2 ? 5 : 4) })));
  let b2 = f2.add(new H(i2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, h: 0 })), x2 = b2.add(new at(i2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch`, gap: 4, pad: [0, l2 ? 0 : 6, 0, 0] }, ...l2 ? { gutter: false } : {} })), S2 = l2 ? d2(u2 ? 40 : 45) : M.narrow ? 46 : 58, C2 = l2 ? d2(u2 ? 21 : 39) : void 0, ee2 = (e3) => {
    let t2 = e3.who;
    t2 && an(e3, t2);
  }, w2 = (e3) => {
    let t2 = new yt(e3, { grow: 1, basis0: true, ...l2 ? { w: 0, minH: 0, pad: u2 ? [0, 9, 0, 5] : [0, 8, 0, 11], ...u2 ? {} : { gap: 16 } } : {} }, { pre: true, face: C2, wrapSub: false }, ee2);
    if (l2) {
      t2.name.style({ px: fn(e3, u2 ? 9 : 13) });
      for (let n2 of [t2.sub, t2.note]) n2.style({ px: fn(e3, u2 ? 8 : 11) });
    }
    return t2;
  }, te2 = u2 && C2 ? 5 + C2 * 1.16 + 8 : null, ne2 = x2.content.add(new it(i2, {}, { size: S2, gap: 0, make: (e3) => {
    let t2 = new _r(e3, te2);
    return t2.add(w2(e3)), c2 && t2.add(w2(e3)), t2;
  }, bind: (e3, t2) => {
    e3.kids.filter((e4) => e4 instanceof yt).forEach((e4, n2) => E2(e4, t2[n2]));
  } })), re2 = x2.content.add(new V(i2, { dy: 4 }, { px: i2.fs(`xs`), weight: 500, color: W.sub, align: `center` }, ``)), ie2 = b2.add(new ht(i2, {}, { rows: 6, avatar: true, retry: () => qr() })), T2 = b2.add(new H(i2, { dir: `col`, align: `stretch`, grow: 1 }));
  function E2(t2, r3) {
    if (t2.shown = !!r3, !r3) return;
    t2.who = r3.name;
    let i3 = s2 ? `` : r3.online ? r3.map ? Ae.map(r3.map) : `` : r3.seen ? k(`ui.tvh.mem.off`, { ago: Le(Math.max(0, ve() - r3.seen)) }) : ``;
    if (t2.set({ name: r3.name, sect: r3.sect, gender: r3.gender, realm: r3.realm, online: r3.online, sub: Me({ realm: r3.realm, layer: r3.layer }), subColor: rn(r3.realm), note: i3, selected: r3.name === N.name }), t2.sub.lay.shrink = 1, t2.note.lay.shrink = 3, l2) {
      let e3 = n[r3.sect]?.colors.accent;
      t2.name.style({ color: e3 ? We(e3, 16, fr) : fr });
    }
    t2.pre.clear();
    let a3 = r3.k ? qt(t2.root, {}, r3.k, e2.v, l2 ? u2 ? 18 : 19 : M.narrow ? 18 : 22) : null;
    a3 && t2.pre.add(a3), r3.k && !s2 && t2.pre.add(new V(t2.root, {}, { px: l2 ? fn(t2.root, u2 ? 8.5 : 10) : t2.root.fs(`xs`), weight: 800, color: Ke(ae[e2.v].color, 70, z.ink900) }, Kt(r3.k))), t2.pre.shown = !!a3, t2.trail.clear(), o2.sort === `power` ? t2.trail.add($t(t2.root, {}, r3.power, `xs`)) : gr(t2.trail.add(new tn(t2.root, {})).set(`stars-stack`, A(o2.sort === `all` ? r3.all : r3.pts)));
  }
  let oe2 = () => {
    let e3 = o2.q.trim().toLocaleLowerCase(), t2 = F.mem ?? [];
    return e3 ? t2.filter((t3) => t3.name.toLocaleLowerCase().includes(e3)) : t2;
  };
  if (Y(b2, () => {
    let e3 = F.mem, n2 = oe2(), r3 = F.memTotal;
    ie2.shown = !e3, x2.shown = !!e3 && n2.length > 0, T2.shown = !!e3 && !n2.length;
    let i3 = [];
    for (let e4 = 0; e4 < n2.length; e4 += c2 ? 2 : 1) i3.push([n2[e4], c2 ? n2[e4 + 1] : void 0]);
    t(() => {
      ne2.items = i3;
    }), re2.text = e3 && n2.length < r3 && !o2.q.trim() ? k(`ui.tvh.mem.more`, { shown: A(n2.length), total: A(r3) }) : ``, re2.shown = !!re2.text;
  }, a2), St(T2, () => JSON.stringify([Vr(), o2.q.trim(), F.hall?.members, F.hall?.online]), () => {
    let t2 = I(e2.v), n2 = F.hall;
    if (o2.q.trim()) {
      T2.add(new gt(i2, {}, { icon: `three-friends`, title: k(`ui.tvh.mem.emptyFind`, { q: o2.q.trim(), vuc: t2 }) })).act.add(new J(i2, {}, { size: M.ctl, variant: `line`, icon: `cross-mark`, text: k(`ui.map.clearSearch`) }, () => g2(``)));
      return;
    }
    let r3 = T2.add(new gt(i2, {}, { icon: `three-friends`, title: Vr() === `on` ? k(`ui.tvh.mem.emptyOn`, { vuc: t2, n: A(Math.max(0, (n2?.members ?? 0) - (n2?.online ?? 0))) }) : k(`ui.tvh.mem.emptyAll`) }));
    Vr() !== `all` && r3.act.add(new J(i2, {}, { size: M.ctl, variant: `line`, text: k(`ui.tvh.mem.all`, { n: A(n2?.members ?? 0) }) }, () => {
      o2.filter = `all`, o2.page = 0;
    }));
  }, a2), x2.watchScroll({ fill: () => {
    let e3 = F.mem?.length ?? 0;
    x2.max > 0 && x2.pos >= x2.max - S2 * 3 && e3 < F.memTotal && e3 >= (o2.page + 1) * 50 && o2.page++;
  }, tick: () => {
  } }), l2) {
    let e3 = f2.add(new H(i2, { h: d2(u2 ? 9 : 8), dir: `col`, justify: `center`, align: `stretch` }));
    u2 || e3.add(new B(i2, { h: 1 }, `tvm-rule`, { r: 0, fill: pr }));
  }
  let D2 = f2.add(new nn(i2, { grow: 0 }));
  D2.lead.add(new ot(i2, {}, { name: N.name, sect: N.sect, gender: N.appearance?.gender, realm: N.realm ?? 0, size: M.narrow ? 32 : 38, ring: `realm` }));
  let se2 = gr(D2.value.add(new tn(i2, {})));
  D2.onTap(() => e2.go(`rank`, { sub: `week` })), Y(D2, () => {
    let e3 = F.hall;
    D2.shown = !!e3, e3 && (D2.set({ title: e3.me.pos ? k(`ui.tvh.mem.mine`, { r: e3.me.pos, pts: A(e3.me.pts) }) : k(`ui.tvh.mem.mineNone`), sub: Gn(e3, L.sec, true), ok: !!e3.me.next, pos: e3.me.pos || void 0 }), se2.set(`stars-stack`, A(e3.me.pts)));
  }, a2);
}
var yr = { trial: `ui.tvh.rank.trial`, days: `ui.tvh.rank.noDays`, floor: `ui.tvh.rank.floor`, owner: `ui.tvh.rank.owner` }, br = `#141a4a`;
function xr(e2) {
  if (M.short) return null;
  let t2 = X(), n2 = t2 ? Math.max(mt(e2, `lg`), st(e2, 39, 46)) : Z(e2, 46);
  return { step: n2, m: { rh: n2 - 8, av: Qt().avatar, name: fn(e2, t2 ? 9 : 15), ink: br } };
}
function Sr(e2, t2) {
  let n2 = e2.r, r2 = e2.fail, i2 = $, a2 = M.short, o2 = t2.add(new H(n2, { dir: `col`, align: `stretch`, gap: a2 ? 4 : 0, grow: 1, shrink: 1, pad: a2 ? [4, 10, 6, 10] : [10, 14, X() ? 10 : 21, 14] })), s2 = o2.add(new zt(n2, {}, { width: () => o2.w ? o2.w - (a2 ? 20 : 28) : e2.w.inner(), gap: 8, rowGap: 6, endLast: true })), c2 = [[`week`, k(`ui.tvh.rank.week`), { icon: `stars-stack` }], [`vuc`, k(`ui.tvh.rank.vuc`), { icon: `tinh-vuc` }], [`zone`, k(`ui.tvh.rank.zone`), { icon: `world` }]], l2 = !a2, u2;
  if (l2) {
    let e3 = s2.add(new Ct(n2, { shrink: 0 }, c2.map(([e4, t3, n3]) => [e4, t3, n3.icon]), i2.sub, (e4) => {
      i2.sub = e4;
    }, { scroll: true }));
    u2 = (t3) => {
      e3.value = t3;
    };
  } else {
    let e3 = s2.add(new pt(n2, { shrink: 0 }, { items: c2, value: i2.sub, variant: `seg` }, (e4) => {
      i2.sub = e4;
    }));
    e3.tablist = true, u2 = (t3) => {
      e3.value = t3;
    };
  }
  let d2 = s2.add(new H(n2, { dir: `row`, align: `center`, gap: a2 ? 6 : 10 })), f2 = null, p2 = null;
  if (l2) {
    let e3 = X();
    f2 = hr(n2, k(`ui.tvh.nav.rank`), () => mr(true), true);
    let t3 = kt(n2, `live`, e3 ? {} : { lay: { abs: { r: Z(n2, 16), b: 0 } } });
    e3 ? (p2 = new H(n2, { dir: `row`, justify: `end`, pad: [Z(n2, 3), Z(n2, 4.6), 0, 0] }), p2.add(t3.seal)) : f2.add(t3.seal), Y(t3.text, () => {
      t3.text.text = Cr();
    }, r2);
  } else {
    let e3 = d2.add(new V(n2, { shrink: 1 }, { px: n2.fs(`xs`), weight: 600, color: W.body }, ``));
    Y(e3, () => {
      e3.text = Cr();
    }, r2), d2.add(new dt(n2, { shrink: 0 }, k(`ui.tvh.rank.week`), [k(`ui.tvh.help.cong`, In(F.hall?.settleAt ?? 0))]));
  }
  let m2 = new J(n2, { shrink: 0 }, { size: M.row, variant: `line`, icon: `present`, text: ``, tip: k(`ui.tvh.rank.reward`) }, () => Ar(m2, e2.v));
  if (f2 && X() ? (m2.lay.abs = { r: Z(n2, 31.7), y: Z(n2, 1.5) }, f2.add(m2)) : d2.add(m2), Y(s2, () => {
    u2(i2.sub);
  }, r2), f2) {
    let e3 = X();
    e3 || o2.add(new H(n2, { h: Z(n2, 2) })), o2.add(f2), p2 && o2.add(p2), o2.add(new H(n2, { h: Z(n2, e3 ? 2 : 5.5) }));
  }
  let h2 = o2.add(new H(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, h: 0 }));
  St(h2, () => i2.sub, () => {
    i2.sub === `week` ? wr(e2, h2) : i2.sub === `vuc` ? Er(e2, h2) : h2.add(new gt(n2, {}, { icon: `world`, title: k(`ui.tvh.rank.zone`), hint: k(`ui.tvh.rank.zoneOff`, { vuc: I(e2.v) }) })).act.add(new ut(n2, {}, { text: k(`ui.tvh.rank.cross`), tone: `accent`, icon: `world` }));
  }, r2);
}
var Cr = () => {
  let e2 = F.hall;
  return e2 ? k(`ui.tvh.rank.reset`, { left: Le(Math.max(0, e2.settleAt > L.sec ? e2.settleAt - L.sec : e2.settleAt + 6048e5 - L.sec)) }) : ``;
};
function wr(e2, n2) {
  let r2 = e2.r, i2 = e2.fail, a2 = xr(r2), o2 = M.short, s2 = n2.add(new ht(r2, { grow: 1 }, { rows: 7, avatar: true, retry: () => qr() })), c2 = n2.add(new at(r2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch` } }));
  c2.content.add(new gt(r2, o2 ? { pad: [4, 8] } : {}, { icon: `trophy`, title: k(`ui.tvh.rank.empty`), ...o2 ? { px: [r2.fs(`md`), r2.fs(`md`)] } : {} })).act.add(new J(r2, {}, { size: M.ctl, variant: `line`, icon: `crossed-swords`, text: k(`ui.tvh.nav.war`) }, () => e2.go(`war`)));
  let l2 = n2.add(new at(r2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch`, pad: [4, a2 ? 0 : 6, 4, a2 ? 0 : 2] }, ...a2 ? { gutter: false } : {} })), u2 = a2?.step ?? Math.max(Zt.rh(), st(r2, 44, 44)), d2 = l2.content.add(new it(r2, {}, { size: u2, gap: Zt.gap(), make: (e3) => new Tr(e3, a2), bind: (t2, n3) => t2.bind(n3, e2) }));
  Y(n2, () => {
    let e3 = F.rank;
    if (s2.shown = !e3, c2.shown = !!e3 && !e3.length, l2.shown = !!e3?.length, !e3) return;
    let n3 = e3.reduce((e4, t2, n4) => t2.k ? n4 : e4, -1), r3 = e3.filter((e4) => e4.k).length, i3 = [];
    e3.forEach((t2, a3) => {
      i3.push({ row: t2, i: a3 }), a3 === n3 && n3 < e3.length - 1 && i3.push({ cut: r3 });
    }), t(() => {
      d2.items = i3;
    });
  }, i2), a2 && n2.add(new H(r2, { h: Z(r2, 4) }));
  let f2 = n2.add(new nn(r2, { grow: 0 }, a2 && !X() ? { h: 55 } : {}));
  f2.lead.add(new ot(r2, {}, { name: N.name, sect: N.sect, gender: N.appearance?.gender, realm: N.realm ?? 0, size: M.narrow ? 32 : 38, ring: `realm` }));
  let p2 = gr(f2.value.add(new tn(r2, {})));
  Y(f2, () => {
    let t2 = F.hall;
    if (f2.shown = !!t2 && !!F.rank, !t2) return;
    let n3 = t2.me.pos === 1 ? k(`ui.tvh.rank.first`, { vuc: I(e2.v) }) : t2.me.pos && t2.me.pos <= 50 ? k(`ui.tvh.rank.mine`, { r: t2.me.pos, pts: A(t2.me.pts) }) : k(`ui.tvh.rank.out`, { n: 50, pts: A(t2.me.pts) });
    f2.set({ title: n3, sub: Gn(t2, L.sec, true), ok: !!t2.me.next, pos: t2.me.pos && t2.me.pos <= 50 ? t2.me.pos : void 0 }), p2.set(`stars-stack`, A(t2.me.pts));
  }, i2);
}
var Tr = class extends H {
  tier = ``;
  plate = null;
  line = null;
  extra = null;
  row = null;
  M;
  rule = null;
  constructor(e2, t2) {
    super(e2, { dir: `col`, align: `stretch` }), this.M = t2;
  }
  ruleX() {
    let e2 = this.M.m;
    return 11.6 + Qt().col + 8 + Math.round(e2.av * 1.36) + 8 - 8;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.rule;
    if (i2) {
      let e3 = this.ruleX();
      i2.lay.w = Math.max(0, n2 - e3), i2.lay.abs = { x: e3, y: r2 - 1 }, i2.measure();
    }
    super.arrange(e2, t2, n2, r2);
  }
  bind(e2, t2) {
    let n2 = this.root;
    if (`cut` in e2) {
      if (this.tier !== `cut`) {
        this.tier = `cut`, this.clear(), this.plate = null, this.line = null, this.rule = null;
        let t3 = this.add(new H(n2, { dir: `row`, align: `center`, gap: 10, grow: 1, pad: [0, 12] }));
        t3.add(new B(n2, { h: 2, grow: 1 }, `tv-cut`, { r: U.pill, fill: z.gold400 })), !M.narrow && !M.short ? t3.add(new B(n2, { dir: `row`, align: `center`, pad: [4, 18] }, `tv-cut-pill`, { r: U.pill, fill: [[0, `#f4f9ff`], [1, `#dcebfb`]], drop: [[1, 2, `rgba(31,42,68,0.12)`]] })).add(new V(n2, {}, { px: Ot(n2, 17), weight: 800, color: z.navy800 }, k(`ui.tvh.rank.cut`, { n: e2.cut }))) : t3.add(new V(n2, {}, { px: this.M ? fn(n2, 9.5) : n2.fs(`xs`), weight: 800, color: this.M ? z.navy800 : z.gold900 }, k(`ui.tvh.rank.cut`, { n: e2.cut }))), t3.add(new B(n2, { h: 2, grow: 1 }, `tv-cut`, { r: U.pill, fill: z.gold400 }));
      }
      return;
    }
    let r2 = e2.row, i2 = e2.i + 1, a2 = String(i2 <= 3 ? i2 : `n`);
    if (this.row = r2, a2 !== this.tier) {
      this.tier = a2, this.clear(), this.rule = null;
      let e3 = this.M;
      e3 && !X() && (this.rule = this.add(new B(n2, { abs: { x: 0, y: 0 }, h: 1 }, `tvm-rule`, { r: 0, fill: pr }))), this.plate = this.add(new Zt(n2, e3 ? { grow: 1, pad: [0, X() ? 2 : 14, 0, 3.6] } : { grow: 1 }, i2, e3 ? { plain: true } : {})), this.line = this.plate.add(new en(n2, {}, () => {
        this.row && an(this, this.row.name);
      }, false, e3?.m)), this.line.cell.shown = false, this.extra = this.line.trail.add(new H(n2, { dir: `row`, align: `center`, gap: 6 }));
    }
    this.line.set({ rank: i2, row: { name: r2.name, value: r2.pts, sect: r2.sect, realm: r2.realm, layer: r2.layer, gender: r2.gender }, tab: `power`, selected: false, mine: r2.name === N.name, tie: false, guild: false }), this.line.cell.shown = false;
    let o2 = this.extra;
    o2.clear(), r2.skip ? o2.add(new ut(n2, {}, { text: k(yr[r2.skip]), tone: `muted` })) : r2.k === 1 && M.dev !== `phone` && o2.add(new ut(n2, {}, { text: k(`ui.tvh.rank.cand`), tone: `accent` }));
    let s2 = r2.k ? qt(n2, {}, r2.k, t2.v, M.narrow ? 20 : 26) : null;
    s2 && o2.add(s2), gr(o2.add(new tn(n2, { minW: M.narrow ? 0 : 72, justify: `end` })).set(`stars-stack`, A(r2.pts))), this.plate.c.setAlpha(r2.skip ? 0.55 : 1);
  }
};
function Er(e2, t2) {
  let n2 = e2.r, r2 = e2.fail;
  R(`tinhVucInfo`, {});
  let i2 = t2.add(new at(n2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch`, gap: 6, pad: [4, 6, 4, 2] } }));
  St(i2.content, () => JSON.stringify(F.msg?.vucs ?? null), () => {
    let t3 = F.msg;
    if (!t3) {
      i2.content.add(new ht(n2, {}, { rows: 7, flush: true, retry: () => R(`tinhVucInfo`, {}) }));
      return;
    }
    i2.content.add(new It(n2, {}, { px: n2.fs(`xs`), weight: 500, color: W.sub }, k(`ui.tv.board.order`), 1.3));
    let r3 = i2.content.add(new ft(n2, {}, { flush: true, bold: true, tone: z.gold500 })).rows.add(new H(n2, { dir: `col`, align: `stretch`, gap: Zt.gap() }));
    for (let i3 of kn(t3.vucs, e2.v)) r3.add(new Zt(n2, {}, i3.rank, { mine: i3.v === e2.v })).add(Dr(n2, i3));
  }, r2);
}
function Dr(e2, t2) {
  let n2 = M.narrow, r2 = new H(e2, { dir: `row`, align: `center`, gap: n2 ? 6 : 8, minH: n2 ? 0 : 44, pad: n2 ? [2, 0] : [6, 0], grow: 1, shrink: 1 });
  r2.add(new H(e2, { w: n2 ? 32 : 40, dir: `row`, justify: `center`, align: `center` })).add(new Xt(e2, {}, t2.rank <= 3 ? n2 ? 36 : 46 : n2 ? 26 : 30, t2.rank)), r2.add(kr(e2, t2.v, n2 ? 30 : 36));
  let i2 = r2.add(new H(e2, { dir: `col`, gap: 1, grow: 1, shrink: 1, align: `stretch` }));
  i2.add(new V(e2, {}, { px: e2.fs(`md`), weight: 700, color: W.title }, I(t2.v))), i2.add(new V(e2, {}, { px: e2.fs(`xs`), weight: 500, color: W.sub }, k(`ui.tv.board.people`, { n: A(t2.n7) })));
  let a2 = r2.add(new H(e2, { dir: `col`, align: `end`, gap: 1 }));
  return a2.add(new tn(e2, {})).set(`stars-stack`, A(t2.pts)), a2.add(new V(e2, {}, { px: e2.fs(`xs`), weight: 700, color: W.body }, k(`ui.tv.board.won`, { n: t2.won }))), r2;
}
var Or = (e2) => fe(O(`tv/crest-${e2}`) ? `tv/crest-${e2}` : `tv/crest-none`);
function kr(e2, t2, n2) {
  let r2 = new H(e2, { w: n2 * 1.2, h: n2 });
  r2.add(new Vt(e2, { abs: { x: 0, y: 0 }, w: n2, h: n2 }, Or(t2)));
  let i2 = n2 * 0.4;
  return r2.add(new q(e2, { abs: { x: n2 * 0.6, y: n2 * 0.6 }, w: i2 * 1.5, h: i2 }, (e3, n3, r3, i3) => Ee(e3, t2, 0, 0, r3, i3))).update(t2), r2;
}
function Ar(e2, t2) {
  on(e2.scene, rt(e2), (e3, n2, r2) => {
    let i2 = F.hall?.open;
    mn(e3, { title: k(`ui.tvh.rank.reward`), note: k(`ui.tvh.rank.rewardHead`), cell: 40, tiers: g.map((e4, n3) => ({ title: ``, place: n3, mark: n3 + 1, lead: new Ut(r2, { shrink: 0 }, h(e4, t2), M.narrow ? 20 : 24), sub: i2?.[e4] ? k(`ui.tvh.rank.rewardOpen`, { n: i2[e4] }) : k(`ui.tvh.seatLock`), reward: le[e4] ? { items: [{ id: T, qty: le[e4] }] } : {} })) });
  }, { width: M.narrow ? 340 : 440, place: `side` });
}
var jr = () => M.dev === `phone`, Mr = (e2, t2) => He(t2, e2) ?? (jr() ? t2 * Ue() * e2.tz / 0.81 : t2 * e2.k * e2.tz) * ze(t2), Nr = (e2, t2) => Ve(e2, t2) ?? (jr() ? jt(t2 / ye(), e2) : t2), Pr = `#0f1838`, Fr = `#0b3d8c`, Ir = `#3a5482`, Lr = `#2f3b59`, Rr = `#dfe4ec`, zr = `#f1f5f9`;
function Br(e2, t2) {
  let n2 = e2.r, r2 = jr(), i2 = (e3) => Nr(n2, e3), a2 = (e3) => Mr(n2, e3), o2 = c.tinhHuy?.icon ?? `tinh-huy`, s2 = t2.add(new at(n2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch`, pad: M.short ? [6, 10, 6, 10] : [12, 14, 10, 14] } })).content, l2 = () => k(`ui.tv.card.rule.8`, { w: E.win, dr: E.draw, l: E.lose, k: 30, cap: 10 });
  s2.add(hr(n2, k(r2 ? `ui.tvh.nav.shop` : `ui.tvh.shop.name`), () => r2 ? [l2()] : [k(`ui.tvh.shop.sub`), l2()], true));
  let u2 = (e3) => s2.add(new H(n2, { dir: `col`, align: `stretch`, pad: e3 })).add(new B(n2, { h: i2(1.5) }, `tvs-hair`, { r: 0, fill: Rr })), d2 = (e3, t3) => {
    let o3 = s2.add(new H(n2, { dir: `row`, align: `center`, gap: i2(r2 ? 8 : 9), pad: t3 }));
    o3.add(xt(n2, Math.round(i2(r2 ? 12 : 14)))), o3.add(new V(n2, { shrink: 1 }, { px: a2(r2 ? 15.5 : 22), weight: 800, color: r2 ? Pr : Fr }, e3));
  }, f2 = (t3) => Y(t3, () => {
    t3.text = A(he(T));
  }, e2.fail);
  if (r2) {
    d2(k(`ui.tvh.shop.name`), [i2(12), 0, i2(10), i2(5)]);
    let e3 = s2.add(new B(n2, { dir: `row`, align: `center`, gap: i2(18), pad: [i2(8), i2(10), i2(8), i2(22)], minH: i2(93) }, `tvs-shelf`, { r: i2(11), fill: zr }));
    e3.add(new G(n2, Math.round(i2(78)), `tv-quay`)), e3.add(new K(n2, { shrink: 1 }, { px: a2(13), weight: 500, color: Pr }, 1.38, 0, k(`ui.tvh.shop.sub`))).setWrap(i2(216)), u2([i2(13), i2(2), i2(9), i2(2)]), d2(k(`ui.tvh.shop.have`), [0, 0, i2(10), i2(5)]);
    let t3 = s2.add(new H(n2, { dir: `row`, align: `center`, pad: [0, 0, 0, i2(12)] }));
    t3.add(new G(n2, Math.round(i2(40)), o2)), t3.add(new H(n2, { w: i2(15), shrink: 0 })), f2(t3.add(new V(n2, { w: i2(46), shrink: 0 }, { px: a2(32), weight: 900, color: Pr }, ``))), t3.add(new K(n2, { shrink: 1 }, { px: a2(13), weight: 500, color: W.sub }, 1.3, 0, k(`ui.tvh.shop.keep`))).setWrap(i2(212)), u2([i2(18), i2(2), i2(9), i2(2)]);
  } else {
    let e3 = s2.add(new H(n2, { dir: `row`, align: `center`, pad: [i2(20), 0, 0, i2(14)] }));
    e3.add(new G(n2, i2(80), o2));
    let t3 = e3.add(new H(n2, { dir: `col`, align: `start`, w: i2(164), pad: [0, 0, 0, i2(15)] })), r3 = t3.add(new V(n2, {}, { px: a2(20), weight: 800, color: Pr }, Ae.item(T)));
    r3.measure(), Xe(r3, a2(20), i2(146), 0.72), f2(t3.add(new V(n2, {}, { px: a2(46), weight: 900, color: Pr }, ``))), e3.add(new B(n2, { w: i2(1.5), h: i2(62), shrink: 0 }, `tvs-vbar`, { r: 0, fill: Rr })), e3.add(new H(n2, { w: i2(27), shrink: 0 })), e3.add(new K(n2, { shrink: 1 }, { px: a2(19.5), weight: 500, color: Pr }, 1.3, 0, k(`ui.tvh.shop.keep`))).setWrap(i2(380)), u2([i2(20), i2(22), i2(10), i2(13)]);
  }
  d2(k(`ui.tvh.shop.ways`), r2 ? [0, 0, i2(4), i2(5)] : [0, 0, i2(4), i2(15)]), [[`crossed-swords`, k(`ui.tvh.shop.wayWar`), k(`ui.tvh.shop.wayWarSub`, { time: j(Q(L.sec).c.startsAt) }), () => e2.go(`war`)], [`trophy`, k(`ui.tvh.shop.wayWeek`), k(`ui.tvh.shop.wayWeekSub`), () => e2.go(`rank`, { sub: `week` })]].forEach(([e3, t3, o3, c2], l3) => {
    l3 && u2(r2 ? [i2(2), i2(7), i2(2), i2(7)] : [i2(2), i2(22), i2(2), i2(13)]);
    let d3 = s2.add(new H(n2, { dir: `row`, align: `center`, gap: i2(r2 ? 13 : 18), pad: r2 ? [i2(6), i2(6), i2(6), i2(7)] : [i2(8), i2(50), i2(8), i2(28)] }));
    d3.add(new G(n2, Math.round(i2(r2 ? 34 : 62)), e3));
    let f3 = d3.add(new H(n2, { dir: `col`, align: `start`, gap: i2(r2 ? 3 : 4), grow: 1, shrink: 1, w: 0 }));
    f3.add(new V(n2, { shrink: 1 }, { px: a2(r2 ? 14.5 : 21), weight: 800, color: Pr }, t3)), f3.add(new V(n2, { shrink: 1 }, { px: a2(r2 ? 13 : 18.5), weight: 500, color: Lr }, o3)), d3.add(new V(n2, { shrink: 0 }, { px: a2(r2 ? 22 : 30), weight: 800, color: Ir }, `›`)), d3.onTap(c2);
  });
}
var $ = ge(() => ({ nav: `over`, sub: `week`, filter: null, sort: `cong`, q: ``, page: 0 })), Vr = () => $.filter ?? ((F.hall?.online ?? 0) > 1 ? `on` : `all`);
function Hr() {
  let e2 = $.nav;
  return e2 === `mem` ? { tab: `mem`, page: $.page, sort: $.sort, filter: Vr(), ...$.q.trim() ? { q: $.q.trim() } : {} } : { tab: e2 === `rank` ? `rank` : `over` };
}
var Ur = 1e3, Wr = 0, Gr = null, Kr = null;
function qr(e2 = Hr()) {
  if (Kr = e2, Gr) return;
  let t2 = Wr + Ur - Date.now();
  t2 <= 0 ? Jr() : Gr = setTimeout(Jr, t2);
}
function Jr() {
  Gr = null;
  let e2 = Kr;
  Kr = null, e2 && (Wr = Date.now(), R(`tinhVucHall`, e2));
}
var Yr = (e2) => M.narrow && !M.short || e2.inner() <= 560, Xr = { over: `tinh-dien`, war: `crossed-swords`, mem: `three-friends`, rank: `trophy`, shop: `tv-quay` }, Zr = { over: Jn, war: or, mem: vr, rank: Sr, shop: Br };
function Qr(e2, n2, r2, i2, a2) {
  let o2 = e2.root, s2 = $, c2 = (t2) => e2.crash(t2);
  a2 && (s2.nav = `over`), R(`tinhVucInfo`, {});
  let l2 = Yr(e2), u2 = n2.add(new ln(o2, { dir: l2 ? `col` : `row`, align: `stretch`, gap: l2 ? 6 : 0 }, () => e2.bodyMax()));
  a2 && !Fe() && (u2.c.setAlpha(0), o2.scene.tweens.add({ targets: u2.c, alpha: 1, duration: 200 })), Y(u2, () => {
    let e3 = Ce.tinhVucTab;
    e3 && t(() => {
      s2.nav = e3, Ce.tinhVucTab = null;
    });
  }, c2);
  let d2 = [`over`, `war`, `mem`, `rank`, `shop`].map((e3) => [e3, k(`ui.tvh.nav.${e3}`), Xr[e3]]), f2 = u2.add(new H(o2, l2 ? { dir: `col`, align: `stretch`, pad: [8, 8, 0, 8] } : { dir: `col`, align: `stretch`, pad: M.short ? [8, 0, 8, 8] : [12, 0, 12, 12], shrink: 0 })), p2 = () => {
    let e3 = Q(L.sec).act;
    return e3 === `sign` || e3 === `late`;
  }, m2 = f2.add(new Yt(o2, {}, { items: d2, value: s2.nav, row: l2, dot: (e3) => e3 === `war` && p2() }, (e3) => {
    s2.nav = e3;
  })), h2 = ``;
  Y(m2, () => {
    m2.value = s2.nav;
    let e3 = `${s2.nav}|${p2()}`;
    e3 !== h2 && (h2 = e3, t(() => m2.refresh()));
  }, c2);
  let g2 = u2.add(new H(o2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })), _2 = { w: e2, r: o2, v: i2, fail: c2, go: (e3, t2) => {
    t2?.filter && (s2.filter = t2.filter, s2.page = 0), t2?.sub && (s2.sub = t2.sub), s2.nav = e3;
  } }, v2 = true;
  St(g2, () => s2.nav, () => {
    Zr[s2.nav](_2, g2), !v2 && !Fe() && (g2.c.setAlpha(0.35), o2.scene.tweens.add({ targets: g2.c, alpha: 1, duration: 180 })), v2 = false;
  }, c2);
  let y2 = ``;
  Y(u2, () => {
    let e3 = Hr(), n3 = JSON.stringify(e3);
    if (n3 !== y2) {
      let r3 = !!y2;
      y2 = n3, r3 && t(() => qr(e3));
    }
  }, c2), ei(e2, r2, u2, c2);
}
var $r = (e2) => {
  let t2 = Q(e2);
  return t2.act === `loading` && t2.c.phase === `idle` ? `idle` : t2.act;
};
function ei(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = $, o2 = c[T], s2 = M.short, l2 = M.narrow && !s2;
  l2 && Object.assign(t2.lay, { dir: `col`, align: `stretch`, gap: 2 });
  let u2 = l2 ? t2.add(new H(i2, { dir: `row`, align: `center`, gap: 6 })) : t2, d2 = u2.add(new wt(i2, { shrink: 0 }, { glyph: o2?.icon ?? `tinh-huy`, label: Ae.item(T), amount: he(T), flat: s2 }));
  u2.add(new Tt(i2, { shrink: 0 }, Ae.item(T), [[o2?.icon ?? `tinh-huy`, k(`ui.tvh.shop.earn`)]])), Y(d2, () => {
    d2.amount = he(T);
  }, r2);
  let f2 = l2 ? t2.add(new zt(i2, {}, { gap: 8, rowGap: 2, endLast: true })) : t2, p2 = f2.add(new It(i2, { grow: 1, shrink: 1 }, { px: i2.fs(`xs`), weight: 500, color: W.body }, ``)), m2 = f2.add(new H(i2, { dir: `row`, align: `center`, shrink: 0 })), h2 = new Ie();
  n2.c.once(`destroy`, () => h2.done());
  let g2 = () => {
    let e3 = Pe();
    h2.run(() => R(`tinhVucSign`, {}), { until: () => e3() || !!F.msg?.signed });
  }, _2 = null, v2 = null;
  St(m2, () => `${$r(L.sec)}|${a2.nav}`, () => {
    let e3 = $r(L.sec), t3 = a2.nav === `shop`;
    _2 = null, v2 = null, (e3 === `sign` || e3 === `late` || e3 === `rejoin`) && a2.nav !== `war` && a2.nav !== `over` ? _2 = m2.add(new J(i2, {}, { size: M.ctl, variant: `gold`, icon: `crossed-swords`, text: k(e3 === `sign` ? `ui.tv.signup` : e3 === `late` ? `ui.tv.card.joinLive` : `ui.tv.card.rejoin`) }, g2)) : !t3 && (a2.nav !== `war` || e3 !== `idle`) && (e3 === `idle` || e3 === `signed` || e3 === `used`) && (v2 = m2.add(new vt(i2, {}, { size: M.ctl, icon: `hourglass`, text: ``, ready: () => false }, () => {
    })));
  }, r2), Y(t2, () => {
    let e3 = L.sec, t3 = { ...Q(e3), act: $r(e3) }, n3 = (t4) => Oe(Math.max(0, Math.ceil((t4 - e3) / 1e3))), r3 = a2.nav === `war` && (!l2 || t3.act === `idle` || t3.act === `used` || t3.act === `signed`);
    p2.text = r3 ? `` : t3.act === `idle` ? k(`ui.tvh.foot.next`, { time: j(t3.c.startsAt) }) : t3.act === `sign` ? k(`ui.tv.card.stSignup`, { left: n3(t3.c.startsAt) }) : t3.act === `inMatch` || t3.act === `late` || t3.act === `rejoin` ? k(`ui.tvh.foot.live`, { left: n3(t3.c.endsAt) }) : t3.act === `used` ? k(`ui.tv.card.stUsed`, { time: t3.tomorrow }) : ``, p2.shown = !!p2.text, v2?.btn.set({ text: t3.act === `signed` ? k(`ui.tv.card.stSigned`, { left: n3(t3.c.startsAt) }) : t3.act === `used` ? k(`ui.tvh.nextTomorrow`, { time: t3.tomorrow }) : k(`ui.tv.card.signAt`, { time: t3.signAt }) }), _2?.set({ busy: h2.on });
  }, r2);
}
var ti = (e2) => {
  let t2 = P();
  return e2 && t2 ? k(`ui.win.tinhVucHall`, { vuc: I(t2) }) : k(`ui.tv.pickTitle`);
}, ni = { id: `tinhVuc`, title: () => ti(!!P()), icon: `tinh-vuc`, width: 920, bleed: true, phoneFrame: 634, make: gi, get tall() {
  return M.dev === `tablet`;
}, get maxHeight() {
  return M.dev === `tablet` ? 760 : void 0;
} }, ri = w / 864e5, ii = [`thienKhu`, `thienTuyen`, `dongMinh`, `thienQuyen`, `ngocHanh`, `khaiDuong`, `daoQuang`], ai = [[2, 8], [6, 72], [40, 62], [42, 0], [64, 30], [80, 62], [100, 100]], oi = [[0, 5], [3, 95], [28, 85], [30, 0], [52, 45], [74, 60], [100, 75]], si = [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]], ci = () => !M.narrow && M.dev !== `tablet`, li = () => M.narrow && !M.short, ui = () => ci() || li() || M.short, di = { ok: W.body, bad: W.down, warn: W.warn, mute: W.sub }, fi = (e2) => F.msg?.wk ?? se(N, y(e2)), pi = () => [k(`ui.tv.pick.help.1`), k(`ui.tv.pick.help.2`), k(`ui.tv.pick.help.5`)];
function mi(e2, t2, n2, r2) {
  let i2 = Math.round(n2 * 2 / 3), a2 = new q(e2, { ...r2 ? { abs: r2 } : {}, w: n2, h: i2 }, (e3, n3, r3, i3) => {
    e3.save(), e3.shadowColor = Ge(0.35), e3.shadowOffsetY = n3, e3.shadowBlur = 2 * n3, e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(-1.5 * n3, -1.5 * n3, r3 + 3 * n3, i3 + 3 * n3, Math.min(r3, i3) * 0.12 + 1.5 * n3), e3.fill(), e3.restore(), Ee(e3, t2, 0, 0, r3, i3);
  }, 4);
  return a2.update(t2), a2;
}
function hi(e2, t2, n2) {
  let r2 = new H(e2, { w: n2, h: n2 });
  return r2.add(new yi(e2, n2, t2)), r2.add(mi(e2, t2, Math.round(n2 * 0.46), { x: Math.round(n2 * 0.62), y: Math.round(n2 * 0.7) })), r2;
}
function gi(e2) {
  let t2 = e2.root, n2 = (t3) => e2.crash(t3), r2 = () => Te() && F.msg?.on !== false;
  e2.onOpen(() => {
    R(`tinhVucInfo`, {}), P() && !xe() && ($.page = 0, qr());
  }, 3e4);
  let i2 = e2.body.content.add(new H(t2, { dir: `col`, align: `stretch` })), a2 = e2.foot.add(new H(t2, { dir: `row`, align: `center`, gap: 8, grow: 1 })), o2 = 0, s2 = false, c2 = { pressed: () => {
    o2 = 1 / 0;
  }, joined: () => {
    o2 = Date.now() + 1200, s2 = true;
  }, toWar: () => {
    Ce.tinhVucTab = `war`, o2 = 0;
  } }, l2 = () => (L.sec, Date.now() >= o2), u2 = () => r2() ? xe() ? `cross` : P() && l2() ? `hall` : `pick` : `off`;
  e2.bindTitle(() => ti(u2() === `hall`)), St(i2, u2, () => {
    let n3 = u2();
    if (a2.clear(), a2.shown = n3 === `hall`, n3 === `hall`) {
      let t3 = s2;
      s2 = false, Qr(e2, i2, a2, P(), t3), t3 && qr();
    } else if (n3 === `pick`) _i(e2, i2, c2);
    else if (n3 === `cross`) {
      let n4 = i2.add(new gt(t2, {}, { icon: `tinh-vuc`, title: k(`ui.tvh.cross`) }));
      n4.act.add(new J(t2, {}, { size: M.ctl, variant: `gold`, text: k(`ui.tvh.home`) }, () => Se())), n4.act.add(new J(t2, {}, { size: M.ctl, variant: `line`, text: k(`ui.win.close`) }, () => e2.close()));
    } else {
      let n4 = i2.add(new dn(t2, { art: `art/tinh-dien`, fy: 0.62, fx: 0.12, icon: `tinh-vuc`, lock: true, kicker: k(`ui.tl.lock.kicker`), name: k(`ui.win.tinhVuc`), sub: k(`ui.tv.pick.off`), extra: { cap: k(`ui.tv.off.what`), build: (e3, t3) => {
        for (let [n5, r3] of [[`tinh-vuc`, `ui.tv.pick.help.1`], [`crossed-swords`, `ui.tv.pick.help.5`]]) {
          let i3 = e3.add(new H(t3, { dir: `row`, align: `start`, gap: 8 }));
          i3.add(new G(t3, Ye(M.narrow ? 18 : 22), n5)), i3.add(new It(t3, { grow: 1, shrink: 1 }, { px: t3.fs(`md`), weight: 500, color: W.body }, k(r3)));
        }
      } }, acts: (t3, n5) => {
        t3.add(new J(n5, {}, { size: M.ctl, text: k(`ui.win.close`) }, () => e2.close()));
      } }, { width: () => e2.inner() - (M.narrow ? 8 : 24), minH: () => M.narrow ? 0 : Math.min(680, e2.roomBelow(n4) - 8) }));
    }
  }, n2);
}
function _i(e2, n2, r2) {
  let i2 = e2.root, a2 = M.narrow && !M.short ? `stack` : `side`, o2 = P() ?? F.msg?.suggest ?? null, s2 = false, c2 = null, l2 = n2.add(new bi(i2, a2, { width: () => e2.inner(), cap: a2 === `side` && M.dev !== `tablet` ? 460 : 1 / 0, max: () => e2.bodyMax(l2), footPad: () => e2.foot.lay.pad }, (e3) => ne2(e3))), u2 = l2.foot, d2 = (t2) => e2.crash(t2), f2 = (e3) => Y(l2, e3, d2), p2 = new Ie();
  l2.c.once(gn.GameObjects.Events.DESTROY, () => p2.done());
  let m2 = li() ? u2.add(new H(i2, { dir: `row`, align: `center`, gap: 6 })) : u2;
  li() && (u2.lay.dir = `col`, u2.lay.align = `stretch`), m2.add(new (ui() ? Tt : dt)(i2, { shrink: 0 }, k(`ui.tv.pickTitle`), pi())), m2.add(new It(i2, { grow: 1, shrink: 1 }, cn(i2.fs(`xs`), 700), k(`ui.tv.pick.lockRule`)));
  let h2 = u2.add(new J(i2, { shrink: 0 }, { size: M.short ? M.ctl : `lg`, variant: `gold`, text: ``, ...M.short && { dims: { h: 36 }, px: Nt(i2, 14) } })), g2 = (e3) => {
    $e(), r2.pressed(), p2.run(() => R(`tinhVucPick`, { v: e3 }), { until: () => P() === e3 });
  }, v2 = (e3) => {
    let t2 = l2.panelBody, n3 = t2 ? { ...rt(t2), h: 0 } : rt(h2);
    ct(i2.scene, n3, (t3, n4, r3) => {
      let a3 = lt(i2.scene, 300) - 28, o3 = a3 - 22 - 56 - 12;
      t3.lay.gap = 8;
      let { head: s3, col: c3, title: l3 } = Pt(t3, r3, a3, {}, k(`ui.tv.pick.joinAsk`, { vuc: I(e3) }));
      s3.detach(c3), s3.add(hi(r3, e3, 56)), s3.add(c3), bt(l3, o3), c3.add(Mt(r3, o3, k(`ui.tv.pick.joinAlly`, { vuc: I(e3) }), W.body)), c3.add(Mt(r3, o3, k(`ui.tv.pick.lockRule`), W.warn, { weight: 700 })), Ft(n4, r3, void 0, () => $e()).acts.add(new J(r3, {}, { size: M.ctl, variant: `gold`, text: k(`ui.tv.pick.joinGo`) }, () => g2(e3)));
    }, { width: 300, place: t2 ? `down` : `center` });
  }, y2 = () => r2.toWar();
  function b2(e3) {
    let t2 = P(), n3 = je(N);
    if (n3 < re) {
      let e4 = Ae.level(re);
      return { text: k(`ui.tv.pick.needRealm`, { realm: e4 }), why: k(`ui.tv.pick.needRealmTip`, { realm: e4, mine: Ae.level(n3) }) };
    }
    return e3 ? t2 ? e3 === t2 ? { text: k(`ui.tv.pick.goWar`), icon: `crossed-swords`, run: y2 } : { text: k(`ui.tv.pick.lockBtn`), why: k(`ui.tv.pick.lockLine`, { vuc: I(t2) }) } : { text: k(`ui.tv.pick.join`, { vuc: I(e3) }), icon: `sparkles`, run: () => v2(e3) } : { text: k(`ui.tv.pick.tapStar`), why: k(`ui.tv.pick.hint`) };
  }
  function x2(e3) {
    let t2 = F.msg, n3 = P(), r3 = N.tinhVuc, i3 = L.sec, a3 = e3 ? t2?.vucs.find((t3) => t3.v === e3) : void 0, o3 = Math.max(0, ...(t2?.vucs ?? []).map((e4) => e4.n7)), s3 = { v: e3, badge: S2(e3), load: !t2, n7: a3?.n7 ?? 0, share: o3 ? (a3?.n7 ?? 0) / o3 : 0, won: a3?.won ?? 0, merit: a3?.pts ?? 0, lines: [], few: [], about: [], stamp: !!e3 && c2 === e3 && n3 === e3 };
    if (!e3) return s3;
    let l3 = (e4, t3, n4) => s3.lines.push({ icon: e4, text: t3, tone: n4 });
    if (!n3 || !r3) {
      let n4 = t2 && o3 > 0 ? t2.vucs.filter((e4) => e4.n7 < o3).sort((e4, t3) => e4.n7 - t3.n7).slice(0, 2).map((e4) => e4.v) : [];
      return n4.includes(e3) || (s3.few = n4), l3(`sands-of-time`, k(`ui.tv.pick.trial`, { d: ri }), `mute`), s3;
    }
    return e3 === n3 ? (l3(`flag-objective`, k(`ui.tv.pick.since`, { date: me(r3.at) }), `ok`), fi(i3) > 0 && l3(`podium-winner`, k(`ui.tv.pick.myMerit`, { n: A(fi(i3)) }), `mute`), _(N, i3) ? l3(`sands-of-time`, k(`ui.tv.pick.trialLeft`, { left: Le(r3.at + w - i3) }), `mute`) : D(N) > i3 && l3(`sparkles`, k(`ui.tv.pick.buffLeft`, { left: Le(D(N) - i3) }), `ok`), s3) : (l3(`cancel`, k(`ui.tv.pick.lockLine`, { vuc: I(n3) }), `bad`), s3);
  }
  function S2(e3) {
    let t2 = P();
    return e3 ? t2 ? e3 === t2 ? `mine` : `` : e3 === F.msg?.suggest ? `suggest` : `` : ``;
  }
  let C2 = null, ee2 = ``, te2 = (e3) => {
    let t2 = l2.board.stars.get(e3);
    if (!t2) return;
    let n3 = x2(e3);
    ee2 = JSON.stringify(n3), C2 = on(i2.scene, rt(t2), (e4, t3, r3, i3) => vi(e4, r3, i3, n3, ne2), { place: `side`, width: 320 });
  };
  function ne2(e3) {
    s2 = true, tt() && tt() !== C2 && $e(), o2 = e3, E2(), a2 === `wide` && te2(e3);
  }
  let ie2 = ``, T2 = ``, ae2 = null;
  function E2() {
    !s2 && !o2 && !P() && F.msg && (o2 = F.msg.suggest);
    for (let [e4, t3] of l2.board.stars) t3.selected = e4 === o2, t3.badge = S2(e4);
    let e3 = x2(o2), t2 = JSON.stringify(e3);
    if (l2.panelBody && t2 !== ie2) {
      let n4 = l2.panelBody.content, r4 = !ie2, a3 = o2 !== ae2;
      ie2 = t2, ae2 = o2, n4.clear(), vi(n4, i2, l2.detailW(), e3, ne2), l2.panelBody.keyed(o2), !r4 && a3 && !Fe() && (n4.c.setAlpha(0.35), i2.scene.tweens.add({ targets: n4.c, alpha: 1, duration: 180 }));
    }
    C2 && tt() === C2 && o2 && JSON.stringify(x2(o2)) !== ee2 && te2(o2);
    let n3 = b2(o2), r3 = JSON.stringify([n3.text, n3.icon, n3.why, !!n3.run]);
    r3 !== T2 && (T2 = r3, h2.set({ text: n3.text, icon: n3.icon ?? ``, disabled: !n3.run, reason: n3.why ?? `` }), h2.press(n3.run ?? (() => {
    })));
  }
  f2(() => {
    JSON.stringify(F.msg), JSON.stringify(N.tinhVuc), Ne.wallet.ngoc, N.realm, N.layer, L.sec, t(E2);
  }), f2(() => {
    let e3 = p2.on;
    t(() => h2.set({ busy: e3 }));
  });
  let oe2 = P();
  f2(() => {
    let e3 = P();
    t(() => {
      if (!e3 || e3 === oe2) {
        oe2 = e3;
        return;
      }
      let t2 = !oe2;
      oe2 = e3, o2 = e3, s2 = true, t2 && (c2 = e3, r2.joined()), E2();
      let n3 = l2.board.stars.get(e3);
      n3 && Jt(n3.crest, n3.d, n3.d, { color: De(e3), ...t2 ? { flash: { box: [-0.35, -0.35, -0.35, -0.35], mixW: 85, ms: 150, shape: `std` } } : {}, wave: { x: 0, y: 0, w: 1, border: 3, ms: 600 } });
    });
  });
}
function vi(e2, t2, n2, r2, i2) {
  e2.lay.gap = 12;
  let a2 = M.narrow, o2 = r2.v;
  if (!o2) {
    let r3 = e2.add(new H(t2, { dir: `col`, align: `center`, gap: 8, pad: [12, 0] }));
    O(`tv/crest-none`) && r3.add(new yi(t2, a2 ? 48 : 64, `none`)), r3.add(Mt(t2, n2, k(`ui.tv.pick.hint`), W.body, { px: t2.fs(`sm`), weight: 700 })).style({ align: `center` });
    return;
  }
  let s2 = a2 ? 44 : ci() ? 64 : 56, c2 = e2.add(new H(t2, { dir: `row`, align: `center`, gap: 10 }));
  c2.add(hi(t2, o2, s2));
  let l2 = c2.add(new H(t2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }));
  ui() && l2.add(new V(t2, {}, { px: t2.fs(`xs`), weight: 700, color: z.sky700 }, k(`ui.win.tinhVuc`))), l2.add(new K(t2, {}, { px: t2.fs(M.short ? `lg` : `xl`), weight: 800, color: W.title }, 1.2, 2, I(o2))).setWrap(n2 - s2 - 10 - (r2.stamp ? 70 : 0));
  let u2 = l2.add(new Rt(t2, {}, 6, 2)), d2 = we(o2);
  if (d2 && u2.add(new K(t2, {}, { px: t2.fs(`xs`), weight: 700, color: W.sub }, 1.3, 1, d2)), r2.badge && u2.add(new Et(t2, {}, `gold`, k(r2.badge === `mine` ? `ui.tv.pick.mine` : `ui.tv.pick.suggestWhy`))), r2.stamp && c2.add(new At(t2, { shrink: 0 }, k(`ui.tv.pick.joined`), `xs`)), r2.load) e2.add(new ht(t2, {}, { rows: 2, retry: () => R(`tinhVucInfo`, {}) }));
  else {
    let n3 = e2.add(new H(t2, { dir: `col`, align: `stretch`, gap: 6 })), i3 = (e3, r3, i4) => {
      if (ui()) {
        let a4 = n3.add(new H(t2, { dir: `row`, align: `center`, gap: 10, pad: [2, 0] }));
        a4.add(new G(t2, M.short ? 20 : li() ? Math.round(jt(26, t2)) : 34, e3)), i4 !== void 0 && a4.add(new V(t2, { shrink: 0 }, { px: t2.fs(`lg`), weight: 900, color: W.title }, A(i4))), a4.add(new It(t2, { grow: 1, shrink: 1 }, { px: t2.fs(i4 !== void 0 || M.short ? `xs` : `sm`), weight: 700, color: W.body }, r3));
        return;
      }
      let a3 = n3.add(new H(t2, { dir: `row`, align: `start`, gap: 6 }));
      a3.add(new G(t2, Ye(16), e3)), a3.add(new It(t2, { grow: 1, shrink: 1 }, { px: t2.fs(`sm`), weight: 700, color: W.title }, r3)), i4 !== void 0 && a3.add(new V(t2, { shrink: 0 }, { px: t2.fs(`sm`), weight: 800, color: W.title }, A(i4)));
    };
    if (i3(`three-friends`, k(`ui.tv.pick.fighters`), r2.n7), ui()) {
      let e3 = n3.add(new Gt(t2, {}, 12, [z.jade400, z.jade600]));
      e3.value = r2.share;
    } else {
      let e3 = n3.add(new Wt(t2, {}, `tv`, 6));
      e3.value = r2.share;
    }
    i3(`trophy`, r2.won ? k(`ui.tv.pick.weekWins`, { n: A(r2.won) }) : k(`ui.tv.pick.weekNone`)), i3(`podium-winner`, k(`ui.tv.pick.merit`), r2.merit);
  }
  if (r2.few.length) {
    let n3 = e2.add(new H(t2, { dir: `col`, align: `stretch`, gap: 4 }));
    n3.add(new K(t2, {}, { px: t2.fs(`xs`), weight: 700, color: W.body }, 1.3, 1, k(`ui.tv.pick.few`)));
    let o3 = n3.add(new Rt(t2, {}, 12, 4));
    for (let e3 of r2.few) {
      let n4 = o3.add(new H(t2, { dir: `row`, align: `center`, gap: 5, pad: [2, 4] }));
      n4.add(new yi(t2, a2 ? 26 : 30, e3)), n4.add(new K(t2, {}, { px: t2.fs(`xs`), weight: 700, color: z.navy800 }, 1.3, 1, I(e3))), n4.onTap(() => i2(e3));
    }
  }
  if (r2.lines.length) {
    let n3 = e2.add(new H(t2, { dir: `col`, align: `stretch`, gap: 5 }));
    for (let e3 of r2.lines) {
      let r3 = n3.add(new H(t2, { dir: `row`, align: `start`, gap: 6 }));
      r3.add(new G(t2, Ye(15), e3.icon)), r3.add(new It(t2, { grow: 1, shrink: 1 }, { px: t2.fs(`xs`), weight: e3.tone === `mute` ? 500 : 700, color: di[e3.tone] }, e3.text));
    }
  }
  if (r2.about.length) {
    let n3 = e2.add(new H(t2, { dir: `col`, align: `stretch`, gap: 5, pad: [4, 0, 0, 0] }));
    for (let e3 of r2.about) {
      let r3 = n3.add(new H(t2, { dir: `row`, align: `start`, gap: 6 }));
      r3.add(new G(t2, Ye(15), e3.icon)), r3.add(new It(t2, { grow: 1, shrink: 1 }, { px: t2.fs(`xs`), weight: 500, color: W.body }, e3.text));
    }
  }
}
var yi = class extends q {
  im = null;
  constructor(e2, t2, n2) {
    super(e2, { w: t2, h: t2 }, (e3, t3, n3, r2) => {
      let i2 = this.im;
      if (!i2) return;
      let a2 = Math.min(n3 / i2.width, r2 / i2.height);
      e3.drawImage(i2, (n3 - i2.width * a2) / 2, (r2 - i2.height * a2) / 2, i2.width * a2, i2.height * a2);
    }), this.blank = true, be(fe(`tv/crest-${n2}`), (e3) => {
      this.c.active && (this.im = e3, this.blank = false, this.update(n2));
    });
  }
}, bi = class extends H {
  board;
  panelBody;
  foot;
  art;
  ask;
  panel;
  mode;
  o;
  constructor(e2, t2, n2, r2) {
    super(e2, {}), this.mode = t2, this.o = n2;
    let i2 = t2 === `stack`;
    if (this.art = this.add(new nt(e2, { abs: { x: 0, y: 0 } }, O(`art/tinh-do`) ? de(`art/tinh-do`) : ``, { focus: [0.5, 0.45] })), this.ask = t2 === `wide` ? null : this.add(new K(e2, { abs: { x: 0, y: 0 } }, cn(e2.fs(`md`), 700), 1.25, 2, k(`ui.tv.pick.ask`))), this.board = this.add(new Ci(e2, t2 === `wide`, r2)), this.board.lay.abs = { x: 0, y: 0 }, this.foot = this.add(new H(e2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: 8 })), t2 === `wide`) {
      this.panel = null, this.panelBody = null;
      return;
    }
    this.panel = this.add(new B(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch` }, ui() ? `tv-panel-mist` : `tv-panel`, ui() ? Si : Be.hud)), this.panelBody = this.panel.add(new at(e2, { grow: 1, shrink: 1, ...!i2 && { h: 0 } }, { content: { dir: `col`, align: `stretch`, gap: 12, pad: M.narrow ? 10 : 14 } }));
  }
  pad() {
    return this.mode === `wide` ? 8 : M.narrow ? 10 : 16;
  }
  panelW(e2) {
    return this.mode === `stack` ? e2 - 2 * this.pad() : M.short ? Math.round(e2 * 0.42) : M.dev === `tablet` ? Math.min(300, Math.round(e2 * 0.4)) : 340;
  }
  detailW() {
    return this.panelW(this.o.width()) - 2 * (M.narrow ? 10 : 14);
  }
  footH(e2) {
    let [t2, n2, r2, i2] = this.o.footPad();
    return this.foot.lay.w = e2 - n2 - i2, this.foot.lay.h = void 0, this.foot.measure(), this.foot.mh + t2 + r2;
  }
  intrinsic() {
    let e2 = this.o.width(), t2 = this.footH(e2);
    return this.mode !== `stack` || !this.panel ? [e2, Math.min(this.o.cap + t2, this.o.max())] : (this.panel.lay.w = this.panelW(e2), this.panelBody.hintW = this.panel.lay.w, this.panel.measure(), [e2, Math.min(Math.round(e2 * 0.95) + this.panel.mh + this.pad() + t2, this.o.max())]);
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.pad(), a2 = (e3, t3, n3, r3, i3) => {
      e3.lay.w = r3, e3.lay.h = i3, e3.measure(), e3.arrange(t3, n3, r3, i3);
    };
    a2(this.art, 0, 0, n2, r2);
    let o2 = this.o.footPad(), s2 = r2 - this.footH(n2);
    this.foot.arrange(o2[3], s2 + o2[0], this.foot.lay.w, this.foot.mh);
    let c2 = this.panel ? this.panelW(n2) : 0, l2 = this.mode === `side` ? n2 - c2 - 3 * i2 : n2 - 2 * i2, u2 = this.mode === `wide` ? 4 : i2;
    this.ask && (this.ask.setWrap(l2), this.ask.measure(), this.ask.arrange(i2, i2 - 4, this.ask.mw, this.ask.mh), u2 = i2 - 4 + this.ask.mh + 4), this.mode === `stack` && this.panel && (this.panel.lay.w = c2, this.panel.lay.h = void 0, this.panel.measure());
    let d2 = this.mode === `stack` && this.panel ? Math.max(Math.min(Math.round(n2 * 0.7), s2 * 0.7), s2 - i2 - this.panel.mh) : s2;
    if (a2(this.board, i2, u2, l2, d2 - u2 - (this.mode === `wide` ? 4 : this.mode === `stack` ? i2 : 0)), this.panel) {
      if (this.mode === `side`) {
        a2(this.panel, n2 - i2 - c2, i2, c2, s2 - 2 * i2 + o2[0]);
        let e3 = this.panel.h - this.panelBody.h + this.panelBody.content.mh;
        e3 < this.panel.h && a2(this.panel, n2 - i2 - c2, i2, c2, e3);
      } else this.panel.arrange(i2, d2, c2, s2 - d2);
    }
  }
}, xi = { r: U.lg, fill: [[0, `#fffbe8`], [1, z.gold200]], inset: [[1.5, `rgba(255,255,255,0.8)`]], lip: [2, z.gold500], drop: [[2, 4, `rgba(31,42,68,0.25)`]] }, Si = { r: 18, fill: [[0, `rgba(250,252,255,0.9)`], [1, `rgba(228,239,252,0.86)`]], drop: [[2, 0, `rgba(31,42,68,0.14)`], [6, 16, `rgba(31,42,68,0.12)`]] }, Ci = class extends H {
  stars = /* @__PURE__ */ new Map();
  lines;
  wide;
  pts = [];
  constructor(e2, t2, n2) {
    super(e2, {}), this.wide = t2, this.lines = this.add(new q(e2, { abs: { x: 0, y: 0 } }, (e3, t3) => {
      let n3 = () => {
        e3.beginPath();
        for (let [n4, r3] of si) {
          let i3 = this.pts[n4], a3 = this.pts[r3];
          i3 && a3 && (e3.moveTo(i3[0] * t3, i3[1] * t3), e3.lineTo(a3[0] * t3, a3[1] * t3));
        }
      };
      e3.save(), e3.lineCap = `round`, ui() ? (e3.strokeStyle = `rgba(255, 214, 110, 0.35)`, e3.lineWidth = 10 * t3, n3(), e3.stroke(), e3.strokeStyle = `rgba(255, 236, 160, 0.98)`, e3.lineWidth = 3.5 * t3, n3(), e3.stroke()) : (e3.setLineDash([6 * t3, 5 * t3]), e3.strokeStyle = `rgba(29, 42, 72, 0.35)`, e3.lineWidth = 4 * t3, n3(), e3.stroke(), e3.strokeStyle = `rgba(255, 230, 150, 0.95)`, e3.lineWidth = 2 * t3, n3(), e3.stroke()), e3.restore();
    }));
    let r2 = M.narrow, i2 = M.short ? 54 : r2 ? 42 : M.dev === `tablet` ? 56 : ci() ? 84 : 64, a2 = M.short ? 116 : r2 ? 100 : ci() ? 140 : 120;
    for (let t3 of ii) this.stars.set(t3, this.add(new wi(e2, t3, i2, a2, () => n2(t3))));
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.wide ? oi : ai, a2 = this.stars.get(ii[0]);
    for (let e3 of this.stars.values()) e3.measure();
    let o2 = a2.d, s2 = a2.mw / 2, c2 = o2 * 0.56 + 20, l2 = a2.mh - o2 / 2, u2 = Math.max(1, n2 - 2 * s2), d2 = Math.max(1, r2 - c2 - l2);
    this.pts = i2.map(([e3, t3]) => [s2 + e3 / 100 * u2, c2 + t3 / 100 * d2]), ii.forEach((e3, t3) => {
      let n3 = this.stars.get(e3), r3 = this.pts[t3];
      n3.lay.abs = { x: r3[0] - n3.mw / 2, y: r3[1] - o2 / 2 };
    }), this.lines.lay.w = n2, this.lines.lay.h = r2, this.lines.measure(), this.lines.update(this.pts.map((e3) => `${Math.round(e3[0])},${Math.round(e3[1])}`).join(`;`)), super.arrange(e2, t2, n2, r2);
  }
}, wi = class extends H {
  v;
  d;
  crest;
  ring;
  nameL;
  tagL = null;
  plate;
  tagN = null;
  tagK = ``;
  sel = false;
  f = 0;
  tw = null;
  img = null;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { dir: `col`, align: `center`, gap: 3, w: r2 }), this.v = t2, this.d = n2;
    let a2 = De(t2);
    this.crest = this.add(new H(e2, { w: n2, h: n2 })), this.ring = this.crest.add(new q(e2, { abs: { x: 0, y: 0 }, w: n2, h: n2 }, (e3, t3, n3) => {
      let r3 = 1 + 0.12 * this.f, i3 = n3 / 2, o3 = n3 / 2, s3 = n3 / 2 * r3, c2 = this.img, l2 = (t4, n4 = o3) => {
        e3.beginPath(), e3.arc(i3, n4, t4, 0, Math.PI * 2);
      };
      if (this.f > 0 && (e3.save(), e3.globalAlpha = this.f, e3.shadowColor = a2, e3.shadowBlur = 18 * t3, e3.fillStyle = a2, l2(s3 * 0.94), e3.fill(), e3.restore()), e3.fillStyle = Ge(0.3), l2(s3 * 0.95, o3 + 3 * t3), e3.fill(), this.f > 0) {
        e3.save(), e3.globalAlpha = this.f, e3.fillStyle = qe, l2(s3 + 4.5 * t3), e3.fill();
        let n4 = e3.createLinearGradient(0, o3 - s3, 0, o3 + s3);
        n4.addColorStop(0, z.gold100), n4.addColorStop(1, z.gold200), e3.fillStyle = n4, l2(s3 + 2.5 * t3), e3.fill(), e3.restore();
      }
      if (c2) {
        let t4 = s3 * 2 / Math.max(c2.width, c2.height);
        e3.drawImage(c2, i3 - c2.width * t4 / 2, o3 - c2.height * t4 / 2, c2.width * t4, c2.height * t4);
      } else e3.fillStyle = `#ffffff`, l2(s3), e3.fill(), e3.lineWidth = 3 * t3, e3.strokeStyle = a2, e3.stroke();
    }, 24)), O(`tv/crest-${t2}`) && be(fe(`tv/crest-${t2}`), (e3) => {
      this.c.active && (this.img = e3, this.repaint());
    });
    let o2 = Math.round(n2 * 0.44);
    this.crest.add(mi(e2, t2, o2, { x: Math.round(n2 - o2 * 0.72), y: Math.round(n2 - o2 * 0.62) })), this.plate = this.add(new B(e2, { dir: `col`, align: `center`, gap: 0, pad: [2, 8] }, ``, null)), this.nameL = this.plate.add(new K(e2, {}, { ...cn(e2.fs(`sm`), 800), align: `center` }, 1.15, 2, I(t2))), Ze(this.nameL, e2.fs(`sm`), r2 - 16, 0.75), this.nameL.setWrap(r2 - 16);
    let s2 = we(t2);
    s2 && (this.tagL = this.plate.add(new K(e2, {}, { ...cn(e2.fs(`xs`), 700), color: z.gold100, align: `center` }, 1.15, 1, s2)), Ze(this.tagL, e2.fs(`xs`), r2 - 4, 0.75), this.tagL.setWrap(0)), this.onTap(i2), this.c.once(gn.GameObjects.Events.DESTROY, () => this.tw?.remove());
  }
  repaint() {
    this.ring.update(`${!!this.img}|${this.f.toFixed(3)}`);
  }
  set selected(e2) {
    if (e2 === this.sel || (this.sel = e2, !this.c.active || !this.scene?.sys?.game?.renderer)) return;
    let t2 = ui() && e2;
    if (this.plate.setSkin(t2 ? `tv-star-plate` : ``, t2 ? xi : null), this.nameL.style(t2 ? { color: W.title, halo: ``, stroke: 0 } : { color: e2 ? z.gold200 : `#ffffff`, halo: z.navy900, stroke: 4 }), this.tagL?.style(t2 ? { color: z.navy800, halo: ``, stroke: 0 } : { color: z.gold100, halo: z.navy900, stroke: 4 }), this.tw?.remove(), this.tw = null, Fe()) {
      this.f = +!!e2, this.repaint();
      return;
    }
    let n2 = { f: this.f };
    this.tw = this.scene.tweens.add({ targets: n2, f: +!!e2, duration: 180, ease: `Cubic.easeOut`, onUpdate: () => {
      this.f = n2.f, this.repaint();
    } });
  }
  set badge(e2) {
    if (e2 !== this.tagK && (this.tagK = e2, this.tagN &&= (this.crest.remove(this.tagN), null), e2 && (this.tagN = this.crest.add(new Et(this.root, { abs: { x: 0, y: 0 }, justify: `center` }, `gold`, k(e2 === `mine` ? `ui.tv.pick.mine` : `ui.tv.pick.suggest`))), M.narrow && this.tagN.tx instanceof K))) {
      let e3 = this.lay.w - 16;
      this.tagN.tx.style({ align: `center` }), Ze(this.tagN.tx, this.root.fs(`xs`), e3, 0.75), this.tagN.tx.setWrap(e3);
    }
  }
  arrange(e2, t2, n2, r2) {
    this.tagN && (this.tagN.measure(), this.tagN.lay.abs = { x: (this.d - this.tagN.mw) / 2, y: -this.tagN.mh - this.d * 0.06 + 3 }), super.arrange(e2, t2, n2, r2);
  }
};
export { ni as win };
