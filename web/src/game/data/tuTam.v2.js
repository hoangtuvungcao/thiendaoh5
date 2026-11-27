// Thiên Kiếp Lục — src/game/data/tuTam.v2.js
import "../core/rolldownRuntime.js";
import { As as e, Qs as t, Wa as n, co as r } from "./maps.js";
import { a as i, c as a, i as o, l as s, n as c, o as l, r as u, s as d, u as ee } from "./tuTam.js";
import { _ as f, v as p } from "../core/i18nTranslator.js";
import { r as m, u as h } from "../core/gameSessionStore.js";
import { d as g } from "../core/windowManagerStore.js";
import "./shared.js";
import { a as _ } from "../core/indexClient.js";
import { Yo as te, o as v, qo as y } from "../network/net.js";
import { t as b } from "../engine/phaser.js";
import { Q as x, dt as S, i as C, n as w, r as T, rt as ne, tt as E, ut as D } from "../ui/canvasFlexLayoutNode.js";
import { r as O } from "../ui/parts.js";
import { S as k, c as A } from "../ui/pop.js";
import { D as j, E as re, O as M, i as ie, t as N } from "../ui/canvasButtonsAndInputs.js";
import { Ht as ae, U as oe, at as se, it as ce, kt as le, ot as ue } from "../ui/window.js";
import { a as de, i as fe, l as pe, s as me, t as he } from "../hud/autoCfg.js";
import { n as P } from "../ui/claims.js";
b();
var F = () => (_.sec, Math.max(0, (m.effects?.find((e2) => e2.id === `tuTam`)?.ends ?? 0) - h())), ge = () => s(m.tuTam, a(h()), F()), I = (e2) => {
  let t2 = Math.max(0, Math.ceil(e2 / 6e4)), n2 = Math.floor(t2 / 60);
  return n2 ? `${n2}:${String(t2 % 60).padStart(2, `0`)}` : f(`ui.span.minutes`, { m: t2 });
}, L = class extends k {
  f = 1;
  constructor(e2, t2, n2, r2) {
    super(e2, t2, (e3, t3, i2) => {
      let a2 = i2 / 2, o2 = i2 * 0.09, s2 = a2 - o2 / 2 - 1;
      if (e3.lineWidth = o2, e3.lineCap = `round`, e3.beginPath(), e3.arc(a2, a2, s2, 0, Math.PI * 2), e3.strokeStyle = D(r2, 0.16), e3.stroke(), this.f <= 0) return;
      let c2 = e3.createLinearGradient(0, 0, i2, i2);
      c2.addColorStop(0, n2), c2.addColorStop(1, r2), e3.beginPath(), e3.arc(a2, a2, s2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, this.f)), e3.strokeStyle = c2, e3.stroke();
    });
  }
  set(e2) {
    this.f = Math.round(e2 * 240) / 240, this.update(`${this.f}`);
  }
};
function R(e2, t2, n2, r2, i2) {
  let a2 = t2.ring, o2 = Math.round(t2.icon * 0.55), s2 = Math.round(a2 * 0.1), c2 = new T(e2, { w: a2, h: a2 + o2 }), l2 = c2.add(new T(e2, { abs: { x: 0, y: o2 }, w: a2, h: a2 }));
  l2.add(P(e2, a2, x.gold200)), c2.add(new C(e2, { abs: { x: s2, y: o2 + s2 }, w: a2 - 2 * s2, h: a2 - 2 * s2 }, ``, { r: a2, fill: [[0, `#ffffff`], [1, x.sky100]], drop: [[0, 3, S(0.12)]] }));
  let u2 = c2.add(new L(e2, { abs: { x: 0, y: o2 }, w: a2, h: a2 }, r2, i2)), d2 = c2.add(new T(e2, { abs: { x: 0, y: o2 }, w: a2, h: a2, dir: `col`, align: `center`, justify: `center`, gap: 0 })), ee2 = d2.add(new w(e2, {}, { px: t2.num, weight: 800, color: E.title }, ``)), f2 = d2.add(new w(e2, {}, { px: t2.numSub, weight: 700, color: E.sub }, ``)), p2 = c2.add(new O(e2, t2.icon, n2));
  return p2.lay.abs = { x: Math.round((a2 - t2.icon) / 2), y: 0 }, { box: c2, set(e3, t3, n3, r3) {
    u2.set(e3), ee2.text = t3, f2.text = n3, l2.shown = r3;
  } };
}
function z(s2, _2, b2) {
  let S2 = p.narrow, D2 = S2 ? 340 : 500, k2 = !p.short, L2 = p.narrow && !p.short ? 1.1 : p.narrow ? j() : 1;
  M(s2, _2, (p2, _3, b3) => {
    _3.shown = false;
    let j2 = (e2, t2) => S2 ? ue(b3, t2) : se(b3, e2), M2 = (e2, t2) => Math.round(ce(S2 ? t2 : e2));
    p2.lay.gap = M2(14, 9);
    let z2 = M2(104, 68), B = p2.add(new T(b3, { dir: `row`, align: `center`, gap: M2(14, 10), pad: [0, M2(34, 30), 0, 0] })), _e = B.add(new T(b3, { w: z2, h: z2, shrink: 0 }));
    _e.add(P(b3, z2, x.gold300)), _e.add(new O(b3, z2, `tu-tam-an`)).lay.abs = { x: 0, y: 0 };
    let ve = B.add(new T(b3, { dir: `col`, gap: M2(2, 1), grow: 1, shrink: 1 })), ye = ve.add(new T(b3, { dir: `row`, align: `center`, gap: M2(8, 6) }));
    ye.add(new w(b3, {}, { px: j2(29, 17), weight: 800, color: E.title }, f(`ui.tuTam.title`))), ye.add(new oe(b3, {}, f(`ui.tuTam.title`), [[`moon`, f(`ui.tuTam.helpAway`, { h: r(false) / 36e5, card: n / 36e5 })], [`lotus`, f(`ui.tuTam.helpBoost`, { pct: c * 100, m: u / 6e4, max: o / 36e5 })], f(`ui.tuTam.helpBuy`, { step: i / 6e4, base: 50, inc: 10, n: 10 }), ...k2 ? [f(`ui.tuTam.buySub`, { free: u / 6e4, h: o / 36e5 }), f(`ui.tuTam.priceUp`, { step: 10, base: 50 })] : []], S2 ? 24 : 28)), ve.add(new w(b3, {}, { px: j2(15, 9.5), weight: 500, color: E.sub, wrap: D2 - z2 - M2(80, 50) }, f(`ui.tuTam.sub`)));
    let be = M2(28, 10), V = re(s2, D2, L2) - 28, H = Math.min(M2(220, 152), Math.floor((V - be) / 2)), xe = { ring: Math.min(M2(180, 112), H - 8), icon: M2(62, 42), num: j2(33, 18), numSub: j2(16, 10) }, Se = p2.add(new T(b3, { dir: `row`, justify: `center`, align: `start`, gap: be, dy: -M2(10, 6) })), Ce = () => Se.add(new T(b3, { dir: `col`, align: `center`, gap: M2(8, 5), w: H })), U = Ce(), W = Ce(), we = R(b3, xe, `moon`, `#7cc8ff`, x.blue500), Te = R(b3, xe, `lotus`, x.gold300, x.gold500);
    U.add(we.box), W.add(Te.box);
    let Ee = (e2, t2) => e2.add(new w(b3, {}, { px: j2(21, 12), weight: 800, color: E.title, align: `center`, wrap: H }, t2));
    Ee(U, f(`ui.grind.away`)), Ee(W, f(`ui.tuTam.boost`, { pct: c * 100 }));
    let De = { minW: M2(176, 112), h: M2(42, 34) }, Oe = j2(21, 12), ke = U.add(new N(b3, {}, { variant: k2 ? `line` : `gold`, text: f(`ui.tuTam.awayGo`), dims: De, px: Oe }, () => v(`tuTam`, { act: `away` }))), Ae = k2 ? `gold` : `success`, je = W.add(new N(b3, {}, { variant: Ae, text: f(`ui.tuTam.on`), dims: { minW: M2(144, 96), h: De.h }, px: Oe })), G = { minW: M2(88, 64), h: M2(34, 30) }, K = j2(18, 11), Me = M2(34, 24), Ne = M2(150, 104), q = p2.add(new C(b3, { dir: `row`, align: `center`, gap: M2(10, 6), pad: [M2(6, 5), M2(14, 9)], minH: M2(46, 34) }, ``, k2 ? null : { r: ne.lg, fill: x.sky100 }));
    q.add(new O(b3, Me, t[he].icon));
    let Pe = q.add(new w(b3, { grow: 1, shrink: 1 }, { px: j2(16, 10), weight: 700, color: E.title, wrap: V - Me - Ne - M2(48, 30) }, ``));
    q.add(new N(b3, {}, { variant: `soft`, icon: `treasure-pavilion`, text: f(`ui.win.treasure`), dims: { minW: G.minW, h: G.h }, px: K }, () => {
      A(), me();
    }));
    let J = p2.add(new C(b3, { dir: `row`, align: `center`, gap: M2(12, 6), pad: [M2(6, 5), M2(14, 9)], minH: M2(46, 34) }, ``, k2 ? null : { r: ne.lg, fill: x.sky100 })), Y = J.add(new T(b3, { dir: `col`, gap: 0, grow: 1, shrink: 1 }));
    Y.add(new w(b3, {}, { px: j2(18, 11), weight: 800, color: E.title }, f(`ui.tuTam.buy`, { m: i / 6e4 })));
    let Fe = Y.add(new w(b3, {}, { px: j2(15, 9.5), weight: 600, color: E.sub }, ``)), Ie = J.add(new ae(b3, {}, { amount: 50, cur: `ngoc`, size: S2 ? `sm` : `md`, have: y.wallet.ngoc })), X = k2 ? { minW: M2(88, 64), h: M2(50, 38) } : G, Z = J.add(new ie(b3, {}, { variant: k2 ? `line` : `gold`, text: f(`ui.tuTam.buyBtn`), confirm: f(`ui.tuTam.buyConfirm`, { n: 50 }), dims: X, px: K }, () => v(`tuTam`, { act: `buy` }))), Le = J.add(new N(b3, {}, { variant: k2 ? `line` : `gold`, text: f(k2 ? `ui.tuTam.buyBtn` : `ui.liveops.topup`), dims: X, px: K }, () => {
      A(), g(`topup`, true);
    })), Re = (e2) => {
      let t2 = e2.add(new T(b3, { abs: { x: 0, y: X.h * 0.5 }, w: X.minW, dir: `row`, align: `center`, justify: `center` })).add(new ae(b3, {}, { amount: 50, cur: `ngoc`, size: `sm`, have: y.wallet.ngoc }));
      return e2.label.lay.dy = -X.h * 0.18, t2;
    }, ze = k2 ? Re(Z) : null, Be = k2 ? Re(Le) : null;
    k2 && (Ie.shown = false);
    let Q = p2.add(new T(b3, { dir: `col`, align: `center`, gap: M2(2, 1) }));
    k2 && (Q.shown = false);
    let $ = (e2) => Q.add(new w(b3, {}, { px: j2(15, 9.5), weight: 500, color: E.sub, align: `center`, wrap: V }, e2)), Ve = $(``);
    $(f(`ui.tuTam.priceUp`, { step: 10, base: 50 })), le(p2, () => {
      let t2 = de(), i2 = r(pe(), e[te()]?.afkHours), s3 = F(), c2 = ge(), p3 = n / 36e5, g2 = fe() - h();
      Pe.text = g2 > 0 ? f(`ui.tuTam.cardLeft`, { n: Math.ceil(g2 / 864e5), h: p3 }) : f(`ui.tuTam.cardNote`, { h: p3 }), we.set(i2 ? t2 / i2 : 0, I(t2), f(t2 > 0 ? `ui.tuTam.leftToday` : `ui.tuTam.emptyShort`), false), ke.set({ disabled: t2 <= 0, tip: t2 <= 0 ? f(`ui.grind.awayOut`) : void 0 });
      let _4 = s3 || c2;
      Te.set(_4 / o, I(_4), f(s3 ? `ui.tuTam.onShort` : c2 ? `ui.tuTam.poolShort` : `ui.tuTam.emptyShort`), s3 > 0), je.set(s3 > 0 ? { variant: `default`, text: f(`ui.tuTam.off`), disabled: false, tip: void 0 } : { variant: Ae, text: f(`ui.tuTam.on`), disabled: c2 <= 0, tip: c2 <= 0 ? f(`ui.tuTam.empty`) : void 0 }), je.press(() => v(`tuTam`, { act: s3 > 0 ? `off` : `on` }));
      let b4 = a(h()), x2 = ee(m.tuTam, b4), S3 = Math.max(0, 10 - l(m.tuTam, b4)), C2 = y.walletLoaded && y.wallet.ngoc < x2, w2 = !d(c2, s3) || S3 <= 0;
      Fe.style({ color: S3 ? E.sub : E.down }), Fe.text = S3 ? C2 && !w2 && y.wallet.khoa > 0 ? f(`ui.tuTam.ngocOnly`) : f(`ui.tuTam.buysLeft`, { n: S3, max: 10 }) : f(`ui.tuTam.buysOut`), Ie.set({ amount: x2, have: y.wallet.ngoc }), ze?.set({ amount: x2, have: y.wallet.ngoc }), Be?.set({ amount: x2, have: y.wallet.ngoc }), Z.confirm = f(`ui.tuTam.buyConfirm`, { n: x2 }), Z.shown = !C2 || w2, Le.shown = C2 && !w2, Z.set({ disabled: w2 || !y.walletLoaded }), Ve.text = d(c2, s3) ? f(`ui.tuTam.buySub`, { free: u / 6e4, h: o / 36e5 }) : f(`ui.tuTam.full`, { h: o / 36e5 }), k2 && (Q.shown = !d(c2, s3));
    });
  }, { width: D2, ...L2 !== 1 && { zoom: L2 } });
}
export { z as t };
