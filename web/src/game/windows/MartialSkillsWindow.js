// Thiên Kiếp Lục — src/game/windows/MartialSkillsWindow.js
import { r as e } from "../core/rolldownRuntime.js";
import { $ as t, U as n } from "../core/client.js";
import { mt as r, tn as i, wt as a } from "../data/nguyenThan.js";
import { Bh as o, El as s, Fh as c, Ph as l, sn as u } from "../data/maps.js";
import { R as d, z as f } from "../data/contentRef.js";
import { Er as p, Ja as m, Ji as h, Qa as g, Qi as _, Xa as v, Xi as y, Yi as b, _a as x, ao as S, eo as C, ga as w, ha as ee, ia as T, io as te, ma as E, no as ne, oa as re, oo as ie, pa as D, qi as O, ro as k, to as ae, ua as oe, ya as se } from "../data/activityDrops.js";
import { d as ce, v as A } from "../network/track.js";
import { n as le, o as ue } from "../data/artIndex.js";
import { _ as j, d as de, r as fe, s as pe, v as M, y as me } from "../core/i18nTranslator.js";
import { c as he, l as ge, r as N } from "../core/gameSessionStore.js";
import { c as _e } from "../core/responsiveUiScaler.js";
import { h as ve, n as ye } from "../engine/tex.js";
import { t as be } from "../core/art.v2.js";
import { d as xe, f as Se } from "../core/windowManagerStore.js";
import { t as P } from "../data/vietnameseDisplayNames.js";
import { a as Ce, n as we } from "../data/shared.js";
import { Aa as Te, Ba as Ee, Ca as De, Da as Oe, Ea as ke, Fa as Ae, Ha as je, Ia as Me, La as Ne, Ma as Pe, Na as Fe, Oa as Ie, Pa as Le, Ra as Re, Ta as ze, Va as Be, ja as Ve, ka as He, o as F, po as Ue, qo as We, wa as Ge, za as Ke } from "../network/net.js";
import { n as qe } from "../engine/motion.js";
import { h as Je } from "../hud/PartyAndTargetFramesHud.js";
import { _ as Ye, l as Xe, m as Ze, v as Qe } from "../ui/copy.js";
import "../core/assets.js";
import { t as $e } from "../engine/phaser.js";
import { $ as et, M as tt, Q as I, X as nt, a as L, c as rt, ct as it, dt as R, i as z, n as B, r as V, rt as H, tt as U, ut as at } from "../ui/canvasFlexLayoutNode.js";
import { o as ot, r as W, s as st } from "../ui/parts.js";
import { I as ct } from "../ui/layout.js";
import { A as lt, M as ut, P as dt, S as G, _ as ft, c as pt, g as mt, k as ht, m as gt, n as _t, r as vt, t as yt, u as bt, v as xt } from "../ui/pop.js";
import { a as K, r as St } from "../ui/scroll.js";
import { M as Ct, _ as wt, b as Tt, c as Et, d as Dt, f as Ot, g as kt, i as At, n as jt, o as Mt, t as q } from "../ui/canvasButtonsAndInputs.js";
import { $ as Nt, F as Pt, H as Ft, K as It, U as Lt, Vt as Rt, jt as zt, k as Bt, kt as Vt, o as Ht, vt as Ut, yt as J, zt as Wt } from "../ui/window.js";
import { gi as Gt, li as Kt, ui as qt, yi as Jt } from "../data/itemsAndEquipmentCatalog.js";
import { n as Yt } from "../core/art.js";
import { i as Xt, r as Zt } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as Qt } from "../ui/pct.js";
import { i as $t } from "../ui/mauPick.js";
import { i as en, n as tn, r as nn } from "../ui/actionGuide.js";
import { t as rn } from "../ui/beckon.js";
import { A as an, C as on, N as sn, j as cn, k as ln } from "../data/cultivationFormulasCatalog.js";
import { i as un, n as dn, o as fn, r as pn, t as mn } from "../data/sectMartialSkillsCatalog.js";
import { n as hn } from "../ui/claims.js";
import { t as gn } from "./CharacterEquipmentWindow.js";
import { b as _n, c as vn } from "../core/kd.js";
import { A as yn, C as bn, D as xn, E as Sn, O as Cn, S as wn, T as Tn, _ as En, a as Dn, b as On, c as kn, d as An, f as jn, g as Y, h as X, i as Mn, j as Nn, k as Pn, l as Fn, m as In, n as Ln, o as Rn, p as zn, r as Bn, s as Vn, u as Hn, v as Un, w as Wn, x as Gn, y as Kn } from "../core/info.js";
import { t as qn } from "../ui/nameBreak.js";
var Jn = e($e(), 1), Yn = class extends ut {
  src;
  at = -1;
  two = false;
  constructor(e2, t2, n2, r2) {
    super(e2, {}, t2, n2, 0, r2), this.src = r2;
  }
  set value(e2) {
    e2 !== this.src && (this.src = e2, this.at = -1, this.text = e2);
  }
  wrapTo(e2) {
    if (e2 === this.at) return;
    this.at = e2;
    let t2 = this.fontCtx(), n2 = e2 * this.k, r2 = [], i2 = [];
    for (let e3 of this.src.split(/\s+/).filter(Boolean)) (e3.includes(`-`) && t2.measureText(e3).width > n2 + 0.1 ? e3.replace(/-/g, `-
`).split(`
`) : [e3]).forEach((e4, t3) => i2.push([t3 ? `` : ` `, e4]));
    for (let [e3, a3] of i2) {
      let i3 = r2.length ? r2[r2.length - 1] : null;
      i3 !== null && t2.measureText(`${i3}${e3}${a3}`).width <= n2 + 0.1 ? r2[r2.length - 1] = `${i3}${e3}${a3}` : r2.push(a3);
    }
    let a2 = r2.length, o2 = r2[a2 - 1], s2 = r2[a2 - 2];
    if (a2 >= 2 && o2 && s2 && !o2.includes(` `) && s2.includes(` `)) {
      let e3 = s2.lastIndexOf(` `), i3 = `${s2.slice(e3 + 1)} ${o2}`;
      t2.measureText(i3).width <= n2 + 0.1 && (r2[a2 - 2] = s2.slice(0, e3), r2[a2 - 1] = i3);
    }
    if (this.two && a2 === 1) {
      let e3 = r2[0].split(` `), n3 = (e4) => t2.measureText(e4.join(` `)).width, i3 = 0, a3 = 1 / 0;
      for (let t3 = 1; t3 < e3.length; t3++) {
        let r3 = Math.max(n3(e3.slice(0, t3)), n3(e3.slice(t3)));
        r3 < a3 && (a3 = r3, i3 = t3);
      }
      i3 && r2.splice(0, 1, e3.slice(0, i3).join(` `), e3.slice(i3).join(` `));
    }
    this.text = r2.join(`
`);
  }
}, Xn = () => !M.short && M.dev !== `tablet`, Zn = (e2, t2, n2) => Y(e2, M.narrow ? n2 : t2), Qn = class extends V {
  medal;
  name;
  un;
  s;
  inline;
  halo = null;
  haloTw = null;
  constructor(e2, t2, n2, r2 = false) {
    super(e2, { dir: r2 ? `row` : `col`, align: `center`, justify: `center`, gap: r2 ? 8 : 2, pad: r2 ? [0, 2, 8, 2] : [0, 2] }), this.inline = r2, this.s = t2, Ie(t2) && (this.halo = this.add(hn(e2, 10, I.gold400)), this.halo.shown = false), this.medal = this.add(new pn(e2, {}, t2.type === `ultimate`, Xn() && !M.narrow ? { size: X(e2, t2.type === `ultimate` ? 64 : 58) } : {})), r2 || this.add(new V(e2, { h: 6 }));
    let i2 = r2 ? this.add(new V(e2, { dir: `col`, align: `center`, gap: 2, shrink: 1 })) : this, a2 = Xn() ? Zn(e2, 13, 7.8) : e2.fs(`xs`);
    this.name = i2.add(new Yn(e2, { px: a2, weight: 700, color: U.title, align: `center` }, 1.15, P.skill(t2.id))), this.name.two = Xn() && M.narrow, this.un = i2.add(new Yn(e2, { px: a2, weight: 700, color: U.down, align: `center` }, 1.45, ``)), this.c.once(Jn.GameObjects.Events.DESTROY, () => this.haloTw?.remove()), this.medal.onTap(() => n2(this), M.narrow ? void 0 : () => {
      let e3 = Zt(t2.id);
      e3 && mt(this.scene, K(this.medal), e3);
    }), this.medal.sound = false, this.medal.dragData = () => Fe(t2) > 0 && l(t2) ? `skill:${t2.id}` : ``;
  }
  wrap(e2) {
    let t2 = Math.max(20, e2 - 4 - (this.inline ? this.medal.size + 8 : 0));
    this.name.wrapTo(t2), this.un.wrapTo(t2);
  }
  glow(e2) {
    let t2 = this.halo;
    t2 && t2.shown !== e2 && (t2.shown = e2, this.haloTw?.remove(), this.haloTw = null, t2.c.setAlpha(1), e2 && !qe() && (this.haloTw = this.scene.tweens.add({ targets: t2.c, alpha: 0.2, duration: 700, yoyo: true, repeat: -1, ease: `Sine.easeInOut` })));
  }
  arrange(e2, t2, n2, r2) {
    if (this.halo) {
      let e3 = this.medal.size, t3 = Math.round(e3 * 1.35);
      this.halo.lay.w !== t3 + 20 && (this.halo.lay.w = this.halo.lay.h = t3 + 20, this.halo.update(`${t3}`)), this.halo.lay.abs = { x: (n2 - t3) / 2 - 10, y: (e3 - t3) / 2 - 10 };
    }
    super.arrange(e2, t2, n2, r2);
  }
}, $n = class extends V {
  cells = [];
  links = [];
  at = 0;
  cols;
  more;
  moreT;
  moreTip = ``;
  constructor(e2, t2, n2) {
    super(e2, { pad: [6, 0, 2, 0] }), this.cols = M.dev === `phone` ? 4 : Math.max(1, t2), this.more = new V(e2, { dir: `col`, align: `center`, justify: `center`, pad: [0, 2], minH: Ct(e2, 28, 32) }), this.moreT = this.more.add(new Yn(e2, { px: n2, weight: 700, color: U.sub, align: `center` }, 1.15, ``)), this.more.onTap(() => {
      A.sfx(`click`, { gain: 0.4 }), ft(this.scene, K(this.more), j(`ui.r3vc.moreTitle`), this.moreTip);
    });
  }
  setMore(e2, t2) {
    let n2 = e2.length > 0;
    n2 && !this.more.parent && this.add(this.more), this.more.shown = n2, n2 && (this.moreT.value = j(`ui.r3vc.moreSkills`, { n: e2.length }), this.moreTip = e2.map((e3) => `${P.skill(e3.id)} — ${t2(e3)}`).join(`
`));
  }
  slots() {
    return [...this.cells.filter((e2) => e2.shown), ...this.more.parent && this.more.shown ? [this.more] : []];
  }
  set span(e2) {
    this.cols = Math.max(1, e2);
  }
  addCell(e2) {
    let t2 = this.cells.length;
    if (t2) {
      let e3 = { on: false }, n2 = new G(this.root, { abs: { x: 0, y: 0 }, h: 4 }, (t3, n3, r2, i2) => {
        if (e3.on) {
          t3.save(), t3.shadowColor = `rgba(255, 196, 60, 0.55)`, t3.shadowBlur = 12 * n3;
          let e4 = t3.createLinearGradient(0, 0, 0, i2);
          e4.addColorStop(0, I.gold200), e4.addColorStop(1, I.gold500), t3.fillStyle = e4, t3.beginPath(), t3.roundRect(0, 0, r2, i2, 4 * n3), t3.fill(), t3.restore();
        } else {
          t3.fillStyle = I.sky400;
          for (let e4 = 0; e4 < r2; e4 += 11 * n3) t3.beginPath(), t3.roundRect(e4, 0, Math.min(7 * n3, r2 - e4), i2, Math.min(4 * n3, i2 / 2)), t3.fill();
        }
      }, 14);
      n2.lit = e3, this.links[t2] = this.add(n2);
    }
    this.cells.push(this.add(e2));
  }
  lit(e2, t2) {
    let n2 = this.links[e2];
    n2 && n2.lit.on !== t2 && (n2.lit.on = t2, n2.update(String(t2)));
  }
  intrinsic() {
    for (let e3 of this.kids) e3.shown && e3.measure();
    let e2 = this.slots(), t2 = Math.ceil(e2.length / this.cols), n2 = 0;
    for (let r2 = 0; r2 < t2; r2++) n2 += Math.max(0, ...e2.slice(r2 * this.cols, (r2 + 1) * this.cols).map((e3) => e3.mh));
    return [0, n2 + 8 * Math.max(0, t2 - 1) + 8];
  }
  arrange(e2, t2, n2, r2) {
    this.x = e2, this.y = t2, this.w = n2, this.h = r2;
    let i2 = this.k;
    this.c.setPosition(Math.round(e2 * i2), Math.round(t2 * i2));
    let a2 = n2 / this.cols;
    if (Math.abs(a2 - this.at) > 0.5) {
      this.at = a2;
      for (let e3 of this.cells) e3.wrap(a2);
      this.moreT.wrapTo(Math.max(20, a2 - 4)), Jt(this);
    }
    let o2 = 6, s2 = 0, c2 = /* @__PURE__ */ new Set(), l2 = this.cells[0]?.medal.size ?? 0;
    this.slots().forEach((e3, t3) => {
      let n3 = t3 % this.cols;
      t3 && !n3 && (o2 += s2 + 8, s2 = 0), e3.arrange(n3 * a2, o2, a2, e3 instanceof Qn ? e3.mh : Math.max(e3.mh, l2)), s2 = Math.max(s2, e3.mh);
      let r3 = e3 instanceof Qn && n3 ? this.links[this.cells.indexOf(e3)] : void 0;
      if (r3) {
        c2.add(r3);
        let e4 = l2, t4 = a2 - e4 + 8;
        r3.lay.w = t4, r3.measure(), r3.arrange(n3 * a2 - t4 / 2 + 0, o2 + e4 / 2 - 2, t4, 4);
      }
    });
    for (let e3 of this.links) e3 && (e3.shown = c2.has(e3));
    this.paint();
  }
}, er = class extends V {
  nodes;
  type;
  constructor(e2, t2, n2, r2) {
    let i2 = n2 || M.dev === `phone`, a2 = t2.type === `ultimate` || t2.type === `legend`, o2 = Xn() && !M.narrow;
    super(e2, i2 ? { dir: `col`, align: `stretch`, justify: `center`, gap: 2, pad: o2 ? [6, 2, 4, 2] : [6, 8, 4, 8] } : { dir: `row`, align: `center`, gap: 6, pad: o2 ? [4, 8, 4, 0] : [4, 8, 4, 4] }), this.type = t2.type;
    let s2 = o2 ? X(e2, 82) : 74, c2 = this.add(new ut(e2, i2 ? {} : { w: s2 }, { px: Xn() ? Zn(e2, 16.7, 10.4) : e2.fs(M.short ? `xs` : i2 ? `sm` : `lg`), weight: 700, color: a2 ? I.gold700 : U.title, align: i2 ? `left` : `center` }, 1.1, 0, Be(t2.type)));
    i2 || (M.short && dt(c2, c2.fontPx, s2, 0.6), c2.setWrap(s2)), this.nodes = this.add(new $n(e2, t2.skills.length, Xn() ? Zn(e2, 13, 7.8) : e2.fs(`xs`))), i2 || (this.nodes.lay.grow = 1);
    for (let n3 of t2.skills) this.nodes.addCell(new Qn(e2, n3, r2, M.short && t2.type === `basic`));
  }
}, tr = class extends V {
  tracks = [];
  pill = null;
  ptsL = null;
  spentL = null;
  resetBox;
  reset = null;
  resetText = `\0`;
  resetP = new Je();
  prevLv = null;
  gift = null;
  constructor(e2, t2, n2, r2, i2 = false, a2 = () => false) {
    let o2 = M.dev !== `phone`;
    super(e2, { dir: `col`, align: `stretch`, gap: M.short ? 2 : 6, pad: M.short ? [2, 12, 0, 12] : Xn() && !M.narrow ? [10, 0, 8, 0] : [10, 12, 8, 12], ...i2 ? { grow: 1 } : {} });
    let s2 = (e3) => n2(e3.s, e3.medal), c2 = new V(e2, { dir: `row`, align: `center`, gap: 8 }), l2 = Xn(), u2 = !M.narrow, d2 = (t3) => X(e2, t3), f2 = () => new Lt(e2, {}, j(`ui.skill.tabTree`), [[`sparkles`, j(`ui.skill.capHint`)], [`spell-book`, j(`ui.skill.pointsHow`)], ...M.touch ? [] : [[`crossed-swords`, j(`ui.skill.dragHint`)]]], ...l2 ? [d2(u2 ? 28 : 16)] : []);
    if (l2) {
      c2.lay.gap = 0;
      let t3 = (t4) => c2.add(new V(e2, { w: d2(t4), shrink: 0 }));
      c2.add(new W(e2, d2(u2 ? 26 : 15), `sparkles`)), t3(u2 ? 8 : 3), c2.add(new B(e2, { shrink: 1 }, { px: Zn(e2, 16, 8.9), weight: 700, color: I.gold800 }, j(`ui.skill.freePoints`).replace(/:\s*$/, ``))), t3(u2 ? 8 : 7), this.ptsL = c2.add(new B(e2, {}, { px: Zn(e2, 17, 9.4), weight: 800, color: U.value })), u2 ? (t3(14), c2.add(new B(e2, {}, { px: Zn(e2, 16, 9.4), weight: 700, color: U.sub }, `·`)), t3(11)) : t3(13), this.spentL = c2.add(new B(e2, {}, { px: Zn(e2, 16, 9.4), weight: 700, color: U.sub })), t3(u2 ? 20 : 14), c2.add(f2()), c2.add(new V(e2, u2 ? { w: d2(29), shrink: 0 } : { grow: 1 }));
    } else this.pill = c2.add(new Rt(e2, {}, { label: j(`ui.skill.freePoints`).replace(/:\s*$/, ``), n: 0, big: true }));
    this.pill && !M.narrow && (this.pill.tail.add(new z(e2, { w: 1.5, h: 14, pad: 0 }, `skill-sep`, { r: H.sm, fill: `rgba(196, 133, 18, 0.45)` })).lay.minW = 1.5, this.spentL = this.pill.tail.add(new B(e2, { pad: [0, 0, 0, 2] }, { px: e2.fs(`sm`), weight: 700, color: U.sub }))), l2 || (c2.add(f2()), c2.add(new V(e2, { grow: 1 }))), this.resetBox = c2.add(new V(e2, { dir: `row` })), this.c.once(Jn.GameObjects.Events.DESTROY, () => this.resetP.done());
    for (let n3 of t2) n3.skills.length && this.tracks.push(new er(e2, n3, o2 && (n3.type === `ultimate` || n3.type === `legend`), s2));
    let p2 = (e3) => this.tracks.find((t3) => t3.type === e3);
    for (let e3 of [`basic`, `active`]) for (let t3 of p2(e3)?.nodes.cells ?? []) nn(t3.medal, e3 === `basic` ? `skillPick` : `questSkillPick`, () => a2(t3.s));
    this.add(new ln(e2, { icon: `spell-book`, what: cn(`linhNgo`), total: an(`linhNgo`), sys: `linhNgo` })), In.clear();
    let m2 = () => this.add(In.strip(e2));
    if (o2 && l2) {
      this.add(c2), c2.lay.justify = `center`, c2.lay.pad = [0, 8, 0, X(e2, 82) + 6], m2();
      let t3 = p2(`basic`);
      t3 && (this.add(t3), t3.nodes.span = Math.max(1, Math.round((p2(`active`)?.nodes.cells.length ?? 2) / 2)));
    } else if (o2) {
      let t3 = this.add(new V(e2, { dir: `row`, align: `center`, gap: 16 })), n3 = p2(`basic`);
      n3 && (t3.add(n3), n3.lay.w = 0, n3.lay.grow = 1), t3.add(c2), c2.lay.shrink = 0, m2();
    }
    if (o2) {
      let t3 = p2(`active`);
      t3 && (this.add(t3), i2 && (t3.lay.grow = 1));
      let n3 = this.add(new V(e2, { dir: `row`, align: `stretch`, gap: 8, ...i2 ? { grow: 1 } : {} }));
      for (let [e3, t4] of [[`ultimate`, 1], [`legend`, 2]]) {
        let r3 = p2(e3);
        r3 && (n3.add(r3), r3.lay.w = 0, r3.lay.grow = t4);
      }
    } else {
      this.add(c2), m2();
      for (let e3 of this.tracks) this.add(e3);
    }
    let h2 = this.add(new V(e2, { dir: `row`, justify: `center`, align: `center`, minH: Ct(e2, 28, 32) }));
    h2.add(new B(e2, {}, { px: l2 ? Zn(e2, 15, 8.7) : e2.fs(`xs`), weight: 700, color: U.warn }, j(`ui.skill.passiveMoved`))), h2.onTap(r2);
  }
  sync(e2, t2) {
    let r2 = Oe(), i2 = Ke(), a2 = Ne(), o2 = new Map(On().flatMap((e3, t3) => e3?.t === `skill` ? [[e3.id, Nn(t3)]] : []));
    this.pill && (this.pill.n = r2), this.ptsL && (this.ptsL.text = de(r2), this.ptsL.style({ color: r2 > 0 ? U.value : U.sub })), this.spentL && (this.spentL.text = j(`ui.skill.spent`, { n: i2 }));
    let s2 = `${j(`ui.skill.reset`)}${a2 ? ` ×${a2}` : ``}`;
    s2 !== this.resetText && n(() => {
      this.resetText = s2, this.resetBox.clear();
      let e3 = this.root, t3 = Xn() ? { px: Zn(e3, 15.4, 8.6), iconSize: zn(e3, M.narrow ? 14 : 24) } : {};
      this.reset = this.resetBox.add(new At(e3, Xn() ? { h: X(e3, M.narrow ? 19 : 31) } : {}, { size: M.row, icon: `tay-kinh-dan`, variant: `line`, text: s2, confirm: j(`ui.skill.resetConfirm`), ...t3 }, () => Re(this.resetP)));
    }), this.reset.set({ disabled: !a2 || !i2, busy: this.resetP.on, reason: a2 ? i2 ? j(`ui.skill.resetTip`, { n: a2 }) : j(`ui.skill.resetNoSpent`) : j(`ui.skill.resetNone`) });
    let c2 = Ce(N), l2 = (e3) => Ie(e3) ? He(e3)[1] !== `lock` : !Pe(e3), u2 = (e3) => Ie(e3) && c2 >= 18 ? He(e3)[0] : j(`ui.skill.locked`, { level: je(e3) });
    for (let t3 of this.tracks) {
      let n2 = t3.nodes.cells, r3 = n2.find((t4) => t4.s.id === e2), i3 = (e3) => Ie(e3) ? c2 < 18 ? 0 : f[e3.id] ?? 0 : e3.unlock, a3 = new Set(Ue(n2, r3, (e3) => l2(e3.s), (e3) => i3(e3.s)));
      for (let e3 of n2) e3.shown = a3.has(e3);
      t3.nodes.setMore(n2.filter((e3) => !a3.has(e3)).map((e3) => e3.s), u2);
    }
    this.gift = null;
    for (let n2 of this.tracks) n2.nodes.cells.forEach((r3, i3) => {
      let a3 = r3.s, s3 = Fe(a3), c3 = Pe(a3), l3 = Ge(a3);
      r3.medal.set({ s: a3, lv: s3, cap: ze(a3), max: Le(a3), locked: c3 && !l3, ready: l3, key: o2.get(a3.id) ?? null, selected: t2 && e2 === a3.id }), r3.name.style({ color: c3 && !l3 ? Xn() ? U.body : U.sub : U.title });
      let [d2, f2] = Ie(a3) ? He(a3) : [c3 ? u2(a3) : ``, `lock`], p2 = Ie(a3) && f2 === `lock` ? u2(a3) : d2;
      r3.un.value = p2, r3.un.shown = !!p2;
      let m2 = Ie(a3) && f2 === `swap` && l3;
      r3.un.style({ color: f2 === `on` ? U.up : f2 === `swap` ? m2 ? I.gold700 : I.sky700 : U.sub }), r3.glow(m2), m2 && (this.gift ??= n2), n2.nodes.lit(i3, s3 > 0);
    });
  }
  levelUp(e2) {
    let t2 = Ve(e2), n2 = Te(this.prevLv, t2);
    if (this.prevLv = t2, !n2) return null;
    let r2 = this.tracks.flatMap((e3) => e3.nodes.cells).find((e3) => e3.s.id === n2);
    return r2 && (r2.medal.bump(), nr(r2, i[r2.s.element]?.color ?? I.gold300)), A.sfx(`root-up`, { gain: 0.6 }), n2;
  }
};
function nr(e2, t2) {
  if (qe()) return;
  let n2 = e2.medal.size, r2 = e2.root, i2 = e2.add(new G(r2, { abs: { x: (e2.w - n2) / 2, y: 0 }, w: n2, h: n2 }, (e3, n3, r3) => {
    e3.strokeStyle = t2, e3.lineWidth = 2 * n3, e3.beginPath(), e3.arc(r3 / 2, r3 / 2, r3 / 2 - n3, 0, Math.PI * 2), e3.stroke();
  }, 2)), a2 = { f: 0 }, o2 = e2.k, s2 = () => {
    let t3 = 0.4 + 2.2 * a2.f;
    i2.c.setScale(t3).setAlpha(0.9 * (1 - a2.f)), i2.c.setPosition(Math.round(((e2.w - n2) / 2 + n2 * (1 - t3) / 2) * o2), Math.round(n2 * (1 - t3) / 2 * o2));
  };
  e2.scene.tweens.add({ targets: a2, f: 1, delay: 50, duration: 900, ease: `Cubic.easeOut`, onStart: s2, onUpdate: s2, onComplete: () => e2.remove(i2) });
}
function rr() {
  return t({ tab: `tree`, picked: null, pop: false, tpView: 0, tpDraft: {}, tpPicked: null, tpPop: false, loSel: 0, loPreview: false, skSel: null });
}
var ir = ge(() => ({ full: false })), ar = false;
function or(e2) {
  ar || (ar = true, ce(`TUT-13`, `tamPhapApply`, `complete`, { choice: e2 }));
}
var sr = u({ realm: 1, layer: 5, tuVi: 0 }), cr = u({ realm: 2, layer: 1, tuVi: 0 }), lr = 20, ur = S[4] - 1, dr = (e2) => k[e2]?.pve ?? [], fr = (e2) => k[e2]?.pvp ?? [], pr = (e2) => dr(e2).map(([e3]) => m[e3]).find((e3) => e3 && e3.kind !== `core`)?.branch ?? `sat`, mr = (e2, t2 = pr(e2)) => fr(e2).map(([e3]) => m[e3]).find((e3) => e3?.branch && e3.kind !== `bridge` && e3.branch !== t2)?.branch ?? (t2 === `sat` ? `ho` : `sat`), hr = (e2, t2, n2 = dr(e2)) => [...new Set(n2.map(([e3]) => e3).filter((e3) => m[e3]?.branch === t2 && m[e3].kind !== `bridge`))].slice(0, 3), gr = (e2) => hr(e2, mr(e2), fr(e2)), _r = (e2, t2) => t2 === pr(e2) ? 0 : t2 === mr(e2) ? sr : cr;
function vr(e2, t2, n2, r2, i2) {
  if (i2 || t2 > 1 || e2 >= cr) return false;
  let a2 = e2 < sr ? `new` : `mid`, o2 = pr(r2), s2 = new Set(dr(r2).map(([e3]) => e3)), c2 = a2 === `mid` ? gr(r2) : [];
  return Object.keys(n2).every((e3) => m[e3]?.kind === `core` || m[e3]?.branch === o2 && s2.has(e3) || c2.includes(e3)) ? a2 : false;
}
var yr = { sat: `rose-600`, ho: `jade-500`, thuat: `sky-600`, core: `gold-600`, root: `navy-700` }, br = (e2) => e2.kind === `core` ? yr.core : e2.kind === `root` ? yr.root : e2.branch ? yr[e2.branch] : `gold-700`, xr = Object.fromEntries([`sat`, `ho`, `thuat`].map((e2) => [e2, C.filter((t2) => t2.branch === e2).reduce((e3, t2) => e3 + _(t2.id, t2.max), 0)])), Sr = Object.fromEntries(C.filter((e2) => e2.kind === `key`).map((e2) => [e2.branch, e2])), Cr = (e2, t2) => y(e2, t2), Z = (e2, t2) => t2.kind === `core` ? Cr(e2, t2.id) ? P.skill(Cr(e2, t2.id).id) : `` : j(`ui.tp.node.${t2.id}`), wr = (e2, t2) => t2.kind === `core` ? Cr(e2, t2.id)?.icon ?? `padlock` : t2.icon, Tr = (e2) => e2.kind === `core` || e2.kind === `bridge` || !e2.branch ? `core` : e2.branch, Er = (e2, t2) => t2 <= 0 ? 0 : t2 >= e2.max ? 3 : t2 * 2 >= e2.max ? 2 : 1, Dr = (e2, t2) => `icon/tpb-${e2.kind === `notable` ? `h` : `r`}-${t2 ? Tr(e2) : `off`}`;
function Or(e2, t2) {
  let n2 = N.sect ?? `thaiHu`, r2 = Ce(N), i2 = { sect: n2, realm: N.realm ?? 0, level: r2 }, a2 = Q(), o2 = a2.pages.length, s2 = e2 === a2.cur, c2 = e2 < o2 ? a2.pages[e2] : {}, l2 = s2 ? O(c2, t2, i2) ?? c2 : c2;
  return { sect: n2, ctx: i2, base: c2, page: l2, draft: t2, editable: s2, free: x(r2) - D(l2), view: e2, owned: o2 };
}
var Q = () => N.tamPhap ?? { pages: [{}], cur: 0, free: true }, kr = () => {
  let e2 = Q();
  return `${e2.cur}:${JSON.stringify(e2.pages[e2.cur] ?? {})}`;
}, $ = (e2, t2) => e2.page[t2] ?? 0, Ar = (e2) => Object.values(e2.draft).reduce((e3, t2) => e3 + t2, 0), jr = (e2, t2) => _(t2.id, $(e2, t2.id) + 1) - _(t2.id, $(e2, t2.id));
function Mr(e2, t2) {
  if (t2.kind === `root`) return;
  if (!e2.editable) return `view`;
  let n2 = $(e2, t2.id);
  return n2 >= t2.max ? `max` : se({ ...e2.page, [t2.id]: n2 + 1 }, t2.id, e2.ctx, n2 + 1) || (jr(e2, t2) > e2.free ? `points` : void 0);
}
var Nr = (e2, t2) => t2.kind !== `root` && Mr(e2, t2) === void 0 && O(e2.base, { ...e2.draft, [t2.id]: (e2.draft[t2.id] ?? 0) + 1 }, e2.ctx) !== null, Pr = (e2, t2) => t2.kind === `key` && $(e2, t2.id) === 0 && C.some((t3) => t3.kind === `key` && $(e2, t3.id) > 0), Fr = (e2, t2) => ({ ...e2.draft, [t2.id]: (e2.draft[t2.id] ?? 0) + 1 });
function Ir(e2, t2) {
  let n2 = (e2.draft[t2.id] ?? 0) - 1, r2 = { ...e2.draft };
  return n2 > 0 ? r2[t2.id] = n2 : delete r2[t2.id], Object.keys(r2).length && !O(e2.base, r2, e2.ctx) ? null : r2;
}
var Lr = (e2) => C.find((t2) => t2.kind !== `root` && Nr(e2, t2))?.id ?? `root`, Rr = (e2, t2) => t2.kind !== `root` || !e2.editable || e2.view >= e2.owned;
function zr(e2) {
  try {
    let t2 = { ...N, skills: { ...N.skills ?? {} }, tamPhap: { pages: [e2], cur: 0 } };
    return ee(t2), r(p(t2));
  } catch {
    return null;
  }
}
function Br(e2) {
  if (!Ar(e2)) return 0;
  let t2 = zr(e2.base), n2 = zr(e2.page);
  return t2 === null || n2 === null ? 0 : n2 - t2;
}
var Vr = (e2, t2, n2 = 1) => {
  let r2 = a[e2].dmgType === `phys` ? `patkPct` : `matkPct`;
  return Object.entries(t2).map(([e3, t3]) => Xe(e3 === `atkPct` ? r2 : e3, t3 * n2));
}, Hr = (e2) => Qt(Math.abs(e2));
function Ur(e2) {
  if (e2.dotDur) return j(`ui.tp.dotAll`, { p: Hr(e2.dotDur - 1) });
  let t2 = [];
  return e2.paidPower && t2.push(j(`ui.tp.fx.paidPower`, { p: Hr(e2.paidPower - 1) })), e2.power && t2.push(j(`ui.tp.fx.power`, { p: Hr(e2.power - 1) })), e2.area && t2.push(j(`ui.tp.fx.area`, { p: Hr(e2.area - 1) })), e2.cd && t2.push(j(`ui.tp.fx.cd`, { p: Hr(1 - e2.cd) })), e2.mp && t2.push(j(`ui.tp.fx.mp`, { p: Hr(e2.mp - 1) })), e2.ccDur && t2.push(j(`ui.tp.fx.ccDur`, { p: Hr(e2.ccDur - 1) })), e2.dotDur && t2.push(j(`ui.tp.fx.dotDur`, { p: Hr(e2.dotDur - 1) })), e2.summonDur && t2.push(j(`ui.tp.fx.summonDur`, { p: Hr(e2.summonDur - 1) })), e2.execute && t2.push(j(`ui.tp.fx.execute`, { below: Hr(e2.execute.below), p: Hr(e2.execute.mult - 1) })), `${j(`ui.tp.tag.${e2.when}`)}${fe()}${t2.join(pe())}`;
}
var Wr = (e2) => j(`ui.tp.fx.mpGuard`, { p: Hr(e2.mpGuard ?? 0) }), Gr = (e2, t2) => o(e2).filter((e3) => e3.type !== `passive` && w(e3).has(t2.when)).length;
function Kr(e2, t2) {
  if (!t2 || t2 === `view`) return ``;
  if (t2 === `max`) return j(`ui.tp.why.max`);
  if (t2 === `points`) return j(`ui.tp.why.points`);
  switch (t2.k) {
    case `ring`:
      return j(`ui.tp.why.ring`, { need: t2.need, have: t2.have });
    case `req`:
      return j(`ui.tp.why.req`, { list: t2.ids.map((t3) => Z(e2, m[t3])).join(pe()) });
    case `any`:
      return j(`ui.tp.why.any`, { list: t2.ids.map((t3) => Z(e2, m[t3])).join(` / `) });
    case `bridge`:
      return j(`ui.tp.why.bridge`, { branch: j(`ui.tp.branch.${t2.b}`), need: t2.need, have: t2.have });
    case `key`:
      return j(`ui.tp.why.key`, { name: Z(e2, m[t2.other]) });
    case `level`:
      return j(`ui.tp.why.level`, { level: we(t2.need) });
    case `realm`:
      return j(`ui.tp.why.realm`, { realm: P.realm(t2.need) });
  }
}
function qr(e2) {
  let t2 = Object.entries(T(e2.page, e2.sect)).filter(([, e3]) => e3).map(([e3, t3]) => Xe(e3, t3)), n2 = oe(e2.page).rules.map(Ur);
  (e2.page.tinhTam ?? 0) > 0 && n2.push(Wr(m.tinhTam));
  let r2 = C.filter((t3) => t3.proc && $(e2, t3.id) > 0).map((e3) => j(`ui.tp.proc.${e3.id}`)), i2 = C.filter((t3) => t3.kind === `core` && $(e2, t3.id) > 0).map((t3) => `${Z(e2.sect, t3)} · ${j(`ui.tp.coreLv`, { lv: g[$(e2, t3.id)] ?? 0 })}`);
  return { mods: t2, rules: n2, procs: r2, cores: i2, empty: !t2.length && !n2.length && !r2.length && !i2.length };
}
var Jr = (e2, t2) => h(e2.page, t2), Yr = () => Ce(N) < 20, Xr = () => he(te);
function Zr() {
  let e2 = Yr(), t2 = Xr();
  return e2 ? j(`ui.tp.resetTipNovice`, { level: we(20) }) : Q().free ? j(`ui.tp.resetTipFree`) : t2 ? j(`ui.tp.resetTipPill`, { n: t2 }) : j(`ui.tp.resetTipNone`);
}
var Qr = (e2) => I[e2.replace(/-(\w)/g, (e3, t2) => t2.toUpperCase())] ?? I.gold700, $r = (e2) => Qr(br(e2)), ei = (e2) => Qr(yr[e2]), ti = (e2, t2) => e2.src(`tp:${t2}`, le(t2)), ni = (e2, t2) => {
  let n2 = e2.k;
  e2.c.setScale(t2).setPosition(Math.round((e2.x + e2.w * (1 - t2) / 2) * n2), Math.round((e2.y + e2.h * (1 - t2) / 2) * n2));
}, ri = () => Math.min(me.h, me.vv) / _e();
function ii(e2, t2) {
  let n2 = `ui:tpglow${t2}`;
  if (e2.textures.exists(n2)) return n2;
  let r2 = e2.textures.createCanvas(n2, 64, 64), i2 = r2.context, a2 = i2.createRadialGradient(32, 32, 19.2, 32, 32, 32);
  return a2.addColorStop(0, at(t2, 0.85)), a2.addColorStop(1, at(t2, 0)), i2.fillStyle = a2, i2.fillRect(0, 0, 64, 64), r2.refresh(), n2;
}
function ai(e2, t2, n2) {
  st().then(() => {
    if (!e2.c.active) return;
    let r2 = ot(t2);
    r2 && !r2.svg && !be.sticker(t2) ? lt(e2, r2.key, r2.url, n2(), 0, 0, true) : e2.name(t2);
  });
}
var oi = class extends V {
  n;
  aura;
  base = null;
  glyph = null;
  core = null;
  kaura = null;
  seal = null;
  emb = null;
  glow;
  size = 0;
  constructor(e2, t2) {
    if (super(e2, {}), this.n = t2, this.glow = e2.scene.add.image(0, 0, ii(e2.scene, $r(t2))).setVisible(false), this.c.add(this.glow), this.aura = this.add(new L(e2, { abs: { x: 0, y: 0 } })), t2.kind === `key`) this.kaura = this.add(new L(e2, { abs: { x: 0, y: 0 } })), this.seal = this.add(new L(e2, { abs: { x: 0, y: 0 } })), this.emb = this.add(new L(e2, { abs: { x: 0, y: 0 } }));
    else {
      if (this.base = this.add(new L(e2, { abs: { x: 0, y: 0 } })), t2.kind === `root`) return;
      t2.kind === `core` ? this.core = this.add(new W(e2, 10, ``)) : this.glyph = this.add(new L(e2, { abs: { x: 0, y: 0 } }));
    }
  }
  coreIcon(e2) {
    this.core && ai(this.core, e2, () => this.size * 0.56 * this.k);
  }
  place(e2, t2, n2) {
    this.size = n2, this.lay.abs = { x: e2 - n2 / 2, y: t2 - n2 / 2 }, this.lay.w = this.lay.h = n2;
    let r2 = (e3, t3, r3 = 0) => {
      if (!e3) return;
      let i2 = n2 * t3;
      e3.lay.abs = { x: (n2 - i2) / 2, y: (n2 - i2) / 2 + r3 * n2 }, e3.lay.w = e3.lay.h = i2;
    };
    r2(this.base, 1), r2(this.glyph, 0.58, 0.04), r2(this.core, 0.56, 0.04), r2(this.emb, 1), r2(this.seal, 1.4), r2(this.kaura, 1.85), this.glow.setDisplaySize(n2 * 1.6 * this.k, n2 * 1.6 * this.k).setPosition(n2 * this.k / 2, n2 * this.k / 2);
  }
  set(e2, t2, n2, r2, i2, a2 = false) {
    let o2 = this.n, s2 = Er(o2, t2), c2 = t2 > 0 || o2.kind === `root`, l2 = o2.kind === `core` ? s2 === 3 ? 1.38 : 1.28 : s2 === 3 ? 1.62 : 1.42;
    if (this.aura.shown = s2 >= 2 && o2.kind !== `key` && o2.kind !== `root`, this.aura.shown) {
      ti(this.aura, `vfx/tp-${s2 === 3 ? `wreath` : `ring`}-${Tr(o2)}`);
      let e3 = this.size * l2;
      this.aura.lay.abs = { x: (this.size - e3) / 2, y: (this.size - e3) / 2 }, this.aura.lay.w = this.aura.lay.h = e3, this.aura.c.setAlpha(0.9);
    }
    this.base && (ti(this.base, o2.kind === `root` ? `art/tam-phap-do` : Dr(o2, true)), this.base.img.setTint(n2 ? 13750737 : a2 ? 11842740 : c2 ? 16777215 : 15856113));
    let u2 = c2 || n2 || r2;
    if (this.glyph && (ti(this.glyph, `icon/${o2.icon}`), this.glyph.img.setTint(u2 || !a2 ? 16777215 : 12895428)), this.core && (this.coreIcon(wr(e2, o2)), this.core.img.setTint(u2 || !a2 ? 16777215 : 12895428)), o2.kind === `key`) {
      if (this.kaura.shown = t2 > 0 || r2, this.seal.shown = !(t2 > 0) && !r2, this.kaura.shown) {
        ti(this.kaura, `vfx/tp-key-${o2.branch}`), this.kaura.c.setAlpha(t2 > 0 ? 1 : 0.45);
        let e3 = this.size * (t2 > 0 ? 1.85 : 1.75);
        this.kaura.lay.abs = { x: (this.size - e3) / 2, y: (this.size - e3) / 2 }, this.kaura.lay.w = this.kaura.lay.h = e3;
      }
      this.seal.shown && (ti(this.seal, `vfx/tp-seal`), this.seal.c.setAlpha(i2 ? 0.9 : 0.55)), ti(this.emb, `icon/${o2.icon}`), this.emb.img.setTint(i2 ? 12105912 : 16777215);
    }
    this.glow.setVisible(s2 === 1 || r2), this.glow.setAlpha(s2 === 1 ? 0.75 : 0.5), this.root.dirty();
  }
}, si = [`sat`, `ho`, `thuat`];
function ci(e2) {
  let t2 = (e2.at[0] - Sr[e2.branch].at[0] + 540) % 360 - 180, n2 = t2 < 0 ? 0 : t2 > 0 ? 1 : 0.5;
  return e2.kind === `key` ? [6, 0.5] : e2.ring <= 1 ? [0, 0.5] : e2.ring === 2 ? [Math.abs(t2) > 30 ? 1 : 2, n2] : e2.ring === 3 ? [t2 === 0 ? 3 : 4, n2] : [5, n2];
}
function li(e2, t2) {
  let n2 = C.filter((t3) => t3.branch === e2 && t3.kind !== `bridge`), r2 = (e3, t3) => n2.filter((n3) => {
    let [r3, i3] = ci(n3);
    return r3 === e3 && (t3 === void 0 || i3 === t3);
  }), i2 = [r2(0)[0], r2(2, t2)[0], r2(3)[0], r2(4, t2)[0], r2(5, t2)[0], r2(6)[0]];
  return { main: i2, kids: /* @__PURE__ */ new Map([[i2[0].id, r2(1)], [i2[1].id, r2(2, 1 - t2)], [i2[3].id, r2(4, 1 - t2)], [i2[4].id, r2(5, 1 - t2)]]) };
}
function ui(e2, t2) {
  let [n2, r2] = ci(e2);
  return [n2 === 0 ? 1 : n2 === 1 ? 0 : n2, r2 === 0.5 ? 0.5 : r2 === t2 ? 0 : 1];
}
var di = 4, fi = 1.2, pi = (e2, t2) => 2 * (t2 - 6) - Math.min(e2, t2 - 6), mi = (e2, t2) => e2 <= t2 + 0.5 ? 1 : e2 <= 1.85 * t2 ? 2 : 3, hi = (e2) => {
  let [t2, n2] = e2.bridge.map((e3) => si.indexOf(e3)).sort();
  return n2 - t2 === 1 ? n2 : 3;
}, gi = class extends V {
  bg;
  nodes = /* @__PURE__ */ new Map();
  ranks = /* @__PURE__ */ new Map();
  sel;
  flashS;
  hint;
  card;
  dots = /* @__PURE__ */ new Map();
  geo = /* @__PURE__ */ new Map();
  heads = /* @__PURE__ */ new Map();
  names = /* @__PURE__ */ new Map();
  chips = /* @__PURE__ */ new Map();
  edges = [];
  vert = false;
  kidsOf = /* @__PURE__ */ new Map();
  parentOf = /* @__PURE__ */ new Map();
  drawn = { lit: /* @__PURE__ */ new Set(), nx: /* @__PURE__ */ new Set(), surge: false, key: `` };
  pulse = { a: 0 };
  pulseTw = null;
  canSet = /* @__PURE__ */ new Set();
  drSet = /* @__PURE__ */ new Set();
  size = 0;
  hgt = 0;
  f = 1;
  rail = false;
  compact = false;
  focus = null;
  mau = !M.narrow && M.dev !== `tablet` ? `desk` : M.narrow && !M.short ? `tall` : null;
  namePx;
  corePx;
  lane = { sat: 0, ho: 0, thuat: 0 };
  open = null;
  treeTop = 0;
  constructor(e2, t2, n2, r2) {
    super(e2, {}), this.namePx = rt(this.mau === `desk` ? Y(e2, 12) : e2.fs(this.mau === `tall` ? `sm` : `xs`)), this.corePx = this.mau === `tall` ? rt(e2.fs(`xs`)) : this.namePx;
    let i2 = (t3) => t3 === `bridge` ? e2.fs(`xs`) : this.mau === `desk` ? Y(e2, t3 === `core` ? 12.7 : 13.3) : this.mau === `tall` ? Math.max(Y(e2, 8.9), e2.fs(`xs`)) : e2.fs(`sm`);
    this.bg = this.add(new G(e2, { abs: { x: 0, y: 0 } }, (e3, t3) => this.draw(e3, t3), 4));
    let a2 = (t3, n3, r3, a3) => {
      let o3 = this.mau === `tall` && t3 === `core`, s2 = this.add(new V(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: o3 ? `stretch` : `center`, gap: 2 }));
      r3 && ti(s2.add(new L(e2, { w: 30, h: 30 })), `icon/${r3}`);
      let c2 = { px: i2(t3), weight: t3 === `bridge` ? 700 : 800, color: t3 === `bridge` ? U.sub : U.title }, l2 = (M.short ? t3 === `core` || t3 === `bridge` : !M.narrow && t3 !== `core` && t3 !== `bridge`) ? s2.add(new ut(e2, {}, { ...c2, align: `center` }, 1.15, 0, n3)) : void 0;
      l2 || s2.add(o3 ? new J(e2, {}, { ...c2, align: `center` }, n3, 1.15) : new B(e2, {}, c2, n3));
      let u2 = a3 ? s2.add(new B(e2, {}, { px: this.mau === `desk` ? Y(e2, 14.5) : e2.fs(`lg`), weight: 800, color: a3 }, `0`)) : null;
      this.heads.set(t3, { box: s2, pts: u2, wrapped: l2 });
    };
    a2(`core`, j(`ui.tp.kind.core`)), this.heads.get(`core`).box.onTap(() => {
      let e3 = this.nodes.get(`root`);
      e3 && t2(m.root, e3);
    });
    for (let e3 of si) a2(e3, j(`ui.tp.branch.${e3}`), Sr[e3].icon, ei(e3));
    if (a2(`bridge`, j(`ui.tp.kind.bridge`)), r2) for (let t3 of si) {
      let n3 = this.add(new bi(e2, t3, true, () => r2(t3)));
      n3.lay.abs = { x: 0, y: 0 }, this.chips.set(t3, n3);
    }
    this.sel = this.add(new G(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3) => on(e3, n3 / 2, n3 / 2, n3 / 2 - 14 * t3, t3)));
    for (let r3 of C) {
      let i3 = this.add(new oi(e2, r3));
      i3.onTap(() => t2(r3, i3)).onRight(() => n2(r3)), i3.sound = false, this.nodes.set(r3.id, i3);
    }
    for (let t3 of C) if (t3.max > 1) {
      let n3 = this.add(new z(e2, { abs: { x: 0, y: 0 }, minW: 24, pad: [0, 4], dir: `row`, justify: `center` }, `tp-rk`, { r: H.sm, fill: I.navy800 })), r3 = n3.add(new B(e2, {}, { px: e2.fs(`micro`), weight: 800, color: I.gold100, align: `center` }));
      this.ranks.set(t3.id, { p: n3, l: r3 });
    }
    let o2 = Or(0, {}).sect;
    for (let t3 of C) if (t3.kind !== `root`) {
      let n3 = this.add(new V(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch` })), r3 = n3.add(new J(e2, {}, { px: t3.kind === `core` ? this.corePx : this.namePx, weight: 700, color: I.ink800, align: `center`, halo: `#ffffff`, stroke: 3, shadowY: 0 }, Z(o2, t3), fi));
      t3.kind === `core` && M.narrow && (r3.fit = 0.75), this.names.set(t3.id, { box: n3, p: r3 });
    }
    for (let t3 of C) if (t3.branch && t3.kind !== `bridge` && t3.kind !== `key`) {
      let n3 = this.add(new z(e2, { abs: { x: 0, y: 0 }, w: 12, h: 12 }, `tp-dot`, { r: 6, fill: I.rose500, inset: [[2, `#ffffff`]] }));
      n3.shown = false, this.dots.set(t3.id, n3);
    }
    this.card = this.add(new z(e2, { abs: { x: 0, y: 0 } }, `tp-card`, { ...dn, drop: [[2, 0, R(0.16)], [6, 14, R(0.18)]] })), this.card.shown = false, this.hint = this.add(new W(e2, 16, `sparkles`)), this.hint.lay.abs = { x: 0, y: 0 }, this.flashS = this.add(new G(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
      e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(0, 0, n3, r3, 14 * t3), e3.fill();
    })), this.flashS.shown = false, qe() || (this.pulseTw = this.scene.tweens.add({ targets: this.pulse, a: 1, duration: 900, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => this.breathe() })), this.c.once(Jn.GameObjects.Events.DESTROY, () => this.pulseTw?.remove());
  }
  breathe() {
    let e2 = this.pulse.a;
    for (let t2 of this.canSet) this.nodes.get(t2)?.glow.setAlpha(0.35 + 0.6 * e2);
    for (let t2 of this.drSet) this.ranks.get(t2)?.p.c.setAlpha(1 - 0.4 * e2);
  }
  setSize(e2, t2 = 1, n2 = false) {
    return Math.abs(e2 - this.size) < 0.5 && t2 === this.f && n2 === this.rail ? this.hgt : (this.size = e2, this.f = t2, this.rail = n2, this.layout());
  }
  measureAt(e2, t2, n2 = false) {
    let r2 = [this.size, this.f, this.rail];
    this.size = e2, this.f = t2, this.rail = n2;
    let i2 = this.layout(true);
    return [this.size, this.f, this.rail] = r2, i2;
  }
  relayout() {
    this.layout();
  }
  node(e2) {
    return this.nodes.get(e2);
  }
  nat(e2) {
    let t2 = this.names.get(e2).p;
    return t2.measure(), t2.mw;
  }
  half(e2) {
    let t2 = this.names.get(e2).p, n2 = t2.fontCtx(), r2 = t2.text.split(` `), i2 = (e3) => n2.measureText(e3).width / t2.k, a2 = this.nat(e2);
    for (let e3 = 1; e3 < r2.length; e3++) a2 = Math.min(a2, Math.max(i2(r2.slice(0, e3).join(` `)), i2(r2.slice(e3).join(` `))));
    return Math.ceil(a2) + 1;
  }
  nl(e2, t2) {
    let n2 = this.names.get(e2).p, r2 = n2.fontCtx();
    return qn(n2.text, t2, (e3) => r2.measureText(e3).width / n2.k) ?? mi(this.nat(e2), t2);
  }
  layout(e2 = false) {
    let t2 = this.root, n2 = this.size, r2 = Ct(t2, 28, 32), i2 = this.focus, a2 = !i2, o2 = this.f, s2 = !a2 && this.compact, c2 = s2 && this.rail, l2 = c2 ? this.heads.get(`bridge`).wrapped : void 0, u2 = 76;
    if (l2) {
      let e3 = l2.fontCtx();
      u2 = Math.max(u2, 8 + Math.ceil(Math.max(...l2.text.split(/\s+/).map((t3) => e3.measureText(t3).width)) / t2.k));
    }
    let d2 = (e3, t3 = r2) => Math.max(t3, Math.round(e3 * o2)), f2 = Math.min(54, Math.round(((c2 ? n2 - u2 - 6 : n2) - 20) / 6 * 0.72)), p2 = a2 ? { main: d2(56), lane: d2(40), key: d2(68, r2 + 8), core: d2(48), bridge: d2(34), root: d2(46) } : s2 ? { main: d2(f2), lane: d2(f2 - 4), key: d2(f2 + 8, r2 + 8), core: d2(Math.min(f2, 50)), bridge: d2(40), root: d2(42) } : this.mau === `tall` ? { main: d2(X(t2, 32.5)), lane: d2(X(t2, 29)), key: d2(X(t2, 40), r2 + 8), core: Math.round(X(t2, 40)), bridge: d2(40), root: d2(42) } : { main: d2(62), lane: d2(52), key: d2(76, r2 + 8), core: d2(Math.min(f2, 50)), bridge: d2(40), root: d2(42) }, h2 = fi * this.namePx / t2.k, g2 = di, _2 = (e3) => (e3.max > 1 ? g2 : 0) + 1, v2 = /* @__PURE__ */ new Map(), y2 = [], b2 = [], x2 = [], S2 = [], w2 = (e3, t3, n3, r3) => v2.set(e3.id, { x: t3, y: n3, s: r3 }), ee2 = [], T2 = /* @__PURE__ */ new Map(), te2 = /* @__PURE__ */ new Map(), E2 = (e3) => {
      let t3 = C.filter((t4) => t4.branch === e3 && t4.kind !== `bridge`), n3 = new Map(t3.map((t4) => [t4.id, ui(t4, this.lane[e3])])), r3 = new Map(t3.map((e4) => [e4.id, this.nat(e4.id)])), i3 = (e4) => e4.kind === `key` ? p2.key : n3.get(e4.id)[1] === 0.5 ? p2.main : p2.lane;
      for (let r4 of t3) for (let i4 of t3) {
        let [t4, a3] = n3.get(r4.id), [o3, s3] = n3.get(i4.id);
        o3 === t4 + 1 && (a3 === s3 || a3 === 0.5 || s3 === 0.5) && ee2.push([r4.id, i4.id, e3, t4]);
      }
      return { ns: t3, cell: n3, nv: r3, sz: i3 };
    }, ne2 = (e3, t3, n3, r3) => {
      let { ns: i3, cell: a3, nv: o3, sz: s3 } = E2(e3), c3 = (e4) => i3.filter((t4) => a3.get(t4.id)[0] === e4), l3 = Sr[e3], u3 = Math.max(p2.lane / 2 + 6, Math.max(...c3(0).map((e4) => o3.get(e4.id))) / 2 + 2), d3 = Math.max(p2.key / 2 + 6, o3.get(l3.id) / 2 + 2), f3 = [0.9, 1, 1, 1.15, 1.45, 1.1], m2 = (n3 - u3 - d3) / f3.reduce((e4, t4) => e4 + t4, 0), g3 = [t3 + u3];
      for (let e4 of f3) g3.push(g3[g3.length - 1] + e4 * m2);
      let v3 = /* @__PURE__ */ new Map();
      for (let e4 of i3) {
        let [t4, n4] = a3.get(e4.id), r4 = o3.get(e4.id);
        for (let e5 of [-1, 1]) {
          let i4 = c3(t4 + e5), l4 = Math.abs((g3[t4 + e5] ?? 0) - g3[t4]);
          for (let e6 of i4) {
            let t5 = a3.get(e6.id)[1];
            n4 === 0.5 && t5 === 1 ? r4 = Math.min(r4, 2 * (l4 - p2.lane / 2 - 4)) : n4 === 0 && t5 === 0.5 ? r4 = Math.min(r4, 2 * (l4 - s3(e6) / 2 - 4)) : n4 !== 0.5 && t5 === n4 && (r4 = Math.min(r4, pi(o3.get(e6.id), l4)));
          }
        }
        v3.set(e4.id, Math.max(24, r4));
      }
      let y3 = (e4) => _2(e4) + this.nl(e4.id, v3.get(e4.id)) * h2, b3 = (e4) => i3.filter((t4) => a3.get(t4.id)[1] === e4), S3 = r3 + 4 + p2.lane / 2, C2 = S3 + p2.lane + Math.max(...b3(0).map(y3)) + 3, ee3 = (S3 + C2) / 2, T3 = Math.max(C2 + p2.lane / 2 + Math.max(...b3(1).map(y3)), ...b3(0.5).map((e4) => ee3 + s3(e4) / 2 + y3(e4)));
      for (let e4 of i3) {
        let [t4, n4] = a3.get(e4.id), r4 = s3(e4), i4 = n4 === 0 ? S3 : n4 === 1 ? C2 : ee3;
        w2(e4, g3[t4], i4, r4), x2.push([e4.id, g3[t4], i4 + r4 / 2 + _2(e4), v3.get(e4.id)]);
      }
      return T3 + 4 - r3;
    }, re2 = (e3, t3, r3) => {
      let { ns: i3, cell: a3, nv: o3, sz: s3 } = E2(e3), c3 = r3 * 0.26, l3 = [n2 / 2 - c3, n2 / 2, n2 / 2 + c3], u3 = (e4) => {
        let [t4, n3] = a3.get(e4.id);
        return [Math.max(0, t4 - 1), n3 === 0 ? 0 : n3 === 0.5 ? 1 : 2];
      }, d3 = /* @__PURE__ */ new Map();
      for (let e4 of i3) {
        let [t4, n3] = u3(e4), r4 = Math.min(o3.get(e4.id), c3 * 1.5);
        for (let e5 of i3) {
          let [i4, a4] = u3(e5);
          i4 === t4 && Math.abs(a4 - n3) === 1 && (r4 = Math.min(r4, pi(o3.get(e5.id), c3)));
        }
        d3.set(e4.id, Math.max(24, r4));
      }
      let f3 = (e4) => _2(e4) + this.nl(e4.id, d3.get(e4.id)) * h2, p3 = t3, m2 = this.mau === `tall` ? 3 : 6;
      for (let e4 = 0; e4 < 6; e4++) {
        let t4 = i3.filter((t5) => u3(t5)[0] === e4), n3 = p3 + Math.max(...t4.map(s3)) / 2;
        for (let e5 of t4) {
          let t5 = l3[u3(e5)[1]], r4 = s3(e5);
          w2(e5, t5, n3, r4), x2.push([e5.id, t5, n3 + r4 / 2 + _2(e5), d3.get(e5.id)]);
        }
        p3 = Math.max(...t4.map((e5) => n3 + s3(e5) / 2 + f3(e5))) + m2;
      }
      return p3 - m2 - t3;
    }, ie2 = (e3, t3, n3, r3) => {
      let { main: i3, kids: a3 } = li(e3, this.lane[e3]), o3 = p2.main / 2 + 8, s3 = p2.key / 2 + 6, c3 = (n3 - o3 - s3) / 5, l3 = r3 + Math.max(p2.key / 2, p2.main / 2);
      i3.forEach((e4, n4) => w2(e4, t3 + o3 + n4 * c3, l3, e4.kind === `key` ? p2.key : p2.main));
      for (let t4 = 1; t4 < i3.length; t4++) ee2.push([i3[t4 - 1].id, i3[t4].id, e3, t4 - 1]);
      for (let [e4, t4] of a3) {
        T2.set(e4, t4);
        for (let n4 of t4) te2.set(n4.id, e4);
      }
      return Math.max(p2.key / 2, p2.main / 2) + Math.max(p2.key / 2, p2.main / 2 + 13);
    }, D2 = 0;
    if (a2) {
      let e3 = n2 - 96 - 10 - u2, t3 = n2 - 10 - u2 / 2, r3 = [], i3 = C.filter((e4) => e4.kind === `core`), a3 = (n2 - 96 - 10) / 6, o3 = i3.map((e4) => this.nat(e4.id)), s3 = o3.some((e4) => e4 > a3 - 8), c3 = i3.map((e4, t4) => Math.max(24, Math.min(a3 - 8, s3 ? this.half(e4.id) : o3[t4]))), l3 = this.heads.get(`core`).box;
      l3.measure();
      let d3 = 6 + Math.max(p2.core + g2 + 1 + Math.max(...i3.map((e4, t4) => this.nl(e4.id, c3[t4]))) * h2, p2.root + 9 + l3.mh) + 6;
      y2.push({ b: `core`, y: D2, h: d3 }), w2(m.root, 53, D2 + 6 + p2.root / 2, p2.root), b2.push([`core`, 10, D2 + 6 + p2.root + 9, 86, `top`]), i3.forEach((e4, t4) => {
        let n3 = 96 + (t4 + 0.5) * a3, r4 = D2 + 6 + p2.core / 2;
        w2(e4, n3, r4, p2.core), x2.push([e4.id, n3, r4 + p2.core / 2 + g2 + 1, c3[t4]]);
      }), D2 += d3 + 4;
      let f3 = D2;
      this.treeTop = f3;
      for (let t4 of si) {
        let n3 = ne2(t4, 96, e3, D2);
        y2.push({ b: t4, y: D2, h: n3 }), b2.push([t4, 10, D2 + n3 / 2, 86, `mid`]), D2 += n3 + 4, r3.push(D2 - 2);
      }
      b2.push([`bridge`, n2 - 10 - u2, f3 + 10, u2, `top`]), r3.unshift(0);
      let _3 = D2 - 4;
      for (let e4 of C) if (e4.kind === `bridge`) {
        let n3 = y2[y2.length - 1], i4 = hi(e4), a4 = i4 === 3 ? Math.max(r3[2] + p2.bridge + 2 + h2 + 6, n3.y + n3.h - 10 - h2 - 2 - p2.bridge / 2) : r3[i4];
        w2(e4, t3, a4, p2.bridge), x2.push([e4.id, t3, a4 + p2.bridge / 2 + 2, u2]), _3 = Math.max(_3, a4 + p2.bridge / 2 + 2 + h2 + 2);
      }
      D2 = _3;
    } else {
      let r3 = n2 - 20, a3 = C.filter((e3) => e3.kind === `core`), o3 = this.mau === `tall`, l3 = o3 ? 0 : r3 >= 540 ? 84 : 56, d3 = (r3 - l3) / 6 - 3, f3 = r3 >= 540 || o3 || s2 && a3.every((e3) => this.half(e3.id) * 0.75 <= d3), g3 = r3 / 6 >= 66 ? 6 : 3, _3 = f3 ? (r3 - l3) / 6 : r3 / g3, v3 = _3 - (o3 ? 1 : f3 || s2 ? 3 : 10), ee3 = Math.max(2, ...a3.map((e3) => this.nl(e3.id, v3))), T3 = (e3) => e3 + p2.core / 2 + (s2 ? 21 : 5), te3 = T3(0) + p2.core / 2 + Math.ceil(ee3 * h2 * this.corePx / this.namePx) + 2, E3 = this.heads.get(`core`);
      if (E3.wrapped?.setWrap(f3 ? l3 - 4 : 0), f3) {
        let e3 = E3.box;
        (o3 || E3.wrapped) && (o3 && (e3.lay.w = void 0), e3.measure());
        let t3 = o3 ? e3.mh + 4 : 0, n3 = _3, r4 = E3.wrapped ? p2.root + 9 + e3.mh : 0, i3 = 10 + Math.max(t3 + te3, r4) + 10;
        y2.push({ b: `core`, y: D2, h: i3 }), o3 ? b2.push([`core`, 10, D2 + 10, 0, `top`]) : (w2(m.root, 10 + l3 / 2, D2 + 10 + p2.root / 2, p2.root), b2.push([`core`, 10, D2 + 10 + p2.root + 9, l3, `top`]));
        let s3 = o3 && a3.some((e4) => this.nat(e4.id) > v3), c3 = a3.map((e4) => s3 ? Math.min(v3, this.half(e4.id)) : v3);
        a3.forEach((e4, r5) => {
          let i4 = 10 + l3 + (r5 + 0.5) * n3, a4 = D2 + 10 + t3 + p2.core / 2;
          w2(e4, i4, a4, p2.core), x2.push([e4.id, i4, T3(a4), c3[r5]]);
        }), D2 += i3 + 8;
      } else {
        let e3 = _3, t3 = 6 / g3, n3 = p2.root, r4 = 10 + n3 + 6 + t3 * te3 + (t3 - 1) * 4 + 10;
        y2.push({ b: `core`, y: D2, h: r4 }), w2(m.root, 10 + p2.root / 2, D2 + 10 + p2.root / 2, p2.root), b2.push([`core`, 10 + p2.root + 8, D2 + 10 + p2.root / 2, 0, `row`]), a3.forEach((t4, r5) => {
          let i3 = 10 + (r5 % g3 + 0.5) * e3, a4 = D2 + 10 + n3 + 6 + Math.floor(r5 / g3) * (te3 + 4) + p2.core / 2;
          w2(t4, i3, a4, p2.core), x2.push([t4.id, i3, T3(a4), v3]);
        }), D2 += r4 + 8;
      }
      let ne3 = this.mau === `tall` ? X(t2, 6.5) : 4, O3 = c2 ? r3 - u2 - 6 : r3, k3 = (O3 - 2 * ne3) / 3, ae2 = Math.max(...si.map((t3) => this.chips.get(t3).measureChip(k3, e2)));
      si.forEach((e3, t3) => S2.push([e3, 10 + t3 * (k3 + ne3), D2 + 10, k3, ae2])), this.treeTop = D2 + 10 + ae2 + 12;
      let oe2 = D2 + 10 + ae2 + 12, se2 = 10 + ae2 + 12 + (s2 ? ie2(i2, 10, O3, oe2) : re2(i2, oe2, r3)) + 10, ce2 = C.filter((e3) => e3.kind === `bridge` && e3.bridge.includes(i2)), A2 = this.heads.get(`bridge`);
      if (A2.wrapped?.setWrap(c2 ? u2 - 4 : 0), c2) {
        let e3 = 10 + r3 - u2;
        b2.push([`bridge`, e3, D2 + 10, u2, `top`]), A2.box.measure();
        let t3 = D2 + 10 + Math.max(h2, A2.box.mh) + 4 + p2.bridge / 2;
        for (let n3 of ce2) w2(n3, e3 + u2 / 2, t3, p2.bridge), x2.push([n3.id, e3 + u2 / 2, t3 + p2.bridge / 2 + 2, u2]), t3 += p2.bridge + 2 + h2 + 6;
        se2 = Math.max(se2, t3 - p2.bridge / 2 - 6 + 10 - D2), y2.push({ b: i2, y: D2, h: se2 }), D2 += se2;
      } else {
        y2.push({ b: i2, y: D2, h: se2 }), D2 += se2 + 8;
        let e3 = (r3 - 84) / 2, t3 = 10 + p2.bridge + 2 + h2 + 10;
        y2.push({ b: `bridge`, y: D2, h: t3 }), b2.push([`bridge`, 10, D2 + t3 / 2, 0, `row`]), ce2.forEach((t4, n3) => {
          let r4 = 94 + (n3 + 0.5) * e3, i3 = D2 + 10 + p2.bridge / 2;
          w2(t4, r4, i3, p2.bridge), x2.push([t4.id, r4, i3 + p2.bridge / 2 + 2, e3 - 8]);
        }), D2 += t3;
      }
    }
    if (e2) return D2;
    let O2 = s2 && this.open ? T2.get(this.open) : void 0, k2 = this.open ? v2.get(this.open) : void 0;
    if (this.card.shown = !!(O2?.length && k2), O2?.length && k2) {
      let e3 = p2.lane + 18, t3 = O2.length * e3 - 18 + 16 + 8, r3 = 8 + p2.lane + 13 + 8, i3 = k2.y - k2.s / 2 - 6 - r3, a3 = k2.y + k2.s / 2 + 13 + 4, o3 = Math.max(2, Math.min(n2 - t3 - 2, k2.x - t3 / 2)), s3 = i3 >= this.treeTop || a3 + r3 > D2 ? Math.max(0, i3) : a3;
      this.card.lay.abs = { x: o3, y: s3 }, this.card.lay.w = t3, this.card.lay.h = r3, O2.forEach((t4, n3) => w2(t4, o3 + 8 + 4 + p2.lane / 2 + n3 * e3, s3 + 8 + p2.lane / 2, p2.lane));
    }
    this.geo = v2, this.hgt = D2, this.edges = ee2, this.vert = !a2 && !s2, this.kidsOf = T2, this.parentOf = te2, this.lay.w = n2, this.lay.h = D2, this.bg.lay.w = n2, this.bg.lay.h = D2, this.flashS.lay.w = n2, this.flashS.lay.h = D2;
    for (let e3 of this.nodes.values()) {
      let t3 = v2.get(e3.n.id);
      e3.shown = !!t3, t3 && e3.place(t3.x, t3.y, t3.s);
    }
    for (let [e3, t3] of this.heads) {
      let n3 = b2.find((t4) => t4[0] === e3);
      t3.box.shown = !!n3, n3 && (t3.box.lay.dir = n3[4] === `row` ? `row` : `col`, t3.box.lay.w = n3[3] || void 0, a2 && e3 !== `core` && e3 !== `bridge` && t3.wrapped?.setWrap(n3[3] - 6), t3.box.measure(), t3.box.lay.abs = { x: n3[1], y: n3[4] === `top` ? n3[2] : n3[2] - t3.box.mh / 2 });
    }
    for (let [e3, { box: t3 }] of this.names) {
      let n3 = x2.find((t4) => t4[0] === e3);
      t3.shown = !!n3, n3 && (t3.lay.abs = { x: n3[1] - n3[3] / 2, y: n3[2] }, t3.lay.w = n3[3]);
    }
    for (let [e3, t3] of this.chips) {
      let n3 = S2.find((t4) => t4[0] === e3);
      t3.shown = !!n3, n3 && (t3.lay.abs = { x: n3[1], y: n3[2] }, t3.lay.w = n3[3], t3.lay.h = n3[4]);
    }
    if (this.card.shown && O2) {
      this.c.bringToTop(this.card.c);
      for (let e3 of O2) {
        this.c.bringToTop(this.nodes.get(e3.id).c);
        let t3 = this.ranks.get(e3.id);
        t3 && this.c.bringToTop(t3.p.c);
      }
      this.c.bringToTop(this.sel.c), this.c.bringToTop(this.hint.c);
    }
    return this.drawn.key = ``, this.root.dirty(), D2;
  }
  sync(e2, t2, n2, r2, i2) {
    let a2 = false;
    for (let t3 of si) {
      let n3 = 0, r3 = 0;
      for (let i4 of C) if (i4.branch === t3 && i4.kind !== `bridge`) {
        let [t4, a3] = ci(i4);
        (t4 === 2 || t4 === 4 || t4 === 5) && (a3 === 0 ? n3 += e2.base[i4.id] ?? 0 : r3 += e2.base[i4.id] ?? 0);
      }
      let i3 = +(r3 > n3);
      i3 !== this.lane[t3] && (this.lane[t3] = i3, a2 = true);
    }
    a2 && this.layout();
    let o2 = this.compact && !!this.focus, s2 = !o2 || !n2 ? null : this.kidsOf.get(t2)?.length ? t2 : this.parentOf.get(t2) ?? null;
    s2 !== this.open && (this.open = s2, this.layout());
    let c2 = /* @__PURE__ */ new Set(), l2 = /* @__PURE__ */ new Set();
    this.canSet.clear(), this.drSet.clear();
    for (let t3 of this.nodes.values()) {
      let n3 = t3.n, r3 = this.geo.get(n3.id), i3 = $(e2, n3.id), a3 = (e2.draft[n3.id] ?? 0) > 0, s3 = Nr(e2, n3), u3 = Mr(e2, n3);
      t3.set(e2.sect, i3, a3, s3, Pr(e2, n3), !!u3 && typeof u3 == `object`), s3 && r3 && this.canSet.add(n3.id), i3 > 0 && c2.add(n3.id), s3 && l2.add(n3.id);
      let d3 = this.ranks.get(n3.id);
      if (d3) {
        if (d3.p.shown = !!r3, !r3) continue;
        d3.l.text = `${i3}/${n3.max}`, d3.p.setSkin(a3 ? `tp-rk-dr` : `tp-rk`, { r: H.sm, fill: a3 ? I.jade700 : I.navy800 }), d3.l.style({ color: a3 ? `#ffffff` : i3 > 0 ? I.gold100 : I.sky300 }), a3 ? this.drSet.add(n3.id) : d3.p.c.setAlpha(1), d3.p.measure(), d3.p.lay.abs = { x: r3.x - d3.p.mw / 2, y: r3.y + r3.s / 2 + (o2 ? n3.kind === `core` ? 2 : -3 : di - d3.p.mh) };
      }
    }
    for (let [t3, n3] of this.dots) {
      let r3 = this.geo.get(t3), a3 = this.kidsOf.get(t3);
      n3.shown = o2 && !!r3 && !!a3?.length && t3 !== this.open && a3.some((t4) => Nr(e2, t4) || t4.id === i2), n3.shown && (n3.lay.abs = { x: r3.x - r3.s / 2 - 1, y: r3.y - r3.s / 2 - 1 });
    }
    this.pulseTw || this.breathe();
    for (let t3 of si) {
      let n3 = this.heads.get(t3);
      n3.pts.text = String(Jr(e2, t3)), this.chips.get(t3)?.set(Jr(e2, t3), $(e2, Sr[t3].id) > 0, t3 === this.focus);
    }
    let u2 = this.nodes.get(t2), d2 = this.geo.get(t2);
    if (this.sel.shown = n2 && !!u2 && !!d2, u2 && d2) {
      let e3 = d2.s + 36;
      this.sel.lay.abs = { x: d2.x - e3 / 2, y: d2.y - e3 / 2 }, this.sel.lay.w = this.sel.lay.h = e3, this.sel.update(String(e3));
    }
    let f2 = i2 ? this.geo.get(i2) ?? (o2 ? this.geo.get(this.parentOf.get(i2) ?? ``) : void 0) : void 0;
    if (this.hint.shown = !!f2, f2) {
      let e3 = Math.max(18, Math.round(f2.s * 0.5));
      this.hint.lay.w = this.hint.lay.h = e3, this.hint.lay.abs = { x: f2.x + f2.s / 2 - e3 * 0.62, y: f2.y - f2.s / 2 - e3 * 0.3 };
    }
    let p2 = `${[...c2].sort().join(`,`)}|${[...l2].sort().join(`,`)}|${r2}|${this.size}|${this.f}|${this.focus}|${JSON.stringify(this.lane)}`;
    p2 !== this.drawn.key && (this.drawn = { lit: c2, nx: l2, surge: r2, key: p2 }, this.bg.update(p2)), this.root.dirty();
  }
  flash() {
    if (qe()) return;
    let e2 = this.flashS;
    e2.shown = true, e2.c.setAlpha(0.6), this.scene.tweens.add({ targets: e2.c, alpha: 0, duration: 140, ease: `Cubic.easeOut`, onComplete: () => {
      e2.shown = false;
    } });
  }
  burst(e2) {
    let t2 = this.nodes.get(e2);
    if (!t2 || !t2.shown || qe()) return;
    let n2 = this.root, r2 = t2.size, i2 = $r(t2.n), a2 = t2.add(new L(n2, { abs: { x: -r2 * 0.65, y: -r2 * 0.65 }, w: r2 * 2.3, h: r2 * 2.3 }));
    ti(a2, `vfx/tp-burst`);
    let o2 = { f: 0 };
    this.scene.tweens.add({ targets: o2, f: 1, duration: 500, ease: `Cubic.easeOut`, onUpdate: () => {
      ni(a2, o2.f < 0.2 ? 0.3 + 0.6 * o2.f / 0.2 : 0.9 + 0.35 * (o2.f - 0.2) / 0.8), a2.c.setAlpha(o2.f < 0.2 ? o2.f / 0.2 : 1 - (o2.f - 0.2) / 0.8);
    }, onComplete: () => t2.remove(a2) });
    let s2 = t2.add(new G(n2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, (e3, t3, n3) => {
      e3.strokeStyle = i2, e3.lineWidth = 2 * t3, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2 - t3, 0, Math.PI * 2), e3.stroke();
    }, 2)), c2 = { f: 0 }, l2 = () => {
      ni(s2, 0.7 + 1.2 * c2.f), s2.c.setAlpha(0.9 * (1 - c2.f));
    };
    if (this.scene.tweens.add({ targets: c2, f: 1, delay: 50, duration: 550, ease: `Cubic.easeOut`, onStart: l2, onUpdate: l2, onComplete: () => t2.remove(s2) }), t2.n.kind === `key`) {
      let e3 = t2.add(new L(n2, { abs: { x: r2 * 0.05, y: r2 * 0.65 - r2 * 3 }, w: r2 * 0.9, h: r2 * 3 }));
      ti(e3, `vfx/tp-pillar`), e3.c.setAlpha(0), this.scene.tweens.add({ targets: e3.c, alpha: { from: 0, to: 1 }, duration: 325, yoyo: true, hold: 300, ease: `Sine.easeOut`, onComplete: () => t2.remove(e3) });
    }
  }
  draw(e2, t2) {
    let { lit: n2, nx: r2, surge: i2 } = this.drawn;
    e2.lineCap = `round`;
    let a2 = (e3) => n2.has(e3[0]) && n2.has(e3[1]) ? 1 : 0;
    for (let [o2, s2, c2, l2] of [...this.edges].sort((e3, t3) => a2(e3) - a2(t3))) {
      let a3 = this.geo.get(o2), u2 = this.geo.get(s2);
      if (!a3 || !u2) continue;
      let d2 = this.size / 2, f2 = !this.vert || Math.abs(a3.y - u2.y) < 1 || l2 === 1 ? [a3, u2] : Math.abs(a3.x - u2.x) < 1 ? [a3, { x: d2, y: a3.y }, { x: d2, y: u2.y }, u2] : [a3, { x: u2.x, y: a3.y }, u2], p2 = n2.has(o2) && n2.has(s2), m2 = ei(c2), h2 = (a3.x + u2.x) / 2, g2 = (n3, r3, i3, o3 = 0) => {
        if (e2.save(), e2.globalAlpha = i3, e2.strokeStyle = r3, e2.lineWidth = n3 * t2, o3 && (e2.shadowColor = r3, e2.shadowBlur = o3 * t2), e2.beginPath(), e2.moveTo(a3.x * t2, a3.y * t2), !this.vert) e2.bezierCurveTo(h2 * t2, a3.y * t2, h2 * t2, u2.y * t2, u2.x * t2, u2.y * t2);
        else {
          for (let n4 = 1; n4 < f2.length - 1; n4++) e2.arcTo(f2[n4].x * t2, f2[n4].y * t2, f2[n4 + 1].x * t2, f2[n4 + 1].y * t2, 12 * t2);
          e2.lineTo(u2.x * t2, u2.y * t2);
        }
        e2.stroke(), e2.restore();
      };
      g2(6, I.navy900, 0.1), !p2 && r2.has(s2) ? g2(3.5, I.gold300, 1) : g2(3, I.gold500, 0.9), p2 && (g2(i2 ? 7 : 5.5, m2, i2 ? 1 : 0.9, 4), g2(1.6, I.gold100, 0.9));
      let _2 = h2, v2 = (a3.y + u2.y) / 2;
      if (this.vert && f2.length > 2) {
        let e3 = -1;
        for (let t3 = 1; t3 < f2.length; t3++) {
          let n3 = f2[t3 - 1], r3 = f2[t3], i3 = Math.hypot(r3.x - n3.x, r3.y - n3.y);
          i3 > e3 && (e3 = i3, _2 = (n3.x + r3.x) / 2, v2 = (n3.y + r3.y) / 2);
        }
      }
      e2.save(), e2.fillStyle = p2 ? I.gold200 : I.gold400, e2.strokeStyle = I.gold700, e2.lineWidth = 1.2 * t2, e2.beginPath(), e2.arc(_2 * t2, v2 * t2, 4.2 * t2, 0, Math.PI * 2), e2.fill(), e2.stroke(), e2.restore();
    }
    for (let r3 of C) {
      let i3 = this.geo.get(r3.id);
      if (!i3 || r3.kind !== `bridge`) continue;
      let a3 = (i3.s / 2 + 1.8) * t2, o2 = (o3, s2, c2) => {
        e2.save(), e2.strokeStyle = o3, e2.globalAlpha = n2.has(r3.id) ? 1 : 0.85, e2.lineWidth = 3 * t2, e2.beginPath(), e2.arc(i3.x * t2, i3.y * t2, a3, s2, c2), e2.stroke(), e2.restore();
      };
      o2(ei(r3.bridge[0]), Math.PI / 2, Math.PI * 3 / 2), o2(ei(r3.bridge[1]), -Math.PI / 2, Math.PI / 2);
    }
  }
}, _i = (e2, t2, n2, r2) => Object.entries(t2).map(([t3, i2]) => {
  let o2 = t3 === `atkPct` ? a[e2].dmgType === `phys` ? `patkPct` : `matkPct` : t3, s2 = i2;
  return [Ye(o2), n2 > 0 ? Qe(o2, s2 * n2) : `—`, n2 < r2 ? `→ ${Qe(o2, s2 * (n2 + 1))}` : void 0];
}), vi = 6, yi = (e2) => X(e2, 4), bi = class extends z {
  img;
  pts;
  bar = null;
  st = { v: 0 };
  small;
  title = null;
  ok = null;
  mark = null;
  near = true;
  constructor(e2, t2, n2, r2) {
    let i2 = n2 ? M.narrow && !M.short : !M.narrow && M.dev !== `tablet`, a2 = n2 && M.short, o2 = n2 && i2;
    super(e2, { dir: a2 || o2 ? `col` : `row`, align: a2 || o2 ? `stretch` : `center`, gap: o2 ? 1 : a2 ? 2 : i2 ? X(e2, 14) : n2 ? 5 : 8, minH: o2 ? X(e2, 34) : Ct(e2, 28, 32), ...a2 ? { justify: `between` } : {}, ...n2 ? { pad: [2, a2 ? vi : o2 ? yi(e2) : 4] } : {} }, ``, null);
    let s2 = Sr[t2], c2 = ei(t2), l2 = xr[t2], u2 = a2 ? 18 : i2 ? X(e2, n2 ? 15 : 32) : n2 ? 24 : 30;
    this.small = n2, this.img = new L(e2, { w: u2, h: u2 }), !a2 && !o2 && this.add(this.img), ti(this.img, `icon/${s2.icon}`);
    let d2 = `${j(`ui.tp.kind.bridge`)} 12`, f2 = this.near = Ce(N) >= ur;
    if (o2) {
      let n3 = this.add(new V(e2, { dir: `row`, justify: `center`, align: `center`, gap: X(e2, 3) }));
      this.title = n3.add(new ut(e2, {}, { px: e2.fs(`xs`), weight: 800, color: U.title, align: `center` }, 1.2, 0, j(`ui.tp.branch.${t2}`))), this.pts = n3.add(new ut(e2, {}, { px: e2.fs(`xs`), weight: 800, color: U.title }, 1.2));
      let r3 = this.add(new V(e2, { dir: `row`, justify: `center`, align: `center`, gap: X(e2, 2) }));
      r3.add(this.img), this.ok = r3.add(new W(e2, X(e2, 9), `check-mark`)), this.mark = r3.add(new ut(e2, {}, { px: e2.fs(`micro`), weight: 700, color: U.sub, align: `center` }, 1.2, 0, d2)), this.ok.shown = this.mark.shown = f2;
    } else {
      let r3 = a2 ? this : this.add(new V(e2, { dir: `col`, align: `stretch`, gap: i2 ? X(e2, 3) : 6, grow: 1, shrink: 1 })), o3 = i2 ? Y(e2, 14) : e2.fs(`xs`), s3 = U.title, u3 = new ut(e2, { shrink: 0 }, { px: o3, weight: 700, color: s3 }, i2 || a2 ? 1.15 : 1.45, 0, j(`ui.tp.branch.${t2}`));
      a2 && (this.title = r3.add(u3));
      let p2 = r3.add(new V(e2, { dir: `row`, align: `center`, gap: i2 ? X(e2, 7) : 4 }));
      a2 ? p2.add(this.img) : (p2.add(u3), i2 || p2.add(new V(e2, { grow: 1 }))), this.pts = new ut(e2, {}, { px: o3, weight: 700, color: s3 }, i2 ? 1.15 : 1.45, 0, `0`);
      let m2 = i2 ? e2.fs(`xs`) : e2.fs(`micro`), h2 = n2 || !f2 ? 0 : Math.ceil((i2 ? 1.1 : 1.2) * m2 / e2.k);
      this.bar = (a2 ? p2 : r3).add(new G(e2, { h: 5 + (h2 ? 3 + h2 : 0), ...a2 ? { grow: 1 } : {} }, (t3, n3, r4) => {
        let a3 = (i2 ? 2.5 : 4) * n3, o4 = 5 * n3, s4 = 12 / l2 * r4;
        if (t3.fillStyle = i2 ? `#dfe5ef` : I.sky100, t3.beginPath(), t3.roundRect(0, 0, r4, o4, a3), t3.fill(), t3.save(), t3.beginPath(), t3.roundRect(0, 0, r4, o4, a3), t3.clip(), !i2) {
          let e3 = t3.createLinearGradient(0, 0, 0, o4);
          e3.addColorStop(0, R(0.28)), e3.addColorStop(0.7, R(0.06)), e3.addColorStop(1, R(0)), t3.fillStyle = e3, t3.fillRect(0, 0, r4, o4);
        }
        let u4 = Math.min(1, this.st.v / l2);
        if (u4 > 0) {
          let e3 = t3.createLinearGradient(0, 0, 0, o4);
          e3.addColorStop(0, it(c2, 60, `#ffffff`)), e3.addColorStop(1, c2), t3.fillStyle = e3, t3.fillRect(0, 0, r4 * u4, o4);
        }
        t3.restore(), f2 && (i2 ? (t3.fillStyle = I.sky500, t3.fillRect(s4 - 0.75 * n3, o4, 1.5 * n3, 2 * n3)) : (t3.fillStyle = I.navy700, t3.fillRect(s4 - n3, -2 * n3, 2 * n3, o4 + 4 * n3))), h2 && (t3.font = `${i2 ? 500 : 700} ${m2 / e2.k * n3}px ${et}`, t3.textBaseline = `top`, t3.textAlign = i2 ? `center` : `left`, t3.fillStyle = this.st.v >= 12 ? U.up : U.sub, t3.fillText(d2, i2 ? Math.min(r4 - t3.measureText(d2).width / 2, s4) : s4 - n3, o4 + 3 * n3));
      }, 3)), p2.add(this.pts);
    }
    this.onTap(r2, () => ft(this.scene, K(this), j(`ui.tp.branch.${t2}`), f2 ? `${j(`ui.tp.branchSub.${t2}`)}
${j(`ui.tp.kind.bridge`)}${fe()}${j(`ui.tp.why.bridge`, { branch: j(`ui.tp.branch.${t2}`), need: 12, have: this.st.v })}` : j(`ui.tp.branchSub.${t2}`)));
  }
  measureChip(e2, t2) {
    let n2 = this.root, r2 = (e3) => {
      if (!this.title) return;
      let t3 = e3 - 2 * (this.mark ? yi(n2) : vi) - 2;
      if (!this.mark) {
        this.title.setWrap(Math.floor(t3));
        return;
      }
      let r3 = this.pts.fontCtx().measureText(`88`).width / this.pts.k, i3 = Math.max(0, Math.floor(t3 - r3 - X(n2, 3)));
      i3 && dt(this.title, n2.fs(`xs`), i3), this.title.setWrap(i3);
      let a3 = Math.max(0, Math.floor(t3 - this.img.lay.w - this.ok.lay.w - 2 * X(n2, 2)));
      a3 && dt(this.mark, n2.fs(`micro`), a3), this.mark.setWrap(a3);
    }, i2 = this.lay.h;
    this.lay.h = void 0, r2(e2), this.measure();
    let a2 = this.mh;
    return this.lay.h = i2, t2 && r2(this.lay.w ?? 0), a2;
  }
  set(e2, t2, n2 = false) {
    this.pts.text = String(e2), this.st.v = e2, this.bar?.update(String(e2)), this.img.c.setAlpha(t2 ? 1 : 0.9), this.ok && this.near && (this.ok.shown = e2 >= 12, this.mark.style({ color: e2 >= 12 ? U.up : U.sub })), this.small && this.setSkin(...$t(n2));
  }
}, xi = 250, Si = 287, Ci = class extends z {
  intrinsic() {
    let [e2] = super.intrinsic();
    return [e2, 280];
  }
}, wi = class extends z {
  room;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2, n2, r2), this.room = i2;
  }
  intrinsic() {
    let [e2] = super.intrinsic();
    return [e2, Math.max(240, this.room())];
  }
}, Ti = (e2, t2) => M.narrow && X(e2, t2) * 1.5 <= 24 ? X(e2, t2) / 1.5 : X(e2, t2);
function Ei(e2, t2, n2, r2) {
  let i2 = new V(e2, { w: r2, h: r2, shrink: 0 }), a2 = (t3, n3 = 1, a3 = 0) => {
    let o2 = r2 * n3, s2 = i2.add(new L(e2, { abs: { x: (r2 - o2) / 2, y: (r2 - o2) / 2 + a3 * r2 }, w: o2, h: o2 }));
    return ti(s2, t3), s2;
  };
  if (t2.kind === `root`) a2(`art/tam-phap-do`);
  else if (t2.kind === `key`) a2(`icon/${t2.icon}`);
  else if (a2(Dr(t2, true)), t2.kind === `core`) {
    let a3 = r2 * 0.58, o2 = i2.add(new W(e2, a3));
    o2.lay.abs = { x: (r2 - a3) / 2, y: (r2 - a3) / 2 + r2 * 0.04 }, ai(o2, wr(n2, t2), () => a3 * o2.k);
  } else a2(`icon/${t2.icon}`, 0.58, 0.04);
  return i2;
}
var Di = class extends G {
  st = { n: 1, on: 0, dr: 0 };
  d;
  g;
  constructor(e2, t2, n2) {
    super(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, n3, r2) => {
      let { n: i2, on: a2, dr: o2 } = this.st, s2 = this.d * t3, c2 = this.g * t3, l2 = s2 / 2 - t3;
      for (let n4 = 0; n4 < i2; n4++) {
        let i3 = n4 * (s2 + c2) + s2 / 2, u2 = r2 / 2;
        e3.beginPath(), e3.arc(i3, u2, l2, 0, Math.PI * 2);
        let d2 = e3.createLinearGradient(0, u2 - l2, 0, u2 + l2);
        n4 < a2 - o2 ? (d2.addColorStop(0, `#ffe27a`), d2.addColorStop(0.55, `#ffc21f`), d2.addColorStop(1, `#f0a20c`), e3.strokeStyle = `#c58f1a`) : n4 < a2 ? (d2.addColorStop(0, I.jade300), d2.addColorStop(1, I.jade500), e3.strokeStyle = I.jade700) : (d2.addColorStop(0, `#eef2f9`), d2.addColorStop(1, `#cfd8e8`), e3.strokeStyle = `#b9c4d8`), e3.fillStyle = d2, e3.fill(), e3.lineWidth = t3, e3.stroke();
      }
    }, 2), this.d = t2, this.g = n2;
  }
  set(e2, t2, n2) {
    this.st = { n: Math.max(1, e2), on: t2, dr: n2 };
    let r2 = this.st.n * this.d + (this.st.n - 1) * this.g;
    return this.lay.w !== r2 && (this.lay.w = r2, this.root.dirty()), this.update(`${e2}|${t2}|${n2}`), this;
  }
}, Oi = (e2, t2) => {
  let n2 = Ze(e2, t2), r2 = Xe(e2, t2);
  return r2.startsWith(n2) ? [n2, r2.slice(n2.length).trim()] : [r2, ``];
};
function manualTamPhapColumns(e2) {
  let t2 = Math.max(0, e2), n2 = t2 >= 588 ? Math.min(400, Math.max(280, Math.floor((t2 - 8) * 0.45))) : 0;
  return { map: t2 - n2 - (n2 ? 8 : 0), side: n2 };
}
var ki = class {
  refundP = new Je();
  applyP = new Je();
  sysLine = null;
  gain = sn({ mods: () => {
    let e2 = re(N.tamPhap), t2 = N.sect, n2 = { ...T(e2, t2) };
    for (let r2 of C) {
      let i2 = r2.kind === `core` && e2[r2.id] ? Cr(t2, r2.id) : void 0;
      if (i2?.passive && !i2.passive.lowHp) for (let [t3, a2] of Object.entries(c(i2, g[e2[r2.id]] ?? 1))) n2[t3] = (n2[t3] ?? 0) + a2;
    }
    return n2;
  }, main: () => ({ ...re(N.tamPhap) }), headOf: (e2, t2) => {
    let n2 = Object.keys(t2).filter((n3) => (t2[n3] ?? 0) > (e2[n3] ?? 0)), r2 = n2.length === 1 ? m[n2[0]] : void 0;
    return r2 ? j(`ui.tlfb.head.rank`, { name: Z(N.sect, r2), lv: t2[r2.id], max: r2.max }) : n2.length ? j(`ui.r3vc.tpHeadN`, { n: D(t2) - D(e2) }) : ``;
  }, key: () => this.st.tpView });
  pageP = new Je();
  w;
  st;
  r;
  host;
  inline = !M.narrow || M.short;
  head;
  chip;
  pill;
  spentL = null;
  tight = 0;
  pagesBox;
  pages = null;
  pagesSig = ``;
  tools;
  sugBtn;
  sugB;
  resetBox;
  resetBtn = null;
  resetText = `\0`;
  map;
  pan;
  side = null;
  sc = null;
  detail = null;
  acts = null;
  sideSig = { d: ``, a: `` };
  stops = [];
  mapSc = null;
  shortSide = null;
  top = false;
  fb = `sat`;
  branches = [];
  foot;
  pop = null;
  surge = false;
  last = {};
  lastView = -1;
  surgeTimer = null;
  col = false;
  tall = false;
  pillLong;
  tray = null;
  onPost = () => {
    this.pop && !this.pop.detail.c.active && (this.pop = null, this.st.tpPop = false), this.top && this.mapSc?.h && (this.top = false, this.mapSc.scrollTo(0));
  };
  constructor(e2, t2, r2, i2 = false) {
    this.w = e2, this.st = r2, this.host = t2;
    let a2 = this.r = e2.root, o2 = M.short, s2 = M.narrow;
    this.inline = (!s2 || o2) && !(M.dev === `tablet` && e2.inner() - 20 <= 1e3), i2 || (r2.tpView = Q().cur, r2.tpDraft = {}, r2.tpPicked = null);
    let c2 = s2 && !o2, l2 = this.tall = c2, u2 = this.col = this.inline && !s2 && M.dev !== `tablet` && e2.inner() - 20 > 820, d2 = t2.add(new V(a2, { dir: `col`, align: `stretch`, gap: o2 ? 8 : 10, pad: o2 ? 8 : u2 ? [0, 0, 10, 10] : 10 }));
    o2 || (this.sysLine = d2.add(new ln(a2, { icon: `yin-yang`, what: cn(`tamPhap`), total: an(`tamPhap`), sys: `tamPhap` }, u2 ? { abs: { r: 0, y: -56 }, w: Math.floor((e2.inner() - 20) * 0.5) } : {}))), this.head = o2 || M.dev === `tablet` ? new Kt(a2, {}, 4) : new V(a2, { dir: `row`, align: `center`, gap: 8 });
    let f2 = c2 ? this.head.add(new Kt(a2, {}, X(a2, 3))) : this.head;
    this.chip = f2.add(new V(a2, { dir: `row`, align: `center`, pad: [4, o2 ? 2 : c2 ? 0 : 8] })), this.pill = this.makePill(j(s2 ? `ui.tp.pointsShort` : `ui.tp.points`)), this.pagesBox = new V(a2, { dir: `row`, pad: 3 }), !c2 && !u2 && f2.add(this.pagesBox);
    let p2 = [j(`ui.tp.pageTip`, { calm: v / 1e3, cd: ie / 1e3 })], h2 = Math.round(X(a2, l2 ? 19.5 : 25));
    f2.add(l2 || u2 ? new Lt(a2, l2 ? { minW: h2, minH: h2 } : {}, j(`ui.skill.tabTamPhap`), p2, h2) : new Et(a2, {}, j(`ui.skill.tabTamPhap`), p2)), u2 ? (f2.add(new V(a2, { grow: 1 })), f2.add(this.pagesBox)) : f2.add(new V(a2, { grow: 1 })), this.tools = new V(a2, { dir: `row`, align: `center`, gap: M.dev === `tablet` ? 4 : l2 ? X(a2, 4) : 6, pad: l2 ? [3, 0] : 3 }), u2 || f2.add(this.tools);
    let g2 = u2 ? { px: Y(a2, 15.6), h: X(a2, 31), ic: X(a2, 22), dims: { pad: [0, X(a2, 16)], gap: X(a2, 11) } } : l2 ? { px: Y(a2, 8.5), h: X(a2, 21), ic: Ti(a2, 10), dims: { pad: [0, X(a2, 5)], gap: X(a2, 3) } } : null;
    if (this.sugB = new rn(a2, {}, new q(a2, g2 ? { h: g2.h } : {}, { size: M.row, variant: `line`, icon: `sparkles`, text: j(o2 ? `ui.tp.suggestShort` : `ui.tp.suggest`), ...g2 ? { px: g2.px } : {}, ...g2 && `dims` in g2 ? { dims: g2.dims, iconSize: g2.ic } : {} }, () => this.suggestPop())), this.sugBtn = this.sugB.child, this.resetBox = new V(a2, { dir: `row` }), u2 ? (this.tools.add(this.resetBox), this.tools.add(new V(a2, { grow: 1 })), this.tools.add(this.sugB), this.tools.lay.pad = [0, X(a2, 11), 0, 0]) : (this.tools.add(this.sugB), this.tools.add(this.resetBox)), c2 && (this.head.lay.dir = `col`, this.head.lay.align = `stretch`, this.head.lay.gap = X(a2, 6)), this.map = new gi(a2, (e3, t3) => this.tap(e3, t3), (e3) => {
      this.st.tpDraft[e3.id] && this.unadd(e3);
    }, s2 ? (e3) => this.focus(e3) : null), this.map.compact = o2, s2) {
      let e3 = this.view(), t3 = this.next(e3);
      this.fb = this.map.focus = t3 && m[t3]?.branch || [`sat`, `ho`, `thuat`].reduce((t4, n2) => Jr(e3, n2) > Jr(e3, t4) ? n2 : t4, `sat`);
    }
    if (this.pan = new V(a2, { dir: `col`, align: `center`, justify: `center` }), this.pan.add(this.map), o2) {
      let n2 = d2.add(new gn(a2, { dir: `row`, align: `stretch`, gap: 8 }, () => e2.bodyMax(t2) - 16)), r3 = n2.add(new V(a2, { dir: `col`, align: `stretch`, gap: 8, grow: 1, w: 0 }));
      r3.add(this.head), this.mapSc = r3.add(new St(a2, { grow: 1, h: 0 }, { bar: false, content: { dir: `col`, align: `center` } })), this.mapSc.content.add(this.pan);
      let i3 = this.shortSide = n2.add(new V(a2, { dir: `col`, align: `stretch`, w: manualTamPhapColumns(e2.inner() - 16).side, shrink: 0 }));
      this.buildSide(i3, true);
    } else if (u2) {
      let n2 = d2.add(new V(a2, { dir: `row`, align: `stretch`, gap: 12 })), r3 = n2.add(new V(a2, { dir: `col`, align: `stretch`, gap: 10, grow: 1, w: 0, pad: [10, 0, 0, 0] }));
      r3.add(this.head), r3.add(this.pan), this.buildSide(n2, true, () => e2.bodyMax(t2) - 28);
    } else {
      d2.add(this.head);
      let n2 = this.inline && !s2 && e2.inner() - 20 > 820, r3 = d2.add(new V(a2, n2 ? { dir: `row`, align: `stretch`, gap: 12 } : { dir: `col`, align: `stretch`, gap: 12 }));
      r3.add(this.pan), n2 && (this.pan.lay.grow = 1, this.pan.lay.w = 0), c2 && d2.add(new V(a2, { dir: `row`, justify: `center`, pad: [X(a2, 4), 0, 0, 0] })).add(this.pagesBox);
      let i3 = !n2 && M.dev === `tablet` ? () => e2.bodyMax(t2) - 20 - this.head.mh - 10 - this.pan.mh - 12 - (this.sysLine ? this.sysLine.mh + 10 : 0) : void 0;
      this.inline && this.buildSide(r3, n2, i3);
    }
    if (this.fitMap(), l2) {
      let t3 = e2.foot.add(new V(a2, { dir: `col`, align: `stretch`, gap: 6, grow: 1, shrink: 1 }));
      t3.add(this.gain.strip(a2));
      let n2 = t3.add(new V(a2, { dir: `row`, align: `center`, gap: 6 })), r3 = t3.add(new V(a2, { dir: `row`, align: `center`, gap: X(a2, 10), pad: [X(a2, 8), 0, 0, X(a2, 3)] })), i3 = r3.add(new V(a2, { w: X(a2, 52), h: X(a2, 52), shrink: 0 }));
      i3.onTap(() => {
        A.sfx(`click`, { gain: 0.4 }), this.openPop(i3);
      });
      let o3 = r3.add(new V(a2, { dir: `col`, align: `stretch`, gap: X(a2, 3), grow: 1, shrink: 1, w: 0, pad: [0, 0, 0, X(a2, 4)] })), s3 = r3.add(new V(a2, { dir: `row`, align: `center`, shrink: 0 })), c3 = r3.add(new V(a2, { dir: `col`, align: `stretch`, gap: X(a2, 6), shrink: 0 }));
      this.tray = { box: t3, draft: n2, pic: i3, picSig: ``, info: o3, acts: s3, stack: c3, sig: { d: ``, a: `` } };
    }
    let _2 = () => {
      this.st.tpDraft = {}, A.sfx(`close`, { gain: 0.4 });
    };
    for (let e3 of C) {
      let t3 = this.map.node(e3.id);
      t3 && nn(t3, `tpNode`, () => {
        let t4 = this.view();
        return !this.st.tpPicked && !Ar(t4) && this.next(t4) === e3.id;
      });
    }
    let y2 = (e3, t3) => new rn(a2, {}, nn(new q(a2, e3, { size: M.ctl, variant: `gold`, text: j(`ui.tp.confirm`), ...t3 ? { px: t3 } : {} }, () => this.confirm()), `tpSave`, () => !this.applyP.on)), b2 = (e3, t3) => new q(a2, e3, { size: M.ctl, variant: `line`, text: j(`ui.tp.cancel`), ...t3 ? { px: t3 } : {} }, _2);
    if (u2) {
      let e3 = this.side.add(new V(a2, { dir: `col`, align: `stretch`, gap: X(a2, 12), shrink: 0 })), t3 = e3.add(new V(a2, { dir: `row`, align: `center`, gap: X(a2, 8) })), n2 = t3.add(new B(a2, {}, { px: Y(a2, 15.9), weight: 700, color: U.title })), r3 = t3.add(new B(a2, {}, { px: Y(a2, 15.9), weight: 700, color: U.body }, `·`)), i3 = t3.add(new B(a2, {}, { px: Y(a2, 16.6), weight: 700, color: U.up })), o3 = e3.add(new V(a2, { dir: `row`, align: `center`, justify: `between` }));
      o3.add(b2({ w: X(a2, 114), h: X(a2, 37) }, Y(a2, 15.9)));
      let s3 = o3.add(y2({ w: X(a2, 159), h: X(a2, 47) }, Y(a2, 19.7)));
      this.foot = { nodes: [e3], draft: [n2], power: [i3, r3], ok: [s3] };
    } else if (this.tray) {
      let e3 = this.tray.draft, t3 = e3.add(new B(a2, {}, { px: Y(a2, 10.1), weight: 700, color: U.title })), n2 = e3.add(new B(a2, {}, { px: Y(a2, 10), weight: 700, color: U.up }));
      e3.add(new V(a2, { grow: 1 })), e3.add(b2({ w: X(a2, 70), h: X(a2, 25) }, Y(a2, 10.9)));
      let r3 = e3.add(y2({ w: X(a2, 70), h: X(a2, 25) }, Y(a2, 11.5))), i3 = this.tray.stack;
      i3.add(b2({ w: X(a2, 93), h: X(a2, 25) }, Y(a2, 10.9)));
      let o3 = i3.add(y2({ w: X(a2, 93), h: X(a2, 26) }, Y(a2, 12.5)));
      this.foot = { nodes: [], draft: [t3], power: [n2], ok: [r3, o3] };
    } else {
      let t3 = e2.foot, n2 = t3.add(new B(a2, {}, { px: a2.fs(`sm`), weight: 700, color: U.title })), r3 = t3.add(new B(a2, {}, { px: a2.fs(`sm`), weight: 500, color: U.title })), i3 = t3.add(new V(a2, { grow: 1 })), o3 = t3.add(b2({})), s3 = t3.add(y2({}));
      this.foot = { nodes: [n2, r3, i3, o3, s3], draft: [n2], power: [r3], ok: [s3] };
    }
    let x2 = this.foot.ok;
    this.stops.push(ct(() => {
      for (let e3 of x2) e3.child.set({ busy: this.applyP.on });
    })), e2.scene.events.on(Jn.Scenes.Events.POST_UPDATE, this.onPost), e2.scene.scale.on(`resize`, this.fitMap, this);
    let S2 = ``;
    this.stops.push(ct(() => {
      let e3 = kr();
      if (e3 !== S2) {
        let t3 = !S2;
        S2 = e3, t3 || n(() => {
          this.st.tpDraft = {};
        });
      }
    }));
    let w2 = Q().cur;
    this.stops.push(ct(() => {
      let e3 = Q().cur;
      e3 !== w2 && (w2 = e3, n(() => {
        this.st.tpView = e3;
      }));
    }));
  }
  buildSide(e2, t2, n2) {
    let r2 = this.r, i2 = M.short;
    if (this.col) {
      let t3 = this.side = e2.add(new wi(r2, { dir: `col`, align: `stretch`, w: X(r2, Si), shrink: 0, gap: X(r2, 21) }, `tp-side`, null, n2 ?? (() => 280)));
      t3.add(this.tools), this.sc = t3.add(new St(r2, { grow: 1, shrink: 1 }, { gutter: false, content: { dir: `col`, align: `stretch`, gap: 0, pad: 0 } })), this.detail = this.sc.content.add(new V(r2, { dir: `col`, align: `stretch`, gap: X(r2, 4) }));
      let i3 = t3.add(new V(r2, { dir: `col`, align: `stretch`, gap: X(r2, 8), shrink: 0 }));
      for (let e3 of [`sat`, `ho`, `thuat`]) {
        let t4 = i3.add(new bi(r2, e3, false, () => this.choose(Sr[e3].id, t4)));
        this.branches.push(t4);
      }
      t3.add(this.gain.strip(r2, { shrink: 0 })), this.acts = t3.add(new V(r2, { dir: `col`, align: `center`, gap: 6, shrink: 0 }));
      return;
    }
    let a2 = { dir: `col`, align: `stretch`, ...t2 && !i2 ? { w: xi, shrink: 0 } : {}, ...i2 ? { grow: 1, shrink: 1 } : {} };
    this.side = e2.add(n2 ? new wi(r2, a2, `tp-side`, dn, n2) : t2 && !i2 ? new Ci(r2, a2, `tp-side`, dn) : new z(r2, a2, `tp-side`, dn));
    let o2 = this.side, s2 = t2 || i2 || !!n2, c2 = { dir: `col`, align: `stretch`, gap: i2 ? 6 : 8, pad: i2 ? [8, 10, 22, 10] : 12 };
    if (s2 ? (this.sc = o2.add(new St(r2, { grow: 1, shrink: 1 }, { content: c2 })), this.detail = this.sc.content.add(new V(r2, { dir: `col`, align: `stretch`, gap: 8 }))) : this.detail = o2.add(new V(r2, c2)).add(new V(r2, { dir: `col`, align: `stretch`, gap: 8 })), !i2) {
      let e3 = o2.add(new V(r2, { dir: n2 ? `row` : `col`, align: `stretch`, gap: n2 ? 12 : 6, pad: [4, 12, 0, 12], shrink: 0 }));
      for (let t3 of [`sat`, `ho`, `thuat`]) {
        let i3 = e3.add(new bi(r2, t3, false, () => this.choose(Sr[t3].id, i3)));
        n2 && (i3.lay.grow = 1, i3.lay.w = 0), this.branches.push(i3);
      }
    }
    let l2 = o2.add(new V(r2, { dir: `col`, align: `stretch`, minH: Tt(r2, M.ctl) + (i2 ? 14 : 20), shrink: 0 }));
    l2.add(this.gain.strip(r2, { pad: i2 ? [6, 10, 0, 10] : [8, 12, 0, 12] })), this.acts = l2.add(new V(r2, { dir: `col`, align: `stretch`, gap: i2 ? 6 : 8, pad: i2 ? [6, 10, 8, 10] : [8, 12, 12, 12] }));
  }
  fitMap() {
    let e2 = this.w, t2 = M.short, n2 = M.narrow, r2 = e2.inner() - (t2 ? 16 : this.col ? 10 : 20), i2, a2 = 1, o2 = false;
    if (t2 && this.shortSide) {
      let e3 = manualTamPhapColumns(r2);
      this.inline = e3.side > 0, this.shortSide.shown = this.inline;
      this.shortSide.lay.w !== e3.side && (this.shortSide.lay.w = e3.side, this.r.dirty()), i2 = e3.map;
    } else i2 = n2 ? r2 : this.inline && r2 > 820 ? r2 - (this.col ? X(this.r, Si) : xi) - 12 : r2;
    let s2 = Math.max(n2 ? 1 : 280, Math.floor(i2));
    if (!n2) {
      this.head.measure();
      let e3 = this.sysLine && !this.col ? (this.sysLine.measure(), this.sysLine.mh + 10) : 0, t3 = (M.dev === `tablet` ? this.w.bodyMax(this.host) - this.head.mh - 32 : Math.min(ri() - 86, 680) - 216) - e3;
      for (a2 = 1.15; a2 > 0.74 && this.map.measureAt(s2, a2) > t3; a2 -= 0.03) ;
    } else if (t2) {
      this.head.measure();
      let e3 = ri() - 192 - 16 - this.head.mh - 8;
      if (this.map.measureAt(s2, 1) > e3) for (o2 = true, a2 = 1; a2 > 0.7 && this.map.measureAt(s2, a2, true) > e3; a2 -= 0.03) ;
    }
    t2 && s2 !== this.map.size && (this.top = true), this.map.setSize(s2, Math.round(a2 * 100) / 100, o2);
    let c2 = this.view();
    this.map.sync(c2, this.pickId(c2), this.inline || !!this.tray || this.st.tpPop, this.surge, this.next(c2));
  }
  view() {
    return Or(this.st.tpView, this.st.tpDraft);
  }
  pickId(e2 = this.view()) {
    return this.st.tpPicked ?? this.next(e2) ?? Lr(e2);
  }
  add(e2) {
    let t2 = this.view();
    if (!Nr(t2, e2)) {
      A.sfx(`error`, { gain: 0.5 });
      return;
    }
    this.st.tpPicked = e2.id, this.st.tpDraft = Fr(t2, e2), A.sfx(e2.kind === `key` ? `root-talent` : `root-up`, { gain: 0.6 }), e2.kind === `key` && this.map.flash();
  }
  unadd(e2) {
    let t2 = Ir(this.view(), e2);
    if (!t2) {
      A.sfx(`error`, { gain: 0.5 });
      return;
    }
    this.st.tpDraft = t2, A.sfx(`click`, { gain: 0.4 });
  }
  choose(e2, t2) {
    this.st.tpPicked = e2, !this.inline && !this.tray && this.openPop(t2);
  }
  tap(e2, t2) {
    (this.inline || this.tray) && (this.st.tpPicked || !en(`tamPhapAction`)) && this.pickId() === e2.id && Nr(this.view(), e2) ? this.add(e2) : (this.choose(e2.id, t2), A.sfx(`click`, { gain: 0.4 }));
  }
  focus(e2) {
    A.sfx(`click`, { gain: 0.4 }), e2 !== this.fb && (this.fb = this.map.focus = e2, this.map.relayout(), this.top = true, qe() || (this.map.c.setAlpha(0.35), this.w.scene.tweens.add({ targets: this.map.c, alpha: 1, duration: 220, ease: `Sine.easeOut` })), this.sync());
  }
  next(e2) {
    if (!e2.editable || e2.free <= 0) return null;
    for (let [t2, n2] of k[e2.sect]?.pve ?? []) {
      let r2 = m[t2];
      if (r2 && $(e2, t2) < n2 && Nr(e2, r2)) return t2;
    }
    return null;
  }
  confirm() {
    let e2 = this.st.tpDraft;
    if (!Object.keys(e2).length) return;
    let t2 = kr();
    this.applyP.run(() => {
      this.gain.arm(), F(`tpApply`, { add: e2 });
    }, { until: () => kr() !== t2, then: (e3) => {
      this.gain.then(e3), e3 && tn(`tamPhapAction`);
    } }) && (A.sfx(`claim`, { gain: 0.6 }), or(`manual`), qe() || (this.surge = true, this.surgeTimer?.remove(), this.surgeTimer = this.w.scene.time.delayedCall(900, () => {
      this.surgeTimer = null, this.surge = false, this.sync();
    })));
  }
  autoN(e2) {
    if (en(`tamPhapAction`) || !e2.editable || e2.free < 2 || Ar(e2) || e2.view >= e2.owned) return 0;
    let t2 = O(e2.base, E(e2.base, e2.ctx, `pve`), e2.ctx);
    return t2 ? D(t2) - D(e2.base) : 0;
  }
  goAuto() {
    let e2 = this.view(), t2 = E(e2.base, e2.ctx, `pve`);
    if (!this.autoN(e2) || !Object.keys(t2).length) {
      A.sfx(`error`, { gain: 0.5 });
      return;
    }
    let n2 = kr();
    this.applyP.run(() => {
      this.gain.arm(), F(`tpApply`, { add: t2 });
    }, { until: () => kr() !== n2, then: this.gain.then }) && (A.sfx(`claim`, { gain: 0.6 }), or(`recommend`));
  }
  suggest(e2) {
    pt();
    let t2 = this.view(), n2 = E(t2.base, t2.ctx, e2);
    this.st.tpDraft = n2, this.st.tpPicked = `root`, !this.inline && !this.tray && Object.keys(n2).length && this.openPop(this.sugBtn), A.sfx(Object.keys(n2).length ? `root-up` : `error`, { gain: 0.5 });
  }
  suggestPop() {
    let e2 = this.view().sect, t2 = this.tall, n2 = !Yr() && !Q().free && !Xr(), r2 = !this.col && !t2;
    if (this.col || t2 || !M.short) {
      let i2 = (e3, n3) => t2 ? n3 : e3, a2 = null, o2 = K(this.sugBtn), s2 = this.col && this.side ? K(this.side).x : null, c2 = r2 && this.side ? K(this.side) : null, l2 = s2 === null ? c2 ? { x: Math.min(c2.x, o2.x), y: o2.y, w: o2.x + o2.w - Math.min(c2.x, o2.x), h: o2.h } : o2 : { x: s2, y: o2.y, w: 2 * (o2.x + o2.w / 2 - s2), h: o2.h };
      bt(this.w.scene, l2, (t3, r3) => {
        a2 = xt(t3, r3), t3.lay.w = Math.round(X(r3, i2(320, 358))), t3.lay.align = `stretch`;
        let o3 = t3.add(new z(r3, { dir: `col`, align: `stretch`, gap: X(r3, i2(9, 5)), pad: [X(r3, i2(10, 7)), X(r3, i2(14, 7)), X(r3, i2(14, 8)), X(r3, i2(14, 7))] }, `pop-face`, yt)), s3 = o3.add(new V(r3, { dir: `row`, align: `center`, gap: X(r3, i2(9, 6)), pad: [0, 0, 0, X(r3, i2(4, 6))] }));
        s3.add(new W(r3, X(r3, i2(28, 16)), `sparkles`)), s3.add(new B(r3, { shrink: 1 }, { px: Y(r3, i2(17.5, 10.6)), weight: 800, color: U.title }, j(`ui.tp.suggest`))), s3.add(new V(r3, { grow: 1 })), s3.add(new _t(r3, {}, pt)), o3.add(new J(r3, { pad: [0, X(r3, i2(4, 4))] }, { px: Y(r3, i2(14, 8.4)), weight: 500, color: U.body }, j(`ui.tp.suggestSub`, { sect: P.sect(e2) }), 1.4));
        for (let [e3, t4, n3] of [[`crossed-swords`, j(`ui.tp.suggestPve`), `pve`], [`sword-clash`, j(`ui.tp.suggestPvp`), `pvp`]]) o3.add(new q(r3, { h: X(r3, i2(45, 27)), justify: `start` }, { variant: `line`, icon: e3, text: t4, px: Y(r3, i2(18.3, 10.7)), iconSize: X(r3, i2(34, 18)), dims: { pad: [0, X(r3, i2(16, 11))], gap: X(r3, i2(22, 12)) } }, () => this.suggest(n3)));
        n2 && o3.add(new q(r3, {}, { size: M.row, variant: `line`, icon: `tay-tam-dan`, text: j(`ui.tp.buyPill`) }, () => {
          pt(), xe(`treasure`, true);
        }));
      }, 320, { dim: false, side: r2, align: s2 === null ? void 0 : `start`, gap: X(this.r, 12), placed: (...e3) => a2?.(...e3) });
      return;
    }
    fn(this.w.scene, K(this.sugBtn), (t3, r3, i2) => {
      t3.add(new J(i2, {}, { px: i2.fs(`xs`), weight: 500, color: U.body }, j(`ui.tp.suggestSub`, { sect: P.sect(e2) }))), t3.add(new Dt(i2, {}, { icon: `crossed-swords`, title: j(`ui.tp.suggestPve`) }, () => this.suggest(`pve`))), t3.add(new Dt(i2, {}, { icon: `sword-clash`, title: j(`ui.tp.suggestPvp`) }, () => this.suggest(`pvp`))), n2 && t3.add(new q(i2, {}, { size: M.row, variant: `line`, icon: `tay-tam-dan`, text: j(`ui.tp.buyPill`) }, () => {
        pt(), xe(`treasure`, true);
      }));
    }, { width: 260, place: `down` });
  }
  openPop(e2) {
    Ht(this.w.scene, K(e2), { width: 340, title: j(`ui.skill.tabTamPhap`), icon: `yin-yang` }, (e3, t2, n2) => {
      let r2 = e3.add(new V(n2, { dir: `col`, align: `stretch`, gap: 8 })), i2 = t2.add(new V(n2, { dir: `col`, align: `stretch`, grow: 1, gap: 8 }));
      this.pop = { detail: r2, acts: i2, sig: { d: ``, a: `` } };
    }), this.st.tpPop = true, this.sync();
  }
  makePill(e2) {
    let t2 = this.r, n2 = M.narrow;
    this.chip.clear();
    let r2 = this.chip.add(new Rt(t2, {}, { label: e2, n: 0, big: !n2 })), i2 = e2 === j(`ui.tp.points`);
    if (this.tall) {
      let e3 = 0;
      for (let n3 of r2.kids) n3 instanceof ut ? n3.style({ px: Y(t2, i2 ? e3++ ? 9.4 : 9.1 : 10.3), weight: 800 }) : n3 !== r2.tail && (n3.lay.w = n3.lay.h = X(t2, 14));
    }
    return this.spentL = n2 && !this.tall ? null : r2.tail.add(new B(t2, { pad: [0, 0, 0, this.tall ? 0 : 4] }, { px: this.tall ? Y(t2, 9.5) : t2.fs(`sm`), weight: 700, color: U.sub })), r2;
  }
  fitHead() {
    if (M.narrow || this.head instanceof Kt) return false;
    let e2 = this.w.inner() - 20, t2 = this.tight;
    for (; this.tight < 2 && (this.head.measure(), this.head.mw > e2); ) ++this.tight === 1 ? this.sugBtn.set({ text: j(`ui.tp.suggestShort`) }) : this.pill = this.makePill(j(`ui.tp.pointsShort`));
    return this.tight === 2 && t2 < 2;
  }
  sync() {
    let e2 = this.st, t2 = this.view(), r2 = this.r, i2 = t2.owned, a2 = Q().cur, o2 = this.pickId(t2), s2 = m[o2] ?? m.root, c2 = Ar(t2), l2 = D(t2.page), u2 = l2 + t2.free;
    if (n(() => {
      let e3 = {};
      for (let n2 of C) e3[n2.id] = $(t2, n2.id);
      if (t2.view === this.lastView) for (let t3 of C) e3[t3.id] > (this.last[t3.id] ?? 0) && this.map.burst(t3.id);
      this.last = e3, this.lastView = t2.view;
    }), this.col && this.sysLine) {
      let e3 = this.w.body.content.kids.find((e4) => e4 instanceof kt), t3 = -Math.round((e3?.mh || 46) + (this.w.body.content.lay.gap ?? 10)), n2 = this.sysLine.lay.abs;
      n2.y !== t3 && (n2.y = t3, r2.dirty());
    }
    this.pill.n = t2.free, this.tall && l2 > 0 !== this.pillLong && n(() => {
      this.pillLong = l2 > 0, this.pill = this.makePill(j(l2 > 0 ? `ui.tp.points` : `ui.tp.pointsShort`)), this.pill.n = t2.free;
    }), this.spentL && (this.spentL.text = `· ${j(`ui.tp.spent`, { n: l2, total: u2 })}`, this.spentL.shown = !this.tall || l2 > 0);
    let d2 = Array.from({ length: ae }, (e3, t3) => [String(t3), M.short || M.dev === `tablet` ? String(t3 + 1) : j(`ui.tp.page`, { i: t3 + 1 }), t3 < i2 ? t3 === a2 ? `check-mark` : void 0 : `padlock`]), f2 = JSON.stringify(d2);
    f2 !== this.pagesSig && n(() => {
      this.pagesSig = f2, this.pagesBox.clear();
      let t3 = this.tall ? { fit: { h: X(r2, 17), w: X(r2, 54), px: Y(r2, 8.3), icon: X(r2, 9) } } : {};
      this.pages = this.pagesBox.add(new It(r2, this.tall ? { gap: X(r2, 10) } : {}, d2, String(e2.tpView), (e3) => {
        this.st.tpView = +e3, this.st.tpDraft = {}, pt();
      }, { size: `sm`, look: `ink`, ...t3 }));
    }), this.pages.value = String(e2.tpView), this.pagesBox.shown = i2 > 1 || Ce(N) >= lr, this.tools.shown = t2.editable;
    let p2 = !en(`tamPhapAction`) && t2.editable && t2.free > 0 && !c2 && this.autoN(t2) < 2;
    p2 !== this.sugB.on && (this.sugB.set(p2), p2 && this.sugB.pulse());
    let h2 = Yr(), g2 = Xr(), _2 = Q().free, v2 = D(t2.base);
    this.resetBox.shown = this.col || v2 > 0;
    let y2 = `${j(`ui.tp.reset`)}${!h2 && !_2 && g2 ? ` ×${g2}` : ``}`;
    y2 !== this.resetText && n(() => {
      this.resetText = y2, this.resetBox.clear();
      let e3 = this.tall ? { px: Y(r2, 8.7), iconSize: Ti(r2, 10), dims: { pad: [0, X(r2, 5)], gap: X(r2, 3) } } : {}, t3 = { size: M.row, variant: `line`, icon: `tay-tam-dan`, text: y2, ...e3 }, n2 = this.col ? { armHint: (e4) => {
        this.resetBtn?.set({ text: e4 ? j(`ui.tp.resetConfirm`) : y2, variant: e4 ? `danger` : `line` });
      }, px: Y(r2, 13.1), iconSize: X(r2, 19), dims: { pad: [0, X(r2, 17)], gap: X(r2, 8) } } : {};
      if (M.narrow || this.head instanceof Kt) {
        let e4 = new q(r2, this.tall ? { h: X(r2, 21) } : {}, t3, () => {
          let t4 = kr();
          Pt(r2.scene, K(e4), { title: j(`ui.tp.resetConfirm`), confirmLabel: j(`ui.tp.reset`), icon: `tay-tam-dan`, danger: true, body: (e5, t5, n3, r3) => e5.add(Bt(t5, r3, Zr(), U.body)), onconfirm: () => {
            pt(), t4 === kr() && (Yr() || Q().free || Xr()) && F(`tpReset`, {});
          } });
        });
        this.resetBtn = this.resetBox.add(e4);
      } else this.resetBtn = this.resetBox.add(new At(r2, {}, { ...t3, confirm: j(`ui.tp.resetConfirm`), ...n2 }, () => F(`tpReset`, {})));
      if (this.col) {
        let e4 = { pad: [0, X(r2, 16)], gap: X(r2, 11) };
        this.sugBtn.set({ text: j(`ui.tp.suggest`), dims: e4 }), this.tools.measure(), this.tools.mw > X(r2, Si) && this.sugBtn.set({ text: j(`ui.tp.suggestShort`), dims: { ...e4 } });
      }
    }), this.resetBtn.set({ disabled: !h2 && !_2 && !g2 || !v2, reason: v2 ? Zr() : j(`ui.tp.resetNoSpent`) }), n(() => this.fitHead()) && (this.pill.n = t2.free, this.spentL && (this.spentL.text = `· ${j(`ui.tp.spent`, { n: l2, total: u2 })}`));
    for (let [e3, n2] of [`sat`, `ho`, `thuat`].entries()) this.branches.filter((t3, n3) => n3 % 3 === e3).forEach((e4) => e4.set(Jr(t2, n2), $(t2, Sr[n2].id) > 0));
    if (this.col && this.side) {
      let e3 = X(r2, c2 > 0 && s2.kind === `root` ? 15 : 21);
      this.side.lay.gap !== e3 && (this.side.lay.gap = e3, r2.dirty());
    }
    this.detail && (this.col ? this.fillCol(this.detail, t2, s2, this.sideSig) : this.fill(this.detail, t2, s2, this.sideSig, false)) && this.sc?.keyed(s2.id);
    let b2 = this.autoN(t2) >= 2;
    this.acts && (this.fillActs(this.acts, t2, s2, this.sideSig, true, this.col ? this.bigLook() : void 0), this.acts.shown = Rr(t2, s2) || b2), this.tray && (this.fillTray(t2, s2), this.fillActs(this.tray.acts, t2, s2, this.tray.sig, true, this.bigLook()), this.tray.acts.shown = (Rr(t2, s2) || b2) && !(c2 > 0 && s2.kind === `root`)), this.pop && (this.fill(this.pop.detail, t2, s2, this.pop.sig, true), this.fillActs(this.pop.acts, t2, s2, this.pop.sig));
    let x2 = Br(t2), S2 = this.foot;
    for (let e3 of S2.nodes) e3.shown = c2 > 0;
    if (this.tray) {
      let e3 = s2.kind === `root`;
      this.tray.draft.shown = c2 > 0 && !e3, this.tray.stack.shown = c2 > 0 && e3;
    }
    for (let e3 of S2.ok) {
      let t3 = e3.shown && e3.parent.shown && c2 > 0;
      t3 && !e3.on ? (e3.set(true), e3.pulse()) : t3 || e3.set(false);
    }
    for (let e3 of S2.draft) e3.text = j(`ui.tp.draft`, { n: c2 });
    S2.power.forEach((e3) => {
      e3.shown = c2 > 0 && !!x2;
    }), S2.power[0].text = x2 ? j(`ui.tp.powerDelta`, { d: `${x2 > 0 ? `+` : `−`}${de(Math.abs(x2))}` }) : ``, S2.power[0].style({ color: x2 > 0 ? U.up : U.down }), M.short || M.dev === `tablet` ? n(() => this.fitMap()) : this.map.sync(t2, o2, this.inline || !!this.tray || e2.tpPop, this.surge, this.next(t2));
  }
  fill(e2, t2, n2, r2, i2) {
    let a2 = e2.root, o2 = t2.sect, s2 = $(t2, n2.id), c2 = t2.draft[n2.id] ?? 0, l2 = n2.kind === `root` ? qr(t2) : null, u2 = Mr(t2, n2), d2 = Kr(o2, u2), f2 = JSON.stringify([n2.id, s2, c2, t2.editable, t2.free, t2.view, t2.owned, l2, M.short, d2]);
    if (r2.d === f2) return false;
    r2.d = f2, e2.clear();
    let p2 = $r(n2), m2 = e2.add(new V(a2, { dir: `row`, align: `center`, gap: 12 }));
    m2.add(Ei(a2, n2, o2, 64));
    let h2 = m2.add(new V(a2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1 })), _2 = j(`ui.tp.kind.${n2.kind}`), v2 = Z(o2, n2);
    if ((n2.branch || _2 !== v2) && h2.add(new B(a2, {}, { px: a2.fs(`xs`), weight: 700, color: p2 }, `${n2.branch ? `${j(`ui.tp.branch.${n2.branch}`)} · ` : ``}${_2}`)), h2.add(new J(a2, {}, { px: a2.fs(`xl`), weight: 700, color: U.title }, v2, 1.25)), n2.max > 0 && h2.add(new B(a2, {}, { px: a2.fs(`xs`), weight: 500, color: U.body }, `${j(`ui.tp.rank`, { r: s2, max: n2.max })}${n2.kind === `core` ? ` · ${j(`ui.tp.coreLv`, { lv: g[s2] ?? 0 })}` : ``}`)), n2.id === this.next(t2) && h2.add(new V(a2, { pad: [3, 0, 0, 0] })).add(new wt(a2, {}, { text: j(`ui.tp.suggest`), icon: `sparkles`, color: I.gold700, soft: true })), n2.max > 1 && e2.add(new G(a2, { h: 6 }, (e3, t3, r3, i3) => {
      let a3 = Math.ceil(n2.max / 2), o3 = (r3 - ((n2.max - 1) * 3 * t3 + 5 * t3)) / n2.max, l3 = 0;
      for (let r4 = 0; r4 < n2.max; r4++) e3.fillStyle = r4 < s2 - c2 ? p2 : r4 < s2 ? I.jade400 : I.sky150, e3.beginPath(), e3.roundRect(l3, 0, o3, i3, Math.min(4 * t3, o3 / 2)), e3.fill(), l3 += o3 + 3 * t3 + (r4 + 1 === a3 ? 5 * t3 : 0);
    })).update(`${s2}|${c2}`), n2.kind === `root`) this.rootFx(e2, t2, l2);
    else if (n2.kind === `core`) {
      let r3 = Cr(o2, n2.id);
      r3 && (e2.add(new J(a2, {}, { px: a2.fs(`sm`), weight: 500, color: U.title }, P.skillDesc(r3.id))), e2.add(Dn(a2, r3, Math.max(1, g[s2] ?? 1), s2 > 0 && s2 < n2.max ? g[s2 + 1] : void 0, void 0, void 0, true)), s2 < n2.max && e2.add(new J(a2, {}, { px: a2.fs(`xs`), weight: 500, color: U.body }, j(`ui.tp.coreNext`, { lv: g[s2 + 1] ?? 0, n: jr(t2, n2) }))));
    } else {
      n2.per && e2.add(new un(a2, {})).set(_i(o2, n2.per, s2, n2.max));
      let t3 = Object.keys(n2.mods ?? {}).length || n2.proc || n2.skill || n2.lowHp || n2.fullHp || n2.mpGuard ? e2.add(new Ot(a2, {}, { label: !i2 && M.dev === `tablet` ? void 0 : j(`ui.tp.kind.${n2.kind}`), tone: p2, bare: true })) : null;
      if (t3) {
        for (let e3 of Vr(o2, n2.mods ?? {})) t3.rows.add(Mn(a2, p2, e3, { padY: 4 }));
        if (n2.proc && t3.rows.add(Mn(a2, p2, `⚡ ${j(`ui.tp.proc.${n2.id}`)}`, { padY: 4, color: I.gold700 })), n2.skill && (t3.rows.add(Mn(a2, p2, Ur(n2.skill), { padY: 4 })), n2.skill.when !== `all` && !n2.skill.dotDur)) {
          let e3 = Gr(o2, n2.skill);
          t3.rows.add(new V(a2, { dir: `row`, pad: [2, 0] })).add(new wt(a2, {}, { text: e3 ? j(`ui.tp.fit`, { n: e3 }) : j(`ui.tp.fitNone`), tone: e3 ? `success` : `muted` }));
        }
        n2.lowHp && t3.rows.add(Mn(a2, p2, j(`ui.tip.lowHp`, { pct: Qt(0.5) }), { padY: 4, px: a2.fs(`xs`), color: U.sub })), n2.mpGuard && t3.rows.add(Mn(a2, p2, Wr(n2), { padY: 4 })), n2.fullHp && t3.rows.add(Mn(a2, p2, j(`ui.tip.fullHp`, { pct: Qt(0.9) }), { padY: 4, px: a2.fs(`xs`), color: U.sub })), Rn(t3);
      }
      n2.max > 1 && e2.add(new J(a2, {}, { px: a2.fs(`xs`), weight: 500, color: U.body }, j(`ui.tp.auraHint`, { half: Math.ceil(n2.max / 2), max: n2.max }))), n2.kind === `key` && e2.add(new J(a2, {}, { px: a2.fs(`xs`), weight: 500, color: U.body }, `${j(`ui.tp.lore.${n2.id}`)} ${j(`ui.tp.keyNote`)}`));
    }
    return !i2 && n2.kind !== `root` && t2.editable && !Nr(t2, n2) && d2 && e2.add(new J(a2, {}, { px: a2.fs(`xs`), weight: 700, color: u2 === `max` ? U.up : U.down }, d2)), !i2 && t2.view >= t2.owned && e2.add(new J(a2, {}, { px: a2.fs(`sm`), weight: 500, color: U.warn }, j(`ui.tp.pageLockTip`, { i: t2.view + 1, cost: de(ne[t2.view] ?? 0) }))), true;
  }
  rootFx(e2, t2, n2) {
    let r2 = e2.root;
    if (n2.empty) {
      if (e2.add(new J(r2, {}, { px: r2.fs(`sm`), weight: 500, color: U.title }, j(`ui.tp.rootDesc`))), e2.add(new J(r2, {}, { px: r2.fs(`xs`), weight: 500, color: U.body }, j(`ui.tp.empty`))), t2.editable && t2.free > 0) {
        let t3 = e2.add(new V(r2, { dir: `col`, align: `start`, gap: 6 }));
        t3.add(new q(r2, {}, { size: M.ctl, variant: `gold`, icon: `sparkles`, text: j(`ui.tp.suggestPve`) }, () => this.suggest(`pve`))), t3.add(new q(r2, {}, { size: M.ctl, variant: `line`, icon: `sword-clash`, text: j(`ui.tp.suggestPvp`) }, () => this.suggest(`pvp`)));
      }
    } else {
      let t3 = e2.add(new Ot(r2, {}, { label: j(`ui.tp.sum`), tone: I.gold700, bare: true }));
      for (let e3 of [...n2.mods, ...n2.rules]) t3.rows.add(Mn(r2, I.gold700, e3, { padY: 4 }));
      for (let e3 of n2.procs) t3.rows.add(Mn(r2, I.gold700, `⚡ ${e3}`, { padY: 4, color: I.gold700 }));
      if (Rn(t3), n2.cores.length) {
        let t4 = e2.add(new Ot(r2, {}, { label: j(`ui.tp.kind.core`), tone: I.gold700, bare: true }));
        for (let e3 of n2.cores) t4.rows.add(Mn(r2, I.gold700, e3, { padY: 4 }));
        Rn(t4);
      }
    }
  }
  bigLook() {
    let e2 = this.r;
    return this.tall ? { w: X(e2, 84), h: X(e2, 49), px: Y(e2, 14.1), cpx: Y(e2, 14.3), ic: X(e2, 18), solo: true } : { w: X(e2, Si), h: X(e2, 65), px: Y(e2, 22), cpx: Y(e2, 25), ic: X(e2, 28) };
  }
  fxOf(e2, t2) {
    let n2 = e2.sect, r2 = $(e2, t2.id), i2 = [], o2 = [], s2 = ``, l2 = a[n2].dmgType === `phys` ? `patkPct` : `matkPct`, u2 = (e3) => e3 === `atkPct` ? l2 : e3;
    if (t2.kind === `core`) {
      let e3 = Cr(n2, t2.id);
      if (!e3) return { rows: i2, lines: o2, desc: s2 };
      let a2 = Math.max(1, g[r2] ?? 1), l3 = r2 > 0 && r2 < t2.max ? g[r2 + 1] : void 0, u3 = c(e3, a2), d2 = l3 ? c(e3, l3) : null;
      for (let [e4, t3] of Object.entries(u3)) {
        let [n3, r3] = Oi(e4, t3);
        i2.push({ k: n3, a: r3, b: d2 ? Oi(e4, d2[e4] ?? 0)[1] : void 0 });
      }
      for (let t3 of Vn(e3, a2, l3).slice(Object.keys(u3).length)) o2.push(t3.next ? `${t3.text} → ${t3.next}` : t3.text);
      s2 = P.skillDesc(e3.id);
    } else {
      for (let [e3, n3] of Object.entries(t2.per ?? {})) {
        let a2 = u2(e3), o3 = n3, [s3, c2] = Oi(a2, o3 * Math.max(1, r2));
        i2.push(r2 === 0 ? { k: s3, a: c2 } : { k: s3, a: c2, b: r2 < t2.max ? Oi(a2, o3 * (r2 + 1))[1] : void 0 });
      }
      for (let [e3, n3] of Object.entries(t2.mods ?? {})) {
        let [t3, r3] = Oi(u2(e3), n3);
        i2.push({ k: t3, a: r3 });
      }
      if (t2.proc && o2.push(`⚡ ${j(`ui.tp.proc.${t2.id}`)}`), t2.skill && (o2.push(Ur(t2.skill)), t2.skill.when !== `all` && !t2.skill.dotDur)) {
        let e3 = Gr(n2, t2.skill);
        o2.push(e3 ? j(`ui.tp.fit`, { n: e3 }) : j(`ui.tp.fitNone`));
      }
      t2.lowHp && o2.push(j(`ui.tip.lowHp`, { pct: Qt(0.5) })), t2.mpGuard && o2.push(Wr(t2)), t2.fullHp && o2.push(j(`ui.tip.fullHp`, { pct: Qt(0.9) })), t2.kind === `key` && (s2 = `${j(`ui.tp.lore.${t2.id}`)} ${j(`ui.tp.keyNote`)}`);
    }
    return { rows: i2, lines: o2, desc: s2 };
  }
  sumPairs(e2) {
    return Object.entries(T(e2.page, e2.sect)).filter(([, e3]) => e3).map(([e3, t2]) => Oi(e3, t2));
  }
  fillCol(e2, t2, n2, r2) {
    let i2 = e2.root, a2 = t2.sect, o2 = $(t2, n2.id), s2 = t2.draft[n2.id] ?? 0, c2 = n2.kind === `root` ? qr(t2) : null, l2 = Mr(t2, n2), u2 = Kr(a2, l2), d2 = JSON.stringify([`col`, n2.id, o2, s2, t2.editable, t2.free, t2.view, t2.owned, c2, u2]);
    if (r2.d === d2) return false;
    r2.d = d2, e2.clear();
    let f2 = n2.kind === `root`, p2 = e2.add(new V(i2, { dir: `row`, align: `center`, gap: X(i2, f2 ? 16 : 6) })), m2 = X(i2, f2 ? 70 : 93);
    p2.add(Ei(i2, n2, a2, m2));
    let h2 = p2.add(new V(i2, { dir: `col`, align: `stretch`, gap: X(i2, 3), grow: 1, shrink: 1 })), _2 = j(`ui.tp.kind.${n2.kind}`), v2 = Z(a2, n2);
    if ((n2.branch || _2 !== v2) && h2.add(new B(i2, {}, { px: Y(i2, 12.4), weight: 700, color: $r(n2) }, `${n2.branch ? `${j(`ui.tp.branch.${n2.branch}`)} · ` : ``}${_2}`)), h2.add(new J(i2, {}, { px: Y(i2, f2 ? 20.6 : 17), weight: 800, color: U.title }, v2, 1.2)), n2.max > 0) {
      h2.add(new B(i2, {}, { px: Y(i2, 14.4), weight: 500, color: U.body }, `${j(`ui.tp.rank`, { r: o2, max: n2.max })}${n2.kind === `core` ? ` · ${j(`ui.tp.coreLv`, { lv: g[o2] ?? 0 })}` : ``}`));
      let e3 = X(i2, Si) - m2 - X(i2, 6), t3 = X(i2, 6.5), r3 = Math.min(X(i2, 19), (e3 - (n2.max - 1) * t3) / n2.max);
      h2.add(new V(i2, { dir: `row`, pad: [X(i2, 4), 0, 0, 0] })).add(new Di(i2, r3, t3)).set(n2.max, o2, s2);
    }
    if (f2 && c2.empty) this.rootFx(e2, t2, c2);
    else if (f2) {
      let n3 = (t3) => {
        let n4 = e2.add(new V(i2, { dir: `row`, align: `center`, gap: X(i2, 7), pad: [X(i2, 4), 0, 0, 0] }));
        n4.add(Nt(i2, X(i2, 15))), n4.add(new B(i2, {}, { px: Y(i2, 17), weight: 700, color: U.title }, t3));
      };
      n3(j(`ui.tp.sum`));
      let r3 = e2.add(new V(i2, { dir: `col`, align: `stretch`, gap: 0 }));
      for (let [e3, n4] of this.sumPairs(t2)) {
        let t3 = r3.add(new V(i2, { dir: `row`, align: `center`, gap: X(i2, 10), pad: [0, 0, 0, X(i2, 3)] }));
        t3.add(new B(i2, { shrink: 1 }, { px: Y(i2, 14.4), weight: 700, color: U.title }, e3)), t3.add(new B(i2, {}, { px: Y(i2, 18), weight: 800, color: U.up }, n4));
      }
      for (let e3 of c2.rules) r3.add(new J(i2, { pad: [X(i2, 2), 0, 0, X(i2, 3)] }, { px: Y(i2, 13.5), weight: 600, color: U.body }, e3, 1.3));
      for (let e3 of c2.procs) r3.add(new J(i2, { pad: [X(i2, 2), 0, 0, X(i2, 3)] }, { px: Y(i2, 13.5), weight: 600, color: I.gold700 }, `⚡ ${e3}`, 1.3));
      if (c2.cores.length) {
        n3(j(`ui.tp.kind.core`));
        for (let t3 of c2.cores) e2.add(new ut(i2, { pad: [0, 0, 0, X(i2, 3)] }, { px: Y(i2, 15.3), weight: 500, color: U.title }, 1.3, 0, t3));
      }
    } else {
      let r3 = this.fxOf(t2, n2);
      if (r3.rows.length || r3.lines.length) {
        let t3 = e2.add(new V(i2, { dir: `col`, align: `stretch`, gap: 0, pad: [X(i2, 4), 0, 0, 0] })), n3 = t3.add(new V(i2, { dir: `row`, align: `center`, gap: X(i2, 7) }));
        n3.add(Nt(i2, X(i2, 15))), n3.add(new B(i2, {}, { px: Y(i2, 16.4), weight: 700, color: U.title }, j(`ui.skill.passiveFx`)));
        for (let e3 of r3.rows) {
          let n4 = t3.add(new V(i2, { dir: `row`, align: `center`, gap: X(i2, 10), pad: [0, 0, 0, X(i2, 5)] }));
          n4.add(new B(i2, { shrink: 1 }, { px: Y(i2, 14.9), weight: 700, color: U.title }, e3.k)), n4.add(new B(i2, {}, { px: Y(i2, 20.2), weight: 800, color: e3.b === void 0 ? U.up : U.sub }, e3.a)), e3.b && n4.add(new B(i2, {}, { px: Y(i2, 20.2), weight: 800, color: U.up }, `→ ${e3.b}`));
        }
        for (let e3 of r3.lines) t3.add(new J(i2, { pad: [X(i2, 2), 0, 0, X(i2, 5)] }, { px: Y(i2, 13.5), weight: 600, color: e3.startsWith(`⚡`) ? I.gold700 : U.body }, e3, 1.3));
      }
      r3.desc && e2.add(new J(i2, {}, { px: Y(i2, 15.8), weight: 500, color: U.body }, r3.desc, 1.2)), n2.max > 1 && n2.kind !== `core` && e2.add(new J(i2, {}, { px: Y(i2, 12.5), weight: 500, color: U.sub }, j(`ui.tp.auraHint`, { half: Math.ceil(n2.max / 2), max: n2.max })));
    }
    return n2.kind !== `root` && t2.editable && !Nr(t2, n2) && u2 && e2.add(new J(i2, {}, { px: Y(i2, 13), weight: 700, color: l2 === `max` ? U.up : U.down }, u2)), t2.view >= t2.owned && e2.add(new J(i2, {}, { px: Y(i2, 14), weight: 500, color: U.warn }, j(`ui.tp.pageLockTip`, { i: t2.view + 1, cost: de(ne[t2.view] ?? 0) }))), true;
  }
  fillTray(e2, t2) {
    let n2 = this.tray, r2 = this.r, i2 = e2.sect, a2 = $(e2, t2.id), o2 = e2.draft[t2.id] ?? 0, s2 = t2.kind === `root` ? qr(e2) : null, c2 = Ar(e2), l2 = t2.kind === `root` && c2 ? Br(e2) : 0, u2 = JSON.stringify([`tray`, t2.id, a2, o2, e2.view, e2.free, e2.editable, s2, c2, l2]);
    if (n2.sig.d === u2) return;
    n2.sig.d = u2, n2.picSig !== t2.id && (n2.picSig = t2.id, n2.pic.clear(), n2.pic.add(Ei(r2, t2, i2, X(r2, 52))));
    let d2 = n2.info;
    d2.clear();
    let f2 = t2.kind === `root` && !s2.empty;
    if (d2.add(new B(r2, { shrink: 1 }, { px: Y(r2, f2 ? 12.8 : 13.4), weight: 800, color: U.title }, f2 ? j(`ui.tp.sum`) : Z(i2, t2))), t2.max > 0) {
      let e3 = d2.add(new V(r2, { dir: `row`, align: `center`, gap: X(r2, 8) }));
      e3.add(new B(r2, {}, { px: Y(r2, 11.1), weight: 800, color: U.title }, j(`ui.tp.rank`, { r: a2, max: t2.max }))), e3.add(new Di(r2, X(r2, 11), X(r2, 2))).set(t2.max, a2, o2);
    }
    let p2 = Y(r2, 8.5), m2 = Y(r2, 9.7);
    if (t2.kind === `root`) {
      if (!f2) {
        d2.add(new J(r2, {}, { px: p2, weight: 700, color: U.body }, j(`ui.tp.empty`), 1.25));
        return;
      }
      let t3 = d2.add(new Kt(r2, {}, X(r2, 3), 0)), n3 = this.sumPairs(e2), i3 = n3.length ? [] : [...s2.rules, ...s2.procs].slice(0, 1);
      n3.slice(0, 2).forEach(([e3, n4], i4) => {
        i4 && t3.add(new B(r2, {}, { px: Y(r2, 9.5), weight: 700, color: U.body }, `·`)), t3.add(new B(r2, {}, { px: Y(r2, 9.5), weight: 700, color: U.sub }, e3)), t3.add(new B(r2, {}, { px: Y(r2, 10.2), weight: 800, color: U.up }, n4));
      });
      for (let e3 of i3) d2.add(new J(r2, {}, { px: p2, weight: 700, color: U.body }, e3, 1.25));
      if (c2) {
        let e3 = d2.add(new V(r2, { dir: `row`, align: `center`, gap: X(r2, 16) }));
        l2 && e3.add(new B(r2, {}, { px: Y(r2, 10), weight: 700, color: l2 > 0 ? U.up : U.down }, j(`ui.tp.powerDelta`, { d: `${l2 > 0 ? `+` : `−`}${de(Math.abs(l2))}` }))), e3.add(new B(r2, {}, { px: Y(r2, 10.1), weight: 700, color: U.title }, j(`ui.tp.draft`, { n: c2 })));
      }
      return;
    }
    let h2 = this.fxOf(e2, t2);
    if (!h2.rows.length) {
      let e3 = h2.lines[0] ?? h2.desc;
      e3 && d2.add(new J(r2, {}, { px: p2, weight: 700, color: U.body }, e3, 1.25));
      return;
    }
    let g2 = d2.add(new Kt(r2, {}, X(r2, 3), 0));
    h2.rows.slice(0, 2).forEach((e3, t3) => {
      t3 && g2.add(new B(r2, {}, { px: p2, weight: 700, color: U.body }, `·`)), g2.add(new B(r2, {}, { px: p2, weight: 700, color: U.title }, e3.k)), g2.add(new B(r2, {}, { px: m2, weight: 800, color: e3.b === void 0 ? U.up : U.sub }, e3.a)), e3.b && g2.add(new B(r2, {}, { px: m2, weight: 800, color: U.up }, `→ ${e3.b}`));
    });
  }
  fillActs(e2, t2, n2, r2, i2 = false, a2) {
    let o2 = e2.root, s2 = $(t2, n2.id), c2 = t2.draft[n2.id] ?? 0, l2 = Mr(t2, n2), u2 = Nr(t2, n2), d2 = Kr(t2.sect, l2), f2 = t2.editable && !Ar(t2) && s2 > 0 && b(t2.base, n2.id, t2.ctx), p2 = e2 === this.pop?.acts ? 0 : this.autoN(t2), m2 = JSON.stringify([n2.id, s2, c2, u2, d2, f2, t2.view, t2.owned, t2.editable, !!a2, p2]);
    if (r2.a !== m2) {
      r2.a = m2;
      for (let t3 of [...e2.kids]) t3 instanceof z && t3.lay.abs || e2.remove(t3);
      if (p2 >= 2) {
        let r3 = a2 ? e2.add(new V(o2, { dir: `col`, align: `center`, gap: a2.solo ? X(o2, 4) : 8 })) : e2;
        if (n2.kind !== `root`) {
          let e3 = r3.add(new V(o2, !a2 && f2 ? { dir: `col`, align: `stretch`, gap: 6 } : { dir: `row`, align: `center`, justify: a2 ? `center` : `end`, gap: 6 }));
          f2 && !a2?.solo && e3.add(new q(o2, {}, { size: M.row, variant: `line`, icon: Yr() ? `cycle` : `ngoc-khoa`, tip: Yr() ? void 0 : j(`ui.money.khoa`), text: Yr() ? j(`ui.tp.refundFree`) : j(`ui.tp.refundCost`, { cost: de(5) }) }, () => {
            this.refundP.on || this.refundP.run(() => F(`tpRefund`, { id: n2.id }));
          })), e3.add(new q(o2, {}, { size: M.row, variant: `line`, text: `${j(`ui.tp.add`)}${s2 < n2.max ? ` · ${jr(t2, n2)}` : ``}`, disabled: !u2, reason: !u2 && d2 ? d2 : void 0 }, () => this.add(n2)));
        }
        let i3 = a2 ? jn(o2, a2, { variant: `gold`, text: j(a2.solo ? `ui.tp.suggestShort` : `ui.r3vc.tpAuto`), ...a2.solo && { tip: j(`ui.r3vc.tpAuto`) }, pts: p2 }, () => this.goAuto()).btn : new q(o2, {}, { size: M.ctl, variant: `gold`, text: `${j(`ui.r3vc.tpAuto`)} · ${de(p2)}` }, () => this.goAuto());
        r3.add(i3), Vt(i3, () => {
          i3.set({ busy: this.applyP.on });
        });
        return;
      }
      if (n2.kind !== `root` && t2.editable) {
        !i2 && !u2 && d2 && e2.add(new J(o2, {}, { px: o2.fs(`xs`), weight: 700, color: l2 === `max` ? U.up : U.down }, d2));
        let r3 = a2 ? a2.solo || !c2 && !f2 ? null : e2.add(new V(o2, { dir: `row`, align: `center`, justify: `center`, gap: 6 })) : e2.add(new V(o2, f2 ? { dir: `col`, align: `stretch`, gap: 6 } : { dir: `row`, align: `center`, justify: `end`, gap: 6 }));
        c2 > 0 && r3 && r3.add(new q(o2, {}, { size: M.row, variant: `line`, text: j(`ui.tp.unadd`) }, () => this.unadd(n2)));
        let p3 = Yr();
        f2 && r3 && r3.add(new q(o2, {}, { size: M.row, variant: `line`, icon: p3 ? `cycle` : `ngoc-khoa`, tip: p3 ? void 0 : j(`ui.money.khoa`), text: p3 ? j(`ui.tp.refundFree`) : j(`ui.tp.refundCost`, { cost: de(5) }) }, () => {
          this.refundP.on || this.refundP.run(() => F(`tpRefund`, { id: n2.id }));
        }));
        let m3 = a2 ? e2.add(jn(o2, a2, { variant: `gold`, text: j(`ui.tp.add`), pts: s2 < n2.max ? jr(t2, n2) : void 0, disabled: !u2, reason: !u2 && d2 ? d2 : void 0 }, () => this.add(n2)).btn) : r3.add(new q(o2, {}, { size: M.ctl, variant: `gold`, text: `${j(`ui.tp.add`)}${s2 < n2.max ? ` · ${jr(t2, n2)}` : ``}`, disabled: !u2, reason: !u2 && d2 ? d2 : void 0 }, () => this.add(n2)));
        u2 && nn(m3, `tpAdd`, () => !Ar(this.view()));
      }
      if (t2.view >= t2.owned) {
        if (i2 || e2.add(new J(o2, {}, { px: o2.fs(`sm`), weight: 500, color: U.warn }, j(`ui.tp.pageLockTip`, { i: t2.view + 1, cost: de(ne[t2.view] ?? 0) }))), t2.view === t2.owned) {
          let n3 = Q().pages.length, r3 = ne[t2.view] ?? 0, i3 = () => this.pageP.run(() => F(`tpBuyPage`, {}), { until: () => Q().pages.length > n3 });
          if (a2) {
            let { btn: n4, sub: s3 } = jn(o2, a2, { variant: `gold`, text: j(`ui.tp.pageBuy`, { i: t2.view + 1 }), confirm: j(`ui.tp.pageBuyConfirm`, { cost: de(r3) }) }, i3);
            s3.add(new Wt(o2, `tien-ngoc`, a2.ic)), s3.add(new B(o2, {}, { px: a2.cpx, weight: 800, color: U.title }, de(r3))), s3.shown = true, e2.add(n4), Vt(n4, () => {
              n4.set({ busy: this.pageP.on }), s3.c.setAlpha(+!this.pageP.on);
            });
          } else {
            let n4 = e2.add(new V(o2, { dir: `row` })).add(new At(o2, {}, { size: M.ctl, variant: `gold`, icon: `tien-ngoc`, text: j(`ui.tp.pageBuy`, { i: t2.view + 1 }), confirm: j(`ui.tp.pageBuyConfirm`, { cost: de(r3) }) }, i3));
            Vt(n4, () => {
              n4.set({ busy: this.pageP.on });
            });
          }
        }
      } else t2.editable || e2.add(a2 ? jn(o2, a2, { variant: `gold`, text: j(`ui.tp.page`, { i: t2.view + 1 }) }, () => F(`tpPage`, { i: t2.view })).btn : new q(o2, {}, { size: M.ctl, variant: `gold`, text: j(`ui.tp.page`, { i: t2.view + 1 }) }, () => F(`tpPage`, { i: t2.view })));
    }
  }
  drop() {
    if (this.surgeTimer?.remove(), this.surgeTimer = null, this.applyP.done(), this.pageP.done(), this.stops.forEach((e2) => e2()), this.w.scene.events.off(Jn.Scenes.Events.POST_UPDATE, this.onPost), this.w.scene.scale.off(`resize`, this.fitMap, this), this.tray) this.w.foot.remove(this.tray.box);
    else if (!this.col) for (let e2 of this.foot.nodes) this.w.foot.remove(e2);
    this.pop && pt();
  }
}, Ai = false, ji = (e2) => k[e2]?.pve ?? [], Mi = () => N.sect ?? `thaiHu`;
function Ni() {
  let e2 = Q();
  return vr(Ce(N), e2.pages.length, e2.pages[e2.cur] ?? {}, Mi(), ir.full);
}
var Pi = (e2, t2) => e2.src(`tp:${t2}`, le(t2)), Fi = { r: H.lg, fill: [[0, `#f2f4f7`], [1, `#e7eaef`]], drop: [[1, 3, R(0.12)]] }, Ii = { tall: { pad: [10, 8, 10, 8], hdIc: 16, hdPx: 14.4, numPx: 21.7, coin: 24.5, hdGap: 5, gHead: 23, corePx: 16, coreLx: 7, gLab: 10, core: 55, coreW: 79, corePad: 9, coreName: 12.6, rkW: 30, rkH: 13, rkPx: 10.8, star: 16, lockW: 79, lockH: 70, lockDy: 10, lockIc: 18, lockPx: 13, gCore: 27, band: [148, 31], bandIc: 22, bandPx: 18, gBand: 22, big: 45, small: 31, ss: 38, sb: 51, bb: 68, laneName: 12.6, left: 2, right: 2, gLane: 32, chip: [158, 53], chipGap: 17, chipIc: 20, chipPx: 15, chipLk: 14, chipLv: 12, hintPx: 13, gHint: 20, btn: [175, 42], ownPx: 14.4, ownIc: 30, topPx: 13.4, subPx: 11, sparkIc: 25, btnGap: 9 }, desk: { pad: [14, 13, 8, 13], hdIc: 25, hdPx: 22.5, numPx: 33, coin: 30, hdGap: 8, gHead: 19, corePx: 25, coreLx: 0, gLab: 0, core: 73, coreW: 162, corePad: 0, coreName: 19, rkW: 43, rkH: 19, rkPx: 15, star: 21, lockW: 236, lockH: 52, lockDy: 30, lockIc: 27, lockPx: 20.6, gCore: 43, band: [0, 0], bandIc: 37, bandPx: 23, gBand: 0, big: 60, small: 51, ss: 91, sb: 106.5, bb: 127.5, laneName: 19, left: 2, right: 3, gLane: 34, chip: [352, 45], chipGap: 43, chipIc: 30, chipPx: 20, chipLk: 20, chipLv: 17.5, hintPx: 19.5, gHint: 15, btn: [256, 55], ownPx: 24.7, ownIc: 34, topPx: 23, subPx: 17, sparkIc: 36, btnGap: 22 } }, Li = { tall: { gHead: 8, gCore: 10, gBand: 8, gLane: 12, gLane2: 12 }, desk: { gHead: 12, gCore: 18, gBand: 0, gLane: 10, gLane2: 18, right: 2 } }, Ri = 192, zi = 440, Bi = { gHead: 6, gCore: 8, gLane: 8, gLane2: 8, coreW: 150, gHint: 6 }, Vi = 118, Hi = { pin: 470, free: 540 }, Ui = class {
  w;
  r;
  tall = M.narrow;
  land = M.narrow && M.short;
  stacked = this.tall && !this.land;
  m;
  sc = 1;
  applyP = new Je();
  gain = sn({ mods: () => T(re(N.tamPhap), N.sect), main: () => ({ ...re(N.tamPhap) }), headOf: (e2, t2) => {
    let n2 = Object.keys(t2).filter((n3) => (t2[n3] ?? 0) > (e2[n3] ?? 0)), r2 = n2.length === 1 ? m[n2[0]] : void 0;
    return r2 ? j(`ui.tlfb.head.rank`, { name: Z(N.sect, r2), lv: t2[r2.id], max: r2.max }) : n2.length ? j(`ui.r3vc.tpHeadN`, { n: D(t2) - D(e2) }) : ``;
  } });
  stops = [];
  numL;
  coreRow;
  coreSig = null;
  medals = [];
  last = {};
  addBtn;
  addTop;
  addSub;
  addTxt;
  ownB;
  seen = false;
  footBox = null;
  sect = `thaiHu`;
  hintP;
  mid;
  L = (e2) => X(this.r, e2 * this.sc);
  T = (e2) => Y(this.r, e2 * this.sc * (this.land ? 1.15 : 1));
  constructor(e2, t2, n2, r2 = `new`) {
    this.w = e2;
    let i2 = this.mid = r2 === `mid`, a2 = this.r = e2.root;
    this.m = { ...this.tall ? Ii.tall : Ii.desk, ...!this.tall && !i2 ? { gHead: 10, gCore: 28, gLane: 22 } : {}, ...this.tall && !i2 ? { gHead: 12, gCore: 16, gBand: 14, gLane: 18 } : {}, ...i2 ? this.tall ? Li.tall : Li.desk : {}, ...this.land ? Bi : {} };
    let o2 = this.tall || M.short || M.dev === `tablet`;
    if (this.tall || (this.sc = Math.min(1, (e2.inner() - 20) / X(a2, 1100), M.short || i2 ? e2.bodyMax(t2) / X(a2, i2 ? o2 ? Hi.pin : Hi.free : zi) : 1)), n2.tpView = Q().cur, n2.tpDraft = {}, n2.tpPicked = null, this.sect = Mi(), this.box = this.build(t2), (i2 || o2) && !this.tall) {
      let n3 = 3, r3 = () => {
        if (this.box.c.active) {
          if (!this.box.h && n3-- > 0) {
            e2.scene.events.once(Jn.Scenes.Events.POST_UPDATE, r3);
            return;
          }
          this.fit(t2);
        }
      };
      e2.scene.events.once(Jn.Scenes.Events.POST_UPDATE, r3);
    }
    this.stops.push(ct(() => {
      let e3 = this.applyP.on;
      this.addBtn.set({ busy: e3 }), this.addTxt.c.setAlpha(+!e3);
    }));
  }
  box;
  fit(e2) {
    let t2 = this.w.bodyMax(e2) - 2;
    this.box.h <= t2 || (this.sc *= t2 / this.box.h, e2.remove(this.box), this.footBox?.clear(), this.medals = [], this.coreSig = null, this.last = {}, this.box = this.build(e2), this.sync());
  }
  build(e2) {
    let t2 = this.w, n2 = this.r, r2 = this.m, i2 = this.mid, a2 = this.L, o2 = this.T, s2 = this.tall || M.short || M.dev === `tablet`, c2 = this.sect, l2 = pr(c2), u2 = hr(c2, l2), d2 = mr(c2, l2), f2 = e2.add(new V(n2, { dir: `col`, align: `stretch`, pad: r2.pad.map(a2) })), p2 = t2.inner() - 20 - a2(r2.pad[1]) - a2(r2.pad[3]);
    this.land || f2.add(new ln(n2, { icon: `yin-yang`, what: cn(`tamPhap`), total: an(`tamPhap`), sys: `tamPhap` }, { pad: [0, 0, a2(4), 0] }));
    let m2 = f2.add(new V(n2, { dir: `row`, align: `center`, gap: a2(r2.hdGap) }));
    m2.add(new W(n2, a2(r2.hdIc), `sparkles`)), m2.add(new B(n2, {}, { px: o2(r2.hdPx), weight: 800, color: I.gold800 }, j(`ui.tp.points`))), this.numL = m2.add(new B(n2, { pad: [0, a2(4), 0, a2(2)] }, { px: o2(r2.numPx), weight: 900, color: U.value }, `0`)), m2.add(new Lt(n2, {}, j(`ui.skill.tabTamPhap`), [j(`ui.tp.pointsTip`)], Math.round(a2(r2.coin)))), f2.add(this.gain.strip(n2, { pad: [a2(6), 0, 0, 0] })), f2.add(new V(n2, { h: a2(r2.gHead) }));
    let h2 = f2.add(new V(n2, this.stacked ? { dir: `col`, align: `stretch`, gap: a2(r2.gLab) } : { dir: `row`, align: `start` }));
    h2.add(new V(n2, this.stacked ? { pad: [0, 0, 0, a2(r2.coreLx)] } : { w: a2(this.labCol()), shrink: 0, dir: `row`, align: `center`, justify: `center`, h: a2(r2.core) })).add(new B(n2, {}, { px: o2(r2.corePx), weight: 800, color: U.title }, j(`ui.tp.kind.core`))), this.coreRow = h2.add(new V(n2, { dir: `row`, align: `start`, pad: [0, 0, 0, a2(r2.corePad)] })), f2.add(new V(n2, { h: a2(r2.gCore) })), this.laneBand(f2, l2, u2, true, p2), f2.add(new V(n2, { h: a2(r2.gLane) })), i2 && (this.laneBand(f2, d2, gr(c2), false, p2), f2.add(new V(n2, { h: a2(r2.gLane2) })));
    let g2 = [`sat`, `ho`, `thuat`].filter((e3) => e3 !== l2 && !(i2 && e3 === d2)), _2 = f2.add(new V(n2, { dir: `row`, justify: `center`, gap: a2(r2.chipGap) })), v2 = g2.length > 1 ? Math.min(a2(r2.chip[0]), (p2 - a2(r2.chipGap)) / 2) : Math.min(a2(r2.chip[0] * (this.tall ? 1.25 : 1)), p2);
    for (let e3 of g2) this.chip(_2, e3, v2);
    let y2 = s2;
    this.footBox && (this.footBox.lay.gap = a2(r2.gHint));
    let b2 = y2 ? this.footBox ??= t2.foot.add(new V(n2, this.land ? { dir: `row`, align: `center`, gap: a2(12), grow: 1, shrink: 1 } : { dir: `col`, align: `stretch`, gap: a2(r2.gHint), grow: 1, shrink: 1 })) : f2.add(new V(n2, { dir: `col`, align: `stretch`, gap: a2(r2.gHint), pad: [a2(20), 0, 0, 0] }));
    this.hintP = b2.add(new J(n2, this.land ? { grow: 1, shrink: 1, w: 0 } : {}, { px: o2(r2.hintPx), weight: 700, color: U.sub, align: this.land ? `left` : `center` }, ` `));
    let x2 = b2.add(new V(n2, { dir: `row`, align: `center`, justify: this.stacked ? `between` : `center`, gap: a2(r2.btnGap), shrink: 0 })), S2 = { w: this.stacked ? ((t2.body.hintW ?? t2.inner()) - 16 - a2(r2.btnGap)) / 2 : a2(r2.btn[0]), h: a2(r2.btn[1]), gap: a2(10) };
    this.addBtn = new q(n2, {}, { variant: `gold`, text: ` `, icon: `sparkles`, iconSize: zn(n2, r2.sparkIc * this.sc), dims: S2 }, () => this.go()), this.addBtn.label.shown = false, this.addTxt = this.addBtn.add(new V(n2, { dir: `col`, align: `center`, justify: `center`, gap: 0, shrink: 1 })), this.addTop = this.addTxt.add(new B(n2, { shrink: 1 }, { px: o2(r2.topPx), weight: 800, color: I.navy950 }, j(`ui.r3vc.tpAuto`))), this.addSub = this.addTxt.add(new B(n2, { shrink: 1 }, { px: o2(r2.subPx), weight: 700, color: I.navy950 }, ` `));
    let C2 = new q(n2, {}, { variant: `gold`, icon: `kinh-mach`, iconSize: zn(n2, r2.ownIc * this.sc), text: j(`ui.tp.new.custom`), px: o2(r2.ownPx), dims: S2 }, () => {
      A.sfx(`click`, { gain: 0.4 }), Ai || (Ai = true, ce(`TUT-13`, `tamPhapManual`, `complete`)), ir.full = true;
    });
    return this.ownB = new rn(n2, {}, nn(C2, `tpCustom`, () => this.view().free > 0 && !this.applyP.on)), x2.add(this.ownB), x2.add(this.addBtn), f2;
  }
  view() {
    return Or(Q().cur, {});
  }
  labCol() {
    return this.land ? Vi : Ri;
  }
  laneBand(e2, t2, n2, r2, i2) {
    let a2 = this.r, o2 = this.m, s2 = this.L, c2 = this.T, l2 = e2.add(new V(a2, this.stacked ? { dir: `col`, align: `stretch`, gap: s2(o2.gBand) } : { dir: `row`, align: `start`, ...this.mid ? { pad: [s2(10), 0, s2(4), 0] } : {} })), u2 = Sr[t2].icon, d2 = r2 ? [`#fbe9c4`, `#fdf1d9`, `rgba(255,248,232,0)`] : [`#eef1f5`, `#f4f6f9`, `rgba(246,248,251,0)`], f2 = (e3, t3, n3, r3, i3) => {
      let a3 = e3.createLinearGradient(0, 0, n3, 0);
      a3.addColorStop(0, d2[0]), a3.addColorStop(0.55, d2[1]), a3.addColorStop(1, d2[2]), e3.fillStyle = a3, e3.beginPath(), e3.roundRect(0, 0, n3, r3, i3 * t3), e3.fill();
    }, p2 = !this.tall && this.mid ? l2.add(new G(a2, { abs: { x: 0, y: 0 }, w: i2, h: 1 }, (e3, t3, n3, r3) => f2(e3, t3, n3, r3, 14))) : null;
    if (this.stacked) {
      let e3 = s2(o2.band[0]), n3 = s2(o2.band[1]), r3 = l2.add(new V(a2, { w: e3, h: n3, dir: `row`, align: `center`, gap: s2(14), pad: [0, 0, 0, s2(11)] }));
      r3.add(new G(a2, { abs: { x: 0, y: 0 }, w: e3, h: n3 }, (e4, t3, n4, r4) => f2(e4, t3, n4, r4, 7))), Pi(r3.add(new L(a2, { w: s2(o2.bandIc), h: s2(o2.bandIc) })), `icon/${u2}`), r3.add(new B(a2, {}, { px: c2(o2.bandPx), weight: 800, color: U.title }, j(`ui.tp.branch.${t2}`)));
    } else {
      let e3 = this.labCol(), n3 = this.land ? 6 : 14, r3 = l2.add(new V(a2, { w: s2(e3), shrink: 0, h: s2(o2.big), dir: `row`, align: `center`, justify: `center`, gap: s2(n3) }));
      Pi(r3.add(new L(a2, { w: s2(o2.bandIc), h: s2(o2.bandIc) })), `icon/${u2}`);
      let i3 = s2(e3 - o2.bandIc - n3 - (this.land ? 6 : 16)), d3 = r3.add(new J(a2, { maxW: i3 }, { px: c2(o2.bandPx), weight: 800, color: U.title }, j(`ui.tp.branch.${t2}`), 1.15));
      this.land && dt(d3, d3.fontPx, i3, 0.65);
    }
    let m2 = l2.add(new V(a2, { dir: `row`, justify: this.stacked ? `center` : `start` })), h2 = this.buildLane(m2, t2, n2, this.stacked ? i2 : i2 - s2(this.labCol()), r2);
    p2 && (p2.lay.h = h2 + s2(14));
  }
  medal(e2, t2, n2, r2, i2 = false) {
    let a2 = this.r, o2 = this.m, s2 = this.L, c2 = e2.add(new V(a2, { w: n2, h: n2, shrink: 0 })), l2 = c2.add(new oi(a2, t2));
    l2.place(n2 / 2, n2 / 2, n2), l2.sound = false;
    let u2 = null, d2 = null;
    if (r2) {
      let e3 = s2(o2.rkW), t3 = s2(o2.rkH);
      u2 = c2.add(new z(a2, { abs: { x: (n2 - e3) / 2, y: n2 - t3 * 0.62 }, w: e3, h: t3, dir: `row`, align: `center`, justify: `center` }, `tp-rk`, { r: H.pill, fill: I.navy800 })), d2 = u2.add(new B(a2, {}, { px: this.T(o2.rkPx), weight: 800, color: `#ffffff` }));
    }
    let f2 = s2(o2.star), p2 = c2.add(new W(a2, f2, `sparkles`));
    p2.lay.abs = { x: n2 * 0.78 - f2 / 2, y: -f2 * 0.55 }, p2.shown = false;
    let m2 = { n: t2, v: l2, rk: u2, rl: d2, star: p2, cool: i2 };
    return this.medals.push(m2), c2.onTap(() => {
      A.sfx(`click`, { gain: 0.4 }), ft(this.w.scene, K(c2), Z(this.sect, t2), this.tipOf(t2));
    }), m2;
  }
  tipOf(e2) {
    let t2 = j(`ui.tp.rank`, { r: $(this.view(), e2.id), max: e2.max }), n2 = e2.per ? j(`ui.tp.perRank`, { fx: Vr(this.sect, e2.per).join(` · `) }) : e2.skill ? Ur(e2.skill) : e2.mods ? Vr(this.sect, e2.mods).join(` · `) : ``;
    return n2 ? `${t2}
${n2}` : t2;
  }
  name(e2, t2, n2, r2, i2, a2 = {}) {
    let o2 = e2.add(new J(this.r, { ...a2, w: r2 }, { px: n2, weight: 700, color: U.title, align: `center` }, t2, 1.18));
    if (i2) {
      let e3 = o2.fontCtx(), n3 = t2.split(` `), i3 = (t3) => e3.measureText(t3).width / o2.k, a3 = i3(t2);
      for (let e4 = 1; e4 < n3.length; e4++) a3 = Math.min(a3, Math.max(i3(n3.slice(0, e4).join(` `)), i3(n3.slice(e4).join(` `))));
      o2.lay.w = Math.min(r2, Math.ceil(a3) + 2);
    }
    return o2;
  }
  coreCell(e2, t2) {
    let n2 = this.r, r2 = this.m, i2 = this.L, a2 = e2.add(new V(n2, { dir: `col`, align: `center`, w: i2(r2.coreW), shrink: 0 }));
    this.medal(a2, t2, i2(r2.core), true), a2.add(new V(n2, { h: i2(r2.rkH) * 0.38 + i2(3) })), this.name(a2, Z(this.sect, t2), this.T(r2.coreName), i2(r2.coreW) - i2(6), !this.tall);
  }
  buildCores(e2) {
    let t2 = this.r, n2 = this.m, r2 = this.L, i2 = this.sect, a2 = C.filter((e3) => e3.kind === `core`), o2 = (e3) => y(i2, e3.id)?.unlock ?? 1 / 0, s2 = a2.filter((t3) => e2 >= o2(t3)), c2 = a2.filter((t3) => e2 < o2(t3)), l2 = s2.map((e3) => e3.id).join();
    if (l2 === this.coreSig) return;
    this.coreSig = l2;
    let u2 = j(`ui.tp.branch.${pr(i2)}`);
    this.hintP.text = s2.length ? j(`ui.tp.new.hint`, { branch: u2 }) : j(`ui.tp.midHint`, { branch: u2 }), this.medals = this.medals.filter((e3) => e3.n.kind !== `core`), this.coreRow.clear();
    for (let e3 of s2) this.coreCell(this.coreRow, e3);
    if (c2.length) {
      let e3 = Math.min(...c2.map(o2)), i3 = j(`ui.tp.new.coreMore`, { n: c2.length, level: we(isFinite(e3) ? e3 : sr) }), a3 = this.coreRow.add(new V(t2, { pad: [r2(n2.lockDy), 0, 0, this.tall ? 0 : r2(30)] })).add(new z(t2, this.tall ? { w: r2(n2.lockW), minH: r2(n2.lockH), dir: `col`, align: `center`, justify: `center`, gap: r2(4), pad: [r2(6), r2(5)] } : { minW: r2(n2.lockW), h: r2(n2.lockH), dir: `row`, align: `center`, justify: `center`, gap: r2(12), pad: [0, r2(22), 0, r2(26)] }, `tp-new-lock`, Fi));
      a3.add(new W(t2, r2(n2.lockIc), `padlock`)), a3.add(this.tall ? new J(t2, { w: r2(n2.lockW) - r2(10) }, { px: this.T(n2.lockPx), weight: 800, color: U.body, align: `center` }, i3, 1.2) : new B(t2, {}, { px: this.T(n2.lockPx), weight: 800, color: U.body }, i3));
    }
  }
  buildLane(e2, t2, n2, r2, i2 = true) {
    let a2 = this.r, o2 = this.m, s2 = this.L, c2 = this.tall, l2 = i2, u2 = C.filter((e3) => e3.branch === t2 && e3.kind !== `bridge` && !n2.includes(e3.id)), d2 = u2.slice(-o2.left), f2 = u2.slice(0, o2.right), p2 = [...d2.map((e3) => ({ n: e3, big: false })), ...n2.map((e3) => ({ n: m[e3], big: true })), ...f2.map((e3) => ({ n: e3, big: false }))], h2 = s2(o2.big), g2 = s2(o2.small), _2 = (e3, t3) => s2(e3 && t3 ? o2.bb : e3 || t3 ? o2.sb : o2.ss), v2 = g2;
    for (let e3 = 1; e3 < p2.length; e3++) v2 += _2(p2[e3 - 1].big, p2[e3].big);
    let y2 = Math.min(1, (r2 - g2) / (v2 - g2)), b2 = [], x2 = g2 / 2;
    p2.forEach((e3, t3) => {
      t3 && (x2 += _2(p2[t3 - 1].big, e3.big) * y2), b2.push(x2);
    });
    let S2 = x2 + g2 / 2, w2 = h2 / 2, ee2 = e2.add(new V(a2, { w: S2, h: h2, shrink: 0 }));
    ee2.add(new G(a2, { abs: { x: 0, y: 0 }, w: S2, h: h2 }, (e3, t3) => {
      let n3 = w2 * t3;
      for (let r3 = 1; r3 < p2.length; r3++) {
        let i3 = p2[r3 - 1], a3 = p2[r3], o3 = b2[r3 - 1] * t3, s3 = b2[r3] * t3, u3 = i3.big || a3.big, d3 = u3 && l2;
        e3.strokeStyle = d3 ? `#f0b53a` : u3 ? `#cfd5de` : c2 ? `#d3d8e0` : `#ead9cf`, e3.lineWidth = (u3 ? c2 ? 2.6 : 3.6 : 2) * t3, e3.beginPath(), e3.moveTo(o3, n3), e3.lineTo(s3, n3), e3.stroke();
        let f3 = (o3 + s3) / 2;
        !c2 && u3 && (e3.fillStyle = d3 ? `#f7c64a` : `#c3cad6`, e3.beginPath(), e3.arc(f3, n3, (d3 ? 5.5 : 4) * t3, 0, Math.PI * 2), e3.fill(), d3 && (e3.strokeStyle = `#d99a1c`, e3.lineWidth = 1.2 * t3, e3.stroke())), c2 && !u3 && (e3.fillStyle = `#c9cfd9`, e3.beginPath(), e3.arc(f3, n3, 3 * t3, 0, Math.PI * 2), e3.fill());
      }
    }));
    let T2 = [];
    p2.forEach((e3, t3) => {
      let r3 = e3.big ? h2 : g2, i3 = b2[t3], u3 = ee2.add(new V(a2, { abs: { x: i3 - r3 / 2, y: w2 - r3 / 2 }, w: r3, h: r3 }));
      if (e3.big) {
        this.medal(u3, e3.n, r3, true, !l2);
        let a3 = this.name(ee2, Z(this.sect, e3.n), this.T(o2.laneName), s2(o2.bb), false, { abs: { x: i3, y: h2 + s2(3) } });
        T2.push({ p: a3, cx: i3, mid: t3 > d2.length && t3 < d2.length + n2.length - 1 });
      } else {
        let t4 = u3.add(new L(a2, { abs: { x: 0, y: 0 }, w: r3, h: r3 }));
        Pi(t4, c2 ? Dr(e3.n, false) : Dr(e3.n, true)), t4.c.setAlpha(c2 ? 0.9 : 0.32);
        let n3 = r3 * 0.58, i4 = u3.add(new L(a2, { abs: { x: (r3 - n3) / 2, y: (r3 - n3) / 2 + r3 * 0.04 }, w: n3, h: n3 }));
        Pi(i4, `icon/${e3.n.icon}`), i4.img.setTint(c2 ? 10134449 : 16777215), i4.c.setAlpha(c2 ? 0.55 : 0.5);
      }
    });
    let te2 = s2(o2.bb) * y2, E2 = (e3, t3 = e3.text) => e3.fontCtx().measureText(t3).width / e3.k, ne2 = (e3) => Math.max(...e3.text.split(` `).map((t3) => E2(e3, t3))) + 2, re2 = Math.min(te2 - s2(4), Math.max(0, ...T2.filter((e3) => e3.mid).map((e3) => E2(e3.p)))), ie2 = s2(o2.rkH) * 0.38 + s2(2), D2 = 0;
    for (let { p: e3, cx: t3, mid: n3 } of T2) {
      let r3 = this.land ? te2 - s2(4) : Math.max(h2, ne2(e3), n3 ? te2 - s2(4) : Math.min(te2 * 1.4, 2 * (te2 - re2 / 2 - s2(c2 ? 6 : 12))));
      this.land && dt(e3, e3.fontPx, r3, 0.65), e3.lay.w = r3, e3.lay.abs = { x: t3 - r3 / 2, y: h2 + ie2 };
      let i3 = e3.text.split(` `), a3 = 1, o3 = ``;
      for (let t4 of i3) {
        let n4 = o3 ? `${o3} ${t4}` : t4;
        o3 && E2(e3, n4) > r3 ? (a3++, o3 = t4) : o3 = n4;
      }
      e3.measure(), D2 = Math.max(D2, e3.mh * a3);
    }
    return ee2.lay.h = h2 + ie2 + D2;
  }
  chip(e2, t2, n2) {
    let r2 = this.r, i2 = this.m, a2 = this.L, o2 = this.T, s2 = this.tall, c2 = we(_r(this.sect, t2)), l2 = e2.add(new z(r2, { ...s2 ? { w: n2, minH: a2(i2.chip[1]) } : { minW: n2, h: a2(i2.chip[1]) }, dir: s2 ? `col` : `row`, align: s2 ? `stretch` : `center`, justify: s2 ? `center` : `between`, gap: a2(s2 ? 3 : 32), pad: [a2(s2 ? 6 : 0), a2(s2 ? 9 : 22), a2(s2 ? 6 : 0), a2(s2 ? 11 : 19)] }, `tp-new-chip`, nt(H.lg))), u2 = l2.add(new V(r2, { dir: `row`, align: `center`, gap: a2(s2 ? 10 : 15), shrink: 1 }));
    Pi(u2.add(new L(r2, { w: a2(i2.chipIc), h: a2(i2.chipIc) })), `icon/${Sr[t2].icon}`), u2.add(new B(r2, { shrink: 1 }, { px: o2(i2.chipPx), weight: 800, color: U.title }, j(`ui.tp.branch.${t2}`)));
    let d2 = l2.add(new V(r2, { dir: `row`, align: `center`, gap: a2(s2 ? 5 : 9), pad: [0, 0, 0, a2(s2 ? 9 : 12)], shrink: 1 }));
    d2.add(new W(r2, a2(i2.chipLk), `padlock`)), d2.add(s2 ? new J(r2, { grow: 1, w: 0 }, { px: o2(i2.chipLv), weight: 700, color: U.sub }, c2, 1.15) : new B(r2, { shrink: 1 }, { px: o2(i2.chipLv), weight: 700, color: U.sub }, c2)), l2.onTap(() => {
      A.sfx(`click`, { gain: 0.4 }), ft(this.w.scene, K(l2), j(`ui.tp.branch.${t2}`), j(`ui.unlock.level`, { name: j(`ui.tp.branch.${t2}`), level: c2 }));
    });
  }
  plan(e2) {
    let t2 = E(e2.base, e2.ctx, `pve`), n2 = O(e2.base, t2, e2.ctx);
    return { d: t2, n: n2 ? D(n2) - D(e2.base) : 0 };
  }
  go() {
    let e2 = this.view(), { d: t2, n: n2 } = this.plan(e2);
    if (!n2) {
      A.sfx(`error`, { gain: 0.5 });
      return;
    }
    let r2 = kr();
    this.applyP.run(() => {
      this.gain.arm(), F(`tpApply`, { add: t2 });
    }, { until: () => kr() !== r2, then: (e3) => {
      this.gain.then(e3), e3 && tn(`tamPhapAction`);
    } }) && (A.sfx(`claim`, { gain: 0.6 }), or(`recommend`));
  }
  next(e2) {
    if (e2.free <= 0) return null;
    for (let [t2, n2] of ji(e2.sect)) {
      let r2 = m[t2];
      if (r2 && $(e2, t2) < n2 && Nr(e2, r2)) return t2;
    }
    return null;
  }
  sync() {
    let e2 = this.view();
    this.numL.text = String(e2.free), this.buildCores(e2.ctx.level);
    let t2 = this.next(e2);
    for (let n3 of this.medals) {
      let r3 = $(e2, n3.n.id), i3 = Nr(e2, n3.n);
      n3.v.set(e2.sect, r3, false, i3 && !n3.cool, false, false), n3.rk && n3.rl && (n3.rl.text = `${r3}/${n3.n.max}`, n3.rk.shown = n3.n.kind === `core` || r3 > 0), n3.star.shown = n3.n.id === t2 && !n3.cool, r3 > (this.last[n3.n.id] ?? r3) && !qe() && (n3.v.glow.setVisible(true), this.w.scene.tweens.add({ targets: n3.v.glow, alpha: { from: 1, to: i3 ? 0.5 : 0 }, duration: 700, ease: `Sine.easeOut`, onComplete: () => {
        n3.v.glow.active && n3.v.glow.setVisible(i3 || Er(n3.n, r3) === 1);
      } })), this.last[n3.n.id] = r3;
    }
    let { n: n2 } = this.plan(e2), r2 = this.m, i2 = ((this.addBtn.lay.w ?? 0) - this.L(r2.btn[1] * 0.5 + r2.sparkIc + 10)) * this.addTop.k, a2 = (e3, t3, n3) => {
      e3.style({ px: t3 });
      let r3 = e3.fontCtx().measureText(n3).width;
      e3.style({ px: r3 > i2 && r3 > 0 ? Math.max(t3 * 0.6, t3 * i2 / r3) : t3 }), e3.text = n3;
    };
    a2(this.addTop, this.T(r2.topPx), j(`ui.r3vc.tpAuto`)), a2(this.addSub, this.T(r2.subPx), n2 > 0 ? j(`ui.activity.pointsN`, { n: n2 }) : j(`ui.tp.new.none`)), this.addBtn.set({ disabled: n2 <= 0, reason: n2 <= 0 ? j(`ui.tp.why.points`) : void 0 });
    let o2 = e2.free > 0 && en(`tamPhapAction`);
    o2 !== this.ownB.on && (this.ownB.set(o2), o2 && this.ownB.pulse()), o2 && !this.seen && (this.seen = true, ce(`TUT-13`, `tamPhapManual`, `show`));
  }
  drop() {
    this.applyP.done(), this.stops.forEach((e2) => e2()), this.footBox && this.w.foot.remove(this.footBox);
  }
}, Wi = { r: H.lg, inset: [[1.5, `rgba(255,255,255,0.14)`]], fill: [[0, I.navy700], [1, I.navy900]], drop: [[3, 0, R(0.28)]] }, Gi = { r: H.sm, fill: [[0, `#fffaf0`], [1, `#efe2c4`]], drop: [[1, 0, R(0.35)]] };
function Ki(e2, t2, n2, r2, i2) {
  t2.add(new z(e2, { abs: { x: -r2 * 0.12, y: -r2 * 0.12 }, minW: r2, h: r2, pad: [0, 2], dir: `row`, align: `center`, justify: `center` }, `lo-key-badge`, { r: H.sm, fill: I.navy800, border: [1.5, `#ffffff`] })).add(new B(e2, {}, { px: i2, weight: 800, color: `#ffffff` }, n2));
}
var qi = (e2, t2) => {
  let n2 = Zt(t2);
  n2 && mt(e2.scene, K(e2), n2);
}, Ji = { r: H.lg, border: [2.5, `#f4b42c`], inset: [[1, `#fff3c4`]], drop: [[0, 10, `rgba(255, 196, 60, 0.8)`]] }, Yi = { r: H.lg, fill: it(I.navy800, 72, I.sky600), dash: [1.5, I.sky300, 5, 3], drop: [[2, 0, R(0.25)]] }, Xi = (e2) => ({ r: H.pill, inset: [[1.5, `#ffffff`]], fill: e2 }), Zi = (e2, t2, n2) => ({ r: H.pill, lipCurve: true, inset: [[1.5, `rgba(255,255,255,0.6)`]], fill: [[0, e2], [1, t2]], lip: [3, n2], drop: [[2.5, 3, `rgba(20,30,60,0.28)`]] }), Qi = { r: H.pill, lipCurve: true, inset: [[1.5, `#ffffff`]], fill: [[0, `#f4fff5`], [1, `#bdeec9`]], lip: [3, I.jade500], drop: [[2.5, 3, `rgba(30,60,40,0.22)`]] }, $i = { ...Qi, inset: [[1.5, `rgba(255,255,255,0.55)`]], fill: [[0, `#4fd27a`], [1, `#1f9d4a`]], lip: [4, `#0e7a3a`] }, ea = { r: H.pill, lipCurve: true, inset: [[1.5, `#ffffff`]], fill: [[0, `#ffffff`], [1, `#e3e7ef`]], lip: [3, `#b4bccb`], drop: [[2.5, 3, R(0.16)]] }, ta = class extends V {
  face;
  glyph;
  slash;
  on = true;
  d;
  constructor(e2, t2, n2 = 0) {
    let r2 = n2 || t2, i2 = +!!n2, a2 = r2 - t2 - i2;
    super(e2, { w: r2, h: r2, abs: { x: 0, y: 0 } }), this.d = t2, n2 ? this.tapFloor = false : this.tapMin = 30, this.face = this.add(new z(e2, { abs: { x: i2, y: a2 }, w: t2, h: t2 }, `lo-auto-on`, Xi(I.jade500)));
    let o2 = Math.round(t2 * 0.74);
    this.glyph = this.add(new W(e2, o2, `cycle`, `#ffffff`, true)), this.glyph.lay.abs = { x: i2 + (t2 - o2) / 2, y: a2 + (t2 - o2) / 2 }, this.slash = this.add(new G(e2, { abs: { x: i2, y: a2 }, w: t2, h: t2 }, (e3, t3, n3) => {
      let r3 = n3 / 2, i3 = n3 * 0.27;
      e3.strokeStyle = `#ffffff`, e3.lineWidth = 2 * t3, e3.lineCap = `round`, e3.beginPath(), e3.arc(r3, r3, i3, 0, Math.PI * 2), e3.moveTo(r3 - i3 * 0.7, r3 + i3 * 0.7), e3.lineTo(r3 + i3 * 0.7, r3 - i3 * 0.7), e3.stroke();
    })), this.slash.shown = false;
  }
  set state(e2) {
    e2 !== this.on && (this.on = e2, this.face.setSkin(e2 ? `lo-auto-on` : `lo-auto-off`, Xi(e2 ? I.jade500 : `#aab3c5`)), this.glyph.shown = e2, this.slash.shown = !e2, this.root.dirty());
  }
}, na = class extends V {
  face;
  coin;
  tx;
  on = true;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, gap: 7, pad: M.narrow ? [2, 12, 2, 3] : [3, 16, 3, 4], minH: M.touch ? Ct(e2, 26, 32) : 0 }), this.face = this.add(new z(e2, { abs: { x: 0, y: 0 } }, M.narrow ? `lo-pill-on-n` : `lo-pill-on`, M.narrow ? $i : Qi)), this.coin = this.add(new ta(e2, M.narrow ? 18 : 28)), this.coin.lay.abs = void 0, this.tx = this.add(new B(e2, {}, { px: e2.fs(M.narrow ? `sm` : `lg`), weight: 800, color: this.ink(true) }, j(`ui.loadout.autoUse`))), this.onTap(() => {
      this.checked = !this.on, t2(this.on);
    });
  }
  get checked() {
    return this.on;
  }
  set checked(e2) {
    if (e2 === this.on) return;
    this.on = e2, this.coin.state = e2;
    let t2 = M.narrow;
    this.face.setSkin(e2 ? t2 ? `lo-pill-on-n` : `lo-pill-on` : `lo-pill-off`, e2 ? t2 ? $i : Qi : ea), this.tx.style({ color: this.ink(e2) }), this.root.dirty();
  }
  ink(e2) {
    return e2 ? M.narrow ? `#ffffff` : I.jade700 : U.off;
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure(), super.arrange(e2, t2, n2, r2);
  }
}, ra = (e2) => M.narrow ? { cell: X(e2, 34.5), gap: X(e2, 7), rowGap: X(e2, 5.4), pad: [X(e2, 3), X(e2, 6), X(e2, 3.6), X(e2, 6)], cap: [X(e2, 14.4), X(e2, 9), Y(e2, 7.5), X(e2, 1.8)], coin: X(e2, 14), coinHit: X(e2, 24) } : { cell: X(e2, 48), gap: X(e2, 6.6), rowGap: 0, pad: [X(e2, 6), X(e2, 10), X(e2, 7.5), X(e2, 10)], cap: [X(e2, 26), X(e2, 17), Y(e2, 14), X(e2, 7)], coin: X(e2, 22.5) }, ia = class extends V {
  v;
  role;
  ring;
  well;
  auto;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `col`, align: `center`, gap: r2 ? r2.cap[3] : 3 }), this.v = this.add(r2 ? new ht(e2, {}, r2.cell, false, `gem`, 1) : new ht(e2, {}, n2, false, `gem`)), this.well = this.add(new z(e2, { abs: { x: 0, y: 0 }, w: this.v.px, h: this.v.px, dir: `row`, align: `center`, justify: `center` }, `lo-empty`, Yi)), this.well.add(new B(e2, { dy: -1 }, { px: e2.fs(`xl`), weight: 800, color: I.sky300 }, `+`)), this.well.shown = false, this.ring = this.add(new z(e2, { abs: { x: -3, y: -3 }, w: this.v.px + 6, h: this.v.px + 6 }, `lo-ring`, Ji)), this.ring.shown = false, this.add(new z(e2, { minW: r2 ? r2.cap[0] : 20, h: r2 ? r2.cap[1] : 15, pad: [0, 4], dir: `row`, align: `center`, justify: `center` }, `lo-keycap`, Gi)).add(new B(e2, {}, { px: r2 ? r2.cap[2] : e2.fs(`micro`), weight: 800, color: I.navy800 }, Nn(t2))), this.role = this.add(new Gt(e2, {}, { px: e2.fs(`micro`), weight: 700, color: I.gold200, align: `center` }, ``, 1.15)), this.role.wrapTo(this.v.px + 8), this.role.shown = false, this.auto = this.add(new ta(e2, r2 ? r2.coin : Math.round(n2 * 0.46), r2?.coinHit)), this.auto.shown = false;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.v.px + 6, a2 = this.auto.d, o2 = this.auto.lay.w, s2 = +(o2 > a2);
    this.ring.arrange(this.v.x - 3, this.v.y - 3, i2, i2), this.well.arrange(this.v.x, this.v.y, this.v.px, this.v.px), this.auto.arrange(this.v.x + this.v.px - a2 * 0.7 - s2, this.v.y - a2 * 0.3 - (o2 - a2 - s2), o2, o2);
  }
}, aa = class extends V {
  cells = [];
  tools;
  line;
  lineRow;
  inline = M.short;
  per = M.dev === `phone` ? 6 : 12;
  sel = 0;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `col`, align: `stretch`, gap: r2 ? M.narrow ? X(e2, 5) : X(e2, 13) : 6 });
    let i2 = Tt(e2, `xs`);
    !this.inline && !r2 && this.add(new V(e2, { h: i2 }));
    let a2 = this.per, o2 = this.add(new z(e2, { dir: `col`, align: `stretch`, gap: r2 ? r2.rowGap : 8, pad: r2 ? r2.pad : [8, 8, 6, 8] }, `lo-strip`, Wi));
    for (let n3 = 0; n3 < 12; n3++) {
      let i3 = n3 % a2 ? o2.kids[o2.kids.length - 1] : o2.add(new Kt(e2, {}, r2 ? r2.gap : 6, 8, `center`));
      this.cells.push(i3.add(new ia(e2, n3, t2, r2)));
    }
    let s2 = this.add(new V(e2, { dir: `row`, align: `center`, gap: r2 ? X(e2, M.narrow ? 4 : 9) : 6 })), c2 = s2.add(new ta(e2, r2 ? X(e2, M.narrow ? 12.6 : 30) : M.narrow ? 18 : 28));
    c2.lay.abs = void 0, s2.add(new B(e2, { shrink: 1 }, r2 ? { px: Y(e2, M.narrow ? 10.1 : 19), weight: 700, color: U.title } : { px: e2.fs(M.narrow ? `sm` : `lg`), weight: 800, color: I.navy800 }, j(`ui.loadout.autoLine`))), this.lineRow = this.add(new V(e2, this.inline ? { dir: `row`, align: `center`, gap: 12, pad: [0, 3 * i2 + 16, 0, 0] } : { dir: `row`, align: `center`, gap: 12 })), this.line = this.lineRow.add(new B(e2, { shrink: 1 }, { px: e2.fs(M.narrow ? `sm` : `lg`), weight: 700, color: U.title })), this.tools = this.add(new V(e2, { abs: { x: 0, y: 0 }, dir: `row`, gap: 4 })), r2 ? this.lineRow.shown = this.tools.shown = false : n2(this.tools);
  }
  place() {
    let e2 = this.tools, t2 = this.cells[this.sel];
    if (!t2 || !this.w || !e2.shown) return;
    if (e2.measure(), this.inline) {
      e2.arrange(this.w - e2.mw, this.lineRow.y + (this.lineRow.h - e2.mh) / 2, e2.mw, e2.mh);
      return;
    }
    let n2 = t2.x + t2.v.px / 2;
    for (let e3 = t2.parent; e3 && e3 !== this; e3 = e3.parent) n2 += e3.x;
    e2.arrange(Math.max(0, Math.min(this.w - e2.mw, n2 - e2.mw / 2)), 0, e2.mw, e2.mh);
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.place();
  }
}, oa = class {
  pick = null;
  r;
  o;
  host;
  bar;
  left = null;
  right = null;
  clear = null;
  chip = null;
  sugg = null;
  autoSw = null;
  hand = null;
  tray;
  traySig = ``;
  apply = null;
  footNodes = [];
  busy = new Je();
  stop;
  constructor(e2, t2, n2) {
    let r2 = this.r = e2.root, i2 = n2.sel;
    this.o = n2, this.host = e2;
    let a2 = !!n2.bare, o2 = M.narrow, s2 = a2 ? ra(r2) : void 0, c2 = t2.add(new V(r2, { dir: `col`, align: `stretch`, gap: a2 ? 0 : 10, ...a2 ? { pad: o2 ? [X(r2, 4), X(r2, 2), X(r2, 4), X(r2, 2)] : [X(r2, 15), X(r2, 8), X(r2, 8), X(r2, 8)] } : {} })), l2 = c2.add(new V(r2, { dir: `row`, align: `center`, gap: a2 ? X(r2, o2 ? 10 : 14) : 8 }));
    l2.add(new B(r2, { shrink: 1 }, a2 ? { px: Y(r2, o2 ? 9.9 : 17.8), weight: 700, color: I.navy800 } : { px: r2.fs(`md`), weight: 700, color: I.navy800 }, j(`ui.loadout.title`)));
    let u2 = [[`crossed-swords`, j(`ui.loadout.hint`)], [`sparkles`, `${j(`ui.loadout.suggest`)}${fe()}${j(`ui.loadout.note`)}`]];
    a2 && o2 ? l2.add(new Lt(r2, {}, j(`ui.loadout.title`), u2, X(r2, 18))) : l2.add(new Et(r2, a2 ? { w: X(r2, 30), h: X(r2, 30) } : {}, j(`ui.loadout.title`), u2)), l2.add(new V(r2, { grow: 1 })), a2 ? this.sugg = l2.add(new q(r2, { h: X(r2, o2 ? 18 : 30) }, { variant: `soft`, icon: `sparkles`, iconSize: X(r2, o2 ? 12 : 21), px: Y(r2, o2 ? 9.1 : 14.8), text: j(`ui.loadout.suggest`) }, () => {
      i2.loPreview = !i2.loPreview;
    })) : this.chip = l2.add(new jt(r2, {}, { text: j(`ui.loadout.suggest`), icon: `sparkles`, size: `sm` }, () => {
      i2.loPreview = !i2.loPreview;
    })), a2 && c2.add(new V(r2, { h: X(r2, o2 ? 11 : 33) }));
    let d2 = !M.narrow, f2 = (e3, t3, n3, i3, a3, o3 = false) => d2 ? new q(r2, {}, { size: `xs`, round: true, text: e3, ink: `#ffffff`, px: r2.fs(`md`), tip: n3, skin: o3 ? { key: `lo-disc-red`, spec: Zi(`#ff8a7a`, `#d9342d`, `#a8231f`) } : { key: `lo-disc-blue`, spec: Zi(`#6bb0f5`, `#2d63c8`, `#1d4796`) } }, i3) : new q(r2, {}, { variant: `soft`, size: `xs`, round: true, icon: t3, tip: n3, ...a3 ? { arrow: a3 } : {} }, i3);
    if (this.bar = c2.add(new aa(r2, 46, (e3) => {
      this.left = e3.add(f2(`←`, `plain-arrow`, j(`ui.loadout.left`), () => {
        i2.loSel = Sn(i2.loSel, -1);
      }, `left`)), this.right = e3.add(f2(`→`, `plain-arrow`, j(`ui.loadout.right`), () => {
        i2.loSel = Sn(i2.loSel, 1);
      }, `right`)), this.clear = e3.add(f2(`×`, `cross-mark`, j(`ui.loadout.clear`), () => Gn(i2.loSel), void 0, true));
    }, s2)), a2 || (this.autoSw = this.bar.lineRow.add(new na(r2, (e3) => {
      let t3 = On()[i2.loSel];
      t3?.t === `skill` && Pn(t3.id, e3);
    })), this.hand = this.bar.lineRow.add(new B(r2, { shrink: 1 }, { px: r2.fs(M.narrow ? `xs` : `md`), weight: 500, color: U.sub }, j(`ui.loadout.autoHand`)))), this.bar.cells.forEach(({ v: e3, auto: t3 }, n3) => {
      t3.onTap(() => {
        let e4 = On()[n3];
        e4?.t === `skill` && Pn(e4.id, !Un(e4.id));
      }, () => {
        let e4 = On()[n3];
        e4?.t === `skill` && ft(t3.scene, K(t3), j(Un(e4.id) ? `ui.loadout.autoOnTip` : `ui.loadout.autoOffTip`));
      }), e3.onTap(() => {
        i2.loPreview = false, i2.loSel = n3;
      }, () => {
        let t4 = On()[n3];
        t4?.t === `skill` && qi(e3, t4.id);
      }), e3.onDrop = (e4) => Xt(n3, e4), e3.dragData = () => On()[n3] ? `hotbar:${n3}` : ``;
    }), a2 && c2.add(new V(r2, { h: X(r2, o2 ? 8 : 14) })), this.tray = c2.add(new V(r2, { dir: `col`, align: `stretch`, gap: a2 ? X(r2, o2 ? 6 : 13) : 10 })), a2) {
      this.stop = () => {
      };
      return;
    }
    let p2 = this.apply = new q(r2, {}, { size: M.ctl, variant: `gold`, skin: Ft, ink: I.gold900, icon: `auto-repair`, text: j(`ui.loadout.apply`) }, () => {
      En(this.busy), i2.loPreview = false;
    });
    e2.foot ? this.footNodes = [e2.foot.add(new V(r2, { grow: 1 })), e2.foot.add(p2)] : c2.add(new V(r2, { dir: `row`, justify: `end` })).add(p2), this.stop = ct(() => {
      let e3 = this.busy.on;
      p2.set({ busy: e3 });
    });
  }
  sync() {
    let e2 = Tn(), t2 = On(), n2 = wn(e2, t2), r2 = this.o.sel, i2 = r2.loSel, a2 = t2[i2] ?? null, o2 = r2.loPreview && n2.plan.length > 0 && !n2.same;
    if (this.pick = a2?.t === `skill` ? a2.id : null, (o2 ? n2.target : t2).forEach((e3, t3) => {
      let { v: r3, role: a3, ring: s3, well: c3, auto: l2 } = this.bar.cells[t3], u2 = o2 && n2.differs(t3), d2 = u2 && e3?.t === `skill` ? n2.roleOf.get(e3.id) : void 0, f2 = e3?.t === `skill` && Kn(e3.id), p2 = f2 && Un(e3.id);
      r3.setIcon(yn(e3) ?? ``), c3.shown = !yn(e3), r3.tint = e3?.t === `skill` && Wn(e3.id) ? I.gold500 : void 0, s3.shown = o2 ? u2 : t3 === i2, r3.dim = o2 ? !u2 : f2 && !p2, l2.shown = !o2 && f2, l2.state = p2, a3.text = d2 ? Cn(d2) : ``, a3.shown = o2;
    }), this.left && this.right && this.clear && this.autoSw && this.hand) {
      this.bar.tools.shown = !o2, this.bar.line.text = o2 ? j(`ui.loadout.suggest`) : `${j(`ui.loadout.slot`, { n: i2 + 1 })} · ${a2 ? bn(a2) : j(`ui.loadout.empty`)}`;
      let e3 = !o2 && a2?.t === `skill`, t3 = e3 && Kn(a2.id);
      this.autoSw.shown = t3, t3 && (this.autoSw.checked = Un(a2.id)), this.hand.shown = e3 && !M.narrow;
      let n3 = j(`ui.loadout.emptyTip`);
      this.left.set({ disabled: i2 === 0 || !a2, reason: a2 ? void 0 : n3 }), this.right.set({ disabled: i2 === 11 || !a2, reason: a2 ? void 0 : n3 }), this.clear.set({ disabled: !a2, reason: a2 ? void 0 : n3 });
    }
    this.bar.sel !== i2 && (this.bar.sel = i2, this.bar.place());
    let s2 = n2.same ? j(`ui.loadout.applied`) : j(`ui.loadout.changes`, { n: n2.changed });
    this.chip && (this.chip.shown = n2.plan.length > 0, this.chip.set({ on: o2, disabled: n2.same }), this.chipText(s2)), this.sugg && (this.sugg.shown = n2.plan.length > 0, this.sugg.set({ selected: o2, disabled: n2.same, text: s2, reason: n2.same ? j(`ui.loadout.applied`) : void 0 })), this.apply && (this.apply.set({ disabled: n2.same, text: n2.same ? j(`ui.loadout.applied`) : j(`ui.loadout.apply`), reason: n2.same ? j(`ui.loadout.applied`) : void 0 }), this.apply.shown = n2.plan.length > 0);
    let c2 = `${e2.map((e3) => e3.id).join(`,`)}|${t2.map((e3) => e3?.t === `skill` ? e3.id : ``).join(`,`)}`;
    c2 !== this.traySig && (this.traySig = c2, this.buildTray(e2, t2));
    for (let e3 of this.items) e3.v.selected = !o2 && a2?.t === `skill` && a2.id === e3.id;
  }
  chipText(e2) {
    let t2 = this.chip?.kids.find((e3) => e3 instanceof B);
    t2 && t2.text !== e2 && (t2.text = e2);
  }
  items = [];
  buildTray(e2, t2) {
    let n2 = this.r, r2 = this.o.sel, i2 = new Set(e2.map((e3) => e3.id));
    if (this.tray.clear(), this.items = [], !e2.length) {
      this.o.ongo ? this.tray.add(new Mt(n2, {}, { icon: `spell-book`, title: j(`ui.loadout.none`) })).act.add(new q(n2, {}, { size: M.ctl, variant: `primary`, icon: `spell-book`, text: j(`ui.loadout.goTrain`) }, this.o.ongo)) : this.tray.add(new B(n2, {}, { px: n2.fs(`sm`), weight: 500, color: U.sub }, j(`ui.loadout.none`)));
      return;
    }
    let a2 = !!this.o.bare, o2 = M.narrow;
    this.tray.add(new B(n2, {}, a2 ? { px: Y(n2, o2 ? 10.6 : 18.8), weight: 700, color: U.title } : { px: n2.fs(`md`), weight: 700, color: I.navy800 }, j(`ui.loadout.pick`)));
    let s2 = new Map(t2.flatMap((e3, t3) => e3?.t === `skill` ? [[e3.id, Nn(t3)]] : [])), c2 = (e3, t3) => new qt(n2, {}, { gap: e3, rowGap: t3, size: `fit`, align: `start` }), l2 = this.tray.add(a2 ? c2(X(n2, o2 ? 0 : 12), X(n2, o2 ? 7 : 12)) : c2(22, 10)), u2 = a2 ? X(n2, o2 ? 34 : 55) : 46, d2 = a2 ? X(n2, o2 ? 55.5 : 74) : 5.6 * n2.fs(`xs`) / n2.k, f2 = Math.max(0, (d2 - u2) / 2);
    for (let e3 of De()) {
      let t3 = e3.skills.filter((e4) => i2.has(e4.id));
      if (!t3.length) continue;
      let p2 = l2.add(new V(n2, { dir: `col`, align: `stretch`, gap: a2 ? X(n2, o2 ? 5.4 : 15) : 6 })), m2 = e3.type === `ultimate` || e3.type === `legend`, h2 = p2.add(new B(n2, {}, { px: a2 ? Y(n2, o2 ? 9.4 : 17) : n2.fs(`xs`), weight: 700, color: m2 ? U.value : a2 ? I.navy700 : I.navy600 }, Be(e3.type)));
      h2.measure(), h2.lay.dx = Math.min(f2, Math.max(0, t3.length * d2 - h2.mw)), a2 && o2 && (p2.lay.minW = h2.mw + f2, h2.lay.dx = f2);
      let g2 = p2.add(a2 ? c2(0, X(n2, o2 ? 6 : 10)) : c2(6, 8));
      for (let e4 of t3) {
        let t4 = g2.add(new V(n2, { dir: `col`, align: `center`, gap: a2 ? X(n2, o2 ? 4 : 6) : 3, w: d2 })), i3 = t4.add(a2 ? new ht(n2, {}, u2, false, `plain`, 1) : new ht(n2, {}, 46));
        i3.setIcon(e4.icon), i3.tint = Wn(e4.id) ? I.gold500 : void 0;
        let c3 = s2.get(e4.id);
        c3 && a2 ? Ki(n2, i3, c3, X(n2, o2 ? 11 : 22), Y(n2, o2 ? 8 : 15)) : c3 && i3.keyTag(c3), i3.onTap(() => {
          r2.loPreview = false, r2.loSel = xn(r2.loSel, e4.id);
        }, () => qi(i3, e4.id)), i3.dragData = () => `skill:${e4.id}`;
        let l3 = t4.add(new Yn(n2, a2 ? { px: Y(n2, o2 ? 7.8 : 13.2), weight: 700, color: U.title, align: `center` } : { px: n2.fs(`xs`), weight: 600, color: U.body, align: `center` }, 1.2, P.skill(e4.id)));
        l3.two = a2 && o2, dt(l3, l3.fontPx, d2 - 4, 0.72), l3.wrapTo(d2 - 4), l3.measure(), t4.lay.w = Math.max(d2, l3.mw + 4), this.items.push({ v: i3, id: e4.id });
      }
    }
  }
  drop() {
    this.stop(), this.busy.done();
    for (let e2 of this.footNodes) this.host.foot?.remove(e2);
  }
}, sa = class extends G {
  on = true;
  locked = false;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, { w: t2, h: n2, shrink: 0 }, (e3, t3, n3, r3) => {
      let i3 = e3.createLinearGradient(0, 0, 0, r3);
      this.on ? (i3.addColorStop(0, `#3fc04c`), i3.addColorStop(1, `#0fa31d`)) : (i3.addColorStop(0, `#d8dee8`), i3.addColorStop(1, `#b9c2d1`)), e3.fillStyle = i3, e3.beginPath(), e3.roundRect(0, 0, n3, r3, r3 / 2), e3.fill();
      let a2 = r3 - 4 * t3, o2 = this.on ? n3 - a2 - 2 * t3 : 2 * t3;
      e3.save(), e3.shadowColor = `rgba(20,40,30,0.35)`, e3.shadowBlur = 3 * t3, e3.shadowOffsetY = 1 * t3, e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(o2 + a2 / 2, r3 / 2, a2 / 2, 0, Math.PI * 2), e3.fill(), e3.restore();
    }, 3), this.tapMin = 40, this.onTap(() => {
      if (this.locked) {
        ft(this.scene, K(this), i2());
        return;
      }
      this.set(!this.on), r2(this.on);
    }), this.update(`1`);
  }
  set(e2, t2 = this.locked) {
    (e2 !== this.on || t2 !== this.locked) && (this.on = e2, this.locked = t2, this.c.setAlpha(t2 ? 0.75 : 1), this.update(`${e2}|${t2}`));
  }
}, ca = class extends V {
  win;
  constructor(e2, t2, n2) {
    super(e2.root, { dir: `col`, align: `stretch`, w: t2 + n2, shrink: 0, pad: [0, 0, 0, n2] }), this.win = e2;
  }
  cap() {
    return this.win.bodyMax(this);
  }
  intrinsic() {
    let [e2] = super.intrinsic();
    return [e2, this.cap()];
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, Math.min(r2, this.cap()));
  }
}, la = class {
  w;
  st;
  ongo;
  node;
  tray;
  held;
  slotL;
  pic;
  nameL;
  tagL;
  lvRow;
  lvL;
  beads;
  autoRow;
  sw;
  handL;
  empty = null;
  info;
  left;
  right;
  clear;
  tools;
  apply;
  busy = new Je();
  stop;
  picSig = ``;
  footN = [];
  constructor(e2, t2, n2, r2, i2) {
    this.w = e2, this.st = n2, this.ongo = i2;
    let a2 = e2.root, o2 = this.tray = !t2;
    this.held = r2;
    let s2 = (e3) => X(a2, e3), c2 = (e3) => Y(a2, e3), l2;
    if (o2) this.node = e2.foot.add(new V(a2, { dir: `col`, align: `stretch`, gap: s2(5), grow: 1, shrink: 1, pad: [s2(4), 0, 0, 0] })), l2 = this.node;
    else if (r2) {
      let n3 = this.node = t2.add(new ca(e2, s2(346), s2(24)));
      l2 = n3.add(new St(a2, { grow: 1, shrink: 1 }, { bar: false, content: { dir: `col`, align: `stretch`, gap: 0, pad: [s2(3), 0, s2(8), 0] } })).content, e2.body.hold(n3);
    } else l2 = this.node = t2.add(new V(a2, { dir: `col`, align: `stretch`, gap: 0, pad: [s2(6), 0, 0, 0] }));
    this.slotL = new B(a2, {}, { px: c2(17), weight: 800, color: I.gold700 }), this.pic = new mn(a2, { w: s2(o2 ? 41 : 113), h: s2(o2 ? 41 : 113), shrink: 0 }, false), this.nameL = new J(a2, {}, { px: c2(o2 ? 11 : 22.3), weight: 800, color: U.title }, ``, 1.2), this.tagL = new J(a2, {}, { px: c2(o2 ? 9.3 : 16.7), weight: o2 ? 700 : 500, color: o2 ? U.title : U.body }, ``, 1.2), this.lvL = new B(a2, { shrink: 0 }, { px: c2(o2 ? 9.3 : 19.2), weight: 800, color: U.title }), this.beads = new kn(a2, { h: s2(o2 ? 11 : 13) }, !o2, s2(o2 ? 1 : 6)), this.sw = new sa(a2, s2(o2 ? 33 : 52), s2(o2 ? 17 : 28), (e3) => {
      let t3 = On()[n2.loSel];
      t3?.t === `skill` && Pn(t3.id, e3);
    }, () => j(`ui.loadout.autoBasic`));
    let u2 = new B(a2, { shrink: 0 }, { px: c2(o2 ? 9.7 : 15.8), weight: 700, color: U.title }, j(`ui.loadout.autoUse`));
    this.handL = new B(a2, { shrink: 1 }, { px: c2(o2 ? 7.7 : 13.8), weight: 500, color: U.sub }, j(`ui.loadout.autoHand`));
    let d2 = s2(o2 ? 40 : 50), f2 = (e3, t3, n3, r3, i3) => {
      let s3 = new q(a2, { w: d2, h: d2 }, o2 || !e3 ? { variant: `soft`, round: true, icon: t3, iconSize: d2 * 0.5, tip: n3, ...i3 ? { arrow: i3 } : {} } : { variant: `soft`, round: true, text: e3, ink: I.navy800, px: c2(26), tip: n3 }, r3);
      return s3.tapMin = 40, s3;
    };
    if (this.left = f2(`←`, `plain-arrow`, j(`ui.loadout.left`), () => {
      n2.loSel = Sn(n2.loSel, -1);
    }, `left`), this.right = f2(`→`, `plain-arrow`, j(`ui.loadout.right`), () => {
      n2.loSel = Sn(n2.loSel, 1);
    }, `right`), this.clear = f2(``, `cross-mark`, j(`ui.loadout.clear`), () => Gn(n2.loSel)), this.apply = new q(a2, { w: s2(o2 ? 127 : 346), h: s2(o2 ? 40 : 54) }, { variant: `gold`, icon: `sparkles`, iconSize: s2(o2 ? 18 : 30), px: c2(o2 ? 11.1 : 21.7), text: j(`ui.loadout.apply`) }, () => {
      En(this.busy), n2.loPreview = false;
    }), this.stop = ct(() => {
      let e3 = this.busy.on;
      this.apply.set({ busy: e3 });
    }), o2) {
      l2.add(this.slotL).shown = false;
      let e3 = l2.add(new V(a2, { dir: `row`, align: `start`, gap: s2(8), pad: [0, 0, 0, s2(8)] }));
      e3.add(this.pic), this.info = e3.add(new V(a2, { dir: `col`, align: `stretch`, gap: s2(2), grow: 1, shrink: 1, w: 0 })), this.info.add(this.nameL), this.info.add(this.tagL), this.lvRow = this.info.add(new V(a2, { dir: `row`, align: `center`, gap: s2(3) })), this.lvRow.add(this.lvL), this.lvRow.add(this.beads), this.autoRow = l2.add(new Kt(a2, {}, s2(8), s2(4)));
      let t3 = this.autoRow.add(new V(a2, { dir: `row`, align: `center`, gap: s2(6), minH: s2(32) }));
      t3.add(u2), t3.add(this.sw), this.autoRow.add(this.handL);
      let n3 = l2.add(new V(a2, { dir: `row`, align: `center`, gap: s2(7), pad: [0, 0, 0, s2(29)] }));
      this.tools = n3, n3.add(this.left), n3.add(this.right), n3.add(this.clear), n3.add(new V(a2, { grow: 1 })), n3.add(this.apply);
      return;
    }
    l2.add(this.slotL), l2.add(new V(a2, { h: s2(10) }));
    let p2 = l2.add(new V(a2, { dir: `row`, align: `start`, gap: s2(10), pad: [0, 0, 0, s2(4)] }));
    p2.add(this.pic), this.info = p2.add(new V(a2, { dir: `col`, align: `stretch`, gap: s2(6), grow: 1, shrink: 1, w: 0, pad: [s2(14), 0, 0, 0] })), this.info.add(this.nameL), this.info.add(this.tagL), this.lvRow = l2.add(new V(a2, { dir: `col`, align: `stretch`, gap: s2(13), pad: [s2(11), 0, 0, 0] })), this.lvRow.add(this.lvL), this.lvRow.add(this.beads), this.autoRow = l2.add(new V(a2, { dir: `row`, align: `center`, gap: s2(8), pad: [s2(33), 0, 0, 0] })), this.autoRow.add(this.sw), this.autoRow.add(u2), this.autoRow.add(new V(a2, { w: s2(10) })), this.autoRow.add(this.handL), this.tools = l2.add(new V(a2, { dir: `row`, justify: `center`, align: `center`, gap: s2(32), pad: [s2(30), 0, 0, 0] })), this.tools.add(this.left), this.tools.add(this.right), this.tools.add(this.clear), l2.add(new V(a2, { dir: `row`, justify: `center`, pad: [s2(23), 0, 0, 0] })).add(new q(a2, { w: s2(164), h: s2(41) }, { variant: `soft`, px: c2(17.2), text: j(`ui.loadout.goTrain`) }, () => this.ongo())), this.empty = l2.add(new Mt(a2, {}, { icon: `crossed-swords`, title: j(`ui.loadout.pickHint`) })), r2 ? this.node.add(new V(a2, { dir: `row`, justify: `center`, shrink: 0, pad: [0, 0, s2(34), 0] })).add(this.apply) : this.footN = [e2.foot.add(new V(a2, { grow: 1 })), e2.foot.add(this.apply)];
  }
  sync() {
    let e2 = this.st, t2 = Tn(), n2 = On(), r2 = wn(t2, n2), i2 = e2.loSel, a2 = n2[i2] ?? null, o2 = e2.loPreview && r2.plan.length > 0 && !r2.same, s2 = a2?.t === `skill` ? d(a2.id) : void 0, c2 = j(`ui.loadout.slot`, { n: i2 + 1 }), l2 = yn(a2) ?? ``;
    l2 !== this.picSig && (this.picSig = l2, this.pic.icon(l2)), this.pic.shown = !!a2, this.slotL.text = c2, this.nameL.text = this.tray ? `${c2} · ${a2 ? bn(a2) : j(`ui.loadout.empty`)}` : a2 ? bn(a2) : j(`ui.loadout.empty`);
    let u2 = s2 ? s2.basic ? j(`ui.skill.type.basic`) : j(`ui.skill.type.${s2.type}`) : ``;
    if (this.tagL.text = s2 ? `${s2.variant ? P.variant(s2.variant) : P.element(s2.element)} · ${u2}` : a2 ? `` : j(`ui.loadout.emptyTip`), this.tagL.shown = !!this.tagL.text, this.lvRow.shown = !!s2, s2) {
      let e3 = Fe(s2), t3 = ze(s2);
      this.lvL.text = j(`ui.skill.levelOf`, { lv: e3, cap: t3 }), this.beads.set(t3, e3);
    }
    this.autoRow.shown = !!s2, s2 && this.sw.set(!Kn(s2.id) || Un(s2.id), !Kn(s2.id)), this.empty && (this.empty.shown = !a2, this.info.parent.shown = !!a2, this.slotL.shown = true);
    let f2 = o2 || !a2, p2 = a2 ? void 0 : j(`ui.loadout.emptyTip`);
    this.left.set({ disabled: f2 || i2 === 0, reason: p2 }), this.right.set({ disabled: f2 || i2 === 11, reason: p2 }), this.clear.set({ disabled: f2, reason: p2 }), this.apply.set({ disabled: r2.same, text: r2.same ? j(`ui.loadout.applied`) : j(`ui.loadout.apply`), reason: r2.same ? j(`ui.loadout.applied`) : void 0 }), this.apply.shown = r2.plan.length > 0;
  }
  show(e2) {
    this.held && (e2 ? this.w.body.hold(this.node) : this.w.body.unpin(this.node));
  }
  drop() {
    this.stop(), this.busy.done(), this.held && this.w.body.unpin(this.node), this.tray && this.w.foot.remove(this.node);
    for (let e2 of this.footN) this.w.foot.remove(e2);
  }
}, ua = { cols: 6, rows: 5, fps: 12, still: 20 }, da = `#ffffff`, fa = { nu: `bust-nu`, nam: `bust-nam` };
function pa(e2, t2, n2) {
  return new G(e2, { w: n2, h: n2, shrink: 0 }, (e3, n3, r2, i2) => {
    e3.fillStyle = I.navy800;
    let a2 = r2 / 2, o2 = i2 * 0.4, s2 = r2 * 0.2;
    t2 === `nu` && (e3.beginPath(), e3.arc(a2, i2 * 0.13, r2 * 0.11, 0, Math.PI * 2), e3.fill(), e3.beginPath(), e3.ellipse(a2, o2 + i2 * 0.06, s2 * 1.25, s2 * 1.35, 0, 0, Math.PI * 2), e3.fill()), e3.beginPath(), e3.arc(a2, o2, s2, 0, Math.PI * 2), e3.fill(), e3.beginPath(), e3.moveTo(r2 * 0.12, i2), e3.bezierCurveTo(r2 * 0.12, i2 * 0.66, r2 * 0.3, i2 * 0.62, a2, i2 * 0.62), e3.bezierCurveTo(r2 * 0.7, i2 * 0.62, r2 * 0.88, i2 * 0.66, r2 * 0.88, i2), e3.closePath(), e3.fill();
  }, 0, () => `bust-${t2}`);
}
var ma = 0.09, ha = (e2, t2, n2) => {
  let r2 = e2.createLinearGradient(0, n2 * 0.91, 0, n2);
  r2.addColorStop(0, `rgba(255,255,255,0)`), r2.addColorStop(1, da), e2.fillStyle = r2, e2.fillRect(0, n2 * 0.91, t2, n2 * ma);
}, ga = class extends Yt {
  cut = [0, 0, 0, 0];
  src(e2) {
    return super.src(e2), ve(e2, () => this.crop()), this;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = Math.max(n2, r2 * 16 / 9), a2 = i2 * 9 / 16, o2 = (i2 - n2) / 2, s2 = (a2 - r2) * 0.8;
    this.cut = [o2, s2, n2, r2], super.arrange(e2 - o2, t2 - s2, i2, a2), this.crop();
  }
  crop() {
    let e2 = this.c.list.find((e3) => e3 instanceof Jn.GameObjects.Image), t2 = e2?.frame;
    if (!e2 || !t2 || e2.texture.key === `__WHITE` || !this.w || !this.h) return;
    let n2 = t2.width / this.w, r2 = t2.height / this.h, [i2, a2, o2, s2] = this.cut;
    e2.setCrop(i2 * n2, a2 * r2, o2 * n2, s2 * r2);
  }
}, _a = class extends G {
  im = null;
  constructor(e2, t2) {
    super(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n2, r2) => {
      let i2 = this.im;
      i2 && (ye(e3, i2, n2, r2, [0.5, 0.6]), ha(e3, n2, r2));
    }), t2 && ve(t2, (e3) => {
      this.c.active && (this.im = e3, this.update(`${t2}|1`));
    });
  }
}, va = class extends V {
  face;
  name;
  lockN;
  constructor(e2, t2, n2, r2, i2, a2, o2) {
    super(e2, { dir: `col`, align: `center`, gap: X(e2, M.narrow ? 5 : 8), w: a2 });
    let s2 = this.add(new V(e2, { w: t2, h: t2 }));
    this.face = s2.add(new z(e2, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, `skin-medal`, null));
    let c2 = Math.round(t2 * 0.88), l2 = s2.add(new W(e2, c2, n2));
    l2.lay.abs = { x: (t2 - c2) / 2, y: (t2 - c2) / 2 };
    let u2 = Math.round(t2 * 0.3);
    this.lockN = s2.add(new z(e2, { abs: { r: -2, y: -2 }, w: u2, h: u2, dir: `row`, align: `center`, justify: `center` }, `mau-medal-lock`, { r: H.pill, fill: I.navy800, border: [1.5, `#ffffff`] })), this.lockN.add(new W(e2, Math.round(u2 * 0.66), `padlock`, `#ffffff`, true)), this.lockN.shown = false, this.name = this.add(new ut(e2, {}, { px: o2, weight: 700, color: U.title, align: `center` }, 1.2, 2, r2)), this.name.setWrap(a2), this.onTap(i2), this.selected = false;
  }
  set selected(e2) {
    this.face.setSkin(e2 ? `skin-medal-on` : `skin-medal`, { r: H.pill, fill: e2 ? [[0, `#fff8de`], [1, I.gold200]] : [[0, `#ffffff`], [1, I.sky200]], border: [2.5, `#ffffff`], drop: e2 ? [[0, 16, `rgba(255, 196, 60, 0.8)`], [2, 3, R(0.2)]] : [[2, 3, R(0.22)]] });
  }
  set locked(e2) {
    this.lockN.shown = e2;
  }
}, ya = (e2, t2, n2) => new G(e2, { w: n2, h: n2, shrink: 0 }, (e3, n3, r2) => {
  if (e3.strokeStyle = t2 ? `#2fa843` : `#e5372c`, e3.lineWidth = r2 * 0.22, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), t2) e3.moveTo(r2 * 0.14, r2 * 0.52), e3.lineTo(r2 * 0.4, r2 * 0.78), e3.lineTo(r2 * 0.88, r2 * 0.22);
  else {
    let t3 = r2 * 0.18, n4 = r2 - t3;
    e3.moveTo(t3, t3), e3.lineTo(n4, n4), e3.moveTo(n4, t3), e3.lineTo(t3, n4);
  }
  e3.stroke();
}, 2), ba = class extends V {
  fill = [];
  low = null;
  high = null;
  bleed = () => [0, 0];
  at = [12, 12, 12, 12];
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let [i2, a2] = this.bleed(), [o2, s2, c2, l2] = this.at;
    for (let e3 of this.fill) e3.c.active && e3.arrange(-i2, 0, n2 + i2 + a2, r2);
    if (this.low) {
      let e3 = this.low;
      e3.measure(), e3.arrange(o2, s2, Math.min(e3.mw, n2 - o2 - c2), e3.mh);
    }
    if (this.high) {
      let e3 = this.high;
      e3.measure(), e3.arrange(n2 - e3.mw - c2, l2, e3.mw, e3.mh);
    }
  }
}, xa = class extends V {
  stage = null;
  under = null;
  room = () => 0;
  minH = 120;
  maxH = 1 / 0;
  measure() {
    if (this.stage && this.under) {
      this.under.measure();
      let e2 = this.lay.gap ?? 0;
      this.stage.lay.h = Math.max(this.minH, Math.min(this.maxH, Math.floor(this.room() - this.under.mh - e2)));
    }
    super.measure();
  }
}, Sa = class {
  w;
  st;
  box;
  art = null;
  clip;
  veil;
  title;
  tag;
  gens;
  strip;
  medals = /* @__PURE__ */ new Map();
  stripSig = ``;
  desc;
  conds;
  act;
  gen = N.appearance?.gender === `nam` ? `nam` : `nu`;
  constructor(e2, t2, n2) {
    this.w = e2, this.st = n2;
    let r2 = e2.root, i2 = M.narrow && !M.short, a2 = M.short ? 0.7 : 1, o2 = (e3) => X(r2, e3 * a2), s2 = (e3) => Y(r2, e3 * a2);
    this.m = { narrow: i2, L: o2, P: s2 };
    let c2 = t2.add(new xa(r2, { dir: `col`, align: `stretch`, gap: i2 ? 0 : o2(2) }));
    this.box = c2.add(new ba(r2, { h: i2 ? o2(240) : 260 }));
    let l2 = () => {
      let t3 = e2.body.content.lay.pad;
      return typeof t3 == `number` ? [t3, t3] : t3?.length === 4 ? [t3[3], t3[1]] : t3?.length === 2 ? [t3[1], t3[1]] : [0, 0];
    };
    this.box.bleed = l2, this.box.at = i2 ? [o2(3), o2(3), o2(1), o2(4)] : [o2(8), o2(16), o2(8), o2(16)], this.clip = this.box.add(new ga(r2, { abs: { x: 0, y: 0 } }, ua)), this.veil = this.box.add(new G(r2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => ha(e3, n3, r3)));
    let u2 = this.box.add(new V(r2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: o2(10) }));
    this.title = u2.add(new B(r2, { shrink: 1 }, { px: s2(i2 ? 15.2 : 33.5), weight: 800, color: `#ffffff`, halo: I.navy900, stroke: i2 ? 4 : 6 }, ``)), this.tag = u2.add(new z(r2, { dir: `row`, align: `center`, pad: i2 ? [o2(2), o2(7)] : [o2(5), o2(14)] }, `skin-inuse`, { r: H.pill, fill: [[0, `#fbfff2`], [1, `#e2f4cf`]], border: [2, `#7fbf55`], drop: [[1, 3, R(0.2)]] })), this.tag.add(new B(r2, {}, { px: s2(i2 ? 9.5 : 16), weight: 800, color: I.jade700 }, j(`ui.skill.skinInUse`))), this.gens = this.box.add(new It(r2, { abs: { x: 0, y: 0 }, gap: o2(i2 ? 5 : 10) }, [`nu`, `nam`].map((e3) => [e3, j(`ui.kd.fxSkinGen.${e3}`), fa[e3]]), this.gen, (e3) => {
      this.gen = e3, this.sync();
    }, { size: `lg`, look: `ink`, fit: { px: s2(i2 ? 9.3 : 15.5), h: o2(i2 ? 24 : 43), w: o2(i2 ? 58 : 119), pad: o2(i2 ? 6 : 14), gap: o2(i2 ? 3 : 8), icon: o2(i2 ? 9 : 16) }, iconNode: (e3, t3) => pa(r2, e3 === `bust-nu` ? `nu` : `nam`, t3) })), this.box.fill = [this.clip, this.veil], this.box.low = u2, this.box.high = this.gens;
    let d2 = c2.add(new V(r2, i2 ? { dir: `col`, align: `stretch`, gap: 0, pad: [0, o2(2), o2(2), o2(2)] } : { dir: `row`, align: `center`, gap: o2(24), pad: [0, 0, o2(4), o2(6)] }));
    this.strip = d2.add(new Kt(r2, { shrink: 0 }, 0, o2(10), `center`));
    let f2 = d2.add(new V(r2, i2 ? { dir: `col`, align: `stretch`, gap: 0, pad: [o2(13), o2(6), 0, o2(6)] } : { dir: `col`, align: `stretch`, gap: o2(14), grow: 1, shrink: 1, w: 0, pad: [o2(16), 0, 0, 0] }));
    this.desc = f2.add(new J(r2, {}, { px: s2(i2 ? 10.3 : 17), weight: 500, color: U.title }, ``, i2 ? 1.44 : 1.5)), this.conds = f2.add(new V(r2, i2 ? { dir: `row`, align: `center`, gap: o2(13), pad: [o2(13), 0, 0, 0] } : { dir: `row`, align: `center`, gap: o2(26) }));
    let p2 = i2 ? d2.add(new V(r2, { dir: `col`, align: `stretch`, pad: [o2(16), 0, 0, 0] })) : d2.add(new V(r2, { dir: `row`, shrink: 0 }));
    this.act = p2.add(new q(r2, i2 ? { h: o2(39) } : { w: o2(244), h: o2(58) }, { variant: `gold`, icon: `skin-chieu`, iconSize: o2(i2 ? 27 : 30), px: s2(i2 ? 14 : 18.6), text: `` }, () => this.run())), c2.stage = this.box, c2.under = d2, c2.room = () => e2.bodyMax(c2) - 2, c2.minH = o2(i2 ? 240 : 160), this.wrap = c2;
  }
  wrap;
  m;
  cur(e2) {
    let t2 = this.st.skSel;
    return t2 !== null && (t2 === `` || e2.some((e3) => e3.id === t2)) ? t2 : e2.find((e3) => e3.active)?.id ?? ``;
  }
  sync() {
    let e2 = this.w.root, t2 = vn(), n2 = this.cur(t2), r2 = N.sect ?? `thaiHu`, i2 = t2.find((e3) => e3.id === n2), a2 = `${r2}|${t2.map((e3) => e3.id).join(`,`)}|${j(`ui.skill.fxDefault`)}`;
    if (a2 !== this.stripSig) {
      this.stripSig = a2, this.strip.clear(), this.medals.clear();
      let { narrow: n3, L: i3, P: o3 } = this.m, c3 = i3(n3 ? 69 : 97), l3 = i3(n3 ? 127 : 142), u2 = o3(n3 ? 9.6 : 14), d2 = (t3, n4, r3) => this.medals.set(t3, this.strip.add(new va(e2, c3, n4, r3, () => {
        this.st.skSel = t3;
      }, l3, u2)));
      d2(``, ue(`sect/crest-${r2}`) ? `sect/crest-${r2}` : `yin-yang`, j(`ui.skill.fxDefault`));
      for (let e3 of t2) d2(e3.id, s[e3.id]?.fxIcon ?? `skin-chieu`, P.cos(e3.id));
    }
    for (let [e3, r3] of this.medals) r3.selected = e3 === n2, r3.locked = !!e3 && !t2.find((t3) => t3.id === e3)?.done;
    i2 ? (this.art &&= (this.box.remove(this.art), null), this.veil.shown = true, this.box.fill = [this.clip, this.veil], this.clip.shown = true, this.clip.src(le(`art/skin-${i2.id}-${this.gen}`)), this.title.text = P.cos(i2.id)) : (this.clip.shown = false, this.art || (this.art = this.box.add(new _a(e2, ue(`art/sect-${r2}`) ? le(`art/sect-${r2}`) : ``)), this.box.c.sendToBack(this.art.c)), this.veil.shown = false, this.box.fill = [this.art], this.title.text = j(`ui.skill.fxDefault`)), this.m.narrow && (this.wrap.maxH = i2 ? Math.max(this.wrap.minH, this.w.inner()) : 1 / 0);
    let o2 = i2 ? i2.active : !t2.some((e3) => e3.active);
    if (this.tag.shown = o2, this.gens.shown = !!i2, this.gens.value = this.gen, this.desc.text = i2 ? j(this.gen === `nam` ? `ui.kd.fxSkinNam` : `ui.kd.fxSkinNu`) : j(`ui.skill.skinDefaultDesc`, { sect: P.sectShort(r2) }), this.conds.clear(), i2) {
      let { narrow: t3, L: n3, P: r3 } = this.m, a3 = (i3, a4) => {
        let o3 = this.conds.add(t3 ? new z(e2, { dir: `row`, align: `center`, gap: n3(8), h: n3(20), pad: [0, n3(12), 0, n3(10)], shrink: 1 }, i3 ? `skin-cond` : `skin-cond-off`, { r: H.pill, fill: i3 ? `#eaf6e3` : `#e7eaf0` }) : new V(e2, { dir: `row`, align: `center`, gap: n3(10), shrink: 1 }));
        o3.add(ya(e2, i3, n3(t3 ? 9.4 : 14))), o3.add(new B(e2, { shrink: 1 }, { px: r3(t3 ? 10.3 : 17.5), weight: 700, color: U.title }, a4));
      };
      a3(i2.done, j(`ui.skill.skinHave`, { n: i2.n, max: i2.max })), a3(i2.wearing, j(i2.wearing ? `ui.skill.skinWearing` : `ui.skill.skinNotWearing`, { name: P.cos(i2.id) }));
    }
    let [c2, l2] = i2 ? i2.active ? [j(`ui.skill.skinInUse`), false] : i2.done ? i2.wearing ? [j(`ui.skill.skinUse`), true] : [j(`ui.skill.skinWearUse`, { name: P.cos(i2.id) }), true] : [j(`ui.skill.skinGo`), true] : o2 ? [j(`ui.skill.skinInUse`), false] : [j(`ui.skill.skinUseDefault`), true];
    this.act.set({ text: c2, disabled: !l2, variant: l2 ? `gold` : `grey`, icon: l2 ? i2 && !i2.done ? `pagoda` : `skin-chieu` : `` }), this.act.parent.shown = l2;
  }
  run() {
    let e2 = vn(), t2 = e2.find((t3) => t3.id === this.cur(e2));
    if (!t2) {
      F(`cosFx`, { on: false });
      return;
    }
    if (!t2.done) {
      We.kdTab = `xam`, xe(`kyDuyen`, true);
      return;
    }
    t2.wearing || F(`cos`, { slot: `outfit`, id: t2.id }), F(`cosFx`, { on: true });
  }
  drop() {
  }
}, Ca = /* @__PURE__ */ new WeakMap(), wa = () => M.narrow && !M.short, Ta = { id: `skills`, title: () => j(`ui.win.skills`), icon: `spell-book`, get width() {
  return M.short ? 1080 : 1140;
}, make: Ea, get tall() {
  return M.dev === `tablet`;
}, get maxHeight() {
  return M.dev === `tablet` ? 760 : void 0;
}, get fixedNav() {
  return wa();
}, phoneFrame: 634, saveLayoutState: (e2) => {
  let t2 = Ca.get(e2);
  return (e3) => {
    t2 && Ca.set(e3, t2);
  };
} };
function Ea(e2) {
  let t2 = e2.root, r2 = Ca.get(e2), i2 = r2 ?? rr();
  Ca.set(e2, i2), r2 && (i2.pop = false, i2.tpPop = false);
  let a2 = !!r2;
  e2.watch(() => {
    let e3 = Se.skillPick;
    e3 && n(() => {
      i2.picked = e3, i2.tab = `tree`, Se.skillPick = null;
    });
  }), e2.watch(() => {
    let e3 = Se.skillTab;
    e3 && n(() => {
      i2.tab = e3, Se.skillTab = null;
    });
  });
  let o2 = () => {
    let e3 = Ee(De());
    return [[`tree`, j(`ui.skill.tabTree`), { icon: `spell-book`, badge: e3.tree }], [`tamPhap`, j(`ui.skill.tabTamPhap`), { icon: `yin-yang`, badge: e3.tamPhap }], [`bar`, j(`ui.loadout.tab`), { icon: `crossed-swords` }], [`skin`, j(`ui.skill.tabSkin`), { icon: `skin-chieu` }]].filter((e4) => e4[0] !== `skin` || !_n());
  }, s2 = e2.nav ?? (M.short ? e2.body.content.add(new V(t2, { dir: `row`, align: `center`, gap: 8 })) : e2.body.content), c2 = s2.add(new kt(t2, M.short ? { w: 0, grow: 1, shrink: 1 } : {}, { items: n(o2), value: ``, ...M.narrow ? {} : { rule: false } }, (e3) => {
    i2.tab = e3;
  }));
  e2.nav || e2.body.pin(M.short ? s2 : c2);
  let l2 = e2.body.content.add(new V(t2, { dir: `col`, align: `stretch` })), u2 = /* @__PURE__ */ new Map(), d2 = ``, f2 = false, p2 = null, m2 = (t3) => {
    t3.pos = e2.body.pos, t3.nap.sleep(), t3.node.shown = false, t3.view.show?.(false), t3.was = t3.foot.map((e3) => e3.shown);
    for (let e3 of t3.foot) e3.shown = false;
    e2.syncFoot();
  }, h2 = (t3) => {
    t3.node.shown = true, t3.view.show?.(true), t3.foot.forEach((e3, n2) => {
      e3.shown = t3.was[n2] ?? true;
    }), t3.nap.wake(), e2.syncFoot(), e2.body.restore(t3.pos);
  }, g2 = (e3) => {
    let t3 = u2.get(e3);
    t3 && (u2.delete(e3), t3.view.drop(), t3.nap.drop(), l2.c.active && l2.remove(t3.node));
  };
  e2.watch(() => {
    c2.items = o2();
    let r3 = i2.tab;
    c2.h > 0 ? c2.value = r3 : e2.scene.events.once(Jn.Scenes.Events.POST_UPDATE, () => {
      c2.c.active && (c2.value = i2.tab);
    });
    let s3 = i2.tab, _2 = s3 === `tamPhap` && Ni();
    (s3 !== d2 || _2 !== f2) && n(() => {
      let n2 = s3 === d2;
      d2 = s3, f2 = _2, pt(), n2 ? (p2 = null, g2(s3), e2.syncFoot()) : p2 && m2(p2);
      let r4 = u2.get(s3);
      if (r4 && (r4.nb ?? false) === _2) {
        u2.delete(s3), u2.set(s3, r4), p2 = r4, h2(r4);
        return;
      }
      r4 && g2(s3);
      let o3 = l2.add(new V(t2, { dir: `col`, align: `stretch` })), c3 = new Ut(e2.scene, null), v3 = new Set(e2.foot.kids);
      for (p2 = { node: o3, view: c3.run(() => s3 === `tree` ? new Aa(e2, o3, i2) : s3 === `tamPhap` ? _2 ? new Ui(e2, o3, i2, _2) : new ki(e2, o3, i2, a2) : s3 === `skin` ? new Sa(e2, o3, i2) : new ja(e2, o3, i2)), nap: c3, foot: e2.foot.kids.filter((e3) => !v3.has(e3)), was: [], pos: 0, nb: _2 }, u2.set(s3, p2); u2.size > zt(); ) g2(u2.keys().next().value);
      a2 = false, e2.body.toStart();
    });
    let v2 = p2;
    v2 && v2.nap.run(() => v2.view.sync());
  }), e2.onDispose(() => {
    for (let e3 of [...u2.keys()]) g2(e3);
    p2 = null;
  });
}
var Da = (e2) => !M.narrow && e2.inner() > 1e3, Oa = class extends V {
  body;
  sc = null;
  two;
  win;
  constructor(e2, t2) {
    let n2 = e2.root;
    super(n2, { dir: `col`, align: `stretch`, ...t2 ? { w: 340, shrink: 0 } : {} }), this.two = t2, this.win = e2, t2 ? (this.sc = this.add(new St(n2, { grow: 1 }, { content: { dir: `col`, align: `stretch`, gap: 8, pad: 12 } })), this.sc.hintW = 338, this.body = this.sc.content) : this.body = this.add(new V(n2, { dir: `col`, align: `stretch`, gap: 8, pad: 12 }));
  }
  keyed(e2) {
    this.sc?.keyed(e2);
  }
  cap() {
    let e2 = this.win.body.content.kids.find((e3) => e3 instanceof kt);
    return this.win.bodyMax() - (e2?.mh ?? 46) - 10;
  }
  intrinsic() {
    let [e2, t2] = super.intrinsic();
    return this.two ? [340, this.cap()] : [e2, t2];
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, this.two ? Math.min(r2, this.cap()) : r2);
  }
}, ka = class extends V {
  body;
  act;
  sc;
  win;
  constructor(e2) {
    let t2 = e2.root, n2 = X(t2, 364), r2 = (e3) => X(t2, e3);
    super(t2, { dir: `col`, align: `stretch`, w: n2, shrink: 0, pad: [r2(28), 0, r2(28), 0] }), this.win = e2, this.sc = this.add(new St(t2, { shrink: 1 }, { content: { dir: `col`, align: `stretch`, pad: [3, r2(14), 0, 3] } })), this.sc.hintW = n2, this.body = this.sc.content, this.add(new V(t2, { grow: 1, minH: r2(28) })), this.act = this.add(new Fn(t2, false, { w: r2(320), h: r2(68), px: Y(t2, 17), cpx: Y(t2, 19), ic: r2(19) }));
  }
  keyed(e2) {
    this.sc.keyed(e2);
  }
  dense(e2) {
    let t2 = this.lay.pad, n2 = X(this.root, e2 ? 4 : 28), r2 = X(this.root, e2 ? 15 : 28);
    (t2[0] !== n2 || t2[2] !== r2) && (t2[0] = n2, t2[2] = r2, this.root.dirty());
  }
  tabsH() {
    return (this.win.body.content.kids.find((e2) => e2 instanceof kt)?.mh ?? 46) + (this.win.body.content.lay.gap ?? 10);
  }
  cap() {
    return this.win.bodyMax() - this.tabsH();
  }
  intrinsic() {
    return super.intrinsic(), [this.lay.w, this.cap()];
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.tabsH();
    this.lay.dy = -i2, super.arrange(e2, t2, n2, Math.min(r2, this.cap()) + i2);
  }
}, Aa = class {
  w;
  st;
  book;
  pathHost;
  path = null;
  pathSig = ``;
  side = null;
  info = null;
  foot = null;
  tray = null;
  pop = null;
  popupDetails;
  fill;
  seek = true;
  lessonPicked = null;
  lessonTarget;
  onPost = () => {
    if (this.pop && gt() !== this.pop.root && (this.pop = null, this.st.pop = false), this.seek && this.path && this.path.h > 0) {
      this.seek = false;
      let e2 = this.path.gift, t2 = this.w.body;
      if (!e2 || this.lessonTarget) return;
      let n2 = t2.offsetOf(e2), r2 = Math.min(e2.h, X(this.w.root, 40));
      if (n2 + r2 <= t2.pos + t2.h) return;
      if (this.w.nav) {
        let e3 = this.path.lay.gap ?? 0, i2 = n2 + r2 - t2.h, a2 = this.path.kids.filter((e4) => e4.shown).map((n3) => t2.offsetOf(n3) - e3).find((r3) => r3 >= i2 && r3 <= t2.max + 0.5 && r3 <= n2 - e3);
        if (a2 !== void 0) {
          t2.scrollTo(a2);
          return;
        }
      }
      t2.reveal(e2);
    }
  };
  constructor(e2, t2, n2) {
    this.w = e2, this.st = n2;
    let r2 = e2.root, i2 = Da(e2), a2 = wa();
    this.popupDetails = !a2 && (M.narrow || M.dev === `tablet` && !i2), this.fill = !!Ta.tall || i2, this.book = t2.add(new V(r2, i2 ? { dir: `row`, align: `stretch`, gap: 12 } : { dir: `col`, align: `stretch`, gap: 12 }));
    let o2 = { dir: `col`, align: `stretch`, ...i2 ? { w: 0, grow: 1, shrink: 1 } : {} };
    if (this.pathHost = this.book.add(this.fill ? new gn(r2, o2, (n3) => Math.max(n3, Math.floor(e2.bodyMax(t2)))) : new V(r2, o2)), i2) {
      let t3 = this.side = this.book.add(new ka(e2));
      this.info = t3.body.add(new Ln(r2, `col`)), e2.body.hold(t3);
    } else if (a2) {
      let t3 = e2.foot.add(new V(r2, { dir: `col`, align: `stretch`, gap: X(r2, 6), grow: 1, shrink: 1 })), n3 = t3.add(new Bn(r2, () => this.openCard())), i3 = n3.tail.add(new Fn(r2, false, { w: X(r2, 114), h: X(r2, 50), px: Y(r2, 13.7), cpx: Y(r2, 14), ic: X(r2, 20), solo: true })), a3 = t3.add(new Fn(r2, false, { w: (e2.body.hintW ?? e2.inner()) - 16, h: X(r2, 38), px: Y(r2, 14.8), cpx: Y(r2, 15.9), ic: X(r2, 13), solo: true }));
      a3.shown = false, this.tray = { view: n3, act: i3, pair: a3 };
    } else if (!this.popupDetails) {
      this.side = this.book.add(new Oa(e2, i2)), this.info = this.side.body.add(new Ln(r2)), i2 && e2.body.hold(this.side);
      let t3 = e2.foot.add(new V(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })), n3 = t3.add(new B(r2, { shrink: 1 }, { px: r2.fs(`sm`), weight: 700, color: U.title })), a3 = t3.add(new B(r2, {}, { px: r2.fs(`xs`), weight: 500, color: U.body })), o3 = e2.foot.add(new Fn(r2, true));
      this.foot = { box: t3, name: n3, lv: a3, act: o3 };
    }
    e2.scene.events.on(Jn.Scenes.Events.POST_UPDATE, this.onPost);
  }
  lesson(e2) {
    let t2 = e2.find((e3) => e3.type === `basic`)?.skills[0], n2 = t2 && Ge(t2) && en(`skillAction`) ? t2 : void 0, r2 = N.quests?.active.c1_hocVo, i2 = r2 && !(r2[1] ?? 0) ? e2.find((e3) => e3.type === `active`)?.skills.find((e3) => !Fe(e3) && Ge(e3)) : void 0;
    return i2 && (!n2 || Oe() < ke(n2) + ke(i2)) ? en(`questSkillAction`) ? i2 : void 0 : n2;
  }
  build(e2) {
    this.pathHost.clear(), this.path = this.pathHost.add(new tr(this.w.root, e2, (e3, t2) => this.pick(e3, t2), () => {
      this.st.tab = `tamPhap`;
    }, this.fill, (e3) => this.lessonTarget?.id === e3.id && (this.lessonPicked !== e3.id || this.popupDetails && !this.st.pop)));
  }
  pick(e2, t2) {
    if (A.sfx(`click`), this.st.picked = e2.id, this.lessonPicked = e2.id, !this.popupDetails) {
      this.sync();
      return;
    }
    let n2 = fn(this.w.scene, K(t2), (e3, t3, n3) => {
      let r2 = e3.add(new Ln(n3)), i2 = t3.add(new Fn(n3, false));
      this.pop = { root: null, info: r2, act: i2 };
    }, { width: 320, place: M.short || !M.narrow ? `side` : `down` });
    this.pop && (this.pop.root = n2), this.st.pop = true, this.sync();
  }
  openCard() {
    let e2 = this.w, t2 = (e2.nav ?? e2.body.content).kids.find((e3) => e3 instanceof kt), n2 = tt();
    if (!t2) return;
    A.sfx(`click`);
    let r2 = K(t2), i2 = K(e2.foot), a2 = r2.y + r2.h, o2 = r2.w / n2, s2 = Math.max(200, (i2.y + i2.h - a2) / n2 - 8), c2 = bt(e2.scene, { x: r2.x, y: a2, w: r2.w, h: 0 }, (e3, t3) => {
      let n3 = (e4) => X(t3, e4);
      e3.lay.w = o2, e3.lay.align = `stretch`;
      let r3 = e3.add(new z(t3, { dir: `col`, align: `stretch`, h: s2 }, `skill-card-face`, { ...yt, cloud: 0 })), i3 = r3.add(new St(t3, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, pad: [n3(14), n3(16), n3(8), n3(16)] } }));
      i3.hintW = o2 - 2;
      let a3 = i3.content.add(new Ln(t3, `full`)), c3 = r3.add(new V(t3, { dir: `col`, align: `center`, pad: [n3(6), n3(10), n3(10), n3(10)] })).add(new Fn(t3, false, { w: o2 - n3(20), h: n3(39), px: Y(t3, 13.7), cpx: Y(t3, 13), ic: n3(18) }));
      r3.add(new vt(t3, n3(24), pt)).lay.abs = { r: n3(9), y: n3(11) }, this.pop = { root: null, info: a3, act: c3 };
    }, o2, { dim: false, align: `start`, gap: 2 });
    this.pop && (this.pop.root = c2), this.st.pop = true, this.sync();
  }
  sync() {
    let e2 = De(), t2 = e2.map((e3) => e3.skills.map((e4) => e4.id).join(`,`)).join(`|`);
    t2 !== this.pathSig && n(() => {
      this.pathSig = t2, this.build(e2);
    });
    let r2 = this.st, i2 = Me(e2, r2.picked);
    if (r2.picked == null && i2 && n(() => {
      r2.picked = i2.id;
    }), this.path.sync(i2?.id, !this.popupDetails || r2.pop), n(() => this.path.levelUp(e2)), !i2) return;
    let a2 = Fe(i2), o2 = ze(i2), s2 = Le(i2), c2 = Pe(i2), l2 = Ae().has(i2.id), u2 = this.lessonTarget;
    this.lessonTarget = this.lesson(e2), this.pop && gt() === this.pop.root && u2?.id === this.lessonPicked && this.lessonTarget && u2.id !== this.lessonTarget.id && n(() => {
      Fe(u2) > +!!u2.basic && tn(u2.basic ? `skillAction` : `questSkillAction`), pt(), this.pop = null, r2.pop = false;
    });
    let d2 = this.lessonPicked === i2.id && this.lessonTarget?.id === i2.id ? i2.basic ? `basic` : `quest` : void 0, f2 = { lv: a2, cap: o2, max: s2, locked: c2, ready: Ge(i2), cost: ke(i2), free: Oe(), guideUp: d2, auto: Hn() };
    if (this.info && (this.info.show(i2, { lv: a2, cap: o2, max: s2, locked: c2, onBar: l2 }), this.side.keyed(i2.id)), this.side instanceof ka && (this.side.dense(this.info.dense), this.side.act.show(i2, f2)), this.tray) {
      this.tray.view.show(i2, { lv: a2, cap: o2, max: s2, locked: c2, onBar: l2 });
      let e3 = An(i2, f2);
      this.tray.pair.shown = e3, this.tray.act.shown = !e3, (e3 ? this.tray.pair : this.tray.act).show(i2, f2);
    }
    this.foot && (this.foot.name.text = P.skill(i2.id), this.foot.lv.text = c2 ? `` : j(`ui.skill.levelOf`, { lv: a2, cap: o2 }), this.foot.lv.shown = !c2, this.foot.act.show(i2, f2)), this.pop && (this.pop.info.show(i2, { lv: a2, cap: o2, max: s2, locked: c2, onBar: l2 }), this.pop.act.show(i2, f2));
  }
  show(e2) {
    this.side && Da(this.w) && (e2 ? this.w.body.hold(this.side) : this.w.body.unpin(this.side));
  }
  drop() {
    this.w.scene.events.off(Jn.Scenes.Events.POST_UPDATE, this.onPost), this.side && this.w.body.unpin(this.side), this.foot && (this.w.foot.remove(this.foot.box), this.w.foot.remove(this.foot.act)), this.tray && this.w.foot.remove(this.tray.view.parent), this.pop && pt();
  }
}, ja = class {
  lo;
  pane = null;
  constructor(e2, t2, n2) {
    let r2 = e2.root, i2 = Da(e2), a2 = !M.short, o2 = () => {
      n2.tab = `tree`;
    }, s2 = t2.add(new V(r2, i2 ? { dir: `row`, align: `stretch`, gap: a2 ? 0 : 12 } : { dir: `col`, align: `stretch`, gap: 12 })), c2 = s2.add(new V(r2, { dir: `col`, align: `stretch`, pad: a2 ? 0 : [10, 12, 12, 12], grow: 1, shrink: 1, ...i2 ? { w: 0 } : {} }));
    this.lo = new oa(e2, c2, { ongo: o2, sel: n2, bare: a2 }), a2 && (this.pane = new la(e2, M.narrow ? null : s2, n2, i2, o2));
  }
  sync() {
    this.lo.sync(), this.pane?.sync();
  }
  show(e2) {
    this.pane?.show(e2);
  }
  drop() {
    this.lo.drop(), this.pane?.drop();
  }
};
export { Oa as SidePanel, Ta as win };
