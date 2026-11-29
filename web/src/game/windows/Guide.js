// Thiên Kiếp Lục — src/game/windows/Guide.js
import { h as e, m as t } from "../data/traits.js";
import { n } from "../data/artIndex.js";
import { _ as r, v as i } from "../core/i18nTranslator.js";
import { d as a } from "../core/responsiveUiScaler.js";
import { h as o } from "../engine/tex.js";
import "../data/shared.js";
import { At as s, Bt as c, Gt as l, Ht as u, Lt as d, Ut as f, Vt as p, Wt as m, kt as h, qt as g, zt as _ } from "../network/net.js";
import { n as ee } from "../engine/motion.js";
import "../core/assets.js";
import { N as v, P as y, U as b, W as x, a as S, i as C, n as w, r as T, rt as E, z as guideDensity } from "../ui/canvasFlexLayoutNode.js";
import { M as D, _ as te } from "../ui/layout.js";
import { M as ne, S as O } from "../ui/pop.js";
import { t as re } from "../ui/actionGuide.js";
import { l as ie } from "../core/combat.js";
function guideFont(root, size, minimum = 12) {
  return Math.max(se(root, size), i.touch ? minimum * guideDensity() : 0);
}
function guideSafeBounds(width, height, unit, insets = {}) {
  return {
    left: (8 + (insets.left || 0)) * unit,
    right: width - (8 + (insets.right || 0)) * unit,
    top: (8 + (insets.top || 0)) * unit,
    bottom: height - (8 + (insets.bottom || 0)) * unit,
  };
}
function guideViewport(root, width, height) {
  if (!i.touch) return { left: 8, right: width - 8, top: 8, bottom: height - 8 };
  const style = getComputedStyle(document.documentElement), inset = (edge) => parseFloat(style.getPropertyValue(`--safe-${edge}`)) || 0;
  return guideSafeBounds(width, height, guideDensity() / root.k, { left: inset(`left`), right: inset(`right`), top: inset(`top`), bottom: inset(`bottom`) });
}
var ae = (e2, t2) => e2.x < t2.x + t2.w && t2.x < e2.x + e2.w && e2.y < t2.y + t2.h && t2.y < e2.y + e2.h, k = (e2, t2, n2) => Math.min(Math.max(e2, t2), Math.max(t2, n2)), oe = () => i.narrow && !i.short, se = (e2, t2) => (oe() ? t2 * b() / a() : t2 * b() * e2.tz) * y(t2), ce = (e2, t2) => t2 * b() / e2.k / (oe() ? a() : 1) * v(), le = { main: 16.5, sub: 11.2, pill: 9, pillH: 17, pillX: 10, skip: 9.7, pad: [7.6, 15, 8, 19], gap: 1, faceW: 192, figW: 130, lift: 92, out: 0, hand: 66, rip: 15, ring: 2.5, wrap: 160, tail: 15.5, tailW: 20, text: 0 }, ue = { main: 14.2, sub: 8.8, pill: 7.4, pillH: 14.4, pillX: 9.5, skip: 7.9, pad: [5.4, 13.7, 5.8, 11.2], gap: 3, faceW: 0, figW: 116, lift: 0, out: 77, hand: 64, rip: 16, ring: 2.5, wrap: 150, tail: 13, tailW: 9, text: 0 }, A = { main: 26, sub: 15.5, pill: 11.8, pillH: 19, pillX: 18, skip: 16, pad: [14, 33, 19, 0], gap: 7, faceW: 0, figW: 223, lift: 0, out: 0, hand: 90, rip: 22, ring: 3, wrap: 360, tail: 13, tailW: 16, cap: 17, capW: 34.5, capH: 26, capGap: 10, line: 1.5, text: 190 }, de = { ...A, main: 19.5, sub: 11.6, pill: 8.9, pillH: 14, pillX: 13, skip: 12, pad: [10, 25, 14, 0], gap: 5, figW: 167, hand: 68, rip: 16, wrap: 280, tail: 10, tailW: 12, text: 142 }, fe = 540 / 375, pe = 0.6, me = 0.56, he = { ...le, main: 14, skip: 11, hand: 44, ring: 2, pad: [8, 13, 8, 13], wrap: 205, tail: 10, tailW: 13 }, ge = class extends T {
  bg;
  constructor(e2, t2, n2, r2) {
    super(e2, t2), this.bg = this.add(new O(e2, { abs: { x: 0, y: 0 } }, n2, r2));
  }
  arrange(e2, t2, n2, r2) {
    (this.bg.lay.w !== n2 || this.bg.lay.h !== r2) && (this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure()), super.arrange(e2, t2, n2, r2);
  }
};
const mobileCoach = { ...he, main: 16, sub: 12, skip: 14, pill: 12, pillH: 22, gap: 4, wrap: 280, hand: 38 };
function j(a2) {
  let v2 = g(), y2 = !oe(), b2 = i.short ? de : y2 ? A : le, j2 = null, M2 = null, _e = [], N = `above`, P = false, F = `L`, I = { x: 0, y: 0, w: 10, h: 10 }, ve = 12, L = new D(a2, { depth: 151, place: () => [I.x, I.y] }), R = (e2) => ce(L, e2), ye = L.top.add(new O(L, { w: 10, h: 10 }, (e2, t2, n2, r2) => {
    let i2 = R(b2.ring) * t2, a3 = new Path2D();
    P ? a3.arc(n2 / 2, r2 / 2, n2 / 2, 0, Math.PI * 2) : a3.roundRect(0, 0, n2, r2, ve * t2), e2.save(), e2.shadowColor = `rgba(255,190,50,0.95)`, e2.shadowBlur = 14 * t2, e2.fillStyle = P ? `rgba(255,214,96,0.14)` : `rgba(255,222,130,0.26)`, e2.fill(a3), e2.restore(), e2.save(), e2.shadowColor = `rgba(255,186,40,1)`, e2.shadowBlur = 8 * t2, e2.lineWidth = i2, e2.strokeStyle = P && !y2 ? `#ffffff` : `#ffd24a`, e2.stroke(a3), e2.restore(), P && y2 && (e2.lineWidth = i2 * 0.7, e2.strokeStyle = `rgba(255,206,74,0.55)`, e2.stroke(((e3) => {
      let i3 = new Path2D();
      return P ? i3.arc(n2 / 2, r2 / 2, n2 / 2 + e3, 0, Math.PI * 2) : i3.roundRect(-e3, -e3, n2 + 2 * e3, r2 + 2 * e3, ve * t2 + e3), i3;
    })(R(7) * t2)));
  }, 16)), z = new D(a2, { depth: 153, place: () => [0, 0] }), B = z.top.add(new O(z, { abs: { x: 0, y: 0 }, w: 30, h: 30 }, (e2, t2, n2) => {
    for (let [r2, i2] of [[1, 0.3], [0.62, 0.5]]) {
      let a3 = n2 / 2 * r2 - t2;
      e2.beginPath(), e2.arc(n2 / 2, n2 / 2, a3, 0, Math.PI * 2), e2.fillStyle = `rgba(255,224,110,${i2 * 0.35})`, e2.fill(), e2.lineWidth = 1.6 * t2, e2.strokeStyle = `rgba(255,196,50,${i2 + 0.35})`, e2.stroke();
    }
  })), V = z.top.add(new S(z, { abs: { x: 0, y: 0 }, w: 33, h: 64 }).src(`ui:tap-hand`, n(`icon/tap-hand`))), H = 15, U = 20, W = new D(a2, { depth: 152, place: (e2, t2, n2, r2) => {
    let bounds = guideViewport(W, e2, t2), place = (x, y) => [k(x, bounds.left, bounds.right - n2), k(y, bounds.top, bounds.bottom - r2)];
    if (!M2) return N = `above`, place((e2 - n2) / 2, t2 / 2 - r2 - 70);
    if (j2?.cue === `cpPick` && i.short) return N = `below`, place(M2.x + G(12), t2 - r2 - G(11));
    let a3 = P ? I.x + I.w / 2 : M2.x + M2.w / 2, o2 = H - 1, s2 = j2?.cue === `turnIn` && M2.y + M2.h + r2 + o2 + 8 < t2 || j2?.cue !== `cpPick` && M2.y + M2.h / 2 < t2 / 2, c2 = !i.short && (j2?.cue === `skillPick` || j2?.cue === `questSkillPick`), l2 = { x: M2.x + M2.w + o2, y: k(M2.y - R(5), 8, t2 - r2 - 8), w: n2, h: r2 };
    if ((F !== `compact` || c2) && s2 && l2.x + n2 <= bounds.right && !_e.some((e3) => ae(l2, e3))) return N = `right`, place(l2.x, l2.y);
    N = s2 ? `below` : `above`;
    let u2 = k(a3 - n2 * (a3 < e2 / 2 ? 0.17 : 0.83), 8, e2 - n2 - 8), d2 = t2 - te().chatBottom, f2 = F !== `compact` && !y2 && !s2 && M2.y > d2 - R(4) ? Math.max(0, M2.y - o2 - (d2 - R(17))) : 0, p2 = s2 && F !== `T` && F !== `compact` ? Math.max(0, Q.lay.h - X.h) : 0, m2 = j2 ? G({ attrAdd: 28, cpPick: 86, lcRefine: 40, lcFind: 40 }[j2.cue] ?? 0) : 0, h2 = s2 ? M2.y + M2.h + o2 + p2 : M2.y - r2 - o2 - f2 - m2, g2 = u2, _2 = h2;
    for (let e3 = 0; e3 < 4; e3++) {
      let e4 = _e.find((e5) => ae({ x: g2, y: _2, w: n2, h: r2 }, e5));
      if (!e4) break;
      let t3 = e4.x - n2 - (y2 ? R(40) : 8);
      t3 >= 8 && !_e.some((i2) => i2 !== e4 && ae({ x: t3, y: _2, w: n2, h: r2 }, i2)) ? g2 = t3 : _2 = s2 ? e4.y + e4.h + 10 : e4.y - r2 - 10;
    }
    return place(g2, _2);
  } }), G = (e2) => ce(W, e2), K = (e2, minimum) => guideFont(W, e2, minimum), q = W.top.add(new T(W, { dir: `col`, align: `start` })), be = q.add(new T(W, { w: 1, h: 1 })), J = q.add(new T(W, { dir: `row`, align: `end` })), xe = J.add(new T(W, { w: 1, h: 1 })), Y = null, X = J.add(new ge(W, { dir: `row`, align: `center` }, (e2, t2, n2, r2) => {
    let i2 = new Path2D(), a3 = Math.min(r2 / 2, r2 * (F === `O` ? 0.29 : 0.4));
    i2.roundRect(0, 0, n2, r2, a3);
    let o2 = [i2];
    if (Y) {
      let e3 = new Path2D(), n3 = U / 2 * t2, i3 = Y.len * t2, a4 = Y.at * t2, s3 = a4 + Y.lean * t2, c2 = 3 * t2;
      Y.side === `right` ? (e3.moveTo(c2, a4 - n3), e3.quadraticCurveTo(-i3 * 0.35, (a4 - n3 + s3) / 2, -i3, s3), e3.quadraticCurveTo(-i3 * 0.35, (a4 + n3 + s3) / 2, c2, a4 + n3)) : Y.side === `below` ? (e3.moveTo(a4 + n3, c2), e3.quadraticCurveTo((a4 + n3 + s3) / 2, -i3 * 0.35, s3, -i3), e3.quadraticCurveTo((a4 - n3 + s3) / 2, -i3 * 0.35, a4 - n3, c2)) : (e3.moveTo(a4 - n3, r2 - c2), e3.quadraticCurveTo((a4 - n3 + s3) / 2, r2 + i3 * 0.35, s3, r2 + i3), e3.quadraticCurveTo((a4 + n3 + s3) / 2, r2 + i3 * 0.35, a4 + n3, r2 - c2)), e3.closePath(), o2.push(e3);
    }
    if (e2.lineJoin = `round`, y2) {
      e2.save(), e2.strokeStyle = `rgba(34,40,66,0.88)`, e2.lineWidth = 2 * G(1.25) * t2;
      for (let t3 of o2) e2.stroke(t3);
      e2.restore();
    }
    let s2 = e2.createLinearGradient(0, 0, 0, r2);
    y2 ? (s2.addColorStop(0, `#ffffff`), s2.addColorStop(1, `#f7f8fc`)) : (s2.addColorStop(0, `#ffffff`), s2.addColorStop(0.45, `#f7f9fd`), s2.addColorStop(1, `#ebf0fa`)), e2.save(), e2.shadowColor = `rgba(30,40,90,0.22)`, e2.shadowBlur = 10 * t2, e2.shadowOffsetY = 3 * t2, e2.fillStyle = s2;
    for (let t3 of o2) e2.fill(t3);
    e2.restore(), e2.fillStyle = s2;
    for (let t3 of o2) e2.fill(t3);
  }, 24)), Se = J.add(new T(W, { w: 1, h: 1 })), Ce = X.add(new T(W, { w: 1, h: 1 })), we = X.add(new T(W, { dir: `col`, align: `stretch`, shrink: 1 })), Te = X.add(new T(W, { w: 1, h: 1 })), Ee = { r: E.pill, border: [1, `#d2ae58`], fill: [[0, `#fbe68e`], [0.5, `#fed96a`], [1, `#ffc454`]], rim: [1, `rgba(255,252,222,0.95)`], drop: [[1, 1.5, `rgba(150,100,30,0.22)`]] }, De = we.add(new T(W, { dir: `row`, align: `center` })), Oe = De.add(new C(W, { dir: `row`, align: `center`, justify: `center` }, `guide-step`, Ee)), ke = Oe.add(new w(W, {}, { px: 10, weight: 800, color: `#2a1500` }, ``)), Ae = we.add(new T(W, { dir: `row`, align: `center` })), je = Ae.add(new ne(W, { shrink: 1 }, { px: 10, weight: 800, color: `#0a1648` }, 1.18, 2, ``)), Me = { ...x.white, r: 6 }, Ne = [0, 1, 2, 3].map(() => {
    let e2 = Ae.add(new C(W, { dir: `row`, align: `center`, justify: `center` }, `guide-cap`, Me)), t2 = e2.add(new w(W, {}, { px: 10, weight: 800, color: `#0a1648` }, ``));
    return e2.shown = false, { p: e2, l: t2 };
  }), Pe = we.add(new ne(W, { shrink: 1 }, { px: 10, weight: 700, color: y2 ? `#5a5c63` : `#3e4a63` }, 1.2, 2, ``)), Fe = we.add(new T(W, { dir: `row`, align: `center`, justify: `end` })), Ie = Fe.add(new O(W, { grow: 1, h: 2 }, (e2, t2, n2, r2) => {
    e2.fillStyle = `#e9ecf0`, e2.fillRect(0, 0, n2, r2);
  }));
  Ie.shown = y2;
  let Le = Fe.add(new T(W, { dir: `row`, align: `center` })), Re = Le.add(new w(W, {}, { px: 10, weight: 700, color: y2 ? `#606266` : `#3e4a63` }, ``));
  Le.tapFloor = !i.touch, Le.tapMin = i.touch ? 44 : 26, Le.onTap(() => {
    j2?.hint ? c(e(j2.hint), `skip`) : j2 || f($);
  });
  let Z = null, Q = q.add(new O(W, { abs: { x: 0, y: 0 }, w: 10, h: 10 }, (e2, t2, n2, r2) => {
    if (!Z) return;
    let i2 = F === `T` ? me : pe, a3 = F === `R` || F === `O`;
    if (e2.save(), a3 && (e2.translate(n2, 0), e2.scale(-1, 1)), e2.imageSmoothingQuality = `high`, e2.drawImage(Z, 0, 0, Z.width, Z.height * i2, 0, 0, n2, r2), e2.restore(), F === `O`) {
      let n3 = (Q.lay.w * 0.92 - G(b2.out)) * t2 * 1.3, i3 = e2.createLinearGradient(0, 0, n3, 0);
      i3.addColorStop(0, `rgba(0,0,0,1)`), i3.addColorStop(1, `rgba(0,0,0,0)`), e2.globalCompositeOperation = `destination-out`, e2.fillStyle = i3, e2.fillRect(0, r2 * 0.66, n3, r2 * 0.34), e2.globalCompositeOperation = `source-over`;
    }
    let o2 = F === `T` ? 0.3 : 0.08, s2 = e2.createLinearGradient(0, r2 * (1 - o2), 0, r2);
    s2.addColorStop(0, `rgba(0,0,0,0)`), s2.addColorStop(1, `rgba(0,0,0,1)`), e2.globalCompositeOperation = `destination-out`, e2.fillStyle = s2, e2.fillRect(0, 0, n2, r2), e2.globalCompositeOperation = `source-over`;
  }));
  o(n(`npc/danLoTien.big`), (e2) => {
    Q.c.active && (Z = e2, Q.update(`guide|${F}`), W.dirty());
  });
  let ze = ``, Be = () => {
    let e2 = `${F}|${b2.main}|${b2.wrap}|${W.k}`;
    if (e2 === ze) return;
    ze = e2;
    let [t2, n2, r2, i2] = b2.pad, a3 = G(b2.figW), o2 = a3 * fe * (F === `T` ? me : pe), s2 = a3 * 0.4, c2 = G(b2.text) - s2;
    xe.lay.w = F === `L` ? s2 : 1, Se.lay.w = F === `R` ? s2 : F === `O` ? G(b2.out) : 1, Ce.lay.w = F === `L` ? c2 : 1, Te.lay.w = F === `R` ? c2 + G(24) : 1, xe.shown = F === `L`, Se.shown = F === `R` || F === `O`, Ce.shown = F === `L`, Te.shown = F === `R`, X.lay.pad = [G(t2), F === `R` ? 0 : G(n2), G(r2), F === `L` ? 0 : G(F === `R` ? n2 : i2)], X.lay.minW = F === `T` ? G(b2.faceW) : void 0, be.lay.h = F === `T` ? G(b2.lift) : 1, be.shown = F === `T`, Q.shown = F !== `compact`, Q.lay.w = a3, Q.lay.h = o2, Q.lay.abs = F === `L` ? { x: 0, b: 0 } : F === `T` ? { r: 0, y: 0 } : { r: F === `O` ? -a3 * 0.08 : 0, b: 0 }, Q.update(`${Z ? `guide` : ``}|${F}`), we.lay.gap = G(b2.gap), Oe.lay.h = G(b2.pillH), Oe.lay.pad = [0, G(b2.pillX)], ke.style({ px: K(b2.pill) }), je.style({ px: K(b2.main, 14) }), Pe.style({ px: K(b2.sub) }), Re.style({ px: K(b2.skip) }), Ae.lay.gap = y2 ? G(A.capGap) : 0;
    for (let { p: e3, l: t3 } of Ne) e3.lay.h = G(A.capH), e3.lay.minW = G(A.capH), t3.style({ px: K(A.cap) });
    Ie.lay.h = G(A.line), Fe.lay.gap = G(10);
    if (i.touch) {
      const unit = guideDensity() / W.k;
      Le.lay.minW = Le.lay.minH = 44 * unit, Le.lay.justify = `center`, Le.lay.pad = [0, 8 * unit];
      Oe.lay.h = Math.max(Oe.lay.h, 24 * unit);
    }
    let l2 = R(b2.hand);
    V.lay.w = l2 * 65 / 128, V.lay.h = l2, B.lay.w = B.lay.h = R(b2.rip) * 2, U = G(b2.tailW), H = G(b2.tail), X.bg.out = H * 3 + 16, W.dirty(), z.dirty();
  }, Ve = (e2) => {
    let t2 = a2.game.canvas.getBoundingClientRect(), n2 = t2.width / a2.scale.width * W.k;
    return { x: (e2.left - t2.left) / n2, y: (e2.top - t2.top) / n2, w: e2.width / n2, h: e2.height / n2 };
  }, He = ``, $ = null, Ue = 0, We = 0, Ge = ``, Ke = () => {
    let e2 = re(), n2 = e2 ? null : m(), o2 = e2?.target ?? n2?.target;
    if (W.shown = !!(e2 || n2), o2 || (L.shown = z.shown = false), !W.shown) {
      j2 = null, $ = null, He = ``;
      return;
    }
    let c2 = a2.scale.width / W.k, f2 = a2.scale.height / W.k, g2 = o2 ? Ve(o2) : null, _2 = !!g2 && g2.y + g2.h / 2 >= f2 / 2, ee2 = n2 ? h(n2.step, !y2 && _2 ? [`move`] : []).map(Ve) : [], v3 = n2 ? s(n2.step) : [], x2 = e2?.title ?? (n2 ? r(d(n2.step), p(n2.step)) : ``), S2 = n2 && l(n2.step), C2 = n2 && S2 ? r(S2, p(n2.step)) : ``, w2 = `${e2?.cue ?? n2?.step}|${n2?.n}|${[g2, ...ee2].map((e3) => e3 ? [e3.x, e3.y, e3.w, e3.h].map(Math.round).join(`,`) : `-`).join(`;`)}|${c2}|${v3.join(``)}|${x2}|${C2}`;
    if (w2 === He) return;
    if (He = w2, M2 = g2, _e = ee2, (e2?.cue !== j2?.cue || (n2?.step ?? null) !== $) && (Ue = performance.now(), e2?.hint && u(e2.hint), n2 && u(n2.step)), j2 = e2, $ = n2?.step ?? null, F = e2 || i.touch && i.short ? `compact` : g2 ? y2 ? g2.x + g2.w / 2 > c2 / 2 ? `L` : `R` : _2 ? `T` : `O` : `L`, b2 = i.touch && F === `compact` ? mobileCoach : e2 ? he : i.short ? de : y2 ? A : F === `O` ? ue : le, Be(), L.shown = z.shown = !!g2, g2) {
      P = e2 ? e2.round : n2.step === `fight` ? !y2 : n2.step !== `quest` && n2.step !== `main`;
      let t2 = R(P ? 3 : 1.5);
      if (P) {
        let e3 = Math.min(g2.w, g2.h);
        I = { x: g2.x + (g2.w - e3) / 2 - t2, y: g2.y + (g2.h > g2.w ? 0 : (g2.h - e3) / 2) - t2, w: e3 + 2 * t2, h: e3 + 2 * t2 };
      } else I = { x: g2.x - t2, y: g2.y - t2, w: g2.w + 2 * t2, h: g2.h + 2 * t2 };
      ve = Math.min(I.h / 2, R(n2?.step === `fight` ? 10 : 12) + t2), ye.lay.w = I.w, ye.lay.h = I.h, ye.update(`${P}|${y2}|${Math.round(ve)}`), L.dirty(), z.dirty();
    }
    De.shown = !!n2?.n, ke.text = n2?.n ? r(`ui.guide.step`, { n: n2.n, total: t.length }) : ``, je.text = x2, Pe.text = C2, Pe.shown = !!C2, Fe.shown = !e2 || !!e2.hint, Ne.forEach((e3, t2) => {
      e3.p.shown = t2 < v3.length, e3.l.text = v3[t2] ?? ``, e3.p.lay.w = v3.length > 1 ? G(A.capH) + G(2) : G(A.capW);
    });
    let T2 = Math.min(G(b2.wrap), c2 - (e2 ? G(32) : y2 ? G(A.text) + G(80) : G(120)));
    if (i.touch) {
      const bounds = guideViewport(W, c2, f2), pad = X.lay.pad;
      T2 = Math.max(44 * guideDensity() / W.k, Math.min(G(b2.wrap), bounds.right - bounds.left - pad[1] - pad[3] - (xe.shown ? xe.lay.w : 0) - (Se.shown ? Se.lay.w : 0) - (Ce.shown ? Ce.lay.w : 0) - (Te.shown ? Te.lay.w : 0)));
    }
    ie(je, T2 - (v3.length ? v3.length * (G(A.capW) + G(4)) : 0)), Pe.setWrap(T2), Re.text = `${r(`ui.guide.skip`)} ›`, W.dirty();
  }, qe = [`decor`];
  return [{ root: L, hideIn: qe, destroy: () => L.destroy() }, { root: z, hideIn: qe, destroy: () => z.destroy() }, { root: W, hideIn: qe, tick: () => {
    let e2 = performance.now();
    if (e2 - We > 250 && (We = e2, Ke()), !W.shown) return;
    let t2 = ($ && M2 && L.shown ? _($) : null)?.();
    if (t2 && M2) {
      let e3 = Ve(t2), n3 = e3.x - M2.x, r3 = e3.y - M2.y;
      Math.abs(n3) + Math.abs(r3) > 0.5 && (M2 = { ...M2, x: e3.x, y: e3.y }, I = { ...I, x: I.x + n3, y: I.y + r3 }, L.dirty());
    }
    let n2 = W.k, r2 = W.top.x + q.x + J.x + X.x, o2 = W.top.y + q.y + J.y + X.y, s2 = M2 ? N === `right` ? M2.y + M2.h / 2 - o2 : M2.x + M2.w / 2 - r2 : X.w / 2, c2 = Math.min(X.h / 2, X.h * (F === `O` ? 0.29 : 0.4)), l2 = N === `right` ? X.h : X.w, u2 = N === `right` ? c2 * 0.5 + U / 2 : c2 * 0.7 + U / 2, d2 = N === `right` ? s2 : s2 + (s2 < X.w / 2 ? 1 : -1) * U * 1.15, f2 = Math.round(k(d2, u2, l2 - u2)), p2 = M2 ? N === `right` ? r2 - (I.x + I.w) : N === `above` ? I.y - (o2 + X.h) : o2 - (I.y + I.h) : 0, m2 = Math.round(M2 && s2 > 0 && s2 < l2 ? k(p2 + 1, H, H * (j2 ? 1.5 : 4)) : H), h2 = Math.round(k((s2 - f2) * 0.55, -H, H));
    Y = j2 && p2 > H * 2 ? null : { side: N, at: f2, lean: h2, len: m2 };
    let g2 = Y ? `${N}|${f2}|${h2}|${m2}|${Math.round(U)}|${F}` : `no-tail`;
    g2 !== Ge && (Ge = g2, X.bg.update(g2));
    let v3 = (e2 - Ue) / 700, b3 = v3 < 8 && !ee(), x2 = Math.floor(v3), S2 = (1 - Math.cos(Math.PI * (v3 - x2))) / 2, C2 = b3 ? -4 * (x2 % 2 ? 1 - S2 : S2) : 0;
    if (q.c.y = Math.round((q.y + (N === `above` ? C2 : N === `below` ? -C2 : 0)) * n2), q.c.x = Math.round((q.x + (N === `right` ? C2 : 0)) * n2), ye.c.setAlpha(b3 ? 0.8 + 0.2 * Math.sin(e2 / 420) : 1), z.shown && M2) {
      let e3 = a2.scale.width / n2, t3 = a2.scale.height / n2, r3 = M2.y + M2.h / 2 < t3 / 2, o3 = M2.x + M2.w / 2 > e3 / 2, s3 = I.x + I.w / 2, c3 = I.y + I.h / 2, l3 = I.w / 2, u3 = !y2 && P && r3 && N === `below`, d3 = j2?.cue === `cpPick` && i.short, f3 = j2?.cue === `tpSave`, p3 = !!j2 && N === `below`, m3 = d3 ? -90 : f3 ? -42 : p3 ? 180 : u3 ? -90 : r3 ? 40 * (o3 ? 1 : -1) : (y2 ? 100 : 70) * (o3 ? 1 : -1), [h3, g3] = d3 ? [M2.x + M2.w * 0.9, c3] : f3 ? [s3, c3] : p3 ? [s3, M2.y + M2.h * 0.18] : u3 ? [s3 + l3 * 0.5, c3] : !r3 && P ? [s3 + l3 * (o3 ? -0.55 : 0.55), c3 + l3 * (y2 ? 0.1 : -0.05)] : P ? [s3 + l3 * (o3 ? -0.3 : 0.3), c3 + l3 * 0.3] : [M2.x + M2.w * (o3 ? 0.2 : 0.8), M2.y + M2.h * 0.75], _2 = m3 * Math.PI / 180, ee2 = Math.sin(_2), x3 = -Math.cos(_2), S3 = V.lay.h * 0.47, C3 = b3 ? Math.abs(Math.sin(Math.PI * v3)) * R(5) : 0, w2 = h3 - ee2 * (S3 + C3), T2 = g3 - x3 * (S3 + C3);
      V.c.setPosition(Math.round((w2 - V.lay.w / 2) * n2), Math.round((T2 - V.lay.h / 2) * n2)), V.img.setAngle(m3);
      let E2 = b3 ? 0.55 + v3 % 1 * 0.45 : 1, D2 = B.lay.w / 2;
      B.c.setPosition(Math.round((h3 - D2 * E2) * n2), Math.round((g3 - D2 * E2) * n2)), B.c.setScale(E2).setAlpha(b3 ? 1.15 - E2 * 0.5 : 0.9);
    }
  }, destroy: () => {
    v2(), W.destroy();
  } }];
}
var M = { id: `guide`, layer: `top`, make: j };
export { M as block, j as guide };
