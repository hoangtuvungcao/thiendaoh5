// Thiên Kiếp Lục — src/game/windows/CharacterEquipmentWindow.js
import { stronger as localStronger } from "../plugins/nov22Ui.js";
import { $ as e, U as t, V as n, at as r, tt as i } from "../core/client.js";
import { Z as a, wt as o } from "../data/nguyenThan.js";
import { ll as s } from "../data/maps.js";
import { Jr as c } from "../data/activityDrops.js";
import { r as l } from "../data/artIndex.js";
import { _ as u, d, i as f, v as p, y as m } from "../core/i18nTranslator.js";
import { r as h } from "../core/gameSessionStore.js";
import { d as g, f as _ } from "../core/windowManagerStore.js";
import { t as v } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as y } from "../core/indexClient.js";
import { qo as b, uo as x } from "../network/net.js";
import { d as S, f as C } from "../hud/PartyAndTargetFramesHud.js";
import { g as w } from "../ui/copy.js";
import "../core/assets.js";
import { Q as T, X as E, ct as D, i as O, n as k, q as A, r as j, rt as M, tt as N } from "../ui/canvasFlexLayoutNode.js";
import { a as ee, r as P } from "../ui/parts.js";
import { N as F, S as I, _ as te } from "../ui/pop.js";
import { a as ne, r as L } from "../ui/scroll.js";
import { M as re, O as ie, _ as ae, c as oe, f as se, g as ce, o as le, t as R } from "../ui/canvasButtonsAndInputs.js";
import { Dt as z, Ft as ue, It as de, J as fe, Jt as pe, K as me, Lt as he, Mt as ge, Nt as B, Pt as _e, St as ve, Tt as ye, _t as be, at as xe, bt as Se, d as Ce, it as we, kt as V, t as Te, yt as H } from "../ui/window.js";
import { $ as Ee, Ct as U, Dt as De, Et as Oe, bt as ke, et as W, gt as Ae, li as je, pt as G, ui as Me, ut as K, vt as Ne, xt as Pe, yt as Fe } from "../data/itemsAndEquipmentCatalog.js";
import { t as Ie } from "../ui/mauPick.js";
import { l as Le, u as Re } from "../data/collection.js";
import { u as ze } from "../engine/char.js";
import { i as Be } from "../ui/claim.js";
import { a as Ve, b as q, c as He, d as Ue, g as J, h as Y, i as We, m as Ge, o as Ke, r as qe, s as Je, t as Ye, y as Xe } from "./FortuitousEncounterWindow.js";
var Ze = 0.48, Qe = class extends j {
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
    super(e2, { grow: 1, shrink: 1 }), this.bodyK = t2.body ?? Ze, this.minStage = t2.minStage ?? 0, this.inset = t2.inset ?? [0, 0];
    let [n2, r2] = this.inset, i2 = { abs: { x: 0, y: 0 } };
    this.add(new j(e2, {})), this.stage = this.add(new j(e2, { ...i2, dir: `col`, align: `stretch` })), this.bar = this.add(new j(e2, { ...i2, dir: `col`, align: `stretch`, pad: [0, r2, 6, n2] }));
  }
  scroll(e2) {
    return this.body = this.add(new L(this.root, { abs: { x: 0, y: 0 } }, { content: e2 }));
  }
  intrinsic() {
    return [0, 0];
  }
  arrange(e2, t2, n2, r2) {
    this.x = e2, this.y = t2, this.w = n2, this.h = r2, this.c.x = Math.round((e2 + (this.lay.dx ?? 0)) * this.k), this.placeY(t2 + (this.lay.dy ?? 0)), this.bar.lay.w = n2, this.bar.measure();
    let i2 = this.bar.mh, a2 = this.stageOn ? i2 + Math.round(Math.min(Math.max((r2 - i2) * (1 - this.bodyK), this.minStage), Math.max((r2 - i2) * 0.62, (r2 - i2) * (1 - this.bodyK)))) : i2;
    this.bar.arrange(0, 0, n2, i2), this.stageOn && (this.stage.lay.w = n2, this.stage.lay.h = a2 - i2, this.stage.measure(), this.stage.arrange(0, i2, n2, a2 - i2));
    let [o2, s2] = this.inset;
    this.body?.arrange(o2, a2, n2 - o2 - s2, Math.max(0, r2 - a2)), this.paint();
  }
};
function $e() {
  return e({ tab: `attrs`, tf: `all`, sel: null, peek: false, tier: 0 });
}
var et = class {
  #e = r(() => Math.floor(y.sec / 6e4));
  get minute() {
    return n(this.#e);
  }
  set minute(e2) {
    i(this.#e, e2);
  }
  #t = r(() => (this.minute, Ae()));
  get ready() {
    return n(this.#t);
  }
  set ready(e2) {
    i(this.#t, e2);
  }
  #n = r(() => new Set(h.titles?.own));
  get owned() {
    return n(this.#n);
  }
  set owned(e2) {
    i(this.#n, e2);
  }
  #r = r(() => (this.minute, ke(h.inventory)));
  get tokens() {
    return n(this.#r);
  }
  set tokens(e2) {
    i(this.#r, e2);
  }
  #i = r(() => Fe(this.owned, this.tokens, this.ready));
  get rank() {
    return n(this.#i);
  }
  set rank(e2) {
    i(this.#i, e2);
  }
  #a = r(() => Pe(this.rank));
  get sorted() {
    return n(this.#a);
  }
  set sorted(e2) {
    i(this.#a, e2);
  }
}, tt = [5, 4, 3, 2, 1], nt = 30, rt = 214, it = `tt-cell`, at = E(M.lg), ot = `tt-cell-on`, st = E(M.lg, A);
function ct(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.root, l2 = (t3) => e2.crash(t3), d2 = new et(), f2 = p.narrow, m2 = p.touch, g2 = f2 && !p.short, _2 = () => n2.sel ?? h.titles?.on ?? d2.sorted[0]?.id ?? ``, y2 = q() ? g2 ? Z : m2 ? null : X : null, b2 = (e3) => Y(o2, e3), x2 = (e3) => J(o2, e3);
  if (y2 === Z) {
    t2.lay.gap = 0, t2.add(new dt(e2, _2, (t3, i4) => mt(e2, t3, i4, d2, n2, r2), d2));
    let i3 = t2.add(new j(o2, { dir: `col`, align: `stretch`, gap: b2(2), pad: [b2(5), b2(2), b2(8), b2(2)] }));
    z(i3, () => JSON.stringify([_2(), d2.rank(_2()), h.titles?.exp?.[_2()], d2.rank(_2()) === 0 ? K(_2()) : ``]), () => {
      let e3 = s[_2()];
      e3 && pt(o2, i3, e3, d2, n2, false, y2);
    }, l2);
  }
  let S2 = t2.add(new j(o2, { dir: `col`, align: `stretch`, gap: 8, pad: [0, 0, 4, 0] }));
  y2 !== Z && i2?.pin(S2);
  let C2 = S2.add(new Me(o2, {}, { width: () => t2.w || e2.inner(), gap: 6, rowGap: 4, justify: `between` })), E2 = C2.add(new j(o2, { dir: `row`, align: `center`, gap: 5, shrink: 1 }));
  E2.add(new P(o2, y2 ? b2(y2.cntIcon) : f2 ? 18 : 22, `laurels`));
  let D2 = E2.add(new k(o2, { shrink: 1 }, { px: y2 ? x2(y2.cnt) : o2.fs(`sm`), weight: 700, color: N.title }));
  E2.add(new oe(o2, y2 ? { w: b2(y2.help), h: b2(y2.help) } : {}, u(`ui.char.titles`), [u(`ui.title.note`)]));
  let A2 = C2.add(new j(o2, { dir: `row` })), ee2 = S2.add(new H(o2, {}, { px: o2.fs(`xs`), weight: 700, color: N.up }, ``, 1.3));
  if (V(C2, () => {
    let e3 = d2.owned.size, t3 = d2.sorted.filter((e4) => d2.rank(e4.id) === 1).length;
    D2.text = u(`ui.title.count`, { n: e3, max: G().length }), A2.clear(), A2.add(new me(o2, {}, [[`all`, u(`ui.kind.all`), `checklist`], [`own`, `${u(`ui.title.fOwn`)} ${e3}`, `check-mark`], [`ready`, `${u(`ui.title.fReady`)} ${t3}`, `padlock-open`]], n2.tf, (e4) => {
      n2.tf = e4;
    }, { size: `sm`, ...y2 === Z && { fit: { h: b2(18), pad: b2(4), gap: b2(2), icon: b2(11), px: x2(9.5) } } }));
    let r3 = w(c(h));
    ee2.text = r3.length ? u(`ui.title.bonus`, { list: r3.join(` · `) }) : ``, ee2.shown = r3.length > 0;
  }, l2), !m2) {
    let t3 = S2.add(new j(o2, { dir: `col`, align: `stretch` }));
    z(t3, () => {
      let e3 = _2();
      return JSON.stringify([e3, n2.peek, h.titles?.on, h.titles?.exp?.[e3], d2.rank(e3), d2.tokens.get(e3)?.uid, !!d2.ready[e3], d2.rank(e3) === 0 ? K(e3) : ``]);
    }, () => {
      let i3 = _2(), c2 = s[i3];
      if (!c2) return;
      let l3 = t3.add(new j(o2, { dir: `col`, align: `stretch`, gap: 4, pad: y2 ? [b2(4), 0] : [8, 0] })), u2 = l3.add(new j(o2, { dir: `row`, align: `center`, gap: y2 ? b2(16) : 10 }));
      u2.add(Le(o2, {}, i3, y2 ? b2(y2.plateBig) : 32, !d2.owned.has(i3)));
      let f3 = y2 ? u2.add(new j(o2, { dir: `col`, align: `stretch`, gap: b2(4), grow: 1, shrink: 1, w: 0 })) : u2.add(new j(o2, { grow: 1 }));
      if (mt(e2, u2, c2, d2, n2, r2), y2) for (let e3 of u2.kids) e3 instanceof R && Ke(e3, { w: b2(y2.btn[0]), h: b2(y2.btn[1]), px: x2(y2.btn[2]) });
      pt(o2, y2 ? f3 : l3, c2, d2, n2, a2, y2);
    }, l2);
  }
  let F2 = t2.add(new j(o2, { dir: `col`, align: `stretch`, gap: f2 ? 10 : 14 })), I2 = /* @__PURE__ */ new Map();
  z(F2, () => {
    let e3 = lt(d2, n2.tf);
    return JSON.stringify([n2.tf, n2.tier, h.titles?.on, e3.map((e4) => [e4.id, d2.rank(e4.id), d2.owned.has(e4.id), !!d2.tokens.get(e4.id), !!d2.ready[e4.id]])]);
  }, () => {
    I2.clear();
    let e3 = lt(d2, n2.tf);
    if (i2?.keyed(n2.tf), !e3.length) {
      F2.add(new le(o2, {}, { icon: `laurels`, title: n2.tf === `own` ? u(`ui.title.noneOwn`) : u(`ui.title.noneReady`), hint: u(`ui.title.noneHint`) }));
      return;
    }
    let t3 = G(), r3 = (e4, t4, r4, i3) => {
      if (!r4.length) return;
      if (i3 !== void 0 && n2.tier !== i3) {
        if (y2) {
          F2.add(ut(o2, y2, i3, t4, () => {
            n2.tier = i3;
          }));
          return;
        }
        F2.add(new be(o2, {}, { icon: `laurels`, title: e4, titleColor: t4, chevron: true }, () => {
          n2.tier = i3;
        }));
        return;
      }
      let a4 = F2.add(new se(o2, {}, { label: e4, icon: `laurels`, tone: t4, bare: true }));
      y2 && Je(a4, x2(y2.head), b2(y2.headIcon));
      let s3 = a4.rows.add(new Ce(o2, {}, { min: g2 ? 210 : 280, gap: 8, rowGap: 8 }));
      for (let e5 of r4) s3.add(te2(e5));
    }, a3 = e3.filter((e4) => d2.rank(e4.id) >= 2), s2 = e3.filter((e4) => d2.rank(e4.id) === 1);
    r3(`${u(`ui.title.fOwn`)}  ${a3.length}`, T.gold500, a3), r3(`${u(`ui.title.fReady`)}  ${s2.length}`, T.jade500, s2);
    for (let n3 of tt) {
      let i3 = t3.filter((e4) => e4.tier === n3), a4 = i3.filter((e4) => d2.owned.has(e4.id)).length;
      r3(`${u(`ui.title.tier${n3}`)}  ${a4}/${i3.length}`, W[n3], e3.filter((e4) => e4.tier === n3 && d2.rank(e4.id) === 0), n3);
    }
  }, l2), V(F2, () => {
    let e3 = _2();
    for (let [t3, n3] of I2) {
      let r3 = t3 === e3;
      r3 !== n3.on && (n3.on = r3, n3.p.setSkin(r3 ? ot : it, r3 ? st : at));
    }
  }, l2);
  function te2(t3) {
    let i3 = t3.id, s2 = d2.owned.has(i3), c2 = h.titles?.on === i3, l3 = d2.rank(i3), u2 = i3 === _2(), S3 = new O(o2, { dir: `col`, align: `stretch`, justify: `center`, gap: y2 === X ? 0 : y2 ? b2(2) : 5, pad: y2 === X ? [b2(2), 8, b2(2), 8] : y2 ? [b2(4), 8, b2(4), 8] : [10, 8, 8, 8], minH: y2 ? b2(y2.cellH) : f2 ? 66 : 76 }, u2 ? ot : it, u2 ? st : at);
    return S3.add(new j(o2, { dir: `row`, justify: `center` })).add(Le(o2, {}, i3, y2 ? b2(y2.plate) : nt, !s2, g2 ? rt : 1 / 0)), ft(o2, S3.add(new j(o2, { dir: `row`, align: `center`, justify: `center`, gap: 4, shrink: 1 })), t3, l3, c2, s2, y2 ? x2(y2.status) : void 0), c2 && S3.add(new O(o2, { abs: { r: 4, y: 4 }, w: 20, h: 20, dir: `row`, align: `center`, justify: `center` }, `tt-worn-jade`, { r: M.pill, border: [2, `#ffffff`], fill: T.jade500 })).add(new P(o2, 12, `check-mark`, `#ffffff`, true)), I2.set(i3, { p: S3, on: u2 }), S3.onTap(() => {
      if (!m2 || y2 === Z) {
        n2.sel = i3, n2.peek = true;
        return;
      }
      n2.sel = i3, n2.peek = true;
      let o3 = ie(S3.scene, ne(S3), (o4, s3, c3) => {
        let l4 = o4.add(new j(c3, { dir: `row`, align: `center`, gap: 10, pad: [0, 26, 2, 0] }));
        l4.add(new fe(c3, { shrink: 0 }, { size: p.short ? we(56) : p.narrow ? 40 : 48, icon: `scroll-quill`, glyph: true, ...d2.owned.has(i3) ? {} : { lock: true } })), l4.add(new H(c3, { grow: 1, shrink: 1, w: 0 }, { px: c3.fs(p.short ? `lg` : `xl`), weight: 800, color: N.title }, v.title(i3), 1.2)), pt(c3, o4, t3, d2, n2, a2), mt(e2, s3, t3, d2, n2, r2);
        for (let e3 of s3.kids) e3 instanceof R && (e3.lay.grow = 1, p.short && e3.set({ dims: { h: we(40) }, px: xe(c3, 16) }));
      }, { width: 340 });
      Re(S3, o3, (e3) => {
        e3 ? (n2.sel = i3, n2.peek = true) : n2.sel === i3 && (n2.sel = null, n2.peek = false);
      });
    }), S3;
  }
}
var lt = (e2, t2) => t2 === `all` ? e2.sorted : e2.sorted.filter((n2) => t2 === `own` ? e2.owned.has(n2.id) : e2.rank(n2.id) === 1), X = { cnt: 14.6, cntIcon: 20, help: 24, plateBig: 35, btn: [74, 34, 16.7], desc: 14.5, head: 16.7, headIcon: 20, cellH: 64, plate: 31, status: 16, row: 35, rowIcon: 22, rowLbl: 16.7, ray: 10.5 }, Z = { cnt: 9.6, cntIcon: 12.6, help: 18, plateBig: 36, btn: [67.5, 26, 13], desc: 11, head: 14, headIcon: 14.5, cellH: 55, plate: 22, status: 11, row: 34, rowIcon: 18, rowLbl: 12.5, ray: 3 };
function ut(e2, t2, n2, r2, i2) {
  let a2 = (t3) => Y(e2, t3), o2 = (t3) => J(e2, t3), s2 = G().filter((e3) => e3.tier === n2), c2 = s2.filter((e3) => (h.titles?.own ?? []).includes(e3.id)).length, l2 = new j(e2, { dir: `row`, align: `center`, gap: a2(t2 === Z ? 8 : 10), h: Math.max(a2(t2.rowIcon), a2(t2.row) - (p.narrow ? 10 : 14)) });
  l2.add(new P(e2, a2(t2.rowIcon), `laurels`));
  let d2 = l2.add(new j(e2, { dir: `row`, align: `center`, gap: a2(t2 === Z ? 8 : 0), shrink: 0, ...t2 === X ? { w: a2(205) } : {} }));
  d2.add(new k(e2, t2 === X ? { w: a2(118) } : {}, { px: o2(t2.rowLbl), weight: 800, color: r2 }, u(`ui.title.tier${n2}`))), d2.add(new k(e2, {}, { px: o2(t2.rowLbl), weight: 800, color: r2 }, `${c2}/${s2.length}`));
  let f2 = s2.length ? c2 / s2.length : 0, m2 = a2(t2.ray);
  l2.add(new I(e2, { grow: 1, shrink: 1, w: 0, h: m2 }, (e3, t3, n3, i3) => {
    let a3 = i3 / 2;
    e3.beginPath(), e3.roundRect(0, 0, n3, i3, a3), e3.fillStyle = D(r2, 30, `#ffffff`), e3.fill(), f2 > 0 && (e3.beginPath(), e3.roundRect(0, 0, Math.max(i3 * 1.6, n3 * f2), i3, a3), e3.fillStyle = r2, e3.fill());
  })).update(`${r2}|${f2}`);
  let g2 = a2(t2 === Z ? 9 : 12);
  return l2.add(new I(e2, { w: g2, h: g2, shrink: 0 }, (e3, t3, n3, r3) => {
    e3.beginPath(), e3.moveTo(n3 * 0.32, r3 * 0.12), e3.lineTo(n3 * 0.72, r3 * 0.5), e3.lineTo(n3 * 0.32, r3 * 0.88), e3.lineWidth = 2.2 * t3, e3.lineCap = e3.lineJoin = `round`, e3.strokeStyle = D(T.sky700, 70, T.navy800), e3.stroke();
  })).update(`chev`), l2.onTap(i2), t2 === Z && (l2.tapFloor = false, l2.tapMin = t2.row), l2;
}
var dt = class extends j {
  bg;
  heroBox;
  hero = null;
  sig = ``;
  HB;
  constructor(e2, n2, r2, i2) {
    let a2 = e2.root, c2 = (t2) => e2.crash(t2), d2 = (e3) => Y(a2, e3), f2 = (e3) => J(a2, e3);
    super(a2, { h: d2(143), shrink: 0 }), this.HB = d2(225), this.bg = this.add(new ze(a2, { abs: { x: 0, y: 0 } })), this.bg.card = { r: 0, f: 0 }, this.bg.wash = true, this.bg.frame = () => ({ zoom: 1.5, at: [1, 0.25] }), this.heroBox = this.add(new j(a2, { abs: { x: 0, y: 0 } }));
    let p2 = this.add(new j(a2, { abs: { x: 0, y: d2(3) }, dir: `row`, justify: `center` })), m2 = this.add(new k(a2, { abs: { x: d2(6), b: d2(6) } }, { px: f2(12.2), weight: 900, color: `#ffffff`, halo: T.navy900, stroke: 5, shadowY: 0 })), g2 = this.add(new j(a2, { abs: { r: d2(4), b: d2(6) }, dir: `row`, align: `center` }));
    z(p2, () => JSON.stringify([n2(), h.titles?.on, h.titles?.exp?.[n2()], i2.rank(n2()), i2.tokens.get(n2())?.uid, !!i2.ready[n2()]]), () => {
      let e3 = n2(), t2 = s[e3];
      if (p2.lay.w = this.w || void 0, g2.clear(), !t2) {
        m2.text = ``;
        return;
      }
      p2.add(Le(a2, {}, e3, d2(26), !i2.owned.has(e3), this.w ? this.w - d2(20) : 1 / 0));
      let o2 = h.titles?.on === e3, c3 = i2.owned.has(e3), l2 = i2.rank(e3);
      m2.text = `${u(`ui.title.tier${t2.tier}`)} · ${u(o2 ? `ui.title.wearing` : c3 ? `ui.title.fOwn` : l2 === 1 ? `ui.title.fReady` : `ui.title.locked`)}`, r2(g2, t2);
      for (let e4 of g2.kids) e4 instanceof R ? Ke(e4, { w: d2(67.5), h: d2(26), px: f2(13) }) : e4 instanceof k && e4.style({ px: f2(12), color: `#ffffff`, halo: T.navy900, stroke: 4, shadowY: 0 });
    }, c2), V(this, () => {
      let e3 = h.sect;
      this.bg.set(l(S(`bg`), e3), e3 ? o[e3]?.colors.accent : void 0);
      let n3 = { ...C(), title: void 0 }, r3 = JSON.stringify(n3);
      t(() => {
        r3 !== this.sig && (this.sig = r3, this.setHero(n3));
      });
    }, c2);
  }
  setHero(e2) {
    let t2 = this.hero;
    if (this.hero = this.heroBox.add(new pe(this.root, { abs: { x: 0, y: 0 } }, e2, this.HB, 0, void 0, { cosmeticsOnly: true, liveOnly: true })), t2) {
      let e3 = t2;
      this.hero.ready.then(() => e3.parent?.remove(e3), () => e3.parent?.remove(e3));
    }
    this.root.dirty();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = (e3) => Y(this.root, e3), a2 = this.HB;
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.heroBox.lay.abs = { x: n2 / 2 - a2 * 0.47, y: i2(82) - a2 * 0.433 };
    for (let e3 of this.kids) e3.lay.abs && e3.lay.dir === `row` && e3.lay.justify === `center` && (e3.lay.w = n2);
    super.arrange(e2, t2, n2, r2);
  }
};
function ft(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = W[n2.tier], c2 = o2 ?? e2.fs(`xs`);
  if (i2) {
    t2.add(new k(e2, {}, { px: c2, weight: 800, color: T.gold700 }, u(`ui.title.wearing`)));
    return;
  }
  if (a2) {
    t2.add(new k(e2, {}, { px: c2, weight: 700, color: D(s2, 60, T.ink900) }, u(`ui.title.tier${n2.tier}`)));
    return;
  }
  if (r2 === 1) {
    t2.add(new ee(e2)), t2.add(new k(e2, {}, { px: c2, weight: 800, color: N.up }, u(`ui.title.fReady`)));
    return;
  }
  let l2 = U(n2.id);
  if (l2 > 0) {
    t2.add(new P(e2, 14, `padlock`)), t2.add(new k(e2, {}, { px: c2, weight: 700, color: N.off }, u(`ui.vip.lv`, { n: l2 })));
    return;
  }
  t2.add(new H(e2, { shrink: 1 }, { px: c2, weight: 500, color: N.sub, align: `center` }, v.titleDesc(n2.id), 1.25));
}
function pt(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = r2.owned.has(n2.id), c2 = h.titles?.on === n2.id, l2 = r2.rank(n2.id), d2 = (r3) => {
    if (n2.mods && t2.add(new H(e2, {}, { px: r3, weight: 700, color: N.up }, w(n2.mods).join(` · `), 1.3)), n2.profession) {
      let i3 = h.titles?.exp?.[n2.id], a3 = i3 ? u(`ui.profession.titleExpiry`, { date: f(i3, true) }) : u(`ui.profession.titleTerm`, { n: 30 });
      t2.add(new H(e2, {}, { px: r3, weight: 500, color: N.body }, a3, 1.3));
    }
  };
  if (o2) {
    let r3 = (t3) => Y(e2, t3), f2 = (t3) => J(e2, t3), p3 = W[n2.tier];
    if (o2 === X) {
      let o3 = t2.add(new j(e2, { dir: `row`, align: `center`, gap: r3(14) }));
      o3.add(new O(e2, { dir: `row`, align: `center`, h: r3(24), pad: [0, r3(11)] }, `tt-tier-${n2.tier}`, { r: M.pill, fill: D(p3, 16, `#ffffff`) })).add(new k(e2, {}, { px: f2(16), weight: 800, color: D(p3, 80, T.ink900) }, u(`ui.title.tier${n2.tier}`))), o3.add(new k(e2, {}, { px: f2(16), weight: 800, color: c2 ? T.gold700 : s2 || l2 === 1 ? N.up : N.off }, u(c2 ? `ui.title.wearing` : s2 ? `ui.title.fOwn` : l2 === 1 ? `ui.title.fReady` : `ui.title.locked`))), i2.peek && i2.sel === n2.id && !c2 && a2 && o3.add(new k(e2, {}, { px: f2(13), weight: 500, color: T.sky700 }, u(`ui.title.trying`)));
    }
    t2.add(new H(e2, {}, { px: f2(o2.desc), weight: 500, color: N.body }, v.titleDesc(n2.id), 1.3));
    let m3 = l2 === 0 ? K(n2.id) : ``;
    m3 && t2.add(new H(e2, {}, { px: f2(o2.desc), weight: 700, color: T.gold700 }, m3, 1.3)), d2(f2(o2.desc));
    return;
  }
  let p2 = t2.add(new je(e2, {}, 8, 2));
  p2.add(new ae(e2, {}, { text: u(`ui.title.tier${n2.tier}`), color: W[n2.tier] })), p2.add(new k(e2, {}, { px: e2.fs(`xs`), weight: 700, color: c2 ? T.gold700 : s2 || l2 === 1 ? N.up : N.off }, u(c2 ? `ui.title.wearing` : s2 ? `ui.title.fOwn` : l2 === 1 ? `ui.title.fReady` : `ui.title.locked`))), i2.peek && i2.sel === n2.id && !c2 && a2 && p2.add(new k(e2, {}, { px: e2.fs(`xs`), weight: 500, color: T.sky700 }, u(`ui.title.trying`))), t2.add(new H(e2, {}, { px: e2.fs(`xs`), weight: 500, color: N.body }, v.titleDesc(n2.id), 1.3));
  let m2 = l2 === 0 ? K(n2.id) : ``;
  m2 && t2.add(new H(e2, {}, { px: e2.fs(`xs`), weight: 700, color: T.gold700 }, m2, 1.3)), d2(e2.fs(`xs`));
}
function mt(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.root, s2 = n2.id, c2 = r2.owned.has(s2), l2 = h.titles?.on === s2, d2 = r2.tokens.get(s2), f2 = p.ctl, m2 = n2.profession && (d2?.titleUntil ?? 0) > (h.titles?.exp?.[s2] ?? 0), _2 = (t3) => V(t3, () => {
    t3.set({ busy: a2.tp.on && a2.tpId === s2 });
  }, (t4) => e2.crash(t4));
  if (d2 && (!c2 || m2)) _2(t2.add(new R(o2, {}, { size: f2, variant: `gold`, skin: Ie, ink: T.ink900, text: u(`ui.title.useToken`) }, () => {
    i2.peek = false, a2.useToken(s2, d2);
  })));
  else if (c2) _2(t2.add(new R(o2, {}, { size: f2, variant: l2 ? `line` : `gold`, ...!l2 && { skin: Ie, ink: T.ink900 }, text: u(l2 ? `ui.title.remove` : `ui.title.wear`) }, () => {
    i2.peek = false, a2.wear(s2, l2);
  })));
  else if (r2.ready[s2]) t2.add(new R(o2, {}, { size: f2, variant: `gold`, skin: Ie, ink: T.ink900, text: u(`ui.title.claim`) }, () => Be(r2.ready[s2])));
  else if (U(s2) > 0) t2.add(new R(o2, {}, { size: f2, variant: `line`, text: u(`ui.title.vipGo`, { n: U(s2) }) }, () => {
    b.vipView = U(s2), g(`topup`, true);
  }));
  else if (Ne(s2)) {
    let e3 = Ne(s2);
    t2.add(new R(o2, {}, { size: f2, variant: `line`, text: e3.label }, e3.run));
  } else t2.add(new k(o2, {}, { px: o2.fs(`xs`), weight: 500, color: N.sub }, u(`ui.title.locked`)));
}
var ht = { gap: 20, heroIcon: 41, heroVal: 21, heroLbl: 12.5, heroGap: 8, heroIn: 0, heroIconGap: 9, head: 21, headIcon: 27, headIn: 0, headGap: 7, row: 25.5, icon: 22.5, iconGap: 8, rowIn: 0, lbl: 15 }, gt = { gap: 6, heroIcon: 29, heroVal: 16, heroLbl: 11, heroGap: 7, heroIn: 38, heroIconGap: 9, head: 16, headIcon: 14.5, headIn: 4, headGap: 10, row: 15.3, icon: 15.3, iconGap: 10.5, rowIn: 4.5, lbl: 10.6 }, _t = (e2) => [`maxHp`, o[e2]?.dmgType === `phys` ? `patk` : `matk`, `def`, `crit`];
function vt(e2, t2) {
  let n2 = e2.root, r2 = (t3) => e2.crash(t3), i2 = t2.add(new j(n2, { dir: `col`, align: `stretch` }));
  z(i2, () => JSON.stringify([h.stats, h.sect]), () => {
    let e3 = h.stats, t3 = h.sect;
    e3 && t3 && yt(n2, i2, e3, t3, { mau: q() });
  }, r2);
}
function yt(e2, t2, n2, r2, i2 = {}) {
  let o2 = p.narrow, s2 = o2 && !p.short, c2 = i2.mau ? s2 ? gt : ht : null, l2 = (t3) => Y(e2, t3), f2 = (t3) => J(e2, t3), m2 = t2.add(new j(e2, { dir: `col`, align: `stretch`, gap: c2 ? l2(c2.gap) : o2 ? 10 : 14 })), h2 = ue(n2, r2), g2 = new Map(h2.flatMap((e3) => e3.rows).map((e3) => [e3.key, e3])), _2 = _t(r2), y2 = i2.mine ? _e(n2, i2.mine, r2) : null;
  y2 && m2.add(new k(e2, {}, { px: e2.fs(`xs`), weight: 500, color: N.sub }, u(`ui.inspect.cmpNote`)));
  let b2 = (c2?.heroIn ? m2.add(new j(e2, { dir: `col`, align: `stretch`, pad: [0, 0, 0, l2(c2.heroIn)] })) : m2).add(new Ce(e2, {}, { ...s2 ? { cols: 2 } : { min: 100, fit: true }, gap: 8, rowGap: c2 ? l2(c2.heroGap) : 8, stretch: false })), x2 = 100, S2 = c2 ? l2(c2.heroIcon) : o2 ? 28 : 44;
  for (let t3 of _2) {
    let n3 = g2.get(t3);
    if (!n3) continue;
    let r3 = b2.add(new j(e2, { dir: `row`, align: `center`, gap: c2 ? l2(c2.heroIconGap) : 6 }));
    r3.add(new P(e2, S2, De[t3] ?? `sparkles`));
    let i3 = r3.add(new j(e2, { dir: `col`, gap: 0, shrink: 1 })), a2 = i3.add(new j(e2, { dir: `row`, align: `center`, gap: 4 })), u2 = a2.add(new k(e2, {}, { px: c2 ? f2(c2.heroVal) : e2.fs(o2 ? `xl` : `x2`), weight: 800, color: n3.tone === `warn` ? N.warn : N.title }, B(n3)));
    s2 || (u2.measure(), x2 = Math.max(x2, S2 + 6 + Math.ceil(u2.mw) + (y2 ? 20 : 0) + 2)), i3.add(new k(e2, { shrink: 1 }, { px: c2 ? f2(c2.heroLbl) : e2.fs(`xs`), weight: c2 ? 600 : 500, color: N.sub }, n3.label));
    let d2 = y2?.(n3);
    d2 && d2[0] !== B(n3) && d2[1] && (a2.add(he(e2, d2[1])), i3.add(new k(e2, {}, { px: e2.fs(`xs`), weight: 500, color: N.off }, d2[0]))), n3.title && (r3.onTap(() => te(r3.scene, ne(r3), n3.label, n3.title)), r3.sound = false, c2 && (r3.tapFloor = false));
  }
  s2 || (b2.opts = { min: x2 });
  let C2 = c2 ? { minH: l2(c2.row), pad: [0, l2(c2.rowIn)], gap: l2(c2.iconGap) } : o2 ? {} : { minH: p.touch ? re(e2, 26, 32) : 0, pad: [2, 0] }, w2 = m2.add(s2 ? new j(e2, { dir: `col`, align: `stretch`, gap: 10 }) : new ve(e2, {}, `row`, [1, 1], o2 ? 14 : 22)), E2 = s2 ? [w2, w2] : [w2.add(new j(e2, { dir: `col`, align: `stretch`, gap: 10 })), w2.add(new j(e2, { dir: `col`, align: `stretch`, gap: 10 }))], D2 = (t3, n3, r3, i3) => {
    let a2 = t3.add(new se(e2, {}, { label: n3, icon: r3, tone: i3, bare: true }));
    if (c2) {
      Je(a2, f2(c2.head), l2(c2.headIcon));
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
          let l3 = e3.lay.pad, u2 = e3.kids.filter((e4) => e4 !== t4 && e4.shown && !e4.lay.abs), d2 = o4 - l3[1] - l3[3] - u2.reduce((e4, t5) => e4 + t5.mw, 0) - (e3.lay.gap ?? 0) * u2.length - 12;
          o4 > 0 && Math.abs(d2 - r4) > 0.5 && (r4 = d2, t4.style({ px: f2(c2.head) }), F(t4, f2(c2.head), d2, 0.75)), n4(i4, a3, o4, s3);
        };
      }
    }
    let o3 = a2.rows.add(new Se(e2, {}, 1, a2));
    return c2 && (o3.noSep = true), o3;
  }, O2 = (e3, t3 = false) => {
    c2 && (e3.ti.style({ px: f2(c2.lbl), weight: t3 ? 500 : 700 }), e3.value.style({ px: f2(c2.lbl), weight: 800 }), e3.lead && (e3.lead.lay.w = e3.lead.lay.h = l2(c2.icon)), e3.tapFloor = false);
  }, A2 = c2 ? f2(c2.lbl) : void 0;
  if (h2.forEach((t3, n3) => {
    let r3 = t3.rows.filter((e3) => !_2.includes(e3.key));
    if (!r3.length) return;
    let i3 = c2 === gt, a2 = i3 ? [`flame`, t3.icon, t3.icon, `lotus`][n3] ?? t3.icon : t3.icon, o3 = i3 && n3 === 1 ? h2[3]?.tone ?? t3.tone : t3.tone, l3 = D2(E2[n3 % 2], t3.label, a2, o3);
    for (let t4 of r3) {
      let n4 = l3.add(de(e2, t4, C2));
      if (O2(n4, t4.tone === `faint`), t4.tone === `faint` && n4.set({ muted: true }), y2) {
        let [r4, i4] = y2(t4), a3 = B(t4) !== r4 && !!i4;
        ye(e2, n4, B(t4), r4, i4, !s2, A2), a3 && t4.tone === `faint` && (n4.value.c.setAlpha(1), n4.value.style({ color: N.title }));
      }
    }
  }), !i2.attrs) return;
  let M2 = D2(E2[1], u(`ui.char.attrs`), `sparkles`, T.sky700);
  for (let t3 of a) {
    let r3 = Math.round(n2.attrs[t3] ?? 0), a2 = M2.add(new be(e2, C2, { icon: Oe[t3], title: v.attr(t3), titleColor: T.ink700, wrap: true, value: d(r3), tip: () => [v.attr(t3), v.attrDesc(t3)] }));
    if (O2(a2), i2.mine) {
      let n3 = Math.round(i2.mine.attrs[t3] ?? 0);
      ye(e2, a2, d(r3), d(n3), r3 - n3, !s2, A2);
    }
  }
}
var bt = { id: `character`, title: () => u(`ui.win.character`), icon: `person`, width: 1140, side: `left`, tall: true, phoneH: 0.8, phoneFrame: 634, layoutAfterWatch: true, make: xt, get maxHeight() {
  return p.dev === `tablet` ? 680 : q() && !p.touch && !p.narrow ? 672 : void 0;
} }, Q = class extends j {
  hFn;
  hug;
  constructor(e2, t2, n2, r2 = false) {
    super(e2, t2), this.hFn = n2, this.hug = r2;
  }
  measure() {
    super.measure();
    let e2 = this.mh, t2 = this.hFn(e2);
    this.mh = this.hug && !p.touch && !p.narrow && !p.short ? Math.min(t2, e2) : t2;
  }
}, $ = () => p.dev === `phone` ? `tabs` : `side`;
function xt(e2) {
  localStronger(e2);
  let n2 = e2.root, r2 = $e(), i2 = new Ee(), a2 = (t2) => e2.crash(t2);
  e2.watch(() => {
    let e3 = _.charTab;
    e3 && t(() => {
      r2.tab = e3, _.charTab = null;
    });
  }), e2.onDispose(() => i2.done());
  let o2 = false, s2 = () => !i2.dirty || o2 ? false : (o2 = true, We(e2, i2, () => {
    _.windows.character = false;
  }), true);
  e2.o.close = () => {
    s2() || (_.windows.character = false);
  }, e2.onBack(s2);
  let c2 = () => {
    if (p.touch || !_.windows.inventory) return 1140;
    let t2 = Math.floor((e2.scene.scale.width || m.w) / n2.k - 440 - 12 - 28);
    return t2 >= 760 ? Math.min(1140, t2) : 1140;
  };
  e2.o.width = t(c2), e2.watch(() => {
    m.w;
    let t2 = c2();
    e2.o.width !== t2 && (e2.o.width = t2, n2.dirty());
  });
  let l2 = e2.body.content.add(new j(n2, { dir: `col`, align: `stretch` })), d2 = e2.foot.add(new j(n2, { dir: `row`, align: `center`, justify: `end`, gap: 8, grow: 1, ...q() && p.dev === `desktop` && { minH: Y(n2, 43.5) } }));
  if (q()) {
    let t2 = (e3) => Y(n2, e3);
    e2.foot.lay.pad = p.dev === `phone` ? [t2(5.5), t2(5), t2(5.5), t2(5.5)] : [t2(8), t2(15), t2(13), t2(16)];
  }
  let f2 = Te(), g2 = () => $() === `side` && q(), v2 = () => {
    e2.body.content.lay.pad = g2() ? [0, f2[1], 0, 0] : q() && $() === `tabs` ? [f2[0], 0, f2[2], 0] : f2;
  };
  v2();
  let y2 = () => r2.tab === `kyNgo` && $() === `side` && !p.touch && q(), b2 = 0, S2 = () => g2() || e2.foot.shown ? 0 : y2() ? b2 || Y(n2, 64.5) : 0, C2 = (t2, o3 = false) => z(t2, () => `${r2.tab}|${$()}`, () => {
    let a3 = t2 === d2 && g2();
    if (r2.tab === `attrs` && !a3) {
      let r3 = o3 ? t2.add(new j(n2, { dir: `row`, align: `center` })) : void 0, a4 = o3 ? t2.add(new j(n2, { dir: `row`, align: `center`, justify: `end`, gap: 8 })) : t2;
      Ve(e2, a4, i2), He(e2, a4, i2, r3);
    }
    if (t2 !== d2) {
      t2.shown = r2.tab === `attrs`;
      return;
    }
    if (a3) {
      d2.shown = false, e2.syncFoot();
      return;
    }
    e2.foot.shown && e2.foot.mh > 0 && (b2 = e2.foot.mh), d2.shown = r2.tab === `attrs` || $() !== `tabs` && !y2(), e2.syncFoot();
  }, a2);
  C2(d2);
  let w2 = () => {
    let e3 = h.attrFree ?? 0;
    return [[`attrs`, u(`ui.char.attrs`), { icon: `sparkles`, badge: e3 > 0 ? e3 : void 0 }], [`stats`, u(`ui.char.stats`), { icon: `crossed-swords` }], [`sect`, u(`ui.inspect.profile`), { icon: `yin-yang` }], [`titles`, u(`ui.char.titles`), { icon: `laurels` }], ...x(`kyNgo`) ? [[`kyNgo`, u(`ui.win.kyNgo`), { icon: `ky-ngo` }]] : []];
  }, T2 = (e3, t2) => {
    let i3 = e3.add(new ce(n2, {}, { items: w2(), value: r2.tab, ...t2 }, (e4) => {
      r2.tab = e4;
    }));
    V(i3, () => {
      i3.items = w2(), i3.value = r2.tab;
    }, a2);
  }, E2 = () => {
    r2.tab = `titles`;
  }, D2 = () => r2.tab === `titles` && r2.peek && r2.sel || h.titles?.on, O2 = (o3, s3) => {
    let c3 = o3.add(new j(n2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 }));
    V(c3, () => {
      r2.tab !== `titles` && t(() => {
        r2.sel = null, r2.peek = false;
      });
    }, a2), ge(c3, () => r2.tab, (t2, n3) => {
      n3 === `attrs` ? ($() === `tabs` && Xe(e2, t2), qe(e2, t2, i2)) : n3 === `stats` ? vt(e2, t2) : n3 === `titles` ? ct(e2, t2, r2, i2, s3, $() !== `tabs`) : n3 === `kyNgo` ? Ye(e2, t2) : Ue(e2, t2, { onTitles: E2 });
    }, { sc: s3, fail: a2, keep: 5 }), V(c3, () => {
      let e3 = r2.tf;
      r2.tab === `titles` && t(() => s3?.keyed(e3));
    }, a2);
  }, k2 = ``;
  e2.watch(() => {
    let i3 = $();
    i3 !== k2 && t(() => {
      k2 = i3, l2.clear(), v2();
      let t2 = p.touch, o3 = l2.add(new Q(n2, { dir: `col`, align: `stretch`, gap: 8 }, () => e2.bodyMax()));
      if (i3 === `tabs`) {
        let t3 = q(), i4 = o3.add(new Qe(n2, t3 ? { body: 0.45, minStage: Y(n2, 350), inset: [f2[3], f2[1]] } : void 0));
        Ge(e2, i4.stage, { grow: true, tv: false, onTitle: E2, title: D2 }), V(i4, () => i4.showStage(r2.tab === `attrs`), a2), T2(i4.bar, { fill: true });
        let s3 = i4.scroll({ dir: `col`, align: `stretch`, gap: 6, pad: t3 ? [2, 6, 4, 6] : [2, 10, 8, 10] });
        O2(s3.content, s3);
      } else if (i3 === `side` && !t2) {
        let t3 = q(), i4 = o3.add(new j(n2, { dir: `row`, align: `stretch`, gap: t3 ? Y(n2, 17) : 18, grow: 1, shrink: 1 })), a3 = i4.add(new L(n2, { w: t3 ? Y(n2, 450) : 440, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 12, pad: t3 ? 0 : [0, 4, 0, 0] }, ...t3 && { bar: false } })).content.add(new Q(n2, { dir: `col`, align: `stretch` }, (t4) => Math.max(t4, e2.bodyMax() - S2())));
        Ge(e2, a3, { grow: true, tv: true, onTitle: E2, title: D2, sect: () => r2.tab === `sect`, flush: t3 });
        let s3 = i4.add(new j(n2, { dir: `col`, align: `stretch`, gap: 10, w: 0, grow: 1, shrink: 1, ...t3 && { pad: [f2[0], 0, 0, 0] } }));
        T2(s3, p.short ? { size: `sm` } : {});
        let c3 = s3.add(new L(n2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 10, pad: [2, t3 ? 0 : 12, 8, 2] } }));
        O2(c3.content, c3), t3 && C2(s3.add(new j(n2, { dir: `row`, align: `center`, justify: `end`, gap: 8, pad: [Y(n2, 8), 0, Y(n2, 13), 0] })));
      } else {
        let t3 = o3.add(new ve(n2, { grow: 1, shrink: 1 }, i3 === `side` ? `row` : `col`, i3 === `side` ? [0.9, 1.1] : [0.95, 1], 12)), a3 = t3.add(new L(n2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch` } })), s3 = a3.content.add(new Q(n2, { dir: `col`, align: `stretch` }, (t4) => Math.max(t4, a3.h || e2.bodyMax()))), c3 = g2();
        Ge(e2, s3, { grow: true, tv: true, onTitle: E2, title: D2, sect: () => r2.tab === `sect`, flush: c3 });
        let l3 = t3.add(new j(n2, { dir: `col`, align: `stretch`, gap: 10, ...c3 && { pad: [f2[0], 0, 0, 0] } }));
        T2(l3, { fill: i3 === `stack`, ...p.short && { size: `sm` } });
        let u2 = l3.add(new L(n2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 10, pad: [2, 12, 8, 2] } }));
        O2(u2.content, u2), c3 && C2(l3.add(new j(n2, { dir: `col`, align: `stretch`, gap: 4, pad: [Y(n2, 4), 0, Y(n2, 13), 0] })), true);
      }
    });
  });
}
export { Qe as a, yt as i, $ as n, bt as r, Q as t };
