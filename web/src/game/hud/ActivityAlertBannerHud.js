// Thiên Kiếp Lục — src/game/hud/ActivityAlertBannerHud.js
import { G as e, U as t, q as n } from "../core/client.js";
import { $a as r } from "../data/maps.js";
import { v as i } from "../network/track.js";
import { n as a } from "../data/artIndex.js";
import { s as o } from "../core/settings.js";
import { _ as s, v as c } from "../core/i18nTranslator.js";
import { o as l } from "../core/gameSessionStore.js";
import { at as u, st as ee } from "./BossDamageRankingHud.js";
import "../data/shared.js";
import { a as d } from "../core/indexClient.js";
import { Ot as f, cr as p, et as m, lr as te, nt as h, pr as g, rt as _, sr as ne, tt as v } from "../network/net.js";
import "../core/assets.js";
import { Q as y, X as re, dt as b, i as x, n as S, r as C, rt as w } from "../ui/canvasFlexLayoutNode.js";
import { r as ie } from "../ui/parts.js";
import { I as ae, M as oe, _ as se, c as T, d as E, v as ce } from "../ui/layout.js";
import { M as le, S as ue, _ as de, d as fe, i as pe, x as D, y as me } from "../ui/pop.js";
import { F as he, N as O, P as k, t as A } from "../ui/canvasButtonsAndInputs.js";
import { ui as ge } from "../data/itemsAndEquipmentCatalog.js";
import { t as _e } from "../core/ornament.js";
import { n as j } from "../core/rankBoard.js";
import { n as M } from "../core/target.js";
import { t as ve } from "../data/collection.js";
import { t as N } from "../core/ringed.js";
import "../core/hubSurface.js";
import "../ui/actCard.js";
import { t as ye } from "../core/coach.js";
var P = 8e3, F = 3e5, I = (e2 = d.sec) => o.actAlert && !j(e2) ? v.list.filter((t2) => _(t2, e2)) : [], L = (e2) => e2.find((e3) => e3.key === v.open), be = (e2) => e2.filter((e3) => e3.key !== v.open).slice(-3), R, z = false;
l(() => clearTimeout(R));
var B = (e2) => {
  z = e2;
}, V = () => {
  clearTimeout(R), v.open = null;
}, H = () => {
  clearTimeout(R), R = setTimeout(() => {
    z ? H() : v.open = null;
  }, P);
}, xe = (e2) => {
  v.open = e2.key, H();
}, Se = (e2) => {
  e2.gone = true, V(), m[e2.id].go();
}, Ce = (e2) => {
  e2.shown = true, V();
}, U = (e2, t2 = d.sec) => e2.phase === `live` && t2 >= e2.startsAt, we = (e2, t2 = d.sec) => u(ee(U(e2, t2) ? e2.endsAt : e2.startsAt, t2)), Te = (e2, t2 = d.sec) => Math.max(0, Math.min(1, U(e2, t2) ? (e2.endsAt - t2) / (e2.endsAt - e2.startsAt) : (e2.startsAt - t2) / F)), Ee = (e2, t2 = d.sec) => !U(e2, t2) && !!m[e2.id].signup;
function De() {
  return e(() => {
    n(() => {
      let e2 = I(), t2 = L(e2), n2 = e2.filter((e3) => !e3.shown);
      if (!n2.length || h() || M()) return;
      let r2 = (e3) => U(e3), a2 = n2.findLast(r2) ?? (t2 && r2(t2) ? null : n2.at(-1));
      for (let e3 of n2) e3.shown = true;
      a2 && (v.open = a2.key, i.sfx(`quest`), H());
    });
  });
}
var W = { rose: { r: w.sm, fill: [[0, y.rose500], [1, y.rose700]], drop: [[2, 0, b(0.25)]] }, gold: { r: w.sm, fill: [[0, y.gold200], [0.6, y.gold400], [1, y.gold500]], drop: [[2, 0, b(0.25)]] } }, G = { r: w.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, y.gold100], [0.75, y.gold400], [1, y.gold400]] }, drop: [[3, 0, b(0.3)]] }, K = () => c.narrow || c.short ? 50 : 66, q = () => K() === 50 ? 30 : 44, Oe = class extends C {
  ring;
  pic;
  tm;
  tmP;
  dot;
  key = ``;
  constructor(e2, t2 = true) {
    super(e2, { w: K(), h: K() }), this.ring = this.add(new D(e2, { abs: { x: 0, y: 0 }, w: K(), h: K() }, { color: y.gold500 })), this.add(new N(e2, { abs: { x: 6, y: 6 }, w: K() - 12, h: K() - 12 }, `alert-face`, G, 1)), this.pic = this.add(new ie(e2, q())), this.pic.lay.abs = { x: (K() - q()) / 2, y: (K() - q()) / 2 }, this.dot = this.add(new ue(e2, { abs: { r: -2, y: -2 }, w: 13, h: 13 }, (e3, t3, n2) => {
      e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(n2 / 2, n2 / 2, n2 / 2, 0, Math.PI * 2), e3.fill(), e3.fillStyle = y.rose500, e3.beginPath(), e3.arc(n2 / 2, n2 / 2, n2 / 2 - 2 * t3, 0, Math.PI * 2), e3.fill();
    })), this.dot.shown = t2, this.tmP = this.add(new x(e2, { abs: { x: 0, y: K() - 2 }, pad: [0, 7], dir: `row`, align: `center` }, `alert-tm`, { r: w.pill, fill: [[0, y.navy700], [1, y.navy900]], drop: [[1, 0, b(0.25)]] })), this.tm = this.tmP.add(new S(e2, {}, { px: e2.fs(`xs`), weight: 800, color: `#ffffff` }));
  }
  ping() {
    O(this.dot);
  }
  arrange(e2, t2, n2, r2) {
    this.tmP.measure(), this.tmP.lay.abs = { x: (n2 - this.tmP.mw) / 2, y: K() - 2 }, super.arrange(e2, t2, n2, r2);
  }
};
function J(e2) {
  let n2 = De(), i2 = c.narrow, o2 = c.mid && !i2, l2 = new oe(e2, { depth: 60, place: (e3, t2, n3) => {
    let r2 = se();
    return c.dev === `tablet` ? [e3 - r2.edge - n3, Math.max(E(`rail`), E(`live`)) + 12] : o2 ? [e3 - r2.edge - r2.minimapW - 12 - n3, r2.edgeTop] : c.short ? [e3 - r2.edge - r2.minimapW - 12 - n3, T()] : [e3 - r2.edge - n3, i2 ? r2.edgeTop + 146 : T()];
  }, lay: { dir: `col`, align: `end`, gap: 10 } }), h2 = l2.top;
  f.set(`actAlert`, () => ye(e2, h2));
  let _2 = i2 ? 250 : 380, b2 = i2 ? 56 : 74, D2 = h2.add(new Oe(l2, false));
  D2.pic.name(`tien-thuong-ganh`);
  let O2 = D2.add(new S(l2, { abs: { r: -4, y: -4 } }, { px: l2.fs(`xs`), weight: 800, color: y.navy900, halo: `#ffffff` }));
  D2.onTap(() => {
    g.coach = false;
    let e3 = p()[0];
    e3 && !ne() && te(e3.k);
  }, () => de(e2, pe(D2), s(`ui.offer.trader`))), D2.shown = false;
  let j2 = D2.add(new x(l2, { abs: { r: K() + 10, y: 6 }, pad: [6, 12], dir: `row`, align: `center` }, `offer-coach`, re(w.lg)));
  j2.add(new S(l2, {}, { px: l2.fs(c.short ? `xs` : `sm`), weight: 800, color: y.ink900 }, s(`ui.offer.coach`))), j2.add(new ue(l2, { abs: { r: -8, y: 9 }, w: 9, h: 16 }, (e3, t2, n3, r2) => {
    e3.beginPath(), e3.moveTo(0, 0), e3.lineTo(n3 - t2, r2 / 2), e3.lineTo(0, r2), e3.closePath(), e3.fillStyle = `#ffffff`, e3.fill(), e3.fillStyle = `#ffffff`, e3.fillRect(0, t2, 2 * t2, r2 - 2 * t2);
  })), j2.onTap(() => {
    g.coach = false;
    let e3 = p()[0];
    e3 && te(e3.k);
  }), j2.shown = false;
  let M2 = 0;
  D2.lay.h = K() + 16;
  let N2 = h2.add(new x(l2, { w: _2, dir: `col`, align: `stretch`, pad: 2 }, `alert-card`, _e(w.lg)));
  N2.onTap(() => {
  }), N2.sound = false, N2.c.on(`pointerover`, () => B(true)), N2.c.on(`pointerout`, () => B(false));
  let P2 = N2.add(new ve(l2, { minH: b2, dir: `col`, justify: `between`, gap: 4, pad: [6, 44, 6, 8] })), F2 = P2.add(new me(l2, { abs: { x: 0, y: 0 } }, ``, { focus: [0.5, 0.45], r: w.lg - 1, flat: `bottom`, overlay: (e3, t2, n3) => {
    let r2 = e3.createLinearGradient(0, 0, t2, 0);
    r2.addColorStop(0, `rgba(0,0,0,0.4)`), r2.addColorStop(0.72, `rgba(0,0,0,0)`), e3.fillStyle = r2, e3.fillRect(0, 0, t2, n3);
  } })), R2 = P2.add(new x(l2, { dir: `row`, align: `center`, pad: [1, 8] }, `alert-tag-rose`, W.rose)), z2 = R2.add(new S(l2, {}, { px: l2.fs(`xs`), weight: 800, color: `#ffffff` })), V2 = P2.add(new le(l2, {}, { px: l2.fs(`lg`), weight: 800, color: `#ffffff`, halo: y.navy950, stroke: 4 }, 1.25));
  V2.setWrap(_2 - 4 - 44 - 8);
  let H2 = P2.add(new A(l2, { abs: { r: 6, y: 6 } }, { variant: `soft`, size: c.row, round: true }));
  H2.add(fe(l2));
  let G2 = i2 ? 10 : 12, q2 = N2.add(new C(l2, { dir: `col`, align: `stretch`, pad: [i2 ? 8 : 10, G2] })).add(new ge(l2, { w: _2 - 4 - G2 * 2 }, { gap: 8, rowGap: 4, endLast: true })), J2 = q2.add(new x(l2, { dir: `row`, align: `center`, gap: 6, pad: c.short ? [2, 6] : i2 ? [2, 8] : [5, 14] }, `alert-clk`, { r: w.pill, fill: [[0, `#ffffff`], [1, y.sky200]], border: [1.5, y.sky400] }));
  c.short || J2.add(new ie(l2, i2 ? ce(14) : 18, `hourglass`));
  let ke2 = J2.add(new S(l2, {}, { px: l2.fs(c.short ? `xs` : `sm`), weight: 800, color: y.ink900 })), Ae = q2.add(new A(l2, {}, { variant: `gold`, size: c.narrow ? `xs` : c.ctl, text: ` `, fit: [s(`ui.war.signup`), s(`ui.actAlert.go`)], ...c.narrow && { px: l2.fs(`md`) } }));
  N2.shown = false;
  let Y = h2.add(new C(l2, { dir: `col`, align: `end`, gap: 22 })), X = /* @__PURE__ */ new Map(), Z = null, Q = { gems: [] };
  function je(e3) {
    let t2 = p(e3)[0];
    if (t2) {
      let n3 = t2.until - e3, i3 = p(e3).length;
      D2.ring.set(Math.min(1, n3 / r), n3 < r * 0.2), D2.tm.text = u(ee(t2.until, e3)), O2.text = i3 > 1 ? String(i3) : ``;
    }
    if (Z) {
      let t3 = U(Z, e3), n3 = Ee(Z, e3), r2 = we(Z, e3);
      ke2.text = s(t3 ? `ui.actAlert.endsIn` : n3 ? `ui.actAlert.startsIn` : `ui.actAlert.opensIn`, { t: r2 }), z2.text = s(t3 ? `ui.actAlert.live` : n3 ? `ui.actAlert.signup` : `ui.actAlert.soon`), R2.setSkin(t3 ? `alert-tag-rose` : `alert-tag-gold`, t3 ? W.rose : W.gold), z2.style({ color: t3 ? `#ffffff` : y.gold900 }), Ae.set({ text: Z.id === `tranMon` ? s(`ui.tranMon.gate`) : s(n3 ? `ui.war.signup` : `ui.actAlert.go`) });
    }
    for (let t3 of X.values()) {
      let n3 = v.list.find((e4) => e4.key === t3.key);
      if (!n3) continue;
      let r2 = Te(n3, e3);
      t3.ring.set(r2, U(n3, e3) && r2 < 0.2), t3.tm.text = we(n3, e3);
    }
  }
  let Me = ``, Ne = [ae(() => {
    let e3 = d.sec, n3 = I(e3), r2 = !!g.open, i3 = r2 ? null : L(n3) ?? null, o3 = p(e3).length > 0, s2 = r2 ? n3.slice(-3) : be(n3), c2 = `${i3?.key ?? ``}|${s2.map((e4) => e4.key).join()}|${+!!o3}`;
    t(() => {
      if (c2 !== Me) {
        Me = c2;
        let e4 = Z?.key;
        if (Z = i3, N2.shown = !!i3, i3) {
          let t3 = m[i3.id];
          F2.src(a(t3.art)), V2.text = t3.title(), H2.press(() => Ce(i3)), Ae.press(() => Se(i3)), e4 !== i3.key && (Q.card = true);
        }
        let t2 = new Set(s2.map((e5) => e5.key));
        for (let [e5, n4] of X) t2.has(e5) || (Y.remove(n4), n4.destroy(), X.delete(e5));
        for (let e5 of [...Y.kids]) Y.detach(e5);
        for (let e5 of s2) {
          let t3 = X.get(e5.key);
          t3 || (t3 = new Oe(l2), t3.key = e5.key, t3.pic.name(m[e5.id].glyph), t3.onTap(() => xe(e5)), X.set(e5.key, t3), Q.gems.push(t3)), Y.add(t3);
        }
        Y.shown = s2.length > 0, o3 && !D2.shown && Q.gems.push(D2), D2.shown = o3, l2.holder.setDepth(i3 ? 60 : 25);
      }
      je(e3);
    });
  })], Pe = document.documentElement.style, Fe = ``, $ = ``;
  return { root: l2, hideIn: [`story`, `decor`, `covered`], tick: () => {
    let e3 = `${T()}|${E(`rail`)}|${E(`live`)}`;
    if (e3 !== $ && ($ = e3, l2.dirty()), Q.card && N2.shown && (Q.card = false, he(N2, 24, 0)), Q.gems.length) {
      for (let e4 of Q.gems) k(e4), e4 !== D2 && e4.ping();
      Q.gems = [];
    }
    let t2 = g.coach && D2.shown && !g.open && l2.holder.visible;
    t2 && !j2.shown ? (j2.shown = true, M2 = Date.now(), k(j2), l2.holder.setDepth(60)) : j2.shown && (!t2 || Date.now() - M2 > 8e3) && (j2.shown = false, l2.holder.setDepth(N2.shown ? 60 : 25), (g.open || Date.now() - M2 > 8e3) && (g.coach = false));
    let n3 = `${N2.shown || X.size || D2.shown ? Math.round(h2.mh + (X.size || D2.shown ? 16 : 0)) : 0}px`;
    n3 !== Fe && (Fe = n3, Pe.setProperty(`--hud-alert-h`, n3));
  }, destroy: () => {
    f.delete(`actAlert`);
    for (let e3 of Ne) e3();
    n2(), B(false), Pe.removeProperty(`--hud-alert-h`), l2.destroy();
  } };
}
var ke = { id: `alert`, make: J, mist: true };
export { J as actAlert, ke as block };
