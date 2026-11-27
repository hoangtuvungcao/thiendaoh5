// Thiên Kiếp Lục — src/game/windows/Notices.js
import { U as e } from "../core/client.js";
import { a as t, i as n, n as r, r as i, s as a, t as o } from "../core/toastNoticeStore.js";
import { Gt as s, Wt as c } from "../data/nguyenThan.js";
import { Qs as l } from "../data/maps.js";
import { cs as u, wl as d } from "../data/tinhVuc.js";
import { t as f } from "../data/tuTam.js";
import { n as p, o as m } from "../data/artIndex.js";
import { _ as h, d as g, v as _, y as v } from "../core/i18nTranslator.js";
import { r as y } from "../core/gameSessionStore.js";
import { c as b, d as x, m as S } from "../core/responsiveUiScaler.js";
import { h as C } from "../engine/tex.js";
import { t as w } from "../core/art.v2.js";
import { t as T } from "../hud/lines.js";
import { f as E } from "../core/windowManagerStore.js";
import { t as D } from "../data/vietnameseDisplayNames.js";
import { c as ee } from "../data/shared.js";
import { Jt as O, Qt as k, Zt as te, d as ne, en as re, f as ie, fo as ae, qo as oe, uo as se } from "../network/net.js";
import { n as ce } from "../engine/motion.js";
import { d as le } from "../hud/PartyAndTargetFramesHud.js";
import { u as ue } from "../core/assets.js";
import { P as de, Q as A, S as j, U as fe, a as pe, ct as M, dt as me, i as he, n as N, r as P, rt as F, ut as I, x as ge } from "../ui/canvasFlexLayoutNode.js";
import { i as _e, r as ve } from "../ui/parts.js";
import { D as ye, I as L, M as R, S as z, _ as B, b as be, c as xe, d as Se, f as Ce, p as we } from "../ui/layout.js";
import { M as V, S as H, k as Te } from "../ui/pop.js";
import { t as U } from "../ui/fonts.js";
import { a as Ee, c as De, d as Oe, f as ke, i as W, l as G, m as Ae, n as K, o as q, p as je, r as J, s as Me, t as Y, u as X } from "../engine/fx.js";
import { R as Ne, t as Pe } from "../ui/canvasButtonsAndInputs.js";
import { Jt as Fe, nt as Ie, zt as Le } from "../ui/window.js";
import { gr as Re } from "../data/itemsAndEquipmentCatalog.js";
import { C as ze, T as Be } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as Ve, i as He, n as Ue } from "../data/reward.js";
import { t as We } from "../hud/SkillShortcutBarHud.js";
import { t as Ge } from "../core/ornament.js";
import { n as Ke } from "../core/target.js";
import { t as qe } from "../ui/plate.v2.js";
import { r as Je } from "../hud/AutoCombatStatusHud.js";
import { n as Ye } from "../ui/plate.js";
import { t as Xe } from "../core/questRewards.js";
import { a as Ze, n as Qe, o as $e, t as Z } from "../core/text.js";
import { t as et } from "../hud/autoCfg.js";
var tt = (e2, t2) => e2.filter((e3) => e3.kind !== `loot` && !(e3.kind === `quest` && t2.length)), nt = (e2) => e2.go && se(e2.go) ? e2.go : null, rt = (e2) => !!(e2.honor || e2.emblem && m(e2.emblem));
function it(e2) {
  let t2 = ee(e2.realm ?? 0), n2 = e2.gains ?? {}, r2 = y.realm === t2 ? y.layer ?? 1 : 1, i2 = (e3, t3) => typeof e3 == `number` ? e3 : t3;
  return { color: c[t2].color, layer: r2, name: D.realm(t2), from: D.realmAt(t2 - 1, 9), to: D.realmAt(t2, r2), cells: [{ icon: `khi-huyet-cong`, value: `+${i2(n2.pct, Math.round((s - 1) * 100))}%`, name: h(`ui.bt.cell.stats`) }, { icon: `sparkles`, value: `+${i2(n2.attr, 8)}`, name: h(`ui.bt.cell.attr`) }, { icon: `scroll-unfurled`, value: `+${i2(n2.skill, 3)}`, name: h(`ui.bt.cell.skill`) }] };
}
function at(e2) {
  let t2 = d[e2];
  return t2 ? Xe(t2, y.sect ?? `thaiHu`, y) : [];
}
var ot = 3400, st = (e2) => T.line ? `${e2} · ${h(`ui.line.n`, { line: T.line })}` : e2;
function ct(e2) {
  if (!e2) return;
  let t2 = e2.i18n?.p?.event;
  e2.go === `race` && t2?.$ === `event` && typeof t2.id == `string` && (E.raceSel = t2.id, E.raceTab = `race`, E.raceFrom = `toast`);
  let n2 = e2.go === `inventory` && e2.i18n?.k.startsWith(`msg.tuTam.`) ? y.inventory?.find((e3) => e3.id === f) : void 0;
  n2 && Re(n2.uid), e2.go === `treasure` && e2.i18n?.k === `msg.tuTam.awayOut` && (oe.shopView = `card`, oe.shopItem = et);
}
var lt = `#ffffff`, ut = { info: `check-mark`, error: `cross-mark`, quest: `scroll-unfurled` }, dt = (e2) => [...te, ...k, ...re, ...O].find((t2) => t2[0] === e2)?.[1], ft = (e2) => e2.fs(`sm`) * (_.narrow ? 1.12 : 1.36), pt = () => _.narrow ? 26 : 36, mt = class extends P {
  mv = new J(this);
  line;
  body;
  nL;
  nP;
  go = null;
  out = false;
  sig = ``;
  it;
  constructor(e2, t2, n2) {
    let r2 = _.narrow, i2 = r2 ? 8 : 10;
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: i2, pad: [2, n2, 2, n2] }), this.it = t2, this.line = this.add(new P(e2, { dir: `row`, align: `center`, gap: i2 }));
    let a2 = t2.kind === `error` || t2.kind === `quest` ? t2.kind : `info`;
    this.line.add(new Le(e2, ut[a2], pt())).lay.shrink = 0;
    let o2 = { px: ft(e2), weight: 800, color: lt, halo: A.navy950, stroke: r2 ? 3.5 : 5, shadowY: 1.5 }, s2 = r2 ? `left` : `center`;
    this.body = this.line.add(new V(e2, { shrink: 1 }, { ...o2, align: s2 }, 1.3)), this.nP = this.line.add(new P(e2, { shrink: 0, dir: `row`, align: `center` })), this.nL = this.nP.add(new N(e2, {}, { px: ft(e2), weight: 900, color: `#ffd84a`, halo: A.navy950, stroke: r2 ? 3.5 : 5, shadowY: 1.5 })), this.body.t.setAlign(s2), this.nL.t.setAlign(`center`);
  }
};
function ht(n2) {
  let r2 = _.narrow, i2 = r2 ? 12 : 16, o2 = (e2, t2) => {
    let n3 = B(), i3 = !!Ke();
    if (r2) {
      let t3 = _.dev === `phone`, r3 = (_.short ? xe() : n3.bandTop) + (i3 ? n3.bandTarget : 0);
      if (t3 && !_.short) {
        let t4 = Math.max(r3, Se(`side`) + 8), [n4, i4] = we(e2, t4, t4 + 100, 8), [a4, o4] = be(e2, [Math.max(12, n4), Math.min(e2 - 12, i4)]);
        return { left: a4, w: o4 - a4, top: t4 };
      }
      let a3 = t3 ? 12 : n3.bandLeft, o3 = t3 ? 12 : n3.bandRight;
      return { left: a3, w: e2 - a3 - o3, top: r3 };
    }
    let a2 = Math.min(_.dev === `tablet` ? 720 : 820, e2 * 0.9);
    return { left: (e2 - a2) / 2, w: a2, top: _.dev === `tablet` ? t2 * 0.33 : i3 ? 166 : 160 };
  }, s2 = new R(n2, { depth: 90, place: (e2, t2, n3) => {
    let r3 = o2(e2, t2);
    return [r3.left + (r3.w - n3) / 2, r3.top];
  }, lay: { dir: `col`, gap: 4, align: `center` } }), c2 = s2.top, l2 = /* @__PURE__ */ new Map(), u2 = [], d2 = 0, f2 = 0;
  function p2(e2) {
    let n3 = e2.it, r3 = s2.k, o3 = ft(s2);
    if (e2.nL.text = n3.n > 1 ? `×${n3.n}` : ``, e2.nP.shown = n3.n > 1, n3.go && !e2.go) {
      let r4 = n3.go, i3 = n3.id;
      e2.go = e2.add(new Pe(s2, { shrink: 0 }, { variant: `gold`, size: _.row, icon: dt(r4), text: h(`ui.win.${r4}`) }, () => {
        ct(a.toasts.find((e3) => e3.id === i3)), t(i3), ae(r4);
      }));
    }
    e2.nP.measure(), e2.go?.measure();
    let c3 = e2.line.lay.gap, l3 = d2 - i2 * 2 - pt() - c3 - (n3.n > 1 ? c3 + e2.nP.mw : 0), u3 = e2.go ? l3 - c3 - e2.go.mw : l3, f3 = !!e2.go && u3 < o3 * 11;
    e2.lay.dir = f3 ? `col` : `row`, e2.lay.gap = f3 ? 4 : c3;
    let p3 = Math.max(40, f3 ? l3 : u3), m3 = Ee(n3.text, p3 * r3, o3, 800);
    Ae(e2.body, m3, o3, 800), e2.body.shown = m3.length > 0, s2.dirty();
  }
  function m2(e2) {
    let t2 = new Set(e2.map((e3) => e3.id)), n3 = u2.filter((e3) => !e3.out && t2.has(e3.it.id)), r3 = [];
    De(s2, n3.map((e3) => ({ n: e3, mv: e3.mv })), () => {
      for (let e3 of u2) e3.out || t2.has(e3.it.id) || (e3.out = true, l2.delete(e3.it.id), e3.lay.abs = { x: e3.x, y: e3.y }, e3.mv.stop(), e3.mv.play(220, (e4) => ({ a: 1 - e4 }), { hold: true, done: () => {
        c2.remove(e3), e3.destroy(), u2 = u2.filter((t3) => t3 !== e3);
      } }));
      for (let t3 of e2) {
        let e3 = l2.get(t3.id);
        if (e3) {
          (e3.it.n !== t3.n || e3.it.text !== t3.text) && (Object.assign(e3.it, t3), p2(e3));
          continue;
        }
        let n4 = new mt(s2, { ...t3 }, i2);
        l2.set(t3.id, n4), u2.push(n4), r3.push(n4), c2.add(n4), p2(n4);
      }
    });
    for (let e3 of r3) e3.mv.play(180, (e4) => ({ dy: -10 * (1 - Y(e4)), a: Y(e4) }));
  }
  let g2 = [L(() => {
    let t2 = tt(a.toasts, a.quests).map((e2) => ({ id: e2.id, text: e2.text, kind: e2.kind, n: e2.n ?? 1, go: nt(e2) }));
    e(() => m2(t2));
  }), L(() => {
    Ke(), s2.dirty();
  })];
  return U.then(() => {
    if (s2.top.c.active) for (let e2 of l2.values()) ke(e2.body, e2.nL, e2.go?.label), p2(e2);
  }), { root: s2, tick: () => {
    let e2 = o2(n2.scale.width / s2.k, n2.scale.height / s2.k);
    if (Math.abs(e2.w - d2) > 0.5) {
      d2 = e2.w, c2.lay.w = d2;
      for (let e3 of l2.values()) p2(e3);
      s2.dirty();
    }
    Math.abs(e2.top - f2) > 0.5 && (f2 = e2.top, s2.dirty()), s2.shown = u2.length > 0;
    let t2 = performance.now();
    for (let e3 of u2) e3.mv.tick(t2);
  }, destroy: () => {
    for (let e2 of g2) e2();
    s2.destroy();
  } };
}
var gt = { halo: A.navy900, stroke: 5, shadowY: 1 }, _t = (e2) => e2.fs(`sm`), vt = class extends P {
  mv = new J(this);
  slot = null;
  txt;
  q = null;
  qmv = null;
  out = false;
  n = 0;
  r;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, gap: 5, pad: [1, 6, 1, 6], minH: 22 }), this.r = t2;
    let n2 = t2.id ? Ne(ze({ id: t2.id })) : ``;
    t2.id && (this.slot = this.add(new Te(e2, {}, _.narrow ? 24 : 32)), this.slot.setIcon(l[t2.id]?.icon ?? ``), this.slot.tint = n2, Ve([this.slot], 1.5)), this.txt = this.add(new V(e2, {}, { px: _t(e2), weight: t2.id ? 800 : 700, color: t2.id ? M(n2, 30, `#ffffff`) : `#ffffff`, ...gt, align: `right` }, 1.35)), this.txt.t.setAlign(`right`), t2.id && (this.q = this.add(new N(e2, {}, { px: _t(e2), weight: 800, color: A.gold300, ...gt })), this.qmv = new J(this.q));
  }
};
function yt(t2) {
  let n2 = _.touch, r2 = () => B().lootBottom + (_.dev === `tablet` ? 8 : 0), i2 = () => _.short ? Math.max(r2(), We.landTop + 10, Je() + 6) : r2(), o2 = () => _.dev === `tablet` ? Ce(`mine`)?.y : void 0, s2 = new R(t2, { depth: 23, place: (e2, t3, n3, r3) => {
    let a2 = o2(), s3 = Math.min(t3 - i2(), a2 === void 0 ? 1 / 0 : a2 - 12);
    return [Math.min(e2 - B().edgeR - B().lootRight, we(e2, s3 - r3, s3, 8)[1]) - n3, s3 - r3];
  }, lay: { dir: `col`, gap: 2, align: `end` } }), c2 = s2.top, l2 = /* @__PURE__ */ new Map(), u2 = [], d2 = false, f2 = ``;
  function p2(e2, t3) {
    let n3 = s2.k, r3 = _t(s2), i3 = e2.r, a2 = !!i3.id, o3 = a2 ? 800 : 700, c3 = _.narrow ? Math.min(300, v.w * (_.short ? 0.56 : 0.68)) : 540;
    e2.q && (e2.q.text = t3 > 1 ? `×${t3}` : ``, e2.q.shown = t3 > 1, t3 > 1 && t3 !== e2.n && e2.qmv.play(220, (e3) => {
      let t4 = X(e3, [[0, 1], [0.4, 1.35], [1, 1]], K);
      return { sx: t4, sy: t4 };
    }), e2.q.measure()), e2.n = t3;
    let l3 = c3 - 12 - (e2.slot ? e2.slot.px + 5 : 0) - (e2.q && t3 > 1 ? 5 + e2.q.mw : 0), u3 = Me((a2 ? Ee : Oe)(i3.s, l3 * n3, r3, o3), a2 && t3 > 0 ? 2 : 0, l3 * n3, r3, o3);
    Ae(e2.txt, u3, r3, o3), s2.dirty();
  }
  function m2(e2) {
    let t3 = new Set(e2.map((e3) => e3.key)), n3 = u2.filter((e3) => !e3.out && t3.has(e3.r.key)), r3 = [];
    De(s2, n3.map((e3) => ({ n: e3, mv: e3.mv })), () => {
      for (let e3 of u2) e3.out || t3.has(e3.r.key) || (e3.out = true, l2.delete(e3.r.key), e3.lay.abs = { x: e3.x, y: e3.y }, e3.mv.stop(), e3.mv.play(260, (e4) => ({ a: 1 - e4 }), { hold: true, done: () => {
        c2.remove(e3), e3.destroy(), u2 = u2.filter((t4) => t4 !== e3);
      } }));
      for (let t4 of e2) {
        let e3 = l2.get(t4.key);
        e3 ? e3.n !== t4.n && p2(e3, t4.n) : (e3 = new vt(s2, t4), l2.set(t4.key, e3), u2.push(e3), r3.push(e3), c2.add(e3), p2(e3, t4.n));
      }
      let n4 = new Map(e2.map((e3, t4) => [e3.key, t4]));
      c2.kids.sort((e3, t4) => (n4.get(e3.r.key) ?? -1) - (n4.get(t4.r.key) ?? -1));
    });
    for (let e3 of r3) e3.mv.play(220, (e4) => ({ dx: 18 * (1 - Y(e4)), a: Y(e4) }));
  }
  let h2 = [L(() => {
    let t3 = ie(a.toasts, ne());
    e(() => m2(t3));
  }), L(() => {
    d2 = _.narrow && We.open;
  })];
  return U.then(() => {
    if (s2.top.c.active) for (let e2 of l2.values()) ke(e2.txt, e2.q), p2(e2, e2.n);
  }), { root: s2, tick: () => {
    if (s2.shown = !d2 && u2.length > 0, !s2.shown) {
      let e3 = performance.now();
      for (let t3 of u2) t3.mv.tick(e3), t3.qmv?.tick(e3);
      return;
    }
    let e2 = `${We.landTop}|${Je()}|${we(1e4, 0, 1e4)}|${o2()}`;
    e2 !== f2 && (f2 = e2, s2.dirty());
    let i3 = n2 ? -1 / 0 : c2.mh - (t2.scale.height / s2.k - r2() - 480), a2 = performance.now();
    for (let e3 of u2) e3.mv.alpha = i3 <= 0 ? 1 : Math.max(0, Math.min(1, (e3.y + e3.h / 2 - i3) / 20)), e3.mv.tick(a2), e3.qmv?.tick(a2);
  }, destroy: () => {
    for (let e2 of h2) e2();
    s2.destroy();
  } };
}
var bt = q(0.2, 0.8, 0.3, 1), xt = q(0.2, 1.3, 0.4, 1), St = q(0.2, 0.7, 0.3, 1), Q = 14, $ = class extends P {
  im;
  full;
  constructor(e2, t2, n2, r2 = false) {
    super(e2, t2), this.full = r2, this.im = this.scene.add.image(0, 0, n2).setOrigin(0, 0), this.c.add(this.im);
    let i2 = this.scene.textures;
    j(i2, n2), this.c.once(`destroy`, () => ge(i2, n2));
  }
  intrinsic() {
    return this.full ? [this.scene.scale.width / this.k, this.scene.scale.height / this.k] : [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  paint() {
    super.paint(), this.im.setDisplaySize(Math.max(1, this.w * this.k), Math.max(1, this.h * this.k));
  }
}, Ct = class extends H {
  im = null;
  constructor(e2, t2, n2) {
    super(e2, { w: t2, h: t2 }, (e3, t3, n3, r2) => {
      let i2 = this.im;
      i2 && (e3.shadowColor = `rgba(20, 30, 60, 0.35)`, e3.shadowOffsetY = 6 * t3, e3.shadowBlur = 10 * t3, e3.drawImage(i2, 0, 0, n3, r2));
    }, 18), C(n2, (e3) => {
      this.c.active && (this.im = e3, this.lay.h = t2 * e3.height / e3.width, this.root.dirty(), this.update(`img`));
    });
  }
}, wt = (e2, t2, n2) => e2.fs(_.short ? t2 ? `x2` : `xl` : t2 ? `x3` : `x2`), Tt = (e2, t2, n2) => e2.fs(_.short && t2 ? `sm` : `md`);
function Et(t2) {
  let n2 = _.narrow, r2 = null, i2 = new R(t2, { depth: 82, place: () => [0, 0] }), o2 = W(t2, `ui:notice-veil`, 256, 256, (e2, t3, n3) => {
    e2.save(), e2.translate(t3 * 0.5, n3 * 0.3), e2.scale(t3 * 0.5 * Math.SQRT2, n3 * 0.7 * Math.SQRT2);
    let r3 = e2.createRadialGradient(0, 0, 0, 0, 0, 1);
    r3.addColorStop(0, `rgba(255, 246, 216, 0.2)`), r3.addColorStop(0.72, `rgba(0,0,0,0.36)`), r3.addColorStop(1, `rgba(0,0,0,0.36)`), e2.fillStyle = r3, e2.fillRect(-2, -2, 4, 4), e2.restore();
  }), s2 = new J(i2.top.add(new $(i2, {}, o2, true)));
  i2.shown = false;
  let c2 = (e2) => z(e2, (r2?.grand ? 0.2 : 0.26) + (_.dev === `tablet` ? 0.1 : 0)), l2 = (e2, t3, r3 = u2.top.h || 120) => {
    if (_.short) {
      let t4 = B();
      return [t4.bandLeft, e2 - t4.bandRight];
    }
    return n2 ? be(e2, we(e2, t3, t3 + r3)) : we(e2, t3 - Q, t3 + r3 + Q);
  }, u2 = new R(t2, { depth: 83, place: (e2, t3, n3, r3) => {
    let i3 = c2(t3), [a2, o3] = l2(e2, i3, r3);
    return [n3 > o3 - a2 ? (a2 + o3 - n3) / 2 : Math.min(Math.max((e2 - n3) / 2, a2), o3 - n3), i3];
  }, lay: { dir: `col`, align: `center`, gap: 6 } }), d2 = u2.top, f2 = () => {
    let e2 = t2.scale.width / u2.k, [n3, r3] = l2(e2, c2(t2.scale.height / u2.k));
    return Math.min(e2, Math.max(240, Math.min(760, r3 - n3)));
  };
  function m2(e2) {
    d2.clear();
    let r3 = rt(e2), a2 = r3 ? 4200 : 3200, o3 = [];
    if (r3 && e2.honor) {
      let e3 = d2.add(new P(u2, { dir: `row`, align: `center`, gap: 2 })), t3 = (e4) => Ie(e4, u2);
      e3.add(Ye(u2, { pad: n2 ? [3, 16] : [t3(6), t3(34)] }, `ribbon`)).add(new N(u2, {}, { px: u2.fs(_.short ? `md` : `lg`), weight: 800, color: A.navy900 }, h(`ui.title.new`))), o3.push(new J(e3).play(a2, (e4) => ({ a: X(e4, [[0, 0], [0.1, 1], [0.86, 1], [1, 0]], K) }), { hold: true }));
    }
    if (r3) {
      let r4 = d2.add(new P(u2, { dir: `col`, align: `center` })), i3 = r4.add(new H(u2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r5) => {
        e3.save(), e3.translate(n3 / 2, r5 / 2), e3.scale(n3 / 2, r5 / 2);
        let i4 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
        i4.addColorStop(0, `rgba(255, 244, 196, 0.95)`), i4.addColorStop(0.5, `rgba(255, 220, 120, 0.55)`), i4.addColorStop(1, `rgba(255, 214, 110, 0)`), e3.fillStyle = i4, e3.beginPath(), e3.arc(0, 0, 1, 0, Math.PI * 2), e3.fill(), e3.restore();
      })), s3 = n2 && !_.short ? f2() - 24 : 1 / 0, c4 = e2.honor ? r4.add(new qe(u2, {}, e2.honor, n2 ? 60 : Ie(104, u2), s3, u2.fs(`lg`) / u2.k)) : r4.add(new Ct(u2, n2 ? 96 : 120, p(e2.emblem)));
      r4.c.sendToBack(i3.c);
      {
        let e3 = r4.arrange.bind(r4);
        r4.arrange = (t3, n3, r5, a3) => {
          c4.measure(), i3.lay.w = c4.mw * 1.35, i3.lay.h = c4.mh * 3.6, i3.lay.abs = { x: (c4.mw - i3.lay.w) / 2, y: (c4.mh - i3.lay.h) / 2 }, i3.measure(), e3(t3, n3, r5, a3);
        };
      }
      let l4 = new J(r4), m4 = new J(c4);
      if (l4.play(a2, (e3) => ({ a: X(e3, [[0, 1], [0.85, 1], [1, 0]], K) }), { hold: true }), m4.play(600, (e3) => {
        let t3 = xt(e3);
        return { sx: 0.4 + 0.6 * t3, sy: 0.4 + 0.6 * t3, a: Math.min(1, t3) };
      }), o3.push(l4, m4), !ce()) {
        let e3 = u2.k, n3 = W(t2, `ui:notice-flash@${e3.toFixed(2)}`, 300 * e3, 300 * e3, (e4, t3) => {
          let n4 = t3 / 2 * Math.SQRT2, r5 = e4.createRadialGradient(t3 / 2, t3 / 2, 0, t3 / 2, t3 / 2, n4);
          r5.addColorStop(0, `#ffffff`), r5.addColorStop(0.25, `rgba(255, 246, 216, 0.75)`), r5.addColorStop(0.48, `rgba(255, 227, 154, 0.25)`), r5.addColorStop(0.68, `rgba(255, 227, 154, 0)`), e4.fillStyle = r5, e4.fillRect(0, 0, t3, t3);
        }), i4 = W(t2, `ui:notice-wave@${e3.toFixed(2)}`, 364 * e3, 364 * e3, (t3, n4) => {
          let r5 = 5.2 * e3;
          t3.lineWidth = r5, t3.strokeStyle = `rgba(255, 255, 255, 0.9)`, t3.beginPath(), t3.arc(n4 / 2, n4 / 2, n4 / 2 - r5 / 2, 0, Math.PI * 2), t3.stroke();
        }), a3 = r4.add(new $(u2, { abs: { x: 0, y: 0 }, w: 300, h: 300 }, n3)), s4 = r4.add(new $(u2, { abs: { x: 0, y: 0 }, w: 140, h: 140 }, i4));
        r4.c.sendToBack(s4.c), r4.c.sendToBack(a3.c);
        let l5 = (e4) => {
          e4.lay.abs = { x: (c4.mw - (e4.lay.w ?? 0)) / 2, y: (c4.mh - (e4.lay.h ?? 0)) / 2 };
        }, d3 = new J(a3), f3 = new J(s4);
        d3.play(1100, (e4) => {
          let t3 = X(e4, [[0, 0.3], [1, 1.2]], K);
          return { sx: t3, sy: t3, a: X(e4, [[0, 0], [0.2, 1], [1, 0]], K) };
        }, { hold: true }), f3.play(1e3, (e4) => {
          let t3 = 0.4 + 2.2 * St(e4);
          return { sx: t3, sy: t3, a: 0.9 * (1 - St(e4)) };
        }, { delay: 100, hold: true }), o3.push(d3, f3);
        let p2 = r4.arrange.bind(r4);
        r4.arrange = (e4, t3, n4, r5) => {
          c4.measure(), l5(a3), l5(s4), p2(e4, t3, n4, r5);
        };
      }
    }
    let c3 = d2.add(new P(u2, { w: f2(), dir: `row`, align: `center`, justify: `center`, gap: n2 ? 10 : 16, pad: n2 ? [8, 28, 10, 28] : [12, 64, 14, 64] })), l3 = c3.add(new H(u2, { abs: { x: 0, y: -14 } }, (e3, t3, n3, i3) => {
      if (r3) return;
      let a3 = e3.createLinearGradient(0, 0, n3, 0);
      a3.addColorStop(0, `rgba(255, 252, 240, 0)`), a3.addColorStop(0.16, `rgba(255, 252, 240, 0.94)`), a3.addColorStop(0.84, `rgba(255, 252, 240, 0.94)`), a3.addColorStop(1, `rgba(255, 252, 240, 0)`), e3.fillStyle = a3, e3.fillRect(0, Q * t3 * 0.6, n3, i3 - Q * t3 * 1.2);
      let o4 = e3.createLinearGradient(0, 0, n3, 0);
      o4.addColorStop(0, `rgba(216,167,67,0)`), o4.addColorStop(0.2, `rgba(216,167,67,0.95)`), o4.addColorStop(0.8, `rgba(216,167,67,0.95)`), o4.addColorStop(1, `rgba(216,167,67,0)`), e3.fillStyle = o4, e3.fillRect(0, Q * t3 * 0.6, n3, 2 * t3), e3.fillRect(0, i3 - Q * t3 * 0.6 - 2 * t3, n3, 2 * t3);
    })), m3 = c3.arrange.bind(c3);
    c3.arrange = (e3, t3, n3, r4) => {
      l3.lay.w = n3, l3.lay.h = r4 + 28, l3.measure(), m3(e3, t3, n3, r4);
    };
    let v3 = c3.add(new P(u2, { dir: `col`, align: `center`, gap: 2, shrink: 1 })), y3 = [], b2 = wt(u2, r3, n2), x2 = v3.add(new V(u2, {}, r3 ? { px: b2, weight: 800, color: A.gold100, halo: A.navy900, stroke: 5, shadowY: 2, align: `center` } : { px: b2, weight: 800, color: A.navy900, align: `center` }, 1.25));
    x2.t.setAlign(`center`), x2.setLetterSpacing(0.02 * b2), y3.push(x2);
    let S2 = null;
    e2.sub && (S2 = v3.add(new V(u2, {}, r3 ? { px: Tt(u2, r3, n2), weight: 700, color: `#ffffff`, halo: A.navy900, stroke: 4, shadowY: 2, align: `center` } : { px: Tt(u2, r3, n2), weight: 800, color: `#a35f0a`, align: `center` }, 1.35)), S2.t.setAlign(`center`), y3.push(S2));
    let C2 = { s: e2, grand: r3, band: c3, bg: l3, texts: y3, movers: o3, ms: a2 };
    g2(C2);
    let w2 = new J(c3);
    w2.play(a2, (e3) => ({ a: X(e3, [[0, 0], [0.1, 1], [0.86, 1], [1, 0]], bt), sx: X(e3, [[0, 0.2], [0.1, 1], [1, 1]], bt) }), { hold: true }), o3.push(w2);
    for (let e3 of y3) o3.push(new J(e3).play(450, (e4) => {
      let t3 = K(e4);
      return { a: t3, dy: 6 * (1 - t3) };
    }, { delay: 120 }));
    return i2.shown = r3, r3 && s2.play(4200, (e3) => ({ a: X(e3, [[0, 0], [0.1, 1], [0.8, 1], [1, 0]], K) }), { hold: true }), u2.dirty(), C2;
  }
  function g2(e2) {
    let t3 = u2.k, r3 = e2.band.lay.w ?? f2(), i3 = n2 ? r3 * 0.7 : r3 - 128, [a2, o3] = e2.texts.filter((e3) => e3 instanceof V), s3 = wt(u2, e2.grand, n2);
    if (Ae(a2, Ee(e2.s.title, i3 * t3, s3, 800), s3, 800), o3) {
      let r4 = Tt(u2, e2.grand, n2), a3 = e2.grand ? 700 : 800;
      Ae(o3, Ee(e2.s.sub, i3 * t3, r4, a3), r4, a3);
    }
    u2.dirty();
  }
  let v2 = [L(() => {
    let t3 = a.stamps[a.stamps.length - 1], n3 = t3 && t3.realm === void 0 ? t3 : null;
    e(() => {
      if (n3?.id !== r2?.s.id) {
        for (let e2 of r2?.movers ?? []) e2.stop();
        s2.stop(), i2.shown = false, r2 = n3 ? m2(n3) : null, n3 || d2.clear();
      }
    });
  })];
  U.then(() => {
    u2.top.c.active && r2 && (ke(...r2.texts), g2(r2));
  });
  let y2 = 0;
  return [{ root: i2, tick: () => s2.tick(), destroy: () => i2.destroy() }, { root: u2, tick: () => {
    if (u2.shown = !!r2, !r2) return;
    let e2 = f2();
    Math.abs(e2 - y2) > 0.5 && (y2 = e2, r2.band.lay.w = e2, g2(r2));
    let t3 = performance.now();
    for (let e3 of r2.movers) e3.tick(t3);
  }, destroy: () => {
    for (let e2 of v2) e2();
    u2.destroy();
  } }];
}
var Dt = q(0.2, 1.3, 0.4, 1), Ot = q(0.2, 0.7, 0.3, 1), kt = 3200, At = [[0, 0], [0.05, 1], [0.94, 1], [1, 0]], jt = `#1d2a48`, Mt = { r: 14, fill: [[0, `#fdf3d6`], [1, `#fddf90`]], inset: [[1.5, `rgba(255,255,255,0.75)`]], drop: [[3, 8, me(0.3)]] };
function Nt(t2) {
  let r2 = _.narrow, i2 = _.short, s2 = null, c2 = new R(t2, { depth: 82, place: (e2, t3, n2) => s2?.s.compact ? [(e2 - n2) / 2, t3 * (i2 ? 0.12 : r2 ? 0.6 : 0.16)] : [0, 0] }), l2 = c2.top, d2 = (e2, t3, n2, r3, i3 = {}) => {
    e2.movers.push(new J(t3).play(n2, r3, i3));
  }, f2 = (e2) => (t3) => {
    let n2 = K(t3);
    return { a: n2, dy: e2 * (1 - n2) };
  }, m2 = (e2) => (t3) => {
    let n2 = e2 + (1 - e2) * Dt(t3);
    return { sx: n2, sy: n2, a: Math.min(1, t3 * 2.5) };
  };
  function g2() {
    let e2 = s2;
    e2 && !e2.closing && (e2.closing = true, e2.shut = performance.now(), e2.movers.push(new J(l2).play(260, (e3) => ({ a: 1 - K(e3) }), { done: () => queueMicrotask(() => n(e2.s.id)) })));
  }
  function v2(e2) {
    let n2 = it(e2.s), a2 = n2.color, s3 = (e3) => e3 * fe() / x() * de(e3), p2 = (e3) => Ie(e3, c2) / x(), g3 = (e3, t3) => r2 ? t3 : e3, v3 = c2.k / ue, b3 = t2.scale.width / c2.k, S3 = t2.scale.height / c2.k, C3 = p2(g3(280, 224)), w3 = Math.round(Math.max(96, Math.min((i2 ? 140 : 270) / v3, (S3 - C3 - (i2 ? 12 : 48)) / 1.42))), T2 = Math.min(w3 * 2.2, b3), E2 = w3 * 1.42, D2 = l2.add(new Ze(c2, { dir: `col`, align: `center`, justify: `center` })), ee2 = D2.add(new $(c2, { abs: { x: 0, y: 0 } }, W(t2, `ui:bt-veil-${a2}`, 256, 256, (e3, t3, n3) => {
      e3.save(), e3.translate(t3 * 0.5, n3 * 0.42), e3.scale(t3 * 0.5 * Math.SQRT2, n3 * 0.62 * Math.SQRT2);
      let r3 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
      r3.addColorStop(0, I(M(a2, 45, `#ffffff`), 0.28)), r3.addColorStop(0.32, I(M(a2, 40, `#141e3c`), 0.24)), r3.addColorStop(0.7, `rgba(20, 30, 60, 0.52)`), r3.addColorStop(1, `rgba(20, 30, 60, 0.58)`), e3.fillStyle = r3, e3.fillRect(-2, -2, 4, 4), e3.restore();
    }), true)), O2 = D2.add(new P(c2, { dir: `col`, align: `center`, gap: i2 ? 0 : 2 })), k2 = O2.add(new P(c2, { w: T2, h: E2 })), te2 = T2 * 1.2, ne2 = E2 * 1.15, re2 = k2.add(new H(c2, { abs: { x: (T2 - te2) / 2, y: (E2 - ne2) / 2 }, w: te2, h: ne2 }, (e3, t3, n3, r3) => {
      e3.save(), e3.translate(n3 / 2, r3 / 2), e3.scale(n3 / 2, r3 / 2);
      let i3 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
      i3.addColorStop(0, `rgba(255, 255, 255, 0.95)`), i3.addColorStop(0.32, I(M(a2, 55, `#ffffff`), 0.9)), i3.addColorStop(0.56, I(a2, 0.62)), i3.addColorStop(0.8, I(a2, 0.22)), i3.addColorStop(1, I(a2, 0)), e3.fillStyle = i3, e3.beginPath(), e3.arc(0, 0, 1, 0, Math.PI * 2), e3.fill(), e3.restore();
    }, 0, () => `btglow3|${a2}`)), ie2 = null, ae2 = null;
    if (!ce()) {
      let e3 = w3 * 1.6, n3 = w3 * 0.8, r3 = c2.k;
      ie2 = k2.add(new $(c2, { abs: { x: (T2 - e3) / 2, y: (E2 - e3) / 2 }, w: e3, h: e3 }, W(t2, `ui:bt-flash-${a2}`, 256, 256, (e4, t3) => {
        let n4 = e4.createRadialGradient(t3 / 2, t3 / 2, 0, t3 / 2, t3 / 2, t3 / 2);
        n4.addColorStop(0, `#ffffff`), n4.addColorStop(0.3, I(M(a2, 60, `#ffffff`), 0.8)), n4.addColorStop(0.62, I(a2, 0.28)), n4.addColorStop(1, I(a2, 0)), e4.fillStyle = n4, e4.fillRect(0, 0, t3, t3);
      }))), ae2 = k2.add(new $(c2, { abs: { x: (T2 - n3) / 2, y: (E2 - n3) / 2 }, w: n3, h: n3 }, W(t2, `ui:bt-wave-${a2}@${r3.toFixed(2)}`, n3 * 2.6 * r3, n3 * 2.6 * r3, (e4, t3) => {
        let n4 = 3 * 2.6 * r3;
        e4.lineWidth = n4, e4.strokeStyle = I(M(a2, 55, `#ffffff`), 0.95), e4.beginPath(), e4.arc(t3 / 2, t3 / 2, t3 / 2 - n4 / 2, 0, Math.PI * 2), e4.stroke();
      })));
    }
    let oe2 = { sect: y.sect, gender: y.appearance?.gender, realm: e2.s.realm ?? 0, layer: n2.layer, outfit: le(`outfit`), back: le(`back`), spirit: le(`spirit`), ml: u(y.ml) }, se2 = k2.add(new Fe(c2, { abs: { x: (T2 - w3 * 0.95) / 2, y: E2 - w3 * 1.18 } }, oe2, w3, 0, void 0, { mine: true, frame: () => [k2, 0, 0, T2, E2] })), j2 = (e3, t3, n3 = 800) => ({ px: s3(e3), weight: n3, color: t3, align: `center`, stroke: [Math.max(3, e3 * 0.11), jt], shadows: Qe.shadows }), pe2 = `#ffd24a`, me2 = O2.add(new Z(c2, {}, { ...j2(g3(25.5, 15), A.gold300), spacing: 0.1 }, h(`ui.bt.done`).toLocaleUpperCase(`vi`))), N2 = O2.add(new Z(c2, {}, { ...j2(g3(60, 42), pe2), lh: 1.12, spacing: 0.02 }, n2.name)), F2 = O2.add(new P(c2, { dir: `row`, align: `center`, justify: `center`, gap: p2(g3(9, 6)) })), ge2 = g3(22, 12.5), _e2 = F2.add(new Z(c2, {}, { ...j2(ge2, `#ffffff`, 700), lh: 1.35 }, r2 ? n2.from : `${n2.from}  →`)), ye2 = F2.add(new Z(c2, {}, { ...j2(ge2, pe2, 700), lh: 1.35 }, r2 ? `→  ${n2.to}` : n2.to)), L2 = p2(g3(126, 75)), R2 = p2(g3(112, 71)), z2 = s3(g3(28.5, 22.5)), B2 = O2.add(new P(c2, { dir: `row`, align: `start`, gap: p2(g3(48, 20)), pad: [p2(g3(10, 7)), 0, p2(g3(6, 5)), 0] })), be2 = n2.cells.map((e3) => {
      let t3 = B2.add(new P(c2, { dir: `col`, align: `center`, gap: p2(3), minW: L2 })), n3 = t3.add(new he(c2, { w: L2, h: R2 }, `bt-cell-${Math.round(R2)}`, { ...Mt, r: p2(g3(15, 9)) })), i3 = Math.round(R2 * 0.62);
      return n3.add(new ve(c2, i3, e3.icon)).lay.abs = { x: (L2 - i3) / 2, y: R2 * 0.05 }, n3.add(new P(c2, { abs: { x: 0, y: R2 * 0.8 - z2 / c2.k / 2 }, w: L2, dir: `row`, justify: `center` })).add(new Z(c2, {}, r2 ? { px: z2, weight: 900, color: `#ffffff`, lh: 1, stroke: [4, jt], shadows: [[1.5, 0, jt]] } : { px: z2, weight: 900, color: `#1c2b5e`, lh: 1, stroke: [2.5, `rgba(255,255,255,0.9)`] }, e3.value)), t3.add(new Z(c2, {}, { ...j2(g3(18.5, 13), `#ffffff`, 700), lh: 1.3 }, e3.name)), t3;
    }), xe2 = O2.add(new Z(c2, {}, j2(g3(17.5, 15.5), `#ffffff`, 700), h(_.touch ? `ui.reward.tap` : `ui.reward.click`)));
    D2.pre = (e3) => {
      N2.setWrap(e3 - 24), _e2.measure(), ye2.measure(), F2.lay.dir = _e2.mw + ye2.mw + (F2.lay.gap ?? 0) > e3 - 24 ? `col` : `row`;
    }, d2(e2, ee2, o, (e3) => ({ a: X(e3, At, K) }), { hold: true }), d2(e2, O2, o, (e3) => ({ a: X(e3, [[0, 1], [0.94, 1], [1, 0]], K) }), { hold: true }), d2(e2, re2, 600, (e3) => {
      let t3 = K(e3);
      return { sx: 0.5 + 0.5 * t3, sy: 0.5 + 0.5 * t3, a: t3 };
    }), d2(e2, se2, 450, f2(12)), ie2 && d2(e2, ie2, 1100, (e3) => {
      let t3 = X(e3, [[0, 0.3], [1, 1.25]], K);
      return { sx: t3, sy: t3, a: X(e3, [[0, 0], [0.15, 1], [1, 0]], K) };
    }, { hold: true }), ae2 && d2(e2, ae2, 1e3, (e3) => {
      let t3 = 0.4 + 2.2 * Ot(e3);
      return { sx: t3, sy: t3, a: 0.9 * (1 - Ot(e3)) };
    }, { delay: 80, hold: true }), d2(e2, me2, 380, f2(6), { delay: 180 }), d2(e2, N2, 520, m2(1.3), { delay: 240 }), d2(e2, F2, 400, f2(6), { delay: 420 }), be2.forEach((t3, n3) => d2(e2, t3, 380, m2(0.6), { delay: 560 + n3 * 110 })), d2(e2, xe2, 500, (e3) => ({ a: K(e3) }), { delay: 1500 });
  }
  function b2(e2) {
    let t3 = it(e2.s), n2 = l2.add(new $e(c2, { dir: `row`, align: `center`, gap: r2 ? 8 : 12, pad: r2 ? [8, 28, 10, 28] : [10, 44, 12, 44] })), i3 = n2.add(new H(c2, { abs: { x: 0, y: 0 } }, (e3, n3, r3, i4) => {
      e3.save(), e3.translate(r3 / 2, i4 / 2), e3.scale(r3 / 2, i4 / 2);
      let a3 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
      a3.addColorStop(0, `rgba(251, 252, 255, 0.82)`), a3.addColorStop(0.6, I(M(t3.color, 30, `#fbfcff`), 0.5)), a3.addColorStop(1, `rgba(251, 252, 255, 0)`), e3.fillStyle = a3, e3.beginPath(), e3.arc(0, 0, 1, 0, Math.PI * 2), e3.fill(), e3.restore();
    }));
    n2.before = (e3, t4) => {
      i3.lay.w = e3, i3.lay.h = t4, i3.measure();
    };
    let a2 = e2.s.emblem ? n2.add(new Ct(c2, r2 ? 44 : 56, p(e2.s.emblem))) : null, o2 = n2.add(new P(c2, { dir: `col`, align: `start`, gap: 2 }));
    o2.add(new Z(c2, {}, { px: c2.fs(`xl`), weight: 800, color: A.gold100, lh: 1.2, ...Qe }, `${h(`ui.bt.done`)} · ${t3.name}`)), o2.add(new Z(c2, {}, { px: c2.fs(`sm`), weight: 700, color: `#ffffff`, lh: 1.35, ...Qe }, `${t3.from}  →  ${t3.to}`));
    let s3 = o2.add(new P(c2, { dir: `row`, align: `center`, gap: 10, pad: [2, 0, 0, 0] }));
    for (let e3 of t3.cells) s3.add(new Ue(c2, {}, { icon: e3.icon, count: e3.value, size: r2 ? 20 : 24 }));
    d2(e2, n2, kt, (e3) => ({ a: X(e3, [[0, 0], [0.08, 1], [0.88, 1], [1, 0]], K), sx: X(e3, [[0, 0.92], [0.08, 1], [1, 1]], K), sy: X(e3, [[0, 0.92], [0.08, 1], [1, 1]], K) }), { hold: true }), a2 && d2(e2, a2, 600, m2(0.4));
  }
  let S2 = () => {
    s2 && !s2.s.compact && g2();
  };
  t2.input.on(`pointerdown`, S2);
  let C2 = [L(() => {
    let t3 = a.stamps[a.stamps.length - 1];
    e(() => {
      let e2 = t3 && t3.realm !== void 0 ? t3 : null;
      if (e2?.id !== s2?.s.id) {
        for (let e3 of s2?.movers ?? []) e3.stop();
        l2.clear(), s2 = null, e2 && (s2 = { s: e2, movers: [], closing: false, t0: performance.now(), shut: 0 }, (e2.compact ? b2 : v2)(s2)), c2.dirty();
      }
    });
  })];
  G.keep = c2;
  let w2 = (e2) => {
    let t3 = s2;
    return !t3 || t3.s.compact ? 1 : 1 - 0.5 * (ce() ? 1 : X((e2 - t3.t0) / o, At, K) * (t3.closing ? 1 - K(Math.min(1, (e2 - t3.shut) / 260)) : 1));
  };
  return [{ root: c2, tick: () => {
    let e2 = performance.now();
    if (G.a = w2(e2), c2.shown = !!s2, s2) for (let t3 of s2.movers) t3.tick(e2);
  }, destroy: () => {
    for (let e2 of C2) e2();
    t2.input.off(`pointerdown`, S2), G.keep === c2 && (G.keep = null, G.a = 1), c2.destroy();
  } }];
}
var Pt = q(0.2, 1.1, 0.4, 1), Ft = class extends P {
  constructor(e2, t2, n2, r2, i2) {
    let a2 = t2 * ye();
    super(e2, { w: a2, h: a2 }), this.add(new pe(e2, { abs: { x: 0, y: 0 }, w: a2, h: a2 })).src(`ui:${n2}`, n2);
    let o2 = w.tile(r2), s2 = this.add(new ve(e2, o2 ? a2 - 8 : Math.round(t2 * 0.62), r2, A.ink900));
    s2.lay.abs = o2 ? { x: 4, y: 4 } : { x: (a2 - t2 * 0.62) / 2, y: (a2 - t2 * 0.62) / 2 }, i2 && this.add(new N(e2, { abs: { r: 3, b: 3 } }, { px: _.short ? Math.max(e2.fs(`xs`), 12 * fe() * e2.tz) : e2.fs(`xs`), weight: 900, color: `#ffffff`, halo: A.navy900, stroke: 3, shadowY: 0 }, String(i2)));
  }
};
function It(t2) {
  let n2 = new R(t2, { depth: 86, place: (e2, t3, n3) => [(e2 - n3) / 2, z(t3, 0.2)] }), o2 = null, s2 = () => Math.min(_.narrow ? 360 : 470, t2.scale.width / n2.k * 0.94), c2 = _.narrow ? 64 : 88;
  function l2(e2) {
    n2.top.clear();
    let t3 = s2(), a2 = at(e2.quest), o3 = _.narrow, l3 = n2.top.add(new P(n2, { w: t3, dir: `col`, align: `stretch`, pad: [18, 0, 0, 0] })), d3 = l3.add(new H(n2, { abs: { x: -70, y: -40 } }, (e3, t4, n3, r2) => {
      e3.save(), e3.translate(n3 / 2, r2 / 2), e3.scale(n3 / 2, r2 / 2);
      let i2 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
      i2.addColorStop(0, `rgba(255, 226, 140, 0.75)`), i2.addColorStop(0.55, `rgba(255, 214, 110, 0.35)`), i2.addColorStop(1, `rgba(255, 214, 110, 0)`), e3.fillStyle = i2, e3.beginPath(), e3.arc(0, 0, 1, 0, Math.PI * 2), e3.fill(), e3.restore();
    })), f2 = l3.add(new he(n2, { dir: `col`, align: `center`, gap: o3 ? 10 : 14, pad: o3 ? [26, 16, 16, 16] : [34, 24, 22, 24] }, `qdone-card`, Ge(F.lg + 2))), p2 = l3.add(new he(n2, { abs: { x: 0, y: 0 }, pad: o3 ? [4, 18] : [6, 26], dir: `row`, align: `center` }, `qdone-ribbon`, { r: F.md, fill: [[0, `#ffd977`], [0.55, `#f6b93b`], [1, `#e39a24`]], border: [2, `#b77a1d`], inset: [[1.5, `rgba(255,248,214,0.8)`]], drop: [[3, 2, `rgba(120,70,10,0.35)`]] }));
    p2.add(new N(n2, {}, { px: n2.fs(_.short ? `x2` : `lg`), weight: 900, color: `#ffffff`, halo: `#7a4a10`, stroke: 4, shadowY: 1 }, h(`ui.quest.complete`)));
    let m2 = l3.arrange.bind(l3);
    l3.arrange = (e3, t4, n3, r2) => {
      d3.lay.w = n3 + 140, d3.lay.h = r2 + 80, d3.measure(), p2.measure(), p2.lay.abs = { x: (n3 - p2.mw) / 2, y: 18 - p2.mh / 2 }, m2(e3, t4, n3, r2);
    }, f2.add(new N(n2, {}, { px: n2.fs(_.short ? `x3` : `xl`), weight: 900, color: A.navy900, align: `center` }, D.quest(e2.quest))).t.setAlign(`center`);
    let g2 = [];
    if (a2.length) {
      let e3 = Math.max(1, Math.floor((t3 - 48 + 10) / (c2 * ye() + 10))), r2 = f2.add(new P(n2, { dir: `col`, align: `center`, gap: 10 }));
      for (let t4 = 0; t4 < a2.length; t4 += e3) {
        let i2 = r2.add(new P(n2, { dir: `row`, align: `center`, justify: `center`, gap: 10 }));
        a2.slice(t4, t4 + e3).forEach((e4, n3) => {
          let r3 = t4 + n3, a3 = i2.add(u2(e4));
          g2.push(new J(a3).play(400, (e5) => {
            let t5 = Pt(e5), n4 = 0.3 + 0.7 * t5;
            return { a: Math.min(1, t5), sx: n4, sy: n4, dy: 10 * (1 - t5) };
          }, { delay: 350 + r3 * 90 }));
        });
      }
    }
    let v2 = new J(l3).play(r, (e3) => ({ a: X(e3, [[0, 0], [0.1, 1], [0.86, 1], [1, 0]], K), dy: X(e3, [[0, 10], [0.1, 0], [1, 0]], K) }), { hold: true });
    return g2.push(v2), l3.onTap(() => i(e2.id)), n2.dirty(), { q: e2, card: l3, mv: g2 };
  }
  function u2(e2) {
    let t3 = new P(n2, {}), r2 = Be(e2.q);
    if (e2.cur) t3.add(new He(n2, {}, e2.cur.gift, c2));
    else if (r2) t3.add(new Ft(n2, c2, r2, e2.icon, e2.count));
    else {
      let r3 = t3.add(new Te(n2, {}, c2));
      r3.setIcon(e2.icon), r3.tint = e2.color, r3.count = e2.count ? String(e2.count) : ``, Ve([r3], 2);
    }
    return t3;
  }
  let d2 = [L(() => {
    let t3 = a.quests[a.quests.length - 1] ?? null;
    e(() => {
      if (t3?.id !== o2?.q.id) {
        for (let e2 of o2?.mv ?? []) e2.stop();
        o2 = t3 ? l2(t3) : null, t3 || n2.top.clear();
      }
    });
  })];
  return U.then(() => {
    n2.top.c.active && o2 && je(o2.card);
  }), { root: n2, tick: () => {
    if (n2.shown = !!o2, !o2) return;
    let e2 = performance.now();
    for (let t3 of o2.mv) t3.tick(e2);
  }, destroy: () => {
    for (let e2 of d2) e2();
    n2.destroy();
  } };
}
function Lt(t2) {
  let n2 = new R(t2, { depth: 31, place: (e2, t3, n3) => [(e2 - n3) / 2, _.dev === `tablet` ? t3 * 0.36 : z(t3, 0.2)] }), r2 = null, i2 = null, a2 = 0, o2 = -1;
  function s2(e2) {
    n2.top.clear();
    let t3 = S(), o3 = b(), s3 = _.short, c3 = s3 ? Math.min(54, Math.max(24, Math.min(v.w * 0.045 + 6, v.h * 0.09))) * t3 * ue : n2.fs(`x3`), l2 = Math.min(620 * t3, v.w * 0.9) / o3, u2 = n2.k, d2 = (e3) => e3 * t3 * ue, f2 = n2.top.add(new P(n2, { dir: `col`, align: `center`, gap: 4, maxW: l2 })), p2 = st(e2.level).split(` · `), m2 = f2.add(new P(n2, { dir: `row`, align: `center`, gap: 8 })), g2 = h(`ui.pk.zone.peace`), y2 = h(`ui.pk.zone.pk`);
    for (let e3 of p2) {
      let t4 = e3 === g2 || e3 === y2, r3 = m2.add(t4 ? new he(n2, { dir: `row`, align: `center`, gap: 4, pad: [3, 14, 3, 8] }, `mt-zone-${e3 === y2}`, { r: F.pill, fill: e3 === y2 ? [[0, `#fff1ef`], [1, `#ffd6d0`]] : [[0, `#f2fff7`], [1, A.jade100]], border: [1.5, e3 === y2 ? `#e47a6c` : A.jade400], drop: [[1, 2, me(0.14)]] }) : Ye(n2, { pad: [3, 14] }, `ribbon`));
      t4 && r3.add(new ve(n2, d2(18) / u2, e3 === y2 ? `crossed-swords` : `lotus`)), r3.add(new N(n2, {}, { px: s3 ? d2(15) : n2.fs(`sm`), weight: 800, color: A.navy900 }, e3));
    }
    f2.add(new P(n2, { dir: `row`, align: `center`, gap: 6 })).add(new N(n2, { shrink: 1 }, { px: c3, weight: 900, color: `#ffffff`, halo: A.navy900, stroke: s3 ? Math.max(4, c3 / ue / 9) : 4, shadowY: 2, align: `center` }, e2.name));
    let x2 = f2.add(new N(n2, {}, { px: s3 ? d2(19) : n2.fs(`md`), weight: 800, color: A.gold200, halo: A.navy900, stroke: 3.5, shadowY: 1, align: `center` }, e2.subtitle));
    x2.shown = !!e2.subtitle, r2 = f2, i2 = new J(f2).play(ot, (e3) => ({ a: X(e3, [[0, 0], [0.15, 1], [0.75, 1], [1, 0]], K), dy: X(e3, [[0, 8], [0.15, 0], [1, 0]], K) }), { hold: true }), a2 = performance.now() + ot, n2.dirty();
  }
  let c2 = [L(() => {
    let t3 = E.mapTitle, n3 = t3?.at ?? -1;
    e(() => {
      if (!t3) {
        a2 = 0;
        return;
      }
      n3 !== o2 && (o2 = n3, Date.now() - n3 < 3400 && s2(t3));
    });
  })];
  return U.then(() => {
    n2.top.c.active && r2 && je(r2);
  }), { root: n2, tick: () => {
    let e2 = !!r2 && performance.now() < a2;
    !e2 && r2 && (i2?.stop(), n2.top.clear(), r2 = null, i2 = null), n2.shown = e2, i2?.tick();
  }, destroy: () => {
    for (let e2 of c2) e2();
    n2.destroy();
  } };
}
var Rt = q(0.2, 1.3, 0.4, 1), zt = 260, Bt = 180, Vt = 900, Ht = 1300, Ut = 400;
function Wt(t2) {
  let n2 = new R(t2, { depth: 88, place: (e2, t3, n3, r3) => [(e2 - n3) / 2, t3 * 0.4 - r3 / 2] }), r2 = n2.top.add(new P(n2, { dir: `col`, align: `center`, gap: 2 })), i2 = r2.add(new _e(n2, {}, `x3`)).dark(true, true), o2 = r2.add(new N(n2, {}, { px: n2.fs(`xl`), weight: 900, color: A.jade300, halo: A.navy900, stroke: 4, shadowY: 1 })), s2 = new J(r2), c2 = new J(i2);
  n2.shown = false;
  let l2, u2 = 0, d2 = 0, f2 = 0, p2 = NaN, m2 = 0, h2 = 0, _2 = false, v2 = false, b2 = false, x2 = () => a.stamps[0]?.realm !== void 0 && !a.stamps[0].compact;
  function S2(e2) {
    _2 = false, (!n2.shown || b2) && (n2.shown = true, b2 = false, s2.stop(), s2.play(zt, (e3) => ({ a: X(e3, [[0, 0], [0.6, 1]]), sx: X(e3, [[0, 0.7], [1, 1]], Rt), sy: X(e3, [[0, 0.7], [1, 1]], Rt) }))), i2.lay.minW = void 0, i2.value = g(Math.max(d2, f2)), i2.measure(), i2.lay.minW = i2.mw, i2.value = g(Math.round(d2)), p2 = d2;
    let t3 = f2 - u2;
    o2.text = t3 >= 0 ? `▲ +${g(t3)}` : `▼ −${g(-t3)}`, o2.style({ color: t3 >= 0 ? A.jade300 : `#ff8a7e` }), m2 = e2 + (ce() ? -900 : Bt), h2 = m2 + Vt + Ht, v2 = false, n2.dirty();
  }
  let C2 = L(() => {
    let t3 = y.power;
    e(() => {
      if (t3 === void 0) {
        l2 = void 0;
        return;
      }
      if (l2 !== void 0 && t3 !== l2) {
        let e2 = n2.shown && !b2;
        !e2 && !_2 && (u2 = l2), d2 = e2 ? p2 : l2, f2 = t3, x2() ? _2 = true : S2(performance.now());
      }
      l2 = t3;
    });
  });
  return { root: n2, tick: () => {
    let e2 = performance.now();
    if (_2 && !x2() && S2(e2), !n2.shown || _2) return;
    let t3 = Math.max(0, Math.min(1, (e2 - m2) / Vt)), r3 = Math.round(d2 + (f2 - d2) * Y(t3));
    r3 !== p2 && (p2 = r3, i2.value = g(r3), n2.dirty()), t3 >= 1 && !v2 && (v2 = true, c2.play(260, (e3) => {
      let t4 = X(e3, [[0, 1], [0.35, 1.12], [1, 1]], K);
      return { sx: t4, sy: t4 };
    })), e2 > h2 && !b2 && (b2 = true, s2.play(Ut, (e3) => ({ a: 1 - e3, dy: -12 * e3 }), { hold: true, done: () => {
      b2 && (b2 = false, s2.stop(), n2.shown = false);
    } })), n2.layout(), s2.tick(e2), c2.tick(e2);
  }, destroy: () => {
    C2(), n2.destroy();
  } };
}
function Gt(e2) {
  return [yt(e2), ...Et(e2), ...Nt(e2), Lt(e2)];
}
function Kt(e2) {
  return [ht(e2), It(e2), Wt(e2)];
}
var qt = [{ id: `notices`, make: Gt, mist: true }, { id: `notices`, layer: `top`, make: Kt, mist: true }];
export { qt as blocks, Gt as notices, Kt as noticesTop };
