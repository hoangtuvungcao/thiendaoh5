// Thiên Kiếp Lục — src/game/windows/SectGuildWindow.js
import { $ as e, U as t } from "../core/client.js";
import { Wt as n } from "../data/nguyenThan.js";
import { El as r, Ia as i, Qs as a, St as o, Wo as s, Zl as c, vt as l } from "../data/maps.js";
import { $a as u, Ca as d, Da as f, Fa as p, Ga as m, Ia as h, Ka as g, Ma as _, Oa as v, Pa as y, Ra as b, Rn as x, Ua as S, Xn as C, Xt as w, Za as ee, _a as T, aa as E, ba as te, ca as ne, da as re, fa as ie, ha as ae, ia as oe, ja as se, ka as ce, la as le, ma as ue, oa as de, ra as fe, sa as pe, va as me, wa as he, za as ge } from "../data/tongVan.js";
import { ql as _e } from "../data/tinhVuc.js";
import { An as ve, kn as ye } from "../data/companion.v2.js";
import { in as be } from "../data/liveops.js";
import { n as xe, o as Se } from "../data/artIndex.js";
import { _ as D, d as O, n as Ce, r as we, v as k } from "../core/i18nTranslator.js";
import { r as A } from "../core/gameSessionStore.js";
import { d as Te, u as Ee } from "../core/responsiveUiScaler.js";
import { h as De } from "../engine/tex.js";
import { y as j } from "../hud/social.js";
import { a as Oe, d as ke, f as Ae } from "../core/windowManagerStore.js";
import { X as je, at as Me, ct as Ne, ht as Pe, nt as Fe, rt as Ie, tt as Le } from "../hud/BossDamageRankingHud.js";
import { t as M } from "../data/vietnameseDisplayNames.js";
import { a as Re, u as ze } from "../data/shared.js";
import { a as N } from "../core/indexClient.js";
import { C as Be, Ct as Ve, la as He, o as P, qo as Ue, ti as We, xt as Ge } from "../network/net.js";
import { n as Ke } from "../engine/motion.js";
import { h as qe } from "../hud/PartyAndTargetFramesHud.js";
import { C as Je, S as Ye, _ as Xe, l as Ze, n as Qe, v as $e } from "../ui/copy.js";
import "../core/assets.js";
import { G as et, L as tt, P as nt, Q as F, R as rt, U as it, dt as I, i as L, l as at, n as R, ot, r as z, rt as B, tt as V } from "../ui/canvasFlexLayoutNode.js";
import { a as st, r as ct } from "../ui/parts.js";
import { N as lt, v as ut } from "../ui/layout.js";
import { F as dt, M as ft, N as pt, S as H, _ as mt, c as ht, d as gt, y as _t } from "../ui/pop.js";
import { a as U, r as vt } from "../ui/scroll.js";
import { t as yt } from "../ui/portrait.js";
import { O as bt, T as xt, _ as St, b as Ct, c as wt, d as Tt, f as Et, g as Dt, m as Ot, o as kt, r as At, t as W, u as jt } from "../ui/canvasButtonsAndInputs.js";
import { $ as Mt, A as Nt, At as Pt, Dt as G, F as Ft, Ht as It, K as Lt, L as Rt, Mt as zt, P as Bt, Q as Vt, Rt as Ht, S as Ut, St as Wt, U as Gt, _t as Kt, bt as qt, d as Jt, it as K, k as Yt, kt as q, o as Xt, ot as Zt, u as Qt, w as $t, x as en, yt as J, zt as tn } from "../ui/window.js";
import { En as nn, K as rn, Ot as an, di as on, hi as sn, i as cn, li as ln, ui as un, xi as dn } from "../data/itemsAndEquipmentCatalog.js";
import { t as fn } from "../core/art.js";
import { b as pn } from "../ui/itemAndSkillTooltipBuilder.js";
import { r as mn, t as hn } from "../data/money.js";
import { a as gn, i as _n } from "../data/reward.js";
import { n as vn } from "../ui/bar.js";
import { r as yn } from "../data/cultivationFormulasCatalog.js";
import { r as bn } from "../core/nav.js";
import { t as xn } from "../core/rankBadge.js";
import { t as Sn } from "../core/guildEmblem.js";
import { n as Cn, t as wn } from "../core/rankRow.js";
import { a as Tn, n as En, r as Dn, x as On, y as kn } from "../ui/social.js";
import { _ as An } from "../core/friends.js";
import { n as jn } from "../ui/claims.js";
import { d as Mn } from "../shared/liveops.js";
import { i as Nn } from "../core/forge.js";
import "../ui/bag.js";
import { t as Pn } from "../shared/ribbon.js";
import { _ as Fn, a as In, c as Ln, d as Rn, f as zn, g as Bn, h as Vn, i as Hn, m as Un, n as Wn, o as Gn, p as Kn, r as qn, s as Jn, t as Yn, u as Xn, v as Zn, y as Qn } from "../shared/stage.js";
var $n = null, Y = () => $n = j.guild ?? $n;
function er() {
  return e({ tab: `info`, sub: `shop`, name: ``, emblem: ne[Math.floor(Math.random() * ne.length)].id, q: ``, sent: [], editing: false, notice: ``, handover: ``, waitName: ``, waitArt: ``, waitWar: 0, art: `` });
}
function tr() {
  return { found: new qe(), donate: new qe(), decide: new qe(), boss: new qe(), learn: new qe(), declare: new qe() };
}
var nr = (e2) => e2 === `shop` || e2 === `arts` ? { tab: `contrib`, sub: e2 } : { tab: e2 }, rr = (e2, t2) => [[`info`, D(`ui.guild.tab.info`), { icon: `scroll-unfurled` }], [`act`, D(`ui.guild.tab.act`), { icon: `calendar`, badge: t2.act || void 0 }], [`members`, D(`ui.guild.tab.members`, { n: e2?.members.length ?? 0 }), { icon: `three-friends`, badge: t2.members || void 0 }], [`contrib`, D(`ui.guild.tab.contrib`), { icon: `shop` }], [`war`, e2?.wars.length ? D(`ui.guild.tab.warN`, { n: e2.wars.length }) : D(`ui.guild.tab.war`), { icon: `crossed-swords` }]], ir = () => i(Math.floor(N.sec / 6e4) * 6e4), ar = (e2) => e2.me.rank === 0 && e2.members.length > 1;
function or(e2) {
  let t2 = ge(e2.level), n2 = y(e2.level);
  if (t2) return { value: e2.exp - n2, max: t2 - n2, label: `${O(e2.exp)} / ${O(t2)}`, note: D(`ui.guild.nextLevel`, { n: O(t2 - e2.exp), level: e2.level + 1 }) };
  let r2 = le.findIndex((t3) => e2.exp < t3.exp), i2 = r2 >= 0 ? le[r2] : null, a2 = r2 > 0 ? le[r2 - 1].exp : y(10);
  return i2 ? { value: e2.exp - a2, max: i2.exp - a2, label: `${D(`ui.guild.hall.${i2.id}`)} · ${O(e2.exp - a2)} / ${O(i2.exp - a2)}`, note: D(`ui.guild.nextHall`, { n: O(i2.exp - e2.exp), hall: D(`ui.guild.hall.${i2.id}`) }) } : { value: 1, max: 1, label: O(e2.exp), note: D(`ui.guild.allHalls`) };
}
var sr = { kho: `open-treasure-chest`, tran: `portal`, quay: `shop`, dai: `crossed-swords` };
function cr(e2) {
  let t2 = b(e2), n2 = e2 < 10 ? b(e2 + 1) : null, r2 = (e3) => e3.slice(e3.lastIndexOf(` `) + 1), i2 = (e3) => D(`ui.guild.buffTuVi`, { n: Math.round(m(e3) * 100) }).replace(/^◆\s*/, ``);
  return [...Object.entries(t2).map(([e3, t3]) => ({ key: e3, now: Ze(e3, t3), next: n2 ? r2(Ze(e3, n2[e3] ?? 0)) : `` })), { key: `tuVi`, now: i2(e2), next: n2 ? r2(i2(e2 + 1)) : `` }];
}
function lr(e2) {
  let t2 = A.linhThach ?? 0, n2 = e2.me.donateCap, r2 = Math.max(0, n2 - e2.me.donated);
  return [...new Set([Math.round(n2 / 600) * 100, Math.round(n2 / 200) * 100, Math.min(t2, r2)].map((e3) => Math.min(e3, r2)))].filter((e3) => e3 > 0 && (e3 >= _(n2) || e3 === r2));
}
var ur = (e2) => e2 >= 1 && e2 <= (A.linhThach ?? 0), dr = () => Ue.wallet.khoa >= pe.cost ? `khoa` : `ngoc`;
function fr(e2) {
  let t2 = lr(e2).findIndex(ur);
  return t2 >= 0 ? t2 : e2.me.ngocToday ? 0 : 3;
}
function pr(e2, t2, n2) {
  let r2 = e2.me.donated;
  if (t2 === 3) n2(() => P(`guildDonateNgoc`, {}), { until: () => !!j.guild?.me.ngocToday });
  else {
    let i2 = lr(e2)[t2];
    n2(() => P(`guildDonate`, { amount: i2 }), { until: () => (j.guild?.me.donated ?? 0) > r2 });
  }
}
var mr = (e2) => e2.members.find((e3) => e3.rank === 0), hr = (e2) => [...e2.members].sort((e3, t2) => Number(t2.online) - Number(e3.online) || e3.rank - t2.rank || t2.total - e3.total), gr = (e2, t2) => [0, 1, 2, 3, 4].filter((n2) => n2 !== t2.rank && (n2 === 0 ? e2.me.rank === 0 : v.setRank(e2.me.rank, t2.rank, n2) && (me[n2] === void 0 || e2.members.filter((e3) => e3.rank === n2).length < me[n2]))), _r = (e2, t2) => t2.name !== A.name && (gr(e2, t2).length > 0 || v.kick(e2.me.rank, t2.rank)), vr = () => be(Ue.wallet.topupVnd).freeTeleport, yr = () => Math.max(0, 5 - p(A, N.sec)), br = (e2) => D(`ui.guild.goTip`, { name: e2, left: vr() ? D(`ui.guild.goFree`) : D(`ui.guild.goLeft`, { n: yr(), max: 5 }) }), xr = () => Re(A), Sr = (e2) => ye(e2, 16), Cr = () => xr() >= 9 && (A.linhThach ?? 0) >= 5e3, wr = (e2, t2) => xr() < 9 ? D(`ui.guild.foundHint.lvl`, { realm: t2 }) : (A.linhThach ?? 0) < 5e3 ? D(`ui.guild.foundHint.money`, { n: O(E) }) : Sr(e2) ? `` : D(`ui.guild.nameError`, { max: 16 }), Tr = (e2) => j.guilds.filter((t2) => !e2.trim() || t2.name.toLowerCase().includes(e2.trim().toLowerCase())).sort((e3, t2) => Number(e3.members >= e3.cap) - Number(t2.members >= t2.cap)), Er = { ...Object.fromEntries(s.map((e2) => [e2.key, e2.icon])), tide: `wolf-howl`, treasure: `treasure-map`, arena: `sword-clash` }, Dr = () => Ae.windows.guild = false, Or = [`daily`, `boss`, `market`, `arena`, `craft`, `enhance`, `war`, `vault`], kr = nn(Dr), Ar = Object.fromEntries(Or.map((e2) => [e2, kr[e2]])), jr = () => {
  P(`bossList`, {}), P(`contestInfo`, { id: `tienMinh` }), P(`contestInfo`, { id: `thanTuong` }), P(`daoHoaInfo`, {}), P(`siegeInfo`, {}), P(`tongVanList`, {}), P(`auctionList`, {});
}, Mr = (e2) => Ye(e2).join(` · `), Nr = (e2) => e2 ? { phase: e2.phase, startsAt: e2.startsAt, endsAt: e2.endsAt } : {};
function Pr(e2) {
  return e2.phase === `live` && e2.endsAt ? { live: true, text: D(`ui.contest.live`, { time: Me(Math.max(0, Math.ceil((e2.endsAt - N.now) / 1e3))) }) } : e2.phase === `announce` && e2.startsAt ? { live: true, text: D(`ui.gact.soon`, { time: Me(Math.max(0, Math.ceil((e2.startsAt - N.now) / 1e3))) }) } : e2.startsAt ? { live: false, text: D(`ui.contest.nextAt`, { time: Ce(e2.startsAt), left: Je(Math.max(0, e2.startsAt - N.now)) }) } : { live: false, text: e2.idle };
}
function Fr(e2) {
  let t2 = Be.auction?.lots.length ?? 0, n2 = je.list.runs.some((t3) => t3.gid === e2.id);
  return [{ id: `tranMon`, art: `map/tranMon`, glyph: `crowned-skull`, name: M.monster(l), tip: D(`ui.tranMon.rules`), ...Nr(Ve(N.sec)), idle: Mr([o]), go: Ge }, { id: `tienMinh`, art: `map/tienMinhDai`, glyph: `tien-minh`, name: Qe(`tienMinh`), tip: D(`ui.gact.tienMinh`, { times: Mr(x.tienMinh.slots) }), ...Nr(Be.msg.tienMinh), idle: Mr(x.tienMinh.slots) }, { id: `thanTuong`, art: `map/phongThanCoDia`, glyph: `than-tuong`, name: Qe(`thanTuong`), tip: D(`ui.gact.thanTuong`, { times: Mr(x.thanTuong.slots) }), ...Nr(Be.msg.thanTuong), idle: Mr(x.thanTuong.slots) }, { id: `daoHoa`, art: `map/tongMonDia`, glyph: `dao-hoa`, name: Qe(`daoHoa`), tip: D(`ui.gact.daoHoa`, { times: Mr(C), n: 5 }), ...Nr(Be.daoHoa), idle: Mr(C) }, { id: `siege`, art: `map/siegeCity`, glyph: `dia-mach`, name: D(`ui.gact.siegeName`), tip: D(`ui.gact.siege`, { times: Mr(w) }), ...Nr(Pe.msg), idle: Mr(w) }, { id: `tongVan`, art: `map/huyetTrach`, glyph: `an-tong-van`, name: D(`ui.tongVan.title`), tip: D(`ui.tongVan.tag`), phase: n2 ? `live` : void 0, idle: D(`ui.tongVan.hours`), tag: n2 ? D(`ui.gact.tvMine`) : void 0 }, { id: `dauBao`, art: `art/win-dauBao`, glyph: `dau-bao`, name: Qe(`dauBao`), tip: D(`ui.gact.dauBao`), idle: D(`ui.gact.dauBaoIdle`), tag: t2 ? D(`ui.gact.lots`, { n: t2 }) : void 0 }].sort((e3, t3) => Number(Pr(t3).live || !!t3.tag) - Number(Pr(e3).live || !!e3.tag));
}
var Ir = (e2, t2) => c(re[e2].item) ? 1 : Math.min(re[e2].limit?.n ?? 1 / 0, rn(t2, re[e2].cost)), Lr = (e2) => e2 ? D(e2.per === `week` ? `ui.exchange.capWeek` : `ui.exchange.capDay`, { n: e2.n }) : ``;
function Rr(e2, t2) {
  let n2 = A.guildArts?.[e2] ?? 0;
  t2(() => P(`guildArt`, { id: e2 }), { until: () => (A.guildArts?.[e2] ?? 0) > n2 });
}
var zr = (e2, t2) => e2.wars.some((e3) => e3.enemyId === t2), Br = (e2) => j.guilds.filter((t2) => t2.id !== e2.id), Vr = (e2) => e2.level < 2 ? D(`ui.guild.warWhy.level`, { n: 2 }) : e2.wars.length >= g(e2.exp) ? D(`ui.guild.warWhy.max`, { n: g(e2.exp) }) : ``, Hr = (e2) => i(e2) === i(N.sec) ? Ne(e2) : D(`ui.guild.tdTomorrow`, { at: Ne(e2) }), Ur = { r: B.pill, fill: [[0, `#ffffff`], [1, `#e6f1fd`]], drop: [[1, 0, I(0.14)], [2, 4, I(0.06)]] }, Wr = class extends z {
  want = false;
  hide = () => false;
  get shown() {
    return super.shown;
  }
  set shown(e2) {
    this.want = e2, super.shown = e2 && !this.hide();
  }
  regate() {
    this.shown = this.want;
  }
}, Gr = /* @__PURE__ */ new WeakMap();
function Kr(e2) {
  let t2 = e2.root, n2 = e2.foot.add(new Wr(t2, { dir: `row`, align: `center`, gap: 6, grow: 1 }));
  Gr.set(e2, n2);
  let r2 = n2.add(new Ht(t2, {}, { glyph: `trophy`, label: D(`ui.guild.contribution`), amount: 0, flat: true })), i2 = n2.add(new R(t2, { shrink: 1 }, { px: t2.fs(`xs`), weight: 500, color: V.body }, ``));
  return q(n2, () => {
    let e3 = j.guild?.me;
    r2.amount = e3?.contribution ?? 0, i2.text = D(`ui.guild.contribCap`, { n: O(e3?.total ?? 0) });
  }, (t3) => e2.crash(t3)), n2;
}
function qr(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = Gr.get(e2);
  if (o2 && (o2.hide = () => !k.short, q(t2, () => {
    n2.sub, o2.regate();
  }, a2)), !k.short) {
    yi(e2, t2, n2, r2);
    return;
  }
  let s2 = t2.add(new z(i2, { dir: `row`, align: `center`, gap: 6 })), c2 = !k.short;
  if (c2) {
    let e3 = s2.add(new Lt(i2, {}, [[`shop`, D(`ui.guild.tab.shop`), `shop`], [`arts`, D(`ui.guild.tab.arts`), `open-book`]], n2.sub, (e4) => {
      n2.sub = e4;
    }, k.narrow && !k.short ? { fit: { px: Zt(i2, 12), h: K(28, i2), w: K(108, i2) } } : {}));
    q(e3, () => {
      e3.value = n2.sub;
    }, a2);
  } else {
    let e3 = s2.add(new Dt(i2, {}, { items: [[`shop`, D(`ui.guild.tab.shop`), { icon: `shop` }], [`arts`, D(`ui.guild.tab.arts`), { icon: `open-book` }]], value: n2.sub, variant: `seg` }, (e4) => {
      n2.sub = e4;
    }));
    q(e3, () => {
      e3.value = n2.sub;
    }, a2);
  }
  if (s2.add(new z(i2, { grow: 1 })), c2) {
    let e3 = k.narrow ? t2.add(new z(i2, { dir: `row`, align: `center` })) : s2;
    k.narrow && (t2.kids.splice(t2.kids.indexOf(e3), 1), t2.kids.splice(t2.kids.indexOf(s2) + 1, 0, e3));
    let r3 = e3.add(new L(i2, { dir: `row`, align: `center`, gap: 8, pad: [4, 16, 4, 10] }, `g-bal`, Ur));
    r3.add(new ct(i2, 30, `trophy`));
    let o3 = r3.add(new R(i2, {}, { px: i2.fs(`lg`), weight: 900, color: V.title }, ``)), c3 = r3.add(new R(i2, {}, { px: i2.fs(`xs`), weight: 600, color: V.sub }, ``));
    q(r3, () => {
      let t3 = j.guild?.me;
      o3.text = O(t3?.contribution ?? 0), c3.text = D(`ui.guild.contribCap`, { n: O(t3?.total ?? 0) }).replace(/^[^\d]*·\s*/, ``), (k.narrow ? e3 : r3).shown = n2.sub === `arts`;
    }, a2);
  }
  let l2 = s2.add(new z(i2, { dir: `row` })), u2 = t2.add(new z(i2, { dir: `col`, align: `stretch` }));
  G(l2, () => `${n2.sub}|${Y().me.contribution}|${Y().level}|${h(Y().exp, `kho`)}`, () => {
    let e3 = Y(), t3 = O(e3.me.contribution);
    n2.sub === `arts` ? l2.add(new Gt(i2, {}, D(`ui.guild.tab.arts`), [[`open-book`, D(`ui.guild.artsNote`, { level: e3.level, contrib: t3 })], ...di(n2, e3.exp).map(([e4, t4]) => [e4, t4])], k.narrow ? 22 : 26)) : c2 || l2.add(new wt(i2, {}, D(`ui.guild.tab.shop`), [[`shop`, D(`ui.guild.shopNote`, { contrib: t3, level: e3.level })], ...h(e3.exp, `kho`) ? [[`pagoda`, D(`ui.guild.stashNote`, { n: 20 })]] : []]));
  }, a2), zt(u2, () => n2.sub, (t3, i3) => G(t3, () => JSON.stringify([i3 === `arts` && n2.art, Y().me.contribution, Y().level, Y().exp, A.guildArts]), () => i3 === `arts` ? ui(e2, t3, n2, r2) : mi(t3, n2), a2), { sc: e2.body, fail: a2 });
}
var Jr = class extends z {
  fill;
  measure() {
    this.fill && (this.lay.minH = Math.max(0, Math.floor(this.fill()))), super.measure();
  }
}, X = (e2, t2) => tt(e2, t2) ?? K(t2, e2) / Ee(), Z = (e2) => rt(e2) ?? e2 * it() / Te() * nt(e2), Q = `#16213f`, Yr = `#676c7d`, Xr = `#16790c`, Zr = `0,0,0`, Qr = `#1d3a73`, $r = `0,0,0`, ei = class extends z {
  bg;
  im = null;
  constructor(e2, t2, n2, r2) {
    super(e2, t2), this.bg = this.add(new H(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, i3) => {
      let a2 = Math.min(r2.r * t3, n3 / 2, i3 / 2);
      e3.save(), e3.beginPath(), e3.moveTo(a2, 0), e3.arcTo(n3, 0, n3, i3, a2), e3.arcTo(n3, i3, 0, i3, a2), e3.arcTo(0, i3, 0, 0, a2), e3.arcTo(0, 0, n3, 0, a2), e3.closePath(), e3.clip();
      let o2 = this.im;
      if (o2) {
        let t4 = r2.cover ? Math.max(n3 / o2.width, i3 / o2.height) * (r2.zoom ?? 1) : n3 * (r2.zoom ?? 1) / o2.width, a3 = o2.width * t4, s2 = o2.height * t4, c2 = (n3 - a3) * (r2.fx ?? 0.5), l2 = r2.cover ? (i3 - s2) / 2 : -(r2.lift ?? 0) * i3, u2 = l2 + s2;
        e3.imageSmoothingQuality = `high`, e3.drawImage(o2, c2, l2, a3, s2);
        let d2 = r2.tail ?? 0.25, f2 = o2.height * (1 - d2), p2 = s2 * d2;
        for (let t5 = u2, n4 = true; t5 < i3; t5 += p2, n4 = !n4) e3.save(), n4 && (e3.translate(0, 2 * t5 + p2), e3.scale(1, -1)), e3.drawImage(o2, 0, f2, o2.width, o2.height - f2, c2, t5, a3, p2), e3.restore();
      }
      r2.over?.(e3, t3, n3, i3), e3.restore();
    }));
    let i2 = Se(n2) ? xe(n2) : ``;
    i2 && De(i2, (e3) => {
      this.c.active && (this.im = e3, this.bg.update(i2));
    });
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.bg.arrange(0, 0, n2, r2);
  }
};
function ti(e2, t2, n2, r2, i2 = {}) {
  let a2 = e2.root, o2 = (e3) => X(a2, e3), s2 = e2.add(new z(a2, { dir: `row`, align: `center`, gap: o2(r2 * 0.6), ...i2 }));
  return s2.add(Mt(a2, o2(r2))), s2.add(new R(a2, { shrink: 1 }, { px: Z(n2), weight: 800, color: Qr }, t2)), s2.add(new L(a2, { grow: 1, h: 1.5, minW: 12 }, `gb-hd`, { r: 0, fill: `#c9d4e6` })), s2;
}
function ni(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = k.short, o2 = k.narrow && !a2, s2 = (e3) => X(i2, e3), c2 = e2.add(new ei(i2, { h: s2(a2 ? 64 : o2 ? r2[1] : r2[0]), dir: `row`, align: `end`, pad: [0, 0, s2(o2 ? 7 : 10), s2(o2 ? 12 : 18)] }, `art/win-guild`, { r: o2 ? 10 : 14, cover: true, over: (e3, t3, n3, r3) => {
    let i3 = r3 * 0.42, a3 = n3 * (o2 ? 0.55 : 0.42), s3 = e3.createLinearGradient(0, 0, a3, 0);
    s3.addColorStop(0, `rgba(${$r},0.5)`), s3.addColorStop(0.55, `rgba(${$r},0.4)`), s3.addColorStop(1, `rgba(${$r},0)`), e3.fillStyle = s3;
    for (let t4 = 0; t4 < 14; t4++) {
      let n4 = i3 + (r3 - i3) * t4 / 14;
      e3.globalAlpha = Math.min(1, (t4 + 1) / 6.3), e3.fillRect(0, n4, a3, (r3 - i3) / 14 + 1);
    }
    e3.globalAlpha = 1;
  } }));
  return c2.add(new R(i2, {}, { px: Z(a2 ? 14 : o2 ? 15 : 25), weight: 800, color: `#ffffff` }, t2)), c2.add(new Gt(i2, { abs: { r: s2(o2 ? 6 : 2), y: s2(6) } }, t2, n2, s2(a2 ? 22 : o2 ? 23 : 34))), c2;
}
function ri(e2, t2, n2, r2) {
  e2.save(), e2.translate(t2, n2), e2.scale(1, 0.18);
  let i2 = e2.createRadialGradient(0, 0, 0, 0, 0, r2);
  i2.addColorStop(0, `rgba(0,0,0,0.357)`), i2.addColorStop(1, `rgba(0,0,0,0)`), e2.fillStyle = i2, e2.beginPath(), e2.arc(0, 0, r2, 0, Math.PI * 2), e2.fill(), e2.restore();
}
var ii = class extends z {
  bg;
  constructor(e2, t2) {
    super(e2, t2), this.bg = this.add(new H(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n2, r2) => {
      let i2 = Math.min(n2 * 0.42, r2 / 2), a2 = 12 * t3, o2 = e3.createLinearGradient(0, 0, 0, r2);
      o2.addColorStop(0, `#fdf1cc`), o2.addColorStop(1, `#fbe4a8`), e3.fillStyle = o2, e3.beginPath(), e3.moveTo(i2, 0), e3.arcTo(n2, 0, n2, r2, i2), e3.arcTo(n2, r2, 0, r2, a2), e3.arcTo(0, r2, 0, 0, a2), e3.arcTo(0, 0, n2, 0, i2), e3.closePath(), e3.fill();
    }));
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.bg.arrange(0, 0, n2, r2);
  }
}, ai = { r: B.pill, fill: [[0, `#ffffff`], [1, `#e8edf5`]], drop: [[1, 0, I(0.12)], [2, 3, I(0.2)]] }, oi = { r: B.pill, fill: [[0, `#ffffff`], [1, `#eef3f8`]], drop: [[1, 0, I(0.1)], [2, 4, I(0.12)]] }, si = { r: 14, fill: `#edf1f7` }, ci = { kimCuong: { tone: `sat`, icon: `shield` }, lietDuong: { tone: `core`, icon: `sun` }, huyenGiap: { tone: `ho`, icon: `chest-armor` }, linhXu: { tone: `thuat`, icon: `sparkles` } };
function li(e2, t2) {
  let n2 = e2.root, r2 = (e3) => X(n2, e3), i2 = e2.add(new z(n2, { dir: `row`, align: `center`, gap: r2(7), pad: [r2(4), 0, 0, r2(11)] }));
  i2.add(Mt(n2, r2(9))), i2.add(new R(n2, { shrink: 1 }, { px: Z(11), weight: 800, color: `#1d3a73` }, t2)), i2.add(new L(n2, { grow: 1, h: 1.5, minW: 12 }, `garts-hd`, { r: 0, fill: `#c9d4e6` }));
}
function ui(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = k.short, o2 = k.narrow && !a2, s2 = Y(), c2 = s2.me.contribution, l2 = A.guildArts ?? {}, u2 = (e3) => X(i2, e3), d2 = Z, f2 = oe, p2 = (e3) => {
    let t3 = l2[e3] ?? 0, n3 = he(t3 + 1), r3 = t3 >= 10, i3 = !r3 && t3 >= Math.min(10, s2.level);
    return { lv: t3, cost: n3, top: r3, capped: i3, why: r3 ? `` : i3 ? D(`ui.guild.artTip`) : c2 < n3 ? D(`ui.why.need`, { item: D(`ui.guild.contribution`), n: O(n3), have: O(c2) }) : `` };
  }, m2 = f2.includes(n2.art) ? n2.art : f2.find((e3) => {
    let t3 = p2(e3);
    return !t3.top && !t3.why;
  }) ?? f2.find((e3) => !p2(e3).top) ?? f2[0], h2 = p2(m2), g2 = ci[m2], _2 = D(`ui.guildArt.${m2}`), v2 = (e3) => e3.top ? 3 : e3.lv >= 5 ? 2 : +(e3.lv > 0), y2 = a2 ? 168 : o2 ? 243 : 320, b2 = a2 ? 62 : o2 ? 101 : 150, x2 = a2 ? 4 : o2 ? 20 : 6, S2 = o2 ? [0.58, 0.7] : [0.59, 0.79], C2 = t2.add(new ei(i2, { h: u2(y2), dir: `col`, align: `stretch`, pad: [u2(x2), 0, u2(a2 ? 4 : o2 ? 5 : 11), 0] }, `art/guild-arts-hall`, { r: o2 ? 12 : 16, zoom: o2 ? 1.6 : a2 ? 1.15 : 1, lift: o2 ? 0.135 : a2 ? 0.2 : 0.13, over: (e3, t3, n3, r3) => {
    ri(e3, n3 / 2, (x2 + b2 * 0.95) * u2(1) * t3, b2 * 0.42 * u2(1) * t3);
    let i3 = r3 * S2[0], a3 = e3.createLinearGradient(0, i3, 0, r3 * S2[1]);
    a3.addColorStop(0, `rgba(${Zr},0)`), a3.addColorStop(0.5, `rgba(${Zr},0.4)`), a3.addColorStop(1, `rgba(${Zr},0.55)`), e3.fillStyle = a3, e3.fillRect(0, i3, n3, r3 - i3);
  } }));
  C2.add(new z(i2, { dir: `row`, justify: `center` })).add(new yn(i2, {}, u2(b2), { tone: g2.tone, icon: g2.icon, on: true, tier: v2(h2), segs: 0, lock: h2.capped, name: _2 })), C2.add(new z(i2, { grow: 1 }));
  let w2 = C2.add(new z(i2, { dir: `row`, justify: `center`, align: `start` })), ee2 = a2 ? 120 : o2 ? 85 : k.dev === `tablet` ? 145 : 166, T2 = a2 ? 34 : o2 ? 46 : 70, E2 = a2 ? 40 : o2 ? 52 : 80;
  for (let e3 of f2) {
    let t3 = p2(e3), r3 = ci[e3], s3 = e3 === m2, c3 = D(`ui.guildArt.${e3}`), l3 = w2.add(new z(i2, { dir: `col`, align: `center`, w: u2(ee2) })), f3 = { dir: `col`, align: `center`, w: u2(o2 ? 75 : a2 ? 70 : 117), pad: o2 ? [u2(2), u2(2), u2(5), u2(2)] : 0, ...o2 && { minH: u2(78) } }, h3 = l3.add(s3 ? new ii(i2, f3) : new z(i2, f3)), g3 = h3.add(new z(i2, { w: u2(E2), h: u2(o2 ? 52 : a2 ? 40 : 85), dir: `row`, align: `center`, justify: `center` }));
    s3 || g3.add(new L(i2, { abs: { x: 0, y: (u2(o2 ? 52 : a2 ? 40 : 85) - u2(E2)) / 2 }, w: u2(E2), h: u2(E2) }, `garts-disc`, ai)), g3.add(new yn(i2, {}, u2(T2), { tone: r3.tone, icon: r3.icon, on: true, tier: v2(t3), segs: 0, lock: t3.capped, dot: !s3 && !t3.top && !t3.why, name: c3 }, () => {
      n2.art = e3;
    })), h3.onTap(() => {
      n2.art = e3;
    });
    let _3 = new J(i2, { maxW: u2(o2 ? 72 : ee2 - 6) }, { px: d2(o2 ? 11 : a2 ? 10 : 14), weight: 800, color: s3 && o2 ? Q : `#ffffff`, align: `center` }, c3, 1.15);
    (o2 ? h3 : l3).add(_3), l3.add(new z(i2, { h: u2(o2 ? 2 : a2 ? 3 : 9) })), l3.add(new R(i2, {}, { px: d2(o2 ? 11 : a2 ? 10 : 14), weight: 600, color: `#ffffff` }, Le(D(`ui.guild.artTier`, { n: t3.lv, max: 10 }))));
  }
  let te2 = Math.min(10, s2.level), ne2 = 0;
  for (let e3 = h2.lv + 1; e3 <= te2; e3++) ne2 += he(e3);
  let re2 = [ne2 && te2 > h2.lv + 1 ? D(`ui.guild.artToCap`, { n: te2, cost: O(ne2) }) : ``, te2 < 10 ? D(`ui.guild.artNext`, { n: te2 + 1 }) : ``].filter(Boolean).join(` · `), ie2 = h2.top ? Le(D(`ui.guild.artTier`, { n: h2.lv, max: 10 })) : D(`ui.guild.artStep`, { a: h2.lv, b: h2.lv + 1 }), ae2 = (e3, t3, n3) => {
    for (let [r3, a3] of Object.entries(fe[m2].mods)) {
      let s3 = e3.add(new z(i2, { dir: `row`, align: `center`, justify: `center`, gap: u2(o2 ? 6 : 10) }));
      s3.add(new R(i2, { shrink: 1 }, { px: d2(t3), weight: 800, color: Q }, `${Xe(r3)} ${$e(r3, a3 * h2.lv)}${h2.top ? `` : ` →`}`)), h2.top || s3.add(new R(i2, {}, { px: d2(n3), weight: 900, color: Xr }, $e(r3, a3 * (h2.lv + 1))));
    }
  }, se2 = t2.add(new Jr(i2, o2 ? { dir: `col`, align: `stretch`, gap: u2(6), pad: [u2(8), 0, u2(2), 0] } : { dir: `col`, align: `stretch`, gap: u2(a2 ? 4 : 3), pad: [u2(a2 ? 6 : 13), 0, u2(a2 ? 4 : 10), 0], ...k.dev === `tablet` && { justify: `center` } }));
  if (o2 || (se2.fill = () => Qn(e2, se2)), o2) li(se2, D(`ui.guild.artUpHead`)), se2.add(new z(i2, { dir: `row`, justify: `center` })).add(new R(i2, {}, { px: d2(22), weight: 900, color: Q }, ie2)), li(se2, D(`ui.guild.artStatHead`)), ae2(se2.add(new L(i2, { dir: `col`, align: `stretch`, gap: u2(2), pad: [u2(8), u2(8)] }, `garts-pale`, si)), 14, 25), re2 && (li(se2, D(`ui.guild.artReqHead`)), se2.add(new J(i2, {}, { px: d2(12), weight: 500, color: Yr, align: `center` }, re2, 1.3)));
  else {
    let e3 = se2.add(new z(i2, { dir: `row`, align: `center`, gap: u2(12), pad: [0, u2(6)] })), t3 = () => e3.add(new L(i2, { grow: 1, h: 2, minW: 12 }, `garts-hl`, { r: 0, fill: `#d8deee` }));
    t3();
    let n3 = e3.add(new z(i2, { dir: `row`, align: `center`, gap: u2(14) }));
    n3.add(Mt(i2, u2(a2 ? 11 : 16))), n3.add(new R(i2, {}, { px: d2(a2 ? 20 : 33.5), weight: 800, color: Q }, ie2)), t3(), ae2(se2, a2 ? 13 : 23, a2 ? 22 : 47), re2 && se2.add(new J(i2, {}, { px: d2(a2 ? 11 : 20.5), weight: 500, color: Yr, align: `center` }, re2, 1.3));
  }
  if (h2.capped && se2.add(new J(i2, {}, { px: d2(o2 ? 11 : a2 ? 10 : 15), weight: 700, color: V.down, align: `center` }, h2.why)), h2.top) {
    let e3 = se2.add(new z(i2, { dir: `row`, align: `center`, justify: `center`, gap: 6, pad: [a2 ? 4 : 10, 0, 0, 0] }));
    e3.add(new ct(i2, ut(16), `check-mark`)), e3.add(new R(i2, {}, { px: d2(o2 ? 12 : a2 ? 11 : 18), weight: 700, color: V.up }, D(`ui.guild.artMax`)));
    return;
  }
  o2 && li(se2, D(`ui.guild.artCostHead`));
  let ce2 = se2.add(new z(i2, o2 ? { dir: `col`, align: `center`, gap: u2(8) } : { dir: `row`, align: `center`, justify: `center`, gap: u2(a2 ? 14 : 27), pad: [u2(a2 ? 4 : 22), 0, 0, 0] })), le2 = ce2.add(new L(i2, { dir: `row`, align: `center`, justify: `center`, gap: u2(o2 ? 8 : 10), w: u2(o2 ? 310 : a2 ? 200 : 306), h: u2(o2 ? 30 : a2 ? 34 : 52) }, o2 ? `garts-pale` : `garts-cost`, o2 ? si : oi));
  le2.add(new ct(i2, u2(o2 || a2 ? 22 : 34), `trophy`)), le2.add(new R(i2, { shrink: 1 }, { px: d2(o2 || a2 ? 12 : 18.5), weight: 500, color: Q }, D(`ui.guild.contribution`)));
  let ue2 = le2.add(new z(i2, { dir: `row`, align: `center`, gap: 3, shrink: 0 })), de2 = d2(o2 ? 13 : a2 ? 12.5 : 19);
  ue2.add(new R(i2, {}, { px: de2, weight: 800, color: ot(c2, h2.cost) }, O(c2))), ue2.add(new R(i2, {}, { px: de2, weight: 600, color: V.sub }, `/ ${O(h2.cost)}`)), le2.onTap(() => Rt(le2, `${D(`ui.guild.contribution`)} · ${D(`ui.itemInfo.from`)}`, { src: di(n2, s2.exp).map(([e3, t3, n3]) => ({ icon: e3, text: t3, run: n3 })) }));
  let pe2 = ce2.add(new W(i2, {}, { size: a2 ? k.ctl : `lg`, variant: `gold`, text: D(`ui.guild.artLearn`), px: d2(o2 ? 15 : a2 ? 14 : 24), disabled: !!h2.why, reason: h2.why, dims: { minW: u2(o2 ? 156 : a2 ? 120 : 213) } }, () => {
    n2.waitArt = m2, Rr(m2, (e3, t3) => r2.learn.run(e3, t3));
  }));
  q(pe2, () => {
    pe2.set({ busy: r2.learn.on && n2.waitArt === m2 }), a2 || (pe2.lay.h = u2(o2 ? 34 : 52));
  }, (t3) => e2.crash(t3));
}
function di(e2, t2) {
  let n2 = (t3) => () => {
    e2.tab = t3;
  };
  return [[`open-treasure-chest`, D(`ui.guild.src.daily`, { sign: 20, give: de.contrib, ngoc: pe.contrib }), n2(`info`)], [`scroll-quill`, D(`ui.guild.src.task`, { n: ue.contrib, k: 3 }), n2(`act`)], [`crowned-skull`, D(`ui.guild.src.boss`, { n: 40, k: 5 }), () => ke(`bosses`, true)], [`crossed-swords`, D(`ui.guild.src.war`, { n: 5 }), n2(`war`)], ...h(t2, `kho`) ? [[`pagoda`, D(`ui.guild.src.stash`, { n: 20 }), () => ke(`inventory`, true)]] : []];
}
var fi = { r: B.lg, fill: [[0, `#eeeefc`], [1, `#e6e8f8`]], drop: [[1, 0, I(0.1)], [2, 5, I(0.07)]] }, pi = { r: 12, fill: `#ffffff`, drop: [[1, 0, I(0.1)], [2, 6, I(0.08)]] };
function mi(e2, t2) {
  let n2 = e2.root, r2 = Y(), i2 = r2.me.contribution, a2 = k.short, o2 = k.narrow && !a2, s2 = (e3) => X(n2, e3), c2 = !a2, l2 = e2.add(new z(n2, { dir: `col`, align: `stretch`, gap: s2(o2 ? 8 : 10), pad: [s2(o2 ? 4 : 0), 0, 0, 0] })), u2 = di(t2, r2.exp);
  if (c2) {
    if (ni(l2, D(`ui.guild.tab.contrib`), [[`shop`, D(`ui.guild.shopNote`, { contrib: O(i2), level: r2.level })], ...u2.map(([e3, t3]) => [e3, t3]), ...h(r2.exp, `kho`) ? [[`pagoda`, D(`ui.guild.stashNote`, { n: 20 })]] : []], [136, 81]), o2) {
      let e3 = l2.add(new z(n2, { dir: `row` })).add(new L(n2, { dir: `row`, align: `center`, gap: s2(10), h: s2(30), pad: [0, s2(18), 0, s2(10)] }, `gc-bal`, Ur));
      e3.add(new ct(n2, s2(28), `trophy`)), e3.add(new R(n2, {}, { px: Z(19), weight: 900, color: V.value }, O(i2))), e3.add(new R(n2, {}, { px: Z(12), weight: 600, color: Yr }, D(`ui.guild.contribCap`, { n: O(r2.me.total) }).replace(/^[^\d]*·\s*/, ``)));
    } else {
      let e3 = l2.add(new L(n2, { dir: `row`, align: `center`, gap: s2(22), minH: s2(83), pad: [s2(8), s2(16), s2(8), s2(16)] }, `gc-info`, pi)), t3 = e3.add(new z(n2, { dir: `col`, align: `center`, gap: s2(2), w: s2(205) }));
      t3.add(new R(n2, {}, { px: Z(14.5), weight: 800, color: Qr }, D(`ui.guild.contribHave`)));
      let a3 = t3.add(new z(n2, { dir: `row`, align: `center`, gap: s2(10) }));
      a3.add(new ct(n2, s2(40), `trophy`)), a3.add(new R(n2, {}, { px: Z(32), weight: 900, color: V.value }, O(i2))), a3.add(new R(n2, {}, { px: Z(12), weight: 600, color: Yr }, D(`ui.guild.contribCap`, { n: O(r2.me.total) }).replace(/^[^\d]*·\s*/, ``))), e3.add(new L(n2, { w: 1.5, h: s2(60) }, `gc-vline`, { r: 0, fill: `#d8deea` }));
      let o3 = e3.add(new z(n2, { dir: `col`, align: `stretch`, gap: s2(5), grow: 1, shrink: 1, w: 0 }));
      o3.add(new R(n2, {}, { px: Z(14.6), weight: 800, color: Qr }, D(`ui.guild.contribWays`)));
      let c3 = { "open-treasure-chest": `daily`, "scroll-quill": `task`, "crowned-skull": `boss`, "crossed-swords": `war`, pagoda: `stash` };
      for (let e4 = 0; e4 < u2.length; e4 += 2) {
        let t4 = o3.add(new z(n2, { dir: `row`, align: `center`, gap: s2(16) }));
        for (let [r3, i3, a4] of u2.slice(e4, e4 + 2)) {
          let e5 = t4.add(new z(n2, { dir: `row`, align: `center`, gap: s2(7), grow: 1, w: 0 }));
          e5.add(new R(n2, {}, { px: Z(12.5), weight: 800, color: Q }, `•`)), e5.add(new R(n2, { shrink: 1 }, { px: Z(12.5), weight: 500, color: Q }, D(`ui.guild.srcShort.${c3[r3] ?? `daily`}`))), e5.onTap(a4, () => mt(n2.scene, U(e5), D(`ui.guild.contribWays`), i3));
        }
      }
    }
    ti(l2, D(`ui.guild.shopHead`), o2 ? 12 : 15, o2 ? 9 : 12, { pad: o2 ? [s2(4), s2(4), 0, s2(6)] : [s2(2), 0, 0, s2(2)] });
  }
  let d2 = l2.add(new Jt(n2, {}, o2 ? { cols: 1, gap: 6, rowGap: s2(4) } : c2 ? { cols: 4, gap: s2(10), rowGap: s2(12) } : { min: 132, gap: 8 })), f2 = re.some((e3) => M.item(e3.item).includes(` · `)), p2 = { px: n2.fs(`xs`), weight: 500, color: V.body };
  re.forEach((e3, t3) => {
    let a3 = !!e3.hall && !h(r2.exp, e3.hall), l3 = r2.level < e3.minLevel || a3;
    if (a3 && r2.level < e3.minLevel) return;
    let u3 = a3 ? D(`ui.guild.hallNeed`, { hall: D(`ui.guild.hall.${e3.hall}`) }) : D(`ui.guild.shopLocked`, { n: e3.minLevel }), m2 = d2.add(new Qt(n2, o2 ? { pad: [s2(1), s2(10), s2(1), s2(6)] } : {}, { id: e3.item, count: e3.qty, lack: !c2 && !l3 && i2 < e3.cost, held: l3, kindRow: f2, mau: c2, row: o2, sub: c2 && !l3 && e3.limit ? Lr(e3.limit) : void 0, ...c2 && { px: o2 ? [Z(11), Z(9.5)] : [Z(14.6), Z(13)] }, ...c2 && !o2 && { face: [`gc-tile`, fi], bare: true }, ...o2 && { cell: s2(34) }, price: (t4) => {
      if (l3) {
        let e4 = t4.add(new z(n2, { dir: `row`, align: `center`, gap: 3 }));
        e4.add(new ct(n2, ut(12), `padlock`)), e4.add(new R(n2, { shrink: 1 }, c2 ? { ...p2, px: Z(o2 ? 10.5 : 13) } : p2, u3));
      } else t4.add(new It(n2, {}, { amount: e3.cost, glyph: `trophy`, label: D(`ui.guild.contribution`), size: o2 ? `lg` : c2 ? `md` : `sm`, have: i2, ...c2 && { px: Z(o2 ? 11 : 17) } }));
      c2 || t4.add(new R(n2, {}, p2, !l3 && e3.limit ? Lr(e3.limit) : ` `));
    } }, () => {
      l3 || Ft(n2.scene, U(m2), { title: M.item(e3.item), item: e3.item, price: e3.cost, glyph: `trophy`, label: D(`ui.guild.contribution`), have: i2, qty: 1, max: Ir(t3, i2), confirmLabel: D(`ui.guild.exchange`), body: (t4, n3, r3, i3) => {
        t4.add(Yt(n3, i3, `${M.itemDesc(e3.item)}${e3.qty > 1 ? ` · ${D(`ui.guild.shopQty`, { qty: e3.qty })}` : ``}${Lr(e3.limit) ? ` · ${Lr(e3.limit)}` : ``}`, F.ink500));
      }, onconfirm: (n3) => {
        We(``, `buy`), P(`guildBuy`, { index: t3, item: e3.item, qty: n3 }), ht();
      } });
    }));
    c2 && (m2.priceBox.lay.minH = s2(o2 ? 25 : 30));
  });
}
var hi = class extends ei {
  spots = [];
  bl;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2, n2, r2), this.bl = i2;
  }
  put(e2, t2, n2, r2 = 0, i2 = 0.5) {
    return this.add(e2).lay.abs = { x: 0, y: 0 }, this.spots.push([e2, t2 ?? NaN, n2, r2, i2]), e2;
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2, o2] = this.bl(), s2 = n2 + i2 + a2;
    for (let [e3, t3, r3, a3, o3] of this.spots) e3.measure(), e3.lay.abs = { x: (Number.isNaN(t3) ? i2 + n2 / 2 : t3 < 0 ? s2 + t3 : i2 + t3) - a3 * e3.mw, y: r3 - o3 * e3.mh };
    super.arrange(e2 - i2, t2, s2, r2 + o2);
  }
}, gi = (e2, t2, n2, r2) => {
  e2.save(), e2.globalCompositeOperation = `destination-in`;
  let i2 = e2.createLinearGradient(0, 0, t2, 0);
  i2.addColorStop(0, `#000`), i2.addColorStop(1 - r2, `#000`), i2.addColorStop(1, `rgba(0,0,0,0)`), e2.fillStyle = i2, e2.fillRect(0, 0, t2, n2), e2.restore();
}, _i = `#ffd96b`, vi = 0.42;
function yi(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = k.narrow, s2 = (e3) => X(i2, e3), c2 = t2.add(new z(i2, { dir: `row`, align: `center`, gap: 6 })), l2 = c2.add(new Lt(i2, {}, [[`shop`, D(`ui.guild.tab.shop`), `shop`], [`arts`, D(`ui.guild.tab.arts`), `open-book`]], n2.sub, (e3) => {
    n2.sub = e3;
  }, o2 ? { fit: { px: Z(12), h: s2(25), w: s2(103) } } : { fit: { px: Z(15), h: s2(31), w: s2(115) } }));
  q(l2, () => {
    l2.value = n2.sub;
  }, a2);
  let u2 = c2.add(new z(i2, { dir: `row`, justify: `end`, grow: 1 }));
  u2.add(new Gt(i2, {}, D(`ui.guild.tab.arts`), () => xi(n2), s2(o2 ? 21 : 26))), q(u2, () => {
    u2.shown = n2.sub === `arts`;
  }, a2);
  let d2 = t2.add(new z(i2, { dir: `col`, align: `stretch` }));
  zt(d2, () => n2.sub, (t3, i3) => G(t3, () => JSON.stringify([i3 === `arts` && n2.art, Y().me.contribution, Y().me.total, Y().level, Y().exp, A.guildArts]), () => i3 === `arts` ? Ai(e2, t3, n2, r2) : Ci(e2, t3, n2), a2), { sc: e2.body, fail: a2 });
}
var bi = (e2) => {
  let t2 = Y();
  return [[`shop`, D(`ui.guild.shopNote`, { contrib: O(t2.me.contribution), level: t2.level })], ...di(e2, t2.exp).map(([e3, t3]) => [e3, t3]), ...h(t2.exp, `kho`) ? [[`pagoda`, D(`ui.guild.stashNote`, { n: 20 })]] : []];
}, xi = (e2) => {
  let t2 = Y();
  return [[`open-book`, D(`ui.guild.artsNote`, { level: t2.level, contrib: O(t2.me.contribution) })], ...di(e2, t2.exp).map(([e3, t3]) => [e3, t3])];
}, Si = (e2) => D(`ui.guild.contribCap`, { n: O(e2) }).replace(/^[^\d]*·\s*/, ``);
function Ci(e2, t2, n2) {
  let r2 = e2.root, i2 = Y(), o2 = i2.me.contribution, s2 = k.narrow, c2 = (e3) => X(r2, e3), l2 = t2.add(new z(r2, { dir: `col`, align: `stretch`, pad: [c2(s2 ? 5 : 2), 0, 0, 0] })), u2 = () => Fn(e2), d2 = l2.add(new hi(r2, { h: c2(s2 ? 101.8 : 151.5) }, `art/win-guild`, { r: s2 ? 0 : 6, cover: true, ...s2 && { over: (e3, t3, n3, r3) => $t(e3, n3, r3, 0.22) } }, () => s2 ? [u2()[3], u2()[1], 0] : [c2(8.25), u2()[1], 0])), f2 = D(`ui.guild.tab.contrib`);
  if (s2) {
    d2.put(new R(r2, {}, Un(Z(17.9), 17.9), f2), c2(7.2), c2(51.3), 0, 0.5);
    let e3 = d2.put(new z(r2, { dir: `row`, align: `end`, gap: c2(2) }), c2(7.2), c2(76.5), 0, 0.5);
    e3.add(new R(r2, {}, Un(Z(26.1), 26, _i, 0.16, 900), O(o2))), e3.add(new R(r2, { pad: [0, 0, c2(2.5), 0] }, Un(Z(14.5), 14.5), Si(i2.me.total))), d2.put(new Gt(r2, {}, f2, () => bi(n2), c2(20.2)), -c2(20.6), c2(24), 0.5, 0.5);
  } else d2.put(new R(r2, {}, Un(Z(22), 22), f2), c2(10), c2(34), 0, 0.5), d2.put(new R(r2, {}, Un(Z(40.5), 40.5, _i, 0.14, 900), O(o2)), c2(9), c2(78), 0, 0.5), d2.put(new R(r2, {}, Un(Z(21.5), 21.5), Si(i2.me.total)), c2(10), c2(121.5), 0, 0.5), d2.put(new Gt(r2, {}, f2, () => bi(n2), c2(32)), -c2(30), c2(27.75), 0.5, 0.5);
  ti(l2, D(`ui.guild.shopHead`), s2 ? 14.7 : 17.2, s2 ? 8.7 : 9.75, { pad: s2 ? [c2(3), c2(6), c2(4), c2(7.6)] : [c2(12), c2(12), c2(9), c2(9.75)] });
  let p2 = l2.add(new Jt(r2, {}, s2 ? { cols: 3, gap: c2(5), rowGap: c2(5) } : { cols: 4, gap: c2(9), rowGap: c2(12) }));
  re.forEach((e3, t3) => {
    let n3 = !!e3.hall && !h(i2.exp, e3.hall), c3 = i2.level < e3.minLevel || n3;
    if (n3 && i2.level < e3.minLevel) return;
    let l3 = n3 ? D(`ui.guild.hallNeed`, { hall: D(`ui.guild.hall.${e3.hall}`) }) : D(`ui.guild.shopLocked`, { n: e3.minLevel }), u3 = p2.add(new Ti(r2, e3.item, e3.qty, s2, c3 ? l3 : ``, e3.limit ? Lr(e3.limit) : ``, e3.cost, o2 < e3.cost));
    u3.onTap(() => {
      c3 || Di(u3, t3);
    }, a[e3.item] ? () => cn(r2.scene, u3, { item: { uid: `shop-${e3.item}`, id: e3.item, qty: 1 }, compare: true }, { shop: true }) : void 0);
  });
}
var wi = class extends H {
  im = null;
  constructor(e2, t2, n2) {
    super(e2, { abs: { x: 0, y: 0 } }, (e3, t3, r2, i2) => {
      let a2 = n2 * t3;
      if (e3.save(), e3.shadowColor = `rgba(20,36,76,0.16)`, e3.shadowBlur = 6 * t3, e3.shadowOffsetY = 2.5 * t3, e3.beginPath(), e3.roundRect(0, 0, r2, i2 - 3 * t3, a2), e3.fillStyle = `#f4f2fb`, e3.fill(), e3.restore(), !this.im) return;
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, r2, i2 - 3 * t3, a2), e3.clip();
      let o2 = this.im, s2 = Math.max(r2 / o2.width, i2 / o2.height);
      e3.drawImage(o2, (r2 - o2.width * s2) / 2, (i2 - o2.height * s2) / 2, o2.width * s2, o2.height * s2), e3.fillStyle = `rgba(255,255,255,${vi})`, e3.fillRect(0, 0, r2, i2), e3.restore();
    }), De(t2, (e3) => {
      this.c.active && (this.im = e3, this.update(t2));
    });
  }
}, Ti = class extends z {
  face;
  pic;
  cnt = null;
  lockPic = null;
  nm;
  phone;
  pr;
  constructor(e2, t2, n2, i2, o2, s2, l2, u2) {
    let d2 = (t3) => X(e2, t3);
    super(e2, { dir: `col`, align: `center`, minH: d2(i2 ? 115.5 : 171), pad: i2 ? [d2(8), d2(4), d2(9), d2(4)] : [d2(13.5), d2(8), d2(12.5), d2(8)] }), this.phone = i2;
    let f2 = a[t2], p2 = r[c(t2) ?? ``], m2 = p2 ? p2.tier : f2 ? f2.kind === `gear` ? f2.fixedRarity ?? 0 : pn[f2.kind] ?? 0 : 0;
    this.face = this.add(i2 && !o2 ? new wi(e2, Bt(m2), B.lg) : new L(e2, { abs: { x: 0, y: 0 } }, o2 ? `gc-tile-off` : `gc-tile`, o2 ? Ei : fi)), this.pic = this.add(new z(e2, { dir: `row`, align: `center`, justify: `center`, grow: 1, minH: d2(i2 ? 40 : 60) }));
    let h2 = d2(i2 ? 54 : 86);
    this.pic.add(Ut(e2, p2, h2, h2 * 1.45) ?? new tn(e2, f2?.icon ?? `present`, h2)), n2 > 1 && (this.cnt = this.add(new R(e2, { abs: { x: 0, y: 0 } }, Un(Z(i2 ? 13 : 18), i2 ? 13 : 18, `#ffffff`, 0.24, 900), `×${n2}`))), o2 && (this.lockPic = this.add(new ct(e2, d2(i2 ? 16 : 24), `padlock`)), this.lockPic.lay.abs = { x: 0, y: 0 });
    let g2 = o2 ? `#8a90a2` : Q;
    this.nm = this.add(new J(e2, { maxW: d2(i2 ? 108 : 153) }, { px: Z(i2 ? 11.8 : 14.9), weight: 800, color: g2, align: `center` }, M.item(t2).replace(` · `, `
`), 1.18)), s2 && !o2 && this.add(new R(e2, { pad: [d2(i2 ? 1 : 2), 0, 0, 0] }, { px: Z(i2 ? 9.9 : 13.8), weight: 600, color: Yr }, s2));
    let _2 = this.pr = this.add(new z(e2, { dir: `row`, align: `center`, justify: `center`, gap: d2(i2 ? 4 : 6), pad: [d2(i2 ? 6 : 8), 0, 0, 0] }));
    o2 ? (_2.add(new ct(e2, d2(i2 ? 11 : 16), `padlock`)), _2.add(new J(e2, { shrink: 1 }, { px: Z(i2 ? 10 : 14), weight: 700, color: `#6f7487`, align: `center` }, o2, 1.15))) : (_2.add(new tn(e2, `trophy`, d2(i2 ? 16.6 : 22))), _2.add(new R(e2, {}, { px: Z(i2 ? 16 : 20), weight: 900, color: u2 ? V.down : Q }, O(l2)))), o2 && (this.pic.c.setAlpha(0.5), this.nm.c.setAlpha(0.9));
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure();
    let i2 = this.lay.pad, a2 = Math.max(0, n2 - i2[1] - i2[3]);
    this.pr.lay.maxW !== a2 && (this.pr.lay.maxW = a2, this.root.dirty()), super.arrange(e2, t2, n2, r2);
    let o2 = this.pic.kids[0], s2 = (e3) => X(this.root, e3);
    if (o2) {
      let e3 = this.pic.x + o2.x + o2.w, t3 = this.pic.y + o2.y + o2.h;
      for (let n3 of [this.cnt, this.lockPic]) n3 && (n3.measure(), n3.lay.abs = { x: e3 - n3.mw * (n3 === this.cnt ? 0.8 : 0.9), y: t3 - n3.mh - s2(n3 === this.cnt ? this.phone ? 5 : 1 : 2) }, n3.arrange(n3.lay.abs.x, n3.lay.abs.y, n3.mw, n3.mh));
    }
  }
}, Ei = { r: B.lg, fill: [[0, `#f0f1f4`], [1, `#e7e9ee`]], drop: [[1, 0, I(0.08)], [2, 5, I(0.06)]] };
function Di(e2, t2) {
  let n2 = re[t2], i2 = Y().me.contribution, o2 = k.narrow, s2 = Math.max(1, Ir(t2, i2)), l2 = 1;
  bt(e2.scene, U(e2), (u2, d2, f2) => {
    let p2 = xt(e2.scene, o2 ? 340 : 440) - 28;
    u2.lay.gap = 10, en(u2, f2, p2, { item: { uid: `buy-${n2.item}`, id: n2.item, qty: n2.qty } }, M.item(n2.item));
    let m2 = u2.add(new z(f2, { dir: o2 ? `col` : `row`, align: o2 ? `stretch` : `center`, gap: o2 ? 8 : 14 })), h2 = r[c(n2.item) ?? ``], g2 = o2 ? 108 : 104, _2 = m2.add(new z(f2, { w: o2 ? p2 : 128, h: o2 ? 124 : 128, dir: `row`, align: `center`, justify: `center`, shrink: 0 }));
    _2.add(new L(f2, { abs: { x: 0, y: 0 }, w: o2 ? p2 : 128, h: o2 ? 124 : 128 }, `gc-buy-cell`, ki)), _2.add(Ut(f2, h2, g2, g2 * 1.4) ?? new tn(f2, a[n2.item]?.icon ?? `present`, g2)), n2.qty > 1 && o2 ? _2.add(new L(f2, { abs: { r: 10, y: 8 }, dir: `row`, align: `center`, pad: [3, 10] }, `gc-buy-n`, Oi)).add(new R(f2, {}, { px: f2.fs(`xl`), weight: 900, color: V.title }, `×${n2.qty}`)) : n2.qty > 1 && _2.add(new R(f2, { abs: { r: 8, b: 4 } }, Un(f2.fs(`x2`), 20, `#ffffff`, 0.2, 900), `×${n2.qty}`));
    let v2 = m2.add(new z(f2, { dir: `col`, align: o2 ? `center` : `stretch`, gap: 8, grow: 1, shrink: 1, w: o2 ? void 0 : 0 })), y2 = v2.add(new z(f2, { dir: `row`, align: `center`, gap: 8 }));
    o2 || y2.add(new L(f2, { w: 7, h: 7 }, `gc-buy-dot`, { r: B.pill, fill: `#6b7288` })), y2.add(new R(f2, { shrink: 1 }, { px: f2.fs(`md`), weight: 600, color: o2 ? Yr : Q }, [D(`ui.guild.shopQty`, { qty: n2.qty }), Lr(n2.limit)].filter(Boolean).join(` · `))), v2.add(new z(f2, { dir: `row`, justify: o2 ? `center` : `start` })).add(new sn(f2, {}, { value: 1, min: 1, max: s2, showMax: true, maxWhy: () => Math.floor(i2 / Math.max(1, n2.cost)) === s2 ? D(`ui.kit.maxMoney`, { n: s2 }) : D(`ui.kit.maxCap`, { n: s2 }) }, (e3) => {
      l2 = e3, T2();
    }));
    let b2 = v2.add(new z(f2, { dir: `row`, align: `center`, gap: 8, pad: [2, 0, 0, o2 ? 0 : 2] }));
    b2.add(new R(f2, {}, { px: f2.fs(`lg`), weight: 800, color: Q }, `${D(`ui.kit.total`)}${we()}`.trimEnd())), b2.add(new tn(f2, `trophy`, 26));
    let x2 = b2.add(new R(f2, {}, { px: f2.fs(`lg`), weight: 900, color: Q }, ``));
    b2.add(new R(f2, {}, { px: f2.fs(`md`), weight: 600, color: Q }, D(`ui.smith.need`, { n: O(i2) }))), o2 && (d2.lay.justify = `center`, d2.lay.align = `stretch`);
    let S2 = f2.fs(o2 ? `x2` : `xl`), C2 = new z(f2, { dir: `row`, align: `center`, gap: 6 });
    o2 && C2.add(new tn(f2, `trophy`, 28));
    let w2 = C2.add(new R(f2, {}, { px: S2, weight: 800, color: V.title }, ``)), ee2 = (o2 ? d2 : v2).add(new Hn(f2, o2 ? p2 : p2 - 128 - 14, o2 ? 44 : 46, { variant: `gold`, text: D(`ui.guild.exchange`), px: S2, ink: F.navy900, gap: 8, ...!o2 && { icon: `trophy`, iconSize: 30 }, tail: C2 }, () => {
      We(``, `buy`), P(`guildBuy`, { index: t2, item: n2.item, qty: l2 }), ht();
    })), T2 = () => {
      let e3 = n2.cost * l2, t3 = i2 < e3;
      x2.text = O(e3), x2.style({ color: t3 ? V.down : V.value }), w2.text = O(e3), ee2.set({ disabled: t3, offLive: true, reason: D(`ui.why.need`, { item: D(`ui.guild.contribution`), n: O(e3), have: O(i2) }) });
    };
    T2();
  }, { width: o2 ? 340 : 440, cloud: false });
}
var Oi = { r: B.pill, fill: [[0, `#fff1b8`], [1, `#fbd36a`]], drop: [[1, 0, I(0.12)]] }, ki = { r: 14, fill: [[0, `#fff6d8`], [1, `#fbe7b0`]], drop: [[1, 0, I(0.08)]] };
function Ai(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = Y(), o2 = a2.me.contribution, s2 = A.guildArts ?? {}, c2 = k.narrow, l2 = (e3) => X(i2, e3), u2 = () => Fn(e2), d2 = oe, f2 = (e3) => {
    let t3 = s2[e3] ?? 0, n3 = he(t3 + 1), r3 = t3 >= 10, i3 = !r3 && t3 >= Math.min(10, a2.level);
    return { lv: t3, cost: n3, top: r3, capped: i3, why: r3 ? `` : i3 ? D(`ui.guild.artTip`) : o2 < n3 ? D(`ui.why.need`, { item: D(`ui.guild.contribution`), n: O(n3), have: O(o2) }) : `` };
  }, p2 = d2.includes(n2.art) ? n2.art : d2.find((e3) => {
    let t3 = f2(e3);
    return !t3.top && !t3.why;
  }) ?? d2.find((e3) => !f2(e3).top) ?? d2[0], m2 = f2(p2), h2 = ci[p2], g2 = D(`ui.guildArt.${p2}`), _2 = (e3) => e3.top ? 3 : e3.lv >= 5 ? 2 : +(e3.lv > 0), v2 = Math.min(10, a2.level), y2 = 0;
  for (let e3 = m2.lv + 1; e3 <= v2; e3++) y2 += he(e3);
  let b2 = [y2 && v2 > m2.lv + 1 ? D(`ui.guild.artToCap`, { n: v2, cost: O(y2) }) : ``, v2 < 10 ? D(`ui.guild.artNext`, { n: v2 + 1 }) : ``].filter(Boolean).join(` · `), x2 = !c2 && Se(`art/guild-arts-hall-tam-d`) ? `art/guild-arts-hall-tam-d` : `art/guild-arts-hall`, S2 = c2 ? 90 : 165, C2 = c2 ? 80.5 : 349.5, w2 = (e3, t3, n3) => {
    ri(e3, n3, l2(C2 + S2 * 0.47) * t3, l2(S2 * 0.42) * t3);
  }, ee2, T2;
  if (c2) ee2 = t2.add(new hi(i2, { h: l2(184) }, x2, { r: 0, cover: true, over: (e3, t3, n3, r3) => {
    w2(e3, t3, n3 / 2), $t(e3, n3, r3, 0.2);
  } }, () => [u2()[3], u2()[1], 0])), T2 = t2.add(new z(i2, { dir: `col`, align: `stretch` }));
  else {
    let n3 = t2.add(new Jr(i2, { dir: `row`, align: `stretch`, pad: [l2(10), 0, 0, 0] }));
    n3.fill = () => Qn(e2, n3), ee2 = n3.add(new hi(i2, { w: l2(333), shrink: 0 }, x2, { r: 0, cover: true, over: (e3, t3, n4, r3) => {
      w2(e3, t3, (l2(8.25) + l2(149)) * t3), gi(e3, n4, r3, 0.13);
    } }, () => [l2(8.25), 0, u2()[2]])), T2 = n3.add(new z(i2, { dir: `col`, align: `stretch`, grow: 1, w: 0 }));
  }
  ee2.put(new R(i2, {}, Un(Z(c2 ? 18 : 25.5), c2 ? 18 : 25.5), g2), l2(c2 ? 6.9 : 10.5), l2(c2 ? 17.9 : 37.5)), ee2.put(new R(i2, {}, Un(Z(c2 ? 17.5 : 21), c2 ? 17.5 : 21), Le(D(`ui.guild.artTier`, { n: m2.lv, max: 10 }))), l2(c2 ? 6.5 : 9), l2(c2 ? 37.4 : 76));
  let E2 = ee2.put(new z(i2, { dir: `row`, align: `center`, gap: l2(4) }), -l2(c2 ? 9 : 13.5), l2(c2 ? 16.6 : 99), 1);
  E2.add(new tn(i2, `trophy`, l2(c2 ? 18.8 : 22))), E2.add(new R(i2, {}, Un(Z(c2 ? 13.9 : 13), c2 ? 13.9 : 13), `${O(o2)} · ${Si(a2.me.total)}`)), ee2.put(new yn(i2, {}, l2(S2), { tone: h2.tone, icon: h2.icon, on: true, tier: _2(m2), segs: 0, lock: m2.capped, name: g2 }), c2 ? null : l2(149), l2(C2), 0.5, 0.5);
  let te2 = (e3) => T2.add(new z(i2, { h: l2(e3) }));
  te2(c2 ? 4 : 33);
  let ne2 = T2.add(new z(i2, { dir: `row`, align: `center`, justify: `center`, gap: l2(c2 ? 8 : 12), h: l2(c2 ? 30 : 44) })), re2 = c2 ? 25.4 : 27.5;
  m2.top ? ne2.add(new R(i2, {}, { px: Z(re2), weight: 900, color: Q }, Le(D(`ui.guild.artTier`, { n: m2.lv, max: 10 })))) : (ne2.add(new R(i2, {}, { px: Z(re2), weight: 900, color: Q }, D(`ui.mt.quyetAt`, { n: m2.lv }))), ne2.add(new R(i2, {}, { px: Z(re2), weight: 900, color: V.sub }, `→`)), ne2.add(new R(i2, {}, { px: Z(re2), weight: 900, color: Xr }, D(`ui.mt.quyetAt`, { n: m2.lv + 1 }))));
  let ie2 = ne2.add(new Gt(i2, {}, D(`ui.guild.tab.arts`), () => xi(n2), l2(c2 ? 21 : 30)));
  ie2.lay.abs = { r: l2(c2 ? 9.7 : 13.5), y: (l2(c2 ? 30 : 44) - l2(c2 ? 21 : 30)) / 2 }, te2(c2 ? 13.5 : 32);
  for (let [e3, t3] of Object.entries(fe[p2].mods)) {
    let n3 = T2.add(new z(i2, { dir: `row`, align: `center`, justify: c2 ? `between` : `center`, gap: l2(c2 ? 8 : 19), h: l2(c2 ? 28 : 44), pad: c2 ? [0, l2(16.6), 0, l2(19)] : 0 })), r3 = n3.add(new z(i2, { dir: `row`, align: `center`, gap: l2(c2 ? 14 : 19) }));
    r3.add(new ct(i2, l2(c2 ? 19.5 : 21), an(e3) ?? `sparkles`)), r3.add(new R(i2, {}, { px: Z(18), weight: 800, color: Q }, Xe(e3)));
    let a3 = n3.add(new z(i2, { dir: `row`, align: `center`, gap: l2(c2 ? 8 : 12), pad: [0, 0, 0, c2 ? 0 : l2(6)] }));
    a3.add(new R(i2, {}, { px: Z(18), weight: 800, color: V.sub }, $e(e3, t3 * m2.lv))), m2.top || (a3.add(new R(i2, {}, { px: Z(18), weight: 900, color: V.sub }, `→`)), a3.add(new R(i2, {}, { px: Z(c2 ? 26 : 45), weight: 900, color: Xr }, $e(e3, t3 * (m2.lv + 1)))));
  }
  te2(c2 ? 19.5 : 48);
  let ae2 = c2 ? 70 : 84, se2 = c2 ? 61 : 82.5, ce2 = T2.add(new z(i2, { dir: `row`, align: `start`, pad: c2 ? [0, l2(7), 0, l2(9)] : [0, 0, 0, l2(10)] }));
  if (d2.forEach((e3, t3) => {
    let r3 = f2(e3), a3 = ci[e3], o3 = e3 === p2;
    t3 && ce2.add(new z(i2, { h: l2(se2), grow: 1, dir: `row`, align: `center` })).add(new L(i2, { grow: 1, h: l2(c2 ? 3 : 3.5) }, `garts-rail`, { r: B.pill, fill: `#dfe4ee` }));
    let s3 = ce2.add(new z(i2, { dir: `col`, align: `center`, gap: l2(c2 ? 6 : 10) })), u3 = s3.add(new L(i2, { w: l2(ae2), h: l2(se2), dir: `row`, align: `center`, justify: `center` }, o3 ? `garts-on` : `garts-off`, o3 ? ji : Mi));
    u3.add(new yn(i2, {}, l2(c2 ? 54 : 67.5), { tone: a3.tone, icon: a3.icon, on: true, tier: _2(r3), segs: 0, lock: r3.capped, name: D(`ui.guildArt.${e3}`) }, () => {
      n2.art = e3;
    })), !o3 && !r3.top && !r3.why && u3.add(new st(i2, { abs: { r: -l2(4), y: -l2(4) } })), u3.onTap(() => {
      n2.art = e3;
    }), s3.add(new R(i2, {}, { px: Z(c2 ? 13 : 16), weight: 800, color: Q }, Le(D(`ui.guild.artTier`, { n: r3.lv, max: 10 }))));
  }), b2 || m2.capped) {
    te2(c2 ? 18 : 44);
    let e3 = T2.add(new L(i2, { dir: `row`, align: `center`, justify: `center`, minH: l2(c2 ? 21.7 : 39), pad: [l2(3), l2(10)] }, `garts-road`, Ni));
    e3.add(new J(i2, {}, { px: Z(c2 ? 16 : 17), weight: 700, color: Q, align: `center` }, b2 || m2.why, 1.2)), c2 && (e3.lay.pad = [l2(3), l2(10)]);
  }
  if (te2(c2 ? 29 : 67.5), m2.top) {
    let e3 = T2.add(new z(i2, { dir: `row`, align: `center`, justify: `center`, gap: 6 }));
    e3.add(new ct(i2, ut(16), `check-mark`)), e3.add(new R(i2, {}, { px: Z(c2 ? 14 : 18), weight: 800, color: V.up }, D(`ui.guild.artMax`)));
    return;
  }
  let le2 = T2.add(new z(i2, { dir: `row`, align: `center`, justify: c2 ? `between` : `end`, gap: l2(9), pad: c2 ? [0, l2(4), 0, l2(12)] : 0 })), ue2 = le2.add(c2 ? new z(i2, { dir: `row`, align: `center`, gap: l2(8) }) : new L(i2, { dir: `row`, align: `center`, justify: `center`, gap: l2(10), grow: 1, w: 0, maxW: l2(172), h: l2(48) }, `garts-cost`, oi));
  ue2.add(new tn(i2, `trophy`, l2(c2 ? 15 : 30)));
  let de2 = ue2.add(new z(i2, { dir: `row`, align: `center`, gap: 3 })), pe2 = Z(c2 ? 18 : 17);
  de2.add(new R(i2, {}, { px: pe2, weight: 800, color: ot(o2, m2.cost) }, O(o2))), de2.add(new R(i2, {}, { px: pe2, weight: 600, color: V.sub }, `/ ${O(m2.cost)}`)), ue2.onTap(() => Rt(ue2, `${D(`ui.guild.contribution`)} · ${D(`ui.itemInfo.from`)}`, { src: di(n2, a2.exp).map(([e3, t3, n3]) => ({ icon: e3, text: t3, run: n3 })) }));
  let me2 = c2 ? 19 : 21, ge2 = new z(i2, { dir: `row`, align: `center`, gap: l2(5) });
  ge2.add(new tn(i2, `trophy`, l2(c2 ? 19 : 26))), ge2.add(new R(i2, {}, { px: Z(me2), weight: 900, color: V.title }, O(m2.cost)));
  let _e2 = le2.add(new Hn(i2, l2(c2 ? 198 : 190), l2(c2 ? 41.5 : 51), { variant: `gold`, text: D(`ui.guild.artLearn`), px: Z(me2), ink: F.navy900, gap: l2(8), tail: ge2, disabled: !!m2.why, reason: m2.why }, () => {
    n2.waitArt = p2, Rr(p2, (e3, t3) => r2.learn.run(e3, t3));
  }));
  q(_e2, () => {
    _e2.set({ busy: r2.learn.on && n2.waitArt === p2 });
  }, (t3) => e2.crash(t3));
}
var ji = { r: B.lg, fill: [[0, `#fff3cc`], [1, `#fbe2a0`]], drop: [[1, 0, I(0.1)], [2, 4, I(0.1)]] }, Mi = { r: B.lg, fill: [[0, `#ffffff`], [1, `#edf1f7`]], drop: [[1, 0, I(0.1)], [2, 4, I(0.12)]] }, Ni = { r: B.pill, fill: [[0, `#fff8de`], [1, `#fdefc2`]], drop: [[1, 0, I(0.06)]] }, Pi = `#d42a2a`, Fi = `#ff7070`, Ii = { r: B.pill, fill: `#ebf3fe` }, Li = { r: 14, fill: [[0, `#fbfcfd`], [1, `#f6f8fa`]], drop: [[1, 0, I(0.1)], [2, 5, I(0.07)]] }, Ri = { r: B.pill, fill: [[0, `#ffffff`], [1, `#eef2f8`]], drop: [[2, 3, `rgba(20,30,60,0.3)`]] };
function zi(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = k.short, o2 = k.narrow && !a2, s2 = (e3) => X(i2, e3);
  P(`guildList`, {});
  let c2 = () => {
    Cr() && Sr(n2.name) && r2.found.run(() => P(`guildCreate`, { name: n2.name.trim(), emblem: n2.emblem }), { until: () => !!j.guild });
  };
  if (o2) {
    e2.body.content.lay.pad = [0, 0, s2(6), 0], t2.lay.gap = 0, Bi(e2, t2, n2);
    let a3 = t2.add(new z(i2, { dir: `col`, align: `stretch`, pad: [s2(6), s2(8), 0, s2(10)] }));
    Hi(e2, a3, n2, r2, c2), Ji(a3), Yi(e2, a3, n2);
    return;
  }
  if (!a2) {
    e2.body.content.lay.pad = 0;
    let a3 = t2.add(new Jr(i2, { dir: `row`, align: `stretch`, gap: s2(12) }));
    a3.fill = () => Math.min(s2(636), e2.bodyMax()), Bi(e2, a3, n2);
    let o3 = a3.add(new z(i2, { dir: `col`, align: `stretch`, grow: 1, w: 0, pad: [s2(14), s2(12), 0, 0] }));
    Hi(e2, o3, n2, r2, c2), Ji(o3), Yi(e2, o3.add(new vt(i2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch`, pad: [s2(4), 0, s2(10), 0] } })).content, n2);
    return;
  }
  e2.body.content.lay.pad = [6, 6, 6, 6];
  let l2 = t2.add(new Jr(i2, { dir: `row`, align: `stretch`, gap: 10 }));
  l2.fill = () => e2.bodyMax(), Ki(e2, l2, n2, c2);
  let u2 = l2.add(new z(i2, { dir: `col`, align: `stretch`, grow: 1, w: 0 }));
  Ji(u2), Yi(e2, u2.add(new vt(i2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch`, pad: [4, s2(3), s2(6), s2(3)] } })).content, n2), u2.add(new z(i2, { dir: `row`, align: `center`, pad: [0, s2(22), 0, s2(19)] })).add(new L(i2, { grow: 1, h: 2 }, `gb-sep`, { r: 0, fill: `#d3dcec` })), Ui(e2, u2.add(new z(i2, { dir: `row`, align: `center`, gap: s2(6), pad: [6, 4, 2, 4] })), n2, r2, c2);
}
function Bi(e2, t2, n2) {
  let r2 = e2.root, i2 = k.narrow, a2 = () => {
    let t3 = e2.body.content.lay.pad, n3 = typeof t3 == `number` ? 2 * t3 : t3 ? t3.length === 4 ? t3[1] + t3[3] : 2 * t3[1] : 0;
    return e2.inner() + n3;
  }, o2 = i2 ? 371.5 : 395, s2 = i2 ? 186 : 636, c2 = t2.add(new Yn(r2, i2 ? {} : { w: X(r2, 395), shrink: 0 }, o2, s2, i2 ? a2() / X(r2, o2) : 1)), l2 = (e3) => c2.L(e3), u2 = (e3) => c2.F(e3), d2 = `art/guild-found-tam-${i2 ? `m` : `d`}`, f2 = Se(d2) ? d2 : `art/guild-found`, p2 = c2.add(new _t(r2, { abs: { x: 0, y: 0 } }, Se(f2) ? xe(f2) : ``, { focus: [0.5, i2 && f2 === d2 ? 0 : 0.5] })), m2 = i2 ? null : c2.add(new H(r2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, n3, 0);
    i3.addColorStop(0, `rgba(255,255,255,0)`), i3.addColorStop(1, `#ffffff`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
  }));
  c2.after = ([e3, t3, n3, r3]) => {
    if (p2.lay.w = n3, p2.lay.h = r3, p2.lay.abs = { x: e3, y: t3 }, p2.measure(), p2.arrange(e3, t3, n3, r3), m2) {
      let i3 = l2(31);
      m2.lay.w = i3, m2.lay.h = r3, m2.lay.abs = { x: e3 + n3 - i3, y: t3 }, m2.measure(), m2.arrange(e3 + n3 - i3, t3, i3, r3);
    }
  };
  let h2 = new z(r2, { dir: `row`, align: `center`, gap: l2(i2 ? 9 : 10) });
  h2.add(new R(r2, {}, Un(u2(i2 ? 21 : 36), i2 ? 21 : 36, `#ffffff`, 0.2, 900), D(`ui.guild.found`))), h2.add(new Gt(r2, {}, D(`ui.guild.found`), [[`pagoda`, D(`ui.guild.foundNote`)]], Math.round(l2(i2 ? 27 : 48.8)))), c2.put(h2, i2 ? 185.5 : 200, i2 ? 19.5 : 49.5, { ax: 0.5, ay: 0.5 }), c2.put(Vi(e2, n2, l2(i2 ? 74 : 187), i2 ? `m` : `d`), i2 ? 186 : 192.8, i2 ? 106.9 : 360.8, { ax: 0.5, ay: 0.5, band: 1 }), c2.put(new R(r2, {}, Un(u2(i2 ? 12.5 : 25), i2 ? 12.5 : 25, `#ffffff`, 0.22, 900), D(`ui.guild.previewSub`, { n: ce(1) })), i2 ? 185.6 : 193, i2 ? 173.3 : 523.6, { ax: 0.5, ay: 0.5, band: 2 });
}
function Vi(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (e3) => X(i2, e3), o2 = Z, s2 = r2 === `m`, c2 = new z(i2, { w: n2, h: n2 });
  return G(c2, () => t2.emblem, () => {
    let e3 = c2.add(new Sn(i2, { abs: { x: 0, y: 0 } }, { emblem: t2.emblem, size: n2, level: 1 })), l2 = e3.lv?.parent;
    if (l2 && s2) l2.lay.abs = { x: (n2 - a2(29)) / 2, y: n2 * 1.03 - a2(7.2) }, l2.lay.minW = a2(29), l2.lay.h = a2(14.4), l2.setSkin(`gb-lv-n`, Gi), e3.lv.style({ px: o2(10.5), weight: 800, color: `#ffffff` });
    else if (l2) {
      let t3 = a2(r2 === `land` ? 22 : 48);
      l2.lay.abs = r2 === `land` ? { x: n2 * 0.716, y: n2 * 0.816 } : { x: n2 * 0.853 - t3 / 2, y: n2 * 0.96 - t3 / 2 }, l2.lay.h = l2.lay.minW = t3, e3.lv.style({ px: o2(r2 === `land` ? 12 : 26) });
    }
    let u2 = a2(r2 === `land` ? 24 : s2 ? 29 : 46), d2 = a2(r2 === `land` ? 24 : s2 ? 25 : 46), f2 = c2.add(new L(i2, { abs: s2 ? { x: n2 * 1.03, y: n2 * 0.76 } : r2 === `land` ? { x: n2 * 1.03, y: n2 * 0.81 } : { x: n2 * 1.05, y: n2 * 0.837 }, w: u2, h: d2, dir: `row`, align: `center`, justify: `center` }, s2 ? `gb-pen-n` : `gb-pen`, s2 ? { ...Ri, r: 6 } : Ri));
    f2.add(new ct(i2, Math.round(Math.min(u2, d2) * 0.66), `feather`)), f2.onTap(() => qi(c2, t2));
  }, (t3) => e2.crash(t3)), c2.onTap(() => qi(c2, t2)), c2;
}
function Hi(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = (t3) => e2.crash(t3), s2 = k.narrow, c2 = (e3) => X(a2, e3), l2 = Z;
  ti(t2, D(`ui.guild.found`), s2 ? 12.3 : 20, s2 ? 9.7 : 15, { minH: c2(s2 ? 22 : 30) });
  let u2 = new R(a2, { abs: { x: 0, y: 0 } }, { px: l2(s2 ? 12 : 17), weight: 600, color: V.sub }, ``), d2 = t2.add(new z(a2, { dir: `row`, pad: [c2(s2 ? 1 : 7), 0, 0, c2(s2 ? 13.8 : 18)] })).add(new Wi(a2, { w: c2(s2 ? 323.5 : 455), shrink: 1, h: c2(s2 ? 24.2 : 40.5), dir: `row`, align: `stretch` }, u2, c2(s2 ? 10 : 14))), f2 = d2.add(new dn(a2, { grow: 1 }, { value: n2.name, size: s2 ? `sm` : `md`, px: l2(s2 ? 11.5 : 17), weight: 600, placeholder: D(`ui.guild.namePlaceholder`), maxlength: 32, onInput: (e3) => {
    n2.name = e3;
  }, onEnter: i2 }));
  d2.add(u2), f2.padRight = c2(s2 ? 40 : 56);
  let p2 = t2.add(new z(a2, { dir: `row`, pad: [c2(3), 0, 0, c2(s2 ? 13.8 : 18)] })).add(new J(a2, { shrink: 1 }, { px: l2(s2 ? 10 : 13), weight: 600, color: Pi }, ``, 1.25)), m2 = xr() < 9, h2 = t2.add(new z(a2, { dir: `row`, align: `center`, gap: c2(6), pad: [c2(s2 ? 6 : 11), 0, 0, c2(s2 ? 13.4 : 18)] }));
  h2.add(new ct(a2, c2(s2 ? 16.6 : 16.5), m2 ? `cross-mark` : `check-mark`)), h2.add(new J(a2, { shrink: 1 }, { px: l2(s2 ? 10.4 : 15.4), weight: 700, color: m2 ? Pi : V.up }, m2 ? D(`ui.guild.foundHint.lvl`, { realm: M.level(9) }) : D(`ui.guild.req.lvl`, { mark: ``, realm: M.level(9) }).trim(), 1.2));
  let g2 = t2.add(new z(a2, { dir: `row`, align: `center`, gap: c2(8), pad: [c2(s2 ? 5.4 : 11), 0, 0, c2(s2 ? 9.9 : 0)] })), _2 = g2.add(new z(a2, { dir: s2 ? `col` : `row`, align: s2 ? `stretch` : `center`, shrink: 1 })), [v2, y2] = D(`ui.guild.donateHave`, { n: `\0` }).split(`\0`), b2 = { px: l2(s2 ? 11.4 : 16.4), weight: 700, color: Q };
  s2 ? _2.add(new J(a2, {}, b2, D(`ui.money.linhThach`), 1.2)) : v2 && _2.add(new R(a2, { shrink: 1 }, b2, v2));
  let x2 = _2.add(new R(a2, { shrink: 0 }, { px: l2(s2 ? 12.3 : 20.5), weight: 900, color: Pi }, ``));
  !s2 && y2 && _2.add(new R(a2, { shrink: 1 }, b2, y2)), _2.onTap(() => {
    let e3 = A.linhThach ?? 0;
    e3 < 5e3 && Nt(a2.scene, U(_2), e3, E);
  }), g2.add(new z(a2, { grow: 1 }));
  let S2 = new z(a2, { dir: `row`, align: `center`, gap: c2(s2 ? 3 : 4) });
  S2.add(new tn(a2, hn.linhThach, c2(s2 ? 20 : 30))), S2.add(new R(a2, {}, { px: l2(s2 ? 12.3 : 18.5), weight: 800, color: V.title }, O(E)));
  let C2 = g2.add(new Hn(a2, c2(s2 ? 178.3 : 261), c2(s2 ? 32.1 : 50.2), { variant: `gold`, offLive: true, text: `${D(`ui.guild.found`)} ·`, px: l2(s2 ? 12.3 : 18.5), ink: F.ink900, tail: S2, gap: c2(s2 ? 4 : 6) }, i2));
  q(t2, () => {
    let e3 = n2.name, t3 = e3.trim().length >= 2 && !Sr(e3);
    f2.invalid = t3;
    let i3 = ve(e3);
    u2.text = `${i3}/16`, u2.style({ color: i3 > 16 ? V.down : V.sub }), p2.text = t3 ? D(`ui.guild.nameError`, { max: 16 }) : ``, p2.parent.shown = t3;
    let a3 = A.linhThach ?? 0;
    x2.text = Fe(a3), x2.style({ color: ot(a3, E) }), C2.set({ busy: r2.found.on, disabled: !(Cr() && Sr(e3)), offLive: true, reason: wr(e3, M.level(9)) });
  }, o2);
}
function Ui(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = k.narrow && !k.short, s2 = k.short, c2 = (e3) => X(a2, e3), l2 = o2 ? 12.4 : s2 ? 12 : 18, u2 = t2.add(new z(a2, { dir: `row`, align: `center`, gap: c2(o2 ? 5 : 9), shrink: 1 }));
  u2.add(new tn(a2, hn.linhThach, c2(o2 ? 18 : s2 ? 22 : 32)));
  let d2 = u2.add(new z(a2, { dir: `row`, align: `center`, gap: c2(o2 ? 3 : 5) }));
  d2.add(new R(a2, {}, { px: Z(o2 ? 11.9 : s2 ? 12 : 15.7), weight: o2 ? 700 : 500, color: V.sub }, D(`ui.money.linhThach`)));
  let f2 = d2.add(new R(a2, {}, { px: Z(l2), weight: 800, color: Q }, ``));
  d2.add(new R(a2, {}, { px: Z(l2), weight: 800, color: V.sub }, `/ ${O(E)}`)), u2.onTap(() => {
    let e3 = A.linhThach ?? 0;
    e3 < 5e3 && Nt(a2.scene, U(u2), e3, E);
  }), t2.add(new z(a2, { grow: 1 }));
  let p2 = t2.add(new W(a2, { shrink: 0 }, { size: s2 ? k.ctl : `lg`, variant: `gold`, text: D(`ui.guild.found`), px: Z(o2 || s2 ? 13 : 19.9), offLive: true, dims: { minW: c2(o2 ? 139 : s2 ? 130 : k.dev === `tablet` ? 150 : 206) } }, i2));
  q(t2, () => {
    let e3 = A.linhThach ?? 0;
    f2.text = Fe(e3), f2.style({ color: ot(e3, E) }), p2.set({ busy: r2.found.on, disabled: !(Cr() && Sr(n2.name)), reason: wr(n2.name, M.level(9)) }), s2 || (p2.lay.h = c2(o2 ? 29 : 41));
  }, (t3) => e2.crash(t3));
}
var Wi = class extends z {
  n;
  right;
  constructor(e2, t2, n2, r2) {
    super(e2, t2), this.n = n2, this.right = r2;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.n.arrange(n2 - this.right - this.n.mw, (r2 - this.n.mh) / 2, this.n.mw, this.n.mh);
  }
}, Gi = { r: B.pill, fill: F.navy800, inset: [[1, `rgba(255,255,255,0.55)`]] };
function Ki(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = k.short, s2 = k.narrow && !o2, c2 = (e3) => X(i2, e3), l2 = Z, u2 = o2 ? 72 : s2 ? 87 : 169, d2 = o2 ? 90 : s2 ? 45.5 : 166.5, f2 = o2 ? Math.round(e2.inner() * 0.42) : k.dev === `tablet` ? Math.round(e2.inner() * 0.4) : c2(383), p2 = t2.add(new ei(i2, s2 ? { h: c2(208), dir: `col`, align: `center`, pad: [c2(d2), 0, 0, 0] } : { w: f2, dir: `col`, align: `center`, gap: c2(o2 ? 8 : 27), pad: [c2(d2), 0, c2(o2 ? 8 : 0), 0] }, `art/guild-found`, { r: s2 ? 0 : 14, zoom: s2 ? 1 : 1.1, lift: s2 ? 0.2 : o2 ? 0.12 : 0.03, tail: 0.28, over: (e3, t3, n3) => {
    let r3 = (d2 + u2 * 0.97) * c2(1) * t3, i3 = u2 * 0.4 * c2(1) * t3;
    e3.save(), e3.translate(n3 / 2, r3), e3.scale(1, 0.2);
    let a3 = e3.createRadialGradient(0, 0, 0, 0, 0, i3);
    a3.addColorStop(0, `rgba(0,0,0,0.383)`), a3.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = a3, e3.beginPath(), e3.arc(0, 0, i3, 0, Math.PI * 2), e3.fill(), e3.restore();
  } }));
  p2.add(Vi(e2, n2, c2(u2), s2 ? `m` : o2 ? `land` : `d`));
  let m2 = p2.add(new z(i2, s2 ? { w: c2(270), grow: 1, dir: `col`, align: `start`, gap: c2(4), pad: [c2(4), c2(28), c2(6), c2(30)] } : { w: o2 ? f2 - 12 : c2(308), dir: `col`, align: `center`, gap: c2(o2 ? 4 : 12), pad: o2 ? [6, 8, 8, 8] : [c2(8), c2(8), c2(24), c2(8)] }));
  if (!s2) {
    let e3 = m2.add(new z(i2, { dir: `row`, align: `center`, gap: c2(10) }));
    e3.add(new R(i2, {}, { px: l2(o2 ? 13 : 21), weight: 800, color: `#ffffff` }, D(`ui.guild.found`))), e3.add(new Gt(i2, {}, D(`ui.guild.found`), [[`pagoda`, D(`ui.guild.foundNote`)]], c2(o2 ? 20 : 28)));
  }
  let h2 = new R(i2, { abs: { x: 0, y: 0 } }, { px: l2(s2 ? 10.8 : o2 ? 11 : 15.7), weight: s2 ? 700 : 500, color: V.sub }, ``), g2 = m2.add(new Wi(i2, { w: s2 ? c2(209) : o2 ? f2 - 30 : c2(293), dir: `row`, align: `center` }, h2, c2(s2 ? 10 : 14))), _2 = g2.add(new dn(i2, { grow: 1 }, { value: n2.name, size: s2 || o2 ? `sm` : `md`, fs: s2 ? `md` : o2 ? `sm` : `lg`, weight: 600, placeholder: D(`ui.guild.namePlaceholder`), maxlength: 32, onInput: (e3) => {
    n2.name = e3;
  }, onEnter: r2 }));
  g2.add(h2), _2.padRight = c2(s2 ? 40 : 54);
  let v2 = m2.add(new J(i2, { maxW: c2(s2 ? 209 : 293) }, { px: l2(s2 ? 10 : 12), weight: 600, color: F.rose200, align: s2 ? `left` : `center` }, ``, 1.25));
  m2.add(new R(i2, {}, { px: l2(s2 ? 11.9 : o2 ? 11 : 17.5), weight: 700, color: `#ffffff` }, D(`ui.guild.previewSub`, { n: ce(1) })));
  let y2 = xr() < 9, b2 = m2.add(new z(i2, { dir: `row`, align: `center`, gap: c2(s2 ? 5 : 8) }));
  b2.add(new ct(i2, c2(s2 ? 13 : o2 ? 14 : 20), y2 ? `cross-mark` : `check-mark`)), b2.add(new J(i2, { shrink: 1, maxW: s2 ? c2(190) : o2 ? f2 - 50 : c2(264) }, { px: l2(s2 ? 11.9 : o2 ? 11 : 16.5), weight: 700, color: y2 ? Fi : `#ffffff`, halo: F.navy900, stroke: 3.5, shadowY: 0, align: s2 ? `left` : `center` }, y2 ? D(`ui.guild.foundHint.lvl`, { realm: M.level(9) }) : D(`ui.guild.req.lvl`, { mark: ``, realm: M.level(9) }).trim(), 1.2)), at(m2), q(m2, () => {
    let e3 = n2.name, t3 = e3.trim().length >= 2 && !Sr(e3);
    _2.invalid = t3;
    let r3 = ve(e3);
    h2.text = `${r3}/16`, h2.style({ color: r3 > 16 ? V.down : V.sub }), v2.text = t3 ? D(`ui.guild.nameError`, { max: 16 }) : ``, v2.shown = t3;
  }, a2);
}
function qi(e2, t2) {
  bt(e2.scene, U(e2), (e3, n2, r2) => {
    e3.add(new z(r2, { pad: [0, 24, 0, 0] })).add(new R(r2, {}, { px: r2.fs(`lg`), weight: 700, color: V.title }, D(`ui.guild.emblemPick`))), e3.add(new Dn(r2, {}, { value: t2.emblem, size: 44 }, (e4) => {
      t2.emblem = e4, ht();
    }));
  }, { width: 340, place: `side` });
}
function Ji(e2) {
  let t2 = e2.root, n2 = k.short, r2 = k.narrow && !n2, i2 = (e3) => X(t2, e3), a2 = ti(e2, D(`ui.guild.recruiting`), r2 ? 12.3 : n2 ? 13 : 20, r2 ? 9.7 : n2 ? 11 : 15, r2 ? { minH: i2(22), pad: [i2(7), 0, i2(3), 0] } : { minH: i2(30), pad: n2 ? [2, 4, 2, 6] : [i2(25), 0, i2(4), 0] }).add(new z(t2, { dir: `row`, align: `center`, gap: i2(r2 ? 9 : 12) }));
  a2.add(new Gt(t2, {}, D(`ui.guild.recruiting`), [[`hand`, D(`ui.guild.applyNote`)]], Math.round(i2(r2 ? 22.4 : n2 ? 22 : 33.8))));
  let o2 = i2(r2 ? 27 : n2 ? 28 : 36.8), s2 = a2.add(new W(t2, {}, { size: k.row, variant: `line`, round: true, icon: `cycle`, tip: D(`ui.guild.refresh`), dims: { w: o2, h: o2 } }, () => P(`guildList`, {})));
  n2 || (s2.lay.w = s2.lay.h = o2);
}
function Yi(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = k.short, o2 = k.narrow && !a2, s2 = (e3) => X(r2, e3), c2 = t2.add(new z(r2, { dir: `col`, align: `stretch`, pad: o2 ? [s2(4), 0, s2(4), 0] : [0, 0, s2(8), 0] }));
  G(c2, () => `${j.guilds.length >= 6}`, () => {
    c2.shown = j.guilds.length >= 6, c2.shown && c2.add(new dn(r2, {}, { value: n2.q, size: `sm`, icon: `magnifying-glass`, placeholder: D(`ui.guild.searchPlaceholder`), maxlength: 16, onInput: (e3) => {
      n2.q = e3;
    } }));
  }, i2);
  let l2 = t2.add(new z(r2, { dir: `col`, align: `stretch`, gap: a2 ? s2(8) : 0 }));
  G(l2, () => JSON.stringify([Tr(n2.q).map((e3) => [e3.id, e3.members, e3.notice]), j.guilds.length, j.guildsLoaded, n2.sent]), () => {
    let e3 = Tr(n2.q);
    if (!j.guildsLoaded) {
      l2.add(new Ot(r2, { grow: 1 }, { rows: 3, avatar: true, retry: () => P(`guildList`, {}) }));
      return;
    }
    if (!j.guilds.length) {
      l2.add(new kt(r2, { grow: 1 }, { icon: `pagoda`, title: D(`ui.guild.none`), hint: D(`ui.guild.noneHint`) }));
      return;
    }
    if (!e3.length) {
      l2.add(new kt(r2, { grow: 1 }, { icon: `magnifying-glass`, title: D(`ui.guild.searchNone`, { q: n2.q.trim() }) }));
      return;
    }
    e3.forEach((e4, t3) => {
      !a2 && t3 && l2.add(new z(r2, { dir: `row`, pad: [0, 0, 0, o2 ? 0 : s2(91.5)] })).add(new L(r2, { grow: 1, h: 1 }, `gb-hair`, { r: 0, fill: `#e3e8f1` })), l2.add(Xi(r2, e4, n2));
    });
  }, i2);
}
function Xi(e2, t2, n2) {
  let r2 = k.short, i2 = k.narrow && !r2, a2 = (t3) => X(e2, t3), o2 = Z, s2 = { px: o2(i2 ? 10.8 : r2 ? 11 : 14.4), weight: 500, color: V.body }, c2 = i2 ? new z(e2, { dir: `row`, align: `center`, gap: a2(9.8), pad: [a2(5), 0, a2(5), a2(3)] }) : r2 ? new L(e2, { dir: `row`, align: `center`, gap: a2(r2 ? 10 : 15), minH: a2(r2 ? 70 : 99), pad: r2 ? [6, 8, 6, 6] : [a2(9), a2(10), a2(9), a2(8)] }, `gb-card`, Li) : new z(e2, { dir: `row`, align: `center`, gap: a2(18), pad: [a2(7), 0, a2(7), 0] });
  c2.add(new Sn(e2, {}, { id: t2.id, emblem: t2.emblem, size: a2(i2 ? 43.3 : r2 ? 52 : 73.5) }));
  let l2 = c2.add(new z(e2, { dir: `col`, align: `stretch`, gap: a2(i2 ? 2 : 6), grow: 1, shrink: 1, w: 0 })), u2 = new R(e2, { shrink: 0 }, { px: o2(i2 ? 12.9 : r2 ? 12 : 18), weight: 800, color: Q }, `${t2.members}/${t2.cap}`), d2 = D(`ui.guild.level`, { n: t2.level ?? 1 }), f2 = t2.leader ? D(`ui.rank.guildMaster`, { name: t2.leader }) : D(`ui.guild.people`, { n: t2.members });
  if (i2) {
    let n3 = l2.add(new z(e2, { dir: `row`, align: `center`, gap: a2(12) })), r3 = n3.add(new z(e2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 }));
    r3.add(new J(e2, {}, { px: o2(11.4), weight: 800, color: Q }, t2.name, 1.2)), r3.add(new z(e2, { dir: `row` })).add(new L(e2, { pad: [a2(0.3), a2(4)] }, `gb-lv-m`, { r: B.pill, fill: `#eceef6` })).add(new R(e2, {}, s2, d2)), r3.add(new J(e2, {}, s2, f2, 1.2)), n3.add(u2), t2.notice && l2.add(new z(e2, { dir: `row` })).add(new L(e2, { dir: `col`, align: `stretch`, pad: [a2(1), a2(7)], shrink: 1 }, `gb-note`, { r: a2(8), fill: `#eef1f6` })).add(new J(e2, {}, { ...s2, color: Q }, t2.notice, 1.2));
  } else {
    l2.lay.gap = a2(9);
    let i3 = l2.add(new z(e2, { dir: `row`, align: `center`, gap: a2(r2 ? 14 : 26) })), p2 = i3.add(new z(e2, { dir: `col`, align: `stretch`, gap: a2(8), grow: 1, shrink: 1, w: 0 })), m2 = p2.add(new z(e2, { dir: `row`, align: `center`, gap: a2(4) }));
    m2.add(new J(e2, { grow: 1, shrink: 1, w: 0 }, { px: o2(r2 ? 12.5 : 17.5), weight: 800, color: Q }, t2.name, 1.15)), m2.add(u2);
    let h2 = p2.add(new z(e2, { dir: `row`, align: `center`, gap: a2(10) }));
    return h2.add(new L(e2, { pad: [a2(2), a2(9)], shrink: 0 }, `gb-lv`, Ii)).add(new R(e2, {}, { ...s2, weight: 600, color: Q }, d2)), h2.add(new R(e2, { shrink: 1 }, s2, f2)), t2.notice && l2.add(new J(e2, {}, { ...s2, px: o2(r2 ? 11 : 14.4), color: Q }, t2.notice, 1.2)), Zi(e2, i3.add(new z(e2, { dir: `row`, align: `center`, justify: `center`, shrink: 0, w: a2(r2 ? 80 : 93.8), pad: [a2(r2 ? 0 : 10), 0, 0, 0] })), t2, n2), c2;
  }
  return Zi(e2, c2.add(new z(e2, { dir: `row`, align: `center`, justify: `center`, shrink: 0, minW: a2(66.1) })), t2, n2), c2;
}
function Zi(e2, t2, n2, r2) {
  let i2 = k.short, a2 = k.narrow && !i2, o2 = (t3) => X(e2, t3), s2 = Z;
  if (n2.members >= n2.cap) t2.add(new R(e2, {}, { px: s2(a2 ? 12.4 : i2 ? 12 : 18.5), weight: 800, color: Pi }, D(`ui.guild.full`)));
  else if (r2.sent.includes(n2.id)) t2.add(new R(e2, {}, { px: s2(a2 ? 11.9 : i2 ? 11 : 15), weight: 700, color: V.up }, D(`ui.guild.applied`)));
  else {
    let c2 = t2.add(new W(e2, {}, { size: k.row, variant: `line`, text: D(`ui.guild.apply`), px: s2(a2 ? 10.8 : i2 ? 12 : 16.4), dims: { minW: o2(a2 ? 66.1 : i2 ? 80 : 93.8), h: o2(a2 ? 25.3 : 37.5) } }, () => {
      P(`guildApply`, { id: n2.id }), r2.sent = [...r2.sent, n2.id];
    }));
    i2 || (c2.lay.h = o2(a2 ? 25.3 : 37.5));
  }
}
var Qi = (e2, t2) => t2 * it() * (k.narrow && !k.short ? 1 : e2.tz) * nt(t2), $i = (e2) => e2 / Ee(), ea = (e2, t2) => {
  for (let n2 of e2.parent?.kids[0]?.kids ?? []) n2 instanceof R && n2.style({ px: t2 });
};
function ta(e2, t2, n2, r2) {
  k.short ? na(e2, t2, r2) : sa(e2, t2, r2);
}
function na(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = k.narrow, o2 = k.short, s2 = a2 && !o2;
  jr(), t2.c.once(`destroy`, lt(3e4, jr)), o2 || (t2.lay.gap = 0);
  let c2 = t2.add(new z(r2, { dir: `col`, align: `stretch` })), l2 = Rn(t2, D(`ui.gtask.title`), `scroll-quill`, F.jade500), u2 = o2 ? 0 : Qi(r2, s2 ? $i(11.8) : 17.5), d2 = s2 || k.dev === `tablet` || k.dev === `laptop`;
  u2 && ea(l2.rows, u2), l2.aside.add(new Gt(r2, {}, D(`ui.gtask.title`), [[`trophy`, D(`ui.gtask.note`, { contrib: ue.contrib, exp: ue.exp })]], o2 ? 22 : 24));
  let f2 = K(s2 ? 19 : 30, r2), p2 = o2 ? {} : { dims: { h: f2, minW: K(s2 ? 47 : 59, r2) }, px: Qi(r2, s2 ? $i(11) : 15) }, m2 = o2 ? {} : { minH: 0, pad: [K(s2 ? 4 : 6, r2), 0] }, h2 = o2 ? 0 : Qi(r2, s2 ? $i(9.7) : 12);
  G(l2.rows, () => JSON.stringify(He(ir()).tv), () => {
    let e3 = He(ir()).tv, t3 = l2.rows.add(new qt(r2, {}, d2 ? 1 : 2));
    e3.keys.forEach((n4, i4) => {
      let a3 = S(n4), s3 = e3.done[i4], c3 = e3.got(i4), l3 = t3.add(new Tt(r2, m2, { icon: Er[n4] ?? `scroll-quill`, title: D(`ui.gtask.k.${n4}`, { n: a3 }) }));
      h2 && l3.title.style({ px: h2 });
      let u3 = l3.title.parent.add(new z(r2, { dir: `row`, align: `center`, gap: 6 })), d3 = u3.add(new vn(r2, { grow: 1 }));
      d3.value = (e3.n[i4] ?? 0) / a3;
      let g3 = u3.add(new z(r2, { dir: `row`, align: `center`, gap: 2 })), _3 = Math.min(e3.n[i4] ?? 0, a3);
      if (g3.add(new R(r2, {}, { px: r2.fs(`xs`), weight: 800, color: ot(_3, a3, false) }, String(_3))), g3.add(new R(r2, {}, { px: r2.fs(`xs`), weight: 600, color: V.sub }, `/${a3}`)), s3 || c3) l3.trail.add(new At(r2, {}, { size: k.row, text: D(c3 ? `ui.gtask.got` : `ui.gtask.claim`), ready: () => !!s3 && !c3, ...p2 }, () => {
        We(), P(`guildTaskClaim`, { i: i4 });
      }));
      else if (Ar[n4]) {
        let e4 = l3.trail.add(new W(r2, {}, { size: k.row, variant: `line`, text: D(`ui.activity.go`), ...p2 }, Ar[n4]));
        o2 || (e4.lay.h = f2);
      }
    });
    let n3 = t3.add(new Tt(r2, o2 ? {} : { ...m2, pad: [K(2, r2), 0] }, { icon: s2 ? void 0 : `present`, title: D(`ui.gtask.bonus`) }));
    h2 && n3.title.style({ px: h2 });
    let i3 = (s2 ? n3 : n3.title.parent).add(new _n(r2, {}, { items: ie }, s2 ? $i(31) : 36));
    s2 && (n3.kids.pop(), n3.kids.splice(1, 0, i3)), gn(i3.cells, 1.5), n3.trail.add(new At(r2, {}, { size: k.row, text: e3.got(3) ? D(`ui.gtask.got`) : e3.all ? D(`ui.gtask.claim`) : D(`ui.gtask.bonusProg`, { n: e3.done.filter(Boolean).length, m: e3.keys.length }), ready: () => e3.all && !e3.got(3) }, () => {
      We(), P(`guildTaskClaim`, { i: 3 });
    }));
  }, i2), G(c2, () => {
    let e3 = Y();
    return `${e3.boss.live}|${e3.boss.today}|${e3.me.rank}`;
  }, () => {
    let e3 = Y(), t3 = _e.timeMs / 6e4, a3 = e3.boss.live ? D(`ui.gboss.liveSub`, { max: _e.maxPlayers, mins: t3 }) : e3.boss.today ? D(`ui.gboss.doneSub`) : D(`ui.gboss.idleSub`, { max: _e.maxPlayers, mins: t3 }), l3 = o2 ? 76 : s2 ? 128 : 206, u3 = o2 ? 58 : s2 ? 92 : 142, d3 = c2.add(new z(r2, { dir: `row`, align: `center`, gap: K(o2 ? 10 : s2 ? 13 : 39, r2), pad: o2 ? [0, 4, 2, 4] : s2 ? [0, 0, 0, K(5, r2)] : [0, 0, K(5, r2), K(25, r2)] })), f3 = d3.add(new Nn(r2)), p3 = `mob/${_e.boss.monster}`;
    Se(p3) ? f3.add(new fn(r2, { w: K(l3, r2), h: K(u3, r2) }, xe(p3), { pos: [0.5, 1] })) : f3.add(new tn(r2, `crowned-skull`, Math.round(u3 * 0.6)));
    let m3 = d3.add(new z(r2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1, w: 0 })), h3 = m3.add(new z(r2, { dir: `row`, align: `center`, gap: K(s2 ? 25 : 34, r2), justify: s2 ? `between` : `start` }));
    h3.add(new J(r2, { shrink: 1 }, { px: Qi(r2, o2 ? 17 : s2 ? $i(17.7) : 28), weight: 800, color: V.title }, M.vault(_e.id), 1.15)), h3.add(new Gt(r2, {}, M.vault(_e.id), [[`crowned-skull`, M.vaultSubtitle(_e.id)], [`person`, D(`ui.gboss.perPerson`)], [`three-friends`, D(`ui.gboss.note`, { max: _e.maxPlayers, mins: t3 })]], o2 ? 22 : s2 ? Math.round(K(21.7, r2)) : 26)), m3.add(new J(r2, { pad: [K(3, r2), 0, 0, 0] }, { px: Qi(r2, o2 ? 11 : s2 ? $i(11) : 14.5), weight: 500, color: V.sub }, a3, 1.3)), la(m3.add(new z(r2, { dir: `row`, align: `center`, justify: s2 ? `center` : `start`, pad: [K(o2 ? 4 : s2 ? 10 : 14, r2), 0, 0, 0] })), e3, n2, i2, o2 ? {} : { dims: { h: K(s2 ? 25 : 37, r2), minW: K(s2 ? 112 : 152, r2) }, px: Qi(r2, s2 ? $i(12.2) : 18), icon: false });
  }, i2);
  let g2 = Rn(t2, D(`ui.gact.title`), `calendar`, F.sky700);
  u2 && (ea(g2.rows, u2), g2.rows.parent.lay.pad = [K(s2 ? 4 : 2, r2), 0, 0, 0]);
  let _2 = g2.rows.add(new Jt(r2, {}, o2 ? { cols: 3, gap: 6 } : s2 ? { cols: 2, gap: K(6, r2), rowGap: K(8, r2) } : k.dev === `tablet` ? { cols: 3, gap: 8 } : { cols: 3, gap: K(9, r2), rowGap: K(10.5, r2) }));
  G(_2, () => JSON.stringify(Fr(Y()).map((e3) => [e3.id, e3.phase, e3.startsAt, e3.endsAt, e3.tag])), () => {
    for (let e3 of Fr(Y())) _2.add(new pa(r2, e3, i2));
  }, i2);
}
var ra = { d: { url: `art/guild-sonmon-act-tam-d`, top: 0.245 }, m: { url: `art/guild-sonmon-act-tam-m`, top: 0.08 } }, ia = { r: 8, fill: `#ffffff`, border: [1, `#dadde6`], drop: [[1, 2, I(0.06)]] }, aa = (e2, t2, n2) => new H(e2, { grow: 1, h: t2, shrink: 1 }, (e3, t3, r2, i2) => {
  let a2 = i2 / 2;
  if (e3.fillStyle = `#dcdeea`, e3.beginPath(), e3.roundRect(0, 0, r2, i2, a2), e3.fill(), e3.fillStyle = `rgba(70,80,120,0.16)`, e3.beginPath(), e3.roundRect(0, 0, r2, i2 * 0.45, [a2, a2, 0, 0]), e3.fill(), n2 > 0) {
    let o2 = e3.createLinearGradient(0, 0, 0, i2);
    o2.addColorStop(0, `#7cc4ff`), o2.addColorStop(1, F.sky500), e3.fillStyle = o2, e3.beginPath(), e3.roundRect(t3, t3, Math.max(i2, (r2 - 2 * t3) * Math.min(1, n2)), i2 - 2 * t3, a2 - t3), e3.fill();
  }
}), oa = class extends z {
  win;
  l;
  rr;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2), this.win = n2, this.l = r2, this.rr = i2;
  }
  arrange(e2, t2, n2, r2) {
    let [i2] = this.parent ? Kn(this.win, this.parent) : [0, 0], a2 = Fn(this.win), o2 = this.win.inner() + a2[1] + a2[3], s2 = this.lay.pad;
    this.lay.pad = [s2?.[0] ?? 0, i2 + e2 + n2 - (o2 - this.rr()), s2?.[2] ?? 0, this.l() - (i2 + e2)], super.arrange(e2, t2, n2, r2);
  }
};
function sa(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = k.narrow;
  jr(), t2.c.once(`destroy`, lt(3e4, jr)), t2.lay.gap = 0;
  let o2 = () => {
    let t3 = Fn(e2);
    return e2.inner() + t3[1] + t3[3];
  }, s2 = t2;
  for (; s2.parent?.parent && s2.parent.parent !== e2.body.content; ) s2 = s2.parent;
  let c2 = s2.parent?.lay.gap ?? 0, l2 = () => Kn(e2, s2)[0] - c2, u2 = a2 ? 372.2 : 728, d2 = a2 ? 150.5 : 205, p2 = a2 ? o2() / Vn(r2, u2) : 1, m2 = (e3) => Vn(r2, e3) * p2, h2 = (e3) => Bn(r2, e3) * p2, g2 = () => a2 ? c2 - m2(1.5) : Fn(e2)[0], _2 = t2.add(new Yn(r2, {}, u2, d2, p2));
  _2.fill = () => _2.L(d2 - (a2 ? 1.5 : 4.5)) - g2(), _2.area = (t3, n3) => {
    let [r3, i3] = _2.parent ? Kn(e2, _2.parent) : [0, 0], s3 = r3 + t3, c3 = i3 + n3;
    if (a2) return [-s3, -g2(), o2(), _2.L(d2)];
    let u3 = l2() + m2(1.5);
    return [u3 - s3, -c3, o2() - u3, _2.L(d2)];
  };
  let v2 = _2.add(new _t(r2, { abs: { x: 0, y: 0 } })), y2 = _2.add(new H(r2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, 0, r3);
    i3.addColorStop(0, `rgba(255,255,255,0)`), i3.addColorStop(0.55, `rgba(255,255,255,0.75)`), i3.addColorStop(1, `#ffffff`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
  })), b2 = ra[a2 ? `m` : `d`], x2 = Se(b2.url), C2 = x2 ? b2.url : `art/guild-sonmon-v4`;
  _2.after = ([e3, t3, n3, r3]) => {
    let i3 = m2(a2 ? 7.2 : 26);
    v2.lay.abs = { x: e3, y: t3 }, v2.lay.w = n3, v2.lay.h = r3, v2.measure(), v2.arrange(e3, t3, n3, r3), y2.lay.abs = { x: e3, y: t3 + r3 - i3 }, y2.lay.w = n3, y2.lay.h = i3 + 1, y2.measure(), y2.arrange(e3, t3 + r3 - i3, n3, i3 + 1), Se(C2) && Ln(v2, xe(C2), n3, r3, n3, [0.5, x2 ? b2.top : 0.14], [n3 / 2, 0], x2 ? 16 / 9 : 1);
  };
  let w2 = _2.layer();
  G(w2, () => {
    let e3 = Y();
    return `${e3.boss.live}|${e3.boss.today}|${e3.me.rank}`;
  }, () => {
    let e3 = Y(), t3 = _e.timeMs / 6e4, o3 = _2.put(new Nn(r2, 1.8), a2 ? 99 : 166, a2 ? 134 : 183, { ax: 0.5, ay: 1, to: w2 }), s3 = `mob/${_e.boss.monster}`;
    Se(s3) ? o3.add(new fn(r2, { w: m2(a2 ? 135 : 175), h: m2(a2 ? 128 : 172) }, xe(s3), { pos: [0.5, 1] })) : o3.add(new tn(r2, `crowned-skull`, m2(a2 ? 80 : 110)));
    let c3 = new z(r2, { dir: `row`, align: `center`, gap: m2(a2 ? 9.7 : 18) }), l3 = c3.add(new R(r2, {}, Un(h2(a2 ? 22.8 : 31.7), a2 ? 22.8 : 31.7, `#ffffff`, 0.22, 900), M.vault(_e.id)));
    l3.measure(), pt(l3, h2(a2 ? 22.8 : 31.7), m2(a2 ? 160 : 400), 0.6), c3.add(new Gt(r2, {}, M.vault(_e.id), [[`crowned-skull`, M.vaultSubtitle(_e.id)], [`person`, D(`ui.gboss.perPerson`)], [`three-friends`, D(`ui.gboss.note`, { max: _e.maxPlayers, mins: t3 })]], Math.round(m2(a2 ? 21.7 : 28)))), _2.put(c3, a2 ? 9.8 : 24, a2 ? 70 : 54, { right: true, ax: 1, ay: 0.5, to: w2 });
    let u3 = e3.boss.live ? D(`ui.gboss.liveShort`, { max: _e.maxPlayers, mins: t3 }) : e3.boss.today ? D(`ui.gboss.doneSub`) : D(`ui.gboss.idleSub`, { max: _e.maxPlayers, mins: t3 }), d3 = new R(r2, {}, Un(h2(a2 ? 10.1 : 15.8), a2 ? 10.1 : 15.8, `#ffffff`, 0.34, 800), u3);
    d3.measure(), pt(d3, h2(a2 ? 10.1 : 15.8), m2(a2 ? 196 : 430), 0.7), d3.boxW / d3.k > m2(a2 ? 196 : 430) + 0.5 && u3.includes(` — `) && (d3.text = u3.replace(` — `, `
`), d3.style({ ...Un(h2(a2 ? 10.1 : 15.8), a2 ? 10.1 : 15.8, `#ffffff`, 0.34, 800), align: `right` })), _2.put(d3, a2 ? 13 : 26, a2 ? 92 : 87, { right: true, ax: 1, ay: 0.5, to: w2 });
    let p3 = new z(r2, { dir: `row`, align: `center` });
    e3.boss.live || !e3.boss.today && f(e3.me.rank) ? la(p3, e3, n2, i2, { dims: { h: m2(a2 ? 40 : 47), minW: m2(a2 ? 150 : 200) }, px: h2(a2 ? 16 : 25.4), icon: false }) : e3.boss.today || p3.add(new L(r2, { dir: `row`, align: `center`, h: m2(a2 ? 22 : 38), pad: [0, m2(a2 ? 10 : 16)] }, `gboss-wait`, Gn(m2(a2 ? 7 : 11)))).add(new R(r2, {}, { px: h2(a2 ? 11.5 : 16), weight: 800, color: V.body }, D(`ui.gboss.wait`))), _2.put(p3, a2 ? 36 : 48, a2 ? 106 : 124.5, { right: true, ax: 1, to: w2 });
  }, i2);
  let ee2 = t2.add(new oa(r2, { dir: `col`, align: `stretch`, gap: 0 }, e2, a2 ? () => m2(5.8) : () => l2() + m2(20), () => m2(a2 ? 3.2 : 13))), T2 = Vt(ee2, D(`ui.gtask.title`), void 0, { px: h2(a2 ? 13.5 : 19), pip: m2(a2 ? 11 : 13.5) });
  T2.lay.minH = m2(a2 ? 30 : 42), a2 && (T2.lay.pad = [0, 0, 0, m2(3.2)]);
  let E2 = T2.add(new z(r2, { dir: `row`, align: `center`, gap: m2(a2 ? 8 : 16) })), te2 = ee2.add(new Jt(r2, {}, a2 ? { cols: 1, gap: 0, rowGap: m2(5) } : { cols: 2, gap: m2(23), rowGap: m2(5) })), ne2 = () => JSON.stringify(He(ir()).tv);
  G(E2, ne2, () => {
    let t3 = He(ir()).tv, n3 = t3.got(3), i3 = t3.all && !n3;
    E2.add(new R(r2, {}, { px: h2(a2 ? 11 : 14.6), weight: 800, color: V.title }, `${D(`ui.gtask.bonus`)} · ${n3 ? D(`ui.gtask.got`) : `${t3.done.filter(Boolean).length}/${t3.keys.length}`}`));
    let o3 = m2(a2 ? 27 : 42), s3 = E2.add(new z(r2, { w: o3, h: o3 })), c3 = false, l3 = i3 ? s3.add(jn(r2, Math.round(o3 * 1.6), F.gold400)) : null;
    l3 && (l3.lay.abs = { x: -o3 * 0.3 - 10, y: -o3 * 0.3 - 10 });
    let u3 = s3.add(new _n(r2, { abs: { x: 0, y: 0 } }, { items: ie }, o3, { exact: true, onclaim: i3 ? () => {
      c3 || (c3 = true, We(), P(`guildTaskClaim`, { i: 3 }));
    } : void 0 }));
    if (gn(u3.cells, 1.5), a2) for (let e3 of u3.cells) e3.tapFloor = false, e3.tapMin = 30;
    if (n3 && u3.c.setAlpha(0.6), l3 && !Ke()) {
      let t4 = e2.scene.tweens.add({ targets: l3.c, alpha: 0.2, duration: 700, yoyo: true, repeat: -1, ease: `Sine.easeInOut` });
      l3.c.once(`destroy`, () => t4.remove());
    }
    let d3 = E2.add(new Gt(r2, {}, D(`ui.gtask.title`), [[`trophy`, D(`ui.gtask.note`, { contrib: ue.contrib, exp: ue.exp })]], Math.round(m2(a2 ? 18 : 26))));
    a2 && (d3.tapFloor = false, d3.tapMin = 30);
  }, i2), G(te2, ne2, () => {
    let e3 = He(ir()).tv;
    e3.keys.forEach((t3, n3) => {
      let i3 = S(t3), o3 = e3.done[n3], s3 = e3.got(n3), c3 = { dir: `row`, align: `center`, gap: m2(a2 ? 13 : 11), h: m2(a2 ? 38 : 44), pad: a2 ? [0, m2(6), 0, m2(9)] : 0 }, l3 = te2.add(a2 ? new L(r2, c3, `gtask-row-m`, ia) : new z(r2, c3));
      l3.add(new ct(r2, m2(a2 ? 25 : 30), Er[t3] ?? `scroll-quill`));
      let u3 = l3.add(new z(r2, { dir: `col`, align: `stretch`, gap: m2(a2 ? 3 : 4), grow: 1, shrink: 1, w: 0 }));
      u3.add(new R(r2, { shrink: 1 }, { px: h2(a2 ? 11 : 13.7), weight: 800, color: V.title }, D(`ui.gtask.k.${t3}`, { n: i3 })));
      let d3 = u3.add(new z(r2, { dir: `row`, align: `center`, gap: m2(a2 ? 8 : 7.5) }));
      d3.add(aa(r2, m2(a2 ? 6.5 : 7.5), (e3.n[n3] ?? 0) / i3));
      let f2 = d3.add(new z(r2, { dir: `row`, align: `center`, gap: 2 })), p3 = Math.min(e3.n[n3] ?? 0, i3), g3 = h2(a2 ? 11.7 : 13.7);
      f2.add(new R(r2, {}, { px: g3, weight: 800, color: ot(p3, i3, false) }, String(p3))), f2.add(new R(r2, {}, { px: g3, weight: 600, color: V.sub }, `/${i3}`));
      let _3 = { h: m2(a2 ? 25 : 33), minW: m2(a2 ? 56 : 60) }, v3 = h2(a2 ? 12.6 : 17), y3 = null;
      if (o3 || s3) y3 = l3.add(new At(r2, {}, { size: k.row, text: D(s3 ? `ui.gtask.got` : `ui.gtask.claim`), ready: () => !!o3 && !s3, dims: _3, px: v3 }, () => {
        We(), P(`guildTaskClaim`, { i: n3 });
      }));
      else if (Ar[t3]) {
        let e4 = l3.add(new W(r2, {}, { size: k.row, variant: `line`, text: D(`ui.activity.go`), dims: _3, px: v3 }, Ar[t3]));
        e4.lay.h = _3.h, y3 = e4;
      }
      y3 && a2 && (y3.tapFloor = false, y3.tapMin = 30);
    });
  }, i2);
  let re2 = a2 ? 4.7 : 18.75, ae2 = a2 ? 4 : 17, oe2 = t2.add(new oa(r2, { dir: `col`, align: `stretch`, gap: m2(a2 ? 3.2 : 7.5), pad: [m2(a2 ? 7 : 9.5), 0, 0, 0] }, e2, () => m2(re2), () => m2(ae2))), se2 = Vt(oe2, D(`ui.gact.title`), void 0, { px: h2(a2 ? 13.5 : 19), pip: m2(a2 ? 11 : 13.5) });
  se2.lay.minH = m2(a2 ? 20 : 30), se2.lay.pad = [0, 0, 0, m2(a2 ? 4.3 : 1.5)];
  let ce2 = a2 ? 2 : 3, le2 = m2(a2 ? 5.4 : 11), de2 = (o2() - m2(re2 + ae2) - (ce2 - 1) * le2) / ce2, fe2 = oe2.add(new Jt(r2, {}, { cols: ce2, gap: le2, rowGap: m2(a2 ? 4.3 : 10.5) }));
  G(fe2, () => JSON.stringify(Fr(Y()).map((e3) => [e3.id, e3.phase, e3.startsAt, e3.endsAt, e3.tag])), () => {
    for (let e3 of Fr(Y())) fe2.add(new ca(r2, e3, de2, m2, h2, a2, i2));
  }, i2);
}
var ca = class extends L {
  cv = null;
  constructor(e2, t2, n2, r2, i2, a2, o2) {
    let s2 = r2(1.3);
    super(e2, { dir: `col`, h: r2(a2 ? 82 : 107), pad: s2 }, `gcal-art-${a2 ? `m` : `d`}`, { r: r2(a2 ? 7 : 9), fill: `#ffffff`, drop: [[1, 3, I(0.14)]] }), Se(t2.art) && (this.cv = this.add(new _t(e2, { abs: { x: s2, y: s2 } }, xe(t2.art), { focus: [0.5, 0.45], r: r2(a2 ? 6 : 8) })));
    let c2 = r2(a2 ? 27 : 41), l2 = r2(a2 ? 4 : 8);
    this.add(new L(e2, { abs: { x: l2, y: l2 }, w: c2, h: c2, dir: `row`, align: `center`, justify: `center` }, `gcal-seal-${a2 ? `m` : `d`}`, { r: 999, border: [r2(a2 ? 1.6 : 2.4), `#ffffff`], fill: [[0, `#ffd968`], [1, `#f4b62c`]], drop: [[1, 1, `rgba(20,30,60,0.3)`]] })).add(new tn(e2, t2.glyph, Math.round(c2 * 0.7)));
    let u2 = r2(a2 ? 4 : 6), d2 = this.add(new L(e2, { abs: { r: u2, y: u2 }, dir: `row`, align: `center`, h: r2(a2 ? 13 : 20), pad: [0, r2(a2 ? 6 : 10)] }, `gcal-chip3`, da)), f2 = d2.add(new R(e2, {}, { px: i2(a2 ? 8.5 : 11.5), weight: 700, color: V.body }, ``)), p2 = r2(a2 ? 9.7 : 16), m2 = n2 - p2 - r2(a2 ? 6 : 8), h2 = this.add(new z(e2, { abs: { x: p2, b: r2(a2 ? 3.5 : 9.5) }, dir: `col`, align: `start`, gap: 0 })), g2 = h2.add(new R(e2, {}, Un(i2(a2 ? 12.6 : 19), a2 ? 12.6 : 19, `#ffffff`, 0.24, 900), t2.name));
    g2.measure(), pt(g2, i2(a2 ? 12.6 : 19), m2, 0.6);
    let _2 = i2(a2 ? 9.5 : 13.7), v2 = Un(_2, a2 ? 9.5 : 13.7, `#ffffff`, 0.32, 800), y2 = h2.add(new z(e2, { dir: `row`, align: `end`, gap: r2(3) })), b2 = y2.add(new R(e2, {}, v2, ``)), x2 = y2.add(new R(e2, {}, v2, ``)), S2 = (e3) => {
      let t3 = e3.indexOf(` (`);
      b2.text = t3 < 0 ? e3 : e3.slice(0, t3), x2.text = t3 < 0 ? `` : e3.slice(t3 + 1), x2.shown = t3 >= 0, y2.lay.dir = `row`, y2.lay.align = `end`, x2.style({ px: _2 }), b2.measure(), x2.measure();
      let n3 = () => b2.mw + (x2.shown ? r2(3) + x2.mw : 0);
      n3() > m2 && (x2.style({ px: _2 * 0.73 }), x2.measure()), n3() > m2 && (y2.lay.dir = `col`, y2.lay.align = `start`);
    }, C2 = ``;
    q(this, () => {
      N.now;
      let e3 = Pr(t2), n3 = e3.live ? t2.startsAt && t2.endsAt ? `${Ce(t2.startsAt)} – ${Ce(t2.endsAt)}` : t2.idle : e3.text;
      n3 !== C2 && (C2 = n3, S2(n3)), d2.shown = e3.live || !!t2.tag, f2.text = e3.live ? e3.text : t2.tag ?? ``, f2.style({ color: e3.live ? `#ffffff` : V.body }), d2.setSkin(e3.live ? `gcal-live3` : `gcal-chip3`, e3.live ? ua : da);
    }, o2), this.onTap(() => {
      t2.id === `tranMon` ? t2.go?.() : Oe(t2.id);
    });
  }
  arrange(e2, t2, n2, r2) {
    if (this.cv) {
      let e3 = this.cv.lay.abs.x;
      this.cv.lay.w = n2 - 2 * e3, this.cv.lay.h = r2 - 2 * e3, this.cv.measure();
    }
    super.arrange(e2, t2, n2, r2);
  }
};
function la(e2, t2, n2, r2, i2 = {}) {
  let a2 = e2.root;
  if (t2.boss.live || !t2.boss.today && f(t2.me.rank)) {
    let o2 = e2.add(new W(a2, {}, { size: k.short ? k.ctl : k.row, variant: i2.variant ?? `gold`, icon: i2.icon === false ? void 0 : t2.boss.live ? `crossed-swords` : `crowned-skull`, text: t2.boss.live ? D(`ui.gboss.join`) : D(`ui.gboss.openShort`), dims: i2.dims, px: i2.px }, () => n2.boss.run(() => P(`guildBoss`, {}), t2.boss.live ? {} : { until: () => !!j.guild?.boss.live })));
    q(o2, () => {
      o2.set({ busy: n2.boss.on }), i2.dims?.h && (o2.lay.h = i2.dims.h);
    }, r2);
  } else e2.add(new St(a2, {}, { text: t2.boss.today ? D(`ui.gboss.done`) : D(`ui.gboss.wait`), tone: `muted` }));
}
var ua = { r: 6, fill: F.rose600, drop: [[1, 2, I(0.2)]] }, da = { r: 6, fill: `#ffffff`, drop: [[1, 2, I(0.2)]] }, fa = { r: 8, fill: `#ffffff`, border: [1, `#97a1b3`], drop: [[1, 3, I(0.06)]] }, pa = class extends L {
  pic;
  cv = null;
  constructor(e2, t2, n2) {
    let r2 = k.narrow, i2 = k.short, a2 = r2 && !i2, o2 = (t3) => K(t3, e2);
    super(e2, { dir: `col`, align: `stretch`, gap: 0, pad: 1 }, `gcal-card3`, fa), this.pic = this.add(new z(e2, { h: i2 ? 54 : a2 ? o2(60) : k.dev === `tablet` ? 96 : o2(85.5) })), Se(t2.art) && (this.cv = this.pic.add(new _t(e2, { abs: { x: 0, y: 0 } }, xe(t2.art), { focus: [0.5, 0.45], r: 7, flat: `bottom` })));
    let s2 = i2 ? 22 : o2(a2 ? 19 : 37), c2 = o2(a2 || i2 ? 3.6 : 6);
    this.pic.add(new L(e2, { abs: { x: c2, y: c2 }, w: s2, h: s2, dir: `row`, align: `center`, justify: `center` }, `cal-seal`, { r: 999, border: [a2 || i2 ? 1.5 : 2, `#ffffff`], radial: { cx: 0.5, cy: 0.32, stops: [[0, F.gold100], [0.75, F.gold400], [1, F.gold400]] }, drop: [[1, 0, `rgba(20,30,60,0.3)`]] })).add(new tn(e2, t2.glyph, Math.round(s2 * 0.72)));
    let l2 = o2(a2 ? 3.5 : 5), u2 = this.pic.add(new L(e2, { abs: { r: l2, y: l2 }, dir: `row`, align: `center`, h: i2 ? void 0 : o2(a2 ? 12 : 20), pad: a2 ? [0, o2(6)] : [0, o2(10)] }, `gcal-chip3`, da)), d2 = u2.add(new R(e2, {}, { px: i2 ? e2.fs(`xs`) : Qi(e2, a2 ? $i(8) : 11.5), weight: 700, color: V.body }, ``)), f2 = this.add(new z(e2, { dir: `col`, align: `stretch`, gap: 0, pad: i2 ? [3, 6, 4, 6] : a2 ? [o2(3), o2(10), o2(4), o2(10)] : [o2(6), o2(8), o2(7), o2(8)] }));
    f2.add(new J(e2, {}, { px: i2 ? e2.fs(`sm`) : Qi(e2, a2 ? $i(10.1) : 15), weight: 800, color: V.title, align: a2 ? `left` : `center` }, t2.name, 1.2));
    let p2 = f2.add(new J(e2, {}, { px: i2 ? e2.fs(`xs`) : Qi(e2, a2 ? $i(8.7) : 12.5), weight: 500, color: V.sub, align: a2 ? `left` : `center` }, ``, 1.25));
    q(this, () => {
      N.now;
      let e3 = Pr(t2), n3 = e3.live ? t2.startsAt && t2.endsAt ? `${Ce(t2.startsAt)} – ${Ce(t2.endsAt)}` : t2.idle : e3.text;
      n3 !== p2.text && (p2.text = n3), u2.shown = e3.live || !!t2.tag, d2.text = e3.live ? e3.text : t2.tag ?? ``, d2.style({ color: e3.live ? `#ffffff` : V.body }), u2.setSkin(e3.live ? `gcal-live3` : `gcal-chip3`, e3.live ? ua : da);
    }, n2), this.onTap(() => {
      t2.id === `tranMon` ? t2.go?.() : Oe(t2.id);
    });
  }
  arrange(e2, t2, n2, r2) {
    this.cv && (this.cv.lay.w = n2 - 2, this.cv.lay.h = this.pic.lay.h, this.cv.measure()), super.arrange(e2, t2, n2, r2);
  }
};
function ma(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = t2.add(new Wt(i2, {}, `row`, [1, 1], 8)), s2 = () => new z(i2, { dir: `col`, align: `stretch`, gap: 10 }), c2 = o2.add(s2()), l2 = o2.add(s2());
  for (let t3 of [c2, l2]) e2.body.hold(t3);
  let u2 = Y, d2 = Rn(c2, D(`ui.guild.notice`), `scroll-unfurled`, F.gold500), f2 = d2.aside, p2 = d2.rows;
  p2.lay.gap = 6, G(p2, () => `${n2.editing}|${u2().notice}|${JSON.stringify(mr(u2()))}|${v.notice(u2().me.rank)}`, () => {
    if (f2.clear(), v.notice(u2().me.rank) && !n2.editing && f2.add(new W(i2, {}, { size: k.row, variant: `line`, icon: `feather`, tip: D(`ui.guild.noticeEdit`) }, () => {
      n2.notice = u2().notice ?? ``, n2.editing = true;
    })), n2.editing) {
      let e4 = () => {
        P(`guildNotice`, { text: n2.notice }), n2.editing = false;
      }, t4 = p2.add(new dn(i2, {}, { value: n2.notice, size: `sm`, maxlength: 120, onInput: (e5) => {
        n2.notice = e5;
      }, onEnter: e4 })), r4 = p2.add(new z(i2, { dir: `row`, gap: 4 }));
      r4.lay.justify = `end`, r4.add(new W(i2, {}, { size: k.ctl, variant: `line`, icon: `hand`, text: D(`ui.kit.cancel`) }, () => {
        n2.editing = false;
      })), r4.add(new W(i2, {}, { size: k.ctl, variant: `gold`, icon: `feather`, text: D(`ui.guild.save`) }, e4)), t4.focus();
      return;
    }
    let e3 = mr(u2()), t3 = p2.add(new z(i2, { dir: `row`, align: `start`, gap: 8 }));
    e3 && t3.add(new z(i2, { pad: [2, 0, 0, 0] })).add(new yt(i2, {}, { name: e3.name, sect: e3.sect, gender: e3.gender, realm: e3.realm, size: 34, ring: `realm` }));
    let r3 = t3.add(new z(i2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, w: 0 }));
    e3 && r3.add(new R(i2, { shrink: 1 }, { px: i2.fs(`xs`), weight: 500, color: V.body }, `${D(`ui.guildRank.0`)} · ${e3.name}`)), r3.add(new L(i2, { dir: `col`, align: `stretch`, pad: [7, 11], minH: 34 }, `g-bub`, { ...et.card, r: B.xl })).add(new J(i2, {}, { px: i2.fs(`md`), weight: 500, color: u2().notice ? V.body : V.sub }, u2().notice || D(`ui.guild.noticeNone`), 1.4));
  }, a2);
  let m2 = Rn(c2, D(`ui.guild.buff`, { n: u2().level }), `sparkles`, F.jade500);
  m2.rows.lay.gap = 6;
  for (let e3 of cr(u2().level)) {
    let t3 = m2.rows.add(new z(i2, { dir: `row`, align: `center`, gap: 6 }));
    t3.add(new tn(i2, `sparkles`, 16)), t3.add(new R(i2, { shrink: 1 }, { px: i2.fs(`md`), weight: 500, color: V.title }, e3.now)), e3.next && (t3.add(new z(i2, { grow: 1 })), t3.add(new R(i2, {}, { px: i2.fs(`xs`), weight: 700, color: V.up }, `▲ ${e3.next}`)));
  }
  m2.rows.add(new J(i2, {}, { px: i2.fs(`xs`), weight: 500, color: V.sub }, u2().level < 10 ? D(`ui.guild.buffNext`, { n: u2().level + 1 }) : D(`ui.guild.buffNoteFull`, { n: ce(u2().level) })));
  let g2 = Rn(l2, D(`ui.guild.donate`), `open-treasure-chest`, F.gold500), _2 = u2().me.donateCap;
  g2.aside.add(new Gt(i2, {}, D(`ui.guild.donate`), [[`gems`, D(`ui.guild.donateNote`, { contrib: de.contrib, exp: O(de.exp), boss: 40, cap: O(_2), bossCap: 5 })], [`tien-ngoc`, D(`ui.guild.donateNgocNote`, { cost: pe.cost, contrib: pe.contrib, exp: O(pe.exp) })]]));
  let y2 = g2.rows.add(new Tt(i2, {}, { icon: `gems`, iconSize: 22, title: ` ` }));
  y2.title.style({ px: i2.fs(`md`) });
  let b2 = y2.title.parent, x2 = b2.add(new vn(i2, {})), S2 = b2.add(new R(i2, { shrink: 1 }, { px: i2.fs(`xs`), weight: 500, color: V.sub })), C2 = y2.trail.add(new W(i2, {}, { size: k.row, variant: `gold`, text: D(`ui.guild.donateGo`) }, () => {
    let e3 = u2(), t3 = lr(e3), n3 = A.linhThach ?? 0;
    if (t3.length && !t3.some(ur) && e3.me.ngocToday) {
      Nt(i2.scene, U(C2), n3, Math.min(...t3));
      return;
    }
    va(C2, fr(e3), r2);
  }));
  q(y2, () => {
    let e3 = u2(), t3 = A.linhThach ?? 0, n3 = e3.me.donateCap, i3 = lr(e3), a3 = !i3.some(ur) && e3.me.ngocToday;
    y2.title.text = D(`ui.guild.donateHave`, { n: O(t3) }), x2.value = e3.me.donated / Math.max(1, n3), S2.text = `${D(`ui.guild.donateToday`, { n: Ie(e3.me.donated), cap: Ie(n3) })}${e3.me.ngocToday ? ` · ${D(`ui.guild.donateNgocDone`)}` : ``}`;
    let o3 = i3.length ? D(`ui.why.need`, { item: D(`ui.money.linhThach`), n: O(Math.min(...i3)), have: O(t3) }) : D(`ui.guild.donateNgocDone`);
    C2.set({ busy: r2.donate.on, disabled: a3 && !i3.length, reason: o3 });
  }, a2), jr(), t2.c.once(`destroy`, lt(3e4, jr));
  let w2 = Rn(l2, D(`ui.guild.today`), `calendar`, F.jade500);
  if (G(w2.rows, () => {
    let e3 = u2(), t3 = He(ir()).tv, n3 = ga(e3);
    return JSON.stringify([t3.done, t3.ready, e3.boss.live, e3.boss.today, e3.me.rank, n3?.id, n3?.phase, n3?.startsAt, n3?.endsAt, _a(e3).map((e4) => [e4.enemyId, e4.kills, e4.deaths])]);
  }, () => ha(w2, n2, r2, a2), a2), u2().level >= 10) {
    let e3 = Rn(l2, D(`ui.guild.halls`), `pagoda`, F.sky700);
    for (let t3 of le) {
      let n3 = h(u2().exp, t3.id), r3 = e3.rows.add(new Tt(i2, {}, { icon: sr[t3.id], iconSize: 20, title: D(`ui.guild.hall.${t3.id}`), sub: D(`ui.guild.hallDesc.${t3.id}`), muted: !n3 }));
      n3 ? r3.trail.add(new St(i2, {}, { text: D(`ui.guild.hallBuilt`), tone: `success`, icon: `check-mark` })) : r3.trail.add(new R(i2, {}, { px: i2.fs(`xs`), weight: 500, color: V.sub }, D(`ui.guild.hallAt`, { n: O(t3.exp) })));
    }
  }
}
function ha(e2, t2, n2, r2) {
  let i2 = e2.rows.root, a2 = Y(), o2 = He(ir()).tv, s2 = e2.rows.add(new Tt(i2, {}, { icon: `scroll-quill`, title: D(`ui.gtask.title`), value: `${o2.done.filter(Boolean).length}/${o2.keys.length}`, chevron: true }, () => {
    t2.tab = `act`;
  }));
  o2.ready && s2.trail.add(new st(i2)), la(e2.rows.add(new Tt(i2, {}, { icon: `crowned-skull`, title: M.vault(_e.id) })).trail, a2, n2, r2);
  let c2 = ga(a2);
  if (c2) {
    let t3 = e2.rows.add(new Tt(i2, {}, { icon: c2.glyph, title: c2.name, sub: ` `, chevron: true }, () => {
      c2.id === `tranMon` ? c2.go?.() : Oe(c2.id);
    }));
    q(t3.sub, () => {
      N.now;
      let e3 = Pr(c2);
      t3.sub.text = e3.text, t3.sub.style({ color: e3.live ? V.down : V.sub, weight: e3.live ? 700 : 400 });
    }, r2);
  }
  for (let n3 of _a(a2)) e2.rows.add(new Tt(i2, {}, { icon: `crossed-swords`, title: n3.attacker ? D(`ui.guild.warDeclared`, { name: n3.enemy }) : D(`ui.guild.warIncoming`, { name: n3.enemy }), value: `${n3.kills} – ${n3.deaths}`, chevron: true }, () => {
    t2.tab = `war`;
  }));
}
function ga(e2) {
  let t2 = Fr(e2);
  return t2.find((e3) => Pr(e3).live || !!e3.tag) ?? t2.filter((e3) => (e3.startsAt ?? 0) > N.now).sort((e3, t3) => e3.startsAt - t3.startsAt)[0] ?? t2[0];
}
var _a = (e2) => e2.wars.filter((e3) => e3.startsAt <= N.sec);
function va(e2, t2, n2) {
  let r2 = j.guild;
  if (!r2) return;
  let i2 = lr(r2), a2 = t2 === 3, o2 = dr(), s2 = A.linhThach ?? 0, c2 = r2.me.donateCap, l2 = k.narrow, u2 = a2 ? pe.cost : i2[t2] ?? 0, d2 = a2 ? Ue.wallet[o2] : s2, f2 = d2 < u2;
  bt(e2.scene, U(e2), (p2, m2, h2) => {
    let g2 = xt(e2.scene, 400) - 28;
    p2.lay.gap = 10, en(p2, h2, g2, { icon: a2 ? `tien-ngoc` : `gems` }, D(`ui.guild.donate`));
    let _2 = p2.add(new z(h2, { dir: `row`, align: `center`, gap: 8 })), v2 = _2.add(new z(h2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, w: 0 }));
    v2.add(Yt(h2, g2 - 32, D(`ui.guild.donateHave`, { n: O(s2) }), V.title, { weight: 800, px: h2.fs(`lg`) })), v2.add(Yt(h2, g2 - 32, D(`ui.guild.donateToday`, { n: Ie(r2.me.donated), cap: Ie(c2) }), V.sub)), _2.add(new Gt(h2, {}, D(`ui.guild.donate`), [[`gems`, D(`ui.guild.donateNote`, { contrib: de.contrib, exp: O(de.exp), boss: 40, cap: O(c2), bossCap: 5 })], [`tien-ngoc`, D(`ui.guild.donateNgocNote`, { cost: pe.cost, contrib: pe.contrib, exp: O(pe.exp) })]], 28));
    let y2 = p2.add(new z(h2, { dir: l2 ? `col` : `row`, align: `stretch`, gap: l2 ? 7 : 8 })), b2 = (e3, t3, n3, r3, i3) => y2.add(new W(h2, l2 ? {} : { grow: 1, w: 0 }, { variant: r3 ? `grey` : `line`, selected: n3, disabled: r3, offLive: true, reason: D(`ui.why.need`, { item: D(`ui.money.linhThach`), n: t3, have: O(s2) }), icon: e3, text: t3, dims: { h: l2 ? 40 : 38, pad: [0, 8] }, px: h2.fs(l2 ? `x2` : `lg`) }, i3));
    i2.forEach((r3, a3) => b2(hn.linhThach, a3 === i2.length - 1 && r3 === s2 ? D(`ui.guild.donateAll`) : O(r3), t2 === a3, !ur(r3), () => {
      a3 !== t2 && (ht(), va(e2, a3, n2));
    })), i2.length || b2(hn.linhThach, D(`ui.guild.donateNgocDone`), false, true, () => {
    }), r2.me.ngocToday || b2(`tien-ngoc`, O(pe.cost), a2, false, () => {
      a2 || (ht(), va(e2, 3, n2));
    });
    let x2 = a2 ? { contrib: pe.contrib, exp: pe.exp } : se(r2.me.donated, r2.me.donated + u2, c2), S2 = p2.add(new z(h2, { dir: l2 ? `col` : `row`, align: l2 ? `stretch` : `center`, gap: l2 ? 4 : 18, pad: [2, 0, 0, 2] })), C2 = (e3, t3, n3) => {
      let r3 = S2.add(new z(h2, { dir: `row`, align: `center`, gap: 8 }));
      r3.add(new tn(h2, e3, l2 ? 34 : 30));
      let i3 = /^([+\-]?[\d.,]+)\s*(.*)$/.exec(t3);
      r3.add(new R(h2, { shrink: 0 }, { px: h2.fs(l2 ? `lg` : `md`), weight: 800, color: n3 }, i3 ? i3[1] : t3)), i3?.[2] && r3.add(new R(h2, { shrink: 1 }, { px: h2.fs(l2 ? `lg` : `md`), weight: l2 ? 800 : 500, color: i3 ? V.body : n3 }, i3[2]));
    };
    if (C2(`trophy`, D(`ui.tongVan.contrib`, { n: O(x2.contrib) }), V.value), C2(`pagoda`, D(`ui.contest.tierExp`, { n: O(x2.exp) }), V.up), p2.add(new z(h2, { h: 1 })).add(new L(h2, { w: g2, h: 1 }, `gi-give-rule`, { r: 0, fill: `#e4e8f0` })), m2.lay.dir = l2 ? `col` : `row`, m2.lay.align = l2 ? `stretch` : `end`, m2.lay.justify = `between`, m2.lay.gap = l2 ? 7 : 10, f2) {
      let e3 = m2.add(new z(h2, { dir: `col`, align: l2 ? `stretch` : `start`, gap: 6 }));
      e3.add(new z(h2, { dir: `row`, justify: l2 ? `center` : `start` })).add(new R(h2, {}, { px: h2.fs(`lg`), weight: 800, color: V.down }, `${mn(a2 ? o2 : `linhThach`)} ${O(d2)}`));
      let t3 = e3.add(new W(h2, {}, { variant: `line`, size: `md`, text: `${D(a2 ? `ui.liveops.topup` : `ui.kit.goFind`)} ›`, dims: { h: l2 ? 38 : 36, pad: [0, 16] } }, () => {
        a2 ? (ht(), ke(`topup`, true)) : Nt(h2.scene, U(t3), d2, u2);
      }));
    } else l2 || m2.add(new z(h2, { grow: 1 }));
    let w2 = l2 ? `${D(`ui.guild.donateGo`)} ${O(u2)}` : `${O(u2)} ${D(`ui.guild.donateGo`)}`;
    m2.add(new W(h2, l2 ? {} : { minW: g2 * 0.44 }, { variant: `gold`, size: `lg`, icon: a2 ? `tien-ngoc` : hn.linhThach, text: w2, dims: { h: l2 ? 46 : 48, pad: [0, 18] }, disabled: f2, offLive: true, reason: D(`ui.why.need`, { item: mn(a2 ? o2 : `linhThach`), n: O(u2), have: O(d2) }) }, () => {
      pr(r2, t2, (e3, t3) => n2.donate.run(e3, t3)), ht();
    })).label.style({ px: h2.fs(l2 ? `x2` : `xl`) });
  }, { width: 400, cloud: false });
}
var $ = () => !k.short, ya = () => k.narrow && !k.short;
function ba(e2, t2) {
  let n2 = e2.root, r2 = ya(), i2 = (e3) => X(n2, e3), a2 = e2.add(new z(n2, { dir: `col`, align: `stretch` })), o2 = ti(a2, t2, r2 ? 12 : 20.5, r2 ? 9.7 : 15, { minH: i2(30), pad: [0, 0, 0, i2(+!!r2)] });
  return o2.kids[1].lay.shrink = 0, r2 && (o2.lay.gap = i2(4)), { head: o2, aside: o2.add(new z(n2, { dir: `row`, align: `center`, gap: i2(r2 ? 2.5 : 10), shrink: 1 })), rows: a2.add(new z(n2, { dir: `col`, align: `stretch` })) };
}
var xa = { r: B.sm, fill: [[0, `#ffe58a`], [1, `#f6c13a`]], drop: [[1, 0, I(0.16)]] }, Sa = { r: B.sm, fill: [[0, `#4f8fe0`], [1, `#2f6cc4`]], drop: [[1, 0, I(0.16)]] }, Ca = { r: B.sm, fill: [[0, `#f2f8ff`], [1, `#dcebfb`]], drop: [[1, 0, I(0.12)]] }, wa = (e2) => e2 === 0 ? [`g-role0`, xa] : e2 <= 3 ? [`g-role1`, Sa] : [`g-role4`, Ca], Ta = class extends R {
  base;
  constructor(e2, t2, n2, r2) {
    super(e2, t2, n2, r2), this.base = n2.px;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = Math.max(this.base * 0.7, Math.min(this.base, this.fontPx * (n2 - 0.5) / Math.max(1, this.mw)));
    Math.abs(i2 - this.fontPx) > 0.2 && (this.mw > n2 + 0.5 || this.fontPx < this.base) && (this.style({ px: i2 }), this.measure()), super.arrange(e2, t2, n2, r2);
  }
}, Ea = (e2, t2) => new L(e2, { w: t2, h: t2, shrink: 0 }, `g-on`, { r: B.pill, fill: F.jade500 }), Da = class extends z {
  art;
  fd;
  win;
  nav;
  top;
  H;
  fade;
  constructor(e2, t2, n2, r2, i2, a2, o2, s2 = [0.5, 0.5]) {
    super(e2, { h: Math.max(0, i2 + r2) }), this.win = t2, this.nav = n2, this.top = r2, this.H = i2, this.fade = a2, this.art = this.add(new _t(e2, { abs: { x: 0, y: 0 } }, o2, { focus: s2 })), this.fd = this.add(new H(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
      let i3 = e3.createLinearGradient(0, 0, 0, r3);
      i3.addColorStop(0, `rgba(255,255,255,0)`), i3.addColorStop(1, `#ffffff`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
    })), this.fd.shown = a2 > 0;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let [i2] = Kn(this.win, this), a2 = Fn(this.win), o2 = this.win.inner() + a2[1] + a2[3], s2 = this.nav ? Kn(this.win, this.nav)[0] + this.nav.w : 0, c2 = s2 - i2, l2 = o2 - s2;
    this.art.lay.abs = { x: c2, y: this.top }, this.art.lay.w = l2, this.art.lay.h = this.H, this.art.measure(), this.art.arrange(c2, this.top, l2, this.H);
    let u2 = this.top + this.H - this.fade;
    this.fd.lay.abs = { x: c2, y: u2 }, this.fd.lay.w = l2, this.fd.lay.h = this.fade + 1, this.fd.measure(), this.fd.arrange(c2, u2, l2, this.fade + 1);
  }
};
function Oa(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = Y, s2 = (e3) => X(i2, e3), c2 = ya();
  if ($()) {
    let n3 = t2;
    for (; n3.parent?.parent && n3.parent.parent !== e2.body.content; ) n3 = n3.parent;
    let r3 = n3.parent, a3 = r3 ? r3.kids[r3.kids.indexOf(n3) - 1] ?? null : null;
    t2.lay.gap = 0;
    let o3 = c2 ? s2(5) - (r3?.lay.gap ?? 0) : -Fn(e2)[0];
    t2.add(new Da(i2, e2, c2 ? null : a3, o3, s2(c2 ? 70.4 : 143.25), c2 ? 0 : s2(10), Se(`art/win-guild`) ? xe(`art/win-guild`) : ``));
  }
  if (v.invite(o2().me.rank)) {
    let e3 = t2.add(new z(i2, { dir: `col`, align: `stretch`, pad: $() ? [s2(c2 ? 4 : 6), 0, s2(c2 ? 6 : 12), 0] : 0 }));
    G(e3, () => JSON.stringify(o2().applicants), () => {
      if (e3.shown = o2().applicants.length > 0, !e3.shown) return;
      let t3 = $() ? { rows: ba(e3, D(`ui.guild.applicants`, { n: o2().applicants.length })).rows } : e3.add(new Et(i2, {}, { label: D(`ui.guild.applicants`, { n: o2().applicants.length }), icon: `hand`, tone: F.gold500, flush: true }));
      for (let e4 of o2().applicants) {
        let o3 = t3.rows.add(new Tt(i2, $() ? { minH: s2(c2 ? 44 : 40.5), pad: [0, 0, 0, s2(c2 ? 0 : 2)] } : { minH: 0, pad: [4, 6] }, { title: e4 }, () => kn(o3, e4)));
        if ($()) {
          o3.title.style({ px: Z(c2 ? 11.4 : 18.5), weight: 800 });
          let t4 = o3.add(new yt(i2, { shrink: 0 }, { name: e4, size: s2(c2 ? 28.5 : 41) }));
          o3.kids.splice(o3.kids.indexOf(t4), 1), o3.kids.unshift(t4);
        }
        o3.trail.lay.gap = $() ? s2(12) : o3.trail.lay.gap;
        let l3 = (t4) => {
          r2.decide.run(() => P(`guildDecide`, { name: e4, accept: t4 }), { until: () => !j.guild?.applicants.includes(e4) }) && (n2.waitName = e4);
        }, u2 = o3.trail.add(new W(i2, {}, { size: k.row, variant: $() ? `gold` : `soft`, ...$() && !c2 && { icon: `feather` }, text: D(`ui.guild.accept`), ...$() && { px: Z(c2 ? 12 : 16.4), dims: { minW: s2(c2 ? 64 : 108) } } }, () => l3(true))), d2 = o3.trail.add(new W(i2, {}, { size: k.row, variant: $() ? `line` : `soft`, tip: D(`ui.guild.decline`), ...$() && { dims: { w: s2(c2 ? 32 : 37.5) } } }, () => l3(false)));
        d2.add(gt(i2, $() ? s2(c2 ? 12 : 14) : void 0)), $() && (d2.lay.h = s2(c2 ? 32 : 33.8), d2.lay.w = s2(c2 ? 32 : 37.5)), q(u2, () => {
          u2.set({ busy: r2.decide.on && n2.waitName === e4 }), $() && (u2.lay.h = s2(c2 ? 32 : 33));
        }, a2);
      }
    }, a2);
  }
  let l2 = t2.add(new z(i2, { dir: `col`, align: `stretch`, pad: $() && !v.invite(o2().me.rank) ? [s2(c2 ? 4 : 6), 0, 0, 0] : 0 }));
  G(l2, () => JSON.stringify([o2().members, o2().me.rank, o2().exp, yr(), vr(), o2().auto]), () => Aa(l2), a2);
}
var ka = () => k.dev === `tablet` && innerWidth < innerHeight;
function Aa(e2) {
  let t2 = e2.root, n2 = Y(), r2 = k.short, i2 = ya(), a2 = (e3) => X(t2, e3), o2 = h(n2.exp, `tran`), s2 = (e3) => o2 && e3.online && e3.name !== A.name, c2 = [[`three-friends`, D(`ui.guild.membersNote`)], [`hand`, D(`ui.guild.applyNote`)]], l2 = $() ? ba(e2, D(`ui.guild.tab.members`, { n: n2.members.length })) : e2.add(new Et(t2, {}, { label: D(`ui.guild.tab.members`, { n: n2.members.length }), icon: `three-friends`, tone: F.sky700, flush: true, aside: true }));
  if ($()) {
    let e3 = l2, r3 = e3.head.kids[2];
    r3 && (r3.lay.grow = 1, r3.lay.minW = i2 ? 0 : a2(18), r3.lay.shrink = 1, (i2 || ka()) && (r3.shown = false));
    let o3 = n2.members.filter((e4) => e4.online).length, s3 = e3.aside.add(new z(t2, { dir: `row`, align: `center`, gap: a2(i2 ? 3 : 6), shrink: 1 }));
    s3.add(Ea(t2, a2(i2 ? 7.6 : 11.2))), s3.add(new Ta(t2, { shrink: 1 }, { px: Z(i2 ? 10 : 15.5), weight: 700, color: F.ink800 }, D(`ui.tvh.online`, { n: o3 })));
  }
  o2 && !vr() && l2.aside.add(new R(t2, {}, { px: t2.fs(`xs`), weight: 700, color: yr() ? V.title : V.down }, D(`ui.guild.goAside`, { n: yr(), max: 5 })));
  let u2 = (e3, t3) => ($() && (e3.lay.h = a2(i2 ? 28 : 34.5), e3.lay.minW = a2(t3), i2 && (e3.tapFloor = false, e3.tapMin = 30)), e3), d2 = $() ? { px: Z(i2 ? 10 : 15.5), dims: { pad: [0, a2(i2 ? 2.5 : 10)] } } : {};
  if (v.auto(n2.me.rank)) {
    let e3 = u2(l2.aside.add(new W(t2, {}, { size: k.row, variant: $() ? `line` : `soft`, icon: `check-mark`, text: D(n2.auto ? `ui.guild.autoOn` : `ui.guild.auto`), ...d2 }, () => Na(e3))), i2 ? 66 : 127.5);
  }
  if (v.invite(n2.me.rank)) {
    let e3 = u2(l2.aside.add(new W(t2, {}, { size: k.row, variant: $() ? `line` : `soft`, icon: `envelope`, text: D(`ui.guild.invite`), ...d2 }, () => Ma(e3))), i2 ? 46.6 : 94.5);
  }
  if ($()) {
    let e3 = l2.aside.add(new Gt(t2, {}, D(`ui.guild.membersHead`), c2, Math.round(a2(i2 ? 21.3 : 33))));
    i2 && (e3.tapFloor = false, e3.tapMin = 30);
  }
  if ($()) {
    let e3 = l2.rows.add(new Jt(t2, { pad: [a2(i2 ? 6 : 14), 0, a2(4), 0] }, { cols: i2 || ka() ? 1 : 2, gap: a2(15), rowGap: a2(i2 ? 2.5 : 11) }));
    for (let r3 of hr(n2)) ja(e3.add(new L(t2, { dir: `col`, align: `stretch` }, `g-card`, qn)), r3, s2(r3), _r(n2, r3));
    return;
  }
  let f2 = l2.rows.add(new qt(t2, {}, 1, l2));
  for (let e3 of hr(n2)) {
    let i3 = f2.add(new jt(t2, {}, { chevron: s2(e3) || _r(n2, e3) }, (t3) => Pa(t3, e3, s2(e3), _r(n2, e3))));
    i3.set({ name: e3.name, sect: e3.sect, gender: e3.gender, realm: e3.realm, online: e3.online, selected: e3.name === A.name, sub: `` }), i3.sub.shown = false;
    let a3 = i3.name.parent.add(new z(t2, { dir: `row`, align: `center`, gap: 6 })), o3 = a3.add(new z(t2, { dir: `row`, align: `center`, gap: 2, shrink: 0 }));
    e3.rank === 0 && o3.add(new ct(t2, ut(13), `crown`)), (!r2 || e3.rank <= 2) && o3.add(new R(t2, { shrink: 0 }, { px: t2.fs(`xs`), weight: 700, color: e3.rank === 0 ? V.warn : e3.rank <= 2 ? V.link : V.sub }, `${D(`ui.guildRank.${e3.rank}`)}`)), o3.shown = o3.kids.length > 0, a3.add(new R(t2, { shrink: 0 }, { px: t2.fs(`xs`), weight: 700, color: On(e3.realm) }, ze(e3)));
    let c3 = e3.online ? `` : An(e3);
    c3 && a3.add(new R(t2, { shrink: 1 }, { px: t2.fs(`xs`), weight: 500, color: V.sub }, c3)), i3.trail.add(new En(t2, {}, { icon: `trophy`, value: e3.total, size: `sm` }));
  }
}
function ja(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = ya(), o2 = !k.narrow, s2 = (e3) => X(i2, e3), c2 = Z, l2 = e2.add(new jt(i2, { minH: s2(a2 ? 44.8 : 77), pad: a2 ? [s2(2), s2(8), s2(2), s2(4)] : [s2(5), s2(10), s2(5), s2(5)], gap: s2(5) }, { chevron: n2 || r2, face: Math.round(s2(a2 ? 42.2 : 63.8)), pre: a2 }, (e3) => Pa(e3, t2, n2, r2)));
  l2.set({ name: t2.name, sect: t2.sect, gender: t2.gender, realm: t2.realm, online: !a2 && t2.online ? true : void 0, selected: t2.name === A.name, sub: `` }), l2.sub.shown = false;
  let u2 = a2 ? l2.name.parent.parent : l2.name.parent;
  if (u2.lay.gap = s2(a2 ? 0.5 : 1.5), l2.name.style({ px: c2(a2 ? 12.5 : 13.4), weight: 800 }), a2) t2.online && l2.pre?.add(Ea(i2, s2(7.6)));
  else if (o2) {
    let e3 = u2.add(new J(i2, {}, { ...l2.name.textStyle, maxLines: 2 }, t2.name, 1.15));
    u2.kids.splice(u2.kids.indexOf(e3), 1), u2.kids.splice(u2.kids.indexOf(l2.name), 0, e3), l2.name.shown = false;
  }
  let d2 = u2.add(new z(i2, { dir: `row` })).add(new L(i2, { dir: `row`, align: `center`, gap: s2(3), pad: [s2(a2 ? 0.5 : 1), s2(a2 ? 7 : 10)] }, ...wa(t2.rank)));
  t2.rank === 0 && d2.add(new ct(i2, Math.round(s2(a2 ? 12 : 16)), `crown`)), d2.add(new R(i2, {}, { px: c2(a2 ? 10.5 : 13), weight: 800, color: t2.rank === 0 ? `#7a4a00` : t2.rank <= 3 ? `#ffffff` : F.navy800 }, D(`ui.guildRank.${t2.rank}`)));
  let f2 = u2.add(new z(i2, o2 ? { dir: `col`, align: `stretch`, gap: 0 } : { dir: `row`, align: `center`, gap: s2(8) })), p2 = { px: c2(a2 ? 9.9 : 13.4), weight: 700, color: On(t2.realm) };
  f2.add(o2 ? new J(i2, {}, p2, ze(t2), 1.2) : new R(i2, { shrink: 0 }, p2, ze(t2)));
  let m2 = t2.online ? t2.map ? M.map(t2.map) : `` : An(t2);
  m2 && f2.add(new R(i2, { shrink: 1 }, { px: c2(a2 ? 9.9 : 13.4), weight: 600, color: V.sub }, m2));
  let h2 = l2.trail.add(new z(i2, { dir: `row`, align: `center`, gap: s2(a2 ? 4 : 5) }));
  h2.add(new tn(i2, `trophy`, s2(a2 ? 18.8 : 26))), h2.add(new R(i2, {}, { px: c2(a2 ? 11.5 : 15.3), weight: 800, color: V.value }, O(t2.total)));
}
function Ma(e2) {
  let t2 = ``;
  bt(e2.scene, U(e2), (e3, n2, r2) => {
    en(e3, r2, 312, { icon: `envelope` }, D(`ui.guild.inviteTitle`));
    let i2 = () => {
      let e4 = t2.trim();
      e4 && (P(`guildInvite`, { name: e4 }), ht());
    }, a2 = e3.add(new dn(r2, {}, { size: `md`, icon: `person`, placeholder: D(`ui.guild.invitePlaceholder`), maxlength: 24, onInput: (e4) => {
      t2 = e4, o2.set({ disabled: !e4.trim() });
    }, onEnter: i2 }));
    n2.lay.justify = `center`;
    let o2 = n2.add(new W(r2, k.narrow ? { grow: 1 } : { minW: 190.4 }, { size: `lg`, variant: `gold`, icon: `envelope`, text: D(`ui.guild.invite`), disabled: true, reason: D(`ui.guild.invitePlaceholder`) }, i2));
    a2.focus();
  }, { width: 340, place: k.dev === `phone` ? `down` : `side`, cloud: false });
}
function Na(e2) {
  let t2 = Y().auto, r2 = k.narrow, i2 = !!t2, a2 = t2?.realm ?? 0, o2 = t2?.power ?? 0;
  bt(e2.scene, U(e2), (e3, t3, s2) => {
    en(e3, s2, 332, { icon: `check-mark` }, D(`ui.guild.autoTitle`)), e3.lay.gap = 0;
    let c2 = (e4) => new R(s2, { shrink: 1 }, { px: s2.fs(`md`), weight: 700, color: V.title }, e4), l2 = () => {
      r2 || e3.add(new L(s2, { h: 1 }, `g-auto-rule`, { r: 0, fill: `#e4e8f0` }));
    }, u2 = () => e3.add(new z(s2, { dir: `row`, align: `center`, gap: 10, minH: r2 ? 40 : 46 })), d2 = u2();
    d2.add(c2(D(`ui.guild.autoToggle`))).lay.grow = 1, d2.add(new on(s2, {}, { text: ``, checked: i2 }, (e4) => {
      i2 = e4;
    })), l2();
    let f2 = u2();
    f2.add(c2(D(`ui.guild.autoRealm`))).lay.grow = 1;
    let p2 = (e4, t4) => new W(s2, { w: Ct(s2, k.ctl) }, { size: k.ctl, text: e4, variant: `line`, round: true }, () => {
      a2 = Math.max(0, Math.min(n.length - 1, a2 + t4)), m2.text = M.realm(a2), m2.style({ color: On(a2) });
    });
    f2.add(p2(`‹`, -1));
    let m2 = f2.add(new L(s2, { dir: `row`, align: `center`, justify: `center`, minW: r2 ? 96 : 112, h: Ct(s2, k.ctl), pad: [0, 10] }, `g-auto-realm`, { r: B.pill, fill: [[0, `#fff3cf`], [1, `#fde7a8`]] })).add(new R(s2, {}, { px: s2.fs(`md`), weight: 800, color: On(a2) }, M.realm(a2)));
    f2.add(p2(`›`, 1)), l2();
    let h2 = u2();
    h2.add(c2(D(`ui.guild.autoPower`))).lay.grow = 1, h2.add(new dn(s2, { w: r2 ? 150 : 180 }, { size: `sm`, numeric: true, maxlength: 10, value: String(o2), onInput: (e4) => {
      o2 = Math.min(1e9, Number(e4.replace(/\D/g, ``)) || 0);
    } })), l2(), e3.add(new z(s2, { pad: [10, 0, 2, 0] })).add(new J(s2, {}, { px: s2.fs(`sm`), weight: 500, color: V.sub }, D(`ui.guild.autoNote`), 1.3)), t3.lay.justify = `center`, t3.add(new W(s2, r2 ? { grow: 1 } : { minW: 360 * 0.56 }, { size: `lg`, variant: `gold`, ...!r2 && { icon: `feather` }, text: D(`ui.guild.save`) }, () => {
      P(`guildAuto`, { auto: i2 ? { realm: a2, power: o2 } : null }), ht();
    }));
  }, { width: 360, place: k.dev === `phone` ? `down` : `side`, cloud: false });
}
function Pa(e2, t2, n2, r2) {
  let i2 = j.guild;
  if (!i2 || !n2 && !r2) {
    kn(e2, t2.name);
    return;
  }
  let a2 = [{ icon: `person`, label: D(`ui.pmenu.view`), run: () => kn(e2, t2.name) }];
  if (n2 && a2.push({ icon: `portal`, label: D(`ui.guild.go`), sub: br(t2.name), run: () => P(`guildGo`, { name: t2.name }) }), r2) for (let n3 of gr(i2, t2)) a2.push({ icon: n3 === 0 ? `crown` : `upgrade`, label: D(n3 === 0 ? `ui.guild.giveLead` : `ui.guildRank.${n3}`), run: () => {
    n3 === 0 ? La(e2, t2.name) : P(`guildRank`, { name: t2.name, rank: n3 });
  } });
  r2 && v.kick(i2.me.rank, t2.rank) && a2.push({ icon: `cross-mark`, danger: true, label: D(`ui.guild.kickShort`, { name: t2.name }), run: () => Ia(e2, t2.name) });
  let o2 = k.narrow;
  bt(e2.scene, U(e2), (e3, n3, r3) => {
    e3.lay.gap = o2 ? 6 : 0;
    let i3 = e3.add(new z(r3, { dir: `row`, align: `center`, gap: 12, pad: [0, 26, 8, 0] }));
    i3.add(new yt(r3, { shrink: 0 }, { name: t2.name, sect: t2.sect, gender: t2.gender, realm: t2.realm, size: o2 ? 60 : 64, ring: `realm` }));
    let s2 = i3.add(new z(r3, { dir: `col`, align: `start`, gap: 5, grow: 1, shrink: 1, w: 0 }));
    s2.add(new R(r3, { shrink: 1 }, { px: r3.fs(`xl`), weight: 800, color: V.title }, t2.name)), s2.add(new L(r3, { dir: `row`, align: `center`, pad: [2, 10], shrink: 1 }, `g-realm-pill-${t2.realm}`, { r: B.pill, fill: `${On(t2.realm)}1f` })).add(new R(r3, { shrink: 1 }, { px: r3.fs(`md`), weight: 800, color: On(t2.realm) }, ze(t2))), a2.forEach((t3, n4) => {
      !o2 && n4 && e3.add(new L(r3, { h: 1 }, `g-menu-rule`, { r: 0, fill: `#e4e8f0` }));
      let i4 = o2 ? e3.add(new L(r3, { dir: `row`, align: `center`, gap: 12, minH: 44, pad: [4, 10] }, `g-mem-row`, { r: B.lg, fill: `#f3f5fa` })) : e3.add(new z(r3, { dir: `row`, align: `center`, gap: 14, minH: 44, pad: [4, 6] }));
      i4.add(new tn(r3, t3.icon, 30));
      let a3 = i4.add(new z(r3, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1, w: 0 }));
      a3.add(new R(r3, { shrink: 1 }, { px: r3.fs(`lg`), weight: 800, color: t3.danger ? V.down : V.title }, t3.label)), t3.sub && a3.add(new J(r3, {}, { px: r3.fs(`sm`), weight: 500, color: V.sub }, t3.sub, 1.3)), i4.onTap(() => {
        ht(), t3.run();
      });
    });
  }, { width: 300, cloud: false });
}
function Fa(e2, t2) {
  bt(e2.scene, U(e2), (e3, n2, r2) => {
    en(e3, r2, 352, { icon: t2.icon }, t2.title), t2.body && e3.add(new z(r2, { dir: `col`, align: `stretch`, pad: [4, 4, 6, 4] })).add(new J(r2, {}, { px: r2.fs(`lg`), weight: 500, color: V.title }, t2.body, 1.4)), n2.lay.justify = `center`, n2.add(new W(r2, k.narrow ? { grow: 1 } : { minW: 253.44 }, { size: `lg`, variant: `danger`, ...!k.narrow && { icon: t2.icon }, text: t2.label }, () => {
      ht(), t2.run();
    }));
  }, { width: 380, cloud: false });
}
var Ia = (e2, t2) => Fa(e2, { icon: `cross-mark`, title: D(`ui.guild.kickAsk`, { name: t2 }), label: D(`ui.guild.kickShort`, { name: t2 }), run: () => P(`guildKick`, { name: t2 }) }), La = (e2, t2) => Fa(e2, { icon: `crown`, title: D(`ui.guild.giveLead`), body: D(`ui.guild.handoverAsk`, { name: t2 }), label: D(`ui.guild.handoverGo`), run: () => P(`guildRank`, { name: t2, rank: 0 }) }), Ra = (e2, t2) => e2.wars.find((e3) => e3.startsAt <= t2) ?? [...e2.wars].sort((e3, t3) => e3.startsAt - t3.startsAt)[0];
function za(e2, t2, n2, r2) {
  k.short ? Ga(e2, t2, n2, r2) : Wa(e2, t2, n2, r2);
}
var Ba = `art/win-guild-war-tam`, Va = { r: 6, fill: `#fce8b8` }, Ha = { r: 10, fill: `#fdf1d1` }, Ua = class extends z {
  win;
  l;
  rr;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2), this.win = n2, this.l = r2, this.rr = i2;
  }
  arrange(e2, t2, n2, r2) {
    let [i2] = this.parent ? Kn(this.win, this.parent) : [0, 0], a2 = Fn(this.win), o2 = this.win.inner() + a2[1] + a2[3], s2 = this.lay.pad;
    this.lay.pad = [s2?.[0] ?? 0, i2 + e2 + n2 - (o2 - this.rr()), s2?.[2] ?? 0, this.l() - (i2 + e2)], super.arrange(e2, t2, n2, r2);
  }
};
function Wa(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = k.narrow, s2 = Y;
  P(`guildList`, {}), t2.lay.gap = 0;
  let c2 = () => {
    let t3 = Fn(e2);
    return e2.inner() + t3[1] + t3[3];
  }, l2 = t2;
  for (; l2.parent?.parent && l2.parent.parent !== e2.body.content; ) l2 = l2.parent;
  let f2 = l2.parent?.lay.gap ?? 0, p2 = () => Kn(e2, l2)[0] - f2, m2 = o2 ? 371.1 : 726, h2 = o2 ? 145.8 : 295.5, _2 = o2 ? c2() / Vn(i2, m2) : 1, v2 = (e3) => Vn(i2, e3) * _2, y2 = (e3) => Bn(i2, e3) * _2, b2 = () => o2 ? f2 - v2(7.2) : Fn(e2)[0], x2 = t2.add(new Yn(i2, {}, m2, h2, _2));
  x2.fill = () => x2.L(h2) - b2(), x2.area = (t3, n3) => {
    let [r3, i3] = x2.parent ? Kn(e2, x2.parent) : [0, 0], a3 = r3 + t3, s3 = i3 + n3;
    if (o2) return [-a3, -b2(), c2(), x2.L(h2)];
    let l3 = p2();
    return [l3 - a3, -s3, c2() - l3, x2.L(h2)];
  };
  let S2 = x2.add(new _t(i2, { abs: { x: 0, y: 0 } })), C2 = x2.add(new H(i2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, 0, r3);
    i3.addColorStop(0, `rgba(255,255,255,0)`), i3.addColorStop(0.55, `rgba(255,255,255,0.75)`), i3.addColorStop(1, `#ffffff`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
  })), w2 = Se(Ba) ? Ba : Se(`art/win-guild-war-v2`) ? `art/win-guild-war-v2` : ``;
  x2.after = ([e3, t3, n3, r3]) => {
    let i3 = v2(o2 ? 2.5 : 19.5);
    S2.lay.abs = { x: e3, y: t3 }, S2.lay.w = n3, S2.lay.h = r3, S2.measure(), S2.arrange(e3, t3, n3, r3), C2.lay.abs = { x: e3, y: t3 + r3 - i3 }, C2.lay.w = n3, C2.lay.h = i3 + 1, C2.measure(), C2.arrange(e3, t3 + r3 - i3, n3, i3 + 1), w2 && S2.src(xe(w2), { focus: [0.5, 0.55] });
  };
  let ee2 = () => s2().wars.map((e3) => e3.startsAt <= N.sec ? `+${Je(e3.endsAt - N.sec)}` : Je(e3.startsAt - N.sec)), T2 = (e3, t3 = `#ffffff`, n3) => Un(y2(e3), e3, t3, n3, 900), E2 = x2.layer();
  G(E2, () => JSON.stringify([s2().uy.me, s2().uy.top.map((e3) => e3.id), s2().id, s2().emblem, s2().wars, ee2(), s2().exp, s2().me.rank]), () => {
    let e3 = s2(), t3 = N.sec, n3 = Ra(e3, t3), r3 = e3.uy.top.findIndex((t4) => t4.id === e3.id), a3 = r3 >= 0 ? D(`ui.guild.uyRank`, { n: r3 + 1 }) : D(`ui.guild.uyOut`, { n: 10 }), c3 = o2 ? 12.7 : 21, l3 = new R(i2, {}, T2(c3), `${D(`ui.guild.uyWeek`)} ${O(e3.uy.me)} · ${a3}`);
    l3.measure(), pt(l3, y2(c3), v2(o2 ? 250 : 520), 0.7), x2.put(l3, o2 ? 7.9 : 13.5, o2 ? 13.4 : 31, { ay: 0.5, to: E2 });
    let u2 = new z(i2, { dir: `row`, align: `center`, gap: v2(o2 ? 6.5 : 6) });
    u2.add(new R(i2, {}, T2(o2 ? 12.7 : 24), D(`ui.guild.warsOf`, { n: e3.wars.length, cap: g(e3.exp) }))), u2.add(new Gt(i2, {}, D(`ui.guild.tab.war`), [...qa(), ...Ka()], Math.round(v2(o2 ? 17.5 : 37)))), x2.put(u2, o2 ? 11.9 : 12, o2 ? 14.3 : 28, { right: true, ax: 1, ay: 0.5, to: E2 });
    let f3 = o2 ? 74 : 154, p3 = (e4, t4, n4, r4) => x2.put(new Nn(i2, 3), n4, r4, { ax: 0.5, ay: 0.5, to: E2 }).add(new Sn(i2, {}, { id: e4, emblem: t4, size: v2(f3) }));
    p3(e3.id, e3.emblem, o2 ? 88.3 : 147.75, o2 ? 87.2 : 168.75);
    let h3 = o2 ? 181 : 339.75, _3 = v2(o2 ? 279.4 - 88.3 - f3 - 4 : 409.15 - f3 - 8);
    if (!n3) {
      let t4 = (o2 ? 88.3 : 147.75) + f3 / 2, n4 = m2 - t4 - (o2 ? 8 : 16), r4 = new z(i2, { dir: `col`, align: `center`, gap: v2(o2 ? 2 : 4) });
      r4.add(new J(i2, { w: v2(n4) }, { ...T2(o2 ? 11.7 : 21), align: `center` }, D(`ui.guild.noWars`), 1.15)), d(e3.me.rank) && r4.add(new J(i2, { w: v2(n4) }, { ...T2(o2 ? 10 : 16), align: `center` }, D(`ui.guild.tdHint`), 1.15)), x2.put(r4, t4 + n4 / 2, o2 ? 87 : 168, { ax: 0.5, ay: 0.5, to: E2 });
      return;
    }
    p3(n3.enemyId, n3.enemyEmblem, o2 ? 279.4 : 556.9, o2 ? 86.5 : 166.5);
    let b3 = n3.startsAt <= t3, S3 = o2 ? 40 : 84, C3 = new z(i2, { dir: `row`, align: `center`, gap: v2(o2 ? 6 : 12) }), w3 = b3 ? [[new R(i2, {}, { ...T2(S3, `#14a33c`, 0.17), halo: `#ffffff` }, String(n3.kills)), S3], [new R(i2, {}, { ...T2(S3, `#e1261f`, 0.17), halo: `#ffffff` }, String(n3.deaths)), S3]] : [[new R(i2, {}, T2(S3 * 0.5), D(`ui.guild.tdWait`, { at: Hr(n3.startsAt) })), S3 * 0.5]];
    if (C3.add(w3[0][0]), b3 && (C3.add(new H(i2, { w: v2(o2 ? 17 : 40), h: v2(o2 ? 7 : 16) }, (e4, t4, n4, r4) => {
      let i3 = Math.max(1.5 * t4, r4 * 0.2);
      e4.fillStyle = In, e4.beginPath(), e4.roundRect(0, 0, n4, r4, r4 / 2), e4.fill(), e4.fillStyle = `#ffffff`, e4.beginPath(), e4.roundRect(i3, i3, n4 - 2 * i3, r4 - 2 * i3, (r4 - 2 * i3) / 2), e4.fill();
    })), C3.add(w3[1][0])), C3.measure(), C3.mw > _3) {
      let e4 = Math.max(0.5, _3 / C3.mw);
      for (let [t4, n4] of w3) t4.style({ px: y2(n4 * e4) });
    }
    x2.put(C3, h3, o2 ? 82.1 : 162.4, { ax: 0.5, ay: 0.5, to: E2 });
    let ee3 = new R(i2, {}, T2(o2 ? 11.7 : 21), b3 ? D(`ui.guild.tdLive`, { time: Je(n3.endsAt - t3) }) : `${n3.enemy} · ${D(`ui.guild.tdAfter`, { time: Je(n3.startsAt - t3) })}`);
    ee3.measure(), pt(ee3, y2(o2 ? 11.7 : 21), _3 + v2(o2 ? 40 : 90), 0.65), x2.put(ee3, o2 ? 184.7 : 354.75, o2 ? 114.4 : 222.75, { ax: 0.5, ay: 0.5, to: E2 });
  }, a2);
  let te2 = d(s2().me.rank), ne2 = !o2 && te2, re2 = t2.add(new Ua(i2, { dir: ne2 ? `row` : `col`, align: `stretch`, gap: 0 }, e2, () => v2(o2 ? 7.6 : 28.5), () => v2(o2 ? 8.3 : 11.25))), ie2 = ne2 ? re2.add(new z(i2, { dir: `col`, align: `stretch`, grow: 1, w: 0 })) : re2;
  ne2 && re2.add(new H(i2, { w: v2(30) }, (e3, t3, n3, r3) => {
    e3.fillStyle = `#e4e9f0`, e3.fillRect(n3 / 2 - 1, v2(4), 2, Math.max(0, r3 - v2(30)));
  }));
  let ae2 = ne2 ? re2.add(new z(i2, { dir: `col`, align: `stretch`, grow: 1, w: 0 })) : re2, oe2 = (e3, t3, n3) => {
    n3 && e3.add(new z(i2, { h: v2(n3) }));
    let r3 = Vt(e3, t3, void 0, { px: y2(o2 ? 12.7 : 18.5), pip: v2(o2 ? 11 : 13.5) });
    return r3.lay.minH = v2(o2 ? 13.4 : 23.5), r3;
  }, se2 = (e3) => e3.add(new H(i2, { h: 1 }, (e4, t3, n3, r3) => {
    e4.fillStyle = `#e3e8f0`, e4.fillRect(0, 0, n3, r3);
  })), ce2 = ie2.add(new z(i2, { dir: `col`, align: `stretch` }));
  G(ce2, () => JSON.stringify([s2().wars, ee2()]), () => {
    let e3 = s2(), t3 = Ra(e3, N.sec), n3 = e3.wars.filter((e4) => e4 !== t3);
    n3.length && (oe2(ce2, D(`ui.guild.warsBooked`), o2 ? 7.2 : 0), ce2.add(new z(i2, { h: v2(o2 ? 5 : 6.75) })), n3.forEach((e4, t4) => {
      t4 && se2(ce2);
      let n4 = e4.startsAt <= N.sec, r3 = ce2.add(new z(i2, { dir: `row`, align: `center`, gap: v2(o2 ? 8.4 : 17), minH: v2(o2 ? 32.5 : 72) }));
      r3.add(new Sn(i2, { shrink: 0 }, { id: e4.enemyId, emblem: e4.enemyEmblem, size: v2(o2 ? 31 : 61.5) }));
      let a3 = r3.add(new z(i2, { dir: `col`, align: `stretch`, gap: v2(o2 ? 1 : 3), grow: 1, shrink: 1, w: 0 }));
      a3.add(new J(i2, {}, { px: y2(o2 ? 12.7 : 18), weight: 700, color: V.title }, e4.attacker ? D(`ui.guild.warDeclared`, { name: e4.enemy }) : D(`ui.guild.warIncoming`, { name: e4.enemy }), 1.15)), a3.add(new R(i2, { shrink: 1 }, { px: y2(o2 ? 10.7 : 13.7), weight: 500, color: V.sub }, n4 ? D(`ui.guild.tdLive`, { time: Je(e4.endsAt - N.sec) }) : D(`ui.guild.tdWait`, { at: Hr(e4.startsAt) })));
      let s3 = y2(o2 ? 12.7 : 17);
      if (n4) {
        let t5 = r3.add(new z(i2, { dir: `row`, align: `center`, gap: v2(3) }));
        t5.add(new R(i2, {}, { px: s3, weight: 800, color: V.up }, String(e4.kills))), t5.add(new R(i2, {}, { px: s3, weight: 800, color: V.title }, `–`)), t5.add(new R(i2, {}, { px: s3, weight: 800, color: V.down }, String(e4.deaths)));
      } else {
        let t5 = r3.add(new z(i2, { dir: `row`, align: `center`, gap: v2(o2 ? 4.5 : 15), pad: [0, v2(o2 ? 0 : 4.5), 0, 0] }));
        t5.add(new ct(i2, v2(o2 ? 14.5 : 23), `hourglass`)), t5.add(new R(i2, {}, { px: s3, weight: 800, color: V.value }, Je(e4.startsAt - N.sec)));
      }
    }));
  }, a2), oe2(ie2, `${D(`ui.guild.uyWeek`)} · ${D(`ui.guild.uyMine`, { n: O(s2().uy.me) })}`, o2 ? 5.8 : 13.5);
  let le2 = ie2.add(new z(i2, { dir: `col`, align: `stretch`, gap: o2 ? v2(5.4) : 0, pad: [v2(o2 ? 4.7 : 7.5), 0, 0, 0] }));
  if (G(le2, () => JSON.stringify([s2().uy.top, s2().uy.me]), () => {
    let e3 = s2();
    if (!e3.uy.top.length) {
      le2.add(new J(i2, { pad: [2, 6] }, { px: y2(o2 ? 10.7 : 13.7), weight: 500, color: V.sub }, D(`ui.guild.uyEmpty`)));
      return;
    }
    e3.uy.top.forEach((t3, n3) => {
      let r3 = t3.id === e3.id;
      if (!o2) {
        let e4 = { dir: `row`, align: `center`, h: v2(51.4), pad: [0, v2(10), 0, v2(6)] }, a4 = le2.add(r3 ? new L(i2, e4, `gwar-uy-me-d`, Ha) : new z(i2, e4));
        a4.add(new xn(i2, { shrink: 0, w: v2(37.5) }, v2(37.5), n3 + 1)), a4.add(new z(i2, { w: v2(16.5), shrink: 0 })), a4.add(new Sn(i2, { shrink: 0 }, { id: t3.id, emblem: t3.emblem, size: v2(45) })), a4.add(new z(i2, { w: v2(19), shrink: 0 }));
        let o3 = a4.add(new R(i2, { grow: 1, shrink: 1 }, { px: y2(16.9), weight: 700, color: V.title }, t3.name));
        o3.measure(), pt(o3, y2(16.9), v2(230), 0.7), a4.add(new R(i2, { shrink: 0 }, { px: y2(17), weight: 700, color: V.value }, O(t3.pts)));
        return;
      }
      let a3 = le2.add(r3 ? new L(i2, { dir: `row`, align: `center`, gap: v2(12), h: v2(18.8), pad: [0, v2(4), 0, v2(7.9)] }, `gwar-uy-me`, Va) : new z(i2, { dir: `row`, align: `center`, gap: v2(12), h: v2(18.8), pad: [0, v2(4), 0, v2(7.9)] }));
      a3.add(new Sn(i2, { shrink: 0 }, { id: t3.id, emblem: t3.emblem, size: v2(20) })), a3.add(new R(i2, { shrink: 1 }, { px: y2(11.5), weight: 700, color: V.title }, `${n3 + 1}. ${t3.name} · ${O(t3.pts)}`));
    });
  }, a2), o2) {
    oe2(ie2, `${D(`ui.guild.uyWeek`)} · ${D(`ui.quest.rewards`)}`, 5.8);
    let e3 = ie2.add(new z(i2, { dir: `col`, align: `stretch`, gap: v2(2), pad: [v2(4.7), 0, 0, 0] }));
    for (let t3 of [1, 2, 3, 4].filter(Boolean)) {
      let n3 = u(t3), r3 = e3.add(new z(i2, { dir: `row`, align: `center`, gap: v2(8), h: v2(18.8), pad: [0, 0, 0, v2(7.9)] }));
      t3 <= 3 ? r3.add(new xn(i2, { shrink: 0, w: v2(20) }, v2(20), t3)) : r3.add(new R(i2, { shrink: 0, minW: v2(20) }, { px: y2(10.5), weight: 800, color: V.body }, `${t3}–10`));
      let a3 = r3.add(new R(i2, { shrink: 1 }, { px: y2(11.5), weight: 700, color: V.title }, `${D(`ui.contest.tierExp`, { n: O(n3.exp) })} · ${D(`ui.tongVan.contrib`, { n: n3.contrib })}`));
      a3.measure(), pt(a3, y2(11.5), v2(300), 0.7);
    }
  }
  if (!te2) return;
  oe2(ae2, D(`ui.guild.declare`), o2 ? 10.8 : 0);
  let ue2 = ae2.add(new z(i2, { dir: `col`, align: `stretch`, gap: o2 ? 0 : v2(11.25), pad: [v2(o2 ? 4.3 : 6), 0, 0, 0] }));
  G(ue2, () => JSON.stringify([Br(s2()), j.guildsLoaded, s2().wars, Vr(s2())]), () => {
    let e3 = s2(), t3 = Vr(e3), c3 = Br(e3);
    if (t3 && ue2.add(new J(i2, { pad: [2, 0] }, { px: y2(o2 ? 10.7 : 13.7), weight: 600, color: V.down }, t3)), !c3.length) {
      j.guildsLoaded ? ue2.add(new J(i2, { pad: [v2(4), 0] }, { px: y2(o2 ? 10.7 : 13.7), weight: 600, color: V.sub }, D(`ui.guild.tdNoFoe`))) : ue2.add(new Ot(i2, {}, { rows: 3, avatar: true, retry: () => P(`guildList`, {}) }));
      return;
    }
    c3.forEach((s3, c4) => {
      o2 && c4 && se2(ue2);
      let l3 = { dir: `row`, align: `center`, gap: v2(o2 ? 13 : 21.75), minH: v2(o2 ? 44 : 78.75), pad: o2 ? [0, 0, 0, v2(2.9)] : [0, v2(1.5), 0, v2(12.75)] }, u2 = ue2.add(o2 ? new z(i2, l3) : new L(i2, l3, `gwar-foe`, qn)), d2 = u2.add(new Sn(i2, { shrink: 0 }, { id: s3.id, emblem: s3.emblem, size: v2(o2 ? 34 : 67.5), level: s3.level })), f3 = d2.lv?.parent;
      f3 && (f3.lay.h = f3.lay.minW = v2(o2 ? 16.6 : 24), d2.lv.style({ px: y2(o2 ? 10 : 15) }));
      let p3 = u2.add(new z(i2, { dir: `col`, align: `stretch`, gap: v2(o2 ? 1.5 : 2.5), grow: 1, shrink: 1, w: 0 })), m3 = zr(e3, s3.id), h3 = p3.add(new R(i2, { shrink: 1 }, { px: y2(o2 ? 11.2 : 16.9), weight: 800, color: V.title }, s3.name));
      h3.measure(), pt(h3, y2(o2 ? 11.2 : 16.9), v2(o2 ? m3 ? 240 : 200 : m3 ? 230 : 180), 0.6), s3.leader && p3.add(new R(i2, { shrink: 1 }, { px: y2(o2 ? 10.7 : 13.7), weight: 500, color: V.sub }, D(`ui.rank.guildMaster`, { name: s3.leader })));
      let g2 = s3.members >= s3.cap ? F.rose600 : `#27a845`, _3 = v2(o2 ? 23.5 : 72.75), b3 = v2(o2 ? 2.9 : 8), x3 = Math.min(1, s3.members / Math.max(1, s3.cap)), S3 = p3.add(new z(i2, { dir: `row`, align: `center`, gap: v2(o2 ? 4.3 : 6.75) }));
      if (S3.add(new H(i2, { w: _3, h: b3 }, (e4, t4, n3, r3) => {
        e4.fillStyle = o2 ? `#e2efe4` : `#dfe3ea`, e4.beginPath(), e4.roundRect(0, 0, n3, r3, r3 / 2), e4.fill(), x3 > 0 && (e4.fillStyle = g2, e4.beginPath(), e4.roundRect(0, 0, Math.max(r3, n3 * x3), r3, r3 / 2), e4.fill());
      })), S3.add(new R(i2, {}, { px: y2(o2 ? 10.7 : 14.8), weight: 800, color: o2 ? g2 : V.title }, `${s3.members}/${s3.cap}`)), m3) {
        u2.add(new z(i2, { pad: [0, o2 ? 0 : v2(10.5), 0, 0] })).add(new R(i2, {}, { px: y2(o2 ? 10.2 : 19), weight: 800, color: V.down }, D(`ui.guild.atWar`)));
        return;
      }
      let C3 = u2.add(new W(i2, { shrink: 0 }, { size: k.row, variant: `line`, ...o2 ? { icon: `crossed-swords` } : {}, text: D(`ui.guild.declare`), disabled: !!t3, reason: t3, dims: { h: v2(o2 ? 26.7 : 41), minW: v2(o2 ? 82 : 110) } }, () => Ya(C3, s3, 0, n2, r2)));
      C3.lay.h = v2(o2 ? 26.7 : 41), q(C3, () => {
        C3.set({ busy: r2.declare.on && n2.waitWar === s3.id });
      }, a2);
    });
  }, a2);
}
function Ga(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = Y, s2 = k.narrow, c2 = k.short, l2 = s2 && !c2, u2 = !s2, f2 = (e3) => l2 ? $i(e3) : e3, p2 = (e3) => K(f2(e3), i2);
  P(`guildList`, {}), c2 || (t2.lay.gap = 0);
  let m2 = () => o2().wars.map((e3) => e3.startsAt <= N.sec ? `+${Je(e3.endsAt - N.sec)}` : Je(e3.startsAt - N.sec)), h2 = t2.add(new eo(i2));
  G(h2.content, () => JSON.stringify([o2().uy.me, o2().uy.top.map((e3) => e3.id), o2().id, o2().emblem, o2().wars, m2(), o2().exp]), () => to(h2.content, o2()), a2);
  let g2 = (e3, n3, r3, a3) => {
    let o3 = Rn(t2, e3, n3, r3);
    return c2 || (ea(o3.rows, Qi(i2, f2(l2 ? 11.8 : 18.5))), o3.rows.parent.lay.pad = [p2(a3), 0, 0, 0]), o3;
  }, _2 = (e3) => e3.add(new H(i2, { h: 1 }, (e4, t3, n3, r3) => {
    e4.fillStyle = `#e3e8f0`, e4.fillRect(0, 0, n3, r3);
  })), v2 = c2 ? {} : { pad: [p2(l2 ? 4 : 2), 0], minH: 0, gap: p2(l2 ? 8 : 18) }, y2 = c2 ? void 0 : p2(l2 ? 25 : 52), b2 = c2 ? 0 : Qi(i2, f2(l2 ? 9.6 : 15)), x2 = c2 ? 0 : Qi(i2, f2(l2 ? 8.4 : 13.5)), S2 = g2(D(`ui.guild.warsBooked`), `crossed-swords`, F.rose500, 12);
  if (S2.rows.lay.gap = 0, G(S2.rows, () => JSON.stringify([o2().wars, m2()]), () => {
    if (!o2().wars.length) {
      S2.rows.parent.shown = true, S2.rows.add(new kt(i2, {}, { icon: `crossed-swords`, title: D(`ui.guild.noWars`), hint: d(o2().me.rank) ? D(`ui.guild.tdHint`) : void 0 }));
      return;
    }
    let e3 = Ra(o2(), N.sec), t3 = o2().wars.filter((t4) => t4 !== e3);
    S2.rows.parent.shown = t3.length > 0, t3.forEach((e4, t4) => {
      t4 && _2(S2.rows);
      let n3 = e4.startsAt <= N.sec, r3 = S2.rows.add(new wn(i2, v2, { id: e4.enemyId, emblem: e4.enemyEmblem, size: y2, name: e4.attacker ? D(`ui.guild.warDeclared`, { name: e4.enemy }) : D(`ui.guild.warIncoming`, { name: e4.enemy }) }));
      b2 && r3.title.style({ px: b2, weight: 700, color: V.title }), r3.title.parent.add(new R(i2, { shrink: 1 }, { px: x2 || i2.fs(`xs`), weight: 500, color: V.sub }, n3 ? D(`ui.guild.tdLive`, { time: Je(e4.endsAt - N.sec) }) : D(`ui.guild.tdWait`, { at: Hr(e4.startsAt) })));
      let a3 = c2 ? i2.fs(`xl`) : Qi(i2, f2(l2 ? 9.5 : 18));
      if (n3) {
        let t5 = r3.trail.add(new z(i2, { dir: `row`, align: `center`, gap: 4 }));
        t5.add(new R(i2, {}, { px: a3, weight: 800, color: V.up }, String(e4.kills))), t5.add(new R(i2, {}, { px: a3, weight: 800, color: V.title }, `–`)), t5.add(new R(i2, {}, { px: a3, weight: 800, color: V.down }, String(e4.deaths)));
      } else {
        let t5 = r3.trail.add(new z(i2, { dir: `row`, align: `center`, gap: p2(l2 ? 4 : 10) }));
        t5.add(new ct(i2, c2 ? 18 : p2(l2 ? 11 : 27), `hourglass`)), t5.add(new R(i2, {}, { px: a3, weight: 800, color: V.value }, Je(e4.startsAt - N.sec)));
      }
    });
  }, a2), k.dev !== `phone`) {
    let e3 = g2(`${D(`ui.guild.uyWeek`)} · ${D(`ui.guild.uyMine`, { n: O(o2().uy.me) })}`, `trophy`, F.gold500, 4);
    e3.aside.add(new Gt(i2, {}, D(`ui.guild.uyTitle`), Ka(), c2 ? 22 : 26));
    let t3 = e3.rows;
    t3.lay.gap = Cn.gap(), G(t3, () => JSON.stringify(o2().uy.top), () => {
      if (!o2().uy.top.length) {
        t3.add(new J(i2, { pad: [2, 6] }, { px: i2.fs(`xs`), weight: 500, color: V.sub }, D(`ui.guild.uyEmpty`)));
        return;
      }
      o2().uy.top.forEach((e4, n3) => {
        let r3 = t3.add(new Cn(i2, {}, n3 + 1)).add(new wn(i2, {}, { id: e4.id, emblem: e4.emblem, name: e4.name, rank: n3 + 1, highlight: e4.id === o2().id }));
        u2 && r3.title.style({ px: Qi(i2, 15) }), r3.trail.add(new R(i2, {}, { px: u2 ? Qi(i2, 17.5) : i2.fs(`md`), weight: 700, color: V.value }, O(e4.pts)));
      });
    }, a2);
  } else {
    let e3 = g2(D(`ui.guild.uyWeek`), `trophy`, F.gold500, 4).rows.add(new Kt(i2, { pad: [p2(4), p2(6)], minH: 0 }, { icon: `trophy`, iconSize: p2(18), title: ` `, chevron: true, highlight: true }, () => bt(i2.scene, U(e3), (e4, t3, n3) => {
      let r3 = e4.add(new z(n3, { dir: `row`, align: `center`, gap: 6 }));
      r3.add(new R(n3, { grow: 1, shrink: 1 }, { px: n3.fs(`md`), weight: 700, color: V.title }, D(`ui.guild.uyWeek`))), r3.add(new wt(n3, {}, D(`ui.guild.uyTitle`), Ka()));
      let i3 = e4.add(new z(n3, { dir: `col`, align: `stretch`, gap: Cn.gap() }));
      G(i3, () => JSON.stringify(o2().uy.top), () => {
        if (!o2().uy.top.length) {
          i3.add(new J(n3, { pad: [2, 6] }, { px: n3.fs(`xs`), weight: 500, color: V.sub }, D(`ui.guild.uyEmpty`)));
          return;
        }
        o2().uy.top.forEach((e5, t4) => {
          i3.add(new Cn(n3, {}, t4 + 1)).add(new wn(n3, {}, { id: e5.id, emblem: e5.emblem, name: e5.name, rank: t4 + 1, highlight: e5.id === o2().id })).trail.add(new R(n3, {}, { px: n3.fs(`md`), weight: 700, color: V.value }, O(e5.pts)));
        });
      }, a2);
    }, { width: 360 })));
    e3.ti.style({ px: Qi(i2, $i(9.9)), weight: 500, color: V.title }), e3.value.style({ px: Qi(i2, $i(9.9)), weight: 500, color: V.title }), q(e3, () => {
      let t3 = o2().uy.top, n3 = t3.findIndex((e4) => e4.id === o2().id);
      e3.set({ title: t3[0] ? `1. ${t3[0].name} · ${O(t3[0].pts)}` : D(`ui.guild.uyEmpty`), value: n3 >= 0 ? D(`ui.act.rankAt`, { n: n3 + 1 }) : `` });
    }, a2);
  }
  if (!d(o2().me.rank)) return;
  let C2 = g2(D(`ui.guild.declare`), `pagoda`, F.sky700, 4);
  C2.rows.lay.gap = 0, G(C2.rows, () => JSON.stringify([Br(o2()), j.guildsLoaded, o2().wars, Vr(o2())]), () => {
    let e3 = Vr(o2()), t3 = Br(o2());
    e3 && C2.rows.add(new J(i2, { pad: [2, 0] }, { px: i2.fs(`xs`), weight: 500, color: V.down }, e3)), t3.length ? t3.forEach((t4, s3) => {
      s3 && _2(C2.rows);
      let u3 = C2.rows.add(new Tn(i2, v2, { id: t4.id, emblem: t4.emblem, size: c2 ? void 0 : p2(l2 ? 25 : 52), name: t4.name, level: t4.level, leader: t4.leader, members: t4.members, cap: t4.cap }));
      if (b2) {
        u3.title.style({ px: b2 });
        for (let e4 of u3.title.parent.kids) e4 instanceof R && e4 !== u3.title && e4.style({ px: x2 });
      }
      if (zr(o2(), t4.id)) {
        u3.trail.add(new R(i2, {}, { px: c2 ? i2.fs(`md`) : Qi(i2, f2(l2 ? 9.5 : 16)), weight: 800, color: V.down }, D(`ui.guild.atWar`)));
        return;
      }
      let d2 = u3.trail.add(new W(i2, {}, { size: k.row, variant: `line`, icon: `crossed-swords`, text: D(`ui.guild.declare`), disabled: !!e3, reason: e3 }, () => Ya(d2, t4, 0, n2, r2)));
      q(d2, () => {
        d2.set({ busy: r2.declare.on && n2.waitWar === t4.id });
      }, a2);
    }) : j.guildsLoaded ? C2.rows.add(new kt(i2, {}, { icon: `pagoda`, title: D(`ui.guild.tdNoFoe`) })) : C2.rows.add(new Ot(i2, {}, { rows: 3, avatar: true, retry: () => P(`guildList`, {}) }));
  }, a2);
}
var Ka = () => [[`crossed-swords`, D(`ui.guild.uyNote`, { cap: 20, win: 10, draw: 3, lvl: 5 })], [`trophy`, D(`ui.guild.uyPrize`, { top: 10, exp: O(u(1).exp), contrib: u(1).contrib, exp10: O(u(10).exp), contrib10: u(10).contrib })]], qa = () => [[`calendar`, D(`ui.guild.tdNote`, { hours: te.join(` · `) })], [`crossed-swords`, D(`ui.guild.warNote`, { kill: 5, win: O(T) })], [`pagoda`, D(`ui.guild.tdRuleNote`, { lvl: 2 })]], Ja = { r: 14, fill: `#eef0f8` };
function Ya(e2, t2, n2, r2, i2) {
  let a2 = ee(N.sec), o2 = k.narrow, s2 = o2 ? 340 : 500;
  bt(e2.scene, U(e2), (c2, l2, u2) => {
    let d2 = xt(e2.scene, s2) - 28;
    c2.lay.gap = o2 ? 10 : 8, en(c2, u2, d2, { icon: `crossed-swords` }, D(`ui.guild.declare`));
    let f2 = o2 ? 120 : 84, p2 = new Sn(u2, { shrink: 0 }, { id: t2.id, emblem: t2.emblem, size: f2, level: t2.level }), m2 = p2.lv?.parent;
    m2 && (m2.lay.h = m2.lay.minW = o2 ? 32 : 26, p2.lv.style({ px: u2.fs(o2 ? `lg` : `md`) }));
    let h2 = new R(u2, {}, { px: u2.fs(`md`), weight: 800, color: V.title }, `${D(`ui.guild.tdSlot`)}${we().trimEnd()}`), g2 = o2 ? (d2 - 14) / 3 : 0, _2 = new un(u2, {}, { width: () => o2 ? d2 : d2 - f2 - 16, gap: o2 ? 7 : 6, rowGap: 6 });
    a2.forEach((a3, s3) => {
      let c3 = Hr(a3);
      _2.add(new W(u2, o2 ? { w: g2 } : {}, { variant: `line`, selected: n2 === s3, icon: `hourglass`, text: o2 ? c3.replace(` `, `
`) : c3, dims: { h: o2 ? 50 : 32, pad: [0, o2 ? 4 : 5] }, px: u2.fs(o2 ? `xl` : `sm`) }, () => {
        s3 !== n2 && (ht(), Ya(e2, t2, s3, r2, i2));
      }));
    });
    let v2 = D(`ui.guild.tdAskNote`, { min: Math.round(ae / 6e4), n: 5 }), y2 = () => new Gt(u2, { shrink: 0 }, D(`ui.guild.tab.war`), qa(), o2 ? 27 : 22);
    if (o2) {
      let e3 = c2.add(new z(u2, { h: f2 })), n3 = Math.round(f2 * 0.64);
      e3.add(new L(u2, { abs: { x: f2 * 0.55, y: (f2 - n3) / 2 }, w: d2 - f2 * 0.55, h: n3, dir: `row`, align: `center`, pad: [0, 12, 0, f2 * 0.5 + 12] }, `gwar-foe-plate`, Ja)).add(new R(u2, { shrink: 1 }, { px: u2.fs(`x2`), weight: 800, color: V.title }, t2.name)), e3.add(p2).lay.abs = { x: 0, y: 0 }, c2.add(h2), c2.add(_2), c2.add(new J(u2, {}, { px: u2.fs(`lg`), weight: 600, color: V.sub, align: `center` }, v2, 1.3)), l2.lay.justify = `between`, l2.lay.gap = 10, l2.add(y2());
    } else {
      let e3 = c2.add(new z(u2, { dir: `row`, align: `start`, gap: 16, pad: [2, 0, 0, 4] }));
      e3.add(p2);
      let n3 = e3.add(new z(u2, { dir: `col`, align: `start`, gap: 8, grow: 1, shrink: 1, w: 0, pad: [6, 0, 0, 0] }));
      n3.add(new R(u2, { shrink: 1 }, { px: u2.fs(`x2`), weight: 800, color: V.title }, t2.name)), n3.add(h2), n3.add(_2);
      let r3 = c2.add(new z(u2, { dir: `row`, align: `center`, gap: 10, pad: [4, 0, 0, 20] }));
      r3.add(y2()), r3.add(new J(u2, { shrink: 1 }, { px: u2.fs(`sm`), weight: 600, color: V.sub }, v2, 1.3)), l2.lay.justify = `center`;
    }
    l2.add(new W(u2, o2 ? { grow: 1 } : { minW: d2 * 0.52 }, { variant: `gold`, size: `lg`, text: D(`ui.guild.declare`), dims: { h: o2 ? 46 : 44, pad: [0, 18] } }, () => {
      let e3 = a2[n2];
      r2.waitWar = t2.id, i2.declare.run(() => P(`guildWar`, { id: t2.id, at: e3 }), { until: () => !!j.guild?.wars.some((e4) => e4.enemyId === t2.id) }), ht();
    })).label.style({ px: u2.fs(o2 ? `x2` : `xl`) });
  }, { width: s2, cloud: false });
}
var Xa = { H: 208, emb: 124, embTop: 54.5, embPadB: 6, mid: [80, 86], right: [180, 58, 69, 0], px: [35, 13.7, 13.5, 22], coin: 26, r: 10 }, Za = { H: 105, emb: 57, embTop: 28.5, embPadB: 3, mid: [37, 42], right: [78, 28, 52, 6], px: [22, 8.5, 9.7, 9.3], coin: 13, r: 6 }, Qa = { H: 84, emb: 48, embTop: 20, embPadB: 3, mid: [26, 38], right: [78, 18, 48, 4], px: [20, 9.5, 9.5, 10.5], coin: 18, r: 6 }, $a = () => k.short ? Qa : k.narrow ? Za : Xa, eo = class extends z {
  content;
  bg = null;
  constructor(e2) {
    let t2 = $a();
    super(e2, { dir: `col`, align: `stretch`, h: ((t3) => K(k.narrow && !k.short ? $i(t3) : t3, e2))(t2.H) });
    let n2 = Se(`art/win-guild-war-v2`) ? `art/win-guild-war-v2` : Se(`art/win-guild`) ? `art/win-guild` : ``;
    n2 && (this.bg = this.add(new _t(e2, { abs: { x: 0, y: 0 } }, xe(n2), { focus: [0.5, 0.6], r: t2.r }))), this.content = this.add(new z(e2, { dir: `row`, align: `start`, justify: `end`, grow: 1 }));
  }
  arrange(e2, t2, n2, r2) {
    this.bg && (this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure()), super.arrange(e2, t2, n2, r2);
  }
};
function to(e2, t2) {
  let n2 = e2.root, r2 = $a(), i2 = k.narrow && !k.short, a2 = (e3) => i2 ? $i(e3) : e3, o2 = (e3) => K(a2(e3), n2), s2 = (e3, t3 = 700) => ({ px: Qi(n2, a2(e3)), weight: t3, color: `#ffffff` }), c2 = (e3) => ({ px: Qi(n2, a2(r2.px[0])), weight: 900, color: e3, halo: `#ffffff`, stroke: i2 ? 2 : 3, shadowY: 0 }), l2 = (t3, i3) => {
    let a3 = o2(r2.emb), s3 = a3 * 0.78, c3 = a3 * 0.1, l3 = e2.add(new z(n2, { dir: `col`, pad: [o2(r2.embTop), 0, o2(r2.embPadB), 0] }));
    l3.add(new H(n2, { abs: { x: (a3 - s3) / 2, y: o2(r2.embTop) + a3 * 0.93 }, w: s3, h: c3 }, (e3, t4, n3, r3) => {
      e3.save(), e3.translate(n3 / 2, r3 / 2), e3.scale(1, r3 / n3);
      let i4 = e3.createRadialGradient(0, 0, 0, 0, 0, n3 / 2);
      i4.addColorStop(0, `rgba(52,70,116,0.92)`), i4.addColorStop(0.8, `rgba(52,70,116,0.85)`), i4.addColorStop(1, `rgba(52,70,116,0)`), e3.fillStyle = i4, e3.beginPath(), e3.arc(0, 0, n3 / 2, 0, Math.PI * 2), e3.fill(), e3.restore();
    })).update(`1`), l3.add(new Sn(n2, {}, { id: t3, emblem: i3, size: a3 }));
  }, u2 = N.sec, d2 = Ra(t2, u2), f2 = i2 ? 98 : k.short ? 112 : 172;
  l2(t2.id, t2.emblem);
  let p2 = e2.add(new z(n2, { dir: `col`, pad: [o2(r2.mid[0]), 0, 0, 0] })).add(new z(n2, { dir: `col`, align: `center`, justify: `center`, gap: o2(i2 ? 1 : 3), minW: o2(f2), minH: o2(r2.mid[1]), pad: [o2(i2 ? 2 : 6), o2(6), o2(i2 ? 2 : 4), o2(6)] }));
  if (d2) {
    let e3 = d2.startsAt <= u2;
    if (e3) {
      let e4 = p2.add(new z(n2, { dir: `row`, align: `center`, gap: o2(i2 ? 5 : 12) }));
      e4.add(new R(n2, {}, c2(`#1f9a43`), String(d2.kills))), e4.add(new R(n2, {}, { px: Qi(n2, a2(r2.px[0] * 0.8)), weight: 900, color: `#ffffff` }, `–`)), e4.add(new R(n2, {}, c2(`#d8352f`), String(d2.deaths)));
    } else p2.add(new R(n2, {}, { ...s2(r2.px[0] * 0.7, 800) }, Hr(d2.startsAt)));
    p2.add(new J(n2, {}, { ...s2(r2.px[1]), align: `center` }, e3 ? D(`ui.guild.tdLive`, { time: Je(d2.endsAt - u2) }) : `${d2.enemy} · ${D(`ui.guild.tdAfter`, { time: Je(d2.startsAt - u2) })}`, 1.2)), l2(d2.enemyId, d2.enemyEmblem);
  } else p2.add(new J(n2, {}, { ...s2(r2.px[1]), align: `center` }, D(`ui.guild.noWars`), 1.25)), e2.add(new z(n2, { w: o2(r2.emb) }));
  let m2 = t2.uy.top.findIndex((e3) => e3.id === t2.id), h2 = m2 >= 0 ? D(`ui.guild.uyRank`, { n: m2 + 1 }) : D(`ui.guild.uyOut`, { n: 10 }), [_2, v2, y2, b2] = r2.right, x2 = e2.add(new z(n2, { dir: `col`, pad: [o2(v2), o2(b2), 0, 0] })).add(new z(n2, { dir: `col`, align: i2 ? `stretch` : `center`, justify: `center`, gap: o2(i2 ? 1 : 4), ...i2 ? { w: o2(_2) } : { minW: o2(_2) }, minH: o2(y2), pad: [o2(4), o2(i2 ? 2 : 8), o2(4), o2(i2 ? 4 : 14)] }));
  i2 ? (x2.add(new J(n2, {}, { ...s2(r2.px[2]), align: `center` }, D(`ui.guild.uyWeek`), 1.15)), x2.add(new J(n2, {}, { ...s2(r2.px[2]), align: `center` }, `${O(t2.uy.me)} · ${h2}`, 1.15))) : x2.add(new R(n2, { shrink: 1 }, s2(r2.px[2]), `${D(`ui.guild.uyWeek`)} ${O(t2.uy.me)} · ${h2}`));
  let S2 = x2.add(new z(n2, { dir: `row`, align: `center`, justify: `center`, gap: o2(i2 ? 1 : 10) }));
  S2.add(new R(n2, { shrink: 0 }, s2(r2.px[3], 800), D(`ui.guild.warsOf`, { n: t2.wars.length, cap: g(t2.exp) }))), S2.add(new Gt(n2, {}, D(`ui.guild.tab.war`), qa(), Math.round(o2(r2.coin))));
}
var no = `art/guild-sonmon-v4`, ro = [0.4785, 0.49], io = `art/guild-sonmon-tam-d`, ao = [0.5, 0.606], oo = `#0e1a44`, so = `#f9b934`, co = (e2, t2, n2, r2 = oo) => new H(e2, { w: t2, h: n2, shrink: 0 }, (e3, t3, n3, i2) => {
  e3.strokeStyle = r2, e3.lineWidth = n3 * 0.32, e3.lineCap = `round`, e3.lineJoin = `round`;
  let a2 = e3.lineWidth / 2;
  e3.beginPath(), e3.moveTo(a2, a2), e3.lineTo(n3 - a2, i2 / 2), e3.lineTo(a2, i2 - a2), e3.stroke();
}), lo = (e2, t2, n2) => new H(e2, { w: 2 * n2 + t2, h: t2 }, (e3, r2) => {
  e3.fillStyle = F.navy900;
  for (let i2 = 0; i2 < 3; i2++) e3.beginPath(), e3.arc((t2 / 2 + i2 * n2) * r2, t2 / 2 * r2, t2 / 2 * r2, 0, Math.PI * 2), e3.fill();
}), uo = (e2, t2) => new H(e2, { w: t2, h: t2 }, (e3, t3, n2) => {
  e3.translate(n2 / 2, n2 / 2), e3.rotate(Math.PI / 4), e3.fillStyle = F.navy900;
  let r2 = n2 * 0.3, i2 = -n2 * 0.6, a2 = n2 * 0.28;
  e3.beginPath(), e3.roundRect(-r2 / 2, i2, r2, n2 * 0.17, r2 * 0.3), e3.fill(), e3.fillRect(-r2 / 2, i2 + n2 * 0.23, r2, a2 - (i2 + n2 * 0.23)), e3.beginPath(), e3.moveTo(-r2 / 2, a2 + n2 * 0.05), e3.lineTo(r2 / 2, a2 + n2 * 0.05), e3.lineTo(0, n2 * 0.66), e3.closePath(), e3.fill();
}), fo = (e2, t2, n2, r2 = `#2fae4e`) => new H(e2, { w: t2, h: n2, shrink: 0 }, (e3, t3, n3, i2) => {
  e3.fillStyle = r2, e3.strokeStyle = r2, e3.lineJoin = `round`, e3.lineWidth = n3 * 0.14;
  let a2 = e3.lineWidth / 2;
  e3.beginPath(), e3.moveTo(n3 / 2, a2), e3.lineTo(n3 - a2, i2 - a2), e3.lineTo(a2, i2 - a2), e3.closePath(), e3.fill(), e3.stroke();
}), po = (e2, t2, n2) => new H(e2, { w: t2, h: n2, shrink: 0 }, (e3, t3, n3, r2) => {
  e3.fillStyle = `#e4e8f0`, e3.fillRect(0, 0, n3, r2);
}), mo = (e2, t2, n2, r2, i2) => {
  let a2 = new z(e2, { dir: `row`, align: `center`, gap: i2 });
  return a2.add(Zn(e2, r2)), a2.add(new R(e2, { shrink: 1 }, { px: n2, weight: 900, color: oo }, t2)), a2;
}, ho = class extends z {
  bar;
  constructor(e2, t2, n2, r2, i2, a2) {
    super(e2, { dir: `row`, align: `center`, justify: `center`, ...t2 }), this.bar = this.add(new H(e2, { abs: { x: 0, y: 0 }, h: t2.h }, (e3, t3, r3, i3) => {
      let o2 = a2.rim * t3, s2 = Math.max(0, Math.min(1, n2));
      if (e3.fillStyle = a2.edge, e3.beginPath(), e3.roundRect(0, 0, r3, i3, i3 / 2), e3.fill(), e3.fillStyle = a2.track, e3.beginPath(), e3.roundRect(o2, o2, r3 - 2 * o2, i3 - 2 * o2, i3 / 2 - o2), e3.fill(), s2 <= 0) return;
      let c2 = i3 - 2 * o2, l2 = Math.max(c2, (r3 - 2 * o2) * s2), u2 = e3.createLinearGradient(0, o2, 0, i3 - o2);
      u2.addColorStop(0, a2.fill[0]), u2.addColorStop(1, a2.fill[1]), e3.fillStyle = u2, e3.beginPath(), e3.roundRect(o2, o2, l2, c2, c2 / 2), e3.fill(), e3.fillStyle = `rgba(255,255,255,0.4)`, e3.beginPath(), e3.roundRect(o2 + c2 * 0.3, o2 + c2 * 0.14, Math.max(0, l2 - c2 * 0.6), c2 * 0.22, c2 * 0.11), e3.fill();
    })), this.add(new R(e2, { shrink: 1 }, { px: i2, weight: 800, color: a2.ink }, r2));
  }
  arrange(e2, t2, n2, r2) {
    this.bar.lay.w = n2, this.bar.measure(), super.arrange(e2, t2, n2, r2);
  }
}, go = (e2) => ({ rim: e2, edge: `#bcc3cf`, track: `#dae3ee`, fill: [`#55bdff`, `#1f96f0`], ink: oo });
function _o(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = (t3) => e2.crash(t3), s2 = k.narrow, c2 = Y, l2 = () => {
    let t3 = Fn(e2);
    return e2.inner() + t3[1] + t3[3];
  }, u2 = t2.add(new Yn(a2, {}, s2 ? 370.7 : 910, s2 ? 505 : 637.5, s2 ? l2() / Vn(a2, 370.7) : Math.min(1, l2() / Vn(a2, 910)))), d2 = (e3) => u2.L(e3), f2 = (e3) => u2.F(e3), p2 = 0;
  u2.area = (t3, n3, r3, a3) => {
    let [o3, c3] = u2.parent ? Kn(e2, u2.parent) : [0, 0], f3 = Fn(e2), m3 = o3 + t3, h2 = c3 + n3;
    return s2 ? (p2 = Math.max(0, h2 - i2.navBottom() - d2(5)), [-m3, -p2, l2(), a3 + p2 + f3[2]]) : [-m3, -h2, l2(), h2 + a3 + f3[2]];
  };
  let m2 = s2 ? void 0 : () => i2.navRight() + d2(1) - d2(174), g2 = s2 ? void 0 : () => Math.max(0, (l2() - d2(910)) / 2), _2 = s2 ? u2.put(new z(a2, { dir: `col`, align: `stretch`, w: d2(354.5) }), 8.3, 233) : null, y2 = () => 0;
  u2.fill = s2 ? () => (_2.measure(), d2(233) + _2.mh + d2(8) - p2 - Fn(e2)[2]) : (t3) => Math.max(t3 - Fn(e2)[0] - Fn(e2)[2] + y2(), e2.bodyMax());
  let b2 = null;
  u2.after = () => {
    if (!b2) return;
    let [t3, n3] = Kn(e2, b2), r3 = [t3 + b2.w / 2, n3 + b2.h / 2];
    if (s2) {
      let e3 = i2.navBottom() + d2(5);
      i2.place([0, e3, l2(), d2(173.6)], r3, { url: no, size: d2(410), uv: ro, aspect: 1, fade: d2(23.4) });
      return;
    }
    let a3 = i2.navRight() + d2(1), o3 = Se(io);
    i2.place([a3, 0, l2() - a3, d2(276)], r3, { url: o3 ? io : no, size: 0, uv: o3 ? ao : ro, aspect: o3 ? 16 / 9 : 1, fade: d2(43.5) });
  };
  let x2 = null, S2 = null;
  if (_2) {
    S2 = _2.add(new z(a2, { dir: `row`, align: `stretch` }));
    let e3 = S2.add(new z(a2, { dir: `col`, align: `stretch`, w: d2(104.7) }));
    e3.add(new z(a2, { pad: [0, 0, 0, d2(2.5)] })).add(mo(a2, D(`ui.guild.notice`), f2(12.7), d2(11.5), d2(7))), e3.add(new z(a2, { pad: [d2(4), 0, 0, d2(0.7)] })).add(po(a2, d2(101.8), d2(1.2))), x2 = e3.add(new z(a2, { dir: `col`, align: `stretch` })), S2.add(new z(a2, { w: d2(14.1), dir: `row`, justify: `center`, pad: [d2(22), 0, 0, 0] })).add(new H(a2, { w: d2(1.2), grow: 1 }, (e4, t3, n3, r3) => {
      e4.fillStyle = `#e4e8f0`, e4.fillRect(0, 0, n3, r3);
    }));
  }
  let C2 = u2.layer();
  G(C2, () => {
    let e3 = c2();
    return JSON.stringify([e3.name, e3.emblem, e3.level, e3.exp, e3.members.length, e3.me.rank, e3.me.contribution, e3.notice, mr(e3), v.notice(e3.me.rank)]);
  }, () => {
    let e3 = c2(), t3 = e3.me, n3 = or(e3), r3 = n3.label.includes(` · `) ? n3.label.slice(n3.label.lastIndexOf(` · `) + 3) : n3.label, i3 = new R(a2, {}, Un(f2(s2 ? 19.5 : 33), s2 ? 19.5 : 33, `#ffffff`, 0.16, 900), e3.name);
    pt(i3, f2(s2 ? 19.5 : 33), d2(s2 ? 300 : 480), 0.6);
    let o3 = new L(a2, { dir: `row`, align: `center`, justify: `center`, minW: d2(s2 ? 64.6 : 96), h: d2(s2 ? 18 : 30), pad: [0, d2(s2 ? 7 : 12)] }, s2 ? `gi-rank-m` : `gi-rank-d`, s2 ? Wn(d2(9)) : Gn(d2(15)));
    if (o3.add(new R(a2, { shrink: 1 }, { px: f2(s2 ? 11 : 16.1), weight: 800, color: oo }, D(`ui.guildRank.${t3.rank}`))), s2) u2.put(i3, 10.5, 17.9, { ay: 0.5, to: C2 }), u2.put(o3, 7.9, 30.7, { to: C2 });
    else {
      let e4 = u2.put(new z(a2, { dir: `row`, align: `center`, gap: d2(19.5) }), 189, 29, { ay: 0.5, to: C2, dx: m2 });
      e4.add(i3), e4.add(o3);
    }
    let l3 = u2.put(new W(a2, { w: d2(s2 ? 29.6 : 56), h: d2(s2 ? 21.3 : 34.5) }, { variant: `line`, tip: D(`ui.guild.more`) }, () => vo(l3)), s2 ? 9 : 18, s2 ? 8.7 : 12, { right: true, ax: 1, to: C2 });
    l3.add(lo(a2, d2(s2 ? 2.5 : 3.75), d2(s2 ? 4.15 : 7.1)));
    let p3 = d2(s2 ? 77.6 : 131), h2 = p3 / 0.92, _3 = (h2 - p3) / 2;
    b2 = u2.put(new z(a2, { w: h2, h: h2 }), s2 ? 186.5 : 525.75, s2 ? 110.3 : 179.25, { ax: 0.5, ay: 0.5, to: C2, dx: m2 }), b2.add(new H(a2, { abs: { x: h2 * 0.16, y: h2 - _3 - d2(s2 ? 5 : 9) }, w: h2 * 0.68, h: d2(s2 ? 10 : 18) }, (e4, t4, n4, r4) => {
      e4.translate(n4 / 2, r4 / 2), e4.scale(n4 / 2, r4 / 2);
      let i4 = e4.createRadialGradient(0, 0, 0, 0, 0, 1);
      i4.addColorStop(0, `rgba(26,36,70,0.42)`), i4.addColorStop(0.6, `rgba(26,36,70,0.26)`), i4.addColorStop(1, `rgba(26,36,70,0)`), e4.fillStyle = i4, e4.fillRect(-1, -1, 2, 2);
    }));
    let y3 = b2.add(new Sn(a2, { abs: { x: 0, y: 0 } }, { id: e3.id, emblem: e3.emblem, size: h2, level: e3.level })), S3 = y3.lv?.parent, w3 = d2(s2 ? 23.8 : 37.5);
    if (S3 && (S3.lay.abs = { x: h2 / 2 + d2(s2 ? 22.7 : 50) - w3 / 2, y: h2 / 2 + d2(s2 ? 27.4 : 46.5) - w3 / 2 }, S3.lay.w = S3.lay.h = S3.lay.minW = w3, S3.lay.pad = 0, S3.setSkin(`gb-lv`, { r: B.pill, border: [Math.max(1.5, w3 * 0.06), `#9a6c10`], fill: [[0, `#ffe58a`], [1, `#f5bb2c`]], drop: [[1, 2, I(0.25)]] }), y3.lv.style({ px: f2(s2 ? 14.5 : 23), weight: 900, color: V.title })), v.emblem(t3.rank)) {
      let e4 = d2(s2 ? 22.4 : 42.75), [t4, n4] = s2 ? [43.1, 35.6] : [-69.75, 39.75];
      b2.add(new L(a2, { abs: { x: h2 / 2 + d2(t4) - e4 / 2, y: h2 / 2 + d2(n4) - e4 / 2 }, w: e4, h: e4, dir: `row`, align: `center`, justify: `center` }, `gb-pen`, { r: B.pill, fill: [[0, `#ffffff`], [1, `#eef2f8`]], drop: [[1, 3, I(0.3)]] })).add(s2 ? uo(a2, e4 * 0.55) : new ct(a2, Math.round(e4 * 0.66), `feather`)), b2.onTap(() => yo(b2));
    }
    let ee2 = u2.put(new z(a2, { dir: `row`, align: `end`, gap: d2(s2 ? 4 : 5) }), s2 ? 13.4 : 455, s2 ? 179.5 : 291, { ax: s2 ? 0 : 0.5, ay: 0.5, to: C2, dx: g2 });
    ee2.add(new R(a2, {}, Un(f2(s2 ? 22.6 : 36), s2 ? 22.6 : 36, so, 0.15, 900), D(`ui.guild.level`, { n: e3.level })));
    let T2 = ee2.add(new R(a2, { shrink: 1, dy: -d2(s2 ? 3.4 : 6.3) }, { px: f2(s2 ? 13.6 : 25.5), weight: 800, color: oo }, `· ${D(`ui.guild.statLine`, { members: `${e3.members.length}/${ce(e3.level)}`, contrib: O(t3.contribution) })}`));
    pt(T2, f2(s2 ? 13.6 : 25.5), d2(s2 ? 262 : 620), 0.6), u2.put(new ho(a2, { w: d2(s2 ? 243 : 517.5), h: d2(s2 ? 16.6 : 25.5) }, n3.value / Math.max(1, n3.max), r3, f2(s2 ? 11 : 16), go(d2(s2 ? 1.2 : 1.5))), s2 ? 12.3 : 132, s2 ? 199.6 : 319.5, { to: C2 });
    let E2 = u2.put(new Hn(a2, d2(s2 ? 100.7 : 169.5), d2(s2 ? 21.7 : 38), { variant: `line`, round: true, text: D(`ui.guild.buffChip`, { n: e3.level }), px: f2(s2 ? 10.25 : 16.7), ink: oo, gap: d2(s2 ? 4 : 8), tail: co(a2, d2(s2 ? 4.6 : 7), d2(s2 ? 7.6 : 12)) }, () => Eo(E2, e3.level)), s2 ? 264.3 : 664.5, s2 ? 196.7 : 312.75, { to: C2 });
    pt(E2.label, f2(s2 ? 10.25 : 16.7), d2(s2 ? 80.7 : 133.5), 0.7), s2 || (u2.put(mo(a2, D(`ui.guild.notice`), f2(20), d2(13.5), d2(12.5)), 25.5, 374.25, { ay: 0.5, to: C2 }), u2.put(po(a2, d2(407.25), d2(1.5)), 22.5, 388.5, { to: C2 })), x2?.clear(), xo(u2, x2 ?? C2, s2);
  }, o2), jr(), t2.c.once(`destroy`, lt(3e4, jr));
  let w2 = new z(a2, { dir: `col`, align: `stretch`, gap: d2(s2 ? 7 : 0) });
  if (G(w2, () => {
    let e3 = c2(), t3 = He(ir()).tv, n3 = ga(e3);
    return JSON.stringify([t3.done, t3.ready, e3.boss.live, e3.boss.today, e3.me.rank, n3?.id, n3?.phase, n3?.startsAt, n3?.endsAt, _a(e3).map((e4) => [e4.enemyId, e4.kills, e4.deaths]), e3.level >= 10 && le.map((t4) => h(e3.exp, t4.id))]);
  }, () => wo(w2, u2, n2, r2, o2), o2), _2 && S2) {
    let n3 = S2.add(new z(a2, { dir: `col`, align: `stretch`, w: d2(235.7) }));
    n3.add(new z(a2, { pad: [0, 0, 0, d2(2.9)] })).add(mo(a2, D(`ui.guild.today`), f2(12.7), d2(11.5), d2(7))), n3.add(new z(a2, { pad: [d2(4), 0, 0, d2(1.1)] })).add(po(a2, d2(233.2), d2(1.2))), n3.add(new z(a2, { h: d2(7.2) })), n3.add(w2);
    let i3 = Pt(e2, t2, new z(a2, { dir: `col`, align: `stretch`, grow: 1, w: 0, gap: d2(5) })), [, s3, , c3] = e2.foot.lay.pad;
    To(i3, u2, r2, o2, l2() - s3 - c3);
  } else {
    u2.put(mo(a2, D(`ui.guild.today`), f2(20), d2(13.5), d2(12.5)), 480, 374.25, { ay: 0.5 }), u2.put(po(a2, d2(405), d2(1.5)), 477.75, 388.5);
    let e3 = u2.put(new z(a2, { dir: `col`, align: `stretch`, w: d2(417.75) }), 472.5, 395);
    e3.add(w2), y2 = () => (e3.measure(), Math.max(0, e3.mh - d2(149))), To(null, u2, r2, o2);
  }
}
var vo = () => {
}, yo = () => {
};
function bo(e2, t2) {
  vo = e2, yo = t2;
}
function xo(e2, t2, n2) {
  let r2 = e2.root, i2 = Y(), a2 = (t3) => e2.L(t3), o2 = (t3) => e2.F(t3), s2 = mr(i2), c2 = v.notice(i2.me.rank), l2 = (e3, t3, n3) => {
    s2 && e3.add(new yt(t3, {}, { name: s2.name, sect: s2.sect, gender: s2.gender, realm: s2.realm, size: n3, ring: `realm` }));
  }, u2 = i2.notice || D(`ui.guild.noticeNone`), d2 = i2.notice ? oo : V.sub, f2 = (e3) => {
    i2.notice && e3.onTap(() => So(e3));
  };
  if (!n2) {
    l2(e2.put(new z(r2, { w: a2(78), h: a2(78) }), 63.75, 462, { ax: 0.5, ay: 0.5, to: t2 }), r2, a2(78));
    let n3 = a2(316.5), i3 = e2.put(new L(r2, { dir: `col`, align: `stretch`, w: n3, h: a2(106.5), pad: [a2(9.8), a2(12), 0, a2(4.5)] }, `gi-bub-d`, { r: a2(12), fill: `#f1f5fb`, border: [1.5, `#dde2ea`], drop: [[1, 2, I(0.07)]] }), 122.25, 406.5, { to: t2 });
    i3.add(new H(r2, { abs: { x: -a2(9.5), y: a2(56.25) - a2(9) }, w: a2(11), h: a2(18) }, (e3, t3, n4, r3) => {
      e3.fillStyle = `#f1f5fb`, e3.strokeStyle = `#dde2ea`, e3.lineWidth = 1.5 * t3, e3.beginPath(), e3.moveTo(n4, 0), e3.lineTo(e3.lineWidth, r3 / 2), e3.lineTo(n4, r3), e3.fill(), e3.stroke(), e3.fillRect(n4 - 2 * t3, 1.5 * t3, 2.5 * t3, r3 - 3 * t3);
    })), s2 && pt(i3.add(new R(r2, {}, { px: o2(15.9), weight: 800, color: oo }, `${D(`ui.guildRank.0`)} · ${s2.name}`)), o2(15.9), n3 - a2(16.5 + (c2 ? 40 : 0)), 0.6), i3.add(new z(r2, { dir: `col`, align: `stretch`, pad: [a2(3.4), 0, 0, a2(12.75)] })).add(new ft(r2, {}, { px: o2(17), weight: 500, color: d2 }, 20.25 / 17, 3, u2)).setWrap(n3 - a2(29.25)), c2 && i3.add(new W(r2, { abs: { r: a2(2.25), y: -a2(7.5) }, w: a2(34.5), h: a2(28.5) }, { variant: `line`, skin: Jn, icon: `feather`, iconSize: a2(21), tip: D(`ui.guild.noticeEdit`) }, () => Co(i3))), f2(i3);
    return;
  }
  let p2 = t2.add(new z(r2, { dir: `row`, justify: `center`, pad: [a2(5.5), 0, 0, 0] })).add(new z(r2, { w: a2(65), h: s2 || c2 ? a2(65) : 0 }));
  if (l2(p2, r2, a2(65)), c2) {
    let e3 = a2(19), t3 = p2.add(new L(r2, { abs: { x: a2(63.2) - e3 / 2, y: a2(52.9) - e3 / 2 }, w: e3, h: e3, dir: `row`, align: `center`, justify: `center` }, `gi-npen`, { r: B.pill, fill: [[0, `#ffffff`], [1, `#eef2f8`]], drop: [[1, 2, I(0.3)]] }));
    t3.add(uo(r2, e3 * 0.6)), t3.onTap(() => Co(t3));
  }
  s2 && pt(t2.add(new z(r2, { dir: `row`, justify: `center`, pad: [a2(4.5), 0, 0, 0] })).add(new R(r2, {}, { px: o2(9.4), weight: 800, color: oo }, `${D(`ui.guildRank.0`)} · ${s2.name}`)), o2(9.4), a2(104.7), 0.6);
  let m2 = t2.add(new z(r2, { dir: `col`, align: `stretch`, pad: [a2(3.4), 0, 0, 0] })).add(new L(r2, { dir: `col`, align: `stretch`, pad: [a2(5), a2(5), a2(5.5), a2(9.5)], minH: a2(40) }, `gi-well`, { r: a2(7.2), fill: `#eef2f7`, border: [1, `#dde2ea`] }));
  m2.add(new ft(r2, {}, { px: o2(10.2), weight: 500, color: d2 }, 12.6 / 10.2, 6, u2)).setWrap(a2(88.2)), f2(m2);
}
function So(e2) {
  let t2 = mr(Y());
  Xt(e2.scene, U(e2), { width: 340, title: D(`ui.guild.notice`), icon: `scroll-unfurled` }, (e3, n2, r2) => {
    let i2 = e3.add(new z(r2, { dir: `row`, align: `start`, gap: 8 }));
    t2 && i2.add(new z(r2, { pad: [2, 0, 0, 0] })).add(new yt(r2, {}, { name: t2.name, sect: t2.sect, gender: t2.gender, realm: t2.realm, size: 34, ring: `realm` })), i2.add(new J(r2, { grow: 1, shrink: 1 }, { px: r2.fs(`sm`), weight: 500, color: V.body }, Y().notice ?? ``, 1.45));
  });
}
function Co(e2) {
  let t2 = Y().notice ?? ``;
  Xt(e2.scene, U(e2), { width: 360, title: D(`ui.guild.noticeEdit`), icon: `scroll-unfurled` }, (e3, n2, r2) => {
    let i2 = () => {
      P(`guildNotice`, { text: t2 }), ht();
    }, a2 = e3.add(new dn(r2, {}, { value: t2, size: `md`, maxlength: 120, count: { max: 120 }, onInput: (e4) => {
      t2 = e4;
    }, onEnter: i2 }));
    n2.lay.justify = `center`, n2.add(new W(r2, { grow: 1 }, { size: `lg`, variant: `gold`, icon: `feather`, text: D(`ui.guild.save`) }, i2)), a2.focus();
  });
}
function wo(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = k.narrow, s2 = Y(), c2 = He(ir()).tv, l2 = (e3) => t2.L(e3), u2 = (e3) => t2.F(e3), d2 = o2 ? { ...Gn(l2(7)), border: [1, `#d6dce6`] } : { r: l2(4), fill: `#ffffff`, border: [1, `#e3e7ee`], drop: [[1, 1.5, I(0.05)]] }, p2 = (t3, n3, r3) => {
    let i3 = e2.add(new L(a2, { dir: `row`, align: `center`, h: l2(o2 ? 36 : 33.75), gap: 0, pad: o2 ? [0, l2(7.6), 0, l2(7.2)] : [0, l2(10.5), 0, l2(8.25)] }, o2 ? `gi-row-m` : `gi-row-d`, d2));
    i3.add(new z(a2, { w: l2(o2 ? 25 : 31), shrink: 0, dir: `row`, justify: `center` })).add(new tn(a2, t3, l2(o2 ? 25 : 31))), i3.add(new z(a2, { w: l2(o2 ? 10.7 : 29), shrink: 0 }));
    let s3 = i3.add(new z(a2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1, w: 0 })), c3 = s3.add(new R(a2, { shrink: 1 }, { px: u2(o2 ? 11.3 : 17.6), weight: 800, color: oo }, n3)), f2 = i3.add(new z(a2, { dir: `row`, align: `center`, gap: l2(o2 ? 5 : 17.25), shrink: 0 }));
    return r3 && i3.onTap(r3), { ln: i3, tx: s3, trail: f2, fit: () => {
      f2.measure(), pt(c3, u2(o2 ? 11.3 : 17.6), l2(o2 ? 195.9 - 10.7 - 4 : 333) - f2.mw, 0.6);
    } };
  }, m2 = (e3, t3, n3, r3 = 800) => {
    let i3 = e3.trail;
    n3 && i3.add(new st(a2)), t3 && i3.add(new R(a2, { shrink: 0 }, { px: u2(o2 ? 12.1 : 17.5), weight: r3, color: oo }, t3)), i3.add(co(a2, l2(o2 ? 5 : 7.5), l2(o2 ? 8 : 12.75))), e3.fit();
  };
  m2(p2(`scroll-quill`, D(`ui.gtask.title`), () => {
    n2.tab = `act`;
  }), `${c2.done.filter(Boolean).length}/${c2.keys.length}`, !!c2.ready);
  let g2 = p2(`crowned-skull`, M.vault(_e.id)), _2 = g2.trail;
  if (_2.lay.pad = [0, -l2(o2 ? 5.5 : 12), 0, 0], s2.boss.live || !s2.boss.today && f(s2.me.rank)) {
    let e3 = _2.add(new Hn(a2, l2(o2 ? 62 : 103.5), l2(o2 ? 22 : 30.75), { variant: `line`, text: s2.boss.live ? D(`ui.gboss.join`) : D(`ui.gboss.openShort`), px: u2(o2 ? 11.3 : 16.3), ink: oo }, () => r2.boss.run(() => P(`guildBoss`, {}), s2.boss.live ? {} : { until: () => !!j.guild?.boss.live })));
    pt(e3.label, u2(o2 ? 11.3 : 16.3), l2(o2 ? 54 : 89.5), 0.6), q(e3, () => {
      e3.set({ busy: r2.boss.on });
    }, i2);
  } else _2.add(new St(a2, {}, { text: s2.boss.today ? D(`ui.gboss.done`) : D(`ui.gboss.wait`), tone: `muted` }));
  g2.fit();
  let v2 = ga(s2);
  if (v2) {
    let e3 = p2(v2.glyph, v2.name, () => {
      v2.id === `tranMon` ? v2.go?.() : Oe(v2.id);
    }), t3 = (o2 ? e3.tx : e3.trail).add(new R(a2, {}, { px: u2(o2 ? 10.8 : 16.5), weight: o2 ? 700 : 500, color: o2 ? `#737b8f` : oo }, ` `));
    q(t3, () => {
      N.now;
      let n3 = Pr(v2);
      t3.text = n3.text, t3.style({ color: n3.live ? V.down : o2 ? `#737b8f` : oo, weight: n3.live ? 800 : o2 ? 700 : 500 }), o2 || e3.fit();
    }, i2), m2(e3);
  }
  for (let e3 of _a(s2)) m2(p2(`crossed-swords`, e3.attacker ? D(`ui.guild.warDeclared`, { name: e3.enemy }) : D(`ui.guild.warIncoming`, { name: e3.enemy }), () => {
    n2.tab = `war`;
  }), `${e3.kills} – ${e3.deaths}`);
  if (s2.level >= 10) {
    let e3 = le.filter((e4) => h(s2.exp, e4.id)).length, t3 = p2(`pagoda`, D(`ui.guild.halls`), () => bt(a2.scene, U(t3.ln), (e4, t4, n3) => {
      en(e4, n3, 312, { icon: `pagoda` }, D(`ui.guild.halls`));
      for (let t5 of le) {
        let r3 = h(Y().exp, t5.id), i3 = e4.add(new Tt(n3, {}, { icon: sr[t5.id], iconSize: 20, title: D(`ui.guild.hall.${t5.id}`), sub: D(`ui.guild.hallDesc.${t5.id}`), muted: !r3 }));
        r3 ? i3.trail.add(new St(n3, {}, { text: D(`ui.guild.hallBuilt`), tone: `success`, icon: `check-mark` })) : i3.trail.add(new R(n3, {}, { px: n3.fs(`xs`), weight: 500, color: V.sub }, D(`ui.guild.hallAt`, { n: O(t5.exp) })));
      }
    }, { width: 340 }));
    m2(t3, `${e3}/${le.length}`);
  }
}
function To(e2, t2, n2, r2, i2 = 0) {
  let a2 = t2.root, o2 = (e3) => t2.L(e3), s2 = (e3) => t2.F(e3), c2 = Y, l2 = !!e2, u2 = o2(10.7), d2 = new R(a2, {}, { px: s2(l2 ? 10.8 : 14), weight: l2 ? 800 : 700, color: l2 ? oo : `#26325a` });
  q(d2, () => {
    let e3 = c2();
    d2.text = `${D(`ui.guild.donateToday`, { n: Ie(e3.me.donated), cap: Ie(e3.me.donateCap) })}${e3.me.ngocToday ? ` · ${D(`ui.guild.donateNgocDone`)}` : ``}`, pt(d2, s2(l2 ? 10.8 : 14), o2(l2 ? 340 : 270), 0.7);
  }, r2);
  let f2 = l2 ? Math.min(o2(172.2), (i2 - u2) / 2) : o2(282), p2 = o2(l2 ? 39.7 : 60), m2 = o2(l2 ? 26 : 40), h2 = new Hn(a2, f2, p2, { variant: `line`, icon: `gems`, iconSize: m2, text: D(`ui.guild.donate`), px: s2(l2 ? 16.5 : 23), ink: oo, gap: o2(l2 ? 9 : 15) }, () => {
    let e3 = c2(), t3 = lr(e3), r3 = A.linhThach ?? 0;
    if (t3.length && !t3.some(ur) && e3.me.ngocToday) {
      Nt(a2.scene, U(h2), r3, Math.min(...t3));
      return;
    }
    va(h2, fr(e3), n2);
  });
  pt(h2.label, s2(l2 ? 16.5 : 23), f2 - o2(l2 ? 46 : 80), 0.7), q(h2, () => {
    let e3 = c2(), t3 = A.linhThach ?? 0, r3 = lr(e3), i3 = !r3.some(ur) && e3.me.ngocToday, a3 = r3.length ? D(`ui.why.need`, { item: D(`ui.money.linhThach`), n: O(Math.min(...r3)), have: O(t3) }) : D(`ui.guild.donateNgocDone`);
    h2.set({ busy: n2.donate.on, disabled: i3 && !r3.length, reason: a3 });
  }, r2);
  let g2 = f2, _2 = new z(a2, { w: g2, h: p2 });
  if (G(_2, () => `${!!j.guild?.me}|${!!j.guild?.me?.signedToday}`, () => {
    let e3 = j.guild?.me;
    if (!e3) return;
    let t3 = s2(l2 ? 14.8 : 23);
    if (e3.signedToday) {
      pt(_2.add(new Hn(a2, g2, p2, { variant: `line`, icon: `check-mark`, iconSize: o2(l2 ? 20 : 32), text: D(`ui.guild.signed`), px: t3 * 0.8, ink: F.jade700, gap: o2(l2 ? 6 : 10), disabled: true, offLive: true, reason: D(`ui.guild.signed`) })).label, t3 * 0.8, g2 - o2(l2 ? 40 : 70), 0.7);
      return;
    }
    let n3 = new qe(), i3 = _2.add(new Hn(a2, g2, p2, { variant: `gold`, icon: `scroll-unfurled`, iconSize: m2, text: D(`ui.guild.signPlus`, { n: 20 }), px: t3, ink: oo, gap: o2(l2 ? 9 : 15) }, () => n3.run(() => P(`guildSign`, {}), { until: () => !!j.guild?.me.signedToday })));
    q(i3, () => {
      i3.set({ busy: n3.on });
    }, r2), i3.c.once(`destroy`, () => n3.done()), pt(i3.label, t3, g2 - o2(l2 ? 46 : 80), 0.7);
  }, r2), e2) {
    e2.add(d2);
    let t3 = e2.add(new z(a2, { dir: `row`, align: `center`, justify: `center`, gap: u2 }));
    t3.add(h2), t3.add(_2);
    return;
  }
  t2.put(d2, 35.25, 579.4, { ay: 0.5, band: 2 }), t2.put(h2, 316.5, 549, { band: 2 }), t2.put(_2, 611.25, 549, { band: 2 });
}
function Eo(e2, t2) {
  bt(e2.scene, U(e2), (e3, n2, r2) => {
    en(e3, r2, 332, { icon: `sparkles` }, D(`ui.guild.buff`, { n: t2 }));
    let i2 = e3.add(new z(r2, { dir: `col`, align: `stretch`, gap: 8, pad: [4, 0, 2, 0] }));
    for (let e4 of cr(t2)) {
      let t3 = i2.add(new z(r2, { dir: `row`, align: `center`, gap: 10, minH: 30 }));
      t3.add(new tn(r2, `sparkles`, 26)), t3.add(new R(r2, { shrink: 1, grow: 1, w: 0 }, { px: r2.fs(`lg`), weight: 800, color: oo }, e4.now)), e4.next && (t3.add(fo(r2, 13, 11)), t3.add(new R(r2, { shrink: 0 }, { px: r2.fs(`lg`), weight: 800, color: `#2fae4e` }, e4.next)));
    }
    e3.add(new z(r2, { h: 1, pad: [2, 0] })).add(po(r2, 332, 1)), e3.add(new J(r2, {}, { px: r2.fs(`sm`), weight: 500, color: V.sub }, t2 < 10 ? D(`ui.guild.buffNext`, { n: t2 + 1 }) : D(`ui.guild.buffNoteFull`, { n: ce(t2) })));
  }, { width: 360, place: `side`, cloud: false });
}
var Do = { id: `guild`, title: () => j.guild ? D(`ui.win.guildNamed`, { name: j.guild.name }) : D(`ui.win.guild`), icon: `pagoda`, width: 920, phoneFrame: 634, make: Oo };
function Oo(e2) {
  let n2 = e2.root, r2 = er(), i2 = tr(), a2 = (t2) => e2.crash(t2);
  e2.onDispose(() => Object.values(i2).forEach((e3) => e3.done())), e2.onOpen(() => P(`guildOpen`, {}));
  let o2 = (e3) => {
    let t2 = nr(e3);
    r2.tab = t2.tab, t2.sub && (r2.sub = t2.sub);
  };
  o2(Ae.guildTab ?? `info`), e2.watch(() => {
    let e3 = Ae.guildTab;
    e3 && t(() => {
      o2(e3), Ae.guildTab = null;
    });
  });
  let s2 = !!j.guild, c2 = false;
  if (e2.bindTitle(() => {
    let e3 = j.guild;
    return e3 ? D(`ui.win.guildNamed`, { name: e3.name }) : D(`ui.win.guild`);
  }), e2.watch(() => {
    !!j.guild !== s2 && !c2 && (c2 = true, t(() => e2.scene.events.once(`postupdate`, () => e2.scene.rebuild())));
  }), !j.guild) {
    zi(e2, e2.body.content.add(new z(n2, { dir: `col`, align: `stretch`, gap: 10 })), r2, i2);
    return;
  }
  let l2 = Mn(), u2 = e2.body.content.add(new ko(e2, l2 ? { dir: `col`, align: `stretch`, gap: 8 } : { dir: `row`, align: `start`, gap: 14 }));
  bo((e3) => Io(e3, Y()), Mo);
  let d2 = u2.add(new z(n2, { dir: `col`, align: `stretch`, shrink: 0 }));
  e2.body.hold(d2, () => l2 || r2.tab !== `act` && r2.tab !== `war`);
  let f2 = () => rr(j.guild, He(ir())).map(([e3, t2, n3]) => [e3, t2, n3.icon]), p2 = null, m2 = {}, h2 = ``;
  G(d2, () => f2().map((e3) => e3[1]).join(`|`), () => {
    h2 = ``, p2 = d2.add(new bn(n2, {}, { items: f2(), value: r2.tab, row: l2, dot: (e3) => !!m2[e3] }, (e3) => {
      r2.tab = e3;
    }));
  }, a2), q(d2, () => {
    let e3 = He(ir()), n3 = r2.tab;
    m2 = { info: e3.sign, act: e3.act > 0, members: e3.members > 0 };
    let i3 = `${n3}|${+e3.sign}${+(e3.act > 0)}${+(e3.members > 0)}`;
    i3 !== h2 && t(() => {
      h2 = i3, p2 && (p2.value = n3, p2.refresh());
    });
  }, a2);
  let g2 = u2.add(new z(n2, { dir: `col`, align: `stretch`, gap: 10, grow: 1, shrink: 1 })), _2 = Kr(e2);
  q(_2, () => {
    _2.shown = r2.tab === `contrib` && (k.narrow || k.short || r2.sub !== `shop`);
  }, a2), q(u2, () => {
    u2.art.shown = u2.fade.shown = r2.tab === `info` && !k.short && !!j.guild?.me;
  }, a2), G(g2, () => String(!!j.guild?.me), () => {
    if (!j.guild?.me) return;
    let t2 = g2.add(new z(n2, { dir: `col`, align: `stretch`, gap: 10, grow: 1, shrink: 1 }));
    zt(t2, () => r2.tab, (t3, n3) => {
      n3 === `members` ? Oa(e2, t3, r2, i2) : n3 === `war` ? za(e2, t3, r2, i2) : n3 === `act` ? ta(e2, t3, r2, i2) : n3 === `contrib` ? qr(e2, t3, r2, i2) : k.short ? (Ao(e2, t3), ma(e2, t3, r2, i2)) : _o(e2, t3, r2, i2, u2);
    }, { sc: e2.body, fail: a2 });
  }, a2);
}
var ko = class extends z {
  art;
  fade;
  win;
  constructor(e2, t2) {
    super(e2.root, t2), this.win = e2, this.art = this.add(new _t(e2.root, { abs: { x: 0, y: 0 } })), this.fade = this.add(new H(e2.root, { abs: { x: 0, y: 0 } }, (e3, t3, n2, r2) => {
      let i2 = e3.createLinearGradient(0, 0, 0, r2);
      i2.addColorStop(0, `rgba(255,255,255,0)`), i2.addColorStop(0.55, `rgba(255,255,255,0.75)`), i2.addColorStop(1, `#ffffff`), e3.fillStyle = i2, e3.fillRect(0, 0, n2, r2);
    })), this.art.shown = this.fade.shown = false;
  }
  place(e2, t2, n2) {
    let [r2, i2] = Kn(this.win, this), a2 = e2[0] - r2, o2 = e2[1] - i2;
    this.art.lay.abs = { x: a2, y: o2 }, this.art.lay.w = e2[2], this.art.lay.h = e2[3], this.art.measure(), this.art.arrange(a2, o2, e2[2], e2[3]);
    let s2 = o2 + e2[3] - n2.fade;
    this.fade.lay.abs = { x: a2, y: s2 }, this.fade.lay.w = e2[2], this.fade.lay.h = n2.fade + 1, this.fade.measure(), this.fade.arrange(a2, s2, e2[2], n2.fade + 1), Se(n2.url) && Ln(this.art, xe(n2.url), e2[2], e2[3], n2.size, n2.uv, [t2[0] - e2[0], t2[1] - e2[1]], n2.aspect);
  }
  navBottom() {
    let e2 = this.kids[2];
    if (!e2) return 0;
    let [, t2] = Kn(this.win, e2);
    return t2 + e2.h;
  }
  navRight() {
    let e2 = this.kids[2];
    if (!e2) return 0;
    let [t2] = Kn(this.win, e2);
    return t2 + e2.w;
  }
};
function Ao(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = zn(e2, t2, [0.5, 0.55], 128);
  G(i2, () => {
    let e3 = Y();
    return JSON.stringify([e3.name, e3.emblem, e3.level, e3.exp, e3.members.map((e4) => [e4.online, e4.rank]), e3.me.rank, e3.me.signedToday, e3.me.contribution, e3.me.total]);
  }, () => {
    let e3 = Y(), t3 = e3.me, a2 = new z(n2, { dir: `row`, align: `center`, gap: 0, shrink: 1 }), o2 = new z(n2, { w: 36, h: 36, abs: { x: 0, y: -2 } });
    o2.add(new Sn(n2, { abs: { x: 0, y: 0 } }, { id: e3.id, emblem: e3.emblem, size: 36, level: e3.level, shadows: [[3, 3, `rgba(20,30,60,0.35)`]] })), v.emblem(t3.rank) && (o2.add(new L(n2, { abs: { x: -3, b: -3 }, w: 16, h: 16, dir: `row`, align: `center`, justify: `center` }, `g-pen`, { r: B.pill, border: [2, `#ffffff`], fill: `#ffffff`, drop: [[2, 0, `rgba(20,30,60,0.3)`]] })).add(new ct(n2, 9, `feather`)), o2.onTap(() => Mo(o2))), a2.add(new z(n2, { dir: `col`, align: `start`, gap: 4, shrink: 1, pad: [0, 0, 0, 28] })).add(new Pn(n2, { shrink: 1 }, { tone: `gold`, size: `sm`, text: e3.name })), a2.add(o2);
    let s2 = or(e3), c2 = new ln(n2, { shrink: 1 }, 10, 4, `start`);
    [[`pagoda`, O(e3.level), D(`ui.guild.levelLabel`)], [`three-friends`, `${e3.members.length}/${ce(e3.level)}`, D(`ui.guild.memberLabel`)], [`trophy`, O(t3.contribution), D(`ui.guild.contribution`)]].forEach(([e4, t4, r3], i3) => {
      i3 && c2.add(new L(n2, { w: 1, h: 30 }, `g-fact-sep`, { r: 0, fill: F.sky300 })), Xn(c2, e4, t4, r3, `#ffffff`, true, false);
    });
    let l2 = new jo(n2, 10, s2.value / Math.max(1, s2.max), ``, `light`), u2 = new L(n2, { dir: `row`, align: `center`, gap: 6, pad: 3 }, `hud`, et.hud);
    if (t3.signedToday) u2.add(new St(n2, {}, { text: D(`ui.guild.signed`), tone: `success`, icon: `sparkles` }));
    else {
      let e4 = new qe(), t4 = u2.add(new W(n2, {}, { size: k.row, variant: `gold`, icon: `sparkles`, text: D(`ui.guild.sign`, { n: 20 }), dot: true, dims: { h: 28, pad: [0, 10] }, px: n2.fs(`sm`) }, () => e4.run(() => P(`guildSign`, {}), { until: () => !!j.guild?.me.signedToday })));
      q(t4, () => {
        t4.set({ busy: e4.on });
      }, r2), t4.c.once(`destroy`, () => e4.done());
    }
    let d2 = u2.add(new W(n2, {}, { size: k.row, variant: `line`, text: `···`, tip: D(`ui.guild.more`), dims: { w: 32, h: 28, pad: 0 }, px: n2.fs(`md`) }, () => Io(d2, e3))), f2 = i2.add(new z(n2, { dir: `row`, align: `center`, gap: 10 }));
    f2.add(a2), f2.add(new z(n2, { grow: 1 })), f2.add(u2), i2.add(new z(n2, { grow: 1 }));
    let p2 = i2.add(new L(n2, { dir: `col`, align: `stretch`, gap: 4, pad: [4, 6, 6, 6] }, `g-fact-band`, { r: B.lg, fill: [[0, `rgba(255,255,255,0.72)`], [1, `rgba(255,255,255,0.9)`]] })), m2 = p2.add(new z(n2, { dir: `row`, align: `end`, gap: 8 }));
    m2.add(c2), m2.add(new z(n2, { grow: 1 })), m2.add(new R(n2, {}, dt(n2.fs(`md`), `#ffffff`, 3.5), s2.label)), p2.add(new z(n2, { dir: `row` })).add(l2);
  }, r2);
}
var jo = class extends z {
  bar;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { dir: `row`, align: `center`, justify: `center`, h: t2, grow: 1, pad: [0, 10] }), this.bar = this.add(new H(e2, { abs: { x: 0, y: 0 }, h: t2 }, (e3, t3, r3, a2) => {
      let o2 = a2 / 2, s2 = Math.max(a2, r3 * Math.max(0, Math.min(1, n2)));
      if (e3.beginPath(), e3.roundRect(0, 0, r3, a2, o2), e3.fillStyle = i2 === `navy` ? `#1d3157` : F.sky100, e3.fill(), n2 > 0) {
        let n3 = e3.createLinearGradient(0, 0, 0, a2);
        n3.addColorStop(0, `#7cc4ff`), n3.addColorStop(1, F.sky500), e3.fillStyle = n3, e3.beginPath(), e3.roundRect(1.5 * t3, 1.5 * t3, s2 - 3 * t3, a2 - 3 * t3, o2 - 1.5 * t3), e3.fill();
      }
      e3.strokeStyle = i2 === `navy` ? F.navy900 : F.sky400, e3.lineWidth = 1.5 * t3, e3.beginPath(), e3.roundRect(0.75 * t3, 0.75 * t3, r3 - 1.5 * t3, a2 - 1.5 * t3, o2), e3.stroke();
    })), r2 && this.add(new R(e2, { shrink: 1 }, { px: e2.fs(`xs`), weight: 700, color: `#ffffff`, halo: F.navy900, stroke: 3, shadowY: 0 }, r2));
  }
  arrange(e2, t2, n2, r2) {
    this.bar.lay.w = n2, this.bar.measure(), super.arrange(e2, t2, n2, r2);
  }
};
function Mo(e2) {
  let t2 = j.guild;
  t2 && bt(e2.scene, U(e2), (e3, n2, r2) => {
    let i2 = en(e3, r2, 292, {}, D(`ui.guild.emblemPick`)), a2 = i2.head.add(new Sn(r2, { shrink: 0 }, { id: t2.id, emblem: t2.emblem, size: 48 }));
    i2.head.kids.splice(i2.head.kids.indexOf(a2), 1), i2.head.kids.unshift(a2), e3.add(new Dn(r2, {}, { value: t2.emblem, size: 44 }, (e4) => {
      e4 !== t2.emblem && P(`guildEmblem`, { emblem: e4 }), ht();
    }));
  }, { width: 380, place: `side` });
}
var No = (e2, t2) => new H(e2, { w: t2, h: t2 }, (e3, t3, n2) => {
  let r2 = n2 * 0.08, i2 = n2 * 0.1, a2 = n2 * 0.88, o2 = n2 * 0.09;
  e3.lineJoin = `round`, e3.lineWidth = o2 * 2;
  let s2 = () => {
    e3.beginPath(), e3.moveTo(n2 / 2, i2 + o2), e3.lineTo(n2 - r2 - o2, a2 - o2), e3.lineTo(r2 + o2, a2 - o2), e3.closePath();
  }, c2 = e3.createLinearGradient(0, i2, 0, a2);
  c2.addColorStop(0, `#ff5a52`), c2.addColorStop(1, `#d42b2b`), e3.fillStyle = c2, e3.strokeStyle = c2, s2(), e3.fill(), e3.stroke(), e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(n2 / 2 - n2 * 0.055, n2 * 0.36, n2 * 0.11, n2 * 0.27, n2 * 0.05), e3.fill(), e3.beginPath(), e3.arc(n2 / 2, n2 * 0.73, n2 * 0.065, 0, Math.PI * 2), e3.fill();
});
function Po(e2, t2) {
  bt(e2.scene, U(e2), (e3, n2, r2) => {
    let i2 = k.narrow, a2 = en(e3, r2, 352, { icon: t2.icon ?? `pagoda` }, t2.title).head.kids[0];
    t2.warn && a2 && (a2.clear(), a2.add(No(r2, Math.round(a2.lay.w * 0.72))));
    let o2 = e3.add(new z(r2, { dir: `col`, align: `stretch`, gap: 10, pad: [6, i2 ? 0 : 4, 4, i2 ? 0 : 4] }));
    for (let e4 of t2.lines) {
      let t3 = o2.add(new z(r2, { dir: `row`, align: `start`, gap: 8 }));
      i2 && t3.add(new z(r2, { pad: [5, 0, 0, 0] })).add(Zn(r2, 11)), t3.add(new J(r2, { grow: 1, shrink: 1, w: 0 }, { px: r2.fs(`lg`), weight: 500, color: V.title }, e4, 1.4));
    }
    n2.lay.justify = `center`, n2.add(new W(r2, { grow: +!!i2, minW: i2 ? void 0 : 274.56 }, { size: `lg`, variant: `danger`, text: t2.label }, () => {
      ht(), t2.run();
    }));
  }, { width: 380, cloud: false });
}
function Fo(e2, t2, n2) {
  Po(e2, { title: D(`ui.guild.disbandTitle`, { name: t2.name }), warn: true, label: D(`ui.guild.disbandConfirm`), run: () => P(n2, {}), lines: [...t2.members.length > 1 ? [D(`ui.guild.disbandMembers`, { n: t2.members.length - 1 })] : [], D(`ui.guild.disbandLose`, { name: t2.name, lv: t2.level })] });
}
function Io(e2, t2) {
  let n2 = ar(t2), r2 = t2.me.rank === 0 && t2.members.length <= 1;
  bt(e2.scene, U(e2), (i2, a2, o2) => {
    i2.lay.gap = 0, en(i2, o2, 332, { icon: `pagoda` }, t2.name);
    let s2 = (e3, t3, n3, r3, a3) => {
      let s3 = i2.add(new z(o2, { dir: `row`, align: `center`, gap: 14, minH: 58, pad: [8, 6, 8, 6] }));
      s3.add(new tn(o2, e3, 40));
      let c2 = s3.add(new z(o2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, w: 0 }));
      c2.add(new R(o2, { shrink: 1 }, { px: o2.fs(r3 ? `x2` : `lg`), weight: 800, color: r3 ? V.down : V.title }, t3)), n3 && c2.add(new J(o2, {}, { px: o2.fs(`sm`), weight: 500, color: V.sub }, n3, 1.35)), s3.onTap(a3);
    };
    i2.add(new z(o2, { h: 8 })), s2(n2 ? `padlock` : `exit-door`, D(`ui.guild.leave`), n2 ? D(`ui.guild.leaveTip`) : void 0, false, () => {
      if (!n2) {
        if (ht(), r2) {
          Fo(e2, t2, `guildLeave`);
          return;
        }
        Po(e2, { icon: `exit-door`, title: `${D(`ui.guild.leave`)} · ${t2.name}`, label: D(`ui.guild.leave`), lines: [], run: () => P(`guildLeave`, {}) });
      }
    }), v.disband(t2.me.rank) && (i2.add(new z(o2, { pad: [2, 6] })).add(new L(o2, { w: 320, h: 1 }, `g-menu-rule`, { r: 0, fill: `#e4e8f0` })), s2(`trash-can`, D(`ui.guild.disband`), void 0, true, () => {
      ht(), Fo(e2, t2, `guildDisband`);
    }));
  }, { width: 360, cloud: false });
}
export { Io as moreMenu, Mo as pickEmblem, Do as win };
