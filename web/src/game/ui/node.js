// Thiên Kiếp Lục — src/game/ui/node.js
import { r as e } from "../core/rolldownRuntime.js";
import { C as t, g as n } from "../network/track.v2.js";
import { n as r, o as i } from "../data/artIndex.v2.js";
import { v as a } from "../core/t.js";
import { o, p as s, t as c } from "../core/uiScale.js";
import { c as l, s as u } from "../engine/tex.v2.js";
import { a as d, d as f, f as p, i as m, n as h, o as g, r as _, t as v } from "./theme.js";
import { u as y } from "../core/assets.v2.js";
import { t as b } from "../engine/phaser.js";
import { n as x, r as S } from "./font.js";
import { touchFont, touchRoleFont } from "./touchUiMetrics.js";
var C = e(b(), 1), w = /* @__PURE__ */ new Map(), T;
function E(e3, t2, n2, r2, i2, a2) {
  a2 = Math.max(0, Math.min(a2, r2 / 2, i2 / 2));
  let o2 = T === `top` ? 0 : a2, s2 = T === `bottom` ? 0 : a2;
  e3.beginPath(), e3.moveTo(t2 + o2, n2), e3.arcTo(t2 + r2, n2, t2 + r2, n2 + i2, o2), e3.arcTo(t2 + r2, n2 + i2, t2, n2 + i2, s2), e3.arcTo(t2, n2 + i2, t2, n2, s2), e3.arcTo(t2, n2, t2 + r2, n2, o2), e3.closePath();
}
function D(e3, t2, n2, r2, i2, a2, o2) {
  if (typeof a2 == `string`) {
    e3.fillStyle = a2;
    return;
  }
  let s2 = o2 ? e3.createLinearGradient(t2, 0, t2 + r2, 0) : e3.createLinearGradient(0, n2, 0, n2 + i2);
  for (let [e4, t3] of a2) s2.addColorStop(e4, t3);
  e3.fillStyle = s2;
}
function ee(e3, t2, n2, r2) {
  let i2 = `ui:${t2}${n2.wide ? `:wide${n2.wide}` : ``}${n2.feather ? `:soft${n2.feather}` : ``}@${r2.toFixed(3)}`, a2 = w.get(i2);
  if (a2 && e3.textures.exists(i2)) return a2;
  let o2 = Math.ceil(Math.max(0, ...(n2.drop ?? []).map(([e4, t3]) => Math.abs(e4) + t3)) * r2) + 1, s2 = n2.h ? Math.round(n2.h * r2) : n2.tall ? Math.round(n2.tall * r2) : Math.ceil(Math.min(n2.r === g.pill ? 24 : n2.r, 40) * r2 * 2 + 8);
  T = n2.flat;
  let c2 = Math.min(n2.r * r2, s2 / 2), l2 = Math.max(Math.ceil(c2 * 2 + 8), Math.round((n2.wide ?? 0) * r2)), u2 = l2 + o2 * 2, d2 = s2 + o2 * 2, f2 = e3.textures.createCanvas(i2, u2, d2), p2 = f2.context;
  p2.clearRect(0, 0, u2, d2);
  for (let [e4, t3, i3] of n2.drop ?? []) p2.save(), p2.shadowColor = i3, p2.shadowBlur = t3 * r2, p2.shadowOffsetY = e4 * r2, p2.shadowOffsetX = 0, p2.fillStyle = `#000`, E(p2, o2, o2, l2, s2, c2), p2.fill(), p2.restore();
  n2.drop?.length && (p2.save(), p2.globalCompositeOperation = `destination-out`, E(p2, o2, o2, l2, s2, c2), p2.fill(), p2.restore());
  let m2 = o2, h2 = o2, _2 = l2, v2 = s2, y2 = c2;
  if (n2.border) {
    let [e4, t3] = n2.border;
    p2.fillStyle = t3, E(p2, m2, h2, _2, v2, y2), p2.fill();
    let i3 = e4 * r2;
    m2 += i3, h2 += i3, _2 -= 2 * i3, v2 -= 2 * i3, y2 = Math.max(0, y2 - i3);
  }
  for (let [e4, t3] of n2.inset ?? []) {
    p2.fillStyle = t3, E(p2, m2, h2, _2, v2, y2), p2.fill();
    let n3 = e4 * r2;
    m2 += n3, h2 += n3, _2 -= 2 * n3, v2 -= 2 * n3, y2 = Math.max(0, y2 - n3);
  }
  if (!n2.fill && !n2.radial && (n2.border || n2.inset) && (p2.save(), p2.globalCompositeOperation = `destination-out`, E(p2, m2, h2, _2, v2, y2), p2.fill(), p2.restore()), n2.fill || n2.radial) {
    if (p2.save(), p2.globalCompositeOperation = `destination-out`, E(p2, m2, h2, _2, v2, y2), p2.fill(), p2.restore(), n2.radial) {
      let { cx: e4, cy: t3, stops: r3 } = n2.radial, i3 = m2 + _2 * e4, a3 = h2 + v2 * t3, o3 = p2.createRadialGradient(i3, a3, 0, i3, a3, Math.max(_2, v2) / 2);
      for (let [e5, t4] of r3) o3.addColorStop(e5, t4);
      p2.fillStyle = o3;
    } else D(p2, m2, h2, _2, v2, n2.fill, !!n2.wide);
    E(p2, m2, h2, _2, v2, y2), p2.fill();
  }
  if (n2.lip && n2.lipCurve && n2.fill) {
    let [e4, t3] = n2.lip, i3 = v2 - e4 * r2;
    p2.save(), E(p2, m2, h2, _2, v2, y2), p2.clip(), D(p2, m2, h2 + i3, _2, e4 * r2, t3, false), p2.fillRect(m2, h2, _2, v2), p2.restore(), D(p2, m2, h2, _2, i3, n2.fill, !!n2.wide), E(p2, m2, h2, _2, i3, Math.min(y2, i3 / 2)), p2.fill();
  } else if (n2.lip) {
    let [e4, t3] = n2.lip;
    p2.save(), E(p2, m2, h2, _2, v2, y2), p2.clip(), D(p2, m2, h2 + v2 - e4 * r2, _2, e4 * r2, t3, false), p2.fillRect(m2, h2 + v2 - e4 * r2, _2, e4 * r2), p2.restore();
  }
  if (n2.shade) {
    let [e4, t3] = n2.shade, r3 = v2 * e4;
    p2.save(), E(p2, m2, h2, _2, v2, y2), p2.clip();
    let i3 = p2.createLinearGradient(0, h2 + v2 - r3, 0, h2 + v2);
    i3.addColorStop(0, `rgba(0,0,0,0)`), i3.addColorStop(1, t3), p2.fillStyle = i3, p2.fillRect(m2, h2 + v2 - r3, _2, r3), p2.restore();
  }
  if (n2.dash) {
    let [e4, t3, i3, a3] = n2.dash, u3 = e4 * r2;
    p2.save(), p2.strokeStyle = t3, p2.lineWidth = u3, p2.setLineDash([i3 * r2, a3 * r2]), E(p2, o2 + u3 / 2, o2 + u3 / 2, l2 - u3, s2 - u3, Math.max(0, c2 - u3 / 2)), p2.stroke(), p2.restore();
  }
  if (n2.gloss) {
    let [e4, t3, r3] = n2.gloss, i3 = v2 * e4;
    p2.save(), E(p2, m2, h2, _2, v2, y2), p2.clip();
    let a3 = p2.createLinearGradient(0, h2, 0, h2 + i3);
    a3.addColorStop(0, t3), a3.addColorStop(1, r3), p2.fillStyle = a3, p2.fillRect(m2, h2, _2, i3), p2.restore();
  }
  if (n2.rim) {
    let [e4, t3] = n2.rim, i3 = e4 * r2;
    p2.save(), E(p2, m2, h2, _2, v2, y2), p2.clip();
    let a3 = p2.createLinearGradient(0, h2, 0, h2 + v2 / 2);
    a3.addColorStop(0, t3), a3.addColorStop(1, `rgba(255,255,255,0)`), p2.strokeStyle = a3, p2.lineWidth = i3, E(p2, m2 + i3 / 2, h2 + i3 / 2, _2 - i3, v2 - i3, Math.max(0, y2 - i3 / 2)), p2.stroke(), p2.restore();
  }
  if (n2.feather) {
    let e4 = n2.feather * r2, t3 = (t4) => {
      let n3 = Math.min(0.49, e4 / (t4 ? v2 : _2)), r3 = t4 ? p2.createLinearGradient(0, h2, 0, h2 + v2) : p2.createLinearGradient(m2, 0, m2 + _2, 0);
      for (let e5 = 0; e5 <= 4; e5++) {
        let t5 = e5 / 4, i3 = t5 * t5 * (3 - 2 * t5);
        r3.addColorStop(n3 * t5, `rgba(0,0,0,${i3})`), r3.addColorStop(1 - n3 * t5, `rgba(0,0,0,${i3})`);
      }
      p2.fillStyle = r3, p2.fillRect(0, 0, u2, d2);
    };
    p2.save(), p2.globalCompositeOperation = `destination-in`, t3(true), t3(false), p2.restore();
  }
  f2.refresh();
  let b2 = Math.ceil(c2) + o2 + 1, x2 = { key: i2, pad: o2, l: b2, r: b2, t: n2.h ? 0 : b2, b: n2.h ? 0 : b2, w: u2, h: d2 };
  return w.set(i2, x2), x2;
}
var O = { face: [`#ffffff`, h.sky100], lip: h.sky300 }, te = { face: [h.gold100, h.gold200], lip: h.gold300 }, ne = { gold: { r: 8, border: [1.25, `#b8863a`], rim: [1.5, `rgba(255,253,228,0.95)`], lipCurve: true, lip: [2.5, [[0, `#eca325`], [1, `#d8830e`]]], fill: [[0, `#fff2c4`], [0.12, `#feeaa8`], [0.28, `#fde38e`], [0.42, `#fdda72`], [0.52, `#fdcf58`], [0.65, `#fdc84a`], [0.8, `#fdc33f`], [1, `#fdbb33`]], drop: [[1.5, 3, `rgba(110,70,20,0.24)`]] }, goldSoft: { r: 8, border: [1.25, `#e2bd78`], rim: [1, `rgba(255,252,232,0.95)`], lipCurve: true, lip: [2, [[0, `#efc46c`], [1, `#dcaa55`]]], fill: [[0, `#fdf6c6`], [0.2, `#ffeca6`], [0.5, `#fee38e`], [0.8, `#fedd81`], [1, `#ffd877`]], drop: [[1.5, 3, `rgba(120,85,30,0.18)`]] }, white: { r: 8, border: [1.25, `#c9cfda`], rim: [1, `#ffffff`], lipCurve: true, lip: [2, [[0, `#d3dae8`], [1, `#bcc2d2`]]], fill: [[0, `#ffffff`], [0.2, `#fcfcfe`], [0.45, `#f4f6f9`], [0.7, `#edf0f6`], [1, `#e4e9f3`]], drop: [[1.5, 3, `rgba(60,75,110,0.18)`]] }, grey: { r: 8, border: [1.25, `#a9adb5`], rim: [1, `rgba(255,255,255,0.7)`], lipCurve: true, lip: [2, [[0, `#b1b7be`], [1, `#a3a9b1`]]], fill: [[0, `#d6d8df`], [0.1, `#cfd1d9`], [0.4, `#c7cad4`], [0.7, `#c1c6ce`], [1, `#babfc9`]], drop: [[1.5, 3, `rgba(60,65,80,0.16)`]] }, red: { r: 8, border: [1.25, `#b23a2e`], rim: [1.5, `rgba(255,214,204,0.9)`], lipCurve: true, lip: [2.5, [[0, `#c4402f`], [1, `#a93226`]]], fill: [[0, `#ff9f8c`], [0.4, `#f87462`], [1, `#e44b3c`]], drop: [[1.5, 3, `rgba(120,30,20,0.22)`]] }, green: { r: 8, border: [1.25, `#6aa651`], rim: [1.5, `rgba(236,255,214,0.95)`], lipCurve: true, lip: [2.5, [[0, `#6ec445`], [1, `#5aa83c`]]], fill: [[0, `#c8fa96`], [0.08, `#b2ee76`], [0.3, `#a4e96c`], [0.5, `#97e262`], [0.75, `#87d852`], [1, `#7cd14b`]], drop: [[1.5, 3, `rgba(40,100,30,0.2)`]] } }, re = (e3, t2, n2, r2) => ({ ...e3, r: n2 ? g.pill : Math.round(t2 * 0.3), ...e3.lip && { lip: [Math.max(2, t2 * (r2 ? 0.075 : 0.055)), e3.lip[1]] }, ...!n2 && { tall: Math.round(t2) } }), k = (e3, t2 = O) => ({ r: e3, fill: [[0, t2.face[0]], [1, t2.face[1]]], lip: [2.5, t2.lip], drop: [[2, 0, p(0.16)], [2, 3, p(0.14)]] }), ie = { card: { r: g.md, fill: `#ffffff`, drop: [[1, 0, p(0.1)], [2, 8, p(0.08)]] }, hud: { r: g.lg, fill: [[0, `#fbfdfe`], [1, `#f5f9fe`]], drop: [[2, 0, p(0.22)], [4, 10, p(0.16)]] }, paperGold: (e3) => ({ r: e3, fill: `#ffffff`, drop: [[2, 0, p(0.22)], [4, 10, p(0.16)]] }), track: (e3) => ({ r: g.pill, h: e3, border: [2, h.navy900], fill: [[0, h.navy900], [1, `#2f3d62`]], drop: [[2, 0, p(0.25)]] }), trackLight: (e3) => ({ r: g.pill, h: e3, fill: [[0, `#e0dee4`], [1, `#f2f0f2`]], inset: [[1, `rgba(60,40,70,0.18)`]] }), fill: (e3, t2) => ({ r: g.pill, h: t2, fill: v[e3].map((e4, t3) => [t3 === 0 ? 0 : t3 === 1 ? 0.55 : 1, e4]), gloss: [0.45, `rgba(255,255,255,0.45)`, `rgba(255,255,255,0.12)`] }), tabOn: { r: g.md, fill: [[0, h.gold100], [1, h.gold200]], inset: [[1, d]], drop: [[2, 0, p(0.2)]] }, tabOff: { r: g.md, fill: [[0, `#ffffff`], [1, h.sky200]], inset: [[2, h.sky400]], drop: [[2, 0, p(0.2)]] }, gem: k(g.pill, O), gemOn: k(g.pill, te), actTile: { r: g.md, fill: [[0, `#ffffff`], [1, h.sky200]], drop: [[3, 0, `rgba(111,136,184,0.5)`]] }, badge: { r: g.pill, border: [2, `#ffffff`], fill: h.rose500 }, shade: { r: g.md, fill: `rgba(16,24,48,0.62)` } }, ae = (e3 = false) => y * o() * (e3 && a.narrow ? c : 1), oe = (e3) => (a.narrow ? m.narrow : a.dev === `tablet` ? m.tablet : m.wide)[e3] * s() * y, se = (e3) => a.dev === `tablet` ? e3 / o(1) : e3, A = () => s() * y, ce = () => !a.touch && !a.narrow && !a.short, le = 0.85, ue = () => ce() ? o(1) : 1, de = 13, fe = (e3) => Math.max(le, Math.min(1, de / e3)), pe = (e3 = 1 / 0) => ce() ? fe(e3) * o(1) : 1, me = (e3 = 1 / 0) => ce() ? fe(e3) : 1, j = () => y, M = /* @__PURE__ */ new Map();
function mobileRoleFont(role) {
  let font = oe(role);
  return a.touch && a.narrow ? touchRoleFont(role, y, font) : font;
}
function he(e3, t2) {
  t2 ? M.set(e3, t2) : M.delete(e3);
}
function N(e3, t2) {
  for (let [n2, r2] of M) {
    if (!n2.c.active || !n2.c.visible || !n2.c.parentContainer?.visible) continue;
    let i2 = n2.c.getWorldTransformMatrix();
    if (e3 >= i2.tx && t2 >= i2.ty && e3 <= i2.tx + n2.w * n2.k && t2 <= i2.ty + n2.h * n2.k) return [n2, r2];
  }
  return null;
}
function ge(e3) {
  let t2 = e3.k, n2 = e3.w * t2, r2 = e3.h * t2, i2 = Math.min(8 * t2, r2 / 2), a2 = e3.scene.add.graphics();
  a2.fillStyle(16771496, 0.45).fillRoundedRect(0, 0, n2, r2, i2), a2.lineStyle(2 * t2, 14722337, 1);
  let o2 = 5 * t2, s2 = 4 * t2, c2 = (e4, t3, n3, r3) => {
    let i3 = Math.hypot(n3 - e4, r3 - t3), c3 = (n3 - e4) / i3, l2 = (r3 - t3) / i3;
    for (let n4 = 0; n4 < i3; n4 += o2 + s2) a2.lineBetween(e4 + c3 * n4, t3 + l2 * n4, e4 + c3 * Math.min(i3, n4 + o2), t3 + l2 * Math.min(i3, n4 + o2));
  };
  return c2(i2, 0, n2 - i2, 0), c2(n2, i2, n2, r2 - i2), c2(n2 - i2, r2, i2, r2), c2(0, r2 - i2, 0, i2), e3.c.add(a2), a2;
}
var P = null;
function _e(e3, t2, n2, r2, i2) {
  if (!n2 || r2.wasTouch) return;
  P = { src: t2, data: n2, ghost: null, x0: r2.x, y0: r2.y, on: false };
  let a2 = (n3) => {
    if (!P || !P.on && Math.hypot(n3.x - P.x0, n3.y - P.y0) < 8) return;
    if (!P.on && (P.on = true, i2 && e3.textures.exists(i2))) {
      let r4 = t2.w * t2.k * 1.1, a4 = t2.h * t2.k * 1.1;
      P.shadow = e3.add.image(n3.x, n3.y, i2).setDepth(9499).setTint(1318460).setTintMode(C.TintModes.FILL).setAlpha(0.22).setDisplaySize(r4, a4), P.ghost = e3.add.image(n3.x, n3.y, i2).setDepth(9500).setAlpha(0.8).setDisplaySize(r4, a4);
    }
    P.ghost?.setPosition(n3.x, n3.y), P.shadow?.setPosition(n3.x + 2 * t2.k, n3.y + 5 * t2.k);
    let r3 = N(n3.x, n3.y), a3 = r3 && r3[0] !== P.src ? r3[0] : null;
    a3 !== (P.over?.[0] ?? null) && (P.over?.[1].destroy(), P.over = a3 ? [a3, ge(a3)] : null);
  }, o2 = (t3) => {
    e3.input.off(`pointermove`, a2), e3.input.off(`pointerup`, s2), e3.input.off(C.Input.Events.POINTER_UP_OUTSIDE, c2);
    let n3 = P;
    if (P = null, n3?.ghost?.destroy(), n3?.shadow?.destroy(), n3?.over?.[1].destroy(), !n3?.on || !t3) return;
    let r3 = N(t3.x, t3.y);
    r3 && r3[0] !== n3.src && r3[1](n3.data);
  }, s2 = (e4) => o2(e4), c2 = () => o2(null);
  e3.input.on(`pointermove`, a2), e3.input.on(`pointerup`, s2), e3.input.on(C.Input.Events.POINTER_UP_OUTSIDE, c2);
}
var F = () => !!P?.on;
function ve(e3) {
  let t2 = e3.canvas, n2 = (e4) => {
    let n3 = t2.getBoundingClientRect();
    return [(e4.clientX - n3.left) * t2.width / n3.width, (e4.clientY - n3.top) * t2.height / n3.height];
  }, r2 = (e4) => {
    N(...n2(e4)) && e4.preventDefault();
  }, i2 = (e4) => {
    let t3 = N(...n2(e4));
    t3 && (e4.preventDefault(), t3[1](e4.dataTransfer?.getData(`text/plain`) ?? ``));
  };
  return t2.addEventListener(`dragover`, r2), t2.addEventListener(`drop`, i2), () => {
    t2.removeEventListener(`dragover`, r2), t2.removeEventListener(`drop`, i2);
  };
}
function ye(e3, t2, n2, r2) {
  let i2 = n2.camera;
  i2.addToRenderList(t2);
  let a2 = t2.list, o2 = a2.length;
  if (!o2) return;
  let s2 = t2.localTransform;
  r2 ? (s2.copyFrom(r2), s2.translate(t2.x, t2.y), t2.rotation !== 0 && s2.rotate(t2.rotation), (t2.scaleX !== 1 || t2.scaleY !== 1) && s2.scale(t2.scaleX, t2.scaleY)) : s2.applyITRS(t2.x, t2.y, t2.rotation, t2.scaleX, t2.scaleY);
  let c2 = t2.blendMode !== -1, l2 = n2;
  !c2 && l2.blendMode !== 0 && (l2 = l2.getClone(), l2.setBlendMode(0), l2.use());
  let u2 = l2, d2 = t2.alpha, f2 = t2.scrollFactorX, p2 = t2.scrollFactorY, m2 = d2 !== 1, h2 = f2 !== 1 || p2 !== 1;
  for (let t3 = 0; t3 < o2; t3++) {
    let n3 = a2[t3];
    if (!n3.willRender(i2)) continue;
    if (!c2 && n3.blendMode !== u2.blendMode && n3.blendMode !== -1 && (u2 = l2.getClone(), u2.setBlendMode(n3.blendMode), u2.use()), !m2 && !h2) {
      n3.renderWebGLStep(e3, n3, u2, s2, void 0, a2, t3);
      continue;
    }
    let r3 = n3.alphaTopLeft, o3 = r3 !== void 0, g2 = o3 ? r3 : n3.alpha, _2 = o3 ? n3.alphaTopRight : g2, v2 = o3 ? n3.alphaBottomLeft : g2, y2 = o3 ? n3.alphaBottomRight : g2, b2 = n3.scrollFactorX, x2 = n3.scrollFactorY;
    h2 && n3.setScrollFactor && n3.setScrollFactor(b2 * f2, x2 * p2), m2 && n3.setAlpha && n3.setAlpha(g2 * d2, _2 * d2, v2 * d2, y2 * d2), n3.renderWebGLStep(e3, n3, u2, s2, void 0, a2, t3), m2 && n3.setAlpha && n3.setAlpha(g2, _2, v2, y2), h2 && n3.setScrollFactor && n3.setScrollFactor(b2, x2);
  }
  u2 !== n2 && u2.release();
}
C.GameObjects.Container.prototype.renderWebGL = ye;
var I = /* @__PURE__ */ new Set();
function L(e3) {
  let t2 = e3 instanceof Error ? `${e3.message}|${e3.stack?.split(`
`)[1] ?? ``}` : String(e3);
  I.has(t2) || I.size > 50 || (I.add(t2), typeof reportError == `function` ? reportError(e3) : setTimeout(() => {
    throw e3;
  }));
}
var be = class extends Error {
  name = `FrameStuck`;
}, xe = 120, Se = (e3) => (...t2) => {
  try {
    e3(...t2);
  } catch (e4) {
    L(e4);
  }
};
function Ce(e3, t2, n2 = () => {
}) {
  let r2 = -1 / 0, i2 = 0, a2 = 0;
  return (o2, s2) => {
    i2 += s2;
    let c2 = t2();
    if (!(c2 > 0 && o2 - r2 < 1e3 / c2 - 7)) {
      r2 = o2;
      try {
        e3(o2, i2), a2 = 0;
      } catch (e4) {
        L(e4), ++a2 === xe && L(new be(e4 instanceof Error ? e4.message : String(e4), { cause: e4 }));
      }
      i2 = 0, n2();
    }
  };
}
function we(e3) {
  return e3.hot ? 30 : e3.viewing && e3.idle <= 2e4 ? 60 : e3.narrow || (e3.auto ? e3.idle > 2e4 : e3.idle > 12e4 && !e3.moving) ? 30 : 60;
}
function Te(e3, t2, n2, r2) {
  let i2 = [...e3], a2 = i2.map((e4, t3) => t3).filter((e4) => t2[e4] > 0);
  for (let e4 = r2; e4 > 0.01 && a2.length; ) {
    let r3 = a2.reduce((e5, n3) => e5 + t2[n3], 0), o2 = (e5) => i2[e5] - Math.min(n2[e5], i2[e5]), s2 = a2.filter((n3) => e4 * t2[n3] / r3 >= o2(n3));
    if (!s2.length) {
      for (let n3 of a2) i2[n3] = i2[n3] - e4 * t2[n3] / r3;
      break;
    }
    for (let t3 of s2) e4 -= o2(t3), i2[t3] = i2[t3] - o2(t3), a2.splice(a2.indexOf(t3), 1);
  }
  return i2;
}
var R = /* @__PURE__ */ new WeakMap();
function Ee(e3, t2) {
  let n2 = R.get(e3);
  n2 || R.set(e3, n2 = /* @__PURE__ */ new Map()), n2.set(t2, (n2.get(t2) ?? 0) + 1);
}
function De(e3, t2) {
  let n2 = R.get(e3), r2 = n2?.get(t2);
  r2 !== void 0 && (r2 > 1 ? n2.set(t2, r2 - 1) : (n2.delete(t2), e3.exists(t2) && e3.remove(t2)));
}
function Oe(e3) {
  e3?.game?.renderer?.drawingContextPool?.clear();
}
var ke = C.Textures.TextureManager.prototype.createCanvas;
C.Textures.TextureManager.prototype.createCanvas = function(e3, t2 = 256, n2 = 256) {
  return ke.call(this, e3, Math.max(1, Math.ceil(t2) || 1), Math.max(1, Math.ceil(n2) || 1));
};
var Ae = C.Renderer.WebGL.DrawingContextPool.prototype.add;
C.Renderer.WebGL.DrawingContextPool.prototype.add = function(e3) {
  if (Ae.call(this, e3), this.agePool.length >= this.maxPoolSize) {
    let e4 = this.maxPoolSize;
    this.maxPoolSize = e4 - 1, this.prune(), this.maxPoolSize = e4;
  }
};
var z = 0, je = () => {
  z++;
}, Me = null, Ne = (e3) => {
  Me = e3;
}, B = null, Pe = () => B, Fe = (e3) => e3 === void 0 ? [0, 0, 0, 0] : typeof e3 == `number` ? [e3, e3, e3, e3] : e3.length === 2 ? [e3[0], e3[1], e3[0], e3[1]] : e3, V = class {
  c;
  kids = [];
  parent = null;
  x = 0;
  y = 0;
  w = 0;
  h = 0;
  mw = 0;
  mh = 0;
  shownV = true;
  tapFn = null;
  holdFn = null;
  rightFn = null;
  dragData = null;
  dragGhost = () => void 0;
  pressAt = 0;
  holdTimer = null;
  held = false;
  restY = 0;
  sound = true;
  tapRound = 0;
  tapMin = 0;
  tapFloor = true;
  tablist = false;
  asset;
  ovf = 0;
  culled = false;
  root;
  lay;
  constructor(e3, t2 = {}) {
    this.root = e3, this.lay = t2, this.c = e3.scene.add.container(0, 0);
  }
  get scene() {
    return this.root.scene;
  }
  get k() {
    return this.root.k;
  }
  add(e3) {
    return e3.parent = this, this.kids.push(e3), this.c.add(e3.c), this.root.dirty(), e3;
  }
  remove(e3) {
    let t2 = this.kids.indexOf(e3);
    t2 < 0 || (this.kids.splice(t2, 1), e3.parent = null, e3.destroy(), this.root.dirty());
  }
  detach(e3) {
    let t2 = this.kids.indexOf(e3);
    return t2 < 0 ? e3 : (this.kids.splice(t2, 1), this.c.remove(e3.c, false), e3.parent = null, this.root.dirty(), e3);
  }
  clear() {
    this.kids.length && qe(this);
    for (let e3 of [...this.kids]) this.remove(e3);
  }
  get shown() {
    return this.shownV;
  }
  set shown(e3) {
    e3 !== this.shownV && (this.shownV = e3, this.culled = false, this.c.setVisible(e3), this.root.dirty());
  }
  intrinsic() {
    let e3 = this.kids.filter((e4) => e4.shownV && !e4.lay.abs);
    for (let e4 of this.kids) e4.shownV && e4.measure();
    let [t2, n2, r2, i2] = Fe(this.lay.pad), a2 = this.lay.gap ?? 0, o2 = this.lay.dir === `row`, s2 = 0, c2 = 0;
    return e3.forEach((e4, t3) => {
      s2 += (o2 ? e4.mw : e4.mh) + (t3 ? a2 : 0), c2 = Math.max(c2, o2 ? e4.mh : e4.mw);
    }), o2 ? [s2 + i2 + n2, c2 + t2 + r2] : [c2 + i2 + n2, s2 + t2 + r2];
  }
  measure() {
    let [e3, t2] = this.intrinsic(), n2 = this.lay.w ?? e3, r2 = this.lay.h ?? t2;
    this.lay.minW !== void 0 && (n2 = Math.max(n2, this.lay.minW)), this.lay.maxW !== void 0 && (n2 = Math.min(n2, this.lay.maxW)), this.lay.minH !== void 0 && (r2 = Math.max(r2, this.lay.minH)), this.mw = n2, this.mh = r2;
  }
  arrange(e3, t2, n2, r2) {
    this.x = e3, this.y = t2, this.w = n2, this.h = r2;
    let i2 = this.k;
    this.c.x = Math.round((e3 + (this.lay.dx ?? 0)) * i2), this.placeY(t2 + (this.lay.dy ?? 0));
    let [a2, o2, s2, c2] = Fe(this.lay.pad), l2 = this.lay.gap ?? 0, u2 = this.lay.dir === `row`, d2 = this.kids.filter((e4) => e4.shownV && !e4.lay.abs), f2 = n2 - c2 - o2, p2 = r2 - a2 - s2, m2 = u2 ? f2 : p2, h2 = d2.reduce((e4, t3) => e4 + (t3.lay.grow ?? 0), 0), g2 = d2.map((e4) => {
      let t3 = u2 ? e4.mw : e4.mh;
      return u2 && e4.lay.maxWPct ? Math.min(t3, e4.lay.maxWPct * f2) : t3;
    });
    if (h2 > 0 && d2.some((e4) => e4.lay.basis0)) {
      let e4 = d2.map((e5, t4) => e5.lay.basis0 ? 0 : g2[t4]), t3 = m2 - e4.reduce((e5, t4) => e5 + t4, 0) - l2 * Math.max(0, d2.length - 1);
      d2.every((e5, n3) => !e5.lay.basis0 || t3 * (e5.lay.grow ?? 0) / h2 >= g2[n3]) && (g2 = e4);
    }
    let _2 = m2 - g2.reduce((e4, t3, n3) => e4 + t3 + (n3 ? l2 : 0), 0);
    _2 < 0 && (g2 = Te(g2, d2.map((e4) => (e4.lay.shrink ?? +(e4 instanceof at || e4.lay.grow !== void 0)) * (u2 ? e4.mw : e4.mh)), d2.map((e4) => u2 ? e4.lay.minW ?? 0 : a.touch && a.narrow ? e4.lay.minH ?? 0 : 0), -_2));
    let v2 = u2 ? c2 : a2, y2 = l2, b2 = this.lay.justify ?? `start`;
    h2 === 0 && _2 > 0 && (b2 === `center` ? v2 += _2 / 2 : b2 === `end` ? v2 += _2 : b2 === `between` && d2.length > 1 && (y2 = l2 + _2 / (d2.length - 1))), d2.forEach((e4, t3) => {
      let n3 = g2[t3];
      h2 > 0 && _2 > 0 && (n3 += _2 * ((e4.lay.grow ?? 0) / h2));
      let r3 = u2 ? p2 : f2, i3 = this.lay.align ?? `start`, o3 = u2 ? e4.mh : e4.mw, s3 = 0;
      i3 === `stretch` ? o3 = r3 : i3 === `center` ? s3 = (r3 - o3) / 2 : i3 === `end` && (s3 = r3 - o3), u2 ? e4.arrange(v2, a2 + s3, n3, o3) : e4.arrange(c2 + s3, v2, o3, n3), v2 += n3 + y2;
    });
    for (let e4 of this.kids) {
      if (!e4.shownV || !e4.lay.abs) continue;
      let t3 = e4.lay.abs, i3 = t3.x === void 0 ? t3.r === void 0 ? 0 : n2 - t3.r - e4.mw : t3.x, a3 = t3.y === void 0 ? t3.b === void 0 ? 0 : r2 - t3.b - e4.mh : t3.y;
      e4.arrange(i3, a3, e4.mw, e4.mh);
    }
    this.paint();
  }
  paint() {
    this.syncHit();
  }
  placeY(e3) {
    this.restY = e3, this.c.y = Math.round((e3 + (this.pressAt ? 2 : 0)) * this.k), this.syncHit();
  }
  onTap(e3, n2) {
    if (this.tapFn = e3, this.holdFn = n2 ?? null, !this.c.scene) return this;
    if (!this.c.input) {
      this.c.setInteractive(new C.Geom.Rectangle(0, 0, 1, 1), (e5, t2, n4) => this.tapRound ? ((t2 - e5.centerX) / (e5.width / 2)) ** 2 + ((n4 - e5.centerY) / (e5.height / 2)) ** 2 <= 1 : C.Geom.Rectangle.Contains(e5, t2, n4));
      let e4 = null, n3 = null, r2 = 0, i2 = () => {
        e4?.destroy(), e4 = null;
      };
      this.c.on(`pointerover`, (t2) => {
        this.holdFn && !t2.wasTouch && !this.pressAt && !F() && (i2(), e4 = Me?.(this, this.holdFn) ?? null);
      }), this.c.once(C.GameObjects.Events.DESTROY, i2), this.c.on(`pointerdown`, (e5, t2, a3, o2) => {
        if (this.root.onPointerDown?.(), o2.stopPropagation(), n3 === null) {
          if (i2(), e5.rightButtonDown()) {
            this.rightFn?.();
            return;
          }
          n3 = e5.id, this.dragData && _e(this.scene, this, this.dragData(), e5, this.dragGhost()), this.restY = this.c.y / this.k, this.pressAt = performance.now(), this.held = false, r2 = z, this.placeY(this.restY), this.holdTimer?.remove(), this.holdFn && (this.holdTimer = this.scene.time.delayedCall(450, () => {
            r2 === z && (this.held = true, this.holdFn?.());
          }));
        }
      });
      let a2 = (e5, i3) => {
        this.pressAt && e5.id === n3 && (n3 = null, this.pressAt = 0, this.holdTimer?.remove(), this.holdTimer = null, this.placeY(this.restY), i3 && !e5.wasCanceled && !this.held && !F() && r2 === z && (this.sound && t.sfx(`click`), B = { n: this, at: Date.now() }, this.tapFn?.()));
      };
      this.c.on(`pointerup`, (e5) => a2(e5, true)), this.c.on(`pointerout`, (e5) => {
        (n3 === null || e5.id === n3) && (i2(), a2(e5, false));
      });
    }
    return this.syncHit(), this;
  }
  get tappable() {
    return !!this.tapFn;
  }
  tapNow() {
    this.tapFn?.();
  }
  onRight(e3) {
    return this.rightFn = e3, this;
  }
  syncHit() {
    let e3 = this.c.input?.hitArea;
    if (!e3) return;
    let t2 = Math.max(1, this.w * this.k), n2 = Math.max(1, this.h * this.k), r2 = this.c.getWorldTransformMatrix(), i2 = Math.max(this.tapMin, a.touch && this.tapFloor ? Math.max(44, this.tapRound) : 0) * j(), o2 = Math.max(t2, i2 / Math.max(0.01, Math.hypot(r2.a, r2.b))), s2 = Math.max(n2, i2 / Math.max(0.01, Math.hypot(r2.c, r2.d))), c2 = this.pressAt ? this.c.y - Math.round(this.restY * this.k) : 0, l2 = this.c.getLocalTransformMatrix(), u2 = l2.a * l2.d - l2.b * l2.c, d2 = u2 ? -l2.c * c2 / u2 : 0, f2 = u2 ? l2.a * c2 / u2 : 0;
    e3.setTo((t2 - o2) / 2 - d2, (n2 - s2) / 2 - f2, o2, s2);
  }
  destroy() {
    for (let e3 of this.kids) try {
      e3.destroy();
    } catch (e4) {
      L(e4);
    }
    this.holdTimer?.remove(), this.c.destroy(true);
  }
}, Ie = /(^|-)(veil|scrim)(-|$)/, Le = (e3) => {
  let t2 = /^#([0-9a-f]{6})$/i.exec(e3);
  return t2 ? [0, 2, 4].map((e4) => parseInt(t2[1].slice(e4, e4 + 2), 16)) : /^rgba?\((\d+),\s*(\d+),\s*(\d+)/i.exec(e3)?.slice(1, 4).map(Number);
}, Re = (e3) => 0.299 * e3[0] + 0.587 * e3[1] + 0.114 * e3[2], ze = (e3) => {
  let t2 = Le(e3);
  return !!t2 && Re(t2) > 170;
}, Be = (e3) => {
  let t2 = Le(e3);
  return !!t2 && Re(t2) < 80 && t2[2] >= t2[0] && !/,\s*0(\.0*)?\s*\)$/.test(e3);
}, H = (e3) => a.touch && a.narrow ? touchFont(12, j(), e3) : Math.max(e3, 9 * j()), Ve = (e3) => e3.px >= H(e3.px) ? e3 : { ...e3, px: H(e3.px) }, U = (e3, t2) => {
  let n2 = e3.halo ? Math.max(1, (e3.stroke ?? 3.5) * t2) : 0, r2 = e3.halo ? (e3.shadowY ?? 2) * t2 : 0, i2 = !!e3.halo && ze(e3.color) && Be(e3.halo), a2 = i2 ? Math.max(n2, 3.5 * t2, 0.16 * e3.px) : n2, o2 = i2 ? 0.3 * e3.px : 0, s2 = Math.ceil(o2);
  return { sw: a2, ex: a2 - n2, sy: r2, blur: o2, glow: s2, pad: Math.ceil(n2 / 2 + r2 + t2) + s2 };
};
function W(e3) {
  for (let t2 of e3.kids) {
    if (t2 instanceof at) {
      let e4 = t2.textStyle;
      ze(e4.color) && (!e4.halo || (e4.stroke ?? 3.5) < 3) && t2.style({ halo: h.navy900, stroke: 3.5, shadowY: 0 });
    }
    W(t2);
  }
}
var He = class e2 extends V {
  ns = null;
  sk = null;
  name;
  spec;
  cloud = null;
  cloudW;
  cloudIf = null;
  constructor(e3, t2, n2, r2) {
    super(e3, t2), this.name = n2, this.spec = r2, this.cloudW = r2?.cloud ?? 0;
  }
  cloudInset() {
    let e3 = this.spec?.border?.[0] ?? 0;
    return [4 + e3, (this.cloudW < 130 ? 14 : 4) + e3];
  }
  cloudLeft() {
    return this.w - this.cloudInset()[0] - this.cloudW;
  }
  paintCloud() {
    let e3 = this.cloudW;
    if (!e3 || !i(G)) return;
    let [t2, n2] = this.cloudInset(), a2 = e3 * 0.62, o2 = this.kids.filter((e4) => e4.shown && !e4.lay.abs).at(-1);
    if (this.w < e3 * 2.2 || this.h < e3 * 1.3 || this.cloudIf && !this.cloudIf() || o2 && this.coversCloud(o2, o2.y, this.h - n2 - a2, this.h - n2)) {
      this.cloud?.c.setVisible(false);
      return;
    }
    this.cloud || (this.cloud = new ot(this.root, {}).src(`ui:${G}`, r(G)), this.c.addAt(this.cloud.c, this.ns ? this.c.getIndex(this.ns) + 1 : 0)), this.cloud.c.setVisible(true), this.cloud.arrange(this.w - t2 - e3, this.h - n2 - a2, e3, a2);
  }
  coversCloud(t2, n2, r2, i2, a2 = 0) {
    return (t2 instanceof e2 ? t2.spec : t2.kids.some((e3) => e3.shown && !!e3.lay.abs && !e3.x && !e3.y && e3.w >= t2.w - 1 && e3.h >= t2.h - 1)) && t2.w >= this.w * 0.8 ? Math.min(i2, n2 + t2.h) - Math.max(r2, n2) >= (i2 - r2) * 0.5 : a2 < 3 && t2.kids.some((e3) => e3.shown && this.coversCloud(e3, n2 + e3.y, r2, i2, a2 + 1));
  }
  destroy() {
    this.cloud?.destroy(), this.cloud = null, super.destroy();
  }
  setSkin(e3, t2) {
    (e3 !== this.name || !this.spec && t2) && (this.name = e3, this.spec = t2, this.paint());
  }
  paint() {
    if (super.paint(), Ie.test(this.name)) {
      W(this), this.ns?.setVisible(false), this.paintCloud();
      return;
    }
    if (!this.spec) {
      this.ns?.setVisible(false), this.paintCloud();
      return;
    }
    let e3 = this.spec.r * 2 >= this.h && !this.spec.h, t2 = e3 ? { ...this.spec, h: this.h } : this.spec, n2 = ee(this.scene, e3 ? `${this.name}@h${this.h.toFixed(2)}` : this.name, t2, this.k), r2 = this.k, i2 = Math.round(this.w * r2) + n2.pad * 2, a2 = Math.round(this.h * r2) + n2.pad * 2, o2 = Math.max(i2, n2.l + n2.r), s2 = Math.max(a2, n2.t + n2.b);
    !this.ns || this.sk?.key !== n2.key ? (this.ns?.destroy(), this.ns = this.scene.add.nineslice(-n2.pad, -n2.pad, n2.key, void 0, o2, s2, n2.l, n2.r, n2.t, n2.b).setOrigin(0, 0), this.c.addAt(this.ns, 0), this.sk = n2) : this.ns.setSize(o2, s2), this.ns.setScale(i2 / o2, a2 / s2), this.ns.setVisible(i2 > 0 && a2 > 0), this.paintCloud();
  }
}, G = `ui/paper-cloud`;
{
  let e3 = C.GameObjects.Text.prototype, t2 = e3.updateText;
  e3.updateText = function() {
    t2.call(this);
    let e4 = this.canvas, n2 = e4.height / this.style.resolution;
    return this.height !== n2 && (this.height = n2, this.frame.setSize(e4.width, e4.height), this.frame.source.updateSize(e4.width, e4.height), this.frame.updateUVs(), this.updateDisplayOrigin()), this;
  };
}
var K = /* @__PURE__ */ new WeakMap();
function Ue(e3) {
  let t2 = e3.context, n2 = [], r2 = t2, i2 = () => {
    delete r2.strokeText, delete r2.fillText, delete r2.restore;
  };
  i2(), e3.once(C.GameObjects.Events.DESTROY, i2);
  let a2 = t2.strokeText.bind(t2), o2 = t2.fillText.bind(t2), s2 = t2.restore.bind(t2), c2 = (e4) => (r3, i3, a3) => {
    let o3 = t2.shadowBlur > 0 || t2.shadowOffsetX !== 0 || t2.shadowOffsetY !== 0;
    n2.push({ stroke: e4, s: r3, x: i3, y: a3, sh: o3 ? [t2.shadowColor, t2.shadowBlur, t2.shadowOffsetX, t2.shadowOffsetY] : null });
  };
  t2.strokeText = c2(true), t2.fillText = c2(false), t2.restore = () => {
    if (n2.length) {
      for (let e4 of n2) e4.sh && ([t2.shadowColor, t2.shadowBlur, t2.shadowOffsetX, t2.shadowOffsetY] = e4.sh, (e4.stroke ? a2 : o2)(e4.s, e4.x, e4.y));
      t2.shadowColor = `transparent`, t2.shadowBlur = t2.shadowOffsetX = t2.shadowOffsetY = 0;
      for (let e4 of n2) e4.stroke && a2(e4.s, e4.x, e4.y);
      for (let e4 of n2) e4.stroke || o2(e4.s, e4.x, e4.y);
      n2.length = 0;
    }
    s2();
  };
}
var We = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), Ge = /* @__PURE__ */ new WeakMap();
function Ke(e3, t2) {
  for (let n2 = e3.c; n2; n2 = n2.parentContainer ?? Ge.get(n2)) if (t2.has(n2)) return true;
  return false;
}
function qe(e3) {
  Je(e3.scene);
  let t2 = q.get(e3.scene);
  t2 || q.set(e3.scene, t2 = /* @__PURE__ */ new Set()), t2.add(e3.c);
}
function Je(e3) {
  let t2 = We.get(e3);
  if (t2) return t2;
  let n2 = /* @__PURE__ */ new Set();
  return We.set(e3, t2 = n2), e3.events.on(C.Scenes.Events.PRE_RENDER, () => {
    let t3 = q.get(e3);
    if (!n2.size) {
      t3?.clear();
      return;
    }
    let r2 = /* @__PURE__ */ new Map(), i2 = performance.now() + 48;
    if (t3?.size) {
      for (let e4 of n2) if (Ke(e4, t3) && e4.flushPend(r2) && n2.delete(e4), performance.now() > i2) break;
      t3.clear();
    }
    let a2 = Ye(e3) ? i2 : performance.now() + 8;
    for (let e4 of n2) if (e4.flushPend(r2) && n2.delete(e4), performance.now() > a2) break;
  }), t2;
}
var Ye = (e3) => e3.win?.root?.f === 1 && !!B && Date.now() - B.at < 1e3;
function J(e3) {
  Je(e3.scene).add(e3);
}
function Y(e3, t2) {
  if (!e3) return true;
  let n2 = t2.get(e3);
  return n2 === void 0 && t2.set(e3, n2 = e3.visible && Y(e3.parentContainer, t2)), n2;
}
var X = new Intl.Segmenter(void 0, { granularity: `word` }), Z = new Intl.Segmenter(void 0, { granularity: `grapheme` }), Xe = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Mark}ー]+$/u, Ze = (e3) => /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}]/u.test(e3), Qe = `​`;
function $e(e3, t2, n2, r2) {
  let i2 = (e4) => /[-–—]/.test(e4) && r2(`${e4} `) > n2 + 0.5;
  if (!e3.split(/\s+/).some(i2)) return t2.advancedWordWrap(e3, t2.context, n2);
  let a2 = e3.split(/(\s+)/).map((e4) => i2(e4) ? e4.replace(/([-–—])(?=[^\s\-–—])/g, `$1${Qe} `) : e4).join(``);
  return t2.advancedWordWrap(a2, t2.context, n2).replace(RegExp(`([-–—])${Qe} `, `g`), `$1`).replaceAll(Qe, ``);
}
var et = /^[,.;:!?)\]}、。，．！？：；）］｝〉》」』】〕〗〙〛…〜～–ー・ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ]+$/u, tt = /^[([{（［｛〈《「『【〔〖〘〚]+$/u;
function nt(e3, t2, n2) {
  let r2 = e3.length, i2 = e3[r2 - 1], a2 = e3[r2 - 2];
  if (!a2 || [...Z.segment(i2)].length !== 1) return;
  let o2 = a2.lastIndexOf(` `), s2 = o2 > 0 ? a2.slice(o2 + 1) : ``;
  if (s2 && a2.slice(0, o2).trim() && n2(s2 + i2) <= t2 + 0.5) {
    e3[r2 - 2] = a2.slice(0, o2).trimEnd(), e3[r2 - 1] = s2 + i2;
    return;
  }
  let c2 = [...Z.segment(a2)].map((e4) => e4.segment), l2 = c2.length - 1;
  for (; l2 > 0 && (et.test(c2[l2]) || tt.test(c2[l2 - 1]) || /^\d/u.test(c2[l2]) && /[〜～~–\d]/u.test(c2[l2 - 1])); ) l2--;
  let u2 = c2.slice(0, l2).join(``).length, d2 = [...X.segment(a2)].find((e4) => e4.isWordLike && !Xe.test(e4.segment) && e4.index < u2 && u2 < e4.index + e4.segment.length);
  if (d2) for (let e4 = u2; l2 > 0 && e4 > d2.index; ) e4 -= c2[--l2].length;
  let f2 = c2.slice(l2).join(``);
  l2 > 0 && n2(f2 + i2) <= t2 + 0.5 && (e3[r2 - 2] = c2.slice(0, l2).join(``).trimEnd(), e3[r2 - 1] = f2 + i2);
}
function rt(e3, t2) {
  let n2 = t2.style.wordWrapWidth;
  if (!n2) return e3;
  let r2 = () => t2.advancedWordWrap(e3, t2.context, n2), i2 = (e4) => t2.context.measureText(e4).width + Math.max(0, e4.length - 1) * t2.letterSpacing;
  if (!Ze(e3)) return $e(e3, t2, n2, i2);
  let a2 = [];
  for (let t3 of e3.split(/\r\n|\r|\n/)) {
    let e4 = [], o2 = ``;
    for (let n3 of X.segment(t3)) for (let t4 of Xe.test(n3.segment) ? [...Z.segment(n3.segment)].map((e5) => e5.segment) : [n3.segment]) {
      if (tt.test(t4)) {
        o2 += t4;
        continue;
      }
      (et.test(t4) || /^\d/u.test(t4) && /\d[〜～~–]$/u.test(e4.at(-1) ?? ``)) && e4.length && !o2 ? e4[e4.length - 1] += t4 : (e4.push(o2 + t4), o2 = ``);
    }
    if (o2 && e4.push(o2), e4.some((e5) => i2(e5.trim()) > n2 + 0.5)) return r2();
    let s2 = ``, c2 = [];
    for (let t4 of e4) {
      let e5 = s2 + t4;
      s2.trim() && i2(e5.trimEnd()) > n2 + 0.5 ? (c2.push(s2.trimEnd()), s2 = t4.trimStart()) : s2 = e5;
    }
    c2.push(s2.trimEnd()), nt(c2, n2, i2), a2.push(...c2);
  }
  return a2.join(`
`);
}
function it(e3, t2) {
  let n2 = [], r2 = 0;
  for (let t3 of X.segment(e3)) {
    let e4 = t3.segment.replace(/\s/gu, ``);
    t3.isWordLike && !Xe.test(e4) && n2.push({ from: r2, to: r2 + e4.length, text: e4 }), r2 += e4.length;
  }
  let i2 = 0;
  for (let e4 of t2.slice(0, -1)) {
    i2 += e4.replace(/\s/gu, ``).length;
    let t3 = n2.find((e5) => e5.from < i2 && i2 < e5.to);
    if (t3) return t3.text;
  }
  return null;
}
var at = class extends V {
  full = ``;
  st;
  tt = null;
  stale = false;
  staleStyle = false;
  dropSh = false;
  mLines = [];
  waiting = false;
  constructor(e3, t2, n2, r2 = ``) {
    super(e3, t2), this.st = Ve(n2), this.full = r2;
  }
  get t() {
    let e3 = this.tt;
    if (!e3) {
      let e4 = this.css(this.st), t2 = e4.padding, n2 = C.GameObjects.Text.prototype, r2 = n2.updateText, i2 = this.scene.sys.renderer, a2 = i2.createCanvasTexture, o2;
      n2.updateText = function() {
        return this;
      }, a2 && (i2.createCanvasTexture = () => null);
      try {
        o2 = this.tt = this.scene.add.text(0, 0, this.full, { ...e4, padding: void 0 }).setOrigin(0, 0);
      } finally {
        n2.updateText = r2, a2 && (i2.createCanvasTexture = a2);
      }
      return Object.assign(o2.padding, { left: t2.x, right: t2.x, top: t2.y, bottom: t2.y }), Ue(o2), o2.lineSpacing = this.gap(this.st), o2.letterSpacing = this.lsPx(this.st), o2.updateText(), this.c.add(o2), this.stale = this.staleStyle = false, o2;
    }
    if (this.stale) {
      if (this.stale = false, this.staleStyle) {
        this.staleStyle = false;
        let t2 = this.css(this.st);
        this.dropSh && (this.dropSh = false, t2.shadow ??= { offsetX: 0, offsetY: 0, blur: 0, stroke: false, fill: false }), t2.metrics ? e3.style.setStyle(t2, false) : e3.setStyle(t2);
        let n2 = t2.padding.x;
        (e3.padding.left ?? 0) < n2 && Object.assign(e3.padding, { left: n2, right: n2, top: n2, bottom: n2 }), e3.lineSpacing = this.gap(this.st), e3.letterSpacing = this.lsPx(this.st);
      }
      e3.text === this.full ? e3.updateText() : e3.setText(this.full);
    }
    return e3;
  }
  css(e3) {
    let t2 = U(e3, A() * this.root.tz), n2 = e3.halo ? { stroke: e3.halo, strokeThickness: t2.sw } : { strokeThickness: 0 }, r2 = e3.halo && /^#[0-9a-f]{6}$/i.test(e3.halo) ? f(e3.halo, 0.6) : e3.halo, i2 = t2.blur ? { shadow: { offsetX: 0, offsetY: t2.sy, color: r2, blur: t2.blur, stroke: true, fill: true } } : t2.sy > 0 ? { shadow: { offsetX: 0, offsetY: t2.sy, color: e3.halo, blur: 0, stroke: true, fill: true } } : {}, a2 = t2.pad, o2 = e3.wrap ? { wordWrap: { width: Math.max(e3.wrap * this.root.k, e3.px * 1.5), useAdvancedWrap: true, callback: rt } } : { wordWrap: { width: 0, useAdvancedWrap: false, callback: null } }, s2 = `${Math.round(e3.px * 10) / 10}px`, c2 = `${e3.italic ? `italic ` : ``}${e3.weight ?? 700}`;
    return { fontFamily: _, fontSize: s2, fontStyle: c2, color: e3.color, align: e3.align ?? `left`, ...n2, ...i2, ...o2, padding: { x: a2, y: a2 }, maxLines: e3.maxLines ?? 0, metrics: S(`${c2} ${s2} ${_}`) };
  }
  fontSizePx() {
    let e3 = this.st;
    return S(`${e3.italic ? `italic ` : ``}${e3.weight ?? 700} ${Math.round(e3.px * 10) / 10}px "M PLUS Rounded 1c", system-ui, sans-serif`)?.fontSize ?? this.tt?.style?.metrics?.fontSize;
  }
  get text() {
    return this.full;
  }
  get fontPx() {
    return this.st.px;
  }
  set text(e3) {
    if (e3 !== this.full && (this.full = e3, this.tt && (this.stale = true, this.tt.letterSpacing = this.lsPx(this.st)), this.c.active)) {
      if (this.w > 0 && this.shownV) {
        let e4 = this.mw, t2 = this.mh;
        if (this.measure(), Math.abs(this.mw - e4) < 0.01 && Math.abs(this.mh - t2) < 0.01) {
          this.paint();
          return;
        }
      }
      this.root.dirty();
    }
  }
  get textStyle() {
    return this.st;
  }
  style(e3) {
    let t2 = Ve({ ...this.st, ...e3 });
    if (JSON.stringify(t2) === JSON.stringify(this.st)) return;
    let n2 = (e4) => {
      let t3 = U(e4, 1);
      return t3.sy > 0 || t3.blur > 0;
    };
    this.tt && n2(this.st) && !n2(t2) && (this.dropSh = true), this.st = t2, this.tt && (this.stale = this.staleStyle = true), this.root.dirty();
  }
  setLetterSpacing(e3) {
    return this.style({ ls: e3 / (A() * this.root.tz) }), this;
  }
  lsPx(e3) {
    return x(this.full, e3.ls ?? 0) * A() * this.root.tz;
  }
  gap(e3) {
    let t2 = A() * this.root.tz;
    return (e3.wrap || e3.lineSpacing ? (e3.lineSpacing ?? 0) * t2 : 0) - U(e3, t2).ex;
  }
  get ex() {
    return U(this.st, A() * this.root.tz).ex;
  }
  get boxW() {
    let e3 = this.t, t2 = U(this.st, A() * this.root.tz);
    return e3.width - 2 * t2.glow - t2.ex;
  }
  get padPx() {
    let e3 = this.t.padding;
    return { x: e3.left ?? 0, y: e3.top ?? 0 };
  }
  m0 = null;
  wl = null;
  intrinsic() {
    if (!this.tt) {
      let e4 = A() * this.root.tz, t3 = this.k, n3 = this.m0;
      if (n3 && n3.full === this.full && n3.st === this.st && n3.z === e4 && n3.k === t3) return this.mLines = n3.lines, n3.r;
      let r2 = this.measure0();
      if (r2) return this.m0 = { full: this.full, st: this.st, z: e4, k: t3, r: r2, lines: this.mLines }, r2;
    }
    let e3 = this.t;
    if (e3.text !== this.full && e3.setText(this.full), this.st.wrap) {
      let t3 = e3.style, n3 = `${t3._font}|${t3.wordWrapWidth}|${t3.wordWrapUseAdvanced}|${e3.letterSpacing}|${this.full}`;
      this.wl?.key !== n3 && (this.wl = { key: n3, lines: e3.getWrappedText(this.full) }), this.mLines = this.wl.lines;
    } else this.mLines = this.full.split(`
`);
    let t2 = this.padPx, n2 = this.ex;
    return [(e3.width - t2.x * 2 - n2) / this.k, (e3.height - t2.y * 2 - n2) / this.k];
  }
  measure0() {
    let e3 = this.css(this.st);
    if (!e3.metrics) return null;
    let t2 = this.scene.game, n2 = K.get(t2);
    n2 || (n2 = new C.GameObjects.Text(this.scene, 0, 0, ``, e3), K.set(t2, n2)), n2.style.setStyle(e3, false), n2.lineSpacing = this.gap(this.st), n2.letterSpacing = this.lsPx(this.st), n2.style.syncFont(n2.canvas, n2.context);
    let r2 = (n2.style.wordWrapWidth ? n2.runWordWrap(this.full) : this.full).split(/(?:\r\n|\r|\n)/);
    this.mLines = r2;
    let i2 = C.GameObjects.GetTextSize(n2, n2.style.metrics, r2), a2 = this.ex;
    return [(i2.width - a2) / this.k, (i2.height - a2) / this.k];
  }
  fontCtx() {
    let e3 = this.css(this.st), t2 = this.tt ? this.t : e3.metrics ? K.get(this.scene.game) : void 0;
    return !this.tt && e3.metrics && (t2 || (t2 = new C.GameObjects.Text(this.scene, 0, 0, ``, e3), K.set(this.scene.game, t2)), t2.style.setStyle(e3, false)), t2 ??= this.t, t2.style.syncFont(t2.canvas, t2.context), t2.context;
  }
  flushPend(e3) {
    return this.waiting ? this.c.active ? !this.c.visible || !Y(this.c.parentContainer, e3) ? false : (this.waiting = false, this.place(), true) : (this.waiting = false, true) : true;
  }
  paint() {
    if (super.paint(), this.tt) {
      this.waiting = false, this.place();
      return;
    }
    this.waiting || (this.waiting = true, J(this));
  }
  place() {
    let e3 = this.t, t2 = this.padPx, n2 = this.ex, r2 = this.w * this.k + t2.x * 2 + n2;
    if (!this.st.wrap && e3.width > r2 + 0.5 && this.full.length > 1) {
      let n3 = e3.context, i3 = e3.style.strokeThickness + t2.x * 2, a3 = e3.letterSpacing;
      e3.style.syncFont(e3.canvas, n3);
      let o2 = (e4) => Math.ceil(n3.measureText(e4).width + (a3 ? a3 * (e4.length - 1) : 0) + i3) <= r2, s2 = 0, c2 = this.full.length;
      for (; s2 < c2; ) {
        let e4 = s2 + c2 + 1 >> 1;
        o2(this.full.slice(0, e4) + `…`) ? s2 = e4 : c2 = e4 - 1;
      }
      e3.setText(this.full.slice(0, s2) + `…`);
    }
    let i2 = this.st.align ?? `left`, a2 = e3.width - t2.x * 2 - n2;
    e3.setX(Math.round((i2 === `center` ? (this.w * this.k - a2) / 2 : i2 === `right` ? this.w * this.k - a2 : 0) - t2.x - n2 / 2)), e3.setY(Math.round((this.h * this.k - (e3.height - t2.y * 2 - n2)) / 2 - t2.y - n2 / 2));
  }
  cut(e3) {
    return it(this.full, e3);
  }
}, Q = (e3, t2) => Math.round(e3 - t2 / 2) + t2 / 2, ot = class extends V {
  img;
  key = ``;
  scaledKey = ``;
  sticker = 0;
  stickerInk = `#ffffff`;
  constructor(e3, t2, n2 = ``) {
    super(e3, t2), this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0.5).setVisible(false), this.c.add(this.img), this.src(n2);
  }
  im = null;
  src(e3, t2) {
    if (e3 === this.key) return this;
    if (this.key = e3, this.im = null, !e3) return this.img.setVisible(false), this.useScaled(``), this;
    if (this.img.setVisible(false), this.scene.textures.exists(e3)) return this.paint(), this;
    if (!t2) return this;
    let r2 = n(t2);
    return r2 ? (this.im = r2, this.paint(), this) : (u(t2).then((t3) => {
      t3 && this.key === e3 && this.img.active && (this.im = t3, this.paint());
    }), this);
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  paint() {
    super.paint(), this.paintImage();
  }
  flushPend(e3) {
    return !this.c.active || !this.key ? true : Y(this.c, e3) ? (this.paintImage(true), true) : false;
  }
  paintImage(e3 = false) {
    if (!this.key) return;
    let t2 = this.scene.textures, n2 = t2.exists(this.key), r2 = this.im;
    if (!n2 && (!r2 || this.w <= 0 || this.h <= 0)) return;
    let i2 = this.k, a2 = n2 ? t2.getFrame(this.key) : null, o2 = (a2 ? a2.realWidth : r2.naturalWidth) || 1, s2 = (a2 ? a2.realHeight : r2.naturalHeight) || 1, c2 = Math.min(this.w * i2 / o2, this.h * i2 / s2);
    if (this.sticker > 0 && this.w > 0 && this.h > 0) {
      let e4 = Math.max(1, Math.ceil(o2 * c2)), t3 = Math.max(1, Math.ceil(s2 * c2)), n3 = this.sticker * i2, l3 = a2 ? ut(this.scene, this.key, a2.source.image, a2.cutX, a2.cutY, a2.cutWidth, a2.cutHeight, e4, t3, n3, this.stickerInk) : ut(this.scene, this.key, r2, 0, 0, o2, s2, e4, t3, n3, this.stickerInk);
      this.img.setTexture(l3), this.useScaled(l3), this.img.setScale(1).setPosition(Q(this.w * i2 / 2, this.img.frame.realWidth), Q(this.h * i2 / 2, this.img.frame.realHeight)).setVisible(true);
      return;
    }
    let l2 = c2 < 0.5 && this.w > 0 && this.h > 0, u2 = o2 * c2, d2 = s2 * c2;
    if (!e3 && this.scene.sys.settings.key.startsWith(`win:`) && (l2 ? !t2.exists(ct(this.key, u2, d2)) : !n2)) {
      J(this);
      return;
    }
    !n2 && !l2 && t2.addImage(this.key, r2);
    let f2 = l2 ? n2 ? st(this.scene, this.key, u2, d2) : lt(this.scene, this.key, r2, 0, 0, o2, s2, u2, d2) : this.key;
    this.img.setTexture(f2), this.useScaled(l2 ? f2 : ``);
    let p2 = this.img.frame;
    l2 ? this.img.setScale(1).setPosition(Q(this.w * i2 / 2, p2.realWidth), Q(this.h * i2 / 2, p2.realHeight)).setVisible(true) : this.img.setScale(o2 * c2 / (p2.realWidth || 1), s2 * c2 / (p2.realHeight || 1)).setPosition(this.w * i2 / 2, this.h * i2 / 2).setVisible(true);
  }
  useScaled(e3) {
    if (e3 === this.scaledKey) return;
    let t2 = this.scaledKey;
    this.scaledKey = e3, e3 && Ee(this.scene.textures, e3), t2 && De(this.scene.textures, t2);
  }
  destroy() {
    super.destroy(), this.useScaled(``);
  }
};
function st(e3, t2, n2, r2) {
  let i2 = e3.textures.getFrame(t2);
  return lt(e3, t2, i2.source.image, i2.cutX, i2.cutY, i2.cutWidth, i2.cutHeight, n2, r2);
}
var ct = (e3, t2, n2) => `${e3}#${Math.max(1, Math.ceil(t2))}x${Math.max(1, Math.ceil(n2))}`;
function lt(e3, t2, n2, r2, i2, a2, o2, s2, c2) {
  let u2 = Math.max(1, Math.ceil(s2)), d2 = Math.max(1, Math.ceil(c2)), f2 = ct(t2, u2, d2);
  if (e3.textures.exists(f2)) return f2;
  let [p2, m2, h2, g2, _2] = $(n2, r2, i2, a2, o2, u2, d2);
  return l(e3, f2, u2, d2, (e4) => {
    e4.imageSmoothingEnabled = true, e4.imageSmoothingQuality = `high`, e4.drawImage(p2, m2, h2, g2, _2, 0, 0, u2, d2);
  }), f2;
}
function $(e3, t2, n2, r2, i2, a2, o2) {
  let s2 = e3;
  for (; r2 > a2 * 2 && i2 > o2 * 2; ) {
    let e4 = Math.ceil(r2 / 2), a3 = Math.ceil(i2 / 2), o3 = document.createElement(`canvas`);
    o3.width = e4, o3.height = a3;
    let c2 = o3.getContext(`2d`);
    c2.imageSmoothingEnabled = true, c2.imageSmoothingQuality = `high`, c2.drawImage(s2, t2, n2, r2, i2, 0, 0, e4, a3), s2 = o3, t2 = 0, n2 = 0, r2 = e4, i2 = a3;
  }
  return [s2, t2, n2, r2, i2];
}
function ut(e3, t2, n2, r2, i2, a2, o2, s2, c2, u2, d2) {
  let f2 = `${t2}#${s2}x${c2}~st${u2.toFixed(1)}${d2}`;
  if (e3.textures.exists(f2)) return f2;
  let p2 = Math.ceil(u2 * 3), m2 = (e4, t3) => {
    let n3 = Object.assign(document.createElement(`canvas`), { width: e4, height: t3 });
    return [n3, n3.getContext(`2d`)];
  }, [h2, g2] = m2(s2, c2), [_2, v2] = m2(s2, c2), [y2, b2] = m2(s2 + 2 * p2, c2 + 2 * p2), [x2, S2, C2, w2, T2] = $(n2, r2, i2, a2, o2, s2, c2);
  g2.imageSmoothingEnabled = true, g2.imageSmoothingQuality = `high`, g2.drawImage(x2, S2, C2, w2, T2, 0, 0, s2, c2), v2.drawImage(h2, 0, 0), v2.globalCompositeOperation = `source-in`, v2.fillStyle = d2, v2.fillRect(0, 0, s2, c2);
  for (let e4 = 0; e4 < 16; e4++) {
    let t3 = e4 / 16 * Math.PI * 2;
    b2.drawImage(_2, p2 + Math.cos(t3) * u2, p2 + Math.sin(t3) * u2);
  }
  return l(e3, f2, s2 + 2 * p2, c2 + 2 * p2, (e4) => {
    e4.shadowColor = `rgba(20,32,64,0.45)`, e4.shadowBlur = u2 * 1.6, e4.shadowOffsetY = u2 * 0.6, e4.drawImage(y2, 0, 0), e4.shadowColor = `transparent`, e4.drawImage(h2, p2, p2);
  }), f2;
}
export { pe as A, re as B, Se as C, le as D, he as E, A as F, k as H, ne as I, ie as L, j as M, se as N, ae as O, mobileRoleFont as P, O as R, L as S, F as T, ee as V, Oe as _, ot as a, we as b, $ as c, qe as d, J as f, Ze as g, je as h, He as i, me as j, ue as k, U as l, Y as m, at as n, H as o, Ne as p, V as r, W as s, Ge as t, Pe as u, De as v, ve as w, Ce as x, Ee as y, te as z };
