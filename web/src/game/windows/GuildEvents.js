// Thiên Kiếp Lục — src/game/windows/GuildEvents.js
import { $ as e, U as t } from "../core/client.js";
import { fn as n, wt as r } from "../data/nguyenThan.js";
import { Ma as i, Qs as a, Tt as o, Ut as s, m as c } from "../data/maps.js";
import { $t as l, Ar as u, Br as d, Cr as f, Dn as p, E as m, Er as h, Ft as g, Gn as _, Gt as v, Ht as y, In as b, It as x, Jn as S, Kn as C, Lr as w, Lt as T, Mr as ee, N as te, Nn as ne, Qn as E, Qt as re, Rn as ie, Tr as ae, Ur as oe, Wr as se, Xn as ce, Xt as D, Zn as le, Zt as ue, an as de, ar as fe, b as pe, d as me, f as he, fr as ge, mr as _e, nr as ve, or as ye, pn as be, rr as xe, s as Se, t as Ce, tr as we, v as Te, w as Ee, xr as De } from "../data/tongVan.js";
import { au as Oe, ri as ke, wn as Ae } from "../data/tinhVuc.js";
import { qn as je } from "../data/companion.v2.js";
import { p as Me } from "../data/activityDrops.js";
import { n as Ne } from "../shared/actRecord.js";
import { n as Pe, o as O, p as Fe } from "../data/artIndex.js";
import { S as Ie, _ as k, d as A, n as Le, v as j } from "../core/i18nTranslator.js";
import { r as M, t as Re, u as ze } from "../core/gameSessionStore.js";
import "../core/responsiveUiScaler.js";
import { h as Be, n as Ve } from "../engine/tex.js";
import { y as N } from "../hud/social.js";
import { d as He, f as Ue } from "../core/windowManagerStore.js";
import { $ as We, X as Ge, at as Ke, dt as qe, ht as Je, nt as Ye, ot as Xe, st as Ze } from "../hud/BossDamageRankingHud.js";
import { t as P } from "../data/vietnameseDisplayNames.js";
import { a as Qe } from "../data/shared.js";
import { a as F } from "../core/indexClient.js";
import { C as I, E as $e, ft as et, o as L, qo as tt, st as nt, ti as rt } from "../network/net.js";
import { n as it } from "../engine/motion.js";
import { h as at } from "../hud/PartyAndTargetFramesHud.js";
import { C as ot, S as st, T as ct, i as lt, n as ut, r as dt, y as ft } from "../ui/copy.js";
import "../core/assets.js";
import { L as pt, P as mt, Q as R, R as ht, U as gt, dt as _t, i as z, n as B, r as V, rt as H, tt as U, ut as vt, z as uiDensity } from "../ui/canvasFlexLayoutNode.js";
import { r as yt } from "../ui/parts.js";
import { c as bt } from "../engine/canvasFilter.js";
import { v as xt } from "../ui/layout.js";
import { F as St, M as W, N as G, S as Ct, c as wt, y as Tt } from "../ui/pop.js";
import { a as Et, r as Dt } from "../ui/scroll.js";
import { t as Ot } from "../ui/portrait.js";
import { O as kt, T as At, _ as K, c as jt, d as Mt, f as Nt, g as Pt, i as Ft, m as It, o as Lt, t as q, y as Rt } from "../ui/canvasButtonsAndInputs.js";
import { $ as zt, A as Bt, At as Vt, C as Ht, Dt as J, H as Ut, J as Wt, K as Gt, Mt as Kt, Q as qt, T as Jt, U as Yt, Y as Xt, Z as Zt, _t as Qt, at as $t, it as en, k as tn, kt as Y, m as nn, n as rn, ot as an, p as on, v as sn, x as cn, yt as ln, zt as X } from "../ui/window.js";
import { i as un, li as dn, t as fn, ui as pn } from "../data/itemsAndEquipmentCatalog.js";
import { t as mn } from "../core/art.js";
import { t as hn } from "../data/money.js";
import { a as gn, i as _n } from "../data/reward.js";
import { i as vn } from "../ui/mauPick.js";
import { t as yn } from "../ui/bar.js";
import { t as bn } from "../engine/aura.js";
import { S as xn } from "../data/companion.js";
import { n as Sn } from "../core/nav.js";
import { t as Cn } from "../core/rankBadge.js";
import { t as wn } from "../core/guildEmblem.js";
import { n as Tn, r as En, t as Dn } from "../core/rankRow.js";
import { a as On } from "../core/combat.js";
import { C as kn } from "../ui/social.js";
import { r as An } from "../core/map.js";
import { o as jn } from "../data/sectMartialSkillsCatalog.js";
import { s as Mn } from "../shared/liveops.js";
import { a as Nn, i as Pn, l as Fn, o as In, r as Ln, u as Rn } from "../shared/npc.js";
import { _ as zn, c as Bn, h as Vn, l as Hn, m as Un, n as Wn, o as Gn, p as Kn, t as qn } from "../shared/stage.js";
import { t as Jn } from "../shared/prizes.js";
function Yn(t2) {
  return e({ tab: t2, joining: new at(), joinTo: null, rank: null, terr: null, pane: `terr`, map: ``, tier: 0, lot: 0 });
}
var Xn = (e2) => !!e2.joinTo && Re.screen === `loading` && Re.mapId === e2.joinTo.map && Re.instance === e2.joinTo.instance;
function Zn(e2, t2, n2) {
  e2.joining.on || (e2.joinTo = t2, e2.joining.run(n2, { until: () => Xn(e2) }));
}
var Qn = (e2) => e2 === `live` || e2 === `announce`, $n = () => I.auction?.lots.filter((e2) => e2.can && !e2.mine && tt.wallet.ngoc >= _e(e2)).length ?? 0, er = () => [[`tienMinh`, k(`ui.contest.tab.tienMinh`), { icon: `tien-minh`, badge: Qn(I.msg.tienMinh?.phase) }], [`thanTuong`, k(`ui.contest.tab.thanTuong`), { icon: `than-tuong`, badge: Qn(I.msg.thanTuong?.phase) }], [`daoHoa`, k(`ui.contest.tab.daoHoa`), { icon: `dao-hoa`, badge: Qn(I.daoHoa?.phase) }], [`siege`, k(`ui.siege.tab`), { icon: `dia-mach`, badge: Qn(Je.msg?.phase) }], [`tongVan`, k(`ui.tongVan.tab`), { icon: `an-tong-van`, badge: !!N.guild && Ge.list.runs.some((e2) => e2.gid === N.guild.id) }], [`dauBao`, k(`ui.contest.tab.dauBao`), { icon: `dau-bao`, badge: $n() || false }]];
function Z(e2) {
  let t2 = ie[e2], n2 = I.msg[e2], i2 = Qe(M), a2 = w(e2, i2), o2 = r[M.sect]?.element ?? `kim`, s2 = Math.round((t2.slots[0]?.durationMs ?? 0) / 6e4), c2 = st(t2.slots), l2 = t2.slots.some((e3) => e3.periodMs > 864e5) ? k(`ui.contest.dur`, { n: s2 }) : k(`ui.contest.daily`, { n: s2 }), u2 = n2?.phase === `live` || n2?.phase === `announce`, d2 = N.guild ? a2 < 0 ? k(`ui.contest.minLevelMine`, { level: P.level(20), mine: P.level(i2) }) : u2 ? n2?.closed?.includes(a2) ? t2.allLevels ? k(`ui.contest.allDown`) : k(`ui.contest.roomCleared`) : `` : k(`ui.contest.notYet`, { time: c2.join(` · `) }) : k(`ui.contest.needGuild`), f2 = a2 >= 0 ? k(`ui.contest.roomRule`, { of: C.length, n: a2 + 1, range: lt(a2) }) : ``, p2 = n2?.phase === `live` ? n2.top : n2?.last?.top ?? [], m2 = n2?.guild?.rank ?? n2?.last?.mine?.guildRank;
  return { def: t2, m: n2, level: i2, tier: a2, element: o2, times: c2, period: l2, open: u2, why: d2, roomRule: f2, board: p2, myTier: m2 ? m2 <= 3 ? m2 - 1 : m2 <= 10 ? 3 : 4 : -1 };
}
var tr = (e2) => k(e2 === `tienMinh` ? `ui.contest.map.tienMinh` : `ui.contest.map.thanTuong`), nr = () => [{ label: k(`ui.contest.rank1`), r: 1 }, { label: k(`ui.contest.rank2`), r: 2 }, { label: k(`ui.contest.rank3`), r: 3 }, { label: k(`ui.contest.rank4`), r: 4 }, { label: k(`ui.contest.rankRest`), r: 99 }], rr = (e2, t2, r2) => ({ items: [...u(e2, t2, r2), ...Me(`contest`, t2, h(e2), M.root ? n(M.root) : void 0)] });
function ir(e2, t2) {
  let n2 = t2.def;
  return [...e2 === `tienMinh` && c.minhChuLangTieu?.boss?.intro ? [[`tien-minh`, P.bossIntro(`minhChuLangTieu`)], [`crossed-swords`, `${k(`ui.contest.mult1`)} · ${k(`ui.contest.mult2`)} · ${k(`ui.contest.mult3`)}`]] : [], n2.allLevels ? [`crossed-swords`, k(`ui.contest.ruleAllLevels`, { pool: A(fe), pct: ye * 100 })] : [`crossed-swords`, k(`ui.contest.ruleTiered`)], ...!n2.allLevels && t2.tier >= 0 ? [[`pagoda`, t2.roomRule]] : [], e2 === `tienMinh` ? [`tien-minh`, k(`ui.contest.ruleBoss`)] : [`than-tuong`, k(`ui.contest.ruleKill`, { n: 300 })], [`skull-crossed-bones`, n2.keep ? k(`ui.contest.rulePkKeep`, { n: Math.round(_ * 100), min: 5 }) : k(`ui.contest.rulePk`, { n: Math.round(_ * 100) })], [`calendar`, k(`ui.contest.ruleSlots`, { n: 10 })], [`dau-bao`, k(`ui.contest.ruleAuction`)], [`moon`, k(`ui.away.pvpRule`)]];
}
var ar = () => ce.map(i), or = () => k(`ui.contest.daily`, { n: Math.round((ce[0]?.durationMs ?? 0) / 6e4) });
function sr() {
  let e2 = I.daoHoa, t2 = e2?.phase === `live` || e2?.phase === `announce`;
  return N.guild ? t2 ? $e() ? k(`ui.daoHoa.atCourt`) : `` : k(`ui.daoHoa.notStoked`) : k(`ui.contest.needGuild`);
}
var cr = () => [[`meditation`, k(`ui.daoHoa.ruleRing`)], [`dao-hoa`, k(`ui.daoHoa.ruleStoke`, { cost: 30, step: Math.round(le * 100), max: 100 })], [`open-book`, k(`ui.daoHoa.ruleQuiz`, { n: 5, first: we / 6e4, gap: ve / 6e4 })], [`hand`, k(`ui.daoHoa.ruleTc`, { mins: E / 6e4, gap: 4, takes: 2, gives: 3, take: A(s(Qe(M), 25)), give: A(s(Qe(M), 6)) })]];
function lr() {
  let e2 = Qe(M);
  return { per: s(e2, 20), all: s(e2, 100), top: xe.map((t2) => s(e2, t2)), contrib: 10 };
}
var ur = (e2) => ({ pct: Math.round(e2 * 100), full: e2 >= 1 - 1e-9, have: Math.max(tt.wallet.khoa, tt.wallet.ngoc) }), dr = (e2, t2) => ft(k(`ui.money.ngoc`), e2, t2);
function fr(e2) {
  let t2 = Je.msg, r2 = t2?.mine, i2 = Qe(M), a2 = M.root ? n(M.root) : void 0, o2 = t2?.phase === `live` || t2?.phase === `announce`, s2 = e2 ?? r2?.target ?? r2?.holds ?? `toLong`, c2 = t2?.terrs.find((e3) => e3.id === s2), l2 = Object.fromEntries((t2?.terrs ?? []).flatMap((e3) => e3.owner ? [[e3.id, e3.owner.gid]] : [])), u2 = Object.fromEntries((t2?.terrs ?? []).flatMap((e3) => e3.attackers.length ? [[e3.id, e3.attackers.map((e4) => e4.gid)]] : [])), d2 = (e3) => {
    let n2 = t2?.terrs.find((t3) => t3.id === e3);
    return !r2 || !n2 ? null : n2.owner?.gid === r2.gid && n2.attackers.length ? `def` : n2.attackers.some((e4) => e4.gid === r2.gid) ? `atk` : null;
  }, f2 = o2 && r2 ? [.../* @__PURE__ */ new Set([r2.target, ...re])].filter((e3) => !!e3 && !!d2(e3)) : [], m2 = N.guild ? t2?.lockedUntil ? k(`ui.siege.locked`) : i2 < 20 ? k(`ui.contest.minLevel`, { level: P.level(20) }) : o2 && !f2.length ? k(`ui.siege.notInBattle`) : `` : k(`ui.contest.needGuild`), h2 = r2 ? de(l2, u2, r2.gid, s2, r2.level, r2.rank, r2.lost) : `rank`, g2 = t2?.phase === `idle` && !t2?.lockedUntil;
  return { m: t2, mine: r2, level: i2, el: a2, open: o2, sel: s2, view: c2, sideAt: d2, joinable: f2, why: m2, problem: h2, declareOpenNow: g2, deadline: g2 && t2?.startsAt ? t2.startsAt - (D[0]?.announceMs ?? 0) : 0, tierTag: p[s2].tier === 0 ? k(`ui.siege.tier.0`) : `` };
}
var pr = () => k(`ui.siege.period`, { days: x.map((e2) => k(`ui.weekday.${e2}`)).join(` · `) });
function mr(e2) {
  let t2 = Je.msg?.mine;
  return { rank: k(`ui.siege.why.rank`), guildLevel: k(`ui.siege.why.guildLevel`, { n: 3 }), own: k(`ui.siege.why.own`), ladder: t2?.holds ? p[t2.holds].tier === 2 ? k(`ui.siege.why.top`) : k(`ui.siege.why.ladder`, { tier: k(`ui.siege.tier.${p[t2.holds].tier + 1}`) }) : k(`ui.siege.why.first`), full: k(`ui.siege.why.full`, { n: 3 }), lost: k(`ui.siege.why.lost`) }[e2] ?? ``;
}
var hr = () => [[`dia-mach`, k(`ui.siege.rule.ladder`)], [`crossed-swords`, k(`ui.siege.rule.declare`, { n: 3, lv: 3 })], [`tran-mon`, k(`ui.siege.rule.gate`)], [`thien-nhan`, k(`ui.siege.rule.eye`)], [`chien-ky`, k(`ui.siege.rule.kit`)], [`dau-bao`, k(`ui.siege.rule.lots`)], [`crown`, k(`ui.siege.rule.lord`, { title: k(`ui.sword.src.lord`) })], [`hourglass`, k(`ui.siege.rule.reward`, { n: 10, min: y / 6e4 })], [`moon`, k(`ui.away.pvpRule`)]], gr = (e2) => [[`terr`, k(`ui.siege.view.terr`), { icon: `dia-mach` }], ...e2 ? [[`report`, k(`ui.siege.view.report`), { icon: `scroll-quill` }]] : [], [`perks`, k(`ui.siege.view.perks`), { icon: `crown` }]], _r = (e2) => ({ held: k(`ui.siege.part.held`), eyes: k(`ui.siege.part.eyes`), gates: k(`ui.siege.part.gates`), rank: k(`ui.siege.part.rank`) })[e2];
function vr(e2, t2) {
  let r2 = Qe(M), i2 = N.guild, a2 = Ge.list.online ?? {}, o2 = Ge.list.runs, s2 = i2 ? o2.find((e3) => e3.gid === i2.id) : void 0, c2 = We(), l2 = (e3) => o2.some((t3) => t3.map === e3 && t3.gid !== i2?.id), u2 = (e3) => ke(e3, { realm: M.realm ?? 0, layer: M.layer ?? 1 }) && !te(r2, e3), d2 = [...Se].sort((e3, t3) => (a2[t3] ?? +!!u2(t3)) - (a2[e3] ?? +!!u2(e3)) || Ee(t3) - Ee(e3)), f2 = d2.find((e3) => !l2(e3)) ?? d2[0] ?? Se[0], p2 = e2 || f2, h2 = [...me].reverse().find((e3) => (i2?.level ?? 0) >= e3.guildLevel)?.tier ?? 1, g2 = t2 || h2, _2 = me[g2 - 1], v2 = m({ guild: !!i2, rank: i2?.me.rank ?? 9, guildLevel: i2?.level ?? 0, tier: g2, map: p2, at: (F.sec, ze()), done: !!Ge.list.done || !!s2, busy: l2(p2), lt: M.linhThach ?? 0, level: r2 }), y2 = pe(g2, r2), b2 = (e3) => {
    switch (e3) {
      case `guildLevel`:
        return k(`ui.tongVan.why.guildLevel`, { level: _2.guildLevel });
      case `clash`: {
        let e4 = Te(ze());
        return e4 ? k(`ui.tongVan.why.clash`, { act: e4.act, at: Le(e4.startsAt), free: Le(e4.freeAt) }) : ``;
      }
      case `lt`:
        return k(`ui.tongVan.why.lt`, { miss: A(y2 - (M.linhThach ?? 0)) });
      default:
        return k(`ui.tongVan.why.${e3}`);
    }
  }, x2 = v2 === `rank`, S2 = (() => {
    if (!Ge.listAt && !c2) return;
    if (c2 || s2) {
      let e4 = c2 ?? s2;
      return e4.phase === `rally` ? { text: k(`ui.tongVan.statusRally`, { map: P.map(e4.map), time: Ke(Math.max(0, Math.ceil((e4.ends - F.now) / 1e3))) }), tone: `soon` } : { text: k(`ui.tongVan.statusGo`, { map: P.map(e4.map) }), tone: `live` };
    }
    if (!i2) return { text: k(`ui.tongVan.noGuildRob`), tone: `idle` };
    if (Ge.list.done) return { text: k(`ui.tongVan.statusDone`), tone: `idle` };
    if (x2) return { text: k(`ui.tongVan.statusMember`), tone: `idle` };
    let e3 = a2[p2] ?? 0, t3 = _2.minEscort;
    return v2 ? { text: k(`ui.tongVan.statusCount`, { n: e3, need: t3 }), tone: `idle` } : e3 >= t3 ? { text: k(`ui.tongVan.statusReady`, { n: e3, need: t3 }), tone: `soon` } : { text: k(`ui.tongVan.statusFew`, { n: e3, need: t3 }), tone: `idle` };
  })(), C2 = i2 ? c2 || s2 || x2 || !v2 ? `` : b2(v2) : ``, w2 = Se.map((e3) => [e3, `${P.map(e3)} · ${k(`ui.tongVan.mapLv`, { level: P.level(Ee(e3)) })}${a2[e3] ? ` · ${k(`ui.tongVan.mapOnline`, { n: a2[e3] })}` : ``}`, void 0, void 0, l2(e3) ? k(`ui.tongVan.mapBusy`) : te(r2, e3) ? k(`ui.tongVan.mapHigh`) : ke(e3, { realm: M.realm ?? 0, layer: M.layer ?? 1 }) ? void 0 : k(`ui.tongVan.mapLow`)]), T2 = Oe.tongVan.offers.length > 0, ee2 = (e3) => T2 ? [{ id: he, qty: e3 }] : [], ne2 = M.root ? n(M.root) : void 0;
  return { level: r2, g: i2, online: a2, runs: o2, myRun: s2, live: c2, busyMap: l2, sel: p2, topTier: h2, tier: g2, def: _2, problem: v2, fee: y2, why: b2, member: x2, status: S2, locked: C2, mapOpts: w2, shop: T2, chest: { items: [...ee2(_2.chest.tokens), ...Me(`tongVan`, r2, _2.chest.kills, ne2)] }, baoReward: { items: [...ee2(_2.bao.tokens), ...Me(`tongVan`, r2, _2.bao.kills, ne2)] } };
}
var yr = () => [[`an-tong-van`, k(`ui.tongVan.rule1`)], [`open-treasure-chest`, k(`ui.tongVan.ruleChest`, { h: Ce.joinMs / 36e5 })], [`footprint`, k(`ui.tongVan.rule2`)], [`tieu-bao`, k(`ui.tongVan.rule3`)], [`crossed-swords`, k(`ui.tongVan.rule4`)], [`open-treasure-chest`, k(`ui.tongVan.rule5`)]];
function br() {
  let e2 = /* @__PURE__ */ new Map();
  for (let t2 of I.auction?.lots ?? []) {
    let n2 = t2.world ? `world` : t2.src;
    (e2.get(n2) ?? e2.set(n2, []).get(n2)).push(t2);
  }
  return [...e2];
}
var xr = (e2) => Ze(e2.endsAt, F.now), Sr = (e2, t2) => xr(e2) ? tt.wallet.ngoc < t2 ? ft(k(`ui.money.ngoc`), tt.wallet.ngoc, t2) : void 0 : ct(`ui.why.auctionClosing`), Cr = (e2) => Math.min(...e2.map(xr)), wr = () => [[`tien-minh`, k(`ui.auction.rule1`)], [`tien-ngoc`, k(`ui.auction.rule2`)], [`hourglass`, k(`ui.auction.rule3`, { n: ne / 6e4 })], [`three-friends`, k(`ui.auction.rule4`)], [`dau-bao`, k(`ui.auction.rule5`, { n: 5, m: b / 6e4 })], [`calendar`, k(`ui.auction.rule6`)]], Tr = (e2) => e2 === `world` ? k(`ui.auction.world`) : e2 === `worldBoss` ? k(`ui.auction.fromBoss`) : e2 === `guildBoss` ? k(`ui.auction.fromGuildBoss`) : e2 === `tongVan` ? k(`ui.auction.fromTongVan`) : e2 === `siege` ? k(`ui.gact.siegeName`) : ut(e2);
function Er(e2, t2) {
  In({ stats: () => {
    let e3 = Ne(M.record, t2);
    return [{ icon: `podium-winner`, value: A(e3.sum), label: `${k(`ui.act.sum`)} · ${Pn(t2)}` }, { icon: `crossed-swords`, value: A(e3.best), label: k(`ui.act.best`) }, { icon: `check-mark`, value: A(e3.w), label: k(`ui.act.wins`) }, { icon: `cycle`, value: A(e3.n), label: k(`ui.act.runs`) }];
  }, boards: [{ kind: t2, label: k(`ui.rank.${t2}`) }] }).pop(e2);
}
function Dr(e2) {
  return new q(e2, {}, { size: `lg`, variant: `gold`, icon: `pagoda`, text: k(`ui.contest.findGuild`) }, () => {
    Ue.windows.guildEvents = false, He(`guild`);
  });
}
var Or = () => j.narrow && !j.short, Q = (e2, t2) => ht(t2, e2) ?? (Or() ? Math.max(7.7, t2) / 0.9 : t2 * e2.tz) * gt() * mt(t2), $ = (e2, t2) => Math.round(pt(e2, t2) ?? en(t2, e2) / (Or() ? e2.tz : 1)), kr = class extends V {
  bg;
  bleed;
  constructor(e2, t2, n2) {
    super(e2, t2), this.bleed = n2.bleed ?? 0, this.bg = this.add(new nn(e2, { abs: { x: -this.bleed, y: 0 } }, n2));
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2 + this.bleed * 2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Ar = class extends V {
  face;
  tx;
  key = ``;
  from = performance.now();
  retryBtn = null;
  o;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, gap: 6 }), this.o = t2, this.face = this.add(new z(e2, { dir: `row`, align: `center`, gap: Math.max(3, Math.round(t2.padX * 0.5)), h: t2.h, pad: [0, t2.padX] }, ``, null)), this.tx = this.face.add(new B(e2, {}, { px: t2.px, weight: 800, color: R.ink700 }, ``));
  }
  sync(e2) {
    let t2 = this.root, n2 = this.o, r2 = !!(e2.phase || e2.startsAt);
    r2 && (this.from = performance.now());
    let i2 = !r2 && performance.now() - this.from > 8e3, a2 = e2.phase === `live` ? (e2.endsAt ?? 0) - F.now : (e2.startsAt ?? 0) - F.now, o2 = Ke(Math.max(0, Math.ceil(a2 / 1e3))), s2 = e2.phase === `live` ? `live` : e2.phase === `announce` ? `soon` : `idle`;
    this.tx.text = e2.phase === `live` ? n2.seal ? k(`ui.market.left`, { time: o2 }) : k(`ui.contest.live`, { time: o2 }) : e2.phase === `announce` ? k(`ui.contest.announce`, { time: o2 }) : e2.startsAt ? k(`ui.contest.nextAt`, { time: Le(e2.startsAt), left: ot(Math.max(0, a2)) }) : k(i2 ? `ui.kit.loadLate` : `ui.contest.scheduleLoading`);
    let c2 = `${s2}|${i2}`;
    if (c2 === this.key) return;
    this.key = c2;
    for (let e3 of [...this.face.kids]) e3 !== this.tx && this.face.remove(e3);
    this.retryBtn?.parent?.remove(this.retryBtn), this.retryBtn = null;
    let l2 = null;
    if (n2.seal) this.face.setSkin(`ss-seal-${s2}`, { r: H.pill, fill: s2 === `live` ? R.rose600 : s2 === `soon` ? R.sky700 : R.ink500, drop: [[2, 3, `rgba(20,30,60,0.25)`]] }), this.tx.style({ color: `#ffffff` }), l2 = new yt(t2, n2.icon ?? 16, `hourglass`, `#ffffff`);
    else if (this.face.setSkin(`ss-pill`, { r: H.pill, fill: `rgba(255,255,255,0.96)`, drop: [[2, 0, _t(0.25)]] }), this.tx.style({ color: s2 === `live` ? R.rose600 : s2 === `soon` ? R.jade700 : R.ink700 }), s2 !== `idle`) {
      let e3 = n2.dot ?? 8, r3 = l2 = new z(t2, { w: e3, h: e3 }, `ss-dot${s2}`, { r: H.pill, fill: s2 === `live` ? R.rose500 : R.jade500 });
      s2 === `live` && !it() && t2.scene.tweens.add({ targets: r3.c, alpha: 0.6, duration: 550, yoyo: true, repeat: -1, ease: `Sine.easeInOut` });
    }
    l2 && (this.face.add(l2), this.face.kids.splice(this.face.kids.indexOf(l2), 1), this.face.kids.unshift(l2)), i2 && n2.retry && (this.retryBtn = this.add(new q(t2, {}, { size: j.row, variant: `soft`, icon: `cycle`, text: k(`ui.kit.retry`) }, () => {
      this.from = performance.now(), this.key = ``, n2.retry?.();
    })));
  }
}, jr = () => !j.short;
function guildRewardTabs(e2, t2, n2, r2, i2) {
  let a2 = new Gt(e2, {}, t2, n2, r2, i2);
  // Keep the native touch area inside the camera, including the lower shadow inset.
  j.touch && j.short && (a2.kids[0].lay.minH = Math.ceil(46 * uiDensity() / e2.k + 7));
  return a2;
}
function guildContestPortraitStage(e2, t2, n2, a2 = 56) {
  let r2 = new class extends qn {
    header = null;
    headerStatus = null;
    headerYs = new WeakMap();
    intrinsic() {
      if (this.header) {
        let n3 = this.L(this.dw - 22.5);
        this.header.lay.w = n3, this.headerStatus?.setWrap(n3), this.header.measure();
        // Reserve the full help hit and the measured top of any boss/stat groups.
        let r3 = this.L(a2) + 22 * uiDensity() / this.root.k;
        for (let e3 of this.spots) {
          if (e3.n === this.header || !e3.n.parent) continue;
          this.headerYs.has(e3) || this.headerYs.set(e3, e3.y);
          e3.n.measure(), r3 = Math.min(r3, this.L(this.headerYs.get(e3)) - e3.ay * e3.n.mh);
        }
        let i2 = Math.max(0, this.L(5) + this.header.mh + 4 * uiDensity() / this.root.k - r3) / this.L(1);
        this.dh = t2 + i2;
        for (let e3 of this.spots) e3.n !== this.header && this.headerYs.has(e3) && (e3.y = this.headerYs.get(e3) + i2);
      }
      return super.intrinsic();
    }
    helpSlot(e3) {
      let t3 = Math.ceil(44 * uiDensity() / this.root.k), n3 = new V(this.root, { w: t3, h: t3, shrink: 0, dir: `row`, align: `center`, justify: `center` });
      return n3.add(e3), n3;
    }
  }(e2, {}, 374.7, t2, n2);
  return r2.header = new V(e2, { dir: `col`, align: `stretch`, gap: 4 * uiDensity() / e2.k }), r2;
}
function Mr(e2, t2, n2, r2) {
  if (jr()) {
    ti(e2, t2, n2, r2);
    return;
  }
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = j.narrow, s2 = !o2 && !j.short && j.dev !== `tablet`, c2 = o2 && j.short, l2 = s2 || c2, u2 = t2.add(new V(i2, { dir: `col`, align: `stretch`, gap: 10 })), d2 = o2 && !j.short;
  n2 === `thanTuong` ? Br(e2, u2, r2) : zr(e2, u2, r2);
  let p2 = l2 ? u2.add(new V(i2, { dir: `row`, align: `start`, gap: c2 ? 10 : 18 })) : u2, m2 = p2.add(new V(i2, { dir: `col`, align: `stretch`, ...l2 && { grow: 1, shrink: 1, w: 0 } }));
  if (J(m2, () => JSON.stringify([Z(n2).board, I.msg[n2]?.phase, I.msg[n2]?.last?.mine, N.guild?.name]), () => {
    let e3 = Z(n2), t3 = e3.m;
    if (!e3.board.length) return;
    let r3 = t3?.phase === `live` ? k(`ui.contest.boardLive`) : k(`ui.contest.boardLast`), a3 = o2 && !j.short, u3 = s2 || a3 || c2 ? { rows: m2.add(new V(i2, { dir: `col`, align: `stretch`, gap: 6 })) } : m2.add(new Nt(i2, {}, { label: r3, flush: true, bold: true, icon: `podium-winner`, tone: R.gold600 }));
    s2 ? qt(u3.rows, r3) : c2 ? qt(u3.rows, r3, 12) : a3 && qt(u3.rows, r3, void 0, { px: Q(i2, 10.1), pip: $(i2, 7.5) });
    let d3 = u3.rows.add(new V(i2, { dir: `col`, align: `stretch`, gap: Tn.gap() })), f2 = e3.board.findIndex((e4) => e4.name === (N.guild?.name ?? ``));
    e3.board.forEach((e4, t4) => {
      if (l2 && t4 >= 5 && t4 !== f2) return;
      let r4 = d3.add(new Tn(i2, {}, t4 + 1, { slim: l2, ...a3 && { h: $(i2, 23) } })).add(new Dn(i2, {}, { emblem: e4.emblem, name: e4.name, rank: t4 + 1, highlight: e4.name === (N.guild?.name ?? ``), ...l2 ? { slim: true, size: c2 ? 24 : 28 } : a3 ? { slim: true, size: Math.round(en(22, i2)) } : {} }));
      n2 === `thanTuong` && r4.trail.add(new K(i2, {}, { text: k(`ui.contest.genCount`, { n: e4.bosses }), tone: `muted` })), r4.trail.add(new V(i2, { dir: `row`, justify: `end`, minW: o2 ? 0 : 96 })).add(new B(i2, {}, { px: a3 ? Q(i2, 10.7) : i2.fs(`md`), weight: 800, color: R.ink900 }, Xe(e4.pts))), a3 && r4.title.style({ px: Q(i2, 11.4), weight: 700 });
    }), t3?.last?.mine && t3.phase !== `live` && u3.rows.add(new Mt(i2, {}, { icon: `person`, title: k(`ui.contest.meRow`, { rank: t3.last.mine.rank, pts: Xe(t3.last.mine.pts) }), sub: t3.last.mine.guildRank ? k(`ui.contest.guildRank`, { rank: t3.last.mine.guildRank }) : ``, highlight: true }));
  }, a2), s2 || o2) {
    let t3 = Math.round(e2.inner() * (l2 ? 0.46 : 1)) - (l2 ? 0 : 4), r3 = p2.add(new V(i2, { dir: `col`, align: `stretch`, gap: c2 ? 4 : 8, ...l2 && { w: t3, shrink: 0 } }));
    d2 ? qt(r3, k(`ui.contest.rewardByRank`), void 0, { px: Q(i2, 10), pip: $(i2, 7.5) }) : qt(r3, k(`ui.contest.rewardByRank`), s2 ? void 0 : 12);
    let a3 = nr(), o3 = Math.max(0, Z(n2).myTier), u3 = new V(i2, { dir: `col`, align: `stretch`, gap: 6 }), m3 = () => {
      u3.clear();
      let e3 = Z(n2), r4 = a3[o3];
      gn(u3.add(new Mn(i2, {}, rr(r4.r, e3.level, e3.element), c2 ? 48 : d2 ? $(i2, 36) : 60, () => t3, d2 ? { exact: true } : {})).cells);
      let s3 = u3.add(new dn(i2, {}, 6, 4));
      if (ae(n2, r4.r) && s3.add(new K(i2, {}, { text: k(`ui.contest.lotCount`, { n: ae(n2, r4.r) }), tone: `accent`, icon: `open-treasure-chest` })), s3.add(new K(i2, {}, { text: k(`ui.contest.tierExp`, { n: A(f(r4.r)) }), icon: `pagoda` })), d2) for (let e4 of s3.kids) e4 instanceof K && e4.tx.style({ px: Q(i2, 8.1) });
    };
    r3.add(guildRewardTabs(i2, a3.map((e3, t4) => [String(t4), e3.label]), String(o3), (e3) => {
      o3 = +e3, m3();
    }, { size: `sm`, scroll: true, ...d2 && { fit: { px: an(i2, 12), h: $(i2, 21.7), w: $(i2, 66.8) } } })), r3.add(u3), m3();
    let h3 = r3.add(new V(i2, { dir: `row`, align: `center`, gap: 6, pad: [4, 0, 0, 0] }));
    h3.add(new X(i2, `envelope`, 20)), h3.add(new B(i2, { shrink: 1 }, { px: s2 ? $t(i2, 14) : d2 ? Q(i2, 8.6) : an(i2, c2 ? 9.5 : 11), weight: 600, color: R.ink700 }, k(`ui.contest.rewardMail`)));
    return;
  }
  let h2 = u2.add(new Qt(i2, {}, { icon: `present`, title: k(`ui.contest.rewardByRank`), chevron: true }, () => Nr(h2, n2)));
  Y(h2, () => {
    let e3 = Z(n2);
    h2.set({ value: e3.myTier >= 0 ? nr()[e3.myTier]?.label ?? `` : `` });
  }, a2);
}
function Nr(e2, t2) {
  let n2 = e2.root;
  jn(e2.scene, Et(e2), (e3) => {
    let r2 = Z(t2), i2 = nr();
    Jn(e3, { title: k(`ui.contest.rewardByRank`), note: k(`ui.contest.rewardMail`), cell: 40, tiers: i2.map((e4, i3) => ({ title: e4.label, place: i3, mark: e4.r <= 3 ? e4.r : e4.r === 4 ? `4+` : `·`, mine: i3 === r2.myTier, reward: rr(e4.r, r2.level, r2.element), tags: (i4) => {
      ae(t2, e4.r) && i4.add(new K(n2, {}, { text: k(`ui.contest.lotCount`, { n: ae(t2, e4.r) }), tone: `accent`, icon: `open-treasure-chest` })), i4.add(new K(n2, {}, { text: k(`ui.contest.tierExp`, { n: A(f(e4.r)) }), icon: `pagoda` })), i4.add(new K(n2, {}, { text: k(`ui.contest.tierContrib`, { a: De(1), b: De(11), c: De(99) }), icon: `trophy` })), r2.level < 20 ? i4.add(new K(n2, {}, { text: k(`ui.contest.kvFrom`, { realm: P.level(20) }), tone: `faint`, icon: `padlock` })) : r2.level < Ae.minLevel && i4.add(new K(n2, {}, { text: k(`ui.contest.hnFrom`, { realm: P.level(Ae.minLevel) }), tone: `faint`, icon: `padlock` }));
    } })) });
  }, { width: 460, place: `side` });
}
var Pr = { r: 14, wide: 256, feather: 16, fill: [[0, `rgba(0,0,0,0.372)`], [0.8, `rgba(0,0,0,0.328)`], [1, `rgba(0,0,0,0)`]] }, Fr = { r: 14, wide: 256, feather: 16, fill: [[0, `rgba(0,0,0,0)`], [0.22, `rgba(0,0,0,0.32)`], [1, `rgba(0,0,0,0.372)`]] }, Ir = { r: 9, wide: 256, feather: 16, fill: [[0, `rgba(0,0,0,0.216)`], [0.12, `rgba(0,0,0,0.346)`], [1, `rgba(0,0,0,0.363)`]] }, Lr = { r: 1, fill: `rgba(200,215,245,0.38)` };
function Rr(e2, t2, n2) {
  bt(e2, t2, n2, (e3) => {
    e3.save(), e3.scale(t2 * 0.5, n2 * 0.62);
    let r2 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
    r2.addColorStop(0, `rgba(0,0,0,0.396)`), r2.addColorStop(0.55, `rgba(0,0,0,0.252)`), r2.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = r2, e3.fillRect(0, 0, 1, 1), e3.restore();
  });
}
function zr(e2, n2, r2) {
  let i2 = e2.root, a2 = (t2) => e2.crash(t2), o2 = `tienMinh`, s2 = Z(o2), c2 = Or(), l2 = !c2 && O(`art/tien-minh-stage-w`) ? `art/tien-minh-stage-w` : O(`art/tien-minh-stage`) ? `art/tien-minh-stage` : O(`art/win-contest`) ? `art/win-contest` : ``, u2 = n2.add(new kr(i2, { h: $(i2, c2 ? 202 : 220) }, { url: l2 ? Pe(l2) : ``, r: $(i2, c2 ? 9 : 12), focus: [0.5, c2 ? 0.5 : 0.6], ...c2 && { over: Rr, key: `tm-scrim` } })), d2 = (e3, t2 = 700) => ({ px: Q(i2, e3), weight: t2, color: `#ffffff` }), f2 = new Ar(i2, { seal: true, h: $(i2, c2 ? 14.6 : 21), px: Q(i2, c2 ? 9.3 : 12.4), padX: $(i2, c2 ? 7 : 9), icon: $(i2, c2 ? 10 : 14), retry: () => L(`contestInfo`, { id: o2 }) }), p2 = () => {
    let e3 = new z(i2, { dir: `row`, align: `center`, justify: `center`, gap: $(i2, c2 ? 3 : 4), h: $(i2, c2 ? 14.5 : 21), pad: [0, $(i2, c2 ? 7 : 8)], ...c2 && { minW: $(i2, 76) } }, `tm-room`, { r: H.pill, fill: `#e6eefc`, drop: [[1, 2, _t(0.18)]] });
    return s2.def.allLevels || e3.add(new yt(i2, $(i2, c2 ? 11 : 15), `three-friends`)), e3.add(new B(i2, {}, { px: Q(i2, c2 ? 9.3 : 12.4), weight: 800, color: R.navy700 }, s2.def.allLevels ? k(`ui.contest.allLevelsOne`) : dt(o2, s2.tier))), s2.def.allLevels || kn(e3, s2.roomRule), e3;
  }, m2 = () => new Yt(i2, {}, k(`ui.contest.rules`, { name: ut(o2) }), ir(o2, s2), $(i2, c2 ? 15 : 20)), h2 = { skin: Ut, ink: R.navy900, icon: ``, dims: { minW: $(i2, c2 ? 103 : 171), pad: [0, $(i2, c2 ? 5 : 12)] }, px: Q(i2, c2 ? 10.2 : 16.2) }, g2 = $(i2, c2 ? 30 : 38.5), _2 = (e3) => (e3.lay.h = g2, e3), v2 = new V(i2, { dir: `col`, align: `stretch`, gap: $(i2, 4) }), y2 = v2.add(new z(i2, { dir: `row`, align: `center`, justify: `center`, gap: $(i2, 5), pad: [$(i2, 4), $(i2, 9)] }, `tm-lock`, { r: H.pill, fill: `rgba(255,255,255,0.94)`, drop: [[2, 0, _t(0.25)]] }));
  y2.add(new yt(i2, $(i2, c2 ? 11 : 14), `padlock`, R.ink700));
  let b2 = y2.add(new W(i2, { shrink: 1 }, { px: Q(i2, c2 ? 8.8 : 12.5), weight: 700, color: R.ink700, align: `center` }, 1.25)), x2 = v2.add(new V(i2, { dir: `col`, align: `stretch` }));
  J(x2, () => `${!!N.guild}|${!Z(o2).why}`, () => {
    if (!N.guild) _2(x2.add(Dr(i2)).set(h2));
    else if (!Z(o2).why) {
      let e3 = x2.add(new q(i2, {}, { size: `lg`, variant: `gold`, text: k(`ui.contest.enter`, { map: tr(o2) }), ...h2 }, () => Zn(r2, { map: s2.def.map, instance: ee(o2, Z(o2).tier) }, () => L(`contestJoin`, { id: o2 }))));
      Y(e3, () => _2(e3.set({ busy: r2.joining.on })), a2);
    }
  }, a2);
  let S2 = (e3, n3) => {
    let r3 = ``;
    Y(e3, () => {
      let i3 = I.msg[o2], a3 = JSON.stringify([i3?.phase, i3?.me, i3?.guild]);
      a3 !== r3 && (r3 = a3, t(() => {
        e3.clear(), e3.shown = i3?.phase === `live` && !!(i3.me || i3.guild), e3.shown && i3 && n3(i3);
      }));
    }, a2);
  }, C2 = (e3) => !!e3.me && e3.me.pts < 10, w2 = (e3) => C2(e3) ? k(`ui.contest.capNeed`, { n: Xe(10) }) : k(`ui.contest.capMyPts`);
  if (c2) {
    let e3 = u2.add(new V(i2, { abs: { x: $(i2, 10), y: $(i2, 6) }, dir: `col`, align: `start`, gap: $(i2, 5) }));
    e3.add(new B(i2, {}, { ...d2(13, 800), halo: R.navy900, stroke: 2.5, shadowY: 1 }, ut(o2))), e3.add(new V(i2, { dir: `row` })).add(f2);
    let t2 = e3.add(new V(i2, { dir: `row`, align: `center`, gap: $(i2, 4) }));
    s2.tier >= 0 && t2.add(p2()), t2.add(m2());
    let n3 = u2.add(new z(i2, { abs: { r: 0, y: $(i2, 2) }, w: $(i2, 104), dir: `col`, align: `center`, gap: 0, pad: [$(i2, 8), $(i2, 6), $(i2, 3), $(i2, 6)] }, `tm-veil-m`, Ir));
    n3.add(new B(i2, {}, d2(9.7, 800), P.bossShort(`minhChuLangTieu`) ?? P.monster(`minhChuLangTieu`)));
    let r3 = n3.add(new V(i2, { dir: `col`, align: `stretch`, gap: 0 }));
    S2(r3, (e4) => {
      let t3 = () => r3.add(new z(i2, { h: 1, w: $(i2, 86), dy: 0 }, `tm-rule`, Lr)), n4 = (e5, t4, n5, a3 = `#ffffff`) => {
        let o3 = r3.add(new V(i2, { dir: `col`, align: `center`, pad: [$(i2, 2), 0, $(i2, 3), 0] }));
        o3.add(new W(i2, { shrink: 1 }, { px: Q(i2, 8.5), weight: 700, color: a3 === `#ffffff` ? `#e8eefc` : a3, align: `center` }, 1.15, 2, e5)).setWrap($(i2, 92)), o3.add(new B(i2, {}, { px: Q(i2, n5), weight: 800, color: a3 }, t4));
      };
      if (e4.guild) {
        let a3 = r3.add(new V(i2, { dir: `row`, align: `center`, justify: `center`, gap: $(i2, 5), pad: [$(i2, 4), 0, $(i2, 3), 0] }));
        a3.add(new Cn(i2, {}, $(i2, 12), e4.guild.rank)), a3.add(new B(i2, {}, { px: Q(i2, 8.5), weight: 700, color: `#e8eefc` }, k(`ui.contest.capGuildRank`))), a3.add(new B(i2, { dx: $(i2, 6) }, d2(14.5, 800), String(e4.guild.rank))), t3(), n4(k(`ui.contest.capGuildPts`), Xe(e4.guild.pts), 17.5);
      }
      e4.me && (t3(), n4(w2(e4), Xe(e4.me.pts), 13, C2(e4) ? R.rose200 : `#ffffff`), t3(), n4(k(`ui.contest.capMyRank`), String(e4.me.rank), 14)), t3();
    }), u2.add(new V(i2, { abs: { r: $(i2, 5), b: $(i2, 19.5) }, minW: $(i2, 103), dir: `col`, align: `stretch` })).add(v2);
  } else {
    let e3 = u2.add(new z(i2, { abs: { x: 0, b: $(i2, 11.5) }, minW: $(i2, 244), dir: `col`, align: `start`, gap: 0, pad: [$(i2, 7), $(i2, 14), $(i2, 9), $(i2, 20)] }, `tm-veil-l`, Pr));
    e3.add(new B(i2, {}, { ...d2(21, 800), shadowY: 1 }, ut(o2)));
    let t2 = e3.add(new V(i2, { dir: `row`, align: `center`, gap: $(i2, 8), pad: [$(i2, 10), 0, 0, 0] }));
    t2.add(f2), s2.tier >= 0 && t2.add(p2()), t2.add(m2());
    let n3 = e3.add(new V(i2, { dir: `col`, align: `start`, gap: 0 }));
    S2(n3, (e4) => {
      let t3 = (e5, t4, r4, a3, o3, s3 = `#ffffff`) => {
        let c4 = n3.add(new V(i2, { dir: `row`, align: `center`, gap: $(i2, o3), pad: [0, 0, 0, $(i2, a3)] }));
        c4.add(new B(i2, {}, { px: Q(i2, 16), weight: 700, color: `#eef2fc` }, e5)), c4.add(new B(i2, {}, { px: Q(i2, r4), weight: 800, color: s3 }, t4));
      };
      if (e4.guild && (n3.add(new V(i2, { h: $(i2, 6) })), t3(k(`ui.contest.capGuildRank`), String(e4.guild.rank), 31, 9, 21), t3(k(`ui.contest.capGuildPts`), Xe(e4.guild.pts), 21, 0, 14)), e4.me) {
        let t4 = n3.add(new V(i2, { dir: `row`, align: `center`, gap: $(i2, 5), pad: [$(i2, 4), 0, 0, 0] })), r4 = C2(e4) ? R.rose200 : `#dfe7fa`;
        t4.add(new B(i2, {}, { px: Q(i2, 12), weight: 700, color: r4 }, w2(e4))), t4.add(new B(i2, {}, { px: Q(i2, 14), weight: 800, color: C2(e4) ? R.rose200 : `#ffffff` }, Xe(e4.me.pts))), t4.add(new B(i2, {}, { px: Q(i2, 12), weight: 700, color: `#dfe7fa` }, `· ${k(`ui.contest.capMyRank`)}`)), t4.add(new B(i2, {}, d2(14, 800), String(e4.me.rank)));
      }
    });
    let r3 = u2.add(new z(i2, { abs: { r: 0, b: $(i2, 13.5) }, minW: $(i2, 203), dir: `col`, align: `center`, gap: 0, pad: [$(i2, 7), $(i2, 16), $(i2, 5.5), $(i2, 20)] }, `tm-veil-r`, Fr));
    r3.add(new B(i2, {}, { ...d2(17.2, 800), shadowY: 1 }, k(`ui.contest.rankPrize`)));
    let c3 = r3.add(new V(i2, { dir: `row`, justify: `center`, pad: [$(i2, 9), 0, $(i2, 8.5), 0] }));
    J(c3, () => {
      let e4 = Z(o2);
      return `${e4.myTier}|${e4.level}|${e4.element}`;
    }, () => {
      let e4 = Z(o2), t3 = nr()[Math.max(0, e4.myTier)];
      c3.add(new _n(i2, { gap: $(i2, 15) }, rr(t3.r, e4.level, e4.element), $(i2, 56), { exact: true }));
    }, a2), r3.add(v2), v2.lay.minW = $(i2, 171);
  }
  Y(u2, () => {
    F.sec;
    let e3 = Z(o2), t2 = e3.m, n3 = N.guild ? e3.why : ``;
    f2.sync({ phase: t2?.phase, startsAt: t2?.startsAt, endsAt: t2?.endsAt }), y2.shown = !!n3, b2.text = n3, b2.setWrap($(i2, c2 ? 90 : 150)), v2.shown = !!n3 || x2.kids.some((e4) => e4.shown);
  }, a2);
}
function Br(e2, n2, r2) {
  let i2 = e2.root, a2 = (t2) => e2.crash(t2), o2 = `thanTuong`, s2 = Z(o2), c2 = j.narrow && !j.short, l2 = j.narrow && j.short, u2 = O(`art/than-tuong-stage`) ? Pe(`art/than-tuong-stage`) : O(`map/${s2.def.map}`) ? Pe(`map/${s2.def.map}`) : ``, d2 = n2.add(new V(i2, { dir: `col`, align: `stretch`, gap: $(i2, c2 ? 6 : 4), pad: [0, 0, $(i2, c2 ? 6 : 14), 0] })), f2 = d2.add(new kr(i2, { h: $(i2, c2 ? 231 : l2 ? 172 : 220), dir: `col`, justify: `end`, align: `stretch`, pad: [0, 0, $(i2, c2 ? 6.5 : 10), c2 ? 0 : $(i2, 14)] }, { url: u2, r: $(i2, c2 ? 8 : 11), focus: c2 ? [0.5, 0.42] : [0.5, 0.36], bleed: $(i2, c2 ? 2.5 : 10.5) })), p2 = f2.add(new V(i2, { abs: c2 ? { x: $(i2, 8.5), y: $(i2, 7) } : { x: $(i2, 9.5), y: $(i2, 3) }, dir: `col`, align: `start`, gap: $(i2, c2 ? 4 : 5) }));
  p2.add(new B(i2, {}, { px: Q(i2, c2 ? 12.9 : 22.1), weight: 800, color: `#ffffff`, halo: R.navy900, stroke: c2 ? 3 : 4, shadowY: c2 ? 1 : 2 }, ut(o2)));
  let m2 = p2.add(new V(i2, { dir: `row`, align: `center`, gap: $(i2, c2 ? 7 : 9) })), h2 = m2.add(new Ar(i2, { seal: true, h: $(i2, c2 ? 16.5 : 26), px: Q(i2, c2 ? 9.1 : 14.6), padX: $(i2, c2 ? 6 : 11), icon: $(i2, c2 ? 10 : 18), retry: () => L(`contestInfo`, { id: o2 }) }));
  if (s2.tier >= 0) {
    let e3 = m2.add(new z(i2, { dir: `row`, align: `center`, gap: $(i2, 4), h: $(i2, c2 ? 15.5 : 23), pad: [0, $(i2, c2 ? 7 : 11)] }, `tt-room`, { r: H.pill, fill: `#eef3fb`, drop: [[2, 2, _t(0.18)]] }));
    s2.def.allLevels || e3.add(new yt(i2, $(i2, c2 ? 10 : 15), `three-friends`)), e3.add(new B(i2, {}, { px: Q(i2, c2 ? 8.1 : 11.7), weight: 700, color: R.navy800 }, s2.def.allLevels ? k(`ui.contest.allLevelsOne`) : dt(o2, s2.tier))), s2.def.allLevels || kn(e3, s2.roomRule);
  }
  m2.add(new Yt(i2, {}, k(`ui.contest.rules`, { name: ut(o2) }), ir(o2, s2), $(i2, c2 ? 17 : 30)));
  let g2 = e2.inner(), _2 = Math.min($(i2, c2 ? 105 : 116), Math.floor((g2 - 8) / (c2 ? 3 : 6))), v2 = Math.min($(i2, c2 ? 62 : l2 ? 74 : 100), Math.round(_2 * (c2 ? 0.6 : 0.86))), y2 = f2.add(new V(i2, { dir: `col`, align: `center`, gap: $(i2, 7) }));
  J(y2, () => JSON.stringify(I.msg[o2]?.bosses ?? []), () => {
    let e3 = I.msg[o2], t2 = null;
    s2.def.bosses.forEach((n3, r3) => {
      (!t2 || c2 && r3 % 3 == 0) && (t2 = y2.add(new V(i2, { dir: `row`, align: `end`, justify: `center` }))), Vr(t2, n3.monster, P.bossShort(n3.monster) ?? ``, !!e3?.bosses?.find((e4) => e4.id === n3.monster)?.dead, _2, v2, c2);
    });
  }, a2);
  let b2 = d2.add(new V(i2, c2 ? { dir: `col`, align: `stretch`, gap: $(i2, 7) } : { dir: `row`, align: `center`, justify: `end`, gap: $(i2, 9), pad: [0, $(i2, 7), 0, $(i2, 7)] })), x2 = b2.add(new V(i2, { dir: `row`, align: `center`, ...c2 ? {} : { grow: 1, shrink: 1 } })), S2 = $(i2, 112), C2 = b2.add(new V(i2, c2 ? { dir: `col`, align: `stretch`, gap: $(i2, 6) } : { dir: `row`, align: `center`, gap: $(i2, 8), shrink: 0 })), w2 = C2.add(new z(i2, { dir: `row`, align: `center`, justify: `center`, gap: $(i2, 6), pad: [$(i2, 5), $(i2, 12)] }, `tt-lock`, { r: H.pill, fill: R.sky150, drop: [[1, 2, _t(0.12)]] }));
  w2.add(new yt(i2, $(i2, c2 ? 12 : 16), `padlock`, R.ink700));
  let T2 = w2.add(new W(i2, { shrink: 1 }, { px: Q(i2, c2 ? 11 : 14), weight: 700, color: R.ink700 }, 1.3)), te2 = C2.add(new V(i2, { dir: c2 ? `col` : `row`, align: c2 ? `stretch` : `center` })), ne2 = { skin: Ut, ink: R.navy900, ...!c2 && { dims: { minW: $(i2, 223) } }, px: Q(i2, c2 ? 11 : 13.8), iconSize: $(i2, c2 ? 13 : 19) }, E2 = $(i2, c2 ? 29.5 : 40), re2 = (e3) => (e3.lay.h = E2, e3);
  J(te2, () => `${!!N.guild}|${!Z(o2).why}`, () => {
    if (!N.guild) re2(te2.add(Dr(i2)).set(ne2));
    else if (!Z(o2).why) {
      let e3 = te2.add(new q(i2, {}, { size: `lg`, variant: `gold`, icon: `crossed-swords`, text: k(`ui.contest.enter`, { map: tr(o2) }), ...ne2 }, () => Zn(r2, { map: s2.def.map, instance: ee(o2, Z(o2).tier) }, () => L(`contestJoin`, { id: o2 }))));
      Y(e3, () => re2(e3.set({ busy: r2.joining.on })), a2);
    }
  }, a2), Y(f2, () => {
    F.sec;
    let e3 = Z(o2), t2 = e3.m, n3 = N.guild ? e3.why : ``;
    h2.sync({ phase: t2?.phase, startsAt: t2?.startsAt, endsAt: t2?.endsAt }), w2.shown = !!n3, T2.text = n3, T2.setWrap(c2 ? g2 - $(i2, 50) : $(i2, 300)), C2.shown = !!n3 || te2.kids.some((e4) => e4.shown);
  }, a2);
  let ie2 = ``;
  Y(x2, () => {
    let e3 = I.msg[o2], n3 = JSON.stringify([e3?.phase, e3?.me, e3?.guild]);
    n3 !== ie2 && (ie2 = n3, t(() => {
      if (x2.clear(), x2.shown = e3?.phase === `live` && !!(e3.me || e3.guild), !x2.shown || !e3) return;
      let t2 = (e4, t3, n4 = R.navy900) => {
        x2.kids.length && x2.add(new z(i2, { w: 1.5, h: $(i2, c2 ? 26 : 34) }, `tt-rule`, { r: 1, fill: R.sky300 }));
        let r3 = x2.add(new V(i2, c2 ? { dir: `col`, align: `center`, grow: 1, w: 0, shrink: 1 } : { dir: `col`, align: `center`, w: S2, shrink: 1 }));
        r3.add(new B(i2, {}, { px: Q(i2, c2 ? 12.5 : 19.3), weight: 800, color: n4 }, e4)), r3.add(new W(i2, { shrink: 1 }, { px: Q(i2, c2 ? 10.5 : 12.5), weight: 600, color: n4 === R.navy900 ? R.ink500 : n4, align: `center` }, 1.2, 2, t3)).setWrap($(i2, c2 ? 84 : 116));
      };
      if (e3.guild && (t2(String(e3.guild.rank), k(`ui.contest.capGuildRank`)), t2(Xe(e3.guild.pts), k(`ui.contest.capGuildPts`))), e3.me) {
        let n4 = e3.me.pts < 10;
        t2(Xe(e3.me.pts), n4 ? k(`ui.contest.capNeed`, { n: Xe(10) }) : k(`ui.contest.capMyPts`), n4 ? R.rose600 : R.navy900), t2(String(e3.me.rank), k(`ui.contest.capMyRank`));
      }
    }));
  }, a2);
}
function Vr(e2, t2, n2, r2, i2, a2, o2, s2) {
  let c2 = e2.root, l2 = e2.add(new V(c2, { dir: `col`, align: `center`, w: i2 })), u2 = Math.round(i2 * 0.95), d2 = l2.add(new V(c2, { w: u2, h: a2 })), f2 = Math.round(u2 * 0.78), p2 = Math.round(a2 * 0.14);
  if (d2.add(new Ct(c2, { abs: { x: (u2 - f2) / 2, y: a2 - p2 * 0.75 }, w: f2, h: p2 }, (e3, t3, n3, r3) => {
    e3.save(), e3.translate(n3 / 2, r3 / 2), e3.scale(n3 / 2, r3 / 2);
    let i3 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
    i3.addColorStop(0, `rgba(70,45,20,0.42)`), i3.addColorStop(0.6, `rgba(70,45,20,0.22)`), i3.addColorStop(1, `rgba(70,45,20,0)`), e3.fillStyle = i3, e3.beginPath(), e3.arc(0, 0, 1, 0, Math.PI * 2), e3.fill(), e3.restore();
  }, 12)), O(`mob/${t2}`) ? d2.add(new mn(c2, { abs: { x: 0, y: 0 }, w: u2, h: a2 }, Pe(`mob/${t2}`), { pos: [0.5, 1], filter: r2 ? `saturate(0) brightness(1.08)` : `` })) : d2.add(new V(c2, { abs: { x: 0, y: 0 }, w: u2, h: a2, dir: `row`, justify: `center`, align: `end` })).add(new X(c2, `than-tuong`, Math.round(a2 * 0.5))), r2) {
    let e3 = new z(c2, { dir: `row`, align: `center`, pad: [$(c2, o2 ? 1 : 1.5), $(c2, o2 ? 6 : 8)] }, o2 ? `tt-dead-m` : `tt-dead`, o2 ? { r: H.pill, fill: `#ffffff`, drop: [[1, 2, _t(0.2)]] } : { r: H.pill, fill: R.rose600, drop: [[1, 2, _t(0.2)]] });
    e3.add(new B(c2, {}, { px: Q(c2, o2 ? 10 : 13), weight: 800, color: o2 ? R.rose600 : `#ffffff` }, k(`ui.dmg.done`))), o2 ? d2.add(new V(c2, { abs: { r: $(c2, 2), y: $(c2, 9) } })).add(e3) : d2.add(new V(c2, { abs: { x: 0, b: $(c2, 5) }, w: u2, dir: `row`, justify: `center` })).add(e3);
  }
  return s2 ? G(l2.add(new B(c2, { dy: -s2.dy }, s2.st, n2)), s2.st.px, i2, 0.7) : l2.add(new An(c2, { dy: -$(c2, 2) }, n2, ``, void 0, Q(c2, o2 ? 11 : 11.6))), l2;
}
var Hr = `#ffd04a`, Ur = { r: 8, fill: `#fdf1d0` }, Wr = (e2) => ({ r: e2, lipCurve: true, fill: [[0, `#fff8e2`], [1, `#fcebbd`]], lip: [1.5, `#e9cf8e`], drop: [[1, 3, _t(0.14)]] });
function Gr(e2) {
  let t2 = Z(e2).board.map((e3, t3) => ({ ...e3, rank: t3 + 1 })), n2 = N.guild?.name ?? ``, r2 = t2.slice(0, 6), i2 = t2.findIndex((e3) => e3.name === n2);
  return i2 >= 6 && (r2[5] = t2[i2]), { six: r2, mine: n2 };
}
var Kr = (e2) => {
  let t2 = nr()[Math.max(0, Z(e2).myTier)];
  return t2.r === 99 ? k(`ui.contest.prizeRest`) : k(`ui.contest.prizeRank`, { rank: t2.r === 4 ? `4–10` : String(t2.r) });
};
function qr(e2, t2, n2, r2) {
  let [i2, a2] = n2 === 1 ? [`#d99a1e`, `#ffe08a`] : n2 === 2 ? [`#93a6c4`, `#eef3fa`] : n2 === 3 ? [`#c7743c`, `#ffd2ad`] : [`#3f7fd6`, `#e8f1ff`], o2 = new z(e2, { w: t2, h: t2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `ct-coin-${n2 > 3 ? 4 : n2}`, { r: H.pill, fill: a2, border: [Math.max(1.5, t2 * 0.1), i2] });
  return o2.add(new B(e2, {}, { px: r2, weight: 900, color: n2 > 3 ? `#1f4fae` : R.navy900 }, String(n2))), o2;
}
var Jr = class extends V {
  plate;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `row`, align: `center`, ...t2 }), this.plate = n2 ? this.add(new z(e2, { abs: { x: 0, y: 0 } }, r2, n2)) : null;
  }
  arrange(e2, t2, n2, r2) {
    this.plate && (this.plate.lay.w = n2, this.plate.lay.h = r2, this.plate.measure()), super.arrange(e2, t2, n2, r2);
  }
};
function Yr(e2, t2, n2, r2, i2) {
  let a2 = r2 ? i2.look === `flat` ? Ur : Wr(i2.h * 0.22) : i2.look === `flat` ? null : Gn(i2.h * 0.22), o2 = new Jr(e2, { w: i2.w || void 0, h: i2.h, gap: i2.gap, pad: [0, i2.padR, 0, i2.padL] }, a2, `ct-line-${i2.look}-${+r2}`);
  o2.add(i2.coin ? qr(e2, i2.medal, n2.rank, i2.medal * 0.6) : new Cn(e2, { shrink: 0 }, i2.medal, n2.rank)), i2.emb && o2.add(new wn(e2, { shrink: 0 }, { emblem: n2.emblem, size: i2.emb }));
  let s2 = (i2.lines ?? 1) > 1, c2 = o2.add(s2 ? new W(e2, { grow: 1, shrink: 1, w: 0 }, { px: i2.name, weight: 700, color: R.ink900 }, 1.12, i2.lines, n2.name) : new B(e2, { shrink: 0 }, { px: i2.name, weight: 700, color: R.ink900 }, n2.name));
  o2.add(new V(e2, { grow: 1 }));
  let l2 = [];
  t2 === `thanTuong` && l2.push(o2.add(new B(e2, { shrink: 0 }, { px: i2.gen, weight: 600, color: R.ink500 }, k(`ui.contest.genCount`, { n: n2.bosses })))), l2.push(o2.add(new B(e2, { shrink: 0 }, { px: i2.pts, weight: 800, color: R.ink900 }, Xe(n2.pts))));
  let u2 = i2.medal + (i2.emb ? i2.emb + i2.gap : 0) + i2.gap, d2 = l2.reduce((e3, t3) => (t3.measure(), e3 + t3.mw + i2.gap), 0), f2 = Math.max(20, (i2.w || 200) - i2.padL - i2.padR - u2 - d2 - i2.gap);
  if (s2) c2.setWrap(f2);
  else if (c2.measure(), c2.mw > f2) {
    let e3 = i2.name * f2 * 0.96 / c2.mw;
    c2.style({ px: Math.max(9, e3) }), e3 < 9 && (c2.lay.shrink = 1);
  }
  return o2;
}
var Xr = (e2, t2, n2, r2) => qt(e2, t2, void 0, { px: n2, pip: r2 });
function Zr(e2, t2, n2, r2, i2) {
  let a2 = new V(e2, { dir: `row`, align: `center`, gap: i2, w: r2 });
  return a2.add(new B(e2, { shrink: 0 }, n2, t2)), a2.add(new z(e2, { grow: 1, h: 2 }, `ct-art-rule`, { r: 1, fill: `rgba(255,255,255,0.75)` })), a2;
}
function Qr(e2, t2, n2, r2, i2 = {}) {
  let a2 = new Jr(e2, { gap: i2.gap ?? Math.round(n2 * 0.35), h: i2.h, w: i2.w, justify: i2.end ? `end` : i2.w ? `center` : `start`, pad: [0, i2.pad ?? 0] }, i2.face ?? null, `ct-prize-line`), o2 = Z(t2), s2 = nr()[Math.max(0, o2.myTier)], c2 = ae(t2, s2.r);
  r2 >= 1 && (a2.add(new yt(e2, r2, `open-treasure-chest`)).lay.shrink = 0), c2 && (a2.add(new B(e2, { shrink: 0 }, { px: n2, weight: 800, color: `#2563c9` }, k(`ui.contest.lotCount`, { n: c2 }))), a2.add(new B(e2, { shrink: 0 }, { px: n2, weight: 800, color: R.ink700 }, `·`)));
  let l2 = a2.add(new B(e2, {}, { px: n2, weight: 800, color: R.ink900 }, k(`ui.contest.tierExp`, { n: A(f(s2.r)) })));
  if (a2.add(new B(e2, { shrink: 0 }, { px: n2 * 1.1, weight: 900, color: R.ink900 }, `›`)), i2.w) {
    let e3 = a2.kids.filter((e4) => !e4.lay.abs), t3 = e3.filter((e4) => e4 !== l2).reduce((e4, t4) => (t4.measure(), e4 + t4.mw), 0) + (e3.length - 1) * (a2.lay.gap ?? 0);
    l2.measure(), G(l2, n2, i2.w - 2 * (i2.pad ?? 0) - t3 - 2, 0.55);
  }
  return a2.onTap(() => Nr(a2, t2)), a2;
}
function $r(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = I.msg[n2];
  if (!a2 || a2.phase !== `live` || !(a2.me || a2.guild)) return;
  let o2 = !!a2.me && a2.me.pts < 10, s2 = [];
  a2.guild && s2.push([String(a2.guild.rank), k(`ui.contest.capGuildRank`), r2.big, Hr], [Xe(a2.guild.pts), k(`ui.contest.capGuildPts`), r2.num, `#ffffff`]), a2.me && s2.push([Xe(a2.me.pts), o2 ? k(`ui.contest.capNeed`, { n: Xe(10) }) : k(`ui.contest.capMyPts`), r2.num, o2 ? R.rose200 : `#ffffff`], [String(a2.me.rank), k(`ui.contest.capMyRank`), r2.num, `#ffffff`]);
  let c2 = s2.length === 4 ? r2.xs : s2.length === 2 ? [r2.xs[1], r2.xs[2]] : r2.xs;
  s2.forEach(([n3, a3, o3, s3], l2) => {
    let u2 = new V(i2, { dir: `col`, align: `center`, gap: 0 });
    u2.add(new B(i2, {}, Un(e2.F(o3), o3, s3, 0.13, 900), n3)), u2.add(new W(i2, {}, { ...Un(e2.F(r2.cap), r2.cap, `#ffffff`, 0.2), align: `center` }, 1.1, 2, a3)).setWrap(e2.L(r2.capW)), e2.put(u2, c2[l2], r2.y, { ax: 0.5, ay: 1, to: t2 });
  });
}
function ei(e2, t2, n2, r2) {
  let i2 = zn(e2), a2 = e2.inner() + i2[1] + i2[3], o2 = 0;
  t2.area = (s2, c2, l2, u2) => {
    let [d2, f2] = t2.parent ? Kn(e2, t2.parent) : [0, 0], p2 = e2.body.content.kids[0], m2 = p2 ? Kn(e2, p2)[1] + p2.h : 0;
    return o2 = Math.max(0, f2 + c2 - m2 - t2.L(n2)), [-(d2 + s2), -o2, a2, u2 + o2 + (r2 ? i2[2] : 0)];
  }, t2.fill = (n3) => r2 ? Math.max(n3 - o2 - i2[2], e2.bodyMax(t2)) : n3 - o2;
}
function ti(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = t2.add(new V(i2, { dir: `col`, align: `stretch`, gap: 0 }));
  J(o2, () => {
    let e3 = Z(n2);
    return `${e3.open}|${!!N.guild}|${e3.tier >= 0}`;
  }, () => {
    j.narrow ? ci(e2, o2, n2, r2) : si(e2, o2, n2, r2);
  }, a2);
}
function ni(e2, t2, n2, r2, i2 = false) {
  let a2 = i2 ? new W(e2, {}, n2, 1.45, 0, ``) : new B(e2, {}, n2, ``);
  return Y(a2, () => {
    F.sec;
    let e3 = I.msg[t2], n3 = (e3?.startsAt ?? 0) - F.now;
    a2.text = e3?.startsAt ? k(`ui.contest.nextDot`, { time: Le(e3.startsAt), left: ot(Math.max(0, n3)) }) : k(`ui.contest.scheduleLoading`);
  }, r2), a2;
}
function ri(e2, t2, n2, r2, i2, a2) {
  let o2 = Z(t2), s2 = new z(e2, { dir: `row`, align: `center`, justify: `center`, gap: Math.round(a2 * 0.45), h: n2, pad: [0, a2] }, `ct-room-${Math.round(n2)}`, Gn(n2 / 2));
  return o2.def.allLevels || s2.add(new yt(e2, i2, `three-friends`)), s2.add(new B(e2, {}, { px: r2, weight: 800, color: R.navy800 }, o2.def.allLevels ? k(`ui.contest.allLevelsOne`) : dt(t2, o2.tier))), o2.def.allLevels || kn(s2, o2.roomRule), s2;
}
function ii(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = new V(e2, { w: r2, h: i2, dir: `row`, align: `center`, justify: `center` }), c2 = Z(t2);
  return J(s2, () => `${!!N.guild}|${Z(t2).why}`, () => {
    let l2 = Z(t2);
    if (!N.guild) {
      s2.add(Dr(e2)).set({ dims: { w: r2, h: i2 } }).lay.h = i2;
      return;
    }
    if (l2.why) {
      let t3 = s2.add(new z(e2, { dir: `row`, align: `center`, justify: `center`, gap: Math.round(a2 * 0.4), h: i2 * 0.82, w: r2, pad: [0, a2] }, `ct-lock`, Gn(i2 * 0.41)));
      t3.add(new yt(e2, Math.round(a2 * 1.3), `padlock`, R.ink700)), t3.add(new W(e2, { shrink: 1 }, { px: a2, weight: 700, color: R.ink700, align: `center` }, 1.2, 2, l2.why)).setWrap(r2 - a2 * 4);
      return;
    }
    let u2 = s2.add(new q(e2, {}, { size: `lg`, variant: `gold`, text: k(`ui.contest.enter`, { map: tr(t2) }), dims: { w: r2, h: i2 } }, () => Zn(n2, { map: c2.def.map, instance: ee(t2, Z(t2).tier) }, () => L(`contestJoin`, { id: t2 }))));
    Y(u2, () => {
      u2.set({ busy: n2.joining.on }), u2.lay.h = i2;
    }, o2);
  }, o2), s2;
}
var ai = (e2, t2, n2, r2, i2, a2 = false) => {
  let o2 = new q(e2, {}, { size: `lg`, variant: `line`, ...a2 && { icon: `podium-winner` }, text: `${k(`ui.act.board`)} ›`, dims: { w: n2, h: r2 }, px: i2 }, () => Er(o2, t2));
  return o2.lay.h = r2, o2;
};
function oi(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = Z(n2);
  J(t2, () => JSON.stringify(I.msg[n2]?.bosses ?? []), () => {
    let i3 = I.msg[n2], s2 = r2.xs.length;
    o2.def.bosses.forEach((n3, o3) => {
      let c2 = new V(a2, { dir: `row` });
      Vr(c2, n3.monster, P.bossShort(n3.monster) ?? ``, !!i3?.bosses?.find((e3) => e3.id === n3.monster)?.dead, e2.L(r2.colW), e2.L(r2.figH), r2.ph, { st: Un(e2.F(r2.name), r2.name, `#ffffff`, 0.16, 900), dy: e2.L(r2.nameDy) }), e2.put(c2, r2.xs[o3 % s2], r2.foot[Math.floor(o3 / s2)], { ax: 0.5, ay: 1, to: t2 });
    });
  }, i2);
}
function si(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = Z(n2), s2 = o2.open, c2 = n2 === `thanTuong`, l2 = zn(e2), u2 = e2.inner() + l2[1] + l2[3], d2 = t2.add(new qn(i2, {}, 752, 574, Math.min(1, u2 / Vn(i2, 752))));
  ei(e2, d2, 4, true);
  let f2 = (e3) => d2.L(e3), p2 = (e3) => d2.F(e3), m2 = (e3, t3 = `#ffffff`, n3) => Un(p2(e3), e3, t3, n3), h2 = d2.add(new Tt(i2, { abs: { x: 0, y: 0 } })), g2 = c2 ? [...s2 ? [] : [`art/than-tuong-stage-tam-d`], `art/than-tuong-stage`].find(O) : [`art/tien-minh-stage`, `art/win-contest`].find(O);
  d2.after = (e3) => {
    let t3 = s2 ? f2(358) : e3[3];
    h2.lay.abs = { x: e3[0], y: e3[1] }, h2.lay.w = e3[2], h2.lay.h = t3, h2.measure(), h2.arrange(e3[0], e3[1], e3[2], t3), g2 && h2.src(Pe(g2), { focus: [0.5, s2 ? c2 ? 0.55 : 0.62 : 0.5] });
  }, d2.put(new B(i2, {}, m2(s2 ? 29 : 31.6, `#ffffff`, 0.15), ut(n2)), s2 ? 21 : 15.75, s2 ? 7 : 6);
  let _2 = () => new Yt(i2, {}, k(`ui.contest.rules`, { name: ut(n2) }), ir(n2, Z(n2)), f2(s2 ? 29 : 30)), v2 = d2.put(new V(i2, { dir: `row`, align: `center`, gap: f2(8) }), s2 ? 22.5 : 46.5, s2 ? 70 : 74, { ay: 0.5 }), y2 = null;
  if (s2 ? y2 = v2.add(new Ar(i2, { seal: true, h: f2(26), px: p2(13.7), padX: f2(11), icon: f2(16), retry: () => L(`contestInfo`, { id: n2 }) })) : (v2.add(ni(i2, n2, m2(19.6), a2)), v2.add(new V(i2, { w: f2(17) }))), o2.tier >= 0 && v2.add(ri(i2, n2, f2(s2 ? 28 : 29), p2(s2 ? 14 : 13.3), f2(s2 ? 19 : 17), f2(s2 ? 11 : 15))), v2.add(_2()), y2) {
    let e3 = y2;
    Y(v2, () => {
      F.sec;
      let t3 = I.msg[n2];
      e3.sync({ phase: t3?.phase, startsAt: t3?.startsAt, endsAt: t3?.endsAt });
    }, a2);
  }
  if (c2 && oi(d2, d2.layer(), n2, s2 ? { xs: [93, 206, 319, 433, 546, 659], foot: [212], colW: 110, figH: 96, name: 15, nameDy: 9, ph: false } : { xs: [87, 211.5, 328.5, 442.5, 565.5, 682], foot: [276], colW: 119, figH: 112, name: 16.3, nameDy: 10, ph: false }, a2), s2) {
    let e3 = d2.layer();
    J(e3, () => {
      let e4 = I.msg[n2];
      return JSON.stringify([e4?.phase, e4?.me, e4?.guild]);
    }, () => $r(d2, e3, n2, { xs: [154.5, 304, 460.5, 609], y: 314, big: 56, num: 28.5, cap: 17.6, capW: 150 }), a2);
  }
  let b2 = k(s2 ? `ui.contest.boardLive` : `ui.contest.lastShort`);
  s2 ? d2.put(Xr(new V(i2, { dir: `col`, w: f2(360) }), b2, p2(15.5), f2(11)).parent, 12, 374, { ay: 0.5 }) : d2.put(Zr(i2, b2, m2(18.4), f2(518), f2(10)), 22.5, 311.5, { ay: 0.5 });
  let x2 = d2.layer();
  J(x2, () => JSON.stringify([Z(n2).board, N.guild?.name]), () => {
    let { six: e3, mine: t3 } = Gr(n2), r3 = s2 ? { w: f2(264), h: f2(35), padL: f2(4), padR: f2(8), gap: f2(7), medal: f2(29), emb: c2 ? 0 : f2(30), name: p2(12.9), pts: p2(12.7), gen: p2(11), look: `flat` } : { w: f2(252), h: f2(34.5), padL: f2(4.5), padR: f2(6), gap: f2(6.5), medal: f2(21), emb: 0, name: p2(16.8), pts: p2(12), gen: p2(10.4), look: `stick`, coin: true };
    e3.forEach((e4, a3) => {
      let o3 = Math.floor(a3 / 3), c3 = s2 ? o3 ? 284 : 8 : o3 ? 277.5 : 16.5, l3 = s2 ? 389 + a3 % 3 * 35 : 335 + a3 % 3 * 37.5;
      d2.put(Yr(i2, n2, e4, e4.name === t3, s2 && o3 ? { ...r3, w: f2(242) } : r3), c3, l3, { to: x2 });
    }), s2 && e3.length > 3 && d2.put(new z(i2, { w: 1, h: f2(98) }, `ct-col-rule`, { r: 0, fill: `#e3e8f1` }), 278, 393, { to: x2 });
  }, a2), s2 ? d2.put(Xr(new V(i2, { dir: `col`, w: f2(206) }), Kr(n2), p2(15.5), f2(11)).parent, 534.75, 374, { ay: 0.5 }) : d2.put(Zr(i2, Kr(n2), m2(18.4), f2(186), f2(10)), 554, 311.5, { ay: 0.5 });
  let S2 = d2.layer();
  if (J(S2, () => {
    let e3 = Z(n2);
    return `${e3.myTier}|${e3.level}|${e3.element}`;
  }, () => {
    let e3 = Z(n2), t3 = nr()[Math.max(0, e3.myTier)];
    d2.put(new _n(i2, { gap: f2(s2 ? 9 : 8.5) }, rr(t3.r, e3.level, e3.element), f2(s2 ? 70 : 79), { exact: true }), s2 ? 565 : 559, s2 ? 392 : 337, { to: S2 }), s2 ? d2.put(Qr(i2, n2, p2(11), f2(19), { w: f2(212) }), 533, 481, { ay: 0.5, to: S2 }) : d2.put(Qr(i2, n2, p2(11), f2(17), { face: Gn(f2(11)), h: f2(23), pad: f2(4), gap: f2(4.5), w: f2(197) }), 546, 429, { to: S2 });
  }, a2), s2) {
    d2.put(ii(i2, n2, r2, f2(349), f2(56), p2(14), a2), 81, 511, { band: 2 }), d2.put(ai(i2, n2, f2(221), f2(51), p2(19), true), 449, 513.5, { band: 2 });
    return;
  }
  let C2 = d2.layer();
  J(C2, () => JSON.stringify(Z(n2).m?.last?.mine ?? null), () => {
    let e3 = Z(n2).m?.last?.mine;
    if (!e3) return;
    let t3 = new Jr(i2, { w: f2(247.5), h: f2(36), gap: f2(9), pad: [0, f2(12), 0, f2(10)] }, Gn(f2(18)), `ct-me-pill`);
    t3.add(new Ot(i2, { shrink: 0 }, { name: M.name, sect: M.sect, gender: M.appearance?.gender, realm: M.realm ?? 0, size: f2(28), ring: `realm` }));
    let r3 = t3.add(new B(i2, { shrink: 1 }, { px: p2(13.7), weight: 800, color: R.navy900 }, k(`ui.contest.meRow`, { rank: e3.rank, pts: Xe(e3.pts) })));
    r3.measure(), G(r3, p2(13.7), f2(190), 0.7), d2.put(t3, 37.5, 458, { to: C2 });
  }, a2);
  let w2 = d2.put(new V(i2, { dir: `row`, align: `center`, gap: f2(16.5) }), 63.5, 530.5, { right: true, ax: 1, ay: 0.5, band: 2 }), T2 = N.guild && o2.tier >= 0 ? k(`ui.contest.opensAt`, { time: o2.times.join(` · `) }) : o2.why, ee2 = w2.add(new B(i2, { shrink: 1 }, m2(14.6), T2));
  ee2.measure(), G(ee2, p2(14.6), f2(560), 0.65), N.guild || w2.add(Dr(i2)).set({ dims: { h: f2(40.5) } }), w2.add(ai(i2, n2, f2(148.5), f2(40.5), p2(15.5)));
}
function ci(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = Z(n2), s2 = o2.open, c2 = n2 === `thanTuong`, l2 = zn(e2), u2 = e2.inner() + l2[1] + l2[3], d2 = c2 ? s2 ? 318 : 257 : s2 ? 251.3 : 196, f2 = t2.add(j.touch && j.narrow && !j.short ? guildContestPortraitStage(i2, d2, u2 / Vn(i2, 374.7), s2 ? 63 : 56) : new qn(i2, {}, 374.7, d2, u2 / Vn(i2, 374.7)));
  ei(e2, f2, 4.7, false);
  let p2 = (e3) => f2.L(e3), m2 = (e3) => f2.F(e3), h2 = (e3, t3 = `#ffffff`, n3) => Un(m2(e3), e3, t3, n3), g2 = f2.add(new Tt(i2, { abs: { x: 0, y: 0 } })), _2 = c2 ? [`art/than-tuong-stage-tam-m`, `art/than-tuong-stage`].find(O) : [`art/tien-minh-stage`, `art/win-contest`].find(O);
  f2.header && f2.put(f2.header, 10.5, 5);
  f2.after = (e3) => {
    g2.lay.abs = { x: e3[0], y: e3[1] }, g2.lay.w = e3[2], g2.lay.h = e3[3], g2.measure(), g2.arrange(e3[0], e3[1], e3[2], e3[3]), _2 && g2.src(Pe(_2), { focus: [0.5, c2 ? 0.35 : s2 ? 0.5 : 0.3] });
  };
  let guildTitle = new B(i2, {}, h2(c2 ? 17.7 : 16.8, `#ffffff`, 0.17), ut(n2));
  f2.header ? f2.header.add(guildTitle) : f2.put(guildTitle, s2 && !c2 ? 12 : 10.5, s2 && !c2 ? 4.5 : 5);
  let v2 = () => new Yt(i2, {}, k(`ui.contest.rules`, { name: ut(n2) }), ir(n2, Z(n2)), p2(19));
  if (s2) {
    let e3 = new Ar(i2, { seal: true, h: p2(18), px: m2(10), padX: p2(8), icon: p2(11), retry: () => L(`contestInfo`, { id: n2 }) });
    f2.header ? f2.header.add(e3) : f2.put(e3, 12.3, 30.3);
    Y(e3, () => {
      F.sec;
      let t3 = I.msg[n2];
      e3.sync({ phase: t3?.phase, startsAt: t3?.startsAt, endsAt: t3?.endsAt });
    }, a2);
  } else {
    let e3 = ni(i2, n2, h2(12.4), a2, !!f2.header);
    f2.header ? (f2.headerStatus = e3, f2.header.add(e3)) : f2.put(e3, 14.8, 29);
  }
  let guildControls = new V(i2, { dir: `row`, align: `center`, gap: p2(7) }), y2 = f2.header ? f2.header.add(guildControls) : f2.put(guildControls, s2 ? 12 : 19, s2 ? 63 : 56, { ay: 0.5 });
  if (o2.tier >= 0 && y2.add(ri(i2, n2, p2(s2 ? 21 : 19.5), m2(s2 ? 10.6 : 9), p2(13), p2(s2 ? 8 : 9))), y2.add(f2.header ? f2.helpSlot(v2()) : v2()), c2 && oi(f2, f2.layer(), n2, { xs: [79.4, 187.7, 297.8], foot: s2 ? [149, 240] : [157, 248], colW: 105, figH: 77, name: 12.1, nameDy: 7, ph: true }, a2), s2) {
    let e3 = f2.layer();
    J(e3, () => {
      let e4 = I.msg[n2];
      return JSON.stringify([e4?.phase, e4?.me, e4?.guild]);
    }, () => $r(f2, e3, n2, { xs: [59.6, 145.1, 236.5, 324.5], y: d2 - 10, big: 34, num: 19.9, cap: 11.1, capW: 82 }), a2);
  }
  let b2 = t2.add(new V(i2, { dir: `col`, align: `stretch`, gap: p2(5), pad: [p2(8), 0, 0, 0] }));
  Xr(b2, k(s2 ? `ui.contest.boardLive` : `ui.contest.lastShort`), m2(s2 ? 11.8 : 12.8), p2(8));
  let x2 = b2.add(new V(i2, { dir: `col`, align: `stretch`, gap: p2(s2 ? 2 : 0) }));
  if (J(x2, () => JSON.stringify([Z(n2).board, N.guild?.name]), () => {
    let { six: t3, mine: r3 } = Gr(n2);
    if (s2) {
      let a3 = Math.floor((e2.inner() - p2(4)) / 2) - 1;
      for (let e3 = 0; e3 < Math.min(3, t3.length); e3++) {
        let o3 = x2.add(new V(i2, { dir: `row`, align: `stretch`, gap: p2(4) }));
        for (let s3 of [t3[e3], t3[e3 + 3]]) {
          if (!s3) {
            o3.add(new V(i2, { w: a3 }));
            continue;
          }
          o3.add(Yr(i2, n2, s3, s3.name === r3, { w: a3, h: p2(30.5), padL: p2(4), padR: p2(7), gap: p2(4), medal: p2(17.5), emb: p2(21.5), name: m2(10.4), pts: m2(10.3), gen: m2(9), look: `card`, lines: 2 }));
        }
      }
    } else t3.forEach((t4) => x2.add(Yr(i2, n2, t4, t4.name === r3, { w: e2.inner(), h: p2(21.3), padL: p2(5), padR: p2(5), gap: p2(5), medal: p2(15), emb: p2(17), name: m2(12.3), pts: m2(11.6), gen: m2(9.5), look: `flat` })));
  }, a2), !s2) {
    let e3 = b2.add(new V(i2, { dir: `col`, align: `stretch` }));
    J(e3, () => JSON.stringify(Z(n2).m?.last?.mine ?? null), () => {
      let t3 = Z(n2).m?.last?.mine;
      if (!t3) return;
      let r3 = e3.add(new Jr(i2, { h: p2(23), gap: p2(6), pad: [0, p2(8)] }, { r: p2(8), fill: `#fdf1d0` }, `ct-me-row`));
      r3.add(new yt(i2, p2(13), `person`)), r3.add(new B(i2, { shrink: 1 }, { px: m2(11), weight: 800, color: R.navy900 }, k(`ui.contest.meRow`, { rank: t3.rank, pts: Xe(t3.pts) })));
    }, a2);
  }
  b2.add(new V(i2, { h: p2(3) })), Xr(b2, Kr(n2), m2(s2 ? 11.8 : 12.8), p2(8));
  let S2 = b2.add(new V(i2, { dir: `col`, align: `stretch` }));
  J(S2, () => {
    let e3 = Z(n2);
    return `${e3.myTier}|${e3.level}|${e3.element}`;
  }, () => {
    let t3 = Z(n2), r3 = nr()[Math.max(0, t3.myTier)], a3 = S2.add(new Jr(i2, { h: p2(s2 ? 69 : 54), gap: p2(10), pad: [0, p2(8), 0, p2(s2 ? 14 : 16)] }, s2 ? Gn(p2(10)) : null, `ct-prize-card`)), o3 = a3.add(new _n(i2, { gap: p2(6.5), shrink: 0 }, rr(r3.r, t3.level, t3.element), p2(s2 ? 54 : 51.6), { exact: true }));
    o3.measure(), a3.add(Qr(i2, n2, m2(s2 ? 13 : 12.3), 0, { w: e2.inner() - p2(24) - o3.mw - p2(10), end: true }));
  }, a2);
  let C2 = b2.add(new V(i2, { dir: `row`, align: `center`, gap: p2(s2 ? 11.5 : 4), pad: [p2(4), p2(s2 ? 6 : 2), p2(2), p2(s2 ? 7 : 2)] }));
  if (s2) {
    C2.add(ai(i2, n2, p2(125), p2(40), m2(12.5))), C2.add(ii(i2, n2, r2, Math.min(p2(217), e2.inner() - p2(152.5)), p2(40), m2(10.5), a2));
    return;
  }
  let w2 = N.guild && o2.tier >= 0 ? k(`ui.contest.opensAt`, { time: o2.times.join(` · `) }) : o2.why;
  if (!N.guild) {
    let t3 = C2.add(new B(i2, {}, { px: m2(11), weight: 700, color: R.ink700 }, w2));
    C2.lay.dir = `col`, C2.lay.align = `center`, C2.lay.gap = p2(5), t3.measure(), G(t3, m2(11), e2.inner() - p2(8), 0.6);
    let r3 = C2.add(new V(i2, { dir: `row`, align: `center`, gap: p2(11.5), w: e2.inner() - p2(8) }));
    r3.add(ai(i2, n2, p2(125), p2(40.5), m2(12.5)));
    let a3 = r3.add(Dr(i2)).set({ dims: { h: p2(40.5) } });
    a3.lay.grow = 1, a3.lay.h = p2(40.5);
    return;
  }
  let T2 = C2.add(new B(i2, { grow: 1 }, { px: m2(10.2), weight: 700, color: R.ink700 }, w2));
  T2.measure(), G(T2, m2(10.2), e2.inner() - p2(114), 0.6), C2.add(ai(i2, n2, p2(106), p2(25), m2(11)));
}
var li = { r: 15, fill: `rgba(0,0,0,0.302)` }, ui = { r: 7, fill: `rgba(0,0,0,0.302)` }, di = { r: 1, fill: `rgba(255,255,255,0.42)` };
function fi(e2, t2, n2) {
  j.short ? pi(e2, t2, n2) : Ei(e2, t2, n2);
}
function pi(e2, n2, r2) {
  let i2 = e2.root, a2 = (t2) => e2.crash(t2), o2 = j.narrow && !j.short, s2 = n2.add(new V(i2, { dir: `col`, align: `stretch`, gap: $(i2, o2 ? 10 : 9) })), c2 = () => I.daoHoa?.phase === `live`, l2 = s2.add(new _i(i2, () => L(`daoHoaInfo`, {}))), u2 = { skin: Ut, ink: R.navy900, dims: { minW: $(i2, o2 ? 135 : 189) }, px: Q(i2, o2 ? 11 : 16.8), iconSize: $(i2, o2 ? 14 : 24) }, d2 = $(i2, o2 ? 31 : 49), f2 = (e3) => (e3.lay.h = d2, e3), p2 = new at();
  e2.onDispose(() => p2.done()), J(l2.cta, () => {
    let e3 = I.daoHoa;
    return `${!!N.guild}|${!sr()}|${c2() && $e()}|${e3?.stoked}|${e3 ? ur(e3.bonus).full : 0}|${e3?.cost}`;
  }, () => {
    let e3 = I.daoHoa;
    if (!N.guild) f2(l2.cta.add(Dr(i2)).set(u2));
    else if (e3 && c2() && $e()) {
      if (e3.stoked) l2.cta.add(new K(i2, {}, { text: k(`ui.daoHoa.stokedTag`), color: R.jade600, icon: `check-mark`, solid: true }));
      else if (ur(e3.bonus).full) l2.cta.add(new K(i2, {}, { text: k(`ui.daoHoa.fireFull`), color: R.gold600, icon: `sparkles`, solid: true }));
      else {
        let t2 = l2.cta.add(new q(i2, {}, { size: `lg`, variant: `gold`, icon: `tien-ngoc`, text: k(`ui.daoHoa.stoke`, { cost: e3.cost }), ...u2 }, () => p2.run(() => L(`daoHoaStoke`, {}), { until: () => !!I.daoHoa?.stoked })));
        Y(t2, () => {
          let e4 = I.daoHoa, n3 = e4 ? ur(e4.bonus).have : 0, r3 = e4?.cost ?? 0;
          f2(t2.set({ busy: p2.on, disabled: n3 < r3, reason: n3 < r3 ? xn(dr(n3, r3)) : void 0 }));
        }, a2);
      }
    } else if (!sr()) {
      let e4 = l2.cta.add(new q(i2, {}, { size: `lg`, variant: `gold`, icon: `dao-hoa`, text: k(`ui.daoHoa.backCourt`), ...u2 }, () => Zn(r2, { map: S, instance: String(N.guild.id) }, () => L(`daoHoaJoin`, {}))));
      Y(e4, () => f2(e4.set({ busy: r2.joining.on })), a2);
    }
  }, a2), Y(l2, () => {
    F.sec;
    let e3 = I.daoHoa;
    l2.sync({ phase: e3?.phase, startsAt: e3?.startsAt, endsAt: e3?.endsAt }, N.guild && !(c2() && $e()) ? sr() : ``);
  }, a2);
  let m2 = ``;
  Y(l2, () => {
    let e3 = I.daoHoa, n3 = JSON.stringify([e3?.phase, e3?.bonus, e3?.stokers, e3?.gained]);
    n3 !== m2 && (m2 = n3, t(() => l2.fireFacts(e3)));
  }, a2);
  let h2 = s2.add(new V(i2, { dir: `col`, align: `stretch`, gap: $(i2, o2 ? 4 : 8) })), g2 = h2.add(new V(i2, { dir: `row`, align: `center`, gap: $(i2, 6), pad: [0, 2] }));
  g2.add(new X(i2, `knot`, $(i2, o2 ? 13 : 24))), g2.add(new B(i2, { grow: 1, shrink: 1 }, { px: Q(i2, o2 ? 9.9 : 15.2), weight: 800, color: U.title }, k(`ui.daoHoa.quiz`, { n: 5 })));
  let _2 = g2.add(new B(i2, {}, { px: Q(i2, o2 ? 8.9 : 13.3), weight: 800, color: R.jade700 }, ``));
  Y(_2, () => {
    let e3 = I.quiz;
    _2.text = c2() && e3 ? k(`ui.daoHoa.myCorrect`, { c: e3.correct, n: 5 }) : ``, _2.shown = !!_2.text;
  }, a2), g2.add(new Yt(i2, {}, k(`ui.daoHoa.rules`), cr(), $(i2, o2 ? 17 : 28))), o2 && h2.add(new z(i2, { h: 1 }, `dh-hair`, gi));
  let v2 = h2.add(new V(i2, { dir: `col`, align: `stretch` }));
  J(v2, () => {
    F.sec;
    let e3 = yi(), t2 = bi(e3, F.now);
    return `${e3}|${t2.cur}|${t2.done}|${c2()}`;
  }, () => {
    let e3 = yi();
    v2.add(new xi(i2, e3, bi(e3, F.now), c2()));
  }, a2);
  let y2 = h2.add(new V(i2, { dir: o2 ? `col` : `row`, align: `stretch`, gap: o2 ? 0 : $(i2, 9), pad: [o2 ? 0 : $(i2, 4), 0, 0, 0] }));
  J(y2, () => JSON.stringify(lr()), () => {
    let e3 = lr(), t2 = Q(i2, o2 ? 9.6 : 13.3), n3 = (e4, t3) => {
      o2 && y2.add(new z(i2, { h: 1 }, `dh-hair`, gi));
      let [n4, r4] = t3 ? [`dh-pay-on`, hi] : [`dh-pay-off`, mi], a4 = o2 ? y2.add(new V(i2, { dir: `col`, align: `center`, gap: $(i2, 1), pad: [$(i2, 4), 0] })) : y2.add(new z(i2, { dir: `col`, align: `center`, gap: $(i2, 6), grow: 1, w: 0, pad: [$(i2, 8), $(i2, 10), $(i2, 10), $(i2, 10)] }, n4, r4));
      return a4.add(new B(i2, {}, { px: Q(i2, o2 ? 9.4 : 13.2), weight: 800, color: U.title }, e4)), a4;
    }, r3 = (e4, n4, r4, a4) => {
      let s4 = e4.add(new V(i2, { dir: `row`, align: `center`, gap: $(i2, 6) }));
      a4 && s4.add(a4), s4.add(new X(i2, n4, $(i2, o2 ? 11 : 20))), s4.add(new B(i2, {}, { px: t2, weight: 700, color: U.title }, r4));
    }, a3 = (e4) => `+${A(e4)} ${k(`ui.money.tuVi`)}`, s3 = n3(k(`ui.daoHoa.perRight`), false);
    r3(s3, `lightning-helix`, a3(e3.per)), r3(s3, `pagoda`, k(`ui.daoHoa.contrib`, { n: e3.contrib })), s3 = n3(k(`ui.daoHoa.allRight`, { n: 5 }), true), r3(s3, `lightning-helix`, a3(e3.all)), r3(s3, `pagoda`, k(`ui.daoHoa.contrib`, { n: e3.contrib * 5 })), s3 = n3(k(`ui.daoHoa.top3`), false), e3.top.forEach((e4, t3) => r3(s3, `lightning-helix`, a3(e4), new Cn(i2, {}, $(i2, o2 ? 11 : 19), t3 + 1))), o2 && y2.add(new z(i2, { h: 1 }, `dh-hair`, gi));
  }, a2);
  let b2 = s2.add(new V(i2, { dir: `col`, align: `stretch`, gap: $(i2, 6), pad: [o2 ? 0 : $(i2, 4), 0, 0, 0] })), x2 = b2.add(new V(i2, { dir: `row`, align: `center`, gap: $(i2, 6), pad: [0, 2] }));
  x2.add(new X(i2, `knot`, $(i2, o2 ? 13 : 24))), x2.add(new B(i2, {}, { px: Q(i2, o2 ? 10.4 : 15.2), weight: 800, color: U.title }, k(`ui.daoHoa.board`)));
  let C2 = b2.add(new V(i2, { dir: `col`, align: `stretch`, gap: Tn.gap() }));
  J(C2, () => JSON.stringify([I.quiz?.board ?? [], M.name]), () => {
    let e3 = I.quiz?.board ?? [];
    e3.forEach((e4, t2) => {
      o2 && C2.add(new z(i2, { h: 1 }, `dh-hair`, gi));
      let n3 = e4.name === M.name, r3 = C2.add(new Tn(i2, o2 ? { minH: $(i2, 30) } : { minH: $(i2, 34) }, t2 + 1, { mine: n3 && t2 >= 3, plain: o2 })).add(new V(i2, { dir: `row`, align: `center`, gap: $(i2, o2 ? 6 : 10), grow: 1, shrink: 1, pad: [2, 0] })), a3 = En();
      if (r3.add(new V(i2, { w: a3.col, dir: `row`, justify: `center`, align: `center` })).add(new Cn(i2, {}, t2 < 3 ? $(i2, o2 ? 20 : 30) : a3.badge, t2 + 1)), o2) {
        let t3 = r3.add(new V(i2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1 }));
        t3.add(new B(i2, {}, { px: Q(i2, 8.9), weight: 800, color: n3 ? R.gold800 : U.title }, e4.name)), t3.add(new B(i2, {}, { px: Q(i2, 8), weight: 600, color: U.body }, `«${e4.guild}»`));
      } else r3.add(new B(i2, { grow: 1, w: 0, shrink: 1 }, { px: Q(i2, 13.2), weight: 800, color: n3 ? R.gold800 : U.title }, e4.name)), r3.add(new B(i2, { grow: 1, w: 0, shrink: 1 }, { px: Q(i2, 11.7), weight: 600, color: U.body }, `«${e4.guild}»`));
      r3.add(new B(i2, {}, { px: Q(i2, o2 ? 9.3 : 13.3), weight: 800, color: U.title }, k(`ui.daoHoa.boardRow`, { c: e4.correct, n: 5, sec: A(Math.round(e4.ms / 100) / 10) })));
    }), e3.length || C2.add(new V(i2, { dir: `col`, align: `stretch`, pad: [4, 2] })).add(new ln(i2, {}, { px: i2.fs(`sm`), weight: 500, color: U.body }, k(`ui.daoHoa.boardEmpty`, { min: we / 6e4 }), 1.45));
  }, a2);
}
var mi = { ...vn(false)[1], border: void 0 }, hi = { ...vn(true)[1], border: void 0, drop: [[2, 3, _t(0.16)]] }, gi = { r: 0, fill: R.sky300 }, _i = class extends kr {
  cta;
  fire;
  status;
  act;
  lock;
  lockTx;
  ph;
  constructor(e2, t2) {
    let n2 = j.narrow && !j.short, r2 = !n2 && O(`art/dao-hoa-stage-w`) ? `art/dao-hoa-stage-w` : O(`art/dao-hoa-stage`) ? `art/dao-hoa-stage` : O(`map/tongMonDia`) ? `map/tongMonDia` : ``;
    super(e2, { h: $(e2, n2 ? 170 : 190) }, { url: r2 ? Pe(r2) : ``, r: $(e2, n2 ? 5 : 10), focus: r2.endsWith(`-w`) ? [0.5, 0.5] : n2 ? [0.5, 0.6] : [0.5, 0.7] }), this.ph = n2;
    let i2 = (t3, n3 = 700) => ({ px: Q(e2, t3), weight: n3, color: `#ffffff` }), a2 = or(), o2 = () => new Yt(e2, {}, k(`ui.daoHoa.rules`), cr(), $(e2, n2 ? 15.3 : 22));
    if (this.status = new Ar(e2, { seal: false, h: $(e2, n2 ? 18 : 26), px: Q(e2, n2 ? 8.8 : 13.6), dot: $(e2, n2 ? 6 : 7.5), padX: $(e2, n2 ? 7 : 12), retry: t2 }), n2) {
      let t3 = this.add(new V(e2, { abs: { x: $(e2, 2), y: $(e2, 2.5) }, dir: `col`, align: `stretch`, gap: $(e2, 1.5) }));
      t3.add(new z(e2, { dir: `row`, align: `center`, h: $(e2, 22.5), pad: [0, $(e2, 6)] }, `dh-veil-m`, ui)).add(new B(e2, {}, i2(14.2, 800), ut(`daoHoa`)));
      let n3 = t3.add(new z(e2, { dir: `row`, align: `center`, gap: $(e2, 4), h: $(e2, 18), pad: [0, $(e2, 5), 0, $(e2, 4)] }, `dh-veil-m`, ui));
      for (let t4 of ar()) {
        let r3 = n3.add(new z(e2, { dir: `row`, align: `center`, gap: $(e2, 2), h: $(e2, 12.5), pad: [0, $(e2, 5), 0, $(e2, 3)] }, `dh-time`, { r: H.pill, fill: `#fff6dc`, drop: [[1, 0, _t(0.2)]] }));
        r3.add(new X(e2, `sun-priest`, $(e2, 9))), r3.add(new B(e2, {}, { px: Q(e2, 8.6), weight: 800, color: U.title }, t4));
      }
      n3.add(new B(e2, { shrink: 1, grow: 1 }, i2(8.2), a2)), n3.add(o2()), this.add(new V(e2, { abs: { x: $(e2, 6), b: $(e2, 7) } })).add(this.status);
    } else {
      let t3 = this.add(new z(e2, { abs: { x: $(e2, 4), y: $(e2, 7) }, dir: `col`, align: `start`, gap: $(e2, 6), pad: [$(e2, 9), $(e2, 10), $(e2, 12), $(e2, 15)] }, `dh-veil`, li));
      t3.add(new V(e2, { pad: [0, 0, $(e2, 11), 0] })).add(new B(e2, {}, i2(21, 800), ut(`daoHoa`))), t3.add(this.status);
      let n3 = t3.add(new V(e2, { dir: `row`, align: `center`, gap: $(e2, 5) }));
      n3.add(new B(e2, { shrink: 1 }, i2(14.5), `${ar().join(` · `)} · ${a2}`)), n3.add(o2());
    }
    this.fire = this.add(new z(e2, n2 ? { abs: { r: 0, y: $(e2, 11.5) }, minW: $(e2, 103), maxW: $(e2, 160), dir: `col`, align: `center`, gap: 0, pad: [$(e2, 3), $(e2, 2), $(e2, 6), $(e2, 2)] } : { abs: { r: $(e2, 3), y: $(e2, 13) }, w: $(e2, 290), dir: `col`, align: `stretch`, gap: 0, pad: [$(e2, 1), 0, $(e2, 8), 0] }, n2 ? `dh-veil-m` : `dh-veil`, n2 ? ui : li)), this.fire.shown = false, this.act = this.add(new V(e2, { abs: { r: $(e2, n2 ? 1 : 11), b: $(e2, n2 ? 4 : 12.5) }, dir: `row`, align: `center`, gap: $(e2, 8) })), this.lock = this.act.add(new z(e2, { dir: `row`, align: `center`, gap: $(e2, 6), pad: [$(e2, 4), $(e2, 10)], maxW: $(e2, n2 ? 200 : 300) }, `dh-lock`, { r: H.pill, fill: `rgba(255,255,255,0.94)`, drop: [[2, 0, _t(0.25)]] })), this.lock.add(new yt(e2, $(e2, n2 ? 11 : 16), `padlock`, R.ink700)), this.lockTx = this.lock.add(new W(e2, { shrink: 1 }, { px: Q(e2, n2 ? 8.8 : 14), weight: 700, color: U.body }, 1.3)), this.cta = this.act.add(new V(e2, { dir: `row`, align: `center` }));
  }
  sync(e2, t2) {
    this.status.sync(e2), this.lock.shown = !!t2, this.lockTx.text = t2, this.lockTx.setWrap($(this.root, this.ph ? 170 : 270));
  }
  fireFacts(e2) {
    let t2 = this.root, n2 = this.fire, r2 = this.ph;
    if (n2.clear(), n2.shown = e2?.phase === `live`, !e2 || !n2.shown) return;
    let i2 = (e3, n3 = 700) => ({ px: Q(t2, e3), weight: n3, color: `#ffffff` }), a2 = (n3) => {
      n3.add(new B(t2, {}, { px: Q(t2, r2 ? 20.3 : 32), weight: 900, color: vi }, `+${ur(e2.bonus).pct}%`)), n3.add(new B(t2, { dy: -$(t2, r2 ? 2 : 4) }, i2(r2 ? 7.8 : 14.4), k(`ui.daoHoa.capFire`)));
      let a3 = Math.round(Math.min(1, e2.bonus / 1) * 6), o3 = $(t2, r2 ? 13 : 20), s3 = $(t2, r2 ? 15 : 24), c3 = n3.add(new V(t2, { dir: `row`, align: `center`, gap: 0, pad: [$(t2, r2 ? 1 : 2), 0, 0, 0] }));
      for (let e3 = 0; e3 < 6; e3++) c3.add(new mn(t2, { w: o3, h: s3 }, Pe(`icon/eff-burn`), e3 < a3 ? {} : { filter: `saturate(0) brightness(0.8)` })).c.setAlpha(e3 < a3 ? 1 : 0.85);
    }, o2 = (n3) => {
      if (!r2) {
        n3.add(new V(t2, { dir: `row`, justify: `center`, pad: [0, 0, 0, $(t2, 18)] })).add(new B(t2, {}, i2(15), k(`ui.daoHoa.stokersLine`, { n: e2.stokers })));
        return;
      }
      let [a3, o3] = k(`ui.daoHoa.stokersLine`, { n: `` }).split(``), s3 = n3.add(new V(t2, { dir: `row`, align: `center`, gap: $(t2, 2), pad: [$(t2, 3), 0, $(t2, 2), 0] }));
      a3?.trim() && s3.add(new B(t2, {}, i2(7), a3.trim())), s3.add(new B(t2, {}, i2(11, 800), A(e2.stokers))), o3?.trim() && s3.add(new B(t2, {}, i2(7), o3.trim()));
    }, s2 = (n3) => {
      n3.add(new B(t2, {}, i2(r2 ? 12.9 : 22, 800), A(e2.gained))), n3.add(new B(t2, { dy: r2 ? 0 : $(t2, 3) }, i2(r2 ? 7 : 14.6), k(`ui.daoHoa.capGot`)));
    };
    if (r2) {
      a2(n2), o2(n2), e2.gained > 0 && s2(n2);
      return;
    }
    let c2 = n2.add(new V(t2, { dir: `row`, align: `start` }));
    a2(c2.add(new V(t2, { dir: `col`, align: `center`, w: $(t2, 140) }))), e2.gained > 0 && (c2.add(new z(t2, { w: 1.5, h: $(t2, 62), dy: $(t2, 8) }, `dh-rule`, di)), s2(c2.add(new V(t2, { dir: `col`, align: `center`, grow: 1, pad: [$(t2, 6), 0, 0, $(t2, 12)] }))), n2.add(new V(t2, { dir: `row`, pad: [0, 0, $(t2, 5), $(t2, 141.5)] })).add(new z(t2, { h: 1.5, grow: 1 }, `dh-rule`, di))), o2(n2);
  }
}, vi = `#ff9b45`, yi = () => I.daoHoa?.startsAt || d(F.now).startsAt;
function bi(e2, t2) {
  let n2 = -1, r2 = 0;
  for (let i2 = 0; i2 < 5; i2++) {
    let a2 = se(e2, i2);
    t2 >= a2 + 3e4 ? r2 = i2 + 1 : t2 >= a2 && (n2 = i2);
  }
  return { cur: n2, done: r2 };
}
var xi = class extends V {
  bar;
  big;
  top = 6;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `row`, align: `start`, pad: [j.narrow && !j.short ? 2 : 6, 0, 2, 0] });
    let i2 = j.narrow && !j.short, a2 = $(e2, i2 ? 23.5 : 42), o2 = $(e2, i2 ? 16 : 30);
    this.big = a2, this.top = i2 ? 2 : 6, this.bar = this.add(new z(e2, { abs: { x: 0, y: 0 }, h: $(e2, i2 ? 4 : 6) }, `dh-rail-mau`, { r: H.pill, fill: [[0, `#ffe58a`], [0.5, `#f7c948`], [1, `#d99a1e`]], border: [1, `#c58a1c`] }));
    let s2 = n2.cur >= 0 ? n2.cur : r2 && n2.done < 5 ? n2.done : -1;
    for (let c2 = 0; c2 < 5; c2++) {
      let l2 = c2 === s2, u2 = l2 ? a2 : o2, d2 = r2 && c2 < n2.done, f2 = this.add(new V(e2, { dir: `col`, align: `center`, gap: 1, grow: 1, shrink: 1, w: 0 }));
      f2.add(new V(e2, { w: a2, h: a2, dir: `row`, align: `center`, justify: `center` })).add(new z(e2, { w: u2, h: u2, dir: `row`, align: `center`, justify: `center` }, l2 ? `dh-seal-mau-on` : `dh-seal-mau`, { r: H.pill, radial: { cx: 0.5, cy: 0.35, stops: [[0, `#8a9cc0`], [0.6, `#56688e`], [1, `#3d4c6e`]] }, border: l2 ? [3, `#f6c440`] : [2.5, `#ffffff`], drop: l2 ? [[0, 12, `rgba(255,196,60,0.75)`]] : [[1, 2, _t(0.3)]] })).add(new B(e2, {}, { px: Q(e2, l2 ? i2 ? 13 : 22 : i2 ? 10 : 16), weight: 900, color: `#ffffff` }, `?`)), c2 === n2.cur && f2.add(new K(e2, {}, { text: k(`ui.daoHoa.asking`), tone: `danger`, soft: true })), f2.add(new B(e2, {}, { px: Q(e2, i2 ? 7.5 : 12.5), weight: 800, color: d2 ? U.sub : U.title }, k(`ui.daoHoa.q`, { n: c2 + 1 }))), f2.add(new B(e2, {}, { px: Q(e2, i2 ? 6.9 : 11), weight: 700, color: l2 ? R.rose600 : U.sub }, Le(se(t2, c2)))), d2 && f2.c.setAlpha(0.6);
    }
  }
  arrange(e2, t2, n2, r2) {
    let i2 = n2 / Math.max(1, this.kids.length - 1);
    this.bar.lay.abs = { x: i2 / 2, y: this.top + this.big / 2 - (this.bar.lay.h ?? 6) / 2 }, this.bar.lay.w = Math.max(0, n2 - i2), this.bar.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Si = { d: [{ key: `art/dao-hoa-stage-tam-d`, uv: [0.503, 0.74], aspect: 16 / 9 }, { key: `art/dao-hoa-stage`, uv: [0.505, 0.74], aspect: 16 / 9 }], m: [{ key: `art/dao-hoa-stage-tam-m`, uv: [0.5, 0.733], aspect: 4 / 3 }, { key: `art/dao-hoa-stage`, uv: [0.505, 0.74], aspect: 16 / 9 }] }, Ci = `#ffd04a`, wi = `#fff0b0`, Ti = { r: 0, fill: `#e2e7f0` };
function Ei(e2, n2, r2) {
  let i2 = e2.root, a2 = (t2) => e2.crash(t2), o2 = j.narrow, s2 = () => I.daoHoa?.phase === `live`, c2 = () => {
    let t2 = zn(e2);
    return e2.inner() + t2[1] + t2[3];
  };
  n2.lay.gap = 0;
  let l2 = n2.add(new qn(i2, {}, o2 ? 373.6 : 754, o2 ? 269 : 327, o2 ? c2() / Vn(i2, 373.6) : Math.min(1, c2() / Vn(i2, 754)))), u2 = (e3) => l2.L(e3), d2 = (e3) => l2.F(e3), f2 = (e3, t2 = `#ffffff`) => Un(d2(e3), e3, t2), p2 = 0;
  l2.area = (t2, n3) => {
    let [r3, i3] = l2.parent ? Kn(e2, l2.parent) : [0, 0], a3 = e2.body.content.kids[0], s3 = a3 ? Kn(e2, a3)[1] + a3.h : 0;
    return p2 = Math.max(0, i3 + n3 - s3 - u2(o2 ? 3.6 : 11)), [-(r3 + t2), -p2, c2(), l2.L(l2.dh)];
  }, l2.fill = (e3) => e3 - p2 - u2(o2 ? 0 : 8);
  let m2 = Si[o2 ? `m` : `d`].find((e3) => O(e3.key)), h2 = l2.add(new Tt(i2, { abs: { x: 0, y: 0 } })), g2 = u2(o2 ? 14 : 30), _2 = l2.add(new Ct(i2, { abs: { x: 0, y: 0 }, h: g2 }, (e3, t2, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, 0, r3);
    i3.addColorStop(0, `rgba(255,255,255,0)`), i3.addColorStop(1, `#ffffff`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
  }));
  l2.after = (e3) => {
    h2.lay.abs = { x: e3[0], y: e3[1] }, h2.lay.w = e3[2], h2.lay.h = e3[3], h2.measure(), h2.arrange(e3[0], e3[1], e3[2], e3[3]), m2 && Bn(h2, Pe(m2.key), e3[2], e3[3], e3[2], m2.uv, [e3[2] / 2 - u2(o2 ? 0.8 : 17), u2(o2 ? 189.5 : 229.5)], m2.aspect);
    let t2 = e3[1] + e3[3] - g2;
    _2.lay.abs = { x: e3[0], y: t2 }, _2.lay.w = e3[2], _2.measure(), _2.arrange(e3[0], t2, e3[2], g2);
  }, l2.put(new B(i2, {}, f2(o2 ? 17.3 : 27), ut(`daoHoa`)), o2 ? 10.8 : 21, o2 ? 17.5 : 28.9, { ay: 0.5 });
  let v2 = l2.put(new Oi(i2, o2, d2, u2, () => L(`daoHoaInfo`, {})), o2 ? 10.8 : 20.3, o2 ? 41.5 : 63, { ay: 0.5 }), y2 = l2.put(new V(i2, { dir: `row`, align: `center`, gap: u2(o2 ? 5.4 : 6) }), o2 ? 12.6 : 21, o2 ? 62 : 92, { ay: 0.5 });
  y2.add(new B(i2, {}, f2(o2 ? 11.5 : 18), `${ar().join(` · `)} · ${or()}`)), y2.add(new Yt(i2, {}, k(`ui.daoHoa.rules`), cr(), Math.round(u2(o2 ? 21.7 : 25.5)))), Y(v2, () => {
    F.sec;
    let e3 = I.daoHoa;
    v2.sync({ phase: e3?.phase, startsAt: e3?.startsAt, endsAt: e3?.endsAt });
  }, a2);
  let b2 = l2.layer(), x2 = ``;
  Y(l2, () => {
    let e3 = I.daoHoa, n3 = JSON.stringify([e3?.phase, e3?.bonus, e3?.stokers, e3?.gained]);
    n3 !== x2 && (x2 = n3, t(() => {
      if (b2.clear(), !e3 || e3.phase !== `live`) return;
      let t2 = { right: true, ax: 0.5, ay: 0.5, to: b2 };
      l2.put(new B(i2, {}, f2(o2 ? 25 : 34.5, Ci), `+${ur(e3.bonus).pct}%`), o2 ? 54 : 94, o2 ? 19 : 36, t2), l2.put(new B(i2, {}, f2(o2 ? 13.7 : 18), k(`ui.daoHoa.capFire`)), o2 ? 56 : 97.5, o2 ? 42.5 : 68, t2);
      let n4 = Math.round(Math.min(1, e3.bonus / 1) * 6), r3 = u2(o2 ? 16 : 22), a3 = u2(o2 ? 18 : 29), s3 = l2.put(new V(i2, { dir: `row`, align: `center`, gap: u2(o2 ? 0.8 : 2) }), o2 ? 61 : 89, o2 ? 61 : 96, t2);
      for (let e4 = 0; e4 < 6; e4++) s3.add(new mn(i2, { w: r3, h: a3 }, Pe(`icon/eff-burn`), e4 < n4 ? {} : { filter: `saturate(0) brightness(0.85)` })).c.setAlpha(e4 < n4 ? 1 : 0.85);
      if (l2.put(new B(i2, {}, f2(o2 ? 10.8 : 18), k(`ui.daoHoa.stokersLine`, { n: e3.stokers })), o2 ? 2 : 10, o2 ? 81 : 127, { right: true, ax: 1, ay: 0.5, to: b2 }), e3.gained > 0) {
        let t3 = l2.put(new V(i2, { dir: `row`, align: `center`, gap: u2(o2 ? 3 : 6) }), o2 ? 186.8 : 377, o2 ? 247 : 298, { ax: 0.5, ay: 0.5, to: b2 });
        t3.add(new B(i2, {}, f2(o2 ? 24 : 31.5, wi), A(e3.gained))), t3.add(new B(i2, {}, f2(o2 ? 14.4 : 21), k(`ui.daoHoa.capGot`)));
      }
    }));
  }, a2);
  let C2 = zn(e2), w2 = n2.add(new V(i2, { dir: `col`, align: `stretch`, pad: [0, Math.max(0, u2(o2 ? 5.4 : 18) - C2[1]), 0, Math.max(0, u2(o2 ? 5.4 : 16) - C2[3])] })), T2 = ((e3, t2, n3) => {
    let r3 = w2.add(new V(i2, { dir: `row`, align: `center`, gap: u2(o2 ? 5.4 : 9), h: t2, pad: n3 }));
    return r3.add(zt(i2, u2(o2 ? 8 : 10.5))), r3.add(new B(i2, { grow: 1, shrink: 1 }, { px: d2(o2 ? 13 : 18), weight: 800, color: U.title }, e3)), r3;
  })(k(`ui.daoHoa.quiz`, { n: 5 }), u2(o2 ? 27 : 18), [0, u2(o2 ? 7 : 3), 0, u2(o2 ? 5.4 : 5)]).add(new B(i2, {}, { px: d2(o2 ? 13 : 18), weight: 800, color: R.jade700 }, ``));
  Y(T2, () => {
    let e3 = I.quiz;
    T2.text = s2() && e3 ? k(`ui.daoHoa.myCorrect`, { c: e3.correct, n: 5 }) : ``, T2.shown = !!T2.text;
  }, a2);
  let ee2 = w2.add(new V(i2, { dir: `col`, align: `stretch` }));
  J(ee2, () => {
    F.sec;
    let e3 = yi(), t2 = bi(e3, F.now);
    return `${e3}|${t2.cur}|${t2.done}|${s2()}`;
  }, () => {
    let e3 = yi();
    ee2.add(new ki(i2, e3, bi(e3, F.now), s2(), o2, d2, u2, (c2() - u2(o2 ? 10.8 : 34)) / 5 - u2(4)));
  }, a2);
  let te2 = w2.add(new V(i2, o2 ? { dir: `col`, align: `stretch` } : { dir: `row`, align: `end`, gap: u2(15), pad: [u2(8), 0, 0, 0] })), ne2 = te2.add(new V(i2, o2 ? { dir: `col`, align: `stretch`, pad: [u2(6), 0, 0, 0] } : { dir: `col`, align: `stretch`, w: u2(277), shrink: 0, pad: [0, 0, u2(7), 0] }));
  J(ne2, () => JSON.stringify(lr()), () => {
    let e3 = lr(), t2 = ne2.add(new z(i2, o2 ? { dir: `row`, align: `center`, gap: u2(6), h: u2(26), pad: [0, u2(12), 0, u2(20)] } : { dir: `col`, align: `center`, justify: `center`, gap: u2(5), h: u2(64) }, o2 ? `dh-pay-m` : `dh-pay-d`, Gn(u2(o2 ? 9 : 12)))), n3 = `+${A(e3.per)} ${k(`ui.money.tuVi`)}`, r3 = k(`ui.daoHoa.contrib`, { n: e3.contrib }), a3 = () => new B(i2, {}, { px: d2(o2 ? 13 : 15), weight: 900, color: U.title }, `›`);
    if (o2) {
      t2.add(new X(i2, `lightning-helix`, u2(21.7)));
      let e4 = t2.add(new B(i2, { grow: 1, shrink: 1 }, { px: d2(13), weight: 800, color: U.title }, k(`ui.daoHoa.perRight`))), o3 = t2.add(new B(i2, { shrink: 1 }, { px: d2(11.5), weight: 800, color: U.title }, `${n3} · ${r3}`));
      t2.add(a3()), e4.measure(), o3.measure();
      let s3 = Math.max(0.7, Math.min(1, (c2() - u2(10.8) - u2(32) - u2(21.7) - u2(6) * 3 - u2(10) - u2(16)) / (e4.mw + o3.mw)));
      s3 < 1 && (e4.style({ px: d2(13) * s3 }), o3.style({ px: d2(11.5) * s3 }));
    } else {
      t2.add(new B(i2, {}, { px: d2(16.5), weight: 800, color: U.title }, k(`ui.daoHoa.perRight`)));
      let e4 = t2.add(new V(i2, { dir: `row`, align: `center`, gap: u2(4) }));
      e4.add(new X(i2, `lightning-helix`, u2(18)));
      let o3 = e4.add(new B(i2, {}, { px: d2(14), weight: 800, color: U.title }, `${n3} ·`));
      e4.add(new X(i2, `pagoda`, u2(18)));
      let s3 = e4.add(new B(i2, {}, { px: d2(14), weight: 800, color: U.title }, r3));
      e4.add(a3()), e4.measure();
      let c3 = Math.max(0.7, Math.min(1, (u2(277) - u2(16)) / e4.mw));
      if (c3 < 1) for (let e5 of [o3, s3]) e5.style({ px: d2(14) * c3 });
    }
    t2.onTap(() => oe2(t2));
  }, a2);
  let E2 = te2.add(new V(i2, o2 ? { dir: `col`, align: `stretch`, pad: [u2(12), 0, 0, 0] } : { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 })), re2 = E2.add(new V(i2, { dir: `row`, align: `center`, gap: u2(o2 ? 5.4 : 9), h: u2(o2 ? 20 : 22), pad: [0, u2(o2 ? 7 : 3), 0, u2(o2 ? 5.4 : 5)] }));
  re2.add(zt(i2, u2(o2 ? 8 : 10.5))), re2.add(new B(i2, { grow: 1, shrink: 1 }, { px: d2(o2 ? 12.3 : 16.5), weight: 800, color: U.title }, k(`ui.daoHoa.board`)));
  let ie2 = re2.add(new V(i2, { dir: `row`, align: `center`, gap: u2(4) }));
  ie2.add(new B(i2, {}, { px: d2(o2 ? 12.3 : 13.5), weight: 800, color: U.title }, k(`ui.daoHoa.fullBoard`))), ie2.add(new B(i2, {}, { px: d2(o2 ? 13 : 14), weight: 900, color: U.title }, `›`)), ie2.onTap(() => se2(ie2)), o2 && (ie2.tapFloor = false, ie2.tapMin = 30), E2.add(new z(i2, { h: 1 }, `dh-rule-d`, Ti));
  let ae2 = E2.add(new V(i2, { dir: `col`, align: `stretch` }));
  J(ae2, () => JSON.stringify([(I.quiz?.board ?? []).slice(0, 3), M.name]), () => {
    let e3 = I.quiz?.board ?? [], t2 = c2() - u2(o2 ? 10.8 : 34), n3 = o2 ? t2 : t2 - u2(277) - u2(15);
    e3.slice(0, 3).forEach((e4, t3) => {
      o2 && t3 && ae2.add(new z(i2, { h: 1 }, `dh-rule-d`, Ti)), Di(ae2, e4, t3, o2, d2, u2, n3);
    }), e3.length || ae2.add(new V(i2, { dir: `col`, align: `stretch`, pad: [u2(4), u2(4)] })).add(new ln(i2, {}, { px: d2(o2 ? 11 : 13), weight: 500, color: U.body }, k(`ui.daoHoa.boardEmpty`, { min: we / 6e4 }), 1.45));
  }, a2);
  let oe2 = (e3) => kt(e3.scene, Et(e3), (e4, t2, n3) => {
    cn(e4, n3, 272, { icon: `dao-hoa` }, k(`ui.daoHoa.payTitle`));
    let r3 = lr(), i3 = (e5) => `+${A(e5)} ${k(`ui.money.tuVi`)}`, a3 = (t3, r4) => {
      let i4 = e4.add(new z(n3, { dir: `col`, align: `stretch`, gap: 4, pad: [8, 12] }, `dh-pay-pop`, Gn(10)));
      i4.add(new B(n3, {}, { px: n3.fs(`md`), weight: 800, color: U.title }, t3));
      for (let [e5, t4, a4] of r4) {
        let r5 = i4.add(new V(n3, { dir: `row`, align: `center`, gap: 6 }));
        e5 && r5.add(e5), r5.add(new X(n3, t4, 20)), r5.add(new B(n3, {}, { px: n3.fs(`md`), weight: 700, color: U.title }, a4));
      }
    };
    a3(k(`ui.daoHoa.perRight`), [[null, `lightning-helix`, i3(r3.per)], [null, `pagoda`, k(`ui.daoHoa.contrib`, { n: r3.contrib })]]), a3(k(`ui.daoHoa.allRight`, { n: 5 }), [[null, `lightning-helix`, i3(r3.all)], [null, `pagoda`, k(`ui.daoHoa.contrib`, { n: r3.contrib * 5 })]]), a3(k(`ui.daoHoa.top3`), r3.top.map((e5, t3) => [new Cn(n3, {}, 20, t3 + 1), `lightning-helix`, i3(e5)]));
  }, { width: 360 }), se2 = (e3) => kt(e3.scene, Et(e3), (t2, n3, r3) => {
    cn(t2, r3, 332, { icon: `knot` }, k(`ui.daoHoa.board`));
    let i3 = I.quiz?.board ?? [], a3 = At(e3.scene, 420) - 28 - 12;
    i3.forEach((e4, n4) => {
      n4 && t2.add(new z(r3, { h: 1 }, `dh-rule-d`, Ti)), Di(t2, e4, n4, true, d2, u2, a3);
    }), i3.length || t2.add(new ln(r3, {}, { px: r3.fs(`sm`), weight: 500, color: U.body }, k(`ui.daoHoa.boardEmpty`, { min: we / 6e4 }), 1.45));
  }, { width: 420 }), ce2 = Vt(e2, n2, new V(i2, { dir: `row`, align: `center`, justify: `center`, grow: 1 })), D2 = u2(o2 ? 361 : 330), le2 = u2(o2 ? 41.5 : 48), ue2 = { size: `lg`, variant: `gold`, dims: { h: le2, minW: D2 }, px: d2(o2 ? 23 : 25.5) }, de2 = (e3) => (e3.lay.h = le2, o2 && (e3.lay.grow = 1), e3), fe2 = new at();
  e2.onDispose(() => fe2.done()), J(ce2, () => {
    let e3 = I.daoHoa;
    return `${!!N.guild}|${sr()}|${s2() && $e()}|${e3?.stoked}|${e3 ? ur(e3.bonus).full : 0}|${e3?.cost}`;
  }, () => {
    let e3 = I.daoHoa, t2 = sr();
    if (ce2.lay.dir = N.guild ? `row` : `col`, ce2.lay.align = `center`, ce2.lay.gap = N.guild ? 0 : u2(5), !N.guild) {
      ce2.add(new B(i2, {}, { px: d2(o2 ? 11 : 14), weight: 700, color: U.body }, t2));
      let e4 = de2(ce2.add(Dr(i2)).set(ue2));
      o2 && (e4.lay.grow = 0, e4.lay.w = D2);
    } else if (e3 && s2() && $e()) {
      if (e3.stoked) ce2.add(new K(i2, {}, { text: k(`ui.daoHoa.stokedTag`), color: R.jade600, icon: `check-mark`, solid: true }));
      else if (ur(e3.bonus).full) ce2.add(new K(i2, {}, { text: k(`ui.daoHoa.fireFull`), color: R.gold600, icon: `sparkles`, solid: true }));
      else {
        let t3 = ce2.add(new q(i2, {}, { ...ue2, icon: `tien-ngoc`, text: k(`ui.daoHoa.stoke`, { cost: e3.cost }) }, () => fe2.run(() => L(`daoHoaStoke`, {}), { until: () => !!I.daoHoa?.stoked })));
        Y(t3, () => {
          let e4 = I.daoHoa, n3 = e4 ? ur(e4.bonus).have : 0, r3 = e4?.cost ?? 0;
          de2(t3.set({ busy: fe2.on, disabled: n3 < r3, reason: n3 < r3 ? xn(dr(n3, r3)) : void 0 }));
        }, a2);
      }
    } else if (t2) {
      let e4 = ce2.add(new z(i2, { dir: `row`, align: `center`, gap: 6, pad: [6, 14], maxW: u2(o2 ? 361 : 420) }, `dh-lock-foot`, { r: H.pill, fill: R.sky50, drop: [[1, 0, _t(0.12)]] }));
      e4.add(new yt(i2, u2(o2 ? 14 : 18), `padlock`, R.ink700)), e4.add(new W(i2, { shrink: 1 }, { px: d2(o2 ? 11.5 : 14), weight: 700, color: U.body }, 1.3, 0, t2)).setWrap(u2(o2 ? 300 : 380));
    } else {
      let e4 = ce2.add(new q(i2, {}, { ...ue2, icon: `dao-hoa`, text: k(`ui.daoHoa.backCourt`) }, () => Zn(r2, { map: S, instance: String(N.guild.id) }, () => L(`daoHoaJoin`, {}))));
      Y(e4, () => de2(e4.set({ busy: r2.joining.on })), a2);
    }
  }, a2);
}
function Di(e2, t2, n2, r2, i2, a2, o2 = 0) {
  let s2 = e2.root, c2 = t2.name === M.name, l2 = e2.add(new V(s2, { dir: `row`, align: `center`, gap: a2(r2 ? 14 : 8), minH: a2(r2 ? 29 : 25.5), pad: [r2 ? a2(2) : 0, a2(r2 ? 4 : 3), r2 ? a2(2) : 0, a2(r2 ? 8 : 4)] }));
  l2.add(new Cn(s2, {}, a2(r2 ? 22 : 21), n2 + 1));
  let u2 = { px: i2(r2 ? 12.3 : 13.5), weight: 800, color: c2 ? R.gold800 : U.title }, d2 = { px: i2(r2 ? 10.8 : 12), weight: 600, color: U.body }, f2, p2 = null;
  if (r2) {
    let e3 = l2.add(new V(s2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1, w: 0 }));
    f2 = e3.add(new B(s2, {}, u2, t2.name)), e3.add(new B(s2, {}, d2, `«${t2.guild}»`));
  } else f2 = l2.add(new B(s2, { grow: 1, shrink: 1, w: 0 }, u2, t2.name)), p2 = l2.add(new B(s2, { shrink: 1, maxW: a2(170) }, d2, `«${t2.guild}»`));
  let m2 = new B(s2, {}, { px: i2(r2 ? 12.3 : 14), weight: 800, color: U.title }, k(`ui.daoHoa.boardRow`, { c: t2.correct, n: 5, sec: A(Math.round(t2.ms / 100) / 10) }));
  if (r2 ? l2.add(m2) : l2.add(new V(s2, { dir: `row`, justify: `end`, minW: a2(100), shrink: 0, pad: [0, 0, 0, a2(11)] })).add(m2), o2 > 0) {
    p2?.measure(), m2.measure();
    let e3 = l2.lay.pad, t3 = l2.lay.gap ?? 0, n3 = o2 - e3[1] - e3[3] - a2(r2 ? 22 : 21) - t3 * (r2 ? 2 : 3) - (p2 ? Math.min(p2.mw, a2(170)) : 0) - Math.max(m2.mw + (r2 ? 0 : a2(11)), r2 ? 0 : a2(100));
    G(f2, i2(r2 ? 12.3 : 13.5), n3, 0.7);
  }
}
var Oi = class extends V {
  face;
  tx;
  dot;
  key = ``;
  from = performance.now();
  retryBtn = null;
  ph;
  F;
  retry;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { dir: `row`, align: `center`, gap: 6 }), this.ph = t2, this.F = n2, this.retry = i2, this.face = this.add(new z(e2, { dir: `row`, align: `center`, gap: r2(t2 ? 4 : 7), h: r2(t2 ? 16 : 22.5), pad: [0, r2(t2 ? 7 : 13.5)] }, ``, null));
    let a2 = r2(t2 ? 6.5 : 9);
    this.dot = this.face.add(new z(e2, { w: a2, h: a2 }, ``, null)), this.tx = this.face.add(new B(e2, {}, { px: n2(t2 ? 10.8 : 16.5), weight: 800, color: U.body }, ``));
  }
  sync(e2) {
    let t2 = !!(e2.phase || e2.startsAt);
    t2 && (this.from = performance.now());
    let n2 = !t2 && performance.now() - this.from > 8e3, r2 = e2.phase === `live` ? (e2.endsAt ?? 0) - F.now : (e2.startsAt ?? 0) - F.now, i2 = Ke(Math.max(0, Math.ceil(r2 / 1e3))), a2 = e2.phase === `live` ? `live` : e2.phase === `announce` ? `soon` : `idle`;
    this.tx.text = e2.phase === `live` ? k(`ui.contest.live`, { time: i2 }) : e2.phase === `announce` ? k(`ui.contest.announce`, { time: i2 }) : e2.startsAt ? k(`ui.contest.nextAt`, { time: Le(e2.startsAt), left: ot(Math.max(0, r2)) }) : k(n2 ? `ui.kit.loadLate` : `ui.contest.scheduleLoading`);
    let o2 = `${a2}|${n2}`;
    if (o2 === this.key) return;
    this.key = o2;
    let s2 = this.root, c2 = this.ph, l2 = a2 === `live` && c2;
    this.retryBtn?.parent?.remove(this.retryBtn), this.retryBtn = null, this.dot.shown = a2 !== `idle`, a2 === `idle` ? (this.face.setSkin(`dh-st-none`, null), this.face.lay.pad = 0, this.tx.style(Un(this.F(c2 ? 11.5 : 18), c2 ? 11.5 : 18))) : (this.face.setSkin(l2 ? `dh-st-red` : `dh-st-white`, { r: H.pill, fill: l2 ? `#e8434f` : `rgba(255,255,255,0.97)`, drop: [[1, 2, _t(0.22)]] }), this.face.lay.pad = [0, this.dot.lay.w * 1.5], this.tx.style({ px: this.F(c2 ? 10.8 : 16.5), weight: 800, color: l2 ? `#ffffff` : a2 === `live` ? `#e23c48` : R.jade700, halo: void 0, stroke: void 0 }), this.dot.setSkin(`dh-st-dot-${l2 ? `w` : a2}`, { r: H.pill, fill: l2 ? `#ffffff` : a2 === `live` ? `#e8434f` : R.jade500 }), a2 === `live` && !it() && s2.scene.tweens.add({ targets: this.dot.c, alpha: 0.55, duration: 550, yoyo: true, repeat: -1, ease: `Sine.easeInOut` })), n2 && (this.retryBtn = this.add(new q(s2, {}, { size: j.row, variant: `soft`, icon: `cycle`, text: k(`ui.kit.retry`) }, () => {
      this.from = performance.now(), this.key = ``, this.retry();
    })));
  }
}, ki = class extends V {
  bar;
  big;
  short;
  hotCol = null;
  constructor(e2, t2, n2, r2, i2, a2, o2, s2) {
    super(e2, { dir: `row`, align: `start` });
    let c2 = o2(i2 ? 27 : 37.5), l2 = o2(i2 ? 22 : 27);
    this.big = c2, this.short = !i2, this.bar = this.add(new z(e2, { abs: { x: 0, y: 0 }, h: o2(i2 ? 3 : 4.5) }, `dh-rail-gon`, { r: H.pill, fill: [[0, `#ffe58a`], [0.5, `#f5c84a`], [1, `#dba22a`]] }));
    let u2 = n2.cur >= 0 ? n2.cur : r2 && n2.done < 5 ? n2.done : -1;
    for (let d2 = 0; d2 < 5; d2++) {
      let f2 = d2 === u2, p2 = f2 ? c2 : l2, m2 = r2 && d2 < n2.done, h2 = i2 && !f2 && !m2, g2 = this.add(new V(e2, { dir: `col`, align: `center`, gap: 0, grow: 1, shrink: 1, w: 0 })), _2 = g2.add(new V(e2, { w: c2, h: c2, dir: `row`, align: `center`, justify: `center` })), v2 = f2 ? { r: H.pill, fill: [[0, `#6f83ad`], [1, `#34456b`]], border: [o2(i2 ? 2.5 : 3), `#f6c440`], drop: [[0, o2(10), `rgba(255,196,60,0.7)`]] } : m2 ? { r: H.pill, fill: [[0, `#c3c9d6`], [1, `#8d96aa`]], border: [o2(2.2), `#ffffff`], drop: [[1, 2, _t(0.25)]] } : h2 ? { r: H.pill, fill: [[0, `#ffffff`], [1, `#e4e9f2`]], border: [o2(1.6), `#c9d1de`], drop: [[1, 2, _t(0.22)]] } : { r: H.pill, fill: [[0, `#6f83ad`], [1, `#3d4c6e`]], border: [o2(2.2), `#ffffff`], drop: [[1, 2, _t(0.25)]] };
      if (_2.add(new z(e2, { w: p2, h: p2, dir: `row`, align: `center`, justify: `center` }, `dh-q-${f2 ? `on` : m2 ? `past` : h2 ? `w` : `n`}-${p2}`, v2)).add(new B(e2, {}, { px: a2(f2 ? i2 ? 16 : 22 : i2 ? 13 : 15), weight: 900, color: h2 ? U.title : `#ffffff` }, `?`)), d2 === n2.cur) {
        this.hotCol = g2;
        let t3 = g2.add(new z(e2, { dir: `row`, align: `center`, h: o2(i2 ? 12.3 : 18), pad: [0, o2(i2 ? 6 : 9)], dy: o2(i2 ? 1 : 2) }, `dh-asking`, { r: H.pill, fill: [[0, `#fff3b8`], [1, `#f8cf55`]], drop: [[1, 0, _t(0.18)]] }));
        G(t3.add(new B(e2, {}, { px: a2(i2 ? 11 : 13.5), weight: 800, color: `#7a4a08` }, k(`ui.daoHoa.asking`))), a2(i2 ? 11 : 13.5), s2 - o2(i2 ? 12 : 18), 0.6);
      }
      G(g2.add(new B(e2, { dy: o2(i2 ? 2 : 3) }, { px: a2(i2 ? 12.3 : 15), weight: 800, color: U.title }, k(`ui.daoHoa.q`, { n: d2 + 1 }))), a2(i2 ? 12.3 : 15), s2, 0.6), g2.add(new B(e2, { dy: o2(i2 ? 1 : 2) }, { px: a2(i2 ? 11.5 : 14), weight: 700, color: f2 && d2 === n2.cur ? `#e23c48` : U.sub }, Le(se(t2, d2))));
    }
  }
  intrinsic() {
    let [e2, t2] = super.intrinsic();
    if (!this.short) return [e2, t2];
    let n2 = this.kids.slice(1).filter((e3) => e3 !== this.hotCol);
    return [e2, n2.length ? Math.max(...n2.map((e3) => e3.mh)) : t2];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = n2 / Math.max(1, this.kids.length - 1);
    this.bar.lay.abs = { x: i2 / 2, y: this.big / 2 - (this.bar.lay.h ?? 4) / 2 }, this.bar.lay.w = Math.max(0, n2 - i2), this.bar.measure(), super.arrange(e2, t2, n2, r2);
  }
};
function Ai(e2, t2, n2, r2) {
  let i2 = new z(e2, { w: t2, h: t2 }, `cs-dot${n2}`, { r: H.pill, fill: n2 });
  return r2 && !it() && e2.scene.tweens.add({ targets: i2.c, alpha: 0.6, duration: 550, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }), i2;
}
var ji = (e2, t2) => new z(e2, { dir: `row`, align: `center`, gap: 6, pad: [4, 10], ...t2 }, `cs-pill`, { r: H.sm, fill: `rgba(255,255,255,0.9)`, drop: [[2, 0, _t(0.25)]] }), Mi = (e2, t2, n2, r2 = `#ffffff`, i2 = 500) => new W(e2, { shrink: 1 }, { px: t2, weight: i2, color: r2, halo: R.navy900 }, 1.45, 0, n2), Ni = { live: [R.rose700, R.rose500], soon: [R.jade700, R.jade500], idle: [R.ink700, ``] }, Pi = class extends V {
  stage;
  cta;
  facts;
  times;
  chipNodes = [];
  bg;
  body;
  foot;
  act;
  st;
  stTx;
  stKey = ``;
  retryBtn = null;
  lock;
  lockTx;
  im = null;
  waitFrom = 0;
  retry;
  sealOn = false;
  timeNodes = [];
  ow;
  out = [0, 0, 0];
  constructor(e2, t2, n2) {
    let r2 = j.narrow, i2 = j.short;
    super(e2, { dir: `col`, align: `stretch`, ...t2 }), this.ow = n2.width;
    let a2 = !!n2.paper;
    this.bg = this.add(new Ct(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, i3) => {
      if (a2) return;
      e3.fillStyle = R.sky200, e3.fillRect(0, 0, n3, i3);
      let o3 = this.im;
      o3 && Ve(e3, o3, n3, i3, [0.5, 0.4]);
      let s3 = (e4) => `rgba(0,0,0,${e4 * 0.6})`;
      if (r2) {
        let t4 = e3.createLinearGradient(0, 0, 0, i3);
        t4.addColorStop(0, s3(0.48)), t4.addColorStop(0.55, s3(0.24)), t4.addColorStop(0.85, s3(0)), e3.fillStyle = t4, e3.fillRect(0, 0, n3, i3);
      } else {
        let t4 = e3.createLinearGradient(0, 0, n3, 0);
        t4.addColorStop(0, s3(0.5)), t4.addColorStop(0.45, s3(0.32)), t4.addColorStop(0.72, s3(0)), e3.fillStyle = t4, e3.fillRect(0, 0, n3, i3 * 0.6);
      }
      Ht(e3, n3, i3, [!this.out[0], !this.out[1], !this.out[2]], Jt(this));
    }));
    let o2 = O(`map/${n2.map}`) ? Fe(n2.map) : ``;
    o2 && !a2 && Be(o2, (e3) => {
      this.c.active && (this.im = e3, this.bg.update(o2));
    }), this.body = this.add(new V(e2, { dir: `col`, align: `stretch`, justify: `between`, gap: r2 ? 6 : 8, pad: r2 ? [10, 10, 9, 10] : [14, 16, 12, 16], minH: r2 ? 0 : 168 }));
    let s2 = this.body.add(new V(e2, { dir: `row`, align: `center`, gap: 10 })), c2 = r2 ? 44 : 56, l2 = !!n2.mau && !r2 && !i2, u2 = (t3) => $t(e2, t3);
    n2.glyph && s2.add(new z(e2, { w: c2, h: c2, dir: `row`, align: `center`, justify: `center` }, `cs-seal`, { r: H.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, R.gold100], [0.75, R.gold400], [1, R.gold400]] }, drop: [[3, 0, _t(0.3)]] })).add(new X(e2, n2.glyph, r2 ? 36 : 44));
    let d2 = s2.add(new V(e2, { dir: `col`, align: `start`, shrink: 1 }));
    d2.add(new B(e2, { shrink: 1 }, { px: n2.titleCss ? an(e2, n2.titleCss) : l2 ? u2(30) : e2.fs(r2 || i2 ? `x2` : `x3`), weight: 700, ...a2 ? { color: R.navy900 } : { color: `#ffffff`, halo: R.navy900, stroke: i2 ? 4 : 5, shadowY: 3 } }, n2.title)), !i2 && n2.tagline && d2.add(new W(e2, { shrink: 1 }, { px: e2.fs(`sm`), weight: 500, color: `#ffffff`, halo: R.navy900, stroke: 3.5, shadowY: 1 }, 1.45, 0, n2.tagline)).setWrap(Math.min(48 * 0.6 * e2.fs(`sm`) / e2.k, n2.width() - c2 - 10 - (r2 ? 20 : 32)));
    let f2 = this.times = this.body.add(new dn(e2, {}, 6, 6));
    for (let t3 of n2.times) {
      let n3 = f2.add(Rn(e2, { gap: 4, pad: [2, 9, 2, 6] }));
      n3.add(new X(e2, `sun-priest`, 14)), n3.add(new B(e2, {}, { px: e2.fs(`md`), weight: 800, color: R.gold900 }, t3));
    }
    if (n2.period && f2.add(a2 ? new W(e2, { shrink: 1 }, { px: l2 ? u2(16) : e2.fs(`xs`), weight: 600, color: R.ink500 }, 1.45, 0, n2.period) : Mi(e2, l2 ? u2(16) : e2.fs(`xs`), n2.period, `#ffffff`, l2 ? 700 : 500)), this.facts = this.body.add(new V(e2, { dir: `col`, align: r2 && !i2 ? `center` : `end`, gap: i2 ? 2 : 4 })), this.facts.shown = false, this.stage = this.body.add(new V(e2, { dir: `row`, justify: `center`, align: `end`, gap: r2 ? 8 : 18 })), this.foot = this.body.add(new pn(e2, {}, { width: () => n2.width() - (r2 ? 20 : 32), gap: 10, rowGap: 6, justify: `between` })), this.st = this.foot.add(ji(e2, { maxW: r2 ? void 0 : (n2.width() - 32) * 0.62, ...l2 && { pad: [5, 14] } })), l2 && this.st.setSkin(`cs-pill-mau`, { r: H.pill, fill: `rgba(255,255,255,0.94)`, drop: [[2, 0, _t(0.25)]] }), this.stTx = this.st.add(new W(e2, { shrink: 1 }, { px: l2 ? u2(16) : e2.fs(`sm`), weight: l2 ? 800 : 700, color: R.ink700 }, 1.3)), this.act = this.foot.add(new V(e2, r2 && !n2.ctaRow ? { dir: `col`, align: `stretch`, gap: 6, w: n2.width() - 20 } : { dir: `row`, align: `center`, gap: 10 })), this.lock = this.act.add(r2 ? new V(e2, { dir: `row`, align: `center`, justify: `center`, gap: 6 }) : ji(e2, {})), this.lock.add(new yt(e2, xt(16), `padlock`, r2 ? R.gold100 : R.ink700)), this.lockTx = this.lock.add(r2 ? Mi(e2, e2.fs(`xs`), ``, R.gold100, 700) : new W(e2, { shrink: 1 }, { px: e2.fs(`sm`), weight: 700, color: R.ink700 }, 1.3)), this.cta = this.act.add(new V(e2, r2 && !n2.ctaRow ? { dir: `col`, align: `stretch` } : { dir: `row`, align: `center` })), n2.factsFoot && (!r2 || i2) && (r2 && (this.act.lay.dir = `row`, this.act.lay.align = `center`, this.act.lay.w = void 0, this.cta.lay.dir = `row`), this.body.detach(this.facts), this.foot.add(this.facts), this.foot.kids.splice(this.foot.kids.indexOf(this.facts), 1), this.foot.kids.splice(this.foot.kids.indexOf(this.act), 0, this.facts), this.foot.detach(this.st), this.times.add(this.st), this.times.kids.splice(this.times.kids.indexOf(this.st), 1), this.times.kids.unshift(this.st), this.st.lay.maxW = void 0, this.facts.lay.grow = 1), n2.seal && (this.sealOn = true, n2.seal !== `foot` && this.st.parent === this.foot && (this.foot.detach(this.st), this.times.add(this.st), this.times.kids.splice(this.times.kids.indexOf(this.st), 1), this.times.kids.unshift(this.st)), this.st.lay.maxW = void 0, this.st.lay.pad = [3, 12, 3, 10], this.st.lay.gap = 5, this.timeNodes = this.times.kids.filter((e3) => e3 !== this.st), r2 && !i2 && (this.body.detach(this.facts), this.body.add(this.facts), this.body.kids.splice(this.body.kids.indexOf(this.facts), 1), this.body.kids.splice(this.body.kids.indexOf(this.foot), 0, this.facts), this.facts.lay.align = `center`)), n2.factsFoot && n2.beside && !r2 && !i2) {
      let t3 = new V(e2, { dir: `row`, align: this.sealOn || n2.beside === `top` ? `stretch` : `end`, gap: 10 }), r3 = t3.add(new V(e2, { dir: `col`, align: `stretch`, gap: 8, shrink: 0, w: Math.round(n2.width() * 0.46) }));
      this.body.detach(s2), r3.add(s2), this.body.detach(this.times), r3.add(this.times), r3.add(new V(e2, { grow: 1 })), this.body.detach(this.stage), t3.add(this.stage), this.stage.lay.grow = 1, this.body.add(t3), this.body.kids.splice(this.body.kids.indexOf(t3), 1), this.body.kids.unshift(t3);
    }
    this.waitFrom = performance.now();
  }
  setChips(e2) {
    for (let e3 of this.chipNodes) this.times.remove(e3);
    this.chipNodes = e2;
    for (let t2 of e2) this.times.add(t2);
  }
  setFacts(e2) {
    this.facts.clear(), e2(this.facts), this.facts.shown = this.facts.kids.length > 0;
  }
  sync(e2) {
    let t2 = this.root, n2 = e2.phase === `live` ? (e2.endsAt ?? 0) - F.now : (e2.startsAt ?? 0) - F.now;
    this.retry = e2.retry;
    let r2 = !!(e2.phase || e2.startsAt || e2.status);
    r2 && (this.waitFrom = performance.now());
    let i2 = !r2 && performance.now() - this.waitFrom > 8e3, a2 = `idle`, o2;
    e2.status ? (a2 = e2.status.tone, o2 = e2.status.text) : e2.phase === `live` ? (a2 = `live`, o2 = this.sealOn ? k(`ui.market.left`, { time: Ke(Math.max(0, Math.ceil(n2 / 1e3))) }) : k(`ui.contest.live`, { time: Ke(Math.max(0, Math.ceil(n2 / 1e3))) })) : e2.phase === `announce` ? (a2 = `soon`, o2 = k(`ui.contest.announce`, { time: Ke(Math.max(0, Math.ceil(n2 / 1e3))) })) : o2 = e2.startsAt ? k(`ui.contest.nextAt`, { time: Le(e2.startsAt), left: ot(Math.max(0, n2)) }) : k(i2 ? `ui.kit.loadLate` : `ui.contest.scheduleLoading`);
    let s2 = `${a2}|${i2}`;
    if (s2 !== this.stKey) {
      this.stKey = s2;
      for (let e4 of [...this.st.kids]) e4 !== this.stTx && this.st.remove(e4);
      this.retryBtn?.parent?.remove(this.retryBtn), this.retryBtn = null;
      let [e3, n3] = Ni[a2];
      if (this.sealOn) {
        this.st.setSkin(`ev-seal-${a2}`, { r: H.pill, fill: a2 === `live` ? R.rose600 : a2 === `soon` ? R.sky700 : R.ink500, drop: [[2, 3, `rgba(20,30,60,0.25)`]] }), this.stTx.style({ color: `#ffffff` });
        let e4 = this.st.add(new yt(t2, j.narrow ? 14 : 18, `hourglass`, `#ffffff`));
        this.st.kids.splice(this.st.kids.indexOf(e4), 1), this.st.kids.unshift(e4);
        for (let e5 of this.timeNodes) e5.shown = a2 !== `live`;
      } else if (this.stTx.style({ color: e3 }), n3) {
        let e4 = this.st.add(Ai(t2, 9, n3, a2 === `live`));
        this.st.kids.splice(this.st.kids.indexOf(e4), 1), this.st.kids.unshift(e4);
      }
      i2 && this.retry && (this.retryBtn = new q(t2, {}, { size: j.row, variant: `soft`, icon: `cycle`, text: k(`ui.kit.retry`) }, () => {
        this.waitFrom = performance.now(), this.stKey = ``, this.retry?.();
      }), this.foot.add(this.retryBtn), this.foot.kids.splice(this.foot.kids.indexOf(this.retryBtn), 1), this.foot.kids.splice(1, 0, this.retryBtn));
    }
    this.stTx.text = o2, this.stTx.setWrap(j.narrow ? Math.max(60, this.ow() - 55) : Math.max(60, (this.st.lay.maxW ?? 400) - 40)), this.lock.shown = !!e2.locked, this.lockTx.text = e2.locked ?? ``, this.act.shown = !!e2.locked || this.cta.kids.some((e3) => e3.shown);
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2, o2] = this.out = rn(this, e2, t2, n2);
    this.bg.lay.abs = { x: -i2, y: -a2 }, this.bg.lay.w = n2 + i2 + o2, this.bg.lay.h = r2 + a2, this.bg.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Fi = (e2) => e2.add(new V(e2.root, { dir: `row`, align: `end`, justify: `end`, gap: j.short ? 12 : 18 }));
