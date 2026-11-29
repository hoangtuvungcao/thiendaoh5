// Thiên Kiếp Lục — src/game/windows/Quests.js
import { dayOneJourney as localDayOne } from "../plugins/nov22Ui.js";
import { $ as e, U as t } from "../core/client.js";
import { _n as n } from "../data/maps.js";
import { kl as r, vi as i } from "../data/tinhVuc.js";
import { Vn as a } from "../data/activityDrops.js";
import { n as o, o as s } from "../data/artIndex.js";
import { S as c, _ as l, r as u, v as d } from "../core/i18nTranslator.js";
import { r as f } from "../core/gameSessionStore.js";
import { d as p, u as m } from "../core/responsiveUiScaler.js";
import { d as h, f as g, u as _ } from "../core/windowManagerStore.js";
import { t as v } from "../data/vietnameseDisplayNames.js";
import { a as y, n as b, o as x, r as S } from "../data/shared.js";
import { dt as ee, uo as C } from "../network/net.js";
import { h as te } from "../hud/PartyAndTargetFramesHud.js";
import { L as w } from "../core/assets.js";
import { L as ne, P as re, Q as T, R as E, U as D, dt as ie, i as ae, m as oe, n as O, ot as k, r as A, rt as se, tt as j } from "../ui/canvasFlexLayoutNode.js";
import { r as ce } from "../ui/parts.js";
import { D as le, P as ue } from "../ui/layout.js";
import { F as de, M, N as fe, _ as pe, c as me, k as N } from "../ui/pop.js";
import { a as P, r as he } from "../ui/scroll.js";
import { O as ge, T as F, i as I, p as L, t as R } from "../ui/canvasButtonsAndInputs.js";
import { Dt as z, J as _e, V as ve, at as ye, et as B, it as be, kt as V, m as H, t as xe, yt as U } from "../ui/window.js";
import { Rn as Se, Vn as W, ui as Ce, zn as we } from "../data/itemsAndEquipmentCatalog.js";
import { T as Te } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as Ee } from "../data/money.js";
import { a as De, r as Oe, t as ke } from "../data/reward.js";
import { r as Ae } from "../data/collection.js";
import { n as je } from "../ui/bar.js";
import { c as Me, u as Ne } from "../engine/char.js";
import { t as Pe } from "../core/questRewards.js";
import { t as Fe } from "../ui/card.js";
import { n as Ie, t as Le } from "../core/figure.js";
import { n as G, t as Re } from "../core/thUp.js";
import { n as ze } from "../shared/locked.js";
import { C as K, S as Be, _ as Ve, a as q, b as He, c as Ue, d as We, f as Ge, g as Ke, h as J, i as qe, l as Je, m as Ye, n as Xe, o as Ze, p as Qe, r as $e, s as et, t as tt, u as Y, v as nt, x as rt, y as it } from "../data/mainAndSideQuestsCatalog.js";
function at() {
  return e({ sel: null, scroll: 0 });
}
function ot(e2) {
  if (Y(e2)) return { text: l(`ui.qtrack.turnIn`, { name: x(e2.turnIn, J()) }), ready: true };
  let t2 = Ge(e2), n2 = e2.objectives[t2];
  return { text: n2 ? `◇ ${W(n2, Qe(e2)[t2] ?? 0, e2.id)}` : ``, ready: false };
}
var st = (e2) => T.gold700, X = () => d.narrow && !d.short, Z = (e2, t2) => E(t2, e2) ?? t2 * D() * e2.tz / (X() ? p() * e2.tz : 1) * re(t2), Q = (e2, t2) => ne(e2, t2) ?? be(t2, e2) / (X() ? m() : 1), $ = { task: `#0d295b`, head: `#1d3a6c`, done: `#31876a`, todo: `#71748a`, grey: `#6a7a9a`, line: `#e5e5e5`, open: `#fef1d1` };
function ct(e2) {
  let t2 = Qe(e2);
  return e2.objectives.reduce(([e3, n2], i2, a2) => {
    let o2 = r(i2);
    return [e3 + Math.min(t2[a2] ?? 0, o2), n2 + o2];
  }, [0, 0]);
}
var lt = class extends A {
  bg;
  chapter = null;
  title;
  sub = null;
  tx;
  ww = -1;
  center;
  constructor(e2, t2, n2, r2, i2 = {}) {
    let a2 = X(), c2 = (t3) => Q(e2, t3), l2 = !!i2.center;
    super(e2, { dir: `col`, align: l2 ? `center` : `end`, justify: l2 ? `center` : `start`, h: c2(a2 ? 125.6 : 230), pad: l2 ? [c2(8), c2(16), c2(8), c2(16)] : a2 ? [c2(16.6), c2(10), c2(4), c2(10)] : [c2(45), c2(21), c2(8), c2(21)] }), this.tx = r2, this.center = l2;
    let u2 = () => {
      let e3 = t2();
      return s(e3) ? o(e3) : ``;
    }, d2 = this.bg = this.add(new H(e2, { abs: { x: 0, y: 0 } }, { url: u2(), focus: [0.5, 0.62] }));
    V(d2, () => {
      d2.src(u2());
    }), n2 && this.add(new Ie(e2, { abs: { x: c2(a2 ? 18 : 4), b: 0 } }, n2, c2(a2 ? 123 : 204), 0.92));
    let f2 = l2 ? `center` : `right`;
    r2.chapter !== void 0 && (this.chapter = this.add(new M(e2, {}, { ...de(Z(e2, a2 ? 13.5 : 16.7), `#ffffff`, 4), weight: 800, align: f2 }, a2 ? 1.28 : 1.3, 3, r2.chapter))), this.add(new A(e2, { h: c2(a2 ? 8 : 10) })), this.title = this.add(new M(e2, {}, { ...de(Z(e2, a2 ? 27 : 41.7), `#ffffff`, a2 ? 5 : 6), weight: 800, align: f2 }, 1.15, 2, r2.title)), r2.sub !== void 0 && (this.sub = this.add(new M(e2, {}, { ...de(Z(e2, a2 ? 13.5 : 16.7), T.gold200, 4), weight: 800, align: f2 }, 1.35, 3, r2.sub))), i2.onTap && this.onTap(i2.onTap);
  }
  set(e2) {
    JSON.stringify(e2) !== JSON.stringify(this.tx) && (this.tx = e2, this.title.text = e2.title, this.chapter && e2.chapter !== void 0 && (this.chapter.text = e2.chapter), this.sub && e2.sub !== void 0 && (this.sub.text = e2.sub), this.ww = -1, this.root.dirty());
  }
  arrange(e2, t2, n2, r2) {
    let i2 = X(), a2 = this.root;
    if (Math.round(n2) !== this.ww) {
      this.ww = Math.round(n2);
      let e3 = this.center ? n2 - Q(a2, 32) : n2 * (i2 ? 0.47 : 0.5) - Q(a2, i2 ? 10 : 21);
      if (this.chapter) {
        let t4 = this.chapter, n3 = this.tx.chapter ?? ``;
        t4.text = n3, t4.fontCtx().measureText(n3).width / t4.k + 6 > e3 && (t4.text = n3.replace(` · `, ` ·
`)), t4.setWrap(e3);
      }
      let t3 = this.center ? e3 : n2 * (i2 ? 0.53 : 0.5) - Q(a2, i2 ? 10 : 21);
      fe(this.title, Z(a2, i2 ? 27 : 41.7), t3, 0.72), this.title.setWrap(t3), this.sub?.setWrap(e3), this.measure();
    }
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2);
  }
};
function ut(e2, t2) {
  let n2 = e2.add(new ae(e2.root, { abs: { x: t2, b: 0 }, h: 1 }, `q-row-line`, { r: 0, fill: $.line })), r2 = e2.arrange.bind(e2);
  return e2.arrange = (e3, i2, a2, o2) => {
    n2.lay.w = Math.max(0, a2 - t2 * 2), n2.measure(), r2(e3, i2, a2, o2);
  }, n2;
}
var dt = class extends Fe {
  rule = null;
  constructor(e2, t2, n2, r2) {
    let i2 = X(), a2 = (t3) => Q(e2, t3);
    super(e2, { pad: i2 ? [a2(4), a2(7.6), a2(4), a2(7.6)] : [a2(8), a2(19), a2(8), a2(11)], minH: a2(i2 ? 41 : 69) }, { variant: `line`, selected: t2, accent: `#ffffff` }, n2), r2 && (this.rule = ut(this, a2(i2 ? 3.2 : 8)), this.rule.shown = !t2);
  }
  set(e2) {
    let t2 = super.set(e2);
    return this.rule && (this.rule.shown = !this.selected), t2;
  }
};
function ft(e2, t2, n2) {
  let r2 = X(), i2 = (t3) => Q(e2, t3), a2 = t2.add(new A(e2, { w: i2(r2 ? 29 : 30), h: i2(r2 ? 22 : 30), dir: `row`, align: `center`, justify: `center`, shrink: 0 }));
  return z(a2, n2, () => {
    let t3 = n2();
    a2.add(r2 && t3 !== `!` ? G(e2, t3, i2(20), {}, `pill`, 1.45) : G(e2, t3, i2(r2 ? 22 : 30), {}, `flat`));
  }), a2;
}
var pt = class extends dt {
  constructor(e2, t2, n2, r2, i2, a2 = true) {
    super(e2, r2, i2, a2);
    let o2 = X(), s2 = (t3) => Q(e2, t3);
    this.body.lay.gap = 0;
    let c2 = this.body.add(new A(e2, { dir: `row`, align: o2 ? `start` : `center`, gap: s2(o2 ? 9.2 : 11.5) })), l2 = ft(e2, c2, () => Y(t2) ? `?` : `…`);
    o2 && (l2.lay.dy = s2(2));
    let u2 = c2.add(new A(e2, { dir: `col`, align: `stretch`, gap: s2(o2 ? 1 : 2), grow: 1, shrink: 1 })), d2 = u2.add(new A(e2, { dir: `row`, align: `center`, gap: s2(8) })), f2 = d2.add(new M(e2, { grow: 1, shrink: 1 }, { px: Z(e2, o2 ? 15 : 18.8), weight: 800, color: st(t2) }, 1.3, 2, v.quest(t2.id))), p2 = u2.add(new A(e2, { dir: `row`, align: `center`, gap: s2(8) })), m2 = p2.add(new M(e2, { grow: 1, shrink: 1 }, { px: Z(e2, o2 ? 11.5 : 12.5), weight: 600, color: j.body }, 1.35, 2, ``)), h2 = (o2 ? d2 : p2).add(new A(e2, { dir: `row`, align: `center`, gap: 1, shrink: 0 })), g2 = Z(e2, o2 ? 15.5 : 13.5), _2 = h2.add(new O(e2, {}, { px: g2, weight: 800, color: j.title }, `0`)), y2 = h2.add(new O(e2, {}, { px: g2, weight: 600, color: j.sub }, `/0`)), b2 = n2 - (o2 ? s2(15.2) + s2(29) + s2(9.2) : s2(30) + s2(30) + s2(11.5)) - s2(8) - s2(40);
    f2.setWrap(o2 ? b2 : b2 + s2(48)), m2.setWrap(b2), V(m2, () => {
      let e3 = ot(t2), [n3, r3] = ct(t2);
      m2.text = e3.text, m2.style({ color: e3.ready ? j.up : j.body }), _2.text = String(n3), y2.text = `/${r3}`, _2.style({ color: k(n3, r3, false) });
    });
  }
}, mt = class extends dt {
  constructor(e2, t2, n2, r2, a2 = true) {
    super(e2, false, r2, a2);
    let o2 = X(), s2 = (t3) => Q(e2, t3), c2 = J(), l2 = this.body.add(new A(e2, { dir: `row`, align: `center`, gap: s2(o2 ? 9.2 : 11.5) }));
    ft(e2, l2, () => `!`);
    let u2 = l2.add(new A(e2, { dir: `col`, align: `stretch`, gap: s2(1), grow: 1, shrink: 1 })), d2 = n2 - s2(o2 ? 95 : 120);
    u2.add(new M(e2, {}, { px: Z(e2, o2 ? 15 : 18.8), weight: 800, color: j.value }, 1.3, 2, v.quest(t2.id))).setWrap(d2), u2.add(new M(e2, {}, { px: Z(e2, o2 ? 11.5 : 12.5), weight: 600, color: j.body }, 1.35, 2, x(t2.giver, c2))).setWrap(d2);
    let f2 = s2(o2 ? 30 : 36);
    l2.add(new Le(e2, {}, w(i(t2.giver, c2), c2), { size: f2, look: `gem`, h: f2 * 1.38, crop: 0.55 }));
  }
}, ht = class extends dt {
  constructor(e2, t2, n2, r2 = false) {
    super(e2, t2, n2, r2), this.body.lay.gap = 0, this.lay.align = `center`, this.lay.minH = Q(e2, X() ? 41 : 46);
  }
};
function gt(e2, t2, n2, r2, i2) {
  let a2 = X(), o2 = (t3) => Q(e2, t3), s2 = t2.add(new A(e2, { dir: `row`, align: `start`, gap: o2(a2 ? 6 : 8) })), c2 = s2.add(new M(e2, { w: o2(a2 ? 10 : 14), shrink: 0 }, { px: Z(e2, a2 ? 17.5 : 25), weight: 900, color: a2 ? $.task : T.gold500 }, 1.3, 1, `›`)), l2 = s2.add(new M(e2, { grow: 1, shrink: 1 }, { px: Z(e2, a2 ? 17.5 : 25), weight: 800, color: $.task }, 1.3, 3, ``)), u2 = s2.add(new O(e2, { shrink: 0, dy: o2(a2 ? 1 : 2) }, { px: Z(e2, a2 ? 17 : 21.9), weight: 800, color: j.title }, ``));
  return l2.setWrap(n2 - o2(a2 ? 16 : 22) - o2(56)), V(s2, () => {
    let e3 = r2(), t3 = i2(), n3 = e3.s.endsWith(` (${t3})`) ? ` (${t3})` : ` ${t3}`;
    l2.text = a2 && t3 && e3.s.endsWith(n3) ? e3.s.slice(0, -n3.length) : e3.s, l2.style({ color: e3.ready ? j.up : $.task }), c2.text = e3.ready ? `◆` : `›`, c2.style({ color: e3.ready ? j.up : a2 ? $.task : T.gold500 }), u2.text = t3;
  }), s2;
}
function _t(e2, t2, n2, i2, a2 = false) {
  let o2 = X(), s2 = (t3) => Q(e2, t3), c2 = J(), l2 = t2.add(new A(e2, { dir: `col`, align: `stretch`, gap: o2 ? 0 : s2(3) }));
  return z(l2, () => JSON.stringify([Qe(n2), Y(n2), c2]), () => {
    let t3 = Y(n2);
    if (a2 && t3) return;
    let c3 = t3 ? -1 : Ge(n2);
    n2.objectives.forEach((t4, a3) => {
      if (a3 === c3) return;
      let u2 = Qe(n2)[a3] ?? 0, d2 = u2 >= r(t4), f2 = l2.add(new A(e2, { dir: `row`, align: `center`, gap: s2(o2 ? 6 : 8) }));
      f2.add(new M(e2, { w: s2(o2 ? 13 : 14), shrink: 0 }, { px: Z(e2, o2 ? 15 : 20), weight: 800, color: d2 ? j.up : $.todo }, 1.1, 1, d2 ? `◆` : `◇`)), f2.add(new M(e2, { grow: 1, shrink: 1 }, { px: Z(e2, o2 ? 15.5 : 19.8), weight: d2 ? 700 : 500, color: d2 ? $.done : $.todo }, o2 ? 1.25 : 1.35, 2, W(t4, u2, n2.id))).setWrap(i2 - s2(o2 ? 19 : 22));
    });
  }), l2;
}
function vt(e2, t2, n2) {
  let r2 = X(), a2 = (t3) => Q(e2, t3), o2 = J(), s2 = a2(r2 ? 43 : 66), c2 = t2.add(new A(e2, { dir: `row`, align: `center`, gap: a2(r2 ? 8 : 10), shrink: 1 }));
  return c2.add(new Le(e2, {}, w(i(n2.turnIn, o2), o2), { size: s2, look: `gem`, h: s2 * 1.38, crop: 0.55 })), c2.add(new M(e2, { shrink: 0 }, { px: Z(e2, r2 ? 13 : 16.7), weight: 500, color: $.grey }, 1.35, 1, l(`ui.quest.turnInFor`))), c2.add(new M(e2, { shrink: 1 }, { px: Z(e2, r2 ? 14 : 20.8), weight: 800, color: $.task }, 1.3, 2, x(n2.turnIn, o2))), c2;
}
function yt(e2, t2, n2, r2) {
  let i2 = X(), a2 = (t3) => Q(e2, t3), o2 = a2(i2 ? 47.7 : 60);
  return t2.add(new R(e2, { h: o2 }, { size: d.ctl, variant: `gold`, busy: n2.busy, icon: n2.icon, iconSize: a2(30), text: n2.label, dims: { minW: a2(i2 ? 275 : 245), h: o2 }, px: Z(e2, i2 ? 17 : 22.9) }, r2));
}
function bt(e2, t2, n2, r2) {
  z(t2, () => JSON.stringify([Ke(n2), r2.drop.on]), () => {
    let i2 = Ke(n2);
    yt(e2, t2, { icon: i2.icon, label: i2.label, busy: r2.drop.on }, () => r2.go(n2));
  });
}
function xt(e2, t2) {
  let n2 = (t3) => Q(e2, t3), r2 = t2.add(new A(e2, { dir: `row`, align: `center`, gap: n2(10) })), i2 = r2.add(new A(e2, { dir: `row`, align: `center`, gap: n2(9), shrink: 0 }));
  i2.add(new O(e2, {}, { px: Z(e2, 26), weight: 900, color: `#0663e5` }, `◆`)), i2.add(new O(e2, {}, { px: Z(e2, 22.9), weight: 800, color: $.task }, l(`ui.quest.rewards`))), r2.add(new A(e2, { grow: 1 }));
  let a2 = r2.add(new A(e2, { dir: `row`, align: `center` }));
  return r2.add(new A(e2, { w: n2(29) })), a2;
}
function St(e2, t2, n2, r2, i2, a2) {
  let o2 = X(), s2 = (t3) => Q(e2, t3), c2 = () => Pe(n2, J(), f), l2 = () => {
    let e3 = ot(n2);
    return { s: e3.text.replace(/^[◇◆]\s*/, ``), ready: e3.ready };
  };
  if (o2) {
    let i3 = t2.add(new A(e2, { dir: `row`, align: `center`, gap: s2(15), pad: [0, 0, s2(4), 0] }));
    ft(e2, i3, () => Y(n2) ? `?` : `…`), i3.add(new M(e2, { grow: 1, shrink: 1 }, { px: Z(e2, 17), weight: 800, color: st(n2) }, 1.3, 2, v.quest(n2.id))).setWrap(r2 - s2(80)), i3.add(new ce(e2, s2(24), `scroll-unfurled`)), i3.onTap(() => a2(i3)), i3.tapMin = 40, gt(e2, t2.add(new A(e2, { dir: `col`, align: `stretch`, pad: [0, 0, 0, s2(24.4)] })), r2 - s2(24.4), l2, () => ct(n2).join(`/`)), _t(e2, t2.add(new A(e2, { dir: `col`, align: `stretch`, pad: [0, 0, 0, s2(28.4)] })), n2, r2 - s2(28.4), true);
    let o3 = t2.add(new A(e2, { dir: `row`, pad: [s2(1), 0, 0, s2(10.8)] }));
    vt(e2, o3, n2), V(o3, () => {
      o3.shown = !Y(n2);
    });
    let u3 = t2.add(new A(e2, { dir: `col`, align: `center` }));
    z(u3, () => JSON.stringify(c2()), () => {
      u3.add(new Dt(e2, c2(), r2, { size: 61, gap: 10, center: true, fs: 20 }));
    });
    return;
  }
  let u2 = t2.add(new A(e2, { dir: `col`, align: `stretch`, pad: [s2(14), s2(28), 0, s2(26)] })), d2 = r2 - s2(54);
  gt(e2, u2, d2, l2, () => ct(n2).join(`/`)), _t(e2, u2.add(new A(e2, { dir: `col`, align: `stretch`, pad: [s2(9), 0, 0, 0] })), n2, d2);
  let p2 = xt(e2, u2.add(new A(e2, { dir: `col`, align: `stretch`, pad: [s2(9), 0, 0, 0] })));
  z(p2, () => JSON.stringify(c2()), () => {
    p2.add(new Dt(e2, c2(), d2 * 0.62, { size: 84, gap: 13.5, fs: 31 }));
  });
  let m2 = t2.add(new A(e2, { dir: `row`, align: `center`, gap: s2(10), pad: [s2(8), s2(10), s2(10), s2(16)] }));
  vt(e2, m2, n2), m2.add(new A(e2, { grow: 1 })), bt(e2, m2.add(new A(e2, { dir: `row`, align: `center` })), n2, i2);
}
function Ct(e2, t2, n2) {
  let r2 = J(), i2 = F(e2.scene, 340) - 32;
  ge(e2.scene, P(e2), (e3, a2, o2) => {
    e3.lay.gap = 6, e3.add(new M(o2, {}, { px: Z(o2, 13), weight: 700, color: T.gold800 }, 1.4, 0, Ue(t2))).setWrap(i2), e3.add(new M(o2, {}, { px: Z(o2, 18), weight: 800, color: $.task }, 1.3, 0, v.quest(t2.id))).setWrap(i2), e3.add(new M(o2, {}, { px: Z(o2, 15), weight: 600, color: j.body, italic: true }, 1.5, 0, `“${S({ who: `narrator`, text: v.questSummary(t2.id) }, Je())}”`)).setWrap(i2), e3.add(new M(o2, {}, { px: Z(o2, 13), weight: 700, color: $.grey }, 1.4, 0, `— ${x(t2.giver, r2)}`)).setWrap(i2), X() && Y(t2) && (e3.add(new O(o2, {}, { px: Z(o2, 14), weight: 800, color: $.head }, l(`ui.quest.objectives`))), _t(o2, e3, t2, i2)), t2.type !== `main` && (a2.add(new A(o2, { grow: 1 })), a2.add(new I(o2, {}, { size: d.ctl, variant: `line`, busy: n2.drop.on, text: l(`ui.quest.abandon`), confirm: l(`ui.quest.abandonConfirm`) }, () => n2.abandon(t2))).tapMin = 40);
  }, { width: 340, place: `side` });
}
var wt = class extends Fe {
  q;
  bw;
  acts;
  line;
  quick;
  more = null;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, {}, { variant: `line` }, i2), this.q = t2, this.bw = n2, this.acts = r2;
    let a2 = this.body.add(new A(e2, { dir: `row`, align: `start`, gap: 8 })), o2 = a2.add(new A(e2, { w: 32, h: 32, shrink: 0 }));
    z(o2, () => String(Y(t2)), () => {
      o2.add(G(e2, Y(t2) ? `?` : `…`));
    });
    let s2 = a2.add(new A(e2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 })), c2 = d.short, u2 = s2.add(new M(e2, {}, { px: e2.fs(c2 ? `x3` : `md`), weight: 800, color: st(t2) }, c2 ? 1.25 : 1.3, 2, v.quest(t2.id)));
    this.line = s2.add(new M(e2, {}, { px: e2.fs(c2 ? `x2` : `xs`), weight: 600, color: j.body }, 1.35, 2, ``));
    let f2 = a2.add(new A(e2, { dir: `col`, align: `end`, gap: 4, shrink: 0 })), p2 = t2.objectives.length > 1 ? f2.add(new A(e2, { dir: `row`, align: `center`, gap: 1 })) : null, m2 = e2.fs(c2 ? `x2` : `sm`), h2 = p2?.add(new O(e2, {}, { px: m2, weight: 800, color: j.title }, `0`)), g2 = p2?.add(new O(e2, {}, { px: m2, weight: 600, color: j.sub }, `/0`));
    this.quick = f2.add(new R(e2, {}, { size: d.row, variant: `line`, text: l(`ui.quest.turnIn`) }, () => r2.go(t2))), p2?.measure(), this.quick.measure();
    let _2 = n2 - 12 - 40 - 8 - Math.max(p2?.mw ?? 0, this.quick.mw);
    u2.setWrap(_2), this.line.setWrap(_2), V(this.line, () => {
      let e3 = ot(t2), [n3, r3] = ct(t2);
      this.line.text = e3.text, this.line.style({ color: e3.ready ? j.up : j.body }), u2.style({ color: st(t2) }), h2 && g2 && (h2.text = String(n3), g2.text = `/${r3}`, h2.style({ color: k(n3, r3, false) })), this.quick.shown = e3.ready && !this.more;
    });
  }
  expand(e2) {
    e2 !== !!this.more && (this.set({ selected: e2 }), this.line.shown = !e2, this.quick.shown = !e2 && Y(this.q), e2 ? this.more = this.body.add(this.detail()) : (this.body.remove(this.more), this.more = null));
  }
  detail() {
    let e2 = this.root, t2 = this.q, n2 = J(), a2 = this.bw - 12 - 40, o2 = a2 > 520, s2 = o2 ? Math.floor((a2 - 16) / 2) : a2, c2 = new A(e2, { dir: o2 ? `row` : `col`, align: o2 ? `start` : `stretch`, gap: o2 ? 16 : 8, pad: [2, 0, 2, 40] }), u2 = { dir: `col`, align: `stretch`, w: s2, shrink: 1 }, p2 = c2.add(new A(e2, { ...u2, gap: 4 })), m2 = d.short, h2 = e2.fs(m2 ? `x2` : `sm`), g2 = 1.1 * h2 / e2.k;
    t2.objectives.forEach((n3, i2) => {
      let a3 = p2.add(new A(e2, { dir: `row`, align: `start`, gap: 6 })), o3 = a3.add(new M(e2, { w: g2 }, { px: h2, weight: 700, color: j.sub }, 1.4, 0, `◇`)), s3 = a3.add(new U(e2, { grow: 1, w: 0 }, { px: h2, weight: 600, color: j.body }, ``, 1.4));
      V(a3, () => {
        let e3 = Qe(t2)[i2] ?? 0, a4 = e3 >= r(n3), c3 = i2 === Ge(t2);
        o3.text = a4 ? `◆` : `◇`, o3.style({ color: a4 ? j.up : T.navy800 }), s3.text = W(n3, e3, t2.id), s3.style({ color: a4 ? j.up : c3 ? T.navy800 : j.sub, weight: a4 ? 500 : c3 ? 800 : 600 });
      });
    });
    let _2 = p2.add(new A(e2, { dir: `row`, align: `center`, gap: 6, pad: [4, 0, 0, 0] }));
    _2.add(new Le(e2, {}, w(i(t2.turnIn, n2), n2), { size: 48, look: `gem`, h: 66, crop: 0.55 })), _2.add(new M(e2, { shrink: 0 }, { px: e2.fs(m2 ? `xl` : `xs`), weight: 500, color: j.body }, 1.4, 0, l(`ui.quest.turnInTo`))), _2.add(new M(e2, { shrink: 1 }, { px: e2.fs(m2 ? `x2` : `sm`), weight: 800, color: j.title }, 1.4, 1, x(t2.turnIn, n2)));
    let v2 = c2.add(new A(e2, { ...u2, gap: 8 })), y2 = v2.add(new A(e2, { dir: `col`, align: `stretch` }));
    z(y2, () => JSON.stringify(Pe(t2, J(), f)), () => {
      y2.add(new Dt(e2, Pe(t2, J(), f), s2));
    });
    let b2 = v2.add(new A(e2, { dir: d.touch && m2 ? `col` : `row`, align: d.touch && m2 ? `stretch` : `center`, gap: 8 }));
    return z(b2, () => JSON.stringify([Ke(t2), this.acts.drop.on]), () => {
      let n3 = Ke(t2), r2 = this.acts.drop.on;
      t2.type !== `main` && b2.add(new I(e2, {}, { size: d.ctl, variant: `line`, busy: r2, text: l(`ui.quest.abandon`), confirm: l(`ui.quest.abandonConfirm`) }, () => this.acts.abandon(t2))), d.touch && m2 || b2.add(new A(e2, { grow: 1 })), b2.add(new R(e2, {}, { size: d.ctl, variant: `gold`, busy: r2, icon: n3.icon, text: n3.label }, () => this.acts.go(t2)));
    }), c2;
  }
}, Tt = class extends Fe {
  constructor(e2, t2, n2, r2 = false) {
    super(e2, {}, { variant: `line` }, n2);
    let a2 = J(), o2 = t2.type === `main`, s2 = this.body.add(new A(e2, { dir: `row`, align: `center`, gap: 8 }));
    s2.add(G(e2, `!`));
    let c2 = s2.add(new A(e2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
    c2.add(new M(e2, {}, { px: e2.fs(`md`), weight: 800, color: j.value }, 1.3, 0, v.quest(t2.id))), c2.add(new M(e2, {}, { px: e2.fs(`xs`), weight: 600, color: o2 ? j.title : j.body }, 1.4, 0, x(t2.giver, a2))), s2.add(new Le(e2, {}, w(i(t2.giver, a2), a2), { size: 30 })), r2 && s2.add(new R(e2, {}, { size: d.row, variant: `line`, icon: `footprint`, text: l(`ui.bosses.go`) }, n2));
  }
}, Et = class extends A {
  bg;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `stretch`, gap: 10, pad: [6, 14, 0, 4], minH: 132, ...t2.lay }), this.bg = this.add(new Ne(e2, { abs: { x: 0, y: 0 } }, s(t2.scene) ? o(t2.scene) : ``, T.sky400)), t2.side(this.add(new A(e2, { dir: `col`, justify: `center`, align: `stretch`, grow: 1, shrink: 1, pad: [0, 0, 6, 14] })));
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Dt = class extends A {
  constructor(e2, t2, n2, r2 = {}) {
    let i2 = r2.gap === void 0 ? 4 : Q(e2, r2.gap);
    super(e2, r2.center ? { dir: `col`, align: `center` } : {});
    let a2 = this.add(new Ce(e2, {}, { width: () => n2, gap: i2, rowGap: i2, size: `fit`, ...r2.center && { justify: `center` } })), o2 = r2.size === void 0 ? d.short ? 50 : 64 : Q(e2, r2.size) / le(), s2 = [];
    for (let n3 of t2) {
      if (n3.cur) {
        let t4 = n3.cur.gift, r3 = !!t4.tuVi;
        s2.push(a2.add(new ke(e2, {}, { glyph: r3 ? `lightning-helix` : Ee.linhThach, amount: (r3 ? t4.tuVi : t4.linhThach) ?? 0, name: n3.cur.name }, o2)));
        continue;
      }
      if (n3.id) {
        s2.push(a2.add(new Oe(e2, {}, { id: n3.id, qty: n3.count ?? 1, q: n3.q }, o2)));
        continue;
      }
      let t3 = a2.add(new N(e2, {}, o2));
      t3.setIcon(n3.icon), t3.tint = n3.color, t3.plate = Te(n3.q), t3.count = n3.count ? String(n3.count) : ``, t3.onTap(() => pe(this.scene, P(t3), n3.label)), s2.push(t3);
    }
    let c2 = r2.fs ? Z(e2, r2.fs) : d.short ? e2.fs(`sm`) : 0;
    if (c2) for (let e3 of s2) (e3 instanceof N ? e3 : e3.slot ?? e3.kids.find((e4) => e4 instanceof N))?.slotFont(c2);
    De(s2);
  }
}, Ot = (e2) => e2 ? JSON.stringify([e2.step, e2.q, e2.task ?? null]) : ``, kt = () => K()?.task ? `…` : `!`, At = class extends A {
  constructor(e2, t2) {
    super(e2, { dir: `col`, align: `stretch`, gap: 8 }), z(this, () => Ot(K()), () => {
      let n2 = K();
      if (!n2) return;
      let r2 = e2.fs(d.short ? `md` : `sm`), i2 = 1.1 * r2 / e2.k, o2 = this.add(new A(e2, { dir: `row`, align: `start`, gap: 6 }));
      o2.add(new M(e2, { w: i2 }, { px: r2, weight: 700, color: T.gold800 }, 1.35, 0, `›`));
      let s2 = o2.add(new A(e2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), c2 = s2.add(new M(e2, {}, { px: e2.fs(d.short ? `lg` : `md`), weight: 800, color: T.navy800 }, 1.45));
      c2.setWrap(t2 - i2 - 6);
      let f2 = d.narrow && (n2.task ? n2.need : 10) > 1 ? s2.add(new je(e2, {}, `tv`)) : null;
      V(o2, () => {
        let e3 = K();
        e3 && (e3.task ? (c2.text = W(e3.task, e3.prog), f2 && (f2.value = Math.min(e3.prog, e3.need) / e3.need)) : (c2.text = `${l(`ui.actCard.thSteps`)}${u()}${e3.step}/10`, f2 && (f2.value = e3.step / 10)));
      }), n2.task && n2.q < a.length - 1 && Re(this.add(new L(e2, {}, l(`ui.th.upHead`))).body, e2, t2, false, true);
    });
  }
};
function jt(e2, t2, n2) {
  let r2 = t2.add(new A(e2, { dir: `col`, align: `stretch` }));
  return z(r2, () => String(K()?.tv ?? ``), () => {
    let t3 = K();
    t3 && r2.add(new Dt(e2, rt(t3), n2));
  }), r2;
}
var Mt = class extends ht {
  constructor(e2, t2, n2, r2) {
    super(e2, n2, r2);
    let i2 = X(), a2 = (t3) => Q(e2, t3), o2 = this.body.add(new A(e2, { dir: `row`, align: `center`, gap: a2(i2 ? 9.2 : 11.5) }));
    ft(e2, o2, kt);
    let s2 = o2.add(new M(e2, { grow: 1, shrink: 1 }, { px: Z(e2, i2 ? 14 : 17.7), weight: 800, color: i2 ? $.task : j.value }, 1.3, 2, ``)), c2 = o2.add(new O(e2, { shrink: 0 }, { px: Z(e2, i2 ? 15.5 : 14.6), weight: 800, color: j.title }, ``));
    o2.add(new O(e2, { shrink: 0 }, { px: Z(e2, i2 ? 17 : 16), weight: 900, color: $.task }, `›`)), s2.setWrap(t2 - a2(i2 ? 110 : 130)), V(c2, () => {
      let e3 = K();
      e3 && (s2.text = Be(e3), c2.text = `${e3.step}/10`);
    });
  }
};
function Nt(e2) {
  let t2 = (e3) => ({ chapter: e3?.task ? Be(e3) : l(`ui.quest.dailyWeekly`), title: l(`ui.th.title`) }), n2 = new lt(e2, () => {
    let e3 = K();
    return e3 ? it(e3) : ``;
  }, `npc/thuongHoiChu`, t2(K()));
  return V(n2, () => {
    n2.set(t2(K()));
  }), n2;
}
function Pt(e2, t2, n2, r2) {
  let i2 = X(), o2 = (t3) => Q(e2, t3);
  if (i2) {
    let r3 = t2.add(new A(e2, { dir: `row`, align: `center`, gap: o2(15), pad: [0, 0, o2(4), 0] }));
    ft(e2, r3, kt), r3.add(new M(e2, { grow: 1, shrink: 1 }, { px: Z(e2, 17), weight: 800, color: j.value }, 1.3, 2, l(`ui.th.title`))).setWrap(n2 - o2(60));
  }
  let s2 = i2 ? n2 - o2(24.4) : n2 - o2(54), c2 = t2.add(new A(e2, { dir: `col`, align: `stretch`, gap: o2(i2 ? 4 : 6), pad: i2 ? [0, 0, 0, o2(24.4)] : [o2(14), o2(28), 0, o2(26)] }));
  gt(e2, c2, s2, () => {
    let e3 = K();
    return { s: e3 ? e3.task ? W(e3.task, e3.prog) : l(`ui.th.offer`, { n: 10 - e3.step }) : ``, ready: false };
  }, () => {
    let e3 = K();
    return e3 ? e3.task ? `${Math.min(e3.prog, e3.need)}/${e3.need}` : `${e3.step}/10` : ``;
  });
  let u2 = c2.add(new A(e2, { dir: `row`, align: `center`, pad: [0, 0, 0, o2(i2 ? 16 : 22)] }));
  z(u2, () => String(K()?.step ?? 0), () => {
    u2.add(B(e2, K()?.step ?? 0, 10, o2(i2 ? 13 : 16), 10, true));
  });
  let d2 = c2.add(new A(e2, { dir: `col`, align: `stretch`, pad: [0, 0, 0, o2(i2 ? 16 : 22)] }));
  if (z(d2, () => Ot(K()), () => {
    let t3 = K();
    t3?.task && t3.q < a.length - 1 && Re(d2.add(new L(e2, {}, l(`ui.th.upHead`))).body, e2, s2 - o2(i2 ? 16 : 22), false, true);
  }), i2) {
    let r3 = t2.add(new A(e2, { dir: `col`, align: `center`, pad: [o2(6), 0, 0, 0] }));
    z(r3, () => String(K()?.tv ?? ``), () => {
      let t3 = K();
      t3 && r3.add(new Dt(e2, rt(t3), n2, { size: 61, gap: 10, center: true, fs: 20 }));
    });
    return;
  }
  let f2 = xt(e2, c2.add(new A(e2, { dir: `col`, align: `stretch`, pad: [o2(4), 0, 0, 0] })));
  z(f2, () => String(K()?.tv ?? ``), () => {
    let t3 = K();
    t3 && f2.add(new Dt(e2, rt(t3), s2 * 0.62, { size: 84, gap: 13.5, fs: 31 }));
  }), Ft(e2, t2.add(new A(e2, { dir: `row`, align: `center`, justify: `end`, pad: [o2(10), o2(10), o2(10), o2(16)] })), r2);
}
function Ft(e2, t2, n2) {
  z(t2, () => JSON.stringify([!!K()?.task, n2.on]), () => {
    let r2 = K();
    if (!r2) return;
    let i2 = He(r2);
    yt(e2, t2, { icon: i2.icon, label: i2.label, busy: n2.on }, () => {
      let e3 = K();
      e3 && Ve(n2, e3);
    });
  });
}
var It = class extends Fe {
  bw;
  take;
  line;
  more = null;
  constructor(e2, t2, n2, r2) {
    super(e2, {}, { variant: `line` }, r2), this.bw = t2, this.take = n2;
    let i2 = d.narrow && !d.short, a2 = (t3) => Q(e2, t3), o2 = i2 ? a2(18) : 24, s2 = this.body.add(new A(e2, { dir: `row`, align: `start`, gap: i2 ? a2(7.4) : 8, pad: i2 ? [a2(2), 0, 0, 0] : 0 })), c2 = s2.add(new A(e2, { w: o2, h: o2, dy: i2 ? a2(5) : 0, shrink: 0 }));
    z(c2, kt, () => {
      if (!i2) {
        c2.add(G(e2, kt()));
        return;
      }
      let t3 = kt() === `…`, n3 = t3 ? a2(15.5) : o2;
      c2.lay.w = t3 ? Math.round(n3 * 1.6) : o2, c2.add(G(e2, kt(), n3, {}, t3 ? `pill` : `flat`));
    });
    let u2 = s2.add(new A(e2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 })), f2 = d.short, p2 = u2.add(new M(e2, {}, { px: i2 ? Z(e2, 12) : e2.fs(f2 ? `xl` : `md`), weight: 800, color: j.title }, 1.3, 2, ``));
    this.line = u2.add(new M(e2, {}, { px: i2 ? Z(e2, 8.8) : e2.fs(f2 ? `sm` : `xs`), weight: 600, color: j.body }, 1.4, 2, ``));
    let m2 = u2.add(new A(e2, { dir: `row`, align: `center`, pad: i2 ? [a2(4), 0, a2(2), 0] : [2, 0] }));
    z(m2, () => String(K()?.step ?? 0), () => {
      m2.add(B(e2, K()?.step ?? 0, 10, i2 ? a2(10.5) : 13, 10, true));
    });
    let h2 = s2.add(new ae(e2, { dir: `row`, align: `center`, pad: [3, 14], shrink: 0, dx: -10 }, `th-q-badge`, { r: se.pill, fill: [[0, T.gold100], [1, T.gold300]], drop: [[1, 0, ie(0.14)]] })), g2 = h2.add(new O(e2, {}, { px: e2.fs(f2 ? `lg` : `md`), weight: 800, color: T.gold900 }, ``)), _2 = i2 ? o2 + a2(7.4) : 32;
    p2.setWrap(t2 - 12 - _2 - 84), this.line.setWrap(t2 - 12 - _2), V(this.line, () => {
      let e3 = K();
      e3 && (p2.text = Be(e3), this.line.text = nt(e3), g2.text = l(`ui.th.q.${e3.q}`), h2.shown = !!e3.task);
    });
  }
  expand(e2) {
    e2 !== !!this.more && (this.set({ selected: e2 }), this.line.shown = !e2, e2 ? this.more = this.body.add(this.detail()) : (this.body.remove(this.more), this.more = null));
  }
  detail() {
    let e2 = this.root, t2 = this.bw - 12 - 32, n2 = t2 > 520, r2 = n2 ? Math.floor((t2 - 16) / 2) : t2, i2 = new A(e2, { dir: n2 ? `row` : `col`, align: n2 ? `start` : `stretch`, gap: n2 ? 16 : 8, pad: [2, 0, 2, 32] });
    i2.add(new A(e2, { dir: `col`, align: `stretch`, w: r2, shrink: 0 })).add(new At(e2, r2));
    let a2 = i2.add(new A(e2, { dir: `col`, align: `stretch`, gap: 8, w: r2, shrink: 0 }));
    jt(e2, a2, r2);
    let o2 = a2.add(new A(e2, { dir: `row`, align: `center`, gap: 8 }));
    return z(o2, () => JSON.stringify([!!K()?.task, this.take.on]), () => {
      let t3 = K();
      if (!t3) return;
      let n3 = He(t3);
      o2.add(new A(e2, { grow: 1 })), o2.add(new R(e2, {}, { size: d.ctl, variant: `gold`, busy: this.take.on, icon: n3.icon, text: n3.label }, () => {
        let e3 = K();
        e3 && Ve(this.take, e3);
      }));
    }), i2;
  }
}, Lt = { id: `quests`, title: () => l(`ui.win.quests`), icon: `scroll-quill`, width: 920, phoneFrame: 634, get bleed() {
  return !d.short;
}, make: zt }, Rt = class extends A {
  inner = -1;
  top = 0;
  win;
  onW;
  need;
  constructor(e2, t2, n2) {
    super(e2.root, { dir: `row`, align: `stretch`, gap: d.short ? 10 : 0 }), this.win = e2, this.onW = t2, this.need = n2;
  }
  intrinsic() {
    let e2 = Math.round(this.win.inner());
    e2 > 0 && e2 !== this.inner && (this.inner = e2, this.top = 0, this.onW(e2));
    let t2 = this.need();
    return t2 >= 0 && (this.top = Math.max(this.top, Q(this.root, 510), t2)), this.lay.h = !d.narrow && t2 >= 0 ? Math.min(this.top, this.win.bodyMax()) : void 0, super.intrinsic();
  }
};
function zt(e2) {
  localDayOne(e2);
  let r2 = e2.root, a2 = e2.scene.data.get(`questsUi`) ?? at(), o2 = new te(), s2 = new te();
  e2.scene.data.set(`questsUi`, a2), e2.onDispose(() => {
    a2.scroll = e2.body.pos, o2.done(), s2.done(), me();
  }), e2.scene.events.once(`postupdate`, () => {
    e2.frame.c.active && e2.body.scrollTo(a2.scroll);
  });
  let u2 = d.narrow, p2 = d.short, m2 = X(), S2 = (e3) => Q(r2, e3), ne2 = S2(298), re2 = [S2(12), S2(3), S2(10), S2(5)], E2 = (e3) => {
    e3.title.style({ px: p2 ? r2.fs(`xl`) : Z(r2, m2 ? 16 : 18.8), weight: 800, color: $.head });
    let t2 = e3.head.kids, n2 = t2.at(-1);
    if (n2 && n2 !== e3.title && (n2.shown = false), !p2) {
      let n3 = S2(m2 ? 9.4 : 12);
      t2[0] && t2[0] !== e3.title && (t2[0].lay.w = n3, t2[0].lay.h = n3), e3.head.lay.gap = S2(m2 ? 8.3 : 9), e3.head.lay.pad = [0, 0, 0, S2(m2 ? 6.2 : 11)], e3.lay.gap = S2(m2 ? 3 : 8), e3.body.lay.gap = m2 ? 0 : S2(2);
    }
    return e3;
  }, D2 = { drop: o2, go: (e3) => qe(e3.id), abandon: (e3) => {
    me(), tt(o2, e3.id) && a2.sel === e3.id && (a2.sel = null);
  } }, k2 = { navW: 0, detailW: 0 }, le2 = ``, fe2 = ``, pe2 = ``, N2 = ``, P2 = ``, ge2, F2 = null, I2 = null, z2 = null, B2 = null, be2 = () => {
    H2.clear(), F2 = null, I2 = null, z2 = B2 = null, le2 = fe2 = N2 = P2 = ``;
  }, H2 = e2.body.content.add(new Rt(e2, (e3) => {
    H2.lay.dir = u2 ? `col` : `row`, k2.navW = u2 ? e3 : ne2 - re2[1] - re2[3], k2.detailW = u2 ? e3 : e3 - ne2 - 1, be2(), W2 && Te2(W2);
  }, () => N2 ? -1 : !I2 || u2 ? 0 : (I2.measure(), I2.mh))), U2 = e2.foot.add(new A(r2, { dir: `row`, align: `center`, gap: 8, grow: 1 }));
  U2.shown = false;
  let W2 = null, Ce2 = (e3, t2) => t2 && (a2.sel === `@th` || !e3.length) ? `@th` : et(a2.sel, e3)?.id;
  e2.watch(() => {
    let e3 = Xe(), n2 = $e(), r3 = ee(), i2 = J(), o3 = K();
    a2.sel && !(a2.sel === `@th` ? o3 : e3.some((e4) => e4.id === a2.sel)) && t(() => {
      a2.sel = null;
    });
    let c2 = Ce2(e3, !!o3) === `@th`, l2 = c2 ? void 0 : et(a2.sel, e3), u3 = Ze(l2) ? l2 : void 0, d2 = r3 ? we(r3) : ``;
    for (let t2 of e3) Qe(t2).join();
    f.name, W2 = { active: e3, avail: n2, lockTxt: d2, q: l2, on: u3, sect: i2, th: o3, thSel: c2, busy: s2.on };
    let p3 = W2;
    t(() => {
      k2.navW && Te2(p3), je2(p3);
    });
  });
  function Te2(e3) {
    ue(r2, () => Oe2(e3));
  }
  let Ee2 = () => p2 ? [0, 0, 0, 0] : xe(), De2 = (e3, t2) => {
    let n2 = J(), a3 = new lt(r2, () => Ye(e3), w(i(e3.giver, n2), n2), { chapter: Ue(e3), title: v.quest(e3.id) }, { onTap: () => Ct(a3, e3, D2) });
    return t2 && a3.add(new R(r2, { abs: { r: S2(10), y: S2(10) } }, { size: d.row, variant: `line`, round: true, icon: `scroll-unfurled`, tip: l(`ui.quest.lore`) }, () => Ct(a3, e3, D2))), a3;
  };
  function Oe2(t2) {
    let { active: n2, avail: i2, lockTxt: o3, q: d2, on: g2, sect: _2, th: v2, thSel: y2 } = t2, b2 = n2.length || v2 ? `` : JSON.stringify([o3, i2[0]?.id ?? ``, _2, c.locale]);
    if (b2 && b2 !== N2) {
      be2(), N2 = b2, I2 = H2.add(new A(r2, { dir: `col`, align: `stretch`, gap: 10, grow: 1, shrink: 1 }));
      let t3 = Ee2(), n3 = t3[1] + t3[3], a3 = o3 && !i2.length ? ee() : void 0;
      if (a3) {
        I2.add(new A(r2, { dir: `col`, align: `stretch`, pad: t3 })).add(Ne2(a3, o3, n3));
        return;
      }
      let s3 = u2 && !p2, c2 = Math.max(160, e2.inner() - 40), d3 = !u2 && i2.length > 0 && !!o3, f2 = !d3 && o3 || l(`ui.quest.emptyHint`);
      if (p2) I2.add(new Et(r2, { scene: `art/quest-board`, lay: i2.length ? { minH: 120 } : { grow: 1 }, side: (e3) => {
        e3.lay.gap = 6, e3.lay.justify = `start`, e3.lay.align = `center`, e3.add(new M(r2, {}, { ...de(r2.fs(`x3`)), align: `center` }, 1.25, 0, l(`ui.quest.emptyTitle`))).setWrap(c2), e3.add(new M(r2, {}, { ...de(r2.fs(`md`), o3 && !d3 ? T.gold200 : `#ffffff`, 3), align: `center` }, 1.4, 0, f2)).setWrap(c2);
      } }));
      else {
        let e3 = I2.add(new lt(r2, () => `art/quest-board`, ``, { title: l(`ui.quest.emptyTitle`), sub: f2 }, { center: true }));
        i2.length || (e3.lay.h = void 0, e3.lay.grow = 1, e3.lay.minH = S2(s3 ? 125.6 : 230));
      }
      if (i2.length) {
        let n4 = I2.add(new A(r2, { dir: `row`, align: `start`, gap: 16, pad: p2 ? 0 : [0, t3[1], t3[2], t3[3]] })), a4 = E2(n4.add(new L(r2, { grow: 1, shrink: 1, w: 0 }, l(`ui.quest.available`))));
        if (d3) {
          let e3 = n4.add(new A(r2, { dir: `col`, align: `stretch`, gap: 12, w: 220, shrink: 0, pad: [6, 0, 0, 0] })), t4 = e3.add(new ae(r2, { dir: `col`, align: `center`, gap: 4, pad: [8, 12] }, `q-next-story`, { r: se.lg, fill: [[0, `#fff7dc`], [1, `#ffeec0`]], drop: [[2, 0, ie(0.12)]] }));
          t4.add(new O(r2, {}, { px: ye(r2, 17), weight: 800, color: T.gold900 }, l(`ui.quest.nextStory`)));
          let i3 = t4.add(new A(r2, { dir: `row`, align: `center`, gap: 6 }));
          i3.add(new ce(r2, 20, `padlock`)), i3.add(new M(r2, { shrink: 1 }, { px: ye(r2, 16), weight: 800, color: j.title }, 1.3, 0, o3)).setWrap(170);
          let a5 = e3.add(new A(r2, { dir: `row`, justify: `center`, gap: 18 }));
          for (let [e4, t5, n5] of [[`drum`, `ui.win.activity`, () => h(`activity`, true)], [`treasure-map`, `ui.win.map`, () => h(`map`, true)]]) {
            if (e4 === `drum` && !C(`activity`)) continue;
            let i4 = a5.add(new A(r2, { dir: `col`, align: `center`, gap: 2 }));
            i4.add(new _e(r2, {}, { size: 64, icon: e4 })), i4.add(new O(r2, {}, { px: ye(r2, 15), weight: 800, color: j.title }, l(t5))), i4.onTap(n5);
          }
        }
        let c3 = e2.inner() - (p2 ? 0 : t3[1] + t3[3]) - (d3 ? 236 : 0);
        i2.slice(0, 3).forEach((e3, t4, n5) => a4.body.add(p2 ? new Tt(r2, e3, () => q(e3), true) : new mt(r2, e3, c3, () => q(e3), t4 < n5.length - 1)));
        let u3 = a4.body.add(new A(r2, { dir: `row`, justify: `center`, pad: [4, 0, 0, 0] })).add(new ae(r2, { dir: `row`, align: `center`, gap: s3 ? 10 : 18, pad: s3 ? [4, 12] : [4, 16] }, `mau-chip`, ve));
        for (let [e3, t4] of [[`…`, `ui.quest.legend.doing`], [`?`, `ui.quest.legend.turnIn`], [`!`, `ui.quest.legend.take`]]) {
          let n5 = u3.add(new A(r2, { dir: `row`, align: `center`, gap: 6 }));
          n5.add(G(r2, e3, s3 ? 20 : 24)), n5.add(new O(r2, {}, { px: r2.fs(`sm`), weight: 700, color: j.title }, l(t4)));
        }
      }
    }
    if (!n2.length && !v2) return;
    if (N2 && be2(), m2) {
      ke2(t2);
      return;
    }
    !u2 && !z2 && (z2 = H2.add(new he(r2, { w: ne2, shrink: 0 }, { content: { dir: `col`, align: `stretch` } })), H2.add(new ae(r2, { w: 1, shrink: 0 }, `q-col-line`, { r: 0, fill: `#f1f1f1` })), B2 = H2.add(new he(r2, { w: 0, grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch` } })));
    let x2 = JSON.stringify([n2.map((e3) => e3.id), i2.map((e3) => e3.id), o3, _2, !!v2, c.locale]);
    if (x2 !== le2) {
      le2 = x2;
      let t3 = F2, c2 = !!v2, f2 = () => Ce2(n2, c2);
      F2 = new A(r2, { dir: `col`, align: `stretch`, gap: p2 ? 4 : S2(14), pad: p2 ? [0, 0, 10, 0] : re2 });
      for (let [t4, [i3, o4]] of We(n2).entries()) {
        let n3 = t4 === 2 && c2;
        if (!o4.length && !n3) continue;
        let l2 = E2(F2.add(new L(r2, {}, i3)));
        if (o4.forEach((t5, i4) => {
          if (u2) {
            let n4 = l2.body.add(new wt(r2, t5, k2.navW, D2, () => {
              a2.sel === t5.id && n4.selected || (a2.sel = t5.id, e2.scene.events.once(`postupdate`, () => {
                n4.c.active && e2.body.reveal(n4);
              }));
            }));
            V(n4, () => {
              n4.expand(f2() === t5.id);
            }, (t6) => e2.crash(t6)), d2?.id === t5.id && e2.scene.events.once(`postupdate`, () => {
              n4.c.active && e2.body.reveal(n4);
            });
            return;
          }
          let s3 = l2.body.add(new pt(r2, t5, k2.navW, d2?.id === t5.id, () => {
            a2.sel = t5.id;
          }, i4 < o4.length - 1 || n3));
          V(s3, () => {
            s3.set({ selected: f2() === t5.id });
          }, (t6) => e2.crash(t6)), d2?.id === t5.id && e2.scene.events.once(`postupdate`, () => {
            s3.c.active && z2?.reveal(s3);
          });
        }), n3) {
          if (u2) {
            let t5 = l2.body.add(new It(r2, k2.navW, s2, () => {
              a2.sel === `@th` && t5.selected || (a2.sel = `@th`, e2.scene.events.once(`postupdate`, () => {
                t5.c.active && e2.body.reveal(t5);
              }));
            }));
            V(t5, () => {
              t5.expand(f2() === `@th`);
            }, (t6) => e2.crash(t6)), y2 && e2.scene.events.once(`postupdate`, () => {
              t5.c.active && e2.body.reveal(t5);
            });
          } else {
            let t5 = l2.body.add(new Mt(r2, k2.navW, y2, () => {
              a2.sel = `@th`;
            }));
            V(t5, () => {
              t5.set({ selected: f2() === `@th` });
            }, (t6) => e2.crash(t6)), y2 && e2.scene.events.once(`postupdate`, () => {
              t5.c.active && z2?.reveal(t5);
            });
          }
        }
      }
      if (o3 && F2.add(new M(r2, {}, { px: r2.fs(`sm`), weight: 700, color: T.gold800 }, 1.4, 0, o3)).setWrap(k2.navW), i2.length) {
        let e3 = E2(F2.add(new L(r2, {}, l(`ui.quest.available`))));
        i2.forEach((t4, n3) => e3.body.add(u2 ? new Tt(r2, t4, () => q(t4)) : new mt(r2, t4, k2.navW, () => q(t4), n3 < i2.length - 1)));
      }
      t3 && (t3.parent?.remove(t3), oe(F2)), (z2?.content ?? H2).add(F2);
    }
    if (u2) return;
    let te2 = y2 && v2 ? JSON.stringify([`@th`, _2, c.locale]) : g2 ? JSON.stringify([g2.id, _2, f.name, c.locale]) : `-`;
    if (te2 === fe2) return;
    fe2 = te2;
    let w2 = !!I2;
    if (I2 && I2.parent?.remove(I2), I2 = (B2?.content ?? H2).add(new A(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })), w2 && oe(I2), B2?.keyed(y2 ? `@th` : g2?.id), y2 && v2) {
      I2.add(Nt(r2)), Pt(r2, I2, k2.detailW, s2);
      return;
    }
    g2 && (I2.add(De2(g2, true)), St(r2, I2, g2, k2.detailW, D2, (e3) => Ct(e3, g2, D2)));
  }
  function ke2({ active: t2, avail: n2, lockTxt: i2, sect: o3, th: u3, thSel: d2, q: p3 }) {
    let m3 = d2 && u3 ? `@th` : p3?.id, h2 = JSON.stringify([t2.map((e3) => e3.id), n2.map((e3) => e3.id), i2, o3, !!u3, c.locale, m3 ?? ``, f.name]);
    if (h2 === P2) return;
    let g2 = P2 !== `` && m3 !== ge2;
    P2 = h2, ge2 = m3, H2.clear();
    let _2 = k2.navW, v2 = S2(5.8), y2 = _2 - v2 * 2, b2 = y2 - S2(7.6) - S2(15), x2 = H2.add(new Ae(r2, {}, () => e2.bodyMax())), ee2 = m3 === `@th` ? x2.add(Nt(r2)) : p3 ? x2.add(De2(p3, false)) : null;
    ee2 && x2.soften(ee2, S2(96));
    let C2 = x2.add(new A(r2, { dir: `col`, align: `stretch`, gap: S2(8), pad: [S2(6), v2, S2(10), v2] })), te2 = C2.add(new ae(r2, { dir: `col`, align: `stretch`, pad: [S2(4), S2(15), S2(8), S2(7.6)] }, `q-open-${Math.round(S2(11))}`, { r: S2(11), fill: $.open }));
    m3 === `@th` ? Pt(r2, te2, b2, s2) : p3 && St(r2, te2, p3, b2, D2, (e3) => Ct(e3, p3, D2));
    let w2 = (e3) => {
      a2.sel = e3;
    };
    for (let [e3, [n3, i3]] of We(t2).entries()) {
      let t3 = i3.filter((e4) => e4.id !== m3), a3 = e3 === 2 && !!u3 && m3 !== `@th`;
      if (!t3.length && !a3) continue;
      let o4 = E2(C2.add(new L(r2, {}, n3)));
      t3.forEach((e4, n4) => o4.body.add(new pt(r2, e4, y2, false, () => w2(e4.id), n4 < t3.length - 1 || a3))), a3 && o4.body.add(new Mt(r2, y2, false, () => w2(`@th`)));
    }
    if (i2 && C2.add(new M(r2, {}, { px: Z(r2, 12), weight: 700, color: T.gold800 }, 1.4, 0, i2)).setWrap(y2), n2.length) {
      let e3 = E2(C2.add(new L(r2, {}, l(`ui.quest.available`))));
      n2.forEach((t3, i3) => e3.body.add(new mt(r2, t3, y2, () => q(t3), i3 < n2.length - 1)));
    }
    oe(H2), g2 && e2.body.toStart();
  }
  function je2({ active: e3, avail: t2, sect: n2, th: i2, thSel: a3, on: o3 }) {
    let u3 = e3.length ? void 0 : t2[0], f2 = m2 ? a3 && i2 ? `@th` : o3 : void 0, p3 = f2 ? `phone|${typeof f2 == `string` ? f2 : f2.id}|${c.locale}` : e3.length || i2 ? `` : `-|${u3?.id ?? ``}|${n2}`;
    if (p3 === pe2) return;
    if (pe2 = p3, U2.clear(), f2) {
      let e4 = U2.add(new A(r2, { dir: `row`, align: `center`, justify: `center`, grow: 1 }));
      typeof f2 == `string` ? Ft(r2, e4, s2) : bt(r2, e4, f2, D2), U2.shown = true;
      return;
    }
    if (!p3) {
      U2.shown = false;
      return;
    }
    let g2 = !u3 && ee();
    C(`activity`) && U2.add(new R(r2, {}, { size: d.ctl, variant: `line`, icon: `drum`, text: l(`ui.win.activity`) }, () => h(`activity`, true))), (u3 || g2) && U2.add(new R(r2, {}, { size: d.ctl, variant: `line`, icon: `treasure-map`, text: l(`ui.win.map`) }, () => h(`map`, true))), U2.add(new A(r2, { grow: 1 })), U2.add(u3 ? new R(r2, {}, { size: d.ctl, variant: `gold`, icon: `compass`, text: l(`ui.quest.goTalk`, { name: x(u3.giver, n2) }) }, () => q(u3, false)) : g2 ? new R(r2, {}, { size: d.ctl, variant: `gold`, icon: `meditation`, text: l(`ui.win.tuLuyen`) }, () => _(`canhGioi`)) : new R(r2, {}, { size: d.ctl, variant: `gold`, icon: `treasure-map`, text: l(`ui.win.map`) }, () => h(`map`, true))), U2.shown = true;
  }
  function Ne2(t2, i2, a3) {
    let o3 = y(f), s3 = t2.minLevel, c2 = u2 ? 24 : 30, m3 = (e3) => (t3) => new Me(t3, {}, n(e3).realm, c2), v2 = Se(), x2 = v2?.go, S3 = [...x2 ? [{ icon: `crossed-swords`, text: l(`ui.ll.title`), sub: v2.sub, go: () => {
      x2.run(), d.touch && (g.windows.quests = false);
    } }] : [], { icon: `meditation`, text: l(`ui.win.tuLuyen`), sub: l(`ui.quest.wayTl`), go: () => _(`canhGioi`) }, ...C(`activity`) ? [{ icon: `drum`, text: l(`ui.win.activity`), sub: l(`ui.quest.wayAct`), go: () => h(`activity`, true) }] : []];
    return new ze(r2, { art: Ye(t2), icon: `scroll-quill`, lock: true, kicker: l(`ui.quest.main`), name: Ue(t2), sub: i2, gate: { cap: l(`ui.tl.lock.gate`), rows: [{ lead: m3(o3), text: l(`ui.tl.lock.now`, { realm: b(o3) }) }, { lead: m3(s3), text: l(`ui.tl.lock.need`, { realm: b(s3) }), tone: `need` }] }, ways: { cap: l(`ui.quest.waysCap`), rows: S3 } }, { width: () => e2.inner() - a3, minH: () => p2 ? 0 : 340 });
  }
}
export { Lt as win };
