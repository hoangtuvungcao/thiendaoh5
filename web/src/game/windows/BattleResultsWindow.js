// Thiên Kiếp Lục — src/game/windows/BattleResultsWindow.js
import { U as e } from "../core/client.js";
import { fn as t, wt as n } from "../data/nguyenThan.js";
import { Ia as r, Nf as i, Qs as a, Ws as o, t as s } from "../data/maps.js";
import { Ar as c, Dn as l, Er as u, Hn as d, Ht as f, Kn as p, Rn as m, t as h } from "../data/tongVan.js";
import { au as g, eu as _, jt as v, n as ee, ot as te, tu as y, x as b, xt as x, yt as S } from "../data/tinhVuc.js";
import { Oi as C, Ti as w, in as T, li as ne, p as re } from "../data/activityDrops.js";
import { v as ie } from "../network/track.js";
import { n as ae, o as oe } from "../data/artIndex.js";
import { S as se, _ as E, d as D, r as ce, v as O } from "../core/i18nTranslator.js";
import { c as le, r as k, t as ue, u as de } from "../core/gameSessionStore.js";
import { o as fe } from "../core/phaserSceneBridge.js";
import { d as pe } from "../core/responsiveUiScaler.js";
import { y as A } from "../hud/social.js";
import { a as j, d as me, f as he, u as ge } from "../core/windowManagerStore.js";
import { L as _e, P as ve, U as ye, V as be, X as M, at as xe, ct as Se, ht as Ce, ot as N, v as we } from "../hud/BossDamageRankingHud.js";
import { t as P } from "../data/vietnameseDisplayNames.js";
import { a as Te } from "../data/shared.js";
import { a as Ee } from "../core/indexClient.js";
import { C as De, D as F, F as Oe, a as ke, k as Ae, o as I, ti as je, xa as Me } from "../network/net.js";
import { n as Ne } from "../engine/motion.js";
import { m as Pe } from "../hud/PartyAndTargetFramesHud.js";
import { l as Fe, n as Ie } from "../ui/copy.js";
import "../core/assets.js";
import { n as Le } from "../ui/font.js";
import { $ as Re, G as ze, P as Be, Q as L, U as Ve, dt as He, i as R, n as z, r as B, rt as Ue } from "../ui/canvasFlexLayoutNode.js";
import { r as We } from "../ui/parts.js";
import { I as Ge } from "../ui/layout.js";
import { M as V, N as H, S as U, n as Ke } from "../ui/pop.js";
import { c as qe, t as Je } from "../ui/canvasButtonsAndInputs.js";
import { Jt as Ye, nt as Xe } from "../ui/window.js";
import { i as Ze, li as Qe } from "../data/itemsAndEquipmentCatalog.js";
import { a as $e, i as W, o as et, r as tt, s as nt, t as G } from "../engine/motion.v2.js";
import { r as rt, t as it } from "../core/art.js";
import { i as at, r as ot, t as st } from "../data/reward.js";
import { n as ct, r as lt } from "../ui/scrim.js";
import { t as ut } from "../core/rankBadge.js";
import { t as dt } from "../core/guildEmblem.js";
import { a as ft, i as pt, r as mt, t as ht } from "../core/tinhVucEnd.js";
import { u as gt } from "../core/tower.js";
import { n as _t } from "../ui/claims.js";
import { n as vt, t as yt } from "../core/moment.js";
import { t as bt } from "../core/seal.js";
var K = (e3) => oe(e3) ? ae(e3) : ``, q = (e3) => K(`art/res-${e3}`) || K(`art/win-${e3}`);
function xt(e3) {
  let t2 = A.guild?.id ?? 0, n2 = e3.mine, r2 = n2 ? e3.results.find((e4) => e4.terr === n2.terr) : void 0, i2 = e3.guilds.find((e4) => e4.gid === t2), a2 = e3.guilds.findIndex((e4) => e4.gid === t2) + 1, o2 = r2 ? r2.winner?.gid === t2 ? r2.changed ? `capture` : `hold` : r2.prev?.gid === t2 ? `lost` : `fail` : `fail`, s2 = o2 === `capture` || o2 === `hold`, c2 = n2 ? l[n2.terr] : void 0, u2 = n2 ? P.territory(n2.terr) : ``;
  return { mine: n2, res: r2, feat: i2, guildRank: a2, kind: o2, win: s2, terrName: u2, sub: r2?.winner ? E(`ui.siege.res.sub.owner`, { guild: r2.winner.name, terr: u2 }) : E(`ui.siege.res.sub.npc`, { npc: E(`ui.siege.guardName`), terr: u2 }), scene: c2 ? K(`map/${c2.map}`) : ``, title: E(`ui.siege.res.title.${o2}`), seal: s2 ? E(`ui.siege.res.seal.${o2}`).split(`|`) : [], parts: i2?.parts.length ? St(i2.parts) : `` };
}
var St = (e3) => {
  let t2 = { held: E(`ui.siege.part.held`), eyes: E(`ui.siege.part.eyes`), gates: E(`ui.siege.part.gates`), rank: E(`ui.siege.part.rank`) };
  return e3.map((e4) => `${t2[e4.k]} +${e4.n}`).join(` · `);
};
function Ct(e3) {
  let t2 = e3.last.mine, n2 = !!t2?.guildRank && t2.guildRank <= 3, r2 = !!t2 && t2.pts >= 10;
  return { mine: t2, top: n2, fought: r2, prize: r2 ? wt(t2.guildRank) : null, scene: K(`map/${m[e3.id].map}`), name: Ie(e3.id), glyph: e3.id === `tienMinh` ? `tien-minh` : `than-tuong`, sub: e3.last.top[0] ? E(`ui.contest.res.lead`, { guild: e3.last.top[0].name }) : E(`ui.contest.res.noScore`), podium: e3.last.top.slice(0, 3), people: e3.last.people ?? [] };
}
function wt(e3) {
  let r2 = e3 || 99, i2 = Te(k), a2 = n[k.sect]?.element ?? `kim`;
  return { items: [...c(r2, i2, a2), ...re(`contest`, i2, u(r2), k.root ? t(k.root) : void 0)] };
}
function Tt(e3) {
  let t2 = k.sect ?? `thaiHu`, n2 = e3.finish === `champ` || e3.finish === `runner`;
  return { sect: t2, win: n2, verdict: e3.finish === `none` ? E(`ui.thiDau.res.place`, { n: e3.place }) : E(`ui.thiDau.res.${e3.finish}`), sub: e3.title ? E(`ui.thiDau.res.titleGot`, { title: P.title(e3.title) }) : e3.champ ? E(`ui.thiDau.res.champOf`, { name: e3.champ }) : ``, scene: K(`map/dienVoTruong`) || K(`art/win-thidau`), stage: K(`prop/loiDai`), crest: K(`sect/crest-${t2}`), seal: n2 ? E(`ui.thiDau.res.seal.${e3.finish}`).split(`|`) : [] };
}
var Et = (e3) => `${Math.round(e3 * 100)}%`, Dt = (e3, t2) => e3?.length || t2 ? { items: e3 ?? [], ...t2 ? { tuVi: t2 } : {} } : null;
function Ot(e3) {
  let t2 = e3.mail ? E(`ui.res.mail`) : E(`ui.res.bag`), n2 = Dt(e3.items, e3.tuVi);
  switch (e3.act) {
    case `vault`: {
      let r2 = y[e3.vault];
      if (r2?.waves.some((e4) => e4.kind === `escort`) && r2) {
        let i2 = Oe.msg?.vault === e3.vault ? Oe.msg.toa : void 0, a2 = !e3.won && i2?.hp === 0, o2 = e3.step > r2.waves.length ? E(`ui.vault.guardian`) : E(`ui.vault.kieu.ph${r2.waves.slice(0, e3.step).filter((e4) => e4.kind === `escort`).length > 1 ? 2 : 1}`);
        return { scene: q(`tinh-kieu`), label: `${P.vault(e3.vault)}${e3.diff ? ` · ${E(`ui.vault.${e3.diff}`)}` : ``}`, title: e3.won ? E(`ui.vault.kieu.won`) : E(a2 ? `ui.res.kieu.lost` : `ui.res.vault.lost`), sub: e3.won ? e3.fast ? E(`ui.res.vault.fast`, { pct: Math.round(T * 100) }) : `` : E(`ui.res.kieu.at`, { phase: o2 }), win: e3.won, dim: !e3.won, seal: e3.won ? E(`ui.res.vault.seal`).split(`|`) : [], stats: [{ v: xe(e3.sec), l: E(`ui.res.time`) }, e3.won ? { v: i2 ? `${i2.hp}%` : `—`, l: E(`ui.res.kieu.toaHp`) } : { v: i2 ? `${i2.at}%` : `—`, l: E(`ui.res.kieu.road`) }, { v: Et(e3.dmg), l: E(`ui.res.dmg`) }], gift: n2, giftCap: t2, note: e3.noShare ? E(`ui.res.vault.noShare`) : e3.won ? `` : E(`ui.res.vault.lostNote`) };
      }
      return { scene: q(r2?.guild ? `guild` : `vault`), label: `${P.vault(e3.vault)}${e3.diff ? ` · ${E(`ui.vault.${e3.diff}`)}` : ``}`, title: E(e3.won ? `ui.res.vault.won` : `ui.res.vault.lost`), sub: e3.won ? e3.fast ? E(`ui.res.vault.fast`, { pct: Math.round(T * 100) }) : `` : E(`ui.res.vault.lostSub`, { boss: r2 ? P.monster(r2.boss.monster) : `` }), win: e3.won, dim: !e3.won, seal: e3.won ? E(`ui.res.vault.seal`).split(`|`) : [], stats: [{ v: xe(e3.sec), l: E(`ui.res.time`) }, { v: `${e3.step}/${e3.steps}`, l: E(`ui.res.wave`) }, { v: Et(e3.dmg), l: E(`ui.res.dmg`) }], gift: n2, giftCap: t2, note: e3.noShare ? E(`ui.res.vault.noShare`) : e3.won ? `` : E(`ui.res.vault.lostNote`) };
    }
    case `tower`:
      return { scene: q(`tower`), label: E(`ui.codex.act.tower.t`), title: e3.floor ? E(`ui.res.tower.title`, { n: e3.floor }) : E(`ui.res.tower.title0`), sub: e3.rec ? E(`ui.res.tower.rec`) : ``, win: e3.rec, dim: false, seal: e3.rec ? E(`ui.res.tower.seal`).split(`|`) : [], stats: [{ v: String(e3.floor), l: E(`ui.res.tower.floor`) }, { v: String(e3.best), l: E(e3.party ? `ui.res.tower.bestParty` : `ui.res.tower.best`) }, { v: xe(e3.sec), l: E(`ui.res.time`) }], gift: n2, giftCap: e3.mail ? E(`ui.res.tower.mile`, { item: P.item(g.tower.token) }) : E(`ui.res.bag`), note: n2 ? `` : E(`ui.res.tower.noRec`, { item: P.item(g.tower.token) }) };
    case `lang`:
      return { scene: q(`hoangLang`), label: E(`ui.hoangLang.title`), title: E(e3.out ? `ui.res.lang.out` : `ui.res.lang.end`), sub: ``, win: false, dim: false, seal: [], stats: [{ v: D(e3.kills), l: E(`ui.res.lang.kills`) }, { v: D(e3.pk), l: E(`ui.res.lang.pk`) }, { v: `${e3.mins}/${e3.quota}`, l: E(`ui.res.lang.mins`) }], gift: null, giftCap: ``, note: E(e3.out ? `ui.res.lang.noteOut` : `ui.res.lang.note`, { mins: e3.quota }) };
    case `war`: {
      let r2 = e3.side === `chinh` ? `ta` : `chinh`;
      return { scene: q(`war`), label: E(`ui.war.title`), title: E(`ui.war.${e3.result}`), sub: E(`ui.res.war.sub`, { a: we(e3.side), x: D(e3.mine), y: D(e3.theirs), b: we(r2) }), win: e3.result === `win`, dim: e3.result === `lose`, seal: e3.result === `win` ? E(`ui.siege.res.seal.capture`).split(`|`) : [], stats: [{ v: `${e3.pos}/${e3.n}`, l: E(`ui.siege.res.rankIn`) }, { v: D(e3.points), l: E(`ui.war.points`) }, { v: `${e3.kills}/${e3.deaths}`, l: E(`ui.siege.hud.kd`) }], gift: n2, giftCap: t2, note: e3.no ? E(`ui.res.war.no.${e3.no}`, { mins: te / 6e4, pct: Math.round(S * 100) }) : `` };
    }
    case `loiKiep`: {
      let r2 = e3.won && !e3.luyen, i2 = r2 ? kt(e3.k) : ``;
      return { scene: q(`loi-kiep`), label: E(`ui.tl.tab.loiKiep`), title: e3.luyen ? E(`ui.lk.luyenGo`, { n: e3.k }) : E(e3.won ? `ui.res.lk.won` : `ui.res.lk.lost`, { n: e3.k }), sub: e3.tier ? E(`ui.lk.tier`, { n: e3.tier }) : e3.rec ? E(`ui.res.lk.rec`) : ``, win: e3.won, dim: !e3.won, seal: e3.tier ? E(`ui.res.lk.sealTier`).split(`|`) : r2 ? E(`ui.res.lk.seal`).split(`|`) : [], stats: [{ v: xe(e3.ms / 1e3), l: E(`ui.res.time`) }, e3.won ? { v: `${e3.k}/81`, l: E(`ui.res.lk.kiep`) } : { v: Et(e3.hp), l: E(`ui.res.lk.hp`) }, ...e3.res > 0 ? [{ v: `${D(Math.round(e3.res * 1e4) / 100)}%`, l: E(`ui.lk.res`) }] : []], gift: n2, giftCap: t2, note: [e3.mark ? E(`ui.res.lk.mark`, { title: P.title(e3.mark) }) : ``, i2, !e3.won && !e3.left ? E(`ui.res.lk.noTurn`, { map: P.map(ne.map) }) : ``].filter(Boolean).join(` — `) };
    }
  }
}
var kt = (e3) => {
  let t2 = C(e3 - 1), n2 = C(e3);
  return [`maxHpPct`, `effRes`, `critDmgRes`].map((e4) => Fe(e4, (n2[e4] ?? 0) - (t2[e4] ?? 0))).join(` · `);
};
function At(e3) {
  let t2 = e3.mine, n2 = e3.outcome === `arrive`, r2 = [t2.guildExp ? E(`ui.tongVan.guildExp`, { n: D(t2.guildExp) }) : ``, t2.lots ? E(`ui.tongVan.lots`, { n: t2.lots }) : ``, e3.bao ? E(`ui.tongVan.resBaoTag`, { n: e3.bao }) : ``].filter(Boolean).join(` · `), i2 = !t2.chest && t2.why ? E(`ui.tongVan.resNo.${t2.why}`, { need: Math.round(h.credit * 100) }) : ``;
  return { scene: K(`map/${e3.map}`), label: E(`ui.tongVan.resLabel`, { tier: P.tongVanTier(e3.tier) }), title: E(n2 ? `ui.tongVan.resArrive` : e3.outcome === `late` ? `ui.tongVan.resLate` : `ui.tongVan.resBroken`), sub: n2 && e3.prev !== void 0 ? E(e3.hp >= e3.prev ? `ui.tongVan.resPrevUp` : `ui.tongVan.resPrevDown`, { pct: Math.round(e3.prev * 100) }) : ``, win: n2 && !!t2.chest, dim: e3.outcome === `broken`, seal: n2 && t2.chest ? E(`ui.res.tv.seal`).split(`|`) : [], stats: [{ v: Et(e3.hp), l: E(`ui.res.tv.hp`) }, { v: Et(t2.part), l: E(`ui.res.tv.part`) }, { v: `+${D(t2.contrib)}`, l: E(`ui.res.tv.contrib`) }], gift: t2.chest ? Dt(t2.chest.items, t2.chest.tuVi) : null, giftCap: E(`ui.res.tv.chest`), note: [i2, r2].filter(Boolean).join(` — `) };
}
var jt = (e3) => e3.toLocaleUpperCase(`vi`), Mt = typeof document < `u` ? document.createElement(`canvas`).getContext(`2d`) : null;
function Nt(e3, t2, n2, r2) {
  if (!Mt || !r2) return e3;
  n2 = Le(e3, n2), Mt.font = t2;
  let i2 = (e4) => Mt.measureText(e4).width + n2 * e4.length, a2 = (e4, t3) => {
    let n3 = [], r3 = ``;
    for (let a3 of e4.split(` `)) {
      let e5 = r3 ? `${r3} ${a3}` : a3;
      !r3 || i2(e5) <= t3 ? r3 = e5 : (n3.push(r3), r3 = a3);
    }
    return n3.push(r3), n3;
  };
  return e3.split(`
`).map((e4) => {
    let t3 = a2(e4, r2).length;
    if (t3 <= 1) return e4;
    let n3 = r2 / t3, i3 = r2;
    for (let r3 = 0; r3 < 14; r3++) {
      let r4 = (n3 + i3) / 2;
      a2(e4, r4).length > t3 ? n3 = r4 : i3 = r4;
    }
    return a2(e4, i3).join(`
`);
  }).join(`
`);
}
var Pt = (e3, t2) => `${t2} ${Math.round(e3 * 10) / 10}px ${Re}`, Ft = (e3, t2, n2) => new U(e3, { w: t2, h: 1.5 }, (e4, t3, r2, i2) => {
  let a2 = e4.createLinearGradient(0, 0, r2, 0);
  a2.addColorStop(+!!n2, `rgba(249,201,95,0)`), a2.addColorStop(+!n2, L.gold300), e4.fillStyle = a2, e4.fillRect(0, 0, r2, i2);
}), It = (e3) => new U(e3, { w: 6, h: 6 }, (e4, t2, n2, r2) => {
  e4.save(), e4.translate(n2 / 2, r2 / 2), e4.rotate(Math.PI / 4), e4.shadowColor = L.gold300, e4.shadowBlur = 6 * t2, e4.fillStyle = L.gold300;
  let i2 = n2 / Math.SQRT2;
  e4.fillRect(-i2 / 2, -i2 / 2, i2, i2), e4.restore();
}, 6), Lt = class extends B {
  halo;
  cap;
  ln;
  ttl;
  sub;
  o;
  constructor(e3, t2, n2) {
    let r2 = (n2.align ?? `center`) === `center`;
    super(e3, { dir: `col`, gap: 4, align: r2 ? `center` : `start`, ...t2 }), this.o = n2;
    let i2 = Ve() * e3.tz;
    this.halo = r2 && n2.halo !== false ? this.add(new U(e3, { abs: { x: 0, y: 0 } }, (e4, t3, n3, r3) => {
      e4.save(), e4.translate(n3 / 2, r3 / 2), e4.scale(n3 / 2, r3 / 2);
      let i3 = e4.createRadialGradient(0, 0, 0, 0, 0, 1);
      i3.addColorStop(0, `rgba(15,22,38,0.72)`), i3.addColorStop(0.6, `rgba(15,22,38,0.35)`), i3.addColorStop(1, `rgba(15,22,38,0)`), e4.fillStyle = i3, e4.beginPath(), e4.arc(0, 0, 1, 0, Math.PI * 2), e4.fill(), e4.restore();
    })) : null, this.cap = this.add(new z(e3, {}, { px: e3.fs(`xs`), weight: 700, color: L.gold200, halo: L.navy950, stroke: 2.5, shadowY: 1, align: r2 ? `center` : `left` })), this.cap.setLetterSpacing(0.3 * e3.fs(`xs`)), this.ln = this.add(new B(e3, { dir: `row`, align: `center`, gap: 8 }));
    let a2 = Math.min(110, 0.28 * innerWidth);
    r2 && this.ln.add(Ft(e3, a2, false)), this.ln.add(It(e3)), this.ln.add(Ft(e3, a2, true));
    let o2 = n2.halo === false;
    this.ttl = this.add(new z(e3, {}, { px: n2.px, weight: 800, color: o2 ? L.navy900 : `#ffffff`, halo: `rgba(0,0,0,0)`, stroke: 0.01, shadowY: 0, align: r2 ? `center` : `left` })), this.ttl.setLetterSpacing(0.12 * n2.px), o2 || this.ttl.t.setShadow(0, 2 * i2, `rgba(29,42,72,0.9)`, 6 * i2, false, true), this.ttl.t.setPadding(Math.ceil(10 * i2), Math.ceil(10 * i2)), this.sub = this.add(new z(e3, {}, { px: n2.subPx ?? e3.fs(`md`), weight: 600, color: `#ffffff`, halo: L.navy950, align: r2 ? `center` : `left`, wrap: n2.wrap, lineSpacing: 0.35 * e3.fs(`md`) / i2 })), this.set(n2);
  }
  set(e3) {
    this.o = { ...this.o, ...e3 };
    let t2 = this.o, n2 = this.root.k, r2 = t2.wrap ? t2.wrap * n2 : 0, i2 = this.root.fs(`xs`);
    return this.cap.text = Nt(jt(t2.label ?? ``), Pt(i2, 700), 0.3 * i2, r2), this.cap.shown = !!t2.label, e3.px !== void 0 && (this.ttl.style({ px: t2.px }), this.ttl.setLetterSpacing(0.12 * t2.px)), this.ttl.text = Nt(jt(t2.title), Pt(t2.px, 800), 0.12 * t2.px, r2), this.sub.text = t2.sub ?? ``, this.sub.shown = !!t2.sub, this;
  }
  arrange(e3, t2, n2, r2) {
    this.halo && (this.halo.lay.abs = { x: -72, y: -28 }, this.halo.lay.w = n2 + 144, this.halo.lay.h = r2 + 56, this.halo.measure()), super.arrange(e3, t2, n2, r2);
  }
}, J = { body: L.ink900, faint: L.ink500, muted: L.ink700 }, Rt = null, zt = () => Rt ??= Promise.all([500, 600, 700, 800, 900].map((e3) => document.fonts.load(`${e3} 16px ${Re}`, `Aaạ`))).catch(() => {
}), Bt = /* @__PURE__ */ new WeakSet(), Vt = (e3) => Math.max(20, Math.min(26, 0.05 * innerHeight)) * e3.k;
function Y(t2, n2) {
  let { root: r2, scrim: i2 } = lt(t2, `strong`);
  r2.shown = false;
  let a2 = ``, o2 = null, s2 = false, c2 = null, l2 = [], u2 = Object.assign(document.createElement(`i`), { className: `scrim`, hidden: true });
  u2.dataset.canvas = `results`;
  let d2 = () => {
    for (let e3 of l2) e3.remove();
    l2 = [], o2?.destroy?.(), o2 = null, i2.box.clear(), u2.remove();
  }, f2 = (e3) => {
    e3 === a2 && (d2(), e3 || (c2 = null), o2 = e3 ? n2.build(r2, i2) : null, r2.shown = !!o2, o2 && document.body.append(u2), s2 = !!o2, r2.dirty());
  }, p2 = false, m2 = Ge(() => {
    let t3 = n2.read(), r3 = t3 && `${t3}|${se.locale}`;
    e(() => {
      r3 !== a2 && (a2 = r3, r3 ? zt().then(() => {
        !p2 && a2 === r3 && f2(r3);
      }) : f2(r3));
    });
  }), h2 = ct(() => !!o2, n2.close);
  return { root: r2, tick: () => {
    if (o2) {
      if (s2) {
        s2 = false, r2.layout(true);
        let e3 = n2.src(), a3 = performance.now(), u3 = e3 && c2?.obj === e3 ? a3 - c2.t0 : 0, d3 = o2;
        u3 || (c2 = e3 ? { obj: e3, t0: a3 } : null), l2 = et(t2, u3, () => {
          i2.fadeIn(), d3.play(!!e3 && !Bt.has(e3), u3);
        }), e3 && Bt.add(e3);
      }
      o2.tick?.();
    }
  }, destroy: () => {
    p2 = true, m2(), h2(), d2(), r2.destroy();
  } };
}
function Ht(e3, t2, n2, r2, i2) {
  let a2 = document.createElement(`canvas`).getContext(`2d`);
  a2.font = `${n2} ${t2}px ${Re}`;
  let o2 = (e4) => a2.measureText(e4).width + [...e4].length * r2 * t2, s2 = [], c2 = ``;
  for (let t3 of e3.split(` `)) {
    let e4 = c2 ? `${c2} ${t3}` : t3;
    c2 && o2(e4) > i2 ? (s2.push(c2), c2 = t3) : c2 = e4;
  }
  return c2 && s2.push(c2), s2.join(`
`);
}
function Ut(e3, t2, n2) {
  e3.forEach((e4, r2) => W(e4, { ms: 300, delay: t2 + 80 * Math.min(r2, n2), ease: G.pop, scale0: 0.7 }));
}
function Wt(e3, t2, n2, r2, i2) {
  let a2 = e3.kids.filter((e4) => e4 instanceof z), o2 = (e4) => parseFloat(String(e4.t.style.fontSize)) || 0, s2 = a2.reduce((e4, t3) => !e4 || o2(t3) > o2(e4) ? t3 : e4, null);
  if (s2) {
    s2.style({ wrap: 1e5 });
    let e4 = Math.ceil(10 * Ve() * t2.tz);
    s2.t.setPadding(e4, e4), s2.text = Ht(n2.toLocaleUpperCase(`vi`), r2, 800, 0.12, i2 * t2.k);
    let a3 = s2.t.style.metrics?.fontSize ?? r2 * 1.4;
    s2.t.setLineSpacing(1.1 * r2 - a3);
  }
  return e3;
}
var X = class e2 extends R {
  art;
  flash;
  head;
  mid;
  bar;
  scrim;
  constructor(e3, t2) {
    super(e3, {}, `res-frame`, { r: 16, drop: [[4, 0, `rgba(20,30,60,0.35)`], [12, 28, `rgba(0,0,0,0.3)`]] }), this.scrim = t2;
  }
  static size(e3) {
    let t2 = e3.inner;
    return [Math.min(880, t2.w), O.short ? t2.h : Math.min(O.narrow ? 640 : 600, t2.h)];
  }
  intrinsic() {
    for (let e3 of this.kids) e3.shown && e3.measure();
    return e2.size(this.scrim);
  }
  arrange(e3, t2, n2, r2) {
    for (let e4 of [this.art, this.flash]) e4.lay.abs = { x: 0, y: 0 }, e4.lay.w = n2, e4.lay.h = r2;
    this.head.lay.abs = { x: 0, y: 0 }, this.head.lay.w = n2, this.bar.lay.maxW = n2 - (O.short ? 16 : 28), this.bar.measure();
    let i2 = r2 - (O.short ? 8 : 14) - this.bar.mh;
    this.bar.lay.abs = { x: (n2 - this.bar.mw) / 2, y: i2 }, this.head.measure(), this.mid.lay.maxW = n2 - 24, this.mid.measure(), this.mid.lay.abs = { x: (n2 - this.mid.mw) / 2, y: Math.max(this.head.mh, this.head.mh + (i2 - this.head.mh - this.mid.mh) / 2) };
    for (let e4 of [this.art, this.flash]) e4.measure();
    super.arrange(e3, t2, n2, r2);
  }
};
function Gt(e3, t2, n2, r2) {
  let i2 = O.short, a2 = new B(e3, { dir: `col`, align: `center`, gap: i2 ? 0 : 4, minW: i2 ? 64 : 84 }), o2 = (e4, t3, n3) => ({ px: e4, weight: 800, color: t3, halo: L.navy900, stroke: n3, shadowY: 0 });
  return { col: a2, val: a2.add(new V(e3, {}, o2(i2 ? Math.round(e3.fs(`x2`) * 1.1) : e3.fs(`x2`), r2 ? L.gold200 : `#ffffff`, i2 ? 4 : 5), 1.1, 0, t2)), label: a2.add(new V(e3, {}, o2(e3.fs(`sm`), L.gold100, 3.5), 1.3, 0, n2)) };
}
function Kt(e3, t2, n2, r2) {
  let i2 = new B(e3, { dir: `col`, align: `center`, gap: 0 }), a2 = i2.add(new B(e3, { dir: `row`, align: `center`, gap: 4 }));
  return a2.add(new We(e3, O.short ? 18 : 22, t2)), a2.add(new V(e3, {}, { px: e3.fs(`lg`), weight: 800, color: J.body }, 1.2, 0, n2)), i2.add(new V(e3, {}, { px: e3.fs(`xs`), weight: 600, color: J.faint, align: `center` }, 1.3, 0, r2)), i2;
}
function qt(e3, t2, n2) {
  return [...t2.items.map((t3) => new ot(e3, {}, t3, n2)), ...t2.tuVi ? [new st(e3, {}, { glyph: `lightning-helix`, amount: t2.tuVi, name: E(`ui.money.tuVi`) }, n2)] : []];
}
function Jt(e3) {
  let t2 = () => {
    he.npc = { id: e3, kind: `vault` };
  };
  if (!Yt()) return t2();
  let n2 = ue.epoch, r2 = Date.now();
  I(`vaultLeave`, {});
  let i2 = setInterval(() => {
    ue.epoch !== n2 && !ke.traveling && ue.screen === `game` ? (clearInterval(i2), t2()) : Date.now() - r2 > 2e4 && clearInterval(i2);
  }, 250);
}
var Yt = () => !!s[ue.mapId]?.vault && !!Oe.msg;
function Z(e3, t2, n2, r2, i2 = {}) {
  let a2 = O.short, o2 = O.narrow, s2 = o2 && !a2, c2 = t2.box.add(new X(e3, t2)), [l2] = X.size(t2);
  c2.art = c2.add(new rt(e3, {}, n2.scene, { focus: [0.5, 0.4], corners: [16, 16, 16, 16], filter: n2.dim ? `saturate(0.55) brightness(0.9)` : ``, shade: [[0, 0.55], [0.3, 0.18], [0.55, 0.22], [1, 0.55]], pan: { from: 1.1, ms: 2800 }, pool: [0.5, 0.46, 0.34] }));
  let u2 = L.gold100;
  c2.flash = c2.add(new yt(e3, {}, { color: u2, at: [0.5, 0.42], stop: 0.6 })), c2.head = c2.add(new B(e3, { dir: `col`, align: `center`, gap: 4, pad: [a2 ? 8 : 18, 16, 0, 16] }));
  let d2 = a2 ? Vt(e3) : e3.fs(`x3`), f2 = l2 - (n2.seal.length ? s2 ? 140 : 200 : i2.help ? 96 : 32);
  c2.head.add(Wt(new Lt(e3, {}, { label: n2.label, title: n2.title, sub: n2.sub || void 0, wrap: f2, px: d2 }), e3, n2.title, d2, f2));
  let p2 = n2.seal.length ? c2.add(new bt(e3, { abs: s2 ? { r: 10, y: 8 } : a2 ? { r: 12, y: 8 } : { r: 22, y: 18 } }, n2.seal, a2 ? 52 : o2 ? 58 : 84)) : null;
  i2.help && c2.add(new qe(e3, { abs: a2 ? { x: 10, y: 8 } : { x: 16, y: 16 } }, i2.help.title, i2.help.rules)), c2.mid = c2.add(new B(e3, { dir: `col`, align: `center`, gap: a2 ? 4 : 10 }));
  let m2 = c2.mid.add(new B(e3, { dir: `row`, align: `start`, gap: a2 ? 14 : s2 ? 10 : 32 })), h2 = n2.stats.map((t3, n3) => {
    let r3 = Gt(e3, t3.v, t3.l, n3 === 0);
    return m2.add(r3.col), r3.val;
  });
  i2.onArt?.(c2.mid);
  let g2 = c2.bar = c2.add(new R(e3, { dir: `col`, align: `stretch`, gap: a2 ? 6 : 10, pad: a2 ? [6, 12] : [12, 18] }, `hud`, ze.hud)), _2 = [];
  if (n2.gift) {
    let t3 = g2.add(new B(e3, { dir: `col`, align: `center`, gap: a2 ? 4 : 6 }));
    t3.add(new V(e3, {}, { px: e3.fs(`xs`), weight: 700, color: J.faint, align: `center` }, 1.3, 0, n2.giftCap));
    let r3 = t3.add(new Qe(e3, {}, 4, 6, `center`));
    _2 = qt(e3, n2.gift, a2 ? 34 : o2 ? 38 : 44);
    for (let e4 of _2) r3.add(e4);
  }
  i2.foot?.(g2);
  let v2 = g2.add(new B(e3, { dir: s2 ? `col` : `row`, align: `center`, justify: `center`, gap: s2 ? 8 : 14 })), ee2 = n2.note ? v2.add(new V(e3, { shrink: 1 }, { px: e3.fs(`xs`), weight: 600, color: J.muted, align: s2 ? `center` : `left` }, 1.45, 0, n2.note)) : null, te2 = i2.limit && s2 ? v2.add(new B(e3, { dir: `row`, align: `center`, gap: 4 })) : null, y2 = v2.add(new B(e3, { dir: `row`, align: `center`, gap: 8 })), b2 = te2 ?? (i2.limit ? y2.add(new B(e3, { dir: `row`, align: `center`, gap: 4 })) : null), x2 = i2.limit, S2 = typeof x2 == `function` ? x2 : null, C2 = b2?.add(new V(e3, {}, { px: e3.fs(`xs`), weight: 700, color: L.navy700 }, 1.3, 0, typeof x2 == `function` ? x2() : x2)), w2 = S2 && C2 ? Ge(() => {
    C2.text = S2();
  }) : null;
  if (b2 && i2.limitItem) {
    let t3 = b2.add(new ot(e3, {}, { id: i2.limitItem.id, qty: i2.limitItem.n }, a2 ? 30 : 34));
    t3.slot.count = D(i2.limitItem.n), t3.slot.dim = !i2.limitItem.n;
  }
  for (let t3 of r2) y2.add(new Je(e3, {}, { size: O.ctl, variant: t3.variant === `primary` ? `gold` : `line`, icon: t3.icon, text: t3.text }, t3.run));
  if (ee2) {
    let e4 = l2 - (a2 ? 16 : 28) - (a2 ? 24 : 36);
    y2.measure(), ee2.setWrap(Math.max(160, s2 ? e4 : e4 - 14 - y2.mw));
  }
  let T2 = () => {
  };
  return { play: (t3, r3) => {
    if (W(c2, { ms: 360, ease: G.std, scale0: 0.96 }), n2.win && nt(c2, 620), c2.art.restart(r3), W(c2.head, { ms: 400, delay: 200, ease: G.out, scale0: 0.7 }), p2?.slam(500), h2.forEach((e4, t4) => W(e4, { ms: 340, delay: 380 + 90 * t4, ease: G.pop, scale0: 0.6 })), i2.count && h2[0]) {
      let t4 = i2.count, n3 = h2[0];
      T2 = tt(e3.scene, t4.to, 900, 420, (e4) => {
        n3.text = t4.show(e4);
      });
    }
    n2.win && (c2.flash.fire(600), c2.art.wave({ x: 0.5, y: (c2.mid.y + m2.y + m2.h / 2) / Math.max(1, c2.h), size: Math.min(220, m2.w * 0.5), border: 5, color: i2.wave ?? u2, delay: 600, ms: 600 })), $e(g2, 300, 600), Ut(_2, 800, 6), t3 && (ie.sfx(i2.sfx ?? (n2.win ? `big` : `open`)), i2.onFresh?.());
  }, tick: () => c2.art.tick(), destroy: () => {
    T2(), w2?.();
  } };
}
function Xt(e3, t2, n2) {
  let i2 = () => {
    F.msg = null;
  }, a2 = [], s2 = () => {
    i2(), me(`mail`, true);
  }, c2 = ``, l2;
  if (n2.act === `vault` || n2.act === `tower`) {
    let e4 = n2.act === `tower` ? -1 : n2.left;
    if (n2.act === `tower`) {
      let e5 = A.party?.members.length ?? 1;
      !A.party || A.party.leader === k.name ? a2.push({ text: e5 > 1 ? E(`ui.res.tower.go`) : E(`ui.res.tower.again`, { n: Math.max(gt(), n2.party ? 0 : n2.best) }), icon: `cycle`, variant: `primary`, run: () => {
        i2(), I(`vaultEnter`, { npc: `tranThapSu`, vault: _.id });
      } }) : c2 = E(`ui.res.tower.waitLead`);
    } else e4 && a2.push({ text: E(`ui.res.again`), icon: `cycle`, variant: `primary`, run: () => {
      i2(), Jt(`biCanhSu`);
    } });
    e4 > 0 && (c2 = E(`ui.res.left`, { n: e4 })), n2.mail && a2.push({ text: E(`ui.win.mail`), icon: `envelope`, variant: `soft`, run: s2 }), Yt() ? a2.push({ text: E(`ui.res.home`), variant: e4 ? `ghost` : `primary`, run: () => {
      i2(), I(`vaultLeave`, {});
    } }) : a2.push({ text: E(`ui.contest.res.close`), variant: a2.length ? `ghost` : `primary`, run: i2 });
  } else if (n2.act === `loiKiep`) {
    let r2 = w(k, de()), s3 = r2 + le(o), c3 = s3 > 0;
    c3 && a2.push({ text: E(`ui.res.lk.again`), icon: `loi-kiep`, variant: `primary`, run: () => {
      let e4 = w(k, de());
      e4 === r2 && (e4 || le(`danLoiPhu`)) && (i2(), I(`lkStart`, {}));
    } }), a2.push({ text: E(`ui.contest.res.close`), variant: a2.length ? `ghost` : `primary`, run: i2 });
    let l3 = r2 ? E(`ui.lk.free`) : E(`ui.lk.phuUse`, { item: P.item(o) });
    return Z(e3, t2, Ot(s3 === n2.left ? n2 : { ...n2, left: s3 }), a2, { limit: c3 ? () => E(`ui.res.left`, { n: r2 + le(o) }) : void 0, foot: c3 ? (n3) => {
      n3.add(new V(e3, {}, { px: e3.fs(`sm`), weight: 800, color: r2 ? L.navy700 : L.gold900, align: `center` }, 1.3, 0, l3)).setWrap(X.size(t2)[0] - 64);
    } : void 0, sfx: n2.tier ? `lk-tier` : n2.won ? `lk-pass` : `open`, onFresh: n2.tier ? () => fe.scene?.lkTier() : void 0, wave: `#b48cff` });
  } else {
    if (n2.act === `war`) {
      let e4 = de(), t3 = v(e4 + 1e3).startsAt;
      r(t3) === r(e4) ? (c2 = E(`ui.res.warNextLenh`, { time: Se(t3) }), l2 = { id: x, n: le(x) }) : c2 = E(`ui.res.warNextFree`, { time: Se(t3) });
    }
    n2.mail && a2.push({ text: E(`ui.win.mail`), icon: `envelope`, variant: `primary`, run: s2 }), a2.push({ text: E(`ui.contest.res.close`), variant: n2.mail ? `ghost` : `primary`, run: i2 });
  }
  return Z(e3, t2, Ot(n2), a2, { limit: c2, limitItem: l2 });
}
var Q = (e3) => e3 * Ve() / pe() * Be(e3), Zt = (e3, t2) => Xe(t2, e3) / pe(), Qt = `#14244c`, $ = (e3, t2 = `#ffffff`, n2 = 800) => ({ px: Q(e3), weight: n2, color: t2, halo: Qt, stroke: Math.max(2, e3 * (e3 < 16 ? 0.3 : 0.18)), shadowY: 0 }), $t = class extends R {
  art;
  flash;
  heads = [];
  lows = [];
  mid = null;
  corner = [];
  scrim;
  constructor(e3, t2) {
    super(e3, {}, `res-frame`, { r: 16, drop: [[4, 0, `rgba(20,30,60,0.35)`], [12, 28, `rgba(0,0,0,0.3)`]] }), this.scrim = t2;
  }
  intrinsic() {
    for (let e3 of this.kids) e3.shown && e3.measure();
    return X.size(this.scrim);
  }
  arrange(e3, t2, n2, r2) {
    for (let e4 of [this.art, this.flash]) e4.lay.abs = { x: 0, y: 0 }, e4.lay.w = n2, e4.lay.h = r2, e4.measure();
    let i2 = (e4, t3) => {
      e4.n.lay.abs = { x: Math.max(4, (n2 - e4.n.mw) / 2 + (e4.dx ?? 0)), y: t3 - e4.n.mh / 2 };
    }, a2 = 0;
    for (let e4 of this.heads) {
      e4.n.measure();
      let t3 = Math.max(e4.y, a2 + 2 + e4.n.mh / 2);
      i2(e4, t3), a2 = t3 + e4.n.mh / 2;
    }
    let o2 = r2;
    for (let e4 of this.lows) {
      e4.n.measure();
      let t3 = Math.min(r2 - e4.y, o2 - 2 - e4.n.mh / 2);
      i2(e4, t3), o2 = t3 - e4.n.mh / 2;
    }
    if (this.mid) {
      let e4 = this.mid;
      e4.n.measure(), i2(e4, Math.min(Math.max(e4.y, a2 + 4 + e4.n.mh / 2), Math.max(a2 + 4 + e4.n.mh / 2, o2 - 4 - e4.n.mh / 2)));
    }
    for (let e4 of this.corner) e4.n.measure(), e4.n.lay.abs = { x: n2 - e4.x - e4.n.mw / 2, y: e4.y - e4.n.mh / 2 };
    super.arrange(e3, t2, n2, r2);
  }
}, en = (e3, t2, n2) => new U(e3, { w: t2, h: t2, shrink: 0 }, (e4, t3, r2, i2) => {
  let a2 = 1.5 * t3;
  e4.beginPath(), n2 ? (e4.moveTo(r2 / 2, a2), e4.lineTo(r2 - a2, i2 - a2), e4.lineTo(a2, i2 - a2)) : (e4.moveTo(a2, a2), e4.lineTo(r2 - a2, a2), e4.lineTo(r2 / 2, i2 - a2)), e4.closePath(), e4.lineJoin = `round`, e4.lineWidth = 2.4 * t3, e4.strokeStyle = Qt, e4.stroke(), e4.fillStyle = n2 ? `#4fc760` : `#f0605e`, e4.fill();
}), tn = (e3, t2, n2, r2) => new U(e3, { w: t2, h: n2 + 1, shrink: 0 }, (e4, t3, n3, i2) => {
  let a2 = (t4, i3) => {
    let a3 = e4.createLinearGradient(0, 0, n3, 0);
    return a3.addColorStop(+!!r2, i3), a3.addColorStop(r2 ? 0.7 : 0.3, t4), a3.addColorStop(+!r2, t4), a3;
  };
  e4.fillStyle = a2(`rgba(20,36,76,0.6)`, `rgba(20,36,76,0)`), e4.fillRect(0, t3, n3, i2 - t3), e4.fillStyle = a2(`#ffd76a`, `rgba(255,215,106,0)`), e4.fillRect(0, 0, n3, i2 - t3);
}), nn = (e3, t2) => new U(e3, { w: t2 * 3.2, h: t2 }, (e4, t3, n2, r2) => {
  let i2 = (n3, i3, a2) => {
    e4.beginPath(), e4.moveTo(n3, r2 / 2 - i3), e4.lineTo(n3 + i3, r2 / 2), e4.lineTo(n3, r2 / 2 + i3), e4.lineTo(n3 - i3, r2 / 2), e4.closePath(), a2 ? (e4.fillStyle = L.gold300, e4.fill()) : (e4.lineWidth = 1.4 * t3, e4.strokeStyle = L.gold300, e4.stroke());
  };
  i2(r2 * 0.45, r2 * 0.3, false), i2(n2 / 2, r2 * 0.48, true), i2(n2 - r2 * 0.45, r2 * 0.3, false);
});
function rn(e3, t2, n2, r2, i2, a2 = false) {
  let o2 = O.narrow, s2 = (e4, t3) => o2 ? t3 : e4, c2 = (t3) => Zt(e3, t3), l2 = t2.box.add(new $t(e3, t2)), [u2] = X.size(t2);
  l2.art = l2.add(new rt(e3, {}, n2.scene, { focus: [0.5, 0.45], corners: [16, 16, 16, 16], filter: n2.dim ? `saturate(0.55) brightness(0.9)` : ``, pan: { from: 1.1, ms: 2800 } })), l2.flash = l2.add(new yt(e3, {}, { color: L.gold100, at: [0.5, 0.42], stop: 0.6 }));
  let d2 = n2.seal.length ? -c2(s2(0, 16)) : 0, f2 = u2 - 2 * c2(s2(160, 58)), p2 = l2.add(new z(e3, {}, $(s2(17, 10.5), i2 ? `#ffe08a` : `#eef2ff`), (n2.label ?? ``).toLocaleUpperCase(`vi`)));
  p2.setLetterSpacing(0.2 * Q(s2(17, 10.5)));
  let m2 = l2.add(new z(e3, {}, $(s2(i2 ? 41 : 43, 25.5), `#ffffff`, 900), n2.title.toLocaleUpperCase(`vi`)));
  if (m2.t.setShadow(0, 2 * Ve(), `rgba(20,36,76,0.55)`, 4 * Ve(), true, false), H(m2, Q(s2(i2 ? 41 : 43, 25.5)), f2, 0.6), l2.heads.push({ n: p2, y: c2(s2(25.5, 17)) }, { n: m2, y: c2(s2(68, 44)), dx: d2 }), i2) {
    let t3 = l2.add(new B(e3, { dir: `row`, align: `center`, gap: c2(s2(3, 0)) })), n3 = c2(s2(170, 86)), r3 = c2(s2(4, 3));
    t3.add(tn(e3, n3, r3, false)), o2 || t3.add(nn(e3, c2(s2(11, 7)))), t3.add(tn(e3, n3, r3, true)), l2.heads.push({ n: t3, y: c2(s2(99, 61.4)), dx: d2 });
  }
  if (n2.sub) {
    let t3 = /^([▲▼])\s*(.*)$/u.exec(n2.sub), r3 = l2.add(new B(e3, { dir: `row`, align: `center`, gap: c2(s2(6, 3)) }));
    t3 && r3.add(en(e3, c2(s2(20, 12)), t3[1] === `▲`)), r3.add(new z(e3, { shrink: 1 }, { ...$(s2(i2 ? 20 : 17.5, i2 ? 13 : 11)), align: `center`, wrap: (o2 ? u2 - c2(130) : f2) - (t3 ? c2(s2(26, 15)) : 0) }, t3 ? t3[2] : n2.sub)), l2.heads.push({ n: r3, y: c2(i2 ? s2(127.5, 73.3) : s2(107.6, 71)), dx: i2 ? d2 : 0 });
  }
  let h2 = n2.seal.length ? l2.add(new bt(e3, {}, n2.seal.map((e4) => e4.toLocaleUpperCase(`vi`)), c2(s2(117, 58)), true, { tilt: -14, waves: i2 })) : null;
  h2 && l2.corner.push({ n: h2, x: c2(s2(101, 47)), y: c2(s2(77, 47)) });
  let g2 = l2.add(new Ke(e3, {}, r2, s2(42, 22) / pe()));
  l2.corner.push({ n: g2, x: c2(s2(28, 16)), y: c2(s2(24, 13.7)) });
  let _2 = c2(s2(201, 101)), v2 = new B(e3, { dir: `row`, align: `start`, gap: 0 }), ee2 = n2.stats.map((t3, n3) => {
    let r3 = v2.add(new B(e3, { dir: `col`, align: `center`, gap: c2(s2(2, 1)), w: _2 })), i3 = r3.add(new z(e3, {}, $(s2(50, 28), a2 && !n3 ? `#ffe9a0` : `#ffffff`, 900), t3.v)), o3 = r3.add(new z(e3, {}, $(s2(24, 13.4)), t3.l));
    return H(i3, Q(s2(50, 28)), _2 - c2(6), 0.6), H(o3, Q(s2(24, 13.4)), _2 - c2(4), 0.7), i3;
  });
  return l2.add(v2), l2.mid = { n: v2, y: c2(s2(296, 190)) }, { frame: l2, nums: v2, vals: ee2, seal: h2, W: u2, P: o2, Z: s2, L: c2 };
}
function an(e3, t2, n2, r2, i2, o2) {
  let s2 = new B(e3, { w: n2, h: n2 }), c2 = { uid: ``, id: t2.id, qty: t2.qty, plus: 0, aff: [] }, l2 = Math.round(n2 * 1.6), u2 = o2.claim ? s2.add(_t(e3, l2, `#ffeea8`)) : null;
  u2 && (u2.lay.abs = { x: (n2 - l2) / 2 - 10, y: (n2 - l2) / 2 - 10 });
  let d2 = s2.add(new We(e3, n2, a[t2.id]?.icon ?? ``));
  if (d2.lay.abs = { x: 0, y: 0 }, o2.got && d2.c.setAlpha(0.7), t2.qty > 1) {
    let a2 = s2.add(new z(e3, {}, $(r2), `${i2 ? `×` : ``}${D(t2.qty)}`));
    a2.measure(), a2.lay.abs = { x: n2 - a2.mw * 0.85, y: n2 - a2.mh * 0.8 };
  }
  let f2 = () => Ze(e3.scene, s2, { item: c2 });
  if (s2.onTap(o2.claim ?? f2, o2.claim ? f2 : void 0), u2 && !Ne()) {
    let t3 = { o: 0 }, n3 = [e3.scene.tweens.add({ targets: u2.c, alpha: 0.2, duration: 700, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }), e3.scene.tweens.add({ targets: t3, o: -6, duration: 700, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => {
      d2.c.y = Math.round((d2.y + t3.o) * d2.k);
    } })];
    u2.c.once(`destroy`, () => n3.forEach((e4) => e4.remove()));
  }
  return s2;
}
var on = (e3, t2, n2, r2, i2) => new Je(e3, {}, { size: O.ctl, variant: i2 ? `gold` : `line`, icon: t2.icon, text: t2.text, dims: { w: n2, h: r2 } }, t2.run);
function sn(e3, t2, n2, r2, i2 = {}) {
  let { frame: a2, nums: o2, vals: s2, seal: c2 } = e3, l2 = () => {
  };
  return { play: (e4, u2) => {
    if (W(a2, { ms: 360, ease: G.std, scale0: 0.96 }), t2.win && nt(a2, 620), a2.art.restart(u2), a2.heads.forEach((e5, t3) => W(e5.n, { ms: 400, delay: 200 + 40 * t3, ease: G.out, scale0: 0.7 })), c2?.slam(500), s2.forEach((e5, t3) => W(e5, { ms: 340, delay: 380 + 90 * t3, ease: G.pop, scale0: 0.6 })), i2.count && s2[0]) {
      let e5 = i2.count, t3 = s2[0];
      l2 = tt(a2.scene, e5.to, 900, 420, (n3) => {
        t3.text = e5.show(n3);
      });
    }
    t2.win && (a2.flash.fire(600), a2.art.wave({ x: 0.5, y: (o2.y + o2.h / 2) / Math.max(1, a2.h), size: Math.min(220, o2.w * 0.5), border: 5, color: L.gold100, delay: 600, ms: 600 }));
    for (let e5 of n2) $e(e5, 300, 600);
    Ut(r2, 800, 6), e4 && ie.sfx(t2.win ? `big` : `open`);
  }, tick: () => a2.art.tick(), destroy: () => l2() };
}
function cn(e3, t2, n2, r2) {
  let i2 = At(n2), a2 = n2.mine, o2 = rn(e3, t2, i2, r2, true), { frame: s2, Z: c2, L: l2 } = o2, u2 = !!a2.mail && !!Me.mail.list.find((e4) => e4.id === a2.mail)?.claimed, d2 = a2.chest && !u2 ? () => {
    r2(), a2.mail ? (je(), I(`mailClaim`, { id: a2.mail })) : me(`mail`, true);
  } : void 0, f2 = [], p2 = [], m2 = 0, h2 = (e4, t3) => {
    m2 += t3, s2.lows.push({ n: e4, y: l2(m2) }), f2.push(e4);
  };
  if (a2.lots ? h2(s2.add(on(e3, { text: E(`ui.tongVan.resLots`), icon: `dau-bao`, variant: `primary`, run: () => {
    r2(), j(`dauBao`);
  } }, l2(c2(294, 175)), l2(c2(50, 39)), !o2.P)), c2(30.4, 30)) : m2 = c2(-19, -14), i2.note) {
    let t3 = s2.add(new z(e3, {}, { ...$(c2(21, 11.5)), align: `center`, wrap: o2.W - l2(16) }, i2.note));
    H(t3, Q(c2(21, 11.5)), o2.W - l2(16), 0.75), h2(t3, c2(45, 36));
  } else m2 += c2(21.4, 20);
  if (i2.gift) {
    let t3 = s2.add(new B(e3, { dir: `row`, align: `center`, gap: l2(c2(21, 34)) })), n3 = l2(c2(104, 68));
    for (let r4 of i2.gift.items) p2.push(t3.add(an(e3, r4, n3, c2(36, 20), o2.P, { claim: d2, got: u2 })));
    h2(t3, c2(63.6, 42));
    let r3 = s2.add(new z(e3, {}, $(c2(21, 13)), u2 ? E(`ui.res.tv.chestGot`) : d2 && a2.mail ? E(`ui.res.tv.chestTap`) : E(`ui.res.tv.chest`)));
    H(r3, Q(c2(21, 13)), o2.W - l2(24), 0.8), h2(r3, c2(69.5, 43));
  }
  return sn(o2, i2, f2, p2);
}
function ln(e3, t2, n2, r2, i2) {
  let a2 = r2.mine, o2 = rn(e3, t2, n2, i2, false, true), { frame: s2, Z: c2, L: l2 } = o2, u2 = [], d2 = [], f2 = s2.add(new B(e3, { dir: `row`, align: `center`, gap: l2(c2(15, 10)) })), p2 = l2(c2(291, 152)), m2 = l2(c2(52, 36));
  f2.add(on(e3, { text: E(`ui.siege.res.report`), icon: `scroll-unfurled`, variant: `soft`, run: () => {
    i2(), j(`siege`);
  } }, p2, m2, false)), r2.feat?.lots && f2.add(on(e3, { text: E(`ui.contest.tab.dauBao`), icon: `dau-bao`, variant: `primary`, run: () => {
    i2(), j(`dauBao`);
  } }, p2, m2, true)), s2.lows.push({ n: f2, y: l2(c2(38, 29.3)) }), u2.push(f2);
  let h2 = s2.add(new B(e3, { dir: `row`, align: `center`, gap: l2(c2(34, 13)) }));
  for (let t3 of n2.gift?.items ?? []) d2.push(h2.add(an(e3, t3, l2(c2(120, 66)), c2(30, 16), o2.P, {})));
  let g2 = (t3, n3, r3) => {
    let i3 = h2.add(new B(e3, { dir: `col`, align: `center`, gap: 0 })), a3 = i3.add(new B(e3, { dir: `row`, align: `center`, gap: l2(c2(6, 3)) }));
    a3.add(new We(e3, l2(c2(46, 30)), t3)), a3.add(new z(e3, {}, $(c2(26, 14.4)), n3)), a3.measure(), i3.add(new z(e3, {}, { ...$(c2(19, 9.4)), align: `center`, wrap: Math.max(a3.mw * 1.5, l2(c2(100, 56))) }, r3));
  };
  g2(`dau-bao`, D(r2.feat?.lots ?? 0), E(`ui.siege.res.lotsCap`)), a2.contrib && g2(`trophy`, `+${D(a2.contrib)}`, E(`ui.guild.contribution`)), a2.tuVi && g2(`lightning-helix`, `+${D(a2.tuVi)}`, E(`ui.money.tuVi`)), r2.guildRank && g2(`pagoda`, E(`ui.contest.hud.rank`, { n: r2.guildRank }), E(`ui.siege.res.guildFeat`)), h2.add(new qe(e3, { w: l2(c2(42, 22)), h: l2(c2(42, 22)) }, r2.feat?.lots ? E(`ui.siege.res.lots`, { n: r2.feat.lots }) : E(`ui.siege.res.lotsNone`), [...(r2.feat?.parts ?? []).map((e4) => St([e4])), ...a2.contrib ? [E(r2.win ? `ui.siege.res.won` : `ui.siege.res.notWon`)] : []])), s2.lows.push({ n: h2, y: l2(c2(131, 90)) }), u2.push(h2);
  let _2 = s2.add(new z(e3, {}, { ...$(c2(20, 11)), align: `center`, wrap: o2.W - l2(24) }, n2.note || E(`ui.res.mail`)));
  return s2.lows.push({ n: _2, y: l2(c2(182, 130)) }), u2.push(_2), sn(o2, n2, u2, d2, { count: { to: a2.pts ?? 0, show: (e4) => N(Math.round(e4 * 10) / 10) } });
}
function un(e3, t2, n2) {
  let r2 = n2.mine, i2 = () => {
    M.result = null;
  };
  if (!O.short) return cn(e3, t2, n2, i2);
  let a2 = [];
  return r2.chest && r2.mail ? a2.push({ text: E(`ui.tongVan.resClaim`), icon: `envelope`, variant: `primary`, run: () => {
    i2(), je(), I(`mailClaim`, { id: r2.mail });
  } }) : r2.chest && a2.push({ text: E(`ui.win.mail`), icon: `envelope`, variant: `primary`, run: () => {
    i2(), me(`mail`, true);
  } }), r2.lots && a2.push({ text: E(`ui.tongVan.resLots`), icon: `dau-bao`, variant: `soft`, run: () => {
    i2(), j(`dauBao`);
  } }), a2.push({ text: E(`ui.contest.res.close`), variant: a2.length ? `ghost` : `primary`, run: i2 }), Z(e3, t2, At(n2), a2);
}
function dn(e3, t2, n2) {
  let r2 = xt(n2), i2 = r2.mine;
  if (!i2) return null;
  let a2 = { scene: r2.scene, label: E(`ui.gact.siegeName`), title: r2.title, sub: r2.sub, win: r2.win, dim: !r2.win, seal: r2.seal, stats: [{ v: N(i2.pts ?? 0), l: E(`ui.siege.hud.merit`) }, { v: String(i2.rank || `—`), l: E(`ui.siege.res.rankIn`) }, { v: `${i2.kills ?? 0}/${i2.deaths ?? 0}`, l: E(`ui.siege.hud.kd`) }], gift: i2.gifts?.length || i2.tuVi ? { items: i2.gifts ?? [], ...i2.tuVi ? { tuVi: i2.tuVi } : {} } : null, giftCap: E(`ui.res.mail`), note: i2.gifts?.length || i2.contrib ? `` : E(`ui.siege.res.noPrize`, { pts: 10, mins: f / 6e4 }) }, o2 = () => {
    Ce.result = null;
  };
  if (!O.short) return ln(e3, t2, a2, r2, o2);
  let s2 = [];
  return r2.feat?.lots && s2.push({ text: E(`ui.contest.tab.dauBao`), icon: `dau-bao`, variant: `primary`, run: () => {
    o2(), j(`dauBao`);
  } }), s2.push({ text: E(`ui.siege.res.report`), icon: `scroll-unfurled`, variant: `soft`, run: () => {
    o2(), j(`siege`);
  } }), s2.push({ text: E(`ui.contest.res.close`), variant: `ghost`, run: o2 }), Z(e3, t2, a2, s2, { count: { to: i2.pts ?? 0, show: (e4) => N(Math.round(e4 * 10) / 10) }, foot: (t3) => {
    let n3 = t3.add(new B(e3, { dir: `row`, align: `center`, justify: `center`, gap: O.short ? 14 : 22 }));
    n3.add(Kt(e3, `dau-bao`, D(r2.feat?.lots ?? 0), E(`ui.siege.res.lotsCap`))), i2.contrib && n3.add(Kt(e3, `trophy`, `+${D(i2.contrib)}`, E(`ui.guild.contribution`))), r2.guildRank && n3.add(Kt(e3, `pagoda`, E(`ui.contest.hud.rank`, { n: r2.guildRank }), E(`ui.siege.res.guildFeat`))), n3.add(new qe(e3, {}, r2.feat?.lots ? E(`ui.siege.res.lots`, { n: r2.feat.lots }) : E(`ui.siege.res.lotsNone`), [...(r2.feat?.parts ?? []).map((e4) => St([e4])), ...i2.contrib ? [E(r2.win ? `ui.siege.res.won` : `ui.siege.res.notWon`)] : []]));
  } });
}
function fn(e3, t2, n2, r2, i2) {
  let a2 = O.narrow, o2 = t2.name === A.guild?.name, s2 = (e4, t3, n3 = `#ffffff`) => ({ px: e4, weight: t3, color: n3, halo: L.navy950, stroke: 3, shadowY: 0 }), c2 = new B(e3, { dir: `row`, align: `center`, gap: a2 ? 6 : 8, pad: [2, 8], w: i2 });
  return o2 && c2.add(new R(e3, { abs: { x: 0, y: 0 }, w: i2, h: a2 ? 34 : 42 }, `cr-mine`, { r: Ue.lg, fill: `rgba(249,201,95,0.3)` })), c2.add(new ut(e3, {}, a2 ? 28 : 34, n2)), c2.add(new dt(e3, {}, { emblem: t2.emblem, size: a2 ? 26 : 32 })), c2.add(new z(e3, { grow: 1, shrink: 1 }, s2(e3.fs(`sm`), 800), t2.name)), r2 && c2.add(new z(e3, {}, s2(e3.fs(`xs`), 600, L.sky200), E(`ui.contest.genCount`, { n: t2.bosses }))), c2.add(new z(e3, {}, s2(e3.fs(`md`), 800, L.gold200), N(t2.pts))), c2;
}
function pn(e3, t2, n2, r2, i2) {
  let a2 = O.narrow, o2 = O.short, s2 = (e4, t3, n3 = `#ffffff`) => ({ px: e4, weight: t3, color: n3, halo: L.navy950, stroke: 3, shadowY: 0 });
  if (!o2) {
    let n3 = t2.add(new B(e3, { dir: `row`, align: `center`, justify: `center`, gap: 8, pad: [6, 0, 2, 0], w: i2 })), r3 = Math.min(70, i2 * 0.18);
    n3.add(Ft(e3, r3, false)), n3.add(It(e3)), n3.add(new z(e3, {}, { px: e3.fs(`xs`), weight: 700, color: L.gold200, halo: L.navy950, stroke: 2.5, shadowY: 1 }, E(`ui.contest.res.topOne`))), n3.add(It(e3)), n3.add(Ft(e3, r3, true));
  }
  let c2 = t2.add(new B(e3, { dir: `row`, align: `center`, gap: a2 ? 6 : 8, pad: [2, 8], w: i2 }));
  c2.add(new ut(e3, {}, a2 ? 28 : 34, n2.rank)), c2.add(new dt(e3, {}, { emblem: n2.emblem, size: a2 ? 26 : 32 }));
  let l2 = c2.add(new B(e3, { dir: `col`, gap: 0, grow: 1, shrink: 1 }));
  l2.add(new z(e3, { shrink: 1 }, s2(e3.fs(`sm`), 800), n2.name));
  let u2 = r2 ? `${n2.guild} · ${E(`ui.contest.roomN`, { n: n2.tier + 1, of: p.length })}` : n2.guild;
  l2.add(new z(e3, { shrink: 1 }, s2(e3.fs(`xs`), 600, L.sky200), o2 ? `${E(`ui.contest.res.topOne`)} · ${u2}` : `${u2} · ${E(`ui.contest.res.allRooms`)}`)), c2.add(new z(e3, {}, s2(e3.fs(`md`), 800, L.gold200), N(n2.pts)));
}
function mn(e3, t2, n2) {
  let r2 = Ct(n2), i2 = r2.mine, a2 = { scene: r2.scene, label: E(`ui.contest.res.lastRound`), title: r2.name, sub: r2.sub, win: r2.top, dim: false, seal: [], stats: i2 ? [{ v: String(i2.rank || `—`), l: E(`ui.rank.yourRank`) }, { v: N(i2.pts), l: E(`ui.war.points`) }, { v: String(i2.guildRank || `—`), l: E(`ui.contest.res.guildRank`) }] : [], gift: r2.prize?.items.length ? { items: r2.prize.items } : null, giftCap: E(`ui.contest.res.mail`), note: r2.prize?.items.length ? `` : r2.prize ? E(`ui.contest.res.contribOnly`, { realm: P.level(20) }) : i2 ? E(`ui.contest.res.noPrize`, { n: 10, mins: d / 6e4 }) : `` }, o2 = () => {
    De.result = null;
  }, s2 = X.size(t2)[0], c2 = Math.min(s2 - 32, 460);
  return Z(e3, t2, a2, [{ text: Ie(`dauBao`), icon: `dau-bao`, variant: `primary`, run: () => {
    o2(), j(`dauBao`);
  } }, { text: E(`ui.contest.res.close`), variant: `ghost`, run: o2 }], { onArt: (t3) => {
    if (!r2.podium.length) return;
    let a3 = t3.add(new B(e3, { dir: `col`, align: `stretch`, gap: O.short ? 0 : 2, w: c2 }));
    r2.podium.forEach((t4, r3) => a3.add(fn(e3, t4, r3 + 1, n2.id === `thanTuong`, c2)));
    let o3 = r2.people[0];
    !o3 || !i2 || i2.rank <= 1 || pn(e3, a3, o3, n2.id === `tienMinh`, c2);
  } });
}
var hn = class extends R {
  art;
  head;
  podium;
  bar;
  scrim;
  constructor(e3, t2) {
    super(e3, {}, `td-frame`, { r: 16, drop: [[4, 0, `rgba(20,30,60,0.35)`], [12, 28, `rgba(0,0,0,0.3)`]] }), this.scrim = t2;
  }
  intrinsic() {
    for (let e4 of this.kids) e4.shown && e4.measure();
    let e3 = this.scrim.inner, t2 = this.scene.scale.height / this.k;
    return [Math.min(980, e3.w), Math.min(O.short ? t2 - 16 : Math.min(640, t2 - 24), e3.h)];
  }
  arrange(e3, t2, n2, r2) {
    let i2 = O.short;
    this.art.lay.abs = { x: 0, y: 0 }, this.art.lay.w = n2, this.art.lay.h = r2, this.head.lay.abs = { x: 0, y: 0 }, this.head.lay.w = n2, this.bar.lay.maxW = n2 - 28, this.bar.measure();
    let a2 = this.bar.mw, o2 = this.bar.mh, s2 = i2 ? 8 : 14;
    this.bar.lay.abs = { x: (n2 - a2) / 2, y: r2 - s2 - o2 }, this.podium.measure(), this.podium.lay.abs = { x: (n2 - this.podium.mw) / 2, y: r2 - s2 - o2 - 4 - this.podium.mh };
    for (let e4 of [this.art, this.head]) e4.measure();
    super.arrange(e3, t2, n2, r2);
  }
};
function gn(e3, t2, n2) {
  let r2 = Tt(n2), a2 = O.short, o2 = O.narrow, s2 = o2 && !a2, c2 = t2.box.add(new hn(e3, t2));
  c2.art = c2.add(new rt(e3, {}, r2.scene, { focus: [0.5, 0.45], corners: [16, 16, 16, 16], filter: r2.win ? `` : `saturate(0.75) brightness(0.95)`, shade: [[0, 0.55], [0.34, 0.12], [0.62, 0.1], [1, 0.5]], pan: { from: 1.12, ms: 3e3 } }));
  let l2 = Math.min(980, t2.inner.w);
  c2.head = c2.add(new B(e3, { dir: `col`, align: `center`, gap: 4, pad: [a2 ? 10 : 18, 16, 0, 16] }));
  let u2 = a2 ? 34 : 52;
  r2.crest && c2.head.add(new it(e3, { w: u2, h: u2 }, r2.crest, { shadows: [[3, 6, He(0.5)]] }));
  let d2 = a2 ? Vt(e3) : e3.fs(`x3`);
  c2.head.add(Wt(new Lt(e3, {}, { label: `${E(`ui.thiDau.title`)} · ${P.sect(r2.sect)}`, title: r2.verdict, sub: r2.sub, wrap: l2 - 32, px: d2 }), e3, r2.verdict, d2, l2 - 32));
  let f2 = a2 ? 112 : o2 ? 140 : 200, p2 = f2 * 2.4, m2 = f2 * 1.5;
  c2.podium = c2.add(new B(e3, { w: p2, h: m2 }));
  let h2 = f2 * 2.2 * 0.75, g2 = r2.stage ? c2.podium.add(new it(e3, { abs: { x: f2 * 0.1, y: m2 - h2 }, w: f2 * 2.2, h: h2 }, r2.stage, { fit: `width`, pos: [0.5, 1], shadows: [[6, 10, He(0.35)]] })) : null, _2 = n2.finish === `champ` ? L.gold100 : L.sky200, v2 = f2 * 0.9, ee2 = r2.win ? c2.podium.add(new vt(e3, { abs: { x: p2 / 2 - v2 * 1.3, y: m2 - f2 * 0.86 - v2 * 1.3 } }, { size: v2, border: 5, color: _2 })) : null, te2 = c2.podium.add(new Ye(e3, { abs: { x: (p2 - f2 * 0.95) / 2, y: m2 - f2 * 0.36 - f2 * 1.18 } }, Pe({ ...k, gender: k.appearance?.gender }), f2, 1, void 0, { mine: true })), y2 = r2.win ? c2.podium.add(new yt(e3, { abs: { x: -p2 * 0.4, y: -m2 * 0.4 }, w: p2 * 1.8, h: m2 * 1.8 }, { color: L.gold100, stop: 0.6 })) : null, b2 = r2.win ? c2.add(new bt(e3, { abs: s2 ? { r: 12, y: 0 } : { r: 22, y: 18 } }, r2.seal, a2 ? 56 : o2 ? 64 : 84)) : null, x2 = c2.bar = c2.add(new R(e3, { dir: s2 ? `col` : `row`, align: `center`, justify: `center`, gap: s2 ? 10 : 18, pad: a2 ? [6, 12] : [10, 16] }, `hud`, ze.hud)), S2 = x2.add(new B(e3, { dir: `row`, gap: 16 })), C2 = (t3, n3, r3 = ``) => {
    let i2 = S2.add(new B(e3, { dir: `col`, align: `center`, minW: 44 })), a3 = i2.add(new B(e3, { dir: `row`, align: `end` }));
    a3.add(new V(e3, {}, { px: e3.fs(`xl`), weight: 800, color: J.body }, 1.1, 0, t3)), r3 && a3.add(new V(e3, { dy: -e3.fs(`xl`) * 0.12 / e3.k }, { px: e3.fs(`sm`), weight: 800, color: J.faint }, 1.1, 0, r3)), i2.add(new V(e3, {}, { px: e3.fs(`xs`), weight: 600, color: J.faint }, 1.45, 0, n3));
  };
  C2(String(n2.place), E(`ui.thiDau.res.rank`), `/${n2.total}`), C2(String(n2.win), E(`ui.arena.winShort`)), C2(String(n2.lose), E(`ui.arena.loseShort`));
  let w2 = [];
  if (n2.pages) {
    let t3 = x2.add(new B(e3, { dir: `row`, align: `center`, gap: 8 }));
    w2 = t3.add(new at(e3, {}, { items: [{ id: i, qty: n2.pages }] }, a2 ? 38 : 46)).cells;
    let r3 = t3.add(new B(e3, { dir: `col`, align: `start` }));
    r3.add(new V(e3, {}, { px: e3.fs(`sm`), weight: 900, color: J.body }, 1.45, 0, `${P.item(i)} ×${n2.pages}`)), r3.add(new V(e3, {}, { px: e3.fs(`xs`), weight: 600, color: J.faint }, 1.45, 0, E(`ui.thiDau.res.mail`)));
  }
  let T2 = n2.pages ? null : x2.add(new V(e3, { minW: 160 }, { px: e3.fs(`xs`), weight: 600, color: J.faint }, 1.45, 0, E(`ui.thiDau.res.noPrize`, { n: 3 }))), ne2 = () => {
    Ae.result = null;
  }, re2 = x2.add(new B(e3, { dir: `row`, align: `center`, gap: 8 }));
  if (n2.pages && re2.add(new Je(e3, {}, { size: O.ctl, variant: `gold`, icon: `spell-book`, text: E(`ui.thiDau.res.read`) }, () => {
    ne2(), ge(`matTich`);
  })), re2.add(new Je(e3, {}, { size: O.ctl, variant: n2.pages ? `line` : `gold`, text: E(`ui.contest.res.close`) }, ne2)), T2) {
    let e4 = l2 - 28 - (a2 ? 24 : 32);
    S2.measure(), re2.measure(), T2.setWrap(Math.max(160, s2 ? e4 : e4 - 36 - S2.mw - re2.mw));
  }
  return { play: (t3, n3) => {
    b2 && s2 && (b2.lay.abs = { r: 12, y: c2.h * 0.36 }, e3.dirty()), W(c2, { ms: 360, ease: G.std, scale0: 0.96 }), r2.win && nt(c2, 620), c2.art.restart(n3), W(c2.head, { ms: 400, delay: 240, ease: G.out, scale0: 0.7 }), b2?.slam(500), g2 && W(g2, { ms: 380, delay: 100, ease: G.out, scale0: 0.7 }), W(te2, { ms: 500, delay: 320, ease: G.hero, dy0: 18 }), te2.breathe(820), ee2?.fire(600), y2?.fire(600), $e(x2, 300, 600), Ut(w2, 800, 0), t3 && ie.sfx(r2.win ? `big` : `open`);
  }, tick: () => c2.art.tick() };
}
var _n = (e3, t2, n2) => new U(e3, { w: n2, h: Math.round(n2 * 2 / 3) }, (e4, n3, r2, i2) => ve(e4, t2, 0, 0, r2, i2), 0, () => `vflag|${t2}`), vn = class extends B {
  constructor(e3, t2, n2) {
    let r2 = O.narrow;
    super(e3, { dir: `row`, align: `center`, gap: r2 ? 6 : 8, pad: [3, 8] });
    let i2 = (e4, t3, n3 = `#ffffff`) => ({ px: e4, weight: t3, color: n3, halo: L.navy950, stroke: 3 }), a2 = t2.mine ? L.gold200 : `#ffffff`, o2 = r2 ? 24 : 28;
    this.add(new it(e3, { w: o2, h: o2 }, ft(t2.v), { shadows: [[2, 3, He(0.4)]] })), this.add(_n(e3, t2.v, r2 ? 18 : 21));
    let s2 = this.add(new B(e3, { dir: `col`, align: `start`, grow: 1, shrink: 1 })), c2 = s2.add(new B(e3, { dir: `row`, align: `center`, gap: 6 }));
    c2.add(new z(e3, { shrink: 1 }, i2(e3.fs(`sm`), 800, a2), t2.name)), t2.tag && c2.add(new z(e3, { shrink: 1 }, i2(e3.fs(`xs`), 600, t2.mine ? `#ffffff` : L.gold200), t2.tag));
    let l2 = (n2 ? s2 : this).add(new B(e3, { dir: `row`, align: `center`, gap: 6 }));
    l2.add(new z(e3, {}, i2(e3.fs(n2 ? `xs` : `sm`), 800, a2), E(`ui.tv.end.per`, { n: t2.head }))), l2.add(new z(e3, {}, i2(e3.fs(`xs`), 600, L.sky200), E(`ui.tv.end.heads`, { n: t2.n })));
  }
};
function yn(e3, t2, n2) {
  let r2 = pt(n2, de()), i2 = O.short, a2 = n2.reward?.buff ?? 0, o2 = { scene: r2.scene, label: E(`ui.tv.title`), title: r2.title, sub: ``, win: r2.win, dim: n2.result === `lose`, seal: r2.seal, stats: [{ v: D(0), l: E(`ui.war.points`) }, { v: `${n2.pos}/${n2.n}`, l: E(`ui.siege.res.rankIn`) }, { v: `${n2.kills}/${n2.deaths}`, l: E(`ui.siege.hud.kd`) }], gift: n2.reward && (n2.reward.huy || n2.reward.tuVi) ? { items: n2.reward.huy ? [{ id: ee, qty: n2.reward.huy }] : [], ...n2.reward.tuVi ? { tuVi: n2.reward.tuVi } : {} } : null, giftCap: E(`ui.tv.end.mail`), note: r2.note }, s2 = !!n2.reward && !(a2 && b(k) >= a2), c2 = [...s2 ? [{ text: E(`ui.win.mail`), icon: `envelope`, variant: `primary`, run: () => {
    ht(), me(`mail`, true);
  } }] : [], { text: E(`ui.tv.end.board`), variant: s2 ? `soft` : `primary`, run: () => {
    ht(), _e(`rank`);
  } }, { text: E(`ui.contest.res.close`), variant: `ghost`, run: ht }], l2 = null, u2 = ``, d2 = Z(e3, t2, o2, c2, { count: { to: n2.points, show: (e4) => D(Math.round(e4)) }, wave: ye(n2.vuc), help: { title: E(`ui.tv.end.rules`), rules: [...n2.troops ? [[`stars-stack`, `${E(`ui.tv.end.troops`)}${ce()}${D(n2.troops)}`]] : [], ...r2.rules] }, onArt: (n3) => {
    let a3 = Math.min(X.size(t2)[0] - 32, 440), o3 = n3.add(new B(e3, { dir: `col`, align: `stretch`, gap: i2 ? 0 : 2, w: a3 })), s3 = r2.rows.map((t3) => new vn(e3, t3, false));
    if (s3.some((e4) => (e4.measure(), e4.mw > a3))) {
      for (let e4 of s3) e4.destroy();
      s3 = r2.rows.map((t3) => new vn(e3, t3, true));
    }
    for (let e4 of s3) o3.add(e4);
  }, foot: (a3) => {
    if (!r2.buff) return;
    let o3 = i2 ? 22 : 26, s3 = X.size(t2)[0] - (i2 ? 16 : 28) - (i2 ? 24 : 36) - o3 - 8, c3 = a3.add(new B(e3, { dir: `row`, align: `center`, justify: `center`, gap: 8 }));
    c3.add(new it(e3, { w: o3, h: o3 }, ft(n2.vuc)));
    let d3 = c3.add(new B(e3, { dir: `col`, align: `start`, shrink: 1 }));
    d3.add(new V(e3, { shrink: 1 }, { px: e3.fs(`sm`), weight: 700, color: J.body }, 1.45, 0, r2.buff)).setWrap(s3), l2 = d3.add(new V(e3, { shrink: 1 }, { px: e3.fs(`xs`), weight: 500, color: J.muted }, 1.45, 0, u2 = r2.buffSub(Ee.sec))), l2.setWrap(s3);
  } }), f2 = d2.tick;
  return d2.tick = () => {
    if (f2?.(), l2) {
      let e4 = r2.buffSub(Ee.sec);
      e4 !== u2 && (u2 = e4, l2.text = e4);
    }
  }, d2;
}
var bn = [{ id: `results`, layer: `top`, make: (e3) => Y(e3, { read: () => {
  let e4 = F.msg;
  if (!e4) return ``;
  let t2 = `a${F.n}`;
  return e4.act === `loiKiep` ? `${t2}|${w(k, Ee.sec) ? `free` : le(`danLoiPhu`) ? `paid` : `none`}` : t2;
}, src: () => F.msg, close: () => {
  F.msg = null;
}, build: (e4, t2) => Xt(e4, t2, F.msg) }) }, { id: `results`, layer: `top`, make: (e3) => Y(e3, { read: () => M.result?.mine ? `tv${M.resultAt}` : ``, src: () => M.result, close: () => {
  M.result = null;
}, build: (e4, t2) => un(e4, t2, M.result) }) }, { id: `results`, layer: `top`, make: (e3) => Y(e3, { read: () => {
  let e4 = Ce.result;
  return e4?.mine ? `s${e4.id}|${A.guild?.id ?? 0}` : ``;
}, src: () => Ce.result, close: () => {
  Ce.result = null;
}, build: (e4, t2) => dn(e4, t2, Ce.result) }) }, { id: `results`, layer: `top`, make: (e3) => Y(e3, { read: () => {
  let e4 = De.result;
  return e4 ? `c${e4.id}|${e4.last.round}` : ``;
}, src: () => De.result, close: () => {
  De.result = null;
}, build: (e4, t2) => mn(e4, t2, De.result) }) }, { id: `results`, layer: `top`, make: (e3) => Y(e3, { read: () => {
  let e4 = Ae.result;
  return e4 ? `t${e4.place}|${e4.finish}|${e4.pages}|${e4.win}|${e4.lose}` : ``;
}, src: () => Ae.result, close: () => {
  Ae.result = null;
}, build: (e4, t2) => gn(e4, t2, Ae.result) }) }, { id: `results`, layer: `top`, make: (e3) => Y(e3, { read: () => {
  let e4 = mt();
  return e4 ? `v${e4.id}` : ``;
}, src: () => be.end, close: ht, build: (e4, t2) => yn(e4, t2, be.end) }) }];
export { bn as n, Gt as t };