function Ii(e2, t2, n2, r2 = {}) {
  let i2 = e2.root, a2 = j.short, o2 = e2.add(new V(i2, { dir: `col`, align: `center` }));
  return r2.ink ? (o2.add(new B(i2, {}, { px: r2.px ?? Math.round(i2.fs(a2 ? `xl` : `x2`) * (r2.big ? 1.45 : 1.1)), weight: 900, color: r2.color ?? R.navy900 }, t2)), o2.add(new B(i2, {}, { px: r2.capPx ?? i2.fs(`xs`), weight: 700, color: R.ink500 }, n2)), o2) : (o2.add(new B(i2, {}, { px: r2.px ?? Math.round(i2.fs(a2 ? `xl` : `x2`) * (r2.big ? 1.45 : 1.1)), weight: r2.px ? 800 : 700, color: r2.color ?? `#ffffff`, halo: R.navy900, stroke: r2.px ? 6 : a2 ? 4 : 5, shadowY: r2.px ? 2 : 0 }, t2)), o2.add(new B(i2, {}, { px: r2.capPx ?? i2.fs(`xs`), weight: 700, color: r2.capPx ? `#ffffff` : R.gold200, halo: R.navy900, stroke: r2.capPx ? 4 : 3, shadowY: 0 }, n2)), o2);
}
var Li = class extends V {
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `col`, align: `center`, gap: 3, w: n2.w, shrink: 1, ...t2 });
    let i2 = this.add(new V(e2, { w: n2.w, h: n2.h }));
    n2.selected && i2.add(new Ct(e2, { abs: { x: n2.w * 0.11, y: n2.h * 0.76 }, w: n2.w * 0.78, h: n2.h * 0.22 }, (e3, t3, n3, r3) => {
      e3.save(), e3.translate(n3 / 2, r3 / 2), e3.scale(n3 / 2, r3 / 2);
      let i3 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
      i3.addColorStop(0, vt(R.gold300, 0.6)), i3.addColorStop(0.7, vt(R.gold300, 0.6)), i3.addColorStop(1, vt(R.gold200, 0)), e3.fillStyle = i3, e3.beginPath(), e3.arc(0, 0, 1, 0, Math.PI * 2), e3.fill(), e3.restore();
    }, 12)), i2.add(new mn(e2, { abs: { x: 0, y: n2.selected ? -3 : 0 }, w: n2.w, h: n2.h }, n2.img, { pos: [0.5, 1], filter: n2.lock ? `saturate(0.15) brightness(0.8)` : `` })).c.setScale(n2.selected ? 1.04 : 1);
    let a2 = this.add(Rn(e2, { dir: `col`, align: `center`, gap: 1, pad: [2, 10, 3, 10], shrink: 1 }));
    if (a2.add(new B(e2, {}, { px: e2.fs(`sm`), weight: 800, color: n2.selected ? R.gold900 : R.ink900 }, n2.name)), n2.lock) {
      let t3 = a2.add(new V(e2, { dir: `row`, align: `center`, gap: 4 }));
      t3.add(new yt(e2, xt(12), `padlock`)), t3.add(new W(e2, { shrink: 1 }, { px: e2.fs(`xs`), weight: 700, color: R.ink700 }, 1.25, 0, n2.lock));
    } else n2.sub && (this.subL = a2.add(new W(e2, { shrink: 1 }, { px: e2.fs(`xs`), weight: 600, color: R.ink700, align: `center` }, 1.25, 0, n2.sub)));
    r2 && this.onTap(r2);
  }
  subL = null;
  arrange(e2, t2, n2, r2) {
    this.subL && Rt(this.subL, n2 - 20), super.arrange(e2, t2, n2, r2);
  }
}, Ri = { 0: [64, 50], 1: [74, 58], 2: [96, 76] }, zi = { 0: [44, 34], 1: [52, 40], 2: [66, 52] }, Bi = class extends V {
  constructor(e2, t2, n2, r2, i2, a2, o2) {
    super(e2, { dir: `col`, align: `center`, gap: 2 });
    let s2 = p[t2], c2 = j.narrow, [l2, u2] = (c2 || a2 ? zi : Ri)[s2.tier], d2 = this.add(new V(e2, { w: l2, h: u2 }));
    r2 && d2.add(new z(e2, { abs: { x: -2, y: -2 }, w: l2 + 4, h: u2 + 4 }, `tn-ring${l2}`, { r: H.pill, border: [2.5, `#ffffff`], drop: [[0, 10, `rgba(242,177,52,0.55)`]] }));
    let f2 = O(`art/siege-node-${s2.tier}`), m2 = d2.add(f2 ? new mn(e2, { abs: { x: 0, y: 0 }, w: l2, h: u2 }, Pe(`art/siege-node-${s2.tier}`), { shadows: [[3, 2, _t(0.35)]] }) : new X(e2, `dia-mach`, 28));
    if (r2 && (m2.c.setScale(1.08), m2.lay.dx = -l2 * 0.04, m2.lay.dy = -u2 * 0.04), n2?.owner) {
      let t3 = s2.tier === 2 ? 28 : 22;
      d2.add(new wn(e2, { abs: { x: l2 - t3 + 4, y: u2 - t3 + 2 } }, { emblem: n2.owner.emblem, id: n2.owner.gid, size: t3 }));
    }
    n2?.live && (d2.add(Ai(e2, 10, R.rose500, true)).lay.abs = { x: 4, y: 2 }), this.add(Rn(e2, { pad: [2, 9, 3, 9] })).add(new B(e2, {}, { px: e2.fs(`xs`), weight: 800, color: i2 ? R.gold900 : R.ink900 }, P.territoryShort(t2))), n2?.attackers.length && !c2 && !a2 && this.add(new B(e2, {}, { px: e2.fs(`xs`), weight: 800, color: R.rose700, halo: `#ffffff`, stroke: 3, shadowY: 0 }, k(`ui.siege.atkCount`, { n: n2.attackers.length, max: 3 }))), this.onTap(o2);
  }
}, Vi = class extends V {
  bg;
  im = null;
  nodes = /* @__PURE__ */ new Map();
  o;
  pick;
  key = ``;
  constructor(e2, t2, n2, r2) {
    super(e2, t2), this.o = n2, this.pick = r2;
    let i2 = (e3, t3) => l.filter((e4) => p[e4].tier === t3).reduce((t4, n3) => Math.hypot(p[n3].at[0] - p[e3].at[0], p[n3].at[1] - p[e3].at[1]) < Math.hypot(p[t4].at[0] - p[e3].at[0], p[t4].at[1] - p[e3].at[1]) ? n3 : t4), a2 = l.filter((e3) => p[e3].tier < 2).map((e3) => [p[e3].at, p[i2(e3, p[e3].tier + 1)].at]);
    this.bg = this.add(new Ct(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, n3, r3, H.lg * t3), e3.clip(), e3.fillStyle = R.sky100, e3.fillRect(0, 0, n3, r3);
      let i3 = this.im;
      i3 && Ve(e3, i3, n3, r3), e3.strokeStyle = R.gold400, e3.globalAlpha = 0.85, e3.lineWidth = Math.max(1, 0.5 * t3), e3.setLineDash([3 * t3, 2.2 * t3]);
      for (let [t4, i4] of a2) e3.beginPath(), e3.moveTo(t4[0] / 100 * n3, t4[1] / 100 * r3), e3.lineTo(i4[0] / 100 * n3, i4[1] / 100 * r3), e3.stroke();
      e3.restore();
    })), O(`art/siege-board`) && Be(Pe(`art/siege-board`), (e3) => {
      this.c.active && (this.im = e3, this.bg.update(`1`));
    });
  }
  sync(e2, t2) {
    let n2 = N.guild?.id ?? 0, r2 = JSON.stringify([e2, t2, n2, Ie.locale]);
    if (r2 !== this.key) {
      this.key = r2;
      for (let e3 of this.nodes.values()) this.remove(e3);
      this.nodes.clear();
      for (let r3 of l) {
        let i2 = e2.find((e3) => e3.id === r3);
        this.nodes.set(r3, this.add(new Bi(this.root, r3, i2, t2 === r3, !!i2?.owner && i2.owner.gid === n2, !!this.o.compact, () => this.pick(r3))));
      }
    }
  }
  intrinsic() {
    for (let e3 of this.kids) e3.measure();
    let e2 = this.o.width();
    return [e2, e2 * 9 / 16];
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure();
    for (let [e3, t3] of this.nodes) {
      let i2 = p[e3].at;
      t3.lay.abs = { x: i2[0] / 100 * n2 - t3.mw / 2, y: i2[1] / 100 * r2 - t3.mh / 2 };
    }
    super.arrange(e2, t2, n2, r2);
  }
}, Hi = `longMach`, Ui = (e2) => O(`art/siege-node-${e2}`) ? Pe(`art/siege-node-${e2}`) : ``;
function Wi(e2, t2, n2) {
  let r2 = new at();
  e2.onDispose(() => r2.done());
  let i2 = t2.add(new V(e2.root, { dir: `col`, align: `stretch` }));
  J(i2, () => Ie.locale, () => Gi(e2, i2, n2, r2), (t3) => e2.crash(t3));
}
function Gi(e2, t2, n2, r2) {
  let i2 = e2.root, s2 = (t3) => e2.crash(t3), c2 = () => fr(n2.terr), u2 = (e3) => Zn(n2, { map: p[e3].map, instance: e3 }, () => L(`siegeJoin`, { terr: e3 })), d2 = (e3) => r2.run(() => L(`siegeDeclare`, { terr: e3 }), { until: () => (Je.msg?.mine?.target ?? null) === e3 });
  function f2(e3) {
    if (!N.guild) return { text: k(`ui.contest.findGuild`), on: () => {
      Ue.windows.guildEvents = false, He(`guild`);
    } };
    let t3 = e3.open ? e3.sideAt(e3.sel) : null;
    if (t3 && e3.level >= 20) return { text: k(t3 === `def` ? `ui.siege.defend` : `ui.siege.attack`), on: () => u2(e3.sel), join: true };
    if (e3.open && e3.joinable.length && e3.level >= 20) {
      let t4 = e3.joinable[0];
      return { text: k(`ui.siege.enter`, { terr: j.short ? P.territory(t4) : P.territoryShort(t4) }), on: () => u2(t4), join: true };
    }
    return e3.open ? { text: k(`ui.siege.declare`), reason: e3.why || k(`ui.siege.notInBattle`) } : e3.declareOpenNow && e3.mine?.target === e3.sel ? { text: k(`ui.siege.declared`), reason: k(`ui.siege.declaredAt`, { terr: P.territory(e3.sel) }) } : e3.declareOpenNow && !e3.problem ? { text: e3.mine?.target ? k(`ui.siege.switch`) : k(`ui.siege.declare`), on: () => d2(e3.sel), busy: r2.on } : { text: k(`ui.siege.declare`), reason: e3.declareOpenNow ? mr(e3.problem ?? ``) : e3.m?.lockedUntil ? k(`ui.siege.locked`) : k(`ui.siege.closedBook`) };
  }
  if (!j.short) {
    ee2();
    return;
  }
  let m2 = t2.add(new V(i2, { dir: `col`, align: `stretch`, gap: 10 })), h2 = m2.add(new Pi(i2, {}, { map: `siegeCity`, glyph: `dia-mach`, title: k(`ui.gact.siegeName`), tagline: k(`ui.siege.tagline`), times: [`21:00`], period: pr(), width: () => e2.inner() })), g2 = new V(i2, { dir: `row`, align: `center`, gap: 4 });
  h2.setChips([new jt(i2, {}, k(`ui.contest.rules`, { name: k(`ui.gact.siegeName`) }), hr()), g2]);
  let _2 = g2.add(new yt(i2, xt(14), `hourglass`)), v2 = g2.add(new B(i2, {}, { px: i2.fs(`xs`), weight: 700, color: R.gold200, halo: R.navy900, stroke: 2, shadowY: 1 }, ``));
  J(h2.cta, () => {
    let e3 = c2();
    return `${!!N.guild}|${e3.joinable[0] ?? ``}|${e3.level >= 20}`;
  }, () => {
    let e3 = c2();
    if (!N.guild) h2.cta.add(Dr(i2));
    else if (e3.joinable.length && e3.level >= 20) {
      let t3 = h2.cta.add(new q(i2, {}, { size: `lg`, variant: `gold`, icon: `crossed-swords`, text: k(`ui.siege.enter`, { terr: P.territory(e3.joinable[0]) }) }, () => u2(e3.joinable[0])));
      Y(t3, () => {
        t3.set({ busy: n2.joining.on });
      }, s2);
    }
  }, s2), Y(h2, () => {
    F.sec;
    let e3 = c2(), t3 = e3.m;
    h2.sync({ phase: t3?.phase, startsAt: t3?.startsAt, endsAt: t3?.endsAt, locked: N.guild ? e3.why : ``, retry: () => L(`siegeInfo`, {}) });
    let n3 = !!N.guild && !!e3.mine?.target && e3.declareOpenNow, r3 = !!N.guild && e3.deadline > F.now;
    g2.shown = n3 || r3, _2.name(n3 ? `war-drum` : `hourglass`), v2.text = n3 ? k(`ui.siege.declaredAt`, { terr: P.territory(e3.mine.target) }) : r3 ? k(`ui.siege.deadline`, { time: Le(e3.deadline), left: ot(e3.deadline - F.now) }) : ``, v2.style({ color: n3 ? `#c8f5dc` : R.gold200 });
  }, s2);
  let y2 = m2.add(new V(i2, { dir: `row`, align: `start`, gap: 10 })), b2 = () => (e2.inner() - 10) * 0.58, x2 = y2.add(new V(i2, { dir: `col`, align: `stretch`, gap: 10, w: b2() })), S2 = x2.add(new Vi(i2, { w: b2() }, { width: b2, compact: true }, (e3) => {
    n2.terr = e3, n2.pane = `terr`;
  }));
  Y(S2, () => {
    let e3 = c2();
    S2.sync(e3.m?.terrs ?? [], e3.sel);
  }, s2);
  let C2 = y2.add(new V(i2, { dir: `col`, align: `stretch`, gap: 6, w: (e2.inner() - 10) * 0.42, shrink: 1 })), w2 = x2.add(new V(i2, { dir: `col`, align: `stretch`, gap: 6 }));
  for (let t3 of [x2, C2]) e2.body.hold(t3);
  J(C2, () => {
    let e3 = c2(), t3 = e3.m;
    return JSON.stringify([n2.pane, e3.sel, !!t3, t3?.terrs, t3?.mine, t3?.phase, t3?.lockedUntil, t3?.last, e3.declareOpenNow, e3.problem, Je.hold, M.sword, r2.on, N.guild?.id]);
  }, () => {
    let e3 = c2(), t3 = e3.m;
    if (w2.clear(), n2.pane === `report` && !t3?.last && (n2.pane = `terr`), C2.add(new Gt(i2, {}, gr(!!t3?.last).map(([e4, t4, n3]) => [e4, t4, n3.icon]), n2.pane, (e4) => {
      n2.pane = e4;
    }, { size: `sm`, scroll: true })), !t3) {
      C2.add(new It(i2, {}, { rows: 2, retry: () => L(`siegeInfo`, {}) }));
      return;
    }
    n2.pane === `terr` ? T2(e3) : n2.pane === `report` ? ta(i2, e3, C2, w2) : (na(i2, w2), ra(i2, e3, C2));
  }, s2);
  function T2(e3) {
    let t3 = p[e3.sel], a2 = e3.view, o2 = an(i2, 11), c3 = new Wt(i2, { shrink: 0 }, { size: 48, node: Ui(t3.tier) ? new mn(i2, { w: 37.44, h: 37.44 }, Ui(t3.tier)) : void 0, icon: Ui(t3.tier) ? void 0 : `dia-mach`, glyph: true }), l2 = Zt(C2, { lead: c3, name: P.territory(e3.sel), help: [P.territory(e3.sel), [[`dia-mach`, k(`ui.siege.desc.${t3.tier}`)]]] });
    if (l2.name.style({ px: an(i2, 15) }), e3.tierTag) {
      let t4 = l2.name.parent, n3 = t4.add(new V(i2, { dir: `row` }));
      n3.add(new K(i2, {}, { text: e3.tierTag, tone: `accent`, soft: true })), t4.kids.splice(t4.kids.indexOf(n3), 1), t4.kids.unshift(n3);
    }
    a2?.live && C2.add(new V(i2, { dir: `row` })).add(new K(i2, {}, { text: k(`ui.siege.liveNow`), tone: `danger`, icon: `crossed-swords` })), $i(C2, a2, e3.sel, o2, 22), C2.add(new z(i2, { h: 1 }, `sg-hr`, { r: 0, fill: `#e3e8f0` }));
    let f3 = C2.add(new V(i2, { dir: `row`, align: `center`, gap: 6 }));
    f3.add(new B(i2, {}, { px: o2, weight: 700, color: U.sub }, k(`ui.siege.attackers`, { n: a2?.attackers.length ?? 0, max: 3 }))), ea(f3, a2, 26);
    let m3 = C2.add(new dn(i2, { pad: [2, 0, 0, 0] }, 6, 6)), h3 = e3.sideAt(e3.sel), g3 = (e4, t4) => m3.add(new ln(i2, { grow: 1 }, { px: i2.fs(`xs`), weight: 500, color: t4 }, e4, 1.4));
    if (e3.open && h3) {
      let t4 = m3.add(new q(i2, {}, { size: j.ctl, variant: `gold`, icon: `crossed-swords`, text: k(h3 === `def` ? `ui.siege.defend` : `ui.siege.attack`) }, () => u2(e3.sel)));
      Y(t4, () => {
        t4.set({ busy: n2.joining.on });
      }, s2);
    } else e3.declareOpenNow && e3.mine?.target === e3.sel ? (m3.add(new K(i2, {}, { text: k(`ui.siege.declared`), tone: `success`, icon: `crossed-swords` })), e3.mine.rank <= 1 && m3.add(new Ft(i2, {}, { size: j.ctl, variant: `line`, icon: `cross-mark`, text: k(`ui.siege.withdraw`), confirm: k(`ui.siege.withdrawSure`) }, () => d2(null)))) : e3.declareOpenNow && !e3.problem ? m3.add(new q(i2, {}, { size: j.ctl, variant: `gold`, icon: `war-drum`, text: e3.mine?.target ? k(`ui.siege.switch`) : k(`ui.siege.declare`), busy: r2.on }, () => d2(e3.sel))) : e3.declareOpenNow && e3.problem && N.guild ? g3(mr(e3.problem), R.gold800) : !e3.declareOpenNow && N.guild && !e3.open && g3(e3.m?.lockedUntil ? k(`ui.siege.locked`) : k(`ui.siege.closedBook`), U.body);
    m3.shown = m3.kids.length > 0;
  }
  function ee2() {
    let r3 = j.narrow, u3 = zn(e2), m3 = e2.inner() + u3[1] + u3[3], h3 = t2.add(new qn(i2, {}, r3 ? 374.4 : 752, r3 ? 566 : 582, r3 ? m3 / Vn(i2, 374.4) : Math.min(1, m3 / Vn(i2, 752)))), g3 = (e3) => h3.L(e3), _3 = (e3) => h3.F(e3), v3 = (e3, t3 = `#ffffff`, n3 = 800) => Un(_3(e3), e3, t3, void 0, n3), y3 = (e3, t3) => r3 ? t3 : e3, b3 = 0;
    h3.area = (t3, n3, i3, a2) => {
      let [o2, s3] = h3.parent ? Kn(e2, h3.parent) : [0, 0], c3 = e2.body.content.kids[0], l2 = c3 ? Kn(e2, c3)[1] + c3.h : 0;
      return b3 = Math.max(0, s3 + n3 - l2 - g3(r3 ? 5 : 10.5)), [-(o2 + t3), -b3, m3, a2 + b3 + u3[2]];
    }, h3.fill = (t3) => r3 ? t3 - b3 - u3[2] : Math.max(t3 - b3 - u3[2], e2.bodyMax(h3));
    let x3 = r3 ? qi : Ki, S3 = O(x3), C3 = S3 ? Pe(x3) : O(`art/siege-board`) ? Pe(`art/siege-board`) : ``, w3 = (e3) => S3 ? Ji[r3 ? `m` : `d`][e3] : [p[e3].at[0] / 100, p[e3].at[1] / 100], T3 = S3 ? r3 ? 1 : 4 / 3 : 16 / 9, ee3 = g3(r3 ? 419 : 853.6), ne2 = g3(328.9), E2 = h3.add(new Tt(i2, { abs: { x: 0, y: 0 } })), re2 = r3 ? h3.add(new z(i2, { abs: { x: 0, y: 0 } }, `sg-paper${Math.round(g3(10))}`, { r: g3(10), fill: `#ffffff` })) : null, ie2 = [];
    h3.after = (e3) => {
      let t3 = e3[2], n3 = r3 ? ne2 + b3 : e3[3];
      if (E2.lay.abs = { x: e3[0], y: e3[1] }, E2.lay.w = t3, E2.lay.h = n3, E2.measure(), E2.arrange(e3[0], e3[1], t3, n3), re2) {
        let n4 = e3[1] + b3 + ne2, r4 = e3[3] - b3 - ne2;
        re2.lay.w = t3, re2.lay.h = r4, re2.measure(), re2.arrange(e3[0], n4, t3, r4);
      }
      let i3 = r3 ? 0 : Math.max(0, e3[3] - g3(582)), a2 = [g3(y3(402, 187)), b3 + g3(y3(211, 187)) + i3 / 2], o2 = w3(`toLong`);
      C3 && Bn(E2, C3, t3, n3, ee3, o2, a2, T3);
      let s3 = Math.max(ee3, t3, n3 * T3, a2[0] / o2[0], (t3 - a2[0]) / (1 - o2[0]), a2[1] / o2[1] * T3, (n3 - a2[1]) / (1 - o2[1]) * T3), c3 = s3 / T3, l2 = s3 > t3 ? a2[0] - o2[0] * s3 : (t3 - s3) / 2, u4 = c3 > n3 ? a2[1] - o2[1] * c3 : (n3 - c3) / 2;
      for (let { id: t4, n: n4 } of ie2) {
        let [r4, i4] = w3(t4), a3 = e3[0] + l2 + r4 * s3, o3 = e3[1] + u4 + i4 * c3 + g3(y3(6, 4));
        n4.measure();
        let d3 = a3 - n4.mw / 2, f3 = o3 - n4.foot;
        n4.lay.abs = { x: d3, y: f3 }, n4.arrange(d3, f3, n4.mw, n4.mh);
      }
    };
    let ae2 = h3.put(new V(i2, { dir: `col`, align: `start`, gap: g3(y3(3, 2.5)) }), y3(28.5, 17), y3(10, 9.5));
    ae2.add(new W(i2, {}, v3(y3(30.4, 16.4), `#ffffff`, 900), r3 ? 1 : 1.2, 2, k(`ui.gact.siegeName`))).setWrap(g3(y3(480, 110)));
    let oe2 = y3(16.5, 9.2), se2 = ae2.add(new B(i2, {}, v3(oe2), ``)), ce2 = ae2.add(new B(i2, {}, v3(oe2), ``));
    h3.put(new Yt(i2, {}, k(`ui.contest.rules`, { name: k(`ui.gact.siegeName`) }), hr(), Math.round(g3(y3(34.5, 22.4)))), y3(31.5, 22.4), y3(31.5, 18.4), { right: true, ax: 0.5, ay: 0.5 }), Y(ae2, () => {
      F.sec;
      let e3 = c2(), t3 = e3.m, n3 = t3?.phase === `live`, r4 = t3?.phase === `announce`, i3 = Math.max(0, Math.ceil((((n3 ? t3?.endsAt : t3?.startsAt) ?? 0) - F.now) / 1e3));
      se2.text = n3 ? k(`ui.contest.live`, { time: Ke(i3) }) : r4 ? k(`ui.contest.announce`, { time: Ke(i3) }) : `21:00 · ${pr()}`, se2.style({ color: n3 ? R.rose200 : `#ffffff` });
      let a2 = !!N.guild && !!e3.mine?.target && e3.declareOpenNow, o2 = !!N.guild && e3.deadline > F.now;
      ce2.text = a2 ? k(`ui.siege.declaredAt`, { terr: P.territory(e3.mine.target) }) : o2 ? k(`ui.siege.deadline`, { time: Le(e3.deadline), left: ot(e3.deadline - F.now) }) : e3.why, ce2.shown = !!ce2.text, ce2.style({ color: a2 ? `#c8f5dc` : `#ffffff` }), G(se2, _3(oe2), g3(y3(560, 330)), 0.6), G(ce2, _3(oe2), g3(y3(560, 330)), 0.6);
    }, s2);
    let D2 = h3.layer();
    J(D2, () => {
      let e3 = c2(), t3 = e3.m, n3 = f2(e3), r4 = Ne(M.record, `siege`);
      return JSON.stringify([n3.text, n3.reason, !!n3.on, n3.busy, t3?.phase, e3.sel, t3?.terrs, t3?.mine, !!t3?.last, t3?.lockedUntil, e3.declareOpenNow, e3.problem, e3.level, r4.sum, Ln(`siege`), N.guild?.id]);
    }, () => {
      let e3 = c2(), t3 = e3.m, u4 = f2(e3), m4 = Ne(M.record, `siege`), b4 = e3.view, x4 = p[e3.sel], S4 = h3.put(new V(i2, { dir: `col`, align: `end`, gap: g3(y3(1.5, 1)) }), y3(63.75, 38), y3(18.5, 15), { right: true, ax: 1, to: D2 });
      S4.add(new B(i2, {}, v3(y3(20, 12.6)), `${k(`ui.act.sum`)} ${A(m4.sum)}`)), S4.add(new B(i2, {}, v3(y3(20, 12.6)), Pn(`siege`))), ie2.length = 0;
      for (let a2 of l) {
        let o2 = t3?.terrs.find((e4) => e4.id === a2);
        ie2.push({ id: a2, n: D2.add(new Qi(i2, a2, p[a2].tier, a2 === e3.sel, !!o2?.live, r3, g3, v3, () => {
          n2.terr = a2;
        })) });
      }
      if (r3 || h3.put(new z(i2, { w: g3(561.75), h: g3(120.4) }, `sg-card${Math.round(g3(14))}`, { r: g3(14), fill: `#ffffff`, drop: [[2, 10, `rgba(20,36,76,0.18)`]] }), 9, 393.75, { band: 2, to: D2 }), !t3) h3.put(new It(i2, { w: g3(y3(520, 340)) }, { rows: 2, retry: () => L(`siegeInfo`, {}) }), y3(28, 17), y3(410, 345), { band: 2, to: D2 });
      else {
        let t4 = g3(y3(82.5, 47));
        h3.put(new Wt(i2, {}, { size: t4, node: Ui(x4.tier) ? new mn(i2, { w: t4 * 0.78, h: t4 * 0.78 }, Ui(x4.tier)) : void 0, icon: Ui(x4.tier) ? void 0 : `dia-mach`, glyph: true }), y3(60.75, 36.8), y3(442.5, 352.7), { ax: 0.5, ay: 0.5, band: 2, to: D2 });
        let n3 = h3.put(new V(i2, { dir: `row`, align: `center`, gap: g3(y3(17, 8)) }), y3(115.5, 70.4), y3(414.75, 351.6), { ay: 0.5, band: 2, to: D2 }), s3 = n3.add(new B(i2, {}, { px: _3(y3(20.1, 13.1)), weight: 800, color: Yi }, P.territory(e3.sel)));
        G(s3, _3(y3(20.1, 13.1)), g3(y3(220, 230)), 0.6), e3.tierTag && n3.add(new K(i2, {}, { text: e3.tierTag, tone: `accent`, soft: true }));
        let c3 = new Yt(i2, {}, P.territory(e3.sel), [[`dia-mach`, k(`ui.siege.desc.${x4.tier}`)]], Math.round(g3(y3(28, 22.4))));
        r3 ? h3.put(c3, 351.6, 351.6, { ax: 0.5, ay: 0.5, band: 2, to: D2 }) : n3.add(c3), $i(h3.put(new V(i2, { dir: `row`, align: `center`, gap: g3(y3(7.5, 7)) }), y3(114.75, 15.5), y3(445.5, 391), { ay: 0.5, band: 2, to: D2 }), b4, e3.sel, _3(y3(15, 13)), Math.round(g3(y3(30, 28))));
        let l2 = h3.put(new V(i2, { dir: `row`, align: `center`, gap: g3(y3(10.5, 0)) }), y3(114.75, 15.5), y3(471, 415.2), { ay: 0.5, band: 2, to: D2 });
        l2.add(new B(i2, {}, { px: _3(y3(15, 12.7)), weight: 800, color: Yi }, k(`ui.siege.attackers`, { n: b4?.attackers.length ?? 0, max: 3 }))), ea(r3 ? h3.put(new V(i2, { dir: `row`, align: `center`, gap: g3(17.3) }), 35.6, 441.9, { ay: 0.5, band: 2, to: D2 }) : l2.add(new V(i2, { dir: `row`, align: `center`, gap: g3(5.6) })), b4, Math.round(g3(y3(30, 31.4))));
        let u5 = h3.put(new V(i2, { dir: `row`, align: `center`, gap: g3(6) }), y3(114.75, 15.5), y3(498, 467.1), { ay: 0.5, band: 2, to: D2 }), f3 = (e4, t5) => {
          let n4 = u5.add(new B(i2, {}, { px: _3(y3(13.9, 12.5)), weight: 700, color: t5 }, e4));
          G(n4, _3(y3(13.9, 12.5)), g3(y3(285, 235)), 0.6);
        };
        b4?.live ? f3(k(`ui.siege.liveNow`), R.rose600) : e3.declareOpenNow && e3.mine?.target === e3.sel ? (f3(k(`ui.siege.declared`), Xi), e3.mine.rank <= 1 && u5.add(new Ft(i2, {}, { size: j.ctl, variant: `line`, text: k(`ui.siege.withdraw`), confirm: k(`ui.siege.withdrawSure`), dims: { h: g3(y3(26, 22)) } }, () => d2(null)))) : e3.declareOpenNow && e3.problem && N.guild ? f3(mr(e3.problem), e3.problem === `own` ? Xi : R.gold800) : !e3.declareOpenNow && N.guild && !e3.open && f3(e3.m?.lockedUntil ? k(`ui.siege.locked`) : k(`ui.siege.closedBook`), U.body), u5.shown = u5.kids.length > 0;
        let p2 = Me(`siege`, e3.level, o.siege.win, e3.el)[0];
        if (r3 ? h3.put(new z(i2, { w: g3(108.3), h: g3(101.1) }, `sg-rw${Math.round(g3(7))}`, { r: g3(7), fill: [[0, `#ffffff`], [1, `#eef1f7`]], border: [1, `#dfe4ee`], drop: [[2, 5, `rgba(20,36,76,0.16)`]] }), 257, 372.2, { band: 2, to: D2 }) : h3.put(new z(i2, { w: 1, h: g3(90) }, `sg-vr`, { r: 0, fill: `#e3e8f0` }), 402, 411, { band: 2, to: D2 }), h3.put(new B(i2, {}, { px: _3(y3(12.6, 9.8)), weight: 800, color: Yi }, k(`ui.siege.rewardCap`)), y3(489.75, 311.5), y3(419.25, 384.8), { ax: 0.5, ay: 0.5, band: 2, to: D2 }), p2) {
          let e4 = g3(y3(55, 62)), t5 = h3.put(new X(i2, a[p2.id]?.icon || `dia-mach`, e4), y3(460.5, 311.9), y3(462, 428.9), { ax: 0.5, ay: 0.5, band: 2, to: D2 });
          t5.onTap(() => un(t5.scene, t5, { item: { uid: `sg-rw`, id: p2.id, qty: p2.qty } }));
          let n4 = p2.p === void 0 ? `×${p2.qty}` : `${Math.round(p2.p * 100)}%`;
          h3.put(new B(i2, {}, Un(_3(y3(23, 15.9)), y3(23, 15.9), `#ffffff`, 0.2, 900), n4), y3(494.25, 352), y3(466.5, 457.7), r3 ? { right: false, ax: 1, ay: 0.5, band: 2, to: D2 } : { ay: 0.5, band: 2, to: D2 });
        }
      }
      let C4 = h3.put(new V(i2, { dir: `row`, align: `center`, gap: g3(y3(5.6, 5)) }), y3(5.25, 9), y3(527.25, 484.8), { band: 2, to: D2 }), w4 = (e4, t4, n3, r4) => {
        let a2 = C4.add(new q(i2, {}, { size: j.ctl, variant: `line`, icon: e4, text: `${t4} ›`, dims: { w: g3(n3), h: g3(y3(34.5, 25.3)) }, px: _3(y3(15, 12.6)) }, () => r4(a2)));
        return a2;
      };
      t3?.last && w4(`scroll-quill`, k(`ui.siege.view.report`), y3(120, 111.2), (t4) => te2(t4, (t5) => ta(i2, e3, t5, t5))), w4(`crown`, k(`ui.siege.view.perks`), y3(118, 113), (e4) => te2(e4, (e5) => na(i2, e5))), w4(`podium-winner`, k(`ui.act.board`), y3(152, 122), (e4) => Er(e4, `siege`));
      let T4 = g3(y3(47, 40.5)), ee4 = _3(y3(22, 16.2)), ne3 = h3.put(new q(i2, {}, { size: j.ctl, variant: `line`, text: k(`ui.siege.seeRewards`), dims: { w: g3(y3(157.5, 167.5)), h: T4 }, px: ee4 }, () => te2(ne3, (t4) => ra(i2, e3, t4, t4.lay.w - 70))), y3(422.6, 9), y3(521.6, 521.3), { band: 2, to: D2 });
      ne3.lay.h = T4;
      let E3 = h3.put(new q(i2, {}, { size: j.ctl, variant: `gold`, text: u4.text, dims: { w: g3(y3(163, 180.5)), h: T4 }, px: ee4, disabled: !u4.on, offLive: !u4.on, reason: u4.reason, busy: u4.busy }, u4.on), y3(585.75, 185.6), y3(521.6, 521.3), { band: 2, to: D2 });
      E3.lay.h = T4, u4.join && Y(E3, () => {
        E3.set({ busy: n2.joining.on }), E3.lay.h = T4;
      }, s2);
    }, s2);
  }
  function te2(e3, t3) {
    let n3 = j.narrow ? 420 : 520, r3 = kt(e3.scene, Et(e3), (r4, i3, a2) => {
      try {
        t3(r4.add(new V(a2, { dir: `col`, align: `stretch`, gap: 8, w: At(e3.scene, n3) - 28 - 30, pad: [0, 30, 0, 0] })));
      } catch (e4) {
        s2(e4);
      }
    }, { width: n3, place: `center` });
    setTimeout(() => {
      r3.dirty(), r3.layout(true);
    }, 0);
  }
}
var Ki = `art/siege-board-tam-d`, qi = `art/siege-board-tam-m`, Ji = { d: { huyenVu: [0.5375, 0.267], bachHo: [0.275, 0.377], thanhLong: [0.7725, 0.363], toLong: [0.5175, 0.42], thanhKhau: [0.3025, 0.517], xichHa: [0.73, 0.527], chuTuoc: [0.5225, 0.603] }, m: { huyenVu: [0.497, 0.3675], bachHo: [0.197, 0.461], thanhLong: [0.787, 0.466], toLong: [0.4995, 0.528], thanhKhau: [0.243, 0.606], xichHa: [0.745, 0.606], chuTuoc: [0.492, 0.73] } }, Yi = `#17284f`, Xi = `#2f8a1f`, Zi = { 0: [52, 36], 1: [54, 34.3], 2: [69, 45] }, Qi = class extends V {
  foot = 0;
  constructor(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
    super(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: o2(a2 ? -1 : 0) });
    let l2 = o2(Zi[n2][+!!a2]) * (r2 ? a2 ? 1.23 : 1.3 : 1), u2 = Ui(n2), d2 = l2 * (n2 === 1 ? 220 / 216 : n2 === 2 ? 260 / 264 : 200 / 207), f2 = this.add(new V(e2, { w: l2, h: d2 }));
    r2 && f2.add(new Ct(e2, { abs: { x: -l2 * 0.45, y: -d2 * 0.25 }, w: l2 * 1.9, h: d2 * 1.55 }, (e3, t3, n3, r3) => {
      let i3 = n3 / 1.9, a3 = r3 / 1.55, o3 = n3 / 2, s3 = a3 * 0.78, c3 = a3 * 1.07, l3 = i3 * 0.56;
      e3.fillStyle = `rgba(255,214,64,0.68)`, e3.beginPath(), e3.ellipse(o3, c3, i3 * 0.76, a3 * 0.22, 0, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = `#ffd23f`, e3.lineWidth = 2.5 * t3, e3.stroke(), e3.fillStyle = `rgba(255,240,140,0.55)`, e3.beginPath(), e3.arc(o3, s3, l3, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = `rgba(255,230,110,0.45)`, e3.lineWidth = 6 * t3, e3.stroke(), e3.strokeStyle = `#ffdc4a`, e3.lineWidth = 2 * t3, e3.stroke();
    })), f2.add(u2 ? new mn(e2, { abs: { x: 0, y: 0 }, w: l2, h: d2 }, u2, { shadows: [[3, 2, `rgba(20,30,60,0.3)`]] }) : new X(e2, `dia-mach`, l2)), i2 && (f2.add(Ai(e2, o2(a2 ? 7 : 10), R.rose500, true)).lay.abs = { x: l2 * 0.08, y: d2 * 0.04 }), this.add(new B(e2, {}, s2(a2 ? 11.5 : 18.4, `#ffffff`, 900), P.territoryShort(t2))), this.foot = d2 * 0.97, this.onTap(c2);
  }
};
function $i(e2, t2, n2, r2, i2) {
  let a2 = e2.root;
  t2?.owner && e2.add(new wn(a2, { shrink: 0 }, { emblem: t2.owner.emblem, id: t2.owner.gid, size: i2 }));
  let o2 = t2?.owner ? t2.owner.leader && n2 === `toLong` ? k(`ui.siege.ownerLord`, { guild: t2.owner.name, title: k(`ui.sword.src.lord`), lord: t2.owner.leader }) : k(`ui.siege.ownerIs`, { guild: t2.owner.name }) : k(`ui.siege.ownerNpc`, { npc: k(`ui.siege.guardName`) }), s2 = t2?.owner && !(t2.owner.leader && n2 === `toLong`) ? o2.indexOf(t2.owner.name) : -1;
  if (s2 > 0) {
    let n3 = t2.owner.name, i3 = /[«"“「『]$/.exec(o2.slice(0, s2))?.[0] ?? ``, c2 = o2.slice(0, s2 - i3.length), l2 = o2.slice(s2 + n3.length);
    e2.add(new B(a2, { shrink: 0 }, { px: r2, weight: 700, color: `#4a5878` }, c2.trim())), e2.add(new B(a2, { shrink: 1 }, { px: r2, weight: 800, color: R.rose600 }, `${i3}${n3}${l2}`));
  } else e2.add(new ln(a2, { grow: 1, shrink: 1 }, { px: r2, weight: 700, color: Yi }, o2, 1.45));
}
function ea(e2, t2, n2) {
  let r2 = e2.root;
  for (let i2 = 0; i2 < 3; i2++) {
    let a2 = t2?.attackers[i2];
    if (a2) {
      let t3 = e2.add(new wn(r2, { shrink: 0 }, { emblem: a2.emblem, id: a2.gid, size: n2 }));
      kn(t3, `${a2.name} · ${k(`ui.siege.camp`, { n: i2 + 1 })}`);
    } else e2.add(new z(r2, { w: n2, h: n2, shrink: 0 }, `sg-slot${n2}`, { r: H.pill, fill: `#eef1f6`, inset: [[1.5, `#d6dce7`]] }));
  }
}
function ta(e2, t2, n2, r2) {
  let i2 = t2.m?.last, a2 = N.guild?.id ?? 0, o2 = j.narrow;
  if (!i2) return;
  let s2 = n2.add(new Nt(e2, {}, { label: k(`ui.siege.report`), icon: `scroll-quill`, tone: R.sky700, flush: true }));
  for (let t3 of i2.results) s2.rows.add(new Mt(e2, {}, { icon: t3.changed ? `crossed-swords` : `shield`, title: P.territory(t3.terr), highlight: !!t3.winner && t3.winner.gid === a2, sub: t3.winner ? t3.changed ? k(`ui.siege.res.captured`, { guild: t3.winner.name }) : k(`ui.siege.res.held`, { guild: t3.winner.name }) : t3.prev ? k(`ui.siege.res.lost`, { guild: t3.prev.name }) : k(`ui.siege.res.npc`, { npc: k(`ui.siege.guardName`) }) }));
  if (i2.mine && s2.rows.add(new Mt(e2, {}, { icon: `person`, title: k(`ui.siege.res.me`, { pts: Xe(i2.mine.pts), rank: i2.mine.rank }), sub: i2.mine.won ? k(`ui.siege.res.won`) : k(`ui.siege.res.notWon`), highlight: true })), !i2.guilds.length) return;
  let c2 = r2.add(new Nt(e2, {}, { label: k(`ui.siege.feats`), icon: `podium-winner`, tone: R.gold600, flush: true, bold: true })).rows.add(new V(e2, { dir: `col`, align: `stretch`, gap: Tn.gap() }));
  i2.guilds.forEach((t3, n3) => {
    let r3 = c2.add(new Tn(e2, {}, n3 + 1)).add(new Dn(e2, {}, { emblem: t3.emblem, id: t3.gid, name: t3.name, rank: n3 + 1, highlight: t3.gid === a2 }));
    t3.lots && r3.trail.add(new K(e2, {}, { text: k(`ui.contest.lotCount`, { n: t3.lots }), tone: `accent`, icon: `open-treasure-chest` })), r3.trail.add(new V(e2, { dir: `row`, justify: `end`, minW: o2 ? 0 : 60 })).add(new B(e2, {}, { px: e2.fs(`md`), weight: 700, color: U.title }, Xe(t3.pts))), t3.parts.length && (t3.gid === a2 || !o2) && c2.add(new V(e2, { pad: [0, 12, 6, o2 ? 12 : 52] })).add(new ln(e2, {}, { px: e2.fs(`xs`), weight: 500, color: U.body }, t3.parts.map((e3) => `${_r(e3.k)} +${e3.n}`).join(` · `), 1.45));
  });
}
function na(e2, t2) {
  let n2 = Je.hold.lord, r2 = qe(M.name), i2 = !!M.sword && je(M.sword, r2) === Hi, a2 = j.narrow, o2 = t2.add(new Nt(e2, {}, { label: k(`ui.siege.perks`), icon: `crown`, tone: R.gold600, flush: true })), s2 = (t3) => new mn(e2, { w: a2 ? 40 : 52, h: a2 ? 32 : 40 }, t3), c2 = o2.rows.add(new Qt(e2, {}, { lead: s2(Pe(`prop/lordPlinth`)), title: k(`ui.siege.perk.statue`, { title: k(`ui.sword.src.lord`) }), sub: k(`ui.siege.perk.statueSub`), wrap: true })).trail.add(new V(e2, { dir: `col`, align: `end`, gap: 4 }));
  c2.add(new B(e2, {}, { px: e2.fs(`xs`), weight: 500, color: n2 ? U.title : U.body }, n2 ? k(`ui.siege.perk.statueNow`, { name: n2 }) : k(`ui.siege.perk.statueEmpty`))), c2.add(new q(e2, {}, { size: j.row, variant: `line`, icon: `compass`, text: k(`ui.map.goTo`) }, () => {
    wt(), nt({ map: `lacPhong`, x: 32.5, y: 15.5, label: k(`ui.siege.statuePlace`) }), Ue.windows.guildEvents = false;
  }));
  let l2 = o2.rows.add(new Qt(e2, {}, { lead: s2(Pe(`ride/${Hi}`)), title: P.sword(Hi), sub: k(`ui.siege.perk.swordSub`, { title: k(`ui.sword.src.lord`) }), wrap: true, highlight: r2 }));
  i2 ? l2.trail.add(new K(e2, {}, { text: k(`ui.sword.inUse`), tone: `accent` })) : r2 ? l2.trail.add(new q(e2, {}, { size: j.row, variant: `gold`, text: k(`ui.sword.use`) }, () => L(`swordSkin`, { id: Hi }))) : l2.trail.add(new K(e2, {}, { text: k(`ui.siege.perk.swordLocked`, { title: k(`ui.sword.src.lord`) }), tone: `muted`, icon: `padlock` })), o2.rows.add(new Qt(e2, {}, { lead: s2(Pe(`icon/long-mach-lord`)), title: k(`ui.siege.perk.tag`), sub: k(`ui.siege.perk.tagSub`, { title: k(`ui.sword.src.lord`) }), wrap: true })), o2.rows.add(new Qt(e2, {}, { lead: Ui(1) ? s2(Ui(1)) : new X(e2, `dia-mach`, 28), title: k(`ui.siege.perk.daily`), sub: k(`ui.siege.perk.dailySub`, { a: g[1], b: g[2] }), wrap: true }));
}
function ra(e2, t2, n2, r2) {
  let i2 = (e3) => {
    if (r2) for (let t3 of e3.kids) t3 instanceof pn ? t3.lay.w = r2 : i2(t3);
    return e3;
  }, a2 = n2.add(new Nt(e2, {}, { label: k(`ui.siege.rewards`), icon: `present`, tone: R.jade500, aside: true }));
  a2.aside.add(new jt(e2, {}, k(`ui.siege.rewards`), [[`open-treasure-chest`, k(`ui.siege.lotsFeat`, { gates: 2, r1: v[0], r2: v[1] })]]));
  let s2 = () => new K(e2, {}, { text: k(`ui.siege.contribTier`, { a: be(1), b: be(4), c: be(99) }), icon: `pagoda` }), c2 = () => new K(e2, {}, { text: k(`ui.siege.honFrom`, { realm: P.level(36) }), tone: `faint`, icon: `padlock` });
  a2.rows.add(i2(new On(e2, {}, { title: k(`ui.siege.rewardWin`), place: 0, mark: `★`, reward: { items: Me(`siege`, t2.level, o.siege.win, t2.el) }, tags: (n3) => {
    n3.add(new K(e2, {}, { text: k(`ui.siege.lotsHeld`, { a: T[0], b: T[1], c: T[2] }), tone: `accent`, icon: `open-treasure-chest` })), n3.add(new K(e2, {}, { text: k(`ui.siege.winTier`, { b: Math.round((ue[1] - 1) * 100), c: Math.round((ue[2] - 1) * 100) }), tone: `accent`, icon: `dia-mach` })), n3.add(s2()), t2.level < 36 && n3.add(c2());
  } }))), a2.rows.add(i2(new On(e2, {}, { title: k(`ui.siege.rewardLose`), place: 3, mark: `·`, reward: { items: Me(`siege`, t2.level, o.siege.lose, t2.el) }, tags: (e3) => {
    e3.add(s2()), t2.level < 36 && e3.add(c2());
  } })));
}
var ia = (e2) => Pe(`mob/${e2}`), aa = { d: [`art/tong-van-stage-tam-d`, 4 / 3], m: [`art/tong-van-stage-tam-m`, 2 / 3] }, oa = { d: [[143, 107], [146, 107], [161, 111]], m: [[108, 80], [110, 82], [118, 82]] }, sa = { live: `#3cc25a`, soon: `#3cc25a`, idle: `#cfd6e2` };
function ca(e2, t2, n2) {
  let r2 = new at();
  e2.onDispose(() => r2.done());
  let i2 = j.narrow && !j.short ? Vt(e2, t2, new V(e2.root, { dir: `col`, align: `center`, gap: 3, grow: 1 })) : void 0, a2 = t2.add(new V(e2.root, { dir: `col`, align: `stretch`, grow: 1 }));
  J(a2, () => Ie.locale, () => j.short ? _a(e2, a2, n2, r2) : ha(e2, a2, n2, r2, i2), (t3) => e2.crash(t3));
}
var la = (e2) => {
  L(`tongVanList`, {}), Ue.windows.guildEvents = false, nt({ map: e2.map, x: e2.x, y: e2.y, cart: e2.gid, labelKey: `ui.tongVan.cartLabel` });
};
function ua(e2, t2, n2, r2) {
  let i2 = ia(t2.def.cart), a2 = M.linhThach ?? 0, o2 = t2.fee > a2;
  Hn(e2, { title: k(`ui.tongVan.confirm`, { tier: P.tongVanTier(t2.def.tier), map: P.map(t2.sel) }), lead: `an-tong-van`, leadArt: (e3, t3) => new mn(e3, { w: t3, h: t3 }, i2, { pos: [0.5, 0.6] }), art: (e3, t3) => new mn(e3, { w: t3, h: t3 * 0.72 }, i2, { pos: [0.5, 1] }), lines: k(`ui.tongVan.confirmNote`, { n: t2.def.minEscort }).replace(/([.。])\s*/g, `$1
`).split(`
`).filter(Boolean), wallet: { glyph: hn.linhThach, desk: k(`ui.guild.donateHave`, { n: Ye(a2) }), phone: `${k(`ui.money.linhThach`)} ${Ye(a2)}`, lack: o2, way: { text: k(`ui.kit.goFind`), go: (e3) => Bt(e3.scene, Et(e3), a2, t2.fee) } }, ok: { text: k(`ui.tongVan.open`), glyph: t2.fee ? hn.linhThach : void 0, price: t2.fee ? Ye(t2.fee) : void 0, off: t2.problem ? t2.why(t2.problem) : void 0, run: () => {
    wt();
    let e3 = vr(n2.map, n2.tier);
    r2.run(() => L(`tongVanOpen`, { map: e3.sel, tier: e3.tier }), { until: () => !!We() });
  } } });
}
var da = class extends V {
  btn;
  inner;
  constructor(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2 = {}) {
    super(e2, { w: t2, h: n2 }), this.btn = this.add(new q(e2, { abs: { x: 0, y: 0 }, w: t2, h: n2, minW: t2 }, { variant: r2 ? `gold` : `line`, text: ` `, ...o2 && a2 ? { rect: true } : {}, offLive: true, ...u2 }, l2)), this.inner = this.add(new V(e2, { abs: { x: 0, y: 0 }, w: t2, h: n2, dir: o2 && a2 ? `col` : `row`, align: `center`, justify: `center`, gap: o2 ? 0 : c2(24) }));
    let d2 = this.inner.add(new B(e2, { shrink: 1 }, { px: s2(o2 ? 18 : 23), weight: 800, color: U.title }, i2));
    if (G(d2, s2(o2 ? 18 : 23), t2 - c2(o2 ? 24 : 40), 0.6), a2) {
      let t3 = this.inner.add(new V(e2, { dir: `row`, align: `center`, gap: c2(o2 ? 4 : 5) }));
      t3.add(new X(e2, hn.linhThach, c2(o2 ? 19 : 30))), t3.add(new B(e2, {}, { px: s2(o2 ? 17 : 21), weight: 800, color: U.title }, Ye(a2)));
    }
    this.inner.shown = !u2.busy;
  }
};
function fa(e2, n2, r2, i2, a2, o2, s2, c2, l2, u2) {
  let d2 = new V(e2, { dir: `col`, align: `center`, gap: -s2(l2 ? 7 : 14) }), f2 = Math.round(Math.min(a2 * 1.5, s2(l2 ? 150 : 300))), p2 = Math.min(s2(l2 ? 100 : 200), f2 - s2(l2 ? 20 : 40)), m2 = s2(l2 ? 14 : 24), h2 = 1.1, g2 = d2.add(new V(e2, { w: a2, h: o2 }));
  g2.add(new mn(e2, { abs: { x: -(a2 * 0.10000000000000009) / 2, y: -o2 * 0.10000000000000009 }, w: a2 * h2, h: o2 * h2 }, i2, { pos: [0.5, 1] }));
  let _2 = g2.add(new V(e2, { abs: { x: (a2 - p2) / 2, y: -m2 * 0.3 }, w: p2, h: m2 })), v2 = _2.add(new yn(e2, { abs: { x: 0, y: 0 }, w: p2 }, m2)), y2 = _2.add(new V(e2, { abs: { x: 0, y: 0 }, w: p2, h: m2, dir: `row`, align: `center`, justify: `center` })).add(new B(e2, {}, St(c2(l2 ? 10 : 17), `#ffffff`, 4), ``)), b2 = Ce.stations, x2 = s2(l2 ? 22 : 36), S2 = s2(l2 ? 18 : 32), C2 = d2.add(new V(e2, { w: f2, h: x2 }));
  C2.add(new Ct(e2, { abs: { x: 0, y: 0 }, w: f2, h: x2 }, (e3, t2, n3, r3) => {
    e3.save(), e3.fillStyle = `rgba(255,255,255,0.95)`, e3.shadowColor = `rgba(31,42,68,0.35)`, e3.shadowBlur = 2 * t2;
    for (let i3 = 16 * t2; i3 < n3 - 16 * t2; i3 += 9 * t2) e3.beginPath(), e3.arc(i3, r3 / 2, 2.4 * t2, 0, Math.PI * 2), e3.fill();
    e3.restore();
  }));
  let w2 = C2.add(new V(e2, { abs: { x: 0, y: 0 }, w: f2, h: x2, dir: `row`, align: `center`, justify: `between` })), T2 = ``, ee2 = -1;
  return Y(d2, () => {
    let i3 = n2(), a3 = i3.live ?? i3.myRun, o3 = a3?.hp ?? r2.hp, s3 = a3?.st ?? r2.st, c3 = `${Math.round(o3 * 100)}|${s3}`;
    c3 !== T2 && (T2 = c3, t(() => {
      if (v2.value = o3, v2.fill = o3 <= Ce.marks[Ce.marks.length - 1] ? [R.rose200, R.danger] : [R.jade200, R.jade500], y2.text = `${Math.round(o3 * 100)}%`, s3 !== ee2) {
        ee2 = s3, w2.clear();
        for (let t2 = 0; t2 < b2; t2++) w2.add(new Wt(e2, { shrink: 0 }, { size: S2, face: t2 <= s3 ? `gold` : `sky`, ring: t2 <= s3 ? `gold` : `silver`, done: t2 < s3, sel: t2 === s3 }));
        w2.add(new yt(e2, S2, `flag-objective`));
      }
    }));
  }, u2), d2;
}
function pa(e2, t2) {
  kt(e2.scene, Et(e2), (n2, r2, i2) => {
    let a2 = At(e2.scene, 400) - 28;
    cn(n2, i2, a2, { icon: `open-treasure-chest` }, k(`ui.tongVan.reward`)), n2.add(new On(i2, {}, { title: k(`ui.tongVan.chest`), icon: `open-treasure-chest`, reward: t2.chest, tags: (e3) => {
      e3.add(new K(i2, {}, { text: k(`ui.tongVan.contrib`, { n: t2.def.chest.contrib }), tone: `accent`, icon: `hand` })), e3.add(new K(i2, {}, { text: k(`ui.tongVan.guildExp`, { n: A(t2.def.guildExp) }), tone: `muted`, icon: `pagoda` })), t2.def.lots && e3.add(new K(i2, {}, { text: k(`ui.tongVan.lots`, { n: t2.def.lots }), tone: `accent`, icon: `dau-bao` }));
    } }));
    let o2 = new V(i2, { dir: `row`, pad: [3, 0, 0, 0] });
    o2.add(new _n(i2, {}, t2.baoReward, j.narrow ? 34 : 38)), n2.add(new Qt(i2, {}, { title: k(`ui.tongVan.baoRow`), wrap: true, subNode: o2 })), n2.add(tn(i2, a2, k(`ui.tongVan.rewardNote`), U.sub));
  }, { width: 400, cloud: false });
}
function ma(e2) {
  kt(e2.scene, Et(e2), (t2, n2, r2) => {
    let i2 = At(e2.scene, 420) - 28, a2 = vr(``, 0);
    if (cn(t2, r2, i2, { icon: `an-tong-van` }, k(`ui.tongVan.running`)), !Ge.listAt) {
      t2.add(new It(r2, {}, { rows: 2, avatar: true, retry: () => L(`tongVanList`, {}) }));
      return;
    }
    if (!a2.runs.length) {
      t2.add(new Lt(r2, {}, { glyph: `an-tong-van`, title: k(`ui.tongVan.none`) }));
      return;
    }
    for (let e3 of a2.runs) {
      let n3 = et(e3.map), i3 = me[e3.tier - 1], o2 = t2.add(new Qt(r2, {}, { lead: new mn(r2, { w: 44, h: 34 }, ia(i3.cart)), title: k(`ui.tongVan.guildTier`, { guild: e3.guild, tier: P.tongVanTier(e3.tier) }), highlight: e3.gid === a2.g?.id, sub: (e3.phase === `rally` ? k(`ui.tongVan.runRally`, { map: P.map(e3.map) }) : k(`ui.tongVan.runRow`, { map: P.map(e3.map), pct: Math.round(e3.hp * 100), st: e3.st })) + (n3 ? ` · ${k(`ui.map.needLevel`, { level: n3 })}` : ``) }));
      n3 || o2.trail.add(new q(r2, {}, { size: j.row, variant: `line`, icon: `footprint`, text: k(`ui.chat.goThere`) }, () => {
        wt(), la(e3);
      }));
    }
  }, { width: 420, cloud: false });
}
function ha(e2, n2, r2, i2, a2) {
  let o2 = e2.root, s2 = (t2) => e2.crash(t2), c2 = j.narrow, l2 = c2 ? `m` : `d`, u2 = zn(e2), d2 = () => e2.inner() + u2[1] + u2[3], f2 = () => vr(r2.map, r2.tier), p2 = c2 ? 375.8 : 751.5, m2 = c2 ? 545 : 580, h2 = n2.add(new qn(o2, { grow: 1 }, p2, c2 ? 465 : m2, c2 ? d2() / Vn(o2, p2) : Math.min(1, d2() / Vn(o2, p2)))), g2 = (e3) => h2.L(e3), _2 = (e3) => h2.F(e3), v2 = (e3, t2 = `#ffffff`, n3) => Un(_2(e3), e3, t2, n3), y2 = (e3, t2) => c2 ? t2 : e3, b2 = 0;
  h2.area = (t2, n3, r3, i3) => {
    let [a3, o3] = h2.parent ? Kn(e2, h2.parent) : [0, 0], s3 = e2.body.content.kids[0], c3 = s3 ? Kn(e2, s3)[1] + s3.h : 0;
    return b2 = Math.max(0, o3 + n3 - c3 - g2(y2(6, 4))), [-(a3 + t2), -b2, d2(), i3 + b2 + u2[2]];
  }, h2.fill = (t2) => c2 ? t2 - b2 - u2[2] : Math.max(t2 - b2 - u2[2], e2.bodyMax(h2));
  let [x2, S2] = O(aa[l2][0]) ? aa[l2] : [`art/win-guild`, 6], C2 = h2.add(new Tt(o2, { abs: { x: 0, y: 0 } }));
  h2.after = (e3) => {
    C2.lay.abs = { x: e3[0], y: e3[1] }, C2.lay.w = e3[2], C2.lay.h = e3[3], C2.measure(), C2.arrange(e3[0], e3[1], e3[2], e3[3]), O(x2) && Bn(C2, Pe(x2), e3[2], e3[3], e3[2], [0.5, 0.5], [e3[2] / 2, g2(m2) / 2], S2);
  };
  let w2 = g2(y2(67.5, 33.2));
  h2.put(new z(o2, { w: w2, h: w2, dir: `row`, align: `center`, justify: `center` }, `tv-seal${Math.round(w2)}`, { r: H.pill, inset: [[g2(y2(2.5, 1.5)), `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, R.gold100], [0.75, R.gold400], [1, R.gold400]] }, drop: [[2, 0, _t(0.3)]] }), y2(46.1, 25.3), y2(48, 19.9), { ax: 0.5, ay: 0.5 }).add(new X(o2, `an-tong-van`, w2 * 0.74)), h2.put(new B(o2, {}, v2(y2(29, 20.5)), k(`ui.tongVan.title`)), y2(93, 48), y2(33.8, 18), { ay: 0.5 });
  let T2 = new Yt(o2, {}, k(`ui.tongVan.rules`), yr(), Math.round(g2(y2(37, 18.8)))), ee2 = new B(o2, {}, v2(y2(25.5, 15)), k(`ui.tongVan.hours`));
  if (c2) {
    let e3 = h2.put(new V(o2, { dir: `row`, align: `center`, gap: g2(4) }), 45, 41.5, { ay: 0.5 });
    e3.add(ee2), e3.add(T2);
  } else h2.put(ee2, 84, 32.25, { right: true, ax: 1, ay: 0.5 }), h2.put(T2, 50, 32.25, { right: true, ax: 0.5, ay: 0.5 });
  c2 && h2.put(new W(o2, {}, { ...v2(9.3), align: `center` }, 1.3, 0, k(`ui.tongVan.tag`)), 187.9, 109, { ax: 0.5 }).setWrap(g2(350));
  let te2 = h2.put(new V(o2, { dir: `row`, align: `start`, gap: g2(y2(8.75, 5.4)) }), y2(93.75, 25.65), y2(56.5, 53), {}), ne2 = g2(y2(16.5, 12.3)), E2 = `idle`, re2 = ``, ie2 = te2.add(new Ct(o2, { w: ne2, h: ne2, shrink: 0, dy: g2(y2(3, 1.5)) }, (e3, t2, n3, r3) => {
    e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(n3 / 2, r3 / 2, n3 / 2, 0, Math.PI * 2), e3.fill(), e3.fillStyle = sa[E2], e3.beginPath(), e3.arc(n3 / 2, r3 / 2, n3 / 2 - 1.6 * t2, 0, Math.PI * 2), e3.fill();
  }, 0, () => `tvdot|${E2}`)), ae2 = te2.add(c2 ? new W(o2, {}, v2(11), 1.3) : new B(o2, {}, v2(19.5), ``));
  ae2 instanceof W && ae2.setWrap(g2(324)), Y(te2, () => {
    F.sec;
    let e3 = f2().status, t2 = e3?.text ?? k(`ui.contest.scheduleLoading`);
    if (t2 !== re2 && (re2 = t2, ae2.text = t2, !c2)) {
      let e4 = _2(19.5), n3 = g2(640), r3 = f2();
      if (G(ae2, e4, n3, 0.6) < e4 * 0.9 && (!r3.g || r3.member || (r3.live ?? r3.myRun))) {
        let r4 = t2.indexOf(` `, t2.length >> 1);
        r4 > 0 && (ae2.text = `${t2.slice(0, r4)}
${t2.slice(r4 + 1)}`, G(ae2, e4, n3, 0.6));
      }
    }
    (e3?.tone ?? `idle`) !== E2 && (E2 = e3?.tone ?? `idle`, ie2.update(`tvdot|${E2}`));
  }, s2);
  let oe2 = h2.layer();
  J(oe2, () => {
    let e3 = f2(), t2 = e3.live ?? e3.myRun;
    return JSON.stringify([!!e3.g, e3.member, e3.problem, e3.sel, e3.tier, e3.g?.level, e3.level, e3.fee, !!t2, t2?.phase, t2?.tier, e3.mapOpts, i2.on, !!Ge.listAt, e3.locked, e3.runs.length, e3.def.tier]);
  }, () => {
    let t2 = f2(), n3 = t2.live ?? t2.myRun, u3 = oe2;
    if (t2.g && !t2.member && !n3) {
      let e3 = g2(y2(420, 262.5)), n4 = g2(y2(32, 19));
      h2.put(new Sn(o2, { w: e3, minH: n4, pad: [0, g2(y2(26, 18)), 0, g2(y2(18, 12))] }, { options: t2.mapOpts, value: t2.sel, label: k(`ui.tongVan.mapPick`), width: 300, wrap: { w: e3 - g2(y2(46, 26)), lines: 1, px: _2(y2(16, 9.6)) } }, (e4) => {
        r2.map = e4;
      }), y2(15.75, 187.9), y2(88.5, 88), { ax: y2(0, 0.5), to: u3 });
    }
    let d3 = y2([138.75, 375, 621], [74, 189.5, 307]), p3 = y2(320, 278.7), m3 = y2(339, 293);
    if (n3) {
      let e3 = me.find((e4) => e4.tier === n3.tier), t3 = oa[l2][n3.tier - 1], r3 = y2(1.43, 1.3 / 1.2);
      h2.put(fa(o2, f2, n3, ia(e3.cart), g2(t3[0] * r3), g2(t3[1] * r3), g2, _2, c2, s2), d3[1], p3, { ax: 0.5, ay: 1, to: u3 }), se2(h2.put(new V(o2, { dir: `row`, align: `start`, gap: g2(y2(36, 16)) }), d3[1], m3 - y2(12, 8), { ax: 0.5, to: u3 }));
    } else me.forEach((e3, n4) => {
      let i3 = !!t2.g && (t2.g.level ?? 0) < e3.guildLevel, a3 = e3.tier === t2.tier, s3 = d3[n4], [f3, b4] = oa[l2][n4], x4 = pe(e3.tier, t2.level), S4 = () => {
        i3 || (r2.tier = e3.tier);
      };
      a3 && h2.put(ga(o2, g2(y2(217, 121)), g2(y2(49, 21.7))), s3 + y2(13, 4.3), y2(311, 277), { ax: 0.5, ay: 0.5, to: u3 }), c2 && a3 && h2.put(new z(o2, { w: g2(123), h: g2(41) }, `tv-sub-on`, { r: g2(8), fill: `rgba(255,240,178,0.92)` }), s3 + 4.3, 325, { ax: 0.5, ay: 0.5, to: u3 }), h2.put(new mn(o2, { w: g2(f3), h: g2(b4) }, ia(e3.cart), { pos: [0.5, 1], filter: i3 ? `saturate(0.15) brightness(0.85)` : `` }), s3, p3, { ax: 0.5, ay: 1, to: u3 }).onTap(S4), h2.put(new B(o2, {}, v2(y2(21.5, 15), i3 ? `#e4e8ef` : `#ffffff`), P.tongVanTier(e3.tier)), s3, m3, { ax: 0.5, ay: 0.5, to: u3 }).onTap(S4);
      let C4 = i3 ? k(`ui.tongVan.tierReq`, { level: e3.guildLevel }) : `${x4 ? k(`ui.tongVan.fee`, { fee: Ye(x4) }) : k(`ui.tongVan.free`)} · ${k(`ui.tongVan.minEscort`, { n: e3.minEscort })}`;
      if (!c2) {
        G(h2.put(new B(o2, {}, v2(12.5), C4), s3, 364, { ax: 0.5, ay: 0.5, to: u3 }), _2(12.5), g2(240), 0.6);
        return;
      }
      let w4 = h2.put(new W(o2, {}, { ...v2(9.5), align: `center` }, 1.2, 3, C4.replace(` · `, ` ·
`)), s3, 306, { ax: 0.5, to: u3 });
      w4.setWrap(g2(118)), w4.onTap(S4);
    });
    let b3 = [k(`ui.tongVan.contrib`, { n: t2.def.chest.contrib }), k(`ui.tongVan.guildExp`, { n: A(t2.def.guildExp) }), ...t2.def.lots ? [k(`ui.tongVan.lots`, { n: t2.def.lots })] : []].join(` · `), x3 = h2.put(new z(o2, c2 ? { dir: `col`, align: `stretch`, w: g2(360), h: g2(71), gap: g2(2), pad: [g2(6), g2(10), g2(4), g2(8)] } : { dir: `row`, align: `center`, w: g2(730), h: g2(50), pad: [0, g2(12), 0, g2(15)] }, c2 ? `tv-rw-m` : `tv-rw-d`, Gn(g2(y2(12, 10)))), y2(11.25, 7.9), y2(386, 348), { band: 2, to: u3 });
    x3.onTap(() => pa(x3, t2));
    let S3 = g2(y2(45, 29)), C3 = () => new _n(o2, { gap: g2(y2(7.5, 8)) }, { items: t2.chest.items.slice(0, 2) }, S3, { exact: true }), w3 = () => kn(new X(o2, `open-treasure-chest`, g2(y2(46, 32.5))), k(`ui.tongVan.chest`));
    if (c2) {
      let e3 = x3.add(new V(o2, { dir: `row`, align: `center`, gap: g2(5.4) }));
      e3.add(zt(o2, g2(9))), e3.add(new B(o2, {}, { px: _2(14), weight: 800, color: U.title }, k(`ui.tongVan.reward`))), e3.add(new z(o2, { h: 1, grow: 1, w: 0 }, `tv-rw-rule`, { r: 0, fill: `#dfe4ee` }));
      let t3 = x3.add(new V(o2, { dir: `row`, align: `center`, gap: g2(6) }));
      t3.add(w3());
      let n4 = t3.add(new V(o2, { dir: `col`, align: `stretch`, gap: g2(1), grow: 1, shrink: 1, w: 0 })), r3 = n4.add(new V(o2, { dir: `row`, align: `center`, gap: g2(8) }));
      G(r3.add(new B(o2, { shrink: 1 }, { px: _2(9.8), weight: 700, color: U.title }, k(`ui.tongVan.chest`))), _2(9.8), g2(225), 0.7), r3.add(new V(o2, { grow: 1 })), r3.add(C3()), G(n4.add(new B(o2, { shrink: 1 }, { px: _2(9.5), weight: 700, color: U.title }, `${b3} ›`)), _2(9.5), g2(298), 0.6);
    } else {
      x3.add(zt(o2, g2(10.5))), x3.add(new V(o2, { w: g2(9.75) })), x3.add(new B(o2, { shrink: 0 }, { px: _2(19), weight: 800, color: U.title }, k(`ui.tongVan.reward`))), x3.add(new V(o2, { w: g2(16) })), x3.add(w3()), x3.add(new V(o2, { w: g2(7.5) })), x3.add(C3()), x3.add(new V(o2, { w: g2(11.5) }));
      let e3 = x3.add(new B(o2, { shrink: 1 }, { px: _2(10.5), weight: 700, color: U.title }, `${b3} ›`));
      x3.measure(), G(e3, _2(10.5), g2(318), 0.7);
    }
    let T3 = h2.put(new z(o2, { dir: `row`, align: `center`, gap: g2(y2(9.75, 5.4)), h: g2(y2(33, 25.3)), ...c2 ? { w: g2(360) } : {}, pad: [0, g2(y2(16, 12)), 0, g2(y2(15, 10))] }, c2 ? `tv-rp-m` : `tv-rp-d`, Gn(g2(y2(12, 10)))), y2(11.25, 7.9), y2(446, 424), { band: 2, to: u3 });
    T3.add(zt(o2, g2(y2(10.5, 9)))), T3.add(new B(o2, {}, { px: _2(y2(19, 14)), weight: 800, color: U.title }, `${k(`ui.tongVan.running`)}${Ge.listAt ? ` · ${t2.runs.length}` : ``} ›`)), T3.onTap(() => ma(T3));
    let ee3 = n3 ? `` : t2.g ? t2.locked || k(`ui.tongVan.minEscort`, { n: t2.def.minEscort }) : k(`ui.contest.needGuild`);
    if (a2?.clear(), ee3) {
      if (a2) a2.add(new W(o2, {}, { px: _2(12), weight: 700, color: U.body, align: `center` }, 1.3, 0, ee3)).setWrap(e2.inner());
      else {
        let e3 = v2(16.5, t2.locked ? R.gold200 : `#ffffff`);
        G(h2.put(new B(o2, {}, e3, ee3), 375.75, 494, { ax: 0.5, ay: 0.5, band: 2, to: u3 }), _2(16.5), g2(700), 0.6);
      }
    }
    let te3 = g2(y2(376.5, 207)), ne3 = y2(57, 53.4), E3 = (e3, t3, n4, r3, i3 = {}) => {
      let s3 = new da(o2, te3, g2(c2 && !n4 ? 40.5 : ne3), e3, t3, n4, c2, _2, g2, r3, i3);
      return a2 ? a2.add(s3) : h2.put(s3, 375.75, 509.25 + ne3, { ax: 0.5, ay: 1, band: 2, to: u3 });
    };
    if (!t2.g) E3(true, k(`ui.contest.findGuild`), 0, () => {
      Ue.windows.guildEvents = false, He(`guild`);
    });
    else if (n3) {
      let e3 = { gid: t2.live?.gid ?? t2.myRun.gid, map: n3.map, x: n3.x, y: n3.y };
      E3(true, k(`ui.tongVan.goCart`), 0, () => la(e3));
    } else if (!t2.member && !t2.problem) {
      let e3 = E3(true, k(`ui.tongVan.open`), t2.fee, () => ua(e3, f2(), r2, i2), { busy: i2.on || !Ge.listAt });
    } else t2.problem === `guildLevel` ? E3(false, k(`ui.win.guild`), 0, () => {
      Ue.windows.guildEvents = false, He(`guild`);
    }) : E3(true, k(`ui.tongVan.open`), t2.fee, void 0, { disabled: true, reason: t2.locked || (t2.status?.text ?? ``) });
    a2 && e2.syncFoot();
  }, s2);
  function se2(e3) {
    let n3 = ``;
    Y(e3, () => {
      F.sec;
      let r3 = f2(), i3 = r3.live ?? r3.myRun, a3 = r3.live, s3 = (e4) => Math.round(e4 * 100), c3 = JSON.stringify([!!i3, i3?.phase, i3 && s3(i3.hp), i3?.st, a3?.credit === void 0 ? -1 : s3(a3.credit), a3?.have, a3?.need]);
      c3 !== n3 && i3 && (n3 = c3, t(() => {
        e3.clear();
        let t2 = (t3, n4, r4 = false) => {
          let i4 = e3.add(new V(o2, { dir: `col`, align: `center` }));
          i4.add(new B(o2, {}, v2(y2(21.5, 15), r4 ? R.rose200 : `#ffffff`), t3)), G(i4.add(new B(o2, {}, v2(y2(12.5, 9.5)), n4)), _2(y2(12.5, 9.5)), g2(y2(200, 110)), 0.6);
        };
        if (i3.phase === `rally`) {
          a3?.need && t2(`${a3.have ?? 0}/${a3.need}`, k(`ui.tongVan.capHave`), (a3.have ?? 0) < a3.need);
          return;
        }
        t2(`${s3(i3.hp)}%`, k(`ui.tongVan.capHp`), i3.hp <= Ce.marks[Ce.marks.length - 1]), t2(`${i3.st}/${Ce.stations}`, k(`ui.tongVan.capStation`)), a3?.credit !== void 0 && t2(`${s3(a3.credit)}%`, k(`ui.tongVan.capCredit`, { need: s3(Ce.credit) }), a3.credit < Ce.credit);
      }));
    }, s2);
  }
}
var ga = (e2, t2, n2) => new Ct(e2, { w: t2, h: n2 }, (e3, t3, n3, r2) => {
  e3.beginPath(), e3.ellipse(n3 / 2, r2 / 2, n3 / 2, r2 / 2, 0, 0, Math.PI * 2), e3.fillStyle = `rgba(255,246,196,0.75)`, e3.fill(), e3.beginPath(), e3.ellipse(n3 / 2, r2 / 2, n3 / 2 - 4 * t3, r2 / 2 - 3 * t3, 0, 0, Math.PI * 2), e3.fillStyle = `rgba(255,214,92,0.82)`, e3.fill();
});
function _a(e2, n2, r2, i2) {
  let a2 = e2.root, o2 = (t2) => e2.crash(t2), s2 = n2.add(new V(a2, { dir: `col`, align: `stretch`, gap: 10 })), c2 = () => vr(r2.map, r2.tier), l2 = s2.add(new V(a2, { dir: `col`, align: `stretch` }));
  J(l2, () => {
    let e3 = c2();
    return `${e3.live?.map ?? e3.myRun?.map ?? e3.sel}|${!!(e3.live ?? e3.myRun)}`;
  }, () => {
    let n3 = c2(), s3 = l2.add(new Pi(a2, {}, { map: n3.live?.map ?? n3.myRun?.map ?? n3.sel, glyph: `an-tong-van`, title: k(`ui.tongVan.title`), tagline: k(`ui.tongVan.tag`), times: [k(`ui.tongVan.hours`)], period: k(`ui.tongVan.period`), width: () => e2.inner() })), u3 = ``;
    Y(s3, () => {
      let e3 = c2(), n4 = JSON.stringify([!!e3.g, e3.member, !!e3.live, !!e3.myRun, e3.sel, e3.mapOpts]);
      n4 !== u3 && (u3 = n4, t(() => s3.setChips([new jt(a2, {}, k(`ui.tongVan.rules`), yr()), ...e3.g && !e3.member && !e3.live && !e3.myRun ? [new Sn(a2, {}, { options: e3.mapOpts, value: e3.sel, label: k(`ui.tongVan.mapPick`), width: 300 }, (e4) => {
        r2.map = e4;
      })] : []])));
    }, o2), J(s3.stage, () => {
      let e3 = c2();
      return JSON.stringify([e3.tier, e3.g?.level, !!e3.live, !!e3.myRun, e3.level]);
    }, () => {
      let e3 = c2(), t2 = e3.live ?? e3.myRun;
      for (let n4 of t2 ? me.filter((e4) => e4.tier === t2.tier) : me) {
        let i3 = !!e3.g && !t2 && (e3.g.level ?? 0) < n4.guildLevel, o3 = pe(n4.tier, e3.level);
        s3.stage.add(new Li(a2, {}, { img: ia(n4.cart), name: P.tongVanTier(n4.tier), selected: t2 ? true : n4.tier === e3.tier, lock: i3 ? k(`ui.tongVan.tierReq`, { level: n4.guildLevel }) : ``, h: 64, w: 120, sub: t2 ? `` : `${o3 ? k(`ui.tongVan.fee`, { fee: Ye(o3) }) : k(`ui.tongVan.free`)}
${k(`ui.tongVan.minEscort`, { n: n4.minEscort })}` }, () => {
          t2 || (r2.tier = n4.tier);
        }));
      }
    }, o2), J(s3.cta, () => {
      let e3 = c2();
      return JSON.stringify([!!e3.g, !!(e3.live || e3.myRun), e3.member, e3.problem, i2.on, !!Ge.listAt]);
    }, () => {
      let e3 = c2();
      if (!e3.g) s3.cta.add(Dr(a2));
      else if (e3.live || e3.myRun) {
        let t2 = e3.live ? { gid: e3.live.gid, map: e3.live.map, x: e3.live.x, y: e3.live.y } : e3.myRun;
        s3.cta.add(new q(a2, {}, { size: `lg`, variant: `gold`, icon: `footprint`, text: k(`ui.tongVan.goCart`) }, () => la(t2)));
      } else if (!e3.member && !e3.problem) {
        let e4 = s3.cta.add(new q(a2, {}, { size: `lg`, variant: `gold`, icon: `an-tong-van`, text: k(`ui.tongVan.open`), busy: i2.on || !Ge.listAt }, () => ua(e4, c2(), r2, i2)));
      } else e3.problem === `guildLevel` && s3.cta.add(new q(a2, {}, { size: j.ctl, variant: `line`, icon: `pagoda`, text: k(`ui.win.guild`) }, () => {
        Ue.windows.guildEvents = false, He(`guild`);
      }));
    }, o2), Y(s3, () => {
      F.sec;
      let e3 = c2();
      s3.sync({ status: e3.status, locked: e3.problem === `hours` ? `` : e3.locked, retry: () => L(`tongVanList`, {}) });
    }, o2);
    let d3 = ``;
    Y(s3, () => {
      let e3 = c2(), n4 = e3.live ?? e3.myRun, r3 = e3.live, i3 = (e4) => Math.round(e4 * 100), a3 = n4 ? JSON.stringify([n4.phase, i3(n4.hp), n4.st, r3?.credit === void 0 ? -1 : i3(r3.credit), r3?.have, r3?.need]) : ``;
      a3 !== d3 && (d3 = a3, t(() => s3.setFacts((e4) => {
        if (!n4) return;
        let t2 = Fi(e4);
        if (n4.phase === `rally`) {
          r3?.need && Ii(t2, `${r3.have ?? 0}/${r3.need}`, k(`ui.tongVan.capHave`), { big: true, color: (r3.have ?? 0) < r3.need ? R.rose200 : void 0 });
          return;
        }
        Ii(t2, `${i3(n4.hp)}%`, k(`ui.tongVan.capHp`), { big: true, color: n4.hp <= Ce.marks[Ce.marks.length - 1] ? R.rose200 : void 0 }), Ii(t2, `${n4.st}/${Ce.stations}`, k(`ui.tongVan.capStation`)), r3?.credit !== void 0 && Ii(t2, `${i3(r3.credit)}%`, k(`ui.tongVan.capCredit`, { need: i3(Ce.credit) }), { color: r3.credit < Ce.credit ? R.rose200 : void 0 });
      })));
    }, o2);
  }, o2);
  let u2 = s2.add(new Nt(a2, {}, { label: k(`ui.tongVan.reward`), icon: `present`, tone: R.jade500 }));
  J(u2.rows, () => JSON.stringify([c2().tier, c2().level]), () => {
    let e3 = c2();
    u2.rows.add(new On(a2, {}, { title: k(`ui.tongVan.chest`), icon: `open-treasure-chest`, reward: e3.chest, tags: (t3) => {
      t3.add(new K(a2, {}, { text: k(`ui.tongVan.contrib`, { n: e3.def.chest.contrib }), tone: `accent`, icon: `hand` })), t3.add(new K(a2, {}, { text: k(`ui.tongVan.guildExp`, { n: A(e3.def.guildExp) }), tone: `muted`, icon: `pagoda` })), e3.def.lots && t3.add(new K(a2, {}, { text: k(`ui.tongVan.lots`, { n: e3.def.lots }), tone: `accent`, icon: `dau-bao` }));
    } }));
    let t2 = new V(a2, { dir: `row`, pad: [3, 0, 0, 0] });
    t2.add(new _n(a2, {}, e3.baoReward, 38)), u2.rows.add(new Qt(a2, {}, { title: k(`ui.tongVan.baoRow`), wrap: true, subNode: t2 })), u2.rows.add(new Qt(a2, {}, { sub: k(`ui.tongVan.rewardNote`), wrap: true }));
  }, o2);
  let d2 = s2.add(new Nt(a2, {}, { label: k(`ui.tongVan.running`), icon: `footprint`, tone: R.rose500 }));
  J(d2.rows, () => JSON.stringify([!!Ge.listAt, c2().runs, c2().g?.id]), () => {
    let e3 = c2();
    if (!Ge.listAt) {
      d2.rows.add(new It(a2, {}, { rows: 2, avatar: true, retry: () => L(`tongVanList`, {}) }));
      return;
    }
    if (!e3.runs.length) {
      d2.rows.add(new Lt(a2, {}, { glyph: `an-tong-van`, title: k(`ui.tongVan.none`) }));
      return;
    }
    for (let t2 of e3.runs) {
      let n3 = et(t2.map), r3 = me[t2.tier - 1], i3 = d2.rows.add(new Qt(a2, {}, { lead: new mn(a2, { w: 44, h: 34 }, ia(r3.cart)), title: k(`ui.tongVan.guildTier`, { guild: t2.guild, tier: P.tongVanTier(t2.tier) }), highlight: t2.gid === e3.g?.id, sub: (t2.phase === `rally` ? k(`ui.tongVan.runRally`, { map: P.map(t2.map) }) : k(`ui.tongVan.runRow`, { map: P.map(t2.map), pct: Math.round(t2.hp * 100), st: t2.st })) + (n3 ? ` · ${k(`ui.map.needLevel`, { level: n3 })}` : ``) }));
      n3 || i3.trail.add(new q(a2, {}, { size: j.row, variant: `soft`, icon: `footprint`, text: k(`ui.chat.goThere`) }, () => la(t2)));
    }
  }, o2);
}
var va = (e2, t2) => ({ uid: t2, id: e2.item.id, qty: e2.item.qty }), ya = (e2) => e2.world ? `world` : e2.src, ba = { ...vn(true)[1], border: void 0 }, xa = (e2) => e2.can && !e2.mine && xr(e2) > 0 && tt.wallet.ngoc >= _e(e2), Sa = (e2) => e2.find(xa) ?? e2[0], Ca = `art/win-dauBao-v4`, wa = `art/win-dauBao`, Ta = (e2) => e2.charAt(0).toLocaleUpperCase() + e2.slice(1), Ea = [`#3d8ff0`, `#e8473a`, `#f5a524`, `#38b56a`, `#9b6ae0`], Da = (e2, t2, n2) => new Ct(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, r2, i2) => {
  let a2 = (t4) => {
    e3.beginPath(), e3.moveTo(r2 / 2, t4), e3.lineTo(r2 - t4, i2 / 2), e3.lineTo(r2 / 2, i2 - t4), e3.lineTo(t4, i2 / 2), e3.closePath();
  };
  e3.fillStyle = `#ffffff`, a2(0), e3.fill(), e3.fillStyle = n2, a2(r2 * 0.15), e3.fill(), e3.fillStyle = `rgba(255,255,255,0.45)`, e3.beginPath(), e3.moveTo(r2 / 2, r2 * 0.22), e3.lineTo(r2 * 0.66, i2 * 0.42), e3.lineTo(r2 / 2, i2 * 0.5), e3.lineTo(r2 * 0.34, i2 * 0.42), e3.closePath(), e3.fill();
}), Oa = class extends V {
  btn;
  inner;
  constructor(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2 = {}) {
    super(e2, { w: t2, h: n2 }), this.btn = this.add(new q(e2, { abs: { x: 0, y: 0 }, w: t2, h: n2, minW: t2 }, { variant: r2 ? `gold` : `line`, text: ` `, ...o2 && { rect: true }, ...u2 }, l2)), this.inner = this.add(new V(e2, { abs: { x: 0, y: 0 }, w: t2, h: n2, dir: o2 ? `col` : `row`, align: `center`, justify: `center`, gap: c2(o2 ? 0 : 12) }));
    let d2 = R.navy900, f2 = r2 ? 23 : 21;
    this.inner.add(new B(e2, {}, { px: s2(o2 ? 17 : f2), weight: 800, color: d2 }, i2));
    let p2 = this.inner.add(new V(e2, { dir: `row`, align: `center`, gap: c2(o2 ? 9 : 7) }));
    p2.add(new X(e2, `tien-ngoc`, c2(o2 ? 19 : 30))), p2.add(new B(e2, {}, { px: s2(o2 ? 18 : f2 + 1), weight: 800, color: d2 }, A(a2)));
  }
  sync(e2, t2) {
    this.inner.shown = !e2, this.inner.c.setAlpha(t2 ? 0.55 : 1);
  }
};
function ka(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), o2 = j.narrow, s2 = j.short, c2 = o2 && !s2, l2 = t2.add(new V(r2, { dir: `col`, align: `stretch`, gap: s2 ? 10 : 0, grow: 1 })), u2 = new at();
  e2.onDispose(() => u2.done());
  let d2 = (e3, t3 = _e(e3)) => L(`auctionBid`, { lot: e3.id, amount: t3, ...oe(e3.item.id) ? { chest: e3.item.id } : {} }), f2 = (e3, t3 = _e(e3), n3 = e3.id) => {
    u2.run(() => d2(e3, t3), { key: n3, until: () => {
      let t4 = I.auction?.lots.find((t5) => t5.id === e3.id);
      return !t4 || t4.bid !== e3.bid || t4.item.id !== e3.item.id;
    } });
  }, p2 = [], m2 = [];
  J(l2, () => {
    let e3 = I.auction;
    return JSON.stringify([!!e3, e3?.can, e3?.lots.map((e4) => [e4.id, e4.item.id, e4.bid, e4.bidder, e4.mine, e4.can, e4.endsAt, e4.people, xa(e4)]), n2.lot]);
  }, () => {
    p2 = [], m2 = [];
    let e3 = I.auction;
    if (!e3) {
      l2.add(new It(r2, {}, { rows: 3, avatar: true, retry: () => L(`auctionList`, {}) }));
      return;
    }
    if (!e3.lots.length) {
      l2.add(new Lt(r2, {}, { icon: `dau-bao`, title: k(`ui.auction.empty`), hint: k(`ui.auction.emptyHint`) })).act.add(new q(r2, {}, { size: j.ctl, variant: `line`, icon: `tien-minh`, text: k(`ui.auction.goContest`) }, () => {
        n2.tab = `tienMinh`;
      }));
      return;
    }
    let t3 = e3.lots.find((e4) => e4.id === n2.lot) ?? Sa(e3.lots);
    if (!s2) {
      h2(t3, e3.lots, e3.can);
      return;
    }
    y2(t3), e3.can || l2.add(new V(r2, { dir: `row` })).add(new K(r2, {}, { text: k(`ui.auction.watchOnly`), tone: `warn`, icon: `padlock` }));
    for (let [e4, n3] of br()) b2(l2, e4, n3, t3.id);
  }, i2), Y(l2, () => {
    F.sec;
    let e3 = tt.wallet.ngoc;
    for (let e4 of m2) e4();
    for (let { b: t3, l: n3, next: r3, pb: i3 } of p2) {
      let a2 = r3 ? _e(n3) : ge(n3), o3 = xr(n3), s3 = u2.at(r3 ? n3.id : -n3.id), c3 = !o3 || r3 && e3 < a2;
      t3.set({ disabled: c3, reason: xn(Sr(n3, a2)), busy: s3 }), i3?.sync(s3, c3);
    }
  }, i2);
  function h2(t3, n3, i3) {
    let o3 = zn(e2), s3 = e2.inner() + o3[1] + o3[3], u3 = l2.add(new qn(r2, { grow: 1 }, c2 ? 374.7 : 754, c2 ? 507.6 : 581.5, c2 ? s3 / Vn(r2, 374.7) : Math.min(1, s3 / Vn(r2, 754)))), d3 = (e3) => u3.L(e3), h3 = (e3) => u3.F(e3), v3 = (e3, t4 = `#ffffff`, n4) => Un(h3(e3), e3, t4, n4), y3 = 0;
    u3.area = (t4, n4, r3, i4) => {
      let [a2, l3] = u3.parent ? Kn(e2, u3.parent) : [0, 0], f3 = e2.body.content.kids[0], p3 = f3 ? Kn(e2, f3)[1] + f3.h : 0;
      return y3 = Math.max(0, l3 + n4 - p3 - d3(c2 ? 4.7 : 10.5)), [-(a2 + t4), -y3, s3, i4 + y3 + o3[2]];
    }, u3.fill = (t4) => c2 ? t4 - y3 - o3[2] : Math.max(t4 - y3 - o3[2], e2.bodyMax(u3));
    let b3 = u3.add(new Tt(r2, { abs: { x: 0, y: 0 } })), S2 = d3(c2 ? 119 : 165), C2 = u3.put(new V(r2, { w: S2, h: S2 }), c2 ? 184.1 : 375, c2 ? 196.7 : 191, { ax: 0.5, ay: 0.5, band: 1 });
    C2.add(new Ct(r2, { abs: { x: -S2 * 0.12, y: S2 * 0.78 }, w: S2 * 1.24, h: S2 * 0.26 }, (e3, t4, n4, r3) => {
      e3.translate(n4 / 2, r3 / 2), e3.scale(n4 / 2, r3 / 2);
      let i4 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
      i4.addColorStop(0, `rgba(40,30,40,0.42)`), i4.addColorStop(0.6, `rgba(40,30,40,0.28)`), i4.addColorStop(1, `rgba(40,30,40,0)`), e3.fillStyle = i4, e3.fillRect(-1, -1, 2, 2);
    }));
    let w2 = C2.add(new X(r2, a[t3.item.id]?.icon || `dau-bao`, S2));
    w2.onTap(() => un(w2.scene, w2, { item: va(t3, `stage${t3.id}`), compare: true })), u3.after = (e3) => {
      b3.lay.abs = { x: e3[0], y: e3[1] }, b3.lay.w = e3[2], b3.lay.h = e3[3], b3.measure(), b3.arrange(e3[0], e3[1], e3[2], e3[3]), O(Ca) && Bn(b3, Pe(Ca), e3[2], e3[3], d3(c2 ? 605 : 780), [0.505, 0.44], [C2.x + S2 / 2 - e3[0], C2.y + S2 / 2 - e3[1]]);
    };
    let T2 = u3.put(new V(r2, { dir: `col`, align: `start`, gap: d3(c2 ? 2.6 : 4.5) }), c2 ? 13.7 : 16.5, c2 ? 9 : 34.5);
    T2.add(new W(r2, {}, v3(c2 ? 12.5 : 22), c2 ? 1.25 : 1.45, c2 ? 2 : 3, `${P.item(t3.item.id)} ×${t3.item.qty}`)).setWrap(d3(c2 ? 262 : 250)), T2.add(new B(r2, {}, v3(c2 ? 11 : 18), Tr(ya(t3)))), T2.add(new B(r2, {}, v3(c2 ? 11.5 : 18), k(`ui.auction.share`, { n: t3.people }))), u3.put(new Yt(r2, {}, k(`ui.auction.rules`), wr(), Math.round(d3(c2 ? 20 : 33))), c2 ? 20.9 : 26.6, c2 ? 16.2 : 36, { right: true, ax: 0.5, ay: 0.5 });
    let ee2 = u3.put(new V(r2, { dir: `col`, align: `center`, gap: d3(+!c2) }), c2 ? 317.7 : 654, c2 ? 18 : 40, { ax: 0.5 }), te2 = ee2.add(new B(r2, {}, v3(c2 ? 11.5 : 17))), ne2 = d3(c2 ? 44 : 120), E2 = ee2.add(new B(r2, {}, v3(c2 ? 22.6 : 47, `#ffffff`, c2 ? 0.24 : 0.14))), re2 = () => {
      let e3 = xr(t3), r3 = e3 - Cr(n3.filter((e4) => ya(e4) === ya(t3))) > 1 ? k(`ui.auction.capExt`) : k(`ui.auction.capLeft`);
      te2.text !== r3 && (te2.text = r3, G(te2, h3(c2 ? 11.5 : 17), ne2, 0.6)), E2.text = Ke(e3), E2.style({ color: e3 < 120 ? R.rose200 : `#ffffff` });
    };
    re2(), m2.push(re2);
    let ie2 = c2 ? null : u3.put(new V(r2, { dir: `row`, align: `center`, gap: d3(38) }), 375.8, 313.5, { ax: 0.5, ay: 0.5, band: 1 }), ae2 = ie2 ? ie2.add(new V(r2, { dir: `row`, align: `center`, gap: d3(9) })) : u3.put(new V(r2, { dir: `row`, align: `center`, gap: d3(7) }), 187.7, 282.7, { ax: 0.5, ay: 0.5 });
    ae2.add(new B(r2, {}, v3(c2 ? 15 : 24), Ta(t3.bid ? k(`ui.auction.capHold`) : k(`ui.auction.capStart`, { step: t3.step })))), ae2.add(new X(r2, `tien-ngoc`, d3(c2 ? 34 : 58))), ae2.add(new B(r2, {}, v3(c2 ? 36 : 46, `#fff2c6`, 0.14), A(t3.bid || t3.price)));
    let se2 = new B(r2, {}, v3(c2 ? 15.5 : 24, t3.mine ? `#a8f088` : `#ffffff`), t3.mine ? k(`ui.auction.mine`) : t3.bid ? k(`ui.auction.holdBy`, { name: t3.bidder }) : k(`ui.auction.noBid`));
    ie2 ? ie2.add(se2) : u3.put(se2, 187.7, 308.7, { ax: 0.5, ay: 0.5 }), G(se2, h3(c2 ? 15.5 : 24), d3(c2 ? 350 : 250), 0.6), g2(u3, t3.id);
    let ce2 = ge(t3), D2 = _e(t3), le2 = c2 ? [168, 168.6] : [204, 197.3], ue2 = d3(c2 ? 54.9 : 58), de2 = c2 ? [12.6, 194.2] : [174.75, 393.75], fe2 = c2 ? 416.2 : 495, pe2 = (e3, t4, n4, i4, a2 = {}) => {
      let o4 = new Oa(r2, d3(e3 ? le2[1] : le2[0]), ue2, e3, t4, n4, c2, h3, d3, i4, a2);
      return u3.put(o4, e3 ? de2[1] : de2[0], fe2, { band: 2 }), o4;
    };
    if (t3.mine) {
      let e3 = { disabled: true, offLive: true, reason: k(`ui.auction.mine`) };
      pe2(false, k(`ui.auction.buyoutBtn`), ce2, void 0, e3), pe2(true, k(`ui.auction.bidBtn`), D2, void 0, e3);
    } else if (t3.can) {
      let e3 = pe2(false, k(`ui.auction.buyoutBtn`), ce2, () => x2(e3.btn, t3));
      if (p2.push({ l: t3, next: false, b: e3.btn, pb: e3 }), D2 < ce2) {
        let e4 = pe2(true, k(`ui.auction.bidBtn`), D2, () => oe(t3.item.id) ? x2(e4.btn, t3, false) : f2(t3));
        p2.push({ l: t3, next: true, b: e4.btn, pb: e4 });
      }
    } else {
      let e3 = !i3 || !t3.world ? new K(r2, {}, { text: k(`ui.auction.watchOnly`), tone: `warn`, icon: `padlock` }) : new B(r2, {}, v3(c2 ? 13 : 18, R.gold200), k(`ui.auction.ownLot`));
      u3.put(e3, c2 ? 187.7 : 375.8, fe2 + (c2 ? 27.5 : 29), { ax: 0.5, ay: 0.5, band: 2 });
    }
    _2(u3);
  }
  function g2(e3, t3) {
    let i3 = (t4) => e3.L(t4), o3 = (t4) => e3.F(t4), s3 = br().flatMap(([, e4]) => e4), l3 = new Map(br().map(([e4], t4) => [e4, t4])), u3 = i3(c2 ? 48.7 : 85), d3 = i3(c2 ? 57 : 97.5), f3 = i3(c2 ? 65.7 : 109), p3 = i3(c2 ? 369 : 716.25), m3 = i3(c2 ? 3.6 : 18.4), h3 = s3.reduce((e4, n3) => e4 + (n3.id === t3 ? d3 : u3), 0), g3 = Math.max(1, s3.length - 1);
    m3 = Math.max(i3(2.5), Math.min(m3, (p3 - h3) / g3));
    let _3 = h3 + m3 * g3 > p3 + 0.5 ? new Dt(r2, { w: p3, h: f3 + i3(8) }, { axis: `x`, bar: false, content: { dir: `row`, align: `center`, gap: m3, pad: [i3(4), 0] } }) : new V(r2, { dir: `row`, align: `center`, gap: m3, w: p3, justify: `center`, h: f3 + i3(8) });
    e3.put(_3, c2 ? 3.6 : 22.5, c2 ? 331.7 : 359.75, { band: 2 });
    let v3 = _3 instanceof Dt ? _3.content : _3;
    for (let e4 of s3) {
      let s4 = e4.id === t3, p4 = s4 ? d3 : u3, m4 = v3.add(new z(r2, { w: p4, h: f3, dir: `col`, align: `center`, pad: [i3(c2 ? 3.6 : 7.5), i3(c2 ? 3 : 7), 0, i3(c2 ? 3 : 7)] }, s4 ? `ab-cell-on` : `ab-cell`, s4 ? { ...Wn(i3(c2 ? 6 : 10.5)), lip: [1.5, `#ecc35a`] } : Gn(i3(c2 ? 6 : 10.5)))), h4 = m4.add(new z(r2, { w: p4 - i3(c2 ? 6 : 14), h: i3(c2 ? 38 : 68), dir: `row`, align: `center`, justify: `center` }, `ab-tile`, s4 ? null : { r: i3(c2 ? 5 : 9), fill: [[0, `#f4f6fa`], [1, `#e2e7ef`]] }));
      h4.add(new X(r2, a[e4.item.id]?.icon || `dau-bao`, i3(c2 ? 36 : 60))), e4.item.qty > 1 && h4.add(new B(r2, { abs: { r: i3(c2 ? 1 : 2), b: i3(+!c2) } }, Un(o3(c2 ? 10 : 15), c2 ? 10 : 15, `#ffffff`, 0.2), c2 ? `×${e4.item.qty}` : String(e4.item.qty)));
      let g4 = m4.add(new V(r2, { dir: `row`, align: `center`, gap: i3(c2 ? 2.5 : 5), grow: 1 }));
      if (g4.add(new X(r2, `tien-ngoc`, i3(c2 ? 13 : 21))), g4.add(new B(r2, {}, { px: o3(c2 ? 11.5 : 17.7), weight: 800, color: U.value }, A(e4.bid || e4.price))), e4.mine && !c2 && (m4.add(new X(r2, `check-mark`, i3(34))).lay.abs = { r: -i3(2), y: i3(48) }), e4.mine && c2) {
        let e5 = i3(14);
        m4.add(new z(r2, { abs: { r: -i3(3), y: -i3(4) }, w: e5, h: e5, dir: `row`, align: `center`, justify: `center` }, `ab-mine`, { r: H.pill, border: [Math.max(1, i3(1.2)), `#ffffff`], fill: [[0, `#5fd36a`], [1, `#2fa84a`]], drop: [[1, 1, `rgba(20,60,30,0.3)`]] })).add(new Ct(r2, { w: e5 * 0.56, h: e5 * 0.56 }, (e6, t4, n3, r3) => {
          e6.strokeStyle = `#ffffff`, e6.lineWidth = n3 * 0.2, e6.lineCap = `round`, e6.lineJoin = `round`, e6.beginPath(), e6.moveTo(n3 * 0.12, r3 * 0.52), e6.lineTo(n3 * 0.42, r3 * 0.8), e6.lineTo(n3 * 0.9, r3 * 0.22), e6.stroke();
        }));
      }
      if (!c2) {
        let t4 = l3.get(ya(e4)) ?? 0, n3 = i3(19);
        m4.add(ya(e4) === `world` ? new X(r2, `el-hoa`, n3) : Da(r2, n3, Ea[t4 % Ea.length])).lay.abs = { x: i3(8), y: -i3(1) };
      }
      m4.onTap(() => {
        n2.lot = e4.id;
      });
    }
  }
  function _2(e3) {
    let t3 = (t4) => e3.L(t4), n3 = (t4) => e3.F(t4), a2 = (e4) => new q(r2, { w: t3(e4), h: t3(c2 ? 18 : 28) }, { variant: `gold`, text: `+`, px: n3(c2 ? 12 : 17), ink: R.navy900 }, () => He(`topup`, true)), o3 = new B(r2, {}, c2 ? Un(n3(12.5), 12.5, `#ffffff`, 0.3, 900) : { px: n3(17.7), weight: 800, color: U.title }), s3 = c2 ? new B(r2, {}, Un(n3(12.5), 12.5, `#ffffff`, 0.3, 900)) : null;
    if (Y(o3, () => {
      let e4 = tt.wallet, r3 = !tt.walletLoaded;
      o3.text = `${k(`ui.money.ngoc`)}  ${r3 ? `…` : A(e4.ngoc)}`, s3 && (s3.text = `${k(`ui.money.khoa`)}  ${r3 ? `…` : A(e4.khoa)}`), G(o3, n3(c2 ? 12.5 : 17.7), t3(c2 ? 120 : 110), 0.6), s3 && G(s3, n3(12.5), t3(150), 0.6);
    }, i2), c2) {
      let n4 = e3.put(new V(r2, { dir: `row`, align: `center`, gap: t3(5) }), 6.5, 491.8, { ay: 0.5, band: 2 });
      n4.add(new X(r2, `tien-ngoc`, t3(16))), n4.add(o3), n4.add(a2(18.4)), n4.add(new V(r2, { w: t3(4) })), n4.add(new X(r2, hn.khoa, t3(18))), n4.add(s3);
      return;
    }
    let l3 = (n4, i3) => e3.put(new z(r2, { dir: `row`, align: `center`, gap: t3(9), h: t3(37.5), pad: [0, t3(5), 0, t3(13)] }, `ab-pill`, { r: t3(18.75), fill: `rgba(255,255,255,0.78)` }), n4, 512, { ax: i3, band: 2 }), u3 = l3(0, 0);
    u3.add(o3), u3.add(a2(32));
    let d3 = l3(754, 1);
    d3.lay.pad = [0, t3(10), 0, t3(4)], d3.add(new Yt(r2, {}, k(`ui.auction.rules`), wr(), Math.round(t3(29)))), G(d3.add(new B(r2, {}, { px: n3(16.7), weight: 800, color: U.title }, k(`ui.auction.rules`))), n3(16.7), t3(110), 0.6);
  }
  function v2(e3, t3, i3, a2, s3 = r2.fs(`sm`), c3 = r2.fs(`xs`)) {
    let l3 = !o2, u3 = o2 ? 56 : 60, d3 = u3 + (o2 ? 22 : 40);
    for (let o3 of [...t3].sort((e4, t4) => +xa(t4) - xa(e4))) {
      let t4 = o3.id === i3, f3 = e3.add(new V(r2, { w: d3, dir: `col`, align: `center`, gap: 2 })), [p3, m3] = t4 ? [`ab-lot-on`, ba] : vn(false), h3 = f3.add(new z(r2, { pad: 3 }, p3, m3)), g3 = h3.add(new fn(r2, {}, { size: u3 }));
      g3.item = va(o3, `lot${o3.id}`), g3.onTap(() => {
        n2.lot = o3.id;
      }), o3.mine && (h3.add(new X(r2, `check-mark`, l3 ? 26 : 20)).lay.abs = { r: -6, b: -6 });
      let _3 = f3.add(new V(r2, { dir: `row`, align: `center`, gap: 4, pad: [3, 0, 0, 0] }));
      _3.add(new X(r2, `tien-ngoc`, l3 ? 20 : 16)), _3.add(new B(r2, {}, { px: s3, weight: 800, color: U.value }, A(o3.bid || o3.price)));
      let v3 = f3.add(new W(r2, {}, { px: c3, weight: 700, color: o3.mine ? R.jade700 : a2, align: `center` }, 1.25, 3, o3.mine ? k(`ui.auction.mine`) : o3.bid ? o3.bidder : k(`ui.auction.noBid`))), y3 = v3.fontCtx(), b3 = Math.max(0, ...v3.text.split(/\s+/).map((e4) => y3.measureText(e4).width)) / v3.k;
      b3 > d3 * 0.97 && (f3.lay.w = Math.ceil(b3 / 0.97) + 2), v3.setWrap(f3.lay.w ?? d3), f3.onTap(() => {
        n2.lot = o3.id;
      });
    }
  }
  function y2(t3) {
    let n3 = O(wa) ? Pe(wa) : ``, i3 = l2.add(new on(r2, {}, { url: n3, focus: [0.5, 0.62], minH: 150, pad: [6, 10, 8, 10], align: `stretch` })).content;
    i3.lay.grow = 1, i3.lay.gap = 2;
    let o3 = i3.add(new V(r2, { dir: `row`, align: `start`, gap: 8 })), s3 = o3.add(new W(r2, { shrink: 1, grow: 1 }, St(r2.fs(`lg`), `#ffffff`, 5), 1.2, 2, `${P.item(t3.item.id)} ×${t3.item.qty}`));
    o3.add(new Yt(r2, {}, k(`ui.auction.rules`), wr())), s3.setWrap(e2.inner() * 0.62);
    let c3 = i3.add(new V(r2, { dir: `row`, align: `center`, grow: 1 })), u3 = c3.add(new V(r2, { dir: `col`, align: `start`, grow: 1, w: 0, gap: 2 }));
    t3.mine || u3.add(new W(r2, { shrink: 1 }, St(r2.fs(`sm`), `#ffffff`, 4), 1.25, 2, t3.bid ? k(`ui.auction.holdBy`, { name: t3.bidder }) : k(`ui.auction.noBid`))).setWrap(e2.inner() * 0.3), Xt(u3, { value: A(t3.bid || t3.price), icon: `tien-ngoc`, glyph: true, size: `lg` }), t3.bid || u3.add(new B(r2, {}, St(r2.fs(`xs`), R.gold200, 3), k(`ui.auction.capStart`, { step: t3.step })));
    let d3 = c3.add(new V(r2, { w: 129, h: 75.25, dir: `col`, align: `center` }));
    d3.add(new bn(r2, { abs: { x: 23 / 2, y: -25 } }, 106, { tilt: -Math.PI / 4 })), d3.add(Aa(r2, 129, 35)).lay.abs = { x: 0, y: 40.25 };
    let h3 = d3.add(new X(r2, a[t3.item.id]?.icon || `dau-bao`, 56));
    h3.onTap(() => un(h3.scene, h3, { item: va(t3, `stage${t3.id}`), compare: true }));
    let g3 = c3.add(new V(r2, { dir: `col`, align: `end`, grow: 1, w: 0 })), { top: _3, value: v3 } = Xt(g3, { top: k(`ui.auction.capLeft`), value: ``, cap: k(`ui.auction.share`, { n: t3.people }), size: `lg`, align: `end` }), y3 = () => {
      let e3 = xr(t3), n4 = e3 - Cr(I.auction?.lots.filter((e4) => ya(e4) === ya(t3)) ?? [t3]) > 1;
      _3.text = k(n4 ? `ui.auction.capExt` : `ui.auction.capLeft`), v3.text = Ke(e3), v3.style({ color: e3 < 120 ? R.rose200 : `#ffffff` });
    };
    y3(), m2.push(y3);
    let b3 = i3.add(new V(r2, { dir: `row`, align: `center`, justify: `end`, gap: 10 })), S2 = ge(t3);
    if (t3.mine) b3.add(new K(r2, {}, { text: k(`ui.auction.mine`), tone: `success`, icon: `check-mark` }));
    else if (t3.can) {
      if (_e(t3) < S2) {
        let e4 = b3.add(new q(r2, {}, { size: j.ctl, variant: `gold`, skin: Ut, ink: R.navy900, icon: `tien-ngoc`, text: k(`ui.auction.bid`, { n: _e(t3) }) }, () => oe(t3.item.id) ? x2(e4, t3, false) : f2(t3)));
        p2.push({ l: t3, next: true, b: e4 });
      }
      let e3 = b3.add(new q(r2, {}, { size: j.ctl, variant: `line`, text: k(`ui.auction.buyout`, { n: S2 }) }, () => x2(e3, t3)));
      p2.push({ l: t3, next: false, b: e3 });
    } else t3.world && b3.add(new K(r2, {}, { text: k(`ui.auction.ownLot`), tone: `muted` }));
    b3.shown = b3.kids.length > 0;
  }
  function b2(e3, t3, n3, i3) {
    let [a2, o3] = vn(false), s3 = e3.add(new z(r2, { dir: `col`, align: `stretch`, gap: 6, pad: 8 }, a2, o3)), c3 = s3.add(new V(r2, { dir: `row`, align: `center`, gap: 6 }));
    c3.add(new X(r2, `dau-bao`, 20)), c3.add(new B(r2, { grow: 1, shrink: 1 }, { px: r2.fs(`md`), weight: 800, color: t3 === `world` ? R.gold800 : R.rose700 }, Tr(t3))), c3.add(new yt(r2, xt(14), `hourglass`, R.ink700));
    let l3 = c3.add(new B(r2, {}, { px: r2.fs(`sm`), weight: 800, color: U.title }, ``));
    c3.add(new B(r2, {}, { px: r2.fs(`xs`), weight: 700, color: U.title }, k(`ui.auction.share`, { n: n3[0].people })));
    let u3 = () => {
      let e4 = Cr(n3);
      l3.text = Ke(e4), l3.style({ color: e4 < 120 ? U.down : U.title });
    };
    u3(), m2.push(u3), v2(s3.add(new dn(r2, {}, 4, 8)), n3, i3, R.ink700);
  }
  function x2(e3, t3, n3 = true) {
    let r3 = n3 ? ge(t3) : _e(t3), i3 = tt.wallet.ngoc, o3 = a[t3.item.id]?.icon || `dau-bao`, s3 = tt.walletLoaded && i3 < r3;
    Hn(e3, { title: `${P.item(t3.item.id)} ×${t3.item.qty}`, lead: o3, art: (e4, n4) => {
      let r4 = new X(e4, o3, Math.round(n4 * 0.86));
      return r4.onTap(() => un(r4.scene, r4, { item: va(t3, `ask${t3.id}`), compare: true })), r4;
    }, lines: [k(`ui.auction.rule2`)], wallet: { glyph: `tien-ngoc`, desk: `${k(`ui.money.ngoc`)} ${tt.walletLoaded ? A(i3) : `…`}`, phone: `${k(`ui.money.ngoc`)} ${tt.walletLoaded ? A(i3) : `…`}`, lack: s3, way: { text: k(`ui.liveops.topup`), go: () => {
      wt(), He(`topup`, true);
    } } }, ok: { text: k(n3 ? `ui.auction.buyoutBtn` : `ui.auction.bidBtn`), glyph: `tien-ngoc`, price: A(r3), off: xr(t3) ? tt.walletLoaded ? s3 ? k(`ui.why.need`, { item: k(`ui.money.ngoc`), n: A(r3), have: A(i3) }) : void 0 : k(`ui.kit.loading`) : k(`ui.why.auctionClosing`), run: () => {
      u2.on || (n3 && rt(``, `buy`), f2(t3, r3, n3 ? -t3.id : t3.id)), wt();
    } } });
  }
}
function Aa(e2, t2, n2) {
  let r2 = [[0.17, 0.66, 0.3], [0.33, 0.5, 0.42], [0.5, 0.44, 0.48], [0.67, 0.5, 0.42], [0.83, 0.66, 0.3], [0.5, 0.7, 0.4]];
  return new Ct(e2, { w: t2, h: n2 }, (e3, t3, n3, i2) => {
    let a2 = () => {
      e3.beginPath();
      for (let [t4, a3, o3] of r2) e3.moveTo(t4 * n3 + o3 * i2, a3 * i2), e3.arc(t4 * n3, a3 * i2, o3 * i2, 0, Math.PI * 2);
    };
    e3.lineWidth = 2.5 * t3, e3.strokeStyle = `#c98a1c`, a2(), e3.stroke();
    let o2 = e3.createLinearGradient(0, 0, 0, i2);
    o2.addColorStop(0, `#fff6c4`), o2.addColorStop(0.45, `#fcd560`), o2.addColorStop(1, `#eea42a`), e3.fillStyle = o2, a2(), e3.fill(), e3.strokeStyle = `rgba(255,250,220,0.9)`, e3.lineWidth = 1.6 * t3;
    for (let [t4, a3, o3] of [r2[1], r2[3]]) e3.beginPath(), e3.arc(t4 * n3, a3 * i2, o3 * i2 * 0.45, Math.PI * 0.9, Math.PI * 2.2), e3.stroke();
  });
}
var ja = { id: `guildEvents`, title: () => k(`ui.contest.win`), icon: `tien-minh`, width: 760, phoneFrame: 634, make: Pa };
function Ma(e2, t2) {
  let n2 = e2.add(new V(e2.root, { dir: `col`, align: `stretch` }));
  J(n2, () => Ie.locale, () => Na(n2, t2));
}
function Na(e2, t2) {
  Nn(e2, { stats: () => {
    let e3 = Ne(M.record, t2);
    return [{ icon: `podium-winner`, value: A(e3.sum), label: `${k(`ui.act.sum`)} · ${Pn(t2)}` }, { icon: `crossed-swords`, value: A(e3.best), label: k(`ui.act.best`) }, { icon: `check-mark`, value: A(e3.w), label: k(`ui.act.wins`) }, { icon: `cycle`, value: A(e3.n), label: k(`ui.act.runs`) }];
  }, boards: [{ kind: t2, label: k(`ui.rank.${t2}`) }] }).lay.pad = [10, 0, 0, 0];
}
function Pa(e2) {
  let t2 = e2.root, n2 = (t3) => e2.crash(t3);
  Fn(e2);
  let r2 = Yn(Ue.guildEventsTab ?? `tienMinh`);
  e2.onDispose(() => r2.joining.done()), e2.watch(() => {
    Xn(r2) && (r2.joining.done(), r2.joinTo = null, Ue.windows.guildEvents = false);
  }), e2.onOpen(() => {
    L(`contestInfo`, { id: `tienMinh` }), L(`contestInfo`, { id: `thanTuong` }), L(`daoHoaInfo`, {}), L(`siegeInfo`, {}), L(`tongVanList`, {}), L(`auctionList`, {});
  }, 1e4);
  let i2 = e2.body.content, a2 = i2.add(new Pt(t2, {}, { items: er(), value: r2.tab }, (e3) => {
    r2.tab = e3;
  }));
  e2.body.pin(a2), e2.watch(() => {
    Ue.guildEventsTab && (r2.tab = Ue.guildEventsTab, Ue.guildEventsTab = null), a2.items = er(), a2.value = r2.tab;
  });
  let o2 = i2.add(new V(t2, { dir: `col`, align: `stretch`, grow: 1 }));
  Kt(o2, () => r2.tab, (n3, i3) => {
    i3 === `dauBao` && j.short && Vt(e2, n3, new V(t2, { dir: `row`, align: `center`, grow: 1 })).add(new sn(t2, {}, { plus: true, named: true })), i3 === `tienMinh` || i3 === `thanTuong` ? (Mr(e2, n3, i3, r2), j.short && Ma(n3, i3)) : i3 === `daoHoa` ? fi(e2, n3, r2) : i3 === `siege` ? (Wi(e2, n3, r2), j.short && Ma(n3, `siege`)) : i3 === `tongVan` ? ca(e2, n3, r2) : ka(e2, n3, r2);
  }, { sc: e2.body, fail: n2 });
}
export { ja as win };
