// Thiên Kiếp Lục — src/game/windows/QuizCard.js
import { U as e, V as t, rt as n, tt as r } from "../core/client.js";
import { h as i } from "../core/toastNoticeStore.js";
import { er as a } from "../data/tongVan.js";
import { _ as o, d as s, p as c, v as l } from "../core/i18nTranslator.js";
import { u } from "../core/gameSessionStore.js";
import "../data/shared.js";
import { a as d } from "../core/indexClient.js";
import { C as f, E as p, o as m } from "../network/net.js";
import { Q as h, dt as g, i as _, n as v, r as y, rt as b, tt as x, ut as S } from "../ui/canvasFlexLayoutNode.js";
import { r as C } from "../ui/parts.js";
import { I as ee, M as te, _ as w } from "../ui/layout.js";
import { M as T, n as ne } from "../ui/pop.js";
import { P as re } from "../ui/canvasButtonsAndInputs.js";
import { J as ie, Q as ae, dt as E, nt as D } from "../ui/window.js";
import { t as oe } from "../core/ornament.js";
import { t as O } from "../core/rankBadge.js";
var k = [`A`, `B`, `C`, `D`], A = (e2) => !!e2 && e2.answer !== void 0, se = (e2, t2 = d.now) => !!e2 && p() && f.quizHidden !== e2.idx && (!A(e2) || t2 < e2.endsAt + 9e3), j = (e2, t2 = d.now) => Math.ceil(Math.max(0, e2.endsAt - t2) / 1e3), ce = (e2) => Math.max(0, Math.min(1, (e2.endsAt - u()) / a)), M = n({ q: null, i: -1 }), N = (e2) => e2.picked ?? (t(M).q === e2 && t(M).i >= 0 ? t(M).i : void 0);
function le(e2, t2) {
  A(e2) || N(e2) !== void 0 || (r(M, { q: e2, i: t2 }), m(`quizAnswer`, { i: e2.idx, pick: t2 }));
}
var ue = (e2) => {
  let t2 = N(e2);
  return t2 === void 0 ? o(`ui.quiz.none`) : t2 === e2.answer ? o(`ui.quiz.right`) : o(`ui.quiz.wrong`);
}, de = (e2) => {
  f.quizHidden = e2.idx;
}, P = { base: { r: b.xl, fill: [[0, `#ffffff`], [0.45, `#fbfdff`], [1, `#dde9fc`]], border: [2, `#8fbde0`], inset: [[1, `#ffffff`]], drop: [[2.5, 0, `#a8caec`], [3, 4, g(0.12)]] }, hi: { r: b.xl, fill: [[0, `#ffffff`], [0.45, `#f6fbff`], [1, `#d2e5fb`]], border: [2, `#6fa6d6`], inset: [[1, `#ffffff`]], drop: [[2.5, 0, `#94bde6`], [3, 4, g(0.14)]] }, mine: { r: b.xl, fill: [[0, h.gold100], [1, h.gold200]], border: [1.5, h.gold400], drop: [[2, 3, S(h.gold600, 0.4)]] }, right: { r: b.xl, fill: [[0, `#effff6`], [1, h.jade200]], border: [1.5, h.jade400], drop: [[2, 3, S(h.jade600, 0.4)]] }, wrong: { r: b.xl, fill: [[0, `#fff1f1`], [1, h.rose200]], border: [1.5, `#f08a8a`], drop: [[2, 3, S(h.rose600, 0.35)]] } }, F = { gold: { r: b.pill, fill: [[0, `#fff1a8`], [0.5, `#f4c13c`], [1, `#d99a1c`]], border: [1.5, `#a8700a`], inset: [[1.5, `rgba(255,255,255,0.55)`]], drop: [[1, 2, g(0.2)]] }, right: { r: b.pill, fill: [[0, h.jade300], [1, h.jade500]], border: [2, `#ffffff`], drop: [[1, 2, g(0.2)]] }, wrong: { r: b.pill, fill: [[0, `#f08a8a`], [1, h.rose500]], border: [2, `#ffffff`], drop: [[1, 2, g(0.2)]] } }, fe = class extends y {
  track;
  fill;
  cap;
  size = ``;
  f = 1;
  constructor(e2, t2) {
    super(e2, t2), this.track = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.fill = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.cap = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add([this.track, this.fill, this.cap]);
  }
  intrinsic() {
    return [this.lay.w ?? 40, this.lay.h ?? 5];
  }
  bake(e2, t2) {
    let n2 = this.scene.textures, r2 = t2 / 2, i2 = (n3) => {
      n3.beginPath(), n3.roundRect(0, 0, e2, t2, r2);
    }, a2 = `ui:qz-track2@${e2}x${t2}`, o2 = `ui:qz-fill2@${e2}x${t2}`, s2 = `ui:qz-cap2@${t2}`;
    if (!n2.exists(a2)) {
      let o3 = n2.createCanvas(a2, e2, t2).context, s3 = o3.createLinearGradient(0, 0, 0, t2);
      s3.addColorStop(0, h.sky300), s3.addColorStop(1, h.sky200), i2(o3), o3.fillStyle = s3, o3.fill(), o3.save(), i2(o3), o3.clip(), o3.shadowColor = g(0.28), o3.shadowBlur = 3 * this.k, o3.shadowOffsetY = 1 * this.k, o3.beginPath(), o3.rect(-e2, -t2 * 4, e2 * 3, t2 * 9), o3.roundRect(0, 0, e2, t2, r2), o3.fillStyle = `#000`, o3.fill(`evenodd`), o3.restore(), n2.get(a2).refresh();
    }
    if (!n2.exists(o2)) {
      let r3 = n2.createCanvas(o2, e2, t2).context, i3 = r3.createLinearGradient(0, 0, e2, 0);
      i3.addColorStop(0, `#45d16b`), i3.addColorStop(1, `#ffcf3a`), r3.fillStyle = i3, r3.fillRect(0, 0, e2, t2), n2.get(o2).refresh();
    }
    if (!n2.exists(s2)) {
      let e3 = n2.createCanvas(s2, Math.max(1, Math.ceil(r2)), t2).context;
      e3.beginPath(), e3.roundRect(0, 0, r2 * 2, t2, r2), e3.fillStyle = `#ffffff`, e3.fill(), n2.get(s2).refresh();
    }
    this.track.setTexture(a2).setVisible(true), this.fill.setTexture(o2), this.cap.setTexture(s2);
  }
  set value(e2) {
    e2 = Math.max(0, Math.min(1, e2)), e2 !== this.f && (this.f = e2, this.sync());
  }
  sync() {
    if (!this.size) return;
    let e2 = this.track.width, t2 = this.track.height, n2 = this.cap.width, r2 = Math.round(e2 * this.f), i2 = e2 - r2;
    this.fill.setVisible(r2 > n2), r2 > n2 && this.fill.setCrop(i2 + n2, 0, r2 - n2, t2).setX(-i2);
    let a2 = e2 > 1 ? i2 / (e2 - 1) : 0, o2 = (e3) => Math.round((4575595 >> e3 & 255) * (1 - a2) + (16764730 >> e3 & 255) * a2);
    this.cap.setVisible(r2 > 0).setTint(o2(16) << 16 | o2(8) << 8 | o2(0)).setCrop(0, 0, Math.min(n2, r2), t2);
  }
  paint() {
    if (super.paint(), !(this.k > 0)) return;
    let e2 = Math.max(2, Math.round(this.w * this.k)), t2 = Math.max(2, Math.round(this.h * this.k)), n2 = `${e2}x${t2}`;
    n2 !== this.size && (this.size = n2, this.bake(e2, t2)), this.sync();
  }
}, I = /* @__PURE__ */ new WeakMap();
function L(e2, t2) {
  let n2 = `${e2.t.style.wordWrapWidth}|${t2}`;
  if (I.get(e2) === n2) return;
  I.set(e2, n2), e2.t.style.syncFont(e2.t.canvas, e2.t.context);
  let r2 = e2.t.getWrappedText(t2).map((e3) => e3.trim()).filter(Boolean), i2 = r2[r2.length - 1] ?? ``, a2 = r2[r2.length - 2] ?? ``;
  if (r2.length < 2 || i2.includes(` `) || !a2.includes(` `)) {
    e2.text = t2;
    return;
  }
  let o2 = a2.lastIndexOf(` `);
  e2.text = [...r2.slice(0, -2), a2.slice(0, o2), `${a2.slice(o2 + 1)} ${i2}`].join(`
`);
}
var pe = class extends y {
  face;
  mark;
  markI;
  txt;
  look = `base`;
  hover = false;
  enabled = true;
  constructor(e2, t2, n2) {
    let r2 = l.narrow, i2 = (t3) => D(t3, e2), a2 = r2 ? 26 : i2(42);
    super(e2, { dir: `row`, align: `center`, gap: r2 ? 8 : i2(12), pad: r2 ? [6, 8] : [i2(8), i2(14)], minH: r2 ? 44 : i2(60) }), this.face = this.add(new _(e2, { abs: { x: 0, y: 0 } }, `qz-ch3-base`, P.base)), this.add(new _(e2, { w: a2, h: a2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `qz-coin-gold`, F.gold)).add(new v(e2, {}, { px: e2.fs(`md`), weight: 900, color: h.navy900 }, k[t2] ?? ``)), this.txt = this.add(new T(e2, { grow: 1, shrink: 1 }, { px: e2.fs(`md`), weight: 800, color: h.navy900 }, 1.3));
    let o2 = r2 ? 22 : i2(34);
    this.mark = this.add(new _(e2, { w: o2, h: o2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `qz-coin-right`, F.right)), this.markI = this.mark.add(new C(e2, Math.round(o2 * 0.62), `check-mark`, `#ffffff`, true)), this.mark.shown = false, this.onTap(() => {
      this.enabled && n2();
    }), l.touch || (this.c.on(`pointerover`, () => {
      this.hover = true, this.restyle();
    }), this.c.on(`pointerout`, () => {
      this.hover = false, this.restyle();
    }));
  }
  set(e2, t2) {
    (e2 !== this.look || t2 !== this.enabled) && (this.look = e2, this.enabled = t2, this.sound = t2, this.restyle());
  }
  restyle() {
    let e2 = this.look === `base` && this.hover && this.enabled ? `hi` : this.look;
    this.face.setSkin(`qz-ch3-${e2}`, P[e2]);
    let t2 = this.look === `right` || this.look === `wrong`;
    this.mark.shown = t2, t2 && (this.mark.setSkin(`qz-coin-${this.look}`, F[this.look]), this.markI.name(this.look === `right` ? `check-mark` : `cross-mark`, `#ffffff`)), this.root.dirty();
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure(), super.arrange(e2, t2, n2, r2);
  }
}, me = class extends y {
  constructor(e2, t2, n2) {
    let r2 = l.narrow;
    super(e2, { dir: `row`, align: `center`, gap: r2 ? 8 : 10, pad: [3, 2] });
    let i2 = e2.fs(`sm`);
    this.add(new O(e2, { shrink: 0 }, r2 ? 26 : 32, t2 + 1));
    let a2 = this.add(new y(e2, { dir: `col`, align: `start`, grow: 1, shrink: 1 }));
    a2.add(new T(e2, { shrink: 1 }, { px: i2, weight: 800, color: x.title }, 1.3, 0, n2.name)), a2.add(new T(e2, { shrink: 1 }, { px: e2.fs(`xs`), weight: 600, color: x.sub }, 1.3, 0, `‹${n2.guild}›`)), this.add(new T(e2, { shrink: 0 }, { px: i2, weight: 800, color: x.title }, 1.3, 0, o(`ui.quiz.boardRow`, { n: n2.correct, s: s(Math.round(n2.ms / 100) / 10) })));
  }
};
function R(t2) {
  let n2 = l.narrow, r2 = n2 && !l.short, a2 = new te(t2, { depth: 40, place: (e2, t3, i2, a3) => [(e2 - i2) / 2, r2 ? Math.max(w().edgeTop, t3 - w().dockClear - 8 - a3) : t3 / 2 - a3 * (n2 ? 0.5 : 0.6)], lay: {} }), s2 = (e2) => D(e2, a2), u2 = a2.top.add(new _(a2, { dir: `col`, align: `stretch`, pad: n2 ? [12, 12, 12, 12] : [s2(20), s2(24), s2(20), s2(24)] }, `qz-card-gold`, oe(22)));
  u2.onTap(() => {
  }), u2.cloudIf = () => false, u2.sound = false, a2.shown = false;
  let p2 = u2.add(new y(a2, { dir: `row`, align: `center`, gap: n2 ? 6 : s2(12) }));
  p2.add(new ie(a2, {}, { size: n2 ? 40 : 48, icon: `open-book` }));
  let m2 = p2.add(new T(a2, { shrink: 1 }, { px: a2.fs(l.short ? `x2` : `xl`), weight: 800, color: x.title }, 1.2)), S2 = p2.add(new _(a2, { dir: `row`, align: `center`, pad: n2 ? [2, 9] : [s2(4), s2(16)], shrink: 0 }, `qz-step`, { r: b.pill, fill: h.navy800, drop: [[1, 2, g(0.2)]] })), O2 = S2.add(new v(a2, {}, { px: a2.fs(`sm`), weight: 800, color: `#ffffff` }));
  p2.add(new y(a2, { grow: 1 }));
  let k2 = p2.add(new _(a2, { dir: `row`, align: `center`, gap: 4, pad: n2 ? [2, 9, 2, 5] : [s2(5), s2(16), s2(5), s2(10)], shrink: 0 }, `qz-score`, { r: b.pill, fill: [[0, `#f2fff7`], [1, h.jade100]], border: [1.5, h.jade400], drop: [[1, 2, g(0.12)]] }));
  k2.add(new C(a2, n2 ? 16 : 18, `check-mark`, h.jade500, true));
  let M2 = k2.add(new v(a2, {}, { px: a2.fs(`sm`), weight: 800, color: h.navy900 }));
  p2.add(new ne(a2, { shrink: 0 }, () => {
    q && de(q);
  }));
  let P2 = u2.add(new y(a2, { dir: `row`, align: `center`, gap: n2 ? 8 : s2(14), pad: [n2 ? 8 : s2(12), 0, 0, 0] })), F2 = P2.add(new fe(a2, { h: n2 ? 10 : s2(22), grow: 1 })), I2 = E(a2, `live`);
  P2.add(I2.seal);
  let R2 = u2.add(new y(a2, { dir: `col`, align: `center`, pad: [n2 ? 8 : s2(16), 2, 0, 2] })).add(new T(a2, {}, { px: a2.fs(`lg`), weight: 800, color: x.title, align: `center` }, 1.3)), z2 = u2.add(new y(a2, { dir: `col`, align: `stretch`, gap: n2 ? 8 : s2(15), pad: [n2 ? 10 : s2(16), 0, 0, 0] })), B = [], V = u2.add(new y(a2, { dir: `col`, align: `center`, gap: 8, pad: [10, 2, 0, 2] })), H = V.add(new T(a2, {}, { px: a2.fs(`xs`), weight: 700, color: x.sub, align: `center` }, 1.45)), U = V.add(new _(a2, { dir: `row`, align: `center`, justify: `center`, pad: n2 ? [4, 16] : [6, 24] }, `qz-res-wrong`, { r: b.pill, fill: `#fde4e1` })), W = U.add(new T(a2, {}, { px: a2.fs(`md`), weight: 800, color: h.rose700, align: `center` }, 1.35)), G = u2.add(new y(a2, { dir: `col`, align: `stretch`, gap: 4, pad: [10, 0, 0, 0] }));
  ae(G, o(`ui.daoHoa.board`));
  let K = G.add(new y(a2, { dir: `col`, align: `stretch`, gap: 2, pad: [0, 2] })), q = null, J = 0, Y = 0;
  function X() {
    let e2 = Math.min(n2 ? 460 : s2(665), t2.scale.width / a2.k - 24);
    if (e2 === Y) return;
    Y = e2, u2.lay.w = e2;
    let r3 = e2 - (n2 ? 24 : s2(48)), i2 = n2 ? 8 : s2(15), o2 = n2 ? 80 : s2(128);
    J = (r3 - i2) / 2, R2.setWrap(r3 - 4), H.setWrap(r3 - 4), H.t.setAlign(`center`), W.setWrap(r3 - 48), W.t.setAlign(`center`);
    for (let e3 of B) e3.lay.w = J, e3.txt.setWrap(J - o2);
    a2.dirty();
  }
  function he(e2) {
    z2.clear(), B = [];
    let t3 = null;
    for (let r3 = 0; r3 < e2; r3++) {
      let e3 = new pe(a2, r3, () => {
        q && le(q, r3);
      });
      e3.lay.w = J, e3.txt.setWrap(J - (n2 ? 80 : s2(128))), r3 % 2 == 0 && (t3 = z2.add(new y(a2, { dir: `row`, align: `stretch`, gap: n2 ? 8 : s2(15) }))), t3.add(e3), B.push(e3);
    }
  }
  let Z = false, Q = ``, $ = false, ge = [ee(() => {
    let t3 = f.quiz, n3 = d.now, r3 = se(t3, n3), s3 = t3 ? N(t3) : void 0;
    e(() => {
      if (a2.shown = r3, r3 && !Z && ($ = true), Z = r3, !r3 || !t3) {
        q = null;
        return;
      }
      q = t3, X();
      let e2 = A(t3), l2 = o(`ui.quiz.title`, { i: t3.idx + 1, of: t3.of }), u3 = l2.indexOf(` · `);
      if (m2.text = u3 > 0 ? l2.slice(0, u3) : l2, O2.text = u3 > 0 ? l2.slice(u3 + 3) : ``, S2.shown = u3 > 0, M2.text = o(`ui.quiz.score`, { n: t3.correct }), P2.shown = !e2, L(R2, i({ text: t3.text, i18n: t3.i18n })), B.length !== t3.refs.length && he(t3.refs.length), t3.refs.forEach((n4, r4) => {
        let i2 = B[r4];
        L(i2.txt, c(n4));
        let a3 = e2 && t3.answer === r4 ? `right` : e2 && s3 === r4 ? `wrong` : s3 === r4 ? `mine` : `base`;
        i2.set(a3, !e2 && s3 === void 0);
      }), U.shown = e2, H.shown = !e2, e2) {
        let e3 = s3 !== void 0 && s3 === t3.answer, n4 = s3 === void 0;
        U.setSkin(e3 ? `qz-res-right` : n4 ? `qz-res-none` : `qz-res-wrong`, { r: b.pill, fill: e3 ? h.jade100 : n4 ? h.sky150 : `#fde4e1` }), W.style({ color: e3 ? h.jade700 : n4 ? h.ink700 : h.rose700 }), L(W, ue(t3));
      } else {
        let e3 = o(`ui.quiz.left`, { n: j(t3, n3) }), r4 = e3.indexOf(` · `);
        L(H, s3 === void 0 ? r4 > 0 ? e3.slice(r4 + 3) : e3 : o(`ui.quiz.picked`));
      }
      I2.text.text = o(`ui.span.seconds`, { n: j(t3, n3) });
      let d2 = e2 ? (t3.board ?? []).slice(0, 5) : [], f2 = d2.map((e3) => `${e3.name}|${e3.guild}|${e3.correct}|${e3.ms}`).join(`;`);
      f2 !== Q && (Q = f2, K.clear(), d2.forEach((e3, t4) => K.add(new me(a2, t4, e3)))), G.shown = d2.length > 0;
    });
  })];
  return { root: a2, tick: () => {
    q && (X(), A(q) || (F2.value = ce(q)), $ && u2.w > 0 && ($ = false, re(a2.top, 250, 0.85)));
  }, destroy: () => {
    for (let e2 of ge) e2();
    a2.destroy();
  } };
}
var z = { id: `quiz`, make: R };
export { z as block, R as quizCard };
