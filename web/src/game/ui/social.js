// Thiên Kiếp Lục — src/game/ui/social.js
import { Wt as e, wt as t } from "../data/nguyenThan.js";
import { Ht as n, Tt as r, Ut as i, _n as a, an as o, sl as s } from "../data/maps.js";
import { La as c, ca as l } from "../data/tongVan.js";
import { Di as u } from "../data/tinhVuc.js";
import { ji as d } from "../data/activityDrops.js";
import { d as f } from "../data/cosmetic.js";
import { L as p, R as m, Z as h } from "../data/hoangLang.js";
import { n as g, o as _ } from "../data/artIndex.js";
import { _ as v, d as y, t as ee, v as b } from "../core/i18nTranslator.js";
import { a as te, r as x } from "../core/gameSessionStore.js";
import { a as ne } from "../screens/LoginAndServerGateScreen.js";
import { l as re, y as ie } from "../hud/social.js";
import { d as S, f as ae, u as C } from "../core/windowManagerStore.js";
import { at as oe, nt as se } from "../hud/BossDamageRankingHud.js";
import { n as ce, t as w } from "../data/vietnameseDisplayNames.js";
import { c as le, f as ue, u as T } from "../data/shared.js";
import { a as de } from "../core/indexClient.js";
import { Ci as fe, ct as pe } from "../network/net.js";
import "../core/assets.js";
import { $ as me, G as he, Q as E, X as ge, a as D, ct as _e, dt as O, i as k, n as A, q as ve, r as j, rt as M, tt as N, ut as P } from "./canvasFlexLayoutNode.js";
import { i as ye, r as F } from "./parts.js";
import { v as I } from "./layout.js";
import { I as L, M as R, _ as be } from "./pop.js";
import { a as xe, r as Se } from "./scroll.js";
import { t as Ce } from "./portrait.js";
import { M as we, _ as Te, g as Ee } from "./canvasButtonsAndInputs.js";
import { $ as De, Jt as Oe, Ot as ke, d as Ae, kt as je, yt as z, zt as Me } from "./window.js";
import { $t as Ne, vi as Pe } from "../data/itemsAndEquipmentCatalog.js";
import { v as Fe } from "./itemAndSkillTooltipBuilder.js";
import "./plate.v2.js";
import "./bar.js";
import { c as Ie } from "../engine/char.js";
import { t as B } from "../core/rankBadge.js";
import { t as V } from "../core/guildEmblem.js";
import { n as H, r as U, t as Le } from "../core/rankRow.js";
var W = { topup: `khung-lenh`, realm: `meditation`, power: `crossed-swords`, bosses: `crowned-skull`, pvp: `bloody-sword`, guild: `pagoda`, pet: `paw-heart`, love: `hearts`, towerSolo: `castle`, towerParty: `three-friends`, arena: `sword-clash`, war: `crossed-swords`, sword: `kiem-tinh`, towerBest: `pagoda`, cos: `khung-lenh`, root: `linh-can`, sect: `crossed-swords`, pk: `skull-crossed-bones`, hiep: `scroll-unfurled`, luyenThe: `luyen-the`, kinhMach: `kinh-mach`, nguyenThan: `nguyen-than`, menhLuan: `menh-luan`, xwar: `crossed-swords`, hoangLang: `an-hoang-lang`, vault: `an-bi-canh`, thiDau: `crossed-swords`, siege: `dia-mach`, tienMinh: `tien-minh`, thanTuong: `than-tuong`, loiKiep: `loi-kiep`, tinhTu: `tinh-tu-do`, alchemy: `mortar`, smith: `anvil-impact` }, Re = { realm: `ui.rank.realm`, power: `ui.power.title`, bosses: `ui.rank.bosses`, pvp: `ui.rank.pvp`, sword: `ui.rank.sword`, root: `ui.rank.root`, towerBest: `ui.rank.towerBest`, towerSolo: `ui.rank.towerSolo`, towerParty: `ui.rank.towerParty`, arena: `ui.rank.arena`, war: `ui.rank.war`, pk: `ui.rank.pk`, hiep: `ui.rank.hiep`, pet: `ui.rank.pet`, cos: `ui.rank.cos`, love: `ui.rank.love`, guild: `ui.win.guild`, sect: `ui.rank.sect`, luyenThe: `ui.rank.luyenThe`, kinhMach: `ui.rank.kinhMach`, nguyenThan: `ui.rank.nguyenThan`, menhLuan: `ui.rank.menhLuan`, xwar: `ui.rank.xwar`, hoangLang: `ui.rank.hoangLang`, vault: `ui.rank.vault`, thiDau: `ui.rank.thiDau`, siege: `ui.rank.siege`, tienMinh: `ui.rank.tienMinh`, thanTuong: `ui.rank.thanTuong`, loiKiep: `ui.rank.loiKiep`, tinhTu: `ui.rank.tinhTu`, alchemy: `ui.rank.alchemy`, smith: `ui.rank.smith` }, G = (e2) => e2 === `topup` ? `Tổng nạp` : v(Re[e2]), ze = { topup: [`topup`], grow: [`realm`, `power`, `sword`, `root`, `luyenThe`, `kinhMach`, `nguyenThan`, `menhLuan`, `loiKiep`, `tinhTu`, `alchemy`, `smith`], sect: [`sect`], fight: [`pk`, `hiep`, `xwar`], bond: [`pet`, `love`, `cos`], guild: [`guild`] }, Be = { topup: `khung-lenh`, grow: `meditation`, sect: `yin-yang`, fight: `crossed-swords`, bond: `paw-heart`, guild: `pagoda` }, Ve = () => Object.keys(ze).map((e2) => [e2, e2 === `topup` ? `Tổng nạp` : v(e2 === `guild` ? `ui.win.guild` : e2 === `sect` ? `ui.rank.sect` : `ui.rank.g.${e2}`), { icon: Be[e2] }]), He = { towerBest: `ui.rank.towerBestShort`, towerSolo: `ui.rank.towerSoloShort`, towerParty: `ui.rank.towerPartyShort` }, Ue = (e2) => ze[e2].filter((e3) => e3 !== `xwar` || ne.xinfo.go || !!ne.xinfo.home).map((e3) => [e3, He[e3] ? v(He[e3]) : G(e3), { icon: W[e3] }]), We = (e2) => G(e2 === `sect` ? `power` : e2), Ge = { realm: `ui.rank.realmNote`, power: `ui.rank.powerNote`, bosses: `ui.rank.bossesNote`, pvp: `ui.rank.pvpNote`, sword: `ui.rank.swordNote`, pet: `ui.rank.petNote`, love: `ui.rank.loveNote`, guild: `ui.rank.guildNote`, sect: `ui.rank.sectNote`, towerSolo: `ui.rank.towerNote`, towerParty: `ui.rank.towerNote`, arena: `ui.rank.arenaNote`, war: `ui.rank.warNote`, pk: `ui.rank.pkNote`, hiep: `ui.rank.hiepNote`, towerBest: `ui.rank.towerBestNote`, cos: `ui.rank.cosNote`, root: `ui.rank.rootNote`, luyenThe: `ui.rank.luyenTheNote`, kinhMach: `ui.rank.kinhMachNote`, nguyenThan: `ui.rank.nguyenThanNote`, menhLuan: `ui.rank.menhLuanNote`, xwar: `ui.rank.xwarNote`, loiKiep: `ui.rank.loiKiepNote`, tinhTu: `ui.rank.tinhTuNote` }, Ke = (e2) => Ge[e2] ? v(Ge[e2]) : void 0, qe = { xwar: { closesAt: (e2) => h(e2) + p, tiers: () => {
  let e2 = i(o(x.realm ?? 0, x.layer ?? 1), r.xwar.win) * n;
  return m.map((t2, n2) => ({ place: n2 + 1, title: n2 ? v(`ui.rank.place`, { n: n2 + 1 }) : `${v(`ui.rank.place`, { n: 1 })} · ${w.title(`lienDauBaChu`)}`, tuVi: Math.round(e2 * t2) }));
}, note: `ui.rank.xwarPrizeNote` } }, Je = { alchemy: () => {
  S(`rank`, false), pe(`danSu`);
}, smith: () => {
  S(`rank`, false), fe(`craft`), pe(`luuThietThu`);
}, xwar: () => {
  ae.activityTab = `cal`, S(`activity`, true);
}, bosses: () => S(`bosses`, true), arena: () => S(`arena`, true), guild: () => S(`guild`, true), sword: () => S(`sword`, true), pet: () => S(`companion`, true), root: () => C(`linhCan`), realm: () => C(`canhGioi`), luyenThe: () => C(`luyenThe`), kinhMach: () => C(`kinhMach`), nguyenThan: () => C(`nguyenThan`), cos: () => S(`avatar`, true), menhLuan: () => S(`menhLuan`, true), loiKiep: () => C(`loiKiep`), tinhTu: () => C(`tinhTu`) }, Ye = (e2, t2) => t2 && u.includes(e2), Xe = (e2, t2, n2) => n2 || e2 === `xwar` ? { kind: e2, x: true } : e2 === `sect` ? { kind: e2, sect: t2 } : { kind: e2 }, Ze = (e2) => {
  let t2 = d(e2);
  return v(`ui.rank.lkVal`, { k: t2.k, time: oe(t2.ms / 1e3) });
}, Qe = (e2) => {
  let t2 = Math.min(112, Math.floor(e2 / 1e3));
  return v(`ui.rank.ttVal`, { sao: t2, n: y(e2 - t2 * 1e3) });
}, K = (e2, t2) => e2 === `topup` ? `${t2.toLocaleString("vi-VN")} VNĐ` : e2 === `alchemy` || e2 === `smith` ? v(e2 === `alchemy` ? `ui.rank.alchemyVal` : `ui.rank.smithVal`, { n: y(t2) }) : e2 === `loiKiep` ? Ze(t2) : e2 === `tinhTu` ? Qe(t2) : e2 === `power` || e2 === `sect` ? v(`ui.rank.powerVal`, { n: y(t2) }) : e2 === `bosses` ? v(`ui.rank.bossVal`, { n: y(t2) }) : e2 === `pvp` || e2 === `pk` || e2 === `hiep` ? v(`ui.rank.pvpVal`, { n: y(t2) }) : e2 === `pet` ? v(`ui.rank.petVal`, { n: y(t2) }) : e2 === `love` ? v(`ui.rank.loveVal`, { n: y(t2) }) : e2 === `hoangLang` ? v(`ui.rank.mobVal`, { n: y(t2) }) : e2 === `vault` ? v(`ui.rank.runVal`, { n: y(t2) }) : e2 === `thiDau` || e2 === `siege` || e2 === `tienMinh` || e2 === `thanTuong` ? v(`ui.rank.arenaVal`, { n: y(t2) }) : e2 === `towerSolo` || e2 === `towerParty` || e2 === `towerBest` ? v(`ui.rank.floorVal`, { n: t2 }) : e2 === `arena` ? v(`ui.rank.arenaVal`, { n: y(t2) }) : e2 === `war` ? v(`ui.rank.warVal`, { n: y(t2) }) : e2 === `xwar` ? v(`ui.xwar.pts`, { pts: y(t2) }) : e2 === `sword` ? v(`ui.rank.swordVal`, { n: t2 }) : e2 === `cos` ? v(`ui.rank.cosVal`, { n: y(t2) }) : e2 === `root` ? t2 >= 1e3 ? v(`ui.rank.rootVal`, { s: Math.floor(t2 / 1e3), p: t2 % 1e3 }) : `${t2 % 1e3}%` : v(`ui.rank.expVal`, { n: se(t2) }), $e = (e2) => [[e2.name, e2.srv].filter(Boolean).join(` · `), K(`xwar`, e2.value), v(`ui.rank.xwarHead`, { n: y(e2.fine ?? 0) }), v(`ui.rank.xwarPeople`, { n: y(e2.members ?? 0) }), v(`ui.rank.xwarSessions`, { n: e2.sub ?? `0` })], et = (e2) => e2 === `realm` ? `realm` : e2 === `power` || e2 === `sect` ? `power` : `text`, tt = (e2, t2) => e2 === `alchemy` || e2 === `smith` || e2 === `root` || e2 === `loiKiep` || e2 === `tinhTu` || e2 === `towerSolo` || e2 === `towerParty` || e2 === `towerBest` ? K(e2, t2) : y(t2), nt = (e2) => a(e2), rt = (e2, t2, n2) => {
  let r2 = e2[t2 - 1], i2 = e2[t2];
  return !!r2 && r2.value === i2.value && (n2 !== `realm` || (r2.dq ?? 0) === (i2.dq ?? 0) && r2.fine === i2.fine);
}, q = (e2) => e2 && _(`sect/crest-${e2}`) ? g(`sect/crest-${e2}`) : null, it = /* @__PURE__ */ new WeakMap();
function at(e2) {
  if (!e2) return 0;
  let t2 = it.get(e2);
  return t2 === void 0 && it.set(e2, t2 = de.sec), t2;
}
function ot(e2) {
  let t2 = at(e2), n2 = e2 ? Math.max(0, Math.floor((de.sec - t2) / 1e3)) : 0;
  return n2 < 60 ? v(`ui.rank.updatedSec`, { n: n2 }) : v(`ui.rank.updated`, { time: ee(de.sec, t2) });
}
function st(e2, t2, n2, r2) {
  let i2 = e2 === `guild` ? ie.guild?.name : e2 === `sect` && t2 !== x.sect ? void 0 : x.name, a2 = r2 && i2 ? r2.findIndex((t3) => t3.name === i2 || e2 === `love` && t3.sub === i2) : -1, o2 = a2 >= 0 && r2 ? { pos: a2 + 1, value: r2[a2].value } : ie.rankMe[re(e2, t2, n2)] ?? null, s2 = o2 && r2 ? r2[o2.pos - 2] : void 0;
  return { self: i2, mine: a2, pos: o2, above: s2, gap: s2 && o2 ? s2.value - o2.value + 1 : 0, tiedAbove: !!s2 && !!o2 && s2.value === o2.value && (e2 !== `realm` || s2.fine === void 0 || s2.fine === x.tuVi), fineGap: e2 === `realm` && s2 && o2 && s2.value === o2.value && s2.fine !== void 0 && x.tuVi !== void 0 && (s2.dq ?? 0) === (x.dq?.vi ?? 0) ? Math.floor(s2.fine - x.tuVi) + 1 : 0 };
}
function ct(e2, t2, n2, r2) {
  let { self: i2, pos: a2, gap: o2, fineGap: s2, tiedAbove: c2 } = r2, l2 = e2 === `cos` && i2 && !a2 ? te() : null, u2 = l2 ? f(l2) : 0, d2 = l2 ? `${v(`ui.cos.score`, { n: u2 })} · ${Ne(u2)}` : i2 ? o2 > 0 ? `▲ ${s2 > 0 ? v(`ui.rank.toBeatFine`, { n: y(s2), pos: a2.pos - 1 }) : e2 === `realm` ? v(`ui.rank.toBeatRealm`, { pos: a2.pos - 1 }) : e2 === `loiKiep` ? v(`ui.rank.toBeatLk`, { pos: a2.pos - 1 }) : e2 === `tinhTu` ? v(`ui.rank.toBeatTt`, { pos: a2.pos - 1 }) : v(c2 ? `ui.rank.toBeatTie` : `ui.rank.toBeat`, { n: K(e2, o2), pos: a2.pos - 1 })}` : a2?.pos === 1 ? v(`ui.rank.top1`) : !a2 && n2 ? n2.length ? v(`ui.rank.notTop`, { n: n2.length }) : v(`ui.rank.emptyBoard`) : void 0 : e2 === `sect` ? v(`ui.rank.otherSect`, { sect: w.sect(t2) }) : v(`ui.rank.noGuild`), p2 = !a2 && n2 && n2.length >= 50 && ![`realm`, `root`, `guild`, `cos`, `loiKiep`].includes(e2) ? `${d2} · ${v(`ui.rank.toEnter`, { n: K(e2, (n2.at(-1)?.value ?? 0) + 1) })}` : d2;
  return { title: `${v(e2 === `guild` ? `ui.rank.yourGuild` : `ui.rank.yourRank`)}${i2 ? ` · ${i2}` : ``}`, sub: p2, ok: o2 > 0 };
}
var lt = (t2) => {
  let n2 = e[le(t2)]?.color ?? `#c8d0dc`;
  return _e(n2.startsWith(`#`) ? n2 : `#c8d0dc`, 58, `#1a1430`);
}, ut = (e2, t2 = ``) => e2.realm === void 0 ? { sub: t2, note: `` } : { sub: T({ realm: e2.realm, layer: e2.layer ?? 1 }), subColor: lt(e2.realm), note: t2 }, J = { name: `sm`, sub: `xs`, col: `sm`, head: `xs`, mineName: `sm`, mineSub: `xs`, group: `md`, seal: `sm`, age: `xs`, card: `xl`, cardTall: `sm`, cardSub: `xs`, pager: `lg` }, dt = class extends j {
  g = null;
  n;
  glyph = ``;
  size;
  constructor(e2, t2, n2 = `row`, r2 = false) {
    super(e2, { dir: `row`, align: `center`, gap: 4, ...t2 }), this.size = n2;
    let i2 = { px: e2.fs(n2 === `p1` ? `xl` : n2 === `p2` ? `lg` : `md`), weight: 800, color: n2 === `p1` ? E.gold800 : N.title };
    this.n = this.add(r2 ? new R(e2, {}, { ...i2, align: `right` }, 1.15) : new A(e2, {}, i2));
  }
  set(e2, t2) {
    return e2 !== this.glyph && (this.glyph = e2, this.g && this.remove(this.g), this.g = new Me(this.root, e2, this.size === `p1` ? 24 : this.size === `p2` ? 20 : 18), this.add(this.g), this.kids.splice(this.kids.indexOf(this.g), 1), this.kids.unshift(this.g)), this.n.text = t2, this;
  }
};
function ft(e2, t2, n2, r2, i2 = 0.8, a2 = 700) {
  let o2 = Math.max(0, ...e2.map((e3) => L(`${a2} ${t2 / r2}px ${me}`, e3)));
  return o2 > n2 ? Math.max(t2 * i2, t2 * n2 / o2) : t2;
}
function pt(e2, t2, n2, r2 = 0.8) {
  let i2 = Math.max(...e2.text.split(`
`).map((n3) => L(`800 ${t2 / e2.k}px ${me}`, n3)));
  e2.style({ px: i2 > n2 ? Math.max(t2 * r2, t2 * n2 / i2) : t2 }), e2.measure();
}
var mt = class extends j {
  badge;
  tx;
  dao;
  split;
  px0;
  fk = ``;
  constructor(e2, t2, n2 = `sm`, r2 = false, i2, a2) {
    super(e2, { dir: `row`, align: `center`, gap: 4, ...t2 }), this.split = r2, this.badge = this.add(new Ie(e2, {}, 0, a2 ?? (n2 === `md` ? 18 : 14))), this.px0 = i2 ?? e2.fs(n2), this.tx = this.add(new R(e2, { shrink: +!r2 }, { px: this.px0, weight: 700, color: N.title, align: r2 ? `right` : `left` }, r2 ? 1.15 : 1.25)), this.dao = this.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 500, color: N.body })), this.dao.shown = false;
  }
  set(e2, t2, n2 = 0) {
    this.badge.set(e2);
    let r2 = ce(w.realm(le(e2))), i2 = t2.startsWith(r2) ? t2.slice(r2.length).replace(/^[\s·]+/, ``) : ``;
    return this.tx.text = this.split && i2 ? `${r2}
${i2}` : t2, this.tx.style({ color: lt(e2) }), this.dao.shown = !!n2, n2 && (this.dao.text = v(`ui.dq.viN`, { n: n2 })), this;
  }
  fitTo(e2) {
    let t2 = `${this.tx.text}|${Math.round(e2)}`;
    if (t2 === this.fk) return;
    this.fk = t2;
    let n2 = Math.max(10, e2 - this.badge.lay.w - 6);
    if (!this.split) {
      pt(this.tx, this.px0, n2, 0.8);
      return;
    }
    this.tx.boxW / this.tx.k > n2 + 0.5 && (this.tx.text = this.tx.text.replace(/\u00a0/g, ` `), this.tx.setWrap(n2));
  }
};
function ht(e2, t2, n2, r2) {
  let i2 = new ye(e2, t2, r2 === `lg` ? `x2` : r2);
  return i2.value = y(n2), i2;
}
var gt = class extends j {
  n;
  constructor(e2, t2, n2) {
    let r2 = n2.size ?? `sm`, i2 = { xs: 20, sm: 24, md: 32 }[r2], a2 = e2.fs(r2);
    super(e2, { dir: `row`, align: `center`, gap: 4, ...t2 }), this.add(new F(e2, i2, n2.icon)), this.n = this.add(new A(e2, {}, { px: a2, weight: 800, color: N.value }, y(n2.value)));
  }
  set value(e2) {
    this.n.text = y(e2);
  }
}, Y = class extends j {
  key = ``;
  fitTo(e2) {
    for (let t2 of this.kids) t2 instanceof mt && t2.fitTo(e2);
  }
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, ...t2 });
  }
  set(e2, t2, n2 = 0, r2 = `row`, i2 = {}) {
    let a2 = et(e2), o2 = `${a2}|${e2}|${t2}|${n2}|${r2}|${i2.px}|${i2.badge}|${i2.one}|${i2.two}`;
    if (o2 === this.key) return this;
    this.key = o2, this.clear();
    let c2 = this.root;
    if (a2 === `realm`) {
      let e3 = nt(t2);
      this.add(new mt(c2, {}, r2 === `row` ? `sm` : `md`, i2.two || !i2.one && (r2 === `big` || !b.short) && (r2 !== `p1` || b.narrow), i2.px, i2.badge)).set(e3.realm, T(e3), n2);
    } else if (a2 === `power`) this.add(ht(c2, {}, t2, r2 === `row` ? `sm` : `md`));
    else if (e2 === `cos`) {
      let n3 = this.add(new j(c2, { dir: `col`, align: `end` }));
      n3.add(new dt(c2, {}, r2 === `big` ? `row` : r2)).set(W[e2], tt(e2, t2));
      let i3 = s.filter(([, e3]) => t2 >= e3).at(-1);
      i3 && r2 !== `big` && (r2 !== `row` || !b.narrow || b.short) && n3.add(new A(c2, {}, { px: c2.fs(`xs`), weight: 500, color: N.body }, w.title(i3[0])));
    } else {
      let n3 = tt(e2, t2), i3 = r2 === `p1` ? -1 : n3.indexOf(` · `);
      this.add(new dt(c2, {}, r2 === `big` ? `row` : r2, i3 >= 0)).set(W[e2], i3 < 0 ? n3 : `${n3.slice(0, i3)}
${n3.slice(i3 + 3)}`);
    }
    return this;
  }
}, _t = class extends j {
  whole = false;
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.kids.at(-1), a2 = this.kids.slice(0, -1).reduce((e3, t3) => e3 + t3.mw + (this.lay.gap ?? 0), 0), o2 = !i2 || i2.w * this.k >= i2.mw * this.k - 0.5;
    i2?.c.setVisible(o2), this.c.setVisible(o2 || !this.whole && a2 > 0 && n2 >= a2);
  }
}, vt = class extends j {
  key = ``;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, gap: 6, ...t2 });
  }
  set(e2, t2, n2, r2 = false, i2 = true, a2, o2 = false) {
    let s2 = `${e2.realm}|${e2.layer}|${e2.sect}|${e2.sub}|${e2.emblem}|${e2.fine}|${e2.members}|${e2.srv}|${t2}|${n2}|${r2}|${i2}|${a2}|${o2}`;
    if (s2 === this.key) return this;
    this.key = s2, this.clear();
    let c2 = this.root, l2 = { px: a2 ?? c2.fs(r2 ? J.sub : `xs`), weight: 500, color: N.sub };
    if (t2 === `xwar`) return this.add(new A(c2, { shrink: 1 }, l2, $e(e2).slice(2).join(` · `))), this;
    if (o2) {
      let r3 = e2.sect && t2 !== `sect` ? q(e2.sect) : ``, i3 = Math.round(l2.px / c2.k * 1.45);
      r3 && this.add(new D(c2, { w: i3, h: i3, shrink: 0 })).src(`ui:crest-${e2.sect}`, r3);
      let a3 = [e2.sect && t2 !== `sect` ? w.sect(e2.sect) : ``, n2 ? e2.sub || `—` : ``].filter(Boolean);
      return a3.length && this.add(new A(c2, { shrink: 1 }, { ...l2, color: t2 === `love` && e2.sub ? E.pink600 : N.body }, a3.join(` · `))), this;
    }
    if (t2 !== `realm` && e2.realm !== void 0 && this.add(new mt(c2, { shrink: 1e-4 }, `sm`)).set(e2.realm, T({ realm: e2.realm, layer: e2.layer ?? 1 })), e2.sect && t2 !== `sect` && i2) {
      let t3 = this.add(new _t(c2, { dir: `row`, align: `center`, shrink: 1 })), n3 = q(e2.sect);
      n3 && t3.add(new D(c2, { w: 14, h: 14 })).src(`ui:crest-${e2.sect}`, n3), n3 && t3.add(new j(c2, { w: 3, h: 1 })), t3.add(new A(c2, { shrink: 1 }, l2, w.sect(e2.sect)));
    }
    return e2.sub && n2 && this.add(yt(c2, e2, t2, { shrink: 100 }, l2)), this;
  }
};
function yt(e2, t2, n2, r2, i2) {
  let a2 = n2 === `love`, o2 = new _t(e2, { dir: `row`, align: `center`, gap: 3, ...r2 });
  return o2.whole = true, a2 ? o2.add(new F(e2, I(13), `hearts`)) : t2.emblem ? o2.add(new V(e2, {}, { emblem: t2.emblem, size: 16 })) : o2.add(new F(e2, I(13), `pagoda`)), o2.add(new A(e2, { shrink: 1 }, { ...i2, color: a2 ? E.pink600 : i2.color }, t2.sub ?? ``)), o2;
}
var bt = `Thanh Van Cac`, xt = (e2) => e2.fontCtx().measureText(bt).width / e2.k / Math.max(1, L(`700 13px ${me}`, bt)), X = () => b.narrow && !b.short, St = (e2) => Math.round((X() ? 40 : 72) * e2), Ct = (e2) => St(e2) + (X() ? Math.round(34 * e2) : 0), Z = (e2) => Math.round((X() ? 116 : 132) * e2), wt = (e2) => Math.round((X() ? 70 : 76) * e2), Q = (e2) => Math.round(44 * e2), Tt = (e2) => Math.round((X() ? 92 : b.short ? 124 : 150) * e2), Et = (e2) => Math.round((X() ? 72 : 96) * e2), Dt = () => b.narrow && !b.short ? 40 : b.narrow ? 28 : 32, Ot = () => Math.min(Dt() * 1.36, H.bigRh()), $ = (e2) => e2.av * 1.36, kt = (e2) => Math.min(e2.av * 1.36, e2.rh), At = (e2) => e2.fs(J.name), jt = (e2) => e2 ? { px: e2.val, badge: e2.vbadge, one: e2.one, two: e2.two } : {}, Mt = class extends j {
  trail;
  cell;
  bg;
  badge;
  face;
  name;
  sub;
  server = null;
  gcol;
  gkey = ``;
  scol;
  skey = ``;
  you;
  tie;
  av;
  padR = -1;
  big;
  hov = false;
  sel = false;
  e;
  mau;
  constructor(e2, t2, n2, r2 = false, i2) {
    let a2 = b.narrow, o2 = U(), s2 = i2?.av ?? (r2 ? Dt() : o2.avatar);
    super(e2, { dir: `row`, align: `center`, gap: i2?.cols ? 6 : a2 ? 7 : 8, minH: i2 ? i2.rh : we(e2, 33, 44), pad: a2 ? [4, 5] : [4, 8], grow: 1, shrink: 1, ...t2 }), this.av = s2, this.big = r2, this.mau = i2, this.bg = this.add(new k(e2, { abs: { x: 0, y: 0 } }, ``, null));
    let c2 = this.add(new j(e2, { w: i2?.rk?.[0] ?? o2.col, dir: `row`, justify: `center`, align: `center` }));
    this.badge = c2.add(new B(e2, {}, i2?.rk?.[1] ?? o2.top, 1));
    let l2 = i2 ? i2.box ?? $(i2) : r2 ? Ot() : s2 * 1.36, u2 = i2 ? Math.min(i2.box ?? kt(i2), i2.rh) : l2, d2 = this.add(new j(e2, { w: l2, h: u2 }));
    this.face = d2.add(new Ce(e2, { abs: { x: (l2 - s2) / 2, y: (u2 - s2) / 2 } }, { size: s2, ring: `realm` }));
    let f2 = this.add(new j(e2, { dir: `col`, gap: i2?.dot ? 1 : 2, grow: 1, shrink: 1, align: `stretch` })), p2 = { px: e2.fs(a2 ? `sm` : `md`), weight: 700, color: N.title };
    this.name = f2.add(r2 && a2 && !b.short && !i2?.dot ? new z(e2, {}, p2, ``, 1.12) : new A(e2, {}, p2));
    let m2 = this.e = xt(this.name);
    r2 && (f2.lay.minW = i2?.cols ? 0 : Et(m2)), r2 && (X() || i2?.cols) && Object.assign(f2.lay, { w: 0, basis0: true }), this.sub = f2.add(new vt(e2, {})), this.scol = this.add(new j(e2, { dir: `row`, align: `center`, justify: i2?.sectName ? `start` : `center`, gap: 6, w: i2?.cols?.[0] ?? St(m2), shrink: 0 })), this.scol.shown = false, this.gcol = this.add(new j(e2, i2?.cols ? { dir: `row`, align: `center`, w: i2.cols[1], shrink: 0 } : { dir: `row`, align: `center`, w: Z(m2), shrink: 3, minW: Q(m2) })), this.gcol.shown = false, this.trail = this.add(new j(e2, { dir: `row`, align: `center`, gap: 4 })), this.you = this.trail.add(new Te(e2, {}, { text: v(`ui.guild.you`), tone: `accent` }));
    let h2 = this.trail.add(new j(e2, { dir: `col`, align: `end`, gap: 1 }));
    this.cell = h2.add(new Y(e2, { minW: a2 ? 0 : 96, justify: `end` })), this.tie = h2.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 500, color: N.sub }, v(`ui.rank.tie`))), n2 && this.onTap(n2), n2 && r2 && Pe(this, (e3) => {
      this.hov = e3, this.skinBg();
    });
  }
  skinBg() {
    let e2 = this.sel, t2 = this.hov && !e2;
    this.bg.setSkin(e2 ? `pr-sel` : t2 ? `pr-hov` : `pr`, e2 ? { r: M.lg, fill: P(E.gold300, 0.3) } : t2 ? { r: M.lg, fill: P(E.sky300, 0.22) } : null);
  }
  set(e2) {
    let n2 = e2.row, r2 = U(), i2 = this.mau?.rk, a2 = e2.rank <= 3 ? i2?.[1] ?? r2.top : i2?.[2] ?? r2.badge;
    if (this.badge.lay.h !== a2) {
      let t2 = this.badge.parent;
      t2.remove(this.badge), this.badge = t2.add(new B(this.root, {}, a2, e2.rank));
    } else this.badge.set(e2.rank);
    let o2 = e2.tab === `xwar`;
    o2 && !this.server && (this.server = this.face.parent.add(new F(this.root, this.av, `world`)), this.server.lay.abs = { x: this.av * 0.18, y: this.av * 0.18 }), this.face.shown = !o2, this.server && (this.server.shown = o2), o2 || this.face.set({ name: n2.name, sect: n2.sect, gender: n2.gender, realm: n2.realm, size: this.av, ring: n2.realm === void 0 ? `none` : `realm`, tone: e2.rank === 1 ? `gold` : `blue` });
    let s2 = n2.sect ? t[n2.sect]?.colors.accent : void 0, c2 = e2.rank >= 1 && e2.rank <= 3, l2 = b.narrow ? 5 : 8, u2 = l2, d2 = this.big ? 0 : 4;
    this.padR !== u2 && (this.padR = u2, this.lay.pad = [d2, u2, d2, l2], this.root.dirty()), this.name.text = o2 ? $e(n2)[0] : n2.name;
    let f2 = !!e2.big, p2 = b.narrow ? c2 ? `md` : `sm` : c2 ? `lg` : `md`;
    this.name.style({ px: this.mau?.name ?? (f2 ? At(this.root) : this.root.fs(p2)), weight: c2 || f2 ? 800 : 700, color: this.mau?.ink ?? (s2 ? _e(s2, 28, E.ink900) : E.ink900) });
    let m2 = !!this.mau?.dot;
    this.sub.set(n2, e2.tab, m2 || e2.guild && !e2.col, f2, !e2.scol, this.mau?.sub, m2), this.sub.shown = !!this.sub.kids.length && (m2 || !(f2 && X())), this.gcol.shown = !!e2.col, this.scol.shown = !!e2.scol;
    let h2 = e2.scol ? `${n2.sect}|${e2.tab}` : ``;
    if (h2 !== this.skey) {
      this.skey = h2, this.scol.clear();
      let t2 = { px: this.mau?.col ?? this.root.fs(`sm`), weight: 600, color: N.body }, r3 = n2.sect ? q(n2.sect) : ``, i3 = Math.round(24 * (this.mau?.sectName ? 1 : this.e));
      e2.scol && r3 ? this.scol.add(new D(this.root, { w: i3, h: i3, shrink: 0 })).src(`ui:crest-${n2.sect}`, r3) : e2.scol && !this.mau?.sectName && this.scol.add(new A(this.root, {}, { ...t2, color: n2.sect ? N.body : N.sub }, n2.sect ? ue(n2.sect) : `—`)), e2.scol && this.mau?.sectName && this.scol.add(new A(this.root, { shrink: 1 }, { ...t2, color: n2.sect ? N.title : N.sub }, n2.sect ? w.sect(n2.sect) : `—`));
    }
    let g2 = e2.col || e2.scol ? this.mau?.cols?.[2] ?? Math.max(Tt(this.e), e2.valW ?? 0) : void 0;
    this.trail.lay.minW !== g2 && (this.trail.lay.minW = g2, this.trail.lay.justify = `end`, this.root.dirty()), this.mau?.cols && this.trail.lay.w !== g2 && (this.trail.lay.w = g2, this.trail.lay.shrink = 0, this.root.dirty());
    let _2 = e2.col ? `${n2.sub}|${n2.emblem}|${e2.tab}|${f2}` : ``;
    if (_2 !== this.gkey) {
      this.gkey = _2, this.gcol.clear();
      let t2 = { px: this.mau?.col ?? this.root.fs(f2 ? J.col : `sm`), weight: 600, color: this.mau?.sectName ? N.title : N.body };
      if (e2.col && n2.sub && f2) {
        let r3 = e2.tab === `love`, i3 = this.mau?.sectName ? 21 : 16, a3 = this.gcol.add(new j(this.root, { dir: `row`, align: `center`, gap: this.mau?.sectName ? 6 : 4, shrink: 1 }));
        r3 ? a3.add(new F(this.root, I(14), `hearts`)) : n2.emblem ? a3.add(new V(this.root, {}, { emblem: n2.emblem, size: i3 })) : a3.add(new F(this.root, I(14), `pagoda`)), a3.add(new A(this.root, { shrink: 1 }, { ...t2, color: r3 ? E.pink600 : t2.color }, n2.sub));
      } else e2.col && this.gcol.add(n2.sub ? yt(this.root, n2, e2.tab, { shrink: 1 }, t2) : new A(this.root, {}, { ...t2, color: N.sub }, `—`));
    }
    return this.you.shown = e2.mine, this.tie.shown = e2.tie, this.cell.set(e2.tab, n2.value, n2.dq ?? 0, f2 ? `big` : `row`, { ...jt(this.mau), ...e2.valPx ? { px: e2.valPx } : {} }), this.mau?.two && this.mau.cols && g2 && this.cell.fitTo(g2), this.sel = e2.selected, this.skinBg(), this;
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Nt = class extends j {
  tier = ``;
  plate = null;
  line = null;
  row = null;
  i = 0;
  ctx = null;
  gkey = ``;
  gbox = null;
  constructor(e2) {
    super(e2, { dir: `col`, align: `stretch` });
  }
  bind(e2, t2, n2) {
    this.row = e2, this.i = t2, this.ctx = n2;
    let r2 = t2 + 1, i2 = n2.tab === `guild`, a2 = n2.mau, o2 = `${r2 <= 3 ? r2 : `n`}|${i2}|${!!n2.big}|${!!n2.gcols}|${a2 ? `${a2.rh}|${a2.flat}` : ``}`;
    if (o2 !== this.tier && (this.tier = o2, this.clear(), this.line = null, this.gkey = ``, this.gbox = null, this.plate = this.add(new H(this.root, { grow: 1 }, r2, { big: n2.big, ...a2 ? { h: a2.rh, flat: a2.flat } : {} })), i2 || (this.line = this.plate.add(new Mt(this.root, {}, () => this.ctx?.onTap(this.row, this.i, this), !!n2.big, a2)))), this.line) this.line.set({ rank: r2, row: e2, tab: n2.tab, selected: t2 === n2.sel, mine: t2 === n2.mine, tie: n2.tie(t2), guild: n2.guild, col: n2.col, scol: n2.scol, big: n2.big, valPx: n2.valPx, valW: n2.valW });
    else {
      let i3 = `${e2.name}|${e2.emblem}|${e2.value}|${e2.sub}|${e2.members}|${r2}|${t2 === n2.sel}`;
      if (i3 === this.gkey) return;
      if (this.gkey = i3, this.gbox ??= this.plate.add(new j(this.root, { dir: `row`, align: `center`, grow: 1, shrink: 1 })), this.gbox.clear(), n2.gcols) {
        this.gbox.add(Pt(this.root, e2, r2, a2));
        return;
      }
      let o3 = this.gbox.add(new Bt(this.root, {}, { emblem: e2.emblem, name: e2.name, exp: e2.value, leader: e2.sub, members: e2.members, rank: r2, highlight: t2 === n2.sel }, b.narrow ? void 0 : () => this.ctx?.onTap(this.row, this.i, this)));
      a2?.name && o3.title.style({ px: a2.name, weight: 800, ...a2.ink ? { color: a2.ink } : {} }), o3.trail.add(new Y(this.root, {})).set(`guild`, e2.value);
    }
  }
};
function Pt(e2, t2, n2, r2) {
  let i2 = b.narrow, a2 = U(), o2 = i2 ? 5 : 8, s2 = r2?.av ?? Dt(), l2 = r2 ? r2.box ?? $(r2) : Ot(), u2 = r2?.rk ?? [a2.col, a2.top, a2.badge], d2 = new j(e2, { dir: `row`, align: `center`, gap: i2 ? 7 : 8, grow: 1, shrink: 1, pad: [0, o2, 0, o2] });
  d2.add(new j(e2, { w: u2[0], dir: `row`, justify: `center`, align: `center` })).add(new B(e2, {}, n2 <= 3 ? u2[1] : u2[2], n2)), d2.add(new j(e2, { w: l2, dir: `row`, justify: `center`, align: `center` })).add(new V(e2, {}, { emblem: t2.emblem, size: Math.round(Math.min(s2 * 1.24, r2 ? Math.min(r2.box ?? kt(r2), r2.rh) : l2)), level: c(t2.value) }));
  let f2 = { px: e2.fs(`md`), weight: 700, color: N.title }, p2 = d2.add(X() ? new z(e2, { grow: 1, shrink: 1, w: 0, basis0: true }, f2, t2.name, 1.12) : new A(e2, { grow: 1, shrink: 1 }, f2, t2.name)), m2 = xt(p2), h2 = { px: r2?.col ?? e2.fs(J.col), weight: 600, color: N.body }, g2 = r2?.cols;
  return p2.style({ px: r2?.name ?? At(e2), weight: 800, ...r2?.ink ? { color: r2.ink } : {} }), p2.lay.minW = g2 ? 0 : Et(m2), g2 && Object.assign(p2.lay, { w: 0, basis0: true }), d2.add(new A(e2, g2 ? { w: g2[0], shrink: 0 } : { w: Z(m2), shrink: 3, minW: Q(m2) }, { ...h2, color: t2.sub ? N.body : N.sub }, t2.sub || `—`)), d2.add(new A(e2, g2 ? { w: g2[1], shrink: 0 } : { w: wt(m2), shrink: 0 }, { ...h2, align: g2 ? `left` : `center` }, y(t2.members ?? 0))), d2.add(new j(e2, { dir: `row`, justify: `end`, minW: g2?.[2] ?? Tt(m2) })).add(new Y(e2, {})).set(`guild`, t2.value), d2;
}
var Ft = class extends j {
  name;
  sect;
  guild;
  val;
  valL;
  e;
  cols;
  inset;
  constructor(e2, t2, n2) {
    let r2 = b.narrow, i2 = U(), a2 = H.bigRh(), o2 = r2 ? 5 : 8, s2 = !!n2?.row.box;
    super(e2, { dir: `row`, align: `center`, gap: n2?.row.cols ? 6 : r2 ? 7 : 8, minH: r2 ? 22 : 26, pad: s2 ? [0, o2, 0, o2] : [0, a2 * 0.15 + o2, 0, a2 * 0.06 + o2], ...t2 }), this.cols = n2?.row.cols, this.inset = n2?.inset ?? [0, 0, 0];
    let c2 = { px: e2.fs(r2 ? `sm` : `md`), weight: 700, color: N.sub }, l2 = this.add(new j(e2, { minW: n2?.row.rk?.[0] ?? i2.col, dir: `row`, justify: `center`, ...n2?.pip ? { align: `center`, gap: 4 } : {} }));
    n2?.pip && l2.add(De(e2, n2.pip));
    let u2 = l2.add(new A(e2, {}, c2, v(`ui.rank.colRank`))), d2 = this.e = xt(u2), f2 = n2 ? n2.row.box ?? $(n2.row) : Ot();
    this.add(new j(e2, { w: s2 ? f2 * (n2?.nameAt ?? 1) : f2 })), this.name = this.add(new A(e2, { grow: 1, shrink: 1, minW: s2 ? 0 : Et(d2), ...X() || s2 ? { w: 0, basis0: true } : {} }, c2, ``)), this.sect = this.add(new A(e2, this.cols ? { w: this.cols[0], shrink: 0, pad: [0, 0, 0, this.inset[0]] } : { w: Ct(d2), shrink: 0 }, { ...c2, align: this.cols ? `left` : X() ? `right` : `center` }, v(`ui.char.sect`))), this.guild = this.add(new A(e2, this.cols ? { w: this.cols[1], shrink: 0, pad: [0, 0, 0, this.inset[1]] } : { w: Z(d2), shrink: 3, minW: Q(d2) }, c2, ``)), this.val = this.add(new j(e2, { dir: `row`, justify: `end`, ...this.inset[2] ? { pad: [0, this.inset[2], 0, 0] } : {} })), this.valL = this.val.add(new A(e2, {}, c2, ``));
    for (let t3 of [u2, this.name, this.sect, this.guild, this.valL]) t3.style(n2 ? { px: n2.px, weight: 800, color: n2.ink } : { px: e2.fs(J.head) });
  }
  set(e2, t2, n2 = false, r2 = false, i2 = 0) {
    this.name.text = v(e2 === `guild` ? `ui.win.guild` : e2 === `xwar` ? `ui.rank.xwar` : `ui.win.character`);
    let a2 = this.e;
    return this.sect.shown = n2 || r2, this.sect.text = v(r2 ? `ui.guildRank.0` : `ui.char.sect`), this.guild.shown = t2 || r2, this.guild.text = v(r2 ? `ui.rank.colMembers` : e2 === `love` ? `ui.allyKind.partner` : `ui.win.guild`), this.cols ? (this.val.lay.minW = this.cols[2], this.valL.text = e2 === `guild` || e2 === `xwar` ? `` : We(e2), this.root.dirty(), this) : (Object.assign(this.sect.lay, r2 ? { w: Z(a2), shrink: 3, minW: Q(a2) } : { w: Ct(a2), shrink: 0, minW: void 0 }), this.sect.style({ align: r2 ? `left` : X() ? `right` : `center` }), Object.assign(this.guild.lay, r2 ? { w: wt(a2), shrink: 0, minW: void 0 } : { w: Z(a2), shrink: 3, minW: Q(a2) }), this.guild.style({ align: r2 ? `center` : `left` }), this.val.lay.minW = t2 || n2 || r2 ? Math.max(Tt(a2), i2) : void 0, this.valL.text = e2 === `guild` || e2 === `xwar` ? `` : We(e2), this.root.dirty(), this);
  }
}, It = (e2) => new A(e2, {}, { px: e2.fs(`lg`), weight: 800, color: N.sub }, `—`), Lt = class extends j {
  value;
  act;
  lead;
  badge;
  title;
  sub;
  plate;
  pos = -1;
  m;
  who;
  stacked = false;
  ink;
  constructor(e2, t2, n2 = {}) {
    super(e2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, ...t2 });
    let r2 = !!n2.mau, i2 = b.narrow, a2 = n2.h ?? (r2 && !i2 ? H.bigRh() + 6 : H.rh());
    this.ink = r2 ? N.body : N.sub, this.plate = this.add(new H(e2, {}, 0, { mine: true, sky: r2, ...r2 || n2.h ? { h: a2 } : {} }));
    let o2 = this.m = this.plate.add(new j(e2, { dir: `row`, align: `center`, gap: 8, minH: a2, pad: [0, 4, 0, 0], grow: 1, shrink: 1 })), s2 = o2.add(new j(e2, { dir: `row`, align: `center`, gap: 8 })), c2 = U(), l2 = s2.add(new j(e2, { w: n2.col ?? c2.col, dir: `row`, justify: `center`, align: `center` }));
    this.badge = l2.add(It(e2)), this.lead = s2.add(new j(e2, { dir: `row`, align: `center` }));
    let u2 = this.who = o2.add(new j(e2, r2 ? { dir: `row`, align: `center`, gap: i2 ? 8 : 16, grow: 1, shrink: 1 } : { dir: `col`, gap: 1, grow: 1, shrink: 1, align: `stretch` }));
    this.title = u2.add(new z(e2, r2 ? { shrink: 0 } : {}, r2 ? { px: n2.name ?? e2.fs(J.mineName), weight: 800, color: N.title } : { px: e2.fs(`sm`), weight: 700, color: N.title }, ``, 1.25)), this.sub = u2.add(new z(e2, r2 ? { grow: 1, shrink: 3 } : {}, r2 ? { px: n2.sub ?? e2.fs(J.mineSub), weight: 500, color: this.ink, align: `center` } : { px: e2.fs(`xs`), weight: 500, color: N.sub }, ``, 1.3)), this.value = o2.add(new j(e2, { dir: `row`, align: `center` })), this.act = o2.add(new j(e2, { dir: `row`, align: `center` }));
  }
  set(e2) {
    if (this.title.text = e2.title, this.sub.text = e2.sub ?? ``, this.sub.shown = !!e2.sub, this.sub.style({ color: e2.ok ? N.up : this.ink }), e2.pos !== this.pos) {
      this.pos = e2.pos;
      let t2 = U(), n2 = e2.pos !== void 0 && e2.pos <= 3 ? t2.top : t2.badge, r2 = this.badge.parent;
      r2.remove(this.badge), this.badge = r2.add(e2.pos === void 0 ? It(this.root) : new B(this.root, {}, n2, e2.pos));
    }
    return this.value.shown = e2.pos !== void 0, this;
  }
  set stack(e2) {
    e2 !== this.stacked && (this.stacked = e2, Object.assign(this.m.lay, e2 ? { dir: `col`, align: `stretch`, gap: 4, pad: [10, 6, 10, 0] } : { dir: `row`, align: `center`, gap: 8, pad: [0, 4, 0, 0] }), this.who.lay.grow = +!e2, this.root.dirty());
  }
}, Rt = class extends j {
  btns = /* @__PURE__ */ new Map();
  nm = null;
  rail;
  pendingReveal = false;
  pill;
  constructor(e2, n2, r2, i2) {
    super(e2, { dir: `row`, align: `center`, gap: 10, ...n2 });
    let a2 = r2.d ?? we(e2, 28, 32), o2 = this.pill = !!r2.step, s2 = ((r2.step ?? a2) - a2) / 2, c2 = (this.rail = this.add(new Se(e2, { grow: 1, shrink: 1, w: 0 }, { axis: `x`, content: { dir: `row`, align: `center`, pad: o2 ? [1, 0, 3, 0] : [4, 3], gap: o2 ? 0 : 4 } }))).content;
    for (let n3 of r2.items) {
      let l2 = c2.add(new k(e2, o2 ? { h: a2, dir: `row`, align: `center`, gap: 4, pad: [0, s2] } : { w: a2, h: a2, dir: `row`, align: `center`, justify: `center` }, ``, null)), u2 = _(`sect/crest-${n3}`) ? g(`sect/crest-${n3}`) : ``;
      u2 ? l2.add(new D(e2, { w: a2, h: a2, shrink: 0 })).src(`ui:crest-${n3}`, u2) : l2.add(new F(e2, 18, Fe[t[n3].element], t[n3].colors.trim)), n3 === r2.mine && l2.add(new k(e2, { abs: o2 ? { x: s2 + a2 - 10, y: a2 - 10 } : { r: -1, b: -1 }, w: 11, h: 11 }, `sp-me`, { r: M.pill, border: [1.5, `#ffffff`], fill: E.gold400 })), o2 && (l2.add(new A(e2, {}, { px: r2.px ?? e2.fs(`sm`), weight: 800, color: N.title }, w.sect(n3))).shown = false), l2.onTap(() => {
        n3 !== this.value && (this.value = n3, i2(n3));
      }), !o2 && b.narrow && !b.short && (l2.tapMin = 44), this.btns.set(n3, l2);
    }
    o2 || (this.nm = this.add(new A(e2, { shrink: 0, maxW: 10 * e2.fs(`sm`) / e2.k }, { px: e2.fs(`sm`), weight: 700, color: N.title }))), this.value = r2.value;
  }
  v = ``;
  get value() {
    return this.v;
  }
  set value(e2) {
    if (e2 !== this.v) {
      this.v = e2;
      for (let [t2, n2] of this.btns) {
        let r2 = t2 === e2;
        n2.setSkin(r2 ? this.pill ? `sp-pill-on` : `sp-on` : `sp-off`, r2 ? this.pill ? ge(M.pill, ve) : { r: M.pill, border: [2.5, `#ffffff`], drop: [[0, 8, P(E.gold300, 0.8)]] } : null);
        for (let e3 of n2.kids) e3 instanceof D ? e3.c.setAlpha(r2 ? 1 : 0.82) : e3 instanceof A && (e3.shown = r2);
      }
      this.nm && (this.nm.text = w.sect(e2)), this.pendingReveal = true;
    }
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.btns.get(this.value);
    this.pendingReveal && i2 && (this.pendingReveal = false, this.rail.reveal(i2));
  }
}, zt = (e2, t2) => e2 ? v(`ui.guild.leaderShort`, { name: e2, n: t2 }) : v(`ui.guild.people`, { n: t2 }), Bt = class extends Le {
  constructor(e2, t2, n2, r2) {
    super(e2, t2, { ...n2, level: n2.level ?? (n2.exp === void 0 ? void 0 : c(n2.exp)) });
    let i2 = this.title.parent, a2 = { px: e2.fs(`xs`), weight: 400, color: N.sub };
    if ((n2.leader || n2.members !== void 0 && n2.cap === void 0) && i2.add(new A(e2, {}, a2, n2.cap === void 0 && n2.members !== void 0 ? zt(n2.leader, n2.members) : v(`ui.rank.guildMaster`, { name: n2.leader ?? `—` }))), n2.members !== void 0 && n2.cap !== void 0 || n2.notice) {
      let t3 = i2.add(new j(e2, { dir: `row`, align: `center`, gap: 8 }));
      if (n2.members !== void 0 && n2.cap !== void 0) {
        let r3 = n2.members >= n2.cap ? E.rose700 : E.jade700, i3 = b.narrow ? 26 : 34, a3 = t3.add(new j(e2, { dir: `row`, align: `center`, gap: 4 })), o2 = a3.add(new k(e2, { w: i3, h: 5 }, `gl-track${r3}`, { r: M.sm, fill: _e(r3, 18, `#ffffff`) })), s2 = Math.min(1, n2.members / n2.cap);
        s2 > 0 && o2.add(new k(e2, { abs: { x: 0, y: 0 }, w: i3 * s2, h: 5 }, `gl-fill${r3}`, { r: M.sm, fill: r3 })), a3.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 700, color: r3 }, `${n2.members}/${n2.cap}`));
      }
      n2.notice && t3.add(new A(e2, { shrink: 1 }, { ...a2, italic: true, color: N.body }, `“${n2.notice}”`));
    }
    r2 && this.onTap(r2);
  }
};
M.md, O(0.22), O(0.12), M.pill, E.gold200, E.gold600, O(0.3), M.lg, O(0.1);
function Vt(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.add(new Ee(e2.root, t2, { ...n2, value: `` }, i2));
  return je(o2, () => {
    let e3 = r2();
    ke(o2, () => {
      o2.value = e3;
    });
  }, a2), o2;
}
function Ht(e2, t2) {
  let n2 = e2.scene.input.activePointer, r2 = e2.scene.game.canvas, i2 = r2.getBoundingClientRect(), a2 = (i2.width || 1) / r2.width;
  ae.playerMenu = { name: t2, x: i2.left + n2.x * a2, y: i2.top + n2.y * a2 };
}
function Ut(e2, t2, n2 = ``) {
  return e2.onTap(() => be(e2.scene, xe(e2), t2, n2)), e2;
}
var Wt = class extends j {
  constructor(e2, t2, n2, r2, i2 = false) {
    super(e2, { ...t2, w: r2 * 0.95, h: r2 });
    let a2 = this.add(new Oe(e2, { abs: { x: 0, y: r2 - 1.02 * r2 } }, n2, r2, 0, void 0, void 0, true));
    a2.kids[0].shown = false, i2 && (a2.filter = `saturate(0.35) brightness(1.04)`);
  }
}, Gt = class extends Ae {
  cells = /* @__PURE__ */ new Map();
  tick = /* @__PURE__ */ new Map();
  constructor(e2, t2, n2, r2) {
    super(e2, t2, { cols: 6, gap: 4 });
    for (let t3 of l) {
      let i2 = this.add(new k(e2, { dir: `col`, align: `center`, pad: [5, 2] }, ``, null));
      i2.add(new V(e2, {}, { emblem: t3.id, size: n2.size }));
      let a2 = i2.add(new F(e2, I(14), `check-mark`));
      a2.lay.abs = { r: 2, y: 2 }, i2.onTap(() => r2(t3.id)), this.cells.set(t3.id, i2), this.tick.set(t3.id, a2);
    }
    this.value = n2.value;
  }
  set value(e2) {
    for (let [t2, n2] of this.cells) {
      let r2 = t2 === e2;
      n2.setSkin(r2 ? `emb-on` : `emb-off`, r2 ? ge(M.md, ve) : null), this.tick.get(t2).shown = r2;
    }
  }
}, Kt = { r: M.md + 2, fill: [[0, `#ffffff`], [1, E.sky200]], drop: [[3, 0, `rgba(111,136,184,0.45)`], [1, 5, `rgba(111,136,184,0.4)`]] }, qt = class extends k {
  constructor(e2, t2, n2, r2) {
    let i2 = n2.look === `line`, a2 = b.short && i2;
    super(e2, { ...t2, dir: `col`, align: `center`, justify: `center`, gap: 1, pad: a2 ? [4, 3] : [3, 3] }, i2 ? `pm-tile-line` : `pm-tile`, i2 ? Kt : he.actTile), n2.icon && this.add(new F(e2, n2.iconSize, n2.icon)), this.add(new A(e2, { shrink: 1 }, { px: e2.fs(n2.icon ? a2 ? `lg` : `xs` : a2 ? `x2` : `lg`), weight: 800, color: n2.danger ? E.rose700 : E.navy800 }, n2.label)), this.onTap(r2);
  }
}, Jt = class extends k {
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, gap: 8, align: t2.sub ? `start` : `center`, pad: [6, 8], minH: t2.minH, w: t2.w }, ``, null), t2.icon && this.add(new F(e2, I(18), t2.icon));
    let r2 = this.add(new j(e2, { dir: `col`, gap: 0, shrink: 1 }));
    r2.add(new A(e2, {}, { px: e2.fs(`sm`), weight: 700, color: t2.danger ? E.rose600 : N.title }, t2.label)), t2.sub && r2.add(new R(e2, {}, { px: e2.fs(`xs`), weight: 500, color: N.sub }, 1.3, 2, t2.sub)).setWrap(t2.w - 44), t2.disabled && (this.c.setAlpha(0.8), this.sound = false), this.onTap(t2.disabled ? () => {
      t2.sub && be(this.scene, xe(this), t2.label, t2.sub);
    } : n2);
  }
};
export { Ye as A, Ue as B, Ut as C, Je as D, ze as E, G as F, et as H, st as I, Ke as L, ot as M, Xe as N, qe as O, ct as P, rt as R, ut as S, W as T, tt as U, We as V, $e as W, Vt as _, Bt as a, ht as b, J as c, Nt as d, Mt as f, ft as g, pt as h, Wt as i, Ve as j, q as k, Y as l, Rt as m, gt as n, Jt as o, dt as p, Gt as r, Lt as s, qt as t, Ft as u, zt as v, Be as w, lt as x, Ht as y, nt as z };
