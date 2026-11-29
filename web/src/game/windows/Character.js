// Thiên Kiếp Lục — src/game/windows/Character.js
import { $ as e, U as t, V as n, at as r, tt as i } from "../core/client.kd.js";
import { Z as a, wt as o } from "../data/nguyenThan.kd.js";
import { Qs as s, Yu as c, ll as l } from "../data/maps.kd.js";
import { Jr as u } from "../data/activityDrops.kd.js";
import { r as d } from "../data/artIndex.kd.js";
import { _ as f, d as p, i as m, v as h, y as g } from "../core/t.kd.js";
import { i as _, r as v } from "../core/session.js";
import { f as y, p as b } from "../core/windows.kd.js";
import { nt as x } from "../hud/dmgRank.kd.js";
import { t as S } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { a as C } from "../core/indexClient.kd.js";
import { h as w } from "../data/reward.kd.js";
import { B as T, Eo as E } from "../network/net.kd.js";
import { d as D, f as O } from "../hud/faces.kd.js";
import { _ as k, g as A, v as j } from "../ui/copy.kd.js";
import "../core/assets.kd.js";
import { G as ee, L as te, Y as ne, Z as M, et as N, i as re, n as P, nt as ie, r as F, st as I } from "../ui/node.kd.js";
import { a as ae, r as L } from "../ui/parts.kd.js";
import { M as oe, N as se, S as ce, _ as le } from "../ui/pop.kd.js";
import { a as ue, r as R } from "../ui/scroll.kd.js";
import { A as de, B as fe, _ as pe, c as me, et as he, f as ge, g as _e, o as ve, t as z } from "../ui/controls.kd.js";
import { At as ye, Ct as be, Dt as B, Ft as xe, G as Se, H as Ce, Kt as we, Lt as Te, Mt as Ee, Nt as De, Pt as Oe, Tt as V, _t as H, bt as ke, c as Ae, ht as je, it as Me, jt as Ne, l as Pe, rt as Fe, t as Ie, vt as Le } from "../ui/window.kd.js";
import { Dt as Re, Ot as ze, St as Be, _t as Ve, bt as He, di as Ue, dt as We, et as Ge, kt as Ke, mt as qe, tt as U, ui as Je, wt as Ye, xt as Xe, yt as Ze } from "../data/item.kd.js";
import { t as Qe } from "../data/money.kd.js";
import { t as $e } from "../ui/mauPick.kd.js";
import { l as et, u as tt } from "../data/collection.kd.js";
import { A as nt, ft as rt } from "../data/cultivate.js";
import { u as it } from "../engine/char.kd.js";
import { i as at } from "../ui/claim.kd.js";
import { _ as W, a as ot, b as st, c as ct, f as lt, g as ut, i as dt, l as ft, m as pt, n as mt, o as ht, p as gt, s as _t, u as G, v as vt, y as yt } from "../ui/grow.js";
import { a as bt, b as K, c as xt, d as St, g as q, h as J, i as Ct, m as wt, o as Tt, r as Et, s as Dt, t as Ot, y as kt } from "./KyNgo.kd.js";
import { t as At } from "../core/lackFind.js";
var jt = 0.48, Mt = class extends F {
  bar;
  stage;
  body = null;
  stageOn = true;
  showStage(e2) {
    e2 !== this.stageOn && (this.stageOn = e2, this.stage.shown = e2, this.root.dirty());
  }
  bodyK;
  minStage;
  inset;
  constructor(e2, t2 = {}) {
    super(e2, { grow: 1, shrink: 1 }), this.bodyK = t2.body ?? jt, this.minStage = t2.minStage ?? 0, this.inset = t2.inset ?? [0, 0];
    let [n2, r2] = this.inset, i2 = { abs: { x: 0, y: 0 } };
    this.add(new F(e2, {})), this.stage = this.add(new F(e2, { ...i2, dir: `col`, align: `stretch` })), this.bar = this.add(new F(e2, { ...i2, dir: `col`, align: `stretch`, pad: [0, r2, 6, n2] }));
  }
  scroll(e2) {
    return this.body = this.add(new R(this.root, { abs: { x: 0, y: 0 } }, { content: e2 }));
  }
  intrinsic() {
    return [0, 0];
  }
  arrange(e2, t2, n2, r2) {
    this.x = e2, this.y = t2, this.w = n2, this.h = r2, this.c.x = Math.round((e2 + (this.lay.dx ?? 0)) * this.k), this.placeY(t2 + (this.lay.dy ?? 0)), this.bar.lay.w = n2, this.bar.measure();
    let i2 = this.bar.mh, a2 = this.stageOn ? i2 + Math.round(Math.min(Math.max((r2 - i2) * (1 - this.bodyK), this.minStage), Math.max((r2 - i2) * 0.62, (r2 - i2) * (1 - this.bodyK)))) : i2;
    this.bar.arrange(0, 0, n2, i2);
    if (this.stageOn) {
      this.stage.lay.w = n2, delete this.stage.lay.h, this.stage.measure();
      // Equipment, power and tools keep their minimum sizes as text grows.
      a2 = Math.max(a2, i2 + this.stage.mh), this.stage.lay.h = a2 - i2, this.stage.measure(), this.stage.arrange(0, i2, n2, a2 - i2);
    }
    let [o2, s2] = this.inset;
    this.body?.arrange(o2, a2, n2 - o2 - s2, Math.max(0, r2 - a2)), this.paint();
  }
};
function Nt() {
  return e({ tab: `attrs`, tf: `all`, sel: null, peek: false, tier: 0 });
}
var Pt = class {
  #e = r(() => Math.floor(C.sec / 6e4));
  get minute() {
    return n(this.#e);
  }
  set minute(e2) {
    i(this.#e, e2);
  }
  #t = r(() => (this.minute, Ve()));
  get ready() {
    return n(this.#t);
  }
  set ready(e2) {
    i(this.#t, e2);
  }
  #n = r(() => new Set(v.titles?.own));
  get owned() {
    return n(this.#n);
  }
  set owned(e2) {
    i(this.#n, e2);
  }
  #r = r(() => (this.minute, Xe(v.inventory)));
  get tokens() {
    return n(this.#r);
  }
  set tokens(e2) {
    i(this.#r, e2);
  }
  #i = r(() => He(this.owned, this.tokens, this.ready));
  get rank() {
    return n(this.#i);
  }
  set rank(e2) {
    i(this.#i, e2);
  }
  #a = r(() => Be(this.rank));
  get sorted() {
    return n(this.#a);
  }
  set sorted(e2) {
    i(this.#a, e2);
  }
}, Ft = [5, 4, 3, 2, 1], It = 30, Lt = `tt-cell`, Rt = ne(ie.lg), zt = `tt-cell-on`, Bt = ne(ie.lg, ee);
function Vt(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.root, s2 = (t3) => e2.crash(t3), c2 = new Pt(), d2 = h.narrow, p2 = h.touch, m2 = d2 && !h.short, g2 = () => n2.sel ?? (v.titles?.on || c2.sorted[0]?.id || ``), _2 = (e3) => {
    let t3 = c2.rank(e3), r3 = c2.tokens.get(e3);
    return JSON.stringify([e3, n2.peek, v.titles?.on, v.titles?.exp?.[e3], t3, r3?.uid, r3?.titleUntil, !!c2.ready[e3], t3 === 0 ? We(e3) : ``]);
  }, y2 = K() ? m2 ? X : p2 ? null : Y : null, b2 = (e3) => J(o2, e3), x2 = (e3) => q(o2, e3);
  if (y2 === X) {
    t2.lay.gap = 0, t2.add(new Wt(e2, g2, (t3, i4) => qt(e2, t3, i4, c2, n2, r2), c2));
    let i3 = t2.add(new F(o2, { dir: `col`, align: `stretch`, gap: b2(2), pad: [b2(5), b2(2), b2(8), b2(2)] }));
    V(i3, () => JSON.stringify([g2(), c2.rank(g2()), v.titles?.exp?.[g2()], c2.rank(g2()) === 0 ? We(g2()) : ``]), () => {
      let e3 = l[g2()];
      e3 && Kt(o2, i3, e3, c2, n2, false, y2);
    }, s2);
  }
  let C2 = t2.add(new F(o2, { dir: `col`, align: `stretch`, gap: 8, pad: [0, 0, 4, 0] }));
  y2 !== X && i2?.pin(C2);
  let w2 = C2.add(new Ue(o2, {}, { width: () => t2.w || e2.inner(), gap: 6, rowGap: 4, justify: `between` })), T2 = w2.add(new F(o2, { dir: `row`, align: `center`, gap: 5, shrink: 1 }));
  T2.add(new L(o2, y2 ? b2(y2.cntIcon) : d2 ? 18 : 22, `laurels`));
  let E2 = T2.add(new P(o2, { shrink: 1 }, { px: y2 ? x2(y2.cnt) : o2.fs(`sm`), weight: 700, color: N.title }));
  T2.add(new me(o2, y2 ? { w: b2(y2.help), h: b2(y2.help) } : {}, f(`ui.char.titles`), [f(`ui.title.note`)]));
  let D2 = w2.add(new F(o2, { dir: `row` })), O2 = C2.add(new H(o2, {}, { px: o2.fs(`xs`), weight: 700, color: N.up }, ``, 1.3));
  if (B(w2, () => {
    let e3 = c2.owned.size, t3 = c2.sorted.filter((e4) => c2.rank(e4.id) === 1).length;
    E2.text = f(`ui.title.count`, { n: e3, max: qe().length }), D2.clear(), D2.add(new Se(o2, {}, [[`all`, f(`ui.kind.all`), `checklist`], [`own`, `${f(`ui.title.fOwn`)} ${e3}`, `check-mark`], [`ready`, `${f(`ui.title.fReady`)} ${t3}`, `padlock-open`]], n2.tf, (e4) => {
      n2.tf = e4;
    }, { size: `sm`, ...y2 === X && { fit: { h: b2(18), pad: b2(4), gap: b2(2), icon: b2(11), px: x2(9.5) } } }));
    let r3 = A(u(v));
    O2.text = r3.length ? f(`ui.title.bonus`, { list: r3.join(` · `) }) : ``, O2.shown = r3.length > 0;
  }, s2), !p2) {
    let t3 = C2.add(new F(o2, { dir: `col`, align: `stretch` }));
    V(t3, () => _2(g2()), () => {
      let i3 = g2(), s3 = l[i3];
      if (!s3) return;
      let u2 = t3.add(new F(o2, { dir: `col`, align: `stretch`, gap: 4, pad: y2 ? [b2(4), 0] : [8, 0] })), d3 = u2.add(new F(o2, { dir: `row`, align: `center`, gap: y2 ? b2(16) : 10 }));
      d3.add(et(o2, {}, i3, y2 ? b2(y2.plateBig) : 32, !c2.owned.has(i3)));
      let f2 = y2 ? d3.add(new F(o2, { dir: `col`, align: `stretch`, gap: b2(4), grow: 1, shrink: 1, w: 0 })) : d3.add(new F(o2, { grow: 1 }));
      if (qt(e2, d3, s3, c2, n2, r2), y2) for (let e3 of d3.kids) e3 instanceof z && Tt(e3, { w: b2(y2.btn[0]), h: b2(y2.btn[1]), px: x2(y2.btn[2]) });
      Kt(o2, y2 ? f2 : u2, s3, c2, n2, a2, y2);
    }, s2);
  }
  let k2 = t2.add(new F(o2, { dir: `col`, align: `stretch`, gap: d2 ? 10 : 14 })), j2 = /* @__PURE__ */ new Map();
  V(k2, () => {
    let e3 = Ht(c2, n2.tf);
    return JSON.stringify([n2.tf, n2.tier, v.titles?.on, e3.map((e4) => [e4.id, c2.rank(e4.id), c2.owned.has(e4.id), !!c2.tokens.get(e4.id), !!c2.ready[e4.id]])]);
  }, () => {
    j2.clear();
    let e3 = Ht(c2, n2.tf);
    if (i2?.keyed(n2.tf), !e3.length) {
      k2.add(new ve(o2, {}, { icon: `laurels`, title: n2.tf === `own` ? f(`ui.title.noneOwn`) : f(`ui.title.noneReady`), hint: f(`ui.title.noneHint`) }));
      return;
    }
    let t3 = qe(), r3 = (e4, t4, r4, i3) => {
      if (!r4.length) return;
      if (i3 !== void 0 && n2.tier !== i3) {
        if (y2) {
          k2.add(Ut(o2, y2, i3, t4, () => {
            n2.tier = i3;
          }));
          return;
        }
        k2.add(new je(o2, {}, { icon: `laurels`, title: e4, titleColor: t4, chevron: true }, () => {
          n2.tier = i3;
        }));
        return;
      }
      let a4 = k2.add(new ge(o2, {}, { label: e4, icon: `laurels`, tone: t4, bare: true }));
      y2 && Dt(a4, x2(y2.head), b2(y2.headIcon));
      let s4 = a4.rows.add(new Ae(o2, {}, { min: m2 ? 210 : 280, gap: 8, rowGap: 8 }));
      for (let e5 of r4) s4.add(ee2(e5));
    }, a3 = e3.filter((e4) => c2.rank(e4.id) >= 2), s3 = e3.filter((e4) => c2.rank(e4.id) === 1);
    r3(`${f(`ui.title.fOwn`)}  ${a3.length}`, M.gold500, a3), r3(`${f(`ui.title.fReady`)}  ${s3.length}`, M.jade500, s3);
    for (let n3 of Ft) {
      let i3 = t3.filter((e4) => e4.tier === n3), a4 = i3.filter((e4) => c2.owned.has(e4.id)).length;
      r3(`${f(`ui.title.tier${n3}`)}  ${a4}/${i3.length}`, U[n3], e3.filter((e4) => e4.tier === n3 && c2.rank(e4.id) === 0), n3);
    }
  }, s2), B(k2, () => {
    let e3 = g2();
    for (let [t3, n3] of j2) {
      let r3 = t3 === e3;
      r3 !== n3.on && (n3.on = r3, n3.p.setSkin(r3 ? zt : Lt, r3 ? Bt : Rt));
    }
  }, s2);
  function ee2(t3) {
    let i3 = t3.id, l2 = c2.owned.has(i3), u2 = v.titles?.on === i3, f2 = c2.rank(i3), m3 = i3 === g2(), C3 = new re(o2, { dir: `col`, align: `stretch`, justify: `center`, gap: y2 === Y ? 0 : y2 ? b2(2) : 5, pad: y2 === Y ? [b2(2), 8, b2(2), 8] : y2 ? [b2(4), 8, b2(4), 8] : [10, 8, 8, 8], minH: y2 ? b2(y2.cellH) : d2 ? 66 : 76 }, m3 ? zt : Lt, m3 ? Bt : Rt);
    if (d2) {
      let e3 = U[t3.tier], n3 = C3.add(new H(o2, {}, { px: o2.fs(`sm`), weight: 800, color: I(e3, 60, M.ink900), align: `center` }, S.title(i3), 1.25));
      n3.fit = 0.9;
    } else C3.add(new F(o2, { dir: `row`, justify: `center` })).add(et(o2, {}, i3, y2 ? b2(y2.plate) : It, !l2));
    return Gt(o2, C3.add(new F(o2, { dir: `row`, align: `center`, justify: `center`, gap: 4, shrink: 1 })), t3, f2, u2, l2, y2 ? x2(y2.status) : void 0), u2 && !d2 && C3.add(new re(o2, { abs: { r: 4, y: 4 }, w: 20, h: 20, dir: `row`, align: `center`, justify: `center` }, `tt-worn-jade`, { r: ie.pill, border: [2, `#ffffff`], fill: M.jade500 })).add(new L(o2, 12, `check-mark`, `#ffffff`, true)), j2.set(i3, { p: C3, on: m3 }), C3.onTap(() => {
      if (!p2 || y2 === X) {
        n2.sel = i3, n2.peek = true;
        return;
      }
      n2.sel = i3, n2.peek = true;
      let o3 = fe(C3.scene, ue(C3), { width: 340, place: `down`, title: S.title(i3), icon: c2.owned.has(i3) ? `scroll-quill` : `padlock` }, (o4, l3, u3) => {
        V(o4, () => _2(i3), () => {
          Kt(u3, o4, t3, c2, n2, a2), l3.clear(), qt(e2, l3, t3, c2, n2, r2), l3.shown = l3.kids.length > 0;
          for (let e3 of l3.kids) e3 instanceof z && (e3.lay.grow = 1, h.short && e3.set({ dims: { h: Fe(40) }, px: Me(u3, 16) }));
        }, s2);
      });
      tt(C3, o3, (e3) => {
        e3 ? (n2.sel = i3, n2.peek = true) : n2.sel === i3 && (n2.sel = null, n2.peek = false);
      });
    }), C3;
  }
}
var Ht = (e2, t2) => t2 === `all` ? e2.sorted : e2.sorted.filter((n2) => t2 === `own` ? e2.owned.has(n2.id) : e2.rank(n2.id) === 1), Y = { cnt: 14.6, cntIcon: 20, help: 24, plateBig: 35, btn: [74, 34, 16.7], desc: 14.5, head: 16.7, headIcon: 20, cellH: 64, plate: 31, status: 16, row: 35, rowIcon: 22, rowLbl: 16.7, ray: 10.5 }, X = { cnt: 9.6, cntIcon: 12.6, help: 18, plateBig: 36, btn: [67.5, 26, 13], desc: 11, head: 14, headIcon: 14.5, cellH: 55, plate: 22, status: 11, row: 34, rowIcon: 18, rowLbl: 12.5, ray: 3 };
function Ut(e2, t2, n2, r2, i2) {
  let a2 = (t3) => J(e2, t3), o2 = (t3) => q(e2, t3), s2 = qe().filter((e3) => e3.tier === n2), c2 = s2.filter((e3) => (v.titles?.own ?? []).includes(e3.id)).length, l2 = t2 === X, u2 = l2 ? Math.max(a2(t2.row), 28 * te() / e2.k) : Math.max(a2(t2.rowIcon), a2(t2.row) - 14), d2 = new F(e2, { dir: `row`, align: `center`, gap: a2(l2 ? 8 : 10), h: u2 });
  d2.add(new L(e2, a2(t2.rowIcon), `laurels`));
  let p2 = d2.add(new F(e2, { dir: `row`, align: `center`, gap: a2(t2 === X ? 8 : 0), shrink: 0, ...t2 === Y ? { w: a2(205) } : {} }));
  p2.add(new P(e2, t2 === Y ? { w: a2(118) } : {}, { px: o2(t2.rowLbl), weight: 800, color: r2 }, f(`ui.title.tier${n2}`))), p2.add(new P(e2, {}, { px: o2(t2.rowLbl), weight: 800, color: r2 }, `${c2}/${s2.length}`));
  let m2 = s2.length ? c2 / s2.length : 0, h2 = a2(t2.ray);
  d2.add(new ce(e2, { grow: 1, shrink: 1, w: 0, h: h2 }, (e3, t3, n3, i3) => {
    let a3 = i3 / 2;
    e3.beginPath(), e3.roundRect(0, 0, n3, i3, a3), e3.fillStyle = I(r2, 30, `#ffffff`), e3.fill(), m2 > 0 && (e3.beginPath(), e3.roundRect(0, 0, Math.max(i3 * 1.6, n3 * m2), i3, a3), e3.fillStyle = r2, e3.fill());
  })).update(`${r2}|${m2}`);
  let g2 = a2(t2 === X ? 9 : 12);
  return d2.add(new ce(e2, { w: g2, h: g2, shrink: 0 }, (e3, t3, n3, r3) => {
    e3.beginPath(), e3.moveTo(n3 * 0.32, r3 * 0.12), e3.lineTo(n3 * 0.72, r3 * 0.5), e3.lineTo(n3 * 0.32, r3 * 0.88), e3.lineWidth = 2.2 * t3, e3.lineCap = e3.lineJoin = `round`, e3.strokeStyle = I(M.sky700, 70, M.navy800), e3.stroke();
  })).update(`chev`), d2.onTap(i2), l2 && (d2.tapFloor = false), d2;
}
var Wt = class extends F {
  bg;
  heroBox;
  hero = null;
  sig = ``;
  HB;
  constructor(e2, n2, r2, i2) {
    let a2 = e2.root, s2 = (t2) => e2.crash(t2), c2 = (e3) => J(a2, e3), u2 = (e3) => q(a2, e3);
    super(a2, { h: c2(143), shrink: 0 }), this.HB = c2(225), this.bg = this.add(new it(a2, { abs: { x: 0, y: 0 } })), this.bg.card = { r: 0, f: 0 }, this.bg.wash = true, this.bg.frame = () => ({ zoom: 1.5, at: [1, 0.25] }), this.heroBox = this.add(new F(a2, { abs: { x: 0, y: 0 } }));
    let p2 = this.add(new F(a2, { abs: { x: 0, y: c2(3) }, dir: `row`, justify: `center` })), m2 = this.add(new P(a2, { abs: { x: c2(6), b: c2(6) } }, { px: u2(12.2), weight: 900, color: `#ffffff`, halo: M.navy900, stroke: 5, shadowY: 0 })), h2 = this.add(new F(a2, { abs: { r: c2(4), b: c2(6) }, dir: `row`, align: `center` }));
    V(p2, () => JSON.stringify([n2(), v.titles?.on, v.titles?.exp?.[n2()], i2.rank(n2()), i2.tokens.get(n2())?.uid, !!i2.ready[n2()]]), () => {
      let e3 = n2(), t2 = l[e3];
      if (p2.lay.w = this.w || void 0, h2.clear(), !t2) {
        m2.text = ``;
        return;
      }
      p2.add(et(a2, {}, e3, c2(26), !i2.owned.has(e3), this.w ? this.w - c2(20) : 1 / 0));
      let o2 = v.titles?.on === e3, s3 = i2.owned.has(e3), d2 = i2.rank(e3);
      m2.text = `${f(`ui.title.tier${t2.tier}`)} · ${f(o2 ? `ui.title.wearing` : s3 ? `ui.title.fOwn` : d2 === 1 ? `ui.title.fReady` : `ui.title.locked`)}`, m2.style({ color: o2 ? M.gold200 : s3 || d2 === 1 ? M.jade200 : `#ffffff` }), r2(h2, t2);
      for (let e4 of h2.kids) e4 instanceof z ? Tt(e4, { w: c2(67.5), h: c2(26), px: u2(13) }) : e4 instanceof P && e4.style({ px: u2(12), color: `#ffffff`, halo: M.navy900, stroke: 4, shadowY: 0 });
    }, s2), B(this, () => {
      let e3 = v.sect;
      this.bg.set(d(D(`bg`), e3), e3 ? o[e3]?.colors.accent : void 0);
      let n3 = { ...O(), title: void 0 }, r3 = JSON.stringify(n3);
      t(() => {
        r3 !== this.sig && (this.sig = r3, this.setHero(n3));
      });
    }, s2);
  }
  setHero(e2) {
    let t2 = this.hero;
    if (this.hero = this.heroBox.add(new we(this.root, { abs: { x: 0, y: 0 } }, e2, this.HB, 0, void 0, { cosmeticsOnly: true, liveOnly: true })), t2) {
      let e3 = t2;
      this.hero.ready.then(() => e3.parent?.remove(e3), () => e3.parent?.remove(e3));
    }
    this.root.dirty();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = (e3) => J(this.root, e3), a2 = this.HB;
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.heroBox.lay.abs = { x: n2 / 2 - a2 * 0.47, y: i2(82) - a2 * 0.433 };
    for (let e3 of this.kids) e3.lay.abs && e3.lay.dir === `row` && e3.lay.justify === `center` && (e3.lay.w = n2);
    super.arrange(e2, t2, n2, r2);
  }
};
function Gt(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = U[n2.tier], c2 = o2 ?? e2.fs(`xs`);
  if (i2) {
    t2.add(new P(e2, {}, { px: c2, weight: 800, color: M.gold700 }, f(`ui.title.wearing`)));
    return;
  }
  if (a2) {
    t2.add(new P(e2, {}, { px: c2, weight: 700, color: I(s2, 60, M.ink900) }, f(`ui.title.tier${n2.tier}`)));
    return;
  }
  if (r2 === 1) {
    t2.add(new ae(e2)), t2.add(new P(e2, {}, { px: c2, weight: 800, color: N.up }, f(`ui.title.fReady`)));
    return;
  }
  let l2 = Ye(n2.id);
  if (l2 > 0) {
    t2.add(new L(e2, 14, `padlock`)), t2.add(new P(e2, {}, { px: c2, weight: 700, color: N.off }, f(`ui.vip.lv`, { n: l2 })));
    return;
  }
  t2.add(new H(e2, { shrink: 1 }, { px: c2, weight: 500, color: N.sub, align: `center` }, S.titleDesc(n2.id), 1.25));
}
function Kt(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = r2.owned.has(n2.id), c2 = v.titles?.on === n2.id, l2 = r2.rank(n2.id), u2 = (r3) => {
    n2.mods && t2.add(new H(e2, {}, { px: r3, weight: 700, color: N.up }, A(n2.mods).join(` · `), 1.3));
    let i3 = v.titles?.exp?.[n2.id];
    if (i3 || n2.profession) {
      let n3 = i3 ? f(`ui.profession.titleExpiry`, { date: m(i3, true) }) : f(`ui.profession.titleTerm`, { n: 30 }), a3 = t2.add(new H(e2, {}, { px: r3, weight: 500, color: N.body }, n3, 1.3));
      i3 && B(a3, () => {
        let e3 = i3 - C.sec, t3 = e3 <= 0 ? N.down : e3 <= 864e5 ? N.warn : N.body;
        a3.style({ color: t3, weight: t3 === N.body ? 500 : 700 });
      });
    }
  };
  if (o2) {
    let r3 = (t3) => J(e2, t3), d3 = (t3) => q(e2, t3), p3 = U[n2.tier];
    if (o2 === Y) {
      let o3 = t2.add(new F(e2, { dir: `row`, align: `center`, gap: r3(14) }));
      o3.add(new re(e2, { dir: `row`, align: `center`, h: r3(24), pad: [0, r3(11)] }, `tt-tier-${n2.tier}`, { r: ie.pill, fill: I(p3, 16, `#ffffff`) })).add(new P(e2, {}, { px: d3(16), weight: 800, color: I(p3, 80, M.ink900) }, f(`ui.title.tier${n2.tier}`))), o3.add(new P(e2, {}, { px: d3(16), weight: 800, color: c2 ? M.gold700 : s2 || l2 === 1 ? N.up : N.off }, f(c2 ? `ui.title.wearing` : s2 ? `ui.title.fOwn` : l2 === 1 ? `ui.title.fReady` : `ui.title.locked`))), i2.peek && i2.sel === n2.id && !c2 && a2 && o3.add(new P(e2, {}, { px: d3(13), weight: 500, color: M.sky700 }, f(`ui.title.trying`)));
    }
    t2.add(new H(e2, {}, { px: d3(o2.desc), weight: 500, color: N.body }, S.titleDesc(n2.id), 1.3));
    let m2 = l2 === 0 ? We(n2.id) : ``;
    m2 && t2.add(new H(e2, {}, { px: d3(o2.desc), weight: 700, color: M.gold700 }, m2, 1.3)), u2(d3(o2.desc));
    return;
  }
  let d2 = t2.add(new Je(e2, {}, 8, 2));
  d2.add(new pe(e2, {}, { text: f(`ui.title.tier${n2.tier}`), color: U[n2.tier] })), d2.add(new P(e2, {}, { px: e2.fs(`xs`), weight: 700, color: c2 ? M.gold700 : s2 || l2 === 1 ? N.up : N.off }, f(c2 ? `ui.title.wearing` : s2 ? `ui.title.fOwn` : l2 === 1 ? `ui.title.fReady` : `ui.title.locked`))), i2.peek && i2.sel === n2.id && !c2 && a2 && d2.add(new P(e2, {}, { px: e2.fs(`xs`), weight: 500, color: M.sky700 }, f(`ui.title.trying`))), t2.add(new H(e2, {}, { px: e2.fs(`xs`), weight: 500, color: N.body }, S.titleDesc(n2.id), 1.3));
  let p2 = l2 === 0 ? We(n2.id) : ``;
  p2 && t2.add(new H(e2, {}, { px: e2.fs(`xs`), weight: 700, color: M.gold700 }, p2, 1.3)), u2(e2.fs(`xs`));
}
function qt(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.root, s2 = n2.id, c2 = r2.owned.has(s2), l2 = v.titles?.on === s2, u2 = r2.tokens.get(s2), d2 = h.ctl, p2 = n2.profession && (u2?.titleUntil ?? 0) > (v.titles?.exp?.[s2] ?? 0), m2 = (t3) => B(t3, () => {
    t3.set({ busy: a2.tp.on && a2.tpId === s2 });
  }, (t4) => e2.crash(t4));
  if (u2 && (!c2 || p2)) m2(t2.add(new z(o2, {}, { size: d2, variant: `gold`, skin: $e, ink: M.ink900, text: f(`ui.title.useToken`) }, () => {
    i2.peek = false, a2.useToken(s2, u2);
  })));
  else if (c2) m2(t2.add(new z(o2, {}, { size: d2, variant: l2 ? `line` : `gold`, ...!l2 && { skin: $e, ink: M.ink900 }, text: f(l2 ? `ui.title.remove` : `ui.title.wear`) }, () => {
    i2.peek = false, a2.wear(s2, l2);
  })));
  else if (r2.ready[s2]) t2.add(new z(o2, {}, { size: d2, variant: `gold`, skin: $e, ink: M.ink900, text: f(`ui.title.claim`) }, () => at(r2.ready[s2])));
  else if (Ye(s2) > 0) t2.add(new z(o2, {}, { size: d2, variant: `line`, text: f(`ui.title.vipGo`, { n: Ye(s2) }) }, () => {
    w.vipView = Ye(s2), y(`topup`, true);
  }));
  else if (Ze(s2)) {
    let e3 = Ze(s2);
    t2.add(new z(o2, {}, { size: d2, variant: `line`, text: e3.label }, e3.run));
  } else t2.add(new P(o2, {}, { px: o2.fs(`xs`), weight: 500, color: N.sub }, f(`ui.title.locked`)));
}
var Jt = { gap: 20, heroIcon: 41, heroVal: 21, heroLbl: 12.5, heroGap: 8, heroIn: 0, heroIconGap: 9, head: 21, headIcon: 27, headIn: 0, headGap: 7, row: 25.5, icon: 22.5, iconGap: 8, rowIn: 0, lbl: 15 }, Yt = { gap: 8, heroIcon: 34, heroVal: 21, heroLbl: 15, heroGap: 8, heroIn: 30, heroIconGap: 10, head: 19, headIcon: 22, headIn: 4, headGap: 10, row: 22, icon: 20, iconGap: 11, rowIn: 4.5, lbl: 16 }, Xt = (e2) => [`maxHp`, o[e2]?.dmgType === `phys` ? `patk` : `matk`, `def`, `crit`];
function Zt(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = t2.add(new F(n2, { dir: `col`, align: `stretch` }));
  V(i2, () => JSON.stringify([v.stats, v.sect]), () => {
    let e3 = v.stats, t3 = v.sect;
    e3 && t3 && Qt(n2, i2, e3, t3, { mau: K() });
  }, r2);
}
function Qt(e2, t2, n2, r2, i2 = {}) {
  let o2 = h.narrow, s2 = o2 && !h.short || h.dev === `tablet` && g.max > g.w, c2 = i2.mau ? s2 ? Yt : Jt : null, l2 = (t3) => J(e2, t3), u2 = (t3) => q(e2, t3), d2 = t2.add(new F(e2, { dir: `col`, align: `stretch`, gap: c2 ? l2(c2.gap) : o2 ? 10 : 14 })), m2 = De(n2, r2), _2 = new Map(m2.flatMap((e3) => e3.rows).map((e3) => [e3.key, e3])), v2 = Xt(r2), y2 = i2.mine ? Ee(n2, i2.mine, r2) : null;
  y2 && d2.add(new P(e2, {}, { px: e2.fs(`xs`), weight: 500, color: N.sub }, f(`ui.inspect.cmpNote`)));
  let b2 = (c2?.heroIn ? d2.add(new F(e2, { dir: `col`, align: `stretch`, pad: [0, 0, 0, l2(c2.heroIn)] })) : d2).add(new Ae(e2, {}, { ...s2 ? { cols: 2 } : { min: 100, fit: true }, gap: 8, rowGap: c2 ? l2(c2.heroGap) : 8, stretch: false })), x2 = 100, C2 = c2 ? l2(c2.heroIcon) : o2 ? 28 : 44;
  for (let t3 of v2) {
    let n3 = _2.get(t3);
    if (!n3) continue;
    let r3 = b2.add(new F(e2, { dir: `row`, align: `center`, gap: c2 ? l2(c2.heroIconGap) : 6 }));
    r3.add(new L(e2, C2, ze[t3] ?? `sparkles`));
    let i3 = r3.add(new F(e2, { dir: `col`, gap: 0, shrink: 1 })), a2 = i3.add(new F(e2, { dir: `row`, align: `center`, gap: 4 })), d3 = a2.add(new P(e2, {}, { px: c2 ? u2(c2.heroVal) : e2.fs(o2 ? `xl` : `x2`), weight: 800, color: n3.tone === `warn` ? N.warn : N.title }, Ne(n3)));
    s2 || (d3.measure(), x2 = Math.max(x2, C2 + 6 + Math.ceil(d3.mw) + (y2 ? 20 : 0) + 2)), i3.add(new P(e2, { shrink: 1 }, { px: c2 ? u2(c2.heroLbl) : e2.fs(`xs`), weight: c2 ? 600 : 500, color: N.sub }, n3.label));
    let f2 = y2?.(n3);
    f2 && f2[0] !== Ne(n3) && f2[1] && (a2.add(xe(e2, f2[1])), i3.add(new P(e2, {}, { px: e2.fs(`xs`), weight: 500, color: N.off }, f2[0]))), n3.title && (r3.onTap(() => le(r3.scene, ue(r3), n3.label, n3.title)), r3.sound = false, c2 && (r3.tapFloor = false));
  }
  s2 || (b2.opts = { min: x2 });
  let w2 = c2 ? { minH: l2(c2.row), pad: [0, l2(c2.rowIn)], gap: l2(c2.iconGap) } : o2 ? {} : { minH: h.touch ? de(e2, 26, 32) : 0, pad: [2, 0] }, T2 = d2.add(s2 ? new F(e2, { dir: `col`, align: `stretch`, gap: 10 }) : new ke(e2, {}, `row`, [1, 1], o2 ? 14 : 22)), E2 = s2 ? [T2, T2] : [T2.add(new F(e2, { dir: `col`, align: `stretch`, gap: 10 })), T2.add(new F(e2, { dir: `col`, align: `stretch`, gap: 10 }))], D2 = (t3, n3, r3, i3) => {
    let a2 = t3.add(new ge(e2, {}, { label: n3, icon: r3, tone: i3, bare: true }));
    if (c2) {
      Dt(a2, u2(c2.head), l2(c2.headIcon));
      let e3 = a2.title?.parent;
      if (e3) {
        e3.lay.gap = l2(c2.headGap);
        let t5 = e3.lay.pad;
        e3.lay.pad = [t5[0], t5[1], t5[2], l2(c2.headIn)];
      }
      let t4 = a2.title;
      if (e3 && t4) {
        let n4 = e3.arrange.bind(e3), r4 = -1;
        e3.arrange = (i4, a3, o4, s3) => {
          let l3 = e3.lay.pad, d3 = e3.kids.filter((e4) => e4 !== t4 && e4.shown && !e4.lay.abs), f2 = o4 - l3[1] - l3[3] - d3.reduce((e4, t5) => e4 + t5.mw, 0) - (e3.lay.gap ?? 0) * d3.length - 12;
          o4 > 0 && Math.abs(f2 - r4) > 0.5 && (r4 = f2, t4.style({ px: u2(c2.head) }), se(t4, u2(c2.head), f2, 0.75)), n4(i4, a3, o4, s3);
        };
      }
    }
    let o3 = a2.rows.add(new Le(e2, {}, 1, a2));
    return c2 && (o3.noSep = true), o3;
  }, O2 = (e3, t3 = false) => {
    c2 && (e3.ti.style({ px: u2(c2.lbl), weight: t3 ? 500 : 700 }), e3.value.style({ px: u2(c2.lbl), weight: 800 }), e3.lead && (e3.lead.lay.w = e3.lead.lay.h = l2(c2.icon)), e3.tapFloor = false);
  }, k2 = c2 ? u2(c2.lbl) : void 0;
  if (m2.forEach((t3, n3) => {
    let r3 = t3.rows.filter((e3) => !v2.includes(e3.key));
    if (!r3.length) return;
    let i3 = c2 === Yt, a2 = i3 ? [`flame`, t3.icon, t3.icon, `lotus`][n3] ?? t3.icon : t3.icon, o3 = i3 && n3 === 1 ? m2[3]?.tone ?? t3.tone : t3.tone, d3 = D2(E2[n3 % 2], t3.label, a2, o3), p2 = (e3) => c2 === Yt && !y2 && e3.tone === `faint` && e3.key !== `matk` && e3.key !== `patk`, h2 = [];
    for (let t4 of r3) {
      let n4 = d3.add(Oe(e2, t4, w2));
      if (p2(t4) && (n4.shown = false, h2.push(n4)), O2(n4, t4.tone === `faint`), t4.tone === `faint` && n4.set({ muted: true }), y2) {
        let [r4, i4] = y2(t4), a3 = Ne(t4) !== r4 && !!i4;
        be(e2, n4, Ne(t4), r4, i4, !s2, k2), a3 && t4.tone === `faint` && (n4.value.c.setAlpha(1), n4.value.style({ color: N.title }));
      }
    }
    if (h2.length && c2) {
      let t4 = d3.add(new F(e2, { dir: `row`, align: `center`, minH: l2(c2.row), pad: [0, l2(c2.rowIn), 0, l2(c2.rowIn + c2.icon + c2.iconGap)] }));
      t4.add(new P(e2, {}, { px: u2(c2.lbl), weight: 700, color: N.sub }, `${f(`ui.char.zeroMore`, { n: h2.length })} ›`)), t4.onTap(() => {
        for (let e3 of h2) e3.shown = true;
        t4.shown = false, e2.dirty();
      });
    }
  }), !i2.attrs) return;
  let A2 = D2(E2[1], f(`ui.char.attrs`), `sparkles`, M.sky700);
  for (let t3 of a) {
    let r3 = Math.round(n2.attrs[t3] ?? 0), a2 = A2.add(new je(e2, w2, { icon: Re[t3], title: S.attr(t3), titleColor: M.ink700, wrap: true, value: p(r3), tip: () => [S.attr(t3), S.attrDesc(t3)] }));
    if (O2(a2), i2.mine) {
      let n3 = Math.round(i2.mine.attrs[t3] ?? 0);
      be(e2, a2, p(r3), p(n3), r3 - n3, !s2, k2);
    }
  }
}
var Z = () => h.narrow && !h.short, $t = { head: 22, headIc: 36, sec: 22, dia: 14, gap: 0, row: 57, medal: 52, medalIc: 38, name: 18, sub: 15, pcap: 15.5, pval: 19.5, pw: 80, cost: 16, costIc: 28, ltW: 96, itW: 80, btnW: 84, btnH: 36, btn: 16.5, foot: 15, colGap: 8 }, en = { head: 17, headIc: 26, sec: 17, dia: 11, gap: 2, row: 50, medal: 40, medalIc: 30, name: 16.5, sub: 13.5, pcap: 13.5, pval: 13.5, pw: 0, cost: 13.5, costIc: 22, ltW: 0, itW: 0, btnW: 70, btnH: 30, btn: 14.5, foot: 13, colGap: 10 }, Q = () => Z() ? en : $t, tn = () => S.realm(v.realm ?? 0), nn = { low: N.down, mid: N.sub, high: N.up }, rn = (e2) => {
  let t2 = e2.step;
  if (!t2) return [];
  let n2 = [];
  t2.lt > 0 && n2.push({ icon: Qe.linhThach, glyph: true, text: x(t2.lt), lack: (v.linhThach ?? 0) < t2.lt });
  let r2 = [...t2.needs].sort((e3, t3) => Number(W(e3) >= e3.need) - Number(W(t3) >= t3.need))[0];
  if (r2) {
    let e3 = W(r2) < r2.need;
    n2.push({ icon: an(r2), text: e3 ? `${x(W(r2))}/${x(r2.need)}` : `×${p(r2.need)}`, lack: e3, id: r2.id });
  }
  return n2;
}, an = (e2) => e2.id === `@cn` ? `chan-nguyen` : s[e2.id === `@dn` ? `daoNguyenDan` : e2.id]?.icon ?? `question-mark`, on = (e2) => e2.step?.needs.find((e3) => W(e3) < e3.need) ?? null, sn = (e2) => e2.free === `attr` ? f(`ui.grow.free.attr`, { n: e2.freeN ?? 0 }) : e2.free === `bt` ? f(`ui.grow.free.bt`, { realm: S.realm((v.realm ?? 0) + 1) }) : e2.free === `tp` ? f(`ui.grow.free.tp`, { n: e2.freeN ?? 0 }) : f(`ui.grow.free.dq`);
function cn(e2, t2, n2, r2) {
  let i2 = e2.root, a2 = (t3) => e2.crash(t3);
  ut(), mt(), B(t2, () => {
    v.power, v.realm, v.attrFree, ut();
  }, a2), B(t2, () => {
    v.realm, mt();
  }, a2);
  let o2 = t2.add(new F(i2, { dir: `col`, align: `stretch`, gap: J(i2, Q().gap) })), s2 = { max: false, other: false };
  V(o2, () => {
    T.ver, T.bench, T.wait, T.err;
    let e3 = T.rows ?? [];
    return JSON.stringify([Z(), T.ver, T.bench?.day, T.bench?.n, T.wait, T.err, e3.map((e4) => rn(e4).map((e5) => e5.text + e5.lack).join()), (v.linhThach ?? 0) > 0, s2]);
  }, () => ln(e2, o2, n2, s2, () => {
    i2.dirty();
  }, r2), a2);
}
function ln(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.root, s2 = Q(), c2 = (e3) => J(o2, e3), l2 = (e3) => q(o2, e3);
  if (Z()) {
    let e3 = t2.add(new F(o2, { dir: `row`, align: `center`, gap: c2(6) }));
    e3.add(new P(o2, {}, { px: l2(s2.head), weight: 900, italic: true, color: M.gold700 }, f(`ui.power.short`))), e3.add(new P(o2, {}, { px: l2(s2.head), weight: 900, color: M.navy800 }, x(v.power ?? 0)));
  }
  let u2 = t2.add(new F(o2, { dir: `row`, align: `center`, gap: c2(10), pad: [0, 0, c2(2), 0] }));
  u2.add(new L(o2, c2(s2.headIc), `upgrade`));
  let d2 = u2.add(new F(o2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 })), p2 = lt();
  if (p2 !== null) {
    let e3 = f(`ui.grow.lead`, { pct: ``, realm: tn() }).split(``), t3 = d2.add(new he(o2, { shrink: 1 }, { px: l2(s2.head), lh: 1.25, lines: 2, pretty: true }));
    t3.set([{ s: e3[0] ?? ``, color: N.title, weight: 800 }, { s: `${p2}%`, color: N.up, weight: 900 }, { s: e3[1] ?? ``, color: N.title, weight: 800 }].filter((e4) => e4.s));
    let n3 = d2.arrange.bind(d2), r3 = -1;
    d2.arrange = (e4, i3, a3, s3) => {
      a3 > 0 && Math.abs(a3 - r3) > 0.5 && (r3 = a3, t3.lay.maxW = a3, o2.dirty()), n3(e4, i3, a3, s3);
    };
  } else {
    let e3 = T.wait ? f(`ui.grow.wait`, { realm: tn() }) : T.err ? f(`ui.grow.err`) : f(`ui.grow.few`, { min: 30, realm: tn() });
    d2.add(new H(o2, {}, { px: l2(s2.sub + 1), weight: 600, color: N.sub }, e3, 1.3)), T.err && u2.add(new z(o2, {}, { variant: `line`, size: `xs`, text: f(`ui.kit.retry`) }, () => mt(true)));
  }
  u2.add(new Ce(o2, {}, f(`ui.grow.help.title`), () => [f(`ui.grow.help.order`), f(`ui.grow.help.first`), f(`ui.grow.help.level`), f(`ui.grow.help.notPower`)]));
  let m2 = T.rows;
  if (m2) {
    let a3 = ht(m2), s3 = 0;
    un(o2, t2, f(`ui.grow.first`));
    for (let r3 of a3.first) fn(e2, t2, r3, ++s3, true, n2);
    if (a3.rest.length) {
      un(o2, t2, f(`ui.grow.rest`));
      for (let r3 of a3.rest) fn(e2, t2, r3, ++s3, false, n2);
    }
    let c3 = gt();
    if (c3.length) {
      un(o2, t2, f(`ui.grow.soon`));
      for (let e3 of c3) mn(o2, t2, e3.sys, e3.level);
    }
    hn(o2, t2, f(`ui.grow.maxed`, { n: a3.maxed.length }), a3.maxed, r2.max, () => {
      r2.max = !r2.max, i2();
    }, e2, n2), hn(o2, t2, f(`ui.grow.other`, { n: a3.other.length }), a3.other, r2.other, () => {
      r2.other = !r2.other, i2();
    }, e2, n2);
  }
  a2 || dn(o2, t2);
}
function un(e2, t2, n2) {
  let r2 = Q(), i2 = t2.add(new F(e2, { dir: `row`, align: `center`, gap: J(e2, 8), pad: [J(e2, Z() ? 6 : 10), 0, J(e2, 4), J(e2, 2)] }));
  i2.add(new P(e2, {}, { px: q(e2, r2.dia), weight: 900, color: M.navy600 }, `◆`)), i2.add(new P(e2, {}, { px: q(e2, r2.sec), weight: 800, color: M.navy800 }, n2));
}
function dn(e2, t2) {
  dt() && t2.add(new P(e2, { pad: [J(e2, 8), 0, 0, J(e2, 4)] }, { px: q(e2, Q().foot), weight: 500, color: N.sub }, f(`ui.grow.foot`, { n: p(T.bench.n), realm: tn(), time: `${`5`.padStart(2, `0`)}:00` })));
}
function fn(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.root, s2 = Q(), c2 = (e3) => J(o2, e3), l2 = (e3) => q(o2, e3), u2 = Z(), d2 = n2.kind === `free` ? null : vt(n2), m2 = n2.kind === `step` ? on(n2) : null, h2 = yt(n2), g2 = () => _t({ ...n2, ok: h2 }, r2, a2), _2 = t2.add(new F(o2, { dir: u2 ? `col` : `row`, align: u2 ? `stretch` : `center`, gap: c2(u2 ? 2 : s2.colGap), minH: c2(s2.row), pad: [c2(2), 0] })), v2 = u2 ? _2.add(new F(o2, { dir: `row`, align: `center`, gap: c2(10) })) : _2;
  v2.add(new Pe(o2, {}, { size: c2(s2.medal), icon: ct(n2.sys), iconSize: c2(s2.medalIc) }));
  let y2 = v2.add(new F(o2, { dir: `col`, align: `stretch`, gap: c2(1), grow: 1, shrink: 1, w: 0, pad: [0, u2 ? 0 : c2(8), 0, 0] })), b2 = n2.kind === `free` ? sn(n2) : G(n2.sys), S2 = u2 ? y2.add(new F(o2, { dir: `row`, align: `center`, gap: c2(8) })) : y2;
  if (S2.add(u2 ? new oe(o2, { shrink: 1 }, { px: l2(s2.name), weight: 800, color: N.title }, 1.2, 1, b2) : new H(o2, {}, { px: l2(s2.name), weight: 800, color: N.title }, b2, 1.2)), u2) d2 && S2.add(new P(o2, {}, { px: l2(s2.sub), weight: 800, color: nn[d2] }, f(`ui.grow.lv.${d2}`)));
  else {
    let e3 = y2.add(new F(o2, { dir: `row`, align: `center` }));
    n2.kind === `free` ? e3.add(new P(o2, {}, { px: l2(s2.sub), weight: 600, color: N.up }, f(`ui.grow.freeSub`))) : (d2 && e3.add(new P(o2, { shrink: 0 }, { px: l2(s2.sub), weight: 800, color: nn[d2] }, f(`ui.grow.lv.${d2}`))), e3.add(new oe(o2, { shrink: 1 }, { px: l2(s2.sub), weight: 500, color: N.sub }, 1.2, 1, `${d2 ? ` · ` : ``}${f(`ui.grow.giving`, { n: x(n2.share) })}`)));
  }
  let C2 = u2 ? _2.add(new F(o2, { dir: `row`, align: `center`, gap: c2(12), pad: [0, 0, 0, c2(s2.medal + 10)] })) : _2;
  if (u2) n2.gain > 0 && C2.add(new P(o2, {}, { px: l2(s2.pval), weight: 800, color: N.up }, f(`ui.char.powerGain`, { n: p(n2.gain) })));
  else {
    let e3 = C2.add(new F(o2, { dir: `col`, align: `center`, minW: c2(s2.pw), shrink: 0 }));
    n2.gain > 0 && (e3.add(new P(o2, {}, { px: l2(s2.pcap), weight: 700, color: N.up }, f(`ui.power.title`))), e3.add(new P(o2, {}, { px: l2(s2.pval), weight: 900, color: N.up }, `+${p(n2.gain)}`)));
  }
  let w2 = rn(n2);
  for (let [e3, t3] of w2.entries()) {
    let n3 = C2.add(new F(o2, { dir: `row`, align: `center`, gap: c2(6), shrink: 0, ...!u2 && { minW: c2(e3 === 0 && t3.glyph ? s2.ltW : s2.itW) } }));
    n3.add(t3.glyph ? new Te(o2, t3.icon, c2(s2.costIc)) : new L(o2, c2(s2.costIc), t3.icon)), n3.add(new P(o2, { shrink: 0 }, { px: l2(s2.cost), weight: 800, color: t3.lack ? N.down : N.title }, t3.text));
  }
  !u2 && w2.length < 2 && C2.add(new F(o2, { w: c2(w2.length ? s2.itW : s2.ltW + s2.itW), shrink: 0 }));
  let E2 = { dims: { minW: c2(s2.btnW), h: c2(s2.btnH) }, px: l2(s2.btn), size: `sm` }, D2 = v2.add(m2 ? new z(o2, { shrink: 0 }, { ...E2, variant: `line`, icon: an(m2), iconSize: c2(s2.btnH * 0.62), text: f(`ui.grow.find`) }, () => pn(D2, m2, g2)) : new z(o2, { shrink: 0 }, { ...E2, variant: i2 && h2 ? `gold` : `line`, text: f(`ui.grow.go`) }, g2));
  y2.onTap(() => gn(e2, _2, n2, r2, g2)), T.went === n2.sys && (T.went = ``, e2.scene.time.delayedCall(60, () => nt(_2, `jade`)));
}
function pn(e2, t2, n2) {
  if (t2.id === `@cn`) return n2();
  At(t2.id === `@dn` ? c : t2.id).ways(e2.scene, e2);
}
function mn(e2, t2, n2, r2) {
  let i2 = Q(), a2 = (t3) => J(e2, t3), o2 = t2.add(new F(e2, { dir: `row`, align: `center`, gap: a2(14), minH: a2(i2.row * 0.85), pad: [a2(2), 0] })), s2 = o2.add(new Pe(e2, {}, { size: a2(i2.medal * 0.85), icon: ct(n2), iconSize: a2(i2.medalIc * 0.85) })).add(new L(e2, a2(i2.medal * 0.38), `padlock`));
  s2.lay.abs = { r: -2, b: -2 };
  let c2 = o2.add(new F(e2, { dir: `col`, align: `start`, grow: 1, shrink: 1 }));
  c2.add(new P(e2, {}, { px: q(e2, i2.name), weight: 800, color: N.off }, G(n2))), c2.add(new P(e2, {}, { px: q(e2, i2.sub), weight: 600, color: N.off }, ot(r2))), o2.c.setAlpha(0.75);
  let l2 = () => le(o2.scene, ue(o2), G(n2), ot(r2));
  o2.onTap(l2, l2);
}
function hn(e2, t2, n2, r2, i2, a2, o2, s2) {
  if (!r2.length) return;
  let c2 = Q(), l2 = t2.add(new F(e2, { dir: `row`, align: `center`, minH: J(e2, c2.row * 0.6), pad: [J(e2, 4), 0, 0, J(e2, 2)] }));
  if (l2.add(new P(e2, {}, { px: q(e2, c2.sub + 1), weight: 700, color: N.sub }, `${n2} ${i2 ? `‹` : `›`}`)), l2.onTap(() => {
    a2(), t2.root.dirty();
  }), i2) for (let e3 of r2) fn(o2, t2, e3, 0, false, s2);
}
function gn(e2, t2, n2, r2, i2) {
  let a2 = n2.kind === `free` ? sn(n2) : G(n2.sys);
  fe(e2.scene, ue(t2), { title: () => n2.kind === `free` ? a2 : f(`ui.tlfb.sysTitle`, { name: a2 }), icon: ct(n2.sys), width: 340, place: `side`, over: t2.root }, (e3, t3, r3) => {
    e3.lay.gap = 8;
    let o2 = (t4, n3 = N.body, i3 = 700) => e3.add(new oe(r3, {}, { px: r3.fs(`md`), weight: i3, color: n3 }, 1.35, 0, t4)), s2 = _();
    if (s2 && n2.sys !== `attr` && n2.kind !== `free` && _n.has(n2.sys)) {
      let t4 = rt(n2.sys, s2);
      for (let n3 of Object.keys(t4).filter((e4) => t4[e4])) {
        let i3 = e3.add(new F(r3, { dir: `row`, align: `center`, gap: 8 }));
        i3.add(new L(r3, 22, Ke(n3) ?? `sparkles`)), i3.add(new P(r3, { grow: 1, shrink: 1 }, { px: r3.fs(`md`), weight: 600, color: N.sub }, k(n3))), i3.add(new P(r3, { shrink: 0 }, { px: r3.fs(`md`), weight: 800, color: N.up }, j(n3, t4[n3])));
      }
    }
    n2.share > 0 && o2(f(`ui.grow.share`, { n: p(n2.share) }), N.value, 800);
    let c2 = vt(n2) ? T.bench?.sys?.[n2.sys] : void 0;
    c2 && o2(f(`ui.grow.vs`, { mine: vn(n2.ratio), realm: tn(), mid: vn(c2[1]) }), N.sub, 600), n2.gain > 0 && o2(f(`ui.grow.next`, { n: p(n2.gain) }), N.up, 800);
    let l2 = n2.step;
    if (l2) {
      let t4 = e3.add(new F(r3, { dir: `row`, align: `center`, gap: 14 })), n3 = (e4, n4, i3, a3) => {
        let o3 = t4.add(new F(r3, { dir: `row`, align: `center`, gap: 5 }));
        o3.add(n4 ? new Te(r3, e4, 24) : new L(r3, 24, e4)), o3.add(new P(r3, {}, { px: r3.fs(`md`), weight: 800, color: i3 < a3 ? N.down : N.title }, `${x(i3)}/${x(a3)}`));
      };
      l2.lt > 0 && n3(Qe.linhThach, true, v.linhThach ?? 0, l2.lt);
      for (let e4 of l2.needs) n3(an(e4), false, W(e4), e4.need);
      l2.rate < 1 && o2(f(`ui.grow.rate`, { pct: Math.round(l2.rate * 100) }), N.sub, 600);
    }
    t3.add(new z(r3, { grow: 1 }, { variant: `gold`, size: `lg`, text: f(`ui.grow.goTo`, { name: n2.kind === `free` ? G(n2.sys) : a2 }) }, i2));
  });
}
var _n = /* @__PURE__ */ new Set([`congPhap`, `matTich`, `kinhMach`, `luyenThe`, `nguyenThan`, `linhCan`, `daoVuc`, `loiKiep`, `tinhTu`, `daoQua`, `tamPhap`, `linhNgo`]), vn = (e2) => `${p(Math.round(e2 * 1e3) / 10)}%`, yn = { id: `character`, title: () => f(`ui.win.character`), icon: `person`, width: 1140, side: `left`, tall: true, phoneH: 0.8, phoneFrame: 634, layoutAfterWatch: true, make: xn, get maxHeight() {
  return h.dev === `tablet` ? 680 : K() && !h.touch && !h.narrow ? 672 : void 0;
} }, bn = class extends F {
  hFn;
  hug;
  constructor(e2, t2, n2, r2 = false) {
    super(e2, t2), this.hFn = n2, this.hug = r2;
  }
  measure() {
    super.measure();
    let e2 = this.mh, t2 = this.hFn(e2);
    this.mh = this.hug && !h.touch && !h.narrow && !h.short ? Math.min(t2, e2) : t2;
  }
}, $ = () => h.dev === `phone` ? `tabs` : `side`;
function xn(e2) {
  let n2 = e2.root, r2 = Nt(), i2 = new Ge(), a2 = (t2) => e2.crash(t2);
  e2.watch(() => {
    let e3 = b.charTab;
    e3 && t(() => {
      r2.tab = e3, b.charTab = null;
    });
  }), e2.onDispose(() => i2.done());
  let o2 = false, s2 = () => !i2.dirty || o2 ? false : (o2 = true, Ct(e2, i2, () => {
    b.windows.character = false;
  }), true);
  e2.o.close = () => {
    s2() || (b.windows.character = false);
  }, e2.onBack(s2);
  let c2 = () => {
    if (h.touch || !b.windows.inventory) return 1140;
    let t2 = Math.floor((e2.scene.scale.width || g.w) / n2.k - 440 - 12 - 28);
    return t2 >= 760 ? Math.min(1140, t2) : 1140;
  };
  e2.o.width = t(c2), e2.watch(() => {
    g.w;
    let t2 = c2();
    e2.o.width !== t2 && (e2.o.width = t2, n2.dirty());
  });
  let l2 = e2.body.content.add(new F(n2, { dir: `col`, align: `stretch` })), u2 = e2.foot.add(new F(n2, { dir: `row`, align: `center`, justify: `end`, gap: 8, grow: 1, ...K() && h.dev === `desktop` && { minH: J(n2, 43.5) } }));
  if (K()) {
    let t2 = (e3) => J(n2, e3);
    e2.foot.lay.pad = h.dev === `phone` ? [t2(5.5), t2(5), t2(5.5), t2(5.5)] : [t2(8), t2(15), t2(13), t2(16)];
  }
  let d2 = Ie(), p2 = () => $() === `side` && K(), m2 = () => {
    e2.body.content.lay.pad = p2() ? [0, d2[1], 0, 0] : K() && $() === `tabs` ? [d2[0], 0, d2[2], 0] : d2;
  };
  m2();
  let _2 = () => r2.tab === `kyNgo` && $() === `side` && !h.touch && K(), y2 = 0, x2 = () => p2() || e2.foot.shown ? 0 : _2() ? y2 || J(n2, 64.5) : 0, S2 = (t2, o3 = false) => V(t2, () => `${r2.tab}|${$()}`, () => {
    let s3 = t2 === u2 && p2();
    if (r2.tab === `attrs` && !s3) {
      let r3 = o3 ? t2.add(new F(n2, { dir: `row`, align: `center` })) : void 0, a3 = o3 ? t2.add(new F(n2, { dir: `row`, align: `center`, justify: `end`, gap: 8 })) : t2;
      bt(e2, a3, i2), xt(e2, a3, i2, r3);
    }
    if (t2 !== u2 && r2.tab === `grow`) {
      let e3 = t2.add(new F(n2, { dir: `col`, align: `stretch` }));
      V(e3, () => JSON.stringify([T.bench?.day, T.bench?.n, T.wait, v.realm]), () => dn(n2, e3), a2);
    }
    if (t2 !== u2) {
      t2.shown = r2.tab === `attrs` || r2.tab === `grow`;
      return;
    }
    if (s3) {
      u2.shown = false, e2.syncFoot();
      return;
    }
    e2.foot.shown && e2.foot.mh > 0 && (y2 = e2.foot.mh), u2.shown = r2.tab === `attrs` || $() !== `tabs` && !_2(), e2.syncFoot();
  }, a2);
  S2(u2);
  let C2 = () => {
    let e3 = v.attrFree ?? 0;
    return [[`attrs`, f(`ui.char.attrs`), { icon: `sparkles`, badge: e3 > 0 ? e3 : void 0 }], [`grow`, f(`ui.grow.tab`), { icon: `upgrade`, lock: ft() || void 0 }], [`stats`, f(`ui.char.stats`), { icon: `crossed-swords` }], [`sect`, f(`ui.inspect.profile`), { icon: `yin-yang` }], [`titles`, f(`ui.char.titles`), { icon: `laurels` }], ...E(`kyNgo`) ? [[`kyNgo`, f(`ui.char.kyNgo`), { icon: `ky-ngo` }]] : []];
  }, w2 = (e3, t2) => {
    let i3 = e3.add(new _e(n2, {}, { items: C2(), value: r2.tab, ...t2 }, (e4) => {
      r2.tab = e4, e4 === `grow` && pt();
    }));
    B(i3, () => {
      i3.items = C2(), i3.value = r2.tab;
    }, a2);
  }, D2 = () => {
    r2.tab = `titles`;
  }, O2 = () => st(`stage`), k2 = () => r2.tab === `titles` && r2.peek && r2.sel || v.titles?.on, A2 = (o3, s3) => {
    let c3 = o3.add(new F(n2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 }));
    B(c3, () => {
      r2.tab !== `titles` && t(() => {
        r2.sel = null, r2.peek = false;
      });
    }, a2), ye(c3, () => r2.tab, (t2, n3) => {
      n3 === `attrs` ? ($() === `tabs` && kt(e2, t2), Et(e2, t2, i2)) : n3 === `grow` ? cn(e2, t2, (e3) => {
        r2.tab = e3;
      }, $() === `side` && !h.touch && p2()) : n3 === `stats` ? Zt(e2, t2) : n3 === `titles` ? Vt(e2, t2, r2, i2, s3, $() !== `tabs`) : n3 === `kyNgo` ? Ot(e2, t2) : St(e2, t2, { onTitles: D2 });
    }, { sc: s3, fail: a2, keep: 6 }), B(c3, () => {
      let e3 = r2.tf;
      r2.tab === `titles` && t(() => s3?.keyed(e3));
    }, a2);
  }, j2 = ``;
  e2.watch(() => {
    let i3 = $();
    i3 !== j2 && t(() => {
      j2 = i3, l2.clear(), m2();
      let t2 = h.touch, o3 = l2.add(new bn(n2, { dir: `col`, align: `stretch`, gap: 8 }, () => e2.bodyMax()));
      if (i3 === `tabs`) {
        let t3 = K(), i4 = o3.add(new Mt(n2, t3 ? { body: 0.45, minStage: J(n2, 350), inset: [d2[3], d2[1]] } : void 0));
        wt(e2, i4.stage, { grow: true, tv: false, onTitle: D2, title: k2, onPower: O2 }), B(i4, () => i4.showStage(r2.tab === `attrs`), a2), w2(i4.bar, { fill: true });
        let s3 = i4.scroll({ dir: `col`, align: `stretch`, gap: 6, pad: t3 ? [2, 6, 4, 6] : [2, 10, 8, 10] });
        A2(s3.content, s3);
      } else if (i3 === `side` && !t2) {
        let t3 = K(), i4 = o3.add(new F(n2, { dir: `row`, align: `stretch`, gap: t3 ? J(n2, 17) : 18, grow: 1, shrink: 1 })), a3 = i4.add(new R(n2, { w: t3 ? J(n2, 450) : 440, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 12, pad: t3 ? 0 : [0, 4, 0, 0] }, ...t3 && { bar: false } })).content.add(new bn(n2, { dir: `col`, align: `stretch` }, (t4) => Math.max(t4, e2.bodyMax() - x2())));
        wt(e2, a3, { grow: true, tv: true, onTitle: D2, title: k2, onPower: O2, sect: () => r2.tab === `sect`, flush: t3 });
        let s3 = i4.add(new F(n2, { dir: `col`, align: `stretch`, gap: 10, w: 0, grow: 1, shrink: 1, ...t3 && { pad: [d2[0], 0, 0, 0] } }));
        w2(s3, h.short ? { size: `sm` } : {});
        let c3 = s3.add(new R(n2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 10, pad: [2, t3 ? 0 : 12, 8, 2] } }));
        A2(c3.content, c3), t3 && S2(s3.add(new F(n2, { dir: `row`, align: `center`, justify: `end`, gap: 8, pad: [J(n2, 8), 0, J(n2, 13), 0] })));
      } else {
        let t3 = o3.add(new ke(n2, { grow: 1, shrink: 1 }, i3 === `side` ? `row` : `col`, i3 === `side` ? [0.9, 1.1] : [0.95, 1], 12)), a3 = t3.add(new R(n2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch` } })), s3 = a3.content.add(new bn(n2, { dir: `col`, align: `stretch` }, (t4) => Math.max(t4, a3.h || e2.bodyMax()))), c3 = p2();
        wt(e2, s3, { grow: true, tv: true, onTitle: D2, title: k2, onPower: O2, sect: () => r2.tab === `sect`, flush: c3 });
        let l3 = t3.add(new F(n2, { dir: `col`, align: `stretch`, gap: 10, ...c3 && { pad: [d2[0], 0, 0, 0] } }));
        w2(l3, { fill: i3 === `stack`, ...h.short && { size: `sm` } });
        let u3 = l3.add(new R(n2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 10, pad: [2, 12, 8, 2] } }));
        A2(u3.content, u3), c3 && S2(l3.add(new F(n2, { dir: `col`, align: `stretch`, gap: 4, pad: [J(n2, 4), 0, J(n2, 13), 0] })), true);
      }
    });
  });
}
export { Mt as a, Qt as i, $ as n, yn as r, bn as t };
