// Thiên Kiếp Lục — src/game/windows/Race.js
import { $ as e, U as t } from "../core/client.js";
import { El as n, Zl as r, ha as i, ll as a } from "../data/maps.js";
import { _o as o, oo as s } from "../data/tongVan.js";
import { P as c } from "../data/contentRef.js";
import { B as l, F as u, P as d, z as f } from "../data/traits.js";
import { At as p, I as m, Ut as h } from "../data/liveops.js";
import { o as g } from "../network/track.js";
import { n as _, o as v } from "../data/artIndex.js";
import { S as y, _ as b, a as x, d as S, f as C, n as w, v as T } from "../core/i18nTranslator.js";
import { r as E, t as D, u as ee } from "../core/gameSessionStore.js";
import { y as O } from "../hud/social.js";
import { d as te, f as k, u as ne } from "../core/windowManagerStore.js";
import { t as A } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as j } from "../core/indexClient.js";
import { An as re, Bn as M, Cn as ie, Dn as ae, En as oe, Fn as se, Hn as N, Jn as P, Kn as ce, Mn as le, Nn as ue, On as de, Pn as fe, Rn as pe, Tn as me, Un as he, Vn as ge, Wn as _e, Yn as ve, jn as ye, kn as be, ln as xe, o as F, qn as Se, qo as I, wn as Ce, zn as we } from "../network/net.js";
import "../core/assets.js";
import { $ as Te, G as Ee, K as De, Q as L, X as Oe, dt as ke, i as R, n as z, r as B, rt as Ae, tt as V, ut as je } from "../ui/canvasFlexLayoutNode.js";
import { l as Me } from "../engine/canvasFilter.js";
import { D as Ne, N as Pe } from "../ui/layout.js";
import { F as H, M as Fe, N as Ie, S as Le, k as Re } from "../ui/pop.js";
import { c as ze, r as Be } from "../ui/scroll.js";
import { t as Ve } from "../ui/portrait.js";
import { _ as He, b as Ue, c as We, f as Ge, g as Ke, m as qe, o as Je, t as U } from "../ui/canvasButtonsAndInputs.js";
import { $ as Ye, Dt as W, Jt as Xe, L as Ze, Mt as Qe, U as $e, d as et, dt as tt, kt as G, p as nt, t as rt, yt as K, zt as it } from "../ui/window.js";
import { i as at, li as ot } from "../data/itemsAndEquipmentCatalog.js";
import { a as st } from "../ui/itemAndSkillTooltipBuilder.js";
import { i as ct, o as lt } from "../data/reward.js";
import { c as ut, i as dt, l as ft, s as pt } from "../data/collection.js";
import { r as mt } from "../core/nav.js";
import { n as ht } from "../core/rankRow.js";
import { i as gt } from "../core/combat.js";
import { _ as _t, a as vt, b as yt, p as bt } from "../ui/social.js";
import { a as xt, c as St, d as Ct, f as wt, h as Tt, i as Et, l as Dt, m as q, n as Ot, o as kt, p as At, s as jt, t as Mt, u as Nt } from "../shared/exchange.js";
import { i as Pt } from "../core/pops.js";
import { i as Ft, n as It, r as Lt } from "../shared/drawPop.js";
import { t as Rt } from "../shared/prizes.js";
import { i as J, n as Y, r as X, t as zt } from "../shared/stage.v4.js";
import { rankScopeNotice } from "../data/rankScope.js";
function Bt(t2) {
  return e({ tab: t2, sel: { open: null, race: null }, grp: { open: null, race: null }, fAll: false, view: `prize`, one: T.dev === `phone` });
}
function Z(e2, t2) {
  let n2 = j.sec, r2 = N(n2, t2), i2 = ue(r2, n2).flatMap(([, e3]) => e3);
  return r2.find((n3) => n3.id === e2.sel[t2]) ?? i2.find((e3) => M(e3, n2) === `live`) ?? i2[0];
}
function Vt(e2, t2, n2) {
  let r2 = e2.root, i2 = T.short, a2 = T.narrow, o2 = i2 ? [6, 10, 6, 10] : a2 ? [8, 10, 8, 10] : [10, 16, 10, 16], s2 = e2.add(new nt(r2, {}, { url: v(`art/win-race`) ? _(`art/win-race`) : ``, focus: t2, minH: n2 ?? (i2 ? 92 : a2 ? 176 : 168), pad: o2, align: `stretch` }));
  return s2.content.lay.grow = 1, s2;
}
function Ht(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = (t3) => e2.crash(t3);
  W(t2, () => String(N(j.sec, r2).length > 0), () => {
    if (!N(j.sec, r2).length) {
      t2.add(new Je(a2, {}, { icon: `podium-winner`, title: b(`ui.race.none`) })).act.add(new U(a2, {}, { size: T.ctl, variant: `line`, icon: `calendar`, text: b(`ui.race.toCalendar`) }, () => te(`activity`, true)));
      return;
    }
    let s2 = X(a2, 10), c2 = !n2.one, l2 = X(a2, T.short ? 178 : 210), u2 = t2.add(new B(a2, { dir: c2 ? `row` : `col`, align: c2 ? `start` : `stretch`, gap: s2 }));
    pn(e2, c2 ? u2.add(new Be(a2, { w: l2, shrink: 0 }, { content: { dir: `col`, align: `stretch`, gap: 6 }, max: i2 })).content : u2.add(new B(a2, { dir: `col`, align: `stretch` })), n2, r2);
    let d2 = u2.add(new B(a2, { dir: `col`, align: `stretch`, gap: s2, ...c2 ? { w: 0, grow: 1, shrink: 1 } : {} })), f2 = Gt(e2, d2, n2, r2), p2 = Ut(e2, d2, n2, r2);
    // Short touch screens scroll the complete detail in the existing window body.
    // A second camera below the banner can be shorter than one reward hit area.
    if (c2 && !(T.touch && T.short)) {
      let t3 = d2.add(new Be(a2, {}, { gutter: false, content: { dir: `col`, align: `stretch` }, max: () => Math.max(80, i2() - f2.mh - p2.mh - s2 * 2) }));
      G(t3, () => t3.keyed(`${Z(n2, r2)?.id}|${n2.view}`), o2), cn(e2, t3.content, n2, r2);
    } else cn(e2, d2, n2, r2);
  }, o2);
}
function Ut(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = t2.add(new Ke(i2, { shrink: 0 }, { variant: `seg`, value: n2.view, items: Wt(n2, r2), ...J() && !T.short && { size: `sm` } }, (e3) => {
    n2.view = e3;
  }));
  return G(a2, () => {
    a2.value = n2.view, a2.items = Wt(n2, r2);
  }, (t3) => e2.crash(t3)), a2;
}
var Wt = (e2, t2) => {
  let n2 = Z(e2, t2);
  return [[`prize`, b(`ui.race.prizesShort`), { icon: `present` }], [`list`, n2 && o(n2.id) ? b(`ui.win.rank`) : b(`ui.race.listN`, { n: n2 ? p(n2) : 100 }), { icon: `podium-winner` }]];
};
function Gt(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), s2 = T.short, c2 = n2.one && !s2, l2 = Vt(t2, [0.5, 0.4], s2 ? 64 : c2 ? 132 : 104), u2 = l2.content.add(new B(i2, { dir: `row`, align: `stretch`, gap: 10, grow: 1 })), f2 = u2.add(new B(i2, { dir: `col`, align: `stretch`, justify: `center`, gap: s2 ? 1 : 3, grow: 1, shrink: 1, w: 0 })), p2 = u2.add(new B(i2, { dir: `col`, align: `end`, justify: c2 ? `center` : `end`, gap: 4, shrink: 0, maxWPct: 0.42 }));
  return W(f2, () => {
    let e3 = Z(n2, r2), t3 = j.sec;
    return e3 ? JSON.stringify([e3.id, M(e3, t3), y.locale]) : ``;
  }, () => {
    let e3 = Z(n2, r2), t3 = j.sec;
    if (!e3) return;
    let l3 = d(e3), u3 = ae(l3, e3, t3), p3 = M(e3, t3), h2 = m(e3, t3), g2 = c2 && o(e3.id), _2 = Math.ceil((p3 === `soon` ? h2.from : h2.to) / 6e4) * 6e4, v2 = Number.isFinite(_2) ? `${w(_2)} ${x(_2)}` : ``, y2 = f2.add(new B(i2, { dir: `row`, align: `center`, gap: 6 })), S2 = y2.add(new K(i2, { shrink: 1 }, H(i2.fs(s2 ? `lg` : c2 ? `xl` : `x2`), `#ffffff`, s2 ? 4 : 5), A.event(e3.id), 1.15));
    S2.fit = 0.8;
    let C2 = [[re(e3), A.eventDesc(e3.id)], [`envelope`, b(`ui.activity.rankMail`)]];
    g2 && v2 && C2.push([`hourglass`, v2]), e3.rank?.by === `guild` && C2.push([`pagoda`, b(`ui.race.guildNote`)]), y2.add(new $e(i2, {}, A.event(e3.id), C2));
    let T2 = f2.add(new B(i2, { dir: `row`, align: `center`, gap: 5 }));
    T2.add(new it(i2, re(e3), s2 ? 16 : 20)), T2.add(new K(i2, { shrink: 1 }, H(i2.fs(s2 ? `xs` : `sm`), `#ffffff`, 4), b(`ui.race.what`, { what: ve(e3) }), 1.2)), s2 || f2.add(new K(i2, { maxWPct: 1 }, H(i2.fs(`xs`), L.gold200, 4), `${b(`ui.race.group.${l3}`)}${u3 ? ` · ${u3}` : ``}`, 1.2));
    let E2 = tt(i2, p3 === `live` ? `live` : p3 === `soon` ? `soon` : `off`, { fs: s2 ? `xs` : `sm` });
    G(E2.text, () => {
      let t4 = j.sec, n3 = Se(ge(e3, t4));
      E2.text.text = p3 === `done` || g2 || !v2 ? n3 : `${n3} · ${v2}`;
    }, a2), f2.add(new B(i2, { pad: [s2 ? 1 : 3, 0, 0, 0] })).add(E2.seal);
  }, a2), W(p2, () => {
    let e3 = Z(n2, r2), t3 = e3 ? I.ranks[e3.id] : void 0;
    return e3 ? JSON.stringify([e3.id, t3?.me, M(e3, j.sec) === `live` && !t3?.me ? fe(e3, j.sec) : null]) : ``;
  }, () => {
    let e3 = Z(n2, r2), t3 = e3 ? I.ranks[e3.id] : void 0;
    if (!e3) return;
    let s3 = t3?.me?.pos, c3 = t3?.me?.v ?? (M(e3, j.sec) === `live` ? fe(e3, j.sec) : void 0), l3 = s3 ? `x2` : `lg`, u3 = (e4, t4, n3) => {
      let r3 = p2.add(new K(i2, { maxWPct: 1 }, { ...H(i2.fs(e4), t4, e4 === `xs` ? 3 : 4), align: `right` }, n3, 1.12));
      r3.fit = 0.8;
    };
    if (u3(`xs`, L.gold200, b(s3 ? `ui.rank.yourRank` : `ui.race.noRank`)), u3(l3, `#ffffff`, s3 ? String(s3) : c3 === void 0 ? `—` : `${P(e3, c3)} / ${P(e3, e3.rank.min)}`), s3 && c3 !== void 0 && u3(`sm`, `#ffffff`, P(e3, c3)), o(e3.id)) {
      let n3 = p2.add(new K(i2, { maxWPct: 1 }, { ...H(i2.fs(`xs`), L.gold200, 3), align: `right` }, ``, 1.12));
      G(n3, () => {
        n3.text = M(e3, j.sec) === `live` ? be(e3, t3 ?? { me: null }, j.sec).sub : ``, n3.shown = !!n3.text;
      }, a2);
    }
  }, a2), l2;
}
var Q = `#141c3c`, Kt = `#4a5470`, qt = `#e7e9ef`, Jt = `#1f56a8`, Yt = () => v(`art/win-race`) ? _(`art/win-race`) : ``, Xt = (e2) => v(`art/win-race-tam-${e2}`) ? _(`art/win-race-tam-${e2}`) : e2.length > 1 ? Xt(e2.slice(-1)) : Yt();
function Zt(e2) {
  let t2 = e2.body.content.lay.pad ?? rt();
  return typeof t2 == `number` ? [t2, t2, t2, t2] : t2.length === 2 ? [t2[0], t2[1], t2[0], t2[1]] : [t2[0], t2[1], t2[2], t2[3]];
}
function Qt(e2) {
  let t2 = Zt(e2), n2 = e2.body;
  return [t2[3], t2[1] + Math.max(0, n2.w - n2.content.w)];
}
var $t = (e2) => () => 12 - X(e2, 2), en = `#fbd56c`;
function tn(e2, t2, n2, r2, i2) {
  let a2 = new He(e2, { shrink: 0, h: r2, pad: [0, X(e2, J() ? 3.5 : 7)] }, { text: t2, color: n2, solid: true });
  return a2.tx.style({ px: i2 }), a2;
}
var nn = (e2) => e2 instanceof z || e2.kids.some(nn), rn = class extends B {
  art;
  place = () => {
  };
  H;
  top;
  side;
  up;
  boxes = [];
  constructor(e2, t2, n2, r2, i2, a2 = [0, 8e-3, 1, 0.995], o2 = false) {
    super(e2, {}), this.H = t2, this.top = n2, this.side = r2, this.up = o2, this.art = this.add(new zt(e2, { abs: { x: 0, y: 0 } }, { url: i2, focus: [0.5, 0.5], crop: a2, over: (t3, n3, r3, i3) => Me(t3, r3, i3, this.boxes.map((e3) => e3.map((e4) => e4 * n3)), X(e2, 16) * n3) }));
  }
  textBoxes(e2, t2, n2, r2) {
    for (let i2 of e2.kids) {
      if (i2 === this.art || !i2.shown || !i2.lay.abs || !nn(i2)) continue;
      let e3 = t2 + (i2.lay.abs.x ?? 0), a2 = n2 + (i2.lay.abs.y ?? 0);
      if (i2.kids.some((e4) => e4.lay.abs)) {
        this.textBoxes(i2, e3, a2, r2);
        continue;
      }
      i2.mw > 0 && i2.mh > 0 && this.boxes.push([e3 - r2, a2 - r2 * 0.6, e3 + i2.mw + r2, a2 + i2.mh + r2 * 0.6].map(Math.round));
    }
  }
  intrinsic() {
    return this.lay.h = this.up ? this.H : Math.max(0, this.H - this.top()), super.intrinsic(), [0, this.lay.h];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.top(), [a2, o2] = this.side(), s2 = n2 + a2 + o2;
    this.art.lay.abs = { x: -a2, y: -i2 }, this.art.lay.w = s2, this.art.lay.h = this.up ? this.H + i2 : this.H, this.art.measure();
    for (let e3 of this.kids) e3 !== this.art && e3.shown && e3.measure();
    this.place(s2, a2, this.up ? 0 : i2), this.boxes = [], this.textBoxes(this, a2, i2, X(this.root, 10)), this.art.refresh(JSON.stringify(this.boxes)), super.arrange(e2, t2, n2, r2);
  }
}, an = [[L.gold200, L.gold500, L.gold800], [`#f7f9fc`, `#c9d3e3`, `#4f5d78`], [`#ffeede`, `#f0b886`, `#8a4a1c`], [`#e9fbfa`, `#8fd9d4`, `#226f6b`]];
function on(e2, t2, n2, r2, i2, a2 = r2, o2 = X(e2, 6)) {
  let [s2, c2, l2] = an[Math.min(t2, 3)], u2 = new R(e2, { h: r2, minW: a2, dir: `row`, align: `center`, justify: `center`, pad: [0, o2], shrink: 0 }, `rc-rg-${Math.min(t2, 3)}`, { r: Ae.pill, fill: [[0, s2], [1, c2]], border: [2, `#ffffff`], inset: [[1.5, l2]], drop: [[2, 0, ke(0.22)]] });
  return u2.add(new z(e2, {}, { px: i2, weight: 900, color: l2 }, n2)), u2;
}
function sn(e2, t2, n2, r2, i2) {
  let a2 = new ct(e2, { gap: r2, shrink: 0 }, t2, n2 / Ne(), { exact: true });
  for (let e3 of a2.cells) e3.kids.find((e4) => e4 instanceof Re)?.slotFont(i2);
  if (J()) for (let t3 of a2.cells) t3.tapFloor = false, t3.tapMin = (n2 + r2) / X(e2, 1);
  return a2;
}
function cn(e2, t2, n2, r2) {
  let i2 = t2.add(new B(e2.root, { dir: `col`, align: `stretch`, gap: 6 }));
  W(i2, () => `${Z(n2, r2)?.id ?? ``}|${n2.view}`, () => {
    let t3 = Z(n2, r2);
    t3 && (un(e2, i2, t3), n2.view === `list` ? mn(e2, i2, n2, r2) : dn(e2, i2, t3));
  }, (t3) => e2.crash(t3));
}
function ln(e2) {
  let t2 = j.sec, n2 = e2.count ? pe(t2).filter((n3) => n3.id !== e2.id && n3.count === e2.count && M(n3, t2) === `live`) : [], r2 = u(e2) ? I.wallet.events[h(e2.id, e2.weekly ? m(e2, t2).from : 0)] ?? 0 : 0;
  return r2 > 0 ? b(`ui.race.soldOff`, { n: S(r2) }) : n2.length ? b(`ui.race.sameCount`, { list: n2.map((e3) => A.event(e3.id)).join(` · `) }) : u(e2) ? b(`ui.race.spendNote`) : e2.rank?.by && e2.rank.by !== `guild` ? b(`ui.race.stateNote`) : ``;
}
function un(e2, t2, n2) {
  let r2 = e2.root, i2 = ln(n2);
  const scopeNote = t2.add(new B(r2, { dir: `col`, align: `stretch` }));
  W(scopeNote, () => rankScopeNotice(I.ranks[n2.id], M(n2, j.sec)), () => {
    const notice = rankScopeNotice(I.ranks[n2.id], M(n2, j.sec));
    if (notice) scopeNote.add(new K(r2, { maxWPct: 1, pad: [2, 4] },
      { px: r2.fs(`xs`), weight: 600, color: V.sub }, notice, 1.3));
  }, (error) => e2.crash(error));
  if (!i2) return;
  if (T.short) {
    t2.add(new K(r2, { maxWPct: 1, pad: [0, 4] }, { px: r2.fs(`xs`), weight: 600, color: V.body }, i2, 1.3));
    return;
  }
  let a2 = (e3) => X(r2, e3), o2 = t2.add(new B(r2, { dir: `row`, align: `center`, gap: a2(6), pad: [a2(2), 0, a2(1), a2(2)] }));
  o2.add(Ye(r2, a2(9))), o2.add(new K(r2, { grow: 1, shrink: 1 }, { px: Y(r2, 11.5), weight: 800, color: Jt }, i2, 1.25));
}
function dn(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), s2 = t2.add(new B(r2, { dir: `col`, align: `stretch` })), c2 = false;
  W(s2, () => {
    let e3 = I.ranks[n2.id];
    return e3 ? JSON.stringify([e3.cuts, e3.me, e3.n, e3.rows[0]?.name, e3.rows[0]?.value, M(n2, j.sec), y.locale]) : `load`;
  }, () => {
    let t3 = I.ranks[n2.id], i3 = j.sec;
    if (!t3) {
      s2.add(new qe(r2, {}, { rows: 5, avatar: true, retry: () => F(`eventRank`, { ev: n2.id }) }));
      return;
    }
    let d2 = n2.rank.top, f2 = u(n2), m2 = t3.me, h2 = l(n2, m2?.pos), g2 = p(n2), y2 = m2?.nx ? d2.findIndex((e3) => e3.upTo === m2.nx[0]) : -1, x2 = (e3) => {
      if (f2) return;
      let r3 = t3.cuts?.[e3];
      return r3 == null ? b(`ui.race.cutMin`, { v: P(n2, n2.rank.min) }) : b(`ui.race.cut`, { v: P(n2, r3) });
    }, w2 = () => new He(r2, { shrink: 0 }, { text: `${b(`ui.guild.you`)} · ${b(`ui.race.myPos`, { pos: S(m2.pos) })}${f2 || m2.pos === 1 ? `` : ` · ${P(n2, m2.v)}`}`, color: L.rose600, solid: true }), D2 = o(n2.id) ? `` : be(n2, t3, i3).sub, ee2 = t3.n !== void 0 && t3.n < g2 && M(n2, i3) === `live` ? b(`ui.race.seats`, { n: t3.n, max: g2 }) : ``, O2 = h2 < 0 ? [m2?.pos ? b(`ui.race.myPos`, { pos: S(m2.pos) }) : ``, D2, ee2].filter(Boolean).join(` · `) : void 0;
    if (o(n2.id)) {
      let e3 = s2.add(new B(r2, { dir: `row`, align: `center`, gap: 4, pad: [5, 6] }));
      for (let t4 of n2.tiers ?? []) {
        let n3 = e3.add(new B(r2, { dir: `col`, align: `center`, grow: 1, shrink: 1, w: 0, gap: 3 }));
        n3.add(new ct(r2, {}, t4.reward, T.short ? 34 : 40)), n3.add(new K(r2, { maxWPct: 1 }, { px: r2.fs(`sm`), weight: 800, color: V.body, align: `center` }, b(`ui.profession.milestone`, { n: t4.need }), 1.2));
      }
    }
    Rt(s2, { title: ``, section: true, cell: 44, ...T.short && { cellGap: 10 }, cabinetArt: v(`art/win-race`) ? _(`art/win-race`) : void 0, cabinet: (i4) => {
      let s3 = we(n2), c3 = T.narrow, l2 = i4.add(new B(r2, { dir: `row`, align: `center`, gap: c3 ? 8 : 12 })), u2 = s3.title ? a[s3.title] : void 0;
      if (u2?.profession && u2.mods?.dmgPct) {
        let e3 = l2.add(new B(r2, { dir: `col`, align: `start`, gap: 3, grow: 1, shrink: 1, w: 0 }));
        e3.add(ft(r2, {}, u2.id, c3 ? 22 : 28, false, c3 ? 138 : 250)), e3.add(new K(r2, { maxWPct: 1 }, { px: r2.fs(`xs`), weight: 700, color: V.body }, b(`ui.profession.rewardSummary`, { pct: `+` + C(u2.mods.dmgPct * 100), n: 30 }), 1.2)), l2.add(new ct(r2, { gap: c3 ? 32 : 6, shrink: 0 }, d2[0].reward, c3 ? 34 : 44));
        return;
      }
      let f3 = { sect: E.sect, gender: E.appearance?.gender, realm: E.realm ?? 0, layer: E.layer ?? 1 };
      l2.add(new Xe(r2, { shrink: 0 }, { ...f3, ...s3.outfit ? { outfit: s3.outfit.id } : {}, back: s3.layers.find((e3) => e3.slot === `back`)?.id, spirit: s3.layers.find((e3) => e3.slot === `spirit`)?.id }, c3 ? 72 : 84));
      let p2 = l2.add(new B(r2, { dir: `col`, align: `start`, gap: 4, grow: 1, shrink: 1, w: 0 }));
      p2.add(new z(r2, {}, { px: r2.fs(`xs`), weight: 800, color: L.rose700 }, b(`ui.race.prizeTop`))), p2.add(lt((e3) => new ct(r2, { gap: 6 }, d2[0].reward, e3), c3 ? 34 : 44, c3 ? 230 : 440));
      let h3 = t3.rows[0], g3 = p2.add(new B(r2, { dir: `row`, align: `center`, gap: 6 }));
      m2?.pos === 1 ? (g3.add(w2()), D2 && g3.add(new K(r2, { shrink: 1 }, { px: r2.fs(`sm`), weight: 700, color: L.jade700 }, D2, 1.25))) : h3 && (!o(n2.id) || t3.rows[1]?.pos !== 1) && (g3.add(new K(r2, { shrink: 1 }, { px: r2.fs(`sm`), weight: 700, color: V.body }, b(`ui.race.holder`, { name: h3.name }), 1.25)), h3.value !== void 0 && g3.add(hn(e2, n2, h3.value)));
    }, tiers: d2.slice(1).map((e3, t4) => {
      let i4 = t4 + 1, a2 = d2[i4 - 1].upTo + 1;
      return { title: oe(n2, i4), place: i4, mark: a2 < e3.upTo ? `${a2}-${e3.upTo}` : a2, reward: e3.reward, mine: h2 === i4, sub: x2(i4), badges: [...i4 === y2 && m2?.nx ? [new He(r2, { shrink: 0 }, { text: `▲ ${b(`ui.race.next`, { n: f2 || n2.rank?.by === `level` ? S(m2.nx[1]) : P(n2, m2.nx[1]), to: ce(m2.nx[0]) })}`, color: L.jade600, solid: true })] : [], ...h2 === i4 ? [w2()] : []] };
    }), me: O2 || void 0, rail: h2 === 0 ? -1 : h2 > 0 ? h2 - 1 : d2.length - 1, onMine: (t4) => {
      c2 || o(n2.id) || (c2 = true, e2.scene.events.once(`postupdate`, () => e2.scene.events.once(`postupdate`, () => {
        t4.c.active && t4.h && ze(t4, true);
      })));
    } });
  }, i2);
}
var fn = { amber: V.value, jade: L.jade600, ink: V.body, muted: V.sub };
function pn(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = T.short, s2 = !o2 && !n2.one, c2 = (e3) => X(i2, e3), l2 = (e3) => Y(i2, e3), u2 = (e3) => {
    let t3 = Z(n2, r2)?.id;
    return n2.grp[r2] ?? e3.find(([, e4]) => e4.some((e5) => e5.id === t3))?.[0] ?? e3[0]?.[0];
  };
  W(t2, () => {
    let e3 = j.sec, t3 = N(e3, r2), n3 = ue(t3, e3);
    return JSON.stringify([n3.map(([e4, t4]) => [e4, t4.map((e5) => e5.id)]), s2 && n3.length > 1 ? u2(n3) : ``]);
  }, () => {
    let d2 = j.sec, f2 = Z(n2, r2)?.id ?? ``, p2 = ue(N(d2, r2), d2), m2 = (e3) => {
      n2.sel[r2] = e3, n2.grp[r2] = null;
    }, h2 = s2 && p2.length > 1 ? u2(p2) : null, g2 = (e3) => [e3.id, A.event(e3.id), re(e3), ` `], _2 = (t3, i3) => {
      let o3 = ``;
      G(t3, () => {
        let e3 = j.sec;
        for (let n3 of i3) {
          let [r3, i4] = _e(n3, e3);
          t3.status(n3.id, r3, fn[i4]);
        }
      }, a2), G(t3, () => {
        let a3 = Z(n2, r2)?.id ?? ``;
        if (t3.value = a3, n2.one || a3 === o3) return;
        o3 = a3;
        let s3 = t3.kids[i3.findIndex((e3) => e3.id === a3)];
        s3 && e2.scene.events.once(`postupdate`, () => e2.scene.events.once(`postupdate`, () => {
          s3.c.active && s3.h && t3.value === a3 && ze(s3, true);
        }));
      }, a2);
    };
    if (n2.one) {
      let e3 = p2.flatMap(([, e4]) => e4);
      _2(t2.add(new mt(i2, {}, { items: e3.map(g2), value: f2, row: true }, m2)), e3);
      return;
    }
    for (let [e3, u3] of p2) {
      let d3 = h2 !== null && e3 !== h2, p3 = t2.add(d3 ? new R(i2, { dir: `row`, align: `center`, minH: c2(30), pad: [c2(3), c2(14), c2(3), c2(14)] }, `rc-grp-shut`, Oe(Ae.lg, De)) : new B(i2, { dir: `col`, align: `start`, gap: 0, pad: [o2 ? 0 : 2, 2, 0, 2] })), v2 = d3 ? p3.add(new B(i2, { dir: `col`, align: `start`, grow: 1, shrink: 1 })) : p3, y2 = v2.add(new z(i2, {}, { px: s2 ? l2(13.3) : i2.fs(`sm`), weight: 800, color: V.title }, ``)), x2 = v2.add(new z(i2, {}, { px: s2 ? l2(11.6) : i2.fs(`xs`), weight: s2 ? 700 : 500, color: V.sub }, ``));
      d3 && (p3.add(new Le(i2, { w: c2(12), h: c2(8), shrink: 0 }, (e4, t3, n3, r3) => {
        e4.strokeStyle = L.navy900, e4.lineWidth = 2.6 * t3, e4.lineCap = `round`, e4.lineJoin = `round`, e4.beginPath(), e4.moveTo(n3 * 0.12, r3 * 0.2), e4.lineTo(n3 / 2, r3 * 0.8), e4.lineTo(n3 * 0.88, r3 * 0.2), e4.stroke();
      })), p3.onTap(() => {
        n2.grp[r2] = e3;
      })), G(p3, () => {
        let t3 = j.sec, n3 = ae(e3, u3[0], t3), r3 = ge(u3[0], t3);
        y2.text = `${b(`ui.race.group.${e3}`)}${n3 ? ` · ${n3}` : ``}`, x2.shown = u3.every((e4) => ge(e4, t3) === r3), x2.text = r3;
      }, a2), d3 || _2(t2.add(new mt(i2, {}, { items: u3.map(g2), value: f2, wrap: true, ...s2 && { fit: { s: c2(30), h: c2(34), ix: c2(7.5), tx: c2(48), fs: l2(15.4), sub: l2(11.4), lh: 1.1, gap: 0 } } }, m2)), u3);
    }
  }, a2);
}
function mn(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = T.narrow, s2 = t2.add(new B(i2, { dir: `col`, align: `stretch` }));
  W(s2, () => {
    let e3 = Z(n2, r2);
    if (!e3) return ``;
    let t3 = I.ranks[e3.id];
    return `${e3.id}|${M(e3, j.sec)}|${t3 ? JSON.stringify([t3.rows.map((e4) => [e4.name, e4.sect, e4.gender, e4.realm, e4.sub, e4.emblem, e4.pos]), O.guild?.name]) : `load`}`;
  }, () => {
    let t3 = Z(n2, r2), c2 = j.sec;
    if (!t3) return;
    let l2 = I.ranks[t3.id];
    if (!l2) {
      s2.add(new qe(i2, {}, { rows: 5, avatar: true, retry: () => F(`eventRank`, { ev: t3.id }) }));
      return;
    }
    if (!l2.rows.length) {
      s2.add(new Je(i2, {}, { icon: `podium-winner`, title: M(t3, c2) === `soon` ? b(`ui.race.notOpen`) : b(`ui.race.empty`, { min: P(t3, t3.rank.min) }) }));
      return;
    }
    let u2 = s2.add(new Ge(i2, {}, { flush: true, bold: true, tone: L.gold500 }));
    u2.rows.lay.gap = ht.gap();
    let d2 = t3.rank?.by === `guild`;
    l2.rows.forEach((n3, r3) => {
      let s3 = n3.pos ?? r3 + 1, c3 = u2.rows.add(new ht(i2, {}, s3)), l3 = new B(i2, { dir: `row`, justify: `end`, align: `center`, minW: o2 ? 0 : 96 });
      if (W(l3, () => String(I.ranks[t3.id]?.rows[r3]?.value ?? ``), () => l3.add(hn(e2, t3, I.ranks[t3.id]?.rows[r3]?.value)), a2), d2) {
        c3.add(new vt(i2, {}, { emblem: n3.emblem, name: n3.name, leader: n3.sub, rank: s3, highlight: n3.name === O.guild?.name })).trail.add(l3);
        return;
      }
      let f2 = c3.add(new gt(i2, {}, { rank: s3, name: n3.name, sect: n3.sect, gender: n3.gender, realm: n3.realm, selected: n3.name === E.name }, () => st(n3.name))), p2 = f2.kids[3].add(new B(i2, { dir: `row`, align: `center`, gap: 4 }));
      n3.sect && p2.add(new z(i2, { shrink: 1 }, { px: i2.fs(`xs`), weight: 500, color: V.sub }, A.sect(n3.sect))), n3.sub && p2.add(new He(i2, { shrink: 1 }, { text: n3.sub, tone: `accent`, icon: `pagoda` })), n3.name === E.name && f2.trail.add(new He(i2, {}, { text: b(`ui.guild.you`), tone: `accent` })), f2.trail.add(l3);
    });
  }, a2);
}
function hn(e2, t2, n2) {
  return n2 === void 0 ? new B(e2.root, {}) : t2.rank?.by === `power` ? yt(e2.root, {}, n2, `sm`) : new bt(e2.root, {}).set(re(t2), P(t2, n2));
}
var gn = class extends Le {
  constructor(e2, t2, n2) {
    super(e2, { w: n2, h: n2 }, (r2, i2, a2) => {
      let o2 = a2 / 2;
      r2.fillStyle = `#ffffff`, r2.beginPath(), r2.arc(o2, o2, o2 - 1 * i2, 0, Math.PI * 2), r2.fill(), r2.lineWidth = 1.2 * i2, r2.strokeStyle = L.sky300, r2.stroke(), t2 && (r2.font = `700 ${e2.fs(n2 > 40 ? `md` : `xs`)}px ${Te}`, r2.fillStyle = L.jade600, r2.textAlign = `center`, r2.textBaseline = `middle`, r2.fillText(String(t2), o2, o2 + 0.5 * i2));
    }), this.update(`${t2}|${n2}`);
  }
};
function _n(e2, t2, n2, r2) {
  if (!t2) return new gn(e2, n2, r2);
  let i2 = new Ve(e2, {}, { name: t2.name, size: r2, sect: t2.sect, gender: t2.gender, realm: t2.realm });
  return i2.onTap(() => st(t2.name)), i2;
}
function vn(e2, t2, n2, r2) {
  let i2 = I.firsts?.[t2.id] ?? [], a2 = T.narrow, o2 = new R(e2, { dir: `col`, align: `center`, gap: 4, pad: n2 ? [6, 6, 7, 6] : [8, 6, 8, 6] }, `pt-tile-w`, { ...Ee.card, r: Ae.lg }), s2 = o2.add(new K(e2, { maxW: r2 }, { px: e2.fs(n2 ? `xs` : `sm`), weight: 700, color: V.title, align: `center` }, A.firstShort(t2.id), 1.2));
  G(s2, () => {
    s2.text = A.firstShort(t2.id);
  });
  let c2 = o2.add(new B(e2, { dir: `row`, align: `end`, justify: `center`, gap: a2 ? 6 : 10 })), l2 = n2 ? a2 ? 34 : 38 : a2 ? 40 : 46, u2 = a2 ? 28 : 32;
  t2.slots > 1 && c2.add(_n(e2, i2[1], 2, u2)), c2.add(_n(e2, i2[0], 1, l2)), t2.slots > 2 && c2.add(_n(e2, i2[2], 3, u2));
  let d2 = (t3, n3) => {
    let i3 = new Fe(e2, { maxW: r2 }, { px: e2.fs(`xs`), weight: n3 ? 800 : 600, color: n3 ? L.gold800 : L.ink800, align: `center` }, 1.2, n3 ? 2 : 1, t3);
    return n3 && i3.setWrap(r2), i3;
  };
  if (i2[0] ? o2.add(d2(i2[0].name, true)) : o2.add(new Fe(e2, { maxW: r2 }, { px: e2.fs(`xs`), weight: 600, color: V.sub, align: `center` }, 1.2, 1, b(`ui.race.firstOpen`))), i2.length > 1) {
    let t3 = o2.add(new ot(e2, { maxW: r2 }, 6, 1, `center`));
    i2.slice(1, 3).forEach((e3, n3) => t3.add(d2(`${n3 + 2}. ${e3.name}`, false)));
  }
  return i2.length || o2.c.setAlpha(0.82), o2;
}
function yn(e2, t2, n2, r2 = () => 0) {
  let a2 = e2.root, o2 = (t3) => e2.crash(t3), s2 = T.narrow, l2 = T.short, u2 = s2 && !l2, d2 = c[0];
  if (!l2) {
    Tn(e2, t2, r2);
    return;
  }
  f2();
  function f2() {
    let n3 = Vt(t2, [0.5, 0.5], l2 ? 84 : u2 ? 150 : 124), r3 = y.locale;
    G(n3, () => {
      r3 !== y.locale && (r3 = y.locale, e2.body.restore(e2.body.pos));
    }, o2);
    let s3 = (e3) => n3.content.add(new B(a2, { dir: `row`, align: `end`, justify: `between`, gap: 12, grow: e3 })), f3 = s3(1), p3 = s3(0), m2 = f3.add(new B(a2, { dir: `row`, align: `center`, gap: 6, shrink: 1 })), h2 = m2.add(new K(a2, { shrink: 1 }, H(a2.fs(l2 ? `xl` : `x2`)), b(`ui.race.tab.firsts`), 1.15));
    G(h2, () => {
      h2.text = b(`ui.race.tab.firsts`);
    }, o2), m2.add(new We(a2, {}, () => b(`ui.race.tab.firsts`), () => [[`podium-winner`, i() === void 0 ? b(`ui.race.firstsOff`) : b(`ui.race.firstsNote`)]]));
    let g2 = f3.add(new B(a2, { dir: u2 ? `col` : `row`, align: `end`, gap: u2 ? 0 : 6 }));
    W(g2, () => I.firsts === null ? `` : String(c.filter((e3) => Ce(e3) > 0).length), () => {
      if (I.firsts === null) return;
      g2.add(new z(a2, {}, H(l2 ? Math.round(a2.fs(`x2`) * 1.2) : a2.fs(`x2`), `#ffffff`, l2 ? 4 : 5), `${c.filter((e4) => Ce(e4) > 0).length}/${c.length}`));
      let e3 = g2.add(new K(a2, { pad: [0, 0, l2 || u2 ? 0 : 6, 0] }, H(a2.fs(l2 ? `xs` : `sm`), L.gold200, 4), b(`ui.race.fOwned`), 1.2));
      G(e3, () => {
        e3.text = b(`ui.race.fOwned`);
      }, o2);
    }, o2);
    let _2 = (e3, t3, n4) => {
      let r4 = p3.add(new B(a2, { dir: l2 ? `row` : `col`, align: l2 ? `center` : n4 ? `end` : `start`, gap: l2 ? 6 : 3 })), i2 = r4.add(new K(a2, {}, H(a2.fs(l2 ? `xs` : `sm`), L.gold200, 4), e3(), 1.2));
      G(i2, () => {
        i2.text = e3();
      }, o2), r4.add(new ct(a2, {}, t3, l2 ? 30 : u2 ? 34 : 40));
    };
    _2(() => b(`ui.race.fFirst`), d2.first, false), d2.rest && _2(() => b(`ui.race.fRest`, { n: d2.slots }), d2.rest, true);
  }
  let p2 = t2.add(new B(a2, { dir: `col`, align: `stretch`, gap: 12 }));
  W(p2, () => I.firsts === null ? `load` : JSON.stringify(I.firsts), () => {
    if (I.firsts === null) {
      p2.add(new qe(a2, {}, { rows: 6, avatar: true, retry: () => F(`firsts`, {}) }));
      return;
    }
    let t3 = () => e2.inner(), n3 = de(), [, r3] = n3[0], i2 = p2.add(new Ge(a2, {}, { label: b(`ui.race.fg.realm`), icon: ie.realm, tone: L.jade700, bare: true }));
    G(i2.title, () => {
      i2.title.text = b(`ui.race.fg.realm`);
    }, o2);
    let c2 = Math.max(2, Math.min(5, Math.floor(t3() / 175))), l3 = s2 ? 6 : 10, u3 = i2.rows.add(new et(a2, {}, { cols: c2, gap: l3, width: t3 }));
    for (let e3 of r3) u3.add(vn(a2, e3, false, (t3() - l3 * (c2 - 1)) / c2 - 12));
    let d3 = n3.slice(1), f3 = t3() >= 860, m2 = s2 ? 8 : 12, h2 = d3.reduce((e3, [, t4]) => e3 + t4.length, 0), g2 = t3() >= 520 ? 2 : 1, _2 = p2.add(f3 ? new B(a2, { dir: `row`, align: `start`, gap: m2 }) : new et(a2, {}, { cols: g2, gap: m2, stretch: false, width: t3 }));
    for (let [e3, n4] of d3) {
      let r4 = f3 ? (t3() - m2 * (d3.length - 1)) * n4.length / h2 : (t3() - m2 * (g2 - 1)) / g2, i3 = _2.add(new Ge(a2, f3 ? { grow: n4.length, shrink: 1, w: 0 } : {}, { label: b(`ui.race.fg.${e3}`), icon: ie[e3], tone: L.jade700, bare: true }));
      i3.title.style({ wrap: Math.max(48, r4 - 64) }), G(i3.title, () => {
        i3.title.text = b(`ui.race.fg.${e3}`);
      }, o2);
      let s3 = i3.rows.add(new B(a2, { dir: `row`, align: `stretch`, gap: 6 }));
      for (let e4 of n4) {
        let t4 = s3.add(vn(a2, e4, true, (r4 - 6 * (n4.length - 1)) / n4.length - 12));
        t4.lay.grow = 1, t4.lay.shrink = 1, t4.lay.w = 0;
      }
    }
  }, o2);
}
function bn(e2, t2, n2, r2, i2 = () => 0) {
  let a2 = e2.root, o2 = (t3) => e2.crash(t3);
  if (!T.short) {
    Dn(e2, t2, i2);
    return;
  }
  let s2 = t2.add(new B(a2, { dir: `row`, align: `center`, gap: 8, pad: [2, 2, 0, 2] }));
  s2.add(new U(a2, {}, { size: T.row, variant: `line`, icon: `podium-winner`, text: b(`ui.race.toRace`) }, () => {
    n2.tab = se(j.sec);
  })), s2.measure(), kt(t2, `race`, { balance: false, note: b(`ui.race.counterNote`), fail: o2, room: () => r2() - s2.mh - 8, stage: v(`art/win-race`) ? _(`art/win-race`) : void 0, cols: 4, named: true });
}
var xn = { d: { H: 173, tx: 17, tcy: 35, tpx: 29, coin: 31, cx: 25, ccy: 80, cpx: 19, nx: 26, ncy: 118, npx: 42, gr: 176.5, g1: 17, c1: 31, g2: 100, c2: 113, gpx: 18.5, cell: 46.5, cg: 7.5, qpx: 14.5 }, m: { H: 165.3, tx: 13.7, tcy: 18, tpx: 17.4, coin: 18, cx: 15.5, ccy: 15.9, cpx: 12.5, nx: 20, ncy: 37.5, npx: 24.5, gr: 0, g1: 31.8, c1: 34.7, g2: 204, c2: 205.8, gpx: 12.5, cell: 35, cg: 4, qpx: 11 } }, Sn = 118.4, Cn = 126.4, wn = (e2, t2 = 800, n2 = `#ffffff`, r2 = 3) => ({ ...H(e2, n2, r2), weight: t2 });
function Tn(e2, t2, n2) {
  let r2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = J(), s2 = o2 ? xn.m : xn.d, l2 = (e3) => X(r2, e3), u2 = (e3) => Y(r2, e3), d2 = c[0], f2 = t2.add(new rn(r2, l2(s2.H), o2 ? $t(r2) : n2, () => Qt(e2), Xt(o2 ? `firsts-m` : `firsts-d`), void 0, !o2)), p2 = f2.add(new B(r2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: l2(o2 ? 2 : 4) })), m2 = p2.add(new z(r2, {}, wn(u2(s2.tpx), 900, `#ffffff`, o2 ? 3 : 4), b(`ui.race.tab.firsts`))), h2 = (o2 ? f2.add(new B(r2, { abs: { x: 0, y: 0 } })) : p2).add(new $e(r2, {}, () => b(`ui.race.tab.firsts`), () => [[`podium-winner`, i() === void 0 ? b(`ui.race.firstsOff`) : b(`ui.race.firstsNote`)]], l2(s2.coin)));
  G(m2, () => {
    m2.text = b(`ui.race.tab.firsts`);
  }, a2);
  let g2 = f2.add(new z(r2, { abs: { x: 0, y: 0 } }, wn(u2(s2.cpx), 800, `#ffffff`, o2 ? 2.5 : 3), ``)), _2 = f2.add(new z(r2, { abs: { x: 0, y: 0 } }, wn(u2(s2.npx), 900, en, o2 ? 3.5 : 5), ``));
  G(g2, () => {
    g2.text = I.firsts === null ? `` : b(`ui.race.fOwned`), _2.text = I.firsts === null ? `` : `${c.filter((e3) => Ce(e3) > 0).length}/${c.length}`;
  }, a2);
  let v2 = (e3, t3) => {
    let n3 = f2.add(new z(r2, { abs: { x: 0, y: 0 } }, wn(u2(s2.gpx), 900, en, o2 ? 3 : 3.5), e3()));
    G(n3, () => {
      n3.text = e3();
    }, a2);
    let i2 = f2.add(new B(r2, { abs: { x: 0, y: 0 } }));
    return i2.add(sn(r2, t3, l2(s2.cell), l2(s2.cg), u2(s2.qpx))), [n3, i2];
  }, x2 = v2(() => b(`ui.race.fFirst`), d2.first), S2 = d2.rest ? v2(() => b(`ui.race.fRest`, { n: d2.slots }), d2.rest) : null;
  f2.place = (e3, t3, n3) => {
    let r3 = (e4, r4, i3) => {
      e4.lay.abs = { x: r4 - t3, y: i3 - e4.mh / 2 - n3 };
    }, i2 = (e4, r4, i3) => {
      e4.lay.abs = { x: r4 - t3, y: i3 - n3 };
    };
    if (r3(p2, l2(s2.tx), l2(s2.tcy)), o2) r3(g2, e3 - l2(s2.cx) - g2.mw, l2(s2.ccy)), r3(_2, e3 - l2(s2.nx) - _2.mw, l2(s2.ncy)), r3(h2.parent, e3 - l2(s2.cx) - g2.mw - l2(3) - h2.mw, l2(s2.ccy)), r3(x2[0], l2(s2.g1), l2(Sn)), i2(x2[1], l2(s2.c1), l2(Cn)), S2 && (r3(S2[0], l2(s2.g2), l2(Sn)), i2(S2[1], l2(s2.c2), l2(Cn)));
    else {
      r3(g2, l2(s2.cx), l2(s2.ccy)), r3(_2, l2(s2.nx), l2(s2.ncy));
      let t4 = e3 - l2(s2.gr);
      r3(x2[0], t4, l2(s2.g1)), i2(x2[1], t4 + l2(1.5), l2(s2.c1)), S2 && (r3(S2[0], t4, l2(s2.g2)), i2(S2[1], t4 + l2(1.5), l2(s2.c2)));
    }
  };
  let C2 = t2.add(new B(r2, { dir: `col`, align: `stretch`, pad: [l2(o2 ? 2 : 4), 0, 0, 0] }));
  W(C2, () => I.firsts === null ? `load` : JSON.stringify([I.firsts, E.realm, y.locale]), () => {
    if (I.firsts === null) {
      C2.add(new qe(r2, {}, { rows: 6, avatar: true, retry: () => F(`firsts`, {}) }));
      return;
    }
    let t3 = de(), n3 = e2.inner(), i2 = c.find((e3) => e3.stat === `realm` && e3.at > (E.realm ?? 0) && Ce(e3) < e3.slots)?.id, a3 = (e3, t4) => {
      let n4 = e3.add(new B(r2, { dir: `row`, align: `center`, gap: l2(o2 ? 6 : 9), pad: o2 ? [l2(5), 0, l2(3), l2(7)] : [l2(3), 0, l2(1), 0] }));
      n4.add(new it(r2, ie[t4], l2(o2 ? 21 : 28))), n4.add(new z(r2, {}, { px: u2(o2 ? 13.5 : 17.5), weight: 800, color: Q }, b(t4 === `realm` ? `ui.race.fg.realmUp` : `ui.race.fg.${t4}`))), o2 ? e3.add(new R(r2, { h: l2(1), shrink: 0 }, `rc-tier-sep`, { r: 0, fill: qt })) : n4.add(new R(r2, { h: l2(1), grow: 1, shrink: 1, dx: l2(6) }, `rc-tier-sep`, { r: 0, fill: qt }));
    }, s3 = (e3, t4, n4, a4) => {
      let s4 = n4 / (o2 ? 358 : a4 ? 495 : 360), [c2, d4, f4, p4] = (o2 ? [3, 72, 122, 87] : a4 ? [16, 151, 149, 100] : [22, 183, 0, 0]).map((e4) => l2(e4) * (o2 ? Math.min(1, s4) : s4));
      t4.forEach((s5, m4) => {
        let h4 = I.firsts?.[s5.id] ?? [], g4 = s5.id === i2, _3 = h4.length > 0, v3 = e3.add(new R(r2, { dir: `row`, align: `center`, minH: l2(o2 ? _3 ? 31.4 : 25 : a4 ? 30.4 : 24), pad: [l2(1), l2(o2 ? 1 : 8), l2(1), c2] }, `rc-tier-${g4 ? `on` : `off`}`, g4 ? { r: l2(o2 ? 7 : 9), fill: je(L.gold300, 0.3) } : null)), y2 = v3.add(new Fe(r2, { w: d4, shrink: 0 }, { px: u2(o2 ? 11.5 : 15.5), weight: 800, color: Q }, 1.15, 0, s5.stat === `realm` ? A.realm(s5.at) : A.firstShort(s5.id)));
        Pt(y2, u2(o2 ? 11.5 : 15.5), d4 - l2(o2 ? 1 : 3), 0.72);
        let x3 = new Set(y2.text.split(/\s+/)), S3 = () => y2.t.getWrappedText(y2.text).some((e4) => e4.trim().split(/\s+/).some((e5) => e5 && !x3.has(e5)));
        for (let e4 = 0.68; e4 >= 0.56 && S3(); e4 -= 0.04) y2.style({ px: u2(o2 ? 11.5 : 15.5) * e4 });
        let C3 = l2(24), w2 = l2(o2 ? 18 : 21), T2 = (e4, t5) => {
          let n5 = new Ve(r2, { shrink: 0 }, { name: e4.name, size: t5, sect: e4.sect, gender: e4.gender, realm: e4.realm });
          return n5.onTap(() => st(e4.name)), n5;
        }, E2 = (e4) => o2 ? on(r2, e4 - 1, String(e4), l2(14.5), u2(9.5), l2(14.5), l2(3)) : on(r2, e4 - 1, String(e4), l2(20), u2(13), l2(20), l2(4));
        if (_3) {
          let e4 = v3.add(new B(r2, { dir: `row`, align: `center`, gap: l2(o2 ? 2.5 : 3), ...f4 ? { w: f4, shrink: 0 } : { grow: 1, shrink: 1 } }));
          e4.add(E2(1)), e4.add(T2(h4[0], C3)), e4.add(new Fe(r2, { dx: l2(2) }, { px: u2(o2 ? 9 : 13.5), weight: 800, color: L.gold800 }, 1.1, 3, h4[0].name)).setWrap(Math.max(l2(40), (f4 || n4 - c2 - d4) - C3 - l2(o2 ? 22 : 30)));
          for (let e5 = 2; e5 <= s5.slots; e5++) {
            let t5 = h4[e5 - 1], i3 = e5 === 2 ? p4 : 0, a5 = v3.add(new B(r2, { dir: `row`, align: `center`, gap: l2(o2 ? 2 : 5), ...i3 ? { w: i3, shrink: 0 } : { grow: 1, shrink: 1, w: 0 } }));
            if (o2 && a5.add(E2(e5)), !t5) {
              a5.add(new gn(r2, o2 ? 0 : e5, w2));
              continue;
            }
            a5.add(T2(t5, w2));
            let s6 = a5.add(new z(r2, { shrink: 1 }, { px: u2(o2 ? 9 : 13), weight: 700, color: o2 ? L.gold800 : Q }, t5.name));
            Ie(s6, u2(o2 ? 9 : 13), Math.max(l2(24), (i3 || n4 - c2 - d4 - f4 - p4 - l2(o2 ? 1 : 8)) - w2 - l2(o2 ? 18.5 : 8)), 0.7);
          }
        } else {
          if (o2) v3.add(new B(r2, { w: l2(18), shrink: 0 }));
          else {
            g4 && v3.add(E2(1));
            let e4 = v3.add(new B(r2, { dir: `row`, align: `center`, gap: l2(a4 ? 30 : 5), pad: [0, l2(a4 ? 26 : 5), 0, l2(g4 ? 3 : 16)] }));
            for (let t5 = 0; t5 < (a4 ? Math.min(2, s5.slots) : 1); t5++) e4.add(new gn(r2, 0, w2));
          }
          (!g4 || o2) && v3.add(new z(r2, {}, { px: u2(o2 ? 11.5 : 14), weight: 600, color: V.sub }, b(`ui.race.firstOpen`)));
        }
        g4 && v3.onTap(() => ne(`canhGioi`)), g4 && (v3.add(new B(r2, { grow: 1 })), v3.add(o2 ? tn(r2, `▲ ${b(`ui.race.fNext`)}`, L.jade600, l2(15), u2(9.5)) : new z(r2, {}, { px: u2(14.5), weight: 800, color: L.jade600 }, b(`ui.race.fNext`))));
        let D2 = t4[m4 + 1];
        D2 && !g4 && D2.id !== i2 && e3.add(new R(r2, { h: l2(1), shrink: 0 }, `rc-tier-sep`, { r: 0, fill: qt }));
      });
    };
    if (o2) {
      for (let [e3, r3] of t3) a3(C2, e3), s3(C2, r3, n3, e3 === `realm`);
      return;
    }
    let d3 = l2(11), f3 = (n3 - 2 * d3 - 1) * 495 / 855, p3 = n3 - 2 * d3 - 1 - f3, m3 = C2.add(new B(r2, { dir: `row`, align: `stretch`, gap: d3 })), h3 = m3.add(new B(r2, { dir: `col`, align: `stretch`, w: f3, shrink: 0 }));
    m3.add(new R(r2, { w: 1, shrink: 0 }, `rc-tier-sep`, { r: 0, fill: qt }));
    let g3 = m3.add(new B(r2, { dir: `col`, align: `stretch`, w: p3, shrink: 0 }));
    a3(h3, `realm`), s3(h3, t3[0][1], f3, true);
    for (let [e3, n4] of t3.slice(1)) a3(g3, e3), s3(g3, n4, p3, false);
  }, a2);
}
var En = { d: { H: 174, fy: 90, fh: 170, npx: 28, ph: 24, ppx: 15, dpx: 12.75, lpx: 20, bh: 47, gw: 178.5, ww: 154, bpx: 19.5, bi: 28, vh: 38, vpx: 18, cols: 6, gap: 6, ratio: 0.48, cpx: 17.5, cpr: 23, sg: 11 }, m: { H: 122, fy: 60, fh: 130, npx: 18, ph: 20, ppx: 10.8, dpx: 9.75, lpx: 14.4, bh: 40, gw: 124, ww: 110, bpx: 13, bi: 18, vh: 25, vpx: 12.3, cols: 3, gap: 6, ratio: 0.55, cpx: 13, cpr: 15, sg: 7 } };
function Dn(e2, t2, n2) {
  let r2 = e2.root, i2 = (t3) => e2.crash(t3), a2 = J() ? En.m : En.d, o2 = (e3) => X(r2, e3), s2 = (e3) => Y(r2, e3), c2 = `race`;
  Nt(c2) && F(`exInfo`, { ex: c2 });
  let l2 = ``, u2 = t2.add(new B(r2, { dir: `col`, align: `stretch`, gap: o2(a2.sg) }));
  W(u2, () => {
    let e3 = q(c2);
    return JSON.stringify([y.locale, e3.have, wt(c2).map(([e4, t3]) => [t3, St(e4.id), Dt(c2, e4)]), Tt(c2).map((e4) => e4.it.uid), At()]);
  }, () => {
    let { glyph: t3, label: i3, have: d2, lackSrc: f2, wares: p2, waysTitle: m2 } = xt(r2, c2);
    if (!p2.length) return;
    p2.some((e3) => e3.key === l2) || (l2 = (p2.find((e3) => !e3.held && !e3.out) ?? p2[0]).key);
    let h2 = u2.add(new B(r2, { dir: `col`, align: `stretch`, gap: o2(a2.sg) })), g2 = () => {
      h2.clear(), kn(e2, h2, p2.find((e3) => e3.key === l2), { glyph: t3, label: i3, have: d2, ways: (e3, t4) => Ze(e3, m2, { ...f2, short: t4 }) }, n2);
    };
    g2(), On(u2, a2, d2);
    let _2 = u2.add(new et(r2, {}, { cols: a2.cols, gap: o2(a2.gap), width: () => e2.inner() })), v2 = p2.map((e3) => _2.add(new Mt(r2, e3, { glyph: t3, have: d2 }, e3.key === l2, () => {
      if (l2 !== e3.key) {
        l2 = e3.key;
        for (let e4 of v2) e4.on = e4.ware.key === l2;
        g2();
      }
    }, A.item(e3.id), { pick: true, nameFirst: true, ratio: a2.ratio, look: 0.95, bare: { cpx: s2(a2.cpx), cpr: s2(a2.cpr) } }))), y2 = (e2.inner() - o2(a2.gap) * (a2.cols - 1)) / a2.cols - 6;
    for (let e3 of v2) {
      let t4 = e3.kids.find((e4) => e4 instanceof Fe);
      if (!t4) continue;
      let n3 = t4.fontPx, r3 = t4.fontCtx().measureText(t4.text).width / t4.k;
      r3 > y2 * 1.55 && t4.style({ px: Math.max(n3 * 0.7, n3 * y2 * 1.55 / r3) }), t4.setWrap(Math.max(40, y2));
      for (let e4 = t4.fontPx / n3 - 0.05; e4 >= 0.7 && t4.clipped; e4 -= 0.05) t4.style({ px: n3 * e4 });
    }
  }, i2);
}
function On(e2, t2, n2) {
  let r2 = e2.root, i2 = (e3) => X(r2, e3), a2 = (e3) => Y(r2, e3), o2 = q(`race`), s2 = e2.add(new B(r2, { dir: `row`, align: `center` })).add(new R(r2, { dir: `row`, align: `center`, gap: i2(t2.vh * 0.2), h: i2(t2.vh), pad: [0, i2(t2.vh * 0.18), 0, i2(t2.vh * 0.3)] }, `race-purse`, { r: Ae.pill, fill: `#ffffff`, drop: [[0, 1.5, `rgba(60,90,140,0.25)`], [2, 4, `rgba(20,40,80,0.12)`]] }));
  s2.add(new it(r2, o2.glyph, i2(t2.vh * 0.68))), s2.add(new z(r2, { shrink: 1 }, { px: a2(t2.vpx), weight: 800, color: Q }, o2.label)), s2.add(new z(r2, {}, { px: a2(t2.vpx), weight: 900, color: n2 > 0 ? Q : L.rose600 }, S(n2))), s2.add(new We(r2, { w: i2(t2.vh * 0.72), h: i2(t2.vh * 0.72), dx: i2(4) }, () => q(`race`).label, () => [[q(`race`).glyph, Ct(`race`, q(`race`).label, b(`ui.race.counterNote`))]])).kids[0].kids[0].style({ px: a2(t2.vpx), weight: 900 });
}
function kn(e2, t2, i2, a2, o2) {
  let s2 = e2.root, c2 = J(), l2 = c2 ? En.m : En.d, u2 = (e3) => X(s2, e3), d2 = (e3) => Y(s2, e3), f2 = n[r(i2.id) ?? ``], p2 = f2?.slot === `frame`, m2 = Et(i2.id), h2 = !!f2 && !p2 && f2.slot !== `back` && f2.slot !== `spirit`, g2 = t2.add(new rn(s2, u2(l2.H), c2 ? $t(s2) : o2, () => Qt(e2), m2 || Xt(`d`), m2 ? void 0 : [0, 0.02, 1, 0.9], !c2)), _2 = g2.add(new B(s2, { abs: { x: 0, y: 0 } })), v2 = _2.add(jt(s2, i2.id, Math.round(u2(h2 ? l2.H - 8 : p2 ? l2.fh : l2.fh * 1.25)), false));
  v2.lay.dy = 0, i2.qty > 1 && _2.add(new z(s2, { abs: { r: 0, b: 0 } }, wn(d2(c2 ? 12 : 18), 900), `×${S(i2.qty)}`)), _2.onTap(() => at(s2.scene, _2, { item: { uid: `shop-${i2.id}`, id: i2.id, qty: 1 }, compare: true }, { shop: true })), g2.place = (e3, t3, n2) => {
    _2.lay.abs = { x: e3 / 2 - _2.mw / 2 - t3, y: (h2 ? u2(l2.H) - u2(4) - _2.mh * (1.02 / 1.18) : u2(l2.fy) - _2.mh / 2) - n2 };
  };
  let y2 = f2 ? [b(`ui.cos.tab.${f2.slot}`), b(`ui.avatar.tier.${f2.tier}`)].join(` · `) : ``, x2 = t2.add(new B(s2, { dir: c2 ? `col` : `row`, align: c2 ? `stretch` : `center`, gap: u2(c2 ? 10 : 25), pad: [0, c2 ? u2(4) : 0, 0, u2(c2 ? 4 : 2)] })), C2 = x2.add(new B(s2, { dir: `col`, align: `stretch`, gap: u2(c2 ? 3 : 5), grow: 1, shrink: 1, w: 0, basis0: !c2 })), w2 = C2.add(new B(s2, { dir: `row`, align: `center`, gap: u2(c2 ? 14 : 21) })), T2 = w2.add(new z(s2, { shrink: 1 }, { px: d2(l2.npx), weight: 900, color: Q }, f2 ? A.cos(f2.id) : A.item(i2.id)));
  y2 && w2.add(new R(s2, { dir: `row`, align: `center`, h: u2(l2.ph), pad: [0, u2(l2.ph * 0.5)], shrink: 0 }, `race-kind`, { r: Ae.pill, fill: `#c8efcd` })).add(new z(s2, {}, { px: d2(l2.ppx), weight: 800, color: L.jade700 }, y2)), s2.scene.events.once(`postupdate`, () => {
    T2.c.active && w2.w > 0 && Ie(T2, d2(l2.npx), w2.w - (w2.kids[1]?.mw ?? 0) - u2(c2 ? 14 : 21), 0.6);
  }), C2.add(new K(s2, {}, { px: d2(l2.dpx), weight: 700, color: Kt }, f2 ? A.cosLook(f2.id) : i2.up ? i2.note : A.itemDesc(i2.id), 1.3)), c2 || x2.add(new R(s2, { w: 1, h: u2(52), shrink: 0 }, `rc-tier-sep`, { r: 0, fill: qt }));
  let E2 = x2.add(new B(s2, { dir: `row`, align: `center`, gap: u2(c2 ? 7 : 17), shrink: 0 })), D2 = i2.held ? 0 : i2.cost - a2.have, ee2 = i2.held ? b(`ui.exchange.owned`) : D2 > 0 && !i2.out ? b(`ui.exchange.lack`, { n: S(D2) }) : i2.note, O2 = ee2 ? E2.add(new z(s2, { shrink: 1 }, { px: d2(l2.lpx), weight: 900, color: D2 > 0 && !i2.out ? L.rose600 : i2.held ? L.jade700 : Q }, ee2)) : null;
  O2 && s2.scene.events.once(`postupdate`, () => {
    if (!O2.c.active || E2.w <= 0) return;
    let e3 = E2.kids.filter((e4) => e4 !== O2 && e4.shown);
    Ie(O2, d2(l2.lpx), E2.w - e3.reduce((e4, t3) => e4 + t3.mw, 0) - (E2.lay.gap ?? 0) * e3.length, 0.6);
  }), c2 ? E2.add(new B(s2, { grow: 1 })) : E2.lay.gap = u2(18);
  let te2 = (e3) => ({ dims: { h: u2(l2.bh), minW: u2(e3), pad: [0, u2(c2 ? 8 : 12)] }, px: d2(l2.bpx), iconSize: u2(l2.bi) });
  if (!i2.held) {
    let e3 = E2.add(new U(s2, { h: u2(l2.bh), shrink: 0 }, { size: `lg`, variant: `gold`, icon: a2.glyph, text: `${b(i2.up ? `ui.exchange.upgrade` : `ui.guild.exchange`)} ${S(i2.cost)}`, disabled: i2.out, reason: i2.out ? i2.note : ``, ...te2(l2.gw) }, () => i2.ask(e3)));
    if (D2 > 0 && !i2.out) {
      let e4 = E2.add(new U(s2, { h: u2(l2.bh), shrink: 0 }, { size: `lg`, variant: `line`, icon: `compass`, text: b(`ui.kit.goFind`), ...te2(l2.ww) }, () => a2.ways(e4, D2)));
    }
  }
}
var An = { id: `race`, title: () => b(`ui.win.race`), icon: `podium-winner`, width: 920, make: Pn, get tall() {
  return T.dev === `tablet`;
}, get maxHeight() {
  return T.dev === `tablet` ? 760 : void 0;
} }, jn = (e2) => [...e2 ? [[`open`, b(`ui.race.tab.open`), { icon: `server-gate` }]] : [], [`race`, b(`ui.race.tab.race`), { icon: `podium-winner` }], [`firsts`, b(`ui.race.tab.firsts`), { icon: `crowned-skull` }], [`counter`, b(`ui.race.tab.counter`), { icon: `an-tranh-ba` }]], Mn = () => N(j.sec, `open`).length > 0, $ = (e2) => e2.tab === `open` || e2.tab === `race` ? Z(e2, e2.tab) : void 0, Nn = (e2, t2) => {
  let n2 = s[t2], r2 = n2 && Mn() ? he(n2) : `race`;
  e2.sel[r2] = t2, e2.grp[r2] = null, e2.tab = r2;
};
function Pn(e2) {
  let n2 = e2.root, r2 = Bt(k.raceTab ?? se(j.sec)), i2 = (t2) => e2.crash(t2), a2 = T.narrow;
  t(() => {
    g(`race_open`, { source: k.raceFrom ?? `menu`, board_type: k.raceSel ?? void 0 }), k.raceFrom = null, k.raceTab = null, xe();
  }), e2.watch(() => {
    let e3 = k.raceTab;
    e3 && t(() => {
      r2.tab = e3, k.raceTab = null;
    });
  }), e2.watch(() => {
    let e3 = k.raceSel;
    e3 && t(() => {
      Nn(r2, e3), k.raceSel = null;
    });
  }), !T.narrow && !T.short && (e2.body.content.lay.pad = [X(n2, 5.5), 14, X(n2, 7), 14]);
  let s2 = e2.body.content.add(new B(n2, { dir: `col`, align: `stretch`, gap: 6, grow: 1 }));
  T.dev === `phone` && e2.scene.events.once(`postupdate`, () => {
    s2.c.active && (s2.lay.minH = e2.bodyMax(s2));
  });
  let c2 = s2.add(new dt(e2)), l2 = _t(c2, {}, { items: jn(Mn()), rule: T.short }, () => r2.tab, (e3) => {
    r2.tab = e3;
  }, i2), u2 = ``;
  e2.watch(() => {
    let e3 = Mn(), n3 = `${e3}|${y.locale}`;
    n3 !== u2 && (u2 = n3, t(() => {
      l2.items = jn(e3), !e3 && r2.tab === `open` && (r2.tab = `race`);
    }));
  }), e2.body.pin(c2);
  let d2 = s2.add(new pt(n2, { dir: `col`, align: `stretch`, gap: 6, grow: 1 }, (e3) => {
    let t2 = e3 + (a2 ? 16 : 28) + 2 <= 720;
    t2 !== r2.one && (r2.one = t2);
  })), p2 = () => Math.max(120, e2.bodyMax() - c2.mh - 6);
  Qe(d2, () => r2.tab, (t2, a3) => W(t2, () => String(r2.one), () => {
    let i3 = t2.add(new B(n2, { dir: `col`, align: `stretch`, gap: 6, grow: 1 })), o2 = () => {
      let t3 = e2.body.content.lay.pad ?? rt();
      return (typeof t3 == `number` ? t3 : t3[0]) + c2.mh + 6;
    };
    a3 === `open` || a3 === `race` ? Ht(e2, i3, r2, a3, p2) : a3 === `firsts` ? yn(e2, i3, r2, o2) : bn(e2, i3, r2, p2, o2);
  }, i2), { sc: e2.body, fail: i2 });
  let m2 = ``, h2 = 0;
  e2.watch(() => {
    let e3 = D.epoch, n3 = $(r2)?.id, i3 = `${e3}|${n3}`;
    n3 && (i3 !== m2 || Date.now() - h2 > 6e4) && (m2 = i3, h2 = Date.now(), t(() => F(`eventRank`, { ev: n3 })));
  });
  let _2 = ``;
  e2.watch(() => {
    _2 = ``;
  }), e2.watch(() => {
    let e3 = $(r2)?.id, n3 = e3 ? I.ranks[e3] : void 0;
    if (!e3) {
      _2 = ``;
      return;
    }
    n3 && e3 !== _2 && (_2 = e3, t(() => g(`leaderboard_view`, { board_type: e3, current_rank: n3.me?.pos })));
  }), e2.onDispose(Pe(6e4, () => {
    if (r2.tab !== `open` && r2.tab !== `race`) return;
    F(`raceMine`, {});
    let e3 = $(r2)?.id;
    e3 && (h2 = Date.now(), F(`eventRank`, { ev: e3 }));
  })), e2.watch(() => {
    D.epoch, t(() => F(`raceMine`, {}));
  });
  let v2 = false;
  e2.watch(() => {
    !v2 && I.mineAt && (v2 = true, t(() => {
      let e3 = j.sec;
      for (let t2 of [`open`, `race`]) {
        if (r2.sel[t2]) continue;
        let n3 = f(ue(N(e3, t2), e3).flatMap(([, e4]) => e4), I.mine, e3);
        n3 && (r2.sel[t2] = n3);
      }
    }));
  }), e2.watch(() => {
    D.epoch, r2.tab === `firsts` && t(() => F(`firsts`, {}));
  });
  let b2 = ``;
  e2.watch(() => {
    let t2 = $(r2)?.id ?? ``;
    t2 !== b2 && (b2 = t2, T.dev === `phone` && o(t2) && e2.body.toStart());
  }), In(e2, r2), ut(e2), e2.scene.data.set(`race`, { tab: (e3) => {
    r2.tab = e3;
  }, sel: (e3) => Nn(r2, e3) });
}
function Fn(e2, t2) {
  let n2 = e2.root, r2 = J(), i2 = (e3) => X(n2, e3), a2 = (e3) => Y(n2, e3), o2 = e2.add(new B(n2, { dir: `row`, align: `center`, gap: i2(r2 ? 5.4 : 7) }));
  o2.add(new it(n2, q(`race`).glyph, i2(r2 ? 18 : 19)));
  let s2 = o2.add(new z(n2, { shrink: 1 }, { px: a2(r2 ? 12 : 13.5), weight: 800, color: V.title }, ``));
  o2.add(new We(n2, { w: i2(r2 ? 18 : 27.6), h: i2(r2 ? 18 : 27.6), dx: i2(r2 ? 7.6 : 3) }, () => q(`race`).label, () => [[q(`race`).glyph, Ct(`race`, q(`race`).label, b(`ui.race.counterNote`))]])).kids[0].kids[0].style({ px: a2(r2 ? 11 : 16), weight: 900 }), G(o2, () => {
    let e3 = q(`race`);
    s2.text = `${e3.label} ${S(e3.have)}`;
  }, t2);
}
function In(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = T.short ? T.ctl : `lg`, a2 = J() ? { h: X(n2, 44) } : {}, o2 = J() ? { ...a2, minW: X(n2, 120) } : {}, s2 = T.narrow && !T.short, c2 = e2.foot.add(new B(n2, { dir: s2 ? `col` : `row`, align: s2 ? `stretch` : `center`, gap: 6, grow: 1, minH: J() ? X(n2, 44) : Ue(n2, i2) }));
  T.short ? Ot(c2, `race`, { note: b(`ui.race.counterNote`), fail: r2 }) : Fn(c2, r2), T.short || G(c2, () => {
    c2.shown = t2.tab !== `counter`;
  }, r2), s2 || c2.add(new B(n2, { grow: 1 }));
  let l2 = c2.add(new B(n2, { dir: `row`, align: `center`, justify: `end`, gap: 6, maxWPct: 1 }));
  G(l2, () => {
    l2.shown = t2.tab === `open` || t2.tab === `race`;
  }, r2), W(l2, () => {
    let e3 = $(t2);
    if (!e3) return ``;
    let n3 = I.ranks[e3.id];
    return JSON.stringify([e3.id, !!n3?.me, M(e3, j.sec), !!ye(e3, j.sec), !!me(e3, j.sec), y.locale]);
  }, () => {
    let r3 = $(t2);
    if (!r3) return;
    if (M(r3, j.sec) === `done`) {
      l2.add(new U(n2, { ...a2 }, { size: i2, variant: `line`, icon: `envelope`, text: b(`ui.win.mail`) }, () => te(`mail`, true)));
      return;
    }
    let s3 = M(r3, j.sec) === `live` ? Lt(r3.count) : void 0, c3 = m(r3, j.sec).from, u2 = s3 ? () => Ft({ w: e2, r: n2 }, s3, () => {
      let e3 = m(r3, ee());
      return e3.live && e3.from === c3;
    }) : ye(r3, j.sec), d2 = me(r3, j.sec), f2 = s3 ? { text: It(s3).label, icon: It(s3).icon } : le(r3), p2 = (e3, t3) => () => {
      g(`race_action`, { board_type: r3.id, action: e3, source: `window` }), t3();
    };
    u2 && l2.add(new U(n2, { ...d2 ? a2 : o2, shrink: 1 }, { size: i2, variant: d2 ? `line` : `gold`, icon: f2.icon, text: f2.text }, p2(s3 ? `draw` : `go`, u2))), d2 && l2.add(new U(n2, { ...o2, shrink: 1 }, { size: i2, variant: `gold`, icon: `tien-thuong-bao`, text: b(`ui.race.boost`) }, p2(`boost`, d2)));
  }, r2);
}
export { An as win };
