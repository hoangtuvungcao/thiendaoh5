// Thiên Kiếp Lục — src/game/windows/FriendsAndSocialWindow.js
import { $ as e } from "../core/client.js";
import { Qs as t, ip as n } from "../data/maps.js";
import { at as r } from "../data/companion.v2.js";
import { o as i, p as a, t as o } from "../core/sworn.js";
import { a as s, i as c, r as l, t as u } from "../data/mentor.js";
import { n as d, o as f } from "../data/artIndex.js";
import { _ as p, a as m, d as h, t as g, v as _ } from "../core/i18nTranslator.js";
import { c as v, r as y } from "../core/gameSessionStore.js";
import { d as b, u as x } from "../core/responsiveUiScaler.js";
import { a as S, n as C, o as w, y as T } from "../hud/social.js";
import { t as E } from "../data/vietnameseDisplayNames.js";
import { t as D, u as ee } from "../data/shared.js";
import { a as O } from "../core/indexClient.js";
import { Z as te, o as k } from "../network/net.js";
import { h as A, m as j } from "../hud/PartyAndTargetFramesHud.js";
import { C as M } from "../ui/copy.js";
import "../core/assets.js";
import { L as ne, P as re, Q as N, R as ie, U as ae, ct as oe, dt as se, i as P, n as F, r as I, rt as L, tt as R, ut as ce } from "../ui/canvasFlexLayoutNode.js";
import { r as z } from "../ui/parts.js";
import { N as le } from "../ui/layout.js";
import { F as ue, M as de, S as fe, _ as pe, c as B, y as me } from "../ui/pop.js";
import { a as he, r as ge } from "../ui/scroll.js";
import { t as _e, u as ve } from "../ui/portrait.js";
import { O as ye, _ as be, c as xe, d as Se, f as Ce, i as we, m as Te, n as Ee, o as De, t as V } from "../ui/canvasButtonsAndInputs.js";
import { At as Oe, Dt as H, F as ke, Ht as Ae, J as je, Mt as Me, Q as Ne, U as Pe, V as Fe, _t as Ie, at as Le, dt as Re, f as ze, h as Be, it as Ve, k as He, kt as U, o as Ue, p as We, rt as Ge, yt as W, zt as Ke } from "../ui/window.js";
import { Q as qe, bi as Je, di as Ye, t as Xe, ui as Ze, xi as Qe, yi as $e } from "../data/itemsAndEquipmentCatalog.js";
import { o as et } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as tt } from "../data/reward.js";
import { t as nt } from "../ui/bar.js";
import { a as rt } from "../data/cultivationFormulasCatalog.js";
import { u as it } from "../engine/char.js";
import { C as at, S as G, _ as ot, i as st, y as ct } from "../ui/social.js";
import { o as lt } from "../data/sectMartialSkillsCatalog.js";
import { A as ut, C as dt, D as ft, E as pt, O as mt, S as ht, T as gt, _ as _t, a as vt, b as yt, c as bt, d as xt, f as St, g as Ct, h as wt, i as Tt, j as Et, k as Dt, l as Ot, m as kt, n as At, o as jt, p as Mt, r as Nt, s as Pt, t as Ft, u as It, v as Lt, w as Rt, x as zt, y as Bt } from "../core/friends.js";
import { o as Vt } from "../shared/liveops.js";
import { m as Ht, o as Ut } from "../shared/exchange.js";
import { t as Wt } from "./CharacterEquipmentWindow.js";
import { i as Gt } from "../core/forge.js";
import "../ui/bag.js";
import { i as K, n as q, r as J, t as Kt } from "../shared/strip.js";
import { l as qt, o as Jt, s as Yt } from "../ui/haloStage.js";
import { y as Xt } from "../shared/stage.js";
import { t as Zt } from "../shared/stage.v2.js";
function Qt() {
  return e({ q: ``, find: false, edit: false, enemyEdit: false, mentorEdit: false, sel: null, swornName: `` });
}
function $t() {
  return { add: new A(), gift: new A(), ask: new A(), bounty: new A(), sworn: new A() };
}
var en = `#141a3c`, tn = oe(N.rose700, 70, N.navy900), nn = 14211811, Y = (e2, t2) => K() || _.short ? t2 : e2, X = (e2) => ({ h: q(e2, Y(46, 44.4)), av: q(e2, Y(46, 40)), name: J(e2, Y(13, 12.5)), sub: J(e2, Y(11, 10.4)), num: J(e2, Y(12.5, 11.5)), icon: q(e2, Y(18, 19)), disc: q(e2, Y(42, 40)) }), rn = { r: L.pill, fill: [[0, `#ffffff`], [1, `#dfe4ee`]], drop: [[1, 2, se(0.16)]] };
function Z(e2, t2, n2) {
  if (_.short || !(t2 > 0)) return e2;
  let r2 = () => {
    e2.lay.h = t2, n2 && (e2.lay.w = n2, e2.lay.minW = n2);
  }, i2 = e2;
  if (typeof i2.set == `function`) {
    let t3 = i2.set.bind(e2);
    i2.set = (e3) => {
      let n3 = t3(e3);
      return r2(), n3;
    };
  }
  return r2(), e2;
}
function an(e2, t2, n2, r2, i2 = {}) {
  let a2 = X(e2).disc;
  return Z(new V(e2, { shrink: 0 }, { size: _.row, variant: `line`, icon: t2, tip: n2, round: true, iconSize: Math.round(a2 * 0.58), dims: { h: a2, w: a2 }, ...i2 }, r2), a2, a2);
}
function on(e2, t2, n2, r2) {
  let i2 = q(e2, Y(37, 40));
  return Z(new V(e2, {}, { size: _.row, variant: `line`, icon: t2 ? `check-mark` : `feather`, selected: t2, text: p(t2 ? `ui.friend.editDone` : `ui.friend.edit`), ..._.short ? {} : { px: J(e2, Y(14.5, 11.8)), iconSize: Math.round(q(e2, Y(24, 18))), dims: { h: i2, pad: [0, q(e2, Y(14, 5))], gap: q(e2, Y(6, 4)) } } }, n2), i2, r2);
}
var sn = class extends I {
  name;
  sub;
  note;
  trail;
  end;
  text;
  bg;
  face;
  dot;
  av;
  rule;
  constructor(e2, t2, n2) {
    let r2 = X(e2), i2 = K() || _.short, a2 = r2.av - 6;
    super(e2, { dir: `row`, align: `center`, gap: q(e2, Y(7, 8)), minH: r2.h, pad: [2, q(e2, Y(7.5, 2.5)), 2, q(e2, Y(10, 2.5))], ...t2 }), this.av = a2, this.rule = this.scene.add.rectangle(0, 0, 1, 1, nn).setOrigin(0, 0), this.c.addAt(this.rule, 0), this.bg = this.add(new P(e2, { abs: { x: 0, y: 0 } }, ``, null));
    let o2 = this.add(new I(e2, { w: r2.av, h: r2.av, shrink: 0 }));
    o2.add(new P(e2, { abs: { x: 0, y: 0 }, w: r2.av, h: r2.av }, `fr-ring${Math.round(r2.av)}`, rn)), this.face = o2.add(new _e(e2, { abs: { x: 3, y: 3 } }, { size: a2, ring: `none` }));
    let s2 = q(e2, Y(10, 9));
    this.dot = o2.add(new P(e2, { abs: { x: r2.av - s2 + 1, y: i2 ? r2.av - s2 : 0 }, w: s2, h: s2 }, `fr-online`, { r: L.pill, border: [1.5, `#ffffff`], fill: N.jade400 })), this.text = this.add(new I(e2, { dir: `col`, gap: q(e2, Y(2, 2)), grow: 1, shrink: 1, w: 0, align: `stretch` })), this.name = this.text.add(new F(e2, { shrink: 1 }, { px: r2.name, weight: 800, color: en }));
    let c2 = this.text.add(new Ze(e2, {}, { gap: q(e2, Y(8, 3)), rowGap: 1 }));
    this.sub = c2.add(new W(e2, {}, { px: r2.sub, weight: 700, color: R.sub }, ``, 1.25)), this.note = c2.add(new W(e2, {}, { px: r2.sub, weight: 500, color: R.sub }, ``, 1.25)), this.trail = this.add(new I(e2, { dir: `row`, align: `center`, gap: q(e2, 6) })), this.end = this.add(new I(e2, { dir: `row`, align: `center`, gap: q(e2, 6), pad: [0, 0, 0, q(e2, Y(4, 6))] })), n2 && this.onTap(() => n2(this));
  }
  set(e2) {
    this.face.set({ name: e2.name, sect: e2.sect, gender: e2.gender, realm: e2.realm, size: this.av, ring: `none` }), this.face.c.setAlpha(e2.online === false ? 0.75 : 1), this.dot.shown = !!e2.online, this.name.text !== e2.name && (this.name.text = e2.name);
    let t2 = (K() || _.short) && e2.sub && e2.note ? ` ·` : ``;
    return this.sub.text = e2.sub.replaceAll(` `, ` `) + t2, this.sub.shown = !!e2.sub, this.sub.style({ weight: e2.subColor ? 700 : 500, color: e2.subColor ?? R.sub }), this.note.text = e2.note?.replaceAll(` `, ` `) ?? ``, this.note.shown = !!e2.note, this.bg.setSkin(e2.selected ? `fr-sel` : ``, e2.selected ? { r: L.lg, fill: ce(N.gold300, 0.32) } : null), this.c.setAlpha(e2.dim ? 0.6 : 1), this;
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2);
    let i2 = this.k, a2 = Math.max(1, Math.round(i2)), o2 = this.text.x;
    this.rule.setSize(Math.max(1, Math.round((n2 - o2) * i2)), a2).setPosition(Math.round(o2 * i2), Math.round(r2 * i2) - a2);
  }
};
function cn(e2) {
  let t2 = St(T.friends, e2.q);
  return t2.find((t3) => t3.name === e2.sel) ?? t2.find((e3) => e3.online) ?? t2.find((e3) => !e3.online);
}
var ln = (e2) => G(e2, e2.online ? e2.map ? E.map(e2.map) : `` : _t(e2)), Q = (e2, t2) => K() || _.short ? t2 : e2, un = () => [[`hearts`, p(`ui.friend.intimacyTip`, { need: 520 })], [`rose`, p(`ui.friend.giftTip`, { need: 520 })]];
function dn(e2, t2, n2, r2) {
  if (_.short || !f(`art/win-friends`)) return null;
  let i2 = K();
  return t2.add(new Kt(e2.root, { url: d(`art/win-friends`), focus: [0.5, 0.5], title: n2, veil: `20,58,106`, h: i2 ? 67 : 85, r: 0, px: i2 ? 16.5 : 25, ls: i2 ? -0.4 : -0.9, padX: i2 ? 10.8 : 21, padB: i2 ? 3.6 : 9.8, ...r2 ? { coin: { d: i2 ? 28 : 40, r: i2 ? 2.5 : 8, y: i2 ? 3.6 : 4.5, title: n2, rules: r2 } } : {} }));
}
function fn(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = _.narrow, s2 = dn(e2, t2, () => p(`ui.friend.tabList`), un);
  s2 && (t2.lay.gap = q(i2, Q(5, 8)));
  let c2 = t2.add(new I(i2, { dir: `col`, align: `stretch`, gap: q(i2, 6) })), l2 = q(i2, Q(37, 40)), u2 = J(i2, Q(14.5, 11.8)), d2 = Math.round(q(i2, Q(24, 18))), f2 = _.short ? {} : { px: u2, iconSize: d2, dims: { h: l2, pad: [0, q(i2, Q(14, 5))], gap: q(i2, Q(6, 4)) } }, m2 = (e3) => K() ? q(i2, e3) : void 0;
  H(c2, () => `${o2 && (n2.find || !!n2.q.trim())}|${n2.edit}|${!!T.friends?.length}`, () => {
    let e3 = c2.add(new I(i2, { dir: `row`, align: `center`, gap: q(i2, Q(11, 5.4)) })), t3 = e3.add(new F(i2, { shrink: 0 }, { px: J(i2, Q(16.5, 15)), weight: 800, color: en }));
    U(t3, () => {
      t3.text = `${T.friends?.length ?? 0}/50`;
    }, a2), s2 || e3.add(new Pe(i2, {}, p(`ui.friend.intimacy`), un, 24));
    let u3 = !!T.friends?.length, d3 = (e4) => new Qe(i2, e4, { value: n2.q, size: `sm`, icon: `magnifying-glass`, placeholder: p(`ui.friend.search`), maxlength: 24, onInput: (e5) => {
      n2.q = e5;
    }, ..._.short ? {} : { h: l2, px: J(i2, Q(13, 12)) } });
    if (u3 && !o2 && (e3.add(new I(i2, { w: q(i2, 20) })), e3.add(d3({ w: 265, shrink: 1, minW: 120 }))), u3 && o2) {
      let t4 = n2.find || !!n2.q.trim(), r3 = e3.add(an(i2, ``, p(`ui.friend.search`), () => {
        t4 ? (n2.q = ``, n2.find = false) : n2.find = true;
      }, { selected: t4 })), a3 = Math.round(X(i2).disc * 0.5), o3 = r3.add(new ve(i2, a3, N.navy800));
      o3.lay.abs = { x: (X(i2).disc - a3) / 2, y: (X(i2).disc - a3) / 2 };
    }
    if (e3.add(new I(i2, { grow: 1 })), !n2.edit) {
      let t4 = e3.add(Z(new V(i2, {}, { size: _.row, variant: `line`, icon: `three-friends`, text: p(`ui.party.inviteAll`), tip: p(`ui.friend.partyAllTip`), ...f2 }, () => et(wt().map((e4) => e4.name))), l2, m2(99)));
      U(t4, () => {
        t4.shown = wt().length > 1;
      }, a2);
    }
    if (u3 && e3.add(on(i2, n2.edit, () => {
      n2.edit = !n2.edit, B();
    }, n2.edit ? void 0 : m2(62))), !n2.edit && u3) {
      let t4 = e3.add(Z(new V(i2, {}, { size: _.row, variant: `gold`, icon: `heart-plus`, text: p(`ui.pmenu.friend`), ...f2, reason: p(`ui.friend.fullTip`, { max: 50 }) }, () => bn(t4, r2)), l2, m2(86)));
      U(t4, () => {
        t4.set({ busy: r2.add.on, disabled: xt() });
      }, a2);
    }
    if (u3 && o2 && (n2.find || n2.q.trim())) {
      let e4 = c2.add(d3({}));
      n2.find && !n2.q && e4.focus();
    }
  }, a2);
  let h2 = t2.add(new I(i2, { dir: `col`, align: `stretch` }));
  H(h2, () => `${JSON.stringify(T.friendReqs)}|${n2.edit}|${xt()}`, () => {
    if (h2.shown = !!T.friendReqs.length && !n2.edit, !h2.shown) return;
    pn(h2, p(`ui.friend.secReqs`, { n: T.friendReqs.length }));
    let e3 = X(i2), t3 = _.short ? {} : { px: J(i2, Q(13, 11.5)), dims: { h: e3.disc, pad: [0, q(i2, Q(12, 8))] } };
    for (let n3 of T.friendReqs) {
      let r3 = h2.add(new sn(i2, {}, (e4) => ct(e4, n3.name)));
      U(r3, () => {
        r3.set({ name: n3.name, sect: n3.sect, gender: n3.gender, realm: n3.realm, ...G(n3, p(`ui.friend.reqAt`, { time: g(O.sec, n3.at) })) });
      }, a2), r3.end.add(Z(new V(i2, {}, { size: _.row, variant: `line`, text: p(`ui.invite.decline`), ...t3 }, () => At(n3.name, false)), e3.disc)), r3.end.add(Z(new V(i2, {}, { size: _.row, variant: `gold`, text: p(`ui.invite.accept`), disabled: xt(), reason: p(`ui.friend.fullTip`, { max: 50 }), ...t3 }, () => At(n3.name, true)), e3.disc));
    }
  }, a2);
  let v2 = t2.add(o2 ? new I(i2, { dir: `col`, align: `stretch` }) : new Wt(i2, { dir: `col`, align: `stretch` }, () => Math.max(80, e2.bodyMax(t2) - [s2, c2, h2].filter((e3) => !!e3?.shown).reduce((e3, n3) => e3 + n3.mh + (t2.lay.gap ?? 0), 0)), true));
  H(v2, () => T.friends ? T.friends.length ? `list` : `empty` : `load`, () => {
    if (!T.friends) {
      v2.add(new Te(i2, {}, { rows: 4, avatar: true, retry: () => k(`friendList`, {}) }));
      return;
    }
    if (!T.friends.length) {
      let e3 = v2.add(new De(i2, {}, { glyph: `three-friends`, title: p(`ui.friend.none`), hint: p(`ui.friend.noneHint`) })).act.add(new V(i2, {}, { size: _.ctl, variant: `gold`, icon: `heart-plus`, text: p(`ui.pmenu.friend`) }, () => bn(e3, r2)));
      return;
    }
    let t3 = v2.add(new I(i2, { dir: `row`, align: `stretch`, gap: 8, grow: 1, shrink: 1 })), s3 = (o2 ? null : t3.add(new ge(i2, { grow: 1, shrink: 1, w: 0 }, { content: { dir: `col`, align: `stretch`, gap: 0 } })))?.content ?? t3.add(new I(i2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1, w: 0 })), c3 = /* @__PURE__ */ new Map();
    if (H(s3, () => JSON.stringify([St(T.friends, n2.q), n2.edit, w(y.name).size]), () => {
      c3.clear();
      let t4 = St(T.friends, n2.q), a3 = t4.filter((e3) => e3.online), l4 = t4.filter((e3) => !e3.online), u4 = w(y.name), d4 = (t5, a4) => {
        if (t5.length) {
          pn(s3, a4);
          for (let a5 of t5) {
            let t6 = s3.add(new sn(i2, {}, () => {
              n2.edit || (n2.sel = a5.name, o2 && yn(e2, t6, n2, r2));
            }));
            c3.set(a5.name, { pr: t6, f: a5 }), mn(i2, t6, a5, u4.has(a5.name), n2.edit);
          }
        }
      };
      d4(a3, p(`ui.friend.secOnline`, { n: a3.length })), d4(l4, p(`ui.friend.secOffline`, { n: l4.length })), t4.length || s3.add(new De(i2, {}, { icon: `magnifying-glass`, title: p(`ui.friend.searchNone`, { q: n2.q.trim() }) }));
    }, a2), U(s3, () => {
      let e3 = o2 ? `` : cn(n2)?.name;
      for (let [t4, { pr: n3, f: r3 }] of c3) n3.set({ name: t4, sect: r3.sect, gender: r3.gender, realm: r3.realm, online: r3.online, ...ln(r3), selected: t4 === e3 });
    }, a2), o2) return;
    let l3 = _.mid ? 250 : 350, u3 = t3.add(new ge(i2, { w: l3, shrink: 0 }, { content: { dir: `col`, align: `stretch`, gap: 0 } })), d3 = u3.content;
    H(d3, () => JSON.stringify([cn(n2), w(y.name).has(cn(n2)?.name ?? ``)]), () => {
      let e3 = cn(n2);
      if (u3.keyed(e3?.name), !e3) return;
      gn(i2, d3, e3, l3, () => u3.h);
      let t4 = d3.add(new I(i2, { dir: `row`, align: `center`, gap: 11, pad: [q(i2, 12), 2, 2, 2] }));
      vn(i2, t4, e3, r2, a2);
    }, a2);
  }, a2);
}
function pn(e2, t2) {
  let n2 = e2.root, r2 = Ne(e2, t2, void 0, { px: J(n2, Q(15, 14)), pip: q(n2, 11) });
  return r2.lay.pad = [q(n2, Q(8, 7)), 0, q(n2, Q(5, 5)), q(n2, 2)], r2;
}
function mn(e2, t2, n2, r2, i2) {
  let a2 = X(e2), o2 = t2.trail;
  if (r2 && o2.add(new be(e2, {}, { text: p(`ui.friend.sameParty`), color: N.jade600, icon: `three-friends` })), n2.bond) {
    let t3 = o2.add(new I(e2, { dir: `row`, align: `center`, gap: q(e2, 4) }));
    t3.add(new z(e2, a2.icon, `knot`)), t3.add(new F(e2, {}, { px: a2.num, weight: 800, color: N.pink600 }, p(`ui.friend.bond`)));
  } else if (n2.intimacy) {
    let t3 = n2.intimacy, r3 = t3 >= 520, i3 = o2.add(new I(e2, { dir: `row`, align: `center`, gap: q(e2, 4) }));
    i3.add(new z(e2, a2.icon, r3 ? `knot` : `hearts`)), i3.add(new F(e2, {}, { px: a2.num, weight: 800, color: tn }, String(t3))), at(i3, ``, Et(t3));
  }
  i2 ? t2.end.add(Z(new we(e2, { shrink: 0 }, { size: _.row, variant: `line`, icon: `trash-can`, round: true, confirm: p(`ui.friend.remove`), iconSize: Math.round(a2.disc * 0.55), dims: { h: a2.disc, w: a2.disc } }, () => k(`friendRemove`, { name: n2.name })), a2.disc, a2.disc)) : n2.online && t2.end.add(an(e2, `chat-bubble`, p(`ui.pmenu.whisper`), () => te(n2.name)));
}
var hn = class extends I {
  room;
  want() {
    let e2 = this.parent;
    return this.room && e2 ? Math.floor(this.room() - (e2.mh - this.mh)) : 0;
  }
  measure() {
    let e2 = this.want();
    e2 > 0 && (this.lay.minH = e2), super.measure();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids[0];
    i2.lay.w = n2, i2.lay.h = r2, i2.measure(), super.arrange(e2, t2, n2, r2);
    let a2 = this.want();
    a2 > 0 && Math.abs(a2 - (this.lay.minH ?? 0)) >= 2 && $e(this);
  }
};
function gn(e2, t2, n2, i2, a2) {
  let o2 = !!a2, s2 = w(y.name), c2 = o2 ? 275 : Math.round(q(e2, 170)), l2 = q(e2, Q(10, 8)), u2 = t2.add(new hn(e2, { dir: `col`, align: `center`, justify: `end`, minH: o2 ? 288 : q(e2, 200), pad: [0, l2, q(e2, Q(9, 6)), l2] }));
  u2.room = a2;
  let d2 = u2.add(new it(e2, { abs: { x: 0, y: 0 } }, pt(n2), n2.online ? N.jade400 : N.navy300));
  d2.card = { r: 0, f: 0 }, n2.sect && n2.gender && u2.add(new st(e2, {}, j(n2), c2, !n2.online));
  let f2 = u2.add(new I(e2, { abs: { x: q(e2, Q(13.5, 8)), y: q(e2, Q(10, 6)) }, dir: `col`, align: `start`, gap: 1 })), m2 = f2.add(new de(e2, {}, ue(J(e2, Q(16.5, 14)), `#ffffff`, 4), 1.15, 2, n2.name)), h2 = f2.add(new de(e2, {}, ue(J(e2, Q(11.7, 10.5)), `#ffffff`, 3), 1.25, 0, `${ee(n2).replaceAll(` `, ` `)}${n2.sect ? ` · ${E.sect(n2.sect)}` : ``}`)), g2 = u2.add(new I(e2, { abs: { r: q(e2, Q(5, 6)), y: q(e2, Q(7, 6)) }, dir: `col`, align: `end`, gap: 4 })), v2 = { px: J(e2, Q(13.5, 11)), icon: Math.round(q(e2, Q(22, 18))), h: q(e2, Q(31, 26)), pad: [0, q(e2, Q(10, 8)), 0, q(e2, Q(6, 5))], gap: q(e2, 4) };
  n2.bond && g2.add(_n(Ge(e2, `knot`, p(`ui.friend.bond`), {}, `sm`, v2), N.pink600)), s2.has(n2.name) && g2.add(_n(Ge(e2, `three-friends`, p(`ui.friend.sameParty`), {}, `sm`, v2), N.jade600));
  let b2 = () => g2.kids.length ? (g2.measure(), g2.mw + q(e2, 8)) : 0;
  (() => {
    let t3 = i2 - q(e2, Q(13.5, 8)) - q(e2, Q(5, 6)) - b2();
    m2.setWrap(t3), h2.setWrap(t3);
  })();
  let x2 = { px: J(e2, Q(13.3, 11)), icon: Math.round(q(e2, Q(26, 20))), h: q(e2, Q(34, 28)), pad: [0, q(e2, Q(12, 9)), 0, q(e2, Q(5, 4))], gap: q(e2, 5) }, S2 = u2.add(new I(e2, { abs: { x: q(e2, Q(10, 8)), b: q(e2, Q(5, 6)) } }));
  Pt(n2) ? S2.add(Z(new V(e2, {}, { size: _.row, variant: `line`, icon: `compass`, text: E.map(n2.map), px: x2.px, iconSize: x2.icon, dims: { h: x2.h, pad: [0, x2.pad[1]] } }, () => {
    B(), kt(n2);
  }), x2.h)) : S2.add(Ge(e2, n2.online ? `compass` : `moon`, n2.online ? n2.map ? E.map(n2.map) : p(`ui.kit.online`) : _t(n2), {}, `sm`, x2));
  let C2 = n2.intimacy ?? 0, T2 = dt(C2), D2 = r(C2), O2 = J(e2, Q(14, 12)), te2 = t2.add(new I(e2, { dir: `row`, align: `center`, gap: q(e2, Q(10, 8)), pad: [q(e2, Q(6, 6)), q(e2, Q(8, 4)), 0, q(e2, Q(19, 4))] }));
  te2.add(new z(e2, q(e2, Q(30, 26)), C2 >= 520 || n2.bond ? `knot` : `hearts`));
  let k2 = te2.add(new I(e2, { dir: `col`, align: `stretch`, gap: q(e2, 4), grow: 1, shrink: 1 })), A2 = k2.add(new I(e2, { dir: `row`, align: `center`, justify: `between`, gap: 6 }));
  A2.add(new F(e2, { shrink: 1 }, { px: O2, weight: 800, color: en }, `${p(`ui.friend.intimacy`)}${D2 ? ` · ${p(`ui.friend.tier`, { n: D2 })}` : ``}`));
  let M2 = A2.add(new I(e2, { dir: `row`, align: `center` }));
  M2.add(new F(e2, {}, { px: O2, weight: 800, color: en }, String(C2))), T2 && M2.add(new F(e2, {}, { px: O2, weight: 800, color: R.sub }, `/${T2}`)), k2.add(new rt(e2, { h: q(e2, Q(10, 8)) }, { value: T2 ? C2 / T2 : 1, color: N.pink500, height: `std` })), o2 ? t2.add(new de(e2, { pad: [q(e2, 6), 4, 0, q(e2, 19)] }, { px: J(e2, 12.5), weight: 500, color: R.body }, 1.4, 0, Et(C2, { bond: n2.bond, bar: true }))).setWrap(i2 - 30) : at(te2, ``, Et(C2, { bond: n2.bond, bar: true }));
}
function _n(e2, t2) {
  for (let n2 of e2.kids) n2 instanceof F && n2.style({ color: t2 });
  return e2;
}
function vn(e2, t2, n2, r2, i2) {
  let a2 = q(e2, Q(44, 40)), o2 = _.short, s2 = q(e2, Q(63, 52)), c2 = t2.add(Z(new V(e2, {}, { size: _.ctl, variant: `line`, text: `•••`, tip: p(`ui.menu.more`), ...o2 ? {} : { px: J(e2, Q(15, 12)), dims: { h: a2, w: s2 } } }, () => {
    B(), ct(c2, n2.name);
  }), a2, s2)), l2 = t2.add(Z(new V(e2, { grow: 1 }, { size: _.ctl, variant: `gold`, icon: `rose`, text: p(`ui.friend.gift`), ...o2 ? {} : { px: J(e2, Q(16.5, 13)), iconSize: Math.round(a2 * 0.62), dims: { h: a2 } } }, () => {
    let e3 = l2.scene, t3 = he(l2);
    B(), xn(e3, t3, n2.name, Mt(), 1, r2);
  }), a2));
  U(l2, () => {
    l2.set({ busy: r2.gift.on });
  }, i2);
}
function yn(e2, t2, n2, r2) {
  let i2 = cn(n2);
  i2 && Ue(e2.scene, he(t2), { width: 320, title: p(`ui.win.friends`), icon: `three-friends` }, (t3, n3, a2, o2) => {
    t3.lay.gap = 6, gn(a2, t3, i2, o2), vn(a2, n3.add(new I(a2, { dir: `row`, align: `center`, gap: 8, grow: 1 })), i2, r2, (t4) => e2.crash(t4));
  });
}
function bn(e2, t2) {
  let n2 = ``;
  ye(e2.scene, he(e2), (e3, r2, i2) => {
    let a2 = e3.add(new I(i2, { dir: `row`, align: `center`, gap: 8, pad: [0, 24, 0, 0] }));
    a2.add(new P(i2, { w: 40, h: 40, align: `center`, justify: `center` }, `fr-add-disc`, { r: L.pill, fill: `#ffffff`, border: [1.5, `#c3cad9`], drop: [[1, 3, `rgba(20,30,60,0.12)`]] })).add(new z(i2, 28, `heart-plus`)), a2.add(new F(i2, {}, { px: i2.fs(`lg`), weight: 800, color: R.title }, p(`ui.pmenu.friend`)));
    let o2 = () => {
      let e4 = n2.trim();
      e4 && (t2.add.run(() => k(`friendAdd`, { name: e4 })), B());
    }, s2 = e3.add(new Qe(i2, {}, { size: `sm`, icon: `person`, placeholder: p(`ui.friend.namePlaceholder`), maxlength: 24, onInput: (e4) => {
      n2 = e4, c2.set({ disabled: !e4.trim() });
    }, onEnter: o2 })), c2 = r2.add(new V(i2, {}, { size: _.ctl, variant: `gold`, icon: `heart-plus`, text: p(`ui.pmenu.friend`), disabled: true, reason: p(`ui.friend.namePlaceholder`) }, o2));
    s2.focus();
  }, { width: 300, place: _.dev === `phone` ? `down` : `side` });
}
function xn(e2, r2, i2, a2, o2, s2) {
  let c2 = v(a2);
  ke(e2, r2, { title: p(`ui.friend.giftTitle`, { name: i2 }), icon: `rose`, qty: o2, max: Math.max(1, Math.min(99, c2)), wide: true, stepper: true, width: 400, blocked: c2 < o2, lackSrc: qe(a2, jt), confirmLabel: p(`ui.friend.giftSend`), bareQty: true, icons: true, body: (t2, o3, c3, l2) => {
    let u2 = t2.add(new Ze(o3, {}, { width: () => l2, gap: _.narrow ? 8 : 14, justify: `center` })), d2 = [];
    for (let t3 of Ft) {
      let l3 = u2.add(new I(o3, { dir: `col`, align: `center`, gap: 4 })), f2 = l3.add(new Xe(o3, {}, { size: _.narrow ? 56 : 64, noPin: true, onselect: () => {
        t3 !== a2 && xn(e2, r2, i2, t3, 1, s2);
      } }));
      f2.item = { uid: `gift-${t3}`, id: t3, qty: v(t3) }, f2.selected = t3 === a2, f2.dim = !v(t3), t3 !== a2 && d2.push(f2), l3.add(new F(o3, {}, { px: _.narrow ? o3.fs(`sm`) : Le(o3, 15), weight: 700, color: R.title }, p(`ui.friend.giftGain`, { n: n[t3] * (t3 === a2 ? c3 : 1) })));
    }
    tt(d2);
  }, below: (e3, n2, r3, i3) => {
    if (c2 >= r3) return;
    let o3 = e3.add(new I(n2, { dir: `row`, justify: `center` })).add(new P(n2, { dir: `row`, align: `center`, gap: 6, pad: _.narrow ? [3, 9, 3, 4] : [4, 14, 4, 6] }, `mau-chip`, Fe));
    o3.add(new Ke(n2, t[a2]?.icon ?? `rose`, _.narrow ? 22 : 28)), o3.add(He(n2, i3 - 60, p(`ui.why.need`, { item: { $: `item`, id: a2 }, n: r3, have: c2 }), R.title, { px: _.narrow ? n2.fs(`sm`) : Le(n2, 15), weight: 700 }));
  }, onconfirm: (e3) => {
    let t2 = v(a2);
    s2.gift.run(() => k(`friendGift`, { name: i2, item: a2, qty: e3 }), { until: () => v(a2) < t2 }), B();
  } });
}
var $ = (e2, t2) => (pn(e2, t2), e2.add(new Ce(e2.root, {}, { bare: true }))), Sn = { r: L.lg, fill: `rgba(244,247,253,0.75)`, dash: [1.5, N.sky400, 6, 4] }, Cn = { r: L.pill, fill: [[0, `#ffffff`], [1, N.sky100]], border: [1.5, N.sky300] }, wn = [`lotus`, `book-aura`, `pagoda`];
function Tn(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3);
  Lt(), t2.c.once(`destroy`, le(3e4, Lt));
  let o2 = dn(e2, t2, () => p(`ui.friend.tabMentor`), () => [[`scroll-unfurled`, p(`ui.mentor.intro`)], ...Bt()]);
  if (!T.friends) {
    t2.add(new Te(i2, {}, { rows: 3, avatar: true, retry: () => k(`friendList`, {}) }));
    return;
  }
  let s2 = t2.add(new I(i2, { dir: `col`, align: `stretch`, gap: 10 }));
  H(s2, () => {
    let e3 = ht();
    return JSON.stringify([e3.list, e3.lv, Math.ceil(e3.cd / 36e5), e3.got, T.mentorBoard, y.mentorSeek, y.titles?.own, n2.mentorEdit]);
  }, () => En(e2, s2, n2, r2, !o2), a2);
}
function En(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = (t3) => e2.crash(t3), d2 = _.narrow, f2 = ht(), { cd: m2 } = f2, g2 = K(), v2 = (e3, n3 = R.body) => t2.add(new W(a2, {}, { px: a2.fs(`sm`), weight: 500, color: n3 }, e3, 1.4)), b2 = (e3, t3, r3, i3 = true) => {
    let o3 = e3.rows.add(new sn(a2, {}, (e4) => ct(e4, t3.name)));
    return o3.set({ name: t3.name, sect: t3.sect, gender: t3.gender, realm: t3.realm, online: t3.online, ...r3 }), i3 && t3.online && !n2.mentorEdit && o3.end.add(an(a2, `chat-bubble`, p(`ui.pmenu.whisper`), () => te(t3.name))), o3;
  }, x2 = _.short ? {} : { px: J(a2, g2 ? 11.5 : 13), dims: { h: X(a2).disc, pad: [0, q(a2, g2 ? 8 : 12)] } }, S2 = (e3, t3) => {
    n2.mentorEdit && e3.end.add(Z(new we(a2, {}, { size: _.row, variant: `line`, icon: `cross-mark`, text: p(`ui.mentor.leave`), ...x2, confirm: p(`ui.mentor.leaveConfirm`), tip: p(`ui.mentor.leaveTip`, { h: c / 36e5 }) }, () => k(`mentorLeave`, { name: t3.name })), X(a2).disc));
  }, C2 = (e3, t3, n3) => {
    let r3 = e3.rows.add(new P(a2, { dir: `row`, align: `center`, gap: 10, pad: d2 ? [6, 8] : [8, 12] }, `mentor-seat`, Sn));
    r3.add(new P(a2, { w: d2 ? 30 : 36, h: d2 ? 30 : 36, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `mentor-seat-plus`, Cn)).add(new F(a2, {}, { px: a2.fs(`x2`), weight: 800, color: N.navy700 }, `+`));
    let i3 = r3.add(new I(a2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, w: 0 }));
    return i3.add(new W(a2, {}, { px: g2 ? J(a2, 11.5) : d2 ? a2.fs(`sm`) : Le(a2, 17), weight: 700, color: R.sub }, t3, 1.35)), n3 && i3.add(new W(a2, {}, { px: g2 ? X(a2).sub : a2.fs(`xs`), weight: 500, color: R.sub }, n3, 1.4)), { trail: r3.add(new I(a2, { dir: `row`, align: `center`, gap: 6 })) };
  };
  if (f2.master || f2.pupils.length || i2) {
    let e3 = t2.add(new I(a2, { dir: `row`, align: `center`, justify: `end`, gap: 6 }));
    (f2.master || f2.pupils.length) && e3.add(on(a2, n2.mentorEdit, () => {
      n2.mentorEdit = !n2.mentorEdit;
    })), i2 && e3.add(new xe(a2, {}, p(`ui.friend.tabMentor`), [[`scroll-unfurled`, p(`ui.mentor.intro`)], ...Bt()]));
  }
  let w2 = (e3, t3, n3) => {
    let i3 = `${n3.kind ?? `mentorAsk`}:${t3}`, s2 = e3.end.add(Z(new V(a2, {}, { size: _.row, variant: `gold`, icon: n3.icon, text: n3.text, disabled: n3.disabled, reason: n3.reason, ...x2 }, () => {
      r2.ask.run(() => k(n3.kind ?? `mentorAsk`, { name: t3 }), { key: i3 });
    }), X(a2).disc));
    U(s2, () => {
      let e4 = r2.ask.at(i3), t4 = r2.ask.on && !e4;
      s2.set({ busy: e4, disabled: !!n3.disabled || t4, reason: n3.disabled ? n3.reason : t4 ? p(`msg.liveops.retryMoment`) : n3.reason });
    }, o2);
  };
  if (m2 > 0 && v2(bt(m2), R.down), !f2.canPupil && !f2.canMaster && !f2.master && t2.add(new De(a2, {}, { glyph: `open-book`, title: p(`ui.mentor.locked`, { realm: D(10) }), hint: p(`ui.mentor.lockedHint`, { master: D(u) }) })), f2.master) {
    S2(b2($(t2, p(`ui.mentor.master`)), f2.master, G(f2.master, p(`ui.mentor.bonus`, { pct: s * 100 }))), f2.master);
    let e3 = t2.add(new Ce(a2, {}, { label: p(`ui.mentor.track`), icon: `present`, tone: N.gold600, bare: true }));
    e3.rows.add(new Vt(a2, {}, { value: f2.lv, items: zt(f2.lv, f2.got), left: (e4) => p(`ui.mentor.left`, { n: e4 }), rail: `thick` })), e3.rows.add(new W(a2, {}, { px: a2.fs(`xs`), weight: 500, color: R.sub }, p(`ui.mentor.mailed`)));
  } else if (f2.oldMaster) b2($(t2, p(`ui.mentor.oldMaster`)), f2.oldMaster, { sub: p(`ui.mentor.graduated`) });
  else if (f2.canPupil) {
    if (C2($(t2, p(`ui.mentor.master`)), p(`ui.mentor.noMaster`), p(`ui.mentor.noMasterHint`, { realm: D(u), gap: 1 })), f2.masterCands.length) {
      let e4 = $(t2, p(`ui.mentor.candMasters`, { n: f2.masterCands.length }));
      for (let t3 of f2.masterCands) w2(b2(e4, t3, G(t3, t3.online ? `` : p(`ui.guild.offline`)), false), t3.name, { icon: `open-book`, text: p(`ui.mentor.ask`), disabled: !t3.online || m2 > 0, reason: Nt(t3, `ui.mentor.askTip`, m2) });
    } else v2(p(`ui.mentor.noCandMaster`, { realm: D(u) }));
    let e3 = T.mentorBoard ?? [], n3 = $(t2, p(`ui.mentor.board`, { n: e3.length }));
    for (let t3 of e3) {
      let e4 = f2.list.some((e5) => e5.name === t3.name), r3 = b2(n3, { ...t3, online: true }, G(t3, `${E.map(t3.map)} · ${p(`ui.mentor.boardPupils`, { n: t3.pupils, max: 3 })}`), false);
      e4 ? w2(r3, t3.name, { icon: `open-book`, text: p(`ui.mentor.ask`), disabled: m2 > 0, reason: bt(m2) }) : w2(r3, t3.name, { icon: `heart-plus`, text: p(`ui.pmenu.friend`), kind: `friendAdd` });
    }
    e3.length || n3.rows.add(new Ie(a2, {}, { icon: `scroll-unfurled`, iconSize: 18, title: p(`ui.mentor.boardEmpty`), wrap: true, muted: true }));
  }
  if (!f2.canMaster) {
    let n3 = f2.master ?? f2.oldMaster;
    n3 && Dn(e2, t2, [n3], !i2);
    return;
  }
  let ee2 = yt(), O2 = ee2.filter((e3) => y.titles?.own.includes(e3.id)).length, A2 = d2 && !_.short, j2 = t2.add(new I(a2, { dir: A2 ? `col` : `row`, align: A2 ? `stretch` : `center`, gap: A2 ? 8 : 12 })), M2 = A2 ? q(a2, 40) : 0;
  j2.add(new Ye(a2, A2 ? { minH: M2 } : { shrink: 1 }, { text: p(`ui.mentor.seek`), checked: !!y.mentorSeek, ...A2 ? { px: J(a2, 11.5) } : {} }, (e3) => k(`mentorSeek`, { on: e3 }))), A2 || j2.add(new I(a2, { grow: 1 }));
  let ne2 = j2.add(new I(a2, { dir: `row`, align: `center`, justify: A2 ? `center` : `end`, gap: A2 ? 8 : 6 })), re2 = A2 ? q(a2, 32) : Ve(42);
  ee2.forEach((e3, t3) => {
    let n3 = !!y.titles?.own.includes(e3.id), r3 = ne2.add(new je(a2, {}, { size: re2, icon: wn[Math.min(t3, wn.length - 1)], lock: !n3 }));
    r3.onTap(() => pe(a2.scene, he(r3), E.title(e3.id), p(`ui.mentor.titleNeed`, { n: Math.min(f2.alumni.length, e3.at), need: e3.at })));
  });
  let ie2 = ne2.add(Z(new V(a2, {}, { size: _.row, variant: `line`, text: `${p(`ui.mentor.titles`)} ${O2}/${ee2.length} ›`, ...A2 ? { px: J(a2, 11.8) } : {} }, () => ye(a2.scene, he(ie2), (e3, t3, n3) => {
    e3.add(new F(n3, {}, { px: n3.fs(`md`), weight: 700, color: R.title }, p(`ui.mentor.titles`))), ee2.forEach((t4, r3) => {
      let i3 = !!y.titles?.own.includes(t4.id), a3 = e3.add(new Se(n3, {}, { icon: wn[Math.min(r3, wn.length - 1)], title: E.title(t4.id), sub: p(`ui.mentor.titleNeed`, { n: Math.min(f2.alumni.length, t4.at), need: t4.at }), muted: !i3 }));
      i3 && a3.trail.add(new Be(n3, {}, p(`ui.mentor.got`), `xs`));
    });
  }, { width: 340 })), M2)), ae2 = $(t2, p(`ui.mentor.pupils`, { n: f2.pupils.length, max: 3 }));
  for (let e3 of f2.pupils) {
    let t3 = b2(ae2, e3, G(e3)), n3 = Rt(e3);
    if (n3.text) {
      let e4 = t3.trail.add(new I(a2, { dir: `col`, align: `stretch`, gap: 3, w: Ve(A2 ? 92 : 180) }));
      e4.add(new W(a2, {}, { px: A2 ? a2.fs(`xs`) : Le(a2, 15), weight: 700, color: R.title }, n3.text, 1.2)), e4.add(new nt(a2, {}, A2 ? 8 : 12)).value = n3.frac;
    }
    S2(t3, e3);
  }
  let oe2 = 3 - f2.pupils.length, se2 = (e3) => {
    let t3 = e3.add(Z(new V(a2, {}, { size: _.row, variant: `gold`, icon: `heart-plus`, text: p(`ui.pmenu.friend`), ...A2 ? { px: J(a2, 11.8) } : {} }, () => bn(t3, r2)), M2));
    U(t3, () => {
      t3.set({ busy: r2.add.on });
    }, o2);
  }, L2 = () => p(`ui.mentor.noPupilHint`, { from: D(10), to: D(l), gap: 1 }), ce2 = !i2 && !f2.pupils.length && !f2.pupilCands.length && !f2.alumni.length;
  if (oe2 > 0 && !ce2) {
    let e3 = f2.pupilCands.length > 0, t3 = C2(ae2, p(e3 ? `ui.mentor.seatFree` : f2.pupils.length ? `ui.mentor.seatOpen` : `ui.mentor.noPupil`, { n: oe2 }), e3 ? void 0 : L2());
    e3 || se2(t3.trail);
  }
  if (ce2 && Dn(e2, t2, [], true, true, (e3) => {
    let t3 = e3.add(new De(a2, A2 ? { pad: [4, 0], grow: 1, shrink: 1, w: 0 } : { pad: [4, 8, 0, 8] }, { title: p(`ui.mentor.noPupil`, { n: oe2 }), hint: L2(), ...A2 ? { px: [J(a2, 15), J(a2, 11.5)] } : {} }));
    se2(t3.act);
  }), f2.pupils.length >= 3) v2(p(`ui.mentor.full`, { max: 3 }), N.gold800);
  else if (f2.pupilCands.length) {
    let e3 = $(t2, p(`ui.mentor.candPupils`, { n: f2.pupilCands.length }));
    for (let t3 of f2.pupilCands) w2(b2(e3, t3, G(t3, t3.online ? `` : p(`ui.guild.offline`)), false), t3.name, { icon: `open-book`, text: p(`ui.mentor.take`), disabled: !t3.online || m2 > 0, reason: Nt(t3, `ui.mentor.takeTip`, m2) });
  }
  if (f2.alumni.length) {
    let e3 = $(t2, p(`ui.mentor.alumni`, { n: f2.alumni.length }));
    for (let t3 of f2.alumni) b2(e3, t3, G(t3)).trail.add(new z(a2, Ve(A2 ? 34 : 40), `scroll-quill`));
  }
  let le2 = t2.add(new Ie(a2, M2 ? { minH: M2 } : {}, { icon: `shop`, title: p(`ui.mentor.shop`), chevron: true }, () => lt(a2.scene, he(le2), (e3, t3) => Ut(e3, `danhSu`, { note: `${p(`ui.mentor.shopNote`)} Quy tắc cân bằng cục bộ: mỗi cặp mỗi ngày đủ 30 quái cùng hạ được nhận thư; sư phụ có 1 Sư Đức, đệ tử có thêm tổng tu vi máy chủ đã cấp cho người hạ quái trong 30 lượt đó. Lượng thưởng này không có trong nguồn public.`, foot: t3, fail: o2, art: `art/win-friends`, pop: true }), { width: 420 })));
  U(le2, () => le2.set({ value: h(Ht(`danhSu`).have) }), o2), ce2 || Dn(e2, t2, f2.pupils, !i2);
}
function Dn(e2, t2, n2, r2, i2 = false, a2) {
  if (!r2 || _.dev === `phone` && !i2) return;
  let o2 = e2.root, s2 = e2.scene.scale, c2 = (_.dev === `phone` ? 120 : s2.width > s2.height ? 100 : 150) * (a2 ? 1.25 : 1), l2 = !!a2 && _.dev === `phone`, u2 = t2.add(new On(o2, { dir: l2 ? `row` : `col`, justify: `center`, align: l2 ? `center` : `stretch`, gap: l2 ? 12 : 6, pad: [8, 8, 6, 8] }, c2 + 12));
  u2.fill = () => Xt(e2, u2);
  let d2 = u2.figs = u2.add(new I(o2, { dir: `row`, justify: `center`, align: `end`, gap: 4 })), f2 = j(y);
  f2.sect && f2.gender && d2.add(new st(o2, {}, f2, c2));
  for (let e3 of n2) {
    let t3 = j(e3);
    if (!t3.sect || !t3.gender) continue;
    let n3 = d2.add(new st(o2, {}, t3, c2, !e3.online));
    n3.onTap(() => ct(n3, e3.name));
  }
  a2?.(u2);
}
var On = class extends I {
  fill = () => 0;
  figs = null;
  base;
  halo;
  o = [0, 0, 0, 0];
  constructor(e2, t2, n2) {
    super(e2, t2), this.base = n2, this.halo = this.add(new fe(e2, { abs: { x: 0, y: 0 } }, (e3, t3) => {
      let [n3, r2, i2, a2] = this.o;
      i2 && (e3.save(), e3.translate(n3 * t3, r2 * t3), e3.scale(1, a2 / i2), qt(e3, 0, 0, i2 * t3, Yt(`canhGioi`)), e3.restore());
    })), _.touch && (this.halo.maxRasterK = 1.5);
  }
  measure() {
    this.lay.minH = Math.max(this.base, Math.floor(this.fill())), super.measure();
  }
  arrange(e2, t2, n2, r2) {
    this.halo.lay.w = n2, this.halo.lay.h = r2, this.halo.measure(), super.arrange(e2, t2, n2, r2);
    let i2 = this.figs;
    if (!i2) return;
    let a2 = i2.x + i2.w / 2, o2 = i2.y + i2.h * 0.55, s2 = Math.min(Jt(i2.mh) / 2, Math.min(o2, r2 - o2) / 0.9), c2 = Math.min(Math.max(s2, i2.mw * 0.55), a2 / 0.9);
    this.o = [a2, o2, c2, s2], this.halo.update(`${Math.round(n2)}|${Math.round(r2)}|${this.o.map(Math.round).join()}`);
  }
};
function kn(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = !_.narrow;
  k(`bountyList`, {}), U(t2, () => {
    T.enemies && S();
  }, a2);
  let s2 = dn(e2, t2, () => p(`ui.friend.tabEnemy`), It), c2 = () => (T.bounties?.length ?? 0) > 0 || Ct().length > 0;
  s2 && U(s2, () => {
    let e3 = !c2();
    s2.shown !== e3 && (s2.shown = e3, i2.dirty());
  }, a2);
  let l2 = t2.add(new I(i2, { dir: `col`, align: `stretch` }));
  H(l2, () => `${c2()}|${Ct().length > 0}`, () => {
    let e3 = Ct().length > 0;
    if (l2.shown = c2(), !l2.shown) return;
    let t3 = l2.add(new An(i2, { h: K() ? q(i2, 67) : o2 ? 85 : 76, dir: `row`, align: `center`, justify: `between`, pad: [0, 14, 0, 16] }));
    t3.add(new me(i2, { abs: { x: 0, y: 0 } }, d(`art/win-truyNa`), { r: 0, focus: [0.5, 0.2] }));
    let n3 = t3.add(new I(i2, { dir: `row`, align: `center`, gap: 8, shrink: 1 }));
    if (n3.add(new de(i2, { shrink: 1 }, ue(o2 ? Le(i2, 24) : K() ? J(i2, 16.5) : i2.fs(`lg`), `#ffffff`, 5), 1.1, 0, p(`ui.friend.tabEnemy`))), s2 && n3.add(new Pe(i2, {}, p(`ui.friend.tabEnemy`), It, o2 ? 30 : K() ? 28 : 22)), e3) {
      let e4 = t3.add(Z(new V(i2, {}, { size: _.row, variant: `gold`, icon: `scroll-unfurled`, text: p(`ui.bounty.post`), ...K() ? { px: J(i2, 11.8) } : {} }, () => jn(e4, Ct()[0].name, 0, r2)), K() ? q(i2, 40) : 0));
      U(e4, () => {
        e4.set({ busy: r2.bounty.on });
      }, a2);
    }
  }, a2);
  let u2 = t2.add(new I(i2, { dir: `row`, align: `center`, justify: `between`, gap: 6 }));
  H(u2, () => `${T.enemies ? T.enemies.length : -1}|${Ct().length > 0}|${n2.enemyEdit}`, () => {
    let e3 = u2.add(new I(i2, { dir: `row`, align: `center`, gap: 6 }));
    e3.add(new F(i2, {}, { px: o2 ? Le(i2, 18) : i2.fs(`sm`), weight: 700, color: R.title }, `${T.enemies ? T.enemies.length : `—`}/20`)), s2 || e3.add(new Pe(i2, {}, p(`ui.friend.tabEnemy`), It()));
    let t3 = u2.add(new I(i2, { dir: `row`, align: `center`, gap: 4 }));
    T.enemies?.length && t3.add(on(i2, n2.enemyEdit, () => {
      n2.enemyEdit = !n2.enemyEdit;
    }));
  }, a2);
  let f2 = t2.add(new I(i2, { dir: `col`, align: `stretch`, gap: 6 }));
  H(f2, () => JSON.stringify([T.bounties, Math.floor(O.sec / 6e4)]), () => {
    let e3 = T.bounties ?? [];
    if (f2.shown = e3.length > 0, !f2.shown) return;
    pn(f2, p(`ui.bounty.board`, { n: e3.length }));
    let t3 = f2.add(new Ce(i2, {}, { bare: true }));
    for (let n3 of e3) {
      let e4 = n3.online && n3.map ? E.map(n3.map) : p(`ui.guild.offline`), r3 = M(n3.endsAt - O.sec), a3 = _.dev === `phone`, o3 = t3.rows.add(new sn(i2, {}, (e5) => ct(e5, n3.name))).set({ name: n3.name, sect: n3.sect, gender: n3.gender, realm: n3.realm, online: n3.online, ...G(n3, e4) });
      if (!a3) {
        let e5 = Re(i2, `live`);
        e5.text.text = p(`ui.market.left`, { time: r3 }), at(o3.trail.add(e5.seal), p(`ui.bounty.left`, { n: n3.n, time: r3 })), o3.trail.add(new P(i2, { w: 1.5, h: 26 }, `bt-vbar`, { r: 0, fill: `#d5dce8` })), n3.mine && o3.trail.add(new be(i2, {}, { text: p(`ui.bounty.mine`), tone: `warn` })), o3.trail.add(new Ae(i2, {}, { amount: n3.total, cur: `linhThach` }));
        continue;
      }
      o3.trail.lay.dir = `col`, o3.trail.lay.align = `end`, o3.trail.lay.gap = 1, n3.mine && o3.trail.add(new be(i2, {}, { text: p(`ui.bounty.mine`), tone: `warn` })), o3.trail.add(new Ae(i2, {}, { amount: n3.total, cur: `linhThach`, px: X(i2).num + J(i2, 1) })), at(o3.trail.add(new F(i2, {}, { px: i2.fs(`xs`), weight: 600, color: R.sub }, p(`ui.market.left`, { time: r3 }))), p(`ui.bounty.left`, { n: n3.n, time: r3 }));
    }
  }, a2);
  let m2 = t2.add(new I(i2, { dir: `col`, align: `stretch`, gap: 10 }));
  H(m2, () => JSON.stringify([T.enemies, n2.enemyEdit, _.narrow, (T.bounties ?? []).filter((e3) => e3.mine).map((e3) => e3.name)]), () => {
    let e3 = T.enemies;
    if (!e3) {
      m2.add(new Te(i2, {}, { rows: 4, avatar: true, retry: () => k(`friendList`, {}) }));
      return;
    }
    if (!e3.length) {
      m2.add(new De(i2, {}, { glyph: `crossed-swords`, title: p(`ui.enemy.none`), hint: p(`ui.enemy.noneHint`) }));
      return;
    }
    let t3 = [], o3 = (e4, n3) => {
      if (!e4.length) return;
      pn(m2, n3);
      let r3 = m2.add(new Ce(i2, {}, { bare: true }));
      for (let n4 of e4) {
        let e5 = r3.rows.add(new sn(i2, {}, (e6) => ct(e6, n4.name)));
        t3.push({ pr: e5, e: n4 }), s3(e5, n4);
      }
    }, s3 = (e4, t4) => {
      let o4 = X(i2), s4 = K(), c3 = s4 ? e4.trail.add(new I(i2, { dir: `col`, align: `start`, gap: 0 })) : e4.trail, l3 = (e5, t5, n3, r3) => {
        let a3 = c3.add(new I(i2, { dir: `row`, align: `center`, gap: q(i2, 3) }));
        a3.add(new z(i2, o4.icon, t5)), a3.add(new F(i2, {}, { px: o4.num, weight: 800, color: n3 }, String(e5))), !s4 && (at(a3, ``, r3), a3.tapFloor = false, a3.tapMin = 30);
      }, u3 = t4.kills > 0 ? p(`ui.enemy.killsTip`, { n: t4.kills, mine: t4.revenge, time: g(O.sec, t4.lastAt), map: t4.lastMap ? E.map(t4.lastMap) : `?` }) : p(`ui.enemy.youKilled`, { n: t4.revenge });
      if (l3(t4.kills, `skull-crossed-bones`, N.rose600, u3), l3(t4.revenge, `crossed-swords`, N.sky700, p(`ui.enemy.youKilled`, { n: t4.revenge })), s4 && at(c3, ``, u3), e4.end.lay.minW = o4.disc + (e4.end.lay.pad?.[3] ?? 0), n2.enemyEdit) {
        e4.end.add(an(i2, `cross-mark`, p(`ui.enemy.removeTip`, { name: t4.name }), () => k(`enemyRemove`, { name: t4.name })));
        return;
      }
      if (gt(t4) && at(e4.trail.add(new be(i2, {}, { text: p(`ui.enemy.sameMap`), color: N.gold600, icon: `crossed-swords` })), ``, p(`ui.enemy.sameMapTip`, { name: t4.name })), t4.kills > 0 && !vt(t4.name)) {
        let n3 = e4.end.add(an(i2, `scroll-unfurled`, p(`ui.bounty.post`), () => jn(n3, t4.name, 0, r2)));
        U(n3, () => {
          n3.set({ busy: r2.bounty.on });
        }, a2);
      }
    };
    o3(e3.filter((e4) => e4.online), p(`ui.friend.secOnline`, { n: e3.filter((e4) => e4.online).length })), o3(e3.filter((e4) => !e4.online), p(`ui.friend.secOffline`, { n: e3.filter((e4) => !e4.online).length })), U(m2, () => {
      for (let { pr: e4, e: n3 } of t3) e4.set({ name: n3.name, sect: n3.sect, gender: n3.gender, realm: n3.realm, online: n3.online, ...G(n3, Ot(n3)) });
    }, a2);
  }, a2);
}
var An = class extends I {
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids[0];
    i2.lay.w = n2, i2.lay.h = r2, i2.measure(), super.arrange(e2, t2, n2, r2);
  }
};
function jn(e2, t2, n2, r2) {
  let o2 = Tt(n2);
  ke(e2.scene, he(e2), { icon: `scroll-unfurled`, title: p(`ui.bounty.post`), price: o2, have: y.linhThach ?? 0, confirmLabel: p(`ui.bounty.postGo`), width: 360, body: (s2, c2, l2, u2) => {
    let d2 = (e3) => s2.add(Je(c2, e3));
    d2(p(`ui.bounty.who`));
    let f2 = s2.add(new Ze(c2, {}, { width: () => u2, gap: 4 }));
    for (let i2 of Ct()) f2.add(new Ee(c2, {}, { text: i2.name, on: t2 === i2.name }, () => {
      i2.name !== t2 && jn(e2, i2.name, n2, r2);
    }));
    d2(p(`ui.bounty.amount`));
    let m2 = s2.add(new Ze(c2, {}, { width: () => u2, gap: 4 }));
    i.forEach((i2, a2) => m2.add(new Ee(c2, {}, { text: p(`ui.guild.tdHours`, { h: h(i2) }), on: n2 === a2 }, () => {
      a2 !== n2 && jn(e2, t2, a2, r2);
    })));
    let g2 = s2.add(new I(c2, { dir: `row`, align: `center`, gap: 6 }));
    g2.add(Je(c2, p(`ui.bounty.gain`))), g2.add(new Ae(c2, {}, { amount: a(o2), size: `sm` })), g2.add(new xe(c2, {}, p(`ui.bounty.post`), It().filter(([e3]) => e3 === `scroll-unfurled` || e3 === `hourglass`)));
  }, onconfirm: () => {
    r2.bounty.run(() => k(`bountyPost`, { name: t2, tier: n2 }), { until: () => vt(t2) }), B();
  } });
}
var Mn = (e2, t2) => ie(t2, e2) ?? t2 * ae() / b() * re(t2);
function Nn(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), s2 = _.narrow, c2 = Math.round(o * 100), l2 = s2, u2 = (e3, t3) => Mn(i2, l2 ? t3 : e3), h2 = (e3, t3) => ne(i2, l2 ? t3 : e3) ?? Ve(l2 ? t3 : e3, i2) / x();
  k(`swornOpen`, {});
  let g2 = t2.add(new I(i2, { dir: `col`, align: `stretch`, gap: 0 })), v2 = () => {
    let e3 = T.sworn, t3 = w(y.name);
    return e3 ? e3.members.filter((e4) => e4.online && e4.name !== y.name && !t3.has(e4.name)).map((e4) => e4.name) : [];
  }, b2 = (e3, t3) => _.short ? {} : { px: u2(...e3), dims: { h: h2(49, 38), minW: h2(...t3), pad: [0, h2(20, 12)] }, iconSize: h2(30, 22) }, S2 = Oe(e2, t2, new I(i2, { dir: `row`, align: `center`, gap: 8, grow: 1 }));
  H(S2, () => T.friendsTab !== `sworn` || T.sworn === void 0 ? `` : T.sworn ? JSON.stringify(v2()) : `none`, () => {
    if (T.friendsTab !== `sworn` || T.sworn === void 0) {
      S2.shown = false;
      return;
    }
    if (S2.shown = true, !T.sworn) {
      S2.add(new I(i2, { grow: 1 }));
      let e4 = S2.add(new V(i2, {}, { size: _.ctl, variant: `gold`, icon: `hearts`, text: p(`ui.sworn.create`), ink: N.navy900, ...b2([17, 11.7], [208, 137]) }, () => r2.sworn.run(() => k(`swornCreate`, { name: n2.swornName }), { until: () => !!T.sworn })));
      _.short || Zt(e4, h2(49, 38)), U(e4, () => {
        let t4 = ut(n2.swornName);
        e4.set({ busy: r2.sworn.on, disabled: !!t4, reason: t4 });
      }, a2);
      return;
    }
    let e3 = v2(), t3 = _.short ? 0 : h2(49, 38), o2 = (e4) => t3 ? Zt(e4, t3) : e4;
    o2(S2.add(new we(i2, {}, { size: _.ctl, variant: `line`, icon: `exit-door`, text: p(`ui.sworn.leave`), confirm: p(`ui.sworn.leaveConfirm`), ink: N.navy900, ...b2([17, 11.8], [168, 112]) }, () => k(`swornLeave`, {})))), S2.add(new I(i2, { grow: 1 })), e3.length && o2(S2.add(new V(i2, {}, { size: _.ctl, variant: `gold`, icon: `hearts`, text: p(`ui.party.inviteAll`), ink: N.navy900, ...b2([17, 11.7], [208, 137]) }, () => et(e3))));
  }, a2), H(g2, () => T.sworn === void 0 ? `wait` : T.sworn ? JSON.stringify([T.sworn, T.friends?.length ?? -1, [...w(y.name)]]) : `none`, () => {
    let t3 = T.sworn;
    if (t3 === void 0) {
      g2.add(new Te(i2, {}, { rows: 3, avatar: true, retry: () => k(`swornOpen`, {}) }));
      return;
    }
    if (g2.lay.gap = 10, t3) {
      g2.lay.gap = 0;
      let n3 = g2.add(new I(i2, { dir: `row`, align: `center`, gap: h2(16, 10), pad: [h2(10, 8), h2(8, 4), h2(4, 10), h2(8, 4)] }));
      n3.add(new ze(i2, {}, { size: h2(66, 43), icon: `hearts`, tone: `gold` }));
      let r4 = n3.add(new I(i2, { dir: `col`, align: `stretch`, gap: h2(2, 1), grow: 1, shrink: 1 }));
      r4.add(new F(i2, { shrink: 1 }, { px: u2(35, 18.5), weight: 900, color: R.title }, t3.name)), r4.add(new W(i2, {}, { px: u2(17.6, 10.2), weight: 600, color: R.sub }, p(`ui.sworn.since`, { date: m(t3.at) }), 1.25));
      let a3 = n3.add(new I(i2, { dir: `col`, align: `center`, shrink: 1, pad: [0, h2(40, 6), 0, 0] }));
      a3.add(new F(i2, {}, { px: u2(44, 25.8), weight: 900, color: R.up }, `+${c2}%`)), a3.add(new W(i2, { maxW: h2(280, 130) }, { px: u2(16, 9.5), weight: 600, color: R.body, align: `center` }, p(`ui.sworn.perkCap`), 1.25)), n3.add(new I(i2, { dir: `col`, align: `start`, shrink: 0, h: h2(66, 43) })).add(new Pe(i2, {}, p(`ui.friend.tabSworn`), Dt(), h2(34, 20)));
      let o3 = Math.max(1, t3.members.length), s3 = Math.floor((e2.inner() - 8) / o3), v4 = Math.max(64, Math.min(_.short ? Ve(104, i2) : h2(221, 155), Math.floor(s3 / 0.5))), b4 = f(`art/sworn-garden`) ? d(`art/sworn-garden`) : ``, x3 = g2.add(new We(i2, {}, { url: b4, focus: [0.5, 0.62], minH: _.short ? v4 + 16 : h2(237, 238), pad: [h2(16, 30), 4, h2(4, 10), 4], align: `stretch`, crisp: 0 })).content.add(new I(i2, { dir: `row`, justify: `center`, align: `end`, gap: 0 })), S4 = g2.add(new I(i2, { dir: `row`, justify: `center`, align: `stretch`, gap: 0, pad: [h2(10, 12), 4, 0, 4] }));
      for (let e3 of t3.members) {
        let t4 = e3.name === y.name, n4 = t4 ? void 0 : T.friends?.find((t5) => t5.name === e3.name), r5 = t4 ? { sect: y.sect, gender: y.appearance?.gender, realm: y.realm, layer: y.layer } : n4, a4 = t4 ? j(y) : n4 ? j(n4) : null, o4 = Math.round(v4 * 0.5), c3 = x3.add(new I(i2, { w: s3, shrink: 1, dir: `col`, align: `center` })).add(new Gt(i2)).add(new I(i2, { w: o4, h: v4, dir: `col`, align: `center`, justify: `end` }));
        a4?.sect && a4.gender ? c3.add(new st(i2, { abs: { x: (o4 - v4 * 0.95) / 2, y: 0 } }, a4, v4, !e3.online)) : c3.add(new _e(i2, {}, { name: e3.name, sect: r5?.sect, gender: r5?.gender, realm: r5?.realm, size: Math.min(s3, h2(72, 52)), ring: `none` }));
        let d2 = S4.add(new I(i2, { dir: `col`, align: `center`, gap: h2(4, 3), w: s3, shrink: 1 })), f2 = G(r5 ?? {}, ``);
        d2.add(new W(i2, { maxW: s3 - 6 }, { px: u2(19.6, 11.2), weight: 800, color: R.title, align: `center` }, e3.name, 1.15)), f2.sub && d2.add(new W(i2, { maxW: s3 - 6 }, { px: u2(15, 8.7), weight: 700, color: f2.subColor ?? R.body, align: `center` }, f2.sub, 1.2)), d2.add(new W(i2, { maxW: s3 - 6 }, { px: u2(14.1, 9.1), weight: 600, color: R.sub, align: `center` }, e3.online ? e3.map ? E.map(e3.map) : p(`ui.kit.online`) : p(`ui.guild.offline`), 1.2)), d2.add(new I(i2, { grow: 1 }));
        let m2 = d2.add(new I(i2, { dir: `row`, justify: `center`, pad: [h2(10, 6), 0, 0, 0] }));
        t4 ? m2.add(new P(i2, { dir: `row`, align: `center`, justify: `center`, pad: l2 ? [h2(0, 3), h2(0, 14)] : [0, 0] }, l2 ? `sworn-you` : ``, l2 ? { r: 8, fill: N.sky100 } : null)).add(new F(i2, {}, { px: u2(16, 9.1), weight: 700, color: R.sub }, p(`ui.party.you`))) : Pt(e3) && Zt(m2.add(new V(i2, {}, { size: _.row, variant: `line`, icon: l2 ? void 0 : `compass`, text: p(`ui.enemy.goThere`), ink: N.navy900, tip: p(`ui.enemy.goThereTip`, { map: E.map(e3.map), name: e3.name }), ...!_.short && { px: u2(15, 8.8), iconSize: h2(26, 16), dims: { h: h2(41, 22), minW: h2(135, 63), pad: [0, h2(12, 8)] } } }, () => kt(e3))), _.short ? 0 : h2(41, 22)), t4 || c3.onTap(() => ct(c3, e3.name));
      }
      return;
    }
    g2.add(new De(i2, {}, { glyph: `hearts`, title: p(`ui.sworn.none`), hint: p(`ui.sworn.perk`, { pct: c2 }) }));
    let r3 = g2.add(new Ce(i2, {}, { label: p(`ui.sworn.needs`), icon: `scroll-unfurled`, tone: N.rose500, aside: true, bare: true }));
    r3.aside.add(new Pe(i2, {}, p(`ui.friend.tabSworn`), Dt()));
    let o2 = (e3, t4) => e3.trail.add(new z(i2, s2 ? 16 : 18, t4 ? `check-mark` : `cross-mark`)), v3 = r3.rows.add(new Ie(i2, {}, { icon: `three-friends`, title: p(`ui.sworn.whyParty`, { min: 2, max: 5 }), wrap: true })), b3 = r3.rows.add(new Ie(i2, {}, { icon: `hearts`, title: p(`ui.sworn.whyIntimacy`, { n: 300 }), wrap: true })), x2 = r3.rows.add(new Ie(i2, {}, { icon: `gems`, title: p(`ui.sworn.fee`), wrap: true })).trail.add(new Ae(i2, {}, { amount: mt(), cur: `linhThach`, have: y.linhThach ?? 0 })), S3 = [v3, b3].map((e3) => e3.trail), C2 = g2.add(new I(i2, { dir: `row`, align: `center`, gap: 8, pad: [4, 0, 0, 0] }));
    C2.add(new Qe(i2, { grow: 1, shrink: 1, minW: 120 }, { value: n2.swornName, size: `sm`, maxlength: 10, placeholder: p(`ui.sworn.namePh`), onInput: (e3) => {
      n2.swornName = e3;
    } }));
    let w2 = ``;
    U(C2, () => {
      let e3 = ft();
      x2.set({ amount: mt(), have: y.linhThach ?? 0 });
      let t4 = `${e3.party}|${e3.intimacy}`;
      t4 !== w2 && (w2 = t4, S3.forEach((e4) => e4.clear()), o2(v3, e3.party), o2(b3, e3.intimacy), i2.dirty());
    }, a2);
  }, a2);
}
var Pn = { id: `friends`, title: () => p(`ui.win.friends`), icon: `three-friends`, width: 776, make: In }, Fn = () => [[`list`, p(`ui.friend.tabList`), { icon: `three-friends`, badge: T.friendReqs.length }], [`mentor`, p(`ui.friend.tabMentor`), { icon: `open-book` }], [`enemy`, p(`ui.friend.tabEnemy`), { icon: `crossed-swords`, badge: C() }], [`sworn`, p(`ui.friend.tabSworn`), { icon: `hearts` }]];
function In(e2) {
  let t2 = e2.root, n2 = Qt(), r2 = $t(), i2 = (t3) => e2.crash(t3);
  e2.onDispose(() => Object.values(r2).forEach((e3) => e3.done())), e2.onOpen(() => k(`friendList`, {}));
  let a2 = e2.body.content, o2 = ot(a2, {}, { items: Fn(), ..._.short ? {} : { rule: false }, ..._.narrow && !_.short ? { fill: true } : {} }, () => T.friendsTab, (e3) => {
    T.friendsTab = e3;
  }, i2);
  U(o2, () => {
    o2.items = Fn();
  }, i2), e2.body.pin(o2);
  let s2 = a2.add(new I(t2, { dir: `col`, align: `stretch`, gap: 10 }));
  Me(s2, () => T.friendsTab, (t3, i3) => {
    i3 === `mentor` ? Tn(e2, t3, n2, r2) : i3 === `enemy` ? kn(e2, t3, n2, r2) : i3 === `sworn` ? Nn(e2, t3, n2, r2) : fn(e2, t3, n2, r2);
  }, { sc: e2.body, fail: i2 });
}
export { Pn as win };
