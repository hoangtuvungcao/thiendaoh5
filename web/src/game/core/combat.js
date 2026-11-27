// Thiên Kiếp Lục — src/game/core/combat.js
import { u as e } from "./toastNoticeStore.js";
import { wt as t } from "../data/nguyenThan.js";
import { K as n, _t as r, gt as i, vt as a } from "../data/activityDrops.js";
import { _ as o, d as s, v as c } from "./i18nTranslator.js";
import { r as l } from "./gameSessionStore.js";
import { d as u } from "./windowManagerStore.js";
import "../data/shared.js";
import { a as d } from "./indexClient.js";
import { o as f, qo as p } from "../network/net.js";
import { h as m } from "../hud/PartyAndTargetFramesHud.js";
import { Q as h, a as g, ct as _, i as v, n as y, r as b, rt as x, tt as S, ut as C } from "../ui/canvasFlexLayoutNode.js";
import { r as w } from "../ui/parts.js";
import { m as T } from "../ui/layout.js";
import { M as E } from "../ui/pop.js";
import { t as D } from "../ui/portrait.js";
import { M as O, S as k, i as A, l as j } from "../ui/canvasButtonsAndInputs.js";
import { Dt as M, _t as N, at as P, kt as F, yt as I, zt as L } from "../ui/window.js";
import { bi as R, ui as z } from "../data/itemsAndEquipmentCatalog.js";
import { a as B } from "../ui/itemAndSkillTooltipBuilder.js";
import { i as V } from "../data/reward.js";
import { l as H } from "../engine/char.js";
import { t as U } from "../ui/card.js";
import { t as W } from "./rankBadge.js";
import { n as G, r as K } from "./rankRow.js";
function q(e2, t2) {
  let n2 = e2.fontCtx(), r2 = e2.k, i2 = (e3) => n2.measureText(e3).width / r2, a2 = i2(` `);
  e2.text.split(/ +/).some((e3) => e3.includes(`-`) && i2(e3) > t2) && (e2.text = e2.text.split(/ +/).map((e3) => e3.includes(`-`) && i2(e3) > t2 ? e3.replace(/-/g, `- `) : e3).join(` `));
  let o2 = e2.text.trim().split(/ +/);
  if (o2.length < 2 || i2(o2.join(` `)) + a2 <= t2) {
    e2.setWrap(t2);
    return;
  }
  let s2 = 1 / 0;
  for (let e3 = 1; e3 < o2.length; e3++) {
    let n3 = Math.max(i2(o2.slice(0, e3).join(` `)), i2(o2.slice(e3).join(` `))) + a2;
    n3 <= t2 && n3 < s2 && (s2 = n3);
  }
  e2.setWrap(s2 < 1 / 0 ? Math.ceil(s2 + 1) : t2);
}
var J = (e2, t2) => {
  let n2 = t2 ? e2[t2 - 1].top + 1 : 1, r2 = e2[t2].top;
  return n2 === r2 ? o(`ui.activity.rankOne`, { n: n2 }) : o(`ui.activity.rankRange`, { from: n2, to: r2 });
}, Y = class extends N {
  constructor(e2, t2, n2) {
    let r2 = c.narrow ? 34 : 40, i2 = String(n2.mark ?? ``), a2 = new z(e2, {}, { gap: 8, rowGap: 4 });
    a2.add(new I(e2, {}, { px: e2.fs(`md`), weight: 700, color: S.title }, n2.title, 1.25)), a2.add(new V(e2, {}, n2.reward, n2.size ?? (c.narrow ? 36 : 40))), n2.tags?.(a2), super(e2, t2, { highlight: n2.highlight, icon: n2.icon, iconSize: r2, subNode: a2, lead: n2.icon ? void 0 : new W(e2, {}, r2, (n2.place ?? 0) + 1, i2 || void 0) });
  }
}, X = class extends b {
  l;
  bar;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { dir: `row`, align: `center`, ...t2 }), this.l = this.add(new y(e2, { shrink: 1 }, n2, r2)), this.bar = this.add(new v(e2, { abs: { x: 0, y: 0 }, h: 1 }, `strike${n2.color}`, { r: 0, fill: C(n2.color, 0.6) })), this.bar.shown = i2;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.bar.shown && (this.bar.lay.w = this.l.w, this.bar.lay.abs = { x: this.l.x, y: Math.round(this.l.y + this.l.h * 0.55) }, this.bar.measure(), this.bar.arrange(this.l.x, Math.round(this.l.y + this.l.h * 0.55), this.l.w, 1));
  }
}, Z = class extends b {
  constructor(e2, t2, n2) {
    let r2 = c.dev === `phone`;
    super(e2, { dir: r2 ? `col` : `row`, align: `stretch`, gap: 10, ...t2 }), n2.rounds.forEach((t3, i2) => {
      let a2 = this.add(new b(e2, { dir: `col`, align: `stretch`, gap: 6, grow: 1, basis0: true, shrink: 1, w: r2 ? void 0 : 0 }));
      a2.add(R(e2, n2.labels[i2] ?? ``));
      let o2 = a2.add(new Q(e2, { dir: `col`, align: `stretch`, gap: 8, grow: 1 }));
      for (let r3 of t3) {
        let t4 = o2.add(new U(e2, {})).body.add(new b(e2, { dir: `col`, align: `stretch`, gap: 2 }));
        [r3.a, r3.b].forEach((i3, a3) => {
          let o3 = r3.win === a3, s2 = r3.win >= 0 && !o3, c2 = !!i3 && i3 === n2.me, l2 = t4.add(new b(e2, { dir: `row`, align: `center`, gap: 4 })), u2 = o3 || c2 ? h.gold700 : s2 ? S.off : S.title, d2 = l2.add(new X(e2, { grow: 1, shrink: 1, w: 0 }, { px: e2.fs(`sm`), weight: o3 ? 800 : 600, color: u2 }, i3 || `—`, s2 && !!i3));
          i3 && d2.onTap(() => B(i3)), o3 && l2.add(new w(e2, T(e2, 14), `check-mark`));
        });
      }
    });
  }
}, Q = class extends b {
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.kids.filter((e3) => e3.shown), a2 = r2 - (i2.reduce((e3, t3) => e3 + t3.mh, 0) + (this.lay.gap ?? 0) * Math.max(0, i2.length - 1));
    if (a2 <= 0.5 || !i2.length) return;
    let o2 = a2 / i2.length, s2 = o2 / 2;
    for (let e3 of i2) e3.arrange(0, s2, n2, e3.mh), s2 += e3.mh + (this.lay.gap ?? 0) + o2;
  }
}, $ = class extends b {
  trail;
  bg;
  constructor(e2, n2, r2, i2) {
    let a2 = c.narrow, o2 = K(), s2 = Math.min(o2.avatar, (G.rh() + 2 * G.gap()) / 1.9);
    super(e2, { dir: `row`, align: `center`, gap: a2 ? 7 : 8, minH: O(e2, 33, 44), pad: a2 ? [4, 5] : [4, 8], grow: 1, shrink: 1, ...n2 }), this.bg = this.add(new v(e2, { abs: { x: 0, y: 0 } }, r2.selected ? `pr-sel` : `pr`, r2.selected ? { r: x.lg, fill: C(h.gold300, 0.3) } : null)), this.add(new b(e2, { w: o2.col, dir: `row`, justify: `center`, align: `center` })).add(new W(e2, {}, r2.rank <= 3 ? o2.top : o2.badge, r2.rank)), this.add(new b(e2, { w: s2 * 1.36, h: s2 * 1.36 })).add(new D(e2, { abs: { x: s2 * 0.18, y: s2 * 0.18 } }, { name: r2.name, sect: r2.sect, gender: r2.gender, realm: r2.realm, size: s2, ring: r2.realm === void 0 ? `none` : `realm`, tone: r2.rank === 1 ? `gold` : `blue` }));
    let l2 = this.add(new b(e2, { dir: `col`, gap: 2, grow: 1, shrink: 1, align: `stretch` })), u2 = r2.sect ? t[r2.sect]?.colors.accent : void 0, d2 = r2.rank >= 1 && r2.rank <= 3, f2 = !!r2.mau && !a2 && !c.short, p2 = { px: f2 ? P(e2, 16) : e2.fs(a2 ? d2 ? `md` : `sm` : d2 ? `lg` : `md`), weight: d2 ? 800 : 700, color: u2 ? _(u2, 28, S.title) : S.title };
    if (l2.add(r2.wrap ? new I(e2, {}, p2, r2.name, 1.2) : new y(e2, {}, p2, r2.name)), r2.sub) {
      let t2 = r2.crest ? l2.add(new b(e2, { dir: `row`, align: `center`, gap: 4 })) : l2, n3 = a2 ? 16 : 14;
      r2.crest && t2.add(new g(e2, { w: n3, h: n3, shrink: 0 })).src(`ui:crest-${r2.sect}`, r2.crest), this.sub = t2.add(new y(e2, { shrink: 1 }, { px: f2 ? P(e2, 13) : e2.fs(`xs`), weight: 500, color: S.sub }, r2.sub)), this.subBox = l2, this.subLead = r2.crest ? n3 + 4 : 0, r2.subMore && (this.subFull = `${r2.sub} · ${r2.subMore}`, this.subShort = r2.sub);
    }
    this.trail = this.add(new b(e2, { dir: `row`, align: `center`, gap: 4 })), r2.chevron && this.add(new j(e2, { w: 12, h: 12 }, k(this.scene, h.sky700, this.k))), i2 && this.onTap(i2);
  }
  sub = null;
  subBox = null;
  subLead = 0;
  subFull = ``;
  subShort = ``;
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2), this.fitSub();
  }
  fitSub() {
    let e2 = this.sub, t2 = this.subBox;
    if (!e2 || !t2 || !this.subFull || !e2.c.active) return;
    let n2 = e2.fontCtx().measureText(this.subFull).width / e2.k <= t2.w - this.subLead + 0.5 ? this.subFull : this.subShort;
    n2 !== e2.text && (e2.text = n2);
  }
};
function ee(e2, t2, n2) {
  return e2.add(new G(e2.root, {}, t2.rank)).add(new $(e2.root, {}, t2, n2));
}
var te = class extends b {
  nm;
  rn = null;
  wrap;
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `center`, gap: 3, ...t2 });
    let r2 = { px: n2.px ?? e2.fs(`md`), weight: 900, color: n2.glow ? h.gold200 : `#ffffff`, halo: h.navy900, stroke: 3.5, shadowY: 0, align: `center` };
    this.wrap = !!n2.wrap, this.nm = this.add(n2.wrap ? new E(e2, {}, r2, 1.15, 3, n2.name) : new y(e2, { shrink: 1 }, r2, n2.name)), n2.realmShown !== false && (this.rn = this.add(new H(e2, { shrink: 1 }, { realm: n2.realm, layer: n2.layer, size: `xs`, onArt: true })));
  }
  set glow(e2) {
    this.nm.style({ color: e2 ? h.gold200 : `#ffffff` });
  }
  set maxW(e2) {
    this.nm.lay.maxW = e2, this.rn && (this.rn.lay.maxW = e2), this.wrap && q(this.nm, e2);
  }
}, ne = class extends L {
  constructor(e2, t2, r2, i2) {
    super(e2, `arena-${n[r2]?.id ?? n[0].id}`, i2);
  }
}, re = class extends b {
  constructor(t2, n2, g2, _2, b2, S2 = false) {
    super(t2, { dir: `row`, ...n2 });
    let C2 = new m(), w2 = () => a(l, g2, d.sec), T2 = () => i(g2, w2()) && p.wallet.khoa >= r(g2, w2()) ? `khoa` : `ngoc`, E2 = () => {
      let t3 = r(g2, w2()), n3 = T2(), i2 = p.wallet[n3];
      if (i2 < t3) {
        e(o(`ui.uses.lack`, { n: s(t3 - i2) }), `error`), n3 === `ngoc` && u(`topup`, true);
        return;
      }
      let c2 = w2();
      C2.run(() => f(`buyUse`, { k: g2, pay: n3 }), { until: () => a(l, g2, Date.now()) > c2 });
    };
    M(this, () => `${r(g2, w2())}|${T2()}|${C2.on}`, () => {
      let e2 = r(g2, w2()), n3 = T2() === `khoa`, i2 = o(n3 ? `ui.uses.confirmKhoa` : `ui.uses.confirm`, { n: s(e2) }), a2 = S2 ? this.add(new v(t2, { abs: { r: 0, y: -30 }, dir: `row`, align: `center`, pad: [2, 12] }, `buy-arm-pill`, { r: x.pill, fill: `#ffe6ec`, border: [1.5, `#f19cb0`] })) : null;
      a2 && (a2.add(new y(t2, {}, { px: t2.fs(`sm`), weight: 700, color: h.rose600 }, i2)), a2.shown = false), this.add(new A(t2, {}, { size: c.row, variant: `soft`, ...b2, icon: n3 ? `ngoc-khoa` : `tien-ngoc`, disabled: C2.on, text: o(n3 ? `ui.uses.buyKhoa` : `ui.uses.buy`, { n: s(e2) }), confirm: i2, ...a2 && { armHint: (e3) => {
        a2.shown = e3;
      } } }, E2));
    });
    let D2 = -1;
    F(this, () => {
      let e2 = w2();
      D2 >= 0 && e2 > D2 && _2?.(), D2 = e2;
    }), this.c.once(`destroy`, () => C2.done());
  }
};
export { Y as a, J as c, $ as i, q as l, re as n, ne as o, te as r, ee as s, Z as t };
