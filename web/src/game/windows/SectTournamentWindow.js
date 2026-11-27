// Thiên Kiếp Lục — src/game/windows/SectTournamentWindow.js
import { $ as e } from "../core/client.js";
import { Tt as t, Wt as n } from "../data/nguyenThan.js";
import { Nf as r, Xp as i, da as a, em as o, ma as s, t as c } from "../data/maps.js";
import { jo as l } from "../data/tongVan.js";
import { p as u } from "../data/activityDrops.js";
import { V as d, a as f, c as p, d as m, h, i as g, l as _, s as v, t as ee } from "../data/thiDau.js";
import { n as te } from "../shared/actRecord.js";
import { n as ne, o as y } from "../data/artIndex.js";
import { S as re, _ as b, d as ie, n as x, v as S } from "../core/i18nTranslator.js";
import { r as C, t as ae } from "../core/gameSessionStore.js";
import { f as oe, u as se } from "../core/windowManagerStore.js";
import { at as ce, st as le } from "../hud/BossDamageRankingHud.js";
import { t as w } from "../data/vietnameseDisplayNames.js";
import { a as T, n as ue } from "../data/shared.js";
import { a as de } from "../core/indexClient.js";
import { A as E, k as D, o as fe } from "../network/net.js";
import { h as pe } from "../hud/PartyAndTargetFramesHud.js";
import { C as me } from "../ui/copy.js";
import "../core/assets.js";
import { Q as O, a as he, dt as k, i as A, n as j, ot as ge, r as M, rt as N, tt as P } from "../ui/canvasFlexLayoutNode.js";
import { r as _e } from "../ui/parts.js";
import { D as ve } from "../ui/layout.js";
import { F, M as I, S as ye, k as be } from "../ui/pop.js";
import { r as xe } from "../ui/scroll.js";
import { _ as Se, c as Ce, f as we, g as Te, o as Ee, p as De, r as Oe, t as ke } from "../ui/canvasButtonsAndInputs.js";
import { $ as Ae, Dt as L, J as je, Mt as Me, Q as Ne, U as Pe, Y as Fe, at as Ie, et as Le, kt as R, yt as z, zt as Re } from "../ui/window.js";
import { t as ze } from "../core/art.js";
import { a as Be, i as B } from "../data/reward.js";
import { t as Ve } from "../ui/bar.js";
import { n as He } from "../core/rankRow.js";
import { s as Ue, t as We } from "../core/combat.js";
import { p as Ge } from "../ui/social.js";
import { c as Ke } from "../shared/liveops.js";
import { a as qe, r as Je } from "../shared/npc.js";
import { t as Ye } from "../shared/prizes.js";
import { h as Xe } from "../shared/gate.js";
import { i as V, n as H, r as U, t as Ze } from "../shared/stage.v4.js";
function Qe() {
  return e({ tab: `info` });
}
var $e = { qual: `crossed-swords`, rest: `hourglass`, qf: `sword-clash`, sf: `sword-clash`, final: `podium-winner`, honor: `scroll-unfurled` };
function et(e2, t2) {
  return e2 ? e2.unlocked ? e2.phase === `live` ? b(`ui.thiDau.liveStage`, { stage: b(`ui.thiDau.stage.${e2.stage ?? `qual`}`), time: ce(le(e2.stageEnds ?? e2.endsAt, t2)) }) : e2.phase === `announce` ? b(`ui.thiDau.soon`, { time: x(e2.startsAt) }) : b(`ui.thiDau.next`, { time: x(e2.startsAt), left: me(e2.startsAt - t2) }) : b(`ui.thiDau.locked`, { day: 7 }) : b(`ui.activity.loading`);
}
function tt(e2) {
  if (!e2) return [];
  let t2 = (e2.endsAt - e2.startsAt) / 30, n2 = e2.startsAt;
  return h.map(([e3, r2]) => {
    let i2 = { id: e3, at: n2 };
    return n2 += r2 * t2, i2;
  });
}
var nt = (e2) => [b(`ui.thiDau.stage.qf`), b(`ui.thiDau.stage.sf`), b(`ui.thiDau.stage.final`)].slice(-(e2?.bracket?.length || 2)), rt = (e2) => (!!ae.instance || !!c[ae.mapId]?.instanced) && !e2;
function it(e2, t2, n2) {
  let r2 = e2?.phase === `live`, i2 = !!e2?.room;
  return e2 ? e2.unlocked ? t2 < p ? b(`ui.vault.needLevel`, { level: ue(p), mine: ue(t2) }) : rt(n2) && r2 ? b(`ui.thiDau.busyNote`) : r2 && i2 && n2 ? b(`ui.thiDau.inArena`) : `` : b(`ui.thiDau.locked`, { day: 7 }) : ``;
}
var at = (e2, t2) => e2 ? !e2.unlocked || t2 < p ? `danger` : `faint` : ``;
function ot(e2, t2, n2) {
  let r2 = e2?.phase === `live`, i2 = !!e2?.room;
  return e2 ? !e2.unlocked || t2 < p ? { kind: `wait`, label: e2.unlocked ? b(`ui.thiDau.needKimDan`) : b(`ui.thiDau.soonServer`, { day: 7 }) } : r2 && (!i2 || !n2) && rt(n2) && (i2 || e2.stage === `qual`) ? { kind: `busy` } : r2 && i2 && !n2 ? { kind: `rejoin` } : r2 && !i2 && e2.stage === `qual` ? { kind: `join` } : r2 && !i2 ? { kind: `wait`, label: b(`ui.thiDau.closed`) } : { kind: `wait`, label: b(`ui.thiDau.waitSunday`) } : { kind: `wait`, label: b(`ui.activity.loading`) };
}
var W = (e2, t2, n2 = `none`) => ({ items: [{ id: r, qty: e2 }, ...u(`thiDau`, t2, f[n2])] }), st = () => [[b(`ui.arena.whenWin`), m.win], [b(`ui.arena.whenLose`), m.lose], [b(`ui.thiDau.idle`), 0]], ct = (e2, t2) => [...e2?.champs ?? []].sort((e3, n2) => +(n2.sect === t2) - (e3.sect === t2)), G = (e2) => y(`sect/crest-${e2}`) ? ne(`sect/crest-${e2}`) : ``, lt = i.map((e2) => o(e2.el, 3)).filter((e2) => l(e2).includes(`thiDau`)), ut = { id: `thiDau`, title: () => b(`ui.thiDau.title`), icon: `crossed-swords`, width: 760, make: pt, phoneFrame: 634, get bleed() {
  return !S.short;
}, get tall() {
  return S.dev === `tablet`;
}, get maxHeight() {
  return S.dev === `tablet` ? 760 : void 0;
} }, K = () => C.sect ?? `thaiHu`, dt = class extends M {
  size;
  constructor(e2, t2, n2) {
    super(e2, t2), this.size = n2;
  }
  measure() {
    Object.assign(this.lay, this.size()), super.measure();
  }
}, ft = (e2) => y(`art/win-thidau-tam-${e2}`) ? ne(`art/win-thidau-tam-${e2}`) : y(`art/win-thidau`) ? ne(`art/win-thidau`) : ``;
function pt(e2) {
  let t2 = e2.root, n2 = Qe(), r2 = (t3) => e2.crash(t3), i2 = S.narrow, a2 = S.short, o2 = V();
  e2.onOpen(() => fe(`thiDauInfo`, {}), 5e3);
  let s2 = e2.body.content, c2 = (e3) => e3.add(new Te(t2, {}, { items: [[`info`, b(`ui.thiDau.tab.info`), { icon: `crossed-swords` }], [`board`, b(`ui.thiDau.tab.board`), { icon: `podium-winner` }], [`reward`, b(`ui.arena.tabReward`), { icon: `present` }]], value: n2.tab }, (e4) => {
    n2.tab = e4;
  })), l2, u2, f2 = e2.foot, p2 = null;
  if (a2) {
    let i3 = kt(e2, s2, n2, r2);
    l2 = c2(s2);
    let a3 = i3.baseH;
    R(i3, () => {
      i3.baseH = n2.tab === `info` ? a3 : 104, t2.dirty();
    }, r2), u2 = s2.add(new M(t2, { dir: `col`, align: `stretch` }));
  } else {
    let i3 = s2.add(new M(t2, { dir: `col`, align: `stretch`, pad: o2 ? [U(t2, 7), U(t2, 10.5), U(t2, 7), U(t2, 10.5)] : [8, 12, 2, 11] }));
    if (l2 = c2(i3), e2.body.pin(i3), o2) Et(e2, s2, n2, r2), u2 = s2.add(new M(t2, { dir: `col`, align: `stretch`, pad: [U(t2, 8), U(t2, 14), U(t2, 6), U(t2, 14)] }));
    else {
      let i4 = s2.add(new M(t2, { dir: `row`, align: `start`, gap: 19 })), a3 = () => Math.max(360, e2.bodyMax(i4));
      Tt(e2, i4, n2, r2, a3);
      let o3 = i4.add(new dt(t2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0, pad: [11, 4, 12, 0] }, () => ({ h: a3() })));
      p2 = o3.add(new xe(t2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, pad: [0, 6, 0, 0] } })), u2 = p2.content, f2 = o3.add(new M(t2, { dir: `col`, align: `stretch`, gap: 12, pad: [10, 6, 0, 0] }));
    }
  }
  let m2 = () => a2 ? 0 : o2 ? e2.inner() - 2 * U(t2, 14) : e2.inner() - (n2.tab === `board` ? 188 : 340) - 19 - 10 - 6;
  e2.scene.data.set(`td`, { tab: (e3) => {
    n2.tab = e3, l2.value = e3;
  } }), Me(u2, () => n2.tab, (e3, n3) => L(e3, () => `${JSON.stringify(D.msg)}|${T(C)}|${C.name}|${C.sect}`, () => {
    let r3 = D.msg, s3 = T(C), c3 = K();
    if (n3 === `info`) {
      let n4 = r3?.phase === `live` ? r3.stage ?? `qual` : null;
      if (a2) {
        let i4 = e3.add(new M(t2, { dir: `col`, align: `stretch`, gap: 10 }));
        i4.add(new gt(t2, r3)), n4 && i4.add(new z(t2, {}, { px: t2.fs(`sm`), weight: 600, color: P.body, align: `center` }, b(`ui.thiDau.stageSub.${n4}`), 1.35)), r3?.bracket?.length && i4.add(new De(t2, {}, b(`ui.thiDau.bracket`))).body.add(new We(t2, {}, { rounds: r3.bracket, labels: nt(r3), me: C.name ?? `` }));
        let a3 = i4.add(new M(t2, { dir: `col`, align: `stretch`, gap: 6 }));
        Ne(a3, b(`ui.thiDau.rw.join`, { n: 3 })), a3.add(new M(t2, { dir: `row` })).add(new B(t2, { gap: 6 }, W(_.join, s3), 34));
        return;
      }
      let i3 = e3.add(new M(t2, { dir: `col`, align: `stretch`, gap: 0 }));
      if (r3 && !r3.unlocked) {
        ht(i3, s3);
        return;
      }
      let l3 = !!r3 && r3.phase !== `live`, u3 = (e4) => i3.add(new M(t2, { pad: [e4, 0, 10, 0], dir: `col`, align: `stretch` })).add(new A(t2, { h: 1.5 }, `td-sep`, { r: 1, fill: q }));
      if (l3 && (mt(i3, r3, c3, true, m2()), o2 ? i3.add(new M(t2, { h: U(t2, 10) })) : u3(10)), i3.add(new Dt(t2, r3, l3 || !!r3?.bracket?.length)), r3?.bracket?.length) {
        o2 ? i3.add(new M(t2, { h: U(t2, 12) })) : u3(10), $(i3, b(`ui.thiDau.bracket`)), i3.add(new M(t2, { h: Z(t2, 8, 6) })), i3.add(new We(t2, {}, { rounds: r3.bracket, labels: nt(r3), me: C.name ?? `` })), r3.me?.state === `wait` && i3.add(new M(t2, { pad: [Z(t2, 10, 8), 0, 0, 0], dir: `row`, justify: `center` })).add(o2 ? new A(t2, { dir: `row`, justify: `center`, align: `center`, grow: 1, h: U(t2, 20), pad: [0, U(t2, 8)] }, `td-wait-m`, { r: N.pill, fill: `#eef2f8` }) : new M(t2, { dir: `row`, justify: `center` })).add(new j(t2, {}, { px: Q(t2, 14, 12), weight: 600, color: P.title }, b(`ui.thiDau.card.wait`)));
        return;
      }
      o2 ? i3.add(new M(t2, { h: U(t2, 12) })) : u3(20);
      let d2 = i3.add(new M(t2, { dir: `col`, align: `stretch`, gap: U(t2, o2 ? 6 : 8) }));
      $(d2, b(`ui.thiDau.rw.join`, { n: 3 }));
      let f3 = d2.add(new M(t2, { dir: `row`, pad: [0, 0, 0, U(t2, o2 ? 12 : 4)] })).add(o2 ? new B(t2, { gap: U(t2, 6) }, W(_.join, s3), U(t2, 49.5) / ve(), { exact: true }) : new B(t2, { gap: 10 }, W(_.join, s3), 64 / ve(), { exact: true }));
      for (let e4 of f3.cells) e4.kids.find((e5) => e5 instanceof be)?.slotFont(H(t2, o2 ? 12 : 15));
      o2 || Be(f3.cells), r3?.phase === `live` && !r3.room && (o2 && i3.add(new M(t2, { pad: [U(t2, 8), 0, U(t2, 6), 0], dir: `col`, align: `stretch` })).add(new A(t2, { h: Math.max(1, U(t2, 1.5)) }, `td-sep`, { r: 1, fill: q })), i3.add(new z(t2, { pad: [Z(t2, 8, 0), 0, 0, Z(t2, 4, 3)] }, { px: Q(t2, 13.5, 11.2), weight: 500, color: P.body }, b(`ui.thiDau.pitch`), 1.4)));
    } else if (n3 === `board`) {
      let n4 = e3.add(new M(t2, { dir: `col`, align: `stretch`, gap: 10 }));
      if (mt(n4, r3, c3, false, m2()), r3?.board?.length) {
        let e4 = tt(r3).find((e5) => e5.id === `rest`)?.at, i3 = n4.add(new we(t2, {}, { label: b(`ui.thiDau.roomBoard`), tone: O.gold500, flush: true, bold: true, aside: !!e4 && !o2 }));
        if (e4) {
          let n5 = { px: t2.fs(`xs`), weight: 500, color: P.sub }, r4 = b(`ui.thiDau.boardClose`, { time: x(e4) });
          i3.aside ? i3.aside.add(new j(t2, {}, n5, r4)) : i3.rows.add(new z(t2, { pad: [0, 0, 3, 0] }, n5, r4, 1.25));
        }
        let a3 = i3.rows.add(new M(t2, { dir: `col`, align: `stretch`, gap: He.gap() }));
        r3.board.forEach((e5, n5) => {
          let i4 = e5.name === C.name, s4 = Ue(a3, { rank: n5 + 1, name: e5.name, sect: e5.sect ?? c3, gender: e5.gender, realm: e5.realm, sub: b(`ui.thiDau.wl`, { win: e5.win, lose: e5.lose }), selected: i4 });
          i4 && s4.trail.add(new Se(t2, {}, { text: b(`ui.guild.you`), tone: `accent` }));
          let l3 = s4.trail.add(new Ge(t2, {})).set(`sword-clash`, b(`ui.thiDau.pts`, { n: e5.pts }));
          if (o2) for (let e6 of [s4.kids[3]?.kids[0], l3.kids.find((e7) => e7 instanceof j)]) e6 instanceof j && e6.style({ px: H(t2, 11), weight: 800 });
          n5 === 7 && r3.board.length > 8 && a3.add(jt(t2));
        });
      } else n4.add(new Ee(t2, {}, { glyph: `podium-winner`, title: b(`ui.thiDau.boardEmpty`), hint: b(`ui.thiDau.boardHint`) }));
      qe(n4, { inline: true, btn: `line`, stats: () => {
        let e4 = te(C.record, `thiDau`), t3 = Je(`thiDau`);
        return [{ icon: `podium-winner`, value: t3 ? ie(t3) : `—`, label: b(`ui.rank.colRank`) }, { icon: `sword-clash`, value: ie(e4.sum), label: b(`ui.act.sum`) }, { icon: `crown`, value: `${ie(e4.w)} · ${ie(e4.n)}`, label: b(`ui.act.champRuns`) }];
      }, boards: [{ kind: `thiDau`, label: b(`ui.rank.thiDau`) }] });
    } else if (a2) {
      let n4 = e3.add(new M(t2, { dir: `col`, align: `stretch`, gap: 6 })), a3 = n4.add(new De(t2, {}, b(`ui.thiDau.perMatch`)));
      a3.head.add(new Ce(t2, {}, b(`ui.thiDau.idle`), [[`hourglass`, b(`ui.thiDau.idleSub`)]]));
      let o3 = a3.body.add(new M(t2, { dir: `row`, align: `start`, gap: 8 })), c4 = [`laurels`, `cracked-shield`, `hourglass`];
      st().forEach(([e4, n5], r4) => {
        let a4 = o3.add(new M(t2, { dir: `col`, align: `center`, gap: 2, grow: 1, shrink: 1, w: 0 })), s4 = a4.add(new M(t2, { dir: `row`, align: `center`, gap: 6 }));
        s4.add(new _e(t2, i2 ? 24 : 28, c4[r4])), s4.add(new j(t2, {}, { px: t2.fs(`xl`), weight: 800, color: n5 ? P.title : P.sub }, b(`ui.thiDau.pts`, { n: n5 }))), a4.add(new j(t2, {}, { px: t2.fs(`xs`), weight: 500, color: P.sub }, e4));
      });
      let l3 = !!r3?.me && d(r3.me) >= 3, u3 = l3 && !!r3?.room && r3.me.rank <= Math.ceil(r3.room.n / 2);
      Ye(n4, { title: b(`ui.thiDau.perEvent`), section: true, cell: 36, tiers: [{ title: b(`ui.thiDau.rw.champ`), place: 0, mark: `1`, reward: W(_.join + _.upper + _.top8 + _.champ, s3, `champ`) }, { title: b(`ui.thiDau.rw.runner`), place: 1, mark: `2`, reward: W(_.join + _.upper + _.top8 + _.runner, s3, `runner`) }, { title: b(`ui.thiDau.rw.top8`), place: 2, mark: `8`, reward: W(_.join + _.upper + _.top8, s3, `top8`) }, { title: b(`ui.thiDau.rw.upper`), place: 3, mark: `50%`, reward: W(_.join + _.upper, s3), mine: u3 }, { title: b(`ui.thiDau.rw.join`, { n: 3 }), place: 3, mark: `✓`, reward: W(_.join, s3), mine: l3 && !u3 }] });
      let f3 = n4.add(new M(t2, { dir: `row`, align: `center`, gap: 8 }));
      f3.add(new z(t2, { grow: 1 }, { px: t2.fs(`xs`), weight: 500, color: O.gold800 }, b(`ui.thiDau.useHint`), 1.4)), f3.add(new ke(t2, {}, { size: S.row, variant: `line`, icon: `spell-book`, text: b(`ui.tl.tab.matTich`) }, () => se(`matTich`)));
    } else {
      let n4 = e3.add(new M(t2, { dir: `col`, align: `stretch`, gap: 0 })), i3 = (e4, r4) => n4.add(new M(t2, { h: Z(t2, e4, r4) }));
      $(n4, b(`ui.thiDau.perMatch`)), i3(10, 6);
      let a3 = n4.add(o2 ? new A(t2, { dir: `row`, align: `center`, gap: U(t2, 8), minH: U(t2, 31), pad: [0, U(t2, 10), 0, U(t2, 12)] }, `td-pm-m`, { r: N.lg, fill: [[0, `#f3f6fb`], [1, `#e9eef6`]] }) : new M(t2, { dir: `row`, align: `center`, gap: 10, pad: [0, 0, 0, 8] }));
      a3.add(new _e(t2, Z(t2, 34, 22), `sword-clash`)), st().slice(0, 2).forEach(([e4, n5], r4) => {
        r4 && a3.add(new j(t2, {}, { px: Q(t2, 16, 12), weight: 800, color: P.sub }, `·`));
        let i4 = a3.add(new M(t2, { dir: `row`, align: `center`, gap: Z(t2, 5, 3) }));
        i4.add(new j(t2, {}, { px: Q(t2, 14, 10.5), weight: 600, color: P.body }, e4)), i4.add(new j(t2, {}, { px: Q(t2, 18, 13), weight: 900, color: n5 ? P.title : P.sub }, b(`ui.thiDau.pts`, { n: n5 })));
      }), a3.add(new M(t2, { grow: 1 })), a3.add(new Ce(t2, {}, b(`ui.thiDau.idle`), [[`hourglass`, b(`ui.thiDau.idleSub`)]])), o2 ? i3(0, 14) : n4.add(new M(t2, { pad: [14, 0, 14, 0], dir: `col`, align: `stretch` })).add(new A(t2, { h: 1.5 }, `td-sep`, { r: 1, fill: q })), $(n4, b(`ui.thiDau.perEvent`)), i3(10, 8);
      let c4 = !!r3?.me && d(r3.me) >= 3, l3 = c4 && !!r3?.room && r3.me.rank <= Math.ceil(r3.room.n / 2), u3 = [[b(`ui.thiDau.rw.join`, { n: 3 }), _.join, void 0, c4 && !l3], [b(`ui.thiDau.rw.upper`), _.join + _.upper, void 0, l3], [b(`ui.thiDau.rw.top8`), _.join + _.upper + _.top8, `top8`, false], [b(`ui.thiDau.rw.runner`), _.join + _.upper + _.top8 + _.runner, `runner`, false], [b(`ui.thiDau.rw.champ`), _.join + _.upper + _.top8 + _.champ, `champ`, false]], f3 = n4.add(new M(t2, { dir: `col`, align: `stretch`, gap: Z(t2, 0, 7) }));
      u3.forEach(([e4, n5, r4, i4], a4) => {
        let c5 = o2 || i4, l4 = f3.add(c5 ? new A(t2, { dir: `row`, align: `center`, gap: Z(t2, 12, 10), minH: Z(t2, 62, 44), pad: [Z(t2, 8, 4), Z(t2, 16, 12), Z(t2, 8, 4), Z(t2, 18, 18)] }, i4 ? `td-tier-on` : `td-tier-m`, { r: Z(t2, 14, 14), fill: i4 ? [[0, `#fdf4da`], [1, `#fbe8b9`]] : [[0, `#f6f8fc`], [1, `#edf1f7`]], ...o2 ? { drop: [[1.5, 3, k(0.08)]] } : {} }) : new M(t2, { dir: `row`, align: `center`, gap: 12, minH: 62, pad: [8, 16, 8, 18] })), d2 = l4.add(new M(t2, { dir: `col`, align: `start`, gap: Z(t2, 6, 4), grow: 1, shrink: 1, w: 0 }));
        d2.add(new I(t2, {}, { px: Q(t2, 17, 13.5), weight: 800, color: P.title }, 1.3, 3, e4)).setWrap(Z(t2, 240, 205)), i4 && d2.add(new A(t2, { dir: `row`, align: `center`, justify: `center`, h: Z(t2, 24, 19), pad: [0, Z(t2, 10, 8)] }, `td-hold`, { r: N.pill, fill: [[0, `#e3f0fd`], [1, `#c9def6`]] })).add(new j(t2, {}, { px: Q(t2, 13, 10), weight: 800, color: _t }, b(`ui.thiDau.holding`))), l4.add(new B(t2, { gap: Z(t2, 6, 5) }, W(n5, s3, r4), Z(t2, 42, 36) / ve(), { exact: true })), !c5 && a4 < u3.length - 1 && f3.add(new A(t2, { h: 1 }, `td-tier-sep`, { r: 0, fill: q }));
      }), n4.add(new M(t2, { pad: [Z(t2, 16, 12), 0, Z(t2, 10, 8), 0], dir: `col`, align: `stretch` })).add(new A(t2, { h: Math.max(1, Z(t2, 1.5, 1.5)) }, `td-sep`, { r: 1, fill: q }));
      let p3 = n4.add(new M(t2, { dir: o2 ? `col` : `row`, align: o2 ? `stretch` : `center`, gap: Z(t2, 10, 8) }));
      p3.add(new z(t2, { grow: 1, shrink: 1, ...o2 ? {} : { w: 0 } }, { px: Q(t2, 14, 12), weight: 500, color: P.body }, b(`ui.thiDau.useHint`), 1.45)), p3.add(new M(t2, { dir: `row`, justify: o2 ? `end` : `start` })).add(new ke(t2, {}, { size: S.row, variant: `line`, icon: `spell-book`, text: b(`ui.tl.tab.matTich`) }, () => se(`matTich`)));
    }
  }, r2), { sc: p2 ?? e2.body, fail: r2 });
  let h2 = At(e2, r2, f2);
  a2 || R(h2, () => {
    h2.shown = n2.tab === `info` && D.msg?.unlocked !== false;
  }, r2);
}
function mt(e2, n2, r2, i2 = false, o2 = 0) {
  let s2 = e2.root, c2 = S.narrow, l2 = ct(n2, r2);
  if (S.short ? Ne(e2, b(`ui.thiDau.champs`)) : ($(e2, b(`ui.thiDau.champs`)), e2.add(new M(s2, { h: Z(s2, 8, 6) }))), !l2.length) {
    let n3 = t.filter(a), r3 = c2 ? 26 : 34, i3 = o2 ? Math.max(14, Math.min(r3, Math.floor(o2 / n3.length) - 4)) : r3;
    if (!V()) {
      let t2 = e2.add(new M(s2, { dir: `row`, align: `center`, justify: `between`, pad: [0, o2 ? 0 : 8] }));
      for (let e3 of n3) {
        let n4 = G(e3);
        n4 && t2.add(new he(s2, { w: i3, h: i3 })).src(`ui:crest-${e3}`, n4).c.setAlpha(0.35);
      }
    }
    e2.add(new M(s2, { dir: `row`, align: `start`, justify: V() ? `start` : `center`, pad: V() ? [0, 0, 0, U(s2, 3)] : 0 })).add(new z(s2, { shrink: 1 }, { px: V() ? H(s2, 11) : c2 ? s2.fs(`xs`) : Ie(s2, 14), weight: 500, color: V() ? P.body : P.sub, align: V() ? `left` : `center` }, b(`ui.thiDau.champsEmpty`), 1.35));
    return;
  }
  if (i2 && !S.short) {
    let t2 = () => 330, n3 = V(), i3 = n3 ? 10 : 5, a2 = e2.add(new M(s2, { dir: `row`, align: `start`, pad: [0, 0, 0, 0] })), c3 = Array.from({ length: Math.ceil(l2.length / i3) }, (e3, t3) => l2.slice(t3 * i3, t3 * i3 + i3));
    a2.lay.dir = `col`, a2.lay.align = `stretch`, a2.lay.gap = Z(s2, 10, 0);
    for (let e3 of c3) {
      let c4 = a2.add(new M(s2, { dir: `row`, align: `start` }));
      for (let a3 of e3) {
        let e4 = c4.add(new M(s2, { dir: `col`, align: `center`, gap: Z(s2, 3, 2), grow: 1, shrink: 1, w: 0 })), l3 = G(a3.sect), u3 = Z(s2, 44, 28);
        l3 && e4.add(new he(s2, { w: u3, h: u3 })).src(`ui:crest-${a3.sect}`, l3), n3 ? e4.add(new j(s2, { shrink: 1, maxW: Math.max(20, Math.floor((o2 || t2()) / i3) - 2) }, { px: H(s2, 8.5), weight: 700, color: a3.sect === r2 ? O.gold800 : P.title }, a3.name)) : e4.add(new I(s2, {}, { px: H(s2, 12), weight: 700, color: a3.sect === r2 ? O.gold800 : P.title, align: `center` }, 1.2, 2, a3.name)).setWrap(76);
      }
    }
    return;
  }
  let u2 = e2.add(new xe(s2, {}, { axis: `x`, bar: false, content: { dir: `row`, gap: 14, align: `center` } }));
  for (let e3 of l2) {
    let t2 = u2.content.add(new M(s2, { dir: `row`, align: `center`, gap: 4 })), n3 = G(e3.sect);
    n3 && t2.add(new he(s2, { w: 26, h: 26 })).src(`ui:crest-${e3.sect}`, n3), t2.add(new j(s2, {}, { px: s2.fs(`xs`), weight: 700, color: e3.sect === r2 ? O.gold800 : P.title }, e3.name));
  }
}
function ht(e2, t2) {
  let n2 = e2.root, r2 = V();
  e2.lay.align = `stretch`;
  let i2 = e2.add(new M(n2, { dir: `col`, align: `center`, gap: Z(n2, 12, 8), pad: [Z(n2, 8, 12), Z(n2, 4, 0), Z(n2, 14, 16), Z(n2, 4, 0)] }));
  i2.add(new A(n2, { dir: `row`, align: `center`, justify: `center`, h: Z(n2, 34, 22.5), minW: Z(n2, 130, 107), pad: [0, Z(n2, 18, 14)] }, `td-kicker`, { r: N.pill, fill: [[0, `#e9edf4`], [1, `#dde3ec`]] })).add(new j(n2, {}, { px: Q(n2, 20, 14), weight: 800, color: P.title }, b(`ui.tl.lock.kicker`))), i2.add(new I(n2, {}, { px: Q(n2, 26, 15.5), weight: 900, color: P.title, align: `center` }, 1.3, 2, b(`ui.thiDau.locked`, { day: 7 }))).setWrap(Z(n2, 370, 340)), i2.add(new I(n2, {}, { px: Q(n2, 15.5, 11.5), weight: 500, color: P.title, align: r2 ? `center` : `left` }, 1.4, 4, b(`ui.thiDau.pitch`))).setWrap(Z(n2, 370, 320)), r2 || (e2.add(new A(n2, { h: 1.5 }, `td-sep`, { r: 1, fill: q })), e2.add(new M(n2, { h: 14 })), $(e2, b(`ui.arena.tabReward`)), e2.add(new M(n2, { h: 10 })));
  let a2 = e2.add(new M(n2, { dir: `row`, justify: r2 ? `center` : `start`, pad: [0, 0, 0, Z(n2, 4, 0)] })).add(new B(n2, { gap: Z(n2, 8, 6) }, W(_.join + _.upper + _.top8 + _.champ, t2, `champ`), Z(n2, 58, 52) / ve(), { exact: true }));
  Be(a2.cells);
  let o2 = Math.min(s(Date.now()), 7);
  e2.add(new M(n2, { h: Z(n2, 22, 20) }));
  let c2 = e2.add(new M(n2, { dir: `row`, align: `center`, gap: Z(n2, 14, 10), pad: [0, Z(n2, 4, 0), 0, Z(n2, 4, 0)] }));
  c2.add(new _e(n2, Z(n2, 40, 30), `calendar`));
  let l2 = c2.add(new M(n2, { dir: `row`, align: `center`, gap: 3 }));
  l2.add(new j(n2, {}, { px: Q(n2, 18, 14), weight: 900, color: ge(o2, 7, false) }, String(o2))), l2.add(new j(n2, {}, { px: Q(n2, 18, 14), weight: 600, color: P.sub }, `/ 7`)), c2.add(new Ve(n2, { grow: 1, shrink: 1, w: 0 }, Z(n2, 12, 10))).value = o2 / 7;
}
var gt = class extends M {
  bar;
  big;
  top = 4;
  n;
  arrows = [];
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `start`, pad: [4, 0, 2, 0] }), this.big = 44, this.bar = this.add(new A(e2, { abs: { x: 0, y: 0 }, h: 4 }, `td-rail`, { r: N.pill, fill: [[0, O.gold200], [1, O.gold400]] }));
    let n2 = tt(t2), r2 = t2?.phase === `live` ? t2.stage ?? `qual` : null, i2 = n2.findIndex((e3) => e3.id === r2);
    this.n = n2.length;
    for (let t3 = 1; t3 < n2.length; t3++) this.arrows.push(this.add(new ye(e2, { abs: { x: 0, y: 0 }, w: 8, h: 10 }, (e3, t4, n3, r3) => {
      e3.fillStyle = O.gold500, e3.beginPath(), e3.moveTo(0, 0), e3.lineTo(n3, r3 / 2), e3.lineTo(0, r3), e3.closePath(), e3.fill();
    })));
    n2.forEach((t3, n3) => {
      let r3 = n3 === i2, a2 = r3 ? 44 : 34, o2 = this.add(new M(e2, { dir: `col`, align: `center`, gap: 2, grow: 1, shrink: 1, w: 0 }));
      o2.add(new M(e2, { w: 44, h: 44, dir: `row`, align: `center`, justify: `center` })).add(new A(e2, { w: a2, h: a2, dir: `row`, align: `center`, justify: `center` }, r3 ? `td-seal-on` : `td-seal`, { r: N.pill, fill: r3 ? O.gold200 : O.sky200 })).add(new Re(e2, $e[t3.id], Math.round(a2 * 0.68))), r3 && o2.add(new Se(e2, {}, { text: b(`ui.activity.open`), tone: `danger`, soft: true })), o2.add(new j(e2, {}, { px: e2.fs(r3 ? `md` : `sm`), weight: 800, color: r3 ? P.title : P.body }, b(`ui.thiDau.stage.${t3.id}`))), o2.add(new j(e2, {}, { px: e2.fs(`xs`), weight: r3 ? 800 : 700, color: r3 ? O.rose600 : P.sub }, x(t3.at))), i2 >= 0 && n3 < i2 && o2.c.setAlpha(0.5);
    });
  }
  arrange(e2, t2, n2, r2) {
    let i2 = n2 / Math.max(1, this.n);
    this.bar.lay.abs = { x: i2 / 2, y: this.top + this.big / 2 - 2 }, this.bar.lay.w = Math.max(0, n2 - i2), this.bar.measure(), this.arrows.forEach((e3, t3) => {
      e3.lay.abs = { x: i2 * (t3 + 1) - (e3.lay.w ?? 0) / 2, y: this.top + this.big / 2 - (e3.lay.h ?? 0) / 2 };
    }), super.arrange(e2, t2, n2, r2);
  }
}, _t = `#1f56a8`, q = `#dde3ee`, vt = `#6fe3c4`, J = `#ffd75a`, yt = `#c8102e`, Y = (e2, t2 = 800, n2 = `#ffffff`, r2 = Math.max(2.5, e2 * 0.18)) => ({ ...F(e2, n2, r2), weight: t2 }), bt = () => [[`crossed-swords`, b(`ui.thiDau.rulePts`, { win: m.win, lose: m.lose })], [`hourglass`, b(`ui.thiDau.ruleCount`, { n: 12, pct: Math.round(v * 100) })], [`podium-winner`, b(`ui.thiDau.rule2`, { n: g.qf.length * 2 })], [`spell-book`, b(`ui.thiDau.rulePages`, { n: 3 })], [`gems`, b(`ui.thiDau.ruleDanh`, { realm: w.level(50), gems: lt.map((e2) => w.item(e2)).join(` · `) })], [`moon`, b(`ui.away.pvpRule`)]], X = (e2) => e2.charAt(0).toLocaleUpperCase() + e2.slice(1), xt = (e2) => e2 && e2.unlocked && e2.phase === `idle` ? `${b(`ui.thiDau.waitSunday`)} · ${x(e2.startsAt)}` : et(e2, de.sec), Z = (e2, t2, n2) => U(e2, V() ? n2 : t2), Q = (e2, t2, n2) => H(e2, V() ? n2 : t2);
function $(e2, t2) {
  let n2 = e2.root, r2 = e2.add(new M(n2, { dir: `row`, align: `center`, gap: Z(n2, 9, 7), pad: [0, 0, 0, Z(n2, 6, 3)] }));
  r2.add(Ae(n2, Z(n2, 13, 10))), r2.add(new j(n2, { shrink: 1 }, { px: Q(n2, 18.2, 13.8), weight: 800, color: _t }, t2));
}
function St(e2, t2, n2, r2 = () => false) {
  let i2 = e2.root, a2 = (e3) => U(i2, e3), o2 = (e3) => H(i2, e3);
  L(e2, () => JSON.stringify([D.msg?.room, D.msg?.me, D.msg?.phase, D.msg?.unlocked, re.locale, r2()]), () => {
    let s2 = D.msg;
    if (!s2?.room || !s2.me) {
      if (s2 && s2.unlocked && s2.phase !== `live`) {
        let r3 = e2.add(new j(i2, {}, Y(o2(n2 ? 22 : 34), 900, J, n2 ? 3 : 4), ``));
        R(r3, () => {
          r3.text = b(`ui.thiDau.after`, { left: me(Math.max(0, s2.startsAt - de.sec)) });
        }, t2);
      } else s2?.unlocked && e2.add(new j(i2, {}, Y(o2(n2 ? 14 : 25), 900, `#ffffff`, n2 ? 2.5 : 3.5), b(`ui.thiDau.notJoined`)));
      return;
    }
    let c2 = Math.min(d(s2.me), 3), l2 = c2 >= 3 ? vt : J, u2 = (e3, t3) => {
      let n3 = new M(i2, { dir: `row`, align: `center`, gap: t3 });
      for (let t4 = 0; t4 < 3; t4++) n3.add(Le(i2, +(t4 < c2), 1, e3));
      return n3;
    };
    if (n2 && r2()) {
      let t3 = (t4, n4, r3 = J, s3 = false) => {
        let c3 = e2.add(new M(i2, { dir: `col`, align: `stretch`, justify: `end`, grow: s3 ? 1.5 : 1, shrink: 1, w: 0, pad: [0, a2(2)] })), l3 = c3.add(new z(i2, {}, { ...Y(o2(9.4), 700), align: `center` }, t4, 1.1));
        l3.fit = 0.85, c3.add(new j(i2, {}, { ...Y(o2(18), 900, r3, 2.5), align: `center` }, n4));
      }, n3 = () => {
        let t4 = e2.add(new M(i2, { dir: `col`, justify: `center`, w: Math.max(1, a2(1.2)), shrink: 0 }));
        t4.add(new A(i2, { w: t4.lay.w, h: a2(26) }, `td-num-sep`, { r: 0, fill: `rgba(255,255,255,0.55)` }));
      };
      t3(X(b(`ui.thiDau.capRank`)), String(s2.me.rank)), n3(), t3(X(b(`ui.thiDau.capPts`)), String(s2.me.pts)), n3(), t3(X(b(`ui.thiDau.capWl`)), `${s2.me.win} · ${s2.me.lose}`), n3(), t3(X(b(`ui.thiDau.capTurns`)), `${c2}/3`, l2, true);
      return;
    }
    if (n2) {
      let t3 = (t4, n4, r3, s3 = J, c3 = false, l3 = false) => {
        let d2 = e2.add(new M(i2, { dir: `col`, align: `center`, grow: l3 ? 1.35 : 1, shrink: 1, w: 0 }));
        t4 && d2.add(new j(i2, {}, Y(o2(10), 700), t4));
        let f3 = d2.add(new M(i2, { dir: `row`, align: `center`, gap: a2(5) }));
        f3.add(new j(i2, {}, Y(o2(c3 ? 29 : 21.5), 900, s3, 3), n4)), l3 && f3.add(u2(a2(7), a2(2))), r3 && d2.add(new j(i2, {}, Y(o2(10.8), 700), r3));
      }, n3 = () => e2.add(new A(i2, { w: Math.max(1, a2(1.2)), h: a2(30), shrink: 0 }, `td-num-sep`, { r: 0, fill: `rgba(255,255,255,0.55)` }));
      t3(X(b(`ui.thiDau.capRank`)), String(s2.me.rank), null, J, true), n3(), t3(null, String(s2.me.pts), b(`ui.thiDau.capPts`)), n3(), t3(X(b(`ui.thiDau.capWl`)), `${s2.me.win} · ${s2.me.lose}`, null), n3(), t3(X(b(`ui.thiDau.capTurns`)), `${c2}/3`, null, l2, false, true);
      return;
    }
    let f2 = r2(), p2 = f2 ? 0.8 : 1, m2 = (t3, n3, r3, a3, s3 = J, c3 = 46) => {
      let l3 = e2.add(new M(i2, { dir: `row`, align: `center`, justify: `center`, gap: f2 ? 9 : 13, minH: f2 ? 42 : c3 })), u3 = new j(i2, {}, Y(o2(f2 ? 15.5 : 22), 800), t3), d2 = new j(i2, {}, Y(o2(a3 * p2), 900, s3, 3.5), n3);
      r3 ? (l3.add(d2), l3.add(u3)) : (l3.add(u3), l3.add(d2));
    };
    m2(X(b(`ui.thiDau.capRank`)), String(s2.me.rank), false, 40, J, 47), m2(b(`ui.thiDau.capPts`), String(s2.me.pts), true, 33.5, J, 45), m2(X(b(`ui.thiDau.capWl`)), `${s2.me.win} · ${s2.me.lose}`, false, 36.7, J, 47), m2(X(b(`ui.thiDau.capTurns`)), `${c2}/3`, false, 33, l2, 45), e2.add(new M(i2, { dir: `row`, align: `center`, minH: 26 })).add(u2(f2 ? 22 : 25, f2 ? 12 : 17.5));
  }, t2);
}
function Ct(e2, t2, n2) {
  let r2 = e2.root, i2 = e2.add(new M(r2, { w: t2(), h: t2() }));
  return L(i2, () => `${K()}|${t2()}|${D.msg?.unlocked !== false}`, () => {
    let e3 = t2(), n3 = G(K()), a2 = D.msg?.unlocked !== false;
    i2.lay.w = i2.lay.h = e3, n3 ? i2.add(new ze(r2, { abs: { x: 0, y: 0 }, w: e3, h: e3 }, n3, { shadows: [[2, 0, k(0.2)]] })).c.setAlpha(a2 ? 1 : 0.55) : i2.add(new Re(r2, `crossed-swords`, Math.round(e3 / 2))), a2 || (i2.add(new _e(r2, Math.round(e3 * 0.42), `padlock`)).lay.abs = { x: e3 * 0.29, y: e3 * 0.29 });
  }, n2), i2;
}
var wt = (e2, t2, n2, r2) => {
  D.msg?.unlocked === false && (e2.save(), e2.globalCompositeOperation = `saturation`, e2.fillStyle = `#808080`, e2.fillRect(0, 0, n2, r2), e2.globalCompositeOperation = `source-over`, e2.fillStyle = `rgba(140,160,190,0.18)`, e2.fillRect(0, 0, n2, r2), e2.restore());
};
function Tt(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = () => n2.tab !== `board`, s2 = (e3) => H(a2, e3), c2 = t2.add(new dt(a2, { shrink: 0 }, () => ({ w: o2() ? 340 : 188, h: i2() }))), l2 = y(`art/win-thidau-tam-d`), u2 = c2.add(new Ze(a2, { abs: { x: 0, y: 0 } }, { url: ft(`d`), focus: [0.5, 1], fit: l2 ? 1 : 0.62, over: wt })), d2 = c2.add(new M(a2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center` }));
  Ct(d2, () => o2() ? 120 : 108, r2);
  let f2 = c2.add(new M(a2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: 0 })), p2 = f2.add(new M(a2, { dir: `row`, align: `center`, justify: `center`, minH: 40 })), m2 = p2.add(new I(a2, {}, Y(s2(28), 900, `#ffffff`, 4), 1.15, 2, ``));
  m2.setWrap(310);
  let h2 = f2.add(new M(a2, { dir: `row`, align: `center`, justify: `center`, minH: 39 })), g2 = h2.add(new I(a2, {}, Y(s2(18.2), 800, `#ffffff`, 3), 1.2, 2, ``));
  g2.setWrap(310);
  let _2 = f2.add(new M(a2, { h: 11 }));
  St(f2.add(new M(a2, { dir: `col`, align: `center`, gap: 0 })), r2, false, () => !o2()), c2.add(new Pe(a2, { abs: { r: 10, y: 10 } }, b(`ui.thiDau.title`), bt(), 22)), R(c2, () => {
    let e3 = D.msg, t3 = e3?.unlocked !== false;
    m2.text = t3 ? w.sect(K()) : b(`ui.thiDau.title`), g2.text = xt(e3), re.locale;
    let n3 = o2();
    p2.shown = _2.shown = n3, h2.shown = n3 && t3, u2.refresh(`${D.msg?.unlocked !== false}`);
  }, r2);
  let v2 = c2.arrange.bind(c2);
  return c2.arrange = (e3, t3, n3, r3) => {
    u2.lay.w = n3, u2.lay.h = r3, u2.measure(), d2.measure(), f2.measure();
    let i3 = Math.min(o2() ? 227.5 : 283, r3 - f2.mh - 14), a3 = Math.min(o2() ? 120 : 146, Math.max(d2.mh / 2 + 4, i3 / 2));
    d2.lay.abs = { x: (n3 - d2.mw) / 2, y: a3 - d2.mh / 2 }, f2.lay.abs = { x: (n3 - f2.mw) / 2, y: i3 }, v2(e3, t3, n3, r3);
  }, c2;
}
function Et(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (e3) => U(i2, e3), o2 = (e3) => H(i2, e3), s2 = () => n2.tab === `board`, c2 = t2.add(new dt(i2, { shrink: 0 }, () => ({ h: a2(s2() ? 88 : 159) }))), l2 = c2.add(new Ze(i2, { abs: { x: 0, y: 0 } }, { url: ft(`m`), focus: [0.5, 0.7], over: (e3, t3, n3, r3) => {
    wt(e3, t3, n3, r3);
    let i3 = e3.createLinearGradient(0, r3 * 0.6, 0, r3);
    i3.addColorStop(0, `rgba(40,12,20,0)`), i3.addColorStop(0.35, `rgba(40,12,20,0.42)`), i3.addColorStop(1, `rgba(40,12,20,0.55)`), e3.fillStyle = i3, e3.fillRect(0, r3 * 0.6, n3, r3 * 0.4);
  } })), u2 = c2.add(new M(i2, { abs: { x: a2(25.5), y: a2(10.5) }, dir: `col` }));
  Ct(u2, () => a2(s2() ? 54 : 65), r2);
  let d2 = c2.add(new M(i2, { abs: { x: a2(99), y: a2(16) }, dir: `col`, align: `start`, gap: a2(1) })), f2 = d2.add(new I(i2, {}, Y(o2(20), 900, `#ffffff`, 3), 1.15, 1, ``));
  f2.setWrap(a2(250));
  let p2 = d2.add(new I(i2, {}, Y(o2(11.4), 800, `#ffffff`, 2.5), 1.2, 2, ``));
  p2.setWrap(a2(250)), R(d2, () => {
    let e3 = D.msg, t3 = e3?.unlocked !== false;
    f2.text = t3 ? w.sect(K()) : b(`ui.thiDau.title`), p2.text = xt(e3), p2.shown = t3, d2.shown = !s2(), re.locale, l2.refresh(`${t3}`);
  }, r2);
  let m2 = c2.add(new M(i2, { abs: { x: a2(8), b: a2(6) }, dir: `row`, align: `center`, justify: `center`, gap: a2(2) }));
  St(m2, r2, true, s2);
  let h2 = c2.add(new Pe(i2, { abs: { r: a2(7), y: a2(7) } }, b(`ui.thiDau.title`), bt(), a2(16)));
  R(h2, () => {
    h2.shown = !s2();
  }, r2);
  let g2 = c2.arrange.bind(c2);
  c2.arrange = (e3, t3, n3, r3) => {
    l2.lay.w = n3, l2.lay.h = r3, l2.measure();
    let i3 = s2();
    u2.lay.abs = i3 ? { x: a2(13), y: (r3 - a2(54)) / 2 } : { x: a2(25.5), y: a2(10.5) }, m2.lay.align = i3 ? `stretch` : `center`, m2.lay.w = n3 - a2(i3 ? 84 : 16), m2.measure(), m2.lay.abs = i3 ? { x: a2(76), y: (r3 - m2.mh) / 2 } : { x: a2(8), b: a2(6) }, g2(e3, t3, n3, r3);
  };
}
var Dt = class extends M {
  medals = [];
  rows = [];
  rail = null;
  arrows = [];
  constructor(e2, t2, n2 = false) {
    let r2 = V();
    super(e2, { dir: `col`, align: `stretch`, gap: r2 ? U(e2, 6) : n2 ? 0 : 3, pad: [0, 0, 0, Z(e2, 6, 1)] });
    let i2 = (t3, n3) => Z(e2, t3, n3), a2 = (t3, n3) => Q(e2, t3, n3), o2 = i2(6, 1), s2 = tt(t2), c2 = t2?.phase === `live` ? t2.stage ?? `qual` : null, l2 = s2.findIndex((e3) => e3.id === c2);
    r2 || (this.rail = this.add(new A(e2, { abs: { x: 0, y: 0 }, w: 4, h: 1 }, `td-vrail`, { r: 2, fill: [[0, O.gold300], [1, O.gold500]] })));
    let u2 = i2(43.5, 27.5);
    s2.forEach((t3, c3) => {
      let d2 = c3 === l2, f2 = d2 && !n2, p2 = n2 ? i2(31, 28) : d2 ? i2(50, 29) : i2(44, 28), m2 = [[0, `#fdf4da`], [1, `#fbe8b9`]], h2 = f2 ? this.add(new A(e2, { dir: `row`, align: `center`, gap: i2(16.5, 14), minH: i2(56, 40), pad: [i2(6, 4), i2(14, 12), i2(6, 4), u2 - o2 - p2 / 2] }, r2 ? `td-on-m` : `td-on`, { r: N.pill, fill: m2, ...r2 ? { drop: [[1.5, 3, k(0.1)]] } : {} })) : d2 && !r2 ? this.add(new A(e2, { dir: `row`, align: `center`, gap: i2(24.5, 14), minH: i2(31.5, 28), pad: [0, 14, 0, u2 - o2 - p2 / 2] }, `td-on-c`, { r: N.pill, fill: m2 })) : this.add(new M(e2, { dir: `row`, align: `center`, gap: i2(24.5, 14), minH: i2(n2 ? 31.5 : 44, 28), pad: [0, r2 ? 0 : 14, 0, u2 - o2 - p2 / 2] }));
      !f2 && r2 && h2.add(new A(e2, { abs: { x: u2 - o2, y: (i2(0, 28) - i2(0, 25)) / 2 }, w: 1, h: i2(0, 25) }, d2 ? `td-row-on-m` : `td-row-m`, { r: N.pill, fill: d2 ? m2 : [[0, `#f1f4f9`], [1, `#e6ebf3`]] }));
      let g2 = h2.add(r2 ? new A(e2, { w: p2, h: p2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, d2 ? `td-seal-on` : `td-seal-m`, { r: N.pill, fill: d2 ? `#fbe093` : [[0, `#ffffff`], [1, `#e8ecf3`]], drop: [[1, 2, k(0.12)]] }) : new je(e2, { shrink: 0 }, { size: p2, icon: $e[t3.id], glyph: true, sel: d2 }));
      r2 && g2.add(new Re(e2, $e[t3.id], Math.round(p2 * 0.68))), this.medals.push(g2), this.rows.push(h2);
      let _2 = b(`ui.thiDau.stage.${t3.id}`), v2 = x(t3.at);
      if (f2) {
        let n3 = h2.add(new M(e2, { dir: `col`, align: `stretch`, gap: i2(2, 1), grow: 1, shrink: 1, w: 0 })), o3 = n3.add(new M(e2, { dir: `row`, align: `center`, gap: i2(10, 8) }));
        r2 || o3.add(new j(e2, {}, { px: a2(12.8, 11), weight: 800, color: yt }, b(`ui.activity.open`))), o3.add(new j(e2, {}, { px: a2(18.8, 13.1), weight: 900, color: P.title }, _2)), r2 && o3.add(new Se(e2, {}, { text: b(`ui.activity.open`), tone: `danger`, soft: true })), r2 ? o3.add(new M(e2, { grow: 1 })) : o3.add(new M(e2, { w: i2(20, 0) })), o3.add(new j(e2, {}, { px: a2(15.2, 11.6), weight: 800, color: r2 ? yt : P.title }, v2)), n3.add(new I(e2, { shrink: 1 }, { px: a2(12.7, 10.5), weight: 600, color: P.title }, 1.3, 2, b(`ui.thiDau.stageSub.${t3.id}`)));
      } else h2.add(new j(e2, { minW: r2 ? 0 : 67.5, shrink: 0 }, { px: a2(16.5, 12.5), weight: d2 ? 900 : 800, color: P.title }, _2)), d2 && r2 && h2.add(new Se(e2, {}, { text: b(`ui.activity.open`), tone: `danger`, soft: true })), r2 && h2.add(new M(e2, { grow: 1 })), h2.add(new j(e2, { shrink: 0, ...r2 ? { pad: [0, i2(0, 12), 0, 0] } : {} }, { px: a2(16, 11.2), weight: 800, color: d2 && r2 ? yt : P.title }, v2));
      l2 >= 0 && c3 < l2 && h2.c.setAlpha(0.5), r2 && c3 < s2.length - 1 && this.arrows.push(this.add(new ye(e2, { abs: { x: 0, y: 0 }, w: i2(0, 7), h: i2(0, 9) }, (e3, t4, n3, r3) => {
        e3.fillStyle = O.gold500, e3.fillRect(n3 * 0.38, 0, n3 * 0.24, r3 * 0.55), e3.beginPath(), e3.moveTo(0, r3 * 0.45), e3.lineTo(n3, r3 * 0.45), e3.lineTo(n3 / 2, r3), e3.closePath(), e3.fill();
      })));
    });
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = (e3) => this.rows[e3].y + this.medals[e3].y + this.medals[e3].h / 2, a2 = this.medals[0] ? this.rows[0].x + this.medals[0].x + this.medals[0].w / 2 : 0;
    for (let e3 of this.rows) for (let t3 of e3.kids) t3 instanceof A && t3.lay.abs && (t3.lay.w = Math.max(0, e3.w - (t3.lay.abs.x ?? 0)), t3.measure(), t3.arrange(t3.lay.abs.x ?? 0, (e3.h - t3.mh) / 2, t3.mw, t3.mh));
    if (this.rail && this.medals.length > 1) {
      let e3 = i2(0), t3 = i2(this.medals.length - 1);
      this.rail.lay.h = t3 - e3, this.rail.measure(), this.rail.arrange(a2 - 2, e3, 4, t3 - e3);
    }
    this.arrows.forEach((e3, t3) => {
      let n3 = (i2(t3) + this.medals[t3].h / 2 + i2(t3 + 1) - this.medals[t3 + 1].h / 2) / 2;
      e3.arrange(a2 - (e3.lay.w ?? 0) / 2, n3 - (e3.lay.h ?? 0) / 2, e3.lay.w ?? 0, e3.lay.h ?? 0);
    });
  }
};
function Ot(e2, t2, n2, r2 = false, i2 = `#ffffff`) {
  let a2 = e2.root;
  if (!S.short) return r2 ? Fe(e2, { top: n2, value: t2, color: i2, size: `lg`, align: `center` }) : Fe(e2, { value: t2, cap: n2, color: i2, size: `lg`, align: `center` });
  let o2 = e2.add(new M(a2, { dir: `col`, align: `center` }));
  return o2.add(new j(a2, {}, F(Math.round(a2.fs(`x2`) * (r2 ? 1.5 : 1.1)), i2, 4), t2)), o2.add(new j(a2, {}, F(a2.fs(`xs`), O.gold200, 3), n2)), null;
}
function kt(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = S.narrow, o2 = S.short, s2 = o2 ? 60 : a2 ? 76 : 112, c2 = new M(i2, { w: s2, h: s2 + (o2 ? 4 : 12) });
  L(c2, () => `${K()}|${D.msg?.phase === `live`}|${n2.tab === `info`}`, () => {
    let e3 = G(K()), t3 = D.msg?.phase === `live`, r3 = n2.tab === `info` ? s2 : o2 ? 40 : a2 ? 52 : 72;
    c2.lay.w = r3, c2.lay.h = r3 + (o2 ? 4 : 12), e3 ? c2.add(new ze(i2, { abs: { x: 0, y: 0 }, w: r3, h: r3 }, e3, { shadows: [t3 ? [0, 12, `rgba(255,196,60,0.55)`] : [2, 0, k(0.2)]] })) : c2.add(new Re(i2, `crossed-swords`, Math.round(r3 / 2)));
  }, r2);
  let l2 = Xe(t2, { url: y(`art/win-thidau`) ? ne(`art/win-thidau`) : ``, focus: [0.5, 0.65], fig: c2, name: w.sect(K()), sub: `` });
  l2.name.lay.pad = [0, 0, 0, s2 + (o2 ? 6 : 14)], l2.sub && (l2.sub.lay.pad = [0, 0, 0, s2 + 14]), !a2 && !o2 && l2.name.style(F(i2.fs(`x2`), `#ffffff`, 6));
  let u2 = l2.sub ?? l2.facts.add(new z(i2, {}, F(i2.fs(`sm`)), ``, 1.25));
  u2.style(F(i2.fs(`sm`), `#ffffff`, 4)), l2.box.add(new Pe(i2, { abs: { r: 0, y: 0 } }, b(`ui.thiDau.title`), bt())), R(l2.facts, () => {
    l2.name.text = w.sect(K()), u2.text = et(D.msg, de.sec);
    let e3 = n2.tab === `info` || a2 || o2;
    l2.name.shown = e3, u2.shown = e3;
  }, r2);
  let f2 = l2.facts.add(new M(i2, { dir: `col`, align: `end`, gap: 4 }));
  return L(f2, () => JSON.stringify([D.msg?.room, D.msg?.me]), () => {
    let t3 = D.msg;
    if (!t3?.room || !t3.me) {
      f2.add(new z(i2, { maxW: a2 ? 220 : 320 }, F(i2.fs(`sm`), `#ffffff`, 3), b(`ui.thiDau.pitch`), 1.35));
      return;
    }
    let n3 = Math.min(d(t3.me), 3), r3 = n3 >= 3, s3 = !o2 && e2.inner() < 640, c3 = () => f2.add(new M(i2, { dir: `row`, align: `end`, justify: `end`, gap: o2 || s3 ? 12 : 22 })), l3 = c3();
    Ot(l3, String(t3.me.rank), b(`ui.thiDau.capRank`), true), Ot(l3, String(t3.me.pts), b(`ui.thiDau.capPts`)), s3 && (l3 = c3()), Ot(l3, `${t3.me.win} · ${t3.me.lose}`, b(`ui.thiDau.capWl`)), Ot(l3, `${n3}/3`, b(`ui.thiDau.capTurns`), false, r3 ? O.jade200 : `#ffffff`)?.value.parent?.add(Le(i2, n3, 3, a2 ? 12 : 16));
  }, r2), l2.box.parent;
}
function At(e2, t2, r2) {
  let i2 = e2.root, a2 = S.short, o2 = V(), s2 = !a2, c2 = r2, l2 = r2;
  s2 && (c2 = r2 === e2.foot ? r2.add(new M(i2, { dir: `col`, align: `stretch`, gap: Z(i2, 12, 8), grow: 1 })) : r2, c2.add(new A(i2, { h: Math.max(1, Z(i2, 1.5, 1.5)) }, `td-sep`, { r: 1, fill: q })), l2 = c2.add(new M(i2, o2 ? { dir: `col`, align: `stretch`, gap: U(i2, 9), pad: [0, 0, U(i2, 4), 0] } : { dir: `row`, align: `center`, gap: 12 })));
  let u2 = l2.add(new Ke(i2, o2 ? {} : { grow: 1, shrink: 1 }, ``, { px: s2 ? Q(i2, 11, 12) : i2.fs(`xs`), weight: 500, ...s2 && !o2 ? { wrap: 170 } : {} }));
  R(u2, () => {
    let e3 = T(C), t3 = D.msg, r3 = E(), i3 = at(t3, e3), a3 = it(t3, e3, r3), o3 = t3?.room ? ee[t3.room.band] : void 0;
    u2.tx.text = a3 || (t3?.room ? b(`ui.thiDau.myRoom`, { band: o3 ? b(`ui.notice.span`, { from: w.realm(o3.lo), to: w.realm(Math.min(o3.hi, n.length - 1)) }) : ``, n: t3.room.n }) : ``), u2.tx.style({ color: i3 === `danger` ? P.down : i3 === `faint` && !s2 ? P.sub : s2 ? P.body : P.title }), u2.shown = !!u2.tx.text;
  }, t2);
  let d2 = new pe();
  e2.onDispose(() => d2.done());
  let f2 = false, p2 = () => {
    f2 = true, d2.run(() => fe(`thiDauJoin`, {}), { until: () => E() });
  };
  e2.watch(() => {
    let e3 = E(), t3 = d2.on;
    f2 && (e3 ? (f2 = false, oe.windows.thiDau = false) : t3 || (f2 = false));
  });
  let m2 = l2.add(new M(i2, { dir: `row`, justify: `center`, shrink: 0 })), h2 = null, g2 = s2 ? { dims: { w: Z(i2, 178, 242), h: Z(i2, 49, 45) }, px: Q(i2, 19.4, 18.2), iconSize: Z(i2, 31, 31) } : {}, _2 = s2 ? { h: Z(i2, 49, 45) } : {};
  return L(m2, () => JSON.stringify(ot(D.msg, T(C), E())), () => {
    let e3 = ot(D.msg, T(C), E());
    h2 = null, s2 && !o2 && (l2.lay.justify = e3.kind === `wait` ? `center` : `end`), e3.kind === `wait` ? s2 ? at(D.msg, T(C)) !== `danger` && m2.add(new j(i2, {}, { px: Q(i2, 18, 14), weight: 700, color: P.sub }, e3.label)) : m2.add(new Oe(i2, {}, { text: e3.label, ready: () => false }, () => {
    })) : e3.kind === `busy` ? m2.add(new ke(i2, _2, { size: `lg`, variant: `gold`, icon: `crossed-swords`, text: b(`ui.thiDau.busy`), disabled: true, reason: b(`ui.thiDau.busyNote`), ...g2 })) : h2 = m2.add(new ke(i2, _2, { size: `lg`, variant: `gold`, icon: `crossed-swords`, text: b(e3.kind === `rejoin` ? `ui.thiDau.rejoin` : `ui.thiDau.join`), busy: d2.on, ...g2 }, p2));
  }, t2), R(m2, () => {
    let e3 = d2.on;
    h2?.set({ busy: e3 });
  }, t2), c2;
}
function jt(e2) {
  let t2 = new M(e2, { dir: `row`, align: `center`, gap: 8, pad: [2, 6] }), n2 = (n3) => t2.add(new ye(e2, { grow: 1, h: 2 }, (e3, t3, r2, i2) => {
    let a2 = e3.createLinearGradient(0, 0, r2, 0);
    a2.addColorStop(+!!n3, `rgba(242,177,52,0)`), a2.addColorStop(+!n3, O.gold400), e3.fillStyle = a2, e3.fillRect(0, 0, r2, i2);
  }));
  return n2(false), t2.add(new j(e2, {}, { px: S.narrow ? e2.fs(`sm`) : Ie(e2, 16), weight: 800, color: O.gold800 }, b(`ui.thiDau.rw.top8`))), n2(true), t2;
}
export { ut as win };
