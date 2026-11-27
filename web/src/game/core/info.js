// Thiên Kiếp Lục — src/game/core/info.js
import { u as e } from "./toastNoticeStore.js";
import { Wt as t, rn as n, tn as r, wt as i } from "../data/nguyenThan.js";
import { $m as a, Ah as o, Bh as s, Bm as c, Ch as l, Fh as u, Gh as d, Hh as f, Jh as p, Jm as m, Kh as h, Lh as g, Mh as ee, Nh as te, Oh as ne, Pg as _, Ph as re, Qs as v, Rg as ie, Rh as y, Rm as b, Th as ae, Uh as oe, Vh as se, Vm as ce, Wg as le, Wh as ue, Xh as x, Zh as de, ah as fe, bh as pe, fh as me, fm as S, gh as he, i_ as ge, ih as _e, jh as ve, nh as ye, oh as be, qh as C, qm as xe, rh as Se, t_ as Ce, th as we, xh as Te } from "../data/maps.js";
import { B as w, F as T, G as Ee, H as De, J as Oe, K as ke, L as Ae, Q as je, R as Me, S as Ne, U as Pe, W as Fe, Y as Ie, Z as Le, at as Re, b as ze, et as Be, q as Ve, rt as He, st as Ue, z as We } from "../data/contentRef.js";
import { _ as Ge, d as Ke, f as qe, g as Je, h as Ye, l as E, p as Xe, u as Ze } from "../data/tuLa.js";
import { C as Qe, T as $e, _ as et, c as D, g as tt, m as nt, w as rt, x as it } from "../data/biNgan.js";
import { a as at, o as O, t as ot } from "../data/nguThi.js";
import { c as st, i as ct, n as lt, p as ut } from "./combo.js";
import { fa as dt, oa as ft, ua as pt, xr as mt, yr as ht } from "../data/activityDrops.js";
import { Ft as k, It as gt, Lt as _t, Pt as vt, i as yt, n as bt, r as xt, t as St, zt as Ct } from "../data/traits.js";
import { n as wt, u as Tt } from "../data/artIndex.js";
import { _ as A, d as j, l as Et, r as Dt, v as M, y as Ot } from "./i18nTranslator.js";
import { c as kt, i as At, r as N } from "./gameSessionStore.js";
import { i as jt } from "./phaserSceneBridge.js";
import { d as Mt, u as Nt } from "./responsiveUiScaler.js";
import { l as Pt } from "../engine/tex.js";
import { t as Ft } from "./art.v2.js";
import { d as It } from "./windowManagerStore.js";
import { t as P } from "../data/vietnameseDisplayNames.js";
import { a as Lt, n as Rt } from "../data/shared.js";
import { Fa as zt, Ga as Bt, Ka as F, Ua as Vt, Yo as Ht, o as I, qo as Ut } from "../network/net.js";
import { h as Wt } from "../hud/PartyAndTargetFramesHud.js";
import { _ as Gt, l as Kt, v as qt } from "../ui/copy.js";
import "./assets.js";
import { L as Jt, P as Yt, Q as L, R as Xt, U as Zt, ct as Qt, dt as $t, i as R, n as z, r as B, rt as V, tt as H } from "../ui/canvasFlexLayoutNode.js";
import { o as en, r as U } from "../ui/parts.js";
import { o as tn } from "../engine/canvasFilter.js";
import { I as nn } from "../ui/layout.js";
import { E as rn, M as an, S as on, _ as sn, y as cn } from "../ui/pop.js";
import { a as ln } from "../ui/scroll.js";
import { _ as un, c as dn, d as fn, f as W, i as pn, t as G } from "../ui/canvasButtonsAndInputs.js";
import { E as mn, H as hn, J as gn, U as _n, _t as vn, at as K, it as q, yt as J } from "../ui/window.js";
import { li as Y } from "../data/itemsAndEquipmentCatalog.js";
import { p as yn } from "../ui/itemAndSkillTooltipBuilder.js";
import { n as X, r as bn, t as Z } from "../ui/pct.js";
import { n as xn, r as Sn } from "../ui/actionGuide.js";
import { t as Cn } from "../ui/beckon.js";
import { N as wn, dt as Tn } from "../data/cultivationFormulasCatalog.js";
import { a as En, i as Dn, t as On } from "../data/sectMartialSkillsCatalog.js";
var kn = (e2) => !!T[e2.id], An = (e2) => {
  Ut.vipView = e2, It(`topup`, true);
};
function jn(e2, t2) {
  if (!w[e2.id]) return null;
  let n2 = He(e2.id), r2 = ke[t2] ?? 0, i2 = Be(N, Date.now()), a2 = (Ie(e2.id, r2, kt) ?? []).reduce((e3, t3) => e3 + (t3.item === n2 ? 0 : t3.qty), 0);
  return { token: n2, need: r2, have: Ve(e2.id, kt), mix: kt(n2) < r2, alt: a2, swapH: i2 ? Math.ceil((i2 - Date.now()) / 36e5) : 0, open: Lt(N) >= 18, charOpen: Oe(e2.id, N.realm ?? 0), first: !N.legend, skin: Le(e2.id, Ht()) };
}
function Mn(e2, n2) {
  for (let r2 = (N.realm ?? 0) + 1; r2 < t.length; r2++) if (ue(e2, r2) > n2) return r2;
  return -1;
}
function Nn(e2, t2, n2) {
  let r2 = t2.id;
  e2.run(() => I(`legendUp`, {}), { until: () => F(r2) > n2 });
}
function Pn(e2, t2) {
  let n2 = t2.id;
  e2.run(() => I(`legendPick`, { id: n2 }), { until: () => N.legend?.pick === n2 });
}
function Fn() {
  let e2 = (N.sect ? s(N.sect) : []).filter((e3) => re(e3) && (N.skills?.[e3.id] ?? 0) > 0), t2 = N.equipment?.artifact, n2 = t2 && Ae(t2.id), r2 = n2 ? T[n2] : void 0, i2 = N.legend?.pick ? w[N.legend.pick] : void 0;
  return [...e2, ...r2 && F(r2.id) > 0 ? [r2] : [], ...i2 && F(i2.id) > 0 ? [i2] : []];
}
var In = () => Array.from({ length: 12 }, (e2, t2) => N.hotbar?.[t2] ?? null);
function Ln(e2, t2) {
  let n2 = ct(e2.filter((e3) => !e3.basic), 12 - t2.filter((e3) => e3?.t === `item`).length, F), r2 = lt(t2, n2.map((e3) => e3.id)), i2 = (e3) => r2[e3]?.t !== t2[e3]?.t || r2[e3]?.id !== t2[e3]?.id, a2 = r2.filter((e3, t3) => i2(t3)).length;
  return { plan: n2, target: r2, differs: i2, changed: a2, same: !a2, roleOf: new Map(n2.map((e3) => [e3.id, e3.role])) };
}
var Rn = (e2) => A(`ui.loadout.role.${e2}`), zn = (e2) => e2?.t === `skill` ? Me(e2.id)?.icon : e2?.t === `item` ? v[e2.id]?.icon : void 0, Bn = (e2) => yn[e2] ?? String(e2 + 1), Vn = (e2) => e2.t === `skill` ? P.skill(e2.id) : P.item(e2.id), Hn = (e2) => !!e2 && Me(e2)?.type === `ultimate`, Un = (e2) => !Me(e2)?.basic, Wn = (e2, t2) => (I(`hotbar`, { slot: e2, entry: { t: `skill`, id: t2 } }), Math.min(11, e2 + 1)), Gn = (e2) => I(`hotbar`, { slot: e2, entry: null }), Kn = (e2) => !ze(N).skills.some((t2) => t2.id === e2 && !t2.on);
function qn(e2, t2) {
  let n2 = Ne(ze(N).skills, e2, t2);
  N.autoCfg = { ...N.autoCfg, skills: n2 }, I(`autoCfg`, { skills: n2 });
}
var Jn = (e2, t2) => {
  let n2 = e2 + t2;
  return n2 < 0 || n2 >= 12 ? e2 : (I(`hotbar`, { slot: n2, from: e2 }), n2);
};
function Yn(e2) {
  let t2 = Ln(Fn(), In());
  e2.run(() => t2.target.forEach((e3, n2) => {
    t2.differs(n2) && I(`hotbar`, { slot: n2, entry: e3 });
  }), { until: () => Ln(Fn(), In()).same });
}
function Xn(e2) {
  let t2 = { ...e2.lv }, n2 = /* @__PURE__ */ new Map(), r2 = new Set(e2.bar), i2 = e2.free, a2 = e2.skills.filter((t3) => (t3.basic || t3.type === `active` || t3.type === `ultimate`) && t3.unlock <= e2.level).sort((e3, t3) => e3.unlock - t3.unlock), o2 = (e3) => t2[e3.id] ?? 0, s2 = (t3) => Math.min(t3.maxLevel, ue(t3, e2.realm)), c2 = (e3) => o2(e3) < s2(e3) && d(e3, o2(e3) + 1) <= i2, l2 = (e3) => {
    i2 -= d(e3, o2(e3) + 1), t2[e3.id] = o2(e3) + 1, n2.set(e3.id, (n2.get(e3.id) ?? 0) + 1);
  };
  for (let e3 of a2) !e3.basic && !o2(e3) && c2(e3) && (l2(e3), r2.add(e3.id));
  let u2 = (e3) => !!e3.basic || r2.has(e3.id), f2 = [(e3) => u2(e3) && o2(e3) < x(e3), (e3) => o2(e3) > 0 && o2(e3) < x(e3), (e3) => u2(e3) && o2(e3) > 0];
  for (let e3 of f2) for (; ; ) {
    let t3 = null;
    for (let n3 of a2) e3(n3) && c2(n3) && (!t3 || o2(n3) < o2(t3)) && (t3 = n3);
    if (!t3) break;
    l2(t3);
  }
  return { steps: [...n2], cost: e2.free - i2 };
}
var Zn = () => M.narrow && !M.short, Qn = (e2, t2) => Xt(t2, e2) ?? (Zn() ? t2 * Zt() / Mt() : t2 * Zt() * e2.tz) * Yt(t2), Q = (e2, t2) => Jt(e2, t2) ?? (Zn() ? q(t2, e2) / Nt() : q(t2, e2)), $n = (e2, t2) => {
  let n2 = Q(e2, t2);
  return n2 >= (M.narrow ? 24 : 20) ? n2 : n2 / (M.narrow ? 1.5 : 1.25);
};
function er(e2, t2, n2, r2) {
  let i2 = { w: t2.w, h: t2.h }, a2 = n2.disabled ? L.ink700 : L.navy950, o2 = null, s2 = { ...n2, icon: void 0, text: ` `, rect: true }, c2 = n2.confirm ? new pn(e2, i2, { ...s2, confirm: n2.confirm, armHint: (e3) => {
    o2?.c.active && (o2.text = e3 ? n2.confirm : n2.text ?? ``);
  } }, r2) : new G(e2, i2, s2, r2);
  c2.label.shown = false;
  let l2 = c2.add(new B(e2, { dir: `col`, align: `center`, justify: `center`, gap: 0 }));
  o2 = l2.add(new z(e2, { shrink: 1 }, { px: t2.px, weight: 800, color: a2 }, n2.text ?? ``));
  let u2 = (t2.w - t2.h * 0.5) * o2.k, d2 = Math.max(...[n2.text ?? ``, ...n2.fit ?? []].map((e3) => o2.fontCtx().measureText(e3).width));
  d2 > u2 && o2.style({ px: Math.max(t2.px * 0.62, t2.px * u2 / d2) });
  let f2 = l2.add(new B(e2, { dir: `row`, align: `center`, justify: `center`, gap: Math.round(t2.ic * 0.22) }));
  return n2.pts === void 0 ? n2.note && f2.add(new z(e2, { shrink: 1 }, { px: Math.round(t2.cpx * 0.62), weight: 700, color: H.body }, n2.note)) : (f2.add(new U(e2, t2.ic, `sparkles`)), f2.add(new z(e2, {}, { px: t2.cpx, weight: 800, color: a2 }, j(n2.pts)))), f2.shown = f2.kids.length > 0, { btn: c2, sub: l2 };
}
var tr = class extends on {
  st = { n: 1, on: 0, hard: 1 / 0 };
  pill;
  gap;
  constructor(e2, t2, n2, r2) {
    super(e2, t2, (e3, t3, n3, r3) => {
      let { n: i2, on: a2, hard: o2 } = this.st, s2 = this.gap * t3, c2 = r3 - 2 * t3, l2 = this.pill ? (n3 - s2 * (i2 - 1)) / i2 : c2;
      for (let n4 = 0; n4 < i2; n4++) {
        let r4 = n4 * (l2 + s2), i3 = n4 + 1 > o2 ? 2 * t3 : 0, u2 = Math.min(l2, c2) / 2;
        if (e3.beginPath(), e3.roundRect(r4, i3, l2, c2, u2), n4 < a2) {
          let n5 = e3.createLinearGradient(0, i3, 0, i3 + c2);
          n5.addColorStop(0, `#ffe27a`), n5.addColorStop(0.55, `#ffc21f`), n5.addColorStop(1, `#f0a20c`), e3.fillStyle = n5, e3.fill(), e3.lineWidth = 1 * t3, e3.strokeStyle = `#c58f1a`, e3.stroke();
        } else if (this.pill) e3.fillStyle = `#c9d3ee`, e3.fill();
        else {
          let n5 = e3.createLinearGradient(0, i3, 0, i3 + c2);
          n5.addColorStop(0, `#f6f8fb`), n5.addColorStop(1, `#dde3ec`), e3.fillStyle = n5, e3.fill(), e3.lineWidth = 1.2 * t3, e3.strokeStyle = `#b7bfcc`, e3.stroke();
        }
      }
    }, 2), this.pill = n2, this.gap = r2;
  }
  set(e2, t2, n2 = 1 / 0) {
    if (this.st = { n: Math.max(1, e2), on: t2, hard: n2 }, !this.pill) {
      let t3 = (this.lay.h ?? 0) - 2, n3 = Math.max(1, e2) * t3 + (Math.max(1, e2) - 1) * this.gap;
      this.lay.w !== n3 && (this.lay.w = n3, this.root.dirty());
    }
    return this.update(`${e2}|${t2}|${n2}`), this;
  }
}, nr = wn({ mods: () => {
  let e2 = At();
  return e2 ? Tn(`linhNgo`, e2) : {};
}, main: () => ({ ...N.skills ?? {} }), headOf: (e2, t2) => {
  let n2 = Object.keys(t2).filter((n3) => (t2[n3] ?? 0) > (e2[n3] ?? 0));
  if (n2.length !== 1) return n2.length ? A(`ui.r3vc.headSkills`, { n: n2.length }) : ``;
  let r2 = n2[0], i2 = ae[r2], a2 = e2[r2] ?? 0, s2 = t2[r2], c2 = i2 ? C(i2, s2) - C(i2, Math.max(1, a2)) : 0, u2 = i2 && l.has(r2) ? o(s2, i2.maxLevel) : 0, d2 = u2 > o(a2, i2?.maxLevel ?? 20) ? ` · ${A(`ui.skill.fxTierUp`, { n: u2 })}` : ``;
  return `${A(`ui.r3vc.headLv`, { name: P.skill(r2), a: a2, b: s2 })}${i2?.power && a2 > 0 && c2 > 0 ? ` · ${A(`ui.skill.stat.power`)} +${X(c2)}` : ``}${d2}`;
} });
function rr(e2, t2, n2) {
  let r2 = t2.id;
  e2.run(() => {
    nr.arm(), I(`learn`, { id: r2 });
  }, { key: 1, until: () => F(r2) > n2, then: (e3) => {
    nr.then(e3), e3 && xn(t2.basic ? `skillAction` : `questSkillAction`);
  } });
}
var ir = () => ({ skills: N.sect ? s(N.sect) : [], lv: N.skills ?? {}, free: N.skillFree ?? 0, level: Lt(N), realm: N.realm ?? 0, bar: zt() }), ar = () => Xn(ir()).cost;
function or(e2) {
  let t2 = ir(), { steps: n2, cost: r2 } = Xn(t2);
  r2 && e2.run(() => {
    nr.arm();
    for (let [e3, t3] of n2) I(`learn`, { id: e3, n: t3, q: true });
  }, { key: `auto`, until: () => (N.skillFree ?? 0) <= t2.free - r2, then: (e3) => {
    nr.then(e3), e3 && (n2.some(([e4]) => ae[e4]?.basic) && xn(`skillAction`), n2.some(([e4]) => !ae[e4]?.basic) && xn(`questSkillAction`));
  } });
}
var sr = class extends B {
  p = new Wt();
  sig = ``;
  busyBtns = [];
  bar;
  big;
  constructor(e2, t2, n2 = null) {
    super(e2, n2 ? { dir: `col`, align: `center`, gap: 8 } : t2 ? { dir: `row`, align: `center`, justify: `end`, gap: 8 } : { dir: `col`, align: `stretch`, gap: 6 }), this.bar = t2, this.big = n2;
    let r2 = nn(() => {
      for (let [e3, t3, n3] of this.busyBtns) {
        let r3 = this.p.at(t3);
        e3.set({ busy: r3 }), n3?.c.setAlpha(+!r3);
      }
    });
    this.c.once(`destroy`, () => {
      r2(), this.p.done();
    });
  }
  show(e2, t2) {
    let n2 = lr(e2, t2, this.p), r2 = e2.id + (t2.guideUp ?? ``) + JSON.stringify(n2.map((e3) => ({ ...e3, go: !!e3.go })));
    if (r2 === this.sig) return;
    this.sig = r2, this.clear(), this.busyBtns = [];
    let i2 = this.root, a2 = this.bar ? M.ctl : `lg`;
    if (!n2.length && kn(e2)) {
      this.add(new an(i2, {}, { px: i2.fs(`xs`), weight: 500, color: H.body }, 1.45, 0, A(`ui.skill.artifactCd`, { n: Math.round(se(e2, N.stats?.cdr ?? 0) / 1e3) })));
      return;
    }
    let o2 = this.big, s2 = n2[n2.length - 1], c2 = s2?.key === `auto`;
    if (o2 && !c2 && !jn(e2, t2.lv) && !kn(e2) && (t2.locked || t2.lv < t2.cap && t2.lv < t2.max && t2.free < t2.cost)) {
      this.wayOut(t2.locked);
      return;
    }
    let l2 = o2?.solo ? n2.slice(c2 ? -2 : -1) : n2, u2 = o2 && c2 ? l2.filter((e3) => e3.variant === `gold`) : [], d2 = Q(i2, 8), f2 = u2.length === 2 ? new B(i2, { dir: `row`, align: `center`, gap: d2 }) : null;
    for (let e3 of l2) {
      let n3, r3, c3 = !!o2 && (e3 === s2 || u2.includes(e3));
      if (c3) {
        let t3 = f2 ? { ...o2, w: (o2.w - d2) / 2 } : o2;
        ({ btn: n3, sub: r3 } = er(i2, t3, { variant: e3.variant, text: e3.text, disabled: e3.disabled, reason: e3.reason, confirm: e3.confirm, pts: e3.pts, note: e3.pts === void 0 ? e3.cost : void 0, fit: u2.map((e4) => e4.text) }, () => e3.go?.(m2)));
      } else {
        let t3 = { size: o2 ? M.row : a2, variant: e3.variant, icon: e3.icon, text: e3.text, disabled: e3.disabled, reason: e3.reason, ...e3.variant === `gold` ? { skin: hn, ink: L.gold900 } : {} };
        n3 = e3.confirm ? new pn(i2, {}, { ...t3, confirm: e3.confirm }, () => e3.go?.(m2)) : new G(i2, {}, t3, () => e3.go?.(m2));
      }
      let l3 = e3.key === 1 && t2.ready && !e3.disabled && !c3, p2 = c3 && f2 ? f2 : this;
      p2 === f2 && !f2.parent && this.add(f2);
      let m2 = l3 ? p2.add(new Cn(i2, this.bar || o2 ? {} : { dir: `col`, align: `stretch` }, n3)).child : p2.add(n3);
      if (e3.key === 1 && t2.guideUp && t2.ready && Sn(m2, t2.guideUp === `quest` ? `questSkillLearn` : `skillUp`, () => !this.p.on), l3) {
        let e4 = m2.parent;
        e4.set(true), t2.free > this.lastFree && e4.pulse();
      }
      if (e3.cost && !r3 && !c3) {
        let t3 = m2.add(new R(i2, { pad: [0, 8], dir: `row`, align: `center` }, `skill-cost`, { r: V.sm, fill: `rgba(255,255,255,0.35)` }));
        t3.add(new z(i2, {}, { px: i2.fs(`xs`), weight: 700, color: e3.variant === `primary` || e3.variant === `gold` ? L.gold900 : H.title }, e3.cost));
        let n4 = nn(() => {
          t3.c.setAlpha(+!this.p.at(e3.key));
        });
        t3.c.once(`destroy`, n4);
      }
      e3.busy && (this.busyBtns.push([m2, e3.key, r3]), m2.set({ busy: this.p.at(e3.key) }), r3?.c.setAlpha(+!this.p.at(e3.key)));
    }
    this.lastFree = t2.free;
  }
  lastFree = -1;
  wayOut(e2) {
    let t2 = this.root, n2 = !!this.big?.solo || M.narrow, r2 = (e3) => Qn(t2, e3), i2 = (e3) => Q(t2, e3), a2 = (e3, n3, a3, o3, s3, c2, l2) => new G(t2, { w: i2(e3), h: i2(n3) }, { variant: `line`, icon: s3, iconSize: $n(t2, o3), text: c2, px: r2(a3) }, () => It(l2, true));
    if (e2) {
      this.add(n2 ? a2(102, 32, 11.7, 22, `lotus`, A(`ui.win.tuLuyen`), `tuLuyen`) : a2(184, 44, 19.3, 30, `lotus`, A(`ui.win.tuLuyen`), `tuLuyen`));
      return;
    }
    if (n2) {
      this.lay.gap = i2(6), this.add(new z(t2, {}, { px: r2(11.7), weight: 800, color: H.title }, A(`ui.skill.noPoints`))), this.add(a2(99, 29, 11.3, 18, `scroll-quill`, A(`ui.win.quests`), `quests`));
      return;
    }
    let o2 = this.add(new B(t2, { dir: `row`, align: `center`, gap: i2(14) })), s2 = o2.add(new B(t2, { dir: `col`, align: `start`, gap: i2(4), shrink: 1 }));
    s2.add(new z(t2, { shrink: 1 }, { px: r2(19), weight: 800, color: H.title }, A(`ui.skill.noPoints`))), s2.add(new an(t2, { shrink: 1 }, { px: r2(11.1), weight: 500, color: H.body }, 1.3, 0, A(`ui.skill.noPointsHow`))), o2.add(a2(132, 37, 15.8, 26, `scroll-quill`, A(`ui.win.quests`), `quests`));
  }
}, cr = (e2, t2) => (t2.auto ?? 0) >= 2 && !jn(e2, t2.lv) && !kn(e2);
function lr(e2, t2, n2) {
  let r2 = ur(e2, t2, n2);
  return cr(e2, t2) ? [...r2.filter((e3) => !e3.disabled), { variant: `gold`, busy: true, key: `auto`, icon: `sparkles`, text: A(`ui.r3vc.learnAuto`), pts: t2.auto, cost: A(`ui.skill.cost`, { n: t2.auto }), go: () => or(n2) }] : r2;
}
function ur(e2, t2, n2) {
  let { lv: r2, cap: i2, max: a2, locked: o2, ready: s2, cost: c2, free: l2 } = t2, u2 = jn(e2, r2), d2 = [];
  if (u2) return u2.skin || d2.push({ variant: `line`, icon: `vip-crown`, text: A(`ui.skill.legendSkinGet`, { n: Pe[e2.id] }), go: () => An(Pe[e2.id]) }), u2.open ? o2 && !u2.charOpen ? d2.push({ variant: `soft`, icon: `padlock`, disabled: true, text: A(`ui.skill.legendCharLocked`, { realm: P.realm(We[e2.id]) }) }) : o2 && u2.swapH ? d2.push({ variant: `ghost`, disabled: true, text: A(`ui.skill.legendSwapWait`, { h: u2.swapH }) }) : o2 ? d2.push({ variant: `gold`, busy: true, text: u2.first ? A(`ui.skill.legendPick`) : A(`ui.skill.legendSwap`), confirm: A(u2.first ? `ui.skill.legendPickConfirm` : `ui.skill.legendSwapConfirm`, { name: P.skill(e2.id) }), go: () => Pn(n2, e2) }) : r2 < a2 && r2 >= i2 ? d2.push({ variant: `soft`, icon: `padlock`, disabled: true, text: A(`ui.skill.legendRealm`, { n: r2 + 1, realm: P.realm(Ee[r2]) }) }) : r2 < a2 && u2.have < u2.need ? d2.push({ variant: `gold`, text: A(`ui.skill.legendUp`, { tier: r2 + 1 }), cost: u2.mix ? A(`ui.skill.legendCostMix`, { have: u2.have, need: u2.need }) : `${u2.have}/${u2.need} ${P.item(u2.token)}`, go: (e3) => mn(e3.scene, e3, u2.token) }) : r2 < a2 ? d2.push({ variant: `gold`, busy: true, disabled: u2.have < u2.need, text: A(`ui.skill.legendUp`, { tier: r2 + 1 }), cost: u2.mix ? A(`ui.skill.legendCostMix`, { have: u2.have, need: u2.need }) : `${u2.have}/${u2.need} ${P.item(u2.token)}`, ...u2.alt ? { confirm: A(`ui.skill.legendAltConfirm`, { n: u2.alt }) } : {}, go: () => Nn(n2, e2, r2) }) : d2.push({ variant: `ghost`, disabled: true, text: A(`ui.skill.maxed`) }) : d2.push({ variant: `soft`, icon: `padlock`, disabled: true, text: A(`ui.skill.locked`, { level: Rt(18) }) }), d2;
  if (kn(e2)) return d2;
  if (o2) return [{ variant: `soft`, icon: `padlock`, disabled: true, text: A(`ui.skill.locked`, { level: Rt(e2.unlock) }) }];
  if (r2 >= a2) return [{ variant: `ghost`, disabled: true, text: A(`ui.skill.maxed`) }];
  if (r2 >= i2) {
    let t3 = Mn(e2, r2);
    return [{ variant: `soft`, icon: `padlock`, disabled: true, text: t3 >= 0 ? A(`ui.skill.legendRealm`, { n: r2 + 1, realm: P.realm(t3) }) : A(`ui.skill.capped`) }];
  }
  return d2.push({ variant: `gold`, busy: true, key: 1, disabled: !s2, reason: l2 < c2 ? A(`ui.skill.noPointsTip`) : void 0, text: A(r2 ? `ui.skill.levelUp` : `ui.skill.learn`), cost: l2 >= c2 ? A(`ui.skill.cost`, { n: c2 }) : A(`ui.skill.noPoints`), pts: l2 >= c2 ? c2 : void 0, go: () => rr(n2, e2, r2) }), d2;
}
var dr = { cuong: `#e0503a`, toc: `#2fa8c8`, quang: `#4b74bd`, lien: `#8a5ad8`, an: `#d8a020`, hap: `#c0304a`, bao: `#ff7a3a`, tru: `#6a3a8a`, ho: `#e0a818`, tri: `#3a9a7a`, truong: `#2f9a5a` }, $ = (e2) => A(`ui.unit.sec`, { n: j(Math.round(e2 / 100) / 10) }), fr = (e2) => e2.variant ? n[e2.variant] : r[e2.element], pr = (e2) => e2.type !== `passive` && (e2.power || e2.zone) ? i[e2.sect]?.dmgType : void 0, mr = { tinhTroc: nt, mdKhiCa: _.allyCc }, hr = (e2) => e2.to !== `target` && S[e2.id]?.kind === `buff`, gr = (e2, t2, n2) => T[e2.id] || w[e2.id] ? t2 : dt(xt(t2, bt(t2, n2)), pt(ft(N.tamPhap)).rules), _r = (e2, t2) => {
  let [, ...n2] = e2.split(` / `), [r2, ...i2] = t2.split(` / `);
  return n2.length && n2.join(` / `) === i2.join(` / `) ? r2 : t2;
}, vr = (e2, t2, n2) => {
  let r2 = gr(e2, t2, n2);
  return [...r2.effects ?? [], ...r2.zone?.effects ?? []].filter((e3) => !hr(e3));
}, yr = (e2, t2, n2) => JSON.stringify(gr(e2, t2, n2)) !== JSON.stringify(t2), br = () => ({ pct: Z(St.pct), cd: j(St.cdMs / 1e3), s: j(St.ms / 1e3) }), xr = (e2, t2) => `${P.effect(e2.id)} · ${$(Vt(e2, t2))}${e2.chance ? ` · ${Z(e2.chance)}` : ``}`;
function Sr(e2, t2, n2) {
  let r2 = gr(e2, t2, n2), i2 = [];
  if (r2.basic) return [[A(`ui.skill.stat.power`), Z(C(r2, n2))], [A(`ui.skill.stat.pen`), Z(ne(r2, n2))], [A(`ui.skill.stat.finisher`, { n: r2.basic.combo }), Z(C(r2, n2) * r2.basic.finisher)]];
  r2.power && i2.push([A(`ui.skill.stat.power`), Z(C(r2, n2))]);
  let o2 = Math.max(ge(r2, (N.skills?.[Ce.hauLang] ?? 0) > 0), le(r2, (N.skills?.[ie.dieuBut] ?? 0) > 0), Te(r2, (N.skills?.[me.nhiDo] ?? 0) > 0));
  o2 > 1 && i2.push([A(`ui.skill.stat.hits`), `×${o2}`]), r2.zone && i2.push([A(`ui.skill.stat.power`), A(`ui.skill.perTick`, { v: Z(r2.zone.power * f(r2, n2)), s: $(r2.zone.tickMs) })]);
  for (let e3 of [...r2.effects ?? [], ...r2.zone?.effects ?? []]) {
    let t3 = S[e3.id];
    e3.to === `target` && t3?.dot && i2.push([P.effect(e3.id), `${Z((e3.power ?? 0.1) * te({ type: `active` }, n2, 0.12))} / ${$(t3.tickMs ?? 1e3)}`]);
  }
  let s2 = (r2.effects ?? []).filter(hr);
  for (let e3 of s2) {
    let t3 = S[e3.id];
    i2.push([s2.length > 1 ? P.effect(e3.id) : A(`ui.skill.stat.buffTime`), $(Vt(e3, n2))]);
    for (let [e4, n3] of Object.entries(t3.mods ?? {})) i2.push([Gt(e4), qt(e4, n3)]);
    t3.hot && i2.push([A(`ui.skill.stat.healTick`), `${X(t3.hot)} / ${$(t3.tickMs ?? 1e3)}`]), e3.shieldPct && i2.push([A(`ui.skill.stat.shield`), Z(p(e3.shieldPct, n2))]);
    let r3 = mr[e3.id];
    r3 && i2.push([A(`ui.skill.stat.ccTaken`), `−${Z(1 - r3)}`]);
  }
  if (r2.ally && i2.push([A(`ui.skill.stat.allyPick`), A(`ui.skill.allyLowest`)]), r2.heal && i2.push([A(r2.bloom ? `ui.skill.stat.healStack` : `ui.skill.stat.heal`), X(oe(r2, n2))]), r2.zone?.heal && i2.push([A(`ui.skill.stat.healTick`), `${bn(r2.zone.heal * ve(r2, n2))} / ${$(r2.zone.tickMs)}`]), r2.drain && i2.push([A(`ui.skill.stat.drain`), Z(r2.drain)]), r2.shatter) {
    let e3 = N.skills?.[m.hanLuu] ?? 0, t3 = a[we(N.realm ?? 0) - 1] * ye(e3);
    i2.push([A(`ui.skill.stat.shatter`), A(`ui.skill.btShatterVal`, { pct: Z(r2.shatter.mult), half: Z(r2.shatter.mult * xe) })]), i2.push([A(`ui.skill.stat.spread`), A(`ui.skill.btSpreadVal`, { n: r2.shatter.spread + Se(e3), r: j(Math.round(t3 * 10) / 10) })]);
  }
  if (r2.spend && (i2.push([A(`ui.skill.stat.spend`), `+${Z(r2.spend.per)}`]), i2.push([A(`ui.skill.stat.launch`), A(`ui.skill.launchVal`, { n: r2.spend.launchAt, s: $(r2.spend.launchMs) })])), r2.rush && i2.push([A(`ui.skill.stat.rush`), A(`ui.skill.rushVal`, { n: r2.rush.n, r: j(r2.rush.slam) })]), (r2.lk ?? 1) > 1 && i2.push([A(`ui.skill.stat.lk`), A(`ui.skill.lkVal`, { n: r2.lk })]), r2.bounce && (i2.push([A(`ui.skill.stat.bounce`), A(`ui.skill.bounceVal`, { n: ut(r2, (N.skills?.[st.songHoan] ?? 0) > 0) })]), i2.push([A(`ui.skill.stat.bounceR`), A(`ui.skill.bounceRVal`, { r: j(Math.round(r2.bounce.r * 10) / 10) })]), i2.push([A(`ui.skill.stat.bounceDecay`), Z(r2.bounce.decay)])), r2.farCrit && i2.push([A(`ui.skill.stat.farCrit`), A(`ui.skill.farCritVal`, { r: j(r2.farCrit) })]), r2.raise) {
    let e3 = (N.skills?.[O.nganGiap] ?? 0) > 0;
    i2.push([A(`ui.skill.stat.raise`), A(`ui.skill.raiseVal`, { n: r2.raise.n + (e3 ? at.n : 0), r: j(r2.raise.r) })], [A(`ui.skill.stat.noHit`), `${Z(y(r2, n2))} / ${$(Ue.thiNo.intervalMs)}`]), r2.effects?.some((e4) => e4.id === `vanThi`) || i2.push([A(`ui.skill.stat.noLife`), $(r2.raise.durationMs + (e3 ? at.ms : 0))]);
  }
  r2.burst && i2.push([A(`ui.skill.stat.burst`), A(`ui.skill.burstVal`, { n: r2.burst.max, r: j(r2.burst.radius) })]), r2.leap && i2.push([A(`ui.skill.stat.leap`), Z(ee(r2, n2))]), r2.sacrifice && i2.push([A(`ui.skill.stat.sacrifice`), Z(r2.sacrifice.shieldPct)], [A(`ui.skill.stat.sacrificeNone`), Z(r2.sacrifice.none)]), r2.howl && i2.push([A(`ui.skill.stat.howl`), $(r2.howl.stunMs)]);
  let c2 = r2.summon?.kind && Ue[r2.summon.kind];
  c2 && i2.push([c2.sect === `thienCo` ? A(`ui.skill.stat.puppetHit`) : A(r2.summon.kind === `thiVuong` ? `ui.skill.stat.vuongHit` : `ui.skill.stat.banHit`), `${Z(de(r2, n2))} / ${$(c2.intervalMs)}`]), c2 && c2.hp && i2.push([A(`ui.skill.stat.puppetHp`), A(`ui.skill.puppetHpVal`, { pct: Z(c2.hp) })], [A(`ui.skill.stat.puppetLink`), Z(Re)]), r2.summon?.durationMs && i2.push([A(`ui.skill.stat.duration`), $(r2.summon.durationMs)]), r2.id === he.dinh && i2.push([A(`ui.skill.stat.tmDinh`), `+${Z(pe(n2) - 1)}`]), i2.push([A(`ui.skill.stat.mp`), String(h(r2, n2, Lt(N)))]), i2.push([A(`ui.skill.stat.cd`), $(se(r2, N.stats?.cdr ?? 0))]);
  let l2 = r2.shape;
  return l2.kind === `circle` ? i2.push([A(`ui.skill.stat.area`), A(`ui.unit.tile`, { n: j(Math.round(l2.radius * 10) / 10) })]) : (l2.kind === `line` || l2.kind === `cone`) && i2.push([A(`ui.skill.stat.area`), A(`ui.unit.tile`, { n: j(Math.round(l2.length * 10) / 10) })]), r2.meteors && i2.push([A(`ui.skill.stat.meteors`), A(`ui.skill.meteorVal`, { n: r2.meteors.count, r: j(r2.meteors.impact) })]), r2.needTarget && i2.push([A(`ui.skill.stat.range`), A(`ui.unit.tile`, { n: j(Math.round(r2.range * 10) / 10) })]), r2.castMs && i2.push([A(`ui.skill.stat.cast`), $(r2.castMs)]), i2;
}
function Cr(e2, t2) {
  return !T[e2.id] && !w[e2.id] && gt(e2) && t2 > 0 ? { slots: Ct(Lt(N)), used: Object.keys(N.bienThuc ?? {}).length, cur: N.bienThuc?.[e2.id], forms: vt[_t(e2)].map((t3, n2) => ({ ...t3, name: A(`ui.skill.btForm.${_t(e2)}.${n2}`) })) } : null;
}
var wr = (e2) => [`power`, `cd`, `area`, `summonDur`].filter((t2) => e2[t2] !== void 0).map((t2) => A(`ui.skill.bt.${t2}`, { k: j(e2[t2]) })).join(` · `);
function Tr(e2, t2, n2) {
  let r2 = e2.passive?.puppet;
  if (!r2) return [];
  let i2 = (e3, t3) => (r2[e3] ?? 0) + (r2.perLevel[e3] ?? 0) * (t3 - 1), a2 = (e3, t3) => t3 !== void 0 && t3 !== e3 ? t3 : void 0, o2 = e2.sect === `nguThi`, s2 = [`power`, `hp`, `aspd`, `share`, `leech`, `mark`].filter((e3) => i2(e3, t2) > 0 || n2 !== void 0 && i2(e3, n2) > 0).map((e3) => ({ text: A(o2 && (e3 === `power` || e3 === `aspd` || e3 === `leech`) ? `ui.skill.thi.${e3}` : `ui.skill.puppet.${e3}`, { pct: Z(i2(e3, t2)) }), next: n2 ? a2(Z(i2(e3, t2)), Z(i2(e3, n2))) : void 0 })), c2 = (e3) => Z((S.dongBi.mods?.defPct ?? 0) * e3);
  if (r2.guard && s2.push({ text: A(`ui.skill.puppet.guard`, { n: t2, pct: c2(t2) }), next: n2 ? a2(c2(t2), c2(n2)) : void 0 }), r2.onBreak) {
    let i3 = r2.onBreak, o3 = (t3) => Z(i3.power * f(e2, t3));
    s2.push({ text: A(`ui.skill.puppet.onBreak`, { pct: o3(t2), r: j(i3.radius), shield: Z(p(i3.shieldPct, t2)) }), next: n2 ? a2(o3(t2), o3(n2)) : void 0 });
  }
  return s2;
}
function Er(e2, t2) {
  switch (e2.id) {
    case E.quyet:
      return [A(`ui.skill.tl.gain`, { pct: Z(Je(t2) - 1) }), A(`ui.skill.tl.drain`, { pct: Z(1 - Ye(t2)) })];
    case E.chienY:
      return [A(`ui.skill.tl.crowd`, { pct: X(Ke(t2, 2) - 1), max: X(Ke(t2, 4) - 1) })];
    case E.maCot:
      return [A(`ui.skill.tl.cot`, { pct: X((S.maCot.mods?.defPct ?? 0) * t2) })];
    case E.tamMa:
      return [A(`ui.skill.tl.refund`, { pct: Z(Ge(t2)) }), A(`ui.skill.tl.phe`, { s: $(Xe(t2)) })];
    case E.chienHon:
      return [A(`ui.skill.tl.kill`, { n: j(Math.round(Ze(t2) * 10) / 10) })];
    default:
      return [];
  }
}
function Dr(e2, t2) {
  switch (e2.id) {
    case m.hanTam:
      return [A(`ui.skill.bt.extra`, { pct: Z(_e(t2)) })];
    case m.hanLuu:
      return [A(`ui.skill.bt.reach`, { pct: Z(ye(t2) - 1) }), ...Se(t2) ? [A(`ui.skill.bt.stack`)] : []];
    case m.toaiNgoc:
      return [A(`ui.skill.bt.basic`, { pct: Z(be(t2)) })];
    case m.hoiLuu:
      return [A(`ui.skill.bt.refund`, { pct: Z(fe(t2)) })];
    default:
      return [];
  }
}
function Or(e2, t2) {
  switch (e2.id) {
    case D.muonMenh:
      return [A(`ui.skill.bn.borrow`, { pct: X(it(t2)) })];
    case D.sinhSinh:
      return [A(`ui.skill.bn.sinhSinh`, { pct: Z(Qe(t2, 1) - 1) })];
    case D.diaMach:
      return [A(`ui.skill.bn.deep`, { pct: Z(et(t2) - 1) })];
    case D.toaMenh:
      return [A(`ui.skill.bn.toaMenh`, { pct: X(rt(t2)) })];
    case D.vanHon:
      return [A(`ui.skill.bn.vanHon`, { pct: X($e(t2)), borrow: Z(tt) })];
    default:
      return [];
  }
}
function kr(e2) {
  switch (e2.id) {
    case b.quyenY:
      return [A(`ui.skill.bc.cap`, { n: 5 })];
    case b.chanKinh:
      return [A(`ui.skill.bc.chanThuong`, { n: 3, s: $(ce) })];
    case b.boPhap:
      return [A(`ui.skill.bc.reset`, { s: $(c) })];
    case b.quyenTam:
      return [A(`ui.skill.bc.keep`, { max: 5, n: 2 })];
    default:
      return [];
  }
}
function Ar(e2) {
  switch (e2.id) {
    case O.duongThi:
      return [A(`ui.skill.nt.cap`, { n: 5 })];
    case O.thiBien:
      return [A(`ui.skill.nt.bien`)];
    case O.nganGiap:
      return [A(`ui.skill.nt.nganGiap`, { s: $(at.ms), n: at.n })];
    case O.batHu:
      return [A(`ui.skill.nt.batHu`, { below: Z(ot.below), pct: Z(ot.shieldPct), s: $(ot.icdMs) })];
    case O.vanThiQuy:
      return [A(`ui.skill.nt.quy`, { pct: Z(S.thiQuy.mods?.dmgPct ?? 0), n: 5 })];
    default:
      return [];
  }
}
var jr = (e2, t2) => [...Er(e2, t2), ...Dr(e2, t2), ...Or(e2, t2), ...kr(e2), ...Ar(e2)];
function Mr(e2, t2, n2) {
  let r2 = e2.passive;
  if (!r2) return [];
  let i2 = Math.max(1, t2), a2 = [];
  for (let [t3, r3] of Object.entries(u(e2, i2))) a2.push({ text: Kt(t3, r3), next: n2 ? Kt(t3, u(e2, n2)[t3] ?? 0) : void 0 });
  a2.push(...Tr(e2, i2, n2));
  for (let t3 of jr(e2, i2)) a2.push({ text: t3 });
  return r2.vs && a2.push({ text: A(`ui.tip.vs`, { pct: X(g(e2, i2)), list: r2.vs.ids.map((e3) => P.effect(e3)).join(` / `) }), next: n2 ? X(g(e2, n2)) : void 0 }), (r2.procs ?? []).forEach((t3, n3) => a2.push({ text: `⚡ ${P.skillProc(e2.id, n3, t3.desc)}`, tone: `proc` })), r2.lowHp && a2.push({ text: A(`ui.tip.lowHp`, { pct: Z(mt) }), tone: `faint` }), r2.fullHp && a2.push({ text: A(`ui.tip.fullHp`, { pct: Z(ht) }), tone: `faint` }), a2;
}
var Nr = class extends B {
  dash;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `start`, gap: 4, pad: [t2, 0] });
    let r2 = Qt(n2, 28, `#ffffff`);
    this.dash = this.add(new on(e2, { abs: { x: 0, b: 0 }, h: 1 }, (e3, t3, n3) => {
      e3.fillStyle = r2;
      let i2 = Math.max(2, Math.round(3 * t3));
      for (let r3 = 0; r3 < n3; r3 += i2 * 2) e3.fillRect(r3, 0, Math.min(i2, n3 - r3), Math.max(1, Math.round(t3)));
    }));
  }
  set sep(e2) {
    this.dash.shown = e2;
  }
  arrange(e2, t2, n2, r2) {
    this.dash.lay.w = n2, this.dash.measure(), super.arrange(e2, t2, n2, r2);
  }
};
function Pr(e2) {
  let t2 = e2.rows.kids.filter((e3) => e3.shown);
  t2.forEach((e3, n2) => {
    e3 instanceof Nr && (e3.sep = n2 < t2.length - 1);
  });
}
function Fr(e2, t2, n2, r2 = {}) {
  let i2 = new Nr(e2, r2.padY ?? 5, t2);
  return i2.add(new J(e2, { grow: 1 }, { px: r2.px ?? e2.fs(`sm`), weight: r2.weight ?? 500, color: r2.color ?? H.title }, r2.next ? `${n2}  → ${r2.next}` : n2)), i2;
}
function Ir(e2, t2, n2, r2, i2, a2 = L.sky700, o2 = false) {
  let s2 = new W(e2, {}, { label: i2 ?? A(`ui.skill.passiveFx`), tone: a2, bare: o2 });
  for (let i3 of Mr(t2, n2, r2)) s2.rows.add(Lr(e2, i3, a2));
  return Pr(s2), s2;
}
function Lr(e2, t2, n2) {
  let r2 = new Nr(e2, 5, n2), i2 = t2.tone === `proc` ? L.gold700 : t2.tone === `faint` ? H.sub : H.title, a2 = r2.add(new Y(e2, { grow: 1 }, 0));
  return a2.add(new J(e2, {}, { px: e2.fs(`sm`), weight: 500, color: i2 }, t2.text)), t2.next && a2.add(new z(e2, { pad: [0, 0, 0, 4] }, { px: e2.fs(`xs`), weight: 700, color: H.up }, ` → ${t2.next}`)), r2;
}
var Rr = class extends B {
  sig = ``;
  look;
  dense = false;
  constructor(e2, t2) {
    super(e2, { dir: `col`, align: `stretch`, gap: t2 ? 0 : 8 }), this.look = t2;
  }
  show(e2, t2) {
    let n2 = zr(e2, t2), r2 = JSON.stringify(n2);
    r2 !== this.sig && (this.sig = r2, this.clear(), this.dense = this.look === `col` && !!n2.bt?.slots, this.look ? ei(this, e2, n2, this.look === `full`) : Br(this, e2, n2));
  }
};
function zr(e2, t2) {
  let { lv: n2, cap: r2, max: i2, locked: a2, onBar: s2 } = t2, c2 = !!T[e2.id], u2 = !!w[e2.id], d2 = fr(e2), f2 = pr(e2), p2 = Math.max(1, n2), m2 = u2 && Le(e2.id, Ht()), h2 = m2 ? je(e2.id) : e2, g2 = { basic: A(`ui.skill.type.basic`), active: A(`ui.skill.type.active`), passive: A(`ui.skill.type.passive`), ultimate: A(`ui.skill.type.ultimate`) }, ee2 = [[e2.variant ? P.variant(e2.variant) : P.element(e2.element), d2.color, void 0]];
  f2 && ee2.push([A(`ui.skill.dmg.${f2}`), void 0, `faint`]), ee2.push([c2 ? A(`ui.skill.artifact`) : u2 ? A(`ui.skill.legend`) : e2.basic ? g2.basic : g2[e2.type], void 0, `faint`]), s2 && ee2.push([A(`ui.skill.onBar`), void 0, `success`]);
  let te2 = { p: Math.round(De.power * 100), cd: Math.round(De.cd * 100) }, ne2 = u2 ? (() => {
    let t3 = Sr(e2, je(e2.id), p2)[0], r3 = Sr(e2, e2, p2)[0];
    return { art: `cutin/${w[e2.id].legend}`, owned: !!m2, line: m2 ? A(`ui.skill.legendSkinOn`, te2) : A(`ui.skill.legendSkin`, { n: Pe[e2.id], ...te2 }), buff: !m2 && t3 && r3 ? [`${r3[0]}${Dt()}${r3[1]} → `, t3[1]] : null, preview: !!jt.previewSkin, how: Kr(e2, n2) };
  })() : null, _2 = e2.type !== `passive` || !!e2.basic, re2 = _2 ? Sr(e2, h2, p2) : [], v2 = _2 && n2 > 0 && n2 < i2 && !c2 ? Sr(e2, h2, n2 + 1) : null, ie2 = _2 && e2.ma ? (() => {
    let t3 = qe(e2), n3 = !e2.maForm && !e2.basic ? Sr(e2, t3, p2) : e2.basic ? [[A(`ui.skill.stat.power`), Z(C(t3, p2))], ...t3.shape.kind === `cone` ? [[A(`ui.skill.stat.area`), j(t3.shape.length)]] : []] : [];
    return { label: A(`ui.skill.maForm`, { name: P.cast(t3) }), desc: e2.ma.desc ? Et(`content.skill.${e2.id}.ma.desc`, e2.ma.desc) : P.skillDesc(e2.id), rows: n3 };
  })() : null, y2 = _2 ? Cr(e2, n2) : null, b2 = In().findIndex((t3) => t3?.t === `skill` && t3.id === e2.id);
  return { icon: e2.icon, ult: e2.type === `ultimate`, name: P.skill(e2.id), tags: ee2, lg: ne2, locked: a2, lv: n2, cap: r2, onBar: s2, key: b2 >= 0 ? Bn(b2) : null, soft: !c2 && !u2 ? x(e2) : 1 / 0, unlock: u2 ? `` : A(`ui.skill.locked`, { level: P.level(e2.unlock) }), lvText: a2 ? u2 ? A(`ui.skill.legendNotPicked`) : A(`ui.skill.locked`, { level: P.level(e2.unlock) }) : A(`ui.skill.levelOf`, { lv: n2, cap: r2 }), capText: !a2 && r2 < i2 ? ` · ${A(`ui.skill.capOf`, { cap: r2, max: i2 })}` : ``, tierTip: !c2 && !u2 && i2 > x(e2) ? [A(`ui.skill.tierTip.low`, { soft: x(e2) }), A(`ui.skill.tierTip.high`, { soft: x(e2) })] : null, ticks: [n2, r2, i2, !c2 && !u2 ? x(e2) : 1 / 0], desc: P.skillDesc(e2.id), stats: re2.map(([e3, t3], n3) => [e3, t3, v2 && v2[n3] && v2[n3][1] !== t3 ? `→ ${_r(t3, v2[n3][1])}` : ``]), fx: _2 ? vr(e2, h2, p2).map((e3) => [xr(e3, p2), S[e3.id]?.color]) : [], boosted: _2 && !e2.basic && yr(e2, h2, p2), ma: ie2, bt: y2 && { label: y2.slots ? A(`ui.skill.bt`, { used: y2.used, slots: y2.slots }) : A(`ui.skill.btName`), tip: A(`ui.skill.bt`, { used: y2.used, slots: y2.slots }), tipBody: A(`ui.skill.btTip`, { a: P.level(k[0]), b: P.level(k[1]), c: P.level(k[2]), d: P.level(k[3]) }), slots: y2.slots, full: y2.cur === void 0 && y2.used >= y2.slots, cur: y2.cur ?? -1, kind: _t(e2), forms: y2.forms.map((e3) => [e3.name, wr(e3.rule)]), opens: A(`ui.skill.btOpens`, { level: P.levelShort(k[0]) }) }, traits: _2 ? (e2.traits ?? []).map((t3, r3) => {
    let i3 = yt(e2, r3);
    return { id: t3, name: A(`ui.trait.${t3}`), desc: A(`ui.trait.${t3}.desc`, br()), at: A(`ui.skill.traitAt`, { lv: i3 }), open: !a2 && n2 >= i3 };
  }) : [], passive: !_2 && e2.passive ? { lv: p2, next: n2 > 0 && n2 < i2 ? n2 + 1 : void 0 } : null, look: l.has(e2.id) ? ((e3) => A(`ui.skill.fxTier${e3}`, { a: Math.ceil(i2 / 2), b: i2 }))(o(n2, i2)) : `` };
}
function Br(t2, n2, r2) {
  let i2 = t2.root, a2 = M.narrow;
  a2 && Hr(t2, r2);
  let o2 = a2 ? new B(i2, {}) : t2.add(new B(i2, { dir: `row`, align: `center`, gap: 12 }));
  o2.add(new On(i2, {}, r2.ult)).icon(r2.icon);
  let s2 = o2.add(new B(i2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 }));
  s2.add(new B(i2, { dir: `row`, align: `center`, gap: 4, pad: [0, a2 ? 22 : 0, 0, 0] })).add(new J(i2, {}, { px: i2.fs(`xl`), weight: 700, color: H.title }, r2.name, 1.1));
  let c2 = s2.add(new Y(i2, {}, 6, 4));
  r2.tags.forEach(([e2, t3, n3], r3) => c2.add(new un(i2, {}, { text: e2, color: t3, tone: n3, sep: r3 > 0 })));
  let l2 = t2.add(new B(i2, { dir: `col`, align: `stretch`, gap: 5 })), u2 = l2.add(new Y(i2, {}, 0));
  if (a2 || u2.add(new z(i2, {}, { px: i2.fs(`sm`), weight: 700, color: H.title }, r2.lvText)), r2.capText && u2.add(new z(i2, {}, { px: i2.fs(`sm`), weight: 500, color: H.sub }, a2 ? r2.capText.replace(/^\s*·\s*/, ``) : r2.capText)), r2.tierTip && u2.add(new B(i2, { pad: [0, 0, 0, 6] })).add(new dn(i2, {}, A(`ui.skill.tierTip`), r2.tierTip)), l2.add(new En(i2, {})).set(...r2.ticks), r2.lg) {
    let e2 = t2.add(new W(i2, {}, { label: A(`ui.skill.legendHow`), bare: true }));
    for (let [t3, n3, a3] of r2.lg.how) {
      let r3 = e2.rows.add(new B(i2, { dir: `row`, align: `start`, gap: 8, pad: [4, 0] }));
      r3.add(new U(i2, 22, t3)), r3.add(new J(i2, { grow: 1, shrink: 1, w: 0 }, { px: i2.fs(`sm`), weight: a3 ? 700 : 500, color: a3 ? H.title : H.body }, n3));
    }
  }
  if (r2.lg) {
    let e2 = r2.lg, a3 = t2.add(new B(i2, { dir: `row`, align: `center`, gap: 10 })), o3 = a3.add(new cn(i2, { w: 100, h: 132 }, wt(e2.art), { focus: [0.5, 0.18], r: V.md, saturate: e2.owned ? 1 : 0.45 })), s3 = a3.add(new B(i2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1, w: 0, pad: [8, 10, 8, 0] }));
    if (s3.add(new z(i2, {}, { px: i2.fs(`sm`), weight: 700, color: H.title }, A(`ui.skill.legendSkinShort`))), s3.add(new J(i2, {}, { px: i2.fs(`xs`), weight: 500, color: H.body }, e2.line)), e2.buff) {
      let t3 = s3.add(new Y(i2, {}, 0));
      t3.add(new z(i2, {}, { px: i2.fs(`xs`), weight: 700, color: H.up }, e2.buff[0])), t3.add(new z(i2, {}, { px: i2.fs(`xs`), weight: 800, color: H.up }, e2.buff[1]));
    }
    e2.preview && s3.add(new B(i2, { dir: `row` })).add(new G(i2, {}, { size: M.row, variant: `line`, icon: `magnifying-glass`, text: A(`ui.skill.legendPreview`) }, () => Bt(n2.id)));
    let c3 = a3.arrange.bind(a3);
    a3.arrange = (e3, t3, n3, r3) => {
      let i3 = Math.round(n3 * 0.38);
      Math.abs((o3.lay.w ?? 0) - i3) > 0.5 && (o3.lay.w = i3, a3.root.dirty()), c3(e3, t3, n3, r3);
    };
  }
  if (t2.add(new J(i2, {}, { px: a2 ? K(i2, 15) : i2.fs(`sm`), weight: a2 ? 600 : 500, color: a2 ? H.title : H.body }, r2.desc)), r2.passive) {
    t2.add(Ir(i2, n2, r2.passive.lv, r2.passive.next, void 0, L.sky700, true));
    return;
  }
  if (r2.stats.length && (a2 ? Wr(t2, r2.stats) : t2.add(new Dn(i2, {})).set(r2.stats)), r2.boosted && t2.add(new J(i2, {}, { px: i2.fs(`xs`), weight: 500, color: H.sub }, A(`ui.skill.statNote`))), r2.fx.length) {
    let e2 = t2.add(new Y(i2, {}, 4, 4));
    for (let [t3, n3] of r2.fx) e2.add(new un(i2, {}, { text: t3, color: n3 }));
  }
  if (r2.ma) {
    let e2 = t2.add(new W(i2, {}, { label: r2.ma.label, icon: `horned-helm`, bare: true }));
    e2.rows.add(new J(i2, { pad: [6, 0, 4, 0] }, { px: i2.fs(`xs`), weight: 500, color: H.title }, r2.ma.desc)), r2.ma.rows.length && e2.rows.add(new Dn(i2, { minH: 0 })).set(r2.ma.rows);
  }
  if (r2.bt) {
    let o3 = r2.bt, s3 = t2.add(new W(i2, {}, { label: o3.label, icon: `spell-book`, aside: true, bare: true }));
    if (s3.aside.add(new _n(i2, {}, o3.tip, [o3.tipBody])), o3.slots && a2) {
      let t3 = s3.rows.add(new B(i2, { dir: `row`, align: `start`, justify: `center`, gap: 28, pad: [8, 0, 2, 0] }));
      o3.forms.forEach(([r3], a3) => {
        let s4 = o3.cur === a3;
        t3.add(new gn(i2, {}, { size: Math.round(q(64)), icon: Vr[a3 % 2 ? 1 : 0][o3.kind], sel: s4, label: r3, labelOn: s4, lock: !s4 && o3.full })).onTap(() => {
          s4 ? I(`bienThuc`, { id: n2.id, v: -1 }) : o3.full ? e(A(`ui.skill.btFull`)) : I(`bienThuc`, { id: n2.id, v: a3 });
        });
      }), s3.rows.add(new J(i2, { pad: [4, 2, 0, 2] }, { px: i2.fs(`xs`), weight: 600, color: H.body, align: `center` }, o3.cur >= 0 ? `${o3.forms[o3.cur][0]}${Dt()}${o3.forms[o3.cur][1]}` : o3.forms.map(([e2, t4]) => `${e2}${Dt()}${t4}`).join(`
`)));
    } else o3.slots ? o3.forms.forEach(([e2, t3], r3) => {
      let a3 = o3.cur === r3;
      s3.rows.add(new fn(i2, {}, { title: e2, sub: t3, highlight: a3 })).trail.add(a3 ? new G(i2, {}, { size: M.row, variant: `line`, icon: `cross-mark`, text: A(`ui.skill.btOff`) }, () => I(`bienThuc`, { id: n2.id, v: -1 })) : new G(i2, {}, { size: M.row, variant: `gold`, icon: `spell-book`, text: e2, disabled: o3.full, reason: o3.full ? A(`ui.skill.btFull`) : void 0 }, () => I(`bienThuc`, { id: n2.id, v: r3 })));
    }) : s3.rows.add(new J(i2, { pad: [6, 2] }, { px: i2.fs(`xs`), weight: 500, color: H.body }, o3.opens));
  }
  if (r2.traits.length) {
    let e2 = t2.add(new W(i2, {}, { label: A(`ui.skill.traits`), bare: true }));
    for (let t3 of r2.traits) {
      let n3 = dr[t3.id], r3 = Tt(`icon/trait-${t3.id}`) ? new U(i2, 34, `trait-${t3.id}`) : Gr(i2, t3.name.slice(0, 1), n3), a3 = e2.rows.add(new vn(i2, {}, { lead: r3, title: t3.name, titleColor: n3, sub: t3.desc, wrap: true, muted: !t3.open })).trail.add(new B(i2, { dir: `row`, align: `center`, gap: 3 }));
      t3.open && a3.add(new U(i2, 12, `check-mark`)), a3.add(new z(i2, {}, { px: i2.fs(`xs`), weight: 700, color: H.sub }, t3.at));
    }
  }
}
var Vr = [{ single: `anvil-impact`, aoe: `eye-target`, summon: `hourglass`, ult: `flame` }, { single: `feather`, aoe: `sparkles`, summon: `shield`, ult: `lightning-helix` }];
function Hr(e2, t2) {
  let n2 = e2.root, r2 = e2.add(new B(n2, { dir: `row`, align: `center`, gap: 12, pad: [0, 34, 0, 0] }));
  r2.add(new gn(n2, {}, { size: Math.round(q(76)), icon: t2.icon }));
  let i2 = r2.add(new B(n2, { dir: `col`, align: `start`, gap: 3, grow: 1, shrink: 1 }));
  i2.add(new an(n2, { shrink: 1 }, { px: K(n2, 13), weight: 700, color: H.sub }, 1.3, 2, t2.tags.map(([e3]) => e3).join(` · `))).setWrap(Math.round(q(200))), i2.add(new J(n2, {}, { px: K(n2, 22), weight: 800, color: H.title }, t2.name, 1.1)), i2.add(new R(n2, { dir: `row`, align: `center`, h: Math.round(q(26)), pad: [0, 12] }, `skill-lv-pill`, { r: V.pill, fill: L.navy800, drop: [[1, 2, $t(0.2)]] })).add(new z(n2, {}, { px: K(n2, 14), weight: 800, color: `#ffffff` }, t2.lvText));
}
var Ur = [[`ui.skill.stat.power`, `broadsword`], [`ui.skill.stat.mp`, `water-drop`], [`ui.skill.stat.cd`, `hourglass`], [`ui.skill.stat.area`, `eye-target`], [`ui.skill.stat.range`, `run`], [`ui.skill.stat.hits`, `crossed-swords`], [`ui.skill.stat.heal`, `heart-plus`], [`ui.skill.stat.shield`, `shield`]];
function Wr(e2, t2) {
  let n2 = e2.root, r2 = e2.add(new B(n2, { dir: `col`, align: `stretch`, gap: 2 })), i2 = new Map(Ur.map(([e3, t3]) => [A(e3), t3]));
  for (let [e3, a2, o2] of t2) {
    let t3 = r2.add(new B(n2, { dir: `row`, align: `center`, gap: 8, minH: Math.round(q(26)) }));
    t3.add(new U(n2, Math.round(q(22)), i2.get(e3) ?? `sparkles`)), t3.add(new z(n2, { w: 0, grow: 1, shrink: 1 }, { px: K(n2, 15), weight: 700, color: H.title }, e3)), t3.add(new z(n2, { shrink: 0, minW: Math.round(q(70)) }, { px: K(n2, 17), weight: 800, color: H.title }, a2)), t3.add(new z(n2, { shrink: 0, minW: Math.round(q(64)) }, { px: K(n2, 17), weight: 800, color: H.up }, o2 ?? ``));
  }
}
function Gr(e2, t2, n2) {
  let r2 = new B(e2, { w: 30, h: 30 }), i2 = r2.add(new R(e2, { abs: { x: 0, y: 0 }, w: 30, h: 30, dir: `row`, align: `center`, justify: `center` }, `seal${n2}`, { r: V.lg, fill: n2, drop: [[2, 0, $t(0.25)]] }));
  return i2.add(new z(e2, {}, { px: e2.fs(`xl`), weight: 800, color: `#ffffff` }, t2)), i2.c.setAngle(-5), r2;
}
function Kr(e2, t2) {
  let n2 = jn(e2, t2), r2 = N.legend?.pick, i2 = w[e2.id].legend;
  return [[...n2.open ? r2 === e2.id ? [`check-mark`, A(`ui.skill.legendStOn`)] : n2.charOpen ? r2 ? [`spell-book`, A(`ui.skill.legendStOther`, { name: P.skill(r2) })] : [`spell-book`, A(`ui.skill.legendStNone`)] : [`padlock`, A(`ui.skill.legendStLocked`, { realm: P.realm(We[e2.id]) })] : [`padlock`, A(`ui.skill.legendStClosed`, { level: P.level(18) })], true], [`hourglass`, n2.swapH ? A(`ui.skill.legendStWait`, { h: n2.swapH }) : A(`ui.skill.legendStSwap`, { h: Fe / 36e5 }), false], [v[n2.token]?.icon ?? `spell-book`, `${A(`ui.cos.hint.legend.${i2}`)} ${A(`ui.skill.legendStAlt`, { n: 2 })}`, false]];
}
var qr = { pic: 120, name: 23, tag: 16.5, key: 24, keyPx: 16, onBar: 14.5, tier: 17, bead: 12, beadGap: 4.5, lab: 16.7, val: 22, labW: 148, valW: 88, rowH: 32, small: 13.5, smallIc: 19, desc: 17.5, descLh: 1.3, head: 18.5, headIc: 24, opens: 14.5, coin: 27, chipIc: 33, chip: 15, chipAt: 14.5, trDesc: 13, lock: 19, gridLab: 15, gridVal: 16.5, note: 13, btMedal: 64, btName: 13.4, btLine: 10.9, labPad: 13, g: { tier: 8, bead: 10, stats: 12, small: 12, desc: 14, bt: 16, btRow: 6, tr: 12, chips: 8 } }, Jr = { ...qr, pic: 99, name: 20.3, tag: 15, key: 20, keyPx: 14, onBar: 13, tier: 15, bead: 11, lab: 15.2, val: 18.6, rowH: 25, small: 12.6, smallIc: 17, desc: 14.6, descLh: 1.25, head: 17.5, coin: 24, chipIc: 30, chip: 14.7, chipAt: 14, btMedal: 62, g: { tier: 7, bead: 8, stats: 10, small: 10, desc: 9, bt: 9, btRow: 3, tr: 8, chips: 5 } }, Yr = { pic: 58, name: 14.9, tag: 10.8, key: 15.5, keyPx: 11, onBar: 9.4, tier: 11.2, bead: 10.5, beadGap: 2.2, lab: 10.7, val: 11.5, labW: 120, valW: 44, rowH: 16.2, small: 9, smallIc: 12, desc: 12, descLh: 1.3, head: 12.8, headIc: 20, opens: 9.5, coin: 21, chipIc: 22, chip: 10.8, chipAt: 10.1, trDesc: 8.8, lock: 11.5, gridLab: 10, gridVal: 10.5, note: 8.5, btMedal: 52, btName: 11, btLine: 8.6, labPad: 18, g: { tier: 10, bead: 8, stats: 8, small: 0, desc: 8, bt: 12, btRow: 6, tr: 12, chips: 4 } }, Xr = H.up, Zr = class extends B {
  sk;
  lockN;
  pic = null;
  url = ``;
  tile = false;
  locked = false;
  constructor(e2, t2) {
    super(e2, { w: t2, h: t2, shrink: 0 }), this.sk = this.add(new on(e2, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, (e3, t3, n3, r2) => {
      let i2 = n3 * 0.13, a2 = (t4, n4, r3, i3, a3) => {
        e3.beginPath(), e3.roundRect(t4, n4, r3, i3, Math.max(0, a3));
      };
      e3.fillStyle = $t(0.25), a2(0, 3 * t3, n3, r2, i2), e3.fill(), e3.fillStyle = this.locked ? L.ink500 : L.navy700, a2(-2 * t3, -2 * t3, n3 + 4 * t3, r2 + 4 * t3, i2 + 2 * t3), e3.fill(), e3.fillStyle = `#ffffff`, a2(-0.5 * t3, -0.5 * t3, n3 + t3, r2 + t3, i2 + 0.5 * t3), e3.fill(), e3.save(), a2(1.5 * t3, 1.5 * t3, n3 - 3 * t3, r2 - 3 * t3, i2 - 1.5 * t3), e3.clip();
      let o2 = e3.createLinearGradient(0, 0, 0, r2);
      o2.addColorStop(0, `#ffffff`), o2.addColorStop(1, this.locked ? L.sky300 : L.sky200), e3.fillStyle = o2, e3.fillRect(0, 0, n3, r2);
      let s2 = this.pic, c2 = s2 && this.locked ? tn(s2, `saturate(0) brightness(1.05)`) : s2;
      if (c2 && this.tile) {
        let t4 = Math.max(n3 / c2.width, r2 / c2.height);
        e3.drawImage(c2, (n3 - c2.width * t4) / 2, (r2 - c2.height * t4) / 2, c2.width * t4, c2.height * t4);
      } else if (c2) {
        let t4 = n3 * 0.55;
        e3.drawImage(c2, (n3 - t4) / 2, (r2 - t4) / 2, t4, t4);
      }
      e3.restore();
    }, 6));
    let n2 = Math.round(t2 * 0.27);
    this.lockN = this.add(new R(e2, { abs: { r: -n2 * 0.2, y: -n2 * 0.2 }, w: n2, h: n2, dir: `row`, align: `center`, justify: `center` }, `skill-pic-lock`, { r: V.pill, fill: L.navy800, border: [1.5, `#ffffff`] })), this.lockN.add(new U(e2, Math.round(n2 * 0.62), `padlock`, `#ffffff`, true)), this.lockN.shown = false;
  }
  set(e2, t2) {
    let n2 = Ft.tile(e2), r2 = n2 ?? en(e2, L.ink900)?.url ?? ``;
    return this.locked = t2, this.lockN.shown = t2, r2 !== this.url && (this.url = r2, this.tile = !!n2, this.pic = r2 ? rn(r2) : null, !this.pic && r2 && Pt(r2).then((e3) => {
      this.url === r2 && this.c.active && (this.pic = e3, this.sk.update(`${r2}|1|${this.locked}`));
    })), this.sk.update(`${r2}|${!!this.pic}|${t2}`), this;
  }
};
function Qr(e2, t2, n2, r2) {
  let i2 = new R(e2, { w: t2, h: t2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `skill-key-badge`, { r: V.sm, fill: L.navy800 });
  return i2.add(new z(e2, {}, { px: n2, weight: 800, color: `#ffffff` }, r2)), i2;
}
function $r(e2, t2) {
  return new on(e2, { w: t2, h: t2 }, (e3, t3, n2) => {
    let r2 = n2 / 2;
    e3.strokeStyle = L.navy800, e3.lineWidth = 1.6 * t3, e3.lineCap = `round`, e3.beginPath(), e3.arc(r2, r2, n2 * 0.32, 0, Math.PI * 2), e3.stroke(), e3.beginPath();
    for (let [i2, a2, o2, s2] of [[r2, 0.5 * t3, r2, n2 * 0.3], [r2, n2 - 0.5 * t3, r2, n2 * 0.7], [0.5 * t3, r2, n2 * 0.3, r2], [n2 - 0.5 * t3, r2, n2 * 0.7, r2]]) e3.moveTo(i2, a2), e3.lineTo(o2, s2);
    e3.stroke();
  });
}
function ei(t2, n2, r2, i2) {
  let a2 = t2.root, o2 = i2 ? Yr : r2.bt?.slots ? Jr : qr, s2 = (e2) => Q(a2, e2), c2 = (e2) => Qn(a2, e2), l2 = (e2) => t2.add(new B(a2, { h: s2(e2) })), u2 = t2.add(new B(a2, { dir: `row`, align: `center`, gap: s2(i2 ? 12 : 14), pad: [0, i2 ? s2(34) : 0, 0, 0] }));
  u2.add(new Zr(a2, s2(o2.pic))).set(r2.icon, r2.locked);
  let d2 = u2.add(new B(a2, { dir: `col`, align: `stretch`, gap: s2(i2 ? 3 : 5), grow: 1, shrink: 1, w: 0 })), f2 = c2(o2.name), p2 = d2.add(new J(a2, {}, { px: f2, weight: 800, color: H.title }, r2.name, 1.15));
  if (!i2) {
    let e2 = (s2(350 - o2.pic - 14) - 3) * p2.k, t3 = p2.fontCtx().measureText(r2.name).width;
    t3 > e2 && (f2 = Math.max(f2 * 0.82, f2 * e2 / t3 - 0.5), d2.remove(p2), d2.add(new J(a2, {}, { px: f2, weight: 800, color: H.title }, r2.name, 1.15)));
  }
  if (d2.add(new J(a2, {}, { px: c2(o2.tag), weight: 500, color: H.body }, r2.tags.filter((e2) => e2[2] !== `success`).map((e2) => e2[0]).join(` · `))), r2.key || r2.onBar) {
    let e2 = d2.add(new B(a2, { dir: `row`, align: `center`, gap: s2(6) }));
    r2.key && e2.add(Qr(a2, s2(o2.key), c2(o2.keyPx), r2.key)), r2.onBar && e2.add(new z(a2, {}, { px: c2(o2.onBar), weight: 700, color: Xr }, `${i2 ? `•` : `·`} ${A(`ui.skill.onBar`)}`));
  }
  if (l2(o2.g.tier), r2.locked) {
    let e2 = t2.add(new B(a2, { dir: `row`, align: `center`, gap: s2(6) }));
    e2.add(new U(a2, s2(o2.lock), `padlock`, H.off, true)), e2.add(new z(a2, { shrink: 1 }, { px: c2(o2.lock), weight: 800, color: H.off }, r2.lvText)), r2.tierTip && e2.add(new _n(a2, {}, A(`ui.skill.tierTip`), r2.tierTip, s2(o2.coin)));
  } else {
    let e2 = t2.add(new Y(a2, {}, 0));
    e2.add(new z(a2, {}, { px: c2(o2.tier), weight: 800, color: H.title }, r2.lvText)), r2.capText && e2.add(new z(a2, {}, { px: c2(o2.tier), weight: 500, color: H.body }, r2.capText)), r2.tierTip && e2.onTap(() => {
    }, () => sn(e2.scene, ln(e2), A(`ui.skill.tierTip`), r2.tierTip.join(`
`))), l2(o2.g.bead), t2.add(new tr(a2, { h: s2(o2.bead) + 2 }, !i2, s2(o2.beadGap))).set(r2.cap, r2.lv, r2.soft);
  }
  r2.lg && (l2(10), ri(t2.add(new B(a2, { dir: `col`, align: `stretch`, gap: 8 })), n2, r2));
  let m2 = () => {
    l2(o2.g.desc), t2.add(new J(a2, {}, { px: c2(o2.desc), weight: 500, color: H.body }, r2.desc, o2.descLh));
  };
  if (r2.passive) {
    m2(), l2(8), t2.add(Ir(a2, n2, r2.passive.lv, r2.passive.next, void 0, L.sky700, true));
    return;
  }
  let h2 = r2.locked ? [] : r2.stats.filter((e2) => e2[2]), g2 = r2.stats.filter((e2) => !e2[2]);
  if ((r2.locked || i2) && m2(), r2.stats.length && (i2 || h2.length)) {
    l2(o2.g.stats);
    let e2 = i2 ? r2.stats : h2, n3 = t2.add(new B(a2, { dir: `col`, align: `stretch`, pad: [0, 0, 0, s2(o2.labPad)] }));
    for (let [t3, l3, u3] of e2) {
      let e3 = n3.add(new B(a2, { dir: `row`, align: `center`, minH: s2(o2.rowH) }));
      e3.add(new z(a2, { w: s2(o2.labW), shrink: 1 }, { px: c2(o2.lab), weight: i2 ? 500 : 700, color: i2 ? H.body : H.sub }, t3)), e3.add(new z(a2, { minW: s2(o2.valW), shrink: 0, pad: [0, s2(6), 0, 0] }, { px: c2(o2.val), weight: 800, color: H.title }, l3)), u3 && !r2.locked && e3.add(new z(a2, { shrink: 0 }, { px: c2(o2.val), weight: 800, color: t3 === A(`ui.skill.stat.mp`) ? H.body : Xr }, u3));
    }
    if (!i2 && g2.length) {
      l2(o2.g.small);
      let e3 = t2.add(new Y(a2, {}, s2(4), s2(4)));
      g2.forEach(([t3, n4], r3) => {
        let i3 = e3.add(new B(a2, { dir: `row`, align: `center`, gap: s2(4) }));
        r3 && i3.add(new z(a2, { pad: [0, s2(4), 0, 0] }, { px: c2(o2.small), weight: 700, color: H.sub }, `·`)), t3 === A(`ui.skill.stat.cd`) ? i3.add(new U(a2, s2(o2.smallIc), `hourglass`, L.navy800, true)) : t3 === A(`ui.skill.stat.area`) ? i3.add($r(a2, s2(o2.smallIc))) : t3 === A(`ui.skill.stat.range`) && i3.add(new z(a2, {}, { px: c2(o2.small + 3), weight: 800, color: H.sub }, `↔`)), i3.add(new z(a2, {}, { px: c2(o2.small), weight: 500, color: H.body }, t3)), i3.add(new z(a2, {}, { px: c2(o2.small), weight: 700, color: H.title }, n4));
      });
    }
  } else if (r2.stats.length) {
    l2(14);
    let e2 = Math.ceil(r2.stats.length / 2), n3 = t2.add(new B(a2, { dir: `row`, align: `start`, gap: s2(14) }));
    [r2.stats.slice(0, e2), r2.stats.slice(e2)].forEach((e3, t3) => {
      let r3 = n3.add(new B(a2, { dir: `col`, align: `stretch`, grow: t3 ? 1 : 1.2, basis0: true, w: 0 }));
      for (let [n4, i3] of e3) {
        let e4 = r3.add(new B(a2, { dir: `row`, align: `center`, minH: s2(27), gap: s2(6) }));
        e4.add(new J(a2, { w: s2(t3 ? 80 : 90), shrink: 0 }, { px: c2(o2.gridLab), weight: 500, color: H.body }, n4, 1.15)), e4.add(new z(a2, { shrink: 1 }, { px: c2(o2.gridVal), weight: 700, color: H.title }, i3));
      }
    });
  }
  if (r2.boosted && (l2(8), t2.add(new J(a2, {}, { px: c2(o2.note), weight: 500, color: H.sub }, A(`ui.skill.statNote`)))), !r2.locked && !i2 && m2(), r2.fx.length) {
    l2(8);
    let e2 = t2.add(new Y(a2, {}, 4, 4));
    for (let [t3, n3] of r2.fx) e2.add(new un(a2, {}, { text: t3, color: n3 }));
  }
  if (r2.look && (l2(6), t2.add(new J(a2, {}, { px: c2(o2.note), weight: 600, color: L.sky700 }, r2.look))), r2.ma) {
    l2(8);
    let e2 = t2.add(new W(a2, {}, { label: r2.ma.label, icon: `horned-helm`, bare: true }));
    e2.rows.add(new J(a2, { pad: [6, 0, 4, 0] }, { px: a2.fs(`xs`), weight: 500, color: H.title }, r2.ma.desc)), r2.ma.rows.length && e2.rows.add(new Dn(a2, { minH: 0 })).set(r2.ma.rows);
  }
  if (r2.bt) {
    let i3 = r2.bt;
    l2(o2.g.bt);
    let u3 = t2.add(new B(a2, { dir: `row`, align: `center`, gap: s2(8) }));
    if (u3.add(new U(a2, s2(o2.headIc), `spell-book`)), u3.add(new z(a2, { shrink: 0 }, { px: c2(o2.head), weight: 800, color: H.title }, i3.label)), i3.slots ? u3.add(new R(a2, { h: 1, grow: 1, w: 0 }, `skill-bt-rule`, { r: 0, fill: L.sky300 })) : u3.add(new B(a2, { grow: 1 })), i3.slots || u3.add(new z(a2, { shrink: 1 }, { px: c2(o2.opens), weight: 500, color: H.body }, i3.opens)), u3.add(new _n(a2, {}, i3.tip, [i3.tipBody], s2(o2.coin))), i3.slots) {
      l2(o2.g.btRow);
      let r3 = t2.add(new B(a2, { dir: `row`, align: `start` }));
      i3.forms.forEach(([t3, l3], u4) => {
        let d3 = i3.cur === u4, f3 = r3.add(new B(a2, { dir: `col`, align: `center`, gap: s2(2), grow: 1, basis0: true, w: 0 }));
        f3.add(new gn(a2, {}, { size: s2(o2.btMedal), icon: Vr[u4 % 2 ? 1 : 0][i3.kind], ring: `blue`, sel: d3, lock: !d3 && i3.full })), f3.add(new z(a2, {}, { px: c2(o2.btName), weight: 800, color: d3 ? L.gold800 : H.title }, t3)), f3.add(new J(a2, {}, { px: c2(o2.btLine), weight: 500, color: H.sub, align: `center` }, l3)), f3.onTap(() => {
          d3 ? I(`bienThuc`, { id: n2.id, v: -1 }) : i3.full ? e(A(`ui.skill.btFull`)) : I(`bienThuc`, { id: n2.id, v: u4 });
        });
      });
    }
  }
  if (r2.traits.length) {
    l2(o2.g.tr);
    let e2 = t2.add(new B(a2, { dir: `row`, align: `center`, gap: s2(10) }));
    if (e2.add(ti(a2, s2(i2 ? 12 : 16))), e2.add(new z(a2, {}, { px: c2(o2.head), weight: 800, color: H.title }, A(`ui.skill.traits`))), l2(o2.g.chips), i2) for (let e3 of r2.traits) {
      let n3 = t2.add(new B(a2, { dir: `row`, align: `start`, gap: s2(10), pad: [s2(4), 0, s2(4), s2(6)] }));
      n3.add(ni(a2, e3.id, e3.name, s2(o2.chipIc)));
      let r3 = n3.add(new B(a2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 })), i3 = r3.add(new B(a2, { dir: `row`, align: `center` }));
      i3.add(new z(a2, { grow: 1, shrink: 1 }, { px: c2(o2.chip + 1), weight: 800, color: H.title }, e3.name)), e3.open && i3.add(new U(a2, s2(10), `check-mark`)), i3.add(new z(a2, {}, { px: c2(o2.chipAt), weight: 800, color: H.title }, e3.at)), r3.add(new J(a2, {}, { px: c2(o2.trDesc), weight: 500, color: H.body }, e3.desc, 1.35));
    }
    else {
      let e3 = t2.add(new B(a2, { dir: `row`, align: `center`, pad: [0, 0, 0, s2(20)] }));
      for (let t3 of r2.traits) {
        let n3 = e3.add(new B(a2, { dir: `row`, align: `center`, gap: s2(8), grow: 1, basis0: true, w: 0 }));
        n3.add(ni(a2, t3.id, t3.name, s2(o2.chipIc))), n3.add(new z(a2, { shrink: 1 }, { px: c2(o2.chip), weight: 800, color: H.title }, t3.name)), n3.add(new z(a2, { shrink: 0 }, { px: c2(o2.chipAt), weight: t3.open ? 700 : 500, color: t3.open ? Xr : H.body }, `· ${t3.at}`));
        let r3 = () => sn(n3.scene, ln(n3), t3.name, t3.desc);
        n3.onTap(r3, r3);
      }
    }
  }
}
function ti(e2, t2) {
  return new on(e2, { w: t2, h: t2 }, (e3, t3, n2, r2) => {
    let i2 = e3.createLinearGradient(0, 0, 0, r2);
    i2.addColorStop(0, `#5a9cf2`), i2.addColorStop(1, L.blue500), e3.fillStyle = i2, e3.beginPath(), e3.moveTo(n2 / 2, 0), e3.lineTo(n2, r2 / 2), e3.lineTo(n2 / 2, r2), e3.lineTo(0, r2 / 2), e3.closePath(), e3.fill();
  });
}
function ni(e2, t2, n2, r2) {
  return Tt(`icon/trait-${t2}`) ? new U(e2, r2, `trait-${t2}`) : Gr(e2, n2.slice(0, 1), dr[t2]);
}
function ri(e2, t2, n2) {
  let r2 = e2.root, i2 = n2.lg, a2 = e2.add(new W(r2, {}, { label: A(`ui.skill.legendHow`), bare: true }));
  for (let [e3, t3, n3] of i2.how) {
    let i3 = a2.rows.add(new B(r2, { dir: `row`, align: `start`, gap: 8, pad: [4, 0] }));
    i3.add(new U(r2, 22, e3)), i3.add(new J(r2, { grow: 1, shrink: 1, w: 0 }, { px: r2.fs(`sm`), weight: n3 ? 700 : 500, color: n3 ? H.title : H.body }, t3));
  }
  let o2 = e2.add(new B(r2, { dir: `row`, align: `center`, gap: 10 }));
  o2.add(new cn(r2, { w: 100, h: 132 }, wt(i2.art), { focus: [0.5, 0.18], r: V.md, saturate: i2.owned ? 1 : 0.45 }));
  let s2 = o2.add(new B(r2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1, w: 0, pad: [8, 10, 8, 0] }));
  if (s2.add(new z(r2, {}, { px: r2.fs(`sm`), weight: 700, color: H.title }, A(`ui.skill.legendSkinShort`))), s2.add(new J(r2, {}, { px: r2.fs(`xs`), weight: 500, color: H.body }, i2.line)), i2.buff) {
    let e3 = s2.add(new Y(r2, {}, 0));
    e3.add(new z(r2, {}, { px: r2.fs(`xs`), weight: 700, color: H.up }, i2.buff[0])), e3.add(new z(r2, {}, { px: r2.fs(`xs`), weight: 800, color: H.up }, i2.buff[1]));
  }
  i2.preview && s2.add(new B(r2, { dir: `row` })).add(new G(r2, {}, { size: M.row, variant: `line`, icon: `magnifying-glass`, text: A(`ui.skill.legendPreview`) }, () => Bt(t2.id)));
}
var ii = class extends B {
  tail;
  pic;
  body;
  sig = ``;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, gap: Q(e2, 10), grow: 1, shrink: 1 }), this.pic = this.add(new Zr(e2, Q(e2, 62))), this.pic.onTap(t2), this.body = this.add(new B(e2, { dir: `col`, align: `stretch`, gap: Q(e2, 2), grow: 1, shrink: 1, w: 0 })), this.body.onTap(t2), this.tail = this.add(new B(e2, { dir: `col`, align: `center`, justify: `center`, shrink: 0 }));
  }
  show(e2, t2) {
    let n2 = zr(e2, t2), r2 = Ot.w <= 360, i2 = JSON.stringify([n2.icon, n2.name, n2.lvText, n2.locked, n2.cap, n2.lv, n2.stats, r2]);
    if (i2 === this.sig) return;
    this.sig = i2;
    let a2 = this.root, o2 = (e3) => Qn(a2, e3), s2 = (e3) => Q(a2, e3), c2 = this.body;
    if (this.pic.set(n2.icon, n2.locked), c2.clear(), c2.add(new J(a2, {}, { px: o2(n2.locked ? 13.1 : 13.7), weight: 800, color: H.title }, n2.name, 1.2)), n2.locked) {
      let e3 = c2.add(new B(a2, { dir: `row`, align: `center`, gap: s2(4) }));
      e3.add(new U(a2, s2(11), `padlock`, H.off, true)), e3.add(new J(a2, { grow: 1, shrink: 1, w: 0 }, { px: o2(9.9), weight: 800, color: H.off }, n2.lvText, 1.2));
    } else c2.add(new z(a2, {}, { px: o2(11.5), weight: 800, color: H.title }, n2.lvText)), r2 || c2.add(new B(a2, { dir: `row` })).add(new tr(a2, { h: s2(11) + 2 }, false, s2(2))).set(n2.cap, n2.lv, n2.soft);
    if (r2) {
      c2.add(new J(a2, {}, { px: o2(11), weight: 700, color: H.link }, `${A(`ui.pmenu.view`)} ›`, 1.2));
      return;
    }
    let l2 = !n2.locked && n2.stats.find((e3) => e3[2]), u2 = c2.add(new B(a2, { dir: `row`, align: `center`, gap: s2(4) }));
    if (l2) u2.add(new z(a2, {}, { px: o2(11.1), weight: 700, color: H.sub }, l2[0])), u2.add(new z(a2, {}, { px: o2(12.5), weight: 800, color: H.sub }, l2[1])), u2.add(new z(a2, {}, { px: o2(12.9), weight: 800, color: l2[0] === A(`ui.skill.stat.mp`) ? H.body : Xr }, l2[2]));
    else {
      let e3 = new Set([`ui.skill.stat.mp`, `ui.skill.stat.cd`, `ui.skill.stat.cast`, `ui.skill.stat.buffTime`].map((e4) => A(e4))), t3 = n2.stats.filter(([t4]) => !e3.has(t4));
      u2.add(new z(a2, { shrink: 1 }, { px: o2(10.2), weight: 700, color: H.title }, (t3.length ? t3 : n2.stats).slice(0, 2).map(([e4, t4]) => `${e4} ${t4}`).join(` · `)));
    }
    u2.shown = n2.stats.length > 0;
  }
};
export { zn as A, Vn as C, Wn as D, Jn as E, Rn as O, Ln as S, Fn as T, Yn as _, Ir as a, In as b, tr as c, cr as d, er as f, Qn as g, Q as h, Fr as i, Bn as j, qn as k, sr as l, nr as m, Rr as n, Pr as o, $n as p, ii as r, Mr as s, Nr as t, ar as u, Kn as v, Hn as w, Gn as x, Un as y };
