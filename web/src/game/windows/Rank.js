// Thiên Kiếp Lục — src/game/windows/Rank.js
import { $ as e, U as t } from "../core/client.kd.js";
import { Tt as n, wt as r } from "../data/nguyenThan.kd.js";
import { an as i, da as a } from "../data/maps.kd.js";
import { n as o, o as s, r as c } from "../data/artIndex.kd.js";
import { _ as l, d as u, v as d, y as f } from "../core/t.kd.js";
import { r as p, t as m } from "../core/session.js";
import { o as h } from "../network/track.kd.js";
import { a as g } from "../screens/gate.kd.js";
import { l as _, y as v } from "../hud/social.kd.js";
import { f as y, p as b } from "../core/windows.kd.js";
import { n as x, t as S } from "../data/names.kd.js";
import { c as C, u as w } from "../data/shared.kd.js";
import { a as T } from "../core/indexClient.kd.js";
import { Hn as E, Qn as D, o as O } from "../network/net.kd.js";
import { t as ee } from "../engine/dpr.js";
import { m as k } from "../hud/faces.kd.js";
import { L as te } from "../core/assets.kd.js";
import { G as ne, Q as A, W as j, Y as M, Z as N, a as P, c as re, et as F, i as I, lt as L, n as R, nt as z, r as B, st as ie, tt as ae, ut as V } from "../ui/node.kd.js";
import { r as H } from "../ui/parts.kd.js";
import { v as oe } from "../ui/layout.kd.js";
import { F as se, I as ce, M as U, N as W, S as le, _ as ue, y as de } from "../ui/pop.kd.js";
import { a as fe, c as pe, i as me, r as he } from "../ui/scroll.kd.js";
import { t as ge } from "../ui/portrait.kd.js";
import { A as _e, B as ve, c as ye, m as be, n as xe, o as Se, t as Ce, v as we } from "../ui/controls.kd.js";
import { At as Te, Dt as G, Et as Ee, G as De, Kt as K, Lt as Oe, R as ke, Tt as Ae, W as je, Yt as Me, Zt as Ne, xt as q } from "../ui/window.kd.js";
import { ui as Pe, yi as Fe } from "../data/item.kd.js";
import { t as Ie } from "../core/art.kd.js";
import { a as Le } from "../ui/tipModel.kd.js";
import { i as Re } from "../ui/mauPick.kd.js";
import { c as ze, f as J, m as Be, p as Ve } from "../engine/char.kd.js";
import { i as He } from "../data/companion.kd.js";
import { t as Ue } from "../core/nav.kd.js";
import { t as We } from "../core/rankBadge.kd.js";
import { t as Y } from "../core/guildEmblem.kd.js";
import { n as Ge } from "../core/rankRow.kd.js";
import { A as Ke, B as qe, D as Je, E as Ye, F as Xe, H as Ze, I as Qe, L as $e, M as et, N as tt, O as nt, P as rt, R as it, T as at, U as ot, V as st, W as ct, b as lt, c as X, d as ut, g as dt, h as ft, j as pt, k as mt, l as ht, m as gt, s as _t, u as vt, v as yt, w as bt, x as xt, z as St } from "../ui/social.kd.js";
import { t as Ct } from "./Character.js";
import { i as wt, n as Z, r as Q, t as Tt } from "../ui/strip.js";
import { t as Et } from "../data/prizes.js";
import { n as Dt } from "../core/pet.js";
function Ot() {
  return e({ group: `grow`, tab: `realm`, sect: p.sect ?? `thaiHu`, cross: false, page: {}, per: 8, per1: 4, gcol: true });
}
var kt = { id: `rank`, title: () => l(`ui.win.rank`), icon: `trophy`, get width() {
  return d.short ? 1120 : 1140;
}, bleed: true, tall: true, phoneFrame: 634, make: Vt }, At = (e2, t2) => (e2.cross || t2 === `xwar`) && Ke(t2, g.on), jt = (e2) => At(e2, e2.tab), Mt = (e2, t2) => _(t2, e2.sect, At(e2, t2)), $ = (e2) => Mt(e2, e2.tab), Nt = 6, Pt = () => s(`art/win-rank`) ? o(`art/win-rank`) : ``, Ft = (e2) => e2 === `guild` && s(`art/win-guild`) ? o(`art/win-guild`) : Pt(), It = () => s(`art/rank-strip-v2`), Lt = `#141a4a`, Rt = `#1a3c78`;
function zt(e2, t2) {
  if (d.short || !s(`art/win-rank`)) return null;
  if (!t2) return { row: { rh: 43.3, av: 40.5, box: 40.5, rk: [36, 39, 31.5], ink: Lt, flat: true, name: Q(e2, 12.5), col: Q(e2, 12.5), sub: Q(e2, 11.5), cols: [136, 110, 148], sectName: true, val: Q(e2, 13.5), vbadge: 22, one: true }, gap: 0, head: { px: Q(e2, 12.5), nameAt: 1, inset: [9, 7, 27] }, card: Q(e2, 13.2), cardName: Q(e2, 17), mine: { h: 37.5, name: Q(e2, 14), sub: Q(e2, 12.5), av: 41 }, pager: Q(e2, 16), pagerSize: 37, A: { n1: Q(e2, 33), s1: Q(e2, 17.5), v1: Q(e2, 17), n2: Q(e2, 20), v2: Q(e2, 12.5), m1: 72, m2: 59, b1: 26, b2: 20 }, topH: [324, 7.5, 150, 10] };
  if (!wt()) return null;
  let n2 = (t3) => Z(e2, t3), r2 = Q(e2, 10);
  // The virtual pitch must contain the two realm lines and the tie label.
  let i2 = Math.ceil(Math.max(n2(40), (r2 * 2.3 + e2.fs(`xs`) * 1.25) / e2.k + n2(6), 56 * ee / e2.k));
  return { row: { rh: i2, av: n2(30.7), box: n2(36), rk: [n2(30), n2(24), n2(18)], ink: Lt, flat: true, name: Q(e2, 11.5), sub: Q(e2, 7.8), dot: true, val: r2, vbadge: n2(16), two: true }, gap: 0, head: { px: Q(e2, 8.6), nameAt: 0.5 }, card: Q(e2, 9), cardName: Q(e2, 8.9), mine: { h: n2(40), name: Q(e2, 11.5), sub: Q(e2, 7.8), col: n2(30), av: n2(30.7) }, pager: Q(e2, 11.5), pagerSize: n2(20), chip: Q(e2, 9.8), A: { n1: Q(e2, 15.3), s1: Q(e2, 10), v1: Q(e2, 13), n2: Q(e2, 12.5), v2: Q(e2, 8.4), m1: n2(40), m2: n2(29), b1: n2(14), b2: n2(12) }, topH: [n2(122), n2(5.8), n2(61), n2(5.8)] };
}
var Bt = (e2, t2) => t2 !== `guild` && (t2 === `xwar` || !At(e2, t2));
function rankSubtabStrip(e2) {
  let t2 = new Ue(e2, { grow: 1, shrink: 1, w: 0 }, { fade: ie(N.sky150, 50, N.sky200), chev: true });
  // The camera must contain the enlarged touch hit area, including pixel rounding.
  d.touch && d.short && (t2.kids[0].lay.minH = Math.ceil(46 * ee / e2.k));
  return t2;
}
function rankGroupStrip(e2, t2, n2, r2) {
  if (!t2 || !d.touch) return new B(e2, { ...n2, dir: `row`, align: t2 ? `start` : `stretch`, gap: r2 });
  let i2 = new Ue(e2, n2, { fade: ie(N.sky150, 50, N.sky200), chev: true });
  Object.assign(i2.row.lay, { gap: r2, align: `start` });
  return i2;
}
function rankListRowHeight(e2, t2) {
  return t2?.row.rh ?? (d.touch && d.short ? Math.ceil(Math.max(56 * ee / e2.k, (e2.fs(`md`) * 2.3 + e2.fs(`xs`) * 1.25 + 8 * ee) / e2.k)) : Ge.bigRh());
}
function rankBindRow(e2, t2, n2, r2, i2) {
  e2.bind(t2, n2, r2);
  if (d.touch && d.short && !r2.mau) {
    e2.plate.lay.minH = i2;
    e2.line && (e2.line.lay.minH = i2, e2.line.tie.parent.lay.gap = 4 * ee / e2.root.k);
  }
}
function rankPodiumHost(e2, t2, n2, r2) {
  let i2 = !n2 && d.touch && d.short ? e2.add(new he(t2, { grow: 1, shrink: 1, h: 0 }, { gutter: false, content: { dir: `col`, align: `stretch` } })).content : e2;
  return i2.add(new qt(t2, n2, r2));
}
function rankFitMine(e2, t2) {
  let n2 = d.touch && d.short && t2 * e2.root.k < 420 * ee;
  Object.assign(e2.who.lay, { dir: n2 ? `col` : `row`, align: n2 ? `stretch` : `center`, gap: n2 ? 1 : d.narrow ? 8 : 16 });
  e2.title.lay.shrink = +n2, e2.sub.lay.grow = +!n2, e2.sub.lay.shrink = n2 ? 1 : 3, e2.sub.style({ align: n2 ? `left` : `center` });
  e2.lay.w = t2;
  for (let r2 = 0; r2 < 2; r2++) e2.measure(), e2.arrange(0, 0, t2, e2.mh);
  e2.measure();
  return e2.mh;
}
function Vt(e2) {
  let r2 = e2.root, c2 = e2.scene.data.get(`rankUi`) ?? Ot(), _2 = (t2) => e2.crash(t2);
  e2.scene.data.set(`rankUi`, c2);
  let x2 = f.h > f.w * 1.05, S2 = d.short && f.w < 740;
  e2.watch(() => {
    let e3 = b.rankTab;
    e3 && t(() => {
      c2.group = Object.keys(Ye).find((t2) => Ye[t2].includes(e3)) ?? c2.group, c2.tab = e3, b.rankTab = null;
    });
  });
  let C2 = () => O(`rank`, tt(c2.tab, c2.sect, jt(c2)));
  e2.watch(() => {
    m.epoch, tt(c2.tab, c2.sect, jt(c2)), t(C2);
  });
  let ee2 = ``;
  e2.watch(() => {
    ee2 = ``;
  }), e2.watch(() => {
    let e3 = $(c2), n2 = v.rank[e3];
    if (!n2 || e3 === ee2) return;
    ee2 = e3;
    let r3 = Qe(c2.tab, c2.sect, jt(c2), n2).pos?.pos;
    t(() => h(`leaderboard_view`, { board_type: e3, current_rank: r3 }));
  });
  let ne2 = e2.body.content.add(new Ct(r2, { dir: `col`, align: `stretch` }, () => d.touch ? e2.bodyMax() : Math.min(680, e2.bodyMax()))), A2 = zt(r2, x2), j2 = (e3, t2, n2) => !A2?.row.cols && Ze(e3) === `realm` && n2 ? Math.max(0, ...t2.map((e4) => an(r2, e4))) : void 0, M2 = ne2.add(new Ut(r2, x2, A2, (e3, t2, n2) => {
    e3 !== c2.per && (c2.per = e3), t2 !== c2.per1 && (c2.per1 = t2), n2 !== c2.gcol && (c2.gcol = n2);
  }));
  if (x2 && !d.short && s(`art/win-rank`)) {
    let e3 = !!A2 && x2, t2 = () => pt().find(([e4]) => e4 === c2.group)?.[1] ?? ``, n2 = () => c2.tab === `sect` ? l(`ui.rank.sect`) : Xe(c2.tab), i2 = () => l(`ui.rank.bannerTitle`, { name: x2 ? n2() : t2() }), a2 = () => x2 ? [[at[c2.tab], $e(c2.tab) ?? ``]] : qe(c2.group).flatMap(([e4, t3]) => {
      let n3 = $e(e4);
      return n3 ? [[at[e4], `${t3} — ${n3}`]] : [];
    }), s2 = It(), u2 = M2.ban = M2.add(new Tt(r2, { url: s2 ? o(`art/rank-strip-v2`) : Pt(), focus: [0.5, 0], ...s2 ? {} : { zoom: e3 ? 1.35 : 1.15 }, title: i2, h: e3 ? 60.6 : 102, r: e3 ? 7 : 12, px: e3 ? 12.5 : 26.5, ls: e3 ? -0.4 : -0.85, padX: e3 ? 8 : 18, padB: e3 ? 2.5 : 11, veil: e3 ? `40,76,130` : `38,66,120`, coin: { d: e3 ? 18.4 : 31, r: e3 ? 3.3 : 11, y: e3 ? 2.5 : 10.5, title: () => x2 ? n2() : t2(), rules: a2 } }));
    u2.lay.abs = { x: 0, y: 0 }, G(u2, () => {
      c2.group, c2.tab, u2.sync();
    }, _2);
  }
  let P2 = (e3) => v.rank[Mt(c2, e3)] ?? [], re2 = (e3) => {
    if (!x2) return [e3 * c2.per, (e3 + 1) * c2.per];
    if (e3 === 0) return [3, 3 + c2.per1];
    let t2 = 3 + c2.per1 + (e3 - 1) * c2.per;
    return [t2, t2 + c2.per];
  }, I2 = (e3) => x2 ? e3 < 3 + c2.per1 ? 0 : 1 + Math.floor((e3 - 3 - c2.per1) / c2.per) : Math.floor(e3 / c2.per), L2 = (e3) => I2(Math.max(0, (v.rank[e3]?.length ?? 0) - 1)) + 1, R2 = (e3) => Math.min(I2(c2.page[e3] ?? 0), L2(e3) - 1), z2 = (e3, t2) => {
    c2.page[e3] = re2(t2)[0];
  }, ae2 = (e3) => {
    e3 !== c2.group && (c2.group = e3, c2.tab = Ye[e3][0]);
  };
  M2.seals.tablist = true;
  for (let [e3, t2] of pt()) {
    let n2 = (M2.seals.row ?? M2.seals).add(x2 ? new sn(r2, e3, t2, e3 === c2.group, () => ae2(e3)) : new Wt(r2, e3, t2, e3 === c2.group, () => ae2(e3), !!A2));
    G(n2, () => {
      n2.select(e3 === c2.group), M2.seals.row && e3 === c2.group && Ee(n2, () => pe(n2, true));
    }, _2);
  }
  Ae(M2.subs, () => `${c2.group}|${c2.tab === `sect`}`, () => {
    if (c2.tab === `sect`) {
      let e4 = n.filter((e5) => a(e5) || e5 === p.sect), t3 = M2.subs.add(new gt(r2, { grow: 1, shrink: 1, w: 0 }, { items: e4, value: c2.sect, mine: p.sect, ...A2?.A && x2 ? { d: Z(r2, 30), step: Z(r2, 44), px: A2.chip } : {} }, (e5) => {
        c2.sect = e5;
      }));
      G(t3, () => {
        t3.value = c2.sect;
      }, _2);
      return;
    }
    let e3 = qe(c2.group);
    if (e3.length <= 1) {
      x2 && M2.ban || M2.subs.add(new U(r2, {}, { px: A2?.chip ?? r2.fs(`md`), weight: 800, color: F.title }, 1.2, 0, st(c2.tab)));
      return;
    }
    let t2 = M2.subs.add(rankSubtabStrip(r2)).row.add(new De(r2, {}, e3.map(([e4, , t3]) => [e4, st(e4), t3.icon]), c2.tab, (e4) => {
      c2.tab = e4;
    }, { size: d.touch ? `md` : `sm`, ...A2?.chip ? { px: A2.chip } : {} }));
    t2.tablist = true, G(t2, () => {
      t2.value = c2.tab;
      let n2 = e3.findIndex(([e4]) => e4 === c2.tab), r3 = t2.kids[n2];
      r3 && Ee(r3, () => pe(r3, true));
    }, _2);
  }, _2), Ae(M2.tail, () => `${c2.tab}|${Ke(c2.tab, g.on)}`, () => {
    if (c2.tab !== `xwar` && Ke(c2.tab, g.on)) {
      let e3 = M2.tail.add(new xe(r2, {}, { text: l(`ui.rank.cross`), icon: `world`, size: `sm`, on: c2.cross }, () => {
        c2.cross = !c2.cross;
      }));
      G(e3, () => e3.set({ on: c2.cross }), _2);
    }
    let t2 = nt[c2.tab];
    if (t2) {
      let n3 = M2.tail.add(new U(r2, {}, { px: r2.fs(`xs`), weight: 700, color: F.warn }, 1.2, 0, ``));
      G(n3, () => {
        let e3 = D(l(`ui.race.closesIn`, { left: E(Math.max(0, t2.closesAt(T.sec) - T.sec)) }));
        n3.text !== e3 && (n3.text = e3);
      }, _2);
      let i2 = c2.tab, a2 = M2.tail.add(new Ce(r2, {}, { size: d.row, variant: `soft`, icon: `present`, text: l(`ui.race.prizesShort`) }, () => Ht(e2, a2, i2)));
    }
    let n2 = $e(c2.tab);
    n2 && !(x2 && M2.ban) && M2.tail.add(new ye(r2, {}, st(c2.tab), [[at[c2.tab], n2]]));
  }, _2);
  let V2 = !!(A2?.A && x2 && M2.ban), ce2 = (V2 ? M2.ban : M2.ago).add(new B(r2, V2 ? { dir: `row`, align: `start`, pad: [Z(r2, 3), 0, 0, 0], h: Z(r2, 40), abs: { r: Z(r2, 32.5), y: 0 } } : { dir: `row`, align: `center`, justify: `center`, gap: 4, pad: [2, 4], ...d.touch ? { minH: _e(r2, 28, 32), minW: _e(r2, 28, 32) } : { minH: 26 } }));
  if (V2 || ce2.add(new H(r2, oe(d.narrow ? 18 : 20), `cycle`)), ce2.onTap(C2, () => ue(e2.scene, fe(ce2), et(v.rank[$(c2)]))), !d.narrow && !d.touch || d.narrow && !d.short) {
    let e3 = ce2.add(new U(r2, {}, V2 ? { ...se(Q(r2, 8.6), `#ffffff`, 3), align: `right` } : { px: A2?.A && !x2 ? Q(r2, 12.5) : r2.fs(X.age), weight: 600, color: F.body }, 1.2, 0, ``)), t2 = [l(`ui.rank.updatedSec`, { n: 88 }), ...[`ui.ago.minutes`, `ui.ago.hours`, `ui.ago.days`].map((e4) => l(`ui.rank.updated`, { time: l(e4, { n: 888 }) }))], n2 = e3.fontCtx();
    e3.lay.w = Math.ceil(Math.max(...t2.map((e4) => n2.measureText(e4).width / r2.k))), G(e3, () => {
      e3.text = et(v.rank[$(c2)]);
    }, _2);
  }
  function W2(t2, n2, r3) {
    if (t2 === `xwar`) {
      let t3 = ct(n2);
      ue(e2.scene, fe(r3), t3[0], t3.slice(1).join(`
`));
      return;
    }
    Bt(c2, t2) && (t2 === `pet` && n2.pet ? Dt(r3, n2.pet, n2.name) : Le(n2.name));
  }
  let le2 = () => !A2?.row.dot, de2 = (e3, t2) => !S2 && le2() && c2.gcol && e3 !== `guild` && e3 !== `xwar` && t2.some((e4) => e4.sub), ve2 = (e3) => le2() && e3 !== `guild` && e3 !== `xwar` && e3 !== `sect`, we2 = (e3) => e3 === `guild` && le2() && !S2;
  Te(M2.list, () => c2.tab, (e3, n2) => {
    let i2 = 0, a2 = { tab: n2, sel: -1, mine: -1, tie: (e4) => it(P2(n2), e4, n2), guild: true, big: true, onTap: (e4, t2, r3) => W2(n2, e4, r3), ...A2 ? { mau: { ...A2.row } } : {} }, o2 = e3.add(new be(r2, { grow: 1 }, { rows: 7, avatar: true, retry: C2 })), s2 = e3.add(new B(r2, { dir: `col`, align: `stretch`, grow: 1 })), u2 = s2.add(new Se(r2, {}, { icon: `trophy`, title: l(n2 === `xwar` ? `ui.rank.xwarEmpty` : `ui.rank.none`), hint: n2 === `xwar` ? l(`ui.rank.xwarEmptyHint`, { battle: l(`ui.xwar.title`) }) : void 0 })), f2 = Je[n2];
    f2 && u2.act.add(new Ce(r2, {}, { size: d.ctl, variant: `primary`, icon: `compass`, text: l(`ui.rank.goEarn`) }, f2));
    let p2 = e3.add(new he(r2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch`, pad: [Nt, 4, 4, 0] } })), h2 = rankListRowHeight(r2, A2), m2 = p2.content.add(new me(r2, {}, { size: h2, gap: A2?.gap ?? Ge.bigGap(), make: (e4) => new ut(e4), bind: (e4, t2, n3) => rankBindRow(e4, t2, i2 + n3, a2, h2) }));
    G(e3, () => {
      let e4 = Mt(c2, n2), l2 = v.rank[e4], u3 = Qe(n2, c2.sect, At(c2, n2), l2 ?? []), d2 = R2(e4), [f3, h2] = re2(d2);
      o2.shown = !l2, s2.shown = !!l2 && !l2.length, p2.shown = !!l2?.length, a2.mine = u3.mine, a2.col = de2(n2, l2 ?? []), a2.scol = ve2(n2), a2.gcols = we2(n2), i2 = f3;
      let g2 = A2?.row.cols && A2.row.val && Ze(n2) === `realm` ? a2.mau : void 0;
      if (g2?.cols && g2.val) {
        let e5 = (l2 ?? []).slice(f3, h2).map((e6) => St(e6.value)), t2 = e5.map((e6) => w(e6)), n3 = g2.cols[2] - (g2.vbadge ?? 18) - 6;
        g2.two = dt(t2, g2.val, n3, r2.k, 0) < 0.8 * g2.val, g2.one = !g2.two, a2.valPx = dt(g2.two ? e5.flatMap((e6, n4) => rn(e6.realm, t2[n4]).split(`
`)) : t2, g2.val, n3, r2.k, g2.two ? 0.7 : 0.8);
      } else a2.valPx = void 0;
      a2.valW = j2(n2, (l2 ?? []).slice(f3, h2), !!(a2.col || a2.scol)), t(() => {
        m2.items = (l2 ?? []).slice(f3, h2), p2.keyed(`${e4}|${d2}`);
      });
    }, _2);
  }, { fail: _2 }), G(M2.head, () => {
    let e3 = $(c2), t2 = v.rank[e3] ?? [], [n2, r3] = re2(R2(e3)), i2 = de2(c2.tab, t2), a2 = ve2(c2.tab);
    M2.head.set(c2.tab, i2, a2, we2(c2.tab), j2(c2.tab, t2.slice(n2, r3), i2 || a2));
  }, _2);
  let K2 = [], Oe2 = ``, Me2 = (e3) => e3 ? `${e3.name}|${e3.emblem}|${e3.bg}|${e3.pet ? te(e3.pet) : ``}|${JSON.stringify(k(e3))}` : ``;
  G(M2.top, () => {
    let e3 = c2.tab, n2 = $(c2), i2 = v.rank[n2], a2 = (!i2 || i2.length > 0) && (!x2 || R2(n2) === 0);
    if (t(() => M2.cards(a2)), !i2) {
      if (Oe2) return;
      Oe2 = `wait`, t(() => M2.top.replace((t2) => {
        if (A2?.A) {
          let n4 = t2.add(new tn(r2, A2.topH));
          K2 = [1, 2, 3].map((t3) => n4.add(new on(r2, null, t3, e3, x2, A2.A, void 0, true)));
          return;
        }
        let n3 = rankPodiumHost(t2, r2, x2, !!A2);
        K2 = [1, 2, 3].map((t3) => n3.add(new en(r2, null, t3, e3, x2, void 0, true, A2)));
      }, _2));
      return;
    }
    let o2 = [i2[0], i2[1], i2[2]], s2 = `${n2}|${o2.map(Me2).join(`#`)}`;
    if (s2 !== Oe2) {
      Oe2 = s2;
      let n3 = Bt(c2, e3);
      t(() => M2.top.replace((t2) => {
        if (A2?.A) {
          let i4 = t2.add(new tn(r2, A2.topH));
          return K2 = [0, 1, 2].map((t3) => {
            let a3 = o2[t3] ?? null;
            return i4.add(new on(r2, a3, t3 + 1, e3, x2, A2.A, a3 && n3 ? (t4) => W2(e3, a3, t4) : void 0));
          }), Promise.all(K2.map((e4) => e4.ready));
        }
        let i3 = rankPodiumHost(t2, r2, x2, !!A2);
        return K2 = (x2 ? [1, 0, 2] : [0, 1, 2]).map((t3) => {
          let a3 = o2[t3] ?? null;
          return i3.add(new en(r2, a3, t3 + 1, e3, x2, a3 && n3 ? (t4) => W2(e3, a3, t4) : void 0, false, A2));
        }), Promise.all(K2.map((e4) => e4.ready));
      }, _2));
    }
    for (let e4 of K2) e4.update(i2[e4.rank - 1]);
  }, _2);
  let Ne2 = M2.pager.add(new je(r2, {}, { page: 1, pages: 1, turn: (e3) => {
    let t2 = $(c2);
    e3 >= 1 && e3 <= L2(t2) && z2(t2, e3 - 1);
  }, text: (e3, t2) => `${u(e3)}/${u(t2)}`, look: `sq`, px: A2?.pager ?? r2.fs(X.pager), ...A2?.pagerSize ? { size: A2.pagerSize } : A2 && !x2 ? { size: 35 } : {} }));
  if (A2?.A && x2) for (let e3 of Ne2.kids) e3 instanceof ke && (e3.tapMin = 44);
  G(M2.pager, () => {
    let e3 = $(c2), t2 = L2(e3);
    Ne2.set(R2(e3) + 1, t2), (S2 || A2?.A && x2) && v.rank[e3] && (M2.pager.shown = t2 > 1);
  }, _2);
  let q2 = M2.mb, Pe2 = q2.value.add(new ht(r2, {}));
  Ae(q2.lead, () => `${c2.tab === `guild`}|${v.guild?.id}|${v.guild?.emblem}`, () => {
    let e3 = d.narrow;
    c2.tab === `guild` ? q2.lead.add(new Y(r2, {}, { id: v.guild?.id, emblem: v.guild?.emblem, size: e3 ? 34 : 40 })) : q2.lead.add(new ge(r2, {}, { name: p.name, sect: p.sect, gender: p.appearance?.gender, realm: p.realm ?? 0, size: A2 ? A2.mine.av : e3 && !d.short ? 40 : e3 ? 32 : 38, ring: `realm` }));
  }, _2), q2.onTap(() => {
    let e3 = $(c2), t2 = v.rank[e3], n2 = t2 && Qe(c2.tab, c2.sect, jt(c2), t2).pos?.pos;
    n2 && z2(e3, I2(n2 - 1));
  }), G(q2, () => {
    let e3 = v.rank[$(c2)];
    if (M2.mine.shown = c2.tab !== `xwar`, q2.value.shown = !!e3, c2.tab === `xwar`) return;
    if (!e3) {
      q2.set({ title: p.name ?? ``, sub: l(`ui.kit.loading`), ok: false });
      return;
    }
    let t2 = Qe(c2.tab, c2.sect, jt(c2), e3), n2 = rt(c2.tab, c2.sect, e3, t2), a2 = !!A2?.A && x2 && c2.tab === `guild` && !v.guild?.name;
    q2.set({ title: a2 ? `` : t2.self ?? n2.title, sub: n2.sub, ok: n2.ok, pos: t2.pos?.pos });
    let o2 = t2.pos?.value ?? (c2.tab === `realm` && p.realm !== void 0 ? i(p.realm, p.layer ?? 1) : void 0);
    q2.value.shown = o2 !== void 0, o2 !== void 0 && Pe2.set(c2.tab, o2, p.dq?.vi ?? 0, c2.tab === `realm` ? `p1` : `big`, A2?.A ? { px: A2.row.val, badge: A2.row.vbadge, one: A2.row.one, two: A2.row.two } : S2 || d.touch && d.short && f.w <= 820 ? { px: r2.fs(`sm`), badge: 14, two: true } : {});
  }, _2), Ae(q2.act, () => `${c2.tab === `guild` && !v.guild?.name}`, () => {
    let e3 = !!A2?.A && x2;
    if (c2.tab === `guild` && !v.guild?.name) {
      let t2 = q2.act.add(new Ce(r2, e3 ? { h: Z(r2, 28) } : {}, { size: e3 ? `sm` : d.row, variant: `soft`, icon: `pagoda`, text: l(`ui.contest.findGuild`) }, () => y(`guild`)));
      e3 && (t2.tapMin = 40);
    }
  }, _2);
}
function Ht(e2, t2, n2) {
  let r2 = nt[n2];
  r2 && ve(e2.scene, fe(t2), { title: () => l(`ui.race.prizes`), icon: `present`, width: 440, place: `side` }, (e3) => {
    Et(e3, { section: true, title: ``, note: l(r2.note), tiers: r2.tiers().map((e4) => ({ title: e4.title, place: e4.place - 1, reward: { tuVi: e4.tuVi } })) });
  });
}
var Ut = class extends B {
  top;
  head;
  seals;
  subs;
  tail;
  ago;
  list;
  mine;
  mb;
  pager;
  tall;
  onFit;
  cardsOn = true;
  M;
  banNode = null;
  banH = 0;
  set ban(e2) {
    this.banNode = e2, this.banH = e2?.lay.h ?? 0;
  }
  get ban() {
    return this.banNode;
  }
  constructor(e2, t2, n2, r2) {
    super(e2, { grow: 1 }), this.tall = t2, this.onFit = r2, this.M = n2;
    let i2 = d.narrow, a2 = { abs: { x: 0, y: 0 } };
    this.top = this.add(new q(e2, { ...a2, dir: `col`, align: `stretch` })), this.head = this.add(new vt(e2, { ...a2 }, n2 ? { row: n2.row, px: n2.head.px, ink: Rt, pip: n2.head.pip, nameAt: n2.head.nameAt, inset: n2.head.inset } : void 0)), this.list = this.add(new B(e2, { ...a2, dir: `col`, align: `stretch` })), this.mine = this.add(new B(e2, { ...a2, dir: `col`, align: `stretch` })), this.mb = this.mine.add(new _t(e2, {}, { mau: true, ...n2 ? { h: n2.mine.h, name: n2.mine.name, sub: n2.mine.sub, col: n2.mine.col } : {} })), this.seals = this.add(rankGroupStrip(e2, t2, { ...a2 }, t2 ? i2 ? 8 : 14 : d.short ? 8 : 12)), this.subs = this.add(new B(e2, { ...a2, dir: `row`, align: `center` })), this.tail = this.add(t2 && i2 ? new Pe(e2, { ...a2 }, 6, 4) : new B(e2, { ...a2, dir: `row`, align: `center`, gap: 6 })), this.ago = this.add(new B(e2, { ...a2, dir: `row`, align: `center` })), this.pager = this.add(new B(e2, { ...a2, dir: `row`, align: `center`, gap: i2 ? 10 : 14 }));
  }
  mauLayout(e2, t2) {
    let n2 = this.M, r2 = this.banNode, i2 = this.tall, a2 = (e3) => Z(this.root, e3), [o2, s2, c2] = n2.topH, l2 = i2 ? 10 : 14, u2 = l2, d2 = e2 - l2, f2 = (e3, t3, n3, r3, i3) => {
      e3.lay.w = r3, e3.lay.h = i3, e3.measure(), e3.arrange(t3, n3, r3 ?? e3.mw, i3 ?? e3.mh);
    };
    this.tail.measure(), this.ago.measure(), this.pager.measure(), this.head.measure();
    let p2 = n2.row.rh + n2.gap, m2 = this.mine.shown, h2 = this.pager.mh;
    if (!i2) {
      f2(this.seals, u2, 6, d2 - u2, 43);
      let e3 = d2 - this.ago.mw - 6 - this.tail.mw, i3 = 76.5;
      f2(this.ago, d2 - this.ago.mw, i3 - this.ago.mh / 2), f2(this.tail, e3, i3 - this.tail.mh / 2), this.subs.lay.w = Math.max(80, e3 - 16 - u2), this.subs.measure(), f2(this.subs, u2, i3 - this.subs.mh / 2, Math.max(80, e3 - 16 - u2)), r2 && (r2.shown = false);
      let a3 = this.cardsOn ? Math.round((d2 - u2) * 0.376) : 0, l3 = d2 - u2 - (a3 ? a3 + 13 : 0), g3 = 149.5;
      f2(this.head, u2, 125 - this.head.mh / 2, l3 - 4);
      let _3 = Math.max(1, Math.floor((t2 - 40 - h2 - 1 - (m2 ? n2.mine.h : 0) - 18 - g3) / p2));
      f2(this.list, u2, 143.5, l3, Nt + _3 * p2 + 4);
      let v3 = g3 + _3 * p2 + 18;
      m2 && (this.mine.lay.w = l3, this.mine.measure(), f2(this.mine, u2, v3, l3, n2.mine.h), v3 += n2.mine.h), v3 += 1, f2(this.pager, u2 + l3 - this.pager.mw, v3), this.cardsOn && f2(this.top, d2 - a3, 106, a3, Math.min(o2 + s2 + c2, Math.max(120, v3 + h2 - 8 - 106))), this.onFit(_3, _3, true);
      return;
    }
    let g2 = l2 - 2;
    this.seals.row ? f2(this.seals, u2, g2, d2 - u2) : (this.seals.measure(), f2(this.seals, (e2 - this.seals.mw) / 2, g2)), g2 += this.seals.mh + a2(4), f2(this.subs, u2, g2, d2 - u2), g2 += this.subs.mh;
    let _2 = this.tail.kids.some((e3) => e3.shown);
    this.tail.shown = _2, _2 && (this.tail.lay.w = d2 - u2, this.tail.measure(), f2(this.tail, u2, g2 + a2(4), d2 - u2), g2 += a2(4) + this.tail.mh), g2 += a2(5);
    let v2 = this.pager.shown, y2 = t2 - a2(v2 ? 6 : 8), b2 = y2 - h2, x2 = (v2 ? b2 - a2(8) : y2) - (m2 ? n2.mine.h : 0), S2 = this.cardsOn ? o2 + s2 + c2 : 0, C2 = r2 ? this.banH : 0, w2 = Math.min(C2, a2(40)), T2 = x2 - a2(5) - g2 - C2 - a2(6.5) - S2 - a2(24.5), E2 = Math.max(1, Math.min(Math.max(5, Math.floor(T2 / p2)), Math.floor((T2 + C2 - w2 + S2 * 0.12) / p2))), D2 = Math.max(w2, C2 + T2 - E2 * p2), O2 = S2 - Math.max(0, E2 * p2 - T2 - (C2 - D2));
    r2 && f2(r2, u2, g2, d2 - u2, D2), g2 += D2 + a2(6.5), this.cardsOn && (f2(this.top, u2, g2, d2 - u2, O2), g2 += O2);
    let ee2 = g2 + a2(13);
    f2(this.head, u2, ee2 - this.head.mh / 2, d2 - u2 - 4), f2(this.list, u2, ee2 + a2(11.5) - Nt, d2 - u2, Nt + E2 * p2), m2 && (this.mine.lay.w = d2 - u2, this.mine.measure(), f2(this.mine, u2, x2, d2 - u2, n2.mine.h)), v2 && f2(this.pager, d2 - this.pager.mw, b2), this.onFit(10, 7, true);
  }
  cards(e2) {
    e2 !== this.cardsOn && (this.cardsOn = e2, this.top.shown = e2, this.root.dirty());
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = d.short, a2 = d.narrow, o2 = this.tall, s2 = i2 ? 8 : a2 ? 10 : 14, c2 = s2, l2 = n2 - s2, u2 = r2 - s2, f2 = rankListRowHeight(this.root, this.M), p2 = (e3, t3, n3, r3, i3) => {
      e3.lay.w = r3, e3.lay.h = i3, e3.measure(), e3.arrange(t3, n3, r3 ?? e3.mw, i3 ?? e3.mh);
    }, m2 = Ge.bigGap(), h2 = (e3) => Math.max(1, Math.floor((e3 - this.head.mh - 2 - Nt - 4 + m2) / (f2 + m2))), g2 = (e3) => this.head.mh + 2 + Nt + 4 + e3 * (f2 + m2) - m2, _2 = (a2 ? Ge.rh() : Ge.bigRh() + 6) + (o2 && a2 ? 12 : 0);
    this.tail.measure(), this.ago.measure(), this.pager.measure(), this.head.measure();
    let v2 = _e(this.root, 28, 32) + 4, y2 = s2 - 2;
    if (this.M?.A && (this.banNode || !this.tall)) {
      this.mauLayout(n2, r2);
      return;
    }
    if (!o2) {
      p2(this.seals, c2, y2, l2 - c2, i2 ? 36 : 48), y2 += this.seals.mh + (i2 ? 6 : 10);
      let e3 = l2 - this.ago.mw - 6 - this.tail.mw;
      this.subs.lay.w = Math.max(80, e3 - 10 - c2), this.subs.measure();
      let t3 = Math.max(v2, this.tail.mh, this.ago.mh, this.subs.mh);
      p2(this.ago, l2 - this.ago.mw, y2 + (t3 - this.ago.mh) / 2), p2(this.tail, e3, y2 + (t3 - this.tail.mh) / 2), p2(this.subs, c2, y2 + (t3 - this.subs.mh) / 2, Math.max(80, e3 - 10 - c2)), y2 += t3 + (i2 ? 4 : 8);
      let n3 = Math.round((l2 - c2) * (i2 ? 0.3 : 0.32)), r3 = i2 ? 12 : 18;
      this.cardsOn && i2 && p2(this.top, l2 - n3, y2, n3, u2 - y2);
      let a3 = (this.cardsOn ? l2 - n3 - r3 : l2) - c2, o3 = u2;
      if (i2) {
        let e4 = this.pager.shown, t4 = e4 ? this.pager.mw : 0, n4 = e4 ? this.pager.mh : 0, r4 = a3 - t4 - (e4 ? 8 : 0), s4 = this.mine.shown && d.touch ? rankFitMine(this.mb, r4) : 0, i3 = Math.max(this.mine.shown ? Math.max(_2, s4) : 0, n4);
        e4 && p2(this.pager, c2 + a3 - t4, u2 - i3 + (i3 - n4) / 2), this.mine.shown && (this.mine.lay.w = r4, this.mine.measure(), p2(this.mine, c2, u2 - i3 + (i3 - this.mine.mh) / 2, r4)), o3 = u2 - i3 - 4;
      } else {
        o3 = u2 - this.pager.mh - 6 - (this.mine.shown ? _2 + 6 : 0);
        let e4 = h2(o3 - y2), t4 = Math.min(o3, y2 + g2(e4));
        p2(this.head, c2, y2, a3 - 4), p2(this.list, c2, y2 + this.head.mh + 2, a3, Math.max(60, t4 - y2 - this.head.mh - 2));
        let r4 = t4 + 6;
        this.mine.shown && (this.mine.lay.w = a3, this.mine.measure(), p2(this.mine, c2, r4, a3), r4 += Math.max(_2, this.mine.mh) + 6), p2(this.pager, c2 + a3 - this.pager.mw, r4), this.cardsOn && p2(this.top, l2 - n3, y2, n3, r4 + this.pager.mh - y2), this.onFit(e4, e4, a3 >= 680);
        return;
      }
      p2(this.head, c2, y2, a3 - 4), p2(this.list, c2, y2 + this.head.mh + 2, a3, Math.max(60, o3 - y2 - this.head.mh - 2));
      let s3 = h2(o3 - y2);
      this.onFit(s3, s3, a3 >= 680);
      return;
    }
    this.seals.row ? p2(this.seals, c2, y2, l2 - c2) : (this.seals.measure(), p2(this.seals, (n2 - this.seals.mw) / 2, y2)), y2 += this.seals.mh + 4, p2(this.subs, c2, y2, l2 - c2), y2 += this.subs.mh + 2;
    let b2 = Math.max(80, l2 - c2 - this.ago.mw - 6);
    this.tail.lay.w = b2, this.tail.measure();
    let x2 = Math.max(this.tail.mh, this.ago.mh);
    p2(this.tail, c2, y2 + (x2 - this.tail.mh) / 2, b2), p2(this.ago, l2 - this.ago.mw, y2 + (x2 - this.ago.mh) / 2), y2 += x2 + 6, this.banNode && (p2(this.banNode, c2, y2, l2 - c2, this.banH), y2 += this.banH + 10);
    let S2 = Math.round(Math.min(240, (l2 - c2) / 3 * (a2 ? 1.45 : 1)));
    this.cardsOn && p2(this.top, c2, y2, l2 - c2, S2);
    let C2 = y2 + (this.cardsOn ? S2 + 8 : 0), w2 = u2 - this.pager.mh - 6 - (this.mine.shown ? _2 + 6 : 0), T2 = h2(w2 - y2), E2 = h2(w2 - y2 - S2 - 8), D2 = Math.min(w2, C2 + g2(this.cardsOn ? E2 : T2));
    p2(this.head, c2, C2, l2 - c2 - 4), p2(this.list, c2, C2 + this.head.mh + 2, l2 - c2, Math.max(60, D2 - C2 - this.head.mh - 2));
    let O2 = D2 + 6;
    this.mine.shown && (this.mine.lay.w = l2 - c2, this.mine.measure(), p2(this.mine, c2, O2, l2 - c2), O2 += Math.max(_2, this.mine.mh) + 6), p2(this.pager, l2 - this.pager.mw, O2), this.onFit(T2, E2, l2 - c2 >= (a2 ? 380 : 680));
  }
}, Wt = class extends B {
  face;
  hov;
  on = false;
  constructor(e2, t2, n2, r2, i2, a2 = false) {
    let c2 = d.short, l2 = c2 ? 28 : a2 ? 37 : 42;
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: c2 ? 6 : 10, grow: 1, w: 0, pad: [0, 8] }), this.face = this.add(new I(e2, { abs: { x: 0, y: 0 } }, ``, null)), this.hov = this.add(new I(e2, { abs: { x: 0, y: 0 } }, `rank-grp-hov`, { r: z.lg, fill: L(N.sky300, 0.22) })), this.hov.shown = false;
    let u2 = s(`rank/seal-${t2}`) ? o(`rank/seal-${t2}`) : ``;
    u2 ? this.add(new P(e2, { w: l2, h: l2 })).src(`kd-modern:ui:rank/seal-${t2}`, u2) : this.add(new H(e2, l2 * 0.8, bt[t2])), this.add(new R(e2, { shrink: 1 }, { px: e2.fs(c2 ? `sm` : X.group), weight: 800, color: F.title }, n2)), this.select(r2, true), this.onTap(i2), Fe(this, (e3) => {
      this.hov.shown = e3 && !this.on;
    });
  }
  select(e2, t2 = false) {
    if (e2 === this.on && !t2) return;
    this.on = e2, e2 && (this.hov.shown = false);
    let n2 = e2 ? ne : j;
    this.face.setSkin(e2 ? `rank-grp-on` : `rank-grp`, M(z.lg, n2));
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of [this.face, this.hov]) e3.lay.w = n2, e3.lay.h = r2, e3.measure();
    super.arrange(e2, t2, n2, r2);
  }
}, Gt = 1.15, Kt = 1.24, qt = class extends B {
  tall;
  mau;
  constructor(e2, t2, n2 = false) {
    super(e2, { grow: 1 }), this.tall = t2, this.mau = n2;
  }
  intrinsic() {
    if (!this.tall && d.touch && d.short) {
      let e2 = this.lay.w ?? this.parent?.lay.w ?? this.w ?? 0, t2 = this.kids.filter((e3) => e3.shown);
      return [e2, 10 + t2.reduce((t3, n2) => t3 + n2.compactHeight(Math.max(1, e2 - 10)), 0) + Math.max(0, t2.length - 1) * 10];
    }
    return super.intrinsic();
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.kids;
    if (!this.tall) {
      if (d.touch && d.short) {
        let e3 = 10;
        for (let t3 of i2) {
          let r3 = t3.compactHeight(n2 - 10);
          t3.lay.w = n2 - 10, t3.lay.h = r3, t3.measure(), t3.arrange(10, e3, n2 - 10, r3), e3 += r3 + 10;
        }
        return;
      }
      let e3 = this.mau ? 8 : 10, t3 = Math.max(40, (r2 - 10 - e3 * 2) / 3.15), a3 = 10;
      i2.forEach((r3, i3) => {
        let o3 = i3 === 0 ? t3 * Gt : t3;
        r3.lay.w = n2 - 10, r3.lay.h = o3, r3.measure(), r3.arrange(10, a3, n2 - 10, o3), a3 += o3 + e3;
      });
      return;
    }
    let a2 = this.mau, o2 = a2 ? Z(this.root, 6.5) : 6, s2 = a2 ? Z(this.root, 6) : 8, c2 = a2 ? 1.2 : Kt, l2 = (n2 - o2 - s2 * 2) / (2 + c2), u2 = o2;
    i2.forEach((e3, t3) => {
      let n3 = t3 === 1 || a2 ? 0 : 10, i3 = t3 === 1 ? l2 * c2 : l2, d2 = r2 - o2 - n3;
      e3.lay.w = i3, e3.lay.h = d2, e3.measure(), e3.arrange(u2, o2 + n3, i3, d2), u2 += i3 + s2;
    });
  }
}, Jt = (e2) => (t2, n2, r2) => {
  let i2 = e2 ? t2.createLinearGradient(0, 0, 0, r2) : t2.createLinearGradient(0, 0, n2, 0);
  i2.addColorStop(0, `rgba(0,0,0,1)`), i2.addColorStop(e2 ? 0.72 : 0.6, `rgba(0,0,0,1)`), i2.addColorStop(1, `rgba(0,0,0,0)`), t2.globalCompositeOperation = `destination-in`, t2.fillStyle = i2, t2.fillRect(0, 0, n2, r2), t2.globalCompositeOperation = `source-over`;
}, Yt = 1500, Xt = 90, Zt = (e2, t2, n2) => {
  e2.save(), e2.globalCompositeOperation = `saturation`, e2.fillStyle = `rgba(128,128,128,0.45)`, e2.fillRect(0, 0, t2, n2), e2.globalCompositeOperation = `source-over`, e2.fillStyle = `rgba(36,44,78,0.2)`, e2.fillRect(0, 0, t2, n2), e2.restore();
}, Qt = (e2, t2) => {
  e2 && !!e2.wash !== t2 && (e2.wash = t2 ? Zt : null, e2.update(`wash|${t2}|${Math.round(e2.w)}x${Math.round(e2.h)}`));
}, $t = (e2, t2, n2) => t2 && !n2 && e2 !== `xwar` && Be() ? Ve(t2.outfit, k(t2).gender) : void 0, en = class extends B {
  rank;
  ready;
  reveal;
  tall;
  row;
  tab;
  lip;
  art = null;
  veil = null;
  figHost;
  fig = null;
  built = ``;
  ceil;
  text = null;
  name = null;
  sub = null;
  subKey = ``;
  cell = null;
  medal = null;
  foot = [0, 0, 0];
  rule = null;
  fitK = ``;
  cellFitWidth = -1;
  M;
  constructor(e2, t2, n2, r2, i2, a2, l2 = false, u2 = null) {
    super(e2, {}), this.rank = n2, this.row = t2, this.tab = r2, this.tall = i2, this.M = u2, this.ready = new Promise((e3) => {
      this.reveal = e3;
    }), this.lip = a2 ? 2.5 : 0, this.figHost = new B(e2, { abs: { x: 0, y: 0 } }), this.ceil = this.add(new B(e2, { abs: { x: 0, y: 0 }, w: 1, h: 4 }));
    let f2 = d.narrow;
    if (!t2 && !l2) {
      let t3 = i2 ? 40 : 56, r3 = s(`rank/medal-${n2}`) ? o(`rank/medal-${n2}`) : ``;
      r3 && (this.medal = this.add(new de(e2, { abs: { x: 0, y: 0 }, w: t3 * 0.87, h: t3 }, r3, { saturate: 0 }))).c.setAlpha(0.5), this.reveal();
      return;
    }
    let p2 = this.add(new I(e2, { abs: { x: 0, y: 0 } }, ``, null)), m2 = i2 && n2 === 1, { lip: h2, ...g2 } = M(z.xl), _2 = m2 ? { border: [2, N.gold400], fill: [[0, `#fff7dc`], [1, `#ffffff`]] } : { border: [1.5, `#d6dfec`] };
    p2.setSkin(`${a2 ? `rank-card-mau` : `rank-card-flat-mau`}${m2 ? `-g` : ``}`, a2 ? { ...M(z.xl), ..._2 } : { ...g2, ..._2 });
    let v2 = this.add(new I(e2, { abs: { x: 0, y: 0 } }, `rank-card-hov`, { r: z.xl, fill: L(N.sky300, 0.16) }));
    if (v2.shown = false, t2) {
      let r3 = this.tab !== `guild` && this.tab !== `xwar` && this.tab !== `pet` ? c(t2.bg, t2.sect) : ``, a3 = this.tab === `pet` && s(He()) ? o(He()) : r3 || Ft(this.tab);
      a3 && (this.art = this.add(new de(e2, { abs: { x: 0, y: 0 } }, a3, { r: z.xl, focus: [r3 ? 0.5 : [0.2, 0.5, 0.8][n2 - 1], 0.45], overlay: Jt(i2) }))), this.veil = this.add(new le(e2, { abs: { x: 0, y: 0 } }, (e3, t3) => {
        let [n3, r4, i3] = this.foot.map((e4) => e4 * t3);
        if (i3 <= 0) return;
        e3.save(), e3.translate(n3, r4), e3.scale(1, 0.26);
        let a4 = e3.createRadialGradient(0, 0, 0, 0, 0, i3);
        a4.addColorStop(0, `rgba(255,248,226,0.9)`), a4.addColorStop(1, `rgba(255,248,226,0)`), e3.fillStyle = a4, e3.beginPath(), e3.arc(0, 0, i3, 0, Math.PI * 2), e3.fill(), e3.restore();
      })), this.add(this.figHost);
      let l3 = this.text = this.add(new B(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch`, gap: i2 ? 2 : 4 }));
      this.name = l3.add(new U(e2, {}, { px: u2?.cardName ?? e2.fs(i2 ? X.cardTall : X.card), weight: 800, color: F.title, ...i2 ? { align: `center` } : {} }, 1.15, i2 ? 1 : 2, ``)), this.sub = l3.add(new B(e2, { dir: `col`, align: i2 ? `center` : `start`, gap: 2 })), !i2 && !u2 && (this.rule = this.add(new le(e2, { abs: { x: 0, y: 0 }, h: 2 }, (e3, t3, n3) => {
        e3.fillStyle = `rgba(154,172,207,0.55)`;
        for (let r4 = t3; r4 < n3 - t3; r4 += 5 * t3) e3.beginPath(), e3.arc(r4, t3, 0.7 * t3, 0, Math.PI * 2), e3.fill();
      }))), this.cell = this.add(new ht(e2, { abs: { x: 0, y: 0 } })), this.update(t2), setTimeout(() => this.reveal(), Yt);
    } else this.reveal();
    this.medal = this.add(new We(e2, { abs: { x: 0, y: 0 } }, i2 ? f2 ? 36 : 40 : 44, n2, void 0, { shadow: true })), a2 && (this.onTap(() => a2(this)), Fe(this, (e3) => {
      v2.shown = e3;
    }));
  }
  update(e2) {
    if (!e2 || !this.name || !this.sub || !this.cell) return;
    this.row = e2;
    let t2 = this.root, n2 = this.tab, i2 = n2 === `xwar`, a2 = d.narrow, o2 = this.tall, s2 = i2 ? ct(e2)[0] : n2 === `pet` && e2.pet ? S.petName(e2.pet) : e2.name;
    this.name.text !== s2 && (this.name.text = s2);
    let c2 = !i2 && n2 !== `guild` && e2.sect ? r[e2.sect]?.colors.accent : void 0;
    this.name.style({ color: this.M ? Lt : c2 ? ie(c2, 28, F.title) : F.title });
    let l2 = `${n2}|${e2.sect}|${e2.sub}|${e2.emblem}|${e2.members}|${e2.fine}|${e2.name}|${e2.srv}`;
    if (l2 !== this.subKey) {
      this.subKey = l2, this.sub.clear();
      let r2 = { px: this.M?.card ?? t2.fs(X.cardSub), weight: 600, color: F.body, ...o2 ? { align: `center` } : {} }, s3 = () => this.sub.add(new B(t2, { dir: `row`, align: `center`, gap: 4 }));
      if (i2) for (let n3 of ct(e2).slice(2, o2 ? 3 : 5)) this.sub.add(new R(t2, {}, { ...r2, px: t2.fs(`xs`) }, n3));
      else if (n2 === `guild`) this.sub.add(new U(t2, {}, r2, 1.2, 2, yt(e2.sub, e2.members ?? 0)));
      else if (n2 === `pet`) this.sub.add(new U(t2, {}, r2, 1.2, o2 ? 1 : 2, e2.name));
      else if (n2 === `love`) {
        if (e2.sub) {
          let n3 = s3();
          n3.add(new H(t2, oe(14), `hearts`)), n3.add(new U(t2, { shrink: 1 }, { ...r2, color: N.pink600 }, 1.15, 2, e2.sub));
        }
      } else if (n2 === `sect`) {
        if (e2.sub) {
          let n3 = s3();
          e2.emblem && n3.add(new Y(t2, {}, { emblem: e2.emblem, size: 16 })), n3.add(new U(t2, { shrink: 1 }, r2, 1.15, 2, e2.sub));
        }
      } else if (e2.sect) {
        let n3 = s3(), i3 = mt(e2.sect), c3 = o2 && a2 ? 14 : o2 ? 16 : 20;
        i3 && n3.add(new P(t2, { w: c3, h: c3, shrink: 0 })).src(`kd-modern:ui:crest-${e2.sect}`, i3), n3.add(new U(t2, { shrink: 1 }, r2, 1.15, 2, S.sect(e2.sect)));
      }
    }
    this.cell.set(n2, e2.value, e2.dq ?? 0, o2 ? `row` : `big`), this.root.dirty();
  }
  fitCell(e2) {
    let t2 = Math.round(e2);
    if (t2 !== this.cellFitWidth) {
      this.cellFitWidth = t2;
      // A provisional narrow measure must not pin the native realm wrap.
      for (let e3 of this.cell.kids) e3.split && e3.tx instanceof U && (e3.tx.setWrap(0), e3.fk = ``);
    }
    this.cell.fitTo(e2), this.cell.measure();
  }
  compactText(e2) {
    let t2 = Math.round(e2 * 0.28), n2 = Math.max(1, e2 - t2 - 6 * ee / this.root.k);
    this.name.max !== 0 && (this.name.max = 0, this.name.setWrap(0)), this.name.setWrap(n2);
    for (let e3 of this.sub.kids) {
      if (e3 instanceof U) e3.setWrap(n2);
      else {
        let t3 = e3.kids.slice(0, -1).reduce((t4, n3) => t4 + (n3.lay.w ?? n3.mw) + (e3.lay.gap ?? 4), 0), r2 = e3.kids.at(-1);
        r2 instanceof U && r2.setWrap(Math.max(30, n2 - t3));
      }
    }
    this.text.lay.w = n2, this.text.measure(), this.fitCell(n2);
    let r2 = Math.max(0.75, Math.min(1, n2 / Math.max(1, this.cell.mw))), i2 = Math.min(this.cell.mw, n2 / r2);
    return { x: t2, w: n2, scale: r2, cellW: i2, cellH: this.cell.mh * r2 };
  }
  compactHeight(e2) {
    if (!this.text) return 56 * ee / this.root.k;
    let t2 = this.compactText(e2);
    return Math.ceil(this.text.mh + t2.cellH + 17 * ee / this.root.k);
  }
  arrange(e2, t2, n2, r2) {
    if (n2 <= 0 || r2 <= 0) return;
    super.arrange(e2, t2, n2, r2);
    let i2 = this.tall, a2 = this.row;
    if (!this.text) {
      for (let e4 of this.kids) e4 instanceof I && (e4.lay.w = n2, e4.lay.h = r2, e4.measure(), e4.arrange(0, 0, n2, r2));
      let e3 = this.medal;
      if (e3 && !(e3 instanceof We)) e3.measure(), e3.arrange((n2 - e3.mw) / 2, (r2 - e3.mh) / 2, e3.mw, e3.mh);
      else if (e3) {
        e3.measure();
        let t3 = i2 ? -6 : -8;
        e3.arrange(t3, t3, e3.mw, e3.mh);
      }
      return;
    }
    let s2 = r2 - this.lip, c2 = !i2 && d.short, l2 = c2 && n2 * this.root.k < (d.touch ? 230 : 175) * ee, u2 = l2 ? d.touch ? 0.28 : 0.32 : 0.48;
    for (let e3 of this.kids) e3 instanceof I && (e3.lay.w = n2, e3.lay.h = r2, e3.measure(), e3.arrange(0, 0, n2, r2));
    let f2 = i2 ? n2 : Math.round(n2 * u2), m2 = i2 ? Math.round(r2 * 0.6) : s2;
    this.art && (this.art.lay.w = f2, this.art.lay.h = m2, this.art.measure(), this.art.arrange(0, 0, f2, m2));
    let h2 = i2 ? n2 / 2 : f2 / 2, g2 = i2 ? r2 * 0.56 : s2 - 10, _2 = i2 ? g2 - 4 : g2 - 6, v2 = i2 ? n2 - 8 : f2, y2 = this.tab === `guild` || this.tab === `xwar`, b2 = this.tab === `pet` && !!a2?.pet, x2 = Math.floor(214 / Math.max(1, this.root.k)), S2 = y2 ? Math.round(Math.max(28, Math.min(_2 * 0.8, v2 * 0.7))) : b2 ? Math.round(Math.min(_2, v2 * 0.9)) : Math.min(x2, Ne(v2, _2 * 1.25, 320, Me(k(a2)))), C2 = Math.round(Math.min(s2 * 0.98, S2 * 1.3)), w2 = C2 >= Xt ? $t(this.tab, a2, y2 || b2) : void 0;
    Qt(this.art, !!w2);
    let T2 = `${S2}|${w2 ?? ``}`;
    if (a2 && T2 !== this.built) {
      this.built = T2, this.fig && this.figHost.remove(this.fig);
      let e3 = this.root;
      this.fig = w2 ? new J(e3, { abs: { x: 0, y: 0 } }, w2, C2, k(a2), { mine: a2.name === p.name, frame: () => [this, 0, 0, this.w, this.h - this.lip], ceil: () => this.ceil }) : this.tab === `xwar` ? new H(e3, S2, `world`) : this.tab === `guild` ? new Y(e3, { abs: { x: 0, y: 0 } }, { id: 0, emblem: a2.emblem, size: S2, shadows: [[4, 8, `rgba(20,30,60,0.5)`]] }) : b2 ? new Ie(e3, { abs: { x: 0, y: 0 }, w: S2, h: S2 }, o(te(a2.pet)), { shadows: [[6, 6, V(0.3)]], pos: [0.5, 1] }) : new K(e3, { abs: { x: 0, y: 0 } }, k(a2), S2, 0, void 0, { mine: a2.name === p.name, frame: () => [this, 0, 0, this.w, this.h - this.lip], ceil: () => this.ceil }), this.figHost.add(this.fig);
      let t3 = this.fig, n3 = t3 instanceof K ? t3.ready : t3 instanceof Y ? t3.art?.loaded : t3 instanceof Ie || t3 instanceof J ? t3.loaded : void 0;
      Promise.resolve(n3).then(() => {
        this.c.active && this.fig === t3 && this.reveal();
      }, () => this.reveal());
    }
    let E2 = this.fig;
    if (E2) {
      E2.measure();
      let e3 = h2 - E2.mw / 2, t3 = E2 instanceof J ? Math.max(0, s2 - E2.mh) : y2 || b2 ? Math.max(4, g2 - E2.mh) : g2 - S2 * 1.02;
      E2.arrange(e3, t3, E2.mw, E2.mh);
      let r3 = this.tab === `xwar` ? [0, 0, 0] : [h2, y2 || b2 ? t3 + E2.mh * 0.96 : g2, Math.max(E2.mw * 0.5, 24)];
      this.veil && (this.veil.lay.w = n2, this.veil.lay.h = s2, this.veil.measure(), this.veil.arrange(0, 0, n2, s2), r3.some((e4, t4) => Math.abs(e4 - this.foot[t4]) > 0.5) && (this.foot = r3, this.veil.update(r3.map(Math.round).join(`|`))));
    }
    if (!i2 && d.touch && d.short) {
      let e3 = this.compactText(n2), t3 = 6 * ee / this.root.k;
      this.text.arrange(e3.x, t3, e3.w, this.text.mh), this.cell.c.setScale(e3.scale), this.cell.arrange(e3.x + (e3.w - e3.cellW * e3.scale) / 2, t3 + this.text.mh + 5 * ee / this.root.k, e3.cellW, this.cell.mh);
      this.medal && (this.medal.measure(), this.medal.arrange(-8, -8, this.medal.mw, this.medal.mh));
      return;
    }
    let D2 = this.text, O2 = this.cell, ne2 = i2 ? this.M ? Z(this.root, 3) : 8 : c2 ? 8 : 14, A2 = i2 ? ne2 : l2 ? f2 : Math.round(n2 * (c2 ? 0.44 : 0.5)), j2 = n2 - A2 - ne2;
    this.name.max !== (i2 ? 1 : 2) && (this.name.max = i2 ? 1 : 2, this.name.setWrap(0));
    this.name.setWrap(i2 ? 0 : j2);
    let M2 = `${this.name.text}|${Math.round(j2)}`;
    i2 && this.M && M2 !== this.fitK && (this.fitK = M2, this.name.style({ px: this.M.cardName }), W(this.name, this.M.cardName, j2, 0.85));
    for (let e3 of this.sub.kids) {
      if (e3 instanceof U) {
        e3.setWrap(j2);
        continue;
      }
      let t3 = e3.kids.slice(0, -1).reduce((t4, n4) => t4 + (n4.lay.w ?? n4.mw) + (e3.lay.gap ?? 4), 0), n3 = e3.kids.at(-1);
      n3 instanceof U && n3.setWrap(Math.max(30, j2 - t3));
    }
    D2.lay.w = j2, D2.measure(), this.fitCell(j2);
    let N2 = Math.max(0.75, Math.min(1, j2 / Math.max(1, O2.mw))), P2 = Math.min(O2.mw, j2 / N2), re2 = P2 * N2, F2 = O2.mh * N2;
    if (O2.c.setScale(N2), i2) {
      let e3 = s2 - 8 - F2;
      O2.arrange((n2 - re2) / 2, e3, P2, O2.mh), D2.arrange(A2, e3 - 2 - D2.mh, j2, D2.mh);
    } else {
      let e3 = c2 ? 6 : 14, t3 = c2 ? 4 : 8;
      D2.arrange(A2, e3, j2, D2.mh);
      let n3 = Math.min(e3 + D2.mh + t3, s2 - (c2 ? 8 : 12) - F2 - t3), r3 = n3 + t3;
      this.rule && (this.rule.lay.w = j2, this.rule.measure(), this.rule.arrange(A2, n3, j2, 2)), O2.arrange(A2 + (j2 - re2) / 2, Math.max(r3, r3 + (s2 - 10 - r3 - F2) / 2), P2, O2.mh);
    }
    let L2 = this.medal;
    if (L2) {
      L2.measure();
      let e3 = i2 ? -6 : -8;
      L2.arrange(e3, e3, L2.mw, L2.mh);
    }
  }
}, tn = class extends B {
  hs;
  constructor(e2, t2) {
    super(e2, { grow: 1 }), this.hs = t2;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let [i2, a2, o2, s2] = this.hs, c2 = Math.min(1, r2 / (i2 + a2 + o2)), l2 = (n2 - s2) / 2, u2 = [[0, 0, n2, i2 * c2], [0, (i2 + a2) * c2, l2, o2 * c2], [l2 + s2, (i2 + a2) * c2, l2, o2 * c2]];
    this.kids.forEach((e3, t3) => {
      let [n3, r3, i3, a3] = u2[t3];
      e3.lay.w = i3, e3.lay.h = a3, e3.measure(), e3.arrange(n3, r3, i3, a3);
    });
  }
}, nn = `#ffd451`;
function rn(e2, t2) {
  let n2 = x(S.realm(C(e2))), r2 = t2.startsWith(n2) ? t2.slice(n2.length).replace(/^[\s·]+/, ``) : ``;
  return r2 ? `${n2}
${r2}` : t2;
}
function an(e2, t2) {
  let n2 = St(t2.value), r2 = (t3, n3) => `${n3} ${re(t3) / e2.k}px ${A}`, i2 = 22 + Math.max(...rn(n2.realm, w(n2)).split(`
`).map((t3) => ce(r2(e2.fs(`md`), 700), t3))) + 1;
  return t2.dq ? i2 + 4 + ce(r2(e2.fs(`xs`), 500), l(`ui.dq.viN`, { n: t2.dq })) : i2;
}
var on = class extends B {
  rank;
  ready;
  reveal;
  big;
  tall;
  row;
  tab;
  A;
  face;
  art = null;
  figHost;
  fig = null;
  built = ``;
  text = null;
  name = null;
  sub = null;
  val = null;
  key = ``;
  medal = null;
  fk = ``;
  vl = null;
  vr = 0;
  vt = ``;
  constructor(e2, t2, n2, r2, i2, a2, l2, u2 = false) {
    super(e2, {}), this.rank = n2, this.row = t2, this.tab = r2, this.tall = i2, this.big = n2 === 1, this.A = a2, this.ready = new Promise((e3) => {
      this.reveal = e3;
    });
    let d2 = i2 ? Z(e2, 7) : 12, { lip: f2, ...p2 } = M(d2);
    if (this.face = this.add(new I(e2, { abs: { x: 0, y: 0 } }, `rank-a-card-${Math.round(d2)}`, { ...p2, border: [1.5, `#d6dfec`] })), this.figHost = new B(e2, { abs: { x: 0, y: 0 } }), !t2) {
      if (u2) this.medal = this.add(new We(e2, { abs: { x: 0, y: 0 } }, this.big ? a2.m1 : a2.m2, n2, void 0, { shadow: true }));
      else {
        let t3 = i2 ? Z(e2, 30) : 56, r3 = s(`rank/medal-${n2}`) ? o(`rank/medal-${n2}`) : ``;
        r3 && (this.medal = this.add(new de(e2, { abs: { x: 0, y: 0 }, w: t3 * 0.87, h: t3 }, r3, { saturate: 0 }))).c.setAlpha(0.5);
      }
      this.reveal();
      return;
    }
    let m2 = this.add(new I(e2, { abs: { x: 0, y: 0 } }, `rank-a-hov-${Math.round(d2)}`, { r: d2, fill: L(N.sky300, 0.16) }));
    m2.shown = false;
    let h2 = r2 !== `guild` && r2 !== `xwar` && r2 !== `pet` ? c(t2.bg, t2.sect) : ``, g2 = !i2 && this.big ? s(`art/rank-top1-tam-d`) ? o(`art/rank-top1-tam-d`) : It() ? o(`art/rank-strip-v2`) : `` : ``, _2 = g2 || (r2 === `pet` && s(He()) ? o(He()) : h2 || Ft(r2)), v2 = !i2 && !this.big;
    _2 && (this.art = this.add(new de(e2, { abs: { x: 0, y: 0 } }, _2, { r: d2, focus: g2 ? [0.5, 0.35] : [h2 ? 0.5 : [0.2, 0.5, 0.8][n2 - 1], 0.45], ...v2 ? { overlay: Jt(true) } : {} }))), this.add(this.figHost);
    let y2 = this.text = this.add(new B(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: v2 ? `center` : `start`, gap: i2 ? Z(e2, 2.5) : 2 })), b2 = v2, x2 = this.big, S2 = b2 ? { px: a2.n2, weight: 800, color: Lt, align: `center` } : x2 ? se(a2.n1, `#ffffff`, i2 ? 3 : 4) : { px: a2.n2, weight: 800, color: Lt, halo: `#ffffff`, stroke: 3 };
    this.name = y2.add(new U(e2, {}, { ...S2, weight: 800 }, 1.12, x2 || i2 ? 2 : 1, ``)), this.sub = y2.add(new B(e2, { dir: `row`, align: `center`, gap: i2 ? Z(e2, 3) : 6 })), this.sub.shown = x2, this.val = y2.add(new B(e2, { dir: `row`, align: `center`, gap: i2 ? Z(e2, 3) : 6 })), this.update(t2), setTimeout(() => this.reveal(), Yt), this.medal = this.add(new We(e2, { abs: { x: 0, y: 0 } }, x2 ? a2.m1 : a2.m2, n2, void 0, { shadow: true })), l2 && (this.onTap(() => l2(this)), Fe(this, (e3) => {
      m2.shown = e3;
    }));
  }
  update(e2) {
    if (!e2 || !this.name || !this.sub || !this.val) return;
    this.row = e2;
    let t2 = this.root, n2 = this.tab, r2 = n2 === `xwar`, i2 = this.A, a2 = this.tall, o2 = this.big, s2 = !a2 && !o2, c2 = r2 ? ct(e2)[0] : n2 === `pet` && e2.pet ? S.petName(e2.pet) : e2.name;
    this.name.text !== c2 && (this.name.text = c2);
    let l2 = `${n2}|${e2.sect}|${e2.sub}|${e2.emblem}|${e2.members}|${e2.name}|${e2.srv}|${e2.value}|${e2.dq}`;
    if (l2 === this.key) return;
    if (this.key = l2, this.fk = ``, this.sub.clear(), o2) {
      let o3 = se(i2.s1, `#ffffff`, a2 ? 3 : 3.5), s3 = i2.b1;
      if (r2) this.sub.add(new R(t2, { shrink: 1 }, o3, ct(e2)[2] ?? ``));
      else if (n2 === `guild`) this.sub.add(new R(t2, { shrink: 1 }, o3, yt(e2.sub, e2.members ?? 0)));
      else if (n2 === `pet`) this.sub.add(new R(t2, { shrink: 1 }, o3, e2.name));
      else if (n2 === `love`) e2.sub && (this.sub.add(new H(t2, s3, `hearts`)), this.sub.add(new R(t2, { shrink: 1 }, o3, e2.sub)));
      else if (n2 === `sect`) e2.sub && (e2.emblem && this.sub.add(new Y(t2, {}, { emblem: e2.emblem, size: s3 })), this.sub.add(new R(t2, { shrink: 1 }, o3, e2.sub)));
      else if (e2.sect) {
        let n3 = mt(e2.sect);
        n3 && this.sub.add(new P(t2, { w: s3, h: s3 })).src(`kd-modern:ui:crest-${e2.sect}`, n3), this.sub.add(new R(t2, { shrink: 1 }, o3, S.sect(e2.sect)));
      }
    }
    this.val.clear();
    let u2 = Ze(n2), d2 = o2 ? i2.v1 : i2.v2, f2 = o2 ? i2.b1 : i2.b2, p2 = (e3) => o2 ? se(d2, nn, a2 ? 3 : 3.5) : s2 ? { px: d2, weight: 800, color: e3 } : { px: d2, weight: 800, color: e3, halo: `#ffffff`, stroke: 3 };
    if (this.vl = null, u2 === `realm`) {
      let n3 = St(e2.value), r3 = w(n3);
      this.val.add(new ze(t2, {}, n3.realm, f2)), this.vr = n3.realm, this.vt = a2 && !o2 ? rn(n3.realm, r3) : r3, this.vl = this.val.add(new U(t2, {}, { ...p2(xt(n3.realm)), weight: 800 }, 1.12, 0, this.vt));
    } else u2 === `power` ? this.val.add(lt(t2, {}, e2.value, o2 ? `md` : `sm`)) : (this.val.add(new Oe(t2, at[n2], f2)), this.val.add(new U(t2, {}, { ...p2(F.title), weight: 800 }, 1.12, 0, ot(n2, e2.value))));
    this.root.dirty();
  }
  arrange(e2, t2, n2, r2) {
    if (n2 <= 0 || r2 <= 0) return;
    super.arrange(e2, t2, n2, r2);
    let i2 = this.tall, a2 = this.big, s2 = this.row, c2 = (e3) => Z(this.root, e3);
    this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure(), this.face.arrange(0, 0, n2, r2);
    for (let e3 of this.kids) e3 instanceof I && e3 !== this.face && (e3.lay.w = n2, e3.lay.h = r2, e3.measure(), e3.arrange(0, 0, n2, r2));
    let l2 = this.medal;
    if (!this.text) {
      l2 && !(l2 instanceof We) ? (l2.measure(), l2.arrange((n2 - l2.mw) / 2, (r2 - l2.mh) / 2, l2.mw, l2.mh)) : l2 && (l2.measure(), l2.arrange(c2(3), c2(3), l2.mw, l2.mh));
      return;
    }
    let u2 = !i2 && !a2 ? Math.round(r2 * 0.75) : r2;
    this.art && (this.art.lay.w = n2, this.art.lay.h = u2, this.art.measure(), this.art.arrange(0, 0, n2, u2));
    let d2 = i2 ? (a2 ? 0.26 : 0.3) * n2 : (a2 ? 0.56 : 0.5) * n2, f2 = i2 ? (a2 ? 1.45 : 1.75) * r2 : (a2 ? 0.82 : 0.66) * r2, m2 = i2 ? (a2 ? 1.5 : 1.8) * r2 : (a2 ? 0.62 : 0.56) * r2, h2 = this.tab === `guild` || this.tab === `xwar`, g2 = this.tab === `pet` && !!s2?.pet, _2 = Math.floor((a2 ? 321 : 214) / Math.max(1, this.root.k)), v2 = h2 || g2 ? Math.round(Math.min(r2 * 0.62, n2 * 0.42)) : Math.min(_2, Math.round(m2)), y2 = Math.round(i2 ? r2 * 0.98 : Math.min(r2 * 0.98, v2 * 1.3)), b2 = y2 >= Xt ? $t(this.tab, s2, h2 || g2) : void 0;
    if (Qt(this.art, !!b2), s2 && `${v2}|${b2 ?? ``}` !== this.built) {
      this.built = `${v2}|${b2 ?? ``}`, this.fig && this.figHost.remove(this.fig);
      let e3 = this.root;
      this.fig = b2 ? new J(e3, { abs: { x: 0, y: 0 } }, b2, y2, k(s2), { mine: s2.name === p.name, frame: () => [this, 0, 0, this.w, this.h], noBig: true }) : this.tab === `xwar` ? new H(e3, v2, `world`) : this.tab === `guild` ? new Y(e3, { abs: { x: 0, y: 0 } }, { id: 0, emblem: s2.emblem, size: v2, shadows: [[4, 8, `rgba(20,30,60,0.5)`]] }) : g2 ? new Ie(e3, { abs: { x: 0, y: 0 }, w: v2, h: v2 }, o(te(s2.pet)), { shadows: [[6, 6, V(0.3)]], pos: [0.5, 1] }) : new K(e3, { abs: { x: 0, y: 0 } }, k(s2), v2, 0, void 0, { mine: s2.name === p.name, frame: () => [this, 0, 0, this.w, this.h], liveOnly: i2, noBig: true }), this.figHost.add(this.fig);
      let t3 = this.fig, n3 = t3 instanceof K ? t3.ready : t3 instanceof Y ? t3.art?.loaded : t3 instanceof Ie || t3 instanceof J ? t3.loaded : void 0;
      Promise.resolve(n3).then(() => {
        this.c.active && this.fig === t3 && this.reveal();
      }, () => this.reveal());
    }
    let x2 = this.fig;
    if (x2) {
      x2.measure();
      let e3 = i2 ? Math.min(f2, r2 * 0.04 + v2 * 0.95) : f2, t3 = x2 instanceof J ? i2 ? r2 - x2.mh : Math.min(r2 - x2.mh, f2 + r2 * 0.04 - x2.mh) : h2 || g2 ? Math.max(c2(4), Math.min(r2 * 0.8, f2) - x2.mh) : e3 - v2 * 1.02;
      x2.arrange((x2 instanceof J && a2 && !i2 ? 0.7 * n2 : d2) - x2.mw / 2, t3, x2.mw, x2.mh);
    }
    let S2 = this.text, C2 = i2 ? (a2 ? 0.45 : 0.53) * n2 : a2 ? 41 : c2(6), w2 = i2 ? n2 - C2 - c2(6) : a2 ? n2 * 0.55 : n2 - 12, T2 = `${this.name.text}|${Math.round(w2)}|${Math.round(n2)}`;
    if (T2 !== this.fk) {
      this.fk = T2, this.name.setWrap(a2 && i2 ? n2 * 0.42 : 0), a2 && !i2 && we(this.name, w2), a2 || W(this.name, this.A.n2, w2, 0.75), !a2 && i2 && this.name.boxW / this.name.k > w2 + 0.5 && we(this.name, w2);
      for (let e4 of this.sub.kids) e4 instanceof R && ft(e4, this.A.s1, w2 - c2(30), 0.75);
      let e3 = this.vl;
      if (e3) {
        let t3 = a2 ? this.A.v1 : this.A.v2, r3 = (a2 && !i2 ? n2 - C2 - 14 : w2) - (a2 ? this.A.b1 : this.A.b2) - (i2 ? c2(3) : 6);
        e3.setWrap(0), e3.text = this.vt, W(e3, t3, r3, 0.8), e3.boxW / e3.k > r3 + 0.5 && (e3.text = rn(this.vr, this.vt), W(e3, t3, r3, 0.7)), e3.boxW / e3.k > r3 + 0.5 && (e3.text = e3.text.replace(/ /g, ` `), e3.setWrap(r3));
      }
    }
    S2.lay.w = void 0, S2.measure();
    let E2 = S2.mh, D2 = Math.min(w2, S2.mw);
    !i2 && a2 ? S2.arrange(C2, r2 - 13 - E2, D2, E2) : i2 ? S2.arrange(C2, (r2 - E2) / 2, D2, E2) : S2.arrange((n2 - Math.min(n2 - 8, S2.mw)) / 2, r2 * 0.8 - E2 / 2 + 2, Math.min(n2 - 8, S2.mw), E2), l2 && (l2.measure(), l2.arrange(i2 ? c2(3) : 4, i2 ? c2(2) : 4, l2.mw, l2.mh));
  }
}, sn = class extends B {
  on;
  glow;
  text;
  pic;
  plate;
  ink(e2) {
    return { px: this.root.fs(d.short ? `xs` : X.seal), weight: 800, color: e2 ? N.gold900 : F.title };
  }
  select(e2) {
    e2 !== this.on && (this.on = e2, this.glow.update(String(e2)), this.pic.c.setAlpha(e2 ? 1 : 0.88), this.text.style(this.ink(e2)), e2 ? this.plate.setSkin(...Re(true)) : this.plate.setSkin(``, null));
  }
  constructor(e2, t2, n2, r2, i2) {
    let a2 = d.short ? 30 : d.narrow ? 46 : 50, c2 = s(`rank/seal-${t2}`) ? o(`rank/seal-${t2}`) : ``;
    super(e2, { dir: `col`, align: `center`, gap: 1 }), this.on = r2;
    let l2 = this.add(new B(e2, { w: a2 + 12, h: a2 + 12 }));
    if (this.glow = l2.add(new le(e2, { abs: { x: 0, y: 0 }, w: a2 + 12, h: a2 + 12 }, (e3, t3, n3) => {
      let r3 = n3 / 2, i3 = a2 / 2 * t3, o2 = (t4, n4 = 0) => {
        e3.beginPath(), e3.arc(r3, r3 + n4, t4, 0, Math.PI * 2);
      };
      if (this.on) {
        e3.fillStyle = ae, o2(i3 + 5.5 * t3), e3.fill();
        let n4 = e3.createLinearGradient(0, r3 - i3, 0, r3 + i3);
        n4.addColorStop(0, N.gold100), n4.addColorStop(1, N.gold200), e3.fillStyle = n4, o2(i3 + 3.5 * t3), e3.fill();
      }
      if (e3.fillStyle = V(0.22), o2(i3, 2.5 * t3), e3.fill(), c2) return;
      e3.fillStyle = `#ffffff`, o2(i3 + 2 * t3), e3.fill();
      let s2 = e3.createRadialGradient(r3, r3 - i3 * 0.3, 0, r3, r3, i3);
      s2.addColorStop(0, `#fffdf4`), s2.addColorStop(1, `#f1e3bf`), e3.fillStyle = s2, o2(i3 - (this.on ? 1 : 0.5) * t3), e3.fill();
    }, 6)), c2) {
      let n3 = l2.add(new P(e2, { abs: { x: 6, y: 6 }, w: a2, h: a2 }).src(`kd-modern:ui:rank/seal-${t2}`, c2));
      this.pic = n3, r2 || n3.c.setAlpha(0.88);
    } else {
      let n3 = l2.add(new H(e2, a2 * 0.72, bt[t2]));
      this.pic = n3, n3.lay.abs = { x: 6 + a2 * 0.14, y: 6 + a2 * 0.14 };
    }
    this.plate = this.add(new I(e2, { pad: [1, 8] }, ``, null)), r2 && this.plate.setSkin(...Re(true)), this.text = this.plate.add(new U(e2, {}, this.ink(r2), 1.15, 0, n2)), this.onTap(i2);
  }
};
export { kt as win };
